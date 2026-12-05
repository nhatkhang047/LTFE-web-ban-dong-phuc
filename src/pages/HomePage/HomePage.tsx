import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import ProductCard from '@/components/ProductCard';
import { getProductList } from '@/api';
import { catalogProducts } from '@/mock/catalogProducts';
import { homeBenefits, homeProcessSteps } from '@/mock/homeData';
import type { CatalogProduct } from '@/types/catalog';
import './HomePage.scss';

export default function HomePage() {
  const [productList, setProductList] = useState<CatalogProduct[]>(catalogProducts);

  useEffect(function () {
    document.title = 'VERDE | Đồng phục doanh nghiệp';

    let isActive = true;
    getProductList().then(function (fetchedProducts) {
      if (isActive && fetchedProducts.length > 0) {
        setProductList(fetchedProducts);
      }
    });

    return function () {
      isActive = false;
    };
  }, []);

  const categories = [
    {
      title: 'Áo polo đồng phục',
      description: 'Lịch sự, năng động cho môi trường làm việc',
      image: productList[0] ? productList[0].image : catalogProducts[0].image,
      query: 'polo',
    },
    {
      title: 'Áo thun đồng phục',
      description: 'Thoải mái cho hoạt động tập thể và sự kiện',
      image: productList[1] ? productList[1].image : catalogProducts[1].image,
      query: 'tshirt',
    },
    {
      title: 'Áo sơ mi công sở',
      description: 'Chỉn chu, chuyên nghiệp mỗi ngày',
      image: productList[2] ? productList[2].image : catalogProducts[2].image,
      query: 'shirt',
    },
    {
      title: 'Quần & đồng phục khác',
      description: 'Hoàn thiện diện mạo đồng bộ cho đội ngũ',
      image: productList[3] ? productList[3].image : catalogProducts[3].image,
      query: 'pants',
    },
  ];

  const newArrivals = productList.slice(0, 4);
  const featuredProducts = productList.slice(4, 8);
  const heroImage = productList[0] ? productList[0].image : catalogProducts[0].image;
  const customImage = productList[2] ? productList[2].image : catalogProducts[2].image;

  return (
    <div className="home-page">
      <Header />

      <main>
        <section className="home-hero">
          <div className="home-hero__content">
            <span className="home-eyebrow">VERDE · ĐỒNG PHỤC DOANH NGHIỆP</span>
            <h1>
              Đồng phục chỉn chu.<br />
              <span>Đội ngũ tự tin.</span>
            </h1>
            <p>
              Cùng VERDE xây dựng hình ảnh chuyên nghiệp cho doanh nghiệp
              với những thiết kế đồng phục hiện đại, thoải mái và phù hợp
              với bản sắc thương hiệu.
            </p>
            <div className="home-hero__actions">
              <Link to="/san-pham" className="home-button home-button--primary">
                Khám phá sản phẩm
              </Link>
              <Link to="/lien-he" className="home-button home-button--text">
                <span>Tư vấn đồng phục</span>
                <i className="fa-solid fa-arrow-right"></i>
              </Link>
            </div>
            <div className="home-hero__note">
              <i className="fa-solid fa-circle"></i> Giải pháp đồng phục cho doanh nghiệp và đội nhóm
            </div>
          </div>

          <div className="home-hero__visual">
            <img src={heroImage} alt="Áo polo đồng phục VERDE" />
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
            <Link to="/san-pham" className="home-view-all">
              Xem tất cả sản phẩm <i className="fa-solid fa-arrow-right"></i>
            </Link>
          </div>

          <div className="home-category-grid">
            {categories.map(function (category) {
              return (
                <Link
                  to={'/san-pham?category=' + category.query}
                  className="home-category-card"
                  key={category.title}
                >
                  <div className="home-category-card__image">
                    <img src={category.image} alt={category.title} loading="lazy" />
                    <span className="home-category-card__arrow">
                      <i className="fa-solid fa-arrow-up-right-from-square"></i>
                    </span>
                  </div>
                  <h3>{category.title}</h3>
                  <p>{category.description}</p>
                </Link>
              );
            })}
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
              {homeBenefits.map(function (benefit) {
                return (
                  <article className="home-benefit" key={benefit.title}>
                    <span className="home-benefit__icon">
                      <i className={benefit.icon}></i>
                    </span>
                    <h3>{benefit.title}</h3>
                    <p>{benefit.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="home-products section-wrap" id="san-pham-moi">
          <div className="home-section-heading">
            <div>
              <span className="home-eyebrow">MẪU MỚI NHẤT</span>
              <h2>Mẫu đồng phục mới</h2>
              <p>Cập nhật những thiết kế đồng phục hiện đại, dễ ứng dụng cho nhiều ngành nghề.</p>
            </div>
            <Link to="/san-pham" className="home-view-all">
              Xem tất cả <i className="fa-solid fa-arrow-right"></i>
            </Link>
          </div>

          <div className="home-product-grid">
            {newArrivals.map(function (product) {
              return (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  image={product.image}
                  name={product.name}
                  price={product.price}
                  colors={product.colors}
                  sizes={product.sizes}
                  priceValue={product.priceValue}
                  category={product.category}
                  material={product.material}
                />
              );
            })}
          </div>
        </section>

        <section className="home-custom">
          <div className="home-custom__image">
            <img src={customImage} alt="Thiết kế đồng phục theo yêu cầu VERDE" loading="lazy" />
          </div>
          <div className="home-custom__content">
            <span className="home-eyebrow">THIẾT KẾ THEO YÊU CẦU</span>
            <h2>Tạo bộ đồng phục mang dấu ấn riêng của doanh nghiệp</h2>
            <p>
              Hỗ trợ phối màu, chọn chất liệu và in thêu logo sắc nét giúp đội ngũ của bạn nổi bật và đồng bộ.
            </p>
            <ul>
              <li>Tư vấn phối màu theo bộ nhận diện thương hiệu</li>
              <li>Lựa chọn nhiều chất liệu vải thoáng mát, bền dáng</li>
              <li>Thiết kế mẫu 3D trực quan trước khi sản xuất</li>
            </ul>
            <Link to="/tu-thiet-ke" className="home-button home-button--light">
              Bắt đầu tự thiết kế <i className="fa-solid fa-arrow-right"></i>
            </Link>
          </div>
        </section>

        <section className="home-products home-featured section-wrap">
          <div className="home-section-heading">
            <div>
              <span className="home-eyebrow">ĐƯỢC DOANH NGHIỆP ƯA CHUỘNG</span>
              <h2>Sản phẩm nổi bật</h2>
              <p>Những mẫu đồng phục được nhiều công ty và tổ chức tin chọn.</p>
            </div>
            <Link to="/san-pham" className="home-view-all">
              Khám phá thêm <i className="fa-solid fa-arrow-right"></i>
            </Link>
          </div>

          <div className="home-product-grid">
            {featuredProducts.map(function (product) {
              return (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  image={product.image}
                  name={product.name}
                  price={product.price}
                  colors={product.colors}
                  sizes={product.sizes}
                  priceValue={product.priceValue}
                  category={product.category}
                  material={product.material}
                />
              );
            })}
          </div>
        </section>

        <section className="home-process section-wrap">
          <div className="home-section-heading">
            <div>
              <span className="home-eyebrow">QUY TRÌNH ĐẶT MAY</span>
              <h2>Đặt đồng phục dễ dàng trong 4 bước</h2>
            </div>
          </div>

          <div className="home-process-grid">
            {homeProcessSteps.map(function (step) {
              const stepNumber = step[0];
              const stepTitle = step[1];
              const stepDescription = step[2];

              return (
                <article className="home-process-card" key={stepNumber}>
                  <span>{stepNumber}</span>
                  <h3>{stepTitle}</h3>
                  <p>{stepDescription}</p>
                </article>
              );
            })}
          </div>
        </section>

        <section className="home-contact">
          <div>
            <span className="home-eyebrow">BẮT ĐẦU CÙNG VERDE</span>
            <h2>Sẵn sàng tạo nên diện mạo mới cho đội ngũ?</h2>
            <p>Liên hệ với chúng tôi để được tư vấn mẫu đồng phục phù hợp.</p>
          </div>
          <Link to="/lien-he" className="home-button home-button--light">
            Liên hệ tư vấn <i className="fa-solid fa-arrow-right"></i>
          </Link>
        </section>
      </main>

      <Footer />
    </div>
  );
}
