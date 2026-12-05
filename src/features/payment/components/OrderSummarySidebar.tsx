import { useState } from 'react';
import { PaymentOrder } from '@/mock';

interface OrderSummarySidebarProps {
  order: PaymentOrder;
  selectedOption: 'deposit' | 'full';
  selectedMethod?: string;
  isSubmitting?: boolean;
  errorMessage?: string;
  onSubmitPayment?: () => void;
  onBackToOrder?: () => void;
}

export default function OrderSummarySidebar(props: OrderSummarySidebarProps) {
  const order = props.order;
  const selectedOption = props.selectedOption;

  const [isAgreed, setIsAgreed] = useState(true);

  function formatMoney(amount: number) {
    return new Intl.NumberFormat('vi-VN').format(amount) + 'đ';
  }

  let paymentDueAmount = order.depositAmount;
  let remainingAfterPayment = order.totalAmount - order.depositAmount;
  let dueNote = 'Đợt 1 để xuất vải lên chuyền';

  if (selectedOption === 'full') {
    paymentDueAmount = order.totalAmount;
    remainingAfterPayment = 0;
    dueNote = 'Thanh toán 100% giá trị hợp đồng';
  }

  function handleAgreementChange() {
    setIsAgreed(!isAgreed);
  }

  function handlePaymentClick() {
    if (props.onSubmitPayment) {
      props.onSubmitPayment();
    }
  }

  function handleBackClick() {
    if (props.onBackToOrder) {
      props.onBackToOrder();
    }
  }

  return (
    <aside className="payment-sidebar">
      <div className="order-summary-card">
        <div className="order-summary-header">
          <h3 className="summary-title">Thông tin đơn hàng B2B</h3>
          <span className="order-code-tag">{order.orderCode}</span>
        </div>

        <div className="summary-product-item">
          <div className="product-image-frame">
            <img src={order.product.image} alt={order.product.name} />
          </div>

          <div className="product-details">
            <h4 className="product-title">{order.product.name}</h4>
            <p className="product-subtitle">{order.product.material}</p>

            <div className="product-color-badge">
              <span className="color-circle"></span>
              <span className="color-text">{order.product.colorName}</span>
            </div>

            <div className="product-pricing-row">
              <span className="quantity-text">
                SỐ LƯỢNG: <strong>{order.product.quantity} CHIẾC</strong>
              </span>
              <span className="price-text">{formatMoney(order.product.unitPrice)}/sp</span>
            </div>
          </div>
        </div>

        <div className="cost-breakdown-list">
          <div className="cost-row">
            <span className="cost-label">Tổng giá trị đơn hàng (gồm VAT {order.vatPercent}%):</span>
            <span className="cost-value">{formatMoney(order.totalAmount)}</span>
          </div>

          <div className="cost-row">
            <span className="cost-label">Đã thanh toán trước:</span>
            <span className="cost-value">{formatMoney(order.paidAmount)}</span>
          </div>

          <div className="cost-row">
            <span className="cost-label">Tỷ lệ cọc áp dụng:</span>
            <span className="cost-value">{order.depositPercent}%</span>
          </div>
        </div>

        <div className="payment-due-box">
          <div className="due-main-row">
            <span className="due-label">SỐ TIỀN CẦN THANH TOÁN:</span>
            <strong className="due-number">{formatMoney(paymentDueAmount)}</strong>
          </div>
          <span className="due-subnote">{dueNote}</span>
        </div>

        <div className="remaining-balance-box">
          <div className="remaining-main-row">
            <span className="remaining-label">Số dư còn lại sau thanh toán:</span>
            <span className="remaining-number">{formatMoney(remainingAfterPayment)}</span>
          </div>
          <span className="remaining-subnote">* Thanh toán khi nghiệm thu KCS & giao hàng</span>
        </div>

        <label className="agreement-checkbox-row">
          <input
            type="checkbox"
            checked={isAgreed}
            onChange={handleAgreementChange}
          />
          <span className="checkbox-text">
            Tôi đã kiểm tra và đồng ý với <strong>điều khoản hợp đồng may đo B2B</strong> và biên bản báo giá đã duyệt.
          </span>
        </label>

        {props.errorMessage ? (
          <p className="payment-error-message" role="alert">
            <i className="fa-solid fa-circle-exclamation"></i>
            <span>{props.errorMessage}</span>
          </p>
        ) : null}

        <button
          type="button"
          className="btn-confirm-payment"
          disabled={!isAgreed || props.isSubmitting}
          onClick={handlePaymentClick}
        >
          <i className={props.isSubmitting ? 'fa-solid fa-spinner fa-spin' : 'fa-solid fa-circle-check'}></i>
          <span>
            {props.isSubmitting
              ? 'Đang chuyển sang cổng VNPay...'
              : props.selectedMethod === 'online'
                ? 'Thanh toán qua VNPay ' + formatMoney(paymentDueAmount)
                : 'Tôi đã chuyển khoản ' + formatMoney(paymentDueAmount)}
          </span>
        </button>

        <button
          type="button"
          className="btn-back-order"
          onClick={handleBackClick}
        >
          <i className="fa-solid fa-arrow-left"></i>
          <span>Quay lại chi tiết đơn hàng</span>
        </button>
      </div>
    </aside>
  );
}

