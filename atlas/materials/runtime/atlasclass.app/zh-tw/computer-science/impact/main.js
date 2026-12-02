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
        return `${locked ? 'encrypted' : p.reveal >= 0.5 ? 'decrypted' : 'plaintext'}: ${locked ? M.MSG.cipher : M.MSG.plain}\n${page.look.sym ? "一把共用金鑰，或一對金鑰" : page.look.ca ? "由憑證授權單位認證的公開金鑰" : "上鎖：公開金鑰   解鎖：私密金鑰"}`; }
      case 'fx': { const u = M.U(s, 'fx'), shown = M.EFFECTS.filter(e => M.fxAt(u, e.ring) > 0.5);
        return `影響擴及 ${M.EFFECTS.length} 中的 ${shown.length}
有益 ${shown.filter(e => e.kind === 'good').length}   有害 ${shown.filter(e => e.kind === 'bad').length}   兩者皆是 ${shown.filter(e => e.kind === 'both').length}`; }
      case 'spread': return `使用者 ${M.sharedAt(M.U(s, 'spread'))} / ${M.USERS}
每人分享給 ${M.SHARE.fan}`;
      case 'divide': { const d = M.divideAt(M.U(s, 'divide')); return M.PLACES.map((p, i) => `${p.name} ${i === 2 ? d.valleyOn : p.on}/${p.homes}`).join('   ') + "\n上網的住家"; }
      case 'bias': return `訓練資料：${M.TRAIN.a} 個 A、${M.TRAIN.b} 個 B
答對：A ${M.TEST.a}/${M.TEST.n}   B ${M.TEST.b}/${M.TEST.n}`;
      case 'crowd': return `回報 ${M.crowdCount(M.U(s, 'crowd'))} / ${M.CROWD_TOTAL}
${M.CROWD.devices} 位志工 × ${M.CROWD.each}`;
      case 'ip': return `複本 ${M.COPIES}   已標明出處 ${M.stripAt(M.U(s, 'ip')) > 0.5 ? M.COPIES - 1 : M.COPIES}
${M.stripAt(M.U(s, 'ip')) > 0.5 ? `複本 ${M.PLAGIARIZED + 1}：抄襲` : "全部標明出處"}`;
      case 'lic': return `被引用為基礎 ${M.licAt(M.U(s, 'lic')).build} 次
分享 · 修改 · 自由閱讀`;
      case 'mon': { const t = Math.min(M.MON.shown, Math.floor(M.U(s, 'mon') * M.RUN.mon / M.MON.every)); return `讀數 ${t}
每小時 ${M.PER_HOUR.toLocaleString('en-US')}`; }
      case 'pii': { const c = M.clueCount(M.U(s, 'pii')); return `資料 ${c} / ${M.CLUES.length} 項
符合的人 ${M.LEFT[c]} / ${M.TOWN}`; }
      case 'auth': { const a = M.authAt(M.U(s, 'auth')); return a.ownOn ? `擁有者：通過 ${M.LAYERS.length} 層中的 ${Math.min(M.LAYERS.length, Math.floor(a.own))} 層` : `攻擊者：通過 ${M.LAYERS.length} 層中的 ${a.att >= 1 ? 1 : 0} 層
只偷到密碼`; }
      case 'mal': { const n = M.infectedAt(M.U(s, 'mal')).filter(Boolean).length; return `被感染的程式 ${n} / ${M.PROGS.length}`; }
      case 'net': return `存取點「${M.NET.name}」：惡意
封包被讀取並被更改`;
    }
    return '';
  },
});
export const PRACTICE = {};
