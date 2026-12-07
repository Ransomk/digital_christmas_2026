/**
 * Decorative night-sky village. Windows and tree lights switch on one after
 * another (CSS animation delays) and stars twinkle. Purely decorative, so hidden
 * from assistive tech.
 */
const houses = [
  { x: 20, w: 90, h: 70, roof: '#1d5a3c' },
  { x: 150, w: 110, h: 90, roof: '#1d5a3c' },
  { x: 420, w: 100, h: 80, roof: '#1d5a3c' },
  { x: 560, w: 120, h: 95, roof: '#1d5a3c' },
  { x: 720, w: 90, h: 70, roof: '#1d5a3c' },
]

const stars = Array.from({ length: 28 }, (_, i) => ({
  x: (i * 137) % 800,
  y: 8 + ((i * 53) % 130),
  r: i % 3 === 0 ? 1.8 : 1.1,
  d: (i % 7) * 0.45,
}))

const treeLights = [
  [330, 150], [345, 170], [312, 172], [330, 192], [352, 196], [306, 198], [330, 216],
]

export default function Village() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-0 overflow-hidden">
      <style>{`
        @keyframes lightUp { from { opacity: .08 } to { opacity: 1 } }
        @keyframes twinkle { 0%,100% { opacity: .25 } 50% { opacity: 1 } }
        .v-light { opacity: .08; animation: lightUp .8s ease-out forwards; }
        .v-star { animation: twinkle 3s ease-in-out infinite; }
      `}</style>
      <svg viewBox="0 0 800 260" preserveAspectRatio="xMidYMax slice" className="block h-auto w-full">
        {stars.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff7d6" className="v-star" style={{ animationDelay: `${s.d}s` }} />
        ))}

        {/* Hills */}
        <path d="M0 230 Q200 190 400 225 T800 215 V260 H0Z" fill="#f6e9dc" opacity=".92" />
        <path d="M0 245 Q260 215 520 243 T800 238 V260 H0Z" fill="#ecd9c6" />

        {/* Houses */}
        {houses.map((h, i) => {
          const base = 235
          const top = base - h.h
          return (
            <g key={i}>
              <rect x={h.x} y={top} width={h.w} height={h.h} fill="#3a0f14" />
              <path d={`M${h.x - 8} ${top} L${h.x + h.w / 2} ${top - 34} L${h.x + h.w + 8} ${top}Z`} fill={h.roof} />
              <rect x={h.x + h.w * 0.18} y={top + 16} width="16" height="18" fill="#f5c542" className="v-light" style={{ animationDelay: `${1 + i * 0.9}s` }} />
              <rect x={h.x + h.w * 0.62} y={top + 16} width="16" height="18" fill="#f5c542" className="v-light" style={{ animationDelay: `${1.4 + i * 0.9}s` }} />
              <rect x={h.x + h.w * 0.4} y={base - 28} width="16" height="28" fill="#240a0c" />
            </g>
          )
        })}

        {/* Christmas tree */}
        <g>
          <rect x="324" y="218" width="12" height="18" fill="#5a3a1e" />
          <path d="M330 120 L360 170 H300Z M330 148 L368 202 H292Z M330 178 L376 236 H284Z" fill="#14452f" />
          {treeLights.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="3" fill={i % 2 ? '#f5c542' : '#ff5a6e'} className="v-light" style={{ animationDelay: `${5 + i * 0.5}s` }} />
          ))}
          <path d="M330 106 l4 10 11 1-8 7 3 11-10-6-10 6 3-11-8-7 11-1z" fill="#f5c542" className="v-light" style={{ animationDelay: '8.8s' }} />
        </g>
      </svg>
    </div>
  )
}
