// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const D = k => M.DIRECT.find(d => d.key === k);

export const PAGES = [
  {
    kicker: "8장", title: "공액 화합물과 방향족 화합물", sub: "벤젠과 그 반응",
    body: `
      <p class="lede">p 오비탈이 사슬을 따라, 또는 고리를 따라 나란히 놓이면 그 π 전자가 모든 오비탈에 걸쳐 퍼집니다. 이렇게 퍼지는 것을 <b>콘주게이션</b>이라 하며, 에너지를 낮춥니다. 벤젠에서 가장 멀리 나아갑니다. 닫힌 고리에 p 오비탈 여섯 개가 있고 π 전자 여섯 개를 똑같이 나눠 가집니다.</p>
      <p>그림은 벤젠의 p 오비탈 여섯 개와 그것이 만드는 π 구름, 곧 평평한 육각형의 위와 아래에 있는 전자 밀도의 고리를 보여 줍니다. 여섯 개의 C–C 결합은 모두 길이가 140 pm으로 같으며, 단일 결합과 이중 결합의 중간입니다.</p>
      <p>이 단원에서는 콘주게이션 다이엔과 딜스–알더 반응, 벤젠이 유난히 안정한 이유, 어떤 고리가 방향족인지 알려 주는 규칙, 그리고 벤젠이 첨가가 아니라 고리를 유지한 채 치환으로 반응하는 방식을 다룹니다.</p>`,
    cam: { target: [ST.benzene, -0.2, 0], az: 0, el: 6, dist: 22 }, lit: 'pi', look: {}, scene: 'benzene',
    fig: "벤젠의 π 계",
  },
  {
    kicker: '8.1', title: "콘주게이션 다이엔", sub: "그리고 딜스–알더 반응",
    body: `
      <p class="lede">1,3-뷰타다이엔에서는 두 C=C 결합이 단일 결합 하나로 떨어져 있어서 네 p 오비탈이 모두 겹칩니다. 이 다이엔은 고립된 이중 결합 두 개보다 안정하며, 하나의 단위로 반응합니다.</p>
      <p><b>HBr 첨가</b>는 알릴 양이온을 만들고, 그 +가 두 탄소에 나뉘어 있으므로 브로민화 이온이 어느 쪽에든 결합할 수 있습니다. <b>1,2-첨가</b>와 <b>1,4-첨가</b>입니다. 낮은 온도에서는 1,2 생성물이 더 빨리 생기고(속도론적 조절), 온도가 높으면 첨가가 되돌려져 더 많이 치환된 C=C를 가진 더 안정한 1,4 생성물이 쌓입니다(열역학적 조절).</p>
      <p><b>딜스–알더 반응</b>은 다이엔과 알켄(<b>친다이엔체</b>)을 한 단계에 사이클로헥센으로 이어 줍니다. π 결합 세 개가 새로운 σ 결합 두 개와 새로운 π 결합 한 개가 됩니다.</p>
      <ul>
        <li>다이엔은 그림처럼 양 끝이 같은 쪽에 있는 <b>s-cis</b>여야 합니다.</li>
        <li>C=O나 C≡N을 가진, 전자가 부족한 친다이엔체와 가장 빠르게 반응합니다.</li>
        <li>두 새 결합이 각 반응물의 한쪽 면에서 만들어지므로, 친다이엔체에서 cis였던 기는 고리에서도 cis로 남습니다.</li>
      </ul>`,
    cam: { target: [ST.da, 0.4, 0], az: 0, el: 10, dist: 22 }, lit: 'dienes', look: {}, scene: 'da',
    fig: "딜스–알더 반응",
  },
  {
    kicker: '8.2', title: "벤젠의 안정성", sub: "이중 결합 세 개 이상으로",
    body: `
      <p class="lede">사이클로헥센을 수소화해 사이클로헥세인으로 만들면 ${M.HH.cyclohexene} kJ/mol이 방출됩니다. 벤젠이 1,3,5-사이클로헥사트라이엔, 곧 고립된 C=C 세 개라면 그 세 배인 ${M.expected()} kJ/mol이 방출될 것입니다.</p>
      <p>실제로는 ${M.HH.benzene} kJ/mol만 방출됩니다. 벤젠은 예상보다 ${M.resonance()} kJ/mol 낮은 데서 출발합니다(빨간 간격). 이것이 <b>공명 에너지</b>, 곧 방향족 안정화입니다.</p>
      <div class="eq">${tex(String.raw`3 \times ${M.HH.cyclohexene} - ${M.HH.benzene} = ${M.resonance()}\ \text{kJ/mol}`)}</div>
      <p>두 켁쿨레 구조는 두 분자가 오락가락하는 것이 아닙니다. 실제 벤젠은 하나의 구조이며, π 전자가 고리 전체에 고르게 퍼져 있습니다.</p>
      <p>이 안정성은 화학적 성질에서도 드러납니다. 브로민은 알켄에는 곧바로 첨가되지만 벤젠은 촉매가 없으면 건드리지 않으며, 촉매가 있어도 첨가가 아니라 H를 치환합니다. 첨가하면 방향족 고리가 깨지기 때문입니다.</p>`,
    cam: { target: [ST.stab, 0.2, 0], az: 0, el: 6, dist: 42 }, lit: 'gap', look: {}, scene: 'stab',
    fig: "수소화 열",
  },
  {
    kicker: '8.3', title: "방향족성: 휘켈 규칙", sub: "4n + 2개의 π 전자",
    body: `
      <p class="lede">고리가 <b>방향족</b>이려면 고리형이고, 평평하며, 고리 전체에 걸쳐 콘주게이션되어 있고(고리 원자마다 p 오비탈이 하나씩), 다음을 가져야 합니다.</p>
      <div class="eq">${tex(String.raw`4n + 2 \ \pi\ \text{electrons}`)}</div>
      <p>여기서 <i>n</i> = 0, 1, 2…인 정수이므로 π 전자는 2, 6, 10, 14…개입니다. π 전자가 4<i>n</i>개(4, 8…)인 평평한 고리는 <b>반방향족</b>이며 열린 사슬보다도 불안정합니다.</p>
      <p><b>이유.</b> 프로스트 원이 π 에너지 준위를 알려 줍니다. 고리를 한 꼭짓점이 아래로 가게 하여 원 안에 다각형으로 그리면, 각 꼭짓점이 하나의 준위입니다. 가운데 선 아래는 결합성, 위는 반결합성입니다. 6원 고리인 벤젠에는 낮은 준위 하나와 짝을 이룬 준위 둘이 있고, 전자 여섯 개가 이를 정확히 채웁니다. 사이클로뷰타다이엔의 전자 네 개는 비결합성인 한 쌍의 준위에서 두 개가 짝을 짓지 못합니다.</p>
      <p><b>이온과 헤테로고리도 해당됩니다.</b> 사이클로펜타다이엔일 음이온은 π 전자가 6개여서 방향족이며, 그래서 사이클로펜타다이엔이 유난히 산성입니다(pKa 약 16). 피리딘에서는 N의 비공유 전자쌍이 고리 바깥을 향하고 있어 세지 않으며, 피롤에서는 N의 비공유 전자쌍이 여섯 개의 일부입니다.</p>`,
    cam: { target: [ST.huckel, 0.3, 0], az: 0, el: 6, dist: 36 }, lit: 'electrons', look: {}, scene: 'huckel',
    fig: "고리들과 그 프로스트 원",
  },
  {
    kicker: '8.4', title: "친전자성 방향족 치환", sub: "첨가한 뒤, H를 돌려준다",
    body: `
      <p class="lede">벤젠의 π 전자는 강한 친전자체 E<sup>+</sup>를 공격합니다. 고리는 잠시 방향족성을 잃었다가 H<sup>+</sup>를 내놓고 되찾습니다. 결과적으로 E가 H를 대신합니다.</p>
      <ol>
        <li><b>공격</b>(느림): π 전자쌍이 E<sup>+</sup>와 결합합니다. 그 탄소는 sp³가 되고 +는 나머지 다섯 탄소에 나뉩니다. 이것이 <b>σ 착물</b>(아레늄 이온)입니다.</li>
        <li><b>H<sup>+</sup> 잃음</b>(빠름): 염기가 sp³ 탄소에서 H를 떼어 내면 방향족 고리가 돌아옵니다.</li>
      </ol>
      <p>친전자체는 시약에서 만들어집니다.</p>
      <ul>
        <li><b>나이트로화</b>: HNO<sub>3</sub> + H<sub>2</sub>SO<sub>4</sub> → NO<sub>2</sub><sup>+</sup>.</li>
        <li><b>할로젠화</b>: FeBr<sub>3</sub>와 Br<sub>2</sub>, 또는 FeCl<sub>3</sub>와 Cl<sub>2</sub>.</li>
        <li><b>설폰화</b>: H<sub>2</sub>SO<sub>4</sub> 속의 SO<sub>3</sub>.</li>
        <li><b>프리델–크래프츠 알킬화</b>(RCl, AlCl<sub>3</sub>): 탄소 양이온이 자리 옮김을 할 수 있고, 벤젠보다 반응성이 큰 생성물이 다시 반응할 수 있습니다.</li>
        <li><b>프리델–크래프츠 아실화</b>(RCOCl, AlCl<sub>3</sub>): 아실륨 이온을 거치며 자리 옮김이 없습니다. 만들어진 케톤이 고리를 비활성화하므로 한 번에서 멈춥니다.</li>
      </ul>`,
    cam: { target: [ST.eas, 0.2, 0], az: 0, el: 6, dist: 22 }, lit: 'sigma', look: {}, scene: 'eas',
    fig: "σ 착물을 거치는 나이트로화",
  },
  {
    kicker: '8.5', title: "치환기 효과", sub: "더 빠르게 또는 더 느리게, 그리고 어디로",
    body: `
      <p class="lede">고리에 이미 붙어 있는 기는 두 가지를 바꿉니다. 고리가 얼마나 빨리 반응하는지, 그리고 새 기가 어디로 가는지입니다.</p>
      <p><b>활성화, 오르쏘/파라 지향</b>: 비공유 전자쌍(–OH, –NH<sub>2</sub>, –OR)이나 유발 효과(알킬)로 고리에 전자를 주는 기. 오르쏘나 파라 공격에서는 σ 착물의 공명 구조 하나가 + 를 그 기 바로 옆에 놓아 안정화됩니다. 페놀의 나이트로화: 오르쏘 ${D('phenol').o}%, 파라 ${D('phenol').p}%. 톨루엔: 오르쏘 ${D('toluene').o}%, 메타 ${D('toluene').m}%, 파라 ${D('toluene').p}%.</p>
      <p><b>비활성화, 메타 지향</b>: 전자를 끌어당기는 기(–NO<sub>2</sub>, –CHO, –COR, –CN, –CO<sub>2</sub>H, –SO<sub>3</sub>H). 오르쏘나 파라 공격이면 +가 이미 전자가 부족한 기 옆에 놓이게 되므로, 메타가 남는 선택이 됩니다. 나이트로벤젠: 메타 ${D('nitrobenzene').m}%.</p>
      <p><b>할로젠</b>은 예외입니다. 유발 효과로 전자를 끌어당겨 비활성화하지만, 비공유 전자쌍은 여전히 오르쏘/파라 쪽으로 이끕니다. 클로로벤젠: 오르쏘 ${D('chlorobenzene').o}%, 파라 ${D('chlorobenzene').p}%.</p>
      <p>합성을 계획할 때는 순서가 중요합니다. m-브로모나이트로벤젠을 만들려면 먼저 나이트로화하고 그다음에 브로민화합니다.</p>`,
    cam: { target: [ST.direct, 0.2, 0], az: 0, el: 6, dist: 36 }, lit: 'split', look: {}, scene: 'direct',
    fig: "나이트로화가 가는 곳",
  },
];

export const PLATES = {
  ring: { text: "벤젠: sp² 탄소 여섯 개가 각각 H 하나를 달고 평평한 육각형을 이룸.", facts: () => [['C–C', "여섯 개 모두 140 pm"], ["π 전자", '6']] },
  porb: { text: "탄소마다 하나씩, 여섯 개의 p 오비탈이 모두 나란함.", facts: () => [] },
  pi: { text: "π 구름: 여섯 개의 전자가 평면 위와 아래의 밀도 고리에 있음.", facts: () => [] },
  dienes: { text: "1,3-뷰타다이엔(양 끝은 빨강)과 에틸렌(파랑)이 닫혀 사이클로헥센이 됨.", facts: s => [['now', M.DA.states[Math.round(M.daAt(M.tOf(s, 'da')).u)]], ["새 σ 결합", '2']] },
  heats: { text: "각각이 H₂를 첨가해 사이클로헥세인이 될 때 방출되는 열, 그리고 고립된 C=C 세 개라면 나올 열.", facts: () => M.STAB.map(b => [b.name, `${b.dH} kJ/mol`]) },
  benzenebar: { text: `벤젠의 수소화 열: ${M.HH.benzene} kJ/mol.`, facts: () => [['expected', `${M.expected()} kJ/mol`]] },
  gap: { text: "예상한 열과 측정한 열 사이의 간격: 벤젠의 방향족 안정화.", facts: () => [["공명 에너지", `${M.resonance()} kJ/mol`]] },
  m0: { text: "사이클로헥센: C=C 하나.", facts: () => [['ΔH', `${M.HH.cyclohexene} kJ/mol`]] },
  m1: { text: "1,3-사이클로헥사다이엔: 콘주게이션된 C=C 두 개.", facts: () => [['ΔH', `${M.HH.diene} kJ/mol`]] },
  m3: { text: "벤젠.", facts: () => [['ΔH', `${M.HH.benzene} kJ/mol`]] },
  hring: { text: "벤젠: p 오비탈 여섯 개, π 전자 여섯 개. 방향족.", facts: () => [["4n + 2", "n = 1"]] },
  cyclobutadiene: { text: "사이클로뷰타다이엔: π 전자 네 개. 반방향족이며 너무 불안정해서 보존할 수 없음.", facts: () => [["π 전자", '4']] },
  cp: { text: "사이클로펜타다이엔일 음이온: p 오비탈 다섯 개, π 전자 여섯 개. 방향족.", facts: () => [["π 전자", '6']] },
  pyridine: { text: "피리딘: 벤젠에서 CH 하나가 N으로 바뀐 것. 비공유 전자쌍은 고리의 평면 안에 있어 π 계 밖에 있음.", facts: () => [["π 전자", '6']] },
  pyrrole: { text: "피롤: N의 비공유 전자쌍이 여섯 개의 π 전자의 일부임.", facts: () => [["π 전자", '6']] },
  frost: { text: "프로스트 원: 고리를 한 꼭짓점이 아래로 가게 원 안에 그린 것. 각 꼭짓점이 하나의 π 에너지 준위.", facts: () => [] },
  electrons: { text: "그 준위에 들어간 π 전자. 준위마다 두 개씩, 낮은 것부터.", facts: s => { const r = M.RINGS[M.hkAt(M.tOf(s, 'huckel')).i]; return [['ring', r.name], ["π 전자", `${r.pi}`], ['verdict', M.huckel(r.pi)]]; } },
  arene: { text: "벤젠과 나이트로늄 이온(N은 빨강). 떠나는 H는 파랑.", facts: s => [['now', M.EAS.states[Math.round(M.easAt(M.tOf(s, 'eas')).u)]]] },
  sigma: { text: "σ 착물: +가 다섯 탄소(빨강)에 퍼져 있고, 여섯 번째 탄소는 sp³로 H와 NO₂를 모두 가짐.", facts: () => [['aromatic', "아니요, 잠시 동안"], ['step', 'slow']] },
  ...Object.fromEntries(M.DIRECT.map(d => [d.key === 'nitrobenzene' ? 'nitro' : d.key, { text: `${d.name[0].toUpperCase() + d.name.slice(1)}: ${d.kind}. NO₂가 주로 가는 고리 탄소는 빨강.`, facts: () => [['ortho', `${d.o}%`], ['meta', `${d.m}%`], ['para', `${d.p}%`]] }])),
  split: { text: "각 나이트로화 생성물의 비율, OpenStax Table 16.1에서.", facts: s => { const d = M.DIRECT[M.drAt(M.tOf(s, 'direct')).i]; return [['compound', d.name], ["오르쏘 / 메타 / 파라", `${d.o} / ${d.m} / ${d.p}`]]; } },
};
