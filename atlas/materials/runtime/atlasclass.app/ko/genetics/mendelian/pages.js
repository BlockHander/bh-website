// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const K3 = M.kinds(3), K2 = M.kinds(2);
const phase = (s, run) => { const u = M.phase(s.c, run); return M.resetting(u) ? 0 : u; };

export const PAGES = [
  {
    kicker: "1장", title: "멘델 유전", sub: "분리, 독립 분배, 확률",
    body: `
      <p class="lede">유전자는 쌍으로 존재하고, 부모는 각 쌍에서 하나씩을 무작위로 물려줍니다. 이 장의 거의 모든 내용은 이 한 문장과 확률의 규칙에서 나옵니다.</p>
      <p>그레고어 멘델은 정원의 완두로 이 원리를 알아냈습니다. 그는 1866년에 결과를 발표했지만 아무도 주목하지 않았고, 1900년에 세 식물학자 휘호 더프리스, 카를 코렌스, 에리히 폰 체르마크가 같은 규칙을 찾아내고서야 알려졌습니다.</p>
      <p>이 장은 유전자 하나로 시작해 둘, 그리고 임의의 수로 넓혀 가며, 교배 결과를 예측하는 방법과 그 예측을 실제 개수와 비교해 검정하는 방법을 보여 줍니다. 그다음 대립유전자가 서로 섞이거나, 죽이거나, 가리는 유전자와 가계도에서 유전을 읽는 법을 다룹니다.</p>`,
    cam: { target: [ST.mono, 0, 0], az: -10, el: 8, dist: 27 }, lit: 'monoSeeds', look: {}, scene: 'mono',
    fig: "Rr × Rr",
  },
  {
    kicker: '1.1', title: "분리의 법칙", sub: "양쪽 부모에게서 대립유전자 하나씩",
    body: `
      <p class="lede">멘델은 순종인 둥근 씨 완두와 주름진 씨 완두를 교배했습니다. F<sub>1</sub> 씨앗은 모두 둥글었습니다. F<sub>1</sub> 식물을 자가수분시키자 F<sub>2</sub>는 둥근 것 약 3 : 주름진 것 1이었습니다. 그가 연구한 일곱 가지 형질 모두에서 같은 결과를 얻었습니다.</p>
      <table class="data">
        <tr><th>형질</th><th>우성</th><th>열성</th><th>비</th></tr>
        ${M.MENDEL.map(m => `<tr><td>${m.trait}</td><td>${big(m.D)} ${m.dom}</td><td>${big(m.R)} ${m.rec}</td><td>${f(M.ratio(m))} : 1</td></tr>`).join('')}
        <tr><td>일곱 가지 전체</td><td>${big(M.MENDEL_D)}</td><td>${big(M.MENDEL_R)}</td><td>${f(M.MENDEL_D / M.MENDEL_R)} : 1</td></tr>
      </table>
      <p>그의 설명은 이렇습니다. 각 식물은 지금 <b>유전자</b>라 부르는 유전 인자를 두 개 가지고 있고, 두 개는 서로 다를 수 있습니다. 그 종류가 <b>대립유전자</b>이며, <i>R</i>(둥근 것)과 <i>r</i>(주름진 것)이 있습니다. 한 식물의 두 대립유전자는 서로 다른 생식세포로 <b>분리</b>되므로, <i>Rr</i> 식물은 <i>R</i> 생식세포와 <i>r</i> 생식세포를 같은 수만큼 만듭니다. 생식세포는 무작위로 결합합니다.</p>
      <p>그림의 사각형이 <b>퍼넷 사각형</b>입니다. 옆에는 난자, 위에는 정자를 놓고, 각 칸은 똑같이 일어날 수 있는 수정 하나를 나타냅니다. 유전자형은 1 <i>RR</i> : 2 <i>Rr</i> : 1 <i>rr</i>로 나옵니다. <i>R</i>이 <b>우성</b>이므로 <i>RR</i>과 <i>Rr</i>은 겉모습이 같고, 표현형은 3 : 1이 됩니다.</p>
      <p>둥근 씨는 <i>RR</i>일 수도 <i>Rr</i>일 수도 있습니다. 열성 <i>rr</i>과의 <b>검정 교배</b>로 둘을 구별할 수 있습니다. <i>RR</i> × <i>rr</i>은 모두 둥글고, <i>Rr</i> × <i>rr</i>은 둥근 것 1 : 주름진 것 1이 됩니다.</p>
      <p>물리적 바탕은 감수 분열입니다. 두 대립유전자는 상동 염색체 한 쌍의 두 염색체에 각각 있고, 이 둘이 감수 1분열에서 서로 다른 생식세포로 갑니다.</p>`,
    cam: { target: [ST.mono, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'monoCells', look: {}, scene: 'mono',
    fig: "단성잡종 교배",
  },
  {
    kicker: '1.2', title: "독립의 법칙", sub: "가지 그리기 방법",
    body: `
      <p class="lede">서로 다른 염색체에 있는 유전자는 독립적으로 분배됩니다. 생식세포가 한 유전자의 어느 대립유전자를 받는지는 다른 유전자의 어느 대립유전자를 받는지와 아무 관계가 없습니다.</p>
      <p>그래서 유전자 두 개의 교배는 유전자 하나의 교배 두 개가 동시에 일어나는 것과 같고, 확률은 곱해집니다. <i>Aa Bb</i> × <i>Aa Bb</i>에서 P(<i>A</i>_) = 3/4이고 P(<i>B</i>_) = 3/4이므로</p>
      <div class="eq">${tex(String.raw`P(A\_\,B\_) = \tfrac34 \times \tfrac34 = \tfrac{9}{16}`)}</div>
      <p>이고, 네 가지 표현형은 9 : 3 : 3 : 1의 비로 나타납니다. 그림은 이를 <b>가지 그림</b>으로 그립니다. 유전자마다 갈림길 하나가 있고, 각 가지에는 그 확률이 붙으며, 끝 잎의 확률은 그 경로를 따라 곱한 값입니다.</p>
      <p>이 방법은 퍼넷 사각형으로는 어려운 경우에도 쓸 수 있습니다. 유전자 세 개, <i>Aa Bb Cc</i> × <i>Aa Bb Cc</i>에서는 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`P(A\_\,bb\,C\_) = \tfrac34\cdot\tfrac14\cdot\tfrac34 = \tfrac{9}{64}, \qquad P(aa\,bb\,cc) = \left(\tfrac14\right)^3 = \tfrac{1}{64}`)}</div>
      <table class="data">
        <tr><th>양쪽 부모에서 이형접합인 유전자 수</th><th>2</th><th>3</th><th><i>n</i></th></tr>
        <tr><td>생식세포의 종류</td><td>${K2.gametes}</td><td>${K3.gametes}</td><td>2<sup><i>n</i></sup></td></tr>
        <tr><td>자손의 유전자형 수</td><td>${K2.genotypes}</td><td>${K3.genotypes}</td><td>3<sup><i>n</i></sup></td></tr>
        <tr><td>표현형 수(완전 우성)</td><td>${K2.phenotypes}</td><td>${K3.phenotypes}</td><td>2<sup><i>n</i></sup></td></tr>
        <tr><td>퍼넷 사각형의 칸 수</td><td>${K2.squares}</td><td>${K3.squares}</td><td>4<sup><i>n</i></sup></td></tr>
      </table>
      <p>두 가지 규칙이면 충분합니다. <b>곱의 법칙</b>: 독립 사건에서는 P(A 그리고 B) = P(A) P(B)입니다. <b>합의 법칙</b>: 서로 배타적인 사건에서는 P(A 또는 B) = P(A) + P(B)입니다. <i>Aa</i> × <i>Aa</i>에서 이형접합자가 나올 확률은 1/4 + 1/4 = 1/2입니다. 난자에서 <i>A</i>, 정자에서 <i>a</i>를 받거나, 그 반대이기 때문입니다.</p>`,
    cam: { target: [ST.branch, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'tree', look: {}, scene: 'branch',
    fig: "확률은 가지를 따라 곱해진다",
  },
  {
    kicker: '1.3', title: "이항 분포", sub: "한 가족에서 몇 명이 해당하는가",
    body: `
      <p class="lede">열성 질환의 보인자 두 사람에게서 각 자녀가 발현할 확률은 1/4이고, 자녀마다 독립적입니다. 네 자녀 중 정확히 두 명이 발현할 확률은 얼마일까요?</p>
      <p>발현, 발현, 정상, 정상 같은 한 가지 순서의 확률은 (1/4)<sup>2</sup>(3/4)<sup>2</sup> = 9/256입니다. 하지만 발현하는 두 자녀는 네 명 중 어느 둘이든 될 수 있고, 그런 순서는 C(4, 2) = 6가지이며 모두 서로 배타적입니다.</p>
      <div class="eq">${tex(String.raw`P(2 \text{ of } 4) = \binom42\left(\tfrac14\right)^2\left(\tfrac34\right)^2 = 6\cdot\tfrac{9}{256} = \tfrac{54}{256} \approx ${f(M.BINOM_P[2], 3)}`)}</div>
      <p>일반적으로, 독립 시행 <i>n</i>번이 각각 확률 <i>p</i>로 성공한다면 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`P(k \text{ of } n) = \binom nk\, p^k (1-p)^{n-k}, \qquad \binom nk = \frac{n!}{k!\,(n-k)!}`)}</div>
      <table class="data">
        <tr><th>4명 중 발현한 수</th>${M.BINOM_P.map((_, k) => `<td>${k}</td>`).join('')}</tr>
        <tr><th>확률(/256)</th>${M.BINOM_P.map(p => `<td>${Math.round(p * 256)}</td>`).join('')}</tr>
      </table>
      <p>다섯 확률을 더하면 1입니다. 가장 가능성이 높은 가족은 “기댓값” 4 × 1/4 = 1이 아니라 발현한 자녀가 한 명인 가족입니다. 비는 큰 수에서 성립하는 것이고, 네 자녀 가족은 작기 때문입니다.</p>`,
    cam: { target: [ST.binom, -0.2, 0], az: 0, el: 3, dist: 24.5 }, lit: 'binomKey', look: {}, scene: 'binom',
    fig: "자녀 4명 가족, 발현한 수별",
  },
  {
    kicker: '1.4', title: "비 검정하기", sub: "카이제곱 적합도 검정",
    body: `
      <p class="lede">관찰한 개수는 비와 정확히 맞지 않습니다. <b>카이제곱 검정</b>은 그 차이가 우연이라 할 만큼 작은지를 묻습니다.</p>
      <p>멘델의 양성잡종 F<sub>2</sub>에는 씨앗이 ${M.NTOT}개 있었습니다. 귀무가설은 유전자들이 독립적으로 분배된다는 것이므로 각 부류는 9 : 3 : 3 : 1이어야 하고, 한 부류의 기대 개수는 ${M.NTOT}에 그 부류의 비율을 곱한 값입니다.</p>
      <table class="data">
        <tr><th>부류</th><th>관찰값 <i>o</i></th><th>기댓값 <i>e</i></th><th>(<i>o</i> − <i>e</i>)²/<i>e</i></th></tr>
        ${M.CLASSES.map((c, i) => `<tr><td>${c}</td><td>${M.OBS[i]}</td><td>${M.EXP[i]}</td><td>${f((M.OBS[i] - M.EXP[i]) ** 2 / M.EXP[i], 3)}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(o-e)^2}{e} = ${f(M.CHI2, 3)}`)}</div>
      <p>부류가 4개이므로 <b>자유도</b> = 4 − 1 = ${M.DF}입니다. df = 3, <i>p</i> = 0.05에서의 임계값은 ${M.CRIT[3]}입니다. 여기서 χ²는 이보다 훨씬 작으므로(<i>p</i> ≈ ${f(M.P_VALUE)}) 독립의 법칙을 기각하지 못합니다.</p>
      <p>주의할 점이 두 가지 있습니다. 이 검정은 백분율이 아니라 <b>개수</b>를 씁니다. 같은 백분율이라도 씨앗이 더 많으면 더 강한 증거이기 때문입니다. 또 모든 기대 개수가 대략 5 이상이어야 합니다.</p>
      <p>χ²가 크면 자료가 맞지 않는다는 뜻일 뿐, 왜 그런지는 알려 주지 않습니다. 연관된 유전자(2장), 치사 대립유전자, 고르지 않게 죽은 씨앗 모두 이 값을 키울 수 있습니다.</p>`,
    cam: { target: [ST.chi, -0.1, 0], az: 0, el: 3, dist: 27 }, lit: 'chiGauge', look: {}, scene: 'chi',
    fig: "관찰값과 기댓값",
  },
  {
    kicker: '1.5', title: "우열 관계와 그 예외", sub: "섞임, 둘 다 나타남, 그리고 죽음",
    body: `
      <p class="lede">우열은 대립유전자 자체의 성질이 아니라, 두 대립유전자가 표현형에 미치는 효과 사이의 관계입니다. 멘델의 일곱 가지 형질은 마침 완전 우성을 보였을 뿐입니다.</p>
      <p><b>불완전 우성:</b> 이형접합자가 중간 표현형을 보입니다. 빨간 금어초(<i>C</i><sup>R</sup><i>C</i><sup>R</sup>)와 흰 금어초(<i>C</i><sup>W</sup><i>C</i><sup>W</sup>)를 교배하면 분홍색이 나오고, 분홍 × 분홍은 빨강 1 : 분홍 2 : 흰색 1이 됩니다. 모든 유전자형의 겉모습이 다르므로 표현형 비가 곧 유전자형 비입니다. <i>C</i><sup>R</sup> 대립유전자 하나는 둘일 때의 절반만큼 색소를 만듭니다.</p>
      <p><b>공동 우성:</b> 이형접합자가 둘 다 나타냅니다. ABO식 혈액형에서 <i>I</i><sup>A</sup>와 <i>I</i><sup>B</sup>는 각각 자기 당을 적혈구에 붙이므로 <i>I</i><sup>A</sup><i>I</i><sup>B</sup>는 AB형이고, 둘 다 <i>i</i>에 대해 우성입니다. 대립유전자 세 개에서 유전자형은 ${M.genotypeCount(3)}가지, 표현형은 ${M.ABO.phenotypes}가지(A, B, AB, O)입니다. 한 유전자의 대립유전자가 <i>n</i>개이면 유전자형은 <i>n</i>(<i>n</i> + 1)/2가지입니다.</p>
      <p><b>치사 대립유전자:</b> 1905년 뤼시앵 퀴에노는 노란 생쥐끼리 교배하면 새끼가 노란색과 노란색이 아닌 것으로 2 : 1로 나오고 3 : 1은 결코 나오지 않으며, 순종인 노란 계통도 없음을 발견했습니다. 노란색 대립유전자 <i>A</i><sup>Y</sup>(그림에서는 <i>Y</i>로 씀)는 털색에서는 우성이지만 죽음에서는 열성입니다. <i>YY</i> 배아가 죽으므로 <i>YY</i>가 되었을 1/4이 사라집니다.</p>
      <p>이들은 모두 비를 바꾸지만 여전히 멘델 유전입니다. 대립유전자는 전과 똑같이 분리되고, 표현형만 다릅니다.</p>`,
    cam: { target: [ST.dom, 0.3, 0], az: 0, el: 3, dist: 25 }, lit: 'incomplete', look: {}, scene: 'dom',
    fig: "분홍색 금어초와 사라진 생쥐",
  },
  {
    kicker: '1.6', title: "상위", sub: "한 유전자가 다른 유전자를 가린다",
    body: `
      <p class="lede">두 유전자가 한 경로에서 작용할 때, 한 유전자가 다른 유전자의 효과를 가릴 수 있습니다. 이것이 <b>상위</b>이며, 양성잡종 교배의 16개 칸을 더 적은 수의 부류로 묶습니다.</p>
      <p>그림에서 <i>Aa Bb</i> × <i>Aa Bb</i>의 16개 칸은 그대로이고, 유전자형을 표현형으로 바꾸는 규칙만 달라집니다.</p>
      <table class="data">
        <tr><th>상호작용</th><th>예</th><th>비</th></tr>
        ${M.MODES.map((m, k) => `<tr><td>${m.name}</td><td>${m.ex}</td><td>${M.counts(k).join(' : ')}</td></tr>`).join('')}
      </table>
      <p><b>열성 상위:</b> 래브라도 리트리버에서 <i>B</i>(검정)는 <i>b</i>(초콜릿)에 대해 우성이지만, <i>ee</i>인 개는 털에 어두운 색소를 넣을 수 없어 <i>B</i> 유전자와 상관없이 노란색입니다. 3 <i>B</i>_<i>ee</i>와 1 <i>bbee</i>가 합쳐져 9 : 3 : 4가 됩니다.</p>
      <p><b>중복 열성 상위:</b> 두 유전자가 각각 보라색 색소로 가는 한 경로의 효소를 하나씩 만듭니다. 둘 중 하나라도 열성 동형접합이면 경로가 끊어지므로 <i>C</i>_<i>P</i>_만 보라색이며, 비는 9 : 7입니다. 베이트슨과 퍼넷은 흰 스위트피 두 개체를 교배해 보라색 F<sub>1</sub> 식물을 얻었는데, 두 부모가 서로 다른 단계에서 끊어져 있었기 때문입니다.</p>
      <p><b>우성 상위:</b> 여름호박에서는 우성 <i>W</i>가 다른 유전자와 상관없이 흰 열매를 만들고, <i>ww</i> 식물에서는 <i>Y</i>_가 노란색, <i>yy</i>가 초록색이며, 비는 12 : 3 : 1입니다.</p>
      <p>변형된 비는 경로를 알려 주는 단서입니다. 9 : 7은 한 줄 위의 두 단계 중 어느 쪽이 고장 나도 안 된다는 뜻입니다.</p>`,
    cam: { target: [ST.epi, 0, 0], az: 0, el: 3, dist: 27.5 }, lit: 'epiGrid', look: {}, scene: 'epi',
    fig: "16개의 칸, 4가지 비",
  },
  {
    kicker: '1.7', title: "가계도", sub: "가족에서 읽는 유전",
    body: `
      <p class="lede">사람의 교배는 설계할 수 없으므로 유전학자는 가족의 <b>가계도</b>를 읽습니다. 사각형은 남성, 원은 여성, 색칠한 기호는 형질이 발현한 사람, 세대는 로마 숫자로 나타냅니다.</p>
      <table class="data">
        <tr><th>유형</th><th>특징</th></tr>
        <tr><td>상염색체 열성</td><td>정상 부모에게서 발현한 자녀가 나옴, 세대를 건너뜀, 남녀가 같음</td></tr>
        <tr><td>상염색체 우성</td><td>발현한 사람은 모두 발현한 부모가 있음, 발현한 부모의 자녀 중 약 절반이 발현함</td></tr>
        <tr><td>X 연관 열성</td><td>대부분 남성이며, 정상인 어머니를 통해 이어짐, 아버지에서 아들로는 전달되지 않음</td></tr>
        <tr><td>X 연관 우성</td><td>발현한 아버지는 모든 딸에게 전달하고 아들에게는 전달하지 않음</td></tr>
      </table>
      <p>그림에서 II-1은 부모가 정상인데도 발현했습니다. 이 형질은 열성이고 부모는 둘 다 <i>Aa</i>입니다. 그의 누이 II-2는 정상이므로 <i>aa</i>가 아닙니다. 남은 똑같이 일어날 수 있는 세 가지 결과 <i>AA</i>, <i>Aa</i>, <i>aA</i> 중 두 가지가 그녀를 보인자로 만듭니다.</p>
      <div class="eq">${tex(String.raw`P(\text{II-2 is } Aa) = \frac{1/2}{3/4} = \frac23`)}</div>
      <p>그녀의 배우자는 보인자임이 확인되었습니다. 이들의 자녀가 발현하려면 그녀가 보인자여야 하고 두 사람 모두 <i>a</i>를 물려주어야 합니다.</p>
      <div class="eq">${tex(String.raw`P(\text{III-1 is } aa) = \tfrac23 \times 1 \times \tfrac14 = \tfrac16`)}</div>
      <p>실제 가족에서는 두 가지 보완이 중요합니다. <b>침투도</b>는 어떤 유전자형을 가진 사람 중 표현형을 조금이라도 나타내는 사람의 비율입니다. 침투도가 80%인 우성 대립유전자는 한 세대를 건너뛰는 것처럼 보일 수 있습니다. <b>표현도</b>는 표현형이 나타난 사람에게서 그것이 얼마나 강하게 나타나는지입니다.</p>`,
    cam: { target: [ST.ped, 0, 0], az: 0, el: 3, dist: 20 }, lit: 'pedRisk', look: {}, scene: 'ped',
    fig: "상염색체 열성 가계도",
  },
];

export const PLATES = {
  monoGametes: { text: "Rr 식물의 생식세포입니다. 옆에 난자, 위에 정자를 놓았고, 절반은 R(빨강, 우성), 절반은 r(흰색)을 가집니다.", facts: () => [['P(R)', '1/2'], ['P(r)', '1/2']] },
  monoCells: { text: "각 칸은 똑같이 일어날 수 있는 수정 하나이며, 난자에서 대립유전자 하나, 정자에서 하나를 받습니다.", facts: s => [['filled', `4개 중 ${M.filled(M.phase(s.c, M.MONO.run), M.MONO, 4)}개`], ['genotypes', "1 RR : 2 Rr : 1 rr"]] },
  monoSeeds: { text: "자손입니다. RR과 Rr 씨앗은 둥글고 rr은 주름집니다.", facts: () => [['round', '3/4'], ['wrinkled', '1/4'], ["멘델", `${big(M.MENDEL[0].D)} : ${big(M.MENDEL[0].R)}`]] },
  tree: { text: "유전자마다 갈림길 하나가 있습니다. A 갈림길은 3/4 A_와 1/4 aa로 나뉘고, 각 가지는 다시 B에 대해 독립적으로 같은 비로 나뉩니다.", facts: () => [['P(A_)', '3/4'], ['P(B_)', '3/4'], ['independent', "서로 다른 염색체에 있는 유전자"]] },
  leaves: { text: "각 잎의 확률은 경로를 따라 곱한 값이며, 16분의 몇으로 나타냅니다.", facts: () => M.LEAVES.map(([a, b, n]) => [`${a ? 'A_' : 'aa'} ${b ? 'B_' : 'bb'}`, `${n}/16`]) },
  binomBars: { text: "각 자녀가 확률 1/4로 발현할 때, 4명 중 k명이 발현할 확률입니다.", facts: () => M.BINOM_P.map((p, k) => [`${k} affected`, `${Math.round(p * 256)}/256`]) },
  binomKey: { text: "4명 중 정확히 2명: 각 순서의 확률은 (1/4)²(3/4)² = 9/256이며, 여섯 가지 순서가 그래프 위에서 차례로 바뀝니다.", facts: () => [['orders', `C(4, 2) = ${M.comb(4, 2)}`], ['each', '9/256'], ['total', `54/256 = ${f(M.BINOM_P[2], 3)}`]] },
  observed: { text: "멘델이 센 네 가지 씨앗 부류의 개수로, 그림이 진행되는 동안 센 값입니다.", facts: () => M.CLASSES.map((c, i) => [c, `${M.OBS[i]}`]) },
  expected: { text: "같은 수의 씨앗에서 9 : 3 : 3 : 1이 예측하는 값입니다.", facts: () => M.CLASSES.map((c, i) => [c, `${M.EXP[i]}`]) },
  chiGauge: { text: "χ²는 개수가 늘수록 커지며, df = 3, p = 0.05의 임계값과 같은 축척으로 그렸습니다.", facts: s => { const u = M.chiU(s.c) * M.loopScale(M.phase(s.c, M.CHI.run)); return [["지금까지의 χ²", f(u > 0.01 ? M.chi2(M.OBS.map(x => x * u), M.EXP.map(x => x * u)) : 0, 3)], ["최종 χ²", f(M.CHI2, 3)], ["임곗값", `${M.CRIT[3]}`], ['p', `≈ ${f(M.P_VALUE)}`]]; } },
  incomplete: { text: "빨강 × 흰색 금어초의 F₂입니다. 분홍색 이형접합자는 색소를 절반만 만들고, 유전자형마다 자기 색이 있습니다.", facts: () => [['red', '1/4'], ['pink', '1/2'], ['white', '1/4']] },
  lethal: { text: "Yy × Yy 생쥐입니다. YY인 4분의 1은 배아 때 죽으므로 태어난 새끼는 노란색 2 : 노란색 아님 1입니다.", facts: s => [['YY', phase(s, M.DOM.run) > M.DOM.die[1] ? 'gone' : 'embryo'], ["태어난 노란색", '2/3'], ["태어난 노란색 아님", '1/3']] },
  epiGrid: { text: "양성잡종 교배의 16가지 유전자형입니다. 이들은 변하지 않고, 표현형으로 분류하는 규칙만 바뀝니다.", facts: s => { const m = M.modeAt(s.c); return M.MODES[m].classes.map((c, k) => [c, `${M.counts(m)[k]}`]); } },
  epiBars: { text: "현재 규칙에서 16개의 칸이 각 표현형에 몇 개씩 들어가는지 나타냅니다.", facts: s => [['rule', M.MODES[M.modeAt(s.c)].name], ['ratio', M.counts(M.modeAt(s.c)).join(' : ')]] },
  pedFamily: { text: "정상인 부모에게서 발현한 아들이 태어났으므로 두 사람 모두 보인자여야 하고, 따라서 이 형질은 열성입니다.", facts: () => [["I-1, I-2", "Aa"], ['II-1', 'aa'], ['II-2', "AA 또는 Aa"]] },
  pedRisk: { text: "이들의 자녀가 aa일 확률입니다. II-2가 보인자여야 하고(2/3), 두 부모 모두 a를 물려주어야 합니다(1/4).", facts: () => [['P(II-2 is Aa)', '2/3'], ['P(aa | Aa × Aa)', '1/4'], ['risk', M.frac(1, 6)]] },
};
