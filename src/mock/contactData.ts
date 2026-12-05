export interface ContactChannel {
  id: string;
  title: string;
  subtitle: string;
  value: string;
  actionLink: string;
  actionText: string;
  iconClass: string;
  badgeText: string;
}

export interface ShowroomLocation {
  id: string;
  city: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  openingHours: string;
  mapEmbedUrl: string;
}

export interface ContactFaqItem {
  id: number;
  question: string;
  answer: string;
}

export interface ContactTopicItem {
  id: string;
  label: string;
}

export const contactChannelList: ContactChannel[] = [
  {
    id: 'phone',
    title: 'Hotline Doanh Nghiệp',
    subtitle: 'Tư vấn đặt may & Báo giá B2B 24/7',
    value: '1800 6868 (Phím 1)',
    actionLink: 'tel:18006868',
    actionText: 'Gọi ngay',
    iconClass: 'fa-solid fa-phone-volume',
    badgeText: 'Miễn phí cước gọi',
  },
  {
    id: 'zalo',
    title: 'Zalo Doanh Nghiệp',
    subtitle: 'Gửi file thiết kế & Duyệt mẫu vải',
    value: '0988 123 456 (Zalo OA)',
    actionLink: 'https://zalo.me',
    actionText: 'Nhắn Zalo',
    iconClass: 'fa-regular fa-comment-dots',
    badgeText: 'Phản hồi trong 5 phút',
  },
  {
    id: 'email',
    title: 'Email Tiếp Nhận Hồ Sơ',
    subtitle: 'Gửi yêu cầu thầu & Hợp đồng may',
    value: 'b2b@verdeuniform.vn',
    actionLink: 'mailto:b2b@verdeuniform.vn',
    actionText: 'Gửi email',
    iconClass: 'fa-regular fa-envelope',
    badgeText: 'Tiếp nhận 24/7',
  },
  {
    id: 'factory',
    title: 'Xưởng May & In Thêu',
    subtitle: 'Tham quan trực tiếp chuyền sản xuất',
    value: 'KCN Nam Từ Liêm, Hà Nội',
    actionLink: '#showroom-map',
    actionText: 'Xem bản đồ',
    iconClass: 'fa-solid fa-industry',
    badgeText: 'Quy mô 3.000m²',
  },
];

export const showroomLocationList: ShowroomLocation[] = [
  {
    id: 'hanoi',
    city: 'Hà Nội',
    name: 'Trụ sở chính & Showroom Hà Nội',
    address: 'Số 88 Phố Vọng, Phường Phương Mai, Quận Đống Đa, TP. Hà Nội',
    phone: '024 3868 9999',
    email: 'hanoi@verdeuniform.vn',
    openingHours: 'Thứ 2 – Thứ 7: 08:00 – 18:00',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.8!2d105.84!3d20.99!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjDCsDU5JzI0LjAiTiAxMDXCsDUwJzI0LjAiRQ!5e0!3m2!1svi!2s!4v1600000000000',
  },
  {
    id: 'hcm',
    city: 'TP. Hồ Chí Minh',
    name: 'Chi nhánh & Showroom Miền Nam',
    address: 'Số 120 Đường Nguyễn Văn Trỗi, Phường 8, Quận Phú Nhuận, TP. Hồ Chí Minh',
    phone: '028 3999 8888',
    email: 'hcm@verdeuniform.vn',
    openingHours: 'Thứ 2 – Thứ 7: 08:00 – 18:00',
    mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.2!2d106.67!3d10.79!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTDCsDQ3JzI0LjAiTiAxMDbCsDQwJzEyLjAiRQ!5e0!3m2!1svi!2s!4v1600000000000',
  },
];

export const contactFaqList: ContactFaqItem[] = [
  {
    id: 1,
    question: 'Số lượng đặt may đồng phục tối thiểu tại xưởng là bao nhiêu?',
    answer: 'VERDE nhận sản xuất đồng phục doanh nghiệp với số lượng tối thiểu từ 20 áo trở lên. Với các đơn hàng từ 50 áo, khách hàng được miễn phí thiết kế mẫu 3D và may mẫu áo thực tế.',
  },
  {
    id: 2,
    question: 'Thời gian may mẫu và hoàn thiện đơn hàng mất bao lâu?',
    answer: 'Thời gian lên mẫu áo thực tế từ 2 – 3 ngày làm việc. Sau khi khách hàng duyệt mẫu áo và ký hợp đồng, thời gian sản xuất hoàn thiện giao hàng từ 7 – 12 ngày tùy theo số lượng và quy cách in thêu.',
  },
  {
    id: 3,
    question: 'VERDE có gửi mẫu vải và mẫu áo thử tận nơi không?',
    answer: 'Có. Chúng tôi hỗ trợ mang hoặc gửi bưu điện bộ mẫu vải thực tế (swatch book) và áo mẫu đủ các size S, M, L, XL đến tận văn phòng công ty hoàn toàn miễn phí trên toàn quốc.',
  },
  {
    id: 4,
    question: 'Chính sách bảo hành và xử lý khi đồng phục bị lỗi như thế nào?',
    answer: 'Mọi sản phẩm đồng phục may đo tại VERDE đều được bảo hành 12 tháng đối với đường kim mũi chỉ và hình thêu Barudan. Nếu sản phẩm bị sai màu sắc, sai thông số hoặc lỗi kỹ thuật do xưởng, chúng tôi cam kết sửa chữa hoặc may lại mới 100% miễn phí trong 5 ngày.',
  },
];

export const contactTopicList: ContactTopicItem[] = [
  { id: 'b2b-uniform', label: 'Đặt may đồng phục doanh nghiệp' },
  { id: 'event-tshirt', label: 'Đặt may áo thun sự kiện / teambuilding' },
  { id: 'sample-kit', label: 'Yêu cầu gửi tập mẫu vải tận nơi' },
  { id: 'quote-tender', label: 'Nhận báo giá dự án / hồ sơ thầu' },
  { id: 'feedback-support', label: 'Phản ánh chất lượng / hỗ trợ bảo hành' },
];

