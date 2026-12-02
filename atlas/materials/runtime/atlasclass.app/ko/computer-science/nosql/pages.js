// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const n0 = M.N0, pc = v => `${Math.round(v * 100)}%`, f2 = v => v.toFixed(2);
const S = M.SCALE, D = M.DOCS, K = M.KV, G = M.G, C = M.COL, P = M.SP, W = M.WH, T = M.ETL, Cu = M.CUBE, Mi = M.MINE, Sh = M.SHARD, Cp = M.CAP;

export const PAGES = [
  {
    kicker: "12장 · IB 컴퓨터 과학 HL", title: "관계형을 넘어선 데이터베이스", sub: "NoSQL, 데이터 웨어하우스, 분산 데이터",
    body: `
      <p class="lede">관계형 테이블은 대부분의 데이터에 알맞습니다. 하지만 사용자가 1억 명인 웹 서비스, 소셜 네트워크, 분석해야 하는 10년치 판매 기록은 여러 대의 기계에 다른 형태로 데이터를 저장해야 할 수 있습니다.</p>
      <p>그림은 한 고객을 네 가지 방식으로 저장하는 모습을 보여 줍니다. 키 아래의 값, 중첩된 문서, 패밀리로 묶은 열, 그래프의 노드입니다. 형태마다 어떤 질문은 빠르고 어떤 질문은 느립니다.</p>
      <p>이 단원은 IB Computer Science A3.4(HL)을 위한 것으로, 대안적인 데이터베이스, 데이터 웨어하우스와 이를 바탕으로 한 분석(OLAP, ETL, 데이터 마이닝), 분산 데이터베이스와 그 절충을 다룹니다. 모든 데이터 집합은 가상입니다.</p>`,
    cam: { target: [ST.title, -0.3, 0], az: -8, el: 6, dist: 35 }, lit: 't1', look: {}, scene: 'title',
    fig: "고객 한 명, 네 가지 형태",
  },
  {
    kicker: "A3.4 · IB 컴퓨터 과학 HL", title: "관계형 데이터베이스의 한계", sub: "스케일 업과 스케일 아웃",
    body: `
      <p class="lede">관계형 DBMS는 서버 한 대에서 실행되며 모든 트랜잭션이 ACID를 지키도록 설계되었습니다. 아주 큰 규모에서는 이 설계가 세 가지 한계에 부딪힙니다.</p>
      <p><b>확장.</b> 그림에서 수요는 초당 요청 ${n0(S.demand[0])}건에서 ${n0(S.demand.at(-1))}건으로 두 배가 됩니다. <b>스케일 업</b>(수직 확장)은 더 큰 서버를 사지만, 가장 큰 서버도 한계가 있어 여기서는 ${n0(S.big)}입니다. ${n0(S.demand.at(-1))}에서는 초당 ${n0(S.dropped.at(-1))}을(를) 돌려보냅니다. <b>스케일 아웃</b>(수평 확장)은 각각 ${n0(S.node)}인 평범한 서버를 늘리며, 수요가 커지면 ${S.out.join(', ')}대까지 늘립니다. 한계는 없지만 조율해야 할 기계가 늘어납니다.</p>
      <p><b>기계 사이의 조인.</b> 테이블이 여러 서버에 나뉘면 조인은 네트워크를 통해 행을 모아야 하고, 서버를 넘나드는 ACID 트랜잭션을 유지하는 일은 느립니다.</p>
      <p><b>고정된 스키마.</b> 테이블의 모든 행은 같은 필드를 가지며, 아주 큰 테이블의 구조를 바꾸는 일은 큰 작업입니다. 레코드마다 다르거나 새로운 형태로 들어오는 데이터는 잘 맞지 않습니다.</p>
      <p><b>NoSQL</b>(“not only SQL”) 데이터베이스는 이 가운데 일부를 완화합니다. 유연하거나 없는 스키마, 조인이 필요 없도록 함께 저장되는 데이터, 스케일 아웃을 위한 설계입니다. 대부분은 이를 위해 일관성이나 질의 능력의 일부를 포기합니다.</p>`,
    cam: { target: [ST.scale, 0.3, 0], az: -8, el: 6, dist: 29 }, lit: 'scaleout', look: {}, scene: 'scale',
    fig: "큰 서버 한 대, 아니면 여러 대",
  },
  {
    kicker: "A3.4 · IB 컴퓨터 과학 HL", title: "문서 데이터베이스", sub: "스스로 설명하는 중첩 레코드",
    body: `
      <p class="lede"><b>문서 데이터베이스</b>(MongoDB 등)는 레코드를 <b>문서</b>, 보통 JSON으로 저장합니다. 필드와 값으로 이루어지며, 목록이나 다른 문서를 중첩할 수 있습니다. 문서는 컬렉션으로 묶이고, 같은 컬렉션의 두 문서가 같은 필드를 가질 필요는 없습니다.</p>
      ${code(D.json)}
      <p>Ana의 주문은 그녀의 문서에 <b>내장</b>되어 있으므로, 고객과 모든 주문을 읽는 일이 조인이 아니라 한 번의 조회입니다. 그림에서 Ben은 전화번호가 있고 이메일과 주문은 없으며, Cai는 다른 누구에게도 없는 <code>vip</code> 필드를 가집니다(최상위 필드 ${D.fields.join(', ')}개). 질의 <code>find({ "orders.items": "ink" })</code>는 중첩된 목록 안까지 들어가 고객 ${D.filter(d => d.orders.some(o => o.items.includes('ink'))).length}명을 찾습니다.</p>
      <p>Python에서 문서는 딕셔너리이고 <code>doc["orders"][0]["total"]</code>은 ${D[0].orders[0].total}입니다. Java에서는 <code>Map&lt;String, Object&gt;</code> 또는 문서 유형마다 하나의 클래스를 씁니다.</p>
      <p>알맞은 곳: 상품 카탈로그, 콘텐츠, 사용자 프로필, 형태가 달라지는 데이터. 대가: 문서마다 데이터가 중복되고(상품 이름이 모든 주문에 복사됨), 여러 문서를 엮는 질의는 SQL 조인보다 어렵습니다.</p>`,
    cam: { target: [ST.doc - 0.4, 0.0, 0], az: -8, el: 6, dist: 30 }, lit: 'nested', look: {}, scene: 'doc',
    fig: "중첩된 주문이 든 문서",
  },
  {
    kicker: "A3.4 · IB 컴퓨터 과학 HL", title: "키–값 저장소", sub: "키 하나, 값 하나, 즉시 찾기",
    body: `
      <p class="lede"><b>키–값 저장소</b>(Redis, DynamoDB 등)는 가장 단순한 NoSQL 모델로, 아주 큰 딕셔너리입니다. 각 값은 고유한 키 아래에 저장되며, 연산은 <code>PUT(key, value)</code>, <code>GET(key)</code>, <code>DELETE(key)</code>뿐입니다. 저장소는 값의 내부를 들여다보지 않습니다.</p>
      <p>조회가 빠른 것은 <b>해시 함수</b>가 키를 곧바로 위치로 바꿔 주기 때문입니다. 그림에서 해시는 키의 문자 코드의 합이고, 버킷은 그 합을 ${K.buckets}으로 나눈 나머지입니다.</p>
      <table class="data"><tr><th>키</th><th>해시</th><th>버킷</th></tr>${K.keys.map((k, i) => `<tr><td>${k}</td><td>${K.h[i]}</td><td>${K.b[i]}</td></tr>`).join('')}</table>
      <p>그래서 <code>GET ${K.keys[3]}</code>는 다른 버킷을 찾아보지 않고 곧바로 버킷 ${K.b[3]}으로 갑니다. 키가 아무리 많아도 평균적으로 일정한 단계 수입니다. 두 키가 한 버킷에 떨어질 수 있으며(<b>충돌</b>, 여기서는 ${K.keys.filter((_, i) => K.b[i] === 2).join(' and ')}), 그러면 버킷이 둘을 모두 담습니다.</p>
      <p>Python에서는 <code>dict</code>(<code>store["cart:17"] = ["pen", "ink"]</code>)이고, Java에서는 <code>HashMap&lt;String, String&gt;</code>입니다. 알맞은 곳: 세션, 캐시, 장바구니, 설정. 안 되는 것: 키 말고 다른 것으로 검색하기(“잉크가 든 모든 장바구니”).</p>`,
    cam: { target: [ST.kv - 0.6, 0.3, 0], az: -8, el: 6, dist: 30 }, lit: 'hashfn', look: {}, scene: 'kv',
    fig: "버킷으로 해시된 키",
  },
  {
    kicker: "A3.4 · IB 컴퓨터 과학 HL", title: "그래프 데이터베이스", sub: "관계를 일급 데이터로",
    body: `
      <p class="lede"><b>그래프 데이터베이스</b>(Neo4j 등)는 <b>노드</b>(속성을 가진 사물)와 <b>간선</b>(관계, 이것도 속성을 가질 수 있음)을 저장합니다. 각 노드가 이웃에 대한 직접 참조를 가지므로, 관계를 따라가는 일은 검색이 아니라 한 걸음입니다.</p>
      <p>그림은 간선을 따라 바깥으로 걸어가는 너비 우선 탐색으로 Ana의 친구의 친구를 찾습니다. 한 홉 떨어진 사람이 ${G.h1.length}명(${G.h1.join(', ')}), 두 홉 떨어진 사람이 ${G.h2.length}명(${G.h2.join(', ')})입니다.</p>
      ${code(["def friends_of_friends(graph, start):", "    hop1 = set(graph[start])", "    hop2 = set()", "    for f in hop1:", "        hop2 |= set(graph[f])", "    return hop2 - hop1 - {start}"])}
      <p>관계형 데이터베이스에서는 같은 질문이 홉마다 Friendships 테이블을 자기 자신과 조인합니다. 수백만 명 중 “여섯 홉 이내”를 찾으려면 느리지만, 그래프 순회는 닿는 노드만 건드립니다.</p>
      <p>알맞은 곳: 소셜 네트워크, 추천(“이것을 산 사람들은…”), 사기 조직, 경로 계획, 지식 그래프. 대가: 모든 레코드에 대한 합계에는 덜 알맞고, 간선이 서버 사이를 넘나들기 때문에 여러 서버에 나누기가 더 어렵습니다.</p>`,
    cam: { target: [ST.graph + 0.2, 0.4, 0], az: -8, el: 6, dist: 27 }, lit: 'gedges', look: {}, scene: 'graph',
    fig: "친구의 친구",
  },
  {
    kicker: "A3.4 · IB 컴퓨터 과학 HL", title: "열 패밀리 저장소", sub: "데이터를 열 단위로 저장하기",
    body: `
      <p class="lede"><b>컬럼 패밀리</b>(와이드 컬럼) 데이터베이스(Cassandra, HBase 등)는 열을 패밀리로 묶어 함께 저장하고, 행마다 자기만의 열 집합을 갖게 하며 필요하면 수백만 개까지 둡니다. 관련된 발상인 <b>열 지향 저장</b>은 행마다가 아니라 열마다 값을 디스크에 모아 둡니다.</p>
      <p>그림의 표는 ${C.cols}개 열의 ${n0(C.rows)}행이며 값당 ${C.bytes}바이트로 ${C.mb(C.table)} MB입니다. <code>AVG(price)</code>를 계산하려면 <b>행 저장소</b>는 가격에 이르기 위해 모든 행을 통째로 읽어야 하므로 ${C.mb(C.table)} MB를 모두 읽습니다. <b>열 저장소</b>는 가격 열만 읽으므로 ${C.mb(C.one)} MB이며, ${C.ratio}배 적습니다. 같은 유형의 값이 나란히 있어서 압축도 잘됩니다.</p>
      <p>비용은 반대쪽에서 생깁니다. 레코드 하나를 통째로 쓰거나 읽으면 모든 열의 파일을 건드립니다. 그래서 행 저장소는 트랜잭션(주문 삽입, 고객 읽기)에, 열 저장소는 분석(수백만 행에 걸친 필드 하나의 합)에 알맞습니다.</p>
      <p>와이드 컬럼 저장소는 많은 서버로 스케일 아웃하고 아주 높은 쓰기 속도를 감당하도록 만들어졌습니다. 센서 측정값, 이벤트 로그, 메시징이 그 예입니다.</p>`,
    cam: { target: [ST.column, 0.4, 0], az: -8, el: 6, dist: 25 }, lit: 'cread', look: {}, scene: 'column',
    fig: "행 전체 읽기 또는 열 하나 읽기",
  },
  {
    kicker: "A3.4 · IB 컴퓨터 과학 HL", title: "공간, 인메모리, 클라우드 데이터베이스", sub: "데이터가 어디에, 어떻게 있는가",
    body: `
      <p class="lede">어떤 데이터베이스는 데이터 모델보다 무엇을 위해 만들어졌는지로 정의됩니다.</p>
      <p><b>공간 데이터베이스</b>(PostGIS 등)는 점, 선, 면적을 저장하고 장소에 관한 질문에 답합니다. “내 주변 ${P.r} km 안에 무엇이 있을까?”, “이 주소는 어느 배달 구역에 속할까?” 같은 질문입니다. <b>공간 인덱스</b>는 모든 것까지의 거리를 재는 일을 피합니다. 그림에서 격자 인덱스는 지도를 ${P.grid * P.grid}개의 칸으로 나누며, 검색 원이 겹치는 칸 ${P.cells.length}개에만 답이 있을 수 있으므로 ${P.n}곳 중 ${P.checked}곳만 확인해 ${P.hits}곳을 찾습니다. (실제 시스템은 R-트리 같은 더 정교한 구조를 씁니다.)</p>
      <p><b>인메모리 데이터베이스</b>(Redis 등)는 데이터를 디스크가 아니라 RAM에 둡니다. 주기억장치를 읽는 일은 SSD를 읽는 것보다도 약 천 배 빨라서 캐시, 순위표, 실시간 입찰에 알맞습니다. RAM은 휘발성이고 비싸기 때문에, 이런 시스템은 정전에서 살아남도록 로그나 스냅샷도 디스크에 씁니다.</p>
      <p><b>클라우드 데이터베이스</b>는 제공업체가 운영하며 서비스로 빌려 씁니다. 사야 할 하드웨어가 없고, 필요에 따라 용량이 늘고, 백업과 복제를 대신 처리해 줍니다. 대신 계속 비용이 들고, 제공업체와 네트워크에 의존하며, 데이터가 다른 조직의 통제 아래 놓이고 다른 나라의 관할에 있을 수도 있습니다.</p>`,
    cam: { target: [ST.spatial + 0.6, 0.2, 0], az: -8, el: 6, dist: 27 }, lit: 'spindex', look: {}, scene: 'spatial',
    fig: "격자 색인에서의 반경 검색",
  },
  {
    kicker: "A3.4 · IB 컴퓨터 과학 HL", title: "데이터 웨어하우스", sub: "분석을 위해 모은 기록",
    body: `
      <p class="lede">기업을 날마다 돌아가게 하는 데이터베이스는 <b>운영</b> 데이터베이스이며, <b>온라인 트랜잭션 처리</b>(OLTP), 곧 현재 데이터에 대한 작고 많은 읽기와 쓰기를 위해 만들어집니다. <b>데이터 웨어하우스</b>는 분석을 위해 만든 별도의 저장소로, 사용자는 적고 여러 해에 걸친 이력에 대한 아주 큰 읽기 전용 질의를 합니다.</p>
      <table class="data"><tr><th></th><th>운영 데이터베이스</th><th>데이터 웨어하우스</th></tr>
        <tr><td>목적</td><td>지금 사업을 운영</td><td>시간에 따라 분석</td></tr>
        <tr><td>데이터</td><td>현재 데이터, 제자리에서 갱신</td><td>과거 데이터, 덧붙임</td></tr>
        <tr><td>질의</td><td>많고 작음, 읽기와 쓰기</td><td>적고 큼, 읽기 전용</td></tr>
        <tr><td>설계</td><td>정규화</td><td>빠른 읽기를 위해 흔히 비정규화</td></tr></table>
      <p>웨어하우스의 데이터는 <b>주제 지향</b>(판매, 고객, 상품을 중심으로 구성), <b>통합</b>(여러 출처의 데이터를 하나의 일관된 형식으로), <b>시계열</b>(레코드마다 날짜가 있어 추세를 추적 가능), <b>비휘발성</b>(적재한 뒤에는 바꾸지 않음)입니다.</p>
      <p>그림에서는 시스템 세 개가 밤마다 적재하며, 하룻밤에 ${W.src.map(([n, r]) => `${n.toLowerCase()} ${n0(r)}`).join(', ')}행, 곧 ${n0(W.night)}행씩입니다. ${W.nights}일 밤이 지나면 웨어하우스에는 ${n0(W.total)}행이 쌓이며, 운영 시스템은 분석가의 질의 때문에 느려진 적이 없습니다.</p>`,
    cam: { target: [ST.warehouse - 0.8, -0.2, 0], az: -8, el: 6, dist: 32 }, lit: 'whstore', look: {}, scene: 'warehouse',
    fig: "웨어하우스로의 야간 적재",
  },
  {
    kicker: "A3.4 · IB 컴퓨터 과학 HL", title: "추출, 변환, 적재", sub: "웨어하우스로 데이터 넣기",
    body: `
      <p class="lede"><b>ETL</b>은 데이터가 웨어하우스에 이르는 방법입니다. <b>추출</b>(Extract)은 원본 시스템에서 레코드를 복사하고, <b>변환</b>(Transform)은 그것을 정제해 웨어하우스의 단일 형식으로 바꾸며, <b>적재</b>(Load)는 그것을 써 넣습니다.</p>
      <p>그림의 레코드 ${T.src.length}개는 서로 맞지 않는 세 시스템에서 옵니다.</p>
      <table class="data"><tr><th>출처</th><th>날짜</th><th>금액</th><th>고객</th></tr>${T.src.map(r => `<tr><td>${r.from}</td><td>${r.date}</td><td>${r.amount || '(blank)'}</td><td>${r.email}</td></tr>`).join('')}</table>
      <p>변환 규칙은 이렇습니다. EU 상점은 일/월, 미국 상점은 월/일로 쓰므로 둘 다 ISO 날짜(<code>${T.out[0].date}</code>)로 바꿉니다. 유로는 가상의 환율 1유로당 $${T.rate}으로 달러로 바꿉니다(€20.00 → $${f2(T.out[0].usd)}). 이메일은 소문자로 바꿔 “ANA@…”와 “ana@…”를 한 고객으로 봅니다. 금액이 없는 레코드는 짐작하지 않고 확인을 위해 거부합니다.</p>
      <p>레코드 ${T.loaded.length}개가 적재되며 고객 ${T.customers}명에게서 모두 $${f2(T.total)}입니다. ${T.rejected}은(는) 거부됩니다. 변환이 없으면 웨어하우스는 고객을 ${new Set(T.src.map(r => r.email)).size}명으로 세고 11/03과 03/11을 서로 다른 날로 읽을 것입니다.</p>
      <p>어떤 시스템은 먼저 적재한 뒤 웨어하우스 안에서 변환합니다(ELT). 어느 쪽이든 데이터 품질이 좌우되는 곳은 변환 단계입니다.</p>`,
    cam: { target: [ST.etl + 1.0, 0.3, 0], az: -8, el: 6, dist: 35 }, lit: 'etlrows', look: {}, scene: 'etl',
    fig: "들어오는 길에 정제되는 레코드",
  },
  {
    kicker: "A3.4 · IB 컴퓨터 과학 HL", title: "OLAP", sub: "데이터 큐브를 슬라이스하고 롤업하기",
    body: `
      <p class="lede"><b>온라인 분석 처리</b>(OLAP)는 분석가가 웨어하우스 데이터를 여러 <b>차원</b>에 걸쳐 한꺼번에 탐색하게 해 줍니다. 데이터는 <b>큐브</b>로 그려집니다. 여기서는 상품(${Cu.prod.join(', ')}), 지역(${Cu.reg.join(', ')}), 분기별 판매량이며 칸이 ${Cu.cells}개, 모두 ${Cu.total}개입니다.</p>
      <ul><li><b>슬라이스</b>: 차원 하나를 고정합니다. Q2만 보면 ${Cu.prod.length} × ${Cu.reg.length} 표이며 ${Cu.sliceTotal}개입니다.</li></ul>
      <table class="data"><tr><th>Q2</th>${Cu.reg.map(r => `<th>${r}</th>`).join('')}</tr>${Cu.prod.map((p, i) => `<tr><td>${p}</td>${Cu.sliceT[i].map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>
      <ul><li><b>다이스</b>: 1분기–2분기의 북부 지역 펜과 메모지처럼 일부 큐브를 골라냅니다.</li>
        <li><b>롤업</b>: 차원 하나를 합쳐서 없앱니다. 지역과 분기를 합하면 상품별 연간 판매량이 나옵니다. ${Cu.prod.map((p, i) => `${p} ${Cu.byProdYear[i]}`).join(', ')}. 분기까지 합하면 ${Cu.qtr.map((q, i) => `${q} ${Cu.byQtr[i]}`).join(', ')}입니다.</li>
        <li><b>드릴다운</b>: 반대로 연간에서 분기로, 분기에서 월로 내려갑니다.</li>
        <li><b>피벗</b>: 어떤 차원을 행으로, 어떤 차원을 열로 둘지 바꿉니다.</li></ul>
      <p>OLAP은 사람들이 이미 물을 줄 아는 질문에 답합니다. 다음에 볼 데이터 마이닝은 아무도 묻지 않은 패턴을 찾습니다.</p>`,
    cam: { target: [ST.olap + 1.0, 0.4, 0], az: -26, el: 16, dist: 26 }, lit: 'cubeop', look: {}, scene: 'olap',
    fig: "슬라이스하고 롤업한 판매 큐브",
  },
  {
    kicker: "A3.4 · IB 컴퓨터 과학 HL", title: "데이터 마이닝", sub: "아무도 묻지 않은 패턴 찾기",
    body: `
      <p class="lede"><b>데이터 마이닝</b>은 큰 데이터 집합에서 유용한 패턴을 자동으로 찾습니다. 주요 작업은 다음과 같습니다.</p>
      <ul><li><b>분류</b>: 과거 예시로부터 배워 레코드를 알려진 범주(사기인지 아닌지)에 배정합니다.</li>
        <li><b>군집화</b>: 범주 없이 비슷한 레코드를 묶습니다(고객 세분화).</li>
        <li><b>연관 규칙</b>: 함께 나타나는 항목이나 사건.</li>
        <li><b>이상 탐지</b>: 나머지와 다른 레코드(평소와 다른 카드 거래).</li>
        <li><b>회귀와 예측</b>: 다음 달 판매량 같은 수를 예측합니다.</li></ul>
      <p>그림은 장바구니 ${Mi.n}개에서 규칙 <b>${Mi.a} → ${Mi.b}</b>를 캐냅니다. 두 가지 척도로 이를 판단합니다.</p>
      <p><b>지지도</b> = 둘 다 든 장바구니 ÷ 전체 장바구니 = ${Mi.both} ÷ ${Mi.n} = ${Mi.support}: 패턴이 얼마나 흔한가.<br><b>신뢰도</b> = 둘 다 든 장바구니 ÷ ${Mi.a}이(가) 든 장바구니 = ${Mi.both} ÷ ${Mi.nA} = ${Mi.conf}: 규칙이 적용될 때 얼마나 자주 성립하는가.</p>
      <p>버터는 어차피 장바구니 ${Mi.n}개 중 ${Mi.nB}개, 곧 ${Mi.nB / Mi.n}에 들어 있으므로, 이 규칙은 그 확률을 ${Mi.nB / Mi.n}에서 ${Mi.conf}로 끌어올립니다(<b>향상도</b> ${Mi.lift}). 가게는 두 상품을 함께 진열하거나 하나를 사면 다른 하나를 권할 수 있습니다. 캐낸 패턴은 상관관계이지 원인이 아니며, 개인 정보를 마이닝하면 A4.4의 프라이버시 문제가 생깁니다.</p>`,
    cam: { target: [ST.mining + 0.4, 0.0, 0], az: -8, el: 6, dist: 28 }, lit: 'rule', look: {}, scene: 'mining',
    fig: "장바구니 속의 연관 규칙",
  },
  {
    kicker: "A3.4 · IB 컴퓨터 과학 HL", title: "분산 데이터베이스", sub: "여러 기계에 걸친 하나의 데이터베이스",
    body: `
      <p class="lede"><b>분산 데이터베이스</b>는 하나의 논리적 데이터베이스를 여러 서버, 흔히 여러 장소에 저장하고, 사용자에게는 하나로 보여 줍니다.</p>
      <p><b>분할</b>(샤딩)은 데이터를 나눕니다. 여기서는 행 키를 ${Sh.nodes}으로 나눈 나머지가 서버를 정하므로, 서버 ${Sh.nodes}대가 각각 전체 ${Sh.rows}행 중 ${Sh.per}행을 가지고 일의 3분의 1을 맡습니다. <b>복제</b>는 복사본을 유지합니다. 각 샤드는 다음 서버에도 복사되므로 모든 행이 서버 ${Sh.rf}대에 있고 서버마다 ${Sh.held}행을 가집니다. 서버 2가 고장 나도 모든 행은 여전히 작동하는 서버에 있습니다.</p>
      <p>이점: 서버를 더해 용량과 속도가 늘고, 단일 장애 지점이 없으며, 데이터를 사용자 가까이(지연 시간이 짧게) 또는 요구되는 나라에 둘 수 있습니다. 대가: 설계와 운영이 더 복잡하고, 서버에 걸친 질의와 트랜잭션이 더 느리며, 복제본을 일치시켜 두는 일이 다음 페이지의 어려운 문제입니다.</p>
      <p>같은 발상으로 관계형 데이터베이스도 여러 서버에서 실행할 수 있으며, 대부분의 NoSQL 시스템은 처음부터 이 발상을 중심으로 설계됩니다.</p>`,
    cam: { target: [ST.shard, 0.2, 0], az: -8, el: 6, dist: 33 }, lit: 'replicas', look: {}, scene: 'shard',
    fig: "샤딩되고 복제된 행",
  },
  {
    kicker: "A3.4 · IB 컴퓨터 과학 HL", title: "일관성일까요, 가용성일까요?", sub: "CAP의 상충 관계",
    body: `
      <p class="lede">복제본은 네트워크를 통해 서로 쓰기를 복사합니다. 네트워크가 <b>분할</b>되어 복제본끼리 닿지 못하면, 한쪽에 들어온 쓰기가 나머지에 닿지 못하고 시스템은 선택해야 합니다.</p>
      <p>그림의 두 복제본은 모두 x = ${Cp.x0}을 가지고 있습니다. 연결이 끊기고, 클라이언트가 A에 x = ${Cp.x1}을 씁니다.</p>
      <ul><li><b>일관성 우선(CP)</b>: 연결이 돌아올 때까지 A가 쓰기를 거부하거나(또는 B가 읽기를 거부하고), 준 답은 모두 최신이지만 일부 요청은 답을 받지 못합니다.</li>
        <li><b>가용성 우선(AP)</b>: A는 쓰기를 받아들이고, B는 계속 x = ${Cp.x0}으로 읽기에 답하는데 이는 이제 낡은 값입니다. 연결이 돌아오면 B가 따라잡으며, 이것이 <b>궁극적 일관성</b>입니다.</li></ul>
      <p><b>CAP 정리</b>는 이를 정확하게 말합니다. 네트워크 분할이 일어나면 분산 시스템은 일관성(모든 읽기가 최신 쓰기를 봄)과 가용성(모든 요청이 응답을 받음)을 둘 다 보장할 수 없습니다. 실제 네트워크에서 분할을 배제할 수는 없으므로, 문제는 분할 <i>동안</i> 무엇을 포기하느냐입니다. 네트워크가 정상일 때는 둘 다 제공할 수 있습니다.</p>
      <p>은행 잔액은 CP여야 합니다. 돈이 두 번 쓰이게 두느니 거부하는 편이 낫습니다. 소셜 미디어의 좋아요 수는 AP일 수 있습니다. 잠깐 낡은 값이어도 해롭지 않습니다. 많은 NoSQL 시스템은 가용성을 택하고 ACID 대신 <b>BASE</b>(기본적으로 가용, 소프트 상태, 궁극적 일관성)를 제공합니다.</p>`,
    cam: { target: [ST.cap, 0.6, 0], az: -8, el: 6, dist: 28 }, lit: 'link', look: {}, scene: 'cap',
    fig: "네트워크 분할, 두 가지 선택",
  },
];

export const PLATES = {
  t0: { text: "키–값 저장소: 키로 찾는 값, 그 밖에는 아무것도 없습니다.", facts: () => [['lookup', "키로만 검색"]] },
  t1: { text: "문서 저장소: 목록과 하위 문서를 중첩할 수 있는, 스스로 설명하는 레코드.", facts: () => [['schema', 'flexible']] },
  t2: { text: "컬럼 패밀리 저장소: 열을 묶어 함께 저장하며, 행마다 열이 다를 수 있습니다.", facts: () => [['strength', "거대하고 성긴 테이블"]] },
  t3: { text: "그래프 저장소: 노드와 그 사이의 간선.", facts: () => [['strength', "관계 따라가기"]] },
  scaleup: { text: "수직 확장: 더 강력한 서버. 간단하지만 한계가 있습니다.", facts: s => { const k = M.scaleAt(M.U(s, 'scale')).k; return [['demand', n0(S.demand[k])], ['served', n0(S.up[k])], ["돌아선 면", n0(S.dropped[k])]]; } },
  scaleout: { text: "수평 확장: 더 많은 평범한 서버가 부하를 나눕니다.", facts: s => { const k = M.scaleAt(M.U(s, 'scale')).k; return [['demand', n0(S.demand[k])], ['servers', S.out[k]], ['capacity', n0(S.out[k] * S.node)]]; } },
  docs: { text: "문서의 컬렉션. 각 문서가 자기 필드 이름을 가지므로 문서끼리 다를 수 있습니다.", facts: () => D.map((d, i) => [d._id, `${D.fields[i]} fields`]) },
  nested: { text: "Ana의 주문은 그녀의 문서 안에 있어서, 한 번 읽으면 고객과 모든 주문이 나옵니다.", facts: () => D[0].orders.map(o => [o.id, `$${o.total.toFixed(2)}`]) },
  buckets: { text: "저장 칸. 키의 해시가 버킷을 정하므로 조회는 곧바로 그곳으로 갑니다.", facts: () => Array.from({ length: K.buckets }, (_, b) => [`bucket ${b}`, K.keys.filter((_, i) => K.b[i] === b).join(', ') || 'empty']) },
  hashfn: { text: "해시는 키를 수로 바꾸고, 버킷 수로 나눈 나머지가 위치가 됩니다.", facts: s => { const i = Math.min(K.keys.length - 1, Math.floor(M.kvAt(M.U(s, 'kv')).k)); return [['key', K.keys[i]], ['hash', K.h[i]], ['bucket', K.b[i]]]; } },
  kvpairs: { text: "각 키가 값과 함께 저장됩니다. 값은 불투명해서 저장소가 그 안을 검색할 수 없습니다.", facts: () => K.keys.slice(0, 3).map((k, i) => [k, K.vals[i]]) },
  gnodes: { text: "사람이 노드입니다. 빨간색: Ana에서 한 홉, 파란색: 두 홉.", facts: () => [["1홉", G.h1.join(', ')], ["2홉", G.h2.join(', ')]] },
  gedges: { text: "각 간선이 직접 연결로 저장되므로, 따라가는 데 검색이나 조인이 필요 없습니다.", facts: () => [['edges', G.edges.length]] },
  cgrid: { text: "표의 일부. 각 블록이 값 하나입니다.", facts: () => [['rows', n0(C.rows)], ['columns', C.cols], ['size', `${C.mb(C.table)} MB`]] },
  cread: { text: "AVG(price)를 계산하려고 질의가 디스크에서 읽는 것.", facts: s => { const h = M.colAt(M.U(s, 'column')).h; return [['layout', h ? "열 기준" : "행 기준"], ['read', `${h ? C.mb(C.one) : C.mb(C.table)} MB`]]; } },
  sppoints: { text: "좌표와 함께 저장된 장소.", facts: () => [['places', P.n]] },
  spindex: { text: "격자 인덱스: 칸으로 나눈 지도. 원이 닿는 칸만 검색합니다.", facts: () => [['cells', P.grid * P.grid], ['searched', P.cells.length], ["검사한 장소", `${P.checked} of ${P.n}`]] },
  spring: { text: "질의: 사용자의 반경 안에 있는 모든 장소.", facts: () => [['radius', `${P.r} km`], ['found', P.hits]] },
  whsrc: { text: "운영 시스템: 사업을 돌리며 현재 데이터만 보관합니다.", facts: () => W.src.map(([n, r]) => [n, `${n0(r)} rows/day`]) },
  whstore: { text: "웨어하우스: 밤마다의 데이터가 날짜가 붙은 층으로 덧붙여지며 고쳐지지 않습니다.", facts: s => { const a = M.whAt(M.U(s, 'warehouse')), n = Math.min(5, a.night + (a.w > 0.6 ? 1 : 0)); return [["적재한 밤 수", n], ['rows', n0(n * W.night)]]; } },
  etlstage: { text: "추출은 원본에서 복사하고, 변환은 정제하고 바꾸며, 적재는 웨어하우스에 씁니다.", facts: () => [['sources', 3]] },
  etlrows: { text: "변환 전과 후의 레코드.", facts: () => [['loaded', T.loaded.length], ['rejected', T.rejected], ['total', `$${f2(T.total)}`]] },
  cube: { text: "큐브로 본 판매: 작은 블록 하나가 상품, 지역, 분기 하나씩입니다.", facts: () => [['cells', Cu.cells], ["총 수량", Cu.total]] },
  cubeop: { text: "슬라이스는 차원 하나를 고정하고, 롤업은 차원 하나를 합쳐서 없앱니다.", facts: s => { const k = M.olapAt(M.U(s, 'olap')).k; return k === 1 ? [['slice', 'Q2'], ['total', Cu.sliceTotal]] : Cu.prod.map((p, i) => [p, Cu.byProdYear[i]]); } },
  baskets: { text: "장바구니: 마이닝하는 거래들.", facts: () => [['baskets', Mi.n]] },
  rule: { text: `장바구니에 ${Mi.a}이(가) 있으면 ${Mi.b}도 있는 경향이 있습니다.`, facts: () => [['support', Mi.support], ['confidence', Mi.conf], ['lift', Mi.lift]] },
  nodes: { text: "함께 데이터베이스 하나를 가진 서버들.", facts: () => [['servers', Sh.nodes], ["행당 개수", Sh.held]] },
  rows: { text: `기본 복사본: 행 키를 ${Sh.nodes}으로 나눈 나머지가 서버를 정합니다.`, facts: () => [0, 1, 2].map(n => [`server ${n + 1}`, Sh.home.map((h, i) => h === n ? i + 1 : 0).filter(Boolean).join(', ')]) },
  replicas: { text: "다음 서버에 있는 복사본이어서, 하나가 고장 나도 잃는 것이 없습니다.", facts: () => [["행당 사본 수", Sh.rf]] },
  replicaA: { text: "쓰기를 받는 복제본.", facts: s => [['x', M.capAt(M.U(s, 'cap')).a]] },
  replicaB: { text: "읽기를 처리하는 복제본.", facts: s => [['x', M.capAt(M.U(s, 'cap')).b]] },
  link: { text: "복제본은 이 연결을 통해 서로 쓰기를 복사합니다. 분할은 이를 끊습니다.", facts: s => [['link', M.capAt(M.U(s, 'cap')).cut > 0.5 ? 'cut' : 'up'], ['choice', M.capAt(M.U(s, 'cap')).h ? 'availability' : 'consistency']] },
  write: { text: `클라이언트가 복제본 A에 x = ${Cp.x1}을 쓰고, 다른 클라이언트가 B에서 x를 읽습니다.`, facts: () => [['write', `x = ${Cp.x1}`]] },
};
