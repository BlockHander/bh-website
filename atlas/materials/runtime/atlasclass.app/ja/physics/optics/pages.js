// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, UNIT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const t = (x, n = 1) => (x < -5e-4 ? '-' : '') + Math.abs(x).toFixed(n);           // the same, for inside tex
const g = x => +x.toFixed(2) + '';                                                  // 22.5, 10, 6.67
const CV = M.CONCAVE, CX = M.CONVEX, CL = M.CONV, DL = M.DIV, S = M.SNELL;
const si = (O, so) => M.imageAt(O.f, so), mg = (O, so) => Math.abs(si(O, so) / so);
// where a board's middle sits, for the camera
const mid = (X, [x0, x1]) => X + (x0 + x1) / 2 * UNIT;
// the cases as the object slides: s_o, s_i, |M| and what kind of image
const cases = O => `<table class="data">
        <tr><th><i>s</i><sub>o</sub> (cm)</th><th><i>s</i><sub>i</sub> (cm)</th><th>|<i>M</i>|</th><th>像</th></tr>
        ${O.stops.map(so => `<tr><td>${g(so)}</td><td>${f(si(O, so))}</td><td>${mg(O, so).toFixed(2)}</td><td>${M.kindOf(O.f, so)}</td></tr>`).join('')}
      </table>`;
// the worked mirror / lens equation for object distance so
const worked = (O, so) => String.raw`\begin{aligned}\frac{1}{s_i} &= \frac{1}{f} - \frac{1}{s_o} = \frac{1}{${t(O.f, 0)}} - \frac{1}{${g(so)}} \\ s_i &= ${t(si(O, so))}\ \text{cm} \\ |M| &= \left|\frac{s_i}{s_o}\right| = \frac{${f(Math.abs(si(O, so)))}}{${g(so)}} = ${mg(O, so).toFixed(2)}\end{aligned}`;

export const PAGES = [
  {
    kicker: "第17章", title: "幾何光学", sub: "鏡、屈折、レンズ",
    body: `
      <p class="lede">物体の各点から出た光は、直線に沿って広がります。鏡やレンズはその直線を曲げて、各点からの光を再び1点に集めます。あるいは集まるように見せます。その集まる場所が像です。</p>
      <p>図では、赤い矢印が凸レンズの光軸上を動きます。矢印の先から出た3本の光線がレンズを通り抜けて反対側で交わり、そこに青い像が上下逆さまにできます。物体を焦点の内側へ動かすと、光線はもう交わりません。逆にたどると、物体と同じ側にある正立の像から来ているように見えます。</p>
      <p>この章では、光を光線として扱います。光がどう反射するか、ある物質から別の物質へ入るときにどう曲がるか、そして鏡とレンズがその両方を使ってどう像をつくるかを、作図と1つの式で調べます。</p>`,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: 4, el: 7, dist: 48 }, lit: 'clImage', look: {}, scene: 'conv',
    fig: "レンズが像をつくる",
  },
  {
    kicker: '17.1', title: "反射", sub: "入射角と反射角は等しい",
    body: `
      <p class="lede">光は光源から波として外へ進みます。<b>光線</b>は、波の進む向きに引いた線で、波面に垂直です。レーザー光はほぼ1本の光線です。</p>
      <p>光線で光をうまく表せるのは、光が出会う開口や物体が、波長よりずっと大きいときです。光が縁を回り込んだり、自分自身と重なったりする場合（回折と干渉）には成り立たず、波の描像が必要です。</p>
      <p>光が面で反射するとき、角度は<b>法線</b>、つまり光線が当たる点で面に垂直な線から測ります。<b>反射の法則</b>は次のとおりです。</p>
      <div class="eq">${tex(String.raw`\theta_i = \theta_r`)}</div>
      <p>入射光線、法線、反射光線は、すべて同じ平面上にあります。法線から ${f(M.REFL_EX, 0)}° で当たった光線は、反対側に法線から ${f(M.REFL_EX, 0)}° で出ていくので、光線は入るときと出るときで ${f(180 - 2 * M.REFL_EX, 0)}° 向きが変わります。</p>
      <p>鏡や静かな水面のようななめらかな面は、どこでも法線が同じなので、平行な光線は平行なまま出ていきます。これが<b>鏡面反射</b>で、像をつくります。紙のようにざらざらした面は、光線ごとに法線が違います。どの光線も θ<sub>i</sub> = θ<sub>r</sub> に従いますが、あらゆる向きに出ていきます。これが<b>乱反射</b>で、どこからでもその面が見えますが、像はできません。</p>`,
    cam: { target: [ST.refl + 0.6, 1.8, 0], az: 0, el: 8, dist: 50 }, lit: 'reflNormal', look: {}, scene: 'refl',
    fig: "鏡面反射と乱反射",
  },
  {
    kicker: '17.2', title: "平面鏡の像", sub: "手前と同じだけ奥にできる",
    body: `
      <p class="lede">光線は物体の先端からあらゆる向きに出ます。平らな鏡に当たった光線は、どれも θ<sub>i</sub> = θ<sub>r</sub> で反射し、反射した光線は広がっていきます。</p>
      <p>その光線を目で受けて直線で逆にたどると、すべて鏡の奥の1点から来ているように見えます。その点が<b>像</b>の先端です。そこに実際に光が届いているわけではないので<b>虚</b>像です。そこにスクリーンを置いても、像は映せません。</p>
      <p>等しい角度の幾何から、像は鏡の手前に物体がある距離とちょうど同じだけ奥にでき、大きさは同じで正立になります。</p>
      <div class="eq">${tex(String.raw`s_i = -s_o, \qquad |M| = \left|\frac{h_i}{h_o}\right| = 1`)}</div>
      <p>マイナスの符号は、鏡の奥にある像の符号の決まりです。<b>虚</b>像は像距離が負になります。平面鏡の ${f(M.PLANE.ex, 0)} cm 手前にある物体の像は <i>s</i><sub>i</sub> = ${f(-M.PLANE.ex, 0)} cm、つまりガラスの ${f(M.PLANE.ex, 0)} cm 奥にできます。平面鏡は半径が無限大の球面鏡なので、焦点距離も無限大で、1/<i>f</i> = 0 です。</p>`,
    cam: { target: [mid(ST.plane, M.PLANE.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'plImage', look: {}, scene: 'plane',
    fig: "平面鏡",
  },
  {
    kicker: '17.3', title: "凹面鏡", sub: "光を集める鏡と、像のできる場所",
    body: `
      <p class="lede"><b>凹面</b>鏡は、スプーンの内側のように湾曲していて、鏡の前に中心 <i>C</i> がある半径 <i>R</i> の球の一部です。光軸に平行に入った光線は、<i>C</i> までの中間にある1点、<b>焦点</b> <i>F</i> を通って反射します。</p>
      <div class="eq">${tex(String.raw`f \approx \frac{R}{2} = \frac{${g(M.R_MIRROR)}\ \text{cm}}{2} = ${g(CV.f)}\ \text{cm}`)}</div>
      <p>物体の先端から出る3本の<b>主要な光線</b>で、像の位置がわかります。光軸に平行な光線は <i>F</i> を通って反射します。<i>F</i> を通る光線は平行に反射します。鏡の中心へ向かう光線は、光軸の反対側へ同じ角度で反射します。これらが交わる点が像です。2本あれば十分で、3本目は確認用です。</p>
      <p><b>鏡の式</b>を使うと、計算でも同じ答えが得られます。</p>
      <div class="eq">${tex(String.raw`\begin{gathered}\frac{1}{s_i} + \frac{1}{s_o} = \frac{1}{f} \\ |M| = \left|\frac{h_i}{h_o}\right| = \left|\frac{s_i}{s_o}\right|\end{gathered}`)}</div>
      <p>凹面鏡は <i>f</i> > 0 です。<i>s</i><sub>i</sub> が正なら、鏡の前に<b>実</b>像ができます。そこに光が実際に集まり、像は倒立です。<i>s</i><sub>i</sub> が負なら、鏡の奥に虚像ができ、正立です。<b>例：</b>${g(CV.ex)} cm 離れた物体です。</p>
      <div class="eq">${tex(worked(CV, CV.ex))}</div>
      ${cases(CV)}
      <p>遠くにあると、像は小さく、<i>F</i> の近くにできます。<i>C</i> にあると、像は同じ大きさです。<i>C</i> と <i>F</i> の間にあると、像は拡大されて遠くにできます。<i>F</i> にあると、光線は平行に出ていくので像はできません。<i>F</i> の内側では、像は虚像で、正立で、拡大されます。これが髭剃り用の鏡です。</p>`,
    cam: { target: [mid(ST.concave, CV.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cvImage', look: {}, scene: 'concave',
    fig: "凹面鏡",
  },
  {
    kicker: '17.4', title: "凸面鏡", sub: "光を広げる鏡：像はいつも小さく正立",
    body: `
      <p class="lede"><b>凸面</b>鏡は、スプーンの背のように、物体の側にふくらんでいます。中心と焦点は鏡の奥にあるので、焦点距離は負で、ここでは <i>f</i> = ${f(CX.f, 0)} cm です。</p>
      <p>平行な光線は、鏡の奥の <i>F</i> から出たかのように広がって反射します。主要な光線も、この変更だけで同じように使えます。光軸に平行な光線は、<i>F</i> から出たかのように出ていきます。<i>F</i> に向かう光線は平行に出ていきます。中心に向かう光線は同じ角度で出ていきます。反射した光線は交わりません。逆にたどる（破線）と、鏡の奥で交わります。</p>
      <p><b>例：</b>鏡の ${g(CX.ex)} cm 手前にある物体です。</p>
      <div class="eq">${tex(worked(CX, CX.ex))}</div>
      ${cases(CX)}
      <p>物体がどこにあっても、像は鏡と <i>F</i> の間にできる<b>虚像で、正立で、縮小された像</b>です。凸面鏡が車や店で使われるのはそのためです。小さな像の中に、広い視野が映ります。</p>
      <p>平面鏡は2種類の間にあたります。<i>R</i> を限りなく大きくすると <i>f</i> も限りなく大きくなり、鏡の式は <i>s</i><sub>i</sub> = −<i>s</i><sub>o</sub> になります。</p>`,
    cam: { target: [mid(ST.convex, CX.x), 0, 0], az: -4, el: 7, dist: 46 }, lit: 'cxImage', look: {}, scene: 'convex',
    fig: "凸面鏡",
  },
  {
    kicker: '17.5', title: "屈折", sub: "n = c/v とスネルの法則",
    body: `
      <p class="lede">光は、真空中より物質中のほうが遅くなります。<b>屈折率</b>は、その2つの速さを比べたものです。</p>
      <div class="eq">${tex(String.raw`n = \frac{c}{v}`)}</div>
      <p>ここで <i>c</i> = ${(M.C_LIGHT / 1e8).toFixed(2)} × 10<sup>8</sup> m/s です。空気は <i>n</i> ≈ ${M.N_AIR.toFixed(2)}、水は ${M.N_WATER.toFixed(2)}、ガラスはおよそ ${M.N_GLASS.toFixed(2)} です。このガラスでは、光は ${(M.C_LIGHT / 1e8).toFixed(2)} × 10<sup>8</sup> / ${M.N_GLASS.toFixed(2)} = ${(M.V_GLASS / 1e8).toFixed(2)} × 10<sup>8</sup> m/s で進みます。図では、光の粒は一定の割合で届きますが、遅くなるガラスの中では詰まって並びます。</p>
      <p>光線が角度をつけて別の物質に入ると、向きが変わります。これが<b>屈折</b>です。法線から測った角度は<b>スネルの法則</b>に従います。</p>
      <div class="eq">${tex(String.raw`n_1 \sin\theta_1 = n_2 \sin\theta_2`)}</div>
      <p><i>n</i> の大きい（遅い）物質へ入ると、光線は法線に<b>近づく</b>向きに曲がり、<i>n</i> の小さい物質へ入ると、法線から<b>遠ざかる</b>向きに曲がります。法線に沿った光線はまっすぐ通り抜けます。どの境界でも、光の一部は反射もします。</p>
      <p><b>例：</b>空気中の光が、ガラスに ${f(S.ex, 0)}° で当たります。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\sin\theta_2 &= \frac{n_1\sin\theta_1}{n_2} = \frac{(${S.n1.toFixed(2)})\sin ${f(S.ex, 0)}^\circ}{${S.n2.toFixed(2)}} = ${(M.sind(S.ex) / S.n2).toFixed(3)} \\ \theta_2 &= ${M.SNELL_EX2.toFixed(1)}^\circ\end{aligned}`)}</div>`,
    cam: { target: [ST.snell, -0.2, 0], az: 4, el: 8, dist: 38 }, lit: 'snOut', look: {}, scene: 'snell',
    fig: "空気からガラスへ",
  },
  {
    kicker: '17.6', title: "全反射", sub: "臨界角を超えると、光は外へ出ない",
    body: `
      <p class="lede">今度は光を逆向きに、ガラス（<i>n</i><sub>1</sub> = ${M.N_GLASS.toFixed(2)}）から空気（<i>n</i><sub>2</sub> = ${M.N_AIR.toFixed(2)}）へ送ります。光線は法線から遠ざかる向きに曲がるので、屈折した光線は、中の光線より必ず法線から離れます。</p>
      <p>θ<sub>1</sub> を大きくしていくと、θ<sub>2</sub> が 90° に達します。屈折した光線が面すれすれに進むのです。このときの θ<sub>1</sub> が<b>臨界角</b>です。スネルの法則に θ<sub>2</sub> = 90° を代入すると、次のようになります。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_1 \sin\theta_c &= n_2 \sin 90^\circ \\ \sin\theta_c &= \frac{n_2}{n_1} = \frac{${M.N_AIR.toFixed(2)}}{${M.N_GLASS.toFixed(2)}} \\ \theta_c &= ${M.CRIT.toFixed(1)}^\circ\end{aligned}`)}</div>
      <p>臨界角を超えると、スネルの法則には解がありません（sin θ<sub>2</sub> が 1 を超えてしまいます）。光は外へ出ず、すべてガラスの中へ反射されます。これが<b>全反射</b>です。図では、反射光線は ${M.CRIT.toFixed(1)}° より小さい角度では弱く、それを超えると光のすべてを受け持ちます。</p>
      <p>全反射が起こるのは、光が屈折率の<b>小さい</b>物質へ向かうときだけです。空気からガラスへ入る場合、sin θ<sub>2</sub> は必ず 1 より小さくなります。水から空気へ出る場合、θ<sub>c</sub> = ${M.CRIT_WATER.toFixed(1)}° です。光ファイバーは全反射で光を閉じ込め、何キロメートルもガラスの中を反射させながら進ませます。</p>`,
    cam: { target: [ST.tir, 0, 0], az: -4, el: 8, dist: 36 }, lit: 'tirBack', look: {}, scene: 'tir',
    fig: "ガラスから空気へ、臨界角を超える",
  },
  {
    kicker: '17.7', title: "凸レンズ", sub: "薄いレンズ：実像とルーペ",
    body: `
      <p class="lede">レンズは、入るときと出るときの2回、光を屈折させます。<b>凸</b>レンズは中央が厚く、光軸に平行に入った光線は、反対側の焦点 <i>F</i> で交わるように曲げられます。レンズには両側に焦点があり、どちらも中心から同じ距離 <i>f</i> にあります。<b>薄い</b>レンズでは、2回の屈折をどちらもレンズの中心線で描きます。</p>
      <p>3本の主要な光線は次のとおりです。光軸に平行な光線は、反対側の <i>F</i> を通って出ます。手前の <i>F</i> を通る光線は、平行に出ます。中心を通る光線は、そのまま直進します。<b>薄いレンズの式</b>は、鏡の式と同じ形です。</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_i} + \frac{1}{s_o} = \frac{1}{f}, \qquad |M| = \left|\frac{s_i}{s_o}\right|`)}</div>
      <p>凸レンズは <i>f</i> > 0 です。<i>s</i><sub>i</sub> が正なら、反対側にできる実像で、倒立です。負なら、物体と同じ側にできる虚像で、正立です。<b>例：</b><i>f</i> = ${g(CL.f)} cm で、物体が ${g(CL.ex)} cm の位置にあります。</p>
      <div class="eq">${tex(worked(CL, CL.ex))}</div>
      ${cases(CL)}
      <p>プロジェクターやカメラは実像を使います。物体が <i>F</i> の内側（${g(CL.ex2)} cm）にあると <i>s</i><sub>i</sub> = ${f(si(CL, CL.ex2))} cm で、レンズは虫めがねになり、${mg(CL, CL.ex2).toFixed(0)} 倍の高さの正立像を見せます。</p>`,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: -4, el: 7, dist: 51 }, lit: 'clRay2', look: {}, scene: 'conv',
    fig: "凸レンズ",
  },
  {
    kicker: '17.8', title: "凹レンズ", sub: "中央が薄い：像はいつも虚像",
    body: `
      <p class="lede"><b>凹</b>レンズは中央が薄くなっています。光軸に平行に入った光線は、手前側の焦点から出たかのように広がるので、焦点距離は負で、ここでは <i>f</i> = ${f(DL.f, 0)} cm です。</p>
      <p>主要な光線は次のとおりです。光軸に平行な光線は、手前の <i>F</i> から出たかのように出ます。奥の <i>F</i> に向かう光線は、平行に出ます。中心を通る光線は、そのまま直進します。出ていった光線は交わりませんが、逆にたどる（破線）と、物体の側で交わります。</p>
      <p><b>例：</b>レンズから ${g(DL.ex)} cm の位置にある物体です。</p>
      <div class="eq">${tex(worked(DL, DL.ex))}</div>
      ${cases(DL)}
      <p>凸面鏡と同じように、凹レンズだけでは、像はいつもレンズと <i>F</i> の間にできる<b>虚像で、正立で、縮小された像</b>になります。近視用のレンズは凹レンズです。</p>
      <p>同じ式と同じ符号の決まりが4つすべてに使えます。凹面鏡と凸レンズは <i>f</i> > 0、凸面鏡と凹レンズは <i>f</i> < 0 で、虚像ではいつも <i>s</i><sub>i</sub> < 0 です。</p>`,
    cam: { target: [mid(ST.div, DL.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'dlImage', look: {}, scene: 'div',
    fig: "凹レンズ",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`;
const imgFacts = (scene, O) => s => { const so = M.soOf(scene, s.c), i = si(O, so); return Number.isFinite(i) && Math.abs(i) < 1e4 ? [['s_o', cm(so)], ['s_i', cm(i)], ['|M|', mg(O, so).toFixed(2)], ['image', M.kindOf(O.f, so)]] : [['s_o', cm(so)], ['image', M.kindOf(O.f, so)]]; };
const objFacts = (scene, O) => s => [['s_o', cm(M.soOf(scene, s.c))], ['h_o', cm(O.h)]];
function imagePlates(p, scene, O, optic, rays) {
  return {
    [`${p}Optic`]: { text: optic, facts: () => [['f', cm(O.f)], ...(scene === 'concave' || scene === 'convex' ? [['R', cm(M.R_MIRROR)]] : [])] },
    [`${p}Object`]: { text: `物体：光軸上に立つ高さ ${O.h} cm の赤い矢印。出入りするように動き、${O.stops.map(g).join(', ')} cm の位置で止まります。`, facts: objFacts(scene, O) },
    [`${p}Image`]: { text: "矢印の先の像は、先から出た光線が交わる点（実像、実線）、または逆にたどったときに光線が出てくるように見える点（虚像、薄い色）にできます。", facts: imgFacts(scene, O) },
    [`${p}Ray1`]: { text: rays[0], facts: imgFacts(scene, O) },
    [`${p}Ray2`]: { text: rays[1], facts: imgFacts(scene, O) },
    [`${p}Ray3`]: { text: rays[2], facts: imgFacts(scene, O) },
  };
}
const deg = x => `${x.toFixed(1)}°`;
export const PLATES = {
  smooth: { text: "なめらかに磨かれた面。法線がどこでも同じ向きなので、平行な光線は平行なまま反射します。これが鏡面反射で、像をつくります。", facts: s => [['θ_i', deg(M.reflTheta(s.c))], ['θ_r', deg(M.reflTheta(s.c))]] },
  rough: { text: "ざらざらした面を、傾いた小さな面の集まりとして描いたもの。各光線は、それぞれの小さな面の法線に対して θ_i = θ_r に従うので、平行な光線は散らばります。これが乱反射です。", facts: () => [] },
  specRays: { text: "鏡に当たる4本の平行な光線。どれも同じ角度で面に当たり、同じ角度で出ていくので、平行なままです。", facts: s => [["θ_i = θ_r", deg(M.reflTheta(s.c))]] },
  diffRays: { text: "ざらざらした面に当たる同じ4本の平行な光線。反射の法則はどの光線でも成り立ち、違うのは法線だけです。", facts: () => [] },
  reflNormal: { text: "法線：光線が当たる点で面に垂直な線。入射角（赤）と反射角（青）は、面からではなく、どちらもこの線から測ります。", facts: s => [['θ_i', deg(M.reflTheta(s.c))], ['θ_r', deg(M.reflTheta(s.c))]] },
  plMirror: { text: "平面鏡。焦点距離は無限大（1/f = 0）なので、鏡の式から s_i = −s_o となります。", facts: () => [['f', '∞']] },
  plObject: { text: `物体：高さ ${M.PLANE.h} cm の赤い矢印。鏡から ${M.PLANE.lo} cm と ${M.PLANE.hi} cm の間を動きます。`, facts: s => [['s_o', cm(M.planeSo(s.c))]] },
  plImage: { text: "像：虚像（光は届かない）で、正立、同じ大きさで、物体が鏡の手前にある距離と同じだけ鏡の奥にできます。", facts: s => [['s_i', cm(-M.planeSo(s.c))], ['|M|', '1.00']] },
  plRays: { text: "矢印の先から出る3本の光線。どれも θ_r = θ_i で反射して広がります。逆にたどる（破線）と、3本とも像の先端で交わります。", facts: s => [['s_o', cm(M.planeSo(s.c))]] },
  ...imagePlates('cv', 'concave', CV, `半径 ${g(M.R_MIRROR)} cm の球面の一部である凹面鏡。光軸に平行な光線は、手前 ${g(CV.f)} cm にある F を通って反射します。`,
    ["光軸に平行に届き、F を通って反射します（物体が F の内側にあるときは、奥の1点から出たかのように遠ざかります）。", "F を通り（物体が F の内側にあるときは、F の方向から来て）、光軸に平行に反射します。", "鏡の中心である頂点に当たります。そこでは法線が光軸なので、光軸の反対側へ同じ角度で反射します。"]),
  ...imagePlates('cx', 'convex', CX, `半径 ${g(M.R_MIRROR)} cm の凸面鏡。焦点は奥 ${g(-CX.f)} cm にあり、f = ${f(CX.f, 0)} cm です。`,
    ["光軸に平行に届き、鏡の奥の F から来たかのように反射します。", "鏡の奥の F に向かって進み、光軸に平行に反射します。", "頂点に当たり、光軸の反対側へ同じ角度で反射します。"]),
  ...imagePlates('cl', 'conv', CL, `薄い凸レンズ、f = +${g(CL.f)} cm：焦点は両側の ${g(CL.f)} cm のところにあります。`,
    ["光軸に平行に届き、奥の焦点を通って出ていきます（物体が F の内側にあるときは、そこから出たかのように）。", "手前の焦点を通り（またはその方向から来て）、光軸に平行に出ていきます。", "レンズの中心を通ります。そこでは2つの面が平行なので、そのまま直進します。"]),
  ...imagePlates('dl', 'div', DL, `薄い凹レンズ、f = ${f(DL.f, 0)} cm。`,
    ["光軸に平行に届き、手前の焦点から来たかのように出ていきます。", "奥の焦点に向かって進み、光軸に平行に出ていきます。", "レンズの中心を通り、そのまま直進します。"]),
  glass: { text: `ガラス、n = ${M.N_GLASS.toFixed(2)}：光はその中を c/n = ${(M.V_GLASS / 1e8).toFixed(2)} × 10⁸ m/s で進みます。光の粒は同じ割合で届き続けるので、遅くなるところでは詰まって並びます。`, facts: () => [['n', M.N_GLASS.toFixed(2)], ['v', `${(M.V_GLASS / 1e8).toFixed(2)} × 10⁸ m/s`]] },
  snNormal: { text: "光線が横切る点での法線。2つの角度はどちらもこの線から測ります。", facts: s => { const a = M.snellTheta(s.c); return [['θ₁', deg(a)], ['θ₂', deg(M.snellOut(S.n1, S.n2, a))]]; } },
  snIn: { text: "空気中の光線。法線から θ₁ の角度でガラスに当たります。", facts: s => { const a = M.snellTheta(s.c); return [['θ₁', deg(a)], ["n₁ sin θ₁", (S.n1 * M.sind(a)).toFixed(3)]]; } },
  snOut: { text: "ガラスの中の屈折した光線。ガラスのほうが屈折率が大きいので法線に近づく向きに曲がり、n₂ sin θ₂ は n₁ sin θ₁ に等しくなります。", facts: s => { const a = M.snellTheta(s.c), b = M.snellOut(S.n1, S.n2, a); return [['θ₂', deg(b)], ["n₂ sin θ₂", (S.n2 * M.sind(b)).toFixed(3)]]; } },
  snBack: { text: "光の一部は面で反射し、入射したときと同じ角度で出ていきます。", facts: s => [['θ_r', deg(M.snellTheta(s.c))]] },
  block: { text: "半円柱のガラス。平らな面の中心をねらった光は、曲面側から半径に沿って、つまりそこでの法線に沿って入るので、入るときには曲がりません。", facts: () => [['n', M.N_GLASS.toFixed(2)]] },
  tirNormal: { text: "平らな面の、光線が届く点での法線。", facts: s => [['θ₁', deg(M.tirTheta(s.c))]] },
  critical: { text: "臨界角：屈折した光線が面に沿って 90° で出ていくことになる入射角。", facts: () => [["sin θc = n₂/n₁", (M.N_AIR / M.N_GLASS).toFixed(3)], ['θc', deg(M.CRIT)]] },
  tirIn: { text: "ガラスの中で、平らな面に向かう光線。", facts: s => [['θ₁', deg(M.tirTheta(s.c))], ['θc', deg(M.CRIT)]] },
  tirOut: { text: "空気中へ出ていく光線。法線から遠ざかる向きに曲がります。θ₁ が臨界角に近づくにつれて弱くなり、それを超えると消えます。", facts: s => { const b = M.snellOut(M.N_GLASS, M.N_AIR, M.tirTheta(s.c)); return [['θ₂', Number.isFinite(b) ? deg(b) : 'none']]; } },
  tirBack: { text: "反射した光線。臨界角より小さいときは光の一部だけを運び、それを超えるとすべてを運びます。全反射です。", facts: s => [['θ₁', deg(M.tirTheta(s.c))], ['now', M.tirTheta(s.c) >= M.CRIT ? "全反射" : "一部が反射"]] },
};
