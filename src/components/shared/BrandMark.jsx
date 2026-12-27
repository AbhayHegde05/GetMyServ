import React from 'react';

/**
 * Original minimal GetMyServ vector emblem combining a pitched roof,
 * architectural doorway walls, and a terracotta location pin.
 */
export function BrandMark({ className = 'brand-mark-svg', title }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
    >
      <rect width="40" height="40" rx="11" fill="#173D34" />
      <path
        d="M9 20.5L20 11L31 20.5"
        stroke="#F7F5EF"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12.5 18.8V28.8C12.5 29.9 13.4 30.8 14.5 30.8H25.5C26.6 30.8 27.5 29.9 27.5 28.8V18.8"
        stroke="#F7F5EF"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20 20.1C17.85 20.1 16.1 21.75 16.1 23.85C16.1 26.5 20 29.9 20 29.9C20 29.9 23.9 26.5 23.9 23.85C23.9 21.75 22.15 20.1 20 20.1Z"
        fill="#C87A57"
      />
      <circle cx="20" cy="23.6" r="1.45" fill="#F7F5EF" />
    </svg>
  );
}
