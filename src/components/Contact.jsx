import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  MessageSquare,
  Navigation,
  PhoneCall,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { centerInfo, getMapsEmbedUrl, mapsUrl } from '../data/centerInfo';
import { toggleFaq } from '../store/uiSlice';

const COURSE_OPTIONS = {
  'class-11-12': 'Class 11–12 · Computer Application',
  bcom: 'B.Com · Computer Subjects',
};

const QUICK_PROMPTS = [
  'Please share upcoming batch timings and admission steps.',
  'I would like to inquire about Class 11–12 Computer Application.',
  'Looking for B.Com computer subject batch details.',
];

const DEFAULT_INQUIRY_NOTE = 'Could you please share upcoming batch timings and admission details?';

export default function Contact() {
  const dispatch = useDispatch();
  const activeCourseId = useSelector((state) => state.ui.activeCourseId);
  const openFaqId = useSelector((state) => state.ui.openFaqId);

  const { address, locality, phone, phoneTel, whatsappNumber, faqs } = centerInfo;

  const [studentName, setStudentName] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(
    COURSE_OPTIONS[activeCourseId] || COURSE_OPTIONS['class-11-12']
  );
  const [note, setNote] = useState(DEFAULT_INQUIRY_NOTE);
  const [copiedKey, setCopiedKey] = useState(null);
  const [satelliteView, setSatelliteView] = useState(false);
  const [mapReady, setMapReady] = useState(false);
  const mapWrapRef = useRef(null);

  useEffect(() => {
    const node = mapWrapRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setMapReady(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setMapReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: '450px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (COURSE_OPTIONS[activeCourseId]) {
      setSelectedCourse(COURSE_OPTIONS[activeCourseId]);
    }
  }, [activeCourseId]);

  const handleCopy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2200);
    } catch {
      // Clipboard API unavailable in restricted contexts; fail gracefully.
    }
  };

  const formattedMessage = [
    'Hello Sneha di,',
    studentName.trim()
      ? `My name is ${studentName.trim()}.`
      : 'I would like to inquire about classes at Computer Center.',
    `Course: ${selectedCourse}`,
    note.trim() || DEFAULT_INQUIRY_NOTE,
  ].join('\n');

  const smsHref = `sms:${phoneTel}?body=${encodeURIComponent(formattedMessage)}`;
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    formattedMessage
  )}`;

  const handleFormSubmit = (event) => {
    event.preventDefault();
    window.location.href = smsHref;
  };

  return (
    <section id="contact" className="section reveal-block">
      <div className="container">
        <div className="section-header">
          <span className="eyebrow-pill sapphire">
            <MapPin size={13} />
            Visit &amp; Admissions
          </span>
          <h2 className="section-title">
            Connect With <span className="serif-accent">Computer Center</span>
          </h2>
          <p className="section-lead">
            Call directly, message Sneha di’s personal SMS inbox by default, or use WhatsApp
            anytime.
          </p>
        </div>

        <div className="contact-layout">
          <div className="contact-stack">
            <div className="info-panel liquid-glass">
              <div className="info-row">
                <span className="info-icon" aria-hidden="true">
                  <PhoneCall size={20} />
                </span>
                <div className="info-body">
                  <p className="info-label">Phone &amp; Personal Message (Tap to Call)</p>
                  <a className="info-phone-link" href={`tel:${phoneTel}`}>
                    {phone}
                  </a>
                  <div className="info-actions">
                    <a className="copy-pill" href={smsHref}>
                      <MessageSquare size={14} />
                      Personal Message
                    </a>
                    <a
                      className="copy-pill"
                      href={`https://wa.me/${whatsappNumber}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MessageCircle size={14} />
                      WhatsApp
                    </a>
                    <button
                      type="button"
                      className={`copy-pill ${copiedKey === 'phone' ? 'copied' : ''}`}
                      onClick={() => handleCopy('phone', phone)}
                    >
                      {copiedKey === 'phone' ? <Check size={14} /> : <Copy size={14} />}
                      {copiedKey === 'phone' ? 'Number Copied' : 'Copy Number'}
                    </button>
                  </div>
                </div>
              </div>

              <div className="info-row">
                <span className="info-icon" aria-hidden="true">
                  <MapPin size={20} />
                </span>
                <div className="info-body">
                  <p className="info-label">{locality}</p>
                  <p className="info-address">{address}</p>
                  <div className="info-actions">
                    <a
                      className="copy-pill"
                      href={mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <ExternalLink size={14} />
                      Open in Google Maps
                    </a>
                    <button
                      type="button"
                      className={`copy-pill ${copiedKey === 'address' ? 'copied' : ''}`}
                      onClick={() => handleCopy('address', address)}
                    >
                      {copiedKey === 'address' ? <Check size={14} /> : <Copy size={14} />}
                      {copiedKey === 'address' ? 'Address Copied' : 'Copy Address'}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="faq-panel liquid-glass">
              <h3 className="faq-heading">Frequently Asked Questions</h3>
              <div className="faq-list">
                {faqs.map((item) => {
                  const isOpen = openFaqId === item.id;
                  return (
                    <div key={item.id} className={`faq-item ${isOpen ? 'open' : ''}`}>
                      <button
                        type="button"
                        className="faq-trigger"
                        aria-expanded={isOpen}
                        onClick={() => dispatch(toggleFaq(item.id))}
                      >
                        <span>{item.question}</span>
                        <ChevronDown size={17} className="faq-chevron" />
                      </button>
                      {isOpen && <p className="faq-answer">{item.answer}</p>}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div id="inquiry" className="inquiry-panel liquid-glass-elevated">
            <div className="inquiry-header">
              <h3>Quick Admission Inquiry</h3>
              <p>
                Default sends directly to Sneha di’s personal message box (SMS)—or choose WhatsApp
                below.
              </p>
            </div>

            <form className="inquiry-form" onSubmit={handleFormSubmit}>
              <div className="field-group">
                <label className="field-label" htmlFor="student-name">
                  Student or Parent Name
                </label>
                <input
                  id="student-name"
                  type="text"
                  className="glass-input"
                  placeholder="Enter your name"
                  value={studentName}
                  onChange={(event) => setStudentName(event.target.value)}
                />
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="course-select">
                  Course / Batch Interest
                </label>
                <select
                  id="course-select"
                  className="glass-select"
                  value={selectedCourse}
                  onChange={(event) => setSelectedCourse(event.target.value)}
                >
                  <option value={COURSE_OPTIONS['class-11-12']}>
                    {COURSE_OPTIONS['class-11-12']}
                  </option>
                  <option value={COURSE_OPTIONS.bcom}>
                    {COURSE_OPTIONS.bcom}
                  </option>
                </select>
              </div>

              <div className="field-group">
                <label className="field-label" htmlFor="inquiry-note">
                  Message or Question
                </label>
                <textarea
                  id="inquiry-note"
                  rows={3}
                  className="glass-textarea"
                  placeholder="Ask about batch timings, class days, or admission..."
                  value={note}
                  onChange={(event) => setNote(event.target.value)}
                />
                <div className="starter-chips" aria-label="Quick message templates">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      className="starter-chip"
                      onClick={() => setNote(prompt)}
                    >
                      + {prompt.slice(0, 32)}…
                    </button>
                  ))}
                </div>
              </div>

              <div className="inquiry-actions">
                <a className="btn btn-pearl" href={smsHref}>
                  <Send size={16} />
                  Send Personal Message
                </a>

                <a
                  className="btn btn-emerald"
                  href={whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={16} />
                  Otherwise via WhatsApp
                </a>

                <button
                  type="button"
                  className="btn btn-glass"
                  onClick={() => handleCopy('inquiry', formattedMessage)}
                >
                  {copiedKey === 'inquiry' ? <Check size={16} /> : <Copy size={16} />}
                  {copiedKey === 'inquiry' ? 'Message Copied!' : 'Copy Message'}
                </button>
              </div>

              <p className="inquiry-note">
                <ShieldCheck size={14} />
                Default opens Sneha di’s personal SMS message box ({phone}), or use WhatsApp.
              </p>
            </form>
          </div>
        </div>

        {/* Live Interactive Map Panel */}
        <div id="live-map" className="map-panel liquid-glass-elevated">
          <div className="map-header">
            <div className="map-title-group">
              <span className="live-badge">
                <span className="live-dot" aria-hidden="true" />
                Live Map Location
              </span>
              <h3 className="map-heading">{locality}</h3>
              <p className="map-address">{address}</p>
            </div>

            <div className="map-controls">
              <div className="segmented-control" role="group" aria-label="Map view style">
                <button
                  type="button"
                  className={`segment-btn ${!satelliteView ? 'active' : ''}`}
                  onClick={() => setSatelliteView(false)}
                >
                  Street Map
                </button>
                <button
                  type="button"
                  className={`segment-btn ${satelliteView ? 'active' : ''}`}
                  onClick={() => setSatelliteView(true)}
                >
                  Satellite
                </button>
              </div>

              <a className="btn btn-pearl btn-sm" href={mapsUrl} target="_blank" rel="noreferrer">
                <Navigation size={14} />
                Get Directions
              </a>
            </div>
          </div>

          <div ref={mapWrapRef} className="map-frame-wrap">
            {mapReady ? (
              <iframe
                title="Computer Center Live Map — 102 Nimu Goswami Ln, Ahiritola, Kolkata"
                src={getMapsEmbedUrl(satelliteView)}
                className="map-iframe"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <div className="map-placeholder">
                <MapPin size={22} />
                <p>Loading Ahiritola Live Map…</p>
                <button
                  type="button"
                  className="btn btn-glass btn-sm"
                  onClick={() => setMapReady(true)}
                >
                  Load Map Now
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
