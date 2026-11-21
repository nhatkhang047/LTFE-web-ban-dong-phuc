import { useState } from 'react';
import { showroomLocationList, ShowroomLocation } from '@/mock';

export default function ShowroomMap() {
  const [selectedShowroomId, setSelectedShowroomId] = useState<string>('hanoi');

  let activeLocation: ShowroomLocation = showroomLocationList[0];
  for (let index = 0; index < showroomLocationList.length; index++) {
    if (showroomLocationList[index].id === selectedShowroomId) {
      activeLocation = showroomLocationList[index];
      break;
    }
  }

  function handleSelectShowroom(id: string) {
    setSelectedShowroomId(id);
  }

  return (
    <div id="showroom-map" className="showroom-map-card">
      <div className="showroom-card-header">
        <div>
          <span className="showroom-badge">HỆ THỐNG TRỤ SỞ & SHOWROOM</span>
          <h3 className="showroom-heading">Địa điểm trải nghiệm mẫu áo thực tế</h3>
          <p className="showroom-subheading">
            Quý khách có thể ghé thăm trực tiếp văn phòng và showroom của chúng tôi để sờ chất vải, xem form áo mẫu và trao đổi trực tiếp với thợ may
          </p>
        </div>

        <div className="showroom-city-pills">
          {showroomLocationList.map(function (location) {
            let pillClass = 'city-pill-btn';
            if (location.id === selectedShowroomId) {
              pillClass = 'city-pill-btn active';
            }

            return (
              <button
                key={location.id}
                type="button"
                className={pillClass}
                onClick={function () {
                  handleSelectShowroom(location.id);
                }}
              >
                <i className="fa-solid fa-location-dot"></i>
                <span>{location.city}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="showroom-body-grid">
        <div className="location-detail-box">
          <h4 className="location-title">{activeLocation.name}</h4>

          <div className="location-meta-list">
            <div className="meta-row">
              <i className="fa-solid fa-map-location-dot"></i>
              <div>
                <span className="meta-label">ĐỊA CHỈ:</span>
                <p className="meta-text">{activeLocation.address}</p>
              </div>
            </div>

            <div className="meta-row">
              <i className="fa-solid fa-phone"></i>
              <div>
                <span className="meta-label">ĐIỆN THOẠI SHOWROOM:</span>
                <p className="meta-text">{activeLocation.phone}</p>
              </div>
            </div>

            <div className="meta-row">
              <i className="fa-regular fa-envelope"></i>
              <div>
                <span className="meta-label">EMAIL TIẾP NHẬN:</span>
                <p className="meta-text">{activeLocation.email}</p>
              </div>
            </div>

            <div className="meta-row">
              <i className="fa-regular fa-clock"></i>
              <div>
                <span className="meta-label">GIỜ LÀM VIỆC:</span>
                <p className="meta-text">{activeLocation.openingHours}</p>
              </div>
            </div>
          </div>

          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(activeLocation.address)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-open-google-maps"
          >
            <i className="fa-solid fa-diamond-turn-right"></i>
            <span>Chỉ đường trên Google Maps</span>
          </a>
        </div>

        <div className="location-map-frame">
          <iframe
            title={activeLocation.name}
            src={activeLocation.mapEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
}

