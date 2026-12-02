// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const r0 = x => f(x, 0);
const C = M.CMP, Bd = M.BEND, I = M.ION;
const neg = x => (x < 0 ? '−' + -x : '' + x);

export const PAGES = [
  {
    kicker: "第6章", title: "セラミックス、ポリマー、複合材料", sub: "金属を超えて",
    body: `
      <p class="lede">釣りざおはガラスでできていますが、二つ折りになるほど曲がっても折れません。そのしくみは複合材料です。プラスチックの中にガラス繊維（赤）が入っています。</p>
      <p>金属は、材料の主要な分類のうちの一つにすぎません。<b>セラミックス</b>（酸化物、窒化物、炭化物、ガラス）は金属と非金属の化合物で、イオン結合と共有結合で結ばれており、硬く、剛性が高く、耐熱性があり、もろい材料です。<b>高分子（ポリマー）</b>（プラスチックとゴム）は炭素原子の長い鎖で、軽く、成形しやすく、金属に比べるとやわらかい材料です。<b>複合材料</b>は2つの材料を組み合わせて、どちらも単独ではもたない性質を得ます。</p>
      <p>この章では、それぞれを順に扱います。セラミックスの結晶ではイオンがどう詰まるか、なぜセラミックスはそのように壊れるのか、高分子の鎖とは何か、その構造が融けるかどうかをどう決めるか、荷重を受けた高分子がどう振る舞うか、そして繊維複合材料の剛性が各成分からどう決まるかです。</p>
    `,
    cam: { target: [SC.fibers - 0.7, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'fiber', look: {}, scene: 'fibers',
    fig: "ガラス繊維複合材料",
  },
  {
    kicker: '6.1', title: "セラミックスの結晶構造", sub: "電荷のつり合いと半径比",
    body: `
      <p class="lede">セラミックスの結晶はイオンでできています。正の<b>陽イオン</b>（ふつうは金属で、小さい）と、負の<b>陰イオン</b>です。イオンがどう詰まるかを決めるのは2つの事柄です。</p>
      <p>1つ目は、結晶が電気的に中性でなければならないことです。NaCl は Cl<sup>−</sup> 1個につき Na<sup>+</sup> 1個、CaF<sub>2</sub> は F<sup>−</sup> 2個につき Ca<sup>2+</sup> 1個です。2つ目は大きさです。陽イオンは、まわりのすべての陰イオンに接しているときに安定します。そのため、まわりを囲める陰イオンの数、つまり<b>配位数</b>は、半径の比 <i>r</i><sub>C</sub>/<i>r</i><sub>A</sub> で決まります。</p>
      <table class="data"><tr><th><i>r</i><sub>C</sub>/<i>r</i><sub>A</sub></th><th>配位数</th><th>形</th></tr>
        ${M.CN_RULES.map(([a, b, n, g]) => `<tr><td>${a === 0 ? '< ' + b.toFixed(3) : a.toFixed(3) + '–' + b.toFixed(3)}</td><td>${n}</td><td>${g}</td></tr>`).join('')}</table>
      <p>塩化ナトリウムでは ${I['Na⁺']}/${I['Cl⁻']} = ${f(M.R_NACL, 3)} で、各 Na<sup>+</sup> は6個の Cl<sup>−</sup> がつくる正八面体の中にあります。これが<b>岩塩型</b>構造です（図の左。MgO と FeO も同じ）。セシウムはもっと大きく、${I['Cs⁺']}/${I['Cl⁻']} = ${f(M.R_CSCL, 3)} で配位数は8になり、CsCl では Cl<sup>−</sup> の単純立方配列の中心に Cs<sup>+</sup> が入ります（右）。</p>
      <p>密度は単位格子から求まります。岩塩型ではイオンが立方体の辺に沿って接するので、<i>a</i> = 2(<i>r</i><sub>Na</sub> + <i>r</i><sub>Cl</sub>) = ${f(M.NACL_A, 3)} nm で、各単位格子には4個の NaCl が入っています。</p>
      <div class="eq">${tex(String.raw`\rho = \frac{n'(A_C + A_A)}{V_C N_A} = \frac{4(${M.A_NA} + ${M.A_CL})}{(${f(M.NACL_A, 3)}\times10^{-7}\ \text{cm})^3(6.022\times10^{23})} = ${f(M.NACL_RHO)}\ \text{g/cm}^3`)}</div>
      <p>実測値は ${M.NACL_RHO_MEAS} g/cm<sup>3</sup> です。</p>
    `,
    cam: { target: [SC.ionic + 0.4, 0, 0], az: 24, el: 14, dist: 34 }, lit: 'naclcation', look: {}, scene: 'ionic',
    fig: "岩塩と塩化セシウム",
  },
  {
    kicker: '6.2', title: "セラミックスの力学的挙動", sub: "強く、硬く、もろい",
    body: `
      <p class="lede">室温では、セラミックスはほとんどの場合、塑性変形する前に壊れます。イオン結晶では、すべりが同じ電荷のイオンどうしを隣り合わせにしてしまうため、働くすべり系はわずかです。</p>
      <p>セラミックスの引張試験は難しい（つかみ部で壊れ、少しでもずれると曲がる）ので、強さは<b>曲げ</b>で測ります。長方形断面の棒を2つの支点にのせ、中央に荷重をかけて壊れるまで続けます。下の面が引き伸ばされ（赤）、亀裂はそこの欠陥から始まります。<b>曲げ強さ</b>は次のとおりです。</p>
      <div class="eq">${tex(String.raw`\sigma_{fs} = \frac{3F_fL}{2bd^2}`)}</div>
      <p><b>例。</b>幅 <i>b</i> = ${Bd.b} mm、厚さ <i>d</i> = ${Bd.d} mm の仮想的なアルミナの棒を、${Bd.L} mm 離れた支点にのせたとき、${Bd.F} N で壊れました。</p>
      <div class="eq">${tex(String.raw`\sigma_{fs} = \frac{3(${Bd.F})(${Bd.L})}{2(${Bd.b})(${Bd.d})^2} = ${r0(M.BEND_S)}\ \text{MPa}`)}</div>
      <p>測定される強さは大きくばらつきます。それぞれの試験片が、自分の最悪の欠陥で壊れるからです。セラミックスは、引張よりも圧縮のほうが約10倍強く、圧縮は亀裂を開かずに閉じるからです。</p>
      <p>気孔も欠陥であり、剛性を下げます。アルミナ（<i>E</i><sub>0</sub> = ${M.POR.E0} GPa）で気孔の割合が <i>P</i> = ${M.POR.P} のとき、<i>E</i> = <i>E</i><sub>0</sub>(1 − 1.9<i>P</i> + 0.9<i>P</i><sup>2</sup>) = ${r0(M.POR_E)} GPa です。</p>
    `,
    cam: { target: [SC.flex, 0.6, 0], az: 14, el: 12, dist: 30 }, lit: 'tensionface', look: {}, scene: 'flex',
    fig: "3点曲げ試験",
  },
  {
    kicker: '6.3', title: "高分子の分子", sub: "繰り返し単位と分子量",
    body: `
      <p class="lede">高分子は、同じ小さな単位が数千個、鎖になってつながった分子です。最も一般的なプラスチックであるポリエチレンは、エチレン C<sub>2</sub>H<sub>4</sub> が端から端までつながったものです。</p>
      <p>各炭素は、鎖の中の2個の炭素と2個の水素と共有結合しています。鎖の最小の繰り返し部分が<b>繰り返し単位</b>（赤）で、ポリエチレンでは —CH<sub>2</sub>—CH<sub>2</sub>— です。水素1個を塩素に置き換えるとポリ塩化ビニル（PVC）になり、4個すべてをフッ素に置き換えるとテフロン（PTFE）になります。</p>
      <p>試料の中の鎖はすべて同じ長さではないので、分子量は平均値です。<b>数平均</b>は各サイズ範囲を鎖の本数で重みづけ、<b>重量平均</b>は質量で重みづけします。</p>
      <div class="eq">${tex(String.raw`\bar M_n = \sum x_i M_i,\qquad \bar M_w = \sum w_i M_i`)}</div>
      <p>ある試料の分布を7つの範囲に分けると、これらは ${r0(M.MN)} と ${r0(M.MWW)} g/mol になります。<b>重合度</b>は、鎖1本に含まれる繰り返し単位の平均個数です。</p>
      <div class="eq">${tex(String.raw`DP = \frac{\bar M_n}{m}`)}</div>
      <p><b>例。</b><i>M̄<sub>n</sub></i> = ${M.PE_MN.toLocaleString('en-US')} g/mol の仮想的なポリエチレン。繰り返し単位は 2(${M.AW.C}) + 4(${M.AW.H}) = ${f(M.MER.polyethylene)} g/mol なので、<i>DP</i> = ${r0(M.PE_DP)} です。鎖が長いほどからみ合いが増え、融点と強さが上がります。</p>
    `,
    cam: { target: [SC.chain - 0.4, 0, 0], az: 0, el: 18, dist: 32 }, lit: 'mer', look: {}, scene: 'chain',
    fig: "ポリエチレン鎖",
  },
  {
    kicker: '6.4', title: "分子構造", sub: "熱可塑性樹脂と熱硬化性樹脂",
    body: `
      <p class="lede">鎖が何とつながっているかは、鎖が何でできているかと同じくらい重要です。</p>
      <ul><li><b>線状</b>の鎖は、端から端へつながるだけです。隣り合う鎖は弱いファンデルワールス力と水素結合で保たれているので、すべることができます（図では鎖がゆらいでいます）。</li>
        <li><b>分岐</b>した鎖には側鎖があり、鎖どうしを引き離して密度を下げます。低密度ポリエチレンは分岐しており、高密度ポリエチレンはほぼ線状です。</li>
        <li><b>架橋</b>された鎖は、隣の鎖と共有結合（赤）で結ばれています。ゴムは、<b>加硫</b>されるときに硫黄で架橋されます。</li>
        <li><b>網目</b>高分子は、3つ以上の反応できる結合をもつ単位からなり、エポキシ樹脂やフェノール樹脂のように、3次元の1つの網をつくります。</li></ul>
      <p>これにより、高分子は熱への反応で分かれます。<b>熱可塑性樹脂</b>（線状または分岐）は、加熱するとやわらかくなり、冷やすとかたくなることを何度でもくり返すので、成形とリサイクルができます。<b>熱硬化性樹脂</b>（強く架橋、または網目）は、硬化するとそのまま固定されます。加熱してもやわらかくならず、熱を加えすぎると結合が切れて炭化します。熱硬化性樹脂は、一般により硬く、より強く、温度に対してより安定です。</p>
    `,
    cam: { target: [SC.structures, 0, 0], az: 0, el: 8, dist: 44 }, lit: 'crosslinked', look: {}, scene: 'structures',
    fig: "線状、分岐、架橋、網目",
  },
  {
    kicker: '6.5', title: "結晶化度、融解、ガラス転移", sub: "T_g と T_m",
    body: `
      <p class="lede">高分子の鎖は、並んで折りたたまれ、規則正しい結晶になることができますが、長くからみ合った鎖がどこでもそうなるのはまれです。ほとんどの高分子は<b>半結晶性</b>で、非晶質の中に結晶の領域があります。</p>
      <p>小さく規則的な側基をもつ線状の鎖が最も結晶化しやすく、分岐、架橋、不規則な鎖は最も結晶化しにくくなります。結晶化度が高いほど、密度、剛性、強さが高くなります。</p>
      <p>高分子を加熱して、<b>比体積</b>（1グラムあたりの体積）を見てみましょう。結晶は<b>融点</b> <i>T<sub>m</sub></i> で融け、体積が跳ね上がります。非晶質の高分子には跳ね上がりがありません。<b>ガラス転移温度</b> <i>T<sub>g</sub></i> で、硬いガラス状からゴム状の固体へ移るにつれて傾きが変わります。半結晶性の高分子（赤）は両方を示します。（曲線は仮想的なものです。）</p>
      <table class="data"><tr><th>高分子</th><th><i>T<sub>g</sub></i> (°C)</th><th><i>T<sub>m</sub></i> (°C)</th></tr>
        ${M.TGM.map(([n, g, m]) => `<tr><td>${n}</td><td>${neg(g)}</td><td>${m}</td></tr>`).join('')}</table>
      <p>だから、ポリエチレンは室温で（<i>T<sub>g</sub></i> より上で）柔軟で、ポリスチレンは（それより下で）ガラス状でもろいのです。硬い鎖、かさ高い側基、極性基は、どちらの温度も上げます。</p>
    `,
    cam: { target: [SC.polyT, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'semi', look: {}, scene: 'polyT',
    fig: "比体積と温度の関係",
  },
  {
    kicker: '6.6', title: "高分子の力学的挙動", sub: "脆性、塑性、エラストマー",
    body: `
      <p class="lede">高分子は金属と同じように試験されますが、その曲線は3つの形に分かれ、どれも温度と引っぱる速さで大きく変わります。</p>
      <ul><li><b>脆性</b>の高分子（青）は、セラミックスのように振る舞い、破断までほぼ直線です。</li>
        <li><b>塑性</b>の高分子（赤）は降伏したあと、くびれをつくります。金属ではくびれが細くなり続けますが、高分子ではくびれの中の鎖が並んで強くなるので、くびれは試験片に沿って広がり、破断の前に応力がまた上がります。</li>
        <li><b>エラストマー</b>（黒）は、<i>T<sub>g</sub></i> より上にある、軽く架橋された鎖です。引っぱると鎖がほどけ、架橋が鎖を引き戻します。自分の長さの何倍も伸びて、元に戻ります。</li></ul>
      <p>高分子の弾性率は約 7 MPa から 4 GPa（金属は 48 から 410 GPa）、引張強さは約 10 から 100 MPa です。高分子を温めたり、ゆっくり引っぱったりすると、弾性率と強さが下がり、延性が上がります。（3本の曲線は仮想的なものです。）</p>
    `,
    cam: { target: [SC.pss, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'plastic', look: {}, scene: 'pss',
    fig: "高分子の応力–ひずみ曲線の3つの種類",
  },
  {
    kicker: '6.7', title: "繊維強化複合材料", sub: "混合則",
    body: `
      <p class="lede"><b>複合材料</b>は、2つ以上の材料を組み合わせたもので、連続した<b>母材（マトリックス）</b>と、その中の<b>分散相</b>からなります。コンクリートはセメントの中の砂利、ガラス繊維強化プラスチックは高分子の中のガラス繊維です。</p>
      <p>連続して並んだ繊維に沿って複合材料を引っぱると、繊維と母材はいっしょに伸びます（<b>等ひずみ</b>）。それぞれが弾性率に比例して応力を担い、複合材料の弾性率は体積で重みづけした平均になります。これが<b>混合則</b>です。</p>
      <div class="eq">${tex(String.raw`E_{cl} = E_mV_m + E_fV_f`)}</div>
      <p><b>例。</b>ポリエステル（<i>E<sub>m</sub></i> = ${C.Em} GPa）に、ガラス繊維（<i>E<sub>f</sub></i> = ${C.Ef} GPa）を ${C.Vf * 100} vol% 入れた場合。</p>
      <div class="eq">${tex(String.raw`E_{cl} = (${C.Em})(${C.Vm.toFixed(1)}) + (${C.Ef})(${C.Vf}) = ${f(M.E_CL, 1)}\ \text{GPa},\qquad \frac{F_f}{F_m} = \frac{E_fV_f}{E_mV_m} = ${f(M.LOAD_RATIO, 1)}`)}</div>
      <p>繊維は、母材の${f(M.LOAD_RATIO, 1)}倍の荷重を担います。繊維に垂直な方向に引っぱると、両方が同じ応力を担い（<b>等応力</b>）、弾性率はずっと低くなります。</p>
      <div class="eq">${tex(String.raw`E_{ct} = \frac{E_mE_f}{V_mE_f + V_fE_m} = ${f(M.E_CT)}\ \text{GPa}`)}</div>
      <p>グラフの2本の線は、どんな荷重方向でも弾性率の範囲を区切ります。繊維を一方向にそろえた複合材料は、一方向にはとても硬く、もう一方向には弱いので、部品は角度を変えて重ねた層でつくられます。</p>
    `,
    cam: { target: [SC.fibers - 0.7, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'upper', look: {}, scene: 'fibers',
    fig: "縦弾性率と横弾性率",
  },
  {
    kicker: '6.8', title: "繊維の長さと母材", sub: "繊維は十分な長さが必要な理由",
    body: `
      <p class="lede">荷重は、繊維の表面に沿ったせん断によって、母材を通して繊維に入ります。繊維の各端の近くでは、完全な応力を立ち上げるだけの長さがありません。</p>
      <p>繊維が本来の強さに達するのは、<b>臨界長さ</b>より長いときだけです。</p>
      <div class="eq">${tex(String.raw`l_c = \frac{\sigma_f^*d}{2\tau_c}`)}</div>
      <p>σ<sub><i>f</i></sub>* は繊維の強さ、<i>d</i> はその直径、τ<sub><i>c</i></sub> は繊維と母材の結合のせん断強さ（母材のほうが低ければ母材のせん断強さ）です。σ<sub><i>f</i></sub>* = ${M.LC.sf} MPa、<i>d</i> = ${M.LC.d * 1000} µm の仮想的なガラス繊維を、τ<sub><i>c</i></sub> = ${M.LC.tau} MPa の母材に入れると、</p>
      <div class="eq">${tex(String.raw`l_c = \frac{(${M.LC.sf})(${M.LC.d})}{2(${M.LC.tau})} = ${f(M.LC_L, 3)}\ \text{mm}`)}</div>
      <p><i>l<sub>c</sub></i> よりずっと長い繊維（約15倍以上）は<b>連続</b>とみなされ、ほぼ本来の分担分を担います。ずっと短い繊維は、ほとんど強化しません。複合材料の中では、母材は繊維を結びつけ、亀裂の始まりになる傷から繊維の表面を守り、1本の繊維の亀裂が次の繊維へ走るのを止めます。</p>
      <p>これらの分類の中から選ぶのは、トレードオフです。靭性なら金属、硬さと耐熱性ならセラミックス、軽さと成形のしやすさなら高分子、そして1つ以上の長所を得るなら複合材料です。</p>
    `,
    cam: { target: [SC.fibers - 5.2, 0, 0], az: 30, el: 18, dist: 20 }, lit: 'matrix', look: {}, scene: 'fibers',
    fig: "母材が荷重を繊維に伝える",
  },
];

export const PLATES = {
  nacl: { text: "岩塩型：Cl⁻ 陰イオン（紙色）が面心立方格子をつくり、Na⁺ はそのあいだの八面体の隙間にある。", facts: () => [['a', `${f(M.NACL_A, 3)} nm`], ["格子あたりの NaCl", '4'], ['ρ', `${f(M.NACL_RHO)} g/cm³`]] },
  naclcation: { text: "ナトリウムイオン：それぞれが、正八面体の頂点にある6個の塩化物イオンに接している。", facts: () => [['r_Na⁺', `${I['Na⁺']} nm`], ['r_C/r_A', f(M.R_NACL, 3)], ['coordination', '6']] },
  cscl: { text: "塩化セシウム型：Cl⁻ が立方体の角に、Cs⁺ がその中心にある。BCC ではない。2つの位置には異なるイオンが入っているからだ。", facts: () => [['a', `${f(M.CSCL_A, 3)} nm`]] },
  csclcation: { text: "セシウムイオン：8個の塩化物イオンに接するのに十分な大きさ。", facts: () => [['r_Cs⁺', `${I['Cs⁺']} nm`], ['r_C/r_A', f(M.R_CSCL, 3)], ['coordination', '8']] },
  bar: { text: "3点曲げで荷重を受ける長方形のセラミックスの棒。", facts: () => [['b', `${Bd.b} mm`], ['d', `${Bd.d} mm`]] },
  supports: { text: "棒の下にある2本のローラー。間隔は L。", facts: () => [['L', `${Bd.L} mm`]] },
  bendload: { text: "支点間の中央を押し下げる荷重。", facts: () => [["破断時の F", `${Bd.F} N`]] },
  tensionface: { text: "下の面は引張を受けている。応力はここ、支点間の中央で最も高く、亀裂はこの面の欠陥から始まる。", facts: () => [['σ_fs', `${r0(M.BEND_S)} MPa`]] },
  carbons: { text: "炭素の骨格はジグザグで、C–C–C の角度は約 109° 。", facts: () => [['C', `${M.AW.C} g/mol`]] },
  hydrogens: { text: "各炭素に水素原子が2個。", facts: () => [['H', `${M.AW.H} g/mol`]] },
  mer: { text: "ポリエチレンの繰り返し単位1つ：炭素2個と水素4個。", facts: () => [['m', `${f(M.MER.polyethylene)} g/mol`], ["100 000 g/mol のときの DP", r0(M.PE_DP)]] },
  linear: { text: "線状の鎖：鎖どうしのあいだには弱い力しかない。", facts: () => [['examples', "HDPE、PVC、ナイロン"]] },
  branched: { text: "分岐した鎖：側枝のせいで密に詰まれない。", facts: () => [['example', 'LDPE']] },
  crosslinked: { text: "架橋された鎖：隣り合う鎖を結ぶ共有結合（赤）が、すべりを止める。", facts: () => [['example', "加硫ゴム"]] },
  network: { text: "網目：すべての単位が3次元で結合している。", facts: () => [['examples', "エポキシ樹脂、フェノール樹脂"]] },
  amorphous: { text: "非晶質の高分子：融解による跳ね上がりはなく、ガラス転移で傾きが変わるだけ。", facts: () => [['T_g', `${M.SV.tg} °C`]] },
  semi: { text: "半結晶性の高分子：T_g で折れ曲がり、結晶が融けるにつれて T_m のあたりでゆるやかに跳ね上がる。仮想的なもの。", facts: s => { const t = M.polyTAt(M.U(s, 'polyT')); return [['T', `${r0(t)} °C`], ['v', `${f(M.vSemi(t), 3)} cm³/g`], ['state', t < M.SV.tg ? 'glassy' : t < M.SV.tm - 15 ? "ゴム状、一部が結晶" : t < M.SV.tm + 15 ? 'melting' : 'liquid']]; } },
  crystalline: { text: "理想化した完全結晶の高分子：融点で鋭く跳ね上がる。", facts: () => [['T_m', `${M.SV.tm} °C`]] },
  brittle: { text: "脆性の高分子：硬く、ほぼ直線で、数パーセントのひずみで壊れる。仮想的なもの。", facts: () => [['fracture', `${M.PSS.brittle.at(-1)[0] * 100}% で ${M.PSS.brittle.at(-1)[1]} MPa`]] },
  plastic: { text: "塑性の高分子：降伏し、くびれ、鎖がそろうにつれてくびれが広がり、やがて破断する。仮想的なもの。", facts: () => [['yield', `${M.PSS.plastic[2][1]} MPa`], ["破断ひずみ", `${M.PSS.plastic.at(-1)[0] * 100}%`]] },
  elastomer: { text: "エラストマー：やわらかくよく伸び、放すと元に戻る。仮想的なもの。", facts: () => [["破断ひずみ", `${M.PSS.elastomer.at(-1)[0] * 100}%`]] },
  matrix: { text: "母材：繊維を所定の位置に保ち、せん断で荷重を繊維に伝え、繊維を守る。", facts: () => [['E_m', `${C.Em} GPa`], ['V_m', C.Vm.toFixed(1)]] },
  fiber: { text: "連続してそろったガラス繊維：母材よりずっと硬く、強い。", facts: () => [['E_f', `${C.Ef} GPa`], ['V_f', `${C.Vf}`], ["l_c (6.8)", `${f(M.LC_L, 3)} mm`]] },
  fload: { text: "荷重：まず繊維に沿って、次に繊維に垂直に。", facts: s => [['now', M.fiberAt(M.U(s, 'fibers')).trans > 0.5 ? 'transverse' : 'longitudinal']] },
  upper: { text: "縦弾性率：混合則。繊維と母材がひずみを分け合う。", facts: () => [["V_f = 0.4 のときの E_cl", `${f(M.E_CL, 1)} GPa`], ['F_f/F_m', f(M.LOAD_RATIO, 1)]] },
  lower: { text: "横弾性率：繊維と母材が応力を分け合い、やわらかい母材が支配する。", facts: () => [["V_f = 0.4 のときの E_ct", `${f(M.E_CT)} GPa`]] },
};
