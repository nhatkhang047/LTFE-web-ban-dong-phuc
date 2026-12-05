import { mockPaymentOrder, PaymentOrder } from './paymentData';

export function getPaymentOrder(): Promise<PaymentOrder> {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(mockPaymentOrder);
    }, 300);
  });
}

