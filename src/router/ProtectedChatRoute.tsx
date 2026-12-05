import type { ReactNode } from 'react';
import { Link, Navigate, useLocation } from 'react-router-dom';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { useAuth } from '@/features/auth/AuthContext';
import { PATHS } from './paths';

interface ProtectedChatRouteProps {
  children: ReactNode;
  requireAdmin?: boolean;
  loginNotice?: string;
}

export default function ProtectedChatRoute(props: ProtectedChatRouteProps) {
  const { isAuthenticated, isAdmin, currentUser } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return (
      <Navigate
        to={PATHS.LOGIN}
        replace
        state={{
          from: location.pathname,
          notice: props.loginNotice || 'Vui lòng đăng nhập để truy cập trang này.',
        }}
      />
    );
  }

  if (props.requireAdmin && !isAdmin) {
    return (
      <div className="chat-guard-page">
        <Header />
        <main className="chat-guard-container">
          <div className="chat-guard-card">
            <div className="chat-guard-icon">
              <i className="fa-solid fa-shield-halved"></i>
            </div>
            <h1>Không có quyền truy cập trang Quản trị</h1>
            <p>
              Tài khoản hiện tại (<strong>{currentUser ? currentUser.email : 'Khách hàng'}</strong>) không có quyền quản trị viên. Vui lòng đăng nhập bằng tài khoản quản trị (<code>admin@verde.vn</code> / <code>123456</code>) hoặc sử dụng trang chat dành cho khách hàng.
            </p>
            <div className="chat-guard-actions">
              <Link to={PATHS.CHAT} className="chat-guard-btn chat-guard-btn--primary">
                <i className="fa-solid fa-comments"></i>
                <span>Về trang Chat khách hàng</span>
              </Link>
              <Link to={PATHS.LOGIN} className="chat-guard-btn chat-guard-btn--secondary">
                <i className="fa-solid fa-right-to-bracket"></i>
                <span>Đăng nhập tài khoản khác</span>
              </Link>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return <>{props.children}</>;
}
