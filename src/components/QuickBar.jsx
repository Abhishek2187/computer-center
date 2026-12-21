import { useEffect, useState } from 'react';
import { ArrowUp, MessageCircle, Navigation, PhoneCall } from 'lucide-react';
import { centerInfo, mapsUrl } from '../data/centerInfo';

export default function QuickBar() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 520);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
        <a
          className="mobile-dock-btn whatsapp"
          href={`https://wa.me/${centerInfo.whatsappNumber}`}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={15} />
          WhatsApp
        </a>
        <a className="mobile-dock-btn" href={mapsUrl} target="_blank" rel="noreferrer">
          <Navigation size={15} />
          Map
        </a>
      </div>
    </>
  );
}
