import type { KeyboardEvent, RefObject } from 'react';
import { chatbotConfig } from '@/constants/chatbot';
import ChatInput from './ChatInput';
import ChatMessage from './ChatMessage';

type ChatPanelProps = {
    isOpen: boolean;
    panelId: string;
    inputRef: RefObject<HTMLTextAreaElement>;
    onClose: () => void;
};

export default function ChatPanel({ isOpen, panelId, inputRef, onClose }: ChatPanelProps) {
    const titleId = `${panelId}-title`;

    function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
        if (event.key === 'Escape' && !event.nativeEvent.isComposing) {
            event.stopPropagation();
            onClose();
        }
    }

    return (
        <section
            id={panelId}
            className="chatbot-panel"
            role="dialog"
            aria-modal="false"
            aria-labelledby={titleId}
            hidden={!isOpen}
            onKeyDown={handleKeyDown}
        >
            <header className="chatbot-panel__header">
                <span className="chatbot-brand" aria-hidden="true">V.</span>
                <div className="chatbot-panel__identity">
                    <h2 id={titleId}>{chatbotConfig.botName}</h2>
                    <p>Đồng phục cho tập thể của bạn</p>
                </div>
                <button className="chatbot-close" type="button" aria-label="Đóng cửa sổ chat" onClick={onClose}>
                    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                        <path d="m6 6 12 12M18 6 6 18" />
                    </svg>
                </button>
            </header>

            <div className="chatbot-messages" role="log" aria-label="Nội dung trò chuyện" tabIndex={0}>
                <ChatMessage role="assistant" content={chatbotConfig.welcomeMessage} />
            </div>

            <ChatInput inputRef={inputRef} />
        </section>
    );
}
