import React from 'react';

/**
 * Bespoke soft-3D-shaded architectural illustrations for each of the six
 * service categories. Supports subtle composition variation via `variant`.
 */
export function ServiceIllustration({ category, variant = 0 }) {
  const alt = Number(variant) % 2 === 1;
  const uid = `svc-${category.replace(/\s+/g, '').toLowerCase()}-${alt ? 'b' : 'a'}`;

  if (category === 'Cleaning') {
    return (
      <svg viewBox="0 0 220 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id={`${uid}-bucket`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#FDFBF7" />
            <stop offset="55%" stopColor="#EFECE3" />
            <stop offset="100%" stopColor="#D7D2C6" />
          </linearGradient>
          <linearGradient id={`${uid}-bottle`} x1="0" y1="0" x2="1" y2="0.6">
            <stop offset="0%" stopColor="#699180" />
            <stop offset="100%" stopColor="#356D59" />
          </linearGradient>
          <linearGradient id={`${uid}-cloth`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E4B094" />
            <stop offset="100%" stopColor="#C87A57" />
          </linearGradient>
        </defs>
        <ellipse cx="110" cy="148" rx="74" ry="13" fill="#173D34" opacity="0.1" />
        {/* Wooden brush handle leaning */}
        <g transform={alt ? 'translate(148, 22) rotate(16)' : 'translate(54, 24) rotate(-18)'}>
          <rect x="0" y="0" width="9" height="92" rx="4.5" fill="#C9A278" />
          <rect x="1" y="0" width="3" height="92" rx="1.5" fill="#DFC3A0" />
          <rect x="-13" y="88" width="35" height="14" rx="5" fill="#9D7854" />
          <rect x="-12" y="99" width="33" height="15" rx="4" fill="#EFE9DE" />
          <line x1="-6" y1="101" x2="-6" y2="112" stroke="#D5CEC0" strokeWidth="1.4" />
          <line x1="2" y1="101" x2="2" y2="112" stroke="#D5CEC0" strokeWidth="1.4" />
          <line x1="10" y1="101" x2="10" y2="112" stroke="#D5CEC0" strokeWidth="1.4" />
        </g>
        {/* Cream ceramic bucket */}
        <g transform={alt ? 'translate(46, 70)' : 'translate(76, 68)'}>
          <path d="M12 18L4 68C3 76 18 82 40 82C62 82 77 76 76 68L68 18Z" fill={`url(#${uid}-bucket)`} />
          <ellipse cx="40" cy="18" rx="28" ry="8" fill="#D5D0C3" />
          <ellipse cx="40" cy="18" rx="23" ry="5.5" fill="#9EB9AC" />
          <path d="M8 32C22 39 58 39 72 32" stroke="#356D59" strokeWidth="5" strokeLinecap="round" opacity="0.88" />
          <path d="M10 18C10 2 70 2 70 18" stroke="#6E7B75" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        </g>
        {/* Folded terracotta towel */}
        <g transform={alt ? 'translate(114, 114)' : 'translate(36, 116)'}>
          <rect x="0" y="10" width="60" height="22" rx="9" fill={`url(#${uid}-cloth)`} />
          <rect x="2" y="0" width="56" height="19" rx="8" fill="#E3AB8F" />
          <path d="M6 12C20 15 40 15 54 12" stroke="#B56544" strokeWidth="1.8" opacity="0.5" />
        </g>
        {/* Spray bottle */}
        <g transform={alt ? 'translate(118, 56)' : 'translate(148, 60)'}>
          <rect x="4" y="34" width="32" height="52" rx="11" fill={`url(#${uid}-bottle)`} />
          <rect x="9" y="42" width="7" height="36" rx="3.5" fill="#8BB2A0" opacity="0.45" />
          <rect x="13" y="20" width="14" height="16" rx="3" fill="#FBF9F4" />
          <path d="M8 20H36C38 20 40 14 34 11L18 9C11 9 8 14 8 20Z" fill="#F4F1E9" />
          <rect x="35" y="12" width="8" height="6" rx="2" fill="#C87A57" />
          <path d="M27 21L33 32" stroke="#D8D2C6" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  if (category === 'Electrical') {
    return (
      <svg viewBox="0 0 220 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <radialGradient id={`${uid}-bulb`} cx="40%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFFDF2" />
            <stop offset="65%" stopColor="#F8E2B0" />
            <stop offset="100%" stopColor="#E1BE75" />
          </radialGradient>
          <linearGradient id={`${uid}-brass`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#DFBA74" />
            <stop offset="50%" stopColor="#C89E4F" />
            <stop offset="100%" stopColor="#9A7532" />
          </linearGradient>
        </defs>
        <ellipse cx="110" cy="148" rx="70" ry="13" fill="#173D34" opacity="0.1" />
        {/* Soft coiled wire */}
        <path
          d={alt ? 'M38 134C56 112 84 148 118 132C152 116 172 138 186 126' : 'M34 128C62 146 92 108 128 134C152 150 172 128 186 118'}
          stroke="#173D34"
          strokeWidth="4.5"
          strokeLinecap="round"
          fill="none"
        />
        {/* Sculptural frosted bulb */}
        <g transform={alt ? 'translate(88, 22) rotate(8)' : 'translate(76, 20) rotate(-6)'}>
          <path
            d="M36 6C17 6 4 20 4 38C4 52 13 62 18 71C20 75 21 80 21 84H51C51 80 52 75 54 71C59 62 68 52 68 38C68 20 55 6 36 6Z"
            fill={`url(#${uid}-bulb)`}
          />
          <path d="M27 72V49C27 43 32 41 36 46C40 41 45 43 45 49V72" stroke="#B68A38" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <ellipse cx="22" cy="27" rx="8" ry="13" transform="rotate(24 22 27)" fill="#FFFFFF" opacity="0.55" />
          <rect x="20" y="83" width="32" height="20" rx="5" fill={`url(#${uid}-brass)`} />
          <line x1="20" y1="90" x2="52" y2="90" stroke="#8C6A2D" strokeWidth="1.8" />
          <line x1="20" y1="96" x2="52" y2="96" stroke="#8C6A2D" strokeWidth="1.8" />
          <path d="M27 103H45L42 110H30L27 103Z" fill="#5D645F" />
        </g>
        {/* Minimal brass wall switch plate */}
        <g transform={alt ? 'translate(34, 68)' : 'translate(142, 66)'}>
          <rect x="0" y="0" width="44" height="58" rx="8" fill="#FCFBF7" stroke="#DFD5C2" strokeWidth="2" />
          <rect x="13" y="14" width="18" height="30" rx="4" fill="#EFEAE0" />
          <rect x="15" y="16" width="14" height="14" rx="2.5" fill="#C89E4F" />
          <circle cx="22" cy="7" r="2" fill="#B5AB9A" />
          <circle cx="22" cy="51" r="2" fill="#B5AB9A" />
        </g>
      </svg>
    );
  }

  if (category === 'Plumbing') {
    return (
      <svg viewBox="0 0 220 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id={`${uid}-metal`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EFF3F4" />
            <stop offset="45%" stopColor="#C4D0D4" />
            <stop offset="100%" stopColor="#8A9BA1" />
          </linearGradient>
          <linearGradient id={`${uid}-copper`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#DF9D7C" />
            <stop offset="50%" stopColor="#C87A57" />
            <stop offset="100%" stopColor="#9A5638" />
          </linearGradient>
          <linearGradient id={`${uid}-drop`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#93CDDC" />
            <stop offset="100%" stopColor="#3B7F94" />
          </linearGradient>
        </defs>
        <ellipse cx="110" cy="149" rx="74" ry="12" fill="#173D34" opacity="0.1" />
        {/* Copper pipe run */}
        <path
          d={alt ? 'M26 122H112C126 122 132 114 132 100V58' : 'M38 118H154C168 118 176 108 176 92V68'}
          stroke={`url(#${uid}-copper)`}
          strokeWidth="16"
          strokeLinecap="round"
          fill="none"
        />
        {/* Metallic collar flanges */}
        <rect x={alt ? '56' : '64'} y={alt ? '111' : '107'} width="10" height="22" rx="3" fill={`url(#${uid}-metal)`} />
        {/* Gooseneck faucet */}
        <g transform={alt ? 'translate(88, 22)' : 'translate(62, 24)'}>
          <rect x="6" y="76" width="28" height="10" rx="4" fill={`url(#${uid}-metal)`} />
          <path d="M20 76V36C20 14 64 14 64 38V50" stroke={`url(#${uid}-metal)`} strokeWidth="14" strokeLinecap="round" fill="none" />
          <rect x="-8" y="64" width="26" height="7" rx="3.5" fill="#C87A57" />
          <path d="M64 62C64 62 54 78 54 84C54 89.5 58.5 94 64 94C69.5 94 74 89.5 74 84C74 78 64 62 64 62Z" fill={`url(#${uid}-drop)`} />
          <ellipse cx="60.5" cy="81" rx="2.5" ry="4.5" fill="#FFFFFF" opacity="0.55" />
        </g>
        {/* Minimal wrench resting */}
        <g transform={alt ? 'translate(148, 92) rotate(-28)' : 'translate(116, 128) rotate(-14)'}>
          <rect x="0" y="0" width="60" height="10" rx="5" fill="#5D7078" />
          <circle cx="0" cy="5" r="10" fill="#5D7078" />
          <rect x="-12" y="1" width="12" height="8" rx="2" fill="#DDE8EC" />
        </g>
      </svg>
    );
  }

  if (category === 'Carpentry') {
    return (
      <svg viewBox="0 0 220 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id={`${uid}-oak`} x1="0" y1="0" x2="1" y2="0.4">
            <stop offset="0%" stopColor="#E6CCAA" />
            <stop offset="60%" stopColor="#CCA478" />
            <stop offset="100%" stopColor="#AB8259" />
          </linearGradient>
          <linearGradient id={`${uid}-darkwood`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#B88E64" />
            <stop offset="100%" stopColor="#8B6644" />
          </linearGradient>
        </defs>
        <ellipse cx="110" cy="148" rx="74" ry="13" fill="#173D34" opacity="0.1" />
        {/* Sculpted oak three-legged stool */}
        <g transform={alt ? 'translate(84, 58)' : 'translate(48, 56)'}>
          <line x1="20" y1="26" x2="10" y2="86" stroke={`url(#${uid}-darkwood)`} strokeWidth="9" strokeLinecap="round" />
          <line x1="46" y1="28" x2="46" y2="90" stroke="#7E5B3C" strokeWidth="9" strokeLinecap="round" />
          <line x1="72" y1="26" x2="82" y2="86" stroke={`url(#${uid}-darkwood)`} strokeWidth="9" strokeLinecap="round" />
          <ellipse cx="46" cy="24" rx="46" ry="12" fill={`url(#${uid}-oak)`} />
          <path d="M0 24C0 31 20 36 46 36C72 36 92 31 92 24V16C92 23 72 28 46 28C20 28 0 23 0 16V24Z" fill="#B58B61" />
        </g>
        {/* Brass & oak mallet / hammer */}
        <g transform={alt ? 'translate(34, 48) rotate(-22)' : 'translate(132, 34) rotate(18)'}>
          <rect x="20" y="24" width="12" height="82" rx="5" fill={`url(#${uid}-oak)`} />
          <rect x="0" y="8" width="52" height="22" rx="6" fill="#173D34" />
          <rect x="0" y="8" width="10" height="22" rx="3" fill="#C8A15A" />
          <rect x="42" y="8" width="10" height="22" rx="3" fill="#C8A15A" />
        </g>
        {/* Compact measuring tape */}
        <g transform={alt ? 'translate(40, 112)' : 'translate(138, 110)'}>
          <rect x="0" y="0" width="42" height="34" rx="11" fill="#C87A57" />
          <circle cx="21" cy="17" r="9" fill="#173D34" />
          <rect x="34" y="24" width="20" height="6" rx="2" fill="#E8CA7A" />
        </g>
      </svg>
    );
  }

  if (category === 'AC Repair') {
    return (
      <svg viewBox="0 0 220 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id={`${uid}-body`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="70%" stopColor="#F2F4F1" />
            <stop offset="100%" stopColor="#DCE3DF" />
          </linearGradient>
        </defs>
        <ellipse cx="110" cy="148" rx="70" ry="11" fill="#173D34" opacity="0.08" />
        {/* Restrained cool airflow ribbons */}
        <path d="M72 96C66 116 56 126 52 138" stroke="#6EB2BE" strokeWidth="3.5" strokeLinecap="round" opacity="0.55" />
        <path d="M110 98C108 118 104 130 102 142" stroke="#6EB2BE" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
        <path d="M148 96C150 116 156 128 162 138" stroke="#6EB2BE" strokeWidth="3.5" strokeLinecap="round" opacity="0.5" />
        {/* Modern minimalist wall-mounted AC unit */}
        <g transform="translate(26, 38)">
          <rect x="6" y="10" width="160" height="58" rx="14" fill="#173D34" opacity="0.08" />
          <rect x="0" y="0" width="168" height="58" rx="14" fill={`url(#${uid}-body)`} stroke="#D9E0DC" strokeWidth="1.5" />
          <line x1="16" y1="34" x2="152" y2="34" stroke="#E0E6E2" strokeWidth="1.5" />
          <rect x="18" y="40" width="132" height="12" rx="4" fill="#465955" />
          <rect x="20" y="46" width="128" height="5" rx="2.5" fill="#F8FAF8" />
          <circle cx="144" cy="18" r="4" fill="#356D59" />
          <rect x="22" y="15" width="32" height="5" rx="2.5" fill="#CBD5D0" />
        </g>
        {/* Minimal remote control */}
        <g transform="translate(154, 102) rotate(12)">
          <rect x="0" y="0" width="24" height="44" rx="6" fill="#23302B" />
          <rect x="4" y="5" width="16" height="12" rx="2.5" fill="#B9D6DC" />
          <circle cx="12" cy="25" r="3" fill="#C87A57" />
          <circle cx="8" cy="34" r="1.8" fill="#6F8079" />
          <circle cx="16" cy="34" r="1.8" fill="#6F8079" />
        </g>
      </svg>
    );
  }

  // Painting
  return (
    <svg viewBox="0 0 220 180" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id={`${uid}-can`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFFDF9" />
          <stop offset="55%" stopColor="#EFECE3" />
          <stop offset="100%" stopColor="#D6D0C2" />
        </linearGradient>
        <linearGradient id={`${uid}-terra`} x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0%" stopColor="#DF9E80" />
          <stop offset="100%" stopColor="#C16E4A" />
        </linearGradient>
      </defs>
      <ellipse cx="110" cy="148" rx="74" ry="12" fill="#173D34" opacity="0.1" />
      {/* Colour swatch fan cards */}
      <g transform="translate(132, 46)">
        <rect x="0" y="10" width="28" height="68" rx="6" fill="#B9CBB5" transform="rotate(-12 14 78)" />
        <rect x="14" y="6" width="28" height="72" rx="6" fill="#EADCC6" transform="rotate(6 28 78)" />
        <rect x="26" y="14" width="28" height="64" rx="6" fill="#173D34" transform="rotate(20 40 78)" />
      </g>
      {/* Terracotta paint bucket */}
      <g transform="translate(46, 68)">
        <rect x="0" y="6" width="76" height="70" rx="8" fill={`url(#${uid}-can)`} />
        <path d="M0 16H76V34C66 39 58 29 48 36C38 43 32 30 22 36C12 42 6 33 0 36V16Z" fill={`url(#${uid}-terra)`} />
        <ellipse cx="38" cy="8" rx="38" ry="9" fill="#D9D3C7" />
        <ellipse cx="38" cy="8" rx="32" ry="6" fill="#C87A57" />
        <path d="M2 16C2 -10 74 -10 74 16" stroke="#76817B" strokeWidth="2.8" fill="none" strokeLinecap="round" />
      </g>
      {/* Paint roller */}
      <g transform="translate(88, 22) rotate(12)">
        <rect x="0" y="0" width="54" height="22" rx="9" fill={`url(#${uid}-terra)`} />
        <rect x="6" y="3" width="42" height="5" rx="2.5" fill="#EBB49A" opacity="0.55" />
        <path d="M54 11H64V26H32V42" stroke="#85928E" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <rect x="25" y="40" width="14" height="32" rx="6" fill="#C9A278" />
      </g>
    </svg>
  );
}
