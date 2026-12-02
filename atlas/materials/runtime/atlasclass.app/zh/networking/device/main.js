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
      case 'device': { const d = M.deviceAt(t(s, 'device')); return `正在检查:${d.checking ? M.GAUGES0[d.look] : '—'}
内存 ${r0(M.G0.ram + (M.G0.ramFixed - M.G0.ram) * d.fix)}%`; }
      case 'process': { const p = M.processAt(t(s, 'process')); return `步骤:${M.STEPS[p.at]}
记录 ${Math.min(p.notes, M.NOTES.length)} / ${M.NOTES.length}`; }
      case 'ai': { const a = M.aiAt(t(s, 'ai')); return a.ok > 0.5 ? `剩余存储空间 ${r0(M.AFTER_PCT)}%
已人工验证` : `剩余存储空间 ${r0(M.FREE_PCT)}%
${a.ai > 0.5 ? "AI 建议输入中" : "正在读取诊断信息"}`; }
      case 'taskmgr': { const k = M.taskAt(t(s, 'taskmgr')); return `CPU ${r0(k.cpu)}%   内存 ${r0(k.ram)}%
高于 ${M.HIGH[0]}–${M.HIGH[1]}%`; }
      case 'meters': { const m = M.metersAt(t(s, 'meters')); return `剩余存储空间 ${r0(m.free)}%
Wi-Fi ${m.bars} / 4 格,距离 ${m.d.toFixed(1)} m`; }
      case 'join': { const j = M.joinAt(t(s, 'join')); return `Wi-Fi ${j.on > 0.5 ? 'on' : 'off'}\n${j.verify > 0.5 ? "已连接 HomeNet:已验证" : j.wrong > 0.5 ? "密码错误" : j.pick > 0.5 ? "正在输入密码" : "未连接"}`; }
      case 'share': { const n = M.shareAt(t(s, 'share')).n; return `${r0(n)} 台活动设备
你的笔记本电脑 ≈ ${r0(M.LINK / n)} Mbps(共 ${M.LINK})`; }
      case 'attack': { const a = M.attackAt(t(s, 'attack')); return `${a.take > 0.5 ? "数据被复制出去" : a.link > 0.5 ? "未经授权的访问" : "设备安全"}\n${a.spread > 0.99 ? "恶意软件已扩散到 2 台设备" : a.mal > 0.99 ? "恶意软件正在运行" : ''}`; }
      case 'controls': return M.controlsAt(t(s, 'controls')).walls > 0.5 ? "已启用控制措施\n威胁被拦下" : "没有控制措施\n威胁到达设备";
      case 'pw': { const p = M.PWS[M.pwAt(t(s, 'pw')).k]; return `${M.poolOf(p)} 种字符,长度 ${p.length}
最坏情况 ${M.span(M.worst(p))}`; }
      case 'lock': { const l = M.lockAt(t(s, 'lock')); return `无效尝试 ${l.tried} / ${M.LOCK.after}
${l.locked ? `锁定 ${M.LOCK.minutes} 分钟` : "可被反复尝试"}`; }
      case 'reuse': return M.reuseAt(t(s, 'reuse')).unique ? "各账户密码互不相同\n泄露只止于一个账户" : "处处用同一个密码\n泄露会打开全部三个账户";
      case 'wpa': { const k = M.wpaAt(t(s, 'wpa')).k; return `安全模式:${M.MODES[k][0]}
捕获的数据 ${M.MODES[k][1] ? 'unreadable' : 'readable'}`; }
    }
    return '';
  },
});
