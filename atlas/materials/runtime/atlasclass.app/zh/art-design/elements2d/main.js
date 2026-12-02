// Chapter 1: the elements of 2-D design, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'intro': return `${M.introStage(M.U(s, 'intro'))}
点 → 线 → 形状 → 明度`;
      case 'vocab': { const e = M.ELEMENTS[M.cycle(s, 'vocab', M.ELEMENTS.length).k]; return `${e.name}：${e.is}
${M.ELEMENTS.length} 个要素 · ${M.PRINCIPLES.length} 个原则`; }
      case 'point': { const u = M.U(s, 'point'); return `一排：${M.rowShown(u)} / ${M.ROW_N} 个点 · 点刻：${M.stipShown(u)} / ${M.STIP.n} 个点
一个区域里的点越多：色调越深`; }
      case 'lines': { const l = M.LINES[M.cycle(s, 'lines', M.LINES.length).k]; return `${l.name}\n${l.is}`; }
      case 'weight': { const u = M.U(s, 'weight'), x = M.penAt(u), a = M.angleAt(u); return `压力 ${pc(M.pressure(x))}：半宽 ${M.weightAt(x).toFixed(2)}
线条在 ${Math.round(a)}°：${M.dirOf(a)}`; }
      case 'shape': { const m = M.organicAt(M.U(s, 'shape')); return `从几何形到有机形走了 ${pc(m)}
只有边缘在变`; }
      case 'posneg': return M.liftAt(M.U(s, 'posneg')) > 0.5 ? "正形被抬出\n剩下的负形：也是一个形状" : "正形和负形\n共用每一条边";
      case 'layers': return M.spreadAt(M.U(s, 'layers')) > 0.5 ? `${M.LAYERS.length} 个平面，被拉开
前面盖住中间，中间盖住后面` : `${M.LAYERS.length} 个平面，被压平
一个画面平面`;
      case 'form': { const t = M.lightAt(M.U(s, 'form')); return `光来自${t > 95 ? "左上方" : t < 85 ? "右上方" : 'above'}
明度：第 ${M.SPHERE.highlight} 到第 ${M.SPHERE['cast shadow']} 级`; }
      case 'value': { const g = Math.round(M.groundAt(M.U(s, 'value'))), c = Math.abs(g - M.CONTRAST.fig); return `图形第 ${M.CONTRAST.fig} 级 · 底色第 ${g} 级
相差：色阶上 ${c} 级`; }
      case 'key': { const k = M.cycle(s, 'key', M.KEYS.length).k, [a, b] = M.rangeOf(k); return `${M.KEYS[k].name}
第 ${a}–${b} 级，共 ${M.STEPS} 级`; }
      case 'texture': { const t = M.tipAt(M.U(s, 'texture')), k = Math.min(Math.floor(t * 3), 2); return `${M.TEXTURE[k].name}\n${M.TEXTURE[k].felt ? "摸得到：表面真的凸起" : "看得到，摸不到：表面是平的"}`; }
      case 'space': return M.deepAt(M.U(s, 'space')) > 0.5 ? `深空间
线索：${M.CUES.join(', ')}` : "浅空间\n没有深度线索：形状贴在表面上";
      case 'trans': return `前面的平面 ${pc(M.opAt(M.U(s, 'trans')))} 不透明
薄膜：1 层 ${pc(M.cover(1))}，2 层 ${pc(M.cover(2))}，3 层 ${pc(M.cover(3))}`;
      case 'time': return `第 ${M.cycle(s, 'time', M.FRAMES).k + 1} 格，共 ${M.FRAMES} 格
暗示运动：${M.GHOSTS} 个渐隐的重复`;
    }
    return '';
  },
});
