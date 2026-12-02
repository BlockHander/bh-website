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
hasil kerja ${t.k + 1} daripada ${M.DELIV.length} · topik ${d.topic}`; }
      case 'fit': return `melayani: ${M.GROUPS[0].k}
masalah: ${M.GROUPS[0].need}`;
      case 'value': return `harga ${$(M.VAL.price)} − kos ${$(M.VAL.cost)} = ${$(M.CAPTURE)} ditawan
nilai ${$(M.VAL.worth)} − harga ${$(M.VAL.price)} = ${$(M.KEEP)} kepada pelanggan`;
      case 'market': { const g = M.mktG(c), a = M.ASKS.map(x => M.quote(x, c)), o = M.OFFERS.map(x => M.quote(x, c)); return `harga mohon terendah ${$(+Math.min(...a).toFixed(2))} · tawaran tertinggi ${$(+Math.max(...o).toFixed(2))}
${g > 0.99 ? `berdagang pada ${$(M.PRICE)}` : "belum ada urus niaga"}`; }
      case 'compete': { const m = M.MARKETS[M.mktNow(c).k]; return `${m.k}: ${m.eg}
firma baharu ${m.entry}`; }
      case 'pestel': { const p = M.PESTEL[M.pestelNow(c).k]; return `${p.f}: ${p.s > 0 ? "satu peluang" : "satu ancaman"}\n${p.ex}`; }
      case 'score': { const r = M.SCORES[M.scoreNow(c).k]; return `${r.f}: ${M.TOWNS[0]} ${sgn(r.a)}, ${M.TOWNS[1]} ${sgn(r.b)}
jumlah ${sgn(M.TOTAL[0])} dan ${sgn(M.TOTAL[1])}`; }
      case 'risk': { const k = M.CASES[M.caseNow(c).k]; return `${k.units} botol × ${$(M.MARGIN)} = ${$(k.units * M.MARGIN)} berbanding ${$(M.FIXED)}
${M.result(k.units) >= 0 ? 'profit' : 'loss'} ${$(Math.abs(M.result(k.units)))} · ${M.COVER} botol untuk menampung pelancaran`; }
      case 'design': { const i = Math.min(Math.floor(M.stageAt(c)), M.STAGES.length - 1); return `peringkat: ${M.STAGES[i]}
bocor ${pc(M.share(M.INTERVIEW))} (ambang ${pc(M.INTERVIEW.bar)}) · akan membeli ${pc(M.share(M.MVP))} (ambang ${pc(M.MVP.bar)})`; }
      case 'values': { const o = M.OPPS[M.oppNow(c).k]; return `${o.k}\n${o.uses >= 0 ? `kejar: bersandarkan ${M.COMPETENCIES[o.uses]}` : "lepaskan: tiada kecekapan yang sepadan"}`; }
      case 'goals': { const t = M.orgNow(c), o = M.ORGS[t.k]; return `${o.k}: ${$(o.rev)} − ${$(o.cost)} = ${$(M.PROFIT[t.k])}
kepada ${o.to}`; }
      case 'ethics': { const t = M.optNow(c); return `${M.OPTIONS[t.k].k}\ntotal ${sgn(M.NET[t.k])}`; }
      case 'forms': { const f = M.FORMS[M.formNow(c).k]; return `${f.k}: ${f.control}\n${f.shield ? "liabiliti terhad" : "bertanggungan peribadi atas hutangnya"}`; }
      case 'org': { const d = M.DEPTS[M.deptNow(c).k]; return `${d.k}\n${d.does}`; }
      case 'make': return M.MAKE.map(m => `${m.k}: ${m.per.toLocaleString('en-US')} sehari pada ${$(m.cost)}`).join('\n');
      case 'chain': { const p = M.parcelAt(c), at = M.CHAIN[Math.min(Math.round(p.s), M.CHAIN.length - 1)]; return `at: ${at}${p.held ? ' (held)' : ''}\n${p.k ? `${M.TRANSIT + M.DELAY.days} hari, terganggu` : `${M.TRANSIT} hari dari pintu ke pintu`}`; }
    }
    return '';
  },
});
