// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the AP Art and Design CED's own words.
import * as M from './model.js';
import { ST } from './world.js';

const pc = M.pc;
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const fam = k => M.FAMILIES.find(f => f.key === k);
const famTable = `<table class="data"><tr><th>과정</th><th>하는 일</th></tr>${M.FAMILIES.map(f => `<tr><td>${f.name}</td><td>${f.verb}: ${f.what}</td></tr>`).join('')}</table>`;
const jointTable = `<table class="data"><tr><th>이음</th><th>붙들어 주는 것</th><th>분리되는가?</th></tr>${M.JOINTS.map(j => `<tr><td>${j.name}</td><td>${j.holds}</td><td>${j.apart === null ? 'depends' : j.apart ? 'yes' : 'no'}</td></tr>`).join('')}</table>`;
const handTable = `<table class="data"><tr><th>방법</th><th>방식</th></tr>${M.HAND.map(h => `<tr><td>${h.name}</td><td>${h.how}</td></tr>`).join('')}</table>`;
const fireTable = `<table class="data"><tr><th>단계</th><th>점토의 상태</th></tr>${M.FIRE_STAGES.map(s => `<tr><td>${s.name}</td><td>${s.what}</td></tr>`).join('')}</table>`;
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);

export const PAGES = [
  {
    kicker: "3장", title: "재료와 제작 과정", sub: "소조, 조각, 주조, 구성",
    body: `
      <p class="lede">모든 3-D 작품은 무언가로 만들고, 어떤 방식으로 만들고, 무언가에 관해 만듭니다. CED는 이 세 가지 구성 요소에 이름을 붙이고 포트폴리오의 모든 쪽에서 이를 사용합니다.</p>
      ${q(`${M.EK.materials} ${M.EK.processes} ${M.EK.ideas}`, 'CED')}
      <p>그림에서 작업대 네 개가 서로 다른 네 가지 방식으로 형태를 만듭니다. 거의 모든 조각 제작 과정은 이 계열 가운데 하나에 속하거나 이들을 결합합니다.</p>
      ${famTable}
      <p>포트폴리오는 거의 모든 재료를 받아들입니다. “Figurative or nonfigurative sculpture, architectural models, metal work, ceramics, glasswork, installation, performance, assemblage, and 3-D fabric/fiber arts are among the possibilities for submission.” 이 장은 작업대를 하나씩 돌아봅니다. 각 과정이 재료에 무엇을 하는지, 형태에 무엇을 가능하게 하는지, 그리고 Selected Works 이미지마다 <b>materials</b>(${M.SW.materials}자)와 <b>processes</b>(${M.SW.processes}자)를 요구하는 서술 칸에 이를 정확하게 어떻게 적는지를 다룹니다.</p>`,
    cam: { target: [ST.joints / 2 - 1, 1.6, 0], az: -50, el: 24, dist: 96 }, lit: 'cast', look: {}, scene: 'four',
    fig: "형태를 만드는 네 가지 방법",
  },
  {
    kicker: '3.1', title: "덧붙이는 방식: 소조", sub: "부드러운 재료로 형태를 쌓아 올리기",
    body: `
      <p class="lede"><b>덧붙이는(additive)</b> 과정은 재료를 더해 형태를 만듭니다. 점토를 눌러 붙이고, 왁스를 쌓고, 쌓아 올리고, 높이 모읍니다.</p>
      <p>그림에서 점토 덩이 ${M.ADD.n}개가 밑에서부터 고리 모양으로 하나씩 눌러 붙고, 하나가 덩어리에 합쳐질 때마다 조금씩 더 납작하게 눌립니다. 이것이 <b>소조(modeling)</b>입니다. 손과 도구(고리 칼, 갈비, 나무 소조 도구)로 부드럽고 가소성 있는 재료를 다루는 일입니다.</p>
      <ul>
        <li><b>소조 재료</b>: 물 점토, 마르지 않는 기름 점토(찰흙 대신 쓰는 플라스티신), 왁스, 종이 죽(papier-mâché), 뼈대 위에 쌓아 올리는 석고.</li>
        <li><b>고르는 이유</b>: 언제든 더 붙이고, 덜어 내고, 마음을 바꿀 수 있습니다. 소조는 실험과 수정에 알맞습니다. 형태를 밀고, 자르고, 다시 만들 수 있습니다.</li>
        <li><b>남는 것</b>: 도구 자국과 지문은 실제 질감입니다. 그대로 두거나 일부러 매끄럽게 하세요.</li>
      </ul>
      <p>소조는 흔히 다른 과정의 첫 단계입니다. 점토 모형은 틀의 <b>양형(positive)</b>(아래 주조 참조)이 되거나, 다른 재료로 만드는 큰 작품의 마케트(작은 습작)가 될 수 있습니다.</p>`,
    cam: { target: [ST.add, 1.6, 0], az: -14, el: 16, dist: 24 }, lit: 'lumps', look: {}, scene: 'add',
    fig: "덩이마다 쌓아 올림",
  },
  {
    kicker: '3.2', title: "덜어 내는 방식: 조각", sub: "형태가 남을 때까지 재료를 덜어 내기",
    body: `
      <p class="lede"><b>덜어 내는(subtractive)</b> 과정은 재료를 덜어 내어 형태를 만듭니다. 돌이나 나무를 깎고, 폼을 자르고, 줄질하고, 갈고, 사포질합니다.</p>
      <p>그림에서 정육면체 ${M.BLOCK_N}개로 된 덩어리가 돌을 나타냅니다. 조각가는 바깥에서 안으로 작업하고, 깎인 조각(붉은색)이 하나씩 떨어져 나갑니다. 형태는 남은 것, 곧 정육면체 ${M.KEPT}개입니다. ${M.BLOCK_N}개 중 ${M.REMOVED}개, 덩어리의 ${pc(M.REMOVED_SHARE)}가 바닥에 떨어집니다.</p>
      <ul>
        <li><b>조각 재료</b>: 곱돌, 설화석고, 석회암, 대리석, 나무, 석고 덩어리, 폼, 단단한 왁스.</li>
        <li><b>되돌릴 수 없습니다.</b> 한 번 깎으면 영구적이므로, 조각가는 계획을 세웁니다. 덩어리의 모든 면에 드로잉을 하고, 따라 할 모형을 만들고, 세부에 앞서 큰 덩어리부터 거칠게 깎아 냅니다.</li>
        <li><b>덩어리가 형태를 제한합니다.</b> 형태는 덩어리보다 클 수 없고 삐져나온 가는 부분은 쉽게 부러지므로, 깎은 작품은 단단히 뭉친 덩어리가 되기 쉽습니다.</li>
        <li><b>기계도 깎습니다.</b> CNC 라우터나 밀링 머신이 컴퓨터가 정한 경로를 따라 재료를 덜어 냅니다. 이것도 덜어 내는 방식입니다.</li>
      </ul>
      <p>두 작업대를 견주어 보세요. 소조는 수정에 알맞고, 조각은 계획한 만큼 보답합니다. 어느 쪽이든 Sustained Investigation에서 연습, 실험, 수정을 보여 줄 수 있습니다. 조각은 자르기 전의 드로잉과 자투리 덩어리에서 한 시험으로 이를 보여 줍니다.</p>`,
    cam: { target: [ST.carve, 1.6, 0], az: -14, el: 16, dist: 26 }, lit: 'chips', look: {}, scene: 'carve',
    fig: "형태가 아닌 모든 것",
  },
  {
    kicker: '3.3', title: "구성과 조립", sub: "부분 잇기: 홈, 장부, 겹침, 핀, 접착, 용접",
    body: `
      <p class="lede"><b>Construction</b> makes a form from separate parts joined together: cardboard planes, wood, wire, sheet metal, found things. How the parts join is part of the work: <b>connection</b> is one of the 3-D principles the CED lists.</p>
      <p>In the figure, six joints close and open on one bench. Red marks what does the joining.</p>
      ${jointTable}
      <ul>
        <li><b>Interlocking joints</b> (slot, tab) need no fasteners or glue, so planes can be assembled flat and taken apart again. Cardboard and laser-cut sheets often use them.</li>
        <li><b>Fastened joints</b> (pins, dowels, rivets, screws, bolts) can hold moving parts: in the figure, the upper bar can still swing on its pin.</li>
        <li><b>Bonded joints</b> (glue, welding, soldering) are permanent. Welding melts metal so the two parts fuse into one; it needs training and supervision.</li>
      </ul>
      <p>A joint can be hidden or shown. Exposed bolts, stitched seams or a visible weld bead are choices a viewer reads, and worth naming in the processes field.</p>`,
    cam: { target: [ST.joints, 0.9, 0], az: -10, el: 30, dist: 40 }, lit: 'slot', look: {}, scene: 'joints',
    fig: "두 부분을 잇는 여섯 가지 방법",
  },
  {
    kicker: '3.4', title: "주조와 틀", sub: "양형, 음형, 붓기, 주조물",
    body: `
      <p class="lede"><b>주조(casting)</b>는 형태를 새 재료로 복제합니다. 원형 둘레에 틀을 만들고, 거기에 부은 액체가 원형의 모양대로 굳습니다.</p>
      <p>그림에서 점토 <b>양형(positive)</b>(원형)이 탁자 위에 서 있습니다. 틀 두 쪽(파란색)이 그 둘레를 감쌉니다. 틀은 형태 모양으로 파인 <b>음형(negative)</b>입니다. 틀이 열리고 원형이 빠져나와 옆에 서며, 틀은 빈 속을 품은 채 다시 닫힙니다. 액체 재료를 붓고(붉은색) 굳으면 틀이 열려 <b>주조물(cast)</b>이 나옵니다.</p>
      <ul>
        <li><b>틀 재료</b>: 석고, 실리콘 고무, 알긴산염. 금속에는 내열 매몰재나 모래.</li>
        <li><b>주조 재료</b>: 석고, 콘크리트, 레진, 왁스, 슬립(액체 점토), 그리고 주물 공장에서 녹여 붓는 청동과 알루미늄 같은 금속.</li>
        <li><b>두 쪽짜리 틀</b>은 곡선이 있는 형태를 틀을 깨지 않고 꺼낼 수 있게 합니다. 깊게 파인 언더컷이 있는 형태는 틀을 더 나누거나 유연한 틀이 필요합니다.</li>
        <li><b>틀 하나, 주조물 여러 개</b>: 다시 쓸 수 있는 틀로 한정판 복제본이나, 조립할 반복 단위를 만듭니다.</li>
        <li><b>납형 주조(lost-wax casting)</b>: 왁스 양형을 매몰재로 덮고, 왁스를 녹여 빼낸 뒤, 녹인 금속이 그 빈자리를 채웁니다.</li>
      </ul>
      <p>주조는 한 재료를 다른 재료로 바꿉니다. 아이디어가 그 변화에 깃들 수 있습니다(부드러운 것을 단단하게 주조하기, 녹아 사라지는 얼음으로 주조한 물건).</p>`,
    cam: { target: [ST.cast - 1.6, 2.2, 0.6], az: -8, el: 14, dist: 40 }, lit: 'cast', look: {}, scene: 'cast',
    fig: "양형, 음형, 주조물",
  },
  {
    kicker: '3.5', title: "심과 구조", sub: "덩어리를 받치는 것",
    body: `
      <p class="lede"><b>심(armature)</b>은 안쪽 뼈대로, 보통 받침 위에 세운 철사, 막대, 나무이며 소조하는 동안 부드러운 재료를 받쳐 줍니다.</p>
      <p>그림에서 철사(붉은색)가 받침에서 솟아 형태가 뻗어 갈 곳으로 갈라지고, 그 위에 점토(투명하게 그림)를 철사가 묻힐 때까지 눌러 붙입니다. 철사가 없으면 뻗은 팔은 제 무게로 처지거나 부러집니다.</p>
      <ul>
        <li><b>덩어리에는 지지대가 필요합니다.</b> 부드러운 재료는 혼자서는 짧은 거리만 뻗을 수 있고, 심이 있으면 형태가 멀리 뻗거나 기울거나 좁은 한 점에서 균형을 잡을 수 있습니다.</li>
        <li><b>심의 재료</b>: 알루미늄 심 철사(부드럽고 구부리기 쉬움), 강철 막대, 나무, 철망, 안쪽을 채워 재료를 아끼는 구긴 신문지나 포일.</li>
        <li><b>구울 점토</b>에는 금속 심을 넣어 둘 수 없습니다. 속을 비게 만들거나, 뺄 수 있는 심 위에 만들어 점토가 마르기 전에 빼냅니다.</li>
        <li><b>심 없는 구조</b>: 형태는 자기 모양으로 설 수 있습니다. 접힘과 리브가 면을 빳빳하게 하고, 넓은 받침이 무게 중심을 낮추며, 삼각형이 틀이 비틀어지지 않게 합니다.</li>
      </ul>
      <p>구조는 그 자체로 3-D 기술입니다. CED의 요소에는 <b>질량</b>과 <b>점유/비점유 공간</b>이 있고, 공간으로 뻗어 나가는 형태는 직접 풀어야 할 구조 문제입니다.</p>`,
    cam: { target: [ST.armature, 2.2, 0], az: -16, el: 12, dist: 26 }, lit: 'armature', look: {}, scene: 'armature',
    fig: "점토를 위한 뼈대",
  },
  {
    kicker: '3.6', title: "도예: 점토로 만들기", sub: "손으로 빚기, 코일, 판, 물레",
    body: `
      <p class="lede">도예는 점토를 빚은 다음 구워서 영구적으로 만듭니다. 형태를 쌓는 네 가지 방법은 다음과 같습니다.</p>
      ${handTable}
      <p>그림에서 코일 ${M.COIL.n}개가 돌림판 위에 쌓이며 넓어졌다가 좁아져 항아리 모양을 이루고, 안팎으로 매끄럽게 다듬어 하나의 벽이 됩니다. 코일 벽은 다듬지 않고 두어, 코일을 질감과 리듬으로 보여 줄 수도 있습니다.</p>
      <ul>
        <li><b>점토와 점토 잇기</b>: 두 면을 모두 긁고(스코어링) 슬립(물로 묽게 푼 점토)을 바른 뒤 눌러 붙입니다. 긁고 슬립을 바르지 않은 이음은 점토가 마르면서 갈라지기 쉽습니다.</li>
        <li><b>가죽 경도(leather-hard)</b>: 반쯤 마른 점토로, 모양을 유지할 만큼 단단하면서도 깎고, 다듬고, 잇기에 알맞습니다.</li>
        <li><b>토련(wedging)</b>은 점토를 고르게 치대고 만들기 전에 공기 구멍을 빼냅니다.</li>
        <li><b>고른 벽 두께</b>: 두껍거나 얇은 부분은 마르고 구워지는 속도가 달라서, 속이 꽉 찬 덩어리는 굽기 전에 고른 두께로 파냅니다.</li>
      </ul>
      <p>도예는 과정을 결합합니다. 물레로 빚은 형태를 자르고, 바꾸고, 깎고, 판을 붙여 짓거나 다른 것과 조립할 수 있습니다.</p>`,
    cam: { target: [ST.coil, 2.3, 0], az: -12, el: 20, dist: 26 }, lit: 'coils', look: {}, scene: 'coil',
    fig: "코일 항아리",
  },
  {
    kicker: '3.7', title: "도예: 건조, 소성, 수축", sub: "생지, 초벌구이, 유약, 모든 길이가 줄어든다",
    body: `
      <p class="lede">점토는 마를 때 줄고 구울 때 다시 줄어서, 가마에서 나온 작품은 만든 것보다 작습니다.</p>
      ${fireTable}
      <p>그림에서 항아리 하나가 만든 크기의 희미한 윤곽 옆에서 네 단계를 모두 거칩니다. 모든 방향으로 <b>${pc(M.SHRINK)}</b> 줄어듭니다. ${pc(M.SHRINK)}은(는) 석기 점토의 일반적인 총수축률입니다. 점토마다 제 값이 있어 공급업체가 알려 주고, 점토와 소성 온도에 따라 달라집니다.</p>
      <ul>
        <li><b>모든 길이</b>에 1 − ${M.SHRINK} = ${M.LIN}를 곱합니다. 높이 ${M.POT.h} in로 만든 항아리는 ${f1(M.POT_FIRED)} in가 됩니다.</li>
        <li><b>부피</b>는 세제곱으로 변합니다. ${M.LIN}<sup>3</sup> = ${f2(M.VOL)}이므로 항아리 용량은 약 ${pc(M.VOL_LOSS)} 줄어듭니다.</li>
        <li><b>목표 크기를 맞추려면</b> 나눕니다. ${M.TARGET} in로 끝내려면 젖은 상태에서 높이 ${M.TARGET} ÷ ${M.LIN} = ${f2(M.MAKE_AT)} in로 만듭니다. (${M.TARGET} × ${1 + M.SHRINK}가 아닙니다. 그러면 젖은 상태에서 ${f1(M.TARGET * (1 + M.SHRINK))} in가 되고 구운 항아리는 ${M.TARGET} in보다 작아집니다.)</li>
      </ul>
      <p>포트폴리오의 크기(높이 × 너비 × 깊이, 인치)는 구운 뒤 완성된 작품의 크기입니다.</p>`,
    cam: { target: [ST.fire, 2.0, 0], az: -10, el: 12, dist: 26 }, lit: 'pot', look: {}, scene: 'fire',
    fig: "모든 길이가 줄어든다",
  },
  {
    kicker: '3.8', title: "섬유와 부드러운 조각", sub: "짜기, 매듭, 바느질, 채우기",
    body: `
      <p class="lede">섬유 과정은 실, 털실, 천, 밧줄, 종이, 펠트로 형태를 만듭니다. 이 재료들은 유연해서 걸리고, 늘어지고, 접히고, 늘어납니다.</p>
      <p>그림에서 틀 베틀이 <b>날실</b> ${M.WEAVE.warp}가닥(파란색)을 팽팽하게 잡고 있습니다. <b>씨실</b>(붉은색)이 줄마다 날실을 하나는 위로, 다음은 아래로 가로지르고, 새 줄은 앞 줄이 위로 간 곳을 아래로 지나 천을 서로 엮어 고정합니다. ${M.WEAVE.rows}줄이 한 폭의 직물을 이룹니다.</p>
      <ul>
        <li><b>섬유 과정</b>: 직조, 매듭과 마크라메, 뜨개질과 코바늘, 펠팅, 코일링과 바구니 짜기, 바느질, 퀼팅, 염색.</li>
        <li><b>부드러운 조각</b>은 천을 꿰매 형태를 만들고 채웁니다(솜, 폼, 모래). 걸거나, 쌓거나, 다루는 방식에 따라 형태가 바뀝니다.</li>
        <li><b>섬유가 눈에 보이게 하는 요소</b>: 실제 <b>질감</b>, <b>층</b>, <b>불투명도와 투명도</b>(성긴 직조는 빛을 통과시킴), 공간 속의 <b>선</b>(실은 선), 움직이거나 처질 때의 <b>시간</b>.</li>
      </ul>
      <p>CED는 제출 가능한 것으로 “3-D fabric/fiber arts”를 꼽습니다. 중력은 섬유 작가의 심입니다. 부드러운 형태가 어떻게 걸리는지는 결정이므로, 의도한 대로 걸린 모습을 찍으세요.</p>`,
    cam: { target: [ST.fiber, 2.9, 0], az: -10, el: 8, dist: 30 }, lit: 'weft', look: {}, scene: 'fiber',
    fig: "위로, 아래로",
  },
  {
    kicker: '3.9', title: "발견된 물건과 아상블라주", sub: "일상의 물건을 작품으로",
    body: `
      <p class="lede"><b>아상블라주(assemblage)</b>는 발견된 물건, 곧 미술을 위해 만들지 않은 것들을 모아 이어서 새 형태로 만든 3-D 작품입니다.</p>
      ${q("미술과 디자인을 만드는 데 전통적으로 쓰이지 않던 재료, 과정, 아이디어를 탐구하면 생각하고 만드는 가능성을 넓힐 수 있다. 다양한 사상가와 제작자가 쓰는 재료, 과정, 아이디어를 조사하면 작가와 디자이너의 선택에 도움이 될 수 있다.", 'CED')}
      <p>그림에서 물건 ${M.FOUND.length}개(나무 상자 널, 양철 깡통, 뚜껑, 공, 파이프 토막, 깔때기, 고무 고리)가 바닥에 흩어져 있습니다. 하나씩 좌대 위로 올라 하나의 형태로 쌓이고, 붉은 철사가 이음을 묶습니다.</p>
      <ul>
        <li><b>발견된 물건은 의미를 가져옵니다.</b> 무엇에 쓰였는지, 어디서 왔는지, 얼마나 닳았는지. 그 이력이 아이디어의 일부가 됩니다.</li>
        <li><b>변형이 핵심입니다.</b> 고르고, 자르고, 합치고, 잇고, 칠하고, 놓는 일이 물건을 작품으로 바꿉니다. 과정 칸에는 물건에 무엇을 했는지 적어야 합니다.</li>
        <li><b>남의 작품은 발견된 물건이 아닙니다.</b> 기존의 사진, 이미지, 작품을 쓸 때는 출처를 밝히고 “[e]xtend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision.”</li>
      </ul>`,
    cam: { target: [ST.found, 1.8, 0], az: -10, el: 16, dist: 38 }, lit: 'objects', look: {}, scene: 'found',
    fig: "발견하고, 조립한다",
  },
  {
    kicker: '3.10', title: "디지털 제작", sub: "3-D 프린팅, 레이저 커팅, Digital Tools 칸",
    body: `
      <p class="lede">디지털 제작은 컴퓨터 파일로 물리적 형태를 만듭니다. 덧붙이는 방식(3-D 프린터)일 수도, 덜어 내는 방식(레이저 커터, CNC 라우터)일 수도 있습니다.</p>
      <p>그림에서 프린터 노즐(파란색)이 녹인 플라스틱으로 층마다 윤곽을 따라 그리고, 형태는 한 층씩 올라갑니다. 흔히 쓰는 층 높이 ${M.PRINT.layer} mm에서 높이 ${M.PRINT.h} mm 출력물은 ${M.PRINT.h} ÷ ${M.PRINT.layer} = ${M.LAYERS}층이고, ${M.PRINT.fine} mm에서는 ${M.LAYERS_FINE}층입니다. 층이 가늘수록 계단 자국은 적지만 출력에 시간이 더 걸립니다. 그림은 단면 ${M.PRINT.drawn}개를 그리며, 각각 ${M.PER_DRAWN}층을 나타냅니다.</p>
      <ul>
        <li><b>3-D 프린팅</b>(여기서는 필라멘트 방식)은 PLA 같은 플라스틱을 녹여 층을 쌓습니다. 층 선은 그대로 둘 수도, 갈아 낼 수도, 칠로 덮을 수도 있는 질감입니다.</li>
        <li><b>레이저 커팅</b>은 납작한 판(판지, 합판, 아크릴)을 그린 선을 따라 자릅니다. 잘라 낸 부분은 흔히 홈과 장부 이음으로 조립합니다.</li>
        <li><b>파일은 작품이 아닙니다.</b> 포트폴리오는 직접 만들고 찍은 것, 곧 모델링에서의 결정, 시험, 조립, 마감을 채점합니다.</li>
      </ul>
      <p>이미지마다 <b>Digital Tools</b> 칸이 있습니다(두 섹션 모두 ${M.SW.digital}자). 소프트웨어와 기계의 이름, 그리고 그것으로 한 일을 적으세요(“modeled in CAD software; printed in PLA at ${M.PRINT.layer} mm layers; sanded and painted by hand”). 채점 용어에서 AI는 재료가 아닙니다. “AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.”</p>`,
    cam: { target: [ST.print, 1.8, 0], az: -12, el: 18, dist: 24 }, lit: 'layers', look: {}, scene: 'print',
    fig: "한 층씩",
  },
  {
    kicker: '3.11', title: "본래의 속성과 해석된 속성", sub: "재료가 무엇인지, 그리고 무엇을 뜻하는지",
    body: `
      <p class="lede">재료를 고르는 일은 두 가지를 한꺼번에 고르는 일입니다. 물리적 성질과 그것이 불러일으키는 연상입니다.</p>
      ${q("탐구할 재료, 과정, 아이디어를 고르는 일은 경험, 관심사, 재료와 도구의 이용 가능성에 바탕을 두고 의도적으로 이루어질 수 있다. 선택은 즉흥적일 수 있으며 실험과 발견에 열려 있고, 전략적일 수도 있으며 질문, 가설, 목표에 초점을 둔다. 작가와 디자이너는 본래의 속성(관찰할 수 있는 물리적 속성)과 해석된 속성(작가·디자이너와 관람자의 개인적·문화적 관점을 포함한 맥락에 따라 정해지는 속성)을 함께 고려한다.", 'CED')}
      <p>그림에서 비바람에 낡은 보 하나(붉은색)가 쌓인 목재 더미에서 설명 카드가 놓인 좌대로 옮겨 갑니다. <b>본래의</b> 속성은 그대로 따라갑니다. ${M.INHERENT.join(', ')}. 달라지는 것은 읽히는 방식(파란색)입니다. 더미에서는 건축 자재로, 좌대 위에서는 조각으로 읽힙니다. 맥락이 <b>해석된</b> 속성을 바꾸었습니다.</p>
      <ul>
        <li><b>본래의 속성</b>(관찰할 수 있는 물리적 속성): 무게, 단단함, 유연성, 투명도, 색, 표면, 자르거나 용접할 때의 반응.</li>
        <li><b>해석된 속성</b>(맥락이 정함): 재료가 무엇과 연결되는지, 그 이력, 가격, 문화에서나 관람자에게 지니는 뜻. 강철은 산업으로, 금은 부로, 아이의 담요는 위안으로 읽힐 수 있습니다.</li>
      </ul>
      ${q("탐구할 구성 요소 하나를 고르면 다른 구성 요소에 관한 질문으로 이어질 수 있다. 예를 들어 탐구할 재료를 고르면 과정에 관한 질문(그 재료를 어떻게 쓸 수 있는가?)과 아이디어에 관한 질문(그 재료에 어떤 개념과 함축이 연결되는가?)으로 이어질 수 있다.", 'CED')}`,
    cam: { target: [ST.attr, 1.8, 0], az: -8, el: 12, dist: 38 }, lit: 'beam', look: {}, scene: 'attr',
    fig: "같은 보, 두 가지 읽기",
  },
  {
    kicker: '3.12', title: "관련 없음, 관련 있음, 종합됨", sub: "재료, 과정, 아이디어가 하나로 모이는 방식",
    body: `
      <p class="lede">두 포트폴리오 섹션의 목표는 모두 <b>synthesis(종합)</b>입니다. 재료, 과정, 아이디어가 하나의 결정이 된 작품입니다.</p>
      ${q("작품을 만드는 데 쓴 재료, 과정, 아이디어는 작품 안에서 시각적으로 관련이 없거나 끊어져 있을 수 있다. 관련되거나 연결되어 있을 수도 있고, 종합되어 있을 수도 있다. 미술·디자인 작품의 재료, 과정, 아이디어의 synthesis는 이 구성 요소들이 통합되거나 융합되었다는 시각적 근거로 드러난다.", 'CED')}
      <p>그림에서 세 구성 요소는 하나의 받침 위에 따로 떨어져 시작합니다. 재료(정육면체), 과정(파란 기둥), 아이디어(붉은 구)입니다. 관련이 없을 때는 그저 나란히 놓여 있습니다. 관련이 있을 때는 선이 이들을 잇습니다. 종합되면 하나의 형태로 합쳐지고, 어느 하나를 빼면 나머지도 달라집니다.</p>
      <p>채점 용어는 synthesis를 이렇게 정의합니다. “the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result.” Selected Works 채점표에서 기준 C는 다음과 같습니다.</p>
      <table class="data"><tr><th>점수</th><th>재료, 과정, 아이디어 사이의 시각적 관계</th></tr>${M.RUBRIC_C.map((t, i) => `<tr><td>${i + 1}</td><td>${t}</td></tr>`).join('')}</table>
      <p>가상의 예를 들어 봅시다. 가뭄에 관한 작품을 굽지 않은 점토로 만들어, 마르면서 갈라지게 둡니다. 재료(날것의 점토), 과정(굽지 않고 말리기), 아이디어(가뭄)가 하나입니다. 같은 아이디어를 폼으로 깎아 갈색으로 칠하면 관련만 있을 뿐입니다.</p>`,
    cam: { target: [ST.synth, 1.4, 0], az: -10, el: 14, dist: 30 }, lit: 'links', look: {}, scene: 'synth',
    fig: "구성 요소 셋, 하나의 형태",
  },
  {
    kicker: '3.13', title: "재료와 과정의 이름 적기", sub: "글자 수 제한 안에서 구체적인 낱말로, 정리",
    body: `
      <p class="lede">The written fields are scored with the images, so the words have to match what the work shows.</p>
      <p>The CED: “When identifying materials, processes, and ideas of a work of art or design in writing, it is important to:”</p>
      <ul><li>“Begin by carefully and methodically observing the work of art or design”</li><li>“Consider which components are used, as well as why and how they are used”</li><li>“Use clear, concise words to provide essential information about materials, processes, and ideas”</li></ul>
      <table class="data"><tr><th>field (characters, with spaces)</th><th>Selected Works</th><th>Sustained Investigation</th></tr>
        <tr><td>Materials</td><td>${M.SW.materials}</td><td>${M.SI.materials}</td></tr><tr><td>Processes</td><td>${M.SW.processes}</td><td>${M.SI.processes}</td></tr>
        <tr><td>Digital Tools</td><td>${M.SW.digital}</td><td>${M.SI.digital}</td></tr><tr><td>Ideas visually evident</td><td>${M.SW.ideas}</td><td>(in the two prompts)</td></tr></table>
      <ul>
        <li><b>Specific beats general</b>: “reclaimed cedar fence boards, steel wire” says more than “wood”; “coil-built, scored and slipped, pit-fired” says more than “ceramics”.</li>
        <li><b>Name the family and the step</b>: modeled, carved, cast (and in what mold), constructed (with what joint), fired (how).</li>
      </ul>
      <p>The chapter in one line each: modeling <b>adds</b>, carving <b>removes</b>, casting <b>replaces</b>, construction <b>joins</b>. Armatures hold mass up; clay shrinks (${pc(M.SHRINK)} is a typical total); fiber hangs; found objects bring their history; digital tools go in their own field. Choose for inherent and interpreted attributes, and aim for a work where material, process and idea are synthesized.</p>`,
    cam: { target: [ST.joints / 2 - 1, 1.6, 0], az: -50, el: 26, dist: 98 }, lit: 'form', look: {}, scene: 'four',
    fig: "더하고, 덜어 내고, 옮겨 담고, 잇는다",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const J = k => M.JOINTS.find(j => j.key === k);
const jf = k => () => [["붙드는 것", J(k).holds], ["분리됨", J(k).apart === null ? "고정 방식에 따라 다름" : J(k).apart ? 'yes' : 'no']];
export const PLATES = {
  addbase: { text: "소조대: 회전판이라 형태를 모든 면에서 작업할 수 있다.", facts: () => [['process', fam('add').name]] },
  lumps: { text: "소조, 덧붙이는 방식: 부드러운 재료를 눌러 붙이고 손으로 다듬는다.", facts: s => [["덩이 쌓임", `${M.addCount(M.U(s, 'add'))} of ${M.ADD.n}`], ["수정 가능", "가능: 붙이고, 덜어 내고, 모양을 다시 잡는다"]] },
  carvebase: { text: "조각 작업대.", facts: () => [['process', fam('carve').name]] },
  form: { text: "형태: 조각가가 남기는 것. 처음부터 덩어리 안에 있었다.", facts: () => [['kept', `정육면체 ${M.BLOCK_N}개 중 ${M.KEPT}개`]] },
  block: { text: "깎기 전의 덩어리: 형태가 가질 수 있는 최대 크기.", facts: () => [['cubes', `${M.BLOCK_N} (${M.CARVE.nx} × ${M.CARVE.ny} × ${M.CARVE.nz})`]] },
  chips: { text: "덜어 내는 방식: 재료를 바깥에서 안으로 덜어 낸다. 한 번 깎으면 되돌릴 수 없다.", facts: s => [['removed', `${M.carvedNow(M.U(s, 'carve'))} of ${M.REMOVED}`], ["덩어리에서 차지하는 비율", pc(M.REMOVED_SHARE)]] },
  castbase: { text: "주조 탁자.", facts: () => [['process', fam('cast').name]] },
  positive: { text: "양형(positive): 원래의 형태로, 여기서는 점토로 빚었다. 틀은 그 둘레에 만든다.", facts: () => [["다른 이름", "원형, 본"]] },
  mold: { text: "틀, 음형(negative): 양형 모양으로 파인 곳으로, 열 수 있도록 두 쪽이다.", facts: () => [["틀 재료", "석고, 실리콘 고무, 알긴산염"]] },
  cast: { text: "주조물: 새 재료로 옮긴 양형.", facts: s => [['now', M.castStep(M.U(s, 'cast'))], ["주조 재료", "석고, 레진, 콘크리트, 왁스, 슬립, 금속"]] },
  jointbase: { text: "작업대 하나에 이음 여섯 개. 붉은색이 잇는 부분.", facts: () => [['joints', M.JOINTS.map(j => j.name.toLowerCase()).join(', ')]] },
  slot: { text: "홈 이음: 두 개의 홈이 맞물린다. 접착제 없음.", facts: jf('slot') },
  tab: { text: "장부 이음: 혀 모양 조각이 홈을 지나 납작하게 접힌다.", facts: jf('tab') },
  lap: { text: "겹침 이음: 두 부분이 포개지고, 포갠 곳을 고정한다.", facts: jf('lap') },
  pin: { text: "핀 이음: 두 부분을 꿰는 나무못, 리벳, 볼트. 축으로 돌게 할 수 있다.", facts: jf('pin') },
  glue: { text: "접착 이음: 접착제 층이 면과 면을 붙인다.", facts: jf('glue') },
  weld: { text: "용접: 이음매에서 금속을 녹여 부분이 융합된다.", facts: jf('weld') },
  armbase: { text: "심을 고정하는 받침.", facts: () => [['often', "파이프나 기둥을 세운 합판"]] },
  armature: { text: "심: 점토가 뻗은 곳을 받쳐 주는 철사 뼈대.", facts: s => [['now', M.armStep(M.U(s, 'armature'))], ['materials', "심 철사, 막대, 나무, 포일, 철망"]] },
  clay: { text: "철사가 보이도록 투명하게 그린 점토. 심이 지탱하는 것이 점토의 덩어리다.", facts: () => [['lumps', `${M.ARM.lumps}`]] },
  bat: { text: "돌림판: 손으로 돌려 항아리 둘레를 두루 작업한다.", facts: () => [['not', "도공의 물레. 물레 성형은 하지 않는다"]] },
  coils: { text: "코일: 흙 끈을 쌓고, 긁고, 슬립을 바르고, 잇는다.", facts: s => [['coils', `${M.coilCount(M.U(s, 'coil'))} of ${M.COIL.n}`]] },
  wall: { text: "코일을 안팎으로 매끄럽게 다듬어 하나의 벽이 된다.", facts: () => [['methods', M.HAND.map(h => h.name.toLowerCase()).join(', ')]] },
  shelf: { text: "가마 선반.", facts: () => [['firings', "초벌구이 후 유약"]] },
  pot: { text: "항아리 하나가 네 단계를 거친다. 모든 길이가 줄어든다. 여기의 총수축률은 일반적인 값이며 규칙이 아니다.", facts: s => { const st = M.FIRE_STAGES[M.fireStage(M.U(s, 'fire'))]; return [['stage', st.name], ['', st.what], ['made', `${M.POT.h} in`], ['fired', `${f1(M.POT_FIRED)} in(${pc(M.SHRINK)} 작아짐)`]]; } },
  ghost: { text: "비교를 위한, 만든 크기의 항아리 윤곽.", facts: () => [["소성 후 부피", `원래의 ${pc(M.VOL)}`]] },
  kiln: { text: "초벌구이와 유약 소성을 위한 가마.", facts: () => [['bisque', "단단함, 다공성"], ['glaze', "유리 같은 막, 최종 크기"]] },
  loom: { text: "틀 베틀: 씨실을 짜는 동안 날실을 팽팽하게 잡아 둔다.", facts: () => [["날실", `${M.WEAVE.warp}`]] },
  warp: { text: "날실: 베틀에 세로로 팽팽하게 건 실.", facts: () => [['threads', `${M.WEAVE.warp}`]] },
  weft: { text: "씨실: 날실을 가로지르며, 하나는 위로 다음은 아래로 지나고 줄마다 번갈아 간다.", facts: s => [['rows', `${M.rowsNow(M.U(s, 'fiber'))} of ${M.WEAVE.rows}`]] },
  foundfloor: { text: "물건을 모은 스튜디오 바닥.", facts: () => [['objects', `${M.FOUND.length}`]] },
  foundplinth: { text: "아상블라주를 쌓는 좌대.", facts: () => [['', "받침은 물건을 따로 떼어 바라보게 한다"]] },
  objects: { text: "발견된 물건: 다른 목적으로 만든 일상의 것들로, 형태와 이력 때문에 고른다.", facts: () => [['objects', M.FOUND.map(f => f.name.slice(2).toLowerCase()).join(', ')]] },
  binding: { text: "이음을 묶는 철사: 아상블라주에서는 물건을 어떻게 잇는가도 만든 것의 일부다.", facts: () => [['joins', "철사, 볼트, 접착제, 용접"]] },
  bed: { text: "출력 판: 첫 번째 층이 여기에 붙는다.", facts: () => [["층 높이", `${M.PRINT.layer} mm`]] },
  layers: { text: "출력된 층: 노즐이 따라 그린, 형태의 얇은 단면 하나하나.", facts: s => [['layer', `${M.printLayer(M.U(s, 'print'))} of ${M.LAYERS}`], ["그려진 단면 하나하나", `${M.PER_DRAWN} layers`], ["0.1 mm일 때", `${M.LAYERS_FINE} layers`]] },
  nozzle: { text: "노즐: 층마다 정해진 경로를 따라 녹인 플라스틱을 얹는다.", facts: () => [['material', "플라스틱 필라멘트, 예: PLA"]] },
  attrfloor: { text: "바닥: 왼쪽은 제재소, 오른쪽은 갤러리.", facts: () => [['context', 'changes'], ["보", "아님"]] },
  pile: { text: "쌓인 목재: 여기서 보는 건축 자재로 읽힌다.", facts: () => [["이렇게 읽힘", 'lumber']] },
  attrplinth: { text: "좌대와 설명 카드: 관람자에게 바라보라고 알려 주는 맥락.", facts: () => [["이렇게 읽힘", "조각 작품"]] },
  beam: { text: "보 하나. 본래의 속성은 어디서나 같지만, 해석된 속성은 맥락에 따라 달라진다.", facts: s => [['inherent', M.INHERENT.join(', ')], ['now', M.attrPlace(M.U(s, 'attr'))]] },
  synthbase: { text: "하나의 작품과 세 가지 구성 요소.", facts: () => [['components', "재료, 과정, 아이디어"]] },
  material: { text: "재료: “physical substances that artists and designers use”.", facts: s => [['now', M.SYN[M.synStage(M.U(s, 'synth'))].name]] },
  process: { text: "과정: “physical and conceptual activities … involved with making”.", facts: s => [['now', M.SYN[M.synStage(M.U(s, 'synth'))].name]] },
  idea: { text: "아이디어: “concepts used to make works of art and design”.", facts: s => [['now', M.SYN[M.synStage(M.U(s, 'synth'))].name]] },
  links: { text: "구성 요소 사이의 눈에 보이는 관계. synthesis는 이를 하나의 결과로 통합한다.", facts: s => { const k = M.synStage(M.U(s, 'synth')); return [['now', M.SYN[k].name], ['CED', M.SYN[k].text]]; } },
};
