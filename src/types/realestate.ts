// Kiểu dữ liệu tin đăng bất động sản
export interface RealEstate {
  id: number; // mã tin
  title: string | null; // tiêu đề
  description: string; // mô tả
  price: number; // giá
  acreage: number; // diện tích (m2)
  address: string; // địa chỉ
  type: string; // loại (bán/cho thuê)
  status: string; // trạng thái (đang bán/đã bán)
  user_id: number; // người đăng
  createdAt?: string; // ngày tạo
  updatedAt?: string; // ngày cập nhật
  images?: { id: number; image_url: string }[]; // danh sách ảnh
}
