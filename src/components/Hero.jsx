import { useDispatch } from 'react-redux';
import {
  ArrowUpRight,
  Award,
  MapPin,
  MessageSquare,
  Navigation,
  PhoneCall,
} from 'lucide-react';
import { centerInfo, mapsUrl } from '../data/centerInfo';
import { photos } from '../data/photos';
import { openPhoto } from '../store/gallerySlice';

export default function Hero() {
  const dispatch = useDispatch();
  const { teacher, phoneTel } = centerInfo;
  const groupIndex = Math.max(0, photos.findIndex((p) => p.id === 'group'));
  const groupPhoto = photos[groupIndex];
  const toppersIndex = Math.max(0, photos.findIndex((p) => p.id === 'toppers'));
  const toppersPhoto = photos[toppersIndex];

  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div className="hero-content">
          <span className="eyebrow-pill sapphire">
            <MapPin size={13} />
            Ahiritola, Beniatola · Kolkata 700005
          </span>

          <h1 className="hero-title">
            Learn Computers With{' '}
            <span className="serif-accent">Clarity &amp; Confidence.</span>
          </h1>

          <p className="hero-subtitle">
            Dedicated computer classes for <strong>Class 11–12 Computer Application</strong> and{' '}
            <strong>B.Com computer subjects</strong>—where theory is taught step by step through
            practical examples.
          </p>

          <p className="hero-mentor-line">
            Guided personally by <strong>{teacher.name}</strong> ({teacher.nickname})
          </p>

          <div className="hero-actions">
            <a className="btn btn-pearl" href={`tel:${phoneTel}`}>
              <PhoneCall size={17} />
              Call {teacher.nickname}
            </a>
            <a className="btn btn-glass" href="#inquiry">
              <MessageSquare size={17} />
              Quick Inquiry
            </a>
            <a className="btn btn-glass" href={mapsUrl} target="_blank" rel="noreferrer">
              <Navigation size={16} />
              Directions
            </a>
          </div>

          <div className="hero-proof-strip" aria-label="2026 academic highlights">
            <div className="proof-stat">
              <span className="proof-value gold">98.3%</span>
              <span className="proof-label">Highest score in 2026 batch</span>
            </div>
            <div className="proof-stat">
              <span className="proof-value">12 / 16</span>
              <span className="proof-label">Featured toppers at 90%+</span>
            </div>
            <div className="proof-stat">
              <span className="proof-value">XI–XII &amp; B.Com</span>
              <span className="proof-label">Focused academic batches</span>
            </div>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-frame liquid-glass-elevated">
            <div className="hero-portrait-wrap">
              <img
                src={groupPhoto.src}
                alt={groupPhoto.alt}
                className="hero-portrait-img hero-group-img"
                decoding="async"
              />
              <div className="hero-portrait-scrim" />

              <span className="hero-portrait-badge">
                <Award size={14} />
                Class of 2026 · 98.3% Top Score
              </span>

              <div className="hero-portrait-overlay">
                <div>
                  <div className="hero-portrait-name">
                    {teacher.name} ({teacher.nickname})
                  </div>
                  <div className="hero-portrait-role">
                    Classroom Batch · {centerInfo.locality}
                  </div>
                </div>
                <a
                  href="#teacher"
                  className="icon-btn"
                  aria-label="View mentor profile"
                  title="Meet Sneha di"
                >
                  <ArrowUpRight size={17} />
                </a>
              </div>
            </div>

            <button
              type="button"
              className="hero-mini-chip"
              onClick={() => dispatch(openPhoto(toppersIndex))}
            >
              <span className="hero-mini-left">
                <img
                  src={toppersPhoto.src}
                  alt={toppersPhoto.alt}
                  className="hero-mini-thumb"
                  decoding="async"
                />
                <span className="hero-mini-copy">
                  <span className="hero-mini-title">2026 Class Toppers Poster</span>
                  <span className="hero-mini-sub">12 achievers scored 90%+ · Click to inspect</span>
                </span>
              </span>
              <ArrowUpRight size={17} color="#94a3b8" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
