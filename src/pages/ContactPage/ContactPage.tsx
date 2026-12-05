import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import {
  ContactForm,
  ShowroomMap,
  ContactFaq,
} from '@/features/contact';
import { PATHS } from '@/router/paths';
import './ContactPage.scss';

export default function ContactPage() {
  useEffect(function () {
    document.title = 'Liên hệ xưởng may ';
  }, []);

  return (
    <div className="contact-page">
      <Header />

      <main className="contact-page-container">
        <nav className="contact-breadcrumbs">
          <Link to={PATHS.HOME}>Trang chủ</Link>
          <span className="breadcrumb-separator">&gt;</span>
          <span className="current-page">Liên hệ </span>
        </nav>

        <div className="contact-layout-split">
          <ContactForm />
        </div>

        <ShowroomMap />

        <ContactFaq />
      </main>

      <Footer />
    </div>
  );
}

