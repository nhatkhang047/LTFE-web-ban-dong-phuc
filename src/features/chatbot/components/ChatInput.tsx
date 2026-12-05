import { useId, useState, type KeyboardEvent, type RefObject } from 'react';
import { chatbotConfig } from '../chatbotConfig';

type ChatInputProps = {
    inputRef: RefObject<HTMLTextAreaElement>;
    onSendMessage: (content: string) => void;
    disabled?: boolean;
};

export default function ChatInput(props: ChatInputProps) {
    const [draft, setDraft] = useState('');
    const inputId = useId();
    const noticeId = inputId + '-notice';

    function handleSend() {
        const cleanText = draft.trim();
        if (!cleanText || props.disabled) {
            return;
        }
        props.onSendMessage(cleanText);
        setDraft('');
    }

    function handleKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
        if (event.key === 'Enter' && !event.shiftKey && !event.nativeEvent.isComposing) {
            event.preventDefault();
            handleSend();
        }
    }

    return (
        <div className="chatbot-composer">
            <label className="chatbot-visually-hidden" htmlFor={inputId}>Tin nhắn của bạn</label>
            <div className="chatbot-composer__field">
                <textarea
                    ref={props.inputRef}
                    id={inputId}
                    rows={2}
                    maxLength={chatbotConfig.maxMessageLength}
                    placeholder="Nhập tin nhắn gửi tư vấn viên VERDE..."
                    value={draft}
                    disabled={props.disabled}
                    onKeyDown={handleKeyDown}
                    onChange={function (event) {
                        setDraft(event.target.value.slice(0, chatbotConfig.maxMessageLength));
                    }}
                    aria-describedby={noticeId}
                />
                <button
                    className="chatbot-send"
                    type="button"
                    aria-label="Gửi tin nhắn"
                    disabled={!draft.trim() || props.disabled}
                    aria-describedby={noticeId}
                    onClick={handleSend}
                >
                    <i className="fa-solid fa-paper-plane"></i>
                </button>
            </div>
            <div className="chatbot-composer__meta">
                <p id={noticeId}></p>
                <span>{draft.length}/{chatbotConfig.maxMessageLength}</span>
            </div>
        </div>
    );
}
