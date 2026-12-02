// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, table and query comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const tbl = (cols, rows, pk = []) => `<table class="data"><tr>${cols.map((c, i) => `<th>${pk.includes(i) ? `<u>${c}</u>` : c}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>`;
const S = M.STUDENTS, C = M.COURSES, T = M.TEACHERS, EN = M.ENROL, F = M.FLAT, G = M.AGG.groups, B = M.BANK, VW = M.VIEW;
const f1 = v => v.toFixed(1), f2 = v => v.toFixed(2);

export const PAGES = [
  {
    kicker: "10장 · IB 컴퓨터 과학", title: "데이터베이스", sub: "테이블, 키, 정규화, SQL",
    body: `
      <p class="lede">데이터베이스는 각 사실을 그것이 속한 표에 한 번만 보관하고 표들을 키로 연결합니다. 그래서 프로그램이 정확한 질문을 하고 일관된 답을 하나 얻을 수 있습니다.</p>
      <p>그림은 이 장 내내 쓰는 작은 학교 데이터베이스입니다. <b>Students</b>, <b>Courses</b>, <b>Teachers</b>, 그리고 어느 학생이 어느 과목을 듣는지와 성적(1–7)을 기록하는 <b>Enrolments</b>로 이루어져 있습니다. 수강 등록을 하나씩 따라가면 그 키가 다른 표로 이어지고, 짧은 행 네 개에서 완전한 한 문장의 정보가 만들어집니다.</p>
      <p>이 장은 IB 컴퓨터 과학 주제 A3, 즉 데이터베이스 기초(A3.1), 데이터베이스 설계(A3.2), SQL 데이터베이스 프로그래밍(A3.3)을 다룹니다. 마지막 세 페이지인 집계 함수, 뷰, 트랜잭션은 HL 전용입니다. 여기 나오는 자료는 모두 가상의 것입니다.</p>`,
    cam: { target: [ST.title - 0.45, 0.4, 0], az: -8, el: 6, dist: 37 }, lit: 'tlinks', look: {}, scene: 'title',
    fig: "학교 데이터베이스",
  },
  {
    kicker: "A3.1 · IB 컴퓨터 과학", title: "왜 데이터베이스일까요?", sub: "자료, 정보, 그리고 사실마다 사본 하나",
    body: `
      <p class="lede"><b>자료</b>는 가공하지 않은 값(B12, 6, Ms Rao)이고, <b>정보</b>는 맥락 속에서 의미를 얻은 자료(“Ms Rao는 B12 교실에서 가르칩니다”)입니다. <b>데이터베이스</b>는 서로 관련된 자료를 체계적으로 지속해서 모아 둔 것으로, <b>데이터베이스 관리 시스템</b>(DBMS)이 저장하고, 질의에 답하고, 규칙을 적용하고, 누가 무엇을 읽거나 바꿀 수 있는지 통제합니다.</p>
      <p>그림의 왼쪽은 <b>플랫 파일</b>입니다. 수강 등록마다 한 행인 넓은 표 하나입니다. Ms Rao의 교실이 그의 과목 행마다 ${F.copies.length}번 복사되어 있습니다. 이런 반복이 <b>데이터 중복</b>입니다. 그가 ${F.newRoom}으로 옮기면 서두른 수정이 사본 ${F.edited}개를 바꾸고 ${F.missed.length}개를 놓칩니다. 이제 파일은 서로 다른 두 가지를 말하게 되고, <b>데이터 일관성</b>이 깨집니다(<i>갱신 이상</i>).</p>
      <p><b>관계형 데이터베이스</b>는 각 사실을 한 번만 저장합니다. 그의 교실은 Teachers의 한 행에만 있고, 바꾸는 일도 갱신 한 번이며, 그 값이 필요한 모든 질의가 새 값을 봅니다.</p>
      <p>장점은 중복이 적고, DBMS가 일관성과 무결성을 보장하며, 여러 사용자가 동시에 쓸 수 있고, 접근 권한으로 보안을 유지하며, 질의 언어가 있다는 것입니다. 단점은 설계에 드는 노력, 운영하고 유지할 DBMS, 나뉜 것을 다시 합치는 조인입니다.</p>`,
    cam: { target: [ST.flat - 0.7, 0.4, 0], az: -8, el: 6, dist: 34 }, lit: 'flatcopies', look: {}, scene: 'flat',
    fig: "사실 하나, 사본 여섯 개",
  },
  {
    kicker: "A3.1 · IB 컴퓨터 과학", title: "테이블, 레코드, 필드", sub: "그리고 기본 키",
    body: `
      <p class="lede">관계형 데이터베이스는 <b>표</b>(릴레이션)의 집합입니다. 각 <b>레코드</b>(행, 튜플)는 하나의 대상, 즉 학생 한 명이고, 각 <b>필드</b>(열, 속성)는 모든 레코드가 가진 한 가지 속성, 즉 모든 학생의 이름입니다.</p>
      ${tbl(S.cols, S.rows, [0])}
      <p><b>기본 키</b>(밑줄)는 값이 레코드를 정확히 하나로 식별하는 필드 또는 필드의 집합입니다. <b>유일</b>해야 하고 <b>널이 아니어야</b> 합니다(비어 있으면 안 됩니다). 이름은 두 학생이 같을 수 있어서 좋지 않은 키이고, 생성된 <code>student_id</code>는 좋은 키입니다.</p>
      <p>그림은 레코드, 필드, 키 순서로 불을 켭니다. 마지막으로 <code>student_id</code> ${M.DUP[0]}인 새 행이 들어옵니다. 그 키는 이미 ${M.student(M.DUP[0])[1]}의 것이므로 DBMS가 삽입을 거부합니다. 이것이 <b>엔터티 무결성</b>입니다.</p>
      <p><b>후보 키</b>는 기본 키가 될 수 있는 모든 필드 집합이고, <b>보조 키</b>는 검색이나 정렬에 쓰는 필드로 유일할 필요가 없습니다(<code>name</code> 같은 것).</p>`,
    cam: { target: [ST.parts - 1.0, 0.4, 0], az: -8, el: 6, dist: 30 }, lit: 'precord', look: {}, scene: 'parts',
    fig: "레코드, 필드, 키",
  },
  {
    kicker: "A3.1 · IB 컴퓨터 과학", title: "외래 키와 복합 키", sub: "테이블이 서로를 가리키는 방법",
    body: `
      <p class="lede"><b>외래 키</b>는 한 표의 필드로서, 그 값이 다른 표의 기본 키와 일치해야 합니다. 관계형 데이터베이스가 행을 복사하지 않고 연결하는 방법입니다.</p>
      <p>Enrolments에서 <code>student_id</code>는 Students의 외래 키이고 <code>course_id</code>는 Courses의 외래 키입니다. 그림은 수강 등록 ${EN.rows.length}건을 따라갑니다. 각 건의 키가 그것이 가리키는 학생 한 명과 과목 하나로 이어집니다.</p>
      <p>Enrolments에서 어느 필드도 유일하지 않습니다. 학생 101은 두 번 나오고, CS는 ${EN.rows.filter(r => r[1] === 'CS').length}번 나옵니다. 하지만 (<code>student_id</code>, <code>course_id</code>)라는 <i>쌍</i>은 유일하므로 기본 키입니다. 둘 이상의 필드로 이루어진 키를 <b>복합 키</b>(결합 키, 연쇄 키라고도 함)라고 합니다.</p>
      <p><b>참조 무결성</b>: 모든 외래 키 값은 그것이 가리키는 표에 기본 키로 존재해야 합니다. DBMS는 존재하지 않는 과목에 대한 수강 등록을 거부하고, 수강 등록이 아직 가리키고 있는 과목의 삭제도 거부합니다(또는 연쇄 삭제합니다).</p>`,
    cam: { target: [ST.keys - 0.5, 0.5, 0], az: -8, el: 6, dist: 35 }, lit: 'klinks', look: {}, scene: 'keys',
    fig: "가리키는 키",
  },
  {
    kicker: "A3.1 · IB 컴퓨터 과학", title: "관계와 ER 다이어그램", sub: "일대일, 일대다, 다대다",
    body: `
      <p class="lede"><b>개체-관계 다이어그램</b>(ERD)은 각 개체(데이터베이스가 저장하는 대상이며 표가 됨)를 상자로, 각 관계를 선으로 그리고, 선의 끝은 개수를 나타냅니다. <b>하나</b>는 막대, <b>여럿</b>은 까마귀 발 모양입니다.</p>
      <table class="data"><tr><th>관계</th><th>유형</th><th>의미</th></tr>${M.REL.map(([a, b, t, m]) => `<tr><td>${a} – ${b}</td><td>${t}</td><td>${m}</td></tr>`).join('')}</table>
      <p>학생과 과목은 <b>다대다</b>(M:N)입니다. 학생은 여러 과목을 듣고 과목에는 여러 학생이 있습니다. 관계형 표는 이를 직접 담을 수 없습니다. 한 행은 필드마다 외래 키 값을 하나만 가질 수 있기 때문입니다. 그래서 그림은 M:N 선을 <b>연결 엔터티</b>(연관 표)인 Enrolment로 바꾸고, 양쪽에 일대다 선으로 연결합니다. 그 키는 외래 키 두 개의 쌍이며, 성적처럼 짝에 관한 사실을 두기에 알맞은 자리입니다.</p>
      <p>ERD는 <b>개념 스키마</b>(데이터가 뜻하는 것)에 속합니다. <b>논리 스키마</b>는 이를 표, 필드, 키, 자료형으로 바꾸고, <b>물리 스키마</b>는 DBMS가 이를 디스크에 저장하는 방식(파일, 인덱스)입니다.</p>`,
    cam: { target: [ST.erd, 0.2, 0], az: -8, el: 6, dist: 32 }, lit: 'elines', look: {}, scene: 'erd',
    fig: "다대다 관계 풀기",
  },
  {
    kicker: "A3.2 · IB 컴퓨터 과학", title: "자료형과 무결성", sub: "필드마다 자료형이, 테이블마다 규칙이 있습니다",
    body: `
      <p class="lede">각 필드에는 <b>자료형</b>이 있어서 담을 수 있는 것과 저장하고 비교하는 방식이 정해집니다. 흔한 SQL 자료형은 숫자용 <code>INTEGER</code>, <code>DECIMAL(p, s)</code>, <code>REAL</code>, 텍스트용 <code>CHAR(n)</code>(고정 길이)과 <code>VARCHAR(n)</code>(최대 n자), <code>DATE</code>/<code>TIME</code>, <code>BOOLEAN</code>입니다.</p>
      <p>표와 그 규칙은 <b>데이터 정의 언어</b>(DDL)로 정의합니다.</p>
      ${code(["CREATE TABLE Enrolments (", "  student_id INTEGER REFERENCES Students(student_id),", "  course_id  CHAR(2) REFERENCES Courses(course_id),", "  grade      INTEGER NOT NULL CHECK (grade BETWEEN 1 AND 7),", "  PRIMARY KEY (student_id, course_id)", ');'])}
      <p>그림은 삽입을 ${M.TRIES.length}번 시도합니다. (${M.TRIES[0].row.join(', ')})은 모든 규칙을 통과합니다. (${M.TRIES[1].row.join(', ')})은 <code>CHECK</code>(<b>유효성 검사</b> 규칙)에 실패하고, (${M.TRIES[2].row.join(', ')})은 존재하지 않는 과목을 가리키며(참조 무결성), (${M.TRIES[3].row.join(', ')})은 <code>INTEGER</code> 필드에 텍스트를 넣습니다.</p>
      <p><b>데이터 무결성</b>은 자료가 정확하고 일관된 상태입니다. 제약 조건이 이를 지킵니다. 자료형, <code>NOT NULL</code>, <code>UNIQUE</code>, <code>CHECK</code>, 기본 키(엔터티 무결성), 외래 키(참조 무결성)가 그것입니다. 유효성 검사는 자료가 타당한지 확인할 뿐 사실인지는 확인하지 않습니다. 6점을 받은 학생에게 성적 5를 입력해도 모든 규칙을 통과합니다.</p>`,
    cam: { target: [ST.types + 0.6, 0.4, 0], az: -8, el: 6, dist: 31 }, lit: 'tnew', look: {}, scene: 'types',
    fig: "규칙으로 검사되는 삽입",
  },
  {
    kicker: "A3.2 · IB 컴퓨터 과학", title: "제1정규형", sub: "셀 하나에 값 하나",
    body: `
      <p class="lede"><b>정규화</b>는 중복을 없애도록 표를 한 단계(정규형)씩 정리하는 일입니다. 각 단계는 한 종류의 종속성을 바로잡습니다.</p>
      <p>정규화하지 않으면 학생의 과목이 목록으로 한 셀에 들어 있습니다. Ana의 것은 “${M.UNF[0].cs.join(', ')}”입니다. 이것이 <b>반복 그룹</b>입니다. 검색하거나 세거나 과목마다 성적을 붙이기가 쉽지 않습니다.</p>
      <p>표가 <b>제1정규형</b>(1NF)이 되려면 모든 필드가 원자값 하나를 담고, 반복 그룹이 없고, 모든 레코드가 유일해야 합니다(기본 키가 있음). 그림은 각 목록을 과목마다 한 행으로 펼칩니다. ${M.UNF.length}행이 ${M.NF1.rows.length}행이 됩니다. 이제 유일한 필드가 하나도 없으므로 키는 복합 키(<code>student_id</code>, <code>course_id</code>)입니다.</p>
      <p>다음 두 페이지에서 쓸 1NF 표이며, 각 과목의 교사와 교실이 있습니다.</p>
      ${tbl(M.NF1.cols, M.NF1.rows.slice(0, 4).concat([['…', '…', '…', '…', '…', '…']]), [0, 2])}
      <p>행 ${M.NF1.rows.length}개 × 필드 ${M.NF1.cols.length}개 = 셀 ${M.NF1.cells}개이고 중복이 여전히 많습니다. Ana의 이름은 ${M.nameCopies.nf1}번, 교사 T1의 교실은 ${M.roomCopies.nf1}번 나옵니다.</p>`,
    cam: { target: [ST.nf1 + 0.6, 0.6, 0], az: -8, el: 6, dist: 30 }, lit: 'unf', look: {}, scene: 'nf1',
    fig: "행으로 풀어 낸 목록",
  },
  {
    kicker: "A3.2 · IB 컴퓨터 과학", title: "제2정규형", sub: "모든 필드가 키 전체에 종속됩니다",
    body: `
      <p class="lede">표가 <b>제2정규형</b>(2NF)이 되려면 1NF이면서 키가 아닌 모든 필드가 기본 키의 일부가 아니라 <b>전체</b>에 종속되어야 합니다. 복합 키만 부분을 가질 수 있으므로, 키가 필드 하나인 1NF 표는 이미 2NF입니다.</p>
      <p>1NF 표의 키는 (<code>student_id</code>, <code>course_id</code>)입니다. 키가 아닌 필드를 하나씩 확인합니다.</p>
      <table class="data"><tr><th>필드</th><th>종속 대상</th><th>따라서</th></tr>
        <tr><td>name</td><td>student_id만</td><td>부분 종속: Students로 이동</td></tr>
        <tr><td>teacher_id, room</td><td>course_id만</td><td>부분 종속: Courses로 이동</td></tr>
        <tr><td>grade</td><td>둘 다</td><td>Enrolments에 남음</td></tr></table>
      <p>그림은 각 셀을 새 표로 보내고, 사본이 합쳐집니다. Students는 ${M.NF2.students.length}행, Courses는 ${M.NF2.courses.length}행이며 Enrolments는 ${M.NF2.enrol.length}행을 유지합니다. Ana의 이름은 ${M.nameCopies.nf1}번이 아니라 ${M.nameCopies.nf2}번 저장되고, T1의 교실은 ${M.roomCopies.nf1}번이 아니라 ${M.roomCopies.nf2}번 저장됩니다.</p>
      <p>이렇게 나누는 것은 <b>무손실</b>입니다. 세 표를 키로 조인하면 원래의 모든 행이 되돌아옵니다.</p>`,
    cam: { target: [ST.nf2, 0.6, 0], az: -8, el: 6, dist: 34 }, lit: 'nf2', look: {}, scene: 'nf2',
    fig: "제거된 부분 종속",
  },
  {
    kicker: "A3.2 · IB 컴퓨터 과학", title: "제3정규형", sub: "키가 아닌 다른 필드에 종속되는 필드가 없음",
    body: `
      <p class="lede">표가 <b>제3정규형</b>(3NF)이 되려면 2NF이면서 <b>이행 종속</b>이 없어야 합니다. 키가 아닌 필드가 키가 아닌 다른 필드에 종속되어서는 안 됩니다. 비공식적으로는 모든 키가 아닌 필드가 “키에, 키 전체에, 오직 키에만” 종속된다는 뜻입니다.</p>
      <p>2NF 이후의 Courses에도 하나가 남아 있습니다. <code>course_id</code> → <code>teacher_id</code> → <code>room</code>. 교실은 과목이 아니라 교사에게 속하므로, T1의 교실은 그가 가르치는 과목마다 한 번씩(${M.roomCopies.nf2}번) 저장됩니다. 그림은 <code>room</code>을 <code>teacher_id</code>를 키로 하는 새 Teachers 표로 옮기며, 그 키는 외래 키로 Courses에 남습니다. 이제 T1의 교실은 ${M.roomCopies.nf3}번 저장됩니다.</p>
      <p>3NF의 결과는 다음과 같습니다.</p>
      ${tbl(['student_id', 'name'], M.NF2.students.slice(0, 2).concat([['…', '…']]), [0])}
      ${tbl(['course_id', 'teacher_id'], M.NF3.courses, [0])}
      ${tbl(['teacher_id', 'room'], M.NF3.teachers, [0])}
      <p>여기에 Enrolments (<u>student_id</u>, <u>course_id</u>, grade)가 더해집니다. <b>비정규화</b>는 일부러 한 단계 되돌아가서, 읽기가 많은 시스템(보고서나 데이터 웨어하우스)에서 비싼 조인을 피하려고 사본을 저장하며, 그 대가로 사본의 일관성을 유지해야 합니다.</p>`,
    cam: { target: [ST.nf3, 0.9, 0], az: -8, el: 6, dist: 27 }, lit: 'nf3', look: {}, scene: 'nf3',
    fig: "제거된 이행적 종속",
  },
  {
    kicker: "A3.3 · IB 컴퓨터 과학", title: "SELECT, WHERE, ORDER BY", sub: "테이블에 질문하기",
    body: `
      <p class="lede"><b>SQL</b>(구조적 질의 언어)에는 구조를 정의하는 <b>DDL</b> 부분(<code>CREATE</code>, <code>ALTER</code>, <code>DROP</code>)과 자료를 질의하고 바꾸는 <b>DML</b> 부분(<code>SELECT</code>, <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>)이 있습니다.</p>
      ${code(M.SELECT)}
      <p><code>FROM</code>은 표를 지정하고, <code>WHERE</code>는 조건이 참인 행만 남기고, <code>SELECT</code>는 반환할 필드를 나열하고, <code>ORDER BY … DESC</code>는 높은 것부터 정렬합니다(기본값인 <code>ASC</code>는 낮은 것부터). 그림은 행 ${EN.rows.length}개를 모두 검사하고 ${M.SELECT.out.length}개가 통과해 정렬되어 나옵니다.</p>
      ${tbl(['student_id', 'grade'], M.SELECT.out)}
      <p>조건은 <code>AND</code>, <code>OR</code>, <code>NOT</code>으로 결합하고 <code>=</code>, <code>&lt;&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>BETWEEN</code>, <code>IN (…)</code>, <code>LIKE</code>(<code>%</code>는 임의의 문자열: <code>name LIKE 'C%'</code>)로 비교합니다. <code>SELECT *</code>는 모든 필드를 반환하고 <code>SELECT DISTINCT</code>는 중복 행을 없앱니다.</p>
      <p>Python에서는 표준 <code>sqlite3</code> 모듈을 씁니다(<code>?</code> 자리 표시자가 값을 SQL 텍스트 밖에 두어 SQL 삽입 공격을 막습니다).</p>
      ${code(M.PY)}
      <p>Java에서는 같은 질의를 JDBC로 실행하며, <code>PreparedStatement</code>와 그 <code>setString(1, "CS")</code>를 쓰고 행은 <code>ResultSet</code>에서 읽습니다.</p>`,
    cam: { target: [ST.select - 1.4, 1.0, 0], az: -6, el: 4, dist: 34 }, lit: 'sresult', look: {}, scene: 'select',
    fig: "쿼리를 통과하는 행",
  },
  {
    kicker: "A3.3 · IB 컴퓨터 과학", title: "테이블 결합", sub: "외래 키를 그 기본 키에 맞춤",
    body: `
      <p class="lede">정규화된 자료는 여러 표로 나뉘어 있습니다. <b>조인</b>은 키가 같은 행을 맞춰서 하나의 질의를 위해 다시 합칩니다.</p>
      ${code(M.JOIN)}
      <p>CS의 수강 등록마다 DBMS는 <code>student_id</code>가 그 등록의 것과 같은 학생을 찾아 양쪽 필드로 결과 행 하나를 만듭니다. 그림은 일치를 하나씩 그립니다.</p>
      ${tbl(['name', 'grade'], M.JOIN.out)}
      <p>두 표에 이름이 같은 필드가 있을 때는 필드를 <code>Table.field</code>로 씁니다. 이것은 <b>내부 조인</b>입니다. 반대쪽에 일치하는 것이 없는 행(CS 수강 등록이 없는 학생)은 빠집니다.</p>
      <p>같은 결과를 <code>FROM</code>에 두 표를 모두 쓰고 <code>WHERE</code>에 일치 조건을 써서 만들 수도 있습니다. <code>FROM Students, Enrolments WHERE Students.student_id = Enrolments.student_id AND …</code>. 일치 조건을 잊으면 모든 행이 모든 행과 짝지어져 ${S.rows.length} × ${EN.rows.length} = ${S.rows.length * EN.rows.length}행이 되고, 거의 전부 의미가 없습니다.</p>`,
    cam: { target: [ST.join - 1.4, 1.2, 0], az: -6, el: 4, dist: 35 }, lit: 'jresult', look: {}, scene: 'join',
    fig: "일치하는 것끼리 하나씩 이루어지는 조인",
  },
  {
    kicker: "A3.3 · IB 컴퓨터 과학", title: "INSERT, UPDATE, DELETE", sub: "데이터 바꾸기",
    body: `
      <p class="lede">DML 문 세 가지가 표의 내용을 바꿉니다. 그림은 Students에서 이들을 차례로 실행합니다.</p>
      ${code(M.DML)}
      <p><code>INSERT INTO … VALUES (…)</code>는 행을 추가합니다(${S.rows.length}행이 ${M.DML.rowsAfter[0]}행이 됨). 값은 모든 제약 조건을 만족해야 합니다. <code>UPDATE … SET … WHERE</code>는 <code>WHERE</code>에 일치하는 모든 행의 필드를 바꿉니다. 여기서는 한 행입니다. <code>DELETE FROM … WHERE</code>는 일치하는 모든 행을 지웁니다(${M.DML.rowsAfter[2]}행으로 돌아감).</p>
      <p>위험한 부분은 <code>WHERE</code>입니다. <code>WHERE</code> 없는 <code>UPDATE Students SET year = 12;</code>는 ${S.rows.length + 1}개 행을 모두 바꾸고, <code>DELETE FROM Students;</code>는 표를 비웁니다. 기본 키로 일치시키면 정확히 한 행만 바뀝니다.</p>
      <p>수강 등록이 남아 있는 학생을 삭제하면 외래 키가 아무것도 가리키지 않게 됩니다. 참조 무결성에 따라 DBMS가 이를 거부하거나, 키를 <code>ON DELETE CASCADE</code>로 선언했다면 수강 등록도 함께 삭제합니다.</p>`,
    cam: { target: [ST.dml - 1.0, 1.0, 0], az: -6, el: 4, dist: 33 }, lit: 'dnew', look: {}, scene: 'dml',
    fig: "추가, 변경, 삭제된 행",
  },
  {
    kicker: "A3.3 · IB 컴퓨터 과학 HL", title: "집계 함수", sub: "COUNT, SUM, AVG, GROUP BY, HAVING",
    body: `
      <p class="lede"><b>집계 함수</b>는 여러 행을 값 하나로 줄입니다. <code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MAX</code>, <code>MIN</code>. Enrolments 전체에서 <code>COUNT(*)</code>는 ${M.AGG.all.count}, <code>SUM(grade)</code>는 ${M.AGG.all.sum}, <code>AVG(grade)</code>는 ${f2(M.AGG.all.avg)}입니다.</p>
      ${code(M.AGG)}
      <p><code>GROUP BY course_id</code>는 행을 과목마다 한 그룹으로 나눕니다. 그다음 각 집계가 그룹별로 계산되어 요약 행이 하나씩 나옵니다. <code>HAVING</code>은 집계 후에 <i>그룹</i>을 거르고, <code>WHERE</code>는 집계 전에 <i>행</i>을 거릅니다.</p>
      <table class="data"><tr><th>course_id</th><th>성적</th><th>COUNT(*)</th><th>SUM</th><th>AVG(grade)</th><th>HAVING COUNT(*) ≥ ${M.AGG.min}</th></tr>
        ${G.map(g => `<tr><td>${g.c}</td><td>${g.grades.join(', ')}</td><td>${g.count}</td><td>${g.sum}</td><td>${f2(g.avg)}</td><td>${g.keep ? 'kept' : 'dropped'}</td></tr>`).join('')}</table>
      <p>따라서 질의는 ${M.AGG.out.length}행을 반환합니다. 집계에 대한 조건(<code>COUNT(*) &gt;= 3</code>)은 <code>WHERE</code>에 쓸 수 없습니다. <code>WHERE</code>가 실행될 때는 아직 그룹이 없기 때문입니다.</p>`,
    cam: { target: [ST.agg - 0.4, 1.0, 0], az: -6, el: 4, dist: 35 }, lit: 'agroups', look: {}, scene: 'agg',
    fig: "그룹으로 묶여 요약된 행",
  },
  {
    kicker: "A3.3 · IB 컴퓨터 과학 HL", title: 'Views', sub: "테이블처럼 보이는 저장된 쿼리",
    body: `
      <p class="lede"><b>뷰</b>는 이름을 붙여 저장한 질의입니다. 표처럼 읽지만 자체 행은 저장하지 않습니다. 쓸 때마다 DBMS가 기본 표를 대상으로 그 질의를 실행합니다.</p>
      ${code(M.VIEW)}
      <p>이후 <code>SELECT * FROM CSGrades ORDER BY grade DESC;</code>는 표에 대한 질의처럼 작동합니다. 그림에서 Fay의 성적이 기본 표에서 ${VW.from}에서 ${VW.to}로 바뀌면, 뷰는 질의이므로 다음에 읽을 때 ${VW.to}을 보여 줍니다. 복사하거나 맞춰 둘 것이 없습니다.</p>
      <p>뷰는 다음 용도로 씁니다.</p>
      <ul><li>많은 사용자가 필요로 하는 복잡한 조인을 이름 하나로 <b>단순화</b>하기.</li>
        <li>자료를 <b>보호</b>하기: 사용자에게 표가 아니라 뷰에 대한 접근 권한을 줄 수 있어서, 선택된 필드 ${VW.cols}개와 CS 행만 보이고 나머지 ${VW.hidden}개 필드는 보이지 않습니다.</li>
        <li>밑의 표 구조가 바뀌어도 <b>프로그램이 계속 작동하게</b> 하기.</li></ul>
      <p><b>구체화 뷰</b>는 속도를 위해 결과를 실제로 저장하며, 기본 자료가 바뀌면 새로 고쳐야 합니다.</p>`,
    cam: { target: [ST.view - 1.4, 1.0, 0], az: -6, el: 4, dist: 34 }, lit: 'vview', look: {}, scene: 'view',
    fig: "뷰는 원본 테이블을 따라갑니다",
  },
  {
    kicker: "A3.3 · IB 컴퓨터 과학 HL", title: "트랜잭션과 ACID", sub: "전부 되거나, 전혀 안 되거나",
    body: `
      <p class="lede"><b>트랜잭션</b>은 DBMS가 하나의 단위로 다루는 연산의 묶음입니다. 계좌 A에서 계좌 B로 ${B.x}을(를) 옮기는 일은 두 번의 갱신이며, 중간에 멈추면 돈이 사라집니다.</p>
      ${code(M.TXN)}
      <p>그림의 첫 번째 실행에서는 출금 직후에 시스템이 멈춥니다. 그러면 DBMS가 <b>롤백</b>합니다. A는 ${B.a}(으)로 돌아가고, 아무 일도 없었던 것처럼 됩니다. 두 번째 실행에서는 두 갱신이 모두 끝나고 <code>COMMIT</code>이 이를 영구적으로 만듭니다. A는 ${B.a - B.x}, B는 ${B.b + B.x}입니다. 합계는 전후 모두 ${B.total}이며, 끝나지 않은 트랜잭션 안에서만 ${B.total - B.x}입니다.</p>
      <p>트랜잭션은 <b>ACID</b>라는 네 가지 성질을 보장합니다.</p>
      <table class="data"><tr><th>성질</th><th>의미</th></tr>
        <tr><td>원자성(Atomicity)</td><td>트랜잭션의 모든 작업이 일어나거나, 하나도 일어나지 않습니다(롤백이 일부만 실행된 것을 되돌립니다)</td></tr>
        <tr><td>일관성(Consistency)</td><td>데이터베이스를 하나의 유효한 상태에서 다른 유효한 상태로 옮깁니다. 끝난 뒤에는 모든 제약 조건이 지켜집니다</td></tr>
        <tr><td>격리성(Isolation)</td><td>동시에 실행되는 트랜잭션은 서로의 끝나지 않은 변경을 보지 못합니다. 결과는 한 번에 하나씩 실행한 것과 같습니다</td></tr>
        <tr><td>지속성(Durability)</td><td>커밋된 변경은 시스템 충돌이나 정전 뒤에도 남습니다(먼저 디스크의 로그에 기록됩니다)</td></tr></table>
      <p>격리성은 <b>잠금</b>으로 지켜집니다. 직원 두 명이 마지막 남은 좌석을 동시에 예약할 때 둘 다 성공해서는 안 됩니다. 잠금이 없으면 한 트랜잭션의 갱신이 다른 트랜잭션의 갱신을 덮어쓸 수 있습니다(갱신 손실).</p>`,
    cam: { target: [ST.acid - 1.6, 1.4, 0], az: -6, el: 4, dist: 31 }, lit: 'achunk', look: {}, scene: 'acid',
    fig: "롤백된 뒤 커밋된 이체",
  },
];

const enrolOf = s => EN.rows[M.keysAt(M.U(s, 'title')).i];
export const PLATES = {
  tstudents: { text: "학생마다 한 행입니다. student_id가 기본 키이므로 두 학생이 같은 값을 가질 수 없습니다.", facts: () => [['rows', S.rows.length], ['fields', S.cols.join(', ')]] },
  tenrol: { text: "학생과 과목의 조합마다 한 행입니다. 외래 키 두 개와 성적을 담고 있으며, 성적은 이 짝에만 속하는 유일한 사실입니다.", facts: s => { const e = enrolOf(s); return [['rows', EN.rows.length], ["이 행", `(${e[0]}, ${e[1]}, ${e[2]})`]]; } },
  tcourses: { text: "과목마다 한 행입니다. teacher_id는 Teachers를 가리키는 외래 키입니다.", facts: () => [['rows', C.rows.length]] },
  tteachers: { text: "교사마다 한 행입니다. 각 교실은 여기에만 저장됩니다.", facts: () => [['rows', T.rows.length]] },
  tlinks: { text: "외래 키는 다른 테이블의 기본 키 값을 가집니다. 키를 따라가면 짧은 행들로부터 전체 모습을 다시 만들 수 있습니다.", facts: s => { const e = enrolOf(s), c = M.course(e[1]); return [['student', M.student(e[0])[1]], ['course', c[1]], ['teacher', M.teacher(c[2])[1]]]; } },
  flatfile: { text: "플랫 파일입니다. 테이블 하나에 모든 것이 들어 있어서, 교사에 관한 사실이 그 교사가 나오는 모든 행에서 반복됩니다.", facts: () => [['rows', F.rows.length], ["한 교실의 사본들", F.copies.length]] },
  flatcopies: { text: `${F.t}의 과목에 해당하는 모든 행이 그 교실을 반복합니다. 교실을 바꾸면 모든 복사본을 함께 바꿔야 합니다.`, facts: s => { const a = M.flatAt(M.U(s, 'flat')); return [['copies', F.copies.length], ['updated', Math.min(F.edited, Math.floor(a.done + 1e-9))], ['missed', a.clash > 0.5 ? F.missed.length : 0]]; } },
  flatrel: { text: "관계형 설계에서는 교실이 Teachers에 한 번만 저장됩니다. 한 번만 고치면 되고, 어긋나는 데이터가 남지 않습니다.", facts: () => [["그 교실의 사본들", 1]] },
  ptable: { text: "테이블(릴레이션)입니다. 레코드는 행, 필드는 열입니다. 밑줄 친 필드가 기본 키입니다.", facts: () => [['records', S.rows.length], ['fields', S.cols.length], ["기본 키", 'student_id']] },
  precord: { text: "레코드는 한 행이고, 필드는 한 열이며, 기본 키는 각 레코드를 구별합니다.", facts: s => { const a = M.partsAt(M.U(s, 'parts')); return [['showing', ["레코드 하나", "들판", "기본 키", "거부된 삽입"][a.k]]]; } },
  pnew: { text: `키 ${M.DUP[0]}이(가) 이미 쓰이고 있는 삽입입니다. 기본 키는 고유해야 하므로 DBMS가 거부합니다.`, facts: () => [["새 행", M.DUP.join(', ')], ["이미 사용 중인 키", M.student(M.DUP[0])[1]]] },
  kstudents: { text: "student_id 외래 키가 가리키는 테이블입니다.", facts: () => [["기본 키", 'student_id']] },
  kenrol: { text: "외래 키 두 개가 함께 복합 기본 키를 이룹니다. 같은 짝이 두 번 나타나지 않습니다.", facts: s => { const e = EN.rows[M.keysAt(M.U(s, 'keys')).i]; return [['key', `(${e[0]}, ${e[1]})`], ["서로 다른 쌍", new Set(EN.rows.map(r => `${r[0]}${r[1]}`)).size], ['rows', EN.rows.length]]; } },
  kcourses: { text: "course_id 외래 키가 가리키는 테이블입니다.", facts: () => [["기본 키", 'course_id']] },
  klinks: { text: "모든 외래 키 값은 이미 있는 기본 키와 일치해야 합니다. 이것이 참조 무결성입니다.", facts: s => { const e = EN.rows[M.keysAt(M.U(s, 'keys')).i]; return [['student_id', `${e[0]} → ${M.student(e[0])[1]}`], ['course_id', `${e[1]} → ${M.course(e[1])[1]}`]]; } },
  estudent: { text: "엔티티: 테이블 Students가 됩니다.", facts: () => [['attributes', S.cols.join(', ')]] },
  ecourse: { text: "엔티티: 테이블 Courses가 됩니다.", facts: () => [['attributes', C.cols.join(', ')]] },
  eenrol: { text: "연결(결합) 엔티티입니다. 다대다 관계 하나를 일대다 관계 두 개로 바꿔 줍니다.", facts: () => [['key', "(student_id, course_id)"], ["여기의 행", EN.rows.length]] },
  eteacher: { text: "엔티티입니다. 교사 한 명이 여러 과목을 가르칩니다.", facts: () => [['attributes', T.cols.join(', ')]] },
  elocker: { text: "일대일 관계입니다. 학생마다 사물함이 하나, 사물함마다 학생이 한 명입니다.", facts: () => [['relationship', '1:1']] },
  elines: { text: "관계선입니다. 막대는 “일” 쪽 끝, 까마귀 발은 “다” 쪽 끝을 나타냅니다.", facts: s => [['Student–Course', M.erdAt(M.U(s, 'erd')).split > 0.5 ? "Enrolment로 해결됨" : 'M:N'], ['Teacher–Course', '1:M']] },
  ttable: { text: "스키마는 각 필드에 자료형을, 테이블에 제약 조건을 정해 줍니다.", facts: () => M.TYPES.map(([f, t, c]) => [f, `${t}, ${c}`]) },
  tnew: { text: "삽입은 저장되기 전에 모든 규칙에 대해 검사됩니다.", facts: s => { const t = M.TRIES[M.typesAt(M.U(s, 'types')).k]; return [['row', t.row.join(', ')], ['result', t.why]]; } },
  unf: { text: "한 셀 안의 목록은 반복 그룹입니다. 제1정규형(1NF)은 값마다 따로 행을 줍니다.", facts: s => M.nf1At(M.U(s, 'nf1')).split > 0.5 ? [['rows', M.NF1.rows.length], ['key', "(student_id, course_id)"]] : [['rows', M.UNF.length], ["셀 하나에 든 과목", "목록"]] },
  nf2: { text: "복합 키의 일부에만 종속되는 필드는 그 일부를 키로 하는 테이블로 옮깁니다. 중복된 복사본이 합쳐집니다.", facts: () => [["학생들", `${M.NF2.students.length} rows`], ["Enrolments", `${M.NF2.enrol.length} rows`], ["Courses", `${M.NF2.courses.length} rows`], ["Ana의 이름 사본", `${M.nameCopies.nf1} → ${M.nameCopies.nf2}`]] },
  nf3: { text: "room은 키가 아닌 필드 teacher_id에 종속됩니다. 이것이 이행적 종속입니다. room은 Teachers로 옮깁니다.", facts: () => [["T1의 교실 사본", `${M.roomCopies.nf2} → ${M.roomCopies.nf3}`]] },
  sscan: { text: "WHERE는 모든 행을 검사하며, 조건이 참인 행만 다음으로 넘어갑니다.", facts: s => { const a = M.selectAt(M.U(s, 'select')); return [["검사한 행", Math.min(EN.rows.length, Math.floor(a.scan))], ['passing', M.SELECT.pass.slice(0, Math.floor(a.scan)).filter(Boolean).length]]; } },
  sresult: { text: "결과 집합입니다. 조건을 통과한 행에서 고른 필드이며 ORDER BY로 정렬됩니다.", facts: () => [['rows', M.SELECT.out.length], ['first', M.SELECT.out[0].join(', ')]] },
  jstudents: { text: "조인이 기본 키로 찾아가는 행들입니다.", facts: () => [['rows', S.rows.length]] },
  jenrol: { text: "CS 수강 등록입니다. 각 행에는 짝을 맞출 student_id가 있습니다.", facts: () => [["CS 행", M.JOIN.pairs.length]] },
  jresult: { text: "결과의 각 행은 학생의 이름과 그 학생의 CS 성적을 합친 것입니다.", facts: s => [["지금까지의 행", M.joinAt(M.U(s, 'join')).done]] },
  dtable: { text: "바뀌고 있는 테이블.", facts: s => { const a = M.dmlAt(M.U(s, 'dml')); return [['rows', a.k < 2 || a.ins > 0.5 ? S.rows.length + 1 : S.rows.length]]; } },
  dnew: { text: "INSERT로 추가되고, UPDATE로 바뀌고, DELETE로 지워지는 행입니다.", facts: s => { const a = M.dmlAt(M.U(s, 'dml')); return [['statement', ['INSERT', 'UPDATE', 'DELETE'][a.k]], ['year', a.year]]; } },
  atable: { text: "그룹으로 묶을 행.", facts: () => [['rows', EN.rows.length], ["전체 AVG(grade)", f2(M.AGG.all.avg)]] },
  agroups: { text: "과목마다 한 그룹이며, 각 그룹은 집계 값의 한 행으로 줄어듭니다. HAVING은 조건을 통과하지 못한 그룹을 버립니다.", facts: () => G.map(g => [g.c, `개수 ${g.count}, 평균 ${f2(g.avg)}${g.keep ? '' : ' (dropped)'}`]) },
  vbase: { text: "기본 테이블입니다. 행이 실제로 저장되는 곳입니다.", facts: s => [["Fay의 CS 성적", M.viewAt(M.U(s, 'view')).base]] },
  vview: { text: "뷰는 질의만 저장합니다. 뷰를 읽으면 질의가 실행되므로 항상 기본 테이블의 현재 모습이 보입니다.", facts: s => [["뷰에서 본 Fay의 성적", M.viewAt(M.U(s, 'view')).view], ["저장된 행", 0]] },
  aacct: { text: "계좌 두 개입니다. 이체는 두 계좌를 모두 바꾸거나 둘 다 바꾸지 않아야 합니다.", facts: s => { const a = M.acidAt(M.U(s, 'acid')); return [['A', a.a], ['B', a.b], ['total', a.a + a.b]]; } },
  achunk: { text: `이동 중인 ${B.x}입니다. COMMIT 전까지는 변경을 롤백할 수 있습니다.`, facts: s => { const a = M.acidAt(M.U(s, 'acid')); return [['run', a.h ? 'committed' : "롤백됨"], ['amount', B.x]]; } },
};
