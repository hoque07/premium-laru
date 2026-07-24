export function AnimatedBackground() {
  return (
    <div className="floating-laru-layer" aria-hidden="true">
      {Array.from({ length: 8 }, (_, index) => (
        <span key={index} className={`floating-laru floating-laru-${index + 1}`} />
      ))}
      {Array.from({ length: 12 }, (_, index) => (
        <span key={`seed-${index}`} className={`floating-seed floating-seed-${index + 1}`} />
      ))}
    </div>
  );
}
