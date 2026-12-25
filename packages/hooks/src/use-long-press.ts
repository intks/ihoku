import { useCallback, useRef, useState, type MouseEvent, type TouchEvent } from 'react';

export interface UseLongPressOptions {
  threshold?: number;
  onStart?: () => void;
  onFinish?: () => void;
  onCancel?: () => void;
}

export interface UseLongPressReturn {
  onMouseDown: (e: MouseEvent) => void;
  onMouseUp: (e: MouseEvent) => void;
  onMouseLeave: (e: MouseEvent) => void;
  onTouchStart: (e: TouchEvent) => void;
  onTouchEnd: (e: TouchEvent) => void;
}

const useLongPress = (
  onLongPress: () => void,
  options: UseLongPressOptions = {},
): UseLongPressReturn => {
  const { threshold = 400, onStart, onFinish, onCancel } = options;
  const [longPressTriggered, setLongPressTriggered] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const targetRef = useRef<EventTarget | null>(null);

  const start = useCallback(
    (_event: MouseEvent | TouchEvent) => {
      if (onStart) {
        onStart();
      }
      timeoutRef.current = setTimeout(() => {
        onLongPress();
        setLongPressTriggered(true);
        if (onFinish) {
          onFinish();
        }
      }, threshold);
    },
    [onLongPress, threshold, onStart, onFinish],
  );

  const clear = useCallback(
    (_event: MouseEvent | TouchEvent, shouldTriggerClick = true) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      if (shouldTriggerClick && !longPressTriggered) {
        onCancel?.();
      }
      setLongPressTriggered(false);
    },
    [longPressTriggered, onCancel],
  );

  return {
    onMouseDown: (e: MouseEvent) => {
      e.preventDefault();
      targetRef.current = e.target;
      start(e);
    },
    onMouseUp: (e: MouseEvent) => {
      clear(e);
    },
    onMouseLeave: (e: MouseEvent) => {
      clear(e, false);
    },
    onTouchStart: (e: TouchEvent) => {
      targetRef.current = e.target;
      start(e);
    },
    onTouchEnd: (e: TouchEvent) => {
      clear(e);
    },
  };
};

export default useLongPress;
