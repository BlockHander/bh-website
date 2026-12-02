// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { INV, SUM, NON, DIF } = M;
const bits = n => M.bitsOf(n).slice().reverse().join('');

export const PAGES = [
  {
    kicker: "第5章", title: "演算増幅器", sub: "理想オペアンプと、それを使った回路",
    body: `
      <p class="lede">演算増幅器（オペアンプ）は、入力が二つ、出力が一つのチップで、二つの入力の<i>差</i>を非常に大きな倍率で増幅します。それだけではほとんど役に立ちません。出力の一部を入力に戻す数個の抵抗で包むと、ゲインが抵抗だけで決まる増幅器になります。</p>
      <p>図は最もよくある例、<b>反転増幅器</b>です。${INV.Rs} kΩ と ${INV.Rf} kΩ の抵抗を使うと、チップ自体のゲインによらず、出力は入力のちょうど ${g(M.G_INV)} 倍になります。</p>
      <p>名前は1940年代のアナログ計算機に由来します。そこではこの増幅器が、足し算、引き算、定数倍、積分といった数学的な<i>演算</i>を行いました。この章では次を学びます。</p>
      <ul class="rules">
        <li>オペアンプそのものと、その伝達曲線</li>
        <li><b>理想オペアンプ</b>と、解析を簡単にする二つの規則</li>
        <li><b>反転</b>、<b>加算</b>、<b>非反転</b>、<b>差動</b>の各増幅器</li>
        <li>理想モデルが成り立たなくなるところ：<b>飽和</b>と有限のゲイン</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: -0.2 }), lit: 'opWaves', look: {}, scene: 'open',
    fig: "反転増幅器",
  },
  {
    kicker: '5.1', title: "オペアンプ", sub: "二つの電源電圧の間の巨大なゲイン",
    body: `
      <p class="lede">オペアンプには、<b>反転入力</b> (−)、<b>非反転入力</b> (+)、出力と、二つの電源端子（ここでは ±${M.VCC} V）があります。限界の範囲内では、出力は</p>
      <div class="eq">${tex(String.raw`v_o = A\,(v_+ - v_-) = A\,v_d`)}</div>
      <p>ここで <i>A</i> は<b>開ループゲイン</b>で、非常に大きく、汎用のオペアンプでは ${tex.inline(String.raw`2\times10^{5}`)} 前後です。入力抵抗も非常に大きく（メガオームからテラオーム）、出力抵抗は小さい（数十オーム）です。</p>
      <p>出力は電源電圧を超えられません。グラフは <i>v<sub>o</sub></i> を、入力の差 <i>v<sub>d</sub></i> に対して<b>マイクロボルト</b>単位で描いています。オペアンプが線形なのは |<i>v<sub>d</sub></i>| &lt; ${M.VCC}/${tex.inline(String.raw`(2\times10^5)`)} = ${g(M.VD_LIN * 1e6)} µV の間だけです。その範囲の外では、電源電圧のレールで<b>飽和</b>します（実際のオペアンプはレールの少し手前で止まります）。</p>
      <p>六十マイクロボルトは、たいていの回路ではノイズより小さな値です。単独で使う（<b>開ループ</b>）と、オペアンプは一方のレールから他方へ振り切れるだけで、コンパレーターになります。そのため線形のオペアンプ回路はすべて<b>負帰還</b>、つまり出力から − 入力への経路を使い、<i>v<sub>d</sub></i> を自動的にその小さな範囲に保ちます。</p>`,
    cam: cam('opamp', 25, { az: 6, dx: -0.2 }), lit: 'oaCurve', look: {}, scene: 'opamp',
    fig: "記号と伝達曲線",
  },
  {
    kicker: '5.2', title: "理想オペアンプ", sub: "二つの規則",
    body: `
      <p class="lede"><b>理想オペアンプ</b>は極限をとったものです。ゲインは無限大、入力抵抗は無限大、出力抵抗はゼロ。ここから二つの規則が導かれ、これがオペアンプ解析のほぼすべてです。</p>
      <ol class="rules">
        <li><b>どちらの入力にも電流は流れ込まない：</b><i>i</i><sub>+</sub> = <i>i</i><sub>−</sub> = 0。</li>
        <li><b>負帰還があると、二つの入力は同じ電圧になる：</b><i>v</i><sub>+</sub> = <i>v</i><sub>−</sub>。出力は、そうなるように必要なだけ変わります。（ゲインが無限大で出力が有限なら、<i>v<sub>d</sub></i> = 0 が必要です。）これが<b>仮想短絡</b>です。入力は同じ電圧にありながら、その間に電流は流れません。</li>
      </ol>
      <p>図は最も単純な帰還回路、<b>電圧フォロワー</b>です。出力が − 入力に直接つながれているので <i>v</i><sub>−</sub> = <i>v<sub>o</sub></i>、電源は + 入力を駆動するので <i>v</i><sub>+</sub> = <i>v<sub>s</sub></i> です。規則2から <i>v<sub>o</sub></i> = <i>v<sub>s</sub></i>、つまりゲインは 1 です。</p>
      <p>ゲイン 1 は意味がないように聞こえますが、規則1により、フォロワーは電源から<b>電流を引き出さず</b>、出力は負荷が必要とする電流を供給できます。これは<b>バッファー</b>です。電流を供給できない電源（センサーや分圧回路）の電圧を、電流を必要とする負荷へ、電源に負担をかけずにコピーします。</p>
      <p>次のページ以降のすべての回路での方法：規則2で入力電圧を求め、規則1と − 入力での KCL を使い、<i>v<sub>o</sub></i> について解きます。</p>`,
    cam: cam('ideal', 15, { az: -6 }), lit: 'idShort', look: {}, scene: 'ideal',
    fig: "電圧フォロワーと二つの規則",
  },
  {
    kicker: '5.3', title: "反転増幅器", sub: "v_o = −(R_f/R_s)v_s",
    body: `
      <p class="lede">入力は <i>R<sub>s</sub></i> を通って − 入力へ入ります。<i>R<sub>f</sub></i> が出力をそこへ帰還させ、+ 入力は接地されています。</p>
      <p>規則2により <i>v</i><sub>−</sub> = <i>v</i><sub>+</sub> = 0 で、− 入力は<b>仮想接地</b>（赤）です。接地につながっていないのに 0 V になっています。規則1により、<i>R<sub>s</sub></i> を通る電流はすべて <i>R<sub>f</sub></i> を通って続きます。− 入力での KCL：</p>
      <div class="eq">${tex(String.raw`\frac{v_s - 0}{R_s} = \frac{0 - v_o}{R_f} \quad\Rightarrow\quad v_o = -\frac{R_f}{R_s}\,v_s`)}</div>
      <p><i>R<sub>s</sub></i> = ${INV.Rs} kΩ、<i>R<sub>f</sub></i> = ${INV.Rf} kΩ のとき、ゲインは <b>${g(M.G_INV)}</b> です。${M.IN_AMP} V の正弦波を入れると、${g(Math.abs(M.G_INV) * M.IN_AMP)} V の正弦波が反転して出てきます。二つの抵抗を選ぶだけで好きなゲインが得られ、それはオペアンプ自体のゲイン（それが十分大きいかぎり）には依存しません。</p>
      <p><i>R<sub>s</sub></i> の一端が仮想接地にあるので、電源から見た<b>入力抵抗</b>は <i>R<sub>s</sub></i> = ${M.R_IN_INV} kΩ です。これが反転増幅器の弱点で、電源に負担をかけます。ただし出力は、ゲインを変えずに、どんな負荷でも（オペアンプの電流の限界内で）駆動できます。</p>`,
    cam: cam('inverting', 25, { az: 6, dx: -0.2 }), lit: 'ivGround', look: {}, scene: 'inverting',
    fig: "ゲイン −5、二つの抵抗で決まる",
  },
  {
    kicker: '5.4', title: "加算増幅器", sub: "重みをつけて電圧を足す",
    body: `
      <p class="lede">仮想接地に、入力抵抗を複数つなぎます。各入力の電流 <i>v<sub>k</sub></i>/<i>R<sub>k</sub></i> は、独立にその節点へ流れ込み（節点は 0 V に保たれるので、入力どうしは干渉しません）、そのすべてが <i>R<sub>f</sub></i> を通って出ていきます。</p>
      <div class="eq">${tex(String.raw`v_o = -\left(\frac{R_f}{R_1}v_1 + \frac{R_f}{R_2}v_2 + \frac{R_f}{R_3}v_3\right)`)}</div>
      <p>図ではこれを <b>3ビットのデジタル–アナログ変換器</b>として使っています。各入力は 0 V か 1 V のビットで、${SUM.R[0]}、${SUM.R[1]}、${SUM.R[2]} kΩ を通り、<i>R<sub>f</sub></i> = ${SUM.Rf} kΩ なので、重みは ${M.W.map(w => g(w)).join(', ')} です。各ビットは一つ前の二倍を数え、二進数と同じです。</p>
      <p>コード ${bits(M.EX4)} (5) では：</p>
      <div class="eq">${tex(String.raw`v_o = -\left(\tfrac{${SUM.Rf}}{${SUM.R[2]}}(1) + \tfrac{${SUM.Rf}}{${SUM.R[1]}}(0) + \tfrac{${SUM.Rf}}{${SUM.R[0]}}(1)\right) = ${g(M.CODES[M.EX4]).replace('−', '-')}\ \text{V}`)}</div>
      ${rows(['code', ...Array.from({ length: 8 }, (_, n) => bits(n))], [["<i>v<sub>o</sub></i> (V)", ...M.CODES.map(v => g(v))]])}
      <p>八つのコードで、${g(-M.CODES[1])} V ずつ等間隔の八つの出力が得られます。実際の変換器はもっと多くのビット数を使います（たいていは、正確につくりやすい等しい抵抗のはしご形を使います）が、考え方はこれと同じです。すべての重みを等しくすれば、同じ回路は<b>オーディオミキサー</b>になります。</p>`,
    cam: cam('summing', 25, { az: -6, dx: -0.2 }), lit: 'suSteps', look: {}, scene: 'summing',
    fig: "3ビット変換器",
  },
  {
    kicker: '5.5', title: "非反転増幅器", sub: "v_o = (1 + R_f/R_s)v_s",
    body: `
      <p class="lede">役割を入れ替えます。入力は + 端子を直接駆動し、帰還の分圧器 <i>R<sub>f</sub></i>、<i>R<sub>s</sub></i> は出力から接地へつながれ、− 入力はその中点につながります。</p>
      <p>規則2により <i>v</i><sub>−</sub> = <i>v</i><sub>+</sub> = <i>v<sub>s</sub></i>。規則1により、分圧器にはほかの電流が流れないので、<i>v</i><sub>−</sub> は分圧器の出力です。</p>
      <div class="eq">${tex(String.raw`v_s = \frac{R_s}{R_s + R_f}\,v_o \quad\Rightarrow\quad v_o = \left(1 + \frac{R_f}{R_s}\right)v_s`)}</div>
      <p><i>R<sub>s</sub></i> = ${NON.Rs} kΩ、<i>R<sub>f</sub></i> = ${NON.Rf} kΩ のとき、ゲインは <b>${g(M.G_NON)}</b> で、出力は入力と<b>同位相</b>です。ゲインは少なくとも 1 で、<i>R<sub>f</sub></i> = 0（または <i>R<sub>s</sub></i> を取り除く）ならちょうど 1、つまり 5.2 の電圧フォロワーになります。</p>
      <p>反転増幅器に対する大きな利点：電源は電流を引き出さない + 入力にだけつながるので、<b>入力抵抗は無限大</b>（実際には非常に大きい）です。非反転増幅器は、弱い電源に負担をかけずに増幅します。</p>
      ${rows(['', 'inverting', 'non-inverting'], [['gain', "−<i>R<sub>f</sub></i>/<i>R<sub>s</sub></i>", "1 + <i>R<sub>f</sub></i>/<i>R<sub>s</sub></i>"], ['phase', 'inverted', "同位相"], ["入力抵抗", "<i>R<sub>s</sub></i>", '∞']])}`,
    cam: cam('noninv', 25, { az: 6, dx: -0.2 }), lit: 'niWaves', look: {}, scene: 'noninv',
    fig: "ゲイン 4、同位相",
  },
  {
    kicker: '5.6', title: "差動増幅器", sub: "v₂ − v₁ を増幅し、共通のものは無視する",
    body: `
      <p class="lede">釣り合いのとれた分圧器を通して、入力を各端子に一つずつ入れると、オペアンプは両者の差を増幅します。− 側に <i>R</i><sub>1</sub>、その帰還に <i>R</i><sub>2</sub>、+ 側の分圧器に <i>R</i><sub>3</sub>、<i>R</i><sub>4</sub> をとると、重ね合わせの理から</p>
      <div class="eq">${tex(String.raw`v_o = \frac{R_4}{R_3 + R_4}\cdot\frac{R_1 + R_2}{R_1}\,v_2 - \frac{R_2}{R_1}\,v_1 \;\xrightarrow{\;R_2/R_1 = R_4/R_3\;}\; \frac{R_2}{R_1}(v_2 - v_1)`)}</div>
      <p><i>R</i><sub>1</sub> = <i>R</i><sub>3</sub> = ${DIF.R1} kΩ、<i>R</i><sub>2</sub> = <i>R</i><sub>4</sub> = ${DIF.R2} kΩ のとき、ゲインは ${DIF.R2 / DIF.R1} です。入力が ${DIF.v1} V と ${DIF.v2} V なら、${DIF.R2 / DIF.R1}(${DIF.v2} − ${DIF.v1}) = <b>${g(M.DIF_OUT)} V</b> になります。</p>
      <p>入力に共通するもの、つまり<b>同相</b>電圧は除かれます。両方の入力に ${g(5)} V を加えても、出力は ${g(M.DIF_CM)} V です。図では、二つの青い入力が一緒に上下にずれながら、小さな差が振動します。赤い出力は差だけに従います。</p>
      <p>こうして、心電図やひずみゲージのブリッジのように、センサーの小さな信号を、二本の線の両方に入るノイズから取り出します。除去の効果は抵抗比が合っているかどうかに左右されます。集積化された<b>計装アンプ</b>は、釣り合った抵抗と各入力のバッファーをひとまとめにしています。</p>`,
    cam: cam('difference', 25, { az: -6, dx: -0.2 }), lit: 'dfWaves', look: {}, scene: 'difference',
    fig: "差動増幅器",
  },
  {
    kicker: '5.7', title: "飽和と有限のゲイン", sub: "理想モデルが終わるところ",
    body: `
      <p class="lede">理想の規則が成り立つのは、出力がレールの間にあるあいだだけです。ゲイン ${g(M.G_INV)} の増幅器に ±${M.VCC} V より大きな出力を求めても出せず、出力は<b>クリップ</b>して、レールで平らになります。</p>
      <p>クリップは、入力の振幅が ${M.VCC}/${g(Math.abs(M.G_INV))} = <b>${g(M.CLIP_AT)} V</b> に達したときに始まります。図では入力がそれを超えて大きくなり、また戻ります。灰色の曲線がゲインの要求する出力、赤い曲線がオペアンプの実際の出力です。クリップした正弦波は高調波を多く含み、これが過大入力のギターアンプの荒い音です。</p>
      <p>理想モデルは、ゲインが無限大であることも仮定しています。開ループゲイン <i>A</i> が有限だと、− 入力（もはやきっかり 0 V ではない）での KCL から</p>
      <div class="eq">${tex(String.raw`\frac{v_o}{v_s} = \frac{-R_f/R_s}{1 + (1 + R_f/R_s)/A}`)}</div>
      ${rows(["<i>A</i>", ...M.AS7.map(a => a >= 1e4 ? `${a / 1e4 >= 10 ? '2 × 10⁵' : '10⁴'}` : String(a))], [['gain', ...M.AS7.map(a => g(M.gFinite(a), 4))]])}
      <p>典型的な <i>A</i> では、誤差は数万分の一程度で、抵抗の許容差より小さくなります。これが負帰還の取引です。オペアンプの巨大で不正確なゲインを、精密な受動部品で決まる、より小さなゲインと交換するのです。ほかの限界（出力電流、スルーレート、高周波でのゲインの低下）は、電子回路の授業で出てきます。</p>`,
    cam: cam('saturation', 17, { az: 5 }), lit: 'saOut', look: {}, scene: 'saturation',
    fig: "レールでクリップした出力",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opAmp: { text: "抵抗が二つのオペアンプ：R_s は入力から、R_f は出力から − 入力へ戻る。", facts: () => [['gain', `${g(M.G_INV)}`]] },
  opWaves: { text: "青：入力。赤：出力。五倍に大きく、反転している。", facts: () => [['in', `ピーク値 ${M.IN_AMP} V`], ['out', `ピーク値 ${g(Math.abs(M.G_INV) * M.IN_AMP)} V`]] },
  oaSymbol: { text: "オペアンプの記号。電源は図から省かれることが多いが、出力の限界を決めている。", facts: () => [['rails', `±${M.VCC} V`], ['A', '2 × 10⁵']] },
  oaCurve: { text: "v_d に対する v_o。マイクロボルトの範囲だけ線形で、その外ではレールで平ら。", facts: s => { const v = M.vd1(s.c); return [['v_d', `${r(v * 1e6, 1)} µV`], ['v_o', `${r(M.vOut(v))} V`]]; } },
  idFollower: { text: "出力が − 入力に戻されている：負帰還、ゲイン 1。", facts: () => [['v_o', 'v_s']] },
  idCurrent: { text: "規則1：入力は電流を引き出さない。", facts: () => [['i₊', '0'], ['i₋', '0']] },
  idShort: { text: "規則2：負帰還があると、二つの入力は同じ電圧になる。", facts: () => [["v₊ − v₋", '0']] },
  ivCircuit: { text: "反転増幅器。", facts: () => [['R_s', `${INV.Rs} kΩ`], ['R_f', `${INV.Rf} kΩ`], ['gain', `${g(M.G_INV)}`]] },
  ivGround: { text: "− 入力：接地につながっていないが、帰還によって 0 V に保たれる。", facts: () => [['v₋', "0 V"], ["入力抵抗", `${M.R_IN_INV} kΩ`]] },
  ivWaves: { text: "時間に対する入力と出力。", facts: s => { const t = s.c; return [['v_s', `${r(M.vsT(t))} V`], ['v_o', `${r(M.G_INV * M.vsT(t))} V`]]; } },
  suCircuit: { text: "重みをつけた三つの入力が、一つの仮想接地へ。", facts: () => [['weights', M.W.map(w => g(w)).join(', ')]] },
  suBits: { text: "000 から 111 まで数えるビット。塗りつぶした点は 1 V。", facts: s => [['code', bits(M.code(s.c))]] },
  suSteps: { text: "各コードの出力：等しい段差。", facts: s => { const n = M.code(s.c); return [['code', bits(n)], ['v_o', `${g(M.CODES[n])} V`]]; } },
  niCircuit: { text: "非反転増幅器。", facts: () => [['R_s', `${NON.Rs} kΩ`], ['R_f', `${NON.Rf} kΩ`], ['gain', `${g(M.G_NON)}`]] },
  niWaves: { text: "同位相で、四倍に大きい。", facts: s => { const v = M.NON_IN * M.vsT(s.c); return [['v_s', `${r(v)} V`], ['v_o', `${r(M.G_NON * v)} V`]]; } },
  dfCircuit: { text: "比が揃った差動増幅器。", facts: () => [['gain', `${DIF.R2 / DIF.R1}`], ["同相の出力", `${g(M.DIF_CM)} V`]] },
  dfWaves: { text: "一緒にずれていく二つの入力（青）と、その差だけに従う出力（赤）。", facts: s => { const d = M.dd6(s.c); return [["v₂ − v₁", `${r(d, 3)} V`], ['v_o', `${r(DIF.R2 / DIF.R1 * d)} V`]]; } },
  saRails: { text: "出力は電源電圧を超えられない。", facts: () => [['rails', `±${M.VCC} V`]] },
  saIdeal: { text: "ゲイン × 入力：理想モデルの予測。", facts: s => [["入力ピーク", `${r(M.amp7(s.c))} V`], ["要求される値", `${r(Math.abs(M.G_INV) * M.amp7(s.c))} V`]] },
  saOut: { text: "実際の出力：入力が 2.4 V を超えるとクリップする。", facts: s => { const a = M.amp7(s.c); return [["入力ピーク", `${r(a)} V`], ['clipping', a > M.CLIP_AT ? 'yes' : 'no']]; } },
};
