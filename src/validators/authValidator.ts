// Luật kiểm tra dữ liệu đăng ký và đăng nhập 
import { z } from "zod"; //thư viện kiểm tra dữ liệu

export const dangKySchema = z.object({
  name: z.string("Vui lòng nhập họ tên").trim().min(1, "Vui lòng nhập họ tên"),
  email: z.string("Vui lòng nhập email").trim().email("Email không đúng định dạng"),
  password: z.string("Vui lòng nhập mật khẩu").min(6, "Mật khẩu ít nhất 6 ký tự"),
  phone: z.string("Vui lòng nhập số điện thoại").optional(),
});

export const dangNhapSchema = z.object({
  email: z.string("Vui lòng nhập email").trim().email("Email không đúng định dạng"),
  password: z.string("Vui lòng nhập mật khẩu").min(1, "Vui lòng nhập mật khẩu"),
});