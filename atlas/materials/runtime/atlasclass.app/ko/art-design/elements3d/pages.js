// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the CED's own words (AP Art and Design Course and
// Exam Description, effective Fall 2026), with the spaces its text extraction lost put back.
import * as M from './model.js';
import { ST } from './world.js';

const { pc } = M;
const n0 = n => n.toLocaleString('en-US');
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const EL = M.ELEMENTS, PR = M.PRINCIPLES, F = M.FRAME, SP = M.SPACE, LY = M.LAYER, TX = M.TEX;
const SPACE_MAX = M.voidShare(SP.wMax), RING = M.frameSection(0), BARS = M.frameSection(F.s / 2);
const elTable = `<table class="data"><tr><th></th><th>요소</th><th>그림에서</th></tr>${[
  "좌대 위의 공", "공간을 가로질러 그린 철사", "납작하게 놓인 정사각형", "세워 둔 얇은 판", "쌓아 올린 판 네 장",
  "정육면체", "빈 공간을 감싼 열린 틀", "묵직한 어두운 덩어리", "구멍을 둘러싼 고리", "손으로 느껴지는 돌기",
  "파란 정육면체", "밝은 곳에서 어두운 곳까지 네 단계", "공을 가리는 판", "공을 보여 주는 투명한 판", "돌아가는 날개",
].map((d, i) => `<tr><td>${i + 1}</td><td>${EL[i]}</td><td>${d}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "1장", title: "3-D 디자인의 요소", sub: "점, 선, 면, 형태, 부피, 질량, 공간",
    body: `
      <p class="lede">A drawing sits on a flat surface and is seen from one place. A sculpture stands in the same room as you: it has a back, it takes up space, and you have to move to see all of it.</p>
      <p>The CED names the parts of the visual language you are scored on in the 3-D portfolio:</p>
      ${q(`3-D 기술: 3차원적 요소와 원리의 적용—${M.CED_3D}`, 'CED')}
      <p>Before the semicolon are the <b>elements</b> (${EL.length} of them), the raw parts a work is made of. After it are the <b>principles</b> (${PR.length}), the ways those parts are arranged; they are Chapter 2. Set the list beside the 2-D portfolio's and three elements are new: <b>${M.ADDED.join('</b>, <b>')}</b>. They are what 3-D adds: a form holds space, has weight, and has space around and through it.</p>
      <ul>
        <li><b>In the round</b>: a freestanding work, finished on every side, meant to be walked around.</li>
        <li><b>Relief</b>: forms raised from a background plane, seen from the front. In <b>high relief</b> they stand far out (half a cylinder, half a ball); in <b>low relief</b> (bas-relief) they barely rise.</li>
      </ul>
      <p>In the figure, a viewer (blue) walks all the way round a form in the round, and it changes at every step: the red ring is a hole from the side and a thin edge from the front. The second viewer can only pace in front of the relief. One photograph cannot show a form in the round, which is why the Selected Works asks for two views of each work.</p>`,
    cam: { target: [ST.round - 0.6, 2.4, 0], az: -14, el: 14, dist: 50 }, lit: 'inround', look: {}, scene: 'round',
    fig: "환조와 부조",
  },
  {
    kicker: '1.1', title: "점과 선", sub: "실제 선, 암시된 선, 윤곽선. 공간에 그린 철사 드로잉",
    body: `
      <p class="lede"><b>점</b>은 위치입니다. 선이 시작하고, 멈추고, 꺾이고, 다른 선과 만나는 곳입니다. <b>선</b>은 움직인 점이며, 3-D에서는 실제로 존재하는 물건입니다. 철사, 막대, 모서리, 실이 그렇습니다.</p>
      <ul>
        <li><b>실제 선</b>: 물리적으로 존재하는 선으로, 구부린 철사, 막대기, 끈, 용접한 봉 등이 있습니다. 길이는 있지만 두께는 거의 없어서, 공간을 채우지 않고 표시합니다.</li>
        <li><b>암시된 선</b>: 관람자의 눈이 만들어 내는 선으로, 일렬로 놓인 별개의 것들(줄지은 구슬, 시선, 가리키는 몸짓)을 잇습니다.</li>
        <li><b>윤곽선</b>: 형태가 시선에서 벗어나 돌아가는 가장자리입니다. 걸으면 함께 움직이는데, 보이는 가장자리가 방향마다 표면의 다른 부분이기 때문입니다.</li>
      </ul>
      <p>그림에서 붉은 철사가 공간에 스스로 선을 그렸다가 다시 거두어들이고, 붉은 점이 양쪽 끝을 표시합니다. 앞쪽에서는 못 위에 놓인 파란 구슬 ${M.LINE.beads}개가 서로 닿지 않는데도 하나의 오르는 선으로 읽힙니다. 이것이 암시된 선입니다.</p>
      <p>알렉산더 칼더는 1920~1930년대에 ‘공간 속의 드로잉’이라 불린 철사 인물상을 만들었고, 1931년 마르셀 뒤샹은 움직이는 그의 작품에 <i>모빌(mobile)</i>이라는 이름을 붙였습니다. 직접 해 본다면, 철사 하나를 자르지 않고 구부려 형태를 만들고, 선이 잘 읽히도록 민무늬 벽을 배경으로 찍어 보세요.</p>`,
    cam: { target: [ST.line, 2.4, 0], az: -10, el: 12, dist: 30 }, lit: 'wire', look: {}, scene: 'line',
    fig: "공간을 가로질러 그은 선",
  },
  {
    kicker: '1.2', title: "형(모양)과 면", sub: "구부리고, 접고, 홈을 낸 납작한 판",
    body: `
      <p class="lede"><b>형(shape)</b>은 윤곽선이 있는 평평한 영역입니다. 정사각형, 나뭇잎, 오려 낸 모양이 그렇습니다. <b>면(plane)</b>은 공간 속의 평평한 표면으로, 판지, 금속판, 합판, 종이 같은 재료로 만든 형이며 앞면, 뒷면, 가장자리가 있습니다.</p>
      <p>평평하게 놓인 면 하나는 여전히 드로잉에 가깝습니다. 면을 바꾸면 3-D가 됩니다.</p>
      <ul>
        <li>곡선으로 <b>구부리면</b> 스스로 서고 한쪽에 공간을 감쌉니다.</li>
        <li>주름선을 따라 <b>접으면</b> 두 쪽이 각을 이루며 만나고, 접을 때마다 선으로 읽히는 모서리가 생깁니다.</li>
        <li>면 두 장에 서로 반대편에서 반쯤씩 <b>홈</b>을 내면 풀 없이도 십자로 끼워져 섭니다.</li>
      </ul>
      <p>그림에서 왼쪽에는 휘어진 판이 서 있고, 가운데에서는 붉은 판이 주름선을 따라 ${M.FOLD.max}°까지 접혔다가 다시 펴지며, 오른쪽에서는 파란 면이 흰 면 위로 내려와 홈과 홈이 맞물립니다. 면 습작(접은 종이, 홈을 낸 카드)은 큰 작품을 만들기 전에 형태를 시험해 보는 빠르고 값싼 방법입니다.</p>`,
    cam: { target: [ST.plane, 1.8, 0], az: -20, el: 18, dist: 34 }, lit: 'fold', look: {}, scene: 'plane',
    fig: "구부리고, 접고, 홈을 낸 면",
  },
  {
    kicker: '1.3', title: "형태와 부피", sub: "닫힌 형태와 열린 형태, 기하학적 형태와 유기적 형태",
    body: `
      <p class="lede"><b>형태(form)</b>는 높이, 너비, 깊이를 가진 3차원의 것입니다. <b>부피(volume)</b>는 형태가 차지하거나 둘러싼 공간의 양입니다.</p>
      <ul>
        <li><b>닫힌 형태</b>: 겉면이 이어져 있어 눈이 안으로 또는 뚫고 들여다볼 수 없습니다(정육면체, 돌).</li>
        <li><b>열린 형태</b>: 공간이 안으로 들어와 통과합니다. 모서리, 막대, 틈으로 이루어집니다(틀, 새장, 철사 드로잉).</li>
        <li><b>기하학적 형태</b>: 규칙적이고 측정할 수 있는 형태로, 정육면체, 원기둥, 원뿔, 구가 있습니다.</li>
        <li><b>유기적 형태</b>: 자라난 것처럼 불규칙하고 흐르는 형태로, 조약돌, 뼈, 조개껍데기가 그렇습니다.</li>
      </ul>
      <p>그림에서는 작품 세 점이 좌대 위에서 돌아갑니다. 닫힌 기하학적 정육면체, 닫힌 유기적 형태, 모서리 열두 개로 된 열린 형태입니다. 셋 모두 같은 가상의 상자 안에 들어갑니다. 열린 형태는 붉은 공간으로 채워져 있습니다. 한 변 ${M.FORM.side} cm 정육면체가 둘러싼 부피는 속이 찼든 모서리뿐이든 ${M.FORM.side} × ${M.FORM.side} × ${M.FORM.side} = ${n0(M.FORM_VOL)} cm³입니다. 부피는 규정된 공간이고, 그중 재료가 차지하는 양은 질량이며 다음 쪽에서 다룹니다.</p>`,
    cam: { target: [ST.form, 2, 0], az: -8, el: 16, dist: 40 }, lit: 'volume', look: {}, scene: 'form',
    fig: "닫힌 형태, 열린 형태, 그리고 둘러싼 부피",
  },
  {
    kicker: '1.4', title: "질량", sub: "덩어리감, 밀도, 느껴지는 무게",
    body: `
      <p class="lede"><b>질량(mass)</b>은 형태가 지닌 단단한 재료의 양이자 그것이 얼마나 무거워 보이는가, 즉 덩어리감입니다. 두 작품이 같은 부피를 둘러싸고도 질량은 크게 다를 수 있습니다.</p>
      <p>그림에서 속이 찬 덩어리(붉은색)와 틀(파란색)은 겉모습이 같아서, 어느 변이든 ${F.s} cm입니다. 앞에서부터 들어왔다가 다시 나가는 단면이 각 깊이에서 안쪽에 무엇이 있는지 보여 줍니다. 속이 찬 덩어리는 끝까지 재료입니다. 틀은 한 변 ${F.t} cm 정사각 막대 열두 개로, 재료는 모두 ${n0(M.FRAME_VOL)} cm³이며 속이 찬 덩어리의 ${n0(M.FORM_VOL)} cm³ 중 ${pc(M.FRAME_SHARE)}뿐입니다. 면을 지나는 단면은 고리(정사각형의 ${pc(RING)})로, 가운데를 지나는 단면은 막대 끝 네 개(${pc(BARS)})로 보입니다.</p>
      <ul>
        <li><b>실제 무게</b>는 재료에 달려 있습니다. 같은 덩어리도 발포 수지, 나무, 청동일 때가 다릅니다.</li>
        <li><b>느껴지는 무게</b>는 눈이 읽는 무게입니다. 어둡고, 촘촘하고, 닫혀 있고, 낮은 형태는 무거워 보이고, 밝고, 열려 있고, 들려 있고, 뚫린 형태는 실제 무게와 관계없이 가벼워 보입니다.</li>
      </ul>
      <p>작품에 대해 쓸 때는 의도한 질량을 분명히 말하세요. “묵직하게 느껴지는 빽빽하고 닫힌 덩어리”는 그냥 “덩어리”보다 많은 것을 알려 줍니다.</p>`,
    cam: { target: [ST.mass - 0.4, 2, 0], az: -24, el: 18, dist: 30 }, lit: 'solid', look: {}, scene: 'mass',
    fig: "같은 부피, 다른 질량",
  },
  {
    kicker: '1.5', title: "점유 공간과 비점유 공간", sub: "양의 공간과 음의 공간, 빈 공간과 열린 부분",
    body: `
      <p class="lede">3-D 작품에는 두 종류의 공간이 있습니다. <b>점유 공간</b>(양의 공간)은 재료가 있는 곳입니다. <b>비점유 공간</b>(음의 공간)은 재료의 둘레, 사이, 안팎을 통과하는 공간으로, 이것도 작품의 일부입니다.</p>
      <ul>
        <li><b>빈 공간(void)</b>은 형태를 곧바로 뚫은 열린 부분으로, 눈이 지나가 그 뒤의 것을 봅니다.</li>
        <li>부분과 부분 <b>사이</b>의 공간(거의 닿을 듯한 두 형태)과 작품 <b>둘레</b>의 공간(방을 배경으로 한 실루엣)도 단단한 부분만큼이나 작가가 빚어낸 것입니다.</li>
      </ul>
      <p>그림에서 한 변 ${SP.side} cm 덩어리에 네모난 빈 공간이 열려 가로 ${SP.wMax} cm까지 커졌다가 다시 닫힙니다. 가장 넓을 때 열린 부분은 ${SP.wMax} × ${SP.wMax} = ${SP.wMax * SP.wMax} cm²이고, 정면 ${SP.side} × ${SP.side} = ${SP.side * SP.side} cm² 중 ${pc(SPACE_MAX)}가 비점유, ${pc(1 - SPACE_MAX)}가 점유입니다.</p>
      <p>1931년 바버라 헵워스는 작은 조각에 구멍을 뚫었고(<i>Pierced Form</i>), 뚫린 형태는 그의 작업에서 그리고 훗날 헨리 무어의 작업에서도 중심이 되었습니다. 석고나 발포 수지 덩어리로 해 보세요. 열린 부분을 하나 내고, 빈 공간이 눈높이와 겹치는 각도에서 작품을 찍어 보세요.</p>`,
    cam: { target: [ST.space, 2.6, 0], az: -16, el: 10, dist: 26 }, lit: 'unoccupied', look: {}, scene: 'space',
    fig: "덩어리를 뚫은 빈 공간",
  },
  {
    kicker: '1.6', title: "층", sub: "켜켜이 쌓은 단면, 겹친 부분",
    body: `
      <p class="lede"><b>층(layer)</b>은 층층이 만든 작품의 한 단계입니다. 쌓아 올린 판지 한 조각, 벽돌 한 켜, 다른 판 위에 덮은 한 장이 그렇습니다.</p>
      <ul>
        <li><b>쌓은 단면</b>: 납작한 재료에서 단면마다 윤곽을 오려 쌓으면, 단면의 가장자리가 지도의 등고선처럼 형태를 따라 계단을 이룹니다.</li>
        <li><b>겹친 층</b>: 면이나 판을 앞뒤로 두어, 관람자가 하나를 통과하거나 비껴 다음 것을 봅니다.</li>
        <li>3-D 프린팅도 얇은 층을 한 번에 하나씩 쌓아 같은 방식으로 형태를 만듭니다.</li>
      </ul>
      <p>그림에서 두께 ${LY.th} mm 판 ${LY.n}장이 한 장씩 떨어져(떨어지는 동안은 붉은색) 높이 ${LY.n} × ${LY.th} = ${M.LAYER_H} mm 돔이 됩니다. 반지름은 ${M.LAYER_R[0]} cm에서 ${M.LAYER_R[LY.n - 1]} cm로 줄어들고, 계단진 가장자리가 형태를 어떻게 만들었는지 보여 줍니다. 층은 구조인 동시에 겉모습입니다.</p>`,
    cam: { target: [ST.layer, 2, 0], az: -10, el: 18, dist: 26 }, lit: 'layers', look: {}, scene: 'layer',
    fig: "층층이 쌓아 만든 형태",
  },
  {
    kicker: '1.7', title: "질감", sub: "실제 질감과 암시된 질감",
    body: `
      <p class="lede"><b>질감(texture)</b>은 표면의 성질입니다. 거침, 매끄러움, 고랑, 부드러움, 광택이 그렇습니다.</p>
      <ul>
        <li><b>실제 질감</b>은 물리적으로 존재해서 손끝으로 느낄 수 있습니다(파낸 홈, 긁은 흙, 짠 섬유, 녹).</li>
        <li><b>암시된 질감</b>은 눈으로만 보입니다. 매끄러운 표면에 그리거나 찍거나 유약을 발라 질감이 있는 것처럼 보이게 한 것입니다.</li>
      </ul>
      <p>그림에서 붉은 바늘이 너비가 같은 두 표면 위를 지나갑니다. 각각 ${M.TEX_W} mm에 돌기 ${TX.ridges}개가 있습니다. 왼쪽은 실제 돌기 ${TX.r} mm가 바늘을 ${TX.r} mm 들어 올렸다 내리고, 위의 자취(${TX.trace}배 높이로 그림)는 돌기를 하나하나 기록합니다. 오른쪽은 같은 돌기를 그려 넣었을 뿐이어서 자취가 평평합니다. 눈은 질감을 읽지만 손가락은 찾지 못합니다.</p>
      <p>3-D에서는 질감이 빛에 따라서도 달라집니다. 실제 질감은 아주 작은 그림자를 드리우므로, 질감 있는 작품은 정면이 아니라 한쪽 옆에서 빛을 비추어 찍으세요.</p>`,
    cam: { target: [ST.texture, 2, 0], az: -8, el: 24, dist: 28 }, lit: 'actual', look: {}, scene: 'texture',
    fig: "느껴지는 질감과 보이는 질감",
  },
  {
    kicker: '1.8', title: "색과 명도", sub: "고유색, 그리고 빛을 향해 돌아가는 형태의 명도",
    body: `
      <p class="lede"><b>색(color)</b>은 색상(빨강, 파랑)과 그 강도입니다. <b>명도(value)</b>는 밝고 어두운 정도입니다. 3-D 형태에서 명도는 칠한 것만이 아니라 빛이 만들어 냅니다.</p>
      <ul>
        <li><b>고유색</b>: 재료나 물감 자체의 색으로, 붉은 점토, 흰 석고, 초록빛 구리가 그렇습니다.</li>
        <li>빛을 향한 면은 밝고, 빛을 등진 면은 어둡습니다. 형태가 돌아가는 동안 각 면은 고유색은 그대로인 채 명도의 전 범위를 지나갑니다.</li>
      </ul>
      <p>그림에서 흰 정육면체와 붉은 정육면체가 고정된 빛(파란 화살표) 아래에서 한 바퀴 돕니다. A면은 정면을 향한 채 빛에서 ${M.faceOff(0)}° 벗어나 있고 가장 밝은 명도의 ${pc(M.faceValue(0))}입니다. 빛에 정면으로 돌아서면 가장 밝고, 등을 돌리면 가장 어둡습니다. 붉은 정육면체는 내내 붉습니다. 고유색은 하나이고 명도는 여럿입니다. 뒤쪽의 명도 단계는 밝은 곳에서 어두운 곳까지 네 단계입니다.</p>
      <p>그래서 3-D에서 색을 고른다는 것은 재료 자체의 색, 더하는 표면(물감, 유약, 녹청), 작품을 전시하고 찍을 때 빛이 떨어질 자리까지 정한다는 뜻입니다.</p>`,
    cam: { target: [ST.value, 1.8, 1], az: -6, el: 14, dist: 32 }, lit: 'redCube', look: {}, scene: 'value',
    fig: "하나의 고유색, 여러 명도",
  },
  {
    kicker: '1.9', title: "불투명도와 투명도", sub: "표면이 가리는 것과 보여 주는 것",
    body: `
      <p class="lede"><b>불투명도(opacity)</b>는 재료가 빛과 시선을 얼마나 막는가입니다. <b>불투명한</b> 재료(나무, 점토, 금속)는 뒤에 있는 것을 가리고, <b>반투명한</b> 재료(서리 낀 아크릴, 티슈, 얇은 천)는 빛은 통과시키지만 뒤의 것을 흐리게 하며, <b>투명한</b> 재료(맑은 유리, 투명 아크릴, 물)는 곧바로 꿰뚫어 보게 합니다.</p>
      <p>그림에서 상자의 벽은 완전한 불투명에서 ${pc(M.OPA.lo)} 불투명까지 옅어졌다가 다시 돌아옵니다. 안에 있는 붉은 형태는 가려졌다가, 어렴풋이 보였다가, 환히 드러납니다. 형태는 하나도 변하지 않았고, 둘러싼 표면이 드러내는 것만 달라졌습니다.</p>
      <ul>
        <li>투명하고 반투명한 층은 관람자가 여러 깊이를 한꺼번에 보게 하고, 빛이 지나가며 공간에 색을 입히게 합니다.</li>
        <li>불투명한 껍질은 안을 비밀로 간직할 수 있고, 거기 난 열린 부분 하나(빈 공간, 창)가 무엇이 보일지를 정합니다.</li>
      </ul>
      <p>반투명한 작품을 찍을 때는 뒤나 옆에서 빛을 비추어, 통과하는 빛이 보이게 하세요.</p>`,
    cam: { target: [ST.opacity, 2, 0], az: -14, el: 14, dist: 26 }, lit: 'walls', look: {}, scene: 'opacity',
    fig: "불투명에서 투명으로",
  },
  {
    kicker: '1.10', title: "시간", sub: "움직이는 작품, 사라지는 작품, 퍼포먼스 작품. 관람자의 걸음",
    body: `
      <p class="lede"><b>시간(time)</b>은 3-D 작품이 가장 자연스럽게 쓰는 요소입니다. 관람자가 시간에 걸쳐 작품을 만나기 때문입니다.</p>
      <ul>
        <li><b>키네틱</b> 작품은 움직입니다. 바람, 물, 모터, 손길로 움직입니다. 그림에서 붉은 날개는 ${M.TIME.vane}초에 한 바퀴 돕니다.</li>
        <li><b>일시적(ephemeral)</b> 작품은 변하거나 사라지도록 만듭니다. 얼음, 모래, 나뭇잎, 음식, 빗속의 분필 선이 그렇습니다. 그림에서 얼음덩어리는 ${pc(1 - M.TIME.melt)}만 남을 때까지 녹습니다. 앤디 골즈워디는 녹거나, 바람에 날리거나, 썩는 얼음, 나뭇잎, 돌로 야외 작품을 만들며, 많은 작품이 그의 사진으로만 남아 있습니다.</li>
        <li><b>퍼포먼스와 설치</b>는 관람자가 있는 동안 펼쳐지며, 관람자가 지나는 길이 작품의 일부입니다.</li>
        <li>정지한 작품도 보는 데 시간이 듭니다. 환조 작품을 한 바퀴 도는 걸음(첫머리)은 시점이 이어지는 순서입니다.</li>
      </ul>
      <p>CED는 3-D 작품에 영상이나 영화에서 뽑은 정지 이미지를 허용합니다. 움직이거나 녹는 작품이라면 변화를 보여 주는 이미지를 고르세요. 전과 후, 또는 움직임의 두 지점에서 본 작품이 좋습니다.</p>`,
    cam: { target: [ST.time - 0.4, 2.6, 0], az: -8, el: 12, dist: 34 }, lit: 'vane', look: {}, scene: 'time',
    fig: "움직이는 작품, 녹는 작품",
  },
  {
    kicker: '1.11', title: "열다섯 가지 요소 모두, 그리고 채점되는 곳", sub: "3-D 기술의 시각적 근거",
    body: `
      <p class="lede">The ${EL.length} elements the CED lists, each as a small work. In the figure each in turn steps up on a red plinth.</p>
      ${elTable}
      <p>The elements are not a checklist to tick in one work: they are the vocabulary for describing and making decisions. They are scored as visual evidence of 3-D skills, in row D of the Sustained Investigation and criterion B of the Selected Works:</p>
      ${q("초보적이고 보통 수준의 2-D/3-D/Drawing 기술의 시각적 근거. · 보통이고 좋은 수준의 2-D/3-D/Drawing 기술의 시각적 근거. · 좋고 뛰어난 수준의 2-D/3-D/Drawing 기술의 시각적 근거.", "Sustained Investigation, D행, 점수 1 · 2 · 3")}
      <p>The CED lists what making skilled work includes: selecting specific skills to develop, developing them through practice, experimentation and revision, and identifying them in a work with visual evidence from the work. In practice: name the element you are working on (“the void”, “the layers”), make it visible, and show it in your images.</p>`,
    cam: { target: [ST.sampler, 0.6, 0.4], az: -4, el: 38, dist: 46 }, lit: 'elements', look: {}, scene: 'sampler',
    fig: "열다섯 가지 요소",
  },
];

const deg = s => Math.round(M.faceAz(M.clk(s, 'value')));
export const PLATES = {
  gallery: { text: "방의 바닥: 작품이 관람자와 함께 쓰는 곳.", facts: () => [['viewers', '2']] },
  relief: { text: "부조: 바탕 면에서 도드라져 나온 형태로, 정면에서 보도록 만든 것. 고부조는 멀리 튀어나오고 저부조는 거의 솟지 않는다.", facts: () => [["보는 방향", "정면"], ['back', "면에 붙어 있음"]] },
  inround: { text: "환조: 독립해 서 있고 어느 면이나 마감된 형태. 옆에서 보면 고리는 구멍이고, 정면에서 보면 얇은 테두리다.", facts: s => [["관람자 위치", `${Math.round(M.viewAz(M.U(s, 'round')))}°`]] },
  viewer: { text: "관람자: 하나는 환조 작품을 한 바퀴 돌아 걷고, 다른 하나는 부조 앞에서 서성일 수밖에 없다.", facts: s => [['walk', `360° 중 ${Math.round(M.viewAz(M.U(s, 'round')))}°`], ["한 바퀴", `${M.RUN.round} s`]] },
  wire: { text: "실제 선: 길이는 있고 두께는 거의 없는 철사로, 공간을 채우지 않고 표시한다.", facts: s => { const l = M.lineU(M.U(s, 'line')); return [['drawn', pc(l.head - l.tail)]]; } },
  points: { text: "점: 선이 시작하는 곳과 지금 끝이 닿은 곳.", facts: () => [['points', '2']] },
  beads: { text: "암시된 선: 일렬로 놓인 따로따로의 구슬을 눈이 이어 준다.", facts: () => [['beads', `${M.LINE.beads}`], ['touching', 'none']] },
  bent: { text: "구부린 면: 휘어져 스스로 서고, 안쪽에 공간을 품는다.", facts: () => [['joins', 'none']] },
  fold: { text: "접은 면: 주름선 하나에 두 쪽이 각을 이루며 만난다. 주름선이 선으로 읽힌다.", facts: s => [['fold', `${Math.round(M.foldDeg(M.U(s, 'plane')))}°`], ['most', `${M.FOLD.max}°`]] },
  slot: { text: "홈 낸 면: 반대편 가장자리에서 각각 반쯤 잘라 풀 없이 십자로 끼워진다.", facts: s => [['engaged', pc(M.slotU(M.U(s, 'plane')))]] },
  closed: { text: "닫힌 형태: 겉면이 이어져 있다. 정육면체는 기하학적이고, 조약돌 같은 형태는 유기적이다.", facts: () => [['size', `${M.FORM.side} cm`]] },
  frame: { text: "열린 형태: 모서리 열두 개뿐 면이 없어 공간이 통과한다.", facts: () => [['edges', '12']] },
  volume: { text: "부피: 열린 형태가 둘러싼 공간으로, 속이 찬 정육면체와 같다.", facts: s => [['filled', `${n0(Math.round(M.FORM_VOL * M.formFill(M.U(s, 'form'))))} cm³`], ['whole', `${n0(M.FORM_VOL)} cm³`]] },
  section: { text: "단면: 앞면에서 들어가며 그 깊이에서 각 덩어리의 안쪽에 무엇이 있는지 보여 준다.", facts: s => { const z = M.cutZ(M.clk(s, 'mass')); return [['depth', `${Math.round(z)} cm`], ['solid', "100% 재료"], ['frame', pc(M.frameSection(z))]]; } },
  solid: { text: "속이 찬 덩어리: 끝까지 재료. 전부 질량이다.", facts: () => [['material', `${n0(M.FORM_VOL)} cm³`]] },
  lattice: { text: "정사각 막대 틀: 바깥 크기는 같고 질량은 십분의 일.", facts: () => [['bars', `12개, 한 변 ${F.t} cm`], ['material', `${n0(M.FRAME_VOL)} cm³`], ["속이 찬 덩어리의", pc(M.FRAME_SHARE)]] },
  occupied: { text: "점유 공간: 덩어리의 재료가 있는 곳.", facts: s => [['occupied', pc(1 - M.voidShare(M.voidW(M.U(s, 'space'))))]] },
  unoccupied: { text: "비점유 공간: 덩어리를 뚫은 빈 공간으로, 아무것도 없어도 형태의 일부다.", facts: s => { const w = M.voidW(M.U(s, 'space')); return [['opening', `한 변 ${w.toFixed(1)} cm`], ["정면의", pc(M.voidShare(w))]]; } },
  layers: { text: "층: 점점 작아지는 원으로 자른 판을 쌓은 것으로, 계단진 가장자리가 형태를 어떻게 만들었는지 보여 준다.", facts: s => { const k = M.layersDown(M.U(s, 'layer')); return [['placed', `${k} of ${LY.n}`], ['height', `${k * LY.th} mm`]]; } },
  stylus: { text: "바늘은 손끝처럼 표면이 정말로 솟은 곳에서만 올라간다. 위의 자취가 바늘의 높이를 기록한다.", facts: s => { const x = M.stylusX(M.clk(s, 'texture')); return [['along', `${Math.round(x)} mm`], ['height', `${M.texH(x).toFixed(1)} mm`]]; } },
  actual: { text: "실제 질감: 손으로 느낄 수 있는 진짜 돌기.", facts: () => [['ridges', `${TX.ridges}`], ['each', `높이 ${TX.r} mm`]] },
  implied: { text: "암시된 질감: 같은 돌기를 그려 넣었을 뿐이다. 표면은 매끄럽다.", facts: () => [['height', "0 mm"]] },
  scale: { text: "명도 단계: 밝은 곳에서 어두운 곳까지 네 단계.", facts: () => [['steps', '4']] },
  whiteCube: { text: "흰 정육면체: 색상이 없어서 돌아갈 때 명도만 변한다.", facts: s => [['turned', `${deg(s)}°`], ["A면", pc(M.faceValue(deg(s)))]] },
  redCube: { text: "붉은 정육면체: 고유색은 모든 면이 붉다. 빛을 향해 돌았다가 멀어질 때마다 면의 명도가 변한다.", facts: s => [['turned', `${deg(s)}°`], ["빛에서 벗어난 A면", `${M.faceOff(deg(s))}°`], ["A면의 명도", pc(M.faceValue(deg(s)))]] },
  light: { text: "빛: 왼쪽 앞에 고정. 모든 면은 빛을 얼마나 정면으로 마주하는가에 따라 밝아진다.", facts: () => [['moves', 'never']] },
  inner: { text: "안쪽의 형태: 전혀 변하지 않는다. 둘레의 벽만 변한다.", facts: () => [['parts', "원통과 공"]] },
  walls: { text: "벽: 불투명도가 변하는 하나의 재료로, 불투명에서 반투명을 거쳐 거의 투명해진다.", facts: s => { const o = M.wallOpacity(M.clk(s, 'opacity')); return [['opacity', pc(o)], ['', M.opaWord(o)]]; } },
  vane: { text: "키네틱 작품: 축 위에서 도는 날개.", facts: () => [["한 바퀴", `${M.TIME.vane} s`]] },
  ice: { text: "일시적 작품: 접시 위에서 녹아내리는 얼음덩어리.", facts: s => [['left', pc(M.iceLeft(M.U(s, 'time')))]] },
  elements: { text: 'The fifteen elements, in the CED’s order, each as a small work.', facts: s => [['now', `${M.sampleAt(s) + 1}. ${EL[M.sampleAt(s)]}`]] },
};
