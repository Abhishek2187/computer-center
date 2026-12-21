import { useDispatch, useSelector } from 'react-redux';
import { Award, Image as ImageIcon, Medal, Trophy } from 'lucide-react';
import { topperHighlights, toppers2026 } from '../data/toppers';
import { photos } from '../data/photos';
import { setTopperFilter } from '../store/uiSlice';
import { openPhoto } from '../store/gallerySlice';

const FILTERS = [
  { id: 'all', label: 'All Achievers (16)' },
  { id: '95', label: '95%+ Distinction (6)' },
  { id: '90', label: '90%+ Merit (12)' },
];

export default function ToppersShowcase() {
  const dispatch = useDispatch();
  const activeFilter = useSelector((state) => state.ui.topperFilter);

  const visibleToppers = toppers2026.filter((student) => {
    if (activeFilter === '95') return student.score >= 95;
    if (activeFilter === '90') return student.score >= 90;
    return true;
  });

  return (
    <section id="results" className="section reveal-block">
      <div className="container">
        <div className="section-header-split">
          <div>
            <span className="eyebrow-pill champagne">
              <Trophy size={13} />
              2026 Academic Results
            </span>
            <h2 className="section-title" style={{ marginTop: 12 }}>
              Celebrating Our <span className="serif-accent">Class Toppers</span>
            </h2>
            <p className="section-lead" style={{ marginTop: 10 }}>
              Real scores earned by our 2026 batch through clear concepts, steady practice, and
              personal mentoring.
            </p>
          </div>

          <div className="stats-capsule liquid-glass" aria-label="2026 result summary">
            {topperHighlights.map((item, idx) => (
              <div key={item.label} className="capsule-group">
                <div className="capsule-item">
                  <span className="capsule-val">{item.value}</span>
                  <span className="capsule-lbl">{item.label}</span>
                </div>
                {idx < topperHighlights.length - 1 && <span className="capsule-divider" />}
              </div>
            ))}
          </div>
        </div>

        <div className="filter-toolbar">
          <div className="segmented-control" role="tablist" aria-label="Filter 2026 toppers">
            {FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={activeFilter === filter.id}
                className={`segment-btn ${activeFilter === filter.id ? 'active' : ''}`}
                onClick={() => dispatch(setTopperFilter(filter.id))}
              >
                {filter.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="btn btn-glass btn-sm"
            onClick={() => {
              const posterIndex = photos.findIndex((p) => p.id === 'toppers');
              dispatch(openPhoto(posterIndex >= 0 ? posterIndex : 0));
            }}
          >
            <ImageIcon size={15} />
            View Original 2026 Poster
          </button>
        </div>

        <div className="toppers-grid">
          {visibleToppers.map((student) => {
            const isTopScore = student.score >= 98;
            const Icon = isTopScore ? Trophy : student.score >= 94 ? Award : Medal;

            return (
              <article
                key={student.name}
                className={`topper-tile ${isTopScore ? 'is-gold' : ''}`}
              >
                <div className="topper-head">
                  <span className="topper-icon" aria-hidden="true">
                    <Icon size={17} />
                  </span>
                  <span className="topper-score">{student.scoreLabel}</span>
                </div>

                <div>
                  <div className="topper-name">{student.name}</div>
                  <div className="topper-tag">
                    {isTopScore ? 'Batch Highest · Class of 2026' : 'Class Toppers 2026'}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
