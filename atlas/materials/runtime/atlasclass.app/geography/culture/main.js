// Chapter 3 of AP Human Geography: cultural patterns and processes (Unit 3), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

// readout lines wrapped at about 40 characters, so a long one never runs under the hint at the figure's foot
const wrap = t => t.split('\n').map(l => l.length <= 42 ? l : l.split(' ').reduce((o, w) => { const k = o.length - 1; if ((o[k] + ' ' + w).length > 40 && o[k]) o.push(w); else o[k] = o[k] ? `${o[k]} ${w}` : w; return o; }, ['']).join('\n')).join('\n');

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: reduced ? 25.5 : clock }),   // every run is 30 s; at 0.85 of it every scene is fully drawn
  readout: (s, page) => wrap(read(s, page)),
});
function read({ c }, page) {
  switch (page.scene) {
    case 'cover': { const y = M.coverYear(c), k = M.spreadNow(y); return `${M.yr(y)}${k ? `\nlatest: ${M.hearth(k.rel).rel} reaches ${k.to}, ${M.yr(k.b)}` : ''}`; }
    case 'folk': { const k = M.folkCounts(c); return `folk houses ${k.folk} of ${k.all}\nthe same tract house ${k.pop} of ${k.all}`; }
    case 'land': { const y = M.landYear(c), k = M.hsUse(y); return `${Math.round(y)}${k ? `: ${k.use}\nunder ${k.who}` : ''}`; }
    case 'pattern': return M.SHARES.slice(0, 4).map(r => `${r.name} ${r.pct}%`).join(' · ') + '\nof the world’s people, 2020 (Pew)';
    case 'types': return M.DIFF.map(d => `${d.name.toLowerCase()} ${M.adopted(c, d)}`).join(' · ') + `\nof ${M.TOWN_N} towns have the trait`;
    case 'hist': { const t = M.histU(c, 'tiles') > 0.5; return t ? Object.keys(M.COLONIAL).map(k => `${M.LANG_NAME[k]} ${M.COLONIAL[k].length}`).join(' · ') + '\ncountries where it is official' : 'the empires’ sea lanes'; }
    case 'now': { const k = M.eraNow(c), y = M.nowYear(c); return `${k < 0 ? '' : `${M.ERAS[k].era}: ${M.ERAS[k].text}\n`}online, ${Math.floor(y)}: ${M.at(M.INTERNET, y).toFixed(0)}% of people`; }
    case 'lang': { const p = M.langPhase(c); return p === 2 ? 'Indo-European carried overseas by colonization' : p === 1 ? 'Indo-European spreading from its hearth' : 'language families'; }
    case 'effects': return M.OUTCOMES.map((o, k) => `${o.name.toLowerCase()} ${M.effCount(c, k)}`).join(' · ') + `\nof ${M.TRAITS.length} traits changed`;
    default: return '';
  }
}
