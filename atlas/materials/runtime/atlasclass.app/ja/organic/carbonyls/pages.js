// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const pct = M.pct;
const [HF, HA, HK] = M.HYD;

export const PAGES = [
  {
    kicker: "第9章", title: "アルデヒドとケトン", sub: "求核剤が C=O に出会う",
    body: `
      <p class="lede">カルボニル基 C=O は、有機化学で最も重要な官能基です。その炭素は電子に乏しく、平面の基の上からも下からも攻撃を受けます。</p>
      <p>図は基本の動きを示しています。求核剤（ここではヒドリド）がアセトンの炭素に付加し、C=O の π 電子が酸素に移ります。そのあと酸が、その O に H を与えます。</p>
      <p>この章では、カルボニル基そのもの、ヒドリド、有機金属化合物、シアン化物イオンによる求核付加、水とアルコールの可逆的な付加、アミンからのイミン、そして C=O を C=C に変えるウィッティヒ反応を扱います。</p>`,
    cam: { target: [ST.attack, 0.4, 0], az: 0, el: 8, dist: 26 }, lit: 'nu', look: {}, scene: 'attack',
    fig: "ヒドリドがアセトンに付加する",
  },
  {
    kicker: '9.1', title: "カルボニル基", sub: "極性があり、平面で、攻撃を受けやすい",
    body: `
      <p class="lede">アルデヒドは、鎖の末端に C=O をもちます（RCHO）。ケトンは、2つの炭素の間にもちます（R<sub>2</sub>C=O）。</p>
      <p>カルボニル炭素は sp² で、3本の σ 結合は約 120° で同一平面にあり、上下に π 結合があります。酸素は結合電子を自分のほうに引き寄せ、O が δ−、C が δ+ になります。C<sup>+</sup>–O<sup>−</sup> という共鳴構造も同じことを表しています。</p>
      <p>そのため、この炭素は<b>求電子剤</b>であり、求核剤が付加します。酸素は2組の非共有電子対をもち、弱い塩基性を示します。酸がプロトン化すると、炭素はさらに求電子性が高くなります。</p>
      <p><b>アルデヒドはケトンより速く反応します</b>。理由は2つあります。立体的には、H はアルキル基より小さいので、炭素に近づきやすいからです。電子的には、アルキル基は電子密度を与えて δ+ を和らげますが、アルデヒドにはそれが1つ、ケトンには2つあるからです。</p>`,
    cam: { target: [ST.polar, 0.4, 0], az: 0, el: 8, dist: 20 }, lit: 'acetoneq', look: {}, scene: 'polar',
    fig: "極性のある C=O",
  },
  {
    kicker: '9.2', title: "求核付加", sub: "ヒドリド、グリニャール試薬、シアン化物イオン",
    body: `
      <p class="lede">求核剤は、面の上か下から、C=O 結合に対して約 ${M.ANGLE}° の角度でカルボニル炭素に近づき、空の π* 軌道に入ります。結合ができると、π 電子は O に移ります。炭素は sp³ になり、<b>四面体のアルコキシド</b>ができます。そのあと酸が O をプロトン化します。</p>
      <ul>
        <li><b>ヒドリド</b>（NaBH<sub>4</sub> または LiAlH<sub>4</sub>）は、アルデヒドを第一級アルコールに、ケトンを第二級アルコールに還元します。</li>
        <li><b>グリニャール試薬</b> RMgBr は炭素鎖を付加します。ホルムアルデヒドからは第一級アルコール、ほかのアルデヒドからは第二級、ケトンからは第三級アルコールができます。強い塩基なので、水やアルコールを避けなければなりません。</li>
        <li><b>シアン化物イオン</b>（少量の塩基とともに HCN）は<b>シアノヒドリン</b>、つまり1つの炭素に OH と CN がついたものを与えます。</li>
      </ul>
      <p>強塩基性の求核剤（H<sup>−</sup>、R<sup>−</sup>）は不可逆的に付加します。弱い求核剤（水、アルコール、CN<sup>−</sup>）は可逆的に付加し、平衡がどちらに偏るかはカルボニル化合物しだいです。</p>
      <p>平面の C=O は、上からも下からも同じように攻撃を受けられます。そのため、キラルなものが誘導しない限り、新しい立体中心はラセミ混合物としてできます。</p>`,
    cam: { target: [ST.attack, 0.4, 0], az: 0, el: 8, dist: 26 }, lit: 'hydride', look: {}, scene: 'attack',
    fig: "付加、そしてプロトン化",
  },
  {
    kicker: '9.3', title: "水和物とアセタール", sub: "水とアルコールは可逆的に付加する",
    body: `
      <p class="lede">水は C=O に付加して<b>水和物</b>（gem-ジオール、1つの炭素に OH が2つ）をつくります。酸または塩基が触媒です。平衡定数が、どこまで進むかを示します。</p>
      <div class="eq">${tex(String.raw`K = \frac{[\text{hydrate}]}{[\text{carbonyl}]}`)}</div>
      <p>ホルムアルデヒドは K が約 ${HF.K.toLocaleString('en-US')}、水和物は ${pct(HF.K)}%。アセトアルデヒドは K が約 ${HA.K.toFixed(0)}、およそ半分。アセトンは K が約 ${HK.K}、${pct(HK.K)}%。この順序は反応性の順序、つまりアルデヒドがケトンより上という順序と同じです。</p>
      <p><b>アルコール</b>も同じように付加します。1分子のアルコールが付加するとヘミアセタールになりますが、たいてい不安定です。酸と2つ目のアルコール（またはジオール）があると、OH がプロトン化されて水として脱離し、2つ目の OR が付加します。<b>アセタール</b>、つまり1つの炭素に OR が2つついたものです。</p>
      <p>どの段階も可逆です。水を除くとアセタールの生成が進み、水と酸を加えると逆戻りします。アセタールは塩基、ヒドリド、グリニャール試薬に対して安定なので、ケトンをアセタールにしておくと、分子のほかの部分が反応する間<b>保護</b>され、そのあと酸の水溶液で元に戻せます。</p>`,
    cam: { target: [ST.hydrate, 0.2, 0], az: 0, el: 6, dist: 32 }, lit: 'thisk', look: {}, scene: 'hydrate',
    fig: "水がどれだけ付加するか",
  },
  {
    kicker: '9.4', title: "イミンとエナミン", sub: "アミンが付加し、そのあと水が脱離する",
    body: `
      <p class="lede">第一級アミン RNH<sub>2</sub> が C=O に付加し、その付加生成物（カルビノールアミン）が水を失って<b>イミン</b> C=NR になります。図のイミンは、アセトンとメチルアミンからできたものです。</p>
      <p>速度は pH に依存し、pH ${M.BEST_PH} 付近で最大になります。OH をプロトン化して水として脱離させるために、酸が必要です。しかし酸が多すぎると、アミンがアンモニウムイオンになり、求核剤ではなくなります。最適な速度は、この折り合いの点にあります（曲線は模式図です）。</p>
      <p>第二級アミン R<sub>2</sub>NH は、N に失える2つ目の H がないので、最後の段階では隣の炭素から H を取ります。できるのは<b>エナミン</b> C=C–NR<sub>2</sub> です。</p>
      <p>多くの酵素は、イミンを使ってカルボニル化合物をつかまえます。リシン側鎖との C=N が、基質をその場に保持します。</p>`,
    cam: { target: [ST.imine, -1.2, 0], az: 0, el: 6, dist: 30 }, lit: 'rate', look: {}, scene: 'imine',
    fig: "イミンの生成と pH",
  },
  {
    kicker: '9.5', title: "ウィッティヒ反応", sub: "C=O が C=C になる",
    body: `
      <p class="lede"><b>リンイリド</b>（Ph<sub>3</sub>P=CH<sub>2</sub> など）は、正電荷をもつリンの隣に求核性の炭素をもちます。これがアルデヒドまたはケトンに付加し、O は P と結合します。</p>
      <p>できた四員環（オキサホスフェタン）は、アルケンとトリフェニルホスフィンオキシド Ph<sub>3</sub>P=O に分かれます。きわめて強い P=O 結合が、この反応を進める力です。</p>
      <p>C=C は、C=O があったまさにその位置にできます。アセトンと Ph<sub>3</sub>P=CH<sub>2</sub> からは 2-メチルプロペンができます。シクロヘキサノンからはメチレンシクロヘキサンだけが得られます。グリニャール試薬を付加してから水を脱離させると、アルケンの混合物になってしまいます。</p>
      <p>イリドは、トリフェニルホスフィンとハロゲン化アルキルから（SN2）つくり、そのあと強塩基で P の隣の H を取り除いて得ます。</p>`,
    cam: { target: [ST.wittig, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'swap', look: {}, scene: 'wittig',
    fig: "ウィッティヒ反応",
  },
];

const pol = s => M.POLAR[M.plAt(M.tOf(s, 'polar')).i];
export const PLATES = {
  ...Object.fromEntries(M.POLAR.flatMap(p => [
    [p.key, { text: `${p.name[0].toUpperCase() + p.name.slice(1)}: ${p.kind}.`, facts: () => [["C=O の角度", "約 120°、平面"]] }],
    [`${p.key}q`, { text: "結合の極性：酸素が δ−（赤）、炭素が δ+（青）。", facts: s => [['carbonyl', pol(s).name]] }],
    [`${p.key}p`, { text: "π 結合の p 軌道。面の上下にあり、求核剤が攻撃する場所。", facts: () => [] }],
  ])),
  hydride: { text: "アセトンとヒドリド。H⁻（赤）がカルボニル C（青）に付加し、O が π 電子対を受け取る。", facts: s => [['now', M.ADD.states[Math.round(M.addAt(M.tOf(s, 'attack')).u)]], ['approach', `約${M.ANGLE}°`]] },
  nu: { text: "2本の矢印：求核剤の電子対が C へ、π 電子対が O へ。", facts: () => [] },
  logk: { text: "3種類のカルボニル化合物の水和定数（対数目盛）。", facts: () => M.HYD.map(h => [h.name, `水和物 ${pct(h.K)}%`]) },
  thisk: { text: "上で光っているカルボニル化合物の水和定数。", facts: s => { const h = M.HYD[M.hyAt(M.tOf(s, 'hydrate')).i]; return [['carbonyl', h.name], ['K', `${h.K}`]]; } },
  ...Object.fromEntries(M.HYD.map((h, k) => [`h${k}`, { text: `${h.name[0].toUpperCase() + h.name.slice(1)}.`, facts: () => [["平衡での水和物", `${pct(h.K)}%`]] }])),
  imine: { text: "N-メチル-2-プロパンイミン：アセトンの O を N–CH₃ に置き換えたもの（N は赤）。", facts: () => [['bond', 'C=N']] },
  rate: { text: "pH に対するイミンの生成速度：模式図、4.5 付近で最大。", facts: () => [["最適な pH", `${M.BEST_PH}`]] },
  ketone: { text: "アセトン。その O（赤）はリンとともに離れる。", facts: () => [] },
  alkene: { text: "2-メチルプロペン：アセトンの O があった位置にイリドの CH₂（青）。", facts: () => [] },
  swap: { text: "ウィッティヒ反応：Ph₃P=CH₂ が CH₂ を O と交換する。", facts: () => [['by-product', 'Ph₃P=O']] },
};
