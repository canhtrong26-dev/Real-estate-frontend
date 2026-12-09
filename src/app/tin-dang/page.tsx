// Trang danh sách tin đăng (TỰ TẠO)
"use client";
import { useEffect, useState, useMemo } from "react";
import { Container, Row, Col, Card, Spinner, Form } from "react-bootstrap"; // CÓ SẴN (thư viện)
import Link from "next/link";
import api from "@/services/api"; //file axios mình tự tạo để gọi backend
import { RealEstate } from "@/types/realestate"; //kiểu dữ liệu tin đăng mình tự định nghĩa

export default function ListingPage() {
  const [listings, setListings] = useState<RealEstate[]>([]); // danh sách gốc từ API
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(""); // từ khóa tìm kiếm

  // Gọi API lấy tất cả tin đăng (TỰ TẠO)
  useEffect(() => {
    const fetchListings = async () => {
      try {
        const res = await api.get("/realestate");
        const data = res.data.data || []; // lấy mảng tin đăng từ response
        setListings(data); // lưu vào danh sách gốc
      } catch {
        console.error("Lỗi khi tải danh sách");
      } finally {
        setLoading(false);
      }
    };
    fetchListings();
  }, []);

  // Lọc theo từ khóa tìm kiếm (TỰ TẠO)
  const filtered = useMemo(() => {
    if (!search.trim()) return listings;    //Kiểm tra ô tìm kiếm trống
    const keyword = search.toLowerCase();   // chuyển về chữ thường để so sánh
    return listings.filter(
      (item) =>
        item.title.toLowerCase().includes(keyword) ||   //tiêu đề (chữ thường) có chứa từ khóa không
        item.address.toLowerCase().includes(keyword),   //địa chỉ (chữ thường) có chứa từ khóa không
    );
  }, [search, listings]);

  // Format giá tiền VND (TỰ TẠO)
  const formatPrice = (price: number) => {
    return price.toLocaleString("vi-VN") + " VND";
  };

  return (
    <Container className="py-4">
      <h2 className="mb-4">Danh sách tin đăng</h2>

      {/* Ô tìm kiếm */}
      <Form.Control
        type="text"
        placeholder="Tìm theo tiêu đề hoặc địa chỉ..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-4"
      />

      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" />
          <p className="mt-2">Đang tải...</p>
        </div>
      ) : filtered.length === 0 ? (
        <p className="text-center text-muted">Không tìm thấy tin đăng nào.</p>
      ) : (
        <Row>
          {filtered.map((item) => (
            <Col key={item.id} md={6} lg={4} className="mb-4">
              <Card className="h-100 shadow-sm">
                <Card.Img
                  variant="top"
                  src={
                    item.Images && item.Images.length > 0
                      ? item.Images[0].image_url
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
