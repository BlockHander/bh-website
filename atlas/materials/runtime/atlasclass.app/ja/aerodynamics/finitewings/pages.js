// Chapter 4, page by page: finite wings. Tip vortices, downwash and induced drag, the spanwise lift, aspect ratio and
// the finite-wing lift slope. Every number from model.js (Prandtl's lifting-line theory, solved there).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const F = M.FLIGHT;

export const PAGES = [
  {
    kicker: "第4章", title: "有限翼", sub: "翼端で起こること",
    body: `
      <p class="lede">第2章の翼型は、端のない翼を切り出した断面でした。実際の翼には端があり、翼端では、翼の下の高い圧力が、圧力の低い上面へ回り込みます。</p>
      <p>この回り込みが下流へ運ばれると、巻き上がって一対の<b>翼端渦</b>になります。空気は、翼端の外側では上向きに、内側では下向きに渦を巻きます。翼端渦はどの飛行機の後ろにも何キロメートルも残り、強いので、管制は重い飛行機の後ろでは間隔をあけて、渦が弱まるのを待ちます。</p>
      <p>翼断面に揚力を与える循環は、翼端でそのまま途切れることはできません。渦線は空中で途切れないからです(ヘルムホルツの定理)。揚力線理論では、翼をスパンに沿った<b>束縛渦</b>と考え、それが翼端で後ろへ曲がって後流渦になる、馬蹄形の渦として描きます。</p>
      <p class="hintline">青い点は二つの渦に乗って下流へ流れます。翼をクリックすると、数値が見られます。</p>
`,
    cam: { target: at('vortex', 2.4, 1.0, 0), az: -38, el: 22, dist: 23 }, lit: 'vortex', scene: 'vortex', look: {},
    fig: "翼端渦を引く翼",
  },
  {
    kicker: '4.1', title: "吹きおろしと誘導抗力", sub: "有限翼で揚力を得る代償",
    body: `
      <p class="lede">後流渦は、翼のところの空気を下に押します。これが<b>吹きおろし</b> <i>w</i> です。すると各断面が出会う<b>局所の相対風</b>は、<b>誘導角</b> α<sub><i>i</i></sub> ≈ <i>w</i>/<i>V</i><sub>∞</sub> だけ下向きに傾き、有効な迎角が小さくなります。</p>
      <div class="eq">${tex(String.raw`\alpha_\text{eff} = \alpha - \alpha_i`)}</div>
      <p>揚力はその局所の風に垂直なので、α<sub><i>i</i></sub> だけ後ろに傾きます。主流に対して測ると、後ろ向きの成分ができます。これが<b>誘導抗力</b>で、翼がスパンの有限な長さで揚力を出すから生じる抗力です。</p>
      <div class="eq">${tex(String.raw`D_i \approx L\,\alpha_i, \qquad C_{D,i} = \frac{C_L^2}{\pi e\, AR}`)}</div>
      <p>重さ ${f(F.W / 1000, 0)} kN の飛行機が、${M.RECT.b} m × ${M.RECT.c} m の翼で ${F.V} m/s(海面)で飛ぶと、<i>C<sub>L</sub></i> = ${f(F.CL, 3)} です。誘導角は約 ${f(F.ai / M.DEG, 2)}°、吹きおろしは約 ${f(F.w, 1)} m/s、誘導抗力は ${f(F.Di, 0)} N になります。</p>
      <p class="hintline">一つの断面の側面図です。角度は実際の5倍に大きく描いています。</p>
`,
    cam: { target: at('downwash', -1.0, 1.9), az: 0, el: 4, dist: 14 }, lit: 'downwash', scene: 'downwash', look: {},
    fig: "吹きおろしで後ろに傾いた揚力",
  },
  {
    kicker: '4.2', title: "スパンに沿った揚力", sub: "楕円分布という理想",
    body: `
      <p class="lede">揚力は両方の翼端でゼロになり、中央で最大になります。揚力がスパンに沿ってどう分かれるかで吹きおろしが決まり、吹きおろしが誘導抗力を決めます。</p>
      <p>プラントルは、スパンと揚力が決まっているとき、揚力が<b>楕円状</b>に分布すると誘導抗力が最小になることを示しました。このとき吹きおろしはスパン全体で一定で、次のようになります。</p>
      <div class="eq">${tex(String.raw`\alpha_i = \frac{C_L}{\pi AR}, \qquad C_{D,i} = \frac{C_L^2}{\pi AR}\quad (e = 1)`)}</div>
      <p>ねじりのない楕円の平面形の翼が、これを満たします。ほかの形では<b>スパン効率</b> <i>e</i> &lt; 1 になります。スパンと面積が同じこの二つの翼について、揚力線理論で解くと次のとおりです。</p>
      <table class="data">
        <tr><th>平面形</th><th><i>e</i></th><th>α − α<sub>L0</sub> = ${f(M.ALPHA / M.DEG, 0)}° での <i>C<sub>L</sub></i></th></tr>
        <tr><td>楕円</td><td>${f(M.ell.e, 3)}</td><td>${f(M.ell.CL, 3)}</td></tr>
        <tr><td>矩形、<i>AR</i> ${f(M.rect.AR, 2)}</td><td>${f(M.rect.e, 3)}</td><td>${f(M.rect.CL, 3)}</td></tr>
      </table>
      <p>矩形でも損失は小さく、翼にテーパーをつけると、楕円のほぼ全部の利点が得られ、しかもずっとつくりやすくなります。</p>
      <p class="hintline">赤い棒: 単位スパンあたりの揚力。青い矢印: 吹きおろしで、楕円翼の下でも見られ、矩形翼の翼端で最も強くなります。</p>
`,
    cam: { target: at('distribution', 0, 1.9), az: -10, el: 24, dist: 18 }, lit: 'distribution', scene: 'distribution', look: {},
    fig: "楕円翼と矩形翼",
  },
  {
    kicker: '4.3', title: "アスペクト比", sub: "細長い翼",
    body: `
      <p class="lede"><b>アスペクト比</b>は、翼がどれだけ細長いかを表す量で、スパンの2乗を面積で割ったものです。</p>
      <div class="eq">${tex(String.raw`AR = \frac{b^2}{S}`)}</div>
      <p>誘導抗力は 1/<i>AR</i> に比例します。同じ揚力をより長いスパンに分けると、より多くの空気をよりゆるやかに押し下げるからです。面積が同じ ${f(M.rect.S, 0)} m² の二つの矩形翼を比べます。</p>
      <table class="data">
        <tr><th></th><th><i>AR</i></th><th><i>e</i></th><th>${F.V} m/s、${f(F.W / 1000, 0)} kN での <i>D<sub>i</sub></i></th></tr>
        <tr><td>${M.RECT.b} m × ${M.RECT.c} m</td><td>${f(M.rect.AR, 2)}</td><td>${f(M.rect.e, 3)}</td><td>${f(F.Di, 0)} N</td></tr>
        <tr><td>${M.GLIDER.b} m × ${M.GLIDER.c} m</td><td>${f(M.glider.AR, 0)}</td><td>${f(M.glider.e, 3)}</td><td>${f(F.DiG, 0)} N</td></tr>
      </table>
      <p>高性能グライダーのアスペクト比が 20 以上もあるのは、そのためです。また、誘導抗力が低速で最も重要になるのは、<i>C<sub>L</sub></i> が大きいからです。ウィングレットは、スパンを延ばさずに、同じ効果の一部を取り戻します。</p>
`,
    cam: { target: at('aspect', 0.5, 2.3), az: -4, el: 5, dist: 22 }, lit: 'aspect', scene: 'aspect', look: {},
    fig: "面積は同じで、アスペクト比が違う",
  },
  {
    kicker: '4.4', title: "有限翼の揚力傾斜", sub: "翼の揚力は、その翼型より小さい",
    body: `
      <p class="lede">吹きおろしが迎角の一部を食ってしまうので、有限翼は、同じ揚力を得るのに、その翼型より大きな迎角が必要です。揚力傾斜 <i>a</i> は、翼型の <i>a</i><sub>0</sub> より小さくなります。</p>
      <div class="eq">${tex(String.raw`a = \frac{a_0}{1 + \dfrac{a_0}{\pi e\, AR}}`)}</div>
      <p><i>AR</i> が ${f(M.RECT.b / M.RECT.c, 2)} の楕円翼では、1 ラジアンあたり ${f(M.slopeFormula(6.25), 2)} で、2π = ${f(M.A0, 2)} より小さくなります。矩形翼の揚力線理論では、次のとおりです。</p>
      <table class="data">
        <tr><th><i>AR</i></th><th><i>a</i>(1 ラジアンあたり)</th><th>1 度あたり</th></tr>
        ${M.SLOPES.map(s => `<tr><td>${s.AR}</td><td>${f(s.ll, 2)}</td><td>${f(s.ll * M.DEG, 4)}</td></tr>`).join('')}
        <tr><td>∞(翼型)</td><td>${f(M.A0, 2)}</td><td>${f(M.A0 * M.DEG, 4)}</td></tr>
      </table>
      <p>アスペクト比の小さな翼(戦闘機や全翼機)は、揚力を得るのに大きな迎角が必要です。旅客機やグライダーは、翼型の傾きに近くなります。</p>
`,
    cam: { target: at('slope', 0.35, 2.3), az: -4, el: 4, dist: 14.5 }, lit: 'slope', scene: 'slope', look: {},
    fig: "有限翼の揚力傾斜",
  },
];

export const PLATES = {
  vortex: { text: `翼の下の圧力は、上より高くなっています。各翼端で、空気は下から上へ回り込みます。翼の後ろでは、この回り込みが巻き上がって、逆向きに回る二つの渦になり、流れ去りながらゆっくり沈んでいきます。`,
    facts: () => [["回転、後ろから見たところ", "各翼端の外側で上向き、内側で下向き"], ["渦が運ぶもの", "翼の循環が、後流へ"], ["渦のもたらす損失", "誘導抗力"]] },
  downwash: { text: `主流に吹きおろしを加えたものが、各断面が実際に受ける風です。揚力はそれに垂直なので後ろに傾き、その後ろ向きの成分が誘導抗力です。`,
    facts: () => [['C_L', f(F.CL, 3)], ["α_i ≈ C_L/(π AR)", `${f(F.ai / M.DEG, 2)}°`], ["吹きおろし w", `${f(F.w, 2)} m/s`], ['C_D,i', f(F.CDi, 5)], ['D_i', `${f(F.Di, 0)} N`]] },
  distribution: { text: `揚力線理論は、翼を、強さ Γ がスパンに沿って変わる渦で置きかえます。Γ が変わるたびに後流渦が放出され、それらが合わさって吹きおろしをつくります。Γ が楕円分布なら、吹きおろしはどこでも同じになります。`,
    facts: () => [["楕円翼: e", f(M.ell.e, 4)], ["矩形翼: e", f(M.rect.e, 4)], ["矩形翼: 翼端と中央での吹きおろしの比", f(M.rect.w(M.RECT.b / 2 * 0.98) / M.rect.w(0), 2)], ["スパンも面積も同じ", `${M.RECT.b} m、${f(M.rect.S, 0)} m²`]] },
  aspect: { text: `どちらの曲線も放物線 C_L²/(π e AR) で、長い翼のほうは傾きが約四分の一です。軽飛行機は C_L ≈ ${f(F.CL, 2)} で飛びます。速度を落としたり旋回したりすると、C_L が増え、誘導抗力も急に増えます。`,
    facts: s => { const CL = M.arCL(s.c); return [['C_L', f(CL, 3)], [`C_D,i、AR ${f(M.rect.AR, 2)}`, f(M.cdi(CL, M.rect.e, M.rect.AR), 5)], [`C_D,i、AR ${f(M.glider.AR, 0)}`, f(M.cdi(CL, M.glider.e, M.glider.AR), 5)]]; } },
  slope: { text: `各直線は、揚力線理論から求めた矩形翼の C_L と迎角の関係です。赤い点は AR 6.25 の直線の上を動き、灰色の線は翼型そのものです。`,
    facts: s => { const a = M.slopeA(s.c), ll = M.SLOPES.find(x => x.AR === 6.25).ll; return [["α − α_L0", `${f(a / M.DEG, 1)}°`], ["翼の C_L(AR 6.25)", f(ll * a, 3)], ["翼型の c_l", f(M.A0 * a, 3)]]; } },
};
