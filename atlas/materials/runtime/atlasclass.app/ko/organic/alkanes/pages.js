// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const B = M.BUTANE, me = M.share(M.AVAL.Me), tb = M.share(M.AVAL.tBu);
const kj = kcal => (kcal * M.KCAL).toFixed(1);

export const PAGES = [
  {
    kicker: "3장", title: "알케인과 사이클로알케인", sub: "사슬, 고리, 그리고 의자형",
    body: `
      <p class="lede">알케인은 단일 결합으로만 이어진 탄소와 수소입니다. 거의 아무것과도 반응하지 않기 때문에 모든 작용기가 매달리는 뼈대가 됩니다. 그래도 모양은 많은 것을 결정합니다.</p>
      <p>단일 결합은 회전하므로 사슬은 한순간도 가만히 있지 않습니다. 탄소 여섯 개의 고리는 <b>의자형</b>으로 접히고, 상온에서 초당 약 십만 번 두 의자형 사이를 뒤집힙니다. 그림에서는 하나를 뒤집어 보입니다. 빨간색(축 방향) 결합은 모두 적도 방향이 되고, 파란색 결합은 모두 축 방향이 됩니다.</p>
      <p>이 단원에서는 알케인의 이름 짓기, 한 결합을 따라 본 사슬의 형태(뉴먼 투영식), 작은 고리의 변형, 사이클로헥세인의 의자형, 그리고 큰 기가 적도 방향에 놓이는 이유를 다룹니다.</p>`,
    cam: { target: [ST.chair, 0, 0], az: 20, el: 22, dist: 30 }, lit: 'axial', look: {}, scene: 'chair',
    fig: "의자형 사이를 뒤집히는 사이클로헥세인",
  },
  {
    kicker: '3.1', title: "알케인의 이름 짓기", sub: "IUPAC 규칙, 네 단계로",
    body: `
      <p class="lede">체계적인 이름이 있으면 어떤 화학자라도 그 분자를 그릴 수 있습니다. 알케인은 네 단계를 거칩니다.</p>
      <ol>
        <li><b>주사슬 찾기</b>: 가장 긴 연속된 탄소 사슬. 그 길이가 어근을 정합니다: ${M.PREFIX.map((p, k) => `${p}- (${k + 1})`).join(', ')}, 그다음 -ane. 두 사슬의 길이가 같으면 가지가 더 많은 쪽을 택합니다.</li>
        <li><b>번호 매기기</b>: 첫 번째 가지가 더 작은 번호를 얻는 쪽 끝에서 시작합니다.</li>
        <li><b>가지 이름 붙이기</b> (알킬기: 메틸, 에틸, 프로필 …), 각각 붙은 탄소의 번호와 함께. 같은 것이 둘이면 di-, 셋이면 tri-.</li>
        <li><b>조립하기</b>: 가지를 알파벳 순서로(di-와 tri-는 무시), 번호와 글자 사이는 하이픈으로, 번호와 번호 사이는 쉼표로 잇습니다.</li>
      </ol>
      <p>그림의 분자 ${M.NAMED.formula}: 가장 긴 사슬은 탄소 여섯 개(헥세인)입니다. 왼쪽 끝에서 세면 가지가 2번과 4번에, 오른쪽에서 세면 3번과 5번에 있습니다. 더 낮은 번호 묶음이 이기므로 <b>${M.NAMED.name}</b>입니다. 알파벳 순으로 에틸이 메틸보다 먼저 옵니다.</p>
      <p>흔한 가지 달린 기에는 고유한 이름이 있습니다. 아이소프로필 (CH<sub>3</sub>)<sub>2</sub>CH–, <i>tert</i>-뷰틸 (CH<sub>3</sub>)<sub>3</sub>C–. 고리는 cyclo-를 붙여 부릅니다: 사이클로헥세인, 메틸사이클로헥세인.</p>`,
    cam: { target: [ST.name, 0.3, 0], az: 0, el: 10, dist: 34 }, lit: 'chain', look: {}, scene: 'name',
    fig: "4-에틸-2-메틸헥세인",
  },
  {
    kicker: '3.2', title: "형태 이성질", sub: "한 결합을 따라 본 뷰테인",
    body: `
      <p class="lede">단일 결합을 축으로 회전해도 새로운 화합물이 되지는 않지만 에너지는 달라집니다. 이렇게 달라지는 모양을 <b>형태 이성질체</b>라고 합니다.</p>
      <p><b>뉴먼 투영식</b>은 C–C 결합 하나를 정면으로 내려다본 것입니다. 앞쪽 탄소의 세 결합은 중심에서 만나고, 뒤쪽 탄소는 원으로 그려지며 그 결합은 원 뒤쪽에서 나옵니다.</p>
      <p>에테인에서 <b>엇갈린</b> 형태(뒤쪽 결합이 앞쪽 결합 사이에 놓임)는 <b>가려진</b> 형태(뒤쪽 결합이 앞쪽 결합 바로 뒤에 놓임)보다 ${M.ETHANE} kJ/mol 낮습니다. 결합 세 쌍이 가려지는 대가인 비틀림 변형 때문입니다.</p>
      <p>C2–C3를 축으로 돌린 뷰테인은 할 이야기가 더 많습니다. φ는 두 메틸기 사이의 각입니다.</p>
      <table class="data">
        <tr><th>φ</th><th>형태</th><th>에너지 (kJ/mol)</th></tr>
        <tr><td>180°</td><td>anti</td><td>${B.anti}</td></tr>
        <tr><td>60°, 300°</td><td>gauche: 메틸이 60° 떨어짐</td><td>${B.gauche}</td></tr>
        <tr><td>120°, 240°</td><td>가려짐, CH<sub>3</sub>가 H 뒤</td><td>${B.eclH}</td></tr>
        <tr><td>0°</td><td>가려짐, CH<sub>3</sub>가 CH<sub>3</sub> 뒤</td><td>${B.eclMe}</td></tr>
      </table>
      <p>gauche에서 치르는 대가는 <b>입체 변형</b>입니다. 두 메틸이 너무 가깝기 때문입니다. 25 °C에서 뷰테인은 약 ${(100 * M.antiShare()).toFixed(0)}%가 anti, ${(100 * (1 - M.antiShare())).toFixed(0)}%가 gauche이며, 이는 gauche 형태가 둘이라는 점에서 ${tex.inline(String.raw`e^{-\Delta E/RT}`)}입니다. 장벽이 충분히 낮아서 회전은 멈추지 않습니다.</p>`,
    cam: { target: [ST.newman, 0, 0], az: 8, el: 8, dist: 30 }, lit: 'now', look: {}, scene: 'newman',
    fig: "C2–C3를 따라 본 뷰테인과 그 에너지",
  },
  {
    kicker: '3.3', title: "고리 변형", sub: "3원 고리와 4원 고리가 팽팽한 이유",
    body: `
      <p class="lede">sp³ 탄소는 결합 사이의 각이 109.5°이기를 원합니다. 평평한 3원 고리는 60°를, 4원 고리는 90°를 강요합니다.</p>
      <table class="data">
        <tr><th>고리</th><th>평면 고리의 각</th><th>변형 (kJ/mol)</th></tr>
        ${M.RINGS.map(r => `<tr><td>${r.name}</td><td>${M.planarAngle(r.n)}°</td><td>${kj(r.kcal)}</td></tr>`).join('')}
      </table>
      <p>변형은 연소시켜서 측정합니다. 변형된 고리의 CH<sub>2</sub>는 긴 사슬 속의 CH<sub>2</sub>보다 열을 더 많이 내놓으며, 이 초과분을 고리 전체에 대해 합한 것이 변형 에너지입니다.</p>
      <p>세 가지 원인이 더해집니다.</p>
      <ul>
        <li><b>각 변형</b>: 결합각이 109.5°에서 찌그러짐. 사이클로프로페인의 결합은 휘어진 “바나나” 결합입니다.</li>
        <li><b>비틀림 변형</b>: 이웃한 탄소의 C–H 결합이 가려짐. 사이클로프로페인은 반드시 평평해야 하므로 모두 가려져 있고, 사이클로뷰테인과 사이클로펜테인은 구겨져서 일부를 덜어 냅니다.</li>
        <li><b>입체 변형</b>: 고리 건너편의 원자들이 너무 가까이 밀림.</li>
      </ul>
      <p>사이클로헥세인은 의자형으로 접혀서 세 가지를 모두 피합니다(3.4). 포도당에서 스테로이드까지 6원 고리가 자연에 널려 있는 것은 이 때문입니다.</p>`,
    cam: { target: [ST.rings, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'strain', look: {}, scene: 'rings',
    fig: "탄소 3개에서 6개까지 고리의 변형",
  },
  {
    kicker: '3.4', title: "의자형", sub: "축 방향과 적도 방향",
    body: `
      <p class="lede">사이클로헥세인은 평평하지 않습니다. 탄소가 위아래로 번갈아 놓인 <b>의자형</b>이어서 모든 각이 109.5° 근처에 있고 모든 C–H 결합이 엇갈려 있습니다. 사실상 변형이 없습니다.</p>
      <p>각 탄소에는 두 종류의 수소가 두 개 있습니다.</p>
      <ul>
        <li><b>축 방향</b>(빨강): 고리의 축과 나란히 곧게 위나 아래를 향하며, 고리를 따라 위아래로 번갈아 놓입니다.</li>
        <li><b>적도 방향</b>(파랑): 고리의 가장자리를 따라 바깥으로 향하며, 약간 위나 아래로 기울어 있습니다.</li>
      </ul>
      <p>고리는 <b>뒤집힙니다</b>. 위에 있던 탄소는 내려가고 아래에 있던 탄소는 올라가며, 에너지가 더 높은 모양(반의자형과 뒤틀린 배형)을 거쳐 약 ${M.FLIP.barrier} kJ/mol의 장벽을 넘습니다. 상온에서는 이것이 끊임없이 일어납니다. 모든 축 방향 자리가 적도 방향이 되고 모든 적도 방향 자리가 축 방향이 되지만, 위는 위로 남습니다. 위를 향한 축 방향 수소는 약간 위를 향한 적도 방향 수소가 됩니다.</p>
      <p><b>의자형 그리기.</b> 일광욕 의자처럼 어긋나게 놓은 평행선 두 줄을 긋고, 머리와 발을 그립니다. 축 방향 결합은 수직이며 번갈아 놓입니다. 각 적도 방향 결합은 그 탄소에서 하나 건너뛴 고리 결합과 나란합니다.</p>`,
    cam: { target: [ST.chair, 0, 0], az: 12, el: 18, dist: 28 }, lit: 'axial', look: {}, scene: 'chair',
    fig: "뒤집으면 서로 바뀌는 축 방향과 적도 방향",
  },
  {
    kicker: '3.5', title: "치환된 사이클로헥세인", sub: "큰 기는 적도 방향으로 간다",
    body: `
      <p class="lede">사이클로헥세인에 메틸기를 붙이면 두 의자형은 더 이상 같지 않습니다. 축 방향이면 메틸이 3번과 5번 탄소의 축 방향 수소 위에 같은 쪽으로 놓여 <b>1,3-다이액시얼 상호작용</b>이 두 개 생깁니다.</p>
      <p>하나하나는 gauche 뷰테인과 같은 부딪침으로 약 ${B.gauche} kJ/mol이므로, 축 방향 의자형은 약 ${M.DIAXIAL} × ${B.gauche} = ${(M.DIAXIAL * B.gauche).toFixed(1)} kJ/mol 더 높습니다. 측정값은 ${kj(M.AVAL.Me)} kJ/mol(${M.AVAL.Me} kcal/mol)이며, 이것이 메틸기의 <b>A값</b>입니다.</p>
      <div class="eq">${tex(String.raw`K = \frac{[\text{equatorial}]}{[\text{axial}]} = e^{\Delta G/RT} = e^{${kj(M.AVAL.Me)}/(0.008314 \times 298)} = ${me.K.toFixed(0)}`)}</div>
      <p>그래서 25 °C에서 메틸사이클로헥세인의 ${(100 * me.eq).toFixed(0)}%는 메틸이 적도 방향입니다. <i>tert</i>-뷰틸기(A값 약 ${M.AVAL.tBu} kcal/mol)는 ${(100 * tb.eq).toFixed(2)}%의 시간 동안 적도 방향이며, 고리를 고정시킵니다.</p>
      <p><b>치환기가 둘일 때.</b> <i>Cis</i>는 고리의 같은 쪽(둘 다 위), <i>trans</i>는 반대쪽을 뜻합니다. 각 이성질체마다 두 의자형을 그려 보고, 더 큰 기가 또는 더 많은 기가 적도 방향에 놓이는 쪽을 고릅니다. <i>trans</i>-1,4-다이메틸사이클로헥세인은 둘 다 적도 방향일 수 있지만, <i>cis</i> 이성질체는 언제나 하나가 축 방향입니다.</p>`,
    cam: { target: [ST.methyl, 0, 0], az: 16, el: 18, dist: 30 }, lit: 'diaxial', look: {}, scene: 'methyl',
    fig: "적도 방향과 축 방향의 메틸사이클로헥세인",
  },
];

export const PLATES = {
  alkane: { text: "가지 달린 알케인, C₉H₂₀. 모든 탄소가 sp³이며 C–C와 C–H 결합만 있습니다.", facts: () => [['name', M.NAMED.name], ['formula', M.NAMED.formula]] },
  chain: { text: "가장 긴 연속 사슬은 탄소 여섯 개이므로 주사슬은 헥세인입니다. 첫 번째 가지에 가까운 끝에서 번호를 매깁니다.", facts: () => [['parent', 'hexane'], ['locants', "2 (메틸), 4 (에틸)"], ["반대 방향", "3, 5: 더 크므로 틀림"]] },
  subs: { text: "가지: C2의 메틸과 C4의 에틸. 이름에서는 알파벳 순으로 나열합니다.", facts: () => [['methyl', 'C2'], ['ethyl', 'C4']] },
  front: { text: "뷰테인의 앞쪽 탄소(C2): 세 결합이 투영의 중심에서 만납니다. 그 메틸기는 파랑입니다.", facts: () => [['substituents', "CH₃, H, H"]] },
  back: { text: "원 뒤에 가려진 뒤쪽 탄소(C3): 결합이 원의 가장자리에서 나옵니다. 빨간 메틸을 데리고 회전합니다.", facts: s => { const p = M.phiAt(M.tOf(s, 'newman')); return [['φ', `${p.toFixed(0)}°`], ['conformation', M.confName(p)]]; } },
  curve: { text: "φ에 따른 에너지: anti(180°)와 gauche(60°, 300°)에서 극소, 결합이 가려지는 곳에서 극대.", facts: () => [['anti', `${B.anti}`], ['gauche', `${B.gauche} kJ/mol`], ["CH₃/H 가려짐", `${B.eclH} kJ/mol`], ["CH₃/CH₃ 가려짐", `${B.eclMe} kJ/mol`]] },
  now: { text: "곡선 위의 현재 형태.", facts: s => { const p = M.phiAt(M.tOf(s, 'newman')); return [['φ', `${p.toFixed(0)}°`], ['E', `${M.butaneE(p).toFixed(1)} kJ/mol`]]; } },
  strain: { text: "각 고리의 변형 에너지: CH₂ 수가 같은 변형 없는 사슬에 비해 더 나오는 연소열.", facts: () => M.RINGS.map(r => [r.name, `${kj(r.kcal)} kJ/mol`]) },
  ...Object.fromEntries(M.RINGS.map(r => [r.key, { text: `${r.name[0].toUpperCase() + r.name.slice(1)}, (CH₂)${String.fromCharCode(0x2080 + r.n)}.`, facts: () => [["평면 고리의 각", `${M.planarAngle(r.n)}°`], ['strain', `${kj(r.kcal)} kJ/mol`]] }])),
  ring: { text: "의자형 사이클로헥세인: 탄소 세 개는 위, 세 개는 아래로 번갈아 놓임. 모든 C–C 결합이 엇갈림.", facts: s => [['now', M.flipU(M.tOf(s, 'chair')) < 0.5 ? "첫 번째 의자형" : "뒤집힌 의자형"]] },
  axial: { text: "처음에 축 방향인 수소 여섯 개: 위로 셋, 아래로 셋이 번갈아 놓임. 뒤집힌 뒤에는 적도 방향이 되지만 같은 면에 남습니다.", facts: () => [['count', '6'], ['direction', "고리의 축과 나란함"]] },
  equatorial: { text: "처음에 적도 방향인 여섯 개: 가장자리를 따라 바깥으로 향함. 뒤집히면 축 방향이 됩니다.", facts: () => [['count', '6']] },
  mecy: { text: "두 의자형 사이를 뒤집히는 메틸사이클로헥세인: 메틸이 적도 방향, 그다음 메틸이 축 방향.", facts: () => [["ΔG (A값)", `${kj(M.AVAL.Me)} kJ/mol`], ["25 °C에서의 K", `${me.K.toFixed(0)}`], ['equatorial', `${(100 * me.eq).toFixed(0)}%`]] },
  diaxial: { text: "메틸이 축 방향이면 같은 면의 C3와 C5에 있는 축 방향 수소가 메틸에 밀립니다. gauche 뷰테인과 같은 상호작용이 두 개입니다.", facts: () => [['interactions', `${M.DIAXIAL}`], ["각각 약", `${B.gauche} kJ/mol`]] },
};
