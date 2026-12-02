// Chapter 4: composition and space, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`, f = M.f;
const now = q => q.go > 0.5 ? q.next : q.k;

startBook({
  no: 4, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'thirds': { const p = M.FOCAL[now(M.cycle(s, 'thirds', M.FOCAL.length))]; return `초점 가로 ${f(p.at[0], 2)}, 세로 ${f(p.at[1], 2)}
수평선 높이 ${f(M.horizonOf(p), 2)}`; }
      case 'format': { const F = M.FORMATS[now(M.cycle(s, 'format', M.FORMATS.length, 0.7))]; return `${F.name}: 가로 ÷ 세로 = ${f(M.ratioOf(F), 3)}
같은 면적, ${M.FMT_AREA} 단위²`; }
      case 'crop': { const C = M.CROPS[now(M.cycle(s, 'crop', M.CROPS.length))]; return `자르기 ${C.w} × ${C.h} (${f(C.w / C.h, 2)})
주제가 차지하는 비율 ${pc(M.subjShare(C))}`; }
      case 'golden': { const q = M.SQUARES[M.cycle(s, 'golden', M.GOLD.n).k]; return `정사각형 한 변 ${f(q.s, 3)}
남은 직사각형마다: ${f(M.PHI, 3)} 대 1`; }
      case 'grid': { const L = M.LAYOUTS[now(M.cycle(s, 'grid', M.LAYOUTS.length, 0.7))], n = L.img[1]; return `이미지 ${n}단: ${n} × ${M.COL} + ${n - 1} × ${M.PAGE.gut} = ${M.spanW(n)} in
단 ${M.COL} in · 거터 ${M.PAGE.gut} in`; }
      case 'weight': { const d = M.dAt(M.clk(s, 'weight')), m = M.weightOf(M.RIGHT) * d; return `왼쪽 ${M.weightOf(M.LEFT)} × ${M.LEFT.d} = ${M.MOM_L}
오른쪽 ${M.weightOf(M.RIGHT)} × ${f(d, 2)} = ${f(m, 1)} (가상의 규칙)`; }
      case 'path': { const p = M.pathAt(M.clk(s, 'path')), k = p.move > 0.5 ? p.next : p.k; return `${k + 1}. ${M.STOPS[k].name}\n${M.STOPS[k].why}`; }
      case 'negative': { const g = M.gapAt(M.clk(s, 'negative')); return `틈 ${f(g, 2)}: 도형 ${pc(M.posShare(g))}, 공간 ${pc(1 - M.posShare(g))}`; }
      case 'depth': { const on = M.cuesAt(M.U(s, 'depth')), l = M.CUES.filter(q => on[q.key] > 0.5).map(q => q.name); return `단서: ${l.length ? l.join(', ') : 'none'}
가장 먼 도형은 가장 가까운 도형의 ${f(M.scaleOf(M.DEPTH.n - 1), 2)} 크기`; }
      case 'onept': { const c = M.oneAt(M.clk(s, 'onept')), o = M.showsOf(c.x, c.y, M.ONE.box[0], M.ONE.box[1], M.ONE.hz); return `상자 ${o.top ? 'below' : o.bottom ? 'above' : 'on'} 눈높이, 소실점의 ${c.x < 0 ? 'left' : 'right'}
뒤쪽 면 × ${M.ONE.k} 소실점 방향`; }
      case 'twopt': { const c = M.twoAt(M.clk(s, 'twopt')); return `앞쪽 모서리 ${c.y + M.TWO.edge < M.TWO.hz ? 'below' : c.y > M.TWO.hz ? 'above' : 'across'} 눈높이
소실점 간격 ${2 * M.TWO.vp} 단위`; }
      case 'fore': { const t = M.tiltOf(M.clk(s, 'fore')); return `기울기 ${Math.round(t)}°: cos θ = ${f(M.shortOf(t), 2)}
${M.CARD.h} 단위 중 ${f(M.CARD.h * M.shortOf(t), 2)} 단위로 그려짐`; }
      case 'view': { const v = M.viewAt(s); return `눈이 지면에서 ${f(v.eye, 1)} m 위
${M.VIEWS[now(v)].note}`; }
      case 'thumbs': { const k = now(M.thumbAt(s)); return `썸네일 ${M.THUMBS.length}개 중 ${k + 1}번째
${M.THUMBS[k].name}`; }
    }
    return '';
  },
});
