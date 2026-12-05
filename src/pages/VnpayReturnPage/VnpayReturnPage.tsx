import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { verifyVnpayReturn, type VerifyVnpayReturnResponse } from '@/api';
import { useOrders } from '@/features/orders/OrdersContext';
import { PATHS } from '@/router/paths';
import type { Order } from '@/types/order';
import './VnpayReturnPage.scss';

function formatMoney(amount: number) {
  return new Intl.NumberFormat('vi-VN').format(amount) + 'đ';
}

function formatVnpayPayDate(rawDate: string) {
  if (rawDate.length !== 14) {
    return rawDate || 'Chưa cập nhật';
  }
  const year = rawDate.substring(0, 4);
  const month = rawDate.substring(4, 6);
  const day = rawDate.substring(6, 8);
  const hours = rawDate.substring(8, 10);
  const minutes = rawDate.substring(10, 12);
  const seconds = rawDate.substring(12, 14);
  return day + '/' + month + '/' + year + ' ' + hours + ':' + minutes + ':' + seconds;
}

export default function VnpayReturnPage() {
  const location = useLocation();
  const ordersContext = useOrders();
  const hasUpdatedOrderRef = useRef(false);

  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [result, setResult] = useState<VerifyVnpayReturnResponse | null>(null);
  const [matchedOrderId, setMatchedOrderId] = useState<string | null>(null);

  useEffect(
    function () {
      document.title = 'Kết quả thanh toán VNPay | VERDE';

      if (!location.search) {
        setErrorMessage('Không tìm thấy thông tin giao dịch trả về từ VNPay.');
        setIsLoading(false);
        return;
      }

      let isCancelled = false;

      verifyVnpayReturn(location.search)
        .then(function (verifyData) {
          if (isCancelled) {
            return;
          }

          setResult(verifyData);

          if (verifyData.orderCode) {
            const foundOrder = ordersContext.getOrderByCode(verifyData.orderCode);
            if (foundOrder) {
              setMatchedOrderId(foundOrder.id);

              if (
                verifyData.isSuccess &&
                foundOrder.paymentStatus !== 'paid' &&
                !hasUpdatedOrderRef.current
              ) {
                hasUpdatedOrderRef.current = true;
                const nowIso = new Date().toISOString();
                const updatedOrder: Order = {
                  ...foundOrder,
                  status: 'processing',
                  paymentStatus: 'paid',
                  paidAt: nowIso,
                  updatedAt: nowIso,
                  statusHistory: [
                    ...foundOrder.statusHistory,
                    {
                      status: 'processing',
                      changedAt: nowIso,
                      note:
                        'Thanh toán VNPay Sandbox thành công (Mã GD: ' +
                        (verifyData.transactionNo || 'N/A') +
                        ').',
                    },
                  ],
                };
                try {
                  ordersContext.updateOrder(updatedOrder);
                } catch {
                  hasUpdatedOrderRef.current = false;
                }
              }
            }
          }
        })
        .catch(function (error) {
          if (isCancelled) {
            return;
          }
          let message = 'Không thể xác thực kết quả thanh toán VNPay.';
          if (error instanceof Error) {
            message = error.message;
          }
          setErrorMessage(message);
        })
        .finally(function () {
          if (!isCancelled) {
            setIsLoading(false);
          }
        });

      return function () {
        isCancelled = true;
      };
    },
    [location.search]
  );

  let orderDetailPath = PATHS.ORDERS;
  if (matchedOrderId) {
    orderDetailPath = '/don-hang/' + encodeURIComponent(matchedOrderId);
  }

  return (
    <div className="vnpay-return-page">
      <Header />

      <main className="vnpay-return-container">
        {isLoading ? (
          <div className="vnpay-return-card">
            <div className="vnpay-status-icon vnpay-status-icon--loading">
              <i className="fa-solid fa-spinner fa-spin"></i>
            </div>
            <h1>Đang xác thực giao dịch VNPay...</h1>
            <p className="vnpay-return-subtitle">
              Hệ thống đang kiểm tra chữ ký bảo mật HMAC SHA512 với dịch vụ thanh toán Node.js.
            </p>
          </div>
        ) : errorMessage || !result ? (
          <div className="vnpay-return-card">
            <div className="vnpay-status-icon vnpay-status-icon--error">
              <i className="fa-solid fa-circle-xmark"></i>
            </div>
            <h1>Không thể xác thực giao dịch</h1>
            <p className="vnpay-return-subtitle">{errorMessage}</p>
            <div className="vnpay-return-actions">
              <Link to={PATHS.CHECKOUT} className="vnpay-btn vnpay-btn--primary">
                <i className="fa-solid fa-rotate-left"></i>
                <span>Quay lại thanh toán</span>
              </Link>
              <Link to={PATHS.ORDERS} className="vnpay-btn vnpay-btn--secondary">
                <i className="fa-solid fa-box"></i>
                <span>Xem đơn hàng</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="vnpay-return-card">
            <div
              className={
                result.isSuccess
                  ? 'vnpay-status-icon vnpay-status-icon--success'
                  : 'vnpay-status-icon vnpay-status-icon--error'
              }
            >
              <i
                className={
                  result.isSuccess
                    ? 'fa-solid fa-circle-check'
                    : 'fa-solid fa-circle-xmark'
                }
              ></i>
            </div>

            <h1>
              {result.isSuccess
                ? 'Thanh toán VNPay thành công!'
                : 'Thanh toán VNPay chưa hoàn tất'}
            </h1>
            <p className="vnpay-return-subtitle">{result.message}</p>

            <div className="vnpay-details-box">
              <div className="vnpay-detail-row">
                <span>Mã đơn hàng:</span>
                <strong>{result.orderCode || 'Không xác định'}</strong>
              </div>
              <div className="vnpay-detail-row">
                <span>Số tiền thanh toán:</span>
                <strong>{formatMoney(result.amount)}</strong>
              </div>
              <div className="vnpay-detail-row">
                <span>Mã giao dịch VNPay:</span>
                <strong>{result.transactionNo || 'Chưa có'}</strong>
              </div>
              <div className="vnpay-detail-row">
                <span>Ngân hàng:</span>
                <strong>{result.bankCode || 'VNPay Sandbox'}</strong>
              </div>
              <div className="vnpay-detail-row">
                <span>Thời gian thanh toán:</span>
                <strong>{formatVnpayPayDate(result.payDate)}</strong>
              </div>
              <div className="vnpay-detail-row">
                <span>Chữ ký HMAC SHA512:</span>
                <strong className={result.isValidSignature ? 'text-valid' : 'text-invalid'}>
                  {result.isValidSignature ? 'Hợp lệ' : 'Không hợp lệ'}
                </strong>
              </div>
            </div>

            <div className="vnpay-return-actions">
              <Link to={orderDetailPath} className="vnpay-btn vnpay-btn--primary">
                <i className="fa-solid fa-box"></i>
                <span>Xem đơn hàng của tôi</span>
              </Link>
              <Link to={PATHS.PRODUCTS} className="vnpay-btn vnpay-btn--secondary">
                <i className="fa-solid fa-bag-shopping"></i>
                <span>Tiếp tục mua sắm</span>
              </Link>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
