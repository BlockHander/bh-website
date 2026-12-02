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
      case 'round': return `觀者在形體周圍 ${Math.round(M.viewAz(M.U(s, 'round')))}° 處
浮雕：只能從正面看`;
      case 'line': { const l = M.lineU(M.U(s, 'line')); return `實際的線：鐵絲已畫出 ${pc(l.head - l.tail)}
隱含的線：眼睛連起 ${M.LINE.beads} 顆珠子`; }
      case 'plane': { const u = M.U(s, 'plane'); return `摺疊：沿摺痕 ${Math.round(M.foldDeg(u))}°
開槽：已嵌合 ${pc(M.slotU(u))} 處`; }
      case 'form': return `圍出的體積：${M.FORM_VOL.toLocaleString('en-US')} cm³ 中的 ${Math.round(M.FORM_VOL * M.formFill(M.U(s, 'form'))).toLocaleString('en-US')}`;
      case 'mass': { const z = M.cutZ(M.clk(s, 'mass')); return `切入 ${Math.round(z)} cm：實心 100%，框架 ${pc(M.frameSection(z))} 的材料
框架共 ${M.FRAME_VOL} cm³，為實心的 ${pc(M.FRAME_SHARE)}`; }
      case 'space': { const w = M.voidW(M.U(s, 'space')); return `${M.SPACE.side} cm 方塊中的 ${w.toFixed(1)} cm 見方空洞
正面的實體 ${pc(1 - M.voidShare(w))}，虛空 ${pc(M.voidShare(w))}`; }
      case 'layer': { const k = M.layersDown(M.U(s, 'layer')); return `${k} 層，共 ${M.LAYER.n} 層 · 高 ${k * M.LAYER.th} mm`; }
      case 'texture': { const x = M.stylusX(M.clk(s, 'texture')); return `觸針前進 ${Math.round(x)} mm：高 ${M.texH(x).toFixed(1)} mm
${x < M.TEX_W ? "實際質感：毛氈" : "隱含質感：只能用看的"}`; }
      case 'value': { const a = Math.round(M.faceAz(M.clk(s, 'value'))); return `A 面與光源夾 ${M.faceOff(a)}°：明度 ${pc(M.faceValue(a))}
固有色不變`; }
      case 'opacity': { const o = M.wallOpacity(M.clk(s, 'opacity')); return `壁面不透明度 ${pc(o)}
${M.opaWord(o)}`; }
      case 'time': return `風葉：每 ${M.TIME.vane} s 轉一圈
冰塊：剩下 ${pc(M.iceLeft(M.U(s, 'time')))}`;
      case 'sampler': { const k = M.sampleAt(s); return `${M.ELEMENTS.length} 中的 ${k + 1}：${M.ELEMENTS[k]}`; }
    }
    return '';
  },
});
