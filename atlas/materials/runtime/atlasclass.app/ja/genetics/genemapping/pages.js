// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const pct = (x, n = 1) => `${+(x * 100).toFixed(n)}%`;

export const PAGES = [
  {
    kicker: "第2章", title: "連鎖と遺伝子地図", sub: "遺伝子は染色体のどこにあるか",
    body: `
      <p class="lede">メンデルの第二法則（独立の法則）は、別々の染色体にある遺伝子について成り立つ。同じ染色体上の遺伝子は、乗換えで引き離されないかぎり一緒に伝わり、引き離される頻度が、遺伝子どうしがどれだけ離れているかの尺度になる。</p>
      <p>この考え方によって、染色体は地図になった。${M.MORGAN.year} 年にトーマス・ハント・モーガンが初めて1つの遺伝子を1本の染色体に結びつけ、その3年後に学生のアルフレッド・スターテヴァントが、ショウジョウバエのX染色体上の遺伝子で、最初の遺伝子地図を描いた。</p>
      <p>この章はその道筋をたどる：性染色体上の遺伝子、連鎖と組換え、遺伝子の順序を決める三点交雑、地図上の距離が組換え価と等しくない理由、そして家系からヒトの遺伝子の位置を決める方法。</p>`,
    cam: { target: [ST.xlink, 0.2, 0], az: -10, el: 8, dist: 25 }, lit: 'xlKids', look: {}, scene: 'xlink',
    fig: "白眼の母、赤眼の父",
  },
  {
    kicker: '2.1', title: "性染色体とX連鎖", sub: "モーガンの白眼のハエ",
    body: `
      <p class="lede">多くの動物では、性は形の異なる1対の染色体と結びついている。ヒトやショウジョウバエでは、雌はXX、雄はXYである。</p>
      <p>性の決まり方は生物によって異なる。哺乳類ではY染色体の <i>SRY</i> 遺伝子が雄への発生を始めるので、XXYの人は男性、Xだけの人（ターナー症候群）は女性になる。ショウジョウバエではYは性を決めない：X染色体の数と常染色体の組の数の比で決まるので、XXYのハエは雌、Xだけのハエは雄になる。鳥類はZとWを使い、雌がZWである。</p>
      <p>${M.MORGAN.year} 年、モーガンは赤眼のハエの中に白眼の雄を見つけた。これを赤眼の雌と交配すると、子はすべて赤眼で、そのF<sub>2</sub>は赤眼3：白眼1となったが、白眼のハエはすべて雄だった。彼は、眼の色の遺伝子はX染色体上にあり、Y染色体には対応する遺伝子がない、と提案した。</p>
      <p>逆交雑が決め手になる。図にある、白眼の雌（X<sup>w</sup>X<sup>w</sup>）× 赤眼の雄（X<sup>+</sup>Y）の交配：</p>
      <table class="data">
        <tr><th></th><th>精子 X<sup>+</sup></th><th>精子 Y</th></tr>
        <tr><th>卵 X<sup>w</sup></th><td>X<sup>+</sup>X<sup>w</sup> 赤眼の娘</td><td>X<sup>w</sup>Y 白眼の息子</td></tr>
      </table>
      <p>娘は父のX染色体を、息子は母のX染色体を受け取るので、形質は母から息子へと「たすき掛け（交叉遺伝）」で伝わる。雄はX染色体上の各遺伝子を1コピーしかもたない（<b>半接合</b>）ので、X染色体上の劣性対立遺伝子は必ず雄で現れる。血友病Aや赤緑色覚異常のようなX連鎖劣性の病気が男性にずっと多いのは、そのためである。</p>
      <p>逆交雑で異なる結果が出るのは、伴性遺伝の特徴である。1916年、カルビン・ブリッジスがこれを決定づけた：予想外の眼の色をもつまれな例外のハエが、理論の予測どおりの異常な性染色体をもっていたのである。</p>`,
    cam: { target: [ST.xlink, 0.2, 0], az: 0, el: 3, dist: 22 }, lit: 'xlGametes', look: {}, scene: 'xlink',
    fig: "Xʷ Xʷ × X⁺ Y",
  },
  {
    kicker: '2.2', title: "連鎖と組換え", sub: "一緒に伝わる遺伝子",
    body: `
      <p class="lede">1本の染色体上にある2つの遺伝子は<b>連鎖</b>している。配偶子は、親から受け取った組み合わせのままそれらを受け取る。ただし、減数分裂Iでその間に乗換えが起こり、もう一方の相同染色体上に入れかわる場合は別である。</p>
      <p>一方の親から <i>A B</i>、もう一方から <i>a b</i> を受け取ったハエを考えよう：これは<b>相引</b>（シス）で、<i>A B</i>/<i>a b</i> と書く。（<i>A b</i>/<i>a B</i> は<b>相反</b>（トランス）になる。）<i>a b</i>/<i>a b</i> との検定交雑で、その個体のそれぞれの配偶子が直接わかる。仮想の交雑では：</p>
      <table class="data">
        <tr><th>配偶子</th><th>子</th><th></th></tr>
        ${M.TC.map(([g, n, k]) => `<tr><td>${g}</td><td>${big(n)}</td><td>${k}</td></tr>`).join('')}
      </table>
      <p>連鎖していない遺伝子なら、4つのクラスが同数になる。ここでは親型のクラスが多く、それが連鎖のしるしである。<b>組換え価</b>は</p>
      <div class="eq">${tex(String.raw`RF = \frac{\text{recombinants}}{\text{total}} = \frac{${M.TC_REC}}{${big(M.TC_N).replace(',', '{,}')}} = ${f(M.RF, 3)}`)}</div>
      <p>スターテヴァントの洞察は、乗換えはどこでもほぼ同じ確率で起こるので、遠く離れた遺伝子ほどよく組換えを起こす、というものだった。<b>地図単位</b>、つまり<b>センチモルガン</b>（cM）は組換え1%にあたり、<i>A</i> と <i>B</i> は約 ${Math.round(M.RF * 100)} cM 離れている。</p>
      <p>図では減数分裂 ${M.LINK.events} 回を示し、それぞれが別の位置で乗換えを1回起こす。<i>A</i> と <i>B</i> の間で起こったものだけが、組換え型の染色分体を生じる。</p>`,
    cam: { target: [ST.link, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'crossPoint', look: {}, scene: 'link',
    fig: "AとBの間の乗換えだけが数に入る",
  },
  {
    kicker: '2.3', title: "三点検定交雑", sub: "順序と距離が同時にわかる",
    body: `
      <p class="lede">三重ヘテロ接合体を三重劣性の個体と交雑すると、子の8つのクラスができ、そこから遺伝子の順序と距離の両方がわかる。</p>
      <table class="data">
        <tr><th>配偶子（遺伝子を a、b、c の順に表記）</th><th>子</th><th>種類</th></tr>
        ${M.TP.map(r => `<tr><td><i>${r.g}</i></td><td>${r.n}</td><td>${r.k.replace(/, .*/, '')}</td></tr>`).join('')}
      </table>
      <p><b>1. 親型：</b>最も多い2つのクラス、<i>A B C</i> と <i>a b c</i>。<b>2. 二重乗換え型：</b>最も少ない2つ、<i>A B c</i> と <i>a b C</i>。二重乗換えで入れかわるのは<b>真ん中</b>の遺伝子だけで、これらを親型と比べると、動いたのは <i>C</i> である：順序は <i>A</i>–<i>C</i>–<i>B</i> だ。</p>
      <p><b>3. 距離：</b>各区間の組換え型は、その区間の一重乗換え型に、両方の区間で組換えを起こしている二重乗換え型を加えたものである：</p>
      <div class="eq">${tex(String.raw`d_{AC} = \frac{${M.SCO1} + ${M.DCO}}{${M.TP_N}} = ${M.D_AC}\ \text{cM}, \qquad d_{CB} = \frac{${M.SCO2} + ${M.DCO}}{${M.TP_N}} = ${M.D_CB}\ \text{cM}`)}</div>
      <p>したがって <i>A</i> と <i>B</i> は ${M.D_AB} cM 離れている。<i>A</i>–<i>B</i> の組換え型だけを直接数えると ${M.RF_AB}% になる：二重乗換えは <i>A</i> と <i>B</i> を親型の組み合わせに戻し、見えなくしてしまうからだ。</p>
      <p><b>4. 干渉：</b>2つの区間での乗換えが独立なら、二重乗換え型は ${M.D_AC / 100} × ${M.D_CB / 100} × ${M.TP_N} = ${f(M.EXP_DCO, 0)} 個になるはずである。実際には ${M.DCO} 個だった。</p>
      <div class="eq">${tex(String.raw`\text{coefficient of coincidence} = \frac{${M.DCO}}{${f(M.EXP_DCO, 0)}} = ${f(M.COC, 3)}, \qquad I = 1 - ${f(M.COC, 3)} = ${f(M.INTERF, 3)}`)}</div>
      <p>1か所で乗換えが起こると、近くで別の乗換えが起こりにくくなる。このような正の干渉がふつうである。</p>`,
    cam: { target: [ST.three, -0.4, 0], az: 0, el: 3, dist: 26 }, lit: 'threeBars', look: {}, scene: 'three',
    fig: "二重乗換えでは真ん中の遺伝子が動く",
  },
  {
    kicker: '2.4', title: "地図上の距離と50%の上限", sub: "地図関数",
    body: `
      <p class="lede">組換え価は、2つの遺伝子がどれだけ離れていても50%を超えない。乗換えには四分子の4本の染色分体のうち2本しか関わらず、乗換えが何度も起こると、2つの遺伝子は無作為に混ぜ合わされ、配偶子の半分が親型、半分が組換え型になるからだ。</p>
      <p>地図上の距離とは、2つの遺伝子の間で染色分体1本あたりに起こる乗換えの平均回数に100をかけたものである。近い遺伝子では、2つは一致する。遠い遺伝子では、偶数回の乗換えが親型の組み合わせを元に戻すので、組換え価は距離よりも小さくなる。</p>
      <p>乗換えが独立に起こる（干渉がない）場合は、ホールデンの地図関数がこの2つを結びつける。<i>d</i> はモルガン単位（1 M = 100 cM）である：</p>
      <div class="eq">${tex(String.raw`r = \tfrac12\left(1 - e^{-2d}\right), \qquad d = -\tfrac12 \ln(1 - 2r)`)}</div>
      <p>測定された組換え価 ${pct(M.HAL_R, 0)} は、次のようになる</p>
      <div class="eq">${tex(String.raw`d = -\tfrac12 \ln(1 - 0.6) = ${f(M.HAL_D, 3)}\ \text{M} = ${f(M.HAL_D * 100, 1)}\ \text{cM}`)}</div>
      <p>そのため、地図は短い区間を足し合わせてつくるのであって、1つの長い区間からはつくらない。同じ染色体上の遺伝子は、地図上で50 cMより離れていても、連鎖していないかのように独立に分配されることがある：それでも染色体上にあるので<b>シンテニー</b>の関係にあり、これは地図からしかわからない。</p>`,
    cam: { target: [ST.hal, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'halCurve', look: {}, scene: 'hal',
    fig: "組換えは50%で頭打ちになる",
  },
  {
    kicker: '2.5', title: "ヒトの遺伝子の地図づくり", sub: "LODスコア",
    body: `
      <p class="lede">ヒトの家系は小さいので、病気の遺伝子とマーカーの連鎖は証拠として重みづけして評価される：2つが組換え価 θ で連鎖している場合は、連鎖していない場合（θ = 0.5）と比べて、その家系の子どもたちの結果がどれだけ起こりやすいだろうか？</p>
      <div class="eq">${tex(String.raw`\text{LOD}(\theta) = \log_{10} \frac{\theta^{k}(1-\theta)^{n-k}}{(1/2)^{n}}`)}</div>
      <p>これは、情報のある減数分裂 <i>n</i> 回のうち <i>k</i> 回が組換え型の場合である。図の家系では、子ども ${M.LOD.n} 人のうち ${M.LOD.k} 人が組換え型である。最良の推定値は θ = ${M.LOD.k}/${M.LOD.n} = ${M.LOD.theta} で、このとき</p>
      <div class="eq">${tex(String.raw`\text{LOD}(0.1) = \log_{10}\frac{0.1 \times 0.9^{9}}{0.5^{10}} = ${f(M.LOD_MAX)}`)}</div>
      <p>データは、連鎖があるとした場合に 10<sup>${f(M.LOD_MAX)}</sup> ≈ ${Math.round(10 ** M.LOD_MAX)} 倍起こりやすい。独立した家系の尤度は掛け合わされるので、LODスコアは<b>足し算</b>になる。慣例では、合計が3以上（1,000対1のオッズ）なら連鎖の証拠、−2以下なら連鎖がない証拠とみなす。このような家系が2つあれば ${f(2 * M.LOD_MAX)} になり、しきい値を超える。</p>
      <p>家系での連鎖解析は、1980年代にハンチントン病や嚢胞性線維症の遺伝子を見つけた。今では、大きな集団を使うゲノムワイド関連解析（第8章）が、この作業の多くを担っている。</p>`,
    cam: { target: [ST.lod, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'lodTwo', look: {}, scene: 'lod',
    fig: "連鎖の証拠を、家系ごとに合計する",
  },
];

export const PLATES = {
  xlGametes: { text: "母親の卵はすべて Xʷ（白）をもち、父親の精子は X⁺（赤）か Y（黒、短い）をもつ。", facts: () => [['eggs', 'Xʷ'], ['sperm', "X⁺ または Y"]] },
  xlKids: { text: "娘はそれぞれ父親のX⁺を受け取って赤眼になり、息子はそれぞれ母親のXʷを受け取って白眼になる。", facts: s => [['filled', `${M.filled(M.phase(s.c, M.XL.run), M.XL, 4)} / 4`], ['daughters', "すべて赤"], ['sons', "すべて白"]] },
  linkChroms: { text: "A B / a b のハエの、各相同染色体からの染色分体1本ずつ。乗換えは、その右側をすべて入れかえる。", facts: () => [["A の位置：", `${M.LINK.A}`], ["B の位置：", `${M.LINK.B}`], ['chromosome', `${M.LINK.x0} to ${M.LINK.x1}`]] },
  crossPoint: { text: "この減数分裂で乗換えが起こる位置。AとBの間なら染色分体は組換え型（A b、a B）になり、外側ならAとBは一緒のまま。", facts: s => { const [ev] = M.linkEvent(s.c), x = M.XO[ev]; return [['meiosis', `${ev + 1} of ${M.LINK.events}`], ["乗換えの位置：", f(x, 1)], ['result', M.between(x) ? 'recombinant' : 'parental']]; } },
  linkTally: { text: "累積の集計。長い目で見ると、組換え型の割合は、遺伝子の間にある染色体の割合になる。", facts: s => { const [p, r] = M.tally(s.c); return [['parental', `${p}`], ['recombinant', `${r}`], ["期待される割合", pct((M.LINK.B - M.LINK.A) / (M.LINK.x1 - M.LINK.x0))]]; } },
  threeChroms: { text: "三重ヘテロ接合体の2本の相同染色体。A、C、Bが本来の順序で並ぶ。図は、乗換えなし、各区間で1回ずつ、両方で起こる場合を順に示す。", facts: s => [['now', M.KINDS[M.kindAt(s.c)]], ['order', "A – C – B"]] },
  threeBars: { text: "検定交雑の8つのクラス。青：親型。白：一重乗換え型。赤：二重乗換え型で、最もまれ。", facts: () => [['A–C', `${M.D_AC} cM`], ['C–B', `${M.D_CB} cM`], ['coincidence', f(M.COC, 3)], ['interference', f(M.INTERF, 3)]] },
  halCurve: { text: "ホールデンの地図関数：乗換えが独立なときの、地図上の距離に対する組換え価。50%に向かって平らになる。", facts: s => { const d = M.halD(s.c); return [['d', `${(100 * d).toFixed(0)} cM`], ['r', pct(M.rOfD(d))]]; } },
  halLine: { text: "r = d：すべての乗換えが見えるなら組換え価はこうなるはず。近い遺伝子はこれに従い、遠い遺伝子はずっと下に外れる。", facts: () => [["組換え価30%", `${f(M.HAL_D * 100, 1)} cM`]] },
  lodOne: { text: "減数分裂10回のうち組換え型が1回の1家系について、θ の各値でのLODスコア。", facts: () => [["ピークの θ", `${M.LOD.theta}`], ["ピークのLOD", f(M.LOD_MAX)]] },
  lodTwo: { text: "同じ種類の独立した2家系：LODスコアが足されて、ピークは3を超える。", facts: () => [["ピークのLOD", f(2 * M.LOD_MAX)], ['threshold', `${M.LOD.sig}`]] },
};
