// Chapter 5: impact of computing, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false, clock0: 8.2,
  lookKeys: ['sym', 'ca'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'pk': { const p = M.pkAt(M.U(s, 'pk')), locked = p.shut > 0.5 && p.reveal < 0.5;
        return `${locked ? 'encrypted' : p.reveal >= 0.5 ? 'decrypted' : 'plaintext'}: ${locked ? M.MSG.cipher : M.MSG.plain}\n${page.look.sym ? "satu kunci bersama, atau sepasang kunci" : page.look.ca ? "kunci publik disahkan oleh sebuah otoritas" : "kunci: kunci publik   buka: kunci privat"}`; }
      case 'fx': { const u = M.U(s, 'fx'), shown = M.EFFECTS.filter(e => M.fxAt(u, e.ring) > 0.5);
        return `dampak mencapai ${shown.length} dari ${M.EFFECTS.length}
bermanfaat ${shown.filter(e => e.kind === 'good').length}   merugikan ${shown.filter(e => e.kind === 'bad').length}   keduanya ${shown.filter(e => e.kind === 'both').length}`; }
      case 'spread': return `pengguna ${M.sharedAt(M.U(s, 'spread'))} dari ${M.USERS}
masing-masing berbagi dengan ${M.SHARE.fan}`;
      case 'divide': { const d = M.divideAt(M.U(s, 'divide')); return M.PLACES.map((p, i) => `${p.name} ${i === 2 ? d.valleyOn : p.on}/${p.homes}`).join('   ') + "\nrumah terhubung"; }
      case 'bias': return `data latih: ${M.TRAIN.a} A, ${M.TRAIN.b} B
benar: A ${M.TEST.a}/${M.TEST.n}   B ${M.TEST.b}/${M.TEST.n}`;
      case 'crowd': return `laporan ${M.crowdCount(M.U(s, 'crowd'))} dari ${M.CROWD_TOTAL}
${M.CROWD.devices} relawan × ${M.CROWD.each}`;
      case 'ip': return `salinan ${M.COPIES}   dikutip ${M.stripAt(M.U(s, 'ip')) > 0.5 ? M.COPIES - 1 : M.COPIES}
${M.stripAt(M.U(s, 'ip')) > 0.5 ? `salinan ${M.PLAGIARIZED + 1}: plagiat` : "semua dikutip"}`;
      case 'lic': return `dikembangkan ${M.licAt(M.U(s, 'lic')).build} kali
bagikan · ubah · baca bebas`;
      case 'mon': { const t = Math.min(M.MON.shown, Math.floor(M.U(s, 'mon') * M.RUN.mon / M.MON.every)); return `pembacaan ${t}
${M.PER_HOUR.toLocaleString('en-US')} per jam`; }
      case 'pii': { const c = M.clueCount(M.U(s, 'pii')); return `keping data ${c} dari ${M.CLUES.length}
orang yang cocok ${M.LEFT[c]} dari ${M.TOWN}`; }
      case 'auth': { const a = M.authAt(M.U(s, 'auth')); return a.ownOn ? `pemilik: ${Math.min(M.LAYERS.length, Math.floor(a.own))} dari ${M.LAYERS.length} lapisan dilewati` : `penyerang: ${a.att >= 1 ? 1 : 0} dari ${M.LAYERS.length} lapisan dilewati
hanya kata sandi yang dicuri`; }
      case 'mal': { const n = M.infectedAt(M.U(s, 'mal')).filter(Boolean).length; return `program terinfeksi ${n} dari ${M.PROGS.length}`; }
      case 'net': return `titik akses “${M.NET.name}”: palsu
paket dibaca dan diubah`;
    }
    return '';
  },
});
export const PRACTICE = {};
