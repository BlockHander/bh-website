// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';
const sup = n => String(n).replace(/[0-9]/g, ch => '⁰¹²³⁴⁵⁶⁷⁸⁹'[ch]);   // plain-text exponent

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sg = (x, n = 1) => (x < 0 ? '−' : '+') + Math.abs(x).toFixed(n);
const t = (x, n = 2) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);          // the same, for inside tex
const ts = (x, n = 1) => (x < 0 ? '-' : '+') + Math.abs(x).toFixed(n);
const C = M.CACO3, W = M.WATER;
const eHalf = h => `${h.ion} + ${h.n > 1 ? h.n : ''}e<sup>−</sup> → ${h.metal || h.key}`;

export const PAGES = [
  {
    kicker: "第9章", title: "熱力学と電気化学", sub: "反応が進む向きと、取り出せる仕事",
    body: `
      <p class="lede">ひとりでに進む反応もあれば、進まない反応もある。それを決めるのは2つの量：反応が熱として放出するエネルギーと、物質とエネルギーがどれだけ散らばるかだ。</p>
      <p>図では、亜鉛が銅イオンに電子を渡す。Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu はひとりでに進むので、2つに分けられる：一方のビーカーで亜鉛が電子を失い、もう一方で銅イオンが電子を受け取り、電子（赤）は途中で導線を通る。その間に仕事ができる：電球を点灯したり、スマートフォンを動かしたりできる。電圧計が示す押し出す力は ${f(M.E_ZNCU)} V。</p>
      <p>この章では、散らばりである<b>エントロピー</b>を測り、それをエンタルピーと組み合わせて、過程が自発的に進むかを示す<b>ギブズ自由エネルギー</b>にする。さらに自由エネルギーを平衡定数と結び付け、標準状態とそうでない場合の電池の電圧と結び付ける。最後は逆の話で、電流を流して、ひとりでには進まない反応を進める。</p>
    `,
    cam: { target: [ST.cell, 0.9, 0], az: 18, el: 10, dist: 31 }, lit: 'electrons', look: {}, scene: 'cell',
    fig: "亜鉛－銅ガルバニ電池",
  },
  {
    kicker: '9.1', title: "エントロピー", sub: "物質とエネルギーの拡散",
    body: `
      <p class="lede"><b>エントロピー</b> <i>S</i> は、系の物質とエネルギーがどれだけ分散しているかを表す。全エネルギーが同じとき、粒子とそのエネルギーが並べる方法の数、つまり<b>微視的状態</b>の数で決まる。</p>
      <p>左下の ${M.NGAS} 個の気体粒子を、2倍の体積に広げてみよう。各粒子が居られる場所は2倍になるので、場合の数は 2<sup>${M.NGAS}</sup> = ${M.WAYS.toLocaleString('en-US')} 倍になる。${M.NGAS} 個すべてがある瞬間に左半分に戻っている確率は ${M.WAYS.toLocaleString('en-US')} 分の1。気体が広がるのは、広がった配置が集まった配置よりはるかに多いからだ。</p>
      <p>エントロピーが増加するのは次のとき</p>
      <table class="data">
        <tr><th>変化</th><th>理由</th></tr>
        <tr><td>固体 → 液体 → 気体</td><td>粒子が動ける自由度を得る：<i>S</i>(s) &lt; <i>S</i>(l) &lt; <i>S</i>(g)</td></tr>
        <tr><td>気体が膨張する</td><td>広がれる体積が増える</td></tr>
        <tr><td>温度が上がる</td><td>粒子の運動エネルギーの分布が広がる</td></tr>
        <tr><td>反応で気体の物質量が増える</td><td>気体粒子は圧倒的に分散している</td></tr>
      </table>
      <p>したがって、CaCO<sub>3</sub>(s) → CaO(s) + CO<sub>2</sub>(g) は Δ<i>S</i> &gt; 0（固体から気体ができる）で、N<sub>2</sub>(g) + 3H<sub>2</sub>(g) → 2NH<sub>3</sub>(g) は Δ<i>S</i> &lt; 0（気体 4 mol が 2 mol になる）。</p>
    `,
    cam: { target: [ST.spread, -0.1, 0], az: 14, el: 10, dist: 27 }, lit: 'gasfull', look: {}, scene: 'spread',
    fig: "空間が広いほど、場合の数が増える",
  },
  {
    kicker: '9.2', title: "絶対エントロピーとエントロピー変化", sub: "ΔS° = ΣS°(生成物) − ΣS°(反応物)",
    body: `
      <p class="lede">0 K の完全結晶は配置が1通りで、エントロピーは0。0 K を超えるどの物質も、J/(mol·K) で表す正の<b>標準モルエントロピー</b> <i>S</i>° をもつ。</p>
      <p>赤い点は、温まっていく水を追う。<i>S</i>° は各相の中では着実に増え、相変化のたびに跳ね上がる：融解では Δ<i>S</i><sub>fus</sub> = Δ<i>H</i><sub>fus</sub>/<i>T</i> = ${(W.Hfus / 1000).toFixed(2)} kJ ÷ ${W.tm.toFixed(0)} K = ${M.dSfus.toFixed(1)} J/(mol·K) 、沸騰では ${M.dSvap.toFixed(1)} J/(mol·K) 増える。沸騰は融解よりはるかに粒子を広げる。</p>
      <p>Δ<i>H</i><sub>f</sub>° とは違い、単体の <i>S</i>° は0ではない。表を使うと、反応のエントロピー変化は、生成物から反応物を引いたもので、それぞれに係数をかける：</p>
      <table class="data">
        <tr><th></th><th>N<sub>2</sub>(g)</th><th>H<sub>2</sub>(g)</th><th>NH<sub>3</sub>(g)</th></tr>
        <tr><th><i>S</i>° (J/mol·K)</th><td>${M.S0.N2}</td><td>${M.S0.H2}</td><td>${M.S0.NH3}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta S^\circ &= 2(${M.S0.NH3}) \\ &\quad - [${M.S0.N2} + 3(${M.S0.H2})] \\ &= ${M.SP.toFixed(1)} - ${M.SR.toFixed(1)} \\ &= ${t(M.DS_NH3, 1)}\ \text{J/K}\end{aligned}`)}</div>
      <p>9.1 で予想したとおり負になる：気体 4 mol が 2 mol になるからだ。</p>
    `,
    cam: { target: [ST.abs + 0.3, -0.45, 0], az: -6, el: 4, dist: 39 }, lit: 'scurve', look: {}, scene: 'abs',
    fig: "水のエントロピー、0〜600 K",
  },
  {
    kicker: '9.3', title: "ギブズ自由エネルギー", sub: "ΔG° = ΔH° − TΔS°",
    body: `
      <p class="lede">Δ<i>G</i>° &lt; 0 のとき、その過程は<b>熱力学的に有利</b>です。<b>ギブズ自由エネルギー</b>の変化は、2つの駆動力をあわせたものです。</p>
      <div class="eq">${tex(String.raw`\Delta G^\circ = \Delta H^\circ - T\,\Delta S^\circ`)}</div>
      <p>熱を放出すること（Δ<i>H</i>° &lt; 0）と、広がって乱雑になること（Δ<i>S</i>° &gt; 0）は、どちらも Δ<i>G</i>° を負にします。エントロピー項がどれだけ効くかは温度で決まります。</p>
      <table class="data">
        <tr><th>Δ<i>H</i>°</th><th>Δ<i>S</i>°</th><th>有利になる条件</th></tr>
        <tr><td>−</td><td>+</td><td>すべての <i>T</i> で</td></tr>
        <tr><td>+</td><td>−</td><td>どの <i>T</i> でも不可</td></tr>
        <tr><td>−</td><td>−</td><td>低い <i>T</i> で</td></tr>
        <tr><td>+</td><td>+</td><td>高い <i>T</i> で</td></tr>
      </table>
      <p><b>例。</b>石灰石の反応 CaCO<sub>3</sub>(s) → CaO(s) + CO<sub>2</sub>(g) では、Δ<i>H</i>° = ${sg(M.DH)} kJ、Δ<i>S</i>° = ${sg(M.DS)} J/K です。まず J を kJ に換算します。298 K では次のようになります。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta G^\circ &= ${M.DH.toFixed(1)} - (298)(${(M.DS / 1000).toFixed(4)}) \\ &= ${ts(M.dG(298))}\ \text{kJ}\end{aligned}`)}</div><p>正の値なので、298 K では有利ではありません。</p>
      <p>Δ<i>G</i>° = 0 となる温度、<i>T</i> = Δ<i>H</i>°/Δ<i>S</i>° = ${M.TX.toFixed(0)} K を超えると有利になります。ただし、Δ<i>H</i>° と Δ<i>S</i>° は <i>T</i> によってあまり変わらないと仮定します。石灰窯が高温で運転されるのはこのためです。Δ<i>G</i>° は表の値からも求められます。Δ<i>G</i>°<sub>rxn</sub> = ΣΔ<i>G</i><sub>f</sub>°(生成物) − ΣΔ<i>G</i><sub>f</sub>°(反応物)。</p>`,
    cam: { target: [ST.gibbs, 0, 0], az: -6, el: 3, dist: 29 }, lit: 'dgline', look: {}, scene: 'gibbs',
    fig: "温度に対する ΔG°",
  },
  {
    kicker: '9.4', title: "熱力学的支配と速度論的支配", sub: "自発的であることと速いことは同じではない",
    body: `
      <p class="lede">Δ<i>G</i>° は、その過程が進みうるかどうかを示すもので、どれだけ速いかは示しません。有利でも測定できる速さで進まない過程は、<b>速度論的支配</b>のもとにあります。活性化エネルギーが高すぎるのです。</p>
      <p>図では生成物が反応物より下にあるので、Δ<i>G</i>° &lt; 0 です。しかし赤い反応物は谷の中で揺れるだけで、障壁の頂上には届きません。この温度では、<i>E</i><sub>a</sub> のエネルギーをもつ衝突はほとんどないからです。触媒を用いた経路（青）では障壁が低く、反応が進みます。触媒が変えるのは速さだけで、Δ<i>G</i>° と <i>K</i> はどちらの経路でも同じです。</p>
      <p><b>例。</b>ダイヤモンドが黒鉛に変わる反応は Δ<i>G</i>° = ${f(M.DIAMOND.dG, 1)} kJ/mol ですが、ダイヤモンドは長持ちします。メタンと酸素の混合気体は、燃焼が強く有利であるにもかかわらず、火花が活性化エネルギーを与えるまで何年も安定です。</p>
      <p>逆は成り立ちません。Δ<i>G</i>° &gt; 0 の過程は、触媒を加えても進みません。外からのエネルギーが必要です（9.7）。</p>`,
    cam: { target: [ST.kin, -0.95, 0], az: -6, el: 3, dist: 28 }, lit: 'uncat', look: {}, scene: 'kin',
    fig: "自発的だが、進まない",
  },
  {
    kicker: '9.5', title: "自由エネルギーと平衡", sub: "ΔG° = −RT ln K",
    body: `
      <p class="lede">反応混合物は <i>G</i> の坂を下り、最小値、つまり平衡混合物に達します。その最小値がどこにあるかを決めるのが Δ<i>G</i>° です。</p>
      <div class="eq">${tex(String.raw`\Delta G^\circ = -RT \ln K`)}</div>
      <table class="data">
        <tr><th>Δ<i>G</i>°</th><th><i>K</i></th><th>平衡時</th></tr>
        <tr><td>&lt; 0</td><td>&gt; 1</td><td>ほとんどが生成物</td></tr>
        <tr><td>= 0</td><td>= 1</td><td>同程度の量</td></tr>
        <tr><td>&gt; 0</td><td>&lt; 1</td><td>ほとんどが反応物</td></tr>
      </table>
      <p>図では、A ⇌ B の Δ<i>G</i>° を変化させると、最小値（黒）が A だけの状態と B だけの状態の間を動きます。298 K では <i>RT</i> = ${(M.RT / 1000).toFixed(2)} kJ/mol なので、Δ<i>G</i>° が ${(M.RT * Math.LN10 / 1000).toFixed(1)} kJ/mol 変わるごとに <i>K</i> は10倍変わります。Δ<i>G</i>° が数 kJ なら <i>K</i> は1に近く、数十 kJ なら <i>K</i> は1から大きく離れます。</p>
      <p><b>例。</b>N<sub>2</sub>O<sub>4</sub>(g) ⇌ 2NO<sub>2</sub>(g)、Δ<i>G</i>° = ${sg(M.N2O4.dG)} kJ/mol。<i>R</i> を J で表すので、Δ<i>G</i>° も J にする必要があります。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K &= e^{-\Delta G^\circ/RT} = e^{-${(M.N2O4.dG * 1000).toFixed(0)}/(8.314)(298)} \\ &= ${M.K_N2O4.toFixed(3)}\end{aligned}`)}</div>
      <p>Δ<i>G</i>° は <i>K</i> を決めます。Δ<i>G</i>（度記号なし）は、混合物が今どの状態にあるかによって決まります。<i>Q</i> &lt; <i>K</i> なら Δ<i>G</i> &lt; 0 で、正反応が進みます。平衡では <i>Q</i> = <i>K</i>、Δ<i>G</i> = 0 です。</p>`,
    cam: { target: [ST.equil, -0.9, 0], az: -6, el: 3, dist: 35 }, lit: 'gcurve', look: {}, scene: 'equil',
    fig: "G の最小点が平衡",
  },
  {
    kicker: '9.6', title: "溶解の自由エネルギー", sub: "溶ける塩と溶けない塩がある理由",
    body: `
      <p class="lede">溶解も他の過程と同じです。Δ<i>G</i>° &lt; 0 のとき有利になり、エンタルピーとエントロピーの両方が関わります。</p>
      <p><b>エンタルピー。</b>格子からイオンを引き離すことと、水分子どうしを引き離すことには、エネルギーが必要です。水分子が各イオンのまわりに集まる（イオン–双極子相互作用）と、エネルギーが放出されます。両者の大きさは近いため、溶解の Δ<i>H</i>° は小さく、符号もどちらもありえて、予測しにくいものです。</p>
      <p><b>エントロピー。</b>秩序だった結晶から溶液全体へイオンが広がると、エントロピーは増加します。しかし各イオンは水分子の殻を固定しており、これがエントロピーを減少させます。小さく電荷の大きいイオンほど減少は大きくなります。正味の Δ<i>S</i>° も、どちらの符号にもなりえます。</p>
      <p><b>例。</b>NaCl(s) → Na<sup>+</sup>(aq) + Cl<sup>−</sup>(aq)：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta G^\circ &= ${ts(M.NACL.dH)} - (298)(${(M.NACL.dS / 1000).toFixed(4)}) \\ &= ${ts(M.NACL.dH)} - ${M.NACL_TDS.toFixed(1)} = ${ts(M.NACL_DG)}\ \text{kJ}\end{aligned}`)}</div>
      <p>食塩の溶解はわずかに吸熱的ですが、エントロピーの増加によって有利になります。図の溶液は飽和しています。イオンが格子から離れる速さと、戻る速さが等しくなっています。</p>`,
    cam: { target: [ST.diss, 0.0, 0], az: 18, el: 12, dist: 26 }, lit: 'hydrated', look: {}, scene: 'diss',
    fig: "水に溶ける塩",
  },
  {
    kicker: '9.7', title: "共役反応", sub: "有利な反応は、不利な反応を進めることができる",
    body: `
      <p class="lede">Δ<i>G</i>° &gt; 0 の反応は、より大きな負の Δ<i>G</i>° をもつ反応と、共通の中間体を通じて共役させると進めることができます。足し合わせた反応の自由エネルギーは、足し合わせたものになります。</p>
      <p>銅は Cu<sub>2</sub>S から取り出せますが、加熱するだけでは取り出せません。</p>
      <table class="data">
        <tr><th>反応</th><th>Δ<i>G</i>° (kJ)</th></tr>
        <tr><td>Cu<sub>2</sub>S(s) → 2Cu(s) + S(s)</td><td>${sg(M.COUPLE.up)}</td></tr>
        <tr><td>S(s) + O<sub>2</sub>(g) → SO<sub>2</sub>(g)</td><td>${sg(M.COUPLE.down)}</td></tr>
        <tr><th>Cu<sub>2</sub>S(s) + O<sub>2</sub>(g) → 2Cu(s) + SO<sub>2</sub>(g)</th><th>${sg(M.COUPLE_NET)}</th></tr>
      </table>
      <p>最初の段階で生じ、次の段階で使われる硫黄が共通の中間体です。反応を足し合わせると、硫黄は打ち消されます。全体の反応は有利です。<i>K</i> = <i>e</i><sup>−Δ<i>G</i>°/<i>RT</i></sup> なので、Δ<i>G</i>° の値を足すことは <i>K</i> の値を掛けることになります。</p>
      <p>生きた細胞も同じように共役を利用します。グルタミン酸からグルタミンをつくる反応（Δ<i>G</i>° ≈ ${sg(M.ATP.glu)} kJ/mol）は、ATP の加水分解（${sg(M.ATP.atp)}）と組み合わされ、全体では ${sg(M.ATP.glu + M.ATP.atp)} になります。外部のエネルギー源も、不利な過程を進めることができます。光合成での光や、電気分解での電流がその例です（9.11）。</p>`,
    cam: { target: [ST.couple, -1.2, 0], az: -6, el: 3, dist: 28 }, lit: 'downhill', look: {}, scene: 'couple',
    fig: "上り坂の反応を、下り坂の反応でまかなう",
  },
  {
    kicker: '9.8', title: "ガルバニ電池と電解槽", sub: "2つに分けた酸化還元反応",
    body: `
      <p class="lede">電気化学電池では、酸化と還元が別々の電極で起こり、電子は導線を通ってその間を移動します。</p>
      <p><b>酸化</b>（電子を失う）は<b>アノード</b>で、<b>還元</b>（電子を得る）は<b>カソード</b>で起こります。外部の導線では、電子は常にアノードからカソードへ流れます。</p>
      <p>この<b>ガルバニ</b>電池（ボルタ電池）では反応が有利なので、自発的に進み、電気的な仕事をします。</p>
      <table class="data">
        <tr><td>アノード（亜鉛）</td><td>Zn(s) → Zn<sup>2+</sup>(aq) + 2e<sup>−</sup></td><td>電極の質量が減る</td></tr>
        <tr><td>カソード（銅）</td><td>Cu<sup>2+</sup>(aq) + 2e<sup>−</sup> → Cu(s)</td><td>銅が析出し、青色が薄くなる</td></tr>
      </table>
      <p><b>塩橋</b>がないと電荷がたまり（アノード側のビーカーでは正イオンが増え、カソード側のビーカーでは不足し）、電流はすぐに止まります。塩橋のイオンが動いてこれを打ち消します。陰イオン（NO<sub>3</sub><sup>−</sup>）はアノードへ、陽イオン（K<sup>+</sup>）はカソードへ向かいます。</p>
      <p><b>電解</b>セルでは、外部の電源が不利な反応を強制的に進めます（9.11）。名称の意味は変わらず、酸化はアノードで起こりますが、符号は逆になります。ガルバニ電池ではアノードが負極ですが、電解セルではアノードは電源の正極につながれます。</p>`,
    cam: { target: [ST.cell, 0.8, 0], az: 8, el: 8, dist: 30 }, lit: 'anode', look: {}, scene: 'cell',
    fig: "ここで酸化、あちらで還元",
  },
  {
    kicker: '9.9', title: "電池の電位と自由エネルギー", sub: "ΔG° = −nFE°",
    body: `
      <p class="lede">電池の標準電位は、カソードの半反応が電子を引きつける強さから、アノードの半反応が電子を引きつける強さを引いたものです。</p>
      <div class="eq">${tex(String.raw`E^\circ_\text{cell} = E^\circ_\text{cathode} - E^\circ_\text{anode}`)}</div>
      <p>どちらも標準<b>還元</b>電位の表から取ります。上にある方が還元され、下にある方がアノードとなり、その半反応は逆向きに進みます。半反応を何倍かにしても、電位は何倍にもしません。電位は物質そのものの性質で、物質の量によらないからです。</p>
      <p><i>E</i>°<sub>cell</sub> が正なら反応は有利で、ガルバニ電池になります。</p>
      <div class="eq">${tex(String.raw`\Delta G^\circ = -nFE^\circ`)}</div>
      <p>ここで <i>n</i> は移動する電子の物質量（mol）、<i>F</i> = ${M.F.toLocaleString('en-US')} C/mol e<sup>−</sup> は電子1 molの電気量です。</p>
      <p><b>例。</b>Zn | Cu：<i>E</i>° = ${f(M.half('Cu').E)} − (${f(M.half('Zn').E)}) = ${f(M.E_ZNCU)} V、<i>n</i> = 2。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta G^\circ &= -(2)(${M.F})(${f(M.E_ZNCU)}) \\ &= ${t(M.DG_ZNCU * 1000, 0)}\ \text{J} = ${t(M.DG_ZNCU, 0)}\ \text{kJ}\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>E</i>°</th><th>Δ<i>G</i>°</th><th><i>K</i></th><th>電池</th></tr>
        <tr><td>&gt; 0</td><td>&lt; 0</td><td>&gt; 1</td><td>ガルバニ電池</td></tr>
        <tr><td>&lt; 0</td><td>&gt; 0</td><td>&lt; 1</td><td>電源が必要：電解セル</td></tr>
      </table>`,
    cam: { target: [ST.ladder + 0.2, -0.45, 0], az: -6, el: 3, dist: 30 }, lit: 'ecell', look: {}, scene: 'ladder',
    fig: "標準還元電位",
  },
  {
    kicker: '9.10', title: "標準状態でないときの電池電位", sub: "電池が消耗していく",
    body: `
      <p class="lede"><i>E</i>° は 1 M・1 atm のときの電位です。この条件から外れると、電池の電位は反応商に依存します。これを<b>ネルンストの式</b>といいます。</p>
      <div class="eq">${tex(String.raw`E = E^\circ - \frac{RT}{nF}\ln Q`)}</div>
      <p>Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu では、<i>Q</i> = [Zn<sup>2+</sup>]/[Cu<sup>2+</sup>] です。ルシャトリエの原理で考えましょう。反応物が多い（<i>Q</i> &lt; 1）と反応がより強く進もうとし、<i>E</i> &gt; <i>E</i>° になります。生成物が多い（<i>Q</i> &gt; 1）と、<i>E</i> &lt; <i>E</i>° になります。</p>
      <p><b>例。</b> [Zn<sup>2+</sup>] = ${M.NEX.zn.toFixed(2)} M、[Cu<sup>2+</sup>] = ${M.NEX.cu.toFixed(1)} M なので、<i>Q</i> = ${M.NEX.zn / M.NEX.cu} です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= ${f(M.E_ZNCU)} - \frac{(8.314)(298)}{(2)(${M.F})}\ln ${M.NEX.zn / M.NEX.cu} \\ &= ${f(M.E_NEX, 3)}\ \text{V}\end{aligned}`)}</div>
      <p>電池が働くと Zn<sup>2+</sup> が増え Cu<sup>2+</sup> が減るので、<i>Q</i> は大きくなり <i>E</i> は下がります。赤い点は、[Zn<sup>2+</sup>] = ${M.NERNST.zn0} M から始まる電池の変化を追います。<i>Q</i> が <i>K</i> に達すると、<i>E</i> = 0、Δ<i>G</i> = 0 になります。電池は平衡に達し、使い切った電池になります。</p>
      <p><b>濃淡電池</b>は両側に同じ半反応をもつので <i>E</i>° = 0 ですが、濃度が異なると電圧が生じます。薄い側が負極（アノード）です。そこでは酸化によってイオンが濃くなり、両側の濃度が等しくなるまで電池は働きます。</p>
`,
    cam: { target: [ST.nernst - 0.4, -0.2, 0], az: -6, el: 3, dist: 29 }, lit: 'nline', look: {}, scene: 'nernst',
    fig: "Q が K に近づくにつれて E は下がる",
  },
  {
    kicker: '9.11', title: "電気分解とファラデーの法則", sub: "電流計と時計で電子を数える",
    body: `
      <p class="lede"><b>電気分解</b>では、外部電源が反応とは逆向きに電子を押し込み、Δ<i>G</i>° &gt; 0 の反応を進めます。少なくとも <i>E</i>°<sub>cell</sub> の大きさ以上の電圧が必要で、実際にはそれより大きくなります。</p>
      <p>図では、電池が左の電極（陽極、アノード）から電子を引き出し、そこで銅が酸化されて Cu<sup>2+</sup> になります。電子は右の電極（陰極、カソード）へ送られ、そこで Cu<sup>2+</sup> が還元されて析出します。銅の精錬や電気めっきはこのようにして行われます。</p>
      <p>電気量は電流×時間、<i>q</i> = <i>It</i> で、電子 1 mol あたり <i>F</i> クーロンです。半反応の係数から、電子の物質量を生成物の物質量に変換します。</p>
      <p><b>例。</b> Cu<sup>2+</sup>(aq) に ${M.CU.I.toFixed(2)} A を ${M.CU.min.toFixed(1)} 分間流します。時間を秒にすると：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q &= (${M.CU.I.toFixed(2)})(${M.CU.min * 60}) = ${M.CU_Q}\ \text{C} \\ n_{e^-} &= ${M.CU_Q}/${M.F} = ${M.CU_MOLE.toFixed(4)}\ \text{mol} \\ n_\text{Cu} &= ${M.CU_MOLE.toFixed(4)}/2 = ${(M.CU_MOLE / 2).toFixed(4)}\ \text{mol} \\ m &= (${(M.CU_MOLE / 2).toFixed(4)})(${M.CU.M}) = ${M.CU_MASS.toFixed(2)}\ \text{g}\end{aligned}`)}</div>
      <p>Cu<sup>2+</sup> は 1 個あたり電子 2 個、Ag<sup>+</sup> は 1 個です。同じ電流で、銀は銅の 2 倍の物質量が析出します。</p>
`,
    cam: { target: [ST.electro, 0.9, 0], az: 10, el: 8, dist: 26 }, lit: 'ecath', look: {}, scene: 'electro',
    fig: "電解槽",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  anode: { text: "亜鉛の負極（アノード）。亜鉛原子は電子を 2 個ずつ失い、Zn²⁺ イオンとなって溶け出します。そのため電極の質量は少しずつ減り、[Zn²⁺] は増えます。", facts: () => [['half-reaction', "Zn → Zn²⁺ + 2e⁻"], ["E°（還元反応として）", `${f(M.half('Zn').E)} V`], ['sign', "負極"]] },
  cathode: { text: "銅の正極（カソード）。溶液中の Cu²⁺ イオンが電子を 2 個ずつ受け取り、銅金属として析出します。電極の質量は増え、青い溶液は薄くなります。", facts: () => [['half-reaction', "Cu²⁺ + 2e⁻ → Cu"], ['E°', `${f(M.half('Cu').E)} V`], ['sign', "正極"]] },
  electrons: { text: "電子は電子を放出する亜鉛から出て、導線と計器を通り、電子を受け取る銅へ移動します。溶液中で電荷を運ぶのは電子ではなくイオンです。", facts: () => [['direction', "アノード → カソード"], ["Zn 原子1個あたり", "2 e⁻"]] },
  meter: { text: "電圧計は電池の電位を示します。25 °C、1 M の溶液では標準電位を示します。", facts: () => [['E°cell', `${f(M.E_ZNCU)} V`], ["ΔG° = −nFE°", `${f(M.DG_ZNCU, 0)} kJ`]] },
  bridge: { text: "KNO₃ 水溶液の管（塩橋）。そのイオンが両方のビーカーを電気的に中性に保ちます。NO₃⁻ は Zn²⁺ が生じる負極へ、K⁺ は Cu²⁺ が消費される正極へ移動します。", facts: () => [["陰イオン →", 'anode'], ["陽イオン →", 'cathode']] },
  solid: { text: "固体では、各粒子は格子中の決まった位置で振動します。配置の数が少なく、エントロピーは低くなります。", facts: () => [['entropy', 'lowest']] },
  liquid: { text: "液体の粒子は固体と同じくらい近くにありますが、互いにすべり合うことができるので、配置の数がはるかに多くなります。", facts: () => [['entropy', "固体より高い"]] },
  gashalf: { text: `壁によって箱の半分に閉じ込められた ${M.NGAS} 個の気体粒子。`, facts: () => [['particles', `${M.NGAS}`], ['volume', 'V']] },
  gasfull: { text: `同じ ${M.NGAS} 個の粒子を 2 倍の体積に入れた場合。各粒子が使える空間が 2 倍になるので、配置の数は 2${sup(M.NGAS)} 倍になり、エントロピーは高くなります。`, facts: () => [['volume', '2V'], ["場合の数 ×", M.WAYS.toLocaleString('en-US')], ["すべて左側", `${M.WAYS.toLocaleString('en-US')} 分の 1`]] },
  scurve: { text: "0 K からの水の標準モルエントロピー。各相の中では増加し、273 K と 373 K で跳ね上がります。（氷の部分は直線で描いていますが、実際の曲線は初めはもっと平らです。）", facts: s => { const T = M.absT(s.c); return [['T', `${T.toFixed(0)} K`], ['phase', M.phase(T)], ['S°', `${M.Sw(T).toFixed(1)} J/(mol·K)`]]; } },
  dsbars: { text: "N₂ + 3H₂ → 2NH₃ の両辺それぞれの標準エントロピーの合計（係数を含む）。生成物のほうが小さく、ΔS° は負です。", facts: () => [["ΣS° 反応物", `${M.SR.toFixed(1)} J/K`], ["ΣS° 生成物", `${M.SP.toFixed(1)} J/K`], ['ΔS°', `${f(M.DS_NH3, 1)} J/K`]] },
  dgline: { text: "石灰石の分解における ΔG° = ΔH° − TΔS°。吸熱反応ですが、エントロピーによって進みます。交差する温度より高い温度でのみ進みやすくなります。", facts: s => { const T = M.gibbsT(s.c), g = M.dG(T); return [['T', `${T.toFixed(0)} K`], ['ΔG°', `${f(g, 1)} kJ`], ['favoured', g < 0 ? 'yes' : 'no'], ['crossover', `${M.TX.toFixed(0)} K`]]; } },
  cases: { text: "残りの 3 つの符号の場合を (ΔH°, ΔS°) で示します。(−, +) はすべての T で進みやすく、(+, −) はどの T でも進まず、(−, −) は交差する温度より低いときだけ進みやすくなります。", facts: () => [["各直線の傾き", '−ΔS°'], ["T = 0 での値", 'ΔH°']] },
  uncat: { text: "この反応そのものの経路。生成物の自由エネルギーは低いのですが、障壁が高く、反応物は谷の中で揺れるだけでほとんど越えられません。この反応は速度論的支配下にあります。", facts: () => [['ΔG°', '< 0'], ['Eₐ', 'large'], ['rate', "測定できないほど遅い"]] },
  cat: { text: "触媒を使った経路。障壁が低くなるので、粒子はよく越えられます。始状態と終状態は同じなので、ΔG° と K は変わりません。", facts: () => [['ΔG°', 'unchanged'], ['Eₐ', 'lower'], ['rate', 'faster']] },
  gcurve: { text: "A と B の混合物の自由エネルギー。左端がすべて A、右端がすべて B です。混合すると G が下がるので、曲線は両端の間に最小値をもちます。これが平衡混合物です。", facts: s => { const g = M.eqG(s.c); return [['ΔG°', `${f(g, 1)} kJ/mol`], ['K', M.Kof(g).toPrecision(3)], ["平衡での B の割合", M.xiEq(g).toFixed(3)]]; } },
  klink: { text: "298 K における ΔG° と log K の関係。K = 1、ΔG° = 0 を通る直線です。ΔG° が負なら K は 1 より大きくなります。", facts: s => { const g = M.eqG(s.c); return [['ΔG°', `${f(g, 1)} kJ/mol`], ["log K", f(Math.log10(M.Kof(g)), 2)]]; } },
  lattice: { text: "格子中の Na⁺ と Cl⁻。それぞれが反対のイオン 6 個に囲まれています。イオンを引き離すにはエネルギーが必要です。", facts: () => [['lattice', "切るには吸熱"]] },
  hydrated: { text: "格子から離れ、水の殻に囲まれたイオン。O 側は Na⁺ に、H 側は Cl⁻ に向いています。殻ができるとエネルギーが放出されますが、水の秩序は高まります。", facts: () => [["ΔH°soln (NaCl)", `${sg(M.NACL.dH)} kJ/mol`], ["298 K での TΔS°", `${sg(M.NACL_TDS)} kJ/mol`], ['ΔG°soln', `${sg(M.NACL_DG)} kJ/mol`]] },
  water: { text: "極性をもつ水分子。O は部分的に負、2 個の H は部分的に正に帯電しています。", facts: () => [] },
  uphill: { text: "Cu₂S → 2Cu + S。自由エネルギーは上り坂で、単独では進みにくい反応です。", facts: () => [['ΔG°', `${sg(M.COUPLE.up)} kJ`]] },
  downhill: { text: "S + O₂ → SO₂。急な下り坂です。最初の段階で生じる硫黄を消費するので、2 つの反応は結びつきます。", facts: () => [['ΔG°', `${sg(M.COUPLE.down)} kJ`]] },
  net: { text: "2 つの段階の和。中間体の S は打ち消され、ΔG° は 2 つの ΔG° の和になります。", facts: () => [["正味の ΔG°", `${sg(M.COUPLE_NET)} kJ`], ['favoured', 'yes']] },
  ladder: { text: "標準還元電位。半反応は還元として書いてあります。高いほど左辺の酸化剤が強く、低いほど右辺の還元剤が強くなります。2H⁺/H₂ が基準のゼロです。", facts: () => M.HALF.map(h => [eHalf(h).replace(/<[^>]+>/g, ''), `${f(h.E)} V`]).map(([a, b]) => [a.replace('e−', 'e⁻'), b]) },
  ecell: { text: "2 つの段から作った電池。高いほうが還元され（正極）、低いほうが酸化されます（負極）。E°cell は両者の高さの差で、ガルバニ電池では常に正です。", facts: s => { const L = M.ladderAt(s.c), [a, c] = M.PAIRS[L.k]; return [["アノード | カソード", `${a} | ${c}`], ['E°cell', `${f(M.Ecell(a, c))} V`], ['n', `${M.nOf(a, c)}`], ['ΔG°', `${f(M.dGcell(a, c), 0)} kJ`]]; } },
  nline: { text: "亜鉛–銅電池のネルンストの式を log Q に対して示したもの。Q = 1 で E = E° です。Q が 10 倍になるごとに E は 0.030 V ずつ下がり、Q = K で 0 になります。", facts: s => { const x = M.nernstLogQ(s.c), k = M.nernstConc(x); return [["log Q", f(x, 1)], ['[Cu²⁺]', `${k.cu.toPrecision(2)} M`], ['E', `${f(M.E_nernst(x), 3)} V`]]; } },
  ebath: { text: "硫酸銅(II)水溶液。Cu²⁺ イオンは負の陰極へ、SO₄²⁻ イオンは正の陽極へ移動します。", facts: () => [['ions', "Cu²⁺、SO₄²⁻"]] },
  eanode: { text: "+ 端子につながれた陽極。銅原子は酸化されて溶け出し、電極は細くなります。", facts: () => [['half-reaction', "Cu → Cu²⁺ + 2e⁻"]] },
  ecath: { text: "− 端子につながれた陰極。Cu²⁺ イオンは電子を受け取って銅として析出し、電極は太くなります。", facts: s => { const tm = M.plateMin(s.c), m = M.CU.I * tm * 60 / M.F / 2 * M.CU.M; return [['time', `${tm.toFixed(1)} min`], ['charge', `${(M.CU.I * tm * 60).toFixed(0)} C`], ["銅がめっきされる", `${m.toFixed(3)} g`]]; } },
  ewire: { text: "電池は、反応が自然に電子を押す向きとは逆に、電子を陽極から陰極へ送り出します。", facts: () => [['current', `${M.CU.I.toFixed(2)} A`], ['F', `${M.F} C/mol e⁻`]] },
  battery: { text: "外部電源。進みにくい反応を進めるには、E°cell の大きさより大きな電圧が必要です。", facts: () => [['current', `${M.CU.I.toFixed(2)} A`]] },
};
