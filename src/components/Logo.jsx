export default function Logo() {
  return (
    <svg className="logo" viewBox="0 0 64 40" aria-hidden="true">
      <defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2de2e6" /><stop offset="1" stopColor="#14b8c4" /></linearGradient></defs>
      <text x="4" y="29" fontFamily="Playfair Display, serif" fontWeight="700" fontStyle="italic" fontSize="30" fill="url(#lg)">PM</text>
      <path d="M2 36 Q30 44 60 10" fill="none" stroke="#ff6b5e" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}
