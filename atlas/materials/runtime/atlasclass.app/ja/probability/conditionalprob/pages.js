// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WX, T = M.TEST, R = M.RUIN;
const MG = M.GAMES.length;

export const PAGES = [
  {
    kicker: "第2章", title: "条件付き確率", sub: "得た情報で更新する",
    body: `
      <p class="lede">3つのドアのうち1つの後ろに車があり、残りの2つの後ろにはヤギがいます。あなたは1つのドアを選びます。車の場所を知っている司会者が別のドアを開け、ヤギを見せます。あなたはドアを変えるべきでしょうか。</p>
      <p>多くの人は、どちらでも同じだと答えます。残るドアは2つなので、確率は50–50のはずだ、というわけです。1990年にマリリン・ヴォス・サヴァントが雑誌のコラムで「変えると2/3の確率で当たる」と答えたとき、何千人もの読者が「間違いだ」と手紙を送りました。しかし、彼女が正しかったのです。</p>
      <p>図ではこのゲームを何度も繰り返します。変えない場合に当たるのは、最初の選択が正しかったときだけで、それは1/3の確率で起こります。この ${MG} 回のゲームでは、変えない場合は ${M.winsSoFar(MG - 1, 'stayWins')} 回、変える場合は ${M.winsSoFar(MG - 1, 'switchWins')} 回当たりました。</p>
      <p>司会者の選択は情報を含んでおり、<b>条件付き確率</b>とは、情報によって確率がどう変わるかを表すものです。この章ではまず条件付き確率を定義し、次に2つの強力な道具、<b>全確率の公式</b>と<b>ベイズの定理</b>を作ります。そして、それらを検査の結果、独立の意味、ギャンブラーが破産する確率に応用します。</p>`,
    cam: { target: [ST.monty - 0.6, 2.6, 0], az: -6, el: 5, dist: 39 }, lit: 'tally', look: {}, scene: 'monty',
    fig: "変える？変えない？",
  },
  {
    kicker: '2.1', title: "定義", sub: "Bが起きたときのAの確率",
    body: `
      <p class="lede">P(B) > 0 のとき、B が起こったという条件のもとでの A の<b>条件付き確率</b>は次のように定義されます。</p>
      <div class="eq">${tex(String.raw`P(A \mid B) = \frac{P(A \cap B)}{P(B)}`)}</div>
      <p>B が起こったと知ると、B の外にあるすべての結果が除かれます。A のうち残るのは A ∩ B で、これを P(B) で割ると、B の中の確率の合計がふたたび 1 になります。P(· | B) はそれ自体が確率関数であり、3つの公理をすべて満たします。</p>
      <p><b>子どもが2人。</b>ある家族に子どもが2人いて、それぞれが独立に確率 1/2 で女の子か男の子だとします。（上の子、下の子）の4通りの結果 BB、BG、GB、GG は同様に確からしいです。</p>
      <p>「<i>少なくとも1人</i>が女の子」だと分かると、残る結果は3通り（BG、GB、GG）で、</p>
      <div class="eq">${tex(String.raw`P(\text{both girls} \mid \text{at least one girl}) = \frac{1/4}{3/4} = \frac{1}{3}`)}</div>
      <p>「<i>上の子</i>が女の子」だと分かると、残るのは GB と GG だけで、答えは 1/2 です。この2つの情報は似て聞こえますが、条件にしている事象が違います。図では家族を無作為に引き、両方の割合を記録します。それらはおよそ 1/3 と 1/2 に落ち着きます。</p>
      <p><b>乗法定理。</b>定義を変形すると、P(A ∩ B) = P(B) P(A | B) となります。事象が3つ以上のときは、P(A<sub>1</sub> ∩ A<sub>2</sub> ∩ A<sub>3</sub>) = P(A<sub>1</sub>) P(A<sub>2</sub> | A<sub>1</sub>) P(A<sub>3</sub> | A<sub>1</sub> ∩ A<sub>2</sub>) です。トランプからエースを2枚引く場合は、(4/52)(3/51) = 1/221 です。</p>`,
    cam: { target: [ST.kids, 3.0, 0], az: 0, el: 3, dist: 31 }, lit: 'gg', look: {}, scene: 'kids',
    fig: "何が分かった場合？",
  },
  {
    kicker: '2.2', title: "全確率の公式", sub: "問題を場合分けする",
    body: `
      <p class="lede">B<sub>1</sub>, …, B<sub><i>n</i></sub> が S の分割である（互いに排反で、必ずどれか1つが起こる）とき、どんな確率も場合ごとに求められます。</p>
      <div class="eq">${tex(String.raw`P(A) = \sum_{i=1}^n P(A \mid B_i)\, P(B_i)`)}</div>
      <p>各項は P(A ∩ B<sub><i>i</i></sub>)、つまり <i>i</i> 番目の場合における A の部分で、場合どうしは重なりません。</p>
      <p><b>例。</b>ある通勤者の朝の天気は、晴れ、雨、雪がそれぞれ確率 ${W.p.join(', ')} で起こります。彼女が遅刻する確率は、どの天気でもそれぞれ ${W.late.join(', ')} です。</p>
      ${tbl(['weather', ...W.names], [['P(weather)', ...W.p], ['P(late | weather)', ...W.late], ['P(late ∩ weather)', ...M.JOINT.map(j => f(j, 3))]])}
      <div class="eq">${tex(String.raw`\begin{aligned}P(\text{late}) &= ${W.p.map((p, i) => `(${p})(${W.late[i]})`).join(' + ')} \\ &= ${M.JOINT.map(j => f(j, 3)).join(' + ')} = ${f(M.P_LATE, 3)}\end{aligned}`)}</div>
      <p>図では、単位正方形を、各 P(weather) と同じ幅の帯に分けます。各赤いブロックの高さは P(late | weather) です。その面積は積なので、赤い面積の合計が P(late) です。日々が正方形の中に無作為に落ちていき、赤に落ちる割合は ${f(M.P_LATE, 3)} に近づきます。</p>
      <p>条件付けは、難しい確率を計算する主な方法です。何で条件を付けるかを見つければ、どの場合も簡単になります。</p>`,
    cam: { target: [ST.mosaic + 0.4, 3.4, 0], az: 0, el: 3, dist: 37 }, lit: 'late', look: {}, scene: 'mosaic',
    fig: "場合ごとに",
  },
  {
    kicker: '2.3', title: "ベイズの定理", sub: "P(B | A) を P(A | B) に変える",
    body: `
      <p class="lede">P(A | B) と P(B | A) は別の数です。<b>ベイズの定理</b>は一方をもう一方に変換します。</p>
      <div class="eq">${tex(String.raw`P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}`)}</div>
      <p>分母はたいてい全確率の公式から求まります。遅刻する通勤者の朝では、P(snow | late) = ${f(M.JOINT[2], 3)}/${f(M.P_LATE, 3)} = ${f(M.POST[2], 3)} です。雪の朝は全体の ${f(100 * W.p[2], 0)}% にすぎませんが、遅刻した朝では ${f(100 * M.POST[2], 0)}% を占めます。</p>
      <p><b>検査。</b>人口の ${f(100 * T.prev, 0)}% が病気にかかっています。検査は病気の人の ${f(100 * T.sens, 0)}% を見つけ（感度）、健康な人の ${f(100 * T.spec, 0)}% を正しく陰性と判定します（特異度）。ある人が陽性と出ました。その人が病気である確率はどれくらいでしょうか。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(D \mid +) &= \frac{(${T.sens})(${T.prev})}{(${T.sens})(${T.prev}) + (${f(1 - T.spec)})(${f(1 - T.prev)})} \\ &= \frac{${f(T.sens * T.prev, 4)}}{${f(M.P_POS, 4)}} \approx ${f(M.PPV, 3)}\end{aligned}`)}</div>
      <p>6人に1人ほどにすぎません。図の ${T.people.toLocaleString('en-US')} 人のうち、${M.SICK} 人が病気で、その ${M.TP} 人が陽性になります。しかし、${T.people - M.SICK} 人の健康な人のうち ${M.FP} 人も陽性になります。陽性者のうち病気の人は ${M.TP}/${M.TP + M.FP} です。病気がまれなときは、偽陽性のほうが真陽性より多くなります。P(+ | D) = ${T.sens} と P(D | +) を取り違えることは、法廷で起こると<b>検察官の誤謬</b>と呼ばれます。</p>
      <p><b>オッズ形式。</b>事後オッズ = 事前オッズ × 尤度比。事前オッズは 1 : ${Math.round(1 / M.PRIOR_ODDS)} で、陽性の尤度比は ${T.sens}/${f(1 - T.spec)} = ${Math.round(M.LR)} なので、オッズは ${Math.round(M.LR)} : ${Math.round(1 / M.PRIOR_ODDS)}、つまり ${f(M.PPV, 3)} になります。独立な検査でもう一度陽性が出ると、さらに ${Math.round(M.LR)} 倍され、P(D) は ${f(M.PPV2, 3)} に上がります。</p>`,
    cam: { target: [ST.screen + 1.6, 1.3, 0], az: 0, el: 3, dist: 48 }, lit: 'tp', look: {}, scene: 'screen',
    fig: "二千人",
  },
  {
    kicker: '2.4', title: "独立", sub: "B を知っても A について何も分からないとき",
    body: `
      <p class="lede">P(A ∩ B) = P(A) P(B) のとき、事象 A と B は<b>独立</b>であるといいます。P(B) > 0 のとき、これは P(A | B) = P(A) と同じ意味です。B を知っても A の確率は変わりません。</p>
      <p>独立であることと排反であることは同じではありません。確率が正の排反な事象は、これ以上ないほど従属しています。一方が起これば、もう一方は起こりえないからです。</p>
      <p>A と B が独立なら、A と B<sup>c</sup>、A<sup>c</sup> と B、A<sup>c</sup> と B<sup>c</sup> も独立です。</p>
      <p><b>3つの事象</b>が独立であるのは、どの2つも独立で、<i>かつ</i> P(A ∩ B ∩ C) = P(A) P(B) P(C) が成り立つときだけです。2つずつの独立では足りません。公正なコインを2回投げます。A を「1回目が表」、B を「2回目が表」、C を「2回の結果が一致する」とします。どれも確率は 1/2 で、どの2つも HH でだけ重なり、その確率は 1/4 = (1/2)(1/2) です。したがって、これらの事象は2つずつ独立です。しかし、3つがすべて起こるのは HH のときだけです。</p>
      <div class="eq">${tex(String.raw`P(A \cap B \cap C) = \tfrac14 \neq \tfrac18 = P(A)\,P(B)\,P(C)`)}</div>
      <p>A と B が両方分かれば C が決まります。図では各事象を順に光らせます。</p>
      <p><b>条件付き独立。</b>A と B は、C が与えられたもとでは独立でも、条件なしでは独立でないことがあります。その逆もあります。同じ人への2つの検査は、その人が病気かどうかが<i>与えられたもとで</i>独立だとモデル化されることがよくあります（2.3 の2回目の陽性がそうでした）。その条件がなければ従属です。一方が陽性だと病気である可能性が高まるので、もう一方も陽性になりやすくなるからです。</p>`,
    cam: { target: [ST.indep + 1.6, 3.4, 0], az: 0, el: 3, dist: 31 }, lit: 'evC', look: {}, scene: 'indep',
    fig: "2つずつの独立では足りない",
  },
  {
    kicker: '2.5', title: "モンティ・ホール問題", sub: "司会者の選択が教えてくれること",
    body: `
      <p class="lede">ドアが3つあり、車は1台です。あなたはドア1を選びます。車の場所を知っている司会者は、あなたが選んでいないドアのうち、後ろにヤギがいるものを必ず開けます。どちらも開けられるときは無作為に選びます。あなたはドアを変えるべきでしょうか。</p>
      <p><b>全確率の公式では、</b>車の場所（各ドア 1/3）で条件付けます。</p>
      ${tbl(["車の場所", "司会者が開けるドア", 'staying', 'switching'], [["ドア1（あなたの選択）", "2 または 3", 'wins', 'loses'], ["ドア2", '3', 'loses', 'wins'], ["ドア3", '2', 'loses', 'wins']])}
      <div class="eq">${tex(String.raw`P(\text{win by switching}) = 0 \cdot \tfrac13 + 1 \cdot \tfrac13 + 1 \cdot \tfrac13 = \tfrac23`)}</div>
      <p><b>ベイズの定理では、</b>司会者がドア3を開けたとします。車がドア1の後ろなら、司会者は確率 1/2 でドア3を開けます。車がドア2の後ろなら、必ずドア3を開けます。したがって P(host opens 3) = (1/2)(1/3) + (1)(1/3) + 0 = 1/2 で、</p>
      <div class="eq">${tex(String.raw`P(\text{car behind 2} \mid \text{opens 3}) = \frac{1 \cdot \frac13}{\frac12} = \frac23`)}</div>
      <p>最初の選択が正しかった確率は 1/3 で、司会者が何をしても変わりません。司会者は必ずヤギのドアを開けられるからです。残りの 2/3 は、司会者が閉じたままにしたもう1つのドアに集まります。</p>
      <p>答えはルールに左右されます。もし司会者がドアを無作為に開け、たまたまヤギが見えたのだとしたら、変えても勝てるのは 1/2 だけです。図の ${MG} 回のゲームでは、変える場合は ${M.winsSoFar(MG - 1, 'switchWins')} 回（${f(M.winsSoFar(MG - 1, 'switchWins') / MG, 3)}）当たりました。</p>`,
    cam: { target: [ST.monty - 0.6, 2.6, 0], az: 0, el: 3, dist: 38 }, lit: 'pick', look: {}, scene: 'monty',
    fig: "3つのドア",
  },
  {
    kicker: '2.6', title: "最初の一歩の分析：ギャンブラーの破産", sub: "最初に起こることで条件付ける",
    body: `
      <p class="lede">$<i>i</i> を持つギャンブラーが、$1 ずつ賭け、各回に確率 <i>p</i> で勝ち、$<i>N</i> か $0 に達したらやめます。$<i>N</i> に達する確率はいくつでしょうか。</p>
      <p>これを <i>p</i><sub><i>i</i></sub> とします。最初の賭けで条件付けます。勝つ（確率 <i>p</i>）か負ける（<i>q</i> = 1 − <i>p</i>）かで、その後は $<i>i</i> + 1 か $<i>i</i> − 1 からゲームがやり直しになります。</p>
      <div class="eq">${tex(String.raw`p_i = p\,p_{i+1} + q\,p_{i-1}, \qquad p_0 = 0,\; p_N = 1`)}</div>
      <p>これは差分方程式で、その解は次のとおりです。</p>
      <div class="eq">${tex(String.raw`p_i = \begin{cases} \dfrac{i}{N} & p = \tfrac12 \\[2ex] \dfrac{1 - (q/p)^i}{1 - (q/p)^N} & p \neq \tfrac12 \end{cases}`)}</div>
      <p><b>ルーレット。</b>アメリカ式のホイール（38個のポケットのうち赤が18個）では、赤に賭けて勝つ確率は 18/38 です。$${R.i} から始めて $${R.N} を目指すと、目標に到達する確率は ${f(M.P_RED, 3)} で、公平なコインなら ${f(M.P_FAIR, 2)} です。1回ごとのわずかな不利が、何度も賭けると大きな差になります。図では、${R.paths} 人のギャンブラーのうち ${M.WALKS.filter(w => w.at(-1) === R.N).length} 人が $${R.N} に到達します。</p>
      <p>公平なゲームでも時間がかかります。賭けの回数の期待値は <i>i</i>(<i>N</i> − <i>i</i>) = ${M.DUR_FAIR} です。そして、資金が無限にある相手（<i>N</i> → ∞）に対しては、公平なゲームでもギャンブラーは確率 1 で破産します。</p>`,
    cam: { target: [ST.ruin - 1.3, 3.4, 0], az: 0, el: 3, dist: 41 }, lit: 'walks', look: {}, scene: 'ruin',
    fig: "ルーレットの赤",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const kn = s => M.kidsN(M.clk(s, 'kids'));
export const PLATES = {
  // kids
  gg: { text: "両方とも女の子：同様に確からしい4通りの家族のうちの1つ。", facts: () => [['P(GG)', '1/4'], ['P(GG | at least one G)', '1/3'], ['P(GG | elder G)', '1/2']] },
  given1: { text: "少なくとも1人が女の子と分かると：BB は除かれ、3通りが残り、GG はその1つ。", facts: s => { const [a, b] = M.share(kn(s), M.atLeastOne); return [["条件を満たす家族", `${b}`], ["そのうち GG", `${a}`], ['exact', '1/3']]; } },
  given2: { text: "上の子が女の子と分かると：GB と GG だけが残る。", facts: s => { const [a, b] = M.share(kn(s), M.elderGirl); return [["条件を満たす家族", `${b}`], ["そのうち GG", `${a}`], ['exact', '1/2']]; } },
  family: { text: "無作為に引いた家族を、両方のパネルに印で示す。", facts: s => [['family', `${kn(s)}`], ['children', M.famWord(M.FAM[M.FAMS[kn(s) - 1]])]] },
  // mosaic
  strips: { text: "天気が朝を分割する：晴れ、雨、雪のうちちょうど1つが起こる。", facts: () => W.names.map((n, i) => [`P(${n})`, `${W.p[i]}`]) },
  late: { text: "各赤いブロックは高さが P(late | weather)、幅が P(weather)。その面積は P(late ∩ weather)。", facts: () => [...W.names.map((n, i) => [`late ∩ ${n}`, f(M.JOINT[i], 3)]), ['P(late)', f(M.P_LATE, 3)]] },
  days: { text: "正方形の中の無作為な点としての朝。赤に落ちる割合が P(late) の推定値になる。", facts: s => { const n = M.daysN(M.clk(s, 'mosaic')); return [['mornings', `${n}`], ['late', `${M.lateSoFar(n)}`], ["雪で遅刻", `${M.snowLateSoFar(n)}`]]; } },
  // screen
  tp: { text: "病気で陽性と出た人：真陽性。", facts: () => [['count', `${M.TP}`], ['P(+ | D)', `${T.sens}`]] },
  fn: { text: "検査が見逃した病気の人：偽陰性。", facts: () => [['count', `${M.FN}`]] },
  fp: { text: "健康なのに陽性と出た人。1人あたりはまれだが、健康な人が多い。", facts: () => [['count', `${M.FP}`], ['P(+ | healthy)', f(1 - T.spec)]] },
  tn: { text: "健康で陰性と出た人。", facts: () => [['count', `${M.TN}`]] },
  // indep
  outcomesTwo: { text: "公正なコインを2回投げる：HH、HT、TH、TT、それぞれ 1/4。", facts: () => [['outcomes', '4']] },
  evA: { text: "A：1回目が表。", facts: () => [['P(A)', '1/2'], ['P(A ∩ B)', '1/4'], ['P(A ∩ C)', '1/4']] },
  evB: { text: "B：2回目が表。", facts: () => [['P(B)', '1/2'], ['P(B ∩ C)', '1/4']] },
  evC: { text: "C：2回の結果が一致する（HH か TT）。A とも B とも独立だが、両方まとめてとは独立でない。", facts: () => [['P(C)', '1/2'], ['P(C | A ∩ B)', '1']] },
  // monty
  doors: { text: "3つのドア。1つの後ろに車、残りにヤギ。", facts: s => { const k = M.gameIdx(M.clk(s, 'monty')), g = M.GAMES[k]; return [['game', `${k + 1}`], ["司会者が開けるドア", `door ${g.open + 1}`]]; } },
  car: { text: "車は無作為に置かれる：各ドア 1/3。", facts: s => [["車の場所", `door ${M.GAMES[M.gameIdx(M.clk(s, 'monty'))].car + 1}`]] },
  pick: { text: "最初の選択が正しい確率は 1/3。司会者がヤギのドアを開けても変わらない。", facts: s => { const g = M.GAMES[M.gameIdx(M.clk(s, 'monty'))]; return [['pick', `door ${g.pick + 1}`], ["変更先", `door ${g.other + 1}`]]; } },
  tally: { text: "ここまでの、変えない場合と変える場合の勝率。", facts: s => { const k = M.gameIdx(M.clk(s, 'monty')); return [['games', `${k + 1}`], ["変えない場合の勝ち", `${M.winsSoFar(k, 'stayWins')}`], ["変える場合の勝ち", `${M.winsSoFar(k, 'switchWins')}`]]; } },
  // ruin
  bounds: { text: `ゲームは $0（破産）か $${R.N}（目標）で終わる。`, facts: () => [['start', `$${R.i}`], ['goal', `$${R.N}`]] },
  walks: { text: "各ギャンブラーの所持金を賭けごとに示す：確率 18/38 で $1 増え、そうでなければ $1 減る。", facts: () => [["P(goal)、赤", f(M.P_RED, 4)], ["P(goal)、公平", f(M.P_FAIR, 2)], ["目標に到達", `${M.WALKS.filter(w => w.at(-1) === R.N).length} of ${R.paths}`]] },
};
