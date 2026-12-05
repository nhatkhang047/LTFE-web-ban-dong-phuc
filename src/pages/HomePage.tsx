import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import ProductCard from '@/components/ProductCard';
import {
  getHomePageData,
  CollectionItem,
  ProductItem,
  BenefitItem,
} from '@/mock';
import './HomePage.scss';

export default function HomePage() {
  const [collectionList, setCollectionList] = useState<CollectionItem[]>([]);
  const [newArrivalsList, setNewArrivalsList] = useState<ProductItem[]>([]);
  const [trendingList, setTrendingList] = useState<ProductItem[]>([]);
  const [benefitsList, setBenefitsList] = useState<BenefitItem[]>([]);
  const [activeCategory, setActiveCategory] = useState(0);

  useEffect(function () {
    document.title = 'Trang chủ | VERDE';
    getHomePageData().then(function (data) {
      setCollectionList(data.collections);
      setNewArrivalsList(data.newArrivals);
      setTrendingList(data.trendingProducts);
      setBenefitsList(data.benefits);
    });
  }, []);

  const categoryTags = [
    'Khám phá hết',
    'Quần áo văn phòng',
    'Đồ đi chơi',
    'Đồ thanh lịch',
    'Tất cả phụ kiện',
  ];

  return (
    <div className="home-page">
      <Header />

      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <span className="hero-tag">DỄ DÀNG. HIỆN ĐẠI. BẠN.</span>

            <h1 className="hero-title">
              Phong cách<br />
              Di chuyển cùng<br />
              <span className="hero-title-accent">bạn.</span>
            </h1>

            <p className="hero-description">
              Những món đồ vượt thời gian, thiết kế chu đáo cho mọi khoảnh khắc trong ngày của bạn.
            </p>

            <div className="hero-buttons">
              <a href="#collection" className="btn-collection">
                KHÁM PHÁ BỘ SƯU TẬP
              </a>
              <a href="#new-arrivals" className="link-new-arrivals">
                KHÁM PHÁ MỚI VỀ →
              </a>
            </div>
          </div>

          <div className="hero-media">
            <div className="hero-backdrop" />
            <div className="hero-image-wrapper">
              <img
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900&auto=format&fit=crop&q=80"
                alt="Người mẫu mặc áo blazer và quần âu dạo phố"
              />

              <div className="hero-floating-badge">
                <span className="badge-play-icon">
                  <i className="fa-solid fa-play"></i>
                </span>
                <span className="badge-text">KHÁM PHÁ CÂU CHUYỆN</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="collection" className="collection-section">
        <div className="collection-container">
          <div className="collection-info">
            <h2 className="collection-heading">
              BỘ SƯU TẬP<br />
              ĐƯỢC CHỌN<br />
              LỌC
            </h2>

            <p className="collection-subtext">
              Những phong cách được chọn lọc cho mọi tâm trạng, dịp lễ và mùa trong năm.
            </p>

            <a href="#new-arrivals" className="collection-action-link">
              XEM TẤT CẢ BỘ SƯU TẬP →
            </a>
          </div>

          <div className="collection-cards">
            {collectionList.map(function (item, index) {
              return (
                <div key={index} className="collection-item">
                  <div className="collection-arch-image">
                    <img src={item.image} alt={item.title} />
                  </div>
                  <h3 className="collection-item-title">{item.title}</h3>
                  <p className="collection-item-description">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="benefits-section">
        <div className="benefits-container">
          {benefitsList.map(function (benefit, index) {
            return (
              <div key={index} className="benefit-item">
                <div className="benefit-icon">
                  <i className={benefit.iconClass}></i>
                </div>
                <div className="benefit-text">
                  <h4 className="benefit-title">{benefit.title}</h4>
                  <p className="benefit-description">{benefit.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section id="new-arrivals" className="products-section">
        <div className="products-container">
          <div className="section-header">
            <div>
              <h2 className="section-title">SẢN PHẨM MỚI</h2>
              <p className="section-subtitle">Bộ sưu tập Xuân / Hè 2025</p>
            </div>
            <Link to="/san-pham" className="section-link">
              XEM TẤT CẢ
            </Link>
          </div>

          <div className="products-grid-4">
            {newArrivalsList.map(function (product) {
              return (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  image={product.image}
                  name={product.name}
                  price={product.price}
                  priceValue={product.priceValue}
                  colors={product.colors}
                  sizes={product.sizes}
                />
              );
            })}
          </div>
        </div>
      </section>

      <section className="promo-banners-section">
        <div className="promo-container">
          <div className="promo-banner promo-banner--terracotta">
            <div className="promo-content">
              <h3 className="promo-title">
                PHỤ KIỆN<br />
                HOÀN THIỆN<br />
                PHONG CÁCH
              </h3>
              <p className="promo-description">
                Nâng tầm phong cách với những lựa chọn được chúng tôi tuyển chọn.
              </p>
              <Link to="/san-pham" className="promo-link">
                MUA PHỤ KIỆN →
              </Link>
            </div>
            <div className="promo-bag-image">
              <img
                src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&auto=format&fit=crop&q=80"
                alt="Túi da cao cấp"
              />
            </div>
          </div>

          <div className="promo-banner promo-banner--magazine">
            <div className="promo-content">
              <h3 className="promo-title">
                CÂU CHUYỆN<br />
                THỜI TRANG<br />
                TẠP CHÍ
              </h3>
              <p className="promo-description">
                Lấy cảm hứng, xu hướng và lời khuyên phong cách vượt thời gian.
              </p>
              <Link to="/huong-dan-size" className="promo-link">
                XEM BẢNG SIZE & VẢI →
              </Link>
            </div>
            <div className="promo-model-image">
              <img
                src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&auto=format&fit=crop&q=80"
                alt="Người mẫu thời trang dạo phố"
              />
            </div>
          </div>

          <div className="promo-banner promo-banner--sale">
            <div className="promo-content">
              <h3 className="promo-title">
                ƯU ĐÃI<br />
                THỜI HẠN
              </h3>
              <p className="promo-description">
                Tận hưởng giảm giá lên đến 30% cho một số phong cách được chọn.
              </p>
              <Link to="/san-pham" className="promo-link">
                MUA SẮM →
              </Link>
            </div>
            <div className="promo-discount-badge">
              <span className="badge-upto">UP TO</span>
              <span className="badge-percent">30%</span>
              <span className="badge-off">OFF</span>
            </div>
          </div>
        </div>
      </section>

      <section className="trending-section">
        <div className="trending-container">
          <div className="section-header">
            <div>
              <h2 className="section-title">ĐANG XU HƯỚNG</h2>
              <p className="section-subtitle">Được cộng đồng yêu thích nhất</p>
            </div>
            <Link to="/san-pham" className="section-link">
              XEM TẤT CẢ →
            </Link>
          </div>

          <div className="products-grid-6">
            {trendingList.map(function (product) {
              return (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  image={product.image}
                  name={product.name}
                  price={product.price}
                  priceValue={product.priceValue}
                  colors={product.colors}
                  sizes={product.sizes}
                />
              );
            })}
          </div>

          <div className="suggestions-bar">
            <span className="suggestions-label">Phong cách được gợi ý cho bạn:</span>
            <div className="suggestions-tags">
              {categoryTags.map(function (tag, index) {
                let buttonClass = 'tag-btn';
                if (activeCategory === index) {
                  buttonClass = 'tag-btn active';
                }

                return (
                  <button
                    key={index}
                    type="button"
                    className={buttonClass}
                    onClick={function () {
                      setActiveCategory(index);
                    }}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
