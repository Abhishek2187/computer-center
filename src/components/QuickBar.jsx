import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle, MessageSquare, PhoneCall } from 'lucide-react';
import { centerInfo } from '../data/centerInfo';

export default function QuickBar() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById('home');
    if (!heroEl || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        setShowTop(!entries[0]?.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  const defaultSmsHref = `sms:${centerInfo.phoneTel}?body=${encodeURIComponent(
    'Hello Sneha di, I would like to inquire about classes at Computer Center.'
  )}`;

  return (
    <>
      {showTop && (
        <button
          type="button"
          className="scroll-top-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll back to top"
          title="Back to top"
        >
          <ArrowUp size={18} />
        </button>
      )}

      <div className="mobile-dock" aria-label="Quick contact actions">
        <a className="mobile-dock-btn primary" href={`tel:${centerInfo.phoneTel}`}>
          <PhoneCall size={15} />
          Call
        </a>
        <a className="mobile-dock-btn" href={defaultSmsHref}>
          <MessageSquare size={15} />
          Message
        </a>
        <a
          className="mobile-dock-btn whatsapp"
          href={`https://wa.me/${centerInfo.whatsappNumber}`}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={15} />
          WhatsApp
        </a>
      </div>
    </>
  );
}
