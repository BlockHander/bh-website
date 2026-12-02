// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, S = M.SHELF, R = M.ROD, Fo = M.FOS, Tr = M.TRUSS, St = M.STOOL, B = M.BEAM;
const cap = s => s[0].toUpperCase() + s.slice(1);
const [FLAT, EDGE, IB] = M.SECTIONS;
const thDeg = Tr.th * 180 / Math.PI;

export const PAGES = [
  {
    kicker: "5장", title: "구조", sub: "제품이 하중을 견디는 방법",
    body: `
      <p class="lede">선반, 의자, 자전거 프레임, 병은 모두 구조물입니다. 부서지거나 너무 많이 휘지 않고 하중을 땅까지 전달합니다.</p>
      <p>이 단원은 구조물을 지나가는 하중을 따라갑니다. <b>하중</b>을 정적과 동적, 고정과 활(live)으로 나누고, 하중이 부재 안에 일으키는 다섯 가지 <b>힘</b>의 이름을 붙입니다. 그 힘이 하는 일을 <b>응력</b>, <b>변형률</b>, <b>영 계수</b>로 측정하고, <b>안전율</b>을 반영합니다.</p>
      <p>그다음 모양을 봅니다. <b>골조</b>, <b>셸</b>, <b>매스</b> 구조, <b>삼각형</b>이 골조를 단단하게 만드는 이유, 간단한 <b>트러스</b>의 힘을 구하는 방법, 같은 무게의 판재보다 <b>I형 단면</b> 보가 더 뻣뻣한 이유, 설계자가 제품에 쓸 구조를 고르는 방법입니다.</p>`,
    cam: { target: [ST.loads, 3, 0], az: 16, el: 16, dist: 46 }, lit: 'books', look: {}, scene: 'loads',
    fig: "하중을 받는 선반",
  },
  {
    kicker: "A3.2 · IB 디자인 기술 HL", title: "하중", sub: "정적과 동적, 고정과 가변",
    body: `
      <p class="lede"><b>하중</b>은 구조물이 지탱해야 하는 힘입니다. 하중은 변하는지 여부와 어디서 오는지에 따라 두 가지 방식으로 나뉩니다.</p>
      ${tbl(['load', "정의", "이 선반 위에서"], [
        ["<b>정적</b>", "일정하거나, 너무 천천히 변해서 일정한 것으로 다룰 수 있음", "널빤지와 그 위에 서 있는 책"],
        ["<b>동적</b>", "빠르게 변함: 충격, 진동, 돌풍, 움직이는 하중", "떨어뜨린 상자"],
        ["<b>고정</b>", "구조물 자신의 무게와 거기에 고정된 모든 것: 늘 있음", `판자, ${S.m} kg`],
        ["<b>활</b>", "오고 가는 하중: 사람, 내용물, 눈, 차량", `책, ${S.books} kg`],
      ])}
      <p>${S.L} m 선반의 질량이 ${S.m} kg이면 고정 하중은 ${S.m} × ${M.G} = ${f(S.Wd, 1)} N입니다. 책 ${S.books} kg은 활하중 ${f(S.Wl, 1)} N을 더합니다. 책이 가운데 있으면 브래킷은 각각 전체의 절반으로 위로 밉니다.</p>
      <div class="eq">${tex(String.raw`R = \frac{W_\text{dead} + W_\text{live}}{2} = \frac{${f(S.Wd, 1)} + ${f(S.Wl, 1)}}{2} = ${f(S.R, 1)}\ \text{N}`)}</div>
      <p>갑자기 가해지는 하중은 동적입니다. 질량 ${S.box} kg의 상자(${f(S.Wb, 1)} N)를 선반에 닿는 순간 놓으면, 같은 상자를 살며시 내려놓을 때보다 처음에는 <b>두 배</b> 멀리 휩니다. 마치 ${f(S.peak, 1)} N인 것처럼 휘었다가 진동이 가라앉으며 정적 값으로 돌아옵니다. 높은 곳에서 떨어뜨리면 더 세게 부딪힙니다. 그래서 설계자는 활하중에 동적 계수를 곱합니다.</p>`,
    cam: { target: [ST.loads, 3.2, 0], az: 0, el: 10, dist: 40 }, lit: 'dropbox', look: {}, scene: 'loads',
    fig: "선반에 걸리는 고정, 가변, 동적 하중",
  },
  {
    kicker: "A3.2 · IB 디자인 기술 HL", title: "부재에 작용하는 힘", sub: "인장, 압축, 전단, 비틀림, 굽힘",
    body: `
      <p class="lede">구조물 안에서 하중은 각 <b>부재</b>에 내부 힘을 일으킵니다. 다섯 가지가 있습니다.</p>
      ${tbl(['force', "하는 일", 'examples'], M.FORCES.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>부재는 흔히 지탱하는 힘에 따라 이름이 붙습니다. <b>타이</b>는 인장을 받고 <b>스트럿</b>은 압축을 받습니다. 당겨지는 부재는 좌굴되지 않으므로 타이는 가늘어도, 케이블이어도 됩니다. 압축을 받는 부재는 가늘면 옆으로 휘어서 재료가 부서지기 훨씬 전에 <b>좌굴</b>되므로, 스트럿은 굵거나 가새가 있어야 합니다.</p>
      <p><b>굽힘</b>은 앞의 둘을 합친 것입니다. 그림의 보에서 윗면은 압축으로 줄어들고 아랫면은 인장으로 늘어나며, 그 중간의 <b>중립축</b>에서는 둘 다 없습니다. 그래서 중립축에서 먼 재료가 일의 대부분을 하며, 이 사실을 단원 뒷부분에서 I형 단면이 활용합니다.</p>`,
    cam: { target: [ST.forces, 2.8, 0], az: 6, el: 10, dist: 52 }, lit: 'bending', look: {}, scene: 'forces',
    fig: "다섯 가지 힘",
  },
  {
    kicker: "A3.2 · IB 디자인 기술 HL", title: "응력, 변형률, 강성", sub: "σ = F/A, ε = ΔL/L, E = σ/ε",
    body: `
      <p class="lede">같은 재료로 만든 굵은 막대와 가는 막대는 같은 하중을 매우 다르게 지탱합니다. <b>응력</b>은 크기를 없앱니다. 단면 1제곱밀리미터당 힘입니다.</p>
      <p>지름 ${R.d} mm, 길이 ${R.L / 1000} m의 알루미늄 행거 막대가 ${R.F} N을 지탱합니다.</p>
      <div class="eq">${tex(String.raw`A = \frac{\pi d^2}{4} = \frac{\pi (${R.d})^2}{4} = ${f(R.A, 1)}\ \text{mm}^2, \qquad \sigma = \frac{F}{A} = \frac{${R.F}}{${f(R.A, 1)}} = ${f(R.sigma, 1)}\ \text{MPa}`)}</div>
      <p><b>변형률</b>은 늘어난 길이를 전체 길이에 대한 비율로 나타낸 것으로 ε = Δ<i>L</i>/<i>L</i>입니다. 재료가 탄성일 때는 응력과 변형률이 비례하며, 그 비가 재료의 뻣뻣함인 <b>영 계수</b> <i>E</i>입니다. 알루미늄은 <i>E</i> ≈ ${R.E} GPa = ${R.E * 1000} MPa입니다.</p>
      <div class="eq">${tex(String.raw`\varepsilon = \frac{\sigma}{E} = \frac{${f(R.sigma, 1)}}{${R.E * 1000}} = ${f(R.eps * 1000, 3)}\times10^{-3}, \qquad \Delta L = \varepsilon L = ${f(R.eps * 1000, 3)}\times10^{-3}\times${R.L} = ${f(R.dL, 2)}\ \text{mm}`)}</div>
      <p>그래프에서 막대는 기울기 <i>E</i>의 직선을 따라 올라갑니다. 약 ${R.sy} MPa인 <b>항복 강도</b>는 이 직선이 끝나는 곳입니다. 그것을 넘어 하중을 가하면 하중을 치워도 막대는 늘어난 채로 남습니다.</p>`,
    cam: { target: [ST.stress - 1.4, 4.2, 0], az: 0, el: 6, dist: 44 }, lit: 'rod', look: {}, scene: 'stress',
    fig: "걸이 막대와 그 응력–변형률 직선",
  },
  {
    kicker: "A3.2 · IB 디자인 기술 HL", title: "안전율", sub: "파괴에 훨씬 못 미치게 설계하기",
    body: `
      <p class="lede">실제 하중은 예상보다 크고, 재료에는 결함이 있으며, 계산은 단순화한 것입니다. 그래서 구조물은 사용 하중의 몇 배에서야 파괴되도록 설계합니다. 그 비가 <b>안전율</b>입니다.</p>
      <div class="eq">${tex(String.raw`\text{FoS} = \frac{\text{failure stress}}{\text{working stress}} = \frac{\text{failure load}}{\text{working load}}`)}</div>
      <p>지름 ${R.d} mm 행거 막대의 FoS = ${R.sy} ÷ ${f(R.sigma, 1)} = <b>${f(Fo.now, 2)}</b>입니다. 설계 의뢰서가 안전율 ${Fo.need}을 요구하면 사용 응력은 최대 ${R.sy} ÷ ${Fo.need} = ${f(R.sy / Fo.need, 1)} MPa이어야 하므로 막대에는 다음이 필요합니다.</p>
      <div class="eq">${tex(String.raw`A \ge \frac{F \times \text{FoS}}{\sigma_y} = \frac{${R.F}\times${Fo.need}}{${R.sy}} = ${f(Fo.Areq, 1)}\ \text{mm}^2 \;\Rightarrow\; d \ge ${f(Fo.dreq, 2)}\ \text{mm}`)}</div>
      <p>한 단계 위의 규격 크기는 ${Fo.d2} mm이며 응력 ${f(Fo.s2, 1)} MPa, FoS ${f(Fo.fos2, 2)}입니다.</p>
      ${tbl(['use', "대표적인 안전율"], M.FOS_TYPICAL)}
      <p>안전율이 높으면 재료, 질량, 돈이 듭니다. 낮으면 더 나은 데이터, 시험, 품질 관리가 필요합니다. 항공기는 하중과 재료를 정밀하게 알고 검사하기 때문에 낮은 안전율을 쓸 수 있습니다.</p>`,
    cam: { target: [ST.fos - 1, 3.6, 0], az: 0, el: 6, dist: 40 }, lit: 'margin', look: {}, scene: 'fos',
    fig: "항복 강도에 대한 작용 응력",
  },
  {
    kicker: "B3.2 · IB 디자인 기술 HL", title: "뼈대, 껍질, 덩어리", sub: "하중을 견디는 세 가지 방법",
    body: `
      <p class="lede">자연의 구조물이든 사람이 만든 구조물이든 세 가지 방식 중 하나로 하중을 지탱하며, 많은 제품이 이를 결합합니다.</p>
      ${tbl(['structure', "하중을 견디는 방식", 'examples'], M.KINDS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <ul>
        <li><b>골조</b>는 재료를 적게 씁니다. 하중이 가는 부재를 따라 접합부로 흐릅니다. 가볍고, 규격 관, 막대, 형재로 만들기 쉽지만 모든 접합부를 설계해야 합니다.</li>
        <li><b>셸</b>은 얇고 휘어 있습니다. 곡면이 하중을 껍질 전체로 퍼뜨려 얇은 판도 뻣뻣해집니다. 성형하고 프레스한 제품(병, 헬멧, 자동차 차체)에 알맞지만 뾰족한 점 하중에는 약하고 좌굴되거나 찌그러질 수 있습니다.</li>
        <li><b>매스</b> 구조는 자기 무게로 전도와 미끄러짐에 저항합니다. 단순하고 오래가지만 무겁고 재료를 많이 씁니다.</li>
      </ul>
      <p>자동차는 껍질 모양의 차체에 문턱과 기둥으로 된 골조를 결합합니다. 모니터 스탠드는 골조 팔 아래에 매스 베이스가 있습니다.</p>`,
    cam: { target: [ST.kinds, 2.4, 0], az: 10, el: 16, dist: 56 }, lit: 'frame', look: {}, scene: 'kinds',
    fig: "뼈대, 껍질, 덩어리",
  },
  {
    kicker: "A3.2 · IB 디자인 기술 HL", title: "삼각형 분할", sub: "뼈대를 삼각형으로 만드는 이유",
    body: `
      <p class="lede">핀으로 이은 부재의 직사각형은 구조물이 아니라 <b>기구</b>입니다. 옆으로 밀면 모든 부재가 길이를 유지한 채 각도가 바뀔 수 있어서 평행사변형으로 기울어집니다(<b>랙킹</b>).</p>
      <p><b>삼각형</b>은 그러지 못합니다. 길이가 정해진 세 변이 세 각을 모두 고정하므로, 핀으로 이은 부재의 삼각형은 단단합니다. <b>대각선</b> 가새를 하나 더하면 정사각형이 삼각형 두 개로 바뀌고, 옆으로 가하는 하중은 접합부를 휘게 하는 대신 대각선을 따라 밀기나 당기기로 전달됩니다.</p>
      <p>그림에서 두 골조는 같은 옆 하중을 받습니다. 정사각형은 최대 ${M.RACK}°까지 기울고, 가새를 단 골조는 움직이지 않습니다.</p>
      <p>삼각 구조는 어디에나 있습니다. 자전거 프레임의 다이아몬드(삼각형 두 개), 선반이나 비계의 가새, 대문 가새, 지붕 트러스, 크레인의 격자가 그렇습니다. 용접하거나 접착한 단단한 접합부도 랙킹을 막을 수 있지만, 그러면 굽힘에 저항해야 하므로 가새보다 재료가 더 필요합니다.</p>`,
    cam: { target: [ST.triang + 0.6, 2.8, 0], az: 0, el: 8, dist: 40 }, lit: 'diagonal', look: {}, scene: 'triang',
    fig: "랙킹되는 정사각형과 그러지 못하는 가새 정사각형",
  },
  {
    kicker: "A3.2 · IB 디자인 기술 HL", title: "간단한 트러스", sub: "부재에 걸리는 힘 구하기",
    body: `
      <p class="lede"><b>트러스</b>는 삼각형으로 이루어진 골조로, 부재가 인장이나 압축만 받습니다. 간단한 트러스의 힘은 각 접합부에서의 힘의 평형으로부터 구합니다.</p>
      <p>길이 ${f(Tr.raft, 1)} m의 서까래 두 개가 길이 ${Tr.L} m의 타이 위 ${Tr.h} m에서 만나므로, 각 서까래는 tan θ = ${Tr.h} ÷ ${Tr.L / 2}인 θ로 올라갑니다(θ = ${f(thDeg, 1)}°, sin θ = ${f(Math.sin(Tr.th), 2)}, cos θ = ${f(Math.cos(Tr.th), 2)}). 꼭대기에 하중 <i>P</i> = ${Tr.P} kN이 걸려 있습니다.</p>
      <p>대칭이므로 각 지지점은 <i>P</i>/2 = ${f(Tr.R, 1)} kN으로 위로 밉니다. 지지점 접합부에서는 서까래의 수직 성분이 그 반력과 평형을 이루어야 합니다.</p>
      <div class="eq">${tex(String.raw`F_\text{rafter}\sin\theta = \frac{P}{2} \;\Rightarrow\; F_\text{rafter} = \frac{${f(Tr.R, 1)}}{${f(Math.sin(Tr.th), 2)}} = ${f(Tr.Fr, 1)}\ \text{kN (compression)}`)}</div>
      <p>그리고 그 수평 성분은 타이가 평형을 맞춥니다.</p>
      <div class="eq">${tex(String.raw`F_\text{tie} = F_\text{rafter}\cos\theta = ${f(Tr.Fr, 1)}\times${f(Math.cos(Tr.th), 2)} = ${f(Tr.Ft, 1)}\ \text{kN (tension)}`)}</div>
      <p>서까래는 접합부를 밀고(화살표가 접합부를 향함), 타이는 당깁니다(화살표가 멀어짐). 각 부재의 힘은 하중의 몫보다 크며, 여기서는 ${f(Tr.Fr / Tr.R, 2)}배입니다. 지붕이 평평할수록 sin θ가 작아지고 힘이 커집니다. 타이는 강철 막대여도 되지만, 압축을 받는 서까래는 좌굴에 저항해야 하므로 더 깊게 만듭니다.</p>`,
    cam: { target: [ST.truss, 3, 0], az: 0, el: 6, dist: 34 }, lit: 'rafters', look: {}, scene: 'truss',
    fig: "하중을 받는 서까래 두 개짜리 트러스",
  },
  {
    kicker: "B3.2 · IB 디자인 기술 HL", title: "보와 I형 단면", sub: "같은 재료를 단단해지도록 다듬은 모양",
    body: `
      <p class="lede">보는 휘어서 틈 너머로 하중을 전달합니다. 얼마나 휘는지는 재료(<i>E</i>), 경간, 그리고 <b>단면 모양</b>에 달려 있으며, 단면 모양은 <b>단면 2차 모멘트</b> <i>I</i>로 잰 값입니다.</p>
      <p><i>I</i>는 재료의 각 조각이 중립축에서 떨어진 거리의 제곱에 따라 커집니다. 굽힘 응력이 가장 큰 윗면과 아랫면 근처의 재료가 가장 크게 기여하고, 가운데 근처의 재료는 거의 도움이 되지 않습니다. 너비 <i>b</i>, 깊이 <i>h</i>인 직사각형에서는 <i>I</i> = <i>bh</i>³/12이므로, 깊이를 두 배로 하면 보가 여덟 배 뻣뻣해집니다.</p>
      <p>그림은 단면이 모두 ${FLAT.area} mm²로 같은(질량도 같은) 알루미늄 보 세 개를 경간 ${B.L} mm에서 ${B.F} N으로 휘게 합니다.</p>
      ${tbl(['section', "<i>I</i> (mm⁴)", "납작한 것보다 더 단단합니다", "처짐(mm)"], M.SECTIONS.map(s => [s.n, s.I.toLocaleString('en-US'), `${r0(s.ratio)}×`, f(s.d, 2)]))}
      <p>δ = <i>FL</i>³/(48<i>EI</i>)를 씁니다. 판재를 모로 세우면 ${r0(EDGE.ratio)}배 뻣뻣해지고, I형 단면은 면적 대부분을 축에서 먼 두 <b>플랜지</b>에 두고 얇은 <b>웹</b>으로 이어서 재료를 더하지 않고도 ${r0(IB.ratio)}배 더 뻣뻣합니다. 박스 단면과 관도 같은 방식으로 작동하고 비틀림에도 저항하므로 골조에 관을 씁니다.</p>`,
    cam: { target: [ST.beams - 1, 3.3, 0], az: 20, el: 14, dist: 42 }, lit: 'ibeam', look: {}, scene: 'beams',
    fig: "면적이 같은 세 개의 보",
  },
  {
    kicker: "B3.2 · IB 디자인 기술 HL", title: "구조 고르기", sub: "캠핑용 의자",
    body: `
      <p class="lede">구조를 고른다는 것은 하중을 지탱하는 방식을 제품이 해야 할 일과 맞추는 것입니다. 하중(그리고 그것이 어떻게 변하는지), 질량, 크기, 비용, 쓸 수 있는 재료와 공정, 사용자가 다루는 방식을 따집니다.</p>
      <p>캠핑용 스툴은 어른을 지탱하고, 들고 다니기 가볍고, 작게 접혀야 합니다. <b>골조</b>가 알맞습니다. 알루미늄 관 다리 세 개를 좌석으로 삼각 구조로 만들고, 인장만 받는 <b>섬유</b> 좌석을 붙입니다. 다리가 세 개이면 울퉁불퉁한 땅에서도 늘 단단히 섭니다.</p>
      <p>몸무게가 ${St.m} kg인 사용자가 세게 앉아서 잠깐 하중이 두 배가 되는 경우(동적 계수 ${St.dyn})로 다리를 확인합니다. 각 다리는 수직에서 ${St.ang}° 기울어 있습니다.</p>
      <div class="eq">${tex(String.raw`F_\text{leg} = \frac{${St.dyn}\times${St.m}\times${M.G}}{${St.legs}\cos ${St.ang}^\circ} = ${r0(St.leg)}\ \text{N}, \qquad \sigma = \frac{${r0(St.leg)}}{${f(St.A, 1)}\ \text{mm}^2} = ${f(St.sigma, 1)}\ \text{MPa}`)}</div>
      <p>지름 ${St.D} mm, 벽 두께 ${St.t} mm인 관의 값입니다. 알루미늄의 ${R.sy} MPa와 비교하면 압궤에 대한 안전율은 약 ${r0(St.fos)}입니다. 실제 한계는 가는 다리의 좌굴과 접합부의 강도이며, 시제품으로 시험할 사항입니다.</p>
      <ul>
        <li><b>골조</b>: 가볍고, 납작하게 접히며, 규격 관으로 싸게 만듭니다. 접합부는 설계가 필요합니다.</li>
        <li><b>셸</b>: 성형한 플라스틱 스툴로, 포개어 쌓을 수 있고 부품이 하나이지만 들고 다니기에는 부피가 큽니다.</li>
        <li><b>매스</b>: 통나무 좌석: 안정적이고 단순하지만 들고 다니기에는 너무 무겁습니다.</li>
      </ul>`,
    cam: { target: [ST.choose, 3.6, 0], az: 24, el: 16, dist: 30 }, lit: 'legs', look: {}, scene: 'choose',
    fig: "앉은 사람이 누르는 삼각대 의자",
  },
];

const load = s => { const a = M.shelfAt(M.U(s, 'loads')); return S.Wd + S.Wl * a.books + S.Wb * a.ring; };
export const PLATES = {
  shelf: { text: `선반 판: 길이 ${S.L} m, ${S.m} kg. 이 무게는 고정 하중이며 길이를 따라 퍼져 있습니다.`, facts: s => [["고정 하중", `${f(S.Wd, 1)} N`], ["지금까지의 합", `${r0(load(s))} N`]] },
  brackets: { text: "브래킷 두 개가 선반을 벽과 바닥으로 전달합니다.", facts: s => [['each', `${r0(load(s) / 2)} N`]] },
  deadload: { text: "고정 하중: 구조물 자신의 무게. 변하지 않습니다.", facts: () => [['board', `${f(S.Wd, 1)} N`]] },
  books: { text: "활하중: 책. 올려놓았다가 치웁니다.", facts: () => [['books', `${f(S.Wl, 1)} N`]] },
  dropbox: { text: "떨어진 상자는 동적 하중입니다. 선반은 정적 처짐의 두 배까지 넘어갔다가 진동이 가라앉습니다.", facts: s => [['box', `${f(S.Wb, 1)} N`], ['peak', `${f(S.peak, 1)} N`], ['now', `${r0(S.Wb * M.shelfAt(M.U(s, 'loads')).ring)} N`]] },
  reactions: { text: "브래킷은 각각 전체 하중의 절반으로 위로 밉니다.", facts: s => [['each', `${r0(load(s) / 2)} N`]] },
  ...Object.fromEntries(M.FORCES.map(([n, d, e]) => [n, { text: `${cap(n)} ${d}.`, facts: () => [['examples', e]] }])),
  rod: { text: `지름 ${R.d} mm의 알루미늄 행거 막대. 늘어난 길이를 200배로 그렸습니다.`, facts: s => { const F = R.F * M.sweep(M.U(s, 'stress'), 0, 1), sg = F / R.A; return [['F', `${r0(F)} N`], ['σ', `${f(sg, 1)} MPa`], ['ΔL', `${f(sg / (R.E * 1000) * R.L, 2)} mm`]]; } },
  beamtop: { text: "막대가 매달린 보.", facts: () => [] },
  weight: { text: "막대에 걸리는 하중.", facts: () => [['maximum', `${R.F} N`]] },
  ssline: { text: "응력 대 변형률: 항복 강도까지는 기울기 E인 직선.", facts: () => [['E', `${R.E} GPa`], ['yield', `${R.sy} MPa`]] },
  working: { text: "같은 하중에서 각 막대의 사용 응력 F/A.", facts: () => [[`${R.d} mm`, `${f(R.sigma, 1)} MPa`], [`${Fo.d2} mm`, `${f(Fo.s2, 1)} MPa`]] },
  margin: { text: "사용 응력과 항복 사이의 여유. FoS = 항복 ÷ 사용.", facts: () => [[`${R.d} mm`, `FoS ${f(Fo.now, 2)}`], [`${Fo.d2} mm`, `FoS ${f(Fo.fos2, 2)}`]] },
  yieldline: { text: "6061-T6 알루미늄의 항복 강도(일반적인 값).", facts: () => [['σ_y', `${R.sy} MPa`]] },
  need: { text: `안전율 ${Fo.need}을 유지하는 가장 큰 사용 응력.`, facts: () => [['limit', `${f(R.sy / Fo.need, 1)} MPa`], ["가장 가는 막대", `${f(Fo.dreq, 2)} mm`]] },
  sections: { text: "두 막대의 단면. 면적은 지름의 제곱에 따라 커집니다.", facts: () => [[`${R.d} mm`, `${f(R.A, 1)} mm²`], [`${Fo.d2} mm`, `${f(Fo.A2, 1)} mm²`]] },
  ...Object.fromEntries(M.KINDS.map(([n, d, e]) => [n, { text: `${n} 구조물: ${d}.`, facts: () => [['examples', e]] }])),
  kload: { text: "각 구조물에 차례로 가해지는 하중.", facts: s => [['on', M.KINDS[M.cycle(s, 'kinds', 3).k][0]]] },
  square: { text: "부재 넷과 핀 접합 넷: 어떤 부재도 길이가 변하지 않고도 모양이 바뀔 수 있습니다.", facts: s => [['lean', `${r0(M.RACK * M.sweep(M.U(s, 'triang'), 0, 1))}°`]] },
  braced: { text: "같은 정사각형을 삼각형 두 개로 나눈 것. 모양을 유지합니다.", facts: () => [['lean', '0°']] },
  diagonal: { text: "대각선 가새: 부재 하나가 골조를 단단하게 만듭니다. 이쪽으로 밀리면 스트럿이고, 반대쪽으로 밀리면 타이입니다.", facts: () => [] },
  push: { text: "두 뼈대에 걸리는 같은 옆 하중.", facts: () => [] },
  rafters: { text: "서까래는 하중을 압축으로 지지점까지 전달합니다.", facts: s => [['force', `${f(Tr.Fr * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN 압축`], ["최대 하중에서", `${f(Tr.Fr, 1)} kN`]] },
  tie: { text: "타이는 서까래의 발을 인장으로 붙들어 맵니다.", facts: s => [['force', `${f(Tr.Ft * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN 인장`], ["최대 하중에서", `${f(Tr.Ft, 1)} kN`]] },
  supports: { text: "한쪽 끝은 핀, 다른 쪽은 롤러여서 트러스가 자유롭게 팽창할 수 있습니다.", facts: s => [['each', `${f(Tr.R * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN`]] },
  apexload: { text: "꼭대기에 걸리는 하중.", facts: s => [['P', `${f(Tr.P * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN`]] },
  ...Object.fromEntries(M.SECTIONS.map(x => [x.k, { text: `${cap(x.n)}: 단면 ${x.area} mm².`, facts: () => [['I', `${x.I.toLocaleString('en-US')} mm⁴`], ['deflection', `${f(x.d, 2)} mm`]] }])),
  bsupports: { text: "각 보의 양 끝 아래에 있는 지지대.", facts: () => [['span', `${B.L} mm`]] },
  bload: { text: "각 보의 가운데에 같은 하중.", facts: () => [['F', `${B.F} N`]] },
  legs: { text: `알루미늄 관 다리 세 개, ${St.D} mm × ${St.t} mm, 압축 중.`, facts: s => [["현재 다리당", `${r0(St.W * M.sitAt(M.U(s, 'choose')) / St.legs / Math.cos(St.ang * Math.PI / 180))} N`], ['design', `${r0(St.leg)} N`]] },
  seat: { text: "다리 사이에서 인장을 받는 섬유 좌석.", facts: () => [] },
  sitter: { text: `${St.m} kg의 사람이 앉음. 세게 앉으면 잠깐 하중이 두 배가 됩니다.`, facts: s => [["현재 하중", `${r0(St.W * M.sitAt(M.U(s, 'choose')))} N`]] },
};
