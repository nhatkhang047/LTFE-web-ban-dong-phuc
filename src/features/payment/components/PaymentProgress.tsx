import { PaymentOrder } from '@/mock';

interface PaymentProgressProps {
  order: PaymentOrder;
}

export default function PaymentProgress(props: PaymentProgressProps) {
  const order = props.order;

  function formatMoney(amount: number) {
    return new Intl.NumberFormat('vi-VN').format(amount) + 'đ';
  }

  const percentPaid = Math.round((order.paidAmount / order.totalAmount) * 100);

  return (
    <div className="payment-card">
      <div className="payment-card-header">
        <div className="payment-card-title">
          <i className="fa-regular fa-calendar-check"></i>
          <h3>Tiến độ thanh toán hợp đồng</h3>
        </div>
        <span className="contract-code">{order.contractCode}</span>
      </div>

      <div className="progress-summary-grid">
        <div className="summary-box">
          <span className="summary-label">TỔNG GIÁ TRỊ ĐƠN HÀNG</span>
          <strong className="summary-value">{formatMoney(order.totalAmount)}</strong>
        </div>

        <div className="summary-box">
          <span className="summary-label">ĐÃ THANH TOÁN</span>
          <strong className="summary-value">{formatMoney(order.paidAmount)} ({percentPaid}%)</strong>
        </div>

        <div className="summary-box">
          <span className="summary-label">CÒN PHẢI THANH TOÁN</span>
          <strong className="summary-value highlight-red">{formatMoney(order.remainingAmount)}</strong>
        </div>
      </div>

      <div className="progress-bar-wrapper">
        <div className="progress-labels">
          <span>Đã hoàn thành: {percentPaid}%</span>
          <span>Yêu cầu tối thiểu cọc đợt 1: {order.depositPercent}% ({formatMoney(order.depositAmount)})</span>
        </div>

        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${percentPaid}%` }}></div>
          <div className="progress-milestone" style={{ left: `${order.depositPercent}%` }}></div>
        </div>
      </div>

      <div className="payment-alert-info">
        <i className="fa-solid fa-circle-info"></i>
        <p>
          Đơn hàng yêu cầu thanh toán tiền cọc {order.depositPercent}% ({formatMoney(order.depositAmount)}) theo báo giá đã duyệt trước khi xưởng xuất kho vải dệt và lên chuyền may. Số tiền còn lại sẽ thanh toán khi nghiệm thu KCS hoàn chỉnh.
        </p>
      </div>
    </div>
  );
}
