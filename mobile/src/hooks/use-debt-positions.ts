import { useFocusEffect } from 'expo-router';
import { useCallback, useRef, useState } from 'react';

import type { AuthenticatedUser } from '@/lib/api';
import { getDebtPositions, type GroupDebtPosition } from '@/lib/debts-api';

export function useDebtPositions(user: AuthenticatedUser) {
  const [positions, setPositions] = useState<GroupDebtPosition[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const cancelLoad = useRef<(() => void) | null>(null);

  const reload = useCallback(() => {
    cancelLoad.current?.();

    const controller = new AbortController();
    setLoading(true);
    setError(null);

    const timeout = setTimeout(() => {
      controller.abort();
      setLoading(false);
      setError('Loading your debt summary took too long. Please retry.');
    }, 15000);

    getDebtPositions(user, controller.signal)
      .then((loaded) => {
        if (!controller.signal.aborted) setPositions(loaded);
      })
      .catch((cause: unknown) => {
        if (!controller.signal.aborted) {
          setError(cause instanceof Error ? cause.message : 'Could not load your debt summary.');
        }
      })
      .finally(() => {
        clearTimeout(timeout);
        if (!controller.signal.aborted) setLoading(false);
      });

    cancelLoad.current = () => {
      clearTimeout(timeout);
      controller.abort();
    };
  }, [user]);

  useFocusEffect(useCallback(() => {
    reload();
    return () => cancelLoad.current?.();
  }, [reload]));

  return { positions, loading, error, reload };
}
