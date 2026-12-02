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
        return m ? `override: House ${h.yea} dari ${M.OVR.house} dibutuhkan   Senat ${t.yea} dari ${M.OVR.senate} dibutuhkan
${t.done && t.yea < M.OVR.senate ? "veto tetap berlaku" : "pemungutan suara sedang dilakukan"}`
          : `House ${h.yea}–${h.nay} (mayoritas ${M.majority(M.HOUSE.seats)})   Senat ${t.yea}–${t.nay}
Cloture di Senat membutuhkan ${M.SENATE.cloture}${t.done ? `: ${t.yea >= M.SENATE.cloture ? 'invoked' : 'fails'}` : ''}`;
      }
      case 'bill': return `Kongres ke-118: ${M.BILLS.map(b => b.n.toLocaleString('en-US')).join(' → ')}
menjadi undang-undang: ${pc(M.lawShare)} dari RUU yang diajukan`;
      case 'budget': return `belanja tahun fiskal 2024 $${M.OUTLAYS.total} triliun
wajib ${pc(M.share('mandatory'))} · diskresioner ${pc(M.share('discretionary'))} · bunga ${pc(M.share('interest'))}`;
      case 'dist': {
        const set = page.look.legal ? 1 : 0, a = M.distAt(u(s, 'dist'), set), p = a.v < 0.5 ? a.p : a.q, D = M.DISTRICTS[p];
        return set ? `${M.PLANS[p].name}
pemilih per kursi ${D.map(g => g.size).join(', ')}` : `${M.PLANS[p].name}
merah ${M.seatsRed(p)} kursi, biru ${5 - M.seatsRed(p)}, dengan 40% suara untuk merah`;
      }
      case 'desk': { const d = M.deskAt(u(s, 'desk')); return `${M.CASES[d.k].name}
${M.DESK.days} hari untuk bertindak, tidak termasuk hari Minggu`; }
      case 'routes': return `perjanjian: ${M.TREATY} dari 100 senator harus menyetujui
perjanjian eksekutif, perintah eksekutif: tanpa pemungutan suara`;
      case 'pulpit': return "going public: presiden kepada rakyat\nrakyat kepada Kongres";
      case 'review': { const r = M.reviewAt(u(s, 'review')), L = M.LAWS[r.k]; return `${L.name}: ${L.fits ? "sesuai Konstitusi" : "di luar Konstitusi: batal"}
Marbury v. Madison, 1803`; }
      case 'courts': return `${M.COURTS.district} pengadilan distrik → ${M.COURTS.appeals} pengadilan banding → 1 Mahkamah Agung
${M.COURTS.cert} dari ${M.COURTS.justices} hakim agung menyetujui peninjauan; mayoritas memutuskan`;
      case 'tri': return "komite · lembaga · kelompok kepentingan\nmasing-masing menyediakan apa yang dibutuhkan yang lain";
      case 'rules': return "undang-undang → rancangan → usulan peraturan → tanggapan publik → peraturan final → pengadilan\nLoper Bright (2024): pengadilan menentukan makna undang-undang";
      case 'checks': return "Kongres · presiden · pengadilan · birokrasi\nsetiap panah adalah satu pengawasan";
    }
    return '';
  },
});
