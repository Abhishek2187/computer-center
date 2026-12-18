import { useDispatch } from 'react-redux';
import { openPhoto } from '../store/gallerySlice';
import { photos } from '../data/photos';
import Lightbox from './Lightbox';

export default function Gallery() {
  const dispatch = useDispatch();

  return (
    <section id="gallery" className="section">
      <h2 className="section-title">
        Photo <span className="gradient-text">Gallery</span>
      </h2>
      <p className="section-sub">Click any photo to view it larger</p>

      <div className="gallery-grid">
        {photos.map((photo, index) => (
          <button
            key={photo.id}
            className={`photo-card glass ${photo.isTeacher ? 'is-teacher' : ''}`}
            onClick={() => dispatch(openPhoto(index))}
          >
            <div className={`photo-frame ${photo.fit === 'contain' ? 'contain' : ''}`}>
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              {photo.isTeacher && <span className="teacher-badge">Ma'am ❤️</span>}
            </div>
            <span className="photo-caption">{photo.caption}</span>
          </button>
        ))}
      </div>

      <Lightbox />
    </section>
  );
}
