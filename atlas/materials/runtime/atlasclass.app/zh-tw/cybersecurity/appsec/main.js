// Chapter 5: securing applications and data, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const rowsN = n => (n === 1 ? "1 列" : `${n} rows`);

startBook({
  no: 5, PAGES, PLATES, equations: false, clock0: 18.6,
  lookKeys: ['sym'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'sqli': { const q = M.sqliAt(t(s, 'sqli')); return `輸入「${q.input}」
${q.out > 0.5 ? `回傳 ${rowsN(q.rows.length)} / ${M.USERS.length} 列` : "查詢執行中"}`; }
      case 'files': { const f = M.filesAt(t(s, 'files')); return `sam 是${f.admin ? "管理員" : "標準使用者"}
可存取：${M.reach(f.admin).filter(Boolean).length} / ${M.FILES.length} 個檔案`; }
      case 'xss': { const x = M.xssAt(t(s, 'xss')); return `${x.stored ? "儲存型（Type II）" : "反射型（Type I）"}
執行該腳本的瀏覽器：${x.run.filter(r => r > 0.5).length} / ${x.stored ? M.XSS_VICTIMS.stored : M.XSS_VICTIMS.reflected}`; }
      case 'buf': { const b = M.bufAt(t(s, 'buf')); return `緩衝區 ${M.BUF.size} 位元組，輸入 ${b.shown.length}
${b.shown.length > M.BUF.size ? `溢位：超出結尾 ${b.shown.length - M.BUF.size} 位元組` : "在範圍內"}`; }
      case 'trav': { const v = M.travAt(t(s, 'trav')); return `請求：${v.bad ? M.REQ_BAD : M.REQ_OK}
解析為 ${v.path[v.path.length - 1]}`; }
      case 'cia': return "機密性 · 完整性 · 可用性\n資料攻擊可能造成的代價";
      case 'states': return M.STATES.map(r => r[0]).join(' → ') + "\n資料必須先解密才能使用";
      case 'labels': return `${M.FIELDS.length} 個欄位：${M.KINDS.map(k => `${M.FIELDS.filter(f => f[1] === k).length} ${k}`).join(', ')}
各自受其法律或標準規範`;
      case 'models': { const m = M.modelsAt(t(s, 'models')), [p, o] = M.REQS[m.j], w = M.REQ_OUT[m.j]; return `${M.clock(m.h)} · ${M.PEOPLE[p][0]} → ${M.OBJECTS[o][0]}\n${w ? `被${w}拒絕` : 'allowed'}`; }
      case 'blp': { const b = M.blpAt(t(s, 'blp')); return `主體：${M.LEVELS[M.SUBJ]}
${b.op[0]} ${M.LEVELS[b.op[1]]}：${b.ok ? 'allowed' : 'refused'}`; }
      case 'perms': { const p = M.permsAt(t(s, 'perms'), page.look.sym > 0.5); return `${p.cmd}\n${M.rwx(p.mode)} = ${M.octal(p.mode)}`; }
      case 'aes': return `AES：${M.AES.block} 位元組（${M.AES.block * 8} 位元）區塊
${M.AES.len} 位元組 → ${M.AES.blocks} 個區塊，填補 ${M.AES.pad}`;
      case 'pair': return "加密：接收者的公開金鑰\n解密：接收者的私密金鑰";
      case 'keys': { const n = M.keysAt(t(s, 'keys')).n; return `${n} 位元金鑰：${M.keyspace(n)} 種金鑰
平均猜測 ${M.avgGuess(n)} 次`; }
      case 'san': { const k = M.sanAt(t(s, 'san')).k; return `「${M.SAN_IN[k]}」→「${M.SAN_OUT[k]}」
移除 ${M.SAN_IN[k].length - M.SAN_OUT[k].length} 個字元`; }
      case 'honey': return `已記錄 ${M.ACCESS.length} 次存取
第 ${M.ALERT_AT + 1} 行警報：蜜罐`;
      case 'hash': return `已記錄 ${M.H_BEFORE.slice(0, 10)}…
現在    ${M.H_AFTER.slice(0, 10)}…`;
      case 'logs': { const n = Math.min(M.LOG.length, Math.floor(M.logsAt(t(s, 'logs')).scan)); return `已檢查 ${n} / ${M.LOG.length} 行
標記 ${M.LOG_TAGS.slice(0, n).filter(Boolean).length} 行`; }
    }
    return '';
  },
});
