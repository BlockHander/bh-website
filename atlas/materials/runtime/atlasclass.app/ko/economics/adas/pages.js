// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const E = M.E, YF = E.YF, P0 = E.P0;
const n0 = v => Math.abs(v) < 1e-9 ? '0' : (v < 0 ? '−' : '') + Math.abs(v).toFixed(0);
const n1 = v => (v < 0 ? '−' : '') + (+Math.abs(v).toFixed(1)).toString();
const LO = M.LOW, HI = M.HIGH, ST2 = M.STAG, BOON = M.BOON, LR2 = M.LR2, B2 = M.BOOM2;
const KS = M.KS.toFixed(0), KT = n0(M.KT), MPC = M.MPC.toFixed(1), MPS = M.MPS.toFixed(1);
const D = p => M.demand(p);
// real GDP demanded at three price levels, part by part
const demandTable = `<table class="data"><tr><th>물가 수준</th><th>C</th><th>I</th><th>G</th><th>NX</th><th>수요되는 실질 GDP</th></tr>
  ${[M.WHY.lo, P0, M.WHY.hi].map(p => `<tr><td>${p}</td><td>${D(p).C.toFixed(0)}</td><td>${D(p).I.toFixed(0)}</td><td>${D(p).G}</td><td>${D(p).NX.toFixed(1)}</td><td>${M.yOf(p).toFixed(0)}</td></tr>`).join('')}</table>`;
const rounds = (r, k) => Array.from({ length: k }, (_, i) => n1(r(i))).join(' + ');

export const PAGES = [
  {
    kicker: "3장", title: "국민소득과 물가 결정", sub: "총수요와 총공급",
    body: `
      <p class="lede">경제 전체의 산출량과 물가 수준은 무엇이 결정하며, 무엇이 이를 제자리에서 벗어나게 할까요?</p>
      <p><b>AD–AS 모형</b>은 세 개의 곡선을 한 그래프에 그려 답합니다. 세로축은 <b>물가 수준</b>, 가로축은 <b>실질 GDP</b>입니다. <b>총수요</b>(AD)는 각 물가 수준에서 모든 경제 주체가 사려는 총량이고, <b>단기 총공급</b>(SRAS)은 임금이 고정된 동안 기업이 각 물가 수준에서 생산하는 양이며, <b>장기 총공급</b>(LRAS)은 <b>완전고용 산출량</b>에 서 있습니다.</p>
      <p>그림은 완전고용 산출량이 $${YF}십억인 가상의 경제입니다. 지출이 줄어 AD가 왼쪽으로 이동하면 균형은 SRAS를 따라 내려가 $${LO.y}십억이 되고, 붉은 구간은 $${n0(-LO.gap)}십억의 <b>경기 침체 갭</b>입니다. 지출이 회복된 뒤 지나치면 산출량은 완전고용을 넘어 $${HI.y}십억까지 오르는데, 이것이 <b>인플레이션 갭</b>입니다.</p>
      <p>이 단원은 각 곡선을 만들고(3.1–3.4), 곡선들을 합치고(3.5–3.6), 경제가 장기에 스스로 갭을 메우는 과정(3.7)과 정부 지출과 세금으로 더 빨리 메우는 방법(3.8–3.9)을 다룹니다. 시험에서 이 그래프를 가장 많이 그리게 됩니다.</p>`,
    cam: { target: [ST.open + 0.4, 0.1, 0], az: -16, el: 9, dist: 34 }, lit: 'gap', look: {}, scene: 'open',
    fig: "총수요와 총공급",
  },
  {
    kicker: '3.1', title: "총수요", sub: "곡선이 우하향하는 이유",
    body: `
      <p class="lede"><b>총수요</b>는 각 물가 수준에서 가계, 기업, 정부, 외국이 사려는 실질 GDP의 총량입니다. <i>C</i> + <i>I</i> + <i>G</i> + <i>NX</i>입니다.</p>
      <p>AD는 우하향하지만, 개별 상품의 수요와는 이유가 다릅니다. <i>모든 것</i>을 대신할 더 싼 대체재는 없기 때문입니다. 전체 물가 수준이 오르면 세 가지 효과로 지출이 줄어듭니다.</p>
      <ul>
        <li><b>실질 부의 효과.</b> 물가 수준이 오르면 사람들의 현금과 저축으로 살 수 있는 양이 줄어 소비가 감소합니다(<i>C</i> 감소).</li>
        <li><b>이자율 효과.</b> 물가가 오르면 같은 물건을 사는 데 더 많은 화폐가 필요해 더 많이 빌리고 덜 빌려주므로 이자율이 오르고, 이자율에 민감한 지출(주로 <i>I</i>)이 줄어듭니다.</li>
        <li><b>환율 효과</b>(해외 구매 효과). 국내 상품이 외국 상품보다 비싸지므로 수출은 줄고 수입은 늘어납니다(<i>NX</i> 감소).</li>
      </ul>
      <p>가상의 경제에서는 다음과 같습니다(단위: 십억 $).</p>
      ${demandTable}
      <p>붉은 점은 AD를 따라 움직입니다. 물가 수준의 변화는 AD <b>위에서의 이동</b>이며, AD 자체의 이동이 아닙니다.</p>`,
    cam: { target: [ST.why + 0.2, -0.6, 0], az: -8, el: 6, dist: 40 }, lit: 'spend', look: {}, scene: 'why',
    fig: "지출은 물가 수준에 반응한다",
  },
  {
    kicker: '3.1', title: "총수요를 이동시키는 요인", sub: "모든 물가 수준에서 지출이 변하는 것",
    body: `
      <p class="lede">물가 수준이 아닌 다른 이유로 <i>C</i>, <i>I</i>, <i>G</i>, <i>NX</i> 중 하나가 변하면 AD가 <b>이동</b>합니다.</p>
      <ul>
        <li><b>소비</b>: 가계의 자산(주가와 집값), 소비자 신뢰와 기대, 가계 부채, 개인 소득세와 이전지출.</li>
        <li><b>투자</b>: 이자율(화폐시장에서 결정, 4장), 기업 신뢰와 기대 이윤, 법인세, 신기술, 기업의 유휴 설비 수준.</li>
        <li><b>정부 구매</b>: 모든 수준의 정부가 재화와 서비스에 쓰는 지출.</li>
        <li><b>순수출</b>: 해외 소득(교역 상대국이 부유해지면 우리 수출을 더 많이 구매), 환율(달러 강세는 <i>NX</i>를 낮춤), 선호.</li>
      </ul>
      <p>모든 물가 수준에서 지출이 늘면 AD는 <b>오른쪽</b>으로, 줄면 <b>왼쪽</b>으로 이동합니다. 그림에서 AD는 양쪽으로 $${M.SHIFT}십억씩 이동합니다. 신뢰 하락으로 소비와 투자가 줄 때는 왼쪽, 지출 호황일 때는 오른쪽입니다.</p>
      <p>방향을 나타내는 말에 주의하세요. 달러 강세는 AD의 <i>감소</i>이고, 이자율 하락은 AD의 <i>증가</i>입니다.</p>`,
    cam: { target: [ST.open + 0.6, 0.1, 0], az: -4, el: 4, dist: 30 }, lit: 'ad', look: {}, scene: 'open',
    fig: "AD가 왼쪽으로, 오른쪽으로 이동한다",
  },
  {
    kicker: '3.2', title: "지출 승수", sub: "새 지출 1달러가 여러 달러의 소득이 된다",
    body: `
      <p class="lede">새 지출은 누군가의 소득입니다. 그 사람이 일부를 쓰면 다시 다른 사람의 소득이 되고, 이렇게 이어져 총지출은 처음 변화의 몇 배로 늘어납니다.</p>
      <p><b>한계소비성향</b> MPC = Δ<i>C</i>/Δ<i>DI</i>는 추가로 생긴 가처분소득 1달러 중 소비하는 비율이고, <b>한계저축성향</b> MPS는 저축하는 비율입니다. 추가 1달러는 둘 중 하나가 되므로 MPC + MPS = 1입니다.</p>
      <p>MPC = ${MPC}일 때 정부가 $${M.DG}십억을 더 구매합니다. 지출 라운드는 그림에서 막대로 나타납니다.</p>
      <p class="data">${rounds(M.roundG, 5)} + …</p>
      <p>각 라운드는 앞 라운드의 ${MPC}입니다. 쌓으면 다음 값에 가까워집니다.</p>
      <div class="eq">Δ실질 GDP = Δ<i>G</i> × 1/(1 − MPC) = ${M.DG} × ${KS} = ${M.DY_G.toFixed(0)}</div>
      <p><b>지출승수</b>는 1/(1 − MPC) = 1/MPS = ${KS}입니다. 투자, 소비, 순수출은 물론 <i>G</i>까지 어떤 최초 지출 변화에도 적용됩니다. MPC가 클수록 뒤 라운드가 커지고 승수도 커집니다.</p>
      <p>승수는 AD의 이동폭, 즉 물가 수준이 그대로일 때의 실질 GDP 변화를 알려 줍니다. 이는 실질 GDP가 가질 수 있는 <i>가장 큰</i> 변화입니다(3.8).</p>`,
    cam: { target: [ST.mult - 7.2, 0.2, 0], az: -6, el: 6, dist: 30 }, lit: 'gspend', look: {}, scene: 'mult',
    fig: "매 단계는 이전 단계의 MPC배",
  },
  {
    kicker: '3.2', title: "조세 승수와 균형예산 승수", sub: "세금 변화는 한 단계 더 작게 시작한다",
    body: `
      <p class="lede">감세는 지출이 아니라 가처분소득을 늘립니다. 가계는 첫 라운드가 시작되기 전에 일부를 저축하므로 승수가 더 작습니다.</p>
      <p>MPC = ${MPC}일 때 세금을 $${M.DT}십억 줄이면 가계는 ${MPC} × ${M.DT} = $${(M.MPC * M.DT).toFixed(0)}십억을 쓰고 $${(M.MPS * M.DT).toFixed(0)}십억을 저축합니다(회색). 이후 라운드는 앞에서와 같으므로 총합은 ${(M.MPC * M.DT).toFixed(0)} × ${KS} = $${M.DY_T.toFixed(0)}십억입니다.</p>
      <div class="eq">조세승수 = −MPC/(1 − MPC) = −MPC/MPS = −${MPC}/${MPS} = ${KT}</div>
      <p>값이 음수이므로 세금 <i>인상</i>은 실질 GDP를 낮춥니다. 크기는 항상 지출승수보다 1 작습니다(${KS}와 ${n0(-M.KT)}). <b>이전지출</b>(실업급여, 사회보장)의 변화는 부호만 반대인 세금 변화처럼 작용합니다. 이전지출이 $${M.DT}십억 늘면 실질 GDP는 $${M.DY_T.toFixed(0)}십억 늘어납니다.</p>
      <p><b>균형재정.</b> <i>G</i>와 세금을 똑같이 $${M.DG}십억 늘리면 지출로 +${M.DY_G.toFixed(0)}, 세금으로 −${M.DY_T.toFixed(0)}이므로 실질 GDP는 $${M.DY_BB.toFixed(0)}십억 늘어, 정확히 <i>G</i>의 변화만큼입니다. <b>균형재정승수</b>는 1입니다.</p>`,
    cam: { target: [ST.mult + 5.6, 0.2, 0], az: 3, el: 6, dist: 44 }, lit: 'taxcut', look: {}, scene: 'mult',
    fig: "감세, 일부는 저축됨",
  },
  {
    kicker: '3.3', title: "단기 총공급", sub: "경직적인 임금 때문에 우상향한다",
    body: `
      <p class="lede"><b>단기 총공급</b>은 일부 투입 요소 가격, 특히 명목임금이 고정된 기간에 기업이 각 물가 수준에서 생산하는 실질 GDP의 양입니다.</p>
      <p>임금은 계약으로 정해지고 천천히 변합니다. 그래서 임금은 <b>경직적</b>입니다. 물가 수준이 ${P0}에서 ${M.SR.hi}(으)로 오르면, 명목임금은 ${M.W0}에 그대로인 채 기업은 더 비싸게 팔게 됩니다. 한 단위당 이윤이 늘고, 생산물에 비해 노동이 상대적으로 싸지므로(<b>실질임금</b>이 ${M.realW(M.SR.hi).toFixed(1)}(으)로 하락), 기업은 더 고용하고 더 생산합니다. 즉 $${YF}십억 대신 $${M.srY(M.SR.hi).toFixed(0)}십억을 생산합니다. 물가가 내리면 반대가 됩니다.</p>
      <p>모든 산출 수준에서 생산 비용이 변하면 SRAS가 <b>이동</b>합니다.</p>
      <ul>
        <li><b>투입 요소 가격</b>: 명목임금, 에너지, 원자재. 비용이 오르면 SRAS는 왼쪽으로 이동합니다.</li>
        <li><b>생산성</b>: 노동자 한 명당 산출이 늘면 단위당 비용이 낮아지고, SRAS는 오른쪽으로 이동합니다.</li>
        <li><b>인플레이션 기대</b>: 노동자가 더 높은 물가를 예상하면 더 높은 임금을 요구하고, SRAS는 왼쪽으로 이동합니다.</li>
        <li><b>생산자에 대한 정부 조치</b>: 법인세와 규제(왼쪽), 보조금(오른쪽).</li>
      </ul>
      <p>갑작스러운 이동은 <b>공급 충격</b>(3.6)입니다. 왼쪽 이동은 곡선이 더 높아 보여도 SRAS의 <i>감소</i>입니다.</p>`,
    cam: { target: [ST.sras + 0.2, 0.1, 0], az: -6, el: 6, dist: 42 }, lit: 'wages', look: {}, scene: 'sras',
    fig: "물가는 움직이고, 임금은 고정되어 있다",
  },
  {
    kicker: '3.4', title: "장기 총공급", sub: "완전고용 산출량에서 수직이다",
    body: `
      <p class="lede">장기에는 임금을 포함한 모든 가격이 조정될 시간이 있습니다. 그러면 물가 수준은 더 이상 생산량을 바꾸지 않습니다. <b>LRAS</b>는 수직입니다.</p>
      <p>LRAS의 위치는 <b>완전고용 산출량</b>(잠재 산출량, <i>Y</i><sub>F</sub>)입니다. 실업률이 <b>자연실업률</b>일 때 경제가 자원과 기술로 생산하는 양입니다. 여기서는 $${YF}십억입니다. 모든 가격과 임금이 두 배가 되어도 기업은 더 생산할 이유가 없습니다.</p>
      <p>LRAS와 <b>생산 가능 곡선</b>(1장)은 같은 것을 말합니다. PPC 위의 점은 모든 자원을 완전히 사용하는 산출량, 곧 LRAS 위의 산출량입니다. PPC 안쪽의 점은 자원이 놀고 있는 상태로, LRAS의 왼쪽에 있는 산출량이며 경기 침체 갭입니다.</p>
      <p>PPC를 바깥으로 옮기는 요인은 LRAS를 오른쪽으로 옮깁니다. 더 많거나 더 나은 <b>노동</b>(인구, 교육과 훈련: 인적 자본), 더 많은 <b>물적 자본</b>, 더 나은 <b>기술</b>, 더 많은 <b>천연자원</b>입니다. 그림에서 잠재 산출량은 $${YF}에서 $${M.YF2.toFixed(0)}십억으로 ${(100 * M.GROW).toFixed(0)}% 증가합니다. 이것이 <b>경제 성장</b>이며, 5장에서 그 원인을 다시 다룹니다.</p>
      <p>AD나 SRAS의 변화는 단기 산출량을 움직이고, 경제의 생산 능력이 변할 때만 LRAS가 움직입니다.</p>`,
    cam: { target: [ST.lras - 0.2, 0.2, 0], az: -4, el: 5, dist: 50 }, lit: 'growth', look: {}, scene: 'lras',
    fig: "성장: PPC는 바깥으로, LRAS는 오른쪽으로",
  },
  {
    kicker: '3.5', title: "AD–AS 모형의 균형", sub: "단기와 장기, 그리고 산출 갭",
    body: `
      <p class="lede"><b>단기 균형</b>은 AD와 SRAS가 만나는 점으로, 물가 수준과 실질 GDP를 정합니다. 이 점이 LRAS 위에도 있으면 경제는 <b>장기 균형</b>에 있습니다.</p>
      <p>경제는 거기서 출발합니다. 물가 수준 ${P0}, 실질 GDP $${YF}십억, 실업률은 자연실업률입니다. 그러면:</p>
      <ul>
        <li>균형 산출량이 <i>Y</i><sub>F</sub>보다 <b>낮으면</b> <b>경기 침체</b>(음의) <b>산출 갭</b>입니다. $${LO.y}십억에서 갭은 ${LO.y} − ${YF} = −$${n0(-LO.gap)}십억이며, 잠재 산출량의 ${n0(-100 * LO.gap / YF)}%입니다. 실업률은 자연실업률보다 높습니다.</li>
        <li>균형 산출량이 <i>Y</i><sub>F</sub>보다 <b>높으면</b> <b>인플레이션</b>(양의) 갭입니다. $${HI.y}십억에서 +$${n0(HI.gap)}십억입니다. 실업률은 자연실업률보다 낮고 물가에는 상승 압력이 있습니다.</li>
      </ul>
      <p><b>시험을 위한 그리기.</b> 축(물가 수준, 실질 GDP 또는 실질 산출량), 곡선 AD, SRAS, LRAS, 그리고 축 위의 균형 물가 수준과 산출량(PL<sub>1</sub>, <i>Y</i><sub>1</sub>)을 표시하고, LRAS 아래에 <i>Y</i><sub>F</sub>를 적습니다. 경기 침체 갭에서는 <i>Y</i><sub>1</sub>이 <i>Y</i><sub>F</sub>의 왼쪽에, 인플레이션 갭에서는 오른쪽에 있습니다.</p>`,
    cam: { target: [ST.open - 0.2, -0.4, 0], az: 8, el: 12, dist: 32 }, lit: 'gap', look: {}, scene: 'open',
    fig: "완전고용과의 격차",
  },
  {
    kicker: '3.6', title: "수요 충격", sub: "AD가 움직이면 물가와 산출량이 같은 방향으로 움직인다",
    body: `
      <p class="lede">AD가 이동하면 균형은 SRAS를 따라 미끄러지며, 물가 수준과 실질 GDP는 <b>같은</b> 방향으로 움직입니다.</p>
      <table class="data"><tr><th></th><th>물가 수준</th><th>실질 GDP</th><th>실업</th></tr>
        <tr><td>AD 왼쪽(지출 감소)</td><td>${P0} → ${LO.p}</td><td>${YF} → ${LO.y}</td><td>증가</td></tr>
        <tr><td>AD 오른쪽(지출 증가)</td><td>${P0} → ${HI.p}</td><td>${YF} → ${HI.y}</td><td>감소</td></tr></table>
      <p>물가를 끌어올리는 AD 증가는 <b>수요견인 인플레이션</b>입니다. AD는 $${M.SHIFT}십억 움직였지만 실질 GDP는 $${n0(HI.gap)}십억만 움직였습니다. SRAS가 우상향이므로 늘어난 지출의 일부가 물가 상승으로 흡수되기 때문입니다.</p>
      <p>AD–AS 문제는 사슬로 답하세요. 사건 → 어느 곡선이 어느 방향으로 → 새로운 물가 수준, 실질 GDP, 실업. 주식 시장 붕괴: 자산 감소 → 소비 감소 → AD 왼쪽 → 물가 하락, 실질 GDP 감소, 실업 증가.</p>
      <p>단기에는 수요 충격 이후 인플레이션과 실업이 반대 방향으로 움직입니다. 5장에서는 이를 단기 필립스 곡선으로 그립니다.</p>`,
    cam: { target: [ST.open + 0.2, 0, 0], az: -10, el: 5, dist: 31 }, lit: 'ad', look: {}, scene: 'open',
    fig: "물가와 산출량을 함께 보기",
  },
  {
    kicker: '3.6', title: "공급 충격", sub: "SRAS가 움직이면 물가와 산출량이 반대로 움직인다",
    body: `
      <p class="lede">SRAS가 이동하면 균형은 AD를 따라 미끄러지며, 물가 수준과 실질 GDP는 <b>반대</b> 방향으로 움직입니다.</p>
      <p>유가 급등 같은 <b>부정적 공급 충격</b>은 모든 산출 수준에서 비용을 높여 SRAS를 왼쪽으로 이동시킵니다. 그림에서 물가 수준은 ${P0}에서 ${ST2.p}(으)로 오르고 실질 GDP는 $${ST2.y}십억으로 떨어집니다. 물가는 오르고 산출은 줄어드는 이 상태가 <b>스태그플레이션</b>이며, 이 인플레이션은 <b>비용 인상</b> 인플레이션입니다.</p>
      <p>가장 잘 알려진 사례입니다. 미국에 대한 아랍의 석유 금수 조치는 1973년 10월에 시작되었고, 1974년 1월에는 석유 가격이 이전의 거의 네 배가 되었습니다. 1973년 11월부터 1975년 3월까지 경기 침체가 이어졌고 1974년에는 두 자릿수 인플레이션이 나타났으며, 실업률은 1975년 5월에 9.0%에 이르렀습니다.</p>
      <p><b>긍정적 공급 충격</b>(더 싼 에너지, 생산성 급증)은 SRAS를 오른쪽으로 이동시킵니다. 물가는 낮아지고 산출은 <i>늘어</i>, 여기서는 ${BOON.p}와(과) $${BOON.y}십억이 됩니다.</p>
      <p><b>두 곡선이 동시에 움직일 때.</b> AD가 오른쪽으로, SRAS가 왼쪽으로 이동하면 물가 수준은 분명히 오르지만 실질 GDP는 오를 수도 내릴 수도 있습니다. 어느 이동이 더 큰지에 달려 있습니다. 한 변수에 대한 두 효과가 상충하면, 추가 정보 없이는 그 변화가 <b>불확정적</b>입니다.</p>`,
    cam: { target: [ST.shock + 0.3, 0.1, 0], az: -12, el: 7, dist: 33 }, lit: 'shsras', look: {}, scene: 'shock',
    fig: "스태그플레이션",
  },
  {
    kicker: '3.7', title: "장기 자동 조정", sub: "임금이 조정되고, 경제는 LRAS로 돌아온다",
    body: `
      <p class="lede">그대로 두면 갭에 있는 경제는 완전고용 산출량으로 돌아옵니다. 장기에는 명목임금과 다른 투입 요소 가격이 조정되기 때문입니다.</p>
      <p><b>경기 침체 갭.</b> AD가 감소하여 산출량은 $${LO.y}십억이고 실업이 높습니다. 일자리를 찾는 사람이 많으므로 명목임금은 결국 하락합니다. 비용이 낮아져 SRAS가 오른쪽으로 이동하고, 균형이 다시 LRAS 위에 놓일 때까지 계속됩니다. 실질 GDP는 다시 $${LR2.y}십억이 되고 물가 수준은 더 낮은 ${LR2.p}입니다.</p>
      <p><b>인플레이션 갭.</b> 그 뒤 AD가 회복됩니다. 새로운 SRAS에서 산출량은 $${B2.y}십억으로 초과합니다. 노동이 부족하므로 명목임금이 오르고, SRAS는 산출량이 다시 $${YF}십억이 될 때까지 왼쪽으로 이동하며 물가 수준은 ${P0}이 됩니다.</p>
      <p>어느 쪽이든 장기에는 LRAS에서 끝납니다. 수요 충격은 물가 수준을 영구적으로 바꾸지만 실질 산출량은 바꾸지 않습니다.</p>
      <p>문제는 시간입니다. 임금은 천천히 떨어집니다. 노동자는 임금 삭감에 저항하고 계약은 몇 년씩 이어지므로, 경기 침체가 스스로 해소되기까지 오래 걸릴 수 있습니다. 이 지연이 정책이 필요한 이유입니다(3.8).</p>`,
    cam: { target: [ST.adj + 0.3, 0.1, 0], az: -8, el: 6, dist: 33 }, lit: 'adjsras', look: {}, scene: 'adj',
    fig: "SRAS가 LRAS로 되돌아온다",
  },
  {
    kicker: '3.8', title: "재정정책", sub: "갭을 겨냥한 정부 지출과 세금",
    body: `
      <p class="lede"><b>재정 정책</b>은 정부 구매, 세금, 이전 지출을 사용해 AD를 이동시키는 것입니다. <b>재량적</b> 재정 정책은 새 법률로 이루어지는 의도적인 변화이며, 미국에서는 의회와 대통령이 합니다.</p>
      <ul>
        <li><b>확장적</b> 정책은 경기 침체 갭에 쓰며, <i>G</i> 증가, 세금 감면, 이전 지출 증가가 있습니다. AD가 오른쪽으로 이동하여 실질 GDP는 증가, 실업은 감소, 물가 수준은 상승합니다.</li>
        <li><b>긴축적</b> 정책은 인플레이션 갭에 쓰며, <i>G</i> 감소, 세금 인상, 이전 지출 감소가 있습니다. AD가 왼쪽으로 이동하여 물가 수준은 하락(또는 인플레이션 감소), 실질 GDP는 감소합니다.</li>
      </ul>
      <p>그림에서 경제는 $${LO.y}십억의 경기 침체 갭에서 출발합니다. 정부 구매가 $${M.POLICY_G.toFixed(0)}십억 늘고, 승수가 ${KS}이므로 AD는 ${KS} × ${M.POLICY_G.toFixed(0)} = $${M.SHIFT}십억만큼 오른쪽으로 이동하여 완전고용으로 돌아옵니다. 이후 호황으로 인플레이션 갭이 생기면, 같은 크기의 <i>G</i> 감소가 그 갭을 닫습니다.</p>
      <p>확장적 정책은 보통 정부의 <b>재정 적자</b>(지출에서 세수를 뺀 것)를 늘리거나 흑자를 줄이고, 긴축적 정책은 그 반대입니다.</p>`,
    cam: { target: [ST.fis - 0.8, 0.1, 0], az: -8, el: 6, dist: 40 }, lit: 'fisad', look: {}, scene: 'fis',
    fig: "정책이 AD를 LRAS까지 이동시킨다",
  },
  {
    kicker: '3.8', title: "얼마나 변화시켜야 할까?", sub: "격차를 승수로 나눈 값",
    body: `      <p class="lede">격차를 메우려면 지출이나 세금의 변화량은 격차를 알맞은 승수로 나눈 값입니다.</p>
      <p>경기 침체 갭이 $${n0(-LO.gap)} billion이고 MPC = ${MPC}일 때:</p>
      <ul>
        <li><b><i>G</i> 이용 시</b>: ${n0(-LO.gap)} ÷ ${KS} = $${M.GAP_MIN.toFixed(0)} billion 증가.</li>
        <li><b>세금 이용 시</b>: ${n0(-LO.gap)} ÷ ${n0(-M.KT)} = $${(-LO.gap / -M.KT).toFixed(0)} billion 감세. 감세액의 일부는 저축되므로 더 큰 변화가 필요합니다.</li>
      </ul>
      <p>이는 AP 시험이 요구하는 답이며, 흔히 <b>최소</b> 변화량을 묻습니다. 이 단어가 중요합니다. 승수는 물가 수준이 변하지 않는다고 가정하기 때문입니다. SRAS가 우상향하면 AD 이동분의 일부는 생산이 아니라 물가를 올립니다. 그래서 그림의 AD는 실질 GDP를 $${n0(-LO.gap)} billion 늘리려면 $${M.SHIFT} billion 이동해야 합니다(Δ<i>G</i> = $${M.POLICY_G.toFixed(0)} billion). 같은 이유로 승수는 지출 변화에 따른 실질 GDP 변화의 <b>최대</b>값을 줍니다.</p>
      <p><b>시차</b>는 재량적 정책의 효과를 약화시킵니다. 격차를 파악하고, 법을 통과시키고, 지출이 실제로 이루어지기까지 시간이 걸립니다. 그사이 격차가 달라질 수 있습니다.</p>`,
    cam: { target: [ST.fis - 0.6, 0.1, 0], az: 6, el: 6, dist: 42 }, lit: 'gcol', look: {}, scene: 'fis',
    fig: "ΔG와 그것이 만드는 이동",
  },
  {
    kicker: '3.9', title: "자동 안정화 장치", sub: "새로운 법이 필요 없는 재정정책",
    body: `      <p class="lede"><b>자동안정화장치</b>는 이미 있는 법에 따라 경기 순환과 반대 방향으로 저절로 움직이는 세금과 이전지출입니다.</p>
      <ul>
        <li><b>누진 소득세.</b> 소득이 늘면 추가로 버는 1달러 중 더 많은 부분이 과세되므로, 세수는 호황에서 소득보다 빠르게 늘고 침체에서 더 빠르게 줄어듭니다.</li>
        <li>실업보험, 식품 지원(SNAP) 같은 <b>이전지출</b>: 침체에서는 받는 사람이 늘고, 호황에서는 줄어듭니다.</li>
      </ul>
      <p>침체에서는 세금이 줄고 이전지출이 늘어, 가처분소득과 이에 좌우되는 지출이 생산보다 덜 줄어듭니다. 호황에서는 반대로 지출이 억제됩니다. 승수의 각 단계마다 일부는 세금으로 새어 나가거나 이전지출로 되돌아오므로 승수가 작아지고 모든 변동이 완만해집니다.</p>
      <p>그림은 가상의 경기 순환입니다. 회색은 안정화장치가 없을 때 실질 GDP가 변동하는 폭, 검은색은 있을 때의 폭입니다. 경제가 <i>Y</i><sub>F</sub> 아래로 내려가면 세수(빨강)는 줄고 이전지출(파랑)은 늘어납니다.</p>
      <p>이들은 결정 시차 없이 작동하지만 격차를 <b>완화</b>할 뿐 메우지는 못합니다. 또한 표결 없이도 재정적자가 침체에서는 커지고 호황에서는 줄어들게 합니다.</p>`,
    cam: { target: [ST.stab - 4.0, -0.4, 0], az: -6, el: 5, dist: 40 }, lit: 'stabilizers', look: {}, scene: 'stab',
    fig: "경기 순환을 거스르기",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const eqFacts = q => [["실질 GDP", `$${q.y.toFixed(0)} bn`], ["물가 수준", q.p.toFixed(1)], ["산출 갭", `${n0(q.gap)} ($ bn)`]];
const at = (s, key, a, b) => M.eq(a(M.clk(s, key)), b(M.clk(s, key)));
const open = s => at(s, 'open', M.openA, () => 0), shock = s => at(s, 'shock', () => 0, M.shockS), adj = s => at(s, 'adj', M.adjA, M.adjS), fis = s => at(s, 'fis', M.fisA, () => 0);
const lrasPlate = { text: `장기 총공급: 완전고용 산출량에서 수직입니다. 장기에는 임금과 물가가 완전히 조정되므로 산출량은 물가 수준이 아니라 자원과 기술이 결정합니다.`, facts: () => [['Y_F', `$${YF} bn`], ['unemployment', "자연율 수준에서"]] };
const adPlate = sA => [["AD의 이동", `${n0(sA / E.b)} ($ bn)`]];
const srPlate = sS => [["SRAS의 이동", `${n0(-sS / E.d)} ($ bn)`]];
export const PLATES = {
  lras: lrasPlate, shlras: lrasPlate, adjlras: lrasPlate, fislras: lrasPlate,
  ad: { text: "총수요. 모든 물가 수준에서 지출이 줄면(부 감소, 신뢰 하락, 달러 강세) 왼쪽으로, 늘면 오른쪽으로 이동합니다.", facts: s => adPlate(M.openA(M.clk(s, 'open'))) },
  sras: { text: "단기 총공급. 이 페이지에서는 변하지 않습니다. 여기서의 충격은 수요 충격입니다.", facts: () => [['slope', `$ bn당 ${E.d}`]] },
  gap: { text: "AD와 SRAS가 만나는 단기 균형(파랑). 빨강은 완전고용 산출량과의 거리, 즉 GDP 갭입니다. 물가축의 파란 구간은 100에서의 물가 수준 변화입니다.", facts: s => eqFacts(open(s)) },
  adcurve: { text: "총수요: 각 물가 수준에서 수요되는 실질 GDP. 부, 이자율, 환율 효과 때문에 우하향합니다.", facts: () => [["PL 100에서", `$${M.yOf(100).toFixed(0)} bn`], ["PL 1포인트당", `−$${(1 / E.b).toFixed(0)} bn`]] },
  slide: { text: "AD를 따라 움직이는 것: 물가 수준만 변했습니다. AD가 이동하려면 모든 물가 수준에서 지출이 변해야 합니다.", facts: s => { const p = M.whyP(M.clk(s, 'why')); return [["물가 수준", p.toFixed(1)], ["수요되는 실질 GDP", `$${M.yOf(p).toFixed(0)} bn`]]; } },
  spend: { text: "수요되는 실질 GDP를 구성 요소별로 나타낸 것입니다. G는 고정이고, C는 부 효과로, I는 이자율 효과로, NX는 환율 효과로 물가 수준에 따라 줄어듭니다.", facts: s => { const d = D(M.whyP(M.clk(s, 'why'))); return [['C', d.C.toFixed(0)], ['I', d.I.toFixed(0)], ['G', `${d.G}`], ['NX', d.NX.toFixed(1)]]; } },
  gspend: { text: `정부가 $${M.DG} billion를 더 구매합니다(빨강). 이는 누군가의 소득이 되고, 그 사람은 그중 ${MPC}를 지출합니다. 이런 식으로 매 단계가 앞 단계의 ${MPC}가 됩니다. 누적 합은 ${M.DG}/(1 − ${MPC}) = ${M.DY_G.toFixed(0)}에 가까워집니다.`, facts: s => { const n = Math.min(Math.ceil(M.multN(M.clk(s, 'mult')) - 0.4), M.ROUNDS); return [['rounds', `${Math.max(n, 0)}`], ["지금까지의 합계", `$${M.sumG(Math.max(n, 0)).toFixed(1)} bn`], ['multiplier', KS]]; } },
  taxcut: { text: `$${M.DT} billion 감세. 가계는 그중 ${MPS}를 저축하고(회색) ${(M.MPC * M.DT).toFixed(0)}를 지출하며, 이후 단계는 지출 증가 때와 같습니다. 누적 합은 ${M.DY_T.toFixed(0)}에 가까워집니다.`, facts: s => { const n = Math.min(Math.ceil(M.multN(M.clk(s, 'mult')) - 0.4), M.ROUNDS); return [['rounds', `${Math.max(n, 0)}`], ["지금까지의 합계", `$${M.sumT(Math.max(n, 0)).toFixed(1)} bn`], ["조세 승수", KT]]; } },
  balanced: { text: `G와 세금이 모두 $${M.DG} billion 증가: 지출이 ${M.DY_G.toFixed(0)}을 더하고 세금이 ${M.DY_T.toFixed(0)}을 뺍니다. 실질 GDP는 G의 변화만큼 증가합니다. 균형재정승수는 1입니다.`, facts: () => [["G로부터", `+${M.DY_G.toFixed(0)}`], ["세금으로부터", `−${M.DY_T.toFixed(0)}`], ['net', `+${M.DY_BB.toFixed(0)}`]] },
  srcurve: { text: "단기 총공급: 명목임금과 일부 다른 투입물 가격이 한동안 고정되어 있으므로 우상향합니다.", facts: () => [['slope', `$ bn당 ${E.d}`], ["PL 100에서", `$${YF} bn`]] },
  srlras: lrasPlate,
  srpoint: { text: "SRAS를 따라 움직이는 것: 명목임금은 그대로인데 물가 수준이 변하므로 산출량이 변합니다.", facts: s => { const p = M.srP(M.clk(s, 'sras')); return [["물가 수준", p.toFixed(1)], ["공급되는 실질 GDP", `$${M.srY(p).toFixed(0)} bn`]]; } },
  wages: { text: "기업이 받는 판매가(파랑)와 노동자에게 지급하는 임금(회색). 단기에는 임금이 고정되어 있으므로 실질임금 W/P는 물가 수준과 반대로 움직입니다.", facts: s => { const p = M.srP(M.clk(s, 'sras')); return [["물가 수준", p.toFixed(1)], ["명목 임금", `${M.W0}`], ["실질 임금", M.realW(p).toFixed(1)]]; } },
  ppc: { text: "생산가능곡선. 곡선 위의 점은 모든 자원을 완전히 사용하며, LRAS에서의 산출량에 해당합니다.", facts: () => [["곡선 위에", "완전고용"], ["그 안쪽", "경기 침체 갭"]] },
  growth: { text: "성장: 노동, 자본, 인적 자본, 천연자원이 늘거나 기술이 나아지면 PPC와 LRAS가 함께 오른쪽으로 이동합니다.", facts: s => { const u = M.lrU(M.clk(s, 'lras')); return [["잠재 산출량", `$${(YF + (M.YF2 - YF) * u).toFixed(0)} bn`], ['growth', `${(100 * M.GROW * u).toFixed(1)}%`]]; } },
  lrcurve: lrasPlate,
  shad: { text: "총수요는 변하지 않습니다. 공급 충격은 균형을 AD를 따라 움직입니다.", facts: () => [["PL 100에서", `$${YF} bn`]] },
  shsras: { text: "공급 충격으로 이동한 SRAS: 비용이 오르면(유가 급등) 왼쪽, 내리면 오른쪽으로 이동합니다.", facts: s => srPlate(M.shockS(M.clk(s, 'shock'))) },
  sheq: { text: "부정적 공급 충격: 물가 수준 상승과 산출량 감소, 즉 스태그플레이션. 긍정적 공급 충격: 물가 수준 하락과 산출량 증가.", facts: s => eqFacts(shock(s)) },
  adjad: { text: "총수요: 감소하여 경기 침체 갭이 생기고, 이후 회복하여 인플레이션 갭이 생깁니다.", facts: s => adPlate(M.adjA(M.clk(s, 'adj'))) },
  adjsras: { text: "SRAS는 명목임금이 조정되면서 움직입니다. 실업이 많아 임금이 내리면 오른쪽, 노동이 부족해 임금이 오르면 왼쪽으로 갑니다. 산출량이 완전고용으로 돌아오면 멈춥니다.", facts: s => srPlate(M.adjS(M.clk(s, 'adj'))) },
  adjeq: { text: "균형. 모든 조정은 LRAS에서 끝나며, 물가 수준만 달라진 채 남습니다.", facts: s => eqFacts(adj(s)) },
  fisad: { text: `정책으로 이동한 총수요: G 1달러당 $${KS}만큼 움직입니다. 정책의 목표는 균형을 LRAS 위에 두는 것입니다.`, facts: s => adPlate(M.fisA(M.clk(s, 'fis'))) },
  fissras: { text: "단기 총공급. 여기서는 재정정책의 영향을 받지 않습니다.", facts: () => [['slope', `$ bn당 ${E.d}`]] },
  fiseq: { text: "균형과 그 갭: 재정정책은 갭이 메워질 때까지 AD를 이동시킵니다.", facts: s => eqFacts(fis(s)) },
  gcol: { text: `정부 구매의 변화. +${M.POLICY_G.toFixed(0)}는 확장적, −${M.POLICY_G.toFixed(0)}는 긴축적입니다.`, facts: s => [['ΔG', `${n0(M.fisG(M.clk(s, 'fis')))} ($ bn)`], ['now', M.fisPhase(M.clk(s, 'fis'))]] },
  cycle: { text: "가상의 경기 순환 동안의 실질 GDP. 회색: 자동안정화장치가 없을 때의 변동. 검은색: 있을 때, 더 완만합니다.", facts: () => [["안정화 장치 없을 때의 변동", `±$${M.STAB.amp} bn`], ["안정화 장치 있을 때의 변동", `±$${(M.STAB.amp * M.STAB.damp).toFixed(0)} bn`]] },
  now: { text: "경기 순환에서 경제의 현재 위치: GDP 갭이 세금과 이전지출을 결정합니다.", facts: s => [["산출 갭", `${n0(M.gapAt(M.stabT(M.clk(s, 'stab'))))} ($ bn)`]] },
  stabilizers: { text: "완전고용 대비 변화로 나타낸 세수(빨강)와 이전지출(파랑). 침체에서는 세금이 줄고 이전지출이 늘며, 호황에서는 반대입니다. 새 법은 필요하지 않습니다.", facts: s => { const g = M.gapAt(M.stabT(M.clk(s, 'stab'))); return [['taxes', `${n1(M.taxes(g) - M.taxes(0))} ($ bn)`], ['transfers', `${n1(M.transfers(g) - M.transfers(0))} ($ bn)`]]; } },
};
