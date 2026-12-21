import { useDispatch } from 'react-redux';
import {
  ArrowRight,
  CheckCircle2,
  Megaphone,
  MessageCircle,
  PhoneCall,
} from 'lucide-react';
import promoCoding from '../assets/promo-coding.jpg';
import promoCommerce from '../assets/promo-commerce.jpg';
import { centerInfo } from '../data/centerInfo';
import { setActiveCourse } from '../store/uiSlice';

const AD_CARDS = [
  {
    id: 'class-11-12',
    image:
      'https://images.unsplash.com/photo-1508830524289-0adcbe822b40?auto=format&fit=crop&w=1000&q=80',
    fallbackImage: promoCoding,
    imageAlt: 'Laptop displaying computer code beside pens on a study desk for Class 11–12 learners',
    eyebrow: 'Admissions Open',
    level: 'Class 11 & 12',
    headline: 'Master Computer Application With Real Clarity',
    summary:
      'Step-by-step guidance from computer fundamentals to practical problem solving—built to help students score high without rote memorization.',
    highlights: ['98.3% Top Score in 2026', 'Theory + Practical Examples', 'Personal Doubt Clearing'],
    ctaLabel: 'Join Class 11–12 Batch',
  },
  {
    id: 'bcom',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80',
    fallbackImage: promoCommerce,
    imageAlt: 'Laptop screen displaying business charts, metrics, and commerce analytics tables',
    eyebrow: 'Undergraduate Batch',
    level: 'B.Com Computer',
    headline: 'Practical Computer & IT Skills for Commerce',
    summary:
      'Turn spreadsheets, databases, and business IT concepts into practical confidence for semester exams, viva, and everyday use.',
    highlights: ['Spreadsheets & DBMS Focus', 'Commerce-Aligned Teaching', 'Ahiritola Classroom'],
    ctaLabel: 'Join B.Com Batch',
  },
];

export default function PromoShowcase() {
  const dispatch = useDispatch();

  const handleInquire = (courseId) => {
    dispatch(setActiveCourse(courseId));
    const inquiryEl = document.getElementById('inquiry');
    if (inquiryEl) {
      inquiryEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="promotions" className="section reveal-block">
      <div className="container">
        <div className="section-header-split">
          <div>
            <span className="eyebrow-pill champagne">
              <Megaphone size={13} />
              Admissions Spotlight
            </span>
            <h2 className="section-title" style={{ marginTop: 12 }}>
              Ready to <span className="serif-accent">Start Learning</span>?
            </h2>
            <p className="section-lead" style={{ marginTop: 10 }}>
              Choose your academic track at Computer Center, Ahiritola and connect directly with{' '}
              {centerInfo.teacher.nickname}.
            </p>
          </div>
        </div>

        <div className="promo-grid">
          {AD_CARDS.map((card) => (
            <article key={card.id} className="promo-ad-card liquid-glass-elevated interactive-glass">
              <div className="promo-media-wrap">
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  className="promo-media-img"
                  decoding="async"
                  onError={(event) => {
                    if (event.currentTarget.dataset.fallbackApplied) return;
                    event.currentTarget.dataset.fallbackApplied = '1';
                    event.currentTarget.src = card.fallbackImage;
                  }}
                />
                <div className="promo-media-scrim" />
                <div className="promo-media-badges">
                  <span className="promo-badge-open">{card.eyebrow}</span>
                  <span className="promo-badge-level">{card.level}</span>
                </div>
              </div>

              <div className="promo-body">
                <h3 className="promo-headline">{card.headline}</h3>
                <p className="promo-summary">{card.summary}</p>

                <ul className="promo-highlights">
                  {card.highlights.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={14} className="course-check" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="promo-actions">
                  <button
                    type="button"
                    className="btn btn-pearl btn-sm"
                    onClick={() => handleInquire(card.id)}
                  >
                    {card.ctaLabel}
                    <ArrowRight size={15} />
                  </button>

                  <a
                    className="btn btn-glass btn-sm"
                    href={`tel:${centerInfo.phoneTel}`}
                  >
                    <PhoneCall size={14} />
                    Call
                  </a>

                  <a
                    className="btn btn-glass btn-sm"
                    href={`https://wa.me/${centerInfo.whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle size={14} />
                    WhatsApp
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
