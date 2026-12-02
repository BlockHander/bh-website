// Chapter 1: the elements of 3-D design, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const { pc } = M;

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'round': return `观众在绕形体${Math.round(M.viewAz(M.U(s, 'round')))}°处
浮雕：只能从正面看`;
      case 'line': { const l = M.lineU(M.U(s, 'line')); return `实际线：金属丝已画出${pc(l.head - l.tail)}
暗示线：眼睛连起${M.LINE.beads}颗小珠`; }
      case 'plane': { const u = M.U(s, 'plane'); return `折叠：沿折痕${Math.round(M.foldDeg(u))}°
插槽：已插合${pc(M.slotU(u))}`; }
      case 'form': return `围合的体积：${Math.round(M.FORM_VOL * M.formFill(M.U(s, 'form'))).toLocaleString('en-US')} / ${M.FORM_VOL.toLocaleString('en-US')} cm³`;
      case 'mass': { const z = M.cutZ(M.clk(s, 'mass')); return `切入${Math.round(z)} cm：实心100%，框架材料${pc(M.frameSection(z))}
框架共${M.FRAME_VOL} cm³，占实心的${pc(M.FRAME_SHARE)}`; }
      case 'space': { const w = M.voidW(M.U(s, 'space')); return `在${M.SPACE.side} cm的方块中有边长${w.toFixed(1)} cm的方形空洞
实空间${pc(1 - M.voidShare(w))} · 虚空间${pc(M.voidShare(w))}（占正面）`; }
      case 'layer': { const k = M.layersDown(M.U(s, 'layer')); return `${k} / ${M.LAYER.n}层 · 高${k * M.LAYER.th} mm`; }
      case 'texture': { const x = M.stylusX(M.clk(s, 'texture')); return `触针前进${Math.round(x)} mm：高${M.texH(x).toFixed(1)} mm
${x < M.TEX_W ? "实际肌理：触感" : "暗示肌理：只是看上去"}`; }
      case 'value': { const a = Math.round(M.faceAz(M.clk(s, 'value'))); return `A面距光源${M.faceOff(a)}°：明度${pc(M.faceValue(a))}
固有色不变`; }
      case 'opacity': { const o = M.wallOpacity(M.clk(s, 'opacity')); return `壁${pc(o)}不透明
${M.opaWord(o)}`; }
      case 'time': return `叶片：每${M.TIME.vane} s转一圈
冰：剩${pc(M.iceLeft(M.U(s, 'time')))}`;
      case 'sampler': { const k = M.sampleAt(s); return `${M.ELEMENTS.length} 个中的 ${k + 1} 个：${M.ELEMENTS[k]}`; }
    }
    return '';
  },
});
