// Chapter 5: type and image, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;
const neg = v => v < -0.5 ? `−${Math.abs(Math.round(v))}` : `${Math.round(v)}`;
const STOPS = ['headline', 'image', 'subhead', "本文、1列目", "本文、2列目"];

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'poster': return `目が止まる場所: ${STOPS[M.stepper(M.U(s, 'poster'), STOPS.length, 0.55).k]}
いちばん大きく太いものが最初`;
      case 'anatomy': { const a = M.ANAT[M.cycle(s, 'anatomy', M.ANAT.length).k]; return `${a.name}${a.y !== null ? ` (em単位${M.EM.toLocaleString('en-US')}のうち${neg(a.y)})` : ''}\n${a.text}`; }
      case 'contrast': { const c = M.contrastAt(M.U(s, 'contrast')), k = M.strokes(c.ratio, c.stress); return `${M.STAGES[c.k].name}: 太い線${k.thick.toFixed(2)}、細い線${k.thin.toFixed(2)} (${(k.thick / k.thin).toFixed(1)} : 1)
軸は垂直から${Math.round(c.stress)}°傾く`; }
      case 'classes': { const c = M.CLASSES[M.cycle(s, 'classes', M.CLASSES.length).k]; return `${c.name}: ${c.eg}
用途: ${c.use}`; }
      case 'hier': { const h = M.hierAt(M.U(s, 'hier')); return M.LEVELS.slice(0, 3).map(l => { const n = M.levelNow(l, h); return `${l.name.toLowerCase()} ${Math.round(n.pt)} pt, ${Math.round(n.wt)}`; }).join(' · ') + `\n${h < 0.15 ? "ヒエラルキーなし" : h > 0.85 ? "はっきりした3つの段階" : "段階が分かれていく"}`; }
      case 'spacing': { const u = M.U(s, 'spacing'), p = M.phaseOf(u);
        return p === 'kern' ? `${M.KERN.pair}のカーニング: 1,000 em あたり${neg(M.kernAt(u))}
1つの対だけ` : p === 'track' ? `「${M.TRACK.word}」のトラッキング: 1,000 em あたり${neg(M.trackAt(u))}
どの文字の間も同じ` : `リーディング ${M.LEAD.size}/${+M.leadAt(u).toFixed(1)}: 文字${M.LEAD.size} pt、ベースラインからベースラインまで${+M.leadAt(u).toFixed(1)} pt
${M.LEAD.size}/${M.LEAD.steps[1]}は自動(${pc(M.LEAD.auto)})`; }
      case 'grid': { const st = M.stepper(M.U(s, 'grid'), M.ALIGN.length, 0.72); return `${M.ALIGN[st.t < 0.5 ? st.k : st.next].name}
${M.COL} pt の列が${M.PAGE.cols}本、ガター${M.PAGE.gutter} pt、余白${M.PAGE.margin} pt`; }
      case 'read': { const m = M.measureAt(M.U(s, 'read')); return `行長 ${m}文字: ${M.flow(m).length}行
${M.inBand(m) ? 'within' : 'outside'} ${M.MEASURE.lo}–${M.MEASURE.hi}`; }
      case 'textimg': { const st = M.stepper(M.U(s, 'textimg'), M.MODES.length, 0.7), m = M.MODES[st.t < 0.5 ? st.k : st.next]; return `${m.name}\n${m.text}`; }
      case 'exposure': { const [j, k, iso] = M.EXPSEQ[M.expAt(M.U(s, 'exposure')).k]; return `f/${M.F_MARK[j]} · ${M.T_MARK[k]} s · ISO ${iso}
ISO 100 でのEV ${M.EV(j, k) - Math.log2(iso / 100)}と同じ露出`; }
      case 'dof': { const [f, N] = M.DOFSEQ[M.dofAt(M.U(s, 'dof')).k], z = M.dof(f, N); return `${f} mm、f/${N}、${M.LENS.s / 1000} m にピント: ${(z.near / 1000).toFixed(2)} m から${z.far === Infinity ? 'infinity' : `${(z.far / 1000).toFixed(2)} m`}までシャープ
画角${M.aov(f).toFixed(1)}°`; }
      case 'raster': return `拡大率 ${pc(M.zoomAt(M.U(s, 'raster')))}
ラスター: 同じ${M.PX.n ** 2}画素が大きくなるだけ · ベクター: 描き直されてシャープなまま`;
      case 'res': { const p = M.PPI[M.resAt(M.U(s, 'res')).k], [w, h] = M.printIn(p); return `${M.IMG.w.toLocaleString('en-US')} × ${M.IMG.h.toLocaleString('en-US')} px、${p} ppi = ${w} × ${h} in
印刷サイズ = 画素数 ÷ ppi`; }
      case 'layers': { const e = M.edgeAt(M.U(s, 'layers')); let a = 0; for (let i = 0; i < M.STRIPS; i++) a += M.maskAt((i + 0.5) / M.STRIPS, e); return `写真レイヤー${pc(a / M.STRIPS)}がマスクで現れる
白は表示 · 黒は非表示 · 灰色は一部表示`; }
      case 'print': return `${M.printStep(M.U(s, 'print'))}
凸版、凹版: 鏡像 · スクリーン印刷: 鏡像にならない`;
    }
    return '';
  },
});
