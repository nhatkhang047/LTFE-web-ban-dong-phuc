import type { CatalogProduct } from '@/types/catalog';

export type ChatIntent =
    | 'greeting'
    | 'help'
    | 'product_search'
    | 'product_details'
    | 'size_advice'
    | 'ordering'
    | 'shipping'
    | 'returns'
    | 'warranty'
    | 'contact'
    | 'fallback';

export type ChatProductCard = Pick<
    CatalogProduct,
    'id' | 'name' | 'image' | 'price' | 'priceValue'
>;

export type ChatAction = {
    id: string;
    type: 'navigate';
    label: string;
    to: string;
};

export type ChatResponse = {
    intent: ChatIntent;
    content: string;
    products: ChatProductCard[];
    actions: ChatAction[];
};

export type ChatUserMessage = {
    id: string;
    role: 'user';
    content: string;
    createdAt: string;
};

export type ChatAssistantMessage = ChatResponse & {
    id: string;
    role: 'assistant';
    createdAt: string;
};

export type ChatMessage = ChatUserMessage | ChatAssistantMessage;

export type ChatRole = ChatMessage['role'];

export type ChatStatus = 'idle' | 'responding' | 'error';

export type ChatbotConfig = {
    botName: string;
    welcomeMessage: string;
    maxMessageLength: number;
    maxHistoryMessages: number;
    maxProductSuggestions: number;
    sessionStorageKey: string;
    sessionStorageVersion: number;
};
