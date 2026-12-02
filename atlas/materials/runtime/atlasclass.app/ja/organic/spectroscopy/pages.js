// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const [sA, sB, sC] = M.SIGNALS;
const ir = n => M.IR.find(x => x.name.startsWith(n));

export const PAGES = [
  {
    kicker: "第7章", title: "分光法", sub: "化学者は構造をどう見るか",
    body: `
      <p class="lede">酢酸エチルを見て、その原子を目にした人はいません。その構造がわかるのは、光、磁石、電子線に対する反応のしかたが、その構造にしかない特徴をもっているからです。</p>
      <p>図は、そのプロトン NMR スペクトルです。水素の種類ごとに1つずつ、計3つのシグナルがあり、高さの比は 3 : 2 : 3 で、形は、それぞれの水素の組の隣にあるものを教えてくれます。</p>
      <p>この章では、標準的な四つの道具を扱います。<b>質量分析</b>（分子の質量とその断片）、<b>赤外分光</b>（どんな結合があるか）、そして <b>¹H NMR</b> と <b>¹³C NMR</b>（水素と炭素がどうつながっているか）です。</p>`,
    cam: { target: [ST.nmr, -1, 0], az: 0, el: 6, dist: 32 }, lit: 'spectrum', look: {}, scene: 'nmr',
    fig: "酢酸エチルの ¹H NMR スペクトル",
  },
  {
    kicker: '7.1', title: "質量分析", sub: "質量と同位体",
    body: `
      <p class="lede">質量分析計は、分子から電子を1つはじき出し、ラジカルカチオンである<b>分子イオン</b> M<sup>+</sup> をつくります。イオンは質量電荷比 <i>m/z</i> で選り分けられ、電荷が 1 なら、それが質量です。</p>
      <p>多くの分子イオンは壊れ、その断片も記録されます。最も高いピークが<b>基準ピーク</b>で、100 とされます。2,2-ジメチルプロパンでは M<sup>+</sup> がまったく現れず、すぐに tert-ブチルカチオン（<i>m/z</i> 57）に壊れます。</p>
      <p><b>同位体は指紋を残します。</b>塩素は ${M.ISO.Cl[0][1]}% が ³⁵Cl、${M.ISO.Cl[1][1]}% が ³⁷Cl なので、Cl を1つもつ化合物では M と M+2 がおよそ 3 : 1 で現れます（CH<sub>3</sub>Cl：50 と 52）。臭素は約半分ずつが ⁷⁹Br と ⁸¹Br で、M と M+2 がほぼ 1 : 1 になります（CH<sub>3</sub>Br：94 と 96）。炭素は 1.1% が ¹³C で、小さな M+1 を加えます。</p>
      <p><b>高分解能</b>の装置は、質量を小数点以下四桁まで測るので、整数の質量が同じ分子式どうしを区別できます。</p>`,
    cam: { target: [ST.ms, -0.6, 0], az: 0, el: 6, dist: 30 }, lit: 'clpeaks', look: {}, scene: 'ms',
    fig: "CH₃Cl と CH₃Br の分子イオン",
  },
  {
    kicker: '7.2', title: "赤外分光法", sub: "どの結合があるか",
    body: `
      <p class="lede">結合は振動し、それぞれが、結合の強さとつないでいる原子の質量で決まる振動数で伸縮します。2つのおもりをつなぐばねのようなものです。その振動数の赤外光が吸収されます。</p>
      <p>IR スペクトルは<b>波数</b>（1/λ、単位 cm<sup>−1</sup>）に対して描かれ、波数は振動数に比例します。強い結合や軽い原子ほど速く振動し、波数が高くなります。</p>
      <ul>
        <li><b>${ir('O–H').name}</b>：${ir('O–H').lo}–${ir('O–H').hi} cm<sup>−1</sup>、水素結合のため幅広くなります。</li>
        <li><b>${ir('C–H').name}</b>：${ir('C–H').lo}–${ir('C–H').hi}、ほぼすべての有機化合物にあります。</li>
        <li><b>C=O</b>：1670 から 1780 にある強く鋭い吸収帯で、ケトンは ${ir('C=O').at} 付近、エステルは 1735 付近、飽和アルデヒドは 1730 付近です。</li>
        <li><b>C≡C</b>：2100–2260、<b>N–H</b>：3300–3500、O–H より鋭い吸収です。</li>
      </ul>
      <p>したがって、ひと目で次のことがわかります。C=O はあるか。O–H はあるか。1500 cm<sup>−1</sup> より下には込み合った<b>指紋領域</b>があり、化合物ごとに固有ですが、吸収帯を1つずつ読むのは困難です。</p>`,
    cam: { target: [ST.ir, -0.4, 0], az: 0, el: 6, dist: 32 }, lit: 'band', look: {}, scene: 'ir',
    fig: "伸縮する結合とその吸収帯",
  },
  {
    kicker: '7.3', title: "¹H NMR：化学シフト", sub: "各種の H が現れる場所",
    body: `
      <p class="lede">強い磁場の中では、各 ¹H 核は磁場と同じ向きか逆向きにそろい、ちょうどよい振動数の電波がそれを反転させます。各 H のまわりの電子はその H を少し遮へいするので、環境の違う H は、わずかに異なる振動数で吸収します。</p>
      <p><b>化学シフト</b> δ は、基準物質のテトラメチルシラン（δ 0）からの ppm で、その位置を表します。近くにある電気陰性度の大きい原子や π 結合は電子密度を引き去り、その H は<b>脱遮へい</b>されて、より左（δ が大きいほう）に現れます。</p>
      <p>酢酸エチルには、3種類の H があります。</p>
      <ul>
        <li>${sC.name}：δ ${sC.d}、${sC.why}（アルキル CH<sub>3</sub> は 0.7–1.3）。</li>
        <li>${sA.name}：δ ${sA.d}、${sA.why}（2.0–2.4）。</li>
        <li>${sB.name}：δ ${sB.d}、${sB.why}（3.3–4.5）。</li>
      </ul>
      <p><b>等価な H</b> は1つのシグナルを与えます。各シグナルの<b>面積</b>は、その H の数に比例します。ここでは 3 : 2 : 3 です。さらに外側では、ビニル型 H が 4.5–6.5、芳香族が 6.5–8.0、アルデヒドが 9.7–10.0、カルボン酸が 11–12 です。</p>`,
    cam: { target: [ST.nmr, -1, 0], az: 0, el: 6, dist: 32 }, lit: 'signal', look: {}, scene: 'nmr',
    fig: "3種類の H、3つのシグナル",
  },
  {
    kicker: '7.4', title: "¹H NMR：分裂", sub: "隣を数える",
    body: `
      <p class="lede">各 H は、隣の炭素にある H の小さな磁石も感じます。それは磁場と同じ向きにも逆向きにもなれるので、シグナルはいくつかの線に分裂します。</p>
      <p><b>n + 1 則。</b>隣り合う炭素に <i>n</i> 個の等価な隣接 H がある H の組は、<i>n</i> + 1 本の線を与え、強度はパスカルの三角形に従います。</p>
      <table class="data"><tr><th>隣接 H の数 <i>n</i></th><th>0</th><th>1</th><th>2</th><th>3</th></tr><tr><td>線の本数</td><td>1</td><td>1 : 1</td><td>1 : 2 : 1</td><td>1 : 3 : 3 : 1</td></tr><tr><td>名称</td><td>一重線</td><td>二重線</td><td>三重線</td><td>四重線</td></tr></table>
      <p>酢酸エチルの O–CH<sub>2</sub> には隣接 H が3個（CH<sub>3</sub>）あるので、<b>四重線</b>になります。その CH<sub>3</sub> には隣接 H が2個（CH<sub>2</sub>）あるので、<b>三重線</b>です。アセチルの CH<sub>3</sub> は、隣の炭素に H がないので、<b>一重線</b>です。面積が 2 : 3 の四重線と三重線の組は、エチル基のしるしです。</p>
      <p>線の間隔が<b>結合定数</b> <i>J</i> で、ここでは ${M.J} Hz です。互いを分裂させる2つの組は、同じ <i>J</i> をもちます。これはどの磁場の強さでも同じなので、強い磁石では ppm で見ると線が詰まります。${M.J} Hz は、${M.MHZ} MHz では ${(M.J / M.MHZ).toFixed(2)} ppm です。</p>
      <p>O や N についた H は、たいてい速く交換するので、分裂もせず、分裂もさせられません。</p>`,
    cam: { target: [ST.split, -0.6, 0], az: 0, el: 6, dist: 32 }, lit: 'quartet', look: {}, scene: 'split',
    fig: "四重線と三重線",
  },
  {
    kicker: '7.5', title: "¹³C NMR", sub: "炭素の種類ごとに1本の線",
    body: `
      <p class="lede">炭素のうち ¹³C はわずか 1.1% で、¹H と同じように核スピンをもちます。スペクトルは通常、炭素の種類ごとに分裂のない1本の線を与えるように測定します。</p>
      <p>範囲は広く、0 から 220 ppm です。sp³ 炭素は 0 から 90、sp² 炭素は 110 から 220、カルボニル炭素は最も左で 160 から 220 に現れます。酢酸エチル：${M.C13.map(l => `${l.name} ${l.d}`).join(', ')}。</p>
      <p><b>線を数えれば、炭素の種類がわかります。</b>対称性によって炭素が等価になります。ベンゼンは1本の線を与え、炭素6個のヘキサンの鎖は3本だけです。</p>
      <p>線の高さは、¹H の面積とは違って、炭素の数に比例しません。C=O のように H のない炭素は、通常弱くなります。</p>`,
    cam: { target: [ST.c13, -1, 0], az: 0, el: 6, dist: 32 }, lit: 'cline', look: {}, scene: 'c13',
    fig: "酢酸エチルの ¹³C スペクトル",
  },
];

const sig = s => M.SIGNALS[M.nmrAt(M.tOf(s, 'nmr')).i];
export const PLATES = {
  chloromethane: { text: "クロロメタン。その Cl（赤）は ³⁵Cl か ³⁷Cl のどちらか。", facts: () => M.cluster('Cl').map(([m, h]) => [`m/z ${m}`, `${h.toFixed(0)}`]) },
  bromomethane: { text: "ブロモメタン。その Br（赤）は ⁷⁹Br か ⁸¹Br で、ほぼ半々。", facts: () => M.cluster("Br").map(([m, h]) => [`m/z ${m}`, `${h.toFixed(0)}`]) },
  clpeaks: { text: "CH₃Cl の分子イオン：³⁵Cl で 50、³⁷Cl で 52、およそ 3 : 1。", facts: () => [["M+2 / M", `${(M.ISO.Cl[1][1] / M.ISO.Cl[0][1]).toFixed(2)}`]] },
  brpeaks: { text: "CH₃Br の分子イオン：94 と 96、ほぼ同じ高さ。", facts: () => [["M+2 / M", `${(M.ISO.Br[1][1] / M.ISO.Br[0][1]).toFixed(2)}`]] },
  ethanol: { text: "エタノール：O–H が伸縮し、3400 cm⁻¹ 付近で吸収する。", facts: () => [['O–H', "3400–3650 cm⁻¹"]] },
  acetone: { text: "アセトン：C=O の伸縮が 1715 cm⁻¹ で強く吸収する。C–H は 2900 付近。", facts: () => [['C=O', "1715 cm⁻¹"], ['C–H', "2850–2960 cm⁻¹"]] },
  chart: { text: "代表的な結合が吸収する場所。スペクトルのとおり、波数は右へ向かって小さくなる。", facts: () => M.RANGES.slice(0, 5).map(([n, lo, hi]) => [n, `${lo}–${hi}`]) },
  band: { text: "いま伸縮している結合の吸収帯。", facts: s => { const b = M.IR[M.irAt(M.tOf(s, 'ir')).i]; return [['bond', b.name], ['range', `${b.lo}–${b.hi} cm⁻¹`]]; } },
  ester: { text: "酢酸エチル。光っているシグナルの H は赤。", facts: s => [['set', sig(s).name], ['H’s', `${sig(s).n}`]] },
  spectrum: { text: "¹H スペクトル全体：1.26 に三重線、2.04 に一重線、4.12 に四重線。", facts: () => M.SIGNALS.map(x => [x.name, `δ ${x.d}、${x.n}H`]) },
  signal: { text: "光っているシグナルと、それをつくる H。", facts: s => [['δ', `${sig(s).d}`], ['shape', M.MULT[sig(s).nb]], ['area', `${sig(s).n}H`]] },
  ethyl: { text: "エチル基：光っている H（赤）は、隣（青）によって分裂する。", facts: () => [['CH₂', "隣接 H 3個：四重線"], ['CH₃', "隣接 H 2個：三重線"]] },
  quartet: { text: "O–CH₂ のシグナルの拡大：4本の線、1 : 3 : 3 : 1、間隔 7.2 Hz。", facts: () => [['neighbors', '3'], ['lines', '4']] },
  triplet: { text: "CH₃ のシグナルの拡大：3本の線、1 : 2 : 1。", facts: () => [['neighbors', '2'], ['lines', '3']] },
  carbons: { text: "酢酸エチルの4種類の炭素。光っているものは赤。", facts: s => { const l = M.C13[M.c13At(M.tOf(s, 'c13')).i]; return [['carbon', l.name], ['δ', `${l.d}`]]; } },
  lines: { text: "¹³C スペクトル：炭素の種類ごとに1本の線。", facts: () => M.C13.map(l => [l.name, `${l.d}`]) },
  cline: { text: "分子上で光っている炭素の線。", facts: s => { const l = M.C13[M.c13At(M.tOf(s, 'c13')).i]; return [['δ', `${l.d}`]]; } },
};
