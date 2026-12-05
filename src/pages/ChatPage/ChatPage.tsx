import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { useAuth } from '@/features/auth/AuthContext';
import {
  chatQuickSuggestions,
  createDefaultChatRooms,
  type ChatMessageItem,
  type ChatRoomSummary,
  type LocalRoomStore,
} from '@/mock/chatData';
import { PATHS } from '@/router/paths';
import './ChatPage.scss';

const WS_CHAT_URL = 'ws://localhost:3003';
const LOCAL_CHAT_KEY = 'verde_realtime_chat_rooms';

interface ChatPageProps {
  mode: 'customer' | 'admin';
}

function readLocalStore(): LocalRoomStore {
  try {
    const raw = window.localStorage.getItem(LOCAL_CHAT_KEY);
    if (!raw) {
      const seeded = createDefaultChatRooms();
      window.localStorage.setItem(LOCAL_CHAT_KEY, JSON.stringify(seeded));
      return seeded;
    }
    return JSON.parse(raw) as LocalRoomStore;
  } catch {
    return createDefaultChatRooms();
  }
}

function writeLocalStore(store: LocalRoomStore) {
  try {
    window.localStorage.setItem(LOCAL_CHAT_KEY, JSON.stringify(store));
  } catch {
    return;
  }
}

function buildSummariesFromLocalStore(store: LocalRoomStore): ChatRoomSummary[] {
  const keys = Object.keys(store);
  const summaries: ChatRoomSummary[] = [];
  for (let index = 0; index < keys.length; index++) {
    const room = store[keys[index]];
    const lastMessage = room.messages.length > 0
      ? room.messages[room.messages.length - 1]
      : null;
    summaries.push({
      roomId: room.roomId,
      customerName: room.customerName,
      customerEmail: room.customerEmail,
      messageCount: room.messages.length,
      lastMessageText: lastMessage ? lastMessage.content : '',
      lastMessageTime: lastMessage ? lastMessage.createdAt : '',
    });
  }
  summaries.sort(function (first, second) {
    return Date.parse(second.lastMessageTime || '0') - Date.parse(first.lastMessageTime || '0');
  });
  return summaries;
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

export default function ChatPage(props: ChatPageProps) {
  const mode = props.mode;
  const { currentUser, isAdmin } = useAuth();

  const userEmail = currentUser && currentUser.email
    ? currentUser.email.toLowerCase()
    : 'demo@verde.vn';
  const userName = currentUser && currentUser.fullName
    ? currentUser.fullName
    : (mode === 'admin' ? 'Quản trị viên VERDE' : 'Khách hàng VERDE');

  const [connectionStatus, setConnectionStatus] = useState<'connecting' | 'connected' | 'fallback'>('connecting');
  const [rooms, setRooms] = useState<ChatRoomSummary[]>([]);
  const [activeRoomId, setActiveRoomId] = useState<string>(mode === 'admin' ? 'demo@verde.vn' : userEmail);
  const [messages, setMessages] = useState<ChatMessageItem[]>([]);
  const [draftText, setDraftText] = useState('');
  const [reconnectTick, setReconnectTick] = useState(0);

  const socketRef = useRef<WebSocket | null>(null);
  const activeRoomRef = useRef<string>(activeRoomId);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(
    function () {
      activeRoomRef.current = activeRoomId;
    },
    [activeRoomId]
  );

  useEffect(
    function () {
      document.title = mode === 'admin'
        ? 'Quản trị Chat Khách Hàng | VERDE'
        : 'Chat Hỗ Trợ Trực Tuyến | VERDE';
    },
    [mode]
  );

  function loadFallbackState(targetRoomId: string) {
    const store = readLocalStore();
    if (mode === 'customer' && !store[userEmail]) {
      store[userEmail] = {
        roomId: userEmail,
        customerName: userName,
        customerEmail: userEmail,
        messages: [
          {
            id: 'local-welcome-' + Date.now(),
            roomId: userEmail,
            senderRole: 'admin',
            senderName: 'Quản trị viên VERDE',
            senderEmail: 'admin@verde.vn',
            content: 'Xin chào ' + userName + '! Chuyên viên tư vấn VERDE đã sẵn sàng hỗ trợ bạn.',
            createdAt: new Date().toISOString(),
          },
        ],
      };
      writeLocalStore(store);
    }

    const summaryList = buildSummariesFromLocalStore(store);
    setRooms(summaryList);

    const chosenRoomId = store[targetRoomId]
      ? targetRoomId
      : (summaryList[0] ? summaryList[0].roomId : userEmail);
    setActiveRoomId(chosenRoomId);
    setMessages(store[chosenRoomId] ? store[chosenRoomId].messages : []);
  }

  useEffect(
    function () {
      setConnectionStatus('connecting');
      const initialRoom = mode === 'admin' ? activeRoomRef.current : userEmail;
      let isUnmounted = false;
      let socket: WebSocket | null = null;

      try {
        socket = new WebSocket(WS_CHAT_URL);
        socketRef.current = socket;
      } catch {
        setConnectionStatus('fallback');
        loadFallbackState(initialRoom);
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
            role: mode,
            userEmail: userEmail,
            userName: userName,
            roomId: initialRoom,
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

        if (payload.type === 'room_list' && Array.isArray(payload.rooms)) {
          setRooms(payload.rooms);
        }

        if (payload.type === 'history') {
          if (typeof payload.roomId === 'string') {
            setActiveRoomId(payload.roomId);
          }
          if (Array.isArray(payload.messages)) {
            setMessages(payload.messages);
          }
        }

        if (payload.type === 'new_message' && payload.message) {
          const incomingMessage = payload.message as ChatMessageItem;
          if (incomingMessage.roomId === activeRoomRef.current) {
            setMessages(function (previousList) {
              const alreadyExists = previousList.some(function (item) {
                return item.id === incomingMessage.id;
              });
              if (alreadyExists) {
                return previousList;
              }
              return [...previousList, incomingMessage];
            });
          }
        }
      };

      socket.onerror = function () {
        if (isUnmounted) {
          return;
        }
        setConnectionStatus('fallback');
        loadFallbackState(initialRoom);
      };

      socket.onclose = function () {
        if (isUnmounted) {
          return;
        }
        setConnectionStatus('fallback');
        loadFallbackState(activeRoomRef.current);
      };

      return function () {
        isUnmounted = true;
        if (socket && (socket.readyState === WebSocket.OPEN || socket.readyState === WebSocket.CONNECTING)) {
          socket.close();
        }
        socketRef.current = null;
      };
    },
    [mode, userEmail, userName, reconnectTick]
  );

  useEffect(
    function () {
      if (connectionStatus !== 'fallback') {
        return;
      }

      function handleStorageSync(event: StorageEvent) {
        if (event.key === LOCAL_CHAT_KEY) {
          loadFallbackState(activeRoomRef.current);
        }
      }

      window.addEventListener('storage', handleStorageSync);
      return function () {
        window.removeEventListener('storage', handleStorageSync);
      };
    },
    [connectionStatus]
  );

  useEffect(
    function () {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    },
    [messages]
  );

  function handleSelectRoom(roomId: string) {
    setActiveRoomId(roomId);

    if (connectionStatus === 'connected' && socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      socketRef.current.send(
        JSON.stringify({
          type: 'select_room',
          roomId: roomId,
        })
      );
      return;
    }

    const store = readLocalStore();
    setMessages(store[roomId] ? store[roomId].messages : []);
  }

  function sendChatContent(textToSend: string) {
    const cleanText = textToSend.trim();
    if (!cleanText) {
      return;
    }

    const targetRoomId = mode === 'admin' ? activeRoomId : userEmail;

    if (connectionStatus === 'connected' && socketRef.current && socketRef.current.readyState === WebSocket.OPEN) {
      socketRef.current.send(
        JSON.stringify({
          type: 'send_message',
          roomId: targetRoomId,
          senderRole: mode,
          senderName: userName,
          senderEmail: userEmail,
          content: cleanText,
        })
      );
      setDraftText('');
      return;
    }

    const store = readLocalStore();
    if (!store[targetRoomId]) {
      store[targetRoomId] = {
        roomId: targetRoomId,
        customerName: mode === 'customer' ? userName : targetRoomId,
        customerEmail: targetRoomId,
        messages: [],
      };
    }

    const localMessage: ChatMessageItem = {
      id: 'local-msg-' + Date.now(),
      roomId: targetRoomId,
      senderRole: mode,
      senderName: userName,
      senderEmail: userEmail,
      content: cleanText,
      createdAt: new Date().toISOString(),
    };

    store[targetRoomId].messages.push(localMessage);
    writeLocalStore(store);
    setMessages([...store[targetRoomId].messages]);
    setRooms(buildSummariesFromLocalStore(store));
    setDraftText('');
  }

  function handleSubmitMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    sendChatContent(draftText);
  }

  const activeRoomSummary = rooms.find(function (item) {
    return item.roomId === activeRoomId;
  });

  return (
    <div className="chat-page">
      <Header />

      <main className="chat-page-container">
        <div className="chat-top-bar">
          <div>
            <nav className="chat-breadcrumbs">
              <Link to={PATHS.HOME}>Trang chủ</Link>
              <span>&gt;</span>
              <Link to={PATHS.CONTACT}>Liên hệ</Link>
              <span>&gt;</span>
              <span>{mode === 'admin' ? 'Quản trị Chat' : 'Chat hỗ trợ'}</span>
            </nav>
            <h1 className="chat-page-title">
              <i className={mode === 'admin' ? 'fa-solid fa-headset' : 'fa-solid fa-comments'}></i>
              <span>
                {mode === 'admin'
                  ? 'Trung tâm Chat Quản trị VERDE'
                  : 'Chat trực tiếp cùng Tư vấn viên VERDE'}
              </span>
            </h1>
          </div>

          <div className="chat-top-controls">
            {connectionStatus === 'fallback' ? (
              <button
                type="button"
                className="chat-switch-btn"
                onClick={function () {
                  setReconnectTick(function (previous) {
                    return previous + 1;
                  });
                }}
              >
                <i className="fa-solid fa-rotate"></i>
                <span>Kết nối lại WS</span>
              </button>
            ) : null}

            {isAdmin && mode === 'customer' ? (
              <Link to={PATHS.ADMIN_CHAT} className="chat-switch-btn chat-switch-btn--primary">
                <i className="fa-solid fa-user-shield"></i>
                <span>Sang trang Quản trị</span>
              </Link>
            ) : null}

            {mode === 'admin' ? (
              <Link to={PATHS.CHAT} className="chat-switch-btn">
                <i className="fa-solid fa-user"></i>
                <span>Chế độ Khách hàng</span>
              </Link>
            ) : null}
          </div>
        </div>

        <div className={mode === 'admin' ? 'chat-workspace chat-workspace--admin' : 'chat-workspace'}>
          {mode === 'admin' ? (
            <aside className="chat-rooms-sidebar">
              <div className="chat-rooms-header">
                <h2>
                  <i className="fa-solid fa-inbox"></i>
                  <span>Hội thoại khách hàng ({rooms.length})</span>
                </h2>
              </div>

              <div className="chat-rooms-list">
                {rooms.map(function (room) {
                  const isActive = room.roomId === activeRoomId;
                  return (
                    <button
                      key={room.roomId}
                      type="button"
                      className={isActive ? 'chat-room-item chat-room-item--active' : 'chat-room-item'}
                      onClick={function () {
                        handleSelectRoom(room.roomId);
                      }}
                    >
                      <div className="chat-room-avatar">
                        <i className="fa-solid fa-user"></i>
                      </div>
                      <div className="chat-room-info">
                        <div className="chat-room-row">
                          <strong>{room.customerName}</strong>
                          <span className="chat-room-time">
                            {formatMessageTime(room.lastMessageTime)}
                          </span>
                        </div>
                        <span className="chat-room-email">{room.customerEmail}</span>
                        <p className="chat-room-preview">
                          {room.lastMessageText || 'Chưa có tin nhắn'}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </aside>
          ) : null}

          <section className="chat-conversation-panel">
            <header className="chat-panel-header">
              <div className="chat-peer-info">
                <div className="chat-peer-avatar">
                  <i className={mode === 'admin' ? 'fa-solid fa-user' : 'fa-solid fa-headset'}></i>
                </div>
                <div>
                  <h2>
                    {mode === 'admin'
                      ? (activeRoomSummary ? activeRoomSummary.customerName : activeRoomId)
                      : 'Tư vấn viên Xưởng may VERDE'}
                  </h2>
                  <p>
                    {mode === 'admin'
                      ? 'Phòng hội thoại: ' + activeRoomId
                      : 'Tài khoản của bạn: ' + userName + ' (' + userEmail + ')'}
                  </p>
                </div>
              </div>

              <span className="chat-role-tag">
                <i className={mode === 'admin' ? 'fa-solid fa-shield-halved' : 'fa-solid fa-user-check'}></i>
                <span>{mode === 'admin' ? 'Quản trị viên' : 'Khách hàng'}</span>
              </span>
            </header>

            <div className="chat-messages-area">
              {messages.length === 0 ? (
                <div className="chat-empty-state">
                  <i className="fa-regular fa-comments"></i>
                  <p>Chưa có tin nhắn nào. Hãy bắt đầu cuộc trò chuyện ngay!</p>
                </div>
              ) : (
                messages.map(function (message) {
                  const isOwnMessage = message.senderRole === mode;
                  return (
                    <div
                      key={message.id}
                      className={isOwnMessage ? 'chat-bubble-row chat-bubble-row--own' : 'chat-bubble-row'}
                    >
                      <div className="chat-bubble-card">
                        <div className="chat-bubble-meta">
                          <strong>{message.senderName}</strong>
                          <span>{formatMessageTime(message.createdAt)}</span>
                        </div>
                        <p className="chat-bubble-text">{message.content}</p>
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            {mode === 'customer' ? (
              <div className="chat-quick-replies">
                {chatQuickSuggestions.map(function (suggestion, index) {
                  return (
                    <button
                      key={index}
                      type="button"
                      className="quick-reply-chip"
                      onClick={function () {
                        sendChatContent(suggestion);
                      }}
                    >
                      {suggestion}
                    </button>
                  );
                })}
              </div>
            ) : null}

            <form className="chat-input-form" onSubmit={handleSubmitMessage}>
              <input
                type="text"
                className="chat-text-input"
                placeholder={
                  mode === 'admin'
                    ? 'Nhập nội dung phản hồi khách hàng...'
                    : 'Nhập tin nhắn gửi đến tư vấn viên VERDE...'
                }
                value={draftText}
                onChange={function (event) {
                  setDraftText(event.target.value);
                }}
              />
              <button type="submit" className="chat-send-btn" disabled={!draftText.trim()}>
                <i className="fa-solid fa-paper-plane"></i>
                <span>Gửi</span>
              </button>
            </form>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
