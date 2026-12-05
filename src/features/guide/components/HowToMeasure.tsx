import { measureStepList } from '@/mock';

export default function HowToMeasure() {
  return (
    <div className="how-to-measure-card">
      <div className="section-title-row">
        <i className="fa-solid fa-tape"></i>
        <div>
          <h3 className="section-heading">Hướng dẫn cách lấy số đo chuẩn xác</h3>
          <p className="section-subheading">4 bước tự đo kích cỡ tại nhà hoặc văn phòng bằng thước dây mềm</p>
        </div>
      </div>

      <div className="steps-grid">
        {measureStepList.map(function (step) {
          return (
            <div key={step.stepNumber} className="step-card">
              <div className="step-header">
                <span className="step-badge">Bước 0{step.stepNumber}</span>
                <div className="step-icon-circle">
                  <i className={step.iconClass}></i>
                </div>
              </div>

              <h4 className="step-title">{step.title}</h4>
              <p className="step-description">{step.description}</p>
            </div>
          );
        })}
      </div>

      <div className="measuring-tips-box">
        <div className="tips-badge">
          <i className="fa-regular fa-lightbulb"></i>
          <span>Lời khuyên từ thợ may xưởng VERDE</span>
        </div>
        <p className="tips-content">
          Để có số đo chính xác nhất, bạn nên mặc quần áo mỏng nhẹ (như áo thun lót), đứng thẳng người tự nhiên, thả lỏng hai vai và thở đều. Không nên siết thước quá chặt hoặc để thước dây bị võng chùng.
        </p>
      </div>
    </div>
  );
}

