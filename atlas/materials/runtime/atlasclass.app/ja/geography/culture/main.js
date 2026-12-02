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
    case 'cover': { const y = M.coverYear(c), k = M.spreadNow(y); return `${M.yr(y)}${k ? `
最新：${M.hearth(k.rel).rel} が ${k.to} に到達、${M.yr(k.b)}` : ''}`; }
    case 'folk': { const k = M.folkCounts(c); return `伝統的な民家 ${k.all} 軒中 ${k.folk}
同じ分譲住宅 ${k.all} 軒中 ${k.pop}`; }
    case 'land': { const y = M.landYear(c), k = M.hsUse(y); return `${Math.round(y)}${k ? `：${k.use}
${k.who} 未満` : ''}`; }
    case 'pattern': return M.SHARES.slice(0, 4).map(r => `${r.name} ${r.pct}%`).join(' · ') + "\n世界の人びとのうち、2020年（ピュー研究所）";
    case 'types': return M.DIFF.map(d => `${d.name.toLowerCase()} ${M.adopted(c, d)}`).join(' · ') + `
${M.TOWN_N} の町のうち、この特徴をもつ町`;
    case 'hist': { const t = M.histU(c, 'tiles') > 0.5; return t ? Object.keys(M.COLONIAL).map(k => `${M.LANG_NAME[k]} ${M.COLONIAL[k].length}`).join(' · ') + "\n公用語としている国" : "帝国の航路"; }
    case 'now': { const k = M.eraNow(c), y = M.nowYear(c); return `${k < 0 ? '' : `${M.ERAS[k].era}: ${M.ERAS[k].text}\n`}オンライン、${Math.floor(y)}：人びとの ${M.at(M.INTERNET, y).toFixed(0)}%`; }
    case 'lang': { const p = M.langPhase(c); return p === 2 ? "植民地化によって海外へ運ばれた印欧語族" : p === 1 ? "発祥地から広がる印欧語族" : "語族"; }
    case 'effects': return M.OUTCOMES.map((o, k) => `${o.name.toLowerCase()} ${M.effCount(c, k)}`).join(' · ') + `
${M.TRAITS.length} の特徴のうち変化したもの`;
    default: return '';
  }
}
