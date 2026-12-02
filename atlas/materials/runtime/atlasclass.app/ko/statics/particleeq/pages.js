// Chapter 2 of Statics, page by page: equilibrium of a particle (the free-body diagram, springs, cables and pulleys,
// coplanar force systems, a design load, and three-dimensional systems). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const R = M.RING, S = M.SPR, P = M.PUL, D = M.D3;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 12 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "2장", title: "입자의 평형", sub: "ΣF = 0",
    body: `
      <p class="lede">물체가 정지해 있거나 등속도로 움직이면 <b>평형</b> 상태이다. 뉴턴의 제1법칙에 따르면 이는 물체에 작용하는 힘의 합이 0일 때, 곧 <b>ΣF</b> = <b>0</b>일 때 정확히 일어난다.</p>
      <p>모든 힘이 한 점에서 만나면 물체를 <b>질점</b>으로 다룰 수 있다. 여기서는 ${R.m} kg 상자가 두 케이블이 잡고 있는 고리에 매달려 있다. 고리에는 세 힘이 작용한다. 두 케이블의 장력과 상자의 무게 <i>W</i> = <i>mg</i> = ${R.m} × ${M.G} = ${f(R.W, 0)} N이다.</p>
      <p>모든 정역학 문제의 첫 단계는 <b>자유물체도</b>이다. 물체만 따로 그리되 닿아 있는 모든 것으로부터 떼어 내고, 그것들이 물체에 가하는 모든 힘을 그린다. 그 밖의 것은 그리지 않는다. 그림에서 고리의 세 힘이 고리에서 뻗어 나온다.</p>
      <p>케이블은 자기 길이를 따라 당기기만 할 수 있다. 그래서 각 장력의 방향은 계산하기 전에 이미 알려져 있고 크기만 모른다. 미지수는 둘이고, 평면에서는 식도 둘이다. ΣF<sub>x</sub> = 0과 ΣF<sub>y</sub> = 0이다.</p>`,
    cam: cam('ring', 1.5, { dx: -0.2 }), lit: 'ring', scene: 'ring', look: {},
    fig: "고리와 그 자유물체도",
  },
  {
    kicker: '2.1', title: "용수철", sub: "F = ks",
    body: `
      <p class="lede">선형 탄성 스프링은 늘어난 길이에 비례하는 힘으로 되당긴다(압축되면 밀어낸다). <i>F</i> = <i>ks</i>.</p>
      <p><i>k</i>는 N/m 단위의 <b>강성</b>(스프링 상수)이고, <i>s</i> = <i>l</i> − <i>l</i><sub>0</sub>은 <b>변형량</b>, 곧 현재 스프링 길이에서 늘어나지 않았을 때의 길이를 뺀 값이다.</p>
      <p><i>k</i> = ${S.k} N/m, <i>l</i><sub>0</sub> = ${S.l0} m인 스프링에 ${S.m} kg 하중을 매단다. 정지해 있을 때 스프링이 무게 전부를 떠받친다.</p>
      <div class="eq">${tex(String.raw`s = \frac{W}{k} = \frac{8(9.81)}{400} = 0.196\ \text{m}`)}</div>
      <p>따라서 스프링의 길이는 ${f(S.l, 3)} m가 된다. 그림에서는 하중을 손으로 내려놓는데, 손이 아직 하중의 일부를 받치고 있는 동안(파란색)에는 스프링이 덜 늘어난다. 스프링이 늘어난 정도는 그 힘을 나타내며, 용수철저울이 이렇게 작동한다.</p>`,
    cam: cam('spring', 1.7), lit: 'spring', scene: 'spring', look: {},
    fig: "하중을 받는 스프링",
  },
  {
    kicker: '2.2', title: "케이블과 도르래", sub: "도르래는 힘의 방향을 바꿀 뿐 크기를 바꾸지 않는다",
    body: `
      <p class="lede">정역학에서는 케이블을 무게가 없고 늘어나지 않는 것으로, 도르래를 마찰이 없는 것으로 다룬다. 그러면 케이블은 도르래 위에서 휘어도 어디에서나 <b>같은 장력</b>을 지닌다.</p>
      <p>${P.m} kg 블록이 도르래에 걸린 케이블에 매달려 있으므로 자유단이 어느 각도로 나가든 양쪽의 장력은 <i>T</i> = ${f(P.W)} N이다.</p>
      <p>그러나 도르래의 축은 두 장력을 모두 받는다. 자유단이 수직에서 θ만큼 벌어지면 두 장력의 합은 다음과 같다.</p>
      <div class="eq">${tex(String.raw`F_\text{axle} = 2T\cos\tfrac{\theta}{2}`)}</div>
      ${tbl(['θ', "축 하중"], [[`0°`, `${f(M.axleOf(0))} N (2<i>T</i>)`], [`${P.th}°`, `${f(P.axle)} N`], [`90°`, `${f(M.axleOf(90))} N (√2 <i>T</i>)`]])}
      <p>밧줄을 곧바로 되돌려 보내는 도르래는 두 배의 하중을 받는다. 도르래의 브래킷은 이에 맞게 설계해야 한다.</p>`,
    cam: cam('pulley', 1.9), lit: 'pulley', scene: 'pulley', look: {},
    fig: "마찰 없는 도르래에 걸린 케이블",
  },
  {
    kicker: '2.3', title: "공면 힘계", sub: "식 둘, 미지수 둘",
    body: `
      <p class="lede">다시 고리로 돌아가자. <i>x</i>는 오른쪽, <i>y</i>는 위쪽으로 잡고, 각 힘의 성분을 쓴 뒤 두 합을 모두 0으로 놓는다.</p>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ \ T_2\cos 45^\circ - T_1\cos 30^\circ = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ T_1\sin 30^\circ + T_2\sin 45^\circ - 1962 = 0`)}</div>
      <p>첫 식에서 <i>T</i><sub>2</sub> = 1.225 <i>T</i><sub>1</sub>이고, 이를 둘째 식에 넣는다.</p>
      ${tbl(['', 'tension'], [["<i>T</i><sub>1</sub> (30° 케이블)", `${f(R.T1)} N`], ["<i>T</i><sub>2</sub> (45° 케이블)", `${f(R.T2)} N`]])}
      <p>두 장력이 모두 양수이므로 두 케이블이 실제로 당긴다. 가정한 방향이 맞았다. 답이 음수라면 케이블이 밀어야 한다는 뜻인데, 케이블은 그럴 수 없다.</p>
      <p>머리와 꼬리를 이어 그리면 평형을 이루는 세 힘은 삼각형을 닫는다(장치의 오른쪽). 여기서는 각 장력이 무게보다 작지만, 케이블을 더 눕히면 무게를 넘어선다.</p>`,
    cam: cam('solve', 1.5, { dx: 0.4, dist: 13 }), lit: 'solve', scene: 'solve', look: {},
    fig: "고리의 힘 삼각형",
  },
  {
    kicker: '2.4', title: "안전하게 견디는 최대 하중", sub: "어느 케이블이 먼저 끊어지는가",
    body: `
      <p class="lede">설계에서는 질문을 거꾸로 한다. 각 케이블이 견딜 수 있는 힘이 주어졌을 때, 얼마나 무거운 상자를 매달 수 있을까?</p>
      <p>2.3의 식은 선형이므로 각 장력은 무게의 일정한 비율이다. <i>T</i><sub>1</sub> = ${f(M.K1, 3)} <i>W</i>, <i>T</i><sub>2</sub> = ${f(M.K2, 3)} <i>W</i>이다. 어느 케이블이든 ${M.CAP} N에서 끊어진다면 45° 케이블이 먼저 그 값에 이른다.</p>
      <div class="eq">${tex(String.raw`W_\text{max} = \frac{2000}{0.897} = 2231\ \text{N}, \quad m_\text{max} = \frac{2231}{9.81} = 227\ \text{kg}`)}</div>
      <p>그 하중에서 케이블 1은 ${f(M.K1 * M.WMAX, 0)} N만 받는다. 그림에서는 상자가 100 kg에서 260 kg까지 커지며, ${f(M.MMAX, 0)} kg을 넘으면 45° 케이블이 빨갛게 변한다.</p>
      <p>항상 모든 부재를 각자의 한계와 비교해 확인하자. 결정하는 것이 가장 가파르게 보이는 부재라고는 할 수 없다.</p>`,
    cam: cam('maxload', 1.5), lit: 'maxload', scene: 'maxload', look: {},
    fig: "케이블이 끊어질 때까지 하중을 받은 장치",
  },
  {
    kicker: '2.5', title: "3차원 계", sub: "식 셋, 미지수 셋",
    body: `
      <p class="lede">공간에서 ΣF = 0은 식 셋, 곧 ΣF<sub>x</sub> = ΣF<sub>y</sub> = ΣF<sub>z</sub> = 0을 주며, 이는 미지의 장력 셋을 구하기에 충분하다.</p>
      <p>${D.m} kg 상자(<i>W</i> = ${f(D.W, 0)} N)가 고리 O에서 케이블로 A (${D.A.join(', ')}) m, B (${D.B.join(', ')}) m, C (${D.C.join(', ')}) m에 매달려 있다. 각 장력을 <i>T</i>에 그 단위벡터를 곱한 것으로 쓴다(1.5장). OA와 OB는 길이가 3 m이고 OC는 5 m이다.</p>
      <div class="eq">${tex(String.raw`x:\ -\tfrac23 T_A + \tfrac23 T_B = 0`)}</div>
      <div class="eq">${tex(String.raw`y:\ -\tfrac13 T_A - \tfrac13 T_B + \tfrac35 T_C = 0`)}</div>
      <div class="eq">${tex(String.raw`z:\ \tfrac23 T_A + \tfrac23 T_B + \tfrac45 T_C - 981 = 0`)}</div>
      <p>따라서 <i>T</i><sub>A</sub> = <i>T</i><sub>B</sub>이고, <i>T</i><sub>C</sub> = (10/9)<i>T</i><sub>A</sub>이며, (20/9)<i>T</i><sub>A</sub> = 981 N이다.</p>
      ${tbl(['cable', 'tension'], [['OA', `${f(D.TA, 2)} N`], ['OB', `${f(D.TB, 2)} N`], ['OC', `${f(D.TC, 2)} N`]])}`,
    cam: cam('threed', 1.8, { az: -30, el: 14, dist: 13 }), lit: 'threed', scene: 'threed', look: {},
    fig: "세 케이블에 매단 상자",
  },
];

export const PLATES = {
  ring: { text: "떼어 낸 고리: 케이블을 따라 작용하는 두 장력과 아래로 매달린 무게. 이들의 합은 0이다.",
    facts: () => [["<i>W</i> = <i>mg</i>", `${f(R.W, 0)} N`], ["<i>T</i><sub>1</sub>", `${f(R.T1)} N`], ["<i>T</i><sub>2</sub>", `${f(R.T2)} N`]] },
  spring: { text: "스프링의 힘은 k에 늘어난 길이를 곱한 값이다. 손이 하중을 함께 받치는 동안에는 스프링이 덜 늘어난다.",
    facts: s => { const p = M.springAt(M.T(s, 'spring')); return [["늘어난 길이 <i>s</i>", `${f(p.s, 3)} m`], ["스프링의 힘 <i>ks</i>", `${f(p.F)} N`], ['hand', `${f(p.hand)} N`]]; } },
  pulley: { text: "장력은 양쪽에서 같다. 축은 두 장력의 벡터합을 받는다.",
    facts: s => { const th = M.pulleyAt(M.T(s, 'pulley')); return [["<i>T</i>", `${f(P.W)} N`], ['θ', `${f(th, 0)}°`], ["축 하중", `${f(M.axleOf(th))} N`]]; } },
  solve: { text: "평형을 이루는 세 힘을 머리와 꼬리로 이어 붙이면 닫힌 삼각형이 된다.",
    facts: () => [["<i>W</i>", `${f(R.W, 0)} N`], ["<i>T</i><sub>1</sub>", `${f(R.T1)} N`], ["<i>T</i><sub>2</sub>", `${f(R.T2)} N`]] },
  maxload: { text: `각 장력은 하중에 비례해 커진다. 45° 케이블이 먼저 ${M.CAP} N에 이른다.`,
    facts: s => { const m = M.loadAt(M.T(s, 'maxload')), W = m * M.G; return [['mass', `${f(m, 0)} kg`], ["<i>T</i><sub>1</sub>", `${f(M.K1 * W, 0)} N`], ["<i>T</i><sub>2</sub>", `${f(M.K2 * W, 0)} N`]]; } },
  threed: { text: "공간의 세 케이블이 고리를 잡고 있다. 각 장력은 자기 케이블을 따라 작용한다.",
    facts: () => [["<i>T</i><sub>A</sub>", `${f(D.TA, 2)} N`], ["<i>T</i><sub>B</sub>", `${f(D.TB, 2)} N`], ["<i>T</i><sub>C</sub>", `${f(D.TC, 2)} N`]] },
};
