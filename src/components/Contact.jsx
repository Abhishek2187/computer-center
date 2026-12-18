import { centerInfo, mapsUrl } from '../data/centerInfo';

export default function Contact() {
  const { address, phone, phoneTel } = centerInfo;

  return (
    <section id="contact" className="section">
      <h2 className="section-title">
        Visit &amp; <span className="gradient-text">Contact</span>
      </h2>
      <p className="section-sub">We would love to hear from you</p>

      <div className="contact-card glass">
        <div className="contact-item">
          <div className="contact-icon">📞</div>
          <div>
            <p className="label">Phone (tap to call)</p>
            <a href={`tel:${phoneTel}`}>{phone}</a>
          </div>
        </div>

        <div className="contact-item">
          <div className="contact-icon">📍</div>
          <div>
            <p className="label">Address</p>
            <p className="address">{address}</p>
            <a className="map-link" href={mapsUrl} target="_blank" rel="noreferrer">
              Open in Google Maps →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
