// Chapter 2, page by page: water waves (linear wave theory). Text and charts on the left page; on the right, the
// camera, the lit thing and the scene. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample } from '../flow.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const W = M.SWELL, SH = M.SHALLOW, GR = M.GROUP, SO = M.SHOAL, TS = M.TSUNAMI;

export const PAGES = [
  {
    kicker: "2장", title: "물결파", sub: "에너지는 움직이고, 물은 제자리에 있다",
    body: `
      <p class="lede">너울은 바다를 가로지르지만, 그 안의 물은 그러지 않는다. 각 물 입자는 작은 고리를 한 바퀴 돌고 출발한 자리로 돌아오며, 나아가는 것은 <b>모양</b>과 <b>에너지</b>뿐이다.</p>
      <p>그림은 주기 ${W.T} s, 파장 ${W.H} m의 너울이다. 마루는 ${f(W.L, 0)} m 간격이고 ${f(W.c, 1)} m/s로 움직인다. 점 하나하나가 물 입자이며, 파도 하나에 한 바퀴씩 돈다. 빨간 점은 수면에 있다.</p>
      <p>이 단원에서는 <b>선형(에어리) 파동 이론</b>을 쓴다. 파도가 작아서 수면 기울기가 작고, 나머지 물은 정지해 있다고 본다. 긴 파도가 짧은 파도를 앞지르는 이유, 지진해일이 제트기 속력으로 대양을 건너는 이유, 파도가 해변에서 가팔라지다 부서지는 이유를 설명한다.</p>
      <p class="hintline">움직임을 실제보다 ${M.DRAW}배 크게 그렸다.</p>`,
    cam: cam('orbits', 23, { az: -12, el: 8 }), lit: 'swell', look: {}, scene: 'orbits',
    fig: "너울 아래에서 원을 그리는 입자들",
  },
  {
    kicker: '2.1', title: "파도 나타내기", sub: "파고, 파장, 주기, 속력",
    body: `
      <p class="lede">작은 파도의 수면은 진행하는 코사인 곡선이다.</p>
      <div class="eq">${tex(String.raw`\eta(x, t) = \frac{H}{2}\cos(kx - \omega t), \qquad k = \frac{2\pi}{\lambda},\quad \omega = \frac{2\pi}{T}`)}</div>
      <p><b>파고</b> <i>H</i>는 마루에서 골까지(${W.H} m), <b>파장</b> λ는 마루에서 마루까지(${f(W.L, 1)} m), <b>주기</b> <i>T</i>는 한 점을 마루들이 지나가는 시간 간격(${W.T} s)이다. 마루는 한 주기에 한 파장을 움직이므로, 그 속력인 <b>위상 속력</b>(파속)은 다음과 같다.</p>
      <div class="eq">${tex(String.raw`c = \frac{\lambda}{T} = \frac{\omega}{k} = ${f(W.c, 1)}\text{ m/s}`)}</div>
      <p><b>파형 경사</b> <i>H</i>/λ = ${f(W.steep, 3)}가 여기서 ‘작다’는 말의 기준이다. 선형 이론은 이 값이 몇 퍼센트일 때 성립한다.</p>
      <p class="hintline">높이는 길이보다 약 9배 크게 그렸다.</p>`,
    cam: cam('anatomy', 23, { az: -6, el: 5 }), lit: 'crest', look: {}, scene: 'anatomy',
    fig: "파고, 파장, 움직이는 마루",
  },
  {
    kicker: '2.2', title: "분산 관계", sub: "긴 파도가 더 빠르다",
    body: `
      <p class="lede">중력은 솟은 마루를 다시 끌어내리고, 물의 관성은 마루를 수평선 너머로 밀어 올린다. 수면에서 이 균형을 두고 아래 흐름의 라플라스 방정식을 풀면 진동수가 파수와 수심 <i>h</i>에 연결된다.</p>
      <div class="eq">${tex(String.raw`\omega^2 = g k \tanh(kh)`)}</div>
      <p>그러므로 속력 <i>c</i> = ω/<i>k</i>는 파장에 따라 달라진다. 물결파는 <b>분산성</b>이다. 두 극한이 있다.</p>
      <div class="eq">${tex(String.raw`kh \gg 1:\; c = \sqrt{\frac{g\lambda}{2\pi}} \qquad\quad kh \ll 1:\; c = \sqrt{g h}`)}</div>
      <p>심해(<i>h</i> &gt; λ/2)는 바닥을 느끼지 않으며, 긴 파도가 더 빠르다. 천해(<i>h</i> &lt; λ/20)는 모든 파도를 같은 √(<i>gh</i>)로 늦춘다. 이 그래프에서 <i>h</i> = ${M.DISP_H} m이며, 짧은 파도는 심해 곡선을 따르고 긴 파도는 ${f(M.cShallow(M.DISP_H))} m/s로 평평해진다. 여기에 도착한 주기 ${W.T} s의 너울은 ${f(M.DISP.swell)} m/s로 느려지고 파장은 ${f(M.DISP.swellL, 1)} m로 짧아지지만, 주기는 바뀌지 않는다.</p>`,
    cam: cam('disp', 25, { az: -6, el: 5, dx: 0.4 }), lit: 'disp', look: {}, scene: 'disp',
    fig: "파장에 따른 파속, 수심 10 m",
  },
  {
    kicker: '2.3', title: "심해", sub: "깊이에 따라 사라지는 원",
    body: `
      <p class="lede">심해파 아래에서 각 입자는 원을 그리며 움직인다. 수면에서 반지름은 <i>H</i>/2 = ${f(W.a, 1)} m이고 속력은 ${tex.inline(String.raw`a\omega`)} = ${f(W.u)} m/s로, 마루의 ${f(W.c, 1)} m/s보다 훨씬 작다. 아래로 갈수록 원은 지수적으로 작아진다.</p>
      <div class="eq">${tex(String.raw`r(z) = \frac{H}{2}\,e^{kz} \qquad (z \le 0)`)}</div>
      <p>반 파장 깊이(${f(W.L / 2, 0)} m)에서 궤도는 수면의 <i>e</i><sup>−π</sup> = ${f(100 * W.half, 1)}%이다. 그곳의 잠수함은 폭풍을 거의 느끼지 못한다. ‘심해’가 <i>h</i> &gt; λ/2라는 뜻인 것도 이 때문이다. 바닥이 닿지 않는다.</p>
      <p>심해에서는 <i>c</i> = <i>gT</i>/2π, λ = <i>gT</i>²/2π이므로 주기 ${W.T} s의 너울은 파장이 ${f(W.L, 0)} m이다. 해변에서 파도의 주기를 재면 그 파도가 얼마나 멀리서, 얼마나 빠르게 왔는지 알 수 있다.</p>
      <div class="charts">${chart({ x0: 0, x1: 80, y0: 0, y1: 100, xlabel: "수면 아래 깊이 (m)", ylabel: "궤도 크기, 수면에서의 %", label: "깊이에 따른 궤도 크기: 반 파장 깊이에서 4퍼센트로 지수적으로 감소", h: 140,
        series: [{ pts: sample(d => 100 * M.decay(-d), 0, 80) }], marks: [[W.L / 2, 100 * W.half, 'λ/2', -10, -10]] })}</div>`,
    cam: cam('orbits', 20, { az: -4, el: 3 }), lit: 'decay', look: {}, scene: 'orbits',
    fig: "깊이에 따라 작아지는 궤도",
  },
  {
    kicker: '2.4', title: "천해와 지진해일", sub: "모든 파도가 √(gh)로",
    body: `
      <p class="lede">파장이 수심보다 훨씬 길면 궤도는 납작한 <b>타원</b>이 된다. 물은 바닥에서도 수면만큼 앞뒤로 출렁이고, 속력은 더 이상 파장에 달려 있지 않다. 수심 ${SH.h} m의 이 대륙붕에서 주기 ${SH.T} s의 파도는 파장이 ${f(SH.L, 0)} m(<i>h</i>/λ = ${f(SH.ratio, 3)})이고 ${f(SH.c, 2)} m/s로 움직이며, √(<i>gh</i>)는 ${f(SH.cs, 2)} m/s이다.</p>
      <p>해저를 들어 올리는 지진이 일으키는 <b>지진해일(쓰나미)</b>은 파장이 백 킬로미터에 이를 수 있어서, 깊은 대양조차 이 파도에게는 얕다.</p>
      <table class="data"><tr><th></th><th>수심</th><th><i>c</i> = √(<i>gh</i>)</th></tr>
        ${TS.map(t => `<tr><td>${t.where}</td><td>${t.h.toLocaleString('en-US')} m</td><td>${f(t.c, 0)} m/s = ${f(t.kmh, 0)} km/h</td></tr>`).join('')}</table>
      <p>얕은 곳에 다다르면 여객기 속력에서 달리는 속력으로 느려진다. 뒤쪽이 앞쪽을 따라잡고, 파장은 짧아지며, 에너지는 높이로 쌓인다.</p>
      <p class="hintline">가로 움직임을 실제보다 ${M.XDRAW}배 크게 그렸다.</p>`,
    cam: cam('shallow', 22, { az: -6, el: 4 }), lit: 'ellipses', look: {}, scene: 'shallow',
    fig: "얕은 대륙붕에서 납작해진 궤도",
  },
  {
    kicker: '2.5', title: "군속도", sub: "에너지는 자기만의 속력으로 나아간다",
    body: `
      <p class="lede">파장이 조금 다른 두 파도를 더하면 맥놀이가 생겨 마루들이 <b>포락선</b> 아래에 묶인다. 각 마루는 위상 속력으로 나아가지만, 포락선과 그에 실린 에너지는 <b>군속도</b>로 나아간다.</p>
      <div class="eq">${tex(String.raw`c_g = \frac{d\omega}{dk} = \frac{c}{2}\left(1 + \frac{2kh}{\sinh 2kh}\right)`)}</div>
      <p>심해에서는 <i>c</i><sub>g</sub> = <i>c</i>/2이고, 천해에서는 <i>c</i><sub>g</sub> = <i>c</i>이다. 여기서는 파장이 ${f(GR.L1, 1)} m와 ${f(GR.L2, 1)} m인 두 심해파로, 마루는 ${f(GR.c, 2)} m/s로, 포락선은 ${f(GR.cg, 2)} m/s로 움직인다.</p>
      <p>빨간 마루를 따라가 보자. 파군의 뒤쪽에서 태어나 가운데를 지나며 자라고 앞쪽에서 사라진다. 먼 폭풍에서 온 너울은 이런 파군(‘세트’)으로 도착하며, 그 에너지는 <i>c</i>가 아니라 <i>c</i><sub>g</sub>로 대양을 건너왔다.</p>
      <p class="hintline">실제보다 ${GR.speed}배 빠르게 보여 준다. 높이는 축척을 따르지 않는다.</p>`,
    cam: cam('group', 22, { az: -6, el: 4 }), lit: 'envelope', look: {}, scene: 'group',
    fig: "더 느린 포락선을 통과해 달리는 마루",
  },
  {
    kicker: '2.6', title: "천수 변형과 쇄파", sub: "느려지고, 짧아지고, 높아지고, 넘어진다",
    body: `
      <p class="lede">해안에 다가오는 파도는 주기를 유지한 채 느려지므로 파장이 짧아진다. 주기 ${SO.T} s의 이 파도는 수심 ${SO.h0} m에서 파장이 ${f(SO.L0, 0)} m, 부서지는 곳에서 ${f(SO.Lb, 0)} m이다. 에너지 플럭스, 곧 단위 면적당 에너지에 <i>c</i><sub>g</sub>를 곱한 값은 갈 곳이 없으므로 <i>c</i><sub>g</sub>가 줄면 높이가 커진다.</p>
      <div class="eq">${tex(String.raw`H\sqrt{c_g} = \text{constant} \quad\Rightarrow\quad \frac{H}{H_0} = \sqrt{\frac{c_{g0}}{c_g}}`)}</div>
      <p>파도는 마루를 더는 지탱하지 못할 때 부서진다. 천해에서는 <i>H</i> ≈ ${SO.gamma}<i>h</i>일 때(맥코완 한계), 심해에서는 파형 경사가 약 1/7을 넘을 때이다. 이 ${SO.H0} m 파도는 ${f(SO.Hb)} m로 자라 수심 ${f(SO.hb)} m에서 부서지며, 해안선에서 ${f(SO.len - SO.xb, 0)} m 떨어진 곳이다.</p>
      <div class="charts">${chart({ x0: 0, x1: SO.h0, y0: 0, y1: 2, xlabel: "깊이 h (m)", ylabel: "파고 H (m)", label: "천수 변형 중 수심에 따른 파고와 쇄파선 H = 0.78h", h: 140, xlabels: [0, SO.h0],
        series: [{ pts: sample(h => M.heightAt(h), SO.hb, SO.h0) }, { cls: 'trend', pts: [[0, 0], [2 / SO.gamma, 2]], tag: [1.5, SO.gamma * 1.5, "H = 0.78h"] }], marks: [[SO.hb, SO.Hb, 'breaks', 8, 4]] })}</div>`,
    cam: cam('shoal', 22, { az: -8, el: 4 }), lit: 'break', look: {}, scene: 'shoal',
    fig: "해변에서 천수 변형을 거쳐 부서지는 파도",
  },
];

export const PLATES = {
  swell: { text: `각 입자는 파도 주기마다 고리를 한 바퀴 돈다. 입자의 속력은 마루보다 훨씬 작다. 모양은 나아가고, 물은 그러지 않는다.`,
    facts: () => [['T', `${W.T} s`], ["λ = gT²/2π", `${f(W.L, 1)} m`], ["c = λ/T", `${f(W.c, 2)} m/s`], ["궤도 속력 aω", `${f(W.u, 2)} m/s`]] },
  decay: { text: `깊이 λ/2π마다 궤도는 e배만큼 작아진다(여기서는 ${f(1 / W.k, 1)} m).`,
    facts: () => [['k', `${f(W.k, 4)} 1/m`], ["8 m에서", `${f(100 * M.decay(-8), 1)}%`], ["28 m에서", `${f(100 * M.decay(-28), 1)}%`], ["λ/2에서", `${f(100 * W.half, 1)}%`]] },
  anatomy: { text: `작은 파도의 수면: 오른쪽으로 움직이는 코사인 곡선.`,
    facts: () => [['H', `${W.H} m`], ['λ', `${f(W.L, 1)} m`], ['T', `${W.T} s`], ['H/λ', f(W.steep, 4)]] },
  crest: { text: `마루는 한 주기에 한 파장을 움직인다.`,
    facts: () => [["k = 2π/λ", `${f(W.k, 4)} 1/m`], ["ω = 2π/T", `${f(W.w, 4)} 1/s`], ["c = ω/k", `${f(W.c, 2)} m/s`]] },
  disp: { text: `파장마다 자기만의 속력이 있다. 수심 10 m에서 짧은 파도는 바닥을 느끼지 못해 심해 곡선을 따르고, 긴 파도는 √(gh)로 묶인다.`,
    facts: () => [['h', `${M.DISP_H} m`], ["λ = 20 m", `${f(M.cOfLambda(20, M.DISP_H), 2)} m/s`], ["λ = 100 m", `${f(M.cOfLambda(100, M.DISP_H), 2)} m/s`], ["λ = 300 m", `${f(M.cOfLambda(300, M.DISP_H), 2)} m/s`], ['√(gh)', `${f(M.cShallow(M.DISP_H), 2)} m/s`]] },
  limits: { text: `심해 선은 √λ로 끝없이 오르고, 천해 선은 평평하다. 실제 곡선은 앞의 것에서 떠나 뒤의 것에 합류한다.`,
    facts: () => [["심해, λ = 20 m", `${f(M.cDeep(20), 2)} m/s`], ["천해, h = 10 m", `${f(M.cShallow(M.DISP_H), 2)} m/s`]] },
  shallow: { text: `대륙붕 위의 긴 파도: 속력은 수심만으로 정해진다.`,
    facts: () => [['h', `${SH.h} m`], ['T', `${SH.T} s`], ['λ', `${f(SH.L, 1)} m`], ['c', `${f(SH.c, 2)} m/s`], ['√(gh)', `${f(SH.cs, 2)} m/s`]] },
  ellipses: { text: `바닥 가까이에서는 수직 운동이 사라지지만(물이 바닥을 뚫고 갈 수 없다), 가로 운동은 수면만큼 크다.`,
    facts: () => [0.4, 3.4].flatMap(z => { const [A, Bv] = M.ellipse(z); return [[`바닥에서 ${f(z, 1)} m 위: 가로`, `${f(A, 2)} m`], [`바닥에서 ${f(z, 1)} m 위: 위아래`, `${f(Bv, 3)} m`]]; }) },
  group: { text: `길이가 거의 같은 두 파도의 합: 마루가 겹치는 곳에서는 합이 크고, 반 맥놀이 뒤에는 상쇄된다.`,
    facts: () => [["λ₁, λ₂", `${f(GR.L1, 1)} m, ${f(GR.L2, 1)} m`], ["한 집단", `파장 ${f(GR.packet, 0)} m`], ["마루 c", `${f(GR.c, 2)} m/s`]] },
  envelope: { text: `포락선은 두 파도 사이의 느린 맥놀이이다. Δω/Δk, 곧 군속도로 움직인다.`,
    facts: () => [['Δω/Δk', `${f(GR.cg, 2)} m/s`], ["c_g / c", f(GR.cg / GR.c, 3)]] },
  beach: { text: `수심이 얕아지면 파도는 느려지고 파장이 짧아지며, 같은 에너지 플럭스를 나르기 위해 높이가 커진다.`,
    facts: () => [["먼바다: h, H, λ", `${SO.h0} m, ${SO.H0} m, ${f(SO.L0, 1)} m`], ["쇄파 시점: h, H, λ", `${f(SO.hb, 2)} m, ${f(SO.Hb, 2)} m, ${f(SO.Lb, 1)} m`]] },
  break: { text: `이 선을 넘으면 마루가 그 아래의 물보다 앞서 나가 쏟아지거나 말려 부서진다. 부서진 파도는 단파(bore)가 되어 해안으로 달려가며, 높이는 0.78h 근처로 유지된다.`,
    facts: () => [["쇄파 시 H / h", f(SO.Hb / SO.hb, 3)], ["해안으로부터의 거리", `${f(SO.len - SO.xb, 1)} m`]] },
};
