// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const kv = p => Math.round(M.karvonen(p));
const zt = s => M.ZRUN * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'zones'));
const pw = s => M.WEEKS * 0.999 * M.U(s, 'period');
const comp = k => M.COMPONENTS.find(c => c.key === k);

export const PAGES = [
  {
    kicker: "6단원", title: "훈련", sub: "체력 요소와 훈련이 이를 키우는 방법",
    body: `
      <p class="lede">체력은 하나가 아닙니다. 마라톤 선수, 체조 선수, 골키퍼는 모두 체력이 좋지만 방식이 다릅니다. 훈련은 그 종목과 그 사람에게 어떤 요소가 중요한지 이름을 붙이는 것에서 시작합니다.</p>
      ${tbl(['component', "정의", "흔한 검사"], M.COMPONENTS.map(c => [`${c.name}${c.kind === 'skill' ? ' (skill)' : ''}`, c.is, c.test]))}
      <p><b>건강 관련</b> 요소(앞의 다섯 개, 그림의 파란색)는 몸이 얼마나 잘 작동하는지와 질병의 위험에 영향을 줍니다. <b>기능 관련</b> 요소(“skill”로 표시)는 사람이 스포츠에서 동작을 얼마나 잘 해내는지에 영향을 줍니다. 신경계에 더 많이 달려 있고 일부는 유전됩니다.</p>
      <p><b>체력 프로필</b>은 선수를 요소마다 점수로 나타냅니다. 이를 종목의 요구와 비교하면 무엇을 훈련할지 알 수 있습니다. 그림은 가상의 축구 미드필더를 보여 줍니다. 한 경기에서 10 km 이상을 달리기 위해 심폐 지구력이 높고(${comp('cardio').score}/10), 유연성은 낮습니다(${comp('flex').score}/10).</p>
      <p>다음 페이지들은 훈련을 어떻게 계획해야 하는지를 다룹니다. 훈련이 효과를 내게 하는 <b>원리</b>, <b>FITT</b> 변인, <b>방법</b>, 한 시즌의 <b>주기화</b>입니다.</p>`,
    cam: { target: [ST.components, 4.2, 0], az: -8, el: 12, dist: 58 }, lit: 'cardio', look: {}, scene: 'components',
    fig: "체력 프로필",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "훈련의 원리", sub: "과부하, 점진성, 특이성, 회복, 다양성, 가역성",
    body: `
      <p class="lede">몸은 가해지는 요구에 적응합니다. 다만 가해진 요구에만 적응하고, 회복할 시간이 있을 때만 적응합니다.</p>
      ${tbl(['principle', 'meaning'], M.PRINCIPLES.map(p => [p.name, p.is]))}
      <p>그림은 예시 반응을 보여 줍니다. 세션(파랑)마다 곧바로 <b>피로</b>가 생겨 수행이 떨어집니다. <b>회복</b> 동안 몸은 고치고 더 쌓아 올려서 수행이 처음보다 높게 반등합니다(<b>초과회복</b>). 다음 세션은 조금 더 힘들게(<b>점진적 과부하</b>) 그 높아진 수준에서 시작하므로 체력이 세션마다 올라갑니다.</p>
      <ul>
        <li>과부하가 너무 적으면 적응할 것이 없습니다. 너무 많거나 회복이 너무 적으면 피로가 쌓여 과훈련으로 가는 길이 됩니다.</li>
        <li><b>특이성</b>: 단거리 선수의 세션은 ATP–CP 시스템과 속근 섬유를, 장거리 선수의 세션은 유산소 시스템을 훈련합니다. 수영 선수의 VO₂max는 수영하며 측정할 때 가장 크게 향상됩니다.</li>
        <li><b>가역성</b>: ${M.STOP}일째에 훈련을 멈추면 얻은 효과가 사라집니다. 유산소 적응은 몇 주 안에 사라지고, 근력은 더 천천히 사라집니다.</li>
        <li><b>다양성</b>은 훈련을 흥미롭게 하고 조직마다 부담을 나누어 과사용 부상을 줄입니다.</li>
      </ul>`,
    cam: { target: [ST.overload, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'perf', look: {}, scene: 'overload',
    fig: "과부하, 회복, 가역성",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "FITT", sub: "빈도, 강도, 시간, 유형",
    body: `
      <p class="lede">과부하는 FITT라고 기억하는 네 가지 변인으로 가합니다.</p>
      <ul>
        <li><b>빈도(Frequency)</b>: 얼마나 자주, 주당 세션 수.</li>
        <li><b>강도(Intensity)</b>: 얼마나 세게, 최대 심박수나 심박수 예비량의 %, 1RM의 %, 속도, 또는 운동 자각도.</li>
        <li><b>시간(Time)</b>: 세션마다 얼마나 오래(또는 총 훈련량).</li>
        <li><b>종류(Type)</b>: 어떤 활동인지, 특이성에 따라 고름.</li>
      </ul>
      <p>그림은 가상의 초보자의 계획과 여덟 주 뒤 같은 사람의 계획을 보여 줍니다.</p>
      ${tbl(['', M.PLAN_A.name, M.PLAN_B.name], [['frequency', `주 ${M.sessions(M.PLAN_A)}`, `주 ${M.sessions(M.PLAN_B)}`], ['intensity', `최대 심박수의 ${M.PLAN_A.hr[0]}–${M.PLAN_A.hr[1]}%`, `최대 심박수의 ${M.PLAN_B.hr[0]}–${M.PLAN_B.hr[1]}%`], ['time', `${M.PLAN_A.min} min`, `${M.PLAN_B.min} min`], ['type', M.PLAN_A.type, M.PLAN_B.type], ["주당 분", M.weekMin(M.PLAN_A), M.weekMin(M.PLAN_B)]])}
      <p>네 변인 모두 올랐지만 서서히 올랐습니다. 주간 훈련량이 여덟 주 동안 ${M.weekMin(M.PLAN_A)}분에서 ${M.weekMin(M.PLAN_B)}분으로 늘었습니다. 한 번에 한 변인씩 올리고 주간 증가를 완만하게 유지하면, 회복할 시간을 남기면서 과부하를 가할 수 있습니다.</p>
      <p>세션은 한 주에 걸쳐 나누어, 힘든 날 뒤에 편한 날이 오게 합니다.</p>`,
    cam: { target: [ST.fitt, 3.6, 0], az: -10, el: 14, dist: 52 }, lit: 'plan', look: {}, scene: 'fitt',
    fig: "점진적으로 늘리는 주간 계획",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "심박수 구간", sub: "카보넨 방법으로 강도 정하기",
    body: `
      <p class="lede">심박수는 산소 섭취량과 함께 오르므로 유산소 강도를 정하고 점검하는 편리한 방법입니다.</p>
      <p>최대 심박수는 흔히 220 − 나이로 추정합니다(개인차가 10 bpm 이상 나기도 합니다). <b>카보넨 방법</b>은 안정 시 심박수도 쓰며, 안정 시와 최대 사이의 범위인 <b>심박수 예비량</b>(HRR)으로 계산합니다.</p>
      <div class="eq">${tex(String.raw`\text{target HR} = \text{HR}_\text{rest} + p \times (\text{HR}_\text{max} - \text{HR}_\text{rest})`)}</div>
      <p>안정 시 심박수가 ${M.HR_REST} bpm인 가상의 ${M.AGE}세가 HRR의 ${100 * M.TARGET[0]}–${100 * M.TARGET[1]}%로 훈련한다고 합시다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{HR}_\text{max} &= 220 - ${M.AGE} = ${M.HR_MAX}\ \text{bpm} \qquad \text{HRR} = ${M.HR_MAX} - ${M.HR_REST} = ${M.HRR}\ \text{bpm}\\ ${100 * M.TARGET[0]}\% &: ${M.HR_REST} + ${M.TARGET[0]} \times ${M.HRR} = ${f(M.karvonen(M.TARGET[0]), 1)} \approx ${kv(M.TARGET[0])}\ \text{bpm}\\ ${100 * M.TARGET[1]}\% &: ${M.HR_REST} + ${M.TARGET[1]} \times ${M.HRR} = ${f(M.karvonen(M.TARGET[1]), 1)} \approx ${kv(M.TARGET[1])}\ \text{bpm}\end{aligned}`)}</div>
      <p>더 단순한 <b>%HRmax 방법</b>은 같은 백분율에 대해 ${Math.round(M.pctMax(M.TARGET[0]))}–${Math.round(M.pctMax(M.TARGET[1]))} bpm을 줍니다. 안정 시 심박수를 무시하므로 더 낮습니다. 안정 시 심박수가 낮은 더 건강한 사람은 카보넨 방법에서 다른 구간을 얻으며, 이것이 카보넨 방법의 장점입니다.</p>
      ${tbl(["구간(% HRR)", "여기서의 bpm", "훈련 효과"], M.ZONES.map(z => [`${100 * z.p[0]}–${100 * z.p[1]}%`, `${kv(z.p[0])}–${kv(z.p[1])}`, z.name]))}
      <p>다섯 구간 체계는 흔한 관례 하나이며, 코치마다 구간을 다르게 부릅니다. 심박수는 더위, 탈수, 카페인, 스트레스, 일부 약물의 영향을 받으므로 운동 자각도(RPE)와 함께 확인하는 일이 많습니다.</p>`,
    cam: { target: [ST.zones, 3.6, 0], az: -6, el: 6, dist: 50 }, lit: 'target', look: {}, scene: 'zones',
    fig: "심박수 구간",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "훈련 방법: 지속, 인터벌, 파틀렉", sub: "세션 전체에서 강도를 배열하는 방식",
    body: `
      <p class="lede">같은 총 운동량도 아주 다르게 배열할 수 있고, 배열에 따라 무엇이 좋아지는지가 정해집니다.</p>
      ${tbl(['method', "정의"], M.METHODS.map(m => [m.name, m.is]))}
      <ul>
        <li><b>지속</b> 훈련(꾸준한 30분 달리기, 장거리 자전거 타기)은 주로 유산소 시스템과 근지구력을 키웁니다. 단순해서 초보자에게 알맞지만, 단조로울 수 있고 멈췄다 달리는 종목에는 특이적이지 않습니다.</li>
        <li><b>인터벌</b> 훈련은 운동과 계획된 휴식을 번갈아 합니다. 휴식 동안 회복할 수 있으므로 계속해서 유지할 수 있는 것보다 더 많은 총 시간을 고강도로 보냅니다. 운동:휴식 비율과 한 구간의 길이로 에너지 시스템을 겨냥합니다. ATP–CP 시스템에는 짧고 최대 강도인 구간과 긴 휴식(약 1:5 이상), 무산소 해당 과정에는 30 s에서 2분 구간과 약 1:2의 휴식, 유산소 시스템에는 긴 구간과 짧은 휴식(1:1 이하)입니다.</li>
        <li><b>파틀렉</b>(스웨덴어로 “스피드 플레이”)은 속도를 자유롭게 섞으며, 흔히 다양한 지형에서 합니다. 유산소와 무산소 시스템을 함께 훈련하고 구기 종목 선수에게 알맞지만, 강도를 통제하고 기록하기가 어렵습니다.</li>
      </ul>
      <p>그림에서 파란 점이 방법마다 ${M.MRUN}분 세션을 달리며, 켜진 것이 위에서 설명한 방법입니다.</p>`,
    cam: { target: [ST.methods, 4.2, 0], az: -6, el: 6, dist: 42 }, lit: 'interval', look: {}, scene: 'methods',
    fig: "한 세션을 구성하는 세 가지 방법",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "서킷, 저항, 플라이오메트릭 훈련", sub: "스테이션, 세트와 반복, 신장-단축 주기",
    body: `
      <p class="lede">어떤 방법은 시간에 따른 강도가 아니라 운동을 어떻게 구성하느냐로 정의됩니다.</p>
      <p><b>서킷 훈련</b>은 스테이션이 이어진 것으로, 스테이션마다 다른 운동을 쉬는 시간을 거의 두지 않고 차례로 합니다. 그림의 가상의 서킷은 스테이션이 ${M.STATIONS.length}개이고, ${M.WORK_S} s 운동하고 ${M.REST_S} s 동안 다음으로 이동하며, ${M.LAPS}바퀴를 반복합니다. ${M.STATIONS.length} × ${M.LAPS} × (${M.WORK_S} + ${M.REST_S}) s = ${M.CIRCUIT_MIN}분입니다. 신체 부위를 번갈아 하면 한 근육군이 일하는 동안 다른 근육군이 회복하며, 근지구력과 유산소 체력을 키우고 단체에 알맞습니다.</p>
      <p><b>저항 훈련</b>은 웨이트, 밴드, 체중을 씁니다. 부하는 <b>1회 최대 반복(1RM)</b>의 백분율로 정하고, 목표가 반복 횟수와 휴식을 정합니다.</p>
      ${tbl(['goal', 'reps', 'load', 'sets', 'rest'], M.RESIST.map(r => [r.goal, r.reps, r.load, r.sets, r.rest]))}
      <p>스쿼트 1RM이 ${M.ONE_RM} kg인 가상의 선수에서, 근력 훈련을 ${M.LOAD_PCT}%로 하면 ${M.ONE_RM} × ${M.LOAD_PCT / 100} = ${M.LOAD_KG} kg을 씁니다.</p>
      <p><b>플라이오메트릭 훈련</b>(바운딩, 호핑, 뎁스 점프)은 <b>신장-단축 주기</b>를 이용합니다. 부하를 받으며 빠르게 늘어난 근육(신장성 국면)이 곧바로 짧아지면(단축성), 힘줄에 저장된 탄성 에너지와 신장 반사 덕분에 더 강하게 수축합니다. 지면 접촉 시간을 짧게 유지하는 것이 핵심입니다. 점프와 스프린트의 파워를 키우지만 충격이 크므로 근력의 바탕과 신중한 점진이 필요합니다.</p>`,
    cam: { target: [ST.circuit, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'athlete', look: {}, scene: 'circuit',
    fig: "서킷",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "주기화", sub: "대주기, 중주기, 소주기",
    body: `
      <p class="lede">선수는 일 년 내내 힘들게 훈련하며 모든 경기에서 절정에 이를 수 없습니다. <b>주기화</b>는 훈련 연도를 각각 목표가 있는 국면으로 나누어, 중요할 때 체력이 절정에 오르게 합니다.</p>
      <ul>
        <li><b>마크로사이클</b>은 계획 전체이며, 흔히 한 시즌이나 한 해입니다(올림픽 주기는 4년).</li>
        <li><b>메조사이클</b>은 유산소 기반이나 속도처럼 하나의 초점이 있는 몇 주 단위의 블록입니다.</li>
        <li><b>마이크로사이클</b>은 보통 한 주의 세션입니다.</li>
      </ul>
      ${tbl(['phase', "주(그림)", 'aim'], M.PHASES.map(p => [p.name, `${p.from}–${p.to}`, p.does]))}
      <p>그림은 전형적인 예시 패턴을 보여 줍니다. <b>훈련량</b>(파랑)은 초반에 높고 줄어들며, <b>강도</b>(빨강)는 초반에 낮고 올라갑니다. 주요 대회(${M.PEAK_WEEK}주차) 전에 선수는 <b>테이퍼링</b>을 합니다. 강도는 유지하면서 훈련량을 한 주에서 세 주 동안 크게 줄여 피로가 가시고 훈련의 성과가 드러나게 합니다.</p>
      <p>시즌이 긴 팀 종목은 한 번만 절정에 오를 수 없으므로 더 짧은 주기와 대회 국면 동안의 유지 훈련을 계획합니다. 주기화에는 과훈련을 막는 회복 주간도 들어 있습니다.</p>`,
    cam: { target: [ST.period, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'intensity', look: {}, scene: 'period',
    fig: "주기화한 한 시즌",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "준비 운동과 정리 운동", sub: "세션을 준비하고 세션에서 회복하기",
    body: `
      <p class="lede">세션은 몸을 앞으로 할 일을 향해 서서히 끌어올리며 시작하고, 서서히 내려 주며 끝납니다.</p>
      <p><b>준비 운동</b>은 보통 맥박을 올리는 운동(가벼운 조깅)에서 가동성 운동과 동적 스트레칭을 거쳐, 강도를 높여 가는 종목별 연습으로 나아갑니다. 그 효과는 다음과 같습니다.</p>
      <ul>
        <li>근육 온도가 올라가 효소 활동과 신경 전도가 빨라지고, 근육과 힘줄이 더 잘 늘어나며, 헤모글로빈이 산소를 더 쉽게 내놓습니다.</li>
        <li>심박수와 일하는 근육의 혈류가 늘어 유산소 시스템이 이미 작동하고 있어 산소 결핍이 더 작습니다.</li>
        <li>기능을 미리 연습하고 심리적으로 준비합니다(각성, 집중).</li>
      </ul>
      <p>준비 운동은 대부분의 연구에서 수행을 높여 줍니다. 부상을 막는다는 근거는 중간 정도이며, 체계적인 프로그램(단체 종목의 신경근 준비 운동 같은)에서 가장 강합니다. 폭발적인 종목 직전에 오래 유지하는 정적 스트레칭은 파워를 조금 줄일 수 있으므로 대개 동적 스트레칭을 선호합니다.</p>
      <p><b>정리 운동</b>(가벼운 활동 뒤 스트레칭)은 심박수를 서서히 낮추고 근육 펌프가 혈액을 심장으로 계속 돌려보내게 하여, 다리에 피가 고이는 것과 어지럼증을 막습니다. 적극적 회복은 가만히 쉬는 것보다 혈중 젖산을 더 빨리 제거합니다. 지연성 근육통을 막는다고 밝혀지지는 않았습니다.</p>`,
    cam: { target: [ST.warm, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'wu', look: {}, scene: 'warm',
    fig: "처음부터 끝까지의 한 세션",
  },
  {
    kicker: "A.3.2 · IB SEHS", title: "활동적으로 지내기: 얼마나", sub: "WHO 권고 지침",
    body: `
      <p class="lede">신체 활동은 학교까지 걷는 것부터 경기까지 에너지를 쓰는 모든 움직임입니다. 세계보건기구(2020)는 성인에게 다음을 권고합니다.</p>
      <ul>
        <li>주당 중간 강도 유산소 활동 <b>${M.WHO.adults.moderate[0]}–${M.WHO.adults.moderate[1]}분</b>, 또는 고강도 활동 <b>${M.WHO.adults.vigorous[0]}–${M.WHO.adults.vigorous[1]}분</b>, 또는 둘을 섞어서.</li>
        <li>주 <b>${M.WHO.adults.strength}일</b> 이상 근력 강화 활동.</li>
        <li>앉아 있는 시간을 줄이기: 어떤 활동이든 안 하는 것보다 낫고, 더 하면 더 큰 효과가 있습니다.</li>
      </ul>
      <p>어린이와 청소년(5–17세)은 하루 평균 중간에서 고강도 활동 <b>${M.WHO.youth.daily}분</b>이며, 고강도 활동과 근력 및 뼈 강화 활동을 주 ${M.WHO.youth.vigorousDays}일 이상 합니다.</p>
      <p>그림은 가상의 한 주를 합산합니다. 빠르게 걷거나 자전거를 타는 ${M.ACTIVE.find(m => m)}분을 ${M.ACTIVE.filter(m => m).length}일 하면 ${M.ACTIVE_TOT}분으로, 성인 범위의 하한입니다. 고강도 활동 1분은 대략 중간 강도 2분으로 치므로, 고강도 ${M.WHO.adults.vigorous[0]}분이 같은 역할을 합니다.</p>
      <p><b>중간 강도</b> 활동은 호흡과 심박수를 눈에 띄게 높입니다(말은 할 수 있지만 노래는 못 하며, 안정 시 에너지 사용의 약 3~6배). <b>고강도</b> 활동은 문장으로 말하기 어렵게 만듭니다(안정 시의 약 6배 이상).</p>
      <p>세계 청소년의 대부분과 성인의 사분의 일 넘게는 이 권고를 지키지 못하며, 그래서 신체 활동 부족이 주요 공중 보건 문제로 다루어집니다.</p>`,
    cam: { target: [ST.benefits, 3.6, 0], az: -6, el: 8, dist: 44 }, lit: 'total', look: {}, scene: 'benefits',
    fig: "권고 지침을 향한 한 주",
  },
  {
    kicker: "A.3.2 · IB SEHS", title: "활동적으로 지내는 것의 이점", sub: "심혈관, 대사, 정신 건강",
    body: `
      <p class="lede">규칙적인 활동은 몸의 거의 모든 계통을 바꾸고 주요 만성 질환의 위험을 낮춥니다.</p>
      <p><b>심혈관.</b> 지구력 훈련은 좌심실을 키우고 혈액량을 늘려, 한 번 뛸 때마다 더 많은 혈액을 내보냅니다. 안정 시 몸이 필요로 하는 심박출량은 거의 같으므로 심장이 덜 자주 뜁니다(<b>안정 시 서맥</b>). 가상의 값으로 보면 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`Q = \text{HR} \times \text{SV}: \quad ${M.HEARTS[0].hr} \times ${M.HEARTS[0].sv}\ \text{mL} = ${f(M.Q(M.HEARTS[0]), 2)}\ \text{L/min} \qquad ${M.HEARTS[1].hr} \times ${M.HEARTS[1].sv}\ \text{mL} = ${f(M.Q(M.HEARTS[1]), 2)}\ \text{L/min}`)}</div>
      <p>활동은 안정 시 혈압을 낮추고, HDL 콜레스테롤을 높이며, 혈관벽의 기능을 좋게 하여 관상동맥 질환과 뇌졸중의 위험을 줄입니다.</p>
      <p><b>대사.</b> 일하는 근육은 포도당을 흡수하고, 훈련은 인슐린 민감성을 높여 제2형 당뇨병의 위험을 낮춥니다. 활동은 체지방(에너지 균형)을 조절하고 뼈를 강하게 하여 골다공증 위험을 줄이며, 일부 암(대장암, 유방암)의 위험도 낮춥니다.</p>
      <p><b>정신.</b> 규칙적인 활동은 우울과 불안 증상을 줄이고, 기분, 수면, 자존감을 좋게 하며, 노년에도 인지 기능을 뒷받침합니다. 팀 스포츠는 사회적 접촉을 더합니다.</p>
      <p>이 이점은 용량-반응 양상을 따릅니다. 가장 큰 효과는 활동하지 않던 상태에서 조금 활동하는 상태로 옮겨 갈 때 나옵니다.</p>`,
    cam: { target: [ST.heart, 3.4, 0], az: -6, el: 8, dist: 48 }, lit: 'trained', look: {}, scene: 'heart',
    fig: "더 적고 더 큰 박동",
  },
  {
    kicker: "A.3.2 · IB SEHS HL", title: "특정 집단을 위한 운동 처방", sub: "어린이, 노인, 만성 질환이 있는 사람",
    body: `
      <p class="lede">운동 처방은 FITT를 한 사람에게 적용합니다. 원리는 같고, 출발점, 위험, 목표가 다릅니다.</p>
      ${tbl(['group', 'emphasis'], M.GROUPS.map(g => [g.name, g.rx]))}
      <ul>
        <li><b>선별 검사</b>가 먼저입니다. PAR-Q+ 같은 설문지로 시작 전에 의학적 조언이 필요한 사람을 가려냅니다.</li>
        <li><b>어린이와 청소년</b>: 놀이와 다양한 운동. 지도와 기술이 좋으면 저항 훈련도 안전합니다. 성인보다 열 조절이 서툴러서 더울 때는 휴식과 수분이 필요합니다.</li>
        <li><b>노인</b>: 근육(근감소증)과 뼈의 손실을 늦추고 낙상을 막기 위한 근력과 균형 운동, 체중 부하 활동, 더 긴 준비 운동.</li>
        <li><b>임신</b>: 합병증이 없는 여성에게는 주 ${M.WHO.adults.moderate[0]}분 이상의 중간 강도 활동을 권하며, 임신 후기에는 접촉 운동과 오래 똑바로 누워 있는 것을 피합니다.</li>
        <li><b>만성 질환</b>(제2형 당뇨병, 고혈압, 심장 질환, 비만): 낮게 시작해 천천히 올립니다. 당뇨병은 세션 전후로 혈당을 확인하고, 고혈압은 들어 올릴 때 숨을 참지 않습니다.</li>
      </ul>
      <p>심박수가 믿을 수 없을 때(베타 차단제 복용, 임신, 고령) 강도는 <b>보그 RPE 척도</b>(${M.BORG[0]}–${M.BORG[1]})나 <b>말하기 검사</b>로 정합니다. 처방은 사람이 적응함에 따라 점검하고 올립니다.</p>`,
    cam: { target: [ST.groups, 4.4, 0], az: -8, el: 8, dist: 54 }, lit: 'older', look: {}, scene: 'groups',
    fig: "세 가지 운동 처방",
  },
];

const cp = k => { const c = comp(k); return { text: `${c.name} (${c.kind} 관련): ${c.is}.`, facts: () => [['test', c.test], ["프로필 점수", `${c.score}/10 (hypothetical)`]] }; };
const meth = k => { const m = M.METHODS.find(x => x.key === k); return { text: `${m.name} 훈련: ${m.is}.`, facts: s => { const t = M.MRUN * M.frac(M.clk(s, 'methods') / M.RUN.methods); return [['minute', f(t, 1)], ['intensity', `최대의 ${Math.round(m.f(t))}%`]]; } }; };
const phase = k => { const p = M.SESSION.find(x => x.key === k); return { text: `${p.name}: 세션의 ${p.from}–${p.to}분(예시).`, facts: () => [["마지막 심박수", `${Math.round(M.sessHr(p.to - 0.01))} bpm`]] }; };
const heart = k => { const h = M.HEARTS.find(x => x.key === k); return { text: `안정 시 ${h.name}의 심장(가상의 값).`, facts: () => [["심박수", `${h.hr} bpm`], ["1회 박출량", `${h.sv} mL`], ["심박출량", `${f(M.Q(h), 2)} L/min`]] }; };
const grp = k => { const g = M.GROUPS.find(x => x.key === k); return { text: `${g.name}: ${g.rx}.`, facts: () => [['first', "사전 검사(PAR-Q+)"]] }; };
export const PLATES = {
  ...Object.fromEntries(M.COMPONENTS.map(c => [c.key, cp(c.key)])),
  sessions: { text: "훈련 세션: 매번 지난번보다 조금씩 더 힘듭니다. 점진적 과부하.", facts: () => [['sessions', `${M.SESSIONS.length}, 2일마다`], ["마지막 부하", `첫 번째의 ${f(M.SESSIONS[M.SESSIONS.length - 1].w, 2)}배`]] },
  baseline: { text: "훈련을 시작하기 전의 수행.", facts: () => [['level', '1.00']] },
  perf: { text: "수행: 얻은 체력에서 피로를 뺀 값(예시 모형). 세션마다 떨어졌다가 초과회복합니다.", facts: s => { const t = M.DAYS * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'overload')); return [['day', f(t, 1)], ['performance', f(M.perfAt(t), 2)]]; } },
  week: { text: "소주기 하나: 일주일 동안의 세션.", facts: () => [['days', '7']] },
  plan: { text: "세션: 시간에 대한 높이. 강도가 최대 심박수의 70–80%로 오르면 빨갛게 변합니다.", facts: () => [['before', `${M.sessions(M.PLAN_A)} × ${M.PLAN_A.min}분`], ['after', `${M.sessions(M.PLAN_B)} × ${M.PLAN_B.min}분`]] },
  zonesband: { text: "다섯 구간: 각각 심박수 예비량의 10% 폭.", facts: () => [['HRmax', `${M.HR_MAX} bpm`], ['HRR', `${M.HRR} bpm`]] },
  target: { text: `목표 구간: 심박수 예비량의 ${100 * M.TARGET[0]}–${100 * M.TARGET[1]}%.`, facts: () => [['lower', `${kv(M.TARGET[0])} bpm`], ['upper', `${kv(M.TARGET[1])} bpm`]] },
  hr: { text: "꾸준히 달릴 때의 심박수(예시): 처음 몇 분 동안 오르다가 구간 안에서 유지됩니다.", facts: s => [['minute', f(zt(s), 1)], ["심박수", `${Math.round(M.hrAt(zt(s)))} bpm`]] },
  continuous: meth('continuous'), interval: meth('interval'), fartlek: meth('fartlek'),
  floor: { text: "스테이션으로 이루어진 서킷: 스테이션마다 다른 운동이며 신체 부위를 번갈아 합니다.", facts: () => [["총 시간", `${M.CIRCUIT_MIN} min`]] },
  ...Object.fromEntries(M.STATIONS.map((n, i) => [`st${i}`, { text: `${i + 1}번 스테이션: ${n.toLowerCase()}.`, facts: () => [['work', `${M.WORK_S} s`], ['then', `다음으로 이동하는 데 ${M.REST_S} s`]] }])),
  athlete: { text: "선수는 스테이션마다 운동하고 곧바로 다음으로 이동합니다.", facts: s => [["현재 스테이션", M.STATIONS[M.cycle(s, 'circuit', M.STATIONS.length).k]]] },
  phases: { text: "하나의 마크로사이클의 국면(예시 시즌).", facts: s => [['week', `${Math.floor(pw(s)) + 1}`], ['phase', M.phaseAt(pw(s)).name]] },
  volume: { text: "훈련량: 훈련의 양. 준비기에 높고 테이퍼링에서 줄어듭니다.", facts: s => [['now', f(M.volAt(pw(s)), 2)]] },
  intensity: { text: "강도: 훈련의 세기. 대회 국면으로 갈수록 올라갑니다.", facts: s => [['now', f(M.intAt(pw(s)), 2)]] },
  thisweek: { text: "일주일: 소주기.", facts: s => [['week', `${Math.floor(pw(s)) + 1}`], ['aim', M.phaseAt(pw(s)).does]] },
  wu: phase('wu'), main: phase('main'), cd: phase('cd'),
  sesshr: { text: "세션 동안의 심박수(예시).", facts: () => [['peak', `${Math.round(Math.max(...Array.from({ length: 600 }, (_, i) => M.sessHr(i / 10))))} bpm`]] },
  daily: { text: "하루의 중간 강도 활동 시간(분)(가상).", facts: () => M.WEEK.map((d, i) => [`day ${i + 1}`, `${M.ACTIVE[i]} min`]) },
  total: { text: "그 주의 누적 합계.", facts: () => [['week', `${M.ACTIVE_TOT} min`]] },
  guide: { text: `WHO(2020): 성인은 주당 중간 강도 ${M.WHO.adults.moderate[0]}–${M.WHO.adults.moderate[1]}분 또는 고강도 ${M.WHO.adults.vigorous[0]}–${M.WHO.adults.vigorous[1]}분 활동.`, facts: () => [['plus', `주 ${M.WHO.adults.strength}일 이상 근력 운동`]] },
  untrained: heart('untrained'), trained: heart('trained'),
  youth: grp('youth'), older: grp('older'), chronic: grp('chronic'),
};
