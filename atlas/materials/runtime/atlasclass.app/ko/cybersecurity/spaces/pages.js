// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every organization, person, log and dollar figure is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const usd = v => `$${v.toLocaleString('en-US')}`;
const R = M.RESP;
const cap = s => s[0].toUpperCase() + s.slice(1);
const pre = lines => `<pre class="code">${lines.join('\n')}</pre>`;
const logLines = M.DOORLOG.map(([t, b, s], i) => (M.FLAGGED.includes(i) ? `<span class="r">${t}  door SRV-1  badge ${b}  open ${s.toFixed(1)} s</span>` : `${t}  door SRV-1  badge ${b}  open ${s.toFixed(1)} s`));
const flagged = M.FLAGGED.map(i => M.DOORLOG[i]);
const [rHigh, rMod, rLow] = M.PRISK;

export const PAGES = [
  {
    kicker: "2장", title: "공간 보안", sub: "위험, 통제, 물리 보안",
    body: `
      <p class="lede">기기에 물리적으로 접근할 수 있는 공격자는 그 기기를 보호하는 기술적 통제를 상당수 우회할 수 있습니다. 물리적 공간을 지키는 것은 방어의 첫 번째 계층입니다.</p>
      <p>그림은 (가상의) 사무실입니다. 직원이 로비에서 출입증으로 문을 통과하고, 공격자는 문이 닫히기 전에 바로 뒤따라 들어갑니다. 복도를 지켜보는 사람은 없고, 서버실 문에는 잠금장치가 없습니다. ${M.ADV[M.ADV.length - 2][0]}초 뒤 공격자는 비밀번호를 추측하거나 방화벽을 통과하지 않고도 서버 앞에 서 있습니다.</p>
      <p>공간의 약점을 알아보려면 공격자처럼 생각해 보세요. 여기에서 가치 있는 것은 무엇이고, 누가 그것을 원하며, 어떤 약점 때문에 그것에 닿을 수 있을까요?</p>
      <p>이 단원은 AP Cybersecurity의 2단원 공간 보안입니다. 먼저 과정 전체에서 쓰는 개념(2.1), 즉 누가 어떻게 공격하는지, 위험을 어떻게 평가하고 관리하는지, 보안 통제를 어떻게 고르는지를 설명합니다. 그다음 이를 건물에 적용합니다. 물리적 공격과 취약점(2.2), 공간 보호(2.3), 물리적 침해 탐지(2.4)입니다. 시험은 단원이 아니라 역량별로 배점됩니다. 위험 분석, 위험 완화, 공격 탐지가 각각 객관식 영역의 25–40%입니다.</p>`,
    cam: { target: [ST.plan, 0, 0.4], az: -4, el: 58, dist: 54 }, lit: 'people', look: {}, scene: 'plan',
    fig: "테일게이팅으로 사무실에 들어가기",
  },
  {
    kicker: '2.1', title: "소셜 엔지니어링", sub: "일부러 가하는 압박",
    body: `
      <p class="lede">소셜 엔지니어는 심리적 전술로 표적을 조종해 원하는 행동을 하게 만듭니다. 비밀번호를 알려 주게 하거나, 문을 잡아 주게 하거나, 드라이브를 꽂게 하는 식입니다.</p>
      <p>그림의 메시지(가상)는 일곱 가지 전술을 쓰며, 한 번에 하나씩 밝혀집니다.</p>
      <ul>
        <li><b>프리텍스팅(Pretexting)</b>: 표적에게 연락할 그럴듯한 이유(메일함 이전).</li>
        <li><b>권위(Authority)</b>: 표적에게 권한을 가진 사람을 사칭하거나 그 사람의 지시를 전달함(최고정보책임자).</li>
        <li><b>협박(Intimidation)</b>: 요구에 응하지 않으면 생길 부정적 결과를 말함(계정 잠금과 보고).</li>
        <li><b>합의(Consensus)</b>: 사회적 압력으로, 다른 모두가 하고 있다고 표적이 믿게 함.</li>
        <li><b>희소성(Scarcity)</b>: 수량이 한정되어 있다는 느낌(자리 10개뿐).</li>
        <li><b>친밀감(Familiarity)</b>: 표적과 가까운 사람인 척하거나 그 사람을 아는 척해서 신뢰를 빌림.</li>
        <li><b>긴급함(Urgency)</b>: 부정적 결과를 피하려면 빠르게 행동해야 하는 마감 시한(오늘 오후 3시).</li>
      </ul>
      <p>전술들은 함께 작동합니다. 긴급함과 협박은 확인할 시간을 주지 않고, 권위와 친밀감은 확인하는 것을 무례하게 느끼게 합니다.</p>`,
    cam: { target: [ST.pressure + 1.2, 1.6, 0], az: -2, el: 8, dist: 34 }, lit: 'cue', look: {}, scene: 'pressure',
    fig: "메시지 하나에 담긴 일곱 가지 전술",
  },
  {
    kicker: '2.1', title: "공격자", sub: "누가 공격하는지, 그리고 왜",
    body: `
      <p class="lede">누가 공격할 가능성이 높고 왜 그러는지 알면, 방어하는 쪽은 그들이 무엇을 노리고 얼마나 집요하게 시도할지 알 수 있습니다.</p>
      <p><b>스크립트 키디(script kiddie)</b>는 다른 사람이 개발한 도구가 어떻게 작동하는지 이해하지 못한 채 쓰는 저숙련 공격자입니다. 흔히 탐욕이나 인정받고 싶은 욕구가 동기입니다.</p>
      <p><b>핵티비스트(hacktivist)</b>는 사회적, 정치적, 개인적 명분이 동기입니다. 자신의 명분을 지지하거나 해롭다고 생각하는 것을 막으려고 컴퓨터와 네트워크를 침해하며, 목표가 불법적 방법을 정당화한다고 믿습니다.</p>
      <p><b>내부자(insider)</b>는 이미 정당한 자격 증명과 시스템 및 데이터 접근 권한이 있어서 특별한 위협입니다. 그림에서 내부자는 벽 안쪽에 서 있습니다. 악의적인 제3자에게 포섭될 수 있고, 탐욕이나 복수가 동기일 수 있습니다.</p>
      <p><b>사이버 테러리스트(cyberterrorist)</b>는 정치나 신념이 동기이며, 전력망, 정수 시설, 그 밖의 민간 기반 시설을 공격하는 등 지역 사회, 지역, 국가 전체를 교란하려 합니다. 독자적으로 또는 정부나 범죄 조직을 위해 움직입니다.</p>
      <p><b>초국가적 범죄 조직(transnational criminal organization)</b>은 금전적 이득을 노려 주로 랜섬웨어를 배포하고 기업의 지식 재산(IP)을 훔쳐 불법 시장에서 팝니다.</p>`,
    cam: { target: [ST.foes + 0.4, 0.6, 0.6], az: -4, el: 30, dist: 44 }, lit: 'foes', look: {}, scene: 'foes',
    fig: "공격자의 다섯 유형",
  },
  {
    kicker: '2.1', title: "공격의 단계", sub: "살펴보기부터 흔적 없애기까지",
    body: `
      <p class="lede">사이버 공격은 기기, 네트워크, 데이터를 방해하고, 해치고, 훔치고, 파괴하려는 것입니다. 공격자는 단계에 따라 움직이지만 모든 공격이 모든 단계를 쓰는 것은 아닙니다.</p>
      ${tbl(['phase', "공격자가 하는 일"], M.PHASES.map(([p, d]) => [cap(p), d]))}
      <p><b>정찰(reconnaissance)</b>에서 공격자는 표적에 대해 가능한 한 많은 정보를 모으며, 흔히 직원 소개 페이지, 소셜 미디어 게시물, 채용 공고 같은 공개 출처 정보(OSINT)를 씁니다. <b>초기 접근</b>에서는 컴퓨터 한 대에 발판을 마련하는데, 흔히 소셜 엔지니어링이나 탈취했거나 약한 자격 증명을 이용합니다.</p>
      <p>접근 권한을 다시 얻지 않고 유지하려고 <b>지속성(persistence)</b>을 확보하며, 흔히 명령을 받고 출력을 돌려보내는 명령 및 제어(C2) 프로토콜을 쓰는 원격 접근 트로이 목마(RAT)나 루트킷 같은 악성코드를 씁니다.</p>
      <p><b>횡적 이동</b>에서는 상승된 권한을 가진 컴퓨터와 계정에 도달해 권한을 높입니다. <b>행동 실행</b>에서는 표적 데이터를 수집해 유출하거나, 서비스를 방해하거나, 데이터를 파괴합니다. 마지막으로 많은 공격자는 로그 파일을 지우거나 편집하고 자신이 심은 파일을 삭제해 <b>탐지를 회피</b>하려 합니다.</p>`,
    cam: { target: [ST.phases + 0.2, 0, -0.4], az: -4, el: 40, dist: 46 }, lit: 'intrusion', look: {}, scene: 'phases',
    fig: "공격, 단계별로",
  },
  {
    kicker: '2.1', title: "자산, 위협, 취약점", sub: "무엇이 위험을 만드는가",
    body: `
      <p class="lede"><b>위험(risk)</b>은 위협이 취약점을 악용해 자산을 침해할 수 있을 때 생깁니다.</p>
      <p><b>자산(asset)</b>은 가치 있는 모든 것입니다. ${M.ASSETS.slice(0, -1).join(', ')}, ${M.ASSETS[M.ASSETS.length - 1]} 등입니다. 여기서는 고객 데이터를 담은 서버입니다.</p>
      <p><b>위협(threat)</b>은 피해를 일으킬 수 있는 것으로, 사람인 공격자나 자연재해입니다. <b>취약점(vulnerability)</b>은 자산이 침해되게 할 수 있는 약점이나 결함으로, 여기서는 잠금장치 없는 문입니다.</p>
      <p>그림의 전반부에서는 세 가지가 모두 맞물립니다. 위협이 잠기지 않은 문을 통과해 서버에 닿습니다. 후반부에서는 잠금장치가 취약점을 없애고, 같은 위협이 문에서 멈춥니다. 자산의 가치는 그대로이고 공격자의 의지도 그대로지만, 이 길은 막혔습니다.</p>
      <p>그래서 위험 평가는 자산, 각 자산에 대한 위협, 위협이 자산을 겨냥해 쓸 수 있는 구체적 취약점을 나열하는 것에서 시작합니다.</p>`,
    cam: { target: [ST.triple + 0.2, 0.4, 0.2], az: -6, el: 42, dist: 28 }, lit: 'vuln', look: {}, scene: 'triple',
    fig: "위협, 취약점, 자산",
  },
  {
    kicker: '2.1', title: "가능성과 심각도", sub: "위험 평가의 두 가지 요소",
    body: `
      <p class="lede">위험 평가는 두 가지 요소를 고려합니다. 특정 취약점에 대한 공격의 <b>가능성(likelihood)</b>과, 공격이 일어났을 때 예상되는 피해의 <b>심각도(severity)</b>입니다.</p>
      <p>가능성은 <b>표적의 가치</b>(공격자는 자신이 가치 있다고 보는 것을 노립니다), <b>필요한 기술</b>(문서화가 잘된 익스플로잇은 기술이 덜 필요해서 더 많은 공격자가 수행할 수 있습니다), <b>가능성 있는 공격자의 동기와 역량</b>(숙련되고 동기가 강한 공격자는 더 복잡한 익스플로잇을 수행할 수 있습니다)에 달려 있습니다.</p>
      <p>심각도는 흔히 평판과 운영에 미치는 영향까지 포함할 수 있는 <b>금전적 비용</b>으로 측정합니다.</p>
      <p><b>정성적(qualitative)</b> 평가는 각 위험을 말로 등급 매깁니다. 그림은 동물병원(가상)의 위험 ${M.RISKS.length}개를 가능성 대 심각도의 격자에 놓으며, 각 칸의 등급은 둘을 합친 것으로 ${M.RATINGS[0]}에서 ${M.RATINGS[M.RATINGS.length - 1]}까지입니다.</p>
      ${tbl(['risk', 'likelihood', 'severity', 'rating'], M.RISKS.map(r => [`${r.n}. ${r.name}`, M.LIKE[r.l], M.SEV[r.s], r.rate]))}
      <p>동기는 이익이 없어도 가능성을 높입니다. 병원의 방침에 반대하는 핵티비스트는 웹사이트를 변조해도 얻는 것이 없지만, 그들에게는 가치가 높은 표적입니다.</p>`,
    cam: { target: [ST.matrix + 0.6, 2.2, 0], az: -2, el: 10, dist: 34 }, lit: 'risks', look: { quant: 0 }, scene: 'matrix',
    fig: "정성적 위험 매트릭스",
  },
  {
    kicker: '2.1', title: "위험 등급 매기고 문서화하기", sub: "정성적 또는 정량적",
    body: `
      <p class="lede">위험 평가의 결과는 <b>정성적</b>(낮음, 중간, 높음, 심각, 또는 “가능성 높음, 영향 큼”)이거나 <b>정량적</b>일 수 있습니다. 정량적이란 1–10 같은 척도의 숫자이거나 연간 손실액 같은 수치로 나타낼 수 있는 영향입니다.</p>
      <p>그림은 같은 위험 ${M.RISKS.length}개에 정량적 등급, 즉 추정 연간 손실(가상)을 각 막대의 높이로 매깁니다. 숫자를 쓰면 위험을 비교하고 순위를 매기기 쉽습니다.</p>
      ${tbl(['risk', 'qualitative', 'quantitative'], M.RISKS_BY_LOSS.map(r => [`${r.n}. ${r.name}`, r.rate, `연간 ${usd(r.loss)}`]))}
      <p>위험 평가 문서에는 다음이 들어가야 합니다.</p>
      <ul>
        <li>취약한 자산과 그 가치,</li>
        <li>자산에 대한 가능성 있는 위협의 설명,</li>
        <li>특정 자산의 구체적 취약점과 그것이 어떻게 악용될지에 대한 세부 사항,</li>
        <li>자산이 침해되었을 때의 피해(금전적, 운영적, 평판상) 심각도와 그 침해의 가능성에 대한 설명,</li>
        <li>각 위험에 대한 정량적 또는 정성적 최종 등급.</li>
      </ul>`,
    cam: { target: [ST.matrix + 0.6, 2.4, 0], az: -14, el: 22, dist: 36 }, lit: 'losses', look: { quant: 1 }, scene: 'matrix',
    fig: "같은 위험을 금액으로",
  },
  {
    kicker: '2.1', title: "위험 관리하기", sub: "회피, 전가, 완화, 수용",
    body: `
      <p class="lede">위험을 파악하고 평가했다면 조직에는 네 가지 선택지가 있습니다. 위험을 <b>회피(avoid)</b>, <b>전가(transfer)</b>, <b>완화(mitigate)</b>, <b>수용(accept)</b>하는 것입니다.</p>
      <p>그림은 위험 하나(가상)를 따라갑니다. 고객 기록이 든 직원 노트북이 도난되어 연간 ${usd(R.start)}의 손실이 날 것으로 추정됩니다.</p>
      <p><b>회피</b>는 위험을 만드는 활동을 중단하는 것입니다. 직원은 일하려면 노트북이 필요하고, 활동이 조직 임무의 핵심이라면 회피는 불가능합니다.</p>
      <p><b>전가</b>는 부담을 보험 회사, 정부, 소비자 같은 다른 주체에게 지우는 것입니다. 보험 계약이 그중 ${usd(R.transfer)}을(를) 떠맡습니다.</p>
      <p><b>완화</b>는 위험의 가능성이나 영향을 줄이는 보안 통제를 시행하는 것입니다. 암호화와 케이블 잠금장치가 ${usd(R.mitigate)}을(를) 없앱니다.</p>
      <p>남은 ${usd(R.start)} − ${usd(R.transfer)} − ${usd(R.mitigate)} = ${usd(R.residual)}이 <b>잔여 위험(residual risk)</b>으로, 조직이 <b>수용</b>하려는 위험 수준입니다. 수용은 절대적인 보안은 달성할 수 없음을 인정하는 것입니다.</p>
      <p>비용과 직원의 시간을 아끼려고 조직은 비용 효율적이고 설치와 유지가 쉬운 통제를 선호합니다. <b>비용 효율적(cost effective)</b>인 통제는 설치와 유지 비용이 공격으로 인한 예상 손실보다 적습니다. 여기서 통제는 연간 ${usd(R.control)}이 들고 예상 손실 ${usd(R.mitigate)}을(를) 없앱니다.</p>`,
    cam: { target: [ST.respond + 0.2, 1.4, 0], az: -4, el: 16, dist: 44 }, lit: 'riskcol', look: {}, scene: 'respond',
    fig: "위험 하나, 대응 네 가지",
  },
  {
    kicker: '2.1', title: "CIA 삼요소", sub: "통제가 보호하는 것",
    body: `
      <p class="lede">모든 보안 통제는 세 가지 원칙 중 적어도 하나를 다룹니다. <b>기밀성</b>, <b>무결성</b>, <b>가용성</b>입니다.</p>
      ${tbl(['principle', "보장하는 것", "없을 때"], M.CIA.map(([p, a, b]) => [cap(p), a, b]))}
      <p>그림은 고객 기록 하나를 놓고 원칙을 하나씩 깨뜨립니다. 기밀성은 사본이 열람 권한이 없는 사람에게 넘어갈 때 무너집니다. 무결성은 값이 바뀔 때 무너집니다. 잔액이 ${M.CIA_VAL[0]}이었던 자리에 ${M.CIA_VAL[1]}이 적히고, 기록은 더 이상 믿을 수 없게 됩니다. 가용성은 기록은 있지만 허가된 사용자가 접근할 수 없을 때 무너집니다.</p>
      <p>문제가 된 원칙을 짚어 보면 통제를 고르는 데 도움이 됩니다. 암호화는 기밀성을 지키고, 해시 검사는 무결성 손실을 탐지하며, 예비 전원 공급 장치는 가용성을 지킵니다.</p>`,
    cam: { target: [ST.cia, 0.8, 0.2], az: -4, el: 30, dist: 30 }, lit: 'cia', look: {}, scene: 'cia',
    fig: "기밀성, 무결성, 가용성",
  },
  {
    kicker: '2.1', title: "통제의 유형과 기능", sub: "통제가 무엇이고 무슨 일을 하는지",
    body: `
      <p class="lede">보안 통제는 그것이 무엇인지에 따른 <b>유형</b>과, 무슨 일을 하는지에 따른 <b>기능</b>으로 분류할 수 있습니다.</p>
      <p>유형별로 보면, <b>물리적</b> 통제는 물리적 공간의 보안을 제공합니다(잠금장치, 울타리, 카메라, 볼라드, 경비원). <b>기술적</b> 통제는 디지털 공간의 보안을 제공합니다(방화벽, 악성코드 방지 소프트웨어, 암호화). <b>관리적</b> 통제는 어떤 보안이 갖춰져야 하는지를 정하는 규칙, 지침, 정책, 절차입니다(비밀번호 정책, 정기 접근 권한 검토, 사고 대응 계획(IRP)).</p>
      <p>기능별로 보면, <b>예방</b> 통제는 잠재적 취약점을 다뤄 공격자가 공격하지 못하게 합니다(잠금장치, 암호화). <b>탐지</b> 통제는 공격이 일어났을 때 알아내도록 돕습니다(침입 탐지 시스템(IDS), 카메라, 보안 정보 및 이벤트 관리(SIEM) 시스템). <b>시정</b> 통제는 문제를 고치고 시스템을 운영 상태로 복구하도록 돕습니다(취약점 패치, 고장 난 카드 리더 수리, 침입 방지 시스템(IPS)).</p>
      <p>모든 통제에는 유형과 기능이 모두 있습니다. 카메라는 물리적이면서 탐지이고, 암호화는 기술적이면서 예방입니다. 그림은 칸마다 예를 하나씩 놓았습니다.</p>`,
    cam: { target: [ST.grid + 0.6, 1.8, 0], az: -2, el: 8, dist: 36 }, lit: 'ctl', look: {}, scene: 'grid',
    fig: "유형과 기능별 통제",
  },
  {
    kicker: '2.1', title: "심층 방어", sub: "계층이 있으면 하나가 실패해도 끝이 아닙니다",
    body: `
      <p class="lede"><b>심층 방어(defense in depth)</b> 전략, 즉 계층형 방어는 여러 유형의 보안 통제를 써서 민감한 데이터와 시스템을 보호합니다.</p>
      <p>계층에는 ${M.LAYERS.slice(0, -1).join(', ')}, ${M.LAYERS[M.LAYERS.length - 1]} 등이 포함될 수 있습니다. 그림에서 데이터는 가운데 있고 각 고리가 하나의 계층입니다.</p>
      <p>공격자는 처음 ${M.STOP}개 계층을 통과합니다. 사람 계층은 ${M.PASS[0]}일 때 뚫리고, 물리 계층은 ${M.PASS[1]}이면 통과되며, 네트워크 계층은 공격자가 ${M.PASS[2]}하면 통과됩니다. ${M.LAYERS[M.STOP]} 계층(${M.STOPPED_BY})이 그들을 막고, 애플리케이션 계층과 데이터 계층은 건드려지지도 않았습니다.</p>
      <p>계층화가 필요한 이유는 두 가지입니다. 위협마다 그것을 완화하는 데 가장 알맞은 통제가 필요합니다. 경비원은 피싱에 아무 소용이 없고, 스팸 필터는 테일게이팅하는 사람에게 아무 소용이 없습니다. 그리고 통제 하나가 우회되어도 다른 통제가 접근을 막거나 피해를 줄일 수 있습니다. 이 전략은 <b>회복력(resilient)</b>이 있습니다.</p>`,
    cam: { target: [ST.rings, 0, 0.6], az: -4, el: 46, dist: 36 }, lit: 'rings', look: {}, scene: 'rings',
    fig: "데이터를 둘러싼 여섯 계층",
  },
  {
    kicker: '2.2', title: "피기배킹과 테일게이팅", sub: "다른 사람이 열어 준 문을 통과하기",
    body: `
      <p class="lede">공격자는 물리적 공격에서 소셜 엔지니어링을 자주 씁니다. 허가된 사람이 열어 준 문을 통과하는 공격이 두 가지 있습니다.</p>
      <p><b>테일게이팅(tailgating)</b>은 허가된 사람 바로 뒤를 따라 <b>그 사람이 알아차리지 못하는 사이에</b> 출입이 제한된 구역에 무단으로 들어가는 것입니다. 그림의 전반부에서 직원은 출입증을 찍고 들어가면서 뒤를 돌아보지 않습니다.</p>
      <p><b>피기배킹(piggybacking)</b>은 소셜 엔지니어링으로 허가된 사람을 조종해 <b>출입을 허락하게</b> 만듭니다. 후반부에서 공격자는 큰 상자를 들고 있고, 직원이 문을 잡아 줍니다.</p>
      <p>흔한 피기배킹 수법은 큰 물건을 들어 허가된 사람이 문을 열어 주게 하기, 출입 토큰을 잊어버린 허가된 사람인 척하기, 점검이나 수리 때문에 구역에 들어가야 하는 유지 보수 직원인 척하기입니다.</p>
      <p>차이는 허가된 사람이 아는지 여부입니다. 모르면 테일게이팅이고, 설득당했으면 피기배킹입니다.</p>`,
    cam: { target: [ST.door - 1.8, 0.6, 0], az: -8, el: 34, dist: 30 }, lit: 'pawns', look: {}, scene: 'door',
    fig: "테일게이팅, 그다음 피기배킹",
  },
  {
    kicker: '2.2', title: "숄더 서핑, 쓰레기통 뒤지기, 카드 복제", sub: "눈에 보이게 남은 것을 훔치기",
    body: `
      <p class="lede">물리적 공격 세 가지가 더 있습니다. 모두 표적이 노출한 것을 수집합니다.</p>
      <p><b>숄더 서핑(shoulder surfing)</b>: 공격자가 사용자가 민감한 정보에 접근하는 것을 지켜보다가 나중에 씁니다. 나중에 분석하려고 카메라로 표적을 녹화하기도 합니다. 그림에서 공격자는 책상에서 입력하는 PIN을 읽습니다.</p>
      <p><b>쓰레기통 뒤지기(dumpster diving)</b>: 공격자가 표적의 쓰레기를 뒤져 목표에 도움이 될 정보를 찾습니다. 포스트잇에 적힌 비밀번호, 조직도, 구실로 쓸 거래처 청구서 같은 것입니다.</p>
      <p><b>카드 복제(card cloning)</b>: 공격자가 허가된 사용자의 출입 카드를 복사해, 그 사용자가 접근할 수 있는 모든 자원에 접근합니다. 복사본에는 같은 카드 번호 ${M.BADGE_ID}이(가) 들어 있어서 문은 복사본과 원본을 구별하지 못합니다.</p>`,
    cam: { target: [ST.snoop, 0.6, 0.6], az: -4, el: 26, dist: 38 }, lit: 'surf', look: {}, scene: 'snoop',
    fig: "눈에 보이는 것을 훔치는 세 가지 방법",
  },
  {
    kicker: '2.2', title: "물리적 취약점", sub: "손실, 피해, 중단, 파괴",
    body: `
      <p class="lede"><b>위협</b>에는 해를 끼치거나 방해하려는 사람인 공격자와 자연재해가 있습니다. <b>취약점</b>은 자산이 침해되게 할 수 있는 약점이나 결함입니다.</p>
      <p>흔한 침해는 민감한 데이터나 출입이 제한된 물리적 공간에 대한 무단 접근, 서비스 방해, 디지털 또는 물리적 자원의 도난이나 파괴, 데이터의 무단 변조입니다.</p>
      <p><b>포트.</b> 기기와 그 포트에 물리적으로 접근할 수 있으면 공격자는 키로거나 악성코드가 든 외장 드라이브를 꽂을 수 있고, 이는 사용자에게서 데이터를 수집하거나 기기의 통제권까지 줄 수 있습니다. 기기를 물리적으로 파괴해 기기, 그 데이터, 서비스를 쓸 수 없게 만들 수도 있습니다.</p>
      <p><b>전원.</b> 공격자가 기기의 전원을 끊으면 기기와 그 서비스를 쓸 수 없게 됩니다. 전기함의 퓨즈나 차단기를 손상시키거나, 배선을 뽑거나 자르거나, 변전소와 변압기를 손상시킬 수 있습니다.</p>
      <p><b>재해.</b> 자연재해는 컴퓨터와 데이터를 손상시키거나 파괴하고, 컴퓨터가 제공하는 디지털 서비스를 중단시킬 수 있습니다.</p>
      <p>그리고 민감한 정보가 있는 구역에 닿은 공격자는 그냥 훔치거나 복사할 수 있습니다.</p>`,
    cam: { target: [ST.ports - 0.9, 0.8, 0.4], az: -6, el: 26, dist: 36 }, lit: 'workstation', look: {}, scene: 'ports',
    fig: "포트, 차단기, 홍수",
  },
  {
    kicker: '2.2', title: "물리적 위험 평가하기", sub: "높음, 중간, 낮음",
    body: `
      <p class="lede">기기에 물리적으로 접근할 수 있으면 공격자는 많은 기술적 통제와 보안 계층을 우회할 수 있습니다. 그래서 물리적 취약점도 다른 위험과 똑같이 평가하고 문서화합니다.</p>
      <p><b>높은</b> 위험은 민감한 정보나 시스템이 출입이 충분히 제한되고 통제되지 않은 물리적 공간에 노출될 때 생깁니다. 사무실에서는 ${rHigh[2]}입니다.</p>
      <p><b>중간</b> 위험은 조직에서 중요하지 않거나 민감하지 않은 부분이 보호되지 않은 채 남아, 공격자가 다른 자원으로 가는 초기 접근의 발판을 얻을 수 있을 때 생깁니다. 사무실에서는 ${rMod[2]}입니다.</p>
      <p><b>낮은</b> 위험은 취약한 자산의 가치가 낮고 취약점이 악용될 가능성이 낮을 때 생깁니다. 사무실에서는 ${rLow[2]}입니다.</p>
      <p>접수 담당자의 컴퓨터에는 중요한 것이 없지만 침입로가 됩니다. 이것을 중간 위험으로 만드는 것은 그 컴퓨터가 연결된 곳입니다.</p>`,
    cam: { target: [ST.plan, 0, 0.4], az: -4, el: 64, dist: 54 }, lit: 'riskzones', look: { risk: 1 }, scene: 'planrisk',
    fig: "사무실의 물리적 위험",
  },
  {
    kicker: '2.3', title: "관리적 통제", sub: "교육과 워크스테이션 정책",
    body: `
      <p class="lede">많은 물리적 보호는 사람들이 따르는 규칙인 관리적 통제입니다. 가장 중요한 것은 두 가지입니다.</p>
      <p><b>보안 인식 교육</b>은 직원이 보안에 어떻게 기여하는지 가르칩니다. 피싱 같은 소셜 엔지니어링 시도 알아보기, 다른 사람을 출입 제한 구역에 들여보내지 않기, 기기 도난 막기입니다.</p>
      <p><b>워크스테이션 보안 정책</b>은 물리적 일터를 보호하는 조치를 정합니다. 워크스테이션에서 다루는 데이터 유형에 따라 단계가 있을 수 있습니다. 그림에서 책상은 모든 규칙을 어기고 있다가, 정책이 규칙 하나씩 적용됩니다.</p>
      <ul>${M.POLICY.map(([r]) => `<li>${cap(r)}${r.startsWith('clear') ? " (흔히 클린 데스크 정책이라고 함)" : r.startsWith('a privacy') ? ", 또는 다른 물리적 가림막으로 다른 사람이 화면을 볼 수 없게 하기" : r.startsWith('lock') ? ", 방치된 기기에 대한 무단 접근을 막기 위해" : ''}.</li>`).join('')}</ul>`,
    cam: { target: [ST.desk + 0.2, 1.2, 0.4], az: -8, el: 22, dist: 22 }, lit: 'policy', look: {}, scene: 'desk',
    fig: "정책 전후의 워크스테이션",
  },
  {
    kicker: '2.3', title: "물리적 통제", sub: "억제하고, 막고, 한 번에 한 명씩 들여보내기",
    body: `
      <p class="lede">통제를 고르려면 방어하는 쪽은 공격자가 취약점을 어떻게 이용해 공격할 수 있는지, 그리고 그 공격을 어떻게 예방하고 탐지하고 시정할지를 생각합니다.</p>
      <p>건물 주위의 <b>울타리, 출입문, 볼라드</b>는 공격자가 건물에 물리적으로 접근하려는 시도를 억제합니다. 문, 서버 캐비닛, 컴퓨터의 <b>잠금장치</b>는 기기가 접근되거나 도난당하는 것을 막습니다. <b>카드 리더</b>는 어떤 출입증이 어느 출입구에서 언제 쓰였는지 기록하고 허가되지 않은 출입증을 거부합니다.</p>
      <p><b>출입 통제 구역(access control vestibule)</b>(문 두 개 중 한 번에 하나만 열림)과 <b>회전식 개찰구</b>는 허가된 사람이 의도적으로든 실수로든 허가되지 않은 사람을 들여보내는 것을 막습니다. 그림에서는 출입증 하나로 두 사람이 들어서지만, 안쪽 문은 안에 두 명이 있으면 열리지 않고 공격자는 나가야 합니다.</p>
      <p>조직은 외장 드라이브가 악성코드를 올리지 못하도록 <b>USB 포트를 비활성화</b>할 수 있습니다. <b>무정전 전원 장치</b>(UPS)는 정전 때 기기에 예비 전원을 공급하고, <b>발전기</b>는 건물이나 핵심 기기 묶음에 전력을 공급합니다.</p>
      <p>완화 조치는 위험의 <b>심각도</b>와 완화 조치의 <b>비용</b>(가상의 수치)으로 우선순위를 정합니다.</p>
      ${tbl(['risk', 'severity', 'mitigation', 'cost'], M.MITIGATIONS.map(m => [m.risk, M.SEV_WORD[m.sev], m.fix, m.cost ? usd(m.cost) : 'none']))}`,
    cam: { target: [ST.site - 1.6, 0.4, 0.4], az: -6, el: 46, dist: 36 }, lit: 'vestibule', look: {}, scene: 'site',
    fig: "출입 통제 구역은 한 번에 한 명만 들여보냅니다",
  },
  {
    kicker: '2.4', title: "물리적 공격 탐지하기", sub: "카메라, 센서, 경비원, 사람",
    body: `
      <p class="lede">탐지 통제는 잘 배치해야만 작동합니다.</p>
      <p><b>카메라</b>는 공격자의 활동을 시각적으로 기록합니다. 영상은 녹화하고 모니터링해야 하며, 녹화본은 사고 후 조사에 도움이 됩니다. 시야 범위와 각도를 고려해, 공격자의 손이 닿지 않으면서 쓸모 있는 것을 담을 수 있는 곳에 놓습니다. 출입구와 진출입점은 흔히 감시하며, 여기서는 정문, 후문, 서버실입니다.</p>
      <p><b>움직임 센서</b>는 움직임을 보안 담당자에게 알립니다. 서버실처럼 사람이 오갈 일이 없는 곳이나, 민감한 자료를 보관하고 접근하는 사람이 적은 곳에 둡니다. 붐비는 곳에서는 오경보가 너무 많아서 진짜 경보가 심각하게 받아들여질 가능성이 낮아집니다. <b>카메라와 짝지을</b> 때 가장 잘 작동합니다. 서버실 센서가 울리면 서버실 카메라가 침해를 확인해 줍니다.</p>
      <p><b>경비원</b>은 구역을 감시하고 대응합니다. <b>고정 배치</b> 경비원은 구역, 출입구, 고가 물품을 계속 지키며, 사람이 몰리는 곳(출입문, 주 출입구와 로비, 더 안전한 구역의 입구)에서 가장 효과적입니다. <b>순찰</b> 경비원은 예측하기 어렵고, 시간 압박을 만들며, 외곽과 외부 구역에 알맞습니다.</p>
      <p>공간에서 일하는 <b>직원</b>은 그곳에 어울리지 않는 사람을 가장 먼저 알아차리는 경우가 많고 보안 담당자에게 알릴 수 있습니다.</p>`,
    cam: { target: [ST.plan + 0.8, 0, 0.4], az: -4, el: 60, dist: 60 }, lit: 'motion', look: { detect: 1 }, scene: 'plandetect',
    fig: "카메라, 움직임 센서, 경비원 두 명",
  },
  {
    kicker: '2.4', title: "로그에서 탐지하기", sub: "너무 오래 열려 있는 문",
    body: `
      <p class="lede">직원이 출입이 제한된 문을 열려면 출입증을 찍어야 할 때, 센서는 문이 얼마나 오래 열려 있는지 기록할 수 있습니다. 평소보다 오래 열려 있는 문은 피기배킹이나 테일게이팅의 징후입니다.</p>
      <p>서버실 문의 하루치 로그(가상)입니다.</p>
      ${pre(logLines)}
      <p>일반적으로 한 번 열리면 약 ${M.NORMAL_OPEN.toFixed(1)}초(중앙값) 지속됩니다. ${flagged.map(r => r[0]).join(' and ')}에 ${flagged.length === 2 ? "두 개" : flagged.length}번 열린 시간은 ${flagged.map(r => `${r[2].toFixed(1)} s`).join(' and ')}로, 검토 기준으로 정한 ${M.OPEN_LIMIT}초 한도를 넘었고, 둘 다 출입증 ${flagged[0][1]}을(를) 썼습니다. 출입증은 하나인데 시간은 한 명 이상이 지나갈 만큼 길었습니다.</p>
      <p>그다음 방어하는 쪽은 카메라를 봅니다. 실시간 영상과 녹화 영상은 침해가 탐지되면 공격자의 경로와 행동을 추적하고, 안면 인식 소프트웨어와 짝지은 카메라는 허가되지 않은 사람이 통제 구역에 들어오면 경보를 울릴 수 있습니다.</p>`,
    cam: { target: [ST.doorlog + 0.4, 2.2, 0], az: -2, el: 6, dist: 32 }, lit: 'logbars', look: {}, scene: 'doorlog',
    fig: "출입증 로그에서 본 문 열림 시간",
  },
];

const at = (s, k) => M.T(s, k);
const where = t => M.inServerRoom(M.kf(M.ADV, t)) ? "서버실" : "가는 중";
export const PLATES = {
  office: { text: "(가상의) 사무실: 로비, 출입증 문 뒤의 개방형 사무실, 복도, 기록실, 서버실.", facts: () => [['rooms', M.ROOMS.length], ['desks', M.DESKS.length]] },
  serverroom: { text: "자산: 고객 데이터를 담은 서버. 이 서버의 문에는 잠금장치가 없고, 바깥 복도는 감시되지 않습니다.", facts: () => [['racks', M.RACKS.length], ["문 잠금장치", 'none']] },
  badgedoor: { text: "출입증 문: 출입증 하나로 열리지만, 몇 명이 지나가는지는 볼 수 없습니다.", facts: s => [['door', M.kf(M.D1_OPEN, at(s, 'plan'))[0] > 0.05 ? 'open' : 'shut']] },
  people: { text: "직원(파란색)과, 눈에 띄지 않게 바짝 뒤따르는 공격자(빨간색).", facts: s => [['now', M.planPhase(at(s, 'plan'))]] },
  riskzones: { text: "CED의 물리적 위험 세 단계를 이 사무실에 배치한 모습.", facts: () => M.PRISK.map(([lvl, room]) => [room, lvl]) },
  cameras: { text: "출입구와 서버실의 카메라와 각각의 바닥 위 시야 범위.", facts: s => { const t = at(s, 'plandetect'), p = M.kf(M.ADV, t); return M.CAMS.map(c => [c[0], M.inCam(c, p) ? "공격자가 보임" : '—']); } },
  motion: { text: "아무도 움직이지 않아야 하는 곳, 서버실의 움직임 센서. 경보를 확인하도록 서버실 카메라와 짝지어져 있습니다.", facts: s => { const t = at(s, 'plandetect'); return [['sensor', t >= M.T_MOTION && t < M.PLAN_FADE[1] ? "움직임 감지" : 'quiet'], ['camera', t >= M.T_VERIFY && t < M.PLAN_FADE[1] ? "침해 확인" : '—']]; } },
  guards: { text: "사람이 몰리는 곳의 고정 배치 경비원과 외곽의 순찰 경비원.", facts: () => [['stationary', 'lobby'], ['patrolling', "외부를 한 바퀴씩 순찰"]] },
  message: { text: "소셜 엔지니어링 전술로 만든 (가상의) 메시지.", facts: () => [['tactics', M.CUES.length]] },
  cue: { text: "밝혀진 줄에 쓰인 전술.", facts: s => { const p = M.pressureAt(at(s, 'pressure')), c = M.PRESSURE[p.line]; return [['tactic', c[0]], ['how', c[2]]]; } },
  org: { text: "조직: 벽 안쪽의 모든 것은 자격 증명이 있어야만 접근할 수 있습니다.", facts: () => [['inside', "내부자"]] },
  foes: { text: "공격자의 다섯 유형과 각각의 대표적인 동기.", facts: s => { const f = M.FOES[M.foesAt(at(s, 'foes')).k]; return [['type', f[0]], ['motive', f[1]], ['note', f[2]]]; } },
  netp: { text: "작은 (가상의) 네트워크: 라우터 뒤의 워크스테이션 두 대, 관리자 서버, 데이터 서버, 로그 서버.", facts: () => [['devices', Object.keys(M.NETP.at).length - 1]] },
  intrusion: { text: "공격자의 진행 상황, 한 번에 한 단계씩.", facts: s => { const p = M.phasesAt(at(s, 'phases')); return [['phase', `${M.PHASES.length}개 중 ${p.k + 1}개: ${M.PHASES[p.k][0]}`], ['doing', M.PHASES[p.k][1]]]; } },
  logs: { text: "공격자가 편집하기 전까지, 무슨 일이 있었는지 담은 로그 서버의 기록.", facts: () => [['entries', M.LOGS.length]] },
  asset: { text: "자산: 고객 데이터를 담은 서버.", facts: () => [['asset', 'data']] },
  vuln: { text: "취약점: 잠금장치 없는 문. 잠금장치가 있으면 이 길은 막힙니다.", facts: s => [['door', M.tripleAt(at(s, 'triple')).open ? "잠금장치 없음" : 'locked']] },
  threat: { text: "위협: 데이터를 원하는 공격자.", facts: s => [["자산에 도달함", M.tripleAt(at(s, 'triple')).hit ? "예: 위험이 현실이 됨" : 'no']] },
  lock: { text: "잠금장치: 취약점을 없애는 예방용 물리적 통제.", facts: () => [['type', 'physical'], ['function', 'preventative']] },
  matrix: { text: "가로축은 가능성, 세로축은 심각도. 각 칸의 정성적 등급은 둘을 합친 것입니다.", facts: () => [['scale', M.RATINGS.join(', ')]] },
  risks: { text: "동물병원(가상)의 위험들. 각각 가능성과 심각도에 따라 놓여 있습니다.", facts: s => { const r = M.RISKS[M.matrixAt(at(s, 'matrix')).lit]; return [['risk', `${r.n}. ${r.name}`], ['likelihood', M.LIKE[r.l]], ['severity', M.SEV[r.s]], ['rating', r.rate]]; } },
  losses: { text: "정량적 등급: 각 위험의 추정 연간 손실(가상)을 막대 높이로 나타냈습니다.", facts: () => M.RISKS_BY_LOSS.map(r => [`${r.n}. ${r.name}`, `${usd(r.loss)}`]) },
  stations: { text: "위험을 관리하는 네 가지 방법, 잔여 위험에 이르는 순서대로.", facts: () => [['options', M.RESPONSES.join(', ')]] },
  riskcol: { text: `위험: 연간 추정 ${usd(R.start)}(가상). 높이는 그중 남은 양입니다.`, facts: s => { const r = M.respondAt(at(s, 'respond')); return [['at', M.RESPONSES[r.station]], ["남은 위험", `연간 ${usd(Math.round(r.left / 1000) * 1000)}`]]; } },
  insurer: { text: "전가: 보험 회사가 부담의 일부를 집니다.", facts: () => [['transferred', usd(R.transfer)]] },
  control: { text: "완화: 암호화와 케이블 잠금장치.", facts: () => [['removes', usd(R.mitigate)], ['costs', `연간 ${usd(R.control)}`], ["비용 효율적", M.COST_EFFECTIVE ? 'yes' : 'no']] },
  record: { text: "고객 기록(가상).", facts: () => [['balance', M.CIA_VAL[0]]] },
  cia: { text: "기밀성, 무결성, 가용성을 한 번에 하나씩 깨뜨립니다.", facts: s => { const c = M.CIA[M.ciaAt(at(s, 'cia')).k]; return [['principle', c[0]], ['ensures', c[1]], ["없을 때", c[2]]]; } },
  ctlgrid: { text: "왼쪽에는 통제의 세 유형, 위쪽에는 세 기능.", facts: () => [['types', M.TYPES.join(', ')], ['functions', M.FUNCS.join(', ')]] },
  ctl: { text: "유형과 기능별로 예 하나씩.", facts: s => { const c = M.CONTROLS[M.gridAt(at(s, 'grid')).k]; return [['control', c[2]], ['type', M.TYPES[c[0]]], ['function', M.FUNCS[c[1]]]]; } },
  rings: { text: "데이터를 둘러싼 여섯 겹의 방어.", facts: () => M.LAYERS.map((l, i) => [`${i + 1}`, l]) },
  intruder: { text: "안쪽으로 파고드는 공격자.", facts: s => { const r = M.ringsAt(at(s, 'rings')); return [["통과한 계층", `${Math.min(r.crossed, M.STOP)} of ${M.LAYERS.length}`], ["저지한 계층", r.halted ? `${M.LAYERS[M.STOP]} 계층` : '—']]; } },
  door1: { text: "카드 리더가 달린, 출입이 제한된 구역으로 가는 출입증 문.", facts: s => [['door', M.doorAt(at(s, 'door')).door > 0.05 ? 'open' : 'shut']] },
  pawns: { text: "직원(파란색)과 공격자(빨간색).", facts: s => { const d = M.doorAt(at(s, 'door')); return [['attack', d.piggy ? 'piggybacking' : 'tailgating'], ['employee', d.piggy ? "문을 잡아 줌: 설득당함" : 'unaware']]; } },
  surf: { text: "숄더 서핑: 사용자가 입력하거나 보는 것을 읽습니다.", facts: () => [["보이는 것", `PIN ${M.PIN}`]] },
  dumpster: { text: "쓰레기통 뒤지기: 쓰레기에는 아직 정보가 남아 있습니다.", facts: () => [['found', "포스트잇에 적힌 비밀번호"]] },
  clone: { text: "카드 복제: 카드 번호를 읽어 빈 카드에 씁니다.", facts: () => [["카드 번호", M.BADGE_ID], ["복사본이 여는 곳", "원본이 여는 모든 곳"]] },
  workstation: { text: "USB 포트가 노출된 워크스테이션.", facts: s => [["꽂힘", M.portsAt(at(s, 'ports')).k === 0 ? "악성코드가 든 USB 드라이브" : '—']] },
  power: { text: "서버에 전력을 공급하는 전기함.", facts: s => { const p = M.portsAt(at(s, 'ports')); return [['server', p.k === 1 && p.on > 0.5 ? "사용 불가: 전원 없음" : 'running']]; } },
  flood: { text: "자연재해: 물이 장비에 닿습니다.", facts: () => [['threat', "자연재해"]] },
  desk: { text: "개방형 사무실의 책상.", facts: () => [['rules', M.POLICY.length]] },
  policy: { text: "워크스테이션 보안 정책, 규칙 하나씩 적용.", facts: s => { const d = M.deskAt(at(s, 'desk')); return M.POLICY.map(([r], i) => [r, d.fix[i] > 0.5 ? 'done' : "아직"]); } },
  perimeter: { text: "울타리, 출입문, 볼라드: 억제하는 물리적 통제.", facts: () => [['function', "억제, 예방"]] },
  vestibule: { text: "출입 통제 구역: 바깥문이 닫히고 한 사람만 안에 있을 때만 안쪽 문이 열립니다.", facts: s => { const v = M.vestAt(at(s, 'site')); return [['inside', v.two ? "두 명: 안쪽 문이 잠긴 채로 있음" : "한 명 또는 없음"]]; } },
  vestpeople: { text: "같은 출입증으로 따라 들어가려는 직원(파란색)과 공격자(빨간색).", facts: () => [['badges', 1]] },
  logbars: { text: "출입증을 쓸 때마다 서버실 문이 열려 있던 시간(가상). 빨간색: 검토 기준보다 김.", facts: () => [['openings', M.DOORLOG.length], ['flagged', M.FLAGGED.length], ['median', `${M.NORMAL_OPEN.toFixed(1)} s`]] },
  limit: { text: `검토 기준: ${M.OPEN_LIMIT}초.`, facts: () => [['limit', `${M.OPEN_LIMIT} s`]] },
};
