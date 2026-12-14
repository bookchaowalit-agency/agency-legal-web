// Legal identity (DESIGN.md "Identity"): the folio keeps the cream paper and the serif.
// The mark is a scalloped wax seal stamped ก with two ribbon tails; the hero art is the scales
// weighing a stack of clauses against the seal, over a ruled deed. Decorative only.

const scallops = Array.from({ length: 16 }, (_, index) => (index * 360) / 16);

export function BrandMark({ className = 'brand-mark' }: { className?: string }) {
  return (
    <svg className={`${className} law-mark`} viewBox="0 0 48 48" width="48" height="48" aria-hidden="true" focusable="false">
      <path d="M17 33 L12 46 L17 43 L20 47 L23 35 Z" className="law-mark-ribbon" />
      <path d="M31 33 L36 46 L31 43 L28 47 L25 35 Z" className="law-mark-ribbon" />
      <g className="law-mark-wax">
        {scallops.map((deg) => <circle key={deg} cx="24" cy="7" r="4.2" transform={`rotate(${deg} 24 22)`} />)}
        <circle cx="24" cy="22" r="15" />
      </g>
      <circle cx="24" cy="22" r="11.5" className="law-mark-ring" />
      <text x="24" y="28.5" textAnchor="middle" className="law-mark-letter">ก</text>
    </svg>
  );
}

export function HeroArt() {
  return (
    <div className="law-art" aria-hidden="true">
      <svg viewBox="0 0 480 300" role="presentation" focusable="false">
        {/* The deed under the scales. */}
        <rect x="70" y="214" width="340" height="70" className="law-deed" />
        {[232, 246, 260].map((y) => <path key={y} d={`M92 ${y} H${y === 260 ? 300 : 388}`} className="law-deed-line" />)}
        <path d="M320 268 c14 -14 26 8 40 -6 s20 -2 28 -8" className="law-sign" />

        {/* Scales: pillar, beam, two pans. */}
        <path d="M240 46 V204" className="law-post" />
        <path d="M200 206 H280 L268 196 H212 Z" className="law-base" />
        <circle cx="240" cy="40" r="9" className="law-knob" />
        <path d="M96 64 L384 52" className="law-beam" />
        <path d="M96 64 L62 132 M96 64 L130 132" className="law-chain" />
        <path d="M384 52 L350 120 M384 52 L418 120" className="law-chain" />
        <path d="M52 132 Q96 162 140 132 Z" className="law-pan" />
        <path d="M340 120 Q384 150 428 120 Z" className="law-pan" />

        {/* Left pan: a stack of clauses. Right pan: the seal. */}
        {[0, 1, 2].map((index) => <rect key={index} x={72 + index * 3} y={104 - index * 9} width="48" height="8" className="law-sheet" />)}
        <g transform="translate(384 100)">
          {scallops.map((deg) => <circle key={deg} cx="0" cy="-17" r="4" transform={`rotate(${deg})`} className="law-wax" />)}
          <circle r="17" className="law-wax" />
          <circle r="12" className="law-wax-ring" />
        </g>
      </svg>
      <strong>สิทธิ / หน้าที่ / ผู้รับผิดชอบ</strong>
      <em>RIGHT / DUTY / OWNER</em>
      <small>CAPABILITY FOLIO / FUTURE</small>
    </div>
  );
}
