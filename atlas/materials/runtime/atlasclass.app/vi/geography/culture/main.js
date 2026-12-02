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
mới nhất: ${M.hearth(k.rel).rel} đến ${k.to}, ${M.yr(k.b)}` : ''}`; }
    case 'folk': { const k = M.folkCounts(c); return `nhà dân gian ${k.folk} trên ${k.all}
cùng một kiểu nhà đại trà ${k.pop} trên ${k.all}`; }
    case 'land': { const y = M.landYear(c), k = M.hsUse(y); return `${Math.round(y)}${k ? `: ${k.use}
dưới ${k.who}` : ''}`; }
    case 'pattern': return M.SHARES.slice(0, 4).map(r => `${r.name} ${r.pct}%`).join(' · ') + "\ndân số thế giới, 2020 (Pew)";
    case 'types': return M.DIFF.map(d => `${d.name.toLowerCase()} ${M.adopted(c, d)}`).join(' · ') + `
trong ${M.TOWN_N} thị trấn có đặc điểm này`;
    case 'hist': { const t = M.histU(c, 'tiles') > 0.5; return t ? Object.keys(M.COLONIAL).map(k => `${M.LANG_NAME[k]} ${M.COLONIAL[k].length}`).join(' · ') + "\ncác nước dùng làm ngôn ngữ chính thức" : "các tuyến đường biển của các đế quốc"; }
    case 'now': { const k = M.eraNow(c), y = M.nowYear(c); return `${k < 0 ? '' : `${M.ERAS[k].era}: ${M.ERAS[k].text}\n`}trực tuyến, ${Math.floor(y)}: ${M.at(M.INTERNET, y).toFixed(0)}% dân số`; }
    case 'lang': { const p = M.langPhase(c); return p === 2 ? "ngữ hệ Ấn-Âu được mang ra nước ngoài bởi thực dân hóa" : p === 1 ? "ngữ hệ Ấn-Âu lan ra từ cái nôi của nó" : "các ngữ hệ"; }
    case 'effects': return M.OUTCOMES.map((o, k) => `${o.name.toLowerCase()} ${M.effCount(c, k)}`).join(' · ') + `
trong ${M.TRAITS.length} đặc điểm đã thay đổi`;
    default: return '';
  }
}
