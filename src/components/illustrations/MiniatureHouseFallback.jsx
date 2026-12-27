import React from 'react';

/**
 * Original isometric architectural cutaway SVG fallback rendered seamlessly
 * when WebGL is unavailable or fails to initialize.
 */
export function MiniatureHouseFallback({ activeCategory, onHoverCategory, onSelectCategory }) {
  function hotspotProps(category) {
    const isActive = activeCategory === category;
    return {
      style: { cursor: 'pointer', transition: 'transform 220ms ease, opacity 220ms ease' },
      opacity: activeCategory && !isActive ? 0.72 : 1,
      onMouseEnter: () => onHoverCategory?.(category),
      onMouseLeave: () => onHoverCategory?.(null),
      onClick: () => onSelectCategory?.(category)
    };
  }

  return (
    <svg
      className="house-fallback-svg"
      viewBox="0 0 640 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Illustrated cutaway home highlighting Cleaning, Electrical, Plumbing, Carpentry, AC Repair, and Painting"
    >
      <defs>
        <linearGradient id="fb-plinth" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EFEBE0" />
          <stop offset="100%" stopColor="#DDD5C5" />
        </linearGradient>
        <linearGradient id="fb-roof" x1="0" y1="0" x2="1" y2="0.8">
          <stop offset="0%" stopColor="#D38A67" />
          <stop offset="100%" stopColor="#B86B49" />
        </linearGradient>
        <linearGradient id="fb-wall-l" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F8F5EE" />
          <stop offset="100%" stopColor="#EAE3D5" />
        </linearGradient>
        <linearGradient id="fb-wall-r" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EFEAE0" />
          <stop offset="100%" stopColor="#E1DACB" />
        </linearGradient>
        <filter id="fb-shadow" x="-15%" y="-15%" width="130%" height="140%">
          <feDropShadow dx="0" dy="14" stdDeviation="16" floodColor="#173D34" floodOpacity="0.12" />
        </filter>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="320" cy="436" rx="236" ry="52" fill="#173D34" opacity="0.08" />

      <g filter="url(#fb-shadow)">
        {/* Isometric plinth */}
        <polygon points="320,454 576,342 320,236 64,342" fill="url(#fb-plinth)" />
        <polygon points="64,342 320,454 320,478 64,366" fill="#C9B090" />
        <polygon points="576,342 320,454 320,478 576,366" fill="#B69977" />

        {/* Garden lawn */}
        <polygon points="320,440 554,340 320,248 86,340" fill="#CBD7C4" />

        {/* Left & back two-story cutaway walls */}
        <polygon points="148,144 316,74 316,326 148,396" fill="url(#fb-wall-l)" />
        <polygon points="316,74 494,152 494,258 316,184" fill="url(#fb-wall-r)" />
        <polygon points="316,184 494,258 494,352 316,278" fill="#E6EEF0" />

        {/* Ground floor decks */}
        <polygon points="148,396 316,326 488,398 320,468" fill="#E2C7A4" />
        <polygon points="316,326 488,398 488,354 316,278" fill="#DCE7EA" />

        {/* Upper bedroom floor */}
        <polygon points="148,274 316,204 422,248 254,318" fill="#E5CBA9" />

        {/* Terracotta sloped roof */}
        <polygon points="122,148 318,52 436,104 240,198" fill="url(#fb-roof)" />
        <polygon points="122,148 240,198 240,210 122,160" fill="#A96041" />

        {/* Trees */}
        <g transform="translate(96,292)">
          <rect x="20" y="34" width="6" height="32" rx="2" fill="#8C6A4A" />
          <circle cx="23" cy="24" r="24" fill="#8AA58D" />
          <circle cx="34" cy="18" r="14" fill="#A3BBA5" />
        </g>
        <g transform="translate(492,256)">
          <rect x="20" y="36" width="6" height="30" rx="2" fill="#8C6A4A" />
          <circle cx="23" cy="26" r="22" fill="#6F8F78" />
          <circle cx="12" cy="19" r="14" fill="#90AA93" />
        </g>

        {/* Living Room — Cleaning */}
        <g {...hotspotProps('Cleaning')}>
          <polygon points="196,368 292,328 338,348 242,388" fill="#EFE9DD" />
          <rect x="208" y="314" width="62" height="28" rx="8" fill="#7D9982" transform="skewY(-22) translate(0, 92)" />
          <circle cx="272" cy="364" r="11" fill="#F6F2E9" />
          <circle cx="272" cy="364" r="7" fill="#9AB39B" />
        </g>

        {/* Electrical lamp */}
        <g {...hotspotProps('Electrical')}>
          <path d="M188 336V282Q188 268 206 274" stroke="#C8A15A" strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="209" cy="282" r="9" fill="#FFF3CF" stroke="#C8A15A" strokeWidth="2" />
        </g>

        {/* Bedroom — AC Repair */}
        <g {...hotspotProps('AC Repair')}>
          <rect x="220" y="160" width="64" height="20" rx="6" fill="#FAFBF8" stroke="#D2D7D0" />
          <line x1="228" y1="172" x2="276" y2="172" stroke="#6B7A74" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="208" y="220" width="76" height="36" rx="8" fill="#9AB39B" transform="skewY(-22) translate(0, 92)" />
        </g>

        {/* Kitchen — Plumbing */}
        <g {...hotspotProps('Plumbing')}>
          <polygon points="348,302 446,342 446,374 348,334" fill="#618271" />
          <polygon points="342,298 446,340 468,328 364,286" fill="#CFA97E" />
          <path d="M408 308V282Q408 274 398 282" stroke="#D3D9DB" strokeWidth="4" fill="none" strokeLinecap="round" />
          <circle cx="397" cy="291" r="3" fill="#6FB5C8" />
        </g>

        {/* Carpentry cabinet & toolbox */}
        <g {...hotspotProps('Carpentry')}>
          <polygon points="344,366 408,392 408,422 344,396" fill="#C9A278" />
          <polygon points="344,366 376,352 440,378 408,392" fill="#DFC4A1" />
          <rect x="378" y="346" width="24" height="14" rx="3" fill="#173D34" />
        </g>

        {/* Painting feature wall */}
        <g {...hotspotProps('Painting')}>
          <polygon points="354,180 434,214 434,268 354,234" fill="#C87A57" opacity="0.92" />
          <rect x="408" y="226" width="14" height="20" rx="3" fill="#FAFBF8" />
          <ellipse cx="415" cy="226" rx="7" ry="3" fill="#C87A57" />
        </g>
      </g>
    </svg>
  );
}
