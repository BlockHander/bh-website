// US History and Civics, chapter 3: the American Revolution, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  // reduced motion: most signers signed, sides mid-change, the war at Yorktown, the nation filled in
  state: (clock, reduced) => ({ c: reduced ? 24.4 : clock }),
  readout({ c }, page) {
    switch (page.scene) {
      case 'decl': return `${M.DECL.adopted}
署名者 ${M.DECL.signers} 人中 ${M.signed(c)} 人`;
      case 'people': return "愛国派 · 中立 · 忠誠派\n数ではなく、イメージ";
      case 'war': return `${M.monthOf(M.warYear(c))}\n${M.note(c)}`;
      case 'treaty': return `パリ条約、${M.PEACE.date}`;
      default: return '';
    }
  },
});
