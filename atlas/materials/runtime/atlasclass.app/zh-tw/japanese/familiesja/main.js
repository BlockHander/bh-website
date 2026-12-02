// Chapter 1: families and communities, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const k = M.regionNow(M.U(s, 'map')); return `日本：約 ${M.PEOPLE} 百萬人
${k < 0 ? "各地區依序亮起" : `${M.REGIONS[k].name}: ${M.REGIONS[k].ja}`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "產物 · 做法 · 觀點" : p.c > 0.5 ? "觀念：他們為什麼這樣做" : p.b > 0.5 ? "習俗：他們做什麼" : "產品：他們製作什麼"; }
      case 'scripts': { const k = M.turn(s, 'scripts', M.SCRIPTS.length).k; return `${M.SCRIPTS[k].name}: ${M.SCRIPTS[k].ja}\n${M.SCRIPT.filter(w => w.s === M.SCRIPTS[k].key).map(w => w.w).join(' · ')}`; }
      case 'read': { const p = M.readU(M.U(s, 'read')); return `目的：第 ${M.LETTER.main + 1} 句
${p.det > 0.5 && p.back < 0.5 ? `細節：第 ${M.LETTER.details[0] + 1}–${M.LETTER.details.at(-1) + 1} 句` : "細節：它告訴你什麼"}`; }
      case 'gomi': { const d = Math.min(Math.floor(7 * M.smooth(0.02, 0.88, M.U(s, 'gomi'))), 6), g = M.GOMI.find(x => x.day === d); return `${M.DAYS_EN[d]} (${M.DAYS[d]})\n${g ? `${g.en}：${M.BY}:00 前拿出去` : "不收"}`; }
      case 'chart': return `${M.SURVEY.n.toLocaleString('en-US')} 名學生（假設的）
${M.SURVEY.rows[M.CHART_KEY][1]}：${M.SURVEY.rows[M.CHART_KEY][2]}%`;
      case 'order': { const k = M.turn(s, 'order', M.ORDERS.length).k; return `${M.ORDERS[k].map(c => M.SENT[c].w + (M.SENT[c].p || '')).join('')}
動詞留在最後`; }
      case 'waga': { const w = M.WAGA[M.wagaU(M.U(s, 'waga')).k]; return `${w.q} → ${w.a.join('')}\n${w.en}`; }
      case 'family': return M.familyU(M.U(s, 'family')).soto > 0.5 ? "別人的家人（soto）\nお母さん, お父さん …" : "我的家人（uchi）\n母, 父 …";
      case 'suki': { const p = M.sukiU(M.U(s, 'suki')), g = M.SUKI[p.swap > 0.5 && p.back < 0.5 ? 1 : 0]; return `${g.words.join('')}\n${g.en}`; }
      case 'gap': { const p = M.gapU(M.U(s, 'gap')); return p.fill > 0.5 && p.back < 0.5 ? `${M.GAP.missing} → ${M.GAP.fill.join('')}
句子繼續` : `沒有「${M.GAP.missing}」這個詞
描述它`; }
      case 'mora': { const m = M.MORA[M.turn(s, 'mora', M.MORA.length).k]; return `${m.a.join('')} ${m.a.length} 拍 · ${m.b.join('')} ${m.b.length}
${m.why}`; }
      case 'qa': return `第 ${M.qaU(M.U(s, 'qa')).k + 1} 題，共 ${M.QA.qs.length} 題
聽 ${M.QA.plays} 次 · ${M.QA.seconds} 秒作答`;
      case 'sets': return `${M.EXAM.sets} 組 × ${M.EXAM.per} 題
聽力 ${M.EXAM.listening.n} · 閱讀 ${M.EXAM.reading.n}`;
    }
    return '';
  },
});
