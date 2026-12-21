import studentsGroup from '../assets/students-group.jpg';

// Full-screen fixed background using the real classroom batch photograph
// behind an adaptive dark/light scrim for readability and 60 FPS scrolling.
export default function FloatingIcons() {
  return (
    <div className="ambient-canvas" aria-hidden="true">
      <img src={studentsGroup} alt="" className="ambient-photo" decoding="async" />
      <div className="ambient-scrim" />
      <div className="ambient-grid" />
    </div>
  );
}
