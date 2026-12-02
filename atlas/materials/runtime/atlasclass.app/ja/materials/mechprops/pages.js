// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sciT = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const E1 = M.EX1, E2 = M.EX2, S = M.ST, D = M.DES, H = M.HB;

export const PAGES = [
  {
    kicker: "第3章", title: "機械的性質", sub: "応力、ひずみ、引張試験",
    body: `
      <p class="lede">材料はどれだけ硬いか、どれだけの荷重で永久に曲がるか、どれだけで壊れるか、その途中でどれだけ伸びるか。1つの試験が、この4つすべてに答えます。</p>
      <p><b>引張試験</b>では、丸棒の両端をつかみ、一定の速さで引っ張りながら、試験機が力と伸びを記録します。図はその1回を再現します。棒は一様に伸び、やがて1か所で細くなり（<b>くびれ</b>）、そこで破断します。その横で、記録が<b>応力－ひずみ曲線</b>（赤）として描かれます。</p>
      <p>この章では応力とひずみを定義し、そのうえで曲線を読みます。弾性の直線とその弾性率、ポアソン比という横方向の縮み、降伏強さと引張強さ、延性、レジリエンスと靭性、真応力、硬さ、そして最後に、設計者がばらつきのある試験結果から安全な作用応力を決める方法です。</p>`,
    cam: { target: [SC.tensile + 1, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'sscurve', look: {}, scene: 'tensile',
    fig: "引張試験",
  },
  {
    kicker: '3.1', title: "応力とひずみ", sub: "面積あたりの荷重、長さあたりの伸び",
    body: `
      <p class="lede">同じ荷重でも、太い棒は細い棒より多くを支え、長い棒は短い棒より多く伸びます。大きさで割ると、材料そのものの性質が得られます。</p>
      <p><b>公称応力</b>は、力を元の断面積で割ったもの、<b>公称ひずみ</b>は、長さの変化を元の長さで割ったものです。</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{F}{A_0},\qquad \varepsilon = \frac{l_i - l_0}{l_0} = \frac{\Delta l}{l_0}`)}</div>
      <p>応力の単位はパスカルで、1 MPa = 10<sup>6</sup> N/m<sup>2</sup> = 1 N/mm<sup>2</sup> です。ひずみに単位はなく、パーセントで表すことも多いです。</p>
      <p>図は立方体に荷重をかける3つの方法を示します。<b>引張</b>は引き伸ばし、<b>圧縮</b>は力の向きを逆にしたもので、応力は負になります。<b>せん断</b>（赤）では、力が面に平行にはたらきます。<b>せん断応力</b>は、力がはたらく面で τ = <i>F</i>/<i>A</i><sub>0</sub>、<b>せん断ひずみ</b>は γ = tan θ で、立方体が傾いた角の正接です。軸をねじること（<b>ねじり</b>）もせん断です。</p>`,
    cam: { target: [SC.loads, 0.4, 0], az: 8, el: 12, dist: 30 }, lit: 'shear', look: {}, scene: 'loads',
    fig: "引張、圧縮、せん断",
  },
  {
    kicker: '3.2', title: "弾性変形", sub: "フックの法則と弾性率",
    body: `
      <p class="lede">小さなひずみでは、ほとんどの金属が<b>フックの法則</b>に従い、応力はひずみに比例して、荷重を除くと棒は完全に元に戻ります。</p>
      <div class="eq">${tex(String.raw`\sigma = E\varepsilon`)}</div>
      <p><i>E</i> は<b>弾性率</b>（ヤング率）で、弾性の直線の傾き、つまり材料の硬さ（剛性）です。これは結合に由来します。<i>r</i><sub>0</sub> での力と原子間距離の曲線が急なほど（第1章）、<i>E</i> は大きくなります。</p>
      <table class="data"><tr><th>金属</th><th><i>E</i> (GPa)</th><th><i>G</i> (GPa)</th><th>ν</th></tr>
        ${M.MODULI.map(([n, e, g, nu]) => `<tr><td>${n}</td><td>${e}</td><td>${g}</td><td>${nu.toFixed(2)}</td></tr>`).join('')}</table>
      <p>図では、鋼、銅、アルミニウムの棒に同じ ${M.ELAST.sigma} MPa をかけます。弾性率が鋼の3分の1のアルミニウムは、3倍伸びます。</p>
      <p><b>例。</b>長さ ${E1.L0} mm の銅の棒を、弾性範囲内の ${E1.sigma} MPa まで引っ張ります。その伸びは次のとおりです。</p>
      <div class="eq">${tex(String.raw`\Delta l = \frac{\sigma l_0}{E} = \frac{(${E1.sigma}\ \text{MPa})(${E1.L0}\ \text{mm})}{${E1.E}\times10^{3}\ \text{MPa}} = ${f(M.EX1_DL)}\ \text{mm}`)}</div>`,
    cam: { target: [SC.elastic + 1.5, 0, 0], az: 0, el: 4, dist: 38 }, lit: 'e_aluminum', look: {}, scene: 'elastic',
    fig: "1つの応力のもとでの3つの弾性率",
  },
  {
    kicker: '3.3', title: "ポアソン比", sub: "引っ張ると、細くなる",
    body: `
      <p class="lede">棒を引き伸ばすと、細くなります。横方向のひずみと縦方向のひずみの比を<b>ポアソン比</b>といいます。</p>
      <div class="eq">${tex(String.raw`\nu = -\frac{\varepsilon_x}{\varepsilon_z}`)}</div>
      <p>マイナス符号によって ν は正になります。引張では ε<sub><i>x</i></sub> が負だからです。ほとんどの金属で ν はおよそ 0.25 から 0.35 の間です。等方性の材料では、せん断弾性率は <i>E</i> と ν から求まります。</p>
      <div class="eq">${tex(String.raw`G = \frac{E}{2(1+\nu)}`)}</div>
      <p><b>例。</b>直径 ${E2.d0} mm の黄銅の円柱を軸方向に引っ張り、直径が ${f(-E2.dd * 1000, 1)} µm 縮んだとします。黄銅は ν = ${E2.nu}、<i>E</i> = ${E2.E} GPa です。力はいくらでしょうか。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\varepsilon_x &= \frac{${sciT(E2.dd, 2)}}{${E2.d0}} = ${sciT(E2.ex, 2)}\\ \varepsilon_z &= -\frac{\varepsilon_x}{\nu} = ${sciT(E2.ez, 3)}\\ \sigma &= E\varepsilon_z = (${E2.E}\times10^{3})(${sciT(E2.ez, 3)}) = ${f(E2.sigma, 1)}\ \text{MPa}\\ F &= \sigma\,\frac{\pi d_0^2}{4} = ${f(E2.F, 0)}\ \text{N}\end{aligned}`)}</div>
      <p>図ではひずみを実際の 200 倍で描いています。実寸では、変化は目に見えません。</p>`,
    cam: { target: [SC.poisson, 0, 0], az: 16, el: 12, dist: 24 }, lit: 'lateral', look: {}, scene: 'poisson',
    fig: "伸びと細り",
  },
  {
    kicker: '3.4', title: "塑性変形", sub: "降伏強さと引張強さ",
    body: `
      <p class="lede">ある点を過ぎると、棒はもう元に戻りません。この永久的な<b>塑性</b>変形は、原子が新しい隣へすべることで、転位が担います（第2章）。</p>
      <p>ほとんどの金属では、弾性から塑性への変化は緩やかなので、<b>降伏強さ</b> σ<sub><i>y</i></sub> は取り決めで定義されます。ε = 0.002 から傾き <i>E</i> の直線を引き（<b>0.2% オフセット</b>、右の挿入図の青。挿入図は最初の 1% のひずみを拡大したものです）、それが曲線と交わる点を読みます。この仮想の鋼では σ<sub><i>y</i></sub> = ${f(M.SY, 0)} MPa です。</p>
      <p>塑性ひずみが大きくなるにつれて、金属は強くなり（<b>ひずみ硬化</b>、第4章）、応力は上がり続けて最大値、つまり<b>引張強さ</b>に達します。ここでは ε = ${f(M.EU)} で TS = ${f(M.SU, 0)} MPa です。そこで棒はくびれ始めます。以後の伸びはすべてくびれに集中し、支えられる荷重は下がり、ε = ${f(S.ef)} で破断します。</p>
      <p>設計では降伏強さを使います。降伏した部品は、すでに本来の役目を果たせなくなっているからです。引張強さは、構造物がばらばらになり始める前に耐えられる最大の値です。</p>`,
    cam: { target: [SC.curve + 2.5, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'yield', look: {}, scene: 'curve',
    fig: "応力－ひずみ曲線を読む",
  },
  {
    kicker: '3.5', title: "延性、レジリエンス、靭性", sub: "どこまで伸びるか、どれだけのエネルギーか",
    body: `
      <p class="lede"><b>延性</b>とは、材料が破断するまでに耐えられる塑性変形の大きさです。2通りの方法で表します。</p>
      <div class="eq">${tex(String.raw`\%\text{EL} = \frac{l_f - l_0}{l_0}\times100,\qquad \%\text{RA} = \frac{A_0 - A_f}{A_0}\times100`)}</div>
      <p>この鋼では %EL = ${f(M.PCT_EL, 0)}%（破断時の塑性ひずみ）です。直径 ${M.RA.d0} mm の試験片が、直径 ${f(M.RA.df, 1)} mm のくびれで破断すると、%RA = ${f(M.PCT_RA, 0)}% です。伸びが約 5% 未満の材料を<b>脆い</b>といいます。</p>
      <p><b>レジリエンス</b>（挿入図の赤）は、材料が弾性的に吸収し、荷重を除くと返すエネルギーで、弾性部分の下の面積です。</p>
      <div class="eq">${tex(String.raw`U_r = \frac{\sigma_y^2}{2E} = \frac{(${f(M.SY, 0)})^2}{2(${S.E / 1000}\times10^{3})} = ${f(M.RESIL, 3)}\ \text{MJ/m}^3`)}</div>
      <p><b>靭性</b>（青）は、破断までに必要なエネルギーで、曲線の下の全面積です。この鋼では ${f(M.TOUGH, 0)} MJ/m<sup>3</sup> です。隣の仮想のセラミックスは、ほぼ同じ強さですが、直線の下の面積がほとんどないまま破断します。${f(M.BRITTLE_TOUGH, 2)} MJ/m<sup>3</sup> です。強靭な材料には、強度と延性の両方が必要です。</p>`,
    cam: { target: [SC.areas + 2.5, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'tough', look: {}, scene: 'areas',
    fig: "面積としてのレジリエンスと靭性",
  },
  {
    kicker: '3.6', title: "真応力と真ひずみ", sub: "実際にある面積にかかる荷重",
    body: `
      <p class="lede">公称応力は元の断面積で割ります。くびれたあとは実際の断面積がずっと小さいので、下がっていく曲線は金属が弱くなっていることを意味しません。くびれが、だんだん少なくなる金属で荷重を支えているのです。</p>
      <p><b>真応力</b>は瞬間の断面積 <i>A<sub>i</sub></i> を使い、<b>真ひずみ</b>は小さな伸びを、そのときの長さで割って足し合わせたものです。くびれる前は、体積が保存されるので、</p>
      <div class="eq">${tex(String.raw`\sigma_T = \frac{F}{A_i} = \sigma(1+\varepsilon),\qquad \varepsilon_T = \ln\frac{l_i}{l_0} = \ln(1+\varepsilon)`)}</div>
      <p>真の曲線（赤）は、破断まで上がり続けます。くびれまでの塑性域は、しばしば<b>ホロモン式</b>で近似されます。</p>
      <div class="eq">${tex(String.raw`\sigma_T = K\varepsilon_T^{\,n}`)}</div>
      <p>ここで <i>n</i> は<b>ひずみ硬化指数</b>です。この鋼では <i>K</i> = ${S.K} MPa、<i>n</i> = ${S.n} です。くびれは ε<sub><i>T</i></sub> = <i>n</i> のところで始まります。引張強さでの真応力は ${f(M.SUT, 0)} MPa で、公称応力は ${f(M.SU, 0)} MPa です。</p>`,
    cam: { target: [SC.true, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'truecurve', look: {}, scene: 'true',
    fig: "真応力と公称応力",
  },
  {
    kicker: '3.7', title: "硬さ", sub: "小さなくぼみへの抵抗",
    body: `
      <p class="lede"><b>硬さ</b>は、局所的な塑性変形への抵抗を測るものです。硬い圧子を決まった荷重で表面に押し込み、くぼみの大きさや深さを測ります。くぼみが小さいほど、材料は硬いのです。この試験は速く、安く、ほとんど非破壊です。</p>
      <p><b>ブリネル</b>試験では、直径 ${H.D} mm の球を、鋼では通常 ${H.P} kg の荷重で押し込み、くぼみの直径 <i>d</i> を測ります。</p>
      <div class="eq">${tex(String.raw`\text{HB} = \frac{2P}{\pi D\left(D - \sqrt{D^2 - d^2}\right)}`)}</div>
      <p><i>P</i> はキログラム、<i>D</i> と <i>d</i> はミリメートルで表します。直径 ${f(H.d, 1)} mm のくぼみなら HB = ${f(M.HB_VAL, 0)} です。</p>
      <p><b>ロックウェル</b>試験は、小さな荷重と大きな荷重による深さを、いくつかのスケール（HRB、HRC）で読みます。<b>ビッカース</b>と<b>ヌープ</b>の微小硬さ試験は、ダイヤモンドの角錐と小さな荷重を使い、薄い層や単一の結晶粒に用います。</p>
      <p>硬さは強度と並んで変わります。ほとんどの鋼では TS (MPa) ≈ ${M.TS_HB} × HB なので、この鋼の引張強さは ${f(M.TS_HB * M.HB_VAL, 0)} MPa 付近になります。</p>`,
    cam: { target: [SC.hardness, 1, 0], az: 18, el: 22, dist: 34 }, lit: 'dent', look: {}, scene: 'hardness',
    fig: "ブリネル硬さ試験",
  },
  {
    kicker: '3.8', title: "ばらつきと設計", sub: "ばらついた試験結果から安全な作用応力へ",
    body: `
      <p class="lede">1つの鋼の引張試験を20回行っても、1つの数値は得られません。試験片はわずかに異なり、試験の条件も異なるからです。図は20個の仮想の結果を示します。平均は ${f(M.TEST_MEAN, 0)} MPa、標準偏差は ${f(M.TEST_SD, 0)} MPa です。</p>
      <p>設計では、このばらつき、想定より大きな荷重、破壊の結果を考慮しなければなりません。そのために<b>安全率</b> <i>N</i> を使い、降伏強さを割って<b>作用応力</b>を求めます。</p>
      <div class="eq">${tex(String.raw`\sigma_w = \frac{\sigma_y}{N}`)}</div>
      <p><i>N</i> はふつう 1.2 から 4 の間です。荷重と材料がよくわかっていて重さが重要なときは小さく、破壊が高くつく、または危険なときは大きくします。</p>
      <p><b>例。</b>σ<sub><i>y</i></sub> = ${D.sy} MPa の鋼の棒が、<i>N</i> = ${D.N} で ${(D.F / 1000).toFixed(0)} kN の引張荷重を支えなければなりません。その最小直径は次のとおりです。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\sigma_w &= \frac{${D.sy}}{${D.N}} = ${D.sw}\ \text{MPa}\\ d &= 2\sqrt{\frac{F}{\pi\sigma_w}} = 2\sqrt{\frac{${D.F}\ \text{N}}{\pi(${D.sw}\ \text{N/mm}^2)}} = ${f(D.d, 1)}\ \text{mm}\end{aligned}`)}</div>`,
    cam: { target: [SC.design, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'working', look: {}, scene: 'design',
    fig: "試験のばらつきと作用応力",
  },
];

const r0 = x => x.toFixed(0);
export const PLATES = {
  specimen: { text: "丸い引張試験片：2つの太い端をつかみ具で保持し、その間に細い平行部がある。伸びても体積は変わらないので、細くなります。", facts: s => { const e = M.tensE(M.U(s, 'tensile')); return [['strain', f(e, 3)], ['necking', e > M.EU ? 'yes' : "まだ"]]; } },
  pull: { text: "力。2つのつかみ具を一定の速さで引き離します。", facts: s => { const u = M.U(s, 'tensile'), e = M.tensE(u); return [['σ', M.broken(u) ? 'broken' : `${r0(M.sigmaEng(e))} MPa`]]; } },
  sscurve: { text: "試験の記録：棒が伸びるにつれて描かれる、公称応力と公称ひずみの関係。", facts: () => [['σ_y', `${r0(M.SY)} MPa`], ['TS', `${r0(M.SU)} MPa`], ["破断ひずみ", f(S.ef)]] },
  tension: { text: "引張：軸に沿って引く力。立方体は伸び、体積が変わらないので細くなります。", facts: () => [['σ', "F/A₀ > 0"]] },
  compression: { text: "圧縮：軸に沿って押す力。応力もひずみも負です。", facts: () => [['σ', "F/A₀ < 0"]] },
  shear: { text: "せん断：上面と下面に沿った、大きさが等しく向きが逆の力。立方体は角 θ だけ傾きます。", facts: () => [['τ', 'F/A₀'], ['γ', "tan θ"]] },
  ...Object.fromEntries(M.ELAST.metals.map(n => [`e_${n}`, { text: `${M.ELAST.sigma} MPa での ${n[0].toUpperCase() + n.slice(1)}。ひずみは応力を弾性率で割ったものです。`, facts: () => [['E', `${M.mod(n)[1]} GPa`], ['ε', `${(M.elastStrain(n) * 1000).toFixed(2)} × 10⁻³`], ["1 m あたりの伸び", `${(M.elastStrain(n) * 1000).toFixed(2)} mm`]] }])),
  cylinder: { text: "例の黄銅の円柱。薄い像は元の形です。", facts: () => [['ν', `${E2.nu}`], ['E', `${E2.E} GPa`]] },
  axial: { text: "引く方向の、縦方向のひずみ。", facts: () => [['ε_z', `${(E2.ez * 1e4).toFixed(2)} × 10⁻⁴`]] },
  lateral: { text: "横方向のひずみ：直径は、軸方向のひずみの ν 倍だけ縮みます。", facts: () => [['ε_x', `${(E2.ex * 1e4).toFixed(2)} × 10⁻⁴`]] },
  fullcurve: { text: "仮想の焼きなました低炭素鋼の公称応力－ひずみ曲線：弾性、次にひずみ硬化を伴う塑性、そしてくびれて破断します。", facts: () => [['E', `${S.E / 1000} GPa`], ["K, n", `${S.K} MPa, ${S.n}`]] },
  yield: { text: "最初の 1% のひずみでの 0.2% オフセットの作図：ε = 0.002 から傾き E の直線を引くと、曲線と降伏強さのところで交わります。", facts: () => [['σ_y', `${r0(M.SY)} MPa`], ["ε で", f(M.EY, 4)]] },
  uts: { text: "引張強さ：公称応力の最大値。くびれはここから始まります。", facts: () => [['TS', `${r0(M.SU)} MPa`], ["ε で", f(M.EU, 3)]] },
  fracture: { text: "棒はくびれで破断します。", facts: () => [['ε_f', f(S.ef)], ['%EL', `${r0(M.PCT_EL)}%`]] },
  tough: { text: "靭性：破断までに吸収する体積あたりのエネルギー。曲線の下の全面積です。", facts: () => [['toughness', `${r0(M.TOUGH)} MJ/m³`]] },
  resil: { text: "レジリエンス：弾性的に蓄えられる体積あたりのエネルギー。荷重を除くと回復します。", facts: () => [['U_r', `${f(M.RESIL, 3)} MJ/m³`]] },
  brittle: { text: "仮想の脆いセラミックス：強く、硬く、破断の直前まで弾性的です。", facts: () => [['E', `${M.BRITTLE.E / 1000} GPa`], ['strength', `${M.BRITTLE.sf} MPa`], ['toughness', `${f(M.BRITTLE_TOUGH, 2)} MJ/m³`]] },
  eng: { text: "公称応力 F/A₀：引張強さのあとで下がるのは、くびれがより小さな面積で荷重を支えるからです。", facts: () => [['max', `${r0(M.SU)} MPa`]] },
  truecurve: { text: "真応力 F/Aᵢ と真ひずみの関係：ずっと上がり続けます。くびれのあとは、ホロモン則を延長して描いています。", facts: () => [['K', `${S.K} MPa`], ['n', `${S.n}`], ["くびれ時の σ_T", `${r0(M.SUT)} MPa`]] },
  block: { text: "試験片：くぼみを測れるように、表面は平らで滑らかでなければなりません。", facts: () => [] },
  indenter: { text: "焼入れした鋼または炭化タングステンの球。決まった荷重で、決まった時間押し込みます。", facts: () => [['D', `${H.D} mm`], ['P', `${H.P} kg`]] },
  dent: { text: "残ったくぼみ。顕微鏡で直径を測ります。", facts: () => [['d', `${H.d} mm`], ['HB', r0(M.HB_VAL)]] },
  tests: { text: "1つの鋼の降伏強さ試験20回（仮想の結果）を、10 MPa ごとの区間に積み上げたもの。", facts: () => [['mean', `${r0(M.TEST_MEAN)} MPa`], ["標準偏差", `${r0(M.TEST_SD)} MPa`]] },
  mean: { text: "設計で使う降伏強さ。", facts: () => [['σ_y', `${D.sy} MPa`]] },
  rod: { text: "寸法を決める棒。", facts: () => [['F', `${D.F / 1000} kN`], ['d', `${f(D.d, 1)} mm`]] },
  working: { text: "作用応力：降伏強さを安全率で割ったもの。", facts: () => [['N', `${D.N}`], ['σ_w', `${D.sw} MPa`]] },
};
