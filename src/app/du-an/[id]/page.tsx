// Trang chi tiết dự án (TỰ TẠO)
"use client";
import { useEffect, useState } from "react"; // CÓ SẴN (React)
import { useParams } from "next/navigation"; // CÓ SẴN (Next.js) - đọc id từ URL
import {
  Container,
  Spinner,
  Alert,
  Table,
  Row,
  Col,
  Card,
} from "react-bootstrap"; // CÓ SẴN
import Link from "next/link"; // CÓ SẴN
import Image from "next/image"; // CÓ SẴN (Next.js) - component ảnh tối ưu
import api from "@/services/api"; // TỰ TẠO
import { formatPrice } from "@/utils/formatPrice"; // TỰ TẠO - định dạng giá

// Kiểu 1 tiện ích / liên kết vùng (TỰ TẠO)
interface MucTen {
  id: number;
  name: string;
}

// Kiểu dữ liệu chi tiết dự án (TỰ TẠO)
interface DuAnChiTiet {
  id: number;
  _name: string | null;
  address: string | null;
  slogan: string | null;
  acreage: string | null;
  num_block: number | null;
  num_floors: string | null;
  num_apartment: number | null;
  province?: { _name: string };
  district?: { _name: string };
  investorInfo?: { name: string };
  contractor?: { name: string };
  designer?: { name: string };
  listings?: {
    id: number;
    title: string | null;
    price: number;
    acreage: string | null;
  }[];
}

// Kiểu cả gói data trả về (TỰ TẠO)
interface ChiTietData {
  duAn: DuAnChiTiet;
  tienIch: MucTen[];
  lienKetVung: MucTen[];
}

export default function ProjectDetailPage() {
  const params = useParams(); // lấy id từ URL, ví dụ /du-an/0 thì params.id = "0"
  const [data, setData] = useState<ChiTietData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Gọi API lấy chi tiết dự án (TỰ TẠO)
  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const res = await api.get(`/projects/${params.id}`);
        setData(res.data.data); // { duAn, tienIch, lienKetVung }
      } catch {
        setError("Không tìm thấy dự án");
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [params.id]);

  // Đang tải
  if (loading) {
    return (
      <Container className="py-5 text-center">
        <Spinner animation="border" />
        <p className="mt-2">Đang tải...</p>
      </Container>
    );
  }

  // Lỗi hoặc không tìm thấy
  if (error || !data) {
    return (
      <Container className="py-5">
        <Alert variant="warning">{error || "Không tìm thấy dự án"}</Alert>
      </Container>
    );
  }

  // Tới đây chắc chắn có dữ liệu - tách ra cho gọn
  const { duAn, tienIch, lienKetVung } = data;

  return (
    <Container className="py-4">
      {/* Ảnh dự án */}
      <div
        className="rounded mb-3 position-relative"
        style={{ height: 240, overflow: "hidden" }}
      >
        <Image
          src="https://placehold.co/800x240/e2e8f0/64748b?text=Du+An"
          alt={duAn._name || "Dự án"}
          fill
          unoptimized={true}
          style={{ objectFit: "cover" }}
        />
      </div>

      {/* Tên + địa chỉ + slogan */}
      <h2 className="mb-1">{duAn._name || "(Chưa có tên)"}</h2>
      <p className="text-muted mb-1">
        {duAn.address || "Đang cập nhật địa chỉ"}
      </p>
      {duAn.slogan && (
        <p className="fst-italic text-secondary mb-4">{duAn.slogan}</p>
      )}

      {/* Bảng thông tin dự án */}
      <h5 className="mb-2">Thông tin dự án</h5>
      <Table bordered className="mb-4">
        <tbody>
          <tr>
            <td className="text-muted" style={{ width: "40%" }}>
              Tổng diện tích
            </td>
            <td>{duAn.acreage ? `${duAn.acreage} m2` : "Đang cập nhật"}</td>
          </tr>
          <tr>
            <td className="text-muted">Số block</td>
            <td>
              {duAn.num_block ? `${duAn.num_block} block` : "Đang cập nhật"}
            </td>
          </tr>
          <tr>
            <td className="text-muted">Số tầng</td>
            <td>{duAn.num_floors || "Đang cập nhật"}</td>
          </tr>
          <tr>
            <td className="text-muted">Số căn hộ</td>
            <td>
              {duAn.num_apartment
                ? `${duAn.num_apartment} căn`
                : "Đang cập nhật"}
            </td>
          </tr>
          <tr>
            <td className="text-muted">Chủ đầu tư</td>
            <td>{duAn.investorInfo?.name || "Đang cập nhật"}</td>
          </tr>
          <tr>
            <td className="text-muted">Nhà thầu</td>
            <td>{duAn.contractor?.name || "Đang cập nhật"}</td>
          </tr>
          <tr>
            <td className="text-muted">Đơn vị thiết kế</td>
            <td>{duAn.designer?.name || "Đang cập nhật"}</td>
          </tr>
        </tbody>
      </Table>

      {/* Tiện ích + Liên kết vùng */}
      <Row className="mb-4">
        <Col md={6} className="mb-3">
          <h5 className="mb-2">Tiện ích nội khu</h5>
          {tienIch.length === 0 ? (
            <p className="text-muted">Đang cập nhật</p>
          ) : (
            <div className="d-flex flex-wrap gap-2">
              {tienIch.map((t) => (
                <span
                  key={t.id}
                  className="badge bg-primary-subtle text-primary"
                >
                  {t.name}
                </span>
              ))}
            </div>
          )}
        </Col>

        <Col md={6} className="mb-3">
          <h5 className="mb-2">Liên kết vùng</h5>
          {lienKetVung.length === 0 ? (
            <p className="text-muted">Đang cập nhật</p>
          ) : (
            <ul className="mb-0">
              {lienKetVung.map((v) => (
                <li key={v.id}>{v.name}</li>
              ))}
            </ul>
          )}
        </Col>
      </Row>


      {/* Bất động sản thuộc dự án */}
      <h5 className="mb-2">
        Bất động sản thuộc dự án ({duAn.listings?.length || 0})
      </h5>
      {!duAn.listings || duAn.listings.length === 0 ? ( //listings = danh sách bất động sản thuộc dự án
        <p className="text-muted">Chưa có tin đăng nào trong dự án này.</p>
      ) : (
        <Row>
          {duAn.listings.map((bds) => (
            <Col key={bds.id} md={6} lg={4} className="mb-4">
              <Card className="h-100 shadow-sm">
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="fs-6">
                    {bds.title || "(Chưa có tiêu đề)"}
                  </Card.Title>
                  <Card.Text className="text-muted small mb-1">
                    {bds.acreage ? `${bds.acreage} m2` : ""}
                  </Card.Text>
                  <Card.Text className="fw-bold text-primary">
                    {formatPrice(bds.price)}
                  </Card.Text>
                  <Link
                    href={`/tin-dang/${bds.id}`}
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
