// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, query result, path, permission string, digest and log line comes from model.js. Every
// person, organization, file, address and log is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${esc(s)}</code>`;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const n0 = v => v.toLocaleString('en-US');
const rowsN = n => (n === 1 ? "1개 행" : `${n} rows`);
const Q_OK = M.query(M.SQL_OK), Q_BAD = M.query(M.SQL_BAD);
const own = M.reach(false).filter(Boolean).length;
const hours = `${M.clock(M.HOURS[0])}–${M.clock(M.HOURS[1])}`;
const reqRow = ([p, o], j) => [M.clock(M.REQ_HOUR(j)), M.PEOPLE[p][0], M.PEOPLE[p][1], M.OBJECTS[o][0], M.REQ_OUT[j] ? `${M.REQ_OUT[j]}에 의해 거부됨` : 'allowed'];
const blpRow = ([op, o]) => [`${op} ${M.LEVELS[o]}`, M.blp(op, M.SUBJ, o) ? 'allowed' : op === 'read' ? "거부됨: 상향 읽기 금지" : "거부됨: 하향 쓰기 금지"];
const numRows = M.NUM_SEQ.map(s => [c(`chmod ${s} test`), c(M.rwx(M.fromOctal(s))), ['owner', 'group', 'other'].map((w, i) => `${w} ${M.rwx(M.fromOctal(s)).slice(3 * i, 3 * i + 3)}`).join(', ')]);
const symRows = M.SYM_SEQ.map((cmd, i) => [c(`chmod ${cmd} ${M.PFILE.name}`), c(M.rwx(i ? M.SYM_MODES[i - 1] : M.SYM_START)), c(M.rwx(M.SYM_MODES[i])), M.octal(M.SYM_MODES[i])]);
const keyRows = [1, 2, 3, 8].map(n => [n, n0(M.keyspace(n)), n0(M.avgGuess(n))]);
const flagged = M.LOG.map((r, i) => [i + 1, M.LOG_TAGS[i]]).filter(r => r[1]);

export const PAGES = [
  {
    kicker: "5장", title: "애플리케이션과 데이터 보안", sub: "데이터, 접근 통제, 암호학, 탐지에 대한 공격",
    body: `
      <p class="lede">로그인 폼은 이름을 묻습니다. 애플리케이션이 입력된 내용을 그대로 데이터베이스 쿼리에 붙여 넣으면, 입력한 내용이 <b>쿼리의 일부가 될</b> 수 있습니다.</p>
      <p>그림(가상의 앱과 ${M.USERS.length}행짜리 users 테이블)에서 “${esc(M.SQL_OK)}”을 입력하면 다음 쿼리가 만들어지고</p>
      ${pre([Q_OK], { b: [0] })}
      <p>${rowsN(M.SQL_ROWS_OK.length)}을(를) 반환합니다. ${c(M.SQL_BAD)}을(를) 입력하면 다음 쿼리가 만들어집니다.</p>
      ${pre([Q_BAD], { r: [0] })}
      <p>따옴표가 이름을 일찍 닫고, ${c("OR '1'='1'")}은(는) 모든 행에서 참이며, ${c(';--')}은(는) 문장을 끝내고 나머지를 주석으로 바꿉니다. 데이터베이스는 ${M.SQL_ROWS_BAD.length}개의 행을 모두 반환합니다.</p>
      <p>이 단원은 AP Cybersecurity의 5단원 <b>애플리케이션과 데이터 보안</b>(수업 약 30차시)입니다. 공격자가 애플리케이션과 데이터를 공격하는 방법(5.1), 관리적 통제와 접근 통제(5.2), 대칭 암호로 저장 데이터 보호하기(5.3), 비대칭 암호(5.4), 애플리케이션 보호(5.5), 로그에서 데이터와 애플리케이션에 대한 공격 탐지하기(5.6)를 다룹니다.</p>
      <p>시험은 단원이 아니라 역량별로 배점됩니다. 위험 분석, 위험 완화, 공격 탐지가 각각 25–40%입니다. 서술형 문항은 웹 서버 로그에서 발견한 애플리케이션 공격과 그것을 보여 주는 줄을 쓰라고 하며 끝납니다.</p>`,
    cam: { target: [ST.sqli - 0.6, 2.6, 0], az: -4, el: 12, dist: 50 }, lit: 'query', look: {}, scene: 'sqli',
    fig: "입력란 하나, 쿼리 두 개",
  },
  {
    kicker: '5.1', title: "파일, 계정, 취약한 접근 통제", sub: "공격자가 접근할 수 있는 것",
    body: `
      <p class="lede">데이터를 훔치거나 변조하거나 접근하지 못하게 만드는 것이 공격자의 최종 목표인 경우가 많습니다. 세 가지 약점이 그 길을 열어 줍니다.</p>
      <p><b>암호화되지 않은 파일.</b> 공격자는 파일이 저장된 기기나 드라이브에 접근할 수 있다면 암호화되지 않은 모든 파일을 읽을 수 있습니다.</p>
      <p><b>관리자 권한을 가진 사용자.</b> 컴퓨터에는 일반 사용자와 관리자 사용자가 있습니다. 관리자 사용자는 시스템 설정을 제어할 수 있고 대개 모든 파일과 애플리케이션에 접근할 수 있습니다. 일반 사용자에게 관리자 권한이 주어졌는데 공격자가 그 사용자의 계정을 탈취하면, 공격자는 시스템에서 상승된 권한을 갖게 됩니다.</p>
      <p>그림(가상의 상황)은 계정 sam 하나가 두 번 탈취되는 모습을 보여 줍니다. 일반 사용자로서는 sam 자신의 파일 ${own}개에만 접근합니다. 관리자로서는 같은 탈취 계정이 인사팀의 급여 정보와 시스템 설정을 포함해 ${M.FILES.length}개 전부에 접근합니다.</p>
      <p><b>취약한 접근 통제 설정.</b> 접근 통제가 허술하게 구성되면 많은 사용자가 필요도 없는 파일을 보거나 때로는 편집할 수 있습니다. 공격자는 이를 이용해 파일을 훔치거나 파괴하고 애플리케이션을 방해합니다.</p>`,
    cam: { target: [ST.files + 0.4, 1.2, 0], az: -4, el: 16, dist: 54 }, lit: 'acct', look: {}, scene: 'files',
    fig: "일반 계정과 관리자 계정",
  },
  {
    kicker: '5.1', title: "입력, 검증, SQL 인젝션", sub: "입력한 문자가 프로그램을 바꿀 때",
    body: `
      <p class="lede">애플리케이션은 컴퓨터에서 명령을 실행하는 프로그램, 즉 <b>실행 가능한 데이터</b>입니다. 일부는 사용자의 컴퓨터에서 로컬로 실행되고, 웹 애플리케이션처럼 서버에서 실행되어 네트워크로 접속하는 것도 있습니다.</p>
      <p>많은 애플리케이션은 사용자가 어떤 문자든 입력할 수 있는 자유 입력란으로 입력을 받습니다. 개발자는 입력이 기대한 형식과 맞는지(상품 개수를 물으면 숫자) 확인하고, 기대한 범위를 벗어나는 것은 모두 거부해야 합니다. 처리하기 전에 입력을 확인하는 것을 <b>데이터 검증</b>이라고 합니다. 이를 건너뛴 애플리케이션은 <b>인젝션 유형 공격</b>에 노출됩니다. 입력란에 예상하지 못한 문자열을 입력해 프로그램의 동작을 바꾸는 공격입니다.</p>
      <p><b>SQL(Structured Query Language)</b>은 데이터베이스에 정보를 요청하고 변경하는 언어입니다. 검증되지 않았거나 새니타이즈되지 않은 입력으로 쿼리를 만드는 애플리케이션은 <b>SQL 인젝션</b>에 취약합니다. SQL 명령과 제어 문자를 입력란에 넣는 공격입니다.</p>
      <p>그 결과 애플리케이션이 반환해서는 안 될 것까지 반환하는 <b>기밀성</b> 침해(그림에서는 ${M.SQL_ROWS_OK.length}을 의도했는데 ${M.SQL_ROWS_BAD.length}개 행이 반환됨)나, 데이터베이스의 데이터가 수정되거나 삭제되는 <b>무결성</b> 침해가 일어날 수 있습니다.</p>
      <p>입력란이나 로그에서 알아볼 수 있는 징후는 따옴표, ${c("OR 1=1")}처럼 항상 참인 조건, 이중 대시 ${c('--')}, WHERE, FROM, IN 같은 SQL 제어어입니다.</p>`,
    cam: { target: [ST.sqli + 2.2, 2.4, 0], az: -10, el: 16, dist: 40 }, lit: 'users', look: {}, scene: 'sqli',
    fig: "모든 행이 반환됨",
  },
  {
    kicker: '5.1', title: "크로스 사이트 스크립팅", sub: "다른 사람의 브라우저에서 실행되는 스크립트",
    body: `
      <p class="lede">웹사이트는 HTML로 작성되고, 많은 사이트가 동적 콘텐츠에 JavaScript를 씁니다. JavaScript는 <b>방문자의 브라우저에서</b> 실행되므로 그곳에 저장된 사용자 이름, 비밀번호, 암호 키 같은 민감한 데이터에 접근할 수 있습니다.</p>
      <p><b>크로스 사이트 스크립팅(XSS)</b> 공격은 웹사이트에 악성 코드를 주입하고, 사용자의 브라우저가 그것을 실행하게 합니다. 그림(가상의 사이트와 방문자)은 해가 없는 대역 ${c(M.XSS.script)}으로 두 유형을 모두 보여 줍니다.</p>
      <p><b>반사형(Type I).</b> 코드가 링크에 들어 있습니다. 방문자가 링크를 클릭하면 사이트가 그 코드를 페이지에 그대로 되돌려 보내고, 그 한 방문자의 브라우저가 코드를 실행합니다. 클릭 한 번에 피해자 ${M.XSS_VICTIMS.reflected}명입니다.</p>
      <p><b>저장형(Type II).</b> 코드가 댓글란, 포럼 게시물, 방문자 기록 같은 곳을 통해 사이트 자체에 삽입됩니다. 그 페이지를 방문하는 모든 사용자가 코드를 실행합니다. 그림에서는 방문자 ${M.XSS_VICTIMS.stored}명 전부입니다.</p>
      <p>어느 쪽이든 사이트가 받아들인 내용을 검증하지 못한 것입니다. 입력이나 로그에서 나타나는 징후는 수상한 태그, 무엇보다 ${c('<script>…</script>')}입니다.</p>`,
    cam: { target: [ST.xss - 1.0, 2.0, 0], az: -6, el: 22, dist: 50 }, lit: 'visitors', look: {}, scene: 'xss',
    fig: "링크로 반사되고, 댓글에 저장됨",
  },
  {
    kicker: '5.1', title: "버퍼 오버플로", sub: "확보된 메모리보다 많은 입력",
    body: `
      <p class="lede">애플리케이션이 입력을 받으면 <b>버퍼</b>에 씁니다. 버퍼는 크기가 정해진 메모리의 지정된 구역입니다.</p>
      <p>그림에서 버퍼는 ${M.BUF.size}바이트입니다. “${M.BUF.ok}”(${M.BUF.ok.length}바이트)은 들어갑니다. ${M.BUF.bad.length}바이트 입력은 들어가지 않습니다. 마지막 ${M.BUF.over}바이트가 <b>인접한 메모리로 넘쳐</b> 프로그램이 거기에 두었던 것을 덮어씁니다.</p>
      <p><b>버퍼 오버플로 공격</b>은 할당된 양보다 많은 데이터를 일부러 메모리에 넣습니다. 시스템을 멈추게 하거나, 프로그램의 보안 정책 범위를 벗어나는 코드를 실행하게 만들어 공격자가 파일에 접근하고 수정하고 삭제하게 할 수 있습니다.</p>
      <p>방어책은 입력을 쓰기 전에 길이를 확인하는 것(경계 검사)입니다. ${M.BUF.bad.length} &gt; ${M.BUF.size}이므로 입력은 거부됩니다.</p>
      <p>웹 애플리케이션에서는 오버플로 시도가 비정상적으로 긴 필드로 나타납니다. URL, 쿠키, 쿼리 문자열, 또는 요청 전체가 그렇습니다. 마지막 페이지의 그림 속 로그에서는 요청 하나가 ${n0(M.LONG)}바이트짜리 사용자 이름을 담고 있습니다.</p>`,
    cam: { target: [ST.buf + 0.6, 1.4, 0], az: -4, el: 12, dist: 42 }, lit: 'adjacent', look: {}, scene: 'buf',
    fig: "열두 바이트를 여덟 바이트에",
  },
  {
    kicker: '5.1', title: "디렉터리 트래버설", sub: "웹 폴더를 벗어나 올라가는 경로",
    body: `
      <p class="lede">웹 애플리케이션을 실행하는 파일은 서버의 디렉터리에 저장됩니다. 브라우저는 HTTP <b>GET 요청</b>으로 파일을 요청하며, 이는 서버 파일 시스템 어딘가의 파일에 접근합니다.</p>
      <p>CED의 예: 서버가 사이트의 이미지를 ${c(M.BASE + '/')}에 보관합니다. 공격자가 이미지 요청을 ${c(M.REQ_BAD)}(으)로 바꿉니다.</p>
      ${pre([M.GET(M.REQ_OK), M.GET(M.REQ_BAD)], { b: [0], r: [1] })}
      <p>${c('..')} 하나는 디렉터리를 한 단계 위로 올립니다. ${c(M.BASE)}에서 ${M.UPS}개를 올리면 루트인 ${M.WALK_BAD.slice(1, M.UPS + 1).map(c).join(' → ')}에 닿고, 거기서 경로는 기기의 모든 허가된 사용자 이름이 나열된 파일 ${c(M.WALK_BAD.at(-1))}(으)로 내려갑니다.</p>
      <p><b>디렉터리 트래버설 공격</b>에서 공격자는 URL과 GET 요청을 수정해 서버 파일 시스템의 민감한 데이터에 접근합니다. 서버 로그에서의 징후는 ${c('../')}이(가) 이어진 경로입니다. 방어책은 검증입니다. 경로가 실제로 어디에서 끝나는지(${c(M.WALK_BAD.at(-1))}) 계산해 웹 루트 밖은 거부하고, 웹 서버는 필요한 최소한의 접근 권한으로 실행합니다.</p>`,
    cam: { target: [ST.trav - 0.6, 4.0, 0], az: -4, el: 6, dist: 42 }, lit: 'req', look: {}, scene: 'trav',
    fig: "세 단계 위로 올라가 passwd로 내려감",
  },
  {
    kicker: '5.1', title: "데이터의 위험", sub: "기밀성, 무결성, 가용성",
    body: `
      <p class="lede">데이터 보안 위험은 CIA 삼요소의 각 부분을 해칠 수 있습니다.</p>
      <p><b>기밀성</b>은 허가받지 않은 사람이 민감한 데이터에 접근할 수 있을 때, <b>무결성</b>은 데이터가 의도한 상태에서 조작되거나 변경될 수 있을 때, <b>가용성</b>은 데이터가 파괴되거나 암호화되어 다른 사람이 접근할 수 없을 때 침해됩니다. 그림의 가상 파일 세 개가 각각 하나씩 피해를 입습니다.</p>
      <p>위험이 얼마나 높은지는 데이터가 얼마나 민감한지, 그리고 악용 가능성이 얼마나 높은지에 달려 있습니다. CED의 예는 다음과 같습니다.</p>
      ${tbl(['risk', 'example', 'why'], M.RISKS.map(r => [r[0], r[1], r[2]]))}
      <p>높은 위험은 대개 법이나 규정의 적용을 받는 데이터처럼 매우 민감한 데이터가 악용 가능성이 매우 높은 취약점에 노출된 경우입니다. 중간 위험은 암호화가 충분히 강하지 않거나 접근 통제가 충분히 엄격하지 않은 민감한 데이터와 관련됩니다. 낮은 위험은 짧은 키나 느슨한 접근 통제로 보호된 덜 민감한 정보와 관련됩니다.</p>`,
    cam: { target: [ST.cia, 1.2, 0], az: -4, el: 14, dist: 44 }, lit: 'integ', look: {}, scene: 'cia',
    fig: "읽히고, 변조되고, 잠기다",
  },
  {
    kicker: '5.2', title: "저장 중, 전송 중, 사용 중인 데이터", sub: "데이터의 상태가 보호 방법을 정합니다",
    body: `
      <p class="lede">조직은 수집하고 저장하고 처리하고 전송하는 데이터의 유형과 데이터가 놓인 <b>상태</b>에 따라 보안 통제를 적용합니다.</p>
      <p><b>저장 중인 데이터</b>(data at rest)는 드라이브에 저장되어 있습니다. 물리적 드라이브를 파괴나 도난으로부터 보호하고, 도둑이 바로 읽지 못하도록 데이터를 암호화합니다.</p>
      <p><b>전송 중인 데이터</b>(data in transit)는 한 기기에서 다른 기기로 보내지는 중입니다. 케이블 같은 물리적 매체로 보낼 때는 매체를 보호하고, 가로챈 사람이 바로 읽지 못하도록 데이터를 암호화합니다.</p>
      <p><b>사용 중인 데이터</b>(data in use)는 소프트웨어나 사람이 처리하는 중입니다. 접근 통제는 누가 또는 무엇이 데이터를 어떤 방식(보기 또는 편집)으로 사용할 수 있는지 제한합니다. 데이터는 사용하려면 <b>암호화되지 않은 상태여야</b> 하므로, 그림에서도 노트북에서 자물쇠가 풀리고 접근 통제가 그 역할을 이어받습니다.</p>`,
    cam: { target: [ST.states + 0.2, 0.8, 0], az: -4, el: 20, dist: 46 }, lit: 'transit', look: {}, scene: 'states',
    fig: "세 가지 상태에 놓인 파일 하나",
  },
  {
    kicker: '5.2', title: "규제 대상 데이터와 관리적 통제", sub: "PII, PHI, PCI, 그리고 암호 정책과 웹 애플리케이션 정책",
    body: `
      <p class="lede">조직은 데이터를 민감도에 따라 분류하고, 더 민감한 데이터에는 더 높은 보안을 적용합니다. 법과 규정은 일부 데이터를 특정 규칙에 따라 저장하고 전송하고 다루도록 요구합니다.</p>
      ${tbl(['kind', 'includes', 'rule'], [
        ["<b>PII</b>, 개인 식별 정보", "이름, 서명, 전화번호, 주소, 생체 정보, 사회보장번호, 생년월일, 이메일 주소", "Privacy Act of 1974; 만 13세 미만 아동을 위한 COPPA (1998)"],
        ["<b>PHI</b>, 보호 대상 건강 정보", "검사 결과, 치료 기록, 병원 기록, 진료 메모, 의료 제공자 지불 기록", "HIPAA (1996)"],
        ["<b>PCI</b>, 결제 카드 정보", "이름, 계좌 번호, 유효 기간, 주소, CVV 코드", 'PCI-DSS']])}
      <p>그림은 가상의 레코드 하나의 필드 ${M.FIELDS.length}개를 분류합니다. 규제 대상 데이터를 수집하는 조직은 그 데이터에 <b>레이블</b>을 붙이고, 저장, 전송, 취급에 관한 규칙을 충족하는 정책을 둡니다.</p>
      <p>여기에는 두 가지 관리적 통제가 적용됩니다. <b>암호 정책</b>(cryptography policy)은 허용되는 암호화를 정합니다. 용도별로 승인된 알고리즘, 최소 또는 최대 키 길이, 키 생성과 보관 요건 등입니다. <b>웹 애플리케이션 보안 정책</b>은 애플리케이션이 언제 보안 평가를 받는지, 위험 수준별로 취약점을 언제까지 고쳐야 하는지, 평가를 어떻게 수행하는지(특정 도구나 프레임워크)를 정합니다.</p>`,
    cam: { target: [ST.labels + 1.0, 2.2, 0], az: -4, el: 12, dist: 50 }, lit: 'recordbox', look: {}, scene: 'labels',
    fig: "레코드 하나, 규제 대상 데이터 세 종류",
  },
  {
    kicker: '5.2', title: "접근 통제 모델", sub: "RBAC, RuBAC, DAC, 최소 권한",
    body: `
      <p class="lede">접근 통제는 어떤 사용자나 애플리케이션(<b>주체</b>)이 어떤 파일이나 애플리케이션(<b>객체</b>)에 접근하고, 수정하고, 추가하고, 삭제할 수 있는지(<b>작업</b>)를 강제합니다. 접근 통제 모델은 그것을 어떻게 결정하는지를 정합니다.</p>
      <p><b>역할 기반 접근 통제(RBAC)</b>는 모든 주체에 역할을 부여하고, 어떤 역할이 어떤 객체에 어떤 접근 권한을 갖는지를 정의합니다. 급여 소프트웨어는 회계 담당자만 사용하는 식입니다.</p>
      <p><b>규칙 기반 접근 통제(RuBAC)</b>는 일련의 규칙을 검사해 그에 따라 접근을 허용하거나 거부합니다. 보통 다른 모델 위에 겹쳐서 씁니다. 그림(가상의 상황)에서는 규칙에 따라 현지 시간 ${hours} 이외에는 회계 담당자에게도 급여 소프트웨어가 닫힙니다.</p>
      ${tbl(['time', 'subject', 'role', 'object', 'result'], M.REQS.map(reqRow))}
      <p><b>임의 접근 통제(DAC)</b>는 주체가 자신이 소유한 객체에 대한 다른 주체의 접근 권한을 설정하게 합니다. 관리자(슈퍼 유저)는 이를 무시할 수 있습니다. CED의 예: Bob이 파일을 만들어 Alice에게는 편집을, Frank에게는 보기만 허용하고 나머지 모두는 거부합니다.</p>
      <p>어떤 모델이든 <b>최소 권한 원칙</b>이 적용됩니다. 각 주체에게 기능을 수행하는 데 꼭 필요한 만큼만 접근 권한을 주고, 그 이상은 주지 않습니다.</p>`,
    cam: { target: [ST.models - 0.6, 1.4, 0], az: -4, el: 34, dist: 50 }, lit: 'rubac', look: {}, scene: 'models',
    fig: "역할 검사, 그다음 규칙",
  },
  {
    kicker: '5.2', title: "강제 접근 통제", sub: "Bell-LaPadula: 위로 쓰고, 아래로 읽는다",
    body: `
      <p class="lede"><b>강제 접근 통제(MAC)</b>는 각 주체 등급이 자기보다 위, 같은 등급, 아래의 객체에 무엇을 할 수 있는지에 대한 엄격한 규칙을 따릅니다. 등급은 외부 관리자가 부여합니다.</p>
      <p><b>Bell-LaPadula 모델</b>은 정부와 군에서 자주 쓰는 MAC 모델입니다. 두 가지 속성이 있습니다.</p>
      <p><b>단순 보안 속성(Simple Security Property)</b>: 주체는 자신의 등급보다 높은 객체를 읽을 수 없습니다. <b>* (스타) 보안 속성(Star Security Property)</b>: 주체는 자신의 등급보다 낮은 객체에 쓸 수 없습니다. 합치면 <b>위로 쓰고, 아래로 읽는다</b>(WURD)입니다.</p>
      <p>그림의 주체는 ${M.LEVELS[M.SUBJ]} 등급의 인가를 받았습니다.</p>
      ${tbl(['operation', 'result'], M.BLP_OPS.map(blpRow))}
      <p>아래로 읽으면 주체의 인가 등급보다 높은 정보는 새어 나갈 수 없고, 위로 쓰면 비밀이 더 낮은 인가를 받은 주체가 읽을 수 있는 곳으로 복사될 수 없습니다.</p>`,
    cam: { target: [ST.blp + 0.4, 3.0, 0], az: -6, el: 8, dist: 40 }, lit: 'op', look: {}, scene: 'blp',
    fig: "아래로 읽고, 위로 쓴다",
  },
  {
    kicker: '5.2', title: "Linux 권한: ls -l과 chmod", sub: "아홉 비트, 세 자리 숫자",
    body: `
      <p class="lede"><b>인가(authorization)</b>는 어떤 주체에게 자원에 대한 특정 유형의 접근을 허용하는 것입니다. Linux에서 파일에는 세 가지 접근 유형이 항상 이 순서로 있습니다. <b>r</b>ead(읽기, 내용 보기), <b>w</b>rite(쓰기, 변경하기), e<b>x</b>ecute(실행, 프로그램 실행하기)입니다. ${c('-')}는 없는 권한을 나타냅니다. 읽기와 실행만 있으면 ${c('r-x')}입니다.</p>
      <p>이 권한은 세 대상에 대해, 항상 이 순서로 설정됩니다. 파일의 <b>소유자(owner)</b>, <b>그룹(group)</b>, 그리고 나머지 모든 <b>다른(other)</b> 사용자이며, ${c('rwxrwxrwx')}처럼 공백 없이 씁니다. ${c("ls -l")}가 이를 보여 주고, 끝에 ${c('+')}가 있으면 더 많은 권한이 설정되어 있다는 뜻이며 ${c('getfacl')}로 볼 수 있습니다.</p>
      <p>${c('chmod')}로 권한을 바꿉니다. <b>숫자 방식</b>, 즉 ${c("chmod ### filename")}에서는 각 자리(소유자, 그룹, 다른 사용자)가 읽기는 4, 쓰기는 2, 실행은 1을 더하며, 0은 아무 권한도 없음입니다. 그래서 3은 쓰기와 실행, 5는 읽기와 실행, 6은 읽기와 쓰기, 7은 세 가지 모두입니다.</p>
      ${tbl(['command', "ls -l이 보여 주는 것", 'meaning'], numRows)}
      <p>그림은 이 명령을 가상의 파일 ${c(M.PFILE.name)}에 실행합니다. 바뀌는 비트는 빨간색으로 뒤집힙니다.</p>`,
    cam: { target: [ST.perms, 2.8, 0], az: -4, el: 8, dist: 34 }, lit: 'bits9', look: { sym: 0 }, scene: 'perms',
    fig: "숫자로 chmod하기",
  },
  {
    kicker: '5.2', title: "chmod, 기호 방식", sub: "권한을 한 번에 하나씩 추가하거나 제거",
    body: `
      <p class="lede"><b>기호 방식</b>은 ${c("chmod entity+permission filename")}입니다(제거할 때는 ${c('-')}).</p>
      <p>대상: ${c('u')}는 사용자 소유자, ${c('g')}는 그룹, ${c('o')}는 다른 사용자, ${c('a')}는 모두. 권한: ${c('r')}, ${c('w')}, ${c('x')}. 대상과 권한은 한 명령에서 함께 쓸 수 있습니다. ${c("chmod ug+rx testfile")}는 소유자와 그룹에 읽기와 실행을 추가합니다.</p>
      <p>그림은 ${c(M.PFILE.name)}를 ${c(M.rwx(M.SYM_START))}(${M.octal(M.SYM_START)})에서 시작해 다음을 실행합니다.</p>
      ${tbl(['command', 'before', 'after', 'octal'], symRows)}
      <p>+는 추가만 하고 −는 제거만 하므로, 이미 설정된(또는 이미 꺼진) 비트는 그대로 남습니다.</p>
      <p>최소 권한 점검: ${c(M.rwx(M.fromOctal('777')))}(777)는 시스템의 모든 사용자가 파일을 변경하고 실행하게 하며, 파일에 그런 권한이 필요한 경우는 거의 없습니다.</p>`,
    cam: { target: [ST.perms, 2.8, 0], az: 4, el: 8, dist: 34 }, lit: 'term', look: { sym: 1 }, scene: 'perms',
    fig: "기호로 chmod하기",
  },
  {
    kicker: '5.3', title: "대칭 키 암호화와 AES", sub: "하나의 키로 잠그고 엶",
    body: `
      <p class="lede">암호학의 목적은 정보를 숨기는 것입니다. 암호화 알고리즘은 정보인 <b>평문(plaintext)</b>을 미리 정해진 <b>키</b>와 결합해 <b>암호문(ciphertext)</b>을 만들고, 복호화는 이를 되돌립니다.</p>
      <p>가능한 키의 수가 <b>키 공간(keyspace)</b>입니다. 키 공간이 클수록 공격자가 우연히 올바른 키를 찾는 데 더 오래 걸립니다. <b>대칭(symmetric)</b> 알고리즘은 암호화와 복호화에 같은 키를 쓰고, <b>비대칭(asymmetric)</b> 알고리즘은 서로 다른 두 키를 씁니다.</p>
      <p><b>블록(block)</b> 암호화는 고정된 크기의 덩어리를 처리해 입력 블록마다 출력 블록을 만들고, <b>스트림(stream)</b> 암호화는 입력을 한 요소씩 연속해서 처리합니다.</p>
      <p>가장 흔한 대칭 알고리즘은 <b>AES(Advanced Encryption Standard)</b>로, Wi-Fi, 웹 브라우징, 디스크 암호화, 프로세서에서 쓰입니다. ${M.AES.bits}비트(${M.AES.block}바이트) 블록과 ${list(M.AES.keys.map(String))}비트 키를 쓰는 블록 암호이며, 키가 길수록 더 안전하지만 더 느립니다. 그림의 ${M.AES.len}바이트 메시지(가상)는 블록 ${M.AES.blocks}개를 채우고 마지막 블록에는 패딩이 붙습니다.</p>
      <p>암호화는 명령줄에서, AES Crypt 같은 소프트웨어로, 또는 웹 도구로 할 수 있습니다. OpenSSL에서는 입력한 비밀번호에서 키가 만들어집니다.</p>
      ${pre([M.OSSL_ENC, M.OSSL_DEC])}`,
    cam: { target: [ST.aes, 2.0, 0], az: -4, el: 10, dist: 46 }, lit: 'aeskey', look: {}, scene: 'aes',
    fig: "블록 세 개, 키 하나",
  },
  {
    kicker: '5.4', title: "비대칭 키 암호화", sub: "공개 키와 개인 키",
    body: `
      <p class="lede">비대칭 키 암호화를 쓰면 사람들이 <b>공유할 비밀 키를 미리 정하지 않고도</b> 안전하게 통신할 수 있습니다.</p>
      <p>데이터를 받을 각 주체는 먼저 <b>키 쌍</b>을 생성합니다. 길이가 같은 이진 문자열 두 개를 함께 생성하며, 서로 수학적으로 역의 관계입니다. 어느 키로든 암호화할 수 있지만, 복호화는 쌍의 다른 키로만 할 수 있습니다.</p>
      <p>한 키는 <b>공개 키</b>로, 누구나 보고 쓸 수 있게 공개합니다. 다른 키인 <b>개인 키</b>는 안전하게 보관해야 합니다. 노출되거나 공유되거나 도난당하거나 손상되거나 침해되면 그 쌍을 삭제하고 새로 생성해야 합니다. 보안은 개인 키에 달려 있습니다.</p>
      <p>정보를 안전하게 보내려면 보내는 사람이 <b>받는 사람의 공개 키</b>로 암호화합니다. 짝이 되는 개인 키를 가진 받는 사람만 복호화할 수 있습니다. 그림에서는 도청자도 공개 키를 갖고 있지만 도움이 되지 않습니다.</p>
      <p>흔한 비대칭 알고리즘으로는 디지털 서명과 디지털 인증서 등에 쓰이는 <b>RSA</b>와 <b>타원 곡선 암호(ECC)</b>가 있습니다. OpenSSL로 2048비트 RSA 키 쌍을 생성하고, 공개 키를 추출하고, 그것으로 암호화하고, 개인 키로 복호화합니다.</p>
      ${pre(M.OSSL_RSA)}`,
    cam: { target: [ST.pair + 0.6, 1.8, 0.8], az: -4, el: 18, dist: 54 }, lit: 'privkey', look: {}, scene: 'pair',
    fig: "공개 키로 잠그고, 개인 키로 연다",
  },
  {
    kicker: '5.4', title: "키 길이", sub: "비트가 하나 늘 때마다 키 공간이 두 배가 됩니다",
    body: `
      <p class="lede">키가 길수록 키 공간이 커집니다. <i>n</i>비트 키의 키 공간은 2<sup><i>n</i></sup>입니다.</p>
      <p>무작위로 추측하는 공격자는 평균적으로 2<sup><i>n</i></sup>/2 = 2<sup><i>n</i>−1</sup>번, 즉 키 공간의 절반을 추측한 뒤에 키를 찾습니다. 그림에서 큐브 하나가 가능한 키 하나이고, 비트가 하나 늘 때마다 블록이 두 배가 되며, 탐색(파란색)은 절반쯤에서 올바른 키(빨간색)에 닿습니다.</p>
      ${tbl(["비트 수 <i>n</i>", "키 수 2<sup><i>n</i></sup>", "평균 추측 횟수 2<sup><i>n</i>−1</sup>"], keyRows)}
      <p>AES에서는 2<sup>${M.AES.keys[0]}</sup> ≈ ${M.sci(M.keyspace(M.AES.keys[0]))}, 2<sup>${M.AES.keys[2]}</sup> ≈ ${M.sci(M.keyspace(M.AES.keys[2]))}입니다.</p>
      <p>키가 길수록 더 안전하지만 암호화와 복호화에 시간이 더 걸립니다. 컴퓨터는 추측 속도가 계속 빨라지므로, 권장 키 길이는 때때로 늘어납니다.</p>
      <p>키 길이는 <b>같은 알고리즘 안에서만</b> 비교할 수 있습니다. AES 256비트 키가 AES 128비트 키보다 안전하고, RSA 4096비트 키가 RSA 2048비트 키보다 안전하지만, RSA 키와 AES 키는 길이로 비교할 수 없습니다.</p>`,
    cam: { target: [ST.keys + 1.4, 2.6, 0], az: -8, el: 18, dist: 40 }, lit: 'space', look: {}, scene: 'keys',
    fig: "두 배씩 커지는 키 공간",
  },
  {
    kicker: '5.5', title: "설계 단계부터 안전하게, 입력 새니타이즈", sub: "보안을 처음부터 넣고, 사용자가 입력한 것을 정리하기",
    body: `
      <p class="lede"><b>Secure by design(설계부터 안전하게)</b>은 설계를 포함한 제품 개발의 모든 단계에 보안을 넣도록 기업에 요구하는 이니셔티브입니다. 보안을 기술적 기능일 뿐 아니라 설계 원칙으로 삼는 것입니다.</p>
      <p>세 가지 원칙은 다음과 같습니다. 기업은 고객의 요구에 맞는 제품을 만들어 <b>고객 보안 결과에 대한 책임을 지고</b>, 보안 소식과 업데이트를 빠르게 공유하며 <b>철저한 투명성과 책임성을 받아들이고</b>, 보안을 최우선에 두는 <b>조직 구조와 리더십을 구축</b>해야 합니다.</p>
      <p>여기에는 <b>secure by default(기본값부터 안전)</b>도 포함됩니다. 보안 기능이 처음부터 켜져 있어, 사용자가 아무것도 켜지 않아도 소프트웨어와 기기를 안전하게 쓸 수 있습니다.</p>
      <p>애플리케이션은 입력을 처리할 때 보통 작은따옴표, 큰따옴표, 세미콜론 같은 특수한 <b>제어 문자</b>로 입력을 감쌉니다. 프로그램은 입력이 기대한 기준을 충족하고 제어 문자를 포함하지 않는지 확인하는 함수를 거치게 해야 합니다. 이 함수는 악의적일 수 있는 문자를 제거해 입력을 <b>새니타이즈</b>하거나, 사용자에게 오류를 보여 주고 다른 입력을 요청할 수 있습니다. 이는 SQL 인젝션, XSS, 디렉터리 트래버설을 막아 줍니다.</p>
      ${tbl(['typed', "새니타이즈 후", 'result'], M.SAN_IN.map((s, k) => [c(s), c(M.SAN_OUT[k]), k === 2 ? "스크립트가 아닌 텍스트로 표시됨" : rowsN(M.SAN_ROWS[k])]))}`,
    cam: { target: [ST.san - 0.6, 1.8, 0.4], az: -4, el: 14, dist: 44 }, lit: 'sanitizer', look: {}, scene: 'san',
    fig: "제거된 제어 문자",
  },
  {
    kicker: '5.6', title: "데이터에 대한 공격 탐지", sub: "어카운팅, 허니팟, DLP",
    body: `
      <p class="lede">기기는 데이터에 언제 누가 접근했는지 추적하고 기록합니다. 사용자 활동을 기록하고 모니터링하는 것이 <b>어카운팅(accounting)</b>입니다.</p>
      <p>이 로그를 분석하면 데이터에 접근하거나 복사, 이동, 삭제하려는 공격자를 발견할 수 있습니다. 의심스러운 활동에는 평소 접근하지 않는 파일에 접근하기, 사용자의 평소 패턴(시간대, 위치, 기기 종류)을 벗어난 파일 접근, 민감한 파일을 삭제하거나 복사하려는 시도가 있습니다. 그림의 가상 로그는 다음과 같습니다.</p>
      ${pre(M.ACCESS.map(M.accessLine), { r: M.ACCESS.map((r, i) => (r[0] >= '20' ? i : -1)).filter(i => i >= 0) })}
      <p><b>허니팟(honeypot)</b>은 가치 있어 보이지만(카드 번호, PII, 비밀번호) 가짜 데이터만 든 파일입니다. 정당한 이유로 이 파일을 열 일은 없으므로, 어떤 접근이든 악의적 활동의 징후이며 경보를 울립니다. 여기서는 ${M.ALERT_AT + 1}번째 줄, ${c(M.HONEY)}입니다.</p>
      <p>탐지 통제를 고를 때는 <b>비용</b>(허니팟과 해시 검사는 저렴하고, 서드파티 <b>데이터 유출 방지(DLP)</b> 서비스는 조직 전체의 데이터 접근, 사용, 전송을 모니터링해 효과가 크지만 비용이 더 듭니다), 데이터의 <b>민감도 또는 중요도</b>(표적이 될 가능성이 높을수록 더 면밀히 모니터링해야 합니다), 데이터의 <b>분류</b>(개인, 교육, 의료, 금융 데이터는 법적으로 모니터링이 요구되는 경우가 많습니다)를 따져 봅니다.</p>
      <p>시점도 중요합니다. DLP 도구, 허니팟, 실시간 자동 로그 분석은 공격이 일어나는 <b>동안</b> 경보를 울립니다. 로그 분석이 따라가려면 자동화가 필요합니다. 사후 로그 분석과 해시 검사는 공격이 일어난 <b>뒤에</b> 찾아냅니다. 모두 놓칠 수 있습니다. 해시는 변경된 데이터만 탐지할 뿐 변경 없이 열람되거나 훔쳐진 데이터는 탐지하지 못하고, 허니팟은 건드리지 않는 공격자를 놓칩니다.</p>`,
    cam: { target: [ST.honey - 0.8, 2.2, 0], az: -4, el: 10, dist: 54 }, lit: 'honeyfile', look: {}, scene: 'honey',
    fig: "자정에 열린 허니팟",
  },
  {
    kicker: '5.6', title: "파일의 해시 확인하기", sub: "다이제스트가 바뀌면 파일이 바뀐 것입니다",
    body: `
      <p class="lede">암호 해시 함수는 <b>반복 가능</b>합니다. 같은 입력은 항상 같은 출력을 냅니다. 그래서 파일을 해시해 다이제스트를 기록해 두고, 나중에 파일을 다시 해시할 수 있습니다. 두 다이제스트가 다르면 그 사이에 파일이 변경된 것입니다.</p>
      <p>그림에서 가상의 ${c(M.HFILE.name)}에는 “${esc(M.HFILE.before)}”이라고 적혀 있습니다. 이 파일의 SHA-256 다이제스트를 기록합니다.</p>
      ${pre([M.H_BEFORE.slice(0, 32), M.H_BEFORE.slice(32)], { b: [0, 1] })}
      <p>누군가 한 글자를 바꿔 $1,200을 $9,200으로 만듭니다. 다시 해시하면 다음과 같습니다.</p>
      ${pre([M.H_AFTER.slice(0, 32), M.H_AFTER.slice(32)], { r: [0, 1] })}
      <p>두 다이제스트는 16진수 64자리 중 ${M.H_SAME}자리만 같은 자리에 있습니다. 파일이 변경된 것입니다.</p>
      <p>해시는 명령줄, 웹사이트, 전용 소프트웨어로 계산할 수 있습니다.</p>
      ${tbl(['shell', 'command'], M.HASH_CMDS.map(([sh, cmd]) => [sh, c(cmd)]))}`,
    cam: { target: [ST.hash + 0.4, 2.4, 0], az: -4, el: 8, dist: 46 }, lit: 'digests', look: {}, scene: 'hash',
    fig: "한 글자가 바뀌면 다이제스트가 바뀝니다",
  },
  {
    kicker: '5.6', title: "웹 서버 로그 읽기", sub: "애플리케이션 공격은 저마다 흔적을 남깁니다",
    body: `
      <p class="lede">애플리케이션 공격은 사용자 입력에 대한 애플리케이션 로그와 서버 로그를 검토해 찾을 수 있습니다. 그림의 로그(가상, 요청 ${M.LOG.length}건)에는 공격이 하나씩 들어 있습니다.</p>
      ${pre(M.LOG.map(M.logLine), { r: M.LOG_TAGS.map((t, i) => (t ? i : -1)).filter(i => i >= 0) })}
      ${tbl(['attack', 'indicator', 'line'], M.INDICATORS.slice().reverse().map(([nm, , what]) => [nm, esc(what), flagged.filter(f => f[1] === nm).map(f => f[0]).join(', ')]))}
      <p><b>SQL 인젝션</b>: 작은따옴표나 큰따옴표, ${c("OR 1=1")} 같은 불리언 조건, 이중 대시 ${c('--')}(SQL의 주석), WHERE, IN, FROM 같은 (대문자로 쓴) SQL 제어어.</p>
      <p><b>XSS</b>: 사용자 입력에 든 수상한 태그, 특히 ${c('<script>…</script>')}.</p>
      <p><b>디렉터리 트래버설</b>: 경로에 ${c('../')} 시퀀스가 이어진 GET 요청.</p>
      <p><b>버퍼 오버플로</b>: URL, 쿠키, 쿼리 문자열, 또는 전체 요청에 든 긴 문자열. 여기서는 ${n0(M.LONG)}바이트짜리 사용자 이름이 ${M.URL_MAX}바이트(가상의 제한)보다 길어서 표시됩니다.</p>`,
    cam: { target: [ST.logs - 1.4, 2.4, 0], az: -2, el: 4, dist: 44 }, lit: 'weblog', look: {}, scene: 'logs',
    fig: "접근 로그, 공격별로",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  form: { text: "자유 입력란. 사용자는 어떤 문자든 입력할 수 있습니다. 검증이 없으면 모든 문자가 쿼리에 도달합니다.", facts: s => [['typed', esc(M.sqliAt(at(s, 'sqli')).input)]] },
  query: { text: "애플리케이션이 만든 쿼리. 입력이 두 따옴표 사이에 붙여 넣어집니다.", facts: s => [['query', c(M.query(M.sqliAt(at(s, 'sqli')).input))]] },
  users: { text: `users 테이블(가상의 행 ${M.USERS.length}개). 반환된 행이 앞으로 밀려 나옵니다.`, facts: s => { const q = M.sqliAt(at(s, 'sqli')); return [['returned', `${q.rows.length} of ${M.USERS.length}`]]; } },
  drive6: { text: "암호화되지 않은 파일이 든 드라이브. 드라이브에 접근할 수 있는 사람은 누구나 읽을 수 있습니다.", facts: () => M.FILES.map(([o, f]) => [o, f]) },
  acct: { text: "탈취된 계정. 이 계정의 권한이 공격자가 접근할 수 있는 범위를 정합니다.", facts: s => { const f = M.filesAt(at(s, 'files')); return [['privileges', f.admin ? 'administrative' : 'standard'], ["접근 가능한 파일", M.reach(f.admin).filter(Boolean).length]]; } },
  site5: { text: "웹사이트. 댓글 게시판은 게시된 것을 검증 없이 그대로 받아들입니다.", facts: s => [["저장된 스크립트", M.xssAt(at(s, 'xss')).stored ? 'yes' : 'no']] },
  adv5: { text: "공격자가 스크립트를 만들어 링크나 저장된 댓글로 피해자에게 전달합니다.", facts: () => [['script', c(M.XSS.script)]] },
  visitors: { text: "방문자의 브라우저. 스크립트는 여기서 실행되며 브라우저에 저장된 것에 접근합니다.", facts: s => { const x = M.xssAt(at(s, 'xss')); return [['kind', x.stored ? "저장형(Type II)" : "반사형(Type I)"], ["스크립트를 실행함", x.run.filter(r => r > 0.5).length]]; } },
  buffer: { text: `버퍼: ${M.BUF.size}바이트, 고정된 크기.`, facts: s => [['written', `${M.BUF.size}바이트 중 ${Math.min(M.bufAt(at(s, 'buf')).shown.length, M.BUF.size)}바이트`]] },
  adjacent: { text: "버퍼 바로 뒤의 메모리로, 프로그램이 의존하는 다른 데이터가 들어 있습니다. 오버플로가 이를 덮어씁니다.", facts: s => [['overwritten', `${Math.max(0, M.bufAt(at(s, 'buf')).shown.length - M.BUF.size)} bytes`]] },
  bufin: { text: "입력. 경계 검사는 쓰기 전에 입력의 길이를 버퍼의 길이와 비교합니다.", facts: s => { const b = M.bufAt(at(s, 'buf')); return [['length', b.input.length], ['buffer', M.BUF.size]]; } },
  tree: { text: "서버의 파일 시스템, 루트부터.", facts: () => [['images', c(M.BASE)], ['target', c(M.WALK_BAD.at(-1))]] },
  webroot: { text: "웹 루트: 사이트가 제공해야 하는 파일 시스템의 유일한 부분.", facts: () => [["웹 루트", c(M.BASE.split('/').slice(0, 3).join('/'))]] },
  req: { text: "요청된 경로를 한 구간씩 따라간 모습. .. 하나가 디렉터리를 한 단계 올립니다.", facts: s => { const v = M.travAt(at(s, 'trav')); return [['request', c(v.bad ? M.REQ_BAD : M.REQ_OK)], ["해결 음", c(v.path.at(-1))]]; } },
  conf: { text: "기밀성 상실: 허가받지 않은 사람이 파일을 읽었습니다.", facts: () => [['file', M.CIA[0][2]]] },
  integ: { text: "무결성 상실: 파일이 의도한 상태에서 변경되었습니다.", facts: () => [['file', M.CIA[1][2]]] },
  avail: { text: "가용성 상실: 파일이 파괴되거나 암호화되어 다른 사람이 쓸 수 없습니다.", facts: () => [['file', M.CIA[2][2]]] },
  rest: { text: "저장 중인 데이터: 드라이브에 저장됨. 드라이브를 보호하고 데이터를 암호화합니다.", facts: () => [["보호 수단", M.STATES[0][2]]] },
  transit: { text: "전송 중인 데이터: 한 기기에서 다른 기기로 보내지는 중. 매체를 보호하고 데이터를 암호화합니다.", facts: () => [["보호 수단", M.STATES[1][2]]] },
  use: { text: "사용 중인 데이터: 소프트웨어나 사람이 처리하는 중. 암호화되지 않은 상태여야 하므로 접근 통제가 보호합니다.", facts: () => [["보호 수단", M.STATES[2][2]]] },
  data: { text: "각 상태의 같은 데이터. 자물쇠는 그 데이터의 암호화를 나타냅니다.", facts: s => { const d = M.statesAt(at(s, 'states')); return [['state', d.open > 0.5 ? "사용 중" : d.go2 > 0.01 ? "전송 중" : "정지 상태"]]; } },
  recordbox: { text: "가상의 고객 레코드 하나.", facts: () => M.FIELDS.map(([f, k]) => [f, k]) },
  binPII: { text: "개인 식별 정보: 사람을 식별하는 데이터.", facts: () => [['rule', M.LAWS.PII[1]]] },
  binPHI: { text: "보호 대상 건강 정보: 건강, 치료, 진료비 지불에 관한 정보.", facts: () => [['rule', M.LAWS.PHI[1]]] },
  binPCI: { text: "결제 카드 정보: 카드 결제를 처리하는 데 필요한 정보.", facts: () => [['rule', M.LAWS.PCI[1]]] },
  people: { text: "주체들. 각각 역할이 하나씩 부여됩니다(가상).", facts: () => M.PEOPLE.map(([n, r]) => [n, r]) },
  rbac: { text: "역할 검사: 회계 담당자는 급여 소프트웨어를, 엔지니어는 설계 파일을 사용할 수 있습니다.", facts: () => M.OBJECTS.map(([o, r]) => [o, `${r}s`]) },
  rubac: { text: `그 위에 겹친 규칙: 역할과 상관없이 현지 시간 ${hours} 이외에는 급여 접근 불가.`, facts: s => { const h = M.modelsAt(at(s, 'models')).h; return [["현지 시간", M.clock(h)], ['rule', M.inHours(h) ? 'open' : 'closed']]; } },
  objs: { text: "보호 대상 객체.", facts: () => M.OBJECTS.map(([o, r]) => [o, `role: ${r}`]) },
  levels: { text: "관리자가 부여하는 분류 등급. 비분류부터 극비까지.", facts: () => M.LEVELS.map((l, i) => [i + 1, l]) },
  subject: { text: `${M.LEVELS[M.SUBJ]} 등급의 인가를 받은 주체.`, facts: () => [["읽기 가능", M.LEVELS.filter((l, i) => M.blp('read', M.SUBJ, i)).join(', ')], ["쓰기 가능", M.LEVELS.filter((l, i) => M.blp('write', M.SUBJ, i)).join(', ')]] },
  op: { text: "한 번에 한 작업: 정보가 주체 쪽으로 내려오거나(읽기) 주체에서 올라갑니다(쓰기).", facts: s => { const b = M.blpAt(at(s, 'blp')); return [['operation', `${b.op[0]} ${M.LEVELS[b.op[1]]}`], ['result', b.ok ? 'allowed' : 'refused']]; } },
  bits9: { text: "아홉 개의 권한 비트: 소유자, 그룹, 다른 사용자 각각의 r w x. 각 묶음이 8진수 한 자리를 이룹니다(4 + 2 + 1).", facts: s => { const p = M.permsAt(at(s, 'perms'), false); return [['permissions', c(M.rwx(p.mode))], ['octal', M.octal(p.mode)]]; } },
  term: { text: "터미널: chmod 명령과 그 결과를 보여 주는 ls -l.", facts: s => { const p = M.permsAt(at(s, 'perms'), true); return [['command', c(p.cmd)], ["ls -l", c(M.rwx(p.mode))]]; } },
  plain: { text: `평문 ${M.AES.len}바이트를 ${M.AES.block}바이트 블록으로 나눕니다. 마지막 블록은 패딩됩니다.`, facts: () => M.AES.chunks.map((ch, i) => [`block ${i + 1}`, esc(ch)]) },
  aesenc: { text: "AES 암호화: 평문 블록과 키가 들어가면 암호문 블록이 나옵니다.", facts: () => [['block', `${M.AES.bits} bits`], ['command', c(M.OSSL_ENC)]] },
  aesdec: { text: "같은 키로 AES 복호화하면 평문이 돌아옵니다.", facts: () => [['command', c(M.OSSL_DEC)]] },
  aeskey: { text: "두 기계가 함께 쓰는 키 하나: 대칭 키 암호화.", facts: () => [["키 길이", M.AES.keys.join(', ') + ' bits']] },
  sender: { text: "보내는 사람이 받는 사람의 공개 키로 암호화합니다.", facts: () => [['uses', "받는 사람의 공개 키"]] },
  receiver: { text: "받는 사람이 키 쌍을 생성하고, 공개 키는 공개하고 개인 키는 보관합니다.", facts: () => [['command', c(M.OSSL_RSA[0])]] },
  eve: { text: "도청자도 공개 키를 가질 수 있습니다. 하지만 자기가 암호화한 것을 복호화할 수는 없습니다.", facts: () => [["복호화 가능", 'no']] },
  pubkey: { text: "공개 키: 누구나 암호화에 쓸 수 있도록 공개됩니다.", facts: () => [['shared', "모두에게 있음"]] },
  privkey: { text: "개인 키: 안전하게 보관됩니다. 노출되면 그 쌍을 삭제하고 새로 생성합니다.", facts: () => [['shared', "아무에게도 없음"]] },
  msg5: { text: "메시지: 공개 키로 잠그면 암호문이 됩니다.", facts: s => [['state', M.pairAt(at(s, 'pair')).open > 0.5 ? 'decrypted' : M.pairAt(at(s, 'pair')).lock > 0.5 ? 'encrypted' : 'plaintext']] },
  space: { text: "키 공간: 가능한 키마다 큐브 하나. 파란 큐브는 이미 추측한 것이고, 빨간 큐브가 키입니다.", facts: s => { const n = M.keysAt(at(s, 'keys')).n; return [['bits', n], ['keys', M.keyspace(n)], ["평균 추측 횟수", M.avgGuess(n)]]; } },
  sanin: { text: "입력한 그대로의 입력. 제어 문자는 빨간색입니다.", facts: s => [['input', c(M.SAN_IN[M.sanAt(at(s, 'san')).k])]] },
  sanitizer: { text: "검증 함수: 입력을 쓰기 전에 악의적일 수 있는 문자를 제거합니다.", facts: () => [['removes', [...M.CONTROL, ...M.TAGS].map(c).join(' ')]] },
  sanout: { text: "애플리케이션이 실제로 쓰는 입력.", facts: s => { const k = M.sanAt(at(s, 'san')).k; return [['output', c(M.SAN_OUT[k])]]; } },
  acclog: { text: "파일 공유의 접근 로그: 어카운팅. 빨간 줄은 평소 패턴을 벗어난 것입니다.", facts: () => M.ACCESS.map(r => [r[0], `${r[1]} ${r[2]} ${r[3]}`]) },
  share: { text: "파일 공유(가상).", facts: () => [['files', M.SHARE.length]] },
  honeyfile: { text: "허니팟: 가치 있어 보이지만 데이터가 가짜이므로 아무도 열 이유가 없습니다.", facts: s => [['alert', M.honeyAt(at(s, 'honey')).alarm > 0.5 ? `${M.ACCESS[M.ALERT_AT][1]}이(가) 엶` : "아직 없음"]] },
  hfile: { text: "검사 중인 파일.", facts: () => [['before', esc(M.HFILE.before)], ['after', esc(M.HFILE.after)]] },
  hasher5: { text: "SHA-256은 반복 가능하므로, 변경되지 않은 파일은 항상 기록된 다이제스트를 냅니다.", facts: () => [['digest', "256비트, 16진수 64자리"]] },
  digests: { text: "기록된 다이제스트와 새 다이제스트. 빨간 숫자는 다른 자리입니다.", facts: () => [['recorded', c(M.H_BEFORE.slice(0, 16) + '…')], ['now', c(M.H_AFTER.slice(0, 16) + '…')], ["같은 자리", `64 중 ${M.H_SAME}`]] },
  weblog: { text: "웹 서버의 접근 로그(가상). 공격 징후가 있는 줄은 빨갛게 변합니다.", facts: () => flagged.map(([n, t]) => [`line ${n}`, t]) },
  scanner: { text: "검사: 각 줄을 공격별 징후에 대해 검사합니다.", facts: () => M.INDICATORS.map(([nm, , w]) => [nm, esc(w)]) },
};
