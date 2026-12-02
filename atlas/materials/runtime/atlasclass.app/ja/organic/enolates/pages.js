// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const [CY, AC] = M.ENOL;
// by position in M.PKA (0 2,4-pentanedione, 1 ethyl acetoacetate, 2 diethyl malonate, 3 acetaldehyde, 4 acetone,
// 5 ethyl acetate), not by name: the names are translated on the localized pages
const pk = i => M.PKA[i].pKa;
const B = M.BASES;

export const PAGES = [
  {
    kicker: "第11章", title: "エノールとエノラート", sub: "C=O の隣の炭素",
    body: `
      <p class="lede">ここまでは、カルボニル炭素が攻撃の標的でした。この章の主役はその隣、<b>α 炭素</b>です。そこの H は弱い酸性を示し、それを取り除くと、α 炭素は求核剤になります。</p>
      <p>図は最も有名な結果、アルドール反応を示しています。1分子のアセトアルデヒドがエノラートとなって、もう1分子に付加します。2つの小さな分子が、新しい C–C 結合をもつ1つの大きな分子になります。</p>
      <p>この章では、エノール、α 水素の酸性度、アルキル化、アルドール反応、そしてクライゼン縮合とそれでできる 1,3-ジカルボニル化合物を扱います。</p>`,
    cam: { target: [ST.aldol, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'aldol', look: {}, scene: 'aldol',
    fig: "2つのアルデヒドが1つになる",
  },
  {
    kicker: '11.1', title: "ケト–エノール互変異性", sub: "H が移動し、C=O が C=C になる",
    body: `
      <p class="lede">α 水素をもつカルボニル化合物は、その<b>エノール</b>と平衡にあります。H が酸素に移り、C=O が OH のついた C=C になった形です。</p>
      <p>この2つの形は<b>互変異性体</b>で、すばやく互いに変わる構造異性体です。共鳴構造ではありません。実際に原子が動くからです。酸または塩基が変化の触媒になります。</p>
      <p>単純なケトンでは、ケト形が圧倒的に有利です。シクロヘキサノンのエノールは約 ${CY.pct}% にすぎません。1,3-ジカルボニル化合物は違います。2,4-ペンタンジオンは ${AC.pct}% がエノールです。C=C がもう一方の C=O と共役し、OH の水素がそれと水素結合をつくるからです。</p>
      <p>ごく微量のエノールでも重要です。エノールの C=C は電子に富み、α 炭素で求電子剤と反応するからです。酸触媒による α-ハロゲン化（酢酸中の Br<sub>2</sub>）は、この経路で進みます。</p>`,
    cam: { target: [ST.taut, 0.2, 0], az: 0, el: 6, dist: 26 }, lit: 'shift', look: {}, scene: 'taut',
    fig: "アセトンとそのエノール",
  },
  {
    kicker: '11.2', title: "α 水素の酸性度", sub: "エノラートイオン",
    body: `
      <p class="lede">α 水素を取り除くと<b>エノラート</b>ができます。その負電荷は共鳴によって α 炭素と酸素に分かれ、そのためこの C–H は酸性を示します。</p>
      <p>α 水素の pKa は、アセトアルデヒドで約 ${pk(3)}、アセトンで ${pk(4)}、エステルで約 ${pk(5)} です。2つの C=O にはさまれた H は、はるかに強い酸です。2,4-ペンタンジオンで ${pk(0)}、アセト酢酸エチルで ${pk(1)}、マロン酸ジエチルで ${pk(2)} です。そこでは、電荷が2つの酸素に広がります。</p>
      <p>どの塩基を使うでしょうか。水酸化物イオン（水、pKa ${B.water}）やエトキシド（エタノール、${B.ethanol}）では、単純なケトンのエノラートはわずかしかできません。リチウムジイソプロピルアミド <b>LDA</b>（その酸の pKa は ${B.diisopropylamine}）なら、完全に取り除けます。</p>
      <div class="eq">${tex(String.raw`K = 10^{\,\text{p}K_a(\text{base's acid}) - \text{p}K_a(\text{C–H})}`)}</div>`,
    cam: { target: [ST.acid, -1.4, 0], az: 0, el: 6, dist: 44 }, lit: 'thisone', look: {}, scene: 'acid',
    fig: "α H はどれくらい酸性か",
  },
  {
    kicker: '11.3', title: "エノラートのアルキル化", sub: "SN2 による新しい C–C 結合",
    body: `
      <p class="lede">エノラートには、C と O という2つの求核性の端があります。ハロゲン化アルキルとは、SN2 反応でほぼ必ず炭素で結合します。</p>
      <p>ふつうの手順は、THF 中の LDA でエノラートを完全につくり、そのあとメチルまたは第一級のハロゲン化アルキルを加えます。第二級や第三級のハロゲン化物は、どの SN2 でもそうであるように失敗します。エノラートは強塩基なので、かわりに脱離が起こるからです。</p>
      <p>非対称なケトンでは、LDA は、置換の少ない、立体障害の小さい側から H を最も速く取り除きます。</p>
      <p>塩基性条件では、ハロゲンが α 炭素に何度も付加します。ハロゲンが1つつくごとに、次の H がより酸性になるからです。ハロゲンが過剰で NaOH のもとにあるメチルケトンは最後まで進み、<b>ハロホルム反応</b>でカルボキシラートと CHX<sub>3</sub> ができます。</p>`,
    cam: { target: [ST.acid - 5.6, 0.6, 0], az: 0, el: 6, dist: 18 }, lit: 'ends', look: {}, scene: 'acid',
    fig: "エノラートの2つの端",
  },
  {
    kicker: '11.4', title: "アルドール反応", sub: "エノラートがカルボニルに付加する",
    body: `
      <p class="lede">少量の塩基があると、アルデヒドの一部がエノラートになり、そのエノラートが、まだアルデヒドのままの分子の C=O に付加します。生成物は β 炭素に OH をもちます。β-ヒドロキシアルデヒド、つまり<b>アルドール</b>です。</p>
      <p>アセトアルデヒドからは 3-ヒドロキシブタナールができます。新しい結合は、一方の分子の α 炭素と、もう一方のカルボニル炭素をつなぎます。</p>
      <p>この付加は可逆です。たいていのアルデヒドではアルドールが有利で、たいていのケトンでは出発物質のケトンが有利です。ケトンの C=O のほうが込み合っているからです。</p>
      <p>酸または塩基の存在下で加熱すると水が脱離して、α,β-不飽和カルボニル化合物（ここでは 2-ブテナール）になります。その C=C は C=O と共役しているので、脱水は、不利なアルドールでさえ先へ進めます。アルドール反応に脱水が続いたものが<b>アルドール縮合</b>です。</p>`,
    cam: { target: [ST.aldol, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'aldol', look: {}, scene: 'aldol',
    fig: "アルドール、そして水が脱離する",
  },
  {
    kicker: '11.5', title: "クライゼン縮合", sub: "と 1,3-ジカルボニル化合物",
    body: `
      <p class="lede">アルドールのエステル版です。エステルのエノラートが2つ目のエステルの C=O に付加し、四面体中間体がアルコキシドを放出します。酢酸エチル2分子とナトリウムエトキシドからは、β-ケトエステルの<b>アセト酢酸エチル</b>ができます。</p>
      <p>生成物の CH<sub>2</sub> は2つの C=O にはさまれている（pKa ${pk(1)}）ので、エトキシド（エタノール、${B.ethanol}）はその H をほぼ完全に取り除きます。この最後の段階が平衡全体を先へ引っ張ります。酸で後処理すると、中性の生成物が戻ります。</p>
      <p>この酸性の CH<sub>2</sub> があるので、1,3-ジカルボニル化合物は役に立ちます。<b>アセト酢酸エステル合成</b>では、エトキシドがエノラートをつくり、ハロゲン化アルキルが C に付加し、そのあと加水分解して加熱すると CO<sub>2</sub> が失われ、メチルケトンが得られます。<b>マロン酸エステル合成</b>は、マロン酸ジエチルから同じことを行い、カルボン酸を与えます。</p>`,
    cam: { target: [ST.claisen, 0, 0], az: 0, el: 6, dist: 24 }, lit: 'spread', look: {}, scene: 'claisen',
    fig: "アセト酢酸エチル",
  },
];

export const PLATES = {
  acetone: { text: "アセトンがエノールになり、また戻る。", facts: s => [['now', M.TA.states[M.taAt(M.tOf(s, 'taut')) < 0.5 ? 0 : 1]]] },
  shift: { text: "H（赤）が α 炭素（青）から酸素へ移る。", facts: () => M.ENOL.map(e => [e.name, `エノール ${e.pct}%`]) },
  enolate: { text: "アセトンのエノラート、CH₂=C(O⁻)CH₃。", facts: () => [["アセトンの α-H の pKa", `${pk(4)}`]] },
  ends: { text: "その電荷は α 炭素（赤）と酸素（青）で共有される。", facts: () => [["アルキル化される位置", 'carbon']] },
  pkas: { text: "6つの化合物で最も酸性の強い α 水素の pKa。", facts: () => M.PKA.map(p => [p.name, `${p.pKa}`]) },
  thisone: { text: "上に挙げた化合物。", facts: s => { const { i, j, u } = M.pkAt(M.tOf(s, 'acid')), p = M.PKA[u < 0.5 ? i : j]; return [['compound', p.name], ['pKa', `${p.pKa}`]]; } },
  bases: { text: "各塩基の共役酸の pKa。塩基が H を完全に取り除けるのは、その線より下にある化合物からだけ。", facts: () => [['ethanol', `${B.ethanol}`], ['diisopropylamine', `${B.diisopropylamine}`]] },
  donor: { text: "求核剤としてのアセトアルデヒド：その α 炭素（赤）。", facts: () => [["α-H の pKa", `${pk(3)}`]] },
  acceptor: { text: "求電子剤としてのアセトアルデヒド：そのカルボニル炭素（青）。", facts: () => [] },
  aldol: { text: "3-ヒドロキシブタナール：新しい C–C 結合が赤と青をつなぐ。", facts: () => [['type', "β-ヒドロキシアルデヒド"]] },
  enal: { text: "アルドールが水を失ったあとの 2-ブテナール。", facts: () => [['type', "α,β-不飽和アルデヒド"]] },
  ketoester: { text: "クライゼン縮合でできたアセト酢酸エチル。2つの酸性 H は赤。", facts: () => [['pKa', `${pk(1)}`]] },
  spread: { text: "エノラートの電荷は、α 炭素（赤）と2つの酸素（青）で共有される。", facts: () => [] },
};
