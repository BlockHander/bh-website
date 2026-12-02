// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const range = r => `${r[0]}°에서 ${r[1]}°`;
const FX = [2, 4, 6, 8, 10];

export const PAGES = [
  {
    kicker: "10장", title: "움직임과 지레", sub: "면, 관절, 몸의 지레",
    body: `
      <p class="lede">움직임을 정확히 설명하려면 모두가 같은 자세에서 시작해 같은 말을 써야 합니다. 그 자세가 <b>해부학적 자세</b>입니다. 똑바로 서서 앞을 보고, 발을 모으고, 팔을 몸 옆에 두고 <b>손바닥이 앞을 향하게</b> 합니다.</p>
      <p>모든 방향 용어는 몸이 실제로 무엇을 하고 있든, 몸이 그 자세에 있다고 보고 한 부분이 다른 부분에 대해 어디에 있는지를 나타냅니다. 서로 반대인 쌍으로 이루어져 있습니다.</p>
      ${tbl(['term', 'means', 'example'], M.DIRS.map(d => [d.pair.join(' / '), d.is, d.ex]))}
      <p>근위와 원위는 팔다리에, 상과 하는 머리와 몸통에 씁니다. 몇 가지 쌍이 더 있습니다.</p>
      ${tbl(['term', 'means'], M.MORE_DIRS)}
      <p>이 단원에서는 몸이 움직이는 면과 관절마다의 움직임을 이름 붙이고, 이어서 뼈와 근육을 <b>지레</b>로 다룹니다. 근육이 뼈를 당기면 뼈가 관절을 중심으로 돕니다.</p>`,
    cam: { target: [ST.position, 4.8, 0], az: 28, el: 10, dist: 34 }, lit: 'dirs', look: {}, scene: 'position',
    fig: "해부학적 자세",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "면과 축", sub: "몸을 가르는 세 개의 단면, 그리고 움직임이 도는 선",
    body: `
      <p class="lede">서로 직각을 이루는 상상의 세 <b>면</b>이 몸을 가릅니다. 대부분의 움직임은 이 중 한 면에서 일어나며, 그 면에 직각인 <b>축</b>을 중심으로 돕니다.</p>
      ${tbl(['plane', "몸을 나누는 면:", 'axis', 'movements'], M.PLANES.map(p => [p.name, p.divides, p.axis, p.moves]))}
      <p>그림은 면을 하나씩 보여 줍니다. 팔을 앞으로 든 <b>시상</b>면에서는 어깨를 지나는 좌우 축을 중심으로 돕니다. 팔을 옆으로 든 <b>관상</b>면에서는 앞뒤 축을 중심으로 돕니다. 몸 전체가 도는 <b>수평</b>면에서는 수직 축을 중심으로 돕니다.</p>
      ${tbl(['plane', "스포츠에서의 예"], M.PLANES.map(p => [p.name, p.ex]))}
      <p>실제 스포츠 동작은 여러 면을 합치는 경우가 많습니다. 테니스 서브는 세 면을 모두 씁니다. 관절을 하나씩 분석하면 다루기 쉬워집니다.</p>`,
    cam: { target: [ST.planes, 4.8, 0], az: 36, el: 16, dist: 40 }, lit: 'axis', look: {}, scene: 'planes',
    fig: "면과 축",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "굽힘과 폄", sub: "시상면에서 굽히고 펴기",
    body: `
      <p class="lede"><b>굴곡</b>은 관절의 각도를 줄이고, <b>신전</b>은 해부학적 자세 쪽으로 각도를 늘립니다. 둘 다 시상면에서 일어납니다.</p>
      ${tbl(['term', 'means'], M.MOVES.filter(m => ["굽힘", "확장", "발등굽힘", "발바닥굽힘"].includes(m.name)).map(m => [m.name, m.is]))}
      <p>옆에서 본 그림은 관절 네 개를 차례로 보여 줍니다. 각도는 해부학적 자세에서부터의 전형적인 범위이며, 모든 사람이 도달하는 한계가 아닙니다.</p>
      ${tbl(['movement', 'joint', "전형적인 범위"], M.SAGITTAL.map(j => [j.name, j.joint, j.key === 'ankle' ? `저측 굴곡 ${-j.range[0]}°에서 배측 굴곡 ${j.range[1]}°` : `굴곡 0°에서 ${j.range[1]}°`]))}
      <p>어깨에서 굴곡은 팔을 앞으로 올리고, 무릎에서 굴곡은 발뒤꿈치를 엉덩이 쪽으로 가져옵니다. 발목에서는 용어가 달라집니다. 발등을 정강이 쪽으로 올리는 것이 <b>배측 굴곡</b>이고, 까치발로 설 때처럼 발끝을 펴는 것이 <b>저측 굴곡</b>입니다.</p>
      <p>킥은 이 쌍이 이어지는 것을 보여 줍니다. 다리를 뒤로 젖힐 때 무릎이 굴곡하고, 앞으로 휘두를 때 신전합니다.</p>`,
    cam: { target: [ST.flex, 4.8, 0], az: 0, el: 6, dist: 32 }, lit: 'flexbody', look: {}, scene: 'flex',
    fig: "굽힘과 폄",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "벌림, 회전, 휘돌림", sub: "정중선에서 멀어짐, 긴 축 둘레, 원뿔 모양",
    body: `
      <p class="lede">관상면에서의 움직임은 팔다리를 몸의 정중선에서 멀어지게 하거나 다시 가까워지게 합니다. 회전은 한 부분을 자신의 긴 축을 중심으로 돌립니다.</p>
      ${tbl(['term', 'means'], M.MOVES.filter(m => ["벌림", "모음", "회전", "휘돌림"].includes(m.name)).map(m => [m.name, m.is]))}
      <p>그림은 정면에서 본 모습입니다.</p>
      ${tbl(['movement', "전형적인 범위"], M.FRONTAL.map(j => [j.name, j.key === 'neckrot' ? `양쪽으로 각각 약 ${j.range[1]}°` : j.key === 'circum' ? "한 바퀴" : range(j.range)]))}
      <p>어깨의 <b>외전</b>은 팔 벌려 뛰기처럼 팔을 옆으로 들어 올리고, <b>내전</b>은 다시 내립니다. 머리의 회전은 수직 축을 중심으로 수평면에서 도는 것입니다. <b>휘돌림</b>은 새로운 방향이 아닙니다. 굴곡, 외전, 신전, 내전을 이어서 손이 원을 그리고 팔이 원뿔을 훑게 하는 것입니다. 어깨나 엉덩관절 같은 절구관절이나, 두 면에서 움직이는 관절이 있어야 합니다.</p>`,
    cam: { target: [ST.abduct, 5.2, 0], az: 18, el: 10, dist: 34 }, lit: 'abbody', look: {}, scene: 'abduct',
    fig: "벌림과 휘돌림",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "그 밖의 움직임 용어", sub: "아래팔, 발, 어깨 이음뼈",
    body: `
      <p class="lede">어떤 관절에는 그 관절만의 움직임이 있고, 그 움직임에는 고유한 이름이 있습니다.</p>
      ${tbl(['movement', 'means'], M.OTHER.map(o => [o.name, o.is]))}
      <p>그림에서는 아래팔이 도는 모습이 보이도록 팔꿈치를 90°로 굽혔습니다. 손바닥이 위를 향하면 아래팔이 <b>회외</b>된 것이고(수프를 받치는 손), 손바닥이 아래를 향하면 <b>회내</b>된 것입니다. 이때 요골이 척골 위를 가로질러 구르므로, 어깨가 아니라 팔꿈치와 손목에서 일어나는 회전입니다.</p>
      <p>발바닥이 안쪽으로 돌면 발이 <b>내번</b>하며, 발목 염좌 대부분의 바탕이 되는 움직임입니다. 바깥쪽으로 돌면 <b>외번</b>합니다. 어깨 이음뼈는 어깨를 으쓱할 때 <b>거상</b>되고, 내릴 때 <b>하강</b>합니다.</p>
      ${tbl(['term', 'means'], M.MORE_MOVES)}`,
    cam: { target: [ST.other, 4.8, 0], az: 24, el: 14, dist: 32 }, lit: 'otbody', look: {}, scene: 'other',
    fig: "엎침, 안쪽 번짐, 올림",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "동작 분석하기: 스쿼트", sub: "관절별로, 국면별로",
    body: `
      <p class="lede">움직임 분석은 관절마다, 국면마다 움직임, 그 면, 그리고 그것을 일으키는 근육의 이름을 붙입니다.</p>
      ${tbl(['joint', "내려갈 때", "올라올 때", 'plane', "주요 근육"], M.SQUAT.map(j => [j.joint, j.down, j.up, j.plane, j.agonist]))}
      <p>이 예시 스쿼트의 맨 아래 자세에서는 엉덩관절 굴곡이 ${M.SQ.hip}°, 무릎 굴곡이 ${M.SQ.knee}°, 배측 굴곡이 ${M.SQ.ankle}°입니다. 세 관절 모두 시상면에서 움직이므로, 그림처럼 옆에서 보면 움직임 전체가 보입니다.</p>
      <p>내려갈 때는 관절을 펼 근육이 부하를 받으며 늘어납니다. 내려가는 속도를 조절하는 <b>신장성</b> 수축입니다. 올라올 때는 같은 근육이 줄어듭니다. <b>단축성</b> 수축입니다. 굽히는 것은 중력이 하고, 신근은 두 국면 모두에서 일합니다.</p>
      <p>엉덩이가 뒤로 가는 동안 질량 중심이 발 위에 있도록 팔이 앞으로 나옵니다(어깨 굴곡).</p>`,
    cam: { target: [ST.squat, 4.6, 0], az: 0, el: 6, dist: 32 }, lit: 'joints', look: {}, scene: 'squat',
    fig: "스쿼트",
  },
  {
    kicker: "B.1.1 · IB SEHS HL", title: "인체 측정학과 인체 공학적 설계", sub: "사람을 재서 장비를 사람에게 맞추기",
    body: `
      <p class="lede"><b>인체 측정학</b>은 키, 팔다리 길이, 도달 거리, 둘레처럼 몸의 크기와 비율을 재는 것입니다. <b>인간공학</b>은 그 측정값으로 쓰는 사람에게 맞는 장비, 옷, 공간을 설계합니다.</p>
      <p>집단의 신체 치수는 보통 정규분포를 따르므로 <b>백분위</b>로 나타냅니다. 5번째 백분위는 사람의 5%가 그 값보다 작은 지점입니다. 평균 키가 ${M.STAT.mean} cm이고 표준편차가 ${M.STAT.sd} cm인 가상의 집단에서 보면 다음과 같습니다.</p>
      ${tbl(['percentile', ...M.PCTS.map(p => `${p}th`)], [['z', ...M.PCTS.map(p => f(M.Z[p], 3))], ["키(cm)", ...M.PCTS.map(p => f(M.statureAt(p), 1))]])}
      <div class="eq">${tex(String.raw`x = \mu + z\sigma = ${M.STAT.mean} + (${f(M.Z[95], 3)})(${M.STAT.sd}) = ${f(M.statureAt(95), 1)}\ \text{cm}`)}</div>
      <p>설계자는 보통 <b>5번째에서 95번째 백분위</b>, 곧 사용자의 90%에 맞추려 합니다. 출입구는 키 큰 사용자에게 맞추어(여유 공간), 조작 장치나 선반은 키 작은 사용자에게 맞추어(손이 닿는 거리) 크기를 정합니다. 하나의 크기로 모두를 맞출 수 없으면 자동차 좌석이나 로잉머신의 발판처럼 <b>조절 가능</b>하게 만듭니다.</p>
      <p>스포츠에서는 자전거 안장을 선수의 가랑이 길이로 정합니다. 흔한 경험칙 하나는 안장 윗면을 보텀 브래킷 중심에서 가랑이 길이 × ${M.SEAT.k}만큼 위에 두는 것입니다. 가랑이 길이가 ${M.SEAT.inseam} cm이면 ${M.SEAT.k} × ${M.SEAT.inseam} = ${f(M.SEAT_CM, 1)} cm입니다. 라켓 그립 크기, 신발골, 어린이용 장비(짧은 배트, 작은 공, 낮은 네트)도 인체 측정에 따른 선택입니다.</p>`,
    cam: { target: [ST.anthro - 1, 5.2, 0], az: 0, el: 6, dist: 64 }, lit: 'range', look: {}, scene: 'anthro',
    fig: "다섯 가지 키",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "지레의 세 종류", sub: "받침점, 하중, 힘이 놓이는 세 가지 순서",
    body: `
      <p class="lede"><b>지레</b>는 고정된 점, 곧 <b>받침점</b>을 중심으로 도는 단단한 막대입니다. 한 곳에 가한 <b>힘</b>이 다른 곳의 <b>하중</b>(저항)을 움직입니다. 몸에서는 뼈가 막대, 관절이 받침점이고 근육이 힘을 냅니다. 하중은 몸 부위의 무게와 그것이 들고 있는 것의 무게입니다.</p>
      <p>세 가지 중 가운데에 오는 것이 종류를 정합니다.</p>
      ${tbl(['class', 'arrangement', "몸 안에서", "몸 밖에서"], M.CLASSES.map(c => [c.name, c.order, c.body, c.other]))}
      <p>기억하는 방법: <b>${M.MNEMONIC}</b>.</p>
      <p>그림에서 각 지레가 차례로 받침점을 중심으로 흔들립니다. 빨간 화살표는 힘이고, 파란 화살표와 블록은 하중입니다. 몸의 지레는 대부분 3종 지레이며, 근육이 관절 가까이에 붙어 있습니다.</p>`,
    cam: { target: [ST.classes, 6.4, 0], az: 0, el: 4, dist: 52 }, lit: 'first', look: {}, scene: 'classes',
    fig: "세 종류",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "기계적 이득", sub: "힘팔을 짐팔로 나눈 값",
    body: `
      <p class="lede">각각의 힘은 지레를 <b>모멘트</b>로 돌립니다. 모멘트는 힘 × 받침점에서 그 힘까지의 수직 거리입니다. 이 거리가 힘의 <b>팔</b>이며, 힘에는 <b>힘의 팔</b>, 하중에는 <b>하중의 팔</b>이 있습니다. 두 모멘트가 같을 때 지레가 평형을 이룹니다.</p>
      <div class="eq">${tex(String.raw`\text{effort} \times \text{effort arm} = \text{load} \times \text{load arm}`)}</div>
      <p><b>기계적 이득</b>은 두 팔을 비교합니다.</p>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{\text{effort arm}}{\text{load arm}} = \frac{\text{load}}{\text{effort}}`)}</div>
      <p>그림에서는 받침점이 ${M.BEAM.len * M.BEAM.cm} cm 막대 위를 미끄러지고, 한쪽 끝에 ${M.BEAM.load} N의 하중이 걸려 있습니다.</p>
      ${tbl(["짐팔(cm)", "힘팔(cm)", 'MA', "힘(N)"], FX.map(x => [f(x * M.BEAM.cm), f((M.BEAM.len - x) * M.BEAM.cm), f(M.maAt(x), 2), f(M.effortAt(x), 1)]))}
      <p>MA가 1보다 크면 작은 힘으로 큰 하중을 움직이지만, 힘이 하중보다 더 멀리 움직여야 합니다. MA가 1보다 작으면 힘이 하중보다 커야 하지만, 하중이 힘이 작용하는 점보다 더 멀리, 더 빨리 움직입니다. <b>속도와 운동 범위</b>를 얻는 것입니다. 2종 지레는 항상 MA가 1보다 크고, 3종 지레는 항상 1보다 작으며, 1종 지레는 둘 다 가능합니다.</p>`,
    cam: { target: [ST.ma, 4.2, 0], az: 0, el: 8, dist: 46 }, lit: 'fulcrum', look: {}, scene: 'ma',
    fig: "움직이는 받침점",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "제1종: 고개 끄덕이기", sub: "환추 위에서 균형을 잡은 두개골",
    body: `
      <p class="lede">두개골은 첫 번째 목뼈인 고리뼈 위에서 <b>고리뒤통수관절</b>을 받침점으로 흔들립니다. 머리의 질량 중심은 이 관절 앞에 있으므로 머리의 무게(하중)가 얼굴을 아래로 숙이게 합니다. 목 신근이 두개골 뒤쪽을 아래로 당겨(힘) 머리를 받칩니다. 받침점이 가운데에 있으므로 1종 지레입니다.</p>
      <p>가상이지만 현실적인 크기를 쓰면, ${M.NECK.kg} kg의 머리의 무게는 관절 앞 ${M.NECK.load} cm에 작용하고, 신근은 관절 뒤 ${M.NECK.effort} cm에서 작용합니다.</p>
      <div class="eq">${tex(String.raw`W = mg = ${M.NECK.kg} \times ${M.G} = ${f(M.NECK_W, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`E \times ${M.NECK.effort} = ${f(M.NECK_W, 1)} \times ${M.NECK.load} \;\Rightarrow\; E = ${f(M.NECK_E, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${M.NECK.effort}}{${M.NECK.load}} = ${f(M.NECK_MA)}`)}</div>
      <p>팔꿈치를 펴는 삼두근도 1종 지레입니다. 팔꿈치 관절이 척골 팔꿈치머리에 붙은 삼두근의 부착점과 손에 든 하중 사이에 있습니다. 힘의 팔이 짧으므로 MA는 1보다 작습니다.</p>`,
    cam: { target: [ST.neck, 2.6, 0], az: 0, el: 6, dist: 44 }, lit: 'extensors', look: {}, scene: 'neck',
    fig: "목 위의 머리",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "제2종: 까치발 들기", sub: "발볼을 축으로 도는 발",
    body: `
      <p class="lede">종아리 들어올리기에서 발은 <b>발볼</b>(받침점)을 축으로 돕니다. 체중이 발목을 통해 아래로 작용하고(하중), 비복근과 가자미근이 아킬레스건을 통해 발뒤꿈치를 위로 당깁니다(힘). 하중이 가운데에 있으므로 2종 지레입니다.</p>
      <p>한 발로 선 가상의 ${M.CALF.kg} kg 선수에서, 발목은 발볼에서 ${M.CALF.load} cm, 아킬레스건 부착부는 발볼에서 ${M.CALF.effort} cm 뒤에 있다고 합시다.</p>
      <div class="eq">${tex(String.raw`W = ${M.CALF.kg} \times ${M.G} = ${f(M.CALF_W)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`E \times ${M.CALF.effort} = ${f(M.CALF_W)} \times ${M.CALF.load} \;\Rightarrow\; E = ${f(M.CALF_E, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${M.CALF.effort}}{${M.CALF.load}} = ${f(M.CALF_MA, 2)}`)}</div>
      <p>힘의 팔이 항상 하중의 팔보다 길어서 MA가 1보다 크므로, 종아리 근육은 자신이 당기는 힘보다 큰 하중을 듭니다. 그 대가는 거리입니다. 발뒤꿈치가 발목보다 더 멀리 올라가야 합니다.</p>
      <p>이것은 단순화한 교과서 모형입니다. 생체역학자는 같은 동작을 발목을 받침점으로 해서도 분석하지만, 보통 가르치는 방식은 2종 지레로 봅니다.</p>`,
    cam: { target: [ST.calf, 3.2, 0], az: 0, el: 8, dist: 40 }, lit: 'calfmuscle', look: {}, scene: 'calf',
    fig: "종아리 올리기",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "제3종: 바이셉스 컬", sub: "속력과 범위를 위해 큰 힘을 씁니다",
    body: `
      <p class="lede">팔꿈치가 받침점이고, 이두근이 그 바로 아래의 요골을 당기며(힘), 손에 든 무게가 하중입니다. 힘이 가운데에 있으므로 3종 지레이며, 몸에서 가장 흔한 종류입니다.</p>
      <p>가상의 크기로, ${M.CURL.kg} kg 덤벨을 팔꿈치에서 ${M.CURL.load} cm 떨어진 곳에 들고, 이두근이 팔꿈치에서 ${M.CURL.effort} cm에 붙어 있으며, 아래팔이 수평일 때를 봅시다.</p>
      <div class="eq">${tex(String.raw`W = ${M.CURL.kg} \times ${M.G} = ${f(M.CURL_W, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`E \times ${M.CURL.effort} = ${f(M.CURL_W, 1)} \times ${M.CURL.load} \;\Rightarrow\; E = ${f(M.CURL_E)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${M.CURL.effort}}{${M.CURL.load}} = ${f(M.CURL_MA, 3)}`)}</div>
      <p>이두근은 덤벨 무게의 ${f(M.CURL_E / M.CURL_W, 2)}배로 당깁니다(아래팔 자체의 무게는 무시). 이득은 그림의 두 호에 있습니다. 팔꿈치가 ${M.CURL_ANG[0]}°에서 ${M.CURL_ANG[1]}°로 굽혀지는 동안 손은 같은 시간에 부착점보다 ${f(M.CURL_SPEED, 2)}배 멀리 움직이므로, ${f(M.CURL_SPEED, 2)}배 빠르게 움직입니다. 근육이 조금 줄어든 것이 손의 길고 빠른 휘두름이 됩니다. 던지기나 라켓 스윙에 필요한 것입니다.</p>
      <p>팔은 수직 거리이므로 관절 각도에 따라 달라집니다. 이 수치는 아래팔이 수평이고 이두근이 수직으로 당길 때의 값입니다.</p>`,
    cam: { target: [ST.curl, 7, 0], az: 0, el: 6, dist: 58 }, lit: 'biceps', look: {}, scene: 'curl',
    fig: "바이셉스 컬",
  },
];

const pct = p => ({ text: `가상의 키 분포에서 ${p}번째 백분위.`, facts: () => [['stature', `${f(M.statureAt(p), 1)} cm`], ['z', f(M.Z[p], 3)]] });
export const PLATES = {
  posbody: { text: "해부학적 자세: 모든 방향 용어와 움직임 용어의 기준 자세.", facts: () => [['palms', 'forward'], ['feet', "함께, 앞을 보고"]] },
  dirs: { text: "해부학적 자세에서 읽는 방향 용어의 쌍.", facts: () => M.DIRS.map(d => [d.pair.join(' / '), d.is]) },
  plbody: { text: "한 번에 한 면에서 움직이는 몸.", facts: () => M.PLANES.map(p => [p.name, p.ex]) },
  sagittal: { text: "시상면은 몸을 좌우로 나눕니다.", facts: () => [['axis', M.PLANES[0].axis], ['movements', M.PLANES[0].moves]] },
  frontal: { text: "관상면은 몸을 앞뒤로 나눕니다.", facts: () => [['axis', M.PLANES[1].axis], ['movements', M.PLANES[1].moves]] },
  transverse: { text: "수평면은 몸을 위아래로 나눕니다.", facts: () => [['axis', M.PLANES[2].axis], ['movements', M.PLANES[2].moves]] },
  axis: { text: "움직임이 도는 축: 그 면에 직각입니다.", facts: () => M.PLANES.map(p => [p.name, p.axis]) },
  flexbody: { text: "옆에서 본 굴곡과 신전.", facts: s => { const t = M.flexAt(s); return [['joint', t.j.joint], ['movement', t.verb], ['angle', `${Math.round(Math.abs(t.ang))}°`]]; } },
  abbody: { text: "정면에서 본 외전, 내전, 회전, 휘돌림.", facts: s => { const t = M.abductAt(s); return [['movement', t.j.name], ['now', t.verb]]; } },
  cone: { text: "휘돌림에서는 손이 원을 그리고 팔이 원뿔을 훑습니다.", facts: () => [['combines', "굴곡, 외전, 신전, 내전"]] },
  otbody: { text: "저마다 이름이 있는 움직임.", facts: s => { const t = M.otherAt(s); return [['movement', t.j.name], ['now', t.verb]]; } },
  sqbody: { text: "옆에서 본 스쿼트(예시 각도).", facts: s => { const t = M.squatAt(s); return [['phase', t.down ? "내려감(편심성)" : "올라감(구심성)"]]; } },
  joints: { text: "엉덩관절, 무릎, 발목: 세 관절 모두 시상면에서 움직입니다.", facts: s => { const t = M.squatAt(s); return [["엉덩 관절 굽힘", `${Math.round(t.hip)}°`], ["무릎 관절 굽힘", `${Math.round(t.knee)}°`], ['dorsiflexion', `${Math.round(t.ankle)}°`]]; } },
  p5: pct(5), p25: pct(25), p50: pct(50), p75: pct(75), p95: pct(95),
  range: { text: "일반적인 설계 범위: 5번째에서 95번째 백분위.", facts: () => [['from', `${f(M.statureAt(5), 1)} cm`], ['to', `${f(M.statureAt(95), 1)} cm`], ['fits', "사용자의 90%"]] },
  ruler: { text: "키(cm).", facts: () => [['mean', `${M.STAT.mean} cm`], ["표준편차", `${M.STAT.sd} cm`]] },
  first: { text: `1종: ${M.CLASSES[0].order}.`, facts: () => [["몸 안에서", M.CLASSES[0].body], ['MA', "1보다 큼 또는 작음"]] },
  second: { text: `2종: ${M.CLASSES[1].order}.`, facts: () => [["몸 안에서", M.CLASSES[1].body], ['MA', "항상 1보다 큼"]] },
  third: { text: `3종: ${M.CLASSES[2].order}.`, facts: () => [["몸 안에서", M.CLASSES[2].body], ['MA', "항상 1보다 작음"]] },
  beam: { text: `한쪽 끝에 ${M.BEAM.load} N의 하중이 걸린 ${M.BEAM.len * M.BEAM.cm} cm 지레.`, facts: () => [['load', `${M.BEAM.load} N`]] },
  fulcrum: { text: "막대를 따라 움직이는 받침점.", facts: s => { const x = M.fulcrumAt(M.U(s, 'ma')); return [["하중의 팔", `${f(x * M.BEAM.cm)} cm`], ['MA', f(M.maAt(x), 2)]]; } },
  forces: { text: "짐과 균형을 이루는 데 필요한 힘.", facts: s => { const x = M.fulcrumAt(M.U(s, 'ma')); return [['load', `${M.BEAM.load} N`], ['effort', `${f(M.effortAt(x), 1)} N`]]; } },
  arms: { text: "힘의 팔(빨강)과 하중의 팔(파랑): 각각 받침점에서 잰 길이.", facts: s => { const x = M.fulcrumAt(M.U(s, 'ma')); return [["힘의 팔", `${f((M.BEAM.len - x) * M.BEAM.cm)} cm`], ["하중의 팔", `${f(x * M.BEAM.cm)} cm`]]; } },
  skull: { text: "머리: 그 무게가 하중입니다(가상).", facts: () => [['mass', `${M.NECK.kg} kg`], ['weight', `${f(M.NECK_W, 1)} N`]] },
  cervical: { text: "두개골과 고리뼈 사이의 고리뒤통수관절: 받침점.", facts: () => [['class', 'first']] },
  extensors: { text: "목 폄근이 힘을 냅니다.", facts: () => [['effort', `${f(M.NECK_E, 1)} N`], ["힘의 팔", `${M.NECK.effort} cm`]] },
  neckforces: { text: "머리에 작용하는 힘과 짐.", facts: () => [['effort', `${f(M.NECK_E, 1)} N`], ['load', `${f(M.NECK_W, 1)} N`]] },
  neckarms: { text: "머리의 지레 팔.", facts: () => [["힘의 팔", `${M.NECK.effort} cm`], ["하중의 팔", `${M.NECK.load} cm`], ['MA', f(M.NECK_MA)]] },
  calffoot: { text: "발도 지레: 발볼을 축으로 돕니다.", facts: () => [["하중의 팔", `${M.CALF.load} cm`], ['class', 'second']] },
  calfmuscle: { text: "비복근과 가자미근이 아킬레스건을 통해 당깁니다.", facts: () => [['effort', `${f(M.CALF_E, 1)} N`], ["힘의 팔", `${M.CALF.effort} cm`]] },
  calfforces: { text: "한 발 종아리 들어올리기의 힘과 하중(가상).", facts: () => [['effort', `${f(M.CALF_E, 1)} N`], ['load', `${f(M.CALF_W)} N`]] },
  calfarms: { text: "발의 지레 팔.", facts: () => [["힘의 팔", `${M.CALF.effort} cm`], ["하중의 팔", `${M.CALF.load} cm`], ['MA', f(M.CALF_MA, 2)]] },
  upperarm: { text: "위팔과 팔꿈치: 받침점.", facts: s => [["팔꿈치 각도", `${Math.round(M.curlAt(M.U(s, 'curl')))}°`]] },
  forearm: { text: "아래팔: 지레.", facts: () => [["하중의 팔", `${M.CURL.load} cm`]] },
  dumbbell: { text: "덤벨: 짐(가정).", facts: () => [['mass', `${M.CURL.kg} kg`], ['weight', `${f(M.CURL_W, 1)} N`]] },
  biceps: { text: "위팔두갈래근: 힘이며, 팔꿈치 가까이에 붙습니다.", facts: () => [["힘의 팔", `${M.CURL.effort} cm`], ['effort', `${f(M.CURL_E)} N`]] },
  curlforces: { text: "아래팔이 수평일 때의 힘과 짐.", facts: () => [['effort', `${f(M.CURL_E)} N`], ['load', `${f(M.CURL_W, 1)} N`], ['MA', f(M.CURL_MA, 3)]] },
  paths: { text: "손과 이두근 부착점이 그리는 호.", facts: () => [["손 ÷ 부착점", `${f(M.CURL_SPEED, 2)} ×`]] },
};
