import bgStudio from '../assets/bg-studio.jpg';

// Full-screen fixed background studio photograph with an adaptive
// dark/light frosted scrim for high readability and 60 FPS scrolling.
export default function FloatingIcons() {
  return (
    <div className="ambient-canvas" aria-hidden="true">
      <img src={bgStudio} alt="" className="ambient-photo" decoding="async" />
      <div className="ambient-scrim" />
      <div className="ambient-grid" />
    </div>
  );
}
