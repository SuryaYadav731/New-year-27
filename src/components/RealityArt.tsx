import type { ArtName } from '../data/realities'

const dots = Array.from({ length: 84 }, (_, i) => ({ x: 14 + (i % 14) * 14 + ((i * 7) % 5), y: 16 + Math.floor(i / 14) * 22 + ((i * 11) % 7) }))
const heights = [18, 27, 24, 42, 50, 68, 64, 92, 116]

/** Small line drawings, one per reality card. Purely decorative. */
export function RealityArt({ name }: { name: ArtName }) {
  return (
    <svg viewBox="0 0 320 150" className="h-36 w-full md:h-40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" preserveAspectRatio="xMinYMid meet" aria-hidden>
      {name === 'ai' && (
        <g strokeWidth="9">
          <path d="M10 20h58M84 20h40" stroke="#4d8dff" />
          <path d="M32 48h34M82 48h92" />
          <g className="a-pulse" stroke="#22d3ee" opacity=".75">
            <path d="M54 76h70M140 76h112" /><path d="M54 104h34M104 104h78" /><path d="M32 132h52" />
          </g>
          <path className="a-blink" d="M192 38v20" strokeWidth="4" />
        </g>
      )}
      {name === 'competition' && (
        <g>
          {dots.map((d, i) => i === 45
            ? <circle key={i} className="a-pulse" cx={d.x} cy={d.y} r="7" fill="#22d3ee" stroke="none" />
            : <circle key={i} cx={d.x} cy={d.y} r="3.6" fill="currentColor" stroke="none" opacity=".34" />)}
          <path d="M262 136V38a4 4 0 0 1 4-4h38a4 4 0 0 1 4 4v98" strokeWidth="3" />
          <path d="M262 136l28 8V46l-28-10z" fill="#4d6dff" stroke="none" />
          <circle cx="283" cy="94" r="2.6" fill="#fff" stroke="none" />
        </g>
      )}
      {name === 'paradox' && (
        <g>
          <path className="a-dash" d="M160 75c-30-46-62-60-96-46a50 50 0 0 0 0 92c34 14 66 0 96-46s62-60 96-46a50 50 0 0 1 0 92c-34 14-66 0-96-46z" stroke="#4d8dff" strokeWidth="6" />
          <g fill="currentColor" stroke="none" fontSize="15" fontWeight="650" textAnchor="middle"><text x="86" y="80">Experience</text><text x="236" y="80">A first job</text></g>
        </g>
      )}
      {name === 'layoffs' && (
        <g>
          <path d="M160 34v22M60 78V56h200v22M160 56v22" opacity=".6" />
          <rect x="132" y="8" width="56" height="28" rx="8" fill="#4d6dff" stroke="none" />
          <rect x="32" y="78" width="56" height="28" rx="8" />
          <rect className="a-dash" x="132" y="78" width="56" height="28" rx="8" opacity=".6" />
          <rect x="232" y="78" width="56" height="28" rx="8" />
          <circle className="a-bob" cx="160" cy="130" r="9" fill="#22d3ee" stroke="none" />
        </g>
      )}
      {name === 'struggles' && (
        <g>
          <path d="M136 40l22-30 24 13 12 17z" fill="currentColor" stroke="none" />
          <path d="M108 48h112l22 34-26 40-52 24-44-26-32-34z" fill="#4d6dff" stroke="none" />
          <path d="M108 48l40 30 72-30M148 78l16 68M148 78l-60 8M148 78l68 44" stroke="#22d3ee" opacity=".8" />
          <path className="a-dash" d="M4 44h312" strokeWidth="3" />
        </g>
      )}
      {name === 'skills' && (
        <g>
          {heights.map((h, i) => <rect key={i} x={10 + i * 34} y={142 - h} width="22" height={h} rx="5" fill={i === 8 ? '#22d3ee' : '#4d6dff'} stroke="none" opacity={0.35 + i * 0.08} />)}
          <path d={`M${heights.map((h, i) => `${21 + i * 34} ${130 - h}`).join('L')}`} strokeWidth="3" />
        </g>
      )}
    </svg>
  )
}
