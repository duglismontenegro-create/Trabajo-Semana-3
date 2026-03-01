// src/hooks/useFetch.ts
import { useState, useEffect } from 'react';

export const useFetch = <T>(fetchFn: (signal: AbortSignal) => Promise<T>) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController(); //

    fetchFn(controller.signal)
      .then(setData)
      .catch((err) => {
        if (err.name !== 'AbortError') setError(err.message); //
      })
      .finally(() => setLoading(false));

    return () => controller.abort(); // Cleanup fundamental
  }, [fetchFn]); 

  return { data, loading, error };
};