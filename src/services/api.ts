// Cấu hình axios gọi API backend 

// --- 1. Thư viện và kiểu dữ liệu ---
import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";

// Kiểu request có gắn thêm cờ đánh dấu đã thử lại
interface RequestCoDanhDau extends InternalAxiosRequestConfig {
  _daThuLai?: boolean;
}

// --- 2. Tạo bản axios dùng chung cho toàn dự án ---
const api = axios.create({
  baseURL: "http://localhost:5000/api", // địa chỉ backend, các trang chỉ cần viết đường dẫn ngắn
  withCredentials: true, // cho phép gửi kèm cookie refreshToken
});

// --- 3. Chiều đi: tự gắn token vào mọi request ---
api.interceptors.request.use((config) => {
  // Next.js có thể chạy phía server, nơi không có localStorage
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("accessToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config; // bắt buộc trả về, không trả thì request bị treo
});

// --- 4. Chiều về: tự gia hạn token khi hết hạn ---
api.interceptors.response.use(
  (response) => response, // thành công thì trả nguyên vẹn, không can thiệp
  async (error: AxiosError) => {
    const requestCu = error.config as RequestCoDanhDau;

    // Chỉ xử lý khi: lỗi 401, chưa thử lại lần nào, và không phải request auth
    if (
      error.response?.status === 401 &&
      requestCu &&
      !requestCu._daThuLai &&
      !requestCu.url?.includes("/auth/")
    ) {
      requestCu._daThuLai = true; // đánh dấu để tránh lặp vô hạn

      try {
        // Xin token mới, dùng axios gốc để không bị chính interceptor này bắt lại
        const res = await axios.post(
          "http://localhost:5000/api/auth/refresh",
          {},
          { withCredentials: true },
        );

        const tokenMoi = res.data.accessToken;
        localStorage.setItem("accessToken", tokenMoi);
        requestCu.headers.Authorization = `Bearer ${tokenMoi}`;

        return api(requestCu); // gọi lại request vừa hỏng với token mới
      } catch {
        // Không gia hạn được: dọn dữ liệu và đưa về trang đăng nhập
        localStorage.removeItem("accessToken");
        localStorage.removeItem("user");
        window.location.href = "/login";
      }
    }

    return Promise.reject(error); // lỗi khác trả về cho nơi gọi tự xử lý
  },
);

// --- 5. Xuất ra cho các trang dùng ---
export default api;