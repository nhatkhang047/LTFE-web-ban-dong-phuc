import { useState } from 'react';
import { contactFaqList } from '@/mock';

export default function ContactFaq() {
  const [openFaqId, setOpenFaqId] = useState<number | null>(1);

  function handleToggleFaq(id: number) {
    if (openFaqId === id) {
      setOpenFaqId(null);
    } else {
      setOpenFaqId(id);
    }
  }

  return (
    <div className="contact-faq-section">
      <div className="faq-section-header">
        <span className="faq-badge">HỎI ĐÁP NHANH</span>
        <h3 className="faq-heading">Các câu hỏi thường gặp khi đặt may</h3>
        <p className="faq-subheading">
          Giải đáp các thắc mắc phổ biến về quy trình đặt hàng, may mẫu thử, thời gian sản xuất và chính sách bảo hành tại xưởng VERDE
        </p>
      </div>

      <div className="faq-accordion-list">
        {contactFaqList.map(function (faq) {
          const isOpen = openFaqId === faq.id;

          let itemClass = 'faq-accordion-item';
          if (isOpen) {
            itemClass = 'faq-accordion-item open';
          }

          let iconClass = 'fa-solid fa-plus';
          if (isOpen) {
            iconClass = 'fa-solid fa-minus';
          }

          return (
            <div key={faq.id} className={itemClass}>
              <button
                type="button"
                className="faq-question-btn"
                onClick={function () {
                  handleToggleFaq(faq.id);
                }}
              >
                <span className="question-title">{faq.question}</span>
                <span className="toggle-icon-wrap">
                  <i className={iconClass}></i>
                </span>
              </button>

              {isOpen ? (
                <div className="faq-answer-pane">
                  <p className="answer-text">{faq.answer}</p>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

