// Chân trang (TỰ TẠO)
import { Container } from "react-bootstrap"; // CÓ SẴN (thư viện)

export default function Footer() {
  return (
    <footer className="bg-dark text-white py-4 mt-auto">
      <Container className="text-center">
        <p className="mb-1"> Sàn giao dịch bất động sản</p>
        <p className="mb-0 text-secondary">© 2026 - Võ Trọng Cảnh</p>
      </Container>
    </footer>
  );
}