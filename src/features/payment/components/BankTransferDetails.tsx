import { useState, useEffect } from 'react';
import { PaymentOrder } from '@/mock';

interface BankTransferDetailsProps {
  order: PaymentOrder;
  currentAmount: number;
}

  export default function BankTransferDetails(props: BankTransferDetailsProps) {
    const order = props.order;
    const currentAmount = props.currentAmount;

    const [copiedKey, setCopiedKey] = useState<string | null>(null);
    const [remainingSeconds, setRemainingSeconds] = useState(47 * 3600 + 58 * 60 + 59);

    useEffect(function () {
      const timer = setInterval(function () {
            setRemainingSeconds(function (previousSeconds) {
              if (previousSeconds <= 1) {
                clearInterval(timer);
                return 0;
              }
              return previousSeconds - 1;
            });
          }, 1000);

        return function () {
          clearInterval(timer);
        };
      }, []);

        function formatTime(totalSeconds: number) {
          const hours = Math.floor(totalSeconds / 3600);
          const minutes = Math.floor((totalSeconds % 3600) / 60);
          const seconds = totalSeconds % 60;

          let hourString = String(hours);
          if (hours < 10) {
            hourString = '0' + hours;
          }

          let minuteString = String(minutes);
          if (minutes < 10) {
            minuteString = '0' + minutes;
          }

          let secondString = String(seconds);
          if (seconds < 10) {
            secondString = '0' + seconds;
          }

          return hourString + ' : ' + minuteString + ' : ' + secondString;
        }

        function handleCopy(text: string, key: string) {
          navigator.clipboard.writeText(text);
          setCopiedKey(key);
          setTimeout(function () {
            setCopiedKey(null);
          }, 2000);
        }

        function formatMoney(amount: number) {
          return new Intl.NumberFormat('vi-VN').format(amount) + 'đ';
        }

        const qrImageUrl =
          'https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=' +
          encodeURIComponent(
            '2|99|' + order.bankAccount.accountNumber + '|' + order.bankAccount.accountName + '|' + currentAmount + '|' + order.bankAccount.transferContent
          );

        let accountButtonText = 'Sao chép';
        if (copiedKey === 'account') {
          accountButtonText = 'Đã chép';
        }

        let amountButtonText = 'Sao chép';
        if (copiedKey === 'amount') {
          amountButtonText = 'Đã chép';
        }

        let contentButtonText = 'Sao chép';
        if (copiedKey === 'content') {
          contentButtonText = 'Đã chép';
        }

        return (
          <div className="bank-transfer-section">
            <div className="transfer-header-row">
              <div className="transfer-tabs">
                <button type="button" className="tab-item active">
                  Thông tin tài khoản xưởng
                </button>
                <button type="button" className="tab-item">
                  Mã quét VietQR 24/7
                </button>
              </div>

              <div className="countdown-badge">
                <i className="fa-regular fa-clock"></i>
                <span>Giữ chỗ kho vải dệt: {formatTime(remainingSeconds)}</span>
              </div>
            </div>

            <div className="transfer-dual-container">
              <div className="bank-info-box">
                <div className="bank-meta-header">
                  <div>
                    <span className="bank-meta-label">NGÂN HÀNG THỤ HƯỞNG</span>
                    <h4 className="bank-meta-name">{order.bankAccount.bankName}</h4>
                    <p className="bank-meta-branch">{order.bankAccount.branchName}</p>
                  </div>
                  <div className="bank-logo-icon">
                    <i className="fa-solid fa-building-columns"></i>
                  </div>
                </div>

                <div className="bank-field-group">
                  <span className="field-label">CHỦ TÀI KHOẢN DOANH NGHIỆP</span>
                  <strong className="field-value-strong">{order.bankAccount.accountName}</strong>
                </div>

                <div className="copyable-card">
                  <div className="copyable-meta">
                    <span className="field-label">SỐ TÀI KHOẢN B2B</span>
                    <span className="copyable-number">{order.bankAccount.accountNumber}</span>
                  </div>
                  <button
                    type="button"
                    className="copy-button"
                    onClick={function () {
                      handleCopy(order.bankAccount.accountNumber, 'account');
                    }}
                  >
                    <i className="fa-regular fa-copy"></i>
                    {accountButtonText}
                  </button>
                </div>

                <div className="copyable-card">
                  <div className="copyable-meta">
                    <span className="field-label">SỐ TIỀN CẦN CHUYỂN</span>
                    <span className="copyable-number highlight-amber">{formatMoney(currentAmount)}</span>
                  </div>
                  <button
                    type="button"
                    className="copy-button"
                    onClick={function () {
                      handleCopy(currentAmount.toString(), 'amount');
                    }}
                  >
                    <i className="fa-regular fa-copy"></i>
                    {amountButtonText}
                  </button>
                </div>

                <div className="copyable-card">
                  <div className="copyable-meta">
                    <span className="field-label">NỘI DUNG CHUYỂN KHOẢN (BẮT BUỘC)</span>
                    <span className="copyable-number code-font">{order.bankAccount.transferContent}</span>
                  </div>
                  <button
                    type="button"
                    className="copy-button"
                    onClick={function () {
                      handleCopy(order.bankAccount.transferContent, 'content');
                    }}
                  >
                    <i className="fa-regular fa-copy"></i>
                    {contentButtonText}
                  </button>
                </div>

                <div className="transfer-warning-box">
                  <i className="fa-solid fa-triangle-exclamation"></i>
                  <p>
                    Quý khách vui lòng nhập <strong>chính xác nội dung</strong> chuyển khoản để hệ thống kế toán tự động đối soát trong 5–15 phút.
                  </p>
                </div>
              </div>

              <div className="qr-code-box">
                <div className="qr-header-tags">
                  <span className="vietqr-brand">VIETQR</span>
                  <span className="napas-badge">NAPAS 247</span>
                  <i className="fa-solid fa-circle-check verified-icon"></i>
                </div>

                <div className="qr-image-wrapper">
                  <img src={qrImageUrl} alt="Mã VietQR thanh toán" />
                </div>

                <div className="qr-footer-info">
                  <span className="qr-instruction">QUÉT ĐỂ THANH TOÁN</span>
                  <strong className="qr-amount">{formatMoney(currentAmount)}</strong>
                  <span className="qr-memo">{order.bankAccount.transferContent}</span>
                  <div className="qr-app-hint">
                    <i className="fa-solid fa-mobile-screen-button"></i>
                    <span>Mở app ngân hàng bất kỳ để quét mã</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      }
