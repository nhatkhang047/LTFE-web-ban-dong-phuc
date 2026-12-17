import type { ChatRole } from '@/types/chatbot';

type ChatMessageProps = {
    role: ChatRole;
    content: string;
};

export default function ChatMessage({ role, content }: ChatMessageProps) {
    return (
        <div className={`chatbot-message chatbot-message--${role}`}>
            <span className="chatbot-message__author">{role === 'assistant' ? 'VERDE' : 'Bạn'}</span>
            <p className="chatbot-message__bubble">{content}</p>
        </div>
    );
}
