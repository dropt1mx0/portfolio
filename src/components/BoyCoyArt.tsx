import React from 'react';

export const MascotLogoMark: React.FC<{ size?: number }> = ({ size = 40 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <circle cx="32" cy="34" r="24" fill="#2c2a29" />
    {/* Cheeky cap / hair */}
    <path
      d="M10 27c2-11 11-18 23-18 11 0 20 6 22 17-5-4-11-6-22-6-11 0-17 2-23 7Z"
      fill="#1b1918"
    />
    <path
      d="M25 10c3-4 10-5 15-2-2 2-4 3-7 3-3 0-6 0-8-1Z"
      fill="#f15d58"
    />
    {/* Face */}
    <circle cx="32" cy="36" r="17" fill="#f7c59f" />
    {/* Eyes */}
    <circle cx="25" cy="34" r="2.7" fill="#2c2a29" />
    <circle cx="39" cy="34" r="2.7" fill="#2c2a29" />
    <path d="M21 29.5 29 31.5" stroke="#2c2a29" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M43 29.5 35 31.5" stroke="#2c2a29" strokeWidth="2.4" strokeLinecap="round" />
    {/* Grin */}
    <path
      d="M23 41c2.5 5.5 15.5 5.5 18 0Z"
      fill="#2c2a29"
    />
    <rect x="28" y="41" width="3.5" height="3" rx="0.6" fill="#ffffff" />
    <rect x="32.5" y="41" width="3.5" height="3" rx="0.6" fill="#ffffff" />
  </svg>
);

export const HeroMascot: React.FC<{
  bubbleTop: string;
  bubbleBottom: string;
  parallaxY: number;
}> = ({ bubbleTop, bubbleBottom, parallaxY }) => (
  <div className="hero-mascot-wrap">
    {/* Stylized coral cloud streaks behind the character */}
    <svg
      className="hero-streaks"
      viewBox="0 0 420 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <g fill="#df4b46" opacity="0.65">
        <rect x="60" y="34" width="180" height="14" rx="7" />
        <rect x="140" y="54" width="210" height="12" rx="6" />
        <rect x="30" y="76" width="280" height="16" rx="8" />
        <rect x="95" y="102" width="250" height="14" rx="7" />
        <rect x="20" y="128" width="320" height="18" rx="9" />
        <rect x="65" y="156" width="290" height="14" rx="7" />
        <rect x="115" y="180" width="220" height="12" rx="6" />
        <rect x="85" y="204" width="190" height="14" rx="7" />
      </g>
    </svg>

    {/* Inked Speech Bubble */}
    <div
      className="hero-speech-bubble"
      style={{ transform: `translate3d(0, ${parallaxY * -0.06}px, 0)` }}
    >
      <svg className="bubble-bg" viewBox="0 0 260 190" fill="none" aria-hidden="true">
        {/* Splash droplets */}
        <path
          d="M22 40c-9-9-11-23-3-30 7 6 12 18 3 30Z"
          fill="#2c2a29"
        />
        <path d="M12 52c-6-2-9-8-6-13 5 2 8 7 6 13Z" fill="#2c2a29" />
        {/* Main organic speech blob */}
        <path
          d="M142 14c54 0 96 34 96 76 0 40-37 72-86 76-15 1-23 11-36 20 4-11 2-18-5-22-46-11-76-40-76-74 0-42 53-76 107-76Z"
          fill="#2c2a29"
        />
        {/* Inner ink accent arc */}
        <path
          d="M65 56c16-22 50-34 86-31"
          stroke="#f15d58"
          strokeWidth="2.5"
          strokeLinecap="round"
          opacity="0.55"
        />
      </svg>
      <div className="bubble-text">
        <span>{bubbleTop}</span>
        <span>{bubbleBottom}</span>
      </div>
    </div>

    {/* Articulated Cyber-Builder Mascot */}
    <svg
      className="hero-bot-svg"
      viewBox="0 0 260 250"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ transform: `translate3d(0, ${parallaxY * 0.04}px, 0)` }}
      role="img"
      aria-label="dropt1m mascot"
    >
      {/* Left segmented waving arm */}
      <g className="bot-arm-left">
        <path
          d="M78 138c-22-4-38-20-40-44"
          stroke="#2c2a29"
          strokeWidth="22"
          strokeLinecap="round"
        />
        <path
          d="M78 138c-22-4-38-20-40-44"
          stroke="#f15d58"
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray="4 7"
        />
        {/* Claw */}
        <path
          d="M27 83c-5-11 0-23 11-26l4 10c-5 2-6 8-4 13l-11 3Z"
          fill="#2c2a29"
        />
        <path
          d="M49 83c5-11 0-23-11-26l-4 10c5 2 6 8 4 13l11 3Z"
          fill="#2c2a29"
        />
        <circle cx="38" cy="86" r="8" fill="#2c2a29" />
        <circle cx="38" cy="86" r="3.5" fill="#f15d58" />
      </g>

      {/* Right segmented arm */}
      <g className="bot-arm-right">
        <path
          d="M180 138c22 6 34 22 31 44"
          stroke="#2c2a29"
          strokeWidth="22"
          strokeLinecap="round"
        />
        <path
          d="M180 138c22 6 34 22 31 44"
          stroke="#f15d58"
          strokeWidth="14"
          strokeLinecap="round"
          strokeDasharray="4 7"
        />
        <circle cx="211" cy="186" r="8" fill="#2c2a29" />
        <path
          d="M201 190c-4 10 2 21 10 23l3-9c-4-2-5-7-3-12l-10-2Z"
          fill="#2c2a29"
        />
        <path
          d="M221 190c4 10-2 21-10 23l-3-9c4-2 5-7 3-12l10-2Z"
          fill="#2c2a29"
        />
      </g>

      {/* Stubby legs */}
      <rect x="97" y="192" width="22" height="36" rx="11" fill="#2c2a29" transform="rotate(8 108 192)" />
      <rect x="137" y="192" width="22" height="36" rx="11" fill="#2c2a29" transform="rotate(8 148 192)" />

      {/* Torso */}
      <path
        d="M78 112h104l-6 78c-1 10-9 16-20 16h-52c-11 0-19-6-20-16l-6-78Z"
        fill="#2c2a29"
      />
      {/* Chest badge */}
      <rect x="111" y="138" width="38" height="22" rx="6" fill="#1e1c1b" />
      <text
        x="130"
        y="153"
        textAnchor="middle"
        fill="#f15d58"
        fontSize="11"
        fontWeight="800"
        fontFamily="monospace"
      >
        &lt;/&gt;
      </text>

      {/* Head */}
      <path
        d="M78 105c0-29 23-51 52-51s52 22 52 51H78Z"
        fill="#2c2a29"
      />
      {/* Antennae */}
      <path d="M104 60 92 42" stroke="#2c2a29" strokeWidth="6" strokeLinecap="round" />
      <path d="M156 60 168 42" stroke="#2c2a29" strokeWidth="6" strokeLinecap="round" />

      {/* Mischievous eyes */}
      <ellipse cx="110" cy="84" rx="7" ry="6.5" fill="#f15d58" />
      <ellipse cx="150" cy="84" rx="7" ry="6.5" fill="#f15d58" />
      <circle cx="111" cy="84" r="2.5" fill="#2c2a29" />
      <circle cx="151" cy="84" r="2.5" fill="#2c2a29" />
      {/* Angry-cute eyebrows */}
      <path d="M98 73 121 81" stroke="#2c2a29" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M162 73 139 81" stroke="#2c2a29" strokeWidth="5.5" strokeLinecap="round" />
    </svg>
  </div>
);

export const CloudTransition: React.FC<{ scrollY: number }> = ({ scrollY }) => {
  const shiftA = Math.max(-40, Math.min(40, (scrollY - 350) * 0.04));
  const shiftB = Math.max(-60, Math.min(60, (scrollY - 350) * -0.05));

  return (
    <div className="transition-clouds" aria-hidden="true">
      {/* Main cream cloud bank rising from bottom of coral hero */}
      <svg
        className="cloud-bank-svg"
        viewBox="0 0 1440 230"
        preserveAspectRatio="none"
      >
        <path
          d="M0 155 C60 95, 150 95, 200 142 C240 100, 325 100, 370 148 C430 92, 520 96, 575 148 C635 82, 745 84, 800 145 C860 96, 945 100, 995 148 C1050 94, 1140 94, 1195 144 C1260 80, 1375 82, 1440 140 L1440 230 L0 230 Z"
          fill="#ebe7d8"
          opacity="0.6"
        />
        <path
          d="M0 185 C45 118, 130 112, 185 162 C230 120, 315 124, 360 170 C410 115, 515 112, 565 168 C615 125, 705 128, 755 170 C815 108, 920 112, 975 168 C1030 124, 1120 125, 1170 168 C1225 102, 1350 96, 1440 155 L1440 230 L0 230 Z"
          fill="#dfdccb"
        />
      </svg>

      {/* Coral accent puffs floating over the cream section transition */}
      <div className="coral-cloud-strip">
        <svg
          className="coral-puffs"
          viewBox="0 0 1440 170"
          preserveAspectRatio="none"
          style={{ transform: `translate3d(${shiftA}px, 0, 0)` }}
        >
          <g fill="#f15d58">
            {/* Puff 1 */}
            <path d="M180 95c0-17 15-31 34-31 12 0 22 5 28 14 7-4 15-4 22 1 11 0 20 8 20 18 0 10-9 18-20 18H196c-9 0-16-9-16-20Z" />
            {/* Puff 2 */}
            <path d="M520 108c0-15 13-27 30-27 11 0 20 5 25 13 6-3 14-2 19 2 10 0 17 7 17 16 0 9-8 16-18 16h-57c-9 0-16-9-16-20Z" />
            {/* Puff 3 */}
            <path d="M1010 88c0-20 18-36 40-36 14 0 26 6 33 17 8-4 18-3 25 2 13 0 23 10 23 22s-10 21-23 21h-78c-11 0-20-11-20-26Z" />
          </g>
        </svg>
        <svg
          className="coral-puffs coral-puffs-front"
          viewBox="0 0 1440 170"
          preserveAspectRatio="none"
          style={{ transform: `translate3d(${shiftB}px, 0, 0)` }}
        >
          <g fill="#e9524d">
            <path d="M60 132c0-13 12-23 26-23 9 0 17 4 21 10 5-3 12-2 16 2 8 0 15 6 15 14 0 7-7 13-15 13H74c-8 0-14-7-14-16Z" />
            <path d="M350 135c0-22 20-40 45-40 16 0 30 7 38 19 9-5 20-4 28 2 14 0 26 11 26 24 0 13-12 24-26 24h-88c-13 0-23-13-23-29Z" />
            <path d="M770 124c0-18 16-32 36-32 13 0 24 6 30 15 7-4 16-3 22 2 12 0 21 9 21 19 0 11-9 20-21 20h-70c-10 0-18-11-18-24Z" />
            <path d="M1240 134c0-16 14-29 32-29 11 0 21 5 26 13 6-3 14-2 19 2 10 0 18 8 18 17s-8 17-18 17h-62c-9 0-15-9-15-20Z" />
          </g>
        </svg>
      </div>
    </div>
  );
};

export const MountainTransition: React.FC<{ scrollY: number }> = ({ scrollY }) => {
  const planeShift = Math.max(-50, Math.min(70, (scrollY - 1250) * 0.08));

  return (
    <div className="transition-mountains" aria-hidden="true">
      {/* Paper airplanes drifting above peaks */}
      <svg
        className="paper-planes-svg"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        style={{ transform: `translate3d(${planeShift}px, 0, 0)` }}
      >
        <g fill="#f5f3ea">
          <polygon points="240,68 300,45 270,76" />
          <polygon points="270,76 300,45 276,84" fill="#ccc7b4" />
          <polygon points="790,48 860,24 824,62" />
          <polygon points="824,62 860,24 832,72" fill="#ccc7b4" />
          <polygon points="1160,64 1212,46 1186,74" />
        </g>
      </svg>

      {/* Multi-layered geometric mountain range */}
      <svg
        className="mountains-svg"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
      >
        {/* Distant ochre ridge */}
        <polygon
          points="0,190 130,90 250,150 420,68 570,155 720,82 880,158 1060,62 1210,140 1340,78 1440,130 1440,220 0,220"
          fill="#b4a369"
        />
        {/* Sunlit facets */}
        <polygon points="420,68 475,130 390,145" fill="#ebe7d8" opacity="0.7" />
        <polygon points="1060,62 1125,120 1030,138" fill="#ebe7d8" opacity="0.65" />
        {/* Foreground ochre peaks */}
        <polygon
          points="0,200 180,125 320,178 490,95 650,175 820,115 980,185 1170,92 1320,170 1440,118 1440,220 0,220"
          fill="#a6955a"
        />
        {/* Snow / light faces on foreground */}
        <polygon points="490,95 545,155 470,165" fill="#f3f0e4" opacity="0.82" />
        <polygon points="1170,92 1235,155 1145,168" fill="#f3f0e4" opacity="0.82" />
        <polygon points="180,125 220,160 165,172" fill="#f3f0e4" opacity="0.65" />
      </svg>
    </div>
  );
};

export const DanglingArmArt: React.FC = () => (
  <svg
    className="dangling-arm-svg"
    viewBox="0 0 240 210"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    {/* Segmented robotic arm hanging from the mountain border */}
    <path
      d="M120 0c4 38-8 66-4 94"
      stroke="#2c2a29"
      strokeWidth="22"
      strokeLinecap="round"
    />
    <path
      d="M120 0c4 38-8 66-4 94"
      stroke="#f15d58"
      strokeWidth="13"
      strokeDasharray="4 7"
    />
    {/* Hanging loose wires & springs */}
    <path
      d="M108 98c-18 18-32 22-24 44 6 16-22 24-28 12"
      stroke="#2c2a29"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path
      d="M124 98c18 16 42 8 42 28 0 18-24 28-14 48"
      stroke="#2c2a29"
      strokeWidth="3"
      strokeLinecap="round"
    />
    {/* Floating battery / capacitor */}
    <g transform="translate(132 135) rotate(24)">
      <rect width="26" height="38" rx="4" fill="#2c2a29" />
      <rect x="7" y="-5" width="12" height="5" rx="1.5" fill="#2c2a29" />
      <path d="M15 10l-7 10h6l-3 10 8-11h-6l2-9Z" fill="#a6955a" />
    </g>
    {/* Floating bolt */}
    <g transform="translate(86 122) rotate(-18)">
      <rect x="0" y="0" width="14" height="5" rx="1.5" fill="#2c2a29" />
      <rect x="4" y="5" width="6" height="12" rx="1.5" fill="#2c2a29" />
    </g>
  </svg>
);

export const WaveTransition: React.FC<{ scrollY: number }> = ({ scrollY }) => {
  const waveBack = Math.sin(scrollY * 0.008) * 18;
  const waveFront = Math.cos(scrollY * 0.008) * 14;

  const wavePath =
    'M0 70 Q30 15 65 52 Q95 85 130 40 Q160 5 195 45 Q225 82 260 38 Q295 5 330 45 Q360 82 395 40 Q430 6 465 48 Q495 85 530 42 Q565 8 600 46 Q635 84 670 40 Q705 6 740 48 Q775 85 810 42 Q845 8 880 46 Q915 84 950 40 Q985 6 1020 48 Q1055 85 1090 42 Q1125 8 1160 46 Q1195 84 1230 40 Q1265 6 1300 48 Q1335 85 1370 42 Q1405 10 1440 48 L1440 160 L0 160 Z';

  return (
    <div className="transition-waves" aria-hidden="true">
      <svg
        className="wave-layer wave-back"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        style={{ transform: `translate3d(${waveBack}px, 0, 0)` }}
      >
        <path d={wavePath} fill="#2f2e2d" />
      </svg>
      <svg
        className="wave-layer wave-mid"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        style={{ transform: `translate3d(${waveFront}px, 16px, 0)` }}
      >
        <path d={wavePath} fill="#363534" />
      </svg>
      <svg
        className="wave-layer wave-front"
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
      >
        <path d={wavePath} fill="#3d3c3b" />
      </svg>
    </div>
  );
};

export const OceanFloorDecor: React.FC = () => (
  <>
    {/* Anchor & coiled rope on left */}
    <svg
      className="ocean-anchor-svg"
      viewBox="0 0 260 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M-20 40c110-40 230 20 210 130-14 78-90 104-124 80"
        stroke="#2f2e2d"
        strokeWidth="12"
        strokeLinecap="round"
        strokeDasharray="6 8"
      />
      <g transform="translate(55 155) rotate(-25)" stroke="#2f2e2d" strokeWidth="14" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="40" cy="14" r="11" />
        <line x1="40" y1="25" x2="40" y2="108" />
        <line x1="16" y1="48" x2="64" y2="48" />
        <path d="M10 84c12 30 48 30 60 0" />
      </g>
    </svg>

    {/* Tentacles & sub silhouette on bottom right */}
    <svg
      className="ocean-tentacles-svg"
      viewBox="0 0 340 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M80 185c10-44 48-74 96-54 32 13 60-6 70-42 6-22 24-30 40-18 14 11 4 36-14 34"
        stroke="#2f2e2d"
        strokeWidth="18"
        strokeLinecap="round"
      />
      <path
        d="M140 188c18-32 58-24 88-6 28 16 62 4 84-26"
        stroke="#2c2b2a"
        strokeWidth="14"
        strokeLinecap="round"
      />
      <rect x="242" y="108" width="70" height="32" rx="16" fill="#2c2b2a" />
      <rect x="268" y="88" width="16" height="22" rx="4" fill="#2c2b2a" />
    </svg>
  </>
);
