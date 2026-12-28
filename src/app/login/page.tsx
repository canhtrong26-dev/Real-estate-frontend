// Trang đăng nhập (TỰ TẠO)
"use client";
import { useState } from "react"; // CÓ SẴN (React)
import { Container, Form, Button, Alert } from "react-bootstrap"; // CÓ SẴN (thư viện)

import Link from "next/link"; // CÓ SẴN (Next.js)
import api from "@/services/api"; // TỰ TẠO
import { AxiosError } from "axios"; // CÓ SẴN (thư viện axios)
import { dangNhapSchema } from "@/validators/authValidator"; //luật kiểm tra đăng nhập

export default function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [loiTruong, setLoiTruong] = useState<Record<string, string>>({}); // lỗi của từng ô

  // Xử lý khi gõ vào input
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Xử lý khi bấm đăng nhập
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const kq = dangNhapSchema.safeParse(form);
    if (!kq.success) {
      const loi: Record<string, string> = {};
      kq.error.issues.forEach((issue) => {
        const tenO = String(issue.path[0]);
        if (!loi[tenO]) loi[tenO] = issue.message;
      });
      setLoiTruong(loi);
      return;
    }
    setLoiTruong({});
    setLoading(true);

    try {
      const res = await api.post("/auth/login", kq.data); // gọi API đăng nhập

      localStorage.setItem("accessToken", res.data.accessToken); // lưu token
      localStorage.setItem("user", JSON.stringify(res.data.user)); // lưu thông tin user

      window.location.href = "/"; // chuyển về trang chủ kèm tải lại để Header đọc lại localStorage
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        setError(err.response?.data?.message || "Đăng nhập thất bại");
      } else {
        setError("Đăng nhập thất bại");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="py-5" style={{ maxWidth: 500 }}>
      <h2 className="text-center mb-4">Đăng nhập</h2>

      {error && <Alert variant="danger">{error}</Alert>}

      <Form noValidate onSubmit={handleSubmit}>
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

        <Button type="submit" className="w-100" disabled={loading}>
          {loading ? "Đang xử lý..." : "Đăng nhập"}
        </Button>
      </Form>

      <p className="text-center mt-3">
        Chưa có tài khoản? <Link href="/register">Đăng ký ngay</Link>
      </p>
    </Container>
  );
}
