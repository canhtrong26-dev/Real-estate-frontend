// Trang yêu thích (TỰ TẠO)
"use client";
import { useEffect, useState } from "react";
import { Container, Row, Col, Card, Spinner, Alert } from "react-bootstrap"; // CÓ SẴN (thư viện)
import Link from "next/link";
import api from "@/services/api";
import { AxiosError } from "axios"; // thư viện axios
import { formatPrice } from "@/utils/formatPrice";
export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Gọi API lấy danh sách yêu thích (TỰ TẠO)
  useEffect(() => {
    const fetchFavorites = async () => {
      try {
        const token = localStorage.getItem("accessToken");
        if (!token) {
          setError("Vui lòng đăng nhập để xem danh sách yêu thích");
          setLoading(false);
          return;
        }

        const res = await api.get("/favorites", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setFavorites(res.data.data || []);
      } catch (err: unknown) {
        if (err instanceof AxiosError) {
          setError(err.response?.data?.message || "Lỗi khi tải danh sách");
        } else {
          setError("Lỗi khi tải danh sách");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchFavorites();
  }, []);

  

  return (
    <Container className="py-4">
      <h2 className="mb-4">Tin đăng yêu thích</h2>

      {error && <Alert variant="warning">{error}</Alert>}

      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" />
          <p className="mt-2">Đang tải...</p>
        </div>
      ) : favorites.length === 0 ? (
        <p className="text-center text-muted">Chưa có tin yêu thích nào.</p>
      ) : (
        <Row>
          {favorites.map((fav) => (
            <Col key={fav.id} md={6} lg={4} className="mb-4">
              <Card className="h-100 shadow-sm">
                <Card.Img
                  variant="top"
                  src={
                    fav.realestate?.images && fav.realestate.images.length > 0
                      ? fav.realestate.images[0].image_url
                      : "https://placehold.co/400x200/e2e8f0/64748b?text=No+Image"
                  }
                  alt={fav.realestate?.title || "Tin đăng"}
                  style={{ height: 200, objectFit: "cover" }}
                />
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="fs-6">
                    {fav.realestate?.title || "Không có tiêu đề"}
                  </Card.Title>
                  <Card.Text className="text-muted small mb-1">
                    {fav.realestate?.address || ""}
                  </Card.Text>
                  <Card.Text className="fw-bold text-primary">
                    {formatPrice(fav.realestate?.price || 0)}
                  </Card.Text>
                  <Link
                    href={`/tin-dang/${fav.realestate_id}`}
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
