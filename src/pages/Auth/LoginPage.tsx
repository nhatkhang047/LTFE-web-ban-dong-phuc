import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import PasswordInput from '@/components/PasswordInput';
import googleIcon from '@/assets/google.svg';
import facebookIcon from '@/assets/facebook.svg';
import { loginUserApi } from '@/api';
import { useAuth } from '@/features/auth/AuthContext';

function isValidEmail(emailValue: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue);
}

export default function LoginPage() {
  const authContext = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectState = location.state as { from?: string; notice?: string } | null;
  const redirectFrom = redirectState && redirectState.from ? redirectState.from : '/tai-khoan';
  const redirectNotice = redirectState && redirectState.notice ? redirectState.notice : '';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(function () {
    document.title = 'Đăng nhập';
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const cleanEmail = email.trim();
    if (cleanEmail === '' || !isValidEmail(cleanEmail)) {
      setErrorMessage('Vui lòng nhập địa chỉ email hợp lệ.');
      return;
    }

    if (password.length < 6) {
      setErrorMessage('Mật khẩu phải có ít nhất 6 ký tự.');
      return;
    }

    setErrorMessage('');
    setIsSubmitting(true);

    try {
      const loggedInUser = await loginUserApi({
        email: cleanEmail,
        password: password,
      });
      authContext.login(loggedInUser, rememberMe);
      navigate(redirectFrom, { replace: true });
    } catch (error) {
      let message = 'Đăng nhập thất bại. Vui lòng thử lại.';
      if (error instanceof Error) {
        message = error.message;
      }
      setErrorMessage(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section aria-labelledby="login-title">
      <div className="auth-form-heading">
        <span className="auth-form-heading__eyebrow">CHÀO MỪNG BẠN TRỞ LẠI</span>
        <h1 id="login-title">Đăng nhập</h1>
        <p>Đăng nhập để tiếp tục mua sắm và quản lý đơn đồng phục của bạn.</p>
      </div>

      {redirectNotice !== '' && errorMessage === '' && (
        <div className="auth-alert auth-alert--info" role="status">
          <i className="fa-solid fa-circle-info"></i>
          <span>{redirectNotice}</span>
        </div>
      )}

      {errorMessage !== '' && (
        <div className="auth-alert auth-alert--error" role="alert">
          <i className="fa-solid fa-circle-exclamation"></i>
          <span>{errorMessage}</span>
        </div>
      )}

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        <div className="auth-form__field">
          <label htmlFor="login-email">Email</label>
          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Nhập địa chỉ email của bạn"
            value={email}
            onChange={function (event: ChangeEvent<HTMLInputElement>) {
              setEmail(event.target.value);
            }}
            required
          />
        </div>

        <PasswordInput
          id="login-password"
          name="password"
          label="Mật khẩu"
          autoComplete="current-password"
          placeholder="Nhập mật khẩu của bạn"
          value={password}
          onChange={function (event: ChangeEvent<HTMLInputElement>) {
            setPassword(event.target.value);
          }}
        />

        <div className="auth-form__options-row">
          <label className="auth-remember-checkbox">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={function (event: ChangeEvent<HTMLInputElement>) {
                setRememberMe(event.target.checked);
              }}
            />
            <span>Ghi nhớ đăng nhập</span>
          </label>

          <Link className="auth-form__forgot-password" to="/quen-mat-khau">
            Quên mật khẩu?
          </Link>
        </div>

        <button className="auth-form__submit" type="submit" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <i className="fa-solid fa-spinner fa-spin"></i>
              <span>Đang đăng nhập...</span>
            </>
          ) : (
            <>
              <span>Đăng nhập</span>
              <i className="fa-solid fa-arrow-right"></i>
            </>
          )}
        </button>
      </form>

      <div className="auth-demo-hint">
        <i className="fa-solid fa-circle-info"></i>
        <span>
          Tài khoản mẫu: <strong>demo@verde.vn</strong> / <strong>123456</strong>
        </span>
      </div>

      <div className="auth-social-login">
        <div className="auth-social-login__divider">
          <span>Hoặc đăng nhập bằng</span>
        </div>
        <div
          className="auth-social-login__buttons"
          role="group"
          aria-label="Đăng nhập bằng tài khoản xã hội"
        >
          <button
            className="auth-social-login__button"
            type="button"
            aria-label="Đăng nhập bằng Google"
          >
            <img src={googleIcon} alt="" width="20" height="20" />
            <span>Google</span>
          </button>
          <button
            className="auth-social-login__button"
            type="button"
            aria-label="Đăng nhập bằng Facebook"
          >
            <img src={facebookIcon} alt="" width="20" height="20" />
            <span>Facebook</span>
          </button>
        </div>
      </div>

      <p className="auth-switch">
        Bạn chưa có tài khoản? <Link to="/dang-ky">Đăng ký ngay</Link>
      </p>
    </section>
  );
}
