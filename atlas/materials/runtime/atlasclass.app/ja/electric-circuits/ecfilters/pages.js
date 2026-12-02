// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { RC, RLC } = M;
const [W1, W2] = M.w12(RLC.R), [V1, V2] = M.w12(RLC.R2);

export const PAGES = [
  {
    kicker: "第9章", title: "周波数応答", sub: "フィルター、ボード線図、共振",
    body: `
      <p class="lede">インダクターのインピーダンスは周波数とともに大きくなり、コンデンサーのインピーダンスは小さくなります。そのため、これらを含む回路は周波数によって異なる反応をします。これが<b>フィルター</b>で、ある周波数は通し、ほかは遮ります。</p>
      <p>図では、振幅が 1 V の正弦波を抵抗とコンデンサーに入力し、周波数を ω<sub><i>c</i></sub> = ${g(M.WC / 1000)} krad/s の十分の一から十倍まで、二桁にわたって掃引します。低い周波数では出力（赤）は入力と一致し、高い周波数では小さくなって遅れていきます。右のグラフは、各周波数でのゲインという、フィルターのすべてを表しています。</p>
      <p>フィルターはあらゆる所にあります。スピーカーの音質調整、低音をウーファーに送るクロスオーバー、一つの放送局を選ぶチューナー、すべての A/D 変換器の前にあるアンチエイリアシングフィルター。この章では次を学びます。</p>
      <ul class="rules">
        <li><b>伝達関数</b>と<b>遮断周波数</b></li>
        <li><b>デシベル</b>と<b>ボード線図</b></li>
        <li>RC の<b>ローパス</b>フィルターと<b>ハイパス</b>フィルター</li>
        <li>直列<b>共振</b>、<b>帯域幅</b>、<b>Q 値（品質係数）</b>、そして<b>バンドパス</b>フィルターと<b>バンドストップ</b>フィルター</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: 0.1 }), lit: 'opBode', look: {}, scene: 'open',
    fig: "周波数を掃引するローパスフィルター",
  },
  {
    kicker: '9.1', title: "伝達関数", sub: "H(jω) = V_out/V_in",
    body: `
      <p class="lede">フィルターの<b>伝達関数</b>とは、出力フェーザと入力フェーザの比を周波数の関数として表したものです。その大きさがゲイン、その角度が位相のずれです。</p>
      <p>コンデンサーの両端を出力とする RC 回路では、インピーダンスを使った分圧の式から次のようになります。</p>
      <div class="eq">${tex(String.raw`H(j\omega) = \frac{1/j\omega C}{R + 1/j\omega C} = \frac{1}{1 + j\omega RC} = \frac{1}{1 + j\omega/\omega_c}`)}</div>
      <p>ここで<b>遮断周波数</b>は</p>
      <div class="eq">${tex(String.raw`\omega_c = \frac{1}{RC} = \frac{1}{${RC.R}\times${RC.C * 1e9}\times10^{-9}} = ${g(M.WC)}\ \text{rad/s} \quad (f_c = ${g(M.FC, 1)}\ \text{Hz})`)}</div>
      <p>大きさ |<i>H</i>| = 1/√(1 + (ω/ω<sub><i>c</i></sub>)²) は、コンデンサーが開放になる直流では 1 で、コンデンサーが出力を短絡するにつれて 0 に近づきます。低い周波数が通過するので、<b>ローパスフィルター</b>です。</p>
      <p>ω = ω<sub><i>c</i></sub> では |<i>H</i>| = 1/√2 = ${g(M.lpMag(1), 3)} です。電力は電圧の二乗に比例するので、電力の半分が通過します。そのため ω<sub><i>c</i></sub> は<b>半電力周波数</b>とも呼ばれ、通過帯域の端とするのが慣例です。</p>
      ${rows(["ω/ω<sub><i>c</i></sub>", '0.1', '0.5', '1', '2', '10'], [["|<i>H</i>|", ...[0.1, 0.5, 1, 2, 10].map(u => g(M.lpMag(u), 3))], ['phase', ...[0.1, 0.5, 1, 2, 10].map(u => `${g(M.lpPh(u), 1)}°`)]])}`,
    cam: cam('transfer', 25, { az: 6, dx: -0.2 }), lit: 'tfHalf', look: {}, scene: 'transfer',
    fig: "RC ローパスフィルターとそのゲイン",
  },
  {
    kicker: '9.2', title: "デシベルとボード線図", sub: "一 decade あたり −20 dB",
    body: `
      <p class="lede">ゲインは何桁にもわたって変わるので、技術者は対数目盛でグラフにします。<b>デシベル</b>で表したゲインは</p>
      <div class="eq">${tex(String.raw`|H|_{\text{dB}} = 20\log_{10}|H|`)}</div>
      ${rows(["|<i>H</i>|", '10', '2', '1', '1/√2', '1/2', '1/10', '1/100'], [['dB', ...[10, 2, 1, Math.SQRT1_2, 0.5, 0.1, 0.01].map(m => g(M.dB(m), 1))]])}
      <p><b>ボード線図</b>は、ゲイン（dB）と位相を、対数目盛の周波数に対して描いたものです。軸の一目盛りが <b>decade</b>（10倍）にあたります。何段もつないだとき、かけ算になるゲインは dB ではただの足し算になります。</p>
      <p>ボード線図では、ローパスフィルターはほぼ二本の直線（青）になります。ω<sub><i>c</i></sub> よりずっと低いところでは |<i>H</i>| ≈ 1、つまり 0 dB。ずっと高いところでは |<i>H</i>| ≈ ω<sub><i>c</i></sub>/ω で、周波数が 一 decade 上がるごとにゲインが 10 で割られ、<b>一 decade あたり 20 dB</b> 下がります。二本の直線は ω<sub><i>c</i></sub> で交わり、そこでは実際の曲線がそれらより ${g(-M.dB(M.lpMag(1)), 2)} dB 低くなります。これが <b>−3 dB 点</b>です。</p>
      <p>位相は 0° から −90° へ下がり、ω<sub><i>c</i></sub> で −45° を通ります。漸近線からスケッチするのは、技術者が回路の応答をひと目で読み取る方法です。<i>n</i> 個のコンデンサーとインダクターをもつフィルターは、一 decade あたり 20<i>n</i> dB の速さで下がることができます。</p>`,
    cam: cam('bode', 25, { az: -6, dx: 0.1 }), lit: 'bdMag', look: {}, scene: 'bode',
    fig: "ローパスフィルターのボード線図",
  },
  {
    kicker: '9.3', title: "ハイパスフィルター", sub: "R と C を入れ替える",
    body: `
      <p class="lede">抵抗とコンデンサーを入れ替えて、抵抗の両端を出力にします。すると今度は、コンデンサーが低い周波数を遮り、高い周波数を通します。</p>
      <div class="eq">${tex(String.raw`H(j\omega) = \frac{R}{R + 1/j\omega C} = \frac{j\omega/\omega_c}{1 + j\omega/\omega_c}`)}</div>
      <p>遮断周波数は同じで、ω<sub><i>c</i></sub> = 1/<i>RC</i> = ${g(M.WC)} rad/s です。それより下ではゲインが <b>一 decade あたり +20 dB</b> で上がり、それより上ではゲインは 0 dB です。ボード線図は、ω<sub><i>c</i></sub> を軸にしたローパスの鏡像になり、位相は +90° から 0° へ下がって、ω<sub><i>c</i></sub> で +45° を通ります。</p>
      <p>どの周波数でも、二つの出力は一つの分圧回路の二つの部分なので、フェーザを足すと入力になります。大きさは単純には足せませんが、電力は足せます。|<i>H</i><sub>LP</sub>|² + |<i>H</i><sub>HP</sub>|² = 1。</p>
      ${rows(["ω/ω<sub><i>c</i></sub>", '0.01', '0.1', '1', '10', '100'], [["ローパス (dB)", ...[0.01, 0.1, 1, 10, 100].map(u => g(M.dB(M.lpMag(u)), 1))], ["ハイパス (dB)", ...[0.01, 0.1, 1, 10, 100].map(u => g(M.dB(M.hpMag(u)), 1))]])}
      <p>数 Hz のハイパスフィルターは、増幅段の間の<b>結合コンデンサー</b>です。信号は通しながら、ある段の直流レベルが次の段を乱すのを防ぎます。</p>`,
    cam: cam('highpass', 25, { az: 6, dx: -0.2 }), lit: 'hpCurve', look: {}, scene: 'highpass',
    fig: "RC ハイパスフィルター",
  },
  {
    kicker: '9.4', title: "直列共振", sub: "ω₀ = 1/√(LC)",
    body: `
      <p class="lede">直列 RLC 回路のインピーダンスは</p>
      <div class="eq">${tex(String.raw`Z = R + j\Big(\omega L - \frac{1}{\omega C}\Big)`)}</div>
      <p>インダクターのリアクタンスは ω とともに大きくなり、コンデンサーのリアクタンスは小さくなります。ある周波数で二つが等しくなって打ち消し合い、<i>Z</i> = <i>R</i> という最小値になります。これが<b>共振</b>です。</p>
      <div class="eq">${tex(String.raw`\omega_0 L = \frac{1}{\omega_0 C} \quad\Rightarrow\quad \omega_0 = \frac{1}{\sqrt{LC}} = \frac{1}{\sqrt{${RLC.L}\times${RLC.C * 1e6}\times10^{-6}}} = ${g(M.W0)}\ \text{rad/s}`)}</div>
      <p>（<i>f</i><sub>0</sub> = ${g(M.F0, 1)} Hz。）同じ ω₀ が第7章の減衰振動の周波数を決めていました。回路は、自然に振動する周波数で最も強く応答します。</p>
      <p>ピーク値 ${RLC.V} V で駆動すると、電流は共振で <i>V</i>/<i>R</i> = ${RLC.V}/${RLC.R} = ${g(M.iPk(RLC.R, 1))} A のピークになり、電源と同位相になります。共振からずれるとリアクタンスが戻り、電流は下がります。0.5ω₀ では ${g(M.iPk(RLC.R, 0.5), 3)} A です。</p>
      <p>共振では、コンデンサーの電圧は <i>I</i>/(ω₀<i>C</i>) = ${g(M.VC_RES)} V（ピーク値）で、電源の ${RLC.V} V の ${g(M.Q)} 倍です。インダクターの電圧は大きさが等しく逆向きなので、閉路の中で打ち消し合います。共振回路は電圧を増幅します。ラジオでは役に立ちますが、電力系統では危険です。</p>`,
    cam: cam('resonance', 25, { az: -6, dx: -0.2 }), lit: 'rsCurve', look: {}, scene: 'resonance',
    fig: "共振でピークになる電流",
  },
  {
    kicker: '9.5', title: "帯域幅と Q", sub: "B = R/L, Q = ω₀/B",
    body: `
      <p class="lede">抵抗の両端を出力にします。<i>H</i> = <i>R</i>/<i>Z</i> は ω₀ で 1 になり、その両側で下がります。これが<b>バンドパスフィルター</b>です。帯域がどれだけ狭いかは <i>R</i> で決まります。</p>
      <p>|<i>H</i>| = 1/√2 となる<b>半電力周波数</b> ω<sub>1</sub> と ω<sub>2</sub> が帯域の端です。その差が<b>帯域幅</b>で、ω₀ をそれで割った比が <b>Q 値（品質係数）</b>です。</p>
      <div class="eq">${tex(String.raw`B = \omega_2 - \omega_1 = \frac{R}{L}, \qquad Q = \frac{\omega_0}{B} = \frac{\omega_0 L}{R}`)}</div>
      ${rows(["<i>R</i>", "<i>B</i> (rad/s)", "<i>Q</i>", "ω<sub>1</sub> (rad/s)", "ω<sub>2</sub> (rad/s)"], [[`${RLC.R} Ω`, g(M.bw(RLC.R)), g(M.Q), g(W1, 0), g(W2, 0)], [`${RLC.R2} Ω`, g(M.bw(RLC.R2)), g(M.Q2), g(V1, 0), g(V2, 0)]])}
      <p>抵抗が小さいほど <i>Q</i> は高く、ピークは鋭くなります。<i>Q</i> が高いと、帯域はほぼ ω₀ を中心にします：ω<sub>1,2</sub> ≈ ω₀ ∓ <i>B</i>/2。正確には ω₀ = √(ω<sub>1</sub>ω<sub>2</sub>)、つまり相乗平均です。</p>
      <p><i>Q</i> は同じ一つの数を三通りに見たものです。ピークの鋭さ、共振での電圧の増幅（コンデンサーの ${g(M.VC_RES)} V は電源の <i>Q</i> = ${g(M.Q)} 倍）、そして第7章で見た、自由振動がどれだけゆっくり減衰するか。AM ラジオには、一つの放送局の 10 kHz のチャンネルを通し、隣の局を除けるだけの高さの <i>Q</i> が必要です。水晶振動子の <i>Q</i> は数万に達します。</p>`,
    cam: cam('quality', 16, { az: 5 }), lit: 'qHigh', look: {}, scene: 'quality',
    fig: "二つのバンドパス応答：Q = 5 と Q = 1",
  },
  {
    kicker: '9.6', title: "バンドストップフィルター", sub: "ω₀ のノッチ",
    body: `
      <p class="lede">今度は、インダクターとコンデンサーをまとめた両端を出力にします。共振では二つのインピーダンスが打ち消し合って短絡のように働き、出力はゼロになります。ω₀ から離れるとその合成リアクタンスは大きく、入力のほとんどがそこにかかります。これが<b>バンドストップ</b>フィルター、または<b>ノッチフィルター</b>です。</p>
      <div class="eq">${tex(String.raw`H(j\omega) = \frac{j(\omega L - 1/\omega C)}{R + j(\omega L - 1/\omega C)}`)}</div>
      <p>バンドパスとバンドストップの出力は一つの分圧回路の二つの部分なので、フェーザを足すと入力になります。<i>H</i><sub>BP</sub> + <i>H</i><sub>BS</sub> = 1。ノッチはバンドパスと同じ ω₀、帯域幅、<i>Q</i> をもちます。ここでは ω₀ = ${g(M.W0)} rad/s、<i>B</i> = ${g(M.bw(RLC.R))} rad/s、<i>Q</i> = ${g(M.Q)} です。</p>
      <p>ノッチフィルターは、不要な一つの周波数だけを取り除き、残りはそのまま通します。たとえば、送電線が心電図や音響機器に誘導する 60 Hz のハム雑音や、強い混信源の一局です。</p>
      ${rows(['filter', 'passes', "出力をとる素子", "ω₀ で"], [["ローパス (RC)", "ω<sub><i>c</i></sub> より下", "<i>C</i>", '—'], ["ハイパス (RC)", "ω<sub><i>c</i></sub> より上", "<i>R</i>", '—'], ["バンドパス (RLC)", "ω₀ の近く", "<i>R</i>", "|<i>H</i>| = 1"], ["バンドストップ (RLC)", "ω₀ から離れたところ", "<i>L</i> と <i>C</i>", "|<i>H</i>| = 0"]])}
      <p>これらの受動フィルターは信号を減らすことしかできません。オペアンプ（第5章）を加えると、同じ考え方でゲインがあり、傾きが急な<b>アクティブフィルター</b>ができます。これは電子回路や信号とシステムの授業の内容です。</p>`,
    cam: cam('bandstop', 25, { az: 6, dx: -0.2 }), lit: 'bsCurve', look: {}, scene: 'bandstop',
    fig: "ノッチフィルター",
  },
];

const r = (x, n = 2) => f(x, n);
const lpFacts = s => { const u = M.ux(s.c); return [['ω/ω_c', r(u)], ['|H|', r(M.lpMag(u), 3)], ['dB', r(M.dB(M.lpMag(u)), 1)], ['phase', `${r(M.lpPh(u), 1)}°`]]; };
const rsFacts = (fn, R = RLC.R) => s => { const u = M.ur(s.c); return [['ω/ω₀', r(u)], ['|H|', r(fn(R, u), 3)]]; };
export const PLATES = {
  opScope: { text: "現在の周波数でのローパスフィルターの入力（青）と出力（赤）。", facts: lpFacts },
  opBode: { text: "各周波数でのフィルターのゲイン（デシベル）。", facts: lpFacts },
  tfCircuit: { text: "RC ローパスフィルター：R を直列に、C を出力に並列に接続。", facts: () => [['ω_c', `${r(M.WC, 0)} rad/s`], ['f_c', `${r(M.FC, 1)} Hz`]] },
  tfHalf: { text: "遮断周波数：ゲインは 1/√2、電力は半分。", facts: () => [['|H(ω_c)|', r(M.lpMag(1), 3)]] },
  tfCurve: { text: "通常の軸で見た、周波数に対するゲイン。", facts: lpFacts },
  bdAsymptotes: { text: "直線近似：平らで、その後は 一 decade あたり −20 dB。", facts: () => [['slope', "−20 dB/decade"]] },
  bdMag: { text: "周波数軸を対数にとった、デシベルでの大きさ。", facts: lpFacts },
  bdPhase: { text: "位相：0° から −90°。", facts: lpFacts },
  hpCircuit: { text: "RC ハイパスフィルター：C を直列に、R を出力に並列に接続。", facts: () => [['ω_c', `${r(M.WC, 0)} rad/s`]] },
  hpLow: { text: "同じ部品でのローパス応答。", facts: () => [] },
  hpCurve: { text: "ハイパス応答。", facts: s => { const u = M.ux(s.c); return [['ω/ω_c', r(u)], ['dB', r(M.dB(M.hpMag(u)), 1)], ['phase', `${r(M.hpPh(u), 1)}°`]]; } },
  rsCircuit: { text: "直列 RLC 回路。出力は R の両端。", facts: () => [['ω₀', `${r(M.W0, 0)} rad/s`], ['f₀', `${r(M.F0, 1)} Hz`]] },
  rsCurve: { text: "周波数に対する電流：共振でピークになる。", facts: s => { const u = M.ur(s.c); return [['ω/ω₀', r(u)], ['I', `${r(M.iPk(RLC.R, u), 3)} A`], ['|Z|', `${r(M.zMag(RLC.R, u), 1)} Ω`]]; } },
  qLow: { text: "R = 100 Ω：Q = 1、広がった応答。", facts: rsFacts(M.bpMag, RLC.R2) },
  qHalf: { text: "半電力レベル、1/√2。", facts: () => [['|H|', r(Math.SQRT1_2, 3)]] },
  qHigh: { text: "R = 20 Ω：Q = 5、鋭い応答。遮断周波数を示してある。", facts: () => [['B', `${r(M.bw(RLC.R), 0)} rad/s`], ['Q', r(M.Q, 0)], ["ω₁, ω₂", `${r(W1, 0)}, ${r(W2, 0)} rad/s`]] },
  bsCircuit: { text: "ノッチフィルター：L と C の両端が出力。", facts: () => [['ω₀', `${r(M.W0, 0)} rad/s`]] },
  bsPass: { text: "同じ回路のバンドパス応答。", facts: () => [] },
  bsCurve: { text: "ノッチ：ω₀ で出力が消える。", facts: rsFacts(M.bsMag) },
};
