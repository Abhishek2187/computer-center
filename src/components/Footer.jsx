import { ArrowUpRight, Heart, Sparkles } from 'lucide-react';
import { centerInfo, creatorPromo, navLinks } from '../data/centerInfo';

function GitHubIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.7 1.25 3.36.96.1-.74.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a10.95 10.95 0 0 1 5.77 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.7 5.39-5.27 5.68.42.36.79 1.06.79 2.14 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function CreatorCard({ person, accent = 'default' }) {
  const isPromo = accent === 'promo';

  return (
    <div className={`creator-card liquid-glass ${isPromo ? 'is-promo' : ''}`}>
      <div className="creator-head">
        <div className="creator-identity">
          {isPromo ? (
            <Sparkles size={14} className="creator-badge-icon" aria-hidden="true" />
          ) : (
            <Heart size={14} className="heart-icon" aria-label="love" />
          )}
          <span className="creator-name">{person.name}</span>
        </div>
        <span className={`promo-tag ${isPromo ? 'gold' : ''}`}>{person.role}</span>
      </div>

      {person.tagline && (
        <p className={`creator-tagline ${isPromo ? 'is-flex' : ''}`}>{person.tagline}</p>
      )}

      <div className="creator-links">
        <a
          className="social-pill"
          href={person.githubUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`${person.name} GitHub profile`}
        >
          <GitHubIcon />
          <span className="social-handle">{person.githubHandle}</span>
          <ArrowUpRight size={12} className="social-arrow" />
        </a>

        <a
          className="social-pill instagram"
          href={person.instagramUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`${person.name} Instagram profile`}
        >
          <InstagramIcon />
          <span className="social-handle">{person.instagramHandle}</span>
          <ArrowUpRight size={12} className="social-arrow" />
        </a>
      </div>
    </div>
  );
}

export default function Footer() {
  const { abhishek, anubhav } = creatorPromo;

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="footer-title">
              {centerInfo.name} · {centerInfo.teacher.nickname}
            </div>
            <p className="footer-sub">{centerInfo.address}</p>
          </div>

          <nav className="footer-links" aria-label="Footer navigation">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="creators-grid" aria-label="Website credits and promotion">
          <CreatorCard person={abhishek} />
          <CreatorCard person={anubhav} accent="promo" />
        </div>

        <div className="footer-bottom">
          <p className="made-by">
            Built by <strong>{abhishek.name}</strong> · Promoted &amp; Upgraded by{' '}
            <strong>{anubhav.name}</strong>
          </p>
          <small className="footer-copy">
            © {new Date().getFullYear()} {centerInfo.name} · {centerInfo.teacher.nickname}
          </small>
        </div>
      </div>
    </footer>
  );
}
