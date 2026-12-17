import type { CartItem, CartItemInput, CartProduct } from '@/types/cart';
import { hasArtwork, isShirtLogos, type LogoText, type ShirtLogos } from '@/features/shirt-customization/shirtLogos';

export const cartStorageKey = 'verde-shopping-cart';

export function formatCartPrice(value: number) {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(value);
}

export function getProductPrice(price: string | number, priceValue?: number): number | null {
  if (priceValue !== undefined) {
    return Number.isSafeInteger(priceValue) && priceValue >= 0 ? priceValue : null;
  }

  if (typeof price === 'number') {
    return Number.isSafeInteger(price) && price >= 0 ? price : null;
  }

  const digits = price.trim().replace(/(?:₫|đ|vnd)/gi, '').replace(/[.,\s]/g, '');

  if (!/^[0-9]+$/.test(digits)) {
    return null;
  }

  const value = Number(digits);
  return Number.isSafeInteger(value) && value >= 0 ? value : null;
}

function getTextVariant(text?: LogoText) {
  const content = text?.content.trim();
  if (!text || !content) return null;
  return [content, text.color.toLowerCase(), text.font, text.size, text.bold];
}

function getCartItemId(productId: CartProduct['id'], color: string, size: string, logos?: ShirtLogos) {
  const variant = [typeof productId, productId, color, size];
  if (logos && (hasArtwork(logos, 'chest') || hasArtwork(logos, 'back'))) {
    const hasChest = hasArtwork(logos, 'chest');
    const hasBack = hasArtwork(logos, 'back');
    variant.push(logos.chest ?? '', logos.back ?? '');
    variant.push(hasChest ? logos.chestSize ?? 100 : 100, hasBack ? logos.backSize ?? 100 : 100);
    const chestOffset = hasChest ? logos.chestOffset : undefined;
    const backOffset = hasBack ? logos.backOffset : undefined;
    if (chestOffset?.left || chestOffset?.top || backOffset?.left || backOffset?.top) {
      variant.push(chestOffset?.left ?? 0, chestOffset?.top ?? 0, backOffset?.left ?? 0, backOffset?.top ?? 0);
    }
    const chestTurn = hasChest ? logos.chestTurn ?? 0 : 0;
    const backTurn = hasBack ? logos.backTurn ?? 0 : 0;
    if (chestTurn || backTurn) {
      variant.push('turn', chestTurn === -180 ? 180 : chestTurn, backTurn === -180 ? 180 : backTurn);
    }
    const chestText = getTextVariant(logos.chestText);
    const backText = getTextVariant(logos.backText);
    if (chestText || backText) return JSON.stringify([...variant, chestText, backText]);
  }
  return JSON.stringify(variant);
}

export function addCartItem(items: CartItem[], product: CartProduct, color: string, size: string, quantity = 1, shirtLogos?: ShirtLogos): CartItem[] {
  if (!Number.isSafeInteger(product.priceValue) || product.priceValue < 0 || !Number.isSafeInteger(quantity) || quantity < 1) {
    return items;
  }

  const itemId = getCartItemId(product.id, color, size, shirtLogos);
  const existingItem = items.find((item) => item.id === itemId);
  const nextQuantity = (existingItem?.quantity ?? 0) + quantity;

  if (!Number.isSafeInteger(nextQuantity) || !Number.isSafeInteger(product.priceValue * nextQuantity)) {
    return items;
  }

  if (existingItem) {
    return items.map((item) => item.id === itemId ? {
      ...item,
      name: product.name,
      image: product.image,
      unitPrice: product.priceValue,
      quantity: nextQuantity,
    } : item);
  }

  return [...items, {
    id: itemId,
    productId: product.id,
    image: product.image,
    name: product.name,
    unitPrice: product.priceValue,
    color,
    size,
    quantity,
    ...(shirtLogos && (hasArtwork(shirtLogos, 'chest') || hasArtwork(shirtLogos, 'back'))
      ? { shirtLogos: { ...shirtLogos } } : {}),
  }];
}

export function addCartItems(items: CartItem[], entries: readonly CartItemInput[]): CartItem[] {
  if (entries.length === 0) {
    throw new Error('Không có sản phẩm để thêm vào giỏ hàng.');
  }

  let nextItems = items;

  for (const entry of entries) {
    const updatedItems = addCartItem(nextItems, entry.product, entry.color, entry.size, entry.quantity, entry.shirtLogos);

    if (updatedItems === nextItems) {
      throw new Error('Số lượng hoặc giá sản phẩm không hợp lệ.');
    }

    nextItems = updatedItems;
  }

  const totals = getCartTotals(nextItems);

  if (!Number.isSafeInteger(totals.quantity) || !Number.isSafeInteger(totals.price)) {
    throw new Error('Số lượng hoặc tổng tiền giỏ hàng vượt giới hạn.');
  }

  return nextItems;
}

export function updateCartItemQuantity(items: CartItem[], itemId: string, quantity: number): CartItem[] {
  if (!Number.isSafeInteger(quantity) || quantity < 1) {
    return items;
  }

  return items.map((item) => {
    if (item.id !== itemId || !Number.isSafeInteger(item.unitPrice * quantity)) {
      return item;
    }

    return { ...item, quantity };
  });
}

export function removeCartItem(items: CartItem[], itemId: string): CartItem[] {
  return items.filter((item) => item.id !== itemId);
}

export function getCartTotals(items: CartItem[]) {
  return items.reduce((totals, item) => ({
    quantity: totals.quantity + item.quantity,
    price: totals.price + item.unitPrice * item.quantity,
  }), { quantity: 0, price: 0 });
}

export function serializeCart(items: CartItem[]) {
  const images: string[] = [];
  const imageIndexes = new Map<string, number>();

  // Nhiều cỡ áo có thể dùng chung ảnh và logo. Lưu mỗi ảnh nhúng một lần.
  function storeImage(value?: string) {
    if (!value?.startsWith('data:image/')) return value;
    const index = imageIndexes.get(value);
    if (index !== undefined) return index;
    const nextIndex = images.length;
    images.push(value);
    imageIndexes.set(value, nextIndex);
    return nextIndex;
  }

  const rows = items.map(item => ({
    ...item,
    id: '',
    image: storeImage(item.image),
    shirtLogos: item.shirtLogos && {
      ...item.shirtLogos,
      chest: storeImage(item.shirtLogos.chest),
      back: storeImage(item.shirtLogos.back),
    },
  }));
  return JSON.stringify(images.length ? { rows, images } : items);
}

function readCartRows(value: unknown): unknown[] {
  if (Array.isArray(value)) return value;
  if (!value || typeof value !== 'object') return [];
  const cart = value as { rows?: unknown; images?: unknown };
  if (!Array.isArray(cart.rows) || !Array.isArray(cart.images)) return [];
  const images: unknown[] = cart.images;

  function restoreImage(value: unknown) {
    if (typeof value !== 'number' || !Number.isInteger(value) || value < 0) return value;
    const image = images[value];
    return typeof image === 'string' && image.startsWith('data:image/') ? image : null;
  }

  return cart.rows.map((value: unknown) => {
    if (!value || typeof value !== 'object') return value;
    const row = value as Record<string, unknown>;
    const logos = row.shirtLogos;
    if (!logos || typeof logos !== 'object' || Array.isArray(logos)) return { ...row, image: restoreImage(row.image) };
    const { chest, back } = logos as Record<string, unknown>;
    return {
      ...row,
      image: restoreImage(row.image),
      shirtLogos: { ...logos, chest: restoreImage(chest), back: restoreImage(back) },
    };
  });
}

function isStoredCartItem(value: unknown): value is CartItem {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const item = value as Record<string, unknown>;
  const hasValidProductId = (typeof item.productId === 'string' && item.productId.length > 0)
    || (typeof item.productId === 'number' && Number.isFinite(item.productId));

  return hasValidProductId
    && typeof item.id === 'string'
    && typeof item.image === 'string'
    && typeof item.name === 'string'
    && typeof item.unitPrice === 'number'
    && Number.isSafeInteger(item.unitPrice)
    && item.unitPrice >= 0
    && typeof item.color === 'string'
    && typeof item.size === 'string'
    && (item.shirtLogos === undefined || isShirtLogos(item.shirtLogos))
    && typeof item.quantity === 'number'
    && Number.isSafeInteger(item.quantity)
    && item.quantity > 0
    && Number.isSafeInteger(item.unitPrice * item.quantity);
}

export function parseStoredCart(value: string | null): CartItem[] {
  if (!value) {
    return [];
  }

  try {
    const rows = readCartRows(JSON.parse(value));

    const items: CartItem[] = [];

    for (const storedItem of rows) {
      if (!isStoredCartItem(storedItem)) {
        continue;
      }

      const item = {
        ...storedItem,
        id: getCartItemId(storedItem.productId, storedItem.color, storedItem.size, storedItem.shirtLogos),
      };
      const existingItem = items.find((savedItem) => savedItem.id === item.id);

      if (!existingItem) {
        items.push(item);
      }
    }

    return items;
  } catch {
    return [];
  }
}
