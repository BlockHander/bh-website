// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program, value and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const num = v => v === null || v === undefined ? '' : (v < 0 ? '−' : '') + Math.abs(v);
// a listing on the page: the reference sheet's pseudocode, with chosen lines in red or blue
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const list = xs => xs.length < 3 ? xs.join(' and ') : `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`;
const T = M.TICKET;
const avgTable = `<table class="data"><tr><th>입력</th><th>반복 후 total</th><th>표시</th></tr>${M.AVG_SETS.map((s, j) => `<tr><td>${s.map(num).join(', ')}</td><td>${num(M.avgTrace(s).at(-1).total)}</td><td>${num(M.AVG_OUT[j])}</td></tr>`).join('')}</table>`;
const testTable = `<table class="data"><tr><th>age (입력)</th><th>예상</th><th>실제</th><th></th></tr>${M.TEST_ROWS.map(r => `<tr><td>${r.age}</td><td>$${r.want}</td><td>$${r.got}</td><td>${r.ok ? 'pass' : "<b>실패</b>"}</td></tr>`).join('')}</table>`;
// the hand trace of findMax as written: one row per element
const maxRows = M.MAX_TR[0].filter(s => s.line === M.MAX_DEBUG);
const traceTable = `<table class="data"><tr><th>num</th><th>num &gt; max?</th><th>이후의 max</th><th>DISPLAY가 보여 주는 것</th></tr>${maxRows.map((s, j) => `<tr><td>${num(s.num)}</td><td>${M.MAX_IN[j] > (j ? maxRows[j - 1].max : 0) ? 'true' : 'false'}</td><td>${num(s.max)}</td><td>${num(s.out.at(-1))}</td></tr>`).join('')}</table>`;
const [L0, L1, L2] = M.LANE_TR;

export const PAGES = [
  {
    kicker: "1장", title: "창의적 개발", sub: "협업, 설계, 디버깅",
    body: `
      <p class="lede">프로그램은 한 번에 쓰이지 않습니다. 조사하고, 설계하고, 대략 만들고, 테스트하고, 다시 살펴보기를 사용자에게 필요한 일을 해낼 때까지 몇 바퀴고 되풀이합니다.</p>
      <p>그림은 흔한 개발 과정 하나를 실행합니다. <b>${list(M.PHASES)}</b>입니다. 빨간 공이 지금 하고 있는 작업이며, 각 단계에서 팀을 앞선 단계로 돌려보낼 수 있습니다. 한 바퀴를 돌 때마다 프로그램(파랑)이 더 완성됩니다. ${M.LAPS}바퀴를 돌면 버전 ${M.LAPS}이 됩니다.</p>
      <p>과정은 계획한 단계를 따르는 정돈되고 의도적인 방식일 수도 있고, 아이디어를 시도해 보며 잘되는 것을 남기는 탐색적인 방식일 수도 있습니다. 과정은 여러 가지이며, 이 네 단계는 대부분에 공통됩니다.</p>
      <p>이 단원은 AP Computer Science Principles의 빅 아이디어 1인 <b>창의적 개발</b>로, 객관식 시험의 ${M.EXAM.weight}입니다. 함께 일하기(1.1), 프로그램이 무엇을 하며 어떤 입력과 출력을 쓰는지(1.2), 프로그램을 어떻게 설계하고 만들고 문서화하는지(1.3), 오류를 어떻게 찾아 고치는지(1.4)를 다룹니다. 이 단원의 마지막 쪽인 <b>Create 수행 과제</b>의 작업이기도 합니다.</p>
`,
    cam: { target: [ST.loop - 2.2, 0.1, 0], az: -6, el: 6, dist: 33 }, lit: 'artifact', look: {}, scene: 'loop',
    fig: "개발 과정, 한 바퀴씩",
  },
  {
    kicker: '1.1', title: "컴퓨팅 혁신", sub: "그리고 이를 개선하는 관점들",
    body: `
      <p class="lede"><b>컴퓨팅 혁신</b>은 기능에서 프로그램을 필수적인 부분으로 포함합니다.</p>
      <p>자율 주행 자동차처럼 <b>물리적</b>일 수도 있고, 사진 편집 소프트웨어처럼 <b>비물리적 컴퓨팅 소프트웨어</b>일 수도 있으며, 전자 상거래처럼 <b>비물리적 컴퓨팅 개념</b>일 수도 있습니다.</p>
      <p>혁신은 <b>협업</b>을 통해 개선됩니다. 효과적인 협업은 혁신을 설계한 사람들의 다양한 재능과 관점을 반영하는 결과를 낳으며, <b>다양한 관점은 편향을 피하는 데 도움이 됩니다</b>. 구성원이 모두 같은 경험을 공유하는 팀은 그 경험에 맞춰 만들기 쉽기 때문입니다.</p>
      <p>그림은 앱이 처리해야 할 경우를 나열하는 가상의 팀입니다. ${M.PEOPLE[0].name} 혼자서는 ${M.CASES}개 중 ${M.ALONE}개를 생각해 냅니다. 개발자 셋이 함께하면 ${M.TEAM}개를 생각해 냅니다. 나머지는 <b>사용자에게 의견을 구해서</b> 나옵니다. ${M.CASES}개 중 ${M.ALL}개입니다.</p>
      <p>그래서 사용자와의 상담과 소통이 중요합니다. 잠재 사용자에게서 얻은 정보는 개발자가 프로그램의 목적을 다양한 관점에서 이해하고, 이를 온전히 반영한 프로그램을 만드는 데 도움이 됩니다.</p>
`,
    cam: { target: [ST.persp - 0.4, -0.3, 0], az: -8, el: 6, dist: 32 }, lit: 'cases', look: {}, scene: 'persp',
    fig: "관점을 더해 감",
  },
  {
    kicker: '1.1', title: "함께 일하기", sub: "짝 프로그래밍, 온라인 도구, 대인 관계 기술",
    body: `
      <p class="lede">집단은 공통된 협업 모형으로 혁신을 개발합니다. 그중 하나가 <b>짝 프로그래밍</b>입니다.</p>
      <p>프로그래머 두 명이 컴퓨터 한 대를 함께 씁니다. <b>운전자</b>(빨강)는 코드를 입력하고, <b>길잡이</b>(파랑)는 쓰이는 대로 각 줄을 검토하며 실수를 잡고 앞을 내다봅니다. 그림의 중간에서 둘은 역할을 바꿉니다. 역할은 사람이 아니라 키보드를 따라갑니다. 이들이 쓰는 프로그램은 다음 쪽의 것입니다.</p>
      <p><b>온라인 도구</b>는 프로그래머가 같은 방에서 일하든 아니든 아이디어와 문서를 공유하고 그것에 피드백을 줄 수 있게 해 협업을 돕습니다.</p>
      <p>효과적인 팀은 다음을 포함한 <b>대인 관계 기술</b>을 익힙니다.</p>
      <ul><li><b>의사소통</b>: 자신이 무엇을 왜 하는지 분명히 말하고 귀 기울여 듣기.</li>
      <li><b>합의 형성</b>: 팀 전체가 지지할 수 있는 결정에 이르기.</li>
      <li><b>갈등 해결</b>: 팀을 해치지 않고 일에 대한 의견 차이를 풀기.</li>
      <li><b>협상</b>: 구성원마다 원하는 것을 조율해 합의에 이르기.</li></ul>
`,
    cam: { target: [ST.pair, 0.0, 0], az: -10, el: 8, dist: 30 }, lit: 'pair', look: {}, scene: 'pair',
    fig: "운전자와 길잡이",
  },
  {
    kicker: '1.2', title: "프로그램과 코드 조각", sub: "프로그램이 무엇을 하는지, 그리고 어떻게",
    body: `
      <p class="lede"><b>프로그램</b>은 컴퓨터가 실행할 때 특정한 작업을 수행하는 프로그램 문장의 모음입니다. 프로그램을 흔히 <b>소프트웨어</b>라고도 합니다.</p>
      ${pre(M.AVG)}
      <p><b>코드 조각</b>은 프로그램의 일부인 프로그램 문장의 모음입니다. 여기서는 ${M.AVG_SEG[0] + 1}–${M.AVG_SEG[1] + 1}번째 줄의 반복문(그림의 파랑)입니다.</p>
      <p>프로그램은 무엇을 하는지로 <b>대략</b> 설명할 수 있습니다. “사용자가 입력한 수 세 개의 평균을 표시한다.” 또는 무엇을 하는지와 문장들이 그것을 어떻게 하는지로 <b>더 자세히</b> 설명할 수 있습니다. “<code>total</code>을 0으로 하고, 세 번 수를 읽어 <code>n</code>에 넣고 <code>total</code>에 더한 다음, <code>total / 3</code>을 표시한다.”</p>
      <p>프로그램은 <b>여러 입력</b>과 상황에서 작동해야 합니다. 그림은 이를 두 번 실행합니다.</p>
      ${avgTable}
      <p>프로그램의 <b>동작</b>은 실행하는 동안 어떻게 기능하는지로, 흔히 사용자가 어떻게 상호작용하는지로 설명합니다. 사용자가 수 세 개를 입력하면 수 하나가 나타납니다.</p>
      <p>모든 혁신에는 <b>목적</b>이 있습니다. 문제를 해결하거나, 창의적 표현으로 관심사를 추구하는 것입니다. 목적을 이해하는 개발자가 프로그램을 더 잘 개발할 수 있습니다.</p>
`,
    cam: { target: [ST.prog - 0.6, 0.1, 0], az: -6, el: 5, dist: 33 }, lit: 'segment', look: {}, scene: 'prog',
    fig: "프로그램을 입력 두 가지로 실행",
  },
  {
    kicker: '1.2', title: "입력과 출력", sub: "데이터가 들어가고 나오며, 여러 형태로",
    body: `
      <p class="lede"><b>프로그램 입력</b>은 프로그램이 처리하도록 컴퓨터에 보내는 데이터입니다. <b>프로그램 출력</b>은 프로그램이 장치로 보내는 모든 데이터입니다.</p>
      <p>둘 다 여러 형태로 나타납니다. <b>촉각</b>(터치, 진동), <b>청각</b>(말, 소리), <b>시각</b>(카메라 이미지, 화면), <b>텍스트</b>입니다. 그림은 각 형태의 입력을 하나씩 차례로 프로그램에 보내고, 각 형태의 출력을 하나씩 내보냅니다.</p>
      <p>입력은 <b>사용자</b>나 <b>다른 프로그램</b>에서 올 수 있습니다. 오른쪽 아래의 텍스트 출력은 다른 프로그램으로 가며, 그 프로그램에는 입력입니다.</p>
      <p>입력은 대개 프로그램이 내는 출력에 영향을 줍니다. 그리고 출력은 대개 프로그램의 입력 <b>또는 이전 상태</b>, 즉 저장해 둔 값을 바탕으로 합니다. 이 프로그램은 받은 입력의 개수(파랑)를 기억하므로, 화면을 같은 방식으로 터치해도 두 번째에는 다른 출력이 나올 수 있습니다.</p>
      <p>지난 쪽의 평균 프로그램에서는 <code>INPUT()</code>을 세 번 호출한 것이 입력이었고, <code>DISPLAY</code>가 화면으로 출력을 보냈습니다.</p>
`,
    cam: { target: [ST.io, 0, 0], az: -6, el: 5, dist: 36 }, lit: 'data', look: {}, scene: 'io',
    fig: "입력이 들어가고 출력이 나옴",
  },
  {
    kicker: '1.2', title: "사건들", sub: "문장이 촉발될 때 실행됨",
    body: `
      <p class="lede"><b>이벤트</b>는 어떤 동작과 연결되어 프로그램에 입력 데이터를 제공합니다.</p>
      <p>이벤트는 키를 누르거나, 마우스를 클릭하거나, 프로그램을 시작하거나, 실행 흐름에 영향을 주는 그 밖의 정해진 동작이 일어날 때 생성됩니다.</p>
      <p><b>이벤트 기반 프로그래밍</b>에서는 프로그램 문장이 순차적인 제어 흐름이 아니라 촉발될 때 실행됩니다. 위에서부터 한 줄씩 실행되는 것이 아니라, 이벤트마다 그것을 처리하는 프로시저가 실행되고 프로그램은 다음 이벤트를 기다립니다.</p>
      ${pre(M.EV_LINES)}
      <p>시험 참고 자료에는 이벤트 구문이 없으므로, 여기서는 각 핸들러를 프로시저로 쓰고 가상의 환경이 이벤트가 일어날 때 그것을 호출합니다. 그림에서는 프로그램이 시작되고, 버튼이 세 번 클릭되고, 키가 한 번 눌린 뒤, 버튼이 한 번 더 클릭됩니다. 표시되는 값은 ${M.EV_TRACE.at(-1).out.join(', ')}입니다.</p>
      <p><code>count</code>는 프로그램 전체에 속하므로 클릭마다 출력은 그 앞의 이벤트에 따라 달라집니다.</p>
`,
    cam: { target: [ST.events - 0.2, 0.3, 0], az: -6, el: 5, dist: 34 }, lit: 'event', look: {}, scene: 'events',
    fig: "이벤트와 핸들러",
  },
  {
    kicker: '1.3', title: "개발 과정", sub: "반복적과 점진적",
    body: `
      <p class="lede">개발 과정은 정돈되고 의도적일 수도, 탐색적일 수도 있습니다. 과정은 여러 가지이며, 대부분 <b>조사하고 되돌아보기</b>, <b>설계</b>, <b>시제품 제작</b>, <b>테스트</b> 단계를 씁니다.</p>
      <p><b>반복적</b>인 과정은 과정 내내 피드백, 테스트, 되돌아봄을 바탕으로 다듬고 고쳐야 합니다. 앞선 단계로 돌아가야 할 수도 있습니다. 아래 줄에서는 프로그램 전체가 처음부터 대략적으로 있고, 피드백(빨강)을 받을 때마다 되돌려 보내져 모든 부분이 더 완성됩니다.</p>
      <p><b>점진적</b>인 과정은 문제를 더 작은 조각으로 나누고, 각 조각이 작동하는지 확인한 뒤에 전체에 더합니다. 위 줄에서는 조각을 한 번에 하나씩 만들고 테스트하며, 테스트를 통과해야 전체에 합류합니다.</p>
      <p>둘은 반대가 아닙니다. 대부분의 팀은 둘 다 합니다. 조각별로 만들고, 피드백이 오는 대로 각 조각과 전체를 고칩니다.</p>
`,
    cam: { target: [ST.process - 0.2, 0, 0], az: -6, el: 5, dist: 34 }, lit: 'incremental', look: {}, scene: 'process',
    fig: "점진적이고 반복적",
  },
  {
    kicker: '1.3', title: "조사와 설계", sub: "요구 사항, 명세, 스토리보드, 모듈",
    body: `
      <p class="lede">프로그램의 설계는 <b>요구 사항</b>을 정하기 위한 <b>조사</b>에서 시작합니다.</p>
      <p>조사는 프로그램의 제약과 이를 쓸 사람들의 우려와 관심사를 파악합니다. ${list(M.INVESTIGATE.map(s => `<b>${s}</b>`))}으로 할 수 있습니다.</p>
      <p><b>프로그램 요구 사항</b>은 프로그램이 어떻게 기능하는지를 설명하며, 프로그램이 제공해야 할 사용자 상호작용에 대한 설명을 포함할 수 있습니다. 프로그램의 <b>명세</b>는 그 요구 사항을 정의합니다. 도서관 스터디룸을 예약하는 가상의 앱을 예로 들면 ${M.REQS.map((r, j) => `(${j + 1}) ${r.toLowerCase().replace(/\.$/, '')}`).join('; ')}입니다.</p>
      <p><b>설계 단계</b>는 명세를 어떻게 이룰지 개략적으로 정합니다. 다음이 포함될 수 있습니다.</p>
      <ul>${M.DESIGN.map(d => `<li>${d}</li>`).join('')}</ul>
      <p>그림은 그중 둘을 그립니다. 단계마다 화면 하나씩, 사용자의 탭으로 화면에서 화면으로 넘어가는 인터페이스의 <b>스토리보드</b>와, 요구 사항마다 하나씩 <b>모듈</b>로 나눈 프로그램입니다.</p>
`,
    cam: { target: [ST.design - 1.1, 0.4, 0], az: -6, el: 5, dist: 36 }, lit: 'storyboard', look: {}, scene: 'design',
    fig: "조사에서 설계로",
  },
  {
    kicker: '1.3', title: "문서화", sub: "그리고 다른 사람의 코드 밝히기",
    body: `
      <p class="lede"><b>프로그램 문서화</b>는 코드 조각, 이벤트, 프로시저, 프로그램의 기능과 그것을 어떻게 개발했는지를 글로 설명한 것입니다.</p>
      <p><b>주석</b>은 사람이 읽도록 프로그램에 써 넣는 문서화의 한 형태이며, 프로그램의 실행 방식에는 영향을 주지 않습니다. 모든 프로그래밍 환경이 주석을 지원하는 것은 아니고 시험 참고 자료에도 주석이 없으므로, 그림에서는 각 프로시저의 문서화를 그 옆에 둡니다.</p>
      ${pre(M.DOC_LINES, { b: [M.DOC_ACK[0], M.DOC_ACK[0] + 1, M.DOC_ACK[0] + 2, M.DOC_ACK[0] + 3] })}
      <p><code>average([${M.DOC_EX.join(', ')}])</code>은 ${M.average(M.DOC_EX)}을 반환합니다. 문서화는 <b>개발 내내</b> 작성하므로, <code>average</code>의 카드는 코드와 함께 늘어납니다. 다음 읽는 사람(나중의 자신일 때가 많습니다)이 각 부분이 무엇을 위한 것인지 알 수 있으므로, 혼자서든 팀으로든 올바른 프로그램을 개발하고 유지하는 데 도움이 됩니다.</p>
      <p>공동으로 개발했거나 다른 출처에서 가져온 코드 조각은 반드시 <b>밝혀야</b> 합니다. 밝히는 글은 프로그램 문서화에 넣을 수 있으며, <b>출처 또는 원저자의 이름</b>이 들어가야 합니다. 그림에서 <code>isEven</code>(파랑)은 다른 출처에서 온 것이며, 카드에 그렇게 적혀 있습니다.</p>
`,
    cam: { target: [ST.docs - 0.6, 0.6, 0], az: -6, el: 5, dist: 34 }, lit: 'docs', look: {}, scene: 'docs',
    fig: "문서화와 출처 표시",
  },
  {
    kicker: '1.4', title: "구문 오류, 런타임 오류, 논리 오류", sub: "각각 언제 드러나는가",
    body: `
      <p class="lede">프로그램 세 개가 있고, 각각 <code>[${M.SCORES.join(', ')}]</code>의 모든 점수를 표시하려는 것이지만 각각 오류가 하나씩 있습니다.</p>
      <p><b>구문 오류</b>는 프로그래밍 언어의 규칙을 따르지 않은 프로그램의 실수입니다. 첫 번째 프로그램은 ${M.LANES[0].bad + 1}번째 줄에 닫는 괄호가 빠져 있습니다. 프로그램이 전혀 실행되지 않습니다. 어떤 줄도 실행되지 않고 아무것도 표시되지 않습니다.</p>
      <p><b>런타임 오류</b>는 프로그램이 실행되는 중에 일어나는 실수입니다. 프로그래밍 언어마다 자신의 런타임 오류를 정의합니다. 두 번째 프로그램은 표시하기 전에 <code>i</code>에 1을 더하므로 ${L1.out.join(' and ')}을(를) 표시한 다음 <code>scores[${M.SCORES.length + 1}]</code>을 요청합니다. 참조 시트에서 1보다 작거나 리스트의 길이보다 큰 인덱스는 오류이며, 프로그램은 종료됩니다.</p>
      <p><b>논리 오류</b>는 알고리즘이나 프로그램이 잘못되거나 예상치 못하게 동작하게 만드는 실수입니다. 세 번째 프로그램은 한 번 덜 반복합니다. 멈추게 하는 것은 아무것도 없습니다. 끝까지 실행되지만 점수 ${M.SCORES.length}개 중 ${L2.out.length}개만 표시합니다. 출력을 기대한 출력과 비교해야만 오류가 드러납니다.</p>
      ${pre(M.LANES[2].lines, { r: [M.LANES[2].bad] })}
      <p>고치면 3번째 줄은 <code>REPEAT LENGTH(scores) TIMES</code>입니다.</p>`,
    cam: { target: [ST.errors - 0.3, 0.2, 0], az: -4, el: 4, dist: 40 }, lit: 'runtime', look: {}, scene: 'errors',
    fig: "오류 세 가지",
  },
  {
    kicker: '1.4', title: "오버플로 오류", sub: "범위를 벗어난 수",
    body: `
      <p class="lede"><b>오버플로 오류</b>는 컴퓨터가 정해진 값의 범위를 벗어난 수를 다루려 할 때 일어납니다.</p>
      <p>많은 프로그래밍 언어는 정수를 정해진 비트 수로 저장하며, 그래서 값의 범위가 제한됩니다. 정수를 ${M.BITS}비트로 저장하는 가상의 언어를 생각해 봅시다. 담을 수 있는 가장 큰 수는 ${M.bits(M.BIG)}이며, 이는 ${M.BIG}입니다.</p>
      <p>그림은 ${M.OV_FROM}부터 하나씩 셉니다. 한 단계마다 바뀌는 비트가 뒤집힙니다. ${M.BIG}에서 1을 더하면 다섯 번째 비트가 필요한데(${M.BIG + 1}은 ${(M.BIG + 1).toString(2)}입니다), 저장 공간에는 ${M.BITS}개뿐이므로 오버플로가 됩니다. 그다음에 어떻게 되는지는 언어에 따라 다릅니다. 어떤 언어는 오류와 함께 멈추고, 어떤 언어는 들어가는 비트만 남기고 틀린 값으로 계속합니다(여기서는 0).</p>
      <p>실제 언어는 더 많은 비트를 쓰므로 한계가 훨씬 크지만, 그래도 한계입니다. 시험 참고 자료의 언어는 다릅니다. 거기서는 정수의 크기가 컴퓨터의 메모리로만 제한됩니다.</p>
`,
    cam: { target: [ST.overflow - 1.0, 0.2, 0], az: -10, el: 8, dist: 24 }, lit: 'overflow', look: {}, scene: 'overflow',
    fig: "4비트 저장 공간의 오버플로",
  },
  {
    kicker: '1.4', title: "테스트", sub: "정해진 입력과 예상 출력",
    body: `
      <p class="lede"><b>테스트</b>는 정해진 입력을 사용해 알고리즘이나 프로그램이 기대한 결과를 내는지 확인하는 일입니다. 프로그래머는 그 결과를 바탕으로 프로그램을 수정합니다.</p>
      <p>가상의 극장의 <b>요구 사항</b>은 이렇습니다. ${T.child}세 미만이거나 ${T.senior}세 이상이면 표 값은 $${T.low}이고, 나머지 사람은 $${T.full}입니다. 테스터가 어떤 입력을 시도하고 각 입력에서 무엇을 기대해야 하는지는 요구 사항이 알려 줍니다.</p>
      ${pre(M.PRICE_LINES, { r: [M.PRICE_BAD] })}
      <p>좋은 테스트 입력은 <b>서로 다른 기대 결과</b>를 보여 주고, 실수가 몰리는 입력 데이터의 <b>극단값(최솟값과 최댓값) 또는 그 바로 바깥</b>에 놓입니다. 여기서는 한쪽 경계의 양옆인 ${T.child - 1}와 ${T.child}, 다른 쪽 경계의 양옆인 ${T.senior - 1}과 ${T.senior}, 그리고 가장 작은 나이인 0입니다.</p>
      ${testTable}
      <p>${M.FAILS.join(', ')}에서의 테스트가 실패합니다. 코드에는 <code>age ≥ ${T.senior - 1}</code>라고 되어 있는데 요구 사항은 <code>age ≥ ${T.senior}</code>를 뜻하며, 이는 논리 오류입니다. 40세처럼 흔한 나이로 테스트했다면 이 오류를 결코 찾지 못했을 것입니다.</p>`,
    cam: { target: [ST.testing - 0.6, 0.3, 0], az: -5, el: 5, dist: 34 }, lit: 'tests', look: {}, scene: 'testing',
    fig: "price(age)의 테스트 케이스",
  },
  {
    kicker: '1.4', title: "오류 찾고 고치기", sub: "추적, 시각화, 디버깅, 출력",
    body: `
      <p class="lede">오류를 찾아 고치는 효과적인 방법은 <b>테스트 케이스</b>, <b>손으로 추적하기</b>, <b>시각화</b>, <b>디버거</b>, <b>출력문 추가하기</b>입니다.</p>
      <p><code>findMax</code>는 리스트에서 가장 큰 수를 반환해야 합니다. <code>[${M.MAX_IN.join(', ')}]</code>로 테스트하면 ${num(M.MAX_WANT)}이 아니라 ${num(M.MAX_RET[0])}을 반환합니다. 이유를 보려고 프로그래머가 반복문 안에 <code>DISPLAY(max)</code>(파란색)를 추가합니다. 출력문을 하나 더 넣은 것입니다.</p>
      ${pre(M.MAX_LINES, { r: [M.MAX_BAD], b: [M.MAX_DEBUG] })}
      <p>요소마다 한 행씩 <b>손으로 추적</b>해 봅니다.</p>
      ${traceTable}
      <p><code>max</code>는 변하지 않습니다. 0보다 큰 요소가 없기 때문입니다. <b>디버거</b>도 프로그램을 멈추고 변수를 보여 주어 같은 것을 알려 줍니다(그림의 칸들은 프로그램 상태의 <b>시각화</b>입니다). 오류는 ${M.MAX_BAD + 1}번째 줄에 있습니다. <code>max</code>가 0에서 시작하는데, 이 값은 모두 음수인 리스트의 어떤 요소보다도 큽니다.</p>
      <p>고치는 방법은 <code>${esc(M.MAX_FIX.trim())}</code>입니다. 리스트의 한 요소에서 시작하는 것입니다. 다시 실행하면 추가한 출력이 ${M.MAX_TR[1].at(-1).out.map(num).join(', ')}을 보여 주고, 반환값은 ${num(M.MAX_RET[1])}입니다. 그런 다음 추가했던 <code>DISPLAY</code>를 지웁니다.</p>`,
    cam: { target: [ST.debug - 1.4, 0.4, 0], az: -5, el: 5, dist: 35 }, lit: 'maxout', look: {}, scene: 'debug',
    fig: "findMax 디버깅",
  },
  {
    kicker: '1.1–1.4', title: "Create 수행 과제", sub: "나만의 프로그램과 그에 관한 질문",
    body: `
      <p class="lede"><b>Create 수행 과제</b>는 이 장에서 배운 것을 실제로 적용하는 과제입니다. 직접 고른 프로그램을 1.1~1.4의 과정, 문서화, 테스트를 거쳐 개발합니다.</p>
      <p><b>AP Digital Portfolio</b>에 세 가지를 제출합니다. <b>프로그램 코드</b>, 실행 모습을 담은 <b>동영상</b>, <b>개인 프로젝트 참고 자료(PPR)</b>입니다. 이 과제를 위해 수업 시간이 최소 ${M.EXAM.ptHours}시간 주어집니다. 프로그램에는 리스트와 프로시저 같은 특정 요소가 들어 있어야 합니다.</p>
      <p>시험 날에는 <b>서술형 답안</b>을 씁니다. ${M.EXAM.wrMin}분 동안 자신의 PPR에 있는 코드에 관한 ${M.EXAM.wrQs}개 문항에 답하며, 답하는 동안 PPR을 볼 수 있습니다.</p>
      <ul>${M.WR.map(w => `<li>${w.replace(/^(WR [^:]+):/, '<b>$1</b>:')}</li>`).join('')}</ul>
      <p>과제와 서술형 답안을 합치면 AP 점수의 ${M.EXAM.ptShare}이고, 객관식 시험(${M.EXAM.mcqMin}분 동안 ${M.EXAM.mcq}문항)이 나머지 ${M.EXAM.mcqShare}입니다.</p>
      <p>그래서 이 장의 질문은 자신의 프로그램에 관한 질문으로 다시 나옵니다. 프로그램의 목적과 기능은 무엇인지, 입력과 출력은 무엇인지, 어떤 입력으로 무엇을 테스트했는지, 어떤 오류를 찾아 고쳤는지입니다.</p>`,
    cam: { target: [ST.create - 0.2, 0.2, 0], az: -6, el: 5, dist: 34 }, lit: 'written', look: {}, scene: 'create',
    fig: "제출한 뒤에 답하기",
  },
];

const lp = s => M.loopAt(M.U(s, 'loop'));
const pg = s => M.progAt(M.U(s, 'prog'));
const ev = s => M.eventsAt(M.U(s, 'events'));
const ov = s => M.overflowAt(M.U(s, 'overflow'));
const dbg = s => M.debugAt(M.U(s, 'debug'));
export const PLATES = {
  phases: { text: `일반적인 개발 과정 하나는 ${list(M.PHASES)}입니다. 어느 단계에서든 이전 단계로 되돌아갈 수 있습니다.`, facts: s => [["현재 단계", lp(s).fade > 0.5 ? '—' : M.PHASES[lp(s).phase]], ['lap', `${lp(s).lap + 1} of ${M.LAPS}`]] },
  work: { text: "단계에서 단계로 옮겨 가는 작업물입니다. 테스트와 성찰에서 얻은 피드백이 작업을 다시 한 바퀴 돌게 합니다.", facts: s => [['phase', M.PHASES[lp(s).phase]]] },
  artifact: { text: "한 바퀴를 돌 때마다 더 완성된 프로그램입니다. 처음에는 거친 시제품이고, 테스트와 성찰에서 찾은 것으로 다듬어 갑니다.", facts: s => [["만든 버전", `${Math.floor(lp(s).built + 0.001)} of ${M.LAPS}`]] },
  cases: { text: `가상의 앱이 처리해야 하는 ${M.CASES}가지 요구와 상황입니다(누군가 생각해 냈으면 파란색).`, facts: () => [["개발자 한 명", `${M.ALONE} of ${M.CASES}`], ["개발자 세 명", `${M.TEAM} of ${M.CASES}`], ["사용자의 의견을 들은 경우", `${M.ALL} of ${M.CASES}`]] },
  team: { text: "경험이 서로 다른 세 명의 개발자와 이들이 의견을 들은 사용자입니다. 각자 다른 사람이 놓친 경우를 보태므로, 다양한 관점은 편향을 피하는 데 도움이 됩니다.", facts: () => M.PEOPLE.map(p => [p.name, `${p.sees.length} cases`]) },
  desk: { text: "컴퓨터 한 대, 키보드 하나를 두 사람이 함께 씁니다.", facts: s => [["작성한 줄 수", `${M.pairAt(M.U(s, 'pair')).lines} of ${M.PAIR_LINES.length}`]] },
  pair: { text: "짝 프로그래밍에서 운전자는 코드를 쓰고, 항해자는 한 줄 한 줄 검토하며 앞일을 생각합니다. 둘은 주기적으로 역할을 바꿉니다.", facts: s => [["지금 운전 중", M.pairAt(M.U(s, 'pair')).swap < 0.5 ? 'A' : 'B']] },
  program: { text: "프로그램은 실행되면 특정 작업을 수행하는 문장들입니다. 이 프로그램은 사용자가 입력한 세 수의 평균을 출력합니다.", facts: () => [['statements', `${M.AVG.length} lines`]] },
  segment: { text: "코드 조각은 프로그램의 일부인 문장들입니다. 이것은 세 입력을 읽으며 누적 합계를 유지하는 반복문입니다.", facts: () => [['lines', `${M.AVG_SEG[0] + 1}–${M.AVG_SEG[1] + 1}`]] },
  vars: { text: "프로그램이 실행되는 동안의 변수입니다. total은 누적 합계이고, n은 방금 읽은 입력입니다.", facts: s => { const g = pg(s), t = g.k >= 0 ? g.tr[g.k] : null; return [['total', t ? num(t.total) : '—'], ['n', t && t.n !== null ? num(t.n) : '—']]; } },
  avgio: { text: "사용자가 입력하고 INPUT()으로 읽는 입력과 화면에 출력되는 출력입니다.", facts: s => { const g = pg(s); return [['inputs', M.AVG_SETS[g.run].map(num).join(', ')], ['output', num(M.AVG_OUT[g.run])]]; } },
  ioprog: { text: "입력을 받아 출력을 보내는 프로그램입니다. 받은 입력의 개수를 세어 두므로, 출력은 입력뿐 아니라 저장된 그 상태에도 달려 있습니다.", facts: s => [['count', `${M.ioAt(M.U(s, 'io')).count}`]] },
  inputs: { text: "입력의 형태에는 촉각, 소리, 시각, 텍스트가 있습니다. 입력은 사용자나 다른 프로그램에서 올 수 있습니다.", facts: () => M.INS.map(([f, d]) => [f, d]) },
  outputs: { text: "출력은 프로그램이 장치로 보내는 데이터이며, 같은 형태로 나타납니다.", facts: () => M.OUTS.map(([f, d]) => [f, d]) },
  data: { text: "이동하는 데이터입니다. 입력은 처리를 위해 프로그램으로 들어가고, 출력은 프로그램에서 장치로 나갑니다.", facts: s => { const k = M.ioAt(M.U(s, 'io')).k; return [['input', `${M.INS[k][0]}: ${M.INS[k][1]}`], ['output', `${M.OUTS[k][0]}: ${M.OUTS[k][1]}`]]; } },
  handlers: { text: "세 프로시저는 위에서부터 차례로 실행되는 것이 아니라 각자의 이벤트가 일어날 때 실행됩니다. 이것이 이벤트 기반 프로그래밍입니다.", facts: () => Object.entries(M.HANDLERS).map(([e, h]) => [M.EV_NAME[e], M.EV_LINES[h.at].replace('PROCEDURE ', '')]) },
  sources: { text: "이벤트를 일으키는 동작에는 프로그램 시작, 마우스 클릭, 키 누름이 있습니다.", facts: () => [["루프 속 이벤트", `${M.EVENTS.length}`]] },
  event: { text: "이벤트는 어떤 동작과 연결되어 프로그램에 입력을 주고 그 처리기를 작동시킵니다.", facts: s => { const e = ev(s); return [['event', e.k >= 0 ? `${e.k + 1}: ${M.EV_NAME[e.e]}` : '—']]; } },
  evstate: { text: "모든 처리기가 공유하는 count와 지금까지 출력된 값입니다.", facts: s => { const e = ev(s), c = e.cnt >= 0 ? M.EV_TRACE[e.cnt] : null, t = e.set >= 0 ? M.EV_TRACE[e.set] : null; return [['count', c ? num(c.count) : '—'], ['displayed', t ? t.out.map(num).join(' ') : '—']]; } },
  incremental: { text: "점진적 개발은 문제를 조각으로 나누어, 각 조각이 동작하는지 테스트한 뒤에 전체에 합치는 방식입니다.", facts: s => { const p = M.processAt(M.U(s, 'process')); return [['piece', p.k >= 0 ? M.MODULES[p.k] : '—']]; } },
  iterative: { text: "반복적 개발은 프로그램 전체를 피드백, 테스트, 성찰을 거치며 매번 다듬고 고치는 방식입니다.", facts: s => { const p = M.processAt(M.U(s, 'process')); return [['pass', p.k >= 0 ? `4개 중 ${p.k + 1}개` : '—']]; } },
  feedback: { text: "피드백은 테스트, 사용자, 성찰에서 얻은 것으로, 작업을 이전 단계로 되돌려 보냅니다.", facts: () => [] },
  investigate: { text: "조사는 요구 사항, 제약 조건, 그리고 프로그램을 쓸 사람들의 걱정과 관심사를 알아내는 일입니다.", facts: () => M.INVESTIGATE.map((m, j) => [`${j + 1}`, m]) },
  spec: { text: "명세는 요구 사항을 정의합니다. 요구 사항은 프로그램이 어떻게 작동해야 하고 어떤 상호작용을 제공해야 하는지 설명합니다.", facts: () => M.REQS.map((r, j) => [`R${j + 1}`, r]) },
  storyboard: { text: "스토리보드는 사용자 인터페이스를 사용자가 만나는 순서대로 화면마다 그린 것입니다.", facts: () => M.SCREENS.map((n, j) => [`screen ${j + 1}`, n]) },
  modules: { text: "모듈로 나눈 프로그램입니다. 모듈은 요구 사항마다 하나씩 있는 기능 단위입니다.", facts: () => M.MODS.map((n, j) => [`R${j + 1}`, n]) },
  doccode: { text: "두 프로시저입니다. 첫 번째는 팀이 작성했고, 두 번째(파란색)는 다른 출처에서 가져와 고친 것입니다.", facts: () => [['lines', `${M.DOC_LINES.length}`]] },
  docs: { text: "문서화는 각 프로시저가 하는 일과 개발 과정을 코드를 쓰는 동안 함께 적은 것입니다.", facts: () => M.DOCS.map((d, j) => [j ? 'isEven' : 'average', d.split(': ')[1]]) },
  source: { text: "다른 출처의 코드입니다. 사용해도 되지만 출처나 원저작자를 밝혀야 합니다.", facts: () => [["밝힌 곳", "문서화"]] },
  syntax: { text: "구문 오류는 언어의 규칙을 어긴 오류입니다(괄호 빠짐). 프로그램이 아예 실행되지 않습니다.", facts: () => [['displays', 'nothing']] },
  runtime: { text: "런타임 오류는 프로그램이 실행되는 중에 일어납니다. 여기서는 리스트 끝을 넘어선 인덱스 때문에 프로그램이 멈춥니다.", facts: () => [["멈추기 전에 출력된 값", L1.out.join(' ')]] },
  expect: { text: "세 프로그램 모두 출력하려던 것은 모든 점수를 순서대로 출력하는 것입니다.", facts: () => [['scores', M.SCORES.join(', ')]] },
  logic: { text: "논리 오류는 프로그램이 끝까지 실행되지만 잘못 동작하는 오류입니다. 기대한 출력과 비교해야만 드러납니다.", facts: () => [['displays', L2.out.join(' ')], ['expected', M.SCORES.join(' ')]] },
  register: { text: `${M.BITS}비트 저장 공간은 0부터 ${M.BIG}까지의 정수를 담을 수 있습니다. 파란 칸은 1입니다.`, facts: s => { const o = ov(s); return [['value', o.over ? `${M.BIG + 1}(들어가지 않음)` : `${o.v}`], ['bits', o.over ? (M.BIG + 1).toString(2) : M.bits(o.v)]]; } },
  overflow: { text: `${M.BIG} + 1 = ${M.BIG + 1}은 ${M.BITS + 1}비트가 필요합니다. 저장 공간이 담을 수 있는 범위를 벗어납니다.`, facts: () => [['largest', `${M.BIG} = ${M.bits(M.BIG)}`], ['next', `${M.BIG + 1} = ${(M.BIG + 1).toString(2)}`]] },
  pricecode: { text: "테스트 대상 프로시저입니다. 3번째 줄에는 고령자 경계에 논리 오류가 있습니다.", facts: () => [['written', M.PRICE_LINES[M.PRICE_BAD].trim()], ["올바른 값", M.PRICE_FIX.trim()]] },
  tests: { text: "테스트 케이스는 정해진 입력과, 요구 사항이 기대하는 출력의 쌍입니다. 파란색은 통과, 빨간색은 실패입니다.", facts: () => [['tests', `${M.TESTS.length}`], ['failing', M.FAILS.join(', ')]] },
  maxcode: { text: "max의 변화를 보려고 DISPLAY(파란색)를 추가한 findMax입니다. 두 번째 실행에서는 3번째 줄을 고쳤습니다.", facts: s => [["3번째 줄", (dbg(s).run ? M.MAX_FIX : M.MAX_LINES[M.MAX_BAD]).trim()]] },
  numlist: { text: "테스트 입력입니다. 현재 보고 있는 요소는 빨간색입니다.", facts: () => [['numList', `[${M.MAX_IN.map(num).join(', ')}]`], ['largest', num(M.MAX_WANT)]] },
  maxvars: { text: "프로시저가 실행되는 동안의 num과 max입니다. 디버거가 프로그램을 멈췄을 때 보여 주는 것입니다.", facts: s => { const d = dbg(s), t = d.k >= 0 ? d.tr[d.k] : null; return [['num', t && t.num !== null ? num(t.num) : '—'], ['max', t ? num(t.max) : '—']]; } },
  maxout: { text: "각 요소를 본 뒤 추가한 DISPLAY(max)가 보여 주는 값으로, 오류가 눈에 보입니다.", facts: () => [["작성한 그대로", M.MAX_TR[0].at(-1).out.map(num).join(' ')], ['fixed', M.MAX_TR[1].at(-1).out.map(num).join(' ')]] },
  submit: { text: "Create 수행 과제는 프로그램 코드, 실행 동영상, 개인 프로젝트 참고 자료로 이루어집니다.", facts: () => [["수업 시간", `최소 ${M.EXAM.ptHours}시간`]] },
  portfolio: { text: "과제를 제출하는 AP Digital Portfolio입니다.", facts: () => [["과제 + 서술형 답안", `점수의 ${M.EXAM.ptShare}`]] },
  written: { text: "과정이 끝날 때 쓰는 서술형 답안입니다. 자신의 PPR에 있는 코드에 관한 질문이며, 답하는 동안 PPR을 볼 수 있습니다.", facts: () => [['time', `${M.EXAM.wrMin} minutes`], ['questions', `${M.EXAM.wrQs}`]] },
};
