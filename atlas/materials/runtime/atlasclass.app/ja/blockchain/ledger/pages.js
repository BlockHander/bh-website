// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every amount, hash and count comes from model.js; the genesis header is rebuilt and hashed there.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const at = (s, k) => M.T(s, k);
const U = M.UTXO, G = M.GENESIS;

export const PAGES = [
  {
    kicker: "第3章", title: "トランザクションとブロック", sub: "全員が持つ台帳",
    body: `
      <p class="lede">銀行は台帳を一つだけ持ち、全員がそれを信頼します。ブロックチェーンには銀行がありません。<b>すべてのノードが自分の完全な写しを持ち</b>、その内容について合意しなければなりません。</p>
      <p>難しいのは<b>二重支払い</b>です。デジタルのお金はただのデータで、データはコピーできます。Alice が同じコインを Bob と Carol の両方に送るのを、何が防ぐのでしょうか。台帳の管理者が一人なら、その人が二つ目の支払いを拒みます。いなければ、どちらの支払いが先だったかについて、すべてのノードが合意しなければなりません。</p>
      <p>答えは二つの半分からなります。この章はその前半です。支払いがどう書かれ(<b>トランザクション</b>、3.1〜3.3)、どうまとめられ(<b>ブロック</b>、3.4〜3.5)、まだブロックに入っていない支払いをノードがどう保持するか(3.6)を扱います。第4章と第5章が後半で、どのブロックを有効とするかをノードがどう合意するかを扱います。</p>
      <p>図では、支払いが一つのノードを出て、ピアツーピアで中継され、${M.NODES} 個すべてに行き渡ります。</p>`,
    cam: { target: [ST.ledger, 0.8, 0], az: -4, el: 40, dist: 58 }, lit: 'payment', look: {}, scene: 'ledger',
    fig: "すべてのノードに中継される支払い",
  },
  {
    kicker: '3.1', title: "未使用の出力", sub: "ビットコインのコインは出力",
    body: `
      <p class="lede">ビットコインにはアカウント残高がありません。トランザクションは、以前のトランザクションの出力を<b>消費</b>し、<b>新しい出力を作り</b>ます。自分が持つコインとは、自分の鍵にロックされた<b>未使用トランザクション出力</b>(UTXO)のことです。</p>
      <p>出力は紙幣のように<b>丸ごと</b>消費されます。Bob に ${M.coins(U.outs[0][1])} を支払うために、Alice は ${U.ins.map(([, v]) => M.coins(v)).join(' and ')} の出力を消費し(合計 ${M.coins(M.IN_SUM)})、Bob 宛てに ${M.coins(U.outs[0][1])} の出力を作り、自分宛てに ${M.coins(U.outs[1][1])} の出力を<b>お釣り</b>として作ります。</p>
      ${pre([...U.ins.map(([w, v]) => `in    ${M.coins(v).padStart(6)}  ${w}`), ...U.outs.map(([w, v]) => `out   ${M.coins(v).padStart(6)}  ${w}`), `手数料   ${M.coins(M.FEE).padStart(6)}  入力 − 出力`], { r: [0, 1], b: [2, 3] })}
      <p>入力から出力を引いたもの、ここでは ${M.coins(M.FEE)} が、そのトランザクションを取り込む人への<b>手数料</b>です。金額は整数の<b>サトシ</b>です(1コイン = ${n0(M.SAT)})。</p>
      <p>ノードは、トランザクションを未使用出力の集合と照らして検査します。各入力はその中に含まれていなければならず、消費されると取り除かれるので、二回目の消費は無効です。</p>`,
    cam: { target: [ST.utxo, 1.2, 0.4], az: -4, el: 30, dist: 58 }, lit: 'tx', look: {}, scene: 'utxo',
    fig: "二つの出力を消費し、二つを作る",
  },
  {
    kicker: '3.2', title: "ロッキングスクリプト", sub: "出力を使える人",
    body: `
      <p class="lede">各出力には小さなプログラム、<b>ロッキングスクリプト</b>が付いています。それを使うには、使う側が<b>アンロッキングスクリプト</b>を渡します。ノードはこの二つをスタック上でいっしょに実行し、実行がTRUEで終わった場合にだけ、出力を使えます。</p>
      <p>よく使われる「公開鍵ハッシュへの支払い」(P2PKH)のロックは、<i>これにハッシュされる公開鍵と、それによる有効な署名を示せ</i>という意味です。</p>
      ${pre(M.RUN_OK.trace.map(([op, st]) => `${op.padEnd(15)} [${st.join(', ')}]`), { b: [0, 1], r: [M.SCRIPT.length - 1] })}
      <p>OP_DUP は鍵を複製し、OP_HASH160 はそれをハッシュします(SHA-256、続いてRIPEMD-160)。OP_EQUALVERIFY は、ロックのハッシュと異なればスクリプトを止めます。OP_CHECKSIG は署名を検査し、TRUE を残します。</p>
      <p>別の鍵なら、ハッシュが異なり、スクリプトは OP_EQUALVERIFY で止まります(ここでの実行結果:${M.RUN_BAD.ok ? 'passes' : 'fails'})。スクリプトにはループがないので、どのスクリプトもすぐに終わります。</p>`,
    cam: { target: [ST.script - 1.4, 2.6, -1], az: 0, el: 10, dist: 46 }, lit: 'stack', look: {}, scene: 'script',
    fig: "スタック上で実行されるP2PKHスクリプト",
  },
  {
    kicker: '3.3', title: "アカウントとナンス", sub: "イーサリアムは残高を保持する",
    body: `
      <p class="lede">イーサリアムは、代わりに<b>アカウントモデル</b>を使います。状態はアカウントの表で、各アカウントには<b>残高</b>と<b>ナンス</b>(これまでに送ったトランザクションの数)があります。</p>
      <p>トランザクションは「Alice から Bob へ ${M.coins(M.ACCT.send)} を移す」と述べ、Alice のナンス(${M.ACCT.nonce})を載せ、署名されます。Alice の残高でまかなえて、ナンスが現在のナンスと等しい場合にだけ有効です。その後、Alice は ${M.coins(M.AFTER.alice)} でナンスは ${M.AFTER.nonce}、Bob は ${M.coins(M.AFTER.bob)} になります。</p>
      ${tbl(['', "UTXO(ビットコイン)", "アカウント(イーサリアム)"], [['state', "未使用出力の集合", "アカウントごとの残高とナンス"], ["支払い", "出力を丸ごと消費し、お釣りを作る", "残高を引いたり足したりする"], ["リプレイを防ぐ", "出力は一回しか使えない", "各ナンスは一回しか使えない"]])}
      <p>ナンスは<b>リプレイ</b>を防ぎます。誰でも Alice の署名済みトランザクションを再送できますが、そのナンスはすでに使われているので、拒否されます。</p>`,
    cam: { target: [ST.account, 1.4, 0], az: -4, el: 20, dist: 54 }, lit: 'acctx', look: {}, scene: 'account',
    fig: "送金と、拒否されたリプレイ",
  },
  {
    kicker: '3.4', title: "ブロックヘッダー", sub: "すべてにコミットする80バイト",
    body: `
      <p class="lede"><b>ブロック</b>は、トランザクションの束と<b>ヘッダー</b>からなります。ビットコインのヘッダーは ${M.HEADER_BYTES} バイトで、六つのフィールドがあります。</p>
      ${tbl(['field', 'bytes', "保持するもの"], M.FIELDS.map(([f, b], i) => [f, b, ["ルールのバージョン", "前のヘッダーのハッシュ", "トランザクションのマークルルート", "1970年からの秒数", "目標値(第4章)", "マイナーが変えるもの"][i]]))}
      <p>ヘッダーをハッシュすると、<b>マークルルート</b>を通じてすべてのトランザクションに、前のハッシュを通じてそれ以前のすべての履歴にコミットしたことになります。</p>
      <p>図はビットコイン最初のヘッダー、<b>ジェネシスブロック</b>(${M.GENESIS_DATE})を再構成し、SHA-256で二回ハッシュします。</p>
      ${pre([M.GENESIS_HASH], { r: [0] })}
      <p>結果は公開されているハッシュと${G.ok ? 'matches' : "一致しない"}、${M.ZEROS} 個のゼロの十六進数で始まります(第4章)。</p>`,
    cam: { target: [ST.header, 1.6, -0.8], az: -4, el: 26, dist: 76 }, lit: 'header', look: {}, scene: 'header',
    fig: "ジェネシスヘッダーをフィールドごとに",
  },
  {
    kicker: '3.5', title: "ブロックのチェーン", sub: "一つの支払いを変えると、それ以降のすべてのブロックが壊れる",
    body: `
      <p class="lede">各ヘッダーは、前のヘッダーのハッシュを持ちます。第1章のハッシュポインタとマークル木が、ここで組み合わさります。トランザクションはそのブロックのマークルルートに、ルートはヘッダーのハッシュに、そのハッシュは次のヘッダーにカバーされます。</p>
      <p>図では、誰かがブロック ${M.EDIT.b + 1} の「${esc(M.BLOCKS[M.EDIT.b][M.EDIT.i])}」を「${esc(M.EDIT.to)}」に変えます。ブロックのマークルルートが変わるので、ヘッダーのハッシュが変わり、ブロック ${M.EDIT.b + 2} の前ブロックへのポインタが一致しなくなります。それを直すとブロック ${M.EDIT.b + 2} のハッシュが変わり、最新のブロックまで同じことが続きます。</p>
      ${pre(M.HDR.map((h, i) => `ブロック ${i + 1}  ルート ${h.root.slice(0, 8)} → ${M.HDR_T[i].root.slice(0, 8)}   ハッシュ ${h.hash.slice(0, 8)} → ${M.HDR_T[i].hash.slice(0, 8)}`), { r: M.HDR.map((_, i) => i).filter(i => i >= M.EDIT.b) })}
      <p>つまり、<b>最新のブロックのハッシュ</b>だけを知っているノードは、履歴全体を検査できます。履歴を書き換えるには、それ以降のブロックをすべてやり直さなければならず、第4章では、各ブロックをやり直すのに高いコストがかかるようにします。</p>`,
    cam: { target: [ST.blocks, 0.6, 0], az: -4, el: 52, dist: 100 }, lit: 'edited', look: {}, scene: 'blocks',
    fig: "編集された支払いが次のポインタを壊す",
  },
  {
    kicker: '3.6', title: "メモリプールと二重支払い", sub: "ブロックを待っている",
    body: `
      <p class="lede">新しいトランザクションは各ノードに検査され、<b>メモリプール</b>に保持されます。これは、まだブロックに入っていない有効なトランザクションの集まりです。ブロックの空きには限りがあるので、マイナーは<b>サイズあたりの手数料</b>が最も高いトランザクションを選びます。</p>
      <p>図では、ブロックの空きは ${M.CAP} vB(仮想バイト)です。マイナーは手数料率の高いものから順に取り、${M.BLOCK.inBlock.length}:${M.BLOCK.inBlock.map(t => t[0]).join(', ')} を詰め、手数料として ${n0(M.BLOCK.fees)} サトシを得ます。実際のビットコインのブロックは、2017年のセグウィットのアップグレード以降、${n0(M.MAX_WEIGHT)} ウェイトユニット(vBで約百万)に制限されています。</p>
      <p>${M.CONFLICT[0]} と ${M.CONFLICT[1]} は、同じ出力を消費します。これが<b>二重支払い</b>です。どちらも単独なら有効ですが、チェーンに入れるのは一方だけです。マイナーは手数料の高い ${M.WINNER} を取ります。ブロックが受理されると、${M.LOSER} は無効になり、すべてのメモリプールから捨てられます。</p>
      <p>したがって、商店はメモリプールにある支払いを信用してはいけません。支払う側は、手数料の高い競合するトランザクションで競り勝てるからです。どれだけ深ければ安全かは第4章で扱います。</p>`,
    cam: { target: [ST.mempool, 0.6, 0], az: -4, el: 50, dist: 62 }, lit: 'double', look: {}, scene: 'mempool',
    fig: "最も高い手数料率がブロックを満たす",
  },
];

export const PLATES = {
  nodes: { text: "すべてのフルノードはチェーン全体を保持し、すべてのブロックとトランザクションを自分で検査する。", facts: () => [['nodes', M.NODES]] },
  payment: { text: "支払いは、すべてのノードに行き渡るまで、ノードからノードへ中継される。", facts: s => [['spread', `${Math.round(100 * M.ledgerAt(at(s, 'ledger')).spread)}%`]] },
  inputs: { text: "Alice が持つ未使用出力。それぞれ丸ごと消費される。", facts: () => U.ins.map(([w, v], i) => [`input ${i + 1}`, M.coins(v)]) },
  tx: { text: "トランザクション:消費する出力への参照、Alice の署名、新しい出力。", facts: () => [['in', M.coins(M.IN_SUM)], ['out', M.coins(M.OUT_SUM)], ['fee', M.coins(M.FEE)]] },
  outputs: { text: "新しい出力:Bob への支払いと、Alice に戻るお釣り。", facts: () => U.outs.map(([w, v]) => [esc(w), M.coins(v)]) },
  fee: { text: "手数料:入力から出力を引いたもの。トランザクションを取り込んだマイナーが受け取る。", facts: () => [['fee', `${M.coins(M.FEE)}(${n0(M.FEE)} サトシ)`]] },
  code: { text: "アンロッキングスクリプト(青:署名と公開鍵)に、ロッキングスクリプトが続く。", facts: () => [['items', M.SCRIPT.length]] },
  stack: { text: "スタック。一番上がTRUEで終われば、スクリプトは成功。", facts: s => { const k = M.scriptAt(at(s, 'script')).step; return [['step', `${k} of ${M.SCRIPT.length}`], ['op', k ? esc(M.SCRIPT[k - 1]) : '—']]; } },
  accounts: { text: "二つのアカウント。それぞれ残高とナンスを持つ。", facts: s => { const a = M.accountAt(at(s, 'account')).applied; return [["Alice", `${M.coins(a ? M.AFTER.alice : M.ACCT.alice)}、ナンス ${a ? M.AFTER.nonce : M.ACCT.nonce}`], ["おもり", M.coins(a ? M.AFTER.bob : M.ACCT.bob)]]; } },
  acctx: { text: "署名された送金。送り手のナンスを載せている。", facts: () => [['amount', M.coins(M.ACCT.send)], ['nonce', M.ACCT.nonce]] },
  replay: { text: "同じ署名済みトランザクションを、別の人が再送したもの。ナンスは使用済みなので、拒否される。", facts: () => [['nonce', `${M.ACCT.nonce}(使用済み)`]] },
  header: { text: "ビットコインのブロックヘッダー:六つのフィールド、80バイト。", facts: () => M.FIELDS.map(([f, b]) => [f, `${b} bytes`]) },
  hdrhash: { text: "ブロックのハッシュ:ヘッダーの80バイトにSHA-256を二回適用したもの。", facts: () => [["ジェネシスのハッシュ", `${M.GENESIS_HASH.slice(0, 16)}…`], ["公開値と一致", G.ok ? 'yes' : 'no']] },
  chain: { text: "四つのブロック。各ヘッダーは、前のヘッダーのハッシュと、そのトランザクションのマークルルートを持つ。", facts: () => [["最新のハッシュ", M.HDR.at(-1).hash.slice(0, 16)]] },
  prevs: { text: "前ブロックのハッシュ:チェーンを作るハッシュポインタ。", facts: () => M.HDR.slice(1).map((h, i) => [`block ${i + 2}`, h.prev.slice(0, 12)]) },
  edited: { text: "後から一つのトランザクションが変更された:そのブロックのルートとハッシュが変わり、次のポインタが壊れる。", facts: () => [['was', esc(M.BLOCKS[M.EDIT.b][M.EDIT.i])], ['now', esc(M.EDIT.to)]] },
  pool: { text: "メモリプール:取り込まれるのを待つ有効なトランザクション。それぞれがvBあたりのサトシで表した手数料率を支払う。", facts: () => [['waiting', M.POOL.length]] },
  newblock: { text: `次のブロック:入りきらなくなるまで、手数料率の順に詰められる。`, facts: () => [['space', `${M.CAP} vB 中 ${M.BLOCK.size}`], ['fees', `${n0(M.BLOCK.fees)} sat`]] },
  double: { text: "同じ出力を消費する二つのトランザクション。マイナーは手数料の高い方を残し、もう一方は無効になる。", facts: () => [['kept', M.WINNER], ['dropped', M.LOSER]] },
};
