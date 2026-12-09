// Layout chính cho toàn bộ trang web (TỰ TẠO)
import type { Metadata } from "next"; // CÓ SẴN (Next.js)
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "@/components/Header"; // TỰ TẠO
import Footer from "@/components/Footer"; // TỰ TẠO

export const metadata: Metadata = {
  title: "Sàn giao dịch bất động sản",
  description: "Sàn giao dịch bất động sản trực tuyến",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className="d-flex flex-column min-vh-100">
        <Header />
        <main className="flex-grow-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}