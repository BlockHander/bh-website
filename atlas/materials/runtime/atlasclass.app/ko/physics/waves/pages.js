// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
// a × 10ⁿ, in HTML and in tex
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
const nm = x => (x * 1e9).toFixed(0), mm = (x, n = 2) => (x * 1e3).toFixed(n);
const S = M.STRING;

export const PAGES = [
  {
    kicker: "18장", title: "파동, 소리, 물리 광학", sub: "파동, 간섭, 빛",
    body: `
      <p class="lede">파동은 에너지를 이곳에서 저곳으로 나르면서도, 파동이 지나가는 물질은 제자리에 있다. 튕긴 줄, 관 속의 공기, 그리고 빛 자체가 모두 그렇게 한다.</p>
      <p>그림에서는 양 끝이 고정된 줄이 세 개의 고리로 흔들린다. 두 파동이 서로 반대 방향으로 줄을 따라 달리며 더해져서, 어떤 점들은 전혀 움직이지 않는다. 그 아래에서는 열린 관과 닫힌 관 속의 공기가 관을 따라 같은 일을 한다.</p>
      <p>이 단원은 파동이 무엇이고 얼마나 빠른지에서 시작하여, 파동이 경계에 이르는 것, 편광판을 지나는 것, 움직이는 음원을 지나는 것을 따라간다. 그다음에는 파동을 더한다. 맥놀이, 정상파, 그리고 빛이 슬릿과 박막에서 만드는 밝고 어두운 무늬를 다루며, 이 무늬는 빛이 파동이라는 증거이다.</p>`,
    cam: { target: [ST.stand, -0.3, 0], az: 0, el: 6, dist: 34 }, lit: 'standing', look: {}, scene: 'stand',
    fig: "정상파를 이룬 줄 하나와 관 두 개",
  },
  {
    kicker: '18.1', title: "파동 펄스와 파동의 성질", sub: "에너지는 이동하고, 매질은 제자리에 있다",
    body: `
      <p class="lede"><b>파동</b>은 물질을 함께 나르지 않고 에너지와 운동량을 한 곳에서 다른 곳으로 나른다. 매질의 각 부분은 조금 움직였다가 돌아오며, 이동하는 것은 교란이다.</p>
      <p>줄을 따라가는 파동이나 소리 같은 <b>역학적 파동</b>은 지나갈 매질이 필요하다. <b>전자기파</b>는 매질이 필요 없다. 빛은 <i>c</i> = ${sci(M.C_LIGHT)} m/s로 빈 공간을 건넌다.</p>
      <p><b>횡파</b>에서는 그림의 줄처럼 매질이 파동의 진행 방향에 수직으로 움직인다. <b>종파</b>에서는 그 방향을 따라 앞뒤로 움직여서, 매질이 모여 있는 <b>밀한 곳</b>과 퍼져 있는 <b>소한 곳</b>이 생긴다. 공기 속의 소리는 종파이다.</p>
      <p>파동의 속력은 얼마나 세게, 얼마나 자주 흔드는지가 아니라 매질이 정한다. 장력 <i>F</i><sub>T</sub>를 받고 단위 길이당 질량이 <i>m</i>/ℓ인 줄에서는:</p>
      <div class="eq">${tex(String.raw`v = \sqrt{\frac{F_T}{m/\ell}}`)}</div>
      <p><b>예제.</b> <i>m</i>/ℓ = ${S.mu.toFixed(4)} kg/m인 줄을 ${f(S.FT)} N으로 잡고 있다:</p>
      <div class="eq">${tex(String.raw`v = \sqrt{\frac{${f(S.FT)}\ \text{N}}{${S.mu.toFixed(4)}\ \text{kg/m}}} = ${f(M.V_STRING)}\ \text{m/s}`)}</div>
      <p>장력을 네 배로 하면 속력은 두 배가 되어 ${f(M.V_STRING4, 0)} m/s이다. 소리는 20 °C의 공기에서 약 ${M.V_SOUND} m/s로 나아가며, 더 따뜻한 공기에서는 더 빠르다.</p>
      <p><b>진폭</b>은 정지 상태에서 가장 크게 벗어난 변위이다. 진폭이 클수록 더 많은 에너지를 나른다. 소리에서는 진폭이 압력이 정상 값 위아래로 오르내리는 폭이며, 소리의 크기를 정한다.</p>`,
    cam: { target: [ST.pulse, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'bit', look: {}, scene: 'pulse',
    fig: "횡파 펄스와 종파",
  },
  {
    kicker: '18.2', title: "주기파", sub: "λ = v/f",
    body: `
      <p class="lede">운동을 되풀이하는 파원은 <b>주기파</b>를 보낸다. 매질의 각 점은 같은 주기 운동을 되풀이한다.</p>
      <p><b>주기</b> <i>T</i>는 한 번의 진동에 걸리는 시간이고, <b>진동수</b> <i>f</i>는 초당 진동 횟수이다:</p>
      <div class="eq">${tex(String.raw`T = \frac{1}{f}`)}</div>
      <p><b>파장</b> λ는 파동을 따라 한 주기가 차지하는 길이로, 마루에서 마루까지이다. 한 주기 동안 파동은 한 파장만큼 나아가므로,</p>
      <div class="eq">${tex(String.raw`v = \frac{\lambda}{T} = \lambda f \qquad \lambda = \frac{v}{f}`)}</div>
      <p><b>예제.</b> 14.1의 줄(<i>v</i> = ${f(M.V_STRING)} m/s)을 ${f(M.PER.f)} Hz로 흔든다:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{${f(M.V_STRING)}}{${f(M.PER.f)}} = ${M.PER_LAM.toFixed(2)}\ \text{m} \\ T &= \frac{1}{${f(M.PER.f)}} = ${M.PER_T.toFixed(4)}\ \text{s}\end{aligned}`)}</div>
      <p>두 그래프는 비슷해 보이지만 말하는 내용이 다르다. 위치에 대한 변위는 줄 전체의 한순간 모습으로 λ를 보여 준다: ${tex.inline(String.raw`y(x) = A\cos(2\pi x/\lambda)`)}. 시간에 대한 변위는 한 점의 기록으로 <i>T</i>를 보여 준다: ${tex.inline(String.raw`y(t) = A\cos(2\pi f t)`)}.</p>
      <p>진동수는 파원이 정하고, 속력은 매질이 정한다. 그래서 소리에서는 <b>음의 높이</b>가 높을수록 진동수가 높고 파장이 짧다. ${M.SOUND.f} Hz의 소리굽쇠는 공기 중에서 길이 ${M.SOUND_LAM.toFixed(3)} m의 파동을 만든다. 진폭은 진동수와 무관하지만, 진폭이 같을 때는 진동수가 높은 파동이 더 많은 에너지를 나른다.</p>`,
    cam: { target: [ST.per, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'point', look: {}, scene: 'per',
    fig: "40.0 Hz 파동의 한순간 모습과 시간 기록",
  },
  {
    kicker: '18.3', title: "파동의 경계 거동", sub: "반사하고, 투과하고, 때로는 뒤집힌다",
    body: `
      <p class="lede">파동이 두 매질의 경계에 이르면 일부는 <b>반사</b>되어 돌아가고 일부는 새로운 매질로 <b>투과</b>된다.</p>
      <p>파동이 <b>더 느리게</b> 나아가는 매질(예를 들어 더 무거운 줄)로 들어갈 때는 반사 펄스가 <b>뒤집혀서</b> 돌아온다. <b>더 빠르게</b> 나아가는 매질로 들어갈 때는 바로 선 채 돌아온다. 투과 펄스는 항상 바로 선다.</p>
      <p>벽에 묶인 줄은 느린 매질의 극단적인 경우이다. 끝이 움직일 수 없으므로 펄스 전체가 뒤집혀 반사한다. 끝이 자유롭게 미끄러지는 줄은 펄스를 바로 선 채 반사한다.</p>
      <p><b>진동수</b>는 경계에서 변하지 않는다. 새로운 매질은 원래의 매질이 한 주기씩 흔들기 때문이다. 속력은 변하고, 그에 따라 파장도 변한다.</p>
      <p><b>예제.</b> 14.2의 ${f(M.PER.f)} Hz 파동이 같은 장력에서 미터당 ${M.BND_MU}배 무거운 줄로 넘어간다:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v_2 &= \sqrt{\frac{${f(S.FT)}}{${M.BND_MU}(${S.mu.toFixed(4)})}} = ${f(M.V_HEAVY)}\ \text{m/s} \\ \lambda_2 &= \frac{${f(M.V_HEAVY)}}{${f(M.PER.f)}} = ${(M.V_HEAVY / M.PER.f).toFixed(2)}\ \text{m}\end{aligned}`)}</div>
      <p>속력은 절반, 파장도 절반이고, 진동수는 ${f(M.PER.f)} Hz로 같다. 그림에서 투과 펄스는 같은 이유로 느린 줄에서는 더 좁고 빠른 줄에서는 더 넓다.</p>`,
    cam: { target: [ST.bnd, 0, 0], az: 0, el: 5, dist: 28 }, lit: 'lightHeavy', look: {}, scene: 'bnd',
    fig: "펄스가 더 무거운 줄과 더 가벼운 줄을 만난다",
  },
  {
    kicker: '18.4', title: "편광", sub: "횡파만 편광될 수 있다",
    body: `
      <p class="lede">횡파에서는 매질이나 장이 진행 방향에 가로질러 움직이며, 가로지른다는 것은 위아래, 좌우, 또는 그 사이 어느 방향이든 될 수 있다. 한 방향으로만 진동하는 파동은 <b>편광</b>되었다고 한다.</p>
      <p>태양이나 전구에서 나오는 빛은 <b>편광되지 않았다</b>. 전기장이 빛줄기를 가로지르는 모든 방향을 가리키며 끊임없이 바뀐다. <b>편광판</b>은 자기 축을 따르는 전기장 성분만 통과시키므로, 나오는 빛은 그 축 방향으로 편광되어 있고 세기(단위 넓이당 일률)가 더 낮다.</p>
      <p>두 번째 편광판인 <b>검광판</b>을 같은 축으로 맞추면 그 빛을 그대로 통과시킨다. 축을 돌리면 덜 통과시키고, 90°로 엇갈리면 전혀 통과시키지 않는다.</p>
      <p>횡파만 편광될 수 있다. 빛은 편광될 수 있고, 이것은 빛이 횡파라는 증거이다. 소리는 편광될 수 없다. 소리에서 공기는 진행 방향으로만 움직이므로, 고를 가로 방향이 없다.</p>
      <p>물이나 도로에서 반사된 빛은 부분적으로 편광되어 있으며, 대부분 좌우 방향이다. 편광 선글라스는 축이 수직이어서 그런 눈부심의 상당 부분을 막고 나머지 풍경은 통과시킨다.</p>`,
    cam: { target: [ST.pol + 0.4, 0, 0], az: 30, el: 18, dist: 30 }, lit: 'analyzer', look: {}, scene: 'pol',
    fig: "편광판과 돌아가는 검광판",
  },
  {
    kicker: '18.5', title: "전자기파", sub: "스스로 나아가는 장",
    body: `
      <p class="lede"><b>전자기파</b>는 전기장과 자기장이 함께 진동하는 것이다. 변하는 장이 각각 상대를 만들어 내므로, 파동에는 매질이 필요 없다.</p>
      <p>두 장은 서로, 그리고 진행 방향에 수직이다. 전자기파는 횡파이다. 두 장은 보조를 맞추어 커졌다 작아진다. 진공에서 모든 전자기파는 <i>c</i> = ${sci(M.C_LIGHT)} m/s로 나아가므로 λ = <i>c</i>/<i>f</i>이다.</p>
      <p><b>예.</b> ${f(M.FM.f / 1e6, 0)} MHz로 방송하는 FM 라디오 방송국과 파장이 ${nm(M.GREEN.lam)} nm인 초록빛:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{${sciT(M.C_LIGHT)}}{${sciT(M.FM.f)}} = ${M.FM_LAM.toFixed(2)}\ \text{m} \\ f &= \frac{${sciT(M.C_LIGHT)}}{${sciT(M.GREEN.lam)}} = ${sciT(M.GREEN_F)}\ \text{Hz}\end{aligned}`)}</div>
      <p><b>전자기 스펙트럼</b>은 파장이 긴 쪽에서 짧은 쪽으로(진동수가 낮은 쪽에서 높은 쪽으로) 순서대로 늘어놓은 전체 범위이다:</p>
      <p class="eq">${M.SPECTRUM.join(' → ')}</p>
      <p>가시광선은 중간에 있는 좁은 띠로, 파장이 가장 긴 빨간색에서 주황, 노랑, 초록, 파랑을 거쳐 가장 짧은 보라색까지이다. 중요한 것은 순서이며, 각 띠의 정확한 경계가 아니다.</p>`,
    cam: { target: [ST.em, -0.5, 0], az: 16, el: 12, dist: 30 }, lit: 'efield', look: {}, scene: 'em',
    fig: "전자기파와 스펙트럼",
  },
  {
    kicker: '18.6', title: "도플러 효과", sub: "앞에서는 더 높고, 뒤에서는 더 낮다",
    body: `
      <p class="lede">구급차의 사이렌은 다가올 때는 더 높게 들리다가, 지나쳐 멀어지면서 음이 낮아진다. 이 변화가 <b>도플러 효과</b>이다.</p>
      <p>음원은 한 주기에 마루 하나씩을 보내고, 각 마루는 음원이 그것을 내보낸 곳에서부터 파동의 속력으로 퍼진다. 듣는 사람에게 다가가는 음원은 새 마루를 이전 마루 바로 뒤에 더 가깝게 놓으므로, 마루들이 몰려서 도착한다. 파장은 짧아지고 관측되는 진동수는 <b>더 높아진다</b>. 음원 뒤쪽에서는 마루들이 퍼져 있다. 파장은 길어지고 진동수는 <b>더 낮아진다</b>.</p>
      <p>듣는 사람이 대신 움직여도 마찬가지이다. 음원을 향해 움직이면 매초 더 많은 마루가 듣는 사람에게 닿는다. 중요한 것은 상대 운동이다. 다가가면 더 높고, 멀어지면 더 낮다. 상대 속력이 클수록 변화도 크다.</p>
      <p>음원 자체의 진동수는 변하지 않는다. 음원과 함께 움직이는 사람은 원래의 음높이를 듣는다.</p>
      <p>빛에서도 이 효과가 나타난다. 우리에게서 멀어지는 별이나 은하의 빛은 더 긴 파장 쪽으로 이동하고(적색 편이), 다가오는 것은 더 짧은 파장 쪽으로 이동한다.</p>
      <p>그림에서 음원은 파동 속력의 최대 ${f(M.DOP_RATIO, 2)}배까지 속력으로 앞뒤로 흔들린다.</p>`,
    cam: { target: [ST.dop, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'crests', look: {}, scene: 'dop',
    fig: "움직이는 음원에서 나온 마루",
  },
  {
    kicker: '18.7', title: "파동의 간섭과 맥놀이", sub: "파동은 만나는 곳에서 더해진다",
    body: `
      <p class="lede">두 파동이 같은 매질에서 만나면, 각 점의 변위는 각 파동이 혼자서 만들 변위의 합이다. 이것이 <b>중첩의 원리</b>이다.</p>
      <p>두 펄스는 서로 부딪혀 겹치는 동안 더해지고, 마치 서로 없었던 것처럼 변하지 않은 채 지나간다. 마루와 마루, 또는 골과 골이 만나는 곳에서는 변위가 더해진다. <b>보강 간섭</b>이다. 마루와 골이 만나면 상쇄된다. <b>상쇄 간섭</b>이다.</p>
      <p>진동수가 조금 다른 두 소리는 서로 맞았다 어긋났다 한다. 맞으면 더해져서 소리가 크고, 어긋나면 상쇄되어 작다. 소리의 크기는 <b>맥놀이 진동수</b>로 커졌다 작아진다:</p>
      <div class="eq">${tex(String.raw`|f_\text{beat}| = |f_1 - f_2|`)}</div>
      <p><b>예제.</b> ${M.FORKS.f1} Hz와 ${M.FORKS.f2} Hz의 소리굽쇠를 함께 울리면 초당 ${M.FORKS_BEAT}번 맥놀이가 생긴다. 그림에서는 ${M.BEAT.f1} Hz와 ${M.BEAT.f2} Hz가 보여 주는 1초 동안 ${M.BEAT_F}번 맥놀이한다.</p>
      <p>음악가는 이렇게 조율한다. 기준음과 함께 음을 울리고, 맥놀이가 느려져 멈출 때까지 조절한다. 맥놀이는 두 진동수의 차를 알려 줄 뿐 어느 쪽이 더 높은지는 알려 주지 않는다. 알아내려면 한쪽을 조금 바꾸어 맥놀이가 빨라지는지 느려지는지 보면 된다.</p>`,
    cam: { target: [ST.sup, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'beats', look: {}, scene: 'sup',
    fig: "서로 지나가는 펄스와 맥놀이",
  },
  {
    kicker: '18.8', title: "정상파", sub: "마디, 배, 배음",
    body: `
      <p class="lede">줄 위의 파동과 끝에서 반사된 파동처럼, 서로 반대 방향으로 나아가는 똑같은 두 파동은 더해져서 <b>정상파</b>가 된다. 나아가지 않고 제자리에서 진동하는 무늬이다.</p>
      <p><b>마디</b>에서는 두 파동이 항상 상쇄되어 매질이 전혀 움직이지 않는다. 그 가운데인 <b>배</b>에서는 가장 크게 움직인다. 이웃한 마디는 반 파장 떨어져 있다.</p>
      <p>특정한 파장만 들어맞는다. 양 끝이 고정된 줄은 양 끝이 마디이므로 반 파장의 정수배가 들어가며, 그 <b>배음</b>은</p>
      <div class="eq">${tex(String.raw`\begin{gathered}\lambda_n = \frac{2L}{n} \qquad f_n = \frac{nv}{2L} \\ n = 1, 2, 3, \dots\end{gathered}`)}</div>
      <p><b>예제.</b> ${f(M.V_STRING)} m/s인 줄의 길이가 ${M.STAND.L.toFixed(2)} m이다. 기본 진동수는 ${f(M.STAND_F1)} Hz이고, 그림의 세 번째 배음은 ${f(M.standF(3), 0)} Hz이며 λ = ${M.STAND_LAM.toFixed(3)} m이다.</p>
      <p>관 속에서는 공기가 관을 따라 앞뒤로 움직인다. <b>열린</b> 끝은 변위의 배이고, <b>닫힌</b> 끝은 마디이다. 양 끝이 열린 관은 줄(그리고 양 끝이 자유로운 줄)처럼 행동한다. 모든 배음이 나온다: ${tex.inline(String.raw`f_n = nv/2L`)}. 한쪽 끝이 닫힌 관은 한쪽 끝은 마디이고 다른 쪽 끝은 배이므로, 4분의 1 파장의 홀수 배가 들어간다: ${tex.inline(String.raw`f_n = nv/4L`)}, <i>n</i>은 홀수만 가능하다. 한쪽 끝이 고정되고 다른 쪽 끝이 자유로운 줄도 마찬가지이다.</p>
      <table class="data">
        <tr><th>관 ${M.PIPE.L.toFixed(3)} m, <i>v</i> = ${M.V_SOUND} m/s</th><td><i>n</i> = 1</td><td>2</td><td>3</td></tr>
        <tr><th>양 끝이 열림 (Hz)</th><td>${f(M.OPEN_F(1), 0)}</td><td>${f(M.OPEN_F(2), 0)}</td><td>${f(M.OPEN_F(3), 0)}</td></tr>
        <tr><th>한쪽 끝이 닫힘 (Hz)</th><td>${f(M.CLOSED_F(1))}</td><td>없음</td><td>${f(M.CLOSED_F(3))}</td></tr>
      </table>`,
    cam: { target: [ST.stand, -0.3, 0], az: 0, el: 6, dist: 32 }, lit: 'nodes', look: {}, scene: 'stand',
    fig: "줄과 관 속의 정상파",
  },
  {
    kicker: '18.9', title: "회절", sub: "파동은 틈을 지나며, 모서리를 돌아 퍼진다",
    body: `
      <p class="lede">파동이 틈을 지나거나 모서리를 스쳐 지나면 그 뒤쪽 영역으로 퍼져 나간다. 이것이 <b>회절</b>이다. 틈의 크기가 파장과 비슷할 때 가장 강하게 나타난다.</p>
      <p>파장이 1 m 정도인 소리는 출입구를 돌아 휘어서 모퉁이 너머에서도 들린다. 파장이 ${nm(M.SS.lam)} nm 부근인 빛은 퍼짐이 쉽게 보이려면 훨씬 더 좁은 슬릿이 필요하다.</p>
      <p>너비 <i>a</i>인 단일 슬릿을 지난 빛은 폭넓은 밝은 중심과 그 옆의 더 어두운 띠를 만든다. 슬릿 양쪽 절반에서 온 빛은 슬릿 전체에 걸친 경로차 ${tex.inline(String.raw`\Delta D = a\sin\theta`)}가 파장의 정수배가 되는 각에서 상쇄된다:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}a\sin\theta = m\lambda \qquad a\frac{y_\text{min}}{L} \approx m\lambda \\ m = 1, 2, 3, \dots\end{gathered}`)}</div>
      <p>두 번째 식은 거리 <i>L</i>만큼 떨어진 스크린에 대한 작은 각 근사를 쓴 것이다.</p>
      <p><b>예제.</b> 파장 ${nm(M.SS.lam)} nm의 빛이 너비 ${mm(M.SS.a, 4)} mm의 슬릿을 지나 ${f(M.SS.L, 2)} m 떨어진 스크린에 닿는다. 첫 번째 어두운 무늬는</p>
      <div class="eq">${tex(String.raw`\begin{aligned}y_1 &= \frac{\lambda L}{a} = \frac{(${sciT(M.SS.lam)})(${f(M.SS.L, 2)})}{${sciT(M.SS.a)}} \\ &= ${(M.SS_Y1 * 100).toFixed(2)}\ \text{cm}\end{aligned}`)}</div>
      <p>중앙의 밝은 띠는 한쪽 첫 번째 극소에서 다른 쪽 첫 번째 극소까지이며 ${(2 * M.SS_Y1 * 100).toFixed(2)} cm로, 다른 띠들의 두 배 너비이다. 슬릿이 좁을수록 무늬는 더 넓게 퍼진다. 무늬는 틈의 모양에도 달려 있다. 둥근 구멍은 주위에 고리가 있는 밝은 원판을 만든다.</p>`,
    cam: { target: [ST.slit + 2.2, 0, 0], az: 0, el: 6, dist: 31 }, lit: 'slitScreen', look: {}, scene: 'slit',
    fig: "단일 슬릿과 그 무늬",
  },
  {
    kicker: '18.10', title: "이중 슬릿 간섭과 회절 격자", sub: "d sin θ = mλ",
    body: `
      <p class="lede">거리 <i>d</i>만큼 떨어진 좁은 슬릿 두 개를 지난 빛은 각각에서 퍼져 나와 겹친다. 두 슬릿은 같은 파동으로 비추어지므로 위상이 같은 두 파원처럼 작용하고, 스크린에는 간격이 고른 밝고 어두운 <b>무늬</b>가 생긴다.</p>
      <p>각 θ에 있는 점에 이르려면 한 슬릿에서 온 빛이 다른 슬릿에서 온 빛보다 ${tex.inline(String.raw`\Delta D = d\sin\theta`)}만큼 더 멀리 간다. 이것이 파장의 정수배이면 파동이 같은 위상으로 도착하여 무늬가 밝다:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}d\sin\theta = m\lambda \qquad d\frac{y_\text{max}}{L} \approx m\lambda \\ m = 0, 1, 2, \dots\end{gathered}`)}</div>
      <p>그 가운데에서, 곧 Δ<i>D</i>가 정수에 반 파장을 더한 값일 때는 상쇄된다. 밝은 무늬는 간격이 고르며 Δ<i>y</i> = λ<i>L</i>/<i>d</i>이고, 각 슬릿의 단일 슬릿 무늬를 따라 가장자리로 갈수록 어두워진다.</p>
      <p><b>예제.</b> 슬릿 간격 ${mm(M.DS.d, 3)} mm, 파장 ${nm(M.DS.lam)} nm의 빛, ${f(M.DS.L, 2)} m 떨어진 스크린:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta y &= \frac{(${sciT(M.DS.lam)})(${f(M.DS.L, 2)})}{${sciT(M.DS.d)}} \\ &= ${mm(M.DS_DY)}\ \text{mm}\end{aligned}`)}</div>
      <p>1801년 영의 이중 슬릿 실험이 이것을 보여 주었다. 입자라면 밝은 띠 두 개를 만들 것이다. 상쇄되어 어두운 무늬를 만들 수 있는 것은 파동뿐이므로, 이것은 빛이 파동이라는 증거이다.</p>
      <p><b>회절 격자</b>에는 간격이 고른 슬릿이 많이 있다. 밝은 극대는 같은 각 d sin θ = mλ에 놓이지만 훨씬 선명하고 밝다. 백색광에서는 중심(<i>m</i> = 0)이 흰색으로 남고, 더 높은 차수는 각각 중심에 가장 가까운 보라색부터 가장 먼 빨간색까지 스펙트럼으로 퍼진다. 1 mm당 ${M.GRATING.lines}개의 선이 있을 때, 1차의 빨간색(${nm(M.RED)} nm)은 ${f(M.gratingDeg(M.RED))}°에, 보라색(${nm(M.VIOLET)} nm)은 ${f(M.gratingDeg(M.VIOLET))}°에 있다.</p>`,
    cam: { target: [ST.dbl + 2.8, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'paths', look: {}, scene: 'dbl',
    fig: "슬릿 두 개와 그 무늬",
  },
  {
    kicker: '18.11', title: "박막 간섭", sub: "두 번의 반사가 만드는 색",
    body: `
      <p class="lede">비눗방울이나 기름막의 색은 막의 윗면에서 반사된 빛이 아랫면에서 반사된 빛과 간섭하여 생긴다.</p>
      <p>굴절률이 <b>더 높은</b> 매질에서 반사되면 파동이 뒤집힌다. 180°의 위상 변화, 곧 반 주기이다. 굴절률이 <b>더 낮은</b> 매질에서 반사되면 뒤집히지 않으며, 새로운 매질로 들어가는 빛은 결코 뒤집히지 않는다.</p>
      <p>수직으로 입사할 때 두 번째 반사는 두께 <i>t</i>인 막을 지나며 2<i>t</i>만큼 더 나아가고, 막 속에서 파장은 λ/<i>n</i>이다. 뒤집힘의 횟수를 세고 비교한다. 정확히 한 반사만 뒤집히면 2<i>t</i>가 λ/<i>n</i>의 정수배에 반을 더한 값일 때 두 빛이 같은 위상으로 도착한다. 둘 다 뒤집히거나 둘 다 뒤집히지 않으면 2<i>t</i>가 λ/<i>n</i>의 정수배일 때이다(Δ<i>D</i> = <i>m</i>λ).</p>
      <p><b>예제.</b> 비눗물 막(<i>n</i> = ${M.SOAP.n})은 양쪽이 공기이므로 윗면의 반사만 뒤집힌다. ${nm(M.SOAP.lam)} nm의 빛을 밝게 반사하는 가장 얇은 막은 2<i>t</i> = ½(λ/<i>n</i>)이다:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{\lambda}{4n} = \frac{${nm(M.SOAP.lam)}\ \text{nm}}{4(${M.SOAP.n})} \\ &= ${(M.SOAP_T * 1e9).toFixed(1)}\ \text{nm}\end{aligned}`)}</div>
      <p>두께마다 강화되는 파장이 다르므로, 두께가 변하는 막에는 색 띠가 나타난다. 파장보다 훨씬 얇은 막은 거의 아무것도 반사하지 않는다. 뒤집힌 윗면의 반사가 아랫면의 반사를 상쇄하기 때문이며, 비눗방울이 터지기 직전에 어두워지는 것이 그것이다.</p>
      <p>렌즈의 <b>반사 방지 코팅</b>은 반대로 작용한다. 유리(<i>n</i> = ${M.AR.glass}) 위의 플루오린화 마그네슘(<i>n</i> = ${M.AR.n})에서는 두 반사 모두 굴절률이 더 높은 쪽에서 일어나 둘 다 뒤집히고, 코팅의 두께가 코팅 속에서 4분의 1 파장일 때 상쇄된다. ${nm(M.AR.lam)} nm의 빛에서는 ${tex.inline(String.raw`t = \lambda/4n`)} = ${(M.AR_T * 1e9).toFixed(1)} nm이다.</p>`,
    cam: { target: [ST.film - 0.3, 0, 0], az: 0, el: 5, dist: 30 }, lit: 'sum', look: {}, scene: 'film',
    fig: "비눗방울 막에서의 두 반사",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`;
export const PLATES = {
  string: { text: "펄스가 하나 달리는 긴 줄. 펄스가 지나갈 때 줄의 각 부분은 위로 갔다가 아래로 움직이며, 펄스 자체는 줄을 따라 나아간다.", facts: s => [["펄스의 위치", `${f(M.pulseX(s.c))} (그린 단위)`], ["실제 줄에서의 속력", `${f(M.V_STRING)} m/s`]] },
  bit: { text: "줄의 한 부분. 펄스가 지나갈 때 곧바로 위로 갔다가 아래로 내려오며 출발한 곳에서 끝난다. 파동이 나르는 것은 에너지이지 물질이 아니다.", facts: s => [['height', `${f(M.pulseY(1.0, s.c), 2)} (그린 단위)`]] },
  speed: { text: `파동의 속도. 줄에서는 장력과 단위 길이당 질량에만 달려 있다: ${f(S.FT)} N과 ${S.mu.toFixed(4)} kg/m에서 ${f(M.V_STRING)} m/s이다.`, facts: () => [["v = √(F_T/(m/ℓ))", `${f(M.V_STRING)} m/s`]] },
  coils: { text: "늘인 용수철 같은 코일 한 줄. 각 코일은 줄을 따라 앞뒤로 움직이고, 모인 곳(밀한 곳)과 퍼진 곳(소한 곳)이 줄을 따라 이동한다. 공기 속의 소리가 이런 파동이다.", facts: () => [['wavelength', "밀한 곳에서 밀한 곳까지"]] },
  coil: { text: "코일 하나. 자기 자리를 중심으로 진동할 뿐, 파동과 함께 나아가지 않는다.", facts: s => [['displacement', `${f(M.longXi(1.0, s.c), 2)} (그린 단위)`]] },
  snapshot: { text: `한순간의 줄 전체: 위치에 대한 변위. 마루에서 마루까지가 한 파장, ${M.PER_LAM.toFixed(2)} m이다.`, facts: () => [["λ = v/f", `${M.PER_LAM.toFixed(2)} m`], ['amplitude', cm(M.PER.A)]] },
  point: { text: `줄의 한 점으로, ${M.PER_X0} m 떨어져 있다. 위아래로 움직이며, 줄을 따라 가지는 않는다.`, facts: s => [['displacement', cm(M.perY(M.PER_X0, s.c))]] },
  lambda: { text: "파장: 파동 한 주기 전체의 길이로, 여기서는 한 마루에서 다음 마루까지이다.", facts: () => [['λ', `${M.PER_LAM.toFixed(2)} m`]] },
  perV: { text: "파동은 한 주기마다 한 파장씩 나아가므로 v = λ/T = λf이다.", facts: () => [['v', `${f(M.V_STRING)} m/s`]] },
  history: { text: "표시한 점의 시간에 대한 변위. 한 번 진동하는 데 한 주기가 걸린다.", facts: s => [['t', `${(M.perTime(s.c) * 1000).toFixed(1)} ms`], ['displacement', cm(M.perY(M.PER_X0, s.c))]] },
  period: { text: "주기: 한 번 진동하는 데 걸리는 시간, T = 1/f.", facts: () => [['T', `${(M.PER_T * 1000).toFixed(1)} ms`], ['f', `${f(M.PER.f)} Hz`]] },
  amp: { text: "진폭: 정지 상태에서 가장 크게 벗어난 변위. 줄을 얼마나 세게 흔드는지에 따라 정해지며, 진동수와는 무관하다.", facts: () => [['A', cm(M.PER.A)]] },
  lightHeavy: { text: "가벼운 줄이 무거운 줄에 묶여 있다. 펄스는 무거운 줄에서 느려지고, 반사 펄스는 뒤집혀서 돌아온다.", facts: () => [['reflected', `높이의 ${f(M.reflF(2, 1), 2)} (뒤집힘)`], ['transmitted', `높이의 ${f(M.transF(2, 1), 2)}`]] },
  heavyLight: { text: "무거운 줄이 가벼운 줄에 묶여 있다. 펄스는 가벼운 줄에서 빨라지고, 반사 펄스는 바로 선 채 돌아온다.", facts: () => [['reflected', `높이의 ${f(M.reflF(1, 2), 2)} (바로 섬)`], ['transmitted', `높이의 ${f(M.transF(1, 2), 2)}`]] },
  polarizer: { text: "축이 수직인 편광판. 축을 따르는 전기장 성분은 통과시키고 나머지는 흡수하므로, 나오는 빛은 수직으로 편광되어 있고 세기가 더 약하다.", facts: () => [['axis', 'vertical']] },
  analyzer: { text: "첫 번째 편광판에서 θ만큼 돌린 두 번째 편광판. 더 많이 돌릴수록 통과하는 빛이 줄어들며, 90°에서는 전혀 통과하지 않는다.", facts: s => [['θ', `${f(M.polAngle(s.c), 0)}°`], ["통과한 전기장", `${(100 * M.polPass(s.c)).toFixed(0)}%`]] },
  field: { text: "빛의 전기장을 빛줄기를 따라 놓인 화살표로 그렸다. 편광판 앞에서는 빛줄기를 가로지르는 모든 방향을 가리키고, 뒤에서는 축 방향만 가리킨다.", facts: () => [['direction', "항상 빛줄기에 수직"]] },
  efield: { text: "전기장: 위아래, 진행 방향에 가로지르는 방향.", facts: () => [["같은 위상인", "자기장"]] },
  bfield: { text: "자기장: 전기장과 진행 방향에 모두 수직이며, 전기장과 함께 커졌다 작아진다.", facts: () => [] },
  cdir: { text: "모든 전자기파는 진공에서 같은 속력으로 나아간다.", facts: () => [['c', `${sci(M.C_LIGHT)} m/s`]] },
  spectrum: { text: "전자기 스펙트럼, 가장 긴 파장에서 가장 짧은 파장까지. 가시광선은 빨간색에서 보라색까지의 좁은 띠이다.", facts: () => [['order', M.SPECTRUM.join(', ')]] },
  source: { text: "앞뒤로 흔들리는 소리의 음원. 음원 자신의 진동수는 변하지 않는다.", facts: s => [['velocity', `파동 속력의 ${f(M.dopV(s.c) / M.DOP.v, 2)}`]] },
  crests: { text: "각 마루는 그것을 내보낸 순간 음원이 있던 곳에서부터 원으로 퍼진다. 움직이는 음원의 앞쪽에서는 몰리고, 뒤쪽에서는 퍼진다.", facts: () => [["마루 하나씩, 간격", `${M.DOP.Te} s (그림 기준)`]] },
  earR: { text: "오른쪽의 듣는 사람. 음원이 다가오는 동안 마루들이 더 촘촘하게 도착한다. 더 높은 음이다.", facts: s => [['hears', M.dopV(s.c) > 0.15 ? "음원보다 더 높다" : M.dopV(s.c) < -0.15 ? "음원보다 더 낮다" : "음원 자신의 음높이"]] },
  earL: { text: "왼쪽의 듣는 사람. 음원이 멀어지는 동안 마루들이 더 띄엄띄엄 도착한다. 더 낮은 음이다.", facts: s => [['hears', M.dopV(s.c) < -0.15 ? "음원보다 더 높다" : M.dopV(s.c) > 0.15 ? "음원보다 더 낮다" : "음원 자신의 음높이"]] },
  constructive: { text: "바로 선 펄스 두 개가 만난다. 겹치는 동안 줄의 변위는 두 변위의 합으로 두 배 높아지고, 그다음 각자 변하지 않은 채 계속 나아간다.", facts: () => [["완전히 겹쳤을 때", "2 × 높이"]] },
  destructive: { text: "바로 선 펄스와 뒤집힌 펄스. 완전히 겹치면 상쇄되어 줄이 잠깐 평평해지고, 그다음 각자 변하지 않은 채 계속 나아간다.", facts: () => [["완전히 겹쳤을 때", '0']] },
  twoWaves: { text: `${M.BEAT.f1} Hz와 ${M.BEAT.f2} Hz의 파동 두 개를 1초 동안 본 모습. 처음에는 같은 위상으로 시작해, 어긋났다가 다시 같은 위상으로 돌아온다.`, facts: () => [['f₁', `${M.BEAT.f1} Hz`], ['f₂', `${M.BEAT.f2} Hz`]] },
  beats: { text: "두 파동의 합. 둘이 같은 위상인 곳에서는 소리가 크고 상쇄되는 곳에서는 조용하다. 맥놀이이다.", facts: s => [["f_beat = |f₁ − f₂|", `${M.BEAT_F} Hz`], ['t', `${M.beatT(s.c).toFixed(2)} s`]] },
  standing: { text: `길이 ${M.STAND.L.toFixed(2)} m의 줄이 양 끝이 고정된 채 세 번째 배음으로 진동한다. 반 파장이 세 번 들어간다.`, facts: () => [['f₃', `${f(M.standF(3), 0)} Hz`], ["λ₃ = 2L/3", `${M.STAND_LAM.toFixed(3)} m`]] },
  nodes: { text: "절대 움직이지 않는 마디는 반 파장 간격이다. 그 가운데의 배가 가장 크게 흔들린다.", facts: () => [['nodes', `${M.STAND.n + 1}`], ['antinodes', `${M.STAND.n}`]] },
  openPipe: { text: "양 끝이 열린 관의 기본 진동. 공기는 열린 끝(배)에서 가장 많이 움직이고 가운데(마디)에서는 전혀 움직이지 않는다. 반 파장이 들어간다.", facts: () => [["f₁ = v/2L", `${f(M.OPEN_F(1), 0)} Hz`]] },
  closedPipe: { text: "한쪽 끝이 닫힌 관의 기본 진동. 닫힌 끝(마디)에서는 공기가 움직일 수 없고 열린 끝에서 가장 많이 움직인다. 4분의 1 파장이 들어간다.", facts: () => [["f₁ = v/4L", `${f(M.CLOSED_F(1))} Hz`], ["다음 배음", `${f(M.CLOSED_F(3))} Hz (n = 3)`]] },
  slit: { text: "슬릿. 그림에서 너비가 바뀐다. 파장에 비해 좁을수록 파동이 더 넓게 퍼진다.", facts: s => [['a', `${(M.slitA(s.c) / M.SLIT.lamD).toFixed(1)} λ`]] },
  slitWaves: { text: "곧은 마루가 슬릿에 도착하고, 슬릿을 지나면 곡선으로 퍼져 나가며 대부분 가운데의 밝은 띠 안에 있다.", facts: () => [] },
  slitScreen: { text: "스크린과 그 위의 세기: 넓고 밝은 중심과, a sin θ = mλ인 곳의 어두운 무늬.", facts: s => [["첫 번째 어두운 무늬", `θ = ${f(Math.asin(M.SLIT.lamD / M.slitA(s.c)) * 180 / Math.PI)}°`]] },
  slits: { text: "같은 파동으로 비추어진 좁은 슬릿 두 개. 그러므로 위상이 같은 파동을 내보낸다.", facts: () => [['d', `${(M.DBL.d / M.DBL.lamD).toFixed(0)} λ (그림 기준)`]] },
  dblWaves: { text: "두 슬릿에서 나온 마루. 빨간 마루와 파란 마루가 교차하는 곳에서는 파동이 더해지고, 그 사이에서는 마루와 골이 만나 상쇄된다.", facts: () => [] },
  dblScreen: { text: "간격이 고른 밝은 무늬로, 가장자리로 갈수록 어두워지며 각 슬릿의 단일 슬릿 무늬를 따른다.", facts: () => [] },
  paths: { text: "각 슬릿에서 스크린 위의 한 점까지의 경로. 경로차가 파장의 정수배인 곳은 밝고, 거기에 반 파장이 더해진 곳은 어둡다.", facts: s => { const d = M.dblPath(M.dblProbe(s.c)) / M.DBL.lamD; return [['ΔD', `${d.toFixed(2)} λ`], ['here', Math.abs(d - Math.round(d)) < 0.12 ? 'bright' : Math.abs(d - Math.round(d)) > 0.38 ? 'dark' : 'between']]; } },
  film: { text: `양쪽이 공기인 비눗물 막, n = ${M.SOAP.n}. 그림에서 두께가 바뀐다.`, facts: s => [['t', `${f(M.filmT(s.c), 0)} nm`], ['2nt', `${f(2 * M.FILM.n * M.filmT(s.c), 0)} nm`]] },
  rays: { text: "윗면에서 반사된 빛(빨간색)은 굴절률이 더 높은 쪽에서 반사하므로 뒤집힌다. 아랫면에서 반사된 빛(파란색)은 뒤집히지 않지만 막 속에서 2t만큼 더 나아간다.", facts: () => [['flips', "1 (윗면만)"]] },
  sum: { text: `${M.FILM.lam} nm 빛의 두 반사와 그 합. 같은 위상이면 막이 밝게 보이고, 반 주기 어긋나면 어둡게 보인다.`, facts: s => { const t = M.filmT(s.c); return [['lag', `${(M.filmLag(t) % 1).toFixed(2)} cycle`], ["반사된 전기장", `최대의 ${(100 * M.filmAmp(t)).toFixed(0)}%`]]; } },
};
