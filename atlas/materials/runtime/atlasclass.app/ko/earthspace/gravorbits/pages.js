// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
// by position, not by name: the translated build renames the planets
const [MERCURY, VENUS, EARTH, MARS] = M.PLANETS;

export const PAGES = [
  {
    kicker: "3장", title: "궤도와 중력", sub: "행성, 위성, 인공위성이 움직이는 방식과 그 이유",
    body: `
      <p class="lede">행성은 일정한 속도로 원을 그리며 움직이지 않습니다. 1600년대 초 요하네스 케플러는 티코 브라헤가 화성을 꼼꼼히 관측한 자료를 바탕으로 모든 행성이 따르는 세 가지 규칙을 찾아냈습니다. 수십 년 뒤 아이작 뉴턴은 이 세 가지가 모두 하나의 원인, 곧 중력에서 나온다는 것을 보였습니다.</p>
      <p>그림은 길쭉한 궤도를 도는 행성을 보여 줍니다. 행성은 태양 옆을 빠르게 지나가고 먼 끝에서는 느릿느릿 움직이지만, 태양에서 행성까지 이은 선은 같은 시간마다 같은 넓이를 쓸고 지나갑니다. 태양 근처의 빨간 부채꼴과 먼 곳의 파란 부채꼴은 각각 궤도의 10분의 1을 도는 동안 쓸고 간 넓이입니다.</p>
      <p>태양계를 움직이는 이 법칙들이 달을 궤도에 올려 두고 인공위성을 머리 위에 머물게 하며, 이를 이용해 태양의 질량도 잴 수 있습니다.</p>`,
    cam: { target: [ST.areas + 1, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'near', look: {}, scene: 'areas',
    fig: "같은 시간에 같은 넓이",
  },
  {
    kicker: '3.1', title: "케플러의 제1법칙", sub: "모든 궤도는 태양을 한 초점으로 하는 타원이다",
    body: `
      <p class="lede"><b>타원</b>은 핀 두 개에 실 고리를 걸어 그리는 모양입니다. 두 핀(<b>초점</b>)까지의 거리의 합은 ${tex.inline(String.raw`r_1 + r_2 = 2a`)}로 일정하며, 여기서 <i>a</i>는 가장 긴 폭의 절반인 <b>긴반지름</b>입니다.</p>
      <p><b>케플러의 제1법칙:</b> 각 행성은 태양을 한 초점으로 하는 타원 위를 움직입니다. 다른 초점은 비어 있습니다. 가장 가까운 점은 <b>근일점</b>이고 거리가 ${tex.inline(String.raw`a(1-e)`)}이며, 가장 먼 점은 <b>원일점</b>이고 ${tex.inline(String.raw`a(1+e)`)}입니다.</p>
      <p><b>이심률</b> <i>e</i>는 타원이 얼마나 길쭉한지를 0(원)에서 1 쪽으로 나타냅니다. 그림의 궤도는 <i>e</i> = ${M.ELL.e}입니다. 실제 행성의 궤도는 거의 원에 가깝습니다.</p>
      <table class="data">
        <tr><th>궤도</th><th>이심률</th></tr>
        ${[VENUS, EARTH, MARS, MERCURY].map(p => `<tr><td>${p[0]}</td><td>${p[3]}</td></tr>`).join('')}
        <tr><td>핼리 혜성</td><td>${M.HALLEY.e}</td></tr>
      </table>
      <p><b>예.</b> 지구의 궤도는 <i>a</i> = 1 AU (${sci(M.AU, 3)} m), <i>e</i> = ${EARTH[3]}입니다. 1월 초 근일점에서는 태양까지 ${F(M.EARTH_PERI, 3)} AU, 약 ${F(M.PERI_KM)}백만 km이고, 7월 초 원일점에서는 ${F(M.EARTH_APH, 3)} AU, 약 ${F(M.APH_KM)}백만 km입니다. 이 약 3%의 차이는 계절의 원인이 아닙니다. 지구는 북반구의 겨울에 태양에 가장 가깝습니다. 계절은 지구 자전축의 기울기에서 비롯됩니다.</p>`,
    cam: { target: [ST.ellipse - 0.5, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'string', look: {}, scene: 'ellipse',
    fig: "타원과 그 초점",
  },
  {
    kicker: '3.2', title: "케플러의 제2법칙", sub: "같은 시간 동안 쓸고 지나간 넓이는 같다",
    body: `
      <p class="lede"><b>케플러의 제2법칙:</b> 태양에서 행성까지 이은 선은 같은 시간 동안 같은 넓이를 쓸고 지나갑니다.</p>
      <p><b>그림.</b> 두 부채꼴은 모두 궤도의 10분의 1을 도는 동안 선이 쓸고 간 넓이입니다. 태양 근처에서는 선이 짧아서 그 넓이를 쓸려면 행성이 궤도의 긴 구간을 지나야 하고, 멀리서는 선이 길어서 짧은 구간이면 충분합니다. 그래서 행성은 근일점에서 가장 빠르고 원일점에서 가장 느립니다 (화살표는 속도를 나타냅니다).</p>
      <p>가장 빠를 때와 가장 느릴 때의 속도의 비는 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\frac{v_{\text{perihelion}}}{v_{\text{aphelion}}} = \frac{r_{\text{aphelion}}}{r_{\text{perihelion}}} = \frac{1 + e}{1 - e}`)}</div>
      <p>그림의 궤도(<i>e</i> = ${M.AREA.e})에서는 ${F(M.SPEED_RATIO(M.AREA.e))}입니다. 태양 근처에서 네 배 빠릅니다. 지구에서는 ${F(M.EARTH_V_RATIO, 3)}에 불과하여 약 ${Math.round(100 * (M.EARTH_V_RATIO - 1))}%의 차이입니다. 길쭉한 타원을 도는 혜성은 몇 주 만에 태양 옆을 휙 돌고 수십 년을 먼 곳에서 보냅니다.</p>
      <p><b>이유.</b> 태양이 당기는 힘은 항상 태양을 곧바로 향하므로 행성의 속도를 높이거나 낮출 수는 있어도 태양 둘레로 비틀 수는 없습니다. 그 결과 행성의 각운동량이 일정하게 유지되며, 이것이 같은 시간에 같은 넓이를 쓰는 것입니다. 근일점을 향해 안쪽으로 떨어지는 행성은 비탈을 굴러 내려가는 공처럼 빨라집니다.</p>`,
    cam: { target: [ST.areas + 1, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'planet2', look: {}, scene: 'areas',
    fig: "같은 시간에 같은 넓이",
  },
  {
    kicker: '3.3', title: "케플러의 제3법칙", sub: "더 큰 궤도는 규칙에 따라 더 오래 걸린다",
    body: `
      <p class="lede"><b>케플러의 제3법칙:</b> 행성의 공전 주기의 제곱은 긴반지름의 세제곱에 비례합니다. 태양 둘레를 도는 모든 것에 대해, <i>T</i>를 년, <i>a</i>를 AU로 하면 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`T^2 = a^3`)}</div>
      <table class="data">
        <tr><th>행성</th><th><i>a</i> (AU)</th><th><i>T</i> (년)</th><th><i>T</i>² ÷ <i>a</i>³</th></tr>
        ${M.PLANETS.map(([n, a, T]) => `<tr><td>${n}</td><td>${a}</td><td>${T}</td><td>${F(T * T / a ** 3, 3)}</td></tr>`).join('')}
      </table>
      <p><b>그림</b>은 이를 양쪽 로그 눈금 그래프에 나타내며, 이 법칙은 기울기 3/2인 직선이 됩니다 (log <i>T</i> = 1.5 log <i>a</i>이므로). 모든 행성이 이 직선 위에 있습니다.</p>
      <p><b>예.</b> 화성의 궤도는 폭이 ${MARS[1]} AU이므로(긴반지름), 화성의 1년은 지구 ${tex.inline(String.raw`${MARS[1]}^{3/2} \approx ${F(M.third(MARS[1]), 2)}`)}년이며, 측정값 ${MARS[2]}와 매우 가깝습니다. ${M.EX3.a} AU에서 도는 소행성은 ${tex.inline(String.raw`${M.EX3.a}^{3/2} = ${M.third(M.EX3.a)}`)}년이 걸립니다.</p>
      <p>이 규칙은 같은 중심 천체를 도는 모든 것에 적용됩니다. 목성의 위성들도 자기만의 <i>T</i>² ∝ <i>a</i>³를 따르지만 상수가 다른데, 이 상수가 중심 천체의 질량에 따라 달라지기 때문입니다 (3.4쪽).</p>`,
    cam: { target: [ST.third, 0.3, 0], az: 0, el: 4, dist: 29 }, lit: 'law', look: {}, scene: 'third',
    fig: "케플러의 제3법칙",
  },
  {
    kicker: '3.4', title: "뉴턴의 만유인력 법칙", sub: "세 법칙 뒤에 있는 하나의 힘",
    body: `
      <p class="lede">뉴턴은 모든 질량이 다른 모든 질량을 끌어당기며, 그 힘은 두 질량에 비례하고 두 질량 중심 사이 거리의 제곱에 반비례한다고 제안했습니다.</p>
      <div class="eq">${tex(String.raw`F = \frac{G M m}{r^2}, \qquad G = ${sciT(M.G, 3)}\ \text{N}\,\text{m}^2/\text{kg}^2`)}</div>
      <p><b>그림.</b> 두 질량은 크기가 같고 방향이 반대인 힘으로 서로 끌어당깁니다 (뉴턴의 제3법칙). 멀어지면 힘은 빠르게 줄어듭니다. 거리가 두 배가 되면 4분의 1, 세 배가 되면 9분의 1이 됩니다 (아래 곡선).</p>
      <p><b>예.</b> 태양(${sci(M.M_SUN, 3)} kg)과 지구(${sci(M.M_EARTH, 3)} kg)는 ${sci(M.AU, 3)} m 떨어져 있으며 약 ${sci(M.F_SUN_EARTH)} N의 힘으로 서로 끌어당깁니다. 지구 중심에서 ${k(M.R_E)} km 떨어진 지표면에 있는 ${M.W_EX.kg} kg의 학생은 ${k(M.WEIGHT)} N의 힘으로 끌립니다. 이것이 몸무게입니다.</p>
      <p><b>뉴턴에서 케플러로.</b> 원 궤도에서는 중력이 구심력 ${tex.inline(String.raw`GMm/r^2 = m v^2/r`)}을 제공하고, 속력은 원둘레를 주기로 나눈 ${tex.inline(String.raw`v = 2\pi r/T`)}입니다. 이 둘을 합치면 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`T^2 = \frac{4\pi^2}{GM}\, r^3`)}</div>
      <p>이것이 케플러의 제3법칙이며, 상수는 중심 질량 <i>M</i>으로 정해집니다. 뒤집어 보면, 어떤 궤도든 자신이 도는 대상의 질량을 달아 줍니다. 지구의 궤도(<i>r</i> = 1 AU, <i>T</i> = 1년 = ${sci(M.YEAR, 3)} s)는 태양의 질량을 줍니다.</p>
      <div class="eq">${tex(String.raw`M = \frac{4\pi^2 r^3}{G T^2} \approx ${sciT(M.M_SUN_CALC)}\ \text{kg}`)}</div>`,
    cam: { target: [ST.newton, -0.6, 0], az: 0, el: 4, dist: 26 }, lit: 'forces', look: {}, scene: 'newton',
    fig: "두 질량 사이의 중력",
  },
  {
    kicker: '3.5', title: "인공위성과 위성", sub: "지구 둘레로 떨어지기",
    body: `
      <p class="lede">인공위성은 늘 지구를 향해 떨어지고 있지만, 옆으로 너무 빠르게 움직여서 떨어지는 만큼 지구 표면이 그 아래에서 휘어져 달아납니다. 반지름이 <i>r</i>(지구 중심에서 잼)인 원 궤도에서 중력은 속력과 주기를 정합니다.</p>
      <div class="eq">${tex(String.raw`v = \sqrt{\frac{GM}{r}}, \qquad T = \frac{2\pi r}{v}`)}</div>
      <p>지구에서는 <i>GM</i> = ${sci(M.GM_E, 3)} m³/s²입니다.</p>
      <p><b>저궤도.</b> 국제 우주 정거장은 약 ${M.ISS.alt} km 상공을 나므로 <i>r</i> = ${k(M.R_E)} + ${M.ISS.alt} = ${k(M.ISS_R)} km입니다. 속력은 ${F(M.ISS_V / 1000, 2)} km/s이고 ${F(M.ISS_T / 60)}분에 한 바퀴를 돌아 하루에 약 ${F(M.SIDEREAL_DAY / M.ISS_T)}번 돕니다.</p>
      <p><b>정지 궤도.</b> 적도 위에서 지구가 도는 방향으로 항성일(${k(M.SIDEREAL_DAY)} s)에 한 바퀴를 도는 인공위성은 한 지점 위에 머뭅니다. 케플러의 제3법칙이 그 반지름을 정합니다.</p>
      <div class="eq">${tex(String.raw`r = \left(\frac{GM\,T^2}{4\pi^2}\right)^{1/3} \approx ${k(M.GEO_R)}\ \text{km}`)}</div>
      <p>지표 위 약 ${k(M.GEO_ALT)} km입니다. 기상 위성과 TV 위성이 그곳에 있으며 속력은 ${F(M.GEO_V / 1000, 2)} km/s에 불과합니다. <b>그림</b>은 실제 비율로 그렸습니다. 우주 정거장은 지구 바로 위를 스치고, 정지 위성은 적도 위의 파란 점과 함께 돕니다.</p>
      <p>달도 같은 법칙을 따라 ${k(M.MOON.a)} km 떨어져 ${M.MOON.T}일에 한 번 돕니다. 더 높은 궤도는 언제나 더 느리고 더 오래 걸립니다.</p>`,
    cam: { target: [ST.sats, 0, 0], az: 0, el: 8, dist: 46 }, lit: 'geo', look: {}, scene: 'sats',
    fig: "지구 둘레의 두 궤도, 실제 비율",
  },
];

export const PLATES = {
  // 3.1
  orbit: { text: "타원. 모양이 보이도록 행성의 궤도보다 훨씬 길쭉하게 그렸습니다.", facts: () => [['eccentricity', `${M.ELL.e}`]] },
  sun: { text: "태양은 타원의 한 초점에 있습니다. 다른 초점은 공간의 한 점일 뿐입니다.", facts: () => [] },
  planet: { text: "행성. 두 초점까지의 거리의 합은 언제나 같은 길이 2a입니다.", facts: s => { const p = M.kepler(M.frac(s.c / M.ELL.run), M.ELL.e), r1 = Math.hypot(p.x, p.y), r2 = Math.hypot(p.x + 2 * M.ELL.e, p.y); return [['r₁', `${F(r1, 2)} a`], ['r₂', `${F(r2, 2)} a`], ["r₁ + r₂", `${F(r1 + r2, 2)} a`]]; } },
  string: { text: "핀 두 개에 실 고리를 걸어 그리면 정확히 이 모양이 됩니다. 실의 길이는 변하지 않습니다.", facts: () => [] },
  // 3.2
  orbit2: { text: "이심률 0.6인 궤도로, 일부 혜성의 궤도와 비슷한 모양입니다.", facts: () => [] },
  near: { text: "근일점 근처에서 궤도의 10분의 1 동안 쓸고 간 넓이: 짧은 반지름, 긴 호.", facts: () => [['time', "주기의 1/10"]] },
  far: { text: "원일점 근처에서 궤도의 10분의 1 동안 쓸고 간 넓이: 긴 반지름, 짧은 호. 넓이는 같습니다.", facts: () => [['time', "주기의 1/10"]] },
  planet2: { text: "행성은 태양을 향해 떨어지면서 빨라지고, 멀어지며 올라가면서 느려집니다.", facts: s => { const r = M.rAt(M.frac(s.c / M.AREA.run), M.AREA.e); return [['distance', `${F(r, 2)} a`], ['speed', `평균의 ${F(M.speed(r), 2)}배`]]; } },
  // 3.3
  law: { text: "T² = a³ (년, AU). 양쪽 로그 눈금 그래프에서 기울기 3/2인 직선입니다.", facts: () => [] },
  planets: { text: "여덟 행성 모두 정확히 직선 위에 있습니다.", facts: () => M.PLANETS.map(([n, a, T]) => [n, `${a} AU, ${T}년`]) },
  probe3: { text: "지구 근접 소행성에서 먼 혜성까지, 태양 둘레를 도는 모든 천체.", facts: s => { const a = M.probeA(s.c); return [['a', `${F(a, 2)} AU`], ['T', `${F(M.third(a), 2)} yr`]]; } },
  // 3.4
  masses: { text: "임의의 두 질량. 각각 상대 쪽으로 같은 크기의 힘을 느낍니다.", facts: s => [['separation', `시작의 ${F(M.rNow(s.c), 2)}배`]] },
  forces: { text: "중력: 크기는 같고 방향은 반대이며, 1/r²로 줄어듭니다.", facts: s => [['force', `시작의 ${F(1 / M.rNow(s.c) ** 2, 2)}배`]] },
  curve: { text: "r에 따른 F: 역제곱 곡선.", facts: () => [["2r에서", '1/4'], ["3r에서", '1/9']] },
  // 3.5
  earth: { text: "두 궤도와 같은 비율로 그린 지구.", facts: () => [['radius', `${k(M.R_E)} km`], ['GM', `${sci(M.GM_E, 3)} m³/s²`]] },
  iss: { text: "저궤도를 도는 국제 우주 정거장.", facts: () => [['altitude', `약 ${M.ISS.alt} km`], ['speed', `${F(M.ISS_V / 1000, 2)} km/s`], ['period', `${F(M.ISS_T / 60)} min`]] },
  geo: { text: "정지 위성: 항성일에 한 번 공전하므로 적도 위의 한 점 위에 머뭅니다. (그림에서는 우주 정거장이 하루에 " + M.ISS_LAPS + " 바퀴를 도는 것으로 그렸지만, 실제로는 약 " + F(M.SIDEREAL_DAY / M.ISS_T) + '.)', facts: () => [['radius', `${k(M.GEO_R)} km`], ['altitude', `${k(M.GEO_ALT)} km`], ['speed', `${F(M.GEO_V / 1000, 2)} km/s`]] },
};
