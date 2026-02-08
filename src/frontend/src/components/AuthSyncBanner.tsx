import { Alert, AlertDescription } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Cloud, LogIn } from 'lucide-react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';

export default function AuthSyncBanner() {
  const { login, isLoggingIn } = useInternetIdentity();

  return (
    <Alert className="m-4 border-accent/50 bg-accent/10">
      <Cloud className="h-4 w-4" />
      <AlertDescription className="flex items-center justify-between gap-4">
        <span className="text-sm">
          Your settings are saved locally. Sign in to sync across devices.
        </span>
        <Button
          size="sm"
          onClick={login}
          disabled={isLoggingIn}
          className="shrink-0"
        >
          <LogIn className="w-4 h-4 mr-2" />
          {isLoggingIn ? 'Signing in...' : 'Sign In'}
        </Button>
      </AlertDescription>
    </Alert>
  );
}
