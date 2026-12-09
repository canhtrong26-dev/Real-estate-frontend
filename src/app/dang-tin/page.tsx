// Trang đăng tin bất động sản 
"use client";
import { useState } from "react"; 
import { Container, Form, Button, Alert } from "react-bootstrap"; 
import { useRouter } from "next/navigation"; 
import api from "@/services/api"; 
import { AxiosError } from "axios"; // CÓ SẴN (thư viện axios)

export default function CreateListingPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    area: "",
    address: "",
    type: "1",
  });
  const [images, setImages] = useState<File[]>([]); // danh sách ảnh chọn
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  // Xử lý khi gõ vào input 
  const handleChange = (        //cập nhật field tương ứng trong form state theo name của input
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };        

  // Xử lý khi chọn ảnh 
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {   //danh sách file user chọn
    if (e.target.files) {   //kiểm tra user có chọn file không (tránh null)

      setImages(Array.from(e.target.files)); // chuyển FileList thành mảng để dễ xử lý
    }
  };
  
  // Xử lý khi bấm đăng tin 
  const handleSubmit = async (e: React.FormEvent) => {  
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const token = localStorage.getItem("accessToken");    //Lấy token từ localStorage (đã lưu khi đăng nhập)
      if (!token) {
        setError("Vui lòng đăng nhập trước");
        setLoading(false);
        return;
      }

      // Bước 1: Tạo tin đăng
      const res = await api.post(
        "/realestate",
        {
          title: form.title,
          description: form.description,
          price: Number(form.price),
          area: Number(form.area),
          address: form.address,
          type: form.type,
        },
        {
          headers: { Authorization: `Bearer ${token}` }, //gửi kèm token để xác thực
        }
      );

      const realestateId = res.data.data.id;    // lấy id tin vừa tạo,dùng để upload ảnh cho đúng tin

      // Bước 2: Upload ảnh (nếu có)
      if (images.length > 0) {
        const formData = new FormData();    // tạo FormData để gửi file ảnh
        images.forEach((img) => {
          formData.append("images", img); // thêm từng ảnh vào FormData
        });
        formData.append("realestate_id", String(realestateId)); // gắn id tin đăng


        await api.post("/images/upload", formData, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",  //báo server: đây là file upload
          },
        });
      }

      setSuccess("Đăng tin thành công!");
      setTimeout(() => {
        router.push(`/tin-dang/${realestateId}`); // chuyển đến trang chi tiết
      }, 1500);
    } catch (err: unknown) {
      if (err instanceof AxiosError) {
        setError(err.response?.data?.message || "Đăng tin thất bại");
      } else {
        setError("Đăng tin thất bại");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container className="py-5" style={{ maxWidth: 600 }}>
      <h2 className="text-center mb-4">Đăng tin bất động sản</h2>

      {error && <Alert variant="danger">{error}</Alert>}
      {success && <Alert variant="success">{success}</Alert>}

      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3">
          <Form.Label>Tiêu đề</Form.Label>
          <Form.Control
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Nhập tiêu đề tin đăng"
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Mô tả</Form.Label>
          <Form.Control
            as="textarea"
            rows={4}
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Nhập mô tả chi tiết"
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Giá (VND)</Form.Label>
          <Form.Control
            type="number"
            name="price"
            value={form.price}
            onChange={handleChange}
            placeholder="Nhập giá"
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Diện tích (m2)</Form.Label>
          <Form.Control
            type="number"
            name="area"
            value={form.area}
            onChange={handleChange}
            placeholder="Nhập diện tích"
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Địa chỉ</Form.Label>
          <Form.Control
            type="text"
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Nhập địa chỉ"
            required
          />
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Loại</Form.Label>
          <Form.Select name="type" value={form.type} onChange={handleChange}>
            <option value="1">Bán</option>
            <option value="2">Cho thuê</option>
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Ảnh (chọn nhiều ảnh)</Form.Label>
          <Form.Control
            type="file"
            accept="image/*"
            multiple
            onChange={handleImageChange}
          />
        </Form.Group>

        <Button type="submit" className="w-100" disabled={loading}>
          {loading ? "Đang xử lý..." : "Đăng tin"}
        </Button>
      </Form>
    </Container>
  );
}