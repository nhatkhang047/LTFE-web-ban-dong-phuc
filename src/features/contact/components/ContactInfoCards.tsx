import { contactChannelList } from '@/mock';

export default function ContactInfoCards() {
  return (
    <div className="contact-channels-grid">
      {contactChannelList.map(function (channel) {
        return (
          <div key={channel.id} className="contact-channel-card">
            <div className="channel-card-top">
              <div className="channel-icon-box">
                <i className={channel.iconClass}></i>
              </div>
              <span className="channel-badge">{channel.badgeText}</span>
            </div>

            <h3 className="channel-title">{channel.title}</h3>
            <p className="channel-subtitle">{channel.subtitle}</p>
            <strong className="channel-value">{channel.value}</strong>

            <a
              href={channel.actionLink}
              className="channel-action-btn"
              target={channel.actionLink.startsWith('http') ? '_blank' : undefined}
              rel={channel.actionLink.startsWith('http') ? 'noopener noreferrer' : undefined}
            >
              <span>{channel.actionText}</span>
              <i className="fa-solid fa-arrow-right"></i>
            </a>
          </div>
        );
      })}
    </div>
  );
}

