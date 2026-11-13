import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import {
  PaymentProgress,
  PaymentOptionSelect,
  PaymentMethodSelect,
  BankTransferDetails,
  OrderSummarySidebar,
} from '@/features/payment';
import { getPaymentOrder, PaymentOrder } from '@/mock';
import { PATHS } from '@/router/paths';
import './PaymentPage.scss';

export default function PaymentPage() {
  const navigate = useNavigate();
  const [order, setOrder] = useState<PaymentOrder | null>(null);
  const [selectedOption, setSelectedOption] = useState<'deposit' | 'full'>('deposit');
  const [selectedMethod, setSelectedMethod] = useState('bank');

  useEffect(function () {
    getPaymentOrder().then(function (fetchedOrder) {
      setOrder(fetchedOrder);
    });
  }, []);

  function handleOptionSelect(option: 'deposit' | 'full') {
    setSelectedOption(option);
  }

  function handleMethodSelect(methodId: string) {
    setSelectedMethod(methodId);
  }

  function handleSubmitPayment() {
    alert('Hệ thống đã ghi nhận thông tin chuyển khoản. Kế toán xưởng sẽ đối soát trong 5-15 phút.');
  }

  function handleBackToOrder() {
    navigate(PATHS.HOME);
  }

  if (!order) {
    return (
      <div className="payment-page">
        <Header />
        <main className="payment-page-container">
          <div className="payment-loading-state">
            <i className="fa-solid fa-spinner loading-spinner"></i>
            <p>Đang tải thông tin thanh toán đơn hàng...</p>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  let currentPaymentAmount = order.depositAmount;
  if (selectedOption === 'full') {
    currentPaymentAmount = order.totalAmount;
  }

  return (
    <div className="payment-page">
      <Header />

      <main className="payment-page-container">
        <nav className="payment-breadcrumbs">
          <Link to={PATHS.HOME}>Trang chủ</Link>
          <span className="breadcrumb-separator">&gt;</span>
          <Link to={PATHS.HOME}>Đơn hàng của tôi</Link>
          <span className="breadcrumb-separator">&gt;</span>
          <Link to={PATHS.HOME}>{order.orderCode}</Link>
          <span className="breadcrumb-separator">&gt;</span>
          <span className="current-page">Thanh toán</span>
        </nav>

        <div className="payment-page-header">
          <h1 className="page-main-title">Thanh toán đơn hàng</h1>
          <span className="status-badge">{order.statusText}</span>
          <span className="order-number-badge">{order.orderCode}</span>
        </div>

        <div className="payment-layout-grid">
          <div className="payment-main-column">
            <PaymentProgress order={order} />

            <PaymentOptionSelect
              order={order}
              selectedOption={selectedOption}
              onSelectOption={handleOptionSelect}
            />

            <PaymentMethodSelect
              selectedMethod={selectedMethod}
              onSelectMethod={handleMethodSelect}
            />

            <BankTransferDetails
              order={order}
              currentAmount={currentPaymentAmount}
            />
          </div>

          <OrderSummarySidebar
            order={order}
            selectedOption={selectedOption}
            onSubmitPayment={handleSubmitPayment}
            onBackToOrder={handleBackToOrder}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}

