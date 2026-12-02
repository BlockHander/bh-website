// Chapter 8 of Art and Music 6–8: musical styles and form, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 8, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': { const k = M.through(s, 'open', M.TW_FORM.length).k; return `${M.TW_FORM.join(' ')}\nnow: ${M.TW_FORM[k]}`; }
      case 'binary': { const [n, ls] = M.FORMS[M.formAt(s).k]; return `${n}\n${ls.join(' ')}`; }
      case 'rondo': { const [n, ls] = M.LONG[M.longAt(s).k]; return `${n}\n${ls.join(' ')}`; }
      case 'song': { const [n] = M.SONG[M.songAt(s).k]; return `hiện tại: ${n}
điệp khúc ${M.choruses} lần`; }
      case 'blues': { const k = M.barAt(s).k; return `ô nhịp ${k + 1} trên ${M.BLUES.length}
hợp âm ${M.BLUES[k]}`; }
      case 'eras': { const k = M.eraAt(s).k, n = M.ERAS.length; return k < n ? `${M.ERAS[k][0]}\n${M.ERAS[k][1]}–${M.ERAS[k][2] === 2000 ? 'today' : M.ERAS[k][2]}` : `${M.GENRES[k - n][0]}\n${M.GENRES[k - n][2]}`; }
    }
    return '';
  },
});
