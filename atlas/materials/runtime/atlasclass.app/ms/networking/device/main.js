// Chapter 1 of AP Networking: managing my connections, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const r0 = Math.round;

startBook({
  no: 1, PAGES, PLATES, equations: false, clock0: 6.4,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'device': { const d = M.deviceAt(t(s, 'device')); return `memeriksa: ${d.checking ? M.GAUGES0[d.look] : '—'}
RAM ${r0(M.G0.ram + (M.G0.ramFixed - M.G0.ram) * d.fix)}%`; }
      case 'process': { const p = M.processAt(t(s, 'process')); return `langkah: ${M.STEPS[p.at]}
nota ${Math.min(p.notes, M.NOTES.length)} daripada ${M.NOTES.length}`; }
      case 'ai': { const a = M.aiAt(t(s, 'ai')); return a.ok > 0.5 ? `storan kosong ${r0(M.AFTER_PCT)}%
disahkan secara manual` : `storan kosong ${r0(M.FREE_PCT)}%
${a.ai > 0.5 ? "Cadangan AI masuk" : "membaca diagnostik"}`; }
      case 'taskmgr': { const k = M.taskAt(t(s, 'taskmgr')); return `CPU ${r0(k.cpu)}%   RAM ${r0(k.ram)}%
tinggi melebihi ${M.HIGH[0]}–${M.HIGH[1]}%`; }
      case 'meters': { const m = M.metersAt(t(s, 'meters')); return `storan kosong ${r0(m.free)}%
Wi-Fi ${m.bars} daripada 4 bar pada ${m.d.toFixed(1)} m`; }
      case 'join': { const j = M.joinAt(t(s, 'join')); return `Wi-Fi ${j.on > 0.5 ? 'on' : 'off'}\n${j.verify > 0.5 ? "disambungkan ke HomeNet: disahkan" : j.wrong > 0.5 ? "kata laluan salah" : j.pick > 0.5 ? "memasukkan kata laluan" : "tidak bersambung"}`; }
      case 'share': { const n = M.shareAt(t(s, 'share')).n; return `${r0(n)} peranti aktif
komputer riba anda ≈ ${r0(M.LINK / n)} Mbps daripada ${M.LINK}`; }
      case 'attack': { const a = M.attackAt(t(s, 'attack')); return `${a.take > 0.5 ? "data disalin keluar" : a.link > 0.5 ? "akses tanpa kebenaran" : "peranti selamat"}\n${a.spread > 0.99 ? "perisian hasad merebak ke 2 peranti" : a.mal > 0.99 ? "perisian hasad sedang berjalan" : ''}`; }
      case 'controls': return M.controlsAt(t(s, 'controls')).walls > 0.5 ? "kawalan disediakan\nancaman dihentikan" : "tiada kawalan\nancaman sampai ke peranti";
      case 'pw': { const p = M.PWS[M.pwAt(t(s, 'pw')).k]; return `${M.poolOf(p)} aksara, panjang ${p.length}
kes terburuk ${M.span(M.worst(p))}`; }
      case 'lock': { const l = M.lockAt(t(s, 'lock')); return `cubaan tidak sah ${l.tried} daripada ${M.LOCK.after}
${l.locked ? `dikunci selama ${M.LOCK.minutes} min` : "terbuka kepada percubaan"}`; }
      case 'reuse': return M.reuseAt(t(s, 'reuse')).unique ? "kata laluan unik\npencerobohan terhenti pada satu akaun" : "satu kata laluan di mana-mana\npencerobohan membuka ketiga-tiga akaun";
      case 'wpa': { const k = M.wpaAt(t(s, 'wpa')).k; return `mod keselamatan: ${M.MODES[k][0]}
data yang dirakam ${M.MODES[k][1] ? 'unreadable' : 'readable'}`; }
    }
    return '';
  },
});
