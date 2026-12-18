import { useState } from 'react';
import { floatingIcons } from '../data/centerInfo';

function FloatingBadge({ item }) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className="float-badge glass"
      title={item.name}
      style={{
        left: `${item.left}%`,
        top: `${item.top}%`,
        animationDuration: `${item.duration}s`,
        animationDelay: `${item.delay}s`,
      }}
    >
      {failed ? (
        <span className="float-fallback" style={{ color: item.color }}>
          {item.label}
        </span>
      ) : (
        <img src={item.icon} alt={item.name} loading="lazy" onError={() => setFailed(true)} />
      )}
    </div>
  );
}

export default function FloatingIcons() {
  return (
    <div className="floating-layer" aria-hidden="true">
      {floatingIcons.map((item) => (
        <FloatingBadge key={item.name} item={item} />
      ))}
    </div>
  );
}
