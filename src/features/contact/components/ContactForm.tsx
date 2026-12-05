import { useState } from 'react';
import { contactTopicList } from '@/mock';

export default function ContactForm() {
  const [fullName, setFullName] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [emailAddress, setEmailAddress] = useState<string>('');
  const [companyName, setCompanyName] = useState<string>('');
  const [selectedTopic, setSelectedTopic] = useState<string>(contactTopicList[0].id);
  const [estimatedQuantity, setEstimatedQuantity] = useState<string>('50 - 200 áo');
  const [messageText, setMessageText] = useState<string>('');

  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>('');

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!fullName.trim()) {
      setErrorMessage('Vui lòng nhập họ và tên của bạn.');
      return;
    }

    if (!phoneNumber.trim()) {
      setErrorMessage('Vui lòng nhập số điện thoại để chúng tôi liên hệ.');
      return;
    }

    setErrorMessage('');
    setIsSubmitted(true);
  }

  function handleReset() {
    setFullName('');
    setPhoneNumber('');
    setEmailAddress('');
    setCompanyName('');
    setSelectedTopic(contactTopicList[0].id);
    setEstimatedQuantity('50 - 200 áo');
    setMessageText('');
    setIsSubmitted(false);
    setErrorMessage('');
  }

  if (isSubmitted) {
    return (
      <div className="contact-form-card success-state">
        <div className="success-icon-wrapper">
          <i className="fa-solid fa-circle-check"></i>
        </div>

        <h3 className="success-title">Gửi yêu cầu tư vấn thành công!</h3>
        <p className="success-message">
          Cảm ơn quý khách <strong>{fullName}</strong> đã tin tưởng xưởng may VERDE. Chuyên viên tư vấn may đo B2B của chúng tôi sẽ gọi lại cho bạn qua số <strong>{phoneNumber}</strong> trong vòng 15 phút làm việc để báo giá và hỗ trợ gửi mẫu vải.
        </p>

        <div className="success-summary-box">
          <div className="summary-item">
            <span>Nhu cầu:</span>
            <strong>
              {contactTopicList.find(function (item) {
                return item.id === selectedTopic;
              })?.label}
            </strong>
          </div>
          <div className="summary-item">
            <span>Số lượng dự kiến:</span>
            <strong>{estimatedQuantity}</strong>
          </div>
          {companyName ? (
            <div className="summary-item">
              <span>Đơn vị:</span>
              <strong>{companyName}</strong>
            </div>
          ) : null}
        </div>

        <button type="button" className="btn-send-another" onClick={handleReset}>
          <i className="fa-solid fa-rotate-left"></i>
          <span>Gửi thêm yêu cầu khác</span>
        </button>
      </div>
    );
  }

  return (
    <div className="contact-form-card">
      <div className="form-card-header">
        <span className="form-badge">YÊU CẦU BÁO GIÁ MAY ĐO B2B</span>
        <h3 className="form-title">Gửi thông tin tư vấn & Báo giá nhanh</h3>
        <p className="form-subtitle">
          Điền các thông số cơ bản bên dưới, xưởng may VERDE sẽ liên hệ lại kèm bảng báo giá chi tiết và phương án thiết kế mẫu.
        </p>
      </div>

      {errorMessage ? (
        <div className="form-error-alert">
          <i className="fa-solid fa-triangle-exclamation"></i>
          <span>{errorMessage}</span>
        </div>
      ) : null}

      <form onSubmit={handleSubmit} className="contact-main-form">
        <div className="form-grid-2">
          <div className="form-field-group">
            <label className="field-label" htmlFor="input-fullname">
              Họ và tên người liên hệ <span className="required-star">*</span>
            </label>
            <input
              id="input-fullname"
              type="text"
              className="field-input"
              placeholder="Ví dụ: Nguyễn Văn An"
              value={fullName}
              onChange={function (event) {
                setFullName(event.target.value);
              }}
            />
          </div>

          <div className="form-field-group">
            <label className="field-label" htmlFor="input-phone">
              Số điện thoại (Zalo) <span className="required-star">*</span>
            </label>
            <input
              id="input-phone"
              type="tel"
              className="field-input"
              placeholder="Ví dụ: 0912 345 678"
              value={phoneNumber}
              onChange={function (event) {
                setPhoneNumber(event.target.value);
              }}
            />
          </div>
        </div>

        <div className="form-grid-2">
          <div className="form-field-group">
            <label className="field-label" htmlFor="input-email">
              Email công ty / cá nhân
            </label>
            <input
              id="input-email"
              type="email"
              className="field-input"
              placeholder="Ví dụ: an.nguyen@company.com"
              value={emailAddress}
              onChange={function (event) {
                setEmailAddress(event.target.value);
              }}
            />
          </div>

          <div className="form-field-group">
            <label className="field-label" htmlFor="input-company">
              Tên doanh nghiệp / Trường học
            </label>
            <input
              id="input-company"
              type="text"
              className="field-input"
              placeholder="Ví dụ: Tập đoàn ABC / Trường ĐH XYZ"
              value={companyName}
              onChange={function (event) {
                setCompanyName(event.target.value);
              }}
            />
          </div>
        </div>

        <div className="form-grid-2">
          <div className="form-field-group">
            <label className="field-label" htmlFor="select-topic">
              Nhu cầu bạn đang quan tâm
            </label>
            <select
              id="select-topic"
              className="field-select"
              value={selectedTopic}
              onChange={function (event) {
                setSelectedTopic(event.target.value);
              }}
            >
              {contactTopicList.map(function (topic) {
                return (
                  <option key={topic.id} value={topic.id}>
                    {topic.label}
                  </option>
                );
              })}
            </select>
          </div>

          <div className="form-field-group">
            <label className="field-label" htmlFor="select-quantity">
              Số lượng áo dự kiến
            </label>
            <select
              id="select-quantity"
              className="field-select"
              value={estimatedQuantity}
              onChange={function (event) {
                setEstimatedQuantity(event.target.value);
              }}
            >
              <option value="20 - 50 áo">20 – 50 áo (Quy mô nhỏ)</option>
              <option value="50 - 200 áo">50 – 200 áo (Doanh nghiệp vừa)</option>
              <option value="200 - 500 áo">200 – 500 áo (Doanh nghiệp lớn)</option>
              <option value="Trên 500 áo">Trên 500 áo (Dự án / Nhà máy lớn)</option>
            </select>
          </div>
        </div>

        <div className="form-field-group">
          <label className="field-label" htmlFor="input-message">
            Ghi chú chi tiết yêu cầu (loại áo, màu sắc, vị trí in thêu logo...)
          </label>
          <textarea
            id="input-message"
            className="field-textarea"
            rows={4}
            placeholder="Ví dụ: Chúng tôi cần may 80 áo polo màu xanh olive, thêu logo trước ngực và in chữ sau lưng. Cần nhận hàng trước ngày 15 tháng tới..."
            value={messageText}
            onChange={function (event) {
              setMessageText(event.target.value);
            }}
          />
        </div>

        <button type="submit" className="btn-submit-contact">
          <i className="fa-solid fa-paper-plane"></i>
          <span>Gửi yêu cầu báo giá ngay</span>
        </button>

        <p className="form-privacy-note">
          <i className="fa-solid fa-lock"></i>
          Thông tin của bạn được cam kết bảo mật 100% và chỉ dùng cho mục đích tư vấn báo giá đồng phục.
        </p>
      </form>
    </div>
  );
}

