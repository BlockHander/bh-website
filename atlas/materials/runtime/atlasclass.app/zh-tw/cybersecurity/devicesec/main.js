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
      case 'login': { const l = M.loginAt(t(s, 'login')), x = M.TRY0[l.k]; return `輸入了「${x.p}」
雜湊 ${M.short(x.h, 10)} ${l.res > 0.5 ? (x.ok ? "= 儲存值：已解鎖" : "≠ 儲存值：已鎖定") : 'comparing'}`; }
      case 'devices': return `${M.KINDS.length} 種運算裝置
嵌入式：較慢、較便宜、儲存空間極小`;
      case 'malware': { const c = t(s, 'malware'); return `蠕蟲：${M.NPC} 台中有 ${M.infected(M.WORM_AT, c)} 台被感染，無需點擊
病毒：${M.NPC} 台中有 ${M.infected(M.VIRUS_AT, c)} 台，僅限開啟過檔案的電腦`; }
      case 'weak': { const w = M.weakAt(t(s, 'weak')); return `${w.k >= 0 && w.k < M.PORTS.length ? `正在探測連接埠 ${M.PORTS[w.k][0]}` : w.run ? "自動執行：惡意軟體正在執行" : 'waiting'}
開啟的連接埠：${M.OPEN_PORTS.join(', ')}`; }
      case 'risk': { const r = M.RISKS[M.riskAt(t(s, 'risk')).k]; return `${r[0]} risk\n${r[4]}`; }
      case 'hash': { const k = M.hashAt(t(s, 'hash')).k; return `輸入 ${M.INPUTS5[k].length} 個字元，輸出 64 個十六進位數字
有 ${M.DIFF5[k].length} 位與「${M.INPUTS5[0]}」不同`; }
      case 'collide': { const n = M.collideAt(t(s, 'collide')); return `${M.WORDS6.length} 個單字中的 ${n} 個，${M.TOY_OUT} 種輸出
${n > M.FIRST6 ? `在第 ${M.FIRST6 + 1} 個單字發生碰撞` : "尚未碰撞"}`; }
      case 'salt': { const st = M.saltAt(t(s, 'salt')); return `${st.salted ? 'salted' : 'unsalted'}：兩人都使用「${M.PW7}」
儲存的雜湊 ${st.salted ? 'differ' : 'identical'}`; }
      case 'onoff': { const c = t(s, 'onoff'), o = M.onoffAt(c); return `線上：已嘗試 ${M.triedOnline(c)} 次${M.triedOnline(c) >= M.LOCK ? "，已鎖定" : ''}
離線：${o.off > M.HIT8 || (o.off === M.HIT8 && o.offW > 0.7) ? `在第 ${M.HIT8 + 1} 次猜測被破解` : "正在雜湊猜測"}`; }
      case 'spray': return `噴灑：1 組密碼，${M.SPRAY.users.length} 個帳號
憑證填充：${M.STUFF.pairs.length} 組預設帳密，1 台路由器`;
      case 'crack': { const k = M.crackAt(t(s, 'crack')).k, b = M.BREACH10[k]; return `${b ? b.u : "加鹽的雜湊"}：${b && M.look10(b.h) ? `找到「${M.look10(b.h)}」` : "不在表中"}
未加鹽的 ${M.BREACH10.length} 個中找到 ${M.FOUND10.length} 個`; }
      case 'factors': { const f = M.factorsAt(t(s, 'factors')); return `已給出的因素 ${(f.one > 0.5) + (f.two > 0.5)} / 2
${f.open > 0.5 ? "MFA 通過：開啟" : "門關著"}`; }
      case 'settings': return `${M.LEN12} 個字元，全是${M.SETS[3][1]}：${M.human(M.secs(M.SETS[3][1] ** M.LEN12))}
僅小寫：${M.human(M.secs(M.SETS[0][1] ** M.LEN12))}（每秒 10^${Math.log10(M.RATE12)} 次）`;
      case 'policy': return `${M.POLICIES[M.policyAt(t(s, 'policy')).k][0]}政策
一項管理控制`;
      case 'antimal': { const a = M.antimalAt(t(s, 'antimal')), k = Math.min(a.k, M.FILES14.length); return `已掃描 ${Math.max(0, k)} / ${M.FILES14.length}，隔離 ${M.BAD14.slice(0, Math.max(0, k)).filter(Boolean).length}
v${M.PATCH.old} ${a.hit ? 'exploited' : 'exposed'}，v${M.PATCH.fixed} 已修補`; }
      case 'fw': { const f = M.fwAt(t(s, 'fw')), p = M.PKTS15[f.k], r = M.FW15[f.k]; return `${p[0]} ${p[1]} ${p[2]} ${p[0] === 'IN' ? 'from' : 'to'} ${p[3]}\n${f.scan >= 1 ? `規則 ${r + 1}:${M.RULES15[r][0]}` : "依序檢查規則"}`; }
      case 'ioc': { const k = M.iocAt(t(s, 'ioc')).k; return `${M.IOCS[k][1]} 項指標
在 ${M.IOCS[k][2]} 中發現`; }
      case 'choose': return `工具需要：簽章 ${M.TOOLS17.signature}，異常 ${M.TOOLS17.anomaly}
可負擔：${M.DEV17.map(d => d[2]).join(' · ')}`;
      case 'authlog': { const n = M.authAt(t(s, 'authlog')).n, e = M.LOG18[Math.max(0, n - 1)]; return `第 ${n} / ${M.LOG18.length} 行
${M.kindOf(e)}`; }
    }
    return '';
  },
});
