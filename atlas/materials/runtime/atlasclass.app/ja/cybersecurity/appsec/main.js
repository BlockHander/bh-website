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
      case 'sqli': { const q = M.sqliAt(t(s, 'sqli')); return `入力「${q.input}」
${q.out > 0.5 ? `${M.USERS.length}行中${rowsN(q.rows.length)}行が返された` : "クエリ実行中"}`; }
      case 'files': { const f = M.filesAt(t(s, 'files')); return `samは${f.admin ? "管理者" : "標準ユーザー"}
到達可能:${M.FILES.length}ファイル中${M.reach(f.admin).filter(Boolean).length}`; }
      case 'xss': { const x = M.xssAt(t(s, 'xss')); return `${x.stored ? "格納型(タイプII)" : "反射型(タイプI)"}
スクリプトが実行されたブラウザ:${x.stored ? M.XSS_VICTIMS.stored : M.XSS_VICTIMS.reflected}台中${x.run.filter(r => r > 0.5).length}台`; }
      case 'buf': { const b = M.bufAt(t(s, 'buf')); return `バッファ${M.BUF.size}バイト、入力${b.shown.length}
${b.shown.length > M.BUF.size ? `オーバーフロー:末尾を${b.shown.length - M.BUF.size}バイト超過` : "範囲内"}`; }
      case 'trav': { const v = M.travAt(t(s, 'trav')); return `リクエスト:${v.bad ? M.REQ_BAD : M.REQ_OK}
解決先:${v.path[v.path.length - 1]}`; }
      case 'cia': return "機密性 · 完全性 · 可用性\nデータ攻撃で失われうるもの";
      case 'states': return M.STATES.map(r => r[0]).join(' → ') + "\n使うにはデータの暗号化を解く必要がある";
      case 'labels': return `${M.FIELDS.length}項目:${M.KINDS.map(k => `${M.FIELDS.filter(f => f[1] === k).length} ${k}`).join(', ')}
それぞれ固有の法律や基準で保護される`;
      case 'models': { const m = M.modelsAt(t(s, 'models')), [p, o] = M.REQS[m.j], w = M.REQ_OUT[m.j]; return `${M.clock(m.h)} · ${M.PEOPLE[p][0]} → ${M.OBJECTS[o][0]}\n${w ? `${w}により拒否` : 'allowed'}`; }
      case 'blp': { const b = M.blpAt(t(s, 'blp')); return `主体:${M.LEVELS[M.SUBJ]}
${b.op[0]} ${M.LEVELS[b.op[1]]}:${b.ok ? 'allowed' : 'refused'}`; }
      case 'perms': { const p = M.permsAt(t(s, 'perms'), page.look.sym > 0.5); return `${p.cmd}\n${M.rwx(p.mode)} = ${M.octal(p.mode)}`; }
      case 'aes': return `AES:${M.AES.block}バイト(${M.AES.block * 8}ビット)のブロック
${M.AES.len}バイト → ${M.AES.blocks}ブロック、パディング${M.AES.pad}`;
      case 'pair': return "暗号化:受信者の公開鍵\n復号:受信者の秘密鍵";
      case 'keys': { const n = M.keysAt(t(s, 'keys')).n; return `${n}ビット鍵:${M.keyspace(n)}通りの鍵
平均試行回数${M.avgGuess(n)}`; }
      case 'san': { const k = M.sanAt(t(s, 'san')).k; return `「${M.SAN_IN[k]}」 → 「${M.SAN_OUT[k]}」
${M.SAN_IN[k].length - M.SAN_OUT[k].length}文字を除去`; }
      case 'honey': return `${M.ACCESS.length}件のアクセスを記録
${M.ALERT_AT + 1}行目に警告:ハニーポット`;
      case 'hash': return `記録時 ${M.H_BEFORE.slice(0, 10)}…
現在   ${M.H_AFTER.slice(0, 10)}…`;
      case 'logs': { const n = Math.min(M.LOG.length, Math.floor(M.logsAt(t(s, 'logs')).scan)); return `${M.LOG.length}行中${n}行を確認
検出${M.LOG_TAGS.slice(0, n).filter(Boolean).length}件`; }
    }
    return '';
  },
});
