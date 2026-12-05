import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  deleteContactRequest,
  getSavedContactRequests,
  submitContactRequest,
  type ContactSubmissionRecord,
} from '@/api';
import { useAuth } from '@/features/auth/AuthContext';
import { contactTopicList } from '@/mock';
import { PATHS } from '@/router/paths';

function isValidPhoneNumber(phoneValue: string) {
  const digitsOnly = phoneValue.replace(/\D/g, '');
  return digitsOnly.length >= 10 && digitsOnly.length <= 11;
}

function isValidEmailAddress(emailValue: string) {
  const trimmed = emailValue.trim();
  if (!trimmed) {
    return true;
  }
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export default function ContactForm() {
  const { currentUser } = useAuth();

  const [fullName, setFullName] = useState<string>(currentUser ? currentUser.fullName : '');
  const [phoneNumber, setPhoneNumber] = useState<string>(currentUser ? currentUser.phone : '');
  const [emailAddress, setEmailAddress] = useState<string>(currentUser ? currentUser.email : '');
  const [selectedTopic, setSelectedTopic] = useState<string>(contactTopicList[0].id);
  const [estimatedQuantity, setEstimatedQuantity] = useState<string>('50 - 200 áo');
  const [messageText, setMessageText] = useState<string>('');

  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [submittedRecord, setSubmittedRecord] = useState<ContactSubmissionRecord | null>(null);
  const [recentRequests, setRecentRequests] = useState<ContactSubmissionRecord[]>(function () {
    return getSavedContactRequests();
  });
  const [errorMessage, setErrorMessage] = useState<string>('');

  useEffect(
    function () {
      if (currentUser) {
        if (!fullName) {
          setFullName(currentUser.fullName);
        }
        if (!phoneNumber) {
          setPhoneNumber(currentUser.phone);
        }
        if (!emailAddress) {
          setEmailAddress(currentUser.email);
        }
      }
    },
    [currentUser]
  );

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!fullName.trim()) {
      setErrorMessage('Vui lòng nhập họ và tên của bạn.');
      return;
    }

    if (!phoneNumber.trim() || !isValidPhoneNumber(phoneNumber)) {
      setErrorMessage('Vui lòng nhập số điện thoại hợp lệ (10 - 11 chữ số).');
      return;
    }

    if (!isValidEmailAddress(emailAddress)) {
      setErrorMessage('Địa chỉ email chưa đúng định dạng. Vui lòng kiểm tra lại.');
      return;
    }

    const matchedTopic = contactTopicList.find(function (item) {
      return item.id === selectedTopic;
    });

    setErrorMessage('');
    setIsSubmitting(true);

    try {
      const savedRecord = await submitContactRequest({
        fullName: fullName.trim(),
        phoneNumber: phoneNumber.trim(),
        emailAddress: emailAddress.trim(),
        companyName: '',
        topicId: selectedTopic,
        topicLabel: matchedTopic ? matchedTopic.label : selectedTopic,
        estimatedQuantity: estimatedQuantity,
        messageText: messageText.trim(),
      });

      setSubmittedRecord(savedRecord);
      setRecentRequests(getSavedContactRequests());
    } catch {
      setErrorMessage('Không thể gửi yêu cầu liên hệ lúc này. Vui lòng thử lại.');
    } finally {
      setIsSubmitting(false);
    }
  }

  function handleReset() {
    setSelectedTopic(contactTopicList[0].id);
    setEstimatedQuantity('50 - 200 áo');
    setMessageText('');
    setSubmittedRecord(null);
    setErrorMessage('');
  }

  async function handleDeleteRecentRequest(contactId: string) {
    const updatedList = await deleteContactRequest(contactId);
    setRecentRequests(updatedList);
  }

  if (submittedRecord) {
    return (
      <div className="contact-form-card success-state">
        <div className="success-icon-wrapper">
          <i className="fa-solid fa-circle-check"></i>
        </div>

        <h3 className="success-title">Gửi yêu cầu tư vấn thành công!</h3>
        <p className="success-message">
          Cảm ơn quý khách <strong>{submittedRecord.fullName}</strong> đã tin tưởng xưởng may VERDE. Chuyên viên tư vấn may đo B2B của chúng tôi sẽ gọi lại cho bạn qua số <strong>{submittedRecord.phoneNumber}</strong> trong vòng 15 phút làm việc để báo giá và hỗ trợ gửi mẫu vải.
        </p>

        <div className="success-summary-box">
          <div className="summary-item">
            <span>Mã phiếu liên hệ:</span>
            <strong>{submittedRecord.ticketCode}</strong>
          </div>
          <div className="summary-item">
            <span>Nhu cầu:</span>
            <strong>{submittedRecord.topicLabel}</strong>
          </div>
          <div className="summary-item">
            <span>Số lượng dự kiến:</span>
            <strong>{submittedRecord.estimatedQuantity}</strong>
          </div>
        </div>

        <div className="success-action-group">
          <button type="button" className="btn-send-another" onClick={handleReset}>
            <i className="fa-solid fa-rotate-left"></i>
            <span>Gửi thêm yêu cầu khác</span>
          </button>

          <Link to={PATHS.CHAT} className="btn-send-another">
            <i className="fa-solid fa-comments"></i>
            <span>Chat trực tiếp ngay</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="contact-form-card">
      <div className="form-card-header">
        <span className="form-badge">YÊU CẦU BÁO GIÁ MAY ĐO </span>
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

          <div className="form-field-group">
            <label className="field-label" htmlFor="input-email">
              Email liên hệ
            </label>
            <input
              id="input-email"
              type="email"
              className="field-input"
              placeholder="Ví dụ: an.nguyen@gmail.com"
              value={emailAddress}
              onChange={function (event) {
                setEmailAddress(event.target.value);
              }}
            />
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

          <button type="submit" className="btn-submit-contact" disabled={isSubmitting}>
            <i className={isSubmitting ? 'fa-solid fa-spinner fa-spin' : 'fa-solid fa-paper-plane'}></i>
            <span>{isSubmitting ? 'Đang gửi yêu cầu...' : 'Gửi yêu cầu báo giá ngay'}</span>
          </button>


      </form>

      {recentRequests.length > 0 ? (
        <div className="contact-recent-list">
          <h4>
            <i className="fa-regular fa-clock"></i>
            <span>Yêu cầu bạn đã gửi gần đây ({recentRequests.length})</span>
          </h4>
          <ul>
            {recentRequests.slice(0, 3).map(function (item) {
              return (
                <li key={item.id} className="contact-recent-item">
                  <span>
                    <strong>{item.ticketCode}</strong> · {item.topicLabel} ({item.estimatedQuantity})
                  </span>
                  <button
                    type="button"
                    className="btn-delete-contact"
                    aria-label={'Xóa phiếu ' + item.ticketCode}
                    onClick={function () {
                      handleDeleteRecentRequest(item.id);
                    }}
                  >
                    <i className="fa-regular fa-trash-can"></i>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
