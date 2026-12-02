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
      case 'device': { const d = M.deviceAt(t(s, 'device')); return `checking: ${d.checking ? M.GAUGES0[d.look] : '—'}\nRAM ${r0(M.G0.ram + (M.G0.ramFixed - M.G0.ram) * d.fix)}%`; }
      case 'process': { const p = M.processAt(t(s, 'process')); return `step: ${M.STEPS[p.at]}\nnotes ${Math.min(p.notes, M.NOTES.length)} of ${M.NOTES.length}`; }
      case 'ai': { const a = M.aiAt(t(s, 'ai')); return a.ok > 0.5 ? `free storage ${r0(M.AFTER_PCT)}%\nverified by hand` : `free storage ${r0(M.FREE_PCT)}%\n${a.ai > 0.5 ? 'AI suggestion in' : 'reading the diagnostics'}`; }
      case 'taskmgr': { const k = M.taskAt(t(s, 'taskmgr')); return `CPU ${r0(k.cpu)}%   RAM ${r0(k.ram)}%\nhigh above ${M.HIGH[0]}–${M.HIGH[1]}%`; }
      case 'meters': { const m = M.metersAt(t(s, 'meters')); return `free storage ${r0(m.free)}%\nWi-Fi ${m.bars} of 4 bars at ${m.d.toFixed(1)} m`; }
      case 'join': { const j = M.joinAt(t(s, 'join')); return `Wi-Fi ${j.on > 0.5 ? 'on' : 'off'}\n${j.verify > 0.5 ? 'connected to HomeNet: verified' : j.wrong > 0.5 ? 'wrong password' : j.pick > 0.5 ? 'entering the password' : 'not connected'}`; }
      case 'share': { const n = M.shareAt(t(s, 'share')).n; return `${r0(n)} active devices\nyour laptop ≈ ${r0(M.LINK / n)} Mbps of ${M.LINK}`; }
      case 'attack': { const a = M.attackAt(t(s, 'attack')); return `${a.take > 0.5 ? 'data copied out' : a.link > 0.5 ? 'unauthorized access' : 'device secure'}\n${a.spread > 0.99 ? 'malware spread to 2 devices' : a.mal > 0.99 ? 'malware running' : ''}`; }
      case 'controls': return M.controlsAt(t(s, 'controls')).walls > 0.5 ? 'controls in place\nthreats stopped' : 'no controls\nthreats reach the device';
      case 'pw': { const p = M.PWS[M.pwAt(t(s, 'pw')).k]; return `${M.poolOf(p)} characters, length ${p.length}\nworst case ${M.span(M.worst(p))}`; }
      case 'lock': { const l = M.lockAt(t(s, 'lock')); return `invalid attempts ${l.tried} of ${M.LOCK.after}\n${l.locked ? `locked for ${M.LOCK.minutes} min` : 'open to attempts'}`; }
      case 'reuse': return M.reuseAt(t(s, 'reuse')).unique ? 'unique passwords\nthe breach stops at one account' : 'one password everywhere\nthe breach opens all three';
      case 'wpa': { const k = M.wpaAt(t(s, 'wpa')).k; return `security mode: ${M.MODES[k][0]}\ncaptured data ${M.MODES[k][1] ? 'unreadable' : 'readable'}`; }
    }
    return '';
  },
});
