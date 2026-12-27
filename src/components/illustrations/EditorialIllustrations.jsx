import React from 'react';

/**
 * Interactive 3-step miniature neighbourhood visual for "How it works".
 * Step 0: Discover (location pin over miniature houses)
 * Step 1: Compare (two floating miniature provider comparison cards)
 * Step 2: Save (terracotta heart settles onto chosen provider card)
 */
export function HowItWorksIllustration({ activeStep = 0 }) {
  return (
    <svg viewBox="0 0 460 350" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <filter id="hiw-shadow" x="-15%" y="-15%" width="130%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#173D34" floodOpacity="0.1" />
        </filter>
      </defs>

      {/* Soft distant hills */}
      <path d="M0 245C80 198 158 214 236 226C320 238 386 184 460 212V350H0V245Z" fill="#DCE5D9" />
      <path d="M0 278C105 244 218 288 332 260C390 245 430 258 460 250V350H0V278Z" fill="#CBD9C7" />

      {/* Curved lane */}
      <path d="M0 308C128 276 266 322 460 292V350H0V308Z" fill="#F2EFE7" />

      {/* Three miniature homes */}
      <g filter="url(#hiw-shadow)" opacity={activeStep === 0 ? 1 : 0.62} style={{ transition: 'opacity 360ms ease' }}>
        {/* Left home */}
        <g transform="translate(52, 204)">
          <rect x="0" y="34" width="84" height="62" rx="4" fill="#FCFBF7" />
          <polygon points="-10,36 42,0 94,36" fill="#356D59" />
          <rect x="16" y="48" width="18" height="20" rx="3" fill="#DDE8EC" />
          <rect x="48" y="56" width="20" height="40" rx="3" fill="#173D34" />
        </g>

        {/* Center featured home */}
        <g transform="translate(166, 174)">
          <rect x="0" y="44" width="128" height="84" rx="5" fill="#FFFFFF" />
          <polygon points="-14,46 64,-2 142,46" fill="#173D34" />
          <rect x="20" y="64" width="22" height="24" rx="3" fill="#E8EEE6" />
          <rect x="86" y="64" width="22" height="24" rx="3" fill="#E8EEE6" />
          <rect x="52" y="78" width="24" height="50" rx="4" fill="#C87A57" />
          <circle cx="69" cy="105" r="2.5" fill="#F7F5EF" />
        </g>

        {/* Right home */}
        <g transform="translate(322, 210)">
          <rect x="0" y="30" width="86" height="56" rx="4" fill="#FCFBF7" />
          <polygon points="-10,32 43,0 96,32" fill="#C87A57" />
          <rect x="16" y="44" width="18" height="18" rx="3" fill="#F3E6DF" />
          <rect x="50" y="52" width="18" height="34" rx="3" fill="#173D34" />
        </g>

        {/* Miniature trees */}
        <g transform="translate(142, 240)">
          <rect x="11" y="26" width="4" height="24" rx="2" fill="#8A6A4A" />
          <circle cx="13" cy="18" r="16" fill="#7D9982" />
        </g>
        <g transform="translate(298, 242)">
          <rect x="11" y="26" width="4" height="22" rx="2" fill="#8A6A4A" />
          <circle cx="13" cy="18" r="15" fill="#9AB39B" />
        </g>
      </g>

      {/* Step 0: Location pin above center house */}
      <g
        transform={activeStep === 0 ? 'translate(230, 118) scale(1)' : 'translate(230, 96) scale(0.82)'}
        opacity={activeStep === 0 ? 1 : 0}
        style={{ transition: 'all 400ms cubic-bezier(0.22, 1, 0.36, 1)' }}
        filter="url(#hiw-shadow)"
      >
        <path
          d="M0 32C-10 18-28-2-28-22a28 28 0 1 1 56 0C28-2 10 18 0 32Z"
          fill="#C87A57"
          stroke="#FFFFFF"
          strokeWidth="4"
        />
        <circle cx="0" cy="-22" r="10" fill="#F7F5EF" />
      </g>

      {/* Step 1 & 2: Miniature floating provider cards */}
      <g
        transform={activeStep >= 1 ? 'translate(0, 0)' : 'translate(0, 24)'}
        opacity={activeStep >= 1 ? 1 : 0}
        style={{ transition: 'all 420ms cubic-bezier(0.22, 1, 0.36, 1)' }}
        filter="url(#hiw-shadow)"
      >
        {/* Back comparison card */}
        <g
          transform={activeStep === 1 ? 'translate(68, 86) rotate(-4)' : 'translate(54, 98) rotate(-7)'}
          opacity={activeStep === 1 ? 0.96 : 0.65}
          style={{ transition: 'all 420ms cubic-bezier(0.22, 1, 0.36, 1)' }}
        >
          <rect width="166" height="106" rx="16" fill="#FFFFFF" stroke="#E4E5DE" />
          <rect x="14" y="14" width="138" height="40" rx="10" fill="#DDE8EC" />
          <rect x="14" y="66" width="84" height="10" rx="5" fill="#202822" opacity="0.82" />
          <rect x="14" y="84" width="54" height="8" rx="4" fill="#9AA39E" />
          <circle cx="136" cy="84" r="6" fill="#D89B38" />
        </g>

        {/* Primary comparison / saved card */}
        <g
          transform={activeStep === 2 ? 'translate(148, 72) rotate(0)' : 'translate(226, 74) rotate(3)'}
          style={{ transition: 'all 440ms cubic-bezier(0.22, 1, 0.36, 1)' }}
        >
          <rect width="174" height="114" rx="18" fill="#FFFFFF" stroke={activeStep === 2 ? '#C87A57' : '#E4E5DE'} strokeWidth={activeStep === 2 ? 2 : 1} />
          <rect x="14" y="14" width="146" height="46" rx="11" fill="#E8EEE6" />
          <rect x="14" y="72" width="96" height="11" rx="5.5" fill="#173D34" />
          <rect x="14" y="90" width="60" height="8" rx="4" fill="#8E9993" />
          <rect x="118" y="86" width="42" height="14" rx="7" fill="#F3E7D2" />

          {/* Heart settles onto saved card */}
          <g
            transform={activeStep === 2 ? 'translate(140, 31) scale(1)' : 'translate(140, 12) scale(0.5)'}
            opacity={activeStep === 2 ? 1 : 0}
            style={{ transition: 'all 380ms cubic-bezier(0.22, 1, 0.36, 1)' }}
          >
            <circle cx="0" cy="0" r="15" fill="#FFFFFF" stroke="#E4E5DE" />
            <path
              d="M0 7.2L-6.2 1.2C-8.5-1.1-8.5-4.7-6.2-6.8C-4.1-8.6-1.2-7.8 0-5.8C1.2-7.8 4.1-8.6 6.2-6.8C8.5-4.7 8.5-1.1 6.2 1.2L0 7.2Z"
              fill="#C87A57"
            />
          </g>
        </g>
      </g>
    </svg>
  );
}

/**
 * Miniature oak toolbox & house silhouette for the forest-green closing CTA.
 */
export function ClosingCtaIllustration() {
  return (
    <svg viewBox="0 0 380 250" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="190" cy="214" rx="146" ry="18" fill="#0B221C" opacity="0.38" />
      {/* Subtle architectural house silhouette behind */}
      <g transform="translate(154, 24)">
        <path d="M22 68L98 14L174 68V178H22V68Z" fill="#214E43" />
        <polygon points="8,72 98,6 188,72 174,78 98,22 22,78" fill="#C87A57" />
        <rect x="64" y="88" width="68" height="46" rx="6" fill="#F3E7D2" opacity="0.92" />
        <rect x="86" y="136" width="24" height="42" rx="4" fill="#173D34" />
      </g>
      {/* Miniature cream & oak toolbox in foreground */}
      <g transform="translate(54, 118)">
        <rect x="0" y="34" width="168" height="68" rx="12" fill="#EADCC6" />
        <rect x="0" y="54" width="168" height="48" rx="10" fill="#DFCEB4" />
        <path d="M18 34V18C18 10 24 4 32 4H136C144 4 150 10 150 18V34" stroke="#C9A278" strokeWidth="10" strokeLinecap="round" fill="none" />
        <rect x="66" y="48" width="36" height="14" rx="4" fill="#C87A57" />
        {/* Tiny tools peeking */}
        <rect x="28" y="18" width="10" height="22" rx="3" fill="#356D59" transform="rotate(-12 28 18)" />
        <rect x="122" y="16" width="12" height="24" rx="4" fill="#B9CBB5" transform="rotate(14 122 16)" />
      </g>
      {/* Potted plant accent */}
      <g transform="translate(292, 146)">
        <path d="M10 34H42L38 66H14L10 34Z" fill="#C87A57" />
        <ellipse cx="18" cy="22" rx="10" ry="18" transform="rotate(-18 18 22)" fill="#7D9982" />
        <ellipse cx="34" cy="20" rx="10" ry="18" transform="rotate(18 34 20)" fill="#9AB39B" />
      </g>
    </svg>
  );
}

/**
 * Vintage desk telephone, envelope, stationery & indoor sprig for Contact page.
 */
export function ContactIllustration() {
  return (
    <svg viewBox="0 0 340 260" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="170" cy="226" rx="126" ry="15" fill="#173D34" opacity="0.1" />
      {/* Cream stationery & kraft envelope */}
      <g transform="translate(154, 72) rotate(7)">
        <rect x="0" y="0" width="126" height="140" rx="10" fill="#FCFBF7" stroke="#DFD5C2" />
        <line x1="20" y1="30" x2="106" y2="30" stroke="#DDD4C2" strokeWidth="4" strokeLinecap="round" />
        <line x1="20" y1="48" x2="90" y2="48" stroke="#DDD4C2" strokeWidth="4" strokeLinecap="round" />
        <line x1="20" y1="66" x2="98" y2="66" stroke="#DDD4C2" strokeWidth="4" strokeLinecap="round" />
      </g>
      <g transform="translate(148, 142) rotate(-5)">
        <rect x="0" y="0" width="136" height="82" rx="10" fill="#C87A57" />
        <path d="M4 6L68 50L132 6" stroke="#EADCC6" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      {/* Vintage sage desk telephone */}
      <g transform="translate(46, 98)">
        <path d="M22 46L10 108C8 118 16 126 26 126H118C128 126 136 118 134 108L122 46Z" fill="#356D59" />
        <ellipse cx="72" cy="84" rx="28" ry="28" fill="#173D34" />
        <ellipse cx="72" cy="84" rx="22" ry="22" fill="#F7F5EF" />
        <circle cx="72" cy="84" r="7" fill="#C8A15A" />
        <circle cx="72" cy="68" r="3" fill="#B9CBB5" />
        <circle cx="86" cy="76" r="3" fill="#B9CBB5" />
        <circle cx="86" cy="92" r="3" fill="#B9CBB5" />
        <circle cx="72" cy="100" r="3" fill="#B9CBB5" />
        <circle cx="58" cy="92" r="3" fill="#B9CBB5" />
        <circle cx="58" cy="76" r="3" fill="#B9CBB5" />
        {/* Handset */}
        <path d="M8 22C24 2 120 2 136 22C140 28 134 42 122 42H106C98 42 96 34 94 28C82 24 62 24 50 28C48 34 46 42 38 42H22C10 42 4 28 8 22Z" fill="#173D34" />
      </g>
      {/* Small botanical stem */}
      <g transform="translate(260, 26)">
        <path d="M22 86C24 58 22 30 16 10" stroke="#356D59" strokeWidth="2.8" strokeLinecap="round" fill="none" />
        <ellipse cx="10" cy="34" rx="8" ry="14" transform="rotate(-38 10 34)" fill="#7D9982" />
        <ellipse cx="30" cy="48" rx="8" ry="14" transform="rotate(34 30 48)" fill="#9AB39B" />
      </g>
    </svg>
  );
}

/**
 * Miniature closed cottage door, wooden signpost & wandering terracotta pin
 * for the custom 404 "Page not available" view.
 */
export function NotFoundIllustration() {
  return (
    <svg className="notfound-illustration" viewBox="0 0 320 230" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <filter id="nf-shadow" x="-15%" y="-15%" width="130%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="12" floodColor="#173D34" floodOpacity="0.1" />
        </filter>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="160" cy="196" rx="118" ry="15" fill="#173D34" opacity="0.1" />

      {/* Quiet background hills */}
      <path d="M54 190C76 156 122 162 160 172C206 184 242 150 268 190H54Z" fill="#DCE5D9" />

      {/* Winding dashed garden path leading to nowhere */}
      <path d="M128 194C138 176 176 176 182 158" stroke="#B9CBB5" strokeWidth="4" strokeDasharray="6 6" strokeLinecap="round" fill="none" />

      {/* Small miniature cottage in background */}
      <g transform="translate(88, 72)" filter="url(#nf-shadow)">
        <rect x="0" y="42" width="112" height="76" rx="8" fill="#FCFBF7" stroke="#E4E5DE" />
        <polygon points="-12,46 56,-2 124,46" fill="#C87A57" />
        <polygon points="-12,46 56,-2 56,12 -4,52" fill="#B56544" opacity="0.45" />
        {/* Closed arched doorway */}
        <path d="M40 118V82C40 73 47 66 56 66C65 66 72 73 72 82V118H40Z" fill="#173D34" />
        <circle cx="64" cy="95" r="2.8" fill="#EADCC6" />
        {/* Quiet round attic window */}
        <circle cx="56" cy="40" r="10" fill="#DDE8EC" stroke="#B9CBB5" strokeWidth="2.5" />
      </g>

      {/* Wooden direction signpost */}
      <g transform="translate(216, 86)" filter="url(#nf-shadow)">
        <rect x="14" y="18" width="8" height="90" rx="3" fill="#9D7854" />
        <path d="M-2 24H38L48 34L38 44H-2Z" fill="#DFC4A1" />
        <path d="M-4 50H32L-14 60L-4 70H32Z" fill="#C9A278" opacity="0" />
        <path d="M36 52H-6L-16 62L-6 72H36Z" fill="#EADCC6" />
        <circle cx="18" cy="18" r="5" fill="#8E6945" />
        <text x="15" y="38" fill="#173D34" fontSize="12" fontWeight="700" fontFamily="sans-serif">?</text>
      </g>

      {/* Floating lost terracotta location pin */}
      <g transform="translate(158, 38)" filter="url(#nf-shadow)">
        <path
          d="M0 24C-7 13-18 0-18-13a18 18 0 1 1 36 0C18 0 7 13 0 24Z"
          fill="#C87A57"
          stroke="#FFFFFF"
          strokeWidth="3.5"
        />
        <circle cx="0" cy="-13" r="6" fill="#F7F5EF" />
      </g>

      {/* Miniature tree */}
      <g transform="translate(48, 128)">
        <rect x="15" y="30" width="5" height="32" rx="2" fill="#8E6945" />
        <circle cx="17.5" cy="22" r="20" fill="#7D9982" />
        <circle cx="28" cy="18" r="12" fill="#9AB39B" />
      </g>
    </svg>
  );
}

/**
 * Miniature open wooden keepsake box with a terracotta heart bookmark.
 */
export function EmptySavedIllustration() {
  return (
    <svg className="state-illustration" viewBox="0 0 220 165" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="110" cy="138" rx="68" ry="11" fill="#173D34" opacity="0.1" />
      {/* Open lid */}
      <polygon points="48,70 68,36 172,36 152,70" fill="#DFC4A1" />
      {/* Box interior */}
      <polygon points="56,70 164,70 156,96 64,96" fill="#9D7854" />
      {/* Heart bookmark gently rising */}
      <g transform="translate(110, 56)">
        <path d="M-16 0H16V44L0 32L-16 44V0Z" fill="#F7F5EF" stroke="#DFD5C2" />
        <path d="M0 24L-8 16C-11 13-11 8-8 5.5C-5.5 3.4-1.8 4.4 0 7C1.8 4.4 5.5 3.4 8 5.5C11 8 11 13 8 16L0 24Z" fill="#C87A57" />
      </g>
      {/* Box front */}
      <rect x="48" y="70" width="124" height="62" rx="10" fill="#C9A278" />
      <rect x="48" y="70" width="124" height="12" rx="5" fill="#B58B61" />
      <rect x="94" y="96" width="32" height="10" rx="5" fill="#173D34" />
    </svg>
  );
}

/**
 * Brass-rimmed magnifying glass resting over architectural plan lines.
 */
export function EmptySearchIllustration() {
  return (
    <svg className="state-illustration" viewBox="0 0 220 165" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="110" cy="138" rx="68" ry="11" fill="#173D34" opacity="0.09" />
      {/* Architectural plan card */}
      <rect x="52" y="34" width="116" height="86" rx="10" fill="#FFFFFF" stroke="#DFD8CA" strokeWidth="1.5" />
      <line x1="68" y1="54" x2="122" y2="54" stroke="#DCE2DA" strokeWidth="4" strokeLinecap="round" />
      <line x1="68" y1="70" x2="148" y2="70" stroke="#E7ECE6" strokeWidth="4" strokeLinecap="round" />
      <line x1="68" y1="86" x2="108" y2="86" stroke="#E7ECE6" strokeWidth="4" strokeLinecap="round" />
      {/* Magnifying glass */}
      <g transform="translate(88, 42)">
        <line x1="58" y1="58" x2="88" y2="88" stroke="#9D7854" strokeWidth="12" strokeLinecap="round" />
        <circle cx="36" cy="36" r="30" fill="#DDE8EC" fillOpacity="0.55" stroke="#173D34" strokeWidth="7" />
        <path d="M22 24C26 18 34 15 41 17" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.8" />
      </g>
    </svg>
  );
}

/**
 * Miniature toolbox with a gently coiled disconnected cable for API errors.
 */
export function ErrorIllustration() {
  return (
    <svg className="state-illustration" viewBox="0 0 220 165" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <ellipse cx="110" cy="138" rx="68" ry="11" fill="#173D34" opacity="0.1" />
      {/* Disconnected cable halves */}
      <path d="M28 112C50 112 64 98 76 98" stroke="#356D59" strokeWidth="5" strokeLinecap="round" fill="none" />
      <rect x="74" y="90" width="18" height="16" rx="4" fill="#173D34" />
      <line x1="92" y1="95" x2="99" y2="95" stroke="#C8A15A" strokeWidth="3" strokeLinecap="round" />
      <line x1="92" y1="101" x2="99" y2="101" stroke="#C8A15A" strokeWidth="3" strokeLinecap="round" />
      <path d="M192 112C170 112 156 98 144 98" stroke="#C87A57" strokeWidth="5" strokeLinecap="round" fill="none" />
      <rect x="128" y="90" width="18" height="16" rx="4" fill="#C87A57" />
    </svg>
  );
}
