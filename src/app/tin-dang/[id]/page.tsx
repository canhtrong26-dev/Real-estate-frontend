// Trang chi tiết tin đăng (TỰ TẠO)
"use client";
import { useEffect, useState } from "react"; // CÓ SẴN (React)
import { useParams } from "next/navigation"; // CÓ SẴN (Next.js)
import { Container, Spinner, Alert, Carousel } from "react-bootstrap"; // CÓ SẴN (thư viện)
import Image from "next/image"; // CÓ SẴN (Next.js)
import api from "@/services/api"; // TỰ TẠO
import { RealEstate } from "@/types/realestate"; // TỰ TẠO
import { AxiosError } from "axios"; // CÓ SẴN (thư viện axios)

export default function DetailPage() {
  const params = useParams(); // lấy id từ URL
  const [item, setItem] = useState<RealEstate | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Gọi API lấy chi tiết tin đăng (TỰ TẠO)
  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const res = await api.get(`/realestate/${params.id}`);
        setItem(res.data.data);
      } catch (err: unknown) {
        if (err instanceof AxiosError) {
          setError(err.response?.data?.message || "Không tìm thấy tin đăng");
        } else {
          setError("Không tìm thấy tin đăng");
        }
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [params.id]);

  // Format giá tiền VND (TỰ TẠO)
  const formatPrice = (price: number) => {
    return price.toLocaleString("vi-VN") + " VND";
  };

  if (loading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" />
        <p className="mt-2">Đang tải...</p>
      </Container>
    );
  }

  if (error || !item) {
    return (
      <Container className="py-5">
        <Alert variant="danger">{error || "Không tìm thấy tin đăng"}</Alert>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      {/* Ảnh slide */}
      {item.Images && item.Images.length > 0 ? (
        <Carousel className="mb-4">
          {item.Images.map((img) => (
            <Carousel.Item key={img.id}>
              <Image
                src={img.image_url}
                alt={item.title}
                width={800}
                height={400}
                className="d-block w-100"
                style={{ objectFit: "cover" }}
              />
            </Carousel.Item>
          ))}
        </Carousel>
      ) : (
        <div
          className="bg-light d-flex align-items-center justify-content-center mb-4"
          style={{ height: 400 }}
        >
          <span className="text-muted">Chưa có ảnh</span>
        </div>
      )}

      {/* Thông tin chi tiết */}
      <h2>{item.title}</h2>
      <p className="text-muted">{item.address}</p>
      <h4 className="text-primary">{formatPrice(item.price)}</h4>

      <table className="table mt-3">
        <tbody>
          <tr>
            <th>Diện tích</th>
            <td>{item.area ? `${item.area} m2` : "Chưa cập nhật"}</td>
          </tr>
          <tr>
            <th>Loại</th>
            <td>{item.type || "Chưa cập nhật"}</td>
          </tr>
          <tr>
            <th>Trạng thái</th>
            <td>{item.status || "Chưa cập nhật"}</td>
          </tr>
        </tbody>
      </table>

      <h5 className="mt-4">Mô tả</h5>
      <p>{item.description || "Chưa có mô tả."}</p>
    </Container>
  );
}