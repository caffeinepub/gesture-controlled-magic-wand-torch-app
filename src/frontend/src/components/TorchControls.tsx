import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { Flame, Zap, Flashlight } from 'lucide-react';
import DeviceFlashlightToggle from './DeviceFlashlightToggle';

interface TorchControlsProps {
  torchOn: boolean;
  intensity: number;
  gesturesEnabled: boolean;
  useFlashlight: boolean;
  onToggleTorch: () => void;
  onIntensityChange: (value: number) => void;
  onGesturesEnabledChange: (enabled: boolean) => void;
  onUseFlashlightChange: (enabled: boolean) => void;
}

export default function TorchControls({
  torchOn,
  intensity,
  gesturesEnabled,
  useFlashlight,
  onToggleTorch,
  onIntensityChange,
  onGesturesEnabledChange,
  onUseFlashlightChange,
}: TorchControlsProps) {
  return (
    <Card className="w-full max-w-md backdrop-blur-sm bg-card/80 border-border/50">
      <CardContent className="pt-6 space-y-6">
        {/* Main torch toggle */}
        <div className="flex justify-center">
          <Button
            size="lg"
            onClick={onToggleTorch}
            className={`w-32 h-32 rounded-full text-lg font-bold transition-all duration-300 ${
              torchOn
                ? 'bg-gradient-to-br from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 shadow-lg shadow-amber-500/50'
                : 'bg-muted hover:bg-muted/80'
            }`}
          >
            <Flame className={`w-12 h-12 ${torchOn ? '' : 'opacity-40'}`} />
          </Button>
        </div>

        {/* Intensity slider */}
        <div className="space-y-2">
          <Label htmlFor="intensity" className="text-sm font-medium">
            Intensity: {intensity}%
          </Label>
          <Slider
            id="intensity"
            min={10}
            max={100}
            step={5}
            value={[intensity]}
            onValueChange={(values) => onIntensityChange(values[0])}
            className="w-full"
          />
        </div>

        {/* Gesture toggle */}
        <div className="flex items-center justify-between">
          <Label htmlFor="gestures" className="text-sm font-medium flex items-center gap-2">
            <Zap className="w-4 h-4" />
            Enable Gestures
          </Label>
          <Switch
            id="gestures"
            checked={gesturesEnabled}
            onCheckedChange={onGesturesEnabledChange}
          />
        </div>

        {/* Device flashlight toggle */}
        <DeviceFlashlightToggle
          enabled={useFlashlight}
          torchOn={torchOn}
          onEnabledChange={onUseFlashlightChange}
        />
      </CardContent>
    </Card>
  );
}
