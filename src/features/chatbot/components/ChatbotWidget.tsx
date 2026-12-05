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
                <i className="fa-solid fa-comments" aria-hidden="true"></i>
                <span>{isOpen ? 'Thu gọn' : 'Chat cùng VERDE'}</span>
            </button>
        </div>
    );
}
