const VNPAY_SERVER_URL = 'http://localhost:3002';

export interface CreateVnpayPaymentRequest {
  orderCode: string;
  amount: number;
  orderInfo: string;
  bankCode?: string;
  locale?: 'vn' | 'en';
  returnUrl?: string;
}

export interface CreateVnpayPaymentResponse {
  paymentUrl: string;
  orderCode: string;
  amount: number;
  signMethod: string;
}

export interface VerifyVnpayReturnResponse {
  isValidSignature: boolean;
  isSuccess: boolean;
  responseCode: string;
  message: string;
  orderCode: string;
  orderInfo: string;
  amount: number;
  transactionNo: string;
  bankCode: string;
  payDate: string;
}

export async function createVnpayPaymentUrl(
  payload: CreateVnpayPaymentRequest
): Promise<CreateVnpayPaymentResponse> {
  const defaultReturnUrl = window.location.origin + '/thanh-toan/vnpay-return';

  let response: Response;
  try {
    response = await fetch(VNPAY_SERVER_URL + '/api/vnpay/create-payment-url', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        orderCode: payload.orderCode,
        amount: payload.amount,
        orderInfo: payload.orderInfo,
        bankCode: payload.bankCode || '',
        locale: payload.locale || 'vn',
        returnUrl: payload.returnUrl || defaultReturnUrl,
      }),
    });
  } catch {
    throw new Error(
      'Không kết nối được dịch vụ thanh toán VNPay Node.js (cổng 3002). Vui lòng chạy lệnh "npm run vnpay-server" trước khi thanh toán.'
    );
  }

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Không thể khởi tạo đường dẫn thanh toán VNPay.');
  }

  return data as CreateVnpayPaymentResponse;
}

export async function verifyVnpayReturn(
  queryString: string
): Promise<VerifyVnpayReturnResponse> {
  let cleanQuery = queryString;
  if (cleanQuery.startsWith('?')) {
    cleanQuery = cleanQuery.substring(1);
  }

  let response: Response;
  try {
    response = await fetch(VNPAY_SERVER_URL + '/api/vnpay/verify-return?' + cleanQuery);
  } catch {
    throw new Error(
      'Không kết nối được dịch vụ VNPay Node.js (cổng 3002) để xác thực chữ ký HMAC SHA512.'
    );
  }

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Không thể xác thực kết quả thanh toán VNPay.');
  }

  return data as VerifyVnpayReturnResponse;
}
