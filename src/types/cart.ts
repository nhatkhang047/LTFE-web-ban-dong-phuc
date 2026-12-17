import type { ShirtLogos } from '@/features/shirt-customization/shirtLogos';

export type CartProduct = {
  id: string | number;
  image: string;
  name: string;
  priceValue: number;
};

export type CartItemInput = {
  product: CartProduct;
  color: string;
  size: string;
  quantity: number;
  shirtLogos?: ShirtLogos;
};

export type CartItem = {
  id: string;
  productId: string | number;
  image: string;
  name: string;
  unitPrice: number;
  color: string;
  size: string;
  quantity: number;
  shirtLogos?: ShirtLogos;
};
