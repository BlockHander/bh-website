// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, address and rule comes from model.js. Every organization, address, MAC, name and log
// is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${esc(s)}</code>`;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const rules = (rs, pre0 = "규칙") => rs.map((r, i) => `${pre0} ${i + 1}: ${M.ruleText(r)}`);
const N = M.NET, A = M.ARP, F = M.FLOOD, D = M.DNS, Sm = M.SMURF, W = M.WIFI;
const [PK0, PK1, PK2] = M.NET_PK;
const full = M.macTable(M.RUN.flood * 0.8, false), safe = M.macTable(M.RUN.flood * 0.8, true);
const ai = [M.AI.lo, 50, M.AI.hi].map(th => [th, M.aiCounts(th)]);
const out = M.ANOM.today.map((v, i) => [i, v]).filter(([i]) => M.ANOM_OUT[i]);

export const PAGES = [
  {
    kicker: "3장", title: "네트워크 보안", sub: "네트워크 공격, 이를 막는 통제, 탐지 방법",
    body: `
      <p class="lede">기기 사이를 오가는 데이터는 공격자에게 새로운 틈을 줍니다. 방어하는 쪽은 네트워크를 어떻게 <b>나눌지</b>, <b>방화벽</b>을 어디에 둘지, 무엇을 <b>감시할지</b>를 정합니다.</p>
      <p>그림(가상의 조직)에서 웹 서버는 두 방화벽 사이의 <b>스크린드 서브넷</b>에 있습니다. 방화벽 A는 ${esc(PK0.name)}을(를) 통과시킵니다(${M.pkText(PK0.p)}). ${esc(PK1.name)}은(는) 거부합니다. 그리고 웹 서버가 침해되더라도 방화벽 B가 ${esc(PK2.name)}을(를) 여전히 거부합니다.</p>
      <p>이 단원은 AP Cybersecurity의 3단원 <b>네트워크 보안</b>(수업 약 26차시)입니다. 흔한 네트워크 공격과 그것이 낳는 위험(3.1), 관리적 통제와 무선 보안(3.2), 분리(세그멘테이션)(3.3), 방화벽과 그 규칙(3.4), 자동화 도구와 로그 파일로 네트워크 공격 탐지하기(3.5)를 다룹니다.</p>
      <p>시험은 단원이 아니라 역량별로 배점됩니다. 위험 분석, 위험 완화, 공격 탐지가 각각 25–40%입니다. 세 가지가 모두 여기에 나옵니다. 네트워크 취약점의 위험 판단하기, 방화벽 구성하기, 로그에서 공격 찾기입니다.</p>`,
    cam: { target: [ST.net, 1.0, 0.4], az: -4, el: 34, dist: 60 }, lit: 'dmz', look: {}, scene: 'net',
    fig: "두 방화벽 사이의 스크린드 서브넷",
  },
  {
    kicker: '3.1', title: "ARP 포이즈닝", sub: "로컬 네트워크의 온패스 공격",
    body: `
      <p class="lede">기본 게이트웨이는 <b>주소 결정 프로토콜(ARP)</b>을 사용해 각 IP 주소와 MAC 주소를 짝지은 테이블을 만듭니다. 프레임은 테이블이 가리키는 MAC으로 갑니다.</p>
      <p><b>ARP 포이즈닝(ARP poisoning)</b> 공격에서 공격자는 기본 게이트웨이에 위조된 ARP 패킷을 보냅니다. 이 패킷은 표적의 IP 주소를 공격자의 MAC 주소와 연결해서, 표적에게 가야 할 트래픽을 공격자의 기기가 받게 됩니다. 이렇게 MAC 주소를 속이는 것이 <b>MAC 스푸핑</b>입니다.</p>
      ${pre(["IP 주소      MAC 주소", `${A.gw.ip.padEnd(15)} ${A.gw.mac}`, `${A.target.ip.padEnd(15)} ${A.attacker.mac}`, `${A.attacker.ip.padEnd(15)} ${A.attacker.mac}`], { r: [2, 3] })}
      <p>그림(가상)에서는 위조된 응답 ${A.forged}개가 “${A.target.ip} is-at ${A.attacker.mac}”라고 말합니다. 게이트웨이에서 노트북의 행에는 이제 공격자의 MAC이 들어 있어서, ${A.target.ip}로 가는 프레임이 공격자를 거쳐 우회하고, 공격자는 사본을 보관한 뒤 그대로 전달합니다.</p>
      <p>이것이 <b>온패스 공격(on-path attack)</b>(중간자 공격)입니다. 공격자가 두 당사자 사이의 데이터 흐름 중간에 앉아 양쪽 데이터를 가로채고, 전달하기 전에 복사하거나 변경합니다. 각 당사자는 상대와 직접 통신하고 있다고 생각합니다.</p>
      <p>단서는 테이블에 있습니다. <b>두 IP 주소가 같은 MAC과 짝지어져 있습니다</b>.</p>`,
    cam: { target: [ST.arp, 1.4, 0], az: -4, el: 22, dist: 50 }, lit: 'arpattacker', look: {}, scene: 'arp',
    fig: "위조된 응답이 ARP 테이블을 덮어씀",
  },
  {
    kicker: '3.1', title: "MAC 플러딩", sub: "스위치가 브로드캐스트하도록 강제",
    body: `
      <p class="lede">스위치는 어떤 MAC 주소가 어떤 포트에 있는지 학습하고, 각 프레임을 포트 하나로만 내보냅니다. MAC 주소 테이블의 크기는 정해져 있습니다.</p>
      <p><b>MAC 플러딩(MAC flooding)</b> 공격에서 공격자는 서로 다른 MAC 주소에서 온 것처럼 꾸민 이더넷 프레임을 스위치에 잔뜩 보냅니다. 그림(가상)에서 테이블에는 주소 ${F.cap}개가 들어갑니다. 포트 ${F.port}의 공격자가 지어낸 주소로 프레임 ${F.fakes}개를 보내고, 그 결과 진짜 항목이 밀려납니다(행 ${F.cap}개 중 ${full.rows.filter(r => r.fake).length}개가 가짜).</p>
      <p>스위치는 이제 PC 3이 어디 있는지 모릅니다. PC 1이 PC 3에게 프레임을 보내면 스위치는 브로드캐스트로 돌아가, 프레임이 <b>모든</b> 포트로 나가고 공격자도 사본을 받습니다.</p>
      <p>프레임이 브로드캐스트되면 공격자는 전부 수집할 수 있고, 민감한 정보가 노출될 수 있습니다. 이것이 <b>도청(eavesdropping)</b>(또는 <b>스니핑</b>)입니다. 전송 중인 데이터를 가로채 기록하고 복사하는 것입니다.</p>
      <p>열려 있는 데이터 포트에 물리적으로 연결할 수 있는 공격자는 이런 짓을 하거나, DoS 공격을 하거나, MAC 주소를 위조할 수 있습니다. 스위치에서 <b>포트 보안</b>이 켜져 있지 않다면 그렇습니다(3.3).</p>`,
    cam: { target: [ST.flood, 1.8, 0], az: -6, el: 20, dist: 48 }, lit: 'flooder', look: { ps: 0 }, scene: 'flood',
    fig: "가짜 주소로 가득 찬 MAC 테이블",
  },
  {
    kicker: '3.1', title: "DNS 포이즈닝", sub: "심어 둔 레코드와 가짜 로그인 페이지",
    body: `
      <p class="lede">브라우저는 DNS 서버에 이름의 IP 주소를 묻습니다. 서버가 가진 레코드가 곧 브라우저가 가는 곳입니다.</p>
      <p><b>DNS 포이즈닝(DNS poisoning)</b> 공격에서 공격자는 권한 있는 네임 서버(NS)인 척하며 DNS 서버에 가짜 DNS 레코드를 심습니다. 그 이름을 묻는 브라우저는 자격 증명을 훔치도록 만들어진 악성 웹사이트로 연결됩니다.</p>
      ${pre([`before:  ${D.name}  A  ${D.real}`, `after:   ${D.name}  A  ${D.fake}`], { r: [1] })}
      <p>그림(가상)에서 첫 방문은 ${D.real}의 진짜 사이트에 닿습니다. 그다음 공격자가 ${D.name}이(가) ${D.fake}을(를) 가리키는 레코드를 심습니다. 다음 조회는 가짜 주소를 반환하고, 사용자는 비슷하게 꾸민 페이지에 사용자 이름과 비밀번호를 입력합니다.</p>
      <p>이것이 <b>자격 증명 수집(credential harvesting)</b>입니다. 공격자가 진짜처럼 보이는 가짜 로그인 사이트를 세우면 사용자가 진짜 자격 증명을 입력하고, 공격자는 그것을 가로채 씁니다.</p>
      <p>DNS 포이즈닝은 탐지하기 어렵습니다. 한 가지 징후는 진짜 사이트 쪽에 있습니다. 조직 웹사이트의 트래픽이 달리 설명되지 않게 갑자기 <b>떨어지면</b> 그 조직의 DNS 레코드를 점검해야 한다는 뜻입니다.</p>`,
    cam: { target: [ST.dns - 0.5, 1.4, 0], az: -4, el: 24, dist: 56 }, lit: 'fakesite', look: {}, scene: 'dns',
    fig: "심어 둔 DNS 레코드",
  },
  {
    kicker: '3.1', title: "스머프 공격과 서비스 거부", sub: "요청 하나에, 모든 기기가 응답",
    body: `
      <p class="lede"><b>서비스 거부(DoS)</b> 공격은 시스템이나 자원을 허가된 사용자가 쓸 수 없게 만듭니다. <b>스머프 공격(smurf attack)</b>은 인터넷 제어 메시지 프로토콜(ICMP) 요청으로 이를 시도합니다.</p>
      <p>공격자는 <b>피해자</b>의 주소를 출발지로 담은 ICMP 요청을 네트워크의 <b>브로드캐스트 주소</b>로 보냅니다. 게이트웨이는 각 요청을 네트워크의 모든 기기에 전달하고, 모든 기기가 피해자에게 응답합니다.</p>
      ${pre([`ICMP echo-request  src ${Sm.victim}  dst ${Sm.bcast}`, `ICMP echo-request  src ${Sm.victim}  dst ${Sm.bcast}`, `ICMP echo-request  src ${Sm.victim}  dst ${Sm.bcast}`], { r: [0, 1, 2] })}
      <p>그림(가상)에서 네트워크 ${Sm.net}에는 기기가 ${Sm.hosts}대 있습니다. 공격자의 요청 ${Sm.sent}개 각각이 응답 ${Sm.hosts}개가 되어, 피해자는 ${Sm.sent} × ${Sm.hosts} = ${M.SMURF_REPLIES}개를 받습니다. 기기가 수백 대인 실제 네트워크에서는 이 범람이 정상적인 메시지를 막을 수 있습니다.</p>
      <p>여러 기기가 동시에 같은 표적을 공격하면 <b>분산 서비스 거부(DDoS)</b> 공격입니다.</p>`,
    cam: { target: [ST.smurf + 0.6, 1.0, 0], az: -4, el: 30, dist: 60 }, lit: 'smurfadv', look: {}, scene: 'smurf',
    fig: "스머프 공격이 퍼져 나감",
  },
  {
    kicker: '3.1', title: "공격자가 침입하는 방법", sub: "방화벽, 포트, 신호, 횡적 이동",
    body: `
      <p class="lede">네트워크 취약점은 각각 공격자가 네트워크 통신을 훔치거나, 방해하거나, 파괴할 수 있게 합니다.</p>
      <p><b>방화벽이 없거나 잘못 설정된 경우</b>: 공격자는 악성 트래픽을 보내 네트워크를 범람시키거나(DoS), 내부 구조를 파악하거나, 정상 기기를 위조할 수 있습니다.</p>
      <p><b>횡적 이동(lateral movement)</b>: 기기 하나를 침해한 공격자는 흔히 그 접근 권한으로 근거리 통신망(LAN)의 다른 기기를 침해합니다.</p>
      <p><b>열린 데이터 포트</b>: 포트 보안이 켜져 있지 않으면 스위치 포트에 연결하는 것만으로 LAN에 접근할 수 있습니다. 공격자는 열린 포트에 무선 액세스 포인트를 꽂아 <b>불법 액세스 포인트(rogue access point)</b>를 만들 수도 있습니다. 건물 밖에서도 모든 방화벽을 우회해 LAN에 직접 무선으로 접근할 수 있습니다.</p>
      <p><b>건물 밖으로 나가는 신호</b>: 그림(가상)에서 액세스 포인트는 약 ${W.reach} m까지 닿고, ${M.WIFI_DOUT.toFixed(1)} m 떨어진 외부인이 비콘 프레임(SSID ${c(W.ssid)}, ${W.enc})을 들을 수 있습니다. 그곳에서 공격자는 네트워크에 대해 알아내고, 도청과 암호 공격을 시도하며, 무선 암호화를 깨려고도 할 수 있습니다.</p>
      <p><b>기기와 사용자를 인증하지 않는 네트워크</b>에서는 공격자가 내부에 들어와 공격하기가 더 쉽습니다.</p>`,
    cam: { target: [ST.wifi + 1, 0.6, 0], az: -8, el: 48, dist: 52 }, lit: 'outsider', look: { secure: 0 }, scene: 'wifi',
    fig: "바깥으로 새는 신호와 불법 액세스 포인트",
  },
  {
    kicker: '3.1', title: "네트워크 취약점에서 오는 위험", sub: "높음, 중간, 낮음",
    body: `
      <p class="lede">네트워크 취약점은 공격자가 전송 중인 데이터를 가로채 바꾸거나, DoS 공격을 하거나, 더 민감하거나 중요한 시스템으로 횡적 이동을 하게 할 수 있습니다. 기밀성, 무결성, 가용성에 대한 위험입니다.</p>
      <p>위험은 익스플로잇의 가능성과 그 영향의 심각도를 합친 것입니다. 네트워크 취약점을 악용하려면 흔히 고급 기술 능력과 지식이 필요해서 가능성이 낮아집니다. CED의 세 가지 예는 다음과 같습니다.</p>
      ${tbl(['risk', 'example', 'why'], M.RISKS.map(([lvl, ex, , , why]) => [lvl, ex, why]))}
      <p><b>높은</b> 위험은 공격자가 트래픽을 가로채거나, 정상 기기를 위조하거나, DoS 공격을 해서 쉽게 큰 영향을 줄 수 있습니다. <b>중간</b> 위험은 공격자에게 네트워크의 시스템이나 기기에 대한 정보를 줄 수 있습니다. <b>낮은</b> 위험은 악용하기 어렵고 부정적 영향이 미미할 것입니다.</p>
      <p><b>자동 취약점 스캐너</b>는 네트워크, 기기, 애플리케이션에서 알려진 취약점을 점검해 보고서를 만들며, 보고서에는 흔히 각 취약점의 심각도와 완화 권고가 들어 있습니다.</p>`,
    cam: { target: [ST.risk, 1.8, 0], az: -4, el: 16, dist: 44 }, lit: 'riskhigh', look: {}, scene: 'risk',
    fig: "순위를 매긴 네트워크 취약점 세 가지",
  },
  {
    kicker: '3.2', title: "관리적 통제", sub: "라우터, 스위치, VPN, 무선 정책",
    body: `
      <p class="lede">보안 정책은 한 종류의 네트워크 장비에 대한 <b>최소 구성 표준</b>을 정합니다. 이것들은 관리적 통제입니다.</p>
      ${tbl(['policy', "포함할 수 있는 것"], [
        ["라우터 보안", "로컬 사용자 계정 금지(로그인은 승인된 인증 서버를 통함), Telnet 같은 불필요한 서비스 비활성화, 방화벽 요구(별도 장비일 수 있음)"],
        ["스위치 보안", "로컬 사용자 계정 금지, 포트 보안 요구, MAC 필터링 사용"],
        ['VPN', "어떤 역할이 VPN으로 내부 네트워크에 접근할 수 있는지, 인증 요건(공개 키/개인 키 방식 또는 MFA), 스플릿 터널링 금지"],
        ["무선 보안", "확장 가능 인증 프로토콜(EAP)로 승인된 서버에 인증, 모든 무선 트래픽을 최소 키 길이의 AES로 암호화, 비콘 프레임 비활성화"],
      ])}
      <p><b>가상 사설망(VPN)</b>은 원격 근무 직원의 트래픽을 암호화된 터널로 조직에 전달합니다. <b>스플릿 터널링(split tunneling)</b>(이중 터널링)에서는 노트북의 트래픽 일부가 터널 밖의 인터넷으로 곧장 가는데, 그림 반복 동작의 후반부가 그렇습니다. VPN 정책은 이를 금지합니다.</p>`,
    cam: { target: [ST.vpn, 1.6, 0], az: -4, el: 26, dist: 56 }, lit: 'tunnel', look: {}, scene: 'vpn',
    fig: "VPN 터널과 스플릿 터널",
  },
  {
    kicker: '3.2', title: "무선 보안", sub: "액세스 포인트 구성하기",
    body: `
      <p class="lede">앞에서와 같은 건물에 액세스 포인트를 구성한 모습입니다. 아래 설정은 모두 CED가 꼽은 것들입니다.</p>
      <p><b>비콘 프레임 비활성화.</b> 비콘 브로드캐스트를 끄면 공격자가 네트워크를 찾아 기본 속성을 알아내기가 더 어려워집니다.</p>
      <p><b>방향과 신호 세기를 조절</b>해서 신호가 덮어야 할 공간 밖으로 뻗지 않게 합니다. 그림에서 도달 거리는 ${W.reach} m에서 ${W.cut} m로 줄어 가장 가까운 벽(${M.WIFI_WALL} m 거리) 안쪽에 머물고, ${M.WIFI_DOUT.toFixed(1)} m 떨어진 외부인은 더 이상 신호를 듣지 못합니다.</p>
      <p><b>강력한 암호화를 사용</b>해서 가로챈 무선 프레임을 읽을 수 없게 합니다. WEP, WPS, 최초의 WPA는 알려진 취약점이 있어 안전하지 않고, <b>WPA3</b>가 현재 가장 강력합니다. 그림은 ${W.enc}에서 ${W.strong}(으)로 바뀝니다.</p>
      <p><b>MAC 필터링을 사용</b>해서 허가받지 않은 기기를 네트워크에서 배제하고, 접속할 때 <b>사용자 인증을 요구</b>합니다.</p>`,
    cam: { target: [ST.wifi + 1, 0.6, 0], az: -8, el: 48, dist: 52 }, lit: 'wap', look: { secure: 1 }, scene: 'wifi',
    fig: "안에 머무는 신호",
  },
  {
    kicker: '3.3', title: "네트워크 분리", sub: "서브넷, VLAN, 스크린드 서브넷",
    body: `
      <p class="lede"><b>네트워크 분리(segmentation)</b>는 네트워크를 더 작고 격리된 세그먼트나 하위 네트워크(<b>서브넷</b>)로 나눕니다.</p>
      <p>그림에서 기기 1의 악성코드는 한 번에 한 기기씩 퍼집니다. 단일 구조 네트워크에서는 ${M.SEG.n}대 모두에 닿습니다. ${M.SUBNETS.join(' and ')}(으)로 나누면 자기 서브넷의 ${M.exposed(true)}대에만 닿습니다. 네트워크를 나누면 트래픽이 격리되어 한 서브넷에 대한 공격이 다른 서브넷의 기기에 닿지 못하고, 침해가 일어나도 노출되는 기기가 줄어듭니다.</p>
      <p>세 가지 기법이 있습니다.</p>
      <p><b>서브네팅(subnetting)</b>은 IP 주소 체계를 기준으로 서브넷을 만듭니다.</p>
      <p><b>VLAN</b>: 스위치는 같은 중앙 스위치에 물리적으로 연결된 기기를 논리적으로 분리할 수 있습니다.</p>
      <p><b>스크린드 서브넷</b>(비무장 지대, DMZ)은 방화벽 영역과 규칙으로 만들며, 인터넷 같은 공공 네트워크와 내부 네트워크 사이에 놓입니다. 보통 보안 수준이 더 낮은 영역으로, 이 단원 첫 그림의 웹 서버처럼 조직의 대외 공개 자원이 있습니다.</p>
      <p>세그먼트마다 다른 정책과 통제를 적용해 보안 수준이 더 높은 영역과 더 낮은 영역을 둘 수 있습니다.</p>`,
    cam: { target: [ST.seg + 1, 0.6, 0], az: -4, el: 46, dist: 66 }, lit: 'segmented', look: {}, scene: 'seg',
    fig: "단일 구조 네트워크와 분리된 네트워크에서의 침해",
  },
  {
    kicker: '3.3', title: "포트 보안", sub: "스위치 포트당 주소 수 제한",
    body: `
      <p class="lede">스위치의 포트 보안은 스위치 포트 하나에 할당할 수 있는 주소의 수를 제한해 MAC 플러딩을 막습니다.</p>
      <p>3.1과 같은 스위치에 같은 가짜 프레임 ${F.fakes}개를 보내지만, 이제 포트 보안이 포트당 주소 ${F.maxPerPort}개로 설정되어 있습니다. 포트 ${F.port}은(는) ${F.maxPerPort}개를 학습한 뒤 차단되고, 나머지는 버려집니다.</p>
      ${tbl(['', "사용한 행", "가짜 행", "PC 3을 아직 알고 있는가?"], [
        ["포트 보안 없음", `${full.rows.length} of ${F.cap}`, full.rows.filter(r => r.fake).length, full.rows.some(r => r.nm === 'PC 3') ? 'yes' : "아니요: 프레임이 모든 포트로 퍼짐"],
        [`포트 보안(포트당 ${F.maxPerPort}개)`, `${safe.rows.length} of ${F.cap}`, safe.rows.filter(r => r.fake).length, safe.rows.some(r => r.nm === 'PC 3') ? "예: 한 포트로만 전달됨" : 'no'],
      ])}
      <p>테이블이 가득 차지 않으므로 PC 3에게 가는 PC 1의 프레임은 PC 3의 포트로만 갑니다. 스위치 보안 정책(3.2)은 모든 스위치에 포트 보안을 요구할 수 있습니다.</p>`,
    cam: { target: [ST.flood, 1.8, 0], az: -6, el: 20, dist: 48 }, lit: 'switch', look: { ps: 1 }, scene: 'flood',
    fig: "포트 보안이 플러딩하는 포트를 차단함",
  },
  {
    kicker: '3.4', title: "방화벽의 종류", sub: "상태 비저장, 상태 저장, 차세대",
    body: `
      <p class="lede"><b>방화벽(firewall)</b>은 네트워크로 들어오거나 나가는 트래픽을 허용하거나 거부합니다. 독립된 장치에 설치하거나 라우터 같은 다른 장치에 내장된 소프트웨어입니다.</p>
      <p><b>상태 비저장(stateless)</b> 방화벽은 패킷 헤더에 든 내용, 즉 IP 주소, 포트, 프로토콜로 거릅니다.</p>
      <p><b>상태 저장(stateful)</b> 방화벽(동적 패킷 필터링)은 통과하는 <b>연결의 상태</b>도 추적하므로 연결과 관련된 규칙으로 거를 수 있어, 들어오고 나가는 것을 더 세밀하게 통제합니다.</p>
      <p><b>차세대 방화벽(NGFW)</b>은 둘 다 하고 침입 방지, 심층 패킷 검사, 애플리케이션 유형별 필터링 같은 고급 기능을 더합니다.</p>
      ${tbl(["패킷(가상)", ...M.FW_TYPES.map(t => t[0])], M.FW_PKS.map(p => [esc(p.name), ...M.FW_TYPES.map((_, i) => (M.fwPass(i, p) ? 'passes' : "<b>폐기됨</b>"))]))}
      <p>그림의 모든 패킷은 규칙이 허용하는 헤더를 갖고 있습니다. 위조된 응답이 어떤 연결에도 속하지 않는다는 것을 알아차리는 것은 상태 저장 방화벽과 NGFW뿐이고, 허용된 세션 안을 들여다보는 것은 NGFW뿐입니다.</p>`,
    cam: { target: [ST.fw + 0.4, 0.8, 0], az: -4, el: 34, dist: 52 }, lit: 'ngfw', look: {}, scene: 'fw',
    fig: "방화벽 세 종류, 패킷 세 개",
  },
  {
    kicker: '3.4', title: "접근 통제 목록", sub: "순서대로 확인하며, 처음 일치하는 규칙이 결정",
    body: `
      <p class="lede">네트워크 관리자는 방화벽이 들어오고 나가는 트래픽을 허용하거나 거부할 때 쓰는 규칙인 <b>접근 통제 목록(ACL)</b>을 작성합니다.</p>
      <p>일반적인 규칙은 <b>방향</b>(인바운드 또는 아웃바운드), <b>기준</b>(IP 주소, 논리 포트, 서비스, 애플리케이션), <b>동작</b>(허용 또는 거부)을 명시합니다. 규칙은 <b>순서대로 확인</b>하며 처음 일치하는 규칙이 실행됩니다.</p>
      ${pre(rules(M.ACL))}
      ${tbl(["인바운드 패킷", "처음 일치", 'result'], M.ACL_PK.map((p, i) => [M.pkText(p), `rule ${M.ACL_HIT[i] + 1}`, M.ACL[M.ACL_HIT[i]].act]))}
      <p>${M.ACL_PK[1].from}은(는) 규칙 2가 허용하는 포트 443을 원하지만, 규칙 1이 먼저 일치합니다. 그 블록 ${M.ACL[0].from} 전체가 거부됩니다. 마지막 규칙은 앞선 규칙이 허용하지 않은 것을 모두 거부합니다.</p>`,
    cam: { target: [ST.acl, 2.0, 0], az: -4, el: 16, dist: 50 }, lit: 'acltable', look: {}, scene: 'acl',
    fig: "위에서부터 읽는 ACL",
  },
  {
    kicker: '3.4', title: "규칙 순서", sub: "같은 규칙, 다른 결과",
    body: `
      <p class="lede">규칙은 순서대로 적용되므로, 규칙 집합의 순서를 바꾸면 어떤 트래픽이 허용되거나 거부되는지가 달라질 수 있습니다.</p>
      <p>CED의 예는 SSH를 허용하고 나머지 인바운드 TCP를 거부합니다.</p>
      ${pre(rules(M.ORDER[0]))}
      <p>순서를 뒤집으면 거부 규칙이 먼저 일치해 SSH를 포함한 <b>모든</b> 인바운드 TCP를 차단합니다.</p>
      ${pre(rules(M.ORDER[1]))}
      ${tbl(['packet', "CED의 순서", 'reversed'], M.ORDER_PK.map(p => [M.pkText(p), M.decide(M.ORDER[0], p), M.decide(M.ORDER[1], p)]))}
      <p>여기서 나오는 경험 법칙은 이렇습니다. 구체적인 예외는 그 예외가 적용되는 넓은 규칙보다 위에 두고, 규칙을 추가할 때마다 필터링 우선순위의 선후를 신중히 생각합니다.</p>`,
    cam: { target: [ST.order + 0.4, 2.2, 0], az: -4, el: 16, dist: 62 }, lit: 'order2', look: {}, scene: 'order',
    fig: "규칙 두 개, 순서 두 가지",
  },
  {
    kicker: '3.4', title: "방화벽 배치와 구성", sub: "모든 세그먼트와 모든 진입로마다 방화벽 하나씩",
    body: `
      <p class="lede">네트워크의 각 세그먼트에는 그곳을 드나드는 데이터를 통제하는 방화벽이 있어야 하며, 내부 네트워크와 공용 인터넷 사이의 모든 진입점과 진출점에도 있어야 합니다.</p>
      <p>세그먼트는 그 안의 데이터와 서비스에 따라 서로 다른 보안이 필요할 수 있으므로, 각 방화벽의 보안 수준은 독립적으로 설정합니다. 요구 사항은 어떤 출발지에서 오거나 어떤 목적지로 가는 어떤 트래픽을 허용하거나 거부할지를 정하고, 규칙은 출발지 또는 목적지의 포트나 IP 주소, 서비스, 프로토콜, 애플리케이션으로 거릅니다.</p>
      <p><b>방화벽 A</b>(가상의 요구 사항: 외부인은 HTTPS로 웹 서버에 접근할 수 있고, 그 밖에는 없음)</p>
      ${pre(rules(M.FW_A))}
      <p><b>방화벽 B</b>(내부 네트워크 ${N.lan}의 기기만 파일 서버 ${N.file}에 접근할 수 있음)</p>
      ${pre(rules(M.FW_B))}
      ${tbl(['packet', "결정한 규칙", 'result'], M.NET_PK.map(k => [esc(k.name), `방화벽 ${k.fw}, 규칙 ${k.rule + 1}`, k.verdict]))}
      <p>CED의 예도 같은 방식으로 읽습니다. “Allow inbound TCP port 22 from ALL”은 어디서든 오는 SSH를 들여보내고, “Deny inbound TCP port 80 from 192.168.1.0/24”는 192.168.1.0부터 192.168.1.255까지의 웹 트래픽을 차단합니다.</p>`,
    cam: { target: [ST.net, 1.0, 0.4], az: -4, el: 46, dist: 62 }, lit: 'fwB', look: {}, scene: 'net',
    fig: "독립적으로 설정한 방화벽 두 개",
  },
  {
    kicker: '3.5', title: "자동 탐지 도구", sub: "NIDS, NIPS, SIEM",
    body: `
      <p class="lede">자동 탐지 도구는 네트워크와 그 기기(스위치와 라우터, 서버, 방화벽, 사용자 컴퓨터)에서 수집한 데이터를 분석하며, 이 데이터는 흔히 <b>로그 파일</b>에 모입니다.</p>
      <p><b>네트워크 침입 탐지 시스템(NIDS)</b>은 그 데이터를 분석해 네트워크에서 악의적 활동이 일어나는지 판단합니다. 공격을 탐지하면 <b>경보를 생성</b>합니다. 그림에서 NIDS는 트래픽의 사본을 지켜보고, 악성 패킷은 경보를 울리지만 그래도 서버에 닿습니다.</p>
      <p><b>네트워크 침입 방지 시스템(NIPS)</b>은 같은 분석을 하고 공격을 <b>완화하거나 중단</b>시킬 수도 있습니다. 포트 닫기, 특정 IP나 MAC 주소 차단, 특정 프로토콜 거부가 그것입니다. 그림에서는 경로 한가운데에 놓여 패킷을 막습니다.</p>
      <p><b>보안 정보 및 이벤트 관리(SIEM)</b> 시스템은 여러 출처(방화벽, NIDS/NIPS, 기기 로그, 애플리케이션 로그)의 데이터를 수집하고 분석해 공격을 가리킬 수 있는 패턴을 찾아 경보를 올립니다. 보안 분석가는 각 경보를 조사해 진짜 위협인지 판단하고, 표준 운영 절차에 따라 해결하거나 상급자에게 넘깁니다.</p>`,
    cam: { target: [ST.ids + 0.8, 0.8, 0], az: -4, el: 34, dist: 62 }, lit: 'nips', look: {}, scene: 'ids',
    fig: "NIDS는 경보를 울리고, NIPS는 차단합니다",
  },
  {
    kicker: '3.5', title: "위협 탐지에 쓰이는 AI", sub: "가능성과 임계값",
    body: `
      <p class="lede">컴퓨터는 사용자가 하는 모든 행동을 기록하고, 방화벽, IDS, IPS 같은 센서는 자신을 지나는 모든 트래픽을 기록합니다. 중간 규모 조직은 하루에 수백만, 심지어 수천만 개의 데이터 포인트를 기록합니다. 어떤 사람 팀도 분석할 수 있는 양을 넘습니다.</p>
      <p>위협 탐지 팀은 대량의 데이터를 분석해 패턴을 악의적이거나 정상으로 분류하는 AI 알고리즘을 만듭니다. 이 모델은 <b>확률적</b>이라서, 어떤 것이 악의적일 가능성을 백분율로 보고합니다.</p>
      <p>조직마다 경보를 일으키는 가능성의 <b>임계값</b>을 스스로 정합니다. 그림(가상: 이벤트 ${M.AI.benign.length + M.AI.bad.length}건, 그중 공격 ${M.AI.bad.length}건)에서 임계값은 ${M.AI.lo}%에서 ${M.AI.hi}%까지 훑으며 움직입니다.</p>
      ${tbl(['threshold', 'alerts', "오탐 경보", "놓친 공격"], ai.map(([th, k]) => [`${th}%`, k.alerts, k.falseAlerts, k.missed]))}
      <p>임계값을 <b>너무 높게</b> 잡으면 진짜 공격이 탐지되지 않고, <b>너무 낮게</b> 잡으면 보안 팀이 오탐 경보에 파묻힙니다.</p>`,
    cam: { target: [ST.ai + 0.4, 1.9, 0], az: -2, el: 8, dist: 46 }, lit: 'threshold', look: {}, scene: 'ai',
    fig: "임계값을 훑으며 본 점수",
  },
  {
    kicker: '3.5', title: "시그니처, 이상 징후, 하이브리드", sub: "탐지 방법을 고르고 영향을 따져 보기",
    body: `
      <p class="lede"><b>시그니처 기반</b> 탐지는 데이터를 <b>시그니처</b>라고 하는 알려진 침해 지표(IoC) 데이터베이스와 비교합니다. <b>이상 징후 기반</b> 탐지는 데이터를 침해되지 않은 시스템에서 기록한 <b>기준선</b>과 비교해, 허용 범위를 벗어난 데이터 유형이나 양에 경보를 울립니다.</p>
      <p>그림에서 시그니처 검사기는 알려진 공격(${M.SIG.pks[1][0]}은(는) 데이터베이스에 있음)은 잡지만 새로운 공격은 놓칩니다. 아직 시그니처가 없기 때문입니다. 이상 징후 차트(가상, 기준선 ±${M.ANOM.tol * 100}%)는 ${list(out.map(([i]) => i + 1))}시간대를 표시하며, 기준선 ${list(out.map(([i]) => M.ANOM.base[i]))}에 비해 ${list(out.map(([, v]) => v))}입니다.</p>
      <p>CED의 기준에 따라 방법을 고르면 다음과 같습니다.</p>
      ${tbl(['criterion', "시사하는 방법"], [
        ["트래픽량이 많음", "시그니처: 더 효율적이고 더 빠르게 실행됨"],
        ["일관된 트래픽 패턴", "이상 징후: 이에 의존함"],
        ["민감하거나 중요한 데이터 또는 서비스", "하이브리드: 두 방법을 결합"],
        ["새로운 공격 가능성이 높음", "이상 징후(시그니처는 새로운 공격을 탐지할 수 없음), 하이브리드 비용이 너무 클 때"],
      ])}
      <p>영향을 따져 보면, <b>속도</b>는 시그니처가 더 빨라서 대응도 더 빠릅니다. <b>비용</b>은 이상 징후가 더 비싼 하드웨어를 필요로 하고, 하이브리드가 가장 비쌉니다. <b>오탐(false positive)</b>은 시그니처가 거의 없고, 이상 징후와 하이브리드는 더 많아서 시간을 낭비하고 대응자가 조사하기도 전에 경보가 거짓이라고 단정하는 <b>경보 피로(alert fatigue)</b>로 이어집니다. <b>미탐(false negative)</b>은 시그니처 시스템이 우회하기 더 쉽고, 놓친 공격은 손실, 피해, 중단, 파괴로 이어질 수 있습니다. 시그니처 데이터베이스는 최신 IoC로 계속 업데이트해야 합니다.</p>`,
    cam: { target: [ST.sig - 0.5, 2.0, 0], az: -2, el: 14, dist: 66 }, lit: 'sigdb', look: {}, scene: 'sig',
    fig: "알려진 공격은 탐지, 새로운 공격은 놓침",
  },
  {
    kicker: '3.5', title: "로그 속 지표", sub: "각 네트워크 공격이 남기는 흔적",
    body: `
      <p class="lede">네트워크 IoC는 네트워크 트래픽, 흔히 패킷 캡처 파일의 출발지와 목적지 IP 주소, 포트, 프로토콜에 나타납니다.</p>
      ${pre(M.LOG.map(([t, l], i) => `${String(i + 1).padStart(2)}  ${t}  ${l}`), { r: M.IOC.flatMap(([ls]) => ls) })}
      ${tbl(['lines', 'indicator'], M.IOC.map(([ls, what]) => [ls.map(i => i + 1).join(', '), esc(what)]))}
      <p>CED의 네트워크 IoC는 다음과 같습니다. 알려진 악성 IP 주소로의 연결, <b>무단 네트워크 스캔</b>(${M.IOC[0][0].map(i => i + 1).join(', ')}번째 줄: 한 출발지가 몇 초 만에 포트 ${M.SCAN_PORTS.join(', ')}), 트래픽의 비정상적인 급증이나 둔화, <b>포트와 애플리케이션이 맞지 않는 트래픽</b>.</p>
      ${tbl(['attack', "탐지 방법"], [
        ["이블 트윈", "의심스럽거나 지역의 정상 SSID와 비슷해 보이는 SSID를 정기적으로 검색, 신호 삼각 측량으로 액세스 포인트를 찾아 비활성화"],
        ['jamming', "한 물리적 공간의 어떤 무선 기기도 연결할 수 없음, 무선 대역의 전자기(EM) 잡음을 검색"],
        ["ARP 포이즈닝", "비정상적인 ARP 메시지, 특히 중복된 MAC 주소, 기본 게이트웨이의 ARP 테이블 확인"],
        ["MAC 플러딩", "서로 다른 MAC 주소를 가진 이더넷 프레임의 예상치 못한 급증, 스위치의 MAC 테이블 확인"],
        ["DNS 포이즈닝", "탐지하기 어려움, 웹사이트 트래픽이 갑자기 이유 없이 떨어지면 DNS 레코드를 점검"],
        ['smurf', "브로드캐스트 주소로 보내는 ICMP 요청의 갑작스러운 증가"],
      ])}`,
    cam: { target: [ST.log - 0.6, 2.4, 0], az: -2, el: 6, dist: 56 }, lit: 'netlog', look: {}, scene: 'log',
    fig: "네트워크 로그, 지표별로",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  inet: { text: "공용 인터넷: 고객도 공격자도 있습니다(가상의 주소).", facts: () => [['customer', N.customer], ['adversary', N.attacker]] },
  fwA: { text: "인터넷과 스크린드 서브넷 사이의 방화벽 A: 웹 서버로 가는 HTTPS만 들어옵니다.", facts: () => rules(M.FW_A).map((r, i) => [`rule ${i + 1}`, esc(r.replace(/^Rule \d+: /, ''))]) },
  dmz: { text: "스크린드 서브넷(DMZ): 방화벽 뒤에 있지만 여전히 외부에서 접근할 수 있습니다. 내부 네트워크와 떨어져 대외 공개 웹 서버가 있습니다.", facts: () => [["웹 서버", N.web], ['zone', "보안 수준 낮음"]] },
  fwB: { text: "LAN 앞의 방화벽 B: 더 엄격합니다. LAN 밖에서 시작된 것은 스크린드 서브넷에서 온 것이라도 파일 서버에 닿지 못합니다.", facts: () => rules(M.FW_B).map((r, i) => [`rule ${i + 1}`, esc(r.replace(/^Rule \d+: /, ''))]) },
  lan: { text: "내부 LAN: 직원 컴퓨터와 민감한 기록이 든 파일 서버.", facts: () => [['network', N.lan], ["파일 서버", N.file]] },
  netpk: { text: "각 패킷은 만나는 방화벽마다 검사되며, 처음 일치하는 규칙이 결정합니다.", facts: s => { const k = M.NET_PK[M.netAt(at(s, 'net')).k]; return [['packet', esc(k.name)], ['result', `방화벽 ${k.fw}의 규칙 ${k.rule + 1}에서 ${k.verdict}`]]; } },
  gateway: { text: "기본 게이트웨이와 ARP 테이블: 각 IP 주소가 MAC 주소와 짝지어져 있습니다.", facts: s => [["노트북의 행", M.arpMac(at(s, 'arp'))]] },
  arplan: { text: "LAN: 스위치가 게이트웨이, 노트북, 공격자의 기기를 연결합니다.", facts: () => [['laptop', `${A.target.ip} · ${A.target.mac}`]] },
  arpattacker: { text: "공격자가 노트북의 IP를 자신의 MAC과 연결하는 위조 ARP 응답을 보내고(MAC 스푸핑), 프레임을 복사한 뒤 그대로 전달합니다: 온패스 공격.", facts: s => [['adversary', `${A.attacker.ip} · ${A.attacker.mac}`], ["보관한 사본", M.arpCopied(at(s, 'arp'))]] },
  arpframes: { text: "노트북으로 가는 프레임. 각 프레임은 떠나는 시점에 게이트웨이 테이블이 가리키는 MAC으로 갑니다.", facts: s => [["테이블이 가리키는 곳", M.arpMac(at(s, 'arp'))]] },
  switch: { text: `스위치와 MAC 주소 테이블(이 그림에서는 ${F.cap}행). 포트 보안이 있으면 포트는 주소를 최대 ${F.maxPerPort}개까지 학습한 뒤 차단됩니다.`, facts: s => { const t = M.macTable(at(s, 'flood'), false); return [["사용한 행", `${t.rows.length} of ${F.cap}`], ["가짜 행", t.rows.filter(r => r.fake).length]]; } },
  floodpcs: { text: "정상 기기 세 대, 각각 자기 포트에 연결되어 있습니다.", facts: () => F.legit.map(([nm, mac, p]) => [`${nm} · 포트 ${p}`, mac]) },
  flooder: { text: `포트 ${F.port}의 공격자: 프레임을 계속 보내며, 각각 지어낸 다른 MAC 주소에서 온 것처럼 꾸밉니다.`, facts: s => [["보낸 가짜 프레임", M.macTable(at(s, 'flood'), false).sent]] },
  floodframe: { text: "PC 3에게 가는 PC 1의 프레임: 스위치가 PC 3의 위치를 알면 포트 하나로, 모르면 모든 포트로 나갑니다.", facts: () => [["포트 보안 없음", 'broadcast'], ["포트 보안 있음", "PC 3에게만"]] },
  browser: { text: "사용자의 노트북이 DNS 서버에 이름의 주소를 묻고, 돌아온 곳이 어디든 방문합니다.", facts: () => [['name', D.name]] },
  resolver: { text: "DNS 서버는 캐시된 레코드로 답합니다.", facts: s => [['record', M.dnsAt(at(s, 'dns')).poisoned ? D.fake : D.real]] },
  realsite: { text: "진짜 사이트. 포이즈닝 후 트래픽이 떨어집니다: DNS 레코드를 점검하라는 신호입니다.", facts: () => [['address', D.real]] },
  fakesite: { text: "비슷하게 꾸민 사이트: 사용자가 입력하는 자격 증명을 가로채는 가짜 로그인 페이지(자격 증명 수집).", facts: () => [['address', D.fake]] },
  dnsadv: { text: "공격자가 권한 있는 네임 서버인 척하며 가짜 레코드를 심습니다.", facts: () => [['planted', `${D.name} → ${D.fake}`]] },
  smurfadv: { text: "공격자가 피해자의 주소를 출발지로 한 ICMP 요청을 브로드캐스트 주소로 보냅니다.", facts: () => [['requests', Sm.sent], ['to', Sm.bcast]] },
  smurfgw: { text: "게이트웨이는 브로드캐스트 주소로 온 각 요청을 네트워크의 모든 기기에 전달합니다.", facts: () => [['devices', Sm.hosts]] },
  smurflan: { text: "모든 기기가 요청에 답하며, 요청이 온 주소, 즉 피해자에게 보냅니다.", facts: () => [['network', Sm.net]] },
  victim: { text: "피해자는 요청한 적 없는 응답을 받으며, 그 양은 정상적인 메시지를 막을 만큼 많습니다: 서비스 거부.", facts: s => [['replies', `${M.smurfAt(at(s, 'smurf')).replies} of ${M.SMURF_REPLIES}`]] },
  building: { text: "무선 네트워크가 덮도록 의도된 물리적 공간.", facts: () => [["액세스 포인트에서 가장 가까운 벽", `${M.WIFI_WALL} m`]] },
  wap: { text: "무선 액세스 포인트. 구성됨: 비콘 프레임 끔, 출력 낮춤, WPA3, MAC 필터링과 인증.", facts: () => [["이전 도달 거리", `${W.reach} m`], ["이후 도달 거리", `${W.cut} m`]] },
  outsider: { text: "건물 밖의 공격자가 비콘 프레임(SSID와 암호화 프로토콜)을 포착합니다.", facts: () => [['distance', `${M.WIFI_DOUT.toFixed(1)} m`], ["이전에는 들림", M.hearsOutside(false) ? 'yes' : 'no'], ["이후에는 들림", M.hearsOutside(true) ? 'yes' : 'no']] },
  rogue: { text: "열린 네트워크 포트에 꽂은 불법 액세스 포인트: 방화벽을 우회하는 LAN 무선 접근.", facts: () => [['defense', "포트 보안, MAC 필터링"]] },
  riskhigh: { text: M.RISKS[0][1] + '.', facts: () => [['risk', 'high'], ['why', M.RISKS[0][4]]] },
  riskmod: { text: M.RISKS[1][1] + '.', facts: () => [['risk', 'moderate'], ['why', M.RISKS[1][4]]] },
  risklow: { text: M.RISKS[2][1] + '.', facts: () => [['risk', 'low'], ['why', M.RISKS[2][4]]] },
  remote: { text: "원격 근무 직원의 노트북, 조직이 통제하지 않는 네트워크 위에 있습니다.", facts: () => [['authentication', "MFA 또는 키 쌍"]] },
  vinet: { text: "노트북과 사무실 사이의 공용 인터넷.", facts: () => [["터널 밖의 트래픽", 'unprotected']] },
  tunnel: { text: "VPN 터널: 노트북의 트래픽이 암호화되어 사무실의 VPN 게이트웨이로 갑니다.", facts: () => [['gateway', M.VPN.office]] },
  office: { text: "사무실 네트워크: VPN 게이트웨이를 통해서만 접근합니다.", facts: () => [['gateway', M.VPN.office]] },
  splitsite: { text: "공개 웹사이트. 스플릿 터널링을 쓰면 노트북이 터널 밖에서 직접 접속합니다.", facts: s => [["스플릿 터널링", M.vpnAt(at(s, 'vpn')).split > 0.5 ? "켜짐(금지됨)" : 'off']] },
  vpnpolicy: { text: "VPN 정책: 누가 VPN을 쓸 수 있는지, 어떻게 인증하는지, 그리고 스플릿 터널링 금지.", facts: () => [['kind', "관리적 통제"]] },
  flat: { text: "단일 구조 네트워크: 모든 기기가 다른 모든 기기에서 접근 가능합니다.", facts: s => [['infected', `${M.infectedAt(at(s, 'seg'), false)} of ${M.SEG.n}`]] },
  segmented: { text: "같은 기기를 서브넷 두 개로 나누고 사이에 방화벽을 둔 모습: 침해는 한 곳에 머뭅니다.", facts: s => [['infected', `${M.infectedAt(at(s, 'seg'), true)} of ${M.SEG.n}`], ['subnets', M.SUBNETS.join(', ')]] },
  fwpk: { text: "같은 패킷을 세 방화벽 모두에 보냅니다.", facts: s => { const p = M.FW_PKS[M.fwAt(at(s, 'fw')).k]; return [['packet', esc(p.name)], ["헤더 허용됨", p.header ? 'yes' : 'no'], ["연결에 속함", p.state ? 'yes' : 'no'], ["내용 이상 없음", p.clean ? 'yes' : 'no']]; } },
  stateless: { text: "상태 비저장 방화벽: 패킷 헤더(IP 주소, 포트, 프로토콜)로 거릅니다.", facts: () => [["살펴보는 것", M.FW_TYPES[0][1]]] },
  stateful: { text: "상태 저장 방화벽(동적 패킷 필터링): 각 연결의 상태도 추적합니다.", facts: () => [["살펴보는 것", M.FW_TYPES[1][1]]] },
  ngfw: { text: "차세대 방화벽: 상태 비저장과 상태 저장 필터링에 침입 방지, 심층 패킷 검사, 애플리케이션별 필터링을 더했습니다.", facts: () => [["살펴보는 것", M.FW_TYPES[2][1]]] },
  acltable: { text: "위에서부터 확인하는 ACL. 처음 일치하는 규칙이 실행되고, 마지막 규칙은 나머지를 모두 거부합니다.", facts: s => { const a = M.aclAt(at(s, 'acl')); return [['packet', M.pkText(M.ACL_PK[a.k])], ["처음 일치", `규칙 ${a.hit + 1}: ${M.ACL[a.hit].act}`]]; } },
  aclwall: { text: "웹 서버 앞의 방화벽.", facts: () => [['rules', M.ACL.length]] },
  aclpk: { text: "인바운드 패킷, 한 번에 하나씩.", facts: s => [['packet', M.pkText(M.ACL_PK[M.aclAt(at(s, 'acl')).k])]] },
  order1: { text: "CED의 순서: SSH를 허용한 뒤 나머지 인바운드 TCP를 거부합니다.", facts: () => M.ORDER_PK.map(p => [M.pkText(p), M.decide(M.ORDER[0], p)]) },
  order2: { text: "뒤집은 순서: 거부 규칙이 SSH를 포함한 모든 TCP 패킷과 먼저 일치합니다.", facts: () => M.ORDER_PK.map(p => [M.pkText(p), M.decide(M.ORDER[1], p)]) },
  nids: { text: "NIDS는 트래픽 사본을 분석해 경보를 생성합니다. 공격을 막지는 않습니다.", facts: () => [['response', 'alert']] },
  nips: { text: "NIPS는 경로 한가운데에 놓여 포트를 닫거나, IP나 MAC 주소를 차단하거나, 프로토콜을 거부할 수 있습니다.", facts: () => [['response', 'block']] },
  siem: { text: "SIEM은 여러 출처의 데이터를 수집하고 분석해 공격 패턴을 찾으며, 분석가가 그 경보를 조사합니다.", facts: () => [['sources', M.LOG_SOURCES.join(', ')]] },
  aiplot: { text: "AI 모델이 점수를 매긴 이벤트: 각 이벤트가 악의적일 가능성(가상).", facts: () => [["정상 이벤트", M.AI.benign.length], ['attacks', M.AI.bad.length]] },
  threshold: { text: "경보 임계값: 이 값 이상의 점수를 받은 이벤트가 경보를 일으킵니다.", facts: s => { const th = M.aiThreshold(at(s, 'ai')), k = M.aiCounts(th); return [['threshold', `${Math.round(th)}%`], ["오탐 경보", k.falseAlerts], ["놓친 공격", k.missed]]; } },
  sigdb: { text: "시그니처 기반 탐지: 빠르고 오탐이 거의 없지만, 새로운 공격은 시그니처가 추가되기 전까지 보지 못합니다.", facts: () => [['signatures', M.SIG.db.join(', ')]] },
  anomaly: { text: `이상 징후 기반 탐지: 깨끗한 시스템에서 기록한 기준선과 트래픽을 ±${M.ANOM.tol * 100}% 허용 범위로 비교합니다.`, facts: () => [["범위를 벗어난 시간", out.map(([i]) => i + 1).join(', ')]] },
  netlog: { text: "네트워크 로그(가상). 빨간 줄 묶음 하나가 지표 하나입니다.", facts: s => [['indicator', esc(M.IOC[M.logAt(at(s, 'log')).k][1])]] },
};
