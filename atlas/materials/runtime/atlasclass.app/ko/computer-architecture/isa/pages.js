// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every encoding, address and register value comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const pre = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const h4 = x => M.hex(x, 4);
const fieldRow = fs => fs.map(([n, w, v]) => `${n} ${c(M.bits(v, w))}`).join(' · ');

export const PAGES = [
  {
    kicker: "4장", title: "명령어 집합", sub: "프로세서의 어휘, RISC-V",
    body: `
      <p class="lede">프로세서는 짧은 명령 목록을 이해합니다. 이 레지스터들을 더해라, 이 워드를 불러와라, 저기로 점프해라 같은 것입니다. 이 목록과 각 명령을 비트로 쓰는 규칙을 합쳐 <b>명령어 집합 구조</b>(ISA)라고 합니다.</p>
      <p>ISA는 소프트웨어와 하드웨어 사이의 약속입니다. 컴파일러는 ${c(M.C_LINE)}을(를) 명령어로 바꾸고, 어셈블러는 각 명령어를 32비트 수로 바꿉니다. ISA를 구현한 프로세서라면 빠르든 느리든 그 수를 똑같이 실행합니다.</p>
      <p>그림은 문장 하나를 따라 내려갑니다. 레지스터 ${c('x6')}에 ${c('b')}, ${c('x7')}에 ${c('c')}, ${c('x5')}에 ${c('a')}이(가) 있을 때 컴파일러는 ${c(M.ASM_LINE)}을(를) 만들고, 어셈블러는 이를 ${c(M.hex(M.ADD_W))}(으)로 인코딩합니다.</p>
      <p>이 책은 2010년 UC Berkeley에서 시작된 개방형 ISA인 <b>RISC-V</b>(“리스크 파이브”)를 씁니다. 지금은 마이크로컨트롤러부터 데이터 센터 칩까지 쓰입니다. 누구나 라이선스 없이 만들 수 있고, 기본 명령어 집합이 작아서 통째로 익힐 수 있습니다. 이 장은 32비트 기본 정수 집합인 RV32I의 대부분을 다룹니다. 이 개념은 Arm과 x86에도 그대로 적용됩니다.</p>`,
    cam: { target: [ST.compile, 0.6, 0], az: 0, el: 6, dist: 34 }, lit: 'asmline', look: {}, scene: 'compile',
    fig: "문장 하나를 컴파일하기",
  },
  {
    kicker: '4.1', title: "저장 프로그램", sub: "명령어는 메모리에 있는 데이터입니다",
    body: `
      <p class="lede">모든 현대 컴퓨터의 바탕이 되는 생각입니다. 프로그램은 데이터와 같은 메모리에 수로 저장됩니다. 다른 프로그램을 실행하려면 다른 수를 불러오면 됩니다.</p>
      <p>특별한 레지스터인 <b>프로그램 카운터</b>(PC)가 다음 명령어의 주소를 가지고 있습니다. 프로세서는 한 사이클을 끝없이 되풀이합니다.</p>
      <ol><li>PC에 있는 주소의 32비트 워드를 <b>인출</b>(fetch)합니다.</li><li>그것을 <b>해독</b>(decode)합니다. 어떤 연산인지, 어떤 레지스터인지 알아냅니다.</li><li>그것을 <b>실행</b>(execute)합니다.</li><li>PC에 4를 더합니다(명령어 하나는 4바이트). 단, 명령어가 PC를 직접 정하는 분기나 점프였다면 더하지 않습니다.</li></ol>
      <p>그림의 명령어 4개는 연속된 워드 주소에 놓여 있습니다.</p>
      ${tbl(['address', 'instruction', "기계어"], M.FETCH.map(([a, i], k) => [c(a), c(i), c(M.hex(M.FETCH_W[k]))]))}
      <p>그 워드들이 코드라는 표시는 어디에도 없습니다. PC가 프로그램의 데이터를 가리키면 프로세서는 그 데이터를 명령어로 해독하고 맙니다. 운영 체제가 메모리 페이지에 실행 가능 여부를 표시하는 것은 공격자가 바로 이 점을 이용하지 못하게 하기 위해서입니다.</p>`,
    cam: { target: [ST.fetch, 1.4, 0], az: 0, el: 6, dist: 38 }, lit: 'pc', look: {}, scene: 'fetch',
    fig: "메모리에서 인출하기",
  },
  {
    kicker: '4.2', title: "레지스터", sub: "32개와 그것을 쓰는 약속",
    body: `
      <p class="lede">RISC-V에서 산술은 레지스터 사이에서만 일어납니다. 레지스터는 ${c('x0')}부터 ${c('x31')}까지 32개이고, RV32I에서 각각 32비트 너비입니다.</p>
      <p>왜 이렇게 적을까요? 레지스터는 매 사이클 읽히므로 작고 빨라야 하고, 명령어는 32비트 안에 레지스터를 최대 3개까지 지정해야 합니다. 레지스터가 32개이면 이름 하나에 5비트가 듭니다. 들어가지 않는 값은 메모리에 둡니다.</p>
      <p>${c('x0')}은(는) 항상 0을 읽고 쓰기는 무시합니다. 이 레지스터 하나 덕분에 많은 명령어를 따로 만들지 않아도 됩니다. 복사는 ${c("addi x5, x6, 0")}, 작은 상수 불러오기는 ${c("addi x5, x0, 42")}입니다.</p>
      <p>하드웨어는 나머지 31개를 똑같이 다루지만, 소프트웨어는 따로 컴파일한 함수끼리 서로 호출할 수 있도록 역할을 약속해 둡니다. 이것이 <b>호출 규약</b>입니다. 어셈블리 코드는 역할 이름을 씁니다.</p>
      ${tbl(['name', 'registers', 'role'], M.ROLE.map(([n, r, idx]) => [c(n), idx.map(i => `x${i}`).join(', ').replace(/x10, x11, x12, x13, x14, x15, x16, x17/, 'x10–x17').replace('x5, x6, x7, x28, x29, x30, x31', 'x5–x7, x28–x31').replace('x8, x9, x18, x19, x20, x21, x22, x23, x24, x25, x26, x27', 'x8, x9, x18–x27'), r]))}`,
    cam: { target: [ST.regs, 0.6, 0], az: 0, el: 6, dist: 54 }, lit: 'rf32', look: {}, scene: 'regs',
    fig: "서른두 개의 레지스터",
  },
  {
    kicker: '4.3', title: "산술 명령어", sub: "레지스터 3개, 또는 레지스터 2개와 상수",
    body: `
      <p class="lede">산술 명령어는 목적지 하나와 원천 둘을 지정합니다. ${c("add rd, rs1, rs2")}은(는) rd = rs1 + rs2를 뜻합니다.</p>
      <p>그림은 ${c('x6')} = ${M.ARITH0.t1}, ${c('x7')} = ${M.ARITH0.t2}에서 시작해 세 개를 실행합니다.</p>
      ${tbl(['instruction', 'effect', 'result'], [[c(M.ARITH[0].line), "x5 = x6 + x7", `x5 = ${M.ARITH_RUN.trace[0].R[5]}`], [c(M.ARITH[1].line), "x28 = x6 − x7", `x28 = ${M.ARITH_RUN.trace[1].R[28]}`], [c(M.ARITH[2].line.replace('-', '−')), "x5 = x5 + (−2)", `x5 = ${M.ARITH_RUN.trace[2].R[5]}`]])}
      <p>마지막은 <b>즉시값</b>(immediate) 명령어입니다. 두 번째 피연산자가 명령어 안에 쓰인 상수입니다. 12비트이므로 ${M.IMM_RANGE[0]}부터 ${M.IMM_RANGE[1]}까지의 값을 가집니다. ${c('subi')}은(는) 없습니다. 음수 상수를 쓴 ${c('addi')}(으)로 해결합니다. 더 큰 상수는 두 단계로 만듭니다. ${c('lui')}(위쪽 20비트를 불러옴)과 그다음 ${c('addi')}입니다. 어셈블러의 ${c('li')}이(가) 이것을 대신해 줍니다.</p>
      <p>같은 방식이 논리 연산과 시프트 연산에도 적용됩니다. ${c('and')}, ${c('or')}, ${c('xor')}, ${c('sll')}, ${c('srl')}, ${c('sra')}, ${c('slt')}에는 각각 즉시값 형태(${c('andi')}, ${c('slli')}, …)가 있습니다. 곱셈과 나눗셈은 M 확장(${c('mul')}, ${c('div')})에 있으며, 거의 모든 RISC-V 프로세서가 이를 포함합니다.</p>`,
    cam: { target: [ST.arith - 0.6, 1.0, 0], az: 0, el: 6, dist: 38 }, lit: 'aralu', look: {}, scene: 'arith',
    fig: "피연산자가 들어가고 결과가 나옵니다",
  },
  {
    kicker: '4.4', title: "메모리: 로드와 저장", sub: "메모리에 접근하는 유일한 명령어",
    body: `
      <p class="lede">RISC-V는 <b>로드-저장</b> 구조입니다. 산술은 레지스터에서만 하고, 레지스터와 메모리 사이에서 데이터를 옮기는 것은 로드와 저장뿐입니다.</p>
      <p>메모리는 바이트가 모인 아주 큰 배열이고, 바이트마다 주소가 있습니다. 32비트 워드는 연속된 4바이트를 차지하므로 ${c('int')} 배열의 원소는 주소가 4씩 떨어져 있습니다. A[<i>i</i>]는 base + 4<i>i</i>에 있습니다.</p>
      <p>로드는 기준 레지스터와 상수 오프셋을 지정합니다. ${c(`lw x9, ${M.LW.imm}(x10)`)}은(는) 주소 x10 + ${M.LW.imm}의 워드를 불러옵니다. 배열이 ${c(h4(M.BASE))}에 있고 그 주소가 x10에 있으면 ${c(h4(M.LW_ADDR))}이(가) 되어 원소 A[${M.LW_INDEX}]를 가리키고, x9는 ${M.LW_VAL}이(가) 됩니다. 저장은 그 반대입니다. ${c("addi x9, x9, 1")} 뒤에 ${c(`sw x9, ${M.SW.imm}(x10)`)}은(는) ${M.STORE_VAL}을(를) A[3]에 씁니다.</p>
      <p>워드의 어느 바이트가 먼저 올까요? RISC-V는 <b>리틀 엔디언</b>입니다. 가장 낮은 자리 바이트가 가장 낮은 주소에 놓입니다. ${c(h4(M.ENDIAN.at))}에 저장된 워드 ${c(M.hex(M.ENDIAN.word))}은(는) ${M.BYTES_LE.map(b => c(b.toString(16).toUpperCase().padStart(2, '0'))).join(' ')}처럼 놓입니다. x86과 대부분의 Arm 시스템도 리틀 엔디언이고, 네트워크 프로토콜은 빅 엔디언으로 보냅니다.</p>
      <p>다른 크기에는 각자의 로드가 있습니다. ${c('lb')}와 ${c('lbu')}(1바이트, 부호 확장 또는 0 확장), ${c('lh')}와 ${c('lhu')}(2바이트), 저장은 ${c('sb')}, ${c('sh')}입니다.</p>`,
    cam: { target: [ST.memory, 0, 0], az: 0, el: 6, dist: 48 }, lit: 'addr', look: {}, scene: 'memory',
    fig: "로드와 저장",
  },
  {
    kicker: '4.5', title: "분기와 반복", sub: "프로그램 카운터 바꾸기",
    body: `
      <p class="lede">판단과 반복은 <b>분기</b>에서 나옵니다. 분기는 두 레지스터를 비교해서 조건이 맞으면 PC를 PC + 4 대신 다른 주소로 정하는 명령어입니다.</p>
      ${tbl(['branch', "점프 조건"], [[c("beq rs1, rs2, L"), "rs1 = rs2"], [c("bne rs1, rs2, L"), "rs1 ≠ rs2"], [c("blt rs1, rs2, L"), "rs1 &lt; rs2 (부호 있음)"], [c("bge rs1, rs2, L"), "rs1 ≥ rs2 (부호 있음)"], [c("bltu, bgeu"), "같은 조건, 부호 없음"]])}
      <p>${c("j L")}은(는) 항상 점프합니다(${c("jal x0, L")}과(와) 같습니다). “초과이면 분기”하는 명령어는 없습니다. ${c('blt')}의 피연산자 순서를 바꾸면 됩니다.</p>
      <p>그림은 ${c(h4(M.BASE))}에 있는 원소 ${M.N_ARR}개짜리 배열(주소는 ${c('a0')}에 있습니다)의 합을 구하는 반복문을 실행합니다.</p>
      ${pre(M.LOOP.map(l => l.line))}
      <p>명령어 ${M.LOOP_STEPS}개를 실행하고 ${c('t1')}에 sum = ${M.LOOP_SUM}을(를) 남깁니다. 한 번 도는 데 명령어 7개가 듭니다. 컴파일러는 이를 줄일 수 있습니다. 예를 들어 ${c("i × 4")}을(를) 매번 다시 계산하지 않고 포인터를 한 칸씩 옮깁니다. 맨 위의 검사는 ${M.N_ARR + 1}번 실행되고, 마지막에는 밖으로 점프합니다.</p>`,
    cam: { target: [ST.loop - 2.6, 0.8, 0], az: 0, el: 6, dist: 58 }, lit: 'loopregs', look: {}, scene: 'loop',
    fig: "배열의 합을 구하는 반복문",
  },
  {
    kicker: '4.6', title: "기계어 코드", sub: "명령어 형식",
    body: `
      <p class="lede">RISC-V 명령어는 모두 32비트이며 여러 필드로 나뉩니다. 정해진 몇 가지 배치, 곧 <b>형식</b>이 모든 명령어를 나타냅니다.</p>
      <ul><li><b>R형</b>(레지스터 3개): ${fieldRow(M.fieldsR(M.ADD_W))}. 이것이 ${c("add x5, x6, x7")} = ${c(M.hex(M.ADD_W))}입니다.</li>
      <li><b>I형</b>(레지스터 1개와 12비트 상수, 로드 포함): ${fieldRow(M.fieldsI(M.ADDI.w))}, 곧 ${c("addi x5, x6, −12")} = ${c(M.hex(M.ADDI.w))}입니다. 상수는 2의 보수로 나타냅니다.</li>
      <li><b>S형</b>(저장): rs1과 rs2가 R형과 같은 자리에 있도록 상수를 rs2 둘레로 나누어 넣습니다. ${c(`sw x9, ${M.SW.imm}(x10)`)} = ${c(M.hex(M.SW.w))}.</li></ul>
      <p><b>opcode</b>(하위 7비트)는 형식과 명령어 계열을 알려 주고, <b>funct3</b>과 <b>funct7</b>은 그 안에서 연산을 고릅니다. ${c('add')}와 ${c('sub')}는 funct7의 한 비트만 다릅니다. B형(분기), U형(${c('lui')}), J형(${c('jal')})도 같은 방식으로 상수의 비트를 섞어 넣습니다.</p>
      <p>왜 이렇게 신경 쓸까요? 레지스터 필드가 모든 형식에서 같은 자리에 있으면, 하드웨어는 명령어가 무엇인지 알아내기 전에 레지스터부터 읽기 시작할 수 있습니다. 또 모든 상수의 부호 비트는 항상 31번 비트입니다. 규칙성이 곧 속도입니다.</p>`,
    cam: { target: [ST.encode + 0.2, 0.4, 0], az: 0, el: 6, dist: 48 }, lit: 'rtype', look: {}, scene: 'encode',
    fig: "세 가지 규격",
  },
  {
    kicker: '4.7', title: "함수 호출과 스택", sub: "jal, ret, 레지스터 저장",
    body: `
      <p class="lede">함수를 호출하려면 함수로 점프했다가 나중에 돌아와야 합니다. ${c("jal ra, square")}이(가) 앞부분을 맡습니다. 다음 명령어의 주소(PC + 4)를 ${c('ra')}에 저장하고 점프합니다.</p>
      <p>함수는 ${c("jalr x0, 0(ra)")}로 돌아오며, 이를 ${c('ret')}라고 씁니다. ${c('ra')}에 있는 주소로 점프합니다. 인수는 ${c('a0')}–${c('a7')}에 넣고 결과는 ${c('a0')}로 돌려받습니다. 그림은 ${M.ARG}을(를) 제곱합니다. ${c('a0')}에 ${M.ARG}이(가) 들어가고 ${M.RET}이(가) 되어 나옵니다.</p>
      <p>다른 함수를 부르는 함수는 ${c('ra')}을(를) 덮어쓰므로, 먼저 메모리의 <b>스택</b>에 저장해야 합니다. 스택은 높은 주소에서 아래로 자라고, ${c('sp')}이(가) 맨 위를 가리킵니다. 함수는 ${c('sp')}에서 뺄셈을 해서(${M.FRAME}바이트, ${c('sp')}을(를) 16의 배수로 유지) <b>프레임</b>을 만들고, 보관할 값을 저장했다가 돌아오기 전에 모두 되돌려 놓습니다.</p>
      ${pre(M.CALL.map(c0 => c0[0]))}
      <p>(이 ${c('square')}는 다른 함수를 부르지 않으므로 ${c('ra')}을(를) 저장할 필요가 없습니다. 하지만 다른 함수를 부르는 함수는 반드시 저장해야 하므로 보여 줍니다.) 같은 프레임에 저장된 ${c('s')} 레지스터와 지역 변수도 들어갑니다. 호출마다 자기 프레임이 있으므로 재귀가 그대로 동작합니다.</p>`,
    cam: { target: [ST.call - 1.8, 0.6, 0], az: 0, el: 6, dist: 58 }, lit: 'stack', look: {}, scene: 'call',
    fig: "호출, 프레임, 반환",
  },
  {
    kicker: '4.8', title: "RISC와 CISC", sub: "명령어 집합을 설계하는 두 가지 방법",
    body: `
      <p class="lede">RISC-V는 <b>RISC</b>(축약 명령어 집합 컴퓨터)입니다. 길이가 같은 단순한 명령어를 쓰고, 산술은 레지스터끼리만 합니다. 대부분의 PC에 있는 x86은 <b>CISC</b>(복합 명령어 집합 컴퓨터)입니다.</p>
      ${tbl(['', "RISC (RISC-V, Arm)", "CISC (x86)"], [["명령어 길이", `고정: ${M.RV_LEN}바이트`, `1~${M.X86_MAX}바이트`], ["메모리 피연산자", "로드와 저장만", "대부분의 명령어가 메모리를 쓸 수 있음"], ['registers', "범용 31개 + 0 레지스터", "범용 16개 (x86-64)"], ['decoding', "단순하고 병렬적", "각 명령어가 어디서 끝나는지 찾아야 함"]])}
      <p>그림은 x86 명령어 4개를 이어 붙여 보여 줍니다. 각 명령어의 길이(바이트)는 다음과 같습니다: ${M.X86.map(([a, h]) => `${c(a)}: ${h.split(' ').length} (${c(h)})`).join(', ')}. 해독기는 이 명령어의 길이를 알아내기 전에는 다음 명령어가 어디서 시작하는지 알 수 없습니다. RISC-V의 워드는 언제나 4바이트마다 시작합니다.</p>
      <p>메모리가 부족하고 코드를 손으로 짜던 시절에는 CISC가 합리적이었습니다. 코드가 촘촘하고 명령어가 강력했습니다. 오늘날 x86 프로세서는 내부에서 명령어를 RISC와 비슷한 단순한 연산으로 바꾸므로, 차이는 대부분 해독기에 있습니다. RISC-V에는 코드를 촘촘하게 만드는 2바이트 명령어의 선택적 압축 확장도 있지만, 길이는 여전히 두 가지뿐입니다.</p>`,
    cam: { target: [ST.cisc, 0.6, 0], az: 0, el: 6, dist: 46 }, lit: 'x86bytes', look: {}, scene: 'cisc',
    fig: "고정 길이와 가변 길이",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  csrc: { text: "고급 언어의 문장 하나.", facts: () => [['C', M.C_LINE]] },
  asmline: { text: "컴파일러의 출력: RISC-V 명령어 하나.", facts: () => [['assembly', M.ASM_LINE]] },
  mcode: { text: "어셈블러의 출력: 32비트 워드.", facts: () => [['hex', M.hex(M.ADD_W)]] },
  imem: { text: "명령어는 메모리에 4바이트 간격으로 놓인 워드입니다.", facts: s => { const k = M.fetchAt(at(s, 'fetch')).k; return [['address', M.FETCH[k][0]], ['word', M.hex(M.FETCH_W[k])]]; } },
  pc: { text: "PC에는 지금 인출하는 명령어의 주소가 들어 있고, 보통 4씩 늘어납니다.", facts: s => [['PC', M.FETCH[M.fetchAt(at(s, 'fetch')).k][0]]] },
  cpu: { text: "인출, 해독, 실행, PC 갱신을 끝없이 되풀이합니다.", facts: s => [['executing', M.FETCH[M.fetchAt(at(s, 'fetch')).k][1]]] },
  rf32: { text: "레지스터 32개, x0은 항상 0. 이름은 호출 규약에 따릅니다.", facts: s => { const r = M.ROLE[M.regsAt(at(s, 'regs')).k]; return [['group', r[0]], ['role', r[1]]]; } },
  arregs: { text: "명령어가 읽고 쓰는 레지스터.", facts: s => { const k = M.arithAt(at(s, 'arith')).k, R = M.ARITH_RUN.trace[k].R; return [['x5', R[5]], ['x6', R[6]], ['x7', R[7]], ['x28', R[28]]]; } },
  aralu: { text: "ALU가 연산을 합니다.", facts: s => [['instruction', M.ARITH[M.arithAt(at(s, 'arith')).k].line]] },
  dmem: { text: "배열의 워드, 4바이트 간격(가상의 값).", facts: () => M.ARR.map((v, i) => [`A[${i}]의 주소 ${h4(M.BASE + 4 * i)}`, v]) },
  base: { text: "로드나 저장은 기준 레지스터에 상수 오프셋을 더합니다.", facts: () => [["기준 x10", h4(M.BASE)], ["로드 오프셋", M.LW.imm], ["저장 오프셋", M.SW.imm]] },
  addr: { text: "유효 주소: 기준 + 오프셋.", facts: () => [['load', `${h4(M.BASE)} + ${M.LW.imm} = ${h4(M.LW_ADDR)}`], ['store', `${h4(M.BASE)} + ${M.SW.imm} = ${h4(M.BASE + M.SW.imm)}`]] },
  endian: { text: "리틀 엔디언: 가장 낮은 자리 바이트가 먼저.", facts: () => M.BYTES_LE.map((b, i) => [h4(M.ENDIAN.at + i), b.toString(16).toUpperCase().padStart(2, '0')]) },
  loopregs: { text: "각 명령어 뒤의 반복문 레지스터.", facts: s => { const R = M.loopAt(at(s, 'loop')).step.R; return [["i (t0)", R[5]], ["sum (t1)", R[6]]]; } },
  array4: { text: "합을 구하는 배열(가상의 값).", facts: () => [['values', M.ARR.join(', ')], ['sum', M.LOOP_SUM]] },
  rtype: { text: "R형: funct7, rs2, rs1, funct3, rd, opcode.", facts: () => M.fieldsR(M.ADD_W).map(([n, w, v]) => [n, M.bits(v, w)]) },
  itype: { text: "I형: 12비트 2의 보수 상수가 funct7과 rs2를 대신합니다.", facts: () => M.fieldsI(M.ADDI.w).map(([n, w, v]) => [n, M.bits(v, w)]) },
  stype: { text: "S형: rs1과 rs2가 제자리에 있도록 상수를 나눕니다.", facts: () => M.fieldsS(M.SW.w).map(([n, w, v]) => [n, M.bits(v, w)]) },
  stack: { text: "스택은 아래로 자랍니다. 프레임에는 저장된 레지스터와 지역 변수가 들어 있습니다.", facts: s => { const c0 = M.callAt(at(s, 'call')); return [['sp', M.hex(c0.sp)], ["ra 저장됨", c0.saved ? 'yes' : 'no']]; } },
  sp: { text: `sp는 프레임을 만들려고 ${M.FRAME}바이트 내려가고, 프레임을 풀려고 다시 올라갑니다.`, facts: s => [['sp', M.hex(M.callAt(at(s, 'call')).sp)]] },
  callregs: { text: "ra에는 반환 주소, a0에는 인수와 그다음 결과가 들어 있습니다.", facts: s => [['ra', M.hex(M.RA)], ['a0', M.callAt(at(s, 'call')).a0]] },
  rvbytes: { text: "RISC-V: 모든 명령어가 4바이트이고 정렬되어 있습니다.", facts: () => [['length', `${M.RV_LEN} bytes`]] },
  x86bytes: { text: `x86: 명령어가 1~${M.X86_MAX}바이트.`, facts: () => M.X86.map(([a, h]) => [a, `${h.split(' ').length} B: ${h}`]) },
};
