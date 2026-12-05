import { mockOrders } from '@/mock/orders';
import type { Order } from '@/types/order';

export function getOrderList(): Promise<Order[]> {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(mockOrders);
    }, 300);
  });
}

export function getOrderByIdApi(orderId: string): Promise<Order | null> {
  return new Promise(function (resolve) {
    setTimeout(function () {
      const foundOrder = mockOrders.find(function (item) {
        return item.id === orderId;
      });

      if (foundOrder) {
        resolve(foundOrder);
      } else {
        resolve(null);
      }
    }, 250);
  });
}
