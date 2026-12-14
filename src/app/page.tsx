// Trang chủ - hiển thị danh sách bất động sản (TỰ TẠO)
"use client";
import { useEffect, useState } from "react"; // CÓ SẴN (React)
import { Container, Row, Col, Card, Spinner } from "react-bootstrap"; // CÓ SẴN (thư viện)
import Link from "next/link"; // CÓ SẴN (Next.js)
import api from "@/services/api"; // TỰ TẠO
import { RealEstate } from "@/types/realestate"; // TỰ TẠO
import { formatPrice } from "@/utils/formatPrice";
export default function HomePage() {
  const [listings, setListings] = useState<RealEstate[]>([]);
  const [loading, setLoading] = useState(true);

  // Gọi API lấy danh sách tin đăng khi trang vừa mở (TỰ TẠO)
  useEffect(() => {
    const fetchListings = async () => {
      try {
        const res = await api.get("/realestate");
        setListings(res.data.data || []);
      } catch {
        console.error("Lỗi khi tải danh sách tin đăng");
      } finally {
        setLoading(false);
      }
    };
    fetchListings();
  }, []);

 

  return (
    <Container className="py-4">
      <h2 className="mb-4">Tin đăng mới nhất</h2>

      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" />
          <p className="mt-2">Đang tải...</p>
        </div>
      ) : listings.length === 0 ? (
        <p className="text-center text-muted">Chưa có tin đăng nào.</p>
      ) : (
        <Row>
          {listings.map((item) => (
            <Col key={item.id} md={6} lg={4} className="mb-4">
              <Card className="h-100 shadow-sm">
                {/* Ảnh đại diện */}
                <Card.Img
                  variant="top"
                  src={
                    item.images && item.images.length > 0
                      ? item.images[0].image_url
                      : "https://placehold.co/400x200/e2e8f0/64748b?text=No+Image"
                  }
                  alt={item.title}
                  style={{ height: 200, objectFit: "cover" }}
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="fs-6">{item.title}</Card.Title>
                  <Card.Text className="text-muted small mb-1">
                    {item.address}
                  </Card.Text>
                  <Card.Text className="fw-bold text-primary">
                    {formatPrice(item.price)}
                  </Card.Text>
                  <Card.Text className="small">
                    {item.acreage ? `${item.acreage} m2` : ""}{" "}
                    {item.type === "1" || item.type === "ban"
                      ? "- Bán"
                      : item.type === "2" || item.type === "thue"
                        ? "- Cho thuê"
                        : ""}
                  </Card.Text>
                  <Link
                    href={`/tin-dang/${item.id}`}
                    className="btn btn-outline-primary mt-auto"
                  >
                    Xem chi tiết
                  </Link>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
}
