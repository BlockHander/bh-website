// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "5장", title: "세포골격", sub: "필라멘트, 동적 불안정성, 모터",
    body: `
      <p class="lede">세포에는 골격이 있지만 고정된 것이 아닙니다. 세 종류의 단백질 필라멘트가 끊임없이 만들어지고 분해되면서 세포가 모양을 유지하고, 바꾸고, 기어가고, 분열하고, 물질을 이곳저곳으로 나르게 해 줍니다.</p>
      <p>그중 액틴 필라멘트와 미세소관 둘은 극성이 있고 동적이며, 모터 단백질이 그 위를 걷습니다. 셋째인 중간 필라멘트는 힘을 견디는 밧줄입니다. 이 장은 각각을 소단위로 쌓아 올린 다음 그 위에 모터를 올립니다.</p>`,
    cam: { target: [ST.fil, 0.2, 0], az: -18, el: 10, dist: 26 }, lit: 'mt', look: {}, scene: 'fil',
    fig: "세 가지 필라멘트, 크기를 맞춰서",
  },
  {
    kicker: '5.1', title: "세 가지 필라멘트", sub: "액틴, 중간 필라멘트, 미세소관",
    body: `
      <p class="lede">각 필라멘트는 한 종류의 단백질 소단위가 많은 약한 결합으로 붙들린 중합체이므로, 가운데가 끊어지지 않고도 끝에서 소단위를 더하거나 잃을 수 있습니다.</p>
      <table class="data">
        <tr><th>필라멘트</th><th>너비</th><th>소단위</th><th>극성</th><th>모터</th></tr>
        ${M.FILAMENTS.map(x => `<tr><td>${x.name}</td><td>${x.d} nm</td><td>${x.sub}</td><td>${x.polar}</td><td>${x.motor}</td></tr>`).join('')}
      </table>
      <p><b>액틴 필라멘트</b>는 구형 액틴 두 가닥이 서로 꼬인 것으로, 필라멘트를 따라 소단위당 ${M.ACTIN_RISE} nm이므로 1마이크로미터에 약 ${big(M.ACTIN_PER_UM)}개의 소단위가 있습니다. 원형질막 아래의 피질, 미세융모, 기어가는 세포의 선단, 세포를 나누는 수축 고리를 이룹니다.</p>
      <p><b>미세소관</b>은 원사 ${M.MT.pf}개로 된 속이 빈 관이며, 각 원사는 길이 ${M.MT.dimer} nm인 αβ-튜불린 이량체가 한 줄로 늘어선 것입니다. 1마이크로미터에는 ${M.MT.pf} × 1,000/${M.MT.dimer} = ${big(M.MT_PER_UM)}개의 이량체가 들어 있습니다. 모든 이량체가 같은 방향을 향해 β-튜불린이 <b>플러스 끝</b> 쪽에 있으므로 관에는 극성이 있습니다. 미세소관은 중심체에서 방사상으로 뻗고, 방추체를 이루며, 먼 거리 수송의 선로가 됩니다.</p>
      <p><b>중간 필라멘트</b>는 긴 나선형 코일드 코일 단백질로 된 밧줄로, 엇갈려 배열되어 극성이 없고 모터도 없습니다. 가장 질깁니다. 피부와 털의 케라틴, 축삭의 신경 필라멘트, 핵막 아래의 핵 라민이 그 예입니다. 케라틴 5나 14의 돌연변이는 단순형 수포성 표피박리증으로 피부가 살짝 건드려도 물집이 생기게 하고, 라민 A의 돌연변이는 조로증을 일으킵니다.</p>`,
    cam: { target: [ST.fil, 0.2, 0], az: -10, el: 8, dist: 25 }, lit: 'mt', look: {}, scene: 'fil',
    fig: "액틴, 중간 필라멘트, 미세소관",
  },
  {
    kicker: '5.2', title: "액틴 조립", sub: "임계 농도와 트레드밀링",
    body: `
      <p class="lede">필라멘트의 끝은 자유 단량체 농도 <i>c</i>에 비례하는 속도로 소단위를 얻고, 일정한 속도로 잃습니다. 그 차이가 자라는 속도입니다.</p>
      <div class="eq">${tex(String.raw`\frac{dn}{dt} = k_{\text{on}}\,c - k_{\text{off}}, \qquad C_c = \frac{k_{\text{off}}}{k_{\text{on}}}`)}</div>
      <p><b>임계 농도</b> <i>C</i><sub>c</sub>보다 높으면 끝이 자라고, 낮으면 줄어듭니다. ATP-액틴의 경우(폴라드, 1986):</p>
      <table class="data">
        <tr><th>끝</th><th><i>k</i><sub>on</sub> (µM⁻¹ s⁻¹)</th><th><i>k</i><sub>off</sub> (s⁻¹)</th><th><i>C</i><sub>c</sub></th></tr>
        <tr><td>플러스 (가시 끝)</td><td>${M.ENDS.plus.kon}</td><td>${M.ENDS.plus.koff}</td><td>${f(M.CC_PLUS, 2)} µM</td></tr>
        <tr><td>마이너스 (뾰족 끝)</td><td>${M.ENDS.minus.kon}</td><td>${M.ENDS.minus.koff}</td><td>${f(M.CC_MINUS, 2)} µM</td></tr>
      </table>
      <p>소단위가 붙은 직후 ATP를 가수 분해하기 때문에 두 끝이 다릅니다. 두 임계 농도 사이에서는 플러스 끝은 자라고 마이너스 끝은 줄어듭니다. 그 사이의 어떤 한 농도에서는 얻는 양이 잃는 양과 정확히 같아서, 필라멘트는 소단위가 그 안을 흘러가는 동안 길이를 유지합니다. 이것이 <b>트레드밀링</b>입니다.</p>
      <div class="eq">${tex(String.raw`k^+_{\text{on}}c - k^+_{\text{off}} = k^-_{\text{off}} - k^-_{\text{on}}c \;\Rightarrow\; c = \frac{${M.ENDS.plus.koff} + ${M.ENDS.minus.koff}}{${M.ENDS.plus.kon} + ${M.ENDS.minus.kon}} = ${f(M.C_TREAD, 2)}\ \mu\text{M}`)}</div>
      <p>여기서 각 끝은 초당 소단위 ${f(M.FLUX, 2)}개를 교체합니다. 세포 안에서는 단백질들이 이를 조종합니다. 프로필린은 단량체를 플러스 끝에 공급하고, Arp2/3 복합체는 70°로 가지를 시작시키며, 포르민은 가지 없는 긴 다발을 만들고, 코필린은 오래된 ADP 필라멘트를 자르며, 캡핑 단백질은 플러스 끝을 막습니다. 기어가는 세포의 앞쪽에서는 막에 맞서 중합하는 가지 친 그물이 세포를 앞으로 밀어냅니다.</p>`,
    cam: { target: [ST.tread, 0.4, 0], az: 0, el: 3, dist: 26 }, lit: 'treadmill', look: {}, scene: 'tread',
    fig: "각 끝의 속도와 트레드밀링",
  },
  {
    kicker: '5.3', title: "동적 불안정성", sub: "자라고 무너지는 미세소관",
    body: `
      <p class="lede">미세소관은 일정한 길이에 머무르지 않습니다. 한동안 꾸준히 자라다가 갑자기 빠르게 줄어들고, 구조되어 다시 자라기도 합니다. 팀 미치슨과 마크 커슈너는 1984년 이것을 <b>동적 불안정성</b>이라고 이름 붙였습니다.</p>
      <p>스위치는 GTP입니다. 튜불린 이량체는 GTP를 지니고 붙었다가 곧 이를 가수 분해합니다. 성장이 가수 분해보다 빠른 동안 끝에는 <b>GTP 캡</b>이 남아 곧게 유지됩니다. 캡을 잃으면 그 아래에 있는, 휘어지기를 좋아하는 GDP-튜불린이 바깥으로 벗겨져 미세소관이 무너집니다. 이것이 <b>파국</b>입니다. 캡을 되찾는 것은 <b>구조</b>입니다.</p>
      <p>간기 세포에서의 전형적인 속도는 자랄 때 약 ${M.DYN.grow} µm/분, 줄어들 때 약 ${M.DYN.shrink} µm/분입니다(그림의 기록은 이 값을 쓰되 세부는 꾸민 것입니다). ${M.DYN.grow} µm/분으로 자라면 더해지는 길이는</p>
      <div class="eq">${tex(String.raw`\frac{${M.DYN.grow}\,000\ \text{nm/min}}{60\ \text{s/min} \times ${M.MT.dimer}\ \text{nm}} \times ${M.MT.pf} = ${big(M.DIMERS_S)}\ \text{dimers per second}`)}</div>
      <p>무작위성이 핵심입니다. 중심체에서 나온 미세소관은 모든 방향으로 세포를 더듬어 보고, 유사분열 중의 동원체처럼 끝을 안정시키는 것이 있는 곳에서만 살아남습니다. 여러 항암제가 이것을 얼리거나 막는 방식으로 작용합니다.</p>
      <table class="data">
        <tr><th>약물</th><th>작용</th><th>용도</th></tr>
        ${M.DRUGS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>분열하는 세포가 가장 큰 타격을 입습니다. 길이를 바꿀 수 없는 방추체는 염색체를 갈라놓을 수 없기 때문입니다.</p>`,
    cam: { target: [ST.dyn, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'lengthRecord', look: {}, scene: 'dyn',
    fig: "미세소관 하나의 일생",
  },
  {
    kicker: '5.4', title: "모터 단백질", sub: "키네신, 다이네인, 미오신",
    body: `
      <p class="lede">모터 단백질은 ATP를 필라멘트를 따라 걷는 걸음으로 바꿉니다. 각 모터는 선로에 결합하고, ATP를 가수 분해할 때 모양이 바뀌며, 놓아 주기를 늘 한 방향으로 되풀이합니다.</p>
      <table class="data">
        <tr><th>모터</th><th>선로</th><th>방향</th><th>하는 일</th></tr>
        <tr><td>키네신 (대부분)</td><td>미세소관</td><td>플러스 끝 쪽</td><td>축삭을 따라 바깥으로, 방추체</td></tr>
        <tr><td>다이네인</td><td>미세소관</td><td>마이너스 끝 쪽</td><td>세포체로 되돌아옴, 섬모</td></tr>
        <tr><td>미오신</td><td>액틴</td><td>(대부분) 플러스 끝 쪽</td><td>수축, 소낭 운반</td></tr>
      </table>
      <p><b>키네신-1</b>은 두 손을 번갈아 앞으로 내밀며 걷습니다. 두 머리가 번갈아 움직여, 뒤쪽 머리가 붙어 있는 머리를 지나 16 nm 앞으로 휘두르고, 그동안 화물은 ATP 하나당 ${M.KIN.step} nm, 튜불린 이량체 정확히 하나만큼 나아갑니다. 약 ${M.KIN.speed} µm/s에서는</p>
      <div class="eq">${tex(String.raw`\frac{${M.KIN.speed * 1000}\ \text{nm/s}}{${M.KIN.step}\ \text{nm per step}} = ${M.STEPS_S}\ \text{steps (and ATP) per second}`)}</div>
      <p>모터는 긴 세포에서 가장 중요합니다. 다리의 운동 신경 세포 축삭은 길이가 ${M.AXON.length / 1000} m나 될 수 있고, 그 단백질 거의 전부가 세포체에서 만들어집니다. 키네신에 의한 빠른 축삭 수송은 소낭을 하루 약 ${M.AXON.fast} mm 나르므로 전체 길이를 가는 데 ${f(M.FAST_DAYS)}일이 걸립니다. 세포골격 단백질의 느린 수송은 하루 약 ${M.AXON.slow} mm이므로 약 ${f(M.SLOW_YEARS)}년이 걸립니다.</p>
      <p>키네신 하나는 떨어지기 전에 약 백 걸음을 걸을 수 있어, 모터 하나가 소낭을 미세소관을 따라 수 마이크로미터 나를 수 있습니다. 더 크고 덜 규칙적인 다이네인은 흔히 여럿이 한 팀으로 일합니다.</p>`,
    cam: { target: [ST.kin, 0.6, 0], az: -10, el: 8, dist: 25 }, lit: 'kinesin', look: {}, scene: 'kin',
    fig: "플러스 끝으로 걷는 키네신",
  },
  {
    kicker: '5.5', title: "섬모", sub: "9 + 2 축사",
    body: `
      <p class="lede">섬모와 편모는 미세소관으로 된 채찍입니다. 그 중심부인 <b>축사</b>는 원생생물, 정자, 기도에서 모두 같습니다. 중앙의 한 쌍을 둘러싼 ${M.CIL.doublets}개의 이중 미세소관, 즉 “9 + 2” 배열입니다.</p>
      <p>각 이중 미세소관에는 다음 이중 미세소관 위를 마이너스 끝 쪽으로 걷는 <b>축사 다이네인</b> 팔이 줄지어 달려 있습니다. 이중 미세소관이 자유롭다면 서로 미끄러져 지나가겠지만, 넥신으로 연결되고 밑동에 고정되어 있어 그러지 못하므로 미끄러짐이 휘어짐으로 바뀝니다. 번갈아 반대쪽으로 휘면서 박동이 만들어지는데, 뻣뻣한 힘 행정과 말려 오르는 회복 행정이 있습니다.</p>
      <p>기도를 덮는 세포 하나에는 섬모 약 ${M.CILIA_PER_CELL}개가 있어 초당 약 ${M.CIL.beat}번 파도처럼 박동하며, 먼지와 세균이 붙잡힌 점액층을 목구멍 쪽으로 쓸어 올립니다.</p>
      <p><b>일차 섬모 운동 장애</b>(카르타게너 증후군)에서는 다이네인 팔에 결함이 있습니다. 환자는 만성 부비동염과 폐 감염을 앓고, 남성은 정자가 헤엄치지 못해 대체로 불임이며, 약 절반은 초기 배아의 섬모가 어느 쪽이 왼쪽인지를 정하므로 장기가 거울상 위치에 있습니다(내장 역위).</p>
      <p>사람의 거의 모든 세포에는 박동하지 않고 감지하는 단 하나의 <b>일차 섬모</b>(9 + 0, 중앙 한 쌍 없음, 모터 없음)도 있습니다. 이것은 헷지호그 같은 신호의 수용체를 모으고, 신장 세뇨관에서는 흐름을 감지합니다. 이것에 결함이 생기면 다낭성 신장병이 생깁니다.</p>`,
    cam: { target: [ST.cil, 0, 0], az: 0, el: 4, dist: 25 }, lit: 'axoneme', look: {}, scene: 'cil',
    fig: "축사와 박동",
  },
];

export const PLATES = {
  actin: { text: "액틴 소단위 두 가닥이 서로 꼬여 있으며, 플러스 (가시) 끝이 오른쪽에 있습니다.", facts: () => [['width', "7 nm"], ["µm당", `≈ 소단위 ${big(M.ACTIN_PER_UM)}개`]] },
  ifil: { text: "여덟 개의 코일드 코일 사량체가 밧줄처럼 꼬여 있습니다. 극성 없음, 모터 없음, 뛰어난 인장 강도.", facts: () => [['width', "10 nm"], ['examples', "케라틴, 비멘틴, 라민"]] },
  mt: { text: "αβ-튜불린(α는 회색, β는 흰색) 원사 열세 개가 속이 빈 중심을 둘러싸고 있으며, 플러스 끝이 오른쪽에 있습니다.", facts: () => [['width', "25 nm"], ['protofilaments', `${M.MT.pf}`], ["µm당 이량체", big(M.MT_PER_UM)]] },
  plusEnd: { text: "자유 ATP-액틴에 따른 가시 끝의 성장 속도: 붙고 떨어지는 것이 빠르며 임계 농도가 낮습니다.", facts: () => [['k_on', `${M.ENDS.plus.kon} µM⁻¹s⁻¹`], ['k_off', `${M.ENDS.plus.koff} s⁻¹`], ["Cc", `${f(M.CC_PLUS, 2)} µM`]] },
  minusEnd: { text: "뾰족 끝: 붙는 것이 더 느리고 임계 농도가 더 높습니다.", facts: () => [['k_on', `${M.ENDS.minus.kon} µM⁻¹s⁻¹`], ['k_off', `${M.ENDS.minus.koff} s⁻¹`], ["Cc", `${f(M.CC_MINUS, 2)} µM`]] },
  treadmill: { text: "트레드밀링 농도에서는 마이너스 끝에서 소단위가 하나 떠날 때마다 플러스 끝에 소단위(빨강, ATP-액틴)가 하나 붙습니다. 필라멘트는 길이를 유지하면서 움직입니다.", facts: () => [['concentration', `${f(M.C_TREAD, 2)} µM`], ['flux', `${f(M.FLUX, 2)} subunits/s`]] },
  centrosome: { text: "중심체: γ-튜불린 고리 복합체 구름 속의 중심립 한 쌍으로, 미세소관을 시작시키고 그 마이너스 끝을 붙잡습니다.", facts: () => [['nucleator', "γ-튜불린 고리 복합체"]] },
  dynMT: { text: "GTP 캡(빨강)을 지니고 자라는 미세소관. 캡이 없으면 원사가 말려 떨어져 나가며 빠르게 줄어듭니다.", facts: s => { const u = M.phase(s.c, M.DYN.run); return [['state', M.growing(u) ? 'growing' : M.lengthAt(u) > 0 ? 'shrinking' : 'gone'], ['length', `${f(M.lengthAt(u), 2)} µm`]]; } },
  lengthRecord: { text: "한 번의 실행 동안의 길이: 성장, 파국, 빠른 축소, 구조, 성장, 그리고 마지막 붕괴.", facts: () => [['growth', `${M.DYN.grow} µm/min`], ['shrinkage', `${M.DYN.shrink} µm/min`]] },
  track: { text: "미세소관 선로. 선은 8 nm의 튜불린 이량체 하나하나를 나타냅니다.", facts: () => [["플러스 끝", 'right']] },
  kinesin: { text: "키네신-1: 코일드 코일 줄기로 이어진 두 머리. ATP 하나가 뒤쪽 머리를 16 nm, 화물을 8 nm 움직입니다.", facts: s => [["걸은 걸음 수", `${M.kinStepAt(s.c) % 8}`], ['speed', `${M.KIN.speed} µm/s`], ["초당 걸음 수", `${M.STEPS_S}`]] },
  cargoVes: { text: "빠른 축삭 수송처럼 플러스 끝 쪽으로 운반되는 소낭.", facts: () => [["빠른 수송", `${M.AXON.fast} mm/day`], ["길이 1 m의 축삭을 따라", `${f(M.FAST_DAYS)} days`]] },
  axoneme: { text: "섬모막 안에서 두 개의 중앙 미세소관을 둘러싼 아홉 개의 이중 미세소관(A 소관과 B 소관).", facts: () => [['pattern', '9 + 2'], ["일차 섬모", '9 + 0']] },
  dyneinArms: { text: "각 이중 미세소관의 바깥쪽과 안쪽 다이네인 팔이 다음 이중 미세소관 위를 걷습니다. 연결된 이중 미세소관은 미끄러지는 대신 휘어집니다.", facts: () => [['direction', "마이너스 끝 쪽으로"]] },
  beat: { text: "운동성 섬모: 곧게 뻗는 힘 행정에 이어 말려 오르는 회복 행정으로 점액을 밀어 보냅니다.", facts: () => [["초당 박동 수", `≈ ${M.CIL.beat}`], ["기도 세포당 섬모 수", `≈ ${M.CILIA_PER_CELL}`]] },
};
