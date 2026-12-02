// Chapter 1 of AP Business with Personal Finance: businesses, competition, and new ideas (Unit 1), on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const $ = M.usd, pc = v => `${Math.round(100 * v)}%`, sgn = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v);

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    const c = M.clk(s);
    switch (page.scene) {
      case 'canvas': { const t = M.delivNow(s.reduced ? M.CANVAS_STILL : s.c), d = M.DELIV[t.k]; return `${M.CANVAS[d.on]}: ${d.k}
hasil kerja ${t.k + 1} dari ${M.DELIV.length} · topik ${d.topic}`; }
      case 'fit': return `melayani: ${M.GROUPS[0].k}
masalah: ${M.GROUPS[0].need}`;
      case 'value': return `harga ${$(M.VAL.price)} − biaya ${$(M.VAL.cost)} = ${$(M.CAPTURE)} ditangkap
nilai ${$(M.VAL.worth)} − harga ${$(M.VAL.price)} = ${$(M.KEEP)} bagi pelanggan`;
      case 'market': { const g = M.mktG(c), a = M.ASKS.map(x => M.quote(x, c)), o = M.OFFERS.map(x => M.quote(x, c)); return `harga tawaran terendah ${$(+Math.min(...a).toFixed(2))} · penawaran tertinggi ${$(+Math.max(...o).toFixed(2))}
${g > 0.99 ? `bertransaksi pada ${$(M.PRICE)}` : "belum ada transaksi"}`; }
      case 'compete': { const m = M.MARKETS[M.mktNow(c).k]; return `${m.k}: ${m.eg}
perusahaan baru ${m.entry}`; }
      case 'pestel': { const p = M.PESTEL[M.pestelNow(c).k]; return `${p.f}: ${p.s > 0 ? "sebuah peluang" : "sebuah ancaman"}\n${p.ex}`; }
      case 'score': { const r = M.SCORES[M.scoreNow(c).k]; return `${r.f}: ${M.TOWNS[0]} ${sgn(r.a)}, ${M.TOWNS[1]} ${sgn(r.b)}
total ${sgn(M.TOTAL[0])} dan ${sgn(M.TOTAL[1])}`; }
      case 'risk': { const k = M.CASES[M.caseNow(c).k]; return `${k.units} botol × ${$(M.MARGIN)} = ${$(k.units * M.MARGIN)} terhadap ${$(M.FIXED)}
${M.result(k.units) >= 0 ? 'profit' : 'loss'} ${$(Math.abs(M.result(k.units)))} · ${M.COVER} botol untuk menutup biaya peluncuran`; }
      case 'design': { const i = Math.min(Math.floor(M.stageAt(c)), M.STAGES.length - 1); return `tahap: ${M.STAGES[i]}
bocor ${pc(M.share(M.INTERVIEW))} (batang ${pc(M.INTERVIEW.bar)}) · akan membeli ${pc(M.share(M.MVP))} (batang ${pc(M.MVP.bar)})`; }
      case 'values': { const o = M.OPPS[M.oppNow(c).k]; return `${o.k}\n${o.uses >= 0 ? `dikejar: memanfaatkan ${M.COMPETENCIES[o.uses]}` : "dilewatkan: tidak ada kompetensi yang cocok"}`; }
      case 'goals': { const t = M.orgNow(c), o = M.ORGS[t.k]; return `${o.k}: ${$(o.rev)} − ${$(o.cost)} = ${$(M.PROFIT[t.k])}
untuk ${o.to}`; }
      case 'ethics': { const t = M.optNow(c); return `${M.OPTIONS[t.k].k}\ntotal ${sgn(M.NET[t.k])}`; }
      case 'forms': { const f = M.FORMS[M.formNow(c).k]; return `${f.k}: ${f.control}\n${f.shield ? "tanggung jawab terbatas" : "menanggung utangnya secara pribadi"}`; }
      case 'org': { const d = M.DEPTS[M.deptNow(c).k]; return `${d.k}\n${d.does}`; }
      case 'make': return M.MAKE.map(m => `${m.k}: ${m.per.toLocaleString('en-US')} per hari pada ${$(m.cost)}`).join('\n');
      case 'chain': { const p = M.parcelAt(c), at = M.CHAIN[Math.min(Math.round(p.s), M.CHAIN.length - 1)]; return `at: ${at}${p.held ? ' (held)' : ''}\n${p.k ? `${M.TRANSIT + M.DELAY.days} hari, terganggu` : `${M.TRANSIT} hari dari pintu ke pintu`}`; }
    }
    return '';
  },
});
