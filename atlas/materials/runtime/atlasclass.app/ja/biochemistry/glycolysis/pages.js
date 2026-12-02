// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const sgn = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x);
const sci = x => { const e = Math.floor(Math.log10(x)), m = x / 10 ** e; return `${m.toFixed(1)} × 10<sup>${e}</sup>`; };
const A = M.ATP;
const lnQ = Math.log(A.adp * A.pi / A.atp);
const keqATP = M.keq(A.dG0);
const ald = M.STEPS[3];

export const PAGES = [
  {
    kicker: "第4章", title: "解糖系", sub: "グルコースが分かれ、ATP が作られ、NAD⁺ が消費される",
    body: `
      <p class="lede">解糖系は、10段階で1分子のグルコースを2分子のピルビン酸に分けます。地球上のほぼすべての細胞の細胞質基質で起こり、酸素を必要とせず、2 ATP を生み出します。</p>
      <p>図は、グルコースの6個の炭素（黒）が経路を下っていく様子をたどります。最初の5段階の<b>準備段階</b>では、細胞は2 ATP を<i>消費</i>して糖にリン酸（赤）をつけ、それを炭素3個の2つの半分に切ります。最後の5段階の<b>報酬段階</b>では、それぞれの半分が酸化されて2 ATP を生むので、合計4 ATP と、NADH 1分子が得られます。</p>
      <div class="eq">${tex(String.raw`\text{glucose} + 2\,\mathrm{NAD^+} + 2\,\mathrm{ADP} + 2\,\mathrm{P_i} \rightarrow 2\,\text{pyruvate} + 2\,\mathrm{NADH} + 2\,\mathrm{H^+} + 2\,\mathrm{ATP} + 2\,\mathrm{H_2O}`)}</div>
      <p>この章は、代謝を動かす自由エネルギーの収支から始まり、経路をたどり、その方向と速度を決める3つの段階を見つけ、酸素がないときの NADH の行方を追い、最後に逆向きに進む経路<b>糖新生</b>で終わります。</p>`,
    cam: { target: [ST.path, -0.4, 0], az: 0, el: 4, dist: 42 }, lit: 'carbons', look: { gng: 0 }, scene: 'path',
    fig: "グルコースが10段階を下る",
  },
  {
    kicker: '4.1', title: "自由エネルギーと ATP", sub: "ΔG = ΔG°′ + RT ln Q",
    body: `
      <p class="lede">反応が前に進むのは、自由エネルギー変化が負のときだけです。細胞内では、その変化は表にある標準値だけでなく、濃度にも依存します。</p>
      <div class="eq">${tex(String.raw`\Delta G = \Delta G'^\circ + RT \ln Q, \qquad \Delta G'^\circ = -RT\ln K'_{eq}`)}</div>
      <p>Δ<i>G</i>′° は、生化学の標準状態（すべて 1 M、pH 7）での変化です。<i>Q</i> は、実際に存在する生成物と反応物の比です。平衡では Δ<i>G</i> = 0 です。</p>
      <p><b>ATP</b> は反応の間で自由エネルギーを運びます。末端の（γ）リン酸を取り除くと、大きなエネルギーが放出されます。Δ<i>G</i>′° = ${A.dG0} kJ/mol（37 °C で <i>K</i>′<sub>eq</sub> ≈ ${sci(keqATP)}）。生成物は、共鳴と、負電荷の混み合いが緩むことで安定化されます。</p>
      <p><b>例題。</b>ヒトの赤血球では、[ATP] = ${A.atp * 1e3} mM、[ADP] = ${A.adp * 1e3} mM、[P<sub>i</sub>] = ${A.pi * 1e3} mM です。37 °C で <i>RT</i> = ${f2(M.RT)} kJ/mol のとき、</p>
      <div class="eq">${tex(String.raw`\Delta G = ${A.dG0} + ${f2(M.RT)}\ln\frac{(${A.adp * 1e3}\times10^{-3})(${A.pi * 1e3}\times10^{-3})}{${A.atp * 1e3}\times10^{-3}} = ${A.dG0} + (${f1(M.RT * lnQ)}) = ${f1(M.dGcell)}\ \text{kJ/mol}`)}</div>
      <p>細胞は ATP を ADP との平衡から大きく離して保つので、その加水分解は表の値よりはるかに多くのエネルギーを放出します。これが細胞が使う自由エネルギーです。</p>
      <p><b>共役。</b>進みにくい反応は、進みやすい反応と中間体を共有すると前に進みます。2つの Δ<i>G</i> が足し合わされるからです。グルコース + P<sub>i</sub> → グルコース 6-リン酸（+13.8 kJ/mol）は進みませんが、グルコース + ATP → グルコース 6-リン酸 + ADP は進みます（${M.STEPS[0][3]} kJ/mol）。これが解糖系の最初の段階です。</p>`,
    cam: { target: [ST.atp - 0.6, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'gamma', look: {}, scene: 'atp',
    fig: "γ リン酸を失い、また取り戻す ATP",
  },
  {
    kicker: '4.2', title: "10の段階", sub: "2 ATP を投資し、4 ATP を回収する",
    body: `
      <p class="lede">各段階は、それぞれ固有の酵素によって触媒されます。その論理は、グルコースを閉じ込め、均等に二分し、それからリン酸基を ADP に移すことです。</p>
      <table class="data">
        <tr><th>段階</th><th>酵素</th><th>起こること</th></tr>
        <tr><td>1</td><td>ヘキソキナーゼ</td><td>ATP がグルコースをリン酸化し、細胞内に閉じ込める</td></tr>
        <tr><td>2</td><td>ホスホヘキソースイソメラーゼ</td><td>グルコース 6-P からフルクトース 6-P へ</td></tr>
        <tr><td>3</td><td>ホスホフルクトキナーゼ-1</td><td>2つ目の ATP を消費：フルクトース 1,6-ビスリン酸（決定段階）</td></tr>
        <tr><td>4</td><td>アルドラーゼ</td><td>炭素6個の糖が2つのトリオースに切られる</td></tr>
        <tr><td>5</td><td>トリオースリン酸イソメラーゼ</td><td>DHAP からグリセルアルデヒド 3-P へ。両方の半分が先へ進める</td></tr>
        <tr><td>6</td><td>グリセルアルデヒド 3-P デヒドロゲナーゼ</td><td>酸化：NAD<sup>+</sup> が NADH になり、P<sub>i</sub> が付加される</td></tr>
        <tr><td>7</td><td>ホスホグリセリン酸キナーゼ</td><td>1,3-BPG が ADP にリン酸を渡す：ATP</td></tr>
        <tr><td>8</td><td>ホスホグリセリン酸ムターゼ</td><td>リン酸が C-3 から C-2 へ移る</td></tr>
        <tr><td>9</td><td>エノラーゼ</td><td>水が取り除かれる：ホスホエノールピルビン酸（PEP）</td></tr>
        <tr><td>10</td><td>ピルビン酸キナーゼ</td><td>PEP が ADP にリン酸を渡す：ATP</td></tr>
      </table>
      <p>段階6から10は、グルコース1分子あたり2回起こります。段階7と10は<b>基質レベルのリン酸化</b>で、高エネルギーの基質から ADP へ、リン酸が直接渡されます。収支は、段階1と3で −2 ATP、段階7で +2、段階10で +2 となり、正味<b>2 ATP</b>、それに段階6からの<b>2 NADH</b> です。</p>
      <p>ピルビン酸には、まだグルコースのエネルギーの大部分が残っています。酸素があれば、クエン酸回路へ進み（第5章）、なければ還元されます（4.5ページ）。</p>`,
    cam: { target: [ST.path, -0.4, 0], az: 0, el: 4, dist: 42 }, lit: 'energy', look: { gng: 0 }, scene: 'path',
    fig: "収支：−2、+4",
  },
  {
    kicker: '4.3', title: "どの段階が決めるか", sub: "平衡から遠いものと、近いもの",
    body: `
      <p class="lede">細胞内で重要なのは、Δ<i>G</i>′° ではなく Δ<i>G</i> です。赤血球で測ると、解糖系の7つの段階は平衡に近く、3つは平衡から遠く離れています。</p>
      <table class="data">
        <tr><th>段階</th><th>Δ<i>G</i>′°（kJ/mol）</th><th>赤血球での Δ<i>G</i></th></tr>
        ${M.STEPS.map(s => `<tr><td>${s[0]}</td><td>${sgn(s[3])}</td><td>${sgn(s[4])}</td></tr>`).join('')}
      </table>
      <p><b>平衡に近い</b>段階（Δ<i>G</i> が 0 に近い）：これらは、濃度が押す方向に進みます。アルドラーゼは際立った例です。Δ<i>G</i>′° = +${ald[3]} kJ/mol で、表の上では強く進みにくいのに、細胞内では ${sgn(ald[4])} kJ/mol です。生成物が非常に低い濃度に保たれるためです（1つの基質から2つの生成物ができるので、<i>Q</i> が小さくなります）。</p>
      <p><b>平衡から遠い</b>段階：段階1（ヘキソキナーゼ）、3（ホスホフルクトキナーゼ-1）、10（ピルビン酸キナーゼ）です。これらは実質的に不可逆で、経路に方向を与え、<b>調節</b>される場所でもあります。平衡に近い酵素の活性を変えても流れはほとんど変わりませんが、この3つは流れを制御します。</p>
      <p>経路全体では、表の Δ<i>G</i>′° の値（段階6〜10は2回数える）の合計は ${f1(M.sumDG0)} kJ/mol、Δ<i>G</i> の合計は ${f1(M.sumDG)} kJ/mol です。解糖系は、最初から最後まで下り坂です。</p>`,
    cam: { target: [ST.profile, -1.2, 0], az: 0, el: 4, dist: 40 }, lit: 'irrev', look: {}, scene: 'profile',
    fig: "赤血球での各段階の ΔG",
  },
  {
    kicker: '4.4', title: "解糖系の調節", sub: "ホスホフルクトキナーゼ-1 は細胞のエネルギーを読み取る",
    body: `
      <p class="lede">細胞は、ATP が必要なときは解糖系を速く、十分あるときはゆっくり回します。主な制御点は、解糖系だけに向かう最初の段階であるホスホフルクトキナーゼ-1（PFK-1）です。</p>
      <ul>
        <li><b>ATP</b> は PFK-1 の基質であると同時にアロステリック阻害剤でもあります。高濃度では調節部位に結合し、フルクトース 6-リン酸に対するこの酵素の <i>K</i><sub>0.5</sub> を上げます。図（仮想の数値）では、<i>K</i><sub>0.5</sub> は ${M.PFK.lowATP} から ${M.PFK.highATP} mM の間を動きます。</li>
        <li>ATP が使われると増える <b>AMP</b> と <b>ADP</b> は、阻害を解除します。アデニル酸キナーゼが 2 ADP ⇌ ATP + AMP を平衡近くに保つため、ATP のわずかな減少が AMP の大きな相対的増加を生みます。これは鋭敏な信号です。</li>
        <li><b>クエン酸</b>は、クエン酸回路が満たされていることを示す信号で、PFK-1 を阻害します。</li>
        <li><b>フルクトース 2,6-ビスリン酸</b>は、血糖が高いとき（インスリンが信号）につくられ、肝臓で強力な活性化因子になります。</li>
      </ul>
      <p>フルクトース 6-リン酸が ${M.PFK.highATP / 2} mM のとき、酵素は、ATP が少ないと最大速度の ${Math.round(M.pfkRate(M.PFK.highATP / 2, M.PFK.lowATP) * 100)}%、ATP が多いと ${Math.round(M.pfkRate(M.PFK.highATP / 2, M.PFK.highATP) * 100)}% で働きます。</p>
      <p>ほかの2つの不可逆段階も調節されます。ヘキソキナーゼは自身の生成物であるグルコース 6-リン酸で阻害され、ピルビン酸キナーゼは ATP とアラニンで阻害され、フルクトース 1,6-ビスリン酸で活性化されます（直前の段階からの<b>フィードフォワード</b>活性化）。</p>`,
    cam: { target: [ST.pfk, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'pfkNow', look: {}, scene: 'pfk',
    fig: "ATP が PFK-1 を遅くする",
  },
  {
    kicker: '4.5', title: "発酵", sub: "酸素なしで NAD⁺ を再生する",
    body: `
      <p class="lede">段階6には NAD<sup>+</sup> が必要ですが、細胞にはわずかしかありません。NADH を再び酸化する酸素がなければ、細胞が電子を手放す別の方法を見つけない限り、解糖系は数秒で止まってしまいます。</p>
      <p>その答えは、電子をピルビン酸に渡すことです。<b>乳酸発酵</b>（短距離走の筋肉、赤血球、多くの細菌）では、乳酸デヒドロゲナーゼがピルビン酸を乳酸に還元します。</p>
      <div class="eq">${tex(String.raw`\text{pyruvate} + \mathrm{NADH} + \mathrm{H^+} \rightarrow \text{lactate} + \mathrm{NAD^+}, \qquad \Delta G'^\circ = ${M.LDH.dG0}\ \text{kJ/mol}`)}</div>
      <p>図はそのループです。NAD<sup>+</sup>（白）は GAPDH で電子を受け取って NADH（青）になり、NADH は LDH でその電子をピルビン酸に渡して、再び NAD<sup>+</sup> になります。NADH の正味の生成はなく、細胞は解糖系からグルコースあたり <b>2 ATP</b> を得続けます。</p>
      <p><b>アルコール発酵</b>（酵母）では、ピルビン酸がまず脱炭酸されてアセトアルデヒドになり、CO<sub>2</sub> が放出されます。アセトアルデヒドは NADH によってエタノールに還元されます。CO<sub>2</sub> はパンを膨らませ、エタノールはビールやワインに含まれます。</p>
      <p>グルコースあたり2 ATP は、わずかな収量です。酸素でグルコースを完全に酸化すると、約 30 から 32 ATP が得られるので（第6章）、発酵する細胞は、同じ ATP を得るのにグルコースを約 15 倍の速さで消費します。筋肉がつくった乳酸は肝臓に運ばれ、肝臓がそれをグルコースに戻します。これが<b>コリ回路</b>です。</p>`,
    cam: { target: [ST.ferm, 0, 0], az: 0, el: 6, dist: 32 }, lit: 'carriers', look: {}, scene: 'ferm',
    fig: "NAD⁺ と NADH が巡る",
  },
  {
    kicker: '4.6', title: "糖新生", sub: "不可逆な段階を迂回してグルコースをつくる",
    body: `
      <p class="lede">肝臓と腎臓は、ピルビン酸、乳酸、グリセロール、そしてほとんどのアミノ酸からグルコースをつくります。解糖系の7つの可逆的な段階を逆向きに使い、逆行できない3つの段階を迂回するために新しい酵素を使います。</p>
      <table class="data">
        <tr><th>迂回路</th><th>酵素</th><th>迂回する段階</th></tr>
        ${M.BYPASS.map(([r, e, s]) => `<tr><td>${r}</td><td>${e}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>最初の迂回路は、2段階で2つの区画にまたがります。ミトコンドリア内のピルビン酸カルボキシラーゼが ATP を使って CO<sub>2</sub> を付加し、オキサロ酢酸をつくります。PEP カルボキシキナーゼは GTP を使ってそれを再び取り除き、PEP をつくります。エネルギーを2回使うことが、逆方向を進みやすくします。</p>
      <p><b>コスト。</b>2分子のピルビン酸から1分子のグルコースをつくるには、${M.GNG.atp} ATP、${M.GNG.gtp} GTP、${M.GNG.nadh} NADH が必要で、逆方向の解糖系が生む 2 ATP と 2 NADH を上回ります。余分な4つのリン酸無水物結合は、両方向をともに下り坂にするための代価です。</p>
      <p><b>相反的な調節。</b>両方の経路が同時に回ると、細胞は<b>無益回路</b>で ATP を燃やすだけになります。そのため、一方を速める信号は他方を遅くします。フルクトース 2,6-ビスリン酸と AMP は PFK-1 を活性化し、フルクトース 1,6-ビスホスファターゼを阻害します。アセチル CoA はピルビン酸の酸化を阻害しながら、ピルビン酸カルボキシラーゼを活性化します。</p>`,
    cam: { target: [ST.path, -0.4, 0], az: 0, el: 4, dist: 42 }, lit: 'bypass', look: { gng: 1 }, scene: 'path',
    fig: "3つの迂回路が経路をさかのぼる",
  },
];

export const PLATES = {
  adenosine: { text: "アデノシン：塩基のアデニンが糖のリボースにつながったもの。リン酸はリボースの 5′ 炭素から下がっている。", facts: () => [] },
  phosphates: { text: "α と β のリン酸。ADP では、β リン酸が鎖の末端。", facts: () => [] },
  gamma: { text: "γ リン酸：ほかの分子に移されるか、無機リン酸（Pi）として放出される。", facts: () => [["加水分解の ΔG°′", `${A.dG0} kJ/mol`], ["赤血球での ΔG", `${f1(M.dGcell)} kJ/mol`]] },
  dgbars: { text: "同じ反応で、2つの自由エネルギー変化：すべてが 1 M のとき、そして細胞が保つ濃度のとき。", facts: () => [["ATP、ADP、Pi", `${A.atp * 1e3}、${A.adp * 1e3}、${A.pi * 1e3} mM`]] },
  stations: { text: "グルコースからピルビン酸までの10の中間体。グルコース以降のすべてがリン酸をもち、そのため細胞内にとどまる。", facts: () => [] },
  carbons: { text: "グルコースの6個の炭素。アルドラーゼとトリオースリン酸イソメラーゼの後、同一の炭素3個の分子2つが一緒に進む。", facts: s => { const t = M.tally(s.c); return [["完了した手順", `${t.k} of ${M.MOVES.length}`]]; } },
  energy: { text: "グルコース1分子あたりのエネルギーの出入り：2 ATP を消費（赤）、4 ATP と 2 NADH を生成（青）。", facts: s => { const t = M.tally(s.c); return [["正味の ATP", sgn(t.atp) || '0'], ['NADH', `${t.nadh}`]]; } },
  bypass: { text: "糖新生が、解糖系の不可逆な段階を避けてたどる3つの迂回路。", facts: () => M.BYPASS.map(([, e, s]) => [s, e]) },
  irrev: { text: "ヘキソキナーゼ、ホスホフルクトキナーゼ-1、ピルビン酸キナーゼ：細胞内で大きな負の ΔG。これらが方向を決め、調節される。", facts: () => M.STEPS.filter(s => M.IRREV.includes(s[0])).map(s => [s[2], `${s[4]} kJ/mol`]) },
  rev: { text: "ほかの段階：ΔG はほぼ 0 なので、同じ酵素が糖新生で逆向きに働く。", facts: () => [] },
  lowATP: { text: "ATP が少ないときの PFK-1：フルクトース 6-リン酸に対する親和性が高いので、解糖系が進む。", facts: () => [['K0.5', `${M.PFK.lowATP} mM`]] },
  highATP: { text: "ATP が多いときの PFK-1：調節部位の ATP が親和性を下げるので、解糖系は遅くなる。", facts: () => [['K0.5', `${M.PFK.highATP} mM`]] },
  pfkNow: { text: "細胞のエネルギーチャージが上下するときの PFK-1。", facts: s => [['K0.5', `${f1(M.pfkK(s.c))} mM`]] },
  loop: { text: "NAD⁺ のたどる道：解糖系で還元され、発酵で再び酸化される。", facts: () => [] },
  gapdh: { text: "グリセルアルデヒド 3-リン酸デヒドロゲナーゼ、段階6：解糖系で唯一の酸化。", facts: () => [['makes', "グルコース1分子あたり 2 NADH"]] },
  ldh: { text: "乳酸デヒドロゲナーゼ：ピルビン酸が NADH の電子を受け取り、乳酸になる。", facts: () => [['ΔG°′', `${M.LDH.dG0} kJ/mol`]] },
  carriers: { text: "NAD⁺（白）と NADH（青）：1つの運搬体が、GAPDH から LDH へ電子を運ぶ。", facts: () => [] },
};
