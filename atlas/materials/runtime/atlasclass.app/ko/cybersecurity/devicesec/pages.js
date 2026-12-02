// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and every digest comes from model.js. Every person, password, device, address and log
// is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${esc(s)}</code>`;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const n0 = v => v.toLocaleString('en-US');
const [T0a, T0b] = M.TRY0;
const D5 = M.DIG5, h5 = M.HASH_BITS;
const rule = r => `${String(r[0]).padEnd(5)} ${String(r[1]).padEnd(3)} ${String(r[2]).padEnd(3)} port ${String(r[3]).padEnd(3)} ${String(r[4]).padEnd(11)} # ${r[5]}`;
const pk = p => `${p[0]} ${p[1]} port ${p[2]} ${p[0] === 'IN' ? 'from' : 'to'} ${p[3]}`;
const ip = k => M.IP18.find(r => r.kind === k);
const [BF, SP, CS, UN] = ["온라인 추측(무차별 대입)", "패스워드 스프레잉", "크리덴셜 스터핑", "비정상적인 로그인"].map(ip);
const lineNo = e => M.LOG18.indexOf(e) + 1;
const linesOf = r => M.LOG18.filter(e => e.ip === r.ip).map(lineNo);
const span = a => `${a[0]}–${a[a.length - 1]}`;
const setRows = M.SETS.map(([nm, n]) => [nm, n, M.sci(n ** M.LEN12), M.human(M.secs(n ** M.LEN12))]);
const lenRows = M.LENS12.map(L => [L, M.sci(94 ** L), M.human(M.secs(94 ** L))]);
const fwRows = M.PKTS15.map((p, i) => [pk(p), `rule ${M.FW15[i] + 1}`, M.RULES15[M.FW15[i]][0]]);

export const PAGES = [
  {
    kicker: "4장", title: "기기 보안", sub: "악성코드, 해시, 인증, 로그",
    body: `
      <p class="lede">기기는 당신의 비밀번호를 알 필요가 없습니다. 비밀번호가 <b>해시</b>하면 무엇이 되는지만 알면 됩니다.</p>
      <p>그림(가상의 사용자들)에서 ${T0a.u}이(가) 비밀번호를 입력합니다. 기기는 이를 해시 함수에 통과시키고 결과를 그 사용자의 저장된 해시와 비교합니다. ${c(M.short(T0a.h))}. 둘이 일치하면 기기가 잠금 해제됩니다.</p>
      <p>그다음 누군가 글자 하나가 다른 “${esc(T0b.p)}”를 시도합니다. 그 해시 ${c(M.short(T0b.h))}은(는) 원래 해시와 전혀 닮지 않아서 로그인이 실패합니다.</p>
      <p>이 단원은 AP Cybersecurity의 4단원 <b>기기 보안</b>(수업 약 23차시)입니다. 기기의 종류와 기기를 공격하는 악성코드(4.1), 기기가 사용자를 인증하는 방법과 공격자가 비밀번호를 공격하는 방법(4.2), 기기를 보호하는 방법(4.3), 로그에서 기기에 대한 공격을 탐지하는 방법(4.4)을 다룹니다.</p>
      <p>시험은 단원이 아니라 역량별로 배점됩니다. 위험 분석, 위험 완화, 공격 탐지가 각각 25–40%입니다. 서술형 문항인 기기 보안 분석은 이 단원의 정책, 로그, 방화벽 규칙을 활용합니다.</p>`,
    cam: { target: [ST.login + 0.6, 1.4, 0], az: -6, el: 18, dist: 40 }, lit: 'hasher0', look: {}, scene: 'login',
    fig: "해시로 확인하는 로그인",
  },
  {
    kicker: '4.1', title: "컴퓨팅 장치", sub: "서버, 개인용, 휴대용, 임베디드",
    body: `
      <p class="lede">기기는 세계의 디지털 데이터를 저장하고, 처리하고, 전송합니다. CED는 기기를 네 가지로 나눕니다.</p>
      <p><b>서버 컴퓨터</b>는 다른 컴퓨터에 하나 이상의 서비스(DNS, DHCP, FTP)를 제공합니다. 어떤 컴퓨터든 서버가 될 수 있고, 기업에서는 서버가 대체로 개인용 컴퓨터보다 처리 능력과 저장 공간이 더 큽니다.</p>
      <p><b>개인용 컴퓨터</b>는 한 사람의 업무나 여가를 위해 설계되었습니다. 문서 작성, 그래픽 디자인, 웹 브라우징, 미디어 등입니다. 데스크톱, 랩톱, 노트북 컴퓨터가 포함됩니다.</p>
      <p><b>휴대용 컴퓨터</b>(모바일 컴퓨터, 정보 가전)는 더 작고 배터리로 작동합니다. 태블릿, 스마트폰, 스마트 워치 같은 웨어러블이 있습니다.</p>
      <p><b>임베디드 컴퓨터</b>는 기계의 일부로, 특수한 구성 요소를 위한 전용 명령어 집합을 가집니다. 대체로 더 느리고 저렴하며 저장 공간이 최소입니다. 임베디드 컴퓨터가 든 일상 기기는 흔히 <b>사물인터넷(IoT)</b> 기기라고 부릅니다. 자동차, 기차, 비행기, 핵심 기반 시설(변전소의 차단기, 정수장의 펌프), 의료 장비(수액 펌프, MRI 스캐너, 심박 조율기, 인슐린 펌프), 세탁기, 커피 메이커, 온도 조절기 등에 들어 있습니다.</p>`,
    cam: { target: [ST.devices + 0.4, 1.0, 0], az: -6, el: 20, dist: 42 }, lit: 'kembedded', look: {}, scene: 'devices',
    fig: "컴퓨팅 기기의 네 가지 종류",
  },
  {
    kicker: '4.1', title: "악성코드", sub: "악성 소프트웨어, 동작에 따라",
    body: `
      <p class="lede"><b>악성코드(malware)</b>는 기기나 네트워크를 손상시키거나 파괴하고, 공격자가 기기와 그 데이터에 접근하게 하는 악성 소프트웨어입니다. 더 큰 계획의 도구 중 하나인 경우가 많습니다.</p>
      <p>그림은 처음 두 종류의 차이를 보여 줍니다. <b>바이러스</b>는 사용자가 파일을 실행하거나 열어야 활성화됩니다. 같은 첨부 파일이 컴퓨터 ${M.NPC}대 모두에 도달하지만, 사용자가 연 ${M.infected(M.VIRUS_AT, M.RUN.malware)}대만 감염됩니다. <b>웜</b>은 <b>사람의 개입 없이</b> 한 컴퓨터에서 다른 컴퓨터로 퍼집니다. ${M.NPC}대 모두에 저절로 도달합니다.</p>
      <p><b>트로이 목마</b>는 무해해 보이는 소프트웨어에 숨어 있습니다. <b>원격 접근 트로이 목마(RAT)</b>는 공격자에게 표적에 대한 원격 접근 권한을 줍니다. <b>랜섬웨어</b>는 기기의 파일을 암호화하고 정해진 시간 안에 복호화 키의 대가를 요구합니다. <b>스파이웨어</b>는 사용자의 행동을 추적해 공격자에게 보고합니다. <b>키로거</b>(소프트웨어 또는 하드웨어)는 키 입력을 기록하며, 여기서 사용자 이름과 비밀번호를 뽑아낼 수 있습니다.</p>
      <p><b>논리 폭탄(logic bomb)</b>은 정해진 조건이 충족될 때만 작동합니다. 시각과 날짜, 운영 체제의 종류나 버전, 문자 집합 등입니다. <b>루트킷</b>은 운영 체제에 침투해 거의 모든 면을 통제하고, 스스로 탐지되지 않게 숨을 수 있습니다.</p>
      <p>대부분의 악성코드는 파일이나 파일 모음입니다. <b>파일리스 악성코드</b>는 RAM에 머물며 기기에 이미 설치된 정상 프로그램을 이용합니다.</p>`,
    cam: { target: [ST.malware, 0.4, 0], az: -4, el: 30, dist: 46 }, lit: 'worm', look: {}, scene: 'malware',
    fig: "웜은 퍼지고, 바이러스는 기다린다",
  },
  {
    kicker: '4.1', title: "기기 취약점", sub: "기기가 뚫리는 방식",
    body: `
      <p class="lede">아래의 약점은 각각 공격자가 손실, 피해, 중단, 파괴를 일으킬 수 있게 합니다.</p>
      <p><b>패치되지 않은 소프트웨어.</b> 공격자는 알려진 취약점에 대한 익스플로잇을 개발합니다. 패치되지 않은 기기에서는 익스플로잇이 시스템을 멈추게 하거나, 사용자를 감시하거나, 웹캠이나 마이크를 켜거나, 통제권을 빼앗아 정보를 훔치거나 파괴할 수 있습니다.</p>
      <p><b>취약한 인증.</b> 공격자는 사용자의 비밀번호를 추측하거나, 소셜 엔지니어링으로 사용자가 비밀번호를 털어놓게 합니다.</p>
      <p><b>BIOS나 UEFI 비밀번호 없음.</b> 공격자는 더 높은 권한을 가진 특수 모드(복구 모드 등)로 부팅하거나, 외장 드라이브에서 자신의 운영 체제를 불러와 비밀번호 변경을 포함해 사용자 프로필을 바꾸거나 만들 수 있습니다.</p>
      <p><b>Autorun.</b> autorun이 켜져 있으면 외장 드라이브의 악성코드는 드라이브를 꽂는 즉시 실행됩니다. 그림의 순환 끝에 있는 드라이브가 그것입니다.</p>
      <p><b>열린 포트.</b> 공격자는 열린 포트를 이용해 기기에 연결할 수 있습니다. 그림(가상)에서는 탐색이 포트 ${list(M.PORTS.map(p => p[0]))}을(를) 시도하며, ${M.OPEN_PORTS.join(', ')}(${M.PORTS.find(p => p[2])[1]})만 열려 있고 그곳이 침입 경로입니다.</p>
      <p><b>방화벽이 없거나 잘못 설정된 경우</b>에는 기기를 방해하거나 장악하려고 보낸 악성 데이터를 걸러 낼 수 없고, <b>악성코드 방지 소프트웨어가 없으면</b> 악성코드가 설치되기 더 쉽습니다.</p>`,
    cam: { target: [ST.weak - 1.2, 0.6, 0], az: -36, el: 24, dist: 42 }, lit: 'ports', look: {}, scene: 'weak',
    fig: "포트 탐색, 그리고 autorun 드라이브",
  },
  {
    kicker: '4.1', title: "기기 취약점에서 오는 위험", sub: "높음, 중간, 낮음",
    body: `
      <p class="lede">기기 취약점에서 오는 위험은, 공격자가 허가된 사용자를 사칭하거나, 기기를 원격으로 제어하거나, 몸값을 받으려고 드라이브를 암호화하거나, 기기를 지우게 하는 무단 접근이나 악성코드에서 비롯됩니다.</p>
      <p>위험이 얼마나 높은지는 기기의 <b>중요도</b>, 기기가 제공하는 서비스와 저장하는 데이터, 그리고 취약점이 악용될 가능성에 달려 있습니다. CED의 세 가지 예를 높음에서 낮음 순으로 봅니다.</p>
      ${tbl(['risk', 'example', 'why'], [
        [M.RISKS[0][0], M.RISKS[0][1], "민감한 데이터나 핵심 운영을 침해할 수 있음"],
        [M.RISKS[1][0], M.RISKS[1][1], "취약한 인증 요건"],
        [M.RISKS[2][0], M.RISKS[2][1], "악용되더라도 영향이 작음"],
      ])}
      <p><b>높은</b> 위험은 민감한 데이터나 핵심 운영을 침해할 수 있습니다. <b>중간</b> 위험은 취약한 인증 요건이나 악용될 가능성이 낮은 취약점에서 생깁니다. <b>낮은</b> 위험은 악용되더라도 영향이 작은 취약점입니다.</p>
      <p>기기를 평가한다는 것은 각 취약점을 가능성과 심각도와 함께 문서화한 뒤 가장 높은 것부터 완화하는 것입니다.</p>`,
    cam: { target: [ST.risk, 1.2, 0], az: -4, el: 16, dist: 38 }, lit: 'riskhigh', look: {}, scene: 'risk',
    fig: "순위를 매긴 취약점 세 가지",
  },
  {
    kicker: '4.2', title: "해시 함수", sub: "어떤 입력이든 고정 길이의 다이제스트",
    body: `
      <p class="lede"><b>암호 해시 함수</b>(메시지 다이제스트 함수)는 길이에 상관없는 이진 데이터를 받아 고정된 명령 집합으로 처리하고 고정 길이의 이진 문자열을 출력합니다. 이것이 <b>해시</b>(체크섬 또는 메시지 다이제스트라고도 함)입니다.</p>
      <p>잘 알려진 해시 함수로는 MD5, SHA-1, SHA-256, SHA-512(Secure Hash Algorithm), NTHash, RIPEMD-160이 있습니다. 그림은 SHA-256을 쓰며, 다이제스트는 항상 ${h5['SHA-256']}비트이고 16진수 ${M.hexLen(h5['SHA-256'])}자리로 씁니다.</p>
      ${tbl(['input', 'SHA-256'], M.INPUTS5.map((s, i) => [esc(s), c(M.short(D5[i], 16))]))}
      <p>네 가지 성질이 있습니다. <b>반복 가능</b>: 같은 입력은 항상 같은 해시를 냅니다(두 번 모두 “${M.INPUTS5[0]}”). <b>고정 길이</b>: ${M.INPUTS5[0].length}자나 ${M.INPUTS5[3].length}도 ${M.hexLen(h5['SHA-256'])}자리입니다. <b>역상 저항성</b>: 해시가 주어져도 입력을 알아내기가 불가능합니다. <b>충돌 저항성</b>: 해시가 같은 두 입력을 찾기 어렵습니다.</p>
      <p>글자 하나를 “${M.INPUTS5[0]}”에서 “${M.INPUTS5[1]}”로 바꾸면 ${M.hexLen(h5['SHA-256'])}자리 중 ${M.DIFF5[1].length}자리가 바뀝니다(그림에서 빨간색). 그래서 해시는 데이터가 변경되지 않았음을 보여 줄 수 있습니다. 조금이라도 바뀌면 다이제스트가 달라집니다.</p>`,
    cam: { target: [ST.hash + 0.2, 0.8, 0], az: -4, el: 16, dist: 48 }, lit: 'digest5', look: {}, scene: 'hash',
    fig: "글자 하나가 다이제스트 전체를 바꿉니다",
  },
  {
    kicker: '4.2', title: "충돌", sub: "출력보다 입력이 더 많음",
    body: `
      <p class="lede"><i>n</i>비트 해시에는 가능한 출력이 2<sup><i>n</i></sup>개 있습니다. 가능한 입력의 수는 무한하므로, 서로 다른 두 입력이 필연적으로 같은 해시를 냅니다. 이것이 <b>충돌(collision)</b>입니다.</p>
      <p>그림은 눈에 보일 만큼 작게 만들었습니다. 장난감 ${M.TOY_BITS}비트 해시(SHA-256 다이제스트의 첫 16진수 자리)는 출력이 2<sup>${M.TOY_BITS}</sup> = ${M.TOY_OUT}개뿐입니다. 단어 ${M.WORDS6.length}개를 넣으면 어떤 출력은 반드시 두 번 나옵니다. 여기서는 일찍 일어납니다. 단어 ${M.FIRST6 + 1}번째인 “${M.WORDS6[M.FIRST6]}”가 출력 ${M.BIN6[M.FIRST6]}에 떨어지는데, 이미 “${M.WORDS6[M.PARTNER6]}”가 차지하고 있습니다.</p>
      <p>실제 해시는 출력이 매우 많아서(SHA-256은 2<sup>${h5['SHA-256']}</sup>개) 입력을 시도해서 충돌을 찾는 것이 불가능합니다. 이것이 <b>충돌 저항성</b>의 의미입니다. 충돌은 존재하지만 찾기 어렵습니다.</p>
      <p>공격자는 <b>충돌을 강제로 일으켜</b> 해시 함수를 무력화하려 합니다. 해시 함수에 충돌을 강제할 효율적인 알고리즘이 존재하면 그 함수는 <b>사용 중단(deprecated)</b>되어 보안 환경에서 더는 쓰이지 않습니다. ${list(M.DEPRECATED)}은(는) 사용이 중단되었습니다.</p>
      ${tbl(['hash', 'bits', 'outputs', ''], Object.entries(h5).map(([k, b]) => [k, b, `2<sup>${b}</sup>`, M.DEPRECATED.includes(k) ? 'deprecated' : '']))}`,
    cam: { target: [ST.collide, 1.4, 0], az: -4, el: 14, dist: 38 }, lit: 'balls6', look: {}, scene: 'collide',
    fig: "단어 열일곱 개, 출력 열여섯 개",
  },
  {
    kicker: '4.2', title: "비밀번호 저장하기", sub: "해시하고, 솔트를 더하기",
    body: `
      <p class="lede">비밀번호 기반 서비스는 비밀번호를 평문으로 저장해서는 안 됩니다. user:password 디렉터리에 접근한 공격자가 모든 사용자의 비밀번호를 한꺼번에 알게 되기 때문입니다.</p>
      <p>대신 각 비밀번호를 해시하고 <b>해시</b>를 저장합니다. 로그인할 때 입력한 비밀번호를 해시해 저장된 해시와 비교하고, 일치하면 사용자가 인증됩니다(첫 그림 그대로입니다).</p>
      <p>해시는 반복 가능하므로, 비밀번호가 같은 두 사용자는 디렉터리에 똑같은 해시를 갖게 됩니다. 그림(가상)에서 ${M.USERS7[0][0]}와 ${M.USERS7[1][0]}은(는) 둘 다 “${M.PW7}”를 골랐습니다. 둘 다 ${c(M.short(M.PLAIN7[0]))}을(를) 저장하고, 하나를 크랙하면 둘 다 크랙됩니다.</p>
      <p>이를 막기 위해 <b>솔트(salt)</b>라는 몇 개의 무작위 비트를 각 사용자의 비밀번호와 함께 해시합니다. 사용자마다 솔트가 고유하므로 같은 비밀번호도 다른 해시가 됩니다.</p>
      ${tbl(['user', 'salt', "SHA-256(salt + password)"], M.USERS7.map(([u, s], i) => [u, c(s), c(M.short(M.SALTED7[i], 16))]))}
      <p>솔트는 해시 옆에 저장되며 비밀이 아닙니다. 솔트의 역할은 모든 사용자의 해시를 서로 다르게 만드는 것입니다.</p>`,
    cam: { target: [ST.salt, 0.8, 0], az: -4, el: 18, dist: 52 }, lit: 'salt7', look: {}, scene: 'salt',
    fig: "같은 비밀번호, 다른 솔트",
  },
  {
    kicker: '4.2', title: "온라인 공격과 오프라인 공격", sub: "로그인 포털에서, 또는 탈취한 파일에서",
    body: `
      <p class="lede">공격자가 정상 사용자의 비밀번호를 탈취했는데 조직이 MFA나 다른 보호 수단을 켜 두지 않았다면, 공격자는 그 사용자의 모든 접근 권한으로 행동할 수 있습니다.</p>
      <p>비밀번호 공격은 <b>온라인</b>과 <b>오프라인</b>으로 나뉩니다. <b>온라인</b> 공격은 작동 중인 인증 포털에서 user:password 조합을 시도합니다. <b>오프라인</b> 공격은 user:password 데이터베이스를 확보해 공격자 자신의 컴퓨터에서 공격을 실행하므로 <b>계정 잠금을 우회</b>합니다.</p>
      <p>그림은 같은 흔한 비밀번호 ${M.GUESS8.length}개(가상)를 두 방식으로 devon에게 시도합니다. devon의 비밀번호는 그중 마지막입니다. 포털에서는 유효하지 않은 시도가 ${M.LOCK}번이면 계정이 잠기므로 추측 ${M.HIT8 + 1}번째는 시도조차 되지 않습니다. 오프라인에서는 모든 추측을 해시해 탈취한 해시와 비교하고, 아무것도 막지 않으며, 추측 ${M.HIT8 + 1}번째인 “${M.GUESS8[M.HIT8]}”가 일치합니다.</p>
      <p>해시는 되돌릴 수 없습니다. 오프라인 도구는 후보 비밀번호를 하나씩 해시해 확보한 해시와 일치하는 것을 찾을 뿐이며, 그 비밀번호로 진짜 계정에 로그인합니다.</p>`,
    cam: { target: [ST.onoff + 0.6, 0.8, 0], az: -4, el: 22, dist: 48 }, lit: 'offline8', look: {}, scene: 'onoff',
    fig: "잠긴 포털, 탈취한 해시",
  },
  {
    kicker: '4.2', title: "스프레잉과 크리덴셜 스터핑", sub: "습관을 노리는 온라인 공격",
    body: `
      <p class="lede">많은 사용자가 추측하기 쉬운 비밀번호를 정하고, 경고에도 불구하고 같은 비밀번호(또는 그 변형)를 여기저기서 재사용합니다.</p>
      <p><b>패스워드 스프레잉(password spraying)</b>은 흔한 비밀번호 하나를 서로 다른 많은 계정에 시도합니다. 그림(왼쪽, 가상)에서는 “${M.SPRAY.pw}”을(를) 계정 ${M.SPRAY.users.length}개에 한 번씩 시도하고, ${M.SPRAY.weak}개에서 통합니다. 계정마다 한 번만 시도하면 각 계정의 잠금 한도를 넘지 않습니다.</p>
      <p>일부 서비스와 기기(스위치, 라우터, IoT 기기)는 <b>기본 관리자 계정과 비밀번호</b>가 설정된 채로 출시됩니다. <b>크리덴셜 스터핑(credential stuffing)</b>은 흔한 기본 자격 증명이나 탈취한 계정 자격 증명으로 접근을 시도합니다. 그림(오른쪽)에서는 기본 계정 쌍의 목록을 ${M.STUFF.device}에 시도하고, ${c(M.STUFF.pairs[M.STUFF.works].join(':'))}은(는) 한 번도 바뀌지 않았습니다.</p>
      <p>탈취된 자격 증명은 침해 사고에서 나옵니다. 조직의 사용자 데이터베이스가 털리면 사용자 이름, 이메일, 비밀번호가 온라인에서 팔리거나 게시되고, 공격자는 흔히 표적의 유출된 자격 증명을 다른 서비스에 시도하는 것으로 시작합니다. 재사용은 침해 한 번을 여러 번으로 만듭니다.</p>`,
    cam: { target: [ST.spray - 0.4, 0.6, 0], az: -4, el: 26, dist: 54 }, lit: 'spray9', look: {}, scene: 'spray',
    fig: "비밀번호 하나, 계정 여러 개. 계정 쌍 여러 개, 라우터 하나",
  },
  {
    kicker: '4.2', title: "무차별 대입, 사전, 레인보 테이블", sub: "해시에 대한 오프라인 공격",
    body: `
      <p class="lede">오프라인 공격은 자동화된 해시 크랙 도구를 씁니다. 가능한 비밀번호를 해시해서 하나하나 확보한 해시와 비교합니다.</p>
      <p><b>무차별 대입(brute force)</b> 공격은 사용자가 가질 수 있는 <b>모든</b> 비밀번호를 시험합니다. ${M.PIN.digits}자리 PIN은 ${M.PIN.base}<sup>${M.PIN.digits}</sup> = ${n0(M.PIN_ALL)}가지 경우가 있어, 추측은 최대 ${n0(M.PIN_ALL)}번, 평균 ${n0(M.PIN_AVG)}번입니다. <b>사전(dictionary)</b> 공격은 <b>흔한 비밀번호 목록</b>만 시험하므로 훨씬 적게 시도하고, 목록에 있는 비밀번호는 무엇이든 찾아냅니다.</p>
      <p><b>레인보 테이블(rainbow table)</b> 공격은 흔한 비밀번호 목록을 미리 해시해서 각 비밀번호와 그 해시를 <b>해시순으로 정렬한</b> 표로 만들어 둡니다. 그러면 확보한 해시를 표에서 그냥 찾으면 됩니다. 그림(가상)에서 표에는 비밀번호 ${M.DICT10.length}개가 있고, 확보한 해시 ${M.BREACH10.length}개 중 ${M.FOUND10.length}개(${list(M.FOUND10.map(f => f.u))})를 찾습니다. ${M.BREACH10.find(b => !M.look10(b.h)).u}의 길고 무작위인 비밀번호는 표에 없습니다.</p>
      <p>솔트는 이 표를 무력화합니다. 솔트 ${c(M.SALT10)}을(를) 쓰면 “monkey”의 해시는 ${c(M.short(M.SALTED10))}이(가) 되어 미리 계산된 어떤 표에도 없습니다. 공격자는 솔트마다 표를 다시 만들어야 합니다.</p>`,
    cam: { target: [ST.crack - 1.6, 1.0, 0], az: -4, el: 12, dist: 44 }, lit: 'rainbow', look: {}, scene: 'crack',
    fig: "레인보 테이블 조회",
  },
  {
    kicker: '4.2', title: "인증 요소", sub: "아는 것, 가진 것, 자신인 것, 있는 곳",
    body: `
      <p class="lede"><b>인증 메커니즘</b>은 사용자의 신원을 확인해 허가된 사용자만 시스템에 접근하게 하는 기술적 통제입니다. 사용자가 제시하는 증명이 <b>요소(factor)</b>입니다.</p>
      ${tbl(['factor', "정의", 'examples'], M.FACTORS.map(([k, w, e]) => [k, w, e]))}
      <p><b>지식 요소</b>는 공격자가 추측하기 어려워야 하는데, 그러면 사용자가 기억하기도 어려워질 수 있습니다. <b>소유 요소</b>는 사용자에게 고유한 물건이며, 얻거나 복사하기 어려울수록 더 안전합니다. <b>생체 요소</b>는 신체(지문, 손바닥 무늬, 얼굴, 홍채나 망막, 목소리)를 측정하며, 사람마다 고유해서 복제하기 어렵습니다. <b>위치 요소</b>는 Wi-Fi 신호, GPS, 시간대 설정, IP 주소를 사용하고, 위치에 따라 접근을 허용하거나 거부하는 규칙을 둡니다.</p>
      <p><b>다단계 인증(MFA)</b>은 요소를 둘 이상 사용합니다. 사용자가 서로 다른 요소를 적어도 두 가지 제시해야 하므로 단일 요소 인증보다 안전합니다. 그림에서 문은 비밀번호(${M.FACTORS[M.MFA[0]][0]})와 사용자 휴대폰의 코드(${M.FACTORS[M.MFA[1]][0]})를 모두 제시한 뒤에야 열립니다. 탈취한 비밀번호만으로는 충분하지 않습니다.</p>`,
    cam: { target: [ST.factors + 0.2, 1.0, 0], az: -4, el: 18, dist: 44 }, lit: 'mfa', look: {}, scene: 'factors',
    fig: "요소 네 가지, 여는 데는 두 가지",
  },
  {
    kicker: '4.2', title: "로그인 설정", sub: "복잡도, 길이, 사용 기간, 이력, 잠금",
    body: `
      <p class="lede">로그인 설정은 기기에서 구성합니다. 각 설정은 비밀번호 공격을 더 느리게 하거나 수명을 짧게 만듭니다.</p>
      <p><b>복잡도</b>: 새 비밀번호에는 대문자(A–Z), 소문자(a–z), 숫자(0–9), 특수 문자 ${M.SPECIAL.length}개 중에서 각 집합마다 하나 이상의 문자가 들어가야 합니다. 집합이 많을수록 문자당 가능한 경우의 수가 늘어납니다. ${M.LEN12}자이고 오프라인 도구가 (가상으로) 초당 ${M.sci(M.RATE12)}번 추측할 때는 다음과 같습니다.</p>
      ${tbl(['sets', 'characters', `${M.LEN12}자 비밀번호`, "모두 시도하는 데 걸리는 시간"], setRows)}
      <p><b>최소 길이</b>: 문자가 하나 늘 때마다 경우의 수는 다시 곱해집니다. 문자 ${M.SETS[3][1]}개 전부일 때는 다음과 같습니다.</p>
      ${tbl(['length', 'passwords', "모두 시도하는 데 걸리는 시간"], lenRows)}
      <p><b>최대 비밀번호 사용 기간</b>은 일정한 일수(흔히 ${M.LOCKOUT.age.join(' or ')}일)마다 변경하도록 요구하며, 오래된 비밀번호를 가진 공격자를 막을 수 있습니다. 다만 일부 국가 표준은 강제 변경이 PasswordFall2028 같은 패턴을 만든다며 권장하지 않습니다. <b>비밀번호 이력</b>은 이전 해시 ${M.LOCKOUT.history.join('–')}개를 저장해 사용자가 재사용하지 못하게 합니다. <b>잠금</b>은 유효하지 않은 시도가 ${M.LOCKOUT.after.join('–')}번이면 일정 기간 계정을 잠가 공격자가 온라인에서 끝없이 추측하지 못하게 합니다.</p>`,
    cam: { target: [ST.settings + 0.2, 1.6, 0], az: -4, el: 8, dist: 40 }, lit: 'bars12', look: {}, scene: 'settings',
    fig: "문자 집합별, 길이별 가능한 비밀번호",
  },
  {
    kicker: '4.3', title: "기기 보안 정책", sub: "관리적 통제",
    body: `
      <p class="lede">정책은 <b>관리적 통제</b>입니다. 조직의 기기를 어떻게 쓸지에 대해 문서로 정한 규칙입니다.</p>
      <p><b>허용 가능한 사용 정책</b>은 조직의 기기에서 사용자가 해도 되는 일, 해서는 안 되는 일, 해야 하는 일을 설명합니다. 특정 사이트나 사이트 유형(소셜 미디어, 게임) 차단, 소프트웨어를 최신으로 유지하도록 요구, 주변 장치 허용, 외장 드라이브나 매체 금지 등이 있습니다.</p>
      <p><b>비밀번호 정책</b>은 비밀번호의 요건을 정합니다. 최소 또는 최대 길이, 사용자가 비밀번호를 유지할 수 있는 최소 또는 최대 기간, 재사용 금지, 구성 규칙(사전에 나오는 단어 금지, 문자 집합 요건), 그리고 비밀번호를 적어 두는 대신 안전한 비밀번호 관리 도구를 쓰라는 권고입니다.</p>
      <p><b>소프트웨어 설치 정책</b>은 사용자가 어떤 소프트웨어를 설치할 수 있는지, 있다면 무엇인지를 정하며, 보통 역할에 필요한 소프트웨어를 요청하는 절차를 둡니다. 설치 금지, 요청 절차, 승인된 소프트웨어 목록이 그것입니다.</p>
      <p>그림은 각각 하나씩(가상)을 보여 줍니다. 정책은 무엇이 이루어져야 하는지를 말하고, 로그인 설정이나 호스트 방화벽 같은 기술적 통제는 기기가 그것을 강제하는 방법입니다.</p>`,
    cam: { target: [ST.policy, 1.6, 0], az: -4, el: 8, dist: 54 }, lit: 'pol1', look: {}, scene: 'policy',
    fig: "정책 세 가지",
  },
  {
    kicker: '4.3', title: "악성코드 방지와 업데이트", sub: "시그니처, 격리, 패치",
    body: `
      <p class="lede"><b>악성코드 방지 소프트웨어</b>(흔히 백신 소프트웨어)는 시스템을 손상시키거나, 염탐하거나, 파괴할 수 있는 악성코드를 격리하고 제거합니다.</p>
      <p>악성코드에는 탐지할 수 있게 해 주는 표지인 <b>시그니처</b>가 있습니다. 소프트웨어는 악성코드 시그니처 데이터베이스를 갖고 있다가 주기적으로 기기의 파일을 검사하여 각 파일을 데이터베이스와 대조하고, 일치하면 격리하고 제거합니다. 그림(가상)에서 시그니처는 파일의 SHA-256 해시이며, 파일 ${M.FILES14.length}개 중 ${M.BAD14.filter(Boolean).length}개(${list(M.FILES14.filter((_, i) => M.BAD14[i]).map(f => c(f[0])))})가 일치해 격리로 갑니다.</p>
      <p>운영 체제나 소프트웨어에서 취약점이 발견되면 공급업체가 고쳐서 <b>업데이트</b>를 보내고, 작은 업데이트를 <b>패치</b>라고 합니다. 운영 체제와 애플리케이션을 최신 버전으로 유지하면 공격자가 <b>알려진</b> 취약점을 이용하지 못합니다.</p>
      <p>그림의 오른쪽에서는 같은 익스플로잇이 노트북 두 대에 닿습니다. 한 대는 아직 버전 ${M.PATCH.old}이라서 장악당하고, 한 대는 ${M.PATCH.fixed}로 패치되어 필요한 허점이 사라졌습니다.</p>`,
    cam: { target: [ST.antimal - 0.6, 0.8, 0], az: -4, el: 20, dist: 58 }, lit: 'scanner', look: {}, scene: 'antimal',
    fig: "시그니처 검사, 그리고 패치된 노트북과 패치되지 않은 노트북",
  },
  {
    kicker: '4.3', title: "호스트 기반 방화벽", sub: "규칙은 순서대로, 처음 일치하는 규칙이 우선",
    body: `
      <p class="lede"><b>호스트 기반 방화벽</b>은 기기 한 대로 들어오거나 나가는 트래픽을 허용하거나 거부하며, 호스트가 침해된 네트워크에 있을 때를 대비한 추가 보안 계층입니다.</p>
      <p>기기에 설치된 소프트웨어로, 네트워크 방화벽처럼 규칙 집합인 <b>ACL</b>을 따릅니다. 규칙은 <b>순서대로 적용되며 처음 일치하는 규칙</b>이 결과를 정합니다. 규칙은 출발지 또는 목적지의 포트나 IP 주소, 서비스, 프로토콜, 애플리케이션에 따라 허용하거나 거부할 수 있습니다. 그림의 노트북(가상, ${M.HOST15})은 다음과 같습니다.</p>
      ${pre(M.RULES15.map((r, i) => `${i + 1}  ${rule(r)}`))}
      ${tbl(['packet', "처음 일치", 'result'], fwRows)}
      <p>${M.PKTS15[2][3]}에서 온 SSH 패킷은 규칙 2와 일치하지 않아 막히지 않고, 기본 거부까지 내려갑니다. 호스트 방화벽은 <b>아웃바운드</b> 트래픽도 차단할 수 있습니다. 규칙 1은 나가는 FTP를 막으므로, 원격 접근 권한을 가진 공격자도 FTP로 파일을 자기 서버로 빼돌릴 수 없습니다.</p>
      <p>호스트 방화벽은 기기에 필요 없는 포트와 서비스를 항상 차단해야 합니다.</p>`,
    cam: { target: [ST.fw, 0.8, 0], az: -4, el: 18, dist: 50 }, lit: 'acl', look: {}, scene: 'fw',
    fig: "위에서 아래로 읽는 ACL",
  },
  {
    kicker: '4.4', title: "침해 지표", sub: "로그와 파일이 보여 주는 것",
    body: `
      <p class="lede">컴퓨팅 시스템은 시스템 프로세스와 설정, 로그인 시도, 파일 다운로드 시도, 사용자 행동을 기록합니다. 로그를 이용하면 사고에 이르기까지와 사고가 일어나는 동안의 상황을 재구성할 수 있습니다.</p>
      <p><b>침해 지표(IoC)</b>는 공격자가 기기나 네트워크를 침해했다는 증거입니다. <b>인증 로그</b>는 모든 로그인 시도를 기록하므로 이를 분석하면 공격 시도를 알아낼 수 있습니다. 그림은 각 종류의 예를 하나씩(가상) 보여 줍니다.</p>
      <p><b>호스트 기반 IoC</b>는 로그와 설정에서 찾습니다. 비정상적으로 만들어지거나 수정된 파일, 예상치 못한 프로세스나 서비스, 설정의 무단 변경, 무단 소프트웨어 설치나 업데이트가 있습니다.</p>
      <p><b>파일 기반 IoC</b>는 파일, 대개 실행 파일에서 찾습니다. 해시가 알려진 악성코드와 일치하는 파일(여기서는 ${c(M.IOC_FILE.name)}, ${c(M.short(M.IOC_FILE.hash, 16))}), 특정 악성코드가 만드는 것으로 알려진 파일 이름, 악의적 활동과 연관된 파일 경로가 있습니다.</p>
      <p><b>행위 기반 IoC</b>는 인증 및 접근 로그에서 찾습니다. 여러 번의 로그인 실패, 비정상적인 로그인 시각이나 위치, 민감한 데이터에 접근하려는 무단 시도, 권한을 상승시키려는 시도가 있습니다.</p>`,
    cam: { target: [ST.ioc, 1.4, 0], az: -4, el: 8, dist: 54 }, lit: 'ioc_file', look: {}, scene: 'ioc',
    fig: "호스트, 파일, 행위 지표",
  },
  {
    kicker: '4.4', title: "탐지 방법 고르기", sub: "성능, 비용, 중요도",
    body: `
      <p class="lede">탐지 도구는 기기의 메모리와 처리 능력을 쓰므로, 도구를 고를 때는 <b>성능</b>, <b>비용</b>, 기기의 <b>민감도 또는 중요도</b>를 따져야 합니다.</p>
      <p><b>이상 징후 기반</b> 도구는 <b>시그니처 기반</b> 도구보다 자원을 더 많이 씁니다. 그림(가상의 단위)에서 시그니처 도구는 ${M.TOOLS17.signature}, 이상 징후 도구는 ${M.TOOLS17.anomaly}이(가) 필요합니다. 서버와 노트북은 둘 중 무엇이든 돌릴 수 있고, 휴대폰은 시그니처 도구만, 온도 조절기는 많은 임베디드 기기처럼 둘 다 돌릴 수 없습니다.</p>
      <p><b>비용</b>: 모니터링할 모든 기기의 소프트웨어 라이선스. 일부 조직은 서드파티에서 <b>엔드포인트 탐지 및 대응(EDR)</b>을 구매합니다. 비싸지만 조직의 기기 전체에 대한 통합된 접근 방식이며, 보통 중앙 집중식 경보 플랫폼이 딸려 있습니다.</p>
      <p><b>중요도</b>: 민감한 데이터를 저장하거나 핵심 서비스를 제공하는 기기는 표적이 될 가능성이 더 높으며, 가능하면 두 방법을 모두 쓰는 <b>하이브리드</b> 모델이 도움이 됩니다. 그림의 서버가 그렇습니다.</p>
      <p>방법의 영향을 평가하면, 시그니처 탐지는 <b>더 빠르고</b> 자원을 많이 쓰는 도구는 기기의 성능을 떨어뜨립니다. 시그니처 탐지는 <b>오탐지율이 낮지만</b> <b>공격자가 우회하기 더 쉽습니다</b>. 그리고 공격의 <b>단계</b>로 보면, 기기에 이른 공격자는 이미 물리적 통제와 네트워크 통제를 지난 것입니다. 그래도 여기서 탐지하고 막으면 민감한 데이터와 핵심 서비스를 지킬 수 있습니다.</p>`,
    cam: { target: [ST.choose, 1.4, 0], az: -4, el: 10, dist: 42 }, lit: 'ano17', look: {}, scene: 'choose',
    fig: "기기마다 실행할 수 있는 것",
  },
  {
    kicker: '4.4', title: "인증 로그 읽기", sub: "비밀번호 공격은 저마다 패턴을 남깁니다",
    body: `
      <p class="lede">온라인 비밀번호 공격은 인증 로그에서 탐지할 수 있습니다. 오프라인 공격은 공격자의 컴퓨터에서 일어나므로 탐지할 수 <b>없습니다</b>.</p>
      <p>그림의 로그(가상의 호스트 plant-hmi, ${M.LOG18.length}줄)에는 패턴이 하나씩 들어 있습니다.</p>
      ${pre(M.LOG18.map((e, i) => `${String(i + 1).padStart(2)} ${M.logLine(e).replace('Nov 10 ', '').replace(' plant-hmi', '')}`), { r: M.LOG18.map((e, i) => (M.kindOf(e) === 'normal' ? -1 : i)).filter(i => i >= 0) })}
      <p><b>한 사용자, 많은 틀린 비밀번호</b>: ${span(linesOf(BF))}번째 줄, ${BF.ip}에서 ${[...BF.users][0]}에 대한 실패 ${BF.fails}번이 ${BF.span}초 안에 일어난 것으로, 계정 하나에 대한 온라인 공격입니다.</p>
      <p><b>패스워드 스프레잉</b>: 여러 사용자가 서로 몇 초 간격으로 한 IP 주소(또는 평소와 다른 주소들)에서 로그인을 시도합니다. ${span(linesOf(SP))}번째 줄: ${SP.ip}에서 계정 ${SP.users.size}개가 ${SP.span}초 안에.</p>
      <p><b>크리덴셜 스터핑</b>: 기본 user:password 조합이 짧은 간격으로 연달아 시도되며, 흔히 같은 IP에서 옵니다. ${span(linesOf(CS))}번째 줄: ${CS.ip}에서 ${list([...CS.users])}이(가) ${CS.span}초 안에.</p>
      <p><b>탈취된 비밀번호</b>: 허가된 사용자가 예상치 못한 위치나 IP에서, 또는 평소와 다른 시간에 로그인합니다. ${linesOf(UN)[0]}번째 줄: ${[...UN.users][0]}, ${UN.ip}에서 ${M.LOG18.find(e => e.ip === UN.ip).time}에 승인됨. user:password 해시 데이터베이스가 침해되면 그 안의 모든 비밀번호를 안전하지 않은 것으로 보고 모든 사용자에게 재설정을 강제해야 합니다.</p>`,
    cam: { target: [ST.authlog + 2.0, 0.6, 0], az: -2, el: 6, dist: 58 }, lit: 'log18', look: {}, scene: 'authlog',
    fig: "인증 로그, 공격별로",
  },
];

const at = (s, k) => M.T(s, k);
const PW = 'hypothetical';
export const PLATES = {
  portal0: { text: "로그인: 사용자 이름과 그에 대해 입력한 비밀번호.", facts: s => { const l = M.loginAt(at(s, 'login')), t = M.TRY0[l.k]; return [['user', t.u], ['typed', esc(t.p)]]; } },
  hasher0: { text: "해시 함수(SHA-256): 비밀번호가 들어가면 고정 길이의 다이제스트가 나옵니다. 기기는 비밀번호 자체를 저장하지 않습니다.", facts: s => { const t = M.TRY0[M.loginAt(at(s, 'login')).k]; return [['digest', c(M.short(t.h, 16))]]; } },
  table0: { text: `사용자별로 하나씩 저장된 해시(${PW}명). 입력한 것의 다이제스트를 해당 사용자의 행과 비교합니다.`, facts: () => M.STORED0.map(([u, h]) => [u, c(M.short(h))]) },
  lock0: { text: "기기: 두 해시가 정확히 일치할 때만 잠금이 풀립니다.", facts: s => { const l = M.loginAt(at(s, 'login')); return [['result', l.res > 0.5 ? (M.TRY0[l.k].ok ? "일치: 잠금 해제" : "불일치: 잠김") : 'comparing']]; } },
  kserver: { text: M.KINDS[0][2][0].toUpperCase() + M.KINDS[0][2].slice(1) + "; 보통 개인용 컴퓨터보다 처리 능력과 저장 공간이 더 큼.", facts: () => [['kind', 'server']] },
  kpersonal: { text: "한 사람을 위해 설계됨: 업무와 여가.", facts: () => [['kind', "개인용 컴퓨터"]] },
  khandheld: { text: "개인용 컴퓨터보다 작고 배터리로 작동합니다.", facts: () => [['kind', 'handheld']] },
  kembedded: { text: "기계의 일부인 컴퓨터: 더 느리고, 더 싸고, 저장 공간이 최소이며, 전용 명령어 집합을 가집니다. 일상 속 기기가 IoT 기기입니다.", facts: () => [['kind', "임베디드(IoT)"]] },
  worm: { text: "웜은 사람의 개입 없이 컴퓨터에서 컴퓨터로 저절로 퍼집니다.", facts: s => [['infected', `${M.infected(M.WORM_AT, at(s, 'malware'))} of ${M.NPC}`], ["열린 파일", 0]] },
  virus: { text: "바이러스는 사용자가 파일을 실행하거나 열어야 활성화됩니다. 같은 첨부 파일이 모든 컴퓨터에 도달합니다.", facts: s => [['infected', `${M.infected(M.VIRUS_AT, at(s, 'malware'))} of ${M.NPC}`], ["받은 첨부 파일", M.NPC]] },
  laptop3: { text: "BIOS/UEFI 비밀번호가 없고 autorun이 켜져 있는 노트북(가상).", facts: () => [['autorun', 'enabled']] },
  ports: { text: "노트북의 포트. 닫힌 포트는 탐색을 거부하고, 열린 포트는 공격자가 연결하게 합니다.", facts: () => M.PORTS.map(([p, nm, o]) => [`${p} ${nm}`, o ? 'open' : 'closed']) },
  probe: { text: "공격자의 탐색, 한 번에 포트 하나씩.", facts: s => { const w = M.weakAt(at(s, 'weak')); return [['probing', w.k >= 0 && w.k < M.PORTS.length ? `port ${M.PORTS[w.k][0]}` : '—']]; } },
  usb: { text: "악성코드가 든 외장 드라이브. autorun이 켜져 있으면 드라이브를 꽂는 순간 실행됩니다.", facts: s => [['malware', M.weakAt(at(s, 'weak')).run ? 'running' : "아직"]] },
  riskhigh: { text: M.RISKS[0][1] + '.', facts: () => [['risk', 'high'], ['why', "민감한 데이터, 핵심 운영"]] },
  riskmod: { text: M.RISKS[1][1] + '.', facts: () => [['risk', 'moderate'], ['why', "취약한 인증"]] },
  risklow: { text: M.RISKS[2][1] + '.', facts: () => [['risk', 'low'], ['why', "악용되더라도 영향이 작음"]] },
  inputs5: { text: "길이에 상관없는 입력.", facts: s => { const k = M.hashAt(at(s, 'hash')).k; return [['input', esc(M.INPUTS5[k])], ['characters', M.INPUTS5[k].length]]; } },
  hasher5: { text: "SHA-256: 모든 입력에 같은 명령어.", facts: () => [['output', `${M.HASH_BITS['SHA-256']} bits`]] },
  digest5: { text: "다이제스트: 항상 16진수 64자리. 빨간 숫자는 “apple”의 다이제스트와 다른 자리입니다.", facts: s => { const k = M.hashAt(at(s, 'hash')).k; return [["바뀐 자리", `64 중 ${M.DIFF5[k].length}`]]; } },
  bins6: { text: `${M.TOY_BITS}비트 장난감 해시의 출력 ${M.TOY_OUT}개.`, facts: () => [['outputs', `2^${M.TOY_BITS} = ${M.TOY_OUT}`]] },
  balls6: { text: "해시가 가리키는 출력에 단어가 들어갑니다. 이미 찬 출력에 처음 떨어지는 단어가 충돌입니다(빨간색).", facts: s => { const n = M.collideAt(at(s, 'collide')); return [["투입된 단어", n], ["첫 충돌", n > M.FIRST6 ? `${M.WORDS6[M.FIRST6]} and ${M.WORDS6[M.PARTNER6]}` : "아직 없음"]]; } },
  salt7: { text: "사용자마다 고유한 무작위 솔트를 비밀번호와 함께 해시합니다.", facts: () => M.USERS7.map(([u, s]) => [u, c(s)]) },
  table7: { text: "저장된 디렉터리. 솔트가 없으면 같은 비밀번호는 같은 해시로 보입니다(빨간색).", facts: s => { const st = M.saltAt(at(s, 'salt')); return [['salted', st.salted ? "그렇다: 해시가 다름" : "아니다: 해시가 같음"]]; } },
  portal8: { text: `온라인 공격: 작동 중인 로그인 포털에 대한 추측. 유효하지 않은 시도가 ${M.LOCK}번이면 계정이 잠깁니다.`, facts: s => [['tried', `${M.triedOnline(at(s, 'onoff'))} of ${M.GUESS8.length}`], ['locked', M.triedOnline(at(s, 'onoff')) >= M.LOCK ? 'yes' : 'no']] },
  offline8: { text: "오프라인 공격: 공격자 자신의 컴퓨터에 있는 탈취한 해시. 잠기는 일 없이 모든 추측이 해시되어 비교됩니다.", facts: () => [["탈취한 해시", c(M.short(M.HASH8))], ['match', `guess ${M.HIT8 + 1}`]] },
  spray9: { text: `패스워드 스프레잉: 흔한 비밀번호 하나(“${M.SPRAY.pw}”)를 많은 계정에 한 번씩 시도합니다.`, facts: () => [['accounts', M.SPRAY.users.length], ["통한 계정 수", M.SPRAY.weak]] },
  stuff9: { text: "크리덴셜 스터핑: 기본(또는 탈취한) user:password 쌍을 기기 한 대에 시도합니다.", facts: () => [['pairs', M.STUFF.pairs.length], ['worked', c(M.STUFF.pairs[M.STUFF.works].join(':'))]] },
  rainbow: { text: "레인보 테이블: 흔한 비밀번호를 미리 해시하고 해시순으로 정렬해 조회가 빠릅니다.", facts: () => [['passwords', M.DICT10.length]] },
  captured: { text: "침해된 데이터베이스에서 확보한 해시를 하나씩 조회합니다. 마지막 해시는 솔트가 적용되어 있습니다.", facts: s => { const k = M.crackAt(at(s, 'crack')).k, b = M.BREACH10[k]; return [["올려다봄", b ? b.u : "솔트가 적용된 해시"], ['found', b ? (M.look10(b.h) ?? "테이블에 없음") : "테이블에 없음"]]; } },
  f_knowledge: { text: M.FACTORS[0][1] + ': ' + M.FACTORS[0][2] + '.', facts: () => [['factor', 'knowledge']] },
  f_possession: { text: M.FACTORS[1][1] + ': ' + M.FACTORS[1][2] + '.', facts: () => [['factor', 'possession']] },
  f_biometric: { text: M.FACTORS[2][1] + ': ' + M.FACTORS[2][2] + '.', facts: () => [['factor', 'biometric']] },
  f_location: { text: M.FACTORS[3][1] + ': ' + M.FACTORS[3][2] + '.', facts: () => [['factor', 'location']] },
  mfa: { text: "다단계 인증: 문을 열려면 비밀번호와 휴대폰 코드라는 서로 다른 두 요소가 필요합니다.", facts: s => { const f = M.factorsAt(at(s, 'factors')); return [["제시된 요소", (f.one > 0.5) + (f.two > 0.5)], ['door', f.open > 0.5 ? 'open' : 'shut']]; } },
  bars12: { text: `문자 집합이 추가될 때 ${M.LEN12}자 비밀번호가 몇 개나 되는지(높이: 그 개수의 자릿수).`, facts: () => M.SETS.map(([nm, n]) => [nm, M.sci(n ** M.LEN12)]) },
  lens12: { text: "94개 문자를 모두 쓸 때 길이가 늘어남에 따라 비밀번호가 몇 개나 되는지.", facts: () => M.LENS12.map(L => [`${L} characters`, M.sci(94 ** L)]) },
  pol0: { text: "허용 가능한 사용: 조직의 기기에서 허용되거나 금지되거나 요구되는 것.", facts: () => [['rules', M.POLICIES[0][1].length]] },
  pol1: { text: "비밀번호: 길이, 사용 기간, 재사용, 구성, 비밀번호 관리자.", facts: () => [['rules', M.POLICIES[1][1].length]] },
  pol2: { text: "소프트웨어 설치: 사용자가 설치할 수 있는 것과 더 요청하는 방법.", facts: () => [['rules', M.POLICIES[2][1].length]] },
  scanner: { text: "검사: 각 파일의 시그니처(해시)를 데이터베이스와 비교합니다.", facts: s => { const k = M.antimalAt(at(s, 'antimal')).k; return [['scanning', k >= 0 && k < M.FILES14.length ? c(M.FILES14[k][0]) : '—']]; } },
  sigdb: { text: "시그니처 데이터베이스: 알려진 악성코드의 해시.", facts: () => M.SIG14.map((h, i) => [`${i + 1}`, c(M.short(h))]) },
  quar: { text: "격리: 일치하는 파일은 격리된 뒤 제거됩니다.", facts: () => [['quarantined', M.BAD14.filter(Boolean).length]] },
  patch: { text: `같은 익스플로잇을 버전 ${M.PATCH.old}(패치 안 됨)과 ${M.PATCH.fixed}(패치됨)에 시도합니다.`, facts: () => [['unpatched', "장악당함"], ['patched', 'unaffected']] },
  acl: { text: "위에서부터 읽는 ACL. 패킷과 처음 일치하는 규칙이 결정하고, 마지막 규칙은 나머지를 모두 거부합니다.", facts: s => { const k = M.fwAt(at(s, 'fw')).k; return [['packet', pk(M.PKTS15[k])], ["처음 일치", `규칙 ${M.FW15[k] + 1}: ${M.RULES15[M.FW15[k]][0]}`]]; } },
  hostfw: { text: `노트북 한 대(${M.HOST15})를 둘러싼 호스트 방화벽: 들어오고 나가는 트래픽을 거릅니다.`, facts: () => [['host', M.HOST15]] },
  pkts15: { text: "들어오고 나가는 패킷. 허용된 패킷은 통과하고(파란색), 거부된 패킷은 방화벽에서 멈춥니다(빨간색).", facts: s => { const k = M.fwAt(at(s, 'fw')).k; return [['result', M.RULES15[M.FW15[k]][0]]]; } },
  ioc_host: { text: "호스트 기반: 로그와 설정에서 찾습니다.", facts: () => M.IOCS[0][3].map((l, i) => [`${i + 1}`, esc(l)]) },
  ioc_file: { text: "파일 기반: 파일, 대개 실행 파일에서 찾습니다.", facts: () => [['file', c(M.IOC_FILE.name)], ['hash', c(M.short(M.IOC_FILE.hash))], ["알려진 악성코드", M.KNOWN16.includes(M.IOC_FILE.hash) ? 'yes' : 'no']] },
  ioc_behavior: { text: "행위 기반: 인증 및 접근 로그에서 찾습니다.", facts: () => M.IOCS[2][3].map((l, i) => [`${i + 1}`, esc(l)]) },
  dev17: { text: "기기 네 대와, 각 기기가 탐지 도구에 내줄 수 있는 자원(가상의 단위).", facts: () => M.DEV17.map(([, nm, cap]) => [nm, cap]) },
  sig17: { text: `시그니처 기반 도구: ${M.TOOLS17.signature}단위. 더 빠르고 오탐지가 적지만 우회하기 쉽습니다.`, facts: () => [["실행 가능", list(M.DEV17.filter(d => d[2] >= M.TOOLS17.signature).map(d => d[1]))]] },
  ano17: { text: `이상 징후 기반 도구: ${M.TOOLS17.anomaly}단위. 자원을 더 쓰지만 시그니처가 없는 것도 잡아냅니다.`, facts: () => [["실행 가능", list(M.DEV17.filter(d => d[2] >= M.TOOLS17.anomaly).map(d => d[1]))]] },
  log18: { text: "인증 로그를 줄 단위로. 빨간 줄은 공격 패턴에 해당합니다.", facts: s => { const n = M.authAt(at(s, 'authlog')).n, e = M.LOG18[Math.max(0, n - 1)]; return [['line', n], ['pattern', M.kindOf(e)]]; } },
  tally: { text: "출발지 IP별로 묶은 시도: 실패, 시도한 계정, 처음부터 마지막까지 걸린 초.", facts: () => M.IP18.filter(r => r.kind !== 'normal').map(r => [r.ip, (r.users.size > 1 ? `${r.kind}: 실패 ${r.fails}회, 계정 ${r.users.size}개` : `${r.kind}: 실패 ${r.fails}회, 계정 1개`)]) },
};
