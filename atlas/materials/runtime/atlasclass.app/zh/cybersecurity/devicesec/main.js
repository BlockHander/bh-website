// Chapter 4: securing devices, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

const t = (s, k) => M.T(s, k);

startBook({
  no: 4, PAGES, PLATES, equations: false, clock0: 14.2,
  lookKeys: [],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'login': { const l = M.loginAt(t(s, 'login')), x = M.TRY0[l.k]; return `键入了“${x.p}”
哈希 ${M.short(x.h, 10)} ${l.res > 0.5 ? (x.ok ? "= 已存储的：已解锁" : "≠ 已存储的：已锁定") : 'comparing'}`; }
      case 'devices': return `${M.KINDS.length} 种计算设备
嵌入式：较慢、较便宜、存储极少`;
      case 'malware': { const c = t(s, 'malware'); return `蠕虫：${M.infected(M.WORM_AT, c)} / ${M.NPC} 台被感染，无需点击
病毒：${M.infected(M.VIRUS_AT, c)} / ${M.NPC} 台，仅限打开过文件的地方`; }
      case 'weak': { const w = M.weakAt(t(s, 'weak')); return `${w.k >= 0 && w.k < M.PORTS.length ? `正在探测端口 ${M.PORTS[w.k][0]}` : w.run ? "自动运行：恶意软件正在运行" : 'waiting'}
开放的端口：${M.OPEN_PORTS.join(', ')}`; }
      case 'risk': { const r = M.RISKS[M.riskAt(t(s, 'risk')).k]; return `${r[0]} risk\n${r[4]}`; }
      case 'hash': { const k = M.hashAt(t(s, 'hash')).k; return `输入 ${M.INPUTS5[k].length} 个字符，输出 64 个十六进制数字
与“${M.INPUTS5[0]}”相比有 ${M.DIFF5[k].length} 个数字不同`; }
      case 'collide': { const n = M.collideAt(t(s, 'collide')); return `${n} / ${M.WORDS6.length} 个单词，${M.TOY_OUT} 个输出
${n > M.FIRST6 ? `在第 ${M.FIRST6 + 1} 个单词处发生碰撞` : "尚未发生碰撞"}`; }
      case 'salt': { const st = M.saltAt(t(s, 'salt')); return `${st.salted ? 'salted' : 'unsalted'}：两者都用“${M.PW7}”
存储的哈希 ${st.salted ? 'differ' : 'identical'}`; }
      case 'onoff': { const c = t(s, 'onoff'), o = M.onoffAt(c); return `在线：已尝试 ${M.triedOnline(c)} 次${M.triedOnline(c) >= M.LOCK ? "，已锁定" : ''}
离线：${o.off > M.HIT8 || (o.off === M.HIT8 && o.offW > 0.7) ? `在第 ${M.HIT8 + 1} 次猜测时被破解` : "正在对猜测做哈希"}`; }
      case 'spray': return `喷洒：1 个密码，${M.SPRAY.users.length} 个账户
撞库：${M.STUFF.pairs.length} 组默认凭据，1 台路由器`;
      case 'crack': { const k = M.crackAt(t(s, 'crack')).k, b = M.BREACH10[k]; return `${b ? b.u : "加盐的哈希"}：${b && M.look10(b.h) ? `找到了“${M.look10(b.h)}”` : "不在表中"}
在 ${M.BREACH10.length} 个未加盐的哈希中找到 ${M.FOUND10.length} 个`; }
      case 'factors': { const f = M.factorsAt(t(s, 'factors')); return `已提供因素 ${(f.one > 0.5) + (f.two > 0.5)} / 2
${f.open > 0.5 ? "MFA 通过：打开" : "门关着"}`; }
      case 'settings': return `${M.LEN12} 个字符，全为 ${M.SETS[3][1]}：${M.human(M.secs(M.SETS[3][1] ** M.LEN12))}
仅小写：${M.human(M.secs(M.SETS[0][1] ** M.LEN12))}（按每秒 10^${Math.log10(M.RATE12)} 次）`;
      case 'policy': return `${M.POLICIES[M.policyAt(t(s, 'policy')).k][0]}策略
一种管理控制`;
      case 'antimal': { const a = M.antimalAt(t(s, 'antimal')), k = Math.min(a.k, M.FILES14.length); return `已扫描 ${Math.max(0, k)} / ${M.FILES14.length}，隔离 ${M.BAD14.slice(0, Math.max(0, k)).filter(Boolean).length}
v${M.PATCH.old} ${a.hit ? 'exploited' : 'exposed'}，v${M.PATCH.fixed} 已打补丁`; }
      case 'fw': { const f = M.fwAt(t(s, 'fw')), p = M.PKTS15[f.k], r = M.FW15[f.k]; return `${p[0]} ${p[1]} ${p[2]} ${p[0] === 'IN' ? 'from' : 'to'} ${p[3]}\n${f.scan >= 1 ? `规则 ${r + 1}：${M.RULES15[r][0]}` : "按顺序检查规则"}`; }
      case 'ioc': { const k = M.iocAt(t(s, 'ioc')).k; return `${M.IOCS[k][1]} 项指标
见于${M.IOCS[k][2]}`; }
      case 'choose': return `工具需要：签名 ${M.TOOLS17.signature}，异常 ${M.TOOLS17.anomaly}
可腾出：${M.DEV17.map(d => d[2]).join(' · ')}`;
      case 'authlog': { const n = M.authAt(t(s, 'authlog')).n, e = M.LOG18[Math.max(0, n - 1)]; return `第 ${n} / ${M.LOG18.length} 行
${M.kindOf(e)}`; }
    }
    return '';
  },
});
