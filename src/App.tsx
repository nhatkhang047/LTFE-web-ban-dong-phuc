import AppRouter from '@/router';
import { ChatbotWidget } from '@/features/chatbot';
import '@/styles/main.scss';

export default function App() {
  return (
    <>
      <AppRouter />
      <ChatbotWidget />
    </>
  );
}
