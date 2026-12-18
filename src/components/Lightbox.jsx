import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { closePhoto, stepPhoto } from '../store/gallerySlice';
import { photos } from '../data/photos';

export default function Lightbox() {
  const dispatch = useDispatch();
  const activeIndex = useSelector((state) => state.gallery.activeIndex);

  // Keyboard support: Esc closes, arrow keys move between photos.
  useEffect(() => {
    if (activeIndex === null) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') dispatch(closePhoto());
      if (event.key === 'ArrowRight') dispatch(stepPhoto(1));
      if (event.key === 'ArrowLeft') dispatch(stepPhoto(-1));
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, dispatch]);

  if (activeIndex === null) return null;

  const photo = photos[activeIndex];

  return (
    <div className="lightbox" role="dialog" aria-modal="true" onClick={() => dispatch(closePhoto())}>
      <div className="lightbox-inner glass" onClick={(event) => event.stopPropagation()}>
        <img src={photo.src} alt={photo.alt} />
        <div className="lightbox-controls">
          <button className="icon-btn" onClick={() => dispatch(stepPhoto(-1))} aria-label="Previous photo">
            ‹
          </button>
          <span className="lightbox-caption">{photo.caption}</span>
          <button className="icon-btn" onClick={() => dispatch(stepPhoto(1))} aria-label="Next photo">
            ›
          </button>
        </div>
      </div>

      <button
        className="icon-btn lightbox-close"
        onClick={() => dispatch(closePhoto())}
        aria-label="Close photo"
      >
        ✕
      </button>
    </div>
  );
}
