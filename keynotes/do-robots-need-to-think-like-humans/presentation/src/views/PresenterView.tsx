import { useEffect, useState } from 'react';
import { Stage } from '../components/Stage';
import { MAIN_COUNT, SLIDES, isMain } from '../deck/slides';
import { useDeckState, type DeckStore } from '../deck/store';
import { KEYNOTE_TOTAL_SEC, MAIN_DURATIONS_SEC, QA_TOTAL_SEC, fmt, slideBudgetState, slideUsage } from '../deck/timing';
import { MEDIA, VIDEO_BUDGET, mediaFor, plannedVideoSec } from '../data/media';
import { SOURCES } from '../data/sources';
import { ViewerBar, ViewerContext } from '../components/Viewer';
import { HelpOverlay, OverviewOverlay, PaceBadge, SourcesOverlay } from './Overlays';
import { SlideView, WINDOWS, timingView, useDeckKeys, useNow } from './shared';

type Overlay = 'none' | 'help' | 'overview' | 'sources';

function openAudience() {
  const url = new URL(window.location.href);
  url.searchParams.delete('view');
  window.open(url.toString(), 'keynote-audience');
}

export function PresenterView({ store }: { store: DeckStore }) {
  const s = useDeckState(store);
  const now = useNow(250);
  const [overlay, setOverlay] = useState<Overlay>('none');
  const t = timingView(s, store, now);
  const slide = SLIDES[s.index];
  const toggle = (o: Overlay) => setOverlay((cur) => (cur === o ? 'none' : o));

  useDeckKeys(store, {
    toggleHelp: () => toggle('help'),
    toggleOverview: () => toggle('overview'),
    toggleSources: () => toggle('sources'),
    openPresenter: openAudience,
    closeOverlays: () => {
      setOverlay('none');
      return true;
    },
  });
  useEffect(() => {
    document.title = `Presenter · ${slide.label} ${slide.title}`;
  }, [slide]);

  // "Next" preview: the next build of this slide, or the next slide.
  const nextIsBuild = s.step < slide.steps;
  const nextIndex = nextIsBuild ? s.index : s.index + 1;
  const nextStep = nextIsBuild ? s.step + 1 : 0;
  const hasNext = nextIndex < SLIDES.length;

  const budget = t.targetSec !== null ? slideBudgetState(t.slideSec, t.targetSec) : 'ok';
  const clips = mediaFor(slide.id);
  const coreVideo = plannedVideoSec(false);
  const allVideo = plannedVideoSec(true);
  const qaLeft = QA_TOTAL_SEC - t.qaSec;

  return (
    <ViewerContext.Provider value={(viewer) => store.dispatch({ type: 'openViewer', viewer })}>
    <main className="presenter">
      {/* ---------------- top bar: clocks ---------------- */}
      <header className="pv-top">
        <div className="pv-clock">
          <span className="pv-big">{fmt(t.totalSec)}</span>
          <span className="pv-dim">/ {fmt(KEYNOTE_TOTAL_SEC)}</span>
          <button className={`ui-btn ${t.running ? '' : 'primary'}`} onClick={() => store.dispatch({ type: 'toggleClock' })}>
            {t.running ? '❚❚ Pause (P)' : t.started ? '▶ Resume (P)' : '▶ Start keynote clock (P)'}
          </button>
          <button
            className="ui-btn subtle"
            onClick={() => {
              if (window.confirm('Reset the keynote clock and all per-slide times?')) store.dispatch({ type: 'resetClock' });
            }}
          >
            Reset
          </button>
          <PaceBadge t={t} />
        </div>
        <div className="pv-qa">
          <span className="pv-dim">Q&amp;A</span>
          <span className={`pv-mid ${qaLeft < 0 ? 'c-risk' : qaLeft < 60 ? 'c-physical' : ''}`}>{fmt(qaLeft)}</span>
          <button className="ui-btn" onClick={() => store.dispatch({ type: 'toggleQa' })}>
            {s.qa.running ? '❚❚' : '▶'} Q
          </button>
          <button className="ui-btn subtle" onClick={() => store.dispatch({ type: 'resetQa' })} aria-label="Reset Q&A timer">
            ↺
          </button>
          <button className="ui-btn subtle" onClick={openAudience}>
            Audience window
          </button>
          <button className="ui-btn subtle" onClick={() => toggle('help')} aria-label="Keyboard help">
            ?
          </button>
        </div>
      </header>

      {/* ---------------- current + next ---------------- */}
      <section className="pv-main">
        <div className="pv-current">
          <div className="pv-label">
            <span>
              Now · <b>{slide.label}</b> {slide.title}
            </span>
            {slide.steps > 0 && (
              <span className="pv-steps" aria-label={`Build ${s.step} of ${slide.steps}`}>
                {Array.from({ length: slide.steps + 1 }, (_, i) => (
                  <i key={i} className={i <= s.step ? 'on' : ''} />
                ))}
              </span>
            )}
          </div>
          <div className="pv-frame">
            <Stage>
              <SlideView key={s.index} index={s.index} step={s.step} />
            </Stage>
          </div>
          {t.targetSec !== null ? (
            <div className={`pv-slidebar ${budget}`}>
              <div className="pv-slidebar-fill" style={{ width: `${Math.min(100, slideUsage(t.slideSec, t.targetSec) * 100)}%` }} />
              <span>
                This slide <b>{fmt(t.slideSec)}</b> of target <b>{fmt(t.targetSec)}</b>
                {budget === 'over' && ` — ${fmt(t.slideSec - t.targetSec)} over`}
              </span>
              <span className="pv-dim">
                Planned window {fmt(WINDOWS[s.index].startSec)}–{fmt(WINDOWS[s.index].endSec)}
              </span>
            </div>
          ) : (
            <div className="pv-slidebar">
              <span>Student appendix — outside the 20-minute keynote, untimed.</span>
            </div>
          )}
        </div>

        <aside className="pv-side">
          <div className="pv-label">
            {hasNext ? (
              <span>
                Next · {nextIsBuild ? `build ${nextStep} of ${slide.steps}` : <><b>{SLIDES[nextIndex].label}</b> {SLIDES[nextIndex].title}</>}
              </span>
            ) : (
              <span>End of deck</span>
            )}
          </div>
          <div className="pv-frame small">
            {hasNext && (
              <Stage>
                <SlideView index={nextIndex} step={nextStep} isStatic />
              </Stage>
            )}
          </div>

          <div className="pv-notes" tabIndex={0} aria-label="Speaker notes">
            {slide.notes.script.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            {slide.notes.audience && (
              <p className="n-aud">
                <b>Audience</b> {slide.notes.audience}
              </p>
            )}
            {slide.notes.transition && (
              <p className="n-tr">
                <b>Transition</b> {slide.notes.transition}
              </p>
            )}
            {clips.length > 0 && (
              <div className="n-media">
                <b>Video</b>
                {clips.map((c) => (
                  <div key={c.id}>
                    {c.id} · {c.publisher} · {c.plannedSec}s{c.optional ? ' (optional)' : ''} —{' '}
                    {c.inOutVerified ? 'in/out verified' : <span className="c-physical">in/out points not yet verified</span>}
                  </div>
                ))}
              </div>
            )}
            {slide.notes.evidence && (
              <div className="n-ev">
                <b>Evidence</b>
                {slide.notes.evidence.map((e, i) => (
                  <div key={i}>{e}</div>
                ))}
                {(slide.sources ?? []).map((id) => (
                  <div key={id} className="pv-dim">
                    [{id}] {SOURCES[id].short} — {SOURCES[id].title} ({SOURCES[id].date})
                  </div>
                ))}
              </div>
            )}
            {slide.notes.avoid && (
              <div className="n-avoid">
                <b>Avoid</b>
                {slide.notes.avoid.map((e, i) => (
                  <div key={i}>{e}</div>
                ))}
              </div>
            )}
          </div>
        </aside>
      </section>

      {/* ---------------- timeline ---------------- */}
      <footer className="pv-timeline">
        <div className="tl-track" role="list" aria-label="Keynote timeline">
          {MAIN_DURATIONS_SEC.map((d, i) => {
            const spent = s.slideMs[i] / 1000 + (i === s.index && s.clock.since !== null ? (now - s.clock.since) / 1000 : 0);
            return (
              <button
                key={i}
                role="listitem"
                className={`tl-seg ${i === s.index ? 'is-current' : ''} ${spent > d ? 'is-over' : ''}`}
                style={{ flexGrow: d }}
                onClick={() => store.dispatch({ type: 'goto', index: i })}
                title={`${SLIDES[i].label} ${SLIDES[i].title} — target ${fmt(d)}, spent ${fmt(spent)}`}
                aria-label={`Go to slide ${i + 1}, target ${fmt(d)}, spent ${fmt(spent)}`}
              >
                <span className="tl-used" style={{ width: `${Math.min(100, (spent / d) * 100)}%` }} />
                <span className="tl-num">{i + 1}</span>
              </button>
            );
          })}
          {t.started && <span className="tl-now" style={{ left: `${Math.min(100, (t.totalSec / KEYNOTE_TOTAL_SEC) * 100)}%` }} aria-hidden />}
        </div>
        <div className="tl-appendix">
          {SLIDES.slice(MAIN_COUNT).map((a, j) => (
            <button key={a.id} className={`ui-btn subtle ${s.index === MAIN_COUNT + j ? 'primary' : ''}`} onClick={() => store.dispatch({ type: 'goto', index: MAIN_COUNT + j })} title={a.title}>
              {a.label}
            </button>
          ))}
        </div>
        <div className="tl-meta">
          <span>
            Video plan {coreVideo}s core + {allVideo - coreVideo}s optional = {allVideo}s{' '}
            <span className={allVideo > VIDEO_BUDGET.maxSec || coreVideo < VIDEO_BUDGET.minSec ? 'c-risk' : 'c-ok'}>
              (target {VIDEO_BUDGET.minSec}–{VIDEO_BUDGET.maxSec}s)
            </span>
          </span>
          <span className="pv-dim">
            {MEDIA.filter((m) => !m.inOutVerified).length} clips need in/out verification · B black · O overview · R sources
          </span>
          {s.blank && <span className="c-physical">● Audience screen is BLACK</span>}
          {!isMain(s.index) && <span className="c-physical">● Appendix — keynote clock paused</span>}
        </div>
      </footer>

      {overlay === 'help' && <HelpOverlay onClose={() => setOverlay('none')} />}
      {overlay === 'sources' && <SourcesOverlay onClose={() => setOverlay('none')} />}
      {overlay === 'overview' && (
        <OverviewOverlay
          current={s.index}
          onClose={() => setOverlay('none')}
          onPick={(i) => {
            store.dispatch({ type: 'goto', index: i });
            setOverlay('none');
          }}
        />
      )}
      {s.viewer && <ViewerBar viewer={s.viewer} onClose={() => store.dispatch({ type: 'closeViewer' })} />}
    </main>
    </ViewerContext.Provider>
  );
}
