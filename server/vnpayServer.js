import http from 'node:http';
import crypto from 'node:crypto';
import { URL } from 'node:url';

const PORT = Number(process.env.VNPAY_PORT || 3002);
const VNP_TMN_CODE = process.env.VNP_TMN_CODE || 'CGXZLS0Z';
const VNP_HASH_SECRET = process.env.VNP_HASH_SECRET || 'XNBCJFAKAZQSGTARRLGCHVZWCIOIGSHN';
const VNP_URL = process.env.VNP_URL || 'https://sandbox.vnpayment.vn/paymentv2/vpcpay.html';
const DEFAULT_RETURN_URL = process.env.VNP_RETURN_URL || 'http://localhost:5173/thanh-toan/vnpay-return';

function padTwoDigits(numberValue) {
  if (numberValue < 10) {
    return '0' + numberValue;
  }
  return String(numberValue);
}

function formatVnpayDate(dateValue) {
  const vietnamOffsetMs = 7 * 60 * 60 * 1000;
  const vietnamDate = new Date(dateValue.getTime() + vietnamOffsetMs);

  const year = vietnamDate.getUTCFullYear();
  const month = padTwoDigits(vietnamDate.getUTCMonth() + 1);
  const day = padTwoDigits(vietnamDate.getUTCDate());
  const hours = padTwoDigits(vietnamDate.getUTCHours());
  const minutes = padTwoDigits(vietnamDate.getUTCMinutes());
  const seconds = padTwoDigits(vietnamDate.getUTCSeconds());

  return '' + year + month + day + hours + minutes + seconds;
}

function sortAndEncodeParams(paramsObject) {
  const sortedKeys = Object.keys(paramsObject).sort();
  const encodedPairs = [];

  for (let index = 0; index < sortedKeys.length; index++) {
    const key = sortedKeys[index];
    const rawValue = paramsObject[key];
    if (rawValue !== undefined && rawValue !== null && rawValue !== '') {
      const encodedKey = encodeURIComponent(key);
      const encodedValue = encodeURIComponent(String(rawValue)).replace(/%20/g, '+');
      encodedPairs.push(encodedKey + '=' + encodedValue);
    }
  }

  return encodedPairs.join('&');
}

function createHmacSha512(secretKey, dataText) {
  const hmac = crypto.createHmac('sha512', secretKey);
  return hmac.update(Buffer.from(dataText, 'utf-8')).digest('hex');
}

function getClientIpAddress(request) {
  const forwardedHeader = request.headers['x-forwarded-for'];
  if (typeof forwardedHeader === 'string' && forwardedHeader.length > 0) {
    return forwardedHeader.split(',')[0].trim();
  }
  const remoteAddress = request.socket.remoteAddress || '127.0.0.1';
  if (remoteAddress === '::1' || remoteAddress === '::ffff:127.0.0.1') {
    return '127.0.0.1';
  }
  return remoteAddress;
}

function getVnpayResponseMessage(responseCode) {
  if (responseCode === '00') {
    return 'Giao dịch thanh toán VNPay thành công.';
  }
  if (responseCode === '07') {
    return 'Trừ tiền thành công nhưng giao dịch bị nghi ngờ gian lận.';
  }
  if (responseCode === '09') {
    return 'Thẻ hoặc tài khoản chưa đăng ký dịch vụ InternetBanking.';
  }
  if (responseCode === '10') {
    return 'Khách hàng xác thực thông tin thẻ hoặc tài khoản quá 3 lần.';
  }
  if (responseCode === '11') {
    return 'Đã hết hạn chờ thanh toán. Vui lòng thực hiện lại giao dịch.';
  }
  if (responseCode === '12') {
    return 'Thẻ hoặc tài khoản của khách hàng bị khóa.';
  }
  if (responseCode === '13') {
    return 'Nhập sai mật khẩu xác thực giao dịch (OTP).';
  }
  if (responseCode === '24') {
    return 'Khách hàng đã hủy giao dịch thanh toán trên cổng VNPay.';
  }
  if (responseCode === '51') {
    return 'Tài khoản không đủ số dư để thực hiện giao dịch.';
  }
  if (responseCode === '65') {
    return 'Tài khoản đã vượt quá hạn mức giao dịch trong ngày.';
  }
  if (responseCode === '75') {
    return 'Ngân hàng thanh toán đang bảo trì.';
  }
  if (responseCode === '79') {
    return 'Nhập sai mật khẩu thanh toán quá số lần quy định.';
  }
  return 'Giao dịch thanh toán không thành công (Mã lỗi: ' + responseCode + ').';
}

function sendJsonResponse(response, statusCode, payload) {
  response.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  response.end(JSON.stringify(payload));
}

function readJsonBody(request) {
  return new Promise(function (resolve, reject) {
    let rawBody = '';

    request.on('data', function (chunk) {
      rawBody += chunk.toString();
      if (rawBody.length > 1024 * 1024) {
        reject(new Error('Dữ liệu gửi lên quá lớn.'));
      }
    });

    request.on('end', function () {
      if (!rawBody.trim()) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(rawBody));
      } catch {
        reject(new Error('Định dạng JSON không hợp lệ.'));
      }
    });

    request.on('error', function (error) {
      reject(error);
    });
  });
}

function handleCreatePaymentUrl(request, response) {
  readJsonBody(request)
    .then(function (body) {
      const amountNumber = Number(body.amount);
      if (!Number.isFinite(amountNumber) || amountNumber <= 0) {
        sendJsonResponse(response, 400, {
          message: 'Số tiền thanh toán không hợp lệ.',
        });
        return;
      }

      const now = new Date();
      const expireTime = new Date(now.getTime() + 15 * 60 * 1000);
      const orderCode = typeof body.orderCode === 'string' && body.orderCode.trim()
        ? body.orderCode.trim()
        : 'VD' + Date.now();
      const orderInfo = typeof body.orderInfo === 'string' && body.orderInfo.trim()
        ? body.orderInfo.trim()
        : 'Thanh toan don hang ' + orderCode;
      const returnUrl = typeof body.returnUrl === 'string' && body.returnUrl.trim()
        ? body.returnUrl.trim()
        : DEFAULT_RETURN_URL;
      const locale = body.locale === 'en' ? 'en' : 'vn';

      const vnpParams = {
        vnp_Version: '2.1.0',
        vnp_Command: 'pay',
        vnp_TmnCode: VNP_TMN_CODE,
        vnp_Locale: locale,
        vnp_CurrCode: 'VND',
        vnp_TxnRef: orderCode,
        vnp_OrderInfo: orderInfo,
        vnp_OrderType: 'other',
        vnp_Amount: Math.round(amountNumber) * 100,
        vnp_ReturnUrl: returnUrl,
        vnp_IpAddr: getClientIpAddress(request),
        vnp_CreateDate: formatVnpayDate(now),
        vnp_ExpireDate: formatVnpayDate(expireTime),
      };

      if (typeof body.bankCode === 'string' && body.bankCode.trim()) {
        vnpParams.vnp_BankCode = body.bankCode.trim();
      }

      const signData = sortAndEncodeParams(vnpParams);
      const secureHash = createHmacSha512(VNP_HASH_SECRET, signData);
      const paymentUrl = VNP_URL + '?' + signData + '&vnp_SecureHash=' + secureHash;

      sendJsonResponse(response, 200, {
        paymentUrl: paymentUrl,
        orderCode: orderCode,
        amount: Math.round(amountNumber),
        signMethod: 'HMAC-SHA512',
      });
    })
    .catch(function (error) {
      sendJsonResponse(response, 400, {
        message: error instanceof Error ? error.message : 'Không thể tạo đường dẫn thanh toán VNPay.',
      });
    });
}

function handleVerifyReturn(requestUrl, response) {
  const receivedHash = requestUrl.searchParams.get('vnp_SecureHash') || '';
  const verifyParams = {};

  requestUrl.searchParams.forEach(function (value, key) {
    if (key.startsWith('vnp_') && key !== 'vnp_SecureHash' && key !== 'vnp_SecureHashType') {
      verifyParams[key] = value;
    }
  });

  const signData = sortAndEncodeParams(verifyParams);
  const expectedHash = createHmacSha512(VNP_HASH_SECRET, signData);
  const isValidSignature = receivedHash.length > 0
    && receivedHash.toLowerCase() === expectedHash.toLowerCase();

  const responseCode = verifyParams.vnp_ResponseCode || '99';
  const transactionStatus = verifyParams.vnp_TransactionStatus || responseCode;
  const isSuccess = isValidSignature && responseCode === '00' && transactionStatus === '00';
  const rawAmount = Number(verifyParams.vnp_Amount || 0);
  const amount = Number.isFinite(rawAmount) ? Math.round(rawAmount / 100) : 0;

  let message = getVnpayResponseMessage(responseCode);
  if (!isValidSignature) {
    message = 'Chữ ký bảo mật HMAC SHA512 không hợp lệ.';
  }

  sendJsonResponse(response, 200, {
    isValidSignature: isValidSignature,
    isSuccess: isSuccess,
    responseCode: responseCode,
    message: message,
    orderCode: verifyParams.vnp_TxnRef || '',
    orderInfo: verifyParams.vnp_OrderInfo || '',
    amount: amount,
    transactionNo: verifyParams.vnp_TransactionNo || '',
    bankCode: verifyParams.vnp_BankCode || '',
    payDate: verifyParams.vnp_PayDate || '',
  });
}

const server = http.createServer(function (request, response) {
  if (request.method === 'OPTIONS') {
    sendJsonResponse(response, 200, { ok: true });
    return;
  }

  const requestUrl = new URL(request.url || '/', 'http://localhost:' + PORT);

  if (request.method === 'GET' && requestUrl.pathname === '/api/vnpay/health') {
    sendJsonResponse(response, 200, {
      status: 'ok',
      service: 'vnpay-sandbox-node-server',
      port: PORT,
    });
    return;
  }

  if (request.method === 'POST' && requestUrl.pathname === '/api/vnpay/create-payment-url') {
    handleCreatePaymentUrl(request, response);
    return;
  }

  if (request.method === 'GET' && requestUrl.pathname === '/api/vnpay/verify-return') {
    handleVerifyReturn(requestUrl, response);
    return;
  }

  sendJsonResponse(response, 404, {
    message: 'Không tìm thấy endpoint thanh toán VNPay.',
  });
});

server.listen(PORT, function () {
  console.log('VNPay Node.js payment server running at http://localhost:' + PORT);
});
