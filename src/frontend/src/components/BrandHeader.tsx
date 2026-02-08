export default function BrandHeader() {
  return (
    <div className="flex items-center gap-3">
      <img
        src="/assets/generated/wand-icon.dim_256x256.png"
        alt="Magic Wand"
        className="w-10 h-10 object-contain"
        onError={(e) => {
          // Graceful fallback if image fails to load
          e.currentTarget.style.display = 'none';
        }}
      />
      <div>
        <h1 className="text-xl font-bold text-foreground">Magic Wand</h1>
        <p className="text-xs text-muted-foreground">Gesture-controlled torch</p>
      </div>
    </div>
  );
}
