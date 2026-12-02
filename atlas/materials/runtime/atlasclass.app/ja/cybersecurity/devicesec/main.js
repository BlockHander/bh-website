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
      case 'login': { const l = M.loginAt(t(s, 'login')), x = M.TRY0[l.k]; return `入力「${x.p}」
ハッシュ ${M.short(x.h, 10)} ${l.res > 0.5 ? (x.ok ? "= 保存値と一致:ロック解除" : "≠ 保存値と不一致:ロック") : 'comparing'}`; }
      case 'devices': return `${M.KINDS.length}種類のコンピューティングデバイス
組み込み:低速、安価、記憶容量は最小限`;
      case 'malware': { const c = t(s, 'malware'); return `ワーム:${M.NPC}台中${M.infected(M.WORM_AT, c)}台が感染、クリック不要
ウイルス:${M.NPC}台中${M.infected(M.VIRUS_AT, c)}台、ファイルを開いた所だけ`; }
      case 'weak': { const w = M.weakAt(t(s, 'weak')); return `${w.k >= 0 && w.k < M.PORTS.length ? `ポート${M.PORTS[w.k][0]}を探索中` : w.run ? "自動実行:マルウェアが動作中" : 'waiting'}
開いているポート:${M.OPEN_PORTS.join(', ')}`; }
      case 'risk': { const r = M.RISKS[M.riskAt(t(s, 'risk')).k]; return `${r[0]} risk\n${r[4]}`; }
      case 'hash': { const k = M.hashAt(t(s, 'hash')).k; return `${M.INPUTS5[k].length}文字を入力、16進数64桁を出力
「${M.INPUTS5[0]}」と${M.DIFF5[k].length}桁が異なる`; }
      case 'collide': { const n = M.collideAt(t(s, 'collide')); return `${M.WORDS6.length}語中${n}語、出力${M.TOY_OUT}通り
${n > M.FIRST6 ? `${M.FIRST6 + 1}語目で衝突` : "まだ衝突なし"}`; }
      case 'salt': { const st = M.saltAt(t(s, 'salt')); return `${st.salted ? 'salted' : 'unsalted'}:どちらも「${M.PW7}」を使用
保存されたハッシュ ${st.salted ? 'differ' : 'identical'}`; }
      case 'onoff': { const c = t(s, 'onoff'), o = M.onoffAt(c); return `オンライン:${M.triedOnline(c)}回試行${M.triedOnline(c) >= M.LOCK ? "、ロックアウト" : ''}
オフライン:${o.off > M.HIT8 || (o.off === M.HIT8 && o.offW > 0.7) ? `${M.HIT8 + 1}回目の推測で解読` : "推測をハッシュ中"}`; }
      case 'spray': return `スプレー:パスワード1つ、アカウント${M.SPRAY.users.length}個
スタッフィング:デフォルトの組${M.STUFF.pairs.length}個、ルーター1台`;
      case 'crack': { const k = M.crackAt(t(s, 'crack')).k, b = M.BREACH10[k]; return `${b ? b.u : "ソルト付きハッシュ"}:${b && M.look10(b.h) ? `「${M.look10(b.h)}」を発見` : "テーブルにない"}
ソルトなし${M.BREACH10.length}個中${M.FOUND10.length}個を発見`; }
      case 'factors': { const f = M.factorsAt(t(s, 'factors')); return `与えられた要素 2つ中${(f.one > 0.5) + (f.two > 0.5)}
${f.open > 0.5 ? "MFA通過:開く" : "ドアは閉まったまま"}`; }
      case 'settings': return `${M.LEN12}文字、すべて${M.SETS[3][1]}:${M.human(M.secs(M.SETS[3][1] ** M.LEN12))}
小文字のみ:${M.human(M.secs(M.SETS[0][1] ** M.LEN12))}(毎秒10^${Math.log10(M.RATE12)}回)`;
      case 'policy': return `${M.POLICIES[M.policyAt(t(s, 'policy')).k][0]}ポリシー
管理的対策`;
      case 'antimal': { const a = M.antimalAt(t(s, 'antimal')), k = Math.min(a.k, M.FILES14.length); return `${M.FILES14.length}個中${Math.max(0, k)}個をスキャン、${M.BAD14.slice(0, Math.max(0, k)).filter(Boolean).length}個を隔離
v${M.PATCH.old} ${a.hit ? 'exploited' : 'exposed'}、v${M.PATCH.fixed} パッチ済み`; }
      case 'fw': { const f = M.fwAt(t(s, 'fw')), p = M.PKTS15[f.k], r = M.FW15[f.k]; return `${p[0]} ${p[1]} ${p[2]} ${p[0] === 'IN' ? 'from' : 'to'} ${p[3]}\n${f.scan >= 1 ? `ルール ${r + 1}：${M.RULES15[r][0]}` : "ルールを順に確認中"}`; }
      case 'ioc': { const k = M.iocAt(t(s, 'ioc')).k; return `${M.IOCS[k][1]}個の指標
${M.IOCS[k][2]}で発見`; }
      case 'choose': return `ツールに必要:シグネチャ${M.TOOLS17.signature}、異常検知${M.TOOLS17.anomaly}
余力:${M.DEV17.map(d => d[2]).join(' · ')}`;
      case 'authlog': { const n = M.authAt(t(s, 'authlog')).n, e = M.LOG18[Math.max(0, n - 1)]; return `${M.LOG18.length}行中${n}行目
${M.kindOf(e)}`; }
    }
    return '';
  },
});
