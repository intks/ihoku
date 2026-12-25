import { useEffect, useRef, type DependencyList, type EffectCallback } from 'react';

const useUpdateEffect = (effect: EffectCallback, deps?: DependencyList) => {
  const isFirstMount = useRef(true);

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    return effect();
  }, deps);
};

export default useUpdateEffect;

