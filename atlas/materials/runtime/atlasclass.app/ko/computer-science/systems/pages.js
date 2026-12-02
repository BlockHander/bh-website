// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const g2 = x => +x.toFixed(2);
const n = M.CHUNKS.length, B = M.BW, U = M.TU, R = M.RED, S = M.SP, D = M.DIST;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const arrived = M.ORDER.map(i => i + 1);
// the packet that overtakes another on the TCP/UDP page, and the one it overtakes
const passer = M.TU_ORDER.find((i, k) => M.TU_ORDER.slice(k + 1).some(j => j < i)), passed = Math.min(...M.TU_ORDER.slice(M.TU_ORDER.indexOf(passer) + 1));
const linkName = k => k.split('-').sort((a, b) => a === 'A' ? -1 : b === 'A' ? 1 : a === 'B' ? 1 : b === 'B' ? -1 : a < b ? -1 : 1).join('–');
const [fa, fb] = M.FAIL.link.split('-');
const parTable = tbl(['processors', "병렬 시간", 'speedup'], S.ns.map(k => [k, `${M.spTime(k)} s`, g2(M.SP_ONE / M.spTime(k))]));
const pathsTable = tbl(['path', 'hops'], M.PATHS1.map(p => [M.pathText(p), p.length - 1]));

export const PAGES = [
  {
    kicker: "4장", title: "컴퓨터 시스템과 네트워크", sub: "인터넷, 내결함성, 병렬 처리",
    body: `
      <p class="lede">인터넷으로 보내는 메시지는 통째로 전송되지 않습니다. 메시지는 패킷으로 나뉘고, 각 패킷은 스스로 길을 찾아갑니다.</p>
      <p>그림에서 컴퓨터는 “${M.MSG}”를 ${M.CHUNK}글자씩, 번호를 붙인 ${n}개의 패킷으로 서버에 보냅니다. 둘 사이의 라우터들은 열려 있는 경로를 따라 각 패킷을 넘겨 주므로, 패킷은 서로 다른 경로로 퍼집니다. 경로가 길수록 오래 걸려서 패킷은 ${arrived.join(', ')} 순서로 도착합니다.</p>
      <p>수신자는 패킷이 순서대로 올 필요가 없습니다. 각 패킷에 번호가 들어 있으므로 수신자는 덩어리를 순서대로 다시 맞춰 메시지를 되찾습니다.</p>
      <p>이 장은 AP Computer Science Principles의 빅 아이디어 4, 컴퓨터 시스템과 네트워크로, 객관식 시험의 11–15%를 차지합니다. 장치가 네트워크를 이루는 방식과 인터넷이 데이터를 나르는 방식(4.1), 일부가 고장 나도 네트워크가 계속 작동하는 방식(4.2), 여러 프로세서나 여러 컴퓨터가 한 대보다 빠르게 문제를 푸는 방식(4.3)을 다룹니다.</p>`,
    cam: { target: [ST.packets + 0.4, 0, 0.6], az: -6, el: 34, dist: 40 }, lit: 'pk0', look: {}, scene: 'packets',
    fig: "패킷으로 나뉜 메시지",
  },
  {
    kicker: '4.1', title: "장치, 시스템, 네트워크", sub: "함께 작동하는 것",
    body: `
      <p class="lede"><b>컴퓨팅 장치</b>는 프로그램을 실행할 수 있는 물리적 인공물입니다. 컴퓨터, 태블릿, 서버, 라우터, 스마트 센서가 그 예입니다.</p>
      <p><b>컴퓨팅 시스템</b>은 공통의 목적을 위해 함께 작동하는 컴퓨팅 장치와 프로그램의 집합입니다.</p>
      <p><b>컴퓨터 네트워크</b>는 데이터를 보내거나 받을 수 있도록 서로 연결된 컴퓨팅 장치의 집합입니다. 네트워크는 <b>컴퓨팅 시스템의 한 종류</b>입니다. 네트워크의 장치와 프로그램이 함께 작동하여 데이터를 옮기기 때문입니다.</p>
      <p>그림에서 하나를 만들어 봅니다. 먼저 프로그램을 실행할 수 있는 별개의 장치 ${M.DEVICES.length}대가 있습니다. 다음으로 장치 사이에 링크가 생기고 데이터가 링크를 따라 움직이는데, 이것이 네트워크입니다. 마지막으로 전체가 목적을 가진 하나의 시스템이 됩니다.</p>
      <p>라우터도 컴퓨팅 장치입니다. 라우터의 프로그램은 받은 데이터 조각을 다음에 어디로 보낼지 정합니다.</p>`,
    cam: { target: [ST.devices - 0.4, 0.6, -0.3], az: -6, el: 30, dist: 34 }, lit: 'devlinks', look: {}, scene: 'devices',
    fig: "장치, 네트워크, 시스템",
  },
  {
    kicker: '4.1', title: "경로와 라우팅", sub: "송신자에서 수신자까지",
    body: `
      <p class="lede">네트워크에서 두 장치 사이의 <b>경로</b>는 송신자에서 시작하여 수신자에서 끝나는, 직접 연결된 장치들의 열입니다.</p>
      <p>열에서 이웃한 장치는 모두 링크를 공유해야 합니다. 그림에서 A → C → E → B는 경로이지만, A → E → B는 경로가 아닙니다. A와 E가 직접 연결되어 있지 않기 때문입니다.</p>
      <p>이 작은 네트워크에는 같은 장치를 두 번 거치지 않는 A에서 B까지의 경로가 ${M.PATHS1.length}개 있습니다. 그림은 각 경로로 차례차례 패킷을 보냅니다.</p>
      ${pathsTable}
      <p><b>라우팅</b>은 송신자에서 수신자까지의 경로를 찾는 과정입니다. 여기서 라우터는 ${M.PATHS1.length}개 중 어느 경로든 쓸 수 있습니다. 경로가 많을수록 네트워크의 선택지가 늘어나며, 이는 무언가 고장 났을 때 중요합니다(4.2).</p>`,
    cam: { target: [ST.routing, 0.4, 0.3], az: -6, el: 36, dist: 30 }, lit: 'path1', look: {}, scene: 'routing',
    fig: "A에서 B까지의 모든 경로",
  },
  {
    kicker: '4.1', title: "대역폭", sub: "초당 데이터 양",
    body: `
      <p class="lede">컴퓨터 네트워크의 <b>대역폭</b>은 정해진 시간 동안 보낼 수 있는 데이터의 최대량입니다. 보통 <b>초당 비트</b>로 측정합니다.</p>
      <p>큰 양에는 접두어를 씁니다. 메가비트는 백만 비트이므로 초당 ${B.wide}메가비트(${B.wide} Mbps)의 링크는 1초에 최대 ${B.wide}백만 비트를 나를 수 있습니다.</p>
      <p>그림은 같은 ${B.file}메가비트 파일(가상)을 두 링크로 보내며, 타일 하나가 1메가비트입니다. ${B.wide} Mbps 링크는 ${B.file} ÷ ${B.wide} = ${M.BW_WIDE}초에 보내고, ${B.narrow} Mbps 링크는 ${B.file} ÷ ${B.narrow} = ${M.BW_NARROW}초가 걸립니다.</p>
      <p>대역폭은 파이프의 너비와 같고, 그 안을 흐르는 것의 속도가 아닙니다. 그림에서 타일은 어느 링크든 건너는 데 똑같이 ${B.travel}초가 걸리고, 넓은 링크는 단지 한꺼번에 ${B.wide / B.narrow}배 많이 나릅니다.</p>`,
    cam: { target: [ST.bw + 0.3, 0.2, 0.2], az: -4, el: 36, dist: 40 }, lit: 'pipes', look: {}, scene: 'bw',
    fig: "대역폭: 링크 두 개, 파일 하나",
  },
  {
    kicker: '4.1', title: "인터넷", sub: "네트워크의 네트워크",
    body: `
      <p class="lede"><b>인터넷</b>은 표준화된 개방형(비독점) 통신 프로토콜을 사용하는, 서로 연결된 네트워크들로 이루어진 컴퓨터 네트워크입니다.</p>
      <p><b>프로토콜</b>은 시스템의 동작을 정하는, 서로 약속한 규칙의 집합입니다. 같은 프로토콜을 따르는 두 장치는 누가 만들었든 데이터를 주고받을 수 있습니다.</p>
      <p>그림에서 가정 네트워크, 학교 네트워크, 기업 네트워크(가상)는 각각 라우터를 통해 서로 연결되어 있습니다. 그중 어느 하나도 인터넷이 아닙니다. 함께 연결되어 같은 프로토콜로 통신할 때 인터넷의 일부가 됩니다.</p>
      <p>인터넷의 프로토콜은 <b>개방형</b>이므로 누구나 이를 따르는 장치를 만들 수 있고, 덕분에 사용자는 장치를 인터넷에 쉽게 추가로 연결할 수 있습니다.</p>
      <p>인터넷에 대한 <b>접근</b>은 컴퓨팅 장치를 인터넷에 연결된 장치에 연결할 수 있는지에 달려 있습니다. 그림의 휴대폰은 이미 연결된 가정용 라우터에 연결하여 인터넷에 들어가고, 그러면 학교 서버에 닿을 수 있습니다.</p>`,
    cam: { target: [ST.internet + 0.4, 0.2, 0.6], az: -4, el: 38, dist: 40 }, lit: 'inet', look: { grow: 0 }, scene: 'internet',
    fig: "인터넷으로 연결된 네트워크",
  },
  {
    kicker: '4.1', title: "동적 라우팅과 규모", sub: "미리 정해진 경로 없음",
    body: `
      <p class="lede">인터넷의 라우팅은 대개 <b>동적</b>입니다. 미리 정해져 있지 않습니다.</p>
      <p>패킷이 출발하기 전에 전체 경로를 계획하는 사람은 없습니다. 패킷이 도착하는 각 라우터는 지금 작동하는 링크를 통해 목적지 방향으로 패킷을 넘기며, 다음 패킷은 다른 길로 갈 수도 있습니다. 그림에서는 패킷이 지나갈 때 홉마다 그 뒤로 경로에 불이 들어옵니다: ${M.routeText2(M.ROUTE2N)}.</p>
      <p>시스템의 <b>확장성</b>은 새로운 요구에 맞춰 크기와 규모를 바꿀 수 있는 능력입니다. 인터넷은 확장 가능하도록 설계되었습니다.</p>
      <p>여기서는 새 네트워크 전체가 합류합니다. 이미 있는 라우터 두 개에 연결된 라우터 한 개가 이를 이어 주고, 나머지는 바꾸지 않아도 그 안의 모든 장치가 다른 모든 장치에 닿을 수 있습니다. 네트워크는 장치 ${M.DEVICES2(M.NET2_OLD)}대에서 ${M.DEVICES2(M.NET2)}대로 커졌으며, 라우팅은 새 부분을 통과하는 경로를 그냥 찾아냅니다.</p>
      <p>개방형 프로토콜(누구나 연결할 수 있음), 동적 라우팅(중앙에서 경로를 계획하지 않음), 많은 중복 경로(4.2)가 인터넷이 계속 성장하게 해 줍니다.</p>`,
    cam: { target: [ST.internet + 1.6, 0.2, 0.6], az: -4, el: 38, dist: 46 }, lit: 'inetpk', look: { grow: 1 }, scene: 'internet',
    fig: "새 네트워크가 합류함",
  },
  {
    kicker: '4.1', title: "패킷", sub: "메타데이터가 붙은 데이터 덩어리",
    body: `
      <p class="lede">정보는 <b>데이터 스트림</b>으로 인터넷을 통해 전달됩니다. 데이터 스트림은 데이터 덩어리로 이루어지며, 덩어리는 <b>패킷</b>에 캡슐화됩니다.</p>
      <p>패킷에는 데이터 덩어리와 <b>메타데이터</b>가 들어 있습니다. 메타데이터는 데이터에 대한 데이터로, 인터넷에서 패킷을 출발지에서 목적지까지 보내고 끝에서 데이터를 다시 조립하는 데 쓰입니다.</p>
      <p>그림에서 “${M.MSG}”는 ${n}개의 덩어리로 나뉩니다. 각 덩어리(빨강)는 메타데이터 헤더(파랑)에 싸여 있습니다. 헤더에는 패킷이 가는 곳, 온 곳, 번호가 있으며, 세 번째 패킷이라면 “${n}개 중 3번째 패킷”입니다. 라우터는 목적지를 읽고, 수신자는 번호를 읽습니다.</p>
      <p>각 패킷은 따로 이동하므로 패킷은 목적지에 <b>순서대로</b>, <b>순서가 뒤바뀌어</b>, 또는 <b>아예 도착하지 않고</b> 올 수 있습니다. 번호 덕분에 수신자는 순서를 바로잡고 빠진 것을 알아챌 수 있습니다.</p>`,
    cam: { target: [ST.packet + 0.2, 0.6, 0.5], az: -4, el: 22, dist: 28 }, lit: 'header', look: {}, scene: 'packet',
    fig: "덩어리가 패킷이 됨",
  },
  {
    kicker: '4.1', title: "IP, TCP, UDP", sub: "흔히 쓰이는 세 프로토콜",
    body: `
      <p class="lede">IP, TCP, UDP는 인터넷에서 흔히 쓰이는 프로토콜입니다.</p>
      <p><b>IP</b>(인터넷 프로토콜)는 인터넷의 장치에 주소를 매기는 방식과, 패킷이 라우터를 하나씩 거쳐 한 주소에서 다른 주소로 가는 방식을 정합니다. 패킷이 도착한다거나 순서대로 도착한다는 것은 보장하지 않습니다.</p>
      <p><b>TCP</b>(전송 제어 프로토콜)는 IP 위에서 작동하여 전달을 <b>신뢰할 수 있게</b> 만듭니다. 패킷에 번호를 매기고, 수신자는 받은 것을 확인해 주며, 사라진 패킷은 다시 보냅니다. 데이터는 빠짐없이 순서대로 넘겨집니다.</p>
      <p><b>UDP</b>(사용자 데이터그램 프로토콜)도 IP 위에서 작동하지만 이런 확인은 하지 않습니다. 패킷은 보내진 대로, 오는 대로 넘겨집니다. 보장은 없지만 <b>더 빠릅니다</b>. 늦은 패킷이 잃어버린 패킷보다 나을 게 없는 실시간 영상과 통화에 자주 쓰입니다.</p>
      <p>그림에서 두 차선 모두 패킷 ${U.lost + 1}을(를) 잃고, 패킷 ${passer + 1}이(가) 패킷 ${passed + 1}을(를) 앞지릅니다. UDP는 패킷 ${U.n}개 중 ${U.n - 1}개를 ${M.TU_ORDER.map(i => i + 1).join(', ')} 순서로 넘기고 ${g2(M.UDP_DONE)}초에 끝납니다. TCP는 기다리고, 수신자가 가진 것을 알리면 패킷 ${U.lost + 1}이(가) 다시 전송되어, ${U.n}개 모두가 ${g2(M.TCP_DONE)}초에 순서대로 전달됩니다.</p>`,
    cam: { target: [ST.tcp + 0.6, 0.2, 0.6], az: -4, el: 34, dist: 42 }, lit: 'tcp', look: {}, scene: 'tcp',
    fig: "TCP와 UDP, 패킷 하나를 잃음",
  },
  {
    kicker: '4.1', title: "웹과 인터넷", sub: "같은 것이 아님",
    body: `
      <p class="lede"><b>월드 와이드 웹</b>은 서로 연결된 페이지, 프로그램, 파일의 시스템입니다. <b>인터넷</b>은 웹이 그 위에서 동작하는 네트워크의 네트워크입니다.</p>
      <p><b>HTTP</b>(하이퍼텍스트 전송 프로토콜)는 월드 와이드 웹이 사용하는 프로토콜입니다. 링크를 클릭하면 연결된 페이지를 저장한 서버로 <b>HTTP 요청</b>이 가고, 서버는 <b>HTTP 응답</b>으로 페이지를 돌려보냅니다.</p>
      <p>월드 와이드 웹은 인터넷을 <b>사용합니다</b>. 요청과 응답은 다른 데이터처럼 패킷이 되어 라우터를 거쳐 이동합니다. 그림에서 페이지와 그 사이의 링크는 네트워크 위에 떠 있고, 요청과 응답은 그 아래 네트워크로 내려가 통과합니다.</p>
      <p>따라서 웹은 인터넷 위에서 동작하는 하나일 뿐이며 인터넷 자체가 아닙니다. 이메일, 화상 통화, 온라인 게임도 웹의 일부가 아니면서 인터넷을 사용합니다.</p>`,
    cam: { target: [ST.web + 0.2, 1.2, 0.2], az: -6, el: 22, dist: 34 }, lit: 'www', look: {}, scene: 'web',
    fig: "인터넷 위의 웹",
  },
  {
    kicker: '4.2', title: "내결함성", sub: "고장 중에도 작동함",
    body: `
      <p class="lede">시스템이 고장을 견디면서 계속 기능할 수 있을 때 그 시스템을 <b>내결함성</b>이 있다고 합니다. 인터넷은 데이터의 라우팅과 전송에 대한 추상화를 통해 내결함성을 갖도록 설계되었습니다.</p>
      <p>복잡한 시스템의 요소는 예상치 못한 때에, 흔히 한꺼번에 고장 나므로 내결함성이 중요합니다. 케이블이 끊어지거나, 라우터가 전원을 잃거나, 폭풍이 한 지역을 덮칠 수 있습니다. 내결함성 덕분에 사용자는 계속 네트워크를 사용할 수 있습니다.</p>
      <p>인터넷의 특정 장치나 연결이 고장 나면 <b>이후의 데이터는 가능한 경우 다른 경로로 전송됩니다</b>. 그림에서 패킷은 ${M.pathText(M.ROUTE4)}로 갑니다. 그러다 링크 ${fa}–${fb}이(가) 끊깁니다. 그 위에 있던 패킷은 사라지고, 아직 도달하지 않은 패킷은 현재 있는 라우터에서 다른 경로로 보내지며, 이후 모든 패킷은 ${M.pathText(M.ROUTE4F)}로 갑니다(파랑). 링크가 복구되면 처음 경로를 다시 사용합니다.</p>
      <p>이는 다른 경로가 있었기에 가능합니다. 두 장치 사이에 경로가 하나뿐인 네트워크는 그 쌍에 대해 내결함성이 없습니다.</p>`,
    cam: { target: [ST.fault + 0.5, 0.2, 0.3], az: -6, el: 36, dist: 36 }, lit: 'reroute', look: {}, scene: 'fault',
    fig: "링크가 끊기면 데이터가 우회함",
  },
  {
    kicker: '4.2', title: "중복성", sub: "여분의 경로, 대가가 따름",
    body: `
      <p class="lede"><b>중복성</b>은 다른 구성 요소가 고장 났을 때 시스템의 장애를 완화하는 데 쓸 수 있는 여분의 구성 요소를 포함하는 것입니다.</p>
      <p>네트워크 중복성을 얻는 한 가지 방법은 연결된 임의의 두 장치 사이에 <b>경로를 둘 이상</b> 두는 것입니다. 그림은 같은 장치 여섯 대를 두 번 보여 주고, 링크를 하나씩 차례로 끊습니다.</p>
      <p>왼쪽은 링크가 ${R[0].links}개이고 A에서 B까지 경로가 ${R[0].paths}개입니다. 그 경로의 링크 ${R[0].critical.length}개(${list(R[0].critical.map(linkName))}, 빨강) 각각이 <b>단일 장애점</b>입니다. 어느 하나라도 끊기면 A와 B는 단절됩니다. ${list(M.NETL.links.map(l => M.ekey(...l)).filter(k => !R[0].critical.includes(k)).map(linkName))}이(가) 고장 나는 것은 A와 B에 영향이 없습니다.</p>
      <p>오른쪽은 링크가 ${R[1].links}개이고 경로가 ${R[1].paths}개이며, 어떤 단일 고장도 A와 B를 단절시키지 못합니다. 적어도 링크 ${R[1].cut}개가 끊겨야 합니다. 네트워크의 약점을 찾으려면 링크(또는 장치)를 한 번에 하나씩 없애고 두 장치가 여전히 서로 닿는지 물어보면 됩니다.</p>
      <p>중복성에는 흔히 <b>추가 자원</b>이 필요하지만(여기서는 만들고 운영할 링크 ${R[1].links - R[0].links}개가 더 필요) 내결함성이라는 이점을 줍니다. 두 지점 사이의 라우팅 선택지가 중복되면 인터넷의 신뢰성이 높아지고 더 많은 장치와 사람으로 확장하는 데 도움이 됩니다.</p>`,
    cam: { target: [ST.redund, 0.4, 0.2], az: -4, el: 38, dist: 42 }, lit: 'morelinks', look: {}, scene: 'redund',
    fig: "링크가 적은 경우와 많은 경우",
  },
  {
    kicker: '4.3', title: "순차 컴퓨팅과 병렬 컴퓨팅", sub: "하나씩, 또는 한꺼번에",
    body: `
      <p class="lede"><b>순차 컴퓨팅</b>은 연산을 순서대로 한 번에 하나씩 수행하는 계산 모델입니다. <b>병렬 컴퓨팅</b>은 프로그램을 더 작은 여러 순차 연산으로 나누고, 그중 일부를 동시에 수행합니다.</p>
      <p>같은 작업을 수행하는 데 두 해법이 걸리는 시간을 비교하면 효율성을 비교할 수 있습니다. 가상의 작업은 서로 독립인 세 작업 A(${M.TASKS[0][1]}초), B(${M.TASKS[1][1]}초), C(${M.TASKS[2][1]}초)와, 세 작업이 모두 끝나야 하는 결과 결합 단계(${M.COMBINE}초)입니다.</p>
      <p><b>순차 해법은 모든 단계의 합만큼 걸립니다</b>: ${M.TASKS.map(t => t[1]).join(' + ')} + ${M.COMBINE} = ${M.SEQ_TIME}초.</p>
      <p><b>병렬 해법은 순차 작업의 시간에 병렬 작업 중 가장 긴 시간을 더한 만큼 걸립니다.</b> 프로세서 세 개로 A, B, C를 동시에 실행한 뒤 결합합니다: ${Math.max(...M.TASKS.map(t => t[1]))} + ${M.COMBINE} = ${M.PAR3}초.</p>
      <p>따라서 병렬 컴퓨팅은 <b>병렬 부분</b>(A, B, C)과 <b>순차 부분</b>(결합)으로 이루어집니다. 프로세서가 두 개뿐이면 가장 좋은 계획은 A를 한쪽에, B와 C를 차례로 다른 쪽에 두는 것입니다: max(${M.TASKS[0][1]}, ${M.TASKS[1][1]} + ${M.TASKS[2][1]}) + ${M.COMBINE} = ${M.PAR2}초.</p>`,
    cam: { target: [ST.par + 0.2, 1.4, 0], az: -4, el: 6, dist: 26 }, lit: 'parrows', look: {}, scene: 'par',
    fig: "같은 작업, 순차와 병렬",
  },
  {
    kicker: '4.3', title: "속도 향상", sub: "그리고 평평해지는 이유",
    body: `
      <p class="lede">병렬 해법의 <b>속도 향상</b>은 작업을 순차적으로 완료하는 데 걸린 시간을 병렬로 걸린 시간으로 나눈 값입니다.</p>
      <p>앞 페이지의 작업은 프로세서 세 개로 ${M.SEQ_TIME} ÷ ${M.PAR3} = ${g2(M.speedup(M.SEQ_TIME, M.PAR3))}, 두 개로 ${M.SEQ_TIME} ÷ ${M.PAR2} = ${g2(M.speedup(M.SEQ_TIME, M.PAR2))}입니다.</p>
      <p>병렬 컴퓨팅을 쓰는 해법은 순차 해법보다 더 효과적으로 확장할 수 있습니다. 프로세서가 많을수록 시간이 줄어듭니다. 그러나 그림은 한계를 보여 줍니다. 가상의 작업에는 나눌 수 없는 준비 ${S.before}초와 결합 ${S.after}초 사이에 ${S.each}초짜리 동일한 작업이 ${S.tasks}개 있습니다.</p>
      ${parTable}
      <p>해법에서 병렬 컴퓨팅의 사용을 늘려도 해법의 효율성은 여전히 <b>순차 부분에 의해 제한됩니다</b>. 프로세서가 끝없이 많아도 이 작업은 적어도 ${S.seq}초가 걸리므로, 속도 향상은 ${M.SP_ONE} ÷ ${S.seq} = ${M.SP_CAP}를 넘지 못합니다. 어느 시점부터는 병렬 부분을 더해도 효율성이 의미 있게 늘지 않습니다.</p>`,
    cam: { target: [ST.speed - 0.3, 0.4, 0], az: -4, el: 6, dist: 40 }, lit: 'spcurve', look: {}, scene: 'speed',
    fig: "속도 향상이 평평해짐",
  },
  {
    kicker: '4.3', title: "분산 컴퓨팅", sub: "여러 컴퓨터, 하나의 문제",
    body: `
      <p class="lede"><b>분산 컴퓨팅</b>은 여러 장치를 사용하여 프로그램을 실행하는 계산 모델입니다.</p>
      <p>병렬 컴퓨팅이 프로세서끼리 일을 나눈다면, 분산 컴퓨팅은 네트워크로 연결된 컴퓨터 전체가 일을 나눕니다. 각 컴퓨터는 자체 프로세서와 저장 장치를 가집니다.</p>
      <p>그래서 처리 시간이나 저장 공간 요구 때문에 <b>컴퓨터 한 대로는 풀 수 없는</b> 문제를 풀 수 있습니다. 한 기계에 다 들어가지 않을 만큼 큰 데이터도 여러 대에 나누어 담을 수 있습니다.</p>
      <p>또한 컴퓨터 한 대보다 훨씬 큰 문제를 <b>더 빠르게</b> 풀 수 있습니다. 그림(가상)에서 컴퓨터 한 대로 ${D.hours}시간 걸리는 작업은 ${D.parts}개 부분으로 나뉩니다. 각 컴퓨터는 자기 부분을 ${D.each}시간 동안 동시에 처리하고, 결과를 결합하는 데 ${D.combine}시간이 더 걸립니다. 모두 ${D.total}시간이며 속도 향상은 ${g2(D.one / D.total)}입니다.</p>
      <p>병렬 컴퓨팅과 같은 규칙이 적용됩니다. 시간은 순차 단계(여기서는 결과 결합)에 동시에 수행되는 부분 중 가장 긴 시간을 더한 값입니다.</p>`,
    cam: { target: [ST.dist - 0.2, 0.8, 0.8], az: -4, el: 32, dist: 36 }, lit: 'workers', look: {}, scene: 'dist',
    fig: "컴퓨터 여덟 대에 걸친 하나의 작업",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  net0: { text: "네트워크: 송신자, 수신자, 링크로 연결된 라우터들. 송신자와 수신자 사이에는 많은 경로가 있습니다.", facts: () => [['devices', Object.keys(M.NET0.at).length], ['links', M.NET0.links.length]] },
  pk0: { text: `메시지 “${M.MSG}”가 번호가 매겨진 패킷 ${n}개로 나뉩니다. 각 패킷은 자기 경로를 가며, 긴 경로는 늦게 도착합니다.`, facts: s => { const t = at(s, 'packets'); return [['sent', `${M.SENT.filter(x => x <= t).length} of ${n}`], ['arrived', `${M.ARRIVE.filter(x => x <= t).length} of ${n}`], ["도착 순서", arrived.join(', ')]]; } },
  tray: { text: "수신자는 도착한 순서대로 패킷을 보관한 뒤, 번호로 덩어리를 순서대로 다시 맞춥니다.", facts: s => [['message', at(s, 'packets') > M.T_SORT + 1.2 ? `“${M.MSG}”` : "아직 순서대로 아님"]] },
  devs: { text: "컴퓨팅 장치: 프로그램을 실행할 수 있는 물리적 인공물. CED의 예: 컴퓨터, 태블릿, 서버, 라우터, 스마트 센서.", facts: () => M.DEVICES.map(([, nm], i) => [`${i + 1}`, nm]) },
  devlinks: { text: "컴퓨터 네트워크: 데이터를 보내거나 받을 수 있도록 서로 연결된 컴퓨팅 장치.", facts: () => [['devices', M.DEVICES.length], ['links', M.DEV_LINKS.length]] },
  devsys: { text: "컴퓨팅 시스템: 공통의 목적을 위해 함께 작동하는 장치와 프로그램. 네트워크는 컴퓨팅 시스템의 한 종류입니다.", facts: () => [["네트워크는", "컴퓨팅 시스템"]] },
  net1: { text: "장치 여섯 대와 링크 일곱 개. 경로는 링크를 공유하는 장치 사이로만 이동할 수 있습니다.", facts: () => [["A에서 B까지의 경로", M.PATHS1.length], ["최소 홉", M.PATHS1[0].length - 1]] },
  path1: { text: "경로: 송신자에서 수신자까지 직접 연결된 장치들의 열. 라우팅은 그 경로를 찾는 일입니다.", facts: s => { const r = M.routingAt(at(s, 'routing')); return [['path', `${r.k + 1} of ${M.PATHS1.length}`], ['devices', M.pathText(r.p)], ['hops', r.p.length - 1]]; } },
  pipes: { text: "대역폭이 다른 두 링크: 각각 1초에 나를 수 있는 최대 데이터 양.", facts: () => [["넓은 링크", `${B.wide} Mbps`], ["좁은 링크", `${B.narrow} Mbps`]] },
  bits: { text: `각 링크의 같은 ${B.file}메가비트 파일, 메가비트당 타일 하나(가상).`, facts: s => { const t = at(s, 'bw'); return [[`${B.wide} Mbps에서`, `${B.file} Mb 중 ${M.received(B.wide, t)} Mb`], [`${B.narrow} Mbps에서`, `${B.file} Mb 중 ${M.received(B.narrow, t)} Mb`]]; } },
  inet: { text: "같은 개방형 프로토콜을 쓰는 근거리 네트워크들이 라우터를 통해 하나의 네트워크의 네트워크로 연결됨.", facts: () => [["연결된 네트워크", M.LOCAL.length - 1], ["휴대폰", "가정용 라우터를 통해 연결됨"]] },
  inetpk: { text: "한 네트워크에서 다른 네트워크로 건너가는 패킷. 경로는 미리 정해지지 않았고, 각 라우터가 다음으로 넘겨 줍니다.", facts: () => [["학교로", M.routeText2(M.ROUTE2)], ["새 네트워크로", M.routeText2(M.ROUTE2N)]] },
  stream: { text: `데이터 스트림: “${M.MSG}”, ${M.CHUNK}글자씩의 덩어리로 나뉨.`, facts: () => [['chunks', n]] },
  header: { text: "각 덩어리를 싸는 메타데이터: 라우팅을 위한 목적지와 출발지, 재조립을 위한 패킷 번호.", facts: s => { const p = M.packetAt(at(s, 'packet')); return [["생성된 패킷", `${Math.min(p.k, n)} of ${n}`], ["헤더 내용", "받는 곳, 보내는 곳, 번호"]]; } },
  lanes: { text: `각 차선은 송신자, 라우터, 수신자로 이루어집니다. 가는 도중 패킷 ${U.lost + 1}을(를) 잃고, 패킷 ${passer + 1}이(가) 패킷 ${passed + 1}을(를) 앞지릅니다.`, facts: () => [['packets', U.n], ['lost', `packet ${U.lost + 1}`]] },
  tcp: { text: "TCP: 수신자가 도착한 것을 알리고, 빠진 패킷이 다시 전송되어, 데이터가 빠짐없이 순서대로 넘겨집니다.", facts: () => [['delivered', `${U.n}개 모두, 순서대로`], ["완료 시각", `${g2(M.TCP_DONE)} s`]] },
  udp: { text: "UDP: 패킷은 오는 대로 넘겨집니다. 다시 보내지 않으므로 더 빠르지만 데이터를 잃을 수 있습니다.", facts: () => [['delivered', `${U.n}개 중 ${U.n - 1}개: ${M.TU_ORDER.map(i => i + 1).join(', ')}`], ["완료 시각", `${g2(M.UDP_DONE)} s`]] },
  webnet: { text: "인터넷: 서로 연결된 장치와 라우터. 웹이 보내는 모든 것이 패킷으로 그 안을 지나갑니다.", facts: () => [["요청의 경로", M.pathText(M.REQ)]] },
  www: { text: "월드 와이드 웹: 서버에 저장되어 인터넷을 통해 접근하는, 서로 연결된 페이지, 프로그램, 파일의 시스템.", facts: () => [['pages', 2], ['links', 1]] },
  http: { text: "웹의 프로토콜인 HTTP: 브라우저의 페이지 요청과 서버의 응답.", facts: s => { const w = M.webAt(at(s, 'web')); return [['now', w.page2 > 0.5 ? "페이지 2 표시됨" : w.res > 0 ? "응답이 오는 중" : w.req > 0 ? "요청이 가는 중" : "페이지 1 표시됨"]]; } },
  net4: { text: "A에서 B까지 경로가 둘 이상인 장치 일곱 대: 중복성.", facts: () => [["A에서 B까지의 경로", M.paths(M.NET4, 'A', 'B').length], ['links', M.NET4.links.length]] },
  broken: { text: `링크 ${fa}–${fb}: 반복 도중 끊겼다가 복구됩니다.`, facts: s => [['state', M.failed(at(s, 'fault')) ? 'failed' : 'working']] },
  reroute: { text: "빨강: 사용 중인 경로. 파랑: 링크가 끊긴 뒤 데이터가 가는 경로. 링크가 끊길 때 그 위에 있던 패킷은 사라집니다.", facts: s => [["현재 경로", M.pathText(M.failed(at(s, 'fault')) ? M.ROUTE4F : M.ROUTE4)]] },
  fewlinks: { text: "링크가 적음: 비용은 적지만 경로가 하나이고, 하나만 끊겨도 A가 B와 단절되는 링크가 여럿입니다(빨강).", facts: () => [['links', R[0].links], ["A에서 B까지 경로", R[0].paths], ["단일 장애점", list(R[0].critical.map(linkName))]] },
  morelinks: { text: "링크가 많음: 비용은 늘지만 경로가 많고, 어떤 단일 고장도 A와 B를 단절시키지 않습니다.", facts: () => [['links', R[1].links], ["A에서 B까지 경로", R[1].paths], ["A와 B를 단절시키는 최소 고장 수", R[1].cut]] },
  cutmark: { text: "지금 끊긴 링크. A에서 B까지 여전히 경로가 있을까요?", facts: s => { const r = M.redundAt(at(s, 'redund')); return [['network', r.side ? "링크가 많음" : "링크가 적음"], ["끊긴 링크", linkName(r.link)], ["A에서 B", M.connected(r.side ? M.NETR : M.NETL, 'A', 'B', [r.link]) ? "여전히 연결됨" : "끊김"]]; } },
  seqrow: { text: "순차: 모든 단계를 프로세서 하나에서 순서대로 실행. 걸리는 시간은 단계들의 합입니다.", facts: () => [['time', `${M.SEQ_TIME} s`]] },
  parrows: { text: "병렬: 프로세서 세 개에서 A, B, C를 동시에 실행한 뒤 순차 결합 단계를 실행. 걸리는 시간은 가장 긴 병렬 작업에 순차 부분을 더한 값입니다.", facts: () => [['time', `${M.PAR3} s`], ['speedup', g2(M.speedup(M.SEQ_TIME, M.PAR3))]] },
  gantt: { text: `순차 단계 사이에서 프로세서들에 나누어진 ${S.each}초짜리 작업 ${S.tasks}개.`, facts: s => { const k = M.spAt(at(s, 'speed')).n; return [['processors', k], ['time', `${M.spTime(k)} s`]]; } },
  spcurve: { text: `프로세서 수별 속도 향상. 올라가다가 ${M.SP_CAP} 아래에서 평평해집니다. ${S.seq}초의 순차 부분은 줄지 않습니다.`, facts: s => { const k = M.spAt(at(s, 'speed')).n; return [['processors', k], ['speedup', g2(M.SP_ONE / M.spTime(k))], ['limit', M.SP_CAP]]; } },
  workers: { text: "네트워크의 컴퓨터 여덟 대가 각자 데이터의 한 부분에 대해 프로그램의 한 부분을 동시에 실행합니다.", facts: () => [['computers', D.parts], ["각각 시간", D.each]] },
  coord: { text: "조정자가 작업을 나누고 부분을 내보내며 결과를 결합합니다. 이것이 순차 부분입니다.", facts: () => [['combining', `${D.combine} h`]] },
  job: { text: `컴퓨터 한 대로는 너무 느린 작업: ${D.hours}시간(가상). 여덟 대에 나누면 ${D.total}시간이 걸립니다.`, facts: () => [["컴퓨터 한 대", `${D.one} h`], ['distributed', `${D.total} h`], ['speedup', g2(D.one / D.total)]] },
};
