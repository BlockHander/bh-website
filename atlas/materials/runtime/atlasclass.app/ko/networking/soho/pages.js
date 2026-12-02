// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every fact from the AP Networking framework, Unit 2.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const P0 = M.PING_STATS[0], P1 = M.PING_STATS[1], [cA, cB, cC] = M.CLASSES;
const S = M.sohoById, wired = M.SOHO_LINKS.filter(l => l[2] === 'wired').length, wless = M.SOHO_LINKS.filter(l => l[2] === 'wireless').length;
const hexTable = tbl(['step', 'divide', 'quotient', 'remainder', "16진수 한 자리"], M.HEX_STEPS.map(([n, q, r], i) => [i + 1, `${n} ÷ 16`, q, r, M.hex(r)]));
const camTable = tbl(['device', "MAC 주소", 'port'], M.CAM.map(([d, m, p]) => [d, m, p]));
const classTable = tbl(['class', "네트워크 ID", "기본 마스크", "호스트 주소"], M.CLASSES.map(c => [c.cls, c.net > 1 ? `${c.net} octets` : "1 옥텟", c.mask, `${M.comma(c.hosts)} (약 ${c.cls === 'A' ? "17백만" : c.cls === 'B' ? '65,000' : '254'})`]));
const kindTable = tbl(['kind', 'range', "용도"], [
  ...M.PRIVATE.map(([c, a, b]) => [`사설, 클래스 ${c}`, `${a}–${b}`, "LAN 안에서만"]),
  ['APIPA', `${M.APIPA[0]}–${M.APIPA[1]}`, "응답한 DHCP 서버 없음"],
  ['loopback', M.LOOPBACK, "기기 자신, 테스트용"],
  ['public', "그 밖에 사용 중인 모든 것", "인터넷에서 접근 가능"]]);
const mediaTable = tbl(['medium', 'cost', 'installation', 'speed', 'interference'], M.MEDIA.filter(m => m.id !== 'stp').map(m => [m.id === 'utp' ? "트위스트 페어 (UTP 또는 STP)" : m.name, m.cost, m.install, m.speed, m.id === 'utp' ? "EMI가 심하면 STP, 대부분의 설치에는 UTP" : m.emi]));
const ruleTable = tbl(['#', 'action', 'direction', 'protocol', 'port', 'for'], M.RULES.map((r, i) => [i + 1, ...r]));
const ipv4Table = tbl(['octet', 'bits', 'decimal'], M.IPV4_BITS.split('.').map((b, i) => [i + 1, b, M.fromBits(b)]));
const gwParts = M.GATEWAY_PARTS;

export const PAGES = [
  {
    kicker: "2장", title: "함께 쓰는 연결 관리하기", sub: "가정 또는 소규모 사무실 네트워크",
    body: `
      <p class="lede">가정이나 소규모 사무실의 모든 기기가 하나의 인터넷 연결을 나눠 쓰는 것, 그것이 <b>SOHO</b>(small office/home office, 소규모 사무실/가정 사무실) 네트워크입니다.</p>
      <p>그림(가상의 상황)에서는 무선 게이트웨이가 ISP에서 인터넷을 들여와 나눠 줍니다. 스위치가 유선 기기를 이어 주고, 기기 ${wless}대는 선 없이 접속합니다. 휴대폰이 웹사이트를 불러오는 동안 데스크톱은 인쇄하고 노트북은 네트워크 저장소에 파일을 저장합니다. 모두 한 네트워크에서 동시에 일어납니다.</p>
      <p>많은 기기가 나눠 쓰면 잘못될 수 있는 일도 많아지고 계획할 일도 많아집니다. 어떤 주소가 누구의 것인지, 어떤 케이블이나 연결을 쓸지, 무엇을 보호할지입니다.</p>
      <p>이곳은 AP Networking의 2단원으로, 네 단원 중 두 번째입니다. 1단원은 기기 한 대의 연결을 관리했고, 이 단원은 함께 쓰는 네트워크를 관리합니다. 문제 해결(2.1), 주소와 함께 문서화하기(2.2), 업그레이드(2.3), 미디어 서버 같은 기능 추가와 AI의 조언 점검(2.4), 보호하기(2.5, 2.6)를 다룹니다. 3단원은 훨씬 더 많은 연결로 이루어진 네트워크로 이어집니다.</p>`,
    cam: { target: [ST.soho - 0.4, 0.2, -0.8], az: -6, el: 40, dist: 40 }, lit: 'flows', look: { doc: 0 }, scene: 'soho',
    fig: "SOHO 네트워크",
  },
  {
    kicker: '2.1', title: "흔한 해결책과 표시등", sub: "내 SOHO 네트워크 문제 해결",
    body: `
      <p class="lede">네트워크 연결이 느리거나 안 되는 것은 SOHO 네트워크에서 흔한 문제입니다. 기기와 물리적 연결 어느 것이든 원인일 수 있습니다.</p>
      <p>많은 문제는 <b>흔한 해결책</b>으로 풀립니다. 네트워크 라우터나 무선 액세스 포인트를 재시작하기, 헐거워지거나 뽑힌 케이블을 <b>다시 꽂기</b>(뺐다가 다시 끼우기), 손상된 케이블이나 커넥터 교체하기입니다. 그래도 복구되지 않으면 진단 정보를 수집하면서 문제 해결을 이어 갑니다.</p>
      <p>하드웨어 고장이나 연결 끊김은 라우터, 스위치, 액세스 포인트의 <b>표시등</b>에 나타납니다. 읽는 법은 기기의 설명서나 라벨에서 확인하세요. 보통은 다음과 같습니다.</p>
      ${tbl(['light', "의미할 수 있는 것"], [["녹색 켜짐 또는 깜박임", "정상 작동"], ["빨간색 또는 주황색", "하드웨어 문제나 연결 실패"], ['unlit', "포트나 케이블 불량, 또는 뽑힌 케이블"]])}
      <p>빨간색, 주황색, 꺼진 표시등이면 <b>다른 이더넷 케이블</b>을 쓰거나, 케이블을 <b>다른 포트</b>에 꽂아 봅니다. 그림(파란색은 녹색 표시등을 뜻함)에서 포트 ${M.LIGHTS.events[0].port + 1}은 빨간색으로 바뀌어 ${M.LIGHTS.events[0].fixWith}(으)로 해결되고, 포트 ${M.LIGHTS.events[1].port + 1}은 꺼졌다가 ${M.LIGHTS.events[1].fixWith}(으)로 해결됩니다.</p>`,
    cam: { target: [ST.lights + 0.4, 0.6, 0.6], az: -6, el: 30, dist: 36 }, lit: 'leds', look: {}, scene: 'lights',
    fig: "스위치의 표시등 읽기",
  },
  {
    kicker: '2.1', title: "ping으로 테스트하기", sub: "응답 시간과 손실된 패킷",
    body: `
      <p class="lede">네트워크 혼잡이나 하드웨어 고장은 응용 프로그램, 웹사이트, 서비스를 느리게 하거나 접속할 수 없게 만들 수 있습니다. 명령줄 도구 <b>ping</b>은 연결 상태와 응답 시간을 확인합니다.</p>
      <p><code>ping ${M.PING.host}</code>은 외부 연결을 테스트합니다. Google의 공개 서버 하나에 요청을 보내고 응답마다 시간을 잽니다.</p>
      <p><b>응답 시간이 ${M.PING.slow} ms를 넘거나</b> <b>패킷이 손실되면</b> 혼잡이나 하드웨어 문제를 의미할 수 있습니다. <b>응답이 없거나 패킷 손실이 100%</b>이면 로컬의 연결 끊김이나 고장을 의미할 수 있습니다.</p>
      <p>그림(시간은 가상의 값)에서 ${M.PING.runs[0].how}에 연결된 노트북은 응답 ${P0.sent}개 중 ${P0.received}개를 받고, 손실 ${P0.loss}%, 평균 ${P0.avg} ms입니다. 혼잡이나 약한 신호입니다.</p>
      <p>응답 시간이 ${M.PING.slow} ms 이상이거나 패킷 손실이 1–2%를 넘으면 <b>무선 대신 유선 연결</b>을 쓰거나, <b>대용량 다운로드를 일시 중지</b>하거나, <b>기기를 액세스 포인트에 가까이</b> 옮겨 봅니다. 이더넷으로 연결하면 같은 노트북이 응답 ${P1.sent}개 중 ${P1.received}개를 받고 평균 ${P1.avg} ms가 됩니다.</p>`,
    cam: { target: [ST.ping - 0.6, 1.4, 0.2], az: -4, el: 22, dist: 44 }, lit: 'echo', look: {}, scene: 'ping',
    fig: "ping 8.8.8.8, wireless and wired",
  },
  {
    kicker: '2.1', title: "IP 구성 확인하기", sub: "APIPA 주소와 루프백 주소",
    body: `
      <p class="lede">IP 구성이 잘못되면 기기가 통신하지 못할 수 있습니다. <b>ipconfig</b>(Windows)나 <b>ifconfig</b>(Linux)로 확인합니다.</p>
      <p><b>${M.APIPA[0]}–${M.APIPA[1]}</b> 범위의 주소는 <b>APIPA</b>(Automatic Private IP Addressing) 주소입니다. 기기에 주소를 할당하는 데 문제가 있었다는 뜻입니다. 네트워크 연결을 끊었다가 다시 연결하거나, 주소를 반납하고 갱신하여 해결합니다. <code>ipconfig /release</code> 다음에 <code>ipconfig /renew</code>입니다.</p>
      <p>그림(가상의 값)에서 노트북은 ${M.IPC.apipa}을 보여 줍니다. release와 renew 뒤에는 라우터의 DHCP 서버가 ${M.IPC.ip}, 마스크 ${M.IPC.mask}, 게이트웨이 ${M.IPC.gw}을 줍니다.</p>
      <p><b>루프백</b> 주소 ${M.LOOPBACK}만 보인다면 기기가 어떤 네트워크에도 연결되어 있지 않을 수 있습니다. 자기 자신에게만 데이터를 보낼 수 있습니다. Wi-Fi와 네트워크 어댑터가 켜져 있는지 확인하고 기기를 재시작합니다.</p>
      <p>그런 다음 <b>확인</b>합니다. 기기가 인터넷이나 네트워크 자원(공유 드라이브, 프린터, 서버)에 접속하는지, 웹사이트와 서비스가 지연 없이 열리는지 봅니다. 그렇지 않다면 새 진단 정보를 수집하고 다른 해결책을 시도합니다.</p>`,
    cam: { target: [ST.ipcfg + 0.6, 1.4, 0.2], az: -4, el: 20, dist: 36 }, lit: 'ipccli', look: {}, scene: 'ipcfg',
    fig: "ipconfig, /release, /renew",
  },
  {
    kicker: '2.2', title: "노드, 호스트, MAC 주소", sub: "내 네트워크 문서화하기",
    body: `
      <p class="lede"><b>노드</b>는 네트워크에 연결된 모든 기기입니다. <b>호스트</b>는 컴퓨터나 프린터처럼 데이터를 보내거나 받는 노드로, 흔히 <b>엔드포인트</b>라고도 부릅니다. 스위치, 라우터, 액세스 포인트는 노드이지만 호스트는 아닙니다.</p>
      <p>기기가 연결하려면 <b>네트워크 인터페이스 카드</b>(NIC)가 필요합니다. NIC마다 <b>MAC</b>(media access control, 매체 접근 제어) 주소가 있고, 물리 주소나 하드웨어 주소라고도 합니다. NIC에 고정되어 있어서 기기가 다른 네트워크로 옮겨 가도 같습니다.</p>
      <p>MAC 주소는 <b>${M.MAC_BITS}비트</b> 식별자이며 16진수 ${M.HEX_DIGITS}자리로 씁니다. 앞 절반인 <b>OUI</b>(Organizationally Unique Identifier, 조직 고유 식별자)는 제조사를 나타내고(그림에서 파란색), 뒤 절반은 기기를 나타냅니다(빨간색). 같은 주소를 세 가지 형식으로 쓰면 다음과 같습니다.</p>
      ${tbl(['format', 'example'], M.MAC_FORMATS.map((f, i) => [["구분 기호 없음", 'colons', 'hyphens'][i], f]))}
      <p><b>16진법</b>은 16을 밑으로 하는 수 체계로, 숫자 0–9와 A–F를 씁니다. 16진수 한 자리는 4비트를 나타내므로 이진수보다 훨씬 간결합니다. 십진수에서 변환하려면 16으로 나누고, 나머지를 16진수 한 자리로 적고, 몫을 다시 16으로 나누기를 몫이 0이 될 때까지 되풀이합니다. 숫자는 마지막 것부터 거꾸로 읽습니다. ${M.HEX.n}은 ${M.HEX_OUT}입니다.</p>
      ${hexTable}`,
    cam: { target: [ST.mac + 0.2, 1.0, 0.2], az: -4, el: 26, dist: 30 }, lit: 'oui', look: {}, scene: 'mac',
    fig: "NIC와 그 MAC 주소",
  },
  {
    kicker: '2.2', title: "CAM 테이블", sub: "스위치가 기기를 찾는 방법",
    body: `
      <p class="lede">스위치는 자신에게 물리적으로 연결된 기기의 MAC 주소를 <b>내용 주소화 메모리</b>(content addressable memory, CAM) 테이블에 저장합니다.</p>
      <p>이 테이블은 각 MAC 주소가 어느 포트에 있는지 알려 주므로, 스위치는 모든 포트로 브로드캐스트하지 않고 데이터를 받을 기기의 포트로만 보냅니다. 프레임워크의 예는 다음과 같습니다.</p>
      ${camTable}
      <p>기기 A가 기기 B에 데이터를 보내면 스위치는 B의 MAC 주소를 찾아 데이터를 포트 ${M.CAM[1][2]}로만 전달합니다. 기기 C는 그것을 전혀 보지 못합니다. 그림에서는 A가 B에게 보내고, 이어 C가 A에게 보내며, 그때마다 테이블의 한 행에 불이 들어옵니다.</p>`,
    cam: { target: [ST.cam + 0.6, 0.8, 0.4], az: -4, el: 32, dist: 32 }, lit: 'camtable', look: {}, scene: 'cam',
    fig: "스위치와 CAM 테이블",
  },
  {
    kicker: '2.2', title: "IPv4 주소", sub: "옥텟 네 개에 담긴 32비트",
    body: `
      <p class="lede"><b>IP</b>(Internet Protocol) 주소는 특정 네트워크에서 기기에 할당되는 <b>논리</b> 주소입니다. 기기가 다른 네트워크로 옮겨 가면 IP 주소는 대개 바뀌지만 MAC 주소는 바뀌지 않습니다.</p>
      <p><b>IPv4</b> 주소는 32비트 수로, <b>옥텟</b>이라 부르는 8비트 구간 네 개로 나뉩니다. 주소는 <b>점으로 구분한 십진수</b>로 씁니다. 옥텟마다 0에서 255까지의 십진수로 나타내고 마침표로 구분합니다.</p>
      <p>옥텟을 변환하려면 값이 1인 비트의 자릿값(128, 64, 32, 16, 8, 4, 2, 1)을 더합니다. 프레임워크의 예인 ${M.IPV4_BITS}은 ${M.IPV4}입니다.</p>
      ${ipv4Table}
      <p>IPv4 주소는 두 부분으로 이루어집니다. 로컬 네트워크의 모든 기기가 공유하는 <b>네트워크 ID</b>와, 그 안의 기기를 하나씩 식별하는 <b>호스트 ID</b>입니다.</p>`,
    cam: { target: [ST.ipv4, 0.8, 0.2], az: -4, el: 24, dist: 34 }, lit: 'bits', look: {}, scene: 'ipv4',
    fig: "비트에서 점으로 구분한 십진수로",
  },
  {
    kicker: '2.2', title: "클래스와 서브넷 마스크", sub: "네트워크 비트와 호스트 비트",
    body: `
      <p class="lede">IPv4 주소의 네트워크 ID는 네트워크의 <b>클래스</b>에 따라 옥텟 1–3개일 수 있습니다. 호스트 ID의 크기가 네트워크에 담을 수 있는 호스트 수를 정합니다.</p>
      <p><b>클래스 기반 주소 지정</b>은 IPv4 주소 공간을 다섯 클래스로 나눕니다. 클래스 D와 E는 다른 용도(멀티캐스트와 실험용)로 예약되어 있습니다.</p>
      ${classTable}
      <p>모든 IPv4 주소는 <b>서브넷 마스크</b>와 짝을 이루며, 마스크는 네트워크 비트(마스크의 1)와 호스트 비트(마스크의 0)를 표시합니다. 255.255.0.0에서는 앞의 두 옥텟이 네트워크 비트이고 뒤의 두 옥텟이 호스트 비트입니다. 255.255.255.0에서는 네 번째 옥텟만 호스트 주소용입니다.</p>
      <p><i>h</i>비트의 호스트 ID는 호스트 주소 2<sup><i>h</i></sup> − 2개를 줍니다. 모두 0이면 네트워크 자체를, 모두 1이면 브로드캐스트 주소를 가리키기 때문입니다. 클래스 C: 2<sup>${cC.hostBits}</sup> − 2 = ${cC.hosts}. 클래스 B: 2<sup>${cB.hostBits}</sup> − 2 = ${M.comma(cB.hosts)}. 클래스 A: 2<sup>${cA.hostBits}</sup> − 2 = ${M.comma(cA.hosts)}. 첫 번째 옥텟으로 보면 클래스 A 주소는 ${cA.first.join('–')}, 클래스 B는 ${cB.first.join('–')}, 클래스 C는 ${cC.first.join('–')}(으)로 시작합니다.</p>`,
    cam: { target: [ST.mask, 0.8, 0.2], az: -4, el: 24, dist: 34 }, lit: 'maskblocks', look: {}, scene: 'mask',
    fig: "마스크 위에 놓은 주소",
  },
  {
    kicker: '2.2', title: "공인, 사설, APIPA, 루프백", sub: "IPv4 주소의 종류",
    body: `
      <p class="lede"><b>공인</b> 주소는 고유하며 ISP가 할당합니다. 인터넷에서 직접 접근할 수 있는 기기를 식별하고, 인터넷이나 다른 네트워크와 통신하는 데 쓰입니다.</p>
      <p><b>사설</b> 주소는 LAN(근거리 네트워크) 안에서만 쓰입니다. 인터넷의 라우터는 사설 IP 주소로 향하는 데이터를 모두 폐기합니다. 사설 주소를 쓰는 기기는 바깥에서 직접 접근할 수 없으므로 보안 층이 하나 더해지는 셈입니다.</p>
      ${kindTable}
      <p><b>APIPA</b>는 IP 할당과 구성을 자동화하는 <b>DHCP</b>(Dynamic Host Configuration Protocol) 서버를 쓸 수 없거나 잘못 구성되었을 때 호스트에 자동으로 주소를 줍니다. <b>루프백</b> 주소는 기기가 테스트용으로 자기 자신에게 데이터를 보내게 해 줍니다. ${M.LOOPBACK}은 로컬 컴퓨터입니다.</p>
      <p>그림(가상의 주소)에서 노트북의 요청은 라우터의 공인 주소 ${M.KINDS.pub}을 통해 나가고, 사설 주소인 ${M.KINDS.stray}로 향하는 인터넷의 데이터는 폐기되며, 노트북이 ${M.LOOPBACK}에 ping을 보내면 그 신호는 노트북 밖으로 나가지 않습니다.</p>`,
    cam: { target: [ST.kinds + 0.2, 0.6, 0.2], az: -4, el: 34, dist: 38 }, lit: 'edge', look: {}, scene: 'kinds',
    fig: "안은 사설, 밖은 공인",
  },
  {
    kicker: '2.2', title: "ARP", sub: "IP 주소에서 MAC 주소로",
    body: `
      <p class="lede"><b>주소 결정 프로토콜</b>(Address Resolution Protocol, ARP)은 기기의 IP 주소를 MAC 주소에 대응시켜서, 데이터가 올바른 기기에 전달되게 합니다.</p>
      <p>같은 로컬 네트워크의 다른 기기에 보내려면 그 기기의 MAC 주소를 알아야 합니다. 그래서 알고 있는 목적지 IP 주소를 담은 <b>ARP 요청</b>을 네트워크의 모든 기기에 보냅니다.</p>
      <p>그 IP 주소를 가진 기기만 자신의 MAC 주소가 담긴 <b>ARP 응답</b>으로 답합니다.</p>
      <p>그림(가상의 주소)에서 ${M.ARP.from[1]}인 노트북이 모두에게 “${M.ARP.target[1]} 주소의 주인은?”이라고 묻습니다. 프린터는 노트북에게만 “${M.ARP.target[1]}은 ${M.ARP.target[2]}에 있음”이라고 답합니다. 데스크톱과 NAS는 요청을 무시합니다.</p>`,
    cam: { target: [ST.arp, 0.6, 0.4], az: -4, el: 34, dist: 36 }, lit: 'arpreq', look: {}, scene: 'arp',
    fig: "ARP 요청과 응답",
  },
  {
    kicker: '2.2', title: "SOHO 네트워크 문서화하기", sub: "기기, 주소, 연결",
    body: `
      <p class="lede"><b>네트워크 다이어그램</b>은 네트워크를 구축하기 전에 계획하고, 구축한 뒤에는 문서로 남깁니다. 라우터, 스위치, 액세스 포인트, 서버, 엔드포인트를 보여 주며, <b>실선으로 유선</b> 연결을, <b>점선으로 무선</b> 연결을 그리고 각 기기의 MAC 주소와 IP 주소를 적어서 문제 해결과 확장을 돕습니다.</p>
      <p>SOHO 네트워크는 하나의 LAN에서 소수의 사용자에게 서비스를 제공합니다. 대개 라우터, 스위치, 액세스 포인트, 엔드포인트, 방화벽, 케이블로 이루어집니다.</p>
      ${tbl(['device', 'role'], [['router', "로컬 네트워크와 다른 네트워크 사이에서 데이터를 보냄. ISP를 통한 인터넷 접속을 위해 모뎀과 합쳐진 경우가 많음"], ['switch', "유선 기기를 연결하고 LAN 안의 트래픽을 관리함"], ["무선 액세스 포인트(WAP)", "라우터나 스위치에 연결하여 무선 연결을 제공함"], ["무선 게이트웨이", `${gwParts.slice(0, 3).join(', ')}와 ${gwParts[3].replace('wireless access point', 'WAP')}의 기능을 합친 기기 하나`], ['endpoints', "노트북, PC, 프린터, NAS, 서버, 3D 프린터, VoIP 전화기, IoT 기기, 휴대폰"]])}
      <p><b>트위스트 페어</b>(이더넷) 케이블은 내부 유선 연결에 가장 흔합니다. <b>동축</b> 케이블과 <b>광케이블</b>은 ISP가 바깥에서 SOHO 라우터로 연결할 때 흔히 쓰입니다.</p>
      <p>그림의 다이어그램에는 유선 링크 ${wired}개, 무선 링크 ${wless}개, ISP에서 오는 동축 회선이 있습니다. 게이트웨이를 클릭하면 ${gwParts.length}개 부분으로 분해됩니다.</p>`,
    cam: { target: [ST.soho, 0.2, -0.8], az: -4, el: 52, dist: 46 }, lit: 'gateway', look: { doc: 1 }, scene: 'soho',
    fig: "네트워크 다이어그램",
  },
  {
    kicker: '2.3', title: "엔드포인트 고르기", sub: "내 네트워크 업그레이드하기",
    body: `
      <p class="lede">어떤 엔드포인트를 추가할지는 사용자가 무엇을 해야 하는지에 달려 있습니다.</p>
      ${tbl(['endpoint', 'examples', "적합한 용도"], [['computers', "데스크톱, 노트북, 서버", "높은 상호작용성, 멀티태스킹, 처리 능력이 필요한 작업: 콘텐츠 제작, 소프트웨어 개발, 데이터 분석"], ["IoT 기기", "온도 조절기, 가전제품, 스마트 TV, 보안 시스템, 피트니스 트래커, 의료 모니터", "작업 자동화, 환경 모니터링, 미디어 스트리밍, 원격 제어"], ["모바일 기기", "스마트폰, 태블릿, 휴대용 게임기", "유연한 이동 중 통신, 빠른 데이터 입력, 응용 프로그램의 모바일 접근"], ['specialized', "프린터와 스캐너, VoIP 전화기, POS(point-of-sale) 단말기", "문서, 인터넷 음성 통화, 거래와 재고"]])}
      <p><b>사물 인터넷</b>(IoT) 기기는 다른 기기 및 인터넷과 연결될 수 있는 일상 속 물건입니다. 모바일 기기는 무선으로 연결되는 작고 가벼운 엔드포인트입니다.</p>
      <p>영상 편집자에게는 컴퓨터가, 가게에는 POS 단말기가, 아무도 도착하기 전에 난방을 켜 두고 싶은 집에는 스마트 온도 조절기가 필요합니다.</p>`,
    cam: { target: [ST.endpoints, 0.6, 0.2], az: -4, el: 32, dist: 34 }, lit: 'ep0', look: {}, scene: 'endpoints',
    fig: "엔드포인트 네 종류",
  },
  {
    kicker: '2.3', title: "전송 매체", sub: "케이블 또는 무선",
    body: `
      <p class="lede">LAN의 매체를 고르려면 기기의 위치, 성능 요구, 간섭에 대한 취약성, 설치의 용이성, 비용을 따져야 합니다. 가장 좋은 선택은 사용자를 위해 성능, 안정성, 예산의 균형을 맞춘 것입니다.</p>
      ${mediaTable}
      <p><b>트위스트 페어</b>는 <b>비차폐형</b>(UTP)과, 간섭을 더 잘 막아 주는 <b>차폐형</b>(STP)이 있습니다. 무선보다 빠르고 안정적인 연결이 필요한 기기, 곧 데스크톱, 프린터, NAS에 알맞습니다. EMI(전자기 간섭)가 심한 곳, 즉 냉난방 설비나 형광등 근처, 전파 신호를 내는 다른 전자 기기 근처에서는 STP를 씁니다.</p>
      <p><b>무선</b>은 휴대폰, 태블릿, 노트북, IoT처럼 이동성이 필요한 기기에 알맞습니다. <b>동축</b>은 동축 커넥터를 이미 쓰는 네트워크에 맞으며, 케이블 인터넷이 있는 오래된 건물에 많습니다. <b>광케이블</b>은 초고대역폭, 완전한 EMI 저항, 최대한의 안정성이 필요할 때 쓰며, SOHO LAN 안에서는 거의 쓰지 않습니다.</p>
      <p>그림에서는 각 매체가 형광등 옆을 지나가는 펄스를 실어 나릅니다. 잡음은 무선과 UTP에서 가장 크고, STP와 동축에서는 더 작으며, 광케이블에서는 없습니다.</p>`,
    cam: { target: [ST.media + 0.4, 0.6, 0.4], az: -4, el: 34, dist: 36 }, lit: 'fiber', look: {}, scene: 'media',
    fig: "EMI 발생원을 지나는 다섯 가지 매체",
  },
  {
    kicker: '2.3', title: "동적 또는 정적 주소 지정", sub: "DHCP, 또는 바뀌지 않는 주소",
    body: `
      <p class="lede"><b>동적</b> IP 주소는 자동으로 할당되며, 기기가 다시 연결될 때나 정해진 기간이 지나면 바뀔 수 있습니다. <b>정적</b> IP 주소는 그대로입니다.</p>
      <p>동적 주소 지정은 유연성과 주소 공간의 효율적인 사용이 필요한 네트워크에 알맞습니다. <b>DHCP</b>는 할당과 구성을 자동화하며, 현재 연결된 기기에만 주소를 줍니다.</p>
      <p>그림(가상의 상황)에서 라우터는 ${M.POOL.net}.${M.POOL.first}부터 ${M.POOL.net}.${M.POOL.last}까지 모두 ${M.POOL.size}개의 주소를 나눠 줍니다. 노트북, 휴대폰, 손님용 태블릿이 오가며, 각각 비어 있는 가장 낮은 주소를 받고, 한 기기가 놓아준 주소는 다음 기기가 다시 씁니다.</p>
      <p>정적 주소 지정은 일정한 주소가 필요한 기기, 곧 서버, 프린터, 원격 서비스, 보안 시스템에 씁니다. 여기서는 ${M.STATIC.map(s => (s[0] === 'NAS' ? s[0] : s[0].toLowerCase())).join(', ').replace(/, ([^,]*)$/, ' and $1')}이(가) 풀 바깥의 ${M.STATIC.map(s => s[1].split('.').pop()).join(', ').replace(/, ([^,]*)$/, ' and $1')}을(를) 그대로 유지합니다. 동적 주소 지정은 태블릿, 노트북, 손님처럼 이동하거나 일시적인 기기에 알맞습니다.</p>
      <p>동적 주소 지정은 관리 지원이 적어도 쉬워서 가정과 소규모 사무실에서 흔합니다. 정적 주소 지정은 정밀하게 제어할 수 있지만, 수동 설정과 IP 주소 충돌을 피하기 위한 꼼꼼한 관리가 필요합니다.</p>`,
    cam: { target: [ST.dhcp + 0.4, 0.6, 0.2], az: -4, el: 34, dist: 36 }, lit: 'dyn', look: {}, scene: 'dhcp',
    fig: "DHCP 풀과 고정 주소 세 개",
  },
  {
    kicker: '2.4', title: "AI의 제안 점검하기", sub: "내 네트워크의 고급 기능",
    body: `
      <p class="lede">AI 도구는 SOHO 네트워크의 설계, 구성, 해결책을 제안할 수 있습니다. 유용한 프롬프트에는 사용자 수, 기기 종류, 인터넷 사용 방식, 예산 같은 세부 정보가 들어 있습니다. 모호한 프롬프트는 비현실적이거나 지나치게 복잡한 조언으로 이어질 수 있습니다.</p>
      <p>AI의 제안에는 비현실적인 기기, 지나치게 복잡한 구성, 잘못된 IP 주소 체계가 들어 있을 수 있습니다. 기술적으로는 정확하지만 지금의 네트워크에는 맞지 않는 제안도 있습니다.</p>
      <p>제안은 <b>성능</b>, <b>설치 용이성</b>, <b>무선 커버리지</b>, <b>비용 효율성</b>의 요구를 충족하는지로 판단합니다. 소규모 사무실이나 가정에서 기대하는 단순함을 지키고, 현실적이고 안전하며 사용하기 쉬워야 합니다.</p>
      <p>그림(가상의 상황)에서 프롬프트는 사용자 ${M.AI.prompt.users}명, ${M.AI.prompt.devices}, 예산 $${M.AI.prompt.budget}입니다. AI는 48포트 관리형 스위치, 천장형 액세스 포인트 세 대, 방화벽 어플라이언스, 랙 서버를 제안합니다. 비용은 $${M.comma(M.AI.costS)}이고 주소는 사설 범위가 아닌 ${M.AI.badNet}을 씁니다. 무선 게이트웨이와 작은 스위치($${M.AI.costF})면 모든 요구가 충족됩니다.</p>`,
    cam: { target: [ST.ai, 1.0, 0.2], az: -4, el: 26, dist: 42 }, lit: 'aisug', look: {}, scene: 'ai',
    fig: "요구 사항과 비교한 AI의 설계",
  },
  {
    kicker: '2.4', title: "미디어 서버", sub: "로컬 파일, 게임, 스트리밍",
    body: `
      <p class="lede"><b>미디어 서버</b>는 다른 기기에 콘텐츠를 스트리밍하고, 공유 파일을 저장하고, 멀티플레이어 게임을 호스팅하는 네트워크상의 기기입니다. 로컬 서버는 클라우드나 구독 서비스보다 제어력이 크고, 접근이 빠르고, 개인 정보가 더 잘 지켜지며, 비용도 더 적게 드는 경우가 많습니다.</p>
      <p>설정하는 방법은 다음과 같습니다.</p>
      <ol>
        <li><b>호스트 기기 고르기</b>: 다른 기기의 요청에 응답할 만큼 처리 능력, 저장 공간, 메모리가 충분한 컴퓨터, 게임 콘솔, NAS를 고릅니다. 네트워크에 연결하되, 속도와 안정성을 위해 유선을 권장합니다.</li>
        <li><b>파일 공유 소프트웨어 설치 또는 켜기</b>: 미디어 스트리밍, 게임 호스팅, 파일 공유용입니다.</li>
        <li><b>파일을 호스트에 저장하기</b>: 서버 소프트웨어가 공유하는 정리된 폴더에 둡니다.</li>
        <li><b>고정 IP 주소나 호스트 이름 지정하기</b>: 다른 기기가 언제나 찾을 수 있도록 합니다.</li>
        <li><b>확인하기</b>: 다른 기기에서 연결하여 공유된 파일, 미디어, 게임을 엽니다.</li>
      </ol>
      <p>그림(가상의 상황)에서는 ${M.SERVER.ip}에 있는 유선 NAS가 폴더 ${M.SERVER.folders.length}개를 공유하고, TV는 영화를 스트리밍하고, 노트북은 문서를 열고, 콘솔은 게임에 참여합니다.</p>`,
    cam: { target: [ST.server + 0.2, 0.8, 0.2], az: -4, el: 32, dist: 34 }, lit: 'nasbox', look: {}, scene: 'server',
    fig: "미디어 서버로 쓰는 NAS",
  },
  {
    kicker: '2.5', title: "보안 취약점", sub: "보안 요구 파악하기",
    body: `
      <p class="lede">적절한 보안 통제가 없는 SOHO 네트워크는 <b>무단 접근</b>, <b>민감한 데이터의 노출이나 손실</b>, 인터넷, 파일 공유, 인쇄 같은 <b>서비스 중단</b>의 위험이 있습니다. 약한 비밀번호, 기본 구성, 감시되지 않는 기기가 위험을 높입니다.</p>
      <p>라우터와 액세스 포인트를 널리 알려졌거나 쉽게 추측되는 <b>기본</b> 사용자 이름, 비밀번호, 설정 그대로 두면 공격자가 들어와 네트워크의 구성을 바꾸거나 보안 통제를 끌 수 있습니다.</p>
      <p>업데이트하거나 보호하지 않은 기기, <b>오래된 펌웨어</b>가 있는 기기, 알려진 취약점이 있는 <b>신뢰할 수 없는 기기</b>는 데이터 손실, 기기 침해, 악성코드 감염으로 이어질 수 있습니다.</p>
      <p>안으로 들어오면 공격자는 다른 시스템과 기기로 <b>수평 이동</b>할 수 있습니다. 대개 안전하지 않은 IoT 기기나, 자격 증명이 약하거나 접근이 감시되지 않는 모르는 손님용 기기를 거칩니다. 그림에서 공격자는 아직 ${M.LATERAL.weak}을(를) 쓰는 스마트 카메라로 들어가고, 거기서 노트북으로, 그다음 NAS로 이동합니다. 네트워크가 하나라서 막는 것이 아무것도 없습니다.</p>`,
    cam: { target: [ST.lateral - 0.6, 0.4, 0.2], az: -4, el: 38, dist: 40 }, lit: 'attack', look: { ctl: 0 }, scene: 'lateral',
    fig: "카메라에서 시작되는 수평 이동",
  },
  {
    kicker: '2.5', title: "보안 통제", sub: "취약점 완화하기",
    body: `
      <p class="lede">통제를 고르려면 먼저 취약점이 무엇인지, 그것이 데이터, 기기, 서비스에 어떤 영향을 줄 수 있는지 파악합니다. SOHO의 취약점은 흔히 잘못된 구성, 오래된 소프트웨어, 안전하지 않은 기기에서 나옵니다.</p>
      ${tbl(['vulnerability', 'controls'], [["라우터와 액세스 포인트의 기본 구성", "기본 로그인 자격 증명 바꾸기, WPA2나 WPA3 무선 암호화 켜기, WPS 끄기"], ['firmware', "보안 패치를 위해 펌웨어 업데이트를 정기적으로 설치하기, 가능하면 자동 업데이트 켜기"], ["IoT 기기", "기본 자격 증명 바꾸기, 펌웨어와 소프트웨어를 정기적으로 패치하기, 수평 이동을 제한하도록 중요한 기기와 데이터에서 분리된 네트워크 세그먼트에 격리하기"], ["알 수 없는 기기", "주 네트워크와 분리된 손님용 네트워크: 방문자는 인터넷에 접속하고 내부 기기와 데이터는 격리된 채 유지됨"]])}
      <p>그림에서는 같은 공격이 통제와 마주칩니다. IoT 기기는 자기만의 세그먼트에 있고 손님은 자기만의 네트워크에 있습니다. 공격자는 카메라에서 시작해도 세그먼트의 경계 너머로는 가지 못합니다. 카메라의 기본 비밀번호를 바꿔 두었다면 아예 들어오지도 못했을 것입니다.</p>`,
    cam: { target: [ST.lateral - 0.6, 0.4, 0.2], az: -4, el: 38, dist: 40 }, lit: 'segwall', look: { ctl: 1 }, scene: 'lateral',
    fig: "같은 네트워크를 세그먼트로 나눈 모습",
  },
  {
    kicker: '2.6', title: "방화벽과 세그먼트 분리", sub: "방어 적용하기",
    body: `
      <p class="lede"><b>방화벽</b>과 <b>네트워크 세그먼트 분리</b>는 트래픽이 네트워크를 흐르는 방식을 제한하여 무단 접근을 막는 기술적 통제입니다.</p>
      <p>이 둘이 함께 보안 <b>영역</b>을 만듭니다. 예를 들어 손님의 트래픽을 내부 시스템과 떼어 놓아, 악성코드나 공격자가 수평 이동하는 것을 막는 데 도움이 됩니다.</p>
      <p>방화벽은 IP 주소, 포트, 프로토콜을 평가하는 <b>규칙</b>을 적용하여 네트워크로 들어오거나 나가는 트래픽을 제한합니다. 허용하는 트래픽이 적을수록 데이터가 노출될 위험이 적습니다. 방화벽은 패킷을 맨 위 규칙부터 차례로 대조하고, 처음 일치하는 규칙이 결정하며, 마지막 규칙은 나머지를 모두 거부합니다. 그림의 규칙(가상의 값)은 다음과 같습니다.</p>
      ${ruleTable}
      <p><b>세그먼트 분리</b>는 네트워크를 더 작은 세그먼트로 나눕니다. 민감하거나 위험이 큰 기기와 데이터를 격리하고, 불필요한 트래픽을 줄이고, 구별되는 보안 영역을 만듭니다.</p>`,
    cam: { target: [ST.firewall + 0.6, 0.8, 0.2], az: -4, el: 30, dist: 36 }, lit: 'fwrules', look: {}, scene: 'firewall',
    fig: "규칙을 적용하는 방화벽",
  },
  {
    kicker: '2.6', title: "기기 묶기", sub: "성능과 보안을 위한 세그먼트",
    body: `
      <p class="lede">세그먼트 분리는 역할, 보안 위험 수준, 성능 요구가 같은 기기끼리 영역으로 묶습니다. 각 기기의 기능, 보안 위험, 성능 요구를 따져 봅니다.</p>
      ${tbl(["묶는 기준", 'to', "예를 들면"], [['role', "문제 해결과 확장을 단순하게 함", "보안 카메라 시스템, 미디어 기기(게임 콘솔, 스트리밍 서버), 가족 기기(노트북, 태블릿, 휴대폰)"], ["위험 수준", "취약하거나 신뢰할 수 없는 기기를 격리해서 위협이 퍼지지 않게 함", "높은 보안이 필요한 사무실 컴퓨터와 서버, 취약한 경우가 많은 IoT 기기(온도 조절기, 스피커, 스마트 TV), 별도의 무선 세그먼트에 있는 손님용 기기"], ["성능 요구", "대역폭이 크거나 지연 시간이 짧아야 하는 트래픽을 우선 처리함", "온라인 플레이용 콘솔과 컴퓨터, 스트리밍용 미디어 서버, 원격 영상 편집이나 렌더링용 기기"], ["사용자 유형", "불필요한 트래픽을 줄이고 접근 제어를 단순하게 함", "영업과 회계 같은 사무실 부서, 교사, 학생, 기술자"]])}
      <p>그림은 같은 기기 ${M.ZDEV.length}대(가상의 값)를 ${M.GROUPINGS.map(g => `by ${g.by}`).join(', then ')} 묶습니다. 한 기기가 계획에 따라 다른 영역에 속할 수 있습니다. 스마트 TV는 역할로는 미디어 기기이고, 위험으로는 취약한 경우가 많은 IoT 기기이며, 성능으로는 스트리밍 기기입니다.</p>`,
    cam: { target: [ST.zones, 0.4, 0.4], az: -4, el: 40, dist: 44 }, lit: 'zpads', look: {}, scene: 'zones',
    fig: "같은 기기를 세 가지로 묶은 모습",
  },
];

const at = (s, k) => M.T(s, k);
const ledWord = { steady: "켜져 있음 (녹색)", flash: "깜박임 (녹색)", red: 'red', off: 'unlit' };
export const PLATES = {
  net: { text: "SOHO 네트워크: 소수의 사용자를 위한 하나의 LAN이며, ISP로 가는 하나의 연결 뒤에 있음.", facts: () => [['endpoints', M.ENDPOINTS0.length], ["유선 링크", wired], ["무선 링크", wless]] },
  gateway: { text: `무선 게이트웨이: ${gwParts.join(', ').replace(/, ([^,]*)$/, ' and $1')}의 기능을 합친 기기 하나.`, facts: () => [["IP 주소", S('gw').ip], ["MAC 주소", S('gw').mac]] },
  flows: { text: "네트워크를 동시에 나눠 쓰는 트래픽: 인터넷을 쓰는 휴대폰, 인쇄 작업, NAS에 저장되는 파일.", facts: () => M.FLOWS.map(f => [S(f[0]).name, `to ${S(f[f.length - 1]).name}`]) },
  sw4: { text: "스위치: 유선 기기를 연결하고 LAN 안의 트래픽을 관리합니다. 포트마다 표시등이 있습니다.", facts: () => [['ports', M.LIGHTS.ports]] },
  leds: { text: "표시등: 녹색 켜짐이나 깜박임은 정상, 빨간색이나 주황색은 하드웨어 문제나 연결 실패일 수 있고, 꺼짐은 포트나 케이블 불량 또는 뽑힌 케이블일 수 있습니다.", facts: s => { const t = at(s, 'lights'); return Array.from({ length: M.LIGHTS.ports }, (_, p) => [`port ${p + 1}`, ledWord[M.ledAt(p, t)]]); } },
  cables: { text: "컴퓨터 네 대로 가는 이더넷 케이블. 흔한 해결책: 헐거운 케이블 다시 꽂기, 손상된 케이블 교체, 다른 포트 시도.", facts: () => M.LIGHTS.events.map(e => [`port ${e.port + 1}`, e.fixWith]) },
  pinger: { text: "노트북, 액세스 포인트, 그리고 노트북과 인터넷 사이의 게이트웨이.", facts: s => [['connection', M.PING.runs[M.pingAt(at(s, 'ping')).r].how]] },
  echo: { text: `에코 요청은 하나하나 ${M.PING.host}에 가고 응답이 돌아옵니다. 왕복 시간을 잽니다. 제때 응답이 없는 요청은 손실입니다.`, facts: s => { const p = M.pingAt(at(s, 'ping')), st = M.PING_STATS[p.r]; return [['average', `${st.avg} ms`], ['loss', `${st.loss}%`], ['verdict', st.avg > M.PING.slow || st.loss > M.PING.lossOk ? "혼잡 또는 하드웨어 문제" : 'healthy']]; } },
  pingcli: { text: "명령 프롬프트: 요청마다의 응답, 그다음 통계.", facts: s => { const st = M.PING_STATS[M.pingAt(at(s, 'ping')).r]; return [['sent', st.sent], ['received', st.received], ['lost', `${st.lost} (${st.loss}%)`]]; } },
  ipclaptop: { text: "제대로 된 주소가 없는 노트북: DHCP 서버에 연결하지 못했습니다.", facts: s => [['address', M.ipcAt(at(s, 'ipcfg')).k >= 3 ? M.IPC.ip : M.IPC.apipa]] },
  dhcpsrv: { text: "IP 할당과 구성을 자동화하는 라우터의 DHCP 서버.", facts: () => [['gives', `${M.IPC.ip} / ${M.IPC.mask}`], ['gateway', M.IPC.gw]] },
  ipccli: { text: "ipconfig는 IP 구성을 보여 줍니다. 169.254.x.x 범위의 주소는 APIPA이며, 주소가 할당되지 않았다는 뜻입니다. /release와 /renew는 DHCP에 다시 요청합니다.", facts: s => { const k = M.ipcAt(at(s, 'ipcfg')).k; return [['command', ['ipconfig', "ipconfig /release", "ipconfig /renew", 'ipconfig', `ping ${M.PING.host}`][k]], ['address', k >= 3 ? M.IPC.ip : k >= 1 ? 'none' : M.IPC.apipa]]; } },
  lease: { text: "DHCP 서버의 응답: 주소, 서브넷 마스크, 기본 게이트웨이.", facts: () => [["IPv4 주소", M.IPC.ip], ["서브넷 마스크", M.IPC.mask], ["기본 게이트웨이", M.IPC.gw]] },
  nic: { text: "네트워크 인터페이스 카드: 기기가 네트워크에 연결하는 데 필요한 것. MAC 주소가 카드에 고정되어 있습니다.", facts: () => [["MAC 주소", M.MAC], ['bits', M.MAC_BITS]] },
  oui: { text: "앞 절반: 제조사를 식별하는 Organizationally Unique Identifier.", facts: () => [['OUI', M.MAC_BYTES.slice(0, 3).join(':')], ['bits', M.MAC_BITS / 2]] },
  devid: { text: "뒤 절반: 특정 기기를 식별합니다.", facts: s => { const k = M.macAt(at(s, 'mac')).k, b = M.MAC_BYTES[k]; return [["기기 부분", M.MAC_BYTES.slice(3).join(':')], [`byte ${b}`, `${parseInt(b, 16)} = ${M.toBits(parseInt(b, 16))}`]]; } },
  camsw: { text: "스위치: 어떤 MAC 주소가 어느 포트에 있는지 알아내어 데이터를 그곳으로만 전달합니다.", facts: () => [["사용 중인 포트", M.CAM.length]] },
  camhosts: { text: "기기 세 대. 각각 자기 포트에 연결되어 있고 각각 자기 MAC 주소가 있습니다.", facts: () => M.CAM.map(([d, m]) => [d, m]) },
  frame: { text: "한 기기에서 다른 기기로 가는 데이터. 스위치는 목적지 MAC 주소를 읽습니다.", facts: s => { const c = M.camAt(at(s, 'cam')); return [['from', c.from], ['to', c.to], ["나가는 포트", M.CAM.find(r => r[0] === c.to)[2]]]; } },
  camtable: { text: "CAM 테이블(내용 주소화 메모리): MAC 주소에서 포트로.", facts: s => { const c = M.camAt(at(s, 'cam')), r = M.CAM.find(x => x[0] === c.to); return [["조회됨", r[1]], ['port', r[2]]]; } },
  bits: { text: "IPv4 주소: 32비트, 8비트 옥텟 네 개.", facts: s => { const k = M.ipv4At(at(s, 'ipv4')).k, b = M.IPV4_BITS.split('.')[k]; return [[`octet ${k + 1}`, b], ['decimal', M.fromBits(b)]]; } },
  octetbox: { text: "옥텟마다 0에서 255까지의 십진수로 쓰고, 네 개를 마침표로 구분합니다.", facts: () => [["점으로 구분한 10진수", M.IPV4]] },
  ipblocks: { text: "주소를 옥텟별로 나눈 모습.", facts: s => { const [ip, mk] = M.MASKED[M.maskAt(at(s, 'mask')).k]; return [['address', ip], ["네트워크 ID", M.networkId(ip, mk)]]; } },
  maskblocks: { text: "서브넷 마스크: 255인 옥텟은 네트워크 비트, 0인 옥텟은 호스트 비트입니다.", facts: s => { const [, mk] = M.MASKED[M.maskAt(at(s, 'mask')).k], c = M.CLASSES.find(x => x.mask === mk); return [['mask', mk], ['class', c.cls], ["호스트 주소", M.comma(c.hosts)]]; } },
  lanpad: { text: "LAN: 기기들이 사설 주소를 가지며, 바깥에서 직접 접근할 수 없습니다.", facts: () => [['laptop', M.KINDS.lan]] },
  edge: { text: "라우터: ISP가 할당한 공인 주소가 인터넷에 보이는 주소입니다.", facts: () => [["공인 주소", M.KINDS.pub]] },
  inet: { text: "인터넷: 라우터가 사설 IP 주소로 향하는 데이터를 모두 폐기합니다.", facts: () => [["웹 서버", M.KINDS.web]] },
  kpk: { text: "세 가지 이동: 웹으로 나가기, 인터넷에서 사설 주소로 들어오기, 루프백 주소로 가기.", facts: s => { const k = M.kindsAt(at(s, 'kinds')).k; return [['now', ["공인 주소를 통해 나감", "폐기됨: 목적지가 사설 주소", `${M.LOOPBACK}: 노트북 자신`][k]]]; } },
  arplan: { text: "하나의 로컬 네트워크: 스위치 하나와 기기 네 대.", facts: () => [['devices', M.ARP.hosts.length + 1]] },
  arpreq: { text: "모든 기기에 보내는 ARP 요청: “이 IP 주소를 가진 기기는 누구입니까?”", facts: () => [["요청 대상", M.ARP.target[1]], ['from', M.ARP.from[1]]] },
  arprep: { text: "그 IP 주소를 가진 단 하나의 기기가 보내는 ARP 응답: 그 기기의 MAC 주소.", facts: () => [[M.ARP.target[1], M.ARP.target[2]]] },
  ...Object.fromEntries(M.ENDPOINTS.map((g, i) => [`ep${i}`, { text: `${g.group[0].toUpperCase()}${g.group.slice(1)}: ${g.ideal}에 적합.`, facts: () => g.kinds.map(([, n], j) => [`${j + 1}`, n]) }])),
  ...Object.fromEntries(M.MEDIA.map(m => [m.id, { text: `${m.name}. ${m.emi[0].toUpperCase()}${m.emi.slice(1)}.`, facts: () => [['cost', m.cost], ['installation', m.install], ['speed', m.speed]] }])),
  emi: { text: "형광등: HVAC 장비나 전파 신호를 내는 전자 기기처럼 전자기 간섭(EMI)의 발생원입니다.", facts: () => [["가장 큰 영향", "무선과 UTP"], ['immune', "광케이블"]] },
  dhcpsrv2: { text: `라우터의 DHCP 서버와 풀: ${M.POOL.net}.${M.POOL.first}–${M.POOL.last}.`, facts: s => [['pool', M.POOL.size], ["지금 임대 중", M.leasesAt(at(s, 'dhcp')).size]] },
  dyn: { text: "동적 주소: 지금 연결된 기기에만 주어지고, 떠나면 다시 쓰입니다.", facts: s => [...M.leasesAt(at(s, 'dhcp'))].map(([d, n]) => [d, `${M.POOL.net}.${n}`]) },
  static: { text: "정적 주소: 풀 바깥에서 직접 설정하므로, 이 기기들은 언제나 같은 곳에서 찾을 수 있습니다.", facts: () => M.STATIC.map(([d, ip]) => [d, ip]) },
  aiprompt: { text: "좋은 프롬프트에는 사용자, 기기, 인터넷 사용 방식, 예산이 들어 있습니다.", facts: () => [['users', M.AI.prompt.users], ['devices', M.AI.prompt.devices], ['budget', `$${M.AI.prompt.budget}`]] },
  aisug: { text: `AI의 제안: 대규모 사무실에는 기술적으로 타당하지만, 여기서는 지나치게 복잡하고 예산을 넘으며, ${M.AI.badNet}은 사설 범위가 아닙니다.`, facts: () => [['cost', `$${M.comma(M.AI.costS)}`], ['devices', M.AI.suggested.length]] },
  aifit: { text: "알맞은 것: 무선 게이트웨이와 작은 스위치. 단순하고, 현실적이며, 예산 안입니다.", facts: () => [['cost', `$${M.AI.costF}`], ['devices', M.AI.fit.length]] },
  nasbox: { text: "호스트: 네트워크에 유선으로 연결된 NAS이며, 고정 주소가 있고 폴더가 공유되어 있습니다.", facts: s => { const k = M.serverAt(at(s, 'server')).k; return [["IP 주소", M.SERVER.ip], ["호스트 이름", M.SERVER.name], ["완료한 단계", `${k} of ${M.SERVER.steps.length}`]]; } },
  clients: { text: "공유된 미디어, 파일, 게임에 접속하는 네트워크의 다른 기기들.", facts: () => M.SERVER.clients.map(([c, f]) => [c, f]) },
  streams: { text: "확인: 다른 기기가 서버에 접속해 서버가 공유하는 것을 엽니다.", facts: () => M.SERVER.clients.map(([c, f]) => [c, f]) },
  latnet: { text: "가정 네트워크: 라우터, 노트북, NAS, IoT 기기, 손님의 휴대폰.", facts: () => [["IoT 기기", M.LATERAL.iot.join(', ')], ["주요 기기", M.LATERAL.main.join(', ')], ['guest', M.LATERAL.guest.join(', ')]] },
  attack: { text: "공격자의 경로: 취약한 IoT 기기로 들어온 다음, 나머지로 수평 이동.", facts: s => { const d = M.latAt(at(s, 'lateral')).d; return [['reached', M.LATERAL.hops[Math.min(M.LATERAL.hops.length - 1, Math.floor(d + 1e-6))]], ["침입 경로", M.LATERAL.weak]]; } },
  segwall: { text: "통제: IoT 기기를 자기만의 세그먼트에 격리, 별도의 손님용 네트워크, 기본 자격 증명 변경.", facts: () => [["IoT 세그먼트", "중요한 기기와 분리됨"], ['guests', "자기만의 네트워크"], ['Wi-Fi', "WPA3, WPS 끔"]] },
  fwall: { text: "방화벽: LAN과 인터넷 사이에 있습니다.", facts: () => [['rules', M.RULES.length]] },
  fwrules: { text: "규칙은 맨 위부터 확인하며, 처음 일치하는 규칙이 결정합니다.", facts: s => { const f = M.fwAt(at(s, 'firewall')); return [['packet', `${f.p[0]} ${f.p[1]} ${f.p[2]}`], ['matched', `rule ${f.rule + 1}`], ['action', M.RULES[f.rule][0]]]; } },
  fwpk: { text: "방화벽과 마주치는 패킷. 각각 방향, 프로토콜, 포트가 있습니다.", facts: () => M.FW_PACKETS.map((p, i) => [`${i + 1}`, `${p.join(' ')}: ${M.RULES[M.ruleFor(p)][0]}`]) },
  zpads: { text: "영역: 자기만의 세그먼트에 있는 기기 그룹.", facts: s => { const g = M.GROUPINGS[M.zonesAt(at(s, 'zones')).k]; return [["묶는 기준", g.by], ...g.zones.map(([z, ds]) => [z, ds.length])]; } },
  zdevs: { text: `각 계획에서의 같은 기기 ${M.ZDEV.length}대.`, facts: () => [['devices', M.ZDEV.length]] },
};
