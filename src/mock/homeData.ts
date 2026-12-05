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

export interface HomeBenefitItem {
  icon: string;
  title: string;
  description: string;
}

export const homeBenefits: HomeBenefitItem[] = [
  {
    icon: 'fa-solid fa-leaf',
    title: 'Chất liệu chọn lọc',
    description: 'Nhiều lựa chọn vải phù hợp với nhu cầu sử dụng và ngân sách.',
  },
  {
    icon: 'fa-solid fa-pen-ruler',
    title: 'Thiết kế theo yêu cầu',
    description: 'Tư vấn màu sắc, kiểu dáng và vị trí in thêu logo doanh nghiệp.',
  },
  {
    icon: 'fa-solid fa-circle-check',
    title: 'Đồng bộ nhận diện',
    description: 'Tạo hình ảnh chuyên nghiệp, thống nhất cho đội ngũ của bạn.',
  },
  {
    icon: 'fa-solid fa-headset',
    title: 'Hỗ trợ tận tâm',
    description: 'Đồng hành từ khâu chọn mẫu đến khi hoàn tất đơn hàng.',
  },
];

export const homeProcessSteps: [string, string, string][] = [
  ['01', 'Tiếp nhận nhu cầu', 'Chia sẻ số lượng, mục đích sử dụng và phong cách mong muốn.'],
  ['02', 'Tư vấn mẫu & chất liệu', 'Lựa chọn kiểu dáng, màu sắc, chất vải và phương án in thêu.'],
  ['03', 'Xác nhận thiết kế', 'Thống nhất mẫu đồng phục và thông tin đơn hàng.'],
  ['04', 'Hoàn thiện & giao hàng', 'Theo dõi tiến độ và nhận sản phẩm theo thỏa thuận.'],
];
