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
      case 'open': return M.openW(M.U(s, 'open')) > 0.5 ? "整理過：一個焦點、一種節奏、一個層次\n同樣的六個形狀" : "散亂：沒有焦點，沒有分組\n同樣的六個形狀";
      case 'unity': { const k = M.uniK(M.U(s, 'unity')); return `${M.UNI_N} 個方塊中有 ${k} 個變化
${M.uniZone(k)}（示意）`; }
      case 'sym': return `對稱：沿軸線鏡像
放射：重複 ${M.RADIAL.n} 次，相隔 ${M.RAD_STEP}°`;
      case 'beam': { const d = M.balD(M.U(s, 'beam')); return `左 ${M.BAL_BIG} × ${M.BAL.bd} = ${M.BAL_ML} · 右 ${M.BAL_SMALL} × ${d.toFixed(1)} = ${M.balMR(d).toFixed(1)}
${M.balSay(d)}（重量以面積計算）`; }
      case 'emph': { const m = M.METHODS[M.cycle(s, 'emph', M.METHODS.length).k]; return `以${m.name}強調
${m.how}`; }
      case 'contrast': { const a = M.cycle(s, 'contrast', M.CONTRASTS.length), c = M.CONTRASTS[a.k], k = M.contrastK(a.u); return `${c.name}的對比：${k < 0.5 ? 'low' : 'high'}
${k < 0.5 ? c.low : c.high}`; }
      case 'pattern': return M.patSay(M.U(s, 'pattern'));
      case 'rhythm': return M.RHYTHMS.map(r => `${r.name}: ${r.how}`).join('\n');
      case 'move': return `眼睛${M.STOPS[M.moveLeg(M.U(s, 'move')) + 1].say}`;
      case 'scale': return `${M.headsAt(M.U(s, 'scale')).toFixed(1)} 個頭高
${M.FORMATS.map(f => `${f.name} ${f.h} × ${f.w} 英寸`).join(' · ')} · 觀者 ${M.VIEWER} 英寸`;
      case 'fg': return `可逆：${M.fgSide(M.U(s, 'fg'))}那一半被讀成圖形
穩定 · 可逆 · 模糊`;
      case 'juxt': return `${pc(M.juxW(M.U(s, 'juxt')))} 散落
連結：一條紅線穿過兩件作品`;
      case 'hier': { const u = M.U(s, 'hier'), l = M.hierLevel(u); return M.hierW(u) < 0.5 ? "九個相同的方塊：沒有層次" : l < 0 ? `${M.LEVELS.length} levels` : `第 ${l + 1} 級，${M.LEVELS[l].name}：${M.LEVELS[l].by}`; }
      case 'group': { const p = M.grpPhase(M.U(s, 'group')); return `${p}\n${M.GRP_SAY[p]}`; }
      case 'closure': return `短線覆蓋圓的 ${pc(M.cloCover(M.U(s, 'closure')))}
眼睛補上空隙，並跟著線走`;
      case 'rowd': { const p = M.PORTS[M.cycle(s, 'rowd', M.PORTS.length).k]; return `作品集 ${p.key}（假設的）：D 列分數 ${M.rowD(p.levels)}
${[4, 3, 2, 1].map(l => `${M.count(p.levels, l)} ${M.SKILL[l]}`).join(' · ')}`; }
    }
    return '';
  },
});
