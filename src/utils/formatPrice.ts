// Hàm định dạng giá tiền bất động sản (TỰ TẠO)

const TY = 1000000000; // 1 tỷ đồng
const TRIEU = 1000000; // 1 triệu đồng

// Làm tròn tối đa 1 chữ số thập phân, hiển thị kiểu Việt Nam
const lamTron = (so: number): string => {
  const ketQua = Math.round(so * 10) / 10;
  return ketQua.toLocaleString("vi-VN");
};

// Đổi số tiền thành chuỗi dễ đọc: 2500000000 thành "2,5 tỷ"
export const formatPrice = (price?: number | null): string => {
  // Không có giá hoặc giá bằng 0 thì hiện Liên hệ
  if (!price || price <= 0) return "Liên hệ";

  if (price >= TY) {
    return `${lamTron(price / TY)} tỷ`;
  }

  if (price >= TRIEU) {
    return `${lamTron(price / TRIEU)} triệu`;
  }

  return `${price.toLocaleString("vi-VN")} đ`;
};