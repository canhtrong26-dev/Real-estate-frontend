// Thanh điều hướng (TỰ TẠO)
"use client";

import { useState, useEffect } from "react";
import Link from "next/link"; // CÓ SẴN (Next.js)
import { Navbar, Container, Nav } from "react-bootstrap"; // CÓ SẴN (thư viện)
import api from "@/services/api"; // axios tự tạo để gọi backend

export default function Header() {
  // State lưu thông tin user đang đăng nhập (TỰ TẠO)
  const [user, setUser] = useState<any>(null);

  // Đọc localStorage khi component mount (TỰ TẠO)
  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    const userData = localStorage.getItem("user");
    if (token && userData) {
      // Nếu có token và userData trong localStorage, set state user
      setUser(JSON.parse(userData)); // Chuyển đổi chuỗi JSON thành object
    }
  }, []);

  // Đăng xuất: báo backend xóa refresh token rồi mới xóa dữ liệu ở máy
  const handleLogout = async () => {
    try {
      const token = localStorage.getItem("accessToken");
      if (token) {
        await api.post(
          "/auth/logout",
          {},
          { headers: { Authorization: `Bearer ${token}` } },
        );
      }
    } catch {
      console.error("Lỗi gọi API đăng xuất");
    } finally {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("user");
      setUser(null);
      window.location.href = "/";
    }
  };

  return (
    <Navbar bg="white" expand="lg" className="shadow-sm">
      <Container>
        <Navbar.Brand as={Link} href="/" className="fw-bold text-primary">
          BDS Online
        </Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="me-auto">
            <Nav.Link as={Link} href="/">
              Trang chủ
            </Nav.Link>
            <Nav.Link as={Link} href="/tin-dang">
              Tin đăng
            </Nav.Link>
            <Nav.Link as={Link} href="/du-an">
              Dự án
            </Nav.Link>
            <Nav.Link as={Link} href="/dang-tin">
              Đăng tin
            </Nav.Link>
            <Nav.Link as={Link} href="/yeu-thich">
              Yêu thích
            </Nav.Link>
            <Nav.Link as={Link} href="/ca-nhan">
              Cá nhân
            </Nav.Link>
          </Nav>
          <div className="d-flex gap-2 align-items-center">
            {user ? (
              <>
                {user.role === "admin" && (
                  <Link
                    href="/admin"
                    className="btn btn-warning btn-sm fw-bold"
                  >
                    Quản trị
                  </Link>
                )}
                <span className="fw-bold">{user.name}</span>
                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={handleLogout}
                >
                  Đăng xuất
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="btn btn-outline-primary">
                  Đăng nhập
                </Link>
                <Link href="/register" className="btn btn-primary">
                  Đăng ký
                </Link>
              </>
            )}
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
