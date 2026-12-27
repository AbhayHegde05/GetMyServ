import React, { useEffect, useState } from 'react';

/**
 * Short (~1.55s) architectural line-drawing introduction shown once
 * per tab on direct home loads (respecting reduced motion & direct links).
 */
export function SplashScreen({ onDismiss }) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let dismissed = false;

    function finishNow() {
      if (dismissed) return;
      dismissed = true;
      onDismiss();
    }

    const fadeTimer = window.setTimeout(() => {
      setLeaving(true);
    }, 1500);

    const endTimer = window.setTimeout(finishNow, 1920);

    function handleKeyDown() {
      finishNow();
    }

    function handleFocusIn() {
      finishNow();
    }

    window.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener('focusin', handleFocusIn, true);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(endTimer);
      window.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener('focusin', handleFocusIn, true);
    };
  }, [onDismiss]);

  return (
    <div
      className={leaving ? 'splash is-leaving' : 'splash'}
      onClick={onDismiss}
      onPointerDown={onDismiss}
      role="presentation"
      aria-label="GetMyServ"
    >
      <div className="splash-inner">
        <svg
          className="splash-logo-svg"
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            className="splash-stroke-roof"
            d="M8 23.5L24 10L40 23.5"
            stroke="#173D34"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            className="splash-stroke-walls"
            d="M13 21V36.5C13 37.9 14.1 39 15.5 39H32.5C33.9 39 35 37.9 35 36.5V21"
            stroke="#173D34"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <g className="splash-pin">
            <path
              d="M24 22.5C20.9 22.5 18.4 24.9 18.4 27.9C18.4 31.8 24 36.8 24 36.8C24 36.8 29.6 31.8 29.6 27.9C29.6 24.9 27.1 22.5 24 22.5Z"
              fill="#C87A57"
            />
            <circle cx="24" cy="27.5" r="2.1" fill="#F7F5EF" />
          </g>
        </svg>
        <span className="splash-wordmark">
          GetMy<span className="splash-wordmark-accent">Serv</span>
        </span>
      </div>
    </div>
  );
}
