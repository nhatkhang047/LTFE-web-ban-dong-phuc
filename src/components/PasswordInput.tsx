import { useState, type ChangeEvent } from 'react';

interface PasswordInputProps {
  id: string;
  name: string;
  label: string;
  placeholder: string;
  autoComplete: 'current-password' | 'new-password';
  value?: string;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
}

export default function PasswordInput(props: PasswordInputProps) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  function togglePasswordVisibility() {
    if (isPasswordVisible) {
      setIsPasswordVisible(false);
    } else {
      setIsPasswordVisible(true);
    }
  }

  let inputType = 'password';
  let eyeIconClass = 'fa-regular fa-eye';
  let toggleLabel = 'Hiện ' + props.label.toLowerCase();

  if (isPasswordVisible) {
    inputType = 'text';
    eyeIconClass = 'fa-regular fa-eye-slash';
    toggleLabel = 'Ẩn ' + props.label.toLowerCase();
  }

  return (
    <div className="auth-form__field">
      <label htmlFor={props.id}>{props.label}</label>
      <div className="auth-form__password">
        <input
          id={props.id}
          name={props.name}
          type={inputType}
          autoComplete={props.autoComplete}
          placeholder={props.placeholder}
          value={props.value}
          onChange={props.onChange}
          required
        />
        <button
          className="auth-form__password-toggle"
          type="button"
          onClick={togglePasswordVisibility}
          aria-label={toggleLabel}
          aria-pressed={isPasswordVisible}
          aria-controls={props.id}
        >
          <i className={eyeIconClass}></i>
        </button>
      </div>
    </div>
  );
}
