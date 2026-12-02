// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n - 1)}\\times10^{${e}}`; };
const { MASS: A } = M;
const pctH = 100 - M.PCT_C;
const ion = (el, q) => `${el}<sup>${Math.abs(q) > 1 ? Math.abs(q) : ''}${q > 0 ? '+' : '−'}</sup>`;

export const PAGES = [
  {
    kicker: "第1章", title: "原子の構造と性質", sub: "物質量、電子殻、スペクトル",
    body: `
      <p class="lede">原子は小さすぎて1個ずつ数えることはできません。化学では質量を量って数え、電子のありかによって原子のふるまいを説明します。</p>
      <p>この図は原子の<b>殻モデル</b>です。原子核には陽子（赤）と中性子があります。電子は原子核への引力に束縛されて、その周りの殻にあります。図では陽子と電子を1つずつ加えながら、水素 <i>Z</i> = 1 からカルシウム <i>Z</i> = 20 まで進みます。</p>
      <p>最も外側の殻にある電子が<b>価電子</b>（赤）です。原子が失ったり、得たり、共有したりするのはこの電子なので、元素の性質を決めます。</p>
      <p>この章では、モルで原子を数え、質量スペクトルから同位体を読み取り、化合物と混合物の組成を求めます。続いて、クーロンの法則で原子を殻ごとに組み立て、光電子スペクトルで殻を確かめ、周期的傾向とイオンの電荷を説明します。</p>`,
    cam: { target: [ST.shell + 1.0, 0, 0], az: 16, el: 10, dist: 33 }, lit: 'valence', look: {}, scene: 'shell',
    fig: "電子を1つずつ加えて組み立てる原子",
  },
  {
    kicker: '1.1', title: "質量をはかって原子を数える", sub: "物質量とモル質量",
    body: `
      <p class="lede">各皿には同じ数の原子が載ります。左が炭素、右がマグネシウムです。マグネシウムの皿はいつも ${f(A.Mg / A.C)} 倍の重さになります。</p>
      <p>原子の質量は非常に小さいので、<b>原子質量単位</b>（amu）で表します：1 amu = ${sci(M.AMU_G, 5)} g。炭素原子の平均質量は ${A.C} amu、マグネシウム原子は ${A.Mg} amu です。</p>
      <p><b>モル</b>は ${sci(M.NA, 4)} 個の粒子で、これが<b>アボガドロ定数</b> <i>N</i><sub>A</sub> です。1 mol の原子の質量がグラム単位で、原子1個の質量（amu）と等しくなるように決められています。この質量が<b>モル質量</b>で、炭素は ${A.C} g/mol、マグネシウムは ${A.Mg} g/mol です。</p>
      <div class="eq">${tex(String.raw`n = \frac{m}{M} \qquad N = n\,N_\text{A}`)}</div>
      <p>ここで <i>n</i> は物質量（mol）、<i>m</i> は質量、<i>M</i> はモル質量、<i>N</i> は粒子の数です。${f(M.EX1.g)} g のマグネシウムには原子がいくつあるでしょうか。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n &= \frac{${f(M.EX1.g)}\ \text{g}}{${A.Mg}\ \text{g/mol}} = ${M.EX1.mol.toFixed(4)}\ \text{mol} \\ N &= ${M.EX1.mol.toFixed(4)} \times ${sciT(M.NA, 4)} = ${sciT(M.EX1.atoms)}\end{aligned}`)}</div>
      <p>化合物のモル質量は、構成原子のモル質量の和です：H<sub>2</sub>O は 2(${A.H}) + ${f(A.O)} = ${f(M.molar({ H: 2, O: 1 }))} g/mol です。</p>`,
    cam: { target: [ST.mole, -0.2, 0], az: 10, el: 14, dist: 25 }, lit: 'pileMg', look: {}, scene: 'mole',
    fig: "同じ数の原子、異なる質量",
  },
  {
    kicker: '1.2', title: "同位体と平均原子量", sub: "元素の質量スペクトル",
    body: `
      <p class="lede">同じ元素の原子はどれも陽子の数が同じですが、中性子の数は同じとは限りません。こうした種類を<b>同位体</b>といい、質量が異なります。</p>
      <p>元素の<b>質量スペクトル</b>には、同位体ごとに1本のピークが現れます。ピークの位置が同位体の質量、高さが<b>相対存在比</b>で、その同位体である原子の割合（%）です。マグネシウムには3つあります：</p>
      <table class="data">
        <tr><th>同位体</th>${M.MG_ISO.map(i => `<td><sup>${i.A}</sup>Mg</td>`).join('')}</tr>
        <tr><th>質量 (amu)</th>${M.MG_ISO.map(i => `<td>${i.m.toFixed(3)}</td>`).join('')}</tr>
        <tr><th>存在比 (%)</th>${M.MG_ISO.map(i => `<td>${i.pct.toFixed(2)}</td>`).join('')}</tr>
      </table>
      <p>周期表の<b>平均原子量</b>はすべての原子についての平均なので、各同位体を存在比で重みづけして数えます：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&${M.MG_ISO.map(i => `${i.m.toFixed(3)}(${(i.pct / 100).toFixed(4)})`).join(' \\ &+ ')} \\ &= ${M.MG_AVG.toFixed(2)}\ \text{amu}\end{aligned}`)}</div>
      <p>この図では原子を1個ずつ数えます。初めはピークと赤い平均値が大きくばらつきますが、数が増えると真のスペクトルと ${M.MG_AVG.toFixed(2)} amu に落ち着きます。</p>
      <p>質量が ${M.MG_AVG.toFixed(2)} amu のマグネシウム原子は1つもありません。これは平均値です。平均値は、最も存在比の大きい同位体に最も近くなります。塩素は <sup>35</sup>Cl が ${M.CL_ISO[0].pct}%、<sup>37</sup>Cl が ${M.CL_ISO[1].pct}% なので、平均の ${M.CL_AVG.toFixed(2)} amu は 37 よりずっと 35 に近くなります。</p>`,
    cam: { target: [ST.ms, 0.1, 0], az: -6, el: 4, dist: 25 }, lit: 'avg', look: {}, scene: 'ms',
    fig: "マグネシウムの質量スペクトル",
  },
  {
    kicker: '1.3', title: "定比例の法則", sub: "質量パーセントと実験式",
    body: `
      <p class="lede">純粋な化合物は、どの試料でも組成が同じです。同じ元素が、質量で同じ割合で含まれます。これが<b>定比例の法則</b>です。</p>
      <p>化合物中の元素の<b>質量パーセント</b>は、化合物 1 mol 中のその元素の質量を、モル質量で割ったものです。エテン C<sub>2</sub>H<sub>4</sub> の場合：</p>
      <div class="eq">${tex(String.raw`\%\,\text{C} = \frac{2(${A.C})}{${f(M.molar(M.ETHENE))}} \times 100 = ${M.PCT_C.toFixed(1)}\%`)}</div>
      <p><b>組成式</b>は、原子の数の最も簡単な整数比を表します。エテンとシクロプロパン C<sub>3</sub>H<sub>6</sub> はどちらも CH<sub>2</sub> 単位に分けられるので、組成式は同じ CH<sub>2</sub> で、質量パーセントも同じ、C が ${M.PCT_C.toFixed(1)}%、H が ${pctH.toFixed(1)}% です。質量のデータだけでは、組成式はわかっても分子式はわかりません。</p>
      <p>質量パーセントから化学式を求めるには：100 g をとると各パーセントがそのままグラム数になります。それをモルに換算し、最小の値で割ります。ある化合物は C が ${M.EX3.pct.C}%、H が ${M.EX3.pct.H}%、O が ${M.EX3.pct.O}% です：</p>
      <table class="data">
        <tr><th></th><th>グラム</th><th>モル</th><th>÷ 最小値</th></tr>
        ${Object.entries(M.EX3.pct).map(([el, p]) => `<tr><th>${el}</th><td>${p}</td><td>${p} / ${A[el]} = ${M.EX3.mol[el].toFixed(3)}</td><td>${(M.EX3.mol[el] / M.EX3.min).toFixed(2)}</td></tr>`).join('')}
      </table>
      <p>比は 1 : 2 : 1 なので、組成式は CH<sub>2</sub>O です。グルコース C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> はこの組成をもちます。</p>`,
    cam: { target: [ST.comp + 0.6, 0.3, 0], az: 8, el: 8, dist: 26 }, lit: 'massbar', look: {}, scene: 'comp',
    fig: "2つの化合物、1つの実験式",
  },
  {
    kicker: '1.4', title: "混合物は組成が変わる", sub: "混合物の組成",
    body: `
      <p class="lede"><b>混合物</b>とは、化学的に結合していない2種類以上の物質のことです。純粋な化合物とは違い、組成は試料ごとに変わることがあります。</p>
      <p>図の試料は、塩化ナトリウムと塩化カリウムの混合物です。それぞれの純粋な塩には、質量に対する塩素の割合（質量パーセント）が決まっています。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{NaCl:}\ \frac{${A.Cl}}{${f(M.NACL)}} &= ${M.CL_NACL.toFixed(2)}\%\ \text{Cl} \\ \text{KCl:}\ \frac{${A.Cl}}{${f(M.KCL)}} &= ${M.CL_KCL.toFixed(2)}\%\ \text{Cl}\end{aligned}`)}</div>
      <p>混合の割合が変わると、塩素の質量パーセントはこの2つの値を結ぶ直線上を動きます。<i>x</i> を NaCl の質量分率とすると、</p>
      <div class="eq">${tex(String.raw`\%\,\text{Cl} = ${M.CL_NACL.toFixed(2)}\,x + ${M.CL_KCL.toFixed(2)}\,(1 - x)`)}</div>
      <p>元素分析では、これを逆にたどります。ある試料の塩素が質量で ${f(M.EX4.pctCl, 1)}% だったとします。すると</p>
      <div class="eq">${tex(String.raw`x = \frac{${f(M.EX4.pctCl, 1)} - ${M.CL_KCL.toFixed(2)}}{${M.CL_NACL.toFixed(2)} - ${M.CL_KCL.toFixed(2)}} = ${M.EX4.x.toFixed(3)}`)}</div>
      <p>したがって、この試料は質量で ${f(100 * M.EX4.x, 1)}% が NaCl です。同じ考え方で試料の純度もわかります。測定する元素をまったく含まない不純物があると、質量パーセントは純粋な化合物の値より低くなります。</p>`,
    cam: { target: [ST.mix - 0.3, 0.2, 0], az: 0, el: 4, dist: 37 }, lit: 'clLine', look: {}, scene: 'mix',
    fig: "組成が変動する混合物",
  },
  {
    kicker: '1.5', title: "殻の中の電子", sub: "クーロンの法則と電子配置",
    body: `
      <p class="lede">原子は、小さくて密度の高い正の電荷をもつ原子核と、そのまわりの負の電荷をもつ電子からできています。原子番号 <i>Z</i> は陽子の数で、中性の原子では電子の数にも等しくなります。</p>
      <p>電子を原子にとどめているのは、原子核との間にはたらく静電気的な引力です。<b>クーロンの法則</b>によると、2つの電荷の間にはたらく力は、電荷が大きいほど強くなり、距離の2乗に反比例して弱くなります。</p>
      <div class="eq">${tex(String.raw`F \propto \frac{q_1 q_2}{r^2}`)}</div>
      <p>そのため、原子核の陽子が多いほど、また電子が原子核に近いほど、電子は強く引きつけられ、取り去るのに多くのエネルギーが必要になります。</p>
      <p>電子は、距離が大きくなる順に<b>電子殻</b>（<i>n</i> = 1, 2, 3, …）に入り、各電子殻には<b>副殻</b>があります。s 副殻には2個、p 副殻には6個の電子が入ります。電子はエネルギーの低い副殻から順に入ります（<b>構成原理</b>）。順序は 1s, 2s, 2p, 3s, 3p, 4s です。右の軌道図では、各軌道を箱で表し、1つの箱にはスピンが逆向きの電子が最大2個入ります。こうして決まるのが<b>電子配置</b>です。</p>
      <table class="data">
        ${[7, 11, 17, 20].map(z => `<tr><th>${M.SYM[z]} (<i>Z</i> = ${z})</th><td>${M.configText(z)}</td></tr>`).join('')}
      </table>
      <p>内側の満たされた電子殻にある電子が<b>内殻電子</b>です。内殻電子は原子核と価電子の間にあり、価電子を<b>遮蔽</b>します。ナトリウムの1個の 3s 電子は、11個の陽子の引力を10個の内殻電子に部分的に打ち消されるため、ゆるく束縛されています。</p>
      <p>イオンの電子配置は、電子の数から決まります。Na<sup>+</sup> は電子が10個で 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup>、Cl<sup>−</sup> は18個でアルゴンと同じ電子配置です。</p>`,
    cam: { target: [ST.shell + 1.1, 0, 0], az: 6, el: 6, dist: 33 }, lit: 'valence', look: {}, scene: 'shell',
    fig: "電子殻と副殻への電子の充填",
  },
  {
    kicker: '1.6', title: "電子殻を測定する", sub: "光電子分光法",
    body: `
      <p class="lede">光電子分光法（PES）は、電子殻モデルを直接確かめる方法です。高エネルギーの光子を当てて原子から電子をはじき出し、各電子が脱出するのに必要だったエネルギーを測定します。</p>
      <p>このエネルギーが電子の<b>束縛エネルギー</b>です。光子のエネルギーは既知なので、飛び出した電子の運動エネルギーから求められます。束縛エネルギー = 光子のエネルギー − 運動エネルギー。</p>
      <p>同じ副殻の電子は束縛エネルギーが同じなので、副殻ごとに1つのピークができます。ピークの<b>位置</b>は束縛エネルギー、つまりその副殻がどれだけ強く束縛されているかを表します。<b>高さ</b>は、その副殻にある電子の数に比例します。ケイ素の場合：</p>
      <table class="data">
        <tr><th>副殻</th>${M.PES.Si.map(([l]) => `<td>${l}</td>`).join('')}</tr>
        <tr><th>束縛エネルギー (MJ/mol)</th>${M.PES.Si.map(([, e]) => `<td>${e}</td>`).join('')}</tr>
        <tr><th>相対的な高さ</th>${M.PES.Si.map(([, , k]) => `<td>${k}</td>`).join('')}</tr>
      </table>
      <p>束縛エネルギーは左に向かって大きくなるようにとっています。図では 178 と 0.79 を1本の軸に収めるため、対数目盛にしています。5つのピークは5つの副殻、1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>2</sup> に対応します。高さの合計は ${M.SI_ELECTRONS} で、ケイ素の原子番号に等しくなります。</p>
      <p>このスペクトルはクーロンの法則に従います。1s 電子は原子核にもっとも近く、遮蔽されていないため、ピークは大きく左に位置します。同じ副殻でも、陽子が多い元素ほど束縛エネルギーは高くなります。1s は、ナトリウムでは ${M.PES.Na[0][1]} MJ/mol、マグネシウムでは ${M.PES.Mg[0][1]} MJ/mol です。</p>`,
    cam: { target: [ST.pes - 1.3, 0.1, 0], az: -4, el: 5, dist: 33 }, lit: 'spectrum', look: {}, scene: 'pes',
    fig: "ケイ素の光電子スペクトル",
  },
  {
    kicker: '1.7', title: "周期表の傾向", sub: "大きさ、イオン化エネルギー、電気陰性度",
    body: `
      <p class="lede">周期を右へ進むと、原子は小さくなり、電子をより強く保持します。族を下へ進むと、原子は大きくなり、電子をより弱く保持します。クーロンの法則と電子殻モデルで、どちらも説明できます。</p>
      <p><b>周期を右へ進むと</b>、元素ごとに陽子が1つ増えますが、新しい電子は同じ電子殻に入ります。内殻は変わらないので遮蔽はほとんど変わらず、価電子はより強く引きつけられます。<b>族を下へ進むと</b>、元素ごとに電子殻が1つ増えます。価電子はより遠くにあり、より多くの内殻電子に遮蔽されます。</p>
      <table class="data">
        <tr><th>第3周期</th>${M.ROWS[1].map(s => `<td>${s}</td>`).join('')}</tr>
        <tr><th>半径 (pm)</th>${M.ROWS[1].map(s => `<td>${M.RADIUS[s]}</td>`).join('')}</tr>
        <tr><th><i>IE</i><sub>1</sub> (kJ/mol)</th>${M.ROWS[1].map(s => `<td>${M.IE1[M.zOf(s)]}</td>`).join('')}</tr>
      </table>
      <p><b>原子半径</b>は周期を右へ進むと小さくなり、族を下へ進むと大きくなります。<b>第一イオン化エネルギー</b>（気体原子から電子1個を取り去るのに必要なエネルギー）はその逆で、アルカリ金属で最も小さく、希ガスで最も大きくなります。第2周期のホウ素と酸素（第3周期ではアルミニウムと硫黄）に見られる2つの小さな落ち込みは、副殻の構造によるものです。全体の傾向はクーロン力で説明できます。</p>
      <p><b>電気陰性度</b>（原子が共有している結合の電子を引きつける力）はイオン化エネルギーと同じ傾向を示します。周期を右へ進むと大きくなり、族を下へ進むと小さくなるので、フッ素が最も電気陰性度の大きい元素です。<b>電子親和力</b>（原子が電子を得るときのエネルギー変化）も、周期を右へ進むにつれて有利（発熱的）になる傾向があります。</p>
      <p>イオンは、もとの原子とは大きさが異なります。陽イオンは外側の電子を失うので原子より小さく、陰イオンは余分な電子がほかの電子と反発するので原子より大きくなります。</p>
    `,
    cam: { target: [ST.trend, -0.5, 0], az: 0, el: 3, dist: 38 }, lit: 'radii', look: {}, scene: 'trend',
    fig: "原子半径と第一イオン化エネルギー",
  },
  {
    kicker: '1.8', title: "価電子がイオンをつくる", sub: "イオン化合物の電荷と化学式",
    body: `
      <p class="lede">ナトリウムの価電子は1個、塩素の価電子は7個です。両者が反応すると、ナトリウムは電子を失い、塩素は電子を得て、2つのイオンが引き合います。</p>
      <p>典型元素では、価電子の数は族から決まり、イオンの典型的な電荷もそこから決まります。金属は価電子を失い、非金属は価電子殻が満たされるだけの電子を得ます。どちらの場合も、イオンは貴ガスと同じ電子配置になります。</p>
      <table class="data">
        <tr><th>族</th><td>1</td><td>2</td><td>13</td><td>15</td><td>16</td><td>17</td></tr>
        <tr><th>価電子の数</th><td>1</td><td>2</td><td>3</td><td>5</td><td>6</td><td>7</td></tr>
        <tr><th>イオン</th><td>${ion("Na", 1)}</td><td>${ion("Mg", 2)}</td><td>${ion("Al", 3)}</td><td>${ion('N', -3)}</td><td>${ion('O', -2)}</td><td>${ion("Cl", -1)}</td></tr>
      </table>
      <p>ナトリウムが +1 で止まるのは、次の電子が内殻電子だからです。第一イオン化エネルギーは ${M.IE_NA[0]} kJ/mol ですが、第二イオン化エネルギーは ${M.IE_NA[1]} kJ/mol です。この電子は第2殻にあり、原子核に近く、失われた 3s 電子による遮蔽もありません。</p>
      <p>イオン間の引力もクーロン力です。イオン結合の化合物は全体として電荷をもたないので、化学式は電荷がつり合うように決まります。NaCl、MgCl<sub>2</sub>、Na<sub>2</sub>O、Al<sub>2</sub>O<sub>3</sub> がその例です。同じ族の元素は同じ電荷のイオンをつくるため、同じ形の化合物になります。Na<sub>2</sub>O と K<sub>2</sub>O、MgCl<sub>2</sub> と CaCl<sub>2</sub> がその例です。</p>
      <p>固体では、反対の電荷をもつイオンが互いを取り囲んで<b>結晶格子</b>をつくります。塩化ナトリウムでは、各 Na<sup>+</sup> のまわりに6個の Cl<sup>−</sup>、各 Cl<sup>−</sup> のまわりに6個の Na<sup>+</sup> があります。</p>`,
    cam: { target: [ST.ionic - 0.6, 0, 0], az: 4, el: 8, dist: 31 }, lit: 'transfer', look: {}, scene: 'ionic',
    fig: "電子が移動し、2つのイオンが引き合う",
  },
];

const F = (x, n = 2) => f(x, n);
const shellFacts = (s, pick) => { const z = M.shellZ(s.c), sh = M.shells(z), nv = sh.findLastIndex(k => k > 0); return pick(z, sh, nv); };
export const PLATES = {
  scales: { text: "2つのはかり。各皿は、のせた粒の山の質量に比例して沈むので、マグネシウムの皿はいつも約2倍深く沈みます。", facts: s => { const n = M.moleN(s.c); return [["それぞれの山", `${F(n, 3)} mol`], ['carbon', `${F(n * A.C)} g`], ['magnesium', `${F(n * A.Mg)} g`]]; } },
  pileC: { text: `炭素原子、平均質量は1個あたり ${A.C} amu。1 mol の質量は ${A.C} g です。球1個は ${M.MOLE.per} mol を表します。`, facts: s => { const n = M.moleN(s.c); return [['moles', F(n, 3)], ['atoms', n ? sci(n * M.NA) : '0'], ['mass', `${F(n * A.C)} g`]]; } },
  pileMg: { text: `マグネシウム原子、平均質量は1個あたり ${A.Mg} amu なので、1 mol あたり ${A.Mg} g です。原子の数は炭素の山と同じで、質量は ${f(A.Mg / A.C)} 倍です。`, facts: s => { const n = M.moleN(s.c); return [['moles', F(n, 3)], ['mass', `${F(n * A.Mg)} g`], ["質量比 Mg : C", f(A.Mg / A.C)]]; } },
  peaks: { text: "マグネシウムの同位体ごとに1本のピークがあります。数える原子が増えるにつれて、高さは同位体の存在比に近づいていきます。", facts: s => { const n = M.msCounts(s.c), t = n[0] + n[1] + n[2]; return M.MG_ISO.map((i, k) => [`${i.A}Mg (${i.m.toFixed(3)} amu)`, t ? `${t} 個中 ${n[k]} 個を計数` : '—']); } },
  avg: { text: `赤い線は、ここまでに数えた原子の平均質量です。細い青い線は原子量 ${M.MG_AVG.toFixed(2)} amu です。平均は存在比で重みをつけているので、²⁴Mg の近くになります。`, facts: s => { const n = M.msCounts(s.c), t = n[0] + n[1] + n[2]; return [["数えたイオン", `${t}`], ["移動平均", t ? `${M.msAvg(n).toFixed(3)} amu` : '—'], ["平均原子量", `${M.MG_AVG.toFixed(3)} amu`]]; } },
  ethene: { text: "エテン C₂H₄：2個の炭素が二重結合でつながり、各炭素に水素が2個ずつ付いています。2つの CH₂ 単位に分かれます。", facts: () => [["モル質量", `${f(M.molar(M.ETHENE))} g/mol`], ["実験式", 'CH₂'], ["C の質量%", M.PCT_C.toFixed(1)]] },
  cyclo: { text: "シクロプロパン C₃H₆：3個の炭素が環をつくり、各炭素に水素が2個ずつ付いています。CH₂ 単位が3つあり、エテンと組成が同じで別の分子です。", facts: () => [["モル質量", `${f(M.molar(M.CYCLO))} g/mol`], ["実験式", 'CH₂'], ["C の質量%", M.PCT_C.toFixed(1)]] },
  massbar: { text: "CH₂ をもつ化合物の質量を元素別に分けたものです。エテンのどの試料も、シクロプロパンのどの試料も、この割合になります。これが定比例の法則です。", facts: () => [['C', `${M.PCT_C.toFixed(1)} %`], ['H', `${pctH.toFixed(1)} %`], ['CH₂', `${f(M.molar({ C: 1, H: 2 }))} g/mol`]] },
  sample: { text: "NaCl（赤い Na⁺）と KCl（青い K⁺）の化学式単位の混合物で、それぞれに Cl⁻ が付いています。数は変動します。混合物の組成は一定ではありません。", facts: s => { const k = M.mixK(s.c); return [["NaCl 単位", `${k}`], ["KCl 単位", `${M.MIX.units - k}`], ["NaCl の質量", `${F(100 * M.massFracNaCl(k), 1)} %`]]; } },
  clLine: { text: `質量での Cl のパーセントと NaCl のパーセントの関係です。純粋な KCl（${M.CL_KCL.toFixed(2)} %）から純粋な NaCl（${M.CL_NACL.toFixed(2)} %）まで、直線になります。赤い点が試料です。`, facts: s => { const x = M.massFracNaCl(M.mixK(s.c)); return [["NaCl の質量", `${F(100 * x, 1)} %`], ["Cl の質量", `${F(M.pctCl(x))} %`]]; } },
  nucleus: { text: "陽子（赤）と中性子が、直径約 10⁻¹⁵ m の原子核に詰まっています。原子よりはるかに小さい大きさです。電子を引きつけているのは陽子の電荷です。", facts: s => { const z = M.shellZ(s.c); return [['element', M.SYM[z]], ['protons', `${z}`], ["中性子（最も多い同位体）", `${M.NEUTRONS[z]}`]]; } },
  core: { text: "内殻電子は内側の電子殻を満たしています。原子核と価電子の間に位置し、原子核の電荷の一部を遮蔽します。", facts: s => shellFacts(s, (z, sh, nv) => [["内殻電子", `${sh.slice(0, nv).reduce((a, b) => a + b, 0)}`], ["満たされた電子殻", `${nv}`]]) },
  valence: { text: "価電子は、電子が入っている最も外側の電子殻にあります。原子核から最も遠く、内殻に遮蔽されているため、最も取り除きやすく、結合に関与します。", facts: s => shellFacts(s, (z, sh, nv) => [['element', `${M.SYM[z]}（Z = ${z}）`], ["最外殻", `n = ${nv + 1}`], ["価電子", `${sh[nv]}`]]) },
  orbitals: { text: "各ボックスは軌道を表し、スピンが逆向きの電子を2個まで収容します。副殻はエネルギーの低い順に満たされます。p 副殻では、電子はまず1つのボックスに1個ずつ入り、その後で対になります。", facts: s => { const z = M.shellZ(s.c); return [['electrons', `${z}`], ['configuration', M.configText(z).replace(/<sup>(\d+)<\/sup>/g, (_, d) => d.replace(/\d/g, x => '⁰¹²³⁴⁵⁶⁷⁸⁹'[x]))]]; } },
  siatom: { text: "ケイ素原子：3つの電子殻に14個の電子があり、電子配置は 1s² 2s² 2p⁶ 3s² 3p² です。光子が当たるたびに、電子が1個たたき出されます。", facts: () => [['configuration', "1s² 2s² 2p⁶ 3s² 3p²"], ["価電子", '4']] },
  photo: { text: "エネルギーがわかっている光子（赤）が入射し、電子（青）が飛び出します。各電子は、光子のエネルギーから結合エネルギーを引いた分のエネルギーをもって飛び出すので、遅い電子ほど強く束縛されていたことになります。", facts: s => { const n = M.pesCounts(s.c); return [["検出された電子", `${n.reduce((a, b) => a + b, 0)} of ${M.PES_SEQ.length}`]]; } },
  spectrum: { text: "光電子スペクトル：副殻ごとに1本のピークが現れます。左から右へ 1s、2s、2p、3s、3p です。2p のピークは他の3倍です。電子が6個で、他は2個だからです。", facts: s => { const n = M.pesCounts(s.c); return M.PES.Si.map(([l, e], i) => [`${l}、${e} MJ/mol`, F(n[i] / M.PES_RUN.atoms, 1)]); } },
  radii: { text: "共有結合半径で縮尺をそろえた原子：上に第2周期と第3周期、下にカリウムとカルシウム。各周期では右へ行くほど小さくなり、各族では下へ行くほど大きくなります。", facts: s => { const e = M.WALK[M.trendI(s.c)]; return [['element', e], ['radius', `${M.RADIUS[e]} pm`], ["価電子", `${M.valence(e)}`], ["最外殻", `n = ${M.ROW_OF(e)}`]]; } },
  ieplot: { text: "原子番号に対する第一イオン化エネルギー。貴ガスで山、アルカリ金属で谷となり、各周期で右上がりののこぎり歯の形になります。", facts: s => { const e = M.WALK[M.trendI(s.c)]; return [['element', e], ['IE₁', `${M.IE1[M.zOf(e)]} kJ/mol`]]; } },
  na: { text: `ナトリウム、2, 8, 1。1個だけの 3s 電子を失い（${M.IE_NA[0]} kJ/mol）、Na⁺ になります。ネオンと同じ電子配置で電子殻が1つ少ないため、小さくなります。`, facts: () => [["原子半径", `${M.RADIUS.Na} pm`], ["Na⁺ の半径", `${M.ION_R.Na} pm`]] },
  cl: { text: "塩素、2, 8, 7。電子を1個得て第3殻を満たし、アルゴンと同じ電子配置の Cl⁻ になります。電子が増えるので、大きくなります。", facts: () => [["原子半径", `${M.RADIUS.Cl} pm`], ["Cl⁻ の半径", `${M.ION_R.Cl} pm`]] },
  transfer: { text: "移動する電子は、ナトリウムの 3s 電子で、ゆるく束縛されたものです。この電子は塩素の第3殻に入り、8個で殻が満たされます。", facts: s => { const t = M.ionicT(s.c); return [['stage', t < 2 ? "ナトリウムにかかる" : t < 4 ? 'crossing' : t < 5 ? "塩素にかかる" : "引き合うイオン"]]; } },
  lattice: { text: "塩化ナトリウムの固体：Na⁺（赤）と Cl⁻ が3方向に交互に並び、各イオンは反対の電荷をもつ6個のイオンに囲まれています。組成式 NaCl は比 1 : 1 を表します。", facts: () => [['ratio', "Na⁺ : Cl⁻ = 1 : 1"], ["各イオンの隣接イオン", '6']] },
};
export const PRACTICE = {};   // the paid questions are in problems/atoms.mjs
