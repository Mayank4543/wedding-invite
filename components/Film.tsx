'use client';

import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import type { Wedding } from '../wedding.config';
import Particles from './Particles';
import { Defs } from './art';
import { buildScenes, type Scene } from './scenes';

const Icon = ({ d }: { d: string }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={d} />
  </svg>
);

function Caption({ s, w }: { s: Scene; w: Wedding }) {
  if (s.body) return <>{s.body(w)}</>;
  const c = s.ceremony ? w.ceremonies[s.ceremony] : undefined;
  const chip = c ? [c.dateText, c.timeText, c.venue].filter(Boolean).join(' · ') : '';
  return (
    <div className="caption">
      {s.kicker && <p className="kicker">{s.kicker}</p>}
      {s.hindi && <p className="hindi cap-hi">{s.hindi}</p>}
      {s.title && <h2 className="title">{s.title}</h2>}
      {s.lines?.map((l) => (
        <p key={l} className="line">
          {l}
        </p>
      ))}
      {s.vows && (
        <div className="vows">
          {s.vows.map((v, k) => (
            <p key={v} style={{ animationDelay: `${1.2 + k * 2.1}s` }}>
              <b>{k + 1}</b>
              {v}
            </p>
          ))}
        </div>
      )}
      {chip && <p className="chip">{chip}</p>}
    </div>
  );
}

function SceneView({ s, w, leaving }: { s: Scene; w: Wedding; leaving?: boolean }) {
  return (
    <section
      className={`scene sc-${s.id} ${s.bg} ${leaving ? 'leaving' : ''}`}
      style={{ '--secs': `${s.seconds}s` } as CSSProperties}
      aria-hidden={leaving || undefined}
    >
      <div className={`cam ${s.cam}`}>{s.art(w)}</div>
      <div className="scrim" />
      <Caption s={s} w={w} />
    </section>
  );
}

type Props = {
  w: Wedding;
  muted: boolean;
  hasAudio: boolean;
  onToggleSound: () => void;
  onPausedChange: (paused: boolean) => void;
  onDone: () => void;
};

export default function Film({ w, muted, hasAudio, onToggleSound, onPausedChange, onDone }: Props) {
  const scenes = useMemo(() => buildScenes(w), [w]);
  const [i, setI] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const elapsed = useRef(0);
  const fill = useRef<HTMLElement | null>(null);
  const state = useRef({ i, paused, n: scenes.length });
  state.current = { i, paused, n: scenes.length };

  const go = useCallback(
    (n: number) => {
      const cur = state.current.i;
      if (n < 0) n = 0;
      if (n >= state.current.n) {
        onDone();
        return;
      }
      if (n === cur) return;
      if (state.current.paused) {
        setPaused(false);
        onPausedChange(false);
      }
      elapsed.current = 0;
      setPrev(cur);
      setI(n);
    },
    [onDone, onPausedChange],
  );

  useEffect(() => {
    if (prev === null) return;
    const t = window.setTimeout(() => setPrev(null), 1300);
    return () => window.clearTimeout(t);
  }, [prev, i]);

  /* The clock: advances on its own and never waits on an animation, image or sound. */
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(now - last, 250);
      last = now;
      const st = state.current;
      if (st.paused) return;
      elapsed.current += dt;
      const total = scenes[st.i].seconds * 1000;
      if (fill.current) fill.current.style.transform = `scaleX(${Math.min(elapsed.current / total, 1)})`;
      if (elapsed.current >= total) go(st.i + 1);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [scenes, go]);

  const togglePause = useCallback(() => {
    setPaused((p) => {
      onPausedChange(!p);
      return !p;
    });
  }, [onPausedChange]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === ' ') {
        e.preventDefault();
        togglePause();
      } else if (e.key === 'ArrowRight') go(state.current.i + 1);
      else if (e.key === 'ArrowLeft') go(state.current.i - 1);
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, [go, togglePause]);

  const scene = scenes[i];
  const firstStory = scenes.findIndex((s) => !s.intro);

  return (
    <div className={`film ${paused ? 'paused' : ''}`}>
      <Defs />
      {prev !== null && prev !== i && <SceneView key={`p-${scenes[prev].id}`} s={scenes[prev]} w={w} leaving />}
      <SceneView key={scene.id} s={scene} w={w} />
      <Particles fx={scene.fx} paused={paused} />

      <header className="hud">
        <div className="segs" role="progressbar" aria-label="Story progress" aria-valuemin={1} aria-valuemax={scenes.length} aria-valuenow={i + 1}>
          {scenes.map((s, k) => (
            <button key={s.id} type="button" className={`seg ${k < i ? 'done' : ''}`} aria-label={`Go to scene ${k + 1}`} onClick={() => go(k)}>
              <i ref={k === i ? (el) => void (fill.current = el) : undefined} style={k === i ? { transform: 'scaleX(0)' } : undefined} />
            </button>
          ))}
        </div>
        <div className="hud-row">
          <div className="hud-group">
            <button type="button" className="hud-btn" onClick={togglePause} aria-label={paused ? 'Resume' : 'Pause'}>
              <Icon d={paused ? 'M7 4l13 8-13 8z' : 'M8 5v14M16 5v14'} />
            </button>
            {hasAudio && (
              <button type="button" className="hud-btn" onClick={onToggleSound} aria-label={muted ? 'Sound on' : 'Sound off'}>
                <Icon d={muted ? 'M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6' : 'M4 9v6h4l5 4V5L8 9zM16.500 8.500a5 5 0 010 7M19 6a8.500 8.500 0 010 12'} />
              </button>
            )}
            <button type="button" className="hud-btn" onClick={() => go(i - 1)} aria-label="Previous scene" disabled={i === 0}>
              <Icon d="M15 5l-7 7 7 7" />
            </button>
            <button type="button" className="hud-btn" onClick={() => go(i + 1)} aria-label="Next scene">
              <Icon d="M9 5l7 7-7 7" />
            </button>
          </div>
          <div className="hud-group">
            {scene.intro && firstStory > i && (
              <button type="button" className="hud-pill" onClick={() => go(firstStory)}>
                Skip intro
              </button>
            )}
            <button type="button" className="hud-pill solid" onClick={onDone}>
              Details
            </button>
          </div>
        </div>
      </header>

      {paused && (
        <button type="button" className="paused-veil" onClick={togglePause}>
          <span>Paused · tap to resume</span>
        </button>
      )}
    </div>
  );
}
