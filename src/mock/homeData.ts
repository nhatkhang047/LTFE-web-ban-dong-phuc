export interface ProductItem {
  id: number;
  name: string;
  price: string;
  image: string;
  colors?: string[];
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
    image: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 2,
    title: 'CUỐI TUẦN THOẢI MÁI',
    description: 'Những món đồ thoải mái cho những ngày dễ dàng.',
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 3,
    title: 'BỘ SƯU TẬP SẮC SẢO',
    description: 'Phong cách may đo mang lại sự tự tin.',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&auto=format&fit=crop&q=80',
  },
  {
    id: 4,
    title: 'MÀU HOÀNG HÔN',
    description: 'Tông màu ấm cho những giờ vàng.',
    image: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=600&auto=format&fit=crop&q=80',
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

export const newArrivalsData: ProductItem[] = [
  {
    id: 1,
    name: 'Áo lụa gai dẫu thoải mái',
    price: '$79.00',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&auto=format&fit=crop&q=80',
    colors: ['#dfd7cd', '#2b394e', '#596568', '#1f2326'],
  },
  {
    id: 2,
    name: 'Quần ống rộng mềm mại',
    price: '$89.00',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=600&auto=format&fit=crop&q=80',
    colors: ['#eee7dc', '#1f2427', '#8e7968'],
  },
  {
    id: 3,
    name: 'Váy trơn lụa trượt',
    price: '$99.00',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&auto=format&fit=crop&q=80',
    colors: ['#f4eedb', '#181b1d', '#96745f'],
  },
  {
    id: 4,
    name: 'Áo len dệt sợi gân',
    price: '$59.00',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80',
    colors: ['#dfd6ca', '#2b3236', '#875d4a', '#43545b'],
  },
];

export const trendingProductsData: ProductItem[] = [
  {
    id: 1,
    name: 'Blazer cỡ lớn',
    price: '$129.00',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop&q=80',
    colors: ['#9e7b5f', '#1d2224'],
  },
  {
    id: 2,
    name: 'Váy midi xếp ly',
    price: '$85.00',
    image: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=600&auto=format&fit=crop&q=80',
    colors: ['#284e3a', '#1e2022'],
  },
  {
    id: 3,
    name: 'Giày lười dày',
    price: '$109.00',
    image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=600&auto=format&fit=crop&q=80',
    colors: ['#1c1c1c', '#5a3d28'],
  },
  {
    id: 4,
    name: 'Vòng cổ xếp lớp',
    price: '$49.00',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop&q=80',
    colors: ['#d4af37'],
  },
  {
    id: 5,
    name: 'Túi đeo vai có cấu trúc',
    price: '$119.00',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&auto=format&fit=crop&q=80',
    colors: ['#925232', '#1c1c1c'],
  },
  {
    id: 6,
    name: 'Kính râm mắt mèo',
    price: '$39.00',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=80',
    colors: ['#1c1c1c', '#795548'],
  },
];

