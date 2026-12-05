import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import {
  ContactInfoCards,
  ContactForm,
  ShowroomMap,
  ContactFaq,
} from '@/features/contact';
import { PATHS } from '@/router/paths';
import './ContactPage.scss';

export default function ContactPage() {
  useEffect(function () {
    document.title = 'Liên hệ xưởng may & Showroom | VERDE';
  }, []);

  return (
    <div className="contact-page">
      <Header />

      <main className="contact-page-container">
        <nav className="contact-breadcrumbs">
          <Link to={PATHS.HOME}>Trang chủ</Link>
          <span className="breadcrumb-separator">&gt;</span>
          <span className="current-page">Liên hệ & Showroom</span>
        </nav>

        <section className="contact-hero-banner">
          <span className="contact-hero-badge">
            <i className="fa-solid fa-headset"></i>
            KẾT NỐI CÙNG VERDE
          </span>
          <h1 className="contact-hero-title">Liên hệ xưởng may & Showroom</h1>
          <p className="contact-hero-subtitle">
            Chúng tôi luôn sẵn sàng lắng nghe, tư vấn và đồng hành cùng quý doanh nghiệp kiến tạo hình ảnh đồng phục chuyên nghiệp và chỉn chu nhất.
          </p>
        </section>

        <ContactInfoCards />

        <div className="contact-layout-split">
          <ContactForm />

          <div className="contact-side-highlights">
            <div className="highlights-card">
              <span className="card-badge">CAM KẾT DỊCH VỤ B2B</span>
              <h3 className="card-title">Vì sao hơn 500+ doanh nghiệp chọn VERDE?</h3>

              <div className="highlights-list">
                <div className="highlight-row">
                  <div className="highlight-icon">
                    <i className="fa-solid fa-clock-rotate-left"></i>
                  </div>
                  <div>
                    <h4 className="highlight-title">May mẫu thực tế trong 48h</h4>
                    <p className="highlight-desc">
                      Lên mẫu vải thật và áo thử tận nơi để bạn an tâm duyệt chất lượng trước khi may hàng loạt.
                    </p>
                  </div>
                </div>

                <div className="highlight-row">
                  <div className="highlight-icon">
                    <i className="fa-solid fa-microchip"></i>
                  </div>
                  <div>
                    <h4 className="highlight-title">Công nghệ thêu Barudan Nhật Bản</h4>
                    <p className="highlight-desc">
                      Mũi thêu sắc sảo, bền màu trên 2 năm, thể hiện đẳng cấp nhận diện thương hiệu công ty.
                    </p>
                  </div>
                </div>

                <div className="highlight-row">
                  <div className="highlight-icon">
                    <i className="fa-solid fa-shield-check"></i>
                  </div>
                  <div>
                    <h4 className="highlight-title">Bảo hành đường may 12 tháng</h4>
                    <p className="highlight-desc">
                      Quy chuẩn kiểm tra KCS 4 lớp, cam kết 1 đổi 1 miễn phí nếu sản phẩm có lỗi từ nhà sản xuất.
                    </p>
                  </div>
                </div>

                <div className="highlight-row">
                  <div className="highlight-icon">
                    <i className="fa-solid fa-truck-fast"></i>
                  </div>
                  <div>
                    <h4 className="highlight-title">Giao hàng đúng hẹn hợp đồng</h4>
                    <p className="highlight-desc">
                      Hệ sinh thái xưởng dệt may khép kín đảm bảo tiến độ chính xác cho các sự kiện khai trương và kỷ niệm.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="direct-call-box">
              <span className="direct-call-label">CẦN TƯ VẤN GẤP?</span>
              <h4 className="direct-call-title">Gọi trực tiếp cho Trưởng phòng Báo giá</h4>
              <p className="direct-call-desc">
                Hỗ trợ tính toán định mức chi phí và gửi giải pháp thiết kế sơ bộ ngay trong cuộc gọi.
              </p>

              <div className="direct-call-actions">
                <a href="tel:18006868" className="btn-phone-call">
                  <i className="fa-solid fa-phone"></i>
                  <span>1800 6868 (Miễn phí)</span>
                </a>

                <a
                  href="https://zalo.me"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-zalo-direct"
                >
                  <i className="fa-regular fa-comment-dots"></i>
                  <span>Chat Zalo Doanh Nghiệp</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <ShowroomMap />

        <ContactFaq />
      </main>

      <Footer />
    </div>
  );
}

