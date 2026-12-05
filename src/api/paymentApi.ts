import { mockPaymentOrder, type PaymentOrder } from '@/mock/paymentData';

export function getPaymentOrder(): Promise<PaymentOrder> {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(mockPaymentOrder);
    }, 300);
  });
}
