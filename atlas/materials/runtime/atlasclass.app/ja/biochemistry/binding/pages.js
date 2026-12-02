// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const pc = x => `${Math.round(x * 100)}%`;
const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const O = M.O2;
const hbL = M.thHb(O.lungs), hbT = M.thHb(O.tissue), hbE = M.thHb(O.exercise), mbL = M.thMb(O.lungs), mbT = M.thMb(O.tissue);
const p50low = M.p50pH(M.BOHR.pH1), hbTlow = M.thHb(O.tissue, p50low);
const fetT = M.thHb(O.tissue, M.FETAL), fetL = M.thHb(O.lungs, M.FETAL);
const K = M.KD.Kd, L4 = 4 * K;

export const PAGES = [
  {
    kicker: "第2章", title: "タンパク質の機能", sub: "サブユニットごとに酸素と結合する",
    body: `
      <p class="lede">タンパク質の働きの多くは結合から始まります。分子が部位にはまり、タンパク質はそれを保持し、動かし、あるいは変化させます。酸素輸送は、結合を最もわかりやすく示す例です。</p>
      <p>図は、酸素分圧が上がるにつれて、酸素と結合する2種類のタンパク質がどれだけ満たされるかを示しています。<b>ミオグロビン</b>（青）は筋肉で酸素を貯蔵し、1本の鎖に1個のヘムをもちます。<b>ヘモグロビン</b>（赤）は赤血球で酸素を運び、4本の鎖がそれぞれヘムをもち、サブユニットどうしが互いに情報をやり取りします。</p>
      <p>この情報のやり取りがヘモグロビンに S 字曲線を与え、その S 字のおかげで、肺で酸素を受け取り、組織でその多くを手放すことができます。</p>
      <p>この章では、考え方を順に積み上げます。結合部位1つと解離定数、部位が1つだけのタンパク質がうまく酸素を届けられない理由、4つのサブユニットが低親和性と高親和性の状態を切り替えるしくみ、協同性の測り方、そして酸、CO<sub>2</sub>、BPG、一酸化炭素、さらにアミノ酸1個の変化が、いずれもこの切り替えを通して働くことです。</p>`,
    cam: { target: [ST.curves, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'hb', look: {}, scene: 'curves',
    fig: "酸素と結合する2つの方法",
  },
  {
    kicker: '2.1', title: "結合部位1つ", sub: "解離定数と双曲線",
    body: `
      <p class="lede">タンパク質 P はリガンド L と可逆的に結合します：P + L ⇌ PL。平衡では、解離定数 <i>K</i><sub>d</sub> が3つの濃度を関係づけます。</p>
      <div class="eq">${tex(String.raw`K_d = \frac{[\mathrm{P}][\mathrm{L}]}{[\mathrm{PL}]}, \qquad \theta = \frac{[\mathrm{PL}]}{[\mathrm{P}]+[\mathrm{PL}]} = \frac{[\mathrm{L}]}{[\mathrm{L}] + K_d}`)}</div>
      <p><i>θ</i>（シータ）は、結合部位のうち満たされている割合です。[L] = <i>K</i><sub>d</sub> のとき <i>θ</i> = ½ になります。つまり、<b><i>K</i><sub>d</sub> は結合部位の半分が満たされるリガンド濃度</b>です。<i>K</i><sub>d</sub> が小さいほど、結合は強く（親和性は高く）なります。</p>
      <p>この曲線は<b>双曲線</b>です。最初は急に上がり、結合部位が尽きるにつれて平らになります。半分満たされた状態から 90% 満たされるまでには <i>K</i><sub>d</sub> の9倍の濃度が必要で、最後の数か所は非常に高い [L] でしか満たされません。</p>
      <p><b>例題。</b>図のタンパク質（仮想）は <i>K</i><sub>d</sub> = ${K} µM です。[L] = ${L4} µM のとき、<i>θ</i> = ${L4}/(${L4} + ${K}) = ${f2(M.theta(L4, K))} で、結合部位の ${pc(M.theta(L4, K))} が満たされています。</p>
      <p>O<sub>2</sub> のような気体では、濃度を分圧 <i>p</i>O<sub>2</sub> で表し、半飽和になる圧力を P<sub>50</sub> と呼びます。</p>`,
    cam: { target: [ST.kd, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'kd', look: {}, scene: 'kd',
    fig: "1つの部位が満たされる",
  },
  {
    kicker: '2.2', title: "酸素を貯蔵し、運ぶ", sub: "双曲線では酸素を届けられない理由",
    body: `
      <p class="lede">運搬体は、酸素が豊富な場所で結合し、乏しい場所で放出しなければなりません。双曲線の曲線をもつ1つの結合部位では、どちらか一方しかできません。</p>
      <p>肺では <i>p</i>O<sub>2</sub> は約 ${O.lungs} torr（${f1(O.lungs * M.TORR_KPA)} kPa）、安静時の組織では約 ${O.tissue} torr、激しく働く筋肉では ${O.exercise} まで下がることがあります。</p>
      <table class="data">
        <tr><th></th><th>P<sub>50</sub>（torr）</th><th>肺での <i>θ</i></th><th>組織での <i>θ</i></th><th>放出量</th></tr>
        <tr><td>ミオグロビン</td><td>${O.mbP50}</td><td>${pc(mbL)}</td><td>${pc(mbT)}</td><td>${pc(mbL - mbT)}</td></tr>
        <tr><td>ヘモグロビン</td><td>${O.hbP50}</td><td>${pc(hbL)}</td><td>${pc(hbT)}</td><td>${pc(hbL - hbT)}</td></tr>
      </table>
      <p>ミオグロビンは非常に強く結合するので、組織でもほぼ満たされたままで、ほとんど酸素を届けません。それは役割に合っています。筋細胞の内部に酸素の貯えを保ち、筋肉が極度に酸素不足になったときだけ放出するのです。</p>
      <p>ヘモグロビンの曲線は<b>シグモイド</b>（S 字）で、組織と肺の間の範囲で最も急になります。肺を出るときは ${pc(hbL)} 満たされ、安静時の組織で酸素の ${pc(hbL - hbT)} を手放します。働く筋肉では ${O.exercise} torr で、満たされているのは ${pc(hbE)} だけなので、${pc(hbL - hbE)} を届けます。曲線の急な部分が、需要に自動的に応えるのです。</p>`,
    cam: { target: [ST.curves, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'delivered', look: {}, scene: 'curves',
    fig: "ミオグロビンとヘモグロビン",
  },
  {
    kicker: '2.3', title: "協同性", sub: "4つのサブユニット、2つの状態",
    body: `
      <p class="lede">ヘモグロビンの4つのサブユニットは、2つの形の間を一緒に切り替わります。1つのヘムに酸素が結合すると、ほかのヘムが結合しやすくなります。これが<b>正の協同性</b>です。</p>
      <p>ヘモグロビンは、2本のα鎖（${M.HB.alpha} 残基）と2本のβ鎖（${M.HB.beta}）からなる四量体で、2つのαβ二量体として並んでいます。各鎖はミオグロビンのように折りたたまれ、ヘムをもちます。ヘムはポルフィリン環の中の Fe<sup>2+</sup> イオンで、O<sub>2</sub> を1分子結合します。</p>
      <ul>
        <li><b>T 状態</b>（緊張型）は親和性が低い状態です。サブユニット間の塩橋で安定化され、酸素が結合していないときに優勢です。</li>
        <li><b>R 状態</b>（弛緩型）は親和性が高い状態です。O<sub>2</sub> が結合すると、鉄が環の平面内に移動し、ヒスチジンとそのヘリックスを引き寄せます。これが T 状態の塩橋にひずみを与え、一方のαβ二量体がもう一方に対して約 15° 回転し、四量体全体が R へ移ります。</li>
      </ul>
      <p>図では、1個目の O<sub>2</sub> は T 状態の分子に結合しにくく、2個目と3個目が結合するにつれて二量体が回転し、すでに R になった残りのヘムは速く満たされます。酸素が離れるときは、逆のことが起こります。その結果、低い <i>p</i>O<sub>2</sub> では平らで、中間では急で、満たされる近くで再び平らになる曲線ができます。</p>
      <p>これを説明するモデルが2つあります。4つのサブユニットがすべて同時に切り替わる<b>協奏</b>（MWC）モデルと、各サブユニットが結合するときに変化して隣を押す<b>逐次</b>モデルです。ヘモグロビンの振る舞いは、完全ではないものの、おおむね協奏モデルの予測どおりです。</p>`,
    cam: { target: [ST.tr, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'dimer1', look: {}, scene: 'tr',
    fig: "酸素が結合すると T から R へ",
  },
  {
    kicker: '2.4', title: "協同性を測る", sub: "ヒルの式",
    body: `
      <p class="lede">ヒルの式は、シグモイドな結合曲線を、ヒル係数 <i>n</i><sub>H</sub> というもう1つの数だけで表し、直線に変換します。</p>
      <div class="eq">${tex(String.raw`\theta = \frac{p\mathrm{O_2}^{\,n_H}}{p\mathrm{O_2}^{\,n_H} + \mathrm{P_{50}}^{\,n_H}} \quad\Longrightarrow\quad \log\frac{\theta}{1-\theta} = n_H \log p\mathrm{O_2} - n_H \log \mathrm{P_{50}}`)}</div>
      <p>この形にプロットすると（<b>ヒルプロット</b>）、結合は傾き <i>n</i><sub>H</sub> の直線になり、log P<sub>50</sub> で0を横切ります。</p>
      <ul>
        <li><i>n</i><sub>H</sub> = 1：協同性なし、双曲線。ミオグロビン。</li>
        <li><i>n</i><sub>H</sub> &gt; 1：正の協同性。ヘモグロビンは約 ${O.n} です。</li>
        <li><i>n</i><sub>H</sub> &lt; 1：負の協同性。1個のリガンドが結合すると、次の結合が難しくなります。</li>
      </ul>
      <p><i>n</i><sub>H</sub> は結合部位の数（ヘモグロビンでは 4）を超えられません。4に達するのは、4つがすべて同時に結合する場合だけです。${O.n} は、強いが完全ではない協同性を意味します。実測のヘモグロビンのプロットは、タンパク質がほぼ完全に T 状態か R 状態にある両端で傾き 1 に曲がります。図では理想化したヒル直線を描いています。</p>
      <p><b>例題。</b><i>p</i>O<sub>2</sub> を10倍にすると、ヘモグロビンでは <i>θ</i>/(1 − <i>θ</i>) が 10<sup>${O.n}</sup> ≈ ${Math.round(10 ** O.n)} 倍になりますが、ミオグロビンでは 10 倍にしかなりません。</p>`,
    cam: { target: [ST.hill, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'hillHb', look: {}, scene: 'hill',
    fig: "ヒルプロット",
  },
  {
    kicker: '2.5', title: "曲線を調節する", sub: "H⁺、CO₂、BPG",
    body: `
      <p class="lede">ヘムではなく、ヘモグロビンの別の場所に結合する分子が、その曲線をずらします。これらは<b>アロステリック</b>調節因子で、いずれも T 状態を有利にします。</p>
      <p><b>ボーア効果。</b>働く組織は CO<sub>2</sub> と酸をつくります。H<sup>+</sup> がいくつかのヒスチジンをプロトン化し、それらが T 状態の塩橋をつくります。CO<sub>2</sub> は鎖のアミノ末端にカルバメートとして結合し、さらに塩橋を加えます。どちらも親和性を下げ、酸素が必要なまさにその場所で曲線を右へずらします。全血では、pH が1下がるごとに log P<sub>50</sub> が約 ${-M.BOHR.coef} 上がります。</p>
      <div class="eq">${tex(String.raw`\mathrm{P_{50}}(\mathrm{pH}\ ${M.BOHR.pH1}) = ${O.hbP50} \times 10^{${-M.BOHR.coef} \times ${f1(M.BOHR.pH0 - M.BOHR.pH1)}} = ${f1(p50low)}\ \text{torr}`)}</div>
      <p>${O.tissue} torr では、ヘモグロビンの飽和度は ${pc(hbT)} から ${pc(hbTlow)} に下がり、酸だけで酸素の ${pc(hbT - hbTlow)} が余分に放出されます。</p>
      <p><b>BPG。</b>2,3-ビスホスホグリセリン酸は、T 状態のヘモグロビンの中央の空洞、β鎖の間に結合し、その状態に固定します。BPG がないと、ヘモグロビンの P<sub>50</sub> は約 ${M.STRIPPED} torr で、結合が強すぎて何も届けられません。赤血球は高地では BPG を多くつくり、曲線をさらに右へずらします。</p>
      <p><b>胎児ヘモグロビン</b>は、β鎖の代わりにγ鎖をもちます。γ鎖は BPG との結合が弱いため、胎児の血液の P<sub>50</sub> は約 ${M.FETAL} torr で、母親の ${O.hbP50} より低くなります。${O.tissue} torr では、母親のヘモグロビンが ${pc(hbT)} 満たされるのに対し、胎児ヘモグロビンは ${pc(fetT)} 満たされ、酸素は胎盤を通って母親から胎児へ渡ります。</p>`,
    cam: { target: [ST.bohr, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'shifted', look: {}, scene: 'bohr',
    fig: "曲線が右へずれる",
  },
  {
    kicker: '2.6', title: "結合がうまくいかないとき", sub: "一酸化炭素と鎌状赤血球症",
    body: `
      <p class="lede">ヘモグロビンの機能は2つの状態とヘムに支えられているため、どちらかに小さな変化があっても大きな害が生じます。</p>
      <p><b>一酸化炭素</b>は、ヘムの鉄に O<sub>2</sub> の約 ${M.CO_X} 倍強く結合します。CO が結合したヘムは、四量体の残りを R 状態の側に押すので、残りのヘムは酸素を手放しにくくなります。CO を運ぶヘモグロビンは、運ぶ酸素が減るだけでなく、運んだ酸素も放出しにくくなり、曲線は左へずれて S 字を失います。</p>
      <p><b>鎌状赤血球症</b>は、β鎖の1か所の変化で起こります。残基 ${M.HB.sickle} のグルタミン酸（電荷をもつ）がバリン（無極性）に変わるのです。デオキシヘモグロビンでは、バリンが粘着性のある疎水性のパッチをつくり、隣の分子のくぼみにはまります。分子は長い繊維状につながり、赤血球を硬い鎌の形に曲げます。それが細い血管をふさぎ、早期に破壊されます。</p>
      <p>対立遺伝子を1コピーもつ保因者（鎌状赤血球形質）は、ほぼ健康で、重症のマラリアに抵抗性があります。この対立遺伝子がマラリアの多い地域で多く見られるのはそのためです。</p>
      <p>どちらの例も、この章の1つのテーマを示しています。タンパク質の機能は、その形と、その形が変わるしかたから生まれるということです。</p>`,
    cam: { target: [ST.tr, 0, 0], az: 20, el: 10, dist: 30 }, lit: 'dimer2', look: {}, scene: 'tr',
    fig: "ヘモグロビンの2つの二量体",
  },
];

export const PLATES = {
  hyper: { text: "リガンド濃度が上がるにつれて満たされる部位の割合：1に決して完全には届かない双曲線。", facts: s => { const L = M.kdL(s.c); return [['[L]', `${f1(L)} µM`], ['θ', f2(M.theta(L, K))]]; } },
  kd: { text: "Kd：曲線が半分満たされた点を横切る場所。Kd が小さいほど結合が強い。", facts: () => [["Kd（仮想）", `${K} µM`]] },
  proteins: { text: "タンパク質10分子。どの瞬間にも、その θ の割合の分子が部位にリガンドをもっている。", facts: s => [['filled', `10人中 ${Math.round(M.theta(M.kdL(s.c), K) * 10)}`]] },
  ligand: { text: "出入りするリガンド。結合は可逆的で、同じ分子がずっと結合したままではない。", facts: () => [] },
  mb: { text: "ミオグロビン：高親和性で双曲線。体内のどの酸素分圧でもほぼ満たされている。", facts: () => [['P50', `${O.mbP50} torr`], ["30 torr での θ", pc(mbT)]] },
  hb: { text: "ヘモグロビン：親和性はより低く、シグモイド。肺では満たされ、組織では約半分。", facts: () => [['P50', `${O.hbP50} torr`], ['nH', `${O.n}`], ["30 torr での θ", pc(hbT)]] },
  sites: { text: "重要な2つの圧力：酸素の多い肺と、酸素の乏しい組織。", facts: () => [['lungs', `${O.lungs} torr`], ["安静時の組織", `${O.tissue} torr`], ["働く筋肉", `${O.exercise} torr`]] },
  delivered: { text: "ヘモグロビンが1回の循環で放出する酸素：肺での θ から組織での θ を引いたもの。", facts: () => [['hemoglobin', pc(hbL - hbT)], ['myoglobin', pc(mbL - mbT)]] },
  dimer1: { text: "1つのαβ二量体。T から R への移行で、もう一方の二量体に対して約 15° 回転する。", facts: s => [["結合した O₂", `${M.bound(s.c)} / 4`], ['state', M.rState(s.c) > 0.5 ? 'R' : 'T']] },
  dimer2: { text: "もう1つのαβ二量体。鎌状赤血球のヘモグロビンでは、各β鎖の6番目がグルタミン酸ではなくバリン。", facts: () => [["α鎖", `${M.HB.alpha} residues`], ["β鎖", `${M.HB.beta} residues`]] },
  oxygen: { text: "O₂ は1つずつヘムの鉄に結合し、鉄は Fe²⁺ のまま。1つ結合するごとに、次が結合しやすくなる。", facts: s => [["現在結合中", `${M.bound(s.c)}`]] },
  hillMb: { text: "ヒルプロット上のミオグロビン：傾き 1。", facts: () => [['nH', '1']] },
  hillHb: { text: "ヒルプロット上のヘモグロビン：傾き nH、log P50 で0を横切る。", facts: () => [['nH', `${O.n}`], ["log P50", Math.log10(O.hbP50).toFixed(2)]] },
  ph74: { text: "動脈血のヘモグロビン、pH 7.4。", facts: () => [['P50', `${O.hbP50} torr`]] },
  shifted: { text: "pH が下がったときの同じヘモグロビン。H⁺ が T 状態を安定化するので、曲線は右へ滑る。", facts: s => { const pH = M.pHNow(s.c); return [['pH', f2(pH)], ['P50', `${f1(M.p50pH(pH))} torr`], ["30 torr での θ", pc(M.thHb(O.tissue, M.p50pH(pH)))]]; } },
  fetal: { text: "胎児ヘモグロビン（α₂γ₂）：BPG との結合が弱いので、母親のヘモグロビンより酸素を強く保持する。", facts: () => [['P50', `約 ${M.FETAL} torr`]] },
  tissueLine: { text: "安静時の組織。ずれが最も重要になる場所。", facts: () => [['pO₂', `${O.tissue} torr`]] },
};
