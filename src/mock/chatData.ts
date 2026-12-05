export interface ChatMessageItem {
  id: string;
  roomId: string;
  senderRole: 'customer' | 'admin';
  senderName: string;
  senderEmail: string;
  content: string;
  createdAt: string;
}

export interface ChatRoomSummary {
  roomId: string;
  customerName: string;
  customerEmail: string;
  messageCount: number;
  lastMessageText: string;
  lastMessageTime: string;
}

export interface LocalRoomStore {
  [roomId: string]: {
    roomId: string;
    customerName: string;
    customerEmail: string;
    messages: ChatMessageItem[];
  };
}

export const chatQuickSuggestions: string[] = [
  'Tôi muốn hỏi báo giá may 50 áo polo đồng phục',
  'Xưởng có hỗ trợ gửi mẫu vải thực tế không?',
  'Kiểm tra giúp tôi tiến độ sản xuất đơn hàng',
  'Tư vấn chọn size và bảng màu vải công sở',
];

export function createDefaultChatRooms(): LocalRoomStore {
  const defaultRoomId = 'demo@verde.vn';
  const now = new Date();
  return {
    [defaultRoomId]: {
      roomId: defaultRoomId,
      customerName: 'Nguyễn Minh Quân',
      customerEmail: defaultRoomId,
      messages: [
        {
          id: 'local-seed-1',
          roomId: defaultRoomId,
          senderRole: 'admin',
          senderName: 'Quản trị viên VERDE',
          senderEmail: 'admin@verde.vn',
          content: 'Xin chào anh Quân! Xưởng may đồng phục VERDE có thể hỗ trợ anh tư vấn mẫu áo hoặc báo giá nào hôm nay ạ?',
          createdAt: new Date(now.getTime() - 10 * 60 * 1000).toISOString(),
        },
      ],
    },
  };
}
