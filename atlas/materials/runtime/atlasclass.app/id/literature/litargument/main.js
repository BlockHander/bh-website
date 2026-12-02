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
      case 'arch': return page.lit === 'bare' ? "bukti tanpa komentar\ntidak menopang klaim" : "tesis ← klaim ← bukti\nkomentar mengikat masing-masing pada yang berikutnya";
      case 'claim': return M.U(s, 'claim') < 0.44 ? "ringkasan: menceritakan ulang, baris demi baris" : `klaim: dibangun dari ${M.CHARIOT_EV.length} detail, secara gabungan`;
      case 'defend': { const st = M.STATEMENTS[M.stateAt(s).k]; return `${st.key === 'claim' ? 'interpretation' : st.key === 'taste' ? 'preference' : st.key === 'wrong' ? 'misreading' : 'fact'}\n${st.verdict}`; }
      case 'para': { const n = Math.min(Math.floor(M.U(s, 'para') / 0.86 * M.PARA.length), M.PARA.length - 1); return `kalimat ${n + 1} dari ${M.PARA.length}: ${M.PARA[n].role}`; }
      case 'loop': { const p = M.loopU(M.U(s, 'loop')); return p.turn < 0.5 ? (p.test > 0 ? "teks menolak pembacaan itu" : "bukti → pembacaan pertama → kembali ke teks") : "pembacaan direvisi; buktinya cocok"; }
      case 'thesis': return "kiri: menyebut perangkat\nkanan: klaim yang bagian-bagiannya saling menuntun";
      case 'path': return `${M.PATH.length} klaim berurutan → tesis`;
      case 'embed': { const u = M.USES[M.useAt(s)]; return `bukti dapat ${u.key}:
${u.how}`; }
      case 'cohere': return page.lit === 'punct' ? M.PUNCT.map(p => `${p.mark} ${p.name}`).join(' · ') : "and, but: setara · although, because: tidak setara";
      case 'clock': { const m = M.clockMin(M.U(s, 'clock')), c = M.CLOCK[M.phaseAt(m)]; return `menit ${Math.floor(m)} dari ${M.CLOCK_MIN}
${c.name} (${c.min} menit)`; }
      case 'prompt': return `bagian prosa: ${M.LEN.prose[0]}–${M.LEN.prose[1]} kata
merah: apa yang berubah tiap tahun`;
      case 'whole': return M.wholeU(M.U(s, 'whole')).tie < 0.05 ? "sebuah ringkasan: lalu … dan lalu …" : `${M.WHOLE.length} momen → satu tafsiran atas keseluruhan`;
      case 'rubric': { const e = M.ESSAYS[M.essayAt(s).k]; return `${e.name}: ${M.total(e)} dari ${M.MAX}
tesis ${e.s[0]} · bukti dan komentar ${e.s[1]} · sofistikasi ${e.s[2]}`; }
    }
    return '';
  },
});
