// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, UNIT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -5e-4 ? '-' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2) + '';
const CL = M.CONV, DL = M.DIV, S = M.SURF, P = M.PAIR, PX = M.PAIR_EX;
const si = (O, so) => M.imageAt(O.f, so);
const mid = (X, [x0, x1]) => X + (x0 + x1) / 2 * UNIT;
const cases = O => `<table class="data">
        <tr><th><i>s</i><sub>o</sub> (cm)</th><th><i>s</i><sub>i</sub> (cm)</th><th><i>M</i></th><th>상</th></tr>
        ${O.stops.map(so => `<tr><td>${g(so)}</td><td>${f(si(O, so), 2)}</td><td>${f(M.magOf(O.f, so), 2)}</td><td>${M.kindOf(O.f, so)}</td></tr>`).join('')}
      </table>`;
const worked = (O, so) => String.raw`\begin{aligned}\frac{1}{s_i} &= \frac{1}{f} - \frac{1}{s_o} = \frac{1}{${t(O.f, 0)}} - \frac{1}{${g(so)}} \\ s_i &= ${t(si(O, so), 2)}\ \text{cm} \\ M &= -\frac{s_i}{s_o} = ${t(M.magOf(O.f, so), 2)}\end{aligned}`;

export const PAGES = [
  {
    kicker: "3장", title: "굴절과 렌즈", sub: "곡면, 얇은 렌즈, 렌즈 한 쌍",
    body: `
      <p class="lede">렌즈는 유리의 두 곡면입니다. 각 면은 스넬의 법칙으로 빛을 꺾고, 곡률은 물체의 한 점에서 나온 모든 광선이 상의 한 점을 향해 꺾이도록 정해져 있습니다.</p>
      <p>그림에서 빨간 화살표는 볼록 렌즈의 축을 따라 미끄러집니다. 화살표 끝에서 나온 세 광선이 렌즈를 지나 파란 상에서 만납니다. 화살표가 초점 바깥에 있을 때 상은 실상이고 거꾸로이며, 초점 안쪽으로 오면 허상이고 바로 섭니다.</p>
      <p>이 단원은 곡면 하나로 렌즈를 만들고, 모양으로부터 초점거리를 구하며(렌즈 제작자 공식), 볼록 렌즈와 오목 렌즈의 얇은 렌즈 공식을 풀고, 이어서 렌즈 두 개를 함께 놓습니다. 이것이 모든 광학 기기의 출발점입니다.</p>
    `,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: 4, el: 7, dist: 56 }, lit: 'clImage', look: {}, scene: 'conv',
    fig: "렌즈가 상을 만든다",
  },
  {
    kicker: '3.1', title: "곡면에서의 굴절", sub: "면 하나만으로도 상이 맺힌다",
    body: `
      <p class="lede">공기 중의 한 점에서 나온 빛이 유리 막대의 둥근 끝에 닿습니다. 각 광선은 곡률 중심을 향하는 법선에 대해 저마다 다른 각도로 표면에 닿고, 스넬의 법칙으로 꺾입니다. 축 가까이에서는 모두 유리 속 한 점을 향해 꺾입니다.</p>
      <p>근축 광선에서는 sin θ ≈ θ이고, 기하학적으로 굴절률 <i>n</i><sub>1</sub>과 <i>n</i><sub>2</sub> 사이의 구면 하나에 대해 다음 식이 나옵니다.</p>
      <div class="eq">${tex(String.raw`\frac{n_1}{s_o} + \frac{n_2}{s_i} = \frac{n_2 - n_1}{R}`)}</div>
      <p>곡률 중심이 표면 뒤쪽 유리 안에 있으므로 여기서 <i>R</i>은 양수입니다. <i>R</i> = +${S.R} cm, <i>n</i><sub>2</sub> = ${S.n2.toFixed(2)}, 광원이 ${S.ex} cm 떨어져 있다면:</p>
      <div class="eq">${tex(String.raw`\frac{${S.n2.toFixed(2)}}{s_i} = \frac{${(S.n2 - S.n1).toFixed(2)}}{${S.R}} - \frac{${S.n1.toFixed(2)}}{${S.ex}} \quad\Rightarrow\quad s_i = ${M.SURF_EX.toFixed(0)}\ \text{cm}`)}</div>
      <p>아주 먼 곳에서 온 빛(<i>s</i><sub>o</sub> → ∞)은 안쪽 <i>n</i><sub>2</sub><i>R</i>/(<i>n</i><sub>2</sub> − <i>n</i><sub>1</sub>) = ${M.SURF_F2.toFixed(0)} cm에 초점을 맺습니다. 눈의 각막이 이렇게 작동하며, 눈의 초점 맞추기 대부분은 이 곡면 하나가 합니다.</p>
      <p>평면은 <i>R</i> → ∞인 경우로, <i>s</i><sub>i</sub> = −(<i>n</i><sub>2</sub>/<i>n</i><sub>1</sub>)<i>s</i><sub>o</sub>가 되고 이것이 <b>겉보기 깊이</b>입니다. 물속을 내려다볼 때 깊이 ${M.FISH.depth} cm에 있는 물고기는 겨우 ${M.FISH_SEEN.toFixed(0)} cm 깊이에 있는 것처럼 보이며(${M.FISH.depth} × ${M.N_AIR.toFixed(2)}/${M.N_WATER}), 그래서 수영장이 실제보다 얕아 보입니다.</p>
    `,
    cam: { target: [ST.surface + 1.3, 0, 0], az: 0, el: 6, dist: 44 }, lit: 'surfRays', look: {}, scene: 'surface',
    fig: "유리 곡면",
  },
  {
    kicker: '3.2', title: "렌즈 제작자 공식", sub: "모양으로 구하는 초점거리",
    body: `
      <p class="lede">얇은 렌즈는 서로 가까이 있는 두 면입니다. 첫 번째 면은 유리 속에 상을 만들고, 그 상이 두 번째 면의 물체가 됩니다. 두께를 무시하고 단일 면 식을 두 번 적용하면 <b>렌즈 제작자 공식</b>이 나옵니다.</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = (n - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)`)}</div>
      <p>각 <i>R</i>은 곡률 중심이 렌즈 너머(빛이 나가는 쪽)에 있을 때 양수입니다. 대칭인 양볼록 렌즈는 <i>R</i><sub>1</sub> = +<i>R</i>, <i>R</i><sub>2</sub> = −<i>R</i>입니다. <i>n</i> = ${M.LM.n.toFixed(2)}, <i>R</i> = ${M.LM.ex} cm이면:</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = ${(M.LM.n - 1).toFixed(2)}\left(\frac{1}{${M.LM.ex}} + \frac{1}{${M.LM.ex}}\right) \quad\Rightarrow\quad f = ${M.LM_EX.toFixed(0)}\ \text{cm}`)}</div>
      <p>한쪽 면을 평평하게 하면(<i>R</i><sub>2</sub> → ∞) <i>f</i>는 두 배인 ${M.PCX.toFixed(0)} cm가 됩니다. 그림에서 <i>R</i>은 ${M.LM.hi} cm에서 ${M.LM.lo} cm까지 줄었다가 돌아옵니다. 렌즈가 더 심하게 휠수록 초점은 더 가까워집니다.</p>
      <p><i>n</i> − 1이라는 인자는 사실 <i>n</i><sub>렌즈</sub>/<i>n</i><sub>주변</sub> − 1입니다. 같은 렌즈를 물속에 넣으면 이 인자는 ${(M.LM.n - 1).toFixed(2)}에서 ${(M.LM.n / M.N_WATER - 1).toFixed(3)}로 떨어지고, 초점거리는 ${M.LM_WATER.toFixed(0)} cm로 늘어납니다. 눈은 공기에서 조직으로 넘어가는 각막의 굴절 차에 의존하므로, 물속에서 물안경 없이는 흐리게 보입니다.</p>
      <p>안경사는 초점거리 대신 <b>굴절력</b>을 말합니다. <i>f</i>가 미터 단위일 때 <i>P</i> = 1/<i>f</i>이며 단위는 디옵터(D)입니다. ${M.LM_EX.toFixed(0)} cm 렌즈는 +${M.power(M.LM_EX).toFixed(0)} D입니다.</p>
    `,
    cam: { target: [ST.lensmaker + 3, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'lmFocus', look: {}, scene: 'lensmaker',
    fig: "곡률로 구하는 렌즈의 초점거리",
  },
  {
    kicker: '3.3', title: "볼록 렌즈", sub: "얇은 렌즈 공식",
    body: `
      <p class="lede">얇은 렌즈는 거울과 같은 식을 따르며, 실상일 때 상은 반대쪽에 생깁니다.</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_o} + \frac{1}{s_i} = \frac{1}{f}, \qquad M = -\frac{s_i}{s_o}`)}</div>
      <p>세 주요 광선이 상의 위치를 알려 줍니다. 축에 평행하게 들어와 먼 쪽 초점을 지나 나가는 광선, 가까운 쪽 초점을 지나 들어와 평행하게 나가는 광선, 중심을 지나 곧장 가는 광선(그곳에서는 두 면이 평행하고 렌즈가 얇습니다)입니다. <i>f</i> = +${CL.f} cm이고 물체가 ${g(CL.ex)} cm 떨어져 있다면:</p>
      <div class="eq">${tex(worked(CL, CL.ex))}</div>
      ${cases(CL)}
      <p>2<i>f</i> 바깥에서는 카메라나 눈처럼 실상이고, 도립이며, 축소됩니다. <i>f</i>와 2<i>f</i> 사이에서는 프로젝터처럼 실상이고, 도립이며, 확대됩니다. <i>f</i> 안쪽에서는 돋보기처럼 허상이고, 바로 서며, 확대됩니다.</p>
    `,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: 4, el: 7, dist: 56 }, lit: 'clRay1', look: {}, scene: 'conv',
    fig: "볼록 렌즈",
  },
  {
    kicker: '3.4', title: "오목 렌즈", sub: "가운데가 얇음, 항상 허상",
    body: `
      <p class="lede"><b>오목</b> 렌즈는 가운데가 얇습니다. 렌즈 제작자 공식에 따르면 초점거리가 음수입니다. 평행 광선은 가까운 쪽의 초점에서 나온 것처럼 퍼집니다. 여기서 <i>f</i> = ${f(DL.f, 0)} cm입니다.</p>
      <p>주요 광선: 평행하게 들어와 가까운 쪽 <i>F</i>에서 나온 것처럼 나가는 광선, 먼 쪽 <i>F</i>를 향해 들어와 평행하게 나가는 광선, 중심을 지나 곧장 가는 광선. 나가는 광선은 서로 만나지 않고, 거꾸로 따라가면(점선) 물체 쪽에서 만납니다. 물체가 ${g(DL.ex)} cm 떨어져 있다면:</p>
      <div class="eq">${tex(worked(DL, DL.ex))}</div>
      ${cases(DL)}
      <p>실제 물체의 상은 항상 렌즈와 <i>F</i> 사이에 생기는 <b>허상이고, 바로 서며, 축소</b>됩니다. 근시용 안경은 오목 렌즈이며, 이 렌즈는 ${f(M.power(DL.f), 0)} D입니다(4단원).</p>
    `,
    cam: { target: [mid(ST.div, DL.x), 0, 0], az: 4, el: 7, dist: 54 }, lit: 'dlImage', look: {}, scene: 'div',
    fig: "오목 렌즈",
  },
  {
    kicker: '3.5', title: "렌즈 두 개로 된 계", sub: "한 렌즈의 상이 다음 렌즈의 물체가 된다",
    body: `
      <p class="lede">렌즈가 두 개일 때는 첫 번째 렌즈의 상을 구하고, 그것을 두 번째 렌즈의 물체로 다룹니다. 배율은 곱해집니다.</p>
      <p>그림에서 렌즈 1(<i>f</i><sub>1</sub> = +${P.f1} cm) 앞 ${P.so1} cm에 물체가 있으므로 그 상은 ${f(PX.si1, 0)} cm에 도립으로 생기고 <i>M</i><sub>1</sub> = ${f(PX.m1, 0)}입니다. 렌즈 2(<i>f</i><sub>2</sub> = +${P.f2} cm)는 렌즈 1 뒤 ${P.ex} cm에 있으므로 그 상은 렌즈 2 앞 ${f(PX.so2, 0)} cm에 있습니다.</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_{i2}} = \frac{1}{${P.f2}} - \frac{1}{${f(PX.so2, 0)}} \;\Rightarrow\; s_{i2} = ${f(PX.si2, 0)}\ \text{cm}, \qquad M = M_1 M_2 = (${t(PX.m1, 0)})(${t(PX.m2, 0)}) = ${t(PX.m, 0)}`)}</div>
      <p>최종 상은 실상이고, 바로 서며, 높이가 물체의 두 배이고, 렌즈 1에서 ${f(PX.x2, 0)} cm 떨어져 있습니다. 렌즈 2가 ${P.lo} cm와 ${P.hi} cm 사이를 움직이는 동안 첫 번째 상은 그대로이고, 최종 상은 미끄러지며 크기가 바뀝니다.</p>
      <p>맞닿은 얇은 렌즈는 굴절력이 그냥 더해집니다. <i>P</i> = <i>P</i><sub>1</sub> + <i>P</i><sub>2</sub>이므로 +${M.power(M.TOUCH.f1).toFixed(0)} D 렌즈와 ${f(M.power(M.TOUCH.f2), 0)} D 렌즈를 맞대면 +${M.power(M.TOUCH_F).toFixed(0)} D, <i>f</i> = ${M.TOUCH_F.toFixed(1)} cm인 렌즈 하나처럼 작용합니다. <i>d</i>만큼 떨어져 있을 때 이 쌍의 초점거리는 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = \frac{1}{f_1} + \frac{1}{f_2} - \frac{d}{f_1 f_2}`)}</div>
    `,
    cam: { target: [ST.pair + 5, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'image2', look: {}, scene: 'pair',
    fig: "나란히 놓인 두 렌즈",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`;
const fx = (s, k, fn) => fn(M.T(s, k));
const imgFacts = (scene, O) => s => fx(s, scene, c => { const so = M.soOf(scene, c), i = si(O, so); return Number.isFinite(i) && Math.abs(i) < 1e4 ? [["<i>s</i><sub>o</sub>", cm(so)], ["<i>s</i><sub>i</sub>", cm(i)], ['M', M.magOf(O.f, so).toFixed(2)], ['image', M.kindOf(O.f, so)]] : [["<i>s</i><sub>o</sub>", cm(so)], ['image', M.kindOf(O.f, so)]]; });
function imagePlates(p, scene, O, optic, rays) {
  return {
    [`${p}Optic`]: { text: optic, facts: () => [['f', cm(O.f)], ['P', `${f(M.power(O.f), 0)} D`]] },
    [`${p}Object`]: { text: `물체: 축 위에 있는 키 ${O.h} cm의 빨간 화살표. 안팎으로 미끄러지며 ${O.stops.map(g).join(', ')} cm에서 멈춥니다.`, facts: s => fx(s, scene, c => [["<i>s</i><sub>o</sub>", cm(M.soOf(scene, c))], ["<i>h</i><sub>o</sub>", cm(O.h)]]) },
    [`${p}Image`]: { text: "화살표 끝의 상은 끝에서 나온 광선이 만나는 곳(실상, 실선)이거나, 거꾸로 따라갔을 때 광선이 나오는 것처럼 보이는 곳(허상, 옅은 색)이다.", facts: imgFacts(scene, O) },
    [`${p}Ray1`]: { text: rays[0], facts: imgFacts(scene, O) },
    [`${p}Ray2`]: { text: rays[1], facts: imgFacts(scene, O) },
    [`${p}Ray3`]: { text: rays[2], facts: imgFacts(scene, O) },
  };
}
export const PLATES = {
  rod: { text: `굴절률 ${S.n2.toFixed(2)}인 유리 막대. 끝은 반지름 ${S.R} cm로 둥글고 곡률 중심은 유리 속에 있습니다.`, facts: () => [['n₂', S.n2.toFixed(2)], ['R', cm(S.R)], ['F′', cm(M.SURF_F2)]] },
  surfObject: { text: "공기 중 축 위의 점광원. 광선이 유리를 향해 퍼집니다.", facts: s => fx(s, 'surface', c => [["<i>s</i><sub>o</sub>", cm(M.surfSo(c))]]) },
  surfImage: { text: "상: 굴절한 광선이 만나는 유리 속의 점.", facts: s => fx(s, 'surface', c => [["<i>s</i><sub>i</sub>", cm(M.surfImage(M.surfSo(c)))]]) },
  surfRays: { text: "광원에서 나온 광선. 각 광선은 곡률 중심을 향하는 저마다의 법선에서 스넬의 법칙으로 꺾이며, 축 가까이에서는 모두 상에서 만납니다.", facts: s => fx(s, 'surface', c => { const so = M.surfSo(c); return [["<i>s</i><sub>o</sub>", cm(so)], ["<i>s</i><sub>i</sub>", cm(M.surfImage(so))]]; }) },
  lmLens: { text: `굴절률 ${M.LM.n.toFixed(2)}인 대칭 양볼록 렌즈. R이 작아지면 면이 더 심하게 휘고 렌즈가 더 두꺼워집니다.`, facts: s => fx(s, 'lensmaker', c => [["R₁ = −R₂", cm(M.lmR(c))]]) },
  lmFocus: { text: "초점: 축에 평행한 광선이 렌즈를 지난 뒤 교차하는 곳.", facts: s => fx(s, 'lensmaker', c => { const R = M.lmR(c), fl = M.lensmaker(M.LM.n, R, -R); return [['f', cm(fl)], ['P', `${M.power(fl).toFixed(1)} D`]]; }) },
  lmRays: { text: "축에 평행한 광선이 렌즈에서 각각 초점을 향해 꺾입니다.", facts: s => fx(s, 'lensmaker', c => { const R = M.lmR(c); return [['f', cm(M.lensmaker(M.LM.n, R, -R))]]; }) },
  ...imagePlates('cl', 'conv', CL, `얇은 볼록 렌즈, f = +${g(CL.f)} cm: 양쪽으로 ${g(CL.f)} cm 떨어진 곳에 초점이 있다.`,
    ["축에 평행하게 들어와 먼 쪽 초점을 지나 나갑니다(F 안쪽의 물체라면 가까운 쪽 초점에서 나온 것처럼).", "가까운 쪽 초점을 지나(또는 그 방향에서 나와) 축에 평행하게 나간다.", "두 면이 평행한 렌즈 중심을 지나 곧장 갑니다."]),
  ...imagePlates('dl', 'div', DL, `얇은 오목 렌즈, f = ${f(DL.f, 0)} cm.`,
    ["축에 평행하게 들어와 가까운 쪽 초점에서 나오는 것처럼 나간다.", "먼 쪽 초점을 향해 들어와 축에 평행하게 나간다.", "렌즈 중심을 지나 곧장 갑니다."]),
  lens1: { text: `렌즈 1, 볼록, f₁ = +${P.f1} cm.`, facts: () => [['f₁', cm(P.f1)], ["<i>s</i><sub>o1</sub>", cm(P.so1)], ["<i>s</i><sub>i1</sub>", cm(PX.si1)]] },
  lens2: { text: `렌즈 2, 볼록, f₂ = +${P.f2} cm. 렌즈 1에서 ${P.lo} cm와 ${P.hi} cm 사이를 미끄러집니다.`, facts: s => fx(s, 'pair', c => { const d = M.pairD(c), r = M.pairImage(d); return [['d', cm(d)], ["<i>s</i><sub>o2</sub>", cm(r.so2)], ["<i>s</i><sub>i2</sub>", cm(r.si2)]]; }) },
  pairObject: { text: `물체, 키 ${P.h} cm, 렌즈 1 앞 ${P.so1} cm.`, facts: () => [['h', cm(P.h)]] },
  image1: { text: "렌즈 1이 만드는 상: 실상, 도립, 같은 크기. 렌즈 2는 이것을 물체로 봅니다.", facts: () => [['at', cm(PX.si1)], ['M₁', f(PX.m1, 2)]] },
  image2: { text: "렌즈 2가 첫 번째 상으로 만드는 최종 상. 두 번 뒤집혀서 바로 섭니다.", facts: s => fx(s, 'pair', c => { const r = M.pairImage(M.pairD(c)); return [["렌즈 1에서", cm(r.x2)], ['M', f(r.m, 2)]]; }) },
  pairRays: { text: "물체 끝에서 나온 세 광선이 두 렌즈를 지나갑니다. 첫 번째 상에서 교차하고, 최종 상에서 다시 교차합니다.", facts: () => [] },
};
