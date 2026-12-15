// Trang danh sách tin đăng - lọc và phân trang qua backend (TỰ TẠO)
"use client";
import { useEffect, useState, useCallback } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Spinner,
  Form,
  Button,
} from "react-bootstrap"; // CÓ SẴN (thư viện)
import Link from "next/link"; // CÓ SẴN (Next.js)
import api from "@/services/api"; // axios tự tạo để gọi backend
import { RealEstate } from "@/types/realestate"; // kiểu dữ liệu tin đăng
import { formatPrice } from "@/utils/formatPrice";

// Kiểu dữ liệu địa chỉ trả về từ API (TỰ TẠO)
interface DiaChi {
  id: number;
  _name: string;
}

export default function ListingPage() {
  // Danh sách tin + trạng thái tải
  const [listings, setListings] = useState<RealEstate[]>([]);
  const [loading, setLoading] = useState(true);

  // Các lựa chọn cho select địa chỉ
  const [tinhList, setTinhList] = useState<DiaChi[]>([]); // danh sách tỉnh
  const [huyenList, setHuyenList] = useState<DiaChi[]>([]); // danh sách huyện
  const [xaList, setXaList] = useState<DiaChi[]>([]); // danh sách xã

  // Giá trị bộ lọc người dùng chọn
  const [provinceId, setProvinceId] = useState(""); // tỉnh đang chọn
  const [districtId, setDistrictId] = useState(""); // huyện đang chọn
  const [wardsId, setWardsId] = useState(""); // xã đang chọn
  const [search, setSearch] = useState(""); // từ khóa

  const [loaiBds, setLoaiBds] = useState(""); // loại BĐS
  const [nhuCau, setNhuCau] = useState(""); // nhu cầu
  const [giaMin, setGiaMin] = useState(""); // giá tối thiểu
  const [giaMax, setGiaMax] = useState(""); // giá tối đa
  const [sapXep, setSapXep] = useState(""); // cách sắp xếp

  // Phân trang
  const [page, setPage] = useState(1); // trang hiện tại
  const [totalPages, setTotalPages] = useState(1); // tổng số trang
  const [total, setTotal] = useState(0); // tổng số tin

  // Tải danh sách tỉnh 1 lần khi mở trang (TỰ TẠO)
  useEffect(() => {
    const fetchTinh = async () => {
      try {
        const res = await api.get("/address/provinces");
        setTinhList(res.data.data || []);
      } catch {
        console.error("Lỗi tải danh sách tỉnh");
      }
    };
    fetchTinh();
  }, []);

  // Khi đổi tỉnh: tải lại danh sách huyện của tỉnh đó (TỰ TẠO)
  useEffect(() => {
    // Reset huyện + xã mỗi khi đổi tỉnh
    setDistrictId("");
    setWardsId("");
    setHuyenList([]);
    setXaList([]);

    if (!provinceId) return; // chưa chọn tỉnh thì dừng

    const fetchHuyen = async () => {
      try {
        const res = await api.get("/address/districts", {
          params: { province_id: provinceId },
        });
        setHuyenList(res.data.data || []);
      } catch {
        console.error("Lỗi tải danh sách huyện");
      }
    };
    fetchHuyen();
  }, [provinceId]);

  // Khi đổi huyện: tải lại danh sách xã của huyện đó (TỰ TẠO)
  useEffect(() => {
    setWardsId(""); // reset xã khi đổi huyện
    setXaList([]);

    if (!districtId) return; // chưa chọn huyện thì dừng

    const fetchXa = async () => {
      try {
        const res = await api.get("/address/wards", {
          params: { district_id: districtId },
        });
        setXaList(res.data.data || []);
      } catch {
        console.error("Lỗi tải danh sách xã");
      }
    };
    fetchXa();
  }, [districtId]);

  // Hàm gọi backend lấy danh sách tin theo bộ lọc + trang (TỰ TẠO)
  const fetchListings = useCallback(
    async (trang = 1) => {
      setLoading(true);
      try {
        const res = await api.get("/realestate", {
          params: {
            //Axios tự động chuyển object params thành chuỗi url
            page: trang,
            limit: 9, // 9 tin mỗi trang (3 cột x 3 hàng)
            search: search || undefined,
            province_id: provinceId || undefined,
            district_id: districtId || undefined,
            wards_id: wardsId || undefined,
            type: loaiBds || undefined,
            request: nhuCau || undefined,
            price_min: giaMin || undefined,
            price_max: giaMax || undefined,
            sort: sapXep || undefined,
          },
        });
        setListings(res.data.data || []); // danh sách tin trả về từ backend
        setTotalPages(res.data.pagination?.totalPages || 1); // tổng số trang trả về từ backend
        setTotal(res.data.pagination?.total || 0); // tổng số tin trả về từ backend
        setPage(trang);
      } catch {
        console.error("Lỗi tải danh sách tin");
      } finally {
        setLoading(false);
      }
    },
    [
      search,
      provinceId,
      districtId,
      wardsId,
      loaiBds,
      nhuCau,
      giaMin,
      giaMax,
      sapXep,
    ],
  );

  // Tải danh sách lần đầu khi mở trang (TỰ TẠO)
  useEffect(() => {
    fetchListings(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <Container className="py-4">
      <h2 className="mb-4">Danh sách bất động sản</h2>

      {/* Bộ lọc tìm kiếm (TỰ TẠO) */}
      <Form
        onSubmit={(e) => {
          e.preventDefault(); // chặn reload trang mặc định của form
          fetchListings(1); // tìm từ trang 1
        }}
        className="border rounded p-3 mb-4 bg-light"
      >
        <Row className="g-3 mb-3">
          {/* Select tỉnh */}
          <Col md={4}>
            <Form.Label>Tỉnh / thành</Form.Label>
            <Form.Select // dropdown chọn tỉnh, khi đổi sẽ gọi setProvinceId
              value={provinceId}
              onChange={(e) => setProvinceId(e.target.value)}
            >
              <option value="">-- Tất cả --</option>
              {tinhList.map((t) => (
                <option key={t.id} value={t.id}>
                  {t._name}
                </option>
              ))}
            </Form.Select>
          </Col>

          {/* Select huyện - khóa khi chưa chọn tỉnh */}
          <Col md={4}>
            <Form.Label>Quận / huyện</Form.Label>
            <Form.Select // dropdown chọn huyện, khi đổi sẽ gọi setDistrictId
              value={districtId}
              onChange={(e) => setDistrictId(e.target.value)}
              disabled={!provinceId}
            >
              <option value="">-- Tất cả --</option>
              {huyenList.map((h) => (
                <option key={h.id} value={h.id}>
                  {h._name}
                </option>
              ))}
            </Form.Select>
          </Col>

          {/* Select xã - khóa khi chưa chọn huyện */}
          <Col md={4}>
            <Form.Label>Phường / xã</Form.Label>
            <Form.Select // dropdown chọn xã, khi đổi sẽ gọi setWardsId
              value={wardsId}
              onChange={(e) => setWardsId(e.target.value)}
              disabled={!districtId}
            >
              <option value="">-- Tất cả --</option>
              {xaList.map((x) => (
                <option key={x.id} value={x.id}>
                  {x._name}
                </option>
              ))}
            </Form.Select>
          </Col>
        </Row>

        <Row className="g-3 mb-3">
          {/* Loại BĐS */}
          <Col md={3}>
            <Form.Label>Loại BĐS</Form.Label>
            <Form.Select
              value={loaiBds}
              onChange={(e) => setLoaiBds(e.target.value)}
            >
              <option value="">-- Tất cả --</option>
              <option value="0">Đất</option>
              <option value="1">Nhà ở</option>
              <option value="2">Căn hộ / Chung cư</option>
              <option value="3">Văn phòng</option>
              <option value="4">Mặt bằng kinh doanh</option>
              <option value="5">Phòng trọ</option>
            </Form.Select>
          </Col>

          {/* Nhu cầu */}
          <Col md={3}>
            <Form.Label>Nhu cầu</Form.Label>
            <Form.Select
              value={nhuCau}
              onChange={(e) => setNhuCau(e.target.value)}
            >
              <option value="">-- Tất cả --</option>
              <option value="0">Cần bán</option>
              <option value="2">Cần mua</option>
              <option value="3">Cho thuê</option>
              <option value="4">Cần thuê</option>
            </Form.Select>
          </Col>

          {/* Giá từ */}
          <Col md={3}>
            <Form.Label>Giá từ (đồng)</Form.Label>
            <Form.Control
              type="number"
              placeholder="VD: 2000000000"
              value={giaMin}
              onChange={(e) => setGiaMin(e.target.value)}
            />
          </Col>

          {/* Giá đến */}
          <Col md={3}>
            <Form.Label>Giá đến (đồng)</Form.Label>
            <Form.Control
              type="number"
              placeholder="VD: 5000000000"
              value={giaMax}
              onChange={(e) => setGiaMax(e.target.value)}
            />
          </Col>
        </Row>
        <Row className="g-3">
          <Col md={6}>
            <Form.Label>Từ khóa</Form.Label>
            <Form.Control // input tìm kiếm, khi đổi sẽ gọi setSearch
              type="text"
              placeholder="Tìm theo tiêu đề..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </Col>
          <Col md={3} className="d-flex align-items-end">
            <Col md={3}>
              <Form.Label>Sắp xếp</Form.Label>
              <Form.Select
                value={sapXep}
                onChange={(e) => setSapXep(e.target.value)}
              >
                <option value="">Mới nhất</option>
                <option value="price_asc">Giá tăng dần</option>
                <option value="price_desc">Giá giảm dần</option>
                <option value="acreage_desc">Diện tích lớn nhất</option>
              </Form.Select>
            </Col>
            <Button type="submit" variant="primary" className="w-100">
              Tìm kiếm
            </Button>
          </Col>
        </Row>
      </Form>

      {/* Kết quả danh sách (TỰ TẠO) */}
      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" />
          <p className="mt-2">Đang tải...</p>
        </div>
      ) : listings.length === 0 ? (
        <p className="text-center text-muted py-5">
          Không tìm thấy tin đăng nào.
        </p>
      ) : (
        <>
          <p className="text-muted mb-3">Tìm thấy {total} tin</p>
          <Row>
            {listings.map((item) => (
              <Col key={item.id} md={6} lg={4} className="mb-4">
                <Card className="h-100 shadow-sm">
                  <Card.Img
                    variant="top"
                    src={
                      item.images && item.images.length > 0
                        ? item.images[0].image_url
                        : "https://placehold.co/400x200/e2e8f0/64748b?text=No+Image"
                    }
                    style={{ height: 200, objectFit: "cover" }}
                  />
                  <Card.Body className="d-flex flex-column">
                    <Card.Title className="fs-6">
                      {item.title || "(Chưa có tiêu đề)"}
                    </Card.Title>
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

          {/* Phân trang (TỰ TẠO) */}
          <div className="d-flex justify-content-center align-items-center gap-3 mt-3">
            <Button
              variant="outline-secondary"
              size="sm"
              disabled={page <= 1}
              onClick={() => fetchListings(page - 1)}
            >
              Trước
            </Button>
            <span>
              Trang {page} / {totalPages}
            </span>
            <Button
              variant="outline-secondary"
              size="sm"
              disabled={page >= totalPages}
              onClick={() => fetchListings(page + 1)}
            >
              Sau
            </Button>
          </div>
        </>
      )}
    </Container>
  );
}
