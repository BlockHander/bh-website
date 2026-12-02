// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const lvl = s => M.LEVELS[M.cycle(s, 'levels', M.LEVELS.length).k];
const term = s => M.TERMS[M.cycle(s, 'terms', M.TERMS.length).k];
const cav = k => M.CAVITIES.find(c => c.key === k);
const tis = k => M.TISSUES.find(t => t.key === k);
const sys = s => M.SYSTEMS[M.cycle(s, 'systems', M.SYSTEMS.length).k];
const tempU = s => M.U(s, 'negative');

export const PAGES = [
  {
    kicker: "1장", title: "몸의 구성", sub: "구조 수준, 해부학 용어, 항상성",
    body: `
      <p class="lede">해부학은 몸의 구조, 즉 무엇이 어디에 있는지를 다룹니다. 생리학은 몸의 기능, 즉 각 부분이 어떻게 작동하는지를 다룹니다. 두 분야는 함께 갑니다. 어떤 부분의 생김새가 그 부분이 할 수 있는 일을 설명해 주기 때문입니다.</p>
      <p>몸은 여러 수준으로 이루어져 있고, 각 수준은 바로 앞 수준으로 만들어집니다. 그림은 심장을 예로 들어 수준을 하나씩 올라갑니다.</p>
      <ul>
        <li><b>화학적 수준</b>: 원자와 원자가 만드는 분자(물, 단백질).</li>
        <li><b>세포 수준</b>: 살아 있는 가장 작은 단위인 세포. 여기서는 심장 근육 세포입니다.</li>
        <li><b>조직 수준</b>: 비슷한 세포들이 모여 한 가지 일을 함께 하는 것: 심장 근육 조직.</li>
        <li><b>기관 수준</b>: 둘 이상의 조직이 모여 하나의 일을 하는 구조: 심장.</li>
        <li><b>기관계 수준</b>: 기관들이 함께 일하는 것: 심장과 혈관으로 이루어진 순환계.</li>
        <li><b>개체 수준</b>: 사람 전체. ${M.SYSTEMS.length}개의 기관계가 모두 동시에 일합니다.</li>
      </ul>
      <p>이 단원은 나머지 내용의 바탕을 마련합니다. 해부학자가 위치를 말할 때 쓰는 용어, 몸을 나누는 부위와 체강, 4가지 조직, 그리고 모든 계통이 유지하려고 애쓰는 안정된 몸속 상태인 <b>항상성</b>을 배웁니다.</p>`,
    cam: { target: [ST.levels + 1.5, 2.4, 0], az: -6, el: 14, dist: 66 }, lit: 'organ', look: {}, scene: 'levels',
    fig: "구조 수준",
  },
  {
    kicker: '1.1', title: "해부학적 자세와 방향 용어", sub: "위, 앞, 안쪽, 몸쪽, 얕은쪽과 그 반대말",
    body: `
      <p class="lede">“위”와 “앞”은 사람이 눕거나 돌아서면 달라집니다. 해부학은 모든 몸을 하나의 정해진 자세로 서 있는 것처럼 설명해서 이 문제를 피합니다.</p>
      <p><b>해부학적 자세</b>에서 몸은 똑바로 서서 앞을 보고, 발을 모으고, 팔을 몸 옆에 두고, 손바닥을 앞으로 향합니다. “오른쪽”과 “왼쪽”은 언제나 보는 사람이 아니라 그 사람 자신의 기준입니다. 그림에서 그 사람의 오른쪽은 여러분의 왼쪽에 있습니다.</p>
      ${tbl(['term', 'opposite', 'means', 'example'], M.TERMS.map(t => [t.a, t.b, t.say, t.ex]))}
      <p><b>몸쪽(근위)</b>과 <b>먼쪽(원위)</b>은 팔다리에 쓰입니다(콩팥 세뇨관의 부분처럼 일부 관에도 씁니다). 어깨는 팔꿈치보다 몸쪽에 있고, 손가락은 손목보다 먼쪽에 있습니다. 사람에서 <b>앞쪽</b>은 <b>배쪽</b>(배가 있는 쪽)과 같은 뜻이고, <b>뒤쪽</b>은 <b>등쪽</b>과 같은 뜻입니다.</p>
      <p>이 용어들은 두 구조를 비교하므로 문장에 둘 다 있어야 합니다. “무릎은 엉덩관절보다 먼쪽에 있다”는 완전한 문장이지만 “무릎은 먼쪽에 있다”는 그렇지 않습니다.</p>`,
    cam: { target: [ST.terms, 5.2, 0], az: -32, el: 8, dist: 30 }, lit: 'pair', look: {}, scene: 'terms',
    fig: "방향 용어",
  },
  {
    kicker: '1.2', title: "면과 단면", sub: "시상면, 관상면, 수평면",
    body: `
      <p class="lede">몸속을 보려고 해부학자와 스캐너는 평면이라는 평평한 면을 따라 몸을 자릅니다. 실제로 자르기도 하고 영상에서 자르기도 합니다. 면을 따라 자른 모습이 단면입니다.</p>
      ${tbl(['plane', "몸을 나누는 면:"], M.PLANES.map(p => [p.name, p.cuts]))}
      <ul>
        <li><b>시상면</b>은 앞에서 뒤로 세로로 지나갑니다. <b>정중시상면</b>(정중면)은 몸의 한가운데를 지나고, 그 밖의 시상면은 곁시상면입니다.</li>
        <li><b>관상면</b>(이마면)은 옆에서 옆으로 세로로 지나갑니다.</li>
        <li><b>수평면</b>(가로면)은 가로로 지나갑니다. 배를 CT나 MRI로 찍은 “절편”은 대개 수평 단면입니다.</li>
      </ul>
      <p>그림은 각 면을 차례로 몸에 통과시킵니다. 같은 기관도 단면마다 다르게 보이므로, 영상의학과 의사는 영상이 어느 면인지 언제나 말합니다.</p>`,
    cam: { target: [ST.planes, 5.0, 0], az: -38, el: 16, dist: 30 }, lit: 'plane', look: {}, scene: 'planes',
    fig: "3가지 단면",
  },
  {
    kicker: '1.3', title: "체강과 부위", sub: "등쪽 체강과 배쪽 체강, 사분면과 구역",
    body: `
      <p class="lede">기관은 체강이라는 닫힌 공간 안에 있습니다. 체강은 기관을 보호하고, 폐나 위처럼 기관이 움직이고 크기를 바꿀 수 있게 해 줍니다.</p>
      <ul>
        <li><b>등쪽 체강</b>(파란색)은 뒤쪽에 있습니다. 머리뼈 안의 <b>머리뼈안</b>(두개강)에는 뇌가 들어 있고, 척추뼈 안의 <b>척추관</b>에는 척수가 들어 있습니다. 둘 다 뇌척수막으로 싸여 있습니다.</li>
        <li><b>배쪽 체강</b>(빨간색)은 앞쪽에 있고 훨씬 큽니다. <b>가로막</b>이 이를 나눕니다. 위쪽은 <b>가슴안</b>(폐는 가슴막강에, 심장은 가운데 부분인 가운데세로칸의 심장막강에 있음)이고, 아래쪽은 <b>배골반안</b>입니다. 배골반안은 <b>배안</b>(위, 창자, 간, 지라)이 <b>골반안</b>(방광, 곧창자, 생식 기관) 위에 놓인 구조입니다.</li>
      </ul>
      <p>얇고 두 겹으로 된 <b>장막</b>이 배쪽 체강을 안쪽에서 덮고 기관을 감쌉니다. 폐 둘레에는 가슴막, 심장 둘레에는 심장막, 배 속에는 배막이 있습니다. 두 겹 사이의 액체 덕분에 기관이 마찰 없이 미끄러집니다.</p>
      <p>통증이나 기관의 위치를 나타내려고, 임상에서는 배를 ${M.QUADRANTS.length}개의 <b>사분면</b>(${M.QUADRANTS.join(', ')})으로 나누거나, 더 세밀하게는 3×3 격자의 ${M.REGIONS}개 <b>구역</b>으로 나눕니다. 맹장염 통증은 전형적으로 오른쪽 아래 사분면에 자리 잡습니다.</p>`,
    cam: { target: [ST.cavities, 5.6, 0], az: -62, el: 8, dist: 26 }, lit: 'thoracic', look: {}, scene: 'cavities',
    fig: "등쪽 체강과 배쪽 체강",
  },
  {
    kicker: '1.4', title: "4가지 조직", sub: "상피조직, 결합조직, 근육조직, 신경조직",
    body: `
      <p class="lede">몸의 모든 기관은 4가지 조직만으로 만들어집니다. 조직의 양과 배열이 기관마다 다를 뿐입니다.</p>
      ${tbl(['tissue', 'does', 'examples'], M.TISSUES.map(t => [t.name, t.does, t.ex]))}
      <ul>
        <li><b>상피조직</b>은 세포가 사이에 거의 아무것도 없이 가장자리를 맞대고 층을 이루며 <b>기저막</b> 위에 놓여 있습니다. 자체 혈관이 없습니다. 상피는 층 수(단층: 한 층, 중층: 여러 층)와 세포 모양(편평: 납작함, 입방, 원주: 길쭉함)으로 이름을 붙입니다.</li>
        <li><b>결합조직</b>은 정반대입니다. 몇 개의 세포가 많은 <b>세포바깥 기질</b> 속에 흩어져 있고, 기질은 바탕질 속의 단백질 섬유(콜라젠, 탄성, 그물 섬유)로 이루어집니다. 기질이 조직의 성질을 정합니다. 뼈에서는 단단하고, 연골에서는 고무처럼 탄력 있고, 혈액에서는 액체입니다.</li>
        <li><b>근육조직</b>은 짧아지는 세포로 이루어집니다. 골격근은 의지에 따라 뼈를 움직이고, 심장근은 심장을 뛰게 하며, 민무늬근은 속이 빈 기관과 혈관을 조입니다.</li>
        <li><b>신경조직</b>은 전기 신호를 전달하는 뉴런과 이를 지지하는 신경아교세포로 이루어집니다.</li>
      </ul>
      <p>위는 4가지 조직을 모두 보여 줍니다. 안쪽을 덮는 상피, 위를 붙들어 주는 결합조직, 위를 휘젓는 민무늬근, 위를 조절하는 신경입니다.</p>`,
    cam: { target: [ST.tissues + 1.5, 1.2, 0], az: -8, el: 24, dist: 58 }, lit: 'epi', look: {}, scene: 'tissues',
    fig: "4가지 조직의 종류",
  },
  {
    kicker: '1.5', title: "항상성과 음성 되먹임", sub: "설정점, 수용기, 조절 중추, 효과기",
    body: `
      <p class="lede">바깥에서는 기온이 오르내리고, 식사를 했다가 거르기도 하고, 달리다가 가만히 앉기도 합니다. 몸속에서는 체온, 혈당, 혈압, 혈액의 pH가 좁은 범위 안에 머뭅니다. 이를 유지하는 것이 <b>항상성</b>입니다.</p>
      <p>대부분은 <b>음성 되먹임</b>으로 이루어집니다. 어떤 변수가 변하면, 그 변수를 반대 방향으로 되돌리는 반응이 일어납니다. 모든 회로는 같은 부분으로 이루어집니다.</p>
      <ul>
        <li><b>자극</b>: 조절되는 변수의 변화.</li>
        <li>이를 감지하는 <b>수용기</b>(감지기).</li>
        <li>이를 <b>설정점</b>과 비교하여 반응을 결정하는 <b>조절 중추</b>. 체온에서는 시상하부이며, 설정점은 ${M.SET} °C 근처입니다.</li>
        <li>반응을 수행하는 근육이나 분비샘인 <b>효과기</b>.</li>
      </ul>
      <p>그림은 예시로 한 시간을 보여 줍니다. 운동하면 몸이 ${M.TEMP.hot.toFixed(1)} °C 위로 올라갑니다. 땀샘이 땀을 분비하고 피부 혈관이 확장되어 열을 잃고, 체온이 다시 내려갑니다. 나중에 추위가 체온을 ${M.TEMP.cold.toFixed(1)} °C 아래로 끌어내리면 골격근이 떨리고 피부 혈관이 수축하여 열을 가둡니다. 어느 쪽이든 반응은 변화에 <i>반대로</i> 작용합니다.</p>
      <p>교정은 변화가 생긴 뒤에야 시작되므로, 조절되는 변수는 설정점에 정확히 머무르지 않습니다. 설정점 둘레의 작은 범위에서 흔들리며, 이것이 검사 결과지에 적힌 정상 범위입니다.</p>`,
    cam: { target: [ST.negative, 4.4, 0], az: -6, el: 8, dist: 52 }, lit: 'loop', look: {}, scene: 'negative',
    fig: "설정점에 유지되는 체온",
  },
  {
    kicker: '1.5', title: "양성 피드백", sub: "변화를 키우는 반응, 어떤 사건이 끝낼 때까지",
    body: `
      <p class="lede"><b>양성 되먹임</b>에서는 반응이 변수를 같은 방향으로 더 밀어붙입니다. 계속되면 위험하므로, 몸은 빨리 끝나야 하는 일에만 이를 쓰고, 회로 바깥의 무언가가 이를 끝냅니다.</p>
      <p>분만이 대표적인 예이며, 그림이 이를 보여 줍니다.</p>
      <ol>
        <li>아기의 머리가 자궁목을 눌러 늘입니다.</li>
        <li>늘어남 수용기가 시상하부로 신호를 보냅니다.</li>
        <li>뇌하수체 후엽이 <b>옥시토신</b>(파란색)을 혈액으로 내보냅니다.</li>
        <li>옥시토신은 자궁을 더 세게 수축시키고, 그러면 머리가 자궁목을 더욱 세게 밀게 됩니다.</li>
      </ol>
      <p>그림에서 각 수축은 바로 앞 수축의 ${M.LABOR.grow}배로 세집니다. 회로는 출산과 함께 끝납니다. 늘어나는 자극이 사라지면 신호도 사라집니다.</p>
      <p>혈액 응고도 또 하나의 예입니다. 찢어진 혈관에 붙은 혈소판이 더 많은 혈소판을 불러 모으는 물질을 내놓고, 마개가 틈을 막을 때까지 이어집니다. 시험에서는 반응이 변화를 줄이는지(음성), 더하는지(양성)를 따져 보세요.</p>`,
    cam: { target: [ST.positive, 4.6, 0], az: -6, el: 8, dist: 52 }, lit: 'ploop', look: {}, scene: 'positive',
    fig: "스스로 커지는 수축",
  },
  {
    kicker: '1.6', title: "기관계", sub: "11개의 계통, 하나의 개체",
    body: `
      <p class="lede">이 책의 나머지 부분은 몸을 계통별로 다룹니다. 공부하려고 나누었을 뿐, 어느 계통도 혼자 일하지 않습니다.</p>
      ${tbl(['system', "주요 기관", "주요 기능"], M.SYSTEMS.map(x => [x.name, x.organs, x.does]))}
      <p>숨 한 번을 생각해 보세요. 호흡계가 산소를 들이고, 순환계가 그것을 근육으로 나르고, 근육이 그것을 써서 골격계의 뼈를 움직입니다. 그 움직임을 명령한 것은 신경계이고, 노폐물은 비뇨계와 호흡계가 내보냅니다. 모든 항상성 회로가 이렇게 여러 계통에 걸쳐 있습니다.</p>
      <p>몸의 조절은 두 계통이 맡습니다. 전기 신호로 빠르고 정확하게 조절하는 <b>신경계</b>와, 혈액 속 호르몬으로 더 느리고 넓게 조절하는 <b>내분비계</b>입니다.</p>`,
    cam: { target: [ST.systems, 4.6, 0], az: -6, el: 8, dist: 38 }, lit: 'osys', look: {}, scene: 'systems',
    fig: "11개의 기관계",
  },
];

const level = k => ({ text: `${M.LEVELS.find(l => l.key === k).name} 수준: ${M.LEVELS.find(l => l.key === k).ex}.`, facts: s => [["지금 표시 중", lvl(s).name]] });
const cavity = k => ({ text: `${cav(k).name.toLowerCase()}, ${cav(k).side} 체강의 일부.`, facts: () => [['holds', cav(k).holds]] });
const tissue = k => ({ text: `${tis(k).name} 조직: ${tis(k).does}.`, facts: () => [['examples', tis(k).ex]] });
export const PLATES = {
  chem: level('chem'), cell: level('cell'), tissue: level('tissue'), organ: level('organ'), system: level('system'), organism: level('organism'),
  person: { text: "해부학적 자세의 몸: 똑바로 서서 앞을 보고, 팔은 몸 옆에, 손바닥은 앞을 향합니다. 오른쪽과 왼쪽은 그 사람 자신의 기준입니다.", facts: () => [["용도", "모든 방향 용어"]] },
  pair: { text: "서로 반대인 방향 용어 한 쌍.", facts: s => [['red', term(s).a], ['blue', term(s).b], ['example', term(s).ex]] },
  personP: { text: "한 번에 한 면씩 잘린 몸.", facts: () => [['planes', M.PLANES.length]] },
  plane: { text: "하나의 단면.", facts: s => { const p = M.PLANES[M.cycle(s, 'planes', 3).k]; return [['plane', p.name], ["나뉘는 대상:", p.cuts]]; } },
  shell: { text: "투명하게 그린 몸벽. 등쪽 체강은 파란색, 배쪽 체강은 빨간색.", facts: () => [["배쪽 체강을 나누는 것", "가로막"]] },
  cranial: cavity('cranial'), vertebral: cavity('vertebral'), thoracic: cavity('thoracic'), abdominal: cavity('abdominal'), pelvic: cavity('pelvic'),
  diaphragm: { text: "가로막: 가슴안과 배골반안 사이에 있는 골격근의 둥근 지붕이며, 호흡의 주된 근육입니다.", facts: () => [['above', "가슴안"], ['below', "배골반안"]] },
  epi: tissue('epi'), conn: tissue('conn'), mus: tissue('mus'), nerv: tissue('nerv'),
  temp: { text: "한 시간 동안의 체온(예시 그래프): 운동으로 올라가고 추위로 내려가며, 매번 다시 돌아옵니다.", facts: s => [['now', `${M.tempAt(tempU(s)).toFixed(1)} °C`], ['effectors', M.effectorAt(tempU(s))]] },
  setpoint: { text: "시상하부가 비교하는 설정점.", facts: () => [['temperature', `약 ${M.SET} °C`]] },
  loop: { text: "음성 되먹임 회로: 반응이 자극에 반대로 작용합니다.", facts: () => M.LOOP.map((n, i) => [n.toLowerCase(), M.LOOP_SAY[i]]) },
  contraction: { text: "분만 중 각 수축의 세기(예시): 출산 때까지 수축마다 앞의 것보다 강해집니다.", facts: s => [['now', M.laborStep(M.U(s, 'positive'))]] },
  ploop: { text: "양성 되먹임 회로: 반응이 자극을 키웁니다.", facts: () => [["끝나는 때:", "아기가 태어날 때"]] },
  oxytocin: { text: "옥시토신: 시상하부에서 만들어져 뇌하수체 후엽에서 분비되며, 자궁을 수축시킵니다.", facts: () => [['effect', "더 강한 수축"]] },
  personS: { text: "개체 전체: 모든 계통이 함께 일합니다.", facts: () => [['systems', M.SYSTEMS.length]] },
  osys: { text: "한 번에 하나의 기관계.", facts: s => [['system', sys(s).name], ['organs', sys(s).organs], ['does', sys(s).does]] },
};
