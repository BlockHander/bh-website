// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(n - 1)} × 10<sup>${e}</sup>`; };
const pct = x => `${+(x * 100).toFixed(1)}%`;
const CLS = M.CLASSES, H2 = M.MEIOSIS.human2n, HN = M.MEIOSIS.humanN;
const stageRow = (name, k) => `<tr><td>${name}</td><td>${M.COUNTS[k][0]}</td><td>${M.COUNTS[k][1]}</td><td>${M.COUNTS[k][2]}</td><td>${M.DNA[k]}</td></tr>`;

export const PAGES = [
  {
    kicker: "5장", title: "유전", sub: "감수 분열과 멘델",
    body: `
      <p class="lede">부모는 염색체의 절반을 물려준다. 어느 절반인지는 우연으로 정해지며, 멘델이 센 것이 바로 이 확률이다.</p>
      <p>그림에서는 염색체가 네 개인 세포가 염색체가 두 개인 세포 네 개를 만든다. 빨간 염색체는 세포의 어머니에게서, 파란 염색체는 아버지에게서 왔다. 새 세포는 각 쌍에서 하나씩 받지만, 어느 쪽을 받는지는 무작위이다.</p>
      <p>이 단원에서는 <b>감수 분열</b> 중 염색체를 따라가며, 감수 분열이 염색체를 어떻게 섞는지 살펴보고, 확률로 교배 결과를 예측한다. 이어서 멘델의 비율로는 설명되지 않는 유전 양상, 표현형에 환경이 미치는 영향, 염색체가 잘못 나뉠 때 일어나는 일을 다룬다.</p>`,
    cam: { target: [ST.meiosis, 0, 0], az: -10, el: 8, dist: 33 }, lit: 'homologs', look: {}, scene: 'meiosis',
    fig: "2n = 4인 세포의 감수 분열",
  },
  {
    kicker: '5.1', title: "감수 분열", sub: "2배체 세포 하나에서 반수체 세포 네 개",
    body: `
      <p class="lede">감수 분열은 부모의 절반인 염색체 수를 가진 생식세포(난자와 정자)를 만든다.</p>
      <p><b>2배체</b> 세포(2<i>n</i>)는 부모에게서 한 벌씩 받은 두 벌의 염색체를 가진다. 한 쌍을 이루는 두 염색체는 <b>상동 염색체</b>이다. 길이가 같고 같은 유전자가 같은 순서로 있으며, 그 유전자의 형태(<b>대립유전자</b>)는 다를 수 있다. 사람의 체세포는 2<i>n</i> = ${H2}이고, 사람의 생식세포는 <b>반수체</b>로 <i>n</i> = ${HN}이다.</p>
      <p>감수 분열 전에 DNA가 복제되므로, 각 염색체는 동원체에서 붙어 있는 동일한 두 <b>자매 염색분체</b>로 이루어진다. 그다음 두 번의 분열이 일어난다.</p>
      <p><b>감수 1분열</b>에서는 상동 염색체가 분리된다. 쌍들이 세포 가운데에 함께 늘어서고, 각 쌍에서 하나씩 양극으로 간다. 두 세포는 이제 반수체이지만, 염색체는 아직 두 개의 염색분체로 되어 있다.</p>
      <p><b>감수 2분열</b>에서는 체세포 분열처럼 자매 염색분체가 분리된다. 결과는 반수체 세포 네 개이다.</p>
      <table class="data">
        <tr><th>그림에서</th><th>세포</th><th>세포당 염색체</th><th>염색체당 염색분체</th><th>세포당 DNA</th></tr>
        ${stageRow("감수 분열 I 이전", 0)}${stageRow("감수 분열 I 이후", 3)}${stageRow("감수 분열 II 이후", 5)}
      </table>
      <p>세포당 DNA는 생식세포 하나의 양을 단위로 나타낸 것이다. 체세포 분열은 염색체 수를 유지하고 동일한 세포를 만들지만, 감수 분열은 염색체 수를 절반으로 줄이고 서로 다른 세포를 만든다. 수정은 두 반수체 생식세포를 합쳐 2<i>n</i>을 회복한다.</p>`,
    cam: { target: [ST.meiosis, 0, 0], az: 0, el: 3, dist: 31 }, lit: 'cell', look: {}, scene: 'meiosis',
    fig: "두 번의 분열로 수가 반으로 줄어든다",
  },
  {
    kicker: '5.2', title: "교차", sub: "상동 염색체가 부분을 서로 교환함",
    body: `
      <p class="lede">감수 1분열 초기에 상동 염색체가 짝지어 있는 동안, 자매가 아닌 염색분체끼리 대응하는 부분을 서로 교환한다. 이것이 <b>교차</b>이다.</p>
      <p>짝지은 상동 염색체, 즉 염색분체 네 개가 함께 <b>사분체</b>를 이룬다. 빨간 상동 염색체의 염색분체 하나와 파란 것 하나가 같은 위치에서 끊어져 서로 이어 붙는다. 이들이 교차하는 지점이 <b>키아즈마</b>이다.</p>
      <p>그림에서 유전자 <i>A</i>는 교차 지점 위에, 유전자 <i>B</i>는 아래에 있다. 빨간 상동 염색체는 <i>A</i>와 <i>B</i>를, 파란 것은 <i>a</i>와 <i>b</i>를 가지고 있었다. 감수 분열이 끝나면 네 염색분체는 다음을 가진다.</p>
      <table class="data">
        <tr>${M.CROSS_OUT.map(([g]) => `<td><i>${g}</i></td>`).join('')}</tr>
        <tr>${M.CROSS_OUT.map(([, k]) => `<td>${k}</td>`).join('')}</tr>
      </table>
      <p><b>재조합형</b> 염색분체는 부모의 어느 염색체에도 없던 대립유전자 조합을 가진다. 교차 덕분에 생식세포가 받는 각 염색체는 두 상동 염색체 어느 쪽의 복사본도 아닌, 둘이 이어 붙여진 조각보가 된다.</p>
      <p>염색체에서 멀리 떨어진 두 유전자는 가까운 두 유전자보다 그 사이에 교차가 일어날 가능성이 더 크다(5.4).</p>`,
    cam: { target: [ST.cross, -0.1, 0], az: -6, el: 4, dist: 21 }, lit: 'chiasma', look: {}, scene: 'cross',
    fig: "A와 B 사이에서 일어난 교차",
  },
  {
    kicker: '5.2', title: "독립 분배와 무작위 수정", sub: "사람 수보다 많은 조합",
    body: `
      <p class="lede">감수 1분열 중기에 각 상동 염색체 쌍은 어머니 쪽 염색체가 한쪽 또는 다른 쪽에 오도록 늘어서며, 이는 다른 모든 쌍과 독립적이다. 이것이 <b>독립 분배</b>이다.</p>
      <p>그림에서 긴 쌍은 유전자 <i>A</i>를, 짧은 쌍은 유전자 <i>B</i>를 가진다. 한 가지 배열은 <i>A B</i>를 한 극으로, <i>a b</i>를 다른 극으로 보낸다. 그 거울상 배열은 <i>A b</i>와 <i>a B</i>를 보낸다. 감수 분열이 많이 일어나면 네 종류의 생식세포가 같은 빈도로 만들어진다.</p>
      <p>쌍이 <i>n</i>개이면 조합은 2<sup><i>n</i></sup>가지이다. 사람은 <i>n</i> = ${HN}이다.</p>
      <div class="eq">${tex(String.raw`2^{${HN}} = ${big(M.HUMAN_GAMETES).replace(/,/g, '{,}')}`)}</div>
      <p><b>무작위 수정.</b> 이 난자 중 어느 것이든 이 정자 중 어느 것과도 만날 수 있으므로, 한 부부는 ${tex.inline(String.raw`2^{${HN}} \times 2^{${HN}}`)} ≈ ${sci(M.HUMAN_ZYGOTES)}가지의 서로 다른 접합자를 만들 수 있다. 여기에 교차가 더해지기 전의 수이다.</p>
      <p>교차, 독립 분배, 무작위 수정이 합쳐져 유성 생식으로 태어난 자손은 저마다 유전적으로 고유하며(일란성 쌍둥이는 제외), 자연선택이 작용할 변이를 제공한다.</p>`,
    cam: { target: [ST.assort, -0.85, 0], az: 0, el: 4, dist: 26.5 }, lit: 'gameteTypes', look: {}, scene: 'assort',
    fig: "두 쌍, 두 가지 배열 방식",
  },
  {
    kicker: '5.3', title: "멘델의 분리의 법칙", sub: "양쪽 부모에게서 대립유전자 하나씩",
    body: `
      <p class="lede">멘델은 완두콩을 교배하고 자손의 수를 세었습니다. 둥근 씨 식물과 주름진 씨 식물을 교배해 얻은 잡종끼리 교배하자, 다음 세대(F<sub>2</sub>)는 둥근 것 약 3 : 주름진 것 1이었습니다.</p>
      <table class="data">
        <tr><th>형질</th><th>우성</th><th>열성</th><th>비</th></tr>
        ${M.MENDEL.map(m => `<tr><td>${m.trait}</td><td>${big(m.D)} ${m.dom}</td><td>${big(m.R)} ${m.rec}</td><td>${f(M.ratio(m))} : 1</td></tr>`).join('')}
      </table>
      <p>유전자는 대립유전자로 존재합니다. <i>R</i>(둥근 것)과 <i>r</i>(주름진 것)이 그 예입니다. 생물이 가진 대립유전자 쌍을 <b>유전자형</b>, 겉으로 나타나는 형질을 <b>표현형</b>이라고 합니다. <i>RR</i>과 <i>rr</i>은 <b>동형접합</b>, <i>Rr</i>은 <b>이형접합</b>입니다. <i>R</i>은 <b>우성</b>이므로 <i>Rr</i> 씨는 둥급니다. <i>r</i>은 <b>열성</b>이며 <i>rr</i>일 때만 나타납니다.</p>
      <p><b>분리의 법칙.</b> 한 유전자의 두 대립유전자는 서로 다른 생식세포로 갈라져 들어가며, 각 대립유전자는 생식세포의 절반에 들어갑니다. 이것이 감수 분열 I입니다. 대립유전자를 가진 상동 염색체가 서로 반대쪽 극으로 이동합니다.</p>
      <p><b>퍼넷 사각형</b>은 각 종류의 난자와 각 종류의 정자를 짝지어 봅니다. <i>Rr</i> × <i>Rr</i>은 1 <i>RR</i> : 2 <i>Rr</i> : 1 <i>rr</i>이 되므로 둥근 것 3 : 주름진 것 1입니다.</p>
      <p>둥근 씨는 <i>RR</i>일 수도, <i>Rr</i>일 수도 있습니다. <i>rr</i> 식물과 하는 <b>검정 교배</b>로 구별할 수 있습니다. <i>RR</i>이면 자손이 모두 둥글고, <i>Rr</i>이면 절반이 주름집니다.</p>`,
    cam: { target: [ST.mono + 0.2, 0.1, 0], az: 0, el: 4, dist: 21 }, lit: 'monoSeeds', look: {}, scene: 'mono',
    fig: "Rr × Rr",
  },
  {
    kicker: '5.3', title: "두 유전자와 확률의 법칙", sub: '9 : 3 : 3 : 1',
    body: `
      <p class="lede">서로 다른 염색체에 있는 유전자는 서로 독립적으로 유전됩니다. 이것이 멘델의 <b>독립의 법칙</b>이며, 염색체 쌍이 독립적으로 배열된 결과입니다(5.2).</p>
      <p>따라서 두 유전자를 하나씩 따로 다룬 뒤 두 가지 규칙으로 합칠 수 있습니다.</p>
      <p><b>곱의 법칙.</b> 독립 사건에서 P(<i>A</i> 그리고 <i>B</i>) = P(<i>A</i>) × P(<i>B</i>).<br><b>합의 법칙.</b> 서로 배타적인 사건에서 P(<i>A</i> 또는 <i>B</i>) = P(<i>A</i>) + P(<i>B</i>).</p>
      <p><b>예.</b> 노란색(<i>Y</i>)이 초록색(<i>y</i>)에 대해 우성일 때 <i>RrYy</i> × <i>RrYy</i>. 각 유전자만 보면 우성 3/4, 열성 1/4입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(\text{round, yellow}) &= \tfrac34\times\tfrac34 = \tfrac{9}{16}\\ P(\text{wrinkled, green}) &= \tfrac14\times\tfrac14 = \tfrac{1}{16}\end{aligned}`)}</div>
      <table class="data">
        <tr><th>표현형</th>${CLS.map(c => `<td>${c}</td>`).join('')}</tr>
        <tr><th>16개 중</th>${M.DI_COUNTS.map(k => `<td>${k}</td>`).join('')}</tr>
      </table>
      <p>합의 법칙으로 이형접합체의 확률을 구할 수 있습니다. <i>Rr</i> × <i>Rr</i>에서 <i>Rr</i>은 <i>R</i> 난자와 <i>r</i> 정자, 또는 <i>r</i> 난자와 <i>R</i> 정자로 생기므로 ¼ + ¼ = ½입니다.</p>
      <p>이 규칙들은 퍼넷 사각형으로는 어려운 경우에도 쓸 수 있습니다. <i>AaBbCc</i> × <i>AaBbCc</i>에서 P(<i>aabbcc</i>) = (¼)³ = 1/64입니다.</p>
      <p>그림에서 각 씨의 모양은 그 씨의 모양 그대로이며, 흰색은 노란색을, 회색은 초록색을 나타냅니다.</p>`,
    cam: { target: [ST.di + 0.1, 0.1, 0], az: 0, el: 4, dist: 33 }, lit: 'diSeeds', look: {}, scene: 'di',
    fig: "RrYy × RrYy",
  },
  {
    kicker: '5.3', title: "비율 검정: 카이제곱", sub: "차이가 우연일 뿐일까?",
    body: `
      <p class="lede">실제로 센 값은 예측한 비와 정확히 일치하지 않습니다. <b>카이제곱 검정</b>은 그 차이가 우연이라고 할 만큼 작은지를 묻습니다.</p>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(o-e)^2}{e}`)}</div>
      <p>여기서 <i>o</i>는 각 관찰값이고 <i>e</i>는 기댓값입니다. 여기서 <b>귀무가설</b>은 두 유전자가 독립적으로 분리되어 F<sub>2</sub>가 9 : 3 : 3 : 1이라는 것입니다. 멘델은 씨를 ${M.NTOT}개 세었습니다.</p>
      <table class="data">
        <tr><th></th><th><i>o</i></th><th><i>e</i></th><th>(<i>o</i> − <i>e</i>)²/<i>e</i></th></tr>
        ${CLS.map((c, k) => `<tr><td>${c}</td><td>${M.OBS[k]}</td><td>${M.EXP[k]}</td><td>${f((M.OBS[k] - M.EXP[k]) ** 2 / M.EXP[k], 3)}</td></tr>`).join('')}
        <tr><th>합계</th><td>${M.NTOT}</td><td>${M.NTOT}</td><td>χ² = ${f(M.CHI2, 2)}</td></tr>
      </table>
      <p>자유도 = 분류 수 − 1 = ${M.CHI.df}입니다. 공식표에서 <i>p</i> = 0.05일 때의 임계값은 ${M.CRIT[3]}입니다. ${f(M.CHI2)} < ${M.CRIT[3]}이므로 귀무가설을 <b>기각하지 못합니다</b>. 이 정도의 차이는 우연으로 생길 수 있습니다.</p>
      <p>χ²가 임계값보다 크면 귀무가설을 기각합니다. 유전자가 연관되어 있거나(5.4) 어떤 유전자형이 잘 생존하지 못할 수 있습니다. 백분율이 아니라 반드시 개수를 쓰세요. 또 기각하지 못한다는 것은 가설을 뒷받침할 뿐 증명하는 것은 아닙니다.</p>`,
    cam: { target: [ST.chi + 0.8, 0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'chiBar', look: {}, scene: 'chi',
    fig: "관찰값과 기댓값",
  },
  {
    kicker: '5.4', title: "연관 유전자와 지도 단위", sub: "함께 이동하는 유전자",
    body: `
      <p class="lede">같은 염색체에서 가까이 있는 유전자는 <b>연관</b>되어 있습니다. 이들은 함께 유전되는 경향이 있으며 독립적으로 분리되지 않습니다.</p>
      <p>둘 사이에서 교차가 일어나야만 갈라집니다. 그림에서 <i>A</i>와 <i>B</i> 사이의 교차는 재조합 염색분체를 만들고, 그 구간 밖의 교차는 조합을 그대로 둡니다.</p>
      <p><b>검정 교배.</b> 한쪽 부모에게서 <i>A B</i>를, 다른 쪽 부모에게서 <i>a b</i>를 받은 파리를 <i>aabb</i>와 교배합니다. 유전자가 독립적으로 분리된다면 네 부류는 1 : 1 : 1 : 1이 될 것입니다. 그러나 그렇지 않습니다.</p>
      <table class="data">
        <tr><th>자손</th><th>개체 수</th><th></th></tr>
        ${M.TESTCROSS.map(([g, n, k]) => `<tr><td><i>${g}</i></td><td>${n}</td><td>${k}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`\text{RF} = \frac{${M.TESTCROSS[2][1]} + ${M.TESTCROSS[3][1]}}{${M.TC_N}} = ${M.RF.toFixed(2)}`)}</div>
      <p>RF는 <b>재조합 빈도</b>입니다. <b>지도 단위</b>(센티모건) 1은 재조합 1%이므로, <i>A</i>와 <i>B</i>는 ${+(M.RF * 100).toFixed(1)} 지도 단위만큼 떨어져 있습니다. 멀리 떨어질수록 둘 사이에 교차가 더 많이 생겨 빈도가 높아집니다. 연관되지 않은 유전자의 값인 50%를 넘지는 않습니다.</p>
      <p><b>지도 작성.</b> <i>A</i>–<i>B</i>가 ${M.MAP3.AB}, <i>B</i>–<i>C</i>가 ${M.MAP3.BC}, <i>A</i>–<i>C</i>가 ${M.MAP3.AC}이면 ${M.MAP3.AB} + ${M.MAP3.BC} = ${M.MAP3.AC}이므로 순서는 <i>A</i>–<i>B</i>–<i>C</i>입니다.</p>`,
    cam: { target: [ST.link, -1.1, 0], az: 0, el: 4, dist: 29 }, lit: 'crossPoint', look: {}, scene: 'link',
    fig: "교차가 일어나는 위치",
  },
  {
    kicker: '5.4', title: "반성 유전자", sub: "아들은 어머니에게서 X를 받는다",
    body: `
      <p class="lede">사람과 초파리에서 암컷은 XX, 수컷은 XY입니다. X 염색체에 있는 유전자는 <b>X 연관</b>이라고 하며, 작은 Y 염색체에는 유전자가 거의 없습니다.</p>
      <p>수컷은 X가 하나뿐이므로 우성이든 열성이든 가진 대립유전자가 그대로 나타납니다. 암컷은 두 X가 모두 그 대립유전자를 가질 때만 X 연관 열성 형질이 나타나며, 하나만 가지면 <b>보인자</b>입니다.</p>
      <p><b>모건의 파리.</b> 흰 눈(<i>r</i>)은 X 연관 열성 대립유전자입니다. 보인자 암컷 X<sup><i>R</i></sup>X<sup><i>r</i></sup> × 붉은 눈 수컷 X<sup><i>R</i></sup>Y:</p>
      <table class="data">
        <tr><th></th><th>딸</th><th>아들</th></tr>
        <tr><td>붉은 눈</td><td>모두(절반은 보인자)</td><td>절반</td></tr>
        <tr><td>흰 눈</td><td>없음</td><td>절반</td></tr>
      </table>
      <p>아버지는 모든 딸에게 X를, 모든 아들에게 Y를 줍니다. 그래서 X 연관 열성 형질은 수컷에서 훨씬 흔하고, 대개 보인자 어머니를 통해 아들에게 전해지며, 아버지에서 아들로는 절대 전해지지 않습니다.</p>
      <p>사람의 예: 적록 색맹과 혈우병.</p>`,
    cam: { target: [ST.sex + 0.1, 0.1, 0], az: 0, el: 4, dist: 24 }, lit: 'eyes', look: {}, scene: 'sex',
    fig: "Xᴿ Xʳ × Xᴿ Y",
  },
  {
    kicker: '5.4', title: "단순 우성을 넘어서", sub: "다양한 유전 양상",
    body: `
      <p class="lede">멘델의 비는 유전자 하나, 대립유전자 둘, 우성 하나, 형질 하나를 가정합니다. 많은 형질이 이 가정 중 하나를 벗어납니다.</p>
      <table class="data">
        <tr><th>양상</th><th>일어나는 일</th><th>예</th></tr>
        <tr><td><b>불완전 우성</b></td><td>이형접합체가 중간 형질을 보임</td><td>붉은 금어초 × 흰 금어초는 분홍색을 낳고, F<sub>2</sub>는 붉은색 1 : 분홍색 2 : 흰색 1</td></tr>
        <tr><td><b>공우성</b></td><td>두 대립유전자가 모두 완전히 나타남</td><td><i>I<sup>A</sup>I<sup>B</sup></i>: AB형 혈액형</td></tr>
        <tr><td><b>복대립유전자</b></td><td>집단에 대립유전자가 둘보다 많음</td><td>ABO식: <i>I<sup>A</sup></i>, <i>I<sup>B</sup></i>, <i>i</i></td></tr>
        <tr><td><b>다유전자 형질</b></td><td>여러 유전자의 효과가 더해짐</td><td>사람의 키, 피부색</td></tr>
        <tr><td><b>다면발현</b></td><td>한 유전자가 여러 형질에 영향을 줌</td><td>낫 모양 적혈구 대립유전자</td></tr>
      </table>
      <p><b>다유전자 형질.</b> 그림에서는 세 유전자가 각각 대문자 대립유전자마다 형질을 한 단위씩 더합니다. <i>AaBbCc</i> × <i>AaBbCc</i>는 똑같이 일어날 수 있는 조합이 64가지이며, 대문자 대립유전자의 수는 종 모양으로 분포합니다(${M.POLY_COUNTS.join(' : ')}). 유전자가 더 많아지고 환경까지 작용하면 계단이 흐려져 연속 변이가 됩니다.</p>
      <p><b>다면발현.</b> 낫 모양 적혈구 대립유전자는 헤모글로빈의 아미노산 하나를 바꿉니다. 그 영향으로 낫 모양 적혈구, 빈혈, 통증, 여러 장기의 손상이 생기고, 이형접합체에서는 말라리아에 대한 저항성이 생깁니다.</p>
      <p>이런 형질은 멘델의 비를 따르지 않습니다. 3 : 1이나 9 : 3 : 3 : 1에 대한 카이제곱 검정은 이를 기각할 것입니다.</p>`,
    cam: { target: [ST.poly, -0.1, 0], az: 0, el: 4, dist: 25 }, lit: 'polyDots', look: {}, scene: 'poly',
    fig: "세 유전자의 효과가 더해진다",
  },
  {
    kicker: '5.4', title: "핵 밖의 유전자", sub: "미토콘드리아는 난자를 통해 전달된다",
    body: `
      <p class="lede">미토콘드리아와 엽록체는 자체 DNA를 가지고 있습니다. 이들의 유전자는 멘델의 법칙을 따르지 않습니다.</p>
      <p>이 세포소기관은 감수 분열로 나뉘지 않습니다. 세포질과 함께 딸세포와 생식세포에 무작위로 나누어집니다.</p>
      <p>사람을 포함한 동물에서 접합자의 미토콘드리아는 난자에서 옵니다. 정자는 핵을 가져오고, 중편에 있는 소수의 미토콘드리아는 난자 안에서 파괴됩니다. 따라서 미토콘드리아 DNA에 암호화된 형질은 <b>모계 유전</b>됩니다.</p>
      <table class="data">
        <tr><th>형질을 가진 부모</th><th>그 형질을 물려받을 수 있는 자녀</th></tr>
        <tr><td>어머니</td><td>아들과 딸</td></tr>
        <tr><td>아버지</td><td>없음</td></tr>
      </table>
      <p>예: 레베르 유전성 시신경병증은 미토콘드리아 유전자의 돌연변이로 시력을 잃는 병입니다.</p>
      <p>식물에서는 엽록체가 세포에 무작위로 나뉘어 잎에 초록색과 흰색의 얼룩(무늬)이 생길 수 있습니다.</p>`,
    cam: { target: [ST.mito + 1.4, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'eggMito', look: {}, scene: 'mito',
    fig: "수정, 그리고 누구의 미토콘드리아인가",
  },
  {
    kicker: '5.5', title: "환경이 표현형에 미치는 영향", sub: "하나의 유전자형, 둘 이상의 표현형",
    body: `      <p class="lede">표현형은 유전자와 환경이 함께 만든다. 하나의 유전자형이 환경에 따라 서로 다른 표현형을 나타내는 것을 <b>표현형 가소성</b>이라고 한다.</p>
      <p><b>온도와 성별.</b> 많은 거북은 성염색체가 없으며, 발생 중인 알의 온도가 성별을 결정한다. 그림의 모형 종에서는 알이 전환 온도 ${M.TSD.pivot} °C보다 낮으면 대부분 수컷으로, 높으면 대부분 암컷으로 부화한다. 27 °C에서는 ${pct(M.female(27))}가 암컷이고, 31 °C에서는 ${pct(M.female(31))}이다.</p>
      <table class="data">
        <tr><th>환경</th><th>영향</th></tr>
        <tr><td>토양 pH</td><td>수국은 산성 토양에서는 파란색, 알칼리성 토양에서는 분홍색 꽃이 핀다</td></tr>
        <tr><td>온도</td><td>히말라야토끼는 피부가 차가운 곳(귀, 코, 발)에서 털이 검게 자란다</td></tr>
        <tr><td>계절</td><td>북극여우는 겨울에는 흰 털, 여름에는 갈색 털이 난다</td></tr>
        <tr><td>식단</td><td>페닐알라닌이 적은 식단은 PKU의 지적 장애를 예방한다</td></tr>
        <tr><td>영양</td><td>사람의 키</td></tr>
      </table>
      <p>토끼의 색소 효소는 온도에 민감하여 몸이 차가운 곳에서만 작용한다. 식단을 바꿔도 PKU 유전자형은 변하지 않지만, 표현형은 달라진다.</p>`,
    cam: { target: [ST.env, 0.4, 0], az: 0, el: 4, dist: 28 }, lit: 'eggs', look: {}, scene: 'env',
    fig: "부화 온도가 성을 결정한다",
  },
  {
    kicker: '5.6', title: "염색체와 비분리", sub: "감수 분열이 잘못 분배될 때",
    body: `      <p class="lede">유전자는 염색체 위에 있고, 감수 분열에서 염색체가 움직이는 방식이 멘델의 법칙을 설명한다. 이것이 <b>염색체설</b>이다. 이 움직임에 문제가 생기면 배우자의 염색체 수가 달라진다.</p>
      <p><b>비분리</b>는 분리되지 않는 현상이다. 감수 분열 I에서는 상동 염색체가, 감수 분열 II에서는 자매 염색 분체가 분리되지 않는다.</p>
      <table class="data">
        <tr><th>비분리 시기</th><th>생식세포</th></tr>
        <tr><td>감수 분열 I</td><td><i>n</i> + 1 두 개, <i>n</i> − 1 두 개</td></tr>
        <tr><td>감수 분열 II (세포 하나)</td><td><i>n</i> 두 개, <i>n</i> + 1 한 개, <i>n</i> − 1 한 개</td></tr>
      </table>
      <p><i>n</i> + 1 생식세포가 정상 생식세포와 수정하면 <b>삼염색체성</b>(2<i>n</i> + 1)이 되고, <i>n</i> − 1 생식세포가 수정하면 <b>일염색체성</b>(2<i>n</i> − 1)이 된다.</p>
      <table class="data">
        <tr><th>질환</th><th>염색체</th></tr>
        <tr><td>다운 증후군, 21번 삼염색체성</td><td>${M.ND.human.trisomy21}</td></tr>
        <tr><td>터너 증후군, X 하나</td><td>${M.ND.human.turner}, X</td></tr>
        <tr><td>클라인펠터 증후군</td><td>${M.ND.human.klinefelter}, XXY</td></tr>
      </table>
      <p>염색체 수의 다른 변화는 대부분 출생 전에 치명적이다. 21번 삼염색체성의 위험은 어머니의 나이가 많을수록 높아진다.</p>`,
    cam: { target: [ST.nd, 0, 0], az: 0, el: 3, dist: 31 }, lit: 'ndChroms', look: {}, scene: 'nd',
    fig: "감수 분열 I에서의 비분리",
  },
  {
    kicker: '5.6', title: "가계도와 인간의 유전 질환", sub: "가계에서 유전 양상 읽기",
    body: `      <p class="lede"><b>가계도</b>는 한 가족 안에서 형질이 어떻게 나타나는지 보여 준다. 네모는 남성, 동그라미는 여성, 색칠한 기호는 형질을 나타내는 사람이다. 가로선은 부모를 잇고, 세로선은 자녀로 이어진다.</p>
      <p><b>풀이 과정.</b> II-2는 형질을 나타내지만 그의 부모는 그렇지 않다. 따라서 이 형질은 열성이고, 그는 <i>aa</i>이다. 부모는 각각 그에게 <i>a</i>를 주었으면서 <i>A</i>를 나타냈으므로 둘 다 <i>Aa</i>이다. 그의 자녀는 형질을 나타내지 않지만 그에게서 <i>a</i>를 받았으므로 <i>Aa</i>이다.</p>
      <p>형질을 나타내지 않는 그의 누이 II-1은 <i>AA</i> 또는 <i>Aa</i>이다. <i>Aa</i> × <i>Aa</i>의 자녀 중 형질을 나타내지 않는 자녀에서 <i>Aa</i>일 확률은 3분의 2이다.</p>
      <div class="eq">${tex(String.raw`P(Aa \mid \text{unaffected}) = \frac{2/4}{3/4} = \frac{2}{3}`)}</div>
      <table class="data">
        <tr><th>유형</th><th>특징</th><th>예</th></tr>
        <tr><td>상염색체 열성</td><td>세대를 건너뛰어 나타남. 정상 부모에게서 형질을 나타내는 자녀가 태어남</td><td>낭포성 섬유증, 낫 모양 적혈구 빈혈증</td></tr>
        <tr><td>상염색체 우성</td><td>형질을 나타내는 사람은 모두 형질을 나타내는 부모가 있음</td><td>헌팅턴병</td></tr>
        <tr><td>X 연관 열성</td><td>대부분 남성이며, 보인자인 어머니를 통해 전달됨</td><td>혈우병</td></tr>
        <tr><td>미토콘드리아</td><td>어머니에게서 모든 자녀에게 전달됨</td><td>LHON</td></tr>
      </table>
      <p>유전자 검사와 상담은 윤리적, 사회적, 의학적 문제를 낳는다. 결과를 누가 알아야 하는지, 그 결과를 어떻게 활용할지가 그것이다.</p>`,
    cam: { target: [ST.ped - 0.6, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'pedAffected', look: {}, scene: 'ped',
    fig: "상염색체 열성 가계도",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const stage = s => M.stageOf(M.phase(s.c, M.MEIOSIS.run));
const filledOf = (s, tm, run, n) => { const u = M.phase(s.c, run), pu = M.resetting(u) ? 0 : u; return Math.max(0, Math.min(n, Math.floor((pu - tm.start - tm.dur * 0.75) / tm.step) + 1)); };
export const PLATES = {
  cell: { text: "세포와 각 분열 후의 딸세포. 2n 세포 하나는 감수 분열 I 후 두 개, 감수 분열 II 후 네 개의 세포가 된다.", facts: s => { const k = stage(s); return [['stage', M.STAGES[k][2]], ['cells', `${M.COUNTS[k][0]}`], ["세포당 염색체 수", `${M.COUNTS[k][1]}`]]; } },
  homologs: { text: "두 쌍의 상동 염색체, 긴 것과 짧은 것. 각 염색체는 감수 분열 II에서 분리되기 전까지 두 개의 자매 염색 분체로 이루어져 있다.", facts: s => { const k = stage(s); return [["염색체당 염색분체 수", `${M.COUNTS[k][2]}`], ["세포당 DNA 양", `${M.DNA[k]} × 생식세포의`], ["사람의 경우", `2n = ${H2}, n = ${HN}`]]; } },
  tetrad: { text: "전기 I의 상동 염색체 한 쌍: 염색 분체 네 개, 빨간색 자매 둘과 파란색 둘. 유전자 A와 B는 빨간 상동 염색체에, a와 b는 파란 상동 염색체에 있다.", facts: () => [['chromatids', '4'], ['homologues', '2']] },
  chiasma: { text: "교차: 빨간 염색 분체와 파란 염색 분체가 같은 지점에서 끊어져 서로 이어지며, 그 아래 부분 전체를 맞바꾼다.", facts: () => M.CROSS_OUT.map(([g, k]) => [g, k]) },
  assortPairs: { text: "중기 I의 두 쌍의 상동 염색체. 한 쌍의 빨간 염색체가 어느 쪽을 향하는지는 무작위이며, 다른 쌍과 무관하다.", facts: s => [['now', M.orient(M.phase(s.c, M.ASSORT.run)) < 0.5 ? "A와 B, a와 b" : "A와 b, a와 B"], ['pairs', '2'], ['arrangements', '2']] },
  gameteTypes: { text: "네 종류의 생식세포. 배열 하나마다 두 종류가 생기며, 감수 분열이 많이 일어나면 네 종류가 모두 같은 비율로 나타난다.", facts: () => [['kinds', `2² = ${M.gameteKinds(2)}`], ["사람, n = 23", big(M.HUMAN_GAMETES)]] },
  monoGametes: { text: "Rr 식물의 생식세포: 상동 염색체가 감수 분열 I에서 분리되므로 절반은 R, 절반은 r를 가진다. 빨강: R, 흰색: r.", facts: () => [['P(R)', '1/2'], ['P(r)', '1/2']] },
  monoCells: { text: "각 칸은 수정 한 번을 나타내며 확률은 모두 같다. 난자에서 대립유전자 하나, 정자에서 하나를 받는다.", facts: s => [['filled', `4개 중 ${filledOf(s, M.MONO, M.MONO.run, 4)}개`], ['genotypes', "1 RR : 2 Rr : 1 rr"]] },
  monoSeeds: { text: "자손의 씨앗. RR과 Rr는 둥글고, rr는 주름진 모양이다.", facts: () => [['round', '3/4'], ['wrinkled', '1/4'], ["멘델", `${big(M.MENDEL[0].D)} : ${big(M.MENDEL[0].R)}`]] },
  diGametes: { text: "RrYy 식물의 네 종류 생식세포는 두 유전자가 서로 다른 염색체에 있으므로 각각 4분의 1이다. 빨간 공은 우성 대립유전자 R과 Y이다.", facts: () => M.DI_GAMETES.map(g => [g, '1/4']) },
  diCells: { text: "확률이 같은 열여섯 가지 수정, 각각 1/4 × 1/4 = 1/16.", facts: s => [['filled', `16 중 ${filledOf(s, M.DI, M.DI.run, 16)}`]] },
  diSeeds: { text: "자손. 모양: 둥글거나 주름짐. 색: 흰색은 노란색, 회색은 초록색을 뜻한다.", facts: () => CLS.map((c, k) => [c, `${M.DI_COUNTS[k]}/16`]) },
  diBars: { text: "사각형에서 센 네 가지 표현형: 9 : 3 : 3 : 1.", facts: () => CLS.map((c, k) => [c, `${M.DI_COUNTS[k]}`]) },
  observed: { text: "양성잡종 교배 F₂에 대한 멘델의 개수로, 그림이 진행되는 동안 센 값이다.", facts: () => CLS.map((c, k) => [c, `${M.OBS[k]}`]) },
  expected: { text: "같은 수의 씨앗에 대해 9 : 3 : 3 : 1이 예측하는 값: 전체에 9/16, 3/16, 3/16, 1/16을 각각 곱한 값.", facts: () => CLS.map((c, k) => [c, `${M.EXP[k]}`]) },
  chiBar: { text: "χ² = Σ (o − e)²/e를 p = 0.05에서 자유도 3의 임계값과 비교한다. 선 아래: 귀무가설을 기각하지 못한다.", facts: () => [['χ²', f(M.CHI2)], ["임곗값", `${M.CRIT[3]}`], ['conclusion', "기각하지 못함"]] },
  linkChroms: { text: "각 상동 염색체의 염색 분체 하나씩: 빨간색에 A와 B, 파란색에 a와 b. 교차는 그 오른쪽 부분 전체를 맞바꾼다.", facts: s => { const [ev] = M.linkEvent(s.c), x = M.XO[ev]; return [["교차 위치", f(x, 1)], ["A의 위치", `${M.LINK.A}`], ["B의 위치", `${M.LINK.B}`], ['result', M.xoBetween(x) ? 'recombinant' : 'parental']]; } },
  crossPoint: { text: "이번 감수 분열에서 교차가 일어나는 위치. 두 유전자 사이에서 일어난 교차만 유전자를 재조합하므로, 멀리 떨어진 유전자일수록 더 자주 재조합된다.", facts: s => { const [ev] = M.linkEvent(s.c), x = M.XO[ev]; return [["A와 B 사이", M.xoBetween(x) ? 'yes' : 'no']]; } },
  testcross: { text: "AaBb 초파리와 aabb의 검정 교배. 부모형이 재조합형보다 훨씬 많다. 이 유전자들은 연관되어 있다.", facts: () => [['recombinants', `${M.TC_REC} of ${M.TC_N}`], ['frequency', pct(M.RF)], ['distance', `${+(M.RF * 100).toFixed(1)} 지도 단위`]] },
  sexGametes: { text: "어머니의 난자는 Xᴿ 또는 Xʳ를 가지고, 아버지의 정자는 Xᴿ 또는 Y를 가진다.", facts: () => [['eggs', "Xᴿ, Xʳ"], ['sperm', "Xᴿ, Y"]] },
  sexCells: { text: "각각의 수정. 아버지의 X를 가진 난자는 딸이 되고, Y를 가진 난자는 아들이 된다.", facts: s => [['filled', `4개 중 ${filledOf(s, M.SEX, M.SEX.run, 4)}개`]] },
  eyes: { text: "자손의 눈: 빨간색 또는 흰색. 딸은 모두 눈이 빨갛고, 아들은 절반이 흰색이다.", facts: () => [['daughters', "모두 붉은색"], ['sons', "1/2 붉은색, 1/2 흰색"]] },
  polyDots: { text: "각 점은 확률이 같은 64가지 자손 중 하나이며, 대문자 대립유전자의 수에 해당하는 열에 놓인다.", facts: s => { const u = M.phase(s.c, M.POLY.run); return [['fallen', `${M.polyFallen(M.resetting(u) ? 0 : u)} of ${M.POLY_N}`]]; } },
  polyExpected: { text: "기댓값: 6번 뽑을 때 대문자 대립유전자 k개를 얻는 방법의 수.", facts: () => M.POLY_COUNTS.map((n, k) => [`${k} capitals`, `${n}/64`]) },
  egg: { text: "난자: 핵과 접합자가 처음 갖는 모든 세포질.", facts: () => [['gives', "핵, 세포질, 미토콘드리아"]] },
  eggMito: { text: "난자의 미토콘드리아는 각각 자신의 DNA를 가지고 있다. 자손이 물려받는 미토콘드리아는 이것뿐이다.", facts: () => [["그림에서", `${M.MITO.egg}`]] },
  sperm: { text: "정자. 머리가 아버지의 핵을 난자 속으로 운반하며, 꼬리는 밖에 남는다.", facts: () => [['gives', "반수체 핵"]] },
  spermMito: { text: "정자의 미토콘드리아는 꼬리에 에너지를 공급하는 중편에 있다. 난자 안에서는 파괴된다.", facts: s => [['left', `${Math.round(100 * M.spermMitoLeft(M.phase(s.c, M.MITO.run)))}%`]] },
  tsdCurve: { text: "전환 온도가 29 °C인 모형 거북에서 부화 온도에 따라 암컷으로 부화하는 알의 비율.", facts: s => { const T = M.tsdT(s.c); return [['temperature', `${f(T, 1)} °C`], ['female', pct(M.female(T))]]; } },
  eggs: { text: "표시된 온도에서 부화시킨 한 배의 알: 빨강은 암컷, 파랑은 수컷으로 부화한다. 유전자는 같고 온도가 성별을 결정한다.", facts: s => { const T = M.tsdT(s.c), n = Math.round(M.TSD.clutch * M.female(T)); return [['female', `${n}`], ['male', `${M.TSD.clutch - n}`]]; } },
  ndCell: { text: "분열하는 세포와 그 딸세포. 감수 분열 I에서 비분리가 일어나면 한 딸세포는 상동 염색체 둘을 모두 갖고, 다른 딸세포는 하나도 갖지 못한다.", facts: () => [['gametes', "n + 1, n + 1, n − 1, n − 1"]] },
  ndChroms: { text: "감수 분열 I에서 분리되지 않는 상동 염색체 한 쌍: 둘 다 같은 극으로 간다. 이후 감수 분열 II에서는 자매 염색 분체가 평소처럼 분리된다.", facts: () => [["사람의 경우", "21번 삼염색체성: 염색체 47개"]] },
  pedUnaffected: { text: "형질을 나타내지 않는 사람: 유전자형 AA 또는 Aa. 일부는 가족 관계로부터 보인자임을 알 수 있다.", facts: () => M.PEOPLE.filter(p => !p.aff).map(p => [p.id, p.g]) },
  pedAffected: { text: "II-2는 형질을 나타내며 유전자형은 aa이지만, 그의 부모는 둘 다 형질을 나타내지 않는다. 이것이 열성 형질의 특징이다.", facts: () => [['genotype', 'aa']] },
  pedWork: { text: "유전자형을 알아내는 순서: 먼저 형질을 나타내는 아들, 다음 그의 부모, 그다음 그의 자녀.", facts: () => M.PEOPLE.map(p => [p.id, p.g]) },
};
