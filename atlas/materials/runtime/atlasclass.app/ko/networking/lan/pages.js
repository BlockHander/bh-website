// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const E = M.EVENT, [P, S, G] = M.SEGS, TR = M.TR, SB = M.SUB, A = M.SUB_A, B = M.SUB_B, PL = M.POOL;
const code = s => `<code>${s}</code>`;
const oct = a => a.split('.').map(M.octBits).join('.');
// whole sentences, one per case, so each translates as a sentence
const verdict = p => {
  const [a, b, c] = M.CMP, s1 = M.sameNet(a, b, p), s2 = M.sameNet(a, c, p);
  return s1 && s2 ? `${b}와(과) ${c}은(는) 모두 ${a}와(과) 같은 네트워크에 있습니다` : s1 ? `${b}은(는) ${a}와(과) 같은 네트워크에 있고, ${c}은(는) 그렇지 않습니다`
    : s2 ? `${b}은(는) ${a}와(과) 다른 네트워크에 있고, ${c}은(는) 같은 네트워크에 있습니다` : `${b}와(과) ${c}은(는) 모두 ${a}와(과) 다른 네트워크에 있습니다`;
};
const aclTable = rules => tbl(['rule', 'action', 'direction', 'protocol', 'port', 'from'], rules.map(([n, a, pr, p]) => [n, a, 'inbound', pr, p, 'ALL']));
const firstHit = (proto, port) => M.ACL[M.firstMatch(M.ACL, proto, port)];

export const PAGES = [
  {
    kicker: "3장", title: "많은 연결 관리하기", sub: "세그먼트로 나뉜 LAN을 계획하고, 만들고, 보호하고, 고치기",
    body: `
      <p class="lede">한 학교가 게임 대회를 엽니다. 선수, 코치, 직원, 심판, 관중이 모두 한 네트워크에 있고, 끊기면 안 되는 라이브 스트림도 있습니다.</p>
      <p>평면 네트워크 하나로 만들면 관중의 휴대폰이 스트림을 돌리는 서버 바로 옆에 놓이게 됩니다. 그래서 네트워크를 <b>세그먼트로 나눕니다</b>. 선수, 직원, 손님이 각자 자기 몫의 주소 범위를 가진 부분을 받고, 라우터로 이어집니다.</p>
      <p>그림(가상의 행사)에서는 선수의 PC가 스트리밍 PC로 보냅니다. 선수용 스위치를 거쳐 라우터로 올라갔다가 직원용 스위치로 내려갑니다. 그다음 손님의 휴대폰은 자기 전용 무선 네트워크로 인터넷에 닿으며, 직원 세그먼트는 건드리지 않습니다.</p>
      <p>이 단원은 AP Networking의 4개 단원 중 세 번째인 3단원으로, 기기 한 대(1단원)와 소규모 사무실 또는 가정 네트워크(2단원)에서 시작해 4단원의 글로벌 네트워크에 이르기 전의 <b>여러 세그먼트로 이루어진 근거리 네트워크</b>를 다룹니다. 네트워크를 계획하고(3.1), 스위치와 토폴로지로 구축하고(3.2), 주소와 무선 접속을 설정하고 확인하고(3.3), 경계(3.4)와 트래픽(3.5)을 보호하고, 문서화하고 문제를 해결합니다(3.6).</p>`,
    cam: { target: [ST.lan + 4.6, 0.4, 0.6], az: -6, el: 36, dist: 77 }, lit: 'lanpk', look: { ai: 0, doc: 0 }, scene: 'lan',
    fig: "세그먼트로 나뉜 행사 네트워크",
  },
  {
    kicker: '3.1', title: "엔드포인트 기기 고르기", sub: "기기는 사용자의 역할을 따른다",
    body: `
      <p class="lede">세그먼트로 나뉜 네트워크에 필요한 기기는 각 <b>사용자 역할</b>과 그 역할이 요구하는 <b>성능</b>에 따라 달라집니다. 서로 다른 종류의 기기가 여러 가지 필요한 경우가 많습니다.</p>
      ${tbl(["행사에서의 역할", 'device', 'because'], M.ROLES.map(([r, d, w]) => [r, d, w]))}
      <p><b>노트북</b>은 여러 브라우저 기반 플랫폼을 오가며 일하거나, 타이핑을 많이 하거나, 여러 애플리케이션을 동시에 쓰는 사용자에게 알맞습니다. <b>태블릿과 스마트폰</b>은 양식이나 대시보드에 모바일로 접근해 데이터를 빠르게 보고 수정하는 데 알맞습니다.</p>
      <p>높은 프레임 속도와 낮은 입력 지연이 중요한 곳(e스포츠, 사이버 보안 대회, 영상 편집과 렌더링, 대규모 데이터 분석)에는 <b>게임 콘솔, 데스크톱, 고성능 노트북</b>이 필요합니다.</p>
      <p><b>관리용 워크스테이션과 로컬 서버</b>는 파일 호스팅과 스트리밍 같은 관리 도구에 안정적이고 일관되게 접근할 수 있도록 <b>유선 이더넷 포트</b>가 있는 데스크톱이나 고성능 노트북이어야 합니다. 그림의 막대는 역할마다 필요한 성능을 보여 줍니다.</p>`,
    cam: { target: [ST.roles + 0.4, 0.8, 0.2], az: -4, el: 26, dist: 42 }, lit: 'rolesHi', look: {}, scene: 'roles',
    fig: "역할마다 맞는 기기",
  },
  {
    kicker: '3.1', title: "유선이냐 무선이냐, 그리고 몇 개나", sub: "액세스 포인트, 스위치 포트, 라우터",
    body: `
      <p class="lede">기기가 어떤 연결을 받는지는 주된 기능과 필요한 성능에 달려 있습니다.</p>
      <p><b>무선</b>은 많은 기기에 확장 가능한 접근을 제공합니다. 기본적인 인터넷 접속이 필요하지만 내부 자원에는 닿으면 안 되는 방문자를 위한 <b>손님용 네트워크</b>, 일반 사용자를 위한 <b>내부 네트워크</b>, 관리 도구와 데이터에 안전하게 모바일로 접근하는 <b>관리자용 네트워크</b>에 씁니다.</p>
      <p>무선 액세스 포인트(<b>WAP</b>) 하나는 보통 모바일 기기 ${M.WAP.mobileLo}–${M.WAP.mobileHi}대, 또는 컴퓨터나 노트북 최대 ${M.WAP.computers}대를 지원합니다. 신호 세기는 거리가 멀어지거나 벽, EMI 같은 장애물이 있으면 약해지므로 넓거나 모양이 불규칙한 공간에서는 여러 대가 필요할 수 있습니다. 각각 ${M.WAP.mobileLo}대 기준으로 계획하면 행사의 관중 휴대폰 ${E.phones}대에는 ${E.phones} ÷ ${M.WAP.mobileLo} = ${M.WAPS_GUEST}대의 WAP이 필요합니다(${M.WAP.mobileHi}씩 ${M.WAPS_GUEST_HI}). 직원 노트북과 심판 태블릿에는 ${M.WAPS_STAFF}대가 더 필요합니다.</p>
      <p><b>유선</b> 연결은 높은 신뢰성, 낮은 지연, 대용량 데이터 전송이 필요한 기기에 씁니다. 선수의 게임용 컴퓨터, 관리용 워크스테이션, 서버, 라이브 스트림 장비가 해당합니다. 유선 연결마다 <b>스위치의 포트</b>가 하나씩 필요하므로 유선 기기, 스위치마다의 포트, 케이블(개수와 길이), 스위치를 세어 봅니다.</p>
      ${tbl(['', 'count'], [["유선 기기", `${E.gaming} + ${E.server} + ${E.stream} + ${E.mgmt} = ${M.WIRED}`], ["WAP, 각각 포트 하나 사용", M.WAPS], ["필요한 포트", M.PORTS], [`${M.SW.ports}포트 스위치당 남는 포트(업링크 1개)`, M.SW_FREE], ['switches', `⌈${M.PORTS} ÷ ${M.SW_FREE}⌉ = ${M.SWITCHES}`]])}
      <p><b>라우터</b>는 세그먼트들을 연결하고 IP 주소로 세그먼트 사이에 데이터를 보냅니다. 세그먼트로 나뉜 네트워크의 모든 기기는 다른 세그먼트나 인터넷으로 보낼 수 있도록 라우터인 <b>기본 게이트웨이</b>를 부여받습니다.</p>`,
    cam: { target: [ST.count - 0.6, 0.6, 0.4], az: -4, el: 32, dist: 46 }, lit: 'switches', look: {}, scene: 'count',
    fig: "WAP, 포트, 스위치 세어 보기",
  },
  {
    kicker: '3.2', title: "데이터가 세그먼트를 지나는 방법", sub: "스위치냐 게이트웨이냐: 호스트가 정함",
    body: `
      <p class="lede"><b>세그먼트로 나뉜 네트워크</b>는 성능, 관리, 보안을 높이려고 기기를 그룹으로 나눕니다. 각 세그먼트는 보통 사용자 유형, 기능, 자원별로 자기만의 IP 주소 범위를 가집니다. 세그먼트는 하드웨어로 물리적으로 만들 수도 있고 소프트웨어 설정으로 논리적으로 만들 수도 있습니다.</p>
      <p>데이터를 보내기 위해 호스트는 출발지 IP 주소, 목적지 IP 주소, 그리고 라우팅에 필요한 그 밖의 정보를 헤더에 담은 <b>패킷</b>을 만듭니다. 호스트는 자신의 IPv4 주소와 서브넷 마스크를 목적지와 비교합니다.</p>
      <p>목적지가 <b>같은 세그먼트</b>에 있으면 데이터는 스위치를 통해 목적지의 <b>MAC 주소</b>로 곧바로 갑니다. 그림에서 ${TR.src}/${TR.p}이(가) ${TR.near}(으)로 보냅니다. 같은 네트워크이므로 스위치가 전달합니다.</p>
      <p>목적지가 <b>다른 네트워크나 세그먼트</b>에 있으면 데이터는 라우터인 <b>기본 게이트웨이</b>(${TR.gw})로 갑니다. 라우터의 <b>라우팅 테이블</b>에는 패킷이 갈 수 있는 경로가 나열되어 있습니다. 라우터는 목적지 주소를 테이블의 항목과 비교하고, 패킷을 알맞은 세그먼트의 스위치로 전달해 그 스위치가 배달하게 합니다. ${TR.far}은(는) ${M.RTABLE[M.lookup(TR.far)][0]}에 일치하므로 ${M.RTABLE[M.lookup(TR.far)][1]}(으)로 나갑니다.</p>
      ${tbl(['destination', "보낼 곳"], M.RTABLE)}`,
    cam: { target: [ST.travel - 1.0, 1, 0], az: -4, el: 30, dist: 42 }, lit: 'rtable', look: {}, scene: 'travel',
    fig: "같은 세그먼트와 다른 세그먼트",
  },
  {
    kicker: '3.2', title: "세그먼트를 나누는 방법", sub: "하드웨어, VLAN, 서브넷, SSID",
    body: `
      <p class="lede">기기, 애플리케이션, 서비스를 <b>민감도</b>, <b>접근 요건</b>, <b>트래픽 요구</b>에 따라 묶습니다. 손님용 접근, IoT 기기, 사용자 워크스테이션, 내부 서비스를 서로 분리하면 브로드캐스트 메시지로 인한 혼잡이 줄고 공격자의 수평 이동이 어려워집니다.</p>
      ${tbl(['method', 'how', "쓰는 때"], [
        ['physical', "별도의 스위치, 라우터, 배선으로 격리된 하위 네트워크를 만듦", "최대한의 격리와 보안이 필요할 때: 제한 구역, 별도 부서. 강력하지만 더 복잡하고 비용이 큼"],
        ['VLANs', "스위치 하나의 포트를 서로 다른 가상 LAN에 할당함", "부서, 기기 유형, 사용자 역할이 하드웨어를 공유할 때. 추가 하드웨어가 필요 없음"],
        ['subnetting', "큰 네트워크를 더 작은 주소 범위로 나눔", "방화벽이 IP 그룹 사이에 규칙을 적용해야 하거나 브로드캐스트를 가둬야 할 때"],
        ["여러 SSID", "무선 네트워크 이름마다 자기 VLAN이나 서브넷으로 연결됨", "직원과 손님 같은 그룹에 별도의 무선 접속이 필요할 때"]])}
      <p>그림의 왼쪽은 교재의 사무실입니다. 컴퓨터, VoIP 전화, 프린터가 <b>관리형 스위치</b> 하나에 연결되어 있고, 그 포트들이 VLAN ${M.VLANS.length}개(${M.VLANS.map(v => `${v.id} ${v.name}`).join(', ')})에 나뉘어 있습니다. 하드웨어는 함께 쓰지만 각 VLAN의 프레임은 자기 포트에만 닿습니다.</p>
      <p>오른쪽에는 다른 어떤 것과도 케이블로 이어지지 않은, 자체 스위치와 라우터를 쓰는 테스트 실습실이 있습니다. 교재의 대학 예시와 같은 <b>물리적 세그먼트 분리</b>입니다.</p>`,
    cam: { target: [ST.seg + 1.2, 0.6, 0.6], az: -4, el: 32, dist: 40 }, lit: 'vlans', look: {}, scene: 'seg',
    fig: "스위치 하나의 VLAN과 별도의 실습실",
  },
  {
    kicker: '3.2', title: "유선 토폴로지", sub: "스타형, 메시형, 하이브리드형",
    body: `
      <p class="lede"><b>토폴로지</b>는 네트워크의 요구인 <b>신뢰성</b>, <b>비용</b>, <b>유지 보수의 용이함</b>에 맞게 고릅니다. 요즘 네트워크는 보통 스타형, 메시형, 하이브리드형을 쓰며, 버스형과 링형은 장애 허용과 확장성이 한정되어 있어 대체로 피합니다.</p>
      <p><b>스타형</b>에서는 각 노드가 중앙 장치(보통 스위치)를 통해 다른 모든 노드와 간접적으로 연결됩니다. 모든 데이터가 중앙 장치를 지나므로 네트워크를 확장하고 문제를 해결하기 쉽습니다. <b>메시형</b>에서는 각 노드가 다른 모든 노드와 직접 연결됩니다. 경로가 많고 장애 허용이 높지만 배선, 장치, 관리가 더 많이 필요합니다. 노드 ${M.TOPO_N}개는 스타형으로는 케이블이 ${M.STAR_LINKS}개 필요하고, 완전 메시형으로는 ${M.TOPO_N} × ${M.TOPO_N - 1} ÷ 2 = ${M.MESH_LINKS}개 필요합니다.</p>
      ${tbl(['', 'star', 'mesh'], [['reliability', "노드는 독립적으로 연결되지만 중앙 스위치가 단일 장애 지점임", "더 믿을 수 있음: 연결 하나가 끊겨도 다른 경로가 이어 받음"], ['cost', "비용 대비 효율이 비교적 좋음: 배선과 하드웨어가 최소", "더 비싸고 복잡함: 연결과 케이블이 많음"], ["설치와 유지", "설치, 확장, 문제 해결이 쉬움. 자원이 한정된 곳에 이상적", "설치, 확장, 유지가 더 복잡함. 전담 지원이 있는 곳에 이상적"]])}
      <p>그림에서는 각각 케이블 하나가 끊깁니다. 스타형은 노드 하나를 잃고, 메시형은 아무것도 잃지 않습니다. 그다음 스타형의 스위치가 고장 나면 모든 노드가 끊깁니다. <b>하이브리드형</b>은 스타형과 메시형을 합쳐 성능, 신뢰성, 비용의 균형을 맞추며, 세그먼트마다 요구가 다른 대형 LAN에서 흔합니다.</p>`,
    cam: { target: [ST.topo, 0.4, 0.4], az: -4, el: 40, dist: 42 }, lit: 'mesh', look: {}, scene: 'topo',
    fig: "스타형과 메시형, 각각 한 곳이 고장 남",
  },
  {
    kicker: '3.2', title: "AI가 만든 설계 확인하기", sub: "쓸 만한 아이디어, 쓰기 전에 검증",
    body: `
      <p class="lede">AI 도구는 세그먼트로 나뉜 LAN에 알맞은 토폴로지, 세그먼트 분리 전략, 기기를 제안할 수 있습니다. 결과물은 프롬프트만큼만 좋으므로 반드시 확인해야 합니다.</p>
      <p>프롬프트에는 트래픽 흐름, 보안 정책, 이중화 요구, 물리적 배치 제약 같은 <b>기술 요구 사항</b>을 밝혀야 합니다. 불완전한 프롬프트는 결함이 있거나 일부만 갖춘 설계를 내놓을 수 있습니다.</p>
      <p>AI의 제안에는 <b>빠졌거나 불완전한 세그먼트</b>가 있을 수 있고, 요구 사항 중 일부만 충족할 수 있으며, 최선이 아닌 기기나 연결을 쓸 수도 있습니다. 제안이 기술적으로 정확하더라도 <b>불필요한 복잡함이나 비용</b>을 더할 수 있습니다.</p>
      <p>그림에서는 AI에게 행사 네트워크를 요청했지만 프롬프트에 관중이 한 번도 나오지 않았습니다. 그 설계는 선수와 직원에 대해서는 정확하지만 <b>손님 세그먼트가 없어서</b> 관중의 휴대폰이 직원용 무선 네트워크에 연결해야 합니다.</p>
      <p>AI 도구는 아이디어를 내고 우려되거나 개선할 부분을 찾는 데 유용합니다. 하지만 어떤 결과물이든 <b>적용하기 전에</b> 네트워크의 요구, 목표, 제약에 비추어 평가하고 검증해야 합니다.</p>`,
    cam: { target: [ST.lan + 2.6, 0.4, 0.6], az: -6, el: 36, dist: 54 }, lit: 'languest', look: { ai: 1, doc: 0 }, scene: 'lan',
    fig: "세그먼트가 빠진 AI 설계",
  },
  {
    kicker: '3.3', title: "고정 주소와 동적 주소", sub: "직접 설정하거나 DHCP가 임대함",
    body: `
      <p class="lede"><b>고정</b> IP 주소는 수동으로 할당합니다. <b>동적</b> 주소는 사용 가능한 주소 풀을 관리하는 DHCP 서버가 <b>임대</b>합니다.</p>
      <p>호스트에 고정 주소를 설정하려면 네트워크 설정을 열어 <b>IP 주소</b>, <b>서브넷 마스크</b>, <b>기본 게이트웨이</b>를 입력합니다. LAN의 모든 IP 주소는 <b>고유</b>해야 하고 <b>네트워크의 주소 범위 안</b>에 있어야 합니다. 그림의 서버는 고정이며 ${PL.static}입니다.</p>
      <p><b>DHCP 서버</b>는 보통 라우터나 스위치에 내장되어 있으며, 자기 풀에서 호스트에 주소를 자동으로 할당합니다. 풀을 설정하려면 장치의 웹 인터페이스나 CLI를 열고 다음을 합니다.</p>
      ${tbl(['setting', "그림에서(가상)"], [["풀의 주소 범위", `${PL.first} – ${PL.last}`], ["서브넷 마스크", PL.mask], ["기본 게이트웨이", PL.gw], ["네트워크 주소", PL.net], ["임대(갱신 주기)", `${PL.lease} hours`]])}
      <p>호스트에서는 네트워크 설정에서 <b>IP 주소를 자동으로 받기</b>를 선택하면 DHCP가 켜집니다.</p>
      <p>그다음 ${code('ipconfig')}, ${code('ifconfig')} 또는 네트워크 설정으로 IP 구성, 서브넷 마스크, 기본 게이트웨이, MAC 주소가 의도한 설정과 일치하는지 <b>확인</b>합니다. MAC 주소는 “Physical Address”, “Hardware Address”, “Ether Address”로 표시되기도 합니다.</p>`,
    cam: { target: [ST.dhcp + 1.2, 1.2, 0], az: -4, el: 24, dist: 40 }, lit: 'pool', look: {}, scene: 'dhcp',
    fig: "주소를 임대하는 DHCP 풀",
  },
  {
    kicker: '3.3', title: "같은 네트워크일까?", sub: "네트워크 비트, 호스트 비트, 마스크",
    body: `
      <p class="lede">IPv4 주소는 32비트입니다. 점으로 구분한 10진 표기는 이를 8비트씩 <b>옥텟</b> 네 개로 쓰고, 각각을 0에서 255 사이의 10진수로 바꿉니다. ${M.CMP[0]}은(는) ${oct(M.CMP[0])}입니다.</p>
      <p>32비트는 <b>네트워크 비트</b>와 <b>호스트 비트</b>로 나뉩니다. 주소와 짝을 이루는 <b>서브넷 마스크</b>가 어느 것이 어느 것인지 알려 줍니다. 1이 이어지는 부분(네트워크 비트) 뒤에 0이 이어지는 부분(호스트 비트)이 옵니다. <b>CIDR 표기</b>는 슬래시와 1의 개수를 씁니다.</p>
      ${tbl(['CIDR', "이진수 마스크", "점으로 구분한 10진수"], [24, 16, 26].map(p => [`/${p}`, `<span style="font-size:.86em">${M.bits32(M.maskNum(p)).match(/.{8}/g).join('.')}</span>`, M.mask(p)]))}
      <p>두 IPv4 주소는 네트워크 비트와 마스크가 일치하면 <b>같은 네트워크</b>에 있습니다. 마스크를 적용해 각 주소의 네트워크 부분을 비교하고, 같으면 같은 네트워크입니다.</p>
      <p>${M.mask(24)}에서는 앞의 세 옥텟이 네트워크 비트입니다. ${M.CMP[0]}과(와) ${M.CMP[1]}은(는) 192.168.1을 공유하므로 같은 네트워크에 있지만, ${M.CMP[2]}(192.168.2)은 그렇지 않습니다. 그림은 이 주소들에 세 가지 마스크를 모두 적용해 봅니다. /16에서는 192.168만 비교하므로 ${verdict(16)}입니다. /26에서는 네트워크 비트가 마지막 옥텟 안으로 2비트 더 들어가는데, 10과 20은 둘 다 00으로 시작하므로 ${verdict(26)}입니다.</p>`,
    cam: { target: [ST.mask - 0.8, 2.0, 0], az: -2, el: 8, dist: 42 }, lit: 'maskrow', look: {}, scene: 'mask',
    fig: "네트워크 비트 비교하기",
  },
  {
    kicker: '3.3', title: "LAN 연결하고 설정하기", sub: "먼저 설계하고, 그다음 구축하고 확인하기",
    body: `
      <p class="lede">네트워크 설계는 기기를 하나라도 연결하기 <b>전에</b> 이루어집니다. 기기, 배선, 네트워크 요구를 파악한 다음 토폴로지와 설정을 고릅니다.</p>
      ${tbl(["구축하려면 필요한 것", 'for'], [["알맞은 배선", "기기 연결"], ["케이블 또는 전선 피복 벗기개", "절연 피복 제거"], ["RJ45 같은 커넥터", "이더넷 케이블을 기기에 연결"], ["압착 공구", "케이블에 커넥터 부착"], ["케이블 정리 및 라벨링 도구", "케이블과 전원 코드를 정리하고 고정"], ["네트워크 장치와 엔드포인트", "네트워크 자체"], ["보안경과 장갑", "개인 안전"]])}
      <p><b>스위치</b>의 비밀번호, IP 주소, 서브넷 마스크는 <b>콘솔 케이블</b>로 접속하는 <b>관리 콘솔</b>의 CLI나 GUI에서 직접 설정할 수 있습니다. 그림에서는 Cisco 방식의 예를 입력합니다.</p>
      <p>인터넷을 포함한 외부 네트워크에 닿으려면 <b>라우터</b>(또는 게이트웨이)가 필요합니다. 라우터는 로컬 기기의 <b>기본 게이트웨이</b> 역할을 하도록 IP 주소와 서브넷 마스크로 설정합니다. <b>WAP</b>이나 무선 라우터의 무선 기능은 무선 접속을 더하며, SSID, 무선 보안 설정, IP 주소, 서브넷 마스크를 부여합니다.</p>
      <p><b>엔드포인트</b>에는 네트워크에 맞는 IP 주소와 마스크를 하나씩(고정) 또는 자동으로(DHCP) 줍니다. 그다음 주소로 <b>ICMP</b> 패킷을 보내는 ${code('ping')}(으)로 확인하면 연결된 기기가 응답합니다. ${code(`ping ${M.GW1}`)}은(는) 게이트웨이로 가는 경로를 시험합니다.</p>`,
    cam: { target: [ST.build - 1.6, 1.2, 0.4], az: -4, el: 26, dist: 46 }, lit: 'console', look: {}, scene: 'build',
    fig: "설정하고, 연결하고, 확인하기",
  },
  {
    kicker: '3.3', title: "내부 무선 네트워크와 손님용 무선 네트워크", sub: "액세스 포인트 하나에 SSID 두 개",
    body: `
      <p class="lede">대부분의 WAP은 <b>손님용 네트워크</b>를 만들 수 있습니다. 내부 네트워크에는 접근하지 못하고 인터넷만 쓸 수 있게 해서 주 네트워크를 한 단계 보호합니다.</p>
      <p><b>내부</b> 무선 네트워크를 <b>먼저</b> 설정해서 설정이 올바르고 내부 기기와 자원이 서로 통신할 수 있는지 확인합니다. 강력한 비밀번호를 쓰는 SSID, <b>WPA2 또는 WPA3</b> 암호화, <b>WPS 끄기</b>를 설정합니다.</p>
      <p>그다음 라우터나 액세스 포인트의 설정에서 손님용 네트워크를 켭니다. 보통 기기의 IP 주소를 웹 브라우저에 입력하고 관리자 자격 증명으로 로그인해서 들어갑니다. 다른 무선 네트워크와 똑같이 <b>별도의 SSID</b>, 강력한 비밀번호, WPA2 또는 WPA3로 설정합니다.</p>
      ${tbl(['SSID', 'security', 'for'], M.SSIDS.map(s => [s.name, s.sec, s.role]))}
      <p>손님용 네트워크에 쓸 수 있는 추가 대책은 <b>기기 수 제한</b>, <b>내부 네트워크 접근 차단</b>, <b>이용 시간이나 세션 시간 제한</b> 설정, 사용자가 로그인하고 이용 약관에 동의하게 하는 <b>캡티브 포털</b> 켜기입니다.</p>
      <p>기기 하나를 연결해서 <b>확인</b>합니다. 그림처럼 인터넷에는 닿고 내부 자원에는 닿지 않아야 합니다.</p>`,
    cam: { target: [ST.guest - 0.6, 0.8, 0], az: -4, el: 30, dist: 40 }, lit: 'guestnet', look: {}, scene: 'guest',
    fig: "손님은 인터넷으로 나가기만 하고 안으로는 못 들어옴",
  },
  {
    kicker: '3.4', title: "세그먼트로 나뉜 LAN의 위협과 통제", sub: "최소 권한, 세그먼트마다",
    body: `
      <p class="lede">사용자 유형과 기기가 많으면 세 가지 흔한 영향이 따릅니다. <b>무단 접근</b>, <b>확인되지 않은 기기 연결</b>, <b>데이터 노출</b>입니다. 접근 통제는 데이터의 기밀성, 무결성, 가용성을 지킵니다.</p>
      <p>관리 시스템이나 기밀 데이터에 대한 무단 접근은 사용자 그룹, 기기, 자원이 <b>제대로 분리되지 않았을 때</b> 일어나며, 공유 자원이나 생산성을 방해할 수도 있습니다. 약한 무선 보안(단순한 비밀번호, <b>WEP</b> 같은 오래된 암호화, 또는 암호화 없음)은 데이터를 노출합니다. <b>알 수 없는 기기</b>는 트래픽을 가로채거나, 악성코드를 퍼뜨리거나, 통제를 우회할 수 있습니다. 방화벽 규칙이 약하거나 잘못 설정되어 있으면 공격자가 세그먼트를 가로질러 <b>수평 이동</b>할 수 있습니다.</p>
      <p>통제는 <b>최소 권한 원칙</b>을 따릅니다. 사용자와 기기는 필요한 최소한의 접근만 받습니다.</p>
      ${tbl(["제한할 것", 'controls'], [["무단 접근", "격리된 손님용 무선 네트워크, 기기 그룹마다 구분된 IP 범위나 DHCP 풀, 물리적 세그먼트 분리"], ["약한 무선 보안", "세그먼트마다 고유한 SSID, 강력한 비밀번호, WPA2 또는 WPA3"], ["알 수 없는 기기", "MAC 주소 필터링, 안 쓰는 포트 닫기, 알려진 기기에만 DHCP 예약"], ["수평 이동", "인쇄 같은 필수 서비스만 세그먼트를 넘나듦. 서브넷 사이는 기본 거부 규칙"]])}
      <p>그림에서 알 수 없는 노트북이 켜져 있는 안 쓰는 포트에 꽂히고, 잘못 설정된 틈을 지나 관리자 서버로 향합니다. 그다음 통제가 적용됩니다. 포트가 닫히고, 틈이 기본 거부로 막히며, 인쇄만 여전히 세그먼트를 넘나듭니다.</p>`,
    cam: { target: [ST.threat - 0.2, 0.6, 0.4], az: -4, el: 38, dist: 40 }, lit: 'walls', look: {}, scene: 'threat',
    fig: "수평 이동, 그리고 차단",
  },
  {
    kicker: '3.4', title: "서브넷 나누기", sub: "네트워크에 빌려 준 호스트 비트",
    body: `
      <p class="lede"><b>서브넷 나누기</b>는 네트워크를 <b>서브넷</b>이라는 더 작은 구역으로 나누어 혼잡, 보안, 관리에 도움을 줍니다. 호스트 비트를 네트워크 비트로 다시 할당하므로 서브넷마다 호스트 주소가 줄어듭니다.</p>
      <p>${SB.net}/${SB.p}에는 호스트 비트가 ${SB.bits}개 있어서 2<sup>${SB.bits}</sup> = ${SB.total}개의 주소가 있습니다. 첫 번째는 서브넷을 식별하는 <b>네트워크 주소</b>이고, 마지막은 서브넷의 모든 기기에 닿는 <b>브로드캐스트 주소</b>입니다. <b>사용 가능한 호스트 범위</b>는 그 사이이며 ${SB.usable}개의 주소입니다. 호스트 비트가 <i>n</i>개인 네트워크에는 호스트가 2<sup><i>n</i></sup> − 2개 들어갑니다.</p>
      <p>마스크를 ${M.mask(SB.half)}(/${SB.half})으로 바꾸면 서브넷이 둘 생깁니다. ${SB.net} – ${M.SUB_HALVES[0].bc}과(와) ${M.SUB_HALVES[1].net} – ${M.SUB_HALVES[1].bc}이며, 각각 자기 네트워크 주소와 브로드캐스트 주소가 있습니다.</p>
      <p>알맞은 크기는 모든 호스트에 예약 주소 <b>두 개를 더한</b> 수가 들어가는 <b>가장 작은</b> 블록입니다.</p>
      ${tbl(['subnet', 'hosts', "필요한 주소", 'block', "호스트 비트", 'mask', 'range'], [[`A`, A.h, A.h + 2, A.size, A.n, `/${A.p}`, `${A.net} – ${A.bc}`], [`B`, B.h, B.h + 2, B.size, B.n, `/${B.p}`, `${B.net} – ${B.bc}`]])}
      <p>서브넷은 보안 구역으로서 VLAN이나 세그먼트에 할당할 수 있습니다. 각 서브넷에는 <b>겹치지 않는</b> 범위와 마스크가 필요하며, 라우터나 스위치에 CLI나 네트워크 설정으로 설정합니다. 그 뒤에 같은 서브넷에 있는 기기 사이의 연결을 확인합니다.</p>`,
    cam: { target: [ST.subnet + 0.2, 0.4, 0.6], az: -4, el: 52, dist: 36 }, lit: 'grid', look: {}, scene: 'subnet',
    fig: "네트워크 하나, 서브넷 둘, 크기에 맞춘 서브넷",
  },
  {
    kicker: '3.5', title: "MAC 필터링", sub: "그리고 이것이 막는 MAC 플러딩",
    body: `
      <p class="lede"><b>MAC 필터링</b>은 승인된 MAC 주소만 허용합니다. 스위치 포트는 제한된 또는 특정한 MAC 주소 집합만 허용하고 나머지는 모두 거부하도록 설정할 수 있습니다.</p>
      <p>물리적 스위치 포트의 MAC 주소 개수와 범위를 제한하면 <b>허가받지 않은 기기</b>가 네트워크에 물리적으로 연결되는 것을 막을 수 있습니다.</p>
      <p>스위치는 어떤 MAC 주소가 어떤 포트에 있는지 학습해서 <b>CAM 테이블</b>에 저장하므로 프레임을 해당하는 포트로만 보냅니다. <b>MAC 플러딩</b>에서는 한 기기가 너무 많은 고유 MAC 주소를 보내 CAM 테이블이 넘쳐 메모리가 바닥납니다.</p>
      <p>그러면 스위치가 <b>페일오픈</b> 상태로 고장 나서 모든 트래픽을 모든 노드에 브로드캐스트할 수 있습니다. 혼잡이 생기고, 다른 기기로 가야 할 데이터를 <b>가로챌</b> 수 있습니다. 그림에서 테이블은 항목 ${M.CAM.size}개를 담습니다(실제 스위치는 수천 개를 담습니다). 포트 ${M.CAM.attacker}에서 쏟아진 플러딩이 테이블을 채우고, 포트 3으로 가는 프레임이 모든 포트에서 나옵니다.</p>
      <p>MAC 필터링은 이를 막습니다. 포트 ${M.CAM.attacker}를 승인된 주소 하나로 제한하면 꾸며 낸 주소는 포트에서 버려져 테이블에 닿지 못합니다.</p>`,
    cam: { target: [ST.mac - 0.4, 1.2, 0.2], az: -4, el: 26, dist: 38 }, lit: 'cam', look: {}, scene: 'mac',
    fig: "넘쳐 흐른 CAM 테이블, 그리고 필터링된 포트",
  },
  {
    kicker: '3.5', title: "방화벽 고르기", sub: "얼마나 깊이 보는지, 무엇을 지키는지",
    body: `
      <p class="lede"><b>방화벽</b>은 접근 수준이 다른 영역을 만들고 영역 사이의 무단 접근이나 이동을 막습니다. 방화벽을 고르려면 어느 수준의 <b>검사</b>(단순 필터링인지 심층 패킷 검사인지)가 필요한지, <b>기기, 영역, 조직 전체</b> 중 무엇을 지키는지, 그리고 네트워크가 인터넷에 노출되어 있는지, 민감한 데이터가 있는지, 신뢰할 수 없는 사용자나 기기가 있는지를 따져 봅니다.</p>
      ${tbl(['filtering', "하는 일", 'suits'], M.FW_LEVEL)}
      ${tbl(['placement', 'protects'], M.FW_PLACE)}
      <p><b>경계</b> 방화벽은 대량의 트래픽을 처리하고 들어오고 나가는 모든 트래픽에 폭넓은 정책을 적용합니다. 내부 방화벽은 공용 네트워크와 내부 자원 사이에 <b>스크린드 서브넷</b>(<b>DMZ</b>)을 만들 수 있습니다. 대외 서비스를 호스팅하는, 보안 수준이 낮은 영역입니다.</p>
      <p>그림에서 인터넷에서 온 요청은 스크린드 서브넷의 웹 서버에 닿고, 그 영역에서 내부 LAN으로 향하는 패킷은 내부 방화벽이 막으며, 네트워크를 옮겨 다니는 노트북은 자기만의 호스트 기반 방화벽을 지닙니다.</p>`,
    cam: { target: [ST.fw - 1.2, 0.8, 0.6], az: -4, el: 32, dist: 46 }, lit: 'perimeter', look: {}, scene: 'fw',
    fig: "경계, 스크린드 서브넷, 내부",
  },
  {
    kicker: '3.5', title: "방화벽 규칙", sub: "접근 제어 목록, 위에서 아래로",
    body: `
      <p class="lede">방화벽은 규칙에 따라 들어오고 나가는 트래픽을 <b>허용하거나 거부</b>합니다. 규칙의 목록을 <b>접근 제어 목록(ACL)</b>이라고 합니다. 목록은 <b>위에서 아래로 순서대로</b> 검사하며 <b>처음 일치한 규칙</b>이 적용됩니다.</p>
      <p>전형적인 규칙은 인터페이스에서의 <b>방향</b>(인바운드 또는 아웃바운드), <b>기준</b>(IP 주소, 논리 포트, 서비스나 애플리케이션), <b>동작</b>(허용 또는 거부)을 나타냅니다. 흔한 포트는 다음과 같습니다.</p>
      ${tbl(['protocol', 'port', ''], [...M.PORTS_OK.map(r => [...r]), ...M.PORTS_BAD.map(([a, p, d]) => [a, p, `${d}: 취약함`])])}
      <p>ACL은 필요한 서비스는 유지하면서 쓰지 않는 포트와 취약한 포트를 닫아야 합니다. 교재의 예시는 443, 22, 53을 유지하고 80과 23을 닫습니다.</p>
      ${aclTable(M.ACL)}
      <p>그림은 각 종류의 패킷을 하나씩 ACL에 통과시킵니다. HTTPS는 규칙 ${firstHit('TCP', 443)[0]}에, Telnet은 규칙 ${firstHit('TCP', 23)[0]}에, DNS는 규칙 ${firstHit('UDP', 53)[0]}에 걸립니다.</p>
      <p><b>순서가 중요합니다.</b> 구체적인 규칙을 폭넓은 규칙 위에 두세요. ${M.ORDER.map(([n, a, pr, p]) => `${n} ${a} ${pr} ${p}`).join(', then ')}은(는) SSH를 허용하고 그 밖의 인바운드 TCP는 모두 거부합니다. 순서를 뒤집으면 폭넓은 거부가 먼저 일치해서 SSH도 거부됩니다. 그 뒤에 의도한 접근은 되고 무단 접근은 차단되는지 확인하세요. 예를 들어 다른 세그먼트로 ${code('ping')}을(를) 써 봅니다.</p>`,
    cam: { target: [ST.acl - 1.2, 1.4, 0], az: -4, el: 22, dist: 38 }, lit: 'aclrules', look: {}, scene: 'acl',
    fig: "ACL, 처음 일치하는 규칙이 이김",
  },
  {
    kicker: '3.6', title: "네트워크 문서화하기", sub: "다음 사람이 고칠 수 있도록",
    body: `
      <p class="lede"><b>문서화</b>는 네트워크를 효율적으로 관리하고 문제를 해결하게 해 줍니다. 모든 사용자에게 완전하고 명확해야 하며, <b>무언가 바뀔 때마다 갱신</b>해야 합니다.</p>
      <p><b>시각적 다이어그램</b>은 물리적 및 논리적 세그먼트 분리, 라벨이 붙은 기기, 유선 및 무선 연결을 포함한 토폴로지를 보여 줍니다. 그림은 행사 네트워크를 그렇게 그린 것으로, 케이블은 실선, 무선 링크는 고리로 나타냅니다.</p>
      <p>기기에는 식별과 문제 해결을 돕도록 <b>일관되고 명확한 이름과 역할</b>(${['R', 'S1', 'sv', "Ws"].map(k => M.DOC[k][0]).join(', ')})을 줍니다.</p>
      <p><b>IP 주소 체계</b>를 기록하고, 고정 주소를 쓰는 모든 기기를 표시하며, 자체 <b>방화벽 규칙이나 접근 통제 요건</b>이 있는 세그먼트를 적어 둡니다.</p>
      ${tbl(['segment', 'VLAN', 'network', 'gateway', "고정 주소 기기", "접근 규칙"], [
        [P.name, P.vlan, `${P.net}/${P.p}`, P.gw, M.DOC.S1[0], "직원에게는 스트림 트래픽만"],
        [S.name, S.vlan, `${S.net}/${S.p}`, S.gw, ['S2', 'sv', 'st', 'mg', "Ws"].map(k => M.DOC[k][0]).join(', '), "관리 도구: 관리용 PC만"],
        [G.name, G.vlan, `${G.net}/${G.p}`, G.gw, M.DOC.Wg[0], "인터넷만, 내부 접근 없음"]])}`,
    cam: { target: [ST.lan + 1.8, 0.6, 0.6], az: -6, el: 40, dist: 60 }, lit: 'lanrouter', look: { ai: 0, doc: 1 }, scene: 'lan',
    fig: "라벨을 붙인 네트워크",
  },
  {
    kicker: '3.6', title: "세그먼트로 나뉜 LAN 진단하고 고치기", sub: "원인을 찾고, 고치고, 확인하기",
    body: `
      <p class="lede">흔한 문제는 기기가 <b>연결되지 않음</b>, 내부 자원에 대한 <b>접근 제한</b>, <b>느린 성능</b>입니다. 먼저 흔한 해결책을 시도합니다. 라우터, 스위치, WAP을 다시 시작하고, 영향받은 기기를 다시 시작하고, 연결을 끊었다가 다시 연결하고, SSID와 비밀번호를 확인합니다. 그래도 안 되면 진단 정보를 모읍니다.</p>
      ${tbl(['cause', "알아내는 방법", 'solutions'], [
        ["DHCP 서버 다운 또는 풀 고갈", `IP 구성에 로컬 네트워크 밖으로 닿지 못하는 <b>APIPA</b> 주소(169.254.x.x)가 보임`, "DHCP 서버를 다시 시작함. 풀의 범위를 넓힘. 임대 기간을 줄여 주소가 더 빨리 회수되게 함"],
        ["게이트웨이나 마스크가 없거나 틀림", "IP 구성을 네트워크의 설정과 비교함", "올바른 게이트웨이와 마스크를 할당함. DHCP 설정에 네트워크 정보가 들어 있는지 확인함"],
        ["방화벽 규칙이나 제한", `내부와 외부 주소 ${code('ping')}`, "허용 규칙을 폭넓은 거부 규칙 위에 둠. 거부 규칙을 확인함. 방향, 포트, 프로토콜을 확인함. 필요한 아웃바운드 트래픽을 허용함"],
        ["약한 신호 또는 간섭", `무선 신호 분석기: ${M.neg(M.SIGNAL.limit)} dBm 아래이면 WAP이 너무 멀거나 가려진 것이고, 노이즈가 크면 EMI를 뜻함`, "WAP을 옮김. 장애물을 치움. 전자레인지와 블루투스 기기에서 멀리 둠"],
        ["불안정한 전원", `전력 분석기: ${M.POWER.nominal} V 시스템에서 ${M.POWER.lo} V 미만 또는 ${M.POWER.hi} V 초과. 여러 기기에서 잠깐씩 끊기면 공유 회로나 과부하 회로를 의심함`, "기기를 다른 회로로 옮김. UPS를 설치함"]])}
      <p>5초 미만의 짧은 장애는 소프트웨어 경보를 울리지 않으면서도 라우팅 테이블이나 DHCP 임대를 어지럽힐 수 있습니다. 그림의 전원 로그에서는 ${M.POWER.log.length}초 동안 ${M.POWER.lo} V 아래로 떨어진 짧은 순간이 ${M.POWER.dips}번 있습니다.</p>
      <p>마지막으로 <b>확인</b>합니다. 기기가 안정적인 연결을 유지하고 필요에 따라 내부와 외부 자원에 닿는지 봅니다.</p>`,
    cam: { target: [ST.fix + 0.6, 1.0, 0.2], az: -4, el: 28, dist: 58 }, lit: 'fixwifi', look: {}, scene: 'fix',
    fig: "세 가지 결함을 찾아 고치기",
  },
];

const at = (s, k) => M.T(s, k);
const yes = b => (b ? 'yes' : 'no');
export const PLATES = {
  lanrouter: { text: "라우터는 세그먼트들과 인터넷을 연결합니다. 모든 기기의 기본 게이트웨이는 그 기기가 속한 세그먼트에서의 라우터 주소입니다.", facts: () => M.SEGS.map(s => [`gateway, ${s.name.toLowerCase()}`, s.gw]) },
  lanplayers: { text: `선수 세그먼트: 자체 스위치에 유선으로 연결된 게이밍 PC, VLAN ${P.vlan}.`, facts: () => [['network', `${P.net}/${P.p}`], ["행사의 게이밍 PC", E.gaming]] },
  lanstaff: { text: `직원 세그먼트: 유선으로 연결된 서버, 스트리밍 PC, 관리용 PC와 직원용 WAP에 연결된 코치와 심판. VLAN ${S.vlan}.`, facts: () => [['network', `${S.net}/${S.p}`], ['static', `${M.DOC.sv[0]} ${M.DOC.sv[1].split(' ')[0]}`]] },
  languest: { text: "손님 세그먼트: 관중의 휴대폰이 자체 무선 네트워크로 인터넷만 이용함.", facts: () => [['network', `${G.net}/${G.p}`], ["AI의 설계에서", 'missing']] },
  aimiss: { text: "손님 세그먼트가 있어야 할 자리. 프롬프트에 관중이 나오지 않아서 AI의 설계에는 관중의 휴대폰이 갈 곳이 직원 네트워크뿐입니다.", facts: () => [["설계의 세그먼트", `${M.SEGS.length - 1} of ${M.SEGS.length}`], ['missing', "손님용 무선 네트워크"]] },
  topopk: { text: "노드 1에서 노드 4로 가는 패킷. 스타형에서는 항상 스위치를 거치고, 메시형에서는 곧바로 가거나 끊어진 케이블을 돌아서 갑니다.", facts: s => { const t = M.topoAt(at(s, 'topo')); return [['star', t.hub > 0.5 ? "경로 없음" : "스위치 경유"], ['mesh', t.cut > 0.5 ? 'rerouted' : 'direct']]; } },
  lanpk: { text: "네트워크를 가로지르는 트래픽: 선수의 PC에서 라우터를 거쳐 스트리밍 PC로, 손님의 휴대폰에서 곧바로 인터넷으로.", facts: s => { const l = M.lanAt(at(s, 'lan')); return [['now', l.k ? "손님 휴대폰 → 인터넷" : "선수 PC → 스트리밍 PC"], ["라우터를 거침", 'yes']]; } },
  roles: { text: "사용자가 하는 일과 필요한 성능에 맞춰 고른 역할별 기기.", facts: () => M.ROLES.map(([r, d]) => [r, d]) },
  rolesHi: { text: "고성능 유선 기기: 선수는 높은 프레임 속도와 낮은 입력 지연이 필요하고, 관리 업무는 안정적인 접근이 필요합니다.", facts: () => M.ROLES.filter(r => r[5]).map(([r, d]) => [r, `${d}, 유선`]) },
  waps: { text: `WAP에 연결되는 관중의 휴대폰, WAP당 ${M.WAP.mobileLo}대(${M.WAP.mobileLo}–${M.WAP.mobileHi}대 중 낮은 쪽).`, facts: s => [['phones', `${M.countAt(at(s, 'count')).phones} of ${E.phones}`], ["손님용 WAP", M.WAPS_GUEST]] },
  switches: { text: `${M.SW.ports}포트 스위치. 유선 기기와 WAP은 모두 포트를 하나씩 쓰고, 스위치마다 포트 하나는 라우터로 가는 업링크입니다.`, facts: s => [["사용 중인 포트", `${M.countAt(at(s, 'count')).ports} of ${M.PORTS}`], ['switches', M.SWITCHES]] },
  gw: { text: "라우터: 스위치들의 세그먼트를 연결하고 모든 기기의 기본 게이트웨이가 됩니다.", facts: () => [['uplinks', M.SWITCHES]] },
  segA: { text: `세그먼트 ${network(TR.src)}: 스위치 하나에 있는 보내는 쪽과 이웃.`, facts: () => [['sender', `${TR.src}/${TR.p}`], ['neighbor', TR.near]] },
  segB: { text: "다른 세그먼트: 자체 스위치와 자체 범위.", facts: () => [['server', TR.far]] },
  rtable: { text: "라우터와 라우팅 테이블. 목적지 주소를 항목마다 비교하고, 패킷은 일치하는 세그먼트 쪽으로 나갑니다.", facts: () => M.RTABLE.map(([d, p]) => [d, p]) },
  frame: { text: "패킷: 헤더에 출발지와 목적지 IP 주소가 들어 있음.", facts: s => { const r = M.travelAt(at(s, 'travel')); const dst = r.k ? TR.far : TR.near; return [['from', TR.src], ['to', dst], ["같은 네트워크", yes(M.sameNet(TR.src, dst, TR.p))], ["가는 곳", r.k ? `게이트웨이 ${TR.gw}` : "스위치를 거쳐 해당 MAC으로"]]; } },
  vlans: { text: "관리형 스위치 하나와 VLAN에 할당된 포트. 하드웨어는 공유하지만 트래픽은 논리적으로 분리됩니다.", facts: () => M.VLANS.map(v => [`VLAN ${v.id}`, v.name]) },
  vlanframes: { text: "프레임은 자기 VLAN의 포트에만 닿습니다.", facts: s => [["지금의 VLAN", `${M.VLANS[M.segAt(at(s, 'seg')).v].id}`]] },
  physical: { text: "나머지와 떨어져 자체 스위치와 라우터를 쓰는 실습실: 물리적 세그먼트 분리로, 가장 강력한 분리지만 비용이 더 듭니다.", facts: () => [["공유 하드웨어", 'none']] },
  star: { text: "스타형: 모든 노드가 중앙 스위치에 연결됨. 저렴하고 문제 해결이 쉽지만 스위치가 단일 장애 지점입니다.", facts: s => { const t = M.topoAt(at(s, 'topo')); return [['cables', M.STAR_LINKS], ["끊긴 노드", t.hub > 0.5 ? M.TOPO_N : t.cut > 0.5 ? 1 : 0]]; } },
  mesh: { text: "완전 메시형: 모든 노드가 다른 모든 노드와 케이블로 연결됨. 고장이 나도 돌아서 가지만 배선과 관리가 더 필요합니다.", facts: s => { const t = M.topoAt(at(s, 'topo')); return [['cables', M.MESH_LINKS], ["끊어진 케이블", t.hub > 0.5 ? M.MESH_CUT.length : t.cut > 0.5 ? 1 : 0], ["끊긴 노드", 0]]; } },
  dhcpsrv: { text: "라우터의 DHCP 서버: 풀에서 주소를 마스크와 게이트웨이와 함께 임대합니다.", facts: () => [['mask', PL.mask], ['gateway', PL.gw], ['lease', `${PL.lease} h`]] },
  pool: { text: "풀: 임대할 주소 범위. 풀 바깥의 서버는 고정 주소를 씁니다.", facts: s => [['pool', `${PL.first} – ${PL.last}`], ['leased', `${M.dhcpAt(at(s, 'dhcp')).got} of ${PL.size}`], ["고정 서버", PL.static]] },
  leases: { text: "주소를 자동으로 받도록 설정한 호스트. 각각 비어 있는 다음 주소를 임대받습니다.", facts: s => [['hosts', M.dhcpAt(at(s, 'dhcp')).got]] },
  ipcfg: { text: "첫 번째 호스트의 ipconfig: 주소, 마스크, 게이트웨이, MAC을 계획과 비교해 확인합니다.", facts: () => [['IPv4', M.POOL_ADDR[0]], ["Physical Address", M.MAC1]] },
  bits: { text: "세 주소를 비트 단위로. 마스크의 1 부분에서 네트워크 비트를 비교합니다.", facts: () => M.CMP.map((a, i) => [`address ${i + 1}`, a]) },
  maskrow: { text: "서브넷 마스크: 네트워크 비트는 1, 호스트 비트는 0.", facts: s => { const m = M.maskAt(at(s, 'mask')); return [['CIDR', `/${m.p}`], ['mask', M.mask(m.p)], ["1과 2", M.sameNet(M.CMP[0], M.CMP[1], m.p) ? "같은 네트워크" : 'different'], ["1과 3", M.sameNet(M.CMP[0], M.CMP[2], m.p) ? "같은 네트워크" : 'different']]; } },
  console: { text: "스위치의 콘솔 케이블에 연결된 노트북이 CLI에서 비밀번호, IP 주소, 마스크를 설정함.", facts: () => [["스위치 IP", M.SW_IP], ['mask', M.mask(24)]] },
  lanhw: { text: "LAN: 설계 뒤에 순서대로 설정하는 라우터(게이트웨이), 스위치, WAP, 엔드포인트.", facts: s => [['step', M.STEPS[M.buildAt(at(s, 'build')).step]]] },
  ping: { text: "확인: ping이 ICMP 패킷을 보내고 게이트웨이가 응답합니다.", facts: () => [['target', M.GW1]] },
  ssids: { text: "WAP 하나에 SSID 두 개: 내부용과 손님용, 각각 자기 비밀번호와 암호화가 있습니다.", facts: () => M.SSIDS.map(s => [s.name, s.sec]) },
  guestnet: { text: "손님의 휴대폰: 인터넷으로는 나가지만 내부 네트워크에서는 되돌려 보내짐.", facts: s => { const g = M.guestAt(at(s, 'guest')); return [['internet', g.a > 0.9 ? 'reached' : "가는 중"], ["내부 서버", g.bounce > 0.5 ? 'blocked' : '—']]; } },
  internal: { text: "내부 네트워크: 먼저 설정하고, WPA3, WPS 끔.", facts: () => [['SSID', M.SSIDS[0].name]] },
  guestcfg: { text: "손님용 네트워크의 추가 제한.", facts: () => [["기기 최대", M.GUEST.devices], ['hours', M.GUEST.hours], ["캡티브 포털", 'on'], ["내부 접근", 'off']] },
  segs: { text: "세그먼트 셋: 손님, 사용자, 관리자. 각각 자기 범위가 있습니다.", facts: () => [['segments', 3]] },
  intruder: { text: "안 쓰는 포트에 꽂힌 알 수 없는 기기가 약한 규칙을 통해 수평 이동함.", facts: s => [['port', M.threatAt(at(s, 'threat')).ctl > 0.5 ? "닫힘" : "열림(미사용)"]] },
  walls: { text: "세그먼트 사이의 경계. 잘못 설정하면 틈이 생기고, 기본 거부가 그 틈을 막아 필수 서비스만 오갑니다.", facts: s => { const t = M.threatAt(at(s, 'threat')); return [["서브넷 사이", t.ctl > 0.5 ? "기본 거부" : "틈: 약한 규칙"], ["넘나들도록 허용됨", t.ctl > 0.5 ? "인쇄만" : 'anything']]; } },
  grid: { text: `${SB.net}/${SB.p}: ${SB.total} addresses, one tile each. Red: network addresses. Blue: broadcast addresses.`, facts: s => { const k = M.subnetAt(at(s, 'subnet')).k; return k === 0 ? [['addresses', SB.total], ['usable', SB.usable]] : k === 1 ? [['mask', `/${SB.half}`], ['subnets', 2], ["각각 사용 가능", M.usable(32 - SB.half)]] : [['A', `${A.net}/${A.p}: ${M.usable(A.n)} usable for ${A.h}`], ['B', `${B.net}/${B.p}: ${M.usable(B.n)} usable for ${B.h}`]]; } },
  camsw: { text: "스위치: 알려진 호스트 셋과 포트 4의 공격자.", facts: () => M.CAM.legit.map(([p, m]) => [`port ${p}`, m]) },
  cam: { text: `CAM 테이블: MAC 주소 → 포트. 여기서는 항목 ${M.CAM.size}개.`, facts: s => { const m = M.macAt(at(s, 'mac')); return [['entries', `${M.camRows(m).length} of ${M.CAM.size}`], ['state', m.sec > 0.5 ? "포트 4 필터링됨" : m.flood > 0.99 ? "가득 참: 페일오픈" : 'normal']]; } },
  flood: { text: "포트 4에서 오는 프레임. 각각 꾸며 낸 MAC 주소에서 온 것.", facts: () => [["출발 포트", M.CAM.attacker]] },
  perimeter: { text: "경계 방화벽: 인터넷과 내부 네트워크 사이. 첫 번째 방어선이며 모든 트래픽에 폭넓은 규칙을 적용합니다.", facts: () => [["일반적인 유형", "상태 기반 또는 NGFW"]] },
  dmz: { text: "스크린드 서브넷(DMZ): 대외 서비스를 위한 보안 수준이 낮은 영역.", facts: () => [['hosts', "공개 웹 서버"]] },
  internalfw: { text: "내부 방화벽: 민감한 LAN을 격리하고 스크린드 서브넷에서 오는 수평 이동을 막음.", facts: () => [["DMZ에서 LAN으로", 'denied']] },
  hostfw: { text: "호스트 기반 방화벽: 네트워크를 옮겨 다니는 노트북에 설치한 소프트웨어.", facts: () => [['protects', "기기 한 대"]] },
  aclwall: { text: "방화벽이 인바운드 트래픽에 ACL을 적용함.", facts: s => { const a = M.aclAt(at(s, 'acl')), [pr, p] = M.ACL_PK[a.k], r = M.ACL[M.firstMatch(M.ACL, pr, p)]; return [['packet', `${pr} ${p}`], ['result', r[1]]]; } },
  aclrules: { text: "ACL을 위에서 아래로 읽음. 처음 일치한 규칙이 결정합니다.", facts: s => { const a = M.aclAt(at(s, 'acl')), [pr, p, nm] = M.ACL_PK[a.k], r = M.ACL[M.firstMatch(M.ACL, pr, p)]; return [['packet', `${nm}: ${pr} ${p}`], ["처음 일치", `rule ${r[0]}`], ['action', r[1]]]; } },
  aclpk: { text: "인바운드 패킷, 서비스당 하나.", facts: () => M.ACL_PK.map(([pr, p, n]) => [n, `${pr} ${p}`]) },
  fixdhcp: { text: `가득 찬 풀: 다음 호스트는 스스로 APIPA 주소를 정합니다. 풀을 ${M.FIX_POOL.grow}만큼 넓히면 해결됩니다.`, facts: () => [['before', M.APIPA], ['after', M.add(M.POOL.first, M.POOL.size)]] },
  fixwifi: { text: `벽 뒤의 노트북: ${M.neg(M.SIGNAL.far)} dBm, ${M.neg(M.SIGNAL.limit)} 미만. WAP을 옮기면 ${M.neg(M.SIGNAL.moved)} dBm이 됩니다.`, facts: s => { const f = M.fixAt(at(s, 'fix')); return [['signal', `${M.neg(f.k === 1 && f.fix > 0.5 ? M.SIGNAL.moved : M.SIGNAL.far)} dBm`], ["이 값 미만이면 약함", `${M.neg(M.SIGNAL.limit)} dBm`]]; } },
  fixpower: { text: `${M.POWER.nominal} V 회로의 전원 로그, 1초에 한 번 측정. UPS가 안정시켜 줍니다.`, facts: () => [["범위를 벗어난 하락", M.POWER.dips], ['range', `${M.POWER.lo}–${M.POWER.hi} V`]] },
};
function network(a) { return M.network(a, TR.p); }
