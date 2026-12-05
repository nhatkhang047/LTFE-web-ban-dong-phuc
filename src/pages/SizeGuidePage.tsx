import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import {
  SizeCalculator,
  SizeTable,
  HowToMeasure,
  FabricGuide,
} from '@/features/guide';
import { PATHS } from '@/router/paths';
import './SizeGuidePage.scss';

export default function SizeGuidePage() {
  const [activeTab, setActiveTab] = useState<'size' | 'fabric' | 'all'>('size');

  useEffect(function () {
    document.title = 'Hướng dẫn chọn Size & Bảng màu chất liệu vải | VERDE';
  }, []);

  function handleTabChange(tab: 'size' | 'fabric' | 'all') {
    setActiveTab(tab);
  }

  let sizeTabClass = 'nav-tab-btn';
  if (activeTab === 'size') {
    sizeTabClass = 'nav-tab-btn active';
  }

  let fabricTabClass = 'nav-tab-btn';
  if (activeTab === 'fabric') {
    fabricTabClass = 'nav-tab-btn active';
  }

  let allTabClass = 'nav-tab-btn';
  if (activeTab === 'all') {
    allTabClass = 'nav-tab-btn active';
  }

  return (
    <div className="size-guide-page">
      <Header />

      <main className="guide-page-container">
        <nav className="guide-breadcrumbs">
          <Link to={PATHS.HOME}>Trang chủ</Link>
          <span className="breadcrumb-separator">&gt;</span>
          <span className="current-page">Hướng dẫn chọn size & Bảng màu vải</span>
        </nav>

        <section className="guide-hero-banner">
          <span className="guide-badge">
            <i className="fa-solid fa-circle-check"></i>
            TIÊU CHUẨN MAY ĐO B2B
          </span>
          <h1 className="guide-main-title">Hướng dẫn chọn Size & Bảng màu chất liệu</h1>
          <p className="guide-main-description">
            Đo lường chính xác, chọn đúng chất liệu giúp đội ngũ của bạn sở hữu bộ đồng phục hoàn mỹ, thoải mái và bền đẹp theo thời gian.
          </p>
        </section>

        <div className="guide-navigation-tabs">
          <button
            type="button"
            className={sizeTabClass}
            onClick={function () {
              handleTabChange('size');
            }}
          >
            <i className="fa-solid fa-ruler-combined"></i>
            <span>BẢNG SIZE & ĐO THÔNG SỐ</span>
          </button>

          <button
            type="button"
            className={fabricTabClass}
            onClick={function () {
              handleTabChange('fabric');
            }}
          >
            <i className="fa-solid fa-palette"></i>
            <span>CHẤT LIỆU VẢI & BẢNG MÀU</span>
          </button>

          <button
            type="button"
            className={allTabClass}
            onClick={function () {
              handleTabChange('all');
            }}
          >
            <i className="fa-solid fa-layer-group"></i>
            <span>TẤT CẢ THÔNG TIN</span>
          </button>
        </div>

        {(activeTab === 'size' || activeTab === 'all') && (
          <section className="guide-size-section">
            <SizeCalculator />
            <SizeTable />
            <HowToMeasure />
          </section>
        )}

        {(activeTab === 'fabric' || activeTab === 'all') && (
          <section className="guide-fabric-section">
            <FabricGuide />
          </section>
        )}

        <div className="guide-sample-order-card">
          <div className="sample-info-content">
            <span className="sample-tag">DÀNH CHO KHÁCH HÀNG DOANH NGHIỆP</span>
            <h3 className="sample-title">Cần xưởng may VERDE gửi bộ mẫu vải & áo mẫu tận nơi?</h3>
            <p className="sample-description">
              Chúng tôi hỗ trợ gửi miễn phí tập mẫu vải thực tế và áo mẫu đủ size đến tận văn phòng của bạn trong vòng 24 giờ để trải nghiệm chất lượng trước khi đặt may số lượng lớn.
            </p>
          </div>

          <div className="sample-buttons-group">
            <a href="tel:18006868" className="btn-request-sample">
              <i className="fa-solid fa-phone"></i>
              <span>Yêu cầu gửi mẫu vải (1800 6868)</span>
            </a>

            <button
              type="button"
              className="btn-download-pdf"
              onClick={function () {
                alert('File catalog thông số B2B đang được tải xuống...');
              }}
            >
              <i className="fa-solid fa-file-pdf"></i>
              <span>Tải bảng thông số PDF</span>
            </button>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

