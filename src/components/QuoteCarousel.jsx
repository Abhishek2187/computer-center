import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { ChevronLeft, ChevronRight, Pause, Play, Quote } from 'lucide-react';
import { nextQuote, prevQuote, togglePause } from '../store/quotesSlice';
import { quotes } from '../data/quotes';

const ROTATE_EVERY_MS = 7000;

export default function QuoteCarousel() {
  const dispatch = useDispatch();
  const { index, paused } = useSelector((state) => state.quotes);

  // Auto-rotate through the quotes unless the visitor paused them.
  useEffect(() => {
    if (paused) return undefined;
    const timer = setInterval(() => dispatch(nextQuote()), ROTATE_EVERY_MS);
    return () => clearInterval(timer);
  }, [paused, dispatch]);

  const quote = quotes[index];

  return (
    <section id="quotes" className="section reveal-block">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow-pill">
            <Quote size={13} />
            Computing Perspectives
          </span>
          <h2 className="section-title">
            Computer <span className="serif-accent">Wisdom</span>
          </h2>
          <p className="section-lead">Words from pioneers who shaped modern computing.</p>
        </div>

        <div className="quote-panel liquid-glass-elevated">
          <span className="quote-icon-badge" aria-hidden="true">
            <Quote size={21} />
          </span>

          <blockquote key={index} className="quote-body">
            “{quote.text}”
          </blockquote>

          <p className="quote-author">— {quote.author}</p>

          <div className="quote-controls-bar">
            <button
              type="button"
              className="icon-btn"
              onClick={() => dispatch(prevQuote())}
              aria-label="Previous quote"
            >
              <ChevronLeft size={19} />
            </button>

            <div className="quote-dots" aria-hidden="true">
              {quotes.map((item, idx) => (
                <span
                  key={item.author + idx}
                  className={`quote-dot ${idx === index ? 'active' : ''}`}
                />
              ))}
            </div>

            <button
              type="button"
              className="btn btn-glass btn-sm"
              onClick={() => dispatch(togglePause())}
              aria-label={paused ? 'Resume auto-rotation' : 'Pause auto-rotation'}
            >
              {paused ? <Play size={14} /> : <Pause size={14} />}
              {paused ? 'Resume' : 'Pause'}
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={() => dispatch(nextQuote())}
              aria-label="Next quote"
            >
              <ChevronRight size={19} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
