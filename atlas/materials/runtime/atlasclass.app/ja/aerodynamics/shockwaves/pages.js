// Chapter 5, page by page: faster than sound. The Mach cone, the isentropic relations, the normal shock, the
// converging–diverging nozzle and the oblique shock. Every number from model.js (γ = 1.4; checked against NACA 1135).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const N = M.NORMAL, Z = M.NOZ, NS = M.NOSE;
const ob = m => M.oblique(m, M.WEDGE.theta);

export const PAGES = [
  {
    kicker: "第5章", title: "音より速く", sub: "マッハ円すい",
    body: `
      <p class="lede">飛行機が乱した空気の一つひとつから、音速 <i>a</i> で圧力の波が広がります。マッハ 1 より遅いとき、その波は飛行機の前に出て、前の空気に知らせます。空気は翼が来る前に、脇によけ始めます。</p>
      <p>マッハ 1 を超えると、飛行機は自分の波を追い越します。波は機首から後ろへのびる円すい、つまり<b>マッハ円すい</b>の上に重なり、前方の空気にはまったく知らされません。飛行機が <i>V t</i> 進む間に、波は <i>a t</i> 広がるので、円すいの半頂角が<b>マッハ角</b>です。</p>
      <div class="eq">${tex(String.raw`\sin\mu = \frac{a}{V} = \frac{1}{M}`)}</div>
      <p>マッハ 2 では μ = ${f(M.machAngle(2) / M.DEG, 0)}° です。第1章では流れを <i>M</i> で分けましたが、この章で扱うのは、およそ 0.3 より上で、空気が動くと密度が変わる領域です。</p>
      <p class="hintline">青い輪が波で、前の波から半秒ごとに出ています。飛行機はマッハ ${f(M.CONE.lo, 1)} から ${f(M.CONE.hi, 1)} まで加速し、また戻ります。</p>
`,
    cam: { target: at('cone', -1.6, 1.6, 0), az: 0, el: 12, dist: 27 }, lit: 'cone', scene: 'cone', look: {},
    fig: "動く波源から出る波",
  },
  {
    kicker: '5.1', title: "よどみ状態と等エントロピーの関係", sub: "空気がどれだけ圧縮されるか",
    body: `
      <p class="lede">動いている空気をなめらかに止めると、その運動エネルギーは熱になります。そのときに達する温度が<b>よどみ温度</b> <i>T</i><sub>0</sub> です。</p>
      <div class="eq">${tex(String.raw`\frac{T_0}{T} = 1 + \frac{\gamma - 1}{2}M^2`)}</div>
      <p>熱が逃げず、摩擦もなければ(<b>等エントロピー</b>過程)、圧力と密度は、この比のべき乗で決まります。空気では γ = 1.4 です。</p>
      <div class="eq">${tex(String.raw`\frac{p_0}{p} = \left(\frac{T_0}{T}\right)^{\gamma/(\gamma-1)}, \qquad \frac{\rho_0}{\rho} = \left(\frac{T_0}{T}\right)^{1/(\gamma-1)}`)}</div>
      <p><i>M</i> = 0.3 では、密度はよどみ値の ${f((1 - 1 / M.r0r(0.3)) * 100, 0)}% 以内にあり、それより遅い流れを非圧縮として扱うのはそのためです。<i>M</i> = 1 では、<i>p</i>/<i>p</i><sub>0</sub> = ${f(1 / M.p0p(1), 3)} です。</p>
      <p>高度 11 km の空気は ${f(NS.T, 0)} K で、マッハ 2 のとき、機首で止まった空気は ${f(NS.T0, 0)} K(${f(NS.T0 - 273.15, 0)} °C)になります。コンコルドの機首が巡航中に熱くなったのは、この加熱のためです。</p>
`,
    cam: { target: at('isentropic', -0.2, 2.2), az: 0, el: 4, dist: 20 }, lit: 'isentropic', scene: 'isentropic', look: {},
    fig: "マッハ数に対する、静状態とよどみ状態の比",
  },
  {
    kicker: '5.2', title: "垂直衝撃波", sub: "一気に超音速から亜音速へ",
    body: `
      <p class="lede">超音速の空気は、減速しなければならないのに前もって知らされないと、一度にすべてを行います。厚さが分子の平均自由行程の数倍しかない(海面では 1 マイクロメートル未満の)<b>衝撃波</b>の中で、一気に減速します。</p>
      <p>質量、運動量、エネルギーは、<b>垂直衝撃波</b>(流れに垂直な衝撃波)をそのまま通り抜けます。この三つのつり合いを解くと、後ろ側のすべてが <i>M</i><sub>1</sub> だけから決まります。</p>
      <div class="eq">${tex(String.raw`M_2^2 = \frac{1 + \frac{\gamma-1}{2}M_1^2}{\gamma M_1^2 - \frac{\gamma-1}{2}}, \qquad \frac{p_2}{p_1} = 1 + \frac{2\gamma}{\gamma+1}\left(M_1^2 - 1\right)`)}</div>
      <table class="data">
        <tr><th><i>M</i><sub>1</sub></th><th><i>M</i><sub>2</sub></th><th><i>p</i><sub>2</sub>/<i>p</i><sub>1</sub></th><th><i>T</i><sub>2</sub>/<i>T</i><sub>1</sub></th><th><i>p</i><sub>02</sub>/<i>p</i><sub>01</sub></th></tr>
        ${M.SHOCK_TABLE.map(m => { const s = M.shock(m); return `<tr><td>${m}</td><td>${f(s.M2, 3)}</td><td>${f(s.p, 2)}</td><td>${f(s.T, 3)}</td><td>${f(s.p0, 3)}</td></tr>`; }).join('')}
      </table>
      <p>後ろ側の流れは、つねに亜音速です。最後の列が損失を表します。全圧が失われ、衝撃波は<b>造波抗力</b>の原因になります。弱い衝撃波では損失は小さく、マッハ 3 では全圧の3分の2以上が失われます。</p>
      <p class="hintline">点は空気の ${f(1 / N.k, 0)} 分の1の速さで描いています。マッハ 2 では、空気は ${f(N.u1, 0)} m/s で入り、${f(N.u2, 0)} m/s で出て、間隔は ${f(N.s.r, 2)} 分の1に詰まります。</p>
`,
    cam: { target: at('normal', 0, 1.7), az: -12, el: 14, dist: 19 }, lit: 'normal', scene: 'normal', look: {},
    fig: "マッハ 2 の垂直衝撃波",
  },
  {
    kicker: '5.3', title: "先細末広ノズル", sub: "ロケットが超音速になるしくみ",
    body: `
      <p class="lede">亜音速の流れでは、<a href="/atlas/atlas/ja/physics/fluids/">流体</a>で学んだように、せまくなるダクトで空気は加速します。超音速の流れでは逆で、空気はとても速く膨張するので、広がるダクトで加速します。</p>
      <div class="eq">${tex(String.raw`\frac{dA}{A} = \left(M^2 - 1\right)\frac{du}{u}`)}</div>
      <p>そこで、超音速にするには、空気を最もせまい点、つまり<b>のど</b> <i>A</i>* で、ちょうどマッハ 1 にして通し、そのあと広げます。各場所でのマッハ数は、そこの断面積だけで決まります。</p>
      <div class="eq">${tex(String.raw`\frac{A}{A^*} = \frac{1}{M}\left[\frac{2}{\gamma+1}\left(1 + \frac{\gamma-1}{2}M^2\right)\right]^{\frac{\gamma+1}{2(\gamma-1)}}`)}</div>
      <p>面積比ごとに答えは二つあり、一つは亜音速、もう一つは超音速です。このノズルは出口で <i>A</i>* の ${f(Z.exit, 1)} 倍に開いており、${Z.T0} K のタンクから出た空気は、マッハ ${f(Z.Me, 2)}、${f(Z.ue, 0)} m/s で出ていき、${f(Z.Te, 0)} K まで冷えて、圧力はタンクの ${f(Z.pe * 100, 1)}% になります。ロケットエンジンや超音速風洞は、このように動きます。</p>
      <p class="hintline">点は 400 分の1に遅くしています。青: 亜音速、赤: 超音速。</p>
`,
    cam: { target: at('nozzle', 1.3, 2.0), az: 0, el: 8, dist: 25 }, lit: 'nozzle', scene: 'nozzle', look: {},
    fig: "亜音速で入り、のどで音速、超音速で出る",
  },
  {
    kicker: '5.4', title: "斜め衝撃波", sub: "超音速の流れを曲げる",
    body: `
      <p class="lede">超音速の流れがくさびに出会うと、後ろに傾いた<b>衝撃波角</b> β の衝撃波で、くさびの角 θ だけ曲がります。衝撃波に垂直な成分 <i>M</i><sub>1</sub> sin β だけが垂直衝撃波を通り、衝撃波に沿った成分は変わらずに通り抜けます。</p>
      <div class="eq">${tex(String.raw`\tan\theta = 2\cot\beta\,\frac{M_1^2\sin^2\beta - 1}{M_1^2\left(\gamma + \cos 2\beta\right) + 2}`)}</div>
      <table class="data">
        <tr><th><i>M</i><sub>1</sub>、θ = 10°</th><th>β</th><th><i>M</i><sub>2</sub></th><th><i>p</i><sub>2</sub>/<i>p</i><sub>1</sub></th></tr>
        ${[1.6, 2, 3].map(m => { const o = ob(m); return `<tr><td>${m}</td><td>${f(o.beta / M.DEG, 1)}°</td><td>${f(o.M2, 2)}</td><td>${f(o.p, 2)}</td></tr>`; }).join('')}
      </table>
      <p>後ろ側の流れは超音速のままで、垂直衝撃波よりずっと損失が小さくなります。流れが速いほど、衝撃波はマッハ角に近づいて傾きます。流れを曲げすぎる(マッハ 1.6 で ${f(14.65, 1)}° より大きい)と、くさびに付着する衝撃波はなくなり、機首の前に曲がった<b>弓形衝撃波</b>として離れて立ちます。超音速機の機首がとがり、翼が薄いのは、そのためです。</p>
`,
    cam: { target: at('oblique', 0.3, 1.6), az: 0, el: 10, dist: 21 }, lit: 'oblique', scene: 'oblique', look: {},
    fig: "10° のくさびにできる斜め衝撃波",
  },
];

export const PLATES = {
  cone: { text: `各輪は圧力の波で、音速で広がり、流れてくる空気に押し戻されます。マッハ 1 より遅いと、輪は互いの内側に入れ子になります。それより速いと、輪は二本の線(円すい)に沿って重なり、その外側の空気には、まだ何も聞こえていません。`,
    facts: s => { const Mn = M.coneM(s.c); return [["マッハ数", f(Mn, 2)], ["マッハ角 μ = asin(1/M)", Mn > 1 ? `${f(M.machAngle(Mn) / M.DEG, 1)}°` : "なし(亜音速)"], ["マッハ 2 のとき", '30°']]; } },
  isentropic: { text: `各曲線は、静状態とよどみ状態の比です。動いている空気がもつ値を、なめらかに止めたときにもつ値に対する割合で表しています。温度の下がり方が最も小さく、密度はそれより大きく、圧力が最も大きく下がります。`,
    facts: s => { const Mn = M.isenM(s.c); return [['M', f(Mn, 2)], ['T/T₀', f(1 / M.T0T(Mn), 3)], ['p/p₀', f(1 / M.p0p(Mn), 3)], ['ρ/ρ₀', f(1 / M.r0r(Mn), 3)]]; } },
  normal: { text: `衝撃波は飛び移りです。空気は、描いたよりずっと薄い層の中で、圧縮され、熱せられ、遅くなります。質量は保たれるので、ρu は両側で同じになり、点は密度比の分だけ詰まります。`,
    facts: () => [["M₁ → M₂", `${N.M1} → ${f(N.s.M2, 3)}`], ['p₂/p₁', f(N.s.p, 2)], ["ρ₂/ρ₁ = u₁/u₂", f(N.s.r, 3)], ['T₂/T₁', f(N.s.T, 4)], ["保たれる全圧", `${f(N.s.p0 * 100, 1)}%`]] },
  nozzle: { text: `のどが音速になれば、各位置のマッハ数は断面積だけで決まります。ボードには、面積とマッハ数の関係の二つの枝を示しています。ノズルは、入口側では亜音速の枝に、出口側では超音速の枝に従います。`,
    facts: () => [['inlet', `3 A*、M ${f(Z.Mi, 3)}`], ['throat', "A*、M 1"], ['exit', `${f(Z.exit, 1)} A*、M ${f(Z.Me, 3)}`], ["出口の速さ", `${f(Z.ue, 0)} m/s`], ["出口の温度", `${f(Z.Te, 1)} K`]] },
  oblique: { text: `衝撃波より上流では、空気はくさびのことを何も知りません。衝撃波のところで一気に θ だけ曲がり、表面と平行に流れます。`,
    facts: s => { const Mn = M.wedgeM(s.c), o = ob(Mn); return [['M₁', f(Mn, 2)], ['β', `${f(o.beta / M.DEG, 1)}°`], ["マッハ角", `${f(M.machAngle(Mn) / M.DEG, 1)}°`], ['M₂', f(o.M2, 2)], ['p₂/p₁', f(o.p, 2)]]; } },
};
