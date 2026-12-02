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
        return `${locked ? 'encrypted' : p.reveal >= 0.5 ? 'decrypted' : 'plaintext'}: ${locked ? M.MSG.cipher : M.MSG.plain}\n${page.look.sym ? "satu kunci yang dikongsi, atau sepasang kunci" : page.look.ca ? "kunci awam yang disahkan oleh pihak berkuasa" : "kunci: kunci awam   buka kunci: kunci persendirian"}`; }
      case 'fx': { const u = M.U(s, 'fx'), shown = M.EFFECTS.filter(e => M.fxAt(u, e.ring) > 0.5);
        return `kesan mencapai ${shown.length} daripada ${M.EFFECTS.length}
bermanfaat ${shown.filter(e => e.kind === 'good').length}   memudaratkan ${shown.filter(e => e.kind === 'bad').length}   kedua-duanya ${shown.filter(e => e.kind === 'both').length}`; }
      case 'spread': return `pengguna ${M.sharedAt(M.U(s, 'spread'))} daripada ${M.USERS}
setiap seorang berkongsi dengan ${M.SHARE.fan}`;
      case 'divide': { const d = M.divideAt(M.U(s, 'divide')); return M.PLACES.map((p, i) => `${p.name} ${i === 2 ? d.valleyOn : p.on}/${p.homes}`).join('   ') + "\nrumah dalam talian"; }
      case 'bias': return `data latihan: ${M.TRAIN.a} A, ${M.TRAIN.b} B
betul: A ${M.TEST.a}/${M.TEST.n}   B ${M.TEST.b}/${M.TEST.n}`;
      case 'crowd': return `laporan ${M.crowdCount(M.U(s, 'crowd'))} daripada ${M.CROWD_TOTAL}
${M.CROWD.devices} sukarelawan × ${M.CROWD.each}`;
      case 'ip': return `salinan ${M.COPIES}   dipetik ${M.stripAt(M.U(s, 'ip')) > 0.5 ? M.COPIES - 1 : M.COPIES}
${M.stripAt(M.U(s, 'ip')) > 0.5 ? `salinan ${M.PLAGIARIZED + 1}: diciplak` : "semua dipetik"}`;
      case 'lic': return `dibina atas ${M.licAt(M.U(s, 'lic')).build} kali
kongsi · ubah suai · baca bebas`;
      case 'mon': { const t = Math.min(M.MON.shown, Math.floor(M.U(s, 'mon') * M.RUN.mon / M.MON.every)); return `bacaan ${t}
${M.PER_HOUR.toLocaleString('en-US')} sejam`; }
      case 'pii': { const c = M.clueCount(M.U(s, 'pii')); return `keping data ${c} daripada ${M.CLUES.length}
orang yang sepadan ${M.LEFT[c]} daripada ${M.TOWN}`; }
      case 'auth': { const a = M.authAt(M.U(s, 'auth')); return a.ownOn ? `pemilik: ${Math.min(M.LAYERS.length, Math.floor(a.own))} daripada ${M.LAYERS.length} lapisan dilepasi` : `penyerang: ${a.att >= 1 ? 1 : 0} daripada ${M.LAYERS.length} lapisan dilepasi
kata laluan yang dicuri sahaja`; }
      case 'mal': { const n = M.infectedAt(M.U(s, 'mal')).filter(Boolean).length; return `aturcara dijangkiti ${n} daripada ${M.PROGS.length}`; }
      case 'net': return `titik akses “${M.NET.name}”: penyangak
paket dibaca dan diubah`;
    }
    return '';
  },
});
export const PRACTICE = {};
