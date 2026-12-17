import { catalogProducts } from './catalogProducts';

export interface ProductItem {
  id: number;
  name: string;
  price: string;
  priceValue: number;
  image: string;
  colors?: string[];
  sizes?: string[];
}

export interface CollectionItem {
  id: number;
  title: string;
  description: string;
  image: string;
}

export interface BenefitItem {
  id: number;
  title: string;
  description: string;
  iconClass: string;
}

export const collectionsData: CollectionItem[] = [
  {
    id: 1,
    title: 'TỐI GIẢN THÀNH PHỐ',
    description: 'Sạch sẽ. Hiện đại. Vượt thời gian.',
    image: 'https://dongphuchaianh.vn/wp-content/uploads/2026/10/cover-danh-muc-dong-phuc-polo.png',
  },
  {
    id: 2,
    title: 'CUỐI TUẦN THOẢI MÁI',
    description: 'Những món đồ thoải mái cho những ngày dễ dàng.',
    image: 'https://dongphuchaianh.vn/wp-content/uploads/2025/12/cover-danh-muc-dong-phuc-teambuilding.jpg',
  },
  {
    id: 3,
    title: 'BỘ SƯU TẬP SẮC SẢO',
    description: 'Phong cách may đo mang lại sự tự tin.',
    image: 'https://dongphuchaianh.vn/wp-content/uploads/2022/04/dong-phuc-cong-so.jpg',
  },
  {
    id: 4,
    title: 'MÀU HOÀNG HÔN',
    description: 'Tông màu ấm cho những giờ vàng.',
    image: 'https://dongphuchaianh.vn/wp-content/uploads/2026/10/cover-danh-muc-dong-phuc-ao-khoac.png',
  },
];

export const benefitsData: BenefitItem[] = [
  {
    id: 1,
    title: 'VẢI BỀN VỮNG',
    description: 'Lựa chọn chu đáo cho một ngày mai tốt đẹp hơn.',
    iconClass: 'fa-solid fa-leaf',
  },
  {
    id: 2,
    title: 'CHẤT LƯỢNG CAO CẤP',
    description: 'Được chế tác cẩn thận, thiết kế để trường tồn.',
    iconClass: 'fa-solid fa-cube',
  },
  {
    id: 3,
    title: 'THANH TOÁN AN TOÀN',
    description: 'An toàn, đơn giản và không phiền phức.',
    iconClass: 'fa-regular fa-credit-card',
  },
  {
    id: 4,
    title: 'CHĂM SÓC KHÁCH HÀNG',
    description: 'Chúng tôi luôn ở đây để hỗ trợ bạn.',
    iconClass: 'fa-solid fa-headset',
  },
];

function mapCatalogToHomeProduct(product: (typeof catalogProducts)[number]): ProductItem {
  return {
    id: product.id,
    name: product.name,
    price: product.price,
    priceValue: product.priceValue,
    image: product.image,
    colors: product.colors,
    sizes: product.sizes,
  };
}

export const newArrivalsData: ProductItem[] = catalogProducts
  .slice(0, 4)
  .map(mapCatalogToHomeProduct);

export const trendingProductsData: ProductItem[] = catalogProducts
  .slice(4, 10)
  .map(mapCatalogToHomeProduct);
