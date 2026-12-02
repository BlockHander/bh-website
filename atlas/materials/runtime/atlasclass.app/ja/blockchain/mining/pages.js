// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count, chance and amount comes from model.js (the toy blocks are mined there for real).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const pc = (v, d = 1) => `${(100 * v).toFixed(d)}%`;
const at = (s, k) => M.T(s, k);
const W = M.WINDOWS;

export const PAGES = [
  {
    kicker: "第4章", title: "プルーフ・オブ・ワーク", sub: "計算で買う合意",
    body: `
      <p class="lede">次のブロックを追加するのは誰でしょうか。「頼んだ人なら誰でも」なら、攻撃者は非常に多くの偽のノードを作って、全員に多数決で勝てます(<b>シビル攻撃</b>)。ビットコインは代わりに、偽造できないもの、つまり<b>計算</b>を求めます。</p>
      <p>ブロックを作るには、<b>マイナー</b>は、ハッシュが<b>目標値</b>を下回るヘッダーを見つけなければなりません。ハッシュはランダムに見え(そしてSHA-256はパズル親和的なので、1.6)、試す以外に方法はありません。<b>ナンス</b>を変え、ハッシュし、比べ、繰り返します。</p>
      <p>図では、試行がそれぞれ、あり得るすべてのハッシュの帯のどこかに落ちます。目標値が通すのは、${M.ZEROS} 個のゼロの十六進数で始まるハッシュだけで、一回の試行あたりの確率は 1 / 16<sup>${M.ZEROS}</sup> = ${n0(M.EXPECT)} です。この簡易ブロックは ${n0(M.MINED[0].tries)} 回目の試行で見つかりました。</p>
      ${pre([`${M.MINED[0].data}${M.MINED[0].nonce}`, `→ ${M.MINED[0].hash}`], { r: [1] })}
      <p>ナンスを見つけるのに ${n0(M.MINED[0].tries)} 回のハッシュがかかりましたが、確認するには一回で済みます。この非対称性が肝心です。ブロックは作るのに費用がかかり、検証は安く済みます。この章では、難易度(4.1)、タイミング(4.2)、再調整(4.3)、フォーク(4.4)、攻撃(4.5)、そしてそのすべてを賄う報酬(4.6)を扱います。</p>`,
    cam: { target: [ST.pow - 4, 1.6, 0], az: -4, el: 22, dist: 90 }, lit: 'target', look: {}, scene: 'pow',
    fig: "すべてのハッシュの帯の上に落ちる試行",
  },
  {
    kicker: '4.1', title: "目標値と難易度", sub: "ブロックに必要な試行の回数",
    body: `
      <p class="lede">ハッシュが 0 から 2<sup>256</sup> − 1 までのランダムな数なら、一回の試行が目標値 <i>T</i> を下回る確率は約 <i>T</i>/2<sup>256</sup> です。したがって、一ブロックにかかる試行回数は平均で次のとおりです。</p>
      <div class="eq">${tex(String.raw`\text{expected tries} = \frac{2^{256}}{T}`)}</div>
      <p>必要なゼロの十六進数が一桁増えるごとに、<i>T</i> は16分の一になり、仕事量は16倍になります。図では、ゼロを ${M.ZEROS} 個必要とする簡易ブロックを ${M.NBLK} 個採掘しました。試行回数は ${M.MINED.map(m => n0(m.tries)).join(', ')} で、平均は ${n0(Math.round(M.MEAN_TRIES))}、期待値は ${n0(M.EXPECT)} でした。各試行は新しいコイン投げなので、すぐに終わるブロックもあれば、平均の何倍もかかるブロックもあります。</p>
      <p>ビットコインは、目標値をヘッダーの4バイトの<b>bits</b>フィールドで表します。<b>難易度</b> <i>D</i> は、それを許される最も易しい目標値(難易度1、bits 0x1d00ffff)と比べたもので、これは約 2<sup>32</sup> ≈ ${n0(Math.round(M.D1_TRIES / 1e6) * 1e6)} 回の試行を要します。難易度 <i>D</i> では、一ブロックに約 <i>D</i> × 2<sup>32</sup> 回のハッシュがかかります。</p>
      <p>現在のマイニングは、二重のSHA-256だけを計算する専用チップ(ASIC)で行われ、各メンバーが示した仕事量に応じて報酬を分ける<b>プール</b>に組織されています。</p>`,
    cam: { target: [ST.tries, 3.8, -1], az: -2, el: 6, dist: 52 }, lit: 'triebars', look: {}, scene: 'tries',
    fig: "採掘された六つの簡易ブロック:ブロックごとの試行回数",
  },
  {
    kicker: '4.2', title: "ブロック時間はランダム", sub: "指数分布の待ち時間",
    body: `
      <p class="lede">毎秒何百万回もの独立した試行は、それぞれの成功確率はごくわずかですが、<b>ポアソン過程</b>をなします。ブロックは、ある平均の割合でランダムに到着します。次のブロックまでの待ち時間は<b>指数分布</b>に従います。</p>
      <div class="eq">${tex(String.raw`P(\text{wait} > t) = e^{-t/${M.MEAN}}`)}</div>
      <p>平均が ${M.MEAN} 分なら、30分を超えて待つ確率は e<sup>−3</sup> ≈ ${pc(M.P30)} で、一日に何度も起こります。直前のブロックから一分以内にブロックが出る確率は 1 − e<sup>−0.1</sup> ≈ ${pc(M.P1)} です。待ち時間の半分は ${M.MEDIAN.toFixed(1)} 分より短く(${M.MEAN} ln 2)、これが中央値です。</p>
      <p>この過程には記憶がありません。20分間ブロックが出ていなくても、今から先の期待される待ち時間は、やはり ${M.MEAN} 分です。マイナーはブロックに「近づいて」いるわけではありません。どの試行も新しく始まります。</p>
      <p>このランダムさが、くじを公平にします。ハッシュパワーの5%を持つマイナーは、だれが順番かを誰も調整しなくても、ブロックのおよそ5%を見つけます。</p>`,
    cam: { target: [ST.expo, 3.4, -1], az: -2, el: 6, dist: 50 }, lit: 'tail', look: {}, scene: 'expo',
    fig: "次のブロックまでの分数",
  },
  {
    kicker: '4.3', title: "再調整", sub: "ブロックを十分間隔に保つ",
    body: `
      <p class="lede">マイナーが増えると、毎秒のハッシュ数が増え、ブロックが速く出ます。${n0(M.WINDOW)} ブロックごとに、各ノードは目標値を再計算し、次の ${n0(M.WINDOW)} ブロックが二週間かかるようにします(${n0(M.WINDOW)} × ${M.MEAN} 分 = ${n0(M.WINDOW_MIN)} 分)。</p>
      <div class="eq">${tex(String.raw`D_\text{new} = D_\text{old} \times \frac{${M.WINDOW_MIN.toLocaleString('en-US').replace(',', '{,}')}\ \text{min}}{\text{actual minutes}}`)}</div>
      <p>実際の分数は、直近の ${n0(M.WINDOW)} ブロックにかかった時間です。変化は、どちら向きにも ${M.CLAMP} 倍までに制限されます。図では、ウィンドウ3でハッシュパワーが四分の一だけ増え、ブロックは ${W[2].interval.toFixed(0)} 分ごとに出ます。再調整で難易度は ${W[3].d.toFixed(2)} に上がり、間隔は ${W[3].interval.toFixed(0)} に戻ります。ウィンドウ6でハッシュパワーが開始時の ${M.POWER[5]} に下がると、次の再調整まで、ブロックは ${W[5].interval.toFixed(1)} 分に遅くなります。</p>
      ${tbl(['window', "ハッシュパワー", 'difficulty', "一ブロックあたりの分数"], W.map((w, i) => [i + 1, `×${w.h}`, w.d.toFixed(2), w.interval.toFixed(1)]))}
      <p>すべてのノードが、チェーン内のタイムスタンプから同じ新しい目標値を計算するので、誰かが知らせる必要はありません。</p>`,
    cam: { target: [ST.retarget, 3.4, -1], az: -2, el: 6, dist: 52 }, lit: 'interval', look: {}, scene: 'retarget',
    fig: "ハッシュパワーに追いつく難易度",
  },
  {
    kicker: '4.4', title: "フォークと最も重いチェーン", sub: "同時に二つのブロック",
    body: `
      <p class="lede">時には、二人のマイナーが数秒のうちに同じ高さでブロックを見つけます。各ブロックはネットワークの一部に広がり、ノードどうしで最新のブロックについて意見が分かれます。これが<b>フォーク</b>です。</p>
      <p>これを決着させる規則は、<b>累積した仕事量が最も多い</b>チェーン(くだけて言えば、最も長いチェーン)に従うことです。マイナーは、最初に見たブロックの上で採掘を続けます。次のブロックが A の上に見つかると、A の枝の仕事量が多くなり、すべてのノードがそちらに切り替えます。</p>
      <p>ブロック B は<b>ステイル</b>(よく孤立ブロックとも呼ばれる)になります。そのマイナーは報酬を失い、そのトランザクションはメモリプールに戻ります。その多くは A にも入っていて、すでに承認されています。</p>
      <p>つまり、最新のブロックはまだ確定していません。その上にブロックが積まれるたびに、切り替えは起こりにくくなります。ブロックの深さは、その<b>承認数</b>です。</p>
      <p>古いノードも受け入れるルール変更は<b>ソフトフォーク</b>(セグウィット、2017年)で、拒否されるものは<b>ハードフォーク</b>で、チェーンを分裂させることがあります。</p>`,
    cam: { target: [ST.fork + 3, 0.6, 0], az: -4, el: 44, dist: 76 }, lit: 'blockB', look: {}, scene: 'fork',
    fig: "次のブロックで決着するフォーク",
  },
  {
    kicker: '4.5', title: "承認数と51%攻撃", sub: "どれだけ深ければ安全か",
    body: `
      <p class="lede">支払いを取り消すには、攻撃者は、その支払いより前から、それを含まない、より長いチェーンを秘密裏に作り、正直なチェーンを追い抜かなければなりません。ハッシュパワーの割合 <i>q</i> の攻撃者と、正直な側の <i>p</i> = 1 − <i>q</i> との競争は、ランダムウォークです。</p>
      <p><i>q</i> &lt; <i>p</i> なら、<i>z</i> ブロック遅れた状態から追いつく確率は (<i>q</i>/<i>p</i>)<sup><i>z</i></sup> です。ビットコインのホワイトペーパーは、商店が待つ間の攻撃者の進み具合も加えて、<i>q</i> = 0.1 について次の表を得ています。</p>
      ${tbl(['z', 'P(attacker catches up)'], M.QTABLE.map(([z, p]) => [z, p.toFixed(7)]))}
      <p>確率は、承認が一つ増えるごとに指数関数的に下がります。0.1%を下回るには、商店は、ハッシュパワーの10%に対しては <i>z</i> = ${M.Z01[0][1]}、30%に対しては <i>z</i> = ${M.Z01[1][1]} が必要です。経験則では、6承認、約一時間です。</p>
      <p><i>q</i> ≥ ½ なら、攻撃者はいずれ必ず追いつきます。これが<b>51%攻撃</b>です。その場合でも、攻撃者にできるのは、自分や他人の最近のトランザクションを取り消したり検閲したりすることだけで、他人のコインを使うために署名を偽造することはできません。</p>`,
    cam: { target: [ST.race, 3.8, -1], az: -2, el: 6, dist: 50 }, lit: 'odds', look: {}, scene: 'race',
    fig: "深さごとの攻撃者の成功確率",
  },
  {
    kicker: '4.6', title: "報酬と供給量", sub: "なぜ誰かが採掘するのか",
    body: `
      <p class="lede">各ブロックの最初のトランザクションは<b>コインベース</b>で、入力がありません。これはマイナーに、<b>ブロック報酬</b>(新しいコイン)と、そのブロックのすべての手数料を支払います。</p>
      <p>ブロック報酬は50コインから始まり、${n0(M.HALVING)} ブロックごと、約 ${M.YEARS_PER_ERA.toFixed(0)} 年ごとに半減します。${M.HALVINGS.map(([y, s]) => `${s} in ${y}`).join(', ')} へと減っていきます。すべての期間を整数のサトシで合計すると(半減のたびに切り捨てられる)、これから存在する総量になります。</p>
      ${pre([`${M.supplyStr} coins`], { b: [0] })}
      <p>21百万にわずかに届きません。報酬は ${M.ERAS.length - 1} 回の半減後にゼロになり、それは2140年ごろです。それ以降、マイナーは手数料だけで報酬を得ます。</p>
      <p>報酬が、誠実なマイニングを最良の戦略にします。ハッシュパワーの大半を持つマイナーは、攻撃するよりチェーンを伸ばす方が多く稼げます。攻撃は、自分の報酬の価値を損なうからです。新しいコインは、さらに100ブロックが積まれてからでなければ使えないので、最終的にステイルになったブロックの報酬が使われることはありません。</p>`,
    cam: { target: [ST.supply - 0.5, 3.6, -1], az: -2, el: 6, dist: 70 }, lit: 'subsidy', look: {}, scene: 'supply',
    fig: "半減する報酬と、横ばいになる供給量",
  },
];

export const PLATES = {
  miner: { text: "マイナー:ヘッダーを作り、ナンスを変えながらハッシュし続ける。", facts: s => [['nonce', M.TRIES[M.powAt(at(s, 'pow')).k].nonce]] },
  hashes: { text: "あり得るすべてのハッシュを、小さい順に。各試行はランダムにどこかに落ちる。", facts: s => [["今回の試行", `${M.TRIES[M.powAt(at(s, 'pow')).k].hash.slice(0, 12)}…`]] },
  target: { text: `目標値:それより下のハッシュだけが有効。ここでは ${n0(M.EXPECT)} 回に1回。`, facts: () => [["必要なゼロの数", M.ZEROS], ["一回の試行あたりの確率", `${n0(M.EXPECT)} 分の 1`]] },
  triebars: { text: "各簡易ブロックに必要だったナンスの数。各試行は独立なので、回数は大きくばらつく。", facts: () => M.MINED.map((m, i) => [`block ${i + 1}`, n0(m.tries)]) },
  expect: { text: "試行回数の期待値:必要なゼロの十六進数一桁ごとに16。", facts: () => [['expected', n0(M.EXPECT)], ["ここでの平均", n0(Math.round(M.MEAN_TRIES))]] },
  density: { text: `次のブロックまでの待ち時間の指数密度、平均 ${M.MEAN} 分。`, facts: () => [['median', `${M.MEDIAN.toFixed(1)} min`]] },
  tail: { text: "色のついた面積:t より長く待つ確率。", facts: s => { const x = M.expoAt(at(s, 'expo')).x; return [['t', `${x.toFixed(0)} min`], ['chance', pc(M.pLonger(x))]]; } },
  interval: { text: "2016ブロックの各ウィンドウでの、一ブロックあたりの分数。", facts: () => W.map((w, i) => [`window ${i + 1}`, `${w.interval.toFixed(1)} min`]) },
  power: { text: "最初のウィンドウに対する、ハッシュパワーの合計。", facts: () => M.POWER.map((h, i) => [`window ${i + 1}`, `×${h}`]) },
  mainchain: { text: "フォークまでの合意されたチェーン。", facts: () => [['height', M.FORK_H]] },
  blockA: { text: "ブロック A:次のブロックを得る枝。したがって勝つ。", facts: () => [['status', "鎖の中"]] },
  blockB: { text: "ブロック B:有効だが、仕事量の少ない枝にある。そのトランザクションはメモリプールに戻る。", facts: () => [['status', 'stale']] },
  next: { text: "A の上に作られた次のブロック:A の枝の累積仕事量が多くなった。", facts: () => [['height', M.FORK_H + 2]] },
  odds: { text: "ナカモトの式:割合 q の攻撃者が、z ブロック遅れた状態から追い抜く確率。", facts: s => { const z = Math.round(M.raceAt(at(s, 'race')).z); return M.QS.map(q => [`q = ${q}、z = ${z}`, M.catchUp(q, z).toFixed(6)]); } },
  zdot: { text: "商店が選んだ深さ:支払いの上に積まれたブロックの数。", facts: s => [['z', Math.round(M.raceAt(at(s, 'race')).z)]] },
  subsidy: { text: "一ブロックあたりの新しいコイン:50、210,000ブロックごとに半減。", facts: () => M.ERAS.slice(0, 6).map((e, i) => [`era ${i + 1}`, e.sub / M.SAT]) },
  total: { text: "これまでに発行されたすべてのコイン。整数のサトシで合計。", facts: () => [['limit', M.supplyStr]] },
};
