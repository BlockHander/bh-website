// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const part = s => M.BONE[M.cycle(s, 'longbone', M.BONE.length).k];
const layer = s => M.LAYERS[M.cycle(s, 'skin', 3).k];
const nine = k => M.NINES.find(r => r.key === k);

export const PAGES = [
  {
    kicker: "2장", title: "피부, 뼈, 관절", sub: "외피계와 골격계",
    body: `
      <p class="lede">피부는 몸을 덮고 뼈대는 몸을 지탱합니다. 둘 다 살아 있는 기관입니다. 피부는 약 ${M.SKIN_WEEKS}주마다 표면을 새로 바꾸고, 뼈는 평생 녹았다가 다시 만들어집니다.</p>
      <p>그림은 넙다리뼈나 위팔뼈처럼 너비보다 길이가 긴 <b>긴뼈</b>이며, 뼈몸통을 투명하게 그렸습니다.</p>
      ${tbl(['part', "정의"], M.BONE.map(b => [b.name, b.does]))}
      <p>뼈는 몸을 지탱하는 것 이상의 일을 합니다. 장기를 보호하고(두개골, 갈비뼈), 근육의 지레 역할을 하며, 칼슘과 인산염을 저장하고, 황색 골수에 지방을 저장하며, 적색 골수에서 혈액 세포를 만듭니다(조혈). 적색 골수는 엉덩뼈, 복장뼈, 척추뼈, 긴뼈의 끝에 있는 해면뼈에서 볼 수 있습니다.</p>
      <p>이 단원은 피부와 그 층에서 시작하여 뼈 조직, 뼈가 자라고 재형성되는 과정, 뼈대 전체, 그리고 뼈가 만나는 관절로 이어집니다.</p>`,
    cam: { target: [ST.longbone, 3.6, 0], az: -10, el: 14, dist: 42 }, lit: 'plate', look: {}, scene: 'longbone',
    fig: "긴뼈",
  },
  {
    kicker: '2.1', title: "피부의 층", sub: "표피, 진피, 피하 조직",
    body: `
      <p class="lede">털, 손발톱, 샘을 포함한 피부는 외피계이며 몸에서 가장 큰 기관입니다. 두 개의 층과 이를 고정하는 세 번째 층이 있습니다.</p>
      <ul>
        <li><b>표피</b>는 각질화된 중층 편평 상피이며 혈관이 없습니다. 표피의 세포인 <b>각질형성세포</b>는 가장 깊은 층에서 분열하여 생겨나 표면 쪽으로 밀려 올라가며, 질긴 단백질인 케라틴으로 채워지고 올라가는 동안 죽습니다. 그림에서 세포가 올라가며 납작해지는 모습을 볼 수 있습니다.</li>
        <li><b>진피</b>는 콜라겐과 탄력 섬유가 풍부한 결합 조직이며 혈관, 신경과 촉각 수용기, 모낭, 땀샘과 기름샘이 있습니다.</li>
        <li>피부 본체 아래에 있는 <b>피하 조직</b>(hypodermis)은 대부분 지방입니다. 열을 차단하고, 에너지를 저장하며, 피부를 아래의 근육에 고정합니다.</li>
      </ul>
      ${tbl(["층(위에서 아래로)", "그 층에 있는 것"], M.STRATA.map(x => [x.name, x.is]))}
      <p>몸 대부분을 덮는 얇은 피부는 네 개의 층으로 되어 있고, 손바닥과 발바닥의 두꺼운 피부는 투명층이 더해져 다섯 개의 층으로 되어 있습니다. 각질층은 약 ${M.SKIN_WEEKS}주마다 떨어져 나가고 새로 채워집니다.</p>`,
    cam: { target: [ST.skin, 3.6, 0], az: -24, el: 16, dist: 30 }, lit: 'epidermis', look: {}, scene: 'skin',
    fig: "피부 단면",
  },
  {
    kicker: '2.1', title: "피부가 하는 일과 화상", sub: "보호, 체온, 비타민 D, 9의 법칙",
    body: `
      <p class="lede">피부는 수분 손실, 미생물, 자외선을 막는 장벽이고, 감각 기관이며, 몸이 체온을 조절하는 주된 수단의 하나입니다.</p>
      <ul>
        <li><b>체온</b>: 몸이 더우면 <b>에크린 땀샘</b>이 땀을 분비하고, 땀이 증발하면서 몸이 식으며, 진피의 혈관이 넓어져 열을 내보냅니다. 추우면 혈관이 좁아집니다.</li>
        <li><b>멜라닌</b>은 기저층의 멜라닌 세포가 만들며 자외선을 흡수하여 분열하는 세포의 DNA를 보호합니다. 피부색은 멜라닌 세포의 수가 아니라 멜라닌을 얼마나 많이 만드는지에 따라 정해집니다.</li>
        <li><b>비타민 D</b>: 자외선 B가 피부 속 콜레스테롤 기반 분자를 비타민 D로 바꿉니다. 몸은 음식의 칼슘을 흡수하는 데 비타민 D가 필요합니다.</li>
      </ul>
      ${tbl(['burn', 'reaches'], M.DEGREES.map(d => [d.name, d.reaches]))}
      <p>화상이 얼마나 심각한지는 깊이와 체표면을 얼마나 덮는지에 달려 있으며, 이것이 환자가 잃을 체액의 양을 결정합니다. <b>9의 법칙</b>은 성인에서 화상 면적을 추정합니다. 머리와 목 9%, 각 팔 9%, 몸통 앞면과 뒷면 각 18%, 각 다리 18%, 회음부 1%이며, 합하면 ${M.NINES_TOTAL}%입니다.</p>
      <p>그림은 가상의 환자가 부위별로 화상을 입는 모습을 보여 줍니다. ${M.CASE.map(k => `${nine(k).name.toLowerCase()} (${nine(k).pc}%)`).join(', ')}은(는) 체표면의 ${M.casePc(M.CASE.length)}%입니다.</p>`,
    cam: { target: [ST.burns, 4.6, 0], az: -16, el: 8, dist: 30 }, lit: 'burned', look: {}, scene: 'burns',
    fig: "9의 법칙",
  },
  {
    kicker: '2.2', title: "뼈 조직", sub: "치밀뼈와 해면뼈, 뼈단위, 뼈세포",
    body: `
      <p class="lede">뼈는 기질이 단단해진 결합 조직입니다. 콜라겐 섬유는 유연성을 주고, 인산칼슘(수산화인회석) 결정은 단단함을 줍니다.</p>
      <ul>
        <li><b>치밀뼈</b>는 조밀하며 모든 뼈의 바깥 껍질을 이룹니다. 단위는 <b>뼈단위</b>(osteon, 하버스계)입니다. 혈관과 신경이 지나는 <b>중심관</b> 둘레에 <b>뼈판</b>(lamellae)이라는 기질의 고리가 둘러싸고 있습니다. 그림은 뼈단위 하나를 잘라 열어 보여 줍니다.</li>
        <li><b>해면뼈</b>는 긴뼈의 끝과 납작뼈의 안쪽을 채웁니다. 가는 기둥(뼈잔기둥)이 힘이 걸리는 선을 따라 그물처럼 얽혀 치밀뼈보다 가볍고, 그 사이에 적색 골수가 있습니다.</li>
      </ul>
      ${tbl(['cell', 'does'], M.CELLS.map(c => [c.name, c.does]))}
      <p>골세포는 뼈판 사이의 작은 공간(뼈소강)에 있으며, 뼈세관이라는 아주 가는 통로로 서로 이어지고 중심관과도 이어집니다. 그래서 영양소가 단단한 뼈 속에서도 세포에서 세포로 전달됩니다.</p>`,
    cam: { target: [ST.osteon, 3.0, 0], az: -14, el: 24, dist: 36 }, lit: 'osteon', look: {}, scene: 'osteon',
    fig: "잘라 연 뼈단위",
  },
  {
    kicker: '2.2', title: "뼈의 성장과 재형성", sub: "골단판, 파골세포와 조골세포, 칼슘",
    body: `
      <p class="lede">뼈는 결코 완성되지 않습니다. 평생 동안 파골세포는 오래된 뼈를 녹이고 조골세포는 새 뼈를 쌓습니다. 그래서 뼈대는 스스로 고쳐지고 가해지는 힘에 맞게 변합니다.</p>
      <p>그림은 <b>재형성</b>의 한 주기를 보여 줍니다. 파골세포(빨강)가 표면에 구덩이를 녹이면서 칼슘을 혈액으로 내보냅니다. 그다음 조골세포(파랑)가 구덩이를 새 기질로 채우고, 기질은 단단해집니다. 체중을 싣는 운동은 균형을 만드는 쪽으로 기울이므로, 뼈는 쓰면 두꺼워지고 침상 안정이나 우주에서는 얇아집니다.</p>
      <p><b>길이 성장</b>은 뼈몸통과 양 끝 사이의 연골 원반인 <b>골단판</b>에서 일어납니다. 연골은 뼈끝 쪽에서 자라고 뼈몸통 쪽에서 뼈로 바뀝니다. 사춘기 이후에는 연골이 자라기를 멈추고 골단판이 뼈로 바뀌어(골단선) 뼈는 더 이상 자랄 수 없습니다. 뼈의 너비는 골막 아래의 조골세포가 늘립니다.</p>
      <p>뼈는 몸의 칼슘 저장소이기도 하며 전체 칼슘의 약 ${M.CA_PC}%를 가지고 있습니다. 두 호르몬이 뼈의 칼슘을 이용하여 음성 피드백으로 혈중 칼슘을 일정하게 유지합니다.</p>
      <ul>
        <li>혈중 칼슘이 줄면 부갑상샘이 <b>부갑상샘 호르몬(PTH)</b>을 내보냅니다. 파골세포가 더 활발해지고 칼슘이 뼈에서 혈액으로 옮겨 갑니다.</li>
        <li>혈중 칼슘이 늘면 갑상샘이 <b>칼시토닌</b>을 내보내 파골세포를 느리게 하므로 칼슘이 뼈에 남습니다.</li>
      </ul>`,
    cam: { target: [ST.remodel, 2.8, 0], az: -10, el: 14, dist: 36 }, lit: 'osteoclast', look: {}, scene: 'remodel',
    fig: "흡수되고 다시 만들어지는 뼈",
  },
  {
    kicker: '2.3', title: "뼈대", sub: "중축 골격과 부속 골격",
    body: `
      <p class="lede">성인의 뼈대는 ${M.BONES.total}개의 뼈로 이루어지며 두 부분으로 나뉩니다.</p>
      <ul>
        <li><b>중축 골격</b>(빨강)은 뼈 ${M.BONES.axial}개로, 몸의 중심축입니다. 머리와 몸통을 지탱하고 뇌, 척수, 가슴 속 기관을 보호합니다.</li>
        <li><b>부속 골격</b>(파랑)은 뼈 ${M.BONES.appendicular}개로, 팔다리와 이를 몸통에 붙이는 <b>이음뼈</b>입니다. 팔에는 팔이음뼈(빗장뼈와 어깨뼈), 다리에는 다리이음뼈(두 개의 엉덩뼈)가 있습니다.</li>
      </ul>
      ${tbl(['axial', 'bones'], M.AXIAL)}
      ${tbl(['appendicular', 'bones'], M.APPEND)}
      <p>뼈는 모양에 따라서도 분류합니다. <b>긴뼈</b>(넙다리뼈, 손가락뼈), <b>짧은뼈</b>(손목의 손목뼈), <b>납작뼈</b>(복장뼈, 머리뼈 덮개, 갈비뼈), <b>불규칙뼈</b>(척추뼈), 그리고 힘줄 속에 생기는 <b>종자뼈</b>(무릎뼈)가 있습니다.</p>
      <p>신생아는 성인보다 따로 떨어진 뼈가 더 많습니다. 두개골과 엉치뼈처럼 여러 뼈가 자라는 동안 하나로 합쳐집니다.</p>`,
    cam: { target: [ST.skeleton, 5.2, 0], az: -18, el: 8, dist: 26 }, lit: 'axial', look: {}, scene: 'skeleton',
    fig: "중축 골격과 부속 골격",
  },
  {
    kicker: '2.4', title: "관절", sub: "섬유성, 연골성, 윤활성, 윤활 관절의 종류",
    body: `
      <p class="lede">관절은 두 뼈가 만나는 곳입니다. 관절은 뼈를 무엇이 붙들고 있는지에 따라 분류하며, 이것이 얼마나 움직일 수 있는지를 대부분 결정합니다.</p>
      ${tbl(["구조 분류", "뼈를 잇는 것", 'movement', 'example'], M.JOINTS.map(j => [j.name, j.bound, j.moves, j.ex]))}
      <p>팔다리의 관절 대부분은 <b>윤활</b> 관절이며, 그림은 무릎 같은 경첩 관절을 구부려 보여 줍니다. 뼈의 끝은 매끄러운 <b>관절 연골</b>로 덮여 있습니다. <b>관절낭</b>이 뼈 끝을 감싸고, 안쪽의 윤활막이 <b>윤활액</b>(파랑)을 분비하여 관절을 매끄럽게 하고 연골에 영양을 줍니다. <b>인대</b>는 뼈와 뼈를 이어 관절을 안정시킵니다.</p>
      ${tbl(["윤활 관절", "움직이는 방향", 'example'], M.SYNOVIAL)}
      <p>움직임은 반대되는 쌍으로 나뉩니다. <b>굽힘</b>은 관절의 각도를 줄이고 <b>폄</b>은 늘립니다. <b>벌림</b>은 팔다리를 몸의 중심선에서 멀리 움직이고 <b>모음</b>은 중심선 쪽으로 움직입니다. <b>돌림</b>은 뼈를 자기 축을 중심으로 돌립니다.</p>`,
    cam: { target: [ST.joints, 4.4, 0], az: -64, el: 10, dist: 26 }, lit: 'fluid', look: {}, scene: 'joints',
    fig: "굽혀지는 경첩 관절",
  },
];

const bonePart = k => ({ text: `${M.BONE.find(b => b.key === k).name}: ${M.BONE.find(b => b.key === k).does}.`, facts: s => [["지금 표시 중", part(s).name]] });
const lay = k => ({ text: `${M.LAYERS.find(l => l.key === k).name}: ${M.LAYERS.find(l => l.key === k).is}.`, facts: s => [["지금 표시 중", layer(s).name]] });
const cell = k => ({ text: `${M.CELLS.find(c => c.key === k).name}: ${M.CELLS.find(c => c.key === k).does}.`, facts: s => [['now', M.remStep(M.U(s, 'remodel'))]] });
export const PLATES = {
  diaphysis: bonePart('diaphysis'), epiphysis: bonePart('epiphysis'), plate: bonePart('plate'), cavity: bonePart('cavity'), cartilage: bonePart('cartilage'), periosteum: bonePart('periosteum'),
  epidermis: lay('epidermis'), dermis: lay('dermis'), hypodermis: lay('hypodermis'),
  appendages: { text: "진피에는 모낭, 털을 세우는 입모근, 혈관, 촉각 수용기가 있습니다.", facts: () => [["기름샘", "피지샘이며 모낭으로 열립니다"]] },
  sweat: { text: "에크린 땀샘: 진피 속의 꼬인 부분과 표면으로 가는 관. 땀이 증발하면 피부가 식습니다.", facts: () => [["제어하는 쪽:", "시상하부가 교감 신경을 통해 조절합니다"]] },
  body9: { text: "9의 법칙으로 나눈 성인.", facts: () => M.NINES.map(r => [r.name.toLowerCase(), `${r.pc}%`]) },
  burned: { text: "가상의 환자의 화상 부위를 모두 더한 것.", facts: () => [...M.CASE.map(k => [nine(k).name.toLowerCase(), `${nine(k).pc}%`]), ['total', `${M.casePc(M.CASE.length)}%`]] },
  osteon: { text: "뼈단위: 중심관 둘레의 동심원 모양 뼈판을 잘라 열어 고리를 보여 줍니다.", facts: () => [["그려진 뼈판", M.LAMELLAE], ["쓰이는 곳", "치밀뼈"]] },
  canal: { text: "중심관: 뼈단위의 길이 방향으로 지나는 혈관과 신경.", facts: () => [["연결하는 말", "가로 방향의 관통관"]] },
  osteocyte: cell('osteocyte'), osteoclast: cell('osteoclast'), osteoblast: cell('osteoblast'),
  flow: { text: "중심관을 지나는 혈액.", facts: () => [["골세포에 닿음", "뼈세관을 통해"]] },
  surface: { text: "재형성되는 뼈 표면: 오래된 뼈는 녹고 새 뼈(파랑)가 쌓입니다.", facts: s => [['now', M.remStep(M.U(s, 'remodel'))]] },
  calcium: { text: "흡수되면서 풀려난 칼슘 이온이 혈액으로 들어갑니다. 혈중 칼슘이 낮으면 PTH가 이를 빠르게 합니다.", facts: () => [["뼈에 저장된 양", `몸 전체 칼슘의 약 ${M.CA_PC}%`]] },
  axial: { text: `중축 골격: 뼈 ${M.BONES.axial}개.`, facts: () => M.AXIAL.map(([a, b]) => [a, b]) },
  appendicular: { text: `부속 골격: 뼈 ${M.BONES.appendicular}개.`, facts: () => M.APPEND.map(([a, b]) => [a, b]) },
  femurJ: { text: "관절의 위쪽 뼈.", facts: () => [["끝부분", "연골로 덮인 관절융기"]] },
  tibiaJ: { text: "아래쪽 뼈: 경첩을 중심으로 흔들립니다.", facts: s => [['flexion', `${Math.round(M.flexAt(M.U(s, 'joints')))}°`]] },
  cartilageJ: { text: "관절 연골: 혈관이 없는 매끄러운 유리 연골이며 윤활액에서 영양을 받습니다.", facts: () => [["닳아 없어짐:", 'osteoarthritis']] },
  capsule: { text: "관절낭: 바깥의 섬유층과 안쪽의 윤활막.", facts: () => [['encloses', "관절강"]] },
  fluid: { text: "윤활액: 연골 표면이 미끄러지게 하는 얇고 미끈한 막.", facts: () => [["만드는 곳:", "윤활막"]] },
  ligament: { text: "인대는 뼈와 뼈를 이어 관절이 엉뚱한 방향으로 움직이지 못하게 막습니다.", facts: () => [["반면 힘줄은", "근육을 뼈에 연결합니다"]] },
};
