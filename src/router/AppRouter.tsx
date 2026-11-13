import { Routes, Route, Navigate } from 'react-router-dom';
import { PATHS } from './paths';
import HomePage from '@/pages/HomePage';
import PaymentPage from '@/pages/PaymentPage';
import AuthLayout from '@/layouts/AuthLayout';
import LoginPage from '@/pages/LoginPage';
import RegisterPage from '@/pages/RegisterPage';
import ForgotPasswordPage from '@/pages/ForgotPasswordPage';

export default function AppRouter() {
  return (
    <Routes>
      <Route path={PATHS.HOME} element={<HomePage />} />
      <Route path={PATHS.PAYMENT} element={<PaymentPage />} />
      <Route element={<AuthLayout />}>
        <Route path={PATHS.LOGIN} element={<LoginPage />} />
        <Route path={PATHS.REGISTER} element={<RegisterPage />} />
        <Route path={PATHS.FORGOT_PASSWORD} element={<ForgotPasswordPage />} />
        <Route path="*" element={<Navigate to={PATHS.HOME} replace />} />
      </Route>
    </Routes>
  );
}
