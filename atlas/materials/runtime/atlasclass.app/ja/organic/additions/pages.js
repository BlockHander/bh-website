// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const dH = k => M.HYDRO.find(h => h.key === k).dH;

export const PAGES = [
  {
    kicker: "第6章", title: "アルケンとアルキン", sub: "π 結合への付加",
    body: `
      <p class="lede">C=C 二重結合は σ 結合と π 結合からなり、π 電子は面の上下に張り出しています。電子を求める求電子剤は、そこを攻撃します。π 結合が切れて新しい σ 結合が2本できます。これが<b>付加</b>です。</p>
      <p>図は、HBr がプロペンに付加するようすです。H は一方の炭素に、Br はもう一方の炭素につきますが、どちらにつくかは偶然では決まりません。</p>
      <p>この章では、アルケンの安定性、HX と水の付加（H がその位置につく理由も）、ハロゲンの付加、片側の面からの付加、二重結合の切断、そしてアルキンの三重結合を扱います。</p>`,
    cam: { target: [ST.hbr, -0.6, 0], az: 0, el: 24, dist: 34 }, lit: 'arrows', look: {}, scene: 'hbr',
    fig: "HBr がプロペンに付加する",
  },
  {
    kicker: '6.1', title: "アルケンの安定性", sub: "水素化熱",
    body: `
      <p class="lede">C=C に H<sub>2</sub> を付加させると熱が出ます。同じアルカンに水素化されるアルケンは、どれも最後は同じエネルギーに行き着きます。だから放出される熱を比べれば、もとのアルケンの安定性がわかります。<b>熱が少ないほど、安定</b>です。</p>
      <p>棒グラフの値は kJ/mol で、エチレン ${dH('ethene')}、プロペン ${dH('propene')}、cis-2-ブテン ${dH('cisbutene')}、trans-2-ブテン ${dH('transbutene')}、三置換アルケン ${dH('trisub')}、四置換アルケン ${dH('tetrasub')} です。</p>
      <p><b>C=C 上のアルキル基が多いほど、安定。</b>アルキル基は sp² 炭素に電子密度を与え（超共役）、sp²–sp³ 結合は sp³–sp³ 結合より強いからです。</p>
      <p>2-ブテンでは、<b>trans が cis より</b>約 ${M.cisTrans()} kJ/mol 安定です。cis 異性体では、2つのメチル基が同じ側で込み合うためです。</p>
      <p>二重結合上のアルキル基の数で並べると、順序は次のとおりです。</p>
      <div class="eq">${tex(String.raw`\text{tetra} > \text{tri} > \text{di} > \text{mono} > \text{unsubstituted}`)}</div>`,
    cam: { target: [ST.heat, -0.4, 0], az: 0, el: 6, dist: 34 }, lit: 'this', look: {}, scene: 'heat',
    fig: "水素化熱",
  },
  {
    kicker: '6.2', title: "HX の付加", sub: "マルコフニコフ則",
    body: `
      <p class="lede">HBr、HCl、HI は2段階で付加します。π 電子が H<sup>+</sup> を受け取ってカルボカチオンができ、そこにハロゲン化物イオンが結合します。</p>
      <p><b>マルコフニコフ則。</b>H は、すでに H が多いほうのアルケン炭素につくので、ハロゲンはより多く置換された炭素につきます。プロペンからは、1-ブロモプロパンではなく 2-ブロモプロパンができます。</p>
      <p><b>理由。</b>CH<sub>2</sub> 側に H がつくと<b>第二級</b>カルボカチオンが残り、中央の炭素につくと<b>第一級</b>が残ります。第二級カチオンのほうが安定で、ハモンドの仮説により、それをつくる段階の障壁は低くなります（エネルギー図：黒が第二級、青が第一級）。</p>
      <p>現代的な言い方では、求電子剤は、より安定なカルボカチオンができるように付加します。</p>
      <p><b>転位</b>は SN1 と同じようにここでも起こります。ヒドリドやメチルの移動で最初のカチオンがより安定なカチオンに変わると、生成物の一部は移動後のカチオンから生じます。</p>
      <p><b>例外。</b>過酸化物の存在下の HBr は、ラジカル連鎖によって逆向き（逆マルコフニコフ）に付加します。Br 原子が先に付加するからです。</p>`,
    cam: { target: [ST.hbr, -0.8, 0], az: 0, el: 24, dist: 34 }, lit: 'paths', look: {}, scene: 'hbr',
    fig: "HBr のマルコフニコフ付加",
  },
  {
    kicker: '6.3', title: "水の付加", sub: "アルコールへの3つの経路",
    body: `
      <p class="lede">アルケンに水を付加させるとアルコールができます。標準的な方法は3つあり、OH がつく位置と、炭素骨格が転位しうるかどうかが違います。</p>
      <ul>
        <li><b>酸触媒による水和</b>（H<sub>2</sub>O、H<sub>2</sub>SO<sub>4</sub>）：カルボカチオンを経るのでマルコフニコフ則に従い、転位が起こることもあります。</li>
        <li><b>オキシ水銀化–脱水銀化</b>（Hg(OAc)<sub>2</sub>、H<sub>2</sub>O、続いて NaBH<sub>4</sub>）：自由なカルボカチオンではなく、橋かけ構造のメルクリニウムイオンを経ます。マルコフニコフ則に従い、転位は起こりません。</li>
        <li><b>ヒドロホウ素化–酸化</b>（BH<sub>3</sub>、続いて H<sub>2</sub>O<sub>2</sub>、NaOH）：B と H が同じ面から一緒に付加し（<b>シン</b>）、B は立体障害の小さいほうの炭素につきます。酸化で B のあった場所に、同じ立体配置で OH が入ります。<b>逆マルコフニコフ</b>です。</li>
      </ul>
      <p>プロペンからは、はじめの2つが 2-プロパノールを、ヒドロホウ素化が 1-プロパノールを与えます。</p>`,
    cam: { target: [ST.hyd, 0, 0], az: 0, el: 6, dist: 37 }, lit: 'routes', look: {}, scene: 'hyd',
    fig: "マルコフニコフ型か、そうでないか",
  },
  {
    kicker: '6.4', title: "ハロゲンの付加", sub: "ブロモニウムイオンとアンチ付加",
    body: `
      <p class="lede">Br<sub>2</sub> と Cl<sub>2</sub> は C=C に付加して 1,2-ジハロゲン化物をつくります。Br<sub>2</sub> が近づくと、π 電子が押し込まれ、一方の Br が結合し、もう一方は Br<sup>−</sup> として離れます。</p>
      <p>結合した臭素は2つの炭素にまたがります。開いたカルボカチオンではなく、三員環の<b>ブロモニウムイオン</b>です。かつての二重結合の片側の面をおおいます。</p>
      <p>次に臭化物イオンが、SN2 のように<b>反対側の面</b>から炭素を攻撃して環を開きます。2つの Br は反対の面に入ります。これが<b>アンチ付加</b>です。シクロヘキセンからは trans-1,2-ジブロモシクロヘキサンだけができます。</p>
      <p><b>水中</b>では、大過剰に存在する溶媒が、臭化物イオンのかわりにブロモニウムイオンを開きます。できるのは<b>ハロヒドリン</b>で、Br と OH はアンチの関係にあり、OH はより多く置換された炭素につきます（その炭素のほうが正電荷を多くもつからです）。</p>`,
    cam: { target: [ST.br2, 1.0, 0], az: 24, el: 14, dist: 31 }, lit: 'ethylene', look: {}, scene: 'br2',
    fig: "Br₂ のアンチ付加",
  },
  {
    kicker: '6.5', title: "シン付加と切断", sub: "水素化、エポキシド、ジオール、オゾン分解",
    body: `
      <p class="lede">試薬によっては、2つの新しい基を同じ面から付加させます。これが<b>シン付加</b>です。</p>
      <ul>
        <li><b>水素化</b>（Pd、Pt、Ni を用いた H<sub>2</sub>）：金属が表面で H<sub>2</sub> を H 原子に分け、アルケンはその上に平らに乗って、下から両方の H を受け取ります。</li>
        <li><b>エポキシ化</b>（mCPBA などの過酸）：C=C に O が1つ付加して三員環ができます。エポキシドを水と酸で開くと、アンチのジオールが得られます。</li>
        <li><b>ジヒドロキシ化</b>（OsO<sub>4</sub>、続いて NaHSO<sub>3</sub>）：環状のオスミウム酸エステルを経て、2つの OH がシンに入ります。</li>
      </ul>
      <p><b>オゾン分解</b>は二重結合を完全に切ります。O<sub>3</sub> のあと、穏やかな還元剤（Zn または (CH<sub>3</sub>)<sub>2</sub>S）で処理すると、アルケンの各炭素が C=O になります。2-メチル-2-ブテンからは、アセトンとアセトアルデヒドが得られます。できたカルボニル化合物から逆にたどれば、二重結合がどこにあったかがわかります。</p>`,
    cam: { target: [ST.h2, 0.6, 0], az: 20, el: 16, dist: 28 }, lit: 'metal', look: {}, scene: 'h2',
    fig: "金属表面での水素化",
  },
  {
    kicker: '6.6', title: "アルキン", sub: "2本の π 結合と、酸性の H",
    body: `
      <p class="lede">C≡C 三重結合は、1本の σ 結合と2本の π 結合からなり、両方の炭素は sp 混成で直線形です。アルキンは、アルケンが行う付加の多くを、しばしば2回行います。</p>
      <p><b>還元を途中で止める。</b><b>リンドラー触媒</b>（鉛とキノリンで被毒した Pd）上の H<sub>2</sub> は、H<sub>2</sub> を1分子シン付加して <b>cis</b> アルケンを与えます。<b>液体アンモニア中のナトリウム</b>は、電子、プロトン、電子、プロトンの順に付加し、中間体は基どうしが離れた形に落ち着きます。得られるのは <b>trans</b> アルケンです。ふつうの Pd と H<sub>2</sub> では、アルカンまで進みます。</p>
      <p><b>水和</b>（H<sub>2</sub>O、H<sub>2</sub>SO<sub>4</sub>、HgSO<sub>4</sub>）ではエノールができ、これがケトンになります。末端アルキンからはメチルケトンが得られます。</p>
      <p><b>末端アルキンは酸です。</b>≡C–H の pKa は約 ${M.ALKYNE.pKa.ethyne} で、アルケンの C–H の ${M.ALKYNE.pKa.ethene} と比べて小さい値です。電子対を保持する sp 軌道は s 性が半分で、原子核に近いからです。NaNH<sub>2</sub>（アンモニアの pKa は ${M.ALKYNE.pKa.ammonia}）がこの H を取り除き、生じたアセチリドイオンは求核剤として、第一級ハロゲン化アルキルと SN2 で新しい C–C 結合をつくります。</p>`,
    cam: { target: [ST.alkyne, 0, 0], az: 0, el: 6, dist: 37 }, lit: 'reduce', look: {}, scene: 'alkyne',
    fig: "アルキンから cis または trans アルケンへ",
  },
];

const hbrU = s => M.hbrAt(M.tOf(s, 'hbr')).u;
export const PLATES = {
  bars: { text: "各アルケンに H₂ が付加するときに放出される熱。どれも最後はアルカンになるので、熱が少ないほどアルケンがもともと低いエネルギーにあった、つまり安定だったことになる。", facts: () => M.HYDRO.filter((_, k) => k % 2 === 0).map(h => [h.name, `${h.dH} kJ/mol`]) },
  this: { text: "上に示したアルケンと、その水素化熱。", facts: s => { const k = M.heatAt(M.tOf(s, 'heat')).i; return [['alkene', M.HYDRO[k].name], ['ΔH', `${M.HYDRO[k].dH} kJ/mol`]]; } },
  ...Object.fromEntries(M.HYDRO.map(h => [h.key, { text: `${h.name[0].toUpperCase() + h.name.slice(1)}、二重結合上のアルキル基の数（炭素は赤）：${h.subs}。`, facts: () => [["水素化熱", `${h.dH} kJ/mol`]] }])),
  hbr: { text: "プロペンと HBr。H（赤）は CH₂ 側に付加し、Br（青）は中央の炭素につく。", facts: s => [['now', M.HBR.states[Math.round(hbrU(s))]], ['product', '2-bromopropane']] },
  cation: { text: "第二級カルボカチオンと、その空の p 軌道。2つのアルキル基が安定化する。", facts: () => [['type', "第二級（2°）"]] },
  arrows: { text: "1本目の矢印：π 電子対が HBr からプロトンを受け取る。2本目：臭化物イオンの電子対がカチオンに結合する。", facts: () => [['steps', '2']] },
  paths: { text: "2つの経路のエネルギー：第二級カチオンを経る経路（黒）と第一級カチオンを経る経路（青）。低いほうの経路が選ばれる。", facts: () => [["速い経路", "2° カチオン経由"]] },
  alkene: { text: "プロペン：二重結合（青）に水が付加する。", facts: () => [] },
  markov: { text: "2-プロパノール：OH はより多く置換された炭素につく。酸触媒による水和またはオキシ水銀化で得られる。", facts: () => [['rule', "マルコフニコフ則"]] },
  boron: { text: "1-プロパノール：OH は末端の炭素につく。ヒドロホウ素化–酸化で得られる。", facts: () => [['rule', 'non-Markovnikov'], ['stereo', 'syn']] },
  routes: { text: "どの経路でどのアルコールができるか。矢印は上で挙げた経路を示す。", facts: s => { const k = M.hydAt(M.tOf(s, 'hyd')).i, h = M.HYDRATION[k]; return [['route', h.name], ['reagents', h.reagent], ['rearranges', h.rearranges ? 'can' : 'no']]; } },
  ethylene: { text: "エチレンと Br₂。1つ目の Br（赤）は2つの炭素にまたがり、2つ目は臭化物イオン（青）として離れ、下から戻ってくる。", facts: s => [['now', M.BR2.states[Math.round(M.br2At(M.tOf(s, 'br2')).u)]]] },
  attack: { text: "臭化物イオンは、橋かけの Br と反対側の面から炭素を攻撃し、環を開く。", facts: () => [['addition', 'anti']] },
  metal: { text: "触媒の表面。H₂ から分かれた H 原子を保持している。", facts: () => [['metals', "Pd、Pt、Ni"]] },
  ethane: { text: "エチレンは平らに乗り、金属側から2つの H（赤）を受け取って、エタンとして離れる。", facts: s => [['now', M.H2.states[Math.round(M.h2At(M.tOf(s, 'h2')).u)]], ['addition', 'syn']] },
  yne: { text: "2-ブチン。2つの sp 炭素（赤）とその隣の原子は一直線上にある。", facts: () => [['bonds', "1 σ + 2 π"]] },
  lindlar: { text: "リンドラー触媒上の H₂ から生じる cis-2-ブテン：2つの H は同じ面から付加する。", facts: () => [['E/Z', 'Z']] },
  dissolving: { text: "液体アンモニア中のナトリウムから生じる trans-2-ブテン。", facts: () => [['E/Z', 'E']] },
  reduce: { text: "同じアルキンの2通りの還元：cis アルケンと trans アルケンへ。", facts: () => [] },
};
