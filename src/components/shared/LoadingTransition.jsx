import React from 'react';

/**
 * Subtle top-edge progress hairline shown while async data loads or during brief transitions.
 */
export function TopProgressBar({ active }) {
  if (!active) return null;
  return (
    <div className="route-progress-bar" aria-hidden="true">
      <div className="route-progress-fill" />
    </div>
  );
}

/**
 * Architectural brand loading transition used inside views waiting on API data.
 * Uses no artificial timers and respects prefers-reduced-motion.
 */
export function LoadingTransition({ label = 'Preparing local listings…' }) {
  return (
    <div className="loading-transition" role="status" aria-live="polite">
      <svg
        className="loading-house-svg"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          className="loading-house-path"
          d="M8 23.5L24 10L40 23.5"
          stroke="#173D34"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          className="loading-house-walls"
          d="M13 21V36.5C13 37.9 14.1 39 15.5 39H32.5C33.9 39 35 37.9 35 36.5V21"
          stroke="#356D59"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle className="loading-house-dot" cx="24" cy="27.5" r="3.4" fill="#C87A57" />
      </svg>
      <p className="loading-label">{label}</p>
    </div>
  );
}
