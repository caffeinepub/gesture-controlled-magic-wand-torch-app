import { useEffect, useRef, useState } from 'react';

interface FlickGestureConfig {
  enabled: boolean;
  onFlick: (direction: string) => void;
  threshold?: number;
  timeWindow?: number;
}

export function usePointerFlickGesture({
  enabled,
  onFlick,
  threshold = 100,
  timeWindow = 300,
}: FlickGestureConfig) {
  const [lastFlick, setLastFlick] = useState<string>('');
  const startPos = useRef<{ x: number; y: number; time: number } | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const handlePointerDown = (e: PointerEvent) => {
      startPos.current = {
        x: e.clientX,
        y: e.clientY,
        time: Date.now(),
      };
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!startPos.current) return;

      const deltaX = e.clientX - startPos.current.x;
      const deltaY = e.clientY - startPos.current.y;
      const deltaTime = Date.now() - startPos.current.time;

      if (deltaTime > timeWindow) {
        startPos.current = null;
        return;
      }

      const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

      if (distance >= threshold) {
        const angle = Math.atan2(deltaY, deltaX) * (180 / Math.PI);
        let direction = '';

        if (angle >= -45 && angle < 45) {
          direction = 'Right';
        } else if (angle >= 45 && angle < 135) {
          direction = 'Down';
        } else if (angle >= -135 && angle < -45) {
          direction = 'Up';
        } else {
          direction = 'Left';
        }

        setLastFlick(direction);
        onFlick(direction);
      }

      startPos.current = null;
    };

    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);

    return () => {
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [enabled, onFlick, threshold, timeWindow]);

  return { lastFlick };
}
