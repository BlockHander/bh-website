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
点 → 線 → 形 → 明度`;
      case 'vocab': { const e = M.ELEMENTS[M.cycle(s, 'vocab', M.ELEMENTS.length).k]; return `${e.name}：${e.is}
要素 ${M.ELEMENTS.length} · 原理 ${M.PRINCIPLES.length}`; }
      case 'point': { const u = M.U(s, 'point'); return `列：${M.ROW_N} のうち ${M.rowShown(u)} の点 · 点描：${M.STIP.n} のうち ${M.stipShown(u)} の点
面積あたりの点が多いほど、調子が暗くなる`; }
      case 'lines': { const l = M.LINES[M.cycle(s, 'lines', M.LINES.length).k]; return `${l.name}\n${l.is}`; }
      case 'weight': { const u = M.U(s, 'weight'), x = M.penAt(u), a = M.angleAt(u); return `筆圧 ${pc(M.pressure(x))}：半幅 ${M.weightAt(x).toFixed(2)}
${Math.round(a)}° の線：${M.dirOf(a)}`; }
      case 'shape': { const m = M.organicAt(M.U(s, 'shape')); return `幾何学的から有機的への ${pc(m)}
変わるのは縁だけ`; }
      case 'posneg': return M.liftAt(M.U(s, 'posneg')) > 0.5 ? "ポジティブな形を持ち上げた\n残ったネガティブな形も形である" : "ポジティブな形とネガティブな形は\nすべての縁を共有している";
      case 'layers': return M.spreadAt(M.U(s, 'layers')) > 0.5 ? `${M.LAYERS.length} つの面を引き離した状態
前の面が中の面を、中の面が奥の面を覆う` : `${M.LAYERS.length} つの面を平らに押しつぶした状態
画面は1つ`;
      case 'form': { const t = M.lightAt(M.U(s, 'form')); return `光は${t > 95 ? "左上" : t < 85 ? "右上" : 'above'}から
明度：段階 ${M.SPHERE.highlight} から ${M.SPHERE['cast shadow']}`; }
      case 'value': { const g = Math.round(M.groundAt(M.U(s, 'value'))), c = Math.abs(g - M.CONTRAST.fig); return `図は段階 ${M.CONTRAST.fig} · 地は段階 ${g}
差：スケール上で ${c} 段階`; }
      case 'key': { const k = M.cycle(s, 'key', M.KEYS.length).k, [a, b] = M.rangeOf(k); return `${M.KEYS[k].name}
${M.STEPS}段階のうち段階 ${a}–${b}`; }
      case 'texture': { const t = M.tipAt(M.U(s, 'texture')), k = Math.min(Math.floor(t * 3), 2); return `${M.TEXTURE[k].name}\n${M.TEXTURE[k].felt ? "触れて分かる：表面が実際に盛り上がっている" : "見えるが触れて分からない：表面は平ら"}`; }
      case 'space': return M.deepAt(M.U(s, 'space')) > 0.5 ? `深い空間
手がかり：${M.CUES.join(', ')}` : "浅い空間\n奥行きの手がかりなし：形は表面の上にある";
      case 'trans': return `前の面 ${pc(M.opAt(M.U(s, 'trans')))} 不透明
フィルム：1枚 ${pc(M.cover(1))}、2枚 ${pc(M.cover(2))}、3枚 ${pc(M.cover(3))}`;
      case 'time': return `コマ ${M.cycle(s, 'time', M.FRAMES).k + 1}（全 ${M.FRAMES}）
暗示された動き：薄れていく反復が ${M.GHOSTS}`;
    }
    return '';
  },
});
