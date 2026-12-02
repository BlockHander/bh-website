// Chapter 5: securing applications and data, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);
const rowsN = n => (n === 1 ? "1 行" : `${n} rows`);

startBook({
  no: 5, PAGES, PLATES, equations: false, clock0: 18.6,
  lookKeys: ['sym'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'sqli': { const q = M.sqliAt(t(s, 'sqli')); return `输入“${q.input}”
${q.out > 0.5 ? `返回了 ${rowsN(q.rows.length)} 行，共 ${M.USERS.length} 行` : "查询运行中"}`; }
      case 'files': { const f = M.filesAt(t(s, 'files')); return `sam 是${f.admin ? "管理员" : "普通用户"}
可访问：${M.reach(f.admin).filter(Boolean).length} / ${M.FILES.length} 个文件`; }
      case 'xss': { const x = M.xssAt(t(s, 'xss')); return `${x.stored ? "存储型（II 型）" : "反射型（I 型）"}
运行了该脚本的浏览器：${x.run.filter(r => r > 0.5).length} / ${x.stored ? M.XSS_VICTIMS.stored : M.XSS_VICTIMS.reflected}`; }
      case 'buf': { const b = M.bufAt(t(s, 'buf')); return `缓冲区 ${M.BUF.size} 字节，输入 ${b.shown.length}
${b.shown.length > M.BUF.size ? `溢出：超出末尾 ${b.shown.length - M.BUF.size} 字节` : "在边界内"}`; }
      case 'trav': { const v = M.travAt(t(s, 'trav')); return `请求：${v.bad ? M.REQ_BAD : M.REQ_OK}
解析为 ${v.path[v.path.length - 1]}`; }
      case 'cia': return "机密性 · 完整性 · 可用性\n数据攻击可能造成的代价";
      case 'states': return M.STATES.map(r => r[0]).join(' → ') + "\n数据必须解密后才能使用";
      case 'labels': return `${M.FIELDS.length} 个字段：${M.KINDS.map(k => `${M.FIELDS.filter(f => f[1] === k).length} ${k}`).join(', ')}
各自受其法律或标准约束`;
      case 'models': { const m = M.modelsAt(t(s, 'models')), [p, o] = M.REQS[m.j], w = M.REQ_OUT[m.j]; return `${M.clock(m.h)} · ${M.PEOPLE[p][0]} → ${M.OBJECTS[o][0]}\n${w ? `被${w}拒绝` : 'allowed'}`; }
      case 'blp': { const b = M.blpAt(t(s, 'blp')); return `主体：${M.LEVELS[M.SUBJ]}
${b.op[0]} ${M.LEVELS[b.op[1]]}：${b.ok ? 'allowed' : 'refused'}`; }
      case 'perms': { const p = M.permsAt(t(s, 'perms'), page.look.sym > 0.5); return `${p.cmd}\n${M.rwx(p.mode)} = ${M.octal(p.mode)}`; }
      case 'aes': return `AES：${M.AES.block} 字节（${M.AES.block * 8} 位）分组
${M.AES.len} 字节 → ${M.AES.blocks} 个分组，填充 ${M.AES.pad}`;
      case 'pair': return "加密：接收方的公钥\n解密：接收方的私钥";
      case 'keys': { const n = M.keysAt(t(s, 'keys')).n; return `${n} 位密钥：${M.keyspace(n)} 个密钥
平均猜测 ${M.avgGuess(n)} 次`; }
      case 'san': { const k = M.sanAt(t(s, 'san')).k; return `“${M.SAN_IN[k]}” → “${M.SAN_OUT[k]}”
已移除 ${M.SAN_IN[k].length - M.SAN_OUT[k].length} 个字符`; }
      case 'honey': return `已记录 ${M.ACCESS.length} 次访问
第 ${M.ALERT_AT + 1} 行触发警报：蜜罐`;
      case 'hash': return `原来 ${M.H_BEFORE.slice(0, 10)}…
现在 ${M.H_AFTER.slice(0, 10)}…`;
      case 'logs': { const n = Math.min(M.LOG.length, Math.floor(M.logsAt(t(s, 'logs')).scan)); return `已检查 ${n} / ${M.LOG.length} 行
已标记 ${M.LOG_TAGS.slice(0, n).filter(Boolean).length} 行`; }
    }
    return '';
  },
});
