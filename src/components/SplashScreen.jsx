import React, { useEffect } from 'react';
import { House } from 'lucide-react';

export function SplashScreen({ onDismiss }) {
  useEffect(() => {
    const timer = window.setTimeout(onDismiss, 650);

    function handleKeyDown() {
      onDismiss();
    }

    function handleFocusIn() {
      onDismiss();
    }

    window.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener('focusin', handleFocusIn, true);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener('focusin', handleFocusIn, true);
    };
  }, [onDismiss]);

  return (
    <div
      className="splash"
      onClick={onDismiss}
      onPointerDown={onDismiss}
      role="presentation"
      aria-label="GetMyServ"
    >
      <div className="splash-inner">
        <span className="brand-mark splash-mark" aria-hidden="true">
          <House size={28} strokeWidth={2.2} />
        </span>
        <span className="splash-wordmark">GetMyServ</span>
        <span className="splash-caption">Local service providers</span>
      </div>
    </div>
  );
}
