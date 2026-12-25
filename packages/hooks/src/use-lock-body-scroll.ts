import { useEffect } from 'react';

interface BodyScrollLockSnapshot {
  bodyOverflow: string;
  htmlOverflow: string;
}

let lockCount = 0;
let snapshot: BodyScrollLockSnapshot | null = null;

const acquireLock = () => {
  if (lockCount === 0) {
    snapshot = {
      bodyOverflow: document.body.style.overflow,
      htmlOverflow: document.documentElement.style.overflow,
    };
    document.body.style.overflow = 'hidden';
    document.documentElement.style.overflow = 'hidden';
  }

  lockCount += 1;
};

const releaseLock = () => {
  lockCount = Math.max(0, lockCount - 1);

  if (lockCount > 0 || !snapshot) {
    return;
  }

  document.body.style.overflow = snapshot.bodyOverflow;
  document.documentElement.style.overflow = snapshot.htmlOverflow;
  snapshot = null;
};

const useLockBodyScroll = (locked: boolean): void => {
  useEffect(() => {
    if (!locked) {
      return;
    }

    acquireLock();

    return () => {
      releaseLock();
    };
  }, [locked]);
};

export default useLockBodyScroll;
