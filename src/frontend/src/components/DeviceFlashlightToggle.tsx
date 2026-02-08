import { useEffect } from 'react';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Flashlight, AlertCircle } from 'lucide-react';
import { useDeviceFlashlight } from '../hooks/useDeviceFlashlight';

interface DeviceFlashlightToggleProps {
  enabled: boolean;
  torchOn: boolean;
  onEnabledChange: (enabled: boolean) => void;
}

export default function DeviceFlashlightToggle({
  enabled,
  torchOn,
  onEnabledChange,
}: DeviceFlashlightToggleProps) {
  const { isSupported, isEnabled, isLoading, error, toggleFlashlight } = useDeviceFlashlight();

  // Sync flashlight state with torch state when enabled
  useEffect(() => {
    if (enabled && isSupported) {
      toggleFlashlight(torchOn);
    }
  }, [enabled, torchOn, isSupported, toggleFlashlight]);

  // Disable flashlight when toggle is turned off
  useEffect(() => {
    if (!enabled && isEnabled) {
      toggleFlashlight(false);
    }
  }, [enabled, isEnabled, toggleFlashlight]);

  if (!isSupported) {
    return (
      <Alert variant="destructive" className="text-xs">
        <AlertCircle className="h-3 w-3" />
        <AlertDescription>
          Device flashlight not supported on this browser/device. Using on-screen torch effect.
        </AlertDescription>
      </Alert>
    );
  }

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label htmlFor="flashlight" className="text-sm font-medium flex items-center gap-2">
          <Flashlight className="w-4 h-4" />
          Use Device Flashlight
        </Label>
        <Switch
          id="flashlight"
          checked={enabled}
          onCheckedChange={onEnabledChange}
          disabled={isLoading}
        />
      </div>

      {error && (
        <Alert variant="destructive" className="text-xs">
          <AlertCircle className="h-3 w-3" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {enabled && !error && (
        <p className="text-xs text-muted-foreground">
          Device flashlight will sync with torch state. Camera permission required.
        </p>
      )}
    </div>
  );
}
