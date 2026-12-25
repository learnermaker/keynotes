import type { ReactNode } from 'react';
import { MAIN_COUNT, SLIDES } from '../deck/slides';
import { SOURCES, TYPE_LABEL } from '../data/sources';
import { fmt } from '../deck/timing';
import { Stage } from '../components/Stage';
import { KEYMAP, SlideView, type TimingView } from './shared';
import { NewTabIcon, useOpenViewer } from '../components/Viewer';

/** Opens a source in the in-deck viewer; the icon opens it in a new tab. */
function SourceLink({ url, label }: { url: string; label: string }) {
  const open = useOpenViewer();
  return (
    <span style={{ display: 'inline-flex', gap: 8, alignItems: 'center' }}>
      {open ? (
        <button className="link-btn" onClick={() => open({ title: label, src: url, url })}>
          {label}
        </button>
      ) : (
        <a href={url}>{label}</a>
      )}
      <a href={url} target="_blank" rel="noreferrer noopener" title="Open in a new tab" aria-label={`Open ${label} in a new tab`} style={{ color: 'inherit', display: 'inline-flex' }}>
        <NewTabIcon size={15} />
      </a>
    </span>
  );
}

function Panel({ title, onClose, children, wide }: { title: string; onClose: () => void; children: ReactNode; wide?: boolean }) {
  return (
    <div className="overlay" role="dialog" aria-modal="true" aria-label={title} onClick={onClose}>
      <div className={`overlay-panel ${wide ? 'wide' : ''}`} onClick={(e) => e.stopPropagation()}>
        <div className="overlay-head">
          <h2>{title}</h2>
          <button className="ui-btn" onClick={onClose} aria-label="Close" autoFocus>
            Esc ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function HelpOverlay({ onClose }: { onClose: () => void }) {
  return (
    <Panel title="Keyboard" onClose={onClose}>
      <table className="keys">
        <tbody>
          {KEYMAP.map(([k, d]) => (
            <tr key={k}>
              <th>
                <kbd>{k}</kbd>
              </th>
              <td>{d}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Panel>
  );
}

export function SourcesOverlay({ onClose }: { onClose: () => void }) {
  return (
    <Panel title="Sources — reference register (snapshot 10 Dec 2026)" onClose={onClose} wide>
      <ol className="sources">
        {Object.values(SOURCES).map((s) => (
          <li key={s.id}>
            <span className="sid">{s.id}</span>
            <div>
              <SourceLink url={s.url} label={`${s.short}: ${s.title}`} />
              <div className="smeta">
                {s.date} · {TYPE_LABEL[s.type]} · <em>{s.caution}</em>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </Panel>
  );
}

export function OverviewOverlay({ current, onPick, onClose }: { current: number; onPick: (i: number) => void; onClose: () => void }) {
  return (
    <Panel title="Overview" onClose={onClose} wide>
      {[
        { label: 'Keynote · 20:00', from: 0, to: MAIN_COUNT },
        { label: 'Student appendix · untimed', from: MAIN_COUNT, to: SLIDES.length },
      ].map((g) => (
        <section key={g.label}>
          <h3 className="ov-group">{g.label}</h3>
          <div className="ov-grid">
            {SLIDES.slice(g.from, g.to).map((s, j) => {
              const i = g.from + j;
              return (
                // Slides contain links and buttons, so the click target sits over the thumbnail instead of wrapping it.
                <div key={s.id} className={`ov-item ${i === current ? 'is-current' : ''}`}>
                  <div className="ov-thumb" inert>
                    <Stage>
                      <SlideView index={i} step={s.steps} isStatic />
                    </Stage>
                  </div>
                  <div className="ov-cap">
                    <b>{s.label}</b> {s.title}
                    {s.durationSec && <span className="ov-dur">{fmt(s.durationSec)}</span>}
                  </div>
                  <button className="ov-hit" onClick={() => onPick(i)} aria-label={`Go to ${s.label}: ${s.title}`} />
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </Panel>
  );
}

export function PaceBadge({ t, compact }: { t: TimingView; compact?: boolean }) {
  if (!t.onMain) return <span className="pace pace-neutral">Appendix — keynote clock paused</span>;
  if (!t.started) return <span className="pace pace-warn">Clock not started · press P</span>;
  if (!t.pace) return null;
  const { status, deltaSec } = t.pace;
  if (status === 'on-pace') return <span className="pace pace-ok">On pace</span>;
  if (status === 'behind') return <span className="pace pace-behind">{fmt(deltaSec)} behind{compact ? '' : ' schedule'}</span>;
  return <span className="pace pace-ahead">{fmt(deltaSec)} ahead{compact ? '' : ' of schedule'}</span>;
}

/** Rehearsal overlay on the audience view (toggle with T). */
export function RehearsalHud({ t }: { t: TimingView }) {
  const over = t.targetSec !== null && t.slideSec > t.targetSec;
  return (
    <div className="hud" aria-live="off">
      <div>
        <span className="hud-l">Slide</span>
        <span className={over ? 'c-risk' : undefined}>{fmt(t.slideSec)}</span>
        {t.targetSec !== null && <span className="hud-dim"> / {fmt(t.targetSec)}</span>}
      </div>
      <div>
        <span className="hud-l">Total</span>
        {fmt(t.totalSec)}
        <span className="hud-dim"> / 20:00</span>
        {!t.running && t.started && <span className="c-physical"> ❚❚</span>}
      </div>
      <PaceBadge t={t} compact />
    </div>
  );
}
