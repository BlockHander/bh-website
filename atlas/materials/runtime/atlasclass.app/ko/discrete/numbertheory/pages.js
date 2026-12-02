// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const R = M.RSA;
const neg = x => (x < 0 ? `(−${-x})` : String(x));

export const PAGES = [
  {
    kicker: "5장", title: "정수론", sub: "정수와 나눗셈",
    body: `
      <p class="lede">지금은 ${M.START}시입니다. ${M.ADD}시간 뒤에는 ${M.START + M.ADD}시가 아니라 ${M.END}시입니다. 시계는 <b>12를 법으로</b> 셉니다. 12로 나눈 나머지만 남기는 것입니다.</p>
      <div class="eq">${tex(`${M.START} + ${M.ADD} = ${M.START + M.ADD} \\equiv ${M.END} \\pmod{12}`)}</div>
      <p>같은 계산으로, 월요일의 ${M.DAYS_AHEAD}일 뒤는 ${M.DAY_AFTER}임을 알 수 있습니다. ${M.DAYS_AHEAD} = 7 · ${Math.floor(M.DAYS_AHEAD / 7)} + ${M.mod(M.DAYS_AHEAD, 7)}이기 때문입니다. 온전한 주는 아무것도 바꾸지 않고, 남은 ${M.mod(M.DAYS_AHEAD, 7)}일이 요일을 옮깁니다.</p>
      <p>정수론은 나누어떨어짐과 나머지로 정수를 연구합니다. 한때 가장 순수한 수학이라 불렸지만, 이제는 인터넷의 거의 모든 연결을 지킵니다. 이 장의 끝에서 보는 RSA 방식은 전부 이런 아이디어로 만들어져 있습니다.</p>
      <p>이 장에서는 나누어떨어짐과 소수(5.1), 최대공약수와 유클리드 호제법(5.2), 합동식 계산(5.3), 역원과 페르마의 소정리(5.4), RSA(5.5)를 다룹니다.</p>`,
    cam: cam('open'), lit: 'hand', look: {}, scene: 'open',
    fig: "mod 12 계산",
  },
  {
    kicker: '5.1', title: "나누어떨어짐과 소수", sub: "에라토스테네스의 체",
    body: `
      <p class="lede">정수 <i>a</i> ≠ 0과 <i>b</i>에 대해, 어떤 정수 <i>k</i>가 있어 ${t("b = ak")}이면 <i>a</i>가 <i>b</i>를 <b>나눈다</b>고 하고 ${t("a \\mid b")}로 씁니다. 이때 <i>a</i>는 <i>b</i>의 <b>약수</b>이고 <i>b</i>는 <i>a</i>의 <b>배수</b>입니다.</p>
      <p><b>나눗셈 정리.</b> 임의의 정수 <i>a</i>와 양의 정수 <i>d</i>에 대해 ${t("a = dq + r")}이고 ${t("0 \\le r < d")}인 <i>q</i>와 <i>r</i>가 유일하게 존재합니다. 나머지 <i>r</i>은 ${t("a \\bmod d")}입니다.</p>
      <p>양의 약수가 1과 <i>p</i>뿐인 정수 <i>p</i> &gt; 1을 <b>소수</b>라고 하고, 그렇지 않으면 <b>합성수</b>라고 합니다. 1은 어느 쪽도 아닙니다.</p>
      <p><b>산술의 기본정리:</b> 1보다 큰 모든 정수는 순서를 무시하면 소수의 곱으로 정확히 한 가지 방법으로 나타납니다. ${[360, 1001, 2026].map(n => `${n} = ${M.factor(n).join(' · ')}`).join('; ')}.</p>
      <p><b>에라토스테네스의 체</b>는 <i>n</i>까지의 소수를 찾습니다. 2의 배수를 지우고(2는 남김), 남은 다음 수 3의 배수, 그다음 5의 배수를 지우는 식으로 계속합니다. 남은 것이 소수입니다. 합성수는 그 제곱근보다 크지 않은 약수를 가지므로, ${t('\\sqrt{n}')}까지의 소수로만 체질해도 충분합니다. <i>n</i> = ${M.SIEVE_N}이면 ${M.SIEVERS.join(', ')}까지이고, 소수 ${M.PRIMES.length}개가 남습니다.</p>
      <p>${M.PRIMES.join(', ')}.</p>
      <p>소수는 무한히 많지만(유클리드, 2장) 점점 드물어집니다. <b>소수 정리</b>는 <i>x</i> 근처에서 약 ${t("\\ln x")}개 중 1개가 소수라고 말합니다.</p>`,
    cam: cam('sieve'), lit: 'sieve', look: {}, scene: 'sieve',
    fig: "에라토스테네스의 체",
  },
  {
    kicker: '5.2', title: "최대공약수", sub: "유클리드 호제법",
    body: `
      <p class="lede"><b>최대공약수</b> ${t("\\gcd(a, b)")}는 <i>a</i>와 <i>b</i>를 모두 나누는 가장 큰 정수입니다. 최대공약수가 1인 두 수는 <b>서로소</b>입니다.</p>
      <p>큰 수에서는 약수를 나열하는 것이 느립니다. <b>유클리드 호제법</b>(《원론》 7권, 기원전 300년경)은 빠르며 한 가지 사실에 바탕을 둡니다. ${t("\\gcd(a, b) = \\gcd(b, a \\bmod b)")}입니다. <i>a</i>와 <i>b</i>를 나누는 것은 ${t("a - qb")}도 나누기 때문입니다. 나누고, 나머지를 취하고, 그것이 0이 될 때까지 되풀이합니다.</p>
      ${tbl(['step', 'division', 'remainder'], M.STEPS.map(([a, b, q, r], i) => [i + 1, `${a} = ${q} · ${b} + ${r}`, r]))}
      <p>0이 아닌 마지막 나머지가 최대공약수입니다. ${t(`\\gcd(${M.GA}, ${M.GB}) = ${M.GCD}`)}.</p>
      <p>그림은 이를 기하로 그립니다. ${M.GA} × ${M.GB} 직사각형에서 들어가는 가장 큰 정사각형을 잘라 내고(${M.GB}짜리 두 개), 남은 부분(${M.STEPS[0][3]} × ${M.GB})에서 다시 가장 큰 정사각형을 잘라 내는 식으로 계속합니다. 마지막에 딱 맞는 정사각형은 한 변이 ${M.GCD}이고, 정사각형 ${M.GCD}개가 직사각형 전체를 채웁니다.</p>
      <p><b>베주 항등식:</b> 최대공약수는 언제나 두 수의 일차결합입니다. 단계를 거꾸로 따라가면 ${M.GCD} = ${neg(M.BEZ[0])} · ${M.GA} + ${neg(M.BEZ[1])} · ${M.GB}입니다. 5.4에서 역원을 찾는 방법이 이것입니다.</p>
      <p><b>최소공배수</b>는 여기서 나옵니다. ${t("\\operatorname{lcm}(a, b) = ab / \\gcd(a, b)")}이고, 여기서는 ${M.GA} · ${M.GB} / ${M.GCD} = ${M.LCM}입니다.</p>`,
    cam: cam('gcd'), lit: 'squares', look: {}, scene: 'gcd',
    fig: "직사각형에서 잘라 낸 정사각형",
  },
  {
    kicker: '5.3', title: "합동식 계산", sub: "mod n 합동",
    body: `
      <p class="lede">정수 <i>a</i>와 <i>b</i>에 대해 <i>n</i>이 ${t("a - b")}을 나누면, 즉 <i>n</i>으로 나눈 나머지가 같으면 두 정수는 <b>법 n에 대해 합동</b>이라고 하고 ${t("a \\equiv b \\pmod n")}로 씁니다. 이것은 3.4에서 본 동치관계이며 동치류가 <i>n</i>개입니다.</p>
      <p>합동은 덧셈과 곱셈을 보존합니다. ${t("a \\equiv b")}이고 ${t("c \\equiv d \\pmod n")}이면</p>
      <div class="eq">${tex("a + c \\equiv b + d \\quad\\text{and}\\quad ac \\equiv bd \\pmod n.")}</div>
      <p>입니다. 따라서 매 단계에서 나머지로 줄여 수를 작게 유지할 수 있습니다. ${t('7^{100}')}의 마지막 자리를 봅시다. 7의 거듭제곱은 7, 9, 3, 1, 7, … 로 끝나며 4마다 반복되고, 100은 4의 배수이므로 ${t('7^{100}')}은 ${M.powmod(7, 100, 10)}로 끝납니다.</p>
      <p>그림은 <b>mod 7 곱셈표</b>입니다. 각 행에는 0이 아닌 나머지가 정확히 한 번씩 나오므로 모든 행에 1이 있습니다. 0이 아닌 모든 수에는 곱해서 1이 되는 짝이 있다는 뜻입니다. 7이 소수이기 때문에 가능합니다.</p>
      <p>mod 6에서는 실패합니다. 2의 행은 ${M.ROW2_MOD6.join(', ')}이며, 1에 이르지 못합니다. ${t("\\gcd(2, 6) = 2")}이기 때문입니다.</p>
      <p>일상에서의 쓰임: 검증 숫자(ISBN-13은 자릿수에 가중치를 곱한 합이 mod 10에서 ≡ 0이면 올바릅니다), 해시 테이블(키를 ${t("k \\bmod m")} 위치에 저장), 달력.</p>`,
    cam: cam('table'), lit: 'modTable', look: {}, scene: 'table',
    fig: "mod 7 곱셈",
  },
  {
    kicker: '5.4', title: "역원과 페르마의 소정리", sub: "나눗셈, mod n",
    body: `
      <p class="lede">법 <i>n</i>에 대한 <i>a</i>의 <b>역원</b>은 ${t("a \\bar a \\equiv 1 \\pmod n")}을 만족하는 수 ${t("\\bar a")}입니다. 역원이 있으면 나눌 수 있습니다. ${t("ax \\equiv b")}를 ${t("x \\equiv \\bar a b")}로 풉니다.</p>
      <p>역원은 ${t("\\gcd(a, n) = 1")}일 때만 존재하며, 베주(5.2)로 찾을 수 있습니다. ${t("sa + tn = 1")}이면 ${t("sa \\equiv 1")}입니다. mod 7에서 3의 역원은 ${M.inverse(3, 7)}입니다. 3 · ${M.inverse(3, 7)} = ${3 * M.inverse(3, 7)} = 2 · 7 + 1이기 때문입니다.</p>
      <p><b>페르마의 소정리</b>(1640): <i>p</i>가 소수이고 <i>p</i>가 <i>a</i>를 나누지 않으면</p>
      <div class="eq">${tex("a^{p-1} \\equiv 1 \\pmod p.")}</div>
      <p>입니다. 그림은 mod ${M.P7}에서 ${M.BASE}을 계속 곱합니다. ${M.POWERS.join(', ')}. ${M.P7 - 1}단계 뒤에 다시 1이 되므로 ${t(`${M.BASE}^{${M.P7 - 1}} \\equiv 1 \\pmod{${M.P7}}`)}입니다. 여기서는 거듭제곱이 0이 아닌 모든 나머지를 지나므로 3은 mod 7의 <b>원시근</b>입니다.</p>
      <p>성립하는 이유는 이렇습니다. 나머지 1, …, <i>p</i> − 1에 <i>a</i>를 곱하면 순서만 섞입니다(5.3 표의 각 행은 재배열입니다). 따라서 곱이 같습니다. ${t("a^{p-1}(p-1)! \\equiv (p-1)!")}이고, ${t('(p-1)!')}을 약분하면 ${t("a^{p-1} \\equiv 1")}이 남습니다.</p>
      <p>결과 하나: ${t('a^{p-2}')}는 mod <i>p</i>에서 <i>a</i>의 역원입니다. 그리고 아주 큰 거듭제곱이 줄어듭니다. ${t("3^{100} \\bmod 7")}: 100 = 6 · 16 + 4이므로 ${t("3^4 \\bmod 7")} = ${M.powmod(3, 100, 7)}입니다.</p>`,
    cam: cam('powers'), lit: 'powers', look: {}, scene: 'powers',
    fig: "3의 거듭제곱, mod 7",
  },
  {
    kicker: '5.5', title: "RSA", sub: "하나의 열쇠로만 열리는 공개된 자물쇠",
    body: `
      <p class="lede">1977년 리베스트, 샤미르, 애들먼은 누구든 만난 적 없는 사람에게 비밀을 보낼 수 있는 방법을 발표했습니다. 이 방법의 안전성은 비대칭성 하나에 달려 있습니다. 큰 소수 두 개를 곱하기는 쉽지만, 그 곱을 다시 소수로 쪼개기는 매우 어렵다고 믿어집니다.</p>
      <p><b>키 만들기</b>(계산을 확인할 수 있도록 작은 소수로):</p>
      <ol>
        <li>소수 <i>p</i> = ${R.p}, <i>q</i> = ${R.q}을 고릅니다. 그러면 <i>n</i> = <i>pq</i> = ${R.n}입니다.</li>
        <li>${t("\\varphi = (p-1)(q-1)")} = ${R.p - 1} · ${R.q - 1} = ${R.phi}을 계산합니다.</li>
        <li>${t("\\gcd(e, \\varphi) = 1")}인 <i>e</i>를 고릅니다. <i>e</i> = ${R.e}.</li>
        <li>mod φ에서 <i>e</i>의 역원 <i>d</i>를 구합니다(5.4). <i>d</i> = ${R.d}입니다. ${R.e} · ${R.d} = ${R.e * R.d} = ${(R.e * R.d - 1) / R.phi} · ${R.phi} + 1이기 때문입니다.</li>
      </ol>
      <p><b>공개 키</b> (<i>n</i>, <i>e</i>) = (${R.n}, ${R.e})를 공개합니다. <b>개인 키</b> <i>d</i> = ${R.d}은 비밀로 합니다.</p>
      <p>메시지 <i>m</i> &lt; <i>n</i>을 <b>암호화</b>합니다. ${t("c = m^e \\bmod n")}. <i>m</i> = ${R.m}이면 ${t(`${R.m}^{${R.e}} \\bmod ${R.n} = ${R.c}`)}.</p>
      <p><b>복호화:</b> ${t("m = c^d \\bmod n")}: ${t(`${R.c}^{${R.d}} \\bmod ${R.n} = ${R.back}`)}, 다시 원래 메시지입니다.</p>
      <p>이것이 되는 이유는 ${t("ed \\equiv 1 \\pmod{\\varphi}")}이고, 페르마의 정리(오일러 형태)가 ${t("m^{ed} \\equiv m \\pmod n")}이 되게 하기 때문입니다. 공격자가 <i>d</i>를 찾으려면 φ가 필요하고, φ를 알려면 <i>p</i>와 <i>q</i>가 필요합니다. 여기서는 누구나 ${R.n}을 인수분해할 수 있지만, 실제 키는 수백 자리 소수를 쓰며 보통 컴퓨터에서는 알려진 어떤 방법도 쓸모 있는 시간 안에 끝나지 않습니다.</p>`,
    cam: cam('rsa'), lit: 'keys', look: {}, scene: 'rsa',
    fig: "RSA를 통과하는 메시지",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  clock: { text: "mod 12 정수: 원 위의 열두 나머지이므로 12를 넘어 세면 다시 처음으로 돌아갑니다.", facts: () => [['residues', 12]] },
  hand: { text: `바늘이 ${M.START}시에서 ${M.ADD}시간 움직입니다.`, facts: () => [[`${M.START} + ${M.ADD}`, `${M.START + M.ADD} ≡ ${M.END}`]] },
  sieve: { text: `1부터 ${M.SIEVE_N}까지의 수. ${M.SIEVERS.join(', ')}의 배수를 차례로 지우고, 남은 수(파랑)가 소수입니다.`, facts: () => [['primes', M.PRIMES.length], ["체질하는 소수", M.SIEVERS.join(', ')]] },
  rect: { text: `${M.GA} × ${M.GB} 직사각형: 두 변이 두 수입니다.`, facts: () => [['gcd', M.GCD], ['lcm', M.LCM]] },
  squares: { text: "들어가는 가장 큰 정사각형을 계속 잘라 냅니다. 마지막 정사각형의 크기가 그 전의 모든 수를 나눕니다.", facts: s => [["잘라 낸 정사각형", M.gcdAt(at(s, 'gcd')).k], ["마지막 변", M.GCD]] },
  modTable: { text: "a, b = 1부터 6까지에서 곱 a · b mod 7. 각 행에 1부터 6까지가 한 번씩 있으므로 모두 역원이 있습니다.", facts: s => { const r = M.tableAt(at(s, 'table')).r + 1; return [['row', r], ['inverse', M.inverse(r, M.P7)]]; } },
  residues: { text: "mod 7의 나머지 0부터 6까지.", facts: () => [['modulus', M.P7]] },
  powers: { text: `mod ${M.P7}에서 ${M.BASE}의 거듭제곱: 한 단계마다 ${M.BASE}를 곱합니다. ${M.P7 - 1}단계 뒤에 거듭제곱이 1이 됩니다. 페르마의 정리가 말하는 대로입니다.`, facts: s => { const k = Math.max(1, M.powersAt(at(s, 'powers')).k); return [['power', `3^${k} ≡ ${M.POWERS[k - 1]}`]]; } },
  message: { text: "메시지를 n보다 작은 수로 부호화한 것.", facts: () => [['m', R.m]] },
  keys: { text: "공개 키 (n, e)로 암호화하고, 개인 키 d로 복호화합니다. d는 mod (p − 1)(q − 1)에서 e의 역원입니다.", facts: () => [['n', `${R.p} × ${R.q} = ${R.n}`], ['e', R.e], ['d', R.d]] },
  cipher: { text: "암호문: 도청자가 보는 것.", facts: () => [['c', R.c]] },
};
