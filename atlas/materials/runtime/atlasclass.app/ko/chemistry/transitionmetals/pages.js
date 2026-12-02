// The chapter, page by page (IB Chemistry Structure 3.1, HL: transition elements): text on the left, and for the figure
// on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 0) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const P = el => M.P3.find(p => p.el === el), D = el => M.DROW.find(d => d.el === el);
const H2O = M.CR[1], NH3 = M.CR[2];
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} \\times 10^{${e}}`; };
const E575 = M.H_PLANCK * M.C_LIGHT / (H2O.nm * 1e-9);

export const PAGES = [
  {
    kicker: "12장", title: "전이 원소", sub: "부준위, 착물, 색",
    body: `
      <p class="lede">전이 원소는 원자나 이온의 d 부껍질이 부분적으로만 채워진 d 블록 금속입니다. 이 한 가지 특징으로 산화 상태가 여러 가지이고, 착이온을 만들고, 색이 있는 화합물을 만들며, 흔히 자성을 띠는 이유가 설명됩니다.</p>
      <p>그림에서 구리(II) 이온은 물 분자 여섯 개를 모으고, 각 분자가 전자 한 쌍을 내놓습니다. 그다음 염화 이온 네 개가 그 자리를 차지하고, 이어서 은 이온이 암모니아 분자 둘을 붙잡습니다. 착이온 셋, 모양 셋입니다.</p>
      <p>IB 화학 상급(HL) 과정인 이 장은 첫 번째 이온화 에너지에서 부껍질의 증거를 확인하는 것으로 시작해, d 블록의 첫째 줄을 따라갑니다. 전자 배치, 산화 상태, 착이온, 그 착물에 색이 있는 이유, 그리고 일부가 자기장 쪽으로 끌리는 이유를 차례로 봅니다.</p>`,
    cam: { target: [ST.cplx, 0.1, 0], az: 24, el: 14, dist: 19 }, lit: 'coordBonds', look: {}, scene: 'cplx',
    fig: "세 가지 착이온",
  },
  {
    kicker: "구조 3.1 · IB 화학 HL", title: "이온화 에너지의 낮아짐", sub: "부준위의 증거",
    body: `
      <p class="lede">3주기에서는 핵전하가 커지는 동안 떼어 내는 전자가 같은 껍질에 있으므로 첫째 이온화 에너지가 증가합니다. 그런데 두 번 감소합니다. 마그네슘에서 알루미늄으로 갈 때, 그리고 인에서 황으로 갈 때입니다.</p>
      <p><b>Mg → Al</b> (${P("Mg").ie} → ${P('Al').ie} kJ mol<sup>−1</sup>, ${M.DIPS.Al} 감소). 마그네슘의 바깥 전자는 3s<sup>2</sup>이고, 알루미늄에서 처음 떼어 내는 전자는 3p<sup>1</sup>입니다. 3p 부껍질은 3s보다 에너지가 높고, 3p 전자는 3s 전자에 일부 가려지므로 떼어 내기 쉽습니다.</p>
      <p><b>P → S</b> (${P('P').ie} → ${P('S').ie} kJ mol<sup>−1</sup>, ${M.DIPS.S} 감소). 인은 3p<sup>3</sup>으로 3p 오비탈마다 전자가 하나씩 있습니다. 황의 네 번째 3p 전자는 이미 채워진 오비탈에서 짝을 지어야 합니다. 짝지은 전자 사이의 반발 때문에 떼어 내기 더 쉽습니다.</p>
      <p>껍질이 하나의 에너지 준위라면 두 감소 중 어느 것도 일어나지 않을 것입니다. 이는 각 껍질이 <b>부껍질</b>(s, p, d…)로 나뉘고, 각 부껍질이 전자를 두 개씩 담는 오비탈의 모음이라는 증거입니다. 2주기의 Be에서 B로, N에서 O로 갈 때도 같은 양상이 나타납니다.</p>`,
    cam: { target: [ST.ie, 0.2, 0], az: 0, el: 6, dist: 28 }, lit: 'dips', look: {}, scene: 'ie',
    fig: "3주기: 오르다가 두 번 내려갑니다",
  },
  {
    kicker: "구조 3.1 · IB 화학 HL", title: "d 블록의 첫 번째 줄", sub: "4s 다음에 3d가 채워집니다",
    body: `
      <p class="lede">스칸듐(<i>Z</i> = 21)에서 아연(<i>Z</i> = 30)까지는 4s가 채워진 뒤 전자가 3d 부껍질로 들어갑니다. Sc는 [Ar] 3d<sup>1</sup> 4s<sup>2</sup>에서 Zn은 [Ar] 3d<sup>10</sup> 4s<sup>2</sup>까지입니다.</p>
      <p>두 원자는 이 규칙을 깹니다. 크로뮴은 3d<sup>4</sup> 4s<sup>2</sup>이 아니라 ${M.config(D("Cr"))}이고, 구리는 3d<sup>9</sup> 4s<sup>2</sup>이 아니라 ${M.config(D("Cu"))}입니다. 3d와 4s의 에너지가 매우 가까워서, 3d 부껍질이 반만 차거나 완전히 찬 배치가 에너지가 더 낮습니다.</p>
      <p>이 원자들이 이온이 될 때는 <b>4s 전자가 먼저 떨어져 나갑니다</b>. 3d가 채워지고 나면 4s가 에너지가 더 높은 바깥 부껍질이기 때문입니다.</p>
      <div class="eq">${tex(String.raw`\text{Fe: [Ar]}\,3d^6\,4s^2 \;\rightarrow\; \text{Fe}^{2+}\text{: [Ar]}\,3d^6 \;\rightarrow\; \text{Fe}^{3+}\text{: [Ar]}\,3d^5`)}</div>
      <p>따라서 첫째 줄 이온들은 3d 전자의 수만 다르고, d<sup><i>n</i></sup>이라는 그 수가 색과 자성을 결정합니다.</p>`,
    cam: { target: [ST.dblock, -0.4, 0], az: 0, el: 6, dist: 24 }, lit: 'dBoxes', look: {}, scene: 'dblock',
    fig: "스칸듐에서 아연까지",
  },
  {
    kicker: "구조 3.1 · IB 화학 HL", title: "전이 원소의 조건", sub: "덜 채워진 d 부준위",
    body: `
      <p class="lede"><b>전이 원소</b>는 원자나 흔한 이온 중 하나에서 d 부껍질이 완전히 채워지지 않은 원소입니다.</p>
      <p>스칸듐(3d<sup>1</sup>)은 유일한 이온 Sc<sup>3+</sup>에 d 전자가 없어도 원자 기준으로 전이 원소에 해당합니다. 아연은 해당하지 않습니다. 원자가 3d<sup>10</sup> 4s<sup>2</sup>이고 유일한 이온 Zn<sup>2+</sup>도 3d<sup>10</sup>입니다. 아연 화합물은 흰색이고 아연의 산화 상태는 하나뿐입니다.</p>
      <p>완전히 채워지지 않은 d 부껍질이 다음과 같은 특징적인 성질을 줍니다.</p>
      <ul><li><b>다양한 산화 상태</b>(다음 페이지)</li>
      <li><b>착이온</b>: 리간드가 금속 이온과 결합</li>
      <li><b>색이 있는 화합물</b>: 갈라진 d 오비탈 사이의 전자 전이 때문</li>
      <li><b>촉매 작용</b>: 하버 공정의 Fe, 접촉 공정의 V<sub>2</sub>O<sub>5</sub>, 수소화의 Ni, H<sub>2</sub>O<sub>2</sub>를 분해하는 MnO<sub>2</sub></li>
      <li><b>자성</b>: 홀전자 d 전자 때문</li></ul>
      <p>다른 금속처럼 밀도가 높고 단단하며 녹는점이 높고, 4s와 3d 양쪽에서 나온 비편재 전자를 가집니다.</p>`,
    cam: { target: [ST.dblock + 1.0, -0.8, 0], az: 0, el: 6, dist: 20 }, lit: 'zinc', look: {}, scene: 'dblock',
    fig: "예외인 아연",
  },
  {
    kicker: "구조 3.1 · IB 화학 HL", title: "여러 가지 산화 상태", sub: "에너지가 비슷한 4s와 3d 전자",
    body: `
      <p class="lede">4s와 3d 부껍질은 에너지가 가까워서, 전이 원소는 서로 다른 수의 전자를 잃고 안정한 이온이나 화합물을 만들 수 있습니다. 즉 산화 상태가 여러 가지입니다.</p>
      <p>모두 4s 전자 두 개를 잃은 +2를 나타냅니다(항상 +3인 스칸듐은 예외). 스칸듐에서 망가니즈까지는 최고 산화 상태가 4s와 3d 전자의 총수와 같습니다. Sc +3, Ti +4, V +5, Cr +6, Mn +7. 망가니즈 이후에는 커지는 핵전하가 3d 전자를 더 단단히 붙잡아서 흔한 최고 상태가 낮아집니다.</p>
      <p>높은 산화 상태는 보통 금속이 산소와 결합한 산화물과 옥소 음이온에서 나타납니다. MnO<sub>4</sub><sup>−</sup>에서 Mn은 +7이고 Cr<sub>2</sub>O<sub>7</sub><sup>2−</sup>에서 Cr은 +6입니다.</p>
      <p><b>예.</b> KMnO<sub>4</sub>에서 K는 +1이고 O는 각각 −2이므로</p>
      <div class="eq">${tex(String.raw`+1 + x + 4(-2) = 0 \quad\Rightarrow\quad x = +7`)}</div>`,
    cam: { target: [ST.ox, 0, 0], az: 0, el: 6, dist: 27 }, lit: 'oxMarker', look: {}, scene: 'ox',
    fig: "Sc에서 Zn까지의 산화 상태",
  },
  {
    kicker: "구조 3.1 · IB 화학 HL", title: "착이온", sub: "리간드와 배위 결합",
    body: `
      <p class="lede"><b>착이온</b>은 중심 금속 이온이 <b>리간드</b>라고 부르는 주변 분자나 이온과 결합한 것입니다. 각 리간드는 비공유 전자쌍을 금속 이온의 빈 오비탈에 내놓아 <b>배위 결합</b>(배위 공유 결합)을 만듭니다.</p>
      <p>리간드는 루이스 염기이고 금속 이온은 루이스 산입니다. 흔한 리간드는 H<sub>2</sub>O, NH<sub>3</sub>, Cl<sup>−</sup>, OH<sup>−</sup>, CN<sup>−</sup>입니다.</p>
      <p><b>배위수</b>는 금속 이온에 대한 배위 결합의 수입니다. 이것이 모양을 정합니다. 6은 [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>처럼 팔면체, 4는 [CuCl<sub>4</sub>]<sup>2−</sup>처럼 정사면체 또는 평면 사각형, 2는 [Ag(NH<sub>3</sub>)<sub>2</sub>]<sup>+</sup>처럼 직선형입니다.</p>
      <p>착물의 전하는 금속 이온의 전하와 리간드의 전하를 더한 값입니다. <b>예.</b> [Fe(CN)<sub>6</sub>]<sup>3−</sup>:</p>
      <div class="eq">${tex(String.raw`x + 6(-1) = -3 \quad\Rightarrow\quad x = +3`)}</div>
      <p>따라서 철(III)을 포함합니다. [CuCl<sub>4</sub>]<sup>2−</sup>에서는 ${M.CPLX[1].charge} = <i>x</i> + 4(−1)이므로 구리는 +${M.oxOf(M.CPLX[1])}이며, 물 리간드가 중성인 [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>와 같습니다.</p>`,
    cam: { target: [ST.cplx, 0.1, 0], az: 24, el: 14, dist: 19 }, lit: 'metalIon', look: {}, scene: 'cplx',
    fig: "리간드가 들어가고 나갑니다",
  },
  {
    kicker: "구조 3.1 · IB 화학 HL", title: "d 오비탈의 갈라짐", sub: "리간드가 두 에너지 준위를 만듭니다",
    body: `
      <p class="lede">자유 이온에서는 다섯 개의 d 오비탈의 에너지가 같습니다. 착물에서는 리간드의 전자쌍이 d 전자를 밀어내는데, 오비탈에 따라 더 세게 밀어내므로 d 오비탈이 두 준위로 <b>갈라집니다</b>.</p>
      <p>팔면체 착물에서는 오비탈 둘이 리간드를 정면으로 향해 에너지가 오르고, 셋은 리간드 사이를 향해 내려갑니다. 두 준위 사이의 간격이 갈라짐 에너지 Δ<sub>o</sub>입니다.</p>
      <p>낮은 준위에 전자가 있고 높은 준위에 빈자리가 있으면, 간격과 에너지가 같은 광자를 흡수해 전자가 올라갈 수 있습니다. <i>E</i> = <i>hc</i>/λ. 그림은 Cr<sup>3+</sup>(d<sup>3</sup>)를 보여 줍니다.</p>
      <p><b>예.</b> [Cr(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup>는 약 ${f(H2O.nm)} nm에서 가장 강하게 흡수합니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= \frac{(6.63\times10^{-34})(3.00\times10^{8})}{${f(H2O.nm)}\times10^{-9}} = ${sci(E575)}\ \text{J} \\ \Delta_o &= ${sci(E575)} \times 6.02\times10^{23} = ${f(M.kJ(H2O.nm))}\ \text{kJ mol}^{-1}\end{aligned}`)}</div>
      <p>d 전자가 없는 이온(Sc<sup>3+</sup>, d<sup>0</sup>)이나 d 부껍질이 가득 찬 이온(Zn<sup>2+</sup>, Cu<sup>+</sup>, d<sup>10</sup>)은 이 전이를 할 수 없으므로 그 화합물은 무색이거나 흰색입니다.</p>`,
    cam: { target: [ST.split - 3.2, 0, 0], az: 0, el: 6, dist: 18 }, lit: 'gap', look: {}, scene: 'split',
    fig: "다섯 오비탈이 두 준위가 됩니다",
  },
  {
    kicker: "구조 3.1 · IB 화학 HL", title: "착물의 색", sub: "흡수되는 빛과 눈에 보이는 빛",
    body: `
      <p class="lede">착물은 에너지가 Δ<sub>o</sub>와 같은 파장의 빛을 흡수합니다. 우리가 보는 색은 남은 빛, 즉 흡수된 색의 <b>보색</b>이며 색상환에서 반대편에 있습니다.</p>
      <p>[Cr(H<sub>2</sub>O)<sub>6</sub>]<sup>3+</sup>는 노란색 영역인 ${f(H2O.nm)} nm 부근을 흡수하므로 용액이 보라색으로 보입니다. [Cr(NH<sub>3</sub>)<sub>6</sub>]<sup>3+</sup>는 파란색 영역인 ${f(NH3.nm)} nm 부근을 흡수하므로 주황빛 노란색으로 보입니다. [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>는 주황색과 빨간색을 흡수하기 때문에 구리(II) 용액이 파랗습니다.</p>
      <p>색상환의 짝은 빨강과 초록, 주황과 파랑, 노랑과 보라입니다. 갈라짐이 클수록 광자의 에너지가 높고, 흡수되는 파장이 짧으며, 보이는 색은 빨강-주황-노랑 쪽으로 더 치우칩니다.</p>
      <p>색에 관여하는 것은 가시광선 영역인 약 400에서 700 nm의 빛뿐입니다. [Cr(CN)<sub>6</sub>]<sup>3−</sup>처럼 갈라짐이 너무 커서 흡수가 자외선 영역으로 옮겨 가면, 약 ${f(M.CR[3].nm)} nm에서 보라색의 가장자리만 흡수되어 화합물이 옅은 노란색으로 보입니다.</p>`,
    cam: { target: [ST.split + 2.5, -0.5, 0], az: 0, el: 6, dist: 18 }, lit: 'wheel', look: {}, scene: 'split',
    fig: "흡수된 빛과 보이는 빛",
  },
  {
    kicker: "구조 3.1 · IB 화학 HL", title: "분광 화학 계열", sub: "갈라짐의 크기를 정하는 것",
    body: `
      <p class="lede">갈라짐 에너지, 즉 색은 세 가지에 달려 있습니다. 금속, 그 산화 상태, 리간드입니다.</p>
      <ul><li><b>금속:</b> 핵전하와 d 오비탈의 크기가 다르면 갈라짐도 다릅니다.</li>
      <li><b>산화 상태:</b> 전하가 높을수록 리간드를 더 가까이 당겨서 리간드가 d 전자를 더 세게 밀어내므로 갈라짐이 커집니다. 같은 리간드라면 Fe<sup>3+</sup> 착물이 Fe<sup>2+</sup> 착물보다 더 크게 갈라집니다.</li>
      <li><b>리간드:</b> 전하 밀도가 높거나 d 오비탈과 더 강하게 상호작용할 수 있는 리간드가 d 오비탈을 더 크게 가릅니다.</li></ul>
      <p><b>분광 화학 계열</b>은 리간드를 약한 장(작은 Δ)에서 강한 장(큰 Δ)의 순으로 늘어놓은 것입니다.</p>
      <div class="eq">${tex(String.raw`\text{I}^- < \text{Br}^- < \text{S}^{2-} < \text{Cl}^- < \text{F}^- < \text{OH}^- < \text{H}_2\text{O} < \text{SCN}^- < \text{NH}_3 < \text{CN}^- < \text{CO}`)}</div>
      <p>그림은 Cr<sup>3+</sup>에 계열을 따라 F<sup>−</sup>, H<sub>2</sub>O, NH<sub>3</sub>, CN<sup>−</sup>의 순서로 리간드를 여섯 개씩 붙입니다. Δ<sub>o</sub>는 ${f(M.kJ(M.CR[0].nm))}에서 ${f(M.kJ(M.CR[3].nm))} kJ mol<sup>−1</sup>로 커지고, 흡수되는 파장은 약 ${f(M.CR[0].nm)} nm에서 ${f(M.CR[3].nm)} nm로 짧아집니다.</p>
      <p>리간드를 바꾸면 색이 바뀝니다. 파란 [Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>에 암모니아를 넣으면 진한 청보라색의 [Cu(NH<sub>3</sub>)<sub>4</sub>(H<sub>2</sub>O)<sub>2</sub>]<sup>2+</sup>가 되는데, NH<sub>3</sub>가 H<sub>2</sub>O보다 d 오비탈을 더 크게 가르기 때문입니다.</p>`,
    cam: { target: [ST.split - 1.3, -0.1, 0], az: 0, el: 6, dist: 29 }, lit: 'levels', look: {}, scene: 'split',
    fig: "리간드별로",
  },
  {
    kicker: "구조 3.1 · IB 화학 HL", title: "자기", sub: "홀전자",
    body: `
      <p class="lede">전자는 저마다 작은 자석처럼 행동합니다. 쌍을 이루면 두 스핀이 반대여서 상쇄됩니다. <b>홀</b>전자가 있는 원자나 이온은 알짜 자기 모멘트를 가집니다.</p>
      <p><b>상자성</b> 물질은 홀전자가 있어서 자기장 쪽으로 끌리며, 홀전자가 많을수록 더 세게 끌립니다. <b>반자성</b> 물질은 전자가 모두 쌍을 이루고 있어서 자기장에서 약하게 밀려납니다.</p>
      <p>홀전자 d 전자를 세려면 다섯 개의 d 오비탈에 먼저 하나씩 채운 뒤 쌍을 짓습니다(훈트 규칙, 여기서 다루는 고스핀 착물 기준). Mn<sup>2+</sup>(d<sup>5</sup>)는 홀전자가 5개로 가능한 최대이고, Fe<sup>2+</sup>(d<sup>6</sup>)는 4개, Cu<sup>2+</sup>(d<sup>9</sup>)는 1개입니다. Sc<sup>3+</sup>(d<sup>0</sup>)와 Zn<sup>2+</sup>(d<sup>10</sup>)는 하나도 없어서 반자성입니다.</p>
      <p>철, 코발트, 니켈은 <b>강자성</b>입니다. 이웃한 원자의 홀전자들이 자기 구역이라는 영역에서 함께 정렬하므로 이 금속은 영구 자석이 될 수 있습니다. 강자성은 고체의 성질이고, 상자성은 개별 원자나 이온의 성질입니다.</p>`,
    cam: { target: [ST.magnet - 0.2, 0.4, 0], az: 0, el: 6, dist: 25 }, lit: 'sample', look: {}, scene: 'magnet',
    fig: "홀전자에 끌려 움직입니다",
  },
];

const tn = (s, k) => M.tOf(s, k);
export const PLATES = {
  ieGraph: { text: "3주기 원소의 첫째 이온화 에너지, 데이터 책자 자료.", facts: () => M.P3.map(p => [p.el, `${p.ie} kJ/mol`]) },
  dips: { text: "두 번의 감소: 3p 전자는 3s보다 에너지가 높고(Mg → Al), 짝지은 3p 전자는 짝에게 반발받습니다(P → S).", facts: () => [["Mg → Al", `−${M.DIPS.Al} kJ/mol`], ["P → S", `−${M.DIPS.S} kJ/mol`]] },
  ieMarker: { text: "표시가 지금 놓여 있는 원소.", facts: s => { const p = M.P3[M.ieNow(tn(s, 'ie'))]; return [['element', p.el], ["제1 이온화 에너지", `${p.ie} kJ/mol`], ["바깥 전자", `3s${p.s > 1 ? '²' : '¹'}${p.p ? ` 3p${'¹²³⁴⁵⁶'[p.p - 1]}` : ''}`]]; } },
  ieBoxes: { text: "지금 원소의 3s와 3p 오비탈. 빨간 전자가 첫째 이온화로 떨어져 나가는 전자입니다.", facts: () => [['3s', "오비탈 한 개"], ['3p', "오비탈 세 개, 먼저 하나씩 채워집니다"]] },
  tiles: { text: "d 블록의 첫째 줄, 스칸듐에서 아연까지.", facts: () => [['Z', "21에서 30"]] },
  dMarker: { text: "표시가 지금 놓여 있는 원소.", facts: s => { const d = M.DROW[M.dNow(tn(s, 'dblock'))]; return [['element', `${d.el}, Z = ${d.Z}`], ['configuration', M.config(d)]]; } },
  dBoxes: { text: "원자의 4s와 3d 오비탈. 크로뮴과 구리에서는 4s 전자 하나(빨강)가 3d로 옮겨 갔습니다.", facts: s => { const d = M.DROW[M.dNow(tn(s, 'dblock'))]; return [['4s', String(d.s)], ['3d', String(d.d)]]; } },
  zinc: { text: "아연: 원자와 Zn²⁺ 모두 3d¹⁰. 채워지지 않은 d 부껍질이 없으므로 전이 원소가 아닙니다.", facts: () => [['Zn²⁺', "[Ar] 3d¹⁰"], ['compounds', 'white']] },
  oxStates: { text: "각 원소의 흔한 양의 산화 상태.", facts: () => M.DROW.map(d => [d.el, M.OX[d.el].map(o => `+${o}`).join(', ')]) },
  oxMax: { text: "흔한 최고 상태: 망가니즈의 +7까지 한 단계씩 올라가는데, 이때 4s와 3d 전자 일곱 개를 모두 쓰고, 그다음에는 내려갑니다.", facts: () => [["Mn", "MnO₄⁻에서 +7"]] },
  oxMarker: { text: "지금의 원소, 산화 상태는 빨간색.", facts: s => { const d = M.DROW[M.dNow(tn(s, 'ox'))]; return [['element', d.el], ['states', M.OX[d.el].map(o => `+${o}`).join(', ')]]; } },
  metalIon: { text: "중심 금속 이온. 전자쌍을 빈 오비탈로 받습니다: 루이스 산.", facts: s => { const C = M.CPLX[M.cxNow(tn(s, 'cplx'))]; return [['ion', `${C.metal}, +${M.oxOf(C)}`]]; } },
  coordBonds: { text: "배위(공여) 결합: 각 결합의 두 전자는 모두 리간드의 비공유 전자쌍에서 옵니다.", facts: s => { const C = M.CPLX[M.cxNow(tn(s, 'cplx'))]; return [["지금의 결합", String(C.n)]]; } },
  lig_oct: { text: "물 리간드 여섯 개, 팔면체: [Cu(H₂O)₆]²⁺.", facts: () => [["배위수", '6'], ['charge', "2+(물은 중성)"]] },
  lig_tet: { text: "염화 리간드 네 개, 정사면체: [CuCl₄]²⁻.", facts: () => [["배위수", '4'], ['charge', '+2 + 4(−1) = 2−']] },
  lig_lin: { text: "암모니아 리간드 둘, 직선형: [Ag(NH₃)₂]⁺.", facts: () => [["배위수", '2'], ['charge', '1+']] },
  freeIon: { text: "자유 이온에서는 다섯 개의 d 오비탈의 에너지가 같습니다.", facts: () => [] },
  levels: { text: "팔면체 착물에서는 낮은 오비탈 셋(t₂g)과 높은 오비탈 둘(e_g).", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [['complex', R.html.replace(/<[^>]+>/g, '')], ['ligand', R.lig]]; } },
  gap: { text: "갈라짐 에너지 Δo, 리간드가 정합니다.", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [["Δo", `${M.kJ(R.nm).toFixed(0)} kJ/mol`], ['wavenumber', `${R.wn} cm⁻¹`]]; } },
  dElectrons: { text: "Cr³⁺는 d 전자가 셋이고, t₂g 오비탈마다 하나씩 있습니다. 광자를 흡수하면 하나가 e_g로 올라갑니다.", facts: () => [['Cr³⁺', "[Ar] 3d³"]] },
  photon: { text: "흡수되는 빛: 에너지가 Δo와 같은 광자.", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [['wavelength', `≈ ${R.nm.toFixed(0)} nm`], ['band', M.WHEEL[M.band(R.nm)].hue]]; } },
  wheel: { text: "색상환: 보이는 색은 흡수된 색의 반대편에 있습니다.", facts: () => M.WHEEL.map(b => [b.hue, `${b.lo}–${b.hi} nm`]) },
  solution: { text: "용액은 흡수된 빛의 보색을 띱니다.", facts: s => { const R = M.CR[M.spNow(tn(s, 'split'))]; return [['absorbed', M.WHEEL[M.band(R.nm)].hue], ['seen', M.WHEEL[M.opposite(M.band(R.nm))].hue]]; } },
  magnetPoles: { text: "강한 자석. 상자성 시료는 두 극 사이의 자기장 쪽으로 끌립니다.", facts: () => [] },
  sample: { text: "실에 매단, 이온의 화합물 시료: 홀전자가 많을수록 더 세게 끌립니다.", facts: s => { const I = M.IONS[M.mgNow(tn(s, 'magnet'))]; return [['ion', I.ion], ['unpaired', String(M.unpaired(I.d))]]; } },
  magBoxes: { text: "이온의 다섯 개의 3d 오비탈, 쌍을 짓기 전에 하나씩 채웁니다.", facts: s => { const I = M.IONS[M.mgNow(tn(s, 'magnet'))]; return [["d 전자", String(I.d)], ['unpaired', String(M.unpaired(I.d))]]; } },
};
