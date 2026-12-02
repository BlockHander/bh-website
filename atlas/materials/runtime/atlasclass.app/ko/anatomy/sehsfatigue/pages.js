// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const plan = k => M.RS_PLANS.find(p => p.key === k);
const trace = (s, key, a, b) => a + (b - a) * 0.999 * M.smooth(0.03, 0.86, M.U(s, key));

export const PAGES = [
  {
    kicker: "7장 · IB SEHS HL", title: "피로와 회복", sub: "근육이 지치는 이유와 회복되는 과정",
    body: `
      <p class="lede"><b>피로</b>는 운동으로 힘이나 일률을 내는 능력이 떨어졌다가 휴식으로 되돌아오는 현상입니다. 원인은 운동의 종류에 따라 다릅니다. 스프린트와 마라톤은 근육을 지치게 하는 방식이 다릅니다.</p>
      <p>반복 스프린트 검사로 확인할 수 있습니다. 가상의 선수가 ${M.SPR.work}초짜리 스프린트를 ${M.SPR.n}번 하고 사이마다 ${M.SPR.rest}초씩 쉬며, 매번 최대 파워를 측정합니다.</p>
      ${tbl(['sprint', ...M.POWER.map((_, i) => i + 1)], [["최대 파워(W)", ...M.POWER]])}
      <p><b>피로 지수</b>는 파워가 얼마나 떨어졌는지를 요약합니다.</p>
      <div class="eq">${tex(String.raw`\text{fatigue index} = \frac{\text{highest} - \text{lowest}}{\text{highest}} \times 100 = \frac{${M.P_PEAK} - ${M.P_LOW}}{${M.P_PEAK}} \times 100 = ${f(M.FI, 1)}\%`)}</div>
      <p>파워는 처음 몇 번의 스프린트에서 가장 빠르게 떨어집니다. ${M.SPR.rest}초의 휴식이 채울 수 있는 속도보다 크레아틴 인산 저장량이 더 빨리 줄기 때문입니다. 이후에는 유산소 시스템이 에너지를 더 많이 공급하면서 완만해집니다. PCr 회복이 더 빠른 체력 좋은 선수는 피로 지수가 더 낮습니다.</p>
      <p>이 단원에서는 피로가 <b>어디에서</b> 생기는지(중추 또는 말초), 그다음 <b>무엇이</b> 원인인지(PCr과 글리코젠 고갈, H⁺, 탈수와 열), 몸이 어떻게 <b>회복</b>하는지, 회복이 충분하지 않을 때 어떻게 되는지(오버트레이닝)를 차례로 다룹니다.</p>`,
    cam: { target: [ST.sprints, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'power', look: {}, scene: 'sprints',
    fig: "반복 스프린트",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "중추성 피로와 말초성 피로", sub: "신경계에서, 또는 근육 자체에서",
    body: `
      <p class="lede">힘을 내려면 뇌에서 가로 다리까지 끊김 없는 연쇄가 필요합니다. 피로는 그 연쇄의 어디에서나 생길 수 있습니다.</p>
      ${tbl(['link', 'type', 'role'], M.CHAIN.map(c => [c.name, c.side, c.is]))}
      <p><b>중추 피로</b>는 신경계가 근육에 보내는 신호가 줄어드는 것으로, 동원되는 운동 단위가 줄고 발화 빈도도 낮아집니다. 근육을 직접 자극하면 여전히 더 세게 수축할 수 있습니다. 원인은 다음과 같습니다.</p>
      <ul>${M.CENTRAL.map(x => `<li>${x}</li>`).join('')}</ul>
      <p>이는 보호 작용입니다. 뇌는 근육이나 체온이 위험한 상태에 이르기 전에 신호를 줄입니다. 그래서 진짜 탈진보다 먼저 피로를 느끼며, 동기, 음악, 관중이 수행 능력을 바꿀 수 있습니다.</p>
      <p><b>말초 피로</b>는 신경근 접합부와 그 너머, 곧 근섬유 자체에서 생깁니다. 원인은 다음과 같습니다.</p>
      <ul>${M.PERIPHERAL.map(x => `<li>${x}</li>`).join('')}</ul>
      <p>그림에서 활동 전위(파랑)가 연쇄를 따라 신호를 전달하고, 켜진 연결은 중추와 말초 부위를 번갈아 가리킵니다. 실제 운동 대부분에서는 둘 다 작용합니다.</p>`,
    cam: { target: [ST.chain, 4.6, 0], az: -8, el: 8, dist: 56 }, lit: 'fiber', look: {}, scene: 'chain',
    fig: "뇌에서 근육으로",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "포스포크레아틴 고갈", sub: "짧고 최대 강도인 운동의 피로",
    body: `
      <p class="lede">몇 초 동안의 전력 운동에서 ATP는 주로 크레아틴 인산(PCr)으로 다시 만들어집니다. 저장량이 적어서 줄어들면 파워가 떨어집니다.</p>
      <p>예시 그림에서 ${M.PCR.sprint}초 스프린트를 하면 안정 시 PCr의 약 ${f(M.pcrEnd)}%가 남습니다. 회복은 유산소 과정입니다. 미토콘드리아가 산화적 인산화로 얻은 ATP로 PCr을 다시 만들므로 산소와 시간이 필요합니다. 반감기가 약 ${M.PCR.half}초일 때, 쓴 PCr 중 돌아온 몫은</p>
      <div class="eq">${tex(String.raw`\text{restored} = 100\% \times \left(1 - 0.5^{\,t/${M.PCR.half}\,\text{s}}\right)`)}</div>
      ${tbl(['rest', ...M.REST_TIMES.map(r => `${r} s`)], [["회복된 %", ...M.REST_TIMES.map(r => f(M.restored(r), 1))]])}
      <p>그래서 질을 높이려는 스프린트 훈련은 휴식 시간이 길고(2–3분 이상), 피로에 대한 내성을 기르려는 훈련은 짧습니다. PCr이 쓰이면서 생기는 무기 인산(Pi)도 쌓여 가로 다리의 힘을 직접 줄이므로 피로를 더합니다.</p>
      <p>유산소 시스템을 훈련하면 PCr 회복이 빨라져 선수가 스프린트를 반복하는 데 도움이 됩니다. 크레아틴 보충제는 PCr 저장량을 늘려 반복되는 고강도 운동에 도움이 됩니다.</p>`,
    cam: { target: [ST.pcr, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'pcrline', look: {}, scene: 'pcr',
    fig: "사용되고 다시 만들어지는 PCr",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "글리코젠 고갈", sub: "긴 지구력 운동의 피로",
    body: `
      <p class="lede">좋은 속도로 약 90분 넘게 하는 운동에서는 한계가 흔히 연료입니다. 근육과 간의 글리코젠이 바닥납니다.</p>
      <ul>
        <li><b>근육 글리코젠</b>이 줄면 근섬유는 해당 과정을 충분히 빠르게 돌릴 수 없고, 지방 산화도 ATP를 그만큼 빠르게 공급하지 못합니다. 속도를 늦출 수밖에 없는데, 마라톤에서는 이를 “벽에 부딪힌다”고 합니다.</li>
        <li><b>간 글리코젠</b>이 줄면 혈당이 떨어집니다(저혈당). 뇌는 포도당에 의존하므로 <b>중추</b> 피로가 생겨 어지럼증, 집중력 저하, 의욕 상실이 나타납니다.</li>
      </ul>
      <p>예시 그림에서 물만 마시는 사이클 선수는 약 ${Math.round(M.wallAt(M.GLY.without))}분 뒤에 근육 글리코젠이 “벽” 수준까지 줄어듭니다. 탄수화물을 시간당 ${M.CARB_H} g 섭취하면 혈당이 유지되고 근육 글리코젠이 일부 아껴져 그 시점이 약 ${Math.round(M.wallAt(M.GLY.with))}분으로 늦춰집니다.</p>
      <p>글리코젠 고갈은 근섬유 유형에 따라서도 다릅니다. 적당한 속도에서는 느린 근섬유가 먼저 비고, 막판 스퍼트에서는 글리코젠이 남은 빠른 근섬유가 동원되다가 이것도 바닥납니다.</p>
      <p>예방은 연료 보충 전략을 따릅니다. 유산소 시스템을 훈련하고(같은 속도에서 지방을 더 많이 사용), 긴 경기 전에 탄수화물 로딩을 하고, 경기 전과 중에 탄수화물을 먹고, 속도를 고르게 배분합니다.</p>`,
    cam: { target: [ST.glycogen, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'without', look: {}, scene: 'glycogen',
    fig: "장거리 자전거 주행 중의 글리코젠",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "H⁺와 산증", sub: "약 1분 지속되는 고강도 운동의 피로",
    body: `
      <p class="lede">무산소 해당 과정이 빠르게 돌면 수소 이온이 완충되거나 제거되는 속도보다 빨리 근육에 쌓여 pH가 떨어집니다.</p>
      <p>pH는 로그 눈금입니다. [H⁺] = 10<sup>−pH</sup> mol/L. 가상의 그림에서 근육의 pH는 ${f(M.PH.rest, 1)}에서 ${f(M.PH.end, 1)}로 떨어집니다.</p>
      <div class="eq">${tex(String.raw`\frac{[\text{H}^+]_{${f(M.PH.end, 1)}}}{[\text{H}^+]_{${f(M.PH.rest, 1)}}} = 10^{\,${f(M.PH.rest, 1)} - ${f(M.PH.end, 1)}} = 10^{${f(M.PH.rest - M.PH.end, 1)}} \approx ${f(M.H_RATIO, 1)}`)}</div>
      <p>“겨우” ${f(M.PH.rest - M.PH.end, 1)} 단위 떨어졌지만 수소 이온은 ${f(M.H_RATIO, 1)}배가 됩니다(${Math.round(M.hplus(M.PH.rest))}에서 ${Math.round(M.hplus(M.PH.end))} nmol/L).</p>
      <p>산증이 피로에 기여한다고 보는 방식은 다음과 같습니다.</p>
      <ul>
        <li><b>포스포프럭토키네이스(PFK)</b>를 억제해 해당 과정을 늦춥니다.</li>
        <li><b>칼슘</b> 방출과 칼슘이 트로포닌에 결합하는 것을 방해해 가로 다리 형성을 줄입니다.</li>
        <li>통증 수용기를 자극해 힘든 느낌을 더합니다(중추 효과).</li>
      </ul>
      <p>이제 젖산 자체를 원인으로 보지는 않습니다. 젖산은 연료이며, 이런 운동의 피로는 H⁺와 무기 인산이 함께 일으킵니다. 혈액의 중탄산염은 H⁺를 완충합니다(탄산수소 나트륨 보충제는 1–7분짜리 종목에 도움이 될 수 있습니다). 훈련은 근육의 완충 능력과 H⁺, 젖산을 제거하는 능력을 높입니다.</p>`,
    cam: { target: [ST.acid, 4.0, 0], az: -10, el: 10, dist: 48 }, lit: 'hions', look: {}, scene: 'acid',
    fig: "산성으로 변하는 섬유",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "탈수와 고체온증", sub: "더운 환경에서의 운동 피로",
    body: `
      <p class="lede">운동하는 근육은 에너지 대부분을 열로 내보냅니다. 덥고 습한 조건에서는 그 열을 내보내는 것이 한계가 되고, 탈수가 이를 더 악화시킵니다.</p>
      <ul>
        <li><b>혈액을 두고 경쟁:</b> 근육도, 열을 내보내려는 피부도 혈액이 필요합니다. 땀으로 혈장량이 줄면 1회 박출량이 줄고 심박수가 오르며(심혈관 표류), 어느 쪽에도 보낼 혈액이 줄어듭니다.</li>
        <li><b>냉각 감소:</b> 탈수된 선수는 땀을 덜 흘리고 피부로 가는 혈액도 줄어 심부 체온이 더 빨리 오릅니다.</li>
        <li><b>보호 브레이크:</b> 심부와 뇌의 온도가 약 ${M.HEAT.critical} °C에 가까워지면 뇌가 근육에 보내는 신호를 줄입니다. 열사병을 막는 <b>중추</b> 피로입니다.</li>
      </ul>
      <p>예시 그림에서 땀을 보충하려고 물을 마시는 주자는 한 시간 뒤 ${f(M.HEAT.fluids, 1)} °C 근처에서 안정되지만, 물을 마시지 않는 같은 주자는 약 ${Math.round(M.critAt)}분 뒤에 ${M.HEAT.critical} °C를 넘어섭니다.</p>
      <p>더위에서는 글리코젠도 더 빨리 쓰입니다. 예방법은 이렇습니다. 더위에 적응하고(더운 곳에서 10–14일 훈련하면 혈장량과 땀 분비율이 늘고 같은 속도에서 심부 체온이 낮아집니다), 운동 전과 중에 수분을 보충하고, 미리 몸을 식히고(얼음 슬러시, 냉각 조끼), 속도와 시간을 조절합니다.</p>`,
    cam: { target: [ST.heat, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'dry', look: {}, scene: 'heat',
    fig: "더운 환경에서의 심부 체온",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "회복: EPOC", sub: "운동 뒤의 추가 산소가 쓰이는 곳",
    body: `
      <p class="lede">운동 뒤에도 산소 섭취량은 몇 분에서 몇 시간 동안 안정 시보다 높게 유지됩니다. 이 초과 운동 후 산소 소비량(EPOC)이 몸을 원래대로 되돌리는 비용을 치릅니다.</p>
      ${tbl(['component', 'when', "회복시키는 것"], M.EPOC_PHASES.map(p => [p.name, p.when, p.does]))}
      <p>가상의 그림에서 섭취량은 ${f(M.vo2At(0), 1)} L/min에서 ${M.EP.rest} L/min 쪽으로 떨어집니다. 보이는 ${M.EP.span}분 동안 빠른 성분은 산소를 약 ${f(M.EP_FAST, 1)} L, 느린 성분은 약 ${f(M.EP_SLOW, 1)} L 사용합니다. 느린 성분은 분당 양이 적지만 훨씬 오래 지속됩니다.</p>
      <ul>
        <li><b>빠른 성분</b>은 대부분 2–3분 안에 끝납니다. 몇 분의 휴식으로 PCr이 대부분 회복되는 이유입니다.</li>
        <li><b>느린 성분</b>에는 젖산 제거(대부분 연료로 산화되고 일부는 간에서 포도당으로 다시 만들어짐), 여전히 힘들게 일하는 심장과 호흡근의 추가 일, 높아진 체온, 아드레날린 같은 호르몬의 영향이 포함됩니다. 길거나 매우 강한 운동 뒤에는 몇 시간 이어질 수 있습니다.</li>
      </ul>
      <p>능동적인 정리 운동부터 더위 속에서 몸을 식히는 것까지, 몸이 안정 상태로 빨리 돌아오게 하는 모든 것이 느린 성분을 줄입니다.</p>`,
    cam: { target: [ST.epoc, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'fast', look: {}, scene: 'epoc',
    fig: "빠른 EPOC와 느린 EPOC",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "글리코젠 재합성", sub: "연료 보충은 하루가 걸리고, 시기도 중요합니다",
    body: `
      <p class="lede">고갈될 만큼 지구력 운동을 한 뒤에는 글리코젠을 다시 채우는 데 PCr보다 훨씬 오래 걸립니다. 탄수화물이 충분하면 약 하루, 부족하면 더 걸립니다.</p>
      ${tbl(["운동 후", "속도(예시)", "가득 찬 상태로 회복"], M.RS_PLANS.map(p => [p.name, `${p.rate} mmol/kg/h${p.delay ? `, 이후 ${p.delay}시간은 더 낮은 속도` : ''}`, M.rsHours(p) > M.RS.span ? `${M.RS.span}시간 이상` : `약 ${Math.round(M.rsHours(p))}시간`]))}
      <p>예시 속도 시간당 ${plan('early').rate} mmol/kg로 ${M.RS.from}에서 ${M.RS.full} mmol/kg까지 채우는 데 걸리는 시간은</p>
      <div class="eq">${tex(String.raw`\frac{${M.RS.full} - ${M.RS.from}\ \text{mmol/kg}}{${plan('early').rate}\ \text{mmol/kg/h}} = ${f((M.RS.full - M.RS.from) / plan('early').rate)}\ \text{h}`)}</div>
      <ul>
        <li><b>시기:</b> 운동 뒤 첫 몇 시간이 가장 빠릅니다. 근육이 인슐린에 더 민감하고 글리코젠 합성효소가 가장 활발하기 때문입니다. 다음 운동이 하루 안에 있다면 바로 탄수화물(${f(M.RECOVER.g[0], 1)}–${f(M.RECOVER.g[1], 1)} g/kg/시간, 처음 ${M.RECOVER.h}시간 동안)을 먹는 것이 가장 중요합니다.</li>
        <li><b>양:</b> 저탄수화물 식사는 2일이 지나도 저장량이 모자랍니다.</li>
        <li>회복 간식에 단백질을 더하면 근육 회복에 도움이 되고, 탄수화물 섭취가 적을 때는 글리코젠 합성에도 도움이 될 수 있습니다.</li>
      </ul>
      <p>그래서 하루에 두 번 훈련하거나 대회 중인 선수는 곧바로 보충하고, 경기 사이에 며칠이 있다면 시기보다 하루 총 탄수화물량이 더 중요합니다.</p>`,
    cam: { target: [ST.resynth, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'early', look: {}, scene: 'resynth',
    fig: "글리코젠 다시 채우기",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "능동 회복과 수동 회복, 수면", sub: "가볍게 계속 움직인 뒤 충분히 잡니다",
    body: `
      <p class="lede">격한 운동 뒤의 시간을 어떻게 보내느냐에 따라 회복 속도가 달라집니다.</p>
      <p><b>능동 회복</b>(낮은 강도의 가벼운 조깅, 수영, 자전거)은 근육으로 혈액이 계속 흐르게 합니다. 일하는 근섬유, 심장, 간이 젖산을 받아들여 쓰므로 가만히 쉴 때(<b>수동 회복</b>)보다 혈중 젖산이 더 빨리 떨어집니다. 예시 그림에서 ${M.LR.start} mmol/L에서 시작하면</p>
      ${tbl(['', `${M.LR.at}분 후`], [["능동 회복", `${f(M.lacAt(M.LR.at, M.LR.tauActive), 1)} mmol/L`], ["수동 회복", `${f(M.lacAt(M.LR.at, M.LR.tauPassive), 1)} mmol/L`]])}
      <p>능동 회복은 같은 날 예선, 라운드, 경기 사이에 가장 유용합니다. 스프린트 사이에 PCr을 다시 채울 때는 추가 운동이 오히려 느리게 하므로 수동 휴식이 여전히 필요합니다.</p>
      <p><b>수면</b>은 가장 중요한 회복 수단입니다. 성장 호르몬은 주로 깊은 잠에서 분비되어 조직 회복을 돕고, 수면은 신경계와 면역 기능을 되살립니다. 성인은 하루 밤에 약 ${M.SLEEP.adult[0]}–${M.SLEEP.adult[1]}시간, 청소년은 ${M.SLEEP.teen[0]}–${M.SLEEP.teen[1]}시간이 필요합니다. 수면이 너무 부족하면 반응 시간, 지구력, 기분, 의사 결정이 나빠지고 부상과 질병이 늘어나는 것과 관련이 있습니다. 낮잠, 일정한 취침 시간, 늦은 시간의 화면과 카페인 줄이기가 도움이 됩니다.</p>
      <p>영양과 수분 보충(앞 페이지)이 회복의 그림을 완성합니다.</p>`,
    cam: { target: [ST.lactate, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'active', look: {}, scene: 'lactate',
    fig: "능동 회복과 수동 회복의 비교",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "냉수 침수와 그 밖의 전략", sub: "근거가 보여 주는 것과 보여 주지 못하는 것",
    body: `
      <p class="lede">경기 뒤에는 얼음 목욕을 흔히 합니다. 그 근거는 실제로 있지만 한계가 있고, 목표에 따라 달라집니다.</p>
      <p>흔한 방법은 ${M.CWI.range[0]}–${M.CWI.range[1]} °C의 물에 허리나 가슴까지 ${M.CWI.dur[0]}–${M.CWI.dur[1]}분 동안 담그는 것입니다(그림에서는 ${M.CWI.temp} °C에서 ${M.CWI.min}분). 제안된 원리는 이렇습니다. 냉각으로 조직의 온도가 낮아지고 신경 전도가 느려져(통증 감소), 다리의 혈관이 수축해 부기를 줄일 수 있으며, 수압이 다리의 체액을 심장 쪽으로 밀어 올립니다.</p>
      <ul>
        <li><b>연구가 대체로 보여 주는 것:</b> 냉수 침수는 이튿날이나 그다음 날까지 근육통과 느끼는 피로를 줄일 수 있고, 경기가 가까이 이어질 때 수행 능력에 도움이 될 수 있습니다.</li>
        <li><b>뚜렷이 보여 주지 못하는 것:</b> 근 기능이 실제로 얼마나 빨리 회복되는지에 대한 크거나 일관된 효과입니다. 많은 연구가 규모가 작고, 선수는 자신이 침수했는지 알기 때문에 위약 효과를 배제하기 어렵습니다.</li>
        <li><b>있을 수 있는 대가:</b> 저항 운동 직후에 냉수 침수를 규칙적으로 하면 근육 크기와 근력의 장기적인 향상이 줄어든다는 결과가 있으며, 적응을 이끄는 염증과 신호를 억제하기 때문일 것입니다.</li>
      </ul>
      <p>따라서 적응이 목표인 훈련 기간보다 대회나 빽빽한 경기 일정에 더 알맞습니다. <b>압박 의류</b>와 <b>마사지</b>는 근육통과 느끼는 회복에 작은 효과를 보입니다. 이 중 어느 것도 수면, 음식, 계획된 휴식을 대신하지 못합니다.</p>`,
    cam: { target: [ST.cold, 4.4, 0], az: -14, el: 14, dist: 40 }, lit: 'water', look: {}, scene: 'cold',
    fig: "얼음 욕조",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "과훈련", sub: "회복이 따라가지 못할 때",
    body: `
      <p class="lede">고강도 훈련은 단기적인 피로를 일으키려는 것입니다. 부하가 회복 능력을 계속 넘어서면 문제가 시작됩니다.</p>
      ${tbl(['state', "경기력이 회복되는 시간"], M.OVER.map(o => [o.name, o.back]))}
      <ul>
        <li><b>기능적 오버리칭</b>은 계획된 짧은 과부하 기간입니다. 수행 능력이 떨어졌다가 며칠간 가볍게 훈련하면 초과 회복됩니다. 좋은 주기화의 일부입니다.</li>
        <li><b>비기능적 오버리칭</b>은 더 오래가서 회복에 몇 주에서 몇 달이 걸리고 끝에 얻는 것도 없습니다.</li>
        <li><b>오버트레이닝 증후군</b>은 쉬어도 수행 능력이 장기간 떨어지는 것으로, 몇 달 이상 이어집니다.</li>
      </ul>
      <p>징후로는 훈련을 해도 수행 능력이 떨어지는 것, 지속되는 피로와 무거운 다리, 기분 장애(짜증, 의욕 저하, 우울), 수면 부족, 잦은 감염, 식욕과 체중 감소, 안정 시 심박수나 심박 변이도의 변화가 있습니다. 하나의 검사로 확진할 수는 없으며, 다른 원인(질병, 낮은 에너지 가용성, 빈혈)을 먼저 배제해야 합니다.</p>
      <p>예방은 이렇습니다. 회복 주간을 두어 훈련을 주기화하고, 부하를 서서히 늘리고, 충분히 먹고, 충분히 자고, <b>모니터링</b>합니다. 훈련 부하와 RPE, 기분 설문, 수면, 안정 시 심박수를 봅니다. 치료는 때로 몇 달에 이르는 휴식이므로 예방이 그만큼 중요합니다.</p>`,
    cam: { target: [ST.over, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'ots', look: {}, scene: 'over',
    fig: "강도 높은 훈련 기간의 세 가지 결과",
  },
];

const link = k => { const c = M.CHAIN.find(x => x.key === k); return { text: `${c.name} (${c.side}): ${c.is}.`, facts: () => [["여기서의 피로는", c.side]] }; };
const rs = k => { const p = plan(k); return { text: `${p.name}(예시).`, facts: s => { const t = trace(s, 'resynth', 0, M.RS.span); return [['hours', f(t, 1)], ['glycogen', `${Math.round(M.rsAt(p, t))} mmol/kg`]]; } }; };
const ov = k => { const o = M.OVER.find(x => x.key === k); return { text: `${o.name}: ${o.back} 뒤에 수행 능력 회복(예시).`, facts: () => [['lowest', `시작의 ${f(Math.min(...Array.from({ length: 121 }, (_, i) => o.f(i / 10))), 2)}배`]] }; };
export const PLATES = {
  power: { text: "스프린트마다의 최대 파워(가상).", facts: () => [['highest', `${M.P_PEAK} W`], ['lowest', `${M.P_LOW} W`]] },
  index: { text: "피로 지수: 최고값에 대해 파워가 떨어진 비율(%).", facts: () => [["피로 지수", `${f(M.FI, 1)}%`]] },
  brain: link('brain'), cord: link('cord'), neuron: link('neuron'), nmj: link('nmj'), fiber: link('fiber'),
  signals: { text: "신호를 전달하는 활동 전위입니다. 중추 피로에서는 덜 자주 일어납니다.", facts: () => [["중추성 원인", M.CENTRAL.length], ["말초성 원인", M.PERIPHERAL.length]] },
  sprint: { text: `${M.PCR.sprint}초 전력 스프린트.`, facts: () => [["남은 PCr", `${f(M.pcrEnd)}%`]] },
  pcrline: { text: "근육의 크레아틴 인산: 스프린트에서 쓰이고 회복 중에 유산소로 다시 만들어집니다(예시).", facts: s => { const t = trace(s, 'pcr', 0, M.PCR.span); return [['time', `${Math.round(t)} s`], ['PCr', `${f(M.pcrAt(t))}%`]]; } },
  resttimes: { text: "쓴 PCr 중 각 휴식 뒤에 돌아온 양.", facts: () => M.REST_TIMES.map(r => [`${r} s`, `${f(M.restored(r), 1)}%`]) },
  without: { text: "물만 마신 라이딩에서의 근육 글리코젠(예시).", facts: () => [["이후 한계에 도달", `약 ${Math.round(M.wallAt(M.GLY.without))}분`]] },
  with: { text: `탄수화물을 시간당 ${M.CARB_H} g 섭취할 때의 근육 글리코젠(예시).`, facts: () => [["이후 한계에 도달", `약 ${Math.round(M.wallAt(M.GLY.with))}분`]] },
  wall: { text: "속도를 늦춰야 하는 수준.", facts: () => [['level', `${M.GLY.wall} mmol/kg`]] },
  cell: { text: "해당 과정이 일어나는 근섬유의 근형질입니다.", facts: () => [['buffers', "단백질, 인산, 중탄산염(혈액 속)"]] },
  hions: { text: "수소 이온: 농도에 비례해 그렸습니다.", facts: s => { const ph = M.phAt(M.U(s, 'acid')); return [['pH', f(ph, 2)], ['[H⁺]', `${Math.round(M.hplus(ph))} nmol/L`]]; } },
  gauge: { text: "근육 pH: 로그 눈금이라 작은 하락이 H⁺의 큰 상승입니다.", facts: () => [['rest', f(M.PH.rest, 1)], ["격렬한 1분의 끝", f(M.PH.end, 1)], ["H⁺ 비율", `${f(M.H_RATIO, 1)}×`]] },
  dry: { text: "수분 없이 측정한 심부 체온(예시).", facts: () => [["60분 후", `${f(M.coreAt(60, M.HEAT.dry), 1)} °C`], [`${M.HEAT.critical} °C를 넘는 시점`, `약 ${Math.round(M.critAt)}분`]] },
  fluids: { text: "땀을 보충하려고 물을 마실 때의 심부 체온(예시).", facts: () => [["60분 후", `${f(M.coreAt(60, M.HEAT.fluids), 1)} °C`]] },
  critical: { text: "이 심부 체온 근처에서 뇌가 근육에 보내는 신호를 줄입니다.", facts: () => [['about', `${M.HEAT.critical} °C`]] },
  fast: { text: `${M.EPOC_PHASES[0].name}: ${M.EPOC_PHASES[0].does}.`, facts: () => [["산소(그림)", `${f(M.EP_FAST, 2)} L`], ['lasts', M.EPOC_PHASES[0].when]] },
  slow: { text: `${M.EPOC_PHASES[1].name}: ${M.EPOC_PHASES[1].does}.`, facts: () => [["산소(그림)", `${f(M.EP_SLOW, 2)} L`], ['lasts', M.EPOC_PHASES[1].when]] },
  recvo2: { text: "회복 중의 산소 섭취량(가상).", facts: () => [["운동이 끝날 때", `${f(M.vo2At(0), 1)} L/min`], ['resting', `${M.EP.rest} L/min`]] },
  early: rs('early'), late: rs('late'), low: rs('low'),
  full: { text: "꽉 찬 근육 글리코젠 저장량(예시).", facts: () => [['level', `${M.RS.full} mmol/kg`]] },
  active: { text: "능동 회복: 혈중 젖산이 더 빨리 떨어집니다(예시).", facts: () => [[`${M.LR.at}분 후`, `${f(M.lacAt(M.LR.at, M.LR.tauActive), 1)} mmol/L`]] },
  passive: { text: "수동 회복: 가만히 쉼(예시).", facts: () => [[`${M.LR.at}분 후`, `${f(M.lacAt(M.LR.at, M.LR.tauPassive), 1)} mmol/L`]] },
  mark20: { text: `회복 ${M.LR.at}분째.`, facts: () => [['difference', `${f(M.lacAt(M.LR.at, M.LR.tauPassive) - M.lacAt(M.LR.at, M.LR.tauActive), 1)} mmol/L`]] },
  tub: { text: "얼음 욕조.", facts: () => [['water', `${M.CWI.range[0]}–${M.CWI.range[1]} °C`], ['time', `${M.CWI.dur[0]}–${M.CWI.dur[1]}분`]] },
  water: { text: "냉수: 하루나 이틀 근육통을 줄일 수 있으나, 근력 운동 뒤 규칙적으로 쓰면 향상이 둔해질 수 있습니다.", facts: () => [['here', `${M.CWI.temp} °C`]] },
  athlete: { text: "허리까지 담근 상태.", facts: () => [['time', `${M.CWI.min} min`]] },
  ripples: { text: "수면의 물결.", facts: () => [['moves', "선수가 자리를 잡는 동안"]] },
  thermo: { text: "물의 온도.", facts: () => [['reading', `${M.CWI.temp} °C`]] },
  for: ov('for'), nfor: ov('nfor'), ots: ov('ots'),
};
