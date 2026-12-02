// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const G = M.GENE, big = x => x.toLocaleString('en-US');
const cod = s => s.match(/.{3}/g).join(' ');

export const PAGES = [
  {
    kicker: "4장", title: "유전자에서 단백질까지", sub: "전사, 가공, 번역",
    body: `
      <p class="lede">유전자의 염기 서열은 두 단계를 거쳐 단백질의 아미노산 서열이 된다. <b>전사</b>는 DNA를 RNA로 복사하고, <b>번역</b>은 RNA를 염기 세 개씩 읽는다.</p>
      <p>크릭은 DNA → RNA → 단백질로 이어지는 이 정보의 흐름을 중심 원리라고 불렀다. (레트로바이러스와 텔로머레이스는 RNA를 다시 DNA로 복사하지만, 단백질을 다시 핵산으로 번역하는 세포는 없다.)</p>
      <p>이 단원은 유전자와 효소를 연결한 실험에서 시작하여, 유전자가 전사, RNA 가공, 유전 암호, 리보솜을 거치는 과정을 따라간다.</p>`,
    cam: { target: [ST.tl, 0.4, 0], az: -12, el: 8, dist: 23 }, lit: 'ribosome', look: {}, scene: 'tl',
    fig: "코돈을 읽는 리보솜",
  },
  {
    kicker: '4.1', title: "한 유전자, 한 효소", sub: "비들과 테이텀",
    body: `
      <p class="lede">1941년 조지 비들과 에드워드 테이텀은 빵곰팡이 <i>Neurospora</i>에 X선을 쬐어, 최소 배지에서는 더 이상 자라지 못하지만 특정 영양소 하나를 주면 자라는 돌연변이체를 모았다.</p>
      <p>이들의 학생이던 에이드리언 스르브와 노먼 호로위츠는 아르지닌이 필요한 <i>Neurospora</i> 돌연변이체를 분류했다(1944). 모두 아르지닌에서 자랐고, 일부는 시트룰린에서도, 일부는 시트룰린이나 오르니틴에서도 자랐다. 아래 표와 같은 양상으로 세 부류가 나타났다.</p>
      <table class="data">
        <tr><th>돌연변이체</th>${M.PATH.media.map(m => `<th>${m}</th>`).join('')}</tr>
        ${M.MUTANTS.map((mu, m) => `<tr><td>${mu.name}</td>${M.PATH.media.map((_, k) => `<td>${M.grows(m, k) ? 'grows' : '–'}</td>`).join('')}</tr>`).join('')}
      </table>
      <p>이 양상은 ${M.PATH.steps.join(' → ')}로 이어지는 하나의 경로에 들어맞으며, 각 부류는 서로 다른 단계가 막혀 있다. 돌연변이체는 자신이 막힌 단계 <i>이후</i>에 만들어지는 물질이면 무엇이든 먹고 자란다. III형은 아르지닌에서만 자라므로 마지막 단계가 막혀 있고, I형은 오르니틴에서 자라므로 오르니틴 이전 단계가 막혀 있다.</p>
      <p>각 돌연변이는 유전자 하나를 망가뜨려 효소 하나를 없앴다. 이것이 <b>한 유전자 한 효소</b> 가설이다. 이후 많은 단백질이 서로 다른 유전자가 만든 여러 폴리펩타이드로 이루어지고, 번역되지 않는 RNA를 만드는 유전자도 있다는 점이 알려져 한 유전자 한 폴리펩타이드로 수정되었다.</p>
      <p>어떤 중간 산물이 어떤 돌연변이체를 살리는지로 경로의 순서를 정하는 이들의 방법은 지금도 유전학자가 대사 경로를 분석하는 방식이다.</p>`,
    cam: { target: [ST.path, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'plates', look: {}, scene: 'path',
    fig: "어떤 돌연변이체가 무엇에서 자라는가",
  },
  {
    kicker: '4.2', title: "전사", sub: "RNA 중합효소가 한 가닥을 복사한다",
    body: `
      <p class="lede"><b>RNA 중합효소</b>는 <b>프로모터</b>에 결합하여 이중 나선을 열고, 한 가닥인 <b>주형</b>에 상보적인 RNA를 만든다. 뉴클레오타이드는 RNA의 3′ 끝에 더해진다.</p>
      <p>따라서 RNA는 다른 가닥인 <b>암호화</b>(비주형) 가닥과 염기 서열이 같고, T 대신 U가 있다. 이 단원의 유전자는 다음과 같다.</p>
      <table class="data">
        <tr><td>암호화 가닥</td><td>5′-${cod(G.coding)}-3′</td></tr>
        <tr><td>주형 가닥</td><td>3′-${cod(G.template)}-5′</td></tr>
        <tr><td>mRNA</td><td>5′-${cod(G.mrna)}-3′</td></tr>
      </table>
      <p>DNA 중합효소와 달리 RNA 중합효소는 프라이머가 필요 없다. <i>E. coli</i>에서는 σ 인자의 안내를 받는 RNA 중합효소가 시작 지점 상류의 짧은 서열 두 곳, 즉 −35 상자(공통 서열 ${M.PROMOTER.m35})와 −10 상자(${M.PROMOTER.m10})로 프로모터를 찾는다. 두 서열은 약 ${M.PROMOTER.spacer} bp 떨어져 있다. 프로모터가 공통 서열에 가까울수록 전사가 더 자주 시작된다.</p>
      <p>전사는 <b>종결자</b>에서 끝난다. 세균에서 흔한 종결자는 GC가 많은 RNA 머리핀 구조 뒤에 U가 연달아 이어지는 서열이며, RNA–DNA 혼성체가 풀려 떨어질 때까지 결합을 느슨하게 한다.</p>
      <p>진핵생물에는 핵 RNA 중합효소가 세 종류 있다. I(대부분의 rRNA), II(mRNA), III(tRNA, 5S rRNA)이다. Pol II는 혼자서 프로모터를 찾지 못한다. 먼저 일반 전사 인자들이 모이며, 많은 프로모터에서는 상류 약 25–30 bp에 있는 TATA 상자(공통 서열 ${M.PROMOTER.tata})에 모인다.</p>`,
    cam: { target: [ST.tx, 0.6, 0], az: 0, el: 3, dist: 25 }, lit: 'rnap', look: {}, scene: 'tx',
    fig: "유전자를 따라 이동하는 RNA 중합효소",
  },
  {
    kicker: '4.3', title: "RNA 가공", sub: "캡, 꼬리, 스플라이싱",
    body: `
      <p class="lede">진핵생물 유전자의 첫 전사체인 mRNA 전구체는 핵 안에서 가공된 뒤에 내보내져 번역된다.</p>
      <p><b>5′ 캡:</b> 7-메틸구아노신이 특이한 5′–5′ 삼인산 다리로 첫 뉴클레오타이드에 연결된 구조이다. 5′ 끝을 보호하고 리보솜이 mRNA를 찾도록 돕는다.</p>
      <p><b>3′ 폴리(A) 꼬리:</b> AAUAAA 신호 뒤에서 RNA가 잘리고, 주형 없이 약 ${M.SPLICE.tail}개의 A가 더해진다. 이 꼬리는 mRNA가 핵 밖으로 나가는 것을 돕고 mRNA가 얼마나 오래 유지되는지를 정한다.</p>
      <p><b>스플라이싱:</b> 유전자는 남는 <b>엑손</b>과 제거되는 <b>인트론</b>으로 나뉘어 있다. 작은 RNA와 단백질로 이루어진 스플라이세오솜은 5′ 끝의 GU, 3′ 끝의 AG, 그 사이의 가지점 A로 인트론을 알아보고, 이를 올가미 모양으로 고리를 지어 잘라낸 뒤 엑손을 이어 붙인다.</p>
      <p>그림에서 ${big(M.PRE_NT)}개 뉴클레오타이드의 mRNA 전구체(엑손 ${M.SPLICE.exons.join(', ')}, 인트론 ${M.SPLICE.introns.join(', ')})는 캡과 꼬리를 제외하고 ${M.EXON_NT}개 뉴클레오타이드의 mRNA가 된다. 사람의 유전자에서는 보통 인트론이 엑손보다 훨씬 길다.</p>
      <p><b>선택적 스플라이싱</b>은 같은 유전자에서 서로 다른 엑손을 이어 붙이므로 유전자 하나가 여러 단백질을 만들 수 있다. 엑손이 둘 이상인 사람의 유전자 중 90% 이상이 두 가지 이상의 방식으로 스플라이싱된다. 선택적 엑손 <i>k</i>개가 각각 들어가거나 빠지는 유전자는 2<sup><i>k</i></sup>가지의 mRNA를 만들 수 있다. 기록은 초파리의 <i>Dscam</i>이 가지고 있으며, 선택적 엑손이 ${M.DSCAM_CLUSTERS.join(', ')}개씩 모인 묶음에서 하나씩 선택하여 ${M.DSCAM_CLUSTERS.join(' × ')} = ${big(M.DSCAM)}가지의 단백질이 가능하다.</p>
      <p>세균의 mRNA에는 캡이 없고 인트론은 드물며, RNA가 만들어지는 중에도 번역이 시작될 수 있다(4.6).</p>`,
    cam: { target: [ST.splice, 0.3, 0], az: 0, el: 3, dist: 22 }, lit: 'introns', look: {}, scene: 'splice',
    fig: "인트론은 제거되고 엑손은 이어진다",
  },
  {
    kicker: '4.4', title: "유전 암호", sub: "아미노산 하나에 염기 세 개",
    body: `
      <p class="lede">네 가지 염기로 아미노산 20종을 나타내야 한다. 염기 두 개씩 묶으면 4<sup>2</sup> = 16개의 단어만 만들어지고, 세 개씩 묶으면 4<sup>3</sup> = 64개가 되어 충분하며 여유도 있다.</p>
      <p>1961년 크릭, 브레너와 동료들은 유전 암호가 정해진 시작점에서 틈 없이 염기 세 개씩 읽힌다는 것을 보였다. 파지 유전자에서 염기 하나를 더하거나 빼면(틀 이동) 유전자가 망가졌지만, 가까운 곳에 염기를 세 개 더하거나 세 개 빼면 기능이 회복되는 경우가 많았다.</p>
      <p>같은 해 마셜 니런버그와 하인리히 마타이는 합성 RNA인 poly(U)를 무세포 번역계에 넣어 폴리페닐알라닌을 얻었다. UUU는 Phe를 뜻한다. 1966년까지 64개 코돈이 모두 밝혀졌다.</p>
      <table class="data">
        <tr><td>코돈</td><td>64</td></tr>
        <tr><td>센스 코돈</td><td>${M.SENSE}, 아미노산 20종을 지정</td></tr>
        <tr><td>종결 코돈</td><td>${M.STOPS.join(', ')}</td></tr>
        <tr><td>개시 코돈</td><td>AUG (Met)</td></tr>
      </table>
      <p>유전 암호는 <b>축퇴</b>(중복)되어 있다. 대부분의 아미노산에는 코돈이 여러 개 있으며, Leu, Ser, Arg는 각각 6개이고 Met과 Trp는 1개이다. 동의 코돈은 대개 세 번째 염기가 다르다. 유전 암호는 <b>거의 보편적</b>이다. 미토콘드리아와 일부 생물은 한두 코돈을 다르게 읽는다.</p>
      <p>RNA의 모든 구간은 세 가지 <b>해독틀</b>로 읽을 수 있으며, 개시 코돈이 그중 하나를 정한다. 그림은 하나의 서열을 세 가지로 읽는다.</p>
      <table class="data">
        ${M.FRAMES.map((fr, k) => `<tr><td>해독틀 ${k + 1}</td><td>${fr.join('-')}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.code, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'codons', look: {}, scene: 'code',
    fig: "하나의 서열, 세 가지 해독틀",
  },
  {
    kicker: '4.5', title: "병진", sub: "리보솜과 tRNA",
    body: `
      <p class="lede"><b>리보솜</b>은 mRNA를 따라 5′ → 3′ 방향으로 코돈 하나씩 이동하며, <b>운반 RNA</b>가 가져오는 아미노산을 연결한다.</p>
      <p>각 tRNA에는 코돈과 역평행으로 짝을 이루는 염기 세 개인 <b>안티코돈</b>이 있고, 3′ 끝에는 그에 맞는 아미노산이 붙어 있다. 아미노산마다 하나씩 있는 아미노아실 tRNA 합성효소가 알맞은 아미노산을 알맞은 tRNA에 붙인다. 해독을 하는 것은 리보솜이 아니라 이 효소들이다.</p>
      <p>코돈의 세 번째 염기에서는 짝짓기가 느슨하기 때문에, 세포에 필요한 tRNA는 61종보다 적다. 이것을 <b>흔들림 가설</b>이라고 한다. 안티코돈의 첫 번째(5′) 위치에 있는 G는 C 또는 U와 짝을 이루고, 그 자리의 이노신(I)은 U, C, A와 짝을 이룬다.</p>
      <p>리보솜은 rRNA와 단백질로 이루어진 두 소단위체로 되어 있다. 세균에서는 30S와 50S(합쳐서 70S)이고, 진핵생물에서는 40S와 60S(80S)이다. 두 소단위체 사이에 tRNA 자리가 세 곳 있다.</p>
      <table class="data">
        <tr><td>A 자리</td><td>들어오는 아미노아실 tRNA</td></tr>
        <tr><td>P 자리</td><td>자라는 사슬을 붙들고 있는 tRNA</td></tr>
        <tr><td>E 자리</td><td>빈 tRNA, 나가는 중</td></tr>
      </table>
      <p><b>개시:</b> 작은 소단위체, 개시 tRNA(Met, 세균에서는 포르밀-Met), 개시 코돈이 모인 뒤 큰 소단위체가 결합한다. <b>신장:</b> tRNA가 A 자리로 들어오고, 리보자임인 큰 소단위체의 rRNA가 사슬을 그 아미노산으로 옮기며, 리보솜이 코돈 하나만큼 이동한다. <b>종결:</b> 방출 인자가 종결 코돈을 읽으면 사슬이 풀려난다.</p>
      <p>그림의 mRNA 5′-${cod(G.mrna)}-3′은 ${G.protein.join('-')}을 만든다. 아미노산 하나마다 고에너지 결합이 ${M.TL.bondsPerAA}개 소모된다. tRNA에 붙이는 데 2개, 들여오는 데 GTP 1개, 이동하는 데 1개이다. 세균 리보솜은 초당 약 ${M.TL.rateBact.join('–')}개의 아미노산을 더하고, 진핵생물 리보솜은 몇 개를 더한다.</p>`,
    cam: { target: [ST.tl, 0.3, 0], az: 0, el: 3, dist: 21 }, lit: 'trnas', look: {}, scene: 'tl',
    fig: "코돈 하나씩 진행되는 신장",
  },
  {
    kicker: '4.6', title: "한꺼번에 여러 사본", sub: "전사와 번역의 짝지음",
    body: `
      <p class="lede">세균에는 핵이 없으므로 RNA 중합효소가 mRNA를 만드는 동안 리보솜이 그 mRNA에 붙는다.</p>
      <p>1970년 오스카 밀러와 동료들은 <i>E. coli</i> 유전자를 전자 현미경 격자 위에 펼쳐 그림과 똑같은 모습을 관찰했다. DNA 가닥을 따라 RNA 중합효소들이 늘어서 있고, 각 효소에서 mRNA가 늘어져 있으며, 중합효소가 멀리 갈수록 mRNA가 더 길고, 각 mRNA에는 리보솜이 빽빽이 붙어 있었다.</p>
      <p>mRNA 하나에 리보솜이 줄지어 붙은 것을 <b>폴리리보솜</b>(폴리솜)이라고 한다. 진핵생물의 mRNA도 가공되어 핵 밖으로 나온 뒤 세포질에서 폴리솜을 이룬다.</p>
      <p>전사와 번역이 짝지어 있으면 세균은 유전자가 전사되는 동안 번역을 통해 그 유전자를 조절할 수 있다. <i>trp</i> 오페론의 약화 현상이 그 예이다(5단원). 또한 세균의 mRNA는 대개 몇 분밖에 유지되지 않으므로, 세포가 만드는 단백질은 전사를 바싹 뒤따른다.</p>
      <table class="data">
        <tr><th></th><th>세균</th><th>진핵생물</th></tr>
        <tr><td>번역이 일어나는 곳</td><td>전사되는 동안</td><td>내보낸 뒤 세포질</td></tr>
        <tr><td>캡과 꼬리</td><td>없음</td><td>있음</td></tr>
        <tr><td>인트론</td><td>드묾</td><td>흔함</td></tr>
        <tr><td>mRNA당 유전자 수</td><td>흔히 여러 개(오페론)</td><td>대개 한 개</td></tr>
      </table>`,
    cam: { target: [ST.poly, -0.2, 0], az: 0, el: 3, dist: 24 }, lit: 'polysomes', look: {}, scene: 'poly',
    fig: "중합효소와 그 뒤를 따르는 리보솜",
  },
];

export const PLATES = {
  mrna: { text: "5′ → 3′ 방향으로 코돈 단위로 읽히는 mRNA.", facts: () => [['mRNA', cod(G.mrna)], ['protein', G.protein.join('-')]] },
  ribosome: { text: "리보솜: mRNA 위의 작은 소단위체와 그 위의 큰 소단위체, 그리고 둘 사이에 tRNA가 들어가는 A, P, E 자리.", facts: s => [["P 자리의 코돈", `${M.tlStep(s.c) + 1} of ${M.TL.codons}`], ['bacteria', "30S + 50S = 70S"], ['eukaryotes', "40S + 60S = 80S"]] },
  trnas: { text: "tRNA(파랑). 들어오는 tRNA는 A 자리의 코돈에 맞고, P 자리의 tRNA는 사슬을 붙들고 있으며, 빈 tRNA는 E 자리에서 떠난다.", facts: () => [["센스 코돈", `${M.SENSE}`], ['pairing', "코돈과 역평행으로 짝을 이룬 안티코돈"]] },
  chain: { text: "폴리펩타이드. 첫 아미노산(Met)은 짙은 색이며, 코돈마다 아미노산이 하나씩 늘어난다.", facts: s => [["지금까지", G.protein.slice(0, Math.min(M.tlStep(s.c) + 1, G.protein.length)).join('-')]] },
  pathway: { text: "아르지닌 경로: 각 화살표는 유전자 하나의 산물인 효소 하나가 촉매하는 반응이다.", facts: () => [['steps', M.PATH.steps.join(' → ')]] },
  plates: { text: "각 배지에서의 돌연변이체 부류별 생장. 돌연변이체는 자신이 막힌 단계 이후에 만들어지는 중간 산물이면 무엇에서든 자란다.", facts: () => M.MUTANTS.map((mu, m) => [mu.name, M.PATH.media.filter((_, k) => M.grows(m, k)).join(', ')]) },
  txDNA: { text: "유전자: 위쪽은 암호화 가닥, 아래쪽은 주형 가닥. 읽히는 것은 주형 가닥뿐이다.", facts: () => [["암호화 가닥 5′→3′", G.coding], ["주형 가닥 3′→5′", G.template]] },
  promoter: { text: "프로모터(파랑): 중합효소가 결합하고 DNA가 처음 열리는 곳. 종결자(회색): 중합효소가 떨어지는 곳.", facts: () => [["−35 상자", M.PROMOTER.m35], ["−10 상자", M.PROMOTER.m10], ["TATA 상자", M.PROMOTER.tata]] },
  rnap: { text: "짝 없는 DNA 거품을 열어 둔 채 RNA의 3′ 끝에 리보뉴클레오타이드를 더하는 RNA 중합효소.", facts: s => [['transcribed', `${Math.round(100 * M.txU(s.c))}%`], ["프라이머가 필요 없음", 'no']] },
  txRNA: { text: "중합효소에서 5′ 끝부터 자라 나오는 전사체.", facts: () => [['mRNA', G.mrna]] },
  exons: { text: "엑손(빨강): 남아서 끝과 끝이 이어진다.", facts: () => [['exons', `${M.SPLICE.exons.join(' + ')} = ${M.EXON_NT} nt`]] },
  introns: { text: "인트론: 고리로 빠져나와 스플라이세오솜에 의해 제거된다. 각각 GU로 시작하여 AG로 끝난다.", facts: () => [['introns', `${M.SPLICE.introns.join(' + ')} nt`], ['pre-mRNA', `${big(M.PRE_NT)} nt`]] },
  capTail: { text: "5′ 캡(파란 공)과 폴리(A) 꼬리(파란 가닥): 핵 안에서 붙는다.", facts: () => [['cap', "7-메틸구아노신, 5′–5′"], ['tail', `≈ A ${M.SPLICE.tail}개`]] },
  frameRNA: { text: "짧은 mRNA. 한 코돈이 어디서 끝나고 다음 코돈이 어디서 시작하는지 알려 주는 것은 없다.", facts: () => [['sequence', M.FRAME_SEQ]] },
  codons: { text: "읽고 있는 해독틀의 코돈: 흰색과 파란색이 번갈아 나타나며, 각 코돈이 뜻하는 아미노산이 아래에 있다.", facts: s => { const k = M.frameAt(s.c); return [['frame', `${k + 1}`], ['reads', M.FRAMES[k].join('-')]]; } },
  polyDNA: { text: "세균의 유전자. 프로모터가 왼쪽에 있다.", facts: () => [['nucleus', 'none']] },
  polymerases: { text: "유전자를 따라 줄지어 이동하는 RNA 중합효소들. 멀리 갈수록 뒤에 달린 mRNA가 더 길다.", facts: () => [["보임", `${M.POLY.rnas}`]] },
  polysomes: { text: "자라는 mRNA마다 붙은 리보솜(파랑): 전사가 끝나기 전에 번역이 시작된다.", facts: () => [['seen', "밀러, 함칼로, 토머스, 1970"]] },
};
