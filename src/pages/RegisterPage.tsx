import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PasswordInput from '@/components/PasswordInput';

export default function RegisterPage() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(function () {
    document.title = 'Đăng ký | Đồng phục';
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (fullName.trim() === '') {
      setErrorMessage('Vui lòng nhập họ và tên của bạn.');
      setSuccessMessage('');
      return;
    }

    if (email.trim() === '') {
      setErrorMessage('Vui lòng nhập địa chỉ email.');
      setSuccessMessage('');
      return;
    }

    if (password.length < 6) {
      setErrorMessage('Mật khẩu phải có ít nhất 6 ký tự.');
      setSuccessMessage('');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage('Mật khẩu xác nhận không khớp.');
      setSuccessMessage('');
      return;
    }

    setErrorMessage('');
    setSuccessMessage('Đăng ký thành công! Đang chuyển sang trang đăng nhập...');

    setTimeout(function () {
      navigate('/dang-nhap');
    }, 1500);
  }

  return (
    <section aria-labelledby="register-title">
      <div className="auth-form-heading">
        <span className="auth-form-heading__eyebrow">BẮT ĐẦU CÙNG CHÚNG TÔI</span>
        <h1 id="register-title">Đăng ký</h1>
        <p>Tạo tài khoản để mua sắm đồng phục cho tập thể bạn.</p>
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
          <label htmlFor="register-full-name">Họ và tên</label>
          <input
            id="register-full-name"
            name="fullName"
            type="text"
            autoComplete="name"
            placeholder="Nhập họ và tên của bạn"
            value={fullName}
            onChange={function (event: ChangeEvent<HTMLInputElement>) {
              setFullName(event.target.value);
            }}
            required
          />
        </div>

        <div className="auth-form__field">
          <label htmlFor="register-email">Email</label>
          <input
            id="register-email"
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
          id="register-password"
          name="password"
          label="Mật khẩu"
          autoComplete="new-password"
          placeholder="Nhập mật khẩu của bạn"
          value={password}
          onChange={function (event: ChangeEvent<HTMLInputElement>) {
            setPassword(event.target.value);
          }}
        />

        <PasswordInput
          id="register-password-confirmation"
          name="passwordConfirmation"
          label="Xác nhận mật khẩu"
          autoComplete="new-password"
          placeholder="Nhập lại mật khẩu của bạn"
          value={confirmPassword}
          onChange={function (event: ChangeEvent<HTMLInputElement>) {
            setConfirmPassword(event.target.value);
          }}
        />

        <button className="auth-form__submit" type="submit">
          <span>Đăng ký</span>
          <i className="fa-solid fa-arrow-right"></i>
        </button>
      </form>

      <p className="auth-switch">
        Bạn đã có tài khoản? <Link to="/dang-nhap">Đăng nhập</Link>
      </p>
    </section>
  );
}
