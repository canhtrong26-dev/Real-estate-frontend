// Trang Dashboard Admin (TỰ TẠO)
"use client";
import { useEffect, useState } from "react";
import { Row, Col, Card, Spinner } from "react-bootstrap";
import api from "@/services/api";
import { AxiosError } from "axios";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalListings: 0,
    totalUsers: 0,
    totalContacts: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const token = localStorage.getItem("accessToken");
        const headers = { Authorization: `Bearer ${token}` };

        const [listingsRes, usersRes, contactsRes] = await Promise.all([
          api.get("/realestate", { headers }),
          api.get("/users", { headers }),
          api.get("/contacts", { headers }),
        ]);

        setStats({
          totalListings: listingsRes.data.data?.length || 0,
          totalUsers: usersRes.data.data?.length || 0,
          totalContacts: contactsRes.data.data?.length || 0,
        });
      } catch (err: unknown) {
        if (err instanceof AxiosError) {
          console.error("Lỗi tải thống kê:", err.response?.data?.message);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" />
        <p className="mt-2">Đang tải...</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="mb-4">Dashboard</h2>
      <Row>
        <Col md={4} className="mb-4">
          <Card className="shadow-sm text-center">
            <Card.Body>
              <h1 className="text-primary">{stats.totalListings}</h1>
              <Card.Text className="text-muted">Tin đăng</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4} className="mb-4">
          <Card className="shadow-sm text-center">
            <Card.Body>
              <h1 className="text-success">{stats.totalUsers}</h1>
              <Card.Text className="text-muted">Người dùng</Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4} className="mb-4">
          <Card className="shadow-sm text-center">
            <Card.Body>
              <h1 className="text-warning">{stats.totalContacts}</h1>
              <Card.Text className="text-muted">Liên hệ</Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </div>
  );
}