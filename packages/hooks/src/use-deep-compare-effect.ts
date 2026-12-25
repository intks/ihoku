import { useEffect, useRef, type DependencyList, type EffectCallback } from 'react';

const isEqual = (a: unknown, b: unknown): boolean => {
  if (a === b) {
    return true;
  }

  if (a == null || b == null) {
    return false;
  }

  if (typeof a !== 'object' || typeof b !== 'object') {
    return false;
  }

  const recordA = a as Record<string, unknown>;
  const recordB = b as Record<string, unknown>;
  const keysA = Object.keys(recordA);
  const keysB = Object.keys(recordB);

  if (keysA.length !== keysB.length) {
    return false;
  }

  for (const key of keysA) {
    if (!keysB.includes(key)) {
      return false;
    }

    if (!isEqual(recordA[key], recordB[key])) {
      return false;
    }
  }

  return true;
};

const useDeepCompareEffect = (effect: EffectCallback, deps: DependencyList) => {
  const depsRef = useRef<DependencyList | undefined>(undefined);
  const signalRef = useRef(0);

  if (!isEqual(depsRef.current, deps)) {
    depsRef.current = deps;
    signalRef.current += 1;
  }

  useEffect(effect, [signalRef.current]);
};

export default useDeepCompareEffect;

