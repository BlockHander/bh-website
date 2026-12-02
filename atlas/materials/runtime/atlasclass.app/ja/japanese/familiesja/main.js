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
      case 'map': { const k = M.regionNow(M.U(s, 'map')); return `日本：約${M.PEOPLE}百万人
${k < 0 ? "地域が順に光る" : `${M.REGIONS[k].name}: ${M.REGIONS[k].ja}`}`; }
      case 'ppp': { const p = M.pppU(M.U(s, 'ppp')); return p.back > 0.5 || p.a < 0.5 ? "産物 · 慣習 · 視点" : p.c > 0.5 ? "視点：なぜそうするのか" : p.b > 0.5 ? "実践：何をするのか" : "産物：何を作るのか"; }
      case 'scripts': { const k = M.turn(s, 'scripts', M.SCRIPTS.length).k; return `${M.SCRIPTS[k].name}: ${M.SCRIPTS[k].ja}\n${M.SCRIPT.filter(w => w.s === M.SCRIPTS[k].key).map(w => w.w).join(' · ')}`; }
      case 'read': { const p = M.readU(M.U(s, 'read')); return `目的：${M.LETTER.main + 1}番目の文
${p.det > 0.5 && p.back < 0.5 ? `細部: ${M.LETTER.details[0] + 1}〜${M.LETTER.details.at(-1) + 1}文目` : "詳細：何が書かれているか"}`; }
      case 'gomi': { const d = Math.min(Math.floor(7 * M.smooth(0.02, 0.88, M.U(s, 'gomi'))), 6), g = M.GOMI.find(x => x.day === d); return `${M.DAYS_EN[d]} (${M.DAYS[d]})\n${g ? `${g.en}：${M.BY}:00までに出す` : "収集なし"}`; }
      case 'chart': return `${M.SURVEY.n.toLocaleString('en-US')}人の生徒（架空）
${M.SURVEY.rows[M.CHART_KEY][1]}：${M.SURVEY.rows[M.CHART_KEY][2]}%`;
      case 'order': { const k = M.turn(s, 'order', M.ORDERS.length).k; return `${M.ORDERS[k].map(c => M.SENT[c].w + (M.SENT[c].p || '')).join('')}
動詞は最後のまま`; }
      case 'waga': { const w = M.WAGA[M.wagaU(M.U(s, 'waga')).k]; return `${w.q} → ${w.a.join('')}\n${w.en}`; }
      case 'family': return M.familyU(M.U(s, 'family')).soto > 0.5 ? "他人の家族（そと）\nお母さん、お父さん …" : "私の家族（うち）\n母、父 …";
      case 'suki': { const p = M.sukiU(M.U(s, 'suki')), g = M.SUKI[p.swap > 0.5 && p.back < 0.5 ? 1 : 0]; return `${g.words.join('')}\n${g.en}`; }
      case 'gap': { const p = M.gapU(M.U(s, 'gap')); return p.fill > 0.5 && p.back < 0.5 ? `${M.GAP.missing} → ${M.GAP.fill.join('')}
文は続く` : `「${M.GAP.missing}」を表す言葉がない
説明する`; }
      case 'mora': { const m = M.MORA[M.turn(s, 'mora', M.MORA.length).k]; return `${m.a.join('')} ${m.a.length}拍 · ${m.b.join('')} ${m.b.length}
${m.why}`; }
      case 'qa': return `${M.QA.qs.length}問中${M.qaU(M.U(s, 'qa')).k + 1}問目
${M.QA.plays}回聞く · 答えるのに${M.QA.seconds}秒`;
      case 'sets': return `${M.EXAM.sets}組 × ${M.EXAM.per}問
聞き取り${M.EXAM.listening.n} · 読解${M.EXAM.reading.n}`;
    }
    return '';
  },
});
