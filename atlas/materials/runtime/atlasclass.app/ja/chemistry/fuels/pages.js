// The chapter, page by page (IB Chemistry Reactivity 1.3, energy from fuels): text on the left, and for the figure on
// the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);
const FU = M.FUELS, CH4 = FU.ch4, OCT = FU.oct, ETH = FU.eth, H2 = FU.h2, MEOH = FU.meoh;
const CO2 = "CO<sub>2</sub>", H2O = "H<sub>2</sub>O", O2 = "O<sub>2</sub>";
const ROW = k => `<tr><td>${FU[k].name}</td><td>${FU[k].f}</td><td>${f(FU[k].dHc, 0)}</td><td>${f(M.specE(k))}</td><td>${FU[k].rho ? f(M.densE(k)) : '–'}</td></tr>`;
const CO2KG = 1000 / CH4.M * M.M_CO2 / 1000;                               // kg CO₂ per kg methane
const OCT_L = 1000 * OCT.rho / OCT.M, OCT_CO2 = OCT_L * 8 * M.M_CO2 / 1000;   // mol per liter; kg CO₂ per liter

export const PAGES = [
  {
    kicker: "第11章", title: "燃料からのエネルギー", sub: "化学エネルギーを燃やし、貯え、変換する",
    body: `
      <p class="lede">燃料は、反応するとき、ふつうは酸素と反応するときに、有用なエネルギーを放出する物質です。世界のエネルギーの大半は、いまも炭素化合物を燃やすことから得られています。</p>
      <p>図では、天然ガスの主成分であるメタンが燃えます。酸素が十分にあれば、すべての炭素原子が二酸化炭素になり、メタン 1 mol あたり ${f(-CH4.dHc, 0)} kJ が放出されます。酸素が少なすぎると、一部の炭素は一酸化炭素で止まり、出てくるエネルギーは少なくなります。</p>
      <p>IB化学のこの章では、完全燃焼と不完全燃焼、化石燃料、比エネルギーとエネルギー密度による燃料の比較、燃料が放出する二酸化炭素、光合成でつくられるバイオ燃料、そして燃料を燃やさずにそのエネルギーを電気に変える燃料電池を扱います。</p>`,
    cam: { target: [ST.burn + 0.3, -0.1, 0], az: 0, el: 6, dist: 28 }, lit: 'complete', look: {}, scene: 'burn',
    fig: "メタンが燃える",
  },
  {
    kicker: "反応性 1.3 · IB 化学", title: "完全燃焼と不完全燃焼", sub: "炭素の行き先",
    body: `
      <p class="lede">燃焼は、燃料と酸素との発熱反応です。炭素化合物が十分な酸素の中で燃えると、燃焼は<b>完全</b>で、生成物は二酸化炭素と水です。</p>
      <div class="eq">${tex(String.raw`\text{CH}_4(g) + 2\,\text{O}_2(g) \rightarrow \text{CO}_2(g) + 2\,\text{H}_2\text{O}(l) \qquad \Delta H = ${t(CH4.dHc, 0)}\ \text{kJ mol}^{-1}`)}</div>
      <p>酸素の供給が限られていると、燃焼は<b>不完全</b>になります。水素はやはり水になりますが、炭素の一部は一酸化炭素 CO か、すすとして見える炭素 C のまま残ります。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}2\,\text{CH}_4 + 3\,\text{O}_2 &\rightarrow 2\,\text{CO} + 4\,\text{H}_2\text{O} \\ \text{CH}_4 + \text{O}_2 &\rightarrow \text{C} + 2\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>不完全燃焼では、炭素が完全に酸化されないので、燃料 1 mol あたりに放出されるエネルギーは少なくなります。<b>例。</b>CO はさらに ΔH = ${f(M.DHC_CO, 0)} kJ mol<sup>−1</sup> で CO<sub>2</sub> まで燃えるので、CO で止まるとその分を失います。</p>
      <div class="eq">${tex(String.raw`${f(-CH4.dHc, 0)} - ${f(-M.DHC_CO, 0)} = ${f(M.Q_CO, 0)}\ \text{kJ per mol CH}_4`)}</div>
      <p>これはエネルギーの ${f(100 * M.Q_CO / -CH4.dHc, 0)}% にあたります。すす（C は ΔH = ${f(M.DHC_C, 0)} kJ mol<sup>−1</sup> で燃える）で止まると、残るのは ${f(M.Q_SOOT, 0)} kJ だけです。</p>
      <p>生成物にも意味があります。一酸化炭素は有毒です。ヘモグロビンに酸素より強く結合し、血液の酸素供給を断ちます。色もにおいもありません。すすの粒子は肺を傷め、表面を黒くします。どちらも、炎にもっと空気が必要だというしるしです。</p>`,
    cam: { target: [ST.burn + 0.3, -0.1, 0], az: 0, el: 6, dist: 28 }, lit: 'incomplete', look: {}, scene: 'burn',
    fig: "酸素が十分なときと、足りないとき",
  },
  {
    kicker: "反応性 1.3 · IB 化学", title: "酸素の量", sub: "燃焼の化学反応式をつり合わせる",
    body: `
      <p class="lede">燃焼の反応式をつり合わせるには、炭素、次に水素、最後に酸素の順につり合わせます。O<sub>2</sub> が単独で現れるからです。O<sub>2</sub> には分数が許されます。または式全体を2倍にできます。</p>
      <p><b>例。</b>ガソリンのモデルであるオクタン C<sub>8</sub>H<sub>18</sub>。炭素8個から 8CO<sub>2</sub>、水素18個から 9H<sub>2</sub>O。生成物には 16 + 9 = 25 個の酸素原子があるので、O<sub>2</sub> は 12½：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{C}_8\text{H}_{18} + 12\tfrac12\,\text{O}_2 &\rightarrow 8\,\text{CO}_2 + 9\,\text{H}_2\text{O} \\ \text{C}_8\text{H}_{18} + 8\tfrac12\,\text{O}_2 &\rightarrow 8\,\text{CO} + 9\,\text{H}_2\text{O} \\ \text{C}_8\text{H}_{18} + 4\tfrac12\,\text{O}_2 &\rightarrow 8\,\text{C} + 9\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>図は、供給が限られた炎の単純なモデルをたどります。酸素はまず水素に使われ、次に炭素を CO に変え、そのあとでようやく CO を CO<sub>2</sub> に変えます。オクタン 1 mol あたり O<sub>2</sub> が ${M.OCT_CO} mol 未満だと、一部の炭素がすすとして残ります。${M.OCT_CO} と ${M.OXY.hi} の間では CO と CO<sub>2</sub> が炭素を分け合い、${M.OXY.hi} で燃焼は完全になります。</p>
      <p>実際の炎は3つの生成物をすべて混ぜますが、傾向は同じです。酸素が少ないほど、CO とすすが増えます。だからエンジンや暖房器具は、空気を過剰に供給して燃やすように調整されています。</p>`,
    cam: { target: [ST.oxy, 0, 0], az: 0, el: 6, dist: 27 }, lit: 'oxMarker', look: {}, scene: 'oxy',
    fig: "供給した酸素に対する生成物",
  },
  {
    kicker: "反応性 1.3 · IB 化学", title: "化石燃料", sub: "石炭、原油、天然ガス",
    body: `
      <p class="lede">石炭、原油、天然ガスは<b>化石燃料</b>です。何百万年も前に埋もれた生物の遺骸が、空気のないところで熱と圧力によって変化したものです。ずっと昔に光合成が日光から取り込んだエネルギーをたくわえています。</p>
      <ul><li><b>石炭</b>は、沼地の陸上植物からできました。ほとんどが炭素で、水素、酸素、硫黄、窒素を少し含みます。</li>
      <li><b>原油</b>は、海のプランクトンからできました。炭化水素の混合物で、分留によってガソリン、灯油、軽油などの燃料に分けられます。</li>
      <li><b>天然ガス</b>は、石油と同じようにでき、石油とともに見つかります。ほとんどがメタンです。</li></ul>
      <p>これらは<b>再生不可能</b>です。使う速さよりはるかにゆっくりしかできません。長所は、比エネルギーが高いこと、運びやすいこと（石油、ガス）、既存のインフラがあることです。短所は、放出する CO<sub>2</sub>、石炭の硫黄からの SO<sub>2</sub> や不完全燃焼からの CO のような汚染、そして採掘による環境破壊です。</p>
      <p>水素と炭素の原子数の比は、石炭、石油、ガスの順に高くなります。そのぶん、エネルギーのより多くが CO<sub>2</sub> ではなく水をつくることから生じます。だから天然ガスは、1メガジュールあたりの二酸化炭素の放出がもっとも少ないのです（次のページ）。</p>`,
    cam: { target: [ST.fossil, -0.5, 0], az: 0, el: 6, dist: 27 }, lit: 'gas', look: {}, scene: 'fossil',
    fig: "3つの化石燃料",
  },
  {
    kicker: "反応性 1.3 · IB 化学", title: "比エネルギーとエネルギー密度", sub: "1キログラムあたり、1リットルあたり",
    body: `
      <p class="lede">2つの数で燃料を比べます。<b>比エネルギー</b>は単位質量あたりに放出されるエネルギー、<b>エネルギー密度</b>は単位体積あたりに放出されるエネルギーです。</p>
      <div class="eq">${tex(String.raw`\text{specific energy} = \frac{\text{energy released}}{\text{mass of fuel}} \qquad \text{energy density} = \frac{\text{energy released}}{\text{volume of fuel}}`)}</div>
      <p><b>例。</b>オクタン：ΔH<sub>c</sub> = ${f(OCT.dHc, 0)} kJ mol<sup>−1</sup>、<i>M</i> = ${f(OCT.M, 2)} g mol<sup>−1</sup>、密度 ${OCT.rho} g cm<sup>−3</sup>。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{specific energy} &= \frac{${f(-OCT.dHc, 0)}\ \text{kJ}}{${f(OCT.M, 2)}\ \text{g}} = ${f(M.specE('oct'), 1)}\ \text{kJ g}^{-1} = ${f(M.specE('oct'), 1)}\ \text{MJ kg}^{-1} \\ \text{energy density} &= ${f(M.specE('oct'), 1)}\ \text{MJ kg}^{-1} \times ${OCT.rho}\ \text{kg L}^{-1} = ${f(M.densE('oct'), 1)}\ \text{MJ L}^{-1}\end{aligned}`)}</div>
      <table class="data"><tr><th>燃料</th><th></th><th>ΔH<sub>c</sub> (kJ mol<sup>−1</sup>)</th><th>MJ kg<sup>−1</sup></th><th>MJ L<sup>−1</sup></th></tr>${M.SCAT.map(ROW).join('')}</table>
      <p>水素は断然高い比エネルギー ${f(M.specE('h2'), 0)} MJ kg<sup>−1</sup> をもちますが、−253 °C で液化しても非常に軽い（${H2.rho} g cm<sup>−3</sup>）ので、エネルギー密度は ${f(M.densE('h2'), 1)} MJ L<sup>−1</sup> にすぎず、オクタンの3分の1にも届きません。メタンはここでは液化天然ガスとして数えています。気体なら、どちらも1リットルあたりで数百分の1になります。</p>
      <p>比エネルギーは、航空機やロケットのように質量が高くつくときに重要で、エネルギー密度は、自動車のタンクのように空間が限られるときに重要です。エタノールとメタノールは最初から酸素を含んでいるので、1グラムあたりの放出量は炭化水素より少なくなります。</p>`,
    cam: { target: [ST.energy, -0.7, 0], az: 0, el: 6, dist: 29 }, lit: 'scatMarker', look: {}, scene: 'energy',
    fig: "1キログラムあたりと1リットルあたりの比較",
  },
  {
    kicker: "反応性 1.3 · IB 化学", title: "二酸化炭素と気候", sub: "どの燃料の炭素もどこかへ行く",
    body: `
      <p class="lede">完全燃焼する燃料のすべての炭素原子は、CO<sub>2</sub> 分子になります。化石燃料を燃やすと、何百万年も埋もれていた炭素が、数十年で大気に戻ります。</p>
      <p><b>例。</b>メタン 1.00 kg を燃やすと：</p>
      <div class="eq">${tex(String.raw`n = \frac{1000}{${f(CH4.M, 2)}} = ${f(1000 / CH4.M, 1)}\ \text{mol} \qquad m_{\text{CO}_2} = ${f(1000 / CH4.M, 1)} \times ${f(M.M_CO2, 2)} = ${f(CO2KG * 1000, 0)}\ \text{g}`)}</div>
      <p>したがって、メタン 1 kg ごとに ${f(CO2KG, 2)} kg の CO<sub>2</sub> ができます。酸素は空気に由来するので、自分自身の質量より多くなります。オクタン 1 リットル（${f(OCT_L, 2)} mol）では ${f(OCT_CO2, 2)} kg になります。</p>
      <p>燃料を公平に比べるには、放出されるエネルギーで割ります。図は1メガジュールあたりの CO<sub>2</sub> のグラム数を示します。石炭（炭素として扱う）${f(M.co2PerMJ('c'), 0)}、石油（オクタンとして）${f(M.co2PerMJ('oct'), 0)}、天然ガス（メタン）${f(M.co2PerMJ('ch4'), 0)}。炭素あたりの水素が多いほど、エネルギーあたりの CO<sub>2</sub> は少なくなります。</p>
      <p>CO<sub>2</sub> は温室効果ガスで、地球の表面が放射する赤外線を吸収します。その濃度は、産業化以前の約 ${M.CO2_PRE} ppm から ${f(M.CO2_2023, 0)} ppm（2023年）に上昇しており、おもに化石燃料の燃焼によるもので、追加された吸収が気候を温暖化させています。ガス井やパイプラインの漏れで放出されるメタンは、分子あたりでは CO<sub>2</sub> より強力な温室効果ガスです。</p>`,
    cam: { target: [ST.fossil, -0.3, 0], az: 0, el: 6, dist: 26 }, lit: 'co2Bars', look: {}, scene: 'fossil',
    fig: "メガジュールあたりの二酸化炭素",
  },
  {
    kicker: "反応性 1.3 · IB 化学", title: "バイオ燃料", sub: "今年の日光からできた燃料",
    body: `
      <p class="lede"><b>バイオ燃料</b>は、作物、木材、廃棄物などの生物由来の物質からつくられます。そのエネルギーは、何百万年も前ではなく最近の、光合成を通じた日光に由来します。</p>
      <div class="eq">${tex(String.raw`6\,\text{CO}_2 + 6\,\text{H}_2\text{O} \xrightarrow{\text{light}} \text{C}_6\text{H}_{12}\text{O}_6 + 6\,\text{O}_2`)}</div>
      <p>葉緑素が光を吸収し、そのエネルギーはグルコースに貯えられます。そのあと酵母が、酸素なしでグルコースをエタノールに発酵させます。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{C}_6\text{H}_{12}\text{O}_6 &\rightarrow 2\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{CO}_2 \\ \text{C}_2\text{H}_5\text{OH} + 3\,\text{O}_2 &\rightarrow 2\,\text{CO}_2 + 3\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>図で炭素をたどってください。6個の CO<sub>2</sub> 分子が1個のグルコースに入り、発酵で2個が戻り、2個のエタノール分子を燃やすと4個が戻ります。原理的には、この燃料は<b>カーボンニュートラル</b>です。植物が取り込んだ分を返します。</p>
      <p>実際には、栽培、収穫、施肥、発酵、蒸留のすべてにエネルギーを使い、しばしばそれは化石燃料に由来するので、削減できる量は小さくなります。バイオ燃料用の作物は、食用作物と土地や水を取り合いもします。バイオディーゼルとバイオガス（分解する廃棄物からのメタン）もほかのバイオ燃料です。エタノールの比エネルギー ${f(M.specE('eth'))} MJ kg<sup>−1</sup> はガソリンより低いので、しばしばガソリンと混ぜて使われます。</p>`,
    cam: { target: [ST.bio, -0.4, 0], az: 0, el: 6, dist: 31 }, lit: 'carbons', look: {}, scene: 'bio',
    fig: "空気から取り込まれ、空気へ戻る炭素",
  },
  {
    kicker: "反応性 1.3 · IB 化学", title: "燃料電池", sub: "炎を使わずに燃料から電気を得る",
    body: `
      <p class="lede"><b>燃料電池</b>は、燃料の化学エネルギーを直接、電気エネルギーに変換します。燃料と酸化剤は連続的に供給され、別々の電極で反応するので、燃えることはありません。</p>
      <p>酸性の電解質（プロトン交換膜）をもつ水素燃料電池では、水素は<b>アノード</b>（負極）で酸化され、酸素は<b>カソード</b>（正極）で還元されます。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{anode:}\quad \text{H}_2 &\rightarrow 2\,\text{H}^+ + 2\,e^- \\ \text{cathode:}\quad \text{O}_2 + 4\,\text{H}^+ + 4\,e^- &\rightarrow 2\,\text{H}_2\text{O} \\ \text{overall:}\quad 2\,\text{H}_2 + \text{O}_2 &\rightarrow 2\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>電子は外部回路を通り、ランプで仕事をします。H<sup>+</sup> イオンは膜を通ります。アルカリ性の電解質では、代わりに OH<sup>−</sup> イオンが電荷を運びます。H<sub>2</sub> + 2OH<sup>−</sup> → 2H<sub>2</sub>O + 2e<sup>−</sup> と O<sub>2</sub> + 2H<sub>2</sub>O + 4e<sup>−</sup> → 4OH<sup>−</sup> です。</p>
      <p>生成物は水だけで、水素 1 kg あたり ${f(M.H2O_PER_KG_H2, 2)} kg です。燃料電池は、エネルギーの多くを廃熱にしてしまうエンジンで燃料を燃やすより効率的です。しかし水素の大半はまだ天然ガスからつくられており、エネルギー密度が示すように貯蔵が難しいのです。</p>`,
    cam: { target: [ST.cell, 3.1, 0], az: 0, el: 6, dist: 22 }, lit: 'circuit', look: {}, scene: 'cell',
    fig: "水素燃料電池",
  },
  {
    kicker: "反応性 1.3 · IB 化学", title: "メタノール燃料電池", sub: "液体燃料、1分子あたり電子6個",
    body: `
      <p class="lede">直接メタノール形燃料電池は、水素より貯蔵も運搬も容易な液体燃料を使います。メタノールはアノードで水と反応します。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{anode:}\quad \text{CH}_3\text{OH} + \text{H}_2\text{O} &\rightarrow \text{CO}_2 + 6\,\text{H}^+ + 6\,e^- \\ \text{cathode:}\quad \tfrac32\,\text{O}_2 + 6\,\text{H}^+ + 6\,e^- &\rightarrow 3\,\text{H}_2\text{O} \\ \text{overall:}\quad \text{CH}_3\text{OH} + \tfrac32\,\text{O}_2 &\rightarrow \text{CO}_2 + 2\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>アノードの半反応式を書くには、炭素をつり合わせ、水を加えて酸素をつり合わせ、H<sup>+</sup> を加えて水素をつり合わせ、そのあと電子を加えて電荷をつり合わせます。炭素の酸化数はメタノールの −2 から CO<sub>2</sub> の +4 になります。1分子あたり電子6個で、H<sub>2</sub> の2個に対してです。</p>
      <p><b>例。</b>メタノール 1.00 mol は、${M.E_PER.meoh} mol の電子、つまり ${M.E_PER.meoh} × ${M.F} = ${(M.E_PER.meoh * M.F / 1e5).toFixed(2)} × 10<sup>5</sup> C の電荷を回路に流します。</p>
      <p>水素電池とは違い、メタノール電池は CO<sub>2</sub> を出します。その全体の反応はメタノールを燃やすのと同じなので、1 mol あたり最大でも ${f(-MEOH.dHc, 0)} kJ を放出し、電池ではその多くが熱ではなく電気エネルギーになります。</p>`,
    cam: { target: [ST.cell, -3.7, 0], az: 0, el: 6, dist: 22 }, lit: 'meohCell', look: {}, scene: 'cell',
    fig: "メタノール燃料電池",
  },
];

const T0 = s => M.tOf(s, 'oxy'), x0 = s => M.oxyX(T0(s));
export const PLATES = {
  complete: { text: "メタン分子1個と酸素分子2個：結合が切れ、原子が組み替わって二酸化炭素と水分子2個になる。", facts: () => [['ΔH', `CH₄ 1 mol あたり ${f(CH4.dHc, 0)} kJ`], ["炭素の行き着く先", 'CO₂']] },
  incomplete: { text: "メタン分子2個と酸素分子3個だけ：炭素は一酸化炭素で止まる。", facts: () => [['released', `CH₄ 1 mol あたり ${f(M.Q_CO, 0)} kJ`], ["炭素の行き着く先", 'CO']] },
  heatOut: { text: "燃やしたメタン 1 mol あたりで描いた放出エネルギー：不完全燃焼では短い。", facts: () => [['complete', `${f(-CH4.dHc, 0)} kJ`], ["COへ", `${f(M.Q_CO, 0)} kJ`], ["すすへ", `${f(M.Q_SOOT, 0)} kJ`]] },
  sootC: { text: "オクタン 1 mol あたりすすとして残る炭素の物質量：O₂ が 4½ mol のときは8個すべて、8½ mol 以上では0。", facts: s => [['now', f(M.soot(x0(s)), 2)]] },
  coC: { text: "一酸化炭素の物質量：O₂ が 8½ mol 供給されたとき 8 でピークになる。", facts: s => [['now', f(M.co(x0(s)), 2)]] },
  co2C: { text: "二酸化炭素の物質量：O₂ が 8½ mol から増え、12½ で 8 に達する。完全燃焼。", facts: s => [['now', f(M.co2(x0(s)), 2)]] },
  oxMarker: { text: "オクタン 1 mol あたりに供給される酸素：4½ から 12½ まで動き、また戻る。", facts: s => [['O₂', `${f(x0(s), 2)} mol`], ["C, CO, CO₂", `${f(M.soot(x0(s)), 1)}、${f(M.co(x0(s)), 1)}、${f(M.co2(x0(s)), 1)} mol`]] },
  coal: { text: "石炭：沼地に埋もれた植物からできた。ほとんどが炭素。", facts: () => [["次の値として扱う", "炭素、ΔHc −394 kJ/mol"], ["比エネルギー", `${f(M.specE('c'))} MJ/kg`]] },
  oil: { text: "原油：海のプランクトンからできた炭化水素の混合物で、分留で分けられる。", facts: () => [["次の値として扱う", "オクタン、C₈H₁₈"], ["比エネルギー", `${f(M.specE('oct'))} MJ/kg`]] },
  gas: { text: "天然ガス：ほとんどがメタンで、しばしば石油とともに見つかる。", facts: () => [["次の値として扱う", "メタン、CH₄"], ["比エネルギー", `${f(M.specE('ch4'))} MJ/kg`]] },
  co2Bars: { text: "熱 1 メガジュールあたりに放出される CO₂ のグラム数：燃料 1 mol 中の炭素 × 44.01 g を、放出されるエネルギーで割る。", facts: () => M.FOSSIL.map(F => [F.name, `${f(M.co2PerMJ(F.key), 1)} g/MJ`]) },
  fuelDots: { text: "5つの燃料を、液体として、比エネルギー（横軸）とエネルギー密度（縦軸）で位置づけたもの。", facts: () => M.SCAT.map(k => [FU[k].name, `${f(M.specE(k))} MJ/kg、${f(M.densE(k))} MJ/L`]) },
  densLine: { text: "原点と燃料を通る直線：MJ/L = MJ/kg × kg/L なので、その傾きは燃料の密度。", facts: s => { const k = M.scatNow(M.tOf(s, 'energy')); return [['density', `${FU[k].rho} kg/L`]]; } },
  scatMarker: { text: "マーカーがいま置かれている燃料。", facts: s => { const k = M.scatNow(M.tOf(s, 'energy')); return [['fuel', `${FU[k].name}, ${FU[k].f.replace(/<\/?sub>/g, '')}`], ['ΔHc', `${f(FU[k].dHc, 0)} kJ/mol`], ["比エネルギー", `${f(M.specE(k))} MJ/kg`], ["エネルギー密度", `${f(M.densE(k))} MJ/L（${FU[k].as}）`]]; } },
  plant: { text: "光合成：光エネルギーが、CO₂ と水からつくられたグルコースに貯えられる。", facts: () => [['equation', "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂"]] },
  fermenter: { text: "酵母による酸素なしの発酵：グルコースからエタノールへ。6個の炭素のうち2個を CO₂ として放出する。", facts: () => [['equation', "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂"]] },
  burner: { text: "エタノールを燃やすと、残りの4個の炭素が CO₂ として戻る。", facts: () => [['equation', "C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O"], ['ΔHc', `${f(ETH.dHc, 0)} kJ/mol`]] },
  carbons: { text: "サイクルをたどる6個の炭素原子。炭素が CO₂ に入っているときは赤い酸素が現れる。", facts: s => [['stage', M.BIO_STAGES[M.bioStage(M.tOf(s, 'bio'))]], ["取り込まれ、放出される", '6, 2 + 4']] },
  h2Cell: { text: "水素燃料電池：膜の両側に2つの電極。", facts: () => [["アノード (−)", "H₂ → 2H⁺ + 2e⁻"], ["カソード (+)", "O₂ + 4H⁺ + 4e⁻ → 2H₂O"]] },
  meohCell: { text: "直接メタノール形燃料電池：アノードにメタノールと水が入り、CO₂ が出る。", facts: () => [["アノード (−)", "CH₃OH + H₂O → CO₂ + 6H⁺ + 6e⁻"], ["カソード (+)", "1½O₂ + 6H⁺ + 6e⁻ → 3H₂O"]] },
  circuit: { text: "アノードで放出された電子は、外部回路を流れ、ランプを点灯させ、カソードへ向かう。", facts: () => [["H₂ あたり", `${M.E_PER.h2} e⁻`], ["CH₃OH あたり", `${M.E_PER.meoh} e⁻`]] },
  membrane: { text: "電解質：アノードからカソードへ H⁺ イオンを運び、電子は通さない。電子は回路をまわらなければならない。", facts: () => [['carries', "H⁺（酸性）、または逆向きの OH⁻（アルカリ性）"]] },
  fuelIn: { text: "燃料はアノードに、酸素はカソードに、電池が動く間ずっと連続的に届く。", facts: () => [] },
  products: { text: "水はカソードから出る。メタノール電池はアノードで CO₂ も出す。", facts: () => [["H₂ 1 kg あたりの水", `${f(M.H2O_PER_KG_H2, 2)} kg`]] },
};
