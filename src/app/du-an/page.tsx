// Trang danh sách dự án (TỰ TẠO)
"use client";
import { useEffect, useState, useCallback } from "react";
import { Container, Row, Col, Card, Spinner, Button } from "react-bootstrap"; // CÓ SẴN (thư viện)
import Link from "next/link"; // CÓ SẴN (Next.js)
import api from "@/services/api"; // axios tự tạo


interface Project { //khai báo kiểu dữ liệu cho dự án
  id: number;
  _name: string | null;
  address: string | null;
  num_apartment: number | null;
  num_block: number | null;
  num_floors: string | null;
  province?: { _name: string };
  district?: { _name: string };
  investorInfo?: { name: string };
}

export default function ProjectListPage() {
  const [projects, setProjects] = useState<Project[]>([]);  //danh sách dự án lấy về
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [total, setTotal] = useState(0);        //tổng số dự án


  // Gọi backend lấy danh sách dự án (TỰ TẠO)
  const fetchProjects = useCallback(async (trang = 1) => {
    setLoading(true);   //bật spinner
    try {
      const res = await api.get("/projects", {
        params: { page: trang, limit: 9 },
      });
      setProjects(res.data.data || []); //lưu mảng dự án vào state
      setTotalPages(res.data.pagination?.totalPages || 1);      //lưu tổng số trang
      setTotal(res.data.pagination?.total || 0);    //lưu tổng số dự án
      setPage(trang);
    } catch {
      console.error("Lỗi tải danh sách dự án");
    } finally {
      setLoading(false);    //tắt spinner (dù thành công hay lỗi)
    }
  }, []);

  // Tải lần đầu khi mở trang (TỰ TẠO)
  useEffect(() => {
    fetchProjects(1);
  }, [fetchProjects]);

    return (
    <Container className="py-4">
      <h2 className="mb-1">Dự án bất động sản</h2>
      <p className="text-muted mb-4">Tìm thấy {total} dự án</p>

      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" />
          <p className="mt-2">Đang tải...</p>
        </div>
      ) : projects.length === 0 ? (
        <p className="text-center text-muted py-5">Chưa có dự án nào.</p>
      ) : (
        <>
          <Row>
            {projects.map((duAn) => (
              <Col key={duAn.id} md={6} lg={4} className="mb-4">
                <Card className="h-100 shadow-sm">
                  <Card.Img
                    variant="top"
                    src="https://placehold.co/400x200/e2e8f0/64748b?text=Du+An"
                    style={{ height: 160, objectFit: "cover" }}
                  />
                  <Card.Body className="d-flex flex-column">
                    <Card.Title className="fs-6">
                      {duAn._name || "(Chưa có tên)"}
                    </Card.Title>
                    <Card.Text className="text-muted small mb-1">
                      {duAn.district?._name
                        ? `${duAn.district._name}, ${duAn.province?._name || ""}`
                        : "Đang cập nhật địa chỉ"}
                    </Card.Text>
                    <Card.Text className="small mb-1">
                      Chủ đầu tư: {duAn.investorInfo?.name || "Đang cập nhật"}
                    </Card.Text>
                    <Card.Text className="small mb-3">
                      {duAn.num_apartment
                        ? `${duAn.num_apartment} căn hộ`
                        : "Đang cập nhật số căn"}
                    </Card.Text>
                    <Link
                      href={`/du-an/${duAn.id}`}
                      className="btn btn-outline-primary mt-auto"
                    >
                      Xem chi tiết
                    </Link>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          {/* Phân trang */}
          <div className="d-flex justify-content-center align-items-center gap-3 mt-3">
            <Button
              variant="outline-secondary"
              size="sm"
              disabled={page <= 1}
              onClick={() => fetchProjects(page - 1)}
            >
              Trước
            </Button>
            <span>Trang {page} / {totalPages}</span>
            <Button
              variant="outline-secondary"
              size="sm"
              disabled={page >= totalPages}
              onClick={() => fetchProjects(page + 1)}
            >
              Sau
            </Button>
          </div>
        </>
      )}
    </Container>
  );
}