import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { PATHS } from './paths';
import HomePage from '@/pages/HomePage';
import ProductsPage from '@/pages/ProductsPage';
import ProductDetailPage from '@/pages/ProductDetailPage/ProductDetailPage';
import SearchPage from '@/pages/SearchPage/SearchPage';
import FavoritesPage from '@/pages/FavoritesPage';
import CartPage from '@/pages/CartPage';
import CheckoutPage from '@/pages/CheckoutPage';
import PaymentPage from '@/pages/PaymentPage';
import OrdersPage from '@/pages/OrdersPage';
import OrderDetailPage from '@/pages/OrderDetailPage';
import ProfilePage from '@/pages/ProfilePage/ProfilePage';
import SizeGuidePage from '@/pages/SizeGuidePage';
import ContactPage from '@/pages/ContactPage';
import AuthLayout from '@/layouts/AuthLayout';
import LoginPage from '@/pages/LoginPage';
import RegisterPage from '@/pages/RegisterPage';
import ForgotPasswordPage from '@/pages/ForgotPasswordPage';
import PoliciesSupportPage from '@/pages/PoliciesSupportPage';

function ScrollToTop() {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        if (hash) {
            // Nếu URL có #, cuộn đến đúng mục được chọn
            const element = document.getElementById(
                decodeURIComponent(hash.substring(1))
            );

            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        } else {
            // Nếu chuyển trang bình thường, cuộn lên đầu trang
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
            <Route path={PATHS.PRODUCTS} element={<ProductsPage />} />
            <Route path={PATHS.PRODUCT_DETAIL} element={<ProductDetailPage />} />
            <Route path={PATHS.SEARCH} element={<SearchPage />} />
            <Route path={PATHS.FAVORITES} element={<FavoritesPage />} />
            <Route path={PATHS.CART} element={<CartPage />} />
            <Route path={PATHS.CHECKOUT} element={<CheckoutPage />} />
            <Route path={PATHS.PAYMENT} element={<PaymentPage />} />
            <Route path={PATHS.ORDERS} element={<OrdersPage />} />
            <Route path={PATHS.ORDER_DETAIL} element={<OrderDetailPage />} />
            <Route path={PATHS.PROFILE} element={<ProfilePage />} />
            <Route path={PATHS.SIZE_GUIDE} element={<SizeGuidePage />} />
            <Route path={PATHS.CONTACT} element={<ContactPage />} />
            <Route path={PATHS.POLICIES_SUPPORT} element={<PoliciesSupportPage />}/>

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
