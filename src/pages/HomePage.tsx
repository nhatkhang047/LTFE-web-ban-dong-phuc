import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import './HomePage.scss';

export default function HomePage() {
  const collectionList = [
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
              <a href="#" className="link-new-arrivals">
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
                <span className="badge-play-icon">▶</span>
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

            <a href="#" className="collection-action-link">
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

      <Footer />
    </div>
  );
}

