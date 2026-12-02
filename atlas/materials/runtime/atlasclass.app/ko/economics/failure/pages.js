// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 0.43
const usd = (v, n = 0) => (v < -1e-9 ? '−' : '') + `$${Math.abs(v).toFixed(n)}`;
const pc = (v, n = 0) => `${(100 * v).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const N = M.NEG, P = M.POS, NM = M.NEG_M, NO = M.NEG_O, PM = M.POS_M, PO = M.POS_O;
const [q1, q2] = M.EFF_AT;
const PE = M.PIG_END, SE = M.SUB_END, PT = M.PT, P0 = M.PT_0, PTE = M.PT_END, PTS = M.PT_START;
const MO = M.MONO, M0 = M.MONO_0, MU = M.MONO_UNIT, ML = M.MONO_LUMP;
const R = M.REG, RM = M.REG_M, RF = M.REG_FAIR, RE = M.REG_EFF;
const goodsTable = tbl(['', 'rival', 'non-rival'], [["<b>배제 가능</b>", "사적재", "클럽재"], ["<b>배제 불가능</b>", "공유자원", "공공재"]]);
const effTable = tbl(['quantity', "마지막 단위의 MSB", "마지막 단위의 MSC", "사중손실"], [q1, NM.Q, q2].map(q => [q, usd(N.D(q)), usd(N.S(q)), `${usd(M.effDWL(q))}k`]));
const ptTable = tbl(['', "세금 없음", `tax ${usd(PT.t, 2)}`], [["수량(천 단위)", P0.Q, PTE.Q], ["구매자 지불", usd(PTS.Pb, 2), usd(PTE.Pb, 2)], ["판매자 수취", usd(PTS.Ps, 2), usd(PTE.Ps, 2)],
  ["소비자잉여", `${usd(PTS.cs, 1)}k`, `${usd(PTE.cs, 1)}k`], ["생산자잉여", `${usd(PTS.ps, 1)}k`, `${usd(PTE.ps, 1)}k`], ["세수", '–', `${usd(PTE.rev, 1)}k`], ["사중손실", '–', `${usd(PTE.dwl, 1)}k`]]);
const monoTable = tbl(['', "세금 없음", `단위당 세금 ${usd(MO.t)}`, `정액세 ${usd(MO.T)}k`], [['MC', 'unchanged', "세금만큼 상승", 'unchanged'], ['quantity', M0.Q, MU.Q, ML.Q], ['price', usd(M0.P), usd(MU.P), usd(ML.P)], ["그 수량에서의 ATC", usd(M0.atc, 2), usd(MU.atc, 2), usd(ML.atc, 2)], ['profit', `${usd(M0.profit)}k`, `${usd(MU.profit, 1)}k`, `${usd(ML.profit)}k`]]);
const regTable = tbl(['price', 'rule', "주택(천 채)", 'profit', "사중손실"], [
  [usd(RM.P), "규제 없음: MR = MC", RM.Q, `${usd(M.regProfit(RM.P))}k`, `${usd(M.regDWL(RM.P))}k`],
  [usd(RF.P), "공정 수익: P = ATC", RF.Q, `${usd(M.regProfit(RF.P))}k`, `${usd(M.regDWL(RF.P))}k`],
  [usd(RE.P), "사회적 최적: P = MC", RE.Q, `${usd(M.regProfit(RE.P))}k`, '$0']]);
const Q0 = M.quintiles(M.LOR.k0), Q1 = M.quintiles(M.LOR.k1);
const lorTable = tbl(["소득 점유 비율", "최하위 5분위", '2nd', '3rd', '4th', "최상위 5분위"], [["시장 소득", ...Q0.map(v => `${v.toFixed(1)}%`)], ["세금과 이전지출 후", ...Q1.map(v => `${v.toFixed(1)}%`)]]);
const T = M.TAX;
const taxTable = tbl(['income', ...T.kinds.map(k => k.name)], T.inc.map((y, i) => [`${usd(y)}k`, ...T.kinds.map(k => `${usd(k.paid[i], 1)}k (${pc(k.rates[i])})`)]));
const C = M.COM, F = M.FREE, W = M.WAGE;

export const PAGES = [
  {
    kicker: "6단원", title: "시장 실패와 정부의 역할", sub: "외부효과, 공공재, 그리고 불평등",
    body: `
      <p class="lede">경쟁시장은 구매자가 마지막 단위에서 얻는 편익이 판매자가 그것을 만드는 비용과 같아지는 수량을 만듭니다. 구매자와 판매자가 모든 편익과 모든 비용을 부담할 때만 그것이 사회에 최선의 수량입니다.</p>
<p>그림은 가상의 화학물질을 보여 줍니다. 생산자는 노동자와 재료 값을 내므로 공급은 그들의 <b>한계사적비용</b>입니다. 공장의 연기는 바람 부는 쪽 마을에 한 배럴마다 ${usd(N.mec)}의 비용을 입히지만, 그 비용은 구매자도 판매자도 내지 않습니다. 이를 더하면 빨간 곡선인 <b>한계사회비용</b>이 공급 위에 놓입니다. 시장은 한 주에 ${NM.Q}천 배럴을 만들지만 사회는 ${NO.Q}일 때 가장 좋습니다. 빨간 삼각형은 초과 배럴이 낭비하는 양입니다.</p>
<p>이것이 <b>시장실패</b>입니다. 시장 자체의 결과가 효율적이지 않습니다. 이 장은 시장이 어디서 실패하는지(외부효과, 공공재, 공유자원, 시장지배력), 정부가 각각에 무엇을 할 수 있는지(세금, 보조금, 규제, 가격통제, 반독점), 그리고 시장이 소득을 어떻게, 얼마나 불평등하게 분배하는지를 다룹니다.</p>
<p>이것은 AP 미시경제학의 6단원으로, 선택형 문항의 8–13%를 차지합니다. 2단원의 잉여와 세금, 3단원의 비용, 4단원의 독점, 5단원의 요소 지급 등 앞의 모든 내용을 활용합니다.</p>`,
    cam: { target: [ST.neg + 0.2, 0.1, 0], az: -16, el: 9, dist: 33 }, lit: 'dwl', look: {}, scene: 'neg',
    fig: "시장이 빼놓는 비용",
  },
  {
    kicker: '6.1', title: "사회적으로 효율적인 결과", sub: "한계사회편익이 한계사회비용과 같은 곳",
    body: `
      <p class="lede"><b>사회적 최적</b>(배분적으로 효율적) 수량은 마지막 단위의 <b>한계사회편익</b>이 그 <b>한계사회비용</b>과 같은 곳, 즉 MSB = MSC입니다. 거기서 총경제적 잉여가 가능한 한 큽니다.</p>
<p>이 화학물질이 해를 끼치지 않는다고 합시다. 그러면 수요곡선은 배럴마다 사회에 주는 한계편익이고 공급곡선은 사회에 드는 한계비용입니다. 둘은 ${NM.Q}천 배럴과 ${usd(NM.P)}에서 만나며, 총잉여(소비자잉여와 생산자잉여의 합, 파란색)는 ${usd(M.TS)}k입니다.</p>
<p>그림은 그 양쪽으로 수량을 움직입니다.</p>
${effTable}
<ul>
<li>${q1}에서 다음 배럴은 누군가에게 ${usd(N.D(q1))}의 가치가 있지만 만드는 비용은 ${usd(N.S(q1))}뿐입니다. ${NM.Q}까지의 모든 배럴이 잉여를 더하며, 만들지 않으면 그 잉여를 잃습니다.</li>
<li>${q2}에서 마지막 배럴들은 누구도 평가하는 가치보다 만드는 비용이 큽니다. ${usd(N.S(q2))} 대 ${usd(N.D(q2))}. 하나하나가 잉여를 없앱니다.</li>
</ul>
<p>효율적인 수량이 아닌 모든 수량에서 잃는 잉여가 <b>사중손실</b>(빨간색)입니다. 외부효과가 없는 완전경쟁시장에서는 구매자가 한계편익이 판매자의 한계비용과 같은 가격을 지불하므로 시장이 스스로 MSB = MSC에 닿습니다. 시장균형이 사회적 최적 수량입니다. 그래서 경제학자들은 이런 시장을 <b>사회적으로 효율적</b>이라고 부릅니다.</p>`,
    cam: { target: [ST.eff, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'effdwl', look: {}, scene: 'eff',
    fig: "잉여는 MSB = MSC에서 가장 크다",
  },
  {
    kicker: '6.1', title: "시장이 실패하는 이유", sub: "사적 유인과 사중손실",
    body: `
      <p class="lede">합리적인 구매자와 판매자는 <i>사적</i> 한계편익과 <i>사적</i> 한계비용을 같게 만듭니다. 이것이 사회적인 값과 다르거나 누군가 시장지배력을 가지면 시장의 선택은 효율적이지 않습니다.</p>
<p>시장균형이 사회적 최적 수량과 같은 것은 모든 사회적 편익과 비용을 시장 참여자가 부담할 때(<b>내부화</b>)뿐입니다. 다음의 경우 달라집니다.</p>
<ul>
<li><b>시장지배력</b>: 독점, 과점, 독점적 경쟁 기업이 가격을 올리려고 생산을 제한하므로 생산 수량에서 P &gt; MC가 됩니다(4단원).</li>
<li>생산이나 소비에서의 긍정적 또는 부정적 <b>외부효과</b>(6.2).</li>
<li><b>정보 비대칭</b>: 한쪽이 다른 쪽보다 더 많이 압니다(중고차 판매자, 보험 가입자). 그래서 이루어졌어야 할 일부 거래가 일어나지 않습니다.</li>
<li>시장이 너무 적게 만들거나 전혀 만들지 않는 <b>공공재</b>(6.3).</li>
</ul>
<p>효율적인 수량이 아닌 수량을 만들면 사중손실이 생깁니다. 그래프에서는 MSB와 MSC 사이의 삼각형이며, 생산 수량에서 효율적 수량까지입니다. 그 넓이는 ½ × 밑변 × 높이입니다. 위의 ${q2}천 배럴에서: ½ × (${q2} − ${NM.Q}) × (${usd(N.S(q2))} − ${usd(N.D(q2))}) = 한 주에 ${usd(M.effDWL(q2))}k.</p>
<p>정책 입안자는 <b>비용편익분석</b>으로 해결책을 따집니다. 정책이 얻는 것이 드는 것보다 크면 할 가치가 있습니다. 잘 설계된 정책은 시장의 선택이 MSB = MSC에 닿게 해서 비효율을 없앱니다.</p>`,
    cam: { target: [ST.eff + 0.4, 0.2, 0], az: 6, el: 6, dist: 27 }, lit: 'qline', look: {}, scene: 'eff',
    fig: "효율적이지 않은 수량은 잉여를 낭비한다",
  },
  {
    kicker: '6.2', title: "부정적 외부효과", sub: "한계사회비용이 한계사적비용보다 높다",
    body: `
      <p class="lede"><b>외부효과</b>는 시장 거래의 비용이나 편익이 거래 밖의 누군가에게 미치는 것입니다. <b>부정적 외부효과</b>는 외부비용이며, 오염, 소음, 혼잡이 그 예입니다.</p>
<p>화학물질 생산자는 마을의 비용이 아니라 자기 비용에 반응합니다. 공급은 <b>한계사적비용</b>(MPC)입니다. <b>한계외부비용</b>(MEC, 파란 화살표)은 한 배럴에 ${usd(N.mec)}이므로</p>
<p style="text-align:center">MSC = MPC + MEC</p>
<p>이고 빨간 MSC 곡선은 공급보다 ${usd(N.mec)} 위에 있습니다. 구매자에게는 자기 구매 외에 해가 없으므로 수요는 <b>한계사적편익</b>이자 한계사회편익입니다.</p>
<ul>
<li>시장: MPB = MPC, ${NM.Q}천 배럴과 ${usd(NM.P)}.</li>
<li>사회적 최적: MSB = MSC, ${NO.Q}천 배럴과 ${usd(NO.P)}.</li>
</ul>
<p>부정적 외부효과는 너무 낮은 가격에서 <b>과잉생산</b>으로 이어집니다. ${NO.Q}에서 ${NM.Q}까지의 배럴은 사회에 가치보다 비용이 더 큽니다. 사중손실은 그 배럴들에 걸친 MSC와 수요 사이의 삼각형이고 최적 쪽을 가리킵니다. ½ × ${NM.Q - NO.Q} × ${usd(N.mec)} = 한 주에 ${usd(M.NEG_DWL)}k.</p>
<p>시험에서 그리는 방식으로 그리세요. MPC(= S), 그 위의 MSC, D = MPB = MSB, D가 MPC와 만나는 시장 수량 <i>Q</i><sub>m</sub>, D가 MSC와 만나는 사회적 최적 <i>Q</i>*를 표시하고 그 사이 삼각형에 음영을 칠합니다.</p>`,
    cam: { target: [ST.neg, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'msc', look: {}, scene: 'neg',
    fig: "너무 많이 만들어진다",
  },
  {
    kicker: '6.2', title: "긍정적 외부효과", sub: "한계사회편익이 한계사적편익보다 높다",
    body: `
      <p class="lede"><b>긍정적 외부효과</b>는 외부편익입니다. 독감 예방접종은 감염시켰을 사람들도 보호하고, 교육, 연구, 잘 가꾼 정원도 다른 사람에게 도움이 됩니다.</p>
<p>가상의 도시에서 독감 예방접종 구매자는 자기 보호만 따지므로 수요는 <b>한계사적편익</b>(MPB)입니다. 접종 한 번은 다른 사람들에게도 ${usd(P.meb)}의 <b>한계외부편익</b>(MEB)을 줍니다.</p>
<p style="text-align:center">MSB = MPB + MEB</p>
<ul>
<li>시장: MPB = MPC, ${PM.Q}천 회와 ${usd(PM.P)}.</li>
<li>사회적 최적: MSB = MSC, ${PO.Q}천 회, 이때 MSC는 ${usd(PO.P)}.</li>
</ul>
<p>긍정적 외부효과는 <b>과소생산</b>으로 이어집니다. ${PM.Q}에서 ${PO.Q}천 회까지의 접종은 사회에 비용보다 더 큰 가치가 있지만 아무도 사지 않습니다. 사중손실은 그 접종들에 걸친 MSB와 공급 사이의 삼각형이고 최적 쪽을 향해 열려 있습니다. ½ × ${PO.Q - PM.Q} × ${usd(P.meb)} = ${usd(M.POS_DWL)}k.</p>
<p>외부효과는 <b>재산권</b>이 잘 정의되지 않았거나(연기가 가는 공기는 누구의 것도 아닙니다) <b>거래비용</b>이 너무 높아 영향받는 사람들이 원인 제공자와 협상할 수 없을 때(도시 전체가 한 사람 한 사람에게 접종 비용을 줄 수는 없습니다) 생깁니다. 합리적 행위자는 외부 비용과 편익이 아니라 사적 비용과 편익에 반응합니다.</p>
<p>같은 생각이 공공재에도 이어집니다. 재화가 배제 불가능하면 사람들은 대가 없이 누리는 <b>무임승차</b> 유인을 갖습니다(6.3).</p>`,
    cam: { target: [ST.pos, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'msb', look: {}, scene: 'pos',
    fig: "너무 적게 구매된다",
  },
  {
    kicker: '6.2', title: "부정적 외부효과의 교정", sub: "피구세, 규제, 재산권",
    body: `
      <p class="lede">한계외부비용과 같은 단위당 세금인 <b>피구세</b>는 생산자가 각 단위의 사회적 비용 전체를 지불하게 하고, 그러면 시장이 사회적 최적 수량을 선택합니다.</p>
<p>배럴마다 ${usd(N.mec)}의 세금을 매깁니다. 공급은 세금만큼 올라 MSC 위에 놓입니다. 새 균형은 다음과 같습니다.</p>
<ul>
<li>수량이 ${NM.Q}에서 ${PE.Q}천 배럴로 줄어 사회적 최적 수량이 됩니다.</li>
<li>구매자는 ${usd(PE.Pb)}을 지불하고 판매자는 세후 ${usd(PE.Ps)}을 가집니다.</li>
<li>정부는 한 주에 ${usd(N.mec)} × ${PE.Q} = ${usd(PE.rev)}k를 거둡니다(파란색).</li>
<li>${usd(M.NEG_DWL)}k의 사중손실이 사라집니다. 외부효과가 <b>내부화</b>되었습니다.</li>
</ul>
<p>외부효과가 없는 시장에서는 세금이 사중손실을 만들지만(6.4) 여기서는 사중손실을 <i>없앱니다</i>. 차이는 세금이 무엇을 교정하느냐입니다.</p>
<p>부정적 외부효과에 대한 다른 정책:</p>
<ul>
<li><b>환경 규제</b>: 배출 한도나 의무 기술.</li>
<li><b>재산권 부여</b>: 마을이 깨끗한 공기를 소유하면 공장은 오염하는 대가를 마을에 내야 합니다.</li>
<li><b>민간 거래를 통한 권리 재배정</b>: 사고팔 수 있는 오염 배출권은 가장 싸게 오염을 줄일 수 있는 기업이 줄이게 합니다. 거래비용이 낮으면 당사자들이 협상으로 효율적 결과에 이를 수 있습니다(코즈 정리).</li>
</ul>`,
    cam: { target: [ST.pigou, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'taxS', look: {}, scene: 'pigou',
    fig: "외부비용과 같은 세금",
  },
  {
    kicker: '6.2', title: "긍정적 외부효과의 교정", sub: "피구 보조금, 공공 공급",
    body: `
      <p class="lede">한계외부편익과 같은 단위당 보조금인 <b>피구 보조금</b>은 구매자가 다른 사람들의 편익도 헤아리게 하고, 그러면 시장이 사회적 최적 수량을 선택합니다.</p>
<p>독감 예방접종 구매자에게 ${usd(P.meb)}씩 지급합니다. 구매자가 지불할 용의가 있는 금액이 보조금만큼 올라 수요가 MSB 위로 이동합니다. 새 균형은 다음과 같습니다.</p>
<ul>
<li>수량이 ${PM.Q}에서 ${SE.Q}천 회로 늘어 사회적 최적 수량이 됩니다.</li>
<li>판매자는 접종당 ${usd(SE.Ps)}을 받고, 구매자는 보조금 후 ${usd(SE.Ps)} − ${usd(P.meb)} = ${usd(SE.Pb)}을 지불합니다.</li>
<li>보조금은 정부에 ${usd(P.meb)} × ${SE.Q} = ${usd(SE.cost)}k가 듭니다(파란색).</li>
<li>${usd(M.POS_DWL)}k의 사중손실이 사라집니다.</li>
</ul>
<p>보조금을 판매자에게 줄 수도 있습니다. 공급이 ${usd(P.meb)}만큼 내려가고 시장은 같은 가격에서 같은 ${SE.Q}천 회에 이릅니다. 단위당 세금이나 보조금을 누가 받는지는 누가 최종적으로 부담하거나 이득을 보는지를 바꾸지 않습니다.</p>
<p>긍정적 외부효과에 대한 다른 정책: <b>공공 공급</b>(공공 의료기관의 무료 접종, 공립학교), 그 재화를 요구하는 규정(학교 예방접종 의무).</p>`,
    cam: { target: [ST.subsidy, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'subD', look: {}, scene: 'subsidy',
    fig: "외부편익과 같은 보조금",
  },
  {
    kicker: '6.3', title: "사적재와 공공재", sub: "경합적인가 아닌가, 배제 가능한가 아닌가",
    body: `
      <p class="lede">두 질문이 모든 재화를 분류합니다. <b>경합적</b>인가: 한 사람이 쓰면 다른 사람 몫이 줄어드는가? <b>배제 가능</b>한가: 대가를 내지 않는 사람이 쓰지 못하게 막을 수 있는가?</p>
${goodsTable}
<ul>
<li><b>사적재</b>는 경합적이고 배제 가능합니다. ${M.GOODS[0].eg}. 시장이 잘 공급합니다.</li>
<li><b>공공재</b>는 비경합적이고 배제 불가능합니다. ${M.GOODS[3].eg}. 보호받는 사람이 한 명 늘어도 추가 비용이 없고, 아무도 제외할 수 없습니다.</li>
<li><b>공유자원</b>(개방 접근 자원)은 경합적이지만 배제 불가능합니다. ${M.GOODS[2].eg}.</li>
<li><b>클럽재</b>는 (혼잡하기 전까지) 비경합적이지만 배제 가능합니다. ${M.GOODS[1].eg}.</li>
</ul>
<p>재화의 종류가 사람들의 행동을 바꿉니다. 기업은 사적재를 팔 수 있습니다. 내지 않는 사람에게는 주지 않을 수 있기 때문입니다. 공공재는 그럴 수 없으니 판매하는 일이 거의 없습니다.</p>
<p>정부는 <i>사적</i>재를 만들어 무료로 이용하게 하기도 합니다. 공교육이 그렇습니다. 교실의 자리는 경합적이고 배제 가능하지만 정부가 모두에게 제공하기로 합니다.</p>`,
    cam: { target: [ST.goods - 0.8, 0.4, 0], az: -3, el: 4, dist: 33 }, lit: 'public', look: {}, scene: 'goods',
    fig: "경합적이고 배제 가능한가, 아닌가",
  },
  {
    kicker: '6.3', title: "무임승차 문제", sub: "시장이 공공재를 과소 공급하는 이유",
    body: `
      <p class="lede"><b>무임승차자</b>는 대가를 내지 않고 재화를 누립니다. 재화가 배제 불가능하면 모두가 그 유인을 가지므로, 민간은 대개 공공재를 만들 유인이 없습니다.</p>
<p>가상의 세 집이 있는 거리가 ${usd(F.cost)}에 가로등을 세울 수 있습니다. 가로등의 가치는 ${F.vals.map((v, i) => `${usd(v)} to ${F.who[i]}`).join(', ')}입니다.</p>
<ul>
<li>가로등은 비경합적입니다. 셋 모두가 전부를 누립니다. 그래서 거리에 대한 가치는 <i>합</i>입니다. ${F.vals.map(v => usd(v)).join(' + ')} = ${usd(M.FREE_SUM)}으로 비용보다 큽니다. 세워야 합니다.</li>
<li>누구도 혼자서는 세우지 않습니다. 가장 많이 얻는 사람도 ${usd(Math.max(...F.vals))}로 ${usd(F.cost)}보다 적습니다.</li>
<li>비용을 나누기도 쉽지 않습니다. 가로등은 배제 불가능하므로 각자 다른 사람이 내고 자신은 공짜로 누리기를 바라며, 자기에게의 가치를 낮춰 말합니다.</li>
</ul>
<p>그래서 시장은 공공재를 너무 적게, 혹은 전혀 공급하지 않습니다. 시장실패입니다. 그래서 대개 <b>정부</b>가 만들고 모두가 내야 하는 세금으로 비용을 대며, 이것이 무임승차를 끝냅니다. 국방, 홍수 방어, 기초 연구가 이렇게 공급됩니다.</p>`,
    cam: { target: [ST.free + 0.2, 0, 0], az: -3, el: 3, dist: 27 }, lit: 'together', look: {}, scene: 'free',
    fig: "함께면 가치 있으나 혼자서는 아무에게도 아니다",
  },
  {
    kicker: '6.3', title: "공유자원", sub: "공유지의 비극",
    body: `
      <p class="lede"><b>공유자원</b>은 경합적이지만 배제 불가능합니다. 이용자는 각자 원하는 만큼 가져가고 그것이 다른 사람 몫에 끼치는 영향은 무시하므로, 개인은 공유자원을 과용합니다. <b>공유지의 비극</b>입니다.</p>
<p>가상의 호수에서 <i>n</i>척의 배가 낚시하면 배 한 척이 한 주에 ${C.a} − <i>n</i>톤을 잡습니다. 배가 많을수록 배당 어획이 줄어듭니다. 배 한 척을 일주일 운영하는 비용은 ${C.cost}톤의 가치입니다.</p>
<ul>
<li>새 배는 <i>자기</i> 어획을 비용과 비교합니다. 배당 어획이 ${C.cost}톤보다 많은 동안 들어오므로, 배가 ${M.N_OPEN}척이 될 때까지 계속 들어오고 각각 비용과 똑같은 ${M.avgCatch(M.N_OPEN)}톤을 잡습니다. 호수는 배의 비용을 넘는 것을 전혀 내지 않습니다.</li>
<li>그러나 새 배는 다른 모든 배의 어획도 낮춥니다. 외부비용입니다. 배 한 척이 더해 호수의 총량에 보태는 몫(파란색)은 자기 어획에서 다른 배들에게서 가져가는 양을 뺀 값입니다. 이것이 비용과 같아지는 ${M.N_EFF}척이 최선의 수입니다. ${M.N_EFF}척이 ${M.total(M.N_EFF)}톤을 잡고 비용은 ${C.cost * M.N_EFF}이므로 한 주에 ${M.rent(M.N_EFF)}톤의 이득입니다.</li>
</ul>
<p>개방 접근은 배를 두 배 많게 하고, 순이득은 더 작게(없게) 하며, 어족은 남획됩니다. 같은 논리가 공유 목초지의 과방목, 지하수의 과다 양수, 공기를 탄소로 채우는 일에도 적용됩니다.</p>
<p>해결책은 자원이 누군가의 소유인 것처럼 움직이게 합니다. 어업 면허나 어획 할당, 배당 요금, 재산권(거래 가능한 어획 지분).</p>`,
    cam: { target: [ST.commons + 1, 0, 0], az: -3, el: 3, dist: 35 }, lit: 'boats', look: {}, scene: 'commons',
    fig: "남는 것이 없을 때까지 배가 몰려든다",
  },
  {
    kicker: '6.4', title: "단위당 세금과 보조금", sub: "누가 내고, 누가 잃고, 무엇을 잃는가",
    body: `
      <p class="lede">단위당 세금은 구매자가 지불하는 금액과 판매자가 받는 금액 사이에 쐐기를 박습니다. 외부효과가 없는 경쟁시장에서는 수량을 줄이고 사중손실을 만듭니다.</p>
<p>가상의 경쟁시장에서 판매자에게 단위당 ${usd(PT.t, 2)}의 세금을 매기기 전과 후입니다(공급이 세금만큼 올라갑니다).</p>
${ptTable}
<p>소비자잉여는 ${usd(PTS.cs - PTE.cs, 1)}k, 생산자잉여는 ${usd(PTS.ps - PTE.ps, 1)}k 줄어 모두 ${usd(PTS.cs - PTE.cs + PTS.ps - PTE.ps, 1)}k를 잃습니다. 정부가 그중 ${usd(PTE.rev, 1)}k를 얻습니다. 나머지 ${usd(PTE.dwl, 1)}k는 아무에게도 가지 않습니다. 사중손실이며, 세금이 막는 ${PTE.Q}천 단위에서 ${P0.Q}천 단위 사이의 거래입니다.</p>
<p>누가 세금을 부담하는지는 돈을 내는 사람이 아니라 <b>가격탄력성</b>에 달려 있습니다. 여기서 구매자는 ${usd(PTE.Pb - P0.P, 2)}를 더 내고 판매자는 ${usd(P0.P - PTE.Ps, 2)}를 덜 가집니다. 수요가 더 비탄력적(가파른) 쪽이라서 구매자가 ${pc(M.PT_BUY)}를 부담합니다. 기울기를 바꾸면 구매자가 ${pc(PT.ss / (PT.ss - PT.ds))}를 부담합니다. 더 비탄력적인 쪽이 세금을 더 부담하고, 수요나 공급이 더 탄력적일수록 수량이 더 많이 줄고 사중손실이 커집니다.</p>
<p>단위당 <b>보조금</b>은 반대로 작용합니다. 공급이 보조금만큼 내려가 수량이 효율적 수량을 넘어서고, 구매자는 더 적게 내고 판매자는 더 많이 받으며, 정부의 비용은 구매자와 판매자의 이득을 사중손실만큼 넘습니다.</p>`,
    cam: { target: [ST.pertax, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'ptdwl', look: {}, scene: 'pertax',
    fig: "세금의 쐐기",
  },
  {
    kicker: '6.4', title: "독점에 세금 매기기", sub: "정액세 또는 단위당 세금",
    body: `
      <p class="lede"><b>정액세</b>(얼마를 팔든 정해진 금액)는 고정비용만 바꿉니다. 한계비용은 그대로이므로 기업의 가격과 수량은 변하지 않습니다. <b>단위당 세금</b>은 한계비용을 올리므로 기업은 덜 만들고 더 비싸게 받습니다.</p>
<p>특허를 가진 가상의 제약회사는 독점기업입니다. MR = MC인 수량을 만들고 그 위의 수요곡선에 있는 가격을 받습니다.</p>
${monoTable}
<ul>
<li>1회분당 ${usd(MO.t)}의 <b>단위당 세금</b>: MC와 ATC가 모두 ${usd(MO.t)} 오릅니다. MR = MC가 더 적은 수량 ${MU.Q}천에서 만나고 가격은 ${usd(MU.P)}로 오릅니다. 소비자가 ${usd(MO.t)} 세금 중 ${usd(MU.P - M0.P)}를 냅니다. 독점의 사중손실은 커집니다.</li>
<li>${usd(MO.T)}k의 <b>정액세</b>: ATC만 오릅니다. MC는 그대로이므로 MR = MC는 같은 ${ML.Q}천 회분과 ${usd(ML.P)}에서 만납니다. 이윤은 정확히 세금만큼 ${usd(M0.profit)}k에서 ${usd(ML.profit)}k로 줄고, 다른 것은 바뀌지 않습니다. 정액 보조금이나 면허료도 마찬가지입니다.</li>
</ul>
<p>그러므로 정액세는 독점의 비효율을 악화시키지 않으면서 이윤의 일부를 가져가고, 단위당 세금은 악화시킵니다. 규칙은 모든 시장 구조에서 같습니다. 한계비용이나 한계편익의 변화만 수량을 바꿉니다.</p>`,
    cam: { target: [ST.mono, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'monotax', look: {}, scene: 'mono',
    fig: "MC가 움직이는가, ATC만 움직이는가",
  },
  {
    kicker: '6.4', title: "독점 규제", sub: "가격 상한, 자연독점의 보조금, 반독점",
    body: `
      <p class="lede">독점에 대한 가격 상한은 오히려 산출량을 <i>늘릴</i> 수 있습니다. 독점가격 아래에서는 상한이 기업의 한계수입이 되므로 구매자가 그 가격에 원하는 모든 단위를 팝니다.</p>
<p>가상의 수도 회사는 <b>자연독점</b>입니다. 배관은 몇 가구에 공급하든 한 달에 ${usd(R.F)}k가 들고, 가구가 하나 늘 때마다 ${usd(R.mc)}가 들어 시장 전체에서 ATC가 하락합니다. 그림은 독점가격에서 상한을 낮춥니다.</p>
${regTable}
<ul>
<li><b>규제 없음</b>: ${usd(RM.P)}를 받고 ${RM.Q}천 가구에 공급해 ${usd(M.regProfit(RM.P))}k를 법니다.</li>
<li><b>공정 수익 가격</b>, P = ATC = ${usd(RF.P)}: ${RF.Q}천 가구에 공급하고 정상이윤을 법니다. 더 효율적이지만 사중손실이 일부 남습니다.</li>
<li><b>사회적 최적 가격</b>, P = MC = ${usd(RE.P)}: ${RE.Q}천 가구에 공급하며 배분적으로 효율적인 수량이고 사중손실이 없습니다. 그러나 그곳의 ATC는 ${usd(M.rATC(RE.Q))}이어서 한 달에 ${usd(-M.regProfit(RE.P))}k, 즉 고정비용 전부를 잃습니다. 효율적 수량에서 계속 운영하려면 자연독점은 그만한 규모의 <b>정액 보조금</b>이 필요합니다.</li>
</ul>
<p>가격통제는 시장 구조에 따라 다르게 작용합니다. 완전경쟁에서 구속력 있는 상한은 수량을 줄이고 부족을 일으킵니다. 독점에서는 MC와 독점가격 사이의 상한이 수량을 늘립니다. MC가 수요와 만나는 곳보다 낮은 상한은 어느 쪽에서든 부족을 일으킵니다. 마찬가지로 수요독점 노동시장에서 정한 최저임금은 고용을 늘릴 수 있지만(5단원) 경쟁시장에서는 줄입니다.</p>
<p><b>반독점 정책</b>은 시장을 더 경쟁적으로 만들려는 것입니다. 시장지배력을 만들 합병을 막고, 독점을 해체하며, 담합 기업의 가격 고정을 금지합니다(미국에서는 1890년의 셔먼법과 1914년의 클레이턴법).</p>`,
    cam: { target: [ST.reg, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'ceiling', look: {}, scene: 'reg',
    fig: "P = MC까지 내려가는 상한",
  },
  {
    kicker: '6.5', title: "불평등 측정", sub: "로렌츠 곡선과 지니계수",
    body: `
      <p class="lede"><b>로렌츠 곡선</b>은 가장 가난한 20%, 40%, 60% … 가구가 전체 소득 중 얼마를 가지는지 보여 줍니다. 균등선 아래로 처질수록 분배가 더 불평등합니다.</p>
<p>모든 가구의 소득이 같다면 가장 가난한 40%가 40%를 가질 것이며, 이것이 45° <b>균등선</b>입니다. 실제 로렌츠 곡선은 그 아래로 휘어집니다. 가상의 나라의 가구 5분위별 곡선은 다음과 같습니다.</p>
${lorTable}
<p><b>지니계수</b>는 곡선을 한 숫자로 요약합니다. 균등선과 로렌츠 곡선 사이의 넓이(<i>A</i>)가 균등선 아래 삼각형 전체(<i>A</i> + <i>B</i>)에서 차지하는 몫입니다. 0(완전 평등)에서 1(한 가구가 전부를 가짐)까지입니다. 여기서는 시장소득의 ${g(M.gini(M.LOR.k0))}에서 세금과 이전지출 후 ${g(M.gini(M.LOR.k1))}로 떨어집니다. 지니계수가 높을수록 불평등이 큽니다.</p>
<p>로렌츠 곡선과 지니계수는 나라별, 정책별(여기서처럼 세금 전후), 시기별로 분배를 비교합니다. 소득 수준과 빈곤율은 한 나라 안에서도 나이, 성별, 인종 집단에 따라 크게 다릅니다. AP 시험은 이런 척도를 읽고 비교하게 할 뿐 로렌츠 곡선을 그리거나 지니계수를 계산하게 하지는 않습니다.</p>
<p>소득은 유량(한 해의 벌이)이고, <b>부</b>는 저량(가구가 가진 것에서 빚진 것을 뺀 것)입니다. 부는 대개 소득보다 훨씬 더 불평등하게 분배됩니다.</p>`,
    cam: { target: [ST.lorenz, 0.2, 0], az: -3, el: 3, dist: 27 }, lit: 'lorenz', look: {}, scene: 'lorenz',
    fig: "균등선 아래로 휘어짐",
  },
  {
    kicker: '6.5', title: "불평등의 원인", sub: "한계생산과 그것을 형성하는 요인",
    body: `
      <p class="lede">생산요소시장에서 각 생산요소는 한계생산의 가치를 받습니다. 사람마다 가져오는 요소의 양과 종류가 다르므로 시장은 서로 다른 소득을 만듭니다.</p>
<p>한 기업의 가상의 세 노동자가 있고, 생산물은 단위당 ${usd(W.P)}에 팔립니다. 각자 한 시간을 더 일하면 ${W.mp.join(', ')}단위를 만들므로 기업은 그 시간의 가치인 ${W.mp.map((m, i) => `${m} × ${usd(W.P)} = ${usd(M.WAGES[i])}`).join('; ')}를 지급합니다. 한계생산이 다르기 때문에 소득이 ${M.WAGES.at(-1) / M.WAGES[0]}배 차이 납니다.</p>
<p>소득과 부의 불평등 원인은 다음과 같습니다.</p>
<ul>
<li><b>인적 자본</b>: 교육, 훈련, 기술은 한계생산을 높입니다.</li>
<li><b>사회적 자본</b>: 일자리와 기회를 열어 주는 인맥과 연결.</li>
<li><b>상속</b>: 물려받은 부는 일하지 않고도 소득(지대, 이자, 이윤)을 벌어 줍니다.</li>
<li><b>차별</b>: 일부 집단에게 한계생산보다 적게 지급하거나 일부 일자리를 막습니다.</li>
<li><b>금융시장 접근</b>: 빌릴 수 있는 사람은 교육이나 사업에 투자할 수 있습니다.</li>
<li><b>이동성</b>: 자신의 일이 가장 높게 평가되는 곳으로 옮길 수 있는가.</li>
<li>기업, 노동조합, 가족 안에서의 <b>협상력</b>.</li>
<li><b>조세 구조</b>: 누진세와 역진세(다음 쪽).</li>
</ul>`,
    cam: { target: [ST.wages, 0, 0], az: -3, el: 3, dist: 26 }, lit: 'wage', look: {}, scene: 'wages',
    fig: "한계생산의 가치만큼 지급됨",
  },
  {
    kicker: '6.5', title: "조세와 이전지출", sub: "누진, 비례, 역진",
    body: `
      <p class="lede">세금은 소득 수준에 따른 <b>평균세율</b>, 곧 소득에서 낸 세금이 차지하는 몫으로 평가합니다. <b>누진적</b>: 소득이 높을수록 세율이 오릅니다. <b>비례적</b>(단일세): 세율이 같습니다. <b>역진적</b>: 세율이 내려갑니다.</p>
<p>소득 네 수준(연간 천 달러)에서 세 가상의 세금의 납부액과 평균세율입니다.</p>
${taxTable}
<p>역진세에서 ${usd(T.inc[3])}k 가구는 더 많은 금액(${usd(T.kinds[2].paid[3], 1)}k 대 ${usd(T.kinds[2].paid[0], 1)}k)을 내지만 소득에서 차지하는 <i>몫</i>은 더 작습니다. ${pc(T.kinds[2].rates[3])} 대 ${pc(T.kinds[2].rates[0])}. 금액이 아니라 세율로 판단하세요.</p>
<ul>
<li>미국 연방소득세는 누진적입니다. 소득이 높은 구간일수록 더 높은 한계세율로 과세됩니다.</li>
<li>판매세는 대개 역진적입니다. 가난한 가구는 소득에서 소비 비중이 더 커서 소득의 더 큰 몫을 판매세로 냅니다.</li>
<li>미국 사회보장세처럼 소득 상한이 있는 급여세는 상한 위에서 역진적입니다.</li>
</ul>
<p><b>이전지출</b>은 정부가 대가로 재화나 서비스를 주지 않고 지급하는 돈입니다. 실업급여, 식품 지원, 사회보장이 그 예입니다. 누진세와 이전지출은 로렌츠 곡선을 균등선 쪽으로 옮기고 지니계수를 낮춥니다. 앞쪽에서 본 대로입니다. 역진세는 불평등을 넓힙니다.</p>`,
    cam: { target: [ST.taxes, 0, 0], az: -3, el: 3, dist: 27 }, lit: 'rates', look: {}, scene: 'taxes',
    fig: "세율이 오르거나, 같거나, 내려간다",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const ne = s => { const e = M.negE(M.clk(s, 'neg')); return { e, o: N.eq(0, e) }; };
const po = s => { const e = M.posE(M.clk(s, 'pos')); return { e, o: P.eq(e, 0) }; };
const eq = s => M.effQ(M.clk(s, 'eff'));
const pg = s => M.pigAt(M.pigT(M.clk(s, 'pigou')));
const sb = s => M.subAt(M.subS(M.clk(s, 'subsidy')));
const pt = s => M.ptAt(M.ptT(M.clk(s, 'pertax')));
const mo = s => { const x = M.monoTax(M.clk(s, 'mono')); return { x, e: M.monoAt(x.t, x.T) }; };
const rp = s => M.regP(M.clk(s, 'reg'));
const goodPlate = G => ({ text: `${G.name}: ${G.rival ? 'rival' : 'non-rival'}와 ${G.excl ? 'excludable' : 'non-excludable'}. ${G.key === 'public' ? "무임승차자 때문에 시장은 과소 공급하고, 대개 정부가 공급합니다." : G.key === 'common' ? "누구에게나 열려 있지만 쓰면 닳아서 과용됩니다." : G.key === 'club' ? "회원에게 판매되며 혼잡해지기 전까지 이용자 한 명 추가는 비용이 없습니다." : "시장이 효율적으로 공급합니다."}`, facts: () => [['examples', G.eg]] });
export const PLATES = {
  market: { text: "화학물질 시장: 수요는 구매자의 한계편익(사적이자 사회적), 공급은 기업의 한계사적비용입니다.", facts: () => [['demand', `P = ${N.d0} − Q`], ["공급(MPC)", `P = ${N.s0} + Q`]] },
  meq: { text: "수요와 공급이 만나는 곳: 구매자와 판매자가 자기 비용과 편익만 따질 때 시장이 만드는 양.", facts: () => [["Qm", `${NM.Q}천 배럴`], ['price', usd(NM.P)]] },
  msc: { text: "한계사회비용: 기업의 배럴당 비용에 연기가 마을에 입히는 외부비용을 더한 값. 파란 화살표는 배럴당 외부비용입니다.", facts: s => [['MEC', usd(ne(s).e)], ['MSC', "MPC + MEC"]] },
  opt: { text: "사회적 최적: 한계사회편익이 한계사회비용과 같은 곳.", facts: s => [['Q*', `${ne(s).o.Q.toFixed(1)}천 배럴`], ['price', usd(ne(s).o.P, 1)]] },
  dwl: { text: "사중손실: Q*에서 Qm까지의 배럴, 하나하나가 사회에 가치보다 비용이 더 큼. 과잉생산.", facts: s => { const { e, o } = ne(s); return [["초과 단위", (NM.Q - o.Q).toFixed(1)], ['area', `한 주에 ${usd((NM.Q - o.Q) * e / 2)}k`], ["전체 MEC일 때", `½ × ${NM.Q - NO.Q} × ${usd(N.mec)} = ${usd(M.NEG_DWL)}k`]]; } },
  effmkt: { text: "외부효과가 없는 시장: 수요는 한계사회편익이고 공급은 한계사회비용이므로 균형이 효율적 수량입니다.", facts: () => [['Q*', `${NM.Q}`], ['P*', usd(NM.P)], ["총잉여 최대", `${usd(M.TS)}k`]] },
  surplus: { text: "생산된 단위의 총잉여: 구매자에게의 가치에서 판매자의 비용을 뺀 값.", facts: s => [['quantity', eq(s).toFixed(1)], ["총잉여", `${usd(M.surplusAt(eq(s)))}k`]] },
  effdwl: { text: "사중손실: 너무 적거나 너무 많이 만들어 효율적 수량이 아닌 수량에서 잃는 잉여.", facts: s => [['quantity', eq(s).toFixed(1)], ["사중손실", `${usd(M.effDWL(eq(s)))}k`]] },
  qline: { text: "생산 수량과 마지막 단위의 한계편익과 한계비용: MSB는 수요 위, MSC는 공급 위.", facts: s => { const q = eq(s); return [['MSB', usd(N.D(q), 1)], ['MSC', usd(N.S(q), 1)], ['', N.D(q) > N.S(q) + 0.5 ? "MSB > MSC: 더 만든다" : N.S(q) > N.D(q) + 0.5 ? "MSC > MSB: 덜 만든다" : "MSB = MSC"]]; } },
  posmkt: { text: "독감 예방접종 시장: 수요는 구매자의 한계사적편익이고, 공급은 사적이자 사회적인 한계비용입니다.", facts: () => [["수요(MPB)", `P = ${P.d0} − Q`], ['supply', `P = ${P.s0} + Q`], ['market', `${usd(PM.P)}에 ${PM.Q}천`]] },
  msb: { text: "한계사회편익: 구매자 자신의 편익에 접종이 다른 사람들에게 주는 보호를 더한 값. 파란 화살표는 접종당 외부편익입니다.", facts: s => [['MEB', usd(po(s).e)], ['MSB', "MPB + MEB"]] },
  posopt: { text: "사회적 최적: 한계사회편익이 한계사회비용과 같은 곳.", facts: s => [['Q*', `접종 ${po(s).o.Q.toFixed(1)}천 회`]] },
  posdwl: { text: "사중손실: Qm에서 Q*까지의 접종은 사회에 비용보다 가치가 크지만 구매되지 않음. 과소생산.", facts: s => { const { e, o } = po(s); return [["부족한 단위", (o.Q - PM.Q).toFixed(1)], ['area', `${usd((o.Q - PM.Q) * e / 2)}k`]]; } },
  pigmkt: { text: "화학물질 시장: 수요, 세금 이전의 공급(MPC), 한계사회비용.", facts: () => [['MEC', usd(N.mec)], ['Q*', `${NO.Q}`]] },
  taxS: { text: "판매자에게 단위당 세금을 매긴 공급: 한계비용에 세금을 더한 값. 세금이 외부비용과 같으면 MSC 위에 놓입니다.", facts: s => [['tax', usd(pg(s).t)], ["완전한 피구세", usd(N.mec)]] },
  pigeq: { text: "세금이 있을 때의 균형. 구매자는 Pb를 지불하고 판매자는 Ps = Pb − 세금을 가집니다.", facts: s => { const a = pg(s); return [['Q', a.Q.toFixed(1)], ["Pb", usd(a.Pb, 1)], ["Ps", usd(a.Ps, 1)]]; } },
  pigrev: { text: "세수: 배럴당 세금에 팔린 배럴 수를 곱한 값.", facts: s => [['revenue', `${usd(pg(s).rev)}k`]] },
  pigdwl: { text: "남은 사중손실: 아직 Q*를 넘어 생산되는 배럴. 세금이 외부비용과 같아지면 사라집니다.", facts: s => [["사중손실", `${usd(pg(s).dwl, 1)}k`]] },
  submkt: { text: "독감 예방접종 시장: 보조금 이전의 수요(MPB), 한계사회편익, 공급.", facts: () => [['MEB', usd(P.meb)], ['Q*', `${PO.Q}`]] },
  subD: { text: "구매자에게 단위당 보조금을 준 수요: 자기 편익에 보조금을 더한 값. 보조금이 외부편익과 같으면 MSB 위에 놓입니다.", facts: s => [['subsidy', usd(sb(s).s)], ["완전한 피구 보조금", usd(P.meb)]] },
  subeq: { text: "보조금이 있을 때의 균형. 판매자는 Ps를 받고 구매자는 Pb = Ps − 보조금을 지불합니다.", facts: s => { const a = sb(s); return [['Q', a.Q.toFixed(1)], ["Ps", usd(a.Ps, 1)], ["Pb", usd(a.Pb, 1)]]; } },
  subcost: { text: "정부에 드는 보조금 비용: 접종당 보조금에 구매된 접종 수를 곱한 값.", facts: s => [['cost', `${usd(sb(s).cost)}k`]] },
  subdwl: { text: "남은 사중손실: 구매된 수량과 Q* 사이의 접종.", facts: s => [["사중손실", `${usd(sb(s).dwl, 1)}k`]] },
  ...Object.fromEntries(M.GOODS.map(G => [G.key, goodPlate(G)])),
  values: { text: "가로등이 이웃 각자에게 혼자서 갖는 가치. 각각 비용보다 적습니다.", facts: () => F.vals.map((v, i) => [F.who[i], usd(v)]) },
  together: { text: "가로등은 비경합적이므로 거리에 대한 가치는 세 편익의 합입니다.", facts: () => [['sum', `${usd(M.FREE_SUM)}`], ['cost', usd(F.cost)]] },
  cost: { text: "가로등의 비용. 어느 한 편익보다 크고 합보다 작습니다. 세울 가치가 있지만 아무도 혼자서는 사지 않습니다.", facts: () => [['cost', usd(F.cost)]] },
  catch: { text: "배당 어획량: 배마다 자기 주간 어획이며, 호수를 나누는 배가 늘수록 줄어듭니다.", facts: () => [["배 n척일 때", `${C.a} − n톤`]] },
  marg: { text: "배 한 척이 더해 호수의 총어획에 보태는 몫: 자기 어획에서 다른 모든 배에게서 가져가는 양을 뺀 값.", facts: () => [["배 n척일 때", `${C.a} − 2n톤`], ["비용과 같음", `${M.N_EFF} boats`]] },
  boatcost: { text: "배 한 척을 일주일 운영하는 데 드는 비용(물고기 톤 단위).", facts: () => [['cost', `${C.cost} tonnes`]] },
  boats: { text: "호수에서 낚시하는 배. 각 배는 자기 어획이 비용을 넘는 동안 들어오므로, 배당 어획이 비용과 같아질 때까지 들어옵니다.", facts: s => { const n = M.comN(M.clk(s, 'commons')); return [['boats', `${Math.round(n)}`], ["배당 어획", `${M.avgCatch(n).toFixed(1)} t`], ["순이득", `${M.rent(n).toFixed(1)} t`], ["개방 접근 / 최선", `${M.N_OPEN} / ${M.N_EFF}`]]; } },
  ptmkt: { text: "외부효과가 없는 경쟁시장, 세금 이전.", facts: () => [['Q', `${P0.Q} thousand`], ['P', usd(P0.P, 2)]] },
  ptS: { text: "판매자에게 단위당 세금을 매긴 공급: 모든 수량에서 세금만큼 올라감.", facts: s => [['tax', usd(pt(s).t, 2)]] },
  pteq: { text: "세금이 있는 시장: 구매자는 Pb를 지불하고 판매자는 Ps를 가지며 수량은 줄어듭니다.", facts: s => { const a = pt(s); return [['Q', a.Q.toFixed(1)], ["Pb", usd(a.Pb, 2)], ["Ps", usd(a.Ps, 2)]]; } },
  ptrev: { text: "세수: 세금에 판매 수량을 곱한 값이며, 소비자잉여와 생산자잉여에서 나옵니다.", facts: s => [['revenue', `${usd(pt(s).rev, 1)}k`]] },
  ptdwl: { text: "사중손실: 구매자에게는 판매자의 비용보다 가치가 크지만 세금 때문에 이루어지지 않는 거래.", facts: s => [["사중손실", `${usd(pt(s).dwl, 1)}k`], ["구매자 부담", pc(M.PT_BUY)]] },
  monomkt: { text: "독점기업의 수요와 한계수입. MR은 수요보다 두 배 빠르게 내려갑니다.", facts: () => [['demand', `P = ${MO.a} − Q`], ['MR', `${MO.a} − 2Q`]] },
  monocost: { text: "세금 이전의 한계비용과 평균총비용.", facts: () => [['MC', `${MO.c} + Q`], ["고정비용", `${usd(MO.F)}k`]] },
  monotax: { text: "세금이 있을 때의 비용. 단위당 세금은 MC와 ATC를 올리고, 정액세는 ATC만 올리므로 MR = MC는 원래 자리에 있습니다.", facts: s => { const { x } = mo(s); return [['now', x.half ? `정액 ${usd(x.T)}k` : `per-unit ${usd(x.t)}`]]; } },
  monoprofit: { text: "독점기업의 이윤: (P − ATC) × Q.", facts: s => [['profit', `${usd(mo(s).e.profit)}k`]] },
  monopt: { text: "MR = MC인 수량과 수요곡선 위에서 읽은 가격.", facts: s => { const { e } = mo(s); return [['Q', e.Q.toFixed(1)], ['P', usd(e.P, 1)], ['ATC', usd(e.atc, 1)]]; } },
  regmkt: { text: "수도 회사: 자연독점. 고정비용이 매우 커서 ATC가 시장 전체에서 하락합니다.", facts: () => [["고정비용", `${usd(R.F)}k`], ['MC', usd(R.mc)]] },
  regpts: { text: "세 가지 가격: 규제 없음(MR = MC), 공정 수익(P = ATC), 사회적 최적(P = MC).", facts: () => [['unregulated', `${usd(RM.P)}, ${RM.Q}`], ["공정 수익", `${usd(RF.P)}, ${RF.Q}`], ["P = MC", `${usd(RE.P)}, ${RE.Q}`]] },
  ceiling: { text: "가격 상한. 독점가격 아래에서는 수요곡선까지가 기업의 한계수입이므로 기업은 그 가격을 낼 모든 가구에 공급합니다.", facts: s => [['ceiling', usd(rp(s), 1)], ['homes', `${M.rQ(rp(s)).toFixed(1)} thousand`]] },
  regprofit: { text: "이윤(ATC 위) 또는 손실(ATC 아래): (P − ATC) × Q. P = MC에서 손실은 고정비용 전부입니다.", facts: s => [['profit', `${usd(M.regProfit(rp(s)))}k`]] },
  regdwl: { text: "사중손실: 물을 한계비용보다 높게 평가하지만 공급받지 못하는 가구.", facts: s => [["사중손실", `${usd(M.regDWL(rp(s)))}k`]] },
  equality: { text: "균등선: 가구의 각 비율이 소득의 같은 비율을 가집니다.", facts: () => [["지니", '0']] },
  lorenz0: { text: "세금과 이전지출 이전의 시장소득 로렌츠 곡선.", facts: () => [["지니", g(M.gini(M.LOR.k0)).toString()]] },
  lorenz: { text: "지금의 로렌츠 곡선: 가장 가난한 가구 비율이 받는 소득 비율. 세금과 이전지출이 이를 균등선 쪽으로 옮깁니다.", facts: s => [["지니", M.gini(M.lorK(M.clk(s, 'lorenz'))).toFixed(2)]] },
  giniA: { text: "영역 A, 균등선과 로렌츠 곡선 사이. 지니계수는 A ÷ (A + B)입니다.", facts: s => [["지니", M.gini(M.lorK(M.clk(s, 'lorenz'))).toFixed(2)]] },
  giniB: { text: "영역 B, 로렌츠 곡선 아래. A + B는 균등선 아래 삼각형 전체입니다.", facts: () => [["A + B", "정사각형의 절반"]] },
  output: { text: "각 노동자가 한 시간 더 일하면 만드는 양: 그녀의 한계생산.", facts: () => W.mp.map((m, i) => [W.who[i], `${m} units`]) },
  wage: { text: "각 임금: 한계생산의 가치, 곧 생산물 가격에 한계생산을 곱한 값.", facts: () => W.mp.map((m, i) => [W.who[i], `시간당 ${usd(M.WAGES[i])}`]) },
  rates: { text: "소득 수준별 평균세율: 낸 세금 ÷ 소득. 오르면 누진, 같으면 비례, 내려가면 역진.", facts: s => { const x = M.taxAt(M.clk(s, 'taxes')); return [['now', T.kinds[x.k].name], ...T.inc.map((y, i) => [`${usd(y)}k`, `${(100 * x.rates[i]).toFixed(0)}%`])]; } },
};
