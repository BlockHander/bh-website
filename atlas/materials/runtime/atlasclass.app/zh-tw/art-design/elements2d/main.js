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
點 → 線 → 形 → 明度`;
      case 'vocab': { const e = M.ELEMENTS[M.cycle(s, 'vocab', M.ELEMENTS.length).k]; return `${e.name}：${e.is}
${M.ELEMENTS.length} 個元素 · ${M.PRINCIPLES.length} 個原則`; }
      case 'point': { const u = M.U(s, 'point'); return `一排：${M.rowShown(u)}，共 ${M.ROW_N} 個點 · 點描：${M.stipShown(u)}，共 ${M.STIP.n} 個點
一個區域裡的點越多：色調越暗`; }
      case 'lines': { const l = M.LINES[M.cycle(s, 'lines', M.LINES.length).k]; return `${l.name}\n${l.is}`; }
      case 'weight': { const u = M.U(s, 'weight'), x = M.penAt(u), a = M.angleAt(u); return `筆壓 ${pc(M.pressure(x))}：半寬 ${M.weightAt(x).toFixed(2)}
線在 ${Math.round(a)}°：${M.dirOf(a)}`; }
      case 'shape': { const m = M.organicAt(M.U(s, 'shape')); return `從幾何形到有機形走了 ${pc(m)}
只有邊緣改變`; }
      case 'posneg': return M.liftAt(M.U(s, 'posneg')) > 0.5 ? "正形被抬起\n剩下負形：也是一個形狀" : "正形與負形\n共用每一條邊";
      case 'layers': return M.spreadAt(M.U(s, 'layers')) > 0.5 ? `${M.LAYERS.length} 個平面，被拉開
前面蓋住中間，中間蓋住後面` : `${M.LAYERS.length} 個平面，被壓平
一個畫面`;
      case 'form': { const t = M.lightAt(M.U(s, 'form')); return `光來自${t > 95 ? "左上方" : t < 85 ? "右上方" : 'above'}
明度：第 ${M.SPHERE.highlight} 階到第 ${M.SPHERE['cast shadow']} 階`; }
      case 'value': { const g = Math.round(M.groundAt(M.U(s, 'value'))), c = Math.abs(g - M.CONTRAST.fig); return `圖：第 ${M.CONTRAST.fig} 階 · 底：第 ${g} 階
相差：色階上 ${c} 階`; }
      case 'key': { const k = M.cycle(s, 'key', M.KEYS.length).k, [a, b] = M.rangeOf(k); return `${M.KEYS[k].name}
第 ${a}–${b} 階，共 ${M.STEPS} 階`; }
      case 'texture': { const t = M.tipAt(M.U(s, 'texture')), k = Math.min(Math.floor(t * 3), 2); return `${M.TEXTURE[k].name}\n${M.TEXTURE[k].felt ? "摸得到：表面真的有起伏" : "看得到，摸不到：表面是平的"}`; }
      case 'space': return M.deepAt(M.U(s, 'space')) > 0.5 ? `深空間
線索：${M.CUES.join(', ')}` : "淺空間\n沒有深度線索：形狀貼在表面上";
      case 'trans': return `前面的平面 ${pc(M.opAt(M.U(s, 'trans')))} 不透明
薄膜：1 層 ${pc(M.cover(1))}，2 層 ${pc(M.cover(2))}，3 層 ${pc(M.cover(3))}`;
      case 'time': return `第 ${M.cycle(s, 'time', M.FRAMES).k + 1} 格，共 ${M.FRAMES} 格
暗示動態：${M.GHOSTS} 個漸淡的重複影像`;
    }
    return '';
  },
});
