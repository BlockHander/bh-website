// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const neg = v => v < 0 ? `−${-v}` : `${v}`;
const G = k => M.ANAT.find(a => a.key === k);
const LV = k => M.LEVELS.find(l => l.key === k);
const SK = k => M.STAGES.find(s => s.key === k);
const rat = s => { const k = M.strokes(s.ratio, s.stress); return (k.thick / k.thin).toFixed(1); };
const f = j => `f/${M.F_MARK[j]}`, t = k => `${M.T_MARK[k]} s`;
const m1 = x => (x / 1000).toFixed(2);
const DZ = (fl, N) => M.dof(fl, N);
const [w300, h300] = M.printIn(300), [w150, h150] = M.printIn(150);
const loc = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "5장", title: "글자와 이미지", sub: "글자꼴, 레이아웃, 사진, 디지털 이미지, 판화",
    body: `
      <p class="lede">포스터, 책 표지, 사진, 스크린 인쇄. 2-D 디자인의 상당 부분은 글과 그림이라는 두 가지, 그리고 그것들을 평평한 면에 함께 놓는 결정들로 이루어집니다.</p>
      <p>그림은 격자 위에 만든 포스터입니다. 제목(빨강)은 가장 크고 굵은 글자라서 독자의 눈(파랑)이 먼저 그곳에 닿습니다. 눈은 이미지로, 그다음 부제목, 본문으로 뛰어갑니다. 멈추는 곳마다 <b>고정</b>(fixation), 뛰는 것마다 <b>단속 운동</b>(saccade)입니다. 크기, 굵기, 위치가 순서를 정하고, 그 순서가 <b>위계</b>로, AP 루브릭이 말하는 2-D 기능 중 하나입니다.</p>
      <p>이 장은 이런 작업 뒤에 있는 재료와 과정을 다룹니다. 글자가 어떻게 만들어지고 측정되는지, 서체가 어떻게 분류되고 크기와 간격과 정렬이 정해지는지, 무엇이 글을 알아보기 쉽고 읽기 쉽게 만드는지, 글이 이미지와 어떻게 만나는지, 카메라의 조리개, 셔터 속도, ISO가 노출을 어떻게 정하는지, 무엇이 피사계 심도를 정하는지, 래스터와 벡터 이미지, 해상도, 레이어와 마스크, 그리고 판화와 콜라주입니다.</p>
      <p>College Board의 과정 설명은 2-D 포트폴리오의 가능성으로 “graphic design, digital imaging, photography, collage, fabric design, weaving, fashion design, fashion illustration, painting, and printmaking”을 듭니다. 제출하는 이미지마다 재료(${M.FIELDS.materials}자), 과정과 디지털 도구(${M.FIELDS.digital}자)도 적어야 하므로, 자신이 한 일의 정확한 이름을 아는 것이 중요합니다.</p>`,
    cam: { target: [ST.poster + 1.4, 8, 0], az: -8, el: 2, dist: 48 }, lit: 'pHead', look: {}, scene: 'poster',
    fig: "격자 위의 글자와 이미지",
  },
  {
    kicker: '5.1', title: "글자의 구조", sub: "기준선, x-높이, 대문자 높이, 어센더, 디센더, 카운터, 세리프",
    body: `
      <p class="lede">서체는 가로 안내선 위에 그려지고, 글자들은 이름이 있는 부분을 공유합니다. 디자이너는 그 이름으로 서체를 비교하고, 여러분은 그 이름으로 무엇을 바꿨는지 정확히 설명할 수 있습니다.</p>
      <ul>
        <li><b>기준선</b>: 글자가 앉는 선.</li>
        <li><b>x-높이</b>: 어센더가 없는 소문자의 높이로, x로 잽니다.</li>
        <li><b>대문자 높이</b>: H처럼 윗면이 평평한 대문자의 높이.</li>
        <li><b>어센더</b>: b, d, f, h, k, l에서 x-높이 위로 솟은 부분. 흔히 대문자 높이를 조금 넘습니다.</li>
        <li><b>디센더</b>: g, j, p, q, y에서 기준선 아래로 내려온 부분.</li>
        <li><b>카운터</b>: o, d, p의 안쪽처럼 글자가 전부 또는 일부 둘러싼 공간.</li>
        <li><b>세리프</b>: 주된 획의 끝에 붙는 짧은 마무리 획. 주된 수직 획은 <b>줄기(stem)</b>, H의 가로획은 <b>가로대(crossbar)</b>, d와 p의 둥근 부분은 <b>보울(bowl)</b>입니다.</li>
      </ul>
      <p>폰트는 모든 것을 글자 몸통의 높이인 <b>em</b>의 분수로 잽니다. 그림의 가상 서체는 em당 ${loc(M.EM)}단위로, 대문자 높이 ${M.MET.cap}, x-높이 ${M.MET.xh}, 어센더 ${M.MET.asc}, 디센더 ${neg(M.MET.desc)}입니다. o 같은 둥근 글자는 기준선과 x-높이를 살짝 넘어가는데(여기서는 ${M.MET.over}단위), 이 <b>오버슈트</b>가 둥근 글자가 평평한 글자보다 작아 보이지 않게 합니다.</p>
      <p>글자의 포인트 크기는 em을 재는 것이지 어떤 한 글자를 재는 것이 아닙니다. 그래서 같은 크기로 짠 두 서체가 다른 크기로 보일 수 있습니다. x-높이가 큰 서체(여기서는 대문자 높이의 ${pc(M.XRATIO)})는 x-높이가 대문자 높이의 절반인 서체보다 더 커 보이고, 작게 써도 알아보기 쉽습니다.</p>`,
    cam: { target: [ST.anatomy + 0.6, 2.8, 0], az: -4, el: 4, dist: 86 }, lit: 'measure', look: {}, scene: 'anatomy',
    fig: "안내선 위의 글자들",
  },
  {
    kicker: '5.1', title: "획의 대비와 스트레스", sub: "굵고 가는 획, 그리고 둥근 글자의 축",
    body: `
      <p class="lede">o를 자세히 보세요. 많은 서체에서 양옆은 굵고 위아래는 가늡니다. 넓은 펜으로 그린 것처럼요. 획이 얼마나 변하는지가 <b>대비</b>이고, 가장 가는 부분을 지나는 축이 <b>스트레스</b>입니다.</p>
      <p>그림의 o와 l은 네 단계를 거칩니다. 굵은 획(파랑)은 그대로 두고 가는 획(빨강)이 변합니다.</p>
      ${tbl(['stage', "굵은 획 : 가는 획", 'stress', 'example'], M.STAGES.map(s => [s.name, `약 ${rat(s)} 대 1`, s.stress ? `수직에서 ${s.stress}°` : 'upright', s.eg]))}
      <ul>
        <li><b>모노라인</b>: 획의 굵기가 하나이고 대비가 없습니다. 대부분의 산세리프가 이에 가깝습니다.</li>
        <li><b>올드 스타일</b> 서체는 르네상스 펜글씨를 본뜬 것으로, 중간 정도의 대비와 왼쪽으로 기운 <b>비스듬한</b> 스트레스를 가집니다. 넓은 펜을 비스듬히 잡았을 때 생기는 각도입니다.</li>
        <li>18세기의 <b>트랜지셔널</b> 서체는 대비를 높이고 스트레스를 거의 수직으로 세웁니다.</li>
        <li>1800년경의 <b>모던</b>, 즉 디돈 서체는 극단으로 갑니다. 머리카락처럼 가는 획, 아주 굵은 획, 수직 스트레스, 얇고 평평한 세리프입니다.</li>
      </ul>
      <p>대비는 쓰임에 영향을 줍니다. 대비가 큰 서체는 큰 크기에서 반짝이지만, 작거나 화면에서는 가는 획이 흐려지고 끊깁니다. 대비가 작은 서체는 작은 크기와 먼 거리에서도 잘 버팁니다. 세리프는 가는 획을 따라갑니다. 디돈에서는 가는 획만큼 가늘고, 산세리프에는 없습니다.</p>`,
    cam: { target: [ST.contrast - 0.2, 5.2, 0], az: -6, el: 4, dist: 40 }, lit: 'stress', look: {}, scene: 'contrast',
    fig: "굵은 획, 가는 획, 그리고 스트레스",
  },
  {
    kicker: '5.2', title: "서체 분류하기", sub: "세리프, 산세리프, 슬랩 세리프, 스크립트, 디스플레이; 패밀리와 굵기",
    body: `
      <p class="lede">서체는 획의 모양에 따라 몇 개의 큰 부류로 나뉩니다. 부류의 이름을 말하면, 누구도 단어를 읽기 전에 그 글자가 어떤 목소리를 가졌는지 독자, 의뢰인, AP 심사자에게 전해집니다.</p>
      ${tbl(['class', "특징", "예를 들면", "주로 쓰이는 곳"], M.CLASSES.map(c => [c.name, c.text, c.eg, c.use]))}
      <p>그림은 소문자 n 하나를 각 부류로 짭니다. 차이의 많은 부분이 몇 군데에 있음을 보세요. 획의 끝(브래킷 세리프, 슬랩, 없음), 줄기와 아치의 대비, 스크립트의 각도와 이음입니다.</p>
      <p><b>서체(typeface)</b>는 디자인이고, <b>패밀리</b>는 그 변형들을 모읍니다. ${M.WEIGHTS.map(([n, w]) => `${n.toLowerCase()} (${w})`).join(', ')} 같은 굵기, 너비(좁은 것, 넓은 것), 이탤릭입니다. 한 패밀리 안에서 작업하거나, 뚜렷이 대비되는 두 패밀리를 짝지으면(예를 들어 본문은 세리프, 제목은 산세리프) 레이아웃에 충분한 <b>다양성</b>과 함께 <b>통일성</b>이 생깁니다. 거의 비슷한 두 서체는 선택이 아니라 실수처럼 보입니다.</p>
      <p>엄밀히 <b>폰트</b>는 서체의 한 스타일(Garamond Bold Italic)이지만, 요즘은 두 말을 흔히 섞어 씁니다.</p>`,
    cam: { target: [ST.classes, 3.4, 0], az: -3, el: 6, dist: 78 }, lit: 'pick', look: {}, scene: 'classes',
    fig: "다섯 부류의 n 하나",
  },
  {
    kicker: '5.3', title: "크기, 굵기, 위계", sub: "포인트와 파이카; 독자가 볼 수 있는 단계",
    body: `
      <p class="lede">독자는 페이지를 어떤 순서로 받아들이고, 그 순서는 디자이너가 정합니다. 가장 강한 도구는 크기와 굵기입니다. 크고 굵은 것을 먼저 읽고, 작고 가는 것을 마지막에 읽습니다.</p>
      <p>글자 크기는 <b>포인트</b>로 잽니다. 1인치에 ${M.PT_IN}포인트이고 <b>파이카</b>는 ${M.PT_PICA}포인트입니다(그래서 6파이카가 1인치). 인쇄물의 본문은 보통 9~12포인트이고, 제목은 그보다 크면 됩니다.</p>
      <p>그림의 페이지는 모든 단계가 똑같이 시작합니다. ${M.FLAT.pt} pt, 보통 굵기입니다. 독자에게 어디서 시작할지 알려 주는 것이 없습니다. 그런 다음 단계가 갈라집니다.</p>
      ${tbl(['level', 'size', 'weight'], M.LEVELS.map(l => [l.name, `${l.pt} pt`, `${l.wt}${l.wt === 700 ? ' (bold)' : ' (regular)'}`]))}
      <p>제목은 본문 크기의 ${LV('head').pt / LV('body').pt}배, 부제목은 ${LV('sub').pt / LV('body').pt}배입니다. 일부러 다르게 했음이 보일 만큼 큰 차이입니다. 12 pt와 13 pt처럼 너무 가까운 단계는 실수로 읽힙니다. 크기, 굵기, 색, 위치, 요소 둘레의 공간이 모두 그 요소의 순위를 더하고, 서로 거스를 수도 있습니다. 회색 페이지의 작은 빨간 단어가 큰 회색 단어보다 앞설 수 있습니다.</p>
      <p><b>위계</b>는 AP 루브릭의 2-D 기능 중 하나이며 글에만 해당하지 않습니다. 모든 구성에는 보는 순서가 있습니다. 글이 있는 디자인에서는 글의 단계가 그 순서를 가장 의도적으로 만드는 곳입니다.</p>`,
    cam: { target: [ST.hier, 6.2, 0], az: -6, el: 2, dist: 44 }, lit: 'head', look: {}, scene: 'hier',
    fig: "평면에서 3단계로",
  },
  {
    kicker: '5.4', title: "커닝, 트래킹, 행간", sub: "글자 사이, 단어에 걸쳐, 줄 사이의 공간",
    body: `
      <p class="lede">글자는 글자 못지않게 글자 둘레의 공간입니다. 세 가지 조절이 그것을 정하며, 각각 다른 문제에 답합니다.</p>
      <ul>
        <li><b>커닝</b>은 특정한 한 쌍의 글자 사이 공간을 조절합니다. ${M.KERN.pair}, To, LT 같은 쌍은 모양 때문에 기본 간격에서는 구멍이 생깁니다. 그림에서 V는 ${neg(M.KERN.kern)}단위(em의 천 분의 일)만큼 A의 공간으로 들어가고, V의 몸통이 A의 몸통과 겹칩니다.</li>
        <li><b>트래킹</b>(자간)은 글 한 덩어리의 모든 글자 사이에 똑같은 공간을 더하거나 뺍니다. 그림은 단어 ${M.TRACK.word}의 트래킹을 ${neg(M.TRACK.lo)}에서 +${M.TRACK.hi}까지 바꿉니다. 큰 디스플레이 글자는 트래킹을 살짝 좁히는 편이 보기 좋은 경우가 많고, 작은 대문자나 모두 대문자인 줄은 보통 양의 트래킹이 필요합니다.</li>
        <li><b>행간</b>(leading, “bedding”과 운이 같음)은 한 기준선에서 다음 기준선까지의 거리로, 금속 활자 줄 사이에 끼우던 납(lead) 조각에서 이름이 왔습니다. 글자 크기/행간으로 씁니다. ${M.LEAD.size}/${M.LEAD.steps[1]}은 ${M.LEAD.size}포인트 글자에 기준선 간격 ${M.LEAD.steps[1]}포인트입니다. 많은 레이아웃 프로그램은 기본값을 크기의 ${pc(M.LEAD.auto)}로 둡니다. ${M.LEAD.size}/${M.LEAD.steps[0]}은 줄 사이를 붙여 짠 것이고, ${M.LEAD.size}/${M.LEAD.steps[2]}은 벌려 짠 것입니다.</li>
      </ul>
      <p>행간이 너무 적으면 줄이 빽빽해져 어센더와 디센더가 부딪치고, 너무 많으면 줄들이 떨어져 줄무늬처럼 됩니다. 줄이 길수록 눈이 다음 줄의 시작을 찾을 수 있도록 행간이 더 필요합니다.</p>
      <p>이 모두가 <b>공간</b>과 <b>리듬</b>에 대한 선택입니다. 서술형 답에서 “제목이 하나의 모양으로 읽히도록 트래킹을 좁혔다”는 과정을 설명하지만, “폰트를 바꿨다”는 그렇지 않습니다.</p>`,
    cam: { target: [ST.spacing + 0.6, 3.4, 0], az: -4, el: 4, dist: 80 }, lit: 'kernAmt', look: {}, scene: 'spacing',
    fig: "커닝, 트래킹, 행간",
  },
  {
    kicker: '5.5', title: "정렬과 레이아웃 격자", sub: "여백, 단, 단 사이; 왼끝, 가운데, 양끝 맞춤",
    body: `
      <p class="lede">격자는 페이지의 모든 요소가 맞춰지는 보이지 않는 선들의 모음입니다. 어느 두 페이지도 같지 않은데도 잘 디자인된 잡지가 질서 있게 느껴지는 이유입니다.</p>
      <p>그림의 페이지는 US 레터 크기로 ${M.PAGE.w} × ${M.PAGE.h} 포인트이고, ${M.PAGE.margin}포인트 여백과 ${M.PAGE.gutter}포인트 <b>단 사이</b>(gutter)로 나뉜 ${M.PAGE.cols}개 단이 있습니다. 각 단의 너비는 (${M.PAGE.w} − 2 × ${M.PAGE.margin} − ${M.PAGE.cols - 1} × ${M.PAGE.gutter}) ÷ ${M.PAGE.cols} = ${M.COL}포인트입니다. 요소는 임의의 정수 개의 단에 걸칠 수 있습니다. 이미지는 네 단(${M.span(4)}포인트, 단 사이 포함)에, 텍스트 블록은 두세 단에 걸칩니다.</p>
      <p>모든 것이 같은 가장자리를 공유하므로 멀리 떨어져 있어도 부분들이 서로 관련됩니다. 격자는 <b>반복</b>과 <b>연결</b>로 <b>통일성</b>을 주고, 각 요소가 몇 개의 단을 차지하느냐로 <b>다양성</b>의 여지를 남깁니다. 격자를 일부러 한 번 깨는 것은 <b>강조</b>를 만드는 방법입니다.</p>
      <p>각 블록 안에서 글은 네 가지 방법 중 하나로 정렬되며, 차례로 보여 줍니다.</p>
      ${tbl(['alignment', "하는 일"], M.ALIGN.map(a => [a.name, a.text]))}`,
    cam: { target: [ST.grid, 8.4, 0], az: -5, el: 2, dist: 54 }, lit: 'gText', look: {}, scene: 'grid',
    fig: "여섯 단, 네 가지 정렬",
  },
  {
    kicker: '5.6', title: "알아보기 쉬움과 읽기 쉬움", sub: "글자를 구별하기; 글을 편하게 읽기",
    body: `
      <p class="lede">이 두 말은 흔히 하나처럼 쓰이지만, 서로 다른 것을 가리키며 서로 다른 곳에서 정해집니다.</p>
      <ul>
        <li><b>식별성</b>(legibility)은 한 글자를 다른 글자와 얼마나 쉽게 구별하는가입니다. 서체의 디자인에 속합니다. 넉넉한 x-높이, 열린 카운터, 대문자 I, 소문자 l, 숫자 1이나 rn과 m처럼 닮은 글자의 뚜렷하게 다른 모양이 그 예입니다. 디스플레이 서체는 눈에 띄면서도 식별하기 어려울 수 있습니다.</li>
        <li><b>가독성</b>(readability)은 글 전체를 줄마다 얼마나 쉽게 읽는가입니다. 글자를 어떻게 짰는지에 속합니다. 크기, 줄 길이, 행간, 정렬, 글자와 배경 사이의 명도 대비입니다.</li>
      </ul>
      <p>그림은 ${M.WORDS.length}개 단어의 가상 문단을 줄 길이, 즉 <b>행 길이(measure)</b>가 ${M.MEASURE.min}자에서 ${M.MEASURE.max}자까지 변할 때 다시 흘립니다. ${M.MEASURE.min}에서는 ${M.flow(M.MEASURE.min).length}개의 짧은 줄로 끊겨 눈이 계속 뜁니다. ${M.MEASURE.max}에서는 ${M.flow(M.MEASURE.max).length}개의 긴 줄이 되어 눈이 돌아오는 길에 자리를 잃습니다. 로버트 브링허스트의 <i>The Elements of Typographic Style</i>(1992)은 한 단에 편안한 길이로 ${M.MEASURE.lo}자에서 ${M.MEASURE.hi}자(파랑)를, 이상적인 길이로 ${M.MEASURE.ideal}자를 듭니다.</p>
      <p>명도 대비도 그만큼 중요합니다. 밝은 바탕의 어두운 글자가 가장 쉽게 읽힙니다. 어두운 바탕의 밝은 글자(<b>반전</b>)는 조금 더 크거나 굵어야 합니다. 복잡한 사진 위의 글자는 <b>형과 배경</b>의 관계를 잃어 읽을 수 없게 될 수 있습니다. 식별성이 좋은 서체도 잘못 짜면 읽기 어렵고, 식별성이 덜한 서체도 잘 짜면 편하게 읽힙니다.</p>`,
    cam: { target: [ST.read - 0.2, 4.4, 0], az: -5, el: 2, dist: 50 }, lit: 'mMark', look: {}, scene: 'read',
    fig: "한 문단, 여러 행 길이",
  },
  {
    kicker: '5.7', title: "글과 이미지를 함께", sub: "캡션, 오버레이, 런어라운드, 이미지로서의 글자; 병치",
    body: `
      <p class="lede">글과 그림이 한 면을 나누면, 각각이 다른 쪽의 의미를 바꿉니다. 디자이너는 어느 쪽이 이끌지, 어떻게 맞닿을지, 둘이 서로 동의하는지를 정합니다.</p>
      ${tbl(['relationship', "일어나는 일"], M.MODES.map(m => [m.name, m.text]))}
      <p>그림은 하나의 제목, 캡션, 텍스트 블록, 가상의 사진을 네 가지 방식으로 옮겨 놓습니다. 오버레이에서는 글자가 어두운 언덕 위에 놓이며, 뒤에 깐 반투명한 어두운 띠인 <b>스크림</b>이 명도 대비를 지켜 줍니다. 런어라운드에서는 이미지 옆에서 줄이 짧아져 글과 이미지가 하나의 모양을 이룹니다. 마지막에서는 두 글자가 포스터를 채우고 사진이 o의 카운터에 들어가도록 줄어듭니다. 글자가 이미지가 된 것입니다.</p>
      <p>글은 그림을 <b>고정</b>(anchor)하여 그것이 뜻할 수 있는 바를 좁히기도 합니다(기호학자 롤랑 바르트가 “Rhetoric of the Image”, 1964에서 쓴 용어). 빈 거리 사진은 “Sunday morning”이라는 캡션이 붙으면 한 가지를, “Curfew”가 붙으면 다른 가지를 뜻합니다. 이미지와 모순되는 단어를 맞세우면 그 충돌에서 의미가 나옵니다. 이것이 <b>병치</b>이며 AP 루브릭의 2-D 기능입니다.</p>
      <p>이미지나 글이 여러분의 것이 아니라면 과정의 예술적 진실성 규정이 적용됩니다. 기존의 사진, 이미지, 작품은 반드시 출처를 밝히고 여러분 자신의 연습, 실험, 수정을 통해 눈에 띄게 변형해야 합니다.</p>`,
    cam: { target: [ST.textimg, 7.6, 0], az: -6, el: 2, dist: 50 }, lit: 'tHead', look: {}, scene: 'textimg',
    fig: "글이 그림을 만나는 네 가지 방법",
  },
  {
    kicker: '5.8', title: "노출: 조리개, 셔터 속도, ISO", sub: "f값과 스톱; 등가 노출",
    body: `
      <p class="lede">사진은 평평한 면에 기록된 빛입니다. 센서(또는 필름)가 모으는 빛의 양이 <b>노출</b>이고, 세 가지 설정이 이를 조절합니다.</p>
      <ul>
        <li><b>조리개</b>: 렌즈의 구멍. <b>f값</b> <i>N</i>은 초점 거리를 구멍의 지름으로 나눈 값입니다. f/2의 50 mm 렌즈는 구멍이 25 mm입니다. f값이 클수록 구멍은 작습니다. 들어오는 빛은 구멍의 넓이에 비례하므로 1/<i>N</i>²에 비례합니다.</li>
        <li><b>셔터 속도</b>: 셔터가 열려 있는 시간(초). 빠르면 움직임을 멈추고, 느리면 흐림으로 기록하며, 정지 이미지에서 <b>시간</b>을 보여 주는 방법입니다.</li>
        <li><b>ISO</b>: 센서 신호를 얼마나 세게 증폭하는가. ISO를 두 배로 하면 같은 빛에서 밝기가 두 배가 되고, 알갱이 같은 얼룩인 <b>노이즈</b>도 더해집니다.</li>
      </ul>
      <p><b>스톱</b>은 빛이 두 배 또는 절반이 되는 것입니다. 한 스톱씩 오르는 f값은 넓이를 절반으로 하므로 √2배씩 커집니다: ${[3, 4, 5, 6, 7, 8].map(f).join(', ')}. 한 스톱씩의 셔터 속도는 절반씩 줄어듭니다: ${[9, 8, 7, 6, 5].map(t).join(', ')}(표시된 숫자는 반올림한 것으로, ${M.T_MARK[7]}은 1/128을 뜻합니다).</p>
      <p>조리개를 한 스톱 조이고 셔터를 한 스톱 더 오래 열면 빛은 같습니다. 그림은 같은 노출을 차례로 보여 줍니다. 빛을 빨간 블록으로 그리고, 높이는 조리개의 넓이, 길이는 시간, 깊이는 ISO이므로 부피는 변하지 않습니다.</p>
      ${tbl(['aperture', 'shutter', 'ISO'], M.EXPSEQ.map(([j, k, iso]) => [f(j), t(k), iso]))}
      <p>각각은 ISO 100에서 노출 값 ${M.EV(...M.EQUIV[0].slice(0, 2))}입니다(EV = log₂(<i>N</i>²/<i>t</i>); ${t(7)}에서 ${f(6)}는 표시된 숫자로 ${M.evOf(8, 1 / 125).toFixed(2)}). 어느 것을 고를지는 그 밖에 무엇을 원하는가에 달려 있습니다. 무용수를 멈추려면 빠른 셔터, 깊이를 위해서는 작은 조리개, 깨끗한 이미지를 위해서는 낮은 ISO입니다. “sunny 16” 규칙은 밝은 햇빛에서 f/16, 셔터 속도는 1/ISO입니다.</p>`,
    cam: { target: [ST.exposure + 0.4, 4.0, 0], az: -16, el: 12, dist: 70 }, lit: 'prism', look: {}, scene: 'exposure',
    fig: "같은 노출",
  },
  {
    kicker: '5.8', title: "피사계 심도와 초점 거리", sub: "무엇이 선명한가, 그리고 렌즈가 얼마나 넓게 보는가",
    body: `
      <p class="lede">렌즈는 한 거리에서 선명하게 초점을 맺습니다. 더 가깝거나 먼 점들은 센서에서 작은 흐림 원으로 퍼지며, 그것이 충분히 작은 동안은 여전히 선명해 보입니다. 선명해 보이는 거리의 범위가 <b>피사계 심도</b>입니다.</p>
      <p>세 가지가 이를 정합니다. 조리개(f값이 클수록 심도가 깊음), 초점 거리(긴 렌즈일수록 얕음), 초점을 맞춘 거리(가까울수록 얕음)입니다. 그림은 ${M.LENS.s / 1000} m의 피사체(빨강)에 초점을 맞추고 ${M.POSTS.map(p => p / 1000).join(', ')} m에 기둥들을 놓았으며, 각각의 흐림 원을 위에 그립니다. 풀프레임 센서와 “선명하다”의 한계 ${M.LENS.c} mm로 보면:</p>
      ${tbl(['lens', "선명한 범위:", 'to'], M.DOFSEQ.filter((x, i, a) => a.findIndex(y => y[0] === x[0] && y[1] === x[1]) === i).map(([fl, N]) => { const z = DZ(fl, N); return [`f/${N}에서 ${fl} mm`, `${m1(z.near)} m`, z.far === Infinity ? 'infinity' : `${m1(z.far)} m`]; }))}
      <p>얕은 심도는 피사체를 부드러운 배경에서 떼어 냅니다. <b>강조</b>와 뚜렷한 <b>형과 배경</b>의 관계를 만드는 방법입니다. 깊은 심도는 가까운 곳과 먼 곳 모두 장면 전체가 읽히게 합니다.</p>
      <p><b>초점 거리</b>는 <b>화각</b>도 정합니다. 너비 36 mm의 프레임에서 24 mm 광각 렌즈는 ${M.aov(24).toFixed(1)}°, 50 mm “표준” 렌즈는 ${M.aov(50).toFixed(1)}°, 200 mm 망원 렌즈는 ${M.aov(200).toFixed(1)}°를 봅니다. 긴 렌즈는 거리를 납작하게 눌러 가까운 곳과 먼 곳을 겹쳐 쌓는 듯하고, 광각은 거리를 과장하며 아주 가까이에서는 얼굴을 왜곡합니다.</p>`,
    cam: { target: [ST.dof + 1.4, 2.8, 0], az: -12, el: 22, dist: 66 }, lit: 'zone', look: {}, scene: 'dof',
    fig: "피사계 심도",
  },
  {
    kicker: '5.9', title: "래스터와 벡터 이미지", sub: "픽셀 대 패스; 확대하면 어떻게 되는가",
    body: `
      <p class="lede">디지털 이미지는 두 가지 방식 중 하나로 저장되며, 그 차이가 이미지로 할 수 있는 일을 정합니다.</p>
      <ul>
        <li><b>래스터</b>(비트맵) 이미지는 각각 하나의 색을 담은 <b>픽셀</b>의 격자입니다. 사진, 스캔, 디지털 회화는 래스터입니다. JPEG, PNG, TIFF, 그리고 Photoshop 파일의 레이어도 그렇습니다. 그림의 원반은 ${M.PX.n} × ${M.PX.n} = ${M.PX.n ** 2}개의 픽셀입니다.</li>
        <li><b>벡터</b> 이미지는 기하로 저장됩니다. 직선이나 곡선으로 이어진 <b>기준점</b>, 각 곡선의 모양을 잡는 <b>핸들</b>, 그리고 색으로 채우거나 선을 두른 것입니다. 로고, 아이콘, 일러스트, 글자 자체(폰트의 글자는 윤곽선)가 벡터입니다. SVG, Illustrator 파일, 폰트가 그렇습니다.</li>
      </ul>
      <p>둘 다 ${pc(M.ZOOM)}로 확대해 보세요. 래스터 이미지는 픽셀이 전보다 늘지 않았으므로 각 픽셀이 커지고 가장자리가 계단이 됩니다. 벡터 원은 네 기준점에서 새 크기로 다시 그려져 여전히 선명합니다. (네 개의 3차 곡선은 각 핸들이 반지름의 약 ${M.BEZ_K.toFixed(3)} 길이일 때 거의 완벽한 원이 됩니다.)</p>
      <p>그래서 여러 크기로 인쇄할 작품(로고나 레터링)은 벡터로 그리는 것이 가장 좋고, 연속적인 색조, 질감, 사진의 세부는 래스터가 필요합니다. 많은 작품이 둘을 결합합니다. 래스터 사진 위에 벡터 글자를 얹는 식입니다.</p>`,
    cam: { target: [ST.raster, 4.0, 0], az: -4, el: 4, dist: 64 }, lit: 'vectorG', look: {}, scene: 'raster',
    fig: "확대한 래스터와 벡터",
  },
  {
    kicker: '5.9', title: "해결", sub: "픽셀, 인치당 픽셀 수, 그리고 인쇄물의 크기",
    body: `
      <p class="lede">래스터 이미지는 픽셀 수가 정해져 있습니다. 얼마나 크게 인쇄되는가는 픽셀을 얼마나 촘촘히 채우느냐에 달려 있습니다.</p>
      <p><b>픽셀 크기</b>는 이미지의 가로와 세로 픽셀 수입니다. 그림의 파일은 ${loc(M.IMG.w)} × ${loc(M.IMG.h)}, ${M.MP}메가픽셀입니다. 인쇄용 <b>해상도</b>는 <b>인치당 픽셀 수(ppi)</b>이고,</p>
      <p style="text-align:center">인쇄 크기 = 픽셀 수 ÷ ppi.</p>
      ${tbl(['ppi', "인쇄 크기(인치)"], M.PPI.map(p => [p, M.printIn(p).join(' × ')]))}
      <p>같은 파일이 가까이서 보는 인쇄물의 흔한 기준인 300 ppi에서는 ${w300} × ${h300}인치 인쇄물이 되고, 150 ppi에서는 ${w150} × ${h150}인치가 되어 픽셀 하나의 폭이 두 배가 됩니다. ppi를 절반으로 하면 각 변은 두 배, 넓이는 네 배가 됩니다. 그림의 격자는 ${M.CELL} × ${M.CELL}픽셀 블록을 표시합니다. 하나(빨강)가 커지는 것을 보세요.</p>
      <p>ppi만 바꾸면 픽셀은 하나도 바꾸지 않고 인쇄물 크기만 바뀝니다. <b>리샘플링</b>(업샘플링)은 이웃 픽셀로부터 새 픽셀을 만들어 내지만 세부를 더하지는 않으므로, 작은 이미지를 그렇게 키우면 흐릿해 보입니다. 충분한 픽셀로 시작하세요. 작품은 가능한 한 가장 높은 품질로 촬영하세요. 과정 설명은 “out of focus, lacking in contrast and detail, distorted, too light or dark”인 이미지는 성공에 도움이 되지 않는다고 경고하고, 편집은 “in the high-resolution file”에서 마무리한 뒤 제출 규격에 맞는 사본을 저장하라고 조언합니다.</p>
      <p>(<b>dpi</b>, 인치당 점 수는 원래 프린터의 잉크 점을 가리키지만 ppi의 뜻으로도 흔히 쓰입니다.)</p>`,
    cam: { target: [ST.res - 0.4, 6.0, 0], az: -5, el: 4, dist: 56 }, lit: 'pxgrid', look: {}, scene: 'res',
    fig: "한 파일, 네 가지 인쇄 크기",
  },
  {
    kicker: '5.9', title: "레이어와 마스크", sub: "쌓는 순서, 불투명도, 투명도; 지우지 않고 숨기기",
    body: `
      <p class="lede">디지털 이미지 프로그램은 그림을 투명한 필름 여러 장처럼 쌓은 <b>레이어</b>로 만듭니다. 투명한 부분을 빼면 위에 있는 것이 아래에 있는 것을 덮습니다.</p>
      <p>그림은 3개 레이어의 이미지를 떼어 놓습니다. 맨 아래 배경, 사진 레이어, 맨 위의 글자 레이어입니다. 각 레이어는 100%(꽉 참)부터 0%(보이지 않음)까지의 <b>불투명도</b>가 있고, 빈 영역은 <b>투명</b>해서 아래 레이어가 비쳐 보입니다. <b>레이어</b>, <b>불투명도</b>, <b>투명도</b>는 모두 AP 루브릭의 2-D 기능입니다.</p>
      <p><b>레이어 마스크</b>는 레이어와 짝지은 회색조 이미지입니다. <b>흰색은 드러내고</b>, <b>검정은 가리고</b>, 회색은 일부만 드러냅니다(50% 회색은 절반의 세기로 보여 줌). 그림에서는 마스크의 가장자리가 가로질러 미끄러지면서 마스크가 검정이 되는 곳에서 사진이 사라졌다가 돌아옵니다. 가장자리는 자르듯 끊기지 않고 부드러운 그러데이션인 <b>페더링</b>이 되어 있습니다.</p>
      <p>마스킹은 <b>비파괴적</b>입니다. 가려진 픽셀은 그대로 있으므로 마스크를 다시 칠해 되살릴 수 있습니다. 지우개는 그것을 삭제합니다. 이렇게 작업하면 수정이 쉬워집니다. 버전을 남기고, 아이디어를 자기 레이어에서 시험하고, 비교하세요.</p>
      <p>포트폴리오의 이미지마다 디지털 도구 칸(${M.FIELDS.digital}자)이 있습니다. “Photoshop: layer masks to blend two scans; curves adjustment”는 “edited digitally”보다 심사자에게 더 많은 것을 알려 줍니다. 과정 설명은 또한 최종 제출 작품에 생성형 AI 도구를 쓰면 점수가 취소될 수 있다고 밝힙니다.</p>`,
    cam: { target: [ST.layers + 1.2, 4.2, 0], az: -34, el: 14, dist: 42 }, lit: 'maskL', look: {}, scene: 'layers',
    fig: "레이어 쌓기와 마스크",
  },
  {
    kicker: '5.10', title: "판화, 콜라주, 혼합 매체", sub: "볼록판, 오목판, 스크린 인쇄; 붙인 오린 종이",
    body: `
      <p class="lede">판화는 <b>판</b>(블록, 플레이트, 스크린)에 이미지를 만들어 종이에 옮기므로, 같은 이미지를 <b>에디션</b>으로 여러 번 찍을 수 있습니다. 과정은 잉크가 어디에 있는가에 따라 다릅니다.</p>
      ${tbl(['process', "예를 들면", "잉크가 있는 곳"], M.PROC.map(p => [p.name, p.ex, p.ink]))}
      <ul>
        <li><b>볼록판</b>(relief): 흰색으로 남을 부분을 파냅니다. 롤러(브레이어)가 남은 볼록한 면에 잉크를 묻힙니다.</li>
        <li><b>오목판</b>(intaglio): 금속판에 선을 손으로 새기거나(엔그레이빙, 드라이포인트) 산으로 부식시킵니다(에칭). 그 안에 잉크를 밀어 넣고 표면을 닦은 뒤, 프레스가 젖은 종이를 선 안으로 밀어 넣습니다.</li>
        <li><b>스크린 인쇄</b>(공판화): 고운 망 위의 스텐실이 잉크를 막고, 스퀴지가 열린 부분으로 잉크를 밀어 냅니다. 각 색은 보통 자기 스크린이 있고 맞춰서 인쇄합니다.</li>
      </ul>
      <p>그림은 세 가지를 한꺼번에 돌립니다. 아래의 인쇄물을 보세요. 볼록판과 오목판 인쇄물은 판의 <b>거울상</b>입니다. 종이를 판 위에 뒤집어 놓았다가 떼기 때문에 글자는 거꾸로 새겨야 합니다. 스크린 인쇄는 반전되지 않습니다. 종이가 스크린 아래에 앞면이 위로 놓이기 때문입니다. (네 번째 계열인 리소그래피는 기름과 물이 서로 밀어내는 성질을 이용해 평평한 돌이나 판에서 찍습니다.)</p>
      <p><b>콜라주</b>는 오리거나 찢은 재료(종이, 사진, 천)를 바탕에 붙입니다. 조르주 브라크와 파블로 피카소가 1912년에 첫 <i>papiers collés</i>를 만들었습니다. <b>혼합 매체</b>는 한 작품에 여러 과정을 결합합니다. 그림을 덧그린 스크린 인쇄, 위에 칠한 콜라주입니다. 콜라주는 <b>레이어</b>, <b>불투명도</b>, <b>병치</b> 위에 만들어지며, 그 안에 쓴 발견된 이미지도 다른 기존 작품처럼 출처를 밝히고 변형해야 합니다.</p>`,
    cam: { target: [ST.print, 0.8, 0], az: -3, el: 20, dist: 82 }, lit: 'prints', look: {}, scene: 'print',
    fig: "잉크가 놓이는 곳",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const anat = s => M.ANAT[M.cycle(s, 'anatomy', M.ANAT.length).k];
const stage = s => M.contrastAt(M.U(s, 'contrast'));
const cls = s => M.CLASSES[M.cycle(s, 'classes', M.CLASSES.length).k];
const lvl = (s, k) => M.levelNow(LV(k), M.hierAt(M.U(s, 'hier')));
const sp = s => { const u = M.U(s, 'spacing'); return { kern: Math.round(M.kernAt(u)), track: Math.round(M.trackAt(u)), lead: +M.leadAt(u).toFixed(1) }; };
const algn = s => { const st = M.stepper(M.U(s, 'grid'), M.ALIGN.length, 0.72); return M.ALIGN[st.t < 0.5 ? st.k : st.next]; };
const meas = s => M.measureAt(M.U(s, 'read'));
const mode = s => { const st = M.stepper(M.U(s, 'textimg'), M.MODES.length, 0.7); return M.MODES[st.t < 0.5 ? st.k : st.next]; };
const ex = s => M.EXPSEQ[M.expAt(M.U(s, 'exposure')).k];
const dq = s => M.DOFSEQ[M.dofAt(M.U(s, 'dof')).k];
const ppi = s => M.PPI[M.resAt(M.U(s, 'res')).k];
const shown = s => { const e = M.edgeAt(M.U(s, 'layers')); let a = 0; for (let i = 0; i < M.STRIPS; i++) a += M.maskAt((i + 0.5) / M.STRIPS, e); return a / M.STRIPS; };
const letterP = (ch, text) => ({ text, facts: s => [["지금 설명하는 것:", anat(s).name.toLowerCase()]] });
export const PLATES = {
  pGrid: { text: "포스터의 격자: 여백 안의 여섯 단. 모든 요소가 단의 가장자리에서 시작하고 끝납니다.", facts: () => [['columns', '6']] },
  pImage: { text: "이미지: 전체 너비에 걸친 가상의 사진(하늘, 해, 언덕).", facts: () => [['rank', "둘째, 제목 다음"]] },
  pHead: { text: "제목: 가장 크고 굵은 글자, 하나의 강한 색으로 되어 있어 가장 먼저 읽힙니다.", facts: () => [['rank', 'first']] },
  pBody: { text: "부제목과 본문: 위계의 낮은 단계로, 마지막에 읽힙니다.", facts: () => [['rank', "셋째와 넷째"]] },
  eye: { text: "독자의 눈이 쉬는 곳(고정). 그다음 눈은 다음 것으로 뜁니다(단속 운동).", facts: s => [['path', "제목 → 이미지 → 부제목 → 본문"], ['stop', `5개 중 ${M.stepper(M.U(s, 'poster'), 5, 0.55).k + 1}개`]] },
  H: letterP('H', "대문자 H: 대문자 높이까지 오는 줄기 두 개, 가로대, 브래킷 세리프 네 개."),
  o: letterP('o', "소문자 o: 카운터를 둘러싼 보울. 평평한 글자만큼 커 보이도록 기준선과 x-높이를 살짝 넘어갑니다."),
  d: letterP('d', "소문자 d: 보울과, x-높이 위로 어센더가 솟은 줄기."),
  p: letterP('p', "소문자 p: 보울과, 기준선 아래로 디센더가 내려온 줄기."),
  guides: { text: "서체가 그려지는 안내선, 단위는 em의 천 분의 일.", facts: () => M.GUIDES.map(g => [g.name, neg(g.y)]) },
  measure: { text: "설명하는 부분을 기준선에서부터 재거나 그 자리에서 밝게 표시.", facts: s => [['part', anat(s).name], ["정의", anat(s).text]] },
  oC: { text: "o: 양옆은 굵고 위아래는 더 가늡니다. 얼마나 더 가는가가 대비입니다.", facts: s => { const c = stage(s), k = M.strokes(c.ratio, c.stress); return [["굵은 획 : 가는 획", `${(k.thick / k.thin).toFixed(1)} : 1`], ['stage', M.STAGES[c.k].name]]; } },
  stemC: { text: "l: 줄기 하나, 그리고 o의 가는 획만큼 가는 세리프(모노라인 산세리프에는 없음).", facts: s => [['serifs', stage(s).serif > 0.5 ? 'yes' : 'none']] },
  stress: { text: "스트레스 축: o의 가장 가는 부분을 지나는 선. 올드 스타일에서는 기울고 모던에서는 수직입니다.", facts: s => [['stress', `수직에서 ${Math.round(stage(s).stress)}°`]] },
  serif: { text: "세리프 n: 브래킷 세리프(줄기로 퍼져 이어짐)와 중간 정도의 대비.", facts: () => [['examples', M.CLASSES[0].eg]] },
  sans: { text: "산세리프 n: 세리프가 없고 획의 굵기가 거의 하나.", facts: () => [['examples', M.CLASSES[1].eg]] },
  slab: { text: "슬랩 세리프 n: 줄기만큼 굵은 네모진 세리프.", facts: () => [['examples', M.CLASSES[2].eg]] },
  script: { text: "스크립트 n: 쓴 것처럼 기울고 이어진 하나의 획.", facts: () => [['examples', M.CLASSES[3].eg]] },
  display: { text: "디스플레이 n: 팻 페이스, 머리카락 같은 가는 획과 세리프 대 거대한 줄기. 크게 보도록 만든 것.", facts: () => [['examples', M.CLASSES[4].eg]] },
  pick: { text: "설명하는 부류.", facts: s => [['class', cls(s).name], ["용도", cls(s).use]] },
  page: { text: "US 레터 페이지, 8½ × 11인치, 가상의 글을 막대로 나타낸 그리킹.", facts: () => [['inch', `${M.PT_IN} points`], ['pica', `${M.PT_PICA} points`]] },
  head: { text: "제목: 위계의 첫째.", facts: s => [['size', `${Math.round(lvl(s, 'head').pt)} pt`], ['weight', `${Math.round(lvl(s, 'head').wt)}`]] },
  sub: { text: "부제목: 둘째.", facts: s => [['size', `${Math.round(lvl(s, 'sub').pt)} pt`]] },
  body: { text: "본문: 읽는 단계로, 편안한 크기로 짬.", facts: () => [['size', `${LV('body').pt} pt`]] },
  cap: { text: "캡션: 가장 작은 단계.", facts: s => [['size', `${Math.round(lvl(s, 'cap').pt)} pt`]] },
  kernRow: { text: `쌍 ${M.KERN.pair}: 기울어진 획 때문에 기본 간격에서는 쐐기 모양의 공간이 남습니다.`, facts: s => [["지금의 커닝", `${neg(sp(s).kern)} / 1,000 em`]] },
  sorts: { text: "각 글자의 몸통: 글자 너비에 양옆의 내장 공간(사이드베어링)을 더한 것. 커닝은 몸통이 겹치게 합니다.", facts: () => [['em', `${loc(M.EM)} units`]] },
  kernAmt: { text: "커닝: 한 쌍 사이에서만 뺀 공간.", facts: () => [["이 쌍", `${neg(M.KERN.kern)} units`]] },
  trackRow: { text: `트래킹한 단어 ${M.TRACK.word}: 모든 글자 뒤에 같은 공간을 더함.`, facts: s => [["지금의 트래킹", `${neg(sp(s).track)}`]] },
  trackGap: { text: "트래킹: 모든 쌍 사이에 같은 공간.", facts: () => [["표시된 음역", `${neg(M.TRACK.lo)}에서 +${M.TRACK.hi}`]] },
  leadRow: { text: `${M.LEAD.size}포인트 글자로 된 네 줄.`, facts: s => [['set', `${M.LEAD.size}/${sp(s).lead}`]] },
  leadDim: { text: "행간: 기준선에서 기준선까지, 포인트 단위.", facts: s => [['now', `${sp(s).lead} pt`], ['auto', `크기의 ${pc(M.LEAD.auto)}`]] },
  gPage: { text: `US 레터 페이지, ${M.PAGE.w} × ${M.PAGE.h} 포인트, ${M.PAGE.margin}포인트 여백 안쪽.`, facts: () => [["작업 영역", `${M.PAGE.w - 2 * M.PAGE.margin} × ${M.PAGE.h - 2 * M.PAGE.margin} pt`]] },
  cols: { text: "단(파랑)과 그 사이의 단 사이 공간.", facts: () => [['column', `${M.COL} pt`], ['gutter', `${M.PAGE.gutter} pt`], ["4단", `${M.span(4)} pt`]] },
  gImage: { text: "네 단에 걸친 이미지: 가장자리가 옆과 아래의 글과 맞습니다.", facts: () => [['width', `${M.span(4)} pt`]] },
  gHead: { text: "여섯 단 전체에 걸친 제목.", facts: () => [['width', `${M.span(6)} pt`]] },
  gText: { text: "두 단과 세 단에 놓인 텍스트 블록, 차례로 정렬.", facts: s => [['alignment', algn(s).name]] },
  rText: { text: `${M.WORDS.length}개 단어의 가상 문단, 행 길이에 맞춰 다시 흐름.`, facts: s => [['lines', `${M.flow(meas(s)).length}`]] },
  ruler: { text: `한 줄의 글자 수. 파랑: ${M.MEASURE.lo}~${M.MEASURE.hi}자는 한 단에 편안하고, ${M.MEASURE.ideal}자가 이상적(Bringhurst, 1992).`, facts: () => [['comfortable', `${M.MEASURE.lo}–${M.MEASURE.hi}`]] },
  mMark: { text: "행 길이: 줄의 길이.", facts: s => [['now', `${meas(s)} characters`], ['comfortable?', M.inBand(meas(s)) ? 'yes' : 'no']] },
  tFrame: { text: "가로 12, 세로 16 단위의 포스터: 이미지 하나와 세 종류의 글을 네 가지 방식으로 배치.", facts: s => [['now', mode(s).name]] },
  tImage: { text: "가상의 사진: 하늘, 해, 언덕 둘(가까운 것은 어두움).", facts: s => [['now', mode(s).name]] },
  tHead: { text: "제목, 세 단어.", facts: s => [['relationship', mode(s).name], ["일어나는 일", mode(s).text]] },
  tCaption: { text: "캡션: 이미지에 묶인 짧은 두 줄.", facts: () => [['job', "의미를 고정함"]] },
  tBody: { text: "본문: 런어라운드에서는 이미지를 둘러 흐릅니다.", facts: s => [['now', mode(s).name]] },
  scrim: { text: "스크림: 복잡한 이미지 위에서 글자가 읽히게 해 주는 반투명한 어두운 띠.", facts: () => [['restores', "명도 대비, 형과 배경"]] },
  tGlyphs: { text: "이미지로서의 글자: H와 o가 주된 시각적 형태가 될 만큼 크고, 사진은 o의 카운터 안에 있습니다.", facts: () => [['dominant', "글자꼴"]] },
  aperture: { text: "조리개: 지름이 초점 거리 ÷ f값인 빨간 구멍.", facts: s => [['f-number', f(ex(s)[0])], ['area', "1/N²에 비례"]] },
  prism: { text: "모인 빛을 블록으로 그림: 높이는 조리개의 넓이, 길이는 셔터 시간, 깊이는 ISO.", facts: s => [['settings', `${f(ex(s)[0])}, ${t(ex(s)[1])}, ISO ${ex(s)[2]}`], ['exposure', `ISO 100에서 EV ${M.EV(ex(s)[0], ex(s)[1]) - Math.log2(ex(s)[2] / 100)}`]] },
  tile: { text: "사진의 한 조각: 보이는 모든 설정에서 같은 밝기.", facts: () => [['exposure', 'unchanged']] },
  noise: { text: "노이즈: 신호를 증폭할수록 늘어나는 무작위 얼룩.", facts: s => [['ISO', `${ex(s)[2]}`]] },
  lensD: { text: "풀프레임(36 × 24 mm) 센서 카메라, 3 m에 초점.", facts: s => [['lens', `f/${dq(s)[1]}에서 ${dq(s)[0]} mm`]] },
  ground: { text: "카메라로부터 미터 단위로 표시한 바닥.", facts: () => [['axis', `0에서 ${M.DEPTH / 1000} m`]] },
  postsD: { text: "피사체의 앞과 뒤, 1.5, 6, 10 m에 있는 기둥.", facts: s => { const [fl, N] = dq(s); return M.POSTS.filter(p => p !== M.LENS.s).map(p => [`${p / 1000} m`, M.blur(fl, N, p) <= M.LENS.c ? "선명해 보임" : 'blurred']); } },
  subject: { text: "피사체, 렌즈의 초점이 맞은 곳: 흐림 원은 한 점입니다.", facts: () => [['distance', `${M.LENS.s / 1000} m`]] },
  zone: { text: `피사계 심도: 흐림 원이 ${M.LENS.c} mm 아래로 머무는 거리들.`, facts: s => { const [fl, N] = dq(s), z = DZ(fl, N); return [['near', `${m1(z.near)} m`], ['far', z.far === Infinity ? 'infinity' : `${m1(z.far)} m`]]; } },
  discs: { text: "흐림 원: 각 거리의 점이 센서에서 얼마나 퍼지는가(확대해 그림).", facts: s => { const [fl, N] = dq(s); return M.POSTS.map(p => [`${p / 1000} m`, `${M.blur(fl, N, p).toFixed(3)} mm`]); } },
  fan: { text: "프레임의 36 mm 너비에 걸친 화각.", facts: s => [['lens', `${dq(s)[0]} mm`], ['angle', `${M.aov(dq(s)[0]).toFixed(1)}°`]] },
  rasterG: { text: `래스터 원반: ${M.PX.n} × ${M.PX.n} 픽셀, 각각 한 가지 색. 확대하면 픽셀이 그냥 커집니다.`, facts: s => [['zoom', pc(M.zoomAt(M.U(s, 'raster')))], ['pixels', `${M.PX.n ** 2}`]] },
  vectorG: { text: "벡터 원반: 닫힌 패스 하나, 채워짐. 확대하면 새 크기로 다시 그려집니다.", facts: s => [['zoom', pc(M.zoomAt(M.U(s, 'raster')))], ['edge', "여전히 매끄러움"]] },
  anchors: { text: "기준점 네 개, 각각 그 점을 지나는 곡선의 방향을 정하는 핸들 둘.", facts: () => [["핸들 길이", `${M.BEZ_K.toFixed(3)} × 반지름`]] },
  printR: { text: `${loc(M.IMG.w)} × ${loc(M.IMG.h)} 픽셀 파일 하나의 인쇄물(가상의 이미지).`, facts: s => [['ppi', `${ppi(s)}`], ['print', `${M.printIn(ppi(s)).join(' × ')} in`]] },
  pxgrid: { text: `픽셀 격자, ${M.CELL} × ${M.CELL} 픽셀당 한 칸. 빨강: ppi가 내려가면 커지는 한 블록.`, facts: s => [["블록 하나", `너비 ${(M.CELL / ppi(s)).toFixed(2)}인치`]] },
  ruler2: { text: "인쇄물의 실제 크기로 나타낸 인치 눈금자.", facts: () => [['marks', "5인치마다"]] },
  typeL: { text: "맨 위의 글자 레이어: 제목과 그 둘레의 투명한 공간.", facts: () => [['opacity', '100%']] },
  photoL: { text: "마스크를 통해 보이는 사진 레이어.", facts: s => [['revealed', pc(shown(s))]] },
  bgL: { text: "쌓인 레이어의 맨 아래, 배경 레이어.", facts: () => [['opacity', '100%']] },
  maskL: { text: "레이어 마스크: 흰색은 사진을 드러내고, 검정은 가리고, 회색은 일부만. 가려진 픽셀은 지워지지 않고 남습니다.", facts: s => [["드러난 사진", pc(shown(s))]] },
  prints: { text: "세 가지 인쇄물. 볼록판과 오목판은 판의 거울상이고, 스크린 인쇄는 스텐실과 같은 방향으로 읽힙니다.", facts: () => [['mirrored', "볼록판, 오목판"], ["반전 없음", "스크린 인쇄"]] },
  relief: { text: "볼록판: 볼록한 면에 잉크가 묻고, 파낸 부분은 종이의 흰색으로 찍힙니다.", facts: s => [['now', M.printStep(M.U(s, 'print'))]] },
  intaglio: { text: "오목판: 잉크는 새겨진 홈에 있고, 닦아 낸 표면은 흰색으로 찍힙니다.", facts: s => [['now', M.printStep(M.U(s, 'print'))]] },
  screen: { text: "스크린: 틀에 낀 망 위의 스텐실(파랑). 스퀴지가 열린 망으로 잉크를 아래 종이에 밀어 냅니다.", facts: s => [['now', M.printStep(M.U(s, 'print'))]] },
  collage: { text: "콜라주: 오린 종이들과 반투명한 얇은 종이 한 장을 바탕에 겹쳐 붙임.", facts: () => [["건축 시작", "레이어, 불투명도, 병치"]] },
};
