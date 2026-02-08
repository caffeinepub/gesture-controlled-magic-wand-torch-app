import { useState, useEffect } from 'react';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import { usePreferences } from './hooks/usePreferences';
import { usePointerFlickGesture } from './hooks/usePointerFlickGesture';
import { useDeviceShakeGesture } from './hooks/useDeviceShakeGesture';
import { useWandPointer } from './hooks/useWandPointer';
import BrandHeader from './components/BrandHeader';
import TorchOverlay from './components/TorchOverlay';
import TorchControls from './components/TorchControls';
import StatusPill from './components/StatusPill';
import GestureSetupSection from './components/GestureSetupSection';
import AuthSyncBanner from './components/AuthSyncBanner';
import LoginButton from './components/LoginButton';
import ProfileSetupModal from './components/ProfileSetupModal';
import { Toaster } from '@/components/ui/sonner';
import { ThemeProvider } from 'next-themes';

export default function App() {
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;

  const {
    preferences,
    isLoading: prefsLoading,
    isFetched: prefsFetched,
    savePreferences,
    syncStatus,
  } = usePreferences();

  const [torchOn, setTorchOn] = useState(false);
  const [intensity, setIntensity] = useState(preferences?.defaultIntensity || 70);
  const [gesturesEnabled, setGesturesEnabled] = useState(preferences?.gesturesEnabled ?? true);
  const [useFlashlight, setUseFlashlight] = useState(preferences?.useFlashlight ?? false);
  const [lastGesture, setLastGesture] = useState<string>('');
  const [showGestureSetup, setShowGestureSetup] = useState(false);

  // Update local state when preferences load
  useEffect(() => {
    if (preferences) {
      setIntensity(preferences.defaultIntensity);
      setGesturesEnabled(preferences.gesturesEnabled);
      setUseFlashlight(preferences.useFlashlight);
    }
  }, [preferences]);

  // Save preferences when they change
  useEffect(() => {
    if (prefsFetched && !prefsLoading) {
      savePreferences({
        gesturesEnabled,
        defaultIntensity: intensity,
        useFlashlight,
      });
    }
  }, [gesturesEnabled, intensity, useFlashlight, prefsFetched, prefsLoading, savePreferences]);

  // Wand pointer tracking
  const { x, y } = useWandPointer();

  // Gesture detection
  const { lastFlick } = usePointerFlickGesture({
    enabled: gesturesEnabled,
    onFlick: (direction) => {
      setTorchOn((prev) => !prev);
      setLastGesture(`Flick ${direction}`);
      setTimeout(() => setLastGesture(''), 2000);
    },
  });

  const { lastShake, accelerationMagnitude, permissionState, requestPermission } = useDeviceShakeGesture({
    enabled: gesturesEnabled,
    onShake: () => {
      setTorchOn((prev) => !prev);
      setLastGesture('Shake');
      setTimeout(() => setLastGesture(''), 2000);
    },
  });

  const handleToggleTorch = () => {
    setTorchOn((prev) => !prev);
  };

  const handleIntensityChange = (value: number) => {
    setIntensity(value);
  };

  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <div className="min-h-screen relative overflow-hidden">
        {/* Background texture */}
        <div
          className="fixed inset-0 opacity-20 pointer-events-none bg-cover bg-center"
          style={{
            backgroundImage: 'url(/assets/generated/mystic-texture-bg.dim_1920x1080.png)',
          }}
        />

        {/* Torch overlay */}
        <TorchOverlay isOn={torchOn} intensity={intensity} x={x} y={y} />

        {/* Main content */}
        <div className="relative z-10 min-h-screen flex flex-col">
          {/* Header */}
          <header className="p-4 flex items-center justify-between border-b border-border/50 backdrop-blur-sm">
            <BrandHeader />
            <LoginButton />
          </header>

          {/* Auth sync banner */}
          {!isAuthenticated && (
            <AuthSyncBanner />
          )}

          {/* Main torch screen */}
          <main className="flex-1 flex flex-col items-center justify-center p-6 space-y-8">
            {/* Status display */}
            <div className="flex flex-wrap gap-3 justify-center">
              <StatusPill
                label="Torch"
                value={torchOn ? 'ON' : 'OFF'}
                variant={torchOn ? 'active' : 'inactive'}
              />
              <StatusPill
                label="Intensity"
                value={`${intensity}%`}
                variant="neutral"
              />
              <StatusPill
                label="Gestures"
                value={gesturesEnabled ? 'Active' : 'Disabled'}
                variant={gesturesEnabled ? 'active' : 'inactive'}
              />
              <StatusPill
                label="Sync"
                value={syncStatus}
                variant={syncStatus === 'Synced to account' ? 'active' : 'neutral'}
              />
            </div>

            {/* Last gesture feedback */}
            {lastGesture && (
              <div className="text-center animate-in fade-in slide-in-from-bottom-2 duration-300">
                <p className="text-sm text-muted-foreground">Gesture detected:</p>
                <p className="text-lg font-semibold text-accent-foreground">{lastGesture}</p>
              </div>
            )}

            {/* Torch controls */}
            <TorchControls
              torchOn={torchOn}
              intensity={intensity}
              gesturesEnabled={gesturesEnabled}
              useFlashlight={useFlashlight}
              onToggleTorch={handleToggleTorch}
              onIntensityChange={handleIntensityChange}
              onGesturesEnabledChange={setGesturesEnabled}
              onUseFlashlightChange={setUseFlashlight}
            />

            {/* Gesture setup link */}
            <button
              onClick={() => setShowGestureSetup(!showGestureSetup)}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4"
            >
              {showGestureSetup ? 'Hide' : 'Show'} Gesture Setup & Calibration
            </button>
          </main>

          {/* Gesture setup section */}
          {showGestureSetup && (
            <GestureSetupSection
              accelerationMagnitude={accelerationMagnitude}
              permissionState={permissionState}
              lastShake={lastShake}
              onRequestPermission={requestPermission}
            />
          )}

          {/* Footer */}
          <footer className="p-4 text-center text-sm text-muted-foreground border-t border-border/50 backdrop-blur-sm">
            <p>
              © 2026. Built with <span className="text-destructive">♥</span> using{' '}
              <a
                href="https://caffeine.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-foreground transition-colors"
              >
                caffeine.ai
              </a>
            </p>
          </footer>
        </div>

        {/* Profile setup modal */}
        <ProfileSetupModal />

        {/* Toast notifications */}
        <Toaster />
      </div>
    </ThemeProvider>
  );
}
