import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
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
    <section id="quotes" className="section">
      <h2 className="section-title">
        Computer <span className="gradient-text">Wisdom</span>
      </h2>
      <p className="section-sub">Words from the people who shaped computing</p>

      <div className="quote-card glass">
        <div className="quote-mark">“</div>
        <p key={index} className="quote-text fade-in">
          {quote.text}
        </p>
        <p className="quote-author">— {quote.author}</p>

        <div className="quote-controls">
          <button className="icon-btn" onClick={() => dispatch(prevQuote())} aria-label="Previous quote">
            ‹
          </button>
          <button className="btn btn-ghost" onClick={() => dispatch(togglePause())}>
            {paused ? 'Resume' : 'Pause'}
          </button>
          <button className="icon-btn" onClick={() => dispatch(nextQuote())} aria-label="Next quote">
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
