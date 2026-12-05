import { useEffect, useRef, useState, type KeyboardEvent, type RefObject } from 'react';
import { Link } from 'react-router-dom';
import { chatbotConfig } from '../chatbotConfig';
import { useAuth } from '@/features/auth/AuthContext';
import { PATHS } from '@/router/paths';
import ChatInput from './ChatInput';
import ChatMessage from './ChatMessage';

const WS_CHAT_URL = 'ws://localhost:3003';
const LOCAL_CHAT_KEY = 'verde_realtime_chat_rooms';
const GUEST_ID_KEY = 'verde_guest_chat_id';

interface RealtimeMessage {
    id: string;
    roomId: string;
    senderRole: 'customer' | 'admin';
    senderName: string;
    senderEmail: string;
    content: string;
    createdAt: string;
}

interface LocalRoomStore {
    [roomId: string]: {
        roomId: string;
        customerName: string;
        customerEmail: string;
        messages: RealtimeMessage[];
    };
}

type ChatPanelProps = {
    isOpen: boolean;
    panelId: string;
    inputRef: RefObject<HTMLTextAreaElement>;
    onClose: () => void;
};

function getOrCreateGuestEmail() {
    try {
        const existing = window.sessionStorage.getItem(GUEST_ID_KEY);
        if (existing) {
            return existing;
        }
        const generated = 'khach-' + Math.floor(1000 + Math.random() * 9000) + '@verde.guest';
        window.sessionStorage.setItem(GUEST_ID_KEY, generated);
        return generated;
    } catch {
        return 'khach@verde.guest';
    }
}

function readLocalStore(): LocalRoomStore {
    try {
        const raw = window.localStorage.getItem(LOCAL_CHAT_KEY);
        if (!raw) {
            return {};
        }
        return JSON.parse(raw) as LocalRoomStore;
    } catch {
        return {};
    }
}

function writeLocalStore(store: LocalRoomStore) {
    try {
        window.localStorage.setItem(LOCAL_CHAT_KEY, JSON.stringify(store));
    } catch {
        return;
    }
}

function formatMessageTime(isoDate: string) {
    if (!isoDate) {
        return '';
    }
    try {
        return new Intl.DateTimeFormat('vi-VN', {
            hour: '2-digit',
            minute: '2-digit',
        }).format(new Date(isoDate));
    } catch {
        return '';
    }
}

export default function ChatPanel(props: ChatPanelProps) {
    const titleId = props.panelId + '-title';
    const { currentUser, isAdmin } = useAuth();

    const [guestEmail] = useState<string>(getOrCreateGuestEmail);
    const roomEmail = currentUser && currentUser.email
        ? currentUser.email.toLowerCase()
        : guestEmail;
    const customerName = currentUser && currentUser.fullName
        ? currentUser.fullName
        : 'Khách vãng lai';

    const [connectionStatus, setConnectionStatus] = useState<'connecting' | 'connected' | 'fallback'>('connecting');
    const [messages, setMessages] = useState<RealtimeMessage[]>([]);

    const socketRef = useRef<WebSocket | null>(null);
    const messagesEndRef = useRef<HTMLDivElement | null>(null);

    function loadLocalMessages() {
        const store = readLocalStore();
        if (store[roomEmail] && Array.isArray(store[roomEmail].messages)) {
            setMessages(store[roomEmail].messages);
        } else {
            setMessages([]);
        }
    }

    useEffect(
        function () {
            if (!props.isOpen) {
                return;
            }

            let isUnmounted = false;
            let socket: WebSocket | null = null;
            setConnectionStatus('connecting');

            try {
                socket = new WebSocket(WS_CHAT_URL);
                socketRef.current = socket;
            } catch {
                setConnectionStatus('fallback');
                loadLocalMessages();
                return;
            }

            socket.onopen = function () {
                if (isUnmounted || !socket) {
                    return;
                }
                setConnectionStatus('connected');
                socket.send(
                    JSON.stringify({
                        type: 'join',
                        role: 'customer',
                        userEmail: roomEmail,
                        userName: customerName,
                        roomId: roomEmail,
                    })
                );
            };

            socket.onmessage = function (event) {
                if (isUnmounted) {
                    return;
                }
                let payload;
                try {
                    payload = JSON.parse(event.data);
                } catch {
                    return;
                }

                if (payload.type === 'history' && Array.isArray(payload.messages)) {
                    setMessages(payload.messages);
                }

                if (payload.type === 'new_message' && payload.message) {
                    const incoming = payload.message as RealtimeMessage;
                    if (incoming.roomId === roomEmail) {
                        setMessages(function (previousList) {
                            const exists = previousList.some(function (item) {
                                return item.id === incoming.id;
                            });
                            if (exists) {
                                return previousList;
                            }
                            return [...previousList, incoming];
                        });
                    }
                }
            };

            socket.onerror = function () {
                if (isUnmounted) {
                    return;
                }
                setConnectionStatus('fallback');
                loadLocalMessages();
            };

            socket.onclose = function () {
                if (isUnmounted) {
                    return;
                }
                setConnectionStatus('fallback');
                loadLocalMessages();
            };

            return function () {
                isUnmounted = true;
                if (socket && (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING)) {
                    socket.close();
                }
                socketRef.current = null;
            };
        },
        [props.isOpen, roomEmail, customerName]
    );

    useEffect(
        function () {
            if (!props.isOpen || connectionStatus !== 'fallback') {
                return;
            }

            function handleStorageSync(event: StorageEvent) {
                if (event.key === LOCAL_CHAT_KEY) {
                    loadLocalMessages();
                }
            }

            window.addEventListener('storage', handleStorageSync);
            return function () {
                window.removeEventListener('storage', handleStorageSync);
            };
        },
        [props.isOpen, connectionStatus, roomEmail]
    );

    useEffect(
        function () {
            if (props.isOpen) {
                messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
            }
        },
        [messages, props.isOpen]
    );

    function handleSendMessage(content: string) {
        if (
            connectionStatus === 'connected' &&
            socketRef.current &&
            socketRef.current.readyState === WebSocket.OPEN
        ) {
            socketRef.current.send(
                JSON.stringify({
                    type: 'send_message',
                    roomId: roomEmail,
                    senderRole: 'customer',
                    senderName: customerName,
                    senderEmail: roomEmail,
                    content: content,
                })
            );
            return;
        }

        const store = readLocalStore();
        if (!store[roomEmail]) {
            store[roomEmail] = {
                roomId: roomEmail,
                customerName: customerName,
                customerEmail: roomEmail,
                messages: [],
            };
        }

        const localMessage: RealtimeMessage = {
            id: 'local-widget-' + Date.now(),
            roomId: roomEmail,
            senderRole: 'customer',
            senderName: customerName,
            senderEmail: roomEmail,
            content: content,
            createdAt: new Date().toISOString(),
        };

        store[roomEmail].messages.push(localMessage);
        writeLocalStore(store);
        setMessages([...store[roomEmail].messages]);
    }

    function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
        if (event.key === 'Escape' && !event.nativeEvent.isComposing) {
            event.stopPropagation();
            props.onClose();
        }
    }

    return (
        <section
            id={props.panelId}
            className="chatbot-panel"
            role="dialog"
            aria-modal="false"
            aria-labelledby={titleId}
            hidden={!props.isOpen}
            onKeyDown={handleKeyDown}
        >
            <header className="chatbot-panel__header">
                <span className="chatbot-brand" aria-hidden="true">V.</span>
                <div className="chatbot-panel__identity">
                    <h2 id={titleId}>{chatbotConfig.botName}</h2>
                    <p>Hỗ trợ trực tuyến · {customerName}</p>
                </div>
                <Link
                    to={isAdmin ? PATHS.ADMIN_CHAT : PATHS.CHAT}
                    className="chatbot-close"
                    aria-label="Mở trang chat đầy đủ"
                    title={isAdmin ? 'Mở trang Chat Quản trị' : 'Mở trang Chat đầy đủ'}
                    onClick={props.onClose}
                >
                    <i className="fa-solid fa-up-right-from-square"></i>
                </Link>
                <button
                    className="chatbot-close"
                    type="button"
                    aria-label="Đóng cửa sổ chat"
                    onClick={props.onClose}
                >
                    <i className="fa-solid fa-xmark"></i>
                </button>
            </header>

            <div className="chatbot-messages" role="log" aria-label="Nội dung trò chuyện" tabIndex={0}>
                {messages.length === 0 ? (
                    <ChatMessage role="assistant" content={chatbotConfig.welcomeMessage} />
                ) : (
                    messages.map(function (item) {
                        const uiRole = item.senderRole === 'admin' ? 'assistant' : 'user';
                        return (
                            <ChatMessage
                                key={item.id}
                                role={uiRole}
                                content={item.content}
                                authorName={item.senderName}
                                timeText={formatMessageTime(item.createdAt)}
                            />
                        );
                    })
                )}
                <div ref={messagesEndRef} />
            </div>

            <ChatInput
                inputRef={props.inputRef}
                onSendMessage={handleSendMessage}
            />
        </section>
    );
}
