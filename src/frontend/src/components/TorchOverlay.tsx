interface TorchOverlayProps {
  isOn: boolean;
  intensity: number;
  x: number;
  y: number;
}

export default function TorchOverlay({ isOn, intensity, x, y }: TorchOverlayProps) {
  if (!isOn) {
    return (
      <div className="fixed inset-0 bg-black/60 pointer-events-none transition-opacity duration-500" />
    );
  }

  const size = 200 + (intensity / 100) * 400;
  const opacity = 0.3 + (intensity / 100) * 0.5;

  return (
    <div className="fixed inset-0 pointer-events-none">
      {/* Vignette overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Light cone */}
      <div
        className="absolute transition-all duration-100 ease-out"
        style={{
          left: `${x * 100}%`,
          top: `${y * 100}%`,
          transform: 'translate(-50%, -50%)',
          width: `${size}px`,
          height: `${size}px`,
          background: `radial-gradient(circle, 
            oklch(0.95 0.15 60 / ${opacity}) 0%, 
            oklch(0.85 0.12 50 / ${opacity * 0.7}) 20%,
            oklch(0.75 0.08 45 / ${opacity * 0.4}) 40%,
            transparent 70%)`,
          filter: 'blur(20px)',
          pointerEvents: 'none',
        }}
      />

      {/* Center glow */}
      <div
        className="absolute transition-all duration-100 ease-out"
        style={{
          left: `${x * 100}%`,
          top: `${y * 100}%`,
          transform: 'translate(-50%, -50%)',
          width: `${size * 0.3}px`,
          height: `${size * 0.3}px`,
          background: `radial-gradient(circle, 
            oklch(0.98 0.18 55 / ${opacity * 1.2}) 0%, 
            transparent 60%)`,
          filter: 'blur(10px)',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}
