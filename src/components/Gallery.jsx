import { useDispatch } from 'react-redux';
import { Camera, Heart, Maximize2 } from 'lucide-react';
import { openPhoto } from '../store/gallerySlice';
import { photos } from '../data/photos';
import Lightbox from './Lightbox';

export default function Gallery() {
  const dispatch = useDispatch();

  return (
    <section id="gallery" className="section reveal-block">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow-pill sapphire">
            <Camera size={13} />
            Inside the Classroom
          </span>
          <h2 className="section-title">
            Photo <span className="serif-accent">Gallery</span>
          </h2>
          <p className="section-lead">
            Celebrations, batch moments, 2026 topper milestones, and Sneha di. Select any photo to
            view full size.
          </p>
        </div>

        <div className="gallery-grid">
          {photos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              className={`photo-card liquid-glass interactive-glass ${
                photo.isTeacher ? 'is-teacher' : ''
              }`}
              onClick={() => dispatch(openPhoto(index))}
            >
              <div
                className={`photo-frame ${photo.fit === 'contain' ? 'contain' : ''} ${
                  photo.isTeacher ? 'is-portrait' : ''
                }`}
              >
                <img src={photo.src} alt={photo.alt} loading="lazy" />

                <span className={`photo-tag ${photo.isTeacher ? 'teacher' : ''}`}>
                  {photo.isTeacher && <Heart size={12} fill="currentColor" />}
                  {photo.isTeacher ? "Ma'am" : photo.tag}
                </span>

                <span className="photo-expand" aria-hidden="true">
                  <Maximize2 size={14} />
                </span>
              </div>

              <div className="photo-meta">
                <span className="photo-caption">{photo.caption}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      <Lightbox />
    </section>
  );
}
