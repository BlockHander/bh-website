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
      case 'round': return `鑑賞者の位置：立体のまわり${Math.round(M.viewAz(M.U(s, 'round')))}°
レリーフ：正面からのみ見える`;
      case 'line': { const l = M.lineU(M.U(s, 'line')); return `実際の線：針金の${pc(l.head - l.tail)}を描画
暗示された線：目がつなぐ玉${M.LINE.beads}個`; }
      case 'plane': { const u = M.U(s, 'plane'); return `折り：折り目に沿って${Math.round(M.foldDeg(u))}°
スロット：${pc(M.slotU(u))}か所がはまっている`; }
      case 'form': return `囲まれたボリューム：${M.FORM_VOL.toLocaleString('en-US')} cm³のうち${Math.round(M.FORM_VOL * M.formFill(M.U(s, 'form'))).toLocaleString('en-US')}`;
      case 'mass': { const z = M.cutZ(M.clk(s, 'mass')); return `奥行き${Math.round(z)} cmまで切断：中実は100%、枠は${pc(M.frameSection(z))}の材料
枠の総量：${M.FRAME_VOL} cm³、中実の${pc(M.FRAME_SHARE)}`; }
      case 'space': { const w = M.voidW(M.U(s, 'space')); return `${M.SPACE.side} cm四方のブロックに${w.toFixed(1)} cm四方の空洞
占める空間${pc(1 - M.voidShare(w))}・占めない空間${pc(M.voidShare(w))}（正面）`; }
      case 'layer': { const k = M.layersDown(M.U(s, 'layer')); return `${M.LAYER.n}層のうち${k}層・高さ${k * M.LAYER.th} mm`; }
      case 'texture': { const x = M.stylusX(M.clk(s, 'texture')); return `針は${Math.round(x)} mm進んだ位置：高さ${M.texH(x).toFixed(1)} mm
${x < M.TEX_W ? "実際の質感：手で感じられる" : "暗示された質感：見た目だけ"}`; }
      case 'value': { const a = Math.round(M.faceAz(M.clk(s, 'value'))); return `面Aは光から${M.faceOff(a)}°：明度${pc(M.faceValue(a))}
固有色は変わらない`; }
      case 'opacity': { const o = M.wallOpacity(M.clk(s, 'opacity')); return `壁の不透明度${pc(o)}
${M.opaWord(o)}`; }
      case 'time': return `羽根：${M.TIME.vane}秒で一回転
氷：${pc(M.iceLeft(M.U(s, 'time')))}が残っている`;
      case 'sampler': { const k = M.sampleAt(s); return `${M.ELEMENTS.length}中${k + 1}：${M.ELEMENTS[k]}`; }
    }
    return '';
  },
});
