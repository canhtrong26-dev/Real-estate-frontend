// Cấu hình axios gọi API backend (TỰ TẠO)
import axios from "axios"; 

const api = axios.create({
  baseURL: "http://localhost:5000/api", // địa chỉ backend
  withCredentials: true, // gửi cookie kèm request (refresh token)
});

export default api;