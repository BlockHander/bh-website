// Chapter 2: interactions among the branches of government, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const pc = x => `${(100 * x).toFixed(1)}%`;
const u = (s, k) => M.uOf(s, k);

startBook({
  no: 2, PAGES, PLATES, equations: false,
  lookKeys: ['ovr', 'legal', 'chk'],
  buildWorld, clock0: 9,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'ch': {
        const m = page.look.ovr ? 1 : 0, h = M.tally(0, m, u(s, 'ch')), t = M.tally(1, m, u(s, 'ch'));
        return m ? `atasan: Dewan ${h.yea} daripada ${M.OVR.house} diperlukan   Senat ${t.yea} daripada ${M.OVR.senate} diperlukan
${t.done && t.yea < M.OVR.senate ? "veto dikekalkan" : "undian sedang dipanggil"}`
          : `Dewan ${h.yea}–${h.nay} (majoriti ${M.majority(M.HOUSE.seats)})   Senat ${t.yea}–${t.nay}
Klotur Senat memerlukan ${M.SENATE.cloture}${t.done ? `: ${t.yea >= M.SENATE.cloture ? 'invoked' : 'fails'}` : ''}`;
      }
      case 'bill': return `Kongres ke-118: ${M.BILLS.map(b => b.n.toLocaleString('en-US')).join(' → ')}
menjadi undang-undang: ${pc(M.lawShare)} daripada rang undang-undang yang dikemukakan`;
      case 'budget': return `belanja tahun fiskal 2024 $${M.OUTLAYS.total} trilion
wajib ${pc(M.share('mandatory'))} · budi bicara ${pc(M.share('discretionary'))} · faedah ${pc(M.share('interest'))}`;
      case 'dist': {
        const set = page.look.legal ? 1 : 0, a = M.distAt(u(s, 'dist'), set), p = a.v < 0.5 ? a.p : a.q, D = M.DISTRICTS[p];
        return set ? `${M.PLANS[p].name}
pengundi setiap kerusi ${D.map(g => g.size).join(', ')}` : `${M.PLANS[p].name}
merah ${M.seatsRed(p)} kerusi, biru ${5 - M.seatsRed(p)}, dengan 40% undi untuk merah`;
      }
      case 'desk': { const d = M.deskAt(u(s, 'desk')); return `${M.CASES[d.k].name}
${M.DESK.days} hari untuk bertindak, tidak termasuk hari Ahad`; }
      case 'routes': return `perjanjian: ${M.TREATY} daripada 100 senator mesti bersetuju
perjanjian eksekutif, perintah eksekutif: tiada undian`;
      case 'pulpit': return "going public: presiden kepada rakyat\nrakyat kepada Kongres";
      case 'review': { const r = M.reviewAt(u(s, 'review')), L = M.LAWS[r.k]; return `${L.name}: ${L.fits ? "dalam lingkungan Perlembagaan" : "di luar Perlembagaan: terbatal"}
Marbury v. Madison, 1803`; }
      case 'courts': return `${M.COURTS.district} mahkamah daerah → ${M.COURTS.appeals} mahkamah rayuan → 1 Mahkamah Agung
${M.COURTS.cert} daripada ${M.COURTS.justices} hakim membenarkan semakan; majoriti memutuskan`;
      case 'tri': return "jawatankuasa · agensi · kumpulan berkepentingan\nsetiap satu membekalkan apa yang diperlukan oleh yang lain";
      case 'rules': return "statut → draf → peraturan yang dicadangkan → ulasan → peraturan akhir → mahkamah\nLoper Bright (2024): mahkamah memutuskan maksud statut";
      case 'checks': return "Kongres · presiden · mahkamah · birokrasi\nsetiap anak panah ialah satu semakan";
    }
    return '';
  },
});
