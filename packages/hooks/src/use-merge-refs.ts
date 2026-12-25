import { useCallback, type MutableRefObject, type Ref, type RefCallback } from 'react';

const useMergeRefs = <T>(...refs: (Ref<T> | undefined)[]): RefCallback<T> => {
  return useCallback(
    (node: T) => {
      for (const ref of refs) {
        if (typeof ref === 'function') {
          ref(node);
        } else if (ref != null) {
          (ref as MutableRefObject<T | null>).current = node;
        }
      }
    },
    [refs],
  );
};

export default useMergeRefs;

