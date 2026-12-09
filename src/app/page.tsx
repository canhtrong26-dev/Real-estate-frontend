// Trang chủ (TỰ TẠO)
import { Container } from "react-bootstrap"; // CÓ SẴN (thư viện)

export default function Home() {
  return (
    <Container className="py-5 text-center">
      <h1 className="mb-3"> Sàn giao dịch bất động sản</h1>
      <p className="text-muted fs-5">
        Tìm kiếm và đăng tin bất động sản nhanh chóng, tiện lợi
      </p>
    </Container>
  );
}