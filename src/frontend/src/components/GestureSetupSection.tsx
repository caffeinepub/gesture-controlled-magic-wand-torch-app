import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Smartphone, Hand, AlertCircle, CheckCircle2 } from 'lucide-react';

interface GestureSetupSectionProps {
  accelerationMagnitude: number;
  permissionState: 'granted' | 'denied' | 'prompt' | 'unsupported';
  lastShake: Date | null;
  onRequestPermission: () => void;
}

export default function GestureSetupSection({
  accelerationMagnitude,
  permissionState,
  lastShake,
  onRequestPermission,
}: GestureSetupSectionProps) {
  return (
    <section className="p-6 border-t border-border/50 backdrop-blur-sm bg-background/80">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-foreground mb-2">Gesture Setup & Calibration</h2>
          <p className="text-sm text-muted-foreground">
            Configure and test gesture controls for your magic wand
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Swipe/Flick gestures */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Hand className="w-5 h-5" />
                Swipe/Flick Gestures
              </CardTitle>
              <CardDescription>Works on all devices</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Alert>
                <CheckCircle2 className="h-4 w-4" />
                <AlertDescription>
                  Swipe or flick in any direction to toggle the torch. Works with mouse, touchpad, or touch screen.
                </AlertDescription>
              </Alert>
              <div className="text-sm text-muted-foreground">
                <p className="font-medium mb-1">How to use:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Quick swipe up, down, left, or right</li>
                  <li>Works with mouse drag or touch</li>
                  <li>No setup required</li>
                </ul>
              </div>
            </CardContent>
          </Card>

          {/* Shake gesture */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Smartphone className="w-5 h-5" />
                Shake Gesture
              </CardTitle>
              <CardDescription>Mobile devices only</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {permissionState === 'unsupported' && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    Device motion is not supported on this device or browser. Use swipe gestures instead.
                  </AlertDescription>
                </Alert>
              )}

              {permissionState === 'denied' && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    Motion permission denied. Please enable it in your browser settings or use swipe gestures.
                  </AlertDescription>
                </Alert>
              )}

              {permissionState === 'prompt' && (
                <>
                  <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      Motion permission required. Click the button below to grant access.
                    </AlertDescription>
                  </Alert>
                  <Button onClick={onRequestPermission} className="w-full">
                    Grant Motion Permission
                  </Button>
                </>
              )}

              {permissionState === 'granted' && (
                <>
                  <Alert>
                    <CheckCircle2 className="h-4 w-4" />
                    <AlertDescription>
                      Motion permission granted. Shake your device to toggle the torch.
                    </AlertDescription>
                  </Alert>

                  {/* Live calibration view */}
                  <div className="space-y-2 p-3 bg-muted/50 rounded-lg">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium">Acceleration:</span>
                      <Badge variant="outline">{accelerationMagnitude.toFixed(2)} m/s²</Badge>
                    </div>
                    {lastShake && (
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">Last shake:</span>
                        <Badge variant="outline">{lastShake.toLocaleTimeString()}</Badge>
                      </div>
                    )}
                    <p className="text-xs text-muted-foreground mt-2">
                      Shake your device to see the acceleration change. A shake is detected when acceleration exceeds 15 m/s².
                    </p>
                  </div>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
