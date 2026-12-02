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
      case 'device': { const d = M.deviceAt(t(s, 'device')); return `檢查中:${d.checking ? M.GAUGES0[d.look] : '—'}
RAM ${r0(M.G0.ram + (M.G0.ramFixed - M.G0.ram) * d.fix)}%`; }
      case 'process': { const p = M.processAt(t(s, 'process')); return `步驟:${M.STEPS[p.at]}
筆記 ${Math.min(p.notes, M.NOTES.length)} / ${M.NOTES.length}`; }
      case 'ai': { const a = M.aiAt(t(s, 'ai')); return a.ok > 0.5 ? `可用儲存空間 ${r0(M.AFTER_PCT)}%
已人工查證` : `可用儲存空間 ${r0(M.FREE_PCT)}%
${a.ai > 0.5 ? "AI 建議已送出" : "正在讀取診斷資料"}`; }
      case 'taskmgr': { const k = M.taskAt(t(s, 'taskmgr')); return `CPU ${r0(k.cpu)}%   RAM ${r0(k.ram)}%
偏高,超過 ${M.HIGH[0]}–${M.HIGH[1]}%`; }
      case 'meters': { const m = M.metersAt(t(s, 'meters')); return `可用儲存空間 ${r0(m.free)}%
Wi-Fi 距離 ${m.d.toFixed(1)} m 時 4 格中剩 ${m.bars} 格`; }
      case 'join': { const j = M.joinAt(t(s, 'join')); return `Wi-Fi ${j.on > 0.5 ? 'on' : 'off'}\n${j.verify > 0.5 ? "已連上 HomeNet:已驗證" : j.wrong > 0.5 ? "密碼錯誤" : j.pick > 0.5 ? "正在輸入密碼" : "未連線"}`; }
      case 'share': { const n = M.shareAt(t(s, 'share')).n; return `${r0(n)} 台使用中的裝置
你的筆電約 ${r0(M.LINK / n)} Mbps(總共 ${M.LINK})`; }
      case 'attack': { const a = M.attackAt(t(s, 'attack')); return `${a.take > 0.5 ? "資料已被複製出去" : a.link > 0.5 ? "未經授權的存取" : "裝置安全"}\n${a.spread > 0.99 ? "惡意軟體已擴散到 2 台裝置" : a.mal > 0.99 ? "惡意軟體執行中" : ''}`; }
      case 'controls': return M.controlsAt(t(s, 'controls')).walls > 0.5 ? "已啟用控制措施\n威脅已被擋下" : "沒有控制措施\n威脅直達裝置";
      case 'pw': { const p = M.PWS[M.pwAt(t(s, 'pw')).k]; return `${M.poolOf(p)} 種字元,長度 ${p.length}
最壞情況 ${M.span(M.worst(p))}`; }
      case 'lock': { const l = M.lockAt(t(s, 'lock')); return `無效嘗試 ${l.tried} / ${M.LOCK.after}
${l.locked ? `鎖定 ${M.LOCK.minutes} 分鐘` : "開放嘗試"}`; }
      case 'reuse': return M.reuseAt(t(s, 'reuse')).unique ? "各自獨立的密碼\n外洩只影響一個帳號" : "到處用同一組密碼\n外洩會打開全部三個帳號";
      case 'wpa': { const k = M.wpaAt(t(s, 'wpa')).k; return `安全模式:${M.MODES[k][0]}
擷取到的資料 ${M.MODES[k][1] ? 'unreadable' : 'readable'}`; }
    }
    return '';
  },
});
