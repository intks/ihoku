import { useCallback, useEffect, useState } from 'react';

export interface UseFullscreenOptions {
  element?: HTMLElement | null;
  enabled?: boolean;
  onEnter?: () => void;
  onExit?: () => void;
}

export interface UseFullscreenReturn {
  isFullscreen: boolean;
  enter: () => Promise<void>;
  exit: () => Promise<void>;
  toggle: () => Promise<void>;
}

interface VendorFullscreenDocument extends Document {
  webkitFullscreenElement?: Element | null;
  mozFullScreenElement?: Element | null;
  msFullscreenElement?: Element | null;
  webkitExitFullscreen?: () => Promise<void> | void;
  mozCancelFullScreen?: () => Promise<void> | void;
  msExitFullscreen?: () => Promise<void> | void;
}

interface VendorFullscreenElement extends HTMLElement {
  webkitRequestFullscreen?: () => Promise<void> | void;
  mozRequestFullScreen?: () => Promise<void> | void;
  msRequestFullscreen?: () => Promise<void> | void;
}

const useFullscreen = (options: UseFullscreenOptions = {}): UseFullscreenReturn => {
  const { element, enabled = false, onEnter, onExit } = options;
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handleFullscreenChange = useCallback(() => {
    const fullscreenDocument = document as VendorFullscreenDocument;
    const isCurrentlyFullscreen = Boolean(
      fullscreenDocument.fullscreenElement ||
      fullscreenDocument.webkitFullscreenElement ||
      fullscreenDocument.mozFullScreenElement ||
      fullscreenDocument.msFullscreenElement
    );
    setIsFullscreen(isCurrentlyFullscreen);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') {
      return;
    }

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    document.addEventListener('mozfullscreenchange', handleFullscreenChange);
    document.addEventListener('MSFullscreenChange', handleFullscreenChange);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      document.removeEventListener('mozfullscreenchange', handleFullscreenChange);
      document.removeEventListener('MSFullscreenChange', handleFullscreenChange);
    };
  }, [handleFullscreenChange]);

  const enter = useCallback(async () => {
    const targetElement = (element || document.documentElement) as VendorFullscreenElement;

    try {
      if (targetElement.requestFullscreen) {
        await targetElement.requestFullscreen();
      } else if (targetElement.webkitRequestFullscreen) {
        await targetElement.webkitRequestFullscreen();
      } else if (targetElement.mozRequestFullScreen) {
        await targetElement.mozRequestFullScreen();
      } else if (targetElement.msRequestFullscreen) {
        await targetElement.msRequestFullscreen();
      }
      onEnter?.();
    } catch (error) {
      console.error('Error attempting to enable fullscreen:', error);
    }
  }, [element, onEnter]);

  const exit = useCallback(async () => {
    const fullscreenDocument = document as VendorFullscreenDocument;

    try {
      if (fullscreenDocument.exitFullscreen) {
        await fullscreenDocument.exitFullscreen();
      } else if (fullscreenDocument.webkitExitFullscreen) {
        await fullscreenDocument.webkitExitFullscreen();
      } else if (fullscreenDocument.mozCancelFullScreen) {
        await fullscreenDocument.mozCancelFullScreen();
      } else if (fullscreenDocument.msExitFullscreen) {
        await fullscreenDocument.msExitFullscreen();
      }
      onExit?.();
    } catch (error) {
      console.error('Error attempting to exit fullscreen:', error);
    }
  }, [onExit]);

  const toggle = useCallback(async () => {
    if (isFullscreen) {
      await exit();
    } else {
      await enter();
    }
  }, [isFullscreen, enter, exit]);

  useEffect(() => {
    if (enabled) {
      enter();
    } else {
      exit();
    }
  }, [enabled, enter, exit]);

  return { isFullscreen, enter, exit, toggle };
};

export default useFullscreen;
