// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, address and line of output comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const C = s => `<code>${esc(s)}</code>`;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const arrow = p => p.join(' → ');
const N = M.NAT, B6 = M.V6, E6 = M.V6EX;
const hopTrans = M.ROUTE0.length - 1, G_R = M.NET_R;

export const PAGES = [
  {
    kicker: "4장", title: "우리의 글로벌 연결 관리하기", sub: "프로토콜, 라우팅, 대규모 네트워크 방어",
    body: `
      <p class="lede">식료품점 계산대의 카드 결제는 가게 안에 머물지 않습니다. 가게의 게이트웨이를 거쳐 인터넷 서비스 제공업체(ISP)가 운영하는 라우터들을 건너 결제 서버에 닿고, 승인은 같은 길로 돌아옵니다.</p>
      <p>그림(가상의 가게)에서 요청은 ${hopTrans}홉을 거칩니다: ${arrow(['checkout', 'gateway', "ISP 라우터", "ISP 라우터", "결제 서버"])}. 이 경로의 어느 한 곳이라도 끊기면 계산대는 카드를 받지 못합니다.</p>
      <p>이 단원은 AP Networking의 4단원 <b>우리의 글로벌 연결 관리하기</b>로, 이 과정의 네 단원 중 마지막입니다. 1–3단원은 기기 한 대에서 시작해 함께 쓰는 가정 또는 소규모 사무실 네트워크로, 다시 기기가 많은 근거리 네트워크로 바깥을 향해 나아갔고, 4단원은 그 네트워크들을 세계의 나머지와 연결합니다.</p>
      <p>다루는 내용은 네트워크가 고장 나거나 실패할 때 일어나는 일(4.1), 프로토콜과 OSI, TCP/IP 모델(4.2), 명령줄과 보안 파일 전송(4.3), 데이터가 네트워크 사이를 오가는 방식(4.4), 대규모 네트워크의 모니터링과 방어(4.5), IPv6와 이중화로 신뢰성과 확장을 설계하기(4.6)입니다.</p>`,
    cam: { target: [ST.open - 0.2, 0, 0.2], az: -6, el: 36, dist: 46 }, lit: 'pay0', look: {}, scene: 'open',
    fig: "결제가 인터넷을 건너다",
  },
  {
    kicker: '4.1', title: "CIA 삼요소", sub: "기밀성, 무결성, 가용성",
    body: `
      <p class="lede">기밀성, 무결성, 가용성은 안전하고 믿을 수 있는 네트워크 통신의 바탕이며, 합쳐서 <b>CIA 삼요소</b>라고 부릅니다.</p>
      <p><b>기밀성</b>은 ${M.CIA[0].means}을 뜻합니다. <b>무결성</b>은 ${M.CIA[1].means}을 뜻합니다. <b>가용성</b>은 ${M.CIA[2].means}을 뜻합니다.</p>
      ${tbl(["이것이 침해되면", "침해의 증거"], M.CIA.map(c => [`<b>${c.name}</b>`, c.signs.join('; ')]))}
      <p>삼요소의 침해는 <b>함께</b> 일어나 영향이 더 커지는 일이 많습니다. 그림에서는 기둥이 하나씩 차례로 무너진 뒤 세 개가 한꺼번에 무너집니다. 단원의 시나리오에 나오는 식료품점에서는 잘못된 가격과 있는데도 품절로 뜨는 상품이 무결성 문제이고, 불안정한 결제는 가용성 문제이며, 네트워크 밖으로 나가는 카드 번호는 기밀성 문제가 됩니다.</p>
      <p>사건의 전체 범위를 파악하려면 무슨 일이 있었는지, 누가 영향을 받았는지, 데이터나 서비스가 어떤 영향을 받았는지를 ${list(M.INVESTIGATE)}을(를) 검토하며 조사해야 합니다.</p>`,
    cam: { target: [ST.cia, 2.4, 0], az: -4, el: 12, dist: 38 }, lit: 'conf', look: {}, scene: 'cia',
    fig: "CIA 삼요소",
  },
  {
    kicker: '4.1', title: "연결이 끊길 때", sub: "시점, 시스템, 장기적 영향",
    body: `
      <p class="lede">네트워크 연결은 통신, 데이터 접근, 서비스 제공 같은 필수 업무를 뒷받침합니다. 연결이 불안정하면 사용자와 직원이 필수 시스템을 쓰지 못해 지연, 오류, 생산성 손실이 생길 수 있습니다.</p>
      <p>영향은 장애가 일어난 <b>시점</b>과 영향을 받은 <b>시스템의 종류</b>에 따라 달라집니다. 그림은 가상의 가게가 맞은 토요일의 카드 결제 ${M.TX_DAY}건을 ${M.clock(M.HOURS.from)}부터 ${M.clock(M.HOURS.from + M.HOURS.tx.length)}까지 보여 줍니다. 같은 ${M.OUT.len}시간짜리 장애라도 늦은 오전 피크(${M.clock(M.OUT.peak)}–${M.clock(M.OUT.peak + M.OUT.len)})에는 결제 ${M.MISS_PEAK}건을 놓치지만 한산한 저녁(${M.clock(M.OUT.low)}–${M.clock(M.OUT.low + M.OUT.len)})에는 ${M.MISS_LOW}건만 놓칩니다. 이용이 몰리는 시간대의 장애가 이용이 적은 시간대의 장애보다 영향이 큽니다.</p>
      <p>긴급 대응, 전력, 수도 같은 <b>핵심 기반 시설</b>은 언제 장애가 나더라도 심각한 결과가 생길 수 있습니다. 식품 공급망, 의료, 군사 같은 분야에서는 연결 장애가 기능이나 공공 안전에 심각한 결과를 낳을 수 있습니다.</p>
      <p>장애가 길어지거나 반복되면 <b>장기적</b>인 결과가 따릅니다. 놓친 거래나 떨어진 생산성에서 오는 금전적 손실, 고객이나 투자자를 떠나게 하는 평판 훼손, 특히 공공 기관과 핵심 서비스에 대한 대중의 신뢰 하락입니다.</p>`,
    cam: { target: [ST.outage, 0.9, 0], az: -3, el: 6, dist: 34 }, lit: 'outwin', look: {}, scene: 'outage',
    fig: "하루 중 두 시간대에 난 같은 장애",
  },
  {
    kicker: '4.2', title: "목적지를 찾는 프로토콜", sub: "MAC과 ARP, IP, DHCP, DNS",
    body: `
      <p class="lede"><b>네트워크 프로토콜</b>은 전송 중인 데이터가 알아볼 수 있게, 그리고 올바르게 처리되게 하는 규칙을 정합니다. 일부는 기기와 네트워크를 식별해서 데이터가 올바른 목적지로 가도록 합니다.</p>
      ${tbl(["프로토콜 또는 주소", "하는 일"], [["MAC 주소와 ARP", "로컬 네트워크의 기기를 식별함"], ["IP 주소", "로컬 및 원격 기기를 식별함"], ['DHCP', "기기에 IP 주소를 자동으로 할당함"], ['DNS', "도메인 이름을 IP 주소로 바꿔 줌"]])}
      <p>그림은 노트북이 네트워크에 들어오는 과정을 따라갑니다. <b>DHCP</b>: 주소를 요청하면 DHCP 서버(여기서는 게이트웨이 라우터)가 ${M.DHCP.ip}을(를) 할당하고, 서브넷 마스크는 ${M.DHCP.mask}, 게이트웨이는 ${M.DHCP.gw}, 그리고 DNS 서버도 알려 줍니다.</p>
      <p><b>DNS</b>: 사용자가 ${M.DNS.name}을(를) 입력하면 노트북이 DNS 서버에 묻고, 서버는 ${M.DNS.ip} 같은 Google의 공개 IP 주소 가운데 하나로 답합니다(과정 교재의 예). 이름은 사람을 위한 것이고, 네트워크는 주소로 경로를 정합니다.</p>
      <p><b>ARP</b>: 프레임을 게이트웨이에 넘기려면 노트북은 게이트웨이의 MAC 주소를 알아야 합니다. 그래서 로컬 네트워크의 모든 기기에 “${M.DHCP.gw}을(를) 가진 쪽이 누구인가?”라고 브로드캐스트하고, 게이트웨이가 ${M.MAC.gw}(으)로 답합니다.</p>`,
    cam: { target: [ST.address - 0.8, 1.2, -1.4], az: -6, el: 30, dist: 54 }, lit: 'asks', look: {}, scene: 'address',
    fig: "DHCP, DNS, ARP",
  },
  {
    kicker: '4.2', title: "데이터를 꾸리고 제공하는 프로토콜", sub: "ICMP, TCP, UDP, 파일, 웹, 이메일",
    body: `
      <p class="lede">다른 프로토콜은 데이터를 어떻게 꾸리고 검증할지 정합니다.</p>
      <p><b>ICMP</b>는 데이터를 전송하는 동안 전송 시간과 오류를 보고하며, <b>ping</b>과 <b>traceroute</b> 같은 도구가 이를 씁니다.</p>
      <p><b>TCP</b>(전송 제어 프로토콜)는 <b>연결 지향</b>입니다. 확인 응답을 추적하고 빠진 데이터를 다시 보냅니다. 전송이 완전하고 정확해야 할 때 씁니다. <b>UDP</b>(사용자 데이터그램 프로토콜)는 <b>비연결형</b>입니다. 스트리밍이나 온라인 게임처럼 정확성보다 속도가 중요할 때 씁니다.</p>
      <p>그림에서는 두 경로 모두 ${M.TU.n}개 중 ${M.TU.lost + 1}번째 조각을 잃어버립니다. TCP는 그 조각에 대한 확인 응답을 받지 못해 다시 보내므로 ${M.TU.n}개가 모두 도착합니다. UDP는 아무것도 돌려보내지 않고 다시 보내지도 않아서, ${M.TU.n}개 중 ${M.TU.n - 1}개가 더 빨리 도착합니다.</p>
      <p>또 다른 프로토콜은 데이터를 어떻게 요청하고 보내고 받을지 정해서 사용자가 콘텐츠와 서비스를 이용하게 합니다.</p>
      ${tbl(['protocol', "용도", 'port'], M.SERVICES)}`,
    cam: { target: [ST.proto - 0.2, 0.3, 0.2], az: -4, el: 36, dist: 44 }, lit: 'tcp', look: {}, scene: 'proto',
    fig: "TCP는 다시 보내고, UDP는 그러지 않음",
  },
  {
    kicker: '4.2', title: "OSI 모델과 TCP/IP 모델", sub: "계층, 그리고 각 계층에서 데이터를 부르는 이름",
    body: `
      <p class="lede"><b>OSI</b>(개방형 시스템 상호 연결) 모델과 <b>TCP/IP</b> 모델은 컴퓨터가 네트워크에서 어떻게 통신하는지 설명하고, 네트워크 장치, 프로토콜, 데이터를 이야기할 공통 언어를 제공합니다.</p>
      <p>OSI 모델은 프로토콜을 기능에 따라 일곱 계층으로 나눕니다. 이는 TCP/IP의 네 계층과 대응합니다. OSI 1–2계층은 네트워크 접근 계층, 3계층은 인터넷 계층, 4계층은 전송 계층, 흔히 <b>상위 계층</b>이라 부르는 5–7계층은 응용 계층에 해당합니다.</p>
      ${tbl(["OSI 계층", 'includes', 'PDU', "TCP/IP 계층"], M.OSI.map(([n, nm, pdu, has]) => [`${n} · ${nm}`, n >= 5 ? "상위 계층: DNS, HTTPS 같은 응용 프로토콜" : has, pdu, M.tcpipOf(n)]))}
      <p><b>프로토콜 데이터 단위</b>(PDU)는 네트워크로 보내는 정보의 한 단위로, 데이터에 그것을 보내는 데 필요한 프로토콜 정보를 더한 것입니다. 정보가 더해져 <b>캡슐화</b>되면서 계층마다 달라집니다. 그림에서 데이터(빨강)는 송신자의 스택을 따라 내려갑니다. 전송 계층 헤더가 붙으면 <b>세그먼트</b>, 네트워크 계층 헤더가 붙으면 <b>패킷</b>, 데이터 링크 계층의 헤더와 트레일러가 붙으면 <b>프레임</b>이 되고, 물리 계층이 이를 <b>비트</b>로 내보냅니다. TCP/IP의 네트워크 접근 계층은 비트와 프레임을 모두 다룹니다.</p>`,
    cam: { target: [ST.osi - 0.2, 2.3, 0.4], az: -6, el: 12, dist: 38 }, lit: 'pdu', look: {}, scene: 'osi',
    fig: "스택을 따라 내려가기: 캡슐화",
  },
  {
    kicker: '4.2', title: "계층별로 문제 해결하기", sub: "하향식, 상향식, 중간 시작",
    body: `
      <p class="lede">OSI 모델과 TCP/IP 모델의 계층은 문제 해결의 틀이 될 수 있습니다. 모델을 쓰면 케이블 문제는 물리 계층, 방화벽 문제는 전송 계층처럼 문제를 한 계층으로 좁히고, 어디서 시작해 다음에 무엇을 점검할지 알 수 있습니다.</p>
      ${tbl(['layer', 'includes'], M.TLAYERS.map(([a, b]) => [a, b]))}
      <p>어떤 방식을 쓸지는 증상에 따라 달라집니다.</p>
      ${tbl(['approach', 'starts'], M.APPROACH.map(([a, b]) => [a, b]))}
      <p>그림에서 결함은 전송 계층에 있는 방화벽 규칙입니다. 상향식은 거기에 닿기까지 ${M.checksTo(M.APPROACH[0][2])}개 계층을 점검하고, 하향식과 중간 시작은 각각 ${M.checksTo(M.APPROACH[1][2])}개 계층을 점검합니다. 케이블이 뽑혀 있었다면 상향식이 가장 먼저 찾았을 것입니다. 링크 표시등이 꺼져 있다면 맨 아래에서 시작하는 것이 좋고, 다른 애플리케이션은 되는데 하나만 안 된다면 맨 위에서 시작하는 것이 좋습니다.</p>`,
    cam: { target: [ST.trouble + 1.0, 2.2, 0], az: -4, el: 12, dist: 36 }, lit: 'checker', look: {}, scene: 'trouble',
    fig: "계층을 거치는 세 가지 방법",
  },
  {
    kicker: '4.3', title: "명령줄", sub: "경로, 프롬프트, 작업 디렉터리",
    body: `
      <p class="lede"><b>GUI</b>가 더 직관적일 수 있지만, <b>CLI</b>(명령줄 인터페이스)는 작업을 자동화하고 반복하기 쉽습니다. 많은 기기에는 CLI만 있습니다. CLI는 GUI보다 공간을 덜 차지하고 처리 능력을 덜 써서, 사용자의 작업, 애플리케이션, 저장 공간에 더 많이 남겨 줍니다.</p>
      <p><b>Linux</b>에서 위치는 루트 디렉터리 ${C('/')}에서 시작해 그 안에 겹겹이 들어 있는 디렉터리 이름이 뒤따릅니다. ${C('/home/user/Desktop')}에서 home은 루트 디렉터리 안의 디렉터리이고, user는 home 안에, Desktop은 user 안에 있습니다. 많은 셸은 프롬프트를 달러 기호 ${C('$')}로 보여 주며, 물결표 ${C('~')}는 현재 사용자의 홈 디렉터리를 뜻합니다.</p>
      ${pre([`${M.prompt('/home/user/Desktop')}`, `${M.prompt(M.HOME)}`])}
      <p>첫 번째는 Desktop에서 입력을 기다리는 상태이고, 두 번째는 사용자의 홈 디렉터리에서 기다리는 상태입니다. Windows의 독점 CLI인 <b>명령 프롬프트</b>는 ${C(M.WIN.path)}처럼 드라이브 문자로 경로를 시작하며, 오른쪽 꺾쇠 ${C(M.WIN.prompt)}가 보이면 입력할 준비가 된 것입니다.</p>
      <p><b>절대 경로</b>는 루트(${C('/home/user/Desktop')})에서 시작하고, <b>상대 경로</b>는 작업 디렉터리에서 시작합니다. ${C(M.HOME)}에서 상대 경로 ${C("Desktop")}는 ${C('/home/user/Desktop')}을(를) 뜻합니다. 그림에서는 세션이 진행되면서 작업 디렉터리(빨강)가 옮겨 갑니다.</p>`,
    cam: { target: [ST.cli + 0.4, 1.9, 0], az: -2, el: 6, dist: 46 }, lit: 'cwd', look: {}, scene: 'cli',
    fig: "파일 시스템과 세션",
  },
  {
    kicker: '4.3', title: "명령, 옵션, 인수", sub: "cd, ls, dir, pwd, help, man",
    body: `
      <p class="lede">CLI 명령은 <b>명령</b>, <b>옵션</b>, <b>인수</b>라는 하나의 문법을 따릅니다. 명령은 실행할 프로그램이고, 옵션(스위치나 플래그라고도 하며 흔히 대시로 시작함)은 동작 방식이나 출력을 바꾸며, 인수는 파일이나 경로처럼 작업 대상을 알려 줍니다.</p>
      ${tbl(['command', "하는 일"], [[C('ls'), "숨김 파일을 빼고 작업 디렉터리를 나열함"], [C("ls -a"), "숨김 파일과 숨김 디렉터리까지 전부 나열함"], [C("ls user1"), "숨김 파일을 빼고 user1 디렉터리를 나열함"], [C("ls -a user1"), "숨김 파일까지 포함해 user1을 나열함"]])}
      <p>이동하려면 ${C('cd')}은(는) 작업 디렉터리를 바꾸고, ${C('ls')}은(는) 디렉터리를 나열하며(Mac/Linux), ${C('dir')}은(는) 디렉터리를 보여 주고(Windows), ${C('pwd')}은(는) 작업 디렉터리를 보여 줍니다(Mac/Linux). ${C('cd')}를 쓰면 다음과 같습니다.</p>
      ${tbl(['command', "이동함"], [[C("cd subdirectory_name"), "현재 위치의 하위 디렉터리"], [C("cd .."), "루트 디렉터리 쪽으로 한 단계"], [C("cd ~"), "홈 디렉터리"], [C("cd /"), "루트 디렉터리"]])}
      <p>그림의 세션은 ${list(M.SESSION.map(s => C(s.c)))}을(를) 실행합니다. ${C('.bashrc')}처럼 점으로 시작하는 이름은 숨겨져 있어서 ${C('-a')}을(를) 쓸 때만 나타납니다.</p>
      <p>${C('help')}은(는) 명령의 개요를 알려 주고, ${C('man')}은(는) 자세한 문서와 모든 옵션 및 사용법을 알려 줍니다.</p>`,
    cam: { target: [ST.cli + 4.6, 2.2, 0], az: -2, el: 6, dist: 28 }, lit: 'term', look: {}, scene: 'cli',
    fig: "명령 하나씩 따라가는 세션",
  },
  {
    kicker: '4.3', title: "보안 파일 전송", sub: "SSH와 SFTP",
    body: `
      <p class="lede"><b>SSH</b>(Secure Shell)는 CLI에서 원격 시스템에 안전하게 접속하는 프로토콜입니다. 사용자와 원격 기기 사이에 오가는 모든 데이터를 암호화합니다.</p>
      <p><b>SFTP</b>(Secure File Transfer Protocol)는 기기 사이에서 파일을 전송합니다. 연결에 SSH를 쓰므로 로그인 자격 증명을 포함한 모든 데이터가 가는 동안 암호화됩니다. SSH와 SFTP는 둘 다 <b>포트 ${M.SFTP.port}</b>를 씁니다.</p>
      <p>세션은 ${C("sftp <remote_username>@<remote_hostname_or_IP_address>")}(으)로 시작합니다. ${M.SFTP.host}에 있는 사용자 ${M.SFTP.user}에 접속하려면(교재의 예) 이렇게 합니다.</p>
      ${pre(M.SFTP_LINES.map(([, l]) => l))}
      <p>그다음 사용자가 비밀번호를 입력하는데, 보안 기능으로 입력하는 동안에는 아무것도 표시되지 않습니다. 세션 안에서 ${C('ls')}, ${C('cd')}, ${C('pwd')}은(는) <b>원격</b> 기기에서 작동합니다. ${C("get filename")}은(는) 원격 기기의 파일을 로컬 기기로 <b>내려받고</b>, ${C("put filename")}은(는) 로컬 기기의 파일을 원격 기기로 <b>올립니다</b>.</p>`,
    cam: { target: [ST.sftp, 2.2, -0.6], az: -4, el: 14, dist: 42 }, lit: 'tunnel', look: {}, scene: 'sftp',
    fig: "SSH 위의 SFTP 세션",
  },
  {
    kicker: '4.4', title: "로컬 네트워크를 벗어나기", sub: "기본 게이트웨이와 NAT",
    body: `
      <p class="lede">데이터에 주소를 붙일 때 보내는 호스트는 자신의 IPv4 주소와 서브넷 마스크를 목적지의 것과 비교합니다. 목적지가 <b>다른 네트워크</b>에 있으면 데이터는 <b>기본 게이트웨이</b>로 가서 하나 이상의 라우터를 거쳐야 합니다.</p>
      <p>그림의 노트북은 ${N.priv}이고 마스크는 ${N.mask}이므로, 이 노트북의 네트워크는 ${M.netOf(N.priv, N.mask)}입니다. 웹 서버 ${N.server}은(는) 다른 네트워크인 ${M.netOf(N.server, N.mask)}에 있으므로 패킷은 게이트웨이 ${N.gw}(으)로 갑니다. ${N.peer}(네트워크 ${M.netOf(N.peer, N.mask)})로 가는 패킷은 곧바로 그곳으로 갑니다.</p>
      <p><b>네트워크 주소 변환</b>(NAT)은 사설 IP 주소를 쓰는 내부 기기가 외부 기기와 데이터를 주고받게 합니다. 게이트웨이는 나가는 패킷마다 출발지 주소를 자신의 외부 주소 하나로 바꾸므로 여러 기기가 공인 IP 주소 하나를 함께 씁니다. NAT는 공인 주소를 아끼고 보안 한 겹을 더합니다.</p>
      <p>교재의 예에서 라우터는 트래픽이 나갈 때 ${N.priv}을(를) 자신의 공인 주소 ${N.pub}(으)로 바꿉니다. 웹 서버의 응답은 ${N.pub}(으)로 가고, 라우터는 목적지를 다시 ${N.priv}(으)로 바꿔서 올바른 기기에 전달합니다.</p>`,
    cam: { target: [ST.nat + 0.2, 0.6, 0], az: -4, el: 34, dist: 49 }, lit: 'natpk', look: {}, scene: 'nat',
    fig: "게이트웨이의 NAT",
  },
  {
    kicker: '4.4', title: "라우팅 테이블과 메트릭", sub: "메트릭이 가장 낮은 경로가 이긴다",
    body: `
      <p class="lede">라우터와 라우팅 기능이 있는 스위치는 <b>라우팅 테이블</b>을 보고 패킷을 어디로 보낼지 정합니다. 라우팅 테이블에는 알려진 네트워크와 각 네트워크로 가는 최적 경로가 적혀 있습니다. <b>홉</b>은 한 라우터에서 다른 라우터로 넘어가는 한 번의 전달이며, 첫 번째는 게이트웨이를 거치고 그다음부터는 흔히 ISP가 운영하는 라우터를 거칩니다. 목적지 네트워크에서는 마지막 라우터가 사설 IP 주소로 기기에 패킷을 전달합니다.</p>
      <p>라우팅 테이블의 항목에는 목적지 네트워크의 주소와 서브넷 마스크, 다음 홉의 주소, 다음 홉으로 향하는 물리 인터페이스, 그리고 홉 수나 시간 같은 비용의 척도인 <b>메트릭</b>이 들어 있습니다. 그림에서 R1은 ${M.DEST.net}/${M.prefix(M.DEST.mask)}로 가는 경로가 두 개입니다. R2를 거치는 경로(메트릭 ${M.metricVia('R2', M.COST)})와 R3을 거치는 경로(메트릭 ${M.metricVia('R3', M.COST)})입니다. 메트릭이 낮은 쪽이 이깁니다. 즉 ${arrow(M.BEST.p)}입니다.</p>
      <p>경로는 <b>정적</b>으로 정하거나 라우터가 어떻게 통신하고 경로를 고를지 정하는 라우팅 프로토콜로 <b>동적</b>으로 정합니다. 메트릭은 거리, 속도, 대역폭 같은 조건을 반영하며 혼잡, 장애, 링크 속도에 따라 시간이 지나면서 바뀝니다. R3–R5가 혼잡해지면 그 메트릭이 ${M.JAM.cost}(으)로 오르고, R3을 거치는 경로의 비용은 ${M.metricVia('R3', M.COST_JAM)}이(가) 되어 트래픽은 ${arrow(M.BEST_JAM.p)}(으)로 옮겨 갑니다.</p>
      ${tbl(['protocol', "선택 기준"], [['RIP', "홉 수: 출발지와 목적지 사이의 라우터 수가 가장 적은 것"], ['OSPF', "링크 속도와 대역폭. 가장 짧은 경로를 쓰도록 필요에 따라 경로를 다시 정함"], ['BGP', "ISP가 운영하는 인터넷의 큰 구간들 사이에서 패킷을 라우팅함"], ['IS-IS', "링크 상태. 가장 믿을 수 있는 경로를 계산함"]])}
      <p>프로토콜마다 메트릭을 계산하는 방식이 다릅니다. 홉 수를 세는 RIP라면 이 트래픽을 항상 ${arrow(M.FEWEST)}(으)로 보낼 것입니다(${M.FEWEST.length - 1}홉).</p>`,
    cam: { target: [ST.rtable + 0.6, 1.4, -0.8], az: -4, el: 28, dist: 53 }, lit: 'rtab', look: {}, scene: 'rtable',
    fig: "라우팅 테이블과 달라지는 메트릭",
  },
  {
    kicker: '4.4', title: "경로 추적하기", sub: "traceroute와 tracert",
    body: `
      <p class="lede"><b>traceroute</b>(Mac/Linux)와 <b>tracert</b>(Windows)는 패킷이 출발지 네트워크에서 목적지 네트워크까지 가는 경로를 홉마다 IPv4 주소로 보여 주는 명령줄 도구입니다.</p>
      <p>출력의 한 줄이 한 홉입니다. 그 홉의 IP 주소나 도메인 이름과 응답 시간(여기서는 세 번 시도한 값)이 나옵니다.</p>
      ${pre([`${M.TRACE.dest}(${M.TRACE.dest})까지 traceroute, 최대 30홉`, ...M.HOPS.map((_, i) => M.traceLine(i, false))])}
      <p>이 출력으로 <b>홉 수를 셀</b> 수 있고(여기서는 ${M.HOPS.length}), <b>지연</b>과 <b>장애 지점</b>도 찾을 수 있습니다. 응답 시간은 홉 ${M.BIG_JUMP[0]}에서 약 ${M.BIG_JUMP[1].toFixed(1)} ms 뛰어오릅니다. 지연은 홉 ${M.BIG_JUMP[0] - 1}과 홉 ${M.BIG_JUMP[0]} 사이의 링크에 있습니다(아마 장거리 링크일 것입니다). 그림의 두 번째 구간에서는 홉 ${M.TRACE.fail} 뒤에서 링크가 끊깁니다. 홉 ${M.TRACE.fail}은 여전히 응답하지만 그 뒤의 모든 줄은 응답이 없는 ${C('* * *')}입니다. 장애는 마지막으로 응답한 홉 바로 다음에 있습니다.</p>`,
    cam: { target: [ST.trace, 2.0, -0.6], az: -4, el: 20, dist: 51 }, lit: 'tout', look: {}, scene: 'trace',
    fig: "홉마다 보는 traceroute",
  },
  {
    kicker: '4.5', title: "관리되는 네트워크 안의 위협", sub: "오용, 물리적 접근, 수평 이동",
    body: `
      <p class="lede">위협이 모두 바깥에서 오는 것은 아닙니다. 규모가 큰 관리형 네트워크에서 흔한 세 가지 위협의 영향은 다음과 같습니다.</p>
      <p><b>사용자의 오용.</b> 무단 접근, 데이터 노출, 서비스 중단은 우연이든 고의든 오용에서 올 수 있습니다. 자기 역할을 넘는 자원에 접근하거나, 데이터를 잘못 다루거나, 안전한 절차를 따르지 않는 경우입니다.</p>
      <p><b>물리적 접근.</b> 보안 구역에 들어간 사람은 네트워크에 연결된 기기에 직접 접근하고, 데이터를 훔치고, 장비를 조작할 수 있습니다. <b>테일게이팅</b>, <b>피기배킹</b>, 노트북과 서버 도난은 물리적 접근 통제를 우회하여 내부 침해의 위험을 높입니다.</p>
      <p><b>수평 이동.</b> 공격자나 악성 소프트웨어가 네트워크를 가로질러 이동하면 광범위한 데이터 침해, 서비스 중단, 관리 권한 상실로 이어질 수 있습니다. 내부 모니터링, 접근 통제 경계, 격리가 없는 세그먼트 분리형 또는 대규모 네트워크에서 더 일어나기 쉽습니다.</p>
      <p>그림에서 감염된 컴퓨터 한 대가 평면 네트워크에서는 ${M.LAT.n}대 전부로 퍼집니다. 방화벽 뒤에서 두 세그먼트로 나누면 같은 감염이 ${M.LAT.seg}에서 멈춥니다. <b>세그먼트 분리</b>는 기기 그룹 사이의 접근을 제한하고 수평 이동을 막습니다.</p>`,
    cam: { target: [ST.threat + 1.2, 0.4, 0], az: -4, el: 42, dist: 53 }, lit: 'fw', look: {}, scene: 'threat',
    fig: "격리된 수평 이동",
  },
  {
    kicker: '4.5', title: "보안 통제 고르기", sub: "정책, 물리적 통제, 접근",
    body: `
      <p class="lede">조직은 여러 <b>보안 통제</b>를 조합해 취약점마다 다른 영향을 줄입니다. 관리자는 위협마다 발생 가능성과 영향을 따져 보고, 비용 대비 효과가 좋고 확장할 수 있으며 관리 환경에 맞는 통제를 고릅니다.</p>
      <p><b>정책과 절차</b>는 허용되는 행동을 정하고 시스템과 데이터를 쓰는 방식을 표준화해서 잘못된 설정, 잘못된 취급, 부적절한 접근을 줄임으로써 사용자 때문에 생기는 취약점을 줄입니다.</p>
      ${tbl(['policy', 'defines'], M.POLICIES)}
      <p><b>물리적 통제</b>는 기기에 직접 접근했을 때의 영향을 줄입니다. 접근을 막기 위한 울타리, 카메라, 현장 경비, 출입을 통제하는 카드 리더와 출입 통제 출입 통제 전실(맨트랩), 보안실이나 서버 캐비닛에 잠가 둔 기기, 데스크톱과 노트북의 케이블 잠금장치, 사회공학을 알아보고 대응하도록 훈련받은 직원이 있습니다.</p>
      <p><b>무단 접근에 맞서려면</b> 강력한 비밀번호 정책과 계정 잠금 설정, <b>최소 권한</b> 원칙, 수평 이동을 막는 기기 그룹 사이의 세그먼트 분리, 보호된 시스템으로 들어오는 허가 없는 트래픽을 막는 방화벽, 의심스러운 활동을 탐지하고 경고하는 네트워크 모니터링이 필요합니다.</p>`,
    cam: { target: [ST.threat + 4.8, 0.4, 0], az: -4, el: 40, dist: 40 }, lit: 'segd', look: {}, scene: 'threat',
    fig: "세그먼트 사이의 방화벽",
  },
  {
    kicker: '4.5', title: "IDS와 IPS 로그 읽기", sub: "위협, 그리고 공격이 아닌 문제",
    body: `
      <p class="lede"><b>IDS</b>(침입 탐지 시스템)와 <b>IPS</b>(침입 방지 시스템)는 트래픽을 감시하고 분석해 의심스럽거나 악의적인 행동의 징후를 찾는 도구입니다. IDS는 트래픽을 감시하다가 위협을 발견하면 <b>경보를 발생</b>시키고, IPS는 트래픽을 검사해서 의심스러운 트래픽을 곧바로 <b>차단</b>할 수 있습니다.</p>
      <p>그림에서 IDS는 트래픽의 사본을 지켜보다가 악의적인 패킷마다 경보를 울리고, 경로 중간에 놓인 IPS는 그 패킷을 막습니다.</p>
      <p>로그를 정기적으로 검토하면 의심스러운 활동을 일찍 잡아 더 빨리 대응할 수 있고, 보안 정책을 다듬고 오탐을 줄이는 데에도 도움이 됩니다. 가상의 로그를 봅시다.</p>
      ${pre(M.LOG.map(([t, l, m]) => `${t}  ${l.padEnd(5)}  ${m}`))}
      ${tbl(["보안 위협의 징후", "성능 또는 설정 문제의 징후"], [["반복되는 로그인 실패", "트래픽 양이나 패킷 속도의 갑작스러운 증가"], ["업무 시간 외의 접근 시도", "잦은 패킷 손실이나 타임아웃 오류"], ["알려진 악성 IP 주소에 연결", "프로토콜 오용이나 예상 밖의 서비스 동작"], ["악성코드 시그니처나 의심스러운 파일에 대한 경보", "반복되는 연결 실패나 서비스 중단"], ["허가 없는 네트워크 스캔", '']])}
      <p>처음 ${M.LOG.filter(l => l[3] === 'threat').length}줄은 공격자(빨강)의 존재를 시사하고, 마지막 ${M.LOG.filter(l => l[3] === 'performance').length}줄은 누가 일으킨 것은 아니더라도 가용성과 신뢰성에 영향을 주는 기술적 문제(파랑)를 시사합니다.</p>`,
    cam: { target: [ST.ids, 1.8, -0.4], az: -4, el: 22, dist: 51 }, lit: 'ipswall', look: {}, scene: 'ids',
    fig: "IDS는 경보를 울리고, IPS는 차단한다",
  },
  {
    kicker: '4.5', title: "VLAN 설정하기", sub: "계획, ID, 포트, 확인",
    body: `
      <p class="lede"><b>VLAN</b>(가상 LAN)은 부서, 사용자 역할, 기기 종류에 따라 기기를 논리적으로 분리된 그룹으로 나눕니다. VLAN은 브로드캐스트 트래픽을 제한하고 혼잡을 줄이며 민감한 시스템에 대한 접근을 제한하는 데 도움이 됩니다. 서로 다른 VLAN에 있는 기기는 라우팅을 켜지 않으면 통신할 수 없습니다.</p>
      <p>설정은 기능이나 보안 수준에 따라 사용자나 기기를 묶는 <b>세그먼트 분리 계획</b>에서 시작합니다. 각 VLAN은 고유한 <b>VLAN ID</b>를 받고 이름을 붙일 수 있습니다. 기기는 그 ID로 설정된 스위치 포트에 연결하면 VLAN에 들어갑니다. 교재의 가정 예시는 다음과 같습니다.</p>
      ${tbl(['VLAN', 'ports', 'devices'], M.VLANS.map(([id, , ps, d]) => [id, `${ps[0]}–${ps[ps.length - 1]}`, d]))}
      <p><b>액세스 포트</b>는 기기 하나를 하나의 VLAN에 연결하고, <b>트렁크 포트</b>는 여러 VLAN의 트래픽을 스위치나 라우터 사이로 실어 나릅니다. 스위치에서 CLI나 GUI로 VLAN을 만들고, ID를 주고, 포트를 할당하면 그 포트에 연결된 기기가 자동으로 VLAN에 들어갑니다.</p>
      <p>확인하는 방법은 이렇습니다. 같은 VLAN의 기기끼리는 서로 닿아야 하고, 다른 VLAN의 기기는 라우팅이 설정된 경우에만 닿아야 합니다. 이는 ${C('ping')}와(과) ${C('traceroute')}(으)로 시험하고, ${C("show vlan brief")}은(는) 각 VLAN과 그 포트를 나열합니다. 그림에서는 VLAN마다 차례로 보낸 브로드캐스트가 자기 포트에만 닿습니다.</p>`,
    cam: { target: [ST.vlan, 2.0, 0], az: -4, el: 22, dist: 46 }, lit: 'bcast', look: {}, scene: 'vlan',
    fig: "스위치 하나에 VLAN 넷",
  },
  {
    kicker: '4.6', title: "IPv6", sub: "128비트를 짧게 쓰기",
    body: `
      <p class="lede"><b>IPv6</b>는 인터넷에 연결된 기기의 급격한 증가를 뒷받침하고, 곧 바닥날 것으로 예상되는 IPv4 주소 공간 문제를 해결하려고 만들어졌습니다.</p>
      <p>IPv6 주소는 <b>${B6.bits}비트</b>이며, 보통 ${B6.per}비트씩 <b>${B6.hextets}개의 헥스텟</b>으로 묶어 16진수로 쓰고 콜론으로 구분합니다. 그래서 2<sup>${B6.bits}</sup> ≈ ${M.sci(M.SPACE6)}개의 주소를 쓸 수 있고, 모든 기기가 전 세계에서 고유하고 라우팅 가능한 주소를 가질 만큼 충분합니다. IPv4는 32비트라서 2<sup>32</sup> = ${Number(M.SPACE4).toLocaleString('en-US')}개입니다.</p>
      <p><b>압축</b>한 형태는 각 헥스텟 앞의 0을 생략하고, 모두 0인 헥스텟이 이어진 부분을 콜론 두 개 ${C('::')}(으)로 바꿉니다(주소 하나에 한 번만 쓸 수 있습니다. 두 번 쓰면 원래대로 읽을 수 없기 때문입니다). 교재의 예시는 다음과 같습니다.</p>
      ${tbl(['full', 'compressed'], E6.map(a => [C(a), C(M.compress(a))]))}
      <p>그림에서는 각 주소가 앞의 0을 잃은 다음 0이 이어진 부분(빨강)이 ${C('::')}(으)로 합쳐집니다. IPv6는 헤더와 라우팅 과정이 단순해서 IPv4보다 데이터를 더 효율적으로 전송하기도 합니다.</p>`,
    cam: { target: [ST.ipv6, 1.6, 0], az: -2, el: 4, dist: 32 }, lit: 'zrun', look: {}, scene: 'ipv6',
    fig: "압축한 IPv6 주소",
  },
  {
    kicker: '4.6', title: "신뢰성을 위한 설계", sub: "이중화, 모니터링, 통제, 패치",
    body: `
      <p class="lede"><b>이중화</b>는 주 시스템이 고장 났을 때를 대비해 예비 수단을 준비해 두어 신뢰성을 높입니다.</p>
      <p>흔한 방법은 발전기나 <b>UPS</b>를 통한 예비 전원, 보조 라우터와 스위치, 주 ISP가 장애일 때 쓰는 모바일 또는 위성 인터넷, 핵심 데이터의 정기 백업입니다. 그림에서는 주 라우터가 고장 나면 보조 라우터가 트래픽을 맡고(파랑), ISP가 끊기면 모바일 회선이 맡고, 전원이 나가면 UPS가 모든 것을 계속 돌립니다.</p>
      <p><b>모니터링과 경보</b> 도구는 고장이나 의심스러운 활동을 빨리 탐지하여 가용성을 지키는 데 도움이 됩니다. 그림에서는 고장 하나하나가 경보를 울립니다.</p>
      <p>방화벽, 침입 방지 시스템, 접근 통제 같은 <b>보안 통제</b>는 공격이나 잘못된 설정으로 장애가 생길 위험을 줄입니다.</p>
      <p><b>소프트웨어 업데이트와 패치</b>를 적용하고 기록하면 고장 위험이 줄고, 장애가 실제로 일어났을 때 복구 시간도 줄어듭니다.</p>`,
    cam: { target: [ST.redund + 0.2, 0.8, 0], az: -4, el: 34, dist: 51 }, lit: 'flow', look: {}, scene: 'redund',
    fig: "넘겨받는 백업",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  net0: { text: "가게의 네트워크(계산대 단말기, 재고 서버, 게이트웨이)가 ISP 라우터들에 연결되어 있고, 그 라우터들을 거쳐 결제 서버에 닿는다.", facts: () => [['devices', Object.keys(M.NET0.at).length], ['route', `${M.ROUTE0.length - 1} hops`]] },
  pay0: { text: "나가는 카드 결제(빨강)와 돌아오는 승인(파랑)이 라우터를 하나씩 거친다.", facts: () => [["각 방향 홉", M.ROUTE0.length - 1]] },
  conf: { text: `기밀성: ${M.CIA[0].means}.`, facts: () => M.CIA[0].signs.map((x, i) => [`sign ${i + 1}`, x]) },
  integ: { text: `무결성: ${M.CIA[1].means}.`, facts: () => M.CIA[1].signs.map((x, i) => [`sign ${i + 1}`, x]) },
  avail: { text: `가용성: ${M.CIA[2].means}.`, facts: () => M.CIA[2].signs.map((x, i) => [`sign ${i + 1}`, x]) },
  triad: { text: "안전하고 믿을 수 있는 네트워크 통신은 세 가지 모두에 달려 있습니다. 침해는 흔히 함께 일어나 영향이 더 커집니다.", facts: s => { const c = M.ciaAt(at(s, 'cia')); return [["지금 무너짐", c.on > 0.5 ? (c.k === 3 ? "셋 모두" : M.CIA[c.k].name) : 'none']]; } },
  txbars: { text: "토요일 가상의 가게의 시간당 카드 결제 건수.", facts: () => [["하루 전체", M.TX_DAY], ["가장 바쁜 시간", `${M.clock(M.HOURS.from + M.HOURS.tx.indexOf(Math.max(...M.HOURS.tx)))}, ${Math.max(...M.HOURS.tx)}`]] },
  outwin: { text: `같은 ${M.OUT.len}시간짜리 장애가 두 시간대에 났을 때. 시점이 영향을 바꿉니다.`, facts: () => [[`at ${M.clock(M.OUT.peak)}`, `${M.MISS_PEAK} missed`], [`at ${M.clock(M.OUT.low)}`, `${M.MISS_LOW} missed`]] },
  lan1: { text: "로컬 네트워크(노트북, 휴대폰, DHCP 서버를 겸하는 게이트웨이)와 인터넷의 DNS 서버.", facts: () => [['gateway', M.DHCP.gw], ["DNS 서버", M.DHCP.dns]] },
  asks: { text: "DHCP는 주소를 할당하고, DNS는 이름을 주소로 바꾸며, ARP는 로컬 IP 주소에 해당하는 MAC 주소를 찾습니다.", facts: s => { const a = M.addressAt(at(s, 'address')); return [['now', M.ADDR_STEPS[a.k][0]], ['', M.ADDR_STEPS[a.k][1]]]; } },
  card: { text: "노트북이 단계별로 알게 되는 것.", facts: () => [["IP 주소", M.DHCP.ip], [M.DNS.name, M.DNS.ip], ["게이트웨이 MAC", M.MAC.gw]] },
  lanes2: { text: `각 경로는 송신자, 링크, 수신자로 이루어집니다. 조각 ${M.TU.lost + 1}은(는) 둘 다에서 사라집니다.`, facts: () => [['pieces', M.TU.n]] },
  tcp: { text: "TCP: 연결 지향. 세그먼트마다 확인 응답을 받고, 빠진 것은 다시 보냅니다. 완전하고 정확한 전송을 위한 것입니다.", facts: () => [['delivered', `${M.TU.n} of ${M.TU.n}`], ["완료 시각", `${M.TCP_DONE.toFixed(1)} s`]] },
  udp: { text: "UDP: 비연결형. 확인 응답도 재전송도 없습니다. 스트리밍과 온라인 게임처럼 속도를 위한 것입니다.", facts: () => [['delivered', `${M.TU.n - 1} of ${M.TU.n}`], ["완료 시각", `${M.UDP_DONE.toFixed(1)} s`]] },
  osi: { text: "OSI 모델: 기능에 따라 나뉜 일곱 계층.", facts: () => M.OSI.map(([n, nm, pdu]) => [`${n} ${nm}`, pdu]) },
  tcpip: { text: "TCP/IP 모델: 네 계층. 네트워크 접근 계층은 OSI 1–2계층, 인터넷 계층은 3계층, 전송 계층은 4계층, 응용 계층은 5–7계층입니다.", facts: () => M.TCPIP.map(([nm, , pdu]) => [nm, pdu]) },
  pdu: { text: "프로토콜 데이터 단위: 전송, 네트워크, 데이터 링크 계층에서 헤더로 감싸이고(데이터 링크에서는 트레일러도 붙음) 비트로 전송됩니다.", facts: s => { const o = M.osiAt(at(s, 'osi')); return [['layer', `${o.layer} · ${M.OSI[o.layer - 1][1]}`], ['PDU', M.OSI[o.layer - 1][2]]]; } },
  tstack: { text: "맨 아래의 케이블부터 맨 위의 소프트웨어까지, 각 계층에 놓이는 것.", facts: () => M.TLAYERS.map(([a, b]) => [a, b]) },
  checker: { text: "점검은 접근 방식의 순서에 따라 한 번에 한 계층씩 움직이다가 결함을 찾습니다.", facts: s => { const t = M.troubleAt(at(s, 'trouble')); return [['approach', M.APPROACH[t.k][0]], ["결함까지 점검한 계층", M.checksTo(M.APPROACH[t.k][2])]]; } },
  fs: { text: "Linux 파일 시스템: 루트 디렉터리 /와 그 안에 겹겹이 들어 있는 디렉터리. 점으로 시작하는 이름은 숨겨져 있습니다.", facts: () => [["홈 디렉터리", M.HOME], ["여기서는 숨김", '.bashrc, .profile']] },
  cwd: { text: "작업 디렉터리: 명령이 실행되는 곳이며 상대 경로가 시작되는 곳.", facts: s => { const c = M.cliAt(at(s, 'cli')), S = M.SESSION[c.k]; return [['now', c.move > 0.5 ? S.after : S.before]]; } },
  term: { text: "터미널: 작업 디렉터리를 보여 주는 프롬프트, 입력한 명령, 그 출력.", facts: s => { const c = M.cliAt(at(s, 'cli')); return [['command', M.SESSION[c.k].c], ['output', M.SESSION[c.k].out || "없음: 프롬프트가 바뀜"]]; } },
  ends: { text: `로컬 기기와 원격 호스트 ${M.SFTP.host}.`, facts: () => [['user', M.SFTP.user], ["원격 홈", M.SFTP.home]] },
  tunnel: { text: "SSH 연결: 자격 증명을 포함한 모든 데이터가 양쪽 사이에서 암호화됩니다.", facts: () => [['port', M.SFTP.port], ["사용 주체", "SSH와 SFTP"]] },
  files: { text: "get은 원격 기기에서 로컬 기기로 내려받고, put은 로컬 기기에서 원격 기기로 올립니다.", facts: () => [['get', M.SFTP.get], ['put', M.SFTP.put]] },
  term2: { text: "로컬 CLI에서 입력하는 SFTP 세션. 비밀번호는 입력하는 동안 표시되지 않습니다.", facts: () => [['connect', `sftp ${M.SFTP.user}@${M.SFTP.host}`]] },
  lan2: { text: `공인 주소 하나를 가진 게이트웨이 뒤의 가정 네트워크 ${M.netOf(N.priv, N.mask)}/${M.prefix(N.mask)}.`, facts: () => [['private', `${N.priv}, ${N.peer}`], ['public', N.pub]] },
  natpk: { text: "나갈 때 게이트웨이는 사설 출발지 주소를 자신의 공인 주소로 바꾸고, 들어올 때는 목적지를 다시 변환합니다.", facts: s => { const n = M.natAt(at(s, 'nat')); return [['now', n.back > 0 ? `${N.pub}에 대한 응답 → ${N.priv}` : `${N.priv}에서 온 것 → ${N.pub}`]]; } },
  rnet: { text: "링크로 이어진 라우터들. 링크마다 메트릭이 있습니다. 메트릭이 낮을수록 더 효율적인 경로입니다.", facts: () => G_R.links.filter(([, b]) => b !== 'D').map(([a, b]) => [`${a}–${b}`, M.COST[M.ekey(a, b)]]) },
  rpath: { text: "총 메트릭이 가장 낮은 경로. 메트릭이 바뀌면 경로도 바뀝니다.", facts: s => { const r = M.rtableAt(at(s, 'rtable')), b = r.jam ? M.BEST_JAM : M.BEST; return [['route', arrow(b.p)], ['metric', b.cost]]; } },
  rtab: { text: "R1의 라우팅 테이블: 같은 목적지 네트워크에 대한 항목이 두 개입니다. 메트릭이 낮은 쪽을 씁니다.", facts: s => { const j = M.rtableAt(at(s, 'rtable')).jam, c = j ? M.COST_JAM : M.COST; return [["R2 경유", M.metricVia('R2', c)], ["R3 경유", M.metricVia('R3', c)]]; } },
  hops: { text: "내 컴퓨터에서 나가는 경로: 게이트웨이, ISP 라우터, 목적지.", facts: () => [['hops', M.HOPS.length]] },
  tfail: { text: `홉 ${M.TRACE.fail} 뒤에서 끊기는 링크: 그 너머의 홉은 응답하지 않습니다.`, facts: () => [["응답한 마지막 홉", `${M.TRACE.fail}: ${M.HOPS[M.TRACE.fail - 1][0]}`]] },
  tout: { text: "traceroute의 출력: 홉마다 한 줄이며, 주소와 응답 시간 세 개가 나옵니다.", facts: () => [['hops', M.HOPS.length], ["가장 큰 증가", `홉 ${M.BIG_JUMP[0]}, +${M.BIG_JUMP[1].toFixed(1)} ms`]] },
  flat: { text: "평면 네트워크: 침해된 기기가 다른 기기에 닿는 것을 막는 장치가 내부에 없습니다.", facts: s => [['compromised', `${M.infected(at(s, 'threat'), false)} of ${M.LAT.n}`]] },
  segd: { text: "같은 기기를 두 세그먼트로 나누고 그 사이에 접근 통제 경계를 둔 모습.", facts: s => [['compromised', `${M.infected(at(s, 'threat'), true)} of ${M.LAT.n}`]] },
  fw: { text: "세그먼트 사이의 방화벽이 허가 없는 트래픽을 막아 침해를 가둡니다.", facts: () => [['limits', "수평 이동"]] },
  line: { text: "인터넷에서 네트워크의 스위치로 들어오는 트래픽.", facts: () => [['packets', M.STREAM.n], ['malicious', M.STREAM.bad.length]] },
  idsbox: { text: "IDS는 트래픽을 감시하다가 위협을 발견하면 경보를 발생시킵니다. 트래픽을 멈추지는 않습니다.", facts: () => [['action', 'alert']] },
  ipswall: { text: "IPS는 경로 중간에서 트래픽을 검사하며 의심스러운 트래픽을 즉시 차단할 수 있습니다.", facts: () => [['action', 'block']] },
  stream: { text: "패킷: 정상(종이색)과 악의적(빨강).", facts: () => [['malicious', M.STREAM.bad.map(i => `packet ${i + 1}`).join(', ')]] },
  log: { text: "로그 줄: 위협의 징후(빨강)와 성능이나 설정 문제의 징후(파랑).", facts: () => [['threat', M.LOG.filter(l => l[3] === 'threat').length], ['performance', M.LOG.filter(l => l[3] === 'performance').length]] },
  switch: { text: `VLAN ID가 각각 설정된 액세스 포트 ${M.PORTS}개가 있는 스위치.`, facts: () => M.VLANS.map(([id, nm, ps]) => [`VLAN ${id} ${nm}`, `ports ${ps.join(', ')}`]) },
  vdevs: { text: "기능별로 묶은 기기: 사무실, 스마트와 IoT, 미디어, 가족.", facts: () => M.VLANS.map(([id, , , d]) => [`VLAN ${id}`, d]) },
  bcast: { text: "브로드캐스트는 보낸 쪽 VLAN의 포트에만 닿습니다.", facts: s => { const v = M.vlanAt(at(s, 'vlan')); return [["출발 포트", v.from], ['VLAN', M.vlanOf(v.from)]]; } },
  vbrief: { text: "show vlan brief: 각 VLAN과 그 이름, 상태, 포트.", facts: () => [['VLANs', M.VLANS.length]] },
  hextets: { text: `각각 ${B6.per}비트인 헥스텟 ${B6.hextets}개를 16진수로 쓴 것.`, facts: s => { const v = M.ipv6At(at(s, 'ipv6')); return [['full', E6[v.k]], ['compressed', M.compress(E6[v.k])]]; } },
  zrun: { text: "모두 0인 헥스텟이 가장 길게 이어진 부분을 ::로 바꿉니다(주소당 한 번).", facts: () => [['addresses', `2^${B6.bits}`]] },
  rnet2: { text: "스위치 하나, 라우터 둘, 인터넷으로 가는 길 둘.", facts: () => [['routers', 2], ["나가는 길", 2]] },
  ups: { text: "무정전 전원 장치: 상용 전원이 끊기면 쓰는 예비 전원.", facts: s => [['power', M.redundAt(at(s, 'redund')).k === 3 ? "UPS에서 공급" : 'mains']] },
  failpt: { text: "반복의 이 단계에서 고장 난 부분.", facts: s => { const r = M.redundAt(at(s, 'redund')); return [['stage', M.FAILS[r.k][0]], ["넘겨받는 것", M.FAILS[r.k][1]]]; } },
  flow: { text: "네트워크에서 인터넷으로 가는 트래픽: 평소 경로는 빨강, 예비 경로는 파랑.", facts: s => { const r = M.redundAt(at(s, 'redund')); return [['route', arrow(M.RED_ROUTES[r.k])]]; } },
};
