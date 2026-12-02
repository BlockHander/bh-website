// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence, size and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n0 = x => x.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "8장", title: "유전체학과 생명공학", sub: "DNA 읽기, 복사하기, 편집하기",
    body: `
      <p class="lede">1970년에는 아무도 유전자를 읽을 수 없었다. 오늘날에는 사람의 유전체를 약 하루 만에 해독할 수 있고, 그 속의 염기 하나를 의도적으로 바꿀 수도 있다.</p>
      <p>이 단원은 도구들이 등장한 순서를 따라간다. DNA를 원하는 서열에서 자르는 효소, DNA를 복사하는 PCR, DNA를 분리하는 젤, DNA를 읽는 염기 서열 분석, 유전체 전체, 그리고 DNA를 편집하는 CRISPR이다. 각각은 앞 단원들에서 다룬 분자, 즉 염기 짝짓기, 중합효소, 그리고 세균이 바이러스에 맞서는 방어 체계를 바탕으로 한다.</p>`,
    cam: { target: [ST.cut, 0, 0], az: -10, el: 8, dist: 27 }, lit: 'ecoRI', look: {}, scene: 'cut',
    fig: "EcoRI는 GAATTC를 자른다",
  },
  {
    kicker: '8.1', title: "제한 효소와 클로닝", sub: "DNA 자르고 붙이기",
    body: `
      <p class="lede">세균은 짧고 특정한 서열에서 DNA를 자르는 <b>제한 효소</b>로 바이러스에 맞서 스스로를 방어한다. 자신의 DNA는 그 부위를 메틸화하여 보호한다.</p>
      <p><i>E. coli</i>에서 유래한 EcoRI는 ${M.ECORI.site}에서 자른다. 이 부위는 <b>회문 구조</b>이다. 5′→3′ 방향으로 읽으면 두 가닥이 같은 서열을 가리키므로, 효소(이량체이며 절반이 가닥 하나씩을 맡는다)는 두 가닥 모두 G와 A 사이를 자른다. 절단 위치가 어긋나 있어서 각 말단에 단일 가닥의 5′ ${M.OVERHANG} 돌출부가 남는다. 이 <b>끈끈한 말단</b>은 다른 모든 EcoRI 말단과 짝을 이루며, DNA 연결효소가 이를 이어 붙인다. 무작위 서열에서 6염기 부위는 약 4<sup>6</sup> = ${n0(M.EXPECT_EVERY)} bp마다 한 번 나타나고, 4염기 부위는 256 bp마다 나타난다.</p>
      <p>이것이 <b>재조합 DNA</b>의 바탕이다(스탠리 코언과 허버트 보이어, 1973). 유전자와 <b>플라스미드</b> 벡터를 같은 효소로 자르고, 섞어 연결한 뒤, 플라스미드를 세균에 넣는다(<b>형질 전환</b>). 벡터에는 복제 시작점, 플라스미드를 받아들인 세포를 선별하기 위한 항생제 내성 유전자, 그리고 절단 부위가 모인 구역이 있다. 많은 벡터에서 이 부위들은 <i>lacZ</i>α 안에 있다. 삽입 조각이 들어간 플라스미드는 더 이상 β-갈락토시데이스를 만들지 못하므로 X-gal 배지에서 군체가 흰색으로 남고, 삽입 조각이 없는 군체는 파란색이 된다.</p>
      <p>진핵생물의 유전자는 대개 <b>cDNA</b>로 클로닝한다. cDNA는 역전사효소가 mRNA에서 복사한 것이어서 인트론이 없으므로 세균이 발현할 수 있다. <i>E. coli</i>에서 만든 사람 인슐린은 1982년에 승인되었다.</p>`,
    cam: { target: [ST.cut, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'rightEnd', look: {}, scene: 'cut',
    fig: "끈끈한 말단",
  },
  {
    kicker: '8.2', title: "PCR", sub: "중합효소 연쇄 반응",
    body: `
      <p class="lede">캐리 멀리스는 1983년 PCR을 고안했다(노벨상, 1993년). 짧은 프라이머 두 개로 정한 DNA 한 구간을 시험관 안에서 되풀이하여 복사한다.</p>
      <table class="data">
        <tr><th>단계</th><th>온도</th><th>일어나는 일</th></tr>
        <tr><td>${M.PCR.steps[0][0]}</td><td>약 ${M.PCR.steps[0][1]} °C</td><td>두 가닥이 분리된다</td></tr>
        <tr><td>${M.PCR.steps[1][0]}</td><td>약 ${M.PCR.steps[1][1]} °C</td><td>프라이머가 표적 양쪽 끝에서 각 가닥과 짝을 이룬다</td></tr>
        <tr><td>${M.PCR.steps[2][0]}</td><td>약 ${M.PCR.steps[2][1]} °C</td><td>DNA 중합효소가 각 프라이머를 연장한다</td></tr>
      </table>
      <p>주기마다 표적이 두 배가 된다. n번의 주기 뒤에는 사본이 2<sup>n</sup>개가 되고, 30주기를 거치면 분자 하나가 2<sup>30</sup> = ${n0(M.COPIES_30)}개, 즉 약 십억 개가 되며 한두 시간이면 된다. 중합효소는 가열을 견뎌야 하므로, PCR에는 온천에 사는 세균 <i>Thermus aquaticus</i>의 <b>Taq 중합효소</b>를 쓴다. (결합 온도는 프라이머에 따라 달라진다.)</p>
      <p>PCR은 진단, 법의학(피 한 방울의 흔적에서 DNA를 복사함), 클로닝에 쓰인다. <b>정량 PCR</b>은 생성물이 나타나는 주기로부터 시료에 표적이 얼마나 있었는지를 측정하고, <b>RT-PCR</b>은 먼저 RNA를 DNA로 복사하며 RNA 바이러스 검사에 쓰인다.</p>`,
    cam: { target: [ST.pcr, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'copies', look: {}, scene: 'pcr',
    fig: "주기마다 두 배",
  },
  {
    kicker: '8.3', title: "젤 전기 영동", sub: "크기로 DNA 분리하기",
    body: `
      <p class="lede">DNA는 인산 뼈대를 따라 음전하를 띠므로 전기장에서 양극 쪽으로 이동한다. 아가로스 젤을 통과시키면 짧은 조각이 긴 조각보다 빨리 빠져나간다.</p>
      <p>조각이 이동한 거리는 대략 길이의 로그에 따라 줄어들므로, 한 레인에 크기를 아는 <b>사다리</b>를 두면 나머지의 크기를 알 수 있다. 띠는 DNA에 결합하여 자외선이나 청색광에서 빛나는 염료로 본다.</p>
      <p>그림에서 가상의 ${n0(M.INSERT.length)} bp 조각에는 한쪽 끝에서 ${M.INSERT.sites.map(n0).join(' and ')} bp 떨어진 곳에 EcoRI 부위가 있다. 자르지 않으면 띠 하나로, 자르면 ${M.FRAGMENTS.join(', ')} bp의 세 띠로 나타나며, 합하면 ${n0(M.INSERT.length)}이 된다. 효소가 어디를 자르는지 나타낸 것이 <b>제한 지도</b>이다.</p>
      <p><b>서던 블롯</b>(에드윈 서던, 1975)은 젤의 DNA를 막으로 옮기고, 그 서열과 짝을 이루는 표지된 탐침으로 그중 하나의 서열을 찾아낸다. RNA로 같은 일을 하면 노던 블롯, 단백질과 항체로 하면 웨스턴 블롯이다. <b>DNA 지문 분석</b>은 사람마다 다른 반복 서열의 길이를 비교한다. 오늘날 법의학 실험실은 짧은 연쇄 반복 서열을 PCR로 증폭한다.</p>`,
    cam: { target: [ST.gel, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'gelDigest', look: {}, scene: 'gel',
    fig: "사다리, 조각, 소화물",
  },
  {
    kicker: '8.4', title: "염기 서열 분석", sub: "생어에서 사람 유전체까지",
    body: `
      <p class="lede">프레더릭 생어가 1977년에 개발한 방법은 모든 위치에서 멈추는 주형의 복사본을 만든 뒤 길이로 분리한다.</p>
      <p>반응에는 프라이머, DNA 중합효소, 정상 뉴클레오타이드 네 가지, 그리고 <b>다이데옥시뉴클레오타이드</b>(ddNTP)가 각각 조금씩 들어 있다. ddNTP에는 다음 뉴클레오타이드가 연결될 3′ OH가 없으므로, 하나가 더해지는 곳에서 사슬이 끝난다. 각 사슬은 주형이 그 자리에서 요구한 염기의 ddNTP로 끝나며, 사슬이 충분히 많으면 모든 길이가 만들어진다.</p>
      <p>각 ddNTP에는 고유한 형광 염료가 붙어 있다. 모세관이 사슬을 짧은 것부터 길이로 분리하고, 검출기가 각 사슬의 염료를 읽는다. 색의 순서가 곧 5′→3′ 방향의 서열이다. 그림에서 사슬은 ${M.READ}을 읽는다. 한 번에 약 700에서 1,000개의 염기를 읽는다.</p>
      <p>인간 유전체 사업은 생어 방식을 사용하여 2003년에 완료되었다고 선언되었으나 약 8%가 빠져 있었고, 틈이 없는 최초의 서열은 2022년에 나왔다. <b>차세대</b> 방식은 짧은 조각 수억 개를 한꺼번에 읽고, <b>긴 판독</b> 방식(분자 하나씩, 수만 개의 염기)은 반복 서열을 가로지른다. 겹치는 판독 결과는 컴퓨터로 조립한다.</p>`,
    cam: { target: [ST.sanger, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'fragments', look: {}, scene: 'sanger',
    fig: "모든 길이, 분리됨",
  },
  {
    kicker: '8.5', title: "유전체", sub: "서열이 보여 주는 것",
    body: `
      <p class="lede">염기서열이 밝혀진 유전체의 크기는 일부 공생 세균의 200,000 bp 미만에서 일부 식물의 100×10⁹ bp 이상까지 다양합니다. 크기만으로는 복잡성을 알 수 없습니다.</p>
      <table class="data">
        <tr><th>생물</th><th>유전체</th><th>단백질 암호화 유전자</th></tr>
        ${M.GENOMES.map(g => `<tr><td>${g.name === 'E. coli' ? "<i>E. coli</i>" : g.name}</td><td>${M.sizeLabel(g.bp)}</td><td>약 ${n0(g.genes)}</td></tr>`).join('')}
      </table>
      <p>선충은 사람과 유전자 수가 거의 같고, 애기장대는 더 많습니다. 유전체 크기가 복잡성과 비례하지 않는 이 현상이 <b>C값 역설</b>이며, 차이의 대부분은 비암호화 DNA에서 옵니다. 사람 유전체에서 단백질을 암호화하는 부분은 약 ${Math.round(M.HUMAN.coding * 1000) / 10}%뿐이고, 거의 절반은 <b>전이 인자</b>에서 유래했습니다. 나머지에는 인트론, 조절 영역, RNA 유전자, 동원체와 말단소체의 반복 서열이 들어 있습니다.</p>
      <p>유전체를 비교하면 진화 과정에서 보존된 서열, 곧 중요한 서열을 알 수 있습니다. 두 사람의 유전체는 염기 약 ${n0(M.HUMAN.snpEvery)}개당 1개꼴로 다르며, 대부분 <b>단일염기다형성</b>(SNP)입니다. <b>전장 유전체 연관 분석</b>은 수십만 개의 SNP 중에서 어떤 형질이나 질병을 가진 사람에게 더 흔한 것을 찾습니다. 키 같은 양적 형질에서는 효과가 작은 SNP가 수천 개 발견됩니다(7.7). <b>전사체학</b>과 <b>단백질체학</b>은 세포 속 모든 RNA와 단백질을 조사합니다.</p>`,
    cam: { target: [ST.genome, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'geneCount', look: {}, scene: 'genome',
    fig: "크기와 유전자 수",
  },
  {
    kicker: '8.6', title: "CRISPR와 유전체 편집", sub: "세균의 면역계를 다른 용도로 쓰다",
    body: `
      <p class="lede">세균은 유전체의 반복 서열(CRISPR) 사이에 바이러스 DNA 조각을 저장합니다. 이를 복사한 RNA가 뉴클레이스 Cas9를 안내해, 바이러스가 다시 침입하면 일치하는 부분을 자릅니다.</p>
      <p>2012년 제니퍼 다우드나와 에마뉘엘 샤르팡티에는 Cas9에 <b>가이드 RNA</b> 하나만 주면 원하는 DNA를 어디든 자르게 만들 수 있음을 보였습니다(2020년 노벨 화학상). 가이드의 염기 ${M.CRISPR.guide}개가 표적과 짝을 이루고, 절단에는 가이드와 짝을 이루지 않는 가닥에서 표적 바로 뒤에 있는 <b>PAM</b>(NGG)도 필요합니다. Cas9는 PAM 앞 ${M.CRISPR.cutFromPam} bp 지점에서 두 가닥을 모두 잘라 평활 말단을 만듭니다.</p>
      <p>그러면 세포가 끊어진 곳을 수선합니다(6.4). <b>비상동 말단 접합</b>은 염기를 몇 개 더하거나 잃는 일이 잦고, 암호화 서열에서는 대개 해독틀이 밀려 그림처럼 유전자가 작동하지 않게 됩니다. 원하는 변화가 담긴 수선 주형을 넣어 주면 <b>상동 의존 수선</b>이 그것을 복사해 넣을 수 있습니다. 더 새로운 변형은 두 가닥을 모두 자르지 않고 염기 하나만 바꿉니다(염기 편집).</p>
      <p>쓰임새는 연구용 생물의 유전자 제거에서 작물과 의학까지 넓습니다. 2023년에 처음 승인된 CRISPR 치료제는 낫 모양 적혈구 질환(6.1)을 치료하는데, 돌연변이를 고치는 것이 아니라 혈액 줄기세포에서 <i>BCL11A</i> 유전자의 인핸서를 망가뜨려 태아 헤모글로빈이 다시 만들어지게 합니다. 변화가 자손에게 전해지는 배아 편집은 아직 결론이 나지 않은 윤리적 문제를 낳습니다.</p>`,
    cam: { target: [ST.crispr, 0, 0], az: 0, el: 3, dist: 28 }, lit: 'cas9', look: {}, scene: 'crispr',
    fig: "찾기, 자르기, 수선하기",
  },
];

export const PLATES = {
  leftEnd: { text: "EcoRI가 자른 뒤의 왼쪽 조각입니다. 아래쪽 가닥이 위쪽 가닥보다 길게 튀어나와 있습니다. 단일 가닥 돌출 말단입니다.", facts: () => [['site', M.ECORI.site], ['overhang', `5′ ${M.OVERHANG}`]] },
  rightEnd: { text: "오른쪽 조각입니다. 위쪽 가닥이 돌출 말단으로 시작하며, 이 말단은 다른 모든 EcoRI 말단과 짝을 이룰 수 있습니다.", facts: () => [['overhang', `5′ ${M.OVERHANG}`], ["예상 간격", `${n0(M.EXPECT_EVERY)} bp`]] },
  ecoRI: { text: "EcoRI는 이량체입니다. 회문 서열에 결합해 G와 A 사이에서 각 가닥을 자릅니다.", facts: () => [['site', `${M.ECORI.site}, G^AATTC에서 절단`], ['palindrome', M.PALINDROME ? 'yes' : 'no']] },
  template: { text: "PCR이 출발한 분자(파란색)입니다. 시험관에 남아 매 주기마다 복사됩니다.", facts: () => [["30주기 후의 복사본 수", n0(M.COPIES_30)]] },
  copies: { text: "복사본입니다. 각각 먼저 있던 가닥(검정) 하나와 나중 주기에 만들어진 가닥(빨강) 하나로 이루어집니다.", facts: s => { const S = M.pcrState(s.c); return [['cycle', `${S.n}`], ['copies', `${M.copies(S.n)}`]]; } },
  gelLadder: { text: "크기를 아는 조각들의 사다리로, 다른 조각의 크기를 읽는 데 씁니다.", facts: () => [["크기, bp", M.LADDER.join(', ')]] },
  gelUncut: { text: "자르지 않은 조각입니다. 띠가 하나입니다.", facts: () => [['size', `${n0(M.INSERT.length)} bp`]] },
  gelDigest: { text: "EcoRI로 자른 조각입니다. 띠가 세 개이고, 가장 작은 조각이 가장 멀리 이동했습니다.", facts: () => [["조각, bp", M.FRAGMENTS.join(', ')], ['sum', n0(M.FRAGMENTS.reduce((a, b) => a + b, 0))]] },
  primer: { text: "모든 사슬이 출발하는 프라이머입니다.", facts: () => [['chains', `${M.READ.length}`]] },
  fragments: { text: "길이가 제각각인 사슬들로, 각각 형광 표지된 다이데옥시 염기로 끝납니다. 크기순으로 정렬하면 마지막 염기들이 서열을 이룹니다.", facts: () => [['read', `5′-${M.READ}-3′`]] },
  genomeSize: { text: "한 줄이 앞 줄의 10배가 되는 눈금으로 나타낸 유전체 크기입니다.", facts: () => M.GENOMES.map(g => [g.name, M.sizeLabel(g.bp)]) },
  geneCount: { text: "단백질 암호화 유전자의 대략적인 수입니다. 크기와 유전자 수는 일치하지 않습니다.", facts: () => M.GENOMES.map(g => [g.name, `~${n0(g.genes)}`]) },
  target: { text: "편집할 DNA입니다. 가이드와 일치하는 20 bp의 표적 서열 다음에 PAM이 있습니다.", facts: () => [['target', M.TARGET], ['PAM', M.PAM]] },
  guide: { text: "표적 가닥과 짝을 이루는 가이드 RNA의 염기 20개입니다.", facts: () => [['length', `${M.CRISPR.guide} nt`]] },
  cas9: { text: "가이드를 붙든 Cas9입니다. 결합하려면 PAM이 필요하고, 결합한 뒤 두 가닥을 모두 자릅니다.", facts: () => [['PAM', 'NGG'], ['cut', `PAM 앞 ${M.CRISPR.cutFromPam} bp, 평활 말단`]] },
  indel: { text: "말단을 이어 붙이는 동안 염기쌍 하나가 추가되었습니다. 유전자 안에서는 틀이동 돌연변이가 됩니다.", facts: s => [['stage', M.CR_STAGES[M.crStage(s.c)][1]]] },
};
