// Trang quản lý tin đăng (TỰ TẠO)
"use client";
import { useEffect, useState } from "react"; // CÓ SẴN (React)
import { Table, Button, Spinner, Alert } from "react-bootstrap"; // CÓ SẴN (thư viện)
import api from "@/services/api"; // TỰ TẠO
import { AxiosError } from "axios"; // CÓ SẴN (thư viện)
import { RealEstate } from "@/types/realestate"; 


export default function AdminListings() {
  const [listings, setListings] = useState<RealEstate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const token = localStorage.getItem("accessToken");
  const headers = { Authorization: `Bearer ${token}` };

  // Gọi API lấy danh sách tin đăng (TỰ TẠO)
  const fetchListings = async () => {
    try {
      const res = await api.get("/realestate", { headers });
      setListings(res.data.data || []);
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        setError(err.response?.data?.message || "Lỗi tải danh sách");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListings();
  }, []);

  // Xóa tin đăng (TỰ TẠO)
  const handleDelete = async (id: number) => {
    if (!confirm("Bạn có chắc muốn xóa tin đăng này?")) return;
    try {
      await api.delete(`/realestate/${id}`, { headers });
      // Xóa xong → tải lại danh sách
      fetchListings();
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        alert(err.response?.data?.message || "Lỗi khi xóa");
      }
    }
  };

  // Format giá tiền VND (TỰ TẠO)
  const formatPrice = (price: number) => {
    return price.toLocaleString("vi-VN") + " VND";
  };

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" />
      </div>
    );
  }

  return (
    <div>
      <h2 className="mb-4">Quản lý tin đăng</h2>
      {error && <Alert variant="danger">{error}</Alert>}

      <Table striped bordered hover responsive>
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Tiêu đề</th>
            <th>Giá</th>
            <th>Loại</th>
            <th>Trạng thái</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {listings.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.title}</td>
              <td>{formatPrice(item.price)}</td>
              <td>{item.type}</td>
              <td>{item.status}</td>
              <td>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleDelete(item.id)}
                >
                  Xóa
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {listings.length === 0 && (
        <p className="text-center text-muted">Chưa có tin đăng nào.</p>
      )}
    </div>
  );
}