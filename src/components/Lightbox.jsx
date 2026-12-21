import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useDispatch, useSelector } from 'react-redux';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { closePhoto, openPhoto, stepPhoto } from '../store/gallerySlice';
import { photos } from '../data/photos';

export default function Lightbox() {
  const dispatch = useDispatch();
  const activeIndex = useSelector((state) => state.gallery.activeIndex);

  // Keyboard support: Esc closes, arrow keys move between photos.
  useEffect(() => {
    if (activeIndex === null) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event) => {
      if (event.key === 'Escape') dispatch(closePhoto());
      if (event.key === 'ArrowRight') dispatch(stepPhoto(1));
      if (event.key === 'ArrowLeft') dispatch(stepPhoto(-1));
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, dispatch]);

  if (activeIndex === null) return null;

  const photo = photos[activeIndex];

  return createPortal(
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={photo.caption}
      onClick={() => dispatch(closePhoto())}
    >
      <div
        className="lightbox-shell liquid-glass-elevated"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="lightbox-stage">
          <img src={photo.src} alt={photo.alt} decoding="async" />
        </div>

        <div className="lightbox-bar">
          <div className="lightbox-caption-wrap">
            <span className="lightbox-count">
              {activeIndex + 1} / {photos.length}
            </span>
            <span className="lightbox-caption">{photo.caption}</span>
          </div>

          <div className="lightbox-nav">
            <button
              type="button"
              className="icon-btn"
              onClick={() => dispatch(stepPhoto(-1))}
              aria-label="Previous photo"
            >
              <ChevronLeft size={19} />
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={() => dispatch(stepPhoto(1))}
              aria-label="Next photo"
            >
              <ChevronRight size={19} />
            </button>
          </div>
        </div>

        <div className="lightbox-thumbs" role="tablist" aria-label="Gallery thumbnails">
          {photos.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className={`lightbox-thumb ${idx === activeIndex ? 'active' : ''}`}
              onClick={() => dispatch(openPhoto(idx))}
              aria-label={`View ${item.caption}`}
            >
              <img src={item.src} alt="" decoding="async" />
            </button>
          ))}
        </div>
      </div>

      <button
        type="button"
        className="icon-btn lightbox-close"
        onClick={() => dispatch(closePhoto())}
        aria-label="Close photo"
      >
        <X size={19} />
      </button>
    </div>,
    document.body
  );
}
