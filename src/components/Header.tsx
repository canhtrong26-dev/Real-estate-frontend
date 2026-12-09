// Thanh điều hướng chính (TỰ TẠO)
"use client"; // cần vì dùng state và sự kiện
import Link from "next/link"; // CÓ SẴN (Next.js)
import { Navbar, Container, Nav } from "react-bootstrap";
export default function Header() {
  return (
    <Navbar bg="white" expand="lg" className="shadow-sm">
      <Container>
        {/* Logo + tên trang */}
        <Navbar.Brand as={Link} href="/" className="fw-bold text-primary">
          BĐS Online
        </Navbar.Brand>

        {/* Nút hamburger trên mobile */}
        <Navbar.Toggle />

        {/* Menu */}
        <Navbar.Collapse>
          <Nav className="me-auto">
            <Nav.Link as={Link} href="/">
              Trang chủ
            </Nav.Link>
            <Nav.Link as={Link} href="/tin-dang">
              Tin đăng
            </Nav.Link>
          </Nav>

          {/* Nút đăng nhập / đăng ký */}
          <div className="d-flex gap-2">
            <Link href="/login" className="btn btn-outline-primary">
              Đăng nhập
            </Link>
            <Link href="/register" className="btn btn-primary">
              Đăng ký
            </Link>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
