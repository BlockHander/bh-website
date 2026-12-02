// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const sgn = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const Y = M.YIELD, P = M.PO;
const CYC = { target: [ST.cycle, 0, 0], az: 0, el: 4, dist: 36 };

export const PAGES = [
  {
    kicker: "第5章", title: "クエン酸回路", sub: "炭素2個が入り、CO₂ 2分子が出る",
    body: `
      <p class="lede">解糖系では、グルコースのエネルギーの大部分がピルビン酸に残ります。ミトコンドリアのマトリックスにあるクエン酸回路がその仕事を仕上げます。炭素2個のアセチル基を酸化して2分子の CO<sub>2</sub> にし、電子を運搬体に載せるのです。</p>
      <p>図がその回路です。アセチル基（赤い炭素）が炭素4個の<b>オキサロ酢酸</b>と結合し、炭素6個のクエン酸ができます。8段階後には、炭素2個が CO<sub>2</sub> として出ていき、オキサロ酢酸が戻って、次のアセチル基を迎える準備が整います。この間に回路は ${Y.nadh} 個の NADH、${Y.fadh2} 個の FADH<sub>2</sub>、${Y.gtp} 個の GTP をつくります。</p>
      <p>この回路は、1937年に解明したハンス・クレブスにちなんで<b>クレブス回路</b>と呼ばれ、クエン酸がもつ3つのカルボキシ基にちなんで<b>トリカルボン酸（TCA）回路</b>とも呼ばれます。</p>
      <p>この章では、ピルビン酸からアセチル CoA、8段階の反応、回路のエネルギー収支と調節を順にたどり、最後に脂肪を扱います。脂肪は、回路に炭素2個ずつを供給するもう1つの燃料です。</p>`,
    cam: CYC, lit: 'carbons', look: { ctl: 0 }, scene: 'cycle',
    fig: "回路の1回転",
  },
  {
    kicker: '5.1', title: "ピルビン酸からアセチル CoA へ", sub: "ピルビン酸デヒドロゲナーゼ複合体",
    body: `
      <p class="lede">ピルビン酸はミトコンドリアに入って酸化されます。カルボキシ基が CO<sub>2</sub> として離れ、残りの炭素2個は補酵素 A に結合します。</p>
      <div class="eq">${tex(String.raw`\text{pyruvate} + \text{CoA-SH} + \mathrm{NAD^+} \rightarrow \text{acetyl-CoA} + \mathrm{CO_2} + \mathrm{NADH}, \quad \Delta G'^\circ = ${M.PDH.dG0}\ \text{kJ/mol}`)}</div>
      <p><b>ピルビン酸デヒドロゲナーゼ複合体</b>は3種類の酵素が、それぞれ多数のコピーで1つの粒子に組み上がったものです。E1 が CO<sub>2</sub> を取り除き、E2 がアセチル基を CoA に移し、E3 が電子を NAD<sup>+</sup> に渡します。中間体は複合体から離れることはなく、E2 の長くて柔軟なリポイルアームが、それを1つの活性部位から次へと運びます。</p>
      <table class="data">
        <tr><th>補因子</th><th>由来するビタミン</th><th>使う酵素</th></tr>
        ${M.COFACTORS.map(([c, v, e]) => `<tr><td>${c}</td><td>${v || '—'}</td><td>${e}</td></tr>`).join('')}
      </table>
      <p>チアミン（ビタミン B<sub>1</sub>）が不足すると、この段階が損なわれます。その結果起こる<b>脚気</b>は、まず神経と心臓を侵します。脳はほぼ完全にグルコースで動いているからです。</p>
      <p>この段階は不可逆です。動物はアセチル CoA をピルビン酸に戻せないので、炭素がすべてアセチル CoA として入ってくる脂肪酸からは、グルコースをつくれません。</p>`,
    cam: { target: [ST.pdh + 0.6, 0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'complex', look: { ctl: 0 }, scene: 'pdh',
    fig: "ピルビン酸が炭素を1個失う",
  },
  {
    kicker: '5.2', title: "8つの段階", sub: "縮合、再配置、酸化、再生",
    body: `
      <p class="lede">回路の計画は単純です。炭素6個の酸をつくり、2回の酸化で炭素2個を CO<sub>2</sub> として取り除き、残った炭素4個の分子から、さらに2回の酸化でオキサロ酢酸を再生します。</p>
      <table class="data">
        <tr><th>段階</th><th>酵素</th><th>生成物</th><th>放出するもの</th></tr>
        ${M.CYCLE.map((s, k) => `<tr><td>${k + 1}</td><td>${s[2]}</td><td>${M.CYCLE[(k + 1) % M.CYCLE.length][0]}</td><td>${/acetyl/.test(s[4]) ? '' : s[4]}</td></tr>`).join('')}
      </table>
      <ul>
        <li><b>段階1</b>はアセチル CoA とオキサロ酢酸を縮合させます。チオエステルの加水分解によって、強く進みやすくなります。</li>
        <li><b>段階2</b>は、ヒドロキシ基を酸化できる炭素へ移します。</li>
        <li><b>段階3と4</b>は<b>酸化的脱炭酸</b>で、それぞれ CO<sub>2</sub> と NADH を放出します。α-ケトグルタル酸デヒドロゲナーゼは、同じ補因子を使い、ピルビン酸デヒドロゲナーゼ複合体とまったく同じように働きます。</li>
        <li><b>段階5</b>はスクシニル CoA のチオエステルのエネルギーを使って GTP（または ATP）をつくります。基質レベルのリン酸化です。</li>
        <li><b>段階6から8</b>はコハク酸をオキサロ酢酸に戻します。FADH<sub>2</sub> をつくる酸化、水和、NADH をつくる酸化です。コハク酸デヒドロゲナーゼは、回路の酵素で唯一、内膜に結合しており、呼吸鎖の複合体 II でもあります。</li>
      </ul>`,
    cam: CYC, lit: 'outputs', look: { ctl: 0 }, scene: 'cycle',
    fig: "8つの段階をたどる",
  },
  {
    kicker: '5.3', title: "1回転で得られるもの", sub: "そして炭素の行方",
    body: `
      <p class="lede">回路自体は ATP をほとんどつくりません。生成物は電子で、NADH と FADH<sub>2</sub> によって呼吸鎖に運ばれ、そこで細胞がつくる ATP の大部分に相当します。</p>
      <div class="eq">${tex(String.raw`\text{acetyl-CoA} + 3\,\mathrm{NAD^+} + \mathrm{FAD} + \mathrm{GDP} + \mathrm{P_i} + 2\,\mathrm{H_2O} \rightarrow 2\,\mathrm{CO_2} + \text{CoA} + 3\,\mathrm{NADH} + \mathrm{FADH_2} + \mathrm{GTP} + 3\,\mathrm{H^+}`)}</div>
      <p><b>例題。</b>酸化的リン酸化では、NADH 1分子は約 ${P.nadh} ATP、FADH<sub>2</sub> 1分子は約 ${P.fadh2} ATP に相当します（第6章）。1回転の価値は ${Y.nadh} × ${P.nadh} + ${Y.fadh2} × ${P.fadh2} + ${Y.gtp} = ${M.atpPerAcetyl} ATP です。グルコース1分子からはアセチル CoA が2分子できるので、回路はグルコースあたり ${2 * M.atpPerAcetyl} ATP に相当し、解糖系の 2 を上回ります。</p>
      <p><b>炭素を追う。</b>段階3と4で CO<sub>2</sub> として出ていく2つの炭素は、いま入ってきた2つではありません。図では、アセチル基の炭素（赤）はその回転を生き残り、CO<sub>2</sub> はオキサロ酢酸の炭素（黒）から出ます。アセチル基の炭素が失われるのは、あとの回転になってからです。何回転もするうちに、アセチル CoA のすべての炭素が酸化されますが、1回の回転でアセチル CoA からオキサロ酢酸ができることはありません。</p>
      <p>回路はオキサロ酢酸を戻すので、少量のオキサロ酢酸でどんな量のアセチル CoA も処理できます。つまり、<b>触媒的</b>です。生合成のために抜き取られた中間体（α-ケトグルタル酸からグルタミン酸、オキサロ酢酸からアスパラギン酸、スクシニル CoA からヘム）は補充しなければなりません。これは5.5ページで扱います。</p>`,
    cam: CYC, lit: 'carbons', look: { ctl: 0 }, scene: 'cycle',
    fig: "アセチル基の炭素はその回転を生き残る",
  },
  {
    kicker: '5.4', title: "回路のエネルギー収支", sub: "1つの上り坂の段階を、次の段階が引っ張る",
    body: `
      <p class="lede">ほとんどの段階は下り坂ですが、最後のリンゴ酸からオキサロ酢酸への段階は、標準状態では大きな上り坂です。それでも回路は回り続けます。</p>
      <table class="data">
        <tr><th>段階</th><th>酵素</th><th>Δ<i>G</i>′°（kJ/mol）</th></tr>
        ${M.CYCLE.map((s, k) => `<tr><td>${k + 1}</td><td>${s[2]}</td><td>${sgn(s[3])}</td></tr>`).join('')}
      </table>
      <p>段階8のリンゴ酸デヒドロゲナーゼの Δ<i>G</i>′° は ${sgn(M.CYCLE[7][3])} kJ/mol です。細胞内でこれが前に進むのは、段階1のクエン酸シンターゼが、オキサロ酢酸ができるそばから除いていくためで、その Δ<i>G</i>′° は ${sgn(M.CYCLE[0][3])} kJ/mol です。ミトコンドリア内のオキサロ酢酸の濃度はマイクロモル未満にとどまるので、段階8の <i>RT</i> ln <i>Q</i> は大きな負の値になります。</p>
      <p>これは一般的な規則です。経路の各段階が標準状態で進みやすい必要はなく、細胞内での実際の Δ<i>G</i> が負であればよいのです。それは生成物を取り去ることで実現できます。</p>
      <p>1回転では、Δ<i>G</i>′° の合計は ${f1(M.sumDG0)} kJ/mol になります（アコニターゼの2つの部分段階は、まとめて段階2と数えます）。大きなエネルギー放出は、実質的に不可逆な3つの段階で起こり、回路の調節が行われるのもそこです。</p>`,
    cam: { target: [ST.dg, 0.6, 0], az: 0, el: 4, dist: 36 }, lit: 'pair', look: { ctl: 0 }, scene: 'dg',
    fig: "各段階の ΔG°′",
  },
  {
    kicker: '5.5', title: "調節と補充", sub: "調節される段階とアナプレロティック反応",
    body: `
      <p class="lede">回路は、呼吸鎖が NADH を受け取れる速さでしか回りません。不可逆な段階で絞られ、中間体が取り出されると補充されます。</p>
      <ul>
        <li><b>ピルビン酸デヒドロゲナーゼ</b>（回路への入口）は、生成物であるアセチル CoA と NADH、そして ATP によって阻害されます。また、PDH キナーゼによるリン酸化でも不活性化されます。このキナーゼは同じ信号で活性化されます。働く筋肉で Ca<sup>2+</sup> によって活性化される PDH ホスファターゼが、再び活性化します。</li>
        <li><b>クエン酸シンターゼ</b>は、NADH、スクシニル CoA、そしてクエン酸自身によって阻害されます。</li>
        <li><b>イソクエン酸デヒドロゲナーゼ</b>は、ADP と Ca<sup>2+</sup> で活性化され、ATP で阻害されます。</li>
        <li><b>α-ケトグルタル酸デヒドロゲナーゼ</b>は、生成物であるスクシニル CoA と NADH で阻害され、Ca<sup>2+</sup> で活性化されます。</li>
      </ul>
      <p>その論理はこうです。NADH/NAD<sup>+</sup> 比や ATP/ADP 比が高いと、細胞にはエネルギーがあるので、回路は遅くなります。筋収縮の信号である Ca<sup>2+</sup> は、ATP が減る前に回路を速めます。</p>
      <p><b>アナプレロシス</b>（「満たす」こと）。最も重要な補充反応は<b>ピルビン酸カルボキシラーゼ</b>によるもので、ピルビン酸 + CO<sub>2</sub> + ATP → オキサロ酢酸です。アセチル CoA がこれを活性化するので、結合相手のオキサロ酢酸が足りずにアセチル基が積み上がると、細胞はオキサロ酢酸をさらにつくります。</p>`,
    cam: CYC, lit: 'control', look: { ctl: 1 }, scene: 'cycle',
    fig: "調節される段階",
  },
  {
    kicker: '5.6', title: "脂肪が回路に燃料を供給する", sub: "β酸化、炭素2個ずつ",
    body: `
      <p class="lede">脂肪酸は、体で最もエネルギーの豊富な燃料です。ミトコンドリアで炭素2個ずつのアセチル CoA に切られ、1回ごとに FADH<sub>2</sub> と NADH も1分子ずつできます。</p>
      <p>脂肪酸はまず細胞質基質で CoA チオエステルに<b>活性化</b>されます。その代償は2つのリン酸無水物結合（ATP → AMP + PP<sub>i</sub>）で、カルニチンシャトルによってマトリックスに運ばれます。その後、<b>β酸化</b>の1回ごとに4段階が進みます。酸化（FADH<sub>2</sub>）、水和、2回目の酸化（NADH）、そして CoA によるチオール開裂で、アセチル CoA を切り出し、炭素が2個短い鎖を残します。</p>
      <p><b>例題：パルミチン酸</b>（炭素 ${M.PALM.n} 個）。${M.rounds} 回転で ${M.rounds + 1} 分子のアセチル CoA に切られます（最後の回転で2つできます）。</p>
      <table class="data">
        <tr><th></th><th>個数</th><th>1個あたりの ATP</th><th>ATP</th></tr>
        <tr><td>FADH<sub>2</sub></td><td>${M.rounds}</td><td>${P.fadh2}</td><td>${M.rounds * P.fadh2}</td></tr>
        <tr><td>NADH</td><td>${M.rounds}</td><td>${P.nadh}</td><td>${M.rounds * P.nadh}</td></tr>
        <tr><td>アセチル CoA（回路を通って）</td><td>${M.rounds + 1}</td><td>${M.atpPerAcetyl}</td><td>${(M.rounds + 1) * M.atpPerAcetyl}</td></tr>
        <tr><td>活性化</td><td></td><td></td><td>−${M.ACTIVATION}</td></tr>
        <tr><th>合計</th><td></td><td></td><th>${M.palmATP}</th></tr>
      </table>
      <p>パルミチン酸（モル質量 256 g/mol）からは ${M.palmATP} ATP、グルコース（180 g/mol）からは約 32 ATP が得られます。1グラムあたりでは、脂肪は糖の約 ${f1((M.palmATP / 256) / (32 / 180))} 倍の ATP をもたらし、しかも水なしで貯蔵されます。</p>`,
    cam: { target: [ST.beta, 0, 0], az: 0, el: 6, dist: 32 }, lit: 'acetylcoa', look: { ctl: 0 }, scene: 'beta',
    fig: "8個に切られるパルミチン酸",
  },
];

export const PLATES = {
  pyruvate: { text: "解糖系で生じたピルビン酸。カルボキシ炭素は CO₂ として離れ、残りの2つの炭素がアセチル基（赤）になる。", facts: () => [['carbons', '3']] },
  coa: { text: "補酵素 A：チオールで終わる長い運搬体。アセチル基は高エネルギーのチオエステルとして、その上に乗る。", facts: () => [["由来するビタミン", "パントテン酸（B₅）"]] },
  complex: { text: "ピルビン酸デヒドロゲナーゼ複合体：E1、E2、E3 と5つの補因子が、中間体を部位から部位へ渡していく。", facts: () => [['ΔG°′', `${M.PDH.dG0} kJ/mol`]] },
  nad: { text: "NAD⁺ はピルビン酸から取り除かれた2個の電子を受け取り、NADH になる。", facts: () => [] },
  co2: { text: "グルコースの分解で、初めて完全に酸化される炭素。", facts: () => [] },
  stations: { text: "8つの中間体。段階1で使われたオキサロ酢酸は、段階8で再びつくられる。", facts: () => M.CYCLE.map(s => [s[0], `${s[1]} C`]) },
  carbons: { text: "回る炭素骨格。赤：この回転のアセチル CoA に由来する2つの炭素。黒：オキサロ酢酸の4つの炭素のうち、2つは CO₂ として離れる。", facts: s => { const k = Math.min(Math.floor(M.cycAt(s.c)), 7); return [['now', M.CYCLE[k][0]], ["次の段階", M.CYCLE[k][2]]]; } },
  outputs: { text: "1回転あたり：2 CO₂（段階3、4）、3 NADH（段階3、4、8）、1 FADH₂（段階6）、1 GTP（段階5）。", facts: () => [['worth', `${M.atpPerAcetyl} ATP`]] },
  control: { text: "回路内で平衡から遠い3つの段階。それぞれ細胞のエネルギー状態によって調節される。", facts: () => M.CONTROL.map(k => [`step ${k + 1}`, M.CYCLE[k][2]]) },
  pair: { text: "クエン酸シンターゼ（段階1）とリンゴ酸デヒドロゲナーゼ（段階8）。前者の大きな落差が、上り坂の後者を引っ張る。", facts: () => [["段階1", `${M.CYCLE[0][3]} kJ/mol`], ["段階8", `+${M.CYCLE[7][3]} kJ/mol`]] },
  steps: { text: "そのほかの段階と、その標準自由エネルギー変化。", facts: () => [["全ビットの合計", `${f1(M.sumDG0)} kJ/mol`]] },
  chain: { text: "パルミトイル CoA：CoA 側の末端から、1回転ごとに炭素2個ずつ短くなる。", facts: s => [["完了した回転数", `${M.palmDone(s.c)} of ${M.rounds}`], ["残りの炭素", `${Math.max(M.PALM.n - 2 * M.palmDone(s.c), 0)}`]] },
  acetylcoa: { text: "切り出されたアセチル CoA。それぞれクエン酸回路を巡る。", facts: () => [["パルミチン酸から", `${M.rounds + 1}`]] },
  carriers: { text: "1回転ごとに FADH₂ と NADH が1分子ずつ、呼吸鎖へ。", facts: () => [["パルミチン酸1分子あたり", `${M.rounds} each`], ["ATP 合計", `${M.palmATP}`]] },
};
