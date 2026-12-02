// Chapter 6: global contexts, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 6, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'map': { const p = M.STOPS[M.stopNow(M.U(s, 'map'))]; return `der Rhein · ${M.COUNTRIES} negara
${p.de}: ${p.en}`; }
      case 'report': { const p = M.reportU(M.U(s, 'report')), k = p.b > 0.02 && p.back < 0.5 ? 1 : 0; return `${M.PASSES[k].name}\n${M.PASSES[k].listen}`; }
      case 'bike': { const r = M.SHARE.find(x => !x.route); return `dengan rute: porsinya lebih dari dua kali lipat
${r.area}, tanpa rute: ${r.before}% → ${r.after}%`; }
      case 'link': { const t = M.linkU(M.U(s, 'link')), n = t.filter(v => v > 0.9).length; return `${n} dari ${M.LINKS.length} klaim dikaitkan dengan bagan
kedua sumber, satu kesimpulan`; }
      case 'context': { const p = M.contextU(M.U(s, 'context')); return p.guess > 0.5 && p.back < 0.5 ? `Trockenheit = ${M.CONTEXT.en}
${M.CONTEXT.parts.join(' + ')}` : "sebuah kata yang tidak dikenal\nbaca kata-kata di sekitarnya"; }
      case 'real': return M.realU(M.U(s, 'real')).go > 0.5 ? `${M.REAL.de}
wenn: kata kerja di akhir · klausa utama: kata kerja di awal` : `${M.REAL.plainDe}
dua klausa sederhana`;
      case 'hypo': { const h = M.hypoU(M.U(s, 'hypo')).go > 0.5; return h ? `${M.HYPO.hypoDe}
hipotetis: sekarang tidak demikian` : `${M.HYPO.realDe}
nyata: mungkin terjadi`; }
      case 'gen': { const g = M.GEN[M.turn(s, 'gen', M.GEN.length).k]; return `${g.prep} ${g.gen.join(' ')}\n${g.en} · ${g.g}`; }
      case 'conn': { const p = M.connU(M.U(s, 'conn')), r = p.b > 0.5 ? 1 : 0, c = M.CONN[r], on = (r ? p.b : p.a) > 0.5 && p.back < 0.5; return `${on ? c.bDe : c.aDe}\n${on ? c.rule : `${c.from}: urutan kata tetap`}`; }
      case 'sources': return `${M.SOURCES.length} sumber: Hörtext, Artikel, Infografik
pakai ketiganya untuk 2 poin`;
      case 'claims': return `${M.CLAIMS.length} klaim, masing-masing dengan buktinya
yang ketiga mengakui, lalu menjawab`;
      case 'essay': { const f = M.essayU(M.U(s, 'essay')), k = f.reduce((a, v, i) => v > 0.5 ? i : a, -1); return `${M.PARAS.length} paragraphs\n${k < 0 ? "tumpukan" : M.PARAS[k].name}`; }
      case 'rubric': { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return `${r.row} · ${r.name}: ${r.pts} dari ${M.TOTAL}
${r.need}`; }
      case 'timing': { const m = M.timingAt(M.U(s, 'timing')); let a = 0; const p = M.PLAN.find(x => (a += x.min) > m) ?? M.PLAN.at(-1); return `menit ${Math.floor(m)} dari ${M.MINUTES}
${p.name}`; }
    }
    return '';
  },
});
