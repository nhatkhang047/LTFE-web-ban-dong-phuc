interface PaymentMethodSelectProps {
  selectedMethod: string;
  onSelectMethod: (methodId: string) => void;
}

export default function PaymentMethodSelect(props: PaymentMethodSelectProps) {
  const selectedMethod = props.selectedMethod;
  const onSelectMethod = props.onSelectMethod;

  const paymentMethodList = [
    {
      id: 'bank',
      title: 'Chuyển khoản ngân hàng',
      description: 'Ủy nhiệm chi / Mobile Banking đối soát tự động',
      iconClass: 'fa-solid fa-building-columns',
    },
    {
      id: 'vietqr',
      title: 'Quét mã VietQR',
      description: 'Tự động điền số tiền và mã đơn hàng chính xác',
      iconClass: 'fa-solid fa-qrcode',
    },
    {
      id: 'online',
      title: 'Thanh toán trực tuyến',
      description: 'Thẻ Doanh nghiệp / Visa, Master qua OnePay/VNPay',
      iconClass: 'fa-regular fa-credit-card',
    },
  ];

  return (
    <div className="payment-card">
      <div className="payment-card-header">
        <div className="payment-card-title">
          <i className="fa-solid fa-wallet"></i>
          <h3>Phương thức thanh toán</h3>
        </div>
        <span className="auto-verify-tag">Xác nhận tự động 24/7</span>
      </div>

      <div className="payment-methods-grid">
        {paymentMethodList.map(function (method) {
          let itemClass = 'method-item';
          let radioClass = 'method-radio';

          if (selectedMethod === method.id) {
            itemClass = 'method-item active';
            radioClass = 'method-radio checked';
          }

          return (
            <div
              key={method.id}
              className={itemClass}
              onClick={function () {
                onSelectMethod(method.id);
              }}
            >
              <div className="method-top">
                <i className={`method-icon ${method.iconClass}`}></i>
                <span className={radioClass}></span>
              </div>

              <h4 className="method-title">{method.title}</h4>
              <p className="method-desc">{method.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
