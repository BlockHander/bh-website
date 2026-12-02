// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const og = k => M.ORGANS.find(o => o.key === k);
const pt = k => M.PARTS.find(p => p.key === k);
const rs = k => M.RAAS.find(r => r.key === k);
const ogNow = s => M.ORGANS[M.cycle(s, 'organs', M.ORGANS.length).k];
const ptNow = s => M.PARTS[M.cycle(s, 'nephron', M.PARTS.length).k];
const rsNow = s => M.RAAS[M.cycle(s, 'raas', M.RAAS.length).k];

export const PAGES = [
  {
    kicker: "9장", title: "콩팥과 체액 균형", sub: "여과, 재흡수, 소변, 그리고 혈액량과 pH를 일정하게 유지하는 호르몬",
    body: `
      <p class="lede">신장은 혈액을 깨끗하게 합니다. 하루에 약 ${M.FILT_L} L의 체액을 혈액에서 여과하고, 거의 전부를 도로 가져오며, 몸에 필요 없는 것을 담은 소변 1~2 L를 내보냅니다.</p>
      ${tbl(['organ', 'does'], M.ORGANS.map(o => [o.name, o.does]))}
      <p>소변을 만드는 일은 신장이 노폐물 제거보다 훨씬 많은 일을 하는 방법입니다. 신장은 다음과 같은 일을 합니다.</p>
      <ul>${M.JOBS.map(j => `<li>${j};</li>`).join('')}</ul>
      <p>그림은 비뇨 계통의 각 기관을 차례로 밝힙니다. 신장은 배 뒤쪽 높은 곳, 복막 뒤에 있으며 아래쪽 갈비뼈가 일부 보호합니다.</p>`,
    cam: { target: [ST.organs, 5.6, 0], az: -10, el: 6, dist: 20 }, lit: 'kidneys', look: {}, scene: 'organs',
    fig: "비뇨 계통",
  },
  {
    kicker: '9.1', title: "네프론", sub: "신장의 작동 단위",
    body: `
      <p class="lede">신장 하나에는 약 백만 개의 <b>네프론</b>이 있습니다. 네프론은 각각 혈액을 조금씩 여과하여 여과액을 소변으로 만듭니다.</p>
      ${tbl(['part', 'does'], M.PARTS.map(p => [p.name, p.does]))}
      <p>신장은 바깥쪽의 <b>겉질</b>과 안쪽의 <b>속질</b>로 이루어집니다. 사구체와 곡세뇨관은 겉질에 있고, 네프론 고리와 집합관은 속질로 파고듭니다. 많은 네프론이 집합관 하나로 흘러 들어가고, 집합관은 신우로, 그다음 요관으로 비웁니다.</p>
      <p>세뇨관의 모든 부분은 자기만의 모세혈관인 <b>세뇨관 주위 모세혈관</b>으로 싸여 있어서, 세뇨관이 다시 가져온 것은 곧바로 혈액으로 들어갑니다. 그림은 여과액이 흐르는 동안 각 부분을 차례로 밝힙니다.</p>`,
    cam: { target: [ST.nephron - 1, 4.6, 0], az: -6, el: 6, dist: 34 }, lit: 'glom', look: {}, scene: 'nephron',
    fig: "네프론 하나",
  },
  {
    kicker: '9.2', title: "여과", sub: "사구체와 사구체 여과율",
    body: `
      <p class="lede">소변 만들기는 거친 필터에서 시작합니다. 사구체의 혈압이 물과 작은 용질을 모세혈관 밖의 주머니로 밀어냅니다.</p>
      ${tbl(["혈액 속", "여과액 속으로 들어가는가?"], M.FILTERED)}
      <p>혈액이 들어오는 소동맥(<b>들세동맥</b>)이 나가는 소동맥(<b>날세동맥</b>)보다 넓기 때문에 사구체의 압력이 높습니다. 그림은 작은 분자가 주머니로 넘어가고 세포와 단백질은 모세혈관에 남는 모습을 보여 줍니다. 소변에 단백질이 나오면 사구체가 손상되었다는 신호입니다.</p>
      <p><b>사구체 여과율</b>(GFR)은 두 신장이 1분 동안 만드는 여과액의 부피입니다. 남성은 약 ${M.GFR.men} mL/min, 여성은 ${M.GFR.women}입니다. 하루로 계산하면 다음과 같습니다.</p>
      <p class="eq">${M.GFR.men} mL/min × ${M.MIN_DAY} min/day = ${M.GFR.men * M.MIN_DAY} mL ≈ ${M.FILT_L} L/day</p>
      <p>이는 몸 전체 혈장 부피의 여러 배이며, 하루에 되풀이하여 여과됩니다. GFR이 떨어지는 것은 신부전의 주된 지표입니다.</p>`,
    cam: { target: [ST.filter - 0.6, 5.4, 0], az: -8, el: 8, dist: 34 }, lit: 'glomF', look: {}, scene: 'filter',
    fig: "여과 장치",
  },
  {
    kicker: '9.3', title: "재흡수와 분비", sub: "몸에 필요한 것을 되찾기",
    body: `
      <p class="lede">여과는 쓸모 있는 것과 쓸모없는 것을 함께 걸러 냅니다. 이어서 세뇨관은 몸에 필요한 것을 되찾고(<b>재흡수</b>), 몸에서 없애고 싶은 몇 가지를 더합니다(<b>분비</b>).</p>
      <ul>
        <li>여과액의 약 ${M.REABS}%가 재흡수되므로, 여과액 ${M.FILT_L} L는 하루 약 ${M.URINE[0]}–${M.URINE[1]} L의 소변이 됩니다.</li>
        <li><b>근위 세뇨관</b>이 대부분을 담당합니다. 물과 Na⁺의 대부분, 포도당과 아미노산의 거의 전부를 재흡수하며, 흔히 Na⁺과 함께 옮기는 운반체를 씁니다.</li>
        <li>운반체에는 최대 속도가 있습니다. 치료받지 않은 당뇨병처럼 혈당이 매우 높으면 되찾을 수 있는 양보다 많은 포도당이 여과되어 소변으로 넘쳐 나옵니다.</li>
        <li><b>분비</b>는 H⁺, K⁺, 그리고 일부 약물과 독소를 혈액에서 세뇨관으로 옮깁니다.</li>
      </ul>
      <p>그림은 물과 용질이 세뇨관 주위 모세혈관으로 돌아가면서 각 단계에서 세뇨관에 남은 여과액의 비율(예시 비율)을 보여 줍니다.</p>`,
    cam: { target: [ST.reabs + 1.4, 4.4, 0], az: -6, el: 6, dist: 40 }, lit: 'reabsorbed', look: {}, scene: 'reabs',
    fig: "되찾기",
  },
  {
    kicker: '9.4', title: "ADH와 진한 소변", sub: "신장이 물을 아끼는 방법",
    body: `
      <p class="lede">신장은 물이 부족하면 혈액보다 훨씬 진한 소변을, 물이 남으면 아주 묽은 소변을 만들 수 있습니다. 마지막 결정은 집합관에서 이루어집니다.</p>
      <p>네프론 고리는 집합관 둘레의 속질을 매우 짜게 만들며, 깊이 들어갈수록 더 짭니다. 집합관의 물이 그 짠 조직으로 빠져나가는지는 시상하부에서 만들어져 뇌하수체 후엽에서 분비되는 <b>항이뇨 호르몬(ADH)</b>에 달려 있습니다.</p>
      <ul>
        <li><b>탈수일 때:</b> 혈액이 더 진해지고, 시상하부가 이를 감지하여 ADH를 내보냅니다. ADH는 집합관 세포가 물 통로인 <b>아쿠아포린</b>을 막에 끼워 넣게 합니다. 물이 삼투로 속질로 빠져나가 혈액으로 돌아갑니다. 소변은 양이 적고 진합니다.</li>
        <li><b>수분이 충분할 때:</b> ADH가 적고 아쿠아포린이 적어서 물이 관 속에 남습니다. 소변은 양이 많고 묽습니다.</li>
      </ul>
      <p>그림은 두 경우를 번갈아 보여 줍니다. 알코올은 ADH 분비를 막으므로 술을 마시면 소변을 더 많이 보게 되고 탈수가 올 수 있습니다. 몸은 노폐물을 내보내려면 하루에 적어도 약 500 mL의 소변을 만들어야 합니다.</p>`,
    cam: { target: [ST.adh, 5.0, 0], az: -6, el: 6, dist: 32 }, lit: 'aquaporins', look: {}, scene: 'adh',
    fig: "물 통로",
  },
  {
    kicker: '9.5', title: "혈압 호르몬", sub: "레닌, 안지오텐신, 알도스테론, ANP",
    body: `
      <p class="lede">신장은 몸이 소금과 물을 얼마나 붙들지를 조절하여 몇 시간에서 며칠에 걸쳐 혈압을 일정하게 유지합니다. 주된 수단은 호르몬의 연쇄인 <b>레닌-안지오텐신-알도스테론계</b>입니다.</p>
      <ol>${M.RAAS.map(r => `<li><b>${r.name}:</b> ${r.say}.</li>`).join('')}</ol>
      <p>그림은 이 고리를 차례로 보여 줍니다. 반대 역할을 하는 것은 <b>심방 나트륨 이뇨 펩타이드(ANP)</b>입니다. 혈액량이 너무 많아 심장의 심방이 지나치게 늘어나면 분비되어 GFR을 높이고 알도스테론과 ADH를 막습니다. 그러면 더 많은 Na⁺과 물이 소변으로 빠져나가 혈압이 내려갑니다.</p>
      <p>많은 혈압약이 이 연쇄에 작용합니다. <b>ACE 억제제</b>는 안지오텐신 II의 생성을 막고, <b>이뇨제</b>는 신장이 소금과 물을 더 많이 배출하게 합니다.</p>`,
    cam: { target: [ST.raas, 5.6, 0], az: -6, el: 6, dist: 44 }, lit: 'ang2', look: {}, scene: 'raas',
    fig: "RAAS 고리",
  },
  {
    kicker: '9.6', title: "산-염기 균형", sub: "완충계, 폐, 신장",
    body: `
      <p class="lede">대사는 늘 산을 만들어 내지만 혈액 pH는 ${M.PH_RANGE[0]}과 ${M.PH_RANGE[1]} 사이로 유지됩니다. 세 가지 방어 수단이 서로 다른 속도로 이를 지킵니다.</p>
      <ol>
        <li><b>완충계</b>(몇 초). 혈액의 주된 완충계는 <b>중탄산염 완충계</b>입니다. CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. 중탄산 이온은 더해진 H⁺을 흡수하고, 혈액이 염기성으로 기울면 탄산이 H⁺을 돌려줍니다.</li>
        <li><b>폐</b>(몇 분): 숨을 빨리 쉬면 CO₂가 빠져나가 산이 줄고, 숨을 느리게 쉬면 CO₂가 남습니다.</li>
        <li><b>신장</b>(몇 시간에서 며칠): H⁺을 소변으로 분비하고 중탄산 이온을 재흡수하고 만듭니다. 비휘발성 산을 몸에서 실제로 제거하는 것은 신장뿐입니다.</li>
      </ol>
      <p>정상 pH에서 혈액에는 탄산 1에 대해 중탄산이 약 ${M.RATIO} 들어 있습니다. pH는 이 비율에 따라 정해집니다(탄산의 pKa는 ${M.PKA}).</p>
      <p class="eq">pH = ${M.PKA} + log(HCO₃⁻ / H₂CO₃) = ${M.PKA} + log ${M.RATIO} ≈ ${M.phOf(M.RATIO).toFixed(2)}</p>
      <p>그림은 산을 더하여 중탄산을 소모시켜 비율과 pH를 떨어뜨린 다음, 폐와 신장이 이를 회복시키는 모습을 보여 줍니다. ${M.PH_RANGE[0]} 아래는 <b>산증</b>, ${M.PH_RANGE[1]} 위는 <b>알칼리증</b>입니다. 반면 소변의 pH는 신장이 산이나 염기를 버리는 정도에 따라 4.5에서 8.0까지 달라질 수 있습니다.</p>`,
    cam: { target: [ST.ph, 4.4, 0], az: -6, el: 6, dist: 34 }, lit: 'bicarb', look: {}, scene: 'ph',
    fig: "20 : 1 완충계",
  },
];

const organ = k => ({ text: `${og(k).name}: ${og(k).does}.`, facts: s => [["지금 표시 중", ogNow(s).name]] });
const part = k => ({ text: `${pt(k).name}: ${pt(k).does}.`, facts: s => [["지금 표시 중", ptNow(s).name]] });
const step = k => ({ text: `${rs(k).name}: ${rs(k).say}.`, facts: s => [["지금 표시 중", rsNow(s).name]] });
export const PLATES = {
  bodyU: { text: "투명하게 그린 몸.", facts: () => [["하루 소변량", `약 ${M.URINE[0]}–${M.URINE[1]} L`]] },
  kidneys: organ('kidneys'), ureters: organ('ureters'), bladder: organ('bladder'), urethra: organ('urethra'),
  regions: { text: "신장의 겉질과 속질.", facts: () => [["신장 하나당 네프론 수", "약 백만 명"]] },
  glom: part('glom'), capsule: part('capsule'), pct: part('pct'), loop: part('loop'), dct: part('dct'), duct: part('duct'),
  filtrateN: { text: "네프론을 따라 흐르는 여과액.", facts: () => [["하루에 만들어지는 양", `약 ${M.FILT_L} L`]] },
  capsuleF: { text: "사구체 주머니.", facts: () => [['GFR', `약 ${M.GFR.men} mL/min(남성), ${M.GFR.women}(여성)`]] },
  glomF: { text: "사구체: 높은 압력을 받는 모세혈관.", facts: () => [["들세동맥", "날세동맥보다 넓습니다"]] },
  passes: { text: "여과되는 것과 남는 것.", facts: () => M.FILTERED },
  tubuleR: { text: "여과액이 소변이 되는 세뇨관.", facts: () => [['reabsorbed', `약 ${M.REABS}%`]] },
  peritub: { text: "세뇨관 주위 모세혈관.", facts: () => [['receive', "모두 재흡수됨"]] },
  reabsorbed: { text: "혈액으로 돌아가는 물과 용질.", facts: () => [['glucose', "거의 전부, 근위 세뇨관에서"]] },
  volumeR: { text: "세뇨관에 아직 남아 있는 여과액의 비율(예시).", facts: () => M.SEGS.map(([n, f]) => [n, `${Math.round(f * 100)}%`]) },
  medullaU: { text: "깊이 들어갈수록 더 짜지는 속질.", facts: () => [["짜게 만드는 것:", "네프론 고리"]] },
  ductA: { text: "집합관.", facts: s => [["지금의 ADH", M.adhAt(M.U(s, 'adh')) > 0.5 ? 'high' : 'low']] },
  aquaporins: { text: "ADH 때문에 끼워 넣어진 아쿠아포린.", facts: () => [['let', "물이 삼투로 관을 빠져나감"]] },
  waterA: { text: "관을 빠져나가는 물.", facts: () => [["돌아가는 곳:", "혈액"]] },
  urineA: { text: "집합관을 나가는 소변.", facts: s => [['now', M.adhAt(M.U(s, 'adh')) > 0.5 ? "적은 양, 진함" : "많은 양, 묽음"]] },
  lowbp: step('lowbp'), renin: step('renin'), ace: step('ace'), ang2: step('ang2'), aldo: step('aldo'), upbp: step('upbp'),
  raasArrows: { text: "레닌-안지오텐신-알도스테론 고리.", facts: () => [["반대로 작용:", "심장에서 나오는 ANP"]] },
  bicarb: { text: "중탄산 이온, 완충계의 염기.", facts: () => [["정상 비율", `${M.RATIO} : 1`]] },
  carbonic: { text: "탄산, 완충계의 산.", facts: () => [["재료", "CO₂와 물(탄산 탈수 효소)"]] },
  phScale: { text: "혈액 pH.", facts: s => [['now', M.phOf(M.ratioAt(M.U(s, 'ph'))).toFixed(2)], ['normal', `${M.PH_RANGE[0]}–${M.PH_RANGE[1]}`]] },
};
