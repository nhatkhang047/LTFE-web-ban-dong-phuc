import { useState, useEffect } from 'react';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import ProductCard from '@/components/ProductCard';
import './HomePage.scss';

interface ProductItem {
  name: string;
  price: string;
  image: string;
  colors?: string[];
}

interface CollectionItem {
  title: string;
  description: string;
  image: string;
}

const mockCollections: CollectionItem[] = [
  {
    title: 'TỐI GIẢN THÀNH PHỐ',
    description: 'Sạch sẽ. Hiện đại. Vượt thời gian.',
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&auto=format&fit=crop&q=80',
  },
  {
    title: 'CUỐI TUẦN THOẢI MÁI',
    description: 'Những món đồ thoải mái cho những ngày dễ dàng.',
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&auto=format&fit=crop&q=80',
  },
  {
    title: 'BỘ SƯU TẬP SẮC SẢO',
    description: 'Phong cách may đo mang lại sự tự tin.',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&auto=format&fit=crop&q=80',
  },
  {
    title: 'MÀU HOÀNG HÔN',
    description: 'Tông màu ấm cho những giờ vàng.',
    image: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600&auto=format&fit=crop&q=80',
  },
];

const mockNewArrivals: ProductItem[] = [
  {
    name: 'Áo lụa gai dẫu thoải mái',
    price: '$79.00',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&auto=format&fit=crop&q=80',
    colors: ['#dfd7cd', '#2b394e', '#596568', '#1f2326'],
  },
  {
    name: 'Quần ống rộng mềm mại',
    price: '$89.00',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&auto=format&fit=crop&q=80',
    colors: ['#eee7dc', '#1f2427', '#8e7968'],
  },
  {
    name: 'Váy trơn lụa trượt',
    price: '$99.00',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&auto=format&fit=crop&q=80',
    colors: ['#f4eedb', '#181b1d', '#96745f'],
  },
  {
    name: 'Áo len dệt sợi gân',
    price: '$59.00',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80',
    colors: ['#dfd6ca', '#2b3236', '#875d4a', '#43545b'],
  },
];

const mockTrendingProducts: ProductItem[] = [
  {
    name: 'Blazer cỡ lớn',
    price: '$129.00',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop&q=80',
    colors: ['#9e7b5f', '#1d2224'],
  },
  {
    name: 'Váy midi xếp ly',
    price: '$85.00',
    image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&auto=format&fit=crop&q=80',
    colors: ['#284e3a', '#1e2022'],
  },
  {
    name: 'Giày lười dày',
    price: '$109.00',
    image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=600&auto=format&fit=crop&q=80',
    colors: ['#1c1c1c', '#5a3d28'],
  },
  {
    name: 'Vòng cổ xếp lớp',
    price: '$49.00',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop&q=80',
    colors: ['#d4af37'],
  },
  {
    name: 'Túi đeo vai có cấu trúc',
    price: '$119.00',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&auto=format&fit=crop&q=80',
    colors: ['#925232', '#1c1c1c'],
  },
  {
    name: 'Kính râm mắt mèo',
    price: '$39.00',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=80',
    colors: ['#1c1c1c', '#795548'],
  },
];

export default function HomePage() {
  const [collectionList, setCollectionList] = useState<CollectionItem[]>([]);
  const [newArrivalsList, setNewArrivalsList] = useState<ProductItem[]>([]);
  const [trendingList, setTrendingList] = useState<ProductItem[]>([]);
  const [activeCategory, setActiveCategory] = useState(0);

  useEffect(function () {
    setCollectionList(mockCollections);
    setNewArrivalsList(mockNewArrivals);
    setTrendingList(mockTrendingProducts);
  }, []);

  const benefitsList = [
    {
      title: 'VẢI BỀN VỮNG',
      description: 'Lựa chọn chu đáo cho một ngày mai tốt đẹp hơn.',
      iconClass: 'fa-solid fa-leaf',
    },
    {
      title: 'CHẤT LƯỢNG CAO CẤP',
      description: 'Được chế tác cẩn thận, thiết kế để trường tồn.',
      iconClass: 'fa-solid fa-cube',
    },
    {
      title: 'THANH TOÁN AN TOÀN',
      description: 'An toàn, đơn giản và không phiền phức.',
      iconClass: 'fa-regular fa-credit-card',
    },
    {
      title: 'CHĂM SÓC KHÁCH HÀNG',
      description: 'Chúng tôi luôn ở đây để hỗ trợ bạn.',
      iconClass: 'fa-solid fa-headset',
    },
  ];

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
            <a href="#" className="section-link">
              XEM TẤT CẢ
            </a>
          </div>

          <div className="products-grid-4">
            {newArrivalsList.map(function (product, index) {
              return (
                <ProductCard
                  key={index}
                  image={product.image}
                  name={product.name}
                  price={product.price}
                  colors={product.colors}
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
              <a href="#" className="promo-link">
                MUA PHỤ KIỆN →
              </a>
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
              <a href="#" className="promo-link">
                ĐỌC TẠP CHÍ →
              </a>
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
              <a href="#" className="promo-link">
                MUA SẮM →
              </a>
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
            <a href="#" className="section-link">
              XEM TẤT CẢ →
            </a>
          </div>

          <div className="products-grid-6">
            {trendingList.map(function (product, index) {
              return (
                <ProductCard
                  key={index}
                  image={product.image}
                  name={product.name}
                  price={product.price}
                  colors={product.colors}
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
