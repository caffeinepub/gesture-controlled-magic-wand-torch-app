import { useEffect, useState, useCallback } from 'react';
import { useInternetIdentity } from './useInternetIdentity';
import { useGetPreferences, useSavePreferences } from './useQueries';
import type { Preferences } from '../backend';

const STORAGE_KEY = 'wand-preferences';

const DEFAULT_PREFERENCES: Preferences = {
  gesturesEnabled: true,
  defaultIntensity: 70,
  useFlashlight: false,
};

export function usePreferences() {
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;

  const { data: backendPrefs, isLoading: backendLoading, isFetched: backendFetched } = useGetPreferences();
  const { mutate: saveToBackend } = useSavePreferences();

  const [preferences, setPreferences] = useState<Preferences>(DEFAULT_PREFERENCES);
  const [syncStatus, setSyncStatus] = useState<'Saved locally' | 'Synced to account'>('Saved locally');

  // Load preferences on mount
  useEffect(() => {
    if (isAuthenticated && backendFetched) {
      // Use backend preferences if authenticated
      if (backendPrefs) {
        setPreferences(backendPrefs);
        setSyncStatus('Synced to account');
      } else {
        // Try to load from localStorage and sync to backend
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          try {
            const parsed = JSON.parse(stored);
            setPreferences({ ...DEFAULT_PREFERENCES, ...parsed });
          } catch {
            setPreferences(DEFAULT_PREFERENCES);
          }
        }
      }
    } else if (!isAuthenticated) {
      // Load from localStorage when not authenticated
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          setPreferences({ ...DEFAULT_PREFERENCES, ...parsed });
        } catch {
          setPreferences(DEFAULT_PREFERENCES);
        }
      }
      setSyncStatus('Saved locally');
    }
  }, [isAuthenticated, backendPrefs, backendFetched]);

  const savePreferences = useCallback(
    (prefs: Preferences) => {
      setPreferences(prefs);

      if (isAuthenticated) {
        // Save to backend
        saveToBackend(prefs);
        setSyncStatus('Synced to account');
      } else {
        // Save to localStorage
        localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
        setSyncStatus('Saved locally');
      }
    },
    [isAuthenticated, saveToBackend]
  );

  return {
    preferences,
    isLoading: isAuthenticated ? backendLoading : false,
    isFetched: isAuthenticated ? backendFetched : true,
    savePreferences,
    syncStatus,
  };
}
