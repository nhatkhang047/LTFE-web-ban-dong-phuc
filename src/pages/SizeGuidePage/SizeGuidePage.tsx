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
      </main>

      <Footer />
    </div>
  );
}

