// Chapter 5: type and image, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;
const neg = v => v < -0.5 ? `−${Math.abs(Math.round(v))}` : `${Math.round(v)}`;
const STOPS = ['headline', 'image', 'subhead', "본문, 첫째 단", "본문, 둘째 단"];

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'poster': return `눈이 머무는 곳: ${STOPS[M.stepper(M.U(s, 'poster'), STOPS.length, 0.55).k]}
가장 크고 굵은 것부터`;
      case 'anatomy': { const a = M.ANAT[M.cycle(s, 'anatomy', M.ANAT.length).k]; return `${a.name}${a.y !== null ? ` (em 단위 ${M.EM.toLocaleString('en-US')} 중 ${neg(a.y)})` : ''}\n${a.text}`; }
      case 'contrast': { const c = M.contrastAt(M.U(s, 'contrast')), k = M.strokes(c.ratio, c.stress); return `${M.STAGES[c.k].name}: 굵은 획 ${k.thick.toFixed(2)}, 가는 획 ${k.thin.toFixed(2)} (${(k.thick / k.thin).toFixed(1)} : 1)
스트레스 수직에서 ${Math.round(c.stress)}°`; }
      case 'classes': { const c = M.CLASSES[M.cycle(s, 'classes', M.CLASSES.length).k]; return `${c.name}: ${c.eg}
용도: ${c.use}`; }
      case 'hier': { const h = M.hierAt(M.U(s, 'hier')); return M.LEVELS.slice(0, 3).map(l => { const n = M.levelNow(l, h); return `${l.name.toLowerCase()} ${Math.round(n.pt)} pt, ${Math.round(n.wt)}`; }).join(' · ') + `\n${h < 0.15 ? "위계 없음" : h > 0.85 ? "뚜렷한 3단계" : "단계가 갈라지는 중"}`; }
      case 'spacing': { const u = M.U(s, 'spacing'), p = M.phaseOf(u);
        return p === 'kern' ? `커닝 ${M.KERN.pair}: ${neg(M.kernAt(u))} / 1,000 em
한 쌍만` : p === 'track' ? `트래킹 “${M.TRACK.word}”: ${neg(M.trackAt(u))} / 1,000 em
모든 글자 사이에 똑같이` : `행간 ${M.LEAD.size}/${+M.leadAt(u).toFixed(1)}: 글자 크기 ${M.LEAD.size} pt, 기준선에서 기준선까지 ${+M.leadAt(u).toFixed(1)} pt
${M.LEAD.size}/${M.LEAD.steps[1]}은 자동값(${pc(M.LEAD.auto)})`; }
      case 'grid': { const st = M.stepper(M.U(s, 'grid'), M.ALIGN.length, 0.72); return `${M.ALIGN[st.t < 0.5 ? st.k : st.next].name}
${M.PAGE.cols}단, 단 너비 ${M.COL} pt, 단 사이 ${M.PAGE.gutter} pt, 여백 ${M.PAGE.margin} pt`; }
      case 'read': { const m = M.measureAt(M.U(s, 'read')); return `행 길이 ${m}자: ${M.flow(m).length}줄
${M.inBand(m) ? 'within' : 'outside'} ${M.MEASURE.lo}–${M.MEASURE.hi}`; }
      case 'textimg': { const st = M.stepper(M.U(s, 'textimg'), M.MODES.length, 0.7), m = M.MODES[st.t < 0.5 ? st.k : st.next]; return `${m.name}\n${m.text}`; }
      case 'exposure': { const [j, k, iso] = M.EXPSEQ[M.expAt(M.U(s, 'exposure')).k]; return `f/${M.F_MARK[j]} · ${M.T_MARK[k]} s · ISO ${iso}
ISO 100에서 EV ${M.EV(j, k) - Math.log2(iso / 100)}과 같은 노출`; }
      case 'dof': { const [f, N] = M.DOFSEQ[M.dofAt(M.U(s, 'dof')).k], z = M.dof(f, N); return `f/${N}에서 ${f} mm, ${M.LENS.s / 1000} m에 초점: ${(z.near / 1000).toFixed(2)} m에서 ${z.far === Infinity ? 'infinity' : `${(z.far / 1000).toFixed(2)} m`}까지 선명
화각 ${M.aov(f).toFixed(1)}°`; }
      case 'raster': return `확대 ${pc(M.zoomAt(M.U(s, 'raster')))}
래스터: 같은 ${M.PX.n ** 2}개의 화소가 더 커짐 · 벡터: 선명하게 다시 그려짐`;
      case 'res': { const p = M.PPI[M.resAt(M.U(s, 'res')).k], [w, h] = M.printIn(p); return `${M.IMG.w.toLocaleString('en-US')} × ${M.IMG.h.toLocaleString('en-US')} px, ${p} ppi = ${w} × ${h} 인치
인쇄 크기 = 화소 수 ÷ ppi`; }
      case 'layers': { const e = M.edgeAt(M.U(s, 'layers')); let a = 0; for (let i = 0; i < M.STRIPS; i++) a += M.maskAt((i + 0.5) / M.STRIPS, e); return `사진 레이어 ${pc(a / M.STRIPS)}, 마스크로 드러남
흰색은 드러내고 · 검정은 가리고 · 회색은 일부만`; }
      case 'print': return `${M.printStep(M.U(s, 'print'))}
볼록판, 오목판: 좌우 반전 · 스크린 인쇄: 반전 없음`;
    }
    return '';
  },
});
