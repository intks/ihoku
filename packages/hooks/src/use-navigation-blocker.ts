import { useEffect } from 'react';

export const useBlockOnBeforeUnload = (
  callback: (event: BeforeUnloadEvent) => string | void,
  condition: boolean,
) => {
  useEffect(() => {
    if (!condition) {
      return;
    }

    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      const message = callback(event);
      event.preventDefault();
      if (typeof message === 'string') {
        event.returnValue = message;
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [callback, condition]);
};

export interface UseNavigationBlockerOptions {
  title?: string;
  description?: string;
  submitText?: string;
  cancelText?: string;
}

export interface UseNavigationBlockerProps {
  shouldBlockRoute: boolean;
  onLeave?: () => void;
  options?: UseNavigationBlockerOptions;
}

const useNavigationBlocker = (props: UseNavigationBlockerProps) => {
  const { shouldBlockRoute } = props;

  // React Router blocking can be added later with useBlocker from react-router-dom.
  // The current implementation covers the browser beforeunload path.
  useBlockOnBeforeUnload(() => {
    return 'You have unsaved data.';
  }, shouldBlockRoute);
};

export default useNavigationBlocker;
