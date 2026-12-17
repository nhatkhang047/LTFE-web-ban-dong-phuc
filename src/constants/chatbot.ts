import type { ChatbotConfig } from '@/types/chatbot';

export const chatbotConfig: Readonly<ChatbotConfig> = {
    botName: 'VERDE hỗ trợ',
    welcomeMessage: 'Xin chào! Tôi có thể giúp bạn tìm đồng phục, tham khảo kích cỡ và xem chính sách cửa hàng. Bạn cần hỗ trợ điều gì?',
    maxMessageLength: 500,
    maxHistoryMessages: 50,
    maxProductSuggestions: 3,
    sessionStorageKey: 'verde-chatbot-session',
    sessionStorageVersion: 1,
};
