// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, LIVE } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const G = M.GLY;
// worked examples: histidine and aspartate side chains at the pH of blood
const His = M.AMINO.find(a => a[0] === 'His'), Asp = M.AMINO.find(a => a[0] === 'Asp');
const hisRatio = 10 ** (M.PH_CELL - His[3]), hisProt = 100 / (1 + hisRatio);
const aspRatio = 10 ** (M.PH_CELL - Asp[3]);
const mass300 = 300 * M.RESIDUE / 1000;
const levY = 10 ** (M.levYears - Math.floor(M.levYears));
const byClass = k => M.AMINO.filter(a => a[2] === k);
const sci = (m, e) => `${m.toFixed(1)} × 10<sup>${e}</sup>`;

export const PAGES = [
  {
    kicker: "1장", title: "아미노산과 단백질", sub: "스무 가지 구성 단위, 하나의 접힌 모양",
    body: `
      <p class="lede">모든 생물의 모든 단백질은 똑같은 ${M.STANDARD}가지 아미노산으로 이루어진 사슬입니다. 아미노산이 놓이는 순서가 사슬이 접히는 방식을 정하고, 접힌 모양이 단백질의 기능을 정합니다.</p>
      <p>그림은 두 번째로 단순한 아미노산인 알라닌과 그 거울상입니다. 둘 다 가운데에 <b>α 탄소</b>가 있고, 여기에 서로 다른 네 가지 기가 붙어 있습니다. 아미노기(파란 질소), 카복실기(빨간 산소), 수소, 그리고 곁사슬인 <b>R기</b>(빨간 탄소)입니다. 아미노산마다 다른 부분은 R기뿐입니다.</p>
      <p>이 단원은 아미노산 하나에서 접힌 단백질까지 나아갑니다. 아미노산이 양성자를 얻고 잃는 방식, 스무 가지 곁사슬의 특징, 펩타이드 결합이 아미노산을 단단한 뼈대로 잇는 방식, 그리고 그 뼈대가 나선과 병풍 구조로 감기고 접혀 작동하는 모양이 되는 과정을 다룹니다.</p>
      <p>일반화학을 알고 있다고 가정합니다. 산과 염기, 공유 결합과 비공유 결합, 자유 에너지를 다룹니다.</p>`,
    cam: { target: [ST.aa, 0, 0], az: 0, el: 8, dist: 36 }, lit: null, look: {}, scene: 'aa',
    fig: "알라닌과 그 거울상",
  },
  {
    kicker: '1.1', title: "아미노산", sub: "서로 다른 네 가지 기가 붙은 α 탄소",
    body: `
      <p class="lede">α-아미노산은 같은 탄소, 즉 α 탄소에 아미노기와 카복실기가 붙어 있고, 수소와 R기도 함께 붙어 있습니다.</p>
      <p>서로 다른 네 가지 기가 둘러싸고 있으므로 α 탄소는 <b>카이랄 중심</b>입니다. 이 분자와 거울상은 왼손과 오른손처럼 서로 포갤 수 없습니다. 이 두 형태는 <b>거울상 이성질체</b>이며 <b>L</b>과 <b>D</b>라고 부릅니다. R기가 두 번째 수소인 글리신만 카이랄 중심이 없습니다.</p>
      <p>단백질을 이루는 아미노산은 모두 <b>L</b>형입니다. 리보솜과 아미노산을 tRNA에 붙여 주는 효소는 L형만 알아봅니다. D-아미노산도 세균의 세포벽이나 일부 펩타이드 항생제 같은 자연계에 존재하지만, 다른 효소가 만들어 넣은 것입니다.</p>
      <p>pH 7 근처의 물속에서는 양 끝이 어느 쪽도 중성이 아닙니다. 카복실기는 양성자를 내놓았고(–COO<sup>−</sup>) 아미노기는 양성자를 받았습니다(–NH<sub>3</sub><sup>+</sup>). 두 전하를 모두 가지면서 알짜 전하가 없는 분자를 <b>쌍성 이온</b>이라고 하며, 그림에 그려진 것이 이것입니다.</p>
      <p>단백질 속에서 이어진 아미노산은 <b>잔기</b>라고 부릅니다. 각각을 다음 것과 잇기 위해 물 한 분자가 빠지고 남은 부분입니다. 잔기의 평균 질량은 ${M.RESIDUE} 달톤이므로, 잔기 300개로 된 단백질의 질량은 약 300 × ${M.RESIDUE} = ${mass300} kDa입니다.</p>`,
    cam: { target: [ST.aa, 0, 0], az: 0, el: 10, dist: 32 }, lit: 'lAla', look: {}, scene: 'aa',
    fig: "L과 D: 서로의 거울상",
  },
  {
    kicker: '1.2', title: "산과 염기로서의 아미노산", sub: "pKa, 적정, 등전점",
    body: `
      <p class="lede">아미노산에는 양성자를 내놓을 수 있는 기가 적어도 두 개 있습니다. 어느 기가 양성자를 내놓았는지는 pH에 따라 달라지고, 그것이 분자의 전하를 정합니다.</p>
      <p><b>헨더슨-하셀발흐 식</b>은 pH를 한 기의 두 형태의 비와 연결합니다.</p>
      <div class="eq">${tex(String.raw`\mathrm{pH} = \mathrm{p}K_a + \log\frac{[\mathrm{A^-}]}{[\mathrm{HA}]}`)}</div>
      <p>pH = p<i>K</i><sub>a</sub>일 때 두 형태의 양은 같습니다. pH가 p<i>K</i><sub>a</sub>보다 1 커질 때마다 비는 10배가 됩니다.</p>
      <p>그림은 완전히 양성자화된 상태의 글리신을 염기로 적정하는 모습입니다. 기마다 하나씩 두 개의 평탄 구간이 있습니다. 첫 번째 p<i>K</i><sub>a1</sub> = ${G.pKa1} 근처에서는 카복실기가 양성자를 내놓고, 두 번째 p<i>K</i><sub>a2</sub> = ${G.pKa2} 근처에서는 아미노기가 양성자를 내놓습니다. 각 평탄 구간은 <b>완충</b> 영역입니다. 넣은 염기가 양성자를 떼어 내는 데 쓰이므로 pH가 거의 변하지 않습니다.</p>
      <p>두 구간 사이의 <b>등전점</b>에서는 거의 모든 분자가 알짜 전하가 없는 쌍성 이온입니다. 이온화되는 곁사슬이 없는 아미노산의 pI는 두 p<i>K</i><sub>a</sub>의 평균입니다.</p>
      <div class="eq">${tex(String.raw`\mathrm{pI} = \tfrac{1}{2}(${G.pKa1} + ${G.pKa2}) = ${M.pI.toFixed(2)}`)}</div>
      <p><b>풀이 예제.</b> 히스티딘 곁사슬의 p<i>K</i><sub>a</sub>는 ${His[3].toFixed(2)}입니다. pH ${M.PH_CELL}에서 [A<sup>−</sup>]/[HA] = 10<sup>${f1(M.PH_CELL - His[3])}</sup> = ${f1(hisRatio)}이므로, 히스티딘 곁사슬의 ${f1(hisProt)}%가 양성자를 가지고 있습니다. p<i>K</i><sub>a</sub>가 7 근처이기 때문에 히스티딘은 세포의 pH에서 양성자를 주거나 받을 수 있고, 그래서 많은 효소의 활성 부위에서 발견됩니다. 아스파르트산 곁사슬(p<i>K</i><sub>a</sub> ${Asp[3]})은 탈양성자화된 쪽과 아닌 쪽의 비가 약 ${Math.round(aspRatio).toLocaleString('en-US')} 대 1입니다.</p>`,
    cam: { target: [ST.titr, -0.6, 0], az: 0, el: 4, dist: 44 }, lit: 'curve', look: {}, scene: 'titr',
    fig: "염기로 적정한 글리신",
  },
  {
    kicker: '1.3', title: "스무 가지 곁사슬", sub: "물과 만나는 방식으로 분류",
    body: `
      <p class="lede">R기는 스무 가지 아미노산을 서로 다르게 만드는 부분입니다. R기는 극성, 즉 물과 얼마나 강하게 상호작용하는지에 따라 분류합니다.</p>
      <table class="data">
        <tr><th>분류</th><th>아미노산</th></tr>
        ${M.CLASSES.map(C => `<tr><td>${C.name}</td><td>${byClass(C.k).map(a => `${a[0]} (${a[1]})`).join(', ')}</td></tr>`).join('')}
      </table>
      <ul>
        <li><b>비극성, 지방족</b> 곁사슬은 탄화수소입니다. 접힌 단백질 안쪽에서 물을 피해 서로 모입니다. 글리신은 가장 작고 가장 유연하며, 프롤린의 곁사슬은 자신의 아미노기로 되돌아 고리를 이루어 단단한 꺾임을 만듭니다.</li>
        <li><b>방향족</b> 곁사슬은 고리를 가지고 있습니다. 타이로신과 트립토판은 280 nm의 자외선을 흡수하며, 단백질 농도는 보통 이 성질로 측정합니다.</li>
        <li><b>극성, 전하 없음</b> 곁사슬은 물과 수소 결합을 합니다. 시스테인 두 개가 산화되면 공유 결합인 <b>이황화 결합</b>을 이루어 단백질의 여러 부분을 붙잡아 둡니다.</li>
        <li><b>전하를 띤</b> 곁사슬은 pH 7에서 완전히 이온화되어 있습니다(히스티딘은 일부만). 라이신과 아르지닌은 양전하, 아스파르트산과 글루탐산은 음전하를 띱니다. 이들은 표면에 놓여 이온 결합(<b>염다리</b>)을 만듭니다.</li>
      </ul>
      <p>곁사슬의 p<i>K</i><sub>a</sub>: ${M.AMINO.filter(a => a[3]).map(a => `${a[0]} ${a[3].toFixed(2)}`).join(', ')}.</p>`,
    cam: { target: [ST.side, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'cls0', look: {}, scene: 'side',
    fig: "스무 가지 아미노산을 종류별로",
  },
  {
    kicker: '1.4', title: "펩타이드 결합", sub: "단단하고 평평하며, 잔기마다 두 번 돌 수 있다",
    body: `
      <p class="lede">펩타이드 결합은 한 아미노산의 카복실 탄소와 다음 아미노산의 아미노 질소를 이으며 물 한 분자를 내놓습니다. 공명 때문에 이 결합은 단단합니다.</p>
      <p>질소의 비공유 전자쌍이 카보닐과 공유되므로 C–N 결합은 부분적으로 이중 결합입니다. 길이는 ${M.BOND.CN} Å로, C–N 단일 결합(${M.BOND.single} Å)과 C=N 이중 결합(${M.BOND.double} Å)의 중간입니다. 이 결합은 회전하지 않습니다. 그 주위의 원자 여섯 개, 즉 두 α 탄소, C, O, N, 그리고 N에 붙은 H는 한 평면에 놓이며 이것이 <b>펩타이드 기</b>입니다. 거의 항상 두 α 탄소가 반대편에 오는 <i>트랜스</i> 배열을 이룹니다.</p>
      <p>그래서 뼈대는 α 탄소에서 경첩처럼 이어진 평평한 판들의 사슬입니다. 잔기마다 돌 수 있는 결합은 딱 두 개입니다. N–Cα 결합을 축으로 하는 <b>φ</b>(파이)와 Cα–C 결합을 축으로 하는 <b>ψ</b>(프사이)입니다. 단백질의 뼈대 모양은 (φ, ψ) 쌍의 목록입니다.</p>
      <p>대부분의 쌍은 원자들을 서로 밀어붙이게 됩니다. 허용되는 쌍은 <b>라마찬드란 도표</b>에 그려지며 두 영역에 모입니다. 오른손잡이 α-나선은 (${M.ANGLES.helix[0]}°, ${M.ANGLES.helix[1]}°) 근처, β-병풍 구조는 (${M.ANGLES.sheet[0]}°, ${M.ANGLES.sheet[1]}°) 근처입니다. 그림은 둘 사이를 오갑니다.</p>`,
    cam: { target: [ST.pep, 0, 0], az: 18, el: 14, dist: 30 }, lit: 'plane1', look: {}, scene: 'pep',
    fig: "φ와 ψ로 회전하는 펩타이드 평면",
  },
  {
    kicker: '1.5', title: "나선과 병풍 구조", sub: "뼈대의 수소 결합으로 유지되는 2차 구조",
    body: `
      <p class="lede">2차 구조는 규칙적으로 반복되는 뼈대의 모양이며, 뼈대 자체의 C=O와 N–H 사이의 수소 결합으로 유지됩니다.</p>
      <p><b>α-나선.</b> 뼈대는 한 바퀴에 잔기 ${M.HELIX.perTurn}개로 오른쪽으로 감깁니다. 잔기 하나는 축을 따라 ${M.HELIX.rise} Å씩 올라가므로 한 바퀴는 ${M.HELIX.perTurn} × ${M.HELIX.rise} = ${M.pitch.toFixed(1)} Å입니다. 잔기 <i>n</i>의 C=O는 잔기 <i>n</i> + ${M.HB_GAP}의 N–H와 수소 결합을 하므로, 나선 안의 모든 뼈대 C=O와 N–H가 결합하고, 그 결합은 축과 거의 나란합니다. 곁사슬은 바깥쪽을 향합니다.</p>
      <p><b>β-병풍 구조.</b> 뼈대가 거의 완전히 펴져 잔기당 약 ${M.SHEET.rise} Å의 지그재그를 이룹니다. 두 가닥 이상이 나란히 놓여 서로 수소 결합을 하며, 가닥의 방향이 같으면 <b>평행</b>, 반대이면 <b>역평행</b>입니다(그림은 역평행). 곁사슬은 병풍면의 위와 아래를 번갈아 향합니다.</p>
      <p>어떤 잔기는 어느 한쪽을 선호합니다. 프롤린은 나선을 깹니다(질소에 내줄 H가 없고 고리가 꺾임을 막습니다). 너무 유연한 글리신은 가닥을 잇는 급한 <b>β 회전</b>에 흔합니다.</p>
      <p><b>풀이 예제.</b> 잔기 36개의 나선은 36 / ${M.HELIX.perTurn} = ${36 / M.HELIX.perTurn}바퀴를 돌고 길이는 36 × ${M.HELIX.rise} = ${36 * M.HELIX.rise} Å입니다. 같은 잔기 36개가 β 가닥이면 약 36 × ${M.SHEET.rise} = ${36 * M.SHEET.rise} Å로 늘어납니다.</p>`,
    cam: { target: [ST.helix, 0, 0], az: 0, el: 8, dist: 38 }, lit: 'hbonds', look: {}, scene: 'helix',
    fig: "α-나선과 β-병풍 구조",
  },
  {
    kicker: '1.6', title: "접힘", sub: "3차 구조와 4차 구조, 그리고 그것이 유지되는 이유",
    body: `
      <p class="lede">사슬이 3차 구조로 접히는 것은 접힌 형태의 자유 에너지가 더 낮기 때문입니다. 그 차이는 작으며, 정보는 서열에 들어 있습니다.</p>
      <p><b>3차 구조</b>는 사슬 전체의 3차원 배치이고, <b>4차 구조</b>는 여러 사슬이 맞물리는 방식입니다. 둘 다 대부분 약한 상호작용으로 유지됩니다. <b>소수성 효과</b>(비극성 곁사슬이 안쪽에 묻히며 둘레의 질서 있는 물을 풀어 주어 엔트로피가 증가함), 수소 결합, 염다리, 반데르발스 접촉, 그리고 일부 단백질에서는 이황화 결합입니다.</p>
      <p>접힘은 이러한 상호작용을 얻는 대신 사슬 자체의 엔트로피를 내주며, 둘은 거의 상쇄됩니다. 전형적인 접힌 단백질은 풀린 형태보다 겨우 ${M.FOLD.dGlo}–${M.FOLD.dGhi} kJ/mol 더 안정하며, 이는 수소 결합 몇 개의 에너지입니다. 그래서 열, 극단적인 pH, 세제, 요소가 단백질을 그렇게 쉽게 <b>변성</b>시킵니다.</p>
      <p><b>안핀센의 실험.</b> 요소로 변성시키고 이황화 결합을 환원한 리보뉴클레이스는 요소를 천천히 제거하자 활성 있는 효소로 다시 접혔습니다. 접힘의 정보가 서열만에 들어 있었던 것입니다.</p>
      <p><b>레빈탈의 역설.</b> 잔기 ${M.LEVINTHAL.n}개로 된 사슬에서 각 잔기가 ${M.LEVINTHAL.states}가지 모양을 취할 수 있다면 입체 형태는 ${M.LEVINTHAL.states}<sup>${M.LEVINTHAL.n}</sup> = 10<sup>${M.levCount}</sup>가지입니다. 10<sup>${Math.log10(M.LEVINTHAL.tryS)}</sup> 초에 하나씩 확인하면 약 ${sci(levY, Math.floor(M.levYears))}년이 걸립니다. 실제 단백질은 밀리초에서 초 사이에 접히므로, 접힘은 무작위 탐색이 아닙니다. 사슬은 <b>접힘 깔때기</b>를 미끄러져 내려가며, 부분적으로 접힌 상태마다 앞의 것보다 에너지가 낮고 더 촘촘합니다. 많은 단백질은 반쯤 접힌 사슬이 엉겨 붙지 않게 막아 주는 <b>샤페론</b>의 도움을 받습니다.</p>`,
    cam: { target: [ST.fold, 0, 0], az: 0, el: 22, dist: 38 }, lit: 'chain', look: {}, scene: 'fold',
    fig: "접힘 깔때기를 따라 내려가기",
  },
];

export const PLATES = {
  lAla: { text: "단백질에서 발견되는 L-알라닌. α 탄소에는 서로 다른 네 가지 기가 붙어 있다: 아미노기, 카복실기, 수소, 메틸 R기.", facts: () => [["카이랄 중심", "α 탄소"], ["pH 7에서의 알짜 전하", "0 (쌍성 이온)"]] },
  dAla: { text: "D-알라닌: 같은 원자가 같은 방식으로 결합했지만 반사된 형태. 어떻게 돌려도 L형과 포개지지 않는다.", facts: () => [["단백질 속", 'never'], ["쓰이는 곳", "세균의 세포벽"]] },
  mirror: { text: "거울은 α 탄소 둘레의 두 기를 맞바꾼다. 거기에 수소가 두 개 있는 글리신은 자기 자신이 거울상이다.", facts: () => [] },
  curve: { text: "넣은 염기의 양에 따른 pH. 평평한 구간마다 하나의 기가 양성자를 주고받는 완충 구간이다.", facts: s => { const e = M.titrE(s.c); return [["첨가한 OH⁻", `${f2(e)} eq`], ['pH', f2(M.titrPH(e))]]; } },
  pka: { text: "각 pKa에서 그 기의 절반이 양성자를 잃는다. pI는 두 값의 한가운데에 있다.", facts: () => [["pKa₁ (–COOH)", `${G.pKa1}`], ["pKa₂ (–NH₃⁺)", `${G.pKa2}`], ['pI', M.pI.toFixed(2)]] },
  forms: { text: "현재 pH에서 글리신이 각 형태로 존재하는 비율: 양이온, 쌍성 이온, 음이온.", facts: s => { const F = M.glyForms(M.titrPH(M.titrE(s.c))); return [['cation', `${Math.round(F[0] * 100)}%`], ['zwitterion', `${Math.round(F[1] * 100)}%`], ['anion', `${Math.round(F[2] * 100)}%`]]; } },
  ...Object.fromEntries(M.CLASSES.map((C, k) => [`cls${k}`, { text: `${C.name} 곁사슬.`, facts: () => byClass(C.k).map(a => [`${a[0]} (${a[1]})`, a[3] ? `곁사슬 pKa ${a[3].toFixed(2)}` : '']) }])),
  plane1: { text: "펩타이드 기 하나: 한 평면에 놓인 원자 여섯 개. 빨간 C–N 펩타이드 결합은 부분적으로 이중 결합이어서 돌 수 없다.", facts: () => [['C–N', `${M.BOND.CN} Å`], ["단일, 이중", `${M.BOND.single}, ${M.BOND.double} Å`]] },
  plane2: { text: "다음 펩타이드 기. 첫 번째와 이루는 각은 둘 사이의 α 탄소에 있는 φ와 ψ로만 정해진다.", facts: () => [['φ', `${Math.round(LIVE.phi)}°`], ['ψ', `${Math.round(LIVE.psi)}°`]] },
  rgroup: { text: "두 평면 사이 α 탄소에 붙은 잔기 2의 곁사슬. 부피가 큰 곁사슬은 많은 (φ, ψ) 쌍을 배제한다.", facts: () => [] },
  helix: { text: "오른손잡이 α-나선: 뼈대가 감기고 곁사슬은 바깥을 향한다. 네 번째 잔기마다 빨간색으로 표시했다.", facts: () => [["한 바퀴당 잔기 수", `${M.HELIX.perTurn}`], ["잔기당 상승 거리", `${M.HELIX.rise} Å`], ['pitch', `${M.pitch.toFixed(1)} Å`]] },
  hbonds: { text: "뼈대 수소 결합: 나선에서는 잔기 n에서 n + 4로, 병풍 구조에서는 가닥 사이를 곧장 가로지른다.", facts: () => [["나선, n의 C=O에서 N–H로", `n + ${M.HB_GAP}`]] },
  sheet: { text: "서로 반대 방향으로 뻗은 두 개의 펴진 가닥이 가로질러 수소 결합을 하고 있다.", facts: () => [["잔기당", `약 ${M.SHEET.rise} Å`]] },
  funnel: { text: "에너지 지형의 스케치. 가장자리는 넓고(셀 수 없이 많은 풀린 모양), 바닥은 좁다(단 하나의 천연 모양).", facts: () => [["접힘의 안정성", `${M.FOLD.dGlo}–${M.FOLD.dGhi} kJ/mol`]] },
  chain: { text: "접히는 사슬: 한 단계 내려갈 때마다 더 촘촘해지고 자유 에너지가 낮아져, 천연 상태에 이른다.", facts: s => [['progress', `${Math.round(M.foldU(s.c) * 100)}%`]] },
  native: { text: "천연 상태: 접혀서 기능하는 단백질. 그 위치는 서열만으로 정해진다.", facts: () => [] },
};
export const PRACTICE = {};   // the paid questions are in problems/aminoacids.mjs
