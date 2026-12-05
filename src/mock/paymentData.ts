export interface OrderProduct {
  name: string;
  material: string;
  colorName: string;
  quantity: number;
  unitPrice: number;
  image: string;
  specs: string[];
}

export interface BankAccountInfo {
  bankName: string;
  branchName: string;
  accountName: string;
  accountNumber: string;
  transferAmount: number;
  transferContent: string;
}

export interface PaymentOrder {
  orderCode: string;
  statusText: string;
  contractCode: string;
  totalAmount: number;
  paidAmount: number;
  remainingAmount: number;
  depositPercent: number;
  depositAmount: number;
  vatPercent: number;
  product: OrderProduct;
  bankAccount: BankAccountInfo;
}

export const mockPaymentOrder: PaymentOrder = {
  orderCode: 'ORD-2026-002',
  statusText: 'CHỜ THANH TOÁN CỌC',
  contractCode: 'HỢP ĐỒNG B2B #HD-2026-002',
  totalAmount: 16000000,
  paidAmount: 0,
  remainingAmount: 16000000,
  depositPercent: 37.5,
  depositAmount: 6000000,
  vatPercent: 8,
  product: {
    name: 'Áo Sơ Mi Đồng Phục S02',
    material: 'Bamboo Silk chống nhăn cao cấp',
    colorName: 'Trắng Tinh Khiết',
    quantity: 80,
    unitPrice: 200000,
    image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=400&auto=format&fit=crop&q=80',
    specs: [
      'Thêu vi tính Barudan logo chìm măng sét tay & ngực trái',
      'Quy cách KCS 4 lớp theo tiêu chuẩn công sở hạng A',
    ],
  },
  bankAccount: {
    bankName: 'Ngân hàng TMCP Quân Đội (MB Bank)',
    branchName: 'Chi nhánh Sở Giao Dịch Hà Nội',
    accountName: 'CONG TY CO PHAN MAY MAC UNIFORM STUDIO VIET NAM',
    accountNumber: '9820 6868 9999',
    transferAmount: 6000000,
    transferContent: 'ORD-2026-002 COC',
  },
};

