import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { PATHS } from './paths';
import HomePage from '@/pages/HomePage/HomePage';
import DesignPage from '@/pages/DesignPage/DesignPage';
import ProductsPage from '@/pages/ProductsPage/ProductsPage';
import ProductDetailPage from '@/pages/ProductDetailPage/ProductDetailPage';
import SearchPage from '@/pages/SearchPage/SearchPage';
import FavoritesPage from '@/pages/FavoritesPage/FavoritesPage';
import CartPage from '@/pages/CartPage/CartPage';
import CheckoutPage from '@/pages/CheckoutPage/CheckoutPage';
import VnpayReturnPage from '@/pages/VnpayReturnPage/VnpayReturnPage';
import PaymentPage from '@/pages/PaymentPage/PaymentPage';
import OrdersPage from '@/pages/OrdersPage/OrdersPage';
import OrderDetailPage from '@/pages/OrderDetailPage/OrderDetailPage';
import ProfilePage from '@/pages/ProfilePage/ProfilePage';
import SizeGuidePage from '@/pages/SizeGuidePage/SizeGuidePage';
import ContactPage from '@/pages/ContactPage/ContactPage';
import ChatPage from '@/pages/ChatPage/ChatPage';
import ProtectedChatRoute from './ProtectedChatRoute';
import AuthLayout from '@/layouts/AuthLayout';
import LoginPage from '@/pages/Auth/LoginPage';
import RegisterPage from '@/pages/Auth/RegisterPage';
import ForgotPasswordPage from '@/pages/Auth/ForgotPasswordPage';
import PoliciesSupportPage from '@/pages/PoliciesSupportPage/PoliciesSupportPage';

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(
        decodeURIComponent(hash.substring(1))
      );

      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'smooth',
      });
    }
  }, [pathname, hash]);

  return null;
}

export default function AppRouter() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        <Route path={PATHS.HOME} element={<HomePage />} />
        <Route path={PATHS.DESIGN} element={<DesignPage />} />
        <Route path={PATHS.PRODUCTS} element={<ProductsPage />} />
        <Route path={PATHS.PRODUCT_DETAIL} element={<ProductDetailPage />} />
        <Route path={PATHS.SEARCH} element={<SearchPage />} />
        <Route path={PATHS.FAVORITES} element={<FavoritesPage />} />
        <Route path={PATHS.CART} element={<CartPage />} />
        <Route
          path={PATHS.CHECKOUT}
          element={
            <ProtectedChatRoute loginNotice="Vui lòng đăng nhập để tiến hành thanh toán đơn hàng.">
              <CheckoutPage />
            </ProtectedChatRoute>
          }
        />
        <Route path={PATHS.VNPAY_RETURN} element={<VnpayReturnPage />} />
        <Route
          path={PATHS.PAYMENT}
          element={
            <ProtectedChatRoute loginNotice="Vui lòng đăng nhập để hoàn tất thanh toán đơn hàng.">
              <PaymentPage />
            </ProtectedChatRoute>
          }
        />
        <Route path={PATHS.ORDERS} element={<OrdersPage />} />
        <Route path={PATHS.ORDER_DETAIL} element={<OrderDetailPage />} />
        <Route path={PATHS.PROFILE} element={<ProfilePage />} />
        <Route path={PATHS.SIZE_GUIDE} element={<SizeGuidePage />} />
        <Route path={PATHS.CONTACT} element={<ContactPage />} />
        <Route
          path={PATHS.CHAT}
          element={
            <ProtectedChatRoute>
              <ChatPage mode="customer" />
            </ProtectedChatRoute>
          }
        />
        <Route
          path={PATHS.ADMIN_CHAT}
          element={
            <ProtectedChatRoute requireAdmin={true}>
              <ChatPage mode="admin" />
            </ProtectedChatRoute>
          }
        />
        <Route path={PATHS.POLICIES_SUPPORT} element={<PoliciesSupportPage />} />

        <Route element={<AuthLayout />}>
          <Route path={PATHS.LOGIN} element={<LoginPage />} />
          <Route path={PATHS.REGISTER} element={<RegisterPage />} />
          <Route path={PATHS.FORGOT_PASSWORD} element={<ForgotPasswordPage />} />
        </Route>

        <Route path="*" element={<Navigate to={PATHS.HOME} replace />} />
      </Routes>
    </>
  );
}
