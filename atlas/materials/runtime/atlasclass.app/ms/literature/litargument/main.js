// Chapter 6: literary argument, on the shared book.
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
      case 'arch': return page.lit === 'bare' ? "bukti tanpa ulasan\ntidak menyokong tuntutan" : "tesis ← tuntutan ← bukti\nulasan mengikat setiap satu kepada yang seterusnya";
      case 'claim': return M.U(s, 'claim') < 0.44 ? "ringkasan: menceritakan semula, baris demi baris" : `tuntutan: dibina daripada ${M.CHARIOT_EV.length} butiran, dalam gabungan`;
      case 'defend': { const st = M.STATEMENTS[M.stateAt(s).k]; return `${st.key === 'claim' ? 'interpretation' : st.key === 'taste' ? 'preference' : st.key === 'wrong' ? 'misreading' : 'fact'}\n${st.verdict}`; }
      case 'para': { const n = Math.min(Math.floor(M.U(s, 'para') / 0.86 * M.PARA.length), M.PARA.length - 1); return `ayat ${n + 1} daripada ${M.PARA.length}: ${M.PARA[n].role}`; }
      case 'loop': { const p = M.loopU(M.U(s, 'loop')); return p.turn < 0.5 ? (p.test > 0 ? "teks menentang bacaan itu" : "bukti → bacaan pertama → kembali kepada teks") : "bacaan disemak; bukti sesuai"; }
      case 'thesis': return "kiri: menamakan peranti\nkanan: tuntutan yang bahagiannya berlanjutan";
      case 'path': return `${M.PATH.length} tuntutan mengikut urutan → tesis`;
      case 'embed': { const u = M.USES[M.useAt(s)]; return `bukti boleh ${u.key}:
${u.how}`; }
      case 'cohere': return page.lit === 'punct' ? M.PUNCT.map(p => `${p.mark} ${p.name}`).join(' · ') : "and, but: sama · although, because: tidak sama";
      case 'clock': { const m = M.clockMin(M.U(s, 'clock')), c = M.CLOCK[M.phaseAt(m)]; return `minit ${Math.floor(m)} daripada ${M.CLOCK_MIN}
${c.name} (${c.min} min)`; }
      case 'prompt': return `petikan prosa: ${M.LEN.prose[0]}–${M.LEN.prose[1]} perkataan
merah: apa yang berubah setiap tahun`;
      case 'whole': return M.wholeU(M.U(s, 'whole')).tie < 0.05 ? "ringkasan: dan kemudian … dan kemudian …" : `${M.WHOLE.length} detik → satu tafsiran keseluruhan`;
      case 'rubric': { const e = M.ESSAYS[M.essayAt(s).k]; return `${e.name}: ${M.total(e)} daripada ${M.MAX}
tesis ${e.s[0]} · bukti dan ulasan ${e.s[1]} · kecanggihan ${e.s[2]}`; }
    }
    return '';
  },
});
