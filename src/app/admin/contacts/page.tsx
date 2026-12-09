// Trang quản lý liên hệ (TỰ TẠO)
"use client";
import { useEffect, useState } from "react"; // CÓ SẴN (React)
import { Table, Button, Spinner, Alert } from "react-bootstrap"; // CÓ SẴN (thư viện)
import api from "@/services/api"; // TỰ TẠO
import { AxiosError } from "axios"; // CÓ SẴN (thư viện)

// Kiểu dữ liệu Contact (TỰ TẠO)
interface Contact {
  id: number;
  name: string;
  email: string;
  phone: string;
  message: string;
  createdAt?: string;
}

export default function AdminContacts() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Gọi API lấy danh sách liên hệ (TỰ TẠO)
  const fetchContacts = async () => {
    const token = localStorage.getItem("accessToken");
    const headers = { Authorization: `Bearer ${token}` };
    try {
      const res = await api.get("/contacts", { headers });
      setContacts(res.data.data || []);
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        setError(err.response?.data?.message || "Lỗi tải danh sách");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  // Xóa liên hệ (TỰ TẠO)
  const handleDelete = async (id: number) => {
    if (!confirm("Bạn có chắc muốn xóa liên hệ này?")) return;
    const token = localStorage.getItem("accessToken");
    const headers = { Authorization: `Bearer ${token}` };
    try {
      await api.delete(`/contacts/${id}`, { headers });
      fetchContacts();
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        alert(err.response?.data?.message || "Lỗi khi xóa");
      }
    }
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
      <h2 className="mb-4">Quản lý liên hệ</h2>
      {error && <Alert variant="danger">{error}</Alert>}

      <Table striped bordered hover responsive>
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Họ tên</th>
            <th>Email</th>
            <th>SĐT</th>
            <th>Nội dung</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.email}</td>
              <td>{item.phone || "Chưa có"}</td>
              <td>{item.message}</td>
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

      {contacts.length === 0 && (
        <p className="text-center text-muted">Chưa có liên hệ nào.</p>
      )}
    </div>
  );
}
