// The chapter, page by page (IB Physics B.2, the greenhouse effect): text on the left, and for the figure on the
// right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const exp10 = x => Math.floor(Math.log10(Math.abs(x)));
// 3.83 × 10²⁶ as HTML, and as tex
const sci = (x, n = 2) => { const e = exp10(x); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const tsci = (x, n = 2) => { const e = exp10(x); return String.raw`${(x / 10 ** e).toFixed(n)} \times 10^{${e}}`; };
const W2 = x => `${x.toFixed(0)} W/m²`;
const S = M.SUN, Ea = M.EARTH, al = Ea.albedo;

export const PAGES = [
  {
    kicker: "第20章", title: "温室効果", sub: "入る放射と出る放射",
    body: `
      <p class="lede">日光は大気を通り抜けて、地面を温めます。温かい地面は、こんどは赤外線で光を放ち、その放射の多くは宇宙へ届きません。大気中のいくつかの気体がそれを吸収し、一部を下向きに送り返すからです。</p>
      <p>図では、赤い玉が入ってくる日光で、青い玉が赤外線です。赤外線は地表から上がり、空気の層につかまって、上向きにも下向きにも再放射されます。地表は、大気がまったくない場合よりも、約 ${f(Ea.Tobs - M.T_BARE, 0)} K 暖かくなります。</p>
      <p>この章は、IB Physics のためのもので、この図を、その部品から組み立てます。温かい物体がどう放射するか、黒体放射の法則、放射率とアルベド、地球に届く日光、惑星のエネルギー収支、温室効果ガスが赤外線をどう吸収するか、そしてそれらを増やすと何が起こるかです。</p>`,
    cam: { target: [ST.atmos, 0.7, 0], az: 12, el: 10, dist: 38 }, lit: 'irPaths', look: {}, scene: 'atmos',
    fig: "太陽光が入り、赤外線が捕らえられる",
  },
  {
    kicker: "B.2 · IB 物理", title: "熱放射と黒体", sub: "温かいものはすべて光る",
    body: `
      <p class="lede">絶対零度より高いすべての物体は、電磁波を放射します。その荷電粒子は熱運動で震えていて、加速する電荷は放射します。これが<b>熱放射</b>です。</p>
      <p>温度の高い物体ほど、より多く、より短い波長で放射します。数百ケルビンのコンロの輪は、赤外線でしか光りません。それは感じられるが、見えません。さらに熱すると、鈍い赤に光り、次にオレンジに光ります。人、地面、海は、300 K 近くで、ほとんど赤外線だけを放射します。</p>
      <p>物体は、当たった放射を吸収もします。<b>黒体</b>は、当たった放射を、すべての波長で、<i>すべて</i>吸収し、何も反射しない理想的な物体です。それは、最良の放射体でもあります。ある温度で、これ以上放射する表面はありません。放射するものは、温度だけで決まり、何でできているかには依存しません。</p>
      <p>閉じた空洞の壁にあいた小さな穴は、ほとんど黒体になります。入った光は、内部で跳ね返りながら、穴をふたたび見つけるまでに、1 回ごとに少しずつ吸収されます。</p>
      <p><b>例。</b>内側の壁が、反射ごとに光の半分を吸収するなら、${M.CAV.bounces} 回反射したあとに残る割合は（½）<sup>${M.CAV.bounces}</sup> = 1/${1 / M.CAV_LEFT}、およそ ${f(100 * M.CAV_LEFT)}% です。ほとんど何も出てこない。穴は黒く見えます。空洞を熱すると、穴は、壁の温度だけで決まる放射で光ります。</p>
      <p>太陽は、約 ${S.T} K の、ほぼ黒体です。地球の表面は、約 ${Ea.Tobs} K で、赤外線では黒体のように振る舞います。</p>`,
    cam: { target: [ST.body + 0.2, 0.2, 0], az: 14, el: 10, dist: 26 }, lit: 'ray', look: {}, scene: 'body',
    fig: "空洞が光線を捕らえる",
  },
  {
    kicker: "B.2 · IB 物理", title: "ステファン・ボルツマンの法則", sub: "仕事率は温度の 4 乗に比例する",
    body: `
      <p class="lede">黒体が、すべての波長にわたって放射する全仕事率は、その表面積に比例し、絶対温度の 4 乗に比例します。</p>
      <div class="eq">${tex(String.raw`L = \sigma A T^4`)}</div>
      <p><i>L</i> は放射される仕事率（恒星なら<b>光度</b>）、<i>A</i> は表面積、<i>T</i> はケルビンで表した温度で、σ = ${sci(M.SIGMA)} W m<sup>−2</sup> K<sup>−4</sup> は<b>ステファン・ボルツマン定数</b>です。4 乗は急です。温度が 2 倍になれば、仕事率は 2<sup>4</sup> = 16 倍に上がります。</p>
      <p><b>例。</b>半径 ${f(M.BALL.r * 100)} cm の黒い球を ${M.BALL.hi} K に保ちます。その表面積は 4π<i>r</i><sup>2</sup> = ${f(M.BALL_A, 4)} m² なので、</p>
      <div class="eq">${tex(String.raw`\begin{aligned}L &= (${tsci(M.SIGMA)})(${f(M.BALL_A, 4)})(${M.BALL.hi})^4 \\ &= ${f(M.BALL_P, 0)}\ \text{W}\end{aligned}`)}</div>
      <p>半分の温度の ${M.BALL.lo} K では、放射は ${f(M.BALL_P_LO)} W で、十六分の一です。</p>
      <p><b>例。</b>太陽は、半径 ${sci(S.R)} m、表面温度 ${S.T} K です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}L &= \sigma (4\pi R^2) T^4 \\ &= (${tsci(M.SIGMA)})\,4\pi(${tsci(S.R)})^2(${S.T})^4 \\ &= ${tsci(M.SUN_L)}\ \text{W}\end{aligned}`)}</div>
      <p>物体は、まわりからの放射も吸収します。温度 <i>T</i> の黒体が、温度 <i>T</i><sub>s</sub> のまわりにあるとき、正味 σ<i>A</i>(<i>T</i><sup>4</sup> − <i>T</i><sub>s</sub><sup>4</sup>) の割合で仕事率を失います。両方の温度が等しければ、これは 0 です。</p>`,
    cam: { target: [ST.sb - 1.2, 0.1, 0], az: 6, el: 6, dist: 32 }, lit: 'rays', look: {}, scene: 'sb',
    fig: "温度が2倍で、出力は16倍",
  },
  {
    kicker: "B.2 · IB 物理", title: "ウィーンの変位則", sub: "温度が高い物体ほど、ピークが短い波長にくる",
    body: `
      <p class="lede">黒体は、すべての波長で等しく放射するわけではありません。そのスペクトルは、短い波長ではほとんど 0 から立ち上がり、ピークに達してから、長い裾をひいて下がります。</p>
      <p>温度が上がると、曲線はすべての波長で大きくなり（その面積、つまり 1 平方メートルあたりの全仕事率は σ<i>T</i><sup>4</sup>）、そのピークは短い波長へ動きます。<b>ウィーンの変位則</b>は、ピークを与えます。</p>
      <div class="eq">${tex(String.raw`\lambda_\text{max}\,T = b = 2.9 \times 10^{-3}\ \text{m K}`)}</div>
      <p><b>例。</b>太陽、${S.T} K:</p>
      <div class="eq">${tex(String.raw`\lambda_\text{max} = \frac{2.9 \times 10^{-3}}{${S.T}} = ${tsci(M.LMAX_SUN)}\ \text{m} = ${f(M.LMAX_SUN * 1e9, 0)}\ \text{nm}`)}</div>
      <p>これは可視光の帯の真ん中にあり、太陽の仕事率のほとんどは、近紫外線から近赤外線の間にあります。<b>短波</b>放射です。</p>
      <p>地球の表面は、${Ea.Tobs} K で、ピークが 2.9 × 10<sup>−3</sup>/${Ea.Tobs} = ${f(M.LMAX_EARTH * 1e6)} µm にあり、赤外線の奥深くにあります。<b>長波</b>放射です。二つのスペクトルはほとんど重ならず、その違いが、温室効果の要になります。</p>
      <p>逆に読むと、ピークは温度を与えます。スペクトルのピークが ${f(M.STAR_LMAX * 1e9, 0)} nm にある恒星は、<i>T</i> = 2.9 × 10<sup>−3</sup>/(${sci(M.STAR_LMAX, 1)}) = ${f(M.STAR_T, 0)} K で、青白いです。</p>`,
    cam: { target: [ST.planck - 0.5, -0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'peak', look: {}, scene: 'planck',
    fig: "黒体放射のスペクトル",
  },
  {
    kicker: "B.2 · IB 物理", title: "放射率とアルベド", sub: "実際の表面は、放射が少なく、一部を反射する",
    body: `
      <p class="lede">実際の表面は、完全な黒体ではありません。それがどれだけ足りないかを、二つの数が表します。放射については放射率、反射についてはアルベドです。</p>
      <p><b>放射率</b> <i>e</i> は、表面が放射する仕事率を、同じ面積の黒体が同じ温度で放射する仕事率で割ったものです。0 から 1 までの値をとり（黒体では 1）、ステファン・ボルツマンの法則は、次のようになります。</p>
      <div class="eq">${tex(String.raw`L = e\sigma A T^4`)}</div>
      <p><b>例。</b>${M.EM.T} K では、黒体は σ<i>T</i><sup>4</sup> = ${W2(M.EM_BLACK)} を放射し、<i>e</i> = ${f(M.EM.e, 2)} の灰色体は ${f(M.EM.e, 2)} × ${M.EM_BLACK.toFixed(0)} = ${W2(M.EM_GREY)} を放射します。よい吸収体は、よい放射体でもあります。ある波長をよく吸収する表面は、その波長をよく放射します。</p>
      <p><b>アルベド</b> α は、表面に当たった放射のうち、吸収されずに、散乱（反射）されて戻る割合です。</p>
      <div class="eq">${tex(String.raw`\alpha = \frac{\text{total scattered power}}{\text{total incident power}}`)}</div>
      <table class="data">
        <tr><th>表面</th>${M.SURF.map(s => `<td>${s.name}</td>`).join('')}</tr>
        <tr><th>アルベド（典型的な値）</th>${M.SURF.map(s => `<td>${s.a.toFixed(2)}</td>`).join('')}</tr>
      </table>
      <p><b>例。</b>新雪に ${M.ALB.I} W/m² の日光が当たると、${f(M.SURF[0].a * M.ALB.I, 0)} W/m² が散乱され、吸収されるのは ${f((1 - M.SURF[0].a) * M.ALB.I, 0)} W/m² だけです。海では、${f((1 - M.SURF[3].a) * M.ALB.I, 0)} W/m² を吸収します。</p>
      <p>地球のアルベドは、惑星全体と 1 年にわたって平均すると、約 ${f(al, 2)} です。雲、氷、雪は、それを上げ、海と森は下げます。季節、雲の量、緯度によって変わります。</p>`,
    cam: { target: [ST.albedo - 1.1, -0.3, 0], az: 6, el: 10, dist: 40 }, lit: 'light', look: {}, scene: 'albedo',
    fig: "4つの表面、4つのアルベド",
  },
  {
    kicker: "B.2 · IB 物理", title: "太陽定数", sub: "球面に広がる太陽の出力",
    body: `
      <p class="lede">太陽は、仕事率をすべての方向に等しく送り出します。距離 <i>d</i> では、それは面積 4π<i>d</i><sup>2</sup> の球に広がるので、<b>強度</b>（単位面積あたりの仕事率。見かけの明るさともいう）は</p>
      <div class="eq">${tex(String.raw`I = \frac{L}{4\pi d^2}`)}</div>
      <p>です。これは逆二乗の法則です。距離が 2 倍になると、同じ仕事率が 4 倍の面積を横切るので、強度は 4 分の 1 になります。</p>
      <p><b>太陽定数</b> <i>S</i> は、太陽と地球の平均距離 ${sci(S.d, 3)} m で、大気圏の外にあり、太陽に面した表面での、日光の強度です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}S &= \frac{${tsci(S.L)}}{4\pi(${tsci(S.d, 3)})^2} \\ &= ${f(M.S0, 0)}\ \text{W m}^{-2}\end{aligned}`)}</div>
      <p>完全に一定ではありません。太陽の出力は、11 年周期で約 0.1% 変わり、地球の距離は、1 年で約 3% 変わります。</p>
      <p><b>例。</b>火星は距離 ${sci(M.MARS_D, 2)} m を公転しています。そこでの日光の強度は ${f(M.S_MARS, 0)} W/m² で、地球の ${f(M.S_MARS / M.S0, 2)} です。(${f(S.d / 1e11, 3)}/${f(M.MARS_D / 1e11, 2)})<sup>2</sup>。</p>`,
    cam: { target: [ST.solar - 5.2, 0.3, 0], az: 22, el: 12, dist: 30 }, lit: 'square', look: {}, scene: 'solar',
    fig: "逆2乗の法則",
  },
  {
    kicker: "B.2 · IB 物理", title: "自転する球に当たる太陽光", sub: "円盤は受け止め、球は分け合う",
    body: `
      <p class="lede">地球は、その断面、つまり面積 π<i>R</i><sup>2</sup> の円盤（地球が落とす影）の上で日光を受けとります。しかし、地球は自転しているので、そのエネルギーは、表面全体、つまり面積 4π<i>R</i><sup>2</sup> の球に、4 倍の広さで分けられます。</p>
      <p>したがって、表面全体と昼夜にわたって平均した日光の平均強度は、太陽定数の 4 分の 1 になります。</p>
      <div class="eq">${tex(String.raw`\frac{S\,\pi R^2}{4\pi R^2} = \frac{S}{4} = \frac{${f(M.S0, 0)}}{4} = ${f(M.S_MEAN, 0)}\ \text{W m}^{-2}`)}</div>
      <p>夜の側は何も受けとらず、極は日光を斜めに受け、太陽の真下の点は ${f(M.S0, 0)} W/m² をそのまま受けます。${f(M.S_MEAN, 0)} W/m² は平均です。</p>
      <p>そのうち、割合 α は、雲、氷、表面によって、宇宙へそのまま散乱されます。地球が、表面 1 平方メートルあたりに吸収するのは</p>
      <div class="eq">${tex(String.raw`(1-\alpha)\frac{S}{4} = (1 - ${f(al, 2)})(${f(M.S_MEAN, 0)}) = ${f(M.S_ABS, 0)}\ \text{W m}^{-2}`)}</div>
      <p><b>例。</b>地球全体（<i>R</i> = ${sci(Ea.R, 2)} m）は、<i>S</i>π<i>R</i><sup>2</sup> = ${sci(M.P_EARTH, 2)} W の日光を受けとります。</p>`,
    cam: { target: [ST.solar + 6.4, 0, 0], az: 30, el: 12, dist: 19 }, lit: 'disc', look: {}, scene: 'solar',
    fig: "円盤と球",
  },
  {
    kicker: "B.2 · IB 物理", title: "地球のエネルギー収支", sub: "入るエネルギーと出るエネルギーが等しい",
    body: `
      <p class="lede">惑星の温度は、太陽から吸収する仕事率が、宇宙へ放射する仕事率に等しくなるところに落ち着きます。冷たすぎれば、吸収より放射が少ないので、温まります。熱すぎれば、放射が多くなり、冷えます。</p>
      <p>表面 1 平方メートルあたり、吸収される日光（1 − α）<i>S</i>/4 は、放射される赤外線 <i>e</i>σ<i>T</i><sup>4</sup> に等しくなければなりません。</p>
      <div class="eq">${tex(String.raw`(1-\alpha)\frac{S}{4} = e\sigma T^4`)}</div>
      <p><b>例。</b>地球を、大気がなく、アルベドは同じで、黒体（<i>e</i> = 1）として扱います。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T &= \left(\frac{${f(M.S_ABS, 1)}}{${tsci(M.SIGMA)}}\right)^{1/4} \\ &= ${f(M.T_BARE, 0)}\ \text{K}\end{aligned}`)}</div>
      <p>これは ${f(M.T_BARE - 273, 0)} °C で、惑星全体が凍りつきます。測られた地表の平均温度は約 ${Ea.Tobs} K（${Ea.Tobs - 273} °C）で、${f(Ea.Tobs - M.T_BARE, 0)} K 暖かいです。その差が、大気の温室効果です。</p>
      <p>${Ea.Tobs} K の表面は、σ<i>T</i><sup>4</sup> = ${W2(M.OUT_OBS)} を放射し、吸収される ${W2(M.S_ABS)} よりはるかに多いです。モデルがつり合うのは、宇宙から見た地球の<b>実効放射率</b>が ${f(M.S_ABS, 0)}/${f(M.OUT_OBS, 0)} = ${f(M.E_EFF, 2)} のときで、表面の赤外線のうち、その割合だけが逃げます。</p>
      <p>アルベドも重要です。何も反射しない地球は、このモデルでは ${f(M.T_NOALB, 0)} K になります。</p>`,
    cam: { target: [ST.balance - 0.7, 0.1, 0], az: 4, el: 6, dist: 40 }, lit: 'trial', look: {}, scene: 'balance',
    fig: "吸収と放射の比較",
  },
  {
    kicker: "B.2 · IB 物理", title: "温室効果ガスが赤外線を吸収するしくみ", sub: "ちょうどよい振動数で振動する分子",
    body: `
      <p class="lede">窒素と酸素は、乾燥した空気の 99% を占め、赤外線をそのまま通します。少量だけある、いくつかの気体が、それを強く吸収します。水蒸気、二酸化炭素、メタン、一酸化二窒素、オゾンです。これらが<b>温室効果ガス</b>です。</p>
      <p>分子の中の原子は、ばねのように振る舞う結合でつながっているので、分子には、伸び縮みや曲がりといった、固有の振動数があります。赤外線は、振動する電場です。その振動数が、分子の固有振動数と一致し、振動が電荷を動かす（分子の電気双極子を変える）なら、電場は<b>共鳴</b>で振動を駆動し、光子は吸収されます。</p>
      <p>励起された分子は、同じ振動数の光子を、ランダムな向きに再放射するか、衝突で近くの分子にエネルギーを渡して、空気を温めます。どちらにしても、宇宙へ向かう赤外線は進路を変えられます。</p>
      <p>N<sub>2</sub> と O<sub>2</sub> は、同じ二つの原子からなります。それを伸び縮みさせても、電荷は動かないので、この方法では吸収できません。</p>
      <p><b>例。</b>二酸化炭素の変角振動は、波長 ${f(M.CO2_LAM * 1e6)} µm の赤外線と一致します。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f &= \frac{c}{\lambda} = \frac{${tsci(M.C)}}{${tsci(M.CO2_LAM, 1)}} = ${tsci(M.CO2_F, 1)}\ \text{Hz} \\ E &= hf = ${tsci(M.PHOTON_E)}\ \text{J}\end{aligned}`)}</div>
      <p>${f(M.CO2_LAM * 1e6, 0)} µm は、地球の放射のピーク（${f(M.LMAX_EARTH * 1e6)} µm）の近くにあり、ピークが ${f(M.LMAX_SUN * 1e9, 0)} nm にある日光は、そこにほとんど何もありません。気体は、赤外線全体に広がる帯で吸収します。${f(M.WINDOW[0], 0)} から ${f(M.WINDOW[1])} µm の間には<b>大気の窓</b>があり、表面の放射の大部分が逃げます。</p>`,
    cam: { target: [ST.absorb - 0.8, 0.0, 0], az: 4, el: 6, dist: 38 }, lit: 'co2', look: {}, scene: 'absorb',
    fig: "CO₂ 分子の共鳴",
  },
  {
    kicker: "B.2 · IB 物理", title: "温室効果", sub: "空気が、熱の一部を下向きに送り返す",
    body: `
      <p class="lede">大気は、太陽の短波の放射にはほぼ透明だが、地面からの長波の赤外線の多くを吸収します。その違いが、地表を暖かく保ちます。</p>
      <ul><li>日光は空気を通り抜け、地表に吸収されて、地表が温まります。</li>
      <li>地表は赤外線を放射します。温室効果ガスが、その大部分を吸収します。</li>
      <li>それらは赤外線をあらゆる向きに再放射します。一部は宇宙へ上向きに、一部は地表へ下向きに。</li>
      <li>地表は、日光<i>と</i>空気からの赤外線の両方を受けとるので、その両方とつり合うだけ放射するまで温まります。</li></ul>
      <p><b>例。</b>${Ea.Tobs} K では、地表は ${W2(M.OUT_OBS)} を放射します。つり合いでは、太陽から吸収した ${W2(M.S_ABS)} だけが、大気の上端から出ていけます。この単純なモデル（対流、蒸発、空気中での日光の吸収なし）では、地表は大気から ${f(M.OUT_OBS, 0)} − ${f(M.S_ABS, 0)} = ${f(M.BACK, 0)} W/m² を受けとり返さなければなりません。</p>
      <p><b>1 層のモデル。</b>空気が、地表の赤外線を<i>すべて</i>吸収し、σ<i>T</i><sub>a</sub><sup>4</sup> を上向きにも下向きにも放射するとします。上端では、σ<i>T</i><sub>a</sub><sup>4</sup> = ${f(M.S_ABS, 0)} W/m² なので、<i>T</i><sub>a</sub> = ${f(M.T_BARE, 0)} K です。地表では、σ<i>T</i><sub>s</sub><sup>4</sup> = ${f(M.S_ABS, 0)} + σ<i>T</i><sub>a</sub><sup>4</sup>、つまり 2 倍なので、</p>
      <div class="eq">${tex(String.raw`T_s = 2^{1/4}\,T_a = ${f(M.T_ONE, 0)}\ \text{K}`)}</div>
      <p>実際の空気は、窓から赤外線の一部を通すので、実際の地表は ${Ea.Tobs} K で、${f(M.T_BARE, 0)} K と ${f(M.T_ONE, 0)} K の間にあります。自然の温室効果がなければ、地球は凍りついていたでしょう。</p>`,
    cam: { target: [ST.atmos + 0.3, 0.7, 0], az: 8, el: 8, dist: 36 }, lit: 'layer', look: {}, scene: 'atmos',
    fig: "入る太陽光、上と下に向かう赤外線",
  },
  {
    kicker: "B.2 · IB 物理", title: "増強された温室効果", sub: "気体が増え、表面が温かくなる",
    body: `
      <p class="lede">人間の活動は、自然の過程が取り除くよりも速く、温室効果ガスを空気に加えています。それが自然の効果を強めます。<b>温室効果の増強</b>です。</p>
      <ul><li><b>二酸化炭素</b>: 石炭、石油、ガスの燃焼、セメントの製造、森林の伐採。</li>
      <li><b>メタン</b>: 家畜、水田、埋立地、ガス井やパイプラインからの漏れ。</li>
      <li><b>一酸化二窒素</b>: 窒素肥料。</li></ul>
      <p>産業の前、空気には CO<sub>2</sub> が約 ${M.CO2_PRE} ppm（百万分率）あった（氷床コアに閉じこめられた空気の泡で測定）。ハワイのマウナロアでは、${M.KEELING[0][0]} 年に平均 ${f(M.KEELING[0][1], 0)} ppm、${M.KEELING[M.KEELING.length - 1][0]} 年に ${f(M.CO2_NOW, 0)} ppm で、産業革命前の水準より ${f(100 * M.CO2_RISE, 0)}% 高いです。</p>
      <p>吸収する気体が増えれば、宇宙へ届く赤外線は、より高くて冷たい空気から来るので、逃げる量は減ります。しばらくのあいだ、地球は放射より多く吸収します。出ていく赤外線が、吸収した日光とふたたび合うまで温まります。</p>
      <p><b>例。</b>つり合いのモデルで、同じ ${f(M.S_ABS, 0)} W/m² が吸収されるまま、実効放射率が ${f(M.E_DROP, 2)} だけ、${f(M.E_EFF, 3)} から ${f(M.E_EFF - M.E_DROP, 3)} に下がるとします。</p>
      <div class="eq">${tex(String.raw`T = \left(\frac{${f(M.S_ABS, 1)}}{(${f(M.E_EFF - M.E_DROP, 3)})(${tsci(M.SIGMA)})}\right)^{1/4} = ${f(M.T_DROP, 1)}\ \text{K}`)}</div>
      <p>およそ ${f(M.T_DROP - Ea.Tobs, 1)} K 暖かくなります。フィードバックがそれをさらに変えます。温かい空気はより多くの水蒸気を含み、水蒸気もまた温室効果ガスです。氷や雪が融けるとアルベドが下がり、より多くの日光が吸収されます。どちらも温暖化を増幅します。</p>`,
    cam: { target: [ST.enhanced - 1.3, 0.1, 0], az: 6, el: 6, dist: 38 }, lit: 'keeling', look: {}, scene: 'enhanced',
    fig: "増え続ける二酸化炭素",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const K = x => `${x.toFixed(0)} K`;
export const PLATES = {
  cavity: { text: "小さな穴のある閉じた箱。入った光は、出口を見つける前に、反射のたびに少しずつ吸収されるので、穴はほとんどすべてを吸収します。黒体です。", facts: () => [["反射して外へ戻る", "ほとんどいない"], ["放射するものは", "温度だけで決まる"]] },
  ray: { text: `穴に入る光線。くすんだ内側の壁は、当たったものの半分を、反射のたびに吸収します。`, facts: () => [["描いた反射の回数", `${M.CAV.bounces}`], ["それらのあとに残る量", `1/${1 / M.CAV_LEFT} = ${f(100 * M.CAV_LEFT)}%`]] },
  glow: { text: "熱すると、壁が放射し、穴から出ていくものは黒体放射です。そのスペクトルは、温度だけで決まります。", facts: () => [["太陽", `${S.T} K の黒体に近い`]] },
  sphere: { text: `半径 ${f(M.BALL.r * 100)} cm の黒い球。温度を ${M.BALL.lo} K から ${M.BALL.hi} K まで変えます。`, facts: s => [['T', K(M.ballT(s.c))], ["面積 4πr²", `${f(M.BALL_A, 4)} m²`]] },
  rays: { text: "放射する仕事率 σAT⁴。矢印は、温度の 4 乗で大きくなります。", facts: s => [["現在の L", `${f(M.power(M.ballT(s.c), M.BALL_A), 1)} W`], [`${M.BALL.lo} K で`, `${f(M.BALL_P_LO)} W`], [`${M.BALL.hi} K で`, `${f(M.BALL_P, 0)} W`]] },
  t4: { text: "1 平方メートルあたりの仕事率と温度。σT⁴。T が 2 倍になるごとに 16 倍になります。", facts: s => [['T', K(M.ballT(s.c))], ['σT⁴', `${f(M.power(M.ballT(s.c)), 0)} W/m²`]] },
  visible: { text: "目に見える波長の帯。0.38 µm（紫）から 0.75 µm（赤）まで。", facts: () => [["太陽のピーク", `${f(M.LMAX_SUN * 1e9, 0)} nm、その内側`]] },
  fixed: { text: "4000、5000、6000 K の黒体放射のスペクトル。同じ縮尺で描いてあります。温度の高い曲線は、すべての波長で高いです。", facts: () => M.PL.fixed.map(T => [`ピーク ${T} K`, `${f(M.lmax(T) * 1e9, 0)} nm`]) },
  live: { text: "温度が上がったり下がったりする黒体。熱いと、曲線全体が上がり、ピークが左へ動きます。", facts: s => [['T', K(M.plT(s.c))], ['λmax', `${f(M.lmax(M.plT(s.c)) * 1e9, 0)} nm`]] },
  peak: { text: "強度が最大になる波長。ウィーンの法則から：λmax = 2.9 × 10⁻³ m K / T。", facts: s => [['λmax', `${f(M.lmax(M.plT(s.c)) * 1e9, 0)} nm`], ["λmax T", "2.9 × 10⁻³ m K"]] },
  light: { text: `同じ日光が四つの表面に当たります。跳ね返る玉が、散乱された割合、つまりアルベドで、残りは吸収されます。`, facts: () => [["それぞれに入射する量", `${M.ALB.I} W/m²`]] },
  ...Object.fromEntries(M.SURF.map(s => [s.key, { text: `${s.name[0].toUpperCase()}${s.name.slice(1)}: アルベド ${s.a.toFixed(2)}。その下の棒は、吸収された割合。`, facts: () => [['scattered', `${f(s.a * M.ALB.I, 0)} W/m²`], ['absorbed', `${f((1 - s.a) * M.ALB.I, 0)} W/m²`]] }])),
  black: { text: `${M.EM.T} K の黒体。放射率は 1 で、その温度で表面が放射できる最大。`, facts: () => [['σT⁴', W2(M.EM_BLACK)]] },
  grey: { text: `同じ ${M.EM.T} K の灰色体。放射率は ${f(M.EM.e, 2)} で、黒体の仕事率のその割合を放射します。`, facts: () => [['eσT⁴', W2(M.EM_GREY)]] },
  sun: { text: "太陽。仕事率をすべての向きに等しく放射します。", facts: () => [['luminosity', `${sci(S.L)} W`], ["表面温度", `${S.T} K`]] },
  fronts: { text: "半径が大きくなる球を横切る太陽の仕事率。同じ仕事率が、より広い面積に広がります。強度は低くなります。", facts: () => [['I', 'L/4πd²']] },
  square: { text: "距離 d で 1 つの正方形を横切る光線は、2d では同じ大きさの四つの正方形を横切ります。強度は 4 分の 1。", facts: () => [["距離 d で", 'I'], ["2dのとき", 'I/4'], ["3dのとき", 'I/9']] },
  earth: { text: "日光の中で自転する地球。昼と夜が、日の当たる半分が受けとるものを分け合います。", facts: () => [["太陽定数 S", W2(M.S0)], ["球全体での平均、S/4", W2(M.S_MEAN)]] },
  disc: { text: "地球の影。日光をさえぎる面積 πR² は、球の表面 4πR² の 4 分の 1。", facts: () => [["受け取る出力", `${sci(M.P_EARTH, 2)} W`]] },
  planet: { text: "アルベドはあるが大気のない地球。仮の温度に置いて、どちらへ向かうかを調べます。", facts: s => [['T', K(M.balT(s.c))]] },
  inflow: { text: `球にわたって平均した日光、S/4。${f(100 * al, 0)}% は散乱され（アルベド）、残りは吸収されます。`, facts: () => [['S/4', W2(M.S_MEAN)], ["吸収量、(1 − α)S/4", W2(M.S_ABS)]] },
  outflow: { text: "表面が放射する赤外線。黒体では σT⁴。温度とともに急に大きくなります。", facts: s => [['σT⁴', W2(M.power(M.balT(s.c)))]] },
  absLine: { text: "1 平方メートルあたりの吸収される仕事率。惑星の温度には依存しません。", facts: () => [["(1 − α)S/4", W2(M.S_ABS)]] },
  emitCurve: { text: "温度 T の黒体が、1 平方メートルあたりに放射する仕事率。", facts: () => [["255 K で", W2(M.power(255))], [`${Ea.Tobs} K で`, W2(M.OUT_OBS)]] },
  eq: { text: "曲線が交わるところ。吸収される量と放射される量が等しいです。大気がなければ、地球はここに落ち着きます。", facts: () => [['T', `${f(M.T_BARE, 1)} K`], ['observed', `${Ea.Tobs} K`]] },
  trial: { text: "仮の温度での、吸収される量と放射される量の差。正味の仕事率。平衡より低ければ内向きで、惑星は温まり、高ければ外向きで冷えます。", facts: s => [['T', K(M.balT(s.c))], ["正味の入力", `${f(M.net(M.balT(s.c)), 0)} W/m²`]] },
  co2: { text: "O=C=O。変角振動では、炭素が一方へ、酸素がもう一方へ動くので、分子の電気双極子が振動します。その振動数の赤外線を吸収できます。", facts: () => [["変角振動の共鳴", `${f(M.CO2_LAM * 1e6)} µm`], ['frequency', `${sci(M.CO2_F, 1)} Hz`]] },
  n2: { text: "N≡N。同じ二つの原子。結合を伸び縮みさせても電荷は動かないので、赤外線はそのまま通り過ぎます。", facts: () => [["赤外線を吸収するか", 'no']] },
  photons: { text: "地面からの赤外線の光子。振動に合うものが吸収され、分子はより強く振動し、光子がランダムな向きに再放射されます。", facts: () => [["光子のエネルギー hf", `${sci(M.PHOTON_E)} J`]] },
  spectrum: { text: `${Ea.Tobs} K の表面が放射する赤外線を、波長に対して示したもの。${f(M.LMAX_EARTH * 1e6, 0)} µm 付近にピークがあります。`, facts: () => [['λmax', `${f(M.LMAX_EARTH * 1e6)} µm`]] },
  bands: { text: "温室効果ガスの主な吸収帯（近似）。その間にある大気の窓が、放射を逃がします。", facts: () => M.BANDS.filter((b, i) => i !== 5).map(b => [b.gas, `${f(b.a)}–${f(b.b)} µm`]) },
  ground: { text: "表面は、日光と空気からの赤外線を吸収し、288 K 近くの黒体として放射します。", facts: () => [['σT⁴', W2(M.OUT_OBS)]] },
  layer: { text: "大気。日光にはほぼ透明だが、温室効果ガスが赤外線の大部分を吸収し、上向きにも下向きにも再放射します。", facts: () => [["地表へ戻る分", W2(M.BACK)], ["不透明な層が1枚あれば", `${f(M.T_ONE, 0)} K`]] },
  sunIn: { text: "短波の日光が、空気を通り抜けて表面へ届きます。", facts: () => [["吸収量、1 m² あたり", W2(M.S_ABS)]] },
  irPaths: { text: "長波の赤外線。表面から上がり、空気に吸収され、両方向へ再放射されます。一部は、窓を通って直接逃げます。", facts: () => [["表面が放射する量", W2(M.OUT_OBS)], ["宇宙に届く量", W2(M.S_ABS)]] },
  space: { text: "大気の上端。つり合いでは、ここから出ていくものが、吸収された日光に等しいです。", facts: () => [['out', W2(M.S_ABS)]] },
  keeling: { text: "ハワイのマウナロア観測所での CO₂ の年平均。1958 年から連続して測定されています（NOAA）。", facts: s => [['year', `${M.enhYear(s.c).toFixed(0)}`], ['CO₂', `${M.co2At(M.enhYear(s.c)).toFixed(0)} ppm`]] },
  pre: { text: "産業の前の水準。南極の氷に閉じこめられた、古い空気の泡から。", facts: () => [['CO₂', `${M.CO2_PRE} ppm`], [`${M.KEELING[M.KEELING.length - 1][0]} 上昇`, `${f(100 * M.CO2_RISE, 0)}%`]] },
  column: { text: "空気の柱。CO₂ がたまるにつれて、表面の赤外線がより多く吸収され、一部が下向きに再放射されます。", facts: s => [['CO₂', `${M.co2At(M.enhYear(s.c)).toFixed(0)} ppm`]] },
  thermo: { text: "出ていく赤外線が、吸収された日光とふたたびつり合うまで、表面が温まります。", facts: () => [["e が 0.01 下がる", `T が ${f(M.T_DROP - Ea.Tobs, 1)} K 上がる`]] },
};
