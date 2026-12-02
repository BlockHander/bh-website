// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every person, message, network and log is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const sci = v => { const e = Math.floor(Math.log10(v)); return `${(v / 10 ** e).toFixed(1)} × 10<sup>${e}</sup>`; };
const time = s => s < 86400 ? `${(s / 3600).toFixed(1)} hours` : `${sci(s / M.YEAR_S)} years`;
const n0 = v => Math.round(v).toLocaleString('en-US');
const [KP, KF, KR] = M.KINDS;
const lst = a => `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;

export const PAGES = [
  {
    kicker: "1장", title: "보안 입문", sub: "소셜 엔지니어링, 비밀번호, 공용 Wi-Fi, AI",
    body: `
      <p class="lede">공격자가 시스템을 정면으로 뚫는 일은 드뭅니다. 가장 쉬운 길을 찾습니다. 말로 설득해 행동하게 만들 수 있는 사람, 추측할 수 있는 비밀번호, 가짜로 만들 수 있는 네트워크입니다.</p>
      <p>그림은 이런 세 가지 경로를 하나의 표적에 차례로 시도합니다. 표적이 클릭하게 만든 <b>메시지</b>(소셜 엔지니어링), 약한 비밀번호를 향한 <b>추측</b>의 연속(취약한 인증), 카페와 거의 같은 이름으로 표적의 트래픽을 공격자에게 넘기는 <b>가짜 Wi-Fi 네트워크</b>(공용 Wi-Fi)입니다.</p>
      <p>이 단원은 AP Cybersecurity의 1단원으로, 과정 프레임워크에서 수업 약 ${M.PERIODS}차시입니다. 소셜 엔지니어링(1.1), 비밀번호 공격의 징후와 더 강한 인증(1.2), 공격자와 공공 네트워크 공격(1.3), 공격자가 AI를 쓰는 방법(1.4), 방어하는 쪽이 AI를 쓰는 방법(1.5)을 다룹니다.</p>
      <p>이 단원에서 과정의 세 가지 역량이 시작됩니다. 취약점이 어떻게 <b>위험</b>을 만드는지 설명하기, 이를 <b>완화</b>하는 방법 찾기, 로그에서 의심스러운 활동의 징후(<b>침해 지표</b>, IoC)로 공격을 <b>탐지</b>하기입니다. 시험은 단원이 아니라 역량별로 배점되며, ${lst(M.SKILLS)}이(가) 각각 객관식 영역의 ${M.SKILL_W}를 차지합니다.</p>`,
    cam: { target: [ST.open - 0.2, 1.2, -0.6], az: -4, el: 26, dist: 44 }, lit: 'adversary', look: {}, scene: 'open',
    fig: "공격의 세 가지 경로",
  },
  {
    kicker: '1.1', title: "소셜 엔지니어링", sub: "기계가 아니라 사람을 조종하기",
    body: `
      <p class="lede"><b>소셜 엔지니어링</b> 공격은 심리적 전술로 사용자를 조종해 민감한 정보를 털어놓게 하거나, 악성 파일을 내려받게 하거나, 악성 링크를 클릭하게 만듭니다.</p>
      <p>표적이 정보를 털어놓게 하는 것을 <b>엘리시테이션(elicitation)</b>이라고 합니다. 나머지 두 행동은 공격자에게 표적의 기기로 들어가는 길이나, 표적이 비밀번호를 입력하는 페이지로 가는 길을 열어 줍니다.</p>
      <p>소셜 엔지니어링은 직접 만나서 할 수도 있지만, 흔히 <b>이메일</b>, <b>문자 메시지</b>, <b>소셜 미디어 메시지</b>로 이루어집니다. 그림은 채널마다 메시지를 하나씩 보내고, 그 메시지가 노리는 행동을 보여 줍니다. ${M.CHANNELS[0][1]}로는 ${M.ACTIONS[0]}, ${M.CHANNELS[1][1]}로는 ${M.ACTIONS[1]}, ${M.CHANNELS[2][1]}로는 ${M.ACTIONS[2]}입니다.</p>
      <p>기술적 결함은 필요 없습니다. 표적이 메시지가 시키는 대로 하면 공격이 성공합니다. 그래서 방어는 메시지를 알아보는 것에서 시작합니다.</p>`,
    cam: { target: [ST.se - 0.2, 2.2, 0], az: -4, el: 8, dist: 40 }, lit: 'channels', look: {}, scene: 'se',
    fig: "채널 셋, 행동 셋",
  },
  {
    kicker: '1.1', title: "협박과 긴급함", sub: "사람들이 생각하기도 전에 행동하는 이유",
    body: `
      <p class="lede">공격자는 두 가지 심리 전술을 자주 씁니다. <b>협박(intimidation)</b>은 따르지 않으면 나쁜 결과가 생긴다고 표적을 위협하는 것입니다. <b>긴급함(urgency)</b>은 표적이 서둘러 행동해야 할 이유를 만드는 것입니다.</p>
      <p>둘 다 흔한 심리 원리에 기대고 있습니다. 협박은 나쁜 결과를 피하려는 인간의 본능을 이용합니다. 공격자는 나쁜 결과에 주의를 끌어 <b>두려움</b>으로 표적을 행동하게 합니다. 긴급함은 시간이 급한 일에 빠르게 반응하는 자연스러운 반응을 이용합니다. 서둘러 답해야 한다고 느끼는 표적은 그 행동이 합리적이고 안전한지 따져 볼 <b>시간을 들이지 않습니다</b>.</p>
      <p>그림은 가상의 피싱 이메일에서 단서를 차례로 밝힙니다.</p>
      ${pre(M.EMAIL)}
      <p>긴급함: 제목과 본문에 다시 나오는 “${M.DEADLINE_H}시간 이내”. 협박: 계정이 “영구적으로 삭제”되고 파일이 “사라진다”는 말. 그리고 지표가 두 가지 더 있습니다. 발신자의 도메인 <code>papertrai1-support.example</code>은 l 대신 숫자 1을 써서 진짜 <code>papertrail.example</code>을 흉내 내고, 링크도 그 비슷하게 꾸민 도메인으로 연결됩니다.</p>
      <p>안전한 대응은 천천히 하는 것입니다. 메시지의 링크를 쓰지 말고, 직접 진짜 사이트나 앱에 들어가 확인하세요.</p>`,
    cam: { target: [ST.cues + 0.9, 2.4, 0], az: 0, el: 6, dist: 50 }, lit: 'cuetags', look: {}, scene: 'cues',
    fig: "피싱 이메일의 단서",
  },
  {
    kicker: '1.1', title: "피해자가 잃는 것", sub: "정보, 코드, 기기의 통제권",
    body: `
      <p class="lede">소셜 엔지니어링 공격의 피해는 피해자가 무엇을 넘겨주느냐에 달려 있습니다.</p>
      <p>사칭으로 이어질 수 있는 <b>개인 정보</b>: 이름, 전화번호, 주소, 직장, 반려동물 이름, 생일. 많은 웹사이트가 본인 확인용 <b>질문</b>으로 쓰는 정보와 같습니다. 그림에서 피해자의 ${M.INFO.map(([k]) => k).join(', ')}이(가) 공격자에게 넘어가고, 공격자는 “${M.CHALLENGE.q}”이라는 질문에 “${M.CHALLENGE.a}”로 답합니다.</p>
      <p><b>일회용 비밀번호</b>(OTP)나 로그인 코드 같은 <b>보안 정보</b>. 코드 ${M.OTP}이 있으면 공격자는 <b>피해자로서</b> 서비스에 로그인할 수 있습니다.</p>
      <p><b>악성코드.</b> 다운로드나 클릭 한 번으로 기기에 악성코드가 설치되어 웹 브라우저의 정보를 훔치거나(여기서는 ${lst(M.STOLEN)}), 피해자를 로그인 정보가 수집되는 웹사이트로 유도할 수 있습니다.</p>`,
    cam: { target: [ST.impact, 2.2, 0], az: 0, el: 8, dist: 36 }, lit: 'handed', look: {}, scene: 'impact',
    fig: "정보, 코드, 악성코드",
  },
  {
    kicker: '1.2', title: "비밀번호 공격의 징후", sub: "계정의 로그인 기록 읽기",
    body: `
      <p class="lede"><b>온라인 비밀번호 공격</b>에서 공격자는 흔한 비밀번호, 흔한 비밀번호 패턴, 또는 탈취한 비밀번호로 기기나 서비스에 로그인을 시도합니다.</p>
      <p>로그인 기록에서 보이는 징후는 <b>짧은 시간 안의 많은 실패한 시도</b>, <b>평소와 다른 시간</b>의 로그인 시도, <b>모르는 기기</b>에서의 시도입니다.</p>
      <p>가상 계정의 활동입니다.</p>
      ${pre([M.LOG_HEAD, ...M.LOG.map(M.logLine)])}
      <p>계정 주인은 알려진 노트북 한 대(${M.HOME.ip})로 주말과 저녁에 로그인합니다(그래프의 파란색). 그러다 화요일 이른 시각에 모르는 기기(${M.ATTACK.ip})에서 로그인 실패 ${M.failsFrom(M.ATTACK.ip)}번이 ${M.ATTACK.every}초 간격으로 이어지고, 처음부터 마지막까지 ${M.BURST_S}초가 걸립니다. 모든 징후가 한꺼번에 나타난 것입니다(빨간색). 뒤이은 성공이 기록에서 가장 나쁜 줄입니다. 공격이 통했고, 계정은 더 이상 주인만의 것이 아닙니다.</p>
      <p>이렇게 규칙적인 연속 시도는 사람이 입력한 것이 아니라 스크립트입니다. 방어하는 쪽은 IP 주소별, 분별 실패 횟수를 세어 이를 알아챕니다.</p>`,
    cam: { target: [ST.log - 1.6, 3.2, 0], az: 0, el: 4, dist: 64 }, lit: 'burst', look: {}, scene: 'log',
    fig: "연속된 로그인 실패",
  },
  {
    kicker: '1.2', title: "취약한 인증", sub: "패턴, 그리고 삶에서 만든 사전",
    body: `
      <p class="lede">많은 사람이 흔한 패턴으로 비밀번호를 만들고, 공격자는 그 패턴을 알고 있습니다.</p>
      <p>패턴은 이렇습니다. 단어를 하나나 둘 쓰고, 두 자리 숫자(흔히 연도)를 붙이고, 끝에 특수 문자를 둡니다. 가족이나 반려동물의 이름을 넣습니다. 개인적으로 의미 있는 날짜를 넣습니다.</p>
      <p>그래서 공격자는 표적에 대해 모은 개인 정보(생일, 기념일, 반려동물과 가족의 이름)로 가능한 비밀번호의 <b>사전</b>을 만들고, <b>자동화 도구</b>가 그것을 하나씩 차례로 입력합니다.</p>
      <p>그림에서 공격자는 가상 표적의 반려동물(${M.TARGET.pet}), 여동생(${M.TARGET.sister}), 출생 월과 연도(${M.TARGET.month}/${M.TARGET.born})를 알고 있습니다. ${D()}은(는) 후보 ${M.DICT.length}개를 만듭니다. 표적의 비밀번호 ${M.SECRET}은(는) 패턴을 그대로 따르며, ${M.HIT + 1}번째 추측입니다.</p>`,
    cam: { target: [ST.dict - 0.9, 2.6, 0], az: 0, el: 6, dist: 52 }, lit: 'dictionary', look: {}, scene: 'dict',
    fig: "개인 정보로 만든 사전",
  },
  {
    kicker: '1.2', title: "길고, 무작위이고, 고유하게", sub: "사전으로는 찾을 수 없는 비밀번호",
    body: `
      <p class="lede">사용자는 <b>길고</b>, <b>무작위이고</b>, <b>고유한</b> 비밀번호를 만들고, 이름, 날짜, 그 밖에 개인적으로 의미 있는 단어나 숫자는 피해야 합니다.</p>
      <p>길고 무작위이면 추측은 가망이 없어집니다. 그림은 공격자가 시도해야 하는 비밀번호의 수를 로그 눈금으로 셉니다. 가상으로 초당 ${M.RATE.toLocaleString('en-US')}번 추측하고, 평균적으로 올바른 비밀번호는 중간쯤에 나옵니다.</p>
      ${tbl(['password', 'possible', "평균 소요 시간"], M.KINDS.map(k => [`${k.name}<br><code>${esc(k.ex)}</code>`, `${k.how} = ${sci(k.count)}`, time(M.avgSeconds(k))]))}
      <p>패턴은 ${time(M.avgSeconds(KP))} 만에 뚫리고, 표적 본인의 단어로 만든 사전은 그보다 훨씬 작습니다. 무작위 단어 다섯 개는 약 ${time(M.avgSeconds(KF))}이 걸립니다.</p>
      <p><b>고유함</b>이 중요한 이유는 탈취된 비밀번호를 다른 사이트에도 시도하기 때문입니다. 침해된 사이트에서 재사용한 비밀번호는 추측이라고 할 수도 없습니다.</p>
      <p><b>비밀번호 관리자</b>가 강한 비밀번호(무작위 문자 16개 같은)를 생성하고 저장해 줄 수 있고, 사용자가 계정마다 길고 고유한 <b>패스프레이즈</b>를 만들 수도 있습니다.</p>`,
    cam: { target: [ST.strength + 0.2, 2.2, 0], az: 0, el: 6, dist: 30 }, lit: 'krandom', look: {}, scene: 'strength',
    fig: "시도해야 하는 비밀번호의 수",
  },
  {
    kicker: '1.2', title: "다중 인증", sub: "비밀번호만으로는 충분하지 않습니다",
    body: `
      <p class="lede">사용할 수 있으면 사용자는 <b>다단계 인증</b>(MFA)을 켜야 합니다. MFA는 비밀번호 외에 일회용 코드 같은 추가 신원 증명을 요구합니다.</p>
      <p>MFA는 보안의 추가 계층입니다. 추측되거나, 피싱당하거나, 탈취된 비밀번호만으로는 더 이상 계정이 열리지 않습니다.</p>
      <p>그림은 로그인 폼을 두 번 실행합니다. 탈취한 비밀번호를 가진 공격자는 첫 단계를 통과하지만, 계정 주인의 휴대폰으로 전송된 코드를 요구받고 그 코드는 공격자에게 없으므로 거부됩니다. 계정 주인은 같은 비밀번호를 입력한 뒤 휴대폰의 코드(${M.MFA_CODE}, 가상)를 입력하고 로그인합니다.</p>
      <p>1.1의 공격이 일회용 코드를 요구하는 이유 중 하나가 MFA입니다. 코드를 공격자에게 읽어 준 피해자는 두 번째 인증 요소까지 넘겨주는 셈입니다. 진짜 서비스는 절대 코드를 묻지 않습니다.</p>`,
    cam: { target: [ST.mfa - 0.2, 2.0, 0], az: 0, el: 8, dist: 28 }, lit: 'factor', look: {}, scene: 'mfa',
    fig: "탈취된 비밀번호, 그다음 코드",
  },
  {
    kicker: '1.3', title: "공격자", sub: "숙련도와 동기",
    body: `
      <p class="lede">공격자는 <b>숙련도</b>에 따라 분류할 수 있습니다.</p>
      <p><b>저숙련 공격자</b>는 온라인에서 구매할 수 있는, 다른 사람이 만든 악성 사이버 도구에 의존합니다. 이들이 쓰는 도구는 <b>알려진 취약점</b>을 악용합니다.</p>
      <p><b>고숙련 공격자</b>는 새로운 악성 사이버 도구를 만들거나 기존 도구를 수정해 새로운 방어 기술과 도구에 적응할 수 있습니다. 또한 <b>제로데이</b>라고 하는, 문서화되지 않은 취약점을 발견할 수 있습니다.</p>
      <p>그림에서 저숙련 공격자는 도구를 사서 시스템의 알려진 취약점 ${M.KNOWN_VULNS}개 중 하나에 씁니다. 고숙련 공격자는 도구를 직접 만들고 아무도 목록에 올리지 않은 취약점을 찾습니다.</p>
      <p>공격자에게는 다양한 <b>동기</b>도 있습니다. ${lst(M.MOTIVES)}. 공격자가 누구이고 왜 그러는지를 알면 방어하는 쪽은 그들이 무엇을 얼마나 집요하게 공격할지 가늠할 수 있습니다.</p>`,
    cam: { target: [ST.adv - 1.4, 2.2, 0], az: 0, el: 10, dist: 50 }, lit: 'highskill', look: {}, scene: 'adv',
    fig: "저숙련과 고숙련",
  },
  {
    kicker: '1.3', title: "이블 트윈", sub: "비슷하게 꾸민 무선 네트워크",
    body: `
      <p class="lede"><b>이블 트윈(evil twin)</b> 공격에서 공격자는 표적 네트워크와 비슷하거나 같은 서비스 세트 식별자(SSID, 네트워크의 이름)를 가진 무선 액세스 포인트(WAP)를 직접 설치합니다.</p>
      <p>피해자는 모르고 이블 트윈을 선택해 연결할 수 있고, 그러면 공격자가 네트워크 트래픽을 가로챌 수 있습니다. 그림에서 카페의 네트워크(가상)는 “${M.SSID.real}”이고, 그 옆의 공격자 네트워크는 “${M.SSID.twin}”입니다. 노트북이 이블 트윈에 접속하고 모든 패킷이 공격자의 손을 거칩니다.</p>
      <p>공격자가 읽을 수 있는 것은 프로토콜에 따라 다릅니다. <b>HTTPS 같은 암호화된 프로토콜을 쓰는 트래픽은 읽을 수 없고</b>, 그 패킷은 봉인된 채로 남습니다. 암호화되지 않은 <b>DNS 쿼리</b>(노트북이 ${M.DNSQ}의 위치를 묻는 것)는 읽을 수 있고, 피해자가 방문하는 사이트를 보여 줍니다.</p>
      <p>방어책은 접속하는 무선 네트워크의 이름이 접속하려는 네트워크의 이름과 <b>정확히 일치</b>하는지 확인하는 것입니다. 가짜 네트워크는 계정 비밀번호를 요구하는 가짜 로그인 페이지(캡티브 포털)를 보여 줄 수도 있으니, 비밀번호를 입력하지 마세요.</p>`,
    cam: { target: [ST.twin - 0.6, 1.2, 0.4], az: -4, el: 30, dist: 44 }, lit: 'eviltwin', look: {}, scene: 'twin',
    fig: "이블 트윈",
  },
  {
    kicker: '1.3', title: "재밍과 워 드라이빙", sub: "또 다른 두 가지 무선 공격",
    body: `
      <p class="lede"><b>재밍(jamming)</b> 공격에서 공격자는 무선 네트워크와 같은 주파수 범위의 강한 전자기(EM) 신호로 한 지역을 가득 채웁니다.</p>
      <p>재밍 신호는 액세스 포인트(AP)와 사용자 사이의 정상 트래픽을 막습니다. 사용자가 자원에 접근하지 못하게 하는 공격이 <b>서비스 거부</b>(DoS) 공격입니다. 그림의 왼쪽에서 재머가 켜져 있는 동안 사용자의 트래픽이 멈춥니다.</p>
      <p><b>워 드라이빙(war driving)</b> 공격에서 공격자는 표적 주변을 차로 다니거나 걸어 다니며 무선 네트워크 <b>비콘</b>, 즉 액세스 포인트가 내보내는 알림을 찾아냅니다.</p>
      <p>감지된 신호는 공격자에게 쓰이는 무선 네트워크의 종류(여기서는 가상의 “${M.BEACON.ssid}”, ${M.BEACON.security})를 알려 주고, 신호가 <b>건물 밖</b>까지 어디로 뻗는지 보여 줍니다. 오른쪽에서 자동차는 한 바퀴의 약 ${Math.round(M.HEARD_FRAC * 100)}% 동안 직원용 네트워크 신호를 듣는데, 모두 벽 바깥입니다. 공격자가 안에 들어가지 않고도 작업할 수 있는 장소입니다.</p>`,
    cam: { target: [ST.jam + 1.0, 0.6, 0], az: -2, el: 38, dist: 64 }, lit: 'jammer', look: {}, scene: 'jam',
    fig: "재머, 그리고 비콘을 엿듣는 자동차",
  },
  {
    kicker: '1.3', title: "공용 Wi-Fi에서 데이터 보호하기", sub: "암호화, 그리고 VPN",
    body: `
      <p class="lede">대부분의 인터넷 프로토콜은 네트워크 트래픽을 보호하기 위해 암호화되어 있습니다. 하지만 모든 것이 그런 것은 아니어서, 사람들은 암호화되지 않은 Wi-Fi 네트워크에 아예 접속할지 정할 때 <b>데이터의 민감도</b>를 따져 볼 수 있습니다.</p>
      <p><b>DNS 쿼리</b> 같은 일부 데이터는 암호화되지 않은 네트워크에서 취약할 수 있습니다. 근처의 누구든, 또는 네트워크 소유자가 어떤 사이트를 방문하는지 알 수 있습니다.</p>
      <p>개인은 <b>가상 사설망</b>(VPN)을 고려할 수 있습니다. VPN은 모든 트래픽을 VPN 운영자의 시스템까지 암호화합니다. 그림에서 트래픽은 터널 안을 지나 카페의 액세스 포인트와 서비스 제공자를 거치는데, 이들은 암호화된 데이터만 볼 수 있습니다.</p>
      <p>VPN이 트래픽을 모든 사람에게 보이지 않게 하는 것은 아닙니다. 트래픽은 VPN 서버에서 복호화되므로 <b>VPN 제공자는 트래픽을 볼 수 있습니다</b>. VPN은 신뢰를 카페와 서비스 제공자에서 VPN 운영자로 옮기는 것입니다.</p>
      <p>이를 종합한 습관은 이렇습니다. 이름이 접속하려는 네트워크와 정확히 일치하는 네트워크에만 접속하고, HTTPS 같은 암호화된 연결을 선호하며, 데이터가 중요할 때는 VPN을 쓰세요.</p>`,
    cam: { target: [ST.vpn, 0.8, 0], az: -4, el: 20, dist: 50 }, lit: 'tunnel', look: {}, scene: 'vpn',
    fig: "VPN 터널",
  },
  {
    kicker: '1.4', title: "AI로 복제한 목소리", sub: "사칭, 그리고 공유된 비밀",
    body: `
      <p class="lede">공격자는 사람의 기존 <b>음성과 이미지 샘플</b>을 활용해 그 사람의 디지털 아바타를 만드는 AI 기반 도구를 쓸 수 있습니다.</p>
      <p>이런 도구로 공격자는 전화나 화상 통화에서 누군가를 사칭해 금전적 손실이나 민감하거나 사적인 정보의 유출을 일으킬 수 있습니다. <b>음성 기반 인증</b>을 도입하는 조직이 늘면서 음성 사칭의 잠재적 영향은 더 커졌습니다.</p>
      <p>그림(가상)에서는 공개 동영상 ${M.POSTS}개에서 얻은 십 대의 목소리 ${M.VOICE_S}초면 도구가 그것을 복제하기에 충분합니다. 복제된 목소리가 친척에게 전화해 다급하게 보석금을 요구합니다.</p>
      <p>보호책은 가까운 친구, 친척과 <b>공유된 비밀</b>을 정해 두는 것입니다. 두 사람만 아는 비밀 단어나 문구로, 중요한 상황에서 서로를 인증하는 데 씁니다. 친척이 그 단어를 물으면 복제된 목소리는 대답하지 못합니다.</p>
      <p>그리고 <b>MFA</b>를 켜세요. 공격자가 음성 인증을 쓰는 시스템에 들어가려고 목소리를 복제하더라도, 두 번째 인증 요소를 요구하면 막을 수 있습니다.</p>`,
    cam: { target: [ST.clone - 1.4, 2.6, 0], az: 0, el: 6, dist: 50 }, lit: 'fakecall', look: {}, scene: 'clone',
    fig: "복제된 목소리가 전화를 겁니다",
  },
  {
    kicker: '1.4', title: "공격에 쓰이는 생성형 AI", sub: "피싱, 유출, 오염, 정찰",
    body: `
      <p class="lede"><b>거대 언어 모델</b>(LLM) 같은 생성형 AI 도구는 여러 면에서 공격자를 돕습니다.</p>
      <p><b>어떤 언어로든 피싱.</b> 부자연스러운 언어는 모국어 화자가 아닌 사람이 쓴 피싱을 알아보는 단서였습니다. LLM을 쓰면 어떤 표적 언어로 쓴 메시지든 모국어 화자가 쓴 것처럼 읽혀서 그 단서가 사라집니다.</p>
      <p><b>정보 추출.</b> 공격자는 LLM에서 보안 정보나 민감한 정보를 끌어내는 프롬프트를 만들 수 있습니다. 그런 정보는 <b>사용자 입력</b>과 모델을 학습시킨 대규모 데이터 세트에서 나올 수 있습니다. <b>오염(poisoning).</b> 공격자는 잘못된 정보가 담긴 웹사이트를 게시하거나 수정해 LLM의 학습 세트에 포함되게 하고, 모델이 그것을 반복하게 만들 수 있습니다(그림에서는 가짜 고객센터 전화번호).</p>
      <p><b>정찰과 코드.</b> AI 도구는 인터넷을 스캔해 표적이 소셜 미디어와 공개 웹사이트에 올린 것을 모을 수 있고, AI 코딩 도구는 새로운 악성코드를 작성하거나, 애플리케이션 코드를 악의적으로 동작하도록 수정하거나, 대규모 코드베이스에서 취약점을 찾는 것을 도울 수 있습니다.</p>
      <p>보호책: 챗봇이나 가상 비서 같은 AI 도구에 개인 정보나 민감한 정보를 입력하지 말고(사용자 입력을 학습에 되돌려 쓰는 도구도 있습니다), AI의 출력을 신중하게 평가하며 평판이 좋고 안정적이며 AI 기반이 아닌 출처로 검증하세요.</p>`,
    cam: { target: [ST.llm - 1.0, 2.8, 0], az: 0, el: 6, dist: 50 }, lit: 'llm', look: {}, scene: 'llm',
    fig: "사용자를 겨냥해 쓰이는 LLM",
  },
  {
    kicker: '1.5', title: "검토자와 함께하는 방어 속 AI", sub: "설정, 코드, 탐지 규칙",
    body: `
      <p class="lede">방어하는 쪽도 AI 기반 도구를 쓰며, 규칙은 매번 같습니다. 아는 것이 많은 사람이 추천 사항을 사용하기 전에 검토합니다.</p>
      <p>AI 도구는 방화벽 규칙이나 접근 통제 같은 <b>보안 설정</b>을 검토하고 더 안전한 옵션을 추천할 수 있으며, 이는 전문성 있는 <b>보안 기술자</b>가 확인합니다. <b>애플리케이션 코드</b>를 분석해 취약점을 찾고 완화책을 추천할 수 있으며, 이는 전문성 있는 <b>프로그래머</b>가 검토합니다. <b>자동 탐지 시스템의 규칙</b>을 제안할 수 있으며, 이는 추가되기 전에 전문성 있는 <b>탐지 엔지니어</b>가 검토합니다.</p>
      <p>그림(가상)에서 도구는 추천 사항 ${M.RECS.length}개를 냅니다.</p>
      ${tbl(['recommendation', "검토자", 'result'], M.RECS.map(r => [`${r.kind}: ${r.text}`, r.who, r.ok ? 'approved' : 'rejected']))}
      <p>${M.APPLIED}은(는) 타당해서 실제 시스템에 반영됩니다. 마지막 추천은 모든 사용자를 파일 서버에서 차단하게 되므로 기술자가 거부합니다. 도구는 빠르지만, 검토자는 시스템이 무엇을 위한 것인지 압니다.</p>`,
    cam: { target: [ST.review - 0.8, 2.2, 0], az: 0, el: 10, dist: 46 }, lit: 'reviewer', look: {}, scene: 'review',
    fig: "모든 추천 사항을 검토",
  },
  {
    kicker: '1.5', title: "더 빠르고 정확한 탐지", sub: "수백만 건의 이벤트, 몇 개의 경보",
    body: `
      <p class="lede">네트워크에서 매일 일어나는 수백만 건의 디지털 이벤트 중 일부는 공격자의 활동일 가능성이 있습니다. 사람이 그 모두를 꼼꼼히 살펴볼 수는 없습니다.</p>
      <p>가상의 네트워크가 하루에 이벤트 ${n0(M.EVENTS)}건을 기록합니다. 분당 한 건을 꼼꼼히 보는 분석가는 ${M.SHIFT_H}시간 근무에 ${M.PER_SHIFT}건을 처리합니다. 하루치 이벤트를 보려면 근무 ${n0(M.DAYS_ALL)}회가 필요합니다.</p>
      <p>AI 기반 도구는 디지털 이벤트를 빠르게 분석해 악의적일 가능성이 높은 것과 무해한 것을 가르도록 <b>학습</b>시킬 수 있습니다. 도구가 그중 ${(M.FLAG_RATE * 100).toFixed(2)}%를 표시하면 하루 ${n0(M.FLAGGED)}건이며, 분석가 한 명이 근무 한 번에 볼 수 있는 양입니다.</p>
      <p>도구는 악의적일 가능성이 높은 활동이 탐지되면 사이버 보안 담당자에게 <b>경보</b>를 보내거나, 그 유형에 따라 <b>특정 시정 조치</b>를 취하도록 프로그래밍할 수 있습니다. 그림에서는 주소 ${M.BLOCKED_IP}을(를) 차단합니다.</p>
      <p>그래서 위협 탐지 및 대응 팀은 악의적 활동을 잡아 빠르게 개입해, 디지털 인프라와 데이터의 손실, 피해, 손상, 파괴를 막습니다.</p>`,
    cam: { target: [ST.triage - 2.4, 1.6, 0], az: 0, el: 14, dist: 46 }, lit: 'sorter', look: {}, scene: 'triage',
    fig: "경보로 분류된 이벤트",
  },
];
function D() { return `단어 ${M.D_WORDS.length}개 × 숫자 ${M.D_NUMS.length}개(${M.D_NUMS.join(', ')}) × 기호 ${M.D_SYMS.length}개(${M.D_SYMS.join(' ')})`; }

const at = (s, k) => M.U(s, k);
export const PLATES = {
  target: { text: "표적: 사람 하나와 노트북 하나. 각 경로는 사람, 비밀번호, 또는 네트워크를 통해 작동합니다.", facts: () => [['avenues', M.AVENUES.length]] },
  adversary: { text: "공격자: 가장 쉬운 길을 시도합니다.", facts: s => [['now', M.AVENUES[M.openAt(at(s, 'open')).k][2]]] },
  msg: { text: "소셜 엔지니어링: 표적이 클릭하거나, 내려받거나, 털어놓게 만들려고 설계한 메시지.", facts: () => [["단원 주제", '1.1']] },
  login: { text: "취약한 인증: 자동화 도구가 비밀번호가 맞을 때까지 추측합니다.", facts: () => [["단원 주제", '1.2']] },
  wifi: { text: "공용 Wi-Fi: 카페와 비슷한 이름으로 공격자가 운영하는 네트워크.", facts: () => [['real', `“${M.SSID.real}”`], ['fake', `“${M.SSID.twin}”`]] },
  seadv: { text: "공격자는 심리적 전술로 표적의 행동을 공략합니다.", facts: () => [['tactics', "협박, 긴급함"]] },
  victim: { text: "표적에게 행동 하나가 요구됩니다.", facts: () => M.ACTIONS.map((a, i) => [`${i + 1}`, a]) },
  channels: { text: "소셜 엔지니어링은 흔히 이메일, 문자 메시지, 소셜 미디어 메시지로 이루어지며, 직접 만나서 할 수도 있습니다.", facts: s => [['now', M.CHANNELS[M.seAt(at(s, 'se')).k][1]]] },
  action: { text: "공격자가 원하는 것: 정보(엘리시테이션), 악성 파일 다운로드, 또는 악성 링크 클릭.", facts: s => [['now', M.ACTIONS[M.seAt(at(s, 'se')).k]]] },
  email: { text: "가상의 피싱 이메일. 서비스와 두 도메인은 모두 지어낸 것입니다(.example은 예시용으로 예약되어 있습니다).", facts: () => [['sender', 'papertrai1-support.example'], ["진짜 도메인", 'papertrail.example']] },
  cuetags: { text: "지표: 긴급함과 협박(전술), 비슷하게 꾸민 발신자와 비슷하게 꾸민 링크.", facts: s => { const c = M.CUES[M.cuesAt(at(s, 'cues')).k]; return [['cue', c.kind], ['what', c.what]]; } },
  clock: { text: "긴급함: 확인하려고 멈추기 전에 지금 행동해야 하는 이유.", facts: () => [['deadline', `${M.DEADLINE_H} hours`]] },
  victim2: { text: "피해자가 무언가를 넘겨줍니다. 정보, 코드, 또는 악성코드를 실행하는 클릭.", facts: s => [['now', M.IMPACTS[M.impactAt(at(s, 'impact')).k]]] },
  adv2: { text: "그러면 공격자가 피해자인 것처럼 행동합니다.", facts: () => [["본인 확인 질문의 답", M.CHALLENGE.a], ["일회용 코드", M.OTP]] },
  account: { text: "피해자의 계정: 본인 확인 질문과 일회용 코드가 계정과 공격자 사이를 막고 있지만, 피해자가 넘겨주면 소용이 없습니다.", facts: () => [['challenge', M.CHALLENGE.q]] },
  handed: { text: "넘겨준 것이 영향을 정합니다. 사칭, 피해자로 로그인, 또는 악성코드가 실행되는 기기.", facts: () => [['information', M.INFO.map(([k]) => k).join(', ')], ['code', M.OTP], ['malware', M.MALWARE]] },
  logbook: { text: "가상 계정의 로그인 기록: 요일과 시간, IP 주소, 기기, 결과.", facts: () => [['entries', M.LOG.length], ['failed', M.LOG.filter(e => !e.ok).length]] },
  burst: { text: "온라인 비밀번호 공격의 징후가 한꺼번에 나타남: 짧은 시간의 많은 실패, 평소와 다른 시간, 모르는 기기.", facts: () => [["IP 주소", M.ATTACK.ip], ["실패한 시도", M.failsFrom(M.ATTACK.ip)], ['over', `${M.BURST_S} s`], ['then', "성공 한 번"]] },
  known: { text: "계정 주인 본인의 로그인: 알려진 노트북 한 대, 저녁과 주말.", facts: () => [["IP 주소", M.HOME.ip], ['device', "알려진 노트북"]] },
  personal: { text: "표적에 대해 모은 개인 정보(가상).", facts: () => [['pet', M.TARGET.pet], ['sister', M.TARGET.sister], ['born', `${M.TARGET.month}/${M.TARGET.born}`]] },
  pattern: { text: "흔한 패턴: 단어 한두 개, 두 자리 숫자(흔히 연도), 끝에 특수 문자.", facts: () => [['example', M.SECRET]] },
  dictionary: { text: "표적의 단어, 숫자, 흔한 기호의 모든 조합.", facts: () => [['candidates', M.DICT.length], ["맞는 것", `number ${M.HIT + 1}`]] },
  tool: { text: "자동화 도구가 후보를 하나씩 차례로 입력합니다.", facts: s => { const d = M.dictAt(at(s, 'dict')); return [["지금까지의 추측", d.open ? M.HIT + 1 : Math.max(0, d.guess + 1)]]; } },
  tlogin: { text: "표적의 로그인. 일치하는 추측에서 열립니다.", facts: s => [['state', M.dictAt(at(s, 'dict')).open ? `${M.SECRET}이(가) 엶` : 'locked']] },
  kpattern: { text: `흔한 패턴: ${KP.how}.`, facts: () => [['possible', sci(KP.count)], ["평균 소요 시간", time(M.avgSeconds(KP))]] },
  kphrase: { text: `무작위 단어 다섯 개로 만든 패스프레이즈: ${KF.how.replace(/<[^>]+>/g, '')}.`, facts: () => [['possible', sci(KF.count)], ["평균 소요 시간", time(M.avgSeconds(KF))]] },
  krandom: { text: "비밀번호 관리자가 생성하는 것 같은 무작위 문자 열여섯 개.", facts: () => [['possible', sci(KR.count)], ["평균 소요 시간", time(M.avgSeconds(KR))]] },
  form: { text: "MFA 로그인: 비밀번호, 그다음 일회용 코드.", facts: s => { const m = M.mfaAt(at(s, 'mfa')); return [['who', m.side ? 'owner' : 'adversary'], ['result', m.end > 0.5 ? (m.side ? "로그인됨" : 'denied') : '…']]; } },
  mfaadv: { text: "탈취한 비밀번호를 가진 공격자. 두 번째 인증 요소가 없으면 충분하지 않습니다.", facts: () => [['has', 'password'], ['lacks', "코드"]] },
  owner: { text: "계정 주인은 두 요소를 모두 갖고 있습니다. 비밀번호와 코드를 받는 휴대폰.", facts: () => [['code', M.MFA_CODE]] },
  factor: { text: "두 번째 인증 요소: 계정 주인의 휴대폰으로 보내는 일회용 코드, 추가 신원 증명.", facts: () => [['code', M.MFA_CODE]] },
  system: { text: "알려진 취약점이 있는 시스템, 그리고 문서화되지 않은 취약점 하나.", facts: () => [['known', M.KNOWN_VULNS], ['undocumented', 1]] },
  zeroday: { text: "제로데이: 고숙련 공격자가 찾아낸, 문서화되지 않은 취약점.", facts: () => [['documented', 'no']] },
  lowskill: { text: "저숙련: 온라인에서 구매한 다른 사람이 만든 도구에 의존하며, 도구는 알려진 취약점을 악용합니다.", facts: () => [['tool', 'bought'], ['target', "알려진 취약점"]] },
  highskill: { text: "고숙련: 새로운 방어에 적응하도록 도구를 만들거나 수정하고, 제로데이를 발견할 수 있습니다.", facts: () => [['tool', "직접 만들거나 수정함"], ['target', "제로데이도"]] },
  twinlaptop: { text: "고객의 노트북: 이름만 보고 지시받은 네트워크에 접속합니다.", facts: () => M.NEARBY.map((n, i) => [`network ${i + 1}`, n]) },
  realap: { text: "카페의 진짜 액세스 포인트(가상).", facts: () => [['SSID', M.SSID.real]] },
  eviltwin: { text: "이블 트윈: 비슷한 SSID를 가진 공격자의 액세스 포인트. 이를 거쳐 보내는 모든 것이 가로채일 수 있습니다.", facts: () => [['SSID', M.SSID.twin], ["차이:", "하이픈 하나"]] },
  internet: { text: "나머지 인터넷: 트윈이 트래픽을 그대로 전달하므로 피해자는 아무것도 알아채지 못합니다.", facts: () => [] },
  traffic: { text: "HTTPS 패킷은 봉인된 채로 남아 공격자가 읽을 수 없습니다. 암호화되지 않은 DNS 쿼리는 읽을 수 있습니다.", facts: s => { const u = at(s, 'twin'); let k = -1; for (let j = 0; j < M.TWIN_PK; j++) if (M.twinPacket(u, j) >= 0) k = j; return [['packet', k < 0 ? '—' : M.isHttps(k) ? "HTTPS: 읽을 수 없음" : `DNS: ${M.DNSQ}`]]; } },
  jamnet: { text: "무선 네트워크: 액세스 포인트와 사용자의 기기.", facts: s => [['traffic', M.jamAt(at(s, 'jam')).jam > 0.5 ? 'blocked' : 'flowing']] },
  jammer: { text: "재머가 네트워크의 주파수 범위에서 강한 EM 신호로 지역을 가득 채웁니다: 서비스 거부.", facts: s => [['jamming', M.jamAt(at(s, 'jam')).jam > 0.5 ? 'on' : 'off']] },
  building: { text: "표적의 건물. 직원용 네트워크의 신호가 벽 바깥까지 뻗습니다(음영 부분).", facts: () => [['SSID', M.BEACON.ssid], ['security', M.BEACON.security]] },
  wardriver: { text: "워 드라이버가 표적 주변을 돌며 비콘을 엿듣습니다.", facts: s => { const p = M.lapPoint(at(s, 'jam')); return [['beacon', M.heard(p) ? 'heard' : "들리지 않음"], ["한 바퀴 중 신호가 들린 비율", `${Math.round(M.HEARD_FRAC * 100)}%`]]; } },
  hops: { text: "웹사이트로 가는 트래픽의 경로: 카페의 액세스 포인트, 서비스 제공자, VPN 서버.", facts: () => M.VPN_HOPS.map(([, n], i) => [`${i + 1}`, n]) },
  tunnel: { text: "VPN은 VPN 운영자의 시스템까지 모든 트래픽을 암호화합니다.", facts: () => [["암호화되는 구간", "카페, 서비스 제공자"], ["읽을 수 있는 곳", "VPN 서버"]] },
  vpnpk: { text: "내 트래픽: 터널 안에서는 봉인되어 있고, VPN 서버 이후에는 VPN 제공자를 포함해 읽을 수 있습니다.", facts: () => [] },
  posts: { text: "공개 동영상: 누구나 수집할 수 있는 음성 샘플(가상).", facts: () => [...M.SAMPLE_S.map((v, i) => [`post ${i + 1}`, `${v} s`]), ['total', `${M.VOICE_S} s`]] },
  voicetool: { text: "샘플로 목소리의 디지털 복제본을 만드는 AI 기반 도구.", facts: () => [] },
  fakecall: { text: "복제된 목소리가 친척에게 전화해 돈을 요구합니다.", facts: () => [["다음과 똑같은 소리", "표적 본인"]] },
  relative: { text: "친척은 익숙한 목소리를 듣기 때문에 목소리는 아무것도 증명하지 못합니다.", facts: () => [] },
  secret: { text: "공유된 비밀: 두 사람만 아는 단어나 문구로, 중요한 통화에서 서로 묻습니다.", facts: () => [["복제본이 아는 경우", 'no']] },
  llm: { text: "거대 언어 모델: 대규모 데이터 세트로 학습하고, 일부 도구에서는 사용자의 프롬프트로도 학습합니다.", facts: s => [['step', M.LLM_STEPS[M.llmAt(at(s, 'llm')).k]]] },
  webpages: { text: "학습 데이터가 될 수 있는 웹 페이지들. 하나에는 잘못된 정보가 심어져 있습니다.", facts: () => [['planted', M.FALSE_FACT]] },
  prompt: { text: "개인 정보가 담긴 사용자의 프롬프트. 일부 도구는 이를 학습용으로 보관합니다.", facts: () => [['typed', M.PROMPT_SECRET]] },
  llmadv: { text: "공격자가 프롬프트를 조작해 민감한 정보를 다시 끄집어냅니다.", facts: () => [] },
  phish: { text: "LLM이 쓴 피싱: 어떤 언어로든 유창하므로 부자연스러운 표현이 더는 단서가 되지 않습니다.", facts: () => M.LANGS.map(([l, t]) => [l, t]) },
  aitool: { text: "방화벽 규칙, 접근 통제, 코드, 탐지 규칙을 검토하는 AI 기반 도구.", facts: () => [['recommendations', M.RECS.length]] },
  reviewer: { text: "전문성 있는 사람이 모든 추천 사항을 사용하기 전에 확인합니다.", facts: s => { const r = M.RECS[M.reviewAt(at(s, 'review')).k]; return [['reviewer', r.who], ['decision', r.ok ? 'approved' : 'rejected']]; } },
  production: { text: "실제 시스템: 검토를 거쳐 승인된 변경만 반영됩니다.", facts: () => [['applied', `${M.APPLIED} of ${M.RECS.length}`]] },
  rec: { text: "진행 중인 추천 사항 하나.", facts: s => { const r = M.RECS[M.reviewAt(at(s, 'review')).k]; return [[r.kind, r.text]]; } },
  events: { text: "네트워크가 기록하는 이벤트: 로그인, 연결, 파일 읽기(가상의 숫자).", facts: () => [["하루", n0(M.EVENTS)], ["모두 읽는 데 필요한 분석가 근무 횟수", n0(M.DAYS_ALL)]] },
  sorter: { text: "악의적일 가능성이 높은 이벤트와 무해한 이벤트를 빠르게 가르도록 학습된 AI 기반 도구.", facts: () => [['flagged', `${(M.FLAG_RATE * 100).toFixed(2)}%`], ["하루 경보 수", n0(M.FLAGGED)]] },
  alerts: { text: "악의적일 가능성이 높다고 분류되어 경보로 전달되는 이벤트.", facts: () => [["하루", n0(M.FLAGGED)]] },
  analyst: { text: "보안 분석가: 한 근무에 수백 건의 이벤트를 살펴볼 수 있지만, 수백만 건은 못 봅니다.", facts: () => [["근무당", M.PER_SHIFT]] },
  response: { text: "특정 유형의 활동에 대해 도구가 스스로 취하는 시정 조치: 출처 차단.", facts: () => [['blocked', M.BLOCKED_IP]] },
};
