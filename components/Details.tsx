'use client';

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import type { Ceremony, CeremonyKey, Wedding } from '../wedding.config';
import { ArchPhoto, Defs, Diya, Toran } from './art';

const SCHEDULE_DEFAULT: CeremonyKey[] = ['ganesh', 'haldi', 'mehendi', 'sangeet', 'baraat', 'varmala', 'phere', 'celebration', 'bidai'];
const TBA = 'To be announced';

const pad = (n: number) => String(n).padStart(2, '0');
const stamp = (d: Date) => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
const valid = (iso: string) => Boolean(iso) && !Number.isNaN(new Date(iso).getTime());

function gcal(title: string, iso: string, where: string, hours = 3) {
  const s = new Date(iso);
  const e = new Date(s.getTime() + hours * 3600_000);
  const q = new URLSearchParams({ action: 'TEMPLATE', text: title, dates: `${stamp(s)}/${stamp(e)}`, location: where });
  return `https://calendar.google.com/calendar/render?${q.toString()}`;
}

const maps = (q: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;

function Reveal({ children, className = '' }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      el.classList.add('in');
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          el.classList.add('in');
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <section ref={ref} className={`block reveal ${className}`}>
      {children}
    </section>
  );
}

const Divider = () => (
  <svg className="divider" viewBox="0 0 240 24" aria-hidden="true">
    <path d="M0 12 H96 M144 12 H240" stroke="currentColor" strokeWidth="1" />
    <path d="M120 2 l10 10 l-10 10 l-10 -10Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
    <circle cx="120" cy="12" r="3" fill="currentColor" />
    <circle cx="100" cy="12" r="2" fill="currentColor" />
    <circle cx="140" cy="12" r="2" fill="currentColor" />
  </svg>
);

function Countdown({ iso }: { iso: string }) {
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const target = new Date(iso).getTime();
    const tick = () => setLeft(target - Date.now());
    tick();
    const t = window.setInterval(tick, 1000);
    return () => window.clearInterval(t);
  }, [iso]);
  if (left === null) return <div className="countdown" aria-hidden="true" />;
  if (left <= 0) return <p className="count-done">The celebrations have begun</p>;
  const s = Math.floor(left / 1000);
  const cells: [number, string][] = [
    [Math.floor(s / 86400), 'Days'],
    [Math.floor((s % 86400) / 3600), 'Hours'],
    [Math.floor((s % 3600) / 60), 'Minutes'],
    [s % 60, 'Seconds'],
  ];
  return (
    <div className="countdown" role="timer">
      {cells.map(([v, l]) => (
        <div key={l}>
          <b>{pad(v)}</b>
          <span>{l}</span>
        </div>
      ))}
    </div>
  );
}

type Props = { w: Wedding; muted: boolean; hasAudio: boolean; onToggleSound: () => void; onReplay: () => void };

export default function Details({ w, muted, hasAudio, onToggleSound, onReplay }: Props) {
  const [form, setForm] = useState({ name: '', guests: '2', phone: '', attending: 'yes', note: '' });
  const [sent, setSent] = useState(false);

  const title = `${w.bride} weds ${w.groom}`;
  const where = [w.venueName, w.venueAddress, w.city].filter(Boolean).join(', ');
  const mapQ = w.mapsQuery || where;
  const pageUrl = () => w.siteUrl || window.location.origin + window.location.pathname;

  const enabled = (Object.entries(w.ceremonies) as [CeremonyKey, Ceremony][]).filter(([, c]) => c.enabled);
  const dated = enabled.filter(([, c]) => c.dateText || c.timeText);
  /* Once any ceremony has a date, the schedule lists only the dated ones, earliest first. */
  const rows = dated.length
    ? dated.map((r, i) => ({ r, i })).sort((a, b) => (a.r[1].iso || '9').localeCompare(b.r[1].iso || '9') || a.i - b.i).map((x) => x.r)
    : enabled.filter(([k]) => SCHEDULE_DEFAULT.includes(k));

  const share = () => {
    const s = w.share;
    const place = [w.venueName, w.city].filter(Boolean).join(', ');
    const when = [w.dateText && `*${w.dateText}*`, place].filter(Boolean).join('\n');
    const text = [
      `🪔 *${s.greeting}* 🪔`,
      s.intro,
      when,
      s.festivitiesStart && `The festivities commence on *${s.festivitiesStart}* and continue through the wedding day.`,
      `${s.linkLine}\n${pageUrl()}`,
      s.closing,
      s.signoff && `🌷${s.signoff}🌷`,
    ]
      .filter(Boolean)
      .join('\n\n');
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  };

  const rsvp = (e: FormEvent) => {
    e.preventDefault();
    const lines = [
      `RSVP for ${title}`,
      `Name: ${form.name}`,
      `Attending: ${form.attending === 'yes' ? 'Yes, with joy' : 'Sorry, cannot attend'}`,
      form.attending === 'yes' ? `Number of guests: ${form.guests}` : '',
      form.phone ? `Contact: ${form.phone}` : '',
      form.note ? `Message: ${form.note}` : '',
    ].filter(Boolean);
    const num = w.whatsapp.replace(/\D/g, '');
    window.open(`https://wa.me/${num}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
    setSent(true);
  };

  const downloadIcs = () => {
    const s = new Date(w.dateIso);
    const e = new Date(s.getTime() + 4 * 3600_000);
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Wedding Invitation//EN', 'BEGIN:VEVENT', `UID:${stamp(s)}-wedding`, `DTSTART:${stamp(s)}`, `DTEND:${stamp(e)}`, `SUMMARY:${title}`, `LOCATION:${where.replace(/,/g, '\\,')}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `${w.bride}-${w.groom}-wedding.ics`;
    a.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const family = (name: string, parents: string, grand: string) => (
    <div className="fam-card">
      <h3>{name} Parivar</h3>
      {grand && <p className="fam-grand">Grandparents · {grand}</p>}
      {parents && <p>{parents}</p>}
    </div>
  );

  return (
    <main className="details">
      <Defs />
      <div className="float-bar">
        <button type="button" className="hud-pill solid" onClick={onReplay}>
          Replay film
        </button>
        {hasAudio && (
          <button type="button" className="hud-pill" onClick={onToggleSound}>
            {muted ? 'Sound on' : 'Sound off'}
          </button>
        )}
      </div>

      <section className="block hero">
        <svg className="hero-toran" viewBox="0 0 400 60" preserveAspectRatio="xMidYMin slice" aria-hidden="true">
          <Toran x1={-10} x2={410} y={4} n={5} sag={11} />
        </svg>
        <p className="hindi gold-text">॥ श्री गणेशाय नमः ॥</p>
        <p className="small-caps light">
          The {w.brideFamily} &amp; {w.groomFamily} families
        </p>
        <p className="hero-line">{w.messages.invite}</p>
        <h1 className="names">
          <span>{w.bride}</span>
          <i>weds</i>
          <span>{w.groom}</span>
        </h1>
        <Divider />
        <p className="hero-date">{w.dateText || `Date ${TBA.toLowerCase()}`}</p>
        <p className="hero-venue">{[w.venueName, w.city].filter(Boolean).join(', ') || `Venue ${TBA.toLowerCase()}`}</p>
        {valid(w.dateIso) && <Countdown iso={w.dateIso} />}
      </section>

      <Reveal>
        <p className="kicker">With the blessings of our elders</p>
        <h2 className="h2">Our families</h2>
        <ArchPhoto
          src={w.photos.grandparents}
          label={(w.grandparentsPhotoOf === 'bride' ? w.brideGrandparents : w.grandparentsPhotoOf === 'groom' ? w.groomGrandparents : '') || 'Our grandparents'}
          className="wide group natural"
        />
        <ArchPhoto src={w.photos.couple} label={`${w.bride} & ${w.groom}`} className="wide natural" />
        <ArchPhoto src={w.photos.parents} label="Our parents" className="wide group natural" />
        <ArchPhoto src={w.photos.coupleGroup} label="With our family" className="wide group land natural" />
        <ArchPhoto src={w.photos.blessing} label="Blessings of our elders" className="wide natural" />
        <div className="fam-cards">
          {family(w.brideFamily, w.brideParents, w.brideGrandparents)}
          {family(w.groomFamily, w.groomParents, w.groomGrandparents)}
        </div>
      </Reveal>

      <Reveal>
        <p className="kicker">The bride &amp; the groom</p>
        {!w.photos.couple && (
          <div className="couple-row">
            <ArchPhoto src={w.photos.bride} label={w.brideFull} />
            <ArchPhoto src={w.photos.groom} label={w.groomFull} />
          </div>
        )}
        <h2 className="names">
          <span>{w.bride}</span>
          <i>weds</i>
          <span>{w.groom}</span>
        </h2>
        <p className="hash">{w.hashtag}</p>
      </Reveal>

      <Reveal>
        <p className="kicker">Join us for</p>
        <h2 className="h2">The celebrations</h2>
        <ol className="timeline">
          {rows.map(([k, c]) => {
            const place = c.venue || w.venueName;
            return (
              <li key={k}>
                <h3>{c.name}</h3>
                <p className="when">{[c.dateText, c.timeText].filter(Boolean).join(' · ') || TBA}</p>
                {place && <p className="where">{place}</p>}
                {c.dressCode && <p className="where">Dress code: {c.dressCode}</p>}
                <div className="row-actions">
                  {valid(c.iso) && (
                    <a href={gcal(`${c.name} · ${title}`, c.iso, c.venue || where)} target="_blank" rel="noopener noreferrer">
                      Add to calendar
                    </a>
                  )}
                  {c.venue && (
                    <a href={maps(c.venue)} target="_blank" rel="noopener noreferrer">
                      Directions
                    </a>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      </Reveal>

      <Reveal>
        <p className="kicker">Where</p>
        <h2 className="h2">{w.venueName || `Venue ${TBA.toLowerCase()}`}</h2>
        {(w.venueAddress || w.city) && <p className="addr">{[w.venueAddress, w.city].filter(Boolean).join(', ')}</p>}
        <div className="actions">
          {mapQ && (
            <a className="btn-gold" href={maps(mapQ)} target="_blank" rel="noopener noreferrer">
              Open in Google Maps
            </a>
          )}
          {valid(w.dateIso) && (
            <>
              <a className="btn-line" href={gcal(title, w.dateIso, where, 4)} target="_blank" rel="noopener noreferrer">
                Add to Google Calendar
              </a>
              <button type="button" className="btn-line" onClick={downloadIcs}>
                Download calendar file
              </button>
            </>
          )}
        </div>
        {!mapQ && !valid(w.dateIso) && <p className="addr">Directions and calendar links will appear here once the date and venue are added.</p>}
      </Reveal>

      {w.photos.gallery.length > 0 && (
        <Reveal>
          <p className="kicker">Moments</p>
          <h2 className="h2">Gallery</h2>
          <div className="gallery">
            {w.photos.gallery.map((src) => (
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={src} alt="" loading="lazy" onError={(e) => (e.currentTarget.style.display = 'none')} />
            ))}
          </div>
        </Reveal>
      )}

      {w.card.show && (
        <Reveal className="hcard">
          <p className="hindi gold-text">॥ श्री गणेशाय नमः ॥</p>
          <p className="hindi hcard-line">{w.card.opening}</p>
          <div className="hcard-person">
            <h3 className="hindi">{w.card.bride.name}</h3>
            {w.card.bride.lines.map((l) => (
              <p key={l} className="hindi">{l}</p>
            ))}
          </div>
          <p className="hindi hcard-join">{w.card.joiner}</p>
          <div className="hcard-person">
            <h3 className="hindi">{w.card.groom.name}</h3>
            {w.card.groom.lines.map((l) => (
              <p key={l} className="hindi">{l}</p>
            ))}
          </div>
          <h2 className="hindi hcard-title">{w.card.title}</h2>
          <p className="hindi hcard-line">{w.card.request}</p>
          <div className="hcard-prog">
            {w.card.programme.map((e) => (
              <div key={e.name}>
                <h3 className="hindi">{e.name}</h3>
                <p className="hindi">{e.when}</p>
              </div>
            ))}
          </div>
          <p className="hindi hcard-sub">–: {w.card.venueTitle} :–</p>
          <p className="hindi hcard-venue">{w.card.venue}</p>
          <p className="hindi hcard-sub">–: {w.card.kidsTitle} :–</p>
          <p className="hindi hcard-line">{w.card.kidsVerse}</p>
          <p className="hindi hcard-kids">{w.card.kids}</p>
          <div className="hcard-two">
            <div>
              <h3 className="hindi">{w.card.hostsTitle}</h3>
              {w.card.hosts.map((l) => (
                <p key={l} className="hindi">{l}</p>
              ))}
            </div>
            <div>
              <h3 className="hindi">{w.card.invitersTitle}</h3>
              {w.card.inviters.map((l) => (
                <p key={l} className="hindi">{l}</p>
              ))}
            </div>
          </div>
          <p className="hindi hcard-note">{w.card.note}</p>
        </Reveal>
      )}

      <Reveal>
        <p className="kicker">Kindly reply{w.rsvpBy ? ` by ${w.rsvpBy}` : ''}</p>
        <h2 className="h2">RSVP</h2>
        <form className="rsvp" onSubmit={rsvp}>
          <label>
            Your name
            <input required value={form.name} onChange={set('name')} autoComplete="name" />
          </label>
          <div className="two">
            <label>
              Will you attend?
              <select value={form.attending} onChange={set('attending')}>
                <option value="yes">Yes, with joy</option>
                <option value="no">Sorry, cannot</option>
              </select>
            </label>
            <label>
              Guests
              <select value={form.guests} onChange={set('guests')} disabled={form.attending !== 'yes'}>
                {['1', '2', '3', '4', '5', '6', '7', '8+'].map((n) => (
                  <option key={n}>{n}</option>
                ))}
              </select>
            </label>
          </div>
          <label>
            Phone number (optional)
            <input value={form.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" />
          </label>
          <label>
            A message for the couple (optional)
            <textarea rows={3} value={form.note} onChange={set('note')} />
          </label>
          <button type="submit" className="btn-gold">
            Send RSVP on WhatsApp
          </button>
          {sent && <p className="sent">WhatsApp opened with your reply. Press send there to confirm.</p>}
        </form>
        {w.contacts.length > 0 && (
          <div className="contacts">
            {w.contacts.map((c) => (
              <a key={c.phone} href={`tel:${c.phone.replace(/[^\d+]/g, '')}`}>
                {c.label} · {c.phone}
              </a>
            ))}
          </div>
        )}
      </Reveal>

      <Reveal className="closing">
        <svg className="closing-diya" viewBox="-60 -70 120 90" aria-hidden="true">
          <Diya x={0} y={0} s={2.4} />
        </svg>
        <p className="finale-line">{w.messages.closing}</p>
        <p className="hero-line">{w.messages.thanks}</p>
        <p className="small-caps light">
          {w.brideFamily} Parivar &amp; {w.groomFamily} Parivar
        </p>
        <div className="actions">
          <button type="button" className="btn-gold" onClick={share}>
            Share on WhatsApp
          </button>
          <button type="button" className="btn-line" onClick={onReplay}>
            Replay the film
          </button>
          <button type="button" className="btn-line" onClick={() => window.print()}>
            Save or print details
          </button>
        </div>
      </Reveal>
    </main>
  );
}
