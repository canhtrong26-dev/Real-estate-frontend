// Layout riêng cho trang Admin (TỰ TẠO)
"use client";
import { useEffect, useState } from "react"; // CÓ SẴN (React)
import { Container, Nav, Alert } from "react-bootstrap"; // CÓ SẴN (thư viện)
import Link from "next/link"; // CÓ SẴN (Next.js)

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode; // CÓ SẴN (React) — nội dung trang con
}) {
  const [isAdmin, setIsAdmin] = useState(false);
  const [checking, setChecking] = useState(true);

  // Kiểm tra role admin từ localStorage (TỰ TẠO)
  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      const user = JSON.parse(savedUser);
      setIsAdmin(user.role === "admin");
    }
    setChecking(false);
  }, []);

  if (checking) return null;

  if (!isAdmin) {
    return (
      <Container className="py-5">
        <Alert variant="danger">
          Bạn không có quyền truy cập trang quản trị.
        </Alert>
      </Container>
    );
  }

  return (
    <Container fluid className="py-3">
      <div className="row">
        {/* Sidebar */}
        <div className="col-md-3 col-lg-2">
          <h5 className="fw-bold text-primary mb-3">Admin Panel</h5>
          <Nav className="flex-column">
            <Nav.Link as={Link} href="/admin">
              Dashboard
            </Nav.Link>
            <Nav.Link as={Link} href="/admin/tin-dang">
              Quản lý tin đăng
            </Nav.Link>
            <Nav.Link as={Link} href="/admin/users">
              Quản lý người dùng
            </Nav.Link>
            <Nav.Link as={Link} href="/admin/contacts">
              Quản lý liên hệ
            </Nav.Link>
          </Nav>
        </div>

        {/* Nội dung chính */}
        <div className="col-md-9 col-lg-10">
          {children}
        </div>
      </div>
    </Container>
  );
}