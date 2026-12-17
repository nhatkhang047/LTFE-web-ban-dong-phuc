import { useEffect, useId, useRef, useState } from 'react';
import ChatPanel from './ChatPanel';
import '../Chatbot.scss';

export default function ChatbotWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const panelId = useId();
    const launcherRef = useRef<HTMLButtonElement>(null);
    const inputRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        if (isOpen) {
            inputRef.current?.focus();
        }
    }, [isOpen]);

    function handleOpen() {
        setIsOpen(true);
    }

    function handleClose() {
        setIsOpen(false);
        launcherRef.current?.focus();
    }

    return (
        <div className="chatbot-widget">
            <ChatPanel
                isOpen={isOpen}
                panelId={panelId}
                inputRef={inputRef}
                onClose={handleClose}
            />
            <button
                ref={launcherRef}
                className="chatbot-launcher"
                type="button"
                aria-label={isOpen ? 'Đóng cửa sổ chat' : 'Mở cửa sổ chat hỗ trợ'}
                aria-expanded={isOpen}
                aria-controls={panelId}
                aria-haspopup="dialog"
                onClick={isOpen ? handleClose : handleOpen}
            >
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M7 18H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-7l-5 3v-3Z" />
                    <path d="M8 9h8M8 13h5" />
                </svg>
                <span>{isOpen ? 'Thu gọn' : 'Chat cùng VERDE'}</span>
            </button>
        </div>
    );
}
