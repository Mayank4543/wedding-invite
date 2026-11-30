'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { wedding as w } from '../wedding.config';
import Details from './Details';
import Film from './Film';
import Particles from './Particles';
import { Defs, Diya } from './art';

type Phase = 'gate' | 'film' | 'details';

export default function Invitation() {
  const [phase, setPhase] = useState<Phase>('gate');
  const [muted, setMuted] = useState(false);
  const [hasAudio, setHasAudio] = useState(Boolean(w.music));
  const [run, setRun] = useState(0);
  const audio = useRef<HTMLAudioElement>(null);
  const fade = useRef(0);

  const playMusic = useCallback(() => {
    const a = audio.current;
    if (!a || !w.music) return;
    window.clearInterval(fade.current);
    a.volume = 0;
    a.play()
      .then(() => {
        fade.current = window.setInterval(() => {
          a.volume = Math.min(a.volume + 0.05, 0.85);
          if (a.volume >= 0.85) window.clearInterval(fade.current);
        }, 120);
      })
      .catch(() => {
        /* blocked or missing: the film still plays, silently */
      });
  }, []);

  useEffect(() => () => window.clearInterval(fade.current), []);

  /* The film is a fixed full-screen stage; the details page scrolls normally. */
  useEffect(() => {
    document.documentElement.classList.toggle('locked', phase !== 'details');
    if (phase === 'details') window.scrollTo(0, 0);
    return () => document.documentElement.classList.remove('locked');
  }, [phase]);

  const start = () => {
    playMusic();
    setRun((r) => r + 1);
    setPhase('film');
  };

  const toggleSound = useCallback(() => {
    setMuted((m) => {
      const a = audio.current;
      if (a) {
        a.muted = !m;
        if (m && a.paused) a.play().catch(() => {});
      }
      return !m;
    });
  }, []);

  const onPausedChange = useCallback((paused: boolean) => {
    const a = audio.current;
    if (!a) return;
    if (paused) a.pause();
    else a.play().catch(() => {});
  }, []);

  const toDetails = useCallback(() => setPhase('details'), []);

  return (
    <>
      {w.music && <audio ref={audio} src={w.music} loop preload="none" onError={() => setHasAudio(false)} />}

      {phase === 'gate' && (
        <main className="stage">
          <div className="frame gate">
            <Defs />
            <Particles fx="gold" paused={false} />
            <svg className="gate-diya" viewBox="-60 -70 120 90" aria-hidden="true">
              <Diya x={0} y={0} s={2.6} />
            </svg>
            <p className="hindi gate-om">॥ श्री गणेशाय नमः ॥</p>
            <p className="gate-fam">
              The {w.brideFamily} &amp; {w.groomFamily} families invite you
            </p>
            <h1 className="names gate-names">
              <span>{w.bride}</span>
              <i>weds</i>
              <span>{w.groom}</span>
            </h1>
            <p className="gate-date">{w.dateText || 'Wedding invitation'}</p>
            <button type="button" className="btn-gold" onClick={start}>
              Start Invitation
            </button>
            <p className="gate-hint">Best with sound on · plays like a short film</p>
            <button type="button" className="link" onClick={toDetails}>
              Skip to invitation details
            </button>
          </div>
        </main>
      )}

      {phase === 'film' && (
        <main className="stage">
          <div className="frame">
            <Film key={run} w={w} muted={muted} hasAudio={hasAudio} onToggleSound={toggleSound} onPausedChange={onPausedChange} onDone={toDetails} />
          </div>
        </main>
      )}

      {phase === 'details' && <Details w={w} muted={muted} hasAudio={hasAudio} onToggleSound={toggleSound} onReplay={start} />}
    </>
  );
}
