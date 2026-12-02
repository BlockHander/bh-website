// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const n0 = x => x.toLocaleString('en-US');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const H = M.HALF, P = M.PERM, S = M.STARS;

export const PAGES = [
  {
    kicker: "第1章", title: "標本空間と場合の数", sub: "数え上げとしての確率",
    body: `
      <p class="lede">部屋に何人いれば、そのうちの二人が誕生日を共有する確率が、しない確率より高くなるでしょうか。365 日に分かれるのに、答えはたった ${H} 人です。</p>
      <p>図の曲線は、1 人から ${M.BDAY.max} 人までのすべての部屋の大きさについて、その確率を正確に計算したものです。<i>n</i> = ${H} で 1/2 を超え（${f(M.pMatch(H), 4)}）、<i>n</i> = ${M.N99} で 0.99 に達します。輪は一年で、玉は誕生日の上に並ぶ ${H} 人の部屋です。</p>
      <p>直感が外れるのは、この問いが特定の一人についてのものではないからです。${H} 人からは ${M.PAIRS(H)} 組のペアができ、どのペアも一致の機会になります。</p>
      <p>この章では、確率を基礎から組み立てます。まず<b>標本空間</b>と三つの公理から始めます。結果がすべて同様に確からしいとき、確率は数え上げになるので、この章の残りは上手に数える方法です。乗法の規則、順列と組合せ、包除原理、そして星と棒です。</p>
      <p>この科目は、大学で初めて学ぶ確率論の中心で、一年間の微積分のあとに、数学、統計学、工学、情報科学、経済学を学ぶ学生が履修する内容です。</p>`,
    cam: { target: [ST.birthday - 1.6, 3.3, 0], az: -6, el: 5, dist: 46 }, lit: 'room', look: {}, scene: 'birthday',
    fig: "二人、同じ誕生日",
  },
  {
    kicker: '1.1', title: "標本空間と公理", sub: "確率とは何かを、三つの規則で",
    body: `
      <p class="lede">実験の<b>標本空間</b> S は、起こりうるすべての結果の集合です。<b>事象</b>は S の部分集合です。確率関数 P は、各事象に数を割り当てます。</p>
      <p>コインを三回投げます。S は 2 × 2 × 2 = 8 通りの結果をもち、HHH から TTT までです。事象 A「表が二回以上」は部分集合 {HHH, HHT, HTH, THH} です。事象 B「一回目が表」は {HHH, HHT, HTH, HTT} です。</p>
      <p>事象は集合なので、集合の言葉がそのまま事象の言葉です。A ∪ B（「A または B」）は少なくとも一方が起これば起こり、A ∩ B（「A かつ B」）は両方が起これば起こり、A<sup>c</sup> は A が起こらなければ起こります。</p>
      <p><b>公理。</b>1933年、アンドレイ・コルモゴロフは、確率のすべてが三つの規則から導かれることを示しました。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&1.\ \ P(A) \ge 0 \text{ for every event } A \\ &2.\ \ P(S) = 1 \\ &3.\ \ P(A_1 \cup A_2 \cup \cdots) = P(A_1) + P(A_2) + \cdots \\ &\qquad \text{if } A_1, A_2, \ldots \text{ are disjoint}\end{aligned}`)}</div>
      <p>ほかはすべてその帰結です。A と A<sup>c</sup> は排反で S を埋め尽くすので、P(A<sup>c</sup>) = 1 − P(A) です。A ⊆ B なら P(A) ≤ P(B) です。A ∪ B を排反な部分に分けると、<b>加法定理</b>が得られます。</p>
      <div class="eq">${tex(String.raw`P(A \cup B) = P(A) + P(B) - P(A \cap B) = \tfrac{${M.NA}}{8} + \tfrac{${M.NB}}{8} - \tfrac{${M.NAB}}{8} = \tfrac{${M.NAorB}}{8}`)}</div>
      <p>重なりの HHH、HHT、HTH は、P(A) で一度、P(B) でもう一度数えられるので、一度引きます。図では、八つの結果がそれぞれの領域に置かれていて、そのうち ${M.NAorB} 個が A か B に入っています。</p>`,
    cam: { target: [ST.coins + 0.2, 3.3, 0], az: 0, el: 3, dist: 37 }, lit: 'eventA', look: {}, scene: 'coins',
    fig: "八通りの結果",
  },
  {
    kicker: '1.2', title: "素朴な定義と乗法の規則", sub: "どの結果も同様に確からしいとき",
    body: `
      <p class="lede">S が有限で、どの結果も同様に確からしいとき、事象の確率は、その事象に含まれる結果の割合です。</p>
      <div class="eq">${tex(String.raw`P(A) = \frac{|A|}{|S|} = \frac{\text{outcomes in } A}{\text{outcomes in } S}`)}</div>
      <p>これが<b>素朴な定義</b>です。確率はここから始まりました。1654年、ブレーズ・パスカルとピエール・ド・フェルマーは、同様に確からしい結果を数えることで、賭けごとの問題を解きました。対称性が必要なので、偏ったコインや「明日は雨か」のように結果が同様に確からしくない場合には使えません。</p>
      <p><b>乗法の規則。</b>実験がいくつかの段階からなり、段階 1 に <i>n</i><sub>1</sub> 通りの結果があり、そのそれぞれに対して段階 2 に <i>n</i><sub>2</sub> 通りがあり、以下同様なら、実験全体では <i>n</i><sub>1</sub><i>n</i><sub>2</sub>⋯ 通りの結果があります。</p>
      <p>${M.OUTFIT.stages[0]} 枚のシャツ、${M.OUTFIT.stages[1]} 本のズボン、${M.OUTFIT.stages[2]} 足の靴から服装を選ぶと、${M.OUTFIT.stages.join(' × ')} = ${M.LEAVES} 枚の葉をもつ樹形図になり、葉は服装一つに対応します。根からの各経路が一つの服装で、赤い線がそのすべてをたどります。</p>
      <p>段階どうしが独立である必要はありません。各段階での選択肢の<i>数</i>が、前の選択に依存しなければよいのです。1.1 の三回の投げは、2 × 2 × 2 = 8 枚の葉をもつ樹形図です。</p>
      <p><b>復元抽出。</b><i>n</i> 個の物から、元に戻しながら順番を区別して <i>k</i> 回選ぶと、<i>n</i><sup><i>k</i></sup> 通りの結果になります。4 桁の暗証番号は 10<sup>4</sup> = ${n0(1e4)} 通りなので、当てずっぽうが当たる確率は 1/${n0(1e4)} です。</p>`,
    cam: { target: [ST.tree - 0.4, 3.4, 0], az: 0, el: 3, dist: 37 }, lit: 'path', look: {}, scene: 'tree',
    fig: "二十四通りの服装",
  },
  {
    kicker: '1.3', title: "順列と組合せ", sub: "順番を区別する場合としない場合",
    body: `
      <p class="lede"><i>n</i> 個の異なる物から、<b>元に戻さずに</b> <i>k</i> 個を選ぶとき、順番付きの並びは <i>n</i>(<i>n</i> − 1)⋯(<i>n</i> − <i>k</i> + 1) 通り、順番なしの集合は C(<i>n</i>, <i>k</i>) 通りです。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\binom{n}{k} &= \frac{n(n-1)\cdots(n-k+1)}{k!} \\ &= \frac{n!}{k!\,(n-k)!}\end{aligned}`)}</div>
      <p><i>k</i> 個の集合はどれも <i>k</i>! 通りに並べられるので、順番付きの数を <i>k</i>! で割ると、各集合を一度ずつ数えることになります。${P.n} 人から、会長、副会長、会計を選ぶ方法は ${P.n} × ${P.n - 1} × ${P.n - 2} = ${M.P_NK} 通りです。順番を区別しない ${P.k} 人の委員会なら、${M.P_NK}/${P.k}! = ${M.C_NK} 通りです。</p>
      ${tbl(['', "順番を区別する", "順番を区別しない"], [["復元あり", "<i>n</i><sup><i>k</i></sup>", 'C(<i>n</i> + <i>k</i> − 1, <i>k</i>) (1.6)'], ["復元なし", "<i>n</i>!/(<i>n</i> − <i>k</i>)!", 'C(<i>n</i>, <i>k</i>)']])}
      <p><b>パスカルの三角形。</b><i>n</i> 行目には C(<i>n</i>, 0) から C(<i>n</i>, <i>n</i>) までが並び、各数は真上の二つの数の和です。<b>ストーリー証明</b>がその理由を説明します。8 人から <i>k</i> 人を選ぶとき、8 番目の人が選ばれるか（残りの 7 人からあと <i>k</i> − 1 人を選ぶ）、選ばれないか（7 人から <i>k</i> 人すべてを選ぶ）のどちらかです。よって C(8, <i>k</i>) = C(7, <i>k</i> − 1) + C(7, <i>k</i>) です。8 行目の和は 2<sup>8</sup> = ${2 ** 8} で、8 人の部分集合の数です。</p>
      <p><b>例：フルハウス。</b>ポーカーの手札は 52 枚から 5 枚で、すべての C(52, 5) = ${n0(M.HANDS)} 通りが同様に確からしいです。フルハウスは、あるランクが三枚、別のランクが二枚の組です。三枚のランクを選び（13 通り）、その 4 つのスートのうちどの三つか（C(4, 3) = 4）、ペアのランク（残り 12 通り）、そのスート二つ（C(4, 2) = 6）を選びます。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(\text{full house}) &= \frac{13 \cdot 4 \cdot 12 \cdot 6}{${n0(M.HANDS).replace(/,/g, '{,}')}} \\ &= \frac{${n0(M.FULL).replace(/,/g, '{,}')}}{${n0(M.HANDS).replace(/,/g, '{,}')}} \approx ${f(M.P_FULL, 5)}\end{aligned}`)}</div>`,
    cam: { target: [ST.pascal + 0.4, 3.9, 0], az: 0, el: 3, dist: 33 }, lit: 'pascalRule', look: {}, scene: 'pascal',
    fig: "パスカルの三角形",
  },
  {
    kicker: '1.4', title: "誕生日問題", sub: "余事象と積",
    body: `
      <p class="lede"><i>n</i> 人の部屋で、少なくとも二人が誕生日を共有する確率はいくらでしょうか。誕生日は 365 通りで同様に確からしいとし、2月29日は無視します。</p>
      <p>「少なくとも一組が一致する」には多くの場合があります。その余事象である「全員が違う」は一通りなので、そちらを数えます。一人目は 365 日のどれでもよく、二人目は残りの 364 日のどれでも、というように続きます（乗法の規則）。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&P(\text{no match}) \\ &\quad = \frac{365 \cdot 364 \cdots (365 - n + 1)}{365^n}\end{aligned}`)}</div>
      <p>したがって P(少なくとも一組が一致) = 1 − P(一致なし) です。<i>n</i> = ${H} では ${f(M.pMatch(H), 4)} で、1/2 をわずかに超えます。<i>n</i> = 30 では ${f(M.pMatch(30), 3)}、<i>n</i> = 50 では ${f(M.pMatch(50), 3)} です。366 人いれば、鳩の巣原理により一致は確実です。</p>
      ${tbl(["<i>n</i>", 10, 20, H, 30, 40, 50, M.N99], [['P(match)', ...[10, 20, H, 30, 40, 50, M.N99].map(n => f(M.pMatch(n), 3))]])}
      <p><b>なぜこんなに少ないのか。</b>大事なのはペアの数で、C(<i>n</i>, 2) は <i>n</i><sup>2</sup> のように増えます。${H} 人からは C(${H}, 2) = ${M.PAIRS(H)} 組のペアができ、それぞれが確率 1/365 で一致します。</p>
      <p><b>シミュレーションで確かめる。</b>${H} 人のランダムな部屋 ${n0(M.SIMB.rooms)} 個のうち、${M.SIM_HITS} 個で誕生日が共有されました：${f(M.SIM_HITS / M.SIMB.rooms, 3)}。正確な値 ${f(M.pMatch(H), 3)} に近い値です。</p>
      <p>実際の誕生日は完全に一様ではありません（一年のうち出生が多い時期と少ない時期があります）。しかしそれは一致をさらに起こりやすくするだけで、一様分布のときが一致する確率が最も小さくなります。</p>`,
    cam: { target: [ST.birthday - 1.6, 3.3, 0], az: 0, el: 3, dist: 45 }, lit: 'half', look: {}, scene: 'birthday',
    fig: "23 人で五分五分を超える",
  },
  {
    kicker: '1.5', title: "包除原理と一致問題", sub: "足して、重なりを引いて、また足す",
    body: `
      <p class="lede">二つの事象では P(A ∪ B) = P(A) + P(B) − P(A ∩ B) です。<i>n</i> 個の事象では、<b>包除原理</b>が符号を交互に変えます。一つずつを足し、二つずつを引き、三つずつを足し、以下同様です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P\Big(\bigcup_{i=1}^n A_i\Big) &= \sum_i P(A_i) - \sum_{i<j} P(A_i \cap A_j) \\ &\quad + \sum_{i<j<k} P(A_i \cap A_j \cap A_k) - \cdots\end{aligned}`)}</div>
      <p><b>一致問題</b>（ピエール・ド・モンモール、1708年）。<i>n</i> 通の手紙を、宛名の書かれた <i>n</i> 個の封筒にランダムに入れます。少なくとも一通が自分の封筒に入っている確率はいくらでしょうか。</p>
      <p>A<sub><i>i</i></sub> を「手紙 <i>i</i> が封筒 <i>i</i> に入っている」とします。P(A<sub><i>i</i></sub>) = 1/<i>n</i> です。特定の <i>k</i> 通がすべて一致する確率は (<i>n</i> − <i>k</i>)!/<i>n</i>! で、それらの選び方は C(<i>n</i>, <i>k</i>) 通りなので、<i>k</i> 番目の和は C(<i>n</i>, <i>k</i>)(<i>n</i> − <i>k</i>)!/<i>n</i>! = 1/<i>k</i>! です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&P(\text{at least one match}) \\ &\quad = 1 - \frac{1}{2!} + \frac{1}{3!} - \cdots + \frac{(-1)^{n+1}}{n!} \\ &\quad \longrightarrow 1 - \frac{1}{e} \approx ${f(M.LIMIT, 4)}\end{aligned}`)}</div>
      <p>この級数は 1 − <i>e</i><sup>−1</sup> のテイラー級数です。収束は速く、<i>n</i> = 7 で小数第 4 位まで極限と一致するので、手紙が 7 通でも 7 百万通でも、確率は約 ${f(100 * M.LIMIT, 0)}% です。</p>
      <p>${M.MATCH.n} 通のときは ${f(M.pAnyMatch(M.MATCH.n), 4)} です。${M.MATCH.n}! = 720 通りの並びのうち ${n0(M.DERANGE(M.MATCH.n))} 通りに一致がありません。図では、${M.MATCH.perms} 回のシャッフルのうち ${M.anySoFar(M.MATCH.perms - 1)} 回に少なくとも一つの一致がありました。</p>`,
    cam: { target: [ST.match - 0.5, 3.0, 0], az: 0, el: 3, dist: 42 }, lit: 'limit', look: {}, scene: 'match',
    fig: "封筒の中の手紙",
  },
  {
    kicker: '1.6', title: "星と棒", sub: "復元を許し、順番を区別しない抽出",
    body: `
      <p class="lede"><i>k</i> 個の同じ玉を、区別できる <i>n</i> 個の箱に入れる方法は何通りあるでしょうか。答えは抽出の表の四つ目の項目、C(<i>n</i> + <i>k</i> − 1, <i>k</i>) です。</p>
      <p><b>符号。</b>どの入れ方も、${S.k} 個の星（玉）と ${S.n - 1} 本の棒（${S.n} 個の箱の間の仕切り）の一列として書きます。★★|★★★||★★ は 2、3、0、2 を表します。${S.k} 個の星と ${S.n - 1} 本の棒の並びは、ちょうど一つの入れ方に対応するので、並びを数えます。${S.n + S.k - 1} か所のうちどの ${S.n - 1} か所を棒にするかを選びます。</p>
      <div class="eq">${tex(String.raw`\binom{n + k - 1}{n - 1} = \binom{${S.n + S.k - 1}}{${S.n - 1}} = ${M.WAYS}`)}</div>
      <p>どの箱にも少なくとも一個は入れなければならないなら、まず一個ずつ入れ、残りの ${S.k - S.n} 個を自由に置きます。C(${S.k - S.n} + ${S.n - 1}, ${S.n - 1}) = C(${S.k - 1}, ${S.n - 1}) = ${M.WAYS_POS} 通りです。</p>
      <p><b>確率についての注意。</b>玉をランダムに投げ入れるなら、これらの ${M.WAYS} 通りは同様に確からしくは<i>ありません</i>。${S.k} 個すべてが箱 1 に入るのは一通りですが、2, 2, 2, 1 は、玉を区別すれば 7!/(2! 2! 2! 1!) = ${M.fact(7) / 8} 通りで起こります。素朴な定義は同様に確からしい結果を必要とするので、玉に番号を付けて数えます。区別できない粒子で実際にこの数え方に従うものを、物理学者はボース粒子と呼びます（ボース・アインシュタイン統計）。</p>
      <p>星と棒は、整数解の個数も数えます。<i>x</i><sub>1</sub> + ⋯ + <i>x</i><sub>${S.n}</sub> = ${S.k}、すべての <i>x</i><sub><i>i</i></sub> ≥ 0 の解は ${M.WAYS} 個です。</p>`,
    cam: { target: [ST.stars, 0.9, 0], az: 0, el: 3, dist: 35 }, lit: 'code', look: {}, scene: 'stars',
    fig: "七個の玉、四つの箱",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  // coins
  outcomes: { text: "公正なコインを三回投げる：結果は 8 通りで、それぞれの確率は 1/8。黒が表、白が裏。", facts: () => [['outcomes', '8'], ['each', f(1 / 8, 3)]] },
  eventA: { text: "A、表が二回以上：色を付けた行と、赤い円。P(A) = 4/8。", facts: () => [['|A|', `${M.NA}`], ['P(A)', f(M.NA / 8, 3)], ['P(A ∪ B)', f(M.NAorB / 8, 3)]] },
  eventB: { text: "B、一回目が表：青い円。A とは HHH、HHT、HTH で重なる。", facts: () => [['|B|', `${M.NB}`], ["|A ∩ B|", `${M.NAB}`], ['P(A ∩ B)', f(M.NAB / 8, 3)]] },
  toss: { text: "三枚のコインを一度投げると、8 通りの結果のどれかにランダムに落ちる。何度も投げると、半分が A に入る。", facts: s => { const k = M.tossIdx(M.clk(s, 'coins')); return [['toss', `${k + 1}`], ['outcome', M.word(M.OUT[M.TOSSES[k]])], ["ここまでの A の回数", `${M.hitsA(k)} of ${k + 1}`]]; } },
  // tree
  branches: { text: "各段階で経路の数が掛け算される：3、次に 12、次に 24。", facts: () => [['shirts', '3'], ["× ズボン", '4'], ["× 靴", '2'], ['outfits', `${M.LEAVES}`]] },
  path: { text: "一つの服装は、根から葉までの一本の経路。", facts: s => { const j = M.leafIdx(M.clk(s, 'tree')), [a, b, c] = M.pathOf(j); return [['outfit', `${j + 1} of ${M.LEAVES}`], ['shirt', `${a + 1}`], ['pants', `${b + 1}`], ['shoes', `${c + 1}`]]; } },
  // pascal
  triangle: { text: "パスカルの三角形の n 行目には C(n, k) が並ぶ。n 個から k 個を選ぶ方法の数。", facts: () => [["表示した行", "0 から 8"], ['C(7, 3)', `${M.choose(7, 3)}`]] },
  row8: { text: "8 行目：8 人から 0 人、1 人、…、8 人を選ぶ方法の数。合わせて、すべての部分集合を数える。", facts: () => [...[0, 1, 2, 3, 4].map(k => [`C(8, ${k})`, `${M.choose(8, k)}`]), ['sum', `${2 ** 8}`]] },
  pascalRule: { text: "各項は真上の二つの和：8 番目の人は、選ばれたグループに入るか入らないかのどちらか。", facts: s => { const k = M.pascalK(M.clk(s, 'pascal')); return [[`C(8, ${k})`, `${M.choose(8, k)}`], [`C(7, ${k - 1})`, `${M.choose(7, k - 1)}`], [`C(7, ${k})`, `${M.choose(7, k)}`]]; } },
  // birthday
  curve: { text: "n 人のうち少なくとも二人が誕生日を共有する確率 P。n は 1 から 60。", facts: s => { const n = M.bdayN(M.clk(s, 'birthday')); return [['n', `${n}`], ['P(match)', f(M.pMatch(n), 4)], ['pairs', `${M.PAIRS(n)}`]]; } },
  half: { text: `n = ${H} で、確率は初めて 1/2 を超える。`, facts: () => [[`P(一致)、n = ${H - 1}`, f(M.pMatch(H - 1), 4)], [`P(一致)、n = ${H}`, f(M.pMatch(H), 4)]] },
  year: { text: "365 日の輪としての一年。各月の初めに目盛り。", facts: () => [['days', '365'], ['P(a given day)', f(1 / 365, 5)]] },
  room: { text: `無作為に選んだ ${H} 人の部屋。それぞれが自分の誕生日にいる。`, facts: s => { const k = M.roomN(M.clk(s, 'birthday')); return [["ここまでの人数", `${k}`], ['pairs', `${M.PAIRS(k)}`]]; } },
  shared: { text: "同じ日に生まれた二人。この部屋では二つの異なる日に起こった。", facts: () => [["共有された日", `${new Set(M.SHARED).size}`]] },
  // match
  pn: { text: "n 通の手紙で少なくとも一つ一致する確率を、包除原理で求めたもの。", facts: () => [1, 2, 3, 4, 5, 6].map(n => [`n = ${n}`, f(M.pAnyMatch(n), 4)]) },
  limit: { text: "n が大きくなると、確率は 1 − 1/e に落ち着く。", facts: () => [["1 − 1/e", f(M.LIMIT, 6)], ["n = 7", f(M.pAnyMatch(7), 6)]] },
  envelopes: { text: "宛名が 1 から 6 の六つの封筒。", facts: () => [['orders', '720'], ["一致なし", `${M.DERANGE(6)}`]] },
  letters: { text: "六通の手紙を封筒にシャッフルする。自分の封筒に入った手紙は赤くなる。", facts: s => { const k = M.permIdx(M.clk(s, 'match')); return [['shuffle', `${k + 1}`], ['matches', `${M.matchesOf(M.PERMS[k])}`], ["ここまでの、少なくとも一つ一致した回数", `${M.anySoFar(k)} of ${k + 1}`]]; } },
  // stars
  boxes: { text: "区別できる四つの箱。", facts: () => [['boxes', `${S.n}`]] },
  balls: { text: "区別できない七個の玉：各箱の個数だけが問題になる。", facts: s => { const w = M.PLAYED[M.starIdx(M.clk(s, 'stars'))]; return w.map((c, i) => [`box ${i + 1}`, `${c}`]); } },
  code: { text: "どの入れ方も、7 個の星と 3 本の棒の一列。10 か所のうち棒の 3 か所を選ぶと、入れ方が決まる。", facts: () => [['places', `${S.n + S.k - 1}`], ['C(10, 3)', `${M.WAYS}`], ["空の箱なし", `${M.WAYS_POS}`]] },
};
