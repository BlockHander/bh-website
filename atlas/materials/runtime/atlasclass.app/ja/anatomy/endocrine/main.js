// Chapter 5: hormones and reproduction, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false,
  lookKeys: [], clock0: 1.2,
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'glands': { const g = M.GLANDS[M.cycle(s, 'glands', M.GLANDS.length).k]; return `${g.name}: ${g.makes}\n${g.does}`; }
      case 'receptors': return M.recStep(M.U(s, 'receptors'));
      case 'pituitary': return M.cycle(s, 'pituitary', 2).k ? "下垂体後葉\n視床下部でつくられた ADH とオキシトシンを放出する" : "下垂体前葉\n放出ホルモンが届くと、自分のホルモンをつくる";
      case 'thyroid': { const l = M.levelAt(M.U(s, 'thyroid')); return `T₃ と T₄：${l > 0.5 ? 'high' : 'low'}
${l > 0.5 ? "強いフィードバック：TRH と TSH が減る" : "弱いフィードバック：TRH と TSH が増える"}`; }
      case 'glucose': { const t = M.tGlu(M.U(s, 'glucose')); return `${t.toFixed(1)} 時間で ${Math.round(M.gluAt(t))} mg/dL（説明用）
${M.gluSay(t)}`; }
      case 'adrenal': { const z = M.ZONES[M.cycle(s, 'adrenal', M.ZONES.length).k]; return `${z.name}: ${z.makes}\n${z.does}`; }
      case 'cycle': { const d = M.dayAt(M.U(s, 'cycle')); return `${M.DAYS} 日周期の ${Math.min(Math.floor(d) + 1, M.DAYS)} 日目
${M.phase(d)}`; }
      case 'fert': return `${M.FERT[M.fertAt(M.U(s, 'fert'))]}
${M.CHROMO.gamete} + ${M.CHROMO.gamete} = ${M.CHROMO.zygote} 本の染色体`;
    }
    return '';
  },
});
