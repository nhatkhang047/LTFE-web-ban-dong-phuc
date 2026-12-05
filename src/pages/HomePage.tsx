import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import ProductCard from '@/components/ProductCard';
import { catalogProducts } from '@/mock/catalogProducts';
import { Link } from 'react-router-dom';
import './HomePage.scss';

const categories = [
  {
    title: 'Áo polo đồng phục',
    description: 'Lịch sự, năng động cho môi trường làm việc',
    image: catalogProducts[0].image,
    query: 'polo',
  },
  {
    title: 'Áo thun đồng phục',
    description: 'Thoải mái cho hoạt động tập thể và sự kiện',
    image: catalogProducts[1].image,
    query: 'tshirt',
  },
  {
    title: 'Áo sơ mi công sở',
    description: 'Chỉn chu, chuyên nghiệp mỗi ngày',
    image: catalogProducts[2].image,
    query: 'shirt',
  },
  {
    title: 'Quần & đồng phục khác',
    description: 'Hoàn thiện diện mạo đồng bộ cho đội ngũ',
    image: catalogProducts[3].image,
    query: 'pants',
  },
];

const benefits = [
  {
    icon: '✦',
    title: 'Chất liệu chọn lọc',
    description: 'Nhiều lựa chọn vải phù hợp với nhu cầu sử dụng và ngân sách.',
  },
  {
    icon: '◈',
    title: 'Thiết kế theo yêu cầu',
    description: 'Tư vấn màu sắc, kiểu dáng và vị trí in thêu logo doanh nghiệp.',
  },
  {
    icon: '✓',
    title: 'Đồng bộ nhận diện',
    description: 'Tạo hình ảnh chuyên nghiệp, thống nhất cho đội ngũ của bạn.',
  },
  {
    icon: '♡',
    title: 'Hỗ trợ tận tâm',
    description: 'Đồng hành từ khâu chọn mẫu đến khi hoàn tất đơn hàng.',
  },
];

const processSteps = [
  ['01', 'Tiếp nhận nhu cầu', 'Chia sẻ số lượng, mục đích sử dụng và phong cách mong muốn.'],
  ['02', 'Tư vấn mẫu & chất liệu', 'Lựa chọn kiểu dáng, màu sắc, chất vải và phương án in thêu.'],
  ['03', 'Xác nhận thiết kế', 'Thống nhất mẫu đồng phục và thông tin đơn hàng.'],
  ['04', 'Hoàn thiện & giao hàng', 'Theo dõi tiến độ và nhận sản phẩm theo thỏa thuận.'],
];

export default function HomePage() {
  document.title = 'VERDE | Đồng phục doanh nghiệp';

  const newArrivals = catalogProducts.slice(0, 4);
  const featuredProducts = catalogProducts.slice(4, 8);

  return (
      <div className="home-page">
        <Header />

        <main>
          <section className="home-hero">
            <div className="home-hero__content">
              <span className="home-eyebrow">VERDE · ĐỒNG PHỤC DOANH NGHIỆP</span>
              <h1>Đồng phục chỉn chu.<br /><span>Đội ngũ tự tin.</span></h1>
              <p>
                Cùng VERDE xây dựng hình ảnh chuyên nghiệp cho doanh nghiệp
                với những thiết kế đồng phục hiện đại, thoải mái và phù hợp
                với bản sắc thương hiệu.
              </p>
              <div className="home-hero__actions">
                <Link to="/san-pham" className="home-button home-button--primary">Khám phá sản phẩm</Link>
                <Link to="/lien-he" className="home-button home-button--text">Tư vấn đồng phục <span>↗</span></Link>
              </div>
              <div className="home-hero__note">
                <span>●</span> Giải pháp đồng phục cho doanh nghiệp và đội nhóm
              </div>
            </div>
            <div className="home-hero__visual">
              <img
                  src={catalogProducts[0].image}
                  alt="Áo polo đồng phục VERDE"
              />
              <div className="home-hero__floating">
                <strong>VERDE</strong>
                <span>Wear your identity</span>
              </div>
            </div>
          </section>

          <section className="home-categories section-wrap" id="danh-muc">
            <div className="home-section-heading">
              <div>
                <span className="home-eyebrow">TÌM KIẾM THEO NHU CẦU</span>
                <h2>Danh mục đồng phục</h2>
                <p>Những lựa chọn thiết yếu cho hình ảnh chuyên nghiệp của đội ngũ.</p>
              </div>
              <Link to="/san-pham" className="home-view-all">Xem tất cả sản phẩm ↗</Link>
            </div>
            <div className="home-category-grid">
              {categories.map((category) => (
                  <Link
                      to="/san-pham"
                      className="home-category-card"
                      key={category.title}
                  >
                    <div className="home-category-card__image">
                      <img src={category.image} alt={category.title} loading="lazy" />
                      <span className="home-category-card__arrow">↗</span>
                    </div>
                    <h3>{category.title}</h3>
                    <p>{category.description}</p>
                  </Link>
              ))}
            </div>
          </section>

          <section className="home-benefits">
            <div className="section-wrap">
              <div className="home-section-heading home-section-heading--center">
                <div>
                  <span className="home-eyebrow">GIÁ TRỊ VERDE MANG ĐẾN</span>
                  <h2>Không chỉ là đồng phục</h2>
                  <p>Là cách doanh nghiệp thể hiện tinh thần và bản sắc riêng.</p>
                </div>
              </div>
              <div className="home-benefit-grid">
                {benefits.map((benefit) => (
                    <article className="home-benefit" key={benefit.title}>
                      <span className="home-benefit__icon">{benefit.icon}</span>
                      <h3>{benefit.title}</h3>
                      <p>{benefit.description}</p>
                    </article>
                ))}
              </div>
            </div>
          </section>

          <section className="home-products section-wrap" id="san-pham-moi">
            <div className="home-section-heading">
              <div>
                <span className="home-eyebrow">GỢI Ý DÀNH CHO BẠN</span>
                <h2>Sản phẩm nổi bật</h2>
                <p>Một số mẫu đồng phục được lựa chọn từ bộ sưu tập VERDE.</p>
              </div>
              <Link to="/san-pham" className="home-view-all">Khám phá toàn bộ ↗</Link>
            </div>
            <div className="home-product-grid">
              {newArrivals.map((product) => (
                  <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </section>

          <section className="home-custom">
            <div className="home-custom__image">
              <img src={catalogProducts[2].image} alt="Thiết kế áo sơ mi đồng phục" loading="lazy" />
            </div>
            <div className="home-custom__content">
              <span className="home-eyebrow">THIẾT KẾ DÀNH RIÊNG CHO DOANH NGHIỆP</span>
              <h2>Mang bản sắc thương hiệu vào từng thiết kế</h2>
              <p>
                Từ màu sắc chủ đạo đến logo in thêu, VERDE giúp doanh nghiệp
                tạo nên bộ đồng phục hài hòa với hình ảnh và văn hóa đội ngũ.
              </p>
              <ul>
                <li>Tư vấn kiểu dáng và chất liệu</li>
                <li>Lựa chọn màu sắc theo nhận diện thương hiệu</li>
                <li>Gợi ý phương án in hoặc thêu logo</li>
              </ul>
              <Link to="/lien-he" className="home-button home-button--light">Trao đổi nhu cầu của bạn ↗</Link>
            </div>
          </section>

          <section className="home-products home-featured section-wrap">
            <div className="home-section-heading">
              <div>
                <span className="home-eyebrow">HOÀN THIỆN BỘ ĐỒNG PHỤC</span>
                <h2>Thêm lựa chọn cho đội ngũ</h2>
              </div>
              <Link to="/san-pham" className="home-view-all">Xem danh mục ↗</Link>
            </div>
            <div className="home-product-grid">
              {featuredProducts.map((product) => (
                  <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </section>

          <section className="home-process section-wrap">
            <div className="home-section-heading">
              <div>
                <span className="home-eyebrow">ĐẶT MAY ĐƠN GIẢN</span>
                <h2>Quy trình làm việc</h2>
                <p>VERDE đồng hành cùng bạn qua từng bước lựa chọn đồng phục.</p>
              </div>
            </div>
            <div className="home-process-grid">
              {processSteps.map(([number, title, description]) => (
                  <article className="home-process-card" key={number}>
                    <span>{number}</span>
                    <h3>{title}</h3>
                    <p>{description}</p>
                  </article>
              ))}
            </div>
          </section>

          <section className="home-contact">
            <div>
              <span className="home-eyebrow">BẮT ĐẦU CÙNG VERDE</span>
              <h2>Sẵn sàng tạo nên diện mạo mới cho đội ngũ?</h2>
              <p>Liên hệ với chúng tôi để được tư vấn mẫu đồng phục phù hợp.</p>
            </div>
            <Link to="/lien-he" className="home-button home-button--light">Liên hệ tư vấn ↗</Link>
          </section>
        </main>

        <Footer />
      </div>
  );
}
