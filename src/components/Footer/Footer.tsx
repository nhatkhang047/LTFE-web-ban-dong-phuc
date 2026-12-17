import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const [subscriberEmail, setSubscriberEmail] = useState('');
  const [subscribeMessage, setSubscribeMessage] = useState('');
  const [isError, setIsError] = useState(false);

  function handleSubscribe(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const cleanEmail = subscriberEmail.trim();
    if (cleanEmail === '') {
      setIsError(true);
      setSubscribeMessage('Vui lòng nhập email của bạn.');
      return;
    }

    setIsError(false);
    setSubscribeMessage('Đã đăng ký nhận tin cho ' + cleanEmail + '.');
    setSubscriberEmail('');
  }

  let messageClassName = 'footer-subscribe-message';
  if (isError) {
    messageClassName = 'footer-subscribe-message footer-subscribe-message--error';
  }

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-newsletter">
            <h3>KẾT NỐI CÙNG CHÚNG TÔI</h3>

            <p>
              Nhận tin sớm về sản phẩm mới, ưu đãi độc quyền và cảm hứng phong cách.
            </p>

            <form className="footer-subscribe" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="Nhập email của bạn"
                aria-label="Email của bạn"
                value={subscriberEmail}
                onChange={function (event) {
                  setSubscriberEmail(event.target.value);
                }}
              />

              <button type="submit" aria-label="Đăng ký nhận tin">
                <i className="fa-solid fa-arrow-right"></i>
              </button>
            </form>

            {subscribeMessage !== '' && (
              <p className={messageClassName} role="status">
                {subscribeMessage}
              </p>
            )}

            <div className="footer-socials">
              <a href="#" aria-label="Instagram">
                <i className="fa-brands fa-instagram"></i>
              </a>

              <a href="#" aria-label="Facebook">
                <i className="fa-brands fa-facebook-f"></i>
              </a>

              <a href="#" aria-label="Pinterest">
                <i className="fa-brands fa-pinterest-p"></i>
              </a>

              <a href="#" aria-label="Youtube">
                <i className="fa-brands fa-youtube"></i>
              </a>
            </div>
          </div>

          <div className="footer-column">
            <h3>CỬA HÀNG</h3>
            <ul>
              <li><Link to="/san-pham">Hàng mới</Link></li>
              <li><Link to="/san-pham">Bộ sưu tập</Link></li>
              <li><Link to="/san-pham">Trang phục</Link></li>
              <li><Link to="/san-pham">Phụ kiện</Link></li>
              <li><Link to="/san-pham">Ưu đãi</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>HỖ TRỢ KHÁCH HÀNG</h3>
            <ul>
              <li><Link to="/chinh-sach-ho-tro">Trung tâm trợ giúp</Link></li>
              <li><Link to="/chinh-sach-ho-tro#shipping">Vận chuyển & giao hàng</Link></li>
              <li><Link to="/chinh-sach-ho-tro#returns">Đổi trả sản phẩm</Link></li>
              <li><Link to="/huong-dan-size">Hướng dẫn chọn cỡ</Link></li>
              <li><Link to="/lien-he">Liên hệ</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h3>VỀ CHÚNG TÔI</h3>
            <ul>
              <li><a href="#">Giới thiệu</a></li>
              <li><a href="#">Phát triển bền vững</a></li>
              <li><a href="#">Tuyển dụng</a></li>
              <li><a href="#">Tạp chí</a></li>
              <li><Link to="/lien-he">Hệ thống cửa hàng</Link></li>
            </ul>
          </div>

          <div className="footer-brand">
            <Link to="/" className="footer-logo">VERDE</Link>
            <p>
              Thời trang hiện đại cho
              <br />
              nhịp sống năng động.
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © 2025 VERDE Bảo lưu mọi quyền.
          </p>

          <div className="footer-policies">
            <Link to="/chinh-sach-ho-tro#privacy">Chính sách bảo mật</Link>
            <Link to="/chinh-sach-ho-tro#ordering">Điều khoản dịch vụ</Link>
            <Link to="/chinh-sach-ho-tro">Hỗ trợ khách hàng</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
