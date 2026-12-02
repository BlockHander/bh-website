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
      case 'checks': { const c = M.CHECKS[M.checkAt(s).k]; return `${c.name}: ${c.from === 'congress' ? "Kongres" : c.from === 'pres' ? 'president' : c.from === 'court' ? "Mahkamah" : c.from === 'house' ? "DPR" : "Senat"} → ${c.to === 'congress' ? "Kongres" : c.to === 'pres' ? 'president' : "Mahkamah"}
membutuhkan ${c.vote}`; }
      case 'contract': return M.contractStep(M.U(s, 'contract'));
      case 'models': return "pengaruh → kebijakan\ndari semua orang · dari kelompok · dari segelintir orang";
      case 'fac': { const w = M.facW(M.U(s, 'fac')), sz = M.facSizes(w); return `${sz.reduce((a, b) => a + b)} orang, ${sz.filter(n => n > 0).length} faksi
faksi itu: ${M.FAC.large[0]} orang, ${pc(M.facShare(w))}${M.facShare(w) > 0.5 ? ", suatu mayoritas" : ''}`; }
      case 'articles': { const u = M.U(s, 'articles'); return `amendemen: ${M.artYes(u)} dari ${M.artVoted(u)} pemberi suara setuju
membutuhkan seluruh ${M.ART.need}`; }
      case 'compromise': return `DPR ${M.HOUSE0} kursi, menurut jumlah penduduk
Senat ${M.SENATE0} kursi, dua per negara bagian`;
      case 'ratify': { const u = M.U(s, 'ratify'), k = M.ratCount(u); return `${k} dari 13 meratifikasi${k ? `: ${M.STATES[k - 1].name}, ${M.dateStr(M.STATES[k - 1].date)}` : ''}
${k >= M.NEED ? "secara efektif di antara mereka" : `${M.NEED} needed`}`; }
      case 'amend': { const a = M.amendU(M.U(s, 'amend')); return `diusulkan: ⅔ dari kedua majelis
diratifikasi oleh ${a.states} dari ${M.NEED_STATES} negara bagian yang dibutuhkan (¾ dari ${M.AMEND.states})`; }
      case 'levels': return `eksklusif ${M.POWERS.exclusive.length} · konkuren ${M.POWERS.concurrent.length} · tersisa ${M.POWERS.reserved.length}
(contoh, bukan daftar lengkap)`;
      case 'grants': { const g = M.GRANTS[M.grantAt(s).k]; return `${g.name}\n${g.text}`; }
      case 'implied': return `McCulloch v. Maryland, ${M.MCC.year}, ${M.MCC.vote}
bank dinyatakan sah; pajak negara bagian dibatalkan`;
      case 'commerce': { const c = M.COM[M.comAt(s).k]; return `${c.case}, ${c.year}, ${c.vote}\n${c.holds ? 'upheld' : "dibatalkan"}`; }
      case 'cake': return M.cakeW(M.U(s, 'cake')) < 0.5 ? "federalisme dual: kue lapis" : "federalisme kooperatif: kue marmer";
    }
    return '';
  },
});
