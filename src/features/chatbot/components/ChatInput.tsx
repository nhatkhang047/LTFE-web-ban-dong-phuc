import { useId, useState, type RefObject } from 'react';
import { chatbotConfig } from '@/constants/chatbot';

type ChatInputProps = {
    inputRef: RefObject<HTMLTextAreaElement>;
};

export default function ChatInput({ inputRef }: ChatInputProps) {
    const [draft, setDraft] = useState('');
    const inputId = useId();
    const noticeId = `${inputId}-notice`;

    return (
        <div className="chatbot-composer">
            <label className="chatbot-visually-hidden" htmlFor={inputId}>Tin nhắn của bạn</label>
            <div className="chatbot-composer__field">
                <textarea
                    ref={inputRef}
                    id={inputId}
                    rows={2}
                    maxLength={chatbotConfig.maxMessageLength}
                    placeholder="Nhập tin nhắn của bạn..."
                    value={draft}
                    onChange={(event) => setDraft(event.target.value.slice(0, chatbotConfig.maxMessageLength))}
                    aria-describedby={noticeId}
                />
                <button className="chatbot-send" type="button" aria-label="Gửi tin nhắn" disabled aria-describedby={noticeId}>
                    Gửi
                </button>
            </div>
            <div className="chatbot-composer__meta">
                <p id={noticeId}>Gửi tin nhắn sẽ sớm được hỗ trợ.</p>
                <span>{draft.length}/{chatbotConfig.maxMessageLength}</span>
            </div>
        </div>
    );
}
