// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const ORB_CAM = { target: [ST.orbitals - 0.4, -0.1, 0], az: 0, el: 8, dist: 42 };
const LEV_CAM = { target: [ST.levels - 0.5, 0.1, 0], az: 0, el: 4, dist: 31 };
const nm = x => (x < 1000 ? x.toFixed(1) : x.toFixed(0));

export const PAGES = [
  {
    kicker: "6단원", title: "수소 원자", sub: "양성자 하나, 전자 하나, 정확히 풀린다",
    body: `      <p class="lede">수소는 양자역학이 정확히 푸는 유일한 원자이다. 1926년 에르빈 슈뢰딩거는 양성자의 쿨롱 인력을 자신의 새 방정식에 넣었고, 보어의 임의적인 궤도 없이도 보어의 에너지 준위가 나왔으며, 상태의 모양인 <b>오비탈</b>도 함께 나왔다.</p>
      <p>그림은 그중 셋을 점의 구름으로 보여 준다. 각 점은 전자가 발견될 수 있는 위치이며, |ψ|<sup>2</sup>에 따라 무작위로 그렸다. 1s 바닥 상태는 공 모양이고, 2p는 두 개의 로브를 가지며, 3d<sub><i>z</i>²</sub>는 두 개의 로브와 고리 하나를 가진다. 각각 자신의 축을 중심으로 천천히 돌며, 이들이 3차원임을 일깨워 준다.</p>
      <p>각 상태는 세 정수로 정해진다. <i>n</i>(에너지와 크기), ℓ(각운동량과 모양), <i>m</i>(방향)이다. 이 장에서는 이들이 어디서 나오는지, 그리고 무엇을 설명하는지, 곧 수소의 스펙트럼과 주기율표의 구조를 알아본다.</p>`,
    cam: ORB_CAM, lit: 'p2', look: {}, scene: 'orbitals',
    fig: "한 전자의 세 상태",
  },
  {
    kicker: '6.1', title: "중심력 퍼텐셜", sub: "r과 각을 분리하기",
    body: `      <p class="lede">전자는 거리 <i>r</i>에만 의존하는 양성자의 쿨롱 인력을 받는다.</p>
      <div class="eq">${tex(String.raw`V(r) = -\frac{e^2}{4\pi\varepsilon_0\,r}`)}</div>
      <p><i>r</i>에만 의존하는 퍼텐셜이라면 구면 좌표에서 슈뢰딩거 방정식은 변수가 분리된다. 모든 정상 상태는 반지름 부분과 각 부분의 곱이다.</p>
      <div class="eq">${tex(String.raw`\psi_{n\ell m}(r, \theta, \phi) = R_{n\ell}(r)\,Y_\ell^m(\theta, \phi)`)}</div>
      <p>각 부분인 <b>구면 조화 함수</b> <i>Y</i><sub>ℓ</sub><sup><i>m</i></sup>은 모든 중심력 퍼텐셜에서 같다(6.2). <i>V</i>를 아는 것은 반지름 방정식뿐이다. <i>u</i> = <i>rR</i>로 놓으면 3장의 문제들처럼 <b>유효 퍼텐셜</b> 속의 1차원 문제가 된다.</p>
      <div class="eq">${tex(String.raw`-\frac{\hbar^2}{2m}\frac{d^2u}{dr^2} + \Big[V(r) + \frac{\hbar^2\,\ell(\ell+1)}{2mr^2}\Big]u = Eu`)}</div>
      <p>덧붙은 항은 <b>원심 장벽</b>이다. 각운동량이 클수록 전자를 핵에서 더 세게 밀어낸다. 이를 풀면 바닥 상태와 원자의 고유한 길이인 <b>보어 반지름</b>이 나온다.</p>
      <div class="eq">${tex(String.raw`\psi_{100} = \frac{e^{-r/a_0}}{\sqrt{\pi a_0^3}}, \qquad a_0 = \frac{4\pi\varepsilon_0\hbar^2}{m_e e^2} = ${M.A0.toFixed(4)}\ \text{nm}`)}</div>
      <p>엄밀히 말하면 양성자도 움직인다. <i>m</i><sub>e</sub> 대신 <b>환산 질량</b> μ = <i>m</i><sub>e</sub><i>m</i><sub>p</sub>/(<i>m</i><sub>e</sub> + <i>m</i><sub>p</sub>)을 쓰면 모든 에너지가 ${M.MU_RED.toFixed(5)}배로 낮아진다. 이 보정은 이 장의 모든 수치에 들어 있다.</p>`,
    cam: { target: [ST.orbitals - 5.6, -0.1, 0], az: 0, el: 8, dist: 15 }, lit: 's1', look: {}, scene: 'orbitals',
    fig: "바닥 상태, 1s",
  },
  {
    kicker: '6.2', title: "각운동량", sub: "L²과 한 성분, 세 성분 모두는 결코 아니다",
    body: `      <p class="lede">각운동량 <b>L</b> = <b>r</b> × <b>p</b>는 서로 교환되지 않는 세 연산자가 된다. [<i>L̂<sub>x</sub></i>, <i>L̂<sub>y</sub></i>] = <i>i</i>ħ<i>L̂<sub>z</sub></i>이고, 순환 순서로도 같다. 그래서 <b>L</b> 벡터가 확정된 상태는 없다. 함께 확정될 수 있는 것은 그 길이와 한 성분, 관례상 <i>L<sub>z</sub></i>이다.</p>
      <div class="eq">${tex(String.raw`\hat L^2\,Y_\ell^m = \ell(\ell+1)\hbar^2\,Y_\ell^m, \qquad \hat L_z\,Y_\ell^m = m\hbar\,Y_\ell^m`)}</div>
      <p>여기서 ℓ = 0, 1, 2, …이고 <i>m</i> = −ℓ, …, ℓ이다. 2ℓ + 1개의 값이다. 그림은 ℓ = 2를 보여 준다. 길이는 √(ℓ(ℓ + 1)) ħ = √6 ħ = ${M.L_MAG.toFixed(3)}ħ이지만 <i>L<sub>z</sub></i>는 2ħ, ħ, 0, −ħ, −2ħ만 가능하다. 그래서 <b>L</b>은 <i>z</i>축과 일정한 각을 이루는 다섯 원뿔 중 하나 위에 놓이고, <i>x</i>와 <i>y</i> 성분은 불확정으로 남는다(<b>L</b>이 원뿔을 따라 도는 것으로 그렸다).</p>
      <div class="eq">${tex(String.raw`\cos\theta = \frac{m}{\sqrt{\ell(\ell+1)}}: \quad \theta = ${M.CONES.map(c => c.deg.toFixed(1)).join(String.raw`^\circ,\ `)}^\circ`)}</div>
      <p><i>m</i> = ℓ이어도 <b>L</b>은 축에서 ${M.CONES[0].deg.toFixed(1)}° 벗어난다. 만약 <i>z</i> 방향이라면 <i>L<sub>x</sub></i>와 <i>L<sub>y</sub></i>가 모두 0으로 알려지는데, 교환자가 이를 금지한다. ℓ = 0, 1, 2, 3에 대한 문자 s, p, d, f는 19세기에 스펙트럼선을 묘사한 말, 곧 sharp, principal, diffuse, fundamental에서 왔다.</p>`,
    cam: { target: [ST.angmom + 0.5, -0.5, 0], az: 22, el: 14, dist: 28 }, lit: 'lvec', look: {}, scene: 'angmom',
    fig: "ℓ = 2일 때의 다섯 원뿔",
  },
  {
    kicker: '6.3', title: "에너지 준위와 스펙트럼", sub: "Eₙ = −13.6 eV/n²",
    body: `      <p class="lede">반지름 방정식은 다음 값에서만 규격화 가능한 해를 가진다.</p>
      <div class="eq">${tex(String.raw`E_n = -\frac{m_e e^4}{2(4\pi\varepsilon_0)^2\hbar^2}\,\frac{1}{n^2} = -\frac{13.6\ \text{eV}}{n^2}, \qquad n = 1, 2, 3, \ldots`)}</div>
      <p>여기서 ℓ = 0부터 <i>n</i> − 1까지이다. 에너지는 <i>n</i>에만 의존하므로 준위 <i>n</i>에는 <i>n</i><sup>2</sup>개의 상태가 있다(스핀까지 세면 2<i>n</i><sup>2</sup>). 환산 질량을 쓰면 <i>E</i><sub>1</sub> = −${M.ION.toFixed(3)} eV이고, 이것이 수소에서 측정된 이온화 에너지이다. 그림에서 준위는 ℓ에 따라 열로 서 있다.</p>
      <p>준위 사이의 도약은 그 차이만큼의 에너지를 가진 광자 하나를 방출하거나 흡수하며, 이로부터 (1888년에 스펙트럼선에서 발견된) <b>뤼드베리 공식</b>이 나온다.</p>
      <div class="eq">${tex(String.raw`\frac{1}{\lambda} = R_{\text{H}}\Big(\frac{1}{n_f^2} - \frac{1}{n_i^2}\Big), \qquad R_{\text{H}} = 1.0968\times10^{7}\ \text{m}^{-1}`)}</div>
      <p><i>n</i> = 1로의 도약은 자외선인 <b>라이먼</b> 계열, <i>n</i> = 2로의 도약은 가시광선인 <b>발머</b> 계열(Hα ${nm(M.H_A)} nm, 빨강; Hβ ${nm(M.H_B)} nm), <i>n</i> = 3으로의 도약은 적외선인 <b>파셴</b> 계열이다. (여기서 파장은 진공에서의 값이고, 공기 중에서 Hα는 656.3 nm이다.)</p>
      <p>모든 도약이 일어나는 것은 아니다. 광자는 각운동량 한 단위를 가지므로, 보통의 (전기 쌍극자) 전이에서 ℓ은 정확히 하나만 변한다. <b>Δℓ = ±1</b>이다. 그림은 전자 하나를 따라간다. ${nm(M.ABS_41)} nm 자외선 광자가 전자를 1s에서 4p로 올리고, 전자는 3d(${nm(M.PA_A)} nm, 파셴 α), 2p(${nm(M.H_A)} nm, Hα), 1s(${nm(M.LY_A)} nm, 라이먼 α)로 떨어진다. 2s 상태는 ℓ이 하나 다른 낮은 상태가 없으므로 수명이 약 0.12 s로, 2p(1.6 ns)보다 약 80 × 10⁶배 길다.</p>
      <p>더 미세한 효과가 이 준위들을 조금 갈라놓는다. 상대론과 스핀–궤도 결합(<b>미세 구조</b>, 에너지의 α<sup>2</sup> ≈ 5 × 10<sup>−5</sup> 정도이고 α ≈ 1/${(1 / M.ALPHA_FS).toFixed(0)})과, 양성자의 자성(1s를 5.9 × 10<sup>−6</sup> eV만큼 가르며, 은하 전체의 수소를 지도로 그리는 21 cm 전파선을 낳는다)이다.</p>`,
    cam: LEV_CAM, lit: 'photons6', look: {}, scene: 'levels',
    fig: "광자 하나로 올라가고, 셋으로 내려온다",
  },
  {
    kicker: '6.4', title: "반지름 파동함수", sub: "전자가 얼마나 멀리 있는가",
    body: `      <p class="lede">전자를 어느 방향이든 <i>r</i>과 <i>r</i> + <i>dr</i> 사이에서 발견할 확률은 반지름 방향 확률밀도이며, 각 껍질의 넓이를 헤아린다.</p>
      <div class="eq">${tex(String.raw`P(r)\,dr = r^2\,|R_{n\ell}(r)|^2\,dr, \qquad R_{10} = \frac{2}{a_0^{3/2}}\,e^{-r/a_0}`)}</div>
      <p>1s에서는 <i>r</i> = <i>a</i><sub>0</sub>, 곧 보어 반지름에서 최대이지만, 긴 꼬리 때문에 평균은 더 바깥에 있다.</p>
      <div class="eq">${tex(String.raw`\langle r\rangle = \frac{a_0}{2}\big[3n^2 - \ell(\ell+1)\big] = 1.5\,a_0 \ \text{for 1s}`)}</div>
      <p>색칠한 넓이는 전자를 <i>r</i> 안에서 발견할 확률이다. 보어 반지름 안에서는 1 − 5<i>e</i><sup>−2</sup> = ${M.IN_A0.toFixed(3)}이다. 전자는 안보다 바깥에서 더 자주 발견된다.</p>
      <p>각 <i>R</i><sub><i>n</i>ℓ</sub>은 <i>n</i> − ℓ − 1개의 <b>반지름 마디</b>, 곧 전자가 결코 발견되지 않는 구면을 가진다. 2s에는 <i>r</i> = ${M.NODE_2S}<i>a</i><sub>0</sub>에 하나가 있다. ℓ = <i>n</i> − 1인 상태에는 없고, <i>n</i><sup>2</sup><i>a</i><sub>0</sub>에서 최대가 된다(2p는 4<i>a</i><sub>0</sub>, 3d는 9<i>a</i><sub>0</sub>). 보어의 궤도 반지름이 가장 그럴듯한 거리로 나타난다. 원자는 <i>n</i><sup>2</sup>에 비례해 커진다. <i>n</i> = 100인 상태에서 수소는 지름이 약 1 마이크로미터이다.</p>`,
    cam: { target: [ST.radial - 0.6, -0.4, 0], az: 0, el: 4, dist: 27 }, lit: 'inside', look: {}, scene: 'radial',
    fig: "가장 가능성이 큰 곳은 a₀, 평균은 1.5 a₀",
  },
  {
    kicker: '6.5', title: "오비탈과 양자수", sub: "n, ℓ, m: 화학의 모양들",
    body: `      <p class="lede">오비탈은 공간에 그린 |ψ<sub><i>n</i>ℓ<i>m</i></sub>|<sup>2</sup>이다. 모양은 <i>Y</i><sub>ℓ</sub><sup><i>m</i></sup>에서, 크기는 <i>R</i><sub><i>n</i>ℓ</sub>에서 나온다.</p>
      <div class="eq">${tex(String.raw`|\psi_{100}|^2 \propto e^{-2r/a_0}, \quad |\psi_{210}|^2 \propto r^2e^{-r/a_0}\cos^2\theta, \quad |\psi_{320}|^2 \propto r^4e^{-2r/3a_0}(3\cos^2\theta - 1)^2`)}</div>
      <p>s 상태는 구 대칭이다. 2p<sub><i>z</i></sub>는 θ = 90° 평면에서 0이 되어, <i>z</i> 방향으로 두 로브를 가진다. 3d<sub><i>z</i>²</sub>는 3 cos<sup>2</sup>θ = 1인 θ = 54.7°와 125.3°의 두 원뿔에서 0이 되어, 두 로브와 고리 하나를 가진다. 각 오비탈은 ℓ개의 각 마디(평면 또는 원뿔)와 <i>n</i> − ℓ − 1개의 반지름 마디, 합쳐서 <i>n</i> − 1개의 마디를 가진다.</p>
      <p>그림의 구름은 각각 ${M.CLOUD_N}개의 점이며, 이 밀도에서 무작위로 뽑았고 축척이 서로 다르다(막대를 보라). <i>m</i> = ±1 상태는 <i>z</i>를 둘러싼 고리이다. 화학자들은 이를 쌍으로 더해 실수 p<sub><i>x</i></sub>와 p<sub><i>y</i></sub> 오비탈, 곧 p<sub><i>z</i></sub>를 다른 축으로 옮긴 복사본을 얻는다.</p>
      <p>전자가 더 많은 원자에서도 같은 이름이 유지되지만, 에너지는 이제 ℓ에도 의존한다. 전자의 스핀(<i>m<sub>s</sub></i> = ±½, 7장)과, 두 전자가 네 수를 모두 공유할 수 없다는 규칙을 더하면, 껍질은 2, 8, 18, 32개를 담는다. 주기율표의 주기이다.</p>`,
    cam: { target: [ST.orbitals + 4.6, -0.1, 0], az: 0, el: 8, dist: 18 }, lit: 'd3', look: {}, scene: 'orbitals',
    fig: "로브 둘과 고리 하나: 3d",
  },
];

export const PLATES = {
  nuclei: { text: "양성자, z축, 그리고 각 구름의 축척 막대. 이 축척에서 양성자는 너무 작아서 보이지 않는다.", facts: () => [["양성자 반지름", "0.84 fm"], ['a₀', `${M.A0.toFixed(4)} nm`]] },
  s1: { text: "1s 바닥 상태: 구형의 구름으로, 양성자에서 가장 짙다.", facts: () => [["n, ℓ, m", '1, 0, 0'], ['E', `${M.LEV[0].toFixed(2)} eV`], ['⟨r⟩', "1.5 a₀"]] },
  p2: { text: "m = 0인 2p 상태(2p_z): z 방향으로 로브 둘이고, 그 사이 평면에는 아무것도 없다.", facts: () => [["n, ℓ, m", '2, 1, 0'], ['E', `${M.LEV[1].toFixed(2)} eV`], ['⟨r⟩', "5 a₀"]] },
  d3: { text: "m = 0인 3d 상태(3d_z²): z 방향으로 로브 둘과 가운데를 두른 고리 하나, 0인 두 원뿔로 나뉜다.", facts: () => [["n, ℓ, m", '3, 2, 0'], ['E', `${M.LEV[2].toFixed(2)} eV`], ['⟨r⟩', "10.5 a₀"]] },
  zaxis: { text: "z축: L의 성분이 확정되는 방향.", facts: () => [] },
  cones: { text: "ℓ = 2일 때 L은 m마다 하나씩, 다섯 원뿔 중 하나 위에만 놓일 수 있다. 모든 원뿔의 모선 길이는 √6 ħ로 같다.", facts: () => M.CONES.map(c => [`m = ${c.m}`, `${c.deg.toFixed(1)}°`]) },
  lvec: { text: "각운동량 벡터: 길이와 z 성분은 확정되고 x, y 성분은 그렇지 않아서, 원뿔을 따라 도는 것으로 그렸다.", facts: s => { const m = M.angM(s.c); return [['|L|', `${M.L_MAG.toFixed(3)} ħ`], ['m', `${m}`], ["z와 이루는 각", `${M.coneAngle(2, m).toFixed(1)}°`]]; } },
  lz: { text: "z 성분 Lz = mħ, ħ의 정수배.", facts: s => [["Lz", `${M.angM(s.c)} ħ`]] },
  levels6: { text: "ℓ(s, p, d, f)별 열로 나타낸 에너지 준위. 수소에서 에너지는 n에만 의존한다.", facts: () => M.LEV.slice(0, 4).map((e, i) => [`n = ${i + 1}`, `${e.toFixed(3)} eV`]) },
  ionize: { text: "E = 0: 이보다 위에서는 전자가 더 이상 속박되어 있지 않다.", facts: () => [["이온화 에너지", `${M.ION.toFixed(3)} eV`]] },
  electron6: { text: "1s → 4p → 3d → 2p → 1s로 도약하는 전자: 단계마다 ℓ이 하나씩 바뀐다.", facts: s => { const t = M.specAt(s.c); return [['now', `${t.from[0]}${'spdf'[t.from[1]]} → ${t.to[0]}${'spdf'[t.to[1]]}`]]; } },
  photons6: { text: "광자: 파랑은 흡수, 빨강은 방출. 각각 두 준위 사이의 에너지를 정확히 가지므로 파장은 λ = hc/ΔE이다.", facts: s => { const t = M.specAt(s.c), dE = Math.abs(M.hEr(t.from[0]) - M.hEr(t.to[0])); return [['ΔE', `${dE.toFixed(3)} eV`], ['λ', `${nm(M.HC / dE)} nm`]]; } },
  r1s: { text: "1s의 P(r): a₀에서 하나의 봉우리.", facts: () => [['peak', "1 a₀"], ['⟨r⟩', "1.5 a₀"]] },
  r2s: { text: "2s의 P(r): 작은 안쪽 혹, 2a₀의 마디, 그다음 주 봉우리.", facts: () => [['node', "2 a₀"], ['⟨r⟩', "6 a₀"]] },
  r2p: { text: "2p의 P(r): 4a₀에서 봉우리 하나, 마디 없음.", facts: () => [['peak', "4 a₀"], ['⟨r⟩', "5 a₀"]] },
  r3d: { text: "3d의 P(r): 9a₀에서 봉우리 하나, 마디 없음.", facts: () => [['peak', "9 a₀"], ['⟨r⟩', "10.5 a₀"]] },
  inside: { text: "색칠한 넓이: 1s 전자를 r보다 가까이에서 발견할 확률.", facts: s => { const r = M.radR(s.c); return [['r', `${r.toFixed(2)} a₀`], ['P(closer)', M.cumP(1, 0, r).toFixed(3)]]; } },
  mean1s: { text: "1s에서 가장 가능성이 큰 거리(점선, a₀)와 평균(실선, 1.5a₀).", facts: () => [["가장 가능성이 큼", "1 a₀"], ['average', "1.5 a₀"]] },
};
