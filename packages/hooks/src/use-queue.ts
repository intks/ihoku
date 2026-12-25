import { useCallback, useRef, useState } from 'react';

export interface UseQueueReturn<T> {
  queue: T[];
  enqueue: (item: T) => void;
  dequeue: () => T | undefined;
  peek: () => T | undefined;
  clear: () => void;
  size: number;
}

const useQueue = <T>(initialQueue: T[] = []): UseQueueReturn<T> => {
  const [queue, setQueue] = useState<T[]>(initialQueue);
  const queueRef = useRef(queue);
  queueRef.current = queue;

  const enqueue = useCallback((item: T) => {
    setQueue((prev) => {
      const next = [...prev, item];
      queueRef.current = next;
      return next;
    });
  }, []);

  const dequeue = useCallback(() => {
    if (queueRef.current.length === 0) {
      return undefined;
    }

    const [first, ...rest] = queueRef.current;
    queueRef.current = rest;
    setQueue(rest);
    return first;
  }, []);

  const peek = useCallback(() => {
    return queueRef.current.length > 0 ? queueRef.current[0] : undefined;
  }, []);

  const clear = useCallback(() => {
    queueRef.current = [];
    setQueue([]);
  }, []);

  return {
    queue,
    enqueue,
    dequeue,
    peek,
    clear,
    size: queue.length,
  };
};

export default useQueue;
