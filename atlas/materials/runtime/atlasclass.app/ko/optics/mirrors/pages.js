// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, UNIT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -5e-4 ? '-' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2) + '';
const CV = M.CONCAVE, CX = M.CONVEX;
const si = (O, so) => M.imageAt(O.f, so);
const mid = (X, [x0, x1]) => X + (x0 + x1) / 2 * UNIT;
const cases = O => `<table class="data">
        <tr><th><i>s</i><sub>o</sub> (cm)</th><th><i>s</i><sub>i</sub> (cm)</th><th><i>M</i></th><th>상</th></tr>
        ${O.stops.map(so => `<tr><td>${g(so)}</td><td>${f(si(O, so), 2)}</td><td>${f(M.magOf(O.f, so), 2)}</td><td>${M.kindOf(O.f, so)}</td></tr>`).join('')}
      </table>`;
const worked = (O, so) => String.raw`\begin{aligned}\frac{1}{s_i} &= \frac{1}{f} - \frac{1}{s_o} = \frac{1}{${t(O.f, 0)}} - \frac{1}{${g(so)}} \\ s_i &= ${t(si(O, so), 2)}\ \text{cm} \\ M &= -\frac{s_i}{s_o} = ${t(M.magOf(O.f, so), 2)}\end{aligned}`;

export const PAGES = [
  {
    kicker: "2장", title: "거울과 반사", sub: "평면거울, 구면거울, 모서리 거울",
    body: `
      <p class="lede">거울은 반사 법칙 θ<sub>i</sub> = θ<sub>r</sub>에 따라 각 광선을 되돌려 보냅니다. 거울을 휘게 하면 물체의 한 점에서 나온 광선이 다시 한 점에서 만나게 할 수 있고, 그것이 상입니다.</p>
      <p>그림에서 빨간 화살표는 오목거울의 축을 따라 미끄러집니다. 화살표 끝에서 나온 세 광선이 반사되어 파란 상의 끝에서 교차합니다. 물체가 초점을 지나면 상은 커지고, 작아지고, 바로 서고, 거울 뒤로 이동합니다.</p>
      <p>이 단원은 평면거울에서 출발해, 곡면거울이 어디에 초점을 맺는지와 그 규칙이 어디서 깨지는지 알아보고, 모든 경우에 맞는 거울 공식을 유도한 뒤, 빛을 온 길로 곧장 되돌려 보내는 거울로 끝납니다.</p>
    `,
    cam: { target: [mid(ST.concave, CV.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cvImage', look: {}, scene: 'concave',
    fig: "오목거울이 상을 만든다",
  },
  {
    kicker: '2.1', title: "평면거울", sub: "거울은 얼마나 커야 하는가",
    body: `
      <p class="lede">물체의 각 점에서 나온 광선은 평면거울에서 반사되어 퍼집니다. 거꾸로 따라가면 거울 뒤 한 점에서 만나며, 이는 물체가 거울 앞에 있는 만큼 뒤에 있는 <b>허상</b>이고 바로 서며 크기가 같습니다.</p>
      <div class="eq">${tex(String.raw`s_i = -s_o, \qquad M = 1`)}</div>
      <p>상은 좌우가 아니라 앞뒤가 뒤집힙니다. 거울을 가리키는 손은 상이 거울 밖을 향해 가리킵니다. 그래서 글씨가 거울에서 거꾸로 읽힙니다.</p>
      <p><b>온몸을 보려면 거울은 얼마나 커야 할까요?</b> 그림에서 키 ${M.PERSON.h} cm, 눈높이 ${M.PERSON.eye} cm인 사람이 벽 거울 앞에 서 있습니다. 머리 꼭대기에서 나온 광선은 두 높이의 중간인 ${M.TOP_HIT} cm에서 반사되어 눈에 닿고, 발에서 나온 광선은 바닥과 눈의 중간인 ${M.FOOT_HIT} cm에서 반사됩니다. 거울은 그 사이 띠만 있으면 됩니다.</p>
      <div class="eq">${tex(String.raw`${M.TOP_HIT} - ${M.FOOT_HIT} = ${M.MIRROR_NEED}\ \text{cm} = \tfrac{1}{2}\,(${M.PERSON.h}\ \text{cm})`)}</div>
      <p>자기 키의 절반이면 되고, 거리는 상관없습니다. 사람이 ${M.PL.lo} cm에서 ${M.PL.hi} cm 떨어진 곳까지 걸어가도 두 반사점은 그대로입니다.</p>
      <p>θ<sub>i</sub> = θ<sub>r</sub>에서 두 가지가 더 나옵니다. 거울을 각 φ만큼 돌리면 반사 광선은 2φ만큼 돌며, 레이저 스캐너와 옛 검류계가 작은 회전을 키우는 방법이 이것입니다. 그리고 각 α로 놓인 두 거울은 360°/α − 1이 정수일 때 그만큼의 상을 만듭니다. 90°에서는 ${M.imagesOf(90)}개, 60°에서는 ${M.imagesOf(60)}개입니다.</p>
    `,
    cam: { target: [ST.plane, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'need', look: {}, scene: 'plane',
    fig: "키의 절반인 거울",
  },
  {
    kicker: '2.2', title: "구면거울과 근축 근사", sub: "평행 광선이 거의 한 점에서 만나는 곳",
    body: `
      <p class="lede">반지름 <i>R</i>인 오목 구면거울의 곡률 중심 <i>C</i>는 거울 앞 <i>R</i> 거리에 있습니다. 거울의 모든 법선은 <i>C</i>를 지나므로 거울 어디에나 반사 법칙을 적용할 수 있습니다.</p>
      <p>높이 <i>h</i>에서 축에 평행한 광선은 법선이 축과 θ의 각을 이루는 곳에서 거울에 닿고, sin θ = <i>h</i>/<i>R</i>입니다. 광선은 법선의 반대쪽에서 θ로 반사되어 <i>C</i>에서 <i>R</i>/(2 cos θ) 떨어진 곳에서 축과 만나므로, 거울에서 재면</p>
      <div class="eq">${tex(String.raw`x = R - \frac{R}{2\cos\theta}`)}</div>
      <p>축에 가까운 광선(<b>근축</b> 광선)에서는 cos θ ≈ 1이고, 모두 <b>초점</b> <i>F</i>에서 교차합니다.</p>
      <div class="eq">${tex(String.raw`f = \frac{R}{2} = \frac{${M.R}\ \text{cm}}{2} = ${M.F}\ \text{cm}`)}</div>
      <p>더 바깥쪽 광선은 <i>F</i> 못 미쳐서 교차합니다. 이 ${M.R} cm 거울에서 <i>h</i> = ${M.CA.ex} cm인 광선은 ${M.crossAt(M.CA.ex).toFixed(2)} cm에서 교차하며, 거울 쪽으로 ${M.LSA(M.CA.ex).toFixed(2)} cm 더 가깝습니다. 이 번짐이 <b>구면 수차</b>이고, 교차하는 광선들이 그리는 밝은 포락선은 커피잔 바닥에 생기는 빛의 곡선인 <b>가는 선</b>(커스틱)입니다. 그림에서 열린 폭은 ${M.CA.lo} cm에서 ${M.CA.hi} cm로 넓어지고 가장자리 광선(빨강)은 <i>F</i>에서 멀어집니다.</p>
      <p>높이 <i>h</i>에서 깊이가 <i>h</i>²/(4<i>f</i>)인 <b>포물면</b> 거울은 축에 평행한 모든 광선을 한 점으로 보냅니다. 축 가까이에서는 포물선과 반지름 2<i>f</i>인 구가 일치하며, 그래서 아래의 근축 규칙이 둘 다에 성립합니다. 큰 망원경 거울은 포물면(또는 더 복잡한 모양)이고, 자동차 전조등은 같은 모양을 거꾸로 써서 전구를 <i>F</i>에 둡니다.</p>
    `,
    cam: { target: [ST.caustic - 4.4, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'edge', look: {}, scene: 'caustic',
    fig: "구면 수차",
  },
  {
    kicker: '2.3', title: "오목거울과 거울 공식", sub: "모든 경우에 맞는 하나의 식",
    body: `
      <p class="lede">물체 끝에서 나온 세 <b>주요 광선</b>이 상의 위치를 알려 줍니다. 축에 평행한 광선은 <i>F</i>를 지나도록 반사되고, <i>F</i>를 지나는 광선은 평행하게 반사되며, 꼭짓점으로 가는 광선은 축에 대칭으로 반사됩니다.</p>
      <p>그 그림의 닮은 삼각형으로부터 근축 광선에 대해 <b>거울 공식</b>과 <b>배율</b>이 나옵니다.</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_o} + \frac{1}{s_i} = \frac{1}{f} = \frac{2}{R}, \qquad M = \frac{h_i}{h_o} = -\frac{s_i}{s_o}`)}</div>
      <p>부호: <i>s</i><sub>i</sub> > 0이면 거울 앞의 실상, <i>s</i><sub>i</sub> < 0이면 거울 뒤의 허상이며, <i>M</i> < 0이면 도립입니다. <i>f</i> = +${M.F} cm이고 물체가 ${g(CV.ex)} cm에 있다면:</p>
      <div class="eq">${tex(worked(CV, CV.ex))}</div>
      ${cases(CV)}
      <p><i>C</i> 너머에서는 상이 실상이고, 도립이며, 축소됩니다. <i>C</i>에서는 크기가 같고, <i>C</i>와 <i>F</i> 사이에서는 확대됩니다. <i>F</i>에서는 광선이 평행하게 나가 상이 없고, <i>F</i> 안쪽에서는 상이 허상이고, 바로 서며, 확대됩니다. 이 마지막 경우가 면도 거울이나 화장 거울입니다.</p>
    `,
    cam: { target: [mid(ST.concave, CV.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cvRay1', look: {}, scene: 'concave',
    fig: "오목 거울",
  },
  {
    kicker: '2.4', title: "볼록 거울", sub: "더 넓은 시야, 더 작은 상",
    body: `
      <p class="lede"><b>볼록</b>거울은 물체 쪽으로 불룩합니다. 평행 광선은 거울 뒤의 초점에서 나온 것처럼 반사되므로 초점거리가 음수이며, 여기서는 <i>f</i> = −<i>R</i>/2 = ${f(CX.f, 0)} cm입니다.</p>
      <p>같은 거울 공식이 성립합니다. 물체가 ${g(CX.ex)} cm 떨어져 있다면:</p>
      <div class="eq">${tex(worked(CX, CX.ex))}</div>
      ${cases(CX)}
      <p>실제 물체에 대해서는 1/<i>s</i><sub>i</sub> = 1/<i>f</i> − 1/<i>s</i><sub>o</sub>가 음수이므로, 볼록거울은 항상 거울과 <i>F</i> 사이에 <b>허상이고, 바로 서며, 축소된</b> 상을 만듭니다. 대신 시야가 넓어서 가게의 감시 거울과 자동차의 조수석 쪽 거울에 씁니다.</p>
      <p>보통 조수석 거울은 <i>R</i> ≈ ${g(M.CAR.R / 100)} m이므로 <i>f</i> = ${f(M.CAR_F / 100, 1)} m입니다. ${g(M.CAR.so / 100)} m 뒤의 자동차는 <i>s</i><sub>i</sub> = ${f(M.CAR_SI / 100, 2)} m, <i>M</i> = ${M.CAR_M.toFixed(4)}에 나타나며, 자동차 크기의 1/${(1 / M.CAR_M).toFixed(0)}인 상이라 평면거울보다 작게 보입니다. 뇌는 크기로 거리를 판단하므로 자동차가 실제보다 더 먼 곳에 있다고 생각합니다. 그래서 유리에 &quot;거울 속 물체는 보이는 것보다 가깝습니다&quot;라는 경고가 새겨져 있습니다.</p>
    `,
    cam: { target: [mid(ST.convex, CX.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cxImage', look: {}, scene: 'convex',
    fig: "볼록 거울",
  },
  {
    kicker: '2.5', title: "모서리 거울과 재귀 반사체", sub: "빛을 곧장 되돌려 보내기",
    body: `
      <p class="lede">반사할 때마다 광선의 성분 중 거울 법선 방향의 성분이 뒤집힙니다. 각 α로 만나는 거울에서 연이어 두 번 반사하면, 광선은 어느 방향에서 왔든 정해진 각만큼 꺾입니다.</p>
      <div class="eq">${tex(String.raw`\delta = 360^\circ - 2\alpha`)}</div>
      <p>그림에서 두 거울 사이의 각은 ${M.CO.lo}°에서 ${M.CO.hi}°까지 변하고, 나가는 파란 광선은 그 두 배만큼 흔들립니다. α = 90°에서는 편각이 ${M.deviationOf(90)}°입니다. 광선이 두 거울에 모두 닿기만 하면 입사각에 상관없이 광선은 온 길과 정확히 반대 방향으로 나갑니다.</p>
      <p>직각으로 만나는 거울 세 개, 즉 <b>코너 큐브</b>는 3차원에서 같은 일을 합니다. 반사할 때마다 방향의 한 성분이 뒤집히므로 (<i>x</i>, <i>y</i>, <i>z</i>)가 (−<i>x</i>, −<i>y</i>, −<i>z</i>)가 됩니다. 자전거 반사판과 도로 표지판은 작은 코너 큐브를 배열로 쓰고, 아폴로 11호, 14호, 15호가 달에 남긴 코너 큐브 배열은 지금도 지구에서 쏜 레이저 펄스를 되돌려 보냅니다. 왕복 시간을 재면 지구와 달 사이의 거리를 밀리미터 이내로 알 수 있고, 달이 해마다 약 3.8 cm씩 멀어진다는 것도 알 수 있습니다.</p>
    `,
    cam: { target: [ST.corner + 2.2, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'cornerRay', look: {}, scene: 'corner',
    fig: "각을 이룬 두 거울",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`, deg = x => `${x.toFixed(1)}°`;
const fx = (s, k, fn) => fn(M.T(s, k));
const imgFacts = (scene, O) => s => fx(s, scene, c => { const so = M.soOf(scene, c), i = si(O, so); return Number.isFinite(i) && Math.abs(i) < 1e4 ? [["<i>s</i><sub>o</sub>", cm(so)], ["<i>s</i><sub>i</sub>", cm(i)], ['M', M.magOf(O.f, so).toFixed(2)], ['image', M.kindOf(O.f, so)]] : [["<i>s</i><sub>o</sub>", cm(so)], ['image', M.kindOf(O.f, so)]]; });
function imagePlates(p, scene, O, optic, rays) {
  return {
    [`${p}Optic`]: { text: optic, facts: () => [['f', cm(O.f)], ['R', cm(M.R)]] },
    [`${p}Object`]: { text: `물체: 축 위에 있는 키 ${O.h} cm의 빨간 화살표. 안팎으로 미끄러지며 ${O.stops.map(g).join(', ')} cm에서 멈춥니다.`, facts: s => fx(s, scene, c => [["<i>s</i><sub>o</sub>", cm(M.soOf(scene, c))], ["<i>h</i><sub>o</sub>", cm(O.h)]]) },
    [`${p}Image`]: { text: "화살표 끝의 상은 끝에서 나온 광선이 만나는 곳(실상, 실선)이거나, 거꾸로 따라갔을 때 광선이 나오는 것처럼 보이는 곳(허상, 옅은 색)이다.", facts: imgFacts(scene, O) },
    [`${p}Ray1`]: { text: rays[0], facts: imgFacts(scene, O) },
    [`${p}Ray2`]: { text: rays[1], facts: imgFacts(scene, O) },
    [`${p}Ray3`]: { text: rays[2], facts: imgFacts(scene, O) },
  };
}
export const PLATES = {
  wall: { text: "거울이 걸린 벽. 두 반사점 사이의 부분만 거울이면 됩니다.", facts: () => [] },
  need: { text: `필요한 거울: ${M.FOOT_HIT} cm(눈까지의 중간)에서 ${M.TOP_HIT} cm(눈과 머리 꼭대기의 중간)까지. 키의 절반이며, 서 있는 거리와 관계없습니다.`, facts: () => [["아래쪽 가장자리", `${M.FOOT_HIT} cm`], ["위쪽 가장자리", `${M.TOP_HIT} cm`], ['length', `${M.MIRROR_NEED} cm`]] },
  person: { text: `키 ${M.PERSON.h} cm, 눈높이 ${M.PERSON.eye} cm인 사람이 거울을 향해 걸어가거나 멀어집니다.`, facts: s => fx(s, 'plane', c => [['distance', cm(M.planeD(c))]]) },
  mirrorImage: { text: "상: 허상, 바로 서며, 크기가 같고, 사람이 앞에 있는 만큼 거울 뒤에 있습니다.", facts: s => fx(s, 'plane', c => [["<i>s</i><sub>i</sub>", cm(-M.planeD(c))], ['M', '1']]) },
  sightRays: { text: "머리 꼭대기와 발에서 나와 눈에 닿는 광선. 각각 눈에서 상의 그 점까지 그은 선이 거울과 만나는 곳에서 반사됩니다.", facts: () => [["머리 쪽 광선이 반사되는 곳", `${M.TOP_HIT} cm`], ["발 쪽 광선이 반사되는 곳", `${M.FOOT_HIT} cm`]] },
  sphere: { text: `반지름 ${M.R} cm인 오목 구면거울. 모든 법선이 곡률 중심 C를 지납니다.`, facts: () => [['R', cm(M.R)], ["f = R/2", cm(M.F)]] },
  focus: { text: "근축 초점 F는 거울과 C의 중간이고, C 자체도 있습니다. 축에 가까운 광선은 F에서 축과 만납니다.", facts: () => [['F', `거울에서 ${M.F} cm`], ['C', `${M.R} cm`]] },
  parallel: { text: "거울의 열린 폭에 걸쳐 여러 높이에서 축에 평행하게 들어오는 광선. 각각 자기 법선에 대해 θ_i = θ_r을 따릅니다.", facts: s => fx(s, 'caustic', c => [['half-opening', cm(M.capOf(c))]]) },
  edge: { text: "축에서 가장 먼 가장자리 광선. F 못 미쳐서 축과 만납니다: 구면 수차.", facts: s => fx(s, 'caustic', c => { const h = M.capOf(c); return [['height', cm(h)], ["교차하는 곳", `${M.crossAt(h).toFixed(2)} cm`], ["F보다 못 미침", `${M.LSA(h).toFixed(2)} cm`]]; }) },
  ...imagePlates('cv', 'concave', CV, `반지름 ${M.R} cm인 오목거울. 축에 평행한 근축 광선은 앞쪽 ${M.F} cm의 F를 지나도록 반사됩니다.`,
    ["축에 평행하게 들어와 F를 지나 반사한다(물체가 F 안쪽에 있으면 거울 뒤의 한 점에서 나오는 것처럼 멀어진다).", "F를 지나(물체가 F 안쪽에 있으면 F 방향에서 나와) 축에 평행하게 반사한다.", "법선이 축인 꼭짓점에 닿으므로, 축의 반대쪽에서 같은 각으로 반사됩니다."]),
  ...imagePlates('cx', 'convex', CX, `반지름 ${M.R} cm인 볼록 거울. 초점은 거울 뒤 ${M.F} cm에 있다: f = ${f(CX.f, 0)} cm.`,
    ["축에 평행하게 들어와 거울 뒤의 F에서 나오는 것처럼 반사한다.", "거울 뒤의 F를 향해 들어와 축에 평행하게 반사한다.", "꼭짓점에 닿아 축 반대쪽으로 같은 각으로 반사한다."]),
  mirrorA: { text: "판 아래쪽을 따라 놓인 거울 A. 광선이 먼저 닿는 거울입니다.", facts: () => [] },
  mirrorB: { text: "꼭짓점에서 A에 경첩으로 연결된 거울 B. 둘 사이의 각이 앞뒤로 변합니다.", facts: s => fx(s, 'corner', c => [['α', deg(M.cornerAngle(c))]]) },
  cornerRay: { text: "광선: 들어옴(빨강), A에서 반사, B에서 반사, 나감(파랑). 처음 방향에 관계없이 두 번 반사하면 360° − 2α만큼 꺾입니다.", facts: s => fx(s, 'corner', c => { const a = M.cornerAngle(c); return [['α', deg(a)], ['reflections', `${M.cornerPath(a).hits}`], ["꺾인 각", deg(M.turned(a))]]; }) },
  cornerAngle: { text: "두 거울 사이의 각 α. 90°에서는 광선이 곧장 되돌아옵니다.", facts: s => fx(s, 'corner', c => [['α', deg(M.cornerAngle(c))], ["360° − 2α", deg(M.deviationOf(M.cornerAngle(c)))]]) },
};
