// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const us = x => (x * 1e6).toFixed(2);

export const PAGES = [
  {
    kicker: "第1章", title: "時間と長さ", sub: "動く時計と動く物差しに起こること",
    body: `
      <p class="lede">同じ作りの時計が2つあります。光のパルスが2枚の鏡の間を往復し、1往復で1回時を刻みます。1つは静止していて、もう1つは ${M.LC.beta}<i>c</i> で通り過ぎていきます。地上から見ると、動く時計のパルスは、同じ速さで刻みごとにより長い距離を進むので、動く時計は遅く進みます。</p>
      <p>図では、静止した時計が ${M.LC.run / M.LC.P} 回時を刻むあいだに、動く時計は ${M.LC.run / M.LC_PM} 回しか刻みません。その時計に異常はありません。乗客の心臓の鼓動も含め、それと一緒に動くどんな時計も、同じ因子 ${f(M.LC_G, 2)} で遅くなります。</p>
      <p>この章は2つの原理から始まり、かつては不可能に思えた3つの結論へとたどり着きます。動く時計は遅く進む。動く物体は短くなる。ある観測者にとって同時の2つの出来事が、別の観測者には違う時刻に起こりうる。</p>`,
    cam: { target: [ST.clock + 0.8, 0.9, 0], az: 0, el: 6, dist: 34 }, lit: 'moveclock', look: {}, scene: 'clock',
    fig: "静止した光時計と、0.6c で動く光時計",
  },
  {
    kicker: '1.1', title: "2つの原理", sub: "物理法則も光の速さも、だれにとっても同じ",
    body: `
      <p class="lede">1905年より前は、光は、音が空気中の波であるように、目に見えない媒質<b>エーテル</b>の中の波だと考えられていました。地球は約 30 km/s で宇宙を動いているので、風の中の音のように、光は向きによって実験室を横切る速さが速くなったり遅くなったりするはずです。</p>
      <p>1887年、マイケルソンとモーリーはこれを検証しました。彼らの干渉計は、光のビームを直角の2本の腕に分け、再び合わせて明暗のしま模様をつくります。装置を回すと、どちらの腕がエーテルの風に向くかが変わり、しま模様がずれるはずです。それぞれの腕に光の経路が約 ${M.MM.L} m あるとき、</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta N &\approx \frac{2L}{\lambda}\,\frac{v^2}{c^2} \\ &= \frac{2(${M.MM.L})}{${ts(M.MM.lam, 1)}}\,(10^{-8}) \\ &= ${M.MM_SHIFT.toFixed(2)}\ \text{fringe}\end{aligned}`)}</div>
      <p>彼らが見たのは、その二十分の一にも満たないずれで、つまりエーテルの風はまったく検出されませんでした。アインシュタインはこの結果を法則として受け入れ、2つの<b>原理</b>に基づいて理論を築きました。</p>
      <ol>
        <li>物理法則は、すべての<b>慣性系</b>で同じである。つまり、一定の速度で動くどの観測者にとっても同じである。どの観測者が「本当に」静止しているかは、どんな実験でもわからない。</li>
        <li>真空中の光の速さは、光源や観測者がどう動いていても、すべての慣性系で同じ <i>c</i> = ${sci(M.C, 3)} m/s である。</li>
      </ol>
      <p>2つ目は無害に聞こえますが、互いに相対的に動く2人の観測者が、同じ光の閃光に対して同じ速さを測るということです。速さは距離を時間で割ったものなので、2人は距離と時間について意見が食い違わざるをえません。この章の残りでは、どれだけ食い違うかを調べます。</p>`,
    cam: { target: [ST.mm + 0.2, 0.4, 0], az: 0, el: 30, dist: 33 }, lit: 'interferometer', look: {}, scene: 'mm',
    fig: "干渉計は回るが、しま模様はずれない",
  },
  {
    kicker: '1.2', title: "時間の遅れ", sub: "動く時計は γ だけ遅く進む",
    body: `
      <p class="lede">光時計では、鏡が距離 <i>L</i> だけ離れています。時計自身の座標系では、1刻みは Δ<i>t</i><sub>0</sub> = 2<i>L</i>/<i>c</i> かかります。これが<b>固有時</b>で、2つの出来事のどちらにも居合わせた1つの時計で測った、その間の時間です。</p>
      <p>地上から見ると、時計は <i>v</i> で動き、刻みの半分のあいだにパルスが上がる間に時計は <i>v</i>Δ<i>t</i>/2 だけ動きます。パルスは直角三角形の斜辺を進み、2つ目の原理によってその速さは <i>c</i> です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\left(\frac{c\,\Delta t}{2}\right)^2 &= L^2 + \left(\frac{v\,\Delta t}{2}\right)^2 \\ \Delta t &= \frac{\Delta t_0}{\sqrt{1 - v^2/c^2}} = \gamma\,\Delta t_0\end{aligned}`)}</div>
      <p>γ、つまり<b>ローレンツ因子</b>は、静止しているときは 1 で、<i>v</i> が <i>c</i> に近づくにつれて限りなく大きくなります。</p>
      <table class="data">
        <tr><th><i>v</i>/<i>c</i></th>${M.GTAB.map(([b]) => `<td>${b}</td>`).join('')}</tr>
        <tr><th>γ</th>${M.GTAB.map(([, g]) => `<td>${f(g, g < 10 ? 3 : 1)}</td>`).join('')}</tr>
      </table>
      <p><b>例。</b>宇宙船が ${M.EX1.beta}<i>c</i> で進むと、γ = 1/√(1 − ${M.EX1.beta}<sup>2</sup>) = ${f(M.EX1_G, 2)} です。船の時計で ${f(M.EX1.ship, 2)} 年が過ぎるあいだに、地球では ${f(M.EX1.ship, 2)} × ${f(M.EX1_G, 2)} = ${f(M.EX1_EARTH, 2)} 年が過ぎます。</p>
      <p>この効果は対称的で、どちらの観測者も相手の時計が遅いと判断します。これは矛盾ではありません。離れた2つの時計を比べるには、そこでの「同じ時刻」の決め方が必要で、観測者はまさにそれについて意見が食い違うことが、1.5節でわかります。</p>`,
    cam: { target: [ST.clock + 0.8, 0.9, 0], az: 0, el: 6, dist: 34 }, lit: 'path', look: {}, scene: 'clock',
    fig: "動くパルスは、より長い斜辺を進む",
  },
  {
    kicker: '1.3', title: "ミュー粒子：測定された時間の遅れ", sub: "寿命が長すぎる粒子",
    body: `
      <p class="lede">宇宙線が大気の上端にぶつかると、電子の重い仲間である<b>ミュー粒子</b>ができます。静止したミュー粒子は、平均寿命 τ = ${f(M.MU.tau * 1e6, 3)} μs で崩壊します。</p>
      <p>高さ ${f(M.MU.H / 1000, 0)} km で生まれたミュー粒子が ${M.MU.beta}<i>c</i> で地上に届くまでに、地上の時計では、</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{${ts(M.MU.H, 2)}\ \text{m}}{(${M.MU.beta})(${ts(M.C, 3)}\ \text{m/s})} \\ &= ${us(M.MU_T)}\ \mu\text{s}\end{aligned}`)}</div>
      <p>かかります。寿命の ${f(M.MU_LIVES, 1)} 倍です。時間の遅れがなければ、生き残る割合は <i>e</i><sup>−${f(M.MU_LIVES, 1)}</sup> = ${sci(M.MU_SURV0)} で、事実上ゼロです。ところが実際には多くが届きます。ミュー粒子自身の時計は γ = ${f(M.MU_G, 1)} だけ遅く進むので、ミュー粒子が経験する時間は、</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta t_0 &= \frac{t}{\gamma} = \frac{${us(M.MU_T)}\ \mu\text{s}}{${f(M.MU_G, 2)}} = ${us(M.MU_TP)}\ \mu\text{s} \\ e^{-\Delta t_0/\tau} &= ${M.MU_SURV.toFixed(3)}\end{aligned}`)}</div>
      <p>だけで、約5分の1が生き残ります。図では、${M.MU.n} 個のミュー粒子が降り始めます。左側では、それぞれが地上の時計で自分の寿命だけ生き、右側では γ 倍長く生きます。${M.MU.n} 個のうち ${M.MU_REACH} 個が地上に届きます。</p>
      <p>1963年にフリッシュとスミスは、ワシントン山の山頂と海面でミュー粒子を数えて、この実験を行いました。時間の遅れが予測する因子のぶんだけ、ミュー粒子の寿命から考えられるよりはるかに多くが降下を生き延びました。粒子加速器では、同じことが毎日見られます。速い不安定粒子は、γ 倍長く生きます。</p>`,
    cam: { target: [ST.muon - 0.6, 0.6, 0], az: 0, el: 4, dist: 37 }, lit: 'dilated', look: {}, scene: 'muon',
    fig: "10 km の空気中を通るミュー粒子、時間の遅れがある場合とない場合",
  },
  {
    kicker: '1.4', title: "長さの収縮", sub: "動く物体は、運動方向に短くなる",
    body: `
      <p class="lede">ミュー粒子から見ると、自分は静止していて、地面が ${M.MU.beta}<i>c</i> で突進してきます。寿命はふつうの ${f(M.MU.tau * 1e6, 2)} μs のままです。それでも地面に届くには、その座標系では大気が薄くなっていなければなりません。${f(M.MU.H / 1000, 0)} km ÷ ${f(M.MU_G, 2)} = ${f(M.MU_LC, 0)} m で、それを ${us(M.MU_TP)} μs で進みます。</p>
      <p>一般に、<b>固有長</b> <i>L</i><sub>0</sub>(静止している座標系での長さ)をもつ物体は、<i>v</i> で動いて見える座標系では、より短い長さになります。</p>
      <div class="eq">${tex(String.raw`L = \frac{L_0}{\gamma} = L_0\sqrt{1 - \frac{v^2}{c^2}}`)}</div>
      <p>縮むのは運動方向の長さだけです。運動に垂直な長さは、どちらの観測者にとっても同じです。そうでなければ、2人のどちらが動いているかを区別でき、1つ目の原理に反してしまいます。</p>
      <p><b>例。</b>静止時に長さ ${M.LEN.L0} m の宇宙船が ${M.EX4.beta}<i>c</i>(γ = ${f(M.gamma(M.EX4.beta), 3)})で通り過ぎます。地上から測ると、長さは ${M.LEN.L0} × √(1 − ${M.EX4.beta}<sup>2</sup>) = ${f(M.EX4_L, 1)} m です。</p>
      <p>動く物体の長さを測るとは、両端に同時に印をつけることです。図では、船の速さが ${M.LEN.bmax}<i>c</i> まで上がって戻り、地上の物差しで測った長さは γ にしたがって縮み、また元に戻ります。</p>`,
    cam: { target: [ST.rod + 0.2, -0.8, 0], az: 0, el: 6, dist: 32 }, lit: 'ship', look: {}, scene: 'rod',
    fig: "運動方向に縮んだ、長さ 100 m の宇宙船",
  },
  {
    kicker: '1.5', title: "同時性の相対性", sub: "「同じ時刻」は座標系によって決まる",
    body: `
      <p class="lede">動く列車の両端に雷が落ちます。まん中に立つ地上の観測者には、2つの閃光が同時に届きます。それぞれの光が同じ距離を同じ速さで進んだので、落雷は<b>同時</b>だったと結論します。</p>
      <p>列車の中央にいる乗客は、先頭の閃光に向かって進み、後方の閃光からは遠ざかっています。彼女は先頭の閃光に先に出会います。彼女の座標系でも、彼女は2つの落雷地点のまん中にいて、どちらの光も <i>c</i> で進むので、同じように正しく、先頭に先に落ちたと結論します。</p>
      <p>どちらも正しいのです。ある座標系で同時な、異なる場所の2つの出来事は、それらを結ぶ線に沿って動く座標系では同時ではありません。その座標系が向かっていく側の先頭の出来事のほうが、次の時間だけ先に起こります。</p>
      <div class="eq">${tex(String.raw`\Delta t' = \frac{\gamma\, v\, \Delta x}{c^2}`)}</div>
      <p>ここで Δ<i>x</i> は、2つの出来事が同時である座標系での、それらの間の距離です。</p>
      <p><b>例。</b>落雷地点は地上で ${M.EX5.L} m 離れていて、列車は ${M.EX5.beta}<i>c</i>(γ = ${f(M.EX5_G, 2)})で動いています。列車の座標系では、先頭への落雷が次の時間だけ先です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta t' &= \frac{(${f(M.EX5_G, 2)})(${M.EX5.beta}c)(${M.EX5.L}\ \text{m})}{c^2} \\ &= ${f(M.EX5_DT * 1e6, 3)}\ \mu\text{s}\end{aligned}`)}</div>
      <p>これで1.2節の謎が解けます。相手の時計が遅いというそれぞれの観測者の主張は、2つの時計を「同じ時刻」に読むことに頼っており、その時刻がどの瞬間かについて、2人は意見が食い違っているのです。</p>`,
    cam: { target: [ST.train + 0.8, 0.0, 0], az: 0, el: 8, dist: 36 }, lit: 'flashes', look: {}, scene: 'train',
    fig: "地上では同時、列車では同時でない",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  restclock: { text: "静止した光時計：2枚の鏡の間を往復する光のパルス。1往復が1刻みで、固有時は 2L/c。", facts: s => [["このループでの刻み数", `${M.restTicks(M.phase(s.c, M.LC.run))}`], ["刻み、図の中で", `${f(M.LC.P, 1)} s`]] },
  moveclock: { text: "0.6c で動く同じ時計。地上から見ると、そのパルスは同じ速さでより長い斜辺を進むので、1刻みは γ 倍長くなる。", facts: s => [['γ', f(M.LC_G, 2)], ["刻み、図の中で", `${f(M.LC_PM, 1)} s`], ["このループでの刻み数", `${M.moveTicks(M.phase(s.c, M.LC.run))}`]] },
  path: { text: "地上から見た、動くパルスの経路。半刻みは直角三角形になる：上向きに L、横に vΔt/2、斜辺に cΔt/2。", facts: () => [['v', `${M.LC.beta}c`], ["Δt/Δt₀ = γ", f(M.LC_G, 2)]] },
  interferometer: { text: "水銀に浮かべた石の台の上にあるマイケルソンとモーリーの干渉計(1887年)。しま模様を見ながら、なめらかに回すことができた。", facts: s => [['turned', `${M.mmAngle(s.c).toFixed(0)}°`], ["腕1本あたりの光の経路", `約${M.MM.L} m`]] },
  wind: { text: "地球の公転速度。光がエーテルの中を進むなら、これが装置を横切るエーテルの風になる。", facts: () => [['v', "30 km/s"], ['(v/c)²', '10⁻⁸']] },
  fringes: { text: "装置を回したときにエーテルの風が生むしま模様のずれ(灰色)と、実際に見えたもの(赤)：ずれなし。", facts: s => [["期待されるずれ、ピークからピークまで", `${M.MM_SHIFT.toFixed(2)} fringe`], ['observed', "0.02 未満"], ['angle', `${M.mmAngle(s.c).toFixed(0)}°`]] },
  classic: { text: "時間が遅れなければ、ミュー粒子は地上の時計で約 2.2 μs しか生きず、約 660 m しか進めない：地上に届くものはほとんどない。", facts: s => [['left', `${M.muLeft(M.muT(s.c), false)} of ${M.MU.n}`], ["寿命1回分で進む距離", `${f(M.MU_RANGE, 0)} m`]] },
  dilated: { text: "実測されたもの：ミュー粒子の時計は γ ≈ 10 だけ遅く進むので、地上の座標系では10倍長く生き、約5分の1が地上に届く。", facts: s => [['left', `${M.muLeft(M.muT(s.c), true)} of ${M.MU.n}`], ['γ', f(M.MU_G, 2)], ["届くと期待される数", `${(M.MU_SURV * 100).toFixed(1)}%`]] },
  ship: { text: "静止時の長さが 100 m の宇宙船を、地上で測ったもの：運動方向には 1/γ に短くなり、垂直方向は変わらない。", facts: s => { const b = M.lenBeta(s.c); return [['v', `${b.toFixed(2)}c`], ['γ', f(M.gamma(b), 3)], ['length', `${M.lenL(b).toFixed(1)} m`]]; } },
  restlen: { text: "宇宙船の固有長：静止している座標系での長さ。ほかのどの観測者が測っても、これより短い。", facts: () => [['L₀', `${M.LEN.L0} m`]] },
  gamma: { text: "ローレンツ因子 γ = 1/√(1 − v²/c²)。約 0.1c より小さいと、1 との差は半パーセント以内で、日常生活でこれらの効果が見えないのはそのため。", facts: s => { const b = M.lenBeta(s.c); return [['v/c', b.toFixed(2)], ['γ', f(M.gamma(b), 3)]]; } },
  ground: { text: "雷が落ちた2点のまん中の地上に立つ観測者。2つの閃光が同時に届くので、彼女にとって落雷は同時だった。", facts: () => [["閃光の到着", `どちらも ${f(M.TR_MID, 2)} s 後(図)`]] },
  train: { text: "列車と、そのまん中にいる乗客。右へ 0.6c で動いている。後方の閃光が追いつく前に、彼女は先頭の閃光にぶつかる。", facts: () => [["先頭の閃光は", `${f(M.TR_FRONT, 2)} s 後(図)`], ["後方の閃光は", `${f(M.TR_BACK, 2)} s 後(図)`]] },
  flashes: { text: "それぞれの落雷からの光は、どの座標系でも c で進む。列車にとっては、先頭への落雷が先に起こった。", facts: () => [["例での Δt′", `${f(M.EX5_DT * 1e6, 3)} μs`]] },
};
