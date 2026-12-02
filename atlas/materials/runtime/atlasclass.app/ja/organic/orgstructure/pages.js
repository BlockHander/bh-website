// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const sgn = x => x > 0 ? `+${x}` : x < 0 ? `−${-x}` : '0';
const H = k => M.HYB.find(h => h.key === k);
const B = k => M.BP.find(b => b.key === k);

export const PAGES = [
  {
    kicker: "第1章", title: "構造と結合", sub: "炭素を4通りに描く",
    body: `
      <p class="lede">有機化学は、炭素化合物の化学です。炭素は結合を4本つくり、炭素どうしでも、ほかの原子とも同じように結合するので、どんな大きさの鎖、枝、環でもつくれます。</p>
      <p>分子の大部分は、炭素と水素の骨格で、ほとんど何もしません。反応するのは<b>官能基</b>の部分です。二重結合、酸素、窒素、ハロゲンなどがそれにあたります。同じ官能基をもつ分子は同じように反応するので、この講義は官能基ごとに組み立てられています。</p>
      <p>図では、${M.GROUPS.length} 個の小さな分子を順に見ます。それぞれの官能基は赤い雲の中にあります。</p>
      <p>この章では、有機分子の描き方、炭素の結合がその向きを向く理由、形式電荷と共鳴（曲がった矢印の最初の使い道）、官能基、そして沸点を決める分子間力を扱います。</p>`,
    cam: { target: [ST.groups, 0.3, 0], az: 12, el: 8, dist: 22 }, lit: 'group', look: {}, scene: 'groups',
    fig: "官能基を、1分子ずつ",
  },
  {
    kicker: '1.1', title: "有機分子の描き方", sub: "ルイス構造、短縮構造式、骨格構造",
    body: `
      <p class="lede">有機分子は大きすぎて、毎回すべての原子を描くことはできません。化学者は炭素骨格を描き、水素は読み手に補ってもらいます。</p>
      <p>この分子は 1-ペンタノール、${M.PENTANOL.formula} です。描き方は3通りあります。</p>
      <ul>
        <li><b>ルイス構造</b>：すべての原子、すべての結合、すべての非共有電子対を描きます。</li>
        <li><b>短縮構造式</b>：${M.PENTANOL.condensed}。各炭素を、結合している水素とともに、左から右へ書きます。</li>
        <li><b>骨格構造（線結合構造）</b>：ジグザグの線です。折れ曲がりの角と線の端は、すべて炭素です。炭素上の水素は描きません。各炭素には、結合を4本にするのに必要な数の水素があると考えます。C と H 以外の原子、およびそれについた H は、必ず描きます。</li>
      </ul>
      <p>ジグザグは、描き方の約束事であるだけでなく、実際の形でもあります。各炭素は 109.5° の四面体形なので、伸ばした鎖はジグザグになります。図で球が薄れていくと、それが見えます。</p>
      <p><b>骨格構造の読み方。</b>線が2本つく角は CH<sub>2</sub>、線の端は CH<sub>3</sub>、線が3本集まるところは CH、4本集まるところは水素のない C です。</p>`,
    cam: { target: [ST.draw, 0.2, 0], az: 0, el: 12, dist: 28 }, lit: 'chain', look: {}, scene: 'draw',
    fig: "1-ペンタノール、球棒モデルと骨格構造",
  },
  {
    kicker: '1.2', title: "混成軌道と形", sub: "sp³、sp²、sp",
    body: `
      <p class="lede">炭素の価電子軌道には 2s と 2p の2種類がありますが、メタンの4本の結合は同一で、正四面体の頂点を向いています。軌道が混ざり合う、つまり<b>混成</b>するのです。</p>
      <p>まわりに4つの基がある炭素は、109.5° ずつ離れた4つの <b>sp³</b> 軌道を使います。3つの基があるときは、同一平面上で 120° ずつ離れた3つの <b>sp²</b> 軌道を使い、平面に垂直な p 軌道が1つ残ります。2つの基があるときは、180° 離れた2つの <b>sp</b> 軌道を使い、p 軌道が2つ残ります。</p>
      <p>混成軌道は正面から重なって <b>σ 結合</b>をつくります。余った p 軌道は、隣り合う原子のものどうしが横から重なって <b>π 結合</b>をつくります（青と赤の葉）。二重結合は σ 結合1本と π 結合1本、三重結合は σ 結合1本と π 結合2本です。</p>
      <table class="data">
        <tr><th>分子</th><th>炭素</th><th>形、角度</th><th>C–C 結合</th><th>長さ (pm)</th><th>エネルギー (kJ/mol)</th></tr>
        ${M.HYB.map(h => `<tr><td>${h.name}</td><td>${h.hyb}</td><td>${h.shape}, ${h.angle}</td><td>${h.bond}</td><td>${h.len}</td><td>${h.E}</td></tr>`).join('')}
      </table>
      <p>同じ2つの炭素の間の結合が多いほど、短く強くなります。ただし、π 結合は σ 結合より弱く、${H('ethene').E} − ${H('ethane').E} = ${H('ethene').E - H('ethane').E} kJ/mol です。もう1本の σ 結合が加える分より小さい値です。むき出しの π 電子が、ほとんどのアルケンの反応で攻撃されます。</p>
      <p>エタンの炭素は、σ 結合のまわりで自由に回転します。エテンを回転させると π 結合の重なりが壊れるので、二重結合がエテンを平面に保っています。</p>`,
    cam: { target: [ST.hyb, 0, 0], az: 14, el: 12, dist: 32 }, lit: 'pi1', look: {}, scene: 'hyb',
    fig: "単結合、二重結合、三重結合",
  },
  {
    kicker: '1.3', title: "形式電荷と共鳴", sub: "最初の曲がった矢印",
    body: `
      <p class="lede">分子の中には、1つのルイス構造では描けないものがあります。酢酸イオンの2本の C–O 結合は同じ長さ ${M.ACETATE_CO.real} pm で、C–O 単結合（アルコールで ${M.ACETATE_CO.single} pm）と C=O 二重結合（ケトンで ${M.ACETATE_CO.double} pm）の中間です。</p>
      <p><b>形式電荷</b>は、電子の収支を記録します。</p>
      <div class="eq">${tex(String.raw`\text{FC} = \text{valence electrons} - \text{lone-pair electrons} - \text{bonds}`)}</div>
      <p>酢酸イオンの単結合の酸素は 6 − 6 − 1 = ${sgn(M.FC.Osingle)}、二重結合の酸素は 6 − 4 − 2 = ${sgn(M.FC.Odouble)} です。知っておくとよいパターン：結合が3本で非共有電子対のない炭素は ${sgn(M.FC.Ccation)}（カルボカチオン）、結合が4本の窒素は ${sgn(M.FC.Nammonium)}、結合が1本で非共有電子対が3組の酸素は ${sgn(M.FC.Osingle)} です。</p>
      <p><b>共鳴構造</b>は電子の位置だけが違い、原子は動きません。<b>曲がった矢印</b>は、1組の電子対の動きを示します。非共有電子対または結合から始まり、電子対の行き先を指します。図では、下の酸素の非共有電子対が π 結合になり、もとの π 結合が上の酸素の非共有電子対になります。</p>
      <p>実際のイオンは、どちらの構造でもありません。<b>共鳴混成体</b>であり、各 C–O 結合は 1½ 本分の結合で、各酸素が電荷の半分をもちます。電荷をより多くの原子に広げるとエネルギーが下がります。共鳴による安定化は、これから続くすべての章に通じるテーマです。</p>`,
    cam: { target: [ST.res, 0.3, 0], az: 0, el: 8, dist: 18 }, lit: 'arrows', look: {}, scene: 'res',
    fig: "酢酸イオンの2つの共鳴構造",
  },
  {
    kicker: '1.4', title: "官能基", sub: "分子のふるまいと、その名前",
    body: `
      <p class="lede">官能基は、どんな骨格についていても同じようにふるまう原子の集まりです。官能基を覚えておけば、初めて見る分子も、たいていは見覚えのあるものになります。</p>
      <table class="data">
        <tr><th>官能基</th><th>原子</th><th>例</th></tr>
        ${M.GROUPS.map(G => `<tr><td>${G.group}</td><td>${G.formula}</td><td>${G.name}</td></tr>`).join('')}
      </table>
      <p>注目したい点が3つあります。</p>
      <ul>
        <li><b>カルボニル基</b> C=O は、アルデヒド、ケトン、カルボン酸、エステル、アミドの5つに入っています。カルボニル炭素にほかに何がついているかで、どれになるかが決まります。</li>
        <li><b>アルコール</b>は、sp³ 炭素に OH がついたものです。ベンゼン環についた OH はフェノール、カルボニル炭素についた OH はカルボン酸です。それぞれふるまいが異なります。</li>
        <li>アルコールとハロゲン化アルキルは、その炭素で分類します。<b>第一級</b>（1°、ほかの炭素と1つ結合）、<b>第二級</b>（2°、2つ）、<b>第三級</b>（3°、3つ）です。</li>
      </ul>
      <p>IUPAC 名では、官能基が接尾辞を決めます。-オール（-ol）、-アール（-al）、-オン（-one）、-酸（-oic acid）、-酸エステル（-oate）、-アミド（-amide）、-ニトリル（-nitrile）、-アミン（-amine）。エタ<b>ノール</b>、エタ<b>ナール</b>、プロパ<b>ノン</b>のようになります。</p>`,
    cam: { target: [ST.groups, 0.3, 0], az: -10, el: 10, dist: 20 }, lit: 'molecule', look: {}, scene: 'groups',
    fig: "十二の官能基",
  },
  {
    kicker: '1.5', title: "分子間力", sub: "アルコールの沸点が高い理由",
    body: `
      <p class="lede">この5つの分子は、モル質量がほぼ同じで、${B('pentane').M} または ${B('butanol').M} g/mol です。それでも沸点は ${Math.floor((B('butanol').bp - B('neopentane').bp) / 10) * 10} °C 以上も開いています。</p>
      <ul>
        <li><b>ロンドン分散力</b>はすべての分子の間に働き、接触面積とともに大きくなります。ペンタン（${B('pentane').bp} °C）は長く、その長さに沿って隣の分子と接します。同じ分子式の 2,2-ジメチルプロパン（${B('neopentane').bp} °C）は、コンパクトな球です。</li>
        <li><b>双極子–双極子</b>力は、極性分子では、それに加わります。ジエチルエーテルの C–O 結合には極性がありますが、沸点は ${B('ether').bp} °C とペンタンに近く、自分自身とは水素結合できません。</li>
        <li><b>水素結合</b>は、O、N、F 上の H と、別の O、N、F の非共有電子対との間にできます。エーテルの異性体である 1-ブタノールの沸点は ${B('butanol').bp} °C で、O–H だけで ${(B('butanol').bp - B('ether').bp).toFixed(1)} °C も高くなります。</li>
      </ul>
      <p>同じ力が溶解性も決めます。「似たものは似たものを溶かす」です。小さなアルコールや酸は水素結合によって水と混ざりますが、長い炭化水素の尾部は混ざりません。直鎖では、CH<sub>2</sub> が1つ増えるごとに、沸点がおよそ 30 °C 上がり、水への溶解度は下がります。</p>`,
    cam: { target: [ST.ims, 1.4, 0], az: 0, el: 6, dist: 34 }, lit: 'this', look: {}, scene: 'ims',
    fig: "5つの異性体と、異性体に近い分子の沸点",
  },
];

export const PLATES = {
  molecule: { text: "官能基を1つもつ小さな分子。残りは水素のついた炭素骨格で、たいていは付き添いにすぎない。", facts: s => { const G = M.groupNow(M.tOf(s, 'groups')); return [['molecule', G.name], ['group', G.group]]; } },
  group: { text: "官能基：結合の極性が大きいか弱い（π）原子で、反応が起こる場所。", facts: s => { const G = M.groupNow(M.tOf(s, 'groups')); return [['group', G.group], ['atoms', G.formula]]; } },
  chain: { text: "すべてを描いた 1-ペンタノールと、そのあとの骨格構造：炭素は角になり、炭素上の水素は描かれなくなる。", facts: () => [['formula', M.PENTANOL.formula], ['condensed', M.PENTANOL.condensed], ['carbons', `${M.PENTANOL.C}`]] },
  oh: { text: "ヒドロキシ基。ヘテロ原子（C と H 以外）と、それについた水素は、必ず書き出す。", facts: () => [['group', "アルコール、−OH"], ["ついている炭素", "第一級（1°）"]] },
  ethane: { text: "エタン：2つの sp³ 炭素が1本の σ 結合でつながる。右のメチル基は、その結合のまわりで自由に回る。", facts: () => [['C–C', `${H('ethane').len} pm、${H('ethane').E} kJ/mol`], ['angle', H('ethane').angle]] },
  ethene: { text: "エテン：2つの sp² 炭素。6つの原子すべてが同一平面上にある。", facts: () => [['C=C', `${H('ethene').len} pm、${H('ethene').E} kJ/mol`], ['angle', H('ethene').angle]] },
  ethyne: { text: "エチン：2つの sp 炭素が一直線上にある。", facts: () => [['C≡C', `${H('ethyne').len} pm、${H('ethyne').E} kJ/mol`], ['angle', H('ethyne').angle]] },
  pi1: { text: "エテンの π 結合：各炭素に1つずつの p 軌道が、分子面の上下で横から重なる。分子をねじると、この重なりが引き離される。", facts: () => [["σ 結合", '5'], ["π 結合", '1']] },
  pi2: { text: "エチンの2本の π 結合は互いに直角で、C–C 軸のまわりを電子密度の円筒でとり巻く。", facts: () => [["σ 結合", '3'], ["π 結合", '2']] },
  acetate: { text: "酢酸の共役塩基である酢酸イオン。実際のイオンでは、2つの酸素は等価。", facts: s => { const o = M.coOrders(M.tOf(s, 'res')); return [["C–O の結合次数", o.map(x => x.toFixed(2)).join(' and ')], ["C–O の実測値", `どちらも ${M.ACETATE_CO.real} pm`]]; } },
  charge: { text: "−1 の電荷。各共鳴構造では単結合の酸素にあり、混成体では半分ずつ。", facts: () => [["単結合の O", `6 − 6 − 1 = ${sgn(M.FC.Osingle)}`], ["二重結合の O", `6 − 4 − 2 = ${sgn(M.FC.Odouble)}`]] },
  arrows: { text: "2本の曲がった矢印：電荷をもつ酸素の非共有電子対が C=O の π 結合になり、もとの π 結合がもう一方の酸素の非共有電子対になる。原子は動かず、電子だけが動く。", facts: () => [['tail', "電子対の出発点：非共有電子対または結合"], ['head', "電子対の行き先"]] },
  bars: { text: "1 atm での標準沸点。3つの C₅H₁₂ 異性体は形だけが違い、最後の2つは C₄H₁₀O の異性体。", facts: () => M.BP.map(b => [b.name, `${b.bp} °C`]) },
  this: { text: "グラフの上に示した分子と、その沸点。", facts: s => { const b = M.bpNow(M.tOf(s, 'ims')); return [['molecule', b.name], ["沸点", `${b.bp} °C`], ['why', b.why]]; } },
  mols: { text: "順に1つずつ：枝分かれ、直鎖、O–H のない極性分子、O–H のある分子。", facts: s => { const b = M.bpNow(M.tOf(s, 'ims')); return [['formula', b.f], ["モル質量", `${b.M} g/mol`]]; } },
};
