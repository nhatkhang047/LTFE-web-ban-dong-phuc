import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(function () {
    document.title = 'Quên mật khẩu | Đồng phục';
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const cleanEmail = email.trim();
    if (cleanEmail === '') {
      setErrorMessage('Vui lòng nhập địa chỉ email đã đăng ký.');
      setSuccessMessage('');
      return;
    }

    setErrorMessage('');
    setSuccessMessage('Đã gửi liên kết đặt lại mật khẩu đến ' + cleanEmail + '. Vui lòng kiểm tra hộp thư.');
    setEmail('');
  }

  return (
    <section aria-labelledby="forgot-password-title">
      <div className="auth-form-heading">
        <span className="auth-form-heading__eyebrow">KHÔI PHỤC TÀI KHOẢN</span>
        <h1 id="forgot-password-title">Quên mật khẩu?</h1>
        <p>Nhập email đã đăng ký để nhận liên kết đặt lại mật khẩu.</p>
      </div>

      {errorMessage !== '' && (
        <div className="auth-alert auth-alert--error" role="alert">
          <i className="fa-solid fa-circle-exclamation"></i>
          <span>{errorMessage}</span>
        </div>
      )}

      {successMessage !== '' && (
        <div className="auth-alert auth-alert--success" role="status">
          <i className="fa-solid fa-circle-check"></i>
          <span>{successMessage}</span>
        </div>
      )}

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="auth-form__field">
          <label htmlFor="forgot-password-email">Email</label>
          <input
            id="forgot-password-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="Nhập địa chỉ email đã đăng ký"
            value={email}
            onChange={function (event) {
              setEmail(event.target.value);
            }}
            required
          />
        </div>

        <button className="auth-form__submit" type="submit">
          <span>Gửi liên kết đặt lại mật khẩu</span>
          <i className="fa-solid fa-arrow-right"></i>
        </button>
      </form>

      <p className="auth-switch">
        <Link to="/dang-nhap">
          <i className="fa-solid fa-arrow-left"></i>
          <span> Quay lại đăng nhập</span>
        </Link>
      </p>
    </section>
  );
}
