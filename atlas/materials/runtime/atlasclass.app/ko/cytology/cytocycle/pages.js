// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "6단원", title: "세포 주기, 세포 사멸, 암", sub: "사이클린, 체크포인트, 유사분열, 세포자살",
    body: `
      <p class="lede">성인은 매초 수백만 개의 새 세포를 만들고 그만큼을 잃습니다. 둘 다 엄격하게 조절되며, 암은 세포를 만드는 조절이 무너질 때 일어나는 일입니다.</p>
      <p>이 장은 분열 한 주기를 따라갑니다. 그 단계, 이를 움직이는 사이클린–Cdk 엔진, 이를 멈출 수 있는 체크포인트, 그리고 유사분열 자체를 살펴봅니다. 이어서 세포가 일부러 스스로 죽는 방식과, 주기의 제동을 푸는 변이가 쌓여 암이 되는 과정을 다룹니다.</p>`,
    cam: { target: [ST.clock, 0, 0], az: -8, el: 6, dist: 30 }, lit: 'cycle', look: {}, scene: 'clock',
    fig: "시계로 본 세포 주기",
  },
  {
    kicker: '6.1', title: "세포 주기의 단계", sub: "G1, S, G2, M",
    body: `
      <p class="lede">분열하는 세포에는 두 가지 일이 있습니다. DNA를 정확히 한 번만 복제하고, 그 복사본을 똑같이 나누는 것입니다. 이 일들은 사이에 간격을 두고 서로 다른 단계에서 일어납니다.</p>
      <table class="data">
        <tr><th>단계</th><th>시간 (배양한 사람 세포의 전형적인 값)</th><th>일어나는 일</th></tr>
        <tr><td>G1</td><td>${M.PHASES[0][1]}</td><td>성장, 분열 결정</td></tr>
        <tr><td>S</td><td>${M.PHASES[1][1]}</td><td>DNA 복제</td></tr>
        <tr><td>G2</td><td>${M.PHASES[2][1]}</td><td>성장, 복사본 점검</td></tr>
        <tr><td>M</td><td>${M.PHASES[3][1]}</td><td>유사분열과 세포질 분열</td></tr>
      </table>
      <p>G1, S, G2를 합쳐 <b>간기</b>라고 하며, 전체 ${M.HOURS}시간 중 ${M.HOURS - M.PHASES[3][1]}시간입니다. 그림은 반수체 양 C를 단위로 세포당 DNA를 그립니다. G1에서 2C, S 동안 증가, G2와 M에서 4C, 딸세포에서 각각 다시 2C가 됩니다. 유세포 분석은 DNA에 결합하는 염료로 바로 이것을 세포 하나하나에서 측정합니다.</p>
      <p>증식하는 집단에서 어떤 단계에 있는 세포의 비율은 대략 그 단계가 주기에서 차지하는 몫과 같습니다. M기에 있는 비율인 <b>유사분열 지수</b>는 약</p>
      <div class="eq">${tex(String.raw`\frac{${M.PHASES[3][1]}\ \text{h}}{${M.HOURS}\ \text{h}} \approx ${f(M.MITOTIC_INDEX * 100)}\%`)}</div>
      <p>분열을 멈춘 세포는 G1에서 빠져나와 휴지 상태인 <b>G0</b>로 들어갑니다. 신경 세포와 심장 근육 세포는 영구히, 간세포는 간이 손상될 때까지 그 상태에 있습니다. 초기 배아는 간격기를 건너뛰고 한 시간도 안 되는 주기로 분열합니다.</p>`,
    cam: { target: [ST.clock, 0, 0], az: 0, el: 3, dist: 30 }, lit: 'dna', look: {}, scene: 'clock',
    fig: "단계와 세포당 DNA",
  },
  {
    kicker: '6.2', title: "사이클린과 Cdk", sub: "세포 주기의 엔진",
    body: `
      <p class="lede">세포 주기는 <b>사이클린 의존성 인산화 효소</b>(Cdk), 즉 표적 단백질을 인산화하는 효소가 이끕니다. Cdk는 늘 있지만 혼자서는 비활성이고, <b>사이클린</b>과 결합해야만 작동하며, 사이클린은 늘었다 줄었다 합니다.</p>
      <table class="data">
        <tr><th>사이클린</th><th>짝</th><th>유발하는 것</th></tr>
        <tr><td>G1/S 사이클린 (사이클린 E)</td><td>Cdk2</td><td>분열 결정, S기의 시작</td></tr>
        <tr><td>S 사이클린 (사이클린 A)</td><td>Cdk2, Cdk1</td><td>DNA 복제 (한 번만)</td></tr>
        <tr><td>M 사이클린 (사이클린 B)</td><td>Cdk1</td><td>유사분열: 응축, 핵막 붕괴, 방추체</td></tr>
      </table>
      <p>각 사이클린은 만들어져 쌓이다가 유비퀴틴화와 프로테아솜에 의해 갑자기 분해됩니다. M 사이클린의 분해가 가장 급격합니다. <b>후기 촉진 복합체</b>(APC/C)가 중기 끝에 이것에 표지를 붙이면 Cdk1 활성이 무너지고 세포는 유사분열을 벗어납니다. 사이클린이 사라졌으므로 거꾸로 되돌릴 수 없습니다.</p>
      <p>Cdk 활성은 인산기로도 조절됩니다. 활성화 인산화 효소(CAK)가 인산기 하나를 붙이고, Wee1은 억제하는 인산기를 붙이며 Cdc25가 이를 제거합니다. 활성 Cdk1이 Cdc25를 활성화하고 Wee1을 억제하기 때문에 M-Cdk는 스위치처럼 한꺼번에 켜집니다. p21과 p27 같은 억제 단백질은 사이클린–Cdk에 결합해 이를 막습니다.</p>
      <p>릴런드 하트웰(효모 <i>cdc</i> 유전자), 폴 너스(Cdk1, 분열 효모의 cdc2), 팀 헌트(성게 알에서 늘었다 사라지는 모습이 관찰된 사이클린)가 2001년 노벨 생리의학상을 함께 받았습니다.</p>`,
    cam: { target: [ST.cyclin, 0, 0], az: 0, el: 3, dist: 30 }, lit: 'cycB', look: {}, scene: 'cyclin',
    fig: "한 주기 동안의 사이클린 수준",
  },
  {
    kicker: '6.3', title: "유사분열과 체크포인트", sub: "정확하게 나누기",
    body: `
      <p class="lede">유사분열은 모든 염색체의 두 복사본을 갈라놓습니다. 세포는 되돌릴 수 없는 단계마다 먼저 점검하고, 문제가 있으면 기다립니다.</p>
      <table class="data">
        <tr><th>단계</th><th>일어나는 일</th></tr>
        <tr><td>전기</td><td>염색체가 응축하고, 두 중심체가 멀어지며 방추체를 키운다</td></tr>
        <tr><td>전중기</td><td>핵막이 붕괴하고, 미세소관이 동원체를 붙잡는다</td></tr>
        <tr><td>중기</td><td>모든 자매 염색분체 쌍이 양극에서 당겨져 가운데에 줄을 선다</td></tr>
        <tr><td>후기</td><td>코헤신이 잘리고, 자매 염색분체가 반대 극으로 이동한다</td></tr>
        <tr><td>말기, 세포질 분열</td><td>핵이 다시 만들어지고, 액틴–미오신 고리가 세포를 둘로 조인다</td></tr>
      </table>
      <p>가장 중요한 <b>체크포인트</b>는 세 가지입니다.</p>
      <table class="data">
        <tr><th>체크포인트</th><th>묻는 것</th><th>주기를 멈추는 방법</th></tr>
        <tr><td>G1 (Start, 제한점)</td><td>성장 신호가 있는가? DNA가 온전한가?</td><td>Rb가 E2F를 붙잡아 S기 유전자를 꺼 두다가 G1-Cdk가 Rb를 인산화하면 풀린다</td></tr>
        <tr><td>G2/M과 G1</td><td>DNA가 손상되었는가?</td><td>p53이 안정화되어 p21을 만들고, 이것이 사이클린–Cdk를 막는다</td></tr>
        <tr><td>방추체 조립</td><td>모든 동원체가 붙었는가?</td><td>붙지 않은 동원체의 Mad2가 APC/C를 억제한다</td></tr>
      </table>
      <p>그림에서는 한 쌍이 늦게 붙잡힙니다. 그 두 번째 동원체가 붙을 때까지 방추체 체크포인트가 APC/C를 꺼 두므로 코헤신은 그대로이고 자매 염색분체는 하나도 갈라지지 않습니다. 붙지 않은 동원체 하나만으로도 충분합니다. 모두 붙으면 APC/C가 시큐린을 분해하고, 풀려난 <b>세퍼레이스</b>가 코헤신을 자르며, 모든 쌍에서 동시에 후기가 시작됩니다.</p>
      <p>체크포인트가 실패하면 딸세포가 잘못된 수의 염색체를 받게 되며(비정배수성), 이는 암세포에서 흔합니다.</p>`,
    cam: { target: [ST.spindle, 0, 0], az: -8, el: 6, dist: 30 }, lit: 'chromosomes', look: {}, scene: 'spindle',
    fig: "유사분열은 마지막 염색체를 기다린다",
  },
  {
    kicker: '6.4', title: "세포 예정사(아폽토시스)", sub: "예정된 세포 죽음",
    body: `
      <p class="lede">세포는 일부러, 깔끔하게 죽기도 합니다. <b>세포자살</b>(아폽토시스)에서는 세포가 쪼그라들고, 염색질이 응축되고, DNA가 조각으로 잘리며, 막으로 싸인 조각들로 쪼개지고, 이 조각들은 내용물이 새어 나오기 전에 먹혀 버립니다. 손상된 세포가 부풀어 터지는 <b>괴사</b>와 달리 염증이 없습니다.</p>
      <p>성인은 이런 방식으로 하루에 약 ${M.APO.perDay}개의 세포를 잃는 것으로 추정됩니다. 발달 과정에서 세포자살은 주걱 모양의 손에서 손가락을 깎아 내고, 처음 만들어진 뉴런 대부분을 없앱니다. 예쁜꼬마선충(<i>C. elegans</i>)의 자웅동체에서는 만들어진 체세포 ${big(M.APO.worm.made)}개 중 정확히 ${M.APO.worm.die}개가 죽어 ${M.WORM_LEFT}개가 남습니다. 시드니 브레너, 로버트 호비츠, 존 설스턴은 이를 추적하고 관련 유전자를 찾은 공로로 2002년 노벨상을 함께 받았습니다.</p>
      <p>실행자는 <b>카스파제</b>로, 비활성 프로카스파제로 만들어지는 단백질 분해 효소입니다. 개시 카스파제가 실행 카스파제(카스파제-3, -7)를 활성화하고, 실행 카스파제는 수백 가지 단백질을 자릅니다. 핵 라미나를 잘라 핵이 무너지게 하고, DNA 분해 효소의 억제제를 잘라 그 효소를 풀어 줍니다. 활성 카스파제 하나가 더 많은 카스파제를 활성화하므로, 일단 결정되면 빠르고 완전하게 진행됩니다.</p>
      <table class="data">
        <tr><th>경로</th><th>유발 요인</th><th>개시자</th></tr>
        <tr><td>내재적</td><td>DNA 손상, 스트레스: Bax와 Bak이 미토콘드리아 외막을 열고, 사이토크롬 c가 Apaf1과 함께 아폽토솜을 만든다</td><td>카스파제-9</td></tr>
        <tr><td>외인성</td><td>Fas 리간드 같은 죽음 신호가 표면의 죽음 수용체에 결합한다</td><td>카스파제-8</td></tr>
      </table>
      <p>림프종에서 처음 발견된 이런 유전자인 Bcl-2는 Bax와 Bak을 막아 손상된 세포를 살려 둡니다. 죽어 가는 세포는 <b>포스파티딜세린</b>을 바깥쪽 층으로 뒤집어 내놓으며, 이는 대식세포에게 보내는 “먹어라” 신호입니다.</p>`,
    cam: { target: [ST.apop, 0, 0], az: -8, el: 6, dist: 30 }, lit: 'dyingCell', look: {}, scene: 'apop',
    fig: "깔끔하게 죽는 세포",
  },
  {
    kicker: '6.5', title: "암", sub: "한 세포 계통에 쌓이는 여러 번의 변이",
    body: `
      <p class="lede">암은 분열과 죽음에 대한 조절에서 벗어난 세포의 클론입니다. 변이 하나만으로는 생기지 않습니다. 같은 세포 계통에 여러 변이가 차례로 쌓여야 합니다.</p>
      <p>변이가 생기는 유전자는 두 종류로 나뉩니다. <b>원발암 유전자</b>는 주기를 앞으로 밀어 줍니다(Ras, Myc, 사이클린 D, 성장 인자 수용체). 이것이 과활성이 되는 변이를 일으키면 <b>암 유전자</b>가 되며, 우성 기능 획득으로 작용합니다. <b>종양 억제 유전자</b>는 주기를 막거나 손상을 고칩니다(Rb, p53, BRCA1). 두 복사본이 모두 사라져야 합니다.</p>
      <p>단계의 수는 통계에 나타납니다. 독립적인 변이가 <i>k</i>번 필요하고 각각이 작고 일정한 비율로 일어난다면, 나이 <i>t</i>까지 <i>k</i>번을 모두 겪을 세포의 확률은 <i>t</i><sup><i>k</i></sup>에 비례해 커지므로 새 환자의 발생률은 <i>t</i><sup><i>k</i>−1</sup>에 비례해 커집니다(아미티지와 돌, 1954). 로그–로그 축에서는 기울기가 <i>k</i> − 1인 직선이 됩니다. 흔한 암 중 많은 수가 나이의 5제곱이나 6제곱 정도로 늘어나는데, 마치 5~7번의 변이가 필요한 것처럼 보입니다. <i>k</i> = ${M.HITS.k}일 때 30세에서 60세로 가면:</p>
      <div class="eq">${tex(String.raw`\left(\frac{60}{30}\right)^{${M.HITS.k} - 1} = 2^{${M.HITS.k - 1}} = ${M.RISE_30_60}\ \text{times the rate}`)}</div>
      <p>앨프리드 크누드슨은 1971년 <b>망막모세포종</b>에 같은 추론을 적용했습니다. <i>RB</i> 유전자의 나쁜 복사본 하나를 물려받은 아이들(전체의 약 ${f(M.RB.heritable * 100, 0)}%)은 망막 세포에서 변이가 한 번만 더 일어나면 되므로 어릴 때 종양이 생기며 양쪽 눈에 생기는 경우가 많습니다. 나머지 경우에는 두 번의 변이가 같은 세포에서 일어나야 하므로 종양은 한쪽에만 생기고 더 늦게 나타납니다. 이것이 <b>2-히트 가설</b>이며, 종양 억제 유전자가 세포에서는 열성으로 작용하면서도 가계에서는 우성 위험으로 나타나는 까닭입니다.</p>
      <p>운전자 변이는 하나하나가 그 세포가 이웃보다 더 빨리 자라게 하므로, 종양은 몸속에서 자연 선택으로 진화합니다. 시간이 갈수록 암이 더 다양해지고 치료에 더 강해지는 이유입니다.</p>`,
    cam: { target: [ST.hits, 0, 0], az: 0, el: 3, dist: 30 }, lit: 'sixHits', look: {}, scene: 'hits',
    fig: "나이에 따른 발생률",
  },
];

export const PLATES = {
  cycle: { text: "배양한 사람 세포의 한 주기를 24시간 시계로 그린 것으로, 시침이 1초에 1시간씩 움직입니다.", facts: s => { const h = M.hourAt(s.c); return [['hour', f(h)], ['phase', M.phaseAtHour(h)]]; } },
  dna: { text: "세포당 DNA: G1에서 2C, S 동안 두 배로 늘어 분열할 때까지 4C.", facts: s => [["현재 DNA", `${f(M.dnaAt(M.hourAt(s.c)), 2)} C`], ["유사분열 지수", `${f(M.MITOTIC_INDEX * 100)}%`]] },
  cycE: { text: "G1/S 사이클린은 G1 끝에 늘어나 세포가 분열하기로 결정하게 하고, S기 초에 사라집니다.", facts: s => [["현재 준위", f(M.CYCLINS[0].at(M.hourAt(s.c)), 2)]] },
  cycA: { text: "S 사이클린은 S기 시작에 늘어나 G2까지 남아 있으며, 복제를 시작하고 반복되지 않게 막습니다.", facts: s => [["현재 준위", f(M.CYCLINS[1].at(M.hourAt(s.c)), 2)]] },
  cycB: { text: "M 사이클린은 S기와 G2 동안 쌓여 유사분열을 일으키고, 후기에 APC/C가 이를 분해합니다.", facts: s => [["현재 준위", f(M.CYCLINS[2].at(M.hourAt(s.c)), 2)]] },
  nowLine: { text: "주기의 시간을 따라 쓸고 지나가는 선.", facts: s => [['hour', f(M.hourAt(s.c))], ['phase', M.phaseAtHour(M.hourAt(s.c))]] },
  mcell: { text: "세포는 후기에 길어지고, 액틴과 미오신 II로 된 수축 고리가 이를 둘로 조입니다.", facts: s => [['stage', M.mitStep(s.c)]] },
  poles: { text: "중심체가 각각 만들어 내는 두 방추체 극.", facts: () => [['centrosomes', "2개, S기에 복제됨"]] },
  chromosomes: { text: "코헤신으로 붙들린 자매 염색분체 쌍(빨강과 파랑)이 줄을 서고 나서 갈라집니다.", facts: s => [['stage', M.mitStep(s.c)], ["표시된 쌍", `${M.MIT.pairs}`]] },
  fibers: { text: "반대쪽 극에서 온 미세소관이 두 자매의 동원체에 붙습니다. 장력이 생기면 제대로 붙었다는 뜻입니다.", facts: () => [["붙는 시점", 'kinetochores']] },
  checkpoint: { text: "검은 점은 붙지 않은 동원체로, APC/C를 막는 Mad2 신호를 만듭니다.", facts: s => [['anaphase', M.mitStage(s.c) >= 4 ? 'started' : 'held']] },
  dyingCell: { text: "세포는 쪼그라들고 거품처럼 부풀다가 세포자살체로 쪼개지며, 그동안 막은 온전합니다.", facts: s => [['step', M.apoStep(s.c)]] },
  mitoApo: { text: "미토콘드리아: 내재적 경로에서 Bax와 Bak이 외막에 구멍을 냅니다.", facts: () => [["막는 것:", 'Bcl-2']] },
  cytc: { text: "사이토크롬 c(파랑)는 평소 복합체 III과 IV 사이에서 전자를 나르지만, 세포질에서는 죽음을 일으킵니다.", facts: () => [['builds', "Apaf1과 함께 만든 아폽토솜"], ['activates', 'caspase-9']] },
  macrophage: { text: "대식세포가 조각 위의 포스파티딜세린을 알아보고 삼킵니다.", facts: () => [['signal', "포스파티딜세린이 바깥쪽에 있음"]] },
  sixHits: { text: "변이가 여섯 번 필요하면 발생률은 나이의 5제곱으로 늘어납니다. 로그–로그 축에서 기울기 5.", facts: s => { const a = M.ageAt(s.c); return [['age', `${Math.round(a)}`], ["발생률과 50세 비교", `${f(M.incidence(a), 2)} ×`]]; } },
  twoHits: { text: "변이가 한 번만 더 필요하면(하나는 물려받음) 발생률은 훨씬 완만하게 늘어납니다. 두 번 필요한 경우 기울기 1.", facts: () => [['example', "유전성 망막모세포종"]] },
  hitCell: { text: "세월이 흐르면서 운전자 변이를 모으는 한 세포 계통.", facts: s => [["지금까지의 변이", `${Math.min(M.HITS.k, Math.floor(M.HITS.k * M.phase(s.c, M.HITS.run) * 1.05))} of ${M.HITS.k}`]] },
};
