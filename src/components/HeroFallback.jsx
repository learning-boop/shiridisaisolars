/** Static hero art for devices that skip WebGL (reduced motion, data saver, very low-end). */
export default function HeroFallback() {
  const rows = [0, 1, 2]
  return (
    <svg viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className="size-full" role="img" aria-label="Modern house with rooftop solar panels at sunrise">
      <defs>
        <linearGradient id="hf-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b1b26" />
          <stop offset="0.62" stopColor="#7a5235" />
          <stop offset="0.75" stopColor="#c9814a" />
        </linearGradient>
        <radialGradient id="hf-sun" cx="0.72" cy="0.7" r="0.35">
          <stop offset="0" stopColor="#ffd49a" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffd49a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hf-panel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1c3266" />
          <stop offset="1" stopColor="#0b1838" />
        </linearGradient>
      </defs>
      <rect width="1600" height="900" fill="url(#hf-sky)" />
      <rect width="1600" height="900" fill="url(#hf-sun)" />
      <circle cx="1150" cy="625" r="26" fill="#fff1d6" />
      <path d="M0 640 Q300 590 620 630 T1250 610 T1600 630 V900 H0Z" fill="#0d1a13" />
      <rect y="660" width="1600" height="240" fill="#122018" />
      {/* house */}
      <rect x="560" y="520" width="560" height="160" fill="#e3e0d8" />
      <rect x="545" y="508" width="590" height="14" fill="#cfccc4" />
      <rect x="560" y="390" width="360" height="120" fill="#4a3424" />
      <rect x="548" y="380" width="384" height="12" fill="#cfccc4" />
      <rect x="840" y="560" width="250" height="110" fill="#ffb066" opacity="0.85" />
      <rect x="600" y="425" width="270" height="55" fill="#ffb066" opacity="0.7" />
      <rect x="760" y="560" width="58" height="120" fill="#5a3d29" />
      {/* panels */}
      {rows.map((r) =>
        [0, 1, 2, 3, 4, 5].map((c) => (
          <polygon
            key={`u${r}${c}`}
            points={`${575 + c * 56},${372 - r * 18} ${625 + c * 56},${372 - r * 18} ${620 + c * 56},${360 - r * 18} ${580 + c * 56},${360 - r * 18}`}
            fill="url(#hf-panel)"
            stroke="#facc15"
            strokeOpacity="0.35"
          />
        )),
      )}
      {rows.map((r) =>
        [0, 1, 2].map((c) => (
          <polygon
            key={`l${r}${c}`}
            points={`${945 + c * 56},${500 - r * 18} ${995 + c * 56},${500 - r * 18} ${990 + c * 56},${488 - r * 18} ${950 + c * 56},${488 - r * 18}`}
            fill="url(#hf-panel)"
            stroke="#facc15"
            strokeOpacity="0.35"
          />
        )),
      )}
      <path d="M1100 500 C1140 520 1140 560 1125 600" stroke="#facc15" strokeWidth="2.5" fill="none" strokeDasharray="4 10" opacity="0.8" />
    </svg>
  )
}
