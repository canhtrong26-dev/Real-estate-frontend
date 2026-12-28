// Trang đăng ký
"use client";
import { useState } from "react"; // CÓ SẴN (React)
import { Container, Form, Button, Alert } from "react-bootstrap"; // CÓ SẴN (thư viện)
import { useRouter } from "next/navigation"; // CÓ SẴN (Next.js)
import Link from "next/link"; // CÓ SẴN (Next.js)
import api from "@/services/api";
import { AxiosError } from "axios"; // CÓ SẴN (thư viện axios)
import { dangKySchema } from "@/validators/authValidator"; // luật kiểm tra đăng ký

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [loiTruong, setLoiTruong] = useState<Record<string, string>>({}); // lỗi của từng ô

  // Xử lý khi gõ vào input (TỰ TẠO)
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Xử lý khi bấm đăng ký (TỰ TẠO)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Kiểm tra dữ liệu theo luật, sai thì không gọi API
    const kq = dangKySchema.safeParse(form);
    if (!kq.success) {
      const loi: Record<string, string> = {};
      kq.error.issues.forEach((issue) => {
        const tenO = String(issue.path[0]); // ô bị lỗi, vd "email"
        if (!loi[tenO]) loi[tenO] = issue.message; // mỗi ô chỉ lấy câu lỗi đầu tiên
      });
      setLoiTruong(loi);
      return;
    }
    setLoiTruong({}); // hợp lệ thì xóa lỗi cũ

    setLoading(true);

    try {
      await api.post("/auth/register", kq.data); // gọi API đăng ký
      router.push("/login"); // chuyển sang trang đăng nhập
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        setError(err.response?.data?.message || "Đăng ký thất bại");
      } else {
        setError("Đăng ký thất bại");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="py-5" style={{ maxWidth: 500 }}>
      <h2 className="text-center mb-4">Đăng ký tài khoản</h2>

      {error && <Alert variant="danger">{error}</Alert>}

      <Form noValidate onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Họ tên</Form.Label>
          <Form.Control
            type="text"
            name="name"
            isInvalid={!!loiTruong.name}
            value={form.name}
            onChange={handleChange}
            placeholder="Nhập họ tên"
            required
          />
          <Form.Control.Feedback type="invalid">
            {loiTruong.name}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            name="email"
            isInvalid={!!loiTruong.email}
            value={form.email}
            onChange={handleChange}
            placeholder="Nhập email"
            required
          />
          <Form.Control.Feedback type="invalid">
            {loiTruong.email}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Mật khẩu</Form.Label>
          <Form.Control
            type="password"
            name="password"
            isInvalid={!!loiTruong.password}
            value={form.password}
            onChange={handleChange}
            placeholder="Nhập mật khẩu"
            required
          />
          <Form.Control.Feedback type="invalid">
            {loiTruong.password}
          </Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Số điện thoại</Form.Label>
          <Form.Control
            type="text"
            name="phone"
            isInvalid={!!loiTruong.phone}
            value={form.phone}
            onChange={handleChange}
            placeholder="Nhập số điện thoại"
           
          />
          <Form.Control.Feedback type="invalid">
            {loiTruong.phone}
          </Form.Control.Feedback>
        </Form.Group>

        <Button type="submit" className="w-100" disabled={loading}>
          {loading ? "Đang xử lý..." : "Đăng ký"}
        </Button>
      </Form>

      <p className="text-center mt-3">
        Đã có tài khoản? <Link href="/login">Đăng nhập</Link>
      </p>
    </Container>
  );
}
