// Chapter 5: impact of computing, on the shared book.
import { startBook } from '../engine/book.js';
import { buildWorld } from './world.js';
import { PAGES, PLATES } from './pages.js';
import * as M from './model.js';

startBook({
  no: 5, PAGES, PLATES, equations: false, clock0: 8.2,
  lookKeys: ['sym', 'ca'],
  buildWorld,
  state: (clock, reduced) => ({ c: clock, reduced }),
  readout(s, page) {
    switch (page.scene) {
      case 'pk': { const p = M.pkAt(M.U(s, 'pk')), locked = p.shut > 0.5 && p.reveal < 0.5;
        return `${locked ? 'encrypted' : p.reveal >= 0.5 ? 'decrypted' : 'plaintext'}: ${locked ? M.MSG.cipher : M.MSG.plain}\n${page.look.sym ? "一个共享密钥，或一对密钥" : page.look.ca ? "由证书颁发机构认证的公钥" : "加锁：公钥   解锁：私钥"}`; }
      case 'fx': { const u = M.U(s, 'fx'), shown = M.EFFECTS.filter(e => M.fxAt(u, e.ring) > 0.5);
        return `影响已涉及 ${M.EFFECTS.length} 中的 ${shown.length}
有益 ${shown.filter(e => e.kind === 'good').length}   有害 ${shown.filter(e => e.kind === 'bad').length}   两者兼有 ${shown.filter(e => e.kind === 'both').length}`; }
      case 'spread': return `用户 ${M.sharedAt(M.U(s, 'spread'))} / ${M.USERS}
每人分享给 ${M.SHARE.fan}`;
      case 'divide': { const d = M.divideAt(M.U(s, 'divide')); return M.PLACES.map((p, i) => `${p.name} ${i === 2 ? d.valleyOn : p.on}/${p.homes}`).join('   ') + "\n上网的家庭"; }
      case 'bias': return `训练数据：A ${M.TRAIN.a}，B ${M.TRAIN.b}
正确：A ${M.TEST.a}/${M.TEST.n}   B ${M.TEST.b}/${M.TEST.n}`;
      case 'crowd': return `报告 ${M.crowdCount(M.U(s, 'crowd'))} / ${M.CROWD_TOTAL}
${M.CROWD.devices} 名志愿者 × ${M.CROWD.each}`;
      case 'ip': return `副本 ${M.COPIES}   已注明出处 ${M.stripAt(M.U(s, 'ip')) > 0.5 ? M.COPIES - 1 : M.COPIES}
${M.stripAt(M.U(s, 'ip')) > 0.5 ? `副本 ${M.PLAGIARIZED + 1}：抄袭` : "全部已注明出处"}`;
      case 'lic': return `已被在此基础上创作 ${M.licAt(M.U(s, 'lic')).build} 次
分享 · 修改 · 自由阅读`;
      case 'mon': { const t = Math.min(M.MON.shown, Math.floor(M.U(s, 'mon') * M.RUN.mon / M.MON.every)); return `读数 ${t}
每小时 ${M.PER_HOUR.toLocaleString('en-US')} 次`; }
      case 'pii': { const c = M.clueCount(M.U(s, 'pii')); return `数据项 ${c} / ${M.CLUES.length}
符合的人 ${M.LEFT[c]} / ${M.TOWN}`; }
      case 'auth': { const a = M.authAt(M.U(s, 'auth')); return a.ownOn ? `所有者：通过 ${M.LAYERS.length} 层中的 ${Math.min(M.LAYERS.length, Math.floor(a.own))} 层` : `攻击者：通过 ${M.LAYERS.length} 层中的 ${a.att >= 1 ? 1 : 0} 层
只有被盗的密码`; }
      case 'mal': { const n = M.infectedAt(M.U(s, 'mal')).filter(Boolean).length; return `被感染的程序 ${n} / ${M.PROGS.length}`; }
      case 'net': return `接入点“${M.NET.name}”：恶意
数据包被读取并篡改`;
    }
    return '';
  },
});
export const PRACTICE = {};
