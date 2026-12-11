import { useEffect } from 'react';
import { SLIDES } from '../deck/slides';
import { fmt } from '../deck/timing';
import { SlideView } from './shared';

/**
 * ?view=print — every slide fully built, one per page (browser Print → Save as PDF).
 * ?view=print&notes=1 adds speaker notes under each slide: a paper fallback for the lectern.
 */
export function PrintView() {
  const notes = new URLSearchParams(window.location.search).has('notes');
  useEffect(() => {
    document.title = 'Do Robots Need to Think Like Humans? — print';
  }, []);
  return (
    <main className={`print ${notes ? 'with-notes' : ''}`}>
      {SLIDES.map((s, i) => (
        <article key={s.id} className="print-page">
          <div className="print-slide">
            <div className="stage" style={{ transform: 'none', position: 'relative' }}>
              <SlideView index={i} step={s.checkpoint ? s.steps - 1 : s.steps} isStatic />
            </div>
          </div>
          {s.checkpoint && (
            <div className="print-slide">
              <div className="stage" style={{ transform: 'none', position: 'relative' }}>
                <SlideView index={i} step={s.steps} isStatic />
              </div>
            </div>
          )}
          {notes && (
            <div className="print-notes">
              <h2>
                {s.label} · {s.title} {s.durationSec ? `· ${fmt(s.durationSec)}` : '· appendix (untimed)'}
              </h2>
              {s.notes.script.map((p, j) => (
                <p key={j}>{p}</p>
              ))}
              {s.notes.transition && (
                <p>
                  <b>Transition:</b> {s.notes.transition}
                </p>
              )}
            </div>
          )}
        </article>
      ))}
    </main>
  );
}
