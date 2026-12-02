// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(n - 1)} × 10<sup>${e}</sup>`; };
const pct = x => `${+(x * 100).toFixed(1)}%`;
const CLS = M.CLASSES, H2 = M.MEIOSIS.human2n, HN = M.MEIOSIS.humanN;
const stageRow = (name, k) => `<tr><td>${name}</td><td>${M.COUNTS[k][0]}</td><td>${M.COUNTS[k][1]}</td><td>${M.COUNTS[k][2]}</td><td>${M.DNA[k]}</td></tr>`;

export const PAGES = [
  {
    kicker: "第5章", title: "遺伝", sub: "減数分裂とメンデル",
    body: `
      <p class="lede">親は染色体の半分を子に伝える。どちらの半分になるかは偶然で、メンデルが数えたのはその偶然だった。</p>
      <p>図では、4本の染色体をもつ細胞から、2本ずつもつ4個の細胞ができる。赤い染色体はその細胞の母親から、青い染色体は父親から来たものだ。新しい細胞はそれぞれ、各対から1本ずつ受け取るが、どちらを受け取るかはランダムである。</p>
      <p>この章では、<b>減数分裂</b>のなかで染色体がたどる道筋を追い、減数分裂が染色体をどのように組み換えるかを示し、確率を使って交配の子を予測する。そのあと、メンデルの比では説明できない遺伝のパターン、表現型に対する環境のはたらき、染色体が誤って分配されたときに起こることを扱う。</p>`,
    cam: { target: [ST.meiosis, 0, 0], az: -10, el: 8, dist: 33 }, lit: 'homologs', look: {}, scene: 'meiosis',
    fig: "2n = 4 の細胞の減数分裂",
  },
  {
    kicker: '5.1', title: "減数分裂", sub: "1個の2倍体細胞から4個の半数体細胞",
    body: `
      <p class="lede">減数分裂では、親の半分の染色体数をもつ配偶子（卵と精子）がつくられる。</p>
      <p><b>二倍体</b>の細胞（2<i>n</i>）は、両親から1組ずつ、2組の染色体をもつ。対になった2本の染色体は<b>相同染色体</b>で、長さが同じで、同じ遺伝子が同じ順に並ぶが、それらの遺伝子の型（<b>対立遺伝子</b>）は異なることがある。ヒトの体細胞は 2<i>n</i> = ${H2}、ヒトの配偶子は<b>一倍体</b>で <i>n</i> = ${HN} である。</p>
      <p>減数分裂の前に DNA が複製されるので、各染色体は、動原体でつながった2本の同一の<b>姉妹染色分体</b>になる。そのあと、2回の分裂が起こる。</p>
      <p><b>減数第一分裂</b>では相同染色体が分かれる。対は細胞の中央に並び、各対の1本ずつが両極へ移動する。できた2個の細胞はどちらも一倍体になるが、染色体はまだ2本の染色分体からなる。</p>
      <p><b>減数第二分裂</b>では、体細胞分裂とほぼ同じように姉妹染色分体が分かれる。結果として、4個の一倍体の細胞ができる。</p>
      <table class="data">
        <tr><th>図中の段階</th><th>細胞</th><th>1細胞あたりの染色体</th><th>各染色体の染色分体</th><th>1細胞あたりの DNA</th></tr>
        ${stageRow("減数分裂Iの前", 0)}${stageRow("減数分裂Iの後", 3)}${stageRow("減数分裂IIの後", 5)}
      </table>
      <p>1細胞あたりの DNA は、配偶子1個分を単位としている。体細胞分裂は染色体数を保ち、同一の細胞をつくる。減数分裂は染色体数を半分にし、互いに異なる細胞をつくる。受精は2個の一倍体の配偶子を結びつけ、2<i>n</i> に戻す。</p>`,
    cam: { target: [ST.meiosis, 0, 0], az: 0, el: 3, dist: 31 }, lit: 'cell', look: {}, scene: 'meiosis',
    fig: "2回の分裂で数が半分になる",
  },
  {
    kicker: '5.2', title: "乗換え", sub: "相同染色体が部分を交換する",
    body: `
      <p class="lede">減数第一分裂の初めに相同染色体が対になっている間、非姉妹染色分体どうしが対応する部分を交換する。これが<b>乗換え</b>である。</p>
      <p>対になった相同染色体は、4本の染色分体がひとまとまりになり、<b>四分子</b>をつくる。赤い相同染色体の染色分体1本と青い染色分体1本が同じ場所で切れ、互いにつながり直る。交差している点が<b>キアズマ</b>である。</p>
      <p>図では、遺伝子 <i>A</i> が乗換え点の上に、遺伝子 <i>B</i> が下にある。赤い相同染色体は <i>A</i> と <i>B</i>、青い相同染色体は <i>a</i> と <i>b</i> をもっていた。減数分裂のあと、4本の染色分体は次のようになる。</p>
      <table class="data">
        <tr>${M.CROSS_OUT.map(([g]) => `<td><i>${g}</i></td>`).join('')}</tr>
        <tr>${M.CROSS_OUT.map(([, k]) => `<td>${k}</td>`).join('')}</tr>
      </table>
      <p><b>組換え型</b>の染色分体は、親のどちらの染色体ももっていなかった対立遺伝子の組み合わせをもつ。乗換えのおかげで、配偶子が受け取る各染色体は、どちらの相同染色体のコピーでもなく、両方がつぎはぎになったものになる。</p>
      <p>染色体上で遠く離れた2つの遺伝子の間には、近い2つの遺伝子の間よりも乗換えが入りやすい（5.4）。</p>`,
    cam: { target: [ST.cross, -0.1, 0], az: -6, el: 4, dist: 21 }, lit: 'chiasma', look: {}, scene: 'cross',
    fig: "AとBの間での乗換え",
  },
  {
    kicker: '5.2', title: "独立の法則とランダムな受精", sub: "人の数より多い組み合わせ",
    body: `
      <p class="lede">減数第一分裂中期には、各相同染色体の対が、母親由来の染色体をどちら側にするかを、ほかのどの対とも無関係に決めて並ぶ。これが<b>独立の法則</b>（独立assortment）である。</p>
      <p>図では、長い対が遺伝子 <i>A</i> を、短い対が遺伝子 <i>B</i> をもつ。ある並び方では <i>A B</i> が一方の極へ、<i>a b</i> がもう一方の極へ行く。その鏡像の並び方では <i>A b</i> と <i>a B</i> が分かれる。多数の減数分裂を通じて、4種類の配偶子は同じ割合でできる。</p>
      <p><i>n</i> 対の染色体があれば、組み合わせは 2<sup><i>n</i></sup> 通りになる。ヒトでは <i>n</i> = ${HN} である。</p>
      <div class="eq">${tex(String.raw`2^{${HN}} = ${big(M.HUMAN_GAMETES).replace(/,/g, '{,}')}`)}</div>
      <p><b>ランダムな受精。</b>これらの卵のどれもが、これらの精子のどれとも出会えるので、1組の両親から ${tex.inline(String.raw`2^{${HN}} \times 2^{${HN}}`)} ≈ ${sci(M.HUMAN_ZYGOTES)} 通りの受精卵ができうる。乗換えを考えれば、さらに増える。</p>
      <p>乗換え、独立の法則、ランダムな受精が合わさって、有性生殖で生まれる子はそれぞれ遺伝的に唯一のものとなり（一卵性双生児を除く）、自然選択がはたらく変異のもとになる。</p>`,
    cam: { target: [ST.assort, -0.85, 0], az: 0, el: 4, dist: 26.5 }, lit: 'gameteTypes', look: {}, scene: 'assort',
    fig: "2対の染色体、2通りの並び方",
  },
  {
    kicker: '5.3', title: "メンデルの分離の法則", sub: "両親から1つずつ対立遺伝子を受け継ぐ",
    body: `
      <p class="lede">メンデルはエンドウを交雑し、子の数を数えた。丸い種子のしわのある種子の雑種どうしを交雑すると、次の世代（F<sub>2</sub>）はおよそ丸 3 : しわ 1 になった。</p>
      <table class="data">
        <tr><th>形質</th><th>顕性</th><th>潜性</th><th>比</th></tr>
        ${M.MENDEL.map(m => `<tr><td>${m.trait}</td><td>${big(m.D)} ${m.dom}</td><td>${big(m.R)} ${m.rec}</td><td>${f(M.ratio(m))} : 1</td></tr>`).join('')}
      </table>
      <p>1つの遺伝子には対立遺伝子がある：<i>R</i>（丸）と <i>r</i>（しわ）。個体がもつ対立遺伝子の組は<b>遺伝子型</b>、現れる形質は<b>表現型</b>である。<i>RR</i> と <i>rr</i> は<b>ホモ接合</b>、<i>Rr</i> は<b>ヘテロ接合</b>という。<i>R</i> は<b>顕性</b>で、<i>Rr</i> の種子は丸くなる。<i>r</i> は<b>潜性</b>で、<i>rr</i> のときだけ現れる。</p>
      <p><b>分離の法則。</b>1つの遺伝子の2つの対立遺伝子は別々の配偶子に分かれ、each の配偶子の半数がそれぞれをもつ。これは減数分裂Iで起こる。対立遺伝子をもつ相同染色体が反対の極へ移動するのである。</p>
      <p><b>パネットスクエア</b>は、各種類の卵と各種類の精子を組み合わせる。<i>Rr</i> × <i>Rr</i> は 1 <i>RR</i> : 2 <i>Rr</i> : 1 <i>rr</i> となり、丸 3 : しわ 1 である。</p>
      <p>丸い種子は <i>RR</i> か <i>Rr</i> のどちらかである。<i>rr</i> の個体との<b>検定交雑</b>でどちらか分かる。<i>RR</i> なら子はすべて丸、<i>Rr</i> なら半数がしわになる。</p>`,
    cam: { target: [ST.mono + 0.2, 0.1, 0], az: 0, el: 4, dist: 21 }, lit: 'monoSeeds', look: {}, scene: 'mono',
    fig: "Rr × Rr",
  },
  {
    kicker: '5.3', title: "2つの遺伝子と確率の法則", sub: '9 : 3 : 3 : 1',
    body: `
      <p class="lede">異なる染色体上の遺伝子は、互いに独立に遺伝する。これがメンデルの<b>独立の法則</b>であり、対が独立に並ぶことの結果である（5.2）。</p>
      <p>そのため2つの遺伝子は1つずつ扱い、2つの規則で組み合わせられる：</p>
      <p><b>積の法則。</b>独立な事象では、P(<i>A</i> かつ <i>B</i>) = P(<i>A</i>) × P(<i>B</i>)。<br><b>和の法則。</b>互いに排反な事象では、P(<i>A</i> または <i>B</i>) = P(<i>A</i>) + P(<i>B</i>)。</p>
      <p><b>例。</b><i>RrYy</i> × <i>RrYy</i>。黄色（<i>Y</i>）は緑色（<i>y</i>）に対して顕性とする。各遺伝子だけを見ると、顕性 3/4、潜性 1/4 になる：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(\text{round, yellow}) &= \tfrac34\times\tfrac34 = \tfrac{9}{16}\\ P(\text{wrinkled, green}) &= \tfrac14\times\tfrac14 = \tfrac{1}{16}\end{aligned}`)}</div>
      <table class="data">
        <tr><th>表現型</th>${CLS.map(c => `<td>${c}</td>`).join('')}</tr>
        <tr><th>16 のうち</th>${M.DI_COUNTS.map(k => `<td>${k}</td>`).join('')}</tr>
      </table>
      <p>和の法則でヘテロ接合体の確率が求まる。<i>Rr</i> × <i>Rr</i> から <i>Rr</i> が生じるのは、<i>R</i> の卵と <i>r</i> の精子、または <i>r</i> の卵と <i>R</i> の精子のときで、¼ + ¼ = ½ である。</p>
      <p>パネットスクエアでは扱いにくい場合にも、この規則は使える。<i>AaBbCc</i> × <i>AaBbCc</i> では、P(<i>aabbcc</i>) = (¼)³ = 1/64 である。</p>
      <p>図では、各種子の形がその種子の形質を表す。白は黄色、灰色は緑色を表す。</p>`,
    cam: { target: [ST.di + 0.1, 0.1, 0], az: 0, el: 4, dist: 33 }, lit: 'diSeeds', look: {}, scene: 'di',
    fig: "RrYy × RrYy",
  },
  {
    kicker: '5.3', title: "比の検定：カイ二乗検定", sub: "その差は偶然によるものか？",
    body: `
      <p class="lede">実際の個体数が予測された比にぴったり一致することはない。<b>カイ二乗検定</b>は、その差が偶然とみなせるほど小さいかを調べる。</p>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(o-e)^2}{e}`)}</div>
      <p>ここで <i>o</i> は各観察数、<i>e</i> は期待数である。ここでの<b>帰無仮説</b>は、2つの遺伝子が独立に分配され、F<sub>2</sub> が 9 : 3 : 3 : 1 になるというものだ。メンデルは ${M.NTOT} 個の種子を数えた：</p>
      <table class="data">
        <tr><th></th><th><i>o</i></th><th><i>e</i></th><th>(<i>o</i> − <i>e</i>)²/<i>e</i></th></tr>
        ${CLS.map((c, k) => `<tr><td>${c}</td><td>${M.OBS[k]}</td><td>${M.EXP[k]}</td><td>${f((M.OBS[k] - M.EXP[k]) ** 2 / M.EXP[k], 3)}</td></tr>`).join('')}
        <tr><th>合計</th><td>${M.NTOT}</td><td>${M.NTOT}</td><td>χ² = ${f(M.CHI2, 2)}</td></tr>
      </table>
      <p>自由度 = 区分の数 − 1 = ${M.CHI.df}。公式集によると、<i>p</i> = 0.05 の臨界値は ${M.CRIT[3]} である。${f(M.CHI2)} < ${M.CRIT[3]} なので、帰無仮説は<b>棄却できない</b>。この程度のずれは偶然で起こりうる。</p>
      <p>χ² が臨界値を超えれば帰無仮説は棄却される。その場合、遺伝子が連鎖しているか、ある遺伝子型の生存率が低い可能性がある（5.4）。使うのは必ず個体数で、百分率は使わない。また、棄却できないことは仮説を支持するが、証明するわけではない。</p>`,
    cam: { target: [ST.chi + 0.8, 0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'chiBar', look: {}, scene: 'chi',
    fig: "観察値と期待値",
  },
  {
    kicker: '5.4', title: "連鎖した遺伝子と地図単位", sub: "一緒に伝わる遺伝子",
    body: `
      <p class="lede">同じ染色体上で近くにある遺伝子は<b>連鎖</b>している。一緒に遺伝しやすく、独立には分配されない。</p>
      <p>2つを分けるのは、その間で起こる乗換えだけである。図では、<i>A</i> と <i>B</i> の間の乗換えで組換え染色分体ができる。その区間の外での乗換えでは、組合せは変わらない。</p>
      <p><b>検定交雑。</b>一方の親から <i>A B</i>、他方から <i>a b</i> を受け取ったハエを <i>aabb</i> と交雑する。遺伝子が独立に分配されるなら、4つの区分は 1 : 1 : 1 : 1 になるはずだが、そうならない：</p>
      <table class="data">
        <tr><th>子</th><th>個体数</th><th></th></tr>
        ${M.TESTCROSS.map(([g, n, k]) => `<tr><td><i>${g}</i></td><td>${n}</td><td>${k}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`\text{RF} = \frac{${M.TESTCROSS[2][1]} + ${M.TESTCROSS[3][1]}}{${M.TC_N}} = ${M.RF.toFixed(2)}`)}</div>
      <p>RF は<b>組換え価</b>である。1<b>地図単位</b>（センチモルガン）は組換え 1% にあたり、<i>A</i> と <i>B</i> は ${+(M.RF * 100).toFixed(1)} 地図単位離れている。離れているほど、その間で起こる乗換えが多くなり、組換え価は高くなる。ただし 50% を超えることはなく、これが連鎖していない遺伝子の値である。</p>
      <p><b>地図作成。</b><i>A</i>–<i>B</i> が ${M.MAP3.AB}、<i>B</i>–<i>C</i> が ${M.MAP3.BC}、<i>A</i>–<i>C</i> が ${M.MAP3.AC} なら、${M.MAP3.AB} + ${M.MAP3.BC} = ${M.MAP3.AC} となり、順序は <i>A</i>–<i>B</i>–<i>C</i> である。</p>`,
    cam: { target: [ST.link, -1.1, 0], az: 0, el: 4, dist: 29 }, lit: 'crossPoint', look: {}, scene: 'link',
    fig: "乗換えが起こる位置",
  },
  {
    kicker: '5.4', title: "伴性遺伝子", sub: "息子は母親からX染色体を受け継ぐ",
    body: `
      <p class="lede">ヒトやショウジョウバエでは、雌は XX、雄は XY である。X 染色体上の遺伝子は<b>伴性遺伝</b>（X連鎖）し、小さな Y 染色体にはほとんど遺伝子がない。</p>
      <p>雄は X を1本しかもたないので、その対立遺伝子は顕性でも潜性でも現れる。雌が X 連鎖の潜性形質を示すのは、2本の X の両方がもつときだけで、1つだけなら<b>保因者</b>である。</p>
      <p><b>モーガンのハエ。</b>白眼（<i>r</i>）は X 連鎖の潜性対立遺伝子である。保因者の雌 X<sup><i>R</i></sup>X<sup><i>r</i></sup> × 赤眼の雄 X<sup><i>R</i></sup>Y：</p>
      <table class="data">
        <tr><th></th><th>娘</th><th>息子</th></tr>
        <tr><td>赤眼</td><td>すべて（半数は保因者）</td><td>半数</td></tr>
        <tr><td>白眼</td><td>なし</td><td>半数</td></tr>
      </table>
      <p>父は X をすべての娘に、Y をすべての息子に渡す。そのため X 連鎖の潜性形質は雄にずっと多く、たいてい保因者の母を通して伝わり、父から息子へは決して伝わらない。</p>
      <p>ヒトの例：赤緑色覚異常と血友病。</p>`,
    cam: { target: [ST.sex + 0.1, 0.1, 0], az: 0, el: 4, dist: 24 }, lit: 'eyes', look: {}, scene: 'sex',
    fig: "Xᴿ Xʳ × Xᴿ Y",
  },
  {
    kicker: '5.4', title: "単純な優性を超えて", sub: "さまざまな遺伝のパターン",
    body: `
      <p class="lede">メンデルの比は、1つの遺伝子、2つの対立遺伝子、一方が顕性、1つの形質を前提とする。多くの形質はこのどれかに当てはまらない。</p>
      <table class="data">
        <tr><th>様式</th><th>何が起こるか</th><th>例</th></tr>
        <tr><td><b>不完全優性</b></td><td>ヘテロ接合体が中間になる</td><td>赤 × 白のキンギョソウはピンクになる。F<sub>2</sub> は赤 1 : ピンク 2 : 白 1</td></tr>
        <tr><td><b>共顕性</b></td><td>両方の対立遺伝子が完全に現れる</td><td><i>I<sup>A</sup>I<sup>B</sup></i>：AB 型の血液</td></tr>
        <tr><td><b>複対立遺伝子</b></td><td>集団に3つ以上の対立遺伝子がある</td><td>ABO 式：<i>I<sup>A</sup></i>、<i>I<sup>B</sup></i>、<i>i</i></td></tr>
        <tr><td><b>ポリジーン</b></td><td>複数の遺伝子の効果が加算される</td><td>ヒトの身長、肌の色</td></tr>
        <tr><td><b>多面発現</b></td><td>1つの遺伝子が複数の形質に影響する</td><td>鎌状赤血球の対立遺伝子</td></tr>
      </table>
      <p><b>ポリジーン。</b>図では、3つの遺伝子が、大文字の対立遺伝子1つにつき形質を1単位ずつ加える。<i>AaBbCc</i> × <i>AaBbCc</i> では、等確率の組合せが 64 通りでき、大文字の対立遺伝子の数は釣り鐘型に分布する（${M.POLY_COUNTS.join(' : ')}）。遺伝子の数が増え、環境も加わると、段階はぼやけて連続変異になる。</p>
      <p><b>多面発現。</b>鎌状赤血球の対立遺伝子は、ヘモグロビンのアミノ酸を1つ変える。その影響には、鎌状の赤血球、貧血、痛み、複数の臓器の障害があり、ヘテロ接合体ではマラリアへの抵抗性もある。</p>
      <p>このような形質はメンデルの比にならない。3 : 1 や 9 : 3 : 3 : 1 に対するカイ二乗検定では棄却される。</p>`,
    cam: { target: [ST.poly, -0.1, 0], az: 0, el: 4, dist: 25 }, lit: 'polyDots', look: {}, scene: 'poly',
    fig: "3つの遺伝子が合わさる",
  },
  {
    kicker: '5.4', title: "核の外にある遺伝子", sub: "ミトコンドリアは卵から受け継がれる",
    body: `
      <p class="lede">ミトコンドリアと葉緑体は、それぞれ固有の DNA をもつ。その遺伝子はメンデルの法則に従わない。</p>
      <p>これらの細胞小器官は減数分裂では分配されない。細胞質とともに、娘細胞や配偶子へ無作為に分けられる。</p>
      <p>ヒトなどの動物では、受精卵のミトコンドリアは卵に由来する。精子は核を運び込むが、中片部にある少数のミトコンドリアは卵の中で分解される。そのため、ミトコンドリア DNA にコードされた形質は<b>母性遺伝</b>する：</p>
      <table class="data">
        <tr><th>形質をもつ親</th><th>受け継ぐ可能性のある子</th></tr>
        <tr><td>母</td><td>息子と娘</td></tr>
        <tr><td>父</td><td>なし</td></tr>
      </table>
      <p>例：レーバー遺伝性視神経症。ミトコンドリア遺伝子の変異によって視力が失われる病気である。</p>
      <p>植物では、葉緑体が細胞へ無作為に分配されるため、葉に緑と白のまだら（斑入り）ができることがある。</p>`,
    cam: { target: [ST.mito + 1.4, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'eggMito', look: {}, scene: 'mito',
    fig: "受精と、どちらのミトコンドリアか",
  },
  {
    kicker: '5.5', title: "環境が表現型に与える影響", sub: "1つの遺伝子型に複数の表現型",
    body: `      <p class="lede">表現型は、遺伝子と環境がともにはたらいてつくられる。1つの遺伝子型が環境によって異なる表現型になることを<b>表現型可塑性</b>という。</p>
      <p><b>温度と性。</b>多くのカメには性染色体がなく、発生中の卵の温度で性が決まる。図のモデル種では、転換温度 ${M.TSD.pivot} °C より低い温度の卵は主にオスに、高い温度の卵は主にメスにかえる。27 °C ではメスが ${pct(M.female(27))}、31 °C では ${pct(M.female(31))}。</p>
      <table class="data">
        <tr><th>環境</th><th>影響</th></tr>
        <tr><td>土壌の pH</td><td>アジサイは酸性の土壌では青く、アルカリ性の土壌ではピンクに咲く</td></tr>
        <tr><td>温度</td><td>ヒマラヤンウサギは、皮膚が冷たい部分（耳、鼻、足先）で毛が黒くなる</td></tr>
        <tr><td>季節</td><td>ホッキョクギツネは、冬は白い毛、夏は茶色の毛になる</td></tr>
        <tr><td>食事</td><td>フェニルアラニンの少ない食事は、PKU による知的障害を防ぐ</td></tr>
        <tr><td>栄養</td><td>ヒトの身長</td></tr>
      </table>
      <p>ウサギの色素をつくる酵素は温度に敏感で、体の冷たい部分でしかはたらかない。PKU の遺伝子型は食事では変わらないが、表現型は変わる。</p>`,
    cam: { target: [ST.env, 0.4, 0], az: 0, el: 4, dist: 28 }, lit: 'eggs', look: {}, scene: 'env',
    fig: "孵卵温度が性を決める",
  },
  {
    kicker: '5.6', title: "染色体と不分離", sub: "減数分裂で分配を誤るとき",
    body: `      <p class="lede">遺伝子は染色体の上にあり、減数分裂での染色体の動きがメンデルの法則を説明する。これを<b>遺伝の染色体説</b>という。この動きがうまくいかないと、配偶子の染色体数が正しくなくなる。</p>
      <p><b>染色体不分離</b>とは、分離の失敗のことである。減数分裂Iでは相同染色体が、減数分裂IIでは姉妹染色分体が分離しない。</p>
      <table class="data">
        <tr><th>失敗の時期</th><th>配偶子</th></tr>
        <tr><td>減数分裂I</td><td><i>n</i> + 1 が2個、<i>n</i> − 1 が2個</td></tr>
        <tr><td>減数分裂II（1つの細胞）</td><td><i>n</i> が2個、<i>n</i> + 1 が1個、<i>n</i> − 1 が1個</td></tr>
      </table>
      <p><i>n</i> + 1 の配偶子が正常な配偶子と受精すると<b>トリソミー</b>（2<i>n</i> + 1）になり、<i>n</i> − 1 の配偶子からは<b>モノソミー</b>（2<i>n</i> − 1）になる。</p>
      <table class="data">
        <tr><th>症状</th><th>染色体</th></tr>
        <tr><td>ダウン症候群（21トリソミー）</td><td>${M.ND.human.trisomy21}</td></tr>
        <tr><td>ターナー症候群（X が1本）</td><td>${M.ND.human.turner}、X</td></tr>
        <tr><td>クラインフェルター症候群</td><td>${M.ND.human.klinefelter}、XXY</td></tr>
      </table>
      <p>染色体数のほかの変化の多くは、出生前に致死となる。21トリソミーのリスクは母親の年齢とともに高くなる。</p>`,
    cam: { target: [ST.nd, 0, 0], az: 0, el: 3, dist: 31 }, lit: 'ndChroms', look: {}, scene: 'nd',
    fig: "減数分裂Iでの不分離",
  },
  {
    kicker: '5.6', title: "系図とヒトの遺伝性疾患", sub: "家系から遺伝のしかたを読み取る",
    body: `      <p class="lede"><b>家系図</b>は、ある形質が家族の中でどう伝わるかを示す図である。四角は男性、丸は女性、塗りつぶした記号は発症者を表す。横線は両親を結び、縦線はその子どもたちにつながる。</p>
      <p><b>考え方。</b>II-2 は発症しているが、両親は発症していない。よってこの形質は劣性で、彼は <i>aa</i> である。両親はそれぞれ彼に <i>a</i> を渡しつつ <i>A</i> を示しているので、2人とも <i>Aa</i> である。彼の子どもは発症していないが、彼から <i>a</i> を受け取っているので <i>Aa</i> である。</p>
      <p>発症していない姉 II-1 は <i>AA</i> か <i>Aa</i> である。<i>Aa</i> × <i>Aa</i> の子のうち発症していない子では、3分の2が <i>Aa</i> である。</p>
      <div class="eq">${tex(String.raw`P(Aa \mid \text{unaffected}) = \frac{2/4}{3/4} = \frac{2}{3}`)}</div>
      <table class="data">
        <tr><th>様式</th><th>特徴</th><th>例</th></tr>
        <tr><td>常染色体劣性</td><td>世代を飛び越える。発症していない両親から発症した子が生まれる</td><td>嚢胞性線維症、鎌状赤血球症</td></tr>
        <tr><td>常染色体優性</td><td>発症者には必ず発症した親がいる</td><td>ハンチントン病</td></tr>
        <tr><td>X連鎖劣性</td><td>ほとんどが男性で、保因者の母親から伝わる</td><td>血友病</td></tr>
        <tr><td>ミトコンドリア</td><td>母親からすべての子どもに伝わる</td><td>LHON</td></tr>
      </table>
      <p>遺伝学的検査とカウンセリングには、倫理的・社会的・医学的な問いがともなう。結果を誰が知るべきか、そしてそれをどう扱うか、という問いである。</p>`,
    cam: { target: [ST.ped - 0.6, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'pedAffected', look: {}, scene: 'ped',
    fig: "常染色体劣性遺伝の系図",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const stage = s => M.stageOf(M.phase(s.c, M.MEIOSIS.run));
const filledOf = (s, tm, run, n) => { const u = M.phase(s.c, run), pu = M.resetting(u) ? 0 : u; return Math.max(0, Math.min(n, Math.floor((pu - tm.start - tm.dur * 0.75) / tm.step) + 1)); };
export const PLATES = {
  cell: { text: "細胞と、分裂のたびにできる娘細胞。1個の2倍体の細胞は、減数分裂Iのあとに2個、減数分裂IIのあとに4個の細胞になる。", facts: s => { const k = stage(s); return [['stage', M.STAGES[k][2]], ['cells', `${M.COUNTS[k][0]}`], ["細胞あたりの染色体数", `${M.COUNTS[k][1]}`]]; } },
  homologs: { text: "2組の相同染色体（長いものと短いもの）。各染色体は、減数分裂IIで分離するまで2本の姉妹染色分体からなる。", facts: s => { const k = stage(s); return [["染色体あたりの染色分体数", `${M.COUNTS[k][2]}`], ["細胞あたりのDNA量", `${M.DNA[k]} × 配偶子の`], ["ヒトの場合", `2n = ${H2}、n = ${HN}`]]; } },
  tetrad: { text: "前期Iの相同染色体の対。4本の染色分体で、赤い姉妹が2本、青い姉妹が2本。遺伝子 A と B は赤い相同染色体に、a と b は青い相同染色体にある。", facts: () => [['chromatids', '4'], ['homologues', '2']] },
  chiasma: { text: "乗換え：赤と青の染色分体が同じ位置で切れ、互いにつなぎ直されて、その下側がすべて入れ替わる。", facts: () => M.CROSS_OUT.map(([g, k]) => [g, k]) },
  assortPairs: { text: "中期Iの2組の相同染色体。各対の赤い染色体がどちら側を向くかはランダムで、もう一方の対には左右されない。", facts: s => [['now', M.orient(M.phase(s.c, M.ASSORT.run)) < 0.5 ? "A と B、a と b" : "A と b、a と B"], ['pairs', '2'], ['arrangements', '2']] },
  gameteTypes: { text: "4種類の配偶子。並び方1通りにつき2種類ができ、多数の減数分裂では4種類すべてが同じ割合になる。", facts: () => [['kinds', `2² = ${M.gameteKinds(2)}`], ["ヒト、n = 23", big(M.HUMAN_GAMETES)]] },
  monoGametes: { text: "Rr の植物がつくる配偶子：半分が R、半分が r をもつ。それらをもつ相同染色体が減数分裂Iで分離するためである。赤：R、白：r。", facts: () => [['P(R)', '1/2'], ['P(r)', '1/2']] },
  monoCells: { text: "各マスは1回の受精を表し、どれも同じ確率で起こる。卵から1つ、精子から1つの対立遺伝子を受け取る。", facts: s => [['filled', `${filledOf(s, M.MONO, M.MONO.run, 4)} / 4`], ['genotypes', "1 RR : 2 Rr : 1 rr"]] },
  monoSeeds: { text: "子の種子。RR と Rr は丸形、rr はしわ形。", facts: () => [['round', '3/4'], ['wrinkled', '1/4'], ["メンデル", `${big(M.MENDEL[0].D)} : ${big(M.MENDEL[0].R)}`]] },
  diGametes: { text: "RrYy の植物がつくる4種類の配偶子は、2つの遺伝子が別々の染色体にあるため、それぞれ4分の1ずつである。赤い球は優性の対立遺伝子 R と Y を表す。", facts: () => M.DI_GAMETES.map(g => [g, '1/4']) },
  diCells: { text: "同じ確率で起こる16通りの受精。それぞれ 1/4 × 1/4 = 1/16。", facts: s => [['filled', `16 のうち ${filledOf(s, M.DI, M.DI.run, 16)}`]] },
  diSeeds: { text: "子。形：丸形かしわ形。色：白は黄色、灰色は緑色を表す。", facts: () => CLS.map((c, k) => [c, `${M.DI_COUNTS[k]}/16`]) },
  diBars: { text: "マスから数えた4つの表現型：9 : 3 : 3 : 1。", facts: () => CLS.map((c, k) => [c, `${M.DI_COUNTS[k]}`]) },
  observed: { text: "二遺伝子雑種のF₂についてのメンデルの実測数。図の進行に合わせて数え上げる。", facts: () => CLS.map((c, k) => [c, `${M.OBS[k]}`]) },
  expected: { text: "同じ数の種子について 9 : 3 : 3 : 1 から予想される数：総数に 9/16、3/16、3/16、1/16 をかけたもの。", facts: () => CLS.map((c, k) => [c, `${M.EXP[k]}`]) },
  chiBar: { text: "χ² = Σ (o − e)²/e を、自由度3、p = 0.05 の臨界値と比べる。線より下なら帰無仮説を棄却しない。", facts: () => [['χ²', f(M.CHI2)], ["棄却限界値", `${M.CRIT[3]}`], ['conclusion', "棄却できない"]] },
  linkChroms: { text: "各相同染色体の染色分体1本ずつ：赤に A と B、青に a と b。乗換えは、その右側をすべて入れ替える。", facts: s => { const [ev] = M.linkEvent(s.c), x = M.XO[ev]; return [["乗換えの位置：", f(x, 1)], ["A の位置：", `${M.LINK.A}`], ["B の位置：", `${M.LINK.B}`], ['result', M.xoBetween(x) ? 'recombinant' : 'parental']]; } },
  crossPoint: { text: "この減数分裂で乗換えが起こる位置。2つの遺伝子の間で乗換えが起きたときだけ組換えが起こるので、遺伝子が離れているほど組換えは頻繁に起こる。", facts: s => { const [ev] = M.linkEvent(s.c), x = M.XO[ev]; return [["A と B の間", M.xoBetween(x) ? 'yes' : 'no']]; } },
  testcross: { text: "AaBb のハエと aabb の検定交雑。親型が組換え型をはるかに上回る。つまり、これらの遺伝子は連鎖している。", facts: () => [['recombinants', `${M.TC_REC} of ${M.TC_N}`], ['frequency', pct(M.RF)], ['distance', `${+(M.RF * 100).toFixed(1)} 地図単位`]] },
  sexGametes: { text: "母親の卵は Xᴿ か Xʳ をもち、父親の精子は Xᴿ か Y をもつ。", facts: () => [['eggs', "Xᴿ、Xʳ"], ['sperm', "Xᴿ、Y"]] },
  sexCells: { text: "それぞれの受精。父親の X をもつ卵は娘に、Y をもつ精子は息子になる。", facts: s => [['filled', `${filledOf(s, M.SEX, M.SEX.run, 4)} / 4`]] },
  eyes: { text: "子の目の色：赤か白。娘はすべて赤い目で、息子の半分は白い目になる。", facts: () => [['daughters', "すべて赤"], ['sons', "1/2 が赤、1/2 が白"]] },
  polyDots: { text: "各点は、同じ確率で生じる64個の子の1つで、大文字の対立遺伝子の数に応じた列に置かれる。", facts: s => { const u = M.phase(s.c, M.POLY.run); return [['fallen', `${M.polyFallen(M.resetting(u) ? 0 : u)} of ${M.POLY_N}`]]; } },
  polyExpected: { text: "期待される数：6回の抽出から大文字の対立遺伝子を k 個得る方法の数。", facts: () => M.POLY_COUNTS.map((n, k) => [`${k} capitals`, `${n}/64`]) },
  egg: { text: "卵：その核と、接合子が最初にもつすべての細胞質。", facts: () => [['gives', "核、細胞質、ミトコンドリア"]] },
  eggMito: { text: "卵のミトコンドリア。それぞれが独自の DNA をもつ。子に残るのはこれだけである。", facts: () => [["図中", `${M.MITO.egg}`]] },
  sperm: { text: "精子。頭部が父親の核を卵に運び込み、尾部は外に残る。", facts: () => [['gives', "半数体の核"]] },
  spermMito: { text: "精子のミトコンドリアは中片にあり、尾部を動かす。卵の中では分解される。", facts: s => [['left', `${Math.round(100 * M.spermMitoLeft(M.phase(s.c, M.MITO.run)))}%`]] },
  tsdCurve: { text: "転換温度が 29 °C のモデルのカメについて、孵卵温度に対するメスにかえる卵の割合。", facts: s => { const T = M.tsdT(s.c); return [['temperature', `${f(T, 1)} °C`], ['female', pct(M.female(T))]]; } },
  eggs: { text: "印の温度で孵卵した1回の産卵分：赤はメス、青はオスにかえる。遺伝子は同じで、温度が決める。", facts: s => { const T = M.tsdT(s.c), n = Math.round(M.TSD.clutch * M.female(T)); return [['female', `${n}`], ['male', `${M.TSD.clutch - n}`]]; } },
  ndCell: { text: "分裂する細胞とその娘細胞。減数分裂Iで不分離が起こると、一方の娘細胞は両方の相同染色体をもち、他方はどちらももたない。", facts: () => [['gametes', "n + 1、n + 1、n − 1、n − 1"]] },
  ndChroms: { text: "減数分裂Iで分離しない相同染色体の1対：両方が同じ極へ行く。そのあと減数分裂IIでは、姉妹染色分体がいつもどおり分離する。", facts: () => [["ヒトの場合", "21トリソミー：47本の染色体"]] },
  pedUnaffected: { text: "発症していない人：遺伝子型は AA か Aa。親族の情報から、保因者だと示せる人もいる。", facts: () => M.PEOPLE.filter(p => !p.aff).map(p => [p.id, p.g]) },
  pedAffected: { text: "II-2 は発症していて aa だが、両親は発症していない。これが劣性形質の特徴である。", facts: () => [['genotype', 'aa']] },
  pedWork: { text: "遺伝子型を導く順序：発症した息子が先、次にその両親、そして子どもたち。", facts: () => M.PEOPLE.map(p => [p.id, p.g]) },
};
