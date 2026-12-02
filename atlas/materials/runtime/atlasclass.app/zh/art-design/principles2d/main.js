// Chapter 2: principles of 2-D design, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'open': return M.openW(M.U(s, 'open')) > 0.5 ? "已排布：一个焦点，一种节奏，一个层级\n同样的六个形状" : "散乱：没有焦点，没有分组\n同样的六个形状";
      case 'unity': { const k = M.uniK(M.U(s, 'unity')); return `${M.UNI_N} 块方砖中有 ${k} 块有变化
${M.uniZone(k)}（示意）`; }
      case 'sym': return `对称：沿轴线镜像
放射：重复 ${M.RADIAL.n} 次，相隔 ${M.RAD_STEP}°`;
      case 'beam': { const d = M.balD(M.U(s, 'beam')); return `左 ${M.BAL_BIG} × ${M.BAL.bd} = ${M.BAL_ML} · 右 ${M.BAL_SMALL} × ${d.toFixed(1)} = ${M.balMR(d).toFixed(1)}
${M.balSay(d)}（重量按面积计算）`; }
      case 'emph': { const m = M.METHODS[M.cycle(s, 'emph', M.METHODS.length).k]; return `用${m.name}来强调
${m.how}`; }
      case 'contrast': { const a = M.cycle(s, 'contrast', M.CONTRASTS.length), c = M.CONTRASTS[a.k], k = M.contrastK(a.u); return `${c.name}的对比：${k < 0.5 ? 'low' : 'high'}
${k < 0.5 ? c.low : c.high}`; }
      case 'pattern': return M.patSay(M.U(s, 'pattern'));
      case 'rhythm': return M.RHYTHMS.map(r => `${r.name}: ${r.how}`).join('\n');
      case 'move': return `视线${M.STOPS[M.moveLeg(M.U(s, 'move')) + 1].say}`;
      case 'scale': return `${M.headsAt(M.U(s, 'scale')).toFixed(1)} 头身
${M.FORMATS.map(f => `${f.name} ${f.h} × ${f.w} 英寸`).join(' · ')} · 观者 ${M.VIEWER} 英寸`;
      case 'fg': return `可逆：${M.fgSide(M.U(s, 'fg'))}一半读作图形
稳定 · 可逆 · 模棱两可`;
      case 'juxt': return `${pc(M.juxW(M.U(s, 'juxt')))} 散乱
联系：一条红线穿过两件作品`;
      case 'hier': { const u = M.U(s, 'hier'), l = M.hierLevel(u); return M.hierW(u) < 0.5 ? "九个相等的方块：没有层级" : l < 0 ? `${M.LEVELS.length} levels` : `第 ${l + 1} 级，${M.LEVELS[l].name}：${M.LEVELS[l].by}`; }
      case 'group': { const p = M.grpPhase(M.U(s, 'group')); return `${p}\n${M.GRP_SAY[p]}`; }
      case 'closure': return `短划占圆的 ${pc(M.cloCover(M.U(s, 'closure')))}
眼睛补上空隙并沿着这条线走`;
      case 'rowd': { const p = M.PORTS[M.cycle(s, 'rowd', M.PORTS.length).k]; return `作品集 ${p.key}（假设）：D 行得分 ${M.rowD(p.levels)}
${[4, 3, 2, 1].map(l => `${M.count(p.levels, l)} ${M.SKILL[l]}`).join(' · ')}`; }
    }
    return '';
  },
});
