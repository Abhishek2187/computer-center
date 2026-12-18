import { centerInfo, mapsUrl } from '../data/centerInfo';

export default function Hero() {
  const { teacher, tagline, phoneTel } = centerInfo;

  return (
    <section id="home" className="hero">
      <div className="hero-card glass">
        <p className="eyebrow">Welcome to</p>
        <h1>
          Computer <span className="gradient-text">Center</span>
        </h1>
        <p className="tagline">{tagline}</p>
        <p className="hero-teacher">
          Guided by <strong>{teacher.name}</strong> <span>({teacher.nickname})</span>
        </p>

        <div className="hero-actions">
          <a className="btn btn-primary" href={`tel:${phoneTel}`}>
            📞 Call {teacher.nickname}
          </a>
          <a className="btn btn-ghost" href={mapsUrl} target="_blank" rel="noreferrer">
            📍 Get directions
          </a>
        </div>
      </div>
    </section>
  );
}
