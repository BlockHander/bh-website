// Chapter 1: foundations of American democracy, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${Math.round(100 * x)}%`;

startBook({
  no: 1, PAGES, PLATES, equations: false,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'checks': { const c = M.CHECKS[M.checkAt(s).k]; return `${c.name}: ${c.from === 'congress' ? "Kongres" : c.from === 'pres' ? 'president' : c.from === 'court' ? "Mahkamah" : c.from === 'house' ? "Dewan Perwakilan" : "Senat"} → ${c.to === 'congress' ? "Kongres" : c.to === 'pres' ? 'president' : "Mahkamah"}
memerlukan ${c.vote}`; }
      case 'contract': return M.contractStep(M.U(s, 'contract'));
      case 'models': return "pengaruh → dasar\ndaripada semua orang · daripada kumpulan · daripada segelintir";
      case 'fac': { const w = M.facW(M.U(s, 'fac')), sz = M.facSizes(w); return `${sz.reduce((a, b) => a + b)} orang, ${sz.filter(n => n > 0).length} puak
puak itu: ${M.FAC.large[0]} orang, ${pc(M.facShare(w))}${M.facShare(w) > 0.5 ? ", majoriti" : ''}`; }
      case 'articles': { const u = M.U(s, 'articles'); return `pindaan: ${M.artYes(u)} daripada ${M.artVoted(u)} yang mengundi bersetuju
memerlukan semua ${M.ART.need}`; }
      case 'compromise': return `House ${M.HOUSE0} kerusi, mengikut penduduk
Senate ${M.SENATE0} kerusi, dua bagi setiap negeri`;
      case 'ratify': { const u = M.U(s, 'ratify'), k = M.ratCount(u); return `${k} daripada 13 meratifikasi${k ? `: ${M.STATES[k - 1].name}, ${M.dateStr(M.STATES[k - 1].date)}` : ''}
${k >= M.NEED ? "berkuat kuasa antara mereka" : `${M.NEED} needed`}`; }
      case 'amend': { const a = M.amendU(M.U(s, 'amend')); return `dicadangkan: ⅔ daripada kedua-dua dewan
diratifikasi oleh ${a.states} daripada ${M.NEED_STATES} negeri diperlukan (¾ daripada ${M.AMEND.states})`; }
      case 'levels': return `eksklusif ${M.POWERS.exclusive.length} · serentak ${M.POWERS.concurrent.length} · simpanan ${M.POWERS.reserved.length}
(contoh, bukan senarai lengkap)`;
      case 'grants': { const g = M.GRANTS[M.grantAt(s).k]; return `${g.name}\n${g.text}`; }
      case 'implied': return `McCulloch v. Maryland, ${M.MCC.year}, ${M.MCC.vote}
bank disahkan; cukai negeri dibatalkan`;
      case 'commerce': { const c = M.COM[M.comAt(s).k]; return `${c.case}, ${c.year}, ${c.vote}\n${c.holds ? 'upheld' : "dibatalkan"}`; }
      case 'cake': return M.cakeW(M.U(s, 'cake')) < 0.5 ? "federalisme dwi: kek lapis" : "federalisme kerjasama: kek marmar";
    }
    return '';
  },
});
