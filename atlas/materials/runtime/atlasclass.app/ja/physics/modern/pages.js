// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);           // the same, for inside tex
// scientific notation: HTML, and the same inside tex
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const nuc = (A, Z, s) => `<sup>${A}</sup><sub>${Z}</sub>${s}`;
const L = M.LEVELS;

export const PAGES = [
  {
    kicker: "第19章", title: "現代物理", sub: "光子、原子、原子核",
    body: `
      <p class="lede">1900年ごろ、光と原子は、波と粒子の物理が予想した通りにはふるまわなくなりました。光は、エネルギーのかたまりとなって届くことがわかりました。原子の中の電子は、決まった準位にしか存在できないことがわかりました。原子核は、ランダムな瞬間に壊れることがわかりました。</p>
      <p>図では、水素原子の電子が準位3から準位2へ落ちます。電子は ${f(M.dE(3, 2), 2)} eV を失い、そのエネルギーは波長 ${f(M.lamOf(M.dE(3, 2)), 0)} nm の光子1個として放たれます。赤い光です。宇宙のどこにある水素原子も、まったく同じこの色を出します。天文学者はこれを手がかりに、星の中の水素を見つけます。</p>
      <p>この章では、この考えを光から原子核までたどります。光子と物質波、原子のエネルギー準位とそれがつくるスペクトル、熱い物体の輝き、金属から電子をたたき出す光、電子に当たってはね返る光子、そして、分裂・融合・崩壊するときにエネルギーを放出する原子核そのものです。</p>`,
    cam: { target: [ST.spec + 0.1, -1.0, 0], az: 10, el: 6, dist: 30 }, lit: 'emitted', look: {}, scene: 'spec',
    fig: "電子が1つ準位を落ちる",
  },
  {
    kicker: '19.1', title: "量子論と波と粒子の二重性", sub: "光は光子として届き、物質には波長がある",
    body: `
      <p class="lede">光は波で、回折や干渉をします。しかし、吸収されるときも放出されるときも、かたまりになっています。このかたまりを<b>光子</b>といいます。光子には質量も電荷もなく、振動数で決まるエネルギーをもちます。</p>
      <div class="eq">${tex(String.raw`E = hf = \frac{hc}{\lambda}`)}</div>
      <p><i>h</i> はプランク定数で、${sci(M.H)} J·s、または ${sci(M.H_EV)} eV·s です。eV と nm で表すと <i>hc</i> = ${M.HC} eV·nm となり、光子のエネルギーをすばやく求められます。</p>
      <p><b>例。</b>波長 ${M.PH.lam} nm の緑色の光です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f &= \frac{c}{\lambda} = ${ts(M.PH_F)}\ \text{Hz} \\ E &= hf = ${M.PH_E.toFixed(2)}\ \text{eV}\end{aligned}`)}</div>
      <p><i>hc</i>/λ = ${M.HC}/${M.PH.lam} からも同じ値になります。ガラス中（<i>n</i> = ${M.PH.n.toFixed(2)}）では、光子は <i>c</i>/<i>n</i> = ${sci(M.PH_V)} m/s に遅くなり、波長は ${f(M.PH_LAMG, 0)} nm に縮みますが、振動数は変わらないので、エネルギーも同じままです。</p>
      <p>光子は運動量 <i>p</i> = <i>h</i>/λ ももっています。ド・ブロイはこれを逆向きに考えました。運動量 <i>p</i> をもつ粒子はどれも、次の波長をもちます。</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{p}`)}</div>
      <p>速さ ${sci(M.EL.v)} m/s の電子では <i>p</i> = ${sci(M.EL_P)} kg·m/s、λ = ${sci(M.EL_LAM)} m で、結晶中の原子の間隔ほどです。そのため、結晶は電子を回折します。野球のボール（${M.BALL.m} kg、${f(M.BALL.v, 0)} m/s）では λ = ${sci(M.BALL_LAM)} m で、小さすぎて見ることはできません。</p>
      <p>電子を1つずつ2つのスリットに向けて撃つと、1つ1つは粒子のように1点に届きます。ところが、その点が積み重なると明暗の縞ができ、2つのスリットを通る波が干渉する位置とぴったり一致します。どちらか一方の描像だけでは、全体の真実にはなりません。これが<b>波と粒子の二重性</b>です。量子論はさらに、原子に捕らえられた電子のような束縛された系のエネルギーは、決まった値しかとれないと述べています。</p>`,
    cam: { target: [ST.dual - 0.3, 0.3, 0], az: 4, el: 6, dist: 30 }, lit: 'screen', look: {}, scene: 'dual',
    fig: "電子が1つずつ干渉縞をつくる",
  },
  {
    kicker: '19.2', title: "原子構造のボーア模型", sub: "波長がちょうど整数個収まる軌道",
    body: `
      <p class="lede">原子は、陽子と中性子でできた小さく密度の高い原子核のまわりに電子がある構造です。原子核は <sup><i>A</i></sup><sub><i>Z</i></sub>X と書きます。<i>Z</i> は陽子の数（どの元素か）、<i>A</i> は陽子と中性子の数の和です。同じ元素の同位体は、<i>Z</i> が同じで <i>A</i> が異なります。電子の数が陽子より多い、または少ない原子はイオンです。</p>
      <p>ボーアの水素模型では、電子は陽子のまわりを円運動し、それを保つのがクーロン力です。</p>
      <div class="eq">${tex(String.raw`\frac{k e^2}{r^2} = \frac{m v^2}{r}`)}</div>
      <p>許される円は一部だけです。円周が電子のド・ブロイ波長のちょうど整数倍になる円で、電子の波が自分自身とつながって定常波になります。</p>
      <div class="eq">${tex(String.raw`2\pi r = n\lambda, \quad n = 1, 2, 3, \dots`)}</div>
      <p><b>例。</b>最小の軌道の半径は <i>r</i> = ${sci(M.R1)} m です。力の式を速さについて解き、そこから波長を求めます。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v &= \sqrt{\frac{k e^2}{m r}} = ${ts(M.bohrV(1))}\ \text{m/s} \\ \lambda &= \frac{h}{mv} = ${ts(M.bohrLam(1))}\ \text{m} \\ 2\pi r &= ${ts(2 * Math.PI * M.R1)}\ \text{m}\end{aligned}`)}</div>
      <p>円周は波長1個分で、これが <i>n</i> = 1 の軌道です。次の軌道は半径が4倍、9倍で、波長2個分、3個分が収まります。</p>
      <p>許された軌道にはそれぞれ固有のエネルギーがあります。水素の場合は次の通りです。</p>
      <table class="data">
        <tr><th><i>n</i></th>${L.map((_, i) => `<td>${i + 1}</td>`).join('')}<td>∞</td></tr>
        <tr><th><i>E</i> (eV)</th>${L.map(e => `<td>${f(e, 2)}</td>`).join('')}<td>0</td></tr>
      </table>
      <p>電子が束縛されているので、エネルギーは負です。0 は、電子が原子からちょうど自由になった状態です。この模型はここでは準位のためだけに使っており、軌道の形については何も語りません。</p>`,
    cam: { target: [ST.bohr - 0.6, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'orbit', look: {}, scene: 'bohr',
    fig: "波長1個、2個、3個分が収まる軌道",
  },
  {
    kicker: '19.3', title: "発光スペクトルと吸収スペクトル", sub: "準位間の1回の遷移につき光子1個",
    body: `
      <p class="lede">原子の中の電子は、準位の間のエネルギーをちょうど得るか失うかしたときにだけ、準位を変えられます。光でそれが起こるとき、そのエネルギーを運ぶのは光子1個です。</p>
      <div class="eq">${tex(String.raw`hf = \frac{hc}{\lambda} = \Delta E = |E_\text{upper} - E_\text{lower}|`)}</div>
      <p><b>エネルギー準位図</b>は、各準位をそのエネルギーの位置の段として描きます。1段下がると光子を<b>放出</b>し、1段上がると光子を<b>吸収</b>します。吸収されるのは、エネルギーが準位の差に合う光子だけです。ほかの光子はそのまま通り抜けます。</p>
      <p><b>例。</b>図では、水素原子が電子を準位2に置いた状態から始まります。</p>
      <table class="data">
        <tr><th>遷移</th><th>Δ<i>E</i> (eV)</th><th>λ = ${M.HC}/Δ<i>E</i> (nm)</th><th></th></tr>
        ${M.SPEC_STEPS.map(([a, b]) => `<tr><td>${a} → ${b}</td><td>${f(M.dE(a, b), 2)}</td><td>${f(M.lamOf(M.dE(a, b)), 0)}</td><td>${b > a ? "吸収、青緑" : M.lamOf(M.dE(a, b)) > 700 ? "放出、赤外線" : "放出、赤"}</td></tr>`).join('')}
      </table>
      <p>取り込んだエネルギー ${f(M.dE(2, 4), 2)} eV は、2回の遷移で放出したエネルギー ${f(M.dE(4, 3), 2)} + ${f(M.dE(3, 2), 2)} に等しくなります。</p>
      <p>1つの元素の高温の気体は、その元素固有の遷移の波長でだけ光を出します。これが明るい線からなる<b>発光スペクトル</b>です。同じ元素の低温の気体に白色光を通すと、まさにそれらの波長が失われます。これが連続した帯の上に暗い線が入る<b>吸収スペクトル</b>です。元素ごとに準位の組が異なるので、線を見ればどの元素かわかります。</p>
      <p>電子を完全に取り除くのに必要なエネルギーが<b>イオン化エネルギー</b>です。基底状態からが最大で、水素では <i>n</i> = 1 から ${f(M.IONIZE, 1)} eV、<i>n</i> = 2 からだとわずか ${f(-L[1], 2)} eV です。</p>`,
    cam: { target: [ST.spec + 0.1, -1.0, 0], az: 0, el: 4, dist: 30 }, lit: 'levels', look: {}, scene: 'spec',
    fig: "光子1個を吸収して、2個を放出する",
  },
  {
    kicker: '19.4', title: "黒体放射", sub: "熱い物体の輝きは温度だけで決まる",
    body: `
      <p class="lede"><b>黒体</b>は、当たった放射をすべて吸収します。加熱すると連続スペクトルで光り、その形は物質の種類ではなく温度だけで決まります。星、電球のフィラメント、あなたの皮膚は、どれも黒体にほぼ近いものです。</p>
      <p>温度が上がると、黒体はどの波長でも放射が増え、ピークは短い波長へ移ります。熱した鉄の棒が、鈍い赤、オレンジ、白へと変わっていくのはそのためです。<b>ウィーンの法則</b>はピークの位置を与えます。</p>
      <div class="eq">${tex(String.raw`\lambda_\text{max} = \frac{b}{T}, \quad b = 2.90\times 10^{-3}\ \text{m}\cdot\text{K}`)}</div>
      <table class="data">
        <tr><th></th><th><i>T</i> (K)</th><th>λ<sub>max</sub></th></tr>
        <tr><td>太陽の表面</td><td>${M.SUN.T}</td><td>${f(M.SUN_LAM, 0)} nm、可視光</td></tr>
        <tr><td>電球のフィラメント</td><td>${M.LAMP.T}</td><td>${f(M.LAMP_LAM, 0)} nm、赤外線</td></tr>
        <tr><td>人</td><td>${M.BODY.T}</td><td>${f(M.BODY_LAM, 2)} μm、赤外線</td></tr>
      </table>
      <p>放射される全パワー、つまり曲線の下の面積に表面積をかけたものは、温度の4乗に比例して増えます（<b>ステファン・ボルツマン</b>）。</p>
      <div class="eq">${tex(String.raw`P = A\sigma T^4, \quad \sigma = 5.67\times 10^{-8}\ \text{W/(m}^2\cdot\text{K}^4)`)}</div>
      <p><b>例。</b>半径 ${sci(M.SUN.R)} m、${M.SUN.T} K の球である太陽です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= 4\pi R^2 = ${ts(M.SUN_A)}\ \text{m}^2 \\ \sigma T^4 &= ${ts(M.SUN_FLUX)}\ \text{W/m}^2 \\ P &= A\sigma T^4 = ${ts(M.SUN_P)}\ \text{W}\end{aligned}`)}</div>
      <p>温度を2倍にすると、パワーは 2<sup>4</sup> = 16 倍になります。波の理論は、黒体が短い波長で際限なく放射すると予測しました。プランクは、エネルギーが <i>hf</i> のかたまりで放出されると仮定して曲線を正しく説明しました。これが量子論の第一歩です。</p>`,
    cam: { target: [ST.bb, 0.2, 0], az: 0, el: 4, dist: 29 }, lit: 'peak', look: {}, scene: 'bb',
    fig: "熱いほど明るく、青くなる",
  },
  {
    kicker: '19.5', title: "光電効果", sub: "光子1個が電子1個を解放する",
    body: `
      <p class="lede">きれいな金属に光を当てると、電子をたたき出せることがあります。そのようすは、光を波と考えるだけでは説明できません。</p>
      <p><b>限界振動数</b>より低いと、どんなに明るい光でも電子は出てきません。それより高いと、暗い光でもすぐに出てきます。電子の最大運動エネルギーは明るさではなく振動数で決まります。光を明るくすると、電子の数は増えますが、速くはなりません。</p>
      <p>アインシュタインの説明はこうです。光子は1個あたりのエネルギー <i>hf</i> をすべて1個の電子に与えます。電子を取り出すのには、少なくとも金属の<b>仕事関数</b> φ が必要で、残りが運動エネルギーになります。</p>
      <div class="eq">${tex(String.raw`K_\text{max} = hf - \phi`)}</div>
      <p><b>例。</b>仕事関数が φ = ${f(M.PE.phi, 2)} eV の金属です。その限界と、${M.PE.lamA} nm の光および ${M.PE.lamB} nm の光を当てたときのようすを調べます。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f_0 &= \frac{\phi}{h} = ${ts(M.PE_F0)}\ \text{Hz} \\ E_{${M.PE.lamA}} &= \frac{${M.HC}}{${M.PE.lamA}} = ${M.PE_EA.toFixed(2)}\ \text{eV} \\ K_\text{max} &= ${M.PE_EA.toFixed(2)} - ${M.PE.phi.toFixed(2)} = ${M.PE_KA.toFixed(2)}\ \text{eV} \\ E_{${M.PE.lamB}} &= \frac{${M.HC}}{${M.PE.lamB}} = ${M.PE_EB.toFixed(2)}\ \text{eV} < \phi\end{aligned}`)}</div>
      <p>${M.PE.lamB} nm の光子は、どれだけ明るくても電子を取り出せません。電子が出る最長の波長は ${M.HC}/${f(M.PE.phi, 2)} = ${f(M.PE_LAM0, 0)} nm です。</p>
      <p><i>K</i><sub>max</sub> を測るには、電子を押し戻す向きに電極間へ電圧をかけ、電流がちょうど止まるまで上げていきます。この<b>阻止電圧</b>では、いちばん速い電子まで押し戻されます。<i>e</i>Δ<i>V</i><sub>s</sub> = <i>K</i><sub>max</sub> なので、${M.PE.lamA} nm では Δ<i>V</i><sub>s</sub> = ${f(M.PE_VS, 2)} V です。</p>
      <p><i>K</i><sub>max</sub> を <i>f</i> に対してグラフにすると、傾き <i>h</i> の直線になり、これはどの金属でも同じです。直線は限界振動数 <i>f</i><sub>0</sub> で <i>f</i> 軸と交わり、手前へ延ばすと <i>K</i> 軸と −φ で交わります。</p>`,
    cam: { target: [ST.photo + 0.5, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'kgraph', look: {}, scene: 'photo',
    fig: "限界以下では電子が出ない",
  },
  {
    kicker: '19.6', title: "コンプトン散乱", sub: "光子が電子ではね返される",
    body: `
      <p class="lede">固体の中の電子に散乱されたX線は、入射したときより長い波長で出てきます。大きく曲げられるほど、波長はより長くなります。波なら、自分の波長のまま散乱するはずです。衝突してエネルギーを失う粒子は、そうなりません。</p>
      <p>コンプトンは、これを光子と静止した自由電子の衝突と考え、エネルギーと運動量の両方が保存されるとして、光子について <i>E</i> = <i>hf</i> と <i>p</i> = <i>h</i>/λ を使いました。散乱された光子はエネルギーが小さくなり、そのぶん波長が次の値だけ長くなります。</p>
      <div class="eq">${tex(String.raw`\Delta\lambda = \frac{h}{m_e c}(1 - \cos\theta)`)}</div>
      <p>θ は光子の進行方向が曲がった角度です。<i>h</i>/(<i>m</i><sub>e</sub><i>c</i>) = ${sci(M.H / (M.ME * M.C))} m なので、波長のずれが問題になるのは、波長の短いX線とガンマ線だけです。</p>
      <p><b>例。</b>波長 ${f(M.CO.lam, 4)} nm のX線光子が θ = ${M.CO.th}° に散乱されます。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta\lambda &= \frac{h}{m_e c}(1 - \cos ${M.CO.th}^\circ) \\ &= ${f(M.CO_SHIFT, 5)}\ \text{nm} \\ \lambda' &= ${f(M.CO.lam, 4)} + ${f(M.CO_SHIFT, 5)} = ${f(M.CO_LAM2, 5)}\ \text{nm} \\ E &= ${M.HC}/${f(M.CO.lam, 4)} = ${f(M.CO_E0, 0)}\ \text{keV} \\ E' &= ${M.HC}/${f(M.CO_LAM2, 5)} = ${f(M.CO_E2, 1)}\ \text{keV}\end{aligned}`)}</div>
      <p>電子は、光子が失った ${f(M.CO_KE, 1)} keV を受けて反跳します。運動量はベクトルで、どちらの軸でも保存されます。光子は <i>x</i> 方向に <i>p</i> = <i>h</i>/λ = ${sci(M.CO_P0)} kg·m/s で入り、<i>y</i> 方向に <i>h</i>/λ′ = ${sci(M.CO_P2)} kg·m/s で出ていくので、電子がもつ運動量は（kg·m/s で）次のようになります。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}p_x &= ${ts(M.CO_P0)} \\ p_y &= -${ts(M.CO_P2)} \\ p_e &= \sqrt{p_x^2 + p_y^2} = ${ts(M.CO_PE)} \\ \phi &= \tan^{-1}\frac{|p_y|}{p_x} = ${f(M.CO_PHI, 1)}^\circ\end{aligned}`)}</div>
      <p>電子は <i>x</i> 軸の ${f(M.CO_PHI, 1)}° 下向きに飛びます。運動量の図では、光子の入射前の運動量は、散乱後の光子の運動量と電子の運動量を、矢印の先から根元へつないだものに等しくなります。</p>`,
    cam: { target: [ST.comp + 0.6, 0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'pdiag', look: {}, scene: 'comp',
    fig: "2次元での運動量保存",
  },
  {
    kicker: '19.7', title: "核分裂と核融合", sub: "失われた質量がエネルギーになる",
    body: `
      <p class="lede">原子核の中の陽子は互いに反発し合いますが、原子核はまとまっています。それを保つのが<b>強い力</b>で、すべての核子を近くの核子に引きつけます。核反応は核子を組み替えますが、核子数、電荷、運動量、エネルギーは保たれます。ここで質量はエネルギーとして数えます。</p>
      <div class="eq">${tex(String.raw`E = mc^2, \quad 1\ \text{u} = 931\ \text{MeV}/c^2`)}</div>
      <p>生成物の質量が反応物より小さければ、失われた質量がエネルギーになり、生成物の運動エネルギーや光子として運び去られます。</p>
      <p><b>核融合</b>は軽い原子核を結びつけます。重水素と三重水素が融合して、ヘリウムと中性子ができます。</p>
      <table class="data">
        <tr><th>反応前 (u)</th><td><sup>2</sup>H ${M.MU.H2}</td><td><sup>3</sup>H ${M.MU.H3}</td><td>${M.FU_IN.toFixed(6)}</td></tr>
        <tr><th>反応後 (u)</th><td><sup>4</sup>He ${M.MU.He4}</td><td>n ${M.MU.n}</td><td>${M.FU_OUT.toFixed(6)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta m &= ${M.FU_IN.toFixed(6)} - ${M.FU_OUT.toFixed(6)} \\ &= ${M.FU_DM.toFixed(6)}\ \text{u} \\ E &= (${M.FU_DM.toFixed(6)})(931) \\ &= ${M.FU_E.toFixed(1)}\ \text{MeV}\end{aligned}`)}</div>
      <p>2つの生成物は、大きさが等しく向きが反対の運動量で飛び去るので、軽い中性子がエネルギーの大部分、${M.FU_KN.toFixed(1)} MeV を受け取り、ヘリウムは ${M.FU_KHE.toFixed(1)} MeV を受け取ります。</p>
      <p><b>核分裂</b>は重い原子核を分けます。ウラン235が遅い中性子を吸収すると、分裂することがあります。</p>
      <div class="eq">${tex(String.raw`\text{n} + {}^{235}_{92}\text{U} \rightarrow {}^{141}_{56}\text{Ba} + {}^{92}_{36}\text{Kr} + 3\,\text{n}`)}</div>
      <p>核子数（236）と電荷（92）は釣り合っています。質量（${M.MU.U235}、${M.MU.Ba141}、${M.MU.Kr92} u）からは Δ<i>m</i> = ${M.FI_DM.toFixed(6)} u、つまり原子核1個あたり ${f(M.FI_E, 0)} MeV（${sci(M.FI_J)} J）が生じます。ここのように粒子が原子核に当たって起こる核分裂を<b>誘導</b>核分裂、不安定な原子核が自分で分裂するものを<b>自発</b>核分裂といいます。3個の中性子は、さらに別の原子核を分裂させることができます。</p>`,
    cam: { target: [ST.nuc - 0.2, -0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'massbar', look: {}, scene: 'nuc',
    fig: "原子核が分裂し、2つの原子核が融合する",
  },
  {
    kicker: '19.8', title: "原子核の崩壊と半減期", sub: "1個の原子核ではランダム、多数では予測できる",
    body: `
      <p class="lede">不安定な原子核は、外から力を加えなくても、ひとりでに別の1つ以上の原子核に変わったり、同じ原子核の低いエネルギー準位に移ったりします。これが<b>放射性崩壊</b>です。</p>
      <p>ある1個の原子核がいつ崩壊するかは予測できません。同位体のどの原子核も、年齢に関係なく、1秒ごとに同じ確率で崩壊します。原子核が多数あると、この確率によって、残る数は予測できる形で減っていきます。<b>半減期</b> <i>t</i><sub>½</sub> は、その半分が崩壊するまでの時間です。</p>
      <div class="eq">${tex(String.raw`N = N_0 e^{-\lambda t}, \quad \lambda = \frac{\ln 2}{t_{1/2}}`)}</div>
      <p>λ は<b>崩壊定数</b>です。半減期ごとに残る数は半分になるので、同じ法則を <i>N</i> = <i>N</i><sub>0</sub>(½)<sup><i>t</i>/<i>t</i><sub>½</sub></sup> とも書けます。</p>
      <p><b>例。</b>架空の同位体で <i>t</i><sub>½</sub> = ${f(M.DEC.half)} h、試料は最初 ${sci(M.EX.N0, 1)} 個の原子核があります。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{0.693}{${f(M.DEC.half)}\ \text{h}} = ${M.DEC_L.toFixed(4)}\ \text{h}^{-1} \\ N(${f(M.EX.t)}\ \text{h}) &= ${ts(M.EX.N0, 1)}\,(\tfrac12)^{3} \\ &= ${ts(M.EX_N, 1)} \\ N(${f(M.EX.t2)}\ \text{h}) &= ${ts(M.EX.N0, 1)}\,e^{-${(M.DEC_L * M.EX.t2).toFixed(3)}} \\ &= ${ts(M.EX_N2)}\end{aligned}`)}</div>
      <p>${f(M.EX.t)} h は半減期3回分なので、8分の1が残ります。${f(M.EX.t2)} h は半減期の整数倍ではないので、指数関数が必要です。</p>
      <p>図は ${M.DEC.N0} 個の原子核を追っています。半減期が1回たつと ${M.decCount(M.DEC.half)} 個が残り、ちょうど ${M.DEC.N0 / 2} 個にはなりません。原子核が少ないと、偶然のばらつきが現れます。実際の試料のように何十億個もあれば、曲線にほぼぴったり従います。半減期は、1秒に満たないものから何十億年のものまであります。</p>`,
    cam: { target: [ST.dec, 0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'ncurve', look: {}, scene: 'dec',
    fig: "半減期ごとに半分が残る",
  },
  {
    kicker: '19.9', title: "放射性崩壊の種類", sub: "アルファ、ベータ、ガンマ",
    body: `
      <p class="lede">原子核がどのように崩壊するかは、同位体によって決まります。どの崩壊でも、核子数と電荷は崩壊の前後で同じです。</p>
      <p><b>アルファ崩壊。</b>原子核がアルファ粒子、つまりヘリウム4の原子核（陽子2個と中性子2個）を放出します。<i>A</i> は4、<i>Z</i> は2減ります。</p>
      <div class="eq">${tex(String.raw`{}^{238}_{92}\text{U} \rightarrow {}^{234}_{90}\text{Th} + {}^{4}_{2}\text{He}`)}</div>
      <p><b>ベータマイナス崩壊。</b>原子核の中の中性子が陽子になり、電子と反ニュートリノを放出します。<i>A</i> は変わらず、<i>Z</i> は1増えます。</p>
      <div class="eq">${tex(String.raw`{}^{14}_{6}\text{C} \rightarrow {}^{14}_{7}\text{N} + {}^{0}_{-1}e + \bar{\nu}`)}</div>
      <p><b>ベータプラス崩壊。</b>陽子が中性子になり、<b>陽電子</b>（電子の反粒子で、質量は同じ、電荷は +<i>e</i>）とニュートリノを放出します。<i>Z</i> は1減ります。</p>
      <div class="eq">${tex(String.raw`{}^{22}_{11}\text{Na} \rightarrow {}^{22}_{10}\text{Ne} + {}^{0}_{+1}e + \nu`)}</div>
      <p><b>ガンマ崩壊。</b>アルファ崩壊やベータ崩壊のあとに励起状態で残った原子核が、低い準位に落ちて高エネルギーの光子を放出します。<i>A</i> も <i>Z</i> も変わりません。</p>
      <div class="eq">${tex(String.raw`{}^{60}_{28}\text{Ni}^{*} \rightarrow {}^{60}_{28}\text{Ni} + \gamma`)}</div>
      <p>ニュートリノは電荷をもたず、質量もほとんどなく、物質とほとんど相互作用しません。ベータ崩壊では、エネルギーの一部を持ち去り、<b>レプトン数</b>の釣り合いも保ちます。電子または陽電子とそのニュートリノは、+1 と −1 として数えます。</p>
      <table class="data">
        <tr><th>崩壊</th><th>放出されるもの</th><th>Δ<i>A</i></th><th>Δ<i>Z</i></th></tr>
        <tr><td>α</td><td>${nuc(4, 2, "He")}</td><td>−4</td><td>−2</td></tr>
        <tr><td>β<sup>−</sup></td><td>e<sup>−</sup> と反ニュートリノ</td><td>0</td><td>+1</td></tr>
        <tr><td>β<sup>+</sup></td><td>e<sup>+</sup> とニュートリノ</td><td>0</td><td>−1</td></tr>
        <tr><td>γ</td><td>光子</td><td>0</td><td>0</td></tr>
      </table>`,
    cam: { target: [ST.types, -0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'betam', look: {}, scene: 'types',
    fig: "アルファ、ベータマイナス、ベータプラス、ガンマ",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const nm = x => `${x.toFixed(0)} nm`, eV = (x, n = 2) => `${f(x, n)} eV`;
const ab = k => { const s = M.sums(k); return [['nucleons', `${s.A[0]} → ${s.A[1]}`], ['charge', `${s.Z[0]} → ${s.Z[1]}`]]; };
export const PLATES = {
  photon: { text: `緑色の光の光子、${M.PH.lam} nm。光をどう広げても弱めても、吸収は光子1個ずつで、どれも同じエネルギーです。`, facts: () => [["E = hc/λ", eV(M.PH_E)], ['f', `${sci(M.PH_F)} Hz`], ["p = h/λ", `${sci(M.PH_P)} kg·m/s`]] },
  slits: { text: "2つの細いスリット。電子は両方のスリットから広がる波として通り抜け、スクリーン上の1点で見つかります。", facts: () => [["電子の λ", `${sci(M.EL_LAM)} m`], ['at', `${sci(M.EL.v)} m/s`]] },
  screen: { text: "スクリーンを正面から見たところ。点1つが電子1個の到着です。1個ずつではランダムに見えますが、全体では波がつくるはずの縞になります。", facts: s => [["ここまでの電子", `${M.dualN(s.c)}`]] },
  nucleus: { text: "水素の原子核、陽子1個。クーロン力で電子を引きとめています。", facts: () => [['charge', '+e'], ["n = 1 での力", `${sci(M.BOHR_F1)} N`]] },
  orbit: { text: "許される軌道。円周に電子の波長がちょうど整数個収まるので、波が自分自身とつながります。", facts: s => { const n = M.bohrN(s.c); return [['n', `${n}`], ['radius', `${sci(M.bohrR(n))} m`], ["1周に収まる波長の数", `${n}`], ['E', eV(M.lev(n))]]; } },
  electron: { text: "電子。陽子（灰色）に向かうクーロン力が向心力となって、速度（青）の向きを曲げ続けます。", facts: s => { const n = M.bohrN(s.c); return [['speed', `${sci(M.bohrV(n))} m/s`], ["λ = h/mv", `${sci(M.bohrLam(n))} m`]]; } },
  levels: { text: "水素のエネルギー準位を、縮尺どおりに描いたもの。0 は電子がちょうど自由になった状態で、準位の間隔はそこへ近づくほど狭まります。", facts: s => [["現在の準位", `${Math.round(M.specLevel(s.c))}`], ['E', eV(M.levE(M.specLevel(s.c)))], ["n = 1 からのイオン化", eV(M.IONIZE, 1)]] },
  atomE: { text: "1つの準位にいる、または2つの準位の間を遷移している電子。", facts: s => [['E', eV(M.levE(M.specLevel(s.c)))]] },
  emitted: { text: "電子が落ちるときに放出される光子。どの光子も、2つの準位の間のエネルギーをちょうどもっています。", facts: () => [['4 → 3', `${eV(M.dE(4, 3))}, ${nm(M.lamOf(M.dE(4, 3)))}`], ['3 → 2', `${eV(M.dE(3, 2))}, ${nm(M.lamOf(M.dE(3, 2)))}`]] },
  absorbed: { text: "準位2から準位4への差に合うエネルギーの光子が、吸収されます。どの差にも合わない光子は通り抜けます。", facts: () => [['2 → 4', `${eV(M.dE(2, 4))}, ${nm(M.lamOf(M.dE(2, 4)))}`]] },
  strip: { text: "水素のスペクトルの可視部分。発光では明るい線、吸収では同じ波長が欠けた線になります。どれも準位2で終わるか、準位2から始まる遷移です。", facts: () => [3, 4, 5].map(n => [`${n} → 2`, nm(M.lamOf(M.dE(n, 2)))]) },
  planck: { text: "黒体のスペクトル。各波長で放射されるパワーです。形は温度だけで決まります。", facts: s => [['T', `${M.bbT(s.c).toFixed(0)} K`]] },
  peak: { text: "曲線のピーク、λmax = b/T。温度が上がると、短い波長へ移ります。", facts: s => [['λmax', nm(M.wien(M.bbT(s.c)) * 1e9)], ['T', `${M.bbT(s.c).toFixed(0)} K`]] },
  area: { text: "曲線の下の面積。1平方メートルあたりに放射される全パワー σT⁴ です。T の4乗に比例して増えます。", facts: s => [['σT⁴', `${(M.SIGMA * M.bbT(s.c) ** 4 / 1e6).toFixed(1)} MW/m²`]] },
  band: { text: "可視光の帯、400〜700 nm。約 4000 K より低いと、光の大部分は赤外線です。", facts: () => [] },
  metal: { text: `仕事関数 φ = ${M.PE.phi.toFixed(2)} eV のきれいな金属の表面。電子1個を取り出すのに必要な最小のエネルギーです。`, facts: () => [['φ', eV(M.PE.phi)], ["限界振動数 f₀", `${sci(M.PE_F0)} Hz`]] },
  light: { text: "光子として届く光。光子1個のエネルギーは hf です。振動数が高いほど、光子1個あたりのエネルギーが大きく、波長は短くなります。", facts: s => [['f', `${sci(M.peF(s.c))} Hz`], ['hf', eV(M.H_EV * M.peF(s.c))]] },
  pelec: { text: "光子1個につき電子1個がたたき出され、運動エネルギーは最大 hf − φ です。限界より低ければ、電子は出ません。", facts: s => { const k = M.kmax(M.peF(s.c)); return [['K_max', k > 0 ? eV(k) : "電子は出ない"]]; } },
  kgraph: { text: "K_max と振動数のグラフ。傾き h の直線で、限界振動数で f 軸と交わり、延ばすと K 軸と −φ で交わります。", facts: s => [['f', `${sci(M.peF(s.c))} Hz`], ['K_max', eV(Math.max(M.kmax(M.peF(s.c)), 0))], ['slope', `${sci(M.H_EV)} eV·s`]] },
  xray: { text: `入射するX線光子、${f(M.CO.lam, 4)} nm。`, facts: () => [['E', `${f(M.CO_E0, 0)} keV`], ["p = h/λ", `${sci(M.CO_P0)} kg·m/s`]] },
  scattered: { text: `${M.CO.th}° 曲げられた散乱光子。エネルギーが小さくなるので、波長は長くなります。`, facts: () => [['λ′', `${f(M.CO_LAM2, 5)} nm`], ['E′', `${f(M.CO_E2, 1)} keV`], ['p′', `${sci(M.CO_P2)} kg·m/s`]] },
  recoil: { text: "はじめ静止していた電子。光子が失ったエネルギーと運動量を受けて、はじき飛ばされます。", facts: () => [["運動エネルギー", `${f(M.CO_KE, 1)} keV`], ['momentum', `${sci(M.CO_PE)} kg·m/s`], ['direction', `x の ${f(M.CO_PHI, 1)}° 下`]] },
  pdiag: { text: "反応前の運動量 = 反応後の運動量。入射光子の運動量（赤）は、散乱光子の運動量と電子の運動量（青）を、矢印の先から根元へつないだものに等しくなります。", facts: () => [["前の p", `${sci(M.CO_P0)}`], ["光子の p′", `${sci(M.CO_P2)}`], ["電子の p", `${sci(M.CO_PE)}`]] },
  fission: { text: "ウラン235が中性子を1個吸収して、バリウム141、クリプトン92、中性子3個に分裂します。", facts: () => [["失われた質量", `${M.FI_DM.toFixed(6)} u`], ['energy', `${f(M.FI_E, 0)} MeV`]] },
  fusion: { text: "重水素（陽子1個、中性子1個）と三重水素（陽子1個、中性子2個）が融合して、ヘリウム4と中性子ができます。", facts: () => [['energy', `${M.FU_E.toFixed(1)} MeV`], ["中性子が受け取る分", `${M.FU_KN.toFixed(1)} MeV`], ["ヘリウムが受け取る分", `${M.FU_KHE.toFixed(1)} MeV`]] },
  massbar: { text: "核融合の反応前後の質量。5.000 u から下に伸びています。赤い部分がエネルギーになった質量です。", facts: () => [['before', `${M.FU_IN.toFixed(6)} u`], ['after', `${M.FU_OUT.toFixed(6)} u`], ["Δm × 931", `${M.FU_E.toFixed(1)} MeV`]] },
  sample: { text: `架空の同位体の原子核 ${M.DEC.N0} 個。赤は、まだ崩壊していないもの。次にどれが崩壊するかは、まったくの偶然です。`, facts: s => { const tt = M.decT(s.c); return [['time', `${tt.toFixed(1)} h`], ['left', `${M.decCount(tt)}`]]; } },
  ncurve: { text: "N = N₀e^(−λt)：残る数は、半減期ごとに半分になります。青い点は、試料の中の計数です。", facts: s => { const tt = M.decT(s.c); return [['t', `${tt.toFixed(1)} h`], ['N₀e^(−λt)', M.decN(tt).toFixed(1)], ['counted', `${M.decCount(tt)}`], ['t½', `${f(M.DEC.half)} h`]]; } },
  alpha: { text: "ウラン238がアルファ粒子、つまりヘリウム4の原子核を放出して、トリウム234になります。", facts: () => ab('alpha') },
  betam: { text: "炭素14では、中性子が陽子になり、電子と反ニュートリノを放出します。原子核は窒素14になります。", facts: () => ab('betam') },
  betap: { text: "ナトリウム22では、陽子が中性子になり、陽電子とニュートリノを放出します。原子核はネオン22になります。", facts: () => ab('betap') },
  gamma: { text: "ベータ崩壊のあとに残った励起状態のニッケル60の原子核が、基底状態に落ちてガンマ線の光子を放出します。", facts: () => ab('gamma') },
};
