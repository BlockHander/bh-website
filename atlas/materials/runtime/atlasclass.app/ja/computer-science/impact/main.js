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
        return `${locked ? 'encrypted' : p.reveal >= 0.5 ? 'decrypted' : 'plaintext'}: ${locked ? M.MSG.cipher : M.MSG.plain}\n${page.look.sym ? "共通の鍵1つ、または鍵のペア" : page.look.ca ? "認証局が証明した公開鍵" : "錠をかける：公開鍵   錠を開ける：秘密鍵"}`; }
      case 'fx': { const u = M.U(s, 'fx'), shown = M.EFFECTS.filter(e => M.fxAt(u, e.ring) > 0.5);
        return `影響が及んだもの ${shown.length}／${M.EFFECTS.length}
有益 ${shown.filter(e => e.kind === 'good').length}   有害 ${shown.filter(e => e.kind === 'bad').length}   両方 ${shown.filter(e => e.kind === 'both').length}`; }
      case 'spread': return `ユーザー ${M.sharedAt(M.U(s, 'spread'))}／${M.USERS}
それぞれが${M.SHARE.fan}人に共有`;
      case 'divide': { const d = M.divideAt(M.U(s, 'divide')); return M.PLACES.map((p, i) => `${p.name} ${i === 2 ? d.valleyOn : p.on}/${p.homes}`).join('   ') + "\nオンラインの家"; }
      case 'bias': return `訓練データ：A ${M.TRAIN.a}、B ${M.TRAIN.b}
正解：A ${M.TEST.a}/${M.TEST.n}   B ${M.TEST.b}/${M.TEST.n}`;
      case 'crowd': return `報告 ${M.crowdCount(M.U(s, 'crowd'))}／${M.CROWD_TOTAL}
${M.CROWD.devices}人のボランティア × ${M.CROWD.each}`;
      case 'ip': return `コピー ${M.COPIES}   出典明記 ${M.stripAt(M.U(s, 'ip')) > 0.5 ? M.COPIES - 1 : M.COPIES}
${M.stripAt(M.U(s, 'ip')) > 0.5 ? `コピー${M.PLAGIARIZED + 1}：盗用` : "すべて出典を明記"}`;
      case 'lic': return `${M.licAt(M.U(s, 'lic')).build}回、土台として使われた
共有・改変・自由に閲覧`;
      case 'mon': { const t = Math.min(M.MON.shown, Math.floor(M.U(s, 'mon') * M.RUN.mon / M.MON.every)); return `読み取り値 ${t}
1時間あたり${M.PER_HOUR.toLocaleString('en-US')}`; }
      case 'pii': { const c = M.clueCount(M.U(s, 'pii')); return `データ ${c}／${M.CLUES.length}
一致する人 ${M.LEFT[c]}／${M.TOWN}`; }
      case 'auth': { const a = M.authAt(M.U(s, 'auth')); return a.ownOn ? `持ち主：${M.LAYERS.length}層中${Math.min(M.LAYERS.length, Math.floor(a.own))}層を通過` : `攻撃者：${M.LAYERS.length}層中${a.att >= 1 ? 1 : 0}層を通過
パスワードだけを盗んだ場合`; }
      case 'mal': { const n = M.infectedAt(M.U(s, 'mal')).filter(Boolean).length; return `感染したプログラム ${n}／${M.PROGS.length}`; }
      case 'net': return `アクセスポイント「${M.NET.name}」：不正
パケットが読まれ、書き換えられる`;
    }
    return '';
  },
});
export const PRACTICE = {};
