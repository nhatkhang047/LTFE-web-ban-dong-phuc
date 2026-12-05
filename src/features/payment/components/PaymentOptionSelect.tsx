import { PaymentOrder } from '@/mock';

interface PaymentOptionSelectProps {
  order: PaymentOrder;
  selectedOption: 'deposit' | 'full';
  onSelectOption: (option: 'deposit' | 'full') => void;
}

export default function PaymentOptionSelect(props: PaymentOptionSelectProps) {
  const order = props.order;
  const selectedOption = props.selectedOption;

  function formatMoney(amount: number) {
    return new Intl.NumberFormat('vi-VN').format(amount) + 'đ';
  }

  let depositItemClass = 'option-item';
  let depositRadioClass = 'radio-dot';
  if (selectedOption === 'deposit') {
    depositItemClass = 'option-item active';
    depositRadioClass = 'radio-dot checked';
  }

  let fullItemClass = 'option-item';
  let fullRadioClass = 'radio-dot';
  if (selectedOption === 'full') {
    fullItemClass = 'option-item active';
    fullRadioClass = 'radio-dot checked';
  }

  return (
    <div className="payment-card">
      <div className="payment-card-header">
        <div className="payment-card-title">
          <i className="fa-regular fa-money-bill-1"></i>
          <h3>Lựa chọn khoản thanh toán</h3>
        </div>
      </div>

      <div className="payment-options-grid">
        <div
          className={depositItemClass}
          onClick={function () {
            props.onSelectOption('deposit');
          }}
        >
          <div className="option-radio">
            <span className={depositRadioClass}></span>
          </div>

          <div className="option-content">
            <div className="option-header-row">
              <h4 className="option-title">Thanh toán tiền cọc sản xuất</h4>
              <span className="badge-recommend">Khuyên dùng B2B</span>
            </div>

            <div className="option-amount">{formatMoney(order.depositAmount)}</div>

            <p className="option-description">
              Thanh toán tiền cọc đợt 1 theo báo giá đã được xác nhận để xưởng bắt đầu quy trình dệt, nhuộm và sản xuất mẫu.
            </p>
          </div>
        </div>

        <div
          className={fullItemClass}
          onClick={function () {
            props.onSelectOption('full');
          }}
        >
          <div className="option-radio">
            <span className={fullRadioClass}></span>
          </div>

          <div className="option-content">
            <div className="option-header-row">
              <h4 className="option-title">Thanh toán toàn bộ (100%)</h4>
              <span className="badge-vat">Ưu tiên VAT</span>
            </div>

            <div className="option-amount">{formatMoney(order.totalAmount)}</div>

            <p className="option-description">
              Thanh toán toàn bộ giá trị hợp đồng trong một lần. Được ưu tiên xuất hóa đơn VAT điện tử ngay khi hoàn tất.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
