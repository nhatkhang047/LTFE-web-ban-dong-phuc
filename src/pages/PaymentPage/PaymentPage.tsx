import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import {
  PaymentProgress,
  PaymentOptionSelect,
  PaymentMethodSelect,
  BankTransferDetails,
  OrderSummarySidebar,
} from '@/features/payment';
import { createVnpayPaymentUrl, getPaymentOrder } from '@/api';
import { useOrders } from '@/features/orders/OrdersContext';
import { PaymentOrder } from '@/mock';
import { PATHS } from '@/router/paths';
import type { Order } from '@/types/order';
import './PaymentPage.scss';

function convertOrderToPaymentOrder(sourceOrder: Order): PaymentOrder {
  const firstItem = sourceOrder.items[0];
  let totalQuantity = 0;
  for (let index = 0; index < sourceOrder.items.length; index++) {
    totalQuantity += sourceOrder.items[index].quantity;
  }

  const depositPercent = 37.5;
  const depositAmount = Math.round((sourceOrder.totalAmount * depositPercent) / 100 / 1000) * 1000;

  return {
    orderCode: sourceOrder.code,
    statusText: 'CHỜ THANH TOÁN CỌC',
    contractCode: 'HỢP ĐỒNG B2B #' + sourceOrder.code,
    totalAmount: sourceOrder.totalAmount,
    paidAmount: 0,
    remainingAmount: sourceOrder.totalAmount,
    depositPercent: depositPercent,
    depositAmount: depositAmount > 0 ? depositAmount : sourceOrder.totalAmount,
    vatPercent: 8,
    product: {
      name: firstItem ? firstItem.name : 'Đơn hàng đồng phục VERDE',
      material: sourceOrder.items.length > 1
        ? 'Gồm ' + sourceOrder.items.length + ' dòng sản phẩm trong đơn'
        : 'Đồng phục may đo tiêu chuẩn VERDE',
      colorName: firstItem && firstItem.size ? 'Cỡ ' + firstItem.size : 'Theo đơn đặt hàng',
      quantity: totalQuantity > 0 ? totalQuantity : 1,
      unitPrice: firstItem ? firstItem.unitPrice : sourceOrder.totalAmount,
      image: firstItem
        ? firstItem.image
        : 'https://dongphuchaianh.vn/wp-content/uploads/2022/04/dong-phuc-cong-so-ava.jpg',
      specs: [
        'Kiểm tra chất lượng KCS 4 lớp trước khi xuất xưởng',
        'Hỗ trợ xuất hóa đơn VAT & đối soát tự động 24/7',
      ],
    },
    bankAccount: {
      bankName: 'Ngân hàng TMCP Quân Đội (MB Bank)',
      branchName: 'Chi nhánh Sở Giao Dịch Hà Nội',
      accountName: 'CONG TY CO PHAN MAY MAC UNIFORM STUDIO VIET NAM',
      accountNumber: '9820 6868 9999',
      transferAmount: depositAmount > 0 ? depositAmount : sourceOrder.totalAmount,
      transferContent: sourceOrder.code + ' COC',
    },
  };
}

export default function PaymentPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const ordersContext = useOrders();

  const incomingOrder = location.state?.order as Order | undefined;

  const [order, setOrder] = useState<PaymentOrder | null>(
    incomingOrder ? convertOrderToPaymentOrder(incomingOrder) : null
  );
  const [selectedOption, setSelectedOption] = useState<'deposit' | 'full'>('deposit');
  const [selectedMethod, setSelectedMethod] = useState('bank');
  const [isPaymentConfirmed, setIsPaymentConfirmed] = useState(false);
  const [isRedirectingVnpay, setIsRedirectingVnpay] = useState(false);
  const [paymentError, setPaymentError] = useState('');

  useEffect(
    function () {
      document.title = 'Thanh toán đơn hàng | VERDE';

      if (incomingOrder) {
        setOrder(convertOrderToPaymentOrder(incomingOrder));
        return;
      }

      getPaymentOrder().then(function (fetchedOrder) {
        setOrder(fetchedOrder);
      });
    },
    [incomingOrder]
  );

  function handleOptionSelect(option: 'deposit' | 'full') {
    setSelectedOption(option);
  }

  function handleMethodSelect(methodId: string) {
    setSelectedMethod(methodId);
    setPaymentError('');
  }

  function formatMoney(amount: number) {
    return new Intl.NumberFormat('vi-VN').format(amount) + 'đ';
  }

  async function handleSubmitPayment() {
    if (!order) {
      return;
    }

    let amountToPay = order.depositAmount;
    if (selectedOption === 'full') {
      amountToPay = order.totalAmount;
    }

    if (selectedMethod === 'online') {
      setIsRedirectingVnpay(true);
      setPaymentError('');
      try {
        const vnpayResponse = await createVnpayPaymentUrl({
          orderCode: order.orderCode,
          amount: amountToPay,
          orderInfo: 'Thanh toan don hang ' + order.orderCode,
        });
        window.location.href = vnpayResponse.paymentUrl;
      } catch (error) {
        let message = 'Không thể khởi tạo giao dịch VNPay. Vui lòng thử lại.';
        if (error instanceof Error) {
          message = error.message;
        }
        setPaymentError(message);
      } finally {
        setIsRedirectingVnpay(false);
      }
      return;
    }

    if (incomingOrder) {
      const existingOrder = ordersContext.getOrderById(incomingOrder.id);
      if (existingOrder) {
        const nowIso = new Date().toISOString();
        const updatedOrder: Order = {
          ...existingOrder,
          status: 'processing',
          paymentStatus: 'paid',
          paidAt: nowIso,
          updatedAt: nowIso,
          statusHistory: [
            ...existingOrder.statusHistory,
            {
              status: 'processing',
              changedAt: nowIso,
              note: 'Khách hàng đã xác nhận chuyển khoản thanh toán.',
            },
          ],
        };
        try {
          ordersContext.updateOrder(updatedOrder);
        } catch {
          return;
        }
      }
    }

    setIsPaymentConfirmed(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleBackToOrder() {
    if (incomingOrder) {
      navigate('/don-hang/' + encodeURIComponent(incomingOrder.id));
    } else {
      navigate(PATHS.ORDERS);
    }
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

  if (isPaymentConfirmed) {
    return (
      <div className="payment-page">
        <Header />

        <main className="payment-page-container">
          <div className="payment-success-card">
            <div className="payment-success-icon">
              <i className="fa-solid fa-circle-check"></i>
            </div>
            <h1>Đã ghi nhận xác nhận thanh toán!</h1>
            <p className="payment-success-subtitle">
              Hệ thống kế toán xưởng VERDE đang đối soát giao dịch của đơn hàng{' '}
              <strong>{order.orderCode}</strong> và sẽ xác nhận trong vòng 5–15 phút.
            </p>

            <div className="payment-success-details">
              <div className="detail-row">
                <span>Mã đơn hàng:</span>
                <strong>{order.orderCode}</strong>
              </div>
              <div className="detail-row">
                <span>Số tiền đã chuyển:</span>
                <strong>{formatMoney(currentPaymentAmount)}</strong>
              </div>
              <div className="detail-row">
                <span>Nội dung chuyển khoản:</span>
                <strong>{order.bankAccount.transferContent}</strong>
              </div>
            </div>

            <div className="payment-success-actions">
              <button
                type="button"
                className="btn-primary-action"
                onClick={handleBackToOrder}
              >
                <i className="fa-solid fa-box"></i>
                <span>Xem đơn hàng của tôi</span>
              </button>

              <Link to={PATHS.PRODUCTS} className="btn-secondary-action">
                <i className="fa-solid fa-bag-shopping"></i>
                <span>Tiếp tục mua sắm</span>
              </Link>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    );
  }

  return (
    <div className="payment-page">
      <Header />

      <main className="payment-page-container">
        <nav className="payment-breadcrumbs">
          <Link to={PATHS.HOME}>Trang chủ</Link>
          <span className="breadcrumb-separator">&gt;</span>
          <Link to={PATHS.ORDERS}>Đơn hàng của tôi</Link>
          <span className="breadcrumb-separator">&gt;</span>
          <Link to={incomingOrder ? '/don-hang/' + encodeURIComponent(incomingOrder.id) : PATHS.ORDERS}>
            {order.orderCode}
          </Link>
          <span className="breadcrumb-separator">&gt;</span>
          <span className="current-page">Thanh toán</span>
        </nav>

        <div className="payment-page-header">
          <h1 className="page-main-title">Thanh toán đơn hàng</h1>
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
              selectedMethod={selectedMethod}
            />
          </div>

          <OrderSummarySidebar
            order={order}
            selectedOption={selectedOption}
            selectedMethod={selectedMethod}
            isSubmitting={isRedirectingVnpay}
            errorMessage={paymentError}
            onSubmitPayment={handleSubmitPayment}
            onBackToOrder={handleBackToOrder}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
