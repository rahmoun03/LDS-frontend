import { useEffect, useState } from "react";

export default function SwipeHint() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const seen = localStorage.getItem("swipe_hint_seen");
    if (!seen) {
      setVisible(true);
    }
  }, []);

  const closeHint = () => {
    localStorage.setItem("swipe_hint_seen", "true");
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      onClick={closeHint}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm pointer-events-auto"
    >
      <div className="pointer-events-none flex flex-col items-center gap-6 text-white">
        
        {/* Gesture Animation */}
        <div className="relative w-40 h-16 overflow-hidden">
          <div className="absolute left-1/2 top-1/2 -translate-y-1/2 swipe-hand">
            👆
          </div>
        </div>

        {/* Text */}
        <div className="text-center space-y-1">
          <p className="text-lg font-semibold">
            Swipe left or right
          </p>
          <p className="text-sm text-white/80">
            Use your finger or mouse drag
          </p>
        </div>

        <p className="text-xs text-white/60">
          Tap anywhere to continue
        </p>
      </div>
    </div>
  );
}
