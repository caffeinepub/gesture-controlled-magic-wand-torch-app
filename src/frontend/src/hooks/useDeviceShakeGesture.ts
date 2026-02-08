import { useEffect, useState, useCallback } from 'react';

interface ShakeGestureConfig {
  enabled: boolean;
  onShake: () => void;
  threshold?: number;
  cooldown?: number;
}

type PermissionState = 'granted' | 'denied' | 'prompt' | 'unsupported';

export function useDeviceShakeGesture({
  enabled,
  onShake,
  threshold = 15,
  cooldown = 1000,
}: ShakeGestureConfig) {
  const [accelerationMagnitude, setAccelerationMagnitude] = useState(0);
  const [lastShake, setLastShake] = useState<Date | null>(null);
  const [permissionState, setPermissionState] = useState<PermissionState>('unsupported');
  const [lastShakeTime, setLastShakeTime] = useState(0);

  // Check if DeviceMotionEvent is supported
  useEffect(() => {
    if (typeof DeviceMotionEvent === 'undefined') {
      setPermissionState('unsupported');
      return;
    }

    // Check if permission API exists (iOS 13+)
    if (
      typeof (DeviceMotionEvent as any).requestPermission === 'function'
    ) {
      setPermissionState('prompt');
    } else {
      // Android or older iOS - permission is implicit
      setPermissionState('granted');
    }
  }, []);

  const requestPermission = useCallback(async () => {
    if (typeof (DeviceMotionEvent as any).requestPermission !== 'function') {
      return;
    }

    try {
      const response = await (DeviceMotionEvent as any).requestPermission();
      setPermissionState(response === 'granted' ? 'granted' : 'denied');
    } catch (error) {
      console.error('Error requesting motion permission:', error);
      setPermissionState('denied');
    }
  }, []);

  useEffect(() => {
    if (!enabled || permissionState !== 'granted') return;

    const handleMotion = (event: DeviceMotionEvent) => {
      const acc = event.accelerationIncludingGravity;
      if (!acc || acc.x === null || acc.y === null || acc.z === null) return;

      const magnitude = Math.sqrt(acc.x * acc.x + acc.y * acc.y + acc.z * acc.z);
      setAccelerationMagnitude(magnitude);

      const now = Date.now();
      if (magnitude > threshold && now - lastShakeTime > cooldown) {
        setLastShakeTime(now);
        setLastShake(new Date());
        onShake();
      }
    };

    window.addEventListener('devicemotion', handleMotion);

    return () => {
      window.removeEventListener('devicemotion', handleMotion);
    };
  }, [enabled, permissionState, onShake, threshold, cooldown, lastShakeTime]);

  return {
    accelerationMagnitude,
    lastShake,
    permissionState,
    requestPermission,
  };
}
