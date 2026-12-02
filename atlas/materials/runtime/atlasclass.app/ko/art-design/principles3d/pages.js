// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the CED's own words (AP Art and Design Course
// and Exam Description, effective Fall 2026). The CED lists the principles without defining them: the one-line
// meanings here are the book's, in the ordinary studio sense.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const n0 = n => Math.round(n).toLocaleString('en-US');
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const Q = M.MAQ, K = Q.k, BIG = M.scaled(K), MB = M.MOB, T = M.TIP;
const sumTable = `<table class="data"><tr><th>원리</th><th>무엇인가</th><th>3-D에서 나타나는 모습</th></tr>${M.PRINCIPLES.map(p => `<tr><td><b>${p.name}</b></td><td>${p.gloss}</td><td>${p.how}</td></tr>`).join('')}</table>`;
const scaleTable = `<table class="data"><tr><th></th><th>마케트</th><th>×${K}</th><th>배율</th></tr><tr><td>높이</td><td>${n0(100 * Q.h)} cm</td><td>${f1(BIG.h)} m</td><td>×${K}</td></tr><tr><td>표면적</td><td>${M.MAQ_AREA.toFixed(3)} m²</td><td>${f1(BIG.area)} m²</td><td>×${K * K}</td></tr><tr><td>부피, 무게</td><td>${Q.kg} kg</td><td>${n0(BIG.kg)} kg</td><td>×${n0(K ** 3)}</td></tr></table>`;
const comAt = L => f1(M.comX(L)), MIDL = (T.from + M.TIP_L) / 2;

export const PAGES = [
  {
    kicker: "2장", title: "3-D 디자인의 원리", sub: "통일, 리듬, 균형, 크기(스케일), 위계",
    body: `
      <p class="lede">요소는 조각을 이루는 재료입니다. 선, 면, 형태, 질량, 공간이 그렇습니다. 원리는 그 부분들을 어떻게 배열하는가이고, 관람자가 실제로 반응하는 것은 이 배열입니다.</p>
      <p>그림에서 같은 입체 ${M.COMPOSE.parts}개가 좌대 위에 흩어져 있다가 하나의 구성으로 모입니다. 정육면체 ${M.COMPOSE.cubes}개가 한 줄로 놓이고(반복), 그 위에 걸친 면 끝에 구가 놓이며(균형), 눈이 가장 먼저 닿는 키 큰 붉은 기둥 하나가 섭니다(강조). 더해진 것은 없습니다. 바뀐 것은 배열뿐입니다.</p>
      <p>CED는 3-D 포트폴리오가 보여 주는 기술로서 요소와 원리를 하나의 목록에 이름 붙여 둡니다.</p>
      ${q(`3-D 기술: 3차원적 요소와 원리의 적용—${M.CED_LIST}`, 'CED')}
      <p>세미콜론 뒤의 열세 가지가 원리이며, 이 장은 이를 하나씩 다룹니다. 통일과 변화, 리듬과 반복, 운동감, 비례, 크기(스케일), 균형(시각적, 물리적), 강조와 대비, 연결, 병치, 위계입니다.</p>
      <p>이것들은 점수에 들어갑니다. Sustained Investigation에서 D행(2-D/3-D/Drawing Skills)은 섹션의 ${pc(M.ROW_D.weight)}를 차지하고, Selected Works에서 기준 B는 3-D 기술의 시각적 근거를 요구합니다. 어휘를 묻는 필기시험은 없습니다. 근거는 작품과 그 사진에 있습니다.</p>`,
    cam: { target: [ST.compose, 2.0, 0], az: -14, el: 16, dist: 44 }, lit: 'col', look: {}, scene: 'compose',
    fig: "같은 입체, 다른 배열",
  },
  {
    kicker: '2.1', title: "통일과 변화", sub: "차이로 살아 있는 하나의 전체",
    body: `
      <p class="lede"><b>통일(unity)</b>은 부분들이 하나의 작품에 속한다는 느낌입니다. <b>변화(variety)</b>는 그 작품을 흥미롭게 하는 차이입니다. 둘은 서로 당기고, 좋은 작품은 둘 다 붙들고 있습니다.</p>
      <p>그림은 격자 위의 단위 ${M.UNITY.n}개로 하나의 순환을 세 가지 상태로 보여 줍니다.</p>
      <ul>
        <li><b>변화 없는 통일:</b> 똑같은 덩어리 아홉 개. 질서 정연하지만 지루합니다. 눈이 한눈에 훑고 떠납니다.</li>
        <li><b>변화가 있는 통일:</b> 높이가 달라지고 단위가 돌아가며(붉은 하나가 가장 많이), 격자와 재료와 공통의 파란 뚜껑은 그대로입니다. 뚜껑이 이들을 하나로 묶습니다.</li>
        <li><b>통일 없는 변화:</b> 단위가 흩어지고 뚜껑이 미끄러져 벗겨집니다. 공유하는 것이 없어서 붙들어 주는 것도 없습니다.</li>
      </ul>
      <p>3-D에서 통일을 만드는 방법: 처음부터 끝까지 같은 재료나 표면 처리, 반복되는 형태나 모듈, 일관된 이음, 공유하는 색, 격자나 축. 변화를 더하는 방법: 이 가운데 하나에서 크기, 각도, 간격, 형태, 질감, 색을 바꾸고 나머지는 지킵니다.</p>
      <p>스튜디오에서는 이렇게 하세요. 작품이 지루하면 일부 부분의 성질 하나를 바꾸세요. 어수선하면 부분들이 한 가지를 더 공유하게 하세요.</p>`,
    cam: { target: [ST.unity, 1.6, 0], az: -20, el: 28, dist: 42 }, lit: 'caps', look: {}, scene: 'unity',
    fig: "단위 아홉 개: 같음, 변화함, 흩어짐",
  },
  {
    kicker: '2.2', title: "리듬과 반복", sub: "단위, 간격, 그 사이의 박자",
    body: `
      <p class="lede"><b>반복(repetition)</b>은 같은 요소를 다시 쓰는 것입니다. <b>리듬(rhythm)</b>은 반복이 시간에 작용한 결과입니다. 눈이 단위에서 단위로 움직일 때 간격이 정하는 박자를 느낍니다.</p>
      <p>그림에서 판 위에 지느러미 ${M.FINS}개가 서 있습니다. 붉은 지느러미는 눈이 그러하듯 줄을 따라 움직이는 박자입니다. 바닥의 파란 막대는 간격입니다. 같은 지느러미로 세 가지 리듬이 만들어집니다.</p>
      <ul>
        <li><b>규칙적:</b> ${M.RHYTHMS[0].text}. 열주나 울타리처럼 고요하고 한결같습니다.</li>
        <li><b>교차하는:</b> ${M.RHYTHMS[1].text}. 키 큰 지느러미, 키 작은 것, 짧은 간격, 그리고 긴 간격이 번갈아 옵니다.</li>
        <li><b>점진적:</b> ${M.RHYTHMS[2].text}. 높이가 ${f1(M.RHYTHMS[2].h(0))}에서 ${f1(M.RHYTHMS[2].h(M.FINS - 1))} 단위까지 커지고 간격도 넓어집니다. 박자가 빨라지거나 고조되며 눈을 한 방향으로 이끕니다.</li>
      </ul>
      <p>3-D에서 간격은 실제 빈 공간이므로, 리듬은 단위만큼이나 단위 사이의 비점유 공간에 관한 것입니다. 늘어선 형태 곁을 지나 걸으면 관람자는 시간 속에서도 리듬을 느낍니다.</p>
      <p>반복은 작업 방법이기도 합니다. 한 틀에서 떠낸 모듈, 처음부터 끝까지 같은 이음, 쉰 가지로 구부린 띠 하나. 적은 노력으로 통일을 만들고, 그 안의 변주가 흥미가 됩니다.</p>`,
    cam: { target: [ST.rhythm, 1.4, 0], az: -18, el: 16, dist: 44 }, lit: 'beat', look: {}, scene: 'rhythm',
    fig: "지느러미 열두 개, 리듬 세 가지",
  },
  {
    kicker: '2.3', title: "움직임", sub: "실제 질감과 암시된 질감",
    body: `
      <p class="lede">조각은 두 가지로 움직일 수 있습니다. 작품 자체가 움직이거나, 관람자의 눈을 움직이게 합니다.</p>
      <ul>
        <li><b>실제 움직임:</b> 바람, 물, 모터, 관람자의 손길, 중력으로 부분이 물리적으로 움직입니다. 움직이는 작품을 <b>키네틱</b>이라 합니다. 그림에서 붉은 날개는 축 위에서 ${M.VANE_T}초에 한 바퀴 돕니다.</li>
        <li><b>암시된 움직임:</b> 작품은 정지해 있지만 선, 모서리, 순서가 눈을 하나의 경로로 이끕니다. 그림에서 파란 나선 경사로는 기둥을 ${M.SPIRAL.turns}바퀴 감아 오르고, 파란 점은 그것을 오르는 눈입니다.</li>
      </ul>
      <p>암시된 움직임은 사선과 곡선(수직선, 수평선보다), 단계별로 달라지는 형태의 순서(점진적 리듬), 기울었거나 몸짓 중간에 붙잡힌 듯한 형태, 나선으로 돌거나 감겨 관람자가 걸어서 따라가야 하는 경로에서 나옵니다.</p>
      <p>3-D에서 움직임에는 언제나 관람자 자신의 움직임이 포함됩니다. 환조 작품은 걸으면서 보고, 한 걸음마다 보이는 것이 바뀝니다. 3-D Selected Works가 작품마다 두 시점을 요구하는 이유 중 하나입니다.</p>`,
    cam: { target: [ST.movement, 2.6, 0], az: -10, el: 14, dist: 40 }, lit: 'vane', look: {}, scene: 'movement',
    fig: "도는 날개, 이끄는 나선",
  },
  {
    kicker: '2.4', title: "비례", sub: "부분 서로, 그리고 전체에 견준 부분",
    body: `
      <p class="lede"><b>비례(proportion)</b>는 작품 안에서 크기들의 관계입니다. 한 부분의 높이와 너비, 머리와 몸, 받침과 그것이 받치는 것이 그렇습니다.</p>
      <p>그림에서 붉은 덩어리 하나가 너비(1이라 합시다)를 유지한 채 높이를 네 가지 비율로 바꿉니다. 옆에는 너비가 같은 파란 정육면체가 있습니다.</p>
      <ul>
        ${M.RATIOS.map(r => `<li><b>${r.name}</b>: 높이가 너비의 ${f2(r.r)}배.</li>`).join('')}
      </ul>
      <p>같은 덩어리도 비율마다 다르게 읽힙니다. 정육면체는 안정적이고 움직임이 없고, 너비의 두 배 높이는 곧게 서며, 세 배 높이는 가느다란 기둥이 됩니다. <b>황금비</b> (1 + √5) ÷ 2 ≈ ${f2(M.PHI)}은(는) 디자이너가 오래 써 왔고 논쟁해 온 비례 중 하나이며, 규칙이 아니라 선택입니다.</p>
      <p>3-D에서 비례는 세 차원입니다. 정면에서는 키가 크고 가늘다가 옆에서는 넓은 형태도 있습니다. 비례는 한 시점 이상에서 확인하세요.</p>
      <p>과장되거나 왜곡된 비례도 도구입니다. 한 부분(손, 손잡이, 받침)을 키우면 그것이 주제가 됩니다.</p>`,
    cam: { target: [ST.proportion, 2.4, 0], az: -16, el: 14, dist: 34 }, lit: 'block', look: {}, scene: 'proportion',
    fig: "너비 하나, 높이 네 가지",
  },
  {
    kicker: '2.5', title: "저울", sub: "몸에 견준 크기, 그리고 제곱-세제곱 법칙",
    body: `
      <p class="lede"><b>스케일(scale)</b>은 다른 것에 견준 크기이고, 조각에서 그 다른 것은 보통 사람의 몸입니다. 비례는 작품 안에 있고, 스케일은 관람자에 견준 작품입니다.</p>
      <p>손에 쥐는 작품, 곁에 서는 작품, 아래로 걸어 지나가는 작품은 비례가 같아도 서로 다른 경험입니다. 그림에서 키 ${M.HUMAN} m인 관람자가 작품 곁에 서 있습니다.</p>
      <p><b>마케트에서 기념비로.</b> <b>마케트(maquette)</b>는 계획한 작품의 작은 모형입니다. 확대하면 치수가 균등하지 않게 곱해집니다. 길이는 배율 <i>k</i>, 표면은 <i>k</i>², 부피(같은 재료라면 무게도)는 <i>k</i>³배입니다. 이것이 <b>제곱-세제곱 법칙</b>입니다. 그림은 가상의 ${n0(100 * Q.h)} × ${n0(100 * Q.w)} × ${n0(100 * Q.d)} cm, 무게 ${Q.kg} kg인 속이 찬 마케트를 ×${K}로 확대합니다.</p>
      ${scaleTable}
      <p>그러니 키가 ${K}배면 사포질하고 칠하고 녹청을 입힐 표면이 ${K * K}배, 받쳐야 할 무게가 ${n0(K ** 3)}배가 됩니다. 마케트를 지탱하는 가는 다리는 기념비를 지탱하지 못합니다. 무게는 ${n0(K ** 3)}배로 느는데 지탱하는 다리의 단면은 ${K * K}배밖에 늘지 않기 때문입니다. 큰 작품은 단순히 확대하지 않고, 속을 비우거나, 심 위에 짓거나, 구조를 다시 설계합니다.</p>`,
    cam: { target: [ST.scale, 3.2, 0], az: -12, el: 10, dist: 36 }, lit: 'maq', look: {}, scene: 'scale',
    fig: "×10으로 확대한 마케트",
  },
  {
    kicker: '2.6', title: "시각적 균형", sub: "대칭, 비대칭, 방사형",
    body: `
      <p class="lede"><b>균형(balance)</b>은 부분들 사이의 평형감입니다. 어느 쪽도 다른 쪽보다 무거워 보이지 않습니다. 3-D에서는 시각적이면서 물리적입니다. 이 쪽은 시각적 균형을 다룹니다.</p>
      <p>그림에서 같은 입체 일곱 개가 파란 축 둘레로 재배치됩니다.</p>
      <ul>
        <li><b>대칭</b>(공식적) 균형: ${M.BAL[0].text}. 안정적이고 고요하며 격식 있습니다.</li>
        <li><b>비대칭</b>(비공식적) 균형: ${M.BAL[1].text}. 여기서는 큰 붉은 입체가 한쪽 축 가까이에 있고 작은 입체 여럿이 반대쪽 멀리 있습니다. 시소처럼 중심 가까운 큰 무게가 멀리 있는 작은 무게들과 균형을 이룹니다.</li>
        <li><b>방사형</b> 균형: ${M.BAL[2].text}. 바퀴살이나 꽃잎 같습니다. 환조에서는 여러 방향에서 같게 읽힙니다.</li>
      </ul>
      <p><b>시각적 무게</b>는 크기만이 아닙니다. 더 어둡고, 색이 더 진하고, 더 촘촘하고, 질감이 더 많고, 더 복잡하거나 떨어져 있는 부분이 더 무거워 보입니다. 작은 붉은 입체가 큰 옅은 입체와 균형을 이룰 수 있습니다.</p>
      <p>조각은 어느 쪽에서든 균형이 있습니다. 작품을 돌리거나 둘러 걸으며 각 시점을 확인하세요.</p>`,
    cam: { target: [ST.balance, 1.6, 0], az: -10, el: 30, dist: 50 }, lit: 'lead', look: {}, scene: 'balance',
    fig: "입체 일곱 개, 균형 세 가지",
  },
  {
    kicker: '2.7', title: "물리적 균형: 모빌", sub: "양쪽의 무게 × 거리",
    body: `
      <p class="lede">매달린 조각은 한쪽 무게의 돌리는 효과가 다른 쪽과 같을 때 균형을 이룹니다. 각 돌리는 효과(<b>토크</b>)는 무게 × 매단 점에서의 거리입니다.</p>
      <p>그림에서(가상의 무게) 파란 ${MB.m1} g 추가 받침점에서 왼쪽으로 ${MB.d1} cm에 매달려 있습니다. 붉은 ${MB.m2} g 추는 오른쪽 ${MB.from} cm에서 시작하여 바깥으로 미끄러집니다.</p>
      <ul>
        <li>왼쪽: ${MB.m1} g × ${MB.d1} cm = ${n0(M.torque(MB.m1, MB.d1))} g·cm</li>
        <li>오른쪽 ${MB.from} cm: ${MB.m2} g × ${MB.from} cm = ${n0(M.torque(MB.m2, MB.from))} g·cm, 모자라서 저울대가 왼쪽으로 기웁니다.</li>
        <li>오른쪽 ${n0(M.MOB_BAL)} cm: ${MB.m2} × ${n0(M.MOB_BAL)} = ${n0(M.torque(MB.m2, M.MOB_BAL))} g·cm, 저울대가 수평으로 걸립니다.</li>
      </ul>
      <p>규칙은 <i>m</i>₁<i>d</i>₁ = <i>m</i>₂<i>d</i>₂이므로 균형점은 <i>d</i>₂ = <i>m</i>₁<i>d</i>₁ ÷ <i>m</i>₂입니다. 가벼운 부분은 더 멀리 있어야 합니다. 세 배 가벼운 부분은 세 배 멀리 놓입니다. 여러 단의 모빌은 아래에서 위로 균형을 맞춥니다. 아래 저울대는 거기 달린 모든 것과 함께 위 저울대의 하나의 무게가 됩니다.</p>
      <p>물리적 균형은 비대칭 균형을 글자 그대로 구현한 것이기도 합니다. 그림의 모빌은 한쪽으로 치우쳤지만 수평입니다.</p>`,
    cam: { target: [ST.mobile + 0.8, 4.2, 0], az: 0, el: 6, dist: 38 }, lit: 'm2', look: {}, scene: 'mobile',
    fig: "토크가 같고 저울대가 수평",
  },
  {
    kicker: '2.8', title: "받침 위의 무게 중심", sub: "서 있는 작품이 서 있거나 쓰러지는 까닭",
    body: `
      <p class="lede">독립해 선 조각은 <b>무게 중심</b>, 곧 전체 무게가 작용하는 것으로 볼 수 있는 점이 받침 위에 있는 한 서 있습니다. 받침 가장자리를 넘어가면 작품이 쓰러집니다.</p>
      <p>그림에서(가상의 질량) ${T.post} kg 기둥이 너비 ${2 * T.edge} cm 받침의 가운데에 서 있습니다. 붉은 팔이 위에서 오른쪽으로 cm당 ${T.perCm} kg씩 자라납니다. 파란 점이 무게 중심이고, 바닥까지 내린 추선이 있습니다. 중심선에서 그 점까지의 거리는 부분들의 위치를 질량으로 가중한 평균입니다.</p>
      <p style="text-align:center"><i>x</i> = (${T.post} × 0 + ${T.perCm}<i>L</i> × <i>L</i>/2) ÷ (${T.post} + ${T.perCm}<i>L</i>)</p>
      <ul>
        <li>팔 ${T.from} cm: <i>x</i> = ${comAt(T.from)} cm, ${T.edge} cm 가장자리 안쪽에 넉넉히 있습니다.</li>
        <li>팔 ${n0(MIDL)} cm: <i>x</i> = ${comAt(MIDL)} cm, 아직 서 있습니다.</li>
        <li>팔 ${n0(M.TIP_L)} cm: <i>x</i> = ${comAt(M.TIP_L)} cm, 정확히 가장자리 위입니다. 더 길어지면 쓰러집니다.</li>
      </ul>
      <p>스튜디오에서의 해결책은 모두 무게 중심을 받침 위로 되돌리거나 그 밑의 받침을 넓히는 것입니다. 더 넓거나 무거운 받침, 반대쪽의 평형추, 아래는 무거운 재료 위는 가벼운 재료, 바닥에 볼트로 고정한 숨은 닻이 그렇습니다.</p>
      <p>불가능해 보이는 캔틸레버가 강한 시각 효과를 내는 것은, 관람자가 무게가 어디에 있는지 느끼기 때문입니다.</p>`,
    cam: { target: [ST.tip + 1.0, 2.4, 0], az: -8, el: 8, dist: 34 }, lit: 'com', look: {}, scene: 'tip',
    fig: "무게 중심이 가장자리에 닿는다",
  },
  {
    kicker: '2.9', title: "강조와 대비", sub: "초점, 그리고 초점을 만드는 것",
    body: `
      <p class="lede"><b>강조(emphasis)</b>는 한 부분을 지배적으로 만듭니다. 눈이 가장 먼저 가는 초점입니다. <b>대비(contrast)</b>는 부분 사이의 강한 차이이며, 강조를 만드는 흔한 방법입니다.</p>
      <p>그림에서 똑같은 정육면체 ${M.FIELD.n * M.FIELD.n}개는 눈이 쉴 곳을 주지 않습니다. 그러다 정육면체 하나가 대비를 하나씩 바꿉니다.</p>
      <ul>
        <li><b>색</b>: 붉게 변하면 이미 초점이 됩니다.</li>
        <li><b>크기</b>: ×${M.SIZE_K}로 커집니다.</li>
        <li><b>형태</b>: 정육면체들 사이에서 구가 됩니다.</li>
      </ul>
      <p>대비가 더해질 때마다 강조가 강해집니다. 3-D의 다른 대비로는 명도(밝음과 어두움), 질감(광택과 거침), 재료(유리와 돌), 불투명도와 투명도, 질량과 빈 공간, 정지와 움직임이 있습니다. 배치도 강조를 만듭니다. 가장 높거나, 가장 중앙이거나, 가장 떨어진 부분이 눈을 끕니다.</p>
      <p>초점 하나는 분명하지만 서로 다투는 여럿은 서로 상쇄합니다. 관람자가 먼저 무엇을 봐야 하는지 정하고, 나머지는 모두 그것을 받치게 하세요.</p>`,
    cam: { target: [ST.emphasis, 0.8, 0], az: -18, el: 38, dist: 42 }, lit: 'focal', look: {}, scene: 'emphasis',
    fig: "스물다섯 개 중 정육면체 하나",
  },
  {
    kicker: '2.10', title: "연결", sub: "부분들이 이어지고 관련되는 방식",
    body: `
      <p class="lede"><b>연결(connection)</b>은 작품의 부분들이 서로 이어지거나 관련되는 방식입니다. 물리적으로는 만나는 곳, 시각적으로는 눈이 이어 주는 곳입니다.</p>
      <p>그림에서 막대 하나와 파란 덩어리가 차례로 네 가지로 관계를 맺고, 붉은색이 연결을 표시합니다.</p>
      <ul>
        ${M.JOINS.map(j => `<li><b>${j.name}</b>: ${j.text}.</li>`).join('')}
      </ul>
      <p>각각 다른 말을 합니다. 모서리를 맞춘 틈은 팽팽하고 가볍고, 닿는 것은 만남이며, 서로 파고들면 두 형태가 하나가 되고, 이어 주는 것은 그 자체로 의미를 지닐 수 있는 제3의 요소를 더합니다.</p>
      <p>이음은 작품의 일부입니다. 눈에 보이는 용접, 묶음, 핀, 홈은 관람자가 읽는 결정이고, 감춘 이음은 부분들이 함께 자란 것처럼 보이게 합니다. 채점표는 이와 관련된 개념을 채점합니다. ‘Visual Relationships: connections between the visual components included in a student’s works of art and design’(CED, 채점 용어)이며, 가장 강한 경우를 synthesis라 부릅니다.</p>
      <p>이음을 실제로 만드는 방법(홈, 장부, 겹침, 핀, 접착, 용접)은 3장에 있습니다.</p>`,
    cam: { target: [ST.connect, 1.6, 0], az: -16, el: 16, dist: 38 }, lit: 'joint', look: {}, scene: 'connect',
    fig: "정렬, 닿기, 서로 파고들기, 이어지기",
  },
  {
    kicker: '2.11', title: "병치", sub: "서로 다른 것을 나란히",
    body: `
      <p class="lede"><b>병치(juxtaposition)</b>는 서로 다른 것을 나란히 놓아 차이 자체가 주제가 되게 하는 것입니다. 각각이 서로를 더 잘 보이게 합니다.</p>
      <p>그림에서 붉은 정육면체가 차례로 다음의 것들 곁에 섭니다.</p>
      <ul>
        ${M.PAIRS.map(p => `<li><b>${p.name}</b>: ${p.text}.</li>`).join('')}
      </ul>
      <p>정육면체 두 개는 서로 별로 할 말이 없습니다. 부드러운 덩어리 곁의 정육면체는 더 단단해 보이고 덩어리는 더 부드러워 보입니다. 정육면체를 작게 하면 덩어리는 실제보다 커 보입니다.</p>
      <p>3-D 작품에서 흔한 병치는 기하학적인 것과 유기적인 것, 거친 것과 매끄러운 것, 무거운 것과 가벼운 것, 자연의 것과 제조된 것, 오래된 것과 새것, 발견된 물건과 만든 물건, 단단한 형태 속의 부드러운 재료입니다. 병치는 강조에서 대비와 다릅니다. 대비는 한 부분이 두드러지게 하고, 병치는 두 가지가 대화하게 하여 의미가 짝짓기에서 나옵니다.</p>`,
    cam: { target: [ST.juxta, 1.8, 0], az: -10, el: 12, dist: 38 }, lit: 'geo', look: {}, scene: 'juxta',
    fig: "무엇이 무엇 곁에 서는가",
  },
  {
    kicker: '2.12', title: "위계", sub: "중요도의 순서",
    body: `
      <p class="lede"><b>위계(hierarchy)</b>는 부분의 순위를 매깁니다. 관람자가 무엇을 처음, 두 번째, 마지막에 보는지입니다. 강조는 초점 하나를 고르고, 위계는 모든 것의 순서를 정합니다.</p>
      <p>그림에서 세 단계가 눈이 읽는 순서대로 솟아오릅니다.</p>
      <ul>
        ${M.LEVELS.map(l => `<li><b>${l.name}</b> (${l.n}): ${l.text}.</li>`).join('')}
      </ul>
      <p>위계의 도구는 다른 원리들입니다. 스케일(클수록 높은 순위), 위치(더 높고, 중앙이고, 단 위에 올라 있고, 앞에 가까움), 대비(붉은 입체), 고립, 세부(가장 공들인 부분이 가장 높은 순위). 지배적 입체 아래의 단은 작은 좌대처럼 작용합니다. 무언가를 올려 두는 일은 그것이 중요하다고 말합니다.</p>
      <p>작품의 위계는 동료에게 처음, 두 번째, 세 번째로 어디를 봤는지 물어 확인하세요. 답이 의도한 순서가 아니라면 부분들의 크기, 위치, 대비를 바꾸세요.</p>`,
    cam: { target: [ST.hierarchy, 2.0, 0], az: -14, el: 18, dist: 42 }, lit: 'dominant', look: {}, scene: 'hierarchy',
    fig: "지배적, 부지배적, 종속적",
  },
  {
    kicker: '2.13', title: "열세 가지 원리, 근거로서", sub: "D행과 기준 B가 찾는 것",
    body: `
      <p class="lede">원리는 결정을 위한 어휘입니다. 포트폴리오는 그 결정을 작품 속 시각적 근거로 채점합니다.</p>
      ${sumTable}
      ${q("기술의 시각적 근거를 보여 주는 작품을 만드는 것은 AP 2-D Art and Design, AP 3-D Art and Design, AP Drawing 포트폴리오의 목표이다.", 'CED')}
      <p>Sustained Investigation의 D행은 섹션의 ${pc(M.ROW_D.weight)}를 차지하며 다음 판정 규칙을 씁니다.</p>
      ${q("시각적 근거에 좋은(능숙한) 기술을 보여 주는 작품이 일부 있는가? 아니라면 1점을 준다. 그렇다면 2점의 기준으로 넘어간다. 시각적 근거에 뛰어난(고도로 발전한) 기술을 보여 주는 작품이 일부 있는가? 아니라면 2점을 준다. 그렇다면 3점의 기준으로 넘어간다. 모든 작품에 걸친 시각적 근거에 좋은 수준에서 뛰어난 수준까지의 폭넓은 기술이 있는가? 아니라면 2점을 준다. 그렇다면 3점을 준다.", "CED, Sustained Investigation 채점표, D행")}
      <p>그림은 원리를 하나씩 차례로 비춥니다. 스튜디오에서는 작품마다 몇 가지를 골라 일부러 밀어붙이고, 근거가 드러나도록 작품을 찍으세요.</p>`,
    cam: { target: [ST.summary, 1.2, 0], az: -8, el: 26, dist: 40 }, lit: 'current', look: {}, scene: 'summary',
    fig: "열세 가지 원리",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const unity = s => M.unityStep(M.U(s, 'unity'));
const rh = s => M.RHYTHMS[M.rhythmAt(s).k];
const k = s => M.scaleK(M.U(s, 'scale'));
const d2 = s => M.mobD(M.U(s, 'mobile'));
const L = s => M.armL(M.U(s, 'tip'));
export const PLATES = {
  plinth0: { text: "좌대: 작품이 서 있는 바닥이자 작품 제시의 일부.", facts: () => [["그 위의 입체", `${M.COMPOSE.parts}`]] },
  col: { text: "기둥: 가장 크고, 붉고, 한쪽 끝에 있다. 크기, 색, 위치로 한꺼번에 강조한다.", facts: () => [['principle', 'emphasis']] },
  cubes: { text: "같은 간격으로 놓인 같은 정육면체 세 개: 반복, 그리고 규칙적 리듬.", facts: () => [['units', `${M.COMPOSE.cubes}`], ['principle', 'repetition']] },
  plane: { text: "정육면체들에 걸쳐 놓여 구를 받치는 면: 구성의 균형.", facts: () => [['principle', 'balance']] },
  ball: { text: "구: 직선적인 것들 사이의 둥근 형태이자 면 끝의 무게.", facts: () => [['principle', "균형, 대비"]] },
  units: { text: "하나의 격자 위의 단위 아홉 개. 높이와 각도는 다르지만, 격자가 깨질 때까지 이들을 붙들고 있다.", facts: s => [['now', unity(s)], ['units', `${M.UNITY.n}`]] },
  accent: { text: "가장 많이 변한 단위: 가장 높고 가장 많이 돌아가 있다. 여기서 변화가 가장 강하다.", facts: () => [['height', `${f1(Math.max(...M.UNITY.h))}(받침 ${f1(M.UNITY.base)})`]] },
  caps: { text: "공유하는 뚜껑: 모든 단위가 지닌 하나의 요소. 이것이 남아 있는 동안 변화한 단위들도 하나의 작품으로 읽힌다.", facts: s => [['now', unity(s)]] },
  fins: { text: "지느러미 열두 개: 하나의 단위가 반복된다. 높이와 간격이 리듬을 정한다.", facts: s => [['rhythm', rh(s).name], ['', rh(s).text]] },
  beat: { text: "박자: 눈이 줄을 따라 움직일 때 눈이 있는 곳.", facts: s => [['rhythm', rh(s).name]] },
  intervals: { text: "간격: 단위 사이의 빈 공간으로, 지느러미만큼이나 리듬의 일부다.", facts: s => { const l = M.LAYOUTS[M.rhythmAt(s).k]; return [["첫 번째 틈", f2(l[1].x - l[0].x)], ["마지막 틈", f2(l[M.FINS - 1].x - l[M.FINS - 2].x)]]; } },
  vane: { text: `날개: 실제 움직임. 키네틱 작품은 물리적으로 움직이며, 여기서는 ${M.VANE_T}초에 한 바퀴 돈다.`, facts: () => [["한 바퀴", `${M.VANE_T} s`], ['kind', "실제(키네틱)"]] },
  spiral: { text: "나선 경사로: 암시된 움직임. 아무것도 움직이지 않지만 곡선이 눈을 위로, 둘레로 이끈다.", facts: () => [['turns', `${M.SPIRAL.turns}`], ['kind', 'implied']] },
  block: { text: "덩어리: 너비는 하나, 높이는 네 가지. 비례는 크기가 아니라 비율이다.", facts: s => [["높이 : 너비", `${f2(M.propAt(s).r)} : 1`]] },
  ref: { text: "너비가 같은 정육면체: 1 : 1 기준.", facts: () => [['ratio', '1 : 1']] },
  maq: { text: "확대한 마케트. 길이는 k배, 표면은 k², 부피와 무게는 k³배가 된다.", facts: s => { const S = M.scaled(k(s)); return [['k', f1(k(s))], ['height', `${f2(S.h)} m`], ['surface', `${f2(S.area)} m²`], ['weight', `${n0(S.kg)} kg`]]; } },
  orig: { text: `마케트: 가상의 속이 찬 습작, ${n0(100 * Q.h)} × ${n0(100 * Q.w)} × ${n0(100 * Q.d)} cm.`, facts: () => [['height', `${n0(100 * Q.h)} cm`], ['weight', `${Q.kg} kg`]] },
  viewer: { text: "관람자: 모든 작품을 견주는 기준이 되는 몸.", facts: () => [['height', `${M.HUMAN} m`]] },
  forms: { text: "더 작은 입체 여섯 개가 축 둘레로 재배치된다.", facts: s => [['now', M.BAL[M.balAt(s).k].name]] },
  lead: { text: "가장 큰 입체: 가장 무거워 보이는 부분으로, 나머지가 이와 균형을 맞춘다.", facts: s => [['now', M.BAL[M.balAt(s).k].name], ['', M.BAL[M.balAt(s).k].text]] },
  axis: { text: "균형 축: 시각적 무게들이 균형을 이루는 기준선.", facts: () => [['kinds', "대칭, 비대칭, 방사형"]] },
  beam: { text: "저울대는 한 받침점에 매달려 있다. 양쪽의 토크가 같을 때 수평이다.", facts: s => [['left', `${n0(M.torque(MB.m1, MB.d1))} g·cm`], ['right', `${n0(M.torque(MB.m2, d2(s)))} g·cm`]] },
  m1: { text: `고정된 추: 가상의 ${MB.m1} g이 ${MB.d1} cm 지점에.`, facts: () => [['torque', `${MB.m1} × ${MB.d1} = ${n0(M.torque(MB.m1, MB.d1))} g·cm`]] },
  m2: { text: "미끄러지는 추: 더 가벼우므로 더 멀리 매달려야 한다.", facts: s => [['distance', `${f1(d2(s))} cm`], ['torque', `${n0(M.torque(MB.m2, d2(s)))} g·cm`], ["균형을 이루는 거리", `${n0(M.MOB_BAL)} cm`]] },
  post: { text: "기둥과 그 받침. 받침의 가장자리는 무게 중심이 넘어서면 안 되는 한계다.", facts: () => [['post', `${T.post} kg`], ["받침 가장자리", `중심에서 ${T.edge} cm`]] },
  arm: { text: "팔: 바깥으로 자라며 무게 중심을 함께 데려간다.", facts: s => [['length', `${f1(L(s))} cm`], ['mass', `${f2(T.perCm * L(s))} kg`]] },
  com: { text: "무게 중심과 그 추선. 받침 위에 있으면 작품이 서 있고, 가장자리를 넘으면 쓰러진다.", facts: s => [["중심에서", `${f1(M.comX(L(s)))} cm`], ['edge', `${T.edge} cm`], ["쓰러지는 지점", `팔 ${n0(M.TIP_L)} cm`]] },
  field: { text: "바탕: 똑같은 정육면체들, 대비 없음, 초점 없음.", facts: () => [['cubes', `${M.FIELD.n * M.FIELD.n}`]] },
  focal: { text: "초점: 색, 그다음 크기, 그다음 형태에서 다른 하나의 정육면체.", facts: s => [['now', M.emphStep(M.U(s, 'emphasis'))]] },
  partA: { text: "막대: 덩어리를 만나러 움직이는 부분.", facts: s => [['now', M.JOINS[M.joinAt(s).k].name]] },
  partB: { text: "덩어리: 두 번째 부분.", facts: () => [["관계 맺는 방법", `${M.JOINS.length}`]] },
  joint: { text: "연결: 부분이 닿거나 서로 파고드는 이음매, 또는 이어질 때의 다리.", facts: s => [['now', M.JOINS[M.joinAt(s).k].name], ['', M.JOINS[M.joinAt(s).k].text]] },
  geo: { text: "정육면체: 기하학적. 유기적 덩어리 곁에서 더 단단하고 정확해 보인다.", facts: s => [['pairing', M.PAIRS[M.juxAt(s).k].name]] },
  organic: { text: "유기적 덩어리: 불규칙하고 둥글어서 정육면체의 반대.", facts: s => [['pairing', M.PAIRS[M.juxAt(s).k].name]] },
  dominant: { text: "지배적 입체: 가장 크고, 높이 솟고, 중앙에 있고, 붉다. 가장 먼저 보인다.", facts: () => [['level', "3개 중 1"]] },
  subdominant: { text: "부지배적 입체: 중간 크기로, 지배적 입체 곁에 있다. 두 번째로 보인다.", facts: () => [['level', "3층 중 2층"], ['forms', `${M.LEVELS[1].n}`]] },
  subordinate: { text: "종속적 입체: 작고, 낮고, 가장자리에 있다. 마지막에 보인다.", facts: () => [['level', "3개 중 3"], ['forms', `${M.LEVELS[2].n}`]] },
  pedestals: { text: "CED 순서대로 본 열세 가지 원리.", facts: () => [['principles', `${M.PRINCIPLES.length}`]] },
  current: { text: "지금 비추는 원리.", facts: s => { const p = M.PRINCIPLES[M.sumAt(s).k]; return [['principle', p.name], ["정의", p.gloss], ["3-D에서", p.how]]; } },
};
