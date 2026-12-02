// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const F = k => M.FORMATS.find(f => f.key === k);
const lvl = (s, key) => M.PORTS[M.cycle(s, key, M.PORTS.length).k];

export const PAGES = [
  {
    kicker: "2장", title: "2차원 디자인의 원리", sub: "요소를 어떻게 배열하는가, 그리고 보는 사람이 어떻게 읽는가",
    body: `
      <p class="lede">Point, line, shape, value and color are what a design is made of. The principles are how they are put together: what the eye sees first, what holds the parts together, where the eye travels next.</p>
      <p>The figure takes six shapes and arranges them. Scattered, they are only elements: nothing leads, nothing groups. Arranged, one red disc becomes the <b>focal point</b>, three small squares make a <b>rhythm</b>, and the blocks fall into a <b>hierarchy</b> of sizes. Nothing new was added. Only the arrangement changed.</p>
      <p>The CED lists the principles a 2-D portfolio is judged on: unity, variety, rhythm, movement, proportion, scale, balance, emphasis, contrast, repetition, figure/ground relationship, connection, juxtaposition and hierarchy. This chapter takes them in turn, and ends with how the Gestalt grouping rules explain why viewers read a design the way they do.</p>
      <p>The portfolio has no written exam. Readers look for <b>visual evidence</b> of these skills in your images. The 2-D skills row (row D) is ${M.SI_WEIGHT.D}% of the Sustained Investigation score, and skills are one of the three things the Selected Works score weighs. Naming a principle in your writing earns nothing if the image doesn’t show it.</p>`,
    cam: { target: [ST.open, 0.4, 0], az: -8, el: 8, dist: 34 }, lit: 'focalO', look: {}, scene: 'open',
    fig: "배열된 도형 여섯 개",
  },
  {
    kicker: '2.1', title: "통일과 변화", sub: "디자인을 하나로 묶어 주는 것과 살아 있게 하는 것",
    body: `
      <p class="lede">통일성은 모든 부분이 하나의 전체에 속해 있다는 느낌입니다. 다양성(변화)은 눈을 붙잡는 차이입니다. 좋은 디자인에는 둘 다 필요합니다.</p>
      <p>그림은 똑같은 타일 ${M.UNI_N}개에서 시작합니다. 완벽하게 통일되어 있지만 단조롭습니다. 그중 ${M.UNI_FEW}개의 크기, 각도, 명도를 바꾸면 격자는 살아나면서도 여전히 한 무리로 보입니다. ${M.UNI_N}개를 모두 바꾸면 격자는 흩어집니다. (어디서 하나가 다른 하나로 넘어가는지는 숫자가 아니라 판단의 문제입니다. 그림의 이름표는 예시입니다.)</p>
      <p><b>통일성</b>을 만드는 방법:</p>
      <ul>
        <li>모양, 색, 명도, 선, 질감의 <b>반복</b>.</li>
        <li><b>근접</b>: 부분들을 가까이 두어 한 무리로 묶기.</li>
        <li><b>연속</b>: 한 부분에서 다음 부분으로 이어지는 선이나 가장자리.</li>
        <li><b>제한된 색 팔레트</b>, 공통된 재료, 일관된 표현 방식.</li>
        <li><b>정렬</b>: 가장자리나 축을 공유하는 부분들.</li>
      </ul>
      <p><b>다양성</b>을 더하는 방법: 크기, 모양, 명도, 색, 질감, 방향, 간격을 조금 또는 많이 바꿉니다. 보통은 강한 통일 체계에 통제된 변화를 몇 군데 주는 방식을 씁니다.</p>
      <p>통일성은 포트폴리오 전체에서도 작동합니다. 지속적 탐구(Sustained Investigation)에서는 ${M.SI_IMAGES}개의 이미지가 하나의 탐구로 읽혀야 합니다. 공통된 접근법이나 반복되는 모티프가 이미지들을 이어 주고, 새 작품마다 탐구하는 무언가는 여전히 달라집니다.</p>`,
    cam: { target: [ST.unity, 0, 0], az: -6, el: 8, dist: 36 }, lit: 'tilesU', look: {}, scene: 'unity',
    fig: "타일처럼, 몇 개만 다르게",
  },
  {
    kicker: '2.2', title: "대칭 균형과 방사형 균형", sub: "축을 중심으로 거울상; 중심을 둘러싼 반복",
    body: `
      <p class="lede">균형은 디자인의 시각적 무게가 고르게 분포되어, 기울어지려는 느낌 없이 안정적으로 보이는 느낌입니다.</p>
      <p><b>대칭 균형</b>(정형 균형): 한쪽 절반이 중심축을 사이에 두고 다른 절반을 거울처럼 비춥니다(왼쪽 그림). 모든 모양은 축에서 같은 거리, 반대편에 짝이 있습니다. 차분하고 안정적이며 격식 있고 질서 정연하게 보입니다. 하지만 정적으로 느껴지기도 합니다. <b>근사 대칭</b>은 거울 구조는 유지하되 두 쪽의 세부를 다르게 하여 딱딱함을 풉니다.</p>
      <p><b>방사형 균형</b>: 부분들이 중심점 둘레에 반복됩니다(오른쪽 그림, ${M.RADIAL.n}개가 ${M.RAD_STEP}°씩 떨어져 반복). 바퀴살, 꽃잎, 장미창을 떠올리면 됩니다. 중심이 강한 초점이 되고, 돌아가는 반복은 그 둘레의 움직임을 느끼게 합니다.</p>
      <p>둘 다 만들기 쉽고 읽기 쉬운데, 그것이 약점이기도 합니다. 중앙에 놓인 거울상 구성만 모은 포트폴리오는 표현의 폭이 좁아 보일 수 있습니다. 안정감이나 격식이 작품의 핵심일 때 대칭을 쓰세요.</p>`,
    cam: { target: [ST.sym, 0, 0], az: -6, el: 8, dist: 46 }, lit: 'radialS', look: {}, scene: 'sym',
    fig: "거울상, 그리고 중심을 도는 모양",
  },
  {
    kicker: '2.2', title: "비대칭 균형", sub: "서로 다른 부분을 맞대어 무게를 견주기",
    body: `
      <p class="lede">비대칭 디자인은 서로 다른 것들로 균형을 맞춥니다. 한쪽의 크고 조용한 영역을 다른 쪽의 작고 강렬한 영역과 맞세우는 식입니다. 그림의 중심선을 저울대의 받침점이라고 생각해 보세요.</p>
      <p>그림에서 큰 회색 블록의 넓이는 ${M.BAL_BIG}이고 중심에서 왼쪽으로 ${M.BAL.bd}단위 떨어져 있습니다. 작은 빨간 정사각형의 넓이는 ${M.BAL_SMALL}입니다. 이것이 오른쪽으로 움직이면 저울대가 반응합니다. 중심 가까이에서는 너무 가벼워서 저울대가 왼쪽으로 기웁니다. ${M.BAL_D}단위 떨어진 곳에서는 ${M.BAL_SMALL} × ${M.BAL_D}와 ${M.BAL_BIG} × ${M.BAL.bd}이 같아져 저울대가 수평이 됩니다. 더 멀어지면 오른쪽으로 기웁니다. 시소처럼, 중심에서 먼 작은 무게가 가까이 있는 큰 무게와 균형을 이룹니다.</p>
      <p>이 그림은 넓이만으로 무게를 셉니다. 실제 디자인에서는 여러 가지가 <b>시각적 무게</b>를 더합니다.</p>
      <ul>
        <li><b>크기</b>: 클수록 무겁습니다.</li>
        <li><b>명도와 색</b>: 어둡거나 채도가 높거나 따뜻한 영역이 밝거나 탁하거나 차가운 영역보다 무겁습니다.</li>
        <li><b>고립</b>: 빈 공간에 혼자 있는 모양이 무리 속의 모양보다 무겁습니다.</li>
        <li><b>질감과 세부</b>: 복잡한 영역이 단순한 영역보다 무겁습니다.</li>
        <li><b>위치</b>: 중심에서 멀거나 화면 위쪽에 있는 모양이 더 무겁습니다.</li>
        <li><b>흥미</b>: 얼굴, 글자 등 시선을 끄는 모든 것.</li>
      </ul>
      <p>그래서 빨간 정사각형은 넓이로 보이는 것보다 무겁습니다. 실제로 균형은 눈으로 판단합니다. 비대칭 균형은 비정형이고 역동적이며, 대개 대칭보다 시선을 오래 붙잡습니다.</p>`,
    cam: { target: [ST.beam, 1.4, 0], az: -6, el: 8, dist: 38 }, lit: 'beamB', look: {}, scene: 'beam',
    fig: "저울대가 움직이는 무게에 반응한다",
  },
  {
    kicker: '2.3', title: "강조와 초점", sub: "눈이 가장 먼저 보는 것, 그리고 그렇게 만드는 방법",
    body: `
      <p class="lede">강조는 한 부분에 우위를 주어 보는 사람이 어디를 봐야 하는지 알게 합니다. <b>초점</b>이 바로 그 부분입니다. 초점이 없으면 눈이 헤매고 중요하게 읽히는 것이 없어집니다.</p>
      <p>그림은 똑같은 점 ${M.EMPH.cols * M.EMPH.rows}개로 이루어진 장에서, 같은 점을 네 가지 방법으로 초점으로 만듭니다.</p>
      <ul>
        <li><b>대비</b>: 다른 하나뿐인 것: ${M.METHODS[0].how}. 명도, 크기, 모양, 질감, 방향의 대비도 같은 방식으로 작동합니다.</li>
        <li><b>크기</b>: ${M.METHODS[1].how}.</li>
        <li><b>고립</b>: 무리에서 떨어뜨리면 똑같아 보여도 눈에 띕니다.</li>
        <li><b>수렴</b>: 그곳을 가리키는 선, 가장자리, 시선이 눈을 그리로 이끕니다.</li>
      </ul>
      <p>위치도 중요합니다. 정중앙보다 중심에서 조금 벗어난 초점이 보통 더 강합니다. 디자인에 <b>보조</b> 강조점이 있을 수 있지만 종속적으로 남아야 합니다. 같은 세기의 초점이 여럿이면 서로 다투어서 초점이 없는 것처럼 읽힙니다.</p>
      <p>강조는 종속으로도 만들어집니다. 하나를 더 크게 들리게 하려면 나머지를 더 조용하게 만드세요. 대비를 낮추고, 단순화하고, 뒤로 물립니다.</p>`,
    cam: { target: [ST.emph, 0, 0], az: -6, el: 8, dist: 36 }, lit: 'focalE', look: {}, scene: 'emph',
    fig: "눈에 띄도록 만든 점 하나",
  },
  {
    kicker: '2.4', title: "대조", sub: "차이, 그리고 그 차이의 크기",
    body: `
      <p class="lede">대비는 부분들 사이의 차이의 정도입니다. 대비가 크면 분리되고, 눈에 띄고, 멀리서도 읽힙니다. 대비가 작으면 섞이고, 물러나고, 조용하게 느껴집니다.</p>
      <p>그림은 타일 두 개를 나란히 놓고 네 가지 차이를 낮은 것에서 높은 것까지 펼쳐 보입니다.</p>
      ${tbl(["대비 종류:", 'low', 'high'], M.CONTRASTS.map(c => [c.name, c.low, c.high]))}
      <p>다른 대비도 같은 방식입니다. 질감(매끈함 대 거침), 방향(수직 대 대각선), 가장자리(단단함 대 부드러움), 온도(따뜻함 대 차가움), 밀도(빽빽함 대 성김)가 있습니다.</p>
      <p>대비가 하는 일:</p>
      <ul>
        <li><b>강조를 만듭니다</b>: 가장 대비가 큰 부분이 초점이 됩니다.</li>
        <li><b>가독성을 정합니다</b>: 글자와 형태는 바탕과 명도 대비가 있어야 읽힙니다.</li>
        <li><b>분위기를 정합니다</b>: 명도 대비가 강하면 극적이고, 명도가 가까우면 차분하고 안개 낀 듯 부드럽습니다.</li>
      </ul>
      <p>대비에는 기준선이 필요합니다. 모든 것이 모든 것과 대비되면 눈에 띄는 것이 없습니다. 주된 대비를 한두 가지만 고르고 나머지 디자인은 일관되게 유지하세요.</p>`,
    cam: { target: [ST.contrast, 0, 0], az: -6, el: 8, dist: 34 }, lit: 'pairC', look: {}, scene: 'contrast',
    fig: "한 쌍, 네 가지 차이",
  },
  {
    kicker: '2.5', title: "반복과 패턴", sub: "다시 쓰는 모티프, 그리고 체계로 반복하기",
    body: `
      <p class="lede">반복은 같은 요소(모양, 색, 선, 표현)를 다시 쓰는 것입니다. 패턴은 반복을 예측 가능한 체계로 정리한 것입니다.</p>
      <p>그림은 <b>모티프</b> 하나에서 시작합니다. 모서리에 어두운 점이 있는 밝은 정사각형입니다. 이것을 한 줄로 되풀이하면 <b>반복</b>입니다. 행과 열로 되풀이하면, ${M.PAT.cols} × ${M.PAT.rows} = ${M.PAT_N}개의 단위가 되어 <b>패턴</b>이 됩니다. 보는 사람이 다음 단위가 어디에 올지 예측할 수 있기 때문입니다. 그러다 한 단위가 돌아가고 그 점이 빨갛게 바뀝니다. 이 <b>패턴의 깨짐</b>이 곧바로 초점이 됩니다. 패턴이 눈에게 무엇을 기대할지 가르쳐 두었기 때문입니다.</p>
      <p>반복이 하는 일:</p>
      <ul>
        <li><b>통일합니다</b>: 반복되는 부분은 서로 다른 작품에 걸쳐서도 한 몸으로 읽힙니다.</li>
        <li><b>리듬과 움직임을 만듭니다</b>: 눈이 반복에서 반복으로 한 걸음씩 옮겨 갑니다(다음 페이지).</li>
        <li><b>강조의 바탕이 됩니다</b>: 깨짐, 생략, 변화가 그 앞에서 두드러집니다.</li>
      </ul>
      <p>패턴은 격자(곧은 반복)로 만들 수도 있고, 행마다 반 단위씩 옮기거나(하프드롭, 벽돌 배열), 뒤집거나 돌려서 만들 수도 있습니다. 끊김 없는 반복이 너무 많으면 단조로워서, 대부분의 디자인은 패턴의 크기, 색, 간격을 바꿉니다.</p>`,
    cam: { target: [ST.pattern, 0, 0], az: -6, el: 8, dist: 34 }, lit: 'breakP', look: {}, scene: 'pattern',
    fig: "모티프, 패턴, 그리고 깨짐",
  },
  {
    kicker: '2.5', title: "리듬", sub: "규칙적, 교대, 점진적",
    body: `
      <p class="lede">리듬은 박자가 있는 반복입니다. 반복되는 요소의 타이밍과 그 사이의 간격으로, 눈이 훑어 가면서 느끼는 것입니다.</p>
      <p>그림의 세 줄은 각각 막대 ${M.RHY.n}개로 이루어져 있고, 교육과정이 말하는 세 가지 종류를 보여 줍니다. 빨간 선은 그 위를 걸어가는 박자입니다.</p>
      <ul>
        <li><b>규칙적 리듬</b>: ${M.RHYTHMS[0].how}. 행진이나 울타리처럼 일정하고 예측할 수 있습니다.</li>
        <li><b>교대 리듬</b>: ${M.RHYTHMS[1].how}. 둘 이상의 모티프가 정해진 순서(A B A B)로 반복됩니다. 두 색 줄무늬나 벽돌 벽처럼요.</li>
        <li><b>점진적 리듬</b>: ${M.RHYTHMS[2].how}. 반복할 때마다 크기, 명도, 색, 간격이 규칙적으로 변합니다. 계단이나 물 위로 번지는 물결 같습니다. 방향성을 만들고, 흔히 성장, 다가옴, 깊이의 느낌을 줍니다.</li>
      </ul>
      <p>일부 교재는 다른 리듬도 말합니다. <b>흐르는</b> 리듬(파도처럼 반복되는 곡선)과 <b>무작위</b> 리듬(바닥의 낙엽처럼 불규칙한 간격의 반복)입니다.</p>
      <p>리듬은 포트폴리오 전체에서도 나타납니다. 지속적 탐구 이미지들의 순서도 반복하거나, 교대하거나, 점진적으로 변할 수 있습니다. 점점 대담해지는 모티프, 한 단계씩 옮겨 가는 팔레트처럼요.</p>`,
    cam: { target: [ST.rhythm, -0.1, 0], az: -6, el: 8, dist: 38 }, lit: 'progressive', look: {}, scene: 'rhythm',
    fig: "세 가지 리듬, 하나의 박자",
  },
  {
    kicker: '2.6', title: "움직임", sub: "시선을 이끌기, 그리고 움직임처럼 보이는 효과",
    body: `
      <p class="lede">움직임은 보는 사람의 눈이 작품을 따라가는 경로이면서, 작품 안에 있는 움직임의 착시이기도 합니다.</p>
      <p>그림은 경로 하나를 따라갑니다. 눈은 ${M.STOPS[0].say}, ${M.STOPS[1].say}, ${M.STOPS[2].say}, ${M.STOPS[3].say}, ${M.STOPS[4].say}, ${M.STOPS[5].say}. 좋은 경로는 눈을 화면 안에 머물게 하고 중요한 곳으로 다시 데려옵니다. 모서리 밖을 가리키는 대각선처럼 가장자리 밖으로 이어지는 경로는 주의를 새어 나가게 합니다.</p>
      <p>시선을 이끄는 것:</p>
      <ul>
        <li>실제이거나 암시된 <b>선과 가장자리</b>: 대각선, 늘어선 모양들, 시선, 가리키는 손.</li>
        <li><b>대비와 강조</b>: 눈은 가장 강한 대비로 먼저 가고, 그다음 강한 대비로 갑니다.</li>
        <li><b>반복과 리듬</b>: 눈이 반복에서 반복으로 옮겨 갑니다.</li>
        <li><b>대각선</b>은 활동적으로, 수평선과 수직선은 안정적으로 느껴집니다.</li>
        <li><b>읽는 습관</b>: 왼쪽에서 오른쪽으로 글을 읽는 사람은 흔히 왼쪽에서 들어옵니다.</li>
      </ul>
      <p>움직임의 착시는 번짐, 연속된 위치에 반복된 형상, 대각선 자세, 모양 뒤로 끌리는 선, 또는 연속된 프레임에서 나옵니다. <b>시간</b>이 작품의 일부일 때(애니메이션, 연속된 이미지) 움직임은 암시가 아니라 실제입니다.</p>`,
    cam: { target: [ST.move, 0.4, 0], az: -6, el: 8, dist: 36 }, lit: 'pathM', look: {}, scene: 'move',
    fig: "눈의 경로",
  },
  {
    kicker: '2.7', title: "비례와 스케일", sub: "부분 대 부분, 그리고 몸에 대한 크기",
    body: `
      <p class="lede"><b>비례</b>는 부분들끼리, 그리고 전체와 비교한 크기입니다. <b>스케일</b>은 기준(보통 사람의 몸이나 그 사물에게 기대되는 크기)과 비교한 크기입니다.</p>
      <p>비례: 왼쪽 인물은 키는 그대로이고 몇 등신인지만 바뀝니다. 약 ${M.PROP.adult}등신으로 그리면 어른으로, 약 ${M.PROP.child}등신이면 아기로 보입니다. 키는 전혀 바뀌지 않았고 머리와 몸의 비율만 바뀌었습니다. 디자이너도 같은 방식으로 비례를 씁니다. 여백과 블록의 비율, 밝은 영역과 어두운 영역의 비율, 한 모양의 너비와 높이의 비율 같은 것입니다. 과장된 비례는 풍자화, 패션 일러스트, 표현적 왜곡의 도구입니다.</p>
      <p>스케일: 같은 이미지가 ${F('postcard').h} × ${F('postcard').w}인치 엽서일 수도, ${F('poster').h} × ${F('poster').w}인치 포스터일 수도, ${F('mural').h} × ${F('mural').w}인치 벽화일 수도 있습니다. ${M.VIEWER}인치 키의 관람자 옆에서 엽서는 손에 쥐고, 포스터는 얼굴을 마주 보고, 벽화는 몸을 둘러쌉니다. 스케일은 그림 안에서도 작동합니다. 평범한 물건을 거대하게 만들거나 광활한 공간 속 인물을 아주 작게 만들면 작품의 의미가 달라집니다.</p>
      <p>화면에서는 포트폴리오의 모든 이미지가 비슷한 크기로 보이므로, 심사자는 여러분이 입력한 값에 의지합니다. CED는 각 작품의 크기를 높이 × 너비 × 깊이(인치)로 적도록 요구합니다. 디지털이나 가상 작품은 의도한 디스플레이의 크기를 적습니다. 과정이나 세부 이미지에는 “N/A”를 입력합니다.</p>`,
    cam: { target: [ST.scale + 3, 2.6, 0], az: -6, el: 8, dist: 64 }, lit: 'figureP', look: {}, scene: 'scale',
    fig: "몇 등신인가; 관람자 옆의 화면 규격",
  },
  {
    kicker: '2.8', title: "형과 배경의 관계", sub: "안정적, 가역적, 모호한 관계",
    body: `
      <p class="lede">눈은 그림을 <b>형</b>(양의 모양, 대상)과 <b>배경</b>(음의 공간, 그것이 놓인 바탕)으로 나눕니다. 덴마크의 심리학자 에드가 루빈이 1915년에 이 구분을 설명했습니다. 디자인이 이것을 얼마나 분명히 정하는지는 선택입니다.</p>
      ${tbl(['kind', "일어나는 일"], M.FG_KINDS.map(f => [f.name, f.how]))}
      <ul>
        <li><b>안정적</b>(왼쪽): 크고 밝은 바탕 위의 작고 어둡고 닫힌 모양은 언제나 형으로 읽힙니다. 명확한 그래픽 전달은 대부분 이렇게 합니다.</li>
        <li><b>가역적</b>(가운데): 같은 크기의 두 영역이 한 가장자리를 공유합니다. 눈은 한쪽을 형으로 보다가 다른 쪽을 형으로 보며 오갑니다. 그림에서는 두 절반이 차례로 앞으로 떠오릅니다. 많은 로고가 이렇게 음의 공간에 두 번째 모양을 숨깁니다.</li>
        <li><b>모호한</b>(오른쪽): 형과 배경이 뒤엉켜 정할 수 없습니다. 여기서 원반은 어두운 곳에서는 밝고 밝은 곳에서는 어두워서, 두 배경에 동시에 속합니다.</li>
      </ul>
      <p>형으로 읽히기 쉬운 것: 더 작은 영역, 닫힌 모양, 볼록한 모양, 아래쪽이나 앞쪽의 영역, 대비가 더 크거나 더 세밀한 영역, 익숙한 모양. 음의 공간을 (남은 자리로 두지 않고) 의도적으로 디자인하는 것은 심사자가 눈으로 볼 수 있는 실력의 표시입니다.</p>`,
    cam: { target: [ST.fg, 0, 0], az: -6, el: 8, dist: 48 }, lit: 'reversF', look: {}, scene: 'fg',
    fig: "안정적, 가역적, 모호함",
  },
  {
    kicker: '2.9', title: "연결과 병치", sub: "부분을 잇는 것, 그리고 함께 놓는 것의 의미",
    body: `
      <p class="lede"><b>연결</b>은 부분이나 작품을 시각적으로 잇는 모든 것입니다. 하나에서 다음으로 이어지는 공통된 선, 색, 모양, 모티프, 재료, 가장자리입니다. <b>병치</b>는 것들을 나란히 놓는 일로, 흔히 대비되는 것들을 놓아 짝짓기 자체가 의미를 만듭니다.</p>
      <p>그림은 두 작품을 나란히 놓습니다. 왼쪽에는 ${M.JUX.n * M.JUX.n}개의 정사각형이 엄격한 격자에 놓여 있습니다. 오른쪽에는 같은 ${M.JUX.n * M.JUX.n}개의 정사각형이 흩어져 굴러떨어집니다. 따로 보면 각각은 그냥 패턴입니다. <b>병치</b>하면 둘 중 어느 하나만으로는 만들 수 없는 비교가 생깁니다. 질서와 무질서, 전과 후, 통제와 그것의 상실입니다. 둘을 관통하는 빨간 선이 <b>연결</b>입니다. 작품 사이에 틈이 있어도, 선은 둘이 한 쌍임을 보는 사람에게 알려 줍니다.</p>
      <p>병치로 짝지을 수 있는 것:</p>
      <ul>
        <li>대비되는 <b>형태</b>: 기하학적 대 유기적, 날카로움 대 부드러움, 큰 것 대 작은 것.</li>
        <li>대비되는 <b>이미지나 생각</b>: 자연과 인공, 옛것과 새것, 공적인 것과 사적인 것.</li>
        <li>뜻밖의 <b>재료나 스케일</b>: 콜라주나 초현실주의 이미지처럼, 있어서는 안 될 곳에 놓인 것.</li>
      </ul>
      <p>포트폴리오에서는 둘 다 이미지들 사이에서 작동합니다. 연결은 심사자가 지속적 탐구의 작품들이 서로 어떻게 관련되는지 보게 해 줍니다. 두 폭 그림이나 전후 비교 쌍 같은 의도적인 병치는 각 이미지가 암시만 하는 생각을 전할 수 있습니다.</p>`,
    cam: { target: [ST.juxt, 0.2, 0], az: -6, el: 8, dist: 40 }, lit: 'lineJ', look: {}, scene: 'juxt',
    fig: "질서 옆의 무질서, 둘을 꿰는 한 줄",
  },
  {
    kicker: '2.10', title: "위계", sub: "첫째, 둘째, 마지막",
    body: `
      <p class="lede">위계는 디자인의 부분들을 중요도에 따라 순위를 매겨, 보는 사람이 의도한 순서로 읽게 합니다. 강조를 단계로 조직한 것입니다.</p>
      <p>그림은 똑같은 블록 아홉 개에서 시작합니다. 앞서는 부분이 없어서 눈이 어디서 시작할지 모릅니다. 그다음 순위가 매겨집니다.</p>
      ${tbl(['level', "그렇게 만드는 요소:"], M.LEVELS.map((l, i) => [`${i + 1} · ${l.name}`, l.by]))}
      <p>각 단계는 눈이 따라가는 순서대로 차례로 빨갛게 켜집니다.</p>
      <p>위계의 도구는 다른 원리들입니다. <b>스케일</b>(클수록 먼저 읽힘), <b>명도 대비</b>(밝은 바탕에 어두운 것이 먼저 읽힘), <b>색</b>(채도 높은 강조색이 앞으로 튀어나옴), <b>위치</b>(왼쪽에서 오른쪽으로 읽는 사람에게는 위와 왼쪽), <b>고립</b>(부분 둘레의 공간이 그 부분을 승격시킴), <b>묶음</b>(같은 단계의 부분들은 비슷하게 보임)입니다.</p>
      <p>쓸모 있는 시험이 있습니다. 디자인을 실눈으로 보세요. 흐려져도 살아남는 단계가 실제로 이끄는 단계입니다. 모든 것이 살아남거나 아무것도 살아남지 않으면 아직 위계가 없는 것입니다. 위계는 그래픽 디자인, 레이아웃, 정보 디자인에서 가장 중요하지만 회화에서도 똑같이 실재합니다. 주된 대상, 보조하는 형태, 배경이 그것입니다.</p>`,
    cam: { target: [ST.hier, 0.2, 0], az: -6, el: 8, dist: 32 }, lit: 'blocksH', look: {}, scene: 'hier',
    fig: "아홉 개의 블록, 순위를 매기다",
  },
  {
    kicker: '2.11', title: "게슈탈트 묶음: 근접성과 유사성", sub: "눈이 부분이 아닌 무리를 보는 이유",
    body: `
      <p class="lede">보는 사람은 디자인을 따로 떨어진 표시들의 목록으로 보지 않습니다. 전체로 봅니다. 1900년대 초 독일의 게슈탈트 심리학자들(막스 베르트하이머 등)은 눈이 묶는 데 쓰는 규칙을 설명했습니다. 이 규칙은 원리들이 왜 통하는지 설명해 줍니다.</p>
      <p>그림은 똑같은 점 ${M.GRP.n} × ${M.GRP.n}개가 고르게 놓인 것입니다. 행이나 열 어느 쪽도 우세하지 않은 격자로 읽힙니다. 그다음:</p>
      <ul>
        <li><b>근접성</b>: 가까이 있는 것들은 한 무리로 보입니다. 열들을 둘씩 가까이 끌어당기면 똑같은 ${M.GRP.n * M.GRP.n}개의 점이 ${M.GRP.n / 2}개의 이중 열로 읽힙니다. 공간은 묶는 도구입니다. 한 무리 안에서는 좁히고 무리 사이에서는 넓히세요.</li>
        <li><b>유사성</b>: 닮아 보이는 것들(색, 명도, 모양, 크기, 질감)은 한 무리로 보입니다. 한 줄 건너 한 줄을 빨갛게 하면 간격은 그대로인데도 격자는 행으로 읽힙니다.</li>
      </ul>
      <p>이 규칙들은 결합하기도 하고 서로 맞서기도 합니다. 근접성과 유사성이 어긋날 때 어느 쪽이 이기는지는 각 단서의 세기에 달렸습니다. 디자이너는 이 규칙으로 부분들을 한데 속하게 하고(통일), 한 부분을 무리에서 떼어 내고(고립이나 다름에 의한 강조), 레이아웃을 분명한 덩어리로 읽히게 합니다(위계).</p>`,
    cam: { target: [ST.group, 0, 0], az: -6, el: 8, dist: 34 }, lit: 'redG', look: {}, scene: 'group',
    fig: "같은 점, 두 가지 묶음",
  },
  {
    kicker: '2.11', title: "게슈탈트 묶음: 폐쇄성과 연속성", sub: "눈이 완성하고, 눈이 따라간다",
    body: `
      <p class="lede">눈은 빠진 것을 채우고 흐르는 것을 따라갑니다. 두 가지 게슈탈트 규칙이 이를 설명합니다.</p>
      <ul>
        <li><b>폐쇄성</b>(왼쪽): 눈은 불완전한 정보로부터 익숙한 모양을 완성합니다. 대시 ${M.CLO.n}개로 된 원은 대시가 원의 ${Math.round(100 * M.CLO.min)}%만 덮어도 여전히 원으로 읽힙니다. 디자이너는 일부러 틈을 남깁니다. 암시만 한 윤곽은 보는 사람을 참여시키고, 둘레의 가장자리로 암시된 모양은 직접 그린 모양보다 강할 수 있습니다.</li>
        <li><b>연속성</b>(오른쪽): 눈은 선이나 곡선을 그것이 가는 방향으로, 중간에 끊는 것이 있어도 따라갑니다. 빨간 곡선은 모양 뒤로 지나가지만 눈은 두 조각이 아니라 한 선을 봅니다. 교차하는 두 선은 네 선분이 만나는 것이 아니라 이어지는 두 선으로 읽힙니다.</li>
      </ul>
      <p>연속성은 구성이 눈을 이끄는 방법입니다. 다른 가장자리와 맞는 가장자리, 시선, 어딘가를 가리키는 모양의 줄이 모두 보는 사람의 주의를 실어 나릅니다(움직임, 2.6). 폐쇄성은 디자인이 더 적은 것으로 더 많이 말하게 하며, 자르기와 암시된 모양이 가진 힘의 상당 부분이 여기서 나옵니다.</p>
      <p>이와 함께 자주 가르치는 다른 게슈탈트 개념: <b>공통 영역</b>(하나의 경계 안에 있는 것들이 묶임), <b>형과 배경</b>(2.8), <b>공통 운명</b>(함께 움직이는 것들이 묶임).</p>`,
    cam: { target: [ST.closure, 0, 0], az: -6, el: 8, dist: 46 }, lit: 'dashesC', look: {}, scene: 'closure',
    fig: "완성되고 이어지다",
  },
  {
    kicker: '2.12', title: "포트폴리오 속의 원리", sub: "2-D 기능의 시각적 증거, 그리고 채점 방식",
    body: `
      <p class="lede">포트폴리오에서 원리들은 <b>2-D 기능</b>으로 채점됩니다. 심사자가 여러분의 이미지에서 볼 수 있는 요소와 원리의 적용입니다.</p>
      <p><b>Sustained Investigation</b>(포트폴리오 점수의 ${M.SI_SHARE}%): D행, 2-D 기능은 ${M.SI_IMAGES}개의 이미지 전체에 대해 1–3점으로 채점되며 이 섹션의 ${M.SI_WEIGHT.D}%입니다(A, B, C, D행의 비중은 ${M.SI_WEIGHT.A}%, ${M.SI_WEIGHT.B}%, ${M.SI_WEIGHT.C}%, ${M.SI_WEIGHT.D}%). 채점 지침은 세 가지를 순서대로 묻습니다.</p>
      <ol>
        <li>시각적 증거에 <b>좋은</b>(숙련된) 기능을 보이는 작품이 일부 있는가? 아니면 1점.</li>
        <li><b>뛰어난</b>(고도로 발달한) 기능을 보이는 작품이 일부 있는가? 아니면 2점.</li>
        <li><b>모든</b> 작품의 시각적 증거가 좋은 수준부터 뛰어난 수준까지 폭넓은 기능을 보이는가? 아니면 2점. 그렇다면 3점.</li>
      </ol>
      <p>그림은 가상의 포트폴리오 네 개를 채점합니다. 포트폴리오 C는 뛰어난 작품이 있지만 약한 작품도 있어서 2점에서 멈춥니다. 처음부터 끝까지 좋은 수준에서 뛰어난 수준인 D만 3점을 받습니다. 과정 이미지를 포함해 모든 이미지가 점수에 들어갑니다.</p>
      <p><b>Selected Works</b>(${M.SW_SHARE}%): 서면 증거, 기능, 종합에 대한 1–5점의 종합 점수 하나입니다. 여기서 기능은 기초적(2), 보통(3), 좋음(4), 뛰어남(5)으로 설명됩니다.</p>
      <p>원리에 대한 글은 <b>Processes</b> 칸에 씁니다(Selected Works는 ${M.FIELDS.processesSW}자, Sustained Investigation은 ${M.FIELDS.processesSI}자). 구체적인 선택을 말하세요. “인물을 잘라서 음의 공간이 두 번째 모양을 이루게 했다”는 기능을 보여 줍니다. “균형과 대비를 썼다”는 이름표일 뿐입니다.</p>`,
    cam: { target: [ST.rowd + 0.4, 0.3, 0], az: -6, el: 8, dist: 52 }, lit: 'rulesD', look: {}, scene: 'rowd',
    fig: "D행, 결정되다",
  },
];

const uniU = s => M.U(s, 'unity'), balDs = s => M.balD(M.U(s, 'beam')), em = s => M.METHODS[M.cycle(s, 'emph', M.METHODS.length).k];
const ct = s => M.CONTRASTS[M.cycle(s, 'contrast', M.CONTRASTS.length).k];
export const PLATES = {
  frameO: { text: "화면(picture plane): 디자인이 놓이는 평평한 표면. 그 가장자리도 디자인의 일부입니다. 모든 모양은 가장자리와의 관계 속에 놓입니다.", facts: () => [['format', `${M.FRAME_O.w} × ${M.FRAME_O.h} (세로형)`]] },
  shapesO: { text: "회색 모양 다섯 개: 큰 블록 하나, 중간 블록 하나, 작은 정사각형 셋. 같은 모양을 흩어 놓거나 배열한 것.", facts: s => [['now', M.openW(M.U(s, 'open')) > 0.5 ? 'arranged' : 'scattered']] },
  focalO: { text: "빨간 원반: 디자인에서 가장 강한 대비. 배열하면 다른 모양들이 이끌려 가는 초점이 됩니다.", facts: () => [["강조 방법:", "색, 크기, 고립"]] },
  frameU: { text: "격자로 타일 스무 개가 놓인 한 장.", facts: () => [['grid', `${M.UNI.cols} × ${M.UNI.rows}`]] },
  tilesU: { text: "격자의 타일처럼: 반복과 정렬이 통일시키고, 달라진 것들(크기, 각도, 명도)이 다양성을 더합니다.", facts: s => [['varied', `${M.uniK(uniU(s))} of ${M.UNI_N}`], ["읽히는 방식:", M.uniZone(M.uniK(uniU(s)))]] },
  scaleU: { text: "단조로움(모두 같음)에서 혼돈(모두 다름)까지의 척도. 좋은 디자인은 대부분 통제된 다양성을 갖춘 통일 쪽에 놓입니다.", facts: s => [['now', M.uniZone(M.uniK(uniU(s)))]] },
  symS: { text: "대칭(정형) 균형: 왼쪽 절반이 수직축을 사이에 두고 오른쪽 절반을 비춥니다.", facts: () => [['feels', "안정적, 정형적, 차분함"]] },
  pairs: { text: "거울상 쌍: 모든 모양이 축에서 같은 거리에 있는 짝을 가집니다. 함께 움직여도 균형을 유지합니다.", facts: () => [['pairs', "3, 그리고 축 위의 모양 하나"]] },
  radialS: { text: "방사형 균형: 한 단위가 중심을 둘러싸고 돌며 반복됩니다.", facts: () => [['repeats', `${M.RADIAL.n}`], ["반복 사이", `${M.RAD_STEP}°`]] },
  centre: { text: "방사형 디자인의 중심: 모든 반복이 이곳을 향하므로 초점이 됩니다.", facts: () => [["강조 방법:", 'convergence']] },
  frameB: { text: "화면. 수직 중심선이 받침점 역할을 합니다. 그 왼쪽의 무게는 디자인을 왼쪽으로 기울입니다.", facts: () => [['fulcrum', "중심선"]] },
  bigB: { text: "큰 회색 블록: 중심 가까이의 크고 조용한 무게.", facts: () => [['area', `${M.BAL_BIG}`], ['distance', `${M.BAL.bd}`], ['moment', `${M.BAL_ML}`]] },
  smallB: { text: "작은 빨간 정사각형: 블록과 균형을 이룰 때까지 바깥으로 미끄러지는 작은 무게.", facts: s => [['area', `${M.BAL_SMALL}`], ['distance', balDs(s).toFixed(1)], ['moment', M.balMR(balDs(s)).toFixed(1)]] },
  beamB: { text: "저울대: 양쪽의 시각적 무게 × 중심에서의 거리. 둘이 같을 때 수평입니다(여기서 무게는 넓이만으로 셉니다).", facts: s => [['left', `${M.BAL_ML}`], ['right', M.balMR(balDs(s)).toFixed(1)], ['beam', M.balSay(balDs(s))]] },
  frameE: { text: "화면 위의 똑같은 점들의 장.", facts: () => [['dots', `${M.EMPH.cols * M.EMPH.rows}`]] },
  fieldE: { text: "장: 그대로 닮은 채로 남는 점들. 하나가 두드러지게 하는 배경.", facts: s => [["조용해지는 방법:", em(s).key === 'isolation' ? "한데 모이기" : "그대로 있기"]] },
  focalE: { text: "초점: 우세하게 만든 점 하나.", facts: s => [["강조 방법:", em(s).name], ['how', em(s).how]] },
  leadsE: { text: "수렴하는 선: 한 곳을 겨냥하는 실제 또는 암시된 선들이 눈을 그리로 이끕니다.", facts: () => [['lines', "4, 모서리에서"]] },
  frameC: { text: "화면 위에 나란히 놓인 두 모양.", facts: () => [["보이는 종류", `${M.CONTRASTS.length}`]] },
  pairC: { text: "타일 한 쌍: 대비는 둘 사이의 차이의 크기입니다.", facts: s => [["대비 종류:", ct(s).name], ['low', ct(s).low], ['high', ct(s).high]] },
  frameP: { text: "한 단위씩 채워지는 화면.", facts: () => [['units', `${M.PAT_N}`]] },
  motifP: { text: "모티프: 반복되는 단위. 정사각형 안에서 한쪽으로 치우친 점이 방향을 주므로, 돌아간 단위가 눈에 띕니다.", facts: () => [['parts', "밝은 정사각형, 어두운 점"]] },
  patternP: { text: "패턴: 모티프가 행과 열이라는 예측 가능한 체계로 반복된 것.", facts: s => [['now', M.patSay(M.U(s, 'pattern'))]] },
  breakP: { text: "깨짐: 한 단위를 90° 돌리고 색을 입힌 것. 규칙적인 패턴 속에서 초점이 됩니다.", facts: () => [['at', `열 ${M.PAT.brk[0] + 1}, 행 ${M.PAT.brk[1] + 1}`]] },
  frameR: { text: "화면 위의 막대 세 줄.", facts: () => [["줄당 막대 수", `${M.RHY.n}`]] },
  regular: { text: "규칙적 리듬: 하나의 요소가 하나의 간격으로 거듭됩니다.", facts: () => [['height', `${M.RHY.reg}`]] },
  alternating: { text: "교대 리듬: 두 요소가 정해진 순서로 번갈아 나옵니다.", facts: () => [['heights', `${M.RHY.alt[0]}, ${M.RHY.alt[1]}, ${M.RHY.alt[0]}, ${M.RHY.alt[1]} …`]] },
  progressive: { text: "점진적 리듬: 반복할 때마다 같은 만큼씩 변하며 방향을 만듭니다.", facts: () => [['from', `${M.rhyH(2, 0)}`], ['to', `${M.rhyH(2, M.RHY.n - 1).toFixed(2)}`], ['step', `${M.RHY.dp}`]] },
  beatR: { text: "박자: 눈이 막대에서 막대로 옮겨 가는 것. 반복 사이의 간격이 리듬의 빠르기입니다.", facts: () => [["한 바퀴당 지나는 횟수", `${M.BEATS}`]] },
  frameM: { text: "눈을 이끌도록 설계한 세로형 레이아웃.", facts: () => [['format', `${M.MOVE.w} × ${M.MOVE.h}`]] },
  layoutM: { text: "대각선이 왼쪽 아래에서 시선을 끌어들이고, 보조 모양 둘이 눈을 돌려 다시 돌려보냅니다.", facts: () => [['diagonal', "활동적, 눈을 끌어들임"]] },
  focalM: { text: "초점: 경로가 닿았다가 되돌아오는 곳.", facts: () => [['visited', "한 바퀴에 두 번"]] },
  pathM: { text: "레이아웃을 지나는 눈의 경로: 진입, 초점, 보조 모양, 다시 초점.", facts: s => [['now', `눈이 ${M.STOPS[M.moveLeg(M.U(s, 'move')) + 1].say}`]] },
  figureP: { text: "키가 고정된 인물. 머리와 몸의 크기 비율로 비례가 바뀝니다.", facts: s => [["등신", M.headsAt(M.U(s, 'scale')).toFixed(1)], ['adult', `about ${M.PROP.adult}`], ['toddler', `about ${M.PROP.child}`]] },
  headsP: { text: "옆에 표시한 머리 길이: 머리를 단위로 삼아 전체를 잽니다.", facts: s => [['heads', M.headsAt(M.U(s, 'scale')).toFixed(1)]] },
  formatsS: { text: "같은 이미지를 세 가지 크기로. 스케일은 보는 사람이 작품을 만나는 방식을 바꿉니다. 손에 쥐고, 얼굴을 마주하고, 온몸으로 둘러싸이는 식으로요.", facts: () => M.FORMATS.map(f => [f.name, `${f.h} × ${f.w} in`]) },
  viewerS: { text: "관람자: 스케일을 재는 기준.", facts: () => [['height', `${M.VIEWER} in`]] },
  stableF: { text: "안정적: 크고 밝은 배경 위의 작고 어둡고 닫힌 모양. 언제나 형으로 읽힙니다.", facts: () => [['figure', "원반"], ['ground', "종이"]] },
  reversF: { text: "가역적: 같은 넓이의 두 절반이 한 가장자리를 공유합니다. 각각이 번갈아 형으로 보일 수 있지만 동시에 둘 다는 아닙니다.", facts: s => [["지금의 형", `${M.fgSide(M.U(s, 'fg'))} 절반`]] },
  ambigF: { text: "모호한: 어두운 배경에서는 밝고 밝은 배경에서는 어두운 원반이어서 둘 다에 속하므로, 형과 배경을 정할 수 없습니다.", facts: () => [['figure', 'unsettled']] },
  orderJ: { text: "첫째 작품: 엄격한 정사각형 격자.", facts: () => [['squares', `${M.JUX.n * M.JUX.n}`]] },
  chaosJ: { text: "둘째 작품: 같은 정사각형들이 흩어져 굴러떨어집니다. 격자 옆에서는 무질서로 읽힙니다.", facts: s => [['scattered', `${Math.round(100 * M.juxW(M.U(s, 'juxt')))}%`]] },
  lineJ: { text: "연결선: 두 작품에 걸쳐 이어지는 하나의 요소. 그래서 한 쌍이나 연작으로 읽힙니다.", facts: () => [["연결 방법:", "공통된 선과 색"]] },
  frameH: { text: "블록 아홉 개가 놓인 한 페이지.", facts: () => [['blocks', `${M.BLOCKS.length}`]] },
  blocksH: { text: "크기, 명도, 위치로 단계가 매겨진 블록들.", facts: s => { const l = M.hierLevel(M.U(s, 'hier')); return l < 0 ? [['levels', `${M.LEVELS.length}`]] : [['reading', `${l + 1}단계: ${M.LEVELS[l].name}`], ['because', M.LEVELS[l].by]]; } },
  frameG: { text: "고르게 놓인 똑같은 점들의 장.", facts: () => [['dots', `${M.GRP.n * M.GRP.n}`]] },
  dotsG: { text: "점들. 열을 둘씩 가깝게 옮기면 근접성으로 묶입니다.", facts: s => [["묶는 원리:", M.grpPhase(M.U(s, 'group'))]] },
  redG: { text: "한 줄 건너 빨간 점: 색이 같아서 유사성으로 묶입니다.", facts: () => [["빨간 줄", `${M.GRP.n / 2} of ${M.GRP.n}`]] },
  dashesC: { text: "폐쇄성: 눈이 완성하는 대시로 된 원. 희미한 선은 눈이 채워 넣는 부분입니다.", facts: s => [['dashes', `${M.CLO.n}`], ['covered', `${Math.round(100 * M.cloCover(M.U(s, 'closure')))}%`]] },
  curveC: { text: "연속성: 일부를 가리는 모양을 지나서도 눈이 따라가는 매끄러운 선.", facts: () => [["보이는 모습:", "한 선"]] },
  blockC: { text: "덮는 모양. 어디로 미끄러져도 그 뒤의 선은 여전히 이어져 읽힙니다.", facts: () => [['hides', "선의 일부"]] },
  worksD: { text: "이미지 열다섯 개. 각 막대는 심사자가 거기서 보는 기능의 수준(가상). 회색: 기초적 또는 보통. 파랑: 좋음. 빨강: 뛰어남.", facts: s => [4, 3, 2, 1].map(l => [M.SKILL[l], `${M.count(lvl(s, 'rowd').levels, l)}`]) },
  rulesD: { text: "D행의 결정 규칙: 순서대로 묻는 세 질문, 처음 “아니오”에서 멈춥니다.", facts: s => [['portfolio', lvl(s, 'rowd').key], ['score', `3개 중 ${M.rowD(lvl(s, 'rowd').levels)}개`]] },
  scoreD: { text: "질문이 멈추는 곳, 그리고 그에 따른 점수.", facts: s => [['score', `${M.rowD(lvl(s, 'rowd').levels)}`]] },
};
