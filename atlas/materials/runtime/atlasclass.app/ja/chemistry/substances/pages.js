// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
// a × 10ⁿ in HTML, three significant figures
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const G = M.GAS, E4 = M.EX4, D = M.DALTON, E7 = M.EX7, CHR = M.CHROM, BE = M.BEER;
const [pA, pB] = CHR.spots.map(s => s.rf * CHR.front);
const zmin = (() => { let z = 9, p = 0; for (let P = 5; P <= 800; P += 5) { const v = M.zAtP(M.REAL.gases.CO2, P); if (v < z) { z = v; p = P; } } return [z, p]; })();
const lam = M.EX11.nm * 1e-9;

export const PAGES = [
  {
    kicker: "第3章", title: "物質と混合物の性質", sub: "粒子間にはたらく力",
    body: `
      <p class="lede">水は 100 °C で沸騰します。同じ形でより重い分子の硫化水素は、${f(M.BP[4].bp, 0)} °C で沸騰します。違いは分子の中の結合ではなく、分子どうしの間にはたらく引力にあります。</p>
      <p>図は液体の水です。分子はそれぞれ回転し、赤いつながりが<b>水素結合</b>です。ある分子の水素が隣の分子の酸素のほうへ振れると、水素結合ができたり切れたりします。この引力が液体をまとめています。</p>
      <p>この章では、粒子間にはたらく力の名前をあげて強さの順に並べ、その力が決める性質をたどります。固体が 114 °C で融けるか 3550 °C で融けるか、気体が容器をどう押すか、そしていつ <i>PV</i> = <i>nRT</i> に従わなくなるか、何が何に溶けるか、混合物をどう分離するかです。最後は光です。分子が光をどう吸収し、吸光度でどう濃度を測るかを学びます。</p>`,
    cam: { target: [ST.ifm, 0, 0], az: 24, el: 16, dist: 17 }, lit: 'hbond', look: {}, scene: 'ifm',
    fig: "液体の水",
  },
  {
    kicker: '3.1', title: "分子間力", sub: "分子間の引力",
    body: `
      <p class="lede"><b>分子間力</b>とは、別々の粒子どうしの間にはたらく引力である。どの分子間力もクーロン力である。つまり、ある粒子がもつ部分電荷または完全な電荷が、別の粒子がもつ反対符号の電荷を引きつける。分子内の共有結合よりはるかに弱い。水を沸騰させると、水素と酸素ではなく水蒸気ができるのはこのためである。</p>
      <p><b>ロンドン分散力</b>はすべての分子の間にはたらく。電子が一瞬かたよると一時的な双極子ができ、それが隣の分子にも双極子を誘起する。この力は、電子の数（電子雲が大きく、より<b>分極しやすい</b>こと）と、分子どうしの接触面積が大きいほど強くなる。</p>
      <p><b>双極子–双極子相互作用</b>は、極性分子の間でこれらに加わる。ある分子の δ+ 側が、隣の分子の δ− 側を引きつける。<b>水素結合</b>はその中で最も強い場合である。N、O、F に結合した H が、別の分子の N、O、F の非共有電子対に引きつけられる。イオンは、極性分子の反対符号に帯電した側を引きつける。これが<b>イオン–双極子</b>相互作用である。</p>
      <table class="data">
        <tr><th></th><th>電子数</th><th>最も強い分子間力</th><th>沸点 (°C)</th></tr>
        ${M.BP.map(r => `<tr><td>${r.f}</td><td>${r.e}</td><td>${r.force}</td><td>${f(r.bp, 1)}</td></tr>`).join('')}
      </table>
      <p>ハロゲンでは分散力だけがはたらき、電子数とともに強くなる。水は表の中で電子数が最も少ないが、H<sub>2</sub>S より ${f(M.BP[5].bp - M.BP[4].bp, 0)} °C も高い温度で沸騰する。これは水素結合のためである。異性体の ${M.ISOMERS[0].f}（沸点 ${f(M.ISOMERS[0].bp, 0)} °C）と ${M.ISOMERS[1].f}（${f(M.ISOMERS[1].bp, 1)} °C）は電子数が同じである。水素結合をつくれる O–H をもつのはエタノールだけである。</p>`,
    cam: { target: [ST.ifm, 0, 0], az: -12, el: 8, dist: 14 }, lit: 'dipole', look: {}, scene: 'ifm',
    fig: "双極子と水素結合",
  },
  {
    kicker: '3.2', title: "固体の性質", sub: "粒子を何が保つかで、固体の性質が決まる",
    body: `
      <p class="lede">固体の性質は、その粒子が何であるか、そして何が粒子をその位置に保っているかで決まる。</p>
      <table class="data">
        <tr><th>固体</th><th>粒子</th><th>結びつける力</th><th>例、融点</th></tr>
        ${M.SOLIDS.map(s => `<tr><td>${s.name}</td><td>${s.particles}</td><td>${s.force}</td><td>${s.ex}、${s.key === 'network' ? '≈' : ''}${s.mp} °C</td></tr>`).join('')}
      </table>
      <p><b>イオン結晶</b>は硬くてもろい。層をずらすと同符号の電荷が隣り合い、反発するからである。イオンが動けるとき、つまり融解したときや溶解したときにだけ電気を通す。</p>
      <p><b>共有結合の結晶</b>（ダイヤモンド、SiO<sub>2</sub>）は、全体が1つの巨大な分子である。融解には共有結合を切る必要があるため、融点は非常に高い。黒鉛は電気を通す例外で、各層の中で電子が非局在化している。</p>
      <p><b>分子結晶</b>の融点は低い。融解で打ち勝つのは分子間力だけだからである。<b>金属結晶</b>は固体のままで電気を通し、展性がある。価電子は非局在化して自由に動け、陽イオンは結合を失わずにすべることができる。</p>
      <p>これらの多くは<b>結晶質</b>で、粒子が繰り返しの格子をつくっている。ガラスのような<b>非晶質</b>固体には、長距離の秩序がない。</p>`,
    cam: { target: [ST.solid, 0.2, 0], az: 0, el: 12, dist: 40 }, lit: 'electrons', look: {}, scene: 'solid',
    fig: "4種類の固体",
  },
  {
    kicker: '3.3', title: "固体・液体・気体", sub: "同じ粒子が、強く、あるいは弱く結びついている",
    body: `
      <p class="lede">3つの相は、粒子どうしがどれだけ近いか、どれだけ自由に動けるかが異なります。図では、同じ粒子を3つの相で示しています。</p>
      <p><b>固体</b>では、粒子は接していて決まった位置にとどまり、その位置のまわりで振動します。<b>液体</b>でも粒子は接しているので、液体の密度は固体とほぼ同じですが、粒子は互いにすべり合って動きます。そのため液体は流れ、容器の形になります。<b>気体</b>では、粒子は遠く離れていて、衝突と衝突の間は直線上を飛びます。そのため気体は容器いっぱいに広がり、圧縮しやすいのです。</p>
      <p>ある温度で物質がどの相になるかは、分子間力と粒子の運動エネルギーの大小で決まります。融解や沸騰では、引力に打ち勝つためのエネルギーが加わります。相変化が進んでいる間、温度は一定です。</p>
      <p>力が弱いほど、分子は液体から逃げやすくなります。つまり、<b>蒸気圧</b>は高く、沸点は低くなります。前のページの表を別の見方で読んだものです。</p>
    `,
    cam: { target: [ST.phase, 0.1, 0], az: 0, el: 14, dist: 34 }, lit: 'gasbox', look: {}, scene: 'phase',
    fig: "固体、液体、気体",
  },
  {
    kicker: '3.4', title: "理想気体の状態方程式", sub: "圧力、体積、温度、物質量",
    body: `
      <p class="lede">気体の圧力とは、粒子が壁にぶつかる力を単位面積あたりで表したものである。理想気体では、物質量、温度、体積との関係が1つの式で表される。</p>
      <div class="eq">${tex(String.raw`PV = nRT,\qquad R = ${M.R}\ \tfrac{\text{L}\cdot\text{atm}}{\text{mol}\cdot\text{K}}`)}</div>
      <p><i>T</i> はケルビンで表す。図では、ピストンの下に ${G.n.toFixed(4)} mol の気体がある。温度一定で体積を半分にすると、粒子は壁に2倍の頻度でぶつかり、圧力は2倍になる。体積一定で気体を熱すると、粒子はより強く、より頻繁にぶつかる。<i>P</i> は <i>T</i> に比例して上がる。</p>
      <p><b>例</b> ${E4.t} °C、${E4.V.toFixed(2)} L の気体 ${E4.n.toFixed(3)} mol：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P &= \frac{nRT}{V} \\ &= \frac{(${E4.n.toFixed(3)})(${M.R})(${(E4.t + 273.15).toFixed(2)})}{${E4.V.toFixed(2)}} \\ &= ${M.EX4P.toFixed(3)}\ \text{atm}\end{aligned}`)}</div>
      <p>混合気体では、各気体は単独でいるかのようにふるまう。<b>ドルトンの法則</b>：全圧は<b>分圧</b>の和であり、各分圧は全圧にそのモル分率をかけたものである。<i>P</i><sub>A</sub> = <i>X</i><sub>A</sub><i>P</i><sub>total</sub>。全圧 ${D.P.toFixed(2)} atm の ${D.gases.map(([g, n]) => `${n.toFixed(3)} mol ${g}`).join(', ')} では、<i>X</i><sub>N<sub>2</sub></sub> = ${(D.gases[0][1] / M.daltonN).toFixed(3)}、<i>P</i><sub>N<sub>2</sub></sub> = ${(D.gases[0][1] / M.daltonN * D.P).toFixed(2)} atm となる。</p>`,
    cam: { target: [ST.piston, 0.3, 0], az: 18, el: 14, dist: 22 }, lit: 'gas', look: {}, scene: 'piston',
    fig: "ピストン内の気体",
  },
  {
    kicker: '3.5', title: "気体分子運動論", sub: "温度は平均運動エネルギー",
    body: `
      <p class="lede"><b>気体分子運動論</b>は、次のような粒子のモデルで気体の法則を説明する。粒子の大きさは無視でき、絶えずでたらめに運動し、弾性衝突をし、粒子間に引力はない。</p>
      <p>気体の粒子はすべて同じ速さではない。<b>マクスウェル–ボルツマン分布</b>は、各速さの粒子がどれだけの割合かを示す。重要な点は、粒子の平均運動エネルギーが絶対温度に比例することである。</p>
      <div class="eq">${tex(String.raw`KE = \tfrac12 mv^2, \qquad \overline{KE} \propto T`)}</div>
      <p>気体を熱すると、曲線は右に広がって平らになる。速い分子が増え、最確速度が大きくなる（赤：N<sub>2</sub> を 300 K から ${M.MB.T[1]} K にしたとき、ピークは ${M.vPeak(M.MB.M, 300).toFixed(0)} から ${M.vPeak(M.MB.M, M.MB.T[1]).toFixed(0)} m/s へ移る）。各曲線の下の面積は変わらない。それがすべての分子だからである。</p>
      <p>同じ温度では、すべての気体の平均運動エネルギーは等しい。したがって、軽い粒子ほど速く動く。300 K の He（青）のピークは ${M.vPeak(M.MB.He, 300).toFixed(0)} m/s、N<sub>2</sub> は ${M.vPeak(M.MB.M, 300).toFixed(0)} m/s で、He のほうが分布の幅は広い。</p>`,
    cam: { target: [ST.mb, 0.2, 0], az: -4, el: 4, dist: 28 }, lit: 'hot', look: {}, scene: 'mb',
    fig: "気体分子の速さ",
  },
  {
    kicker: '3.6', title: "理想的な振る舞いからのずれ", sub: "粒子の大きさと引力が現れるとき",
    body: `
      <p class="lede">実在の粒子は体積をもち、互いに引き合う。理想気体の法則はそのどちらも無視しており、どちらも影響しない低圧・高温でよく成り立つ。</p>
      <p>図は <i>PV</i>/<i>nRT</i> をプロットしたもので、理想気体ではちょうど 1 になる。2つの効果がこれを 1 からずらす。</p>
      <p><b>引力</b>は、中程度の圧力と低温で、粒子が近く、遅くて互いに引き合えるときにはたらく。壁との衝突がやわらぐため、実際の圧力は理想より<i>小さく</i>なり、<i>PV</i>/<i>nRT</i> は 1 を下回る。${M.REAL.T} K の CO<sub>2</sub> は、${zmin[1]} atm 付近で ${f(zmin[0])} に達する。</p>
      <p><b>粒子の体積</b>は、高圧で、粒子が容器の中で無視できない割合を占めるときに効く。動ける空間は <i>V</i> より小さいので、実際の体積は理想より<i>大きく</i>なり、<i>PV</i>/<i>nRT</i> は 1 を上回る。</p>
      <p>分子間力が強い気体（大きい分子、より分極しやすい分子、極性分子）ほど、理想からのずれは大きい。引力がほとんどない He では、体積の効果だけが現れる。</p>
      <p>曲線はファンデルワールスの式から得たものである。AP 試験で問われるのは理由の説明で、この計算ではない。</p>`,
    cam: { target: [ST.real, 0.1, 0], az: -4, el: 4, dist: 28 }, lit: 'co2', look: {}, scene: 'real',
    fig: "実在気体：P に対する PV/nRT",
  },
  {
    kicker: '3.7–3.8', title: "溶液とその粒子", sub: "モル濃度と、溶液を拡大して見た姿",
    body: `
      <p class="lede"><b>溶液</b>は均一な混合物である。全体で組成が同じで、粒子が小さいため沈んだり、ろ過で取り除かれたりしない。量の多いほうの物質が<b>溶媒</b>、そこに溶けているものが<b>溶質</b>である。</p>
      <p><b>モル濃度</b>は、溶液1リットルあたりの溶質の物質量である。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}M &= \frac{\text{mol solute}}{\text{L solution}} \\ &= \frac{${E7.g.toFixed(3)}\ \text{g} \div ${M.NACL.toFixed(2)}\ \text{g/mol}}{${(E7.mL / 1000).toFixed(4)}\ \text{L}} \\ &= ${M.EX7M.toFixed(3)}\ M\end{aligned}`)}</div>
      <p>NaCl は溶けるとイオンに分かれるので、この溶液は Na<sup>+</sup> が ${M.EX7M.toFixed(3)} <i>M</i>、Cl<sup>−</sup> が ${M.EX7M.toFixed(3)} <i>M</i> である。これを ${M.DIL.V1.toFixed(1)} mL から ${M.DIL.V2.toFixed(1)} mL に薄めても溶質の物質量は変わらない。<i>M</i><sub>1</sub><i>V</i><sub>1</sub> = <i>M</i><sub>2</sub><i>V</i><sub>2</sub> より、${M.DILM.toFixed(3)} <i>M</i> になる。</p>
      <p>溶液の粒子の図では、2つの点を正しく描く必要がある。1つ目は<b>比</b>である。CaCl<sub>2</sub>(<i>aq</i>) では、Ca<sup>2+</sup> 1個に対して Cl<sup>−</sup> が2個あり、CaCl<sub>2</sub> の単位は存在しない。2つ目は<b>向き</b>である。水は、部分的に負の酸素を陽イオンに向け、部分的に正の水素を陰イオンに向ける。図のように、このイオン–双極子相互作用が、各イオンを水の殻の中に保っている。</p>`,
    cam: { target: [ST.soln, 0, 0], az: 10, el: 10, dist: 25 }, lit: 'cation', look: {}, scene: 'soln',
    fig: "水中の NaCl",
  },
  {
    kicker: '3.9', title: "混合物の分離", sub: "クロマトグラフィーと蒸留",
    body: `
      <p class="lede">混合物の成分は、分子間力の違いを利用して分離できます。</p>
      <p><b>ペーパークロマトグラフィー</b>では、溶媒（<b>移動相</b>）が紙（<b>固定相</b>）をのぼり、原点にスポットした混合物を運びます。各成分は、紙に付着している時間と溶媒とともに動く時間をもちます。紙により強く引かれる成分ほど、動く距離は小さくなります。それぞれ<b>Rf値（保持係数）</b>で表します：</p>
      <div class="eq">${tex(String.raw`R_f = \frac{\text{spot's distance}}{\text{solvent front's distance}}`)}</div>
      <p>ここでは、溶媒の先端が ${CHR.front.toFixed(1)} cm、スポット A が ${pA.toFixed(1)} cm、スポット B が ${pB.toFixed(1)} cm 動きました。<i>R</i><sub>f</sub> = ${(pA / CHR.front).toFixed(2)} と ${(pB / CHR.front).toFixed(2)} です。B は紙により強く保持されています。並べて展開した純粋な A は混合物の A と同じ高さまで上がるので、A だと確認できます。カラムクロマトグラフィーも同じしくみで、紙のかわりに充てんしたカラムを使います。</p>
      <p><b>蒸留</b>は、沸点の違いで液体を分離します。${M.DISTIL[0][0]}（沸点 ${M.DISTIL[0][1]} °C）と ${M.DISTIL[1][0]}（沸点 ${M.DISTIL[1][1].toFixed(0)} °C）の混合物を加熱すると、分子間力の弱い成分であるエタノールに富んだ蒸気が出ます。これを凝縮して別に集めます。</p>
      <p>ろ過では溶液を分離できません。溶質の粒子はどのろ紙も通り抜けるからです。</p>
    `,
    cam: { target: [ST.chrom, 0.2, 0], az: 14, el: 6, dist: 36 }, lit: 'spotB', look: {}, scene: 'chrom',
    fig: "展開中のクロマトグラム",
  },
  {
    kicker: '3.10', title: "溶解度", sub: "似たものは似たものを溶かす",
    body: `
      <p class="lede">物質が溶媒によく溶けるのは、溶媒との間に作れる引力が、切らなければならない引力と同程度のときです。</p>
      <p>溶解では、溶質どうしの引力と溶媒どうしの引力が切れ、溶質と溶媒の間の引力ができます。新しくできる引力がはるかに弱ければ、溶質は溶けません。</p>
      <p>図では、水とヘキサンにヨウ素と食塩を入れて振り、静置しています。水とヘキサンは混ざりません。水分子は水素結合で互いに結びついており、ヘキサンはそれを置き換えられないからです。密度が小さいヘキサンは上に浮かびます。</p>
      <p>無極性の I<sub>2</sub> はヘキサンに移ります。ヘキサンとの間の分散力が、I<sub>2</sub> どうしの間にあった分散力の代わりになるからです。Na<sup>+</sup> と Cl<sup>−</sup> は水に残ります。イオン–双極子相互作用が結晶格子を壊すのに必要なエネルギーを補えるからです。ヘキサンには、これらに与えられる双極子がありません。</p>
      <p>原則は<b>似たものは似たものを溶かす</b>です。極性物質やイオン性物質は極性溶媒に、無極性物質は無極性溶媒に溶けます。エタノールは水と水素結合できるので、水とどんな割合でも混ざります。</p>`,
    cam: { target: [ST.solub, -0.2, 0], az: 16, el: 12, dist: 20 }, lit: 'iodine', look: {}, scene: 'solub',
    fig: "振り混ぜたあと、静置",
  },
  {
    kicker: '3.11–3.12', title: "光、スペクトル、光子", sub: "光の種類ごとに分子に起こること",
    body: `
      <p class="lede">光は<b>光子</b>として届き、各光子は振動数で決まるエネルギーをもちます。分子が光子を吸収するのは、そのエネルギーが分子の起こせる変化に合うときだけです。</p>
      <table class="data">
        <tr><th>領域</th><th>波長</th><th>励起されるもの</th></tr>
        <tr><td>マイクロ波</td><td>1 mm–1 m</td><td>分子の回転</td></tr>
        <tr><td>赤外線</td><td>700 nm–1 mm</td><td>分子の振動</td></tr>
        <tr><td>可視光線、紫外線</td><td>10–700 nm</td><td>電子遷移</td></tr>
      </table>
      <p>波長と振動数は光速で結ばれ、エネルギーは振動数に比例します。</p>
      <div class="eq">${tex(String.raw`c = \lambda\nu,\qquad E = h\nu = \frac{hc}{\lambda}`)}</div>
      <p><b>例。</b>緑色の光、λ = ${M.EX11.nm} nm：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\nu &= \frac{c}{\lambda} = \frac{${sciT(M.C, 4)}}{${sciT(lam)}} \\ &= ${sciT(M.nu(lam))}\ \text{s}^{-1}\\ E &= h\nu = (${sciT(M.H, 4)})(${sciT(M.nu(lam))}) \\ &= ${sciT(M.EX11E)}\ \text{J}\end{aligned}`)}</div>
      <p>光子 1 mol あたりでは、${sci(M.EX11E)} J × ${sci(M.NA, 4)} mol<sup>−1</sup> = ${M.EX11kJ.toFixed(0)} kJ/mol となり、結合エネルギーと同程度の大きさです。紫外線が結合を切れるのはこのためです。</p>
      <p>波長が短いほど振動数が高く、光子 1 個あたりのエネルギーが大きくなります。光がエネルギーを粒として、光子 1 個が電子 1 個に渡すことは、<b>光電効果</b>で示されます。限界振動数より低いと、どんなに明るい光でも金属から電子は出てきません。</p>`,
    cam: { target: [ST.spec + 0.6, -0.4, 0], az: 0, el: 6, dist: 33 }, lit: 'wave', look: {}, scene: 'spec',
    fig: "スペクトルと、それが励起するもの",
  },
  {
    kicker: '3.13', title: "ランベルト・ベールの法則", sub: "吸光度から濃度がわかる",
    body: `
      <p class="lede">ある波長の光を溶液に通すと、一部が吸収されます。<b>吸光度</b> <i>A</i> は、吸収する化学種の濃度に比例します。</p>
      <div class="eq">${tex(String.raw`A = \varepsilon b c`)}</div>
      <p><i>b</i> はセルを通る光路長（cm）、<i>c</i> はモル濃度、ε は<b>モル吸光係数</b>（M<sup>−1</sup> cm<sup>−1</sup>）で、その波長におけるその物質に固有の値です。通常は吸光度が最大となる波長 λ<sub>max</sub> を選びます。そこでは <i>c</i> の変化が <i>A</i> を最も大きく変えるからです。</p>
      <p>未知の濃度を求めるには、濃度が既知の標準溶液を測定し、<i>A</i> を <i>c</i> に対してプロットします。原点を通り、傾きが ε<i>b</i> の直線になります。ここでは ε = ${sci(BE.eps)} M<sup>−1</sup> cm<sup>−1</sup>、<i>b</i> = ${BE.b.toFixed(2)} cm です。</p>
      <table class="data">
        <tr><th><i>c</i> (10<sup>−5</sup> M)</th>${BE.stds.map(c => `<td>${(c * 1e5).toFixed(1)}</td>`).join('')}</tr>
        <tr><th><i>A</i></th>${BE.stds.map(c => `<td>${M.absorb(c).toFixed(3)}</td>`).join('')}</tr>
      </table>
      <p>未知試料の吸光度が <i>A</i> = ${BE.unk.toFixed(3)} なら、<i>c</i> = ${BE.unk.toFixed(3)} ÷ (${sci(BE.eps)} × ${BE.b.toFixed(2)}) = ${sci(M.UNKC)} M です。</p>
      <p>セルの指紋など、光を吸収または散乱するものがほかにあると <i>A</i> が大きくなり、そこから計算した濃度も大きくなります。</p>`,
    cam: { target: [ST.beer - 0.6, -0.2, 0], az: 4, el: 8, dist: 38 }, lit: 'calib', look: {}, scene: 'beer',
    fig: "濃度に対する吸光度",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const n0 = x => x.toFixed(0);
export const PLATES = {
  water: { text: "水分子：折れ曲がった形で、δ− の酸素と 2 つの δ+ の水素をもちます。液体中では回転したり滑ったりしますが、互いに接したままです。", facts: () => [["O–H 結合", `${M.WATER.oh} Å`], ["H–O–H 角", `${M.WATER.angle}°`], ['b.p.', "100.0 °C"]] },
  dipole: { text: "水分子 1 個。酸素のほうが電気陰性度が大きいので、電子密度が酸素側に偏ります。O が δ−、各 H が δ+ です。折れ曲がった形のため双極子が打ち消し合わず、分子は極性をもちます。", facts: () => [['δ−', "O（2組の非共有電子対をもつ）"], ['δ+', "それぞれの H"]] },
  hbond: { text: "水素結合：O に結合した H が、別の分子の O の非共有電子対に引きつけられます。液体中では一つ一つは一瞬しか続きませんが、常にたくさん存在します。", facts: s => [["現在の水素結合", `${M.hbonds(s.c).length / 3}`], ["描画条件：H···O が次より小さいとき", `${M.WATER.cut} Å`]] },
  ionic: { text: "塩化ナトリウム：Na⁺（青）と Cl⁻（白）が立方格子状に交互に並び、各イオンは異種のイオン 6 個に囲まれています。強いクーロン引力のため、融点が高く、もろい性質です。", facts: () => [['m.p.', "801 °C"], ['conducts', "融解または溶解したときのみ"]] },
  network: { text: "ダイヤモンド：各炭素が他の 4 個の炭素と共有結合し、結晶全体に広がっています。融解させるには共有結合を切る必要があります。", facts: () => [['m.p.', "≈ 3550 °C"], ['conducts', 'no']] },
  molecular: { text: "固体のヨウ素：I₂ 分子が分散力だけでその位置に保たれています。融解しても I–I 結合は変化しません。", facts: () => [['m.p.', "114 °C"], ['conducts', 'no']] },
  metallic: { text: "銅：陽イオンの格子です。結合を壊さずに層がすべるため、金属は展性・延性をもちます。", facts: () => [['m.p.', "1085 °C"], ['conducts', "あり（固体でも）"]] },
  electrons: { text: "価電子は特定の原子に属しません。非局在化して動けるので、電流を運び、陽イオンをまとめています。", facts: () => [['carriers', 'electrons'], ['bonding', 'metallic']] },
  solidbox: { text: "固体：粒子は接したまま位置を保ち、その場で振動します。形も体積も一定です。", facts: () => [['spacing', 'touching'], ['motion', 'vibration']] },
  liquidbox: { text: "液体：粒子は固体とほぼ同じ近さで接していますが、互いにすれ違って動きます。体積は一定で、形は一定ではありません。", facts: () => [['spacing', 'touching'], ['motion', "滑る、転がる"]] },
  gasbox: { text: "気体：粒子は遠く離れ、互いや壁にぶつかるまで直線的に動きます。容器全体に広がり、容易に圧縮できます。", facts: () => [['spacing', "遠く離れている"], ['motion', "自由飛行"]] },
  cylinder: { text: `シリンダーには ${G.n.toFixed(4)} mol の気体が入っています。n は一定なので、P は T と V だけで決まります。`, facts: () => [['n', `${G.n.toFixed(4)} mol`]] },
  piston: { text: "ピストンが体積を決めます。T 一定で押し込むと粒子が密集し、1 cm² あたりの衝突回数が毎秒増えます。", facts: s => [['V', `${M.gasV(s.c).toFixed(3)} L`]] },
  gas: { text: "気体。壁への衝突 1 回は小さな力で、圧力はその合計の力を面積で割ったものです。T が上がると粒子は速くなります。", facts: s => { const V_ = M.gasV(s.c), T = M.gasT(s.c); return [['V', `${V_.toFixed(3)} L`], ['T', `${n0(T)} K`], ["P = nRT/V", `${M.gasP(G.n, T, V_).toFixed(3)} atm`]]; } },
  cold: { text: "300 K の窒素。ピークは最も確率の高い速さで、右へ長く伸びる裾は、ごく少数の非常に速い分子を表します。", facts: () => [["最確速度", `${n0(M.vPeak(M.MB.M, 300))} m/s`], ["平均運動エネルギー", `${sci(M.keAvg(300))} J`]] },
  hot: { text: "同じ窒素を加熱したもの。曲線は平らになって右へずれます。速い分子が増え、平均運動エネルギーは T に比例します。", facts: s => { const T = M.mbT(s.c); return [['T', `${n0(T)} K`], ["最確速度", `${n0(M.vPeak(M.MB.M, T))} m/s`], ["平均運動エネルギー", `${sci(M.keAvg(T))} J`]]; } },
  light: { text: "300 K のヘリウム：窒素と同じ平均運動エネルギーを、7 分の 1 の軽さの粒子がもつので、より速く動きます。", facts: () => [["モル質量", `${M.MB.He} g/mol`], ["最確速度", `${n0(M.vPeak(M.MB.He, 300))} m/s`]] },
  ideal: { text: "理想気体：どの圧力でも PV/nRT = 1 です。", facts: () => [['PV/nRT', '1']] },
  co2: { text: "CO₂：分極しやすく、強い分散力をもちます。まず引力が優勢になって Z が下がり、高圧では分子自身の体積が優勢になって Z が上がります。", facts: s => { const p = M.realP(s.c); return [['P', `${n0(p)} atm`], ['PV/nRT', f(M.zAtP(M.REAL.gases.CO2, p), 3)]]; } },
  he: { text: "ヘリウム：電子は 2 個で、引力はほとんどありません。原子の体積の影響だけが現れ、Z は 1 より上で着実に増加します。", facts: s => { const p = M.realP(s.c); return [['P', `${n0(p)} atm`], ['PV/nRT', f(M.zAtP(M.REAL.gases.He, p), 3)]]; } },
  cation: { text: "水中のナトリウムイオン。水分子の酸素がイオンのほうを向いています。各水分子の δ− 側が陽イオンに向きます。イオン–双極子相互作用です。", facts: () => [['ion', 'Na⁺'], ["水が向ける側は", "O (δ−)"]] },
  anion: { text: "水中の塩化物イオン。周りの水分子が水素 1 個をイオンに向けています。δ+ 側が陰イオンに向きます。", facts: () => [['ion', 'Cl⁻'], ["水が向ける側は", "H (δ+)"]] },
  solvent: { text: `溶媒。${E7.mL.toFixed(1)} mL の溶液に ${M.EX7mol.toFixed(4)} mol の NaCl が含まれるとき、濃度は ${M.EX7M.toFixed(3)} M です。`, facts: () => [['[Na⁺]', `${M.EX7M.toFixed(3)} M`], ['[Cl⁻]', `${M.EX7M.toFixed(3)} M`]] },
  beaker: { text: "移動相は毛細管現象で上昇します。溶媒前線が、どこまで進んだかを示します。", facts: s => [['front', `${M.chromFront(s.c).toFixed(2)} cm`]] },
  strip: { text: "固定相：クロマトグラフィー用のろ紙で、極性をもつセルロースです。鉛筆の原点線は、混合物をスポットした位置を示します。", facts: () => [['baseline', "溶媒の液面より上"]] },
  spotA: { text: "成分 A：ろ紙に保持される力が弱いので、溶媒についていきます。", facts: s => { const fr = M.chromFront(s.c); return [['moved', `${(M.CHROM.spots[0].rf * fr).toFixed(2)} cm`], ['R_f', '0.75']]; } },
  spotB: { text: "成分 B：ろ紙により強く引きつけられるので、遅れます。", facts: s => { const fr = M.chromFront(s.c); return [['moved', `${(M.CHROM.spots[1].rf * fr).toFixed(2)} cm`], ['R_f', '0.30']]; } },
  stdA: { text: "別のレーンの純粋な A：混合物の A のスポットと同じ R_f なので、混合物に A が含まれています。", facts: () => [['R_f', '0.75']] },
  waterlayer: { text: "水：極性で水素結合をしており、密度は 1.00 g/mL です。ヘキサンとは混ざりません。", facts: () => [['IMFs', "水素結合、双極子、分散力"]] },
  hexane: { text: "ヘキサン C₆H₁₄：無極性で、密度は 0.66 g/mL なので、水に浮きます。", facts: () => [['IMFs', "分散力のみ"]] },
  iodine: { text: "I₂：無極性です。ヘキサンとの分散力は固体中でもっていた引力と同様ですが、水の場合は水の水素結合の代わりにはなりません。", facts: s => [['settled', `${(100 * M.solubU(s.c)).toFixed(0)} %`]] },
  ions: { text: "Na⁺ と Cl⁻：イオン–双極子相互作用によって水中に保たれます。双極子をもたないヘキサンは、格子から引き離すエネルギーを補えません。", facts: () => [['solvent', 'water']] },
  spectrum: { text: "波長の対数目盛で表した電磁波のスペクトル。左へ 1 目盛進むごとに、振動数と光子 1 個あたりのエネルギーが 10 倍になります。", facts: s => { const l = 10 ** M.specLog(s.c); return [['λ', `${sci(l)} m`], ['region', M.region(M.specLog(s.c)).name]]; } },
  wave: { text: "光。波長がスペクトル全体を掃引します（圧縮した目盛で描画）。E = hc/λ。", facts: s => { const l = 10 ** M.specLog(s.c); return [['λ', `${sci(l)} m`], ['ν', `${sci(M.nu(l))} s⁻¹`], ["光子1個あたりの E", `${sci(M.Ephoton(l))} J`]]; } },
  molecule: { text: "光に応答する HCl：マイクロ波は回転させ、赤外線は結合を振動させ、可視光線と紫外線は電子を励起します。", facts: s => [['now', M.region(M.specLog(s.c)).does]] },
  cuvette: { text: `セル内の溶液、光路長 ${BE.b.toFixed(2)} cm。色が濃いほど濃度が高く、吸収される光が多くなります。`, facts: s => { const c = M.beerC(s.c); return [['c', `${sci(c)} M`], ['A', M.absorb(c).toFixed(3)]]; } },
  beam: { text: "ランプの光が入り、透過した光が出ます。透過する割合は 10^(−A) です。", facts: s => { const A = M.absorb(M.beerC(s.c)); return [['A', A.toFixed(3)], ["透過率（%）", `${(100 * M.transmit(A)).toFixed(1)} %`]]; } },
  calib: { text: "5 つの標準溶液とそれらを通る直線：A = εbc は、原点を通り傾きが εb の直線です。", facts: () => [["傾き εb", `${sci(BE.eps * BE.b)} M⁻¹`], ['standards', `${BE.stds.length}`]] },
  unknown: { text: "未知試料：吸光度から検量線まで横にたどり、そこから下へ濃度を読み取るか、εb で割る。", facts: () => [['A', BE.unk.toFixed(3)], ['c', `${sci(M.UNKC)} M`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/substances.mjs
