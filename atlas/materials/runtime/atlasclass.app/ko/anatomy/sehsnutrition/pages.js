// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const mac = k => M.MACROS.find(m => m.key === k);
const share = k => Math.round(100 * M.mealKcal(k) / M.MEAL_KCAL);
const sys = k => M.SYSTEMS.find(x => x.key === k);
const range = a => `${a[0]}–${a[1]}`;

export const PAGES = [
  {
    kicker: "5장", title: "영양과 에너지 시스템", sub: "물, 연료, 그리고 근육이 ATP를 만드는 방법",
    body: `
      <p class="lede">운동선수는 물과 음식으로 움직입니다. 물은 나르고, 식히고, 완충합니다. 음식은 연료를 공급하며, 세 가지 에너지 시스템이 이를 근육이 쓸 수 있는 유일한 에너지인 ATP로 바꿉니다.</p>
      <p>물은 성인 체중의 약 ${100 * M.TBW_FRAC}%입니다. ${M.BM} kg 성인에서는 ${f(M.TBW)} L입니다. 체지방이 많은 사람(지방 조직에는 물이 적습니다)에서는 이 비율이 더 낮고, 영아에서는 더 높습니다. 물은 세포막으로 나뉜 두 주요 구획에 있습니다.</p>
      ${tbl(['compartment', 'volume', 'where'], M.COMPART.slice(0, 3).map(c => [c.name, `${f(c.L, 1)} L`, c.is]))}
      <p><b>세포내액</b>에는 칼륨이 많고, <b>세포외액</b>(조직액과 혈장)에는 나트륨과 염화 이온이 많습니다. 물은 삼투에 의해 녹아 있는 입자가 더 많은 쪽으로 자유롭게 오가므로, 몸은 <b>전해질</b>을 조절해 물이 가는 곳을 조절합니다.</p>
      <p>몸속의 물은 <b>수송 매체</b>(혈장이 포도당, 산소, 호르몬, 열을 나름), <b>냉각제</b>(피부에서 증발하는 땀이 열을 가져감), <b>윤활제</b>(관절의 윤활액), <b>반응물</b>(가수분해 반응), <b>완충제</b>(뇌와 척수 주위)입니다.</p>
      <p>이 단원은 먼저 물(수분 균형, 땀, 탈수)을 다루고, 이어서 음식(다량 영양소, 미량 영양소, 연료 공급), 그다음 연료를 ATP로 바꾸는 에너지 시스템을 다룹니다.</p>`,
    cam: { target: [ST.body, 4.6, 0], az: -8, el: 10, dist: 50 }, lit: 'icf', look: {}, scene: 'body',
    fig: "몸의 물이 있는 곳",
  },
  {
    kicker: "A.2.1 · IB SEHS", title: "물의 균형", sub: "들어오는 물 = 나가는 물, 갈증과 콩팥이 균형을 유지함",
    body: `
      <p class="lede">하루 동안 몸은 잃는 만큼의 물을 받아들입니다. 안정 시 보통 성인은 양쪽 모두 약 ${M.IN_TOT} mL가 됩니다.</p>
      ${tbl(["들어오는 물", 'mL', '%', "나가는 물", 'mL', '%'], M.OUT.map((o, i) => { const x = M.IN[i]; return [x ? x.name : '', x ? x.mL : '', x ? M.pct(x.mL, M.IN_TOT) : '', o.name, o.mL, M.pct(o.mL, M.OUT_TOT)]; }))}
      <p><b>대사수</b>는 전자 전달계 끝에서 산소가 수소를 받을 때 유산소 호흡으로 만들어집니다. <b>불감 손실</b>은 피부에서 증발하거나 숨으로 빠져나가는, 느끼지 못하는 사이에 잃는 물입니다.</p>
      <p><b>콩팥</b>이 주된 조절 기관입니다. 혈장이 더 진해지면(땀을 흘린 뒤나 물을 마시지 않았을 때) <b>시상하부</b>의 삼투압 수용기가 이를 감지합니다. 이것이 <b>갈증</b>을 일으키고, 뇌하수체 후엽이 <b>항이뇨 호르몬(ADH)</b>을 분비해 콩팥의 집합관이 물을 더 많이 재흡수하게 합니다. 소변은 양이 줄고 더 진해집니다. 혈액량이 줄면 부신 피질의 <b>알도스테론</b>이 콩팥이 나트륨을 더 많이 붙들게 하고, 물이 나트륨을 따라갑니다.</p>
      <p><b>전해질</b>(나트륨, 칼륨, 염화 이온, 칼슘, 마그네슘)은 체액에 녹아 있는 이온입니다. 신경 자극과 근수축에 필요한 전하를 나르고 물이 가는 곳을 정합니다. 땀은 나트륨과 염화 이온을 함께 실어 나르므로, 땀을 많이 흘리면 물뿐 아니라 전해질도 잃습니다.</p>
      <p>운동할 때는 배출 쪽이 가장 크게 바뀝니다. 안정 시 하루 수백 mL인 땀이 시간당 1 L를 넘을 수도 있습니다.</p>`,
    cam: { target: [ST.balance, 6.2, 0], az: -6, el: 8, dist: 52 }, lit: 'output', look: {}, scene: 'balance',
    fig: "들어오는 물, 나가는 물",
  },
  {
    kicker: "A.2.1 · IB SEHS", title: "땀 손실 측정하기", sub: "욕실 체중계로 구하는 땀 배출 속도",
    body: `
      <p class="lede">땀 손실을 재는 가장 간단한 방법은 운동 전후에 선수의 체중을 재는 것입니다. 단기간의 체중 변화는 거의 모두 물이며, 물 1 kg은 1 L입니다.</p>
      <p>가상의 러너가 수건으로 물기를 닦고 같은 가벼운 옷차림으로 체중을 잰 뒤 ${M.RUNW.hours} h 달립니다.</p>
      ${tbl(['', ''], [["이전 질량", `${f(M.RUNW.pre, 1)} kg`], ["이후 질량", `${f(M.RUNW.post, 1)} kg`], ["달리는 동안 마신 양", `${M.RUNW.drink} L`], ["배출한 소변", `${M.RUNW.urine} L`]])}
      <div class="eq">${tex(String.raw`\text{sweat loss} = \Delta\text{mass} + \text{fluid drunk} - \text{urine} = ${f(M.MASS_LOSS, 1)} + ${M.RUNW.drink} - ${M.RUNW.urine} = ${f(M.SWEAT_L, 2)}\ \text{L}`)}</div>
      <div class="eq">${tex(String.raw`\text{sweat rate} = \frac{${f(M.SWEAT_L, 2)}\ \text{L}}{${M.RUNW.hours}\ \text{h}} = ${f(M.SWEAT_RATE, 1)}\ \text{L/h} \qquad \text{mass lost} = \frac{${f(M.MASS_LOSS, 1)}}{${f(M.RUNW.pre, 1)}} = ${f(M.LOSS_PCT, 1)}\%`)}</div>
      <p>마신 물과 소변도 셈에 넣어야 합니다. 러너는 저울만 볼 때보다 더 많이 땀을 흘렸습니다. 체중의 ${f(M.LOSS_PCT, 1)}% 손실은 지구력 수행이 대개 떨어지기 시작하는 ${M.DEHYD_PCT}%에 조금 못 미칩니다.</p>
      <p>땀에는 나트륨도 들어 있습니다. 보통 수준인 ${M.RUNW.naSweat} mmol/L(사람마다 몇 배씩 다릅니다)이면 땀 ${f(M.SWEAT_L, 2)} L에는 ${f(M.NA_MMOL)} mmol, 나트륨으로 약 ${f(M.NA_MG / 1000, 1)} g이 들어 있습니다.</p>
      <p>운동 뒤 수분을 보충하려면 잃은 체중 1 kg당 약 ${M.REPLACE[0]}–${M.REPLACE[1]} L를 마시도록 권합니다. 마시는 동안에도 소변이 계속 나오므로 잃은 양보다 많이 마시는 것입니다. 여기서는 ${f(M.REPLACE[0] * M.MASS_LOSS, 1)}–${f(M.REPLACE[1] * M.MASS_LOSS, 1)} L이며, 몸이 수분을 붙들도록 나트륨을 조금 곁들입니다.</p>
      <p>땀 배출률은 0.5 L/h 미만에서 2 L/h 초과까지 있으며, 더위, 습도, 강도, 체격, 더위 순응에 따라 커지므로 일반 규칙보다 개인 측정이 낫습니다.</p>`,
    cam: { target: [ST.sweat, 5.0, 0], az: -10, el: 10, dist: 42 }, lit: 'sweatdrops', look: {}, scene: 'sweat',
    fig: "전후에 잰 몸무게",
  },
  {
    kicker: "A.2.1 · IB SEHS", title: "탈수와 저나트륨혈증", sub: "물이 너무 적은 경우와 너무 많은 경우",
    body: `
      <p class="lede">혈장 나트륨은 보통 ${M.NA.lo}에서 ${M.NA.hi} mmol/L 사이입니다. 나트륨보다 물을 빨리 잃으면 혈장이 진해지고, 잃은 것보다 훨씬 많은 물을 마시면 묽어집니다. 어느 쪽이든 물이 세포막을 가로지르며 세포의 크기가 바뀝니다.</p>
      <p><b>탈수</b>는 체수분이 모자란 상태입니다. 체중의 약 ${M.DEHYD_PCT}% 넘게 잃으면 지구력 수행과 집중력이 떨어집니다. 그 영향은 다음과 같습니다.</p>
      <ul>
        <li>혈장량이 줄어 <b>1회 박출량이 줄고</b>, 심박출량을 유지하려고 심박수가 오릅니다(<b>심혈관 표류</b>).</li>
        <li>피부 혈류와 발한이 줄어 <b>심부 체온이 더 빨리 오르고</b> 열 질환의 위험이 커집니다.</li>
        <li>운동이 더 힘들게 느껴지고(운동 자각도가 높아짐), 소변이 진하고 적으며, 갈증, 두통, 어지럼증이 뒤따릅니다.</li>
      </ul>
      <p>진해진 혈장은 세포 <i>밖으로</i> 물을 끌어냅니다. 그림에서 ${M.NA.dehyd} mmol/L일 때 세포는 부피의 ${Math.round(100 * M.cellVol(M.NA.dehyd))}%로 쪼그라듭니다.</p>
      <p><b>저나트륨혈증</b>은 혈장 나트륨이 ${M.NA.lo} mmol/L보다 낮은 것입니다. 스포츠에서는 대개 긴 경기 중 <b>땀으로 잃은 것보다 많이 마셔서</b> 생기며, 보급소마다 물을 마시고 출발할 때보다 무거워져 들어오는 느린 러너에게 흔합니다. 땀으로 잃은 나트륨이 더해집니다. 묽어진 혈장은 물을 세포 <i>안으로</i> 밀어 넣습니다. ${M.NA.severe} mmol/L에서 세포는 ${Math.round(100 * M.cellVol(M.NA.severe))}%로 부풀어 오릅니다. 두개골 안에는 부풀 공간이 없으므로 두통, 메스꺼움, 혼란이 나타나고, 심하면 발작, 혼수, 사망에 이릅니다.</p>
      <p>두 경우 모두 예방법은 같습니다. 자신의 땀 배출률을 알고, 잃은 만큼 보충하되 그보다 많이 마시지 않으며(경기 중 체중이 늘면 경고 신호입니다), 긴 경기에서는 나트륨을 섭취하는 것입니다.</p>`,
    cam: { target: [ST.cell, 4.6, 0], az: -6, el: 8, dist: 48 }, lit: 'cell', look: {}, scene: 'cell',
    fig: "진한 혈장과 묽은 혈장 속의 세포",
  },
  {
    kicker: "A.2.2 · IB SEHS", title: "다량 영양소", sub: "탄수화물, 지방, 단백질과 각각의 에너지",
    body: `
      <p class="lede">다량 영양소는 그램 단위로 먹으며, 몸이 쓰는 에너지를 모두 공급합니다.</p>
      ${tbl(['macronutrient', "그램당 에너지", "저장 형태", "주된 용도"], M.MACROS.map(m => [m.name, `${m.kcal} kcal (${m.kJ} kJ)`, m.store, m.use]))}
      <ul>
        <li><b>탄수화물</b>은 당(C, H, O)으로 이루어집니다. 단당류(포도당, 과당, 갈락토스), 이당류(설탕, 젖당, 엿당), 다당류(식물의 녹말, 동물의 글리코겐, 소화할 수 없는 식이섬유)가 있습니다.</li>
        <li><b>지방</b>은 대부분 중성지방, 곧 글리세롤에 지방산 세 개가 붙은 것입니다. 포화 지방산에는 C=C 이중 결합이 없고, 불포화 지방산에는 하나 이상 있습니다.</li>
        <li><b>단백질</b>은 아미노산이 이어진 사슬입니다. 20가지 중 아홉 가지가 필수 아미노산이며, 음식에서 얻어야 합니다.</li>
      </ul>
      <p>식사의 에너지는 각 영양소의 그램 수에 그램당 에너지를 곱한 값입니다. 탄수화물 ${M.MEAL.carb} g, 지방 ${M.MEAL.fat} g, 단백질 ${M.MEAL.protein} g이 든 가상의 파스타 식사를 봅시다.</p>
      <div class="eq">${tex(String.raw`E = ${M.MEAL.carb}\times ${mac('carb').kcal} + ${M.MEAL.fat}\times ${mac('fat').kcal} + ${M.MEAL.protein}\times ${mac('protein').kcal} = ${M.mealKcal('carb')} + ${M.mealKcal('fat')} + ${M.mealKcal('protein')} = ${M.MEAL_KCAL}\ \text{kcal}`)}</div>
      <p>이는 ${M.MEAL_KCAL} × ${M.KJ_PER_KCAL} ≈ ${f(M.MEAL_KJ)} kJ입니다. 탄수화물은 에너지의 ${share('carb')}%, 지방은 ${share('fat')}%, 단백질은 ${share('protein')}%를 냅니다. 질량으로는 탄수화물이 지방의 네 배인데도 그렇습니다. 지방은 그램당 에너지가 두 배보다 많기 때문입니다.</p>
      <p>물, 식이섬유, 비타민, 무기질은 에너지를 내지 않습니다. 알코올은 그램당 약 7 kcal를 내지만 영양소는 아닙니다.</p>`,
    cam: { target: [ST.macros, 3.4, 0], az: -8, el: 12, dist: 46 }, lit: 'fat', look: {}, scene: 'macros',
    fig: "한 끼 식사의 에너지",
  },
  {
    kicker: "A.2.2 · IB SEHS HL", title: "미량 영양소와 장내 미생물군", sub: "중요한 적은 양의 영양소, 그리고 식이섬유를 먹는 미생물",
    body: `
      <p class="lede">미량 영양소는 밀리그램이나 마이크로그램 단위로 필요하고 에너지를 내지는 않지만, 이것 없이는 에너지를 방출할 수 없습니다.</p>
      <p><b>비타민</b>은 유기물입니다. 지용성 비타민(A, D, E, K)은 간과 지방에 저장되고, 수용성 비타민(B군과 C)은 많이 저장되지 않아 정기적으로 필요합니다. <b>무기질</b>은 무기 원소로, 칼슘, 나트륨, 칼륨, 마그네슘 같은 다량 무기질과 철, 아연, 요오드 같은 미량 원소가 있습니다.</p>
      ${tbl(['micronutrient', 'role', "부족하면"], M.MICRO.map(m => [m.name, m.role, m.low]))}
      <p>운동선수에게 가장 자주 모자라는 것은 철(특히 여성 지구력 선수), 비타민 D(실내 훈련, 겨울), 칼슘(에너지 섭취가 너무 적을 때)입니다. 다양한 식사가 우선이고, 결핍이 진단되었을 때 보충제가 의미가 있습니다.</p>
      <p><b>장내 미생물총</b>은 대장에 사는 수조 개의 미생물, 주로 세균의 집단입니다. 이들은 우리 몸의 효소로 소화할 수 없는 <b>식이섬유를 발효</b>하여 <b>단쇄 지방산</b>(아세트산, 프로피온산, 부티르산)을 만듭니다. 부티르산은 결장 안쪽을 덮는 세포의 주요 연료이며, 단쇄 지방산은 장벽을 촘촘한 장벽으로 유지하고 면역과 염증에 영향을 줍니다.</p>
      <p>다양한 식이섬유가 풍부한 식사는 더 다양한 미생물총을 뒷받침하고, 규칙적인 운동은 더 큰 다양성과 관련이 있습니다. 아주 길거나 더운 환경의 운동은 혈액을 장에서 빼내어 장 안쪽을 더 새기 쉽게 하고, 지구력 경기에서 배탈을 일으킬 수 있습니다. 운동선수의 프로바이오틱스 보충제에 대한 근거는 아직 엇갈립니다.</p>`,
    cam: { target: [ST.gut, 4.0, 0], az: -10, el: 14, dist: 46 }, lit: 'microbes', look: {}, scene: 'gut',
    fig: "식이 섬유를 먹는 미생물",
  },
  {
    kicker: "A.2.2 · IB SEHS", title: "건강과 경기력을 위한 영양 공급", sub: "탄수화물 로딩, 섭취 시점, 단백질",
    body: `
      <p class="lede">건강을 위한 균형 잡힌 식사는 에너지 대부분을 탄수화물(주로 통곡물, 과일, 채소)에서 얻고, 포화 지방, 첨가당, 소금을 제한하며, 식이섬유를 충분히 포함합니다. 운동선수도 같은 음식이 필요하며, 훈련에 맞는 양이 다를 뿐입니다.</p>
      ${tbl(["훈련 부하", "하루 탄수화물"], M.CARB_DAY.map(c => [c.load, `${range(c.g)} g/kg`]))}
      <p>글리코겐 저장량은 적습니다. 근육에 몇백 그램, 간에 약 100 g으로, 격렬한 지구력 운동 약 90분에 충분한 정도입니다. <b>탄수화물 로딩</b>은 ${M.LOADING.event}분보다 긴 경기 전에 이를 늘립니다. 훈련을 줄이고 ${range(M.LOADING.hours)}시간 동안 하루에 체중 kg당 탄수화물 ${range(M.LOADING.g)} g을 먹습니다. 그림은 예시 결과로, 근육 글리코겐이 평소의 약 ${M.PEAK_X}배로 늘어납니다.</p>
      <p>${M.ATH} kg 러너에게 ${M.LOADING.g[0]} g/kg은 하루 ${M.ATH} × ${M.LOADING.g[0]} = ${M.LOAD_G} g이고, 탄수화물만으로 ${M.LOAD_G} × 4 = ${M.LOAD_KCAL} kcal입니다. 글리코겐 1 g은 약 3 g의 물과 함께 저장되므로 로딩한 선수는 체중이 조금 늡니다.</p>
      <ul>
        <li><b>경기 전:</b> 경기 ${range(M.PRE.h)} h 전에 ${range(M.PRE.g)} g/kg의 탄수화물 식사를 하며, 위에서 빨리 비도록 지방과 식이섬유는 적게 합니다.</li>
        <li><b>경기 중:</b> 1 h에서 ${M.DURING.longH} h 사이의 경기에서는 시간당 탄수화물 ${range(M.DURING.g)} g, 그보다 길면 시간당 최대 ${M.DURING.long} g을 여러 당(포도당과 과당은 서로 다른 장 수송체를 씁니다)에서 얻습니다.</li>
        <li><b>경기 후:</b> 다음 세션이 가까우면 처음 ${M.RECOVER.h} h 동안 시간당 ${M.RECOVER.g[0]}–${M.RECOVER.g[1]} g/kg의 탄수화물을 먹습니다. 글리코겐은 운동 직후에 가장 빨리 재합성되기 때문입니다.</li>
        <li><b>단백질:</b> 하루 ${M.PROTEIN.day[0]}–${M.PROTEIN.day[1]} g/kg을 나누어 먹고, 훈련 직후와 몇 시간마다 약 ${M.PROTEIN.dose} g/kg(이 러너는 ${f(M.PROT_DOSE)} g)을 먹어 근육을 회복하고 만듭니다.</li>
      </ul>`,
    cam: { target: [ST.glycogen, 4.2, 0], az: -6, el: 6, dist: 46 }, lit: 'loaded', look: {}, scene: 'glycogen',
    fig: "탄수화물 로딩",
  },
  {
    kicker: "A.2.3 · IB SEHS", title: "ATP와 ATP–CP 시스템", sub: "에너지의 화폐, 그리고 그것을 다시 만드는 가장 빠른 방법",
    body: `
      <p class="lede">근수축은 모두 ATP로 값을 치릅니다. 끝 인산이 떨어져 나갈 때 방출되는 에너지를 미오신 머리가 파워 스트로크에 씁니다.</p>
      <div class="eq">${tex(String.raw`\text{ATP} + \text{H}_2\text{O} \xrightarrow{\text{ATPase}} \text{ADP} + \text{P}_i + \text{energy}`)}</div>
      <p><b>ATP</b>(아데노신 삼인산)는 아데닌과 리보스에 인산 세 개가 사슬로 붙은 것입니다. 근육에는 전력 운동 약 ${M.ATP_STORE_S}초 분량만 들어 있으므로, ATP는 쓰는 만큼 빨리 ADP로부터 다시 만들어져야 합니다. 세 가지 에너지 시스템이 이를 맡으며, 속도와 지속 시간이 서로 다릅니다.</p>
      <p>가장 빠른 것은 <b>ATP–CP 시스템</b>(크레아틴 인산 시스템)입니다. 근형질에 저장된 <b>크레아틴 인산(PCr)</b>이 크레아틴 인산화 효소의 촉매로 인산을 곧바로 ADP에 넘깁니다.</p>
      <div class="eq">${tex(String.raw`\text{PCr} + \text{ADP} \xrightarrow{\text{creatine kinase}} \text{ATP} + \text{Cr}`)}</div>
      <ul>
        <li><b>무산소</b> 시스템이며 한 단계만 거치므로 ATP를 가장 빠른 속도로 공급합니다.</li>
        <li>PCr 저장량은 적어서 최대 노력에서 약 ${M.PCR_S[0]}–${M.PCR_S[1]} s 동안 지속됩니다(100 m 달리기, 점프, 던지기).</li>
        <li>피로를 일으키는 부산물이 남지 않습니다. PCr은 회복 중에 유산소로 다시 만들어집니다. 약 ${M.PCR_HALF} s에 절반, 약 ${M.PCR_FULL}분 안에 거의 전부 회복됩니다.</li>
      </ul>
      <p>이 회복 시간 때문에 짧은 휴식으로 반복하는 스프린트는 점점 느려지며, 근육의 PCr 저장량을 늘리는 크레아틴 보충제가 짧고 강도 높은 노력의 반복에서 가장 도움이 되는 이유이기도 합니다.</p>`,
    cam: { target: [ST.atp + 1, 5.0, 0], az: -6, el: 8, dist: 44 }, lit: 'pcr', look: {}, scene: 'atp',
    fig: "쪼개지고 다시 만들어지는 ATP",
  },
  {
    kicker: "A.2.3 · IB SEHS", title: "무산소 해당 과정", sub: "포도당에서 젖산으로, 빠르지만 짧습니다",
    body: `
      <p class="lede">두 번째 시스템은 산소 없이 포도당을 분해합니다. 빠르지만 포도당 하나당 ATP를 적게 만들고 부산물이 쌓입니다.</p>
      <p><b>해당 과정</b>은 근형질에서 일어나는, 효소가 조절하는 열 단계의 사슬입니다. 연료는 혈액의 포도당이나 근육에 저장된 글리코겐이며, 핵심 조절 효소는 포스포프럭토키나아제(PFK)입니다.</p>
      <ol>${M.GLY_STEPS.map(x => `<li>${x.say}.</li>`).join('')}</ol>
      <p>순생산량은 <b>포도당 하나당 ATP ${M.GLY.net}개</b>입니다(글리코겐에서 떼어 낸 포도당 단위 하나당 ${M.GLY.fromGlycogen}개로, ATP를 쓰는 첫 단계를 건너뜁니다).</p>
      <p>산소 공급과 미토콘드리아가 해당 과정의 속도를 따라가지 못하면 피루브산이 <b>젖산</b>으로 바뀝니다. 그러면 NAD⁺가 되살아나 해당 과정이 계속될 수 있습니다. 이 시스템은 약 10초부터 약 2분까지 계속되는 고강도 노력(400 m 달리기, 100 m 수영)에서 우세합니다.</p>
      <p>한계는 산성입니다. 젖산과 함께 수소 이온이 쌓여 근육의 pH를 낮추고, 이는 PFK 같은 효소를 억제하며 수축을 방해합니다. 격렬한 노력에서 생기는 피로의 한 원인입니다. 젖산 자체는 노폐물이 아닙니다. 간으로 옮겨져 포도당으로 다시 만들어지거나, 심장과 지근 섬유가 연료로 씁니다.</p>`,
    cam: { target: [ST.glyco + 1.5, 4.6, 0], az: -6, el: 8, dist: 48 }, lit: 'lactate', look: {}, scene: 'glyco',
    fig: "포도당에서 젖산으로",
  },
  {
    kicker: "A.2.3 · IB SEHS", title: "유산소 시스템", sub: "미토콘드리아에서의 완전 분해",
    body: `
      <p class="lede">산소가 있으면 연료가 이산화 탄소와 물까지 완전히 분해되어 훨씬 많은 ATP가 나오지만, 더 천천히 나옵니다.</p>
      ${tbl(['stage', 'where', "일어나는 일"], M.AERO_STAGES.map(x => [x.name, x.where, x.does]))}
      <ul>
        <li><b>탄수화물:</b> 해당 과정에서 나온 피루브산이 미토콘드리아로 들어갑니다. 포도당 하나는 모두 약 ${M.AERO.glucose} ATP를 만듭니다.</li>
        <li><b>지방:</b> 중성지방에서 나온 지방산이 베타 산화로 잘려 아세틸 CoA가 됩니다. 팔미트산 하나(탄소 16개)는 약 ${M.AERO.palmitate} ATP를 만들지만, ATP 하나당 포도당보다 산소가 더 필요합니다. 그래서 안정 시와 편한 운동에서는 지방이 주 연료이고, 강도가 오르면 탄수화물이 이어받습니다.</li>
        <li><b>단백질:</b> 보통 에너지의 몇 퍼센트이며, 아주 긴 운동의 후반에 글리코겐이 줄면 더 늘어납니다.</li>
      </ul>
      <p>산소는 전자 전달계 끝에서 최종 전자 수용체가 되어 물을 만듭니다. 산소가 없으면 전자 전달계가 멈추고 크레브스 회로도 멈춥니다.</p>
      <p>유산소 시스템은 산소 공급이 먼저 늘어나야 하므로 최대 속도에 이르기까지 느리고, 무산소 시스템만큼 빠르게 ATP를 공급하지 못합니다. 하지만 용량은 사실상 무제한이고(연료가 있는 한 이어집니다) 부산물인 이산화 탄소와 물은 쉽게 제거됩니다. 몇 분 넘게 이어지는 운동과 회복에 쓰이는 에너지는 거의 모두 이 시스템이 공급합니다.</p>`,
    cam: { target: [ST.aerobic, 4.8, 0], az: -8, el: 12, dist: 50 }, lit: 'atpout', look: {}, scene: 'aerobic',
    fig: "일하는 미토콘드리아",
  },
  {
    kicker: "A.2.3 · IB SEHS", title: "함께 작동하는 에너지 시스템", sub: "어느 시스템이 우세한지는 강도와 지속 시간에 따라 달라짐",
    body: `
      <p class="lede">세 시스템은 늘 모두 작동합니다. 노력의 강도와 길이에 따라 바뀌는 것은 각 시스템이 맡는 비율입니다.</p>
      ${tbl(['system', 'fuel', "ATP 생성 속도", "지속 시간(전력 질주)", 'by-products', 'example'], M.SYSTEMS.map(x => [x.name, x.fuel, x.rate, x.lasts, x.by, x.ex]))}
      <p>그림은 Gastin(2001)이 검토한 연구에서 나온, 길이가 다른 전력 운동의 대략적인 비율을 보여 줍니다. ${M.GASTIN[0][0]} s 스프린트도 에너지의 약 ${M.GASTIN[0][1]}%를 유산소로 얻습니다. 두 쪽은 약 ${Math.round(M.CROSS)} s에서 같아지고, ${M.GASTIN[M.GASTIN.length - 1][0]} s에서는 약 ${M.GASTIN[M.GASTIN.length - 1][1]}%가 유산소입니다.</p>
      <p>측정한 점 사이의 값을 읽으려면 보간합니다. ${M.WORKED_T} s 전력 운동은 ${M.GASTIN[4][0]} s(${M.GASTIN[4][1]}%)와 ${M.GASTIN[5][0]} s(${M.GASTIN[5][1]}%) 사이에 있습니다.</p>
      <div class="eq">${tex(String.raw`${M.GASTIN[4][1]} + (${M.GASTIN[5][1]} - ${M.GASTIN[4][1]}) \times \frac{${M.WORKED_T} - ${M.GASTIN[4][0]}}{${M.GASTIN[5][0]} - ${M.GASTIN[4][0]}} \approx ${Math.round(M.aerobicPct(M.WORKED_T))}\%\ \text{aerobic}`)}</div>
      <p>따라서 ATP–CP 시스템과 무산소 해당 과정이 합쳐서 약 ${100 - Math.round(M.aerobicPct(M.WORKED_T))}%를 담당합니다.</p>
      <p>간헐적 종목은 몇 초 안에 이들을 섞어 씁니다. 축구나 농구에서 스프린트마다 ATP–CP 시스템과 해당 과정을 쓰고, 유산소 시스템은 편한 구간에 PCr을 다시 만들고 젖산을 제거합니다. 그래서 유산소 체력이 좋으면 스프린트를 반복하는 데 도움이 됩니다.</p>`,
    cam: { target: [ST.share, 4.4, 0], az: -6, el: 6, dist: 46 }, lit: 'anaer', look: {}, scene: 'share',
    fig: "유산소와 무산소의 비율",
  },
  {
    kicker: "A.2.3 · IB SEHS HL", title: "젖산 변곡점", sub: "혈중 젖산이 오르기 시작하는 지점",
    body: `
      <p class="lede">젖산은 늘 만들어지고 제거됩니다. 낮은 강도에서는 제거가 생산을 따라가 혈중 젖산이 안정 시 수준 근처에 머뭅니다. 어느 강도를 넘으면 생산이 제거를 앞질러 젖산이 가파르게 오릅니다.</p>
      <p>그 강도가 <b>젖산 변곡점(LIP)</b>이며 젖산 역치라고도 합니다. 단계별 검사로 찾습니다. 단계마다 속도를 올리고 각 단계 끝에 피를 한 방울 채취합니다. 가상의 러너입니다.</p>
      ${tbl(["속도(km/h)", ...M.STAGES], [["젖산(mmol/L)", ...M.LAC.map(l => f(l, 1))]])}
      <p>흔한 규칙 하나는 젖산이 기저 수준보다 ${M.LIP_RISE} mmol/L 이상 높아지는 첫 단계를 LIP로 봅니다. 여기서 기저 수준은 ${f(M.LAC[0], 1)} mmol/L이고, ${f(M.LAC[0] + M.LIP_RISE, 1)} 이상이 되는 첫 단계는 <b>${M.LIP_V} km/h</b>(${f(M.LAC[M.LIP_I], 1)} mmol/L)입니다. 두 번째 지표인 <b>혈중 젖산 축적 시작점(OBLA)</b>은 젖산이 고정값 ${M.OBLA} mmol/L에 이르는 강도로, 이 러너는 약 ${f(M.OBLA_V, 1)} km/h입니다.</p>
      <p>오르는 이유는 이렇습니다. 강도가 높아지면 더 많은 속근 해당 섬유가 동원되고, 아드레날린이 해당 과정을 빠르게 하며, 간, 심장, 지근 섬유가 흡수하는 속도보다 젖산이 더 빨리 만들어집니다.</p>
      <p>훈련하지 않은 사람의 LIP는 흔히 VO₂max의 약 50–60%이고, 훈련된 지구력 선수는 70–80% 이상일 수 있습니다. 지구력 훈련은 곡선을 오른쪽으로 옮깁니다(미토콘드리아와 모세혈관이 늘고 젖산 제거가 나아짐). 그래서 젖산과 H⁺가 쌓이기 전까지 더 빠른 페이스를 유지할 수 있습니다. 코치는 LIP로 경기 페이스와 훈련 구간을 정합니다.</p>`,
    cam: { target: [ST.lactate, 4.2, 0], az: -6, el: 6, dist: 46 }, lit: 'lip', look: {}, scene: 'lactate',
    fig: "젖산 단계 검사",
  },
  {
    kicker: "A.2.3 · IB SEHS HL", title: "산소 결핍과 EPOC", sub: "산소 빚과 그것을 갚는 방법",
    body: `
      <p class="lede">운동이 시작되면 일이 곧바로 더 많은 ATP를 필요로 하지만, 산소 섭취량이 그에 맞게 오르는 데는 한두 분이 걸립니다. 운동이 멈춘 뒤에도 섭취량은 한동안 안정 시보다 높게 유지됩니다. 두 차이 모두 산소 섭취량 그래프에 나타납니다.</p>
      <p>가상의 러너가 ${M.OX.rest} L/min로 쉬다가, ${M.OX.t0}분부터 ${M.OX.t1}분까지 ${M.OX.steady} L/min이 필요한 속도로 꾸준히 달립니다.</p>
      <ul>
        <li><b>산소 결핍</b>(파랑)은 필요한 산소와 시작할 때 실제로 섭취한 산소의 차이이며, 여기서는 약 ${f(M.DEFICIT, 1)} L입니다. 무산소 시스템(저장된 ATP, PCr, 해당 과정)과 미오글로빈에 저장된 산소가 이를 채웁니다.</li>
        <li><b>운동 후 초과 산소 소비(EPOC)</b>(빨강)는 회복 중에 안정 시 수준보다 많이 섭취한 산소이며, 보이는 ${M.OX.end - M.OX.t1}분 동안 약 ${f(M.EPOC, 1)} L입니다. 회복에는 그 자체의 추가 비용이 있으므로 EPOC가 결핍보다 큽니다.</li>
      </ul>
      ${tbl(['component', "여기서의 산소", "그것이 갚는 것"], [["빠름(비젖산)", `처음 2~3분 동안 ${f(M.EPOC_FAST, 1)} L`, "ATP와 PCr의 재합성, 미오글로빈에 산소 다시 채우기"], ["느림(젖산)", `${f(M.EPOC_SLOW, 1)} L, 몇 분에서 몇 시간`, "젖산의 전환과 제거, 높아진 체온과 심박수와 호흡, 아드레날린 같은 호르몬, 글리코겐 재합성"]])}
      <p>운동이 힘들고 길수록 EPOC도 더 크고 길어집니다. 훈련된 선수는 산소 공급이 더 빨리 올라가므로 정상 상태에 더 일찍 이르고, 결핍이 더 작으며, 회복도 더 빠릅니다.</p>`,
    cam: { target: [ST.epoc, 4.2, 0], az: -6, el: 6, dist: 46 }, lit: 'epoc', look: {}, scene: 'epoc',
    fig: "산소 결핍과 EPOC",
  },
];

const comp = k => { const c = M.COMPART.find(x => x.key === k); return { text: `${c.name}: ${c.is}.`, facts: () => [['amount', `${f(c.L, 1)} ${k === 'solids' ? 'kg' : 'L'}`], ["체중에서 차지하는 비율", `${Math.round(100 * c.L / M.BM)}%`]] }; };
const macro = k => { const m = mac(k); return { text: `${m.name}: ${m.use}. ${m.store}로 저장됨.`, facts: () => [['energy', `${m.kcal} kcal/g (${m.kJ} kJ/g)`], ["식사 속", `${M.MEAL[k]} g → ${M.mealKcal(k)} kcal`]] }; };
export const PLATES = {
  person: { text: `${M.BM} kg 성인: 체중의 약 ${100 * M.TBW_FRAC}%가 물이며, 마시고 먹어서 얻고 소변, 땀, 호흡으로 잃습니다.`, facts: () => [["체내 수분", `${f(M.TBW)} L`]] },
  icf: comp('icf'), isf: comp('isf'), plasma: comp('plasma'), solids: comp('solids'),
  beam: { text: "안정 시 하루 동안 들어오는 물과 나가는 물은 균형을 이루며, 콩팥이 소변량을 조절해 이를 유지합니다.", facts: () => [["각 변", `${M.IN_TOT} mL`]] },
  intake: { text: "들어오는 물: 마시는 물, 음식 속의 물, 유산소 호흡으로 만들어지는 대사수.", facts: () => M.IN.map(x => [x.name, `${x.mL} mL`]) },
  output: { text: "나가는 물: 소변, 피부와 폐로 빠지는 불감 손실, 땀, 대변. 운동할 때는 땀이 가장 크게 늘어납니다.", facts: () => M.OUT.map(x => [x.name, `${x.mL} mL`]) },
  scale: { text: "운동 전후의 체중 재기: 변화는 거의 모두 물이며, 1 L마다 1 kg입니다.", facts: () => [['before', `${f(M.RUNW.pre, 1)} kg`], ['after', `${f(M.RUNW.post, 1)} kg`]] },
  athlete: { text: `가상의 러너, ${M.RUNW.hours} h 달리기.`, facts: () => [["손실된 질량", `${f(M.MASS_LOSS, 1)} kg (${f(M.LOSS_PCT, 1)}%)`], ['urine', `${M.RUNW.urine} L`]] },
  sweatdrops: { text: "땀: 줄어든 체중에 마신 수분을 더하고 소변을 뺀 값.", facts: () => [["땀 손실", `${f(M.SWEAT_L, 2)} L`], ["땀 배출 속도", `${f(M.SWEAT_RATE, 1)} L/h`], ["잃은 나트륨", `${f(M.NA_MMOL)} mmol`]] },
  bottle: { text: "달리는 동안 마신 물은 다시 더해야 합니다. 땀의 일부를 대신했기 때문입니다.", facts: () => [['drunk', `${M.RUNW.drink} L`]] },
  bath: { text: "세포외액: 나트륨 농도가 물이 세포막을 어느 쪽으로 건너가는지 정합니다.", facts: s => [["현재 혈장 Na⁺", `${Math.round(M.naAt(M.U(s, 'cell')))} mmol/L`], ['normal', `${M.NA.lo}–${M.NA.hi} mmol/L`]] },
  cell: { text: "세포는 삼투계처럼 행동합니다. 부피가 바깥 농도와 반대로 바뀝니다. 실제 변화의 네 배로 그렸습니다.", facts: s => [["현재 부피", `${Math.round(100 * M.cellVol(M.naAt(M.U(s, 'cell'))))}%`]] },
  sodium: { text: "나트륨은 세포 밖의 주된 이온이므로 물이 따라가는 농도를 정합니다.", facts: () => [["탈수(그림)", `${M.NA.dehyd} mmol/L`], ["저나트륨혈증 기준", `${M.NA.lo} mmol/L`]] },
  waterflow: { text: "물은 삼투에 의해 더 진한 쪽으로 이동합니다. 탈수에서는 세포 밖으로, 저나트륨혈증에서는 세포 안으로 갑니다.", facts: s => { const n = M.naAt(M.U(s, 'cell')); return [['now', n > M.NA.normal + 0.5 ? "세포 밖으로" : n < M.NA.normal - 0.5 ? "세포 안으로" : 'balanced']]; } },
  carb: macro('carb'), fat: macro('fat'), protein: macro('protein'),
  wall: { text: "대장의 안쪽 벽: 단쇄 지방산은 이곳 세포의 연료이며 촘촘한 장벽을 유지해 줍니다.", facts: () => [["대장 세포의 주된 연료", 'butyrate']] },
  microbes: { text: "장내 미생물총: 대부분 대장에 사는 수조 개의 미생물, 주로 세균. 다양하고 식이섬유가 풍부한 식사가 다양성을 뒷받침합니다.", facts: () => [["만들어 내는 것", "단쇄 지방산, 일부 비타민(K, 일부 B)"]] },
  fiber: { text: "식이섬유: 소화되지 않은 채 결장에 이르러 미생물에게 발효되는 식물성 탄수화물.", facts: () => [["쓰이는 곳", "통곡물, 콩, 과일, 채소"]] },
  scfa: { text: "단쇄 지방산: 식이섬유 발효로 만들어지는 아세트산, 프로피온산, 부티르산.", facts: () => [['effects', "대장 세포의 연료, 장벽, 면역"]] },
  window: { text: `탄수화물 로딩: ${M.LOADING.event}분보다 긴 경기 전에 훈련을 줄이고 하루 ${range(M.LOADING.g)} g/kg을 ${range(M.LOADING.hours)} h 동안.`, facts: () => [[`${M.ATH} kg 선수`, `하루 ${M.LOAD_G} g 이상`]] },
  normal: { text: "평소 훈련 식단에서의 근육 글리코겐: 훈련하는 날마다 조금씩 줄어듭니다(예시).", facts: () => [['level', "정상의 1배"]] },
  loaded: { text: "탄수화물 로딩을 한 근육 글리코겐(예시).", facts: s => { const d = M.DAYS * smooth01(M.U(s, 'glycogen')); return [['day', f(d, 1)], ['diet', M.carbAt(d)], ['glycogen', `정상의 ${f(M.glyAt(d), 2)}배`]]; } },
  atp: { text: "ATP: 아데닌, 리보스, 인산 세 개. 끝 인산과의 결합이 끊어지며 에너지가 나옵니다.", facts: () => [["저장된 ATP가 지속되는 시간", `전력 운동 약 ${M.ATP_STORE_S} s`]] },
  pcr: { text: "크레아틴 인산이 한 단계로 인산을 ADP에 넘김: ATP를 다시 만드는 가장 빠른 방법.", facts: () => [['lasts', `전력 운동 약 ${M.PCR_S[0]}–${M.PCR_S[1]} s`], ['restored', `${M.PCR_HALF} s에 절반, ${M.PCR_FULL}분에 거의 전부`]] },
  energy: { text: "ATP가 분해될 때 나오는 에너지는 미오신의 파워 스트로크, 칼슘 펌프, 나트륨-칼륨 펌프를 움직입니다.", facts: s => [['now', M.ATP_STEPS[M.atpStep(M.U(s, 'atp'))].say]] },
  glucose: { text: "해당 과정: 탄소 6개인 포도당 하나가 탄소 3개인 피루브산 두 개로 쪼개지고, 산소가 부족하면 젖산 두 개가 됩니다.", facts: s => [['now', M.GLY_STEPS[M.glyStep(M.U(s, 'glyco'))].say]] },
  gatp: { text: `해당 과정은 ATP ${M.GLY.used}개를 쓰고 ${M.GLY.made}개를 만듭니다.`, facts: () => [["포도당 하나당 순생성량", `${M.GLY.net} ATP`], ["글리코젠 단위 하나당 순생성량", `${M.GLY.fromGlycogen} ATP`]] },
  lactate: { text: "젖산이 만들어지면 NAD⁺가 재생되어 해당 과정이 계속됩니다. 쌓이는 H⁺는 근육의 pH를 낮춥니다.", facts: () => [['dominant', "격렬한 운동 약 10 s에서 2 min"]] },
  mito: { text: "미토콘드리아: 기질에서 연결 반응, 크레브스 회로, 베타 산화가 일어나고, 크리스타에서 전자 전달이 일어납니다.", facts: () => [['needs', 'oxygen']] },
  fuel: { text: "유산소 시스템의 연료: 해당 과정에서 나온 피루브산과 중성지방에서 나온 지방산.", facts: () => [["포도당 1분자당 ATP", M.AERO.glucose], ["팔미트산 하나당 ATP", `about ${M.AERO.palmitate}`]] },
  oxygen: { text: "산소는 전자 전달계 끝에서 전자를 받아 물이 되고, 이산화 탄소는 연결 반응과 크레브스 회로에서 나갑니다.", facts: () => [['by-products', "CO₂와 물"]] },
  atpout: { text: "유산소 시스템은 해당 과정만일 때보다 포도당 하나당 훨씬 많은 ATP를 만들지만 속도는 낮습니다.", facts: () => [["포도당 1분자당", `ATP ${M.AERO.glucose} 대 ${M.GLY.net}`]] },
  aerob: { text: "노력의 길이에 따른 전력 운동 에너지의 유산소 비율(근삿값, Gastin 2001).", facts: s => { const t = shareT(s); return [['effort', `${Math.round(t)} s`], ['aerobic', `${Math.round(M.aerobicPct(t))}%`]]; } },
  anaer: { text: "무산소 비율: ATP–CP 시스템과 무산소 해당 과정을 합친 것.", facts: s => { const t = shareT(s); return [['effort', `${Math.round(t)} s`], ['anaerobic', `${100 - Math.round(M.aerobicPct(t))}%`]]; } },
  cursor: { text: "스프린트부터 4분 노력까지 끌어서 확인해 보세요.", facts: () => [["반반이 되는 시점", `약 ${Math.round(M.CROSS)}초`]] },
  stages: { text: "단계별 검사에서 각 단계 끝의 혈중 젖산(가상의 러너).", facts: () => M.STAGES.map((v, i) => [`${v} km/h`, `${f(M.LAC[i], 1)} mmol/L`]).slice(0, 9) },
  lip: { text: "젖산 변곡점: 혈중 젖산이 가파르게 오르기 시작하는 강도.", facts: () => [['here', `${M.LIP_V} km/h`], ["사용한 규칙", `기저 수준보다 ${M.LIP_RISE} mmol/L 높음`]] },
  obla: { text: `혈중 젖산 축적 시작점: 젖산이 ${M.OBLA} mmol/L에 이르는 강도.`, facts: () => [['here', `약 ${f(M.OBLA_V, 1)} km/h`]] },
  need: { text: "일이 필요로 하는 산소: 달리기가 시작되면 계단처럼 오르고, 멈추면 다시 내려갑니다.", facts: () => [['running', `${M.OX.steady} L/min`], ['rest', `${M.OX.rest} L/min`]] },
  vo2: { text: "산소 섭취량: 시작할 때는 뒤처지고, 끝난 뒤에는 서서히 줄어듭니다.", facts: s => { const t = epocT(s); return [['time', `${f(t, 1)} min`], ['uptake', `${f(M.vo2At(t), 2)} L/min`]]; } },
  deficit: { text: "산소 결핍: ATP–CP, 해당 과정, 미오글로빈의 산소가 채움.", facts: () => [['size', `${f(M.DEFICIT, 2)} L`]] },
  epoc: { text: "EPOC: 회복 중 안정 시보다 많은 산소. 빠른 성분이 먼저, 느린 성분이 그다음입니다.", facts: () => [["표시된 합계", `${f(M.EPOC, 2)} L`], ['fast', `${f(M.EPOC_FAST, 2)} L`], ['slow', `${f(M.EPOC_SLOW, 2)} L`]] },
};
function smooth01(u) { return 0.999 * M.smooth(0.03, 0.85, u); }
function shareT(s) { return 10 + (M.SPAN - 10) * Math.sin(Math.PI * M.U(s, 'share')) ** 2; }
function epocT(s) { return M.OX.end * 0.999 * M.smooth(0.02, 0.86, M.U(s, 'epoc')); }
