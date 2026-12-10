import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Fonts are bundled locally — no network needed at the venue.
import '@fontsource-variable/space-grotesk';
import '@fontsource/ibm-plex-sans/latin-400.css';
import '@fontsource/ibm-plex-sans/latin-500.css';
import '@fontsource/ibm-plex-sans/latin-600.css';
import '@fontsource/ibm-plex-sans/latin-400-italic.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-500.css';
import './styles/global.css';
import './styles/chrome.css';
import { createDeckStore } from './deck/store';
import { MAIN_COUNT, SLIDES, indexOfId } from './deck/slides';
import { AudienceView } from './views/AudienceView';
import { PresenterView } from './views/PresenterView';
import { PrintView } from './views/PrintView';

const params = new URLSearchParams(window.location.search);
const view = params.get('view');
const hashId = window.location.hash.replace(/^#\/?/, '');
const hashIndex = hashId ? indexOfId(hashId) : -1;

const root = createRoot(document.getElementById('root')!);

if (view === 'print') {
  root.render(
    <StrictMode>
      <PrintView />
    </StrictMode>,
  );
} else {
  const store = createDeckStore({ steps: SLIDES.map((s) => s.steps), mainCount: MAIN_COUNT }, hashIndex >= 0 ? hashIndex : undefined);
  root.render(
    <StrictMode>{view === 'presenter' ? <PresenterView store={store} /> : <AudienceView store={store} />}</StrictMode>,
  );
}
