// Chapter 3: color, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`, L = x => `L* ${Math.round(x)}`;

startBook({
  no: 3, PAGES, PLATES, equations: false,
  lookKeys: ['near', 'two', 'uni'], clock0: 0.6,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'dims': { const d = M.dimsAt(M.U(s, 'dims')); return `色相 ${d.sat < 0.02 ? "無（灰）" : d.name} · 明度階 ${d.step.toFixed(1)}（${L(d.L)}）· 彩度 ${pc(d.sat)}
正在變化：${d.phase}`; }
      case 'wheel': { const k = M.cycle(s, 'wheel', 3).k, h = M.ofOrder(k).map(M.hue); return k === 2 ? `再間色：${h.slice(0, 3).join(', ')}，
${h.slice(3).join(', ')}` : `${M.ORDERS[k]}: ${h.join(', ')}\n${k ? "各由旁邊的兩個原色調成" : "不是由其他色相調成（在此模型中）"}`; }
      case 'scheme': { const x = M.schemeOf(s, (page.look.near || 0) > 0.5); return `${x.name}: ${x.at.map(M.hue).join(', ')}\n${x.at.length > 1 ? `與紅色最多相差 ${Math.max(...x.at.slice(1).map(i => M.steps(x.at[0], i)))} 階（${Math.max(...x.at.slice(1).map(i => M.steps(x.at[0], i))) * M.DEG}°）` : "只有一個位置：由明度與彩度負責變化"}`; }
      case 'tts': { const t = M.ttsAt(s), m = M.MIXES[t.row]; return `紅 + ${pc(M.AMOUNTS[t.j])} ${m.adds}：${L(M.MIX_L[t.row][t.j])}
${m.name.toLowerCase()}：${m.does}`; }
      case 'mix': { const d = M.mixD(M.U(s, 'mix')); return `光是加起來的：${M.ADD.names.join(' + ')} = ${M.ADD.all}
墨水是減掉的：${M.SUB.names.join(' + ')} = ${M.SUB.all}${M.allOn(d) ? '' : "   （圓盤分開）"}`; }
      case 'temp': return "暖色前進 · 冷色後退\n每個色塊其實都在畫面上";
      case 'albers': { const two = (page.look.two || 0) > 0.5, g = M.ALB_L[two ? 1 : 0]; return `${two ? `兩個灰：黑底上是 ${L(g[0])}，白底上是 ${L(g[1])}` : `同一個灰：黑底與白底上都是 ${L(g[0])}`}\n${M.bridgeU(M.U(s, 'albers')) > 0.5 ? "橋已相接" : "橋已分開"}`; }
      case 'grey': return `之前：${M.BEFORE.map(p => Math.round(p.L)).join(', ')}（差距 ${Math.round(M.spread(M.BEFORE))}）
之後：${M.AFTER.map(p => Math.round(p.L)).join(', ')}（差距 ${Math.round(M.spread(M.AFTER))}）`;
      case 'emph': return (page.look.uni || 0) > 0.5 ? "重複同一個色相系：統一\n一個暖色重點：強調" : "八個中性色，一個高彩度的紅\n紅色就是視覺焦點";
      case 'gamut': { const p = M.gamutDot(M.U(s, 'gamut')); return M.inside(M.CMYK, p) ? "在 RGB 與 CMYK 之內\n印出來與看到的相同" : "在 RGB 之內，CMYK 之外\n印成最接近的可印顏色"; }
    }
    return '';
  },
});
