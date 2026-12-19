import type { ServiceId } from '../types';

interface IllustrationProps {
  className?: string;
  variant?: 'light' | 'dark';
}

export function HairStylingIllustration({ className = 'w-full h-full', variant = 'light' }: IllustrationProps) {
  const isDark = variant === 'dark';
  const strokeMain = isDark ? '#FFFFFF' : '#0D1B35';
  const bluePrimary = isDark ? '#8EC1FF' : '#1463FF';
  const blueSoft = isDark ? 'rgba(255,255,255,0.18)' : '#DBEAFE';
  const blueMid = isDark ? '#4FA0FF' : '#60A5FA';

  return (
    <svg
      viewBox="0 0 280 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Ambient pulsing halo */}
      <circle cx="140" cy="112" r="78" fill={blueSoft} className="anim-pulse-ring" />

      {/* Flowing hair waves gently drifting */}
      <g className="anim-wave-drift">
        <path
          d="M26 154C64 118 96 184 138 144C180 104 214 166 254 132"
          stroke={bluePrimary}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M36 174C74 142 104 198 146 164C186 132 216 182 248 156"
          stroke={blueMid}
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.8"
        />
      </g>

      {/* Styling comb floating gently */}
      <g className="anim-float-slow">
        <rect
          x="166"
          y="46"
          width="66"
          height="18"
          rx="9"
          transform="rotate(24 166 46)"
          fill={isDark ? '#1E7DFF' : '#FFFFFF'}
          stroke={strokeMain}
          strokeWidth="2.5"
        />
        <path
          d="M167 66L161 78M177 71L171 83M187 75L181 87M197 80L191 92M207 84L201 96"
          stroke={strokeMain}
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </g>

      {/* Snipping shears */}
      <g transform="translate(118, 96)">
        <g className="anim-snip-top">
          <path
            d="M0 0L-58 -24C-63 -26 -66 -19 -60 -15L-2 8Z"
            fill={isDark ? '#EFF6FF' : '#FFFFFF'}
            stroke={strokeMain}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="28" cy="-14" r="14" stroke={bluePrimary} strokeWidth="4" fill="none" />
          <line x1="2" y1="-2" x2="16" y2="-10" stroke={strokeMain} strokeWidth="3.5" strokeLinecap="round" />
        </g>
        <g className="anim-snip-bottom">
          <path
            d="M0 0L-58 24C-63 26 -66 19 -60 15L-2 -8Z"
            fill={blueSoft}
            stroke={strokeMain}
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <circle cx="28" cy="14" r="14" stroke={bluePrimary} strokeWidth="4" fill="none" />
          <line x1="2" y1="2" x2="16" y2="10" stroke={strokeMain} strokeWidth="3.5" strokeLinecap="round" />
        </g>
        <circle cx="-2" cy="0" r="4.5" fill={strokeMain} />
      </g>

      {/* Sparkle stars */}
      <path
        className="anim-twinkle"
        d="M84 44L87 53L96 56L87 59L84 68L81 59L72 56L81 53L84 44Z"
        fill={bluePrimary}
      />
      <path
        className="anim-twinkle-delay"
        d="M224 102L226 108L232 110L226 112L224 118L222 112L216 110L222 108L224 102Z"
        fill={isDark ? '#FFFFFF' : '#2EA0FF'}
      />
    </svg>
  );
}

export function ShavingIllustration({ className = 'w-full h-full', variant = 'light' }: IllustrationProps) {
  const isDark = variant === 'dark';
  const strokeMain = isDark ? '#FFFFFF' : '#0D1B35';
  const bluePrimary = isDark ? '#8EC1FF' : '#1463FF';
  const blueSoft = isDark ? 'rgba(255,255,255,0.16)' : '#DBEAFE';
  const foamFill = isDark ? '#EFF6FF' : '#FFFFFF';

  return (
    <svg
      viewBox="0 0 280 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="140" cy="112" r="76" fill={blueSoft} className="anim-pulse-ring" />

      {/* Warm steam curls rising smoothly */}
      <g stroke={isDark ? '#BDD9FF' : '#3B82F6'} strokeWidth="3.5" strokeLinecap="round" fill="none">
        <path className="anim-steam-1" d="M84 106C76 92 94 78 86 64" />
        <path className="anim-steam-2" d="M118 98C110 82 128 66 120 50" />
        <path className="anim-steam-3" d="M152 104C144 90 162 76 154 62" />
      </g>

      {/* Steamed towel folded stack */}
      <g className="anim-float-gentle">
        <rect
          x="56"
          y="148"
          width="112"
          height="24"
          rx="12"
          fill={foamFill}
          stroke={strokeMain}
          strokeWidth="2.5"
        />
        <rect
          x="66"
          y="128"
          width="96"
          height="22"
          rx="11"
          fill={isDark ? '#8EC1FF' : '#EFF6FF'}
          stroke={strokeMain}
          strokeWidth="2.5"
        />
        <path d="M82 139H146" stroke={bluePrimary} strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* Shave brush */}
      <g transform="translate(194, 114)">
        <g className="anim-brush-sweep">
          <path
            d="M-16 0C-18 -20 -10 -34 0 -36C10 -34 18 -20 16 0Z"
            fill={foamFill}
            stroke={strokeMain}
            strokeWidth="2.5"
          />
          <path d="M-8 -8L-4 -24M0 -8V-28M8 -8L4 -24" stroke={bluePrimary} strokeWidth="2" strokeLinecap="round" />
          <rect x="-14" y="0" width="28" height="12" rx="4" fill={bluePrimary} stroke={strokeMain} strokeWidth="2.5" />
          <path d="M-11 12H11L15 44C15 50 9 54 0 54C-9 54 -15 50 -15 44L-11 12Z" fill={strokeMain} />
        </g>
      </g>

      {/* Gliding straight razor */}
      <g className="anim-glide-razor">
        <path
          d="M72 82L134 62L140 78L76 94C71 95 68 85 72 82Z"
          fill={foamFill}
          stroke={strokeMain}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M134 66L194 42C200 39 205 47 199 52L140 78Z"
          fill={bluePrimary}
          stroke={strokeMain}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle cx="136" cy="70" r="3.5" fill={strokeMain} />
      </g>

      {/* Foam dots */}
      <circle cx="232" cy="70" r="6" fill={foamFill} opacity="0.9" className="anim-drop-bob" />
      <circle cx="48" cy="112" r="4.5" fill={bluePrimary} opacity="0.7" className="anim-drop-bob-delay" />
    </svg>
  );
}

export function BeautyTreatmentIllustration({ className = 'w-full h-full', variant = 'light' }: IllustrationProps) {
  const isDark = variant === 'dark';
  const strokeMain = isDark ? '#FFFFFF' : '#0D1B35';
  const bluePrimary = isDark ? '#8EC1FF' : '#1463FF';
  const blueSoft = isDark ? 'rgba(255,255,255,0.16)' : '#DBEAFE';
  const surface = isDark ? '#EFF6FF' : '#FFFFFF';

  return (
    <svg
      viewBox="0 0 280 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Radiant pulsing aura */}
      <circle cx="140" cy="110" r="82" fill={blueSoft} className="anim-pulse-ring" />
      <circle
        cx="140"
        cy="110"
        r="62"
        stroke={bluePrimary}
        strokeWidth="2"
        strokeDasharray="6 8"
        opacity="0.7"
        className="anim-wave-drift"
      />

      {/* Skincare serum dropper bottle */}
      <g className="anim-float-slow">
        <rect
          x="108"
          y="88"
          width="64"
          height="84"
          rx="16"
          fill={surface}
          stroke={strokeMain}
          strokeWidth="2.5"
        />
        <rect x="124" y="72" width="32" height="16" rx="5" fill={bluePrimary} stroke={strokeMain} strokeWidth="2.5" />
        <rect x="131" y="50" width="18" height="22" rx="9" fill={strokeMain} />
        <rect x="120" y="114" width="40" height="36" rx="8" fill={isDark ? '#DBEAFE' : '#EFF6FF'} />
        <path d="M128 128H152M132 138H148" stroke={bluePrimary} strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* Botanical leaves */}
      <g className="anim-float-gentle">
        <path
          d="M108 158C76 156 54 134 56 102C88 104 108 126 108 158Z"
          fill={isDark ? '#4FA0FF' : '#93C5FD'}
          stroke={strokeMain}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M106 156C88 136 74 122 60 106" stroke={strokeMain} strokeWidth="2" strokeLinecap="round" />
      </g>

      <g className="anim-wave-drift-reverse">
        <path
          d="M172 158C202 156 222 136 220 106C190 108 172 128 172 158Z"
          fill={bluePrimary}
          stroke={strokeMain}
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path d="M174 156C192 138 206 124 218 110" stroke={isDark ? '#FFFFFF' : '#FFFFFF'} strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* Hydration droplets bobbing */}
      <path
        className="anim-drop-bob"
        d="M78 58C78 58 68 72 68 78C68 83.5228 72.4772 88 78 88C83.5228 88 88 83.5228 88 78C88 72 78 58 78 58Z"
        fill={bluePrimary}
      />
      <path
        className="anim-drop-bob-delay"
        d="M206 60C206 60 198 71 198 76C198 80.4183 201.582 84 206 84C210.418 84 214 80.4183 214 76C214 71 206 60 206 60Z"
        fill={surface}
        stroke={bluePrimary}
        strokeWidth="2"
      />

      {/* Radiance sparkles */}
      <path
        className="anim-twinkle"
        d="M140 22L143 32L153 35L143 38L140 48L137 38L127 35L137 32L140 22Z"
        fill={bluePrimary}
      />
      <path
        className="anim-twinkle-delay"
        d="M226 154L228 161L235 163L228 165L226 172L224 165L217 163L224 161L226 154Z"
        fill={isDark ? '#FFFFFF' : '#2EA0FF'}
      />
    </svg>
  );
}

export function NailsBrowsIllustration({ className = 'w-full h-full', variant = 'light' }: IllustrationProps) {
  const isDark = variant === 'dark';
  const strokeMain = isDark ? '#FFFFFF' : '#0D1B35';
  const bluePrimary = isDark ? '#8EC1FF' : '#1463FF';
  const blueSoft = isDark ? 'rgba(255,255,255,0.16)' : '#DBEAFE';
  const surface = isDark ? '#EFF6FF' : '#FFFFFF';

  return (
    <svg
      viewBox="0 0 280 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="140" cy="112" r="76" fill={blueSoft} className="anim-pulse-ring" />

      {/* Glossy polish ribbon stroke */}
      <g className="anim-wave-drift">
        <path
          d="M38 158C78 134 112 184 156 164C198 144 220 170 246 152"
          stroke={bluePrimary}
          strokeWidth="12"
          strokeLinecap="round"
          opacity="0.28"
        />
      </g>

      {/* Nail polish bottle */}
      <g className="anim-float-slow">
        <rect
          x="74"
          y="96"
          width="66"
          height="66"
          rx="14"
          fill={surface}
          stroke={strokeMain}
          strokeWidth="2.5"
        />
        <rect x="84" y="114" width="46" height="38" rx="8" fill={bluePrimary} />
        <rect x="93" y="48" width="28" height="48" rx="6" fill={strokeMain} />
        <path d="M96 122H118" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
      </g>

      {/* Brow arch & brush contour */}
      <g className="anim-float-gentle">
        <path
          d="M160 92C178 72 208 68 232 82C214 82 188 86 168 102Z"
          fill={strokeMain}
        />
        <g transform="translate(194, 146)">
          <g className="anim-brush-sweep">
            <rect x="-5" y="-36" width="10" height="48" rx="5" fill={bluePrimary} stroke={strokeMain} strokeWidth="2.5" />
            <path d="M-8 -36H8L5 -54H-5L-8 -36Z" fill={surface} stroke={strokeMain} strokeWidth="2.5" strokeLinejoin="round" />
          </g>
        </g>
      </g>

      {/* Gloss sparkle highlights */}
      <path
        className="anim-twinkle"
        d="M150 44L153 53L162 56L153 59L150 68L147 59L138 56L147 53L150 44Z"
        fill={bluePrimary}
      />
      <path
        className="anim-twinkle-delay"
        d="M52 72L54 79L61 81L54 83L52 90L50 83L43 81L50 79L52 72Z"
        fill={isDark ? '#FFFFFF' : '#2EA0FF'}
      />
    </svg>
  );
}

export function ServiceIllustration({
  serviceId,
  className,
  variant = 'light',
}: {
  serviceId: ServiceId;
  className?: string;
  variant?: 'light' | 'dark';
}) {
  switch (serviceId) {
    case 'hair-styling':
      return <HairStylingIllustration className={className} variant={variant} />;
    case 'shaving':
      return <ShavingIllustration className={className} variant={variant} />;
    case 'beauty':
      return <BeautyTreatmentIllustration className={className} variant={variant} />;
    case 'nails-brows':
      return <NailsBrowsIllustration className={className} variant={variant} />;
  }
}

export function HeroAccentRibbon({ className = 'w-full h-12' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="none"
      className={className}
      aria-hidden="true"
    >
      <path
        className="anim-wave-drift"
        d="M-40 36C180 4 360 66 580 34C800 2 1020 62 1260 28C1360 14 1420 20 1480 26V72H-40V36Z"
        fill="#EFF6FF"
      />
      <path
        className="anim-wave-drift-reverse"
        d="M-40 48C200 18 420 74 660 44C900 14 1140 68 1480 34V72H-40V48Z"
        fill="#DBEAFE"
        opacity="0.7"
      />
    </svg>
  );
}
