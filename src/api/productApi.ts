import { catalogProducts } from '@/mock/catalogProducts';
import type { CatalogProduct } from '@/types/catalog';

const apiBaseUrl = 'http://localhost:3001';

function normalizeProduct(rawItem: CatalogProduct): CatalogProduct {
  return {
    ...rawItem,
    id: Number(rawItem.id),
  };
}

function normalizeVietnameseText(text: string) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim();
}

export async function getProductList(): Promise<CatalogProduct[]> {
  try {
    const response = await fetch(apiBaseUrl + '/products');
    if (!response.ok) {
      throw new Error('Không thể tải danh sách sản phẩm.');
    }

    const data = (await response.json()) as CatalogProduct[];
    return data.map(normalizeProduct);
  } catch {
    return catalogProducts;
  }
}

export async function getProductById(productId: number): Promise<CatalogProduct | null> {
  try {
    const response = await fetch(apiBaseUrl + '/products/' + encodeURIComponent(String(productId)));
    if (response.status === 404) {
      return null;
    }
    if (!response.ok) {
      throw new Error('Không thể tải chi tiết sản phẩm.');
    }

    const data = (await response.json()) as CatalogProduct;
    return normalizeProduct(data);
  } catch {
    const foundProduct = catalogProducts.find(function (item) {
      return item.id === productId;
    });

    if (foundProduct) {
      return foundProduct;
    }
    return null;
  }
}

export async function getRelatedProducts(
  category: string,
  currentProductId: number
): Promise<CatalogProduct[]> {
  try {
    const response = await fetch(
      apiBaseUrl + '/products?category=' + encodeURIComponent(category)
    );
    if (!response.ok) {
      throw new Error('Không thể tải sản phẩm liên quan.');
    }

    const data = (await response.json()) as CatalogProduct[];
    return data
      .map(normalizeProduct)
      .filter(function (item) {
        return item.id !== currentProductId;
      })
      .slice(0, 4);
  } catch {
    return catalogProducts
      .filter(function (item) {
        return item.category === category && item.id !== currentProductId;
      })
      .slice(0, 4);
  }
}

export async function searchProducts(keyword: string): Promise<CatalogProduct[]> {
  const productList = await getProductList();
  const cleanKeyword = normalizeVietnameseText(keyword);

  if (cleanKeyword === '') {
    return productList;
  }

  return productList.filter(function (item) {
    const searchableText = normalizeVietnameseText(
      item.name + ' ' + item.category + ' ' + item.material + ' ' + item.description
    );
    return searchableText.includes(cleanKeyword);
  });
}
