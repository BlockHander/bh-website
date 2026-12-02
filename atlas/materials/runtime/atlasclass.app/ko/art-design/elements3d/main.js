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
      case 'round': return `형태 둘레 ${Math.round(M.viewAz(M.U(s, 'round')))}° 위치의 관람자
부조: 정면에서만 보임`;
      case 'line': { const l = M.lineU(M.U(s, 'line')); return `실제 선: 철사 ${pc(l.head - l.tail)} 그려짐
암시된 선: 눈이 잇는 구슬 ${M.LINE.beads}개`; }
      case 'plane': { const u = M.U(s, 'plane'); return `접힘: 주름선 기준 ${Math.round(M.foldDeg(u))}°
홈: ${pc(M.slotU(u))}개 맞물림`; }
      case 'form': return `둘러싸인 부피: ${M.FORM_VOL.toLocaleString('en-US')} cm³ 중 ${Math.round(M.FORM_VOL * M.formFill(M.U(s, 'form'))).toLocaleString('en-US')}`;
      case 'mass': { const z = M.cutZ(M.clk(s, 'mass')); return `${Math.round(z)} cm 깊이로 자름: 속이 찬 덩어리 100%, 틀 ${pc(M.frameSection(z))} 재료
틀 전체: ${M.FRAME_VOL} cm³, 속이 찬 덩어리의 ${pc(M.FRAME_SHARE)}`; }
      case 'space': { const w = M.voidW(M.U(s, 'space')); return `한 변 ${M.SPACE.side} cm 덩어리에 한 변 ${w.toFixed(1)} cm 빈 공간
정면의 점유 ${pc(1 - M.voidShare(w))} · 비점유 ${pc(M.voidShare(w))}`; }
      case 'layer': { const k = M.layersDown(M.U(s, 'layer')); return `${M.LAYER.n}층 중 ${k}층 · 높이 ${k * M.LAYER.th} mm`; }
      case 'texture': { const x = M.stylusX(M.clk(s, 'texture')); return `바늘 ${Math.round(x)} mm 이동: 높이 ${M.texH(x).toFixed(1)} mm
${x < M.TEX_W ? "실제 질감: 느낄 수 있음" : "암시된 질감: 눈으로만 보임"}`; }
      case 'value': { const a = Math.round(M.faceAz(M.clk(s, 'value'))); return `A면이 빛에서 ${M.faceOff(a)}° 벗어남: 명도 ${pc(M.faceValue(a))}
고유색은 그대로`; }
      case 'opacity': { const o = M.wallOpacity(M.clk(s, 'opacity')); return `벽 ${pc(o)} 불투명
${M.opaWord(o)}`; }
      case 'time': return `날개: ${M.TIME.vane}초에 한 바퀴
얼음: ${pc(M.iceLeft(M.U(s, 'time')))} 남음`;
      case 'sampler': { const k = M.sampleAt(s); return `${M.ELEMENTS.length}개 중 ${k + 1}개: ${M.ELEMENTS[k]}`; }
    }
    return '';
  },
});
