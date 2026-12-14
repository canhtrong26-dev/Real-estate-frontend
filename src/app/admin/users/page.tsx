// Trang quản lý người dùng (TỰ TẠO)
"use client";
import { useEffect, useState } from "react"; // CÓ SẴN (React)
import { Table, Button, Spinner, Alert } from "react-bootstrap"; // CÓ SẴN (thư viện)
import api from "@/services/api"; // TỰ TẠO
import { AxiosError } from "axios"; // CÓ SẴN (thư viện)

// Kiểu dữ liệu User (TỰ TẠO)
interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: string;
}

export default function AdminUsers() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Gọi API lấy danh sách user (TỰ TẠO)
  const fetchUsers = async () => {
    const token = localStorage.getItem("accessToken");
    const headers = { Authorization: `Bearer ${token}` };

    try {
      const res = await api.get("/users", { headers });

      setUsers(res.data.data || []);

    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        setError(err.response?.data?.message || "Lỗi tải danh sách");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // Xóa user (TỰ TẠO)
    const handleDelete = async (id: number) => {
    if (!confirm("Bạn có chắc muốn xóa người dùng này?")) return;
    const token = localStorage.getItem("accessToken");
    const headers = { Authorization: `Bearer ${token}` };
    try {
      await api.delete(`/users/${id}`, { headers });
      fetchUsers();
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
      <h2 className="mb-4">Quản lý người dùng</h2>
      {error && <Alert variant="danger">{error}</Alert>}

      <Table striped bordered hover responsive>
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Họ tên</th>
            <th>Email</th>
            <th>SĐT</th>
            <th>Vai trò</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.phone || "Chưa có"}</td>
              <td>{user.role}</td>
              <td>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleDelete(user.id)}
                >
                  Xóa
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {users.length === 0 && (
        <p className="text-center text-muted">Chưa có người dùng nào.</p>
      )}
    </div>
  );
}
