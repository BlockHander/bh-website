// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';
const sup = n => String(n).replace(/[-−0-9]/g, ch => '⁻⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-−0123456789'.indexOf(ch)]), sciU = (x, n) => { const [m, e] = x.toExponential(n).split('e'); return `${m} × 10${sup(+e)}`; };   // plain-text 4.0 × 10²

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
// a number in scientific notation, as HTML (3.2 × 10⁻⁴) and inside tex
const sci = (x, n = 1) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const st = (x, n = 1) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n)}\\times10^{${e}}`; };
const H3O = "H<sub>3</sub>O<sup>+</sup>", OH = "OH<sup>−</sup>", HA = "CH<sub>3</sub>COOH", AC = "CH<sub>3</sub>COO<sup>−</sup>";
const tH3O = String.raw`\mathrm{H_3O^+}`, tOH = String.raw`\mathrm{OH^-}`, tHA = String.raw`\mathrm{CH_3COOH}`, tA = String.raw`\mathrm{CH_3COO^-}`;
const PKA = f(M.PKA), Ka = sci(M.KA);
const T = M.TITR, x1 = M.EX1.H;

export const PAGES = [
  {
    kicker: "第8章", title: "酸と塩基", sub: "プロトンの授受",
    body: `
      <p class="lede">酸はプロトン、つまり H<sup>+</sup> イオンを与え、塩基はそれを受け取ります。この章のすべての反応は、この1つの動きです。</p>
      <p>図では、ビュレットから水酸化ナトリウムが酢酸に滴下されます。OH<sup>−</sup> が1つずつ ${HA} の分子からプロトンを受け取り、グラフには塩基を加えるにつれた pH の変化が記録されます。最初はゆっくり、酸が使い切られると急上昇し、その後またゆっくりになります。</p>
      <p>この章は、自分自身にプロトンを渡す水と pH のスケールから始めます。次に強酸と弱酸、構造が酸の強さを決めるしくみ、滴定、そして酸や塩基を加えても pH が一定に保たれる混合物である緩衝液を扱います。最後に、pH が溶解にどう影響するかを学びます。</p>
    `,
    cam: { target: [ST.titr + 0.6, 0.6, 0], az: 6, el: 6, dist: 38 }, lit: 'curve', look: {}, scene: 'titr',
    fig: "滴定の進行を見る",
  },
  {
    kicker: '8.1', title: "水、pH、pOH", sub: "水が自分自身にプロトンを渡す",
    body: `
      <p class="lede">純水では、ときどき1つの分子が別の分子にプロトンを渡します。</p>
      <div class="eq">${tex(String.raw`2\,\mathrm{H_2O}(l) \rightleftharpoons ${tH3O}(aq) + ${tOH}(aq)`)}</div>
      <p>この平衡定数が<b>水のイオン積</b>です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_w &= [${tH3O}][${tOH}] \\ &= 1.0\times10^{-14}\ \text{at 25 °C}\end{aligned}`)}</div>
      <p>純水ではイオンは対で生じるので、[${H3O}] = [${OH}] = 1.0 × 10<sup>−7</sup> M です。両者が等しいとき溶液は<b>中性</b>、[${H3O}] が大きいとき<b>酸性</b>、[${OH}] が大きいとき<b>塩基性</b>です。水溶液にはどれも両方のイオンが含まれ、その積はつねに <i>K</i><sub>w</sub> です。</p>
      <p>これほど小さい濃度は対数で表します。<b>pH</b> = −log[${H3O}]、<b>pOH</b> = −log[${OH}] です。<i>K</i><sub>w</sub> の −log をとると、25 °C で pH + pOH = 14.00 になります。図の赤と青の棒は、合計がつねに 14 です。pH が1違うと [${H3O}] は10倍違います。</p>
      <p><b>例。</b>[${H3O}] = ${sci(x1)} M のとき、pH = ${f(M.p(x1))}、pOH = ${f(14 - M.p(x1))}、[${OH}] = <i>K</i><sub>w</sub>/[${H3O}] = ${sci(M.KW / x1)} M です。pH の小数点以下の桁数は、濃度の有効数字の桁数と同じにします。</p>
      <table class="data">
        <tr><th>温度</th>${M.KW_T.map(([c]) => `<td>${c} °C</td>`).join('')}</tr>
        <tr><th><i>K</i><sub>w</sub></th>${M.KW_T.map(([, k]) => `<td>${sci(k, k < 1e-14 ? 2 : k > 2e-14 ? 2 : 1)}</td>`).join('')}</tr>
        <tr><th>純水の pH</th>${M.KW_T.map(([, k]) => `<td>${f(M.neutralPH(k))}</td>`).join('')}</tr>
      </table>
      <p>電離は熱を吸収するので、<i>K</i><sub>w</sub> は温度とともに大きくなります。50 °C の水の pH は ${f(M.neutralPH(M.KW_T[2][1]))} ですが、[${H3O}] と [${OH}] が等しいのでやはり中性です。pH 7 が中性になるのは 25 °C のときだけです。</p>
    `,
    cam: { target: [ST.water, 0.5, 0], az: 6, el: 8, dist: 27 }, lit: 'pair', look: {}, scene: 'water',
    fig: "自己イオン化とpHスケール",
  },
  {
    kicker: '8.2', title: "強酸と強塩基", sub: "完全に電離する",
    body: `
      <p class="lede"><b>強酸</b>は水中で完全に電離します。酸の分子は残らず、イオンだけになります。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\mathrm{HCl}(aq) + \mathrm{H_2O}(l) \\ &\rightarrow ${tH3O}(aq) + \mathrm{Cl^-}(aq)\end{aligned}`)}</div>
      <p>したがって [${H3O}] は酸の濃度そのものです。左のジャーは ${M.ION.c.toFixed(2)} M の HCl で、${M.ION.n} 個の化学式単位がすべて ${H3O} と Cl<sup>−</sup> になり、pH は −log ${M.ION.c.toFixed(2)} = ${f(M.STRONG_PH)} です。</p>
      <p>覚えておく強酸は HCl、HBr、HI、HNO<sub>3</sub>、HClO<sub>4</sub>、H<sub>2</sub>SO<sub>4</sub>（第1段階のプロトン）です。強塩基は、1族の水酸化物（LiOH、NaOH、KOH など）と Ca、Sr、Ba の水酸化物です。これらは完全に解離し、Ba(OH)<sub>2</sub> 1個から OH<sup>−</sup> が2個生じます。</p>
      <table class="data">
        <tr><th>溶液</th><th>[${H3O}] または [${OH}]</th><th>pH</th></tr>
        <tr><td>${M.EX2.hno3.toFixed(3)} M HNO<sub>3</sub></td><td>[${H3O}] = ${M.EX2.hno3.toFixed(3)} M</td><td>${f(M.ex2Acid)}</td></tr>
        <tr><td>${M.EX2.baoh2.toFixed(4)} M Ba(OH)<sub>2</sub></td><td>[${OH}] = 2 × ${M.EX2.baoh2.toFixed(4)} = ${(2 * M.EX2.baoh2).toFixed(3)} M</td><td>14.00 − ${f(14 - M.ex2Base)} = ${f(M.ex2Base)}</td></tr>
      </table>
      <p>塩基の場合は、まず [${OH}] を求め、次に pOH、そして pH = 14.00 − pOH を求めます。</p>
    `,
    cam: { target: [ST.ion, 0.3, 0], az: 6, el: 12, dist: 31 }, lit: 'strong', look: {}, scene: 'ion',
    fig: "強酸と弱酸の比較",
  },
  {
    kicker: '8.3', title: "弱酸と弱塩基", sub: "平衡状態でわずかに電離する",
    body: `
      <p class="lede"><b>弱酸</b>は一部しか電離しません。分子の大半はそのまま残り、電離は<b>酸解離定数</b> <i>K</i><sub>a</sub> をもつ平衡です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&${tHA} + \mathrm{H_2O} \\ &\rightleftharpoons ${tH3O} + ${tA}\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}K_a &= \frac{[${tH3O}][${tA}]}{[${tHA}]} \\ &= ${st(M.KA)}\end{aligned}`)}</div>
      <p><b>例。</b>右のジャーは ${M.ION.c.toFixed(2)} M の酢酸です。<i>x</i> = [${H3O}] = [${AC}] とします。<i>K</i><sub>a</sub> は小さいので、<i>x</i> は ${M.ION.c.toFixed(2)} に比べて小さく、</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{x^2}{${M.ION.c.toFixed(2)} - x} &\approx \frac{x^2}{${M.ION.c.toFixed(2)}} = ${st(M.KA)} \\ x &= ${st(M.APPROX_X, 2)}\ \text{M} \\ \text{pH} &= ${f(M.p(M.APPROX_X))}\end{aligned}`)}</div>
      <p>近似を確かめましょう。<i>x</i> は ${f(100 * M.APPROX_X / M.ION.c, 1)}% で（${M.ION.c.toFixed(2)} に対して）5% 未満なので、無視してよかったことになります（厳密に解くと pH は ${f(M.WEAK_PH)}）。<b>電離度</b>（百分率）100<i>x</i>/[HA]<sub>0</sub> は ${f(M.WEAK_PCT, 1)}% です。HCl と同じ濃度でも、pH は ${f(M.p(M.APPROX_X))} で、${f(M.STRONG_PH)} にはなりません。ジャーの中では、${M.ION.n} 個の分子のうち同時に電離しているのは多くても1個です。時間平均では ${f(M.WEAK_PCT, 1)}% です。</p>
      <p>酸を10倍に薄めて ${M.DILUTE.c.toFixed(3)} M にすると、[${H3O}] は下がりますが、電離度は ${f(M.DILUTE_PCT, 1)}% に上がります。</p>
      <p><b>弱塩基</b>は水からプロトンを受け取り、<b>塩基解離定数</b> <i>K</i><sub>b</sub> をもちます。${M.NH3.c.toFixed(2)} M の NH<sub>3</sub> では <i>K</i><sub>b</sub> = ${sci(M.KB_NH3)} です。</p>
      <div class="eq">${tex(String.raw`\mathrm{NH_3} + \mathrm{H_2O} \rightleftharpoons \mathrm{NH_4^+} + ${tOH}`)}</div>
      <p>[${OH}] = √(<i>K</i><sub>b</sub> × ${M.NH3.c.toFixed(2)}) = ${sci(M.NH3_OH, 2)} M、pOH = ${f(M.p(M.NH3_OH))}、pH = ${f(M.NH3_PH)} です。</p>
      <p>酸とその共役塩基では <i>K</i><sub>a</sub> × <i>K</i><sub>b</sub> = <i>K</i><sub>w</sub> が成り立ちます。酢酸イオンの <i>K</i><sub>b</sub> は ${sci(M.KB_AC)} です。酸が強いほど、その共役塩基は弱くなります。</p>
    `,
    cam: { target: [ST.ion, 0.3, 0], az: -6, el: 12, dist: 31 }, lit: 'weak', look: {}, scene: 'ion',
    fig: "強酸と弱酸の比較",
  },
  {
    kicker: '8.4', title: "酸塩基反応", sub: "プロトンが移動する",
    body: `
      <p class="lede"><b>ブレンステッド・ローリー</b>の反応では、酸がプロトンを与え、塩基がそれを受け取ります。図では、水酸化物イオンが酢酸からプロトンを受け取ります。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&${tHA} + ${tOH} \\ &\rightarrow ${tA} + \mathrm{H_2O}\end{aligned}`)}</div>
      <p>酸に残ったもの ${AC} が<b>共役塩基</b>で、塩基は<b>共役酸</b> H<sub>2</sub>O になります。共役の対は H<sup>+</sup> 1個だけ違います。青い雲は負電荷を表し、水酸化物イオンから始まって、最後は酢酸イオンの2つの O 原子に共有されます。水は酸にも塩基にもなれます。これを<b>両性</b>といいます。</p>
      <p>酸と強塩基、または塩基と強酸の反応は、ほぼ完全に進みます。そこでまず化学量論を計算し、そのあとで平衡を考えます。物質量が等しくなる点では次のようになります。</p>
      <table class="data">
        <tr><th>混合</th><th>正味のイオン反応式</th><th>溶液</th></tr>
        <tr><td>強酸 + 強塩基</td><td>H<sub>3</sub>O<sup>+</sup> + OH<sup>−</sup> → 2H<sub>2</sub>O</td><td>中性、pH 7</td></tr>
        <tr><td>弱酸 + 強塩基</td><td>HA + OH<sup>−</sup> → A<sup>−</sup> + H<sub>2</sub>O</td><td>塩基性：A<sup>−</sup> は弱塩基</td></tr>
        <tr><td>強酸 + 弱塩基</td><td>B + H<sub>3</sub>O<sup>+</sup> → BH<sup>+</sup> + H<sub>2</sub>O</td><td>酸性：BH<sup>+</sup> は弱酸</td></tr>
      </table>
      <p>弱酸と弱塩基は分子として、強酸と強塩基はイオンとして書き、Na<sup>+</sup> のような傍観イオンは省きます。</p>
      <p><b>部分的な中和。</b>${M.MIX4.ca.toFixed(2)} M の ${HA} を ${M.MIX4.va.toFixed(1)} mL と、${M.MIX4.cb.toFixed(2)} M の NaOH を ${M.MIX4.vb.toFixed(1)} mL 混ぜます。酸は ${(M.mix4.na * 1000).toFixed(1)} mmol、OH<sup>−</sup> は ${(M.mix4.nb * 1000).toFixed(1)} mmol です。塩基が使い切られ、${HA} が ${(M.mix4.HA * 1000).toFixed(1)} mmol、${AC} が ${(M.mix4.A * 1000).toFixed(1)} mmol 残ります。弱酸とその共役塩基の組、つまり<b>緩衝液</b>（8.8）で、pH = p<i>K</i><sub>a</sub> = ${f(M.mix4.pH)} です。</p>
    `,
    cam: { target: [ST.react + 2.0, 0.6, 0], az: 0, el: 12, dist: 20 }, lit: 'proton', look: {}, scene: 'react',
    fig: "プロトンの移動",
  },
  {
    kicker: '8.5', title: "滴定", sub: "曲線を読み取る",
    body: `
      <p class="lede"><b>滴定</b>では、濃度のわかっている塩基を、酸がすべて反応するまで加えます。そこが<b>当量点</b>で、加えた塩基の物質量 = 最初の酸の物質量です。</p>
      <p>ここでは、${T.Ca.toFixed(3)} M の ${HA} を ${T.Va.toFixed(1)} mL とり、${T.Cb.toFixed(3)} M の NaOH で滴定します。当量点は次の位置です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V_b &= \frac{C_a V_a}{C_b} = \frac{(${T.Ca.toFixed(3)})(${T.Va.toFixed(1)}\ \text{mL})}{${T.Cb.toFixed(3)}} \\ &= ${M.VEQ.toFixed(1)}\ \text{mL}\end{aligned}`)}</div>
      <table class="data">
        <tr><th>加えた NaOH</th><th>フラスコの中</th><th>pH</th></tr>
        <tr><td>0 mL</td><td>弱酸のみ</td><td>${f(M.PH0)}</td></tr>
        <tr><td>${M.VHALF.toFixed(2)} mL、半当量点</td><td>[${HA}] = [${AC}]</td><td>p<i>K</i><sub>a</sub> = ${PKA}</td></tr>
        <tr><td>${M.VEQ.toFixed(1)} mL、当量点</td><td>${M.EQ_A.toFixed(4)} M の ${AC} のみ</td><td>${f(M.PH_EQ)}</td></tr>
        <tr><td>${M.PAST.V.toFixed(1)} mL</td><td>過剰な OH<sup>−</sup>、${sci(M.PAST_OH, 2)} M</td><td>${f(M.PAST_PH)}</td></tr>
      </table>
      <p>当量点の前は、フラスコに酸とその共役塩基の両方があり、緩衝液になっているので、pH はゆっくり上がります。半分のところでは酸の半分が変わっていて [HA] = [A<sup>−</sup>] なので、pH = p<i>K</i><sub>a</sub>（青）です。ここから曲線で p<i>K</i><sub>a</sub> を読み取れます。当量点では酢酸イオンだけが残り、これは弱塩基です。[${OH}] = √(<i>K</i><sub>b</sub> × ${M.EQ_A.toFixed(4)}) = ${sci(M.EQ_OH, 1)} M なので、pH は ${f(M.PH_EQ)} で、7 より大きくなります。フラスコの中のフェノールフタレインは pH ${T.ind} を超えると桃色（ここでは赤）になり、急上昇のちょうどそこで変わります。</p>
      <p>強酸を強塩基で滴定すると当量点は pH 7 で、弱塩基を強酸で滴定すると 7 より小さくなります。H<sub>2</sub>SO<sub>3</sub> のような二価の酸では当量点が2つ現れ、2つ目には1つ目と同じ量の塩基がさらに必要です。</p>
    `,
    cam: { target: [ST.titr + 2.2, -0.2, 0], az: -4, el: 3, dist: 30 }, lit: 'halfeq', look: {}, scene: 'titr',
    fig: "NaOHによる弱酸の滴定",
  },
  {
    kicker: '8.6', title: "構造と酸の強さ", sub: "プロトンが放出されやすさに差が出る理由",
    body: `
      <p class="lede">酸がどれだけ容易にプロトンを放出するかは、H がどれだけ強く結合しているか、そして放出後の共役塩基がどれだけ安定かによって決まります。</p>
      <p><b>H–X 型の酸。</b>17族では下にいくほどハロゲン原子が大きくなり、H–X 結合は長く弱くなって、酸は強くなります。ここでは極性よりも結合の強さが優先されます。F は電気陰性度が最も大きいのに、弱酸なのは HF だけです。</p>
      <table class="data">
        <tr><th></th>${M.HX.map(([n]) => `<td>${n}</td>`).join('')}</tr>
        <tr><th>H–X 結合エンタルピー (kJ/mol)</th>${M.HX.map(([, e]) => `<td>${e}</td>`).join('')}</tr>
        <tr><th>水中での強さ</th>${M.HX.map(([, , k]) => `<td>${k ? `弱酸、<i>K</i><sub>a</sub> = ${sci(k)}` : 'strong'}</td>`).join('')}</tr>
      </table>
      <p><b>オキソ酸</b>では、H は O に結合しています。中心原子の電気陰性度が大きいほど、O–H 結合から電子密度が引き寄せられ、残った負電荷も安定化されます。</p>
      <table class="data">
        <tr><th></th>${M.HOX.map(([n]) => `<td>${n}</td>`).join('')}</tr>
        <tr><th>X の電気陰性度</th>${M.HOX.map(([, e]) => `<td>${e.toFixed(1)}</td>`).join('')}</tr>
        <tr><th><i>K</i><sub>a</sub></th>${M.HOX.map(([, , k]) => `<td>${sci(k)}</td>`).join('')}</tr>
      </table>
      <p>中心原子に結合する O 原子が多いほど、同じ効果がより強くはたらきます。図では各酸がプロトン（赤）を放出し、青い雲が共役塩基の負電荷の位置を示しています。ClO<sup>−</sup> では1個の O 上に、ClO<sub>2</sub><sup>−</sup> では2個の O に、ClO<sub>3</sub><sup>−</sup> では3個の O に分かれています。共鳴で広がった電荷は安定なので、HOCl (<i>K</i><sub>a</sub> = ${sci(M.OXO[0].Ka)}) は弱酸、HClO<sub>2</sub> (<i>K</i><sub>a</sub> = ${sci(M.OXO[1].Ka)}) はずっと強く、HClO<sub>3</sub> と HClO<sub>4</sub> は強酸です。</p>
      <p><b>カルボン酸。</b>酢酸 (p<i>K</i><sub>a</sub> ${PKA}) は、エタノール (p<i>K</i><sub>a</sub> 約 16) よりはるかに強い酸です。どちらも O–H から H を失いますが、酢酸イオンの電荷は共鳴で2個の O 原子に分かれ、エトキシドイオンの電荷は1個の O 上にあります。</p>`,
    cam: { target: [ST.struct, 0.3, 0], az: 0, el: 14, dist: 30 }, lit: 'hclo3', look: {}, scene: 'struct',
    fig: "HOCl、HClO₂、HClO₃ がプロトンを失う",
  },
  {
    kicker: '8.7', title: "pHとpKa", sub: "どちらの形が優勢か",
    body: `
      <p class="lede">溶液の pH と、その中の酸の p<i>K</i><sub>a</sub> を比べれば、酸のどちらの形が多いかがわかります。</p>
      <table class="data">
        <tr><th>pH &lt; p<i>K</i><sub>a</sub></th><td>[HA] &gt; [A<sup>−</sup>]：多くがプロトン化している</td></tr>
        <tr><th>pH = p<i>K</i><sub>a</sub></th><td>[HA] = [A<sup>−</sup>]</td></tr>
        <tr><th>pH &gt; p<i>K</i><sub>a</sub></th><td>[A<sup>−</sup>] &gt; [HA]：多くが脱プロトン化している</td></tr>
      </table>
      <p>pH が p<i>K</i><sub>a</sub> から1離れるごとに、[A<sup>−</sup>]/[HA] は10倍変わります。酢酸 (p<i>K</i><sub>a</sub> ${PKA}) では、pH ${f(M.PKA - 1)} で酸の形は ${f(100 * M.fracHA(M.PKA - 1), 0)}%、pH ${f(M.PKA + 1)} では ${f(100 * M.fracHA(M.PKA + 1), 0)}% です。</p>
      <p>図では赤い線が pH を動かします。黒い曲線はプロトン化したままの酢酸の割合、青い曲線は酢酸イオンの割合で、2本は p<i>K</i><sub>a</sub> で交わります。20個の分子を並べたトレイが数を表します。</p>
      <p><b>指示薬。</b>酸塩基指示薬は弱酸 HIn で、2つの形の色が異なります。色が変わるのは、その指示薬の p<i>K</i><sub>a</sub> ± 1 程度の範囲です。滴定では、当量点の pH を範囲に含む指示薬を選びます。</p>
      <table class="data">
        <tr><th>指示薬</th><th>変色する pH</th></tr>
        ${M.INDICATORS.map(([n, a, b]) => `<tr><td>${n}</td><td>${a.toFixed(1)}–${b.toFixed(1)}</td></tr>`).join('')}
      </table>
      <p>酢酸を NaOH で滴定する場合（当量点の pH は ${f(M.PH_EQ)}）はフェノールフタレインが必要です。メチルレッドでは、当量点よりずっと前に色が変わってしまいます。</p>`,
    cam: { target: [ST.dist - 0.4, 0.1, 0], az: -4, el: 4, dist: 29 }, lit: 'tray', look: {}, scene: 'dist',
    fig: "pHに対する酢酸と酢酸イオン",
  },
  {
    kicker: '8.8', title: "緩衝液", sub: "pHを一定に保つ",
    body: `
      <p class="lede"><b>緩衝液</b>には、弱酸とその共役塩基がどちらも多量に含まれています。少量の強酸や強塩基を加えても、pH はほとんど変わりません。</p>
      <p>2つの成分がそれぞれ一方の侵入者を受け持ち、強酸や強塩基を弱いものに変えます。</p>
      <div class="eq">${tex(String.raw`\begin{gathered}${tH3O} + ${tA} \\ \rightarrow ${tHA} + \mathrm{H_2O} \\[4pt] ${tOH} + ${tHA} \\ \rightarrow ${tA} + \mathrm{H_2O}\end{gathered}`)}</div>
      <p>容器は ${M.BUF.V.toFixed(2)} L で、それぞれ ${(M.BUF.HA * M.BUF.mol).toFixed(3)} mol を含みます。描かれた分子1個は ${M.BUF.mol.toFixed(3)} mol を表し、青い雲1つが酢酸イオン1個を表します。3個の H<sub>3</sub>O<sup>+</sup> が入って吸収され、続いて3個の OH<sup>−</sup> が入ります。</p>
      <table class="data">
        <tr><th>1.00 L に加えるもの</th><th>緩衝液</th><th>純水</th></tr>
        <tr><td>なし</td><td>${PKA}</td><td>7.00</td></tr>
        <tr><td>${M.BUF.mol.toFixed(3)} mol の HCl</td><td>${f(M.BUF_ACID)}</td><td>${f(M.WATER_ACID)}</td></tr>
        <tr><td>${M.BUF.mol.toFixed(3)} mol の NaOH</td><td>${f(M.BUF_BASE)}</td><td>${f(14 - M.WATER_ACID)}</td></tr>
      </table>
      <p>HCl を加えると、酢酸イオンは ${((M.BUF.A - 1) * M.BUF.mol).toFixed(3)} mol に減り、酢酸は ${((M.BUF.HA + 1) * M.BUF.mol).toFixed(3)} mol に増えます。加えた酸は、ほとんど電離しない弱酸に変わり、2つの成分の比もほとんど変わらないので、pH は ${f(M.PKA - M.BUF_ACID)} しか下がりません。水に同じ量の酸を加えると、pH は5下がります。</p>
      <p>HCl と NaCl のように、強酸とその塩の組み合わせは緩衝液ではありません。Cl<sup>−</sup> は塩基として弱すぎて、H<sub>3</sub>O<sup>+</sup> を受け取れないからです。</p>`,
    cam: { target: [ST.buffer + 0.2, 0.6, 0], az: 0, el: 10, dist: 27 }, lit: 'added', look: {}, scene: 'buffer',
    fig: "緩衝液は酸も塩基も受け止める",
  },
  {
    kicker: '8.9', title: "ヘンダーソン–ハッセルバルヒの式", sub: "比からpHを求める",
    body: `
      <p class="lede"><i>K</i><sub>a</sub> の式の両辺の −log をとり、pH について解きます。</p>
      <div class="eq">${tex(String.raw`\text{pH} = \text{p}K_a + \log\frac{[\mathrm{A^-}]}{[\mathrm{HA}]}`)}</div>
      <p>緩衝液の pH は、2つの成分の<i>比</i>で決まります。量が等しければ pH = p<i>K</i><sub>a</sub>、塩基が酸の10倍なら p<i>K</i><sub>a</sub> + 1、10分の1なら p<i>K</i><sub>a</sub> − 1 です。図では比が変わり、点は p<i>K</i><sub>a</sub> を通る傾き1の直線上を上下に動きます。</p>
      <p>加えた強酸や強塩基と反応した後の量を使います。両方の成分は同じ体積を共有するので、モル比はモル濃度の比と同じように使えます。</p>
      <p><b>例。</b>${EX9A()} </p>
      <p><b>緩衝液の設計。</b>酢酸と酢酸ナトリウムで pH ${M.EX9.target.toFixed(2)} をつくるには、次のようにします。</p>
      <div class="eq">${tex(String.raw`\frac{[\mathrm{A^-}]}{[\mathrm{HA}]} = 10^{\,${M.EX9.target.toFixed(2)} - ${PKA}} = ${f(M.ex9Ratio)}`)}</div>
      <p>p<i>K</i><sub>a</sub> がほしい pH の約1以内にある酸を選びます。緩衝液を水で薄めても、比は変わらないので pH も変わりません。</p>`,
    cam: { target: [ST.hh - 1.6, -0.2, 0], az: -4, el: 4, dist: 26 }, lit: 'line', look: {}, scene: 'hh',
    fig: "成分の比に対するpH",
  },
  {
    kicker: '8.10', title: "緩衝能", sub: "緩衝液が受け止められる量",
    body: `
      <p class="lede"><b>緩衝能</b>とは、pH が急に変わるまでに、緩衝液がどれだけの強酸や強塩基を受け止められるかを表します。2つの成分の量が多いほど大きくなります。</p>
      <p>図の2つの緩衝液は、${HA} と ${AC} が同量ずつ含まれているので、pH は同じ ${PKA} です。一方は各成分が ${M.CAP.lo.toFixed(3)} M、もう一方は ${M.CAP.hi.toFixed(2)} M です。どちらにも HCl を加えます。H<sub>3</sub>O<sup>+</sup> 1個ごとに酢酸イオン1個が使われ、酢酸イオンがなくなると、次の酸は反応する相手がなく、pH は急に下がります。薄い緩衝液は1リットルあたり ${M.CAP.lo.toFixed(3)} mol で、濃い緩衝液は ${M.CAP.hi.toFixed(2)} で尽きます。</p>
      <table class="data">
        <tr><th>1リットルあたり ${M.CAP.ex.toFixed(3)} mol の HCl を加えた後</th><th>pH</th></tr>
        <tr><td>${M.CAP.lo.toFixed(3)} M の緩衝液</td><td>${PKA} + log(${(M.CAP.lo - M.CAP.ex).toFixed(3)}/${(M.CAP.lo + M.CAP.ex).toFixed(3)}) = ${f(M.capHH(M.CAP.lo))}</td></tr>
        <tr><td>${M.CAP.hi.toFixed(2)} M の緩衝液</td><td>${PKA} + log(${(M.CAP.hi - M.CAP.ex).toFixed(2)}/${(M.CAP.hi + M.CAP.ex).toFixed(2)}) = ${f(M.capHH(M.CAP.hi))}</td></tr>
        <tr><td>純水</td><td>−log ${M.CAP.ex.toFixed(3)} = ${f(M.CAP_WATER)}</td></tr>
      </table>
      <p>比も関係します。緩衝液の酸に対する緩衝能は A<sup>−</sup> の量、塩基に対する緩衝能は HA の量で決まります。両者が等量なら両方に同じだけ耐え、A<sup>−</sup> が HA より多ければ、塩基より酸を多く受け止められます。</p>`,
    cam: { target: [ST.cap + 0.6, 0.2, 0], az: -4, el: 4, dist: 27 }, lit: 'dilute', look: {}, scene: 'cap',
    fig: "同じ pH で、10倍の差がある2つの緩衝液",
  },
  {
    kicker: '8.11', title: "pHと溶解度", sub: "酸は弱塩基の塩を溶かす",
    body: `
      <p class="lede">陰イオンが弱塩基である塩は、pH が下がるほどよく溶けます。</p>
      <div class="eq">${tex(String.raw`\begin{gathered}\mathrm{CaF_2}(s) \rightleftharpoons \mathrm{Ca^{2+}}(aq) + 2\,\mathrm{F^-}(aq) \\ \mathrm{F^-} + ${tH3O} \rightarrow \mathrm{HF} + \mathrm{H_2O}\end{gathered}`)}</div>
      <p>F<sup>−</sup> は弱酸 HF の共役塩基です。酸性の溶液中では、H<sub>3</sub>O<sup>+</sup> が F<sup>−</sup> を HF として溶液から取り除きます。すると [F<sup>−</sup>] が下がり、<i>Q</i> が <i>K</i><sub>sp</sub> より小さくなって、固体がさらに溶けます（ル・シャトリエの原理）。図では、中性の水中の結晶はときどきイオンを放し、また取り込みます。酸性の溶液では、出ていった F<sup>−</sup> がすべて HF としてつかまえられ、結晶は溶けていきます。</p>
      <table class="data">
        <tr><th>酸に溶けやすい</th><td>塩基性の陰イオンの塩：OH<sup>−</sup>、F<sup>−</sup>、CO<sub>3</sub><sup>2−</sup>、PO<sub>4</sub><sup>3−</sup>、S<sup>2−</sup>（Mg(OH)<sub>2</sub>、CaF<sub>2</sub>、CaCO<sub>3</sub> …）</td></tr>
        <tr><th>pH の影響を受けない</th><td>強酸の共役塩基の塩：Cl<sup>−</sup>、Br<sup>−</sup>、I<sup>−</sup>（AgCl、PbI<sub>2</sub> …）</td></tr>
      </table>
      <p>逆向きにも同じ考え方が成り立ちます。pH を上げると共通イオンの OH<sup>−</sup> が増え、Mg(OH)<sub>2</sub> は溶けにくくなります。ここで大切なのは変化の向きです。ある pH での溶解度を計算する必要はありません。</p>`,
    cam: { target: [ST.sol, 0.4, 0], az: 0, el: 14, dist: 26 }, lit: 'acid', look: {}, scene: 'sol',
    fig: "中性の水と酸中でのCaF₂",
  },
];
function EX9A() {
  return `緩衝液は ${M.EX9.A.toFixed(2)} M の CH<sub>3</sub>COONa と ${M.EX9.HA.toFixed(2)} M の ${HA} を含みます：pH = ${PKA} + log(${M.EX9.A.toFixed(2)}/${M.EX9.HA.toFixed(2)}) = ${PKA} + ${f(Math.log10(M.EX9.A / M.EX9.HA))} = ${f(M.ex9PH)}。`;
}

// ---------- click a thing: what it is, with its live numbers ----------
const r2 = x => f(x, 2);
export const PLATES = {
  burette: { text: `ビュレットは、決まった体積の滴定液を滴下します。中には ${T.Cb.toFixed(3)} M の NaOH が入っていて、加えた体積は目盛りから読みとります。`, facts: s => [["加えたNaOH", `${M.titrV(s).toFixed(1)} mL`], ["加えたOH⁻の物質量 (mol)", `${(T.Cb * M.titrV(s)).toFixed(2)} mmol`]] },
  flask: { text: `${T.Ca.toFixed(3)} M の酢酸 ${T.Va.toFixed(1)} mL（${(T.Ca * T.Va).toFixed(2)} mmol）に、フェノールフタレインを1滴加えます。これは pH ${T.ind} を超えると赤紫色になります。`, facts: s => { const V = M.titrV(s), nA = T.Ca * T.Va, nB = T.Cb * V; return [["残ったCH₃COOH", `${Math.max(nA - nB, 0).toFixed(2)} mmol`], ["生成したCH₃COO⁻", `${Math.min(nA, nB).toFixed(2)} mmol`], ["過剰なOH⁻", `${Math.max(nB - nA, 0).toFixed(2)} mmol`]]; } },
  curve: { text: "滴定曲線：緩衝領域ではゆるやかに上昇し、当量点で急に跳ね上がり、その後は過剰な塩基によってゆるやかに上昇します。", facts: s => { const V = M.titrV(s); return [['V', `${V.toFixed(1)} mL`], ['pH', r2(M.titrPH(V))]]; } },
  halfeq: { text: "当量点の半分の点では、酸の半分が酢酸イオンになっています。[HA] = [A⁻] なので pH = pKa です。このようにして曲線から pKa を読みとります。", facts: () => [['volume', `${M.VHALF.toFixed(2)} mL`], ["pH = pKa", PKA], ["Ka", '1.8 × 10⁻⁵']] },
  equiv: { text: "当量点ではすべての酸が反応し終えています。残るのは弱塩基の酢酸イオンだけなので、pH は 7 より大きくなります。", facts: () => [['volume', `${M.VEQ.toFixed(1)} mL`], ['[CH₃COO⁻]', `${M.EQ_A.toFixed(4)} M`], ['pH', r2(M.PH_EQ)]] },
  waters: { text: "液体の水。25 °C では、いつでも約10億個に2個ほどの分子しか電離していません。", facts: () => [["[H₃O⁺] = [OH⁻]", "1.0 × 10⁻⁷ M"], ["Kw", '1.0 × 10⁻¹⁴']] },
  pair: { text: "自己イオン化：1個の水分子がもう1個にプロトン（赤）を渡し、H₃O⁺ と OH⁻ ができます。逆の反応である中和も、平衡では同じ頻度で起こります。", facts: s => [['now', M.pairState(s).ions ? "H₃O⁺ + OH⁻" : "2 H₂O"]] },
  scale: { text: "25 °C での pH と pOH：どんな溶液でも、[H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴ なので pH + pOH = 14.00 です。", facts: s => { const pH = M.scalePH(s); return [['pH', r2(pH)], ['pOH', r2(14 - pH)], ['[H₃O⁺]', `${sciU(10 ** -pH, 1)} M`], ['[OH⁻]', `${sciU(10 ** (pH - 14), 1)} M`]]; } },
  strong: { text: "強酸は完全に電離しています。容器の中には H₃O⁺ と Cl⁻ があり、HCl 分子はありません。", facts: () => [["[HCl] 規定濃度", "0.10 M"], ['[H₃O⁺]', "0.10 M"], ['pH', r2(M.STRONG_PH)]] },
  weak: { text: "弱酸はわずかしか電離しません。分子は分かれては再び結合し、平衡になっています。青い雲は、酢酸イオンが存在している間その位置を示します。", facts: s => [["現在の電離量", `${M.ionizedNow(s)} of ${M.ION.n}`], ["平均で", `${M.WEAK_PCT.toFixed(1)}%`], ['[H₃O⁺]', `${sciU(M.WEAK_X, 2)} M`], ['pH', r2(M.WEAK_PH)]] },
  acetic: { text: "酢酸 CH₃COOH は O–H の H を水酸化物イオンに渡し、その共役塩基である酢酸イオン CH₃COO⁻ になります。電荷は 2 つの O 原子で共有されます。", facts: s => [['now', M.reactState(s).hop < 0.5 ? 'CH₃COOH' : 'CH₃COO⁻']] },
  hydroxide: { text: "強塩基である水酸化物イオンはプロトンを受け取り、その共役酸である水になります。", facts: s => [['now', M.reactState(s).hop < 0.5 ? 'OH⁻' : 'H₂O']] },
  proton: { text: "プロトン H⁺ です。酸から塩基へ移ります。ブレンステッド・ローリーの反応では、ほかに相手を変えるものはありません。", facts: () => [['acid', "H⁺ を放出"], ['base', "H⁺ を受け取る"]] },
  hocl: { text: "次亜塩素酸。H が離れると、ClO⁻ の負電荷は 1 つの O 上にあります。弱酸です。", facts: () => [["Ka", '3.0 × 10⁻⁸'], ["Cl に結合した O 原子", '1']] },
  hclo2: { text: "亜塩素酸。ClO₂⁻ の電荷は共鳴により 2 つの O 原子で共有されます。ずっと強い酸です。", facts: () => [["Ka", '1.1 × 10⁻²'], ["Cl に結合した O 原子", '2']] },
  hclo3: { text: "塩素酸。ClO₃⁻ の電荷は 3 つの O 原子に広がっています。強酸です。", facts: () => [["Ka", "大きい（強い）"], ["Cl に結合した O 原子", '3']] },
  fractions: { text: "pH に対する、各形の酢酸の割合です。pH = pKa のところで等しくなります。", facts: s => { const pH = M.distPH(s), fr = M.fracHA(pH); return [['pH', r2(pH)], ['CH₃COOH', `${(100 * fr).toFixed(0)}%`], ['CH₃COO⁻', `${(100 * (1 - fr)).toFixed(0)}%`]]; } },
  tray: { text: "掃引した pH における 20 個の酢酸分子のうち、プロトンをもつものの数です。", facts: s => { const pH = M.distPH(s); return [["pH − pKa", r2(pH - M.PKA)], ['protonated', `20 個中 ${Math.round(20 * M.fracHA(pH))} 個`]]; } },
  buffer: { text: "酢酸－酢酸イオン緩衝液。酢酸イオン（青い雲）は加えられた H₃O⁺ を取り込み、酢酸は加えられた OH⁻ にプロトンを与えます。", facts: s => { const b = M.bufNow(s); return [['CH₃COOH', `${(b.HA * M.BUF.mol).toFixed(3)} mol`], ['CH₃COO⁻', `${(b.A * M.BUF.mol).toFixed(3)} mol`], ['pH', r2(b.pH)]]; } },
  added: { text: "強酸、次に強塩基を、0.010 mol ずつ加えます。それぞれ水と、緩衝液の弱い相手に変わります。", facts: s => [["取り込まれたプロトン（正味）", `${M.bufNet(s)}`]] },
  gauge: { text: "緩衝液の pH（赤）と、同じ量を加えた純水の pH（灰色）の比較です。", facts: s => { const b = M.bufNow(s); return [['buffer', r2(b.pH)], ['water', r2(b.water)]]; } },
  line: { text: "pH = pKa + log([A⁻]/[HA])：pKa を通る傾き 1 の直線です。", facts: s => { const L = M.hhLog(s); return [['[A⁻]/[HA]', r2(10 ** L)], ["対数比", r2(L)], ['pH', r2(M.PKA + L)]]; } },
  bars: { text: "酢酸（灰色）と酢酸イオン（青）の濃度。合計は常に 0.20 M です。", facts: s => { const L = M.hhLog(s), a = 0.2 * 10 ** L / (1 + 10 ** L); return [['[HA]', `${(0.2 - a).toFixed(3)} M`], ['[A⁻]', `${a.toFixed(3)} M`]]; } },
  dilute: { text: "両方の成分が 0.050 M の緩衝液。1 L あたり 0.050 mol の酢酸イオンが使い切られるまで、pH 4.74 付近を保ちます。", facts: s => { const x = M.capX(s); return [["加えた HCl", `${x.toFixed(3)} mol/L`], ['pH', r2(M.capPH(M.CAP.lo, x))]]; } },
  conc: { text: "両方の成分が 0.50 M の緩衝液：pH は同じで、容量は 10 倍です。", facts: s => { const x = M.capX(s); return [["加えた HCl", `${x.toFixed(3)} mol/L`], ['pH', r2(M.capPH(M.CAP.hi, x))]]; } },
  reserve: { text: "各緩衝液に残った酢酸イオン。酸に対する容量はこの量で、0 になると緩衝液は使い果たされます。", facts: s => { const x = M.capX(s); return [["0.050 M 緩衝液", `${Math.max(M.CAP.lo - x, 0).toFixed(3)} mol/L`], ["0.50 M 緩衝液", `${Math.max(M.CAP.hi - x, 0).toFixed(3)} mol/L`]]; } },
  neutral: { text: "中性の水中の CaF₂：少数のイオンが結晶から離れ、また戻ります。溶解と沈殿がつり合い、溶けている量はわずかです。", facts: () => [['pH', '7']] },
  acid: { text: "酸中の CaF₂：離れた F⁻ は H₃O⁺ と出会って HF になるため戻れず、結晶は溶け続けます。", facts: () => [['pH', '2'], ["F⁻ + H₃O⁺", "→ HF + H₂O"]] },
};
