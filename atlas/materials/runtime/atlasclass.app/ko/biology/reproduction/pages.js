// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const day = s => M.cycDay(s.c);

export const PAGES = [
  {
    kicker: "12장", title: "재생", sub: "새로운 생물을 유성 및 무성으로 만들기",
    body: `
      <p class="lede">살아 있는 모든 생물은 저마다 번식에 성공한 조상의 끊이지 않는 계보에서 나왔습니다. 이 단원은 그 방법을 다룹니다.</p>
      <p>그림에서 정자(파란색)가 난자(빨간색)를 향해 헤엄칩니다. 하나만 수정시키며, 그 결과로 생긴 세포는 양쪽 부모에게서 한 벌씩 염색체를 받습니다.</p>
      <p>이 단원은 유성 생식에 왜 <b>감수 분열</b>이 필요한지에서 시작하여, 사람의 생식계, 난자와 정자, <b>월경 주기</b>를 움직이는 호르몬으로 이어집니다. 그다음에는 수정과 IVF, 그리고 꽃식물에서의 같은 이야기인 꽃가루받이, 수정, 씨, 발아를 다룹니다. 두 개의 HL 페이지로 단원을 마칩니다. 임신 호르몬과 출산을 이끄는 양성 피드백입니다.</p>`,
    cam: { target: [ST.open + 0.3, 0.2, 0], az: 8, el: 10, dist: 30 }, lit: 'sperm', look: {}, scene: 'open',
    fig: "난자를 향해 헤엄치는 정자",
  },
  {
    kicker: "D3.1 · IB 생물", title: "유성 생식과 무성 생식", sub: "부모가 하나인가 둘인가",
    body: `
      <p class="lede"><b>무성</b> 생식에서는 부모 하나가 체세포 분열로 자손을 만들기 때문에 자손은 부모와, 그리고 서로와 유전적으로 같은 <b>클론</b>입니다. <b>유성</b> 생식에서는 두 배우자가 융합하며 자손은 양쪽 부모와도, 서로와도 다릅니다.</p>
      <table class="data">
        <tr><th></th><th>무성</th><th>유성</th></tr>
        <tr><td>부모</td><td>하나</td><td>보통 둘</td></tr>
        <tr><td>세포 분열</td><td>체세포 분열</td><td>배우자를 만드는 감수 분열</td></tr>
        <tr><td>자손</td><td>동일함</td><td>유전적으로 다양함</td></tr>
        <tr><td>속도</td><td>빠름: 모든 개체가 번식할 수 있음</td><td>더 느림: 짝이 필요하고 절반만 직접 자손을 낳음</td></tr>
      </table>
      <p>무성 생식은 빠르고 짝이 필요 없으며, 안정된 장소에 잘 맞는 생물은 그 적합성을 그대로 물려줍니다. 예: 분열하는 세균, 출아하는 효모, 딸기 기는줄기, 여름의 진딧물.</p>
      <p>유성 생식은 더 느리고 비용이 더 들지만, 그것이 만드는 <b>변이</b> 덕분에 새로운 질병처럼 클론 집단을 몰살시킬 환경 변화에서도 일부 자손은 살아남을 수 있습니다. 유성 생식이 그토록 흔한 까닭에 대한 일반적인 설명입니다.</p>`,
    cam: { target: [ST.modes + 0.25, 0.4, 0], az: 0, el: 8, dist: 35 }, lit: 'sexual', look: {}, scene: 'modes',
    fig: "클론과 새로운 조합",
  },
  {
    kicker: "D3.1 · IB 생물", title: "유성 생식에서의 감수 분열", sub: "염색체 수를 반으로 줄이기",
    body: `
      <p class="lede">2배체 세포 두 개가 그냥 융합하면 염색체 수가 세대마다 두 배가 됩니다. <b>감수 분열</b>이 이를 막습니다. 수를 절반으로 줄여 배우자가 <b>반수체</b>가 되고 수정이 2배체 수를 회복시킵니다.</p>
      <div class="eq">${tex(String.raw`\underbrace{n}_{\text{egg}} + \underbrace{n}_{\text{sperm}} = \underbrace{2n}_{\text{zygote}}\qquad n = ${M.HUMAN.n}\ \text{in humans}`)}</div>
      <p>그림에서 <b>상동 염색체</b> ${M.MEI.pairs}쌍(어머니에게서 온 것은 빨간색, 아버지에게서 온 것은 파란색)을 가진 세포가 두 번 분열합니다.</p>
      <ul>
        <li><b>감수 분열 I</b>: 상동 염색체가 짝을 지어 부분을 맞바꾸고(<b>교차</b>), 쌍이 분리됩니다. 각 쌍은 다른 쌍과 독립적으로 늘어서므로 어느 상동 염색체가 어느 세포로 가는지는 무작위입니다. <b>독립 분리</b>입니다.</li>
        <li><b>감수 분열 II</b>: 각 염색체의 자매 염색 분체가 분리되어 반수체 세포 네 개가 만들어집니다.</li>
      </ul>
      <p>독립 분리만으로도 배우자는 2<sup>n</sup>가지가 나옵니다. 사람의 경우</p>
      <div class="eq">${tex(String.raw`2^{${M.HUMAN.n}} = ${big(M.COMBOS).replace(/,/g, '{,}')}`)}</div>
      <p>이며, 교차가 더 보태기 전에도 두 부모는 약 ${f(M.ZYGOTES / 1e13, 1)} × 10<sup>13</sup>가지의 서로 다른 접합자를 만들 수 있습니다. 어느 정자가 어느 난자를 만나는지의 무작위 수정이 다양성을 다시 곱합니다.</p>`,
    cam: { target: [ST.meiosis, 0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'homologs', look: {}, scene: 'meiosis',
    fig: "감수 분열: 상동 염색체 2쌍",
  },
  {
    kicker: "D3.1 · IB 생물", title: "남성 생식계", sub: "정자를 만들어 전달하기",
    body: `
      <p class="lede">남성 생식계는 엄청난 수의 정자를 만들고, 보관하고, 액체를 더하고, 여성 생식계로 전달합니다.</p>
      <table class="data">
        <tr><th>부위</th><th>기능</th></tr>
        <tr><td>고환</td><td>세정관에서 감수 분열로 정자를 만들고 테스토스테론을 분비합니다</td></tr>
        <tr><td>음낭</td><td>정자 생산에 필요한 대로 고환을 몸 밖에 약 ${f(M.SCROTUM.body - M.SCROTUM.testes, 1)} °C 더 시원하게 둡니다</td></tr>
        <tr><td>부고환</td><td>정자가 성숙하고 저장되는 감긴 관입니다</td></tr>
        <tr><td>정관</td><td>사정할 때 정자를 요도로 나릅니다</td></tr>
        <tr><td>정낭과 전립샘</td><td>액체를 더합니다. 에너지원인 과당, 점액, 질의 산을 중화하는 알칼리가 들어 있으며 정자와 액체를 합친 것이 <b>정액</b>입니다</td></tr>
        <tr><td>요도와 음경</td><td>정액(그리고 다른 때에는 소변)을 몸 밖으로 내보냅니다</td></tr>
      </table>
      <p>그림에서 정자는 고환을 떠나 부고환과 정관을 지나고, 정관이 요도와 만나는 곳에서 액체를 모은 뒤 음경을 통해 나갑니다.</p>
      <p>고환에서 나오는 <b>테스토스테론</b>은 출생 전에 남성 생식계의 발달을 시작시키고, 사춘기의 변화를 일으키며, 정자 생산을 유지합니다.</p>`,
    cam: { target: [ST.male + 0.1, -0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'testis', look: {}, scene: 'male',
    fig: "남성 생식계",
  },
  {
    kicker: "D3.1 · IB 생물", title: "여성 생식계", sub: "난자와 배아가 자랄 공간",
    body: `
      <p class="lede">여성 생식계는 난자를 배출하고 정자를 받아들이며, 난자가 수정되면 아홉 달 동안 배아를 보호하고 먹입니다.</p>
      <table class="data">
        <tr><th>부위</th><th>기능</th></tr>
        <tr><td>난소</td><td>난포가 성숙하며 주기마다 하나가 난자를 배출하고, 에스트라디올과 프로게스테론을 분비합니다</td></tr>
        <tr><td>수란관</td><td>난자를 받아 섬모와 근육으로 자궁으로 옮기며, 수정이 일어나는 곳입니다</td></tr>
        <tr><td>자궁</td><td>두꺼운 근육 벽이 내막인 <b>자궁 내막</b>을 둘러싸고 있으며 배아가 착상하는 곳입니다</td></tr>
        <tr><td>자궁 경부</td><td>자궁의 목으로, 출산까지 태아를 붙들고 있습니다</td></tr>
        <tr><td>질</td><td>음경과 정자를 받아들이며 산도입니다</td></tr>
      </table>
      <p>그림에서 오른쪽 난소의 난포가 부풀다가 터지고(<b>배란</b>), 난자는 수란관으로 쓸려 들어가며, 난포의 남은 부분은 <b>황체</b>가 됩니다.</p>
      <p>여자아이는 평생 쓸 난자를 모두, 약 백만 개를 감수 분열 도중의 세포로 가지고 태어납니다. 약 ${M.OVULATIONS.from}세에서 ${M.OVULATIONS.to}세까지 ${M.CYCLE_DAYS}일쯤마다 한 번 배란하면 최대로 배출하는 수는 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\frac{(${M.OVULATIONS.to} - ${M.OVULATIONS.from}) \times 365.25}{${M.CYCLE_DAYS}} \approx ${M.LIFETIME_EGGS}\ \text{eggs}`)}</div>`,
    cam: { target: [ST.female, -0.4, 0], az: 0, el: 6, dist: 33 }, lit: 'ovary', look: {}, scene: 'female',
    fig: "여성 생식계",
  },
  {
    kicker: "D3.1 · IB 생물", title: "난자와 정자", sub: "매우 다른 두 가지 배우자",
    body: `
      <p class="lede">두 배우자는 모두 반수체이지만 서로 반대되는 일에 맞게 만들어졌습니다. 난자는 양분을 싣고 가만히 있고, 정자는 거의 아무것도 싣지 않고 헤엄칩니다.</p>
      <table class="data">
        <tr><th></th><th>난자</th><th>정자</th></tr>
        <tr><td>크기</td><td>지름 약 ${M.EGG.d} µm</td><td>길이 약 ${M.SPERM.length} µm, 머리 ${M.SPERM.head[0]} µm</td></tr>
        <tr><td>수</td><td>보통 주기마다 하나</td><td>사정 한 번에 수천만 개</td></tr>
        <tr><td>이동</td><td>수란관이 옮김</td><td>편모로 헤엄침</td></tr>
        <tr><td>특별한 특징</td><td>양분을 저장한 세포질, 피질 과립, 투명대, 난포 세포</td><td>효소가 든 첨체, 미토콘드리아가 든 중편, 적은 세포질</td></tr>
      </table>
      <p>난자를 구로, 정자 머리를 ${M.SPERM.head[0]} × ${M.SPERM.head[1]} × ${M.SPERM.head[1]} µm의 타원체로 봅니다.</p>
      <div class="eq">${tex(String.raw`\frac{V_{\text{egg}}}{V_{\text{head}}} = \frac{\tfrac43\pi(${M.EGG.d / 2})^3}{\tfrac43\pi(${M.SPERM.head[0] / 2})(${M.SPERM.head[1] / 2})^2} \approx ${big(M.VOL_RATIO).replace(/,/g, '{,}')}`)}</div>
      <p>따라서 접합자의 세포질과 미토콘드리아를 포함한 세포 소기관은 거의 모두 난자에서 옵니다. 정자는 핵과 첫 분열을 조직하는 중심체를 보탭니다.</p>`,
    cam: { target: [ST.gametes, 0.2, 0], az: 0, el: 6, dist: 35 }, lit: 'acrosome', look: {}, scene: 'gametes',
    fig: "난자, 그리고 같은 축척과 확대한 정자",
  },
  {
    kicker: "D3.1 · IB 생물", title: "월경 주기", sub: "네 가지 호르몬, 하나의 주기",
    body: `
      <p class="lede">약 ${M.CYCLE_DAYS}일마다 난소는 난자를 성숙시켜 배출하고, 자궁은 배아를 받을 내막을 준비합니다. 네 가지 호르몬이 둘을 조율합니다.</p>
      <table class="data">
        <tr><th>호르몬</th><th>분비 기관</th><th>효과</th></tr>
        ${M.HORMONES.map(([h, from, eff]) => `<tr><td>${h}</td><td>${from}</td><td>${eff}</td></tr>`).join('')}
      </table>
      <ul>
        <li><b>월경</b>(0–5일째): 자궁 내막이 떨어져 나갑니다. FSH가 오르고 있습니다.</li>
        <li><b>난포기</b>: FSH가 난포를 자라게 하고, 난포가 에스트라디올을 분비하여 자궁 내막을 다시 만듭니다.</li>
        <li><b>배란</b>(약 ${M.OVULATION_DAY}일째): 높은 에스트라디올이 LH(와 FSH)의 급증을 일으키고, 난포가 난자를 배출합니다.</li>
        <li><b>황체기</b>: 황체가 프로게스테론을 분비하여 자궁 내막을 두껍게 유지합니다. 배아가 착상하지 않으면 황체가 무너지고 프로게스테론이 떨어져 월경이 다시 시작됩니다.</li>
      </ul>
      <p>그림의 곡선은 예시로 그린 상대적 수준이며, 실제 수준은 사람마다, 주기마다 다릅니다.</p>`,
    cam: { target: [ST.cycle, -0.4, 0], az: 0, el: 3, dist: 35 }, lit: 'lhc', look: {}, scene: 'cycle',
    fig: "한 주기 동안의 호르몬과 자궁 내막",
  },
  {
    kicker: "D3.1 · IB 생물", title: "월경 주기의 피드백", sub: "음성, 다음에 양성, 다시 음성",
    body: `
      <p class="lede">난소의 호르몬이 난소를 조절하는 뇌하수체에 피드백을 주기 때문에 주기는 스스로 돌아갑니다.</p>
      <p>시상 하부가 GnRH를 분비하면 뇌하수체 전엽이 FSH와 LH를 내놓습니다. 이 호르몬들은 혈액을 타고 난소에 이릅니다.</p>
      <table class="data">
        <tr><th>일</th><th>호르몬</th><th>피드백</th><th>결과</th></tr>
        <tr><td>0–11</td><td>에스트라디올(낮음)</td><td>음성</td><td>FSH가 억제되므로 보통 난포 하나만 성숙합니다</td></tr>
        <tr><td>11–14</td><td>에스트라디올(높음)</td><td>양성</td><td>LH 급증, 그다음 배란</td></tr>
        <tr><td>14–28</td><td>프로게스테론</td><td>음성</td><td>FSH와 LH가 낮게 유지됩니다. 내막이 배아를 기다리는 동안 새 난포는 없습니다</td></tr>
      </table>
      <p><b>음성 피드백</b>은 수준을 일정하게 유지합니다. 오르면 그것을 낮추는 반응이 일어납니다. <b>양성 피드백</b>은 변화를 증폭하므로 LH 급증 같은 갑작스러운 사건을 일으키며, 다른 무언가에 의해 끝나야 합니다. 여기서는 배란 자체가 그것입니다.</p>
      <p>황체가 죽으면 프로게스테론이 떨어지고, 억제가 풀리고, FSH가 오르며, 다음 주기가 시작됩니다.</p>`,
    cam: { target: [ST.feedback + 0.4, 0.0, 0], az: 0, el: 6, dist: 31 }, lit: 'feedbackarrow', look: {}, scene: 'feedback',
    fig: "주기 동안의 호르몬 피드백",
  },
  {
    kicker: "D3.1 · IB 생물", title: "수정", sub: "정자 하나, 난자 하나",
    body: `
      <p class="lede">수정은 정자와 난자의 융합입니다. 사람에서는 수란관에서, 보통 배란 후 하루 안에 일어납니다.</p>
      <table class="data">
        <tr><th>단계</th><th></th></tr>
        ${M.FERT_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>정자는 난자 둘레에 모입니다. 하나가 투명대에 결합하면 그 <b>첨체</b>가 효소를 내놓아 길을 소화합니다. 그러면 정자의 막이 난자의 막과 융합하고 정자의 핵이 들어갑니다.</p>
      <p>두 번째 정자가 들어오는 <b>다정자 수정</b>은 염색체 세 벌을 가진 접합자를 만드는데, 이는 정상적으로 발달할 수 없습니다. <b>피질 반응</b>이 이를 막습니다. 피질 과립이 세포외 배출로 내용물을 내놓고, 그 효소가 투명대를 바꾸어 다른 정자가 결합하거나 통과하지 못하게 합니다.</p>
      <p>그다음 난자는 감수 분열 II를 마칩니다. 사람에서는 두 핵이 곧바로 융합하지 않습니다. 막이 분해되고 두 벌의 염색체가 첫 체세포 분열의 방추사 위에서 합쳐져 2배체 접합자가 됩니다.</p>`,
    cam: { target: [ST.fert + 0.2, 0.2, 0], az: 0, el: 6, dist: 32 }, lit: 'fzona', look: {}, scene: 'fert',
    fig: "수정과 피질 반응",
  },
  {
    kicker: "D3.1 · IB 생물", title: "체외 수정", sub: "몸 밖에서 일어나는 수정",
    body: `
      <p class="lede"><b>IVF</b>는 접시 속에서("in vitro", 유리 속에서) 난자와 정자를 만나게 하고 배아를 자궁에 넣어 불임을 치료합니다.</p>
      <ol>
        <li><b>하향 조절</b>: 약이 여성 자신의 주기를 멈추어 시기를 조절할 수 있게 합니다.</li>
        <li><b>과배란</b>: FSH 주사로 여러 난포를 한꺼번에 성숙시키고, hCG(LH처럼 작용) 주사로 성숙을 마무리합니다.</li>
        <li>가는 바늘로 난포에서 난자를 채취합니다.</li>
        <li>난자를 정자와 섞거나, 난자마다 정자 하나를 주입합니다(ICSI).</li>
        <li>배아를 며칠 배양한 뒤, 하나 또는 때로는 둘을 자궁에 넣고 내막을 유지하도록 프로게스테론을 줍니다.</li>
      </ol>
      <p>모든 난자가 끝까지 가는 것은 아닙니다. 예시 주기 하나를 보면 다음과 같습니다.</p>
      <table class="data">
        <tr><th>단계</th><th>수</th></tr>
        ${M.IVF_STAGES.map(([s, n]) => `<tr><td>${s}</td><td>${n}</td></tr>`).join('')}
      </table>
      <p>따라서 성숙한 난자 ${M.IVF.mature}개 중 ${M.IVF.fertilized}개, ${Math.round(M.IVF.fertilized / M.IVF.mature * 100)}%가 수정되었고 그중 절반이 5일째에 이르렀습니다. 남는 배아는 다음 시도를 위해 냉동할 수 있습니다.</p>`,
    cam: { target: [ST.ivf - 0.2, -0.5, 0], az: 0, el: 16, dist: 33 }, lit: 'ivfbars', look: {}, scene: 'ivf',
    fig: "IVF 1회 주기의 난자에서 배아까지",
  },
  {
    kicker: "D3.1 · IB 생물", title: "꽃과 꽃가루받이", sub: "꽃식물의 유성 생식",
    body: `
      <p class="lede">꽃은 식물의 생식 기관입니다. 대부분 두 부분을 모두 가집니다. 화사 위에 꽃밥이 달린 <b>수술</b>(수컷)과, 암술머리, 암술대, 밑씨가 든 씨방으로 이루어진 <b>암술</b>(암컷)입니다.</p>
      <p><b>꽃가루받이</b>는 꽃가루가 꽃밥에서 암술머리로 옮겨 가는 것으로, 보통 곤충이나 바람이 합니다. 곤충이 꽃가루받이하는 꽃은 선명한 꽃잎, 향기, 꿀이 있고, 바람이 하는 꽃은 작고 눈에 띄지 않으며 깃털 모양 암술머리와 엄청난 양의 가벼운 꽃가루가 있습니다.</p>
      <p>그림에서 다른 식물의 꽃가루 알갱이(파란색)가 암술머리(빨간색)에 내려앉아 암술대를 따라 <b>꽃가루관</b>을 키웁니다. 꽃가루관은 수컷 배우자 핵을 밑씨로 나르고, 거기서 암컷 배우자와 수정합니다. 그 뒤 밑씨는 씨가 되고 씨방은 열매가 됩니다.</p>
      <p><b>자가 수분</b>(같은 식물의 암술머리에 꽃가루가 닿음)은 확실하지만 변이가 적은 근친 자손을 낳습니다. <b>타가 수분</b>(다른 식물의 꽃가루)은 유전자를 섞습니다. 많은 식물은 자가 수분을 막습니다. 꽃밥과 암술머리가 다른 때에 성숙하거나, 수꽃과 암꽃이 서로 다른 식물에 있거나, <b>자가 불화합성</b> 유전자가 같은 식물의 암술머리에서 꽃가루관이 자라지 못하게 합니다.</p>`,
    cam: { target: [ST.flower - 0.3, 0.2, 0], az: 0, el: 6, dist: 31 }, lit: 'stigma', look: {}, scene: 'flower',
    fig: "꽃가루받이와 꽃가루관",
  },
  {
    kicker: "D3.1 · IB 생물", title: "씨: 퍼뜨리기와 발아", sub: "밑씨에서 어린 식물까지",
    body: `
      <p class="lede">씨는 양분 저장고를 가진 배 식물이 질긴 껍질인 <b>종피</b> 속에 들어 있는 것입니다. 생장에 알맞은 조건이 될 때까지 휴면 상태로 기다릴 수 있습니다.</p>
      <p><b>퍼뜨리기</b>는 씨를 어버이에게서 멀리 퍼뜨려 싹이 어버이나 서로 경쟁하지 않게 하고, 종이 새로운 곳에 이르게 합니다. 열매는 이에 맞게 적응되어 있습니다. 바람을 위한 날개나 낙하산(그림처럼), 털에 걸리는 갈고리, 동물이 먹고 씨가 배설물로 나오는 육질 열매, 터져 벌어지는 꼬투리가 있습니다.</p>
      <p><b>발아</b>에는 물, 산소, 알맞은 온도가 필요합니다(일부 씨는 빛이나 먼저 겪는 추운 기간도 필요합니다). 먼저 물이 흡수되어 배를 활성화하고, 배가 호르몬 지베렐린을 만들며, 지베렐린이 아밀레이스 생성을 일으킵니다. 아밀레이스는 떡잎의 녹말을 말토스로 분해하여 호기 호흡과 생장에 쓰이게 합니다. <b>유근</b>이 먼저 아래로 자라고, 그다음 <b>유아</b>가 빛을 향해 위로 자라 첫 잎이 열립니다.</p>
      <p>풀이 예: 학급 실험에서 씨 ${M.GERM.sown}개 중 ${M.GERM.germinated}개가 발아했습니다.</p>
      <div class="eq">${tex(String.raw`\frac{${M.GERM.germinated}}{${M.GERM.sown}} \times 100 = ${f(M.GERM_PCT, 1)}\%`)}</div>`,
    cam: { target: [ST.seed + 0.3, 0.3, 0], az: 0, el: 6, dist: 33 }, lit: 'radicle', look: {}, scene: 'seed',
    fig: "발아하는 씨와 날개 달린 열매",
  },
  {
    kicker: "D3.1 · IB 생물 HL", title: "임신 중의 호르몬", sub: "hCG, 그다음은 태반",
    body: `
      <p class="lede">배아가 착상하면 황체가 죽어서는 안 됩니다. 그렇지 않으면 프로게스테론이 떨어져 자궁 내막이 배아와 함께 떨어져 나갑니다.</p>
      <p>배아가 이를 막습니다. 배아의 바깥쪽 세포가 수정 약 1주 뒤부터 <b>hCG</b>(사람 융모성 생식샘 자극 호르몬)를 분비합니다. hCG는 LH처럼 작용하여 황체가 프로게스테론과 에스트로젠을 계속 분비하게 합니다. hCG는 소변으로 나오며, 임신 검사가 검출하는 것이 이것입니다.</p>
      <p>hCG는 (마지막 월경부터 센) ${M.PREG.hcgPeak}주쯤 정점에 이르렀다가 떨어집니다. ${M.PREG.shift[0]}–${M.PREG.shift[1]}주에는 <b>태반</b>이 프로게스테론과 에스트로젠 생산을 넘겨받아 황체가 더 이상 필요하지 않습니다.</p>
      <ul>
        <li><b>프로게스테론</b>은 자궁 내막을 제자리에 두고, 자궁 근육의 수축을 막으며, 에스트로젠과 함께 FSH와 LH를 억제하여 더 이상 난자가 배출되지 않게 합니다.</li>
        <li><b>에스트로젠</b>은 자궁 근육과 유방의 젖샘 성장을 자극하고, 막바지에는 자궁이 옥시토신에 더 민감하게 만듭니다.</li>
      </ul>
      <p>그림의 수준은 상댓값이며 예시입니다.</p>`,
    cam: { target: [ST.preg, -0.2, 0], az: 0, el: 3, dist: 32 }, lit: 'hcgc', look: {}, scene: 'preg',
    fig: "40주 동안의 호르몬 수준",
  },
  {
    kicker: "D3.1 · IB 생물 HL", title: "출산과 양성 피드백", sub: "옥시토신",
    body: `
      <p class="lede">출산은 <b>양성 피드백</b>으로 진행됩니다. 자궁이 수축할 때마다 더 강한 수축이 일어나, 아기가 태어날 때까지 이어집니다.</p>
      <ol>
        <li>만기에 가까워지면 프로게스테론이 자궁을 억누르는 힘이 약해지고, 에스트로젠은 자궁이 옥시토신에 민감해지게 합니다.</li>
        <li>태아의 머리가 자궁 경부를 눌러 늘어나게 합니다. 그곳의 신장 수용기가 신경 자극을 시상 하부로 보냅니다.</li>
        <li><b>뇌하수체 후엽</b>이 <b>옥시토신</b>을 혈액으로 내보냅니다.</li>
        <li>옥시토신은 자궁 벽의 민무늬근을 수축시켜 머리를 자궁 경부에 더 세게 밀어붙입니다.</li>
        <li>늘어남이 커지면 옥시토신이 늘고, 수축이 더 강하고 더 잦아집니다.</li>
      </ol>
      <p>그림에서는 한 번 돌 때마다 수축이 ${M.BIRTH.gain}배 강해지므로(예시 수치), k번 돌고 나면 처음의 ${M.BIRTH.gain}<sup>k</sup>배입니다.</p>
      <div class="eq">${tex(String.raw`${M.BIRTH.gain}^{${M.BIRTH.rounds - 1}} = ${f(M.strength(M.BIRTH.rounds - 1), 2)}`)}</div>
      <p>양성 피드백은 어떤 것도 일정하게 유지하지 못합니다. 무언가가 끝낼 때까지 계속됩니다. 여기서는 출산 자체가 그것입니다. 아기가 나오면 자궁 경부가 더 이상 늘어나지 않고, 자극이 멈추며, 옥시토신이 줄어듭니다.</p>`,
    cam: { target: [ST.birth + 0.6, 0.2, 0], az: 0, el: 6, dist: 35 }, lit: 'oxyt', look: {}, scene: 'birth',
    fig: "옥시토신 피드백 고리",
  },
];

const cyc = s => [['day', f(day(s), 0)], ['phase', M.phaseOf(day(s))]];
export const PLATES = {
  egg: { text: "난자: 양분을 저장한 큰 반수체 세포로 투명대 안에 있습니다.", facts: () => [['diameter', `약 ${M.EGG.d} µm`]] },
  sperm: { text: "정자: 편모를 흔들어 헤엄치는 작은 반수체 세포입니다. 많은 수가 난자에 이르지만 하나만 수정시킵니다.", facts: () => [['length', `약 ${M.SPERM.length} µm`]] },
  asexual: { text: "무성 생식: 부모 하나가 체세포 분열로 분열합니다. 자손은 그 염색체를 그대로 지닌 클론입니다.", facts: s => [['now', M.modeStep(s.c)]] },
  sexual: { text: "유성 생식: 부모 둘이 각각 배우자를 통해 염색체 한 벌씩 줍니다.", facts: s => [['now', M.modeStep(s.c)]] },
  gametes: { text: "배우자: 감수 분열로 만들어진 반수체 세포로, 각각 염색체 한 벌을 가집니다.", facts: () => [] },
  offspring: { text: "자손: 양쪽 부모에게서 한 벌씩 받으므로 어느 쪽과도 다릅니다.", facts: () => [] },
  meicell: { text: "분열하는 세포: 2배체 세포 하나, 감수 분열 I 뒤의 세포 둘, 감수 분열 II 뒤의 반수체 세포 넷.", facts: s => [['now', M.meiStep(s.c)]] },
  homologs: { text: "염색체: 긴 것과 짧은 것의 두 상동 쌍으로, 각 쌍에서 하나씩 양쪽 부모에게서 왔습니다. 각각은 두 자매 염색 분체입니다.", facts: s => [['now', M.meiStep(s.c)], ["배우자의 종류(n = 2)", `${M.combos(M.MEI.pairs)}`]] },
  bladder: { text: "방광은 소변을 저장합니다. 방광에서 나가는 요도는 생식계와 함께 씁니다.", facts: () => [] },
  scrotum: { text: "음낭은 고환을 체강 밖에, 몸보다 약간 시원하게 둡니다.", facts: () => [['testes', `약 ${M.SCROTUM.testes} °C`], ['body', `${M.SCROTUM.body} °C`]] },
  testis: { text: "고환: 세정관에서 감수 분열로 정자가 만들어지고, 세정관 사이의 세포가 테스토스테론을 분비합니다.", facts: () => [] },
  epididymis: { text: "부고환: 정자가 성숙하고 헤엄칠 능력을 얻으며 저장되는 길고 감긴 관입니다.", facts: () => [] },
  spermduct: { text: "정관(수정관): 사정할 때 정자를 요도로 보내는 근육성 관입니다.", facts: () => [] },
  vesicle: { text: "정낭: 정자가 호흡에 쓰는 과당이 풍부한 액체를 분비합니다.", facts: () => [] },
  prostate: { text: "전립샘: 질의 산을 중화하는 데 도움이 되는 알칼리성 액체를 더합니다.", facts: () => [] },
  urethra: { text: "요도는 음경을 지나며 정액을 몸 밖으로 내보냅니다.", facts: () => [] },
  msperm: { text: "정자의 경로: 고환, 부고환, 정관, 요도.", facts: () => [] },
  uterus: { text: "자궁: 내막인 자궁 내막을 둘러싼 두꺼운 민무늬근 벽입니다.", facts: () => [] },
  endometrium: { text: "자궁 내막: 혈관이 풍부한 내막입니다. 주기마다 두꺼워지고 배아가 착상하지 않으면 월경 때 떨어져 나갑니다.", facts: () => [['thickness', `약 ${M.ENDO.low}–${M.ENDO.high} mm(예시)`]] },
  cervix: { text: "자궁 경부: 자궁의 목에 있는 근육 고리입니다.", facts: () => [] },
  vagina: { text: "질: 자궁 경부에서 몸 밖으로 이어지는 근육성 관입니다.", facts: () => [] },
  oviduct: { text: "수란관: 난관 술이 난자를 붙잡고, 섬모와 근육이 자궁 쪽으로 옮깁니다. 수정이 일어나는 곳입니다.", facts: () => [] },
  ovary: { text: "난소: 난포가 성숙해 난자를 배출하고, 난포는 이어서 황체가 됩니다.", facts: () => [["평생 배출되는 난자 수", `최대 약 ${M.LIFETIME_EGGS}`]] },
  fegg: { text: "배란 때 배출되어 수란관을 따라 내려가는 난자.", facts: () => [] },
  egg2: { text: "난자: 세포질에 양분과 배아가 시작할 때 갖는 대부분의 세포 소기관이 들어 있습니다.", facts: () => [['diameter', `약 ${M.EGG.d} µm`], ["정자 머리와 비교한 부피", `약 ${big(M.VOL_RATIO)}배`]] },
  eggnuc: { text: "난자의 반수체 핵: 염색체 23개이며 그중 하나는 X입니다.", facts: () => [] },
  cortical: { text: "피질 과립: 막 바로 아래의 소포입니다. 수정 때 효소를 내놓아 투명대를 단단하게 합니다.", facts: () => [] },
  zona: { text: "투명대: 정자가 결합하고 소화하며 뚫고 지나가야 하는 당단백질 층입니다.", facts: () => [] },
  corona: { text: "방선관: 배란 뒤에도 난자 둘레에 남는 난포 세포입니다.", facts: () => [] },
  scalesperm: { text: "난자와 같은 축척으로 그린 정자.", facts: () => [['length', `약 ${M.SPERM.length} µm`]] },
  spermhead: { text: "정자 머리: 세포질이 거의 없는 반수체 핵입니다. 염색체 23개이며 X 또는 Y를 가집니다.", facts: () => [['head', `약 ${M.SPERM.head[0]} × ${M.SPERM.head[1]} µm`]] },
  acrosome: { text: "첨체: 핵을 덮은 가수 분해 효소의 큰 소포로, 투명대를 소화하려고 방출됩니다.", facts: () => [] },
  midpiece: { text: "중편: 미토콘드리아가 나선으로 감겨 편모를 위해 호기 호흡으로 ATP를 만듭니다.", facts: () => [] },
  flagellum: { text: "꼬리(편모): 미세 소관이 서로 미끄러져 편모를 흔들고 정자를 헤엄치게 합니다.", facts: () => [] },
  fshc: { text: "FSH: 난포를 자라게 합니다. 낮은 에스트라디올이 억제하고, 주기 끝에 프로게스테론이 떨어지면 다시 오릅니다.", facts: s => [...cyc(s), ['FSH', f(M.fsh(day(s)))]] },
  lhc: { text: "LH: 주기 대부분에서는 낮고, 높은 에스트라디올이 일으키는 급증이 배란과 황체 형성을 일으킵니다.", facts: s => [...cyc(s), ['LH', f(M.lh(day(s)))]] },
  e2c: { text: "에스트라디올: 자라는 난포가 분비합니다. 자궁 내막을 다시 만들고 최고점에서 LH 급증을 일으킵니다.", facts: s => [...cyc(s), ['estradiol', f(M.estradiol(day(s)))]] },
  progc: { text: "프로게스테론: 황체가 분비합니다. 자궁 내막을 두껍게 유지하고 FSH와 LH를 억제합니다.", facts: s => [...cyc(s), ['progesterone', f(M.progesterone(day(s)))]] },
  endo: { text: "자궁 내막: 월경 때 떨어져 나가고, 에스트라디올로 다시 만들어지며, 프로게스테론이 두껍게 유지합니다.", facts: s => [...cyc(s), ['thickness', `${f(M.endometrium(day(s)), 1)} mm`]] },
  today: { text: "표시된 주기의 날짜로, 월경 첫날부터 셉니다.", facts: cyc },
  hypothalamus: { text: "시상 하부: GnRH를 분비하여 뇌하수체가 FSH와 LH를 내놓게 자극합니다.", facts: () => [] },
  pituitary: { text: "뇌하수체 전엽: FSH와 LH를 분비합니다. 양은 난소의 피드백으로 정해집니다.", facts: s => [...cyc(s), ['FSH', f(M.fsh(day(s)))], ['LH', f(M.lh(day(s)))]] },
  ovary2: { text: "난소: 주기의 전반에는 난포, 후반에는 황체가 있습니다.", facts: cyc },
  uterus2: { text: "자궁: 내막이 에스트라디올과 프로게스테론을 따라갑니다.", facts: s => [['endometrium', `${f(M.endometrium(day(s)), 1)} mm`]] },
  fsharrows: { text: "시상 하부에서 GnRH, 뇌하수체에서 난소로 FSH와 LH. 화살표의 굵기는 수준을 따릅니다.", facts: s => [['FSH', f(M.fsh(day(s)))], ['LH', f(M.lh(day(s)))]] },
  feedbackarrow: { text: "피드백: 난소의 호르몬이 뇌하수체에 되돌아 작용하며, 주기 대부분은 음성, 배란 직전은 양성입니다.", facts: s => { const [h, k] = M.feedbackOf(day(s)); return [...cyc(s), ['hormone', h], ['feedback', k]]; } },
  fegg2: { text: "난자: 2차 난모세포로, 정자가 들어올 때까지 감수 분열 II에서 멈춰 있습니다.", facts: s => [['now', M.fertStep(s.c)]] },
  fzona: { text: "투명대: 첨체 효소가 소화해 정자 하나를 지나가게 한 뒤 피질 반응으로 단단해집니다.", facts: s => [['now', M.fertStep(s.c)]] },
  fsperm: { text: "난자에 도착한 정자들. 먼저 융합한 정자가 들어가고 나머지는 막힙니다.", facts: s => [['now', M.fertStep(s.c)]] },
  acro: { text: "첨체 반응: 첨체가 효소를 투명대에 방출합니다.", facts: () => [] },
  cgran: { text: "피질 반응: 피질 과립이 세포외 배출로 투명대를 바꾸는 효소를 내놓아 다정자 수정을 막습니다.", facts: () => [] },
  pronuclei: { text: "두 배우자에서 한 벌씩 온 두 반수체 염색체 세트가 합쳐져 접합자는 2배체가 됩니다.", facts: () => [['chromosomes', `${M.HUMAN.n} + ${M.HUMAN.n} = ${2 * M.HUMAN.n}`]] },
  dish2: { text: "배양 접시: 난자와 정자를 몸 밖에서 만나게 합니다.", facts: () => [] },
  ivfeggs: { text: "난자, 그다음 배아. 단계마다 일부가 탈락합니다.", facts: s => { const [n, k] = M.IVF_STAGES[M.ivfStage(s.c)]; return [['stage', n], ['number', `${k}`]]; } },
  ivfbars: { text: "예시 IVF 1회 주기에서 각 단계에 도달하는 수.", facts: s => M.IVF_STAGES.map(([n, k]) => [n, `${k}`]) },
  petals: { text: "꽃잎: 곤충이 꽃가루받이하는 꽃에서는 곤충을 끌도록 크고 색이 있습니다.", facts: () => [] },
  sepals: { text: "꽃받침 조각: 꽃이 봉오리였을 때 꽃을 보호했습니다.", facts: () => [] },
  fovary: { text: "씨방: 밑씨를 담고 있습니다. 수정 후 열매로 발달합니다.", facts: () => [] },
  ovules: { text: "밑씨: 각각 암컷 배우자를 담고 있습니다. 수정된 밑씨는 씨가 됩니다.", facts: s => [['now', M.flowerStep(s.c)]] },
  style: { text: "암술대: 암술머리를 받치며 꽃가루관이 그 속을 따라 자랍니다.", facts: () => [] },
  stigma: { text: "암술머리: 꽃가루가 내려앉아 발아하는 끈적한 표면입니다.", facts: s => [['now', M.flowerStep(s.c)]] },
  stamen: { text: "수술: 각각 화사 위에서 꽃가루를 만드는 꽃밥입니다.", facts: () => [] },
  other: { text: "다른 식물의 수술: 그곳의 꽃가루가 타가 수분을 줍니다.", facts: () => [] },
  pollen: { text: "꽃가루 알갱이: 수컷 배우자 핵을 담고 있습니다.", facts: s => [['now', M.flowerStep(s.c)]] },
  ptube: { text: "꽃가루관: 알갱이에서 암술대를 따라 밑씨로 자라며 수컷 배우자를 나릅니다.", facts: s => [['now', M.flowerStep(s.c)]] },
  soil: { text: "토양: 발아에 필요한 물과 공기(산소)를 공급합니다.", facts: () => [] },
  testa: { text: "종피: 씨껍질입니다. 배를 보호하며 씨가 물을 흡수하면 갈라집니다.", facts: s => [['now', M.seedStep(s.c)]] },
  cotyledons: { text: "떡잎: 녹말을 저장하는 씨앗잎으로, 아밀레이스가 소화하여 싹이 광합성을 할 수 있을 때까지 먹여 살립니다.", facts: s => [['now', M.seedStep(s.c)]] },
  radicle: { text: "유근: 배의 뿌리입니다. 먼저 나와 아래로 자라 싹을 고정하고 물을 흡수합니다.", facts: s => [['now', M.seedStep(s.c)]] },
  plumule: { text: "유아: 배의 싹입니다. 빛을 향해 위로 자라 첫 잎이 열립니다.", facts: s => [['now', M.seedStep(s.c)]] },
  water: { text: "물이 먼저 흡수되어 세포에 다시 수분을 공급하고 배의 효소를 활성화합니다.", facts: () => [] },
  winged: { text: "바람에 빙글빙글 돌아 어버이에게서 멀어지는 날개 달린 열매: 바람에 의한 퍼짐.", facts: () => [] },
  shift: { text: "태반이 황체로부터 프로게스테론과 에스트로젠의 공급원 역할을 넘겨받습니다.", facts: () => [['weeks', `${M.PREG.shift[0]}–${M.PREG.shift[1]}`]] },
  hcgc: { text: "hCG: 배아가, 나중에는 태반이 분비합니다. 임신 초기에 황체를 살려 둡니다. 임신 검사가 이를 검출합니다.", facts: s => { const w = M.pregWeek(s.c); return [['week', f(w, 0)], ["hCG(상댓값)", f(M.hcg(w))]]; } },
  progpc: { text: "프로게스테론: 임신 내내 높습니다. 자궁 내막을 유지하고 자궁 수축을 막습니다.", facts: s => { const w = M.pregWeek(s.c); return [['week', f(w, 0)], ["프로게스테론(상댓값)", f(M.progP(w))]]; } },
  estpc: { text: "에스트로젠: 임신 동안 오릅니다. 자궁 근육과 유방을 키우고 자궁이 옥시토신에 반응하도록 준비시킵니다.", facts: s => { const w = M.pregWeek(s.c); return [['week', f(w, 0)], ["에스트로젠(상댓값)", f(M.estrogenP(w))]]; } },
  brain: { text: "시상 하부: 자궁 경부에서 오는 신경 자극을 받아 뇌하수체 후엽에 신호를 보냅니다.", facts: () => [] },
  pituitary2: { text: "뇌하수체 후엽: 시상 하부에서 만들어진 옥시토신을 혈액으로 내보냅니다.", facts: () => [] },
  uterus3: { text: "자궁 벽: 옥시토신에 반응해 수축하는 민무늬근입니다.", facts: s => [['round', `${M.birthRound(s.c) + 1}`], ['strength', f(M.strength(M.birthRound(s.c)))]] },
  fetus: { text: "머리가 아래로 향한 태아. 수축할 때마다 머리가 자궁 경부에 밀립니다.", facts: () => [] },
  cervix2: { text: "자궁 경부: 이곳의 신장 수용기가 머리의 압력을 감지합니다.", facts: () => [] },
  nerve: { text: "신장 수용기에서 시상 하부로 가는 신경 자극: 더 늘어날수록 자극이 많아집니다.", facts: () => [] },
  oxyt: { text: "옥시토신: 혈액을 타고 자궁에 가서 근육을 수축시킵니다. 수축이 강할수록 더 많이 방출됩니다. 양성 피드백입니다.", facts: s => [['round', `${M.birthRound(s.c) + 1}`], ["수축 세기", f(M.strength(M.birthRound(s.c)))]] },
  strength: { text: `라운드별 수축 세기, 매번 ×${M.BIRTH.gain}(예시).`, facts: () => Array.from({ length: M.BIRTH.rounds }, (_, k) => [`round ${k + 1}`, f(M.strength(k))]) },
};
export const PRACTICE = {};   // the paid questions are in problems/reproduction.mjs
