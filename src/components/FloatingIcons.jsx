// Clean GPU-friendly static radial depth canvas (zero animated blur(90px) layers)
// so scrolling stays silky-smooth at 60 FPS across laptops and phones.
export default function FloatingIcons() {
  return (
    <div className="ambient-canvas" aria-hidden="true">
      <div className="ambient-grid" />
    </div>
  );
}
