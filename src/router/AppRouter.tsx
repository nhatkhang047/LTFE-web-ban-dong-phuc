import { Routes, Route, Navigate } from 'react-router-dom';
import { PATHS } from './paths';
import HomePage from '@/pages/HomePage';
import ProductsPage from '@/pages/ProductsPage';
import ProductDetailPage from '@/pages/ProductDetailPage/ProductDetailPage';
import FavoritesPage from '@/pages/FavoritesPage';
import CartPage from '@/pages/CartPage';
import PaymentPage from '@/pages/PaymentPage';
import SizeGuidePage from '@/pages/SizeGuidePage';
import ContactPage from '@/pages/ContactPage';
import AuthLayout from '@/layouts/AuthLayout';
import LoginPage from '@/pages/LoginPage';
import RegisterPage from '@/pages/RegisterPage';
import ForgotPasswordPage from '@/pages/ForgotPasswordPage';

export default function AppRouter() {
  return (
    <Routes>
      <Route path={PATHS.HOME} element={<HomePage />} />
      <Route path={PATHS.PRODUCTS} element={<ProductsPage />} />
      <Route path={PATHS.PRODUCT_DETAIL} element={<ProductDetailPage />} />
      <Route path={PATHS.FAVORITES} element={<FavoritesPage />} />
      <Route path={PATHS.CART} element={<CartPage />} />
      <Route path={PATHS.PAYMENT} element={<PaymentPage />} />
      <Route path={PATHS.SIZE_GUIDE} element={<SizeGuidePage />} />
      <Route path={PATHS.CONTACT} element={<ContactPage />} />

      <Route element={<AuthLayout />}>
        <Route path={PATHS.LOGIN} element={<LoginPage />} />
        <Route path={PATHS.REGISTER} element={<RegisterPage />} />
        <Route path={PATHS.FORGOT_PASSWORD} element={<ForgotPasswordPage />} />
      </Route>

      <Route path="*" element={<Navigate to={PATHS.HOME} replace />} />
    </Routes>
  );
}
