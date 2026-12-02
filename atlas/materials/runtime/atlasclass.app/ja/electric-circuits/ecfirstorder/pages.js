// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { CAP, IND, RC, RL, ST, SQ } = M;
const [PA, PB] = M.PAIR;

export const PAGES = [
  {
    kicker: "第6章", title: "一次回路", sub: "コンデンサー、インダクター、そして指数関数",
    body: `
      <p class="lede">抵抗はすぐに応答します。電圧を変えれば、電流もすぐに変わります。コンデンサーとインダクターはそうではありません。コンデンサーは電場に、インダクターは磁場にエネルギーをためますが、ためたエネルギーはゼロの時間では変わりません。そのため、スイッチを入れると、そのどちらかを含む回路が落ち着くまでには時間がかかり、落ち着き方はいつも同じ曲線、つまり指数関数です。</p>
      <p>図ではスイッチを閉じて、${ST.Vs} V の電源を ${ST.R / 1e3} kΩ を通して、${ST.V0} V にチャージされた ${ST.C * 1e6} µF のコンデンサーにつなぎます。コンデンサーの電圧は ${ST.Vs} V に向かって上がり、最初は速く、その後はどんどんゆっくりになって、${g(3 * M.TAU_ST)} ms 後には最終値の 5% 以内に達します。</p>
      <p>コンデンサーまたはインダクターが一つだけの回路（まとめられるものはまとめたあと）は、一階の微分方程式で表されます。これが<b>一次回路</b>です。この章では次を学びます。</p>
      <ul class="rules">
        <li><b>コンデンサー</b>と<b>インダクター</b>、そして直列・並列の合成</li>
        <li>RC・RL 回路の<b>自然応答</b>と<b>時定数</b></li>
        <li><b>ステップ応答</b>と、どんな一次回路も解ける近道</li>
        <li><b>方形波</b>を入力したコンデンサー</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: -0.2 }), lit: 'opCurve', look: {}, scene: 'open',
    fig: "抵抗を通して充電されるコンデンサー",
  },
  {
    kicker: '6.1', title: "コンデンサー", sub: "i = C dv/dt",
    body: `
      <p class="lede">コンデンサーは、絶縁体で隔てられた二つの導体です。両端に電圧 <i>v</i> をかけると、一方の極板に電荷 +<i>q</i>、もう一方に −<i>q</i> がたまり、それは比例します：<i>q</i> = <i>Cv</i>。定数 <i>C</i> は<b>静電容量</b>で、単位はファラド (F) です。実用的な値はピコファラドからミリファラドまでです。</p>
      <p>電流は電荷が到着する割合なので、<i>q</i> = <i>Cv</i> を微分すると：</p>
      <div class="eq">${tex(String.raw`i = C\,\frac{dv}{dt}`)}</div>
      <p>図では、電源が ${CAP.C * 1e6} µF に、${CAP.T / 2} ms で 0 から ${CAP.Vp} V まで上がって戻る電圧を加えます。上がるとき、<i>dv</i>/<i>dt</i> = ${CAP.Vp} V / ${CAP.T / 2} ms = ${g(CAP.Vp / (CAP.T / 2 / 1000))} V/s なので、<i>i</i> = ${tex.inline(String.raw`10^{-6}`)} × ${g(CAP.Vp / (CAP.T / 2 / 1000))} = ${g(M.CAP_I)} mA。下がるときは −${g(M.CAP_I)} mA です。電流は電圧そのものではなく、電圧が<i>どれだけ速く変わるか</i>で決まります。</p>
      <p>ここから三つのことがわかります。</p>
      <ul class="rules">
        <li>電圧が一定なら電流はゼロ：<b>定常の直流では、コンデンサーは開放回路</b>です。</li>
        <li>電圧が急に跳ぶと無限大の電流が必要になるので、<b>コンデンサーの電圧は瞬間的には変われません</b>。</li>
        <li>ためられるエネルギーは ${tex.inline(String.raw`w = \tfrac12 Cv^2`)}：${CAP.Vp} V で ${g(M.CAP_W)} µJ。理想的なコンデンサーはエネルギーをためて返し、まったく消費しません。</li>
      </ul>`,
    cam: cam('capacitor', 25, { az: 6, dx: -0.2 }), lit: 'caWaves', look: {}, scene: 'capacitor',
    fig: "ランプ波で駆動されるコンデンサー",
  },
  {
    kicker: '6.2', title: "インダクター", sub: "v = L di/dt",
    body: `
      <p class="lede">インダクターは導線のコイルです。電流が流れると磁場ができ、磁場が変化するとコイルの両端に変化を妨げる向きの電圧が誘導されます（ファラデーの法則）。</p>
      <div class="eq">${tex(String.raw`v = L\,\frac{di}{dt}`)}</div>
      <p>定数 <i>L</i> は<b>インダクタンス</b>で、単位はヘンリー (H) です。実用的な値はナノヘンリーからヘンリーまでです。インダクターのことはすべて、電圧と電流を入れ替えるとコンデンサーの鏡写しになります。</p>
      <p>図では、電源が ${IND.L * 1e3} mH に、${IND.T / 2} ms で 0 から ${IND.Ip} A まで上がって戻る電流を流します。上がるとき、<i>v</i> = ${IND.L} H × (${IND.Ip} A / ${IND.T / 2} ms) = ${g(M.IND_V)} V。下がるときは −${g(M.IND_V)} V です。</p>
      <ul class="rules">
        <li>電流が一定なら電圧はゼロ：<b>定常の直流では、インダクターは短絡</b>です。</li>
        <li><b>インダクターの電流は瞬間的には変われません</b>。変わると無限大の電圧が必要になるからです。インダクターの回路を急に切ると、どこかで放電が起きるまで電圧が跳ね上がります。車のイグニッションコイルの火花や、リレーのコイルにダイオードがつながれている理由がこれです。</li>
        <li>ためられるエネルギーは ${tex.inline(String.raw`w = \tfrac12 Li^2`)}：${IND.Ip} A で ${g(M.IND_W)} mJ。</li>
      </ul>
      ${rows(['', 'capacitor', 'inductor'], [['law', "<i>i</i> = <i>C</i> d<i>v</i>/d<i>t</i>", "<i>v</i> = <i>L</i> d<i>i</i>/d<i>t</i>"], ['energy', "½<i>Cv</i>²", "½<i>Li</i>²"], ["定常の直流では", "開放回路", "短絡"], ["跳べない", 'voltage', 'current']])}`,
    cam: cam('inductor', 25, { az: -6, dx: -0.2 }), lit: 'inWaves', look: {}, scene: 'inductor',
    fig: "ランプ波で駆動されるインダクター",
  },
  {
    kicker: '6.3', title: "直列と並列", sub: "コンデンサーでは規則が逆になる",
    body: `
      <p class="lede"><b>並列</b>のコンデンサーは電圧が共通なので、電荷が足し合わされます：<i>q</i> = (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub>)<i>v</i>。並列の静電容量は、直列の抵抗のように足し算になります。</p>
      <div class="eq">${tex(String.raw`C_{eq} = C_1 + C_2 = ${PA} + ${PB} = ${M.SUMP}\ \mu\text{F}`)}</div>
      <p><b>直列</b>のコンデンサーは同じ電流が流れるので同じ電荷をもち、電圧が足し合わされます：<i>v</i> = <i>q</i>/<i>C</i><sub>1</sub> + <i>q</i>/<i>C</i><sub>2</sub>。並列の抵抗のように、逆数の和になります。</p>
      <div class="eq">${tex(String.raw`\frac{1}{C_{eq}} = \frac{1}{C_1} + \frac{1}{C_2}, \qquad C_{eq} = \frac{${PA}\times${PB}}{${PA}+${PB}} = ${g(M.RECIP)}\ \mu\text{F}`)}</div>
      <p>直列の二つのコンデンサーの合成は、いつも小さいほうより小さくなります。インダクターは抵抗と同じように合成できます。<i>v</i> = <i>Ri</i> が <i>R</i> に比例するのと同じく、<i>v</i> = <i>L</i> d<i>i</i>/d<i>t</i> が <i>L</i> に比例するからです。</p>
      ${rows(['', 'series', 'parallel'], [["抵抗、インダクター", 'add', "逆数の和"], ['capacitors', "逆数の和", 'add'], [`${PA} と ${PB} µF`, `${g(M.RECIP)} µF`, `${M.SUMP} µF`], [`${PA} と ${PB} mH`, `${M.SUMP} mH`, `${g(M.RECIP)} mH`]])}
      <p>コンデンサー（またはインダクター）をすべて一つにまとめれば、抵抗と電源とその一つの素子からなる回路は一次になります。</p>`,
    cam: cam('combine', 21, { az: 4 }), lit: 'coSeries', look: {}, scene: 'combine',
    fig: "並列と直列のコンデンサー",
  },
  {
    kicker: '6.4', title: "RC の自然応答", sub: "v = V₀e^(−t/τ)",
    body: `
      <p class="lede">${RC.V0} V に充電されたコンデンサーを、<i>t</i> = 0 で抵抗につなぎます。電源がないので、回路はためたエネルギーで動きます。そのときの振る舞いが<b>自然応答</b>です。</p>
      <p>上側の節点で KCL：コンデンサーの電流と抵抗の電流の和はゼロです。</p>
      <div class="eq">${tex(String.raw`C\frac{dv}{dt} + \frac{v}{R} = 0 \quad\Rightarrow\quad v(t) = V_0\,e^{-t/\tau}, \qquad \tau = RC`)}</div>
      <p>ここでの<b>時定数</b>は τ = ${RC.R / 1e3} kΩ × ${RC.C * 1e6} µF = ${g(M.TAU_RC)} ms です。意味ははっきりしています。τ たつごとに電圧は 1/<i>e</i> ≈ 0.368 倍になります。最初の傾きがそのまま続いたとすると、ちょうど τ 後にゼロに達します（青）。</p>
      ${rows(["<i>t</i>", 'τ', '2τ', '3τ', '4τ', '5τ'], [["<i>v</i>/<i>V</i><sub>0</sub>", ...M.FRACS.map(x => g(x, 4))], ["<i>v</i> (V)", ...M.FRACS.map(x => g(RC.V0 * x, 2))]])}
      <p>指数関数は決してゼロに達しませんが、5τ（${g(M.T4)} ms）後には最初の 1% 未満になり、技術者は過渡現象が終わったとみなします。</p>
      <p>電流は <i>v</i>/<i>R</i> で、最初は ${g(M.iRC(0))} mA、同じ τ で減衰します。コンデンサーがためていた ${g(M.W_RC)} mJ（½<i>CV</i><sub>0</sub>²）はすべて、抵抗で熱になります。<i>R</i> や <i>C</i> が大きいほど、減衰はゆっくりです。</p>`,
    cam: cam('rcnat', 25, { az: 6, dx: -0.2 }), lit: 'rnTau', look: {}, scene: 'rcnat',
    fig: "抵抗を通して放電されるコンデンサー",
  },
  {
    kicker: '6.5', title: "RL の自然応答", sub: "i = I₀e^(−t/τ), τ = L/R",
    body: `
      <p class="lede">${RL.I0} A が流れるインダクターを、<i>t</i> = 0 で ${RL.R} Ω の抵抗に電流を流すままにします。電流は跳べないので、${RL.I0} A から始まって減衰していきます。</p>
      <p>閉路で KVL：インダクターの電圧と抵抗の電圧の和はゼロです。</p>
      <div class="eq">${tex(String.raw`L\frac{di}{dt} + Ri = 0 \quad\Rightarrow\quad i(t) = I_0\,e^{-t/\tau}, \qquad \tau = \frac{L}{R}`)}</div>
      <p>ここでは τ = ${RL.L * 1e3} mH / ${RL.R} Ω = ${g(M.TAU_RL)} ms です。RC との違いに注意しましょう。抵抗が<b>大きい</b>ほど RL の減衰は<b>速く</b>なります。同じ電流でも、インダクターのエネルギーがより速く消費されるからです。</p>
      <p>抵抗の電圧 <i>Ri</i> は ${g(RL.R * RL.I0)} V から始まります。インダクターの電圧はその符号を反転したものです。インダクターは電源として働き、磁場が消えていくあいだ電流を押し出し続けます。ためられた ${g(M.W_RL)} mJ（½<i>LI</i><sub>0</sub>²）は、すべて抵抗で消費されます。</p>
      <p>一次回路の自然応答はどれも同じ形 ${tex.inline(String.raw`x(t) = x(0)\,e^{-t/\tau}`)} で、τ = <i>RC</i> または <i>L</i>/<i>R</i> です。ここで <i>R</i> は、コンデンサーまたはインダクターから見たテブナン抵抗です。</p>`,
    cam: cam('rlnat', 25, { az: -6, dx: -0.2 }), lit: 'lnCurve', look: {}, scene: 'rlnat',
    fig: "抵抗を通して減衰するインダクターの電流",
  },
  {
    kicker: '6.6', title: "ステップ応答", sub: "始まり、終わり、そして τ",
    body: `
      <p class="lede"><i>t</i> = 0 でスイッチが、${ST.Vs} V の電源を ${ST.R / 1e3} kΩ を通して、すでに ${ST.V0} V にチャージされた ${ST.C * 1e6} µF のコンデンサーにつなぎます。直流電源を急につなぐことを<b>ステップ</b>といい、その結果が<b>ステップ応答</b>です。</p>
      <p>直流電源をもつ一次回路は、どれも同じ形の解になります。三つの数を求めましょう。</p>
      <ol class="rules">
        <li><b>始まり</b> <i>v</i>(0)。コンデンサーの電圧は跳べないので <i>v</i>(0) = ${ST.V0} V。</li>
        <li><b>終わり</b> <i>v</i>(∞)。十分に時間がたつと、コンデンサーは開放回路になり、電流は流れず、<i>v</i>(∞) = ${ST.Vs} V。</li>
        <li><b>時定数</b>。電源を切ったときの τ = <i>RC</i> = ${g(M.TAU_ST)} ms。</li>
      </ol>
      <div class="eq">${tex(String.raw`v(t) = v(\infty) + \big[v(0) - v(\infty)\big]\,e^{-t/\tau} = ${ST.Vs} - ${ST.Vs - ST.V0}\,e^{-t/${g(M.TAU_ST)}\,\text{ms}}\ \text{V}`)}</div>
      <p>応答は始まりから終わりへ向かい、τ ごとにその差の 63.2% を進みます。電流は (${ST.Vs} − <i>v</i>)/<i>R</i> で、最初は ${g(M.iST(0))} mA、そこからゼロへ減衰します。</p>
      <p><i>v</i> が 6 V になるのはいつでしょう。${ST.Vs} − ${ST.Vs - ST.V0}e<sup>−<i>t</i>/τ</sup> = 6 を解くと、e<sup>−<i>t</i>/τ</sup> = ½ なので、<i>t</i> = τ ln 2 = ${g(M.T_HALF, 1)} ms です。</p>
      <p>同じ手順は、インダクターの電流（始まりは跳べず、終わりでは短絡）にも、回路内のどの電圧や電流にも使えます。すべて同じ τ を共有しているからです。</p>`,
    cam: cam('step', 25, { az: 6, dx: -0.2 }), lit: 'stCurve', look: {}, scene: 'step',
    fig: "RC 回路のステップ応答",
  },
  {
    kicker: '6.7', title: "RC に方形波を入力する", sub: "ステップの連続",
    body: `
      <p class="lede">方形波はステップの連なりです。${SQ.V} V がしばらく続き、次に 0 V、そしてまた ${SQ.V} V。これを RC 回路に入力すると、各半周期が、直前の終わりから始まるステップ応答になります。</p>
      <p>ここでは各半周期が ${SQ.half}τ です。これは終わりまで届くには短く（2τ ではその差の ${g((1 - Math.exp(-2)) * 100, 1)}% しか進みません）、コンデンサーは 0 V にも ${SQ.V} V にも届きません。最初の数周期のあと、低い <i>V<sub>L</sub></i> と高い <i>V<sub>H</sub></i> の間で安定して振れるようになります。各半周期が一方を他方へ運ぶ必要があります。</p>
      <div class="eq">${tex(String.raw`V_H = ${SQ.V} + (V_L - ${SQ.V})\,e^{-2}, \qquad V_L = V_H\,e^{-2}`)}</div>
      <div class="eq">${tex(String.raw`V_H = \frac{${SQ.V}}{1 + e^{-2}} = ${f(M.SQ_HI)}\ \text{V}, \qquad V_L = ${f(M.SQ_LO)}\ \text{V}`)}</div>
      <p>半周期を τ と比べると、形がわかります。</p>
      <ul class="rules">
        <li><b>半周期が τ よりずっと長いとき：</b>コンデンサーは各レベルに届き、出力は角が丸い方形波になります。</li>
        <li><b>半周期が τ よりずっと短いとき：</b>入力が反転するまでにコンデンサーはほとんど動かず、出力は入力の平均 ${SQ.V / 2} V のまわりの小さな三角波になります。回路は入力をなめらかにしました。これが<b>ローパスフィルター</b>で、第9章の主題です。</li>
      </ul>
      <p>時定数と入力のタイミングを比べるという同じ考え方は、スイッチのチャタリング防止、カメラのフラッシュの充電、基板上のすべてのデジタル信号の立ち上がり・立ち下がりにもあてはまります。</p>`,
    cam: cam('square', 25, { az: -6, dx: -0.2 }), lit: 'sqOut', look: {}, scene: 'square',
    fig: "方形波を入力した RC 回路",
  },
];

const r = (x, n = 2) => f(x, n);
const tRC = c => M.cursor(c, 50), tRL = c => M.cursor(c, 25), tST = c => M.cursor(c, 500);
export const PLATES = {
  opCircuit: { text: "電源、スイッチ、抵抗、コンデンサーが一つの閉路に。", facts: () => [['τ', `${g(M.TAU_ST)} ms`]] },
  opCurve: { text: "スイッチを閉じた後のコンデンサーの電圧：電源電圧に向かう指数関数的な上昇。", facts: s => { const t = tST(s.c); return [['t', `${r(t, 0)} ms`], ['v_C', `${r(M.vST(t))} V`]]; } },
  caCircuit: { text: "コンデンサーを駆動する電圧源。赤い点：極板に出入りする電荷の動き。", facts: () => [['C', `${CAP.C * 1e6} µF`]] },
  caWaves: { text: "青：電圧（三角波）。赤：電流（方形波）。i は v の傾きに従う。", facts: s => { const t = M.scroll1(s.c); return [['v', `${r(M.triV(t))} V`], ['i', `${r(M.capI(t))} mA`]]; } },
  inCircuit: { text: "インダクターを駆動する電流源。", facts: () => [['L', `${IND.L * 1e3} mH`]] },
  inWaves: { text: "青：電流（三角波）。赤：電圧（方形波）。v は i の傾きに従う。", facts: s => { const t = M.scroll2(s.c); return [['i', `${r(M.triI(t))} A`], ['v', `${r(M.indV(t))} V`]]; } },
  coParallel: { text: "並列のコンデンサー：静電容量は足し算。", facts: () => [['C_eq', `${M.SUMP} µF`]] },
  coSeries: { text: "直列のコンデンサー：逆数の和。", facts: () => [['C_eq', `${g(M.RECIP)} µF`]] },
  rnCircuit: { text: "充電されたコンデンサーを抵抗につなぐ。電流が減ると点も遅くなる。", facts: () => [['V₀', `${RC.V0} V`], ["τ = RC", `${g(M.TAU_RC)} ms`]] },
  rnCurve: { text: "減衰するコンデンサーの電圧。", facts: s => { const t = tRC(s.c); return [['t', `${r(t, 1)} ms`], ['v', `${r(M.vRC(t))} V`], ['i', `${r(M.iRC(t))} mA`]]; } },
  rnTau: { text: "時定数一つ分：電圧は最初の 1/e に下がる。最初の傾きなら、ここでゼロに届いていた。", facts: () => [['τ', `${g(M.TAU_RC)} ms`], ['v(τ)', `${r(M.vRC(M.TAU_RC))} V`]] },
  lnCircuit: { text: "抵抗に流し込まれるインダクターの電流。", facts: () => [['I₀', `${RL.I0} A`], ["τ = L/R", `${g(M.TAU_RL)} ms`]] },
  lnCurve: { text: "減衰するインダクターの電流。", facts: s => { const t = tRL(s.c); return [['t', `${r(t, 1)} ms`], ['i', `${r(M.iRL(t))} A`], ['v_L', `${r(M.vRL(t), 1)} V`]]; } },
  stCircuit: { text: "RC 回路につながれた直流電源。", facts: () => [['τ', `${g(M.TAU_ST)} ms`]] },
  stEnds: { text: "始まり（直前のコンデンサーの電圧）と終わり（コンデンサーが開放回路）。", facts: () => [['v(0)', `${ST.V0} V`], ['v(∞)', `${ST.Vs} V`]] },
  stCurve: { text: "ステップ応答：始まりから終わりへ、τ ごとに残りの差の 63% ずつ進む。", facts: s => { const t = tST(s.c); return [['t', `${r(t, 0)} ms`], ['v', `${r(M.vST(t))} V`], ['i', `${r(M.iST(t))} mA`]]; } },
  sqCircuit: { text: "方形波で駆動される RC 回路。", facts: () => [["半周期", `${SQ.half}τ`]] },
  sqIn: { text: "入力：10 V と 0 V が交互に。", facts: s => [['v_in', `${M.sqIn(M.scroll7(s.c) + 1e-9)} V`]] },
  sqOut: { text: "コンデンサーの電圧：落ち着いた二つのレベルの間を結ぶ指数関数の弧。", facts: () => [['V_H', `${r(M.SQ_HI)} V`], ['V_L', `${r(M.SQ_LO)} V`]] },
};
