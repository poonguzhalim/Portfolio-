const Panel = ({ x, y, w, h, cls, children }) => (
  <g className={cls}>
    <rect x={x} y={y} width={w} height={h} rx="10" fill="#0b2236" fillOpacity=".92" stroke="#2de2e6" strokeOpacity=".55" />
    {children}
  </g>
)

export default function HeroArt() {
  return (
    <div className="hero-art">
      <span className="tagline">Dream · Analyze · Innovate</span>
      <svg viewBox="0 0 560 380" role="img" aria-label="Laptop showing a glowing brain emblem next to analytics dashboards">
        <defs>
          <linearGradient id="ha-g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2de2e6" /><stop offset="1" stopColor="#ff6b5e" /></linearGradient>
          <linearGradient id="ha-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0c2740" /><stop offset="1" stopColor="#050f1b" /></linearGradient>
          <filter id="ha-b" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="9" /></filter>
        </defs>
        <ellipse cx="290" cy="340" rx="230" ry="24" fill="#2de2e6" opacity=".3" filter="url(#ha-b)" />
        <path d="M112 298 H468 L500 330 Q500 340 488 340 H92 Q80 340 80 330Z" fill="#102a40" stroke="#2de2e6" strokeOpacity=".55" />
        <rect x="130" y="70" width="320" height="226" rx="14" fill="url(#ha-s)" stroke="#2de2e6" strokeOpacity=".8" strokeWidth="2" />
        <ellipse cx="290" cy="172" rx="120" ry="84" fill="#2de2e6" opacity=".22" filter="url(#ha-b)" />
        <g fill="none" stroke="url(#ha-g)" strokeWidth="3.5" strokeLinecap="round">
          <path d="M290 112 C258 94 222 116 230 150 C206 160 212 196 234 202 C234 226 262 238 282 228 H298 C318 238 346 226 346 202 C368 196 374 160 350 150 C358 116 322 94 290 112Z" fill="#2de2e6" fillOpacity=".1" />
          <path d="M290 112 V228 M290 150 C270 150 258 140 250 134 M290 178 C268 176 256 186 246 196 M290 160 C310 158 322 148 332 138 M290 192 C312 190 324 200 332 208" />
        </g>
        <g fill="#b8fbfc">{[[250, 134], [246, 196], [332, 138], [332, 208], [262, 164], [318, 172], [290, 112]].map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" />)}</g>
        <Panel x="14" y="96" w="116" h="84" cls="float">
          {[16, 30, 22, 44, 34, 52].map((h, i) => <rect key={i} x={28 + i * 15} y={160 - h} width="9" height={h} rx="2" fill="#2de2e6" opacity=".85" />)}
        </Panel>
        <Panel x="30" y="198" w="104" h="86" cls="float d2">
          <circle cx="82" cy="241" r="24" fill="none" stroke="#ff6b5e" strokeWidth="9" strokeDasharray="70 90" />
          <circle cx="82" cy="241" r="24" fill="none" stroke="#2de2e6" strokeWidth="9" strokeDasharray="60 100" strokeDashoffset="-72" />
        </Panel>
        <Panel x="440" y="44" w="116" h="92" cls="float d3">
          <path d="M452 118 L476 96 L498 104 L520 76 L544 62" fill="none" stroke="#ff6b5e" strokeWidth="3" strokeLinecap="round" />
          {[20, 32, 26, 40].map((h, i) => <rect key={i} x={456 + i * 22} y={124 - h} width="10" height={h} rx="2" fill="#2de2e6" opacity=".6" />)}
        </Panel>
        <Panel x="452" y="160" w="98" h="62" cls="float">
          <path d="M464 206 Q484 170 504 192 T540 176" fill="none" stroke="#2de2e6" strokeWidth="3" strokeLinecap="round" />
        </Panel>
      </svg>
    </div>
  )
}
