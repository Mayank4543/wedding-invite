import type { CSSProperties, ReactNode } from 'react';
import type { CeremonyKey, Wedding } from '../wedding.config';
import {
  ArchPhoto,
  At,
  Car,
  Clouds,
  Dholi,
  Diya,
  Ganesha,
  GOLD,
  Havan,
  Haveli,
  HennaBadge,
  Horse,
  Lights,
  Man,
  Mandap,
  Marigold,
  Mouse,
  Palace,
  PhotoScene,
  Strings,
  Toran,
  Walkway,
  Woman,
} from './art';

export type Fx = 'none' | 'gold' | 'petals' | 'marigold' | 'fireworks' | 'confetti' | 'rice';

export type Scene = {
  id: string;
  ceremony?: CeremonyKey;
  /** part of the intro that "Skip intro" jumps over */
  intro?: boolean;
  seconds: number;
  bg: string;
  cam: 'cam-in' | 'cam-out' | 'cam-l' | 'cam-r' | 'cam-still';
  fx: Fx;
  kicker?: string;
  hindi?: string;
  title?: string;
  lines?: string[];
  vows?: string[];
  art: (w: Wedding) => ReactNode;
  /** replaces the standard caption with a custom layout */
  body?: (w: Wedding) => ReactNode;
};

/** start offset -> rest position, used with the .move class */
const mv = (fx: number, fy: number, dur: number, delay = 0, fs = 1): CSSProperties =>
  ({ '--fx': `${fx}px`, '--fy': `${fy}px`, '--fs': fs, animationDuration: `${dur}s`, animationDelay: `${delay}s` }) as CSSProperties;

const d = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

const Svg = ({ children }: { children: ReactNode }) => (
  <svg className="art" viewBox="0 0 400 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    {children}
  </svg>
);

const Rays = ({ cx = 200, cy = 200, o = 0.5 }: { cx?: number; cy?: number; o?: number }) => (
  <g transform={`translate(${cx} ${cy})`} opacity={o}>
    <g className="a o-mid spin slow">
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d="M0 0 L-26 -520 L26 -520Z" fill="#fff6c4" opacity=".35" transform={`rotate(${i * 30})`} />
      ))}
    </g>
  </g>
);

const Mandala = ({ cx, cy, r, o = 0.35 }: { cx: number; cy: number; r: number; o?: number }) => (
  <g transform={`translate(${cx} ${cy})`} opacity={o}>
    <g className="a o-mid spin slow" fill="none" stroke={GOLD} strokeWidth="1">
      <circle r={r} />
      <circle r={r * 0.94} strokeDasharray="2 6" />
      <circle r={r * 0.4} />
      {Array.from({ length: 16 }, (_, i) => (
        <ellipse key={i} cy={-r * 0.66} rx={r * 0.11} ry={r * 0.27} transform={`rotate(${i * 22.5})`} />
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <ellipse key={i} cy={-r * 0.22} rx={r * 0.09} ry={r * 0.2} transform={`rotate(${i * 45})`} />
      ))}
    </g>
  </g>
);

const NightHaveli = () => (
  <>
    <Haveli wall="#2a1036" arch="#f2b25a" trim="#e6b84f" floor="#3a1430" />
    <rect x="-40" y="150" width="480" height="330" fill="#2a1036" opacity=".35" />
    <Lights x1={-10} x2={410} y={150} n={26} sag={10} />
    <Lights x1={-10} x2={410} y={172} n={22} sag={14} />
  </>
);

const Varmala = ({ c = ['#fff', '#c8102e'] }: { c?: string[] }) => (
  <g>
    {Array.from({ length: 13 }, (_, i) => {
      const t = i / 12;
      const x = -9 + 18 * t;
      const y = -84 + 34 * 4 * t * (1 - t) * 0.55 + 0;
      return <circle key={i} cx={x} cy={y} r="2.600" fill={c[i % c.length]} />;
    })}
  </g>
);

const brideDress = { dress: '#b3122b', dupatta: '#d4243f', bride: true } as const;
const groomDress = { kurta: '#f6e7c6', safa: '#b3122b', stole: '#b3122b', groom: true } as const;

/* ---------- custom bodies ---------- */

const names = (w: Wedding) => (
  <h2 className="names">
    <span>{w.bride}</span>
    <i>weds</i>
    <span>{w.groom}</span>
  </h2>
);

function InviteBody(w: Wedding) {
  return (
    <div className="scroll-wrap">
      <div className="scroll-rod top" />
      <div className="parchment">
        <div className="parchment-in">
          <p className="hindi gold-ink">॥ श्री गणेशाय नमः ॥</p>
          <p className="small-caps">
            The {w.brideFamily} &amp; {w.groomFamily} families
          </p>
          <p className="invite-line">{w.messages.invite}</p>
          {names(w)}
          <p className="small-caps">{w.dateText || 'Date to be announced'}</p>
          {(w.venueName || w.city) && <p className="invite-venue">{[w.venueName, w.city].filter(Boolean).join(', ')}</p>}
        </div>
      </div>
      <div className="scroll-rod bottom" />
    </div>
  );
}

function FamilyBody(w: Wedding) {
  const side = (title: string, parents: string, grand: string) => (
    <div className="fam-side">
      <h3>{title}</h3>
      {grand && <p className="fam-grand">Grandparents: {grand}</p>}
      {parents && <p>{parents}</p>}
    </div>
  );
  return (
    <div className="family">
      <p className="kicker">With the blessings of our parents</p>
      <p className="hindi">माता-पिता के आशीर्वाद से</p>
      {w.photos.parents ? (
        <ArchPhoto src={w.photos.parents} label="" className="wide group rise natural" />
      ) : (
        <ArchPhoto src={w.photos.blessing} label="Blessings of our elders" className="wide rise natural" />
      )}
      <div className="fam-grid">
        {side(`${w.brideFamily} Parivar`, w.brideParents, w.grandparentsPhotoOf === 'bride' ? '' : w.brideGrandparents)}
        <span className="fam-amp">&amp;</span>
        {side(`${w.groomFamily} Parivar`, w.groomParents, w.grandparentsPhotoOf === 'groom' ? '' : w.groomGrandparents)}
      </div>
      <p className="fam-line">Two families, joined in joy, request the honour of your presence.</p>
    </div>
  );
}

function GrandBody(w: Wedding) {
  const of = w.grandparentsPhotoOf === 'bride' ? w.brideGrandparents : w.grandparentsPhotoOf === 'groom' ? w.groomGrandparents : '';
  return (
    <div className="family">
      <p className="kicker">With the blessings of our grandparents</p>
      <p className="hindi">बड़ों के आशीर्वाद से</p>
      <ArchPhoto src={w.photos.grandparents} label={of} className="wide group rise natural" />
      <p className="fam-line">Their love is the root of our family, and their blessings come first.</p>
    </div>
  );
}

function GroupBody(w: Wedding) {
  return (
    <div className="family">
      <p className="kicker">Surrounded by family</p>
      <p className="hindi">अपनों के साथ</p>
      <ArchPhoto src={w.photos.coupleGroup} label="" className="wide group land rise natural" />
      <p className="fam-line">The ones who have stood beside us through every season, and stand beside us now.</p>
    </div>
  );
}

function CoupleBody(w: Wedding) {
  return (
    <div className="couple">
      <p className="kicker">The bride &amp; the groom</p>
      {w.photos.couple ? (
        <ArchPhoto src={w.photos.couple} label="" className="wide rise natural" />
      ) : (
        <div className="couple-row">
          <ArchPhoto src={w.photos.bride} label={w.brideFull} className="rise" />
          <ArchPhoto src={w.photos.groom} label={w.groomFull} className="rise late" />
        </div>
      )}
      {names(w)}
      <p className="fam-line">{w.hashtag}</p>
    </div>
  );
}

function FinaleBody(w: Wedding) {
  return (
    <div className="finale">
      <p className="finale-line">{w.messages.closing}</p>
      {names(w)}
      <p className="small-caps light">{w.dateText || 'Date to be announced'}</p>
      <p className="fam-line">
        {w.brideFamily} Parivar &amp; {w.groomFamily} Parivar
      </p>
    </div>
  );
}

/* ---------- the film ---------- */

const ALL: Scene[] = [
  {
    id: 'doors',
    intro: true,
    seconds: 9,
    bg: 'bg-dusk',
    cam: 'cam-in',
    fx: 'gold',
    kicker: 'A wedding invitation',
    art: () => (
      <Svg>
        <Rays cy={300} o={0.35} />
        <Clouds y={500} o={0.5} />
        <Palace doors />
        <Walkway />
      </Svg>
    ),
    body: (w) => (
      <div className="caption">
        <p className="quote q1">{w.messages.opening1}</p>
        <p className="quote q2">{w.messages.opening2}</p>
      </div>
    ),
  },
  {
    id: 'ganesh',
    ceremony: 'ganesh',
    intro: true,
    seconds: 12,
    bg: 'bg-sky',
    cam: 'cam-in',
    fx: 'petals',
    hindi: '॥ श्री गणेशाय नमः ॥',
    title: 'The first invitation',
    lines: ['Before anyone else, little Mushak carries our invitation to Shri Ganesh ji, and every celebration begins with his blessings.'],
    art: () => (
      <Svg>
        <Rays cy={330} o={0.6} />
        <Clouds y={470} />
        <Palace>
          <g className="a o-swing swing">
            <path d="M162 292 V420 M238 292 V420" stroke={GOLD} strokeWidth="1.600" />
            <At x={200} y={420} s={0.84}>
              <Ganesha />
            </At>
            <rect x="158" y="418" width="84" height="6" rx="3" fill="url(#goldH)" />
          </g>
          <g className="a o-mid blessing">
            <circle cx="200" cy="370" r="70" fill="url(#halo)" />
          </g>
        </Palace>
        <Walkway />
        <Toran x1={46} x2={354} y={470} n={8} sag={4} c={['#f39a1e', '#c8102e', '#f7c531']} r={3} />
        <At x={200} y={492} s={1.2} cls="a move" style={mv(0, 150, 6.5, 0, 2)}>
          <g className="a bob">
            <Mouse />
          </g>
        </At>
      </Svg>
    ),
  },
  {
    id: 'invite',
    intro: true,
    seconds: 10,
    bg: 'bg-maroon',
    cam: 'cam-still',
    fx: 'gold',
    art: () => (
      <Svg>
        <Mandala cx={200} cy={330} r={230} o={0.22} />
        <Diya x={70} y={640} s={1.5} />
        <Diya x={330} y={640} s={1.5} d={0.4} />
        <Strings xs={[30, 52, 74, 326, 348, 370]} y={-4} len={90} />
      </Svg>
    ),
    body: InviteBody,
  },
  {
    id: 'grandparents',
    intro: true,
    seconds: 8,
    bg: 'bg-velvet',
    cam: 'cam-still',
    fx: 'gold',
    art: () => (
      <Svg>
        <Mandala cx={200} cy={250} r={190} o={0.18} />
        <Toran x1={-10} x2={410} y={18} n={5} sag={16} />
        <Strings xs={[20, 40, 360, 380]} y={30} len={110} />
        <Diya x={60} y={660} s={1.300} />
        <Diya x={340} y={660} s={1.300} d={0.5} />
      </Svg>
    ),
    body: GrandBody,
  },
  {
    id: 'family',
    intro: true,
    seconds: 10,
    bg: 'bg-velvet',
    cam: 'cam-still',
    fx: 'gold',
    art: () => (
      <Svg>
        <Mandala cx={200} cy={250} r={190} o={0.18} />
        <Toran x1={-10} x2={410} y={18} n={5} sag={16} />
        <Strings xs={[20, 40, 360, 380]} y={30} len={110} />
        <Diya x={60} y={660} s={1.300} />
        <Diya x={340} y={660} s={1.300} d={0.5} />
      </Svg>
    ),
    body: FamilyBody,
  },
  {
    id: 'coupleGroup',
    intro: true,
    seconds: 8,
    bg: 'bg-rose',
    cam: 'cam-still',
    fx: 'gold',
    art: () => (
      <Svg>
        <Mandala cx={200} cy={250} r={190} o={0.18} />
        <Toran x1={-10} x2={410} y={18} n={5} sag={16} c={['#fff', '#c8102e', '#f39a1e']} />
        <Strings xs={[20, 40, 360, 380]} y={30} len={110} />
        <Diya x={60} y={660} s={1.300} />
        <Diya x={340} y={660} s={1.300} d={0.5} />
      </Svg>
    ),
    body: GroupBody,
  },
  {
    id: 'couple',
    intro: true,
    seconds: 8,
    bg: 'bg-rose',
    cam: 'cam-still',
    fx: 'petals',
    art: () => (
      <Svg>
        <Mandala cx={200} cy={300} r={210} o={0.2} />
        <Toran x1={-10} x2={410} y={16} n={5} sag={16} c={['#fff', '#c8102e', '#f39a1e']} />
      </Svg>
    ),
    body: CoupleBody,
  },
  {
    id: 'baraat',
    ceremony: 'baraat',
    seconds: 10,
    bg: 'bg-night',
    cam: 'cam-r',
    fx: 'fireworks',
    kicker: 'The royal arrival',
    hindi: 'बारात',
    title: 'Baraat',
    lines: ['Dhol, dancing and a groom on a white horse. The Bhadoriya family arrives to take their bride home.'],
    art: (w) =>
      w.photos.baraat ? (
        <PhotoScene src={w.photos.baraat} alt="Baraat" />
      ) : (
        <Svg>
          <NightHaveli />
          <Strings xs={[30, 60, 340, 370]} y={148} len={70} />
          <g className="a move" style={mv(-210, 0, 7)}>
            <At x={66} y={476} s={1.050} cls="a bob">
              <Dholi />
            </At>
            <At x={124} y={470} s={0.950} cls="a bob alt">
              <Man kurta="#e8793a" safa="#f7c531" arms="up" />
            </At>
            <At x={232} y={474} s={1.150} cls="a bob slow">
              <Horse>
                <Man {...groomDress} arms="down" />
              </Horse>
            </At>
            <At x={336} y={476} s={1} cls="a bob">
              <Woman dress="#d6447a" dupatta="#f7c531" arms="up" veil={false} />
            </At>
            <At x={170} y={486} s={1.050} cls="a bob alt">
              <Woman dress="#2f8a6b" dupatta="#f39a1e" arms="up" veil={false} />
            </At>
          </g>
        </Svg>
      ),
  },
  {
    id: 'mehendi',
    ceremony: 'mehendi',
    seconds: 9,
    bg: 'bg-green',
    cam: 'cam-in',
    fx: 'marigold',
    kicker: 'Colours of love',
    hindi: 'मेहंदी',
    title: 'Mehendi',
    lines: ['Henna on her hands, dholak in the courtyard, and sisters who will not stop singing.'],
    art: (w) =>
      w.photos.mehndi ? (
        <PhotoScene src={w.photos.mehndi} alt="Mehendi" />
      ) : (
        <Svg>
          <Haveli wall="#1f5a41" arch="#2c7a57" floor="#e6d39a" />
          <Toran x1={-10} x2={410} y={150} n={6} sag={12} />
          <Strings xs={[30, 62, 132, 164, 236, 268, 338, 370]} y={156} len={60} c={['#f7c531', '#f39a1e', '#fff']} />
          <At x={200} y={476} s={1.350}>
            <Woman dress="#3f9a5c" dupatta="#f7c531" blouse="#f39a1e" seated arms="hold" bride />
          </At>
          <At x={110} y={480} s={1.100}>
            <Woman dress="#f39a1e" dupatta="#d6447a" seated arms="hold" veil={false} />
          </At>
          <At x={296} y={480} s={1.100} flip cls="a bob slow">
            <Woman dress="#d6447a" dupatta="#f7c531" seated arms="up" veil={false} />
          </At>
          <g transform="translate(306 262)">
            <HennaBadge delay={1} />
          </g>
        </Svg>
      ),
  },
  {
    id: 'sangeet',
    ceremony: 'sangeet',
    seconds: 9,
    bg: 'bg-stage',
    cam: 'cam-l',
    fx: 'confetti',
    kicker: 'A night of music',
    hindi: 'संगीत',
    title: 'Sangeet',
    lines: ['One stage, two families, and every cousin who has been rehearsing in secret.'],
    art: () => (
      <Svg>
        <rect x="-40" y="110" width="480" height="370" fill="#2b0f4a" />
        <path d="M-40 110 h480 v40 Q200 190 -40 150Z" fill="#7a1650" />
        <path d="M-40 150 Q200 190 440 150" fill="none" stroke={GOLD} strokeWidth="2.500" />
        <Lights x1={-10} x2={410} y={196} n={24} sag={8} />
        {[70, 200, 330].map((x, i) => (
          <g key={x} className="a o-top sweep" style={d(-i * 1.300)}>
            <path d={`M${x} 110 L${x - 70} 480 H${x + 70}Z`} fill={['#ff7ad1', '#ffe08a', '#7ad7ff'][i]} opacity=".22" />
          </g>
        ))}
        <rect x="-40" y="470" width="480" height="240" fill="#4a1140" />
        <path d="M-40 470 h480" stroke="url(#gold)" strokeWidth="4" />
        <At x={78} y={470} s={1} cls="a bob">
          <Woman dress="#f39a1e" dupatta="#fff3cf" arms="up" veil={false} />
        </At>
        <At x={134} y={482} s={1.050} cls="a bob alt">
          <Man kurta="#2f8a9a" arms="up" />
        </At>
        <At x={176} y={476} s={1.200} cls="a bob slow">
          <Woman dress="#d6447a" dupatta="#f7c531" arms="up" bride veil={false} />
        </At>
        <At x={232} y={476} s={1.200} cls="a bob slow alt">
          <Man kurta="#1d2f6f" stole="#e6b84f" arms="up" />
        </At>
        <At x={280} y={482} s={1.050} cls="a bob">
          <Woman dress="#7a4bd1" dupatta="#ff7ad1" arms="up" veil={false} />
        </At>
        <At x={330} y={470} s={1} cls="a bob alt">
          <Man kurta="#e8793a" arms="up" />
        </At>
      </Svg>
    ),
  },
  {
    id: 'haldi',
    ceremony: 'haldi',
    seconds: 9,
    bg: 'bg-haldi',
    cam: 'cam-in',
    fx: 'marigold',
    kicker: 'A golden glow',
    hindi: 'हल्दी',
    title: 'Haldi',
    lines: ['Turmeric, marigolds and laughter. The first glow of the wedding, given by the hands that love them most.'],
    art: (w) => w.photos.haldi ? (
      <PhotoScene src={w.photos.haldi} alt="Haldi" />
    ) : (
      <Svg>
        <Rays cy={140} o={0.55} />
        <Haveli wall="#f4b92c" arch="#fbe08a" trim="#c8102e" floor="#fff0c2" />
        <Toran x1={-10} x2={410} y={150} n={6} sag={14} c={['#f39a1e', '#fff', '#f7c531']} />
        <Strings xs={[24, 50, 76, 324, 350, 376]} y={154} len={90} />
        <Marigold x={100} y={230} r={14} />
        <Marigold x={300} y={230} r={14} />
        <At x={160} y={478} s={1.300}>
          <Woman dress="#f7c531" dupatta="#fff3cf" blouse="#f39a1e" seated arms="namaste" bride />
        </At>
        <At x={250} y={470} s={1.250}>
          <Man kurta="#fff3cf" stole="#f39a1e" arms="namaste" />
        </At>
        <rect x="222" y="452" width="56" height="28" rx="4" fill="#c8102e" />
        <path d="M222 458 h56" stroke={GOLD} strokeWidth="2" />
        <At x={82} y={480} s={1.150} cls="a bob slow">
          <Woman dress="#e8793a" dupatta="#f7c531" arms="hold" veil={false} />
        </At>
        <At x={326} y={480} s={1.150} flip cls="a bob slow alt">
          <Woman dress="#2f8a6b" dupatta="#f39a1e" arms="hold" veil={false} />
        </At>
        <g transform="translate(200 486)">
          <path d="M-16 0 Q0 14 16 0Z" fill="#b9652a" />
          <ellipse rx="16" ry="4" fill="#f7c531" />
        </g>
      </Svg>
    ),
  },
  {
    id: 'preparations',
    ceremony: 'preparations',
    seconds: 9,
    bg: 'bg-velvet',
    cam: 'cam-out',
    fx: 'gold',
    kicker: 'The morning of',
    title: 'The big day',
    lines: ['A lehenga waiting on its hanger, bangles in a row, a sherwani pressed twice. Everything is ready.'],
    art: () => {
      const cell = (x: number, y: number, delay: number, inner: ReactNode) => (
        <g transform={`translate(${x} ${y})`}>
          <g className="a o-mid pop" style={d(delay)}>
            <circle r="66" fill="#fbf0d6" stroke="url(#gold)" strokeWidth="4" />
            <circle r="59" fill="none" stroke={GOLD} strokeWidth="1" strokeDasharray="2 5" />
            {inner}
          </g>
        </g>
      );
      return (
        <Svg>
          <Mandala cx={200} cy={260} r={220} o={0.15} />
          {cell(
            116,
            150,
            0.4,
            <g>
              <path d="M-14 -40 Q0 -52 14 -40" fill="none" stroke="#8a6a2a" strokeWidth="2" />
              <path d="M-12 -40 H12 L9 -22 H-9Z" fill="#b3122b" />
              <path d="M-9 -22 Q-34 16 -38 38 H38 Q34 16 9 -22Z" fill="#b3122b" />
              <path d="M-38 38 H38 L36 30 H-36Z" fill={GOLD} />
              <path d="M-28 14 Q0 22 28 14 M-20 -2 Q0 6 20 -2" fill="none" stroke={GOLD} strokeWidth="1.200" />
            </g>,
          )}
          {cell(
            284,
            150,
            1.300,
            <g fill="none">
              <path d="M-34 -30 Q0 30 34 -30" stroke="url(#gold)" strokeWidth="5" />
              <path d="M-26 -22 Q0 20 26 -22" stroke={GOLD} strokeWidth="1.500" strokeDasharray="1 4" />
              {[-22, -11, 0, 11, 22].map((x) => (
                <circle key={x} cx={x} cy={-2 + (1 - (x * x) / 484) * 8 - 6 + Math.abs(x) * -0.6 + 13} r="4" fill="#c8102e" stroke={GOLD} />
              ))}
              <path d="M0 16 l7 12 l-7 10 l-7 -10Z" fill="#2f8a6b" stroke={GOLD} strokeWidth="1.500" />
            </g>,
          )}
          {cell(
            116,
            330,
            2.200,
            <g fill="none" strokeWidth="5">
              {[-24, -12, 0, 12, 24].map((x, i) => (
                <ellipse key={x} cx={x} cy="0" rx="9" ry="30" stroke={['#c8102e', GOLD, '#2f8a6b', GOLD, '#c8102e'][i]} />
              ))}
            </g>,
          )}
          {cell(
            284,
            330,
            3.100,
            <g>
              <path d="M-30 -8 Q-32 -38 0 -40 Q32 -38 30 -8 Q0 -22 -30 -8Z" fill="#b3122b" />
              <path d="M-26 -18 Q0 -32 26 -18" fill="none" stroke={GOLD} strokeWidth="1.500" />
              <path d="M2 -36 Q10 -58 22 -50 Q14 -44 12 -34Z" fill="url(#gold)" />
              <path d="M-36 30 Q-30 12 -8 16 Q-2 22 -4 30Z M4 30 Q10 12 32 16 Q40 22 36 30Z" fill="#e6b84f" />
              <path d="M-36 30 h32 M4 30 h32" stroke="#8a2c1a" strokeWidth="2.500" />
            </g>,
          )}
        </Svg>
      );
    },
  },
  {
    id: 'brideEntry',
    ceremony: 'brideEntry',
    seconds: 10,
    bg: 'bg-mandap',
    cam: 'cam-in',
    fx: 'petals',
    kicker: 'Under a canopy of flowers',
    hindi: 'दुल्हन का आगमन',
    title: "The bride's entry",
    lines: ['She walks in with her dearest beside her. Every eye turns, and the groom forgets to breathe.'],
    art: (w) => w.photos.brideEntry ? (
      <PhotoScene src={w.photos.brideEntry} alt="The bride's entry" whole />
    ) : (
      <Svg>
        <NightHaveli />
        <g transform="translate(200 160) scale(.5) translate(-200 0)" opacity=".9">
          <Mandap fire={false} />
        </g>
        <At x={200} y={482} cls="a move" style={mv(0, -60, 9, 0, 0.62)}>
          {[-62, 62].map((x) => (
            <g key={x}>
              <At x={x} y={-2} s={1.150} flip={x > 0}>
                <Man kurta={x < 0 ? '#f6e7c6' : '#e9d3a0'} safa="#f39a1e" arms="up" />
              </At>
            </g>
          ))}
          <path d="M-86 -128 H86 L74 -146 H-74Z" fill="#fff6e6" />
          <Toran x1={-86} x2={86} y={-128} n={6} sag={5} c={['#c8102e', '#fff', '#f39a1e']} r={3.400} />
          <Toran x1={-74} x2={74} y={-146} n={8} sag={0} c={['#f39a1e', '#fff']} r={3} />
          <Strings xs={[-70, -50, 50, 70]} y={-124} len={26} c={['#fff', '#c8102e']} />
          <At s={1.450} cls="a bob slow">
            <Woman {...brideDress} arms="namaste" />
          </At>
        </At>
      </Svg>
    ),
  },
  {
    id: 'groomEntry',
    ceremony: 'groomEntry',
    seconds: 8,
    bg: 'bg-mandap',
    cam: 'cam-l',
    fx: 'gold',
    kicker: 'He waits at the mandap',
    hindi: 'दूल्हे का आगमन',
    title: "The groom's entry",
    lines: ['In a sherwani and safa, with his family beside him, Sudhanshu takes his place.'],
    art: (w) => w.photos.groomEntry ? (
      <PhotoScene src={w.photos.groomEntry} alt="The groom's entry" />
    ) : (
      <Svg>
        <NightHaveli />
        <Mandap />
        <g className="a move" style={mv(-200, 0, 6)}>
          <At x={150} y={478} s={1.400} cls="a bob slow">
            <Man {...groomDress} arms="namaste" />
          </At>
          <At x={96} y={482} s={1.150} cls="a bob slow alt">
            <Man kurta="#e9d3a0" safa="#f39a1e" />
          </At>
          <At x={52} y={482} s={1.100} cls="a bob slow">
            <Woman dress="#7a1650" dupatta="#e6b84f" veil={false} />
          </At>
        </g>
      </Svg>
    ),
  },
  {
    id: 'varmala',
    ceremony: 'varmala',
    seconds: 9,
    bg: 'bg-mandap',
    cam: 'cam-in',
    fx: 'petals',
    kicker: 'Two garlands, one promise',
    hindi: 'वरमाला',
    title: 'Varmala',
    lines: ['A garland for him, a garland for her, and a cheer loud enough to shake the flowers loose.'],
    art: (w) => w.photos.varmala ? (
      <PhotoScene src={w.photos.varmala} alt="Varmala" />
    ) : (
      <Svg>
        <NightHaveli />
        <Mandap fire={false} />
        <At x={64} y={484} s={1.050} cls="a bob">
          <Woman dress="#2f8a6b" dupatta="#f7c531" arms="up" veil={false} />
        </At>
        <At x={338} y={484} s={1.050} cls="a bob alt">
          <Man kurta="#e8793a" safa="#f7c531" arms="up" />
        </At>
        <At x={168} y={478} s={1.500}>
          <Woman {...brideDress} arms="hold" />
          <g className="a fade" style={d(3.500)}>
            <Varmala />
          </g>
        </At>
        <At x={236} y={478} s={1.500} flip>
          <Man {...groomDress} arms="hold" />
          <g className="a fade" style={d(5)}>
            <Varmala c={['#f39a1e', '#fff']} />
          </g>
        </At>
        <g className="a o-mid blessing" style={d(4.500)}>
          <circle cx="200" cy="360" r="90" fill="url(#halo)" />
        </g>
      </Svg>
    ),
  },
  {
    id: 'phere',
    ceremony: 'phere',
    seconds: 17,
    bg: 'bg-mandap',
    cam: 'cam-out',
    fx: 'gold',
    kicker: 'Seven steps, seven promises',
    hindi: 'सात फेरे',
    title: 'Saat Phere',
    vows: [
      'Nourishment and care',
      'Strength and support',
      'Prosperity and shared dreams',
      'Happiness and love',
      'Family and togetherness',
      'Health and companionship',
      'Lifelong friendship and loyalty',
    ],
    art: (w) => w.photos.phere ? (
      <PhotoScene src={w.photos.phere} alt="Saat Phere" />
    ) : (
      <Svg>
        <NightHaveli />
        <Mandap fire={false} />
        <g className="a orbit back">
          <At x={186} y={462} s={1.150}>
            <Man {...groomDress} />
          </At>
          <At x={222} y={462} s={1.150}>
            <Woman {...brideDress} />
          </At>
          <path d="M194 380 Q204 388 214 380" fill="none" stroke="#f7c531" strokeWidth="3" />
        </g>
        <Havan x={200} y={480} s={1.150} />
        <g className="a orbit front">
          <At x={186} y={488} s={1.300}>
            <Man {...groomDress} />
          </At>
          <At x={226} y={488} s={1.300}>
            <Woman {...brideDress} />
          </At>
          <path d="M195 396 Q206 406 217 396" fill="none" stroke="#f7c531" strokeWidth="3" />
        </g>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <g key={i} className="a fade" style={d(1.200 + i * 2.100)}>
            <Diya x={104 + i * 32} y={300} s={0.900} d={i * 0.2} />
          </g>
        ))}
      </Svg>
    ),
  },
  {
    id: 'sindoor',
    ceremony: 'sindoor',
    seconds: 9,
    bg: 'bg-amber',
    cam: 'cam-in',
    fx: 'gold',
    kicker: 'A sacred bond',
    hindi: 'सिंदूर और मंगलसूत्र',
    title: 'Sindoor & Mangalsutra',
    lines: ['A pinch of sindoor, a thread of black and gold. In one quiet moment, two lives become one.'],
    art: (w) => w.photos.sindoor ? (
      <PhotoScene src={w.photos.sindoor} alt="Sindoor and Mangalsutra" />
    ) : (
      <Svg>
        <Rays cy={260} o={0.5} />
        <Mandala cx={200} cy={250} r={200} o={0.3} />
        <Strings xs={[30, 56, 82, 318, 344, 370]} y={-6} len={120} />
        <At x={150} y={560} s={2.700}>
          <Woman {...brideDress} arms="namaste" />
          <g className="a fade" style={d(5)}>
            <path d="M-6 -86 Q0 -74 6 -86" fill="none" stroke="#1a1a1a" strokeWidth="1.200" strokeDasharray=".8 1.200" />
            <circle cy="-78" r="1.800" fill={GOLD} />
          </g>
          <g className="a fade" style={d(3)}>
            <path d="M0 -108.500 V-103" stroke="#e01b2f" strokeWidth="1.800" strokeLinecap="round" />
          </g>
        </At>
        <At x={268} y={566} s={2.700} flip>
          <Man {...groomDress} arms="bless" />
        </At>
        <g className="a o-mid blessing" style={d(3)}>
          <circle cx="150" cy="270" r="60" fill="url(#halo)" />
        </g>
      </Svg>
    ),
  },
  {
    id: 'celebration',
    ceremony: 'celebration',
    seconds: 9,
    bg: 'bg-night',
    cam: 'cam-out',
    fx: 'confetti',
    kicker: 'Blessings and photographs',
    hindi: 'आशीर्वाद',
    title: 'The celebration',
    lines: ['Elders bless, cousins crowd the frame, and the photographer asks for just one more.'],
    art: (w) => w.photos.blessing ? (
      <PhotoScene src={w.photos.blessing} alt="Blessings of our elders" />
    ) : (
      <Svg>
        <NightHaveli />
        <rect x="96" y="210" width="208" height="270" rx="104" fill="#7a1650" opacity=".85" />
        <rect x="96" y="210" width="208" height="270" rx="104" fill="none" stroke="url(#gold)" strokeWidth="4" />
        <Toran x1={104} x2={296} y={236} n={4} sag={12} c={['#fff', '#f39a1e', '#c8102e']} />
        {[60, 340, 120, 280].map((x, i) => (
          <circle key={x} cx={x} cy={260 + (i % 2) * 60} r="26" fill="#fff" className="flash" style={d(1.500 + i * 1.700)} />
        ))}
        <At x={66} y={482} s={1.150}>
          <Man kurta="#e9d3a0" safa="#f39a1e" arms="bless" />
        </At>
        <At x={112} y={484} s={1.100}>
          <Woman dress="#7a1650" dupatta="#e6b84f" arms="bless" veil={false} />
        </At>
        <At x={176} y={478} s={1.450}>
          <Woman {...brideDress} arms="namaste" />
          <Varmala />
        </At>
        <At x={232} y={478} s={1.450}>
          <Man {...groomDress} arms="namaste" />
          <Varmala c={['#f39a1e', '#fff']} />
        </At>
        <At x={292} y={484} s={1.100} flip>
          <Woman dress="#2f6b8a" dupatta="#f7c531" arms="bless" />
        </At>
        <At x={338} y={482} s={1.150} flip>
          <Man kurta="#f6e7c6" safa="#c8102e" arms="bless" />
        </At>
      </Svg>
    ),
  },
  {
    id: 'bidai',
    ceremony: 'bidai',
    seconds: 16,
    bg: 'bg-dawn',
    cam: 'cam-in',
    fx: 'rice',
    kicker: 'A tender farewell',
    hindi: 'विदाई',
    title: 'Bidai',
    art: (w) => w.photos.bidai ? (
      <PhotoScene src={w.photos.bidai} alt="Bidai" whole />
    ) : (
      <Svg>
        <Haveli wall="#4a2540" arch="#f0b98a" trim="#e6b84f" floor="#5a3048" />
        <rect x="-40" y="150" width="480" height="330" fill="#4a2540" opacity=".3" />
        <Strings xs={[30, 60, 340, 370]} y={148} len={80} />
        {[
          { x: 92, y: 250, r: -7, t: 1.500 },
          { x: 300, y: 262, r: 6, t: 4.500 },
        ].map((p, i) => (
          <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${p.r})`}>
            <g className="a o-mid memory" style={d(p.t)}>
              <rect x="-44" y="-50" width="88" height="104" fill="#fffaf0" />
              <rect x="-38" y="-44" width="76" height="76" fill="#e9d3b0" />
              {i === 0 ? (
                <>
                  <At x={-8} y={30} s={0.640}>
                    <Woman dress="#8a6a4a" dupatta="#b89a72" skin="#d9b38c" arms="hold" />
                  </At>
                  <At x={16} y={30} s={0.360}>
                    <Woman dress="#b0764f" dupatta="#b0764f" skin="#d9b38c" arms="up" veil={false} />
                  </At>
                </>
              ) : (
                <>
                  <At x={-10} y={30} s={0.640}>
                    <Man kurta="#f3e6cf" skin="#d9b38c" arms="bless" />
                  </At>
                  <At x={14} y={30} s={0.400}>
                    <Woman dress="#b0764f" dupatta="#b0764f" skin="#d9b38c" arms="up" veil={false} />
                  </At>
                </>
              )}
            </g>
          </g>
        ))}
        <g className="a move late" style={mv(0, 0, 5, 11)}>
          <g className="a drive" style={d(11)}>
            <At x={318} y={486} s={0.900}>
              <Car />
            </At>
          </g>
        </g>
        <At x={58} y={482} s={1.050}>
          <Woman dress="#2f6b8a" dupatta="#f7c531" arms="wave" veil={false} />
        </At>
        <At x={100} y={486} s={1.050}>
          <Man kurta="#e9d3a0" arms="wave" />
        </At>
        <At x={160} y={480} s={1.350}>
          <Woman dress="#7a1650" dupatta="#e6b84f" arms="hold" />
        </At>
        <At x={190} y={482} s={1.400} flip>
          <Woman {...brideDress} arms="hold" />
        </At>
        <At x={238} y={482} s={1.350} flip>
          <Man kurta="#f6e7c6" safa="#f39a1e" arms="bless" />
        </At>
      </Svg>
    ),
    body: (w) => (
      <div className="caption">
        <p className="kicker">A tender farewell</p>
        <h2 className="title">
          <span className="hindi">विदाई</span> Bidai
        </h2>
        <p className="hindi bidai-hi">{w.messages.bidaiHindi}</p>
        <p className="line bidai-en">{w.messages.bidaiEnglish}</p>
      </div>
    ),
  },
  {
    id: 'forever',
    seconds: 11,
    bg: 'bg-sunrise',
    cam: 'cam-in',
    fx: 'petals',
    art: () => (
      <Svg>
        <circle cx="200" cy="300" r="120" fill="url(#halo)" className="a pulse" />
        <Rays cy={300} o={0.6} />
        <Clouds y={470} o={0.9} />
        <g transform="translate(200 300) scale(.5) translate(-200 -300)" opacity=".85">
          <Palace />
        </g>
        <Walkway />
        <At x={200} y={486} cls="a move" style={mv(0, 150, 10, 0, 1.900)}>
          <At x={-17} s={1.100} cls="a bob slow">
            <Woman {...brideDress} />
          </At>
          <At x={17} s={1.100} cls="a bob slow alt">
            <Man {...groomDress} />
          </At>
        </At>
      </Svg>
    ),
    body: FinaleBody,
  },
];

/** Order of the opening photo scenes. Change this list to reorder them. */
const INTRO_ORDER = ['doors', 'ganesh', 'invite', 'grandparents', 'couple', 'family', 'coupleGroup'];

export function buildScenes(w: Wedding): Scene[] {
  const list = ALL.filter((s) => (!s.ceremony || w.ceremonies[s.ceremony]?.enabled) && (s.id !== 'grandparents' || Boolean(w.photos.grandparents)) && (s.id !== 'coupleGroup' || Boolean(w.photos.coupleGroup)));
  const rank = (s: Scene) => (INTRO_ORDER.includes(s.id) ? INTRO_ORDER.indexOf(s.id) : INTRO_ORDER.length);
  return list.map((s, i) => ({ s, i })).sort((a, b) => rank(a.s) - rank(b.s) || a.i - b.i).map((x) => x.s);
}
