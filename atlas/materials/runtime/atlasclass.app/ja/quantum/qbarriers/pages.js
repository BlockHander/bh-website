// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const BAR_CAM = { target: [ST.barrier, -0.6, 0], az: 0, el: 4, dist: 28 };

export const PAGES = [
  {
    kicker: "第4章", title: "散乱とトンネル効果", sub: "自由な波束、階段型ポテンシャル、障壁",
    body: `
      <p class="lede">高すぎる丘に向かってボールを転がすと、毎回転がって戻ってきます。高すぎるエネルギー障壁に向けて電子を送り出すと、ときには反対側で見つかります。何かが押し上げたわけではありません。その波が壁で止まらなかったのです。</p>
      <p>図はその波を示しています。左から来て、大部分は反射し、障壁の内側では指数関数的に弱まり、右側では小さくなりながらも途切れずに出ていきます。通り抜ける確率は振幅の2乗の比で、これを<b>透過率</b> <i>T</i> といいます。</p>
      <p>この章では束縛されていない粒子を扱います。波束がどう動き、広がるか。ポテンシャルの階段が何をするか。障壁をどのようにトンネルするか。そしてトンネル効果が説明する2つのこと、すなわち1個1個の原子を見る顕微鏡と、重い原子核の崩壊です。</p>`,
    cam: BAR_CAM, lit: 'wave', look: {}, scene: 'barrier',
    fig: "壁を抜ける波",
  },
  {
    kicker: '4.1', title: "自由粒子", sub: "波束、群速度、広がり",
    body: `
      <p class="lede"><i>V</i> = 0 のとき、定常状態は平面波 <i>e</i><sup><i>i</i>(<i>kx</i> − ω<i>t</i>)</sup>、ω = ħ<i>k</i><sup>2</sup>/2<i>m</i> です。どれも規格化できないので、本物の粒子ではありません。粒子は<b>波束</b>、つまり <i>k</i> のある範囲にわたる重ね合わせです。</p>
      <div class="eq">${tex(String.raw`\Psi(x,t) = \frac{1}{\sqrt{2\pi}}\int \phi(k)\,e^{i(kx - \hbar k^2 t/2m)}\,dk`)}</div>
      <p>波束全体は<b>群速度</b> <i>d</i>ω/<i>dk</i> = ħ<i>k</i>/<i>m</i> = <i>p</i>/<i>m</i>、つまり古典的な速さで動きます。波の山は位相速度 ω/<i>k</i>(その半分)で進むので、波束の中を後ろへ流れていきます(赤い点に対する青い点)。</p>
      <p>それぞれの <i>k</i> が別々の速さで動くので、波束は広がります。初期の幅が σ のガウス関数は、次のように広がります。</p>
      <div class="eq">${tex(String.raw`\sigma(t) = \sigma\sqrt{1 + \Big(\frac{\hbar t}{2m\sigma^2}\Big)^2}`)}</div>
      <p>幅が2倍になるまでの時間は 2<i>m</i>σ<sup>2</sup>√3/ħ です。最初に狭いほど運動量の広がりが大きく、速く広がります。これが動きの中の不確定性原理です。</p>
      <p><b>例。</b>σ = ${M.EL.s} nm の範囲に位置が決まった電子では、2<i>m</i>σ<sup>2</sup>/ħ = ${sci(M.EL_TSTAR)} s で、1フェムト秒にも満たない時間です。1 μm の範囲に位置が決まった ${M.BALL.m * 1000} g のビーズでは ${sci(M.BALL_TSTAR)} s、約 ${sci(M.BALL_TSTAR / M.YEAR, 0)} 年なので、身のまわりの物体はその場にとどまります。</p>`,
    cam: { target: [ST.free - 0.4, -0.4, 0], az: 0, el: 4, dist: 28 }, lit: 'speeds', look: {}, scene: 'free',
    fig: "波束が動き、広がる",
  },
  {
    kicker: '4.2', title: "ポテンシャルの階段", sub: "ボールなら通り抜ける場所での反射",
    body: `
      <p class="lede">粒子が階段にぶつかります。<i>x</i> &lt; 0 では <i>V</i> = 0、<i>x</i> &gt; 0 では <i>V</i> = <i>V</i><sub>0</sub> です。定常状態を入射波、反射波、透過波の和として書き、階段のところで ψ と ψ′ をつなぎます。</p>
      <p><b>階段より上</b>(<i>E</i> &gt; <i>V</i><sub>0</sub>)では、波数は <i>k</i><sub>1</sub> = √(2<i>mE</i>)/ħ から <i>k</i><sub>2</sub> = √(2<i>m</i>(<i>E</i> − <i>V</i><sub>0</sub>))/ħ に下がり、波の一部が反射します。</p>
      <div class="eq">${tex(String.raw`R = \Big(\frac{k_1 - k_2}{k_1 + k_2}\Big)^2, \qquad T = 1 - R = \frac{4k_1k_2}{(k_1 + k_2)^2}`)}</div>
      <p>古典的な粒子なら、エネルギーが十分あれば必ず通り抜けます。<i>E</i> = 2<i>V</i><sub>0</sub> のとき、<i>k</i><sub>2</sub>/<i>k</i><sub>1</sub> = 1/√2 で <i>R</i> = ${M.STEP_R.toFixed(4)}、つまり約3%が跳ね返されます。反射波が入射波と重なるところでは、|ψ|<sup>2</sup> がさざ波のように変化します。</p>
      <p><b>階段より下</b>(<i>E</i> &lt; <i>V</i><sub>0</sub>)では、すべてが反射し <i>R</i> = 1 ですが、波は <i>e</i><sup>−κ<i>x</i></sup>、κ = √(2<i>m</i>(<i>V</i><sub>0</sub> − <i>E</i>))/ħ の形で階段の中にしみ込みます。頂上より 1 eV 低い電子では、しみ込みの深さは 1/κ = ${M.STEP_DEPTH.toFixed(3)} nm です。階段の手前では、入射波と反射波が定常波をつくります。</p>
      <p>ここでは <i>T</i> は |<i>t</i>|<sup>2</sup> ではありません。確率の流れの比であり、速さが関わるので <i>T</i> = (<i>k</i><sub>2</sub>/<i>k</i><sub>1</sub>)|<i>t</i>|<sup>2</sup> です。障壁のように向こう側のポテンシャルが同じなら速さは等しく、<i>T</i> = |<i>t</i>|<sup>2</sup> になります。</p>`,
    cam: { target: [ST.step, -1.2, 0], az: 0, el: 4, dist: 29 }, lit: 'above', look: {}, scene: 'step',
    fig: "階段の上と下",
  },
  {
    kicker: '4.3', title: "トンネル効果", sub: "登れないほど高い障壁を抜ける",
    body: `
      <p class="lede">次に、高さ <i>V</i><sub>0</sub>、幅 <i>a</i> の障壁を考えます。<i>E</i> &lt; <i>V</i><sub>0</sub> です。障壁の中では ψ は <i>e</i><sup>κ<i>x</i></sup> と <i>e</i><sup>−κ<i>x</i></sup> の混ざったもので、向こう側の壁に届いた分が透過波を生みます。両方の壁でつなぐと、厳密に次の式が得られます。</p>
      <div class="eq">${tex(String.raw`T = \Big[1 + \frac{V_0^2\sinh^2(\kappa a)}{4E(V_0 - E)}\Big]^{-1} \approx \frac{16E(V_0 - E)}{V_0^2}\,e^{-2\kappa a}`)}</div>
      <p>近似は κ<i>a</i> ≫ 1 のときに成り立ちます。決め手は指数関数です。障壁がしみ込みの深さ1つ分だけ厚くなるたびに、<i>T</i> は <i>e</i><sup>−2</sup> 倍になります(図の下の曲線)。</p>
      <p><b>例。</b>${M.EB.E} eV の電子が ${M.EB.V0} eV の障壁にぶつかります。κ = √(1 eV/(ħ<sup>2</sup>/2<i>m</i>)) = ${M.EB_K.toFixed(3)} nm<sup>−1</sup> です。</p>
      <table class="data">
        <tr><th>幅</th><th><i>T</i> 厳密値</th><th>近似</th></tr>
        <tr><td>0.5 nm</td><td>${M.EB_T05.toFixed(4)}</td><td>${M.EB_APPROX05.toFixed(4)}</td></tr>
        <tr><td>1.0 nm</td><td>${sci(M.EB_T10)}</td><td></td></tr>
      </table>
      <p>幅を2倍にすると <i>T</i> はおよそ ${f(M.EB_T05 / M.EB_T10, 0)} 分の1になります。同じ場所の陽子では κ が √(<i>m</i><sub>p</sub>/<i>m</i><sub>e</sub>) ≈ 43 倍大きく、0.5 nm で <i>T</i> ≈ 10<sup>${Math.round(M.PROTON_LOG10)}</sup> です。トンネル効果は軽い粒子と薄い障壁のものです。</p>
      <p>エネルギーは常に保存されます。透過波は入射波と同じエネルギーをもち、届く量が少ないだけです。トンネル効果は、波が障壁でふつうに示す性質にすぎません。</p>`,
    cam: BAR_CAM, lit: 'tcurve', look: {}, scene: 'barrier',
    fig: "障壁が厚いほど、指数関数的に通りにくくなる",
  },
  {
    kicker: '4.4', title: "走査型トンネル顕微鏡", sub: "トンネル電流で原子を見る",
    body: `
      <p class="lede">1981年、チューリッヒのIBMで、ゲルト・ビーニッヒとハインリッヒ・ローラーは、鋭い金属の探針を導体の表面から数分の1ナノメートルの高さに保ち、小さな電圧をかけました。電子は真空のすき間(仕事関数1つ分ほどの高さの障壁)をトンネルし、電流はすき間 <i>d</i> に対して <i>e</i><sup>−2κ<i>d</i></sup> のように変わります。</p>
      <p>仕事関数が φ ≈ ${M.STM.phi} eV のとき、κ = √(2<i>m</i>φ)/ħ = ${M.STM_K.toFixed(1)} nm<sup>−1</sup> なので、</p>
      <div class="eq">${tex(String.raw`\frac{I(d - 0.1\ \text{nm})}{I(d)} = e^{2\kappa(0.1\ \text{nm})} = ${M.STM_GAIN.toFixed(1)}`)}</div>
      <p>探針を 0.1 nm、つまり原子の幅の約3分の1だけ近づけると、電流はほぼ9倍になります。この敏感さがすべてのしかけです。走査しながら電流が一定になるようにフィードバックが探針を上下させ、1行ずつ記録した探針の高さが、原子1個1個まで見える表面の地図になります(赤い軌跡)。</p>
      <p>電流のほとんどが探針の先端のたった1個の原子を通るので、分解能は探針そのものよりはるかに細かくなります。ビーニッヒとローラーはこの業績で1986年のノーベル物理学賞を共同受賞しました。探針は1個ずつの原子を動かすこともできます。1989年にはIBMのチームが、35個のキセノン原子で「IBM」の文字を描きました。</p>`,
    cam: { target: [ST.stm, -0.6, 0], az: 0, el: 10, dist: 25 }, lit: 'trace', look: {}, scene: 'stm',
    fig: "原子を感じる探針",
  },
  {
    kicker: '4.5', title: "アルファ崩壊", sub: "ガモフの説明",
    body: `
      <p class="lede">重い原子核の中のアルファ粒子(2個の陽子と2個の中性子)は、強い力によって、幅数フェムトメートルの井戸に閉じ込められています。外側では、残った原子核がクーロン力で反発し、アルファ粒子のエネルギーより何 MeV も高い障壁ができます。</p>
      <p>古典的には、アルファ粒子は決して外に出られません。1928年にジョージ・ガモフが、そしてそれとは別にロナルド・ガーニーとエドワード・コンドンが、これを原子核の中で跳ね返る波として扱い、跳ね返るたびにわずかな確率でトンネルして出ると考えました。その確率は <i>e</i><sup>−2γ</sup> で、γ = ∫κ <i>dr</i> は障壁を横切る積分であり、κ はエネルギーが障壁の頂上よりどれだけ低いかで決まります。</p>
      <p>エネルギーが少し変わると障壁の厚さが変わり、指数関数がそれを寿命の途方もない違いに変えます。</p>
      <table class="data">
        <tr><th>原子核</th><th>アルファ粒子のエネルギー</th><th>半減期</th></tr>
        <tr><td>ポロニウム212</td><td>${M.PO.E} MeV</td><td>約 ${sci(M.PO.half, 1)} s</td></tr>
        <tr><td>ウラン238</td><td>${M.UR.E} MeV</td><td>${M.UR.half.toExponential(2).replace(/e\+(\d+)/, ' × 10<sup>$1</sup>')} 年</td></tr>
      </table>
      <p>エネルギーが約2倍になると、半減期は約 ${sci(M.ALPHA_RATIO, 0)} 分の1に短くなります。1911年にデータから見つかっていたガイガー・ヌッタルの法則(アルファ粒子のエネルギーが上がると、半減期の対数が急に小さくなる)は、この説明まで17年待つことになりました。</p>
      <p>同じトンネル効果が逆向きに働くのが、太陽が輝くしくみです。太陽の中心部の陽子は、互いのクーロン障壁を乗り越えるだけのエネルギーがなく、トンネルして抜けることでのみ核融合します。</p>`,
    cam: { target: [ST.alpha + 0.3, 0.6, 0], az: 0, el: 4, dist: 28 }, lit: 'awave', look: {}, scene: 'alpha',
    fig: "アルファ粒子がクーロン障壁からしみ出す",
  },
];

export const PLATES = {
  dens: { text: "自由な波束の確率密度。古典的な速さで進み、進みながら広がる。", facts: s => { const t = M.freeT(s.c); return [['t', t.toFixed(1)], ['center', M.freeCenter(t).toFixed(1)], ['σ(t)', M.packetWidth(t, M.FREE.s).toFixed(2)]]; } },
  repart: { text: "ψ の実部。波束の中の山。速い成分が集まっている先頭ほど、山の間隔が短い。", facts: () => [['k₀', `${M.FREE.k0}`]] },
  speeds: { text: "赤は波束の中心で、群速度 ħk/m で動く。青は1つの山で、位相速度 ħk/2m で動くので、波束の中を後ろへ滑っていく。", facts: () => [['group', 'ħk/m'], ['phase', 'ħk/2m']] },
  width: { text: "波束の幅。σ√(1 + (ħt/2mσ²)²) に従って大きくなる。", facts: s => [['σ(t)', M.packetWidth(M.freeT(s.c), M.FREE.s).toFixed(2)], ["t = 0 での σ", `${M.FREE.s}`]] },
  above: { text: "階段の高さの2倍のエネルギーをもつ波。大部分はより遅く(波長は長く)進み続け、約3%が反射して、重なりのために |ψ|² がさざ波のように変化する。", facts: () => [['R', M.SA.R.toFixed(4)], ['T', M.SA.T.toFixed(4)]] },
  below: { text: "階段の高さの半分のエネルギーをもつ波。すべてが反射して定常波をつくるが、ψ は減衰する裾として階段の中に入り込む。", facts: () => [['R', '1'], ['inside', 'e^(−κx)']] },
  wall: { text: "粒子のエネルギーの2倍の高さをもつ長方形の障壁。幅を変えていく。", facts: s => [["幅 a", M.barA(s.c).toFixed(2)], ['V₀/E', `${M.BAR.V0}`]] },
  wave: { text: "定常的な散乱状態と、時間とともに回転するその実部。左側は入射波と反射波、内側は減衰する混合、右側は小さな透過波。", facts: s => { const S = M.barrier(M.barA(s.c)); return [["T = |t|²", S.T.toFixed(3)], ['R', S.R.toFixed(3)], ["R + T", (S.R + S.T).toFixed(3)]]; } },
  bdens: { text: "|ψ|²。入射波と反射波が干渉する左側ではさざ波状、障壁の中では減少し、1つの波しか進まない右側では平ら。", facts: s => [['beyond', M.barrier(M.barA(s.c)).T.toFixed(3)]] },
  tcurve: { text: "E = V₀/2 での、障壁の幅に対する厳密な透過率。幅が1単位増えるごとに、約 e^(−2κ) 倍になる。", facts: s => [['a', M.barA(s.c).toFixed(2)], ['T', M.barrier(M.barA(s.c)).T.toFixed(3)]] },
  surface: { text: "導体の表面。原子の列で、それぞれが電子密度のこぶになっている。", facts: () => [["仕事関数", `≈ ${M.STM.phi} eV`]] },
  tip: { text: "先端が1個の原子で終わる鋭い金属の探針。表面から数分の1ナノメートルの高さに保たれている。", facts: () => [['κ', `${M.STM_K.toFixed(1)} nm⁻¹`]] },
  tunnel: { text: "真空のすき間をトンネルする電子。電流は e^(−2κd) で減り、0.1 nm ごとにほぼ9倍になる。", facts: () => [["0.1 nm あたり", `× ${M.STM_GAIN.toFixed(1)}`]] },
  trace: { text: "フィードバックで電流を一定に保ったときの探針の高さ。原子の輪郭を表す。", facts: s => [["探針の位置", M.stmX(s.c).toFixed(2)]] },
  coulomb: { text: "アルファ粒子の位置エネルギー。原子核の中は深い井戸(強い力)で、外側は 1/r で下がるクーロン障壁。", facts: () => [['outside', "V ∝ 1/r"]] },
  aenergy: { text: "アルファ粒子のエネルギー。障壁の頂上より低いので、古典的には閉じ込められている。", facts: () => [['Po-212', `${M.PO.E} MeV`], ['U-238', `${M.UR.E} MeV`]] },
  awave: { text: "アルファ粒子の波を模式的に描いたもの。内側では振動し、障壁の中では減衰し、小さな外向きの波として出ていく。", facts: () => [["1回の衝突あたりの脱出確率", "e^(−2∫κ dr)"]] },
};
