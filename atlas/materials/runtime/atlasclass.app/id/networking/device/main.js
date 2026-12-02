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
catatan ${Math.min(p.notes, M.NOTES.length)} dari ${M.NOTES.length}`; }
      case 'ai': { const a = M.aiAt(t(s, 'ai')); return a.ok > 0.5 ? `sisa penyimpanan ${r0(M.AFTER_PCT)}%
diverifikasi manual` : `sisa penyimpanan ${r0(M.FREE_PCT)}%
${a.ai > 0.5 ? "saran AI dalam" : "membaca diagnostik"}`; }
      case 'taskmgr': { const k = M.taskAt(t(s, 'taskmgr')); return `CPU ${r0(k.cpu)}%   RAM ${r0(k.ram)}%
tinggi di atas ${M.HIGH[0]}–${M.HIGH[1]}%`; }
      case 'meters': { const m = M.metersAt(t(s, 'meters')); return `sisa penyimpanan ${r0(m.free)}%
Wi-Fi ${m.bars} dari 4 batang pada ${m.d.toFixed(1)} m`; }
      case 'join': { const j = M.joinAt(t(s, 'join')); return `Wi-Fi ${j.on > 0.5 ? 'on' : 'off'}\n${j.verify > 0.5 ? "terhubung ke HomeNet: terverifikasi" : j.wrong > 0.5 ? "kata sandi salah" : j.pick > 0.5 ? "memasukkan kata sandi" : "tidak terhubung"}`; }
      case 'share': { const n = M.shareAt(t(s, 'share')).n; return `${r0(n)} perangkat aktif
laptopmu ≈ ${r0(M.LINK / n)} Mbps dari ${M.LINK}`; }
      case 'attack': { const a = M.attackAt(t(s, 'attack')); return `${a.take > 0.5 ? "data disalin keluar" : a.link > 0.5 ? "akses tanpa izin" : "perangkat aman"}\n${a.spread > 0.99 ? "malware menyebar ke 2 perangkat" : a.mal > 0.99 ? "malware berjalan" : ''}`; }
      case 'controls': return M.controlsAt(t(s, 'controls')).walls > 0.5 ? "kontrol diterapkan\nancaman dihentikan" : "tanpa kontrol\nancaman mencapai perangkat";
      case 'pw': { const p = M.PWS[M.pwAt(t(s, 'pw')).k]; return `${M.poolOf(p)} karakter, panjang ${p.length}
kasus terburuk ${M.span(M.worst(p))}`; }
      case 'lock': { const l = M.lockAt(t(s, 'lock')); return `percobaan tidak valid ${l.tried} dari ${M.LOCK.after}
${l.locked ? `terkunci selama ${M.LOCK.minutes} mnt` : "terbuka untuk percobaan"}`; }
      case 'reuse': return M.reuseAt(t(s, 'reuse')).unique ? "kata sandi unik\npelanggaran berhenti di satu akun" : "satu kata sandi untuk semua\npelanggaran membuka ketiganya";
      case 'wpa': { const k = M.wpaAt(t(s, 'wpa')).k; return `mode keamanan: ${M.MODES[k][0]}
data tertangkap ${M.MODES[k][1] ? 'unreadable' : 'readable'}`; }
    }
    return '';
  },
});
