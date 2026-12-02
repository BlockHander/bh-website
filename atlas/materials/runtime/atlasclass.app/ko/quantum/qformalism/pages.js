// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const VEC_CAM = { target: [ST.vec + 0.2, -0.2, 0], az: 22, el: 14, dist: 30 };

export const PAGES = [
  {
    kicker: "5장", title: "형식론", sub: "벡터로서의 상태, 연산자로서의 관측량",
    body: `      <p class="lede">파동함수는 화살표처럼 더하고, 크기를 바꾸고, 겹침을 가진다. 양자역학은 이를 문자 그대로 받아들인다. 상태는 가능한 상태들의 공간에 있는 길이 1인 벡터이고, 측정 가능한 양은 그 벡터에 작용하는 연산자이며, 모든 확률은 사영의 제곱이다.</p>
      <p>그림은 세 기저 상태를 가진 공간의 한 상태를 보여 준다. 세 축 방향의 성분이 진폭이고, 그 제곱인 막대가 계를 각 상태에서 발견할 확률이며, 막대의 합은 언제나 1이다.</p>
      <p>이것은 전자의 스핀(2차원)부터 직선 위의 입자(무한 차원)까지 모든 양자계의 언어이다. 이 장에서는 디랙 표기법, 에르미트 연산자, 측정 공리, 교환자와 일반 불확정성 원리, 그리고 시간 변화의 규칙을 다룬다.</p>`,
    cam: VEC_CAM, lit: 'probs', look: {}, scene: 'vec',
    fig: "상태는 단위 벡터이다",
  },
  {
    kicker: '5.1', title: "벡터로서의 상태", sub: "켓, 브라, 내적",
    body: `      <p class="lede">폴 디랙의 표기법은 상태를 <b>켓</b> |ψ⟩로 쓴다. 켓은 내적이 있는 복소 벡터 공간, 곧 <b>힐베르트 공간</b>에 속한다. 파동함수의 내적은 적분이다.</p>
      <div class="eq">${tex(String.raw`\langle\phi|\psi\rangle = \int \phi^*(x)\,\psi(x)\,dx, \qquad \langle\phi|\psi\rangle^* = \langle\psi|\phi\rangle`)}</div>
      <p>⟨φ|는 <b>브라</b>, 곧 괄호의 왼쪽 절반이다. ⟨ψ|ψ⟩ = 1이면 상태가 규격화되어 있다. 정규직교 기저 |<i>n</i>⟩(⟨<i>m</i>|<i>n</i>⟩ = δ<sub><i>mn</i></sub>)가 주어지면 모든 상태는 기저 켓들의 합이며, 성분은 사영으로 구한다.</p>
      <div class="eq">${tex(String.raw`|\psi\rangle = \sum_n c_n|n\rangle, \qquad c_n = \langle n|\psi\rangle, \qquad \sum_n |c_n|^2 = 1`)}</div>
      <p>3장의 우물의 φ<sub><i>n</i></sub>이 그런 기저의 하나이고, 거기의 <i>c</i><sub><i>n</i></sub>이 바로 이 성분들이다.</p>
      <p><b>예제.</b> 3차원에서 |ψ⟩ = (|1⟩ + 2|2⟩ + 3|3⟩)/√14이다. 그 확률은 다음과 같다.</p>
      <div class="eq">${tex(String.raw`\frac{1}{14} = ${M.PROBS[0].toFixed(3)}, \quad \frac{4}{14} = ${M.PROBS[1].toFixed(3)}, \quad \frac{9}{14} = ${M.PROBS[2].toFixed(3)}`)}</div>
      <p>|φ⟩ = (|1⟩ + |2⟩)/√2일 때 겹침은 ⟨φ|ψ⟩ = (1 + 2)/√28 = ${M.OVERLAP.toFixed(3)}이고, |⟨φ|ψ⟩|<sup>2</sup> = 9/28 = ${M.OVERLAP2.toFixed(3)}은 |ψ⟩에 있는 계가 |φ⟩에서 발견될 확률이다.</p>`,
    cam: VEC_CAM, lit: 'comps', look: {}, scene: 'vec',
    fig: "성분은 사영이다",
  },
  {
    kicker: '5.2', title: "관측량", sub: "에르미트 연산자, 실수 고윳값",
    body: `      <p class="lede">측정 가능한 모든 양, 곧 <b>관측량</b>은 선형 연산자 <i>Â</i>이다. |ψ⟩에서의 기댓값은 ⟨ψ|<i>Â</i>|ψ⟩이고, 측정된 평균은 모든 상태에서 실수여야 하므로 <i>Â</i>는 자신의 켤레 전치와 같은 <b>에르미트</b> 연산자여야 한다.</p>
      <div class="eq">${tex(String.raw`\langle\phi|\hat A\psi\rangle = \langle\hat A\phi|\psi\rangle, \qquad A_{mn} = A_{nm}^*`)}</div>
      <p>연산자의 특별한 상태는 <b>고유벡터</b>이다. <i>Â</i>|<i>a</i>⟩ = <i>a</i>|<i>a</i>⟩. 에르미트 연산자에서는 고윳값 <i>a</i>가 실수이고, 서로 다른 고윳값의 고유벡터는 직교하며, 이들은 완전한 기저를 이룬다. 그림은 다음을</p>
      <div class="eq">${tex(String.raw`A = \begin{pmatrix}2 & 1\\ 1 & 2\end{pmatrix}`)}</div>
      <p>모든 단위 벡터에 적용한다. 대부분은 늘어날 뿐 아니라 돌아가기도 한다. 두 방향만 늘어나기만 한다. (1, 1)/√2는 ${M.EIG[0].val}배, (1, −1)/√2는 ${M.EIG[1].val}배이다. 이들이 고유벡터이며 서로 수직이다.</p>
      <p>익숙한 연산자로는, <i>x̂</i>는 <i>x</i>를 곱하는 것, <i>p̂</i> = −<i>i</i>ħ <i>d</i>/<i>dx</i>, 그리고 해밀토니언 <i>Ĥ</i> = <i>p̂</i><sup>2</sup>/2<i>m</i> + <i>V</i>(<i>x̂</i>)가 있고, 해밀토니언의 고유벡터가 3장의 정상 상태이다. 위치와 운동량은 연속 스펙트럼을 가진다. 이들의 “고유함수” δ(<i>x</i> − <i>x</i><sub>0</sub>)와 <i>e</i><sup><i>ipx</i>/ħ</sup>는 규격화할 수 없으며, 합이 아니라 적분을 통해 쓴다.</p>`,
    cam: { target: [ST.herm, -0.4, 0], az: 0, el: 4, dist: 26 }, lit: 'test', look: {}, scene: 'herm',
    fig: "고유벡터는 방향을 유지한다",
  },
  {
    kicker: '5.3', title: "측정", sub: "하나의 고윳값, 그리고 새로운 상태",
    body: `      <p class="lede">측정 공리는 세 부분으로 되어 있다.</p>
      <p>1. <i>A</i>를 측정하면 <i>Â</i>의 고윳값 <i>a</i><sub><i>n</i></sub> 중 하나가 나오고, 다른 값은 나오지 않는다.<br>2. <i>a</i><sub><i>n</i></sub>은 확률 |⟨<i>a</i><sub><i>n</i></sub>|ψ⟩|<sup>2</sup>로 나온다(보른 규칙).<br>3. 측정 직후 상태는 |<i>a</i><sub><i>n</i></sub>⟩이다. 곧바로 다시 측정하면 같은 결과가 나온다.</p>
      <p>3단계인 <b>붕괴</b>는 슈뢰딩거 방정식에서 나오지 않으며, 물리적으로 무엇을 뜻하는지는 지금도 논쟁 중이다(코펜하겐 해석, 다세계 해석, 결어긋남). 무엇이 관측될지 계산하는 규칙에는 의문이 없다.</p>
      <p><b>예제.</b> 지난 페이지의 연산자 <i>A</i>(고윳값 3과 1)와 다음 상태를 생각하자.</p>
      <div class="eq">${tex(String.raw`|\psi\rangle = \frac{\sqrt3}{2}|a_1\rangle + \frac12|a_2\rangle`)}</div>
      <p>(그림에서는 |<i>a</i><sub>1</sub>⟩에서 ${M.MS.th}°에 그려져 있다.) 측정할 때마다 확률 ${M.P1.toFixed(2)}로 3이, 확률 ${M.P2.toFixed(2)}로 1이 나오며, 화살표는 그 축에 붙는다. 같은 상태의 사본이 많을 때는 다음과 같다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\langle A\rangle &= (0.75)(3) + (0.25)(1) = ${M.MEAN_A.toFixed(1)} \\ \sigma_A &= \sqrt{(0.75)(9) + (0.25)(1) - 2.5^2} = ${M.SIG_A.toFixed(3)}\end{aligned}`)}</div>
      <p>한 번의 측정으로 2.5가 나오는 일은 결코 없다. |ψ⟩가 고유벡터라면 σ<sub><i>A</i></sub>는 0이다. 결과가 확실하다.</p>`,
    cam: { target: [ST.measure, -0.2, 0], az: 0, el: 4, dist: 27 }, lit: 'mstate', look: {}, scene: 'measure',
    fig: "측정: 상태가 한 축에 붙는다",
  },
  {
    kicker: '5.4', title: "교환자와 불확정성", sub: "[x̂, p̂] = iħ",
    body: `      <p class="lede">연산자는 교환되지 않을 수 있다. <i>ÂB̂</i>가 <i>B̂Â</i>와 다를 수 있다. 회전이 그 예이다(그림은 책을 <i>x</i>축으로 90°, 다음에 <i>z</i>축으로 돌린 경우와 <i>z</i>축, 다음에 <i>x</i>축으로 돌린 경우를 보여 주며, 결과가 다르다). 이 차이를 재는 것이 <b>교환자</b>이다.</p>
      <div class="eq">${tex(String.raw`[\hat A, \hat B] = \hat A\hat B - \hat B\hat A, \qquad [\hat x, \hat p] = i\hbar`)}</div>
      <p>둘째 식은 임의의 <i>f</i>에 작용시켜 얻는다. <i>x</i>(−<i>i</i>ħ<i>f</i>′) − (−<i>i</i>ħ)(<i>xf</i>)′ = <i>i</i>ħ<i>f</i>. 임의의 두 관측량에 대해 로버트슨 부등식(1929)이 성립한다.</p>
      <div class="eq">${tex(String.raw`\sigma_A\,\sigma_B \ge \frac12\big|\langle[\hat A, \hat B]\rangle\big|`)}</div>
      <p><i>x</i>와 <i>p</i>에서는 하이젠베르크의 σ<sub><i>x</i></sub>σ<sub><i>p</i></sub> ≥ ħ/2이다. 교환되는 관측량은 <b>양립 가능</b>하다. 이들은 고유벡터 기저를 공유하며 둘 다 정확히 알 수 있다. 수소 원자의 <i>Ĥ</i>, <i>L̂</i><sup>2</sup>, <i>L̂<sub>z</sub></i>가 그런 예이다(6장). 양립 불가능한 것들은 그럴 수 없다. 각운동량의 세 성분은 [<i>L̂<sub>x</sub></i>, <i>L̂<sub>y</sub></i>] = <i>i</i>ħ<i>L̂<sub>z</sub></i>를 만족하며, 이는 각운동량이 만들어 내는 회전과 같은 규칙이다.</p>
      <p>시간은 연산자가 아니지만, 지속 시간이 τ인 상태의 에너지 퍼짐이 약 ħ/τ라는 뜻에서 <b>에너지–시간</b> 관계가 성립한다. 수소의 2p 상태는 수명이 τ = ${M.TAU2P * 1e9} ns이므로, 그 스펙트럼선의 자연 선폭은 ħ/τ = ${sci(M.WIDTH_EV)} eV, 곧 1/(2πτ) ≈ ${f(M.WIDTH_HZ / 1e6, 0)} MHz이다.</p>`,
    cam: { target: [ST.commute, -1.0, 0], az: 18, el: 16, dist: 26 }, lit: 'zthenx', look: {}, scene: 'commute',
    fig: "두 번의 회전, 두 가지 순서, 두 가지 결과",
  },
  {
    kicker: '5.5', title: "시간 변화", sub: "에렌페스트: 평균은 고전적으로 움직인다",
    body: `      <p class="lede">슈뢰딩거 방정식 <i>i</i>ħ <i>d</i>|ψ⟩/<i>dt</i> = <i>Ĥ</i>|ψ⟩는 시간에 의존하지 않는 <i>Ĥ</i>에 대해 <b>시간 발전 연산자</b>로 풀린다.</p>
      <div class="eq">${tex(String.raw`|\psi(t)\rangle = e^{-i\hat Ht/\hbar}|\psi(0)\rangle = \sum_n c_n e^{-iE_nt/\hbar}|n\rangle`)}</div>
      <p>이것은 유니터리 연산자이다. 상태 벡터의 길이를 바꾸지 않고 회전시키므로 확률이 보존된다. 모든 기댓값은 다음과 같이 변한다.</p>
      <div class="eq">${tex(String.raw`\frac{d\langle Q\rangle}{dt} = \frac{i}{\hbar}\langle[\hat H, \hat Q]\rangle + \Big\langle\frac{\partial\hat Q}{\partial t}\Big\rangle`)}</div>
      <p>따라서 <i>Ĥ</i>와 교환되는 관측량은 <b>보존</b>된다. <i>x</i>와 <i>p</i>에 대해서는 <b>에렌페스트 정리</b>(1927)가 나온다.</p>
      <div class="eq">${tex(String.raw`\frac{d\langle x\rangle}{dt} = \frac{\langle p\rangle}{m}, \qquad \frac{d\langle p\rangle}{dt} = -\Big\langle\frac{\partial V}{\partial x}\Big\rangle`)}</div>
      <p>평균은 뉴턴의 법칙을 따르며, 힘은 파속에 대해 평균한 값이다. 파속 전체에 걸쳐 힘이 거의 변하지 않는 경우, 곧 큰 물체에서는 중심이 고전 입자와 똑같이 움직인다. 조화 진동자에서는 힘이 <i>x</i>에 대해 선형이므로 크기에 관계없이 정확히 성립한다. 변위된 바닥 상태의 가우스 파속(<b>결맞음 상태</b>, 그림)은 ⟨<i>x</i>⟩ = <i>x</i><sub>0</sub> cos ω<i>t</i>로 앞뒤로 흔들리며 모양을 유지한다. 레이저 빛은 이런 결맞음 상태에 있다.</p>`,
    cam: { target: [ST.ehren, -0.6, 0], az: 0, el: 4, dist: 25 }, lit: 'cohere', look: {}, scene: 'ehren',
    fig: "파속이 공과 함께 흔들린다",
  },
];

export const PLATES = {
  basis: { text: "서로 직교하는 세 정규 기저 상태: 각각 길이가 1이고 서로에게 수직이다.", facts: () => [['⟨m|n⟩', 'δₘₙ']] },
  state: { text: "상태 |ψ⟩: 길이가 1인 벡터. 물리를 결정하는 것은 방향이고, 전체 위상은 아니다.", facts: s => [['|ψ⟩', `(${M.vecAt(s.c).map(c => c.toFixed(2)).join(', ')})`]] },
  comps: { text: "성분 cₙ = ⟨n|ψ⟩: |ψ⟩가 각 기저 상태 방향으로 얼마나 뻗어 있는가.", facts: s => M.vecAt(s.c).map((c, i) => [`c${'₁₂₃'[i]}`, c.toFixed(3)]) },
  probs: { text: "각 기저 상태를 발견할 확률 |cₙ|². |ψ⟩의 길이가 1이므로 합이 1이다.", facts: s => M.vecAt(s.c).map((c, i) => [`|c${'₁₂₃'[i]}|²`, (c * c).toFixed(3)]) },
  circle: { text: "평면 위의 모든 단위 벡터.", facts: () => [] },
  ellipse: { text: "연산자 A가 각각에 하는 일: 원이 타원이 되고, 타원의 축이 고유벡터이다.", facts: () => [['semi-axes', "3과 1"]] },
  eigen: { text: "서로 수직인 A의 고유벡터. 이 방향에서 A는 고윳값만큼 늘리기만 한다.", facts: () => M.EIG.map(e => [`eigenvalue ${e.val}`, `(${e.vec.map(x => x.toFixed(3)).join(', ')})`]) },
  test: { text: "검사 벡터 v(파랑)와 Av(빨강)가 함께 돈다. 고유벡터 위에서만 같은 방향을 가리킨다.", facts: s => { const th = M.hermTh(s.c), v = [Math.cos(th), Math.sin(th)], w = M.apply(M.A, v); return [['v', `(${v.map(x => x.toFixed(2)).join(', ')})`], ["Av", `(${w.map(x => x.toFixed(2)).join(', ')})`]]; } },
  axes: { text: "A의 고유벡터: A를 측정한 뒤 남을 수 있는 유일한 상태들.", facts: () => [['|a₁⟩', "값 3"], ['|a₂⟩', "값 1"]] },
  mstate: { text: "시행마다 |a₁⟩에서 30°인 상태를 새로 준비한 뒤 측정한다. 4번 중 3번꼴로 |a₁⟩에 붙는다.", facts: s => { const t = M.trialAt(s.c); return [['P(3)', M.P1.toFixed(2)], ['P(1)', M.P2.toFixed(2)], ["이번 시행", t.snap > 0.5 ? `${t.out ? 1 : 3}` : '—']]; } },
  counts: { text: "지금까지 각 결과의 비율과 예측값 3/4, 1/4(검은 선).", facts: s => { const t = M.trialAt(s.c); return [['trials', `${t.n}`], ["3이 나옴", `${t.n1}`]]; } },
  xthenz: { text: "x축으로 90°, 다음에 z축으로 90° 돌린 책.", facts: () => [['order', 'Rz·Rx']] },
  zthenx: { text: "같은 두 번의 회전을 반대 순서로: z축으로 90°, 다음에 x축으로 90°. 회전은 교환되지 않으므로 책은 다르게 끝난다.", facts: () => [['order', 'Rx·Rz'], ["[Lx, Ly]", 'iħLz']] },
  raxes: { text: "회전축: x는 오른쪽, z는 나를 향한다.", facts: () => [] },
  well5: { text: "조화 퍼텐셜, V = ½mω²x².", facts: () => [] },
  cohere: { text: "결맞음 상태: 바닥 상태의 가우스 파속이 변위되어, 퍼지지 않고 앞뒤로 흔들린다. 그 중심이 ⟨x⟩이다.", facts: s => [['⟨x⟩', M.ehX(s.c).toFixed(2)]] },
  classic: { text: "같은 곳에서 놓은 고전적인 공. 힘이 x에 대해 선형이므로 에렌페스트 정리에 따라 ⟨x⟩가 공과 정확히 같이 움직인다.", facts: s => [['x', M.ehX(s.c).toFixed(2)]] },
};
