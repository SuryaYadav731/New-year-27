import type { ReactNode } from 'react'
import type { SceneName } from '../data/stories'

/* Six illustrated scenes sharing one light source idea: night at rest, dawn when the card is open. */

interface PersonProps { x: number; y: number; s?: number; skin: string; top: string; shade: string; bottom: string; hair?: string; long?: boolean; hat?: boolean; arms: string }

/** A standing figure, 150 units tall, with the feet at x,y. */
function Standing({ x, y, s = 1, skin, top, shade, bottom, hair = '#1a1430', long, hat, arms }: PersonProps) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="4" cy="1" rx="34" ry="5" fill="#050818" opacity=".45" />
      <path d="M-14-66h28l-2 62H2l-2-46-2 46h-10z" fill={bottom} />
      <path d="M-14-5h12v6h-16c0-4 1-6 4-6zM2-5h12c3 0 4 2 4 6H2z" fill="#141230" />
      {long && <path d="M-15-134c0-24 30-24 30 0 0 14 3 24 5 32h-40c2-8 5-18 5-32z" fill={hair} />}
      <path d="M-5-120H5v14H-5z" fill={skin} />
      <path d="M-19-60c-2-20-4-34 0-42 3-6 10-8 19-8s16 2 19 8c4 8 2 22 0 42z" fill={top} />
      <path d="M4-110c8 0 12 3 15 8 4 8 2 22 0 42H7c5-14 4-36-3-50z" fill={shade} />
      <path d={arms} fill="none" stroke={top} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cy="-131" rx="11.5" ry="13.5" fill={skin} />
      <path d={long ? 'M-13-128c-3-24 29-26 27 0-3-9-10-13-16-13-4 6-8 9-11 13z' : 'M-12.500-131c-2-20 27-21 25 0-3-7-8-9-13-9-5 0-9 3-12 9z'} fill={hair} />
      {hat && <path d="M-27-138c10-5 44-5 54 0-6 5-48 5-54 0zM-13-140c1-15 25-15 26 0z" fill="#e8c27a" />}
    </g>
  )
}

const stars = Array.from({ length: 34 }, (_, i) => ({ x: (i * 97) % 400, y: 8 + ((i * 53) % 150), r: 0.8 + ((i * 7) % 10) / 8 }))

function Frame({ id, night, dawn, children, starry = true }: { id: string; night: [string, string]; dawn: [string, string]; children: ReactNode; starry?: boolean }) {
  return (
    <svg viewBox="0 0 400 440" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
      <defs>
        <linearGradient id={`${id}-n`} x2="0" y2="1"><stop stopColor={night[0]} /><stop offset=".72" stopColor={night[1]} /></linearGradient>
        <linearGradient id={`${id}-d`} x2="0" y2="1"><stop stopColor={dawn[0]} /><stop offset=".68" stopColor={dawn[1]} /></linearGradient>
        <linearGradient id={`${id}-beam`} x2="0" y2="1"><stop stopColor="#ffe39a" stopOpacity=".85" /><stop offset="1" stopColor="#ffd36b" stopOpacity=".08" /></linearGradient>
        <radialGradient id={`${id}-glow`}><stop stopColor="#ffe9a8" stopOpacity=".9" /><stop offset="1" stopColor="#ffcf60" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width="400" height="440" fill={`url(#${id}-n)`} />
      {starry && <g fill="#dfe7ff">{stars.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} opacity={0.4 + (i % 5) / 9} />)}</g>}
      <rect className="dawn" width="400" height="440" fill={`url(#${id}-d)`} />
      {children}
    </svg>
  )
}

const House = ({ x, y, w, h, fill, lit }: { x: number; y: number; w: number; h: number; fill: string; lit?: boolean }) => (
  <g fill={fill}>
    <path d={`M${x} ${y}v-${h}h${w}v${h}z`} />
    <path d={`M${x - 9} ${y - h}l${w / 2 + 9}-${h * 0.55} ${w / 2 + 9} ${h * 0.55}z`} opacity=".86" />
    <path d={`M${x + w * 0.62} ${y - h * 0.68}h${w * 0.2}v${h * 0.3}h-${w * 0.2}z`} fill={lit ? '#ffd678' : '#0d1238'} />
    <path d={`M${x + w * 0.18} ${y}v-${h * 0.62}h${w * 0.22}v${h * 0.62}z`} fill="#0d1238" />
  </g>
)

const Village = () => (
  <Frame id="village" night={['#080c34', '#3140a8']} dawn={['#4468d8', '#ffb489']}>
    <path d="M0 238c60-44 110-40 170-14s150-40 230-18v234H0z" fill="#232f86" />
    <path d="M0 268c90-28 160-22 230-10s120-14 170-10v192H0z" fill="#1a2370" />
    <House x={18} y={286} w={74} h={44} fill="#36409f" lit />
    <House x={108} y={278} w={50} h={32} fill="#2d3690" />
    <path d="M352 284c-2-30 0-50-4-74M349 236l-16-14M350 226l15-16" stroke="#111952" strokeWidth="7" fill="none" strokeLinecap="round" />
    <path d="M306 208c-4-26 22-34 34-28 10-18 44-8 42 12 20 6 14 34-6 32-18 12-60 8-70-16z" fill="#18307a" />
    <path d="M0 292c120-16 280-14 400-2v150H0z" fill="#121a56" />
    <path d="M206 84l86 224H112z" fill="url(#village-beam)" />
    <ellipse cx="202" cy="308" rx="92" ry="13" fill="#ffdc85" opacity=".38" />
    <path d="M282 312V92c0-22-18-26-34-24l-36 8" stroke="#0a0f38" strokeWidth="7" fill="none" strokeLinecap="round" />
    <path d="M190 84c0-12 34-14 36-4l2 8h-40z" fill="#0a0f38" /><ellipse cx="208" cy="89" rx="17" ry="5" fill="#fff4c9" />
    <circle cx="208" cy="90" r="52" fill="url(#village-glow)" />
    <g transform="translate(200 226) scale(1.12)">
      <path d="M-46 74c-2-16 26-22 46-14 20-8 48-2 46 14 0 8-92 8-92 0z" fill="#28307f" />
      <path d="M-46 74c0 8 92 8 92 0-10-9-30-9-46-3-16-6-36-6-46 3z" fill="#1b2162" />
      <path d="M-23 64c-3-24 2-40 23-40s26 16 23 40z" fill="#2fb5e8" /><path d="M5 24c16 2 21 18 18 40H9c4-14 4-28-4-40z" fill="#1b86c4" />
      <path d="M-20 36c-7 12-8 20-1 25l10 2M20 36c7 12 8 20 1 25l-10 2" stroke="#2fb5e8" strokeWidth="9" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M-26 52C-14 46-5 48 0 53c5-5 14-7 26-1v17c-12-5-21-4-26 1-5-5-14-6-26-1z" fill="#fff9e2" /><path d="M0 53v17M-19 56l12 1M-19 61l12 1M7 57l12-1M7 62l12-1" stroke="#c0a868" strokeWidth="1.500" />
      <path d="M-4 16h9v12h-9z" fill="#a4673f" /><ellipse cx="0" cy="8" rx="12" ry="13.500" fill="#b87849" />
      <path d="M-13 8C-16-14 15-15 13 8 9 0 2-1-4 0c-4 1-7 4-9 8z" fill="#130f28" />
    </g>
  </Frame>
)

const cityWindows = (x: number, y: number, cols: number, rows: number, seed: number) =>
  Array.from({ length: cols * rows }, (_, i) => (i * seed) % 5 < 2 && <rect key={i} x={x + (i % cols) * 13} y={y + Math.floor(i / cols) * 18} width="7" height="10" />)

const City = () => (
  <Frame id="city" night={['#110a3e', '#5a37b8']} dawn={['#6a63e0', '#ff9d9a']}>
    <circle cx="322" cy="74" r="25" fill="#fff0cd" opacity=".92" />
    <path d="M0 440V190h50v-46h46v62h36v-96h50v80h40v-50h52v70h36v-34h44v54h46v210z" fill="#392a94" />
    <path d="M0 440V262h40v-40h54v48h60V166h40v90h80v-34h50v50h76v168z" fill="#271c70" />
    <g fill="#ffd27a" opacity=".85">{cityWindows(8, 208, 3, 3, 3)}{cityWindows(140, 122, 3, 3, 7)}{cityWindows(334, 228, 4, 2, 4)}</g>
    <path d="M56 440V108h288v332z" fill="#1a1252" /><path d="M46 100h308v14H46z" fill="#241a66" />
    <path d="M86 138h228v160H86z" fill="#ffcb74" /><path d="M86 138h228v160H86z" fill="url(#city-beam)" />
    <path d="M86 138h92l-40 160H86z" fill="#ffdf9d" opacity=".55" />
    <path d="M108 158h56v40h-56z" fill="#fff2cd" /><path d="M116 170h30M116 179h40M116 188h22" stroke="#d8944b" strokeWidth="3" />
    <path d="M288 266c-18-34-4-58 0-62 4 4 18 28 0 62zM288 266c-26-14-26-34-26-38 10 0 26 14 26 38zM288 266c24-14 24-32 24-36-10 0-24 12-24 36z" fill="#2b8a78" /><path d="M276 262h25l-4 20h-17z" fill="#c2563f" />
    <g transform="translate(192 196)">
      <path d="M-28 80c-4-34 2-50 28-50s32 16 28 50z" fill="#4659e8" /><path d="M6 30c20 2 26 18 22 50H12c4-18 4-34-6-50z" fill="#3240be" />
      <path d="M-6 18H6v16H-6z" fill="#cf966b" /><ellipse cy="7" rx="14.500" ry="16.500" fill="#e0a97c" />
      <path d="M-16 8c-5-28 36-30 32 0-4-10-12-12-18-12s-11 5-14 12z" fill="#22163f" /><path d="M-10 8h8M2 8h8" stroke="#22163f" strokeWidth="2.500" />
      <path d="M-24 44c-10 16-6 28 8 32M24 44c10 16 6 28-8 32" stroke="#4659e8" strokeWidth="11" fill="none" strokeLinecap="round" />
    </g>
    <path d="M160 236h64l6 42h-76z" fill="#2c2678" /><circle cx="192" cy="257" r="4" fill="#ffcb74" />
    <path d="M86 278h228v20H86z" fill="#7d3f2e" /><path d="M238 262h16v16h-16z" fill="#fff" /><path d="M254 266c8 0 8 8 0 8" stroke="#fff" strokeWidth="3" fill="none" />
    <path d="M86 138h228v160H86z" fill="none" stroke="#0f0a38" strokeWidth="7" /><path d="M76 298h248v10H76z" fill="#2d227a" />
    <g fill="#0f0a38"><path d="M86 330h60v60H86zM170 330h60v60h-60zM254 330h60v60h-60z" /></g>
  </Frame>
)

const Farmer = () => (
  <Frame id="farmer" night={['#101a58', '#a8568f']} dawn={['#4f86ec', '#ffcf7d']}>
    <circle cx="286" cy="206" r="110" fill="url(#farmer-glow)" /><circle cx="286" cy="206" r="42" fill="#ffd77c" />
    <path d="M0 214c70-34 120-28 180-6s140-24 220-8v240H0z" fill="#57438f" />
    <House x={42} y={234} w={54} h={34} fill="#80548f" lit />
    <path d="M0 236h400v204H0z" fill="#1f7466" />
    <g fill="#175a56">{[-3, -2, -1, 0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${272 + i * 14} 236l${i * 92 - 26} 204h44z`} />)}</g>
    <path d="M0 236h400v7H0z" fill="#ffd77c" opacity=".5" />
    <Standing x={172} y={332} s={1.16} skin="#a86c41" top="#f3eee2" shade="#cfc5b8" bottom="#3a4b9e" hat arms="M-19-98c-12 12-15 26-13 40M19-98c13 8 19 16 23 26" />
    <path d="M221 338L213 178" stroke="#7a4a2d" strokeWidth="6" strokeLinecap="round" /><path d="M196 182c14-14 30-12 34-6l-4 9c-10-4-20-3-30-3z" fill="#c4d0e8" />
    <circle cx="219" cy="249" r="6" fill="#a86c41" />
    <g stroke="#efbd55" strokeWidth="3.500" strokeLinecap="round" fill="#ffd77c">
      {Array.from({ length: 23 }, (_, i) => { const x = i * 18.5; const y = 306 + ((i * 13) % 26) + (Math.abs(i - 9) < 3 ? 22 : 0); return <g key={i}><path d={`M${x} 440C${x - 4} 400 ${x + 5} ${y + 40} ${x + 7} ${y}`} fill="none" /><path stroke="none" d={`M${x + 7} ${y - 20}c8 9 7 24 0 32-7-8-8-23 0-32z`} /></g> })}
    </g>
  </Frame>
)

const Student = () => (
  <Frame id="student" night={['#0b2358', '#17457f']} dawn={['#2e6cc4', '#6db3e8']} starry={false}>
    <path d="M44 46h128v142H44z" fill="#071340" /><g fill="#fff">{stars.slice(0, 13).map((s, i) => <circle key={i} cx={50 + (s.x * 0.29)} cy={50 + s.y * 0.8} r={s.r} />)}</g>
    <path className="dawn" d="M44 46h128v142H44z" fill="#ffc58a" /><circle cx="138" cy="82" r="15" fill="#fff0c4" />
    <path d="M44 46h128v142H44zM108 46v142M44 117h128" fill="none" stroke="#e8f1ff" strokeWidth="7" /><path d="M34 188h148v10H34z" fill="#cbdcf6" />
    <g><path d="M222 56h58v44h-58z" fill="#ffe08a" transform="rotate(-3 250 78)" /><path d="M294 52h62v58h-62z" fill="#fff" /><path d="M304 66h42M304 78h42M304 90h26" stroke="#5a86c8" strokeWidth="3" /><path d="M226 118h54v46h-54z" fill="#8fe3ea" transform="rotate(4 252 140)" /><path d="M296 124h58v40h-58z" fill="#ffab94" /><path d="M234 70h34M234 82h24M234 134h36M304 138h40M304 150h28" stroke="#16335f" strokeWidth="3" opacity=".6" /></g>
    <path d="M96 276L82 204l-28-26" stroke="#e8f1ff" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M36 190c-4-22 22-32 38-16z" fill="#ff7d5c" /><path d="M36 192l42-18 96 100H48z" fill="url(#student-beam)" />
    <g transform="translate(204 186) scale(1.22)">
      <path d="M-34 76c-3-32 4-46 34-46s37 14 34 46z" fill="#ff7d5c" /><path d="M8 30c22 2 29 16 26 46H15c5-16 4-32-7-46z" fill="#dd5a44" />
      <path d="M-13 0c-10 26-6 34-12 46h50c-6-12-2-20-12-46z" fill="#1e1231" /><path d="M-6 18H6v16H-6z" fill="#a4673f" /><ellipse cy="6" rx="13.500" ry="16" fill="#bd8052" />
      <path d="M-15 8c-5-27 35-29 30 0C10-2 4-6-3-8c-3 7-7 11-12 16z" fill="#1e1231" />
      <path d="M-30 46c-9 14-4 24 10 28M30 46c10 14 6 22-6 27" stroke="#ff7d5c" strokeWidth="10" fill="none" strokeLinecap="round" /><path d="M20 74l9-17" stroke="#ffe08a" strokeWidth="4" strokeLinecap="round" />
    </g>
    <path d="M20 276h360v18H20z" fill="#c98553" /><path d="M20 294h360v146H20z" fill="#8f5636" /><path d="M20 294h360v10H20z" fill="#75422a" />
    <path d="M154 268c18-10 38-8 50 1 12-9 32-11 50-1v10c-18-7-38-6-50 1-12-7-32-8-50-1z" fill="#fff" />
    <g><path d="M290 258h74v18h-74z" fill="#3c62e0" /><path d="M296 241h66v17h-66z" fill="#19b3b8" /><path d="M288 225h68v16h-68z" fill="#ffcf62" /><path d="M300 210h56v15h-56z" fill="#8a4fe0" /></g>
  </Frame>
)

const Woman = () => (
  <Frame id="woman" night={['#260f56', '#6b2f9c']} dawn={['#9a4fc0', '#ffb7a0']} starry={false}>
    <path d="M178 40h196v214H178z" fill="#180c48" /><path className="dawn" d="M178 40h196v214H178z" fill="#ffd3a0" />
    <path d="M178 254v-62h28v-36h30v58h20v-94h36v82h24v-52h28v72h30v32z" fill="#4c2b96" /><g fill="#ffd27a">{cityWindows(262, 132, 2, 4, 3)}{cityWindows(212, 166, 2, 3, 6)}{cityWindows(320, 164, 2, 4, 7)}</g>
    <path d="M178 40h196v214H178zM276 40v214" fill="none" stroke="#f6ddff" strokeWidth="7" />
    <path d="M28 62h112v88H28z" fill="#fff7ee" /><path d="M42 132l22-20 18 8 24-34 20-8" stroke="#e8457e" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M42 78h34" stroke="#8a62b8" strokeWidth="5" strokeLinecap="round" />
    <path d="M0 294h400v146H0z" fill="#3d1b6c" />
    <path d="M222 222h150v12H222z" fill="#ffb95e" /><path d="M234 234h9v78h-9zM352 234h9v78h-9z" fill="#d88b3d" />
    <path d="M272 184h58l6 38h-70z" fill="#d7dcf6" /><path d="M278 190h46l4 26h-54z" fill="#4a5df0" />
    <path d="M346 222v-22M346 204c-14-2-16-14-16-18 10 0 16 8 16 18zM346 200c12-2 14-14 14-20-10 2-14 10-14 20z" stroke="#1f8a70" strokeWidth="3" fill="#2bb08d" /><path d="M338 208h17l-3 14h-11z" fill="#f06a5a" />
    <Standing x={150} y={336} s={1.38} skin="#b77a4e" top="#ff5d8f" shade="#d93c74" bottom="#23195e" hair="#1c1030" long arms="M-19-98c-14 12-12 28 2 36M19-98c12 12 10 26-6 34" />
    <path d="M136 226h44v29h-44z" fill="#221a5c" transform="rotate(-9 158 240)" /><path d="M141 231h34v19h-34z" fill="#7fe4f4" transform="rotate(-9 158 240)" /><circle cx="136" cy="250" r="6" fill="#b77a4e" /><circle cx="181" cy="240" r="6" fill="#b77a4e" />
  </Frame>
)

const Entrepreneur = () => (
  <Frame id="entrepreneur" night={['#04263c', '#0d6a80']} dawn={['#2f97c4', '#ffd79c']}>
    <path d="M0 440V206h64v-34h60v52h70v-64h54v52h70v-36h82v264z" fill="#0b4c66" /><path d="M0 312h400v128H0z" fill="#083348" />
    <circle cx="200" cy="172" r="170" fill="url(#entrepreneur-glow)" opacity=".5" />
    <path d="M74 132h12v190H74zM314 132h12v190h-12z" fill="#7a4326" /><path d="M86 160h228v104H86z" fill="#ffd48a" /><path d="M86 160h228v104H86z" fill="url(#entrepreneur-beam)" />
    <path d="M100 196h56v6h-56zM250 196h52v6h-52z" fill="#a25c33" /><g><path d="M104 176h13v20h-13z" fill="#e4524a" /><path d="M121 170h13v26h-13z" fill="#1f9bb0" /><path d="M138 180h13v16h-13z" fill="#4659d8" /><path d="M254 172h13v24h-13z" fill="#f3a333" /><path d="M271 178h13v18h-13z" fill="#e4524a" /><path d="M287 170h12v26h-12z" fill="#2ba67c" /></g>
    <g transform="translate(202 180) scale(1.1)">
      <path d="M-28 80c-3-34 3-48 28-48s31 14 28 48z" fill="#e4524a" /><path d="M6 32c19 2 25 16 22 48H12c4-16 4-34-6-48z" fill="#bb3639" /><path d="M-14 46h28v36h-28z" fill="#fff3da" />
      <path d="M-5 18H6v16H-5z" fill="#9b623c" /><ellipse cy="6" rx="13" ry="15.500" fill="#b27448" /><path d="M-14 6c-4-26 33-28 28 0-4-9-9-11-15-11S-11 0-14 6z" fill="#17101f" /><path d="M-6 13c3 4 9 4 12 0" stroke="#5a2f1a" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M-24 46c-13 12-14 22-7 32M24 46c14-4 20-16 21-30" stroke="#e4524a" strokeWidth="10" fill="none" strokeLinecap="round" /><circle cx="45" cy="12" r="6" fill="#b27448" />
    </g>
    <path d="M62 262h276v16H62z" fill="#a25c33" /><path d="M72 278h256v52H72z" fill="#f4ead6" /><path d="M72 278h256v8H72z" fill="#cdbb9c" />
    <path d="M200 293l4.500 9 10 1.500-7 7 1.500 10-9-5-9 5 1.500-10-7-7 10-1.500z" fill="#e4524a" />
    {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M${54 + i * 36.5} 146v-6l${(i - 4) * -3} -48h36.500l${0} 48v6c-6 17-30 17-36.500 0z`} fill={i % 2 ? '#fff3da' : '#e4524a'} />)}
    <path d="M10 60c60 50 130 44 190 10s130-30 190 14" stroke="#041824" strokeWidth="2.500" fill="none" />
    {[[40, 80], [84, 97], [132, 96], [180, 80], [226, 58], [272, 48], [318, 54], [362, 71]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y + 6} r="17" fill="url(#entrepreneur-glow)" /><circle cx={x} cy={y + 6} r="5.500" fill="#fff0b8" /></g>)}
    <path d="M22 288h46v42H22zM30 252h34v36H30z" fill="#c08a52" /><path d="M41 288h8v14h-8zM43 252h7v11h-7z" fill="#e9c490" />
  </Frame>
)

const SCENES: Record<SceneName, () => ReactNode> = { village: Village, city: City, farmer: Farmer, student: Student, woman: Woman, entrepreneur: Entrepreneur }
export function DreamScene({ name }: { name: SceneName }) {
  const Scene = SCENES[name]
  return <Scene />
}
