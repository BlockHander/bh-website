// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const gl = k => M.GLANDS.find(q => q.key === k);
const zn = k => M.ZONES.find(z => z.key === k);
const glandNow = s => M.GLANDS[M.cycle(s, 'glands', M.GLANDS.length).k];
const zoneNow = s => M.ZONES[M.cycle(s, 'adrenal', M.ZONES.length).k];

export const PAGES = [
  {
    kicker: "5장", title: "호르몬과 생식", sub: "내분비샘, 호르몬이 작용하고 조절되는 방식, 생식 주기",
    body: `
      <p class="lede">내분비계는 몸의 느리고 오래가는 조절 체계입니다. 분비샘이 <b>호르몬</b>을 혈액으로 내보내면 혈액이 호르몬을 어디로나 나르고, 맞는 <b>수용체</b>가 있는 세포만 반응합니다.</p>
      <p>신경계와 비교하면 작용이 더 느리지만(밀리초가 아니라 몇 초에서 며칠) 효과는 더 오래갑니다. 성장, 물질대사, 물과 염분의 균형, 스트레스 반응, 생식이 그 예입니다. 두 계통은 함께 일하며, <b>시상하부</b>가 둘이 만나는 곳입니다.</p>
      ${tbl(['gland', "주요 호르몬", 'does'], M.GLANDS.map(q => [q.name, q.makes, q.does]))}
      <p>그림은 각 분비샘을 차례로 밝힙니다. 보통 분비샘이라 부르지 않는 일부 기관도 호르몬을 만듭니다. 심장, 콩팥, 위, 지방 조직이 그 예입니다.</p>`,
    cam: { target: [ST.glands, 6.2, 0], az: -12, el: 6, dist: 30 }, lit: 'thyroidE', look: {}, scene: 'glands',
    fig: "내분비샘",
  },
  {
    kicker: '5.1', title: "호르몬이 작용하는 방식", sub: "수용체, 2차 전달자, 스테로이드",
    body: `
      <p class="lede">호르몬은 수용체에 결합하기 전에는 아무것도 하지 않습니다. 수용체가 어디에 있는지는 호르몬이 물에 녹는지 지방에 녹는지에 달려 있습니다.</p>
      <ul>
        <li><b>수용성 호르몬</b>(인슐린 같은 펩타이드와 단백질, 에피네프린 같은 아민 호르몬)은 세포막을 통과할 수 없습니다. 이들은 <b>세포 표면의 수용체</b>에 결합하고, 그러면 안쪽에서 <b>2차 전달자</b>, 대개 <b>고리형 AMP(cAMP)</b>가 작동합니다. 2차 전달자가 효소를 활성화하고 신호가 증폭되어, 호르몬 분자 하나가 수천 개의 반응을 바꿀 수 있습니다.</li>
        <li><b>지용성 호르몬</b>(콜레스테롤로 만든 스테로이드인 코르티솔, 에스트로젠, 테스토스테론과 갑상샘 호르몬)은 막을 곧바로 통과하여 <b>세포 안의 수용체</b>에 결합합니다. 호르몬–수용체 쌍이 DNA에 작용하여 읽히는 유전자를 바꾸므로, 이 효과는 시작은 느리지만 더 오래갑니다.</li>
      </ul>
      <p>그림은 둘을 모두 보여 줍니다. 펩타이드가 표면 수용체에 결합하고 cAMP가 안쪽으로 퍼지는 모습(왼쪽), 스테로이드가 들어가 핵 근처의 수용체에 결합하는 모습(오른쪽)입니다.</p>
      <p>세포의 반응은 수용체가 얼마나 많은지에도 달려 있습니다. 호르몬 농도가 계속 높으면 세포는 수용체를 덜 만들 수 있고(<b>하향 조절</b>), 낮으면 더 만듭니다(<b>상향 조절</b>).</p>`,
    cam: { target: [ST.receptors, 5.4, 0], az: -8, el: 6, dist: 40 }, lit: 'surfaceR', look: {}, scene: 'receptors',
    fig: "들어가는 두 가지 방법",
  },
  {
    kicker: '5.2', title: "시상하부와 뇌하수체", sub: "뇌와 분비샘을 잇는 핵심 연결 고리",
    body: `
      <p class="lede">완두콩만 한 뇌하수체는 시상하부에서 줄기로 매달려 있습니다. 완전히 다르게 작동하는 두 부분이 있습니다.</p>
      <p><b>뇌하수체 전엽</b>은 샘 조직입니다. 시상하부는 짧은 혈관 계통인 <b>문맥계</b>를 통해 <b>분비</b> 호르몬과 <b>억제</b> 호르몬을 보내고, 전엽은 이에 반응하여 자체 호르몬을 만들어 분비합니다.</p>
      ${tbl(['hormone', 'target', 'effect'], M.ANTERIOR)}
      <p><b>뇌하수체 후엽</b>은 신경 조직이며 호르몬을 만들지 않습니다. 시상하부의 뉴런이 두 호르몬을 만들어 축삭을 따라 내려보내고, 후엽이 이를 저장했다가 분비합니다.</p>
      ${tbl(['hormone', 'target', 'effect'], M.POSTERIOR)}
      <p>그림은 두 경로를 번갈아 보여 줍니다. 전엽으로는 혈액(빨강), 후엽으로는 축삭(파랑)입니다.</p>`,
    cam: { target: [ST.pituitary, 5.0, 0], az: -10, el: 6, dist: 34 }, lit: 'anterior', look: {}, scene: 'pituitary',
    fig: "2개의 엽, 2개의 경로",
  },
  {
    kicker: '5.3', title: "음성 되먹임: 갑상샘", sub: "호르몬 농도가 범위 안에 머무는 방법",
    body: `
      <p class="lede">대부분의 호르몬은 <b>음성 되먹임</b>으로 조절됩니다. 호르몬 자신의 효과가 그 분비를 멈춥니다. 갑상샘이 대표적인 예입니다.</p>
      <ol>
        <li>시상하부가 <b>TRH</b>(갑상샘 자극 호르몬 방출 호르몬)를 분비합니다.</li>
        <li>TRH가 뇌하수체 전엽에서 <b>TSH</b>(갑상샘 자극 호르몬)를 분비하게 합니다.</li>
        <li>TSH가 갑상샘에서 <b>T₄와 T₃</b>를 분비하게 합니다. 이는 아미노산인 타이로신과 아이오딘으로 만듭니다. T₄가 훨씬 많이 만들어지지만 더 강력한 것은 T₃이며, 세포가 T₄를 T₃로 바꿉니다.</li>
        <li>T₃와 T₄는 거의 모든 세포의 대사율을 높이고, 시상하부와 뇌하수체로 되먹임되어 <b>TRH와 TSH의 분비를 늦춥니다</b>.</li>
      </ol>
      <p>농도가 낮으면 되먹임이 약해서 TRH와 TSH가 더 많이 나와 농도가 오르고, 농도가 높으면 되먹임이 강해져 분비가 줄어듭니다. 그림은 이 회로를 보여 줍니다.</p>
      <p>음식에 아이오딘이 너무 적으면 갑상샘 호르몬이 너무 적고, 그러면 되먹임이 약해서 TSH가 계속 높아 갑상샘이 커지는데, 이것이 <b>갑상샘종</b>입니다. 식탁용 소금에 아이오딘을 넣는 까닭입니다.</p>`,
    cam: { target: [ST.thyroid, 5.2, 0], az: -8, el: 6, dist: 38 }, lit: 'feedbackT', look: {}, scene: 'thyroid',
    fig: "농도를 일정하게 유지하는 회로",
  },
  {
    kicker: '5.4', title: "혈당: 인슐린과 글루카곤", sub: "이자에서 나오는, 서로 반대로 작용하는 두 호르몬",
    body: `
      <p class="lede">이자는 소화샘이면서 내분비샘이기도 합니다. <b>이자섬</b>은 공복 혈당을 약 ${M.GLU.normal[0]}–${M.GLU.normal[1]} mg/dL의 좁은 범위로 유지합니다.</p>
      <ul>
        <li>식사 뒤 혈당이 오르면 <b>베타 세포</b>가 <b>인슐린</b>을 분비합니다. 인슐린은 근육 세포와 지방 세포가 포도당을 흡수하게 하고, 간은 이를 <b>글리코젠</b>으로 저장합니다. 혈당이 내려갑니다.</li>
        <li>식사 사이에 혈당이 내려가면 <b>알파 세포</b>가 <b>글루카곤</b>을 분비합니다. 간이 글리코젠을 분해하고 새 포도당을 만들어 혈액으로 내보냅니다. 혈당이 오릅니다.</li>
      </ul>
      <p>그림은 예시로 하루 중 한 구간을 그립니다. 반 시간째의 식사, 혈당 상승과 인슐린 반응, 그리고 몇 시간 뒤 글루카곤이 맞서는 혈당 하강입니다.</p>
      <p><b>당뇨병</b>에서는 이 조절이 실패합니다. <b>1형</b>에서는 면역계가 베타 세포를 파괴하여 인슐린이 없습니다. 더 흔한 <b>2형</b>에서는 세포가 인슐린에 잘 반응하지 않습니다. 혈당이 계속 높고(고혈당), 두 번의 검사에서 공복 혈당이 ${M.GLU.diabetes} mg/dL 이상이면 보통 진단 기준(미국 당뇨병 학회)입니다.</p>`,
    cam: { target: [ST.glucose, 4.4, 0], az: -6, el: 4, dist: 46 }, lit: 'glucoseG', look: {}, scene: 'glucose',
    fig: "식사 뒤",
  },
  {
    kicker: '5.5', title: "부신과 스트레스", sub: "겉질과 속질",
    body: `
      <p class="lede">콩팥 위에 있는 각 부신은 사실 두 개의 샘이 하나로 합쳐진 것입니다. 스테로이드 호르몬을 만드는 바깥쪽 <b>겉질</b>과, 교감 신경계의 일부처럼 작용하는 안쪽 <b>속질</b>입니다.</p>
      ${tbl(['layer', 'makes', 'effect'], M.ZONES.map(z => [z.name, z.makes, z.does]))}
      <p>스트레스 반응에는 두 가지 속도가 있습니다.</p>
      <ul>
        <li><b>빠른 반응:</b> 교감 신경이 속질을 자극하여 몇 초 안에 <b>에피네프린</b>과 <b>노르에피네프린</b>(약 4 대 1)이 분비됩니다. 심박수, 혈압, 혈당이 오릅니다.</li>
        <li><b>느린 반응:</b> 시상하부가 CRH를, 뇌하수체가 ACTH를, 겉질이 <b>코르티솔</b>을 분비합니다. 코르티솔은 몇 시간에 걸쳐 (단백질과 지방으로부터) 혈당을 높이고 염증과 면역계를 억제합니다. 코르티솔이 오래 높으면 근육이 줄고, 상처가 잘 낫지 않고, 감염이 늘어나는 대가가 따릅니다.</li>
      </ul>
      <p>그림은 부신을 열어 바깥에서 안쪽으로 각 층을 차례로 밝힙니다.</p>`,
    cam: { target: [ST.adrenal + 1, 4.6, 0], az: -6, el: 8, dist: 34 }, lit: 'fasc', look: {}, scene: 'adrenal',
    fig: "바깥에서 안쪽으로 본 부신",
  },
  {
    kicker: '5.6', title: "난소 주기와 자궁 주기", sub: "약 28일에 걸친 FSH, LH, 에스트로젠, 프로게스테론",
    body: `
      <p class="lede">생식계는 감수 분열로 <b>생식 세포</b>, 즉 난자와 정자를 만들며, 각각 염색체가 ${M.CHROMO.gamete}개입니다. 남성에서는 정소가 사춘기부터 FSH와 테스토스테론(LH에 반응하여 분비됨)의 조절 아래 정자를 계속 만듭니다. 여성에서는 난자가 한 달 주기로 성숙하며, 그림은 전형적인 ${M.DAYS}일 동안의 주기를 그립니다(모양은 예시).</p>
      <ul>
        <li><b>1–${M.MENSES}일째, 월경:</b> 자궁 안막(자궁내막)이 떨어져 나갑니다.</li>
        <li><b>난포기:</b> FSH가 난소의 난포를 자라게 하고, 난포는 <b>에스트로젠</b>을 만들어 안막을 다시 만듭니다.</li>
        <li><b>배란, 약 ${M.OVULATE}일째:</b> 높은 에스트로젠이 뇌하수체를 음성 되먹임에서 양성 되먹임으로 바꾸고, <b>LH 급증</b>이 난포가 난자를 내보내게 합니다.</li>
        <li><b>황체기:</b> 빈 난포는 <b>황체</b>가 되어 <b>프로게스테론</b>(과 에스트로젠)을 만들어 안막을 준비된 상태로 유지합니다. 임신이 되지 않으면 약 2주 뒤 황체가 퇴화하고, 프로게스테론이 줄어 월경이 다시 시작됩니다.</li>
      </ul>
      <p>주기의 길이는 사람마다 다릅니다. 황체기가 더 일정한 부분이므로, 배란은 다음 월경 약 14일 <i>전</i>입니다.</p>`,
    cam: { target: [ST.cycle, 5.0, 0], az: -6, el: 4, dist: 38 }, lit: 'lhC', look: {}, scene: 'cycle',
    fig: "한 사이클",
  },
  {
    kicker: '5.7', title: "수정과 임신", sub: "접합자, 난할, 착상, hCG",
    body: `
      <p class="lede">수정은 보통 나팔관에서 일어납니다. 난자에 닿은 많은 정자 가운데 하나만 난자와 융합하고, 그 뒤 난자의 겉껍질이 나머지를 막습니다.</p>
      <p>융합된 세포인 <b>접합자</b>의 염색체는 ${M.CHROMO.gamete} + ${M.CHROMO.gamete} = ${M.CHROMO.zygote}개입니다. 접합자는 자라지 않고 체세포 분열로 나뉩니다(<b>난할</b>). 세포 2개, 4개, 8개가 되고, 속이 찬 덩어리인 <b>상실배</b>가 되며, 이어 속이 빈 <b>포배</b>가 되어 수정 약 1주 뒤 자궁 안막에 착상합니다. 그림은 처음 몇 단계를 보여 줍니다.</p>
      <p>착상하는 포배의 바깥층은 <b>사람 융모성 생식샘 자극 호르몬(hCG)</b>을 분비하는데, 이것이 황체를 살려 두어 프로게스테론을 계속 만들게 하므로 안막이 떨어지지 않습니다. 임신 테스트는 hCG를 감지합니다. 나중에는 태반이 프로게스테론과 에스트로젠 생산을 넘겨받습니다.</p>
      <p>만삭 임신은 수정부터 약 ${M.WEEKS}주(마지막 월경부터는 약 40주) 지속됩니다. 분만은 양성 되먹임의 예입니다. 자궁목이 늘어나면 <b>옥시토신</b>이 분비되고, 이것이 수축을 세게 하며, 수축이 자궁목을 더 늘입니다.</p>`,
    cam: { target: [ST.fert, 5.0, 0], az: -8, el: 6, dist: 32 }, lit: 'zygoteF', look: {}, scene: 'fert',
    fig: "처음의 분열",
  },
];

const gland = k => ({ text: `${gl(k).name}: ${gl(k).makes}; ${gl(k).does}.`, facts: s => [["지금 표시 중", glandNow(s).name]] });
const zone = k => ({ text: `${zn(k).name}: ${zn(k).makes}. ${zn(k).does}.`, facts: s => [["지금 표시 중", zoneNow(s).name]] });
export const PLATES = {
  bodyE: { text: "내분비샘이 보이도록 투명하게 그린 몸.", facts: () => [["표시된 분비샘", `${M.GLANDS.length}`]] },
  hypothalamusE: gland('hypothalamusE'), pituitaryE: gland('pituitaryE'), pineal: gland('pineal'), thyroidE: gland('thyroidE'), parathyroid: gland('parathyroid'),
  thymus: gland('thymus'), adrenalE: gland('adrenalE'), pancreasE: gland('pancreasE'), gonads: gland('gonads'),
  cellsR: { text: "표적 세포 2개. 호르몬은 그 수용체가 있는 세포에만 작용합니다.", facts: () => [['receptor', "하나의 호르몬에 특이적"]] },
  surfaceR: { text: "세포막을 통과할 수 없는 호르몬을 위한 세포막 수용체.", facts: () => [['hormones', "펩타이드, 단백질, 에피네프린"]] },
  innerR: { text: "막을 통과해 확산하는 호르몬을 위한 세포 안의 수용체.", facts: () => [['hormones', "스테로이드, 갑상샘 호르몬"], ["에게 작용함", "유전자 발현"]] },
  hormoneR: { text: "펩타이드 호르몬(왼쪽)과 스테로이드 호르몬(오른쪽).", facts: s => [['now', M.recStep(M.U(s, 'receptors'))]] },
  cAMP: { text: "고리형 AMP, 가장 흔한 2차 전달자: 세포 안에서 신호를 중계하고 증폭합니다.", facts: () => [["재료", 'ATP']] },
  hypo: { text: "시상하부와 뇌하수체를 붙들고 있는 줄기(깔때기).", facts: () => [['makes', "분비 호르몬, ADH와 옥시토신"]] },
  anterior: { text: "뇌하수체 전엽: 문맥 혈액으로 도착하는 호르몬이 조절하는 샘 조직.", facts: () => M.ANTERIOR.map(a => [a[0], a[1]]) },
  posterior: { text: "뇌하수체 후엽: 시상하부 호르몬 2가지를 저장하고 분비하는 신경 조직.", facts: () => M.POSTERIOR.map(a => [a[0], a[1]]) },
  pitH: { text: "이동하는 호르몬: 전엽으로는 분비 호르몬, 후엽으로는 축삭을 따라 ADH와 옥시토신.", facts: s => [["현재 경로", M.cycle(s, 'pituitary', 2).k ? "축삭(후엽)" : "문맥 혈액(전엽)"]] },
  axisT: { text: "위에서 아래로 본 갑상샘 축.", facts: () => M.AXIS.slice(0, 3).map((a, i) => [a, `releases ${M.AXIS_H[i]}`]) },
  thyroidT: { text: "갑상샘: 협부로 이어진 두 엽, 기관 앞에 있습니다.", facts: () => [['needs', 'iodine'], ["더 강력함", 'T₃']] },
  downT: { text: "각 호르몬이 다음 분비샘을 자극합니다.", facts: s => [["지금 분비", M.driveAt(M.U(s, 'thyroid')) > 0.5 ? 'high' : 'low']] },
  feedbackT: { text: "음성 되먹임: 갑상샘 호르몬이 TRH와 TSH의 분비를 늦춥니다.", facts: s => [["현재 준위", M.levelAt(M.U(s, 'thyroid')) > 0.5 ? "높음: 강한 되먹임" : "낮음: 약한 되먹임"]] },
  levelT: { text: "혈액 속 갑상샘 호르몬의 수준(상대값).", facts: s => [['now', `눈금의 ${Math.round(100 * M.levelAt(M.U(s, 'thyroid')))}%`]] },
  glucoseG: { text: "식사가 있는 5시간 동안의 혈당(예시).", facts: s => { const t = M.tGlu(M.U(s, 'glucose')); return [['now', `${Math.round(M.gluAt(t))} mg/dL`], ['hour', t.toFixed(1)]]; } },
  normalG: { text: "정상 공복 범위.", facts: () => [['range', `${M.GLU.normal[0]}–${M.GLU.normal[1]} mg/dL`], ["당뇨병(공복)", `${M.GLU.diabetes} mg/dL 이상`]] },
  islets: { text: "이자섬: 분비하는 두 호르몬을 막대로 표시했습니다.", facts: () => [["베타 세포", 'insulin'], ["알파 세포", 'glucagon']] },
  insulin: { text: "인슐린: 혈당이 높을 때 분비되어 혈당을 낮춥니다.", facts: () => [['from', "베타 세포"], ['liver', "글리코젠을 저장합니다"]] },
  glucagon: { text: "글루카곤: 혈당이 낮을 때 분비되어 혈당을 높입니다.", facts: () => [['from', "알파 세포"], ['liver', "글리코젠을 분해합니다"]] },
  kidneyA: { text: "위에 부신이 올라가 있는 콩팥.", facts: () => [["부신의 다른 이름:", "콩팥위샘"]] },
  glom: zone('glom'), fasc: zone('fasc'), retic: zone('retic'), medulla: zone('medulla'),
  hormonesC: { text: "28일 주기 동안의 호르몬 수준(예시 모양): FSH, 에스트로젠, 오늘 표시.", facts: s => [['day', `${Math.min(Math.floor(M.dayAt(M.U(s, 'cycle'))) + 1, M.DAYS)}`]] },
  lhC: { text: "LH: 높은 에스트로젠이 일으킨 급증이 배란을 일으킵니다.", facts: () => [['ovulation', `약 ${M.OVULATE}일째`]] },
  progC: { text: "배란 뒤 황체에서 나오는 프로게스테론.", facts: () => [['keeps', "착상 준비가 된 안막"]] },
  ovaryC: { text: "난소: 난포가 자라고, 배란하고, 황체가 됩니다.", facts: s => [['now', M.phase(M.dayAt(M.U(s, 'cycle')))]] },
  liningC: { text: "자궁 안막: 떨어져 나가고, 다시 만들어지고, 유지됩니다.", facts: s => [['now', M.phase(M.dayAt(M.U(s, 'cycle')))]] },
  eggF: { text: "겉껍질 안의 난자(2차 난모세포).", facts: () => [['chromosomes', `${M.CHROMO.gamete}`]] },
  spermF: { text: "난자에 도달하는 정자.", facts: () => [["각각의 염색체", `${M.CHROMO.gamete}`]] },
  zygoteF: { text: "접합자와 첫 분열(난할).", facts: s => [['now', M.FERT[M.fertAt(M.U(s, 'fert'))]], ['chromosomes', `${M.CHROMO.zygote}`]] },
};
