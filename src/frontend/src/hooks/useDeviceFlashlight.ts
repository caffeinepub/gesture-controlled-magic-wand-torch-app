import { useState, useCallback, useEffect } from 'react';

interface FlashlightState {
  isSupported: boolean;
  isEnabled: boolean;
  isLoading: boolean;
  error: string | null;
  permissionState: 'granted' | 'denied' | 'prompt' | 'unknown';
}

// Extend MediaTrackCapabilities to include torch
interface ExtendedMediaTrackCapabilities extends MediaTrackCapabilities {
  torch?: boolean;
}

// Extend MediaTrackConstraintSet to include torch
interface ExtendedMediaTrackConstraintSet extends MediaTrackConstraintSet {
  torch?: boolean;
}

export function useDeviceFlashlight() {
  const [state, setState] = useState<FlashlightState>({
    isSupported: false,
    isEnabled: false,
    isLoading: false,
    error: null,
    permissionState: 'unknown',
  });

  const [stream, setStream] = useState<MediaStream | null>(null);

  // Check support on mount
  useEffect(() => {
    const checkSupport = async () => {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        setState((prev) => ({ ...prev, isSupported: false }));
        return;
      }

      try {
        const devices = await navigator.mediaDevices.enumerateDevices();
        const hasCamera = devices.some((device) => device.kind === 'videoinput');
        setState((prev) => ({ ...prev, isSupported: hasCamera }));
      } catch {
        setState((prev) => ({ ...prev, isSupported: false }));
      }
    };

    checkSupport();
  }, []);

  const enableFlashlight = useCallback(async () => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));

    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'environment',
          advanced: [{ torch: true } as any],
        },
      });

      const track = mediaStream.getVideoTracks()[0];
      const capabilities = track.getCapabilities() as ExtendedMediaTrackCapabilities;

      if (!capabilities.torch) {
        throw new Error('Torch not supported on this device');
      }

      await track.applyConstraints({
        advanced: [{ torch: true } as ExtendedMediaTrackConstraintSet],
      });

      setStream(mediaStream);
      setState((prev) => ({
        ...prev,
        isEnabled: true,
        isLoading: false,
        permissionState: 'granted',
      }));
    } catch (error: any) {
      let errorMessage = 'Failed to enable flashlight';

      if (error.name === 'NotAllowedError') {
        errorMessage = 'Camera permission denied';
        setState((prev) => ({ ...prev, permissionState: 'denied' }));
      } else if (error.name === 'NotFoundError') {
        errorMessage = 'No camera found';
      } else if (error.message) {
        errorMessage = error.message;
      }

      setState((prev) => ({
        ...prev,
        isEnabled: false,
        isLoading: false,
        error: errorMessage,
      }));
    }
  }, []);

  const disableFlashlight = useCallback(() => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }

    setState((prev) => ({
      ...prev,
      isEnabled: false,
      error: null,
    }));
  }, [stream]);

  const toggleFlashlight = useCallback(
    async (enabled: boolean) => {
      if (enabled) {
        await enableFlashlight();
      } else {
        disableFlashlight();
      }
    },
    [enableFlashlight, disableFlashlight]
  );

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [stream]);

  return {
    ...state,
    toggleFlashlight,
  };
}
