import { useCallback, useRef } from 'react';

const useMemoizedCallback = <Args extends unknown[], Return>(
  callback: (...args: Args) => Return,
): ((...args: Args) => Return) => {
  const callbackRef = useRef(callback);

  callbackRef.current = callback;

  return useCallback((...args: Args) => {
    return callbackRef.current(...args);
  }, []);
};

export default useMemoizedCallback;
