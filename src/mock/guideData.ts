export interface SizeRecommendation {
  gender: 'male' | 'female';
  minHeight: number;
  maxHeight: number;
  minWeight: number;
  maxWeight: number;
  size: string;
}

export interface MeasurementRow {
  size: string;
  chestWidth: number;
  shoulderWidth: number;
  bodyLength: number;
  sleeveLength: number;
}

export interface ClothingSizeChart {
  typeId: string;
  typeName: string;
  maleMeasurements: MeasurementRow[];
  femaleMeasurements: MeasurementRow[];
}

export interface MeasureStep {
  stepNumber: number;
  title: string;
  description: string;
  iconClass: string;
}

export interface FabricColor {
  name: string;
  hexCode: string;
  code: string;
}

export interface FabricItem {
  id: string;
  name: string;
  category: string;
  description: string;
  composition: string;
  features: string[];
  breathabilityScore: number;
  stretchScore: number;
  durabilityScore: number;
  wrinkleResistScore: number;
  colors: FabricColor[];
}

export const sizeRecommendationList: SizeRecommendation[] = [
  { gender: 'male', minHeight: 155, maxHeight: 165, minWeight: 48, maxWeight: 55, size: 'S' },
  { gender: 'male', minHeight: 160, maxHeight: 170, minWeight: 56, maxWeight: 65, size: 'M' },
  { gender: 'male', minHeight: 168, maxHeight: 176, minWeight: 66, maxWeight: 75, size: 'L' },
  { gender: 'male', minHeight: 174, maxHeight: 182, minWeight: 76, maxWeight: 84, size: 'XL' },
  { gender: 'male', minHeight: 180, maxHeight: 188, minWeight: 85, maxWeight: 94, size: '2XL' },
  { gender: 'male', minHeight: 185, maxHeight: 195, minWeight: 95, maxWeight: 110, size: '3XL' },

  { gender: 'female', minHeight: 148, maxHeight: 154, minWeight: 40, maxWeight: 46, size: 'S' },
  { gender: 'female', minHeight: 152, maxHeight: 160, minWeight: 47, maxWeight: 53, size: 'M' },
  { gender: 'female', minHeight: 158, maxHeight: 166, minWeight: 54, maxWeight: 60, size: 'L' },
  { gender: 'female', minHeight: 164, maxHeight: 172, minWeight: 61, maxWeight: 68, size: 'XL' },
  { gender: 'female', minHeight: 170, maxHeight: 178, minWeight: 69, maxWeight: 78, size: '2XL' },
];

export const clothingSizeChartList: ClothingSizeChart[] = [
  {
    typeId: 'polo',
    typeName: 'Áo Polo Đồng Phục',
    maleMeasurements: [
      { size: 'S', chestWidth: 47, shoulderWidth: 41, bodyLength: 66, sleeveLength: 20 },
      { size: 'M', chestWidth: 49, shoulderWidth: 43, bodyLength: 68, sleeveLength: 21 },
      { size: 'L', chestWidth: 51, shoulderWidth: 45, bodyLength: 70, sleeveLength: 22 },
      { size: 'XL', chestWidth: 54, shoulderWidth: 47, bodyLength: 73, sleeveLength: 23 },
      { size: '2XL', chestWidth: 57, shoulderWidth: 49, bodyLength: 75, sleeveLength: 24 },
      { size: '3XL', chestWidth: 60, shoulderWidth: 52, bodyLength: 77, sleeveLength: 25 },
    ],
    femaleMeasurements: [
      { size: 'S', chestWidth: 42, shoulderWidth: 36, bodyLength: 59, sleeveLength: 17 },
      { size: 'M', chestWidth: 44, shoulderWidth: 38, bodyLength: 61, sleeveLength: 18 },
      { size: 'L', chestWidth: 46, shoulderWidth: 40, bodyLength: 63, sleeveLength: 19 },
      { size: 'XL', chestWidth: 49, shoulderWidth: 42, bodyLength: 65, sleeveLength: 20 },
      { size: '2XL', chestWidth: 52, shoulderWidth: 44, bodyLength: 67, sleeveLength: 21 },
    ],
  },
  {
    typeId: 'shirt',
    typeName: 'Áo Sơ Mi Công Sở',
    maleMeasurements: [
      { size: 'S (38)', chestWidth: 48, shoulderWidth: 42, bodyLength: 71, sleeveLength: 59 },
      { size: 'M (39)', chestWidth: 50, shoulderWidth: 44, bodyLength: 73, sleeveLength: 60 },
      { size: 'L (40)', chestWidth: 53, shoulderWidth: 46, bodyLength: 75, sleeveLength: 61 },
      { size: 'XL (41)', chestWidth: 56, shoulderWidth: 48, bodyLength: 77, sleeveLength: 62 },
      { size: '2XL (42)', chestWidth: 59, shoulderWidth: 50, bodyLength: 79, sleeveLength: 63 },
    ],
    femaleMeasurements: [
      { size: 'S', chestWidth: 43, shoulderWidth: 37, bodyLength: 61, sleeveLength: 55 },
      { size: 'M', chestWidth: 45, shoulderWidth: 39, bodyLength: 63, sleeveLength: 56 },
      { size: 'L', chestWidth: 48, shoulderWidth: 41, bodyLength: 65, sleeveLength: 57 },
      { size: 'XL', chestWidth: 51, shoulderWidth: 43, bodyLength: 67, sleeveLength: 58 },
      { size: '2XL', chestWidth: 54, shoulderWidth: 45, bodyLength: 69, sleeveLength: 59 },
    ],
  },
  {
    typeId: 'tshirt',
    typeName: 'Áo Thun Cổ Tròn Sự Kiện',
    maleMeasurements: [
      { size: 'S', chestWidth: 48, shoulderWidth: 42, bodyLength: 67, sleeveLength: 20 },
      { size: 'M', chestWidth: 50, shoulderWidth: 44, bodyLength: 69, sleeveLength: 21 },
      { size: 'L', chestWidth: 53, shoulderWidth: 46, bodyLength: 72, sleeveLength: 22 },
      { size: 'XL', chestWidth: 56, shoulderWidth: 48, bodyLength: 74, sleeveLength: 23 },
      { size: '2XL', chestWidth: 59, shoulderWidth: 50, bodyLength: 76, sleeveLength: 24 },
    ],
    femaleMeasurements: [
      { size: 'S', chestWidth: 42, shoulderWidth: 36, bodyLength: 60, sleeveLength: 17 },
      { size: 'M', chestWidth: 44, shoulderWidth: 38, bodyLength: 62, sleeveLength: 18 },
      { size: 'L', chestWidth: 47, shoulderWidth: 40, bodyLength: 64, sleeveLength: 19 },
      { size: 'XL', chestWidth: 50, shoulderWidth: 42, bodyLength: 66, sleeveLength: 20 },
      { size: '2XL', chestWidth: 53, shoulderWidth: 44, bodyLength: 68, sleeveLength: 21 },
    ],
  },
];

export const measureStepList: MeasureStep[] = [
  {
    stepNumber: 1,
    title: 'Đo vòng ngực',
    description: 'Vòng dây thước quanh phần nở nhất của ngực, giữ dây thước thẳng nằm ngang song song mặt đất và vừa vặn.',
    iconClass: 'fa-solid fa-ruler-horizontal',
  },
  {
    stepNumber: 2,
    title: 'Đo rộng vai',
    description: 'Đo từ mép xương vai bên trái kéo thẳng ngang lưng qua mép xương vai bên phải.',
    iconClass: 'fa-solid fa-arrows-left-right',
  },
  {
    stepNumber: 3,
    title: 'Đo dài áo',
    description: 'Đặt thước dây từ điểm cao nhất của vai (cạnh cổ) kéo thẳng xuống gấu áo theo độ dài mong muốn.',
    iconClass: 'fa-solid fa-ruler-vertical',
  },
  {
    stepNumber: 4,
    title: 'Đo vòng eo / bụng',
    description: 'Đo quanh vòng eo nhỏ nhất hoặc phần bụng lớn nhất ở tư thế đứng thả lỏng tự nhiên.',
    iconClass: 'fa-solid fa-arrows-spin',
  },
];

export const fabricItemList: FabricItem[] = [
  {
    id: 'bamboo-silk',
    name: 'Bamboo Silk Cao Cấp',
    category: 'Vải Sơ Mi',
    description: 'Chất vải sợi tre kết hợp tơ tằm sinh học tự nhiên, siêu mềm mịn, chống nhăn kháng khuẩn vượt trội.',
    composition: '65% Bamboo, 30% Cotton Silk, 5% Spandex',
    features: ['Kháng khuẩn tự nhiên', 'Chống nhăn cao cấp', 'Thấm hút mát lạnh', 'Đứng form nhẹ nhàng'],
    breathabilityScore: 5,
    stretchScore: 3,
    durabilityScore: 4,
    wrinkleResistScore: 5,
    colors: [
      { name: 'Trắng Tinh Khiết', hexCode: '#FFFFFF', code: 'W-01' },
      { name: 'Xanh Khói Nhạt', hexCode: '#D4E2E8', code: 'B-02' },
      { name: 'Xanh Navy Doanh Nghiệp', hexCode: '#1E293B', code: 'NV-03' },
      { name: 'Xám Ghi Nhạt', hexCode: '#E2E8F0', code: 'GR-04' },
      { name: 'Hồng Phấn Công Sở', hexCode: '#FCE7F3', code: 'PK-05' },
    ],
  },
  {
    id: 'lacoste-cotton',
    name: 'Cá Sấu Cotton Spandex 4 Chiều',
    category: 'Vải Áo Polo',
    description: 'Mắt dệt hình quả trám kinh điển, sợi cotton chải kỹ thấm hút mồ hôi tối đa kết hợp spandex co giãn thoải mái.',
    composition: '95% Compact Cotton, 5% Spandex',
    features: ['Co giãn 4 chiều', 'Không xù lông bai dão', 'Bền màu trên 2 năm', 'Mắt vải sang trọng'],
    breathabilityScore: 5,
    stretchScore: 5,
    durabilityScore: 5,
    wrinkleResistScore: 4,
    colors: [
      { name: 'Trắng Sữa', hexCode: '#F8FAFC', code: 'P-01' },
      { name: 'Xanh Olive Đặc Trưng', hexCode: '#5C6E5E', code: 'P-02' },
      { name: 'Đỏ Đô Terracotta', hexCode: '#B56C45', code: 'P-03' },
      { name: 'Xanh Đen Than', hexCode: '#0F172A', code: 'P-04' },
      { name: 'Vàng Be Thanh Lịch', hexCode: '#ECE6D8', code: 'P-05' },
      { name: 'Xám Tiêu Melange', hexCode: '#94A3B8', code: 'P-06' },
    ],
  },
  {
    id: 'cotton-compact',
    name: 'Cotton Compact 100% 2 Chiều',
    category: 'Vải Áo Thun',
    description: 'Sợi bông dài thuần khiết cho bề mặt láng mịn, đứng dáng áo phông, in ấn logo sắc nét chuẩn màu thương hiệu.',
    composition: '100% Cotton Compact Combed',
    features: ['100% nguồn gốc tự nhiên', 'Thấm mồ hôi tốt nhất', 'An toàn thân thiện da', 'Bắt màu in sắc nét'],
    breathabilityScore: 5,
    stretchScore: 3,
    durabilityScore: 4,
    wrinkleResistScore: 3,
    colors: [
      { name: 'Trắng Tinh', hexCode: '#FFFFFF', code: 'T-01' },
      { name: 'Đen Tuyển', hexCode: '#111827', code: 'T-02' },
      { name: 'Xanh Cổ Vịt', hexCode: '#0D9488', code: 'T-03' },
      { name: 'Cam Đất Nổi Bật', hexCode: '#EA580C', code: 'T-04' },
      { name: 'Xanh Coban', hexCode: '#2563EB', code: 'T-05' },
    ],
  },
  {
    id: 'kate-ford',
    name: 'Kate Mỹ Dày Dặn Cao Cấp',
    category: 'Vải Sơ Mi / Quần Tây',
    description: 'Chất vải đứng phom tuyệt đối, bề mặt dệt vân chéo nhẹ nhàng, rất được ưa chuộng cho đồng phục ngân hàng và văn phòng.',
    composition: '65% Polyester, 35% Cotton',
    features: ['Đứng phom dáng chuẩn', 'Rất ít nhăn nhàu', 'Dễ giặt là ủi', 'Giá thành kinh tế'],
    breathabilityScore: 4,
    stretchScore: 2,
    durabilityScore: 5,
    wrinkleResistScore: 5,
    colors: [
      { name: 'Trắng Sáng', hexCode: '#FFFFFF', code: 'K-01' },
      { name: 'Xanh Dương Nhạt', hexCode: '#BFDBFE', code: 'K-02' },
      { name: 'Xanh Kẻ Sọc Mảnh', hexCode: '#93C5FD', code: 'K-03' },
      { name: 'Xanh Navy Đậm', hexCode: '#1E293B', code: 'K-04' },
    ],
  },
];

export function calculateRecommendedSize(
  gender: 'male' | 'female',
  heightCm: number,
  weightKg: number
): string {
  if (heightCm <= 0 || weightKg <= 0) {
    return '';
  }

  const matchingList = sizeRecommendationList.filter(function (item) {
    return item.gender === gender;
  });

  for (let index = 0; index < matchingList.length; index++) {
    const item = matchingList[index];
    const isHeightMatch = heightCm >= item.minHeight && heightCm <= item.maxHeight;
    const isWeightMatch = weightKg >= item.minWeight && weightKg <= item.maxWeight;

    if (isHeightMatch && isWeightMatch) {
      return item.size;
    }
  }

  for (let index = 0; index < matchingList.length; index++) {
    const item = matchingList[index];
    if (weightKg >= item.minWeight && weightKg <= item.maxWeight) {
      return item.size;
    }
  }

  if (gender === 'male') {
    if (weightKg > 100 || heightCm > 190) {
      return '3XL';
    }
    return 'M';
  } else {
    if (weightKg > 75 || heightCm > 175) {
      return '2XL';
    }
    return 'M';
  }
}

