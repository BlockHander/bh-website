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
      case 'dims': { const d = M.dimsAt(M.U(s, 'dims')); return `色相 ${d.sat < 0.02 ? "无（灰色）" : d.name} · 明度色阶 ${d.step.toFixed(1)}（${L(d.L)}）· 饱和度 ${pc(d.sat)}
正在变化：${d.phase}`; }
      case 'wheel': { const k = M.cycle(s, 'wheel', 3).k, h = M.ofOrder(k).map(M.hue); return k === 2 ? `复色：${h.slice(0, 3).join(', ')}，
${h.slice(3).join(', ')}` : `${M.ORDERS[k]}: ${h.join(', ')}\n${k ? "都由旁边的两种原色混合而成" : "不能由其他色相混合而成（在这个模型中）"}`; }
      case 'scheme': { const x = M.schemeOf(s, (page.look.near || 0) > 0.5); return `${x.name}: ${x.at.map(M.hue).join(', ')}\n${x.at.length > 1 ? `离红色最多 ${Math.max(...x.at.slice(1).map(i => M.steps(x.at[0], i)))} 格（${Math.max(...x.at.slice(1).map(i => M.steps(x.at[0], i))) * M.DEG}°）` : "只有一个位置：由明度和饱和度发挥作用"}`; }
      case 'tts': { const t = M.ttsAt(s), m = M.MIXES[t.row]; return `红 + ${pc(M.AMOUNTS[t.j])} ${m.adds}：${L(M.MIX_L[t.row][t.j])}
${m.name.toLowerCase()}：${m.does}`; }
      case 'mix': { const d = M.mixD(M.U(s, 'mix')); return `光是加：${M.ADD.names.join(' + ')} = ${M.ADD.all}
墨是减：${M.SUB.names.join(' + ')} = ${M.SUB.all}${M.allOn(d) ? '' : "   （圆盘分开）"}`; }
      case 'temp': return "暖色向前 · 冷色后退\n每块色样其实都在画面平面上";
      case 'albers': { const two = (page.look.two || 0) > 0.5, g = M.ALB_L[two ? 1 : 0]; return `${two ? `两块灰：黑底上是 ${L(g[0])}，白底上是 ${L(g[1])}` : `一块灰：黑底和白底上都是 ${L(g[0])}`}\n${M.bridgeU(M.U(s, 'albers')) > 0.5 ? "桥已连上" : "桥已分开"}`; }
      case 'grey': return `之前：${M.BEFORE.map(p => Math.round(p.L)).join(', ')}（差距 ${Math.round(M.spread(M.BEFORE))}）
之后：${M.AFTER.map(p => Math.round(p.L)).join(', ')}（差距 ${Math.round(M.spread(M.AFTER))}）`;
      case 'emph': return (page.look.uni || 0) > 0.5 ? "重复同一色相家族：统一\n一个暖色强调：突出" : "八个中性色，一个饱和的红\n红色就是视觉焦点";
      case 'gamut': { const p = M.gamutDot(M.U(s, 'gamut')); return M.inside(M.CMYK, p) ? "在 RGB 和 CMYK 之内\n印出来和看到的一样" : "在 RGB 之内，CMYK 之外\n印出来是最接近的可印颜色"; }
    }
    return '';
  },
});
