// Thanh điều hướng (TỰ TẠO)
"use client";
import Link from "next/link"; // CÓ SẴN (Next.js)
import { Navbar, Container, Nav } from "react-bootstrap"; // CÓ SẴN (thư viện)

export default function Header() {
  return (
    <Navbar bg="white" expand="lg" className="shadow-sm">
      <Container>
        <Navbar.Brand as={Link} href="/" className="fw-bold text-primary">
          BDS Online
        </Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="me-auto">
            <Nav.Link as={Link} href="/">Trang chủ</Nav.Link>
            <Nav.Link as={Link} href="/tin-dang">Tin đăng</Nav.Link>
            <Nav.Link as={Link} href="/dang-tin">Đăng tin</Nav.Link>
            <Nav.Link as={Link} href="/yeu-thich">Yêu thích</Nav.Link>
            <Nav.Link as={Link} href="/ca-nhan">Cá nhân</Nav.Link>
          </Nav>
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