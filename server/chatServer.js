import { WebSocketServer } from 'ws';

const PORT = Number(process.env.CHAT_PORT || 3003);

const rooms = new Map();

function seedDefaultRooms() {
  const defaultRoomId = 'demo@verde.vn';
  const now = new Date();
  const earlier = new Date(now.getTime() - 10 * 60 * 1000).toISOString();
  const fiveMinutesAgo = new Date(now.getTime() - 5 * 60 * 1000).toISOString();

  rooms.set(defaultRoomId, {
    roomId: defaultRoomId,
    customerName: 'Nguyễn Minh Quân',
    customerEmail: defaultRoomId,
    messages: [
      {
        id: 'msg-seed-1',
        roomId: defaultRoomId,
        senderRole: 'admin',
        senderName: 'Quản trị viên VERDE',
        senderEmail: 'admin@verde.vn',
        content: 'Xin chào anh Quân! Xưởng may đồng phục VERDE có thể hỗ trợ anh tư vấn mẫu áo hoặc báo giá số lượng nào hôm nay ạ?',
        createdAt: earlier,
      },
      {
        id: 'msg-seed-2',
        roomId: defaultRoomId,
        senderRole: 'customer',
        senderName: 'Nguyễn Minh Quân',
        senderEmail: defaultRoomId,
        content: 'Chào shop, mình cần hỏi báo giá đặt may 60 áo polo đồng phục công ty có thêu logo ngực trái.',
        createdAt: fiveMinutesAgo,
      },
    ],
  });
}

seedDefaultRooms();

function getOrCreateRoom(roomId, customerName, customerEmail) {
  const cleanRoomId = roomId.trim().toLowerCase();
  if (!rooms.has(cleanRoomId)) {
    rooms.set(cleanRoomId, {
      roomId: cleanRoomId,
      customerName: customerName || 'Khách hàng VERDE',
      customerEmail: customerEmail || cleanRoomId,
      messages: [
        {
          id: 'msg-welcome-' + Date.now(),
          roomId: cleanRoomId,
          senderRole: 'admin',
          senderName: 'Quản trị viên VERDE',
          senderEmail: 'admin@verde.vn',
          content: 'Xin chào ' + (customerName || 'quý khách') + '! Chuyên viên tư vấn VERDE đã sẵn sàng hỗ trợ bạn.',
          createdAt: new Date().toISOString(),
        },
      ],
    });
  }
  return rooms.get(cleanRoomId);
}

function buildRoomSummaryList() {
  const list = [];
  rooms.forEach(function (room) {
    const lastMessage = room.messages.length > 0
      ? room.messages[room.messages.length - 1]
      : null;

    list.push({
      roomId: room.roomId,
      customerName: room.customerName,
      customerEmail: room.customerEmail,
      messageCount: room.messages.length,
      lastMessageText: lastMessage ? lastMessage.content : '',
      lastMessageTime: lastMessage ? lastMessage.createdAt : '',
    });
  });

  list.sort(function (first, second) {
    return Date.parse(second.lastMessageTime || '0') - Date.parse(first.lastMessageTime || '0');
  });

  return list;
}

function sendJson(socket, payload) {
  if (socket.readyState === 1) {
    socket.send(JSON.stringify(payload));
  }
}

const wss = new WebSocketServer({ port: PORT });

function broadcastRoomListToAdmins() {
  const roomList = buildRoomSummaryList();
  wss.clients.forEach(function (client) {
    if (client.readyState === 1 && client.clientRole === 'admin') {
      sendJson(client, {
        type: 'room_list',
        rooms: roomList,
      });
    }
  });
}

function broadcastMessageToRoom(roomId, message) {
  wss.clients.forEach(function (client) {
    if (client.readyState !== 1) {
      return;
    }
    const isAdmin = client.clientRole === 'admin';
    const isInSameRoom = client.activeRoomId === roomId;
    if (isAdmin || isInSameRoom) {
      sendJson(client, {
        type: 'new_message',
        roomId: roomId,
        message: message,
      });
    }
  });
}

wss.on('connection', function (socket) {
  socket.clientRole = 'customer';
  socket.activeRoomId = '';

  socket.on('message', function (rawData) {
    let payload;
    try {
      payload = JSON.parse(rawData.toString());
    } catch {
      return;
    }

    if (payload.type === 'join') {
      const role = payload.role === 'admin' ? 'admin' : 'customer';
      socket.clientRole = role;

      if (role === 'admin') {
        const roomList = buildRoomSummaryList();
        const targetRoomId = payload.roomId || (roomList[0] ? roomList[0].roomId : 'demo@verde.vn');
        socket.activeRoomId = targetRoomId;
        const selectedRoom = rooms.get(targetRoomId);

        sendJson(socket, {
          type: 'room_list',
          rooms: roomList,
        });

        sendJson(socket, {
          type: 'history',
          roomId: targetRoomId,
          messages: selectedRoom ? selectedRoom.messages : [],
        });
      } else {
        const userEmail = typeof payload.userEmail === 'string' && payload.userEmail.trim()
          ? payload.userEmail.trim().toLowerCase()
          : 'demo@verde.vn';
        const userName = typeof payload.userName === 'string' && payload.userName.trim()
          ? payload.userName.trim()
          : 'Khách hàng VERDE';

        const room = getOrCreateRoom(userEmail, userName, userEmail);
        socket.activeRoomId = room.roomId;

        sendJson(socket, {
          type: 'history',
          roomId: room.roomId,
          messages: room.messages,
        });

        broadcastRoomListToAdmins();
      }
      return;
    }

    if (payload.type === 'select_room' && socket.clientRole === 'admin') {
      const targetRoomId = typeof payload.roomId === 'string' ? payload.roomId.trim().toLowerCase() : '';
      if (!targetRoomId || !rooms.has(targetRoomId)) {
        return;
      }
      socket.activeRoomId = targetRoomId;
      const room = rooms.get(targetRoomId);
      sendJson(socket, {
        type: 'history',
        roomId: room.roomId,
        messages: room.messages,
      });
      return;
    }

    if (payload.type === 'send_message') {
      const content = typeof payload.content === 'string' ? payload.content.trim() : '';
      if (!content) {
        return;
      }

      const targetRoomId = typeof payload.roomId === 'string' && payload.roomId.trim()
        ? payload.roomId.trim().toLowerCase()
        : socket.activeRoomId;

      if (!targetRoomId) {
        return;
      }

      const senderRole = payload.senderRole === 'admin' ? 'admin' : 'customer';
      const senderName = typeof payload.senderName === 'string' && payload.senderName.trim()
        ? payload.senderName.trim()
        : (senderRole === 'admin' ? 'Quản trị viên VERDE' : 'Khách hàng');
      const senderEmail = typeof payload.senderEmail === 'string' ? payload.senderEmail.trim() : '';

      const room = getOrCreateRoom(
        targetRoomId,
        senderRole === 'customer' ? senderName : undefined,
        targetRoomId
      );

      const newMessage = {
        id: 'msg-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
        roomId: room.roomId,
        senderRole: senderRole,
        senderName: senderName,
        senderEmail: senderEmail,
        content: content,
        createdAt: new Date().toISOString(),
      };

      room.messages.push(newMessage);
      broadcastMessageToRoom(room.roomId, newMessage);
      broadcastRoomListToAdmins();
    }
  });
});

console.log('VERDE WebSocket Chat server running at ws://localhost:' + PORT);
