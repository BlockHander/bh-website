// Chapter 6 of Statics, page by page: internal forces (internal loadings at a section, shear and bending-moment
// equations and diagrams, the relations between load, shear and moment, the cantilever, and cables). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const PB = M.PB, UB = M.UB, CB = M.CB, CL = M.CBL;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -6, el: o.el ?? 6, dist: o.dist ?? 18 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第6章", title: "断面力", sub: "はりを内側でつなぎとめているもの",
    body: `
      <p class="lede">支点反力は、はりをその場に保ちます。はりを設計するには、はりの各部分が隣の部分に何をするか、つまり<b>断面力</b>が必要です。</p>
      <p>はりを任意の断面で切ります。切り離した各部分はつり合っている物体なので、切り口は、それをつり合わせるものを受け持たなければなりません。はりに沿った<b>軸力</b> <i>N</i>、はりに直角な<b>せん断力</b> <i>V</i>、そして<b>曲げモーメント</b> <i>M</i> です。反対側の切り口では、これらは大きさが等しく向きが反対です(ニュートンの第三法則)。</p>
      <p>これは第4章のはりで、${PB.a} m の位置に ${PB.P} kN、つまり <i>A</i><sub>y</sub> = ${f(PB.Ay, 0)} kN、<i>B</i><sub>y</sub> = ${f(PB.By, 0)} kN です。荷重より左の <i>x</i> で切ると、左側の部分から次が得られます。</p>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ 8 - V = 0, \qquad \Sigma M_\text{cut} = 0:\ M - 8x = 0`)}</div>
      <p>水平方向の荷重はないので <i>N</i> = 0 です。ふつうの<b>符号の約束</b>では、左側の部分の右の切り口で、正の <i>V</i> は下向き、正の <i>M</i> は反時計回りです。正のモーメントは、はりをたわませ、上側を縮め、下側を引き伸ばします。</p>`,
    cam: cam('cut', 1.6, { dist: 19 }), lit: 'cut', scene: 'cut', look: {},
    fig: "動く断面で切ったはり",
  },
  {
    kicker: '6.1', title: "せん断力図と曲げモーメント図", sub: "V(x) と M(x) を描く",
    body: `
      <p class="lede">すべての <i>x</i> で同じように切って、答えをグラフにします。<b>せん断力図</b>と<b>曲げモーメント図</b>を見れば、はりのどこにいちばん負担がかかるかが一目で分かります。</p>
      ${tbl(['region', "<i>V</i> (kN)", "<i>M</i> (kN·m)"], [["0 < <i>x</i> < 2 m", f(PB.Ay, 0), `${f(PB.Ay, 0)}<i>x</i>`], ["2 < <i>x</i> < 6 m", f(PB.Ay - PB.P, 0), `${f(PB.Ay, 0)}<i>x</i> − ${PB.P}(<i>x</i> − ${PB.a}) = 24 − 4<i>x</i>`]])}
      <p>集中荷重のところで、せん断力は荷重の分だけ<b>跳びます</b>。+${f(PB.Ay, 0)} kN から ${f(PB.Ay - PB.P, 0)} kN へ。モーメントは直線的に増えて、荷重の真下で最大の ${f(PB.Mmax, 0)} kN·m になり、ローラーでゼロに戻ります。</p>
      <p>最大になるのは、せん断力の符号が変わるところです。偶然ではありません。次のページで理由を見ます。</p>`,
    cam: cam('diagram', 2.4, { dist: 23 }), lit: 'diagram', scene: 'diagram', look: {},
    fig: "V 図と M 図の上のはり",
  },
  {
    kicker: '6.2', title: "荷重、せん断力、モーメント", sub: "どの図も、次の図の傾き",
    body: `
      <p class="lede">分布荷重 <i>w</i>(下向きを正)を受けるはりの薄い一切れ d<i>x</i> でつり合いを考えると、二つの関係が出てきます。</p>
      <div class="eq">${tex(String.raw`\frac{dV}{dx} = -w(x), \qquad \frac{dM}{dx} = V(x)`)}</div>
      <p>せん断力図の傾きは荷重にマイナスをつけたもの、モーメント図の傾きはせん断力です。積分すると、二点間の <i>M</i> の変化は、その間の <i>V</i> 図の下の面積になります。</p>
      <p>長さ ${UB.L} m のはりに ${UB.w} kN/m の荷重がかかると、各支点が ${f(UB.R, 0)} kN を受け持ち、次のようになります。</p>
      <div class="eq">${tex(String.raw`V = 12 - 4x, \qquad M = 12x - 2x^2`)}</div>
      <p>せん断力は直線的に下がり、スパンの中央でゼロを横切るので、そこでモーメントの傾きがゼロになります。そこが最大点で、<i>wL</i>²/8 = ${f(UB.Mmax, 0)} kN·m です。面積で確かめましょう。0 から 3 m までの <i>V</i> の三角形は ½(12)(3) = 18 です。等分布荷重では、モーメント図は放物線になります。</p>`,
    cam: cam('udl', 2.4, { dist: 23 }), lit: 'udl', scene: 'udl', look: {},
    fig: "等分布荷重を受けるはりとその図",
  },
  {
    kicker: '6.3', title: "片持ちはり", sub: "上に凸のたわみと固定端",
    body: `
      <p class="lede"><b>片持ちはり</b>は、一端だけを固定支点(4.1)で支えたものです。飛び込み板、バルコニー、飛行機の翼は片持ちはりです。</p>
      <p>この長さ ${CB.L} m の片持ちはりを <i>x</i> で切り、<i>右側</i>の部分を残します。そうすれば、壁の反力は式に現れません。働くのは、先端の ${CB.P} kN の荷重だけです。</p>
      <div class="eq">${tex(String.raw`V = 5\ \text{kN}, \qquad M = -5(3 - x)\ \text{kN}\cdot\text{m}`)}</div>
      <p>モーメントは全体で負です。はりは上側が引き伸ばされる向きに<b>上に凸にたわみます</b>。壁のところで最大の ${f(-CB.MA, 0)} kN·m になり、これはまさに壁が受け持たなければならないモーメントです。自由端の先端ではゼロです。</p>
      <p>だから、片持ちはりは根もとがいちばん厚く、翼も胴体とつながる部分がいちばん厚いのです。</p>`,
    cam: cam('cantilever', 2.4, { dist: 22 }), lit: 'cantilever', scene: 'cantilever', look: {},
    fig: "片持ちはりとその図",
  },
  {
    kicker: '6.4', title: "ケーブル", sub: "張力だけなので、形が荷重を支える",
    body: `
      <p class="lede">ケーブルは、せん断力もモーメントも受け持てません。純粋な張力だけで荷重とつり合う形になります。スパンに沿って一様に広がる荷重のもとでは、その形は<b>放物線</b>です。</p>
      <p>ケーブルを最も低い点で切ると、そこでの張力は水平で、<i>T</i><sub>0</sub> です。スパンの半分について、塔のまわりのモーメントをとると、次のようになります。</p>
      <div class="eq">${tex(String.raw`T_0 = \frac{wL^2}{8h}`)}</div>
      <p>張力の水平成分はケーブル全体で同じです。鉛直成分は塔に向かって大きくなり、塔のところでは床版の半分ずつを受け持ちます。</p>
      ${tbl(['', 'value'], [["スパン <i>L</i>、たるみ <i>h</i>", `${CL.L} m、${CL.h} m`], ["床版の荷重 <i>w</i>", `${CL.w} kN/m`], ["<i>T</i><sub>0</sub> = 20(60²)/(8·6)", `${f(CL.T0, 0)} kN`], ["各塔での鉛直成分、<i>wL</i>/2", `${f(CL.V, 0)} kN`], ["<i>T</i><sub>max</sub> = √(1500² + 600²)", `${f(CL.Tmax)} kN`]])}
      <p>たるみを半分にすると、水平方向の引張力は二倍になります。ほぼまっすぐに張ったケーブルには、とてつもない張力が要ります。第2章のリングで見たとおりです。</p>`,
    cam: cam('cable', 2.4, { dist: 19 }), lit: 'cable', scene: 'cable', look: {},
    fig: "床版を支える吊りケーブル",
  },
];

export const PLATES = {
  cut: { text: "二つの部分と、その切り口のせん断力とモーメント。大きさが等しく、向きが反対。",
    facts: s => { const x = M.cutX(M.T(s, 'cut'), M.RUN.cut, PB.L), v = M.pointVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`]]; } },
  diagram: { text: "集中荷重のところでせん断力が跳び、モーメントはそこで最大になる。",
    facts: s => { const x = M.cutX(M.T(s, 'diagram'), M.RUN.diagram, PB.L, 0.02), v = M.pointVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`], ["最大の <i>M</i>", `${f(PB.Mmax, 0)} kN·m`]]; } },
  udl: { text: "直線のせん断力と放物線のモーメント。せん断力がゼロのところで最大になる。",
    facts: s => { const x = M.cutX(M.T(s, 'udl'), M.RUN.udl, UB.L, 0.02), v = M.udlVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`], ["最大の <i>M</i>", `${f(UB.Mmax, 0)} kN·m`]]; } },
  cantilever: { text: "一定のせん断力。先端から壁に向かって大きくなるモーメント。",
    facts: s => { const x = M.cutX(M.T(s, 'cantilever'), M.RUN.cantilever, CB.L, 0.02), v = M.cantVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`]]; } },
  cable: { text: "主ケーブル、ハンガー、床版。水平方向の引張力は、ケーブルのどこでも同じ。",
    facts: () => [["<i>T</i><sub>0</sub>", `${f(CL.T0, 0)} kN`], ["<i>T</i><sub>max</sub>", `${f(CL.Tmax)} kN`], ["塔での角度", `${f(CL.ang)}°`]] },
};
