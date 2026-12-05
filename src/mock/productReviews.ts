export interface ProductReviewItem {
  id: string;
  name: string;
  rating: number;
  date: string;
  comment: string;
}

export const defaultProductReviews: ProductReviewItem[] = [
  {
    id: 'seed-1',
    name: 'Nguyễn Minh Anh',
    rating: 5,
    date: '10/11/2026',
    comment: 'Sản phẩm rất đẹp, chất vải mềm và mặc rất thoải mái. Mình rất hài lòng với chất lượng.',
  },
  {
    id: 'seed-2',
    name: 'Trần Hoàng Nam',
    rating: 4,
    date: '08/11/2026',
    comment: 'Form áo đẹp, đường may chắc chắn. Sản phẩm phù hợp để làm đồng phục công ty.',
  },
  {
    id: 'seed-3',
    name: 'Lê Thảo Vy',
    rating: 5,
    date: '05/11/2026',
    comment: 'Màu sắc giống hình, mặc thoáng mát cả ngày. Sẽ tiếp tục ủng hộ VERDE.',
  },
];
