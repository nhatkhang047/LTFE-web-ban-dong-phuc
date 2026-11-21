import { useState } from 'react';
import { calculateRecommendedSize } from '@/mock';

interface SizeCalculatorProps {
  defaultGender?: 'male' | 'female';
}

export default function SizeCalculator(props: SizeCalculatorProps) {
  const initialGender = props.defaultGender ? props.defaultGender : 'male';
  const [selectedGender, setSelectedGender] = useState<'male' | 'female'>(initialGender);
  const [heightNumber, setHeightNumber] = useState<number>(170);
  const [weightNumber, setWeightNumber] = useState<number>(65);

  const recommendedSize = calculateRecommendedSize(selectedGender, heightNumber, weightNumber);

  function handleGenderChange(gender: 'male' | 'female') {
    setSelectedGender(gender);
  }

  function handleHeightChange(event: React.ChangeEvent<HTMLInputElement>) {
    const value = Number(event.target.value);
    setHeightNumber(value);
  }

  function handleWeightChange(event: React.ChangeEvent<HTMLInputElement>) {
    const value = Number(event.target.value);
    setWeightNumber(value);
  }

  function handleReset() {
    if (selectedGender === 'male') {
      setHeightNumber(170);
      setWeightNumber(65);
    } else {
      setHeightNumber(160);
      setWeightNumber(50);
    }
  }

  let maleButtonClass = 'gender-option-btn';
  if (selectedGender === 'male') {
    maleButtonClass = 'gender-option-btn active';
  }

  let femaleButtonClass = 'gender-option-btn';
  if (selectedGender === 'female') {
    femaleButtonClass = 'gender-option-btn active';
  }

  return (
    <div className="size-calculator-card">
      <div className="calculator-header">
        <div className="calculator-title-group">
          <i className="fa-solid fa-calculator"></i>
          <div>
            <h3 className="calculator-title">Công cụ tính Size nhanh</h3>
            <p className="calculator-subtitle">Nhập chiều cao và cân nặng để nhận gợi ý size áo vừa vặn nhất</p>
          </div>
        </div>

        <button type="button" className="btn-reset-calculator" onClick={handleReset}>
          <i className="fa-solid fa-arrow-rotate-left"></i>
          <span>Đặt lại</span>
        </button>
      </div>

      <div className="calculator-body-grid">
        <div className="calculator-inputs">
          <div className="input-group">
            <label className="input-label">Giới tính của bạn</label>
            <div className="gender-toggle-group">
              <button
                type="button"
                className={maleButtonClass}
                onClick={function () {
                  handleGenderChange('male');
                }}
              >
                <i className="fa-solid fa-mars"></i>
                <span>Nam giới</span>
              </button>

              <button
                type="button"
                className={femaleButtonClass}
                onClick={function () {
                  handleGenderChange('female');
                }}
              >
                <i className="fa-solid fa-venus"></i>
                <span>Nữ giới</span>
              </button>
            </div>
          </div>

          <div className="input-group">
            <div className="label-value-row">
              <label className="input-label" htmlFor="input-height">
                Chiều cao
              </label>
              <span className="current-input-value">{heightNumber} cm</span>
            </div>
            <input
              id="input-height"
              type="range"
              min={140}
              max={200}
              step={1}
              value={heightNumber}
              onChange={handleHeightChange}
              className="range-slider"
            />
            <div className="range-minmax-row">
              <span>140 cm</span>
              <span>170 cm</span>
              <span>200 cm</span>
            </div>
          </div>

          <div className="input-group">
            <div className="label-value-row">
              <label className="input-label" htmlFor="input-weight">
                Cân nặng
              </label>
              <span className="current-input-value">{weightNumber} kg</span>
            </div>
            <input
              id="input-weight"
              type="range"
              min={35}
              max={115}
              step={1}
              value={weightNumber}
              onChange={handleWeightChange}
              className="range-slider"
            />
            <div className="range-minmax-row">
              <span>35 kg</span>
              <span>75 kg</span>
              <span>115 kg</span>
            </div>
          </div>
        </div>

        <div className="calculator-result-box">
          <span className="result-label">SIZE ÁO ĐỀ XUẤT PHÙ HỢP</span>
          <div className="result-badge-wrapper">
            <span className="size-badge-large">{recommendedSize}</span>
          </div>

          <div className="result-tips-box">
            <div className="tip-item">
              <i className="fa-solid fa-shirt"></i>
              <span>
                <strong>Mặc vừa vặn:</strong> Chọn đúng size <strong>{recommendedSize}</strong> để tôn dáng công sở chỉn chu.
              </span>
            </div>

            <div className="tip-item">
              <i className="fa-solid fa-arrows-up-down-left-right"></i>
              <span>
                <strong>Mặc thoải mái:</strong> Nếu thích cử động rộng rãi hoặc bụng to, bạn nên chọn tăng <strong>+1 size</strong>.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

