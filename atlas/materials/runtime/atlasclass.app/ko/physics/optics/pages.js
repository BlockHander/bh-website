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
        <tr><th><i>s</i><sub>o</sub> (cm)</th><th><i>s</i><sub>i</sub> (cm)</th><th>|<i>M</i>|</th><th>상</th></tr>
        ${O.stops.map(so => `<tr><td>${g(so)}</td><td>${f(si(O, so))}</td><td>${mg(O, so).toFixed(2)}</td><td>${M.kindOf(O.f, so)}</td></tr>`).join('')}
      </table>`;
// the worked mirror / lens equation for object distance so
const worked = (O, so) => String.raw`\begin{aligned}\frac{1}{s_i} &= \frac{1}{f} - \frac{1}{s_o} = \frac{1}{${t(O.f, 0)}} - \frac{1}{${g(so)}} \\ s_i &= ${t(si(O, so))}\ \text{cm} \\ |M| &= \left|\frac{s_i}{s_o}\right| = \frac{${f(Math.abs(si(O, so)))}}{${g(so)}} = ${mg(O, so).toFixed(2)}\end{aligned}`;

export const PAGES = [
  {
    kicker: "17장", title: "기하 광학", sub: "거울, 굴절, 렌즈",
    body: `
      <p class="lede">물체의 모든 점에서 나온 빛은 직선으로 퍼져 나간다. 거울이나 렌즈는 그 직선들을 꺾어서, 각 점에서 나온 빛이 다시 한곳으로 모이게 하거나 모이는 것처럼 보이게 한다. 그 모이는 곳이 상이다.</p>
      <p>그림에서는 빨간 화살표가 볼록 렌즈의 축을 따라 움직인다. 화살표 끝에서 나온 광선 세 개가 렌즈를 지나 반대편에서 만나고, 거기에 파란 상이 거꾸로 서 있다. 물체를 초점 안쪽으로 옮기면 광선은 더 이상 만나지 않는다. 거꾸로 따라가 보면 물체와 같은 쪽에 있는 바로 선 상에서 나오는 것처럼 보인다.</p>
      <p>이 단원은 빛을 광선으로 다룬다. 빛이 어떻게 반사하는지, 한 물질에서 다른 물질로 들어갈 때 어떻게 꺾이는지, 그리고 거울과 렌즈가 이 둘을 이용해 어떻게 상을 만드는지를 광선 도형과 식 하나로 구한다.</p>`,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: 4, el: 7, dist: 48 }, lit: 'clImage', look: {}, scene: 'conv',
    fig: "렌즈가 상을 만든다",
  },
  {
    kicker: '17.1', title: "반사", sub: "들어가는 각과 나오는 각은 같다",
    body: `
      <p class="lede">빛은 파동으로서 광원에서 바깥으로 나아간다. <b>광선</b>은 파동이 나아가는 방향으로, 파면에 수직으로 그은 선이다. 레이저 빔은 광선 하나에 가깝다.</p>
      <p>빛이 만나는 틈이나 물체가 파장보다 훨씬 클 때는 광선으로 빛을 잘 설명할 수 있다. 빛이 모서리를 돌아 휘거나 자기 자신과 겹치는 경우(회절과 간섭)에는 맞지 않으며, 그때는 파동의 관점이 필요하다.</p>
      <p>빛이 표면에서 반사할 때 각은 <b>법선</b>, 곧 광선이 닿는 곳에서 표면에 수직인 선에서부터 잰다. <b>반사 법칙</b>은 다음과 같다:</p>
      <div class="eq">${tex(String.raw`\theta_i = \theta_r`)}</div>
      <p>입사 광선, 법선, 반사 광선은 모두 한 평면 위에 있다. 법선에서 ${f(M.REFL_EX, 0)}° 벗어나 닿은 광선은 반대쪽으로 법선에서 ${f(M.REFL_EX, 0)}° 벗어나 나가므로, 광선은 들어갈 때와 나올 때 사이에 ${f(180 - 2 * M.REFL_EX, 0)}°만큼 꺾인다.</p>
      <p>거울이나 잔잔한 물처럼 매끄러운 표면은 어디서나 법선이 같으므로 평행한 빔은 반사된 뒤에도 평행하다. 이것이 상을 만드는 <b>정반사</b>이다. 종이처럼 거친 표면은 광선마다 법선이 다르다. 모든 광선이 여전히 θ<sub>i</sub> = θ<sub>r</sub>를 따르지만 사방으로 흩어져 나간다. 이것이 <b>난반사</b>이며, 어디서나 표면을 볼 수 있게 하지만 상은 만들지 못한다.</p>`,
    cam: { target: [ST.refl + 0.6, 1.8, 0], az: 0, el: 8, dist: 50 }, lit: 'reflNormal', look: {}, scene: 'refl',
    fig: "정반사와 난반사",
  },
  {
    kicker: '17.2', title: "평면 거울 속의 상", sub: "거울 앞만큼 거울 뒤에 있다",
    body: `
      <p class="lede">광선은 물체의 끝에서 모든 방향으로 나간다. 평면 거울에 닿은 광선은 각각 θ<sub>i</sub> = θ<sub>r</sub>로 반사하고, 반사된 광선들은 퍼져 나간다.</p>
      <p>이 광선들을 받은 눈은 그것을 직선으로 거꾸로 따라가고, 광선들은 모두 거울 뒤의 한 점에서 나오는 것처럼 보인다. 그 점이 <b>상</b>의 끝이다. 실제로 빛이 그곳에 도달하지는 않으므로 <b>허상</b>이며, 거기에 스크린을 놓아도 상을 받을 수 없다.</p>
      <p>같은 각의 기하학에 따라 상은 거울 앞의 물체와 똑같은 거리만큼 거울 뒤에 생기고, 크기가 같으며 바로 서 있다:</p>
      <div class="eq">${tex(String.raw`s_i = -s_o, \qquad |M| = \left|\frac{h_i}{h_o}\right| = 1`)}</div>
      <p>마이너스 부호는 거울 뒤에 있는 상을 나타내는 부호 규약이다. <b>허상</b>의 상거리는 음수이다. 평면 거울 앞 ${f(M.PLANE.ex, 0)} cm에 있는 물체의 상은 <i>s</i><sub>i</sub> = ${f(-M.PLANE.ex, 0)} cm에 있고, 유리 뒤 ${f(M.PLANE.ex, 0)} cm이다. 평면 거울은 반지름이 무한대인 구면 거울이므로 초점 거리도 무한대이고 1/<i>f</i> = 0이다.</p>`,
    cam: { target: [mid(ST.plane, M.PLANE.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'plImage', look: {}, scene: 'plane',
    fig: "평면 거울",
  },
  {
    kicker: '17.3', title: "오목 거울", sub: "모으는 거울, 그리고 상이 생기는 곳",
    body: `
      <p class="lede"><b>오목</b> 거울은 숟가락 안쪽처럼 휘어 있으며, 반지름이 <i>R</i>인 구의 일부로 그 중심 <i>C</i>가 거울 앞쪽에 있다. 축에 평행하게 들어온 광선은 <i>C</i>까지의 중간에 있는 한 점, 곧 <b>초점</b> <i>F</i>를 지나 반사한다:</p>
      <div class="eq">${tex(String.raw`f \approx \frac{R}{2} = \frac{${g(M.R_MIRROR)}\ \text{cm}}{2} = ${g(CV.f)}\ \text{cm}`)}</div>
      <p>물체 끝에서 나온 <b>주요 광선</b> 세 개로 상의 위치를 찾는다. 축에 평행한 광선은 <i>F</i>를 지나 반사하고, <i>F</i>를 지나는 광선은 평행하게 반사하며, 거울 중심으로 가는 광선은 축의 반대쪽으로 같은 각으로 반사한다. 이들이 만나는 곳이 상이다. 두 개면 충분하고, 세 번째는 확인용이다.</p>
      <p><b>거울 방정식</b>은 같은 답을 계산으로 구해 준다:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}\frac{1}{s_i} + \frac{1}{s_o} = \frac{1}{f} \\ |M| = \left|\frac{h_i}{h_o}\right| = \left|\frac{s_i}{s_o}\right|\end{gathered}`)}</div>
      <p>오목 거울은 <i>f</i> > 0이다. <i>s</i><sub>i</sub>가 양수이면 거울 앞에 빛이 실제로 모이는 <b>실상</b>이며 도립이다. <i>s</i><sub>i</sub>가 음수이면 거울 뒤의 허상이며 정립이다. <b>예제:</b> ${g(CV.ex)} cm 떨어진 물체:</p>
      <div class="eq">${tex(worked(CV, CV.ex))}</div>
      ${cases(CV)}
      <p>멀리 있으면 상은 작고 <i>F</i> 가까이에 생긴다. <i>C</i>에서는 크기가 같다. <i>C</i>와 <i>F</i> 사이에서는 확대되고 멀리 생기며, <i>F</i>에서는 광선이 평행하게 나가 상이 없다. <i>F</i> 안쪽에서는 상이 허상이고 정립이며 확대된다. 면도용 거울이 그렇다.</p>`,
    cam: { target: [mid(ST.concave, CV.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cvImage', look: {}, scene: 'concave',
    fig: "오목 거울",
  },
  {
    kicker: '17.4', title: "볼록 거울", sub: "퍼뜨리는 거울: 항상 작고 정립",
    body: `
      <p class="lede"><b>볼록</b> 거울은 숟가락 뒷면처럼 물체 쪽으로 불룩하다. 중심과 초점이 거울 뒤에 있으므로 초점 거리는 음수이다. 여기서는 <i>f</i> = ${f(CX.f, 0)} cm이다.</p>
      <p>평행 광선은 거울 뒤의 <i>F</i>에서 나오는 것처럼 퍼져서 반사한다. 주요 광선도 이 점만 바꾸면 같은 방식으로 쓸 수 있다. 축에 평행한 광선은 <i>F</i>에서 나오는 것처럼 나가고, <i>F</i>를 향하는 광선은 평행하게 나가며, 중심으로 가는 광선은 같은 각으로 나간다. 반사된 광선들은 결코 만나지 않는다. 거꾸로 따라가면(점선) 거울 뒤에서 만난다.</p>
      <p><b>예제:</b> 거울 앞 ${g(CX.ex)} cm에 있는 물체:</p>
      <div class="eq">${tex(worked(CX, CX.ex))}</div>
      ${cases(CX)}
      <p>물체가 어디에 있든 상은 거울과 <i>F</i> 사이에 생기는 <b>허상이고 정립이며 축소된 상</b>이다. 그래서 볼록 거울을 자동차와 가게에 쓴다. 작은 그림 안에 넓은 시야를 보여 주기 때문이다.</p>
      <p>평면 거울은 두 종류의 중간에 있다. <i>R</i>이 한없이 커지면 <i>f</i>도 그렇게 되고, 거울 방정식은 <i>s</i><sub>i</sub> = −<i>s</i><sub>o</sub>를 준다.</p>`,
    cam: { target: [mid(ST.convex, CX.x), 0, 0], az: -4, el: 7, dist: 46 }, lit: 'cxImage', look: {}, scene: 'convex',
    fig: "볼록 거울",
  },
  {
    kicker: '17.5', title: "굴절", sub: "n = c/v와 스넬 법칙",
    body: `
      <p class="lede">빛은 물질 속에서 진공에서보다 느리다. <b>굴절률</b>은 두 속력을 비교한다:</p>
      <div class="eq">${tex(String.raw`n = \frac{c}{v}`)}</div>
      <p>여기서 <i>c</i> = ${(M.C_LIGHT / 1e8).toFixed(2)} × 10<sup>8</sup> m/s이다. 공기는 <i>n</i> ≈ ${M.N_AIR.toFixed(2)}, 물은 ${M.N_WATER.toFixed(2)}, 유리는 약 ${M.N_GLASS.toFixed(2)}이다. 이 유리 속에서 빛은 ${(M.C_LIGHT / 1e8).toFixed(2)} × 10<sup>8</sup> / ${M.N_GLASS.toFixed(2)} = ${(M.V_GLASS / 1e8).toFixed(2)} × 10<sup>8</sup> m/s로 나아간다. 그림에서 빛의 구슬들은 일정한 간격으로 도착하지만, 더 느린 유리 속에서는 서로 촘촘히 모인다.</p>
      <p>광선이 비스듬히 새로운 물질로 들어가면 방향이 바뀐다. 이것이 <b>굴절</b>이다. 법선에서 잰 각은 <b>스넬 법칙</b>을 따른다:</p>
      <div class="eq">${tex(String.raw`n_1 \sin\theta_1 = n_2 \sin\theta_2`)}</div>
      <p><i>n</i>이 더 큰(더 느린) 물질로 들어가면 광선은 법선 <b>쪽으로</b> 꺾이고, <i>n</i>이 더 작은 물질로 들어가면 법선에서 <b>멀어지게</b> 꺾인다. 법선을 따라 오는 광선은 곧장 통과한다. 모든 경계에서는 빛의 일부가 반사되기도 한다.</p>
      <p><b>예제:</b> 공기 중의 빛이 유리에 ${f(S.ex, 0)}°로 입사한다:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\sin\theta_2 &= \frac{n_1\sin\theta_1}{n_2} = \frac{(${S.n1.toFixed(2)})\sin ${f(S.ex, 0)}^\circ}{${S.n2.toFixed(2)}} = ${(M.sind(S.ex) / S.n2).toFixed(3)} \\ \theta_2 &= ${M.SNELL_EX2.toFixed(1)}^\circ\end{aligned}`)}</div>`,
    cam: { target: [ST.snell, -0.2, 0], az: 4, el: 8, dist: 38 }, lit: 'snOut', look: {}, scene: 'snell',
    fig: "공기에서 유리로",
  },
  {
    kicker: '17.6', title: "전반사", sub: "임계각을 넘으면 빛이 나가지 못한다",
    body: `
      <p class="lede">이제 빛을 반대로, 유리(<i>n</i><sub>1</sub> = ${M.N_GLASS.toFixed(2)})에서 공기(<i>n</i><sub>2</sub> = ${M.N_AIR.toFixed(2)}) 쪽으로 보내 보자. 빛은 법선에서 멀어지게 꺾이므로, 굴절 광선은 항상 안쪽 광선보다 법선에서 더 멀다.</p>
      <p>θ<sub>1</sub>이 커지면 θ<sub>2</sub>가 90°에 이르러, 굴절 광선이 표면을 스치며 나아간다. 이때의 θ<sub>1</sub>이 <b>임계각</b>이다. 스넬 법칙에 θ<sub>2</sub> = 90°를 넣으면:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_1 \sin\theta_c &= n_2 \sin 90^\circ \\ \sin\theta_c &= \frac{n_2}{n_1} = \frac{${M.N_AIR.toFixed(2)}}{${M.N_GLASS.toFixed(2)}} \\ \theta_c &= ${M.CRIT.toFixed(1)}^\circ\end{aligned}`)}</div>
      <p>임계각을 넘으면 스넬 법칙은 해가 없다(sin θ<sub>2</sub>가 1보다 커지게 된다). 빛이 나가지 못하고 모두 유리 속으로 되반사된다. 이것이 <b>전반사</b>이다. 그림에서 반사 광선은 ${M.CRIT.toFixed(1)}° 아래에서는 희미하다가, 그 너머에서는 빛을 모두 가져간다.</p>
      <p>전반사는 빛이 굴절률이 <b>더 낮은</b> 물질 쪽으로 향할 때만 일어날 수 있다. 공기에서 유리로 갈 때는 sin θ<sub>2</sub>가 항상 1보다 작다. 물에서 공기로 갈 때는 θ<sub>c</sub> = ${M.CRIT_WATER.toFixed(1)}°이다. 광섬유는 전반사로 빛을 가두어 유리 속에서 수 킬로미터를 튕기며 나아가게 한다.</p>`,
    cam: { target: [ST.tir, 0, 0], az: -4, el: 8, dist: 36 }, lit: 'tirBack', look: {}, scene: 'tir',
    fig: "유리에서 공기로, 임계각을 넘어서",
  },
  {
    kicker: '17.7', title: "볼록 렌즈", sub: "얇은 렌즈: 실상과 확대경",
    body: `
      <p class="lede">렌즈는 빛이 들어갈 때와 나올 때 두 번 굴절시킨다. <b>볼록</b> 렌즈는 가운데가 두꺼워서, 축에 평행하게 들어온 광선을 반대편의 초점 <i>F</i>에서 만나도록 꺾는다. 렌즈에는 양쪽에 초점이 하나씩 있으며, 렌즈 중심에서 같은 거리 <i>f</i>에 있다. <b>얇은</b> 렌즈에서는 두 번의 꺾임을 렌즈의 중심선에서 일어나는 것으로 그린다.</p>
      <p>주요 광선 세 개는 다음과 같다. 축에 평행한 광선은 반대편의 <i>F</i>를 지나 나가고, 가까운 쪽 <i>F</i>를 지나는 광선은 평행하게 나가며, 중심을 지나는 광선은 그대로 곧장 나아간다. <b>얇은 렌즈 방정식</b>은 거울 방정식과 같다:</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_i} + \frac{1}{s_o} = \frac{1}{f}, \qquad |M| = \left|\frac{s_i}{s_o}\right|`)}</div>
      <p>볼록 렌즈는 <i>f</i> > 0이다. <i>s</i><sub>i</sub>가 양수이면 반대편에 생기는 도립 실상이고, 음수이면 물체 쪽에 생기는 정립 허상이다. <b>예제:</b> <i>f</i> = ${g(CL.f)} cm, 물체는 ${g(CL.ex)} cm에 있다:</p>
      <div class="eq">${tex(worked(CL, CL.ex))}</div>
      ${cases(CL)}
      <p>프로젝터와 카메라는 실상을 이용한다. 물체가 <i>F</i> 안쪽(${g(CL.ex2)} cm)에 있으면 <i>s</i><sub>i</sub> = ${f(si(CL, CL.ex2))} cm이다. 렌즈는 돋보기가 되어 ${mg(CL, CL.ex2).toFixed(0)}배 크기의 정립 상을 보여 준다.</p>`,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: -4, el: 7, dist: 51 }, lit: 'clRay2', look: {}, scene: 'conv',
    fig: "볼록 렌즈",
  },
  {
    kicker: '17.8', title: "오목 렌즈", sub: "가운데가 더 얇다: 항상 허상",
    body: `
      <p class="lede"><b>오목</b> 렌즈는 가운데가 더 얇다. 축에 평행하게 들어온 광선은 가까운 쪽 초점에서 나오는 것처럼 퍼지므로, 초점 거리는 음수이다. 여기서는 <i>f</i> = ${f(DL.f, 0)} cm이다.</p>
      <p>주요 광선은 다음과 같다. 축에 평행한 광선은 가까운 쪽 <i>F</i>에서 나오는 것처럼 나가고, 먼 쪽 <i>F</i>를 향하는 광선은 평행하게 나가며, 중심을 지나는 광선은 그대로 곧장 나아간다. 나가는 광선들은 결코 만나지 않지만, 거꾸로 따라가면(점선) 물체 쪽에서 만난다.</p>
      <p><b>예제:</b> 렌즈에서 ${g(DL.ex)} cm 떨어진 물체:</p>
      <div class="eq">${tex(worked(DL, DL.ex))}</div>
      ${cases(DL)}
      <p>볼록 거울처럼, 오목 렌즈 하나만으로는 항상 렌즈와 <i>F</i> 사이에 <b>허상이고 정립이며 축소된</b> 상이 생긴다. 근시용 렌즈는 오목 렌즈이다.</p>
      <p>같은 식과 같은 부호 규칙이 네 가지 모두에 쓰인다. 오목 거울과 볼록 렌즈는 <i>f</i> > 0이고, 볼록 거울과 오목 렌즈는 <i>f</i> < 0이며, 허상은 항상 <i>s</i><sub>i</sub> < 0이다.</p>`,
    cam: { target: [mid(ST.div, DL.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'dlImage', look: {}, scene: 'div',
    fig: "오목 렌즈",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`;
const imgFacts = (scene, O) => s => { const so = M.soOf(scene, s.c), i = si(O, so); return Number.isFinite(i) && Math.abs(i) < 1e4 ? [['s_o', cm(so)], ['s_i', cm(i)], ['|M|', mg(O, so).toFixed(2)], ['image', M.kindOf(O.f, so)]] : [['s_o', cm(so)], ['image', M.kindOf(O.f, so)]]; };
const objFacts = (scene, O) => s => [['s_o', cm(M.soOf(scene, s.c))], ['h_o', cm(O.h)]];
function imagePlates(p, scene, O, optic, rays) {
  return {
    [`${p}Optic`]: { text: optic, facts: () => [['f', cm(O.f)], ...(scene === 'concave' || scene === 'convex' ? [['R', cm(M.R_MIRROR)]] : [])] },
    [`${p}Object`]: { text: `물체: 축 위에 서 있는 높이 ${O.h} cm의 빨간 화살표. 앞뒤로 움직이다가 ${O.stops.map(g).join(', ')} cm에서 멈춘다.`, facts: objFacts(scene, O) },
    [`${p}Image`]: { text: "화살표 끝의 상은 끝에서 나온 광선이 만나는 곳(실상, 실선)이거나, 거꾸로 따라갔을 때 광선이 나오는 것처럼 보이는 곳(허상, 옅은 색)이다.", facts: imgFacts(scene, O) },
    [`${p}Ray1`]: { text: rays[0], facts: imgFacts(scene, O) },
    [`${p}Ray2`]: { text: rays[1], facts: imgFacts(scene, O) },
    [`${p}Ray3`]: { text: rays[2], facts: imgFacts(scene, O) },
  };
}
const deg = x => `${x.toFixed(1)}°`;
export const PLATES = {
  smooth: { text: "매끄럽게 닦인 표면: 법선이 어디서나 같은 방향이므로 평행한 빔은 평행한 빔으로 반사된다. 이것이 정반사이며, 상을 만든다.", facts: s => [['θ_i', deg(M.reflTheta(s.c))], ['θ_r', deg(M.reflTheta(s.c))]] },
  rough: { text: "기울어진 작은 면들로 그린 거친 표면. 각 광선은 자기가 닿은 면의 법선에서 θ_i = θ_r를 따르므로 평행한 빔이 흩어진다. 이것이 난반사이다.", facts: () => [] },
  specRays: { text: "거울에 닿는 평행 광선 네 개. 모두 같은 각으로 표면에 닿고 같은 각으로 나가므로, 여전히 평행하다.", facts: s => [["θ_i = θ_r", deg(M.reflTheta(s.c))]] },
  diffRays: { text: "거친 표면에 닿는 같은 평행 광선 네 개. 반사 법칙은 모든 광선에 성립하고, 법선만 서로 다르다.", facts: () => [] },
  reflNormal: { text: "법선: 광선이 닿는 점에서 표면에 수직인 선. 입사각(빨간색)과 반사각(파란색)은 모두 표면이 아니라 법선에서 잰다.", facts: s => [['θ_i', deg(M.reflTheta(s.c))], ['θ_r', deg(M.reflTheta(s.c))]] },
  plMirror: { text: "평면 거울. 초점 거리가 무한대(1/f = 0)이므로, 거울 방정식은 s_i = −s_o를 준다.", facts: () => [['f', '∞']] },
  plObject: { text: `물체: 높이 ${M.PLANE.h} cm의 빨간 화살표로, 거울에서 ${M.PLANE.lo} cm와 ${M.PLANE.hi} cm 사이를 움직인다.`, facts: s => [['s_o', cm(M.planeSo(s.c))]] },
  plImage: { text: "상: 허상(빛이 도달하지 않음)이고, 정립이며, 크기가 같고, 물체가 거울 앞에 있는 만큼 거울 뒤에 있다.", facts: s => [['s_i', cm(-M.planeSo(s.c))], ['|M|', '1.00']] },
  plRays: { text: "화살표 끝에서 나온 광선 세 개. 각각 θ_r = θ_i로 반사하며 퍼져 나간다. 거꾸로 따라가면(점선) 세 광선 모두 상의 끝에서 만난다.", facts: s => [['s_o', cm(M.planeSo(s.c))]] },
  ...imagePlates('cv', 'concave', CV, `반지름 ${g(M.R_MIRROR)} cm인 구의 일부인 오목 거울. 축에 평행한 광선은 앞쪽 ${g(CV.f)} cm에 있는 F를 지나 반사한다.`,
    ["축에 평행하게 들어와 F를 지나 반사한다(물체가 F 안쪽에 있으면 거울 뒤의 한 점에서 나오는 것처럼 멀어진다).", "F를 지나(물체가 F 안쪽에 있으면 F 방향에서 나와) 축에 평행하게 반사한다.", "거울의 중심인 꼭짓점에 닿는다. 그곳의 법선은 축이므로 축 반대쪽으로 같은 각으로 반사한다."]),
  ...imagePlates('cx', 'convex', CX, `반지름 ${g(M.R_MIRROR)} cm인 볼록 거울. 초점은 거울 뒤 ${g(-CX.f)} cm에 있다: f = ${f(CX.f, 0)} cm.`,
    ["축에 평행하게 들어와 거울 뒤의 F에서 나오는 것처럼 반사한다.", "거울 뒤의 F를 향해 들어와 축에 평행하게 반사한다.", "꼭짓점에 닿아 축 반대쪽으로 같은 각으로 반사한다."]),
  ...imagePlates('cl', 'conv', CL, `얇은 볼록 렌즈, f = +${g(CL.f)} cm: 양쪽으로 ${g(CL.f)} cm 떨어진 곳에 초점이 있다.`,
    ["축에 평행하게 들어와 반대편 초점을 지나 나간다(물체가 F 안쪽에 있으면 그 초점에서 나오는 것처럼 나간다).", "가까운 쪽 초점을 지나(또는 그 방향에서 나와) 축에 평행하게 나간다.", "렌즈의 양면이 평행한 중심을 지나 그대로 곧장 나아간다."]),
  ...imagePlates('dl', 'div', DL, `얇은 오목 렌즈, f = ${f(DL.f, 0)} cm.`,
    ["축에 평행하게 들어와 가까운 쪽 초점에서 나오는 것처럼 나간다.", "먼 쪽 초점을 향해 들어와 축에 평행하게 나간다.", "렌즈의 중심을 지나 그대로 곧장 나아간다."]),
  glass: { text: `유리, n = ${M.N_GLASS.toFixed(2)}: 빛은 그 속에서 c/n = ${(M.V_GLASS / 1e8).toFixed(2)} × 10⁸ m/s로 나아간다. 빛의 구슬은 계속 같은 간격으로 도착하므로, 더 느린 곳에서는 서로 촘촘히 모인다.`, facts: () => [['n', M.N_GLASS.toFixed(2)], ['v', `${(M.V_GLASS / 1e8).toFixed(2)} × 10⁸ m/s`]] },
  snNormal: { text: "광선이 경계를 지나는 점에서의 법선. 두 각은 모두 이 선에서 잰다.", facts: s => { const a = M.snellTheta(s.c); return [['θ₁', deg(a)], ['θ₂', deg(M.snellOut(S.n1, S.n2, a))]]; } },
  snIn: { text: "공기 중의 광선이 법선에서 θ₁의 각으로 유리에 닿는다.", facts: s => { const a = M.snellTheta(s.c); return [['θ₁', deg(a)], ["n₁ sin θ₁", (S.n1 * M.sind(a)).toFixed(3)]]; } },
  snOut: { text: "유리 속의 굴절 광선. 유리의 굴절률이 더 크므로 법선 쪽으로 꺾이며, n₂ sin θ₂는 n₁ sin θ₁과 같다.", facts: s => { const a = M.snellTheta(s.c), b = M.snellOut(S.n1, S.n2, a); return [['θ₂', deg(b)], ["n₂ sin θ₂", (S.n2 * M.sind(b)).toFixed(3)]]; } },
  snBack: { text: "빛의 일부는 들어온 것과 같은 각으로 표면에서 반사한다.", facts: s => [['θ_r', deg(M.snellTheta(s.c))]] },
  block: { text: "반원통형 유리. 평평한 면의 중심을 겨냥한 빛은 곡면에서 반지름 방향, 곧 그곳의 법선 방향으로 들어가므로 들어갈 때는 꺾이지 않는다.", facts: () => [['n', M.N_GLASS.toFixed(2)]] },
  tirNormal: { text: "광선이 평평한 면에 닿는 점에서의 법선.", facts: s => [['θ₁', deg(M.tirTheta(s.c))]] },
  critical: { text: "임계각: 굴절 광선이 표면을 따라 90°로 나가게 되는 입사각.", facts: () => [["sin θc = n₂/n₁", (M.N_AIR / M.N_GLASS).toFixed(3)], ['θc', deg(M.CRIT)]] },
  tirIn: { text: "평평한 면을 향해 가는 유리 속의 광선.", facts: s => [['θ₁', deg(M.tirTheta(s.c))], ['θc', deg(M.CRIT)]] },
  tirOut: { text: "공기 중으로 빠져나가며 법선에서 멀어지게 꺾이는 광선. θ₁이 임계각에 가까워질수록 희미해지고, 임계각을 넘으면 사라진다.", facts: s => { const b = M.snellOut(M.N_GLASS, M.N_AIR, M.tirTheta(s.c)); return [['θ₂', Number.isFinite(b) ? deg(b) : 'none']]; } },
  tirBack: { text: "반사 광선. 임계각보다 작을 때는 빛의 일부만 나르고, 임계각을 넘으면 전부 나른다. 이것이 전반사이다.", facts: s => [['θ₁', deg(M.tirTheta(s.c))], ['now', M.tirTheta(s.c) >= M.CRIT ? "전반사" : "부분 반사"]] },
};
