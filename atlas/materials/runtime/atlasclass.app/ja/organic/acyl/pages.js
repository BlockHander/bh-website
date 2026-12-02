// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const L = M.LADDER;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "第10章", title: "カルボン酸とその誘導体", sub: "付加して、脱離する",
    body: `
      <p class="lede">酸塩化物、酸無水物、エステル、アミドはどれも、脱離できる基がついた C=O をもっています。そのため求核剤のふるまいが変わります。求核剤はまず付加し、そのあと C=O が戻って、その基を押し出します。</p>
      <p>図で確かめましょう。メトキシドが塩化アセチルに付加して四面体中間体ができ、塩化物イオンが離れます。生成物はエステルの酢酸メチルです。</p>
      <p>この章では、カルボン酸そのもの、反応性の順序、付加–脱離機構、エステルのつくり方、そして序列の最下位にあるアミドとニトリルを扱います。</p>`,
    cam: { target: [ST.tetra, -0.8, 0], az: 0, el: 8, dist: 34 }, lit: 'arrows', look: {}, scene: 'tetra',
    fig: "メトキシドが塩化物イオンに置き換わる",
  },
  {
    kicker: '10.1', title: "カルボン酸", sub: "C=O についた OH",
    body: `
      <p class="lede">カルボン酸 RCO<sub>2</sub>H は、アルコールよりはるかに強い酸です。酢酸の pKa は ${M.ACID.pKa}、エタノールは約 ${M.ACID.ethanolPKa} です。</p>
      <p>理由は陰イオンにあります。カルボキシラート RCO<sub>2</sub><sup>−</sup> では、負電荷が共鳴によって2つの酸素に均等に分かれます。アルコキシドでは1つの酸素にとどまります。</p>
      <p>pH 7 では、酢酸の99%以上がイオン化しています（${(100 * M.ionized(7)).toFixed(1)}%）。細胞内の酸が、酢酸イオン、ピルビン酸イオン、乳酸イオンのように陰イオンの名前で呼ばれるのはそのためです。</p>
      <p>カルボン酸は<b>2本の水素結合</b>で対になります。それぞれ、O–H が相手分子の C=O と結びつきます。酢酸の沸点が ${M.ACID.bp} °C と、モル質量から予想されるよりずっと高いのはこのためです。</p>`,
    cam: { target: [ST.dimer, -0.4, 0], az: 0, el: 6, dist: 24 }, lit: 'hbonds', look: {}, scene: 'dimer',
    fig: "酢酸の二量体",
  },
  {
    kicker: '10.2', title: "誘導体とその順序", sub: "脱離基がよいほど、速い",
    body: `
      <p class="lede">どの誘導体も RC(=O)–Y の形をしています。Y<sup>−</sup> が弱い塩基であるほど脱離しやすく、その共役酸の pKa は低くなります。</p>
      <ul>
        ${L.map(l => `<li><b>${cap(l.cls)}</b>（${l.name}）：${l.lg} として脱離。${l.acid} の pKa は ${l.pKa}。</li>`).join('\n        ')}
      </ul>
      <p>だから酸塩化物の反応が最も速く、アミドが最も遅くなります。反応性の高い誘導体は、反応性の低いものに直接変えられますが、逆はできません。酸塩化物にアルコールを作用させるとエステル、アンモニアを作用させるとアミドになります。</p>`,
    cam: { target: [ST.ladder, -0.6, 0], az: 0, el: 6, dist: 40 }, lit: 'thisone', look: {}, scene: 'ladder',
    fig: "反応性の序列",
  },
  {
    kicker: '10.3', title: "付加、そして脱離", sub: "求核アシル置換",
    body: `
      <p class="lede">求核剤は、ケトンと同じようにカルボニル炭素に付加します。π 電子対が O に移り、炭素は<b>四面体中間体</b>になります。</p>
      <p>ケトンはここで止まります。ここでは炭素に脱離できる基がついているので、O<sup>−</sup> が電子対を押し戻し、C=O が再生して Y<sup>−</sup> が出ていきます。Nu が Y に置き換わります。</p>
      <div class="eq">${tex(String.raw`\text{RCOY} + \text{Nu}^- \to \text{RCONu} + \text{Y}^-`)}</div>
      <p>2段階で、山が2つ、その間に中間体があります。よく見る例は次のとおりです。</p>
      <ul>
        <li><b>加水分解：</b>水を作用させると酸が得られます。エステルには酸か塩基が必要で、アミドは長時間の加熱が必要です。</li>
        <li><b>けん化：</b>NaOH はエステルをカルボキシラートとアルコールに変えます。酸がすぐに脱プロトンされるので、不可逆です。</li>
        <li><b>還元：</b>LiAlH<sub>4</sub> はエステルを第一級アルコールに、アミドをアミンに変えます。</li>
      </ul>`,
    cam: { target: [ST.tetra, -0.8, 0], az: 0, el: 8, dist: 34 }, lit: 'profile', look: {}, scene: 'tetra',
    fig: "2段階、1つの中間体",
  },
  {
    kicker: '10.4', title: "フィッシャーのエステル化", sub: "酸とアルコール、そして平衡",
    body: `
      <p class="lede">カルボン酸とアルコールを酸触媒とともに加熱すると、エステルと水ができます。触媒が C=O をプロトン化するので、弱い求核剤でも付加できます。</p>
      <p>どの段階も可逆で、平衡定数は ${M.FISCHER.K} に近い値です。それぞれ1当量ずつだと、酸のうちエステルになるのは約 ${(100 * M.esterYield(1)).toFixed(0)}% だけです。</p>
      <div class="eq">${tex(String.raw`K = \frac{[\text{ester}][\text{H}_2\text{O}]}{[\text{acid}][\text{alcohol}]}`)}</div>
      <p>もっと収率を上げるには、ルシャトリエの原理を使います。アルコールを大過剰にするか、生じる水を取り除きます。アルコールが10当量なら、約 ${(100 * M.esterYield(10)).toFixed(0)}% がエステルになります。グラフは K = ${M.FISCHER.K} ちょうどとして描いています。</p>
      <p>果物の香りはエステルによるものです。逆反応の酸触媒加水分解は、同じ機構を、たくさんの水の中で逆向きにたどったものです。</p>`,
    cam: { target: [ST.fischer, -0.6, 0], az: 0, el: 6, dist: 32 }, lit: 'yield', look: {}, scene: 'fischer',
    fig: "アルコールが多いほど、エステルが多い",
  },
  {
    kicker: '10.5', title: "アミドとニトリル", sub: "最も反応性が低い",
    body: `
      <p class="lede">アミドでは、N の非共有電子対が C=O と共有されています。ある共鳴構造では、C と N の間が二重結合になり、O に負電荷がのります。</p>
      <p>これには3つの結果があります。C–N 結合が部分的に二重結合の性質をもつので、この部分は平面で、自由に回転しません。N の電子対はふさがっているので、塩基性を示しません。そしてカルボニル炭素は、すべての誘導体の中で最も求電子性が低くなります。</p>
      <p>タンパク質がアミド結合（ペプチド結合）でつながっているのは、この安定性のおかげです。酵素がなくても、水中で何年ももちます。</p>
      <p><b>ニトリル</b> R–C≡N は、酸と同じ酸化段階にあります。酸または塩基で加水分解すると（アミドを経て）カルボン酸になり、LiAlH<sub>4</sub> で還元すると第一級アミンになります。</p>`,
    cam: { target: [ST.amide, -0.4, 0], az: 0, el: 6, dist: 22 }, lit: 'share', look: {}, scene: 'amide',
    fig: "アセトアミドの共有された電子対",
  },
];

export const PLATES = {
  acyl: { text: "塩化アセチルとメトキシド。メトキシドの O（赤）が付加し、Cl（青）が脱離する。", facts: s => [['now', M.AE.states[Math.round(M.aeAt(M.tOf(s, 'tetra')).u)]]] },
  arrows: { text: "まず求核剤の電子対が C へ、π 電子対が O へ。次に O の電子対が戻り、C–Cl の電子対が出ていく。", facts: () => [] },
  profile: { text: "反応に沿った自由エネルギー（模式図）：山が2つ、その間に四面体中間体。", facts: () => [['steps', '2']] },
  dimer: { text: "向かい合って結びついた2つの酢酸分子。", facts: () => [["沸点", `${M.ACID.bp} °C`]] },
  hbonds: { text: "2本の水素結合（赤）。それぞれ O–H が相手の C=O と結びつく。", facts: () => [["酢酸の pKa", `${M.ACID.pKa}`]] },
  ...Object.fromEntries(L.map(l => [l.key === 'acetylchloride' ? 'chloride' : l.key, { text: `${cap(l.name)}、${/^[aeiou]/.test(l.cls) ? 'an' : 'a'} ${l.cls}。脱離基は青。`, facts: () => [["脱離する形", l.lg], [`${l.acid} pKa`, `${l.pKa}`]] }])),
  pka: { text: "各脱離基の共役酸の pKa。低いほど弱い塩基で、よい脱離基。", facts: () => L.map(l => [l.acid, `${l.pKa}`]) },
  thisone: { text: "左で点灯している誘導体。", facts: s => { const { i, j, u } = M.ldAt(M.tOf(s, 'ladder')), l = L[u < 0.5 ? i : j]; return [['derivative', l.name], ['pKa', `${l.pKa}`]]; } },
  ester: { text: "酢酸エチル。酢酸とエタノールのエステル。", facts: () => [] },
  yield: { text: `平衡で酸がエステルになる割合（K = ${M.FISCHER.K}）と、アルコールの当量の関係。`, facts: s => { const n = M.nAt(M.tOf(s, 'fischer')); return [['alcohol', `${n.toFixed(1)} equivalents`], ['ester', `${(100 * M.esterYield(n)).toFixed(0)}%`]]; } },
  amide: { text: "アセトアミド：平面で、C–N は部分的に二重結合。", facts: () => [] },
  share: { text: "N の非共有電子対（青）が、共鳴に合わせて O（赤）のほうへ動く。", facts: () => [['C–N', "部分的に二重結合"]] },
};
