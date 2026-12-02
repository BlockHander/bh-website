// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const ty = k => M.TYPES.find(t => t.key === k);
const lv = k => M.LEVELS.find(l => l.key === k);
const src = k => M.SOURCES.find(x => x.key === k);
const step = s => M.STEPS[M.stepAt(M.U(s, 'crossbridge'))].say;
const len = s => M.lenAt(M.U(s, 'sarcomere'));

export const PAGES = [
  {
    kicker: "3장", title: "근육과 움직임", sub: "3가지 근육, 근육이 수축하여 뼈를 움직이는 방법",
    body: `
      <p class="lede">심장 박동부터 전력 질주, 창자 속 음식의 이동까지 몸이 하는 모든 움직임은 근육 조직이 짧아지는 것입니다. 근육에는 3가지가 있으며, 서로 다른 일을 하도록 다르게 만들어져 있습니다.</p>
      ${tbl(['muscle', 'cells', 'control', 'found'], M.TYPES.map(t => [t.name, t.cells, t.control, t.where]))}
      <p><b>가로무늬근</b>(골격근과 심장근)은 수축 단백질이 반복되는 단위로 나란히 놓여 있어서 현미경으로 보면 줄무늬로 보입니다. <b>민무늬근</b>은 같은 단백질이 덜 규칙적으로 배열되어 줄무늬가 없고, 더 느리게 수축하며 수축을 오래 유지할 수 있습니다.</p>
      <p>심장 세포는 끝과 끝이 <b>사이원반</b>으로 이어져 전기 신호를 세포에서 세포로 곧바로 전달하므로 심장은 하나처럼 수축합니다. 창자의 민무늬근은 스스로 물결처럼 수축합니다.</p>
      <p>몸에는 ${M.MUSCLES}개가 넘는 골격근이 있습니다. 골격을 움직이는 일 외에도 자세를 유지하고, 몸의 구멍을 지키고(조임근), 몸의 열 대부분을 만듭니다. 몸이 떨리는 것은 골격근이 수축하여 몸을 데우는 것입니다.</p>`,
    cam: { target: [ST.types, 2.0, 0], az: -10, el: 20, dist: 64 }, lit: 'skeletal', look: {}, scene: 'types',
    fig: "3가지 근육",
  },
  {
    kicker: '3.1', title: "골격근의 안쪽", sub: "근육, 근다발, 근섬유, 근원섬유, 근절",
    body: `
      <p class="lede">골격근은 다발 속에 다발이 있는 구조이며, 각각이 자기 결합조직층으로 싸여 있고, 안쪽으로 당기는 일을 하는 단백질 필라멘트까지 이어집니다.</p>
      ${tbl(['level', "정의"], M.LEVELS.map(l => [l.name, l.is]))}
      <p>결합조직 막(각 근섬유를 싸는 근육속막, 각 근다발을 싸는 근육다발막, 근육 전체를 싸는 근육바깥막)은 끝에서 하나로 합쳐져 <b>힘줄</b>이 되고, 힘줄이 근육을 뼈에 붙입니다. 근육은 힘줄을 당길 뿐 절대 밀 수 없습니다.</p>
      <p><b>근섬유</b>는 매우 긴 세포 하나로, 많은 배아 세포가 융합하여 만들어졌기 때문에 핵이 여러 개입니다. 세포막은 <b>근육세포막</b>(근초)이며, 그 주름인 <b>T세관</b>이 전기 신호를 근섬유 깊숙이 전달합니다. 각 근원섬유를 감싼 <b>근형질세망</b>은 칼슘 이온의 저장소입니다.</p>
      <p>각 <b>근원섬유</b>는 <b>근절</b>이 끝과 끝으로 이어진 사슬입니다. 수축은 근절에서 일어나며, 다음 페이지에서 하나를 열어 봅니다.</p>`,
    cam: { target: [ST.hierarchy, 2.2, 0], az: -10, el: 16, dist: 84 }, lit: 'fiber', look: {}, scene: 'hierarchy',
    fig: "근육에서 근절까지",
  },
  {
    kicker: '3.2', title: "미끄러지는 필라멘트", sub: "액틴, 미오신, 근절의 대",
    body: `
      <p class="lede">근절은 어느 필라멘트도 짧아지지 않은 채 짧아집니다. 가는 필라멘트가 굵은 필라멘트 사이로 미끄러져 들어가 근절의 양 끝을 서로 가깝게 당깁니다.</p>
      <ul>
        <li><b>가는 필라멘트</b>(빨강)는 대부분 <b>액틴</b>이며, 근절 양 끝의 <b>Z판</b>에 고정되어 있습니다.</li>
        <li><b>굵은 필라멘트</b>(파랑)는 <b>미오신</b>이며, 가운데의 <b>M선</b>이 붙들고 있습니다. 미오신 분자마다 액틴을 붙잡을 수 있는 머리가 있습니다.</li>
      </ul>
      <p>겹친 부분이 줄무늬를 만듭니다. <b>A대</b>는 굵은 필라멘트의 길이이고, Z판 양쪽의 <b>I대</b>에는 가는 필라멘트만 있으며, A대 가운데의 <b>H대</b>에는 굵은 필라멘트만 있습니다.</p>
      <p>그림에서 미오신 머리가 가는 필라멘트를 M선 쪽으로 당기면 Z판이 가까워집니다. 대를 관찰해 보세요. <b>A대는 길이가 그대로</b>이고(굵은 필라멘트는 변하지 않습니다), <b>I대와 H대는 줄어들며</b>, H대는 완전히 수축하면 없어집니다. 1954년에 이루어진 이 관찰이 활주설의 증거입니다.</p>
      <p>모든 근원섬유를 따라 모든 근절이 한꺼번에 짧아지므로 근섬유 전체가 짧아집니다.</p>`,
    cam: { target: [ST.sarcomere, 3.6, 0], az: -8, el: 10, dist: 38 }, lit: 'thin', look: {}, scene: 'sarcomere',
    fig: "짧아지는 근절",
  },
  {
    kicker: '3.2', title: "신경에서 가로다리까지", sub: "신경근 접합부, 칼슘, 가로다리 주기",
    body: `
      <p class="lede">골격근은 운동 뉴런이 명령할 때만 수축하며, 그 명령은 필라멘트에서 일어나는 화학 반응으로 바뀌어야 합니다.</p>
      <ol>
        <li><b>신경근 접합부</b>에서 운동 뉴런이 <b>아세틸콜린(ACh)</b>을 분비하고, 이것이 근육세포막의 수용체에 결합합니다.</li>
        <li>그러면 근섬유에서 활동 전위가 시작되어 근육세포막을 따라, 그리고 T세관을 따라 내려갑니다.</li>
        <li>근형질세망이 필라멘트 사이로 <b>칼슘 이온(Ca²⁺)</b>을 내보냅니다.</li>
        <li>칼슘이 <b>트로포닌</b>에 결합하고, 트로포닌이 <b>트로포미오신</b>을 액틴의 결합 자리에서 밀어냅니다.</li>
        <li>미오신 머리가 액틴에 결합하여 당기며, 그림이 이 주기를 보여 줍니다.</li>
      </ol>
      ${tbl(["가로다리 주기", ''], M.STEPS.map((x, i) => [`${i + 1}`, x.say]))}
      <p>ATP는 머리에 힘을 주는 데만이 아니라 머리를 <i>놓는</i> 데도 필요합니다. 죽은 뒤에는 ATP가 바닥나 머리가 액틴에 붙은 채 굳는데, 이것이 <b>사후 경직</b>의 뻣뻣함입니다.</p>
      <p>신경이 신호를 멈추면 수축이 끝납니다. 아세틸콜린에스터레이스가 ACh를 분해하고, 칼슘이 근형질세망으로 다시 퍼 올려지며(이 과정에도 ATP가 쓰임), 트로포미오신이 다시 자리를 덮습니다.</p>`,
    cam: { target: [ST.crossbridge, 3.0, 0], az: -8, el: 8, dist: 46 }, lit: 'myosin', look: {}, scene: 'crossbridge',
    fig: "가로다리 주기",
  },
  {
    kicker: '3.3', title: "단일 수축, 가중, 강축", sub: "근육이 힘을 조절하는 방법, 운동 단위",
    body: `
      <p class="lede">근섬유 하나에 활동 전위가 한 번 오면 <b>연축</b>(twitch)이 한 번 일어납니다. 1초도 안 되는 짧은 시간에 힘이 올라갔다 내려가는 수축입니다. 부드럽고 강한 움직임은 연축을 겹쳐 쌓고 더 많은 근섬유를 쓰는 데서 나옵니다.</p>
      <p>그림은 자극(파랑)이 점점 빨리 올 때 근육의 장력이 1초 동안 어떻게 변하는지를 보여 주는 예시 그래프입니다.</p>
      <ul>
        <li><b>단일 연축</b>: 각각 짧은 <b>잠복기</b>(앞 페이지의 단계들), <b>수축기</b>, <b>이완기</b>가 있습니다. 자극이 멀리 떨어져 있으면 연축이 따로따로 일어납니다.</li>
        <li><b>가중(파동 합)</b>: 근섬유가 이완되기 전에 두 번째 자극이 오면 첫 번째 위에 더해져 장력이 더 높이 올라갑니다. 칼슘이 아직 치워지지 않았기 때문입니다.</li>
        <li><b>강축</b>(tetanus): 자극이 너무 빨라 근섬유가 이완하지 못합니다. 장력은 매끄럽고 일정한 최댓값까지 올라갑니다. 거의 모든 수의 운동은 짧은 강축입니다.</li>
      </ul>
      <p><b>운동 단위</b>는 운동 뉴런 하나와 그 뉴런이 조절하는 모든 근섬유입니다. 눈이나 손가락처럼 정교한 움직임을 하는 근육은 근섬유 몇 개로 된 작은 운동 단위를 가지고, 자세를 잡는 큰 근육은 수백에서 수천 개로 된 운동 단위를 가집니다. 더 세게 당기려면 신경계는 더 많고 더 큰 운동 단위를 <b>동원</b>합니다.</p>
      <p>쉬는 동안에도 몇몇 단위는 늘 활동하여 근육에 약간의 긴장을 줍니다. 이것이 <b>근긴장도</b>입니다.</p>`,
    cam: { target: [ST.twitch, 3.0, 0], az: -6, el: 6, dist: 52 }, lit: 'tension', look: {}, scene: 'twitch',
    fig: "연축, 가중, 강축",
  },
  {
    kicker: '3.4', title: "수축에 쓰이는 에너지", sub: "크레아틴 인산, 해당 과정, 유산소 호흡, 피로",
    body: `
      <p class="lede">일하는 근육은 ATP를 빠르게 쓰고, 근섬유에는 몇 초 동안 쓸 만큼만 들어 있습니다. 근육은 ATP를 더 만드는 세 가지 방법을 바꿔 가며 계속 움직입니다.</p>
      ${tbl(['source', 'lasts'], M.SOURCES.map(x => [x.name, x.lasts]))}
      <ul>
        <li><b>크레아틴 인산</b>은 인산기를 ADP에 바로 넘겨줍니다. 가장 빠른 보충 방법이며, 짧은 전력 질주에서 다 쓰입니다.</li>
        <li><b>무산소 해당 과정</b>은 산소 없이 포도당을 쪼개어 포도당 하나당 ATP ${M.ATP_PER_GLUCOSE.anaerobic}개와 <b>젖산</b>(lactate)을 만듭니다. 빠르지만 효율이 낮습니다.</li>
        <li>미토콘드리아의 <b>유산소 호흡</b>은 산소로 포도당과 지방산을 완전히 태워 포도당 하나당 약 ${M.ATP_PER_GLUCOSE.aerobic}개의 ATP를 만듭니다. 속도를 올리는 데 시간이 걸리지만 오래 계속되는 활동의 거의 모든 에너지를 공급합니다.</li>
      </ul>
      <p>그림은 2분 동안 힘든 운동을 할 때의 예시 양상입니다. 각 에너지원이 정점에 이르면 다음 에너지원에 자리를 넘겨줍니다. 운동이 끝난 뒤에도 몸은 숨을 가쁘게 쉬며 산소와 크레아틴 인산을 되채우고 젖산을 치웁니다(운동 후 초과 산소 소비, 예전에는 산소 부채라고 불렀습니다).</p>
      <p>근섬유는 종류가 다릅니다. <b>느린 산화성</b> 근섬유(미오글로빈과 많은 모세혈관 때문에 붉은색)는 유산소로 일하며 피로에 강합니다. 자세 유지나 장거리 달리기에 쓰입니다. <b>빠른 해당성</b> 근섬유(옅은 색)는 세고 빠르게 수축하지만 쉽게 지칩니다. 전력 질주나 역기 들기에 쓰입니다.</p>`,
    cam: { target: [ST.energy, 2.4, 0], az: -6, el: 6, dist: 52 }, lit: 'cp', look: {}, scene: 'energy',
    fig: "ATP는 어디서 오는가",
  },
  {
    kicker: '3.5', title: "근육은 뼈를 움직인다", sub: "지레, 기시와 정지, 길항근",
    body: `
      <p class="lede">근육은 관절을 가로질러 뼈를 당겨 움직입니다. 뼈는 지레이고, 관절은 그 받침점입니다.</p>
      <p>근육마다 <b>기시</b>(origin), 즉 움직이지 않는 뼈에 붙는 곳과, 움직이는 뼈에 붙는 <b>정지</b>(insertion)가 있습니다. 위팔두갈래근(biceps brachii)은 어깨뼈에서 시작하여 팔꿈치 바로 아래의 노뼈에 붙습니다.</p>
      ${tbl(['lever', 'arrangement', 'example'], M.LEVERS.map(l => [l.cls, l.order, l.ex]))}
      <p>그림의 아래팔은 <b>3종 지레</b>입니다. 힘(위팔두갈래근, 빨강)이 받침점(팔꿈치)과 하중(파랑) 사이에서 작용합니다. 가상의 수치로, 위팔두갈래근은 팔꿈치에서 ${M.ARM.effort} cm 떨어진 곳에 붙고 ${M.ARM.kg} kg의 무게를 ${M.ARM.load} cm 떨어진 곳에 듭니다. 돌림힘의 균형을 맞추면 힘 × ${M.ARM.effort} = 하중 × ${M.ARM.load}이므로, 위팔두갈래근은 무게의 ${M.ARM.load / M.ARM.effort}배 힘으로 당겨야 합니다. 팔이 수평일 때 ${Math.round(M.LOAD_N)} N × ${M.ARM.load / M.ARM.effort} = ${Math.round(M.EFFORT_N)} N입니다.</p>
      <p>이것은 기계적 불이익(${M.ARM.effort}/${M.ARM.load} = ${M.MA})이지만, 그 대신 속도와 움직임의 범위를 얻습니다. 근육이 조금만 짧아져도 손은 멀리 휘둘러집니다.</p>
      <p>근육은 서로 반대되는 쌍으로 일합니다. 움직임을 만드는 근육은 <b>주동근</b>(agonist)이고, 반대 움직임을 하는 근육은 <b>길항근</b>(antagonist)이며 이완합니다. 팔꿈치를 굽힐 때는 위팔두갈래근이 주동근, 위팔세갈래근이 길항근이고, 폄 때는 역할이 바뀝니다. <b>협력근</b>은 주동근을 돕습니다.</p>`,
    cam: { target: [ST.lever + 1, 5.4, 0], az: -6, el: 6, dist: 34 }, lit: 'biceps', look: {}, scene: 'lever',
    fig: "지레로서의 아래팔",
  },
];

const tissue = k => ({ text: `${ty(k).name} 근육: ${ty(k).cells}.`, facts: () => [['control', ty(k).control], ['found', ty(k).where]] });
const level = k => ({ text: `${lv(k).name}: ${lv(k).is}.`, facts: s => [["지금 표시 중", M.LEVELS[M.cycle(s, 'hierarchy', M.LEVELS.length).k].name]] });
const source = k => ({ text: `${src(k).name}: ${src(k).lasts} 지속.`, facts: s => { const t = M.SPAN * M.U(s, 'energy'); return [['time', `${Math.round(t)} s`], ["현재 비율", `최댓값의 ${Math.round(100 * src(k).f(t))}%`]]; } });
export const PLATES = {
  skeletal: tissue('skeletal'), cardiac: tissue('cardiac'), smooth: tissue('smooth'),
  muscle: level('muscle'), fascicle: level('fascicle'), fiber: level('fiber'), myofibril: level('myofibril'), sarcomere: level('sarcomere'),
  zdisc: { text: "Z선: 근원섬유마디의 경계입니다. 근원섬유마디가 짧아지면 함께 가까워집니다.", facts: s => [['sarcomere', `${len(s).toFixed(2)} (예시 단위)`]] },
  thick: { text: "굵은 필라멘트: 미오신이며 M선에 고정되어 있습니다. 그 길이가 A대이며 변하지 않습니다.", facts: () => [["A대", `${M.SARC.thick} (예시 단위)`]] },
  thin: { text: "가는 필라멘트: 액틴이며 Z선에 고정되어 있고 M선 쪽으로 미끄러집니다.", facts: s => { const b = M.bands(len(s)); return [["I대", b.I.toFixed(2)], ["H대", b.H.toFixed(2)]]; } },
  actin: { text: "가는 필라멘트: 미오신이 붙는 자리를 가진 액틴 구슬입니다.", facts: s => [['now', step(s)]] },
  tropomyosin: { text: "트로포미오신이 결합 부위를 덮고 있습니다. 여기에 붙은 트로포닌은 칼슘이 결합하면 트로포미오신을 움직입니다.", facts: () => [["옮긴 정도", "트로포닌에 결합하는 Ca²⁺"]] },
  myosin: { text: "굵은 필라멘트의 미오신 머리: 액틴에 붙고, 회전하고, 떨어지고, 다시 젖혀집니다.", facts: s => [['now', step(s)]] },
  ions: { text: "근소포체에서 나온 칼슘 이온이 주기를 시작합니다. ATP는 각 머리가 떨어지고 다시 젖혀지게 합니다.", facts: () => [["ATP가 없으면", "머리가 붙은 채로 남음: 강직"]] },
  tension: { text: "근육의 장력(예시): 연축, 그다음 가중, 그다음 강축.", facts: s => { const t = M.U(s, 'twitch'); return [['time', `${t.toFixed(2)} s`], ['now', M.phaseAt(t)]]; } },
  stimuli: { text: "눈금 하나는 근육에 도달한 활동 전위 한 번입니다.", facts: () => [['stimuli', `1초 중 ${M.STIM.length}`]] },
  atp: source('atp'), cp: source('cp'), glyco: source('glyco'), aero: source('aero'),
  now: { text: "운동이 계속된 시간입니다.", facts: s => [['time', `${Math.round(M.SPAN * M.U(s, 'energy'))} s`]] },
  humerus: { text: "위팔두갈래근이 시작하는 위팔(위의 어깨뼈에서 시작합니다).", facts: () => [['bone', 'humerus']] },
  fulcrum: { text: "팔꿈치: 아래팔이 회전하는 받침점입니다.", facts: () => [['joint', 'hinge']] },
  forearm: { text: "아래팔: 3종 지레입니다.", facts: () => [["힘의 팔", `${M.ARM.effort} cm`], ["하중의 팔", `${M.ARM.load} cm`], ["기계적 이득", `${M.MA}`]] },
  load: { text: `손에 든 ${M.ARM.kg} kg의 무게(가상).`, facts: () => [['weight', `${Math.round(M.LOAD_N)} N`]] },
  biceps: { text: "위팔두갈래근은 팔꿈치 굽힘의 주동근입니다. 정지점이 받침점에 가까워서 하중의 무게보다 훨씬 세게 당깁니다.", facts: () => [["필요한 힘", `${Math.round(M.EFFORT_N)} N, 팔 수평`], ['antagonist', "위팔세갈래근"]] },
};
