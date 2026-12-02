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
최근: ${M.hearth(k.rel).rel}이(가) ${k.to}에 도달, ${M.yr(k.b)}` : ''}`; }
    case 'folk': { const k = M.folkCounts(c); return `민속 주택 ${k.all}채 중 ${k.folk}채
같은 획일적 주택 ${k.all}채 중 ${k.pop}채`; }
    case 'land': { const y = M.landYear(c), k = M.hsUse(y); return `${Math.round(y)}${k ? `: ${k.use}
${k.who} 미만` : ''}`; }
    case 'pattern': return M.SHARES.slice(0, 4).map(r => `${r.name} ${r.pct}%`).join(' · ') + "\n세계 인구 중, 2020년(퓨 리서치)";
    case 'types': return M.DIFF.map(d => `${d.name.toLowerCase()} ${M.adopted(c, d)}`).join(' · ') + `
${M.TOWN_N}개 도시 중 특성을 가진 곳`;
    case 'hist': { const t = M.histU(c, 'tiles') > 0.5; return t ? Object.keys(M.COLONIAL).map(k => `${M.LANG_NAME[k]} ${M.COLONIAL[k].length}`).join(' · ') + "\n공용어인 나라" : "제국들의 해상 항로"; }
    case 'now': { const k = M.eraNow(c), y = M.nowYear(c); return `${k < 0 ? '' : `${M.ERAS[k].era}: ${M.ERAS[k].text}\n`}온라인, ${Math.floor(y)}: 인구의 ${M.at(M.INTERNET, y).toFixed(0)}%`; }
    case 'lang': { const p = M.langPhase(c); return p === 2 ? "식민화로 해외에 퍼진 인도유럽어" : p === 1 ? "발상지에서 퍼져 나가는 인도유럽어" : "어족"; }
    case 'effects': return M.OUTCOMES.map((o, k) => `${o.name.toLowerCase()} ${M.effCount(c, k)}`).join(' · ') + `
${M.TRAITS.length}개 특성 중 달라진 것`;
    default: return '';
  }
}
