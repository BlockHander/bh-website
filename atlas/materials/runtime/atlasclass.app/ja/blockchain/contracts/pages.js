// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count, fee and balance comes from model.js (the EVM trace and the drain are run there).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const at = (s, k) => M.T(s, k);
const pct = (a, b) => `${((b / a - 1) * 100).toFixed(1)}%`;

export const PAGES = [
  {
    kicker: "第6章", title: "スマートコントラクト", sub: "チェーン上に存在するプログラム",
    body: `
      <p class="lede">ビットコインのスクリプトは、コインを誰が使えるかを決めるだけです。イーサリアム(2015年)では、誰でも<b>スマートコントラクト</b>をデプロイできます。これは自分のアドレス、残高、ストレージを持つプログラムで、すべてのノードがまったく同じ方法で実行します。</p>
      <p>コントラクトは自分では何もしません。トランザクションがその関数を呼び出したときに実行され、結果はストレージに残って次の呼び出しに引き継がれます。次のSolidityのコントラクトは、呼び出し回数を数えます。</p>
      ${pre(["contract Counter {", "    uint256 public count;", "    function increment() public {", "        count = count + 1;", '    }', '}'], { r: [3] })}
      <p>すべてのノードがすべての呼び出しを実行し、同じ新しいストレージに到達しなければなりません。そのため、コントラクトは時計を読んだり、コインを投げたり、ウェブページを取得したりできません。チェーンの外にあるものは、トランザクションで持ち込む必要があります。</p>
      <p>この章では、コントラクトを動かす仕組み(6.1)、その利用料(6.2)、代表的なバグ(6.3)、トークン(6.4)、そしてベースチェーンの容量を超えるための二つの方法(6.5、6.6)を扱います。</p>`,
    cam: { target: [ST.counter - 3, 1.6, 0], az: -6, el: 26, dist: 52 }, lit: 'storage', look: {}, scene: 'counter',
    fig: "increment() の三回の呼び出し",
  },
  {
    kicker: '6.1', title: "EVM", sub: "スタックマシン。一ステップごとに支払いが必要",
    body: `
      <p class="lede">コントラクトは<b>イーサリアム仮想マシン</b>(EVM)用のバイトコードにコンパイルされます。EVMは256ビットのワードを使うスタックマシンで、ビットコインのスクリプトに似ていますが、ループ、ストレージ、他のコントラクトの呼び出しがあります。</p>
      <p>各オペコードは入力をスタックからポップし、結果をプッシュします。図では (2 + 3) × 4 を計算するプログラムを動かします。</p>
      ${tbl(['opcode', "実行後のスタック", "ここまでのガス"], M.TRACE.map(r => [r.op, r.stack.join(', '), r.gas]))}
      <p>オペコードにはそれぞれ固定の<b>ガス</b>コストがあります。${Object.entries(M.GAS).map(([k, v]) => `${k} ${v}`).join(', ')}。ストレージへの書き込みは桁違いに高く(数千ガス)、すべてのノードがそれを永久に保持しなければならないからです。</p>
      <p>ループが使えるので、プログラムが止まらない可能性があります。これをガスが解決します。トランザクションはガスの上限を設定し、プログラムが使い切ると停止して変更は取り消されますが、使ったガスの代金は支払われます。</p>`,
    cam: { target: [ST.evm - 1, 2.4, 0], az: -4, el: 14, dist: 50 }, lit: 'stack', look: {}, scene: 'evm',
    fig: "バイトコード、スタック、ガス",
  },
  {
    kicker: '6.2', title: "ガス代", sub: "燃やされるベースフィー",
    body: `
      <p class="lede">トランザクションの手数料は、使用ガス × ガス単価です。イーサの単純な送金には ${n0(M.TRANSFER_GAS)} ガスかかります。ロンドンアップグレード(2021年八月、EIP-1559)以降、単価は二つの部分からなります。</p>
      <div class="eq">${tex(String.raw`\text{fee} = \text{gas} \times (\text{base fee} + \text{tip})`)}</div>
      <p><b>ベースフィー</b>はプロトコルが決め、誰にも支払われず破棄、つまり<b>バーン</b>されます。<b>チップ</b>はブロックの提案者に支払われます。各ブロックにはガスの目標値があり、上限の半分です。次のブロックのベースフィーは、ブロックが目標より満杯なら上がり、空いていれば下がります。変化は最大でも12.5%です。</p>
      <div class="eq">${tex(String.raw`b_{n+1} = b_n\left(1 + \frac{1}{8}\cdot\frac{\text{used} - \text{target}}{\text{target}}\right)`)}</div>
      <p>図では、満杯のブロックが四つ続くと ${M.BASE0} gwei が ${M.BASES[4].toFixed(2)} gwei に上がります(毎回×1.125)。空のブロックが二つ続くと、毎回12.5%ずつ下がります。ガス上限が ${n0(M.LIMIT)} のとき、一ブロックに入る単純送金は最大 ${n0(M.MAX_TRANSFERS)} 件で、毎秒約 ${Math.round(M.MAX_TRANSFERS / M.BLOCK_S)} 件です。</p>`,
    cam: { target: [ST.fee - 2, 3.2, -1], az: -2, el: 6, dist: 50 }, lit: 'basefee', look: {}, scene: 'fee',
    fig: "需要に追従するベースフィー",
  },
  {
    kicker: '6.3', title: "リエントランシー", sub: "イーサリアムを分裂させたバグ",
    body: `
      <p class="lede">イーサを送るコントラクトは、受け取り側に制御を渡します。受け取り側が別のコントラクトなら、受け取ったときにコードが実行されます。送る側が自分の状態の更新を終えていなければ、そのコードが呼び戻してくることがあります。</p>
      ${pre(["function withdraw() public {", "    uint256 amount = balance[msg.sender];", "    (bool ok, ) = msg.sender.call{value: amount}(\"\");", '    require(ok);', "    balance[msg.sender] = 0;", '}'], { r: [2], b: [4] })}
      <p>金庫は先に送り(赤)、残高をゼロにするのは後です(青)。攻撃者のコントラクトは送金の最中に withdraw() をもう一度呼びます。そのたびに残高は ${M.DEPOSIT} ETH のままで、図では ${M.DRAIN.length} 回の呼び出しで ${M.VAULT} ETH がすべて奪われます。</p>
      <p>対策は、外部を呼ぶ前に状態を更新することです(「チェック・エフェクト・インタラクション」)。</p>
      <p>${M.DAO.date}、このバグにより、コントラクトが運営するクラウドファンディング型のベンチャーファンド The DAO から約 ${M.DAO.eth} ETH が流出しました。${M.DAO.fork}、イーサリアムは資金を戻すためにハードフォークしました。フォークを拒んだ人々は元のチェーンを保ち、それが現在のイーサリアムクラシックです。</p>`,
    cam: { target: [ST.reenter - 1, 1.6, 0], az: -4, el: 22, dist: 48 }, lit: 'attacker', look: {}, scene: 'reenter',
    fig: "引き出しを何度も繰り返す",
  },
  {
    kicker: '6.4', title: "トークン", sub: "コントラクトの中の台帳",
    body: `
      <p class="lede"><b>トークン</b>はチェーン本来のコインではありません。アドレスから数量への表を保持し、呼び出されるとそれを書き換えるコントラクトです。</p>
      ${pre(["mapping(address => uint256) public balanceOf;", '', "function transfer(address to, uint256 amount) public {", "    require(balanceOf[msg.sender] >= amount);", "    balanceOf[msg.sender] -= amount;", "    balanceOf[to] += amount;", '}'], { r: [4, 5] })}
      <p><b>ERC-20</b>標準(2015年提案)は、transfer、balanceOf、approve などの名前を定めているので、ウォレットや取引所はどのトークンも同じ方法で扱えます。図では、${M.SENDS.length} 回の送金が三人の保有者の間でトークンを動かしますが、合計は ${M.SUPPLY} のままです。</p>
      <p><b>ERC-721</b>トークンは非代替です。それぞれが固有のIDと一人の所有者を持つので、表は所有者から数量ではなく、IDから所有者を対応づけます。</p>
      <p>トークンは表にすぎないので、ルールを決めるのはコントラクトを書いた人です。追加発行できたり、アカウントを凍結できたりするものもあります。コードを読めば、そのトークンが本当は何なのかがわかります。</p>`,
    cam: { target: [ST.token - 1, 3.6, -1], az: -2, el: 6, dist: 48 }, lit: 'changed', look: {}, scene: 'token',
    fig: "一つのコントラクトの中の残高",
  },
  {
    kicker: '6.5', title: "ロールアップ", sub: "実行は別の場所で、決済はここで",
    body: `
      <p class="lede">すべてのノードがすべてのトランザクションを実行するので、ベースチェーンは遅く、容量は貴重です。<b>ロールアップ</b>は別のチェーンでトランザクションを実行し、圧縮したバッチと、結果の状態へのコミットメントをベースチェーンに投稿します。</p>
      <p>データがベースチェーン上にあるので、誰でもロールアップの状態を再構築でき、ユーザーはいつでも引き出せます。問題は、バッチの新しい状態が正しいとベースチェーンがどう知るかです。</p>
      ${tbl(['', "オプティミスティック・ロールアップ", "ZKロールアップ"], [['assumes', "異議がなければ有効", 'nothing'], ['proof', "誰かが異議を唱えた場合の不正証明", "バッチごとの有効性証明"], ['withdrawal', `異議申し立て期間を待つ(約${M.CHALLENGE_DAYS}日)`, "証明が検証されればすぐ"]])}
      <p>図では、${M.BATCH * M.BATCHES} 件のロールアップのトランザクションが ${M.BATCHES} 件の投稿になります。Dencunアップグレード(${M.BLOBS}、EIP-4844)以降、ロールアップはデータをより安価な<b>ブロブ</b>として投稿し、ノードはそれを約18日間保持します。</p>`,
    cam: { target: [ST.rollup + 1.5, 0.8, 0.5], az: -4, el: 40, dist: 64 }, lit: 'batch', look: {}, scene: 'rollup',
    fig: "多数のトランザクションが一つのバッチに",
  },
  {
    kicker: '6.6', title: "ペイメントチャネル", sub: "二つのトランザクションで多数の支払い",
    body: `
      <p class="lede">頻繁に支払い合う二者は、<b>チャネル</b>に資金をロックできます。一回のオンチェーン・トランザクションで、コインを両者の署名が必要なコントラクト(または2-of-2のマルチシグ)の下に置きます。</p>
      <p>以後の支払いは、その資金の新しい配分にすぎません。両者が署名して両者が保管し、ブロードキャストはしません。図では Alice が Bob に ${M.PAY} ETH を ${M.NPAY} 回支払い、配分は ${M.CHAN[0].join(' | ')} から ${M.CHAN[M.NPAY].join(' | ')} に変わります。投稿されるのは最終的な配分だけで、クローズのトランザクションで行われます。</p>
      <p>一方が自分に有利な古い配分を投稿した場合、もう一方には新しい署名済みの配分を投稿できる期間があります。ビットコインの<b>ライトニングネットワーク</b>では、不正をした側はチャネル内のすべてを失います。そのため、各自がチェーンを監視するか、監視役(ウォッチタワー)に報酬を払う必要があります。</p>
      <p>チャネルはつながってネットワークになります。Alice は Carol とのチャネルがなくても、Bob を経由して Carol に支払えます。ハッシュロックされた支払いは、経路全体で成立するか、まったく成立しないかのどちらかです。</p>`,
    cam: { target: [ST.channel - 1, 1, 1.5], az: -4, el: 30, dist: 56 }, lit: 'split', look: {}, scene: 'channel',
    fig: "チャネル内の支払い",
  },
];

export const PLATES = {
  contract: { text: "コントラクト:アドレスにあるコード。呼び出されるたびに、すべてのノードが実行する。", facts: () => [['functions', 'increment()']] },
  storage: { text: "コントラクトのストレージ:呼び出しの間もチェーン上に保持される一つの数。", facts: s => [['count', M.counterAt(at(s, 'counter')).count]] },
  callers: { text: "三つのトランザクション。それぞれが increment() を呼び出す。", facts: () => M.CALLS.map(c => [c, 'increment()']) },
  call: { text: "飛行中の呼び出し:count = count + 1。", facts: () => [['function', 'increment()']] },
  program: { text: "バイトコード。一ステップにつき一つのオペコード。", facts: () => M.PROG.map(([op, a], i) => [`step ${i + 1}`, a === undefined ? op : `${op} ${a}`]) },
  stack: { text: "スタック:一番上のワードが赤。", facts: s => { const r = M.TRACE[M.evmAt(at(s, 'evm')).k]; return [['after', r.op], ['stack', r.stack.join(', ')]]; } },
  gas: { text: "ここまでに使ったガス:各オペコードには固定のコストがある。", facts: s => [['gas', M.TRACE[M.evmAt(at(s, 'evm')).k].gas], ["プログラム全体", M.GAS_TOTAL]] },
  basefee: { text: "各ブロックのベースフィー(ガスあたりgwei)。燃やされる。", facts: () => M.BASES.slice(0, 6).map((b, i) => [`block ${i + 1}`, b.toFixed(2)]) },
  fullness: { text: "各ブロックで使われたガスの、上限に対する割合。目標は50%。", facts: () => M.FULL.slice(0, 6).map((f, i) => [`block ${i + 1}`, `${Math.round(f * 100)}%`]) },
  vault: { text: "金庫:残高をゼロにする前に送金する。", facts: s => { const k = M.reenterAt(at(s, 'reenter')).k; return [['left', `${k ? M.DRAIN[k - 1] : M.VAULT} ETH`]]; } },
  attacker: { text: "攻撃者のコントラクト:イーサを受け取ると、withdraw() をもう一度呼ぶ。", facts: s => [['taken', `${M.reenterAt(at(s, 'reenter')).k * M.DEPOSIT} ETH`], ['deposited', `${M.DEPOSIT} ETH`]] },
  coins: { text: "金庫のイーサ:一枚が攻撃者の預け入れで、残りは他の人のもの。", facts: () => [['total', `${M.VAULT} ETH`]] },
  loop: { text: "withdraw → 送金 → 受け取り → withdraw。残高がゼロにされる前に繰り返す。", facts: () => [["空にするまでの呼び出し回数", M.DRAIN.length]] },
  balances: { text: "balanceOf:トークンの保有者と数量の表。", facts: s => { const k = M.tokenAt(at(s, 'token')).k; return M.HOLDERS.map(([h], i) => [h, M.BALS[k][i]]); } },
  changed: { text: "直前の送金で変化した二つの残高。", facts: s => { const k = M.tokenAt(at(s, 'token')).k; return k ? [['from', M.HOLDERS[M.SENDS[k - 1][0]][0]], ['to', M.HOLDERS[M.SENDS[k - 1][1]][0]], ['amount', M.SENDS[k - 1][2]]] : [['transfers', 0]]; } },
  l2: { text: "ロールアップ:トランザクションが実行される別のチェーン。", facts: () => [["バッチサイズ", M.BATCH]] },
  txs: { text: "次のバッチを待つロールアップのトランザクション。", facts: s => [["ここまで", Math.floor(M.rollupAt(at(s, 'rollup')).n)]] },
  l1: { text: "ベースチェーン:各バッチのデータと状態へのコミットメントを保持する。", facts: () => [["2024年からのデータ", 'blobs']] },
  batch: { text: "バッチ:多数のロールアップのトランザクションを、ベースチェーンへの一回の投稿にまとめたもの。", facts: s => [['posted', Math.floor(M.rollupAt(at(s, 'rollup')).n / M.BATCH)]] },
  parties: { text: "Alice と Bob:新しい配分のたびに両者が署名する。", facts: () => [['locked', `${M.CH.alice + M.CH.bob} ETH`]] },
  split: { text: "チャネルの資金。Alice(青)と Bob(赤)の間で分けられている。", facts: s => { const k = M.channelAt(at(s, 'channel')).k; return [["Alice", M.CHAN[k][0]], ["おもり", M.CHAN[k][1]], ['payments', k]]; } },
  onchain: { text: "チェーンが目にする唯一の二つのトランザクション:オープンとクローズ。", facts: () => [["オンチェーン", 2], ['payments', M.NPAY]] },
};
