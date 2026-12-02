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
      case 'dims': { const d = M.dimsAt(M.U(s, 'dims')); return `色相 ${d.sat < 0.02 ? "なし（灰色）" : d.name} · 明度の段階 ${d.step.toFixed(1)}（${L(d.L)}）· 彩度 ${pc(d.sat)}
いま変化しているもの：${d.phase}`; }
      case 'wheel': { const k = M.cycle(s, 'wheel', 3).k, h = M.ofOrder(k).map(M.hue); return k === 2 ? `三次色：${h.slice(0, 3).join(', ')}、
${h.slice(3).join(', ')}` : `${M.ORDERS[k]}: ${h.join(', ')}\n${k ? "それぞれ両隣の2つの原色から作る" : "他の色相から作られない（このモデルでは）"}`; }
      case 'scheme': { const x = M.schemeOf(s, (page.look.near || 0) > 0.5); return `${x.name}: ${x.at.map(M.hue).join(', ')}\n${x.at.length > 1 ? `赤から最大 ${Math.max(...x.at.slice(1).map(i => M.steps(x.at[0], i)))} 段階（${Math.max(...x.at.slice(1).map(i => M.steps(x.at[0], i))) * M.DEG}°）` : "位置は1つだけ。明度と彩度が働く"}`; }
      case 'tts': { const t = M.ttsAt(s), m = M.MIXES[t.row]; return `赤 + ${pc(M.AMOUNTS[t.j])} ${m.adds}：${L(M.MIX_L[t.row][t.j])}
${m.name.toLowerCase()}：${m.does}`; }
      case 'mix': { const d = M.mixD(M.U(s, 'mix')); return `光はたす：${M.ADD.names.join(' + ')} = ${M.ADD.all}
インクはひく：${M.SUB.names.join(' + ')} = ${M.SUB.all}${M.allOn(d) ? '' : "   （円を離した状態）"}`; }
      case 'temp': return "暖色は進出し、寒色は後退する\nどの色見本も実際には画面上にある";
      case 'albers': { const two = (page.look.two || 0) > 0.5, g = M.ALB_L[two ? 1 : 0]; return `${two ? `2つの灰色：黒の上で ${L(g[0])}、白の上で ${L(g[1])}` : `1つの灰色：黒の上でも白の上でも ${L(g[0])}`}\n${M.bridgeU(M.U(s, 'albers')) > 0.5 ? "橋をつないだ状態" : "橋を離した状態"}`; }
      case 'grey': return `前：${M.BEFORE.map(p => Math.round(p.L)).join(', ')}（ばらつき ${Math.round(M.spread(M.BEFORE))}）
後：${M.AFTER.map(p => Math.round(p.L)).join(', ')}（ばらつき ${Math.round(M.spread(M.AFTER))}）`;
      case 'emph': return (page.look.uni || 0) > 0.5 ? "1つの色相の仲間をくり返す：統一\n1つの暖色：強調" : "8つの無彩色と、彩度の高い赤が1つ\n赤が焦点になる";
      case 'gamut': { const p = M.gamutDot(M.U(s, 'gamut')); return M.inside(M.CMYK, p) ? "RGBとCMYKの内側\n見たとおりに印刷される" : "RGBの内側、CMYKの外側\n最も近い印刷可能な色で印刷される"; }
    }
    return '';
  },
});
