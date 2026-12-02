// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const conc = x => x < 0.01 ? `${x * 1000} µM` : `${x} mM`;

export const PAGES = [
  {
    kicker: "2장", title: "막과 막전위", sub: "이중층, 이온 기울기, 네른스트 식",
    body: `
      <p class="lede">모든 세포는 분자 두 겹 두께의 지방 막으로 싸여 있습니다. 이 막은 안쪽을 지키고, 알맞은 것만 통과시키며, 세포가 하는 일의 많은 부분을 움직이는 전압을 막 양쪽에 유지합니다.</p>
      <p>이 장은 막을 차근차근 쌓아 올립니다. 지질과 그 움직임, 지질에 박혀 있는 단백질, 소듐과 칼륨의 기울기를 만드는 펌프, 그리고 그 기울기를 모든 동물 세포의 휴지 전위로 바꾸는 전기화학을 다룹니다.</p>`,
    cam: { target: [ST.bilayer, 0, 0], az: -12, el: 22, dist: 30 }, lit: 'wanderer', look: {}, scene: 'bilayer',
    fig: "이중층 조각",
  },
  {
    kicker: '2.1', title: "지질 이중층", sub: "2차원 유체",
    body: `
      <p class="lede">인지질은 <b>양친매성</b>입니다. 친수성 머리 하나와 소수성 지방산 꼬리 둘을 가집니다. 물속에서는 아무 도움 없이 스스로 모여 두께 약 ${M.BI.thick} nm의 이중층을 이루고, 꼬리는 가운데에 숨습니다.</p>
      <p>두 층은 서로 다릅니다. 원형질막에서는 다음과 같습니다.</p>
      <table class="data">
        <tr><th>지질</th><th>위치</th><th>비고</th></tr>
        ${M.LIPIDS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>이 비대칭은 특정 지질을 반대쪽으로 옮기는 효소(플리파아제)가 유지합니다. 세포가 세포자살로 죽을 때는 포스파티딜세린이 바깥면에 나타나며, 이는 대식세포에게 먹으라고 알리는 신호입니다. 당지질은 바깥층에만 있습니다.</p>
      <p>한 층 안에서 지질은 자유롭게 움직입니다. 인지질은 이웃과 초당 약 10<sup>7</sup>번 자리를 바꿉니다. 가로 확산 계수는 약 <i>D</i> = ${M.BI.D} µm²/s이고, 2차원에서 시간 <i>t</i> 동안 떠도는 전형적인 거리는</p>
      <div class="eq">${tex(String.raw`r_{\text{rms}} = \sqrt{4Dt} = \sqrt{4 \times ${M.BI.D} \times 1}\ \mu\text{m} = ${M.RMS_1S}\ \mu\text{m in one second}`)}</div>
      <p>이므로 지름 20 µm의 세포를 가로지르는 데 약 ${M.CELL_CROSS}초가 걸립니다. 한 층에서 다른 층으로 넘어가는 것(플립플롭)은 드뭅니다. 극성 머리가 기름기 있는 중심부를 지나야 하므로, 플리파아제가 없으면 대부분의 인지질에서 한 달에 한 번도 일어나지 않습니다.</p>
      <p>유동성은 꼬리에 달려 있습니다. 짧은 꼬리와 <i>cis</i> 이중 결합(꺾임)은 이중층을 유동적으로 유지하고, 긴 포화 꼬리는 빽빽하게 쌓여 이중층을 굳게 합니다. 동물 원형질막에서 인지질 하나당 약 한 분자 있는 콜레스테롤은 틈을 메워 이중층을 덜 변형되고 덜 투과되게 만듭니다.</p>`,
    cam: { target: [ST.bilayer, 0, 0], az: 0, el: 25, dist: 27 }, lit: 'wanderer', look: {}, scene: 'bilayer',
    fig: "자기 층 안에서 돌아다니는 지질",
  },
  {
    kicker: '2.2', title: "막 단백질", sub: "단백질이 이중층에 자리 잡는 방식",
    body: `
      <p class="lede">지질은 장벽을 만들고, 단백질은 수송, 신호 전달, 고정 같은 일을 합니다. 질량으로는 원형질막의 약 절반이 단백질입니다.</p>
      <p><b>내재성</b>(막 관통) 단백질은 이중층을 가로지릅니다. 막을 가로지르는 부분은 극성인 뼈대를 기름기 있는 중심부로부터 숨겨야 하며, 이를 두 가지 방법 중 하나로 합니다. <b>α 나선</b>은 자신의 뼈대끼리 수소 결합을 하며, 잔기 하나가 축을 따라 ${M.HELIX.rise} nm씩 더하므로 소수성 중심부 ${M.HELIX.core} nm를 가로지르려면</p>
      <div class="eq">${tex(String.raw`\frac{${M.HELIX.core}\ \text{nm}}{${M.HELIX.rise}\ \text{nm per residue}} = ${M.RESIDUES}\ \text{residues}`)}</div>
      <p>주로 소수성인 잔기가 필요합니다. 단백질은 한 번 가로지르거나(단일 통과, 많은 수용체처럼) 여러 번 가로지릅니다(다중 통과: G 단백질 연결 수용체의 일곱 나선). <b>β-배럴</b>은 β 가닥을 원통으로 말아 놓은 것으로, 세균과 미토콘드리아 외막의 포린이 그 예입니다.</p>
      <p><b>소수성 곡선</b>은 서열만으로 나선을 찾아냅니다. 각 잔기의 소수성을 약 ${M.HYD.window}개 잔기의 창에서 평균 내고, 기준값(카이트–둘리틀 척도에서 약 ${M.HYD.threshold}) 위로 올라가는 구간을 찾습니다. 그림의 단백질은 가상의 예인데 그런 구간이 하나 있으므로 아마 단일 통과일 것입니다.</p>
      <p><b>말초</b> 단백질은 표면이나 다른 단백질에 결합하며 소금물로 씻으면 떨어집니다. <b>지질 고정</b> 단백질은 지방산이나 GPI 닻에 매달려 있습니다. 내재성 단백질은 소수성 구간 주위에서 지질을 대신하는 세제가 필요합니다. 원형질막의 바깥면은 단백질과 지질에 붙은 당으로 덮여 있으며, 이를 당질 피질(글리코칼릭스)이라 합니다.</p>`,
    cam: { target: [ST.prot, 0.4, 0], az: -8, el: 10, dist: 30 }, lit: 'hydropathy', look: {}, scene: 'prot',
    fig: "막에 자리 잡는 네 가지 방식",
  },
  {
    kicker: '2.3', title: "이온 기울기", sub: "Na⁺/K⁺ 펌프",
    body: `
      <p class="lede">세포의 안과 밖은 서로 다른 용액입니다. 포유류의 전형적인 농도는 다음과 같습니다.</p>
      <table class="data">
        <tr><th>이온</th><th>바깥</th><th>안</th></tr>
        ${Object.entries(M.IONS).map(([k, v]) => `<tr><td>${k}</td><td>${conc(v.out)}</td><td>${conc(v.in)}</td></tr>`).join('')}
      </table>
      <p>소듐과 칼륨의 기울기는 <b>Na⁺/K⁺ 펌프</b>(Na⁺/K⁺-ATPase)가 만듭니다. 이것은 <b>P형 펌프</b>로, ATP로 스스로를 인산화하고 그 인산기가 결합 부위가 어느 쪽을 향할지를 바꿉니다. 한 번의 순환은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`3\,\text{Na}^+_{\text{in}} + 2\,\text{K}^+_{\text{out}} + \text{ATP} \longrightarrow 3\,\text{Na}^+_{\text{out}} + 2\,\text{K}^+_{\text{in}} + \text{ADP} + \text{P}_i`)}</div>
      <p>들어오는 전하 둘마다 나가는 전하는 셋이므로 펌프 자체가 작은 전류를 만듭니다. 이를 <b>전류 생성적</b>이라 하며, 한 번 순환할 때마다 양전하 ${M.NET_CHARGE}개가 빠져나갑니다. 전형적인 동물 세포 ATP의 ${M.PUMP.share}를 쓰며, 신경 세포에서는 더 많이 씁니다. 우아바인과 디곡신이 이것을 막습니다.</p>
      <p>기울기는 저장된 에너지입니다. 다시 밀려드는 Na⁺는 <b>짝지음 수송체</b>를 움직입니다. 장 상피의 Na⁺–포도당 공동 수송체는 포도당을 자체 기울기를 거슬러 나르고, Na⁺–Ca²⁺ 교환체는 Ca²⁺를 밖으로 밀어냅니다. 칼슘은 자체 펌프들로 안쪽이 10,000배 낮게 유지되어, 적은 양의 Ca²⁺ 유입도 신호로 쓰일 수 있습니다.</p>`,
    cam: { target: [ST.pump, 0, 0], az: -10, el: 8, dist: 28 }, lit: 'pump', look: {}, scene: 'pump',
    fig: "작동하는 Na⁺/K⁺ 펌프",
  },
  {
    kicker: '2.4', title: "네른스트 전위", sub: "기울기와 전압이 균형을 이룰 때",
    body: `
      <p class="lede">막이 K⁺만 투과시킨다고 해 봅시다. K⁺는 기울기를 따라 밖으로 새어 나가며 양전하를 가져가고, 안쪽은 음이 되다가, 전압이 K⁺를 기울기가 밀어내는 만큼 세게 되끌어당기는 지점에 이릅니다.</p>
      <p>그 균형이 이온의 <b>평형 전위</b>이며, 네른스트 식(바깥에 대한 안쪽)으로 구합니다.</p>
      <div class="eq">${tex(String.raw`E = \frac{RT}{zF}\ln\frac{[\text{ion}]_{\text{out}}}{[\text{ion}]_{\text{in}}} = \frac{${f(M.SLOPE)}\ \text{mV}}{z}\log_{10}\frac{[\text{ion}]_{\text{out}}}{[\text{ion}]_{\text{in}}}\quad (37\ ^\circ\text{C})`)}</div>
      <p>2.3절의 농도에서는 다음과 같습니다.</p>
      <table class="data">
        <tr><th>이온</th><th><i>z</i></th><th>바깥/안</th><th><i>E</i></th></tr>
        ${Object.entries(M.IONS).map(([k, v]) => `<tr><td>${k}</td><td>${v.z > 0 ? '+' : '−'}${Math.abs(v.z)}</td><td>${big(v.out / v.in) || f(v.out / v.in, 3)}</td><td>${f(M.E[k], 0)} mV</td></tr>`).join('')}
      </table>
      <p>전압을 만드는 데 필요한 이온은 아주 적습니다. 막은 약 ${M.CAP * 1e6} µF/cm²의 축전기이고, 지름 20 µm 세포가 −70 mV일 때 갈라놓는 전하는 약 ${f(M.IONS_MOVED / 1e6)}백만 개의 이온에 해당하는데, 안쪽의 K⁺ 약 ${f(M.K_HELD / 1e11)} × 10<sup>11</sup>개와 비교하면 100,000개 중 약 ${f(M.IONS_MOVED / M.K_HELD * 1e5)}개입니다. 농도는 측정될 만큼 변하지 않습니다.</p>
      <p>그림에서 바깥 K⁺ 농도는 안쪽과 같은 값에서 XX까지 낮아집니다. 열 배 단계마다 <i>E</i><sub>K</sub>가 ${f(M.SLOPE)} mV씩 움직입니다.</p>`,
    cam: { target: [ST.nernst, 0, 0], az: 0, el: 3, dist: 29 }, lit: 'nernstLine', look: {}, scene: 'nernst',
    fig: "K⁺ 비율에 따른 E_K",
  },
  {
    kicker: '2.5', title: "휴지 전위", sub: "골드만 식",
    body: `
      <p class="lede">실제 막은 이온을 하나 이상 새게 하므로 전압은 그 이온들의 평형 전위 사이에서 정해지며, 가장 잘 투과시키는 이온의 값에 가장 가깝습니다.</p>
      <p><b>골드만–호지킨–카츠 식</b>은 각 이온을 투과도 <i>P</i>로 가중합니다(음이온은 안과 밖을 바꿔 넣습니다).</p>
      <div class="eq">${tex(String.raw`V_m = ${f(M.SLOPE)}\ \text{mV}\,\log_{10}\frac{P_K[\text{K}^+]_o + P_{Na}[\text{Na}^+]_o + P_{Cl}[\text{Cl}^-]_i}{P_K[\text{K}^+]_i + P_{Na}[\text{Na}^+]_i + P_{Cl}[\text{Cl}^-]_o}`)}</div>
      <p>휴지 상태에서는 K⁺ 누출 통로가 우세해서 <i>P</i><sub>K</sub> : <i>P</i><sub>Na</sub> : <i>P</i><sub>Cl</sub> ≈ ${M.P.K} : ${M.P.Na} : ${M.P.Cl}입니다. 2.3절의 농도를 쓰면</p>
      <div class="eq">${tex(String.raw`V_m = ${f(M.SLOPE)}\log_{10}\frac{${M.IONS['K⁺'].out} + ${M.P.Na}(${M.IONS['Na⁺'].out}) + ${M.P.Cl}(${M.IONS['Cl⁻'].in})}{${M.IONS['K⁺'].in} + ${M.P.Na}(${M.IONS['Na⁺'].in}) + ${M.P.Cl}(${M.IONS['Cl⁻'].out})} = ${f(M.VREST)}\ \text{mV}`)}</div>
      <p><i>E</i><sub>K</sub>(${f(M.EK, 0)} mV)에 가깝지만 Na⁺ 누출로 조금 올라갑니다. 그림은 <i>P</i><sub>Na</sub>/<i>P</i><sub>K</sub>를 백분의 일에서 백까지 바꿉니다. 전압은 <i>E</i><sub>K</sub> 근처에서 <i>E</i><sub>Na</sub> 근처로 올라갑니다. 활동 전위가 바로 이것입니다. 전압 개폐 Na⁺ 통로가 열리면 <i>P</i><sub>Na</sub>이 <i>P</i><sub>K</sub>의 약 20배로 뛰고, 막은 약 ${f(M.VPEAK, 0)} mV까지 흔들렸다가 K⁺ 통로가 열려 되돌아옵니다.</p>
      <p>펌프가 휴지 전위를 직접 만들지는 않습니다(전류 생성적 몫은 몇 밀리볼트). 누출 통로가 전압으로 바꾸는 기울기를 유지해 줄 뿐입니다.</p>`,
    cam: { target: [ST.ghk, 0, 0], az: 0, el: 3, dist: 28 }, lit: 'goldman', look: {}, scene: 'ghk',
    fig: "투과도에 따른 전압",
  },
  {
    kicker: '2.6', title: "이온 통로", sub: "한 번에 하나씩 열리는 관문 달린 구멍",
    body: `
      <p class="lede">통로는 한 종류의 이온을 열렸을 때 빠르게 통과시키는 물이 찬 구멍입니다. 통로는 무작위로 열리고 닫히지만 그 확률은 <b>관문</b>(게이트)이 정합니다.</p>
      <table class="data">
        <tr><th>여는 신호</th><th>예</th></tr>
        <tr><td>전압</td><td>활동 전위의 Na⁺ 통로와 K⁺ 통로</td></tr>
        <tr><td>리간드</td><td>근육의 아세틸콜린 수용체</td></tr>
        <tr><td>늘어남</td><td>귀의 유모 세포와 촉각의 통로(Piezo)</td></tr>
      </table>
      <p>K⁺ 통로의 <b>선택 필터</b>는 뼈대의 카르보닐 산소들이 고리를 이룬 것으로, K⁺가 들어오며 잃는 물을 대신하도록 간격이 맞춰져 있습니다. 더 작은 Na⁺는 여기에 잘 맞지 않아 들어오지 못하므로, 이 통로는 K⁺를 Na⁺보다 약 10,000배 더 잘 통과시킵니다(로더릭 매키넌, 2003년 노벨 화학상).</p>
      <p><b>패치 클램프</b>(에르빈 네어와 베르트 자크만, 1991년 노벨상)는 통로 하나가 든 막 조각 위에 유리 피펫을 밀착시켜 그 전류를 기록합니다. 전류는 0과 일정한 크기 사이를 오갑니다. 그 크기는 구동력 <i>V</i> − <i>E</i>에 대한 옴의 법칙을 따릅니다. 전도도 ${M.CH.g * 1e12} pS인 K⁺ 통로를 ${M.CH.V * 1000} mV로 유지하면:</p>
      <div class="eq">${tex(String.raw`i = \gamma (V - E_K) = ${M.CH.g * 1e12}\ \text{pS} \times (${M.CH.V * 1000} - (${f(M.EK, 0)}))\ \text{mV} \approx ${f(M.I1 * 1e12, 2)}\ \text{pA}`)}</div>
      <p>이는 초당 약 ${f(M.PER_S / 1e6)}백만 개의 K⁺ 이온(<i>i</i>/<i>e</i>)에 해당합니다. 그림의 가상 기록에서 통로는 시간의 ${f(M.P_OPEN * 100, 0)}% 동안 열려 있습니다. 세포의 전류는 이런 통로 수천 개를 합한 것입니다.</p>`,
    cam: { target: [ST.chan, 0, 0], az: 0, el: 6, dist: 29 }, lit: 'record', look: {}, scene: 'chan',
    fig: "통로 하나, 전류 하나",
  },
];

export const PLATES = {
  bilayer: { text: "머리는 양쪽에서 물을 향하고 꼬리는 가운데서 만납니다. 지질은 각 층 안에서 흔들리며 자리를 바꿉니다.", facts: () => [['thickness', `${M.BI.thick} nm`], ['flip-flop', "플리파아제 없이는 드묾"]] },
  wanderer: { text: "바깥층에서 확산하는 붉은 인지질과 안쪽층에서 확산하는 푸른 인지질. 어느 쪽도 층을 바꾸지 않습니다.", facts: () => [['D', `${M.BI.D} µm²/s`], ["1초 동안", `≈ ${M.RMS_1S} µm`], ["20 µm를 가로지르려면", `≈ ${M.CELL_CROSS}초`]] },
  single: { text: "주로 소수성인 잔기로 된 α 나선 하나가 이중층을 한 번 가로지릅니다.", facts: () => [["가로지르는 데 필요한 잔기", `≈ ${M.RESIDUES}`], ["잔기당 상승 거리", `${M.HELIX.rise} nm`]] },
  multi: { text: "G 단백질 연결 수용체처럼 다발을 이룬 일곱 나선. 고리가 번갈아 반대쪽 면에서 나선들을 잇습니다.", facts: () => [['crossings', '7']] },
  betabarrel: { text: "β 가닥이 나란히 수소 결합을 하며 배럴로 말립니다. 바깥을 향한 잔기는 소수성입니다.", facts: () => [["쓰이는 곳", "외막의 포린"]] },
  periph: { text: "다른 단백질이나 지질 머리 부분에 의해 세포질 쪽 면에 붙어 있으며, 소금물로 씻으면 떨어집니다.", facts: () => [["이중층을 가로지름", 'no']] },
  hydropathy: { text: "슬라이딩 창으로 평균 낸 소수성. 기준값 위의 구간이 막을 가로지르는 나선일 가능성이 큽니다. 이 단백질은 가상입니다.", facts: s => { const i = Math.round(M.HYD.n * M.phase(s.c, M.PROT.run)); return [['residue', `${i}`], ['hydropathy', f(M.hydro(i), 2)], ['threshold', `${M.HYD.threshold}`]]; } },
  pump: { text: "한 번의 순환: Na⁺ 3개가 안쪽에서 결합하고, ATP가 펌프를 인산화하며, 펌프가 바깥쪽으로 돌아 이들을 내보내고, K⁺ 2개가 결합하고, 인산기가 떨어지며, 다시 돌아옵니다.", facts: s => [['step', M.pumpStep(s.c)], ['cycles', `${M.pumpCycles(s.c)}`], ["한 번 순환할 때 나가는 알짜 전하", `+${M.NET_CHARGE}`]] },
  gradients: { text: "결과: Na⁺(빨강)는 바깥에, K⁺(파랑)는 안쪽에 모입니다.", facts: () => [['Na⁺', `바깥 ${M.IONS['Na⁺'].out}, 안 ${M.IONS['Na⁺'].in} (mM)`], ['K⁺', `바깥 ${M.IONS['K⁺'].out}, 안 ${M.IONS['K⁺'].in} (mM)`]] },
  nernstLine: { text: "K⁺ 기울기와 정확히 균형을 이루는 전압: 체온에서 10배 비율마다 61.5 mV.", facts: s => { const r = M.ratioAt(s.c); return [['out/in', f(r, 3)], ['E_K', `${f(M.SLOPE * Math.log10(r))} mV`]]; } },
  kSides: { text: "K⁺만 통과시키는 막. 안쪽 K⁺는 140 mM이고 바깥은 그보다 낮습니다.", facts: s => [['outside', `${f(140 * M.ratioAt(s.c))} mM`], ['inside', "140 mM"]] },
  equilibria: { text: "K⁺와 Na⁺가 각각 평형에 있게 되는 전위.", facts: () => [['E_K', `${f(M.EK)} mV`], ['E_Na', `${f(M.ENA)} mV`]] },
  goldman: { text: "P_Na/P_K가 바뀔 때의 골드만 전압: K⁺가 우세하면 E_K 근처, Na⁺가 우세하면 E_Na 근처.", facts: s => { const p = M.pNaAt(s.c); return [['P_Na/P_K', f(p, 2)], ['V_m', `${f(M.ghk(p))} mV`], ["정지 상태", `${f(M.VREST)} mV`]]; } },
  channel: { text: "중앙의 구멍을 네 개의 소단위가 둘러싸고 있으며, 아래의 관문이 무작위로 열리고 닫힙니다.", facts: s => [['state', M.isOpen(M.phase(s.c, M.CH.run)) ? 'open' : 'shut'], ['conductance', `${M.CH.g * 1e12} pS`]] },
  record: { text: "시간에 따른 통로 하나의 전류: 열려 있을 때 약 1 pA, 닫혀 있을 때 0.", facts: () => [["열린 상태의 전류", `${f(M.I1 * 1e12, 2)} pA`], ["초당 이온 수", `${f(M.PER_S / 1e6)} million`], ['open', `시간의 ${f(M.P_OPEN * 100, 0)}%`]] },
};
