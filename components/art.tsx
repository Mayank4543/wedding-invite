import type { CSSProperties, ReactNode } from 'react';

/* Shared hand-drawn SVG pieces. Every scene is a 400 x 700 canvas, ground line at y = 480. */

export const GOLD = '#e6b84f';
const SKIN = '#e2ab7e';
const HAIR = '#2a1410';

type Place = { x?: number; y?: number; s?: number; flip?: boolean; cls?: string; style?: CSSProperties; children?: ReactNode };

export function At({ x = 0, y = 0, s = 1, flip, cls, style, children }: Place) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <g className={cls} style={style}>
        {children}
      </g>
    </g>
  );
}

export function Defs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <defs>
        <linearGradient id="gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff2bd" />
          <stop offset=".45" stopColor="#ebbb52" />
          <stop offset="1" stopColor="#b57d22" />
        </linearGradient>
        <linearGradient id="goldH" x1="0" x2="1">
          <stop offset="0" stopColor="#b57d22" />
          <stop offset=".3" stopColor="#ffeaa6" />
          <stop offset=".68" stopColor="#e4b049" />
          <stop offset="1" stopColor="#a8721c" />
        </linearGradient>
        <linearGradient id="stone" x1="0" x2="1">
          <stop offset="0" stopColor="#fbf0d6" />
          <stop offset="1" stopColor="#dcc391" />
        </linearGradient>
        <linearGradient id="marble" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffaf0" />
          <stop offset="1" stopColor="#ead9bb" />
        </linearGradient>
        <radialGradient id="door" cx=".5" cy=".6" r=".75">
          <stop offset="0" stopColor="#fffdf0" />
          <stop offset=".55" stopColor="#ffe9a8" />
          <stop offset="1" stopColor="#e2b050" />
        </radialGradient>
        <radialGradient id="glow">
          <stop offset="0" stopColor="#fff6c4" stopOpacity=".95" />
          <stop offset=".4" stopColor="#ffd772" stopOpacity=".45" />
          <stop offset="1" stopColor="#ffd772" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="halo">
          <stop offset="0" stopColor="#fffbe0" stopOpacity="1" />
          <stop offset=".6" stopColor="#ffe08a" stopOpacity=".55" />
          <stop offset="1" stopColor="#ffe08a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="fire" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#ff7a1a" />
          <stop offset=".6" stopColor="#ffc53d" />
          <stop offset="1" stopColor="#fff3b0" />
        </linearGradient>
        <linearGradient id="wood" x1="0" x2="1">
          <stop offset="0" stopColor="#5b1a12" />
          <stop offset=".5" stopColor="#8a2c1a" />
          <stop offset="1" stopColor="#4a130d" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/* ---------- small decorations ---------- */

export function Diya({ x, y, s = 1, d = 0 }: { x: number; y: number; s?: number; d?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r="16" cy="-9" fill="url(#glow)" className="a flick" style={{ animationDelay: `${-d}s` }} />
      <path d="M-9 0 Q0 10 9 0 Q5 -2.5 0 -2.5 Q-5 -2.5 -9 0Z" fill="#b9652a" />
      <path d="M-9 0 Q0 3 9 0" fill="none" stroke={GOLD} strokeWidth="1" />
      <path d="M0 -15 Q5 -6 0 -1.5 Q-5 -6 0 -15Z" fill="#ffd772" className="a flick" style={{ animationDelay: `${-d}s` }} />
    </g>
  );
}

const MARI = ['#f39a1e', '#f7c531'];

export function Strings({ xs, y, len = 60, c = MARI }: { xs: number[]; y: number; len?: number; c?: string[] }) {
  return (
    <g>
      {xs.map((x, i) => (
        <g key={i} className="a o-top sway" style={{ animationDelay: `${-i * 0.45}s` }}>
          <line x1={x} y1={y} x2={x} y2={y + len + (i % 2) * 14} stroke="#7b8f3a" strokeWidth=".8" />
          {Array.from({ length: Math.floor((len + (i % 2) * 14) / 7) }, (_, j) => (
            <circle key={j} cx={x} cy={y + 5 + j * 7} r="3.6" fill={c[(i + j) % c.length]} />
          ))}
        </g>
      ))}
    </g>
  );
}

export function Toran({ x1, x2, y, n = 4, sag = 20, c = MARI, r = 3.4 }: { x1: number; x2: number; y: number; n?: number; sag?: number; c?: string[]; r?: number }) {
  const w = (x2 - x1) / n;
  const dots: ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    for (let j = 0; j <= 9; j++) {
      const t = j / 9;
      dots.push(<circle key={`${i}-${j}`} cx={x1 + w * (i + t)} cy={y + sag * 4 * t * (1 - t)} r={r} fill={c[(i + j) % c.length]} />);
    }
  }
  return <g>{dots}</g>;
}

export function Lights({ x1, x2, y, n = 14, sag = 16 }: { x1: number; x2: number; y: number; n?: number; sag?: number }) {
  return (
    <g>
      {Array.from({ length: n + 1 }, (_, i) => {
        const t = i / n;
        return (
          <circle key={i} cx={x1 + (x2 - x1) * t} cy={y + sag * 4 * t * (1 - t)} r="2.2" fill="#fff0a8" className="twinkle" style={{ animationDelay: `${-(i % 5) * 0.37}s` }} />
        );
      })}
    </g>
  );
}

export function Clouds({ y = 470, o = 1 }: { y?: number; o?: number }) {
  const puff = (cx: number, cy: number, k: number) => (
    <g opacity={o}>
      <ellipse cx={cx - 46 * k} cy={cy + 10 * k} rx={44 * k} ry={20 * k} fill="#fff" />
      <ellipse cx={cx} cy={cy} rx={56 * k} ry={30 * k} fill="#fff" />
      <ellipse cx={cx + 50 * k} cy={cy + 10 * k} rx={46 * k} ry={22 * k} fill="#fff" />
      <ellipse cx={cx} cy={cy + 18 * k} rx={96 * k} ry={15 * k} fill="#fff" />
    </g>
  );
  return (
    <g>
      <g className="drift">{puff(40, y, 1)}{puff(330, y - 30, 0.8)}</g>
      <g className="drift rev">{puff(210, y + 26, 1.2)}{puff(-20, y + 40, 0.9)}{puff(420, y + 34, 1)}</g>
    </g>
  );
}

/* ---------- Ganesh ji ---------- */

export function Ganesha() {
  const skin = '#f4a868';
  const shade = '#e38d4c';
  return (
    <g>
      <circle cy="-74" r="62" fill="url(#halo)" className="a pulse" />
      <circle cy="-74" r="40" fill="none" stroke="#fff3c4" strokeWidth="1.5" opacity=".9" />
      {/* seat */}
      <ellipse cy="0" rx="50" ry="9" fill="url(#goldH)" />
      <path d="M-44 -2 Q0 -14 44 -2 Q0 6 -44 -2Z" fill="#c8102e" />
      {/* legs / dhoti */}
      <path d="M-40 -8 Q-36 -28 -6 -22 Q0 -14 6 -22 Q36 -28 40 -8 Q0 4 -40 -8Z" fill="#f7c531" />
      <path d="M-40 -8 Q0 4 40 -8" fill="none" stroke="#c8102e" strokeWidth="2.5" />
      <ellipse cx="-30" cy="-9" rx="9" ry="5" fill={skin} />
      <ellipse cx="30" cy="-9" rx="9" ry="5" fill={skin} />
      {/* belly */}
      <ellipse cy="-36" rx="29" ry="26" fill={skin} />
      <path d="M-18 -58 Q0 -44 18 -58" fill="none" stroke={GOLD} strokeWidth="2.5" />
      <circle cy="-49" r="3" fill="#c8102e" />
      <path d="M-22 -50 Q-4 -30 20 -20" fill="none" stroke="#fff6da" strokeWidth="1.4" />
      {/* arms */}
      <path d="M24 -50 Q40 -52 38 -70" fill="none" stroke={skin} strokeWidth="10" strokeLinecap="round" />
      <path d="M33 -86 Q32 -70 39 -68 Q46 -70 45 -86 Q39 -92 33 -86Z" fill={skin} />
      <circle cx="39" cy="-78" r="2.4" fill="#c8102e" />
      <path d="M-24 -50 Q-40 -44 -34 -30" fill="none" stroke={skin} strokeWidth="10" strokeLinecap="round" />
      <path d="M-40 -31 Q-34 -44 -28 -31 Q-34 -26 -40 -31Z" fill="#fbe7a3" />
      <path d="M36 -60 h8" stroke={GOLD} strokeWidth="2" />
      <path d="M-40 -42 l8 3" stroke={GOLD} strokeWidth="2" />
      {/* ears */}
      <path d="M-18 -92 Q-50 -100 -46 -70 Q-42 -52 -18 -62Z" fill={skin} />
      <path d="M-22 -86 Q-42 -90 -40 -72 Q-36 -60 -22 -66Z" fill="#f9c59a" />
      <path d="M18 -92 Q50 -100 46 -70 Q42 -52 18 -62Z" fill={skin} />
      <path d="M22 -86 Q42 -90 40 -72 Q36 -60 22 -66Z" fill="#f9c59a" />
      {/* head */}
      <ellipse cy="-78" rx="22" ry="21" fill={skin} />
      {/* trunk */}
      <path d="M0 -72 Q-3 -52 5 -44 Q15 -36 11 -27 Q8 -21 2 -25" fill="none" stroke={skin} strokeWidth="12" strokeLinecap="round" />
      <path d="M-5 -60 h9 M-3 -53 h9 M2 -46 h8" stroke={shade} strokeWidth="1" opacity=".7" />
      {/* tusks */}
      <path d="M-11 -66 Q-16 -58 -12 -54" fill="none" stroke="#fffaf0" strokeWidth="3.4" strokeLinecap="round" />
      <path d="M11 -66 Q14 -62 13 -60" fill="none" stroke="#fffaf0" strokeWidth="3.4" strokeLinecap="round" />
      {/* eyes and tilak */}
      <path d="M-14 -80 q4 -4 8 0" fill="none" stroke="#3a1a10" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M6 -80 q4 -4 8 0" fill="none" stroke="#3a1a10" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M-5 -91 Q0 -86 5 -91 M-4 -88 Q0 -84 4 -88" fill="none" stroke="#c8102e" strokeWidth="1.3" />
      <circle cy="-93" r="1.6" fill="#c8102e" />
      {/* mukut */}
      <path d="M-19 -93 L-15 -112 L-7 -101 L0 -122 L7 -101 L15 -112 L19 -93 Q0 -100 -19 -93Z" fill="url(#gold)" />
      <path d="M-19 -93 Q0 -100 19 -93" fill="none" stroke="#fff2bd" strokeWidth="1.5" />
      <circle cy="-106" r="2.6" fill="#c8102e" />
      <circle cy="-124" r="2.4" fill="#fff2bd" />
    </g>
  );
}

/* ---------- Mushak carrying the invitation, seen from behind ---------- */

export function Mouse({ scroll = true }: { scroll?: boolean }) {
  const fur = '#c7b6a4';
  return (
    <g>
      <ellipse cy="2" rx="22" ry="4" fill="#000" opacity=".12" />
      <path d="M10 -8 Q34 -4 27 -26 Q25 -32 30 -34" fill="none" stroke="#b39f8b" strokeWidth="2.6" strokeLinecap="round" />
      <ellipse cx="-8" cy="0" rx="6" ry="3" fill="#e9b9a6" className="a step" />
      <ellipse cx="8" cy="0" rx="6" ry="3" fill="#e9b9a6" className="a step alt" />
      <path d="M-17 -4 Q-22 -36 0 -40 Q22 -36 17 -4 Q0 3 -17 -4Z" fill="#f6e7c6" />
      <path d="M-17 -6 Q0 1 17 -6" fill="none" stroke={GOLD} strokeWidth="2" />
      <path d="M-12 -14 Q0 -9 12 -14" fill="none" stroke={GOLD} strokeWidth=".8" opacity=".7" />
      <circle cx="-13" cy="-58" r="9" fill={fur} />
      <circle cx="-13" cy="-58" r="5.2" fill="#f0c4b8" />
      <circle cx="13" cy="-58" r="9" fill={fur} />
      <circle cx="13" cy="-58" r="5.2" fill="#f0c4b8" />
      <circle cy="-47" r="13" fill={fur} />
      {scroll && (
        <g className="a give"><g transform="rotate(-32 0 -30)">
          <rect x="-30" y="-38" width="60" height="16" rx="8" fill="url(#gold)" />
          <path d="M-22 -38 v16 M-14 -38 v16 M14 -38 v16 M22 -38 v16" stroke="#b57d22" strokeWidth=".8" opacity=".6" />
          <rect x="-5" y="-39" width="10" height="18" fill="#b3122b" />
          <circle cx="-30" cy="-30" r="8" fill="#f7dc93" stroke="#b57d22" strokeWidth="1" />
          <path d="M-30 -30 m-4 0 a4 4 0 1 1 4 4 a2.4 2.4 0 1 1 0 -4.8" fill="none" stroke="#b57d22" strokeWidth="1" />
          <circle cx="30" cy="-30" r="8" fill="#f7dc93" stroke="#b57d22" strokeWidth="1" />
        </g></g>
      )}
    </g>
  );
}

/* ---------- Sky palace (front view), base centred at 200,480 ---------- */

export function Palace({ doors = false, children }: { doors?: boolean; children?: ReactNode }) {
  const pillar = (x: number) => (
    <g key={x}>
      <rect x={x - 8} y="252" width="16" height="190" fill="url(#goldH)" />
      <rect x={x - 12} y="246" width="24" height="10" rx="2" fill="url(#gold)" />
      <rect x={x - 12} y="432" width="24" height="12" rx="2" fill="url(#gold)" />
      <path d={`M${x - 8} 300 h16 M${x - 8} 390 h16`} stroke="#fff2bd" strokeWidth="1.2" opacity=".7" />
    </g>
  );
  return (
    <g>
      {/* distant towers */}
      <g opacity=".5" fill="#fff6dc">
        <path d="M22 480 V330 Q22 296 46 290 Q70 296 70 330 V480Z" />
        <rect x="44" y="270" width="4" height="22" />
        <path d="M330 480 V330 Q330 296 354 290 Q378 296 378 330 V480Z" />
        <rect x="352" y="270" width="4" height="22" />
      </g>
      {/* side chhatris */}
      {[98, 302].map((x) => (
        <g key={x}>
          <path d={`M${x - 20} 226 Q${x - 20} 188 ${x} 178 Q${x + 20} 188 ${x + 20} 226Z`} fill="url(#gold)" />
          <rect x={x - 1.5} y="160" width="3" height="20" fill={GOLD} />
          <circle cx={x} cy="158" r="4" fill="#fff2bd" />
        </g>
      ))}
      {/* great dome */}
      <path d="M128 226 Q118 150 164 122 Q190 108 200 84 Q210 108 236 122 Q282 150 272 226Z" fill="url(#gold)" />
      <path d="M150 226 Q146 160 200 110 M250 226 Q254 160 200 110 M200 226 V110" fill="none" stroke="#fff2bd" strokeWidth="1" opacity=".55" />
      <rect x="198" y="58" width="4" height="30" fill={GOLD} />
      <circle cx="200" cy="56" r="6" fill="#fff2bd" />
      <circle cx="200" cy="70" r="3.5" fill={GOLD} />
      {/* eave */}
      <path d="M62 236 L338 236 L326 224 L74 224Z" fill="url(#goldH)" />
      <rect x="74" y="236" width="252" height="16" fill="url(#gold)" />
      <Toran x1={76} x2={324} y={252} n={6} sag={5} c={['#fff2bd', '#e6b84f']} r={2} />
      {/* inner sanctum */}
      <rect x="140" y="252" width="120" height="190" fill="url(#door)" />
      <circle cx="200" cy="350" r="110" fill="url(#halo)" opacity=".8" className="a pulse" />
      {children}
      <path d="M140 252 h120 v40 Q246 292 240 276 Q230 284 220 270 Q210 280 200 262 Q190 280 180 270 Q170 284 160 276 Q154 292 140 292Z" fill="url(#gold)" />
      {doors && (
        <g>
          <g className="a door-l">
            <rect x="140" y="290" width="60" height="152" fill="url(#wood)" />
            <rect x="146" y="298" width="48" height="62" rx="24" fill="none" stroke={GOLD} strokeWidth="1.6" />
            <rect x="146" y="368" width="48" height="66" fill="none" stroke={GOLD} strokeWidth="1.6" />
            <circle cx="192" cy="366" r="3.5" fill={GOLD} />
          </g>
          <g className="a door-r">
            <rect x="200" y="290" width="60" height="152" fill="url(#wood)" />
            <rect x="206" y="298" width="48" height="62" rx="24" fill="none" stroke={GOLD} strokeWidth="1.6" />
            <rect x="206" y="368" width="48" height="66" fill="none" stroke={GOLD} strokeWidth="1.6" />
            <circle cx="208" cy="366" r="3.5" fill={GOLD} />
          </g>
        </g>
      )}
      {[92, 132, 268, 308].map(pillar)}
      {/* plinth and steps */}
      <rect x="66" y="442" width="268" height="14" fill="url(#stone)" />
      <rect x="56" y="456" width="288" height="12" fill="url(#marble)" />
      <rect x="46" y="468" width="308" height="12" fill="url(#stone)" />
      <path d="M66 442 h268 M56 456 h288 M46 468 h308" stroke={GOLD} strokeWidth="1.2" />
    </g>
  );
}

export function Walkway() {
  const side = (dir: 1 | -1) =>
    [0, 1, 2, 3, 4].map((i) => {
      const t = i / 4;
      const y = 492 + t * t * 200;
      const x = 200 + dir * (58 + t * t * 132);
      return <Diya key={`${dir}${i}`} x={x} y={y} s={0.7 + t * 0.9} d={i * 0.3} />;
    });
  return (
    <g>
      <path d="M150 480 L250 480 L390 700 L10 700Z" fill="url(#marble)" />
      <path d="M150 480 L10 700 M250 480 L390 700" stroke="url(#gold)" strokeWidth="5" />
      <path d="M168 480 L70 700 M232 480 L330 700" stroke={GOLD} strokeWidth="1" opacity=".5" />
      <path d="M200 480 L200 700" stroke="#fff" strokeWidth="14" opacity=".35" />
      {side(-1)}
      {side(1)}
    </g>
  );
}

/* ---------- Haveli courtyard backdrop ---------- */

export function Haveli({ wall, arch, trim = GOLD, floor }: { wall: string; arch: string; trim?: string; floor: string }) {
  const a = (x: number) => (
    <g key={x}>
      <path d={`M${x - 44} 480 V250 Q${x - 44} 214 ${x - 26} 206 Q${x - 12} 200 ${x} 176 Q${x + 12} 200 ${x + 26} 206 Q${x + 44} 214 ${x + 44} 250 V480Z`} fill={arch} />
      <path d={`M${x - 44} 480 V250 Q${x - 44} 214 ${x - 26} 206 Q${x - 12} 200 ${x} 176 Q${x + 12} 200 ${x + 26} 206 Q${x + 44} 214 ${x + 44} 250 V480`} fill="none" stroke={trim} strokeWidth="2" />
    </g>
  );
  return (
    <g>
      <rect x="-40" y="0" width="480" height="480" fill={wall} />
      {[-10, 95, 200, 305, 410].map(a)}
      {[42, 147, 252, 357].map((x) => (
        <rect key={x} x={x - 4} y="150" width="9" height="330" fill={trim} opacity=".35" />
      ))}
      <rect x="-40" y="128" width="480" height="20" fill={trim} opacity=".9" />
      <rect x="-40" y="120" width="480" height="6" fill="#fff2bd" opacity=".7" />
      <rect x="-40" y="480" width="480" height="230" fill={floor} />
      <path d="M-40 480 h480" stroke={trim} strokeWidth="2" />
    </g>
  );
}

/* ---------- Mandap ---------- */

export function Mandap({ fire = true }: { fire?: boolean }) {
  return (
    <g>
      <path d="M60 232 L340 232 L308 190 L92 190Z" fill="#a5132a" />
      <path d="M92 190 L308 190 L290 168 L110 168Z" fill="url(#goldH)" />
      <path d="M60 232 h280" stroke="url(#gold)" strokeWidth="6" />
      <path d="M62 236 Q96 276 130 236 Q165 276 200 236 Q235 276 270 236 Q304 276 338 236" fill="#c8102e" stroke={GOLD} strokeWidth="1.5" />
      <rect x="196" y="140" width="8" height="30" fill={GOLD} />
      <circle cx="200" cy="138" r="7" fill="#fff2bd" />
      {[72, 328].map((x) => (
        <g key={x}>
          <rect x={x - 7} y="236" width="14" height="244" fill="url(#goldH)" />
          <path d={`M${x - 7} 236 Q${x + (x < 200 ? 34 : -34)} 300 ${x - 7 + (x < 200 ? 0 : 14)} 400`} fill="none" stroke="#f6e7c6" strokeWidth="12" opacity=".9" />
          <rect x={x - 11} y="470" width="22" height="12" fill="url(#gold)" />
        </g>
      ))}
      {[118, 282].map((x) => (
        <rect key={x} x={x - 4} y="236" width="8" height="226" fill="url(#goldH)" opacity=".75" />
      ))}
      <Strings xs={[90, 104, 138, 152, 166, 234, 248, 262, 296, 310]} y={240} len={44} />
      <Strings xs={[124, 180, 220, 276]} y={240} len={70} c={['#fff', '#f39a1e', '#c8102e']} />
      {fire && <Havan x={200} y={478} />}
    </g>
  );
}

export function Havan({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle cy="-30" r="60" fill="url(#glow)" className="a pulse" />
      <path d="M0 -62 Q16 -40 10 -22 Q22 -30 18 -8 H-18 Q-24 -30 -10 -24 Q-16 -42 0 -62Z" fill="url(#fire)" className="a flame" />
      <path d="M0 -40 Q8 -26 4 -14 Q10 -16 8 -8 H-8 Q-10 -18 -4 -16 Q-8 -28 0 -40Z" fill="#fff3b0" className="a flame alt" />
      <path d="M-26 -8 H26 L20 6 H-20Z" fill="#8a2c1a" />
      <path d="M-26 -8 H26" stroke={GOLD} strokeWidth="2" />
      <path d="M-22 -2 H22" stroke={GOLD} strokeWidth=".8" opacity=".7" />
    </g>
  );
}

/* ---------- People (faceless, flat illustration) ---------- */

type Arms = 'down' | 'up' | 'bless' | 'hold' | 'namaste' | 'wave';

const ARMS: Record<Arms, [string, string, [number, number], [number, number]]> = {
  down: ['M-11 -77 Q-19 -62 -14 -47', 'M11 -77 Q19 -62 14 -47', [-14, -46], [14, -46]],
  up: ['M-11 -77 Q-25 -90 -21 -108', 'M11 -77 Q25 -90 21 -108', [-21, -109], [21, -109]],
  bless: ['M-11 -77 Q-19 -62 -14 -47', 'M11 -77 Q24 -78 31 -90', [-14, -46], [32, -91]],
  hold: ['M-11 -77 Q2 -62 17 -70', 'M11 -77 Q18 -66 21 -70', [18, -70], [22, -71]],
  namaste: ['M-11 -77 Q-12 -62 -1 -66', 'M11 -77 Q12 -62 1 -66', [-1, -67], [1, -67]],
  wave: ['M-11 -77 Q-19 -62 -14 -47', 'M11 -77 Q24 -92 27 -110', [-14, -46], [27, -111]],
};

function ArmSet({ arms, sleeve, skin }: { arms: Arms; sleeve: string; skin: string }) {
  const [l, r, hl, hr] = ARMS[arms];
  return (
    <g>
      <path d={l} fill="none" stroke={sleeve} strokeWidth="5.5" strokeLinecap="round" />
      <path d={r} fill="none" stroke={sleeve} strokeWidth="5.5" strokeLinecap="round" className={arms === 'wave' ? 'a o-shoulder waving' : undefined} />
      <circle cx={hl[0]} cy={hl[1]} r="3.2" fill={skin} />
      {arms !== 'wave' && <circle cx={hr[0]} cy={hr[1]} r="3.2" fill={skin} />}
    </g>
  );
}

export function Woman({
  dress = '#b3122b',
  dupatta = '#d4243f',
  blouse,
  skin = SKIN,
  arms = 'down',
  veil = true,
  seated = false,
  bride = false,
}: {
  dress?: string;
  dupatta?: string;
  blouse?: string;
  skin?: string;
  arms?: Arms;
  veil?: boolean;
  seated?: boolean;
  bride?: boolean;
}) {
  const up = seated ? 26 : 0;
  return (
    <g>
      <ellipse cy="1" rx={seated ? 44 : 30} ry="4" fill="#000" opacity=".14" />
      {seated ? (
        <path d="M-8 -36 Q-46 -16 -50 0 H50 Q46 -16 8 -36Z" fill={dress} />
      ) : (
        <path d="M-8 -62 Q-28 -22 -33 0 H33 Q28 -22 8 -62Z" fill={dress} />
      )}
      <path d={seated ? 'M-50 0 H50 L48 -6 H-48Z' : 'M-33 0 H33 L31.500 -6 H-31.500Z'} fill={GOLD} />
      {bride && !seated && (
        <path d="M-27 -14 Q0 -6 27 -14 M-22 -28 Q0 -20 22 -28 M-0 -60 V-8" fill="none" stroke={GOLD} strokeWidth="1" opacity=".8" />
      )}
      <g transform={`translate(0 ${up})`}>
        <path d="M-10 -82 H10 L8 -60 H-8Z" fill={blouse ?? dress} />
        <path d="M-8 -62 H8" stroke={GOLD} strokeWidth="2" />
        <ArmSet arms={arms} sleeve={skin} skin={skin} />
        <rect x="-3" y="-89" width="6" height="8" fill={skin} />
        <circle cy="-97" r="10" fill={skin} />
        <path d="M-10.500 -96 Q-11 -108.500 0 -108.500 Q11 -108.500 10.500 -96 Q5 -103 0 -103 Q-5 -103 -10.500 -96Z" fill={HAIR} />
        {veil ? (
          <path d="M-11 -100 Q0 -116 11 -100 Q21 -72 25 -34 L15 -32 Q15 -64 10 -83 L8 -100 Q0 -108 -8 -100 L-10 -83 Q-15 -64 -17 -42 L-25 -44 Q-21 -76 -11 -100Z" fill={dupatta} opacity=".93" />
        ) : (
          <>
            <circle cx="0" cy="-109" r="4.500" fill={HAIR} />
            <path d="M8 -82 Q16 -60 12 -30 L5 -32 Q8 -58 3 -82Z" fill={dupatta} opacity=".93" />
          </>
        )}
        {bride && (
          <>
            <circle cy="-105" r="1.800" fill={GOLD} />
            <path d="M-6 -84 Q0 -78 6 -84" fill="none" stroke={GOLD} strokeWidth="1.600" />
            <path d="M-11 -100 Q0 -116 11 -100" fill="none" stroke={GOLD} strokeWidth="1.400" />
          </>
        )}
      </g>
    </g>
  );
}

export function Man({
  kurta = '#f6e7c6',
  safa,
  stole,
  skin = SKIN,
  arms = 'down',
  groom = false,
  pants = '#f3e3c0',
}: {
  kurta?: string;
  safa?: string;
  stole?: string;
  skin?: string;
  arms?: Arms;
  groom?: boolean;
  pants?: string;
}) {
  return (
    <g>
      <ellipse cy="1" rx="20" ry="3.500" fill="#000" opacity=".14" />
      <rect x="-9" y="-24" width="7" height="22" fill={pants} />
      <rect x="2" y="-24" width="7" height="22" fill={pants} />
      <path d="M-11 0 h10 v-3 h-8Z M1 0 h10 l-2 -3 h-8Z" fill={groom ? '#b3122b' : '#4a2a18'} />
      <path d="M-12.500 -82 H12.500 L16 -20 H-16Z" fill={kurta} />
      <path d="M0 -82 V-22" stroke={groom ? GOLD : '#00000022'} strokeWidth="1.200" />
      {groom && <path d="M-16 -20 H16 M-14 -26 H14" stroke={GOLD} strokeWidth="1.400" />}
      {stole && <path d="M-10 -82 H-3 L-7 -28 H-14Z M10 -82 H3 L6 -44 H13Z" fill={stole} />}
      <ArmSet arms={arms} sleeve={kurta} skin={skin} />
      <rect x="-3" y="-89" width="6" height="8" fill={skin} />
      <circle cy="-97" r="10" fill={skin} />
      {safa ? (
        <>
          <path d="M-12 -99 Q-13 -114 0 -115 Q13 -114 12 -99 Q0 -106 -12 -99Z" fill={safa} />
          <path d="M-11 -103 Q0 -110 11 -103" fill="none" stroke="#ffffff55" strokeWidth="1" />
          <path d="M10 -102 Q18 -92 14 -74 L10 -76 Q13 -90 8 -100Z" fill={safa} />
          {groom && (
            <>
              <path d="M1 -113 Q5 -128 12 -124 Q8 -119 6 -112Z" fill="url(#gold)" />
              <circle cx="1" cy="-110" r="2.200" fill="#fff2bd" />
              <path d="M-5 -84 Q0 -70 5 -84" fill="none" stroke="#fff6da" strokeWidth="1.600" />
            </>
          )}
        </>
      ) : (
        <path d="M-10.500 -97 Q-12 -109 0 -109.500 Q12 -109 10.500 -97 Q4 -103 -10.500 -97Z" fill={HAIR} />
      )}
    </g>
  );
}

export function Dholi({ kurta = '#f7c531', safa = '#c8102e' }: { kurta?: string; safa?: string }) {
  return (
    <g>
      <Man kurta={kurta} safa={safa} arms="hold" />
      <g className="a bob fast">
        <rect x="6" y="-66" width="32" height="24" rx="10" fill="#8a2c1a" />
        <ellipse cx="38" cy="-54" rx="5" ry="12" fill="#f6e7c6" stroke={GOLD} strokeWidth="1" />
        <path d="M10 -66 L34 -42 M10 -42 L34 -66 M22 -66 V-42" stroke={GOLD} strokeWidth="1" />
        <path d="M22 -72 L40 -62" stroke="#f6e7c6" strokeWidth="2" strokeLinecap="round" />
      </g>
    </g>
  );
}

export function Horse({ children }: { children?: ReactNode }) {
  return (
    <g>
      <ellipse cy="1" rx="56" ry="5" fill="#000" opacity=".16" />
      <path d="M-46 -62 Q-66 -50 -58 -20" fill="none" stroke="#efe6d6" strokeWidth="7" strokeLinecap="round" className="a o-top sway" />
      <g className="a o-top legs">
        <rect x="-38" y="-40" width="8" height="40" rx="3" fill="#f3ece0" />
        <rect x="26" y="-40" width="8" height="40" rx="3" fill="#f3ece0" />
      </g>
      <g className="a o-top legs alt">
        <rect x="-26" y="-40" width="8" height="40" rx="3" fill="#e6dccb" />
        <rect x="14" y="-40" width="8" height="40" rx="3" fill="#e6dccb" />
      </g>
      <ellipse cx="-4" cy="-56" rx="44" ry="22" fill="#fbf7ef" />
      <path d="M26 -64 Q40 -96 58 -112 L72 -100 Q56 -80 46 -46Z" fill="#fbf7ef" />
      <path d="M52 -116 Q72 -122 86 -98 Q88 -90 80 -88 Q66 -92 56 -98Z" fill="#fbf7ef" />
      <path d="M56 -118 l-2 -12 l8 8Z" fill="#fbf7ef" />
      <circle cx="70" cy="-106" r="1.800" fill="#2a1410" />
      <path d="M34 -84 Q44 -104 56 -114" fill="none" stroke={GOLD} strokeWidth="5" strokeLinecap="round" />
      <path d="M60 -112 Q70 -100 84 -94" fill="none" stroke="#c8102e" strokeWidth="2" />
      <g transform="translate(-4 -50)">{children}</g>
      <path d="M-34 -76 H24 L30 -40 Q-4 -30 -40 -40Z" fill="#c8102e" />
      <path d="M-40 -40 Q-4 -30 30 -40" fill="none" stroke="url(#gold)" strokeWidth="5" />
      <path d="M-30 -64 H22" stroke={GOLD} strokeWidth="1.200" />
    </g>
  );
}

export function Car() {
  return (
    <g>
      <ellipse cx="0" cy="2" rx="96" ry="6" fill="#000" opacity=".18" />
      <path d="M-92 -18 Q-92 -44 -62 -46 L-40 -78 Q-34 -86 -20 -86 H34 Q48 -86 56 -76 L74 -46 Q96 -42 96 -18 Q96 -8 86 -8 H-84 Q-92 -8 -92 -18Z" fill="#fbf7ef" />
      <path d="M-34 -76 H-2 V-48 H-52Z M6 -76 H36 Q44 -76 48 -68 L60 -48 H6Z" fill="#7fb3c8" opacity=".85" />
      <path d="M-92 -28 Q0 -40 96 -28" fill="none" stroke="url(#gold)" strokeWidth="3" />
      <Toran x1={-88} x2={92} y={-44} n={6} sag={5} c={['#c8102e', '#f39a1e', '#fff']} r={3.200} />
      <Toran x1={-40} x2={56} y={-88} n={4} sag={3} c={['#f39a1e', '#c8102e']} r={3} />
      {[-52, 54].map((x) => (
        <g key={x} transform={`translate(${x} -8)`}>
          <circle r="15" fill="#2a1410" />
          <g className="a o-mid spin">
            <circle r="8" fill="#d9d2c4" />
            <path d="M-8 0 H8 M0 -8 V8" stroke="#8c8577" strokeWidth="1.600" />
          </g>
        </g>
      ))}
      <path d="M-20 -40 q6 -10 12 0 q6 -10 12 0 q-6 12 -12 16 q-6 -4 -12 -16Z" fill="#c8102e" />
    </g>
  );
}

export function Marigold({ x, y, r = 9, c = '#f39a1e' }: { x: number; y: number; r?: number; c?: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((d) => (
        <ellipse key={d} cy={-r * 0.62} rx={r * 0.42} ry={r * 0.62} fill={c} transform={`rotate(${d})`} />
      ))}
      <circle r={r * 0.5} fill="#f7c531" />
      <circle r={r * 0.22} fill="#e07b12" />
    </g>
  );
}

/** Photo in a scalloped gold arch. Hides itself if the image is missing. */
export function ArchPhoto({ src, label, className = '' }: { src: string; label: string; className?: string }) {
  if (!src) return null;
  return (
    <figure className={`arch-photo ${className}`}>
      <div className="arch-frame">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={label}
          loading="lazy"
          onError={(e) => {
            const fig = e.currentTarget.closest('figure');
            if (fig) fig.style.display = 'none';
          }}
        />
      </div>
      {label && <figcaption>{label}</figcaption>}
    </figure>
  );
}

/** A real photo filling the whole scene, with a slow Ken Burns drift. `whole` shows a wide or square photo uncropped over a blurred copy of itself. Caller checks the image exists. */
export function PhotoScene({ src, alt = '', whole = false, children }: { src: string; alt?: string; whole?: boolean; children?: ReactNode }) {
  return (
    <div className={`photo-scene ${whole ? 'whole' : ''}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {whole && <img className="photo-blur" src={src} alt="" aria-hidden="true" />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="photo-main" src={src} alt={alt} />
      {children}
    </div>
  );
}

/** An animated henna medallion: a hand with a mehndi pattern that draws itself in. Standalone, positionable with CSS. */
export function HennaBadge({ delay = 0, className = '' }: { delay?: number; className?: string }) {
  return (
    <svg className={`henna-badge ${className}`} viewBox="-64 -64 128 128" aria-hidden="true">
      <g className="a o-mid pop" style={{ animationDelay: `${delay}s` }}>
        <circle r="60" fill="#fbe9c6" stroke="url(#gold)" strokeWidth="4" />
        <g fill="#e2ab7e">
          <path d="M-18 42 Q-22 8 -18 -4 H18 Q22 8 18 42 Q0 50 -18 42Z" />
          <rect x="-18" y="-34" width="8" height="34" rx="4" />
          <rect x="-8.500" y="-42" width="8" height="42" rx="4" />
          <rect x="1" y="-40" width="8" height="40" rx="4" />
          <rect x="10.500" y="-30" width="8" height="30" rx="4" />
          <rect x="-30" y="2" width="8" height="24" rx="4" transform="rotate(-28 -26 14)" />
        </g>
        <g fill="none" stroke="#7a2e12" strokeWidth="1.300" strokeLinecap="round">
          <circle cy="16" r="8" pathLength={1} className="draw" style={{ animationDelay: `${delay + 0.6}s` }} />
          <circle cy="16" r="3" pathLength={1} className="draw" style={{ animationDelay: `${delay + 1.2}s` }} />
          <path d="M0 4 q4 -6 0 -8 q-4 2 0 8 M12 16 q6 -4 8 0 q-2 4 -8 0 M-12 16 q-6 -4 -8 0 q2 4 8 0 M0 28 q4 6 0 8 q-4 -2 0 -8" pathLength={1} className="draw" style={{ animationDelay: `${delay + 1.8}s` }} />
          <path d="M-14 -8 v-22 M-4.500 -8 v-30 M5 -8 v-28 M14.500 -8 v-18" pathLength={1} className="draw" strokeDasharray="1" style={{ animationDelay: `${delay + 2.6}s` }} />
          <path d="M-16 -18 h5 M-7 -22 h5 M2.500 -20 h5 M12 -16 h5 M-16 -26 h5 M-7 -32 h5 M2.500 -30 h5" pathLength={1} className="draw" style={{ animationDelay: `${delay + 3.4}s` }} />
          <path d="M-17 36 Q0 30 17 36 M-17 41 Q0 35 17 41" pathLength={1} className="draw" style={{ animationDelay: `${delay + 4.2}s` }} />
        </g>
      </g>
    </svg>
  );
}
