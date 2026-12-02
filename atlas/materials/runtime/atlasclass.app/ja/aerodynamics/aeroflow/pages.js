// Chapter 1, page by page: air in flight. Text on the left page; on the right, the camera, the lit scene and what is
// shown. Fluid basics (pressure, continuity, Bernoulli) are the Fluids book's; this chapter starts where air meets a
// wing. Every number from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');   // 101 325
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const A0 = M.isa(0), A11 = M.isa(11000);

export const PAGES = [
  {
    kicker: "第1章", title: "飛行中の空気", sub: "相対風",
    body: `
      <p class="lede"><b>空気力学</b>は、空気の中を動く物体にはたらく力を調べる学問です。飛行機を支える揚力や、押しとどめる抗力がその例です。</p>
      <p>大切なのは<i>相対的な</i>運動だけです。止まった空気の中を ${M.AIRSPEED} m/s で飛ぶ翼が受ける力は、止まった翼に空気が ${M.AIRSPEED} m/s で吹きつけるときの力とまったく同じです。そこで空気力学者は翼の上に座って、空気がやって来るのを見ます。向かってくる空気が<b>相対風</b>、または<b>主流</b>で、その速さは <i>V</i><sub>∞</sub> です。風洞は、この考え方を鋼でつくったものです。</p>
      <p>使う道具は<a href="/atlas/atlas/ja/physics/fluids/">流体</a>で学んだものと同じで、圧力、連続の式、流線に沿ったベルヌーイの式です。この本ではそれを翼に使い、水ではほとんど起こらないことも加えます。空気は高度によって密度が変わり、音速に近づくと圧縮されるのです。</p>
      <p>翼断面は<b>翼弦線</b>(前縁から後縁までの線)とともに描きます。翼弦と相対風のなす角が<b>迎角</b> α で、ここでは ${f(M.WIND.alpha * 180 / Math.PI, 0)}° です。</p>
      <p class="hintline">青い点はそれぞれ空気のかたまりで、流れの厳密な流線に沿って動きます。翼断面をクリックすると、それが何かわかります。</p>
`,
    cam: { target: at('wind', 0, 1.6), az: 0, el: 6, dist: 21 }, lit: 'wing', scene: 'wind', look: {},
    fig: "風の中に固定した翼断面",
  },
  {
    kicker: '1.1', title: "標準大気 ", sub: "高くなるほど薄く、冷たく",
    body: `
      <p class="lede">飛行機にはたらく力は、飛んでいる空気の密度に比例します。その密度は、巡航高度に着くまでに半分以上も下がります。そこで技術者は、取り決めた平均の大気、つまり<b>標準大気</b>(1976年版アメリカ標準大気)を使って設計します。</p>
      <p>空気は理想気体で、それぞれの層はその上にある空気の重さを支えています。</p>
      <div class="eq">${tex(String.raw`p = \rho R T, \qquad \frac{dp}{dh} = -\rho g`)}</div>
      <p>ここで空気では <i>R</i> = ${f(M.R_AIR, 1)} J/(kg·K) です。<b>対流圏</b>では、高度が 1 km 上がるごとに温度が ${f(M.LAPSE * 1000, 1)} K 下がり、${M.TROPO / 1000} km の圏界面まで続きます。それより上、20 km までは ${f(M.T11, 2)} K で一定です。</p>
      <table class="data">
        <tr><th><i>h</i></th><th><i>T</i></th><th><i>p</i></th><th>ρ</th></tr>
        ${M.ALTS.map(h => { const a = M.isa(h); return `<tr><td>${h / 1000} km</td><td>${f(a.T, 2)} K</td><td>${g(a.p)} Pa</td><td>${f(a.rho, 4)} kg/m³</td></tr>`; }).join('')}
      </table>
      <p>密度は約 ${f(M.RHO_HALF / 1000, 1)} km で半分になります。11 km では、旅客機の翼にぶつかる空気の密度は滑走路の ${f(A11.rho / A0.rho * 100, 0)}% しかないので、同じ揚力を得るにはもっと速く飛ばなければなりません。</p>
      <p class="hintline">左: 温度。右: 密度(青)と圧力(灰色)を、海面での値に対する割合で示しています。</p>
`,
    cam: { target: at('isa', 0, 2.6), az: -8, el: 6, dist: 32 }, lit: 'isa', scene: 'isa', look: {},
    fig: "20 km までの標準大気",
  },
  {
    kicker: '1.2', title: "動圧", sub: "ピトー管が測るもの",
    body: `
      <p class="lede">空気を止めると、圧力は ½ρ<i>V</i>² だけ上がります。この量を<b>動圧</b>といい、空気力のほとんどは、係数にこの動圧をかけた形で書き表されます。</p>
      <div class="eq">${tex(String.raw`q_\infty = \tfrac12 \rho_\infty V_\infty^2, \qquad p_0 = p + q`)}</div>
      <p><b>ピトー静圧管</b>は、これを直接読み取ります。先端の穴は風に向いていて、そこでは空気が止まり(<b>よどみ点</b>)、穴は<b>全圧</b> <i>p</i><sub>0</sub> を感じます。側面の穴は、乱されていない<b>静圧</b> <i>p</i> を感じます。その差が <i>q</i> なので、(低速では)次のようになります。</p>
      <div class="eq">${tex(String.raw`V = \sqrt{\frac{2(p_0 - p)}{\rho}}`)}</div>
      <p>海面では、${M.PITOT.vMin} m/s で <i>q</i> = ${g(M.qAt(M.PITOT.vMin))} Pa(水柱 ${f(M.dhWater(M.qAt(M.PITOT.vMin)) * 100, 1)} cm)、${M.PITOT.vMax} m/s で ${g(M.qAt(M.PITOT.vMax))} Pa(水柱 ${f(M.dhWater(M.qAt(M.PITOT.vMax)) * 100, 1)} cm)です。速さが4倍になると、圧力は16倍になります。</p>
      <p>対気速度計は、海面の密度を使って <i>q</i> を速さに直します。高い所では低く読みます。10 km で指示が ${M.EAS} m/s のとき、真の速さは ${f(M.tasFor(M.EAS, 10000), 0)} m/s です。それでも翼が感じるのは <i>q</i> なので、パイロットはこの指示を頼りに飛びます。</p>
      <p class="hintline">全圧の側の水面は押し下げられ、静圧の側は上がります。管をクリックすると、読みが表示されます。</p>
`,
    cam: { target: at('pitot', -0.3, 1.25), az: -10, el: 10, dist: 12.5 }, lit: 'pitot', scene: 'pitot', look: {},
    fig: "ピトー静圧管とマノメーター",
  },
  {
    kicker: '1.3', title: "マッハ数", sub: "速さと音速の比",
    body: `
      <p class="lede">空気は圧縮できます。流れがどれだけ空気を圧縮するかは、その速さと、圧力の変化が伝わる速さ、つまり<b>音速</b>との比べ方で決まります。</p>
      <div class="eq">${tex(String.raw`a = \sqrt{\gamma R T}, \qquad M = \frac{V}{a}`)}</div>
      <p>空気では γ = ${M.GAMMA} です。音速は温度だけで決まり、海面で ${f(A0.a, 1)} m/s、11 km より上の冷たい空気では ${f(A11.a, 1)} m/s です。</p>
      <p>だから同じ速さでも、高い所ほど<b>マッハ数</b>は大きくなります。${M.MACH.V} m/s を保つジェット機が上昇すると、滑走路での <i>M</i> = ${f(M.machAt(M.MACH.V, 0), 3)} から、圏界面より上では <i>M</i> = ${f(M.machAt(M.MACH.V, 11000), 3)} になります。</p>
      <table class="data">
        <tr><th>領域</th><th><i>M</i></th></tr>
        <tr><td>ほぼ非圧縮</td><td>0.3 未満</td></tr>
        <tr><td>亜音速</td><td>0.3 から約 0.8</td></tr>
        <tr><td>遷音速</td><td>約 0.8 から 1.2</td></tr>
        <tr><td>超音速</td><td>1.2 から 5</td></tr>
        <tr><td>極超音速</td><td>約 5 以上</td></tr>
      </table>
      <p>第5章では、<i>M</i> = 1 を超えると何が起こるかを扱います。</p>
`,
    cam: { target: at('mach', 0.9, 2.3), az: -6, el: 5, dist: 19 }, lit: 'mach', scene: 'mach', look: {},
    fig: "音速は高度とともに下がる",
  },
  {
    kicker: '1.4', title: "レイノルズ数", sub: "模型が小さな飛行機ではない理由",
    body: `
      <p class="lede">空気には、わずかな粘り気もあります。その粘り気がどれだけ効くかは<b>レイノルズ数</b>で表します。空気の慣性力と粘性力の比です。</p>
      <div class="eq">${tex(String.raw`Re = \frac{\rho V L}{\mu}`)}</div>
      <p>翼では <i>L</i> は翼弦長です。海面での粘性率は μ = ${f(M.MU0 * 1e5, 3)} × 10⁻⁵ Pa·s なので、翼弦長 ${M.RE.chord} m で ${M.RE.V} m/s のとき、<i>Re</i> = ${f(M.RE_FULL / 1e6, 2)} 百万です。形も <i>Re</i> も <i>M</i> も同じ二つの流れは、大きさだけ違う同じ流れです。風洞が成り立つのは、このためです。</p>
      <p>ところが、1:10の模型を同じ速さで流すと <i>Re</i> = ${f(M.RE_MODEL / 1e6, 3)} 百万で、10倍も小さく、表面の薄い空気の層のふるまいも違ってきます(第3章)。速さで <i>Re</i> を合わせると ${M.V_MATCH} m/s、マッハ数は ${f(M.M_MATCH, 2)} になり、マッハ数が合いません。そこで、空気の密度を上げます。同じ温度で ${M.P_MATCH} 気圧にすると、ρ は ${M.P_MATCH} 倍になり、<i>Re</i> が合います。大きな研究用の風洞は、空気を加圧したり冷やしたりして、密度を上げています。</p>
      <p class="hintline">模型の空気(右)は、10倍小さな物体のまわりを10倍の速さで流れます。流れの模様は同じでも、粘性の効き方は同じではありません。</p>
`,
    cam: { target: at('re', 0.6, 1.5), az: -12, el: 8, dist: 18 }, lit: 're', scene: 're', look: {},
    fig: "翼とその1:10の模型",
  },
];

export const PLATES = {
  wing: { text: `断面はジューコフスキー翼で、理想流れを厳密に式で書ける形です。空気はその厳密解から描いています。はるか前方では、空気は <i>V</i><sub>∞</sub> で直線的に動きます。断面の近くでは、流線は曲がって集まります。力は、その場所での圧力の変化から生まれます。`,
    facts: () => [["主流の速さ", `${M.AIRSPEED} m/s`], ["迎角", `${f(M.WIND.alpha * 180 / Math.PI, 0)}°`], ['frame', "翼から見て: 空気が動き、翼は静止"]] },
  isa: { text: `温度は対流圏で直線的に下がり、11 km より上では一定です。圧力は、各層がその上の空気の重さを支えているので下がり、密度は <i>p</i> = ρ<i>RT</i> から決まります。`,
    facts: s => { const a = M.isa(M.climbH(s.c)); return [['altitude', `${f(a.h / 1000, 2)} km`], ['T', `${f(a.T, 2)} K`], ['p', `${g(a.p)} Pa `], ['ρ', `${f(a.rho, 4)} kg/m³ = 海面の ${f(a.rho / M.SL.rho * 100, 1)}%`]]; } },
  pitot: { text: `先端の穴は、止められた空気、つまり全圧を感じます。側面の穴は、流れそのものの圧力を感じます。両者のあいだのマノメーターでは、水柱の重さが圧力の差 ½ρ<i>V</i>² とつり合います。`,
    facts: s => { const v = M.pitotV(s.c), qq = M.qAt(v); return [["対気速度 V", `${f(v, 1)} m/s`], ["q = ½ρV²", `${g(qq)} Pa `], ["水柱 Δh = q/(ρ_w g)", `${f(M.dhWater(qq) * 100, 2)} cm`], ["速さにもどすと √(2q/ρ)", `${f(M.vFromQ(qq), 1)} m/s`]]; } },
  mach: { text: `音速は温度に従います。対流圏では温度とともに下がり、その上では変わりません。ジェット機の速さは一定なので、マッハ数は高度とともに上がります。`,
    facts: s => { const h = M.machH(s.c), a = M.isa(h); return [['altitude', `${f(h / 1000, 2)} km`], ['T', `${f(a.T, 2)} K`], ["a = √(γRT)", `${f(a.a, 1)} m/s`], ["M = V/a", f(M.MACH.V / a.a, 3)]]; } },
  re: { text: `形も空気も速さも同じで、大きさだけが違うので、<i>Re</i> は10倍違います。模型の流れを本当に翼の流れと同じにするには、速さではなく ρ を10倍に上げる(または μ を10倍に下げる)必要があります。速さを上げると、マッハ数が変わってしまいます。`,
    facts: () => [["実機: ρVc/μ", `${f(M.RE_FULL / 1e6, 2)} × 10⁶`], ["模型: ρVc/μ", `${f(M.RE_MODEL / 1e6, 3)} × 10⁶`], ["合わせる速さ", `${M.V_MATCH} m/s (M ${f(M.M_MATCH, 2)})`], ["合わせる密度", `海面の ${M.P_MATCH} 倍`]] },
};
