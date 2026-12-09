// Trang cá nhân (TỰ TẠO)
"use client";
import { useState } from "react";
import { Container, Card, Alert } from "react-bootstrap"; // CÓ SẴN (thư viện)

export default function ProfilePage() {
  // Đọc user từ localStorage ngay khi khởi tạo (TỰ TẠO)
  const [user] = useState<any>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("user"); //Đọc dữ liệu user từ localStorage
      return saved ? JSON.parse(saved) : null;
    }
    return null;
  });


  if (!user) {
    return (
      <Container className="py-5">
        <Alert variant="warning">
          Vui lòng đăng nhập để xem thông tin cá nhân.
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="py-4" style={{ maxWidth: 600 }}>
      <h2 className="mb-4">Thông tin cá nhân</h2>

      <Card className="shadow-sm">
        <Card.Body>
          <table className="table mb-0">
            <tbody>
              <tr>
                <th>Họ tên</th>
                <td>{user.name}</td>
              </tr>
              <tr>
                <th>Email</th>
                <td>{user.email}</td>
              </tr>
              <tr>
                <th>Số điện thoại</th>
                <td>{user.phone || "Chưa cập nhật"}</td>
              </tr>
              <tr>
                <th>Vai trò</th>
                <td>{user.role || "customer"}</td>
              </tr>
            </tbody>
          </table>
        </Card.Body>
      </Card>
    </Container>
  );
}
