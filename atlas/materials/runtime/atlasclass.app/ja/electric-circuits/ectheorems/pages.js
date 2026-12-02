// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const { SP, ST, TH, DS } = M;

export const PAGES = [
  {
    kicker: "第4章", title: "回路の定理", sub: "重ね合わせの理、テブナンの定理、ノートンの定理、最大電力伝達",
    body: `
      <p class="lede">回路のうち大事なのは一部分だけ、ということがよくある。回路の端につながれた負荷や、差し込まれた機器などだ。回路の定理を使えば、それ以外の部分を、端子から見て同じように振る舞うもっと単純なものに置き換えられる。</p>
<p>左の図では、${TH.Vs} V の電源と3つの抵抗が、端子 a、b を通して負荷を駆動している。右の図では、${g(M.VTH)} V の電源が1つの ${g(M.RTH)} Ω の抵抗の後ろにつながっている。同じ ${M.RL_EX} Ω の負荷をどちらにつないでも、流れる電流は同じ ${g(M.iLoad(M.RL_EX))} A になる。端子から見ると、2つは区別できない。右の回路は、左の回路の<b>テブナン等価回路</b>である。</p>
<p>これはすべて<b>線形性</b>にもとづく。抵抗、線形の従属電源、独立電源でできた回路では、出力が電源に対して線形になる。このことから次のものが導かれる。</p>
<ul class="rules">
<li><b>重ね合わせの理</b>：電源を1つずつ単独で作用させたときの効果を求めて足す。</li>
<li><b>電源変換</b>：電圧源と直列抵抗を、電流源と並列抵抗に置き換える。</li>
<li><b>テブナンの定理</b>と<b>ノートンの定理</b>：線形な2端子回路網は、1つの電源と1つの抵抗で表せる。</li>
<li><b>最大電力伝達</b>：回路網から最も大きな電力を受け取る負荷。</li>
</ul>`,
    cam: cam('open', 25, { az: -6, el: 4 }), lit: 'opThev', look: {}, scene: 'open',
    fig: "回路網とその等価回路",
  },
  {
    kicker: '4.1', title: "重ね合わせの理", sub: "電源を1つずつ",
    body: `
      <p class="lede">線形回路では、どの電圧や電流も、各独立電源が単独で作用したときの寄与の和になる。</p>
<p>1つの電源だけを作用させるには、ほかの電源を<b>オフ</b>にする。0 V にした電圧源は<b>短絡</b>、0 A にした電流源は<b>開放</b>になる。従属電源はオフにしない。従属電源は、制御している量に応じてそのまま残る。</p>
<p>この回路には ${SP.Vs} V の電源と ${SP.Is} A の電源がある。${SP.R2} Ω にかかる電圧 <i>v</i> を求める。</p>
<ul class="rules">
<li>${SP.Vs} V だけ（${SP.Is} A の電源は開放）：分圧になり、<i>v</i>′ = ${SP.Vs} × ${SP.R2}/(${SP.R1} + ${SP.R2}) = ${g(M.V_VS)} V。</li>
<li>${SP.Is} A だけ（${SP.Vs} V の電源は短絡）：${SP.Is} A が ${SP.R1} ∥ ${SP.R2} = ${g(SP.R1 * SP.R2 / (SP.R1 + SP.R2))} Ω に流れ込むので、<i>v</i>″ = ${g(M.V_IS)} V。</li>
<li>両方：<i>v</i> = ${g(M.V_VS)} + ${g(M.V_IS)} = <b>${g(M.V_BOTH)} V</b>。</li>
</ul>
<p>節点解析で確かめる。${tex.inline(String.raw`\frac{v - ${SP.Vs}}{${SP.R1}} + \frac{v}{${SP.R2}} = ${SP.Is}`)} から <i>v</i> = ${g(M.V_BOTH)} V となる。</p>
<p><b>電力は重ね合わせられない。</b>電力は電圧や電流の2乗に比例するからだ。${SP.R2} Ω の抵抗が消費する電力は ${g(M.V_BOTH)}²/${SP.R2} = ${g(M.P_BOTH, 1)} W であり、${g(M.V_VS)}²/${SP.R2} + ${g(M.V_IS)}²/${SP.R2} = ${g(M.P_PARTS, 1)} W ではない。先に電圧や電流を足してから、電力を求めよう。</p>
<p>重ね合わせの理が役立つのは、電源の種類が異なるときだ。たとえば、増幅器での直流バイアスと小さな信号、あるいは周波数の異なる電源（第8章）などである。</p>`,
    cam: cam('superpos', 22, { az: 5 }), lit: 'spBoth', look: {}, scene: 'superpos',
    fig: "各電源が単独のとき、そして両方のとき",
  },
  {
    kicker: '4.2', title: "電源変換", sub: "直列の電圧源 ⇄ 並列の電流源",
    body: `
      <p class="lede">抵抗 <i>R</i> と直列の電圧源 <i>v<sub>s</sub></i> は、同じ <i>R</i> と並列の電流源 <i>i<sub>s</sub></i> = <i>v<sub>s</sub></i>/<i>R</i> に置き換えられるし、その逆もできる。外から見て、違いは分からない。</p>
<p>理由：任意の負荷 <i>R<sub>L</sub></i> をつないでみよう。左では負荷の電圧は分圧で、${tex.inline(String.raw`v_s\frac{R_L}{R + R_L}`)} となる。右では ${tex.inline(String.raw`i_s\,(R \parallel R_L) = \frac{v_s}{R}\cdot\frac{RR_L}{R + R_L}`)} で、同じ値になる。図では、${ST.R} Ω の後ろの ${ST.Vs} V が、${ST.R} Ω の隣の ${g(M.ST_I)} A になる。<i>R<sub>L</sub></i> = 3 Ω のとき、どちらも ${g(M.vLoadV(3))} V を与える。</p>
<p>注意点：</p>
<ul class="rules">
<li>電流源の矢印は、電圧源の + 端子の向きを指す。</li>
<li>同じなのは外側から見た場合だけだ。内部では、2つが消費する電力は異なる（何もつながないとき、左の回路は何も消費しないが、右の回路は抵抗で ${g(M.ST_I ** 2 * ST.R)} W を消費する）。</li>
<li>抵抗のない理想電源（<i>R</i> = 0 または ∞）は変換できない。</li>
</ul>
<p>変換を繰り返すと、電源と抵抗の梯子型の回路を1つの電源にまとめられる。節点方程式を立てるより速いことも多い。</p>`,
    cam: cam('transform', 21, { az: -5 }), lit: 'stLoad', look: {}, scene: 'transform',
    fig: "等価な2つの電源",
  },
  {
    kicker: '4.3', title: "テブナンの定理", sub: "線形回路網は、抵抗の後ろにつながる電源と等価",
    body: `
      <p class="lede">2つの端子から見ると、線形回路網はどれも、電圧源 <i>V</i><sub>Th</sub> と抵抗 <i>R</i><sub>Th</sub> の直列回路と等価である（レオン・シャルル・テブナン、1883年）。</p>
<ul class="rules">
<li><b><i>V</i><sub>Th</sub></b> は、端子の<b>開放電圧</b>だ。何もつながなければ ${TH.R3} Ω には電流が流れないので、<i>V</i><sub>Th</sub> は分圧の電圧になる。${TH.Vs} × ${TH.R2}/(${TH.R1} + ${TH.R2}) = <b>${g(M.VTH)} V</b>。</li>
<li><b><i>R</i><sub>Th</sub></b> は、すべての独立電源をオフにして端子から見た抵抗だ。${TH.Vs} V の電源を短絡すると、${TH.R1} ∥ ${TH.R2} + ${TH.R3} = <b>${g(M.RTH_DIRECT)} Ω</b>。</li>
</ul>
<p>3つめの測定がこの2つを結びつける。端子を短絡すると<b>短絡電流</b> <i>i</i><sub>sc</sub> = ${g(M.ISC)} A が流れるので、<i>R</i><sub>Th</sub> = <i>V</i><sub>Th</sub>/<i>i</i><sub>sc</sub> = ${g(M.VTH)}/${g(M.ISC)} = ${g(M.RTH)} Ω となる。3つのうち2つが分かれば、残りも求まる。</p>
<p>グラフを見ると、電源1つと抵抗1つで足りる理由が分かる。どんな負荷をつないでも、端子の電圧と電流は、開放点から短絡点まで1本の直線 ${tex.inline(String.raw`v_{ab} = ${g(M.VTH)} - ${g(M.RTH)}\,i`)} の上にのる。線形回路網がつくれるのは直線だけで、直線を決める数は2つ、切片（<i>V</i><sub>Th</sub>）と傾き（−<i>R</i><sub>Th</sub>）だ。負荷の動作点は、負荷自身の直線 <i>v</i> = <i>R<sub>L</sub>i</i> が交わるところで決まる。</p>
<p>${M.RL_EX} Ω の負荷なら、回路網をもう一度解かなくても <i>i</i> = ${g(M.VTH)}/(${g(M.RTH)} + ${M.RL_EX}) = ${g(M.iLoad(M.RL_EX))} A と分かる。</p>`,
    cam: cam('thevenin', 25, { az: 6 }), lit: 'thLine', look: {}, scene: 'thevenin',
    fig: "回路網とその端子特性線",
  },
  {
    kicker: '4.4', title: "ノートンの定理", sub: "または、抵抗と並列の電流源",
    body: `
      <p class="lede">同じ回路網は、電流源 <i>i</i><sub>N</sub> と抵抗 <i>R</i><sub>N</sub> の並列回路とも等価である（エドワード・ノートン、1926年）。これは、テブナン等価回路を電源変換したものだ。</p>
<div class="eq">${tex(String.raw`i_N = i_{\text{sc}} = \frac{V_{\text{Th}}}{R_{\text{Th}}} = \frac{${g(M.VTH)}}{${g(M.RTH)}} = ${g(M.ISC)}\ \text{A} \qquad R_N = R_{\text{Th}} = ${g(M.RTH)}\ \Omega`)}</div>
<p>ノートン電流は、端子間を短絡したときに流れる電流である。図では、どちらの形でも、短絡には ${g(M.ISC)} A が流れる。テブナン形では直列抵抗が電流を制限する。ノートン形では、短絡が電源の電流をすべて受け取り、隣の ${g(M.RTH)} Ω には何も流れない。</p>
<p>どちらを使うかは、便利さで決まる。テブナン形は直列の負荷や電圧源的な考え方（電池、増幅器の出力）に向き、ノートン形は並列の負荷や電流源的な考え方（トランジスタのコレクタ、フォトダイオード）に向く。</p>
<p>どちらを求めるにも、<i>v</i><sub>oc</sub>、<i>i</i><sub>sc</sub>、<i>R</i><sub>Th</sub> のうち、いちばん求めやすい2つを使えばよい。電源をオフにする方法が使えるのは、すべての電源が独立電源のときだけだ。次のページでは従属電源を扱う。</p>`,
    cam: cam('norton', 21, { az: -5 }), lit: 'noNorton', look: {}, scene: 'norton',
    fig: "テブナン形とノートン形",
  },
  {
    kicker: '4.5', title: "従属電源をもつ等価回路", sub: "テスト電源法",
    body: `
      <p class="lede">従属電源は、その値が回路の残りの部分に結びついているので、オフにできない。<i>R</i><sub>Th</sub> を求めるには、独立電源だけをオフにし、端子を<b>テスト電源</b>で駆動して応答を測る。</p>
<div class="eq">${tex(String.raw`R_{\text{Th}} = \frac{v_T}{i_T}`)}</div>
<p>図の回路網は、${DS.R} Ω の抵抗と、その隣の電流制御電流源でできていて、端子 a に ${DS.beta}<i>i<sub>x</sub></i> を戻している。<i>v<sub>T</sub></i> = ${DS.vT} V を加える。</p>
<ul class="rules">
<li>抵抗には <i>i<sub>x</sub></i> = ${DS.vT}/${DS.R} = ${g(M.DS_IX, 3)} A が流れる。</li>
<li>従属電源は、そのうち ${DS.beta}<i>i<sub>x</sub></i> = ${g(DS.beta * M.DS_IX, 3)} A を自分で供給する。</li>
<li>残りはテスト電源が供給する。<i>i<sub>T</sub></i> = ${g(M.DS_IX, 3)} − ${g(DS.beta * M.DS_IX, 3)} = ${g(M.DS_IT, 3)} A。</li>
</ul>
<div class="eq">${tex(String.raw`R_{\text{Th}} = \frac{${DS.vT}}{${g(M.DS_IT, 3)}} = ${g(M.DS_RTH)}\ \Omega`)}</div>
<p>${DS.R} Ω の抵抗は、外から見ると ${g(M.DS_RTH)} Ω に見える。従属電源がその仕事の半分を担っているのだ。従属電源を通じたフィードバックは、抵抗を大きくも小さくも、さらには負にも見せることができる。増幅器が入出力のインピーダンスを調整できるのは、この働きによる。内部に独立電源がなければ、<i>V</i><sub>Th</sub> = 0 である。</p>`,
    cam: cam('dependent', 15, { az: 6 }), lit: 'dsTest', look: {}, scene: 'dependent',
    fig: "従属電源をもつ回路網のテスト電源",
  },
  {
    kicker: '4.6', title: "最大電力伝達", sub: "最も多くの電力を受け取る負荷",
    body: `
      <p class="lede">テブナン等価回路 <i>V</i><sub>Th</sub>、<i>R</i><sub>Th</sub> をもつ回路網が負荷 <i>R<sub>L</sub></i> に供給する電力は、次のとおりである。</p>
<div class="eq">${tex(String.raw`p_L = i^2R_L = \left(\frac{V_{\text{Th}}}{R_{\text{Th}} + R_L}\right)^2 R_L`)}</div>
<p>きわめて小さい負荷には大きな電流が流れるが電圧はほとんどかからず、きわめて大きい負荷には大きな電圧がかかるが電流はほとんど流れない。その間にピークがある。<i>dp<sub>L</sub></i>/<i>dR<sub>L</sub></i> = 0 とおくと、次の式になる。</p>
<div class="eq">${tex(String.raw`R_L = R_{\text{Th}} \qquad p_{\max} = \frac{V_{\text{Th}}^2}{4R_{\text{Th}}}`)}</div>
<p>この章の回路網では、最も多くの電力を受け取る負荷は <b>${g(M.RTH)} Ω</b> で、受け取る電力は ${g(M.VTH)}²/(4 × ${g(M.RTH)}) = <b>${g(M.PMAX)} W</b> である。その両側では電力が下がる。2 Ω で ${g(M.pLoad(2), 2)} W、32 Ω で ${g(M.pLoad(32), 2)} W だ。</p>
<p>ピークでは、負荷と <i>R</i><sub>Th</sub> に同じ電流が流れ、同じ抵抗値をもつので、受け取る電力も等しい。つまり、電源の電力のうち負荷に届くのは<b>半分</b>だけだ。整合がふさわしいのは、信号が弱くて1マイクロワットも無駄にできない場面（アンテナと受信機、オーディオの段）で、電力の供給には向かない。送電網は、電力の大半が届くように、電源の抵抗よりずっと大きな抵抗の負荷を動かす（効率は <i>R<sub>L</sub></i>/(<i>R</i><sub>Th</sub> + <i>R<sub>L</sub></i>) で、ここでは 32 Ω のとき ${g(100 * M.eff(32), 1)}% ）。</p>`,
    cam: cam('maxpower', 23, { az: -5 }), lit: 'mpCurve', look: {}, scene: 'maxpower',
    fig: "負荷抵抗に対する負荷電力",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opNet: { text: "回路網：電源1つと抵抗3つ。手が届くのは端子 a と b だけ。", facts: () => [["開放電圧 v", `${g(M.VTH)} V`], ["短絡電流 i", `${g(M.ISC)} A`]] },
  opThev: { text: "電源1つと抵抗1つで、端子での振る舞いは同じ。", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  opLoad: { text: "どちらに同じ負荷をつないでも、同じ電流が流れる。", facts: () => [['R_L', `${M.RL_EX} Ω`], ['i', `${g(M.iLoad(M.RL_EX))} A`]] },
  spBoth: { text: "両方の電源が作用している状態。", facts: () => [['v', `${g(M.V_BOTH)} V`]] },
  spVs: { text: "電圧源だけ：電流源は開放になる。", facts: () => [['v′', `${g(M.V_VS)} V`]] },
  spIs: { text: "電流源だけ：電圧源は短絡になる。", facts: () => [['v″', `${g(M.V_IS)} V`]] },
  stSeries: { text: "直列抵抗の後ろの電圧源。", facts: s => { const R = M.loadT(s.c); return [['R_L', `${r(R)} Ω`], ['v_L', `${r(M.vLoadV(R))} V`]]; } },
  stParallel: { text: "変換後の電源：v_s/R が同じ R の隣に。", facts: s => { const R = M.loadT(s.c); return [['R_L', `${r(R)} Ω`], ['v_L', `${r(M.vLoadI(R))} V`]]; } },
  stLoad: { text: "どの R_L でも、負荷電圧は両側で同じ。", facts: s => { const R = M.loadT(s.c); return [['R_L', `${r(R)} Ω`], ['v_L', `${r(M.vLoadV(R))} V`]]; } },
  thNet: { text: "置き換える回路網。", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  thLoad: { text: "0.6 Ω から 60 Ω まで変化させる負荷。", facts: s => { const R = M.loadTh(s.c); return [['R_L', `${r(R)} Ω`], ['i', `${r(M.iLoad(R))} A`]]; } },
  thLine: { text: "端子の (i, v) の組はすべてこの直線上にある。切片は V_Th、傾きは −R_Th。", facts: () => [["i = 0 のときの v", `${g(M.VTH)} V`], ["v = 0 のときの i", `${g(M.ISC)} A`]] },
  thOp: { text: "負荷線は端子特性線とここで交わる。", facts: s => { const R = M.loadTh(s.c), i = M.iLoad(R); return [['i', `${r(i)} A`], ['v', `${r(M.vTerm(i))} V`]]; } },
  noThev: { text: "テブナン形。", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  noNorton: { text: "ノートン形：電流源は短絡電流に等しい。", facts: () => [['i_N', `${g(M.ISC)} A`], ['R_N', `${g(M.RTH)} Ω`]] },
  noShort: { text: "端子間の短絡には、どちらの形でも同じ電流が流れる。", facts: () => [['i_sc', `${g(M.ISC)} A`]] },
  dsNet: { text: "抵抗1つと電流制御電流源。独立電源はなし。", facts: () => [['R', `${DS.R} Ω`], ['gain', `${DS.beta}`]] },
  dsTest: { text: "1 V のテスト電源：供給する電流から R_Th が分かる。", facts: () => [['v_T', `${DS.vT} V`], ['i_T', `${g(M.DS_IT, 3)} A`], ['R_Th', `${g(M.DS_RTH)} Ω`]] },
  dsIx: { text: "抵抗に流れる制御電流。", facts: () => [['i_x', `${g(M.DS_IX, 3)} A`]] },
  mpThev: { text: "テブナン等価回路に簡約した回路網。", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  mpLoad: { text: "変化させる負荷抵抗。", facts: s => { const R = M.loadP(s.c); return [['R_L', `${r(R)} Ω`], ['p_L', `${r(M.pLoad(R))} W`], ['efficiency', `${r(100 * M.eff(R), 0)}%`]]; } },
  mpCurve: { text: "R_L に対する p_L：両側で小さく、負荷が R_Th に一致するところにピークがある。", facts: s => { const R = M.loadP(s.c); return [['R_L', `${r(R)} Ω`], ['p_L', `${r(M.pLoad(R))} W`]]; } },
  mpPeak: { text: "最大値：R_L = R_Th のとき。電源内部で電力の半分が失われる。", facts: () => [['R_L', `${g(M.RTH)} Ω`], ['p_max', `${g(M.PMAX)} W`], ['efficiency', '50%']] },
};
