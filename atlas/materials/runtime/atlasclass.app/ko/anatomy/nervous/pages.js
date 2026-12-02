// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const mv = v => `${v < 0 ? '−' : '+'}${Math.abs(v)} mV`;
const pt = k => M.PARTS.find(p => p.key === k);
const rg = k => M.REGIONS.find(r => r.key === k);
const region = s => M.REGIONS[M.cycle(s, 'brain', M.REGIONS.length).k];

export const PAGES = [
  {
    kicker: "4장", title: "신경계와 감각", sub: "뉴런, 신호, 뇌와 척수, 반사, 자율 신경계, 눈",
    body: `
      <p class="lede">신경계는 몸의 빠른 제어 시스템입니다. 변화를 감지하고, 그 뜻을 판단하고, 반응을 명령합니다. 이 모든 일이 종종 1초도 안 되는 시간에 일어납니다.</p>
      <p>신경계는 두 부분으로 이루어져 있으며, 그림에서 색으로 구분됩니다.</p>
      <ul>
        <li><b>중추 신경계(CNS)</b>(빨강): 뇌와 척수입니다. 정보를 통합합니다. 정보를 받아들이고, 이미 아는 것과 비교하고, 무엇을 할지 결정합니다.</li>
        <li><b>말초 신경계(PNS)</b>(파랑): CNS 밖의 모든 신경이며, 뇌에서 나오는 뇌신경 ${M.NERVES.cranial}쌍과 척수에서 나오는 척수 신경 ${M.NERVES.spinal}쌍이 있습니다.</li>
      </ul>
      <p>PNS에서 신호는 두 방향으로 흐릅니다. <b>구심성</b>(감각) 신호는 수용기에서 CNS <i>안으로</i> 들어가고, <b>원심성</b>(운동) 신호는 CNS에서 효과기인 근육과 샘으로 <i>나갑니다</i>. 원심성은 다시 나뉩니다. <b>체성</b> 신경계는 골격근을 조절하고(수의적), <b>자율</b> 신경계는 심장근, 민무늬근, 샘을 조절합니다(불수의적).</p>
      <p>뇌에는 약 ${M.NEURONS}십억 개의 뉴런이 있습니다. 이 단원은 뉴런 하나의 신호가 전체 시스템으로 이어지는 과정을 따라갑니다. 뉴런이 어떻게 발화하고 소통하는지, 뇌와 척수가 어떻게 구성되어 있는지, 반사가 어떻게 일어나는지, 자율 신경계, 그리고 특수 감각의 예로 눈을 다룹니다.</p>`,
    cam: { target: [ST.divisions, 4.6, 0], az: -14, el: 8, dist: 30 }, lit: 'cns', look: {}, scene: 'divisions',
    fig: "중추와 말초",
  },
  {
    kicker: '4.1', title: "뉴런과 신경교", sub: "뉴런의 각 부분, 지지 세포",
    body: `
      <p class="lede">신경 조직에는 두 종류의 세포가 있습니다. 신호를 전달하는 <b>뉴런</b>과, 뉴런을 지지하고 보호하고 절연하는 <b>신경교 세포</b>(neuroglia)입니다.</p>
      ${tbl(['part', 'does'], M.PARTS.map(p => [p.name, p.does]))}
      <p>신호는 언제나 한 방향으로 흐릅니다. 가지돌기와 세포체로 들어와서 축삭을 따라 말단으로 나갑니다. 축삭을 수초가 덮고 있는 곳에서는 신호가 수초의 틈(<b>랑비에 결절</b>)에서 다음 틈으로 건너뜁니다. 그림에서 보이는 이 <b>도약 전도</b>는 수초가 없는 축삭을 따라 전도되는 것보다 훨씬 빠릅니다.</p>
      ${tbl(["신경교 세포", 'where', 'does'], M.GLIA)}
      <p>뉴런은 하는 일에 따라 나뉩니다. <b>감각 뉴런</b>은 수용기에서 신호를 들여오고, <b>운동 뉴런</b>은 신호를 효과기로 내보내며, 전부 CNS 안에 있는 <b>연합 뉴런</b>은 둘을 이어 줍니다. 성숙한 뉴런은 오래 살지만 거의 분열하지 않아서 뇌와 척수의 손상은 잘 회복되지 않습니다. <b>다발성 경화증</b>에서는 면역계가 CNS의 수초를 파괴하여 신호가 느려지거나 막힙니다.</p>`,
    cam: { target: [ST.neuron - 0.6, 3.4, 0], az: -8, el: 10, dist: 50 }, lit: 'myelin', look: {}, scene: 'neuron',
    fig: "뉴런의 구조",
  },
  {
    kicker: '4.2', title: "활동전위", sub: "안정 전위, 역치, 탈분극, 재분극",
    body: `
      <p class="lede">뉴런의 신호는 전기적입니다. 통로를 통해 흐르는 이온이 만드는, 막을 사이에 둔 전압의 짧은 역전입니다.</p>
      <ul>
        <li><b>안정 막전위</b>: 쉬고 있을 때 안쪽은 바깥쪽에 대해 약 ${mv(M.AP.rest)}입니다. <b>나트륨-칼륨 펌프</b>가 이 상태를 유지하며, ATP를 써서 K⁺ ${M.PUMP.k}개가 들어올 때마다 Na⁺ ${M.PUMP.na}개를 내보냅니다. 그래서 나트륨은 바깥에, 칼륨은 안쪽에 많고, 칼륨은 열린 통로로 새어 나갑니다.</li>
        <li><b>역치</b>: 자극이 막을 탈분극시킵니다. 약 ${mv(M.AP.thresh)}(파랑)에 이르면 전압 개폐성 나트륨 통로가 열립니다.</li>
        <li><b>탈분극</b>: Na⁺이 밀려 들어오고(빨강) 안쪽 전압이 약 ${mv(M.AP.peak)}까지 올라갑니다.</li>
        <li><b>재분극</b>: 나트륨 통로가 닫히고 전압 개폐성 칼륨 통로가 열립니다. K⁺이 흘러나가고(파랑) 전압이 내려가 잠깐 <b>과분극</b>으로 넘어갔다가 막이 안정 상태로 돌아갑니다.</li>
      </ul>
      <p>활동 전위는 <b>실무율</b>(all-or-none)을 따릅니다. 역치 아래에서는 아무 일도 일어나지 않고, 역치를 넘으면 스파이크의 크기는 항상 같습니다. 더 센 자극은 더 큰 스파이크가 아니라 더 잦은 스파이크를 만듭니다. <b>불응기</b> 동안에는 막이 곧바로 다시 발화할 수 없어서 신호가 축삭을 따라 앞으로만 나아갑니다. 그림의 시간 축은 예시이며, 실제 스파이크는 몇 밀리초 걸립니다.</p>`,
    cam: { target: [ST.ap, 4.6, 0], az: -6, el: 6, dist: 40 }, lit: 'trace', look: {}, scene: 'ap',
    fig: "활동 전위",
  },
  {
    kicker: '4.2', title: "시냅스", sub: "칼슘, 신경 전달 물질 방출, 수용체",
    body: `
      <p class="lede">대부분의 시냅스에서 전기 신호는 세포 사이의 틈을 건너뛸 수 없습니다. 화학 신호로 바뀌었다가 다시 전기 신호로 돌아옵니다.</p>
      <ol>
        <li>활동 전위가 <b>축삭 말단</b>에 도달합니다.</li>
        <li>전압 개폐성 <b>칼슘 통로</b>가 열리고 Ca²⁺이 흘러 들어옵니다.</li>
        <li>칼슘이 <b>시냅스 소포</b>를 막과 융합시켜 <b>신경 전달 물질</b>을 <b>시냅스 틈</b>으로 내보냅니다.</li>
        <li>신경 전달 물질이 확산하여 시냅스 후 세포의 <b>수용체</b>에 결합하고 이온 통로를 엽니다. 이온의 종류에 따라 다음 세포는 흥분하거나(역치 쪽으로 이동) 억제됩니다(역치에서 멀어짐).</li>
        <li>신경 전달 물질이 효소로 분해되거나(아세틸콜린에스터레이스가 아세틸콜린을 분해) 말단으로 다시 흡수되면(재흡수) 신호가 끝납니다.</li>
      </ol>
      <p>뉴런 하나가 수천 개의 시냅스를 받을 수 있습니다. 뉴런이 발화하는지는 축삭 둔덕에 도착하는 모든 흥분성 입력과 억제성 입력의 합에 달려 있습니다.</p>
      <p>흔한 신경 전달 물질은 <b>아세틸콜린</b>(골격근과 부교감 신경계 전체), <b>노르에피네프린</b>(대부분의 교감 신경 표적), <b>글루탐산</b>(뇌의 주된 흥분성 물질), <b>GABA</b>(주된 억제성 물질), <b>도파민</b>, <b>세로토닌</b>입니다. 많은 약물이 여기에 작용하여 신경 전달 물질을 흉내 내거나, 막거나, 오래 지속시킵니다.</p>`,
    cam: { target: [ST.synapse - 2, 3.8, 0], az: -10, el: 8, dist: 40 }, lit: 'nt', look: {}, scene: 'synapse',
    fig: "시냅스를 건너서",
  },
  {
    kicker: '4.3', title: "뇌와 척수", sub: "대뇌, 간뇌, 뇌줄기, 소뇌, 척수",
    body: `
      <p class="lede">뇌는 각각 특정한 일을 이끄는 영역으로 나뉩니다. 그래도 거의 모든 활동은 여러 영역을 동시에 씁니다. 그림은 뇌의 앞쪽을 왼쪽에 두고 영역을 하나씩 밝혀 보여 줍니다.</p>
      ${tbl(['region', 'leads'], M.REGIONS.map(r => [r.name, r.does]))}
      <ul>
        <li><b>대뇌</b>는 가장 큰 부분으로, 뇌량으로 이어진 두 개의 반구입니다. 표면인 <b>대뇌 피질</b>은 회색질(세포체)이며 이랑(gyri)과 고랑(sulci)으로 접혀 있고, 그 아래는 백색질(수초로 싸인 축삭)입니다. 각 반구는 대체로 몸의 반대쪽을 감각하고 조절합니다.</li>
        <li>가운데 있는 <b>간뇌</b>는 시상과 시상하부입니다.</li>
        <li><b>뇌줄기</b>(중뇌, 뇌교, 숨뇌)는 생명 유지 기능을 담당합니다. 여기가 손상되면 흔히 생명이 위험합니다.</li>
        <li><b>소뇌</b>는 의도한 움직임과 실제로 한 움직임을 비교하여 바로잡습니다.</li>
      </ul>
      <p>뇌와 척수는 뼈, 세 겹의 막(<b>뇌척수막</b>: 경막, 거미막, 연막), 이들을 완충하는 <b>뇌척수액</b>, 그리고 <b>혈뇌 장벽</b>으로 보호됩니다. <b>척수</b>는 감각 신호를 위로, 운동 신호를 아래로 전달하며 반사는 스스로 처리합니다. 척수에서는 회색질이 안쪽에서 나비 모양을 이루고 백색질이 그 둘레를 감쌉니다.</p>`,
    cam: { target: [ST.brain + 0.8, 4.6, 0], az: -8, el: 6, dist: 44 }, lit: 'frontal', look: {}, scene: 'brain',
    fig: "뇌의 영역",
  },
  {
    kicker: '4.4', title: "반사궁", sub: "수용기, 감각 뉴런, 통합 중추, 운동 뉴런, 효과기",
    body: `
      <p class="lede"><b>반사</b>는 자극에 대한 빠르고 자동적이며 배우지 않은 반응입니다. 많은 반사는 뇌가 알기도 전에 척수만으로 처리됩니다.</p>
      <p>모든 반사는 다섯 부분으로 된 같은 경로인 <b>반사궁</b>을 따라 일어나며, 그림은 무릎 반사(슬개건 반사)를 보여 줍니다.</p>
      ${tbl(['', 'part', "무릎 반사에서"], M.ARC.map((a, i) => [`${i + 1}`, a, M.ARC_SAY[i]]))}
      <p>무릎 반사는 <b>단일 시냅스</b> 반사입니다. 감각 뉴런이 척수에서 운동 뉴런과 직접 시냅스를 이루므로 몸이 만드는 가장 빠른 반응 중 하나입니다. 대부분의 반사는 사이에 연합 뉴런이 있는 <b>다중 시냅스</b> 반사입니다. 뜨거운 난로에서 손을 떼는 반사는 연합 뉴런을 통해 굽힘근을 수축시키고, 동시에 반대쪽 폄근을 이완시킵니다.</p>
      <p>의사가 반사를 검사하는 것은 반사 하나가 수용기, 신경, 척수의 특정 높이, 근육이라는 회로 전체를 점검하기 때문입니다. 반사가 없거나 지나치게 크면 손상된 위치를 찾는 데 도움이 됩니다.</p>`,
    cam: { target: [ST.reflex - 1, 5.6, 0], az: -6, el: 6, dist: 42 }, lit: 'sensory', look: {}, scene: 'reflex',
    fig: "무릎 반사",
  },
  {
    kicker: '4.5', title: "자율 신경계", sub: "교감 신경과 부교감 신경",
    body: `
      <p class="lede">자율 신경계는 의식적인 조절 없이 내장 기관을 움직입니다. 두 갈래는 대체로 같은 기관에 닿아 서로 반대 방향으로 작용합니다.</p>
      ${tbl(M.ANS[0], M.ANS.slice(1))}
      <p><b>교감</b> 신경(빨강)은 몸이 행동에 나설 준비를 시킵니다. “투쟁 또는 도피” 반응으로, 심장이 빨라지고 더 세게 뛰며, 기도가 넓어지고, 혈액이 골격근으로 몰리고, 소화가 느려지며, 부신 속질이 에피네프린을 내보냅니다. <b>부교감</b> 신경(파랑)은 회복하고 아낍니다. “휴식과 소화” 반응으로, <b>미주 신경</b>을 통해 심장을 느리게 하고 소화를 빠르게 합니다.</p>
      <p>뉴런 하나로 골격근에 닿는 체성 신경계와 달리, 자율 신경의 경로는 <b>두 개</b>의 뉴런을 씁니다. CNS에서 신경절까지 가는 신경절 이전 뉴런과, 신경절에서 기관까지 가는 신경절 이후 뉴런입니다. 그림은 심장에서 두 갈래가 번갈아 작용하는 모습을 예시 속도로 보여 줍니다.</p>`,
    cam: { target: [ST.ans, 5.0, 0], az: -6, el: 6, dist: 34 }, lit: 'symp', look: {}, scene: 'ans',
    fig: "두 갈래, 하나의 심장",
  },
  {
    kicker: '4.6', title: "특수 감각: 눈", sub: "초점 맞추기, 망막, 그 밖의 특수 감각",
    body: `
      <p class="lede">특수 감각은 수용기가 머리의 특별한 기관에 모여 있습니다. 눈은 감각 기관이 에너지를 신경 신호로 바꾸는 방식을 가장 잘 보여 주는 예입니다.</p>
      ${tbl(['part', 'does'], M.EYE_PARTS)}
      <p>빛은 각막과 수정체에서 굴절되어 망막에 초점을 맺습니다. 상은 거꾸로 뒤집혀 맺히며, 뇌가 이를 바로잡아 이해합니다. <b>가까운</b> 물체에 초점을 맞추려면 섬모체근이 수축하고 수정체가 둥글어져 빛을 더 많이 굴절시킵니다. 이것이 <b>원근 조절</b>입니다. <b>먼</b> 물체를 볼 때는 수정체가 납작해집니다. 그림에서 물체가 가까워졌다 멀어집니다.</p>
      <p>흔한 초점 문제는 다음과 같습니다. <b>근시</b>에서는 눈이 너무 길어서 먼 물체의 초점이 망막 앞에 맺힙니다. <b>원시</b>에서는 눈이 너무 짧습니다. 나이가 들면 수정체가 굳어 가까이 보는 초점이 잘 안 맞습니다(<b>노안</b>).</p>
      ${tbl(['sense', 'receptor', 'stimulus'], M.SENSES)}`,
    cam: { target: [ST.eye - 2, 3.4, 0], az: -10, el: 18, dist: 34 }, lit: 'lens', look: {}, scene: 'eye',
    fig: "초점을 맞추는 눈",
  },
];

const prt = k => ({ text: `${pt(k).name}: ${pt(k).does}.`, facts: s => [["지금 표시 중", M.PARTS[M.cycle(s, 'neuron', M.PARTS.length).k].name]] });
const reg = k => ({ text: `${rg(k).name}: ${rg(k).does}.`, facts: s => [["지금 표시 중", region(s).name]] });
export const PLATES = {
  bodyN: { text: "신경계를 보여 주기 위해 투명하게 나타낸 몸.", facts: () => [["뇌신경", `${M.NERVES.cranial} pairs`], ["척수 신경", `${M.NERVES.spinal} pairs`]] },
  cns: { text: "중추 신경계: 뇌와 척수.", facts: () => [["뇌의 뉴런", `약 ${M.NEURONS}십억 개`]] },
  pns: { text: "말초 신경계: CNS 밖의 신경과 신경절.", facts: () => [['divisions', "체성과 자율"]] },
  signalsN: { text: "PNS의 신호: 구심성 신호(파랑)는 감각에서 들어오고 원심성 신호(빨강)는 근육과 샘으로 나갑니다.", facts: () => [['afferent', 'sensory'], ['efferent', 'motor']] },
  dendrites: prt('dendrites'), soma: prt('soma'), hillock: prt('hillock'), axon: prt('axon'), myelin: prt('myelin'), terminals: prt('terminals'),
  impulse: { text: "활동 전위가 수초로 싸인 축삭을 따라 결절에서 결절로 건너뜁니다: 도약 전도.", facts: () => [["더 빠름:", "수초가 없는 축삭을 따른 전도"]] },
  trace: { text: "활동 전위가 지나갈 때 축삭의 한 지점에서 본 막전위(예시 시간).", facts: s => { const t = M.tAt(M.U(s, 'ap')); return [['now', `${Math.round(M.vAt(Math.min(Math.max(t, 0), M.T.span)))} mV`], ['phase', M.phaseAt(t)]]; } },
  threshold: { text: "역치: 전압 개폐성 나트륨 통로가 열리고 스파이크가 확실히 일어나는 전압.", facts: () => [['about', mv(M.AP.thresh)]] },
  membrane: { text: "전압 개폐성 Na⁺ 통로와 K⁺ 통로가 있는 막의 한 부분.", facts: () => [['pump', `ATP 하나당 Na⁺ ${M.PUMP.na}개 나감, K⁺ ${M.PUMP.k}개 들어옴`]] },
  ionsAP: { text: "탈분극 때는 Na⁺이 들어오고, 재분극 때는 K⁺이 나갑니다.", facts: s => [['now', M.phaseAt(M.tAt(M.U(s, 'ap')))]] },
  pre: { text: "시냅스 이전 축삭 말단.", facts: s => [['now', M.synStep(M.U(s, 'synapse'))]] },
  post: { text: "시냅스 후 세포: 다른 뉴런, 근섬유 또는 샘 세포.", facts: () => [['response', "흥분되거나 억제됨"]] },
  receptors: { text: "수용체: 신경 전달 물질이 결합하면 열리는 리간드 개폐성 이온 통로.", facts: () => [['specific', "각각 하나의 신경 전달 물질과 결합합니다"]] },
  nt: { text: "틈을 건너는 신경 전달 물질 분자.", facts: s => [['now', M.synStep(M.U(s, 'synapse'))]] },
  caS: { text: "말단으로 들어오는 칼슘 이온: 방출의 신호입니다.", facts: () => [['through', "전압 개폐성 Ca²⁺ 통로"]] },
  frontal: reg('frontal'), parietal: reg('parietal'), temporal: reg('temporal'), occipital: reg('occipital'), cerebellum: reg('cerebellum'),
  thalamus: reg('thalamus'), hypothalamus: reg('hypothalamus'), midbrain: reg('midbrain'), pons: reg('pons'), medulla: reg('medulla'),
  cordB: { text: "척수는 대후두공을 통해 두개골을 빠져나옵니다.", facts: () => [["척수 신경", `${M.NERVES.spinal} pairs`]] },
  legR: { text: "무릎뼈 아래를 두드린 다리.", facts: () => [['reflex', "슬개건(무릎 반사)"]] },
  quad: { text: "넙다리네갈래근: 두드림에 늘어나고, 그에 반응해 수축합니다.", facts: () => [['role', 'effector']] },
  cordR: { text: "척수의 단면: 안쪽은 회색질, 바깥쪽은 백색질.", facts: () => [["무릎 반사", "시냅스 하나(단일 시냅스)"]] },
  sensory: { text: "감각 뉴런: 세포체는 척수 옆의 뒤뿌리 신경절에 있습니다.", facts: () => [["척수로 들어감", "뒤뿌리를 통해"]] },
  motor: { text: "운동 뉴런: 세포체는 척수의 회색질에 있습니다.", facts: () => [["척수를 나감", "앞뿌리를 통해"]] },
  tap: { text: "두드림이 슬개건과 넙다리네갈래근을 늘입니다.", facts: () => [['stimulus', 'stretch']] },
  cnsA: { text: "자율 신경 경로가 시작되는 곳: 뇌줄기와 천수(부교감), 흉수와 요수(교감).", facts: () => [['parasympathetic', 'craniosacral'], ['sympathetic', 'thoracolumbar']] },
  heartA: { text: "교감 신경 신호에 의해 빨라지고 부교감 신경 신호에 의해 느려지는 심장(예시 속도).", facts: s => [['now', M.cycle(s, 'ans', 2).k ? "부교감 신경: 더 느림" : "교감 신경: 더 빠름"]] },
  symp: { text: "교감 신경 경로: 짧은 신경절 이전 섬유가 척수 옆의 신경절 사슬로 가고, 긴 신경절 이후 섬유가 심장으로 갑니다.", facts: () => [["신경절 이후 섬유가 내보내는 물질", 'norepinephrine']] },
  para: { text: "부교감 신경 경로: 미주 신경 속의 긴 신경절 이전 섬유가 심장의 신경절로 가고, 짧은 신경절 이후 섬유가 이어집니다.", facts: () => [["두 섬유 모두 내보내는 물질", 'acetylcholine']] },
  eyeball: { text: "수평 단면으로 본 눈.", facts: () => M.EYE_PARTS.slice(0, 3) },
  retina: { text: "망막과 거기서 나가는 시신경.", facts: () => [['rods', "어두운 빛, 색 구별 없음"], ['cones', "색과 세부"]] },
  lens: { text: "수정체는 초점을 맞추려고 모양을 바꿉니다. 가까우면 더 둥글고, 멀면 더 납작합니다.", facts: s => [['now', M.focusAt(M.U(s, 'eye')) > 0.5 ? "가까움: 둥긂" : "멂: 납작함"]] },
  objectE: { text: "가까워졌다 멀어지는 물체.", facts: () => [["망막에 맺힌 상", "거꾸로"]] },
  rays: { text: "물체 윗부분에서 온 빛줄기가 수정체에서 굴절되어 중심 아래의 망막에서 만납니다.", facts: () => [['image', 'inverted']] },
};
