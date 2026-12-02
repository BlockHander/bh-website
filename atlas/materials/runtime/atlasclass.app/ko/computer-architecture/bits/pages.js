// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const minus = x => String(x).replace('-', '−');
const sup = n => String(n).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d] ?? d).join('');
const big = n => n.toLocaleString('en-US');
const A = M.ADD, W = M.WRAP, O = M.SOVF;

export const PAGES = [
  {
    kicker: "1장", title: "비트와 수", sub: "스위치로 된 기계가 수를 담는 방법",
    body: `
      <p class="lede">컴퓨터 안에는 켜지거나 꺼지는 스위치뿐입니다. 노래든 스프레드시트든 컴퓨터가 저장하는 모든 것은 이 두 상태로 쓰입니다.</p>
      <p>스위치 하나는 <b>비트</b> 하나, 즉 0 또는 1을 담습니다. 비트 여덟 개가 <b>바이트</b>이고, 1바이트에는 2${sup(M.N)} = ${M.SPAN}가지 패턴이 있습니다. 그림에 있는 패턴은 ${c(M.bin(M.BYTE))}입니다.</p>
      <p>이것은 무슨 뜻일까요? 비트만 봐서는 알 수 없습니다. 부호 없는 정수로 읽으면 ${M.BYTE}입니다. 글자로 읽으면 ASCII에서 ${M.BYTE}는 문자 ${c(`'${M.BYTE_CHAR}'`)}입니다. 사람이 쓰기 편하게 적으면 ${c(M.hex(M.BYTE))}입니다. 뜻은 비트가 아니라 그 비트를 쓰는 명령어가 정합니다.</p>
      <p>이 장은 수를 담는 패턴을 다룹니다. 양의 정수, 음의 정수, 분수입니다. 형식마다 비트 수가 정해져 있고, 그 한계에서 뜻밖의 일이 생깁니다. 한 바퀴 돌아 버리는 합, 음수로 바뀌는 양수, 정확히 저장할 수 없는 소수가 그 예입니다.</p>`,
    cam: { target: [ST.byte, 1.4, 0], az: 0, el: 8, dist: 56 }, lit: 'readings', look: {}, scene: 'byte',
    fig: "한 바이트, 세 가지 해석",
  },
  {
    kicker: '1.1', title: "이진 자릿값", sub: "각 자리는 오른쪽 자리의 2배",
    body: `
      <p class="lede">십진수의 자릿값은 1, 10, 100입니다. 이진수의 자릿값은 1, 2, 4, 8 등으로, 각 자리는 오른쪽 자리의 2배입니다.</p>
      <p>8비트 수의 자릿값은 ${M.WEIGHTS.join(', ')}입니다. 맨 왼쪽이 <b>최상위 비트</b>, 맨 오른쪽이 <b>최하위 비트</b>입니다. 값은 비트가 1인 자리의 자릿값을 모두 더한 것입니다.</p>
      <p>${c(M.bin(M.PLACE))} = ${M.PLACE_TERMS.join(' + ')} = <b>${M.PLACE}</b></p>
      <p>그림은 비트를 왼쪽에서 오른쪽으로 읽으며 자릿값을 합계에 차례로 더합니다.</p>
      <p><b>십진수를 이진수로.</b> 2로 계속 나눕니다. 나머지를 마지막부터 처음까지 읽으면 비트가 됩니다.</p>
      ${tbl(['number', '÷ 2', 'remainder'], M.DIVS.map(([x, q, r]) => [x, q, r]))}
      <p>위로 읽으면 ${c(M.DIVS.map(d => d[2]).reverse().join(''))}입니다. <i>n</i>비트로 나타낼 수 있는 부호 없는 가장 큰 값은 2${sup('n')} − 1입니다. 8비트는 ${M.SPAN - 1}, 16비트는 ${big(2 ** 16 - 1)}, 32비트는 ${big(2 ** 32 - 1)}입니다.</p>`,
    cam: { target: [ST.place, 1.4, 0], az: 0, el: 8, dist: 45 }, lit: 'sum', look: {}, scene: 'place',
    fig: "자릿값 더하기",
  },
  {
    kicker: '1.2', title: "16진수", sub: "네 비트가 한 자리",
    body: `
      <p class="lede">긴 비트 줄은 읽기 어렵고 옮겨 적다가 틀리기 쉽습니다. 16진수는 16을 기수로 해서 비트를 네 개씩 묶어 적습니다.</p>
      <p>네 비트(<b>니블</b>)에는 16가지 패턴이 있고, 이는 16진수의 16개 숫자와 똑같습니다. 0–9, 그리고 10부터 15까지는 A, B, C, D, E, F입니다. 그래서 16진수 한 자리가 니블 하나를 나타내고, 1바이트는 항상 16진수 두 자리입니다.</p>
      <p>${c(M.bin(M.PLACE))}을 ${c(M.bitsOf(M.NIBBLES[0], 4).join(''))}과 ${c(M.bitsOf(M.NIBBLES[1], 4).join(''))}로 나눕니다. ${M.NIBBLES[0]}은 ${c(M.HEX_DIGIT(M.NIBBLES[0]))}, ${M.NIBBLES[1]}은 ${c(M.HEX_DIGIT(M.NIBBLES[1]))}이므로 이 바이트는 ${c(M.hex(M.PLACE))}입니다. 확인: ${M.NIBBLES[0]} × 16 + ${M.NIBBLES[1]} = ${M.PLACE}.</p>
      <p>접두사 ${c('0x')}는 C, Java, Python, 어셈블리에서 16진수임을 나타냅니다. 비트를 사람에게 보여 주는 곳에서는 어디서나 16진수를 만납니다. 메모리 주소(${c('0x7FFC0010')}), 기계어 명령어, 웹 색상이 그렇습니다. 색상 #3D63A8은 세 바이트로, 빨강 ${M.RGB[0]}, 초록 ${M.RGB[1]}, 파랑 ${M.RGB[2]}입니다.</p>
      ${tbl(['binary', 'hex', 'decimal'], [[c('1001'), '9', 9], [c('1010'), 'A', 10], [c('1100'), 'C', 12], [c('1111'), 'F', 15]])}`,
    cam: { target: [ST.hex, 0.6, 0], az: 0, el: 8, dist: 42 }, lit: 'hexdigits', look: {}, scene: 'hex',
    fig: "두 자리 16진수로 나타낸 1바이트",
  },
  {
    kicker: '1.3', title: "이진 덧셈", sub: "올림수가 왼쪽으로 퍼진다",
    body: `
      <p class="lede">이진 덧셈은 학교에서 배운 세로셈 덧셈과 같고, 숫자가 두 개뿐입니다.</p>
      <p>각 열에서 두 비트와 들어오는 올림수를 더합니다. 네 가지 경우가 있습니다.</p>
      ${tbl(["열의 합", 'write', "올림수 출력"], [['0', '0', '0'], ['1', '1', '0'], ["2 (이진수 10)", '0', '1'], ["3 (이진수 11)", '1', '1']])}
      <p>그림은 ${A.a}와 ${A.b}를 오른쪽부터 열마다 더합니다. 올림수(빨강)는 한 단계마다 한 열씩 왼쪽으로 움직입니다.</p>
      <p>${c(M.bin(A.a))} + ${c(M.bin(A.b))} = ${c(M.bin(A.sum))} = ${A.sum}</p>
      <p>하드웨어의 덧셈은 이것이 전부입니다. 2장에서는 이를 논리 게이트로 만듭니다. 열마다 작은 회로 하나, 곧 <b>전가산기</b>를 두고 각 올림수를 다음 열에 연결합니다. 올림수가 모든 열을 거쳐 퍼질 수 있으므로 폭이 넓은 가산기는 결과가 안정되기까지 시간이 걸립니다. 이는 프로세서가 얼마나 빨리 동작할 수 있는지와 관련이 있습니다.</p>`,
    cam: { target: [ST.add, 2.0, 0], az: 0, el: 8, dist: 42 }, lit: 'carries', look: {}, scene: 'add',
    fig: "올림수가 있는 덧셈",
  },
  {
    kicker: '1.4', title: "부호 없는 오버플로", sub: "255를 넘으면 다시 0부터 센다",
    body: `
      <p class="lede">레지스터가 담는 비트 수는 정해져 있습니다. 합에 비트가 하나 더 필요하면 그 비트는 갈 곳이 없습니다.</p>
      <p>8비트 패턴을 모두 바퀴 위에 놓아 봅시다. 맨 위가 0이고 시계 방향으로 ${M.SPAN - 1}까지 셉니다. 더하면 시계 방향으로 움직입니다. ${M.SPAN - 1}를 지나면 다음 걸음은 다시 0입니다. 자동차의 주행 거리계와 같습니다.</p>
      <p>${W.a} + ${W.b} = ${W.true}는 9비트(${c(W.true.toString(2))})가 필요합니다. 레지스터는 아래 8비트만 남깁니다. ${c(M.bin(W.kept))} = <b>${W.kept}</b>. 사라진 비트가 <b>올림수 출력</b>입니다.</p>
      <p>일반적으로 <i>n</i>비트 합은 실제 합을 <b>2${sup('n')}으로 나눈 나머지</b>입니다. 여기서는 ${W.true} − ${M.SPAN} = ${W.kept}입니다. 부호 없는 오버플로는 최상위 비트에서 올림수가 나올 때 정확히 일어납니다.</p>
      <p>C와 C++는 부호 없는 산술이 정확히 이렇게 한 바퀴 돌도록 정의합니다. 플래그가 있는 프로세서(x86과 Arm은 있고, RISC-V는 비교에 맡깁니다)에서는 하드웨어가 이를 <b>올림 플래그</b>로 알려 줍니다. 오버플로는 회로에게 오류가 아닙니다. 폭이 정해져 있다는 것이 그런 뜻입니다.</p>`,
    cam: { target: [ST.wrap + 1.6, 1.0, 0], az: 0, el: 6, dist: 56 }, lit: 'pointer', look: {}, scene: 'wrap',
    fig: "부호 없는 바퀴",
  },
  {
    kicker: '1.5', title: "2의 보수", sub: "같은 바퀴 위의 음수",
    body: `
      <p class="lede">음수를 담기 위해 요즘 프로세서는 모두 <b>2의 보수</b>를 씁니다. 같은 바퀴를 쓰되 왼쪽 절반을 음수로 읽습니다.</p>
      <p>0에서 시계 반대 방향으로 가면 수가 줄어듭니다. ${c('0000 0000')}에서 한 걸음 뒤로 가면 ${c('1111 1111')}이므로 이 패턴은 −1입니다. ${c('1000 0000')}부터 ${c('1111 1111')}까지의 패턴은 −128부터 −1까지입니다. 8비트 부호 있는 수의 범위는 <b>${minus(M.RANGE[0])}부터 ${M.RANGE[1]}까지</b>이고, <i>n</i>비트이면 −2${sup('n−1')}부터 2${sup('n−1')} − 1까지입니다.</p>
      <p>여기서 두 가지를 알 수 있습니다. 수가 음수일 때 최상위 비트가 정확히 1이므로 이 비트가 <b>부호 비트</b> 역할을 합니다. 그리고 최상위 자리의 값은 128이 아니라 −128입니다. ${c(M.bin(M.NEG_OUT))} = −128 + ${M.NEG_OUT - 128} = ${minus(M.signed(M.NEG_OUT))}.</p>
      <p><b>부호를 바꾸려면</b> 모든 비트를 뒤집고 1을 더합니다.</p>
      ${tbl(['step', 'bits', 'value'], [['42', c(M.bin(M.NEG)), M.NEG], ['invert', c(M.bin(M.NEG_INV)), minus(M.signed(M.NEG_INV))], ["1 더하기", c(M.bin(M.NEG_OUT)), minus(M.signed(M.NEG_OUT))]])}
      <p>이유는 이렇습니다. 어떤 수와 그 수를 뒤집은 것을 더하면 모든 비트가 1이 되고, 이는 −1입니다. 그러므로 뒤집은 것은 −<i>x</i> − 1이고, 1을 더하면 −<i>x</i>가 됩니다. 이 방식의 장점은 가산기를 바꿀 필요가 없다는 것입니다. 부호 없는 덧셈과 부호 있는 덧셈은 같은 회로입니다. 읽는 방식만 다릅니다.</p>`,
    cam: { target: [ST.twos + 1.4, 1.0, 0], az: 0, el: 6, dist: 56 }, lit: 'negate', look: {}, scene: 'twos',
    fig: "42의 부호 바꾸기",
  },
  {
    kicker: '1.6', title: "부호 있는 오버플로", sub: "양수 둘을 더했는데 음수가 될 때",
    body: `
      <p class="lede">부호 있는 바퀴에서 위험한 경계는 위쪽이 아니라 아래쪽, 곧 ${M.RANGE[1]}과 ${minus(M.RANGE[0])} 사이입니다.</p>
      <p>${O.a} + ${O.b} = ${O.true}로 ${M.RANGE[1]}을 넘습니다. 가산기는 ${c(M.bin(O.kept))}을 내놓습니다. 부호 없는 ${O.kept}과 같은 비트이지만 부호 있는 수로는 <b>${minus(O.read)}</b>입니다. 양수 둘이 음수를 만들어 낸 것입니다.</p>
      <p>규칙은 이렇습니다. <b>부호 있는 오버플로는 두 피연산자의 부호가 같고 결과의 부호가 다를 때만 일어납니다.</b> 양수와 음수를 더하면 결과가 둘 사이에 있으므로 절대 오버플로가 일어나지 않습니다. 바퀴의 위쪽, 곧 −1에서 0으로 넘어가는 것은 괜찮습니다. ${minus(M.SOK.a)} + ${M.SOK.b} = ${M.SOK.read}은 올림수 출력이 있지만 오버플로는 아닙니다.</p>
      ${tbl(['sum', "올림수 출력", "부호 있는 오버플로"], [[`${O.a} + ${O.b}`, 'no', 'yes'], [`${minus(M.SOK.a)} + ${M.SOK.b}`, 'yes', 'no']])}
      <p>따라서 올림수 출력은 부호 없는 오버플로를, 부호 규칙은 부호 있는 오버플로를 알려 주며 둘은 서로 다른 사건입니다. C에서 부호 있는 오버플로는 미정의 동작이고, 이 때문에 실제 버그가 생기기도 했습니다. 자료형의 최댓값을 넘어 커지는 카운터가 음수가 되는 경우입니다.</p>`,
    cam: { target: [ST.sovf + 0.6, 1.0, 0], az: 0, el: 6, dist: 52 }, lit: 'opointer', look: {}, scene: 'sovf',
    fig: "오버플로 선 넘기",
  },
  {
    kicker: '1.7', title: "시프트", sub: "2의 거듭제곱으로 곱하고 나누기",
    body: `
      <p class="lede">모든 비트를 한 자리 왼쪽으로 옮기면 수가 두 배가 됩니다. 십진수 끝에 0을 붙이면 10배가 되는 것과 같습니다.</p>
      <p><b>왼쪽 시프트</b>(${c('<<')}) <i>k</i>는 비트를 <i>k</i>자리 왼쪽으로 옮기고 오른쪽에 0을 채우며 2${sup('k')}를 곱합니다. ${M.SHL.x} ${c('<<')} ${M.SHL.k} = ${M.SHL.out}이고, 이는 ${M.SHL.x} × ${2 ** M.SHL.k}입니다. 왼쪽 끝 밖으로 밀려난 비트는 사라지므로 이것도 오버플로가 일어날 수 있습니다.</p>
      <p><b>오른쪽 시프트</b>는 왼쪽에 무엇을 채우느냐에 따라 두 종류가 있습니다.</p>
      <ul><li><b>논리 시프트</b>는 0을 채웁니다. 부호 없는 수에 알맞습니다. ${c(M.bin(M.SRL.x))}은 ${c(M.bin(M.SRL.out))} = ${M.SRL.out}이 됩니다.</li>
      <li><b>산술 시프트</b>는 부호 비트를 복사해 채웁니다. 부호 있는 수에 알맞습니다. 같은 ${c(M.bin(M.SRA.x))}(−${M.NEG})은 ${c(M.bin(M.SRA.out))} = ${minus(M.signed(M.SRA.out))}이 됩니다.</li></ul>
      <p><i>k</i>만큼의 산술 오른쪽 시프트는 2${sup('k')}로 나누고 −∞ 방향으로 내림합니다. −7 ${c('>>')} 1은 −3이 아니라 −4입니다. RISC-V에는 둘 다 있습니다. ${c('srl')}과 ${c('sra')}입니다.</p>
      <p>컴파일러는 상수를 곱하는 연산을 시프트와 덧셈으로 바꿉니다. 시프트는 값싼 연산 하나이기 때문입니다. <i>x</i> × 10 = (<i>x</i> ${c('<<')} 3) + (<i>x</i> ${c('<<')} 1).</p>`,
    cam: { target: [ST.shift, 1.4, 0], az: 0, el: 8, dist: 42 }, lit: 'sra', look: {}, scene: 'shift',
    fig: "왼쪽과 오른쪽으로 시프트",
  },
  {
    kicker: '1.8', title: "부동소수점", sub: "IEEE 754: 이진수로 쓴 과학적 표기법",
    body: `
      <p class="lede">분수나 아주 큰 수, 아주 작은 수를 나타내기 위해 프로세서는 이진 과학적 표기법을 씁니다. 이를 표준화한 것이 <b>IEEE 754</b>입니다.</p>
      <p>수는 ±1.<i>f</i> × 2${sup('e')}로 쓰며, 32비트 <b>단정밀도</b> 부동소수점수는 세 필드를 저장합니다.</p>
      ${tbl(['field', 'bits', 'holds'], [['sign', M.F.sign, "0은 양수, 1은 음수"], ['exponent', M.F.exp, `<i>e</i> + ${M.F.bias}(편향값). 그래서 음의 지수에 부호가 필요 없습니다`], ['fraction', M.F.frac, "이진 소수점 뒤의 비트. 맨 앞의 1은 생략됩니다"]])}
      <p><b>${minus(M.FLT)} 인코딩.</b> 이진수로 6.25는 ${c('110.01')} = ${c('1.1001')} × 2${sup(M.FLT_POW)}입니다. 따라서</p>
      <ul><li>부호 ${M.FLT_S}(음수),</li><li>지수 ${M.FLT_POW} + ${M.F.bias} = ${M.FLT_E} = ${c(M.bin(M.FLT_E))},</li><li>가수 ${c('1001')} 뒤에 0이 19개.</li></ul>
      <p>32비트 전체: ${c(M.hex(M.FLT_BITS, 8))}. 해독은 거꾸로 합니다. (−1)${sup(M.FLT_S)} × ${M.FLT_SIG} × 2${sup(M.FLT_POW)} = ${minus(M.FLT)}.</p>
      <p>지수가 모두 0인 패턴과 모두 1인 패턴은 예약되어 있습니다. 모두 0이면 0과 아주 작은 <b>비정규화 수</b>, 모두 1이면 ±무한대와 NaN(“not a number”, 0 ÷ 0의 결과)입니다. 64비트 <b>배정밀도</b>는 지수 11비트(편향값 1023)와 가수 52비트를 가집니다.</p>`,
    cam: { target: [ST.float - 1.0, 1.6, 0], az: 0, el: 8, dist: 50 }, lit: 'decode', look: {}, scene: 'float',
    fig: "32비트 부동소수점수로 나타낸 −6.25",
  },
  {
    kicker: '1.9', title: "반올림과 정밀도", sub: "부동소수점수 사이의 간격은 커진다",
    body: `
      <p class="lede">부동소수점수의 가수 비트 수는 정해져 있으므로 2의 거듭제곱과 그다음 거듭제곱 사이에는 일정한 개수의 값만 같은 간격으로 놓일 수 있습니다.</p>
      <p>그림은 가수가 ${M.TOY.frac}비트인 장난감 부동소수점수를 보여 줍니다. 2${sup('e')}부터 2${sup('e+1')}까지의 구간마다 값이 ${2 ** M.TOY.frac}개 있습니다. 1과 2 사이에서는 ${M.GAP(0)} 간격, 8과 16 사이에서는 ${M.GAP(3)} 간격입니다. 간격은 2의 거듭제곱마다 두 배가 되므로 <b>상대</b> 정밀도는 그대로입니다. 요청한 값이 두 값 사이에 있으면 더 가까운 쪽으로 반올림됩니다.</p>
      <p>단정밀도 부동소수점수는 가수가 23비트이므로 유효 비트는 24개입니다. 2${sup(24)} = ${big(M.BIG)}을 넘으면 간격이 2이므로 ${big(M.BIG + 1)}은 ${big(M.BIG_NEXT)}으로 저장됩니다. 십진수로 약 7자리의 정밀도입니다. 배정밀도는 약 16자리입니다.</p>
      <p><b>소수는 정확하지 않습니다.</b> 이진수로 0.1은 십진수의 1/3처럼 끝없이 반복됩니다(${c('0.000110011001…')}). 부동소수점수는 나타낼 수 있는 가장 가까운 값을 저장합니다. ${M.TENTH.toPrecision(12)}…입니다. 그래서 배정밀도에서 0.1 + 0.2는 ${M.SUM}가 되고, 코드에서 부동소수점수는 ${c('==')}가 아니라 허용 오차로 비교해야 하며, 돈은 정수 센트 단위로 세는 것입니다.</p>`,
    cam: { target: [ST.gaps - 0.4, 0.6, 0], az: 0, el: 8, dist: 46 }, lit: 'asked', look: {}, scene: 'gaps',
    fig: "부동소수점수가 담을 수 있는 값",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  byte0: { text: `1바이트: 비트 여덟 개, 패턴 ${M.SPAN}가지. 자릿값은 ${M.WEIGHTS.join(', ')}입니다.`, facts: () => [['bits', M.bin(M.BYTE)], ['patterns', M.SPAN]] },
  readings: { text: "같은 비트를 세 가지로 읽습니다. 어느 쪽인지는 그 비트를 쓰는 명령어가 정합니다.", facts: () => M.READINGS.map(([a, b]) => [a, b]) },
  placebits: { text: "1인 비트는 각자 자릿값을 더하고, 0인 비트는 아무것도 더하지 않습니다.", facts: () => [['bits', M.bin(M.PLACE)], ["1인 비트의 자릿값", M.PLACE_TERMS.join(' + ')]] },
  sum: { text: "0부터 256까지의 눈금 위에 표시한 합계.", facts: s => [["지금까지", M.placeAt(at(s, 'place')).sum], ["비트 여덟 개 모두", M.PLACE]] },
  nibbles: { text: "비트 네 개에는 16가지 패턴이 있고, 이는 16진수 한 자리입니다.", facts: () => M.NIBBLES.map((n, h) => [h ? "하위 니블" : "상위 니블", `${M.bitsOf(n, 4).join('')} = ${n}`]) },
  hexdigits: { text: "16진수 숫자 0–9와 A–F(10–15): 1바이트에 두 개.", facts: () => [['byte', M.hex(M.PLACE)], ['decimal', `${M.NIBBLES[0]} × 16 + ${M.NIBBLES[1]} = ${M.PLACE}`]] },
  addends: { text: "더할 두 수.", facts: () => [['A', `${M.bin(A.a)} = ${A.a}`], ['B', `${M.bin(A.b)} = ${A.b}`]] },
  carries: { text: "합이 2나 3이 되는 열은 아래 비트를 쓰고 올림수 1을 다음 열로 보냅니다.", facts: s => [["끝난 열", Math.min(M.addAt(at(s, 'add')).k, M.N)], ["1인 올림수", M.ADD_C.slice(1).filter(Boolean).length]] },
  sumrow: { text: "오른쪽부터 열마다 쓴 합.", facts: () => [['sum', `${M.bin(A.sum)} = ${A.sum}`]] },
  wheel: { text: `8비트의 패턴 ${M.SPAN}개 모두. 더하면 시계 방향으로 움직이고, ${M.SPAN - 1} 다음은 0입니다.`, facts: () => [['range', `0에서 ${M.SPAN - 1}`]] },
  pointer: { text: `${W.a} + ${W.b}: 가리킴이 ${M.SPAN - 1}을 지나 ${W.kept}에 멈춥니다.`, facts: s => [['now', M.wrapAt(at(s, 'wrap')).v], ["실제 합", W.true], ['kept', `${W.true} mod ${M.SPAN} = ${W.kept}`]] },
  word8: { text: "레지스터는 8비트를 남깁니다. 아홉째 비트인 올림수 출력은 사라집니다(또는 플래그에 남습니다).", facts: s => { const w = M.wrapAt(at(s, 'wrap')); return [['bits', M.bin(w.v)], ["올림수 출력", w.passed ? 1 : 0]]; } },
  swheel: { text: `같은 패턴을 2의 보수로 읽은 것: ${minus(M.RANGE[0])}부터 ${M.RANGE[1]}까지. 음수는 모두 최상위 비트가 1입니다.`, facts: () => [['range', `${minus(M.RANGE[0])} to ${M.RANGE[1]}`], ['−1', M.bin(255)]] },
  negate: { text: "부호 바꾸기: 모든 비트를 뒤집고 1을 더합니다.", facts: () => [['42', M.bin(M.NEG)], ['inverted', M.bin(M.NEG_INV)], ['−42', `${M.bin(M.NEG_OUT)} (${M.hex(M.NEG_OUT)})`]] },
  owheel: { text: `부호 있는 오버플로는 ${M.RANGE[1]}과 ${minus(M.RANGE[0])} 사이의 선을 넘는 것입니다. −1에서 0으로 넘어가는 것은 괜찮습니다.`, facts: () => [["오버플로가 일어나는 경우", "부호가 같은 피연산자, 부호가 다른 결과"]] },
  opointer: { text: `${O.a} + ${O.b}: 실제 합 ${O.true}은 들어가지 않고, 비트는 ${minus(O.read)}으로 읽힙니다.`, facts: s => [['now', minus(M.signed(M.sovfAt(at(s, 'sovf')).v))], ['bits', M.bin(O.kept)]] },
  shl: { text: "k만큼 왼쪽 시프트: 2ᵏ를 곱하고 오른쪽에 0을 채웁니다.", facts: () => [['before', `${M.bin(M.SHL.x)} = ${M.SHL.x}`], ['after', `${M.bin(M.SHL.out)} = ${M.SHL.out}`]] },
  sra: { text: "산술 오른쪽 시프트: 부호 비트가 복사되어 들어오므로 음수는 음수로 남습니다.", facts: () => [['before', `${M.bin(M.SRA.x)} = −${M.NEG}`], ['after', `${M.bin(M.SRA.out)} = ${minus(M.signed(M.SRA.out))}`], ["대신 논리 시프트", `${M.bin(M.SRL.out)} = ${M.SRL.out}`]] },
  fields: { text: "단정밀도: 부호 비트 1개, 지수 비트 8개, 가수 비트 23개.", facts: () => [['bits', M.hex(M.FLT_BITS, 8)], ['value', minus(M.FLT)]] },
  decode: { text: `값 = (−1)^s × 1.f × 2^(지수 − ${M.F.bias}).`, facts: () => [['sign', M.FLT_S], ['exponent', `${M.FLT_E} − ${M.F.bias} = ${M.FLT_POW}`], ['significand', M.FLT_SIG]] },
  line: { text: `가수가 ${M.TOY.frac}비트인 장난감 부동소수점수의 모든 값: 간격은 2의 거듭제곱마다 두 배가 됩니다.`, facts: () => M.TOY.e.map(e => [`${2 ** e} to ${2 ** (e + 1)}`, `gap ${M.GAP(e)}`]) },
  asked: { text: "요청한 값과 형식이 담을 수 있는 가장 가까운 값.", facts: s => { const x = M.gapsAt(at(s, 'gaps')).x; const r = M.TOY_VALS.reduce((b, c) => Math.abs(c - x) < Math.abs(b - x) ? c : b); return [['asked', x.toFixed(3)], ['stored', r], ['error', Math.abs(r - x).toFixed(3)]]; } },
};
