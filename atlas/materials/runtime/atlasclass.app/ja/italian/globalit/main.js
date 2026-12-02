// Chapter 6: global contexts, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const p = M.PLACES[M.mapAt(M.U(s, 'map')).k]; return `${p.it}\n${p.has.join(' and ')}`; }
      case 'report': { const p = M.reportU(M.U(s, 'report')), k = p.b > 0.02 && p.back < 0.5 ? 1 : 0; return `${M.PASSES[k].name}\n${M.PASSES[k].listen}`; }
      case 'cable': { const r = M.COMMUTE.find(x => !x.cable); return `駅あり: 約半分の時間
${r.quarter}、駅なし: ${r.before} → ${r.after} 分`; }
      case 'link': { const t = M.linkU(M.U(s, 'link')), n = t.filter(v => v > 0.9).length; return `${M.LINKS.length}の主張のうち${n}が、グラフに結びついている
2つの資料、1つの結論`; }
      case 'context': { const p = M.contextU(M.U(s, 'context')); return p.guess > 0.5 && p.back < 0.5 ? `siccità = ${M.CONTEXT.en}
「mesi di」と「razionare l’acqua」から` : "知らない語\nまわりの言葉を読む"; }
      case 'real': return `se ＋ 現在形 → 未来形
${M.REAL.en}`;
      case 'hypo': { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return `${h.words.join(' ')}\n${h.mood}`; }
      case 'imperf': { const k = M.turn(s, 'imperf', 6).k; return `${M.PERSONS[k]}\n${M.VERBS.map(v => M.imperf(v, k)).join(' · ')}`; }
      case 'conn': { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return `${c.a} ${c.c} ${c.b}\n${c.rel}`; }
      case 'sources': return `${M.SOURCES.length}つの資料: 音声、記事、グラフ
3つすべてを使えば2点`;
      case 'claims': return `${M.CLAIMS.length}つの主張、それぞれに根拠
3つ目は譲歩し、そして答える`;
      case 'essay': { const f = M.essayU(M.U(s, 'essay')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return `${M.PARAS.length} paragraphs\n${k < 0 ? "積み重ね" : M.PARAS[k].name}`; }
      case 'rubric': { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return `${r.row} · ${r.name}: ${M.TOTAL}のうち${r.pts}
${r.need}`; }
      case 'timing': { const m = M.timingAt(M.U(s, 'timing')); let a = 0; const p = M.PLAN.find(x => (a += x.min) > m) ?? M.PLAN.at(-1); return `${M.MINUTES}分のうち${Math.floor(m)}分目
${p.name}`; }
    }
    return '';
  },
});
