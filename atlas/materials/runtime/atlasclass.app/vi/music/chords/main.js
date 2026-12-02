// Chapter 3: triads and seventh chords (qualities, diatonic chords and Roman numerals, inversions and figured bass),
// on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const { T, sh } = M;
const rn = n => n.replace(/o/g, '°');
const notes = ns => ns.map(n => sh(n)).join(' ');

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': { const c = M.OPEN[M.openAt(s).k]; return `${rn(c.num)} trong C trưởng: ${notes(c.notes)}
${T.QUALITY_NAMES[c.quality]}`; }
      case 'stack': return `${notes(M.STACK)}
${M.STACK_IVL.slice(1).map(i => i.name).join(', ')} trên âm gốc`;
      case 'quality': { const c = M.TRIADS[M.qualityAt(s).k]; return `${c.name}: ${notes(c.notes)}\n${c.thirds.map(t => t.name).join(' + ')} = ${c.fifth.name}`; }
      case 'major': case 'minor': { const list = page.scene === 'major' ? M.MAJOR : M.MINOR, c = list[M.diatAt(s, page.scene).k]; return `${rn(c.num)} trong ${T.keyName(page.scene === 'major' ? M.MAJ_KEY : M.MIN_KEY)}: ${notes(c.notes)}
hợp âm ba ${c.degree}, ${T.QUALITY_NAMES[c.q]}`; }
      case 'inversion': { const a = M.inversionAt(s, 'inversion', M.INV_TRIAD); return `${M.INV_NAMES[a.k]}
bè trầm ${sh(a.bass)}, ${M.ROLES[a.k]}`; }
      case 'figures': { const f = M.FIGS[M.figAt(s).k]; return `bè trầm ${sh(f.bass)}: ${f.each.map(e => `${e.iv.name}→${e.fig}`).join(' ')}
chữ số ${f.figs.join('/')}: ${M.INV_NAMES[M.figAt(s).k]}`; }
      case 'realize': { const c = M.REAL[M.realAt(s).k]; return `bè trầm ${sh(c.bass)}, chữ số ${c.fig || '5/3'}: ${c.pcs.map(sh).join(' ')}
${rn(c.num)} · ${c.sym}`; }
      case 'sevenths': { const c = M.SEVENTHS[M.seventhAt(s).k]; return `${c.name}: ${notes(c.notes)}
${c.thirds.map(t => t.name).join(' + ')}; âm bảy ${c.seventh.name}`; }
      case 'resolve': return `${rn(M.RES_NUM[0])} → ${M.RES_NUM[1]} trong C
âm bảy ${sh(M.RES_SEVENTH)} đi xuống một bậc`;
      case 'seventhinv': { const a = M.inversionAt(s, 'seventhinv', M.SEV_INV); return `${M.SEV_INV_NUMS[a.k].replace(/(\d)(\d)/, '$1/$2')}: ${M.INV_NAMES[a.k]}
bè trầm ${sh(a.bass)}, ${M.ROLES[a.k]}`; }
    }
    return '';
  },
});
