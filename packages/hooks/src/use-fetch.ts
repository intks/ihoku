import { useCallback, useEffect, useRef, useState } from 'react';

export interface UseFetchOptions extends RequestInit {
  immediate?: boolean;
  onSuccess?: (data: unknown) => void;
  onError?: (error: Error) => void;
}

export interface UseFetchState<T> {
  data: T | null;
  error: Error | null;
  loading: boolean;
}

const useFetch = <T = unknown>(
  url: string | null,
  options: UseFetchOptions = {},
): UseFetchState<T> & { refetch: () => Promise<void>; reset: () => void } => {
  const { immediate = true, onSuccess, onError, ...fetchOptions } = options;
  const [state, setState] = useState<UseFetchState<T>>({
    data: null,
    error: null,
    loading: false,
  });

  const isMountedRef = useRef(true);
  const abortControllerRef = useRef<AbortController | null>(null);
  const fetchOptionsRef = useRef(fetchOptions);
  const onSuccessRef = useRef(onSuccess);
  const onErrorRef = useRef(onError);

  fetchOptionsRef.current = fetchOptions;
  onSuccessRef.current = onSuccess;
  onErrorRef.current = onError;

  useEffect(() => {
    return () => {
      isMountedRef.current = false;
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  const fetchData = useCallback(async () => {
    if (!url) {
      return;
    }

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    abortControllerRef.current = new AbortController();

    setState((prev) => ({ ...prev, loading: true, error: null }));

    try {
      const response = await fetch(url, {
        ...fetchOptionsRef.current,
        signal: abortControllerRef.current.signal,
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();

      if (isMountedRef.current) {
        setState({ data, error: null, loading: false });
        onSuccessRef.current?.(data);
      }
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        return;
      }

      const fetchError = error instanceof Error ? error : new Error(String(error));

      if (isMountedRef.current) {
        setState({
          data: null,
          error: fetchError,
          loading: false,
        });
        onErrorRef.current?.(fetchError);
      }
    }
  }, [url]);

  const reset = useCallback(() => {
    setState({
      data: null,
      error: null,
      loading: false,
    });
  }, []);

  useEffect(() => {
    if (immediate && url) {
      fetchData();
    }

    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [immediate, url, fetchData]);

  return { ...state, refetch: fetchData, reset };
};

export default useFetch;

