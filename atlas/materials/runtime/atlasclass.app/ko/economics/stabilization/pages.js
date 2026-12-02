// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; the economy is hypothetical throughout.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const n0 = v => (v < -1e-9 ? '−' : '') + Math.round(Math.abs(v)).toLocaleString('en-US');
const d = v => `$${n0(v)} billion`;
const pc = (v, n = 0) => `${v.toFixed(n)}%`;
const EC = M.EC, CH = M.CH, R = M.RECESS, B = M.BOOM, P = M.PTS, LF0 = M.LF0, LF1 = M.LF1;
const TAXM = CH.mpc / (1 - CH.mpc);                      // the tax multiplier, in size
const DG = M.AD_SHIFT / M.MULT, DT = M.AD_SHIFT / TAXM;  // the spending rise, or tax cut, that moves AD far enough
const ph = M.philAt(0.25), pl = M.philAt(0.75);           // the swing's two ends
const Q = M.QT, QS = M.qtmAt(0.4);
const D = M.DEBT, SUR = D.def.findIndex(v => v < 0);
const G1 = M.growthOf(0), G2 = M.growthOf(M.LF.bMax), Y20a = M.pathY(0, M.LF.years), Y20b = M.pathY(M.LF.bMax, M.LF.years);
const KMAX = 1 + M.GR.each * M.GR.steps.length;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "5장", title: "안정화 정책의 장기적 결과", sub: "정책이 지금 하는 일과 그 뒤에 남기는 것",
    body: `
      <p class="lede">재정정책과 통화정책은 경제를 침체에서 끌어내거나 과열을 식힐 수 있습니다. 이 단원은 각 정책을 단기를 넘어 추적하여, 인플레이션, 국가채무, 장기 성장에 미치는 영향을 살펴봅니다.</p>
      <p>그림은 하나의 정책을 연결된 그래프의 연쇄로 보여 줍니다. 위쪽은 화폐시장과 투자, 아래쪽은 총수요와 총공급입니다. 가상의 경제가 경기침체에 빠져 있습니다. 실질 GDP는 ${d(R.y)}으로, 완전고용 산출량 ${d(EC.yf)}보다 낮습니다. 중앙은행이 채권을 사들여 통화량이 늘고(빨강) 이자율이 떨어집니다(파랑). 차입 비용이 낮아져 투자가 늘고, 총수요가 오른쪽으로 이동해 갭이 메워집니다.</p>
      <p>이 단원의 모든 시험 문제는 이와 같은 연쇄입니다. 원인, 이동하는 곡선, 그리고 그것이 다음 그래프에 미치는 영향입니다. 각 그래프를 그리고, 축과 곡선에 이름을 붙이고, 모든 변화의 방향을 나타내세요.</p>
      <p>그다음은 장기입니다. <b>필립스 곡선</b>은 기대가 따라잡을 때까지만 인플레이션과 실업을 맞바꿉니다. 장기적으로 통화량 증가는 물가만 올릴 뿐입니다. 재정적자는 <b>국가채무</b>를 늘리고, 자본을 쌓는 민간 투자를 <b>구축</b>하여 미래의 성장도 낮출 수 있습니다. 마지막 페이지들은 무엇이 경제를 성장시키는지, 그리고 정책이 무엇을 할 수 있는지를 묻습니다.</p>`,
    cam: { target: [ST.chain - 0.6, 0.5, 0], az: -8, el: 5, dist: 47 }, lit: 'ad', look: {}, scene: 'chain',
    fig: "하나의 정책, 세 가지 그래프",
  },
  {
    kicker: '5.1', title: "단기의 정책 조치", sub: "정책 수단에서 산출량과 물가수준까지",
    body: `
      <p class="lede">단기에는 재정정책과 통화정책 모두 <b>총수요</b>를 이동시켜 작용합니다.</p>
      <p>그림에서 본 <b>확장적 통화정책</b>의 단계는 다음과 같습니다.</p>
      <ol>
        <li>중앙은행이 국채를 매입합니다(<b>공개시장 매입</b>). 은행의 지급준비금이 늘어나고 통화량이 ${d(CH.m0)}에서 ${d(CH.m1)}(으)로 증가합니다. <i>MS</i>가 오른쪽으로 이동합니다.</li>
        <li>화폐시장에서 명목이자율이 ${pc(CH.i0)}에서 ${pc(M.I1)}(으)로 하락합니다.</li>
        <li>이자율에 민감한 투자가 ${d(CH.inv0)}에서 ${d(M.INV1)}(으)로 증가합니다.</li>
        <li>한계소비성향이 ${CH.mpc}이면 지출승수는 1/(1 − ${CH.mpc}) = ${M.MULT}이므로, AD는 ${M.DINV} × ${M.MULT} = ${d(M.AD_SHIFT)}만큼 오른쪽으로 이동합니다.</li>
        <li>실질 GDP가 ${d(R.y)}에서 ${d(EC.yf)}(으)로 증가하고, 실업은 감소하며, 물가수준은 ${R.p}에서 ${EC.p0}(으)로 상승합니다.</li>
      </ol>
      <p>SRAS가 우상향하기 때문에 산출량은 AD 이동분보다 적게 증가합니다(${n0(M.AD_SHIFT)}가 아니라 ${n0(EC.yf - R.y)}). 늘어난 지출의 일부가 물가 상승으로 흡수되기 때문입니다.</p>
      <p>다른 수단도 같은 경로를 만듭니다. <b>재할인율</b>을 낮추거나 <b>지급준비금에 대한 이자율</b>을 낮추는 경우입니다. 연방준비제도는 2008년부터 지급준비금에 이자를 지급해 왔고, 2019년부터는 <b>충분한 지급준비금(ample reserves)</b> 체제를 운영하고 있습니다. 이 체제에서는 지급준비금의 양을 바꾸기보다, 연준이 직접 정하는 금리, 주로 지급준비금 잔액에 대한 이자율을 통해 단기 금리를 조절합니다. <b>법정 지급준비율</b>은 2020년 3월 26일부터 0%입니다. <b>긴축적</b> 정책(채권 매각, 이들 금리 인상)은 모든 화살표를 반대 방향으로 돌립니다.</p>
      <p><b>재정정책</b>은 AD를 직접 이동시킵니다. 정부구매(<i>G</i>) 증가, 감세, 이전지출 증가는 AD를 늘리고, 그 반대는 AD를 줄입니다.</p>`,
    cam: { target: [ST.chain - 0.7, 4.4, 0], az: -3, el: 3, dist: 33 }, lit: 'ms', look: {}, scene: 'chain',
    fig: "화폐, 이자율, 투자, 산출량",
  },
  {
    kicker: '5.1', title: "갭 메우기", sub: "어떤 정책을, 얼마나, 얼마나 빨리",
    body: `
      <p class="lede">정책은 갭에 따라 선택합니다. 경기후퇴 갭에는 확장적 정책, 인플레이션 갭에는 긴축적 정책을 씁니다.</p>
      <p>왼쪽에서는 산출량이 ${d(R.y)}로, 완전고용 수준인 ${d(EC.yf)}보다 낮습니다. 이는 ${d(EC.yf - R.y)}의 <b>경기후퇴 갭</b>이며, 실업률은 자연실업률보다 높습니다. 이를 메우려면 ${d(M.AD_SHIFT)}만큼 AD를 이동시켜야 하며, 이는 갭보다 큽니다. 그 과정에서 물가수준이 오르기 때문입니다. MPC가 ${CH.mpc}이면 정부구매를 ${d(DG)}만큼 늘리거나(× ${M.MULT}), ${d(DT)}만큼 감세하면 됩니다(× ${TAXM}, 조세승수). 조세승수가 더 작은 이유는 감세액의 일부가 저축되기 때문입니다.</p>
      <p>오른쪽에서는 산출량이 ${d(B.y)}이며, 이는 <b>인플레이션 갭</b>입니다. 긴축적 정책(<i>G</i> 감소, 증세, 공개시장 매각)은 AD를 왼쪽으로 이동시키고, 물가수준은 ${B.p}에서 ${EC.p0}(으)로 하락합니다.</p>
      <p><b>정책 조합.</b> 두 정책을 함께 쓸 수도 있습니다. 둘 다 확장적이면 AD는 반드시 증가하지만 이자율은 불확실합니다(재정 확장은 화폐수요와 이자율을 높이고, 통화 확장은 이자율을 낮춥니다). 확장적 재정정책과 긴축적 통화정책을 함께 쓰면 이자율은 반드시 상승하고, AD의 변화는 불확실합니다.</p>
      <p><b>시차.</b> 정책은 늦게 작용합니다. 데이터에서 문제를 확인하는 데(<b>인식 시차</b>), 정책을 결정하고 통과시키는 데(의회는 느리고, 연방공개시장위원회는 1년에 여덟 번 열립니다), 그리고 지출이 반응하는 데 시간이 걸립니다. 경제가 회복된 뒤에 도착한 경기부양책은 경제를 인플레이션 갭으로 밀어 넣습니다. <b>자동안정화장치</b>(소득세, 실업보험)는 결정 시차 없이 작동합니다.</p>`,
    cam: { target: [ST.gap - 0.4, 0.3, 0], az: -2, el: 3, dist: 46 }, lit: 'gapL', look: {}, scene: 'gap',
    fig: "AD를 완전고용 수준으로 이동시키기",
  },
  {
    kicker: '5.2', title: "필립스 곡선", sub: "인플레이션과 실업 사이의 단기 상충관계",
    body: `
      <p class="lede"><b>단기 필립스 곡선</b>(SRPC)은 인플레이션율과 실업률 사이의 음(−)의 관계를 나타냅니다.</p>
      <p>이는 AD–AS 모형을 다르게 본 것입니다. 왼쪽에서는 SRAS가 고정된 채 AD가 오른쪽과 왼쪽으로 움직입니다. 오른쪽에서는 같은 경제를 실업률 대 인플레이션으로 나타냅니다.</p>
      <ul>
        <li>AD가 오른쪽으로 이동하면 실질 GDP가 ${d(ph.y)}로 늘고, 기업이 고용하며, 실업률은 ${pc(ph.u, 1)}로 떨어지고, 물가는 더 빠르게 오릅니다. 인플레이션은 ${pc(ph.pi, 1)}입니다. SRPC를 따라 <b>왼쪽 위로</b> 움직입니다.</li>
        <li>AD가 왼쪽으로 이동하면 산출량은 ${d(pl.y)}, 실업률은 ${pc(pl.u, 1)}, 인플레이션은 ${pc(pl.pi, 1)}입니다. SRPC를 따라 <b>오른쪽 아래로</b> 움직입니다.</li>
      </ul>
      <p>따라서 <b>AD의 변화는 SRPC를 따른 이동</b>입니다. 확장적 정책은 단기에 더 높은 인플레이션을 대가로 더 낮은 실업률을 얻습니다.</p>
      <p><b>장기 필립스 곡선</b>(LRPC)은 <b>자연실업률</b>에서 수직입니다. 여기서는 ${pc(EC.un)}이며, 마찰적 실업과 구조적 실업을 더한 것으로 완전고용 산출량에서의 실업률입니다. 이는 이 그래프의 LRAS에 해당합니다. SRPC가 LRPC와 만나는 지점에서 인플레이션은 사람들이 예상하는 인플레이션과 같습니다(여기서는 ${pc(EC.pe)}).</p>
      <p>시험에서는 축(실업률, 인플레이션율), 곡선(SRPC, LRPC), 그리고 가로축의 자연실업률을 표시하세요.</p>`,
    cam: { target: [ST.phil - 0.2, 0.3, 0], az: -2, el: 3, dist: 46 }, lit: 'philSRPC', look: {}, scene: 'phil',
    fig: "AD가 이동하면 경제는 SRPC를 따라 움직입니다",
  },
  {
    kicker: '5.2', title: "기대와 장기", sub: "상충 관계가 지속되지 않는 이유",
    body: `
      <p class="lede">SRPC는 <b>기대 인플레이션</b>이 바뀌거나 총공급에 충격이 올 때 이동합니다. 장기에는 경제가 자연실업률로 돌아오며, 이때 인플레이션은 사람들이 예상하게 된 수준입니다.</p>
      <p>그림은 네 단계를 보여 주며, 두 그래프에서 같습니다.</p>
      ${tbl(['', "실질 GDP", "물가 수준", 'unemployment', 'inflation'], Object.entries(P).map(([k, q]) => [k, d(q.y).replace(' billion', ' bn'), q.p, pc(q.u), pc(q.pi)]))}
      <ul>
        <li><b>A → B</b>: 확장적 정책이 AD를 오른쪽으로 이동시킵니다. SRPC<sub>1</sub>을 따라 실업률은 ${pc(P.B.u)}로 떨어지고 인플레이션은 ${pc(P.B.pi)}로 오릅니다.</li>
        <li><b>B → C</b>: 노동자들이 ${pc(M.EXP.pe1)}의 인플레이션을 예상하고 더 높은 명목임금을 얻어 냅니다. SRAS가 왼쪽으로 이동해 더 높은 물가수준에서 완전고용으로 돌아오고, SRPC는 SRPC<sub>2</sub>로 위쪽(오른쪽)으로 이동합니다. 실업률은 다시 ${pc(EC.un)}가 되고, 인플레이션은 ${pc(P.C.pi)}에 머뭅니다.</li>
        <li><b>C → D</b>: 긴축적 정책이 AD를 되돌립니다. SRPC<sub>2</sub>를 따라 실업률은 ${pc(P.D.u)}로 오르고 인플레이션은 ${pc(P.D.pi)}로 떨어집니다. <b>디스인플레이션</b>에는 경기후퇴라는 대가가 따릅니다.</li>
        <li><b>D → A</b>: 기대가 낮아지고, SRAS가 오른쪽으로 이동하며, SRPC가 아래로 되돌아옵니다.</li>
      </ul>
      <p>그래서 LRPC는 수직입니다. 장기에는 AD를 이동시키는 정책이 인플레이션만 바꿀 뿐 실업률은 바꾸지 못합니다.</p>
      <p><b>부정적 공급 충격</b>(유가 급등)은 SRAS를 왼쪽으로, SRPC를 오른쪽으로 이동시킵니다. 인플레이션과 실업이 동시에 높아지는 <b>스태그플레이션</b>이며, 1973–74년과 1978–79년의 석유 파동이 그 예입니다. 자연실업률 자체가 변하면(예를 들어 일자리 매칭이 개선되면) LRPC가 이동합니다.</p>`,
    cam: { target: [ST.expect - 0.2, 0.3, 0], az: -2, el: 3, dist: 46 }, lit: 'expectSRPC', look: {}, scene: 'expect',
    fig: "A → B → C → D → A",
  },
  {
    kicker: '5.3', title: "통화량 증가와 인플레이션", sub: "화폐수량설",
    body: `
      <p class="lede">장기적으로 인플레이션은 통화량이 실질 산출량보다 빠르게 늘어나서 발생합니다.</p>
      <div class="eq">${tex(String.raw`M \times V = P \times Q`)}</div>
      <p><i>M</i>은 통화량입니다. <b>화폐의 유통속도</b> <i>V</i>는 1년 동안 각 1달러가 최종재에 지출되는 횟수입니다. <i>P</i>는 물가수준이고, <i>Q</i>는 실질 산출량이므로 <i>P</i> × <i>Q</i>는 명목 GDP입니다. 이 식은 정의상 성립합니다. 유통속도는 명목 GDP ÷ <i>M</i>으로 측정되기 때문입니다. 가상의 경제에서 통화량 ${d(Q.m0)}과 명목 GDP ${d(Q.m0 * Q.v)}이면 <i>V</i> = ${Q.v}입니다.</p>
      <p><b>화폐수량설</b>은 두 가지 가정을 더합니다. 유통속도가 안정적이고, 장기에는 실질 산출량이 화폐가 아니라 실물 요인(노동, 자본, 기술)에 의해 완전고용 수준에서 결정된다는 것입니다. 그러면 <i>P</i>는 <i>M</i>과 함께 움직일 수밖에 없습니다.</p>
      <p>그림에서는 통화량이 ${d(2 * Q.m0)}로 두 배가 됩니다. 파란 판(<i>M</i> × <i>V</i>)의 면적이 두 배가 되므로 빨간 판(<i>P</i> × <i>Q</i>)도 두 배가 되어야 합니다. 한동안 산출량은 잠재 수준을 넘어섭니다(${d(QS.q)}, 물가수준 ${QS.p.toFixed(2)}). 단기에는 화폐가 중립적이지 않습니다. 그 뒤 산출량은 ${d(Q.q0)}로 돌아오고 물가수준만 ${Q.p0.toFixed(2)}에서 ${(2 * Q.p0).toFixed(2)}(으)로 바뀝니다.</p>
      <p>이것이 <b>장기 화폐 중립성</b>입니다. 통화량의 변화는 명목변수(물가, 명목임금, 명목 GDP)를 바꾸지만 실질변수(실질 GDP, 실업률, 실질이자율)는 바꾸지 못합니다.</p>`,
    cam: { target: [ST.qtm - 2.0, 0.6, 0], az: -8, el: 7, dist: 40 }, lit: 'pq', look: {}, scene: 'qtm',
    fig: "M이 두 배가 되면 장기적으로 P도 두 배가 된다",
  },
  {
    kicker: '5.3', title: "증가율로 본 통화량 증가", sub: "화폐수량설에서 인플레이션율까지",
    body: `
      <p class="lede">증가율로 나타낸 수량방정식은 주어진 통화량 증가율이 어느 정도의 인플레이션을 가져오는지 보여 줍니다.</p>
      <div class="eq">${tex(String.raw`\%\Delta M + \%\Delta V \approx \%\Delta P + \%\Delta Y`)}</div>
      <p>오른쪽의 막대를 보세요. 통화량이 연 ${pc(M.RATES.m)} 증가하고, 유통속도가 일정(${pc(M.RATES.v)})하며, 실질 GDP가 ${pc(M.RATES.y)} 증가하면 인플레이션은 약 ${M.RATES.m} + ${M.RATES.v} − ${M.RATES.y} = ${pc(M.RATES.p)}입니다. 실질 성장률과 같은 통화량 증가는 물가를 대체로 안정시키고, 그를 넘는 통화량 증가는 인플레이션입니다.</p>
      <p>연 수백, 수천 퍼센트에 이르는 <b>초인플레이션</b>은 언제나 정부가 세금이나 차입으로 지출을 충당하지 못해 화폐를 찍어 낼 때 나타났습니다.</p>
      <p>기대 인플레이션은 이자율에도 반영됩니다. 명목이자율은 대략 실질이자율에 기대 인플레이션을 더한 값입니다. 장기적으로 통화량 증가가 빨라지면 명목이자율은 낮아지지 않고 높아집니다. 단기의 금리 하락(5.1)은 지속되지 않습니다.</p>
      <p>두 가지 유의점이 있습니다. 유통속도는 현실에서 고정되어 있지 않고 금융 기술과 이자율에 따라 변하므로, 화폐와 물가의 연결은 해마다 느슨합니다. 이 이론은 장기에 관한 것입니다.</p>`,
    cam: { target: [ST.qtm + 3.0, 0.4, 0], az: 3, el: 4, dist: 44 }, lit: 'rates', look: {}, scene: 'qtm',
    fig: "통화량 증가율에서 산출량 증가율을 뺀 값",
  },
  {
    kicker: '5.4', title: "정부 재정적자와 국가부채", sub: "유량과 그것이 채우는 저량",
    body: `
      <p class="lede"><b>재정적자</b>는 한 해 동안 정부 지출이 조세 수입을 초과하는 금액이다. <b>국가채무</b>는 정부가 갚아야 할 총액으로, 과거의 모든 적자에서 흑자분을 뺀 값이다.</p>
      ${tbl(['', "1년", "시간에 따라"], [["적자 또는 흑자", "<b>유량</b>: 1년 단위", "부채를 늘리거나 줄인다"], ["국가 부채", "<b>저량</b>: 한 시점의 값", "차입의 누적"]])}
      <p>그림에서 가상의 정부는 ${d(D.d0)}의 채무로 시작한다. 매년의 적자는 탱크에 부어지는 붉은 블록이다. ${SUR + 1}년째에는 ${d(-D.def[SUR])}의 <b>흑자</b>(파란색)가 나서 채무가 줄어든다. ${D.def.length}년이 지나면 채무는 ${d(M.DEBT_END)}가 된다. 이는 ${d(D.d0)}에 적자의 합을 더하고 흑자를 뺀 값이다.</p>
      <p>적자는 차입으로 충당한다. 재무부가 국채(Treasury securities)를 일반 대중, 은행, 외국인 투자자에게 판매한다. 채무는 아직 상환되지 않은 이 채권이며, <b>이자</b>가 붙는다. 이자 자체도 정부 지출이다. 참고로 미국 연방정부는 2001년에 마지막으로 흑자를 냈고, 그 이후로는 매년 적자를 기록했다.</p>
      <p>불황기에는 새로운 법이 없어도 적자가 커진다. 조세 수입이 줄고 이전지출이 늘기 때문이다(자동안정장치). 완전고용 상태에서도 남아 있는 <b>구조적</b> 적자는 채무를 경제보다 빠르게 늘리는 종류의 적자다. 부담을 가늠할 때 중요한 것은 채무를 감당해야 하는 경제 규모와 비교한 값, 즉 국내총생산 대비 채무 비율(debt-to-GDP ratio)과 차입한 돈을 무엇에 썼는가이다.</p>
    `,
    cam: { target: [ST.debt - 1.8, 0.6, 0], az: -4, el: 5, dist: 38 }, lit: 'stock', look: {}, scene: 'debt',
    fig: "적자가 부채를 채운다",
  },
  {
    kicker: '5.5', title: "구축 효과", sub: "정부 차입과 실질이자율",
    body: `
      <p class="lede"><b>구축효과</b>: 정부 차입이 실질이자율을 높이고, 민간투자가 줄어든다.</p>
      <p>정부는 <b>대부자금시장</b>에서 적자를 조달한다. 그림에서 정부는 ${d(M.LF.bMax)}를 차입한다.</p>
      <ol>
        <li>대부자금 수요가 ${d(M.LF.bMax)}만큼 오른쪽으로 이동한다(왼쪽 위).</li>
        <li>실질이자율이 ${pc(LF0.r, 1)}에서 ${pc(LF1.r, 1)}(으)로 오른다(파란색).</li>
        <li>대출되는 자금의 양이 ${d(LF0.q)}에서 ${d(LF1.q)}(으)로 늘어난다. 이자율이 높아지면 저축이 더 늘기 때문이다.</li>
        <li>그러나 높아진 이자율에 직면한 민간 차입자는 차입을 줄인다. 민간투자가 ${d(LF0.inv)}에서 ${d(LF1.inv)}(으)로 감소한다(오른쪽 위). 투자 ${d(LF0.inv - LF1.inv)}가 구축된다.</li>
      </ol>
      <p>같은 결과를 다르게 그리기도 한다. 적자는 마이너스의 공공저축이므로 국민저축이 줄고, 대부자금의 <b>공급</b>이 왼쪽으로 이동한다. 어느 그래프든 실질이자율은 높아지고 민간투자는 줄어든다. 문제에서 제시한 방식대로 그리고, 일관성을 유지하라.</p>
      <p>실질이자율이 오르면 외국 자금도 유입되어 통화가치가 상승하고 순수출이 감소한다(6장).</p>
      <p>구축효과는 확장적 재정정책의 효과를 일부 상쇄한다. AD의 이동 폭이 승수만으로 계산한 값보다 작아진다. 민간 차입이 부진하고 저축이 놀고 있는 심각한 불황에서는 구축효과가 작고, 완전고용에 가까울수록 가장 크다.</p>
    `,
    cam: { target: [ST.crowd - 0.7, 4.4, 0], az: -3, el: 3, dist: 33 }, lit: 'lf', look: {}, scene: 'crowd',
    fig: "차입이 실질이자율을 높인다",
  },
  {
    kicker: '5.5', title: "구축효과의 장기적 비용", sub: "자본 감소, 성장 둔화",
    body: `
      <p class="lede">투자는 자본 스톡을 쌓는 일이다. 오늘의 구축효과는 나중에 더 적은 자본과 더 적은 산출을 뜻한다.</p>
      <p>연쇄 과정을 끝까지 따라가 보자. 적자 → 실질이자율 상승 → 민간투자 감소 → 실물자본 스톡 축소 → 잠재산출 성장 둔화, 즉 LRAS가 원래보다 느리게 오른쪽으로 이동한다.</p>
      <p>아래 그래프는 예시다. 적자가 없으면 잠재산출은 매년 ${pc(G1, 1)}씩 성장하여 ${M.LF.years}년 후 ${d(Y20a)}에 이른다. 구축된 투자 ${d(LF0.inv - LF1.inv)}로 성장률이 ${pc(G2, 1)}(으)로 낮아지면 ${d(Y20b)}에 이르고, 그때부터는 매년 ${d(Y20a - Y20b)}만큼 적다. 작은 성장률 차이도 누적되면 크게 벌어진다(5.6).</p>
      <p>이 결론을 바꿀 수 있는 요인이 세 가지 있다.</p>
      <ul>
        <li><b>차입한 돈으로 무엇을 사는가.</b> 공공자본(도로, 연구)이나 인적자본(교육)에 지출하면 생산성이 충분히 올라 잃어버린 민간자본을 상쇄할 수 있다.</li>
        <li><b>경제의 상태.</b> 유휴 자원이 있으면 구축효과는 작다. 투자를 많이 밀어내지 않고도 차입으로 산출을 늘릴 수 있다.</li>
        <li><b>이자 부담.</b> 채무가 커지면 이자 지급액이 커지고, 이는 미래의 납세자가 부담하며 미래 예산의 여유를 줄인다.</li>
      </ul>
    `,
    cam: { target: [ST.crowd - 0.6, 0.4, 0], az: 3, el: 3, dist: 47 }, lit: 'paths', look: {}, scene: 'crowd',
    fig: "투자 감소, 더 낮은 경로",
  },
  {
    kicker: '5.6', title: "경제 성장", sub: "생산 능력 증가: PPC와 LRAS가 바깥으로 이동한다",
    body: `
      <p class="lede"><b>경제성장</b>은 경제의 생산 능력이 커지면서 1인당 실질 GDP가 지속적으로 늘어나는 것이다.</p>
      <p>성장의 원천은 경제가 가진 자원과 그 자원을 얼마나 잘 활용하는가이다.</p>
      <ul>
        <li><b>물적자본</b>: 기계, 건물, 도로 등 노동자가 쓰는 도구.</li>
        <li><b>인적자본</b>: 교육과 훈련으로 얻는 노동자의 지식과 기술.</li>
        <li><b>기술</b>: 연구와 발명에서 나오는, 투입 요소를 결합하는 더 나은 방법.</li>
        <li>그 밖에 천연자원과 노동력의 규모.</li>
      </ul>
      <p>핵심은 <b>생산성</b>, 곧 노동자 1인당(또는 노동시간당) 산출이다. 노동자당 자본이 많아지고, 기술 숙련도와 기술 수준이 높아지면 생산성이 오르며, 이것이 1인당 실질 GDP를 늘린다.</p>
      <p>성장은 두 그래프에 나타난다. <b>생산가능곡선</b>이 바깥으로 이동한다. <b>LRAS는 오른쪽으로 이동</b>한다. 그림에서는 세 가지 원천이 각각 ${pc(100 * M.GR.each)}의 생산 능력을 더하고, 잠재산출은 ${d(EC.yf)}에서 ${d(EC.yf * KMAX)}(으)로 늘어난다.</p>
      <p>성장과 경기변동을 구별하라. 불황에서 회복하면 경제가 PPC 안쪽에서 경계로, 그리고 LRAS 쪽으로 이동한다. 성장은 PPC와 LRAS 자체를 이동시킨다.</p>
      <p>지금의 선택이 성장을 좌우한다. 오늘 자본재를 더 많이 생산하는 경제(PPC 위의 더 높은 점)는 지금의 소비를 포기하는 대신 나중에 PPC가 더 바깥에 위치한다.</p>
    `,
    cam: { target: [ST.growth - 0.6, -0.9, 0], az: -3, el: 4, dist: 44 }, lit: 'ppc', look: {}, scene: 'growth',
    fig: "PPC와 LRAS가 오른쪽으로 이동한다",
  },
  {
    kicker: '5.6', title: "성장률은 복리로 쌓인다", sub: "70의 법칙",
    body: `
      <p class="lede">성장은 복리로 누적된다. 매년의 성장이 더 커진 기반에 적용되기 때문이다. 성장률의 작은 차이가 생활수준의 큰 차이가 된다.</p>
      <p>1인당 실질 GDP의 <b>성장률</b>은 한 해에서 다음 해로의 변화율이다. 1인당 실질 GDP는 대략 실질 GDP 성장률에서 인구 증가율을 뺀 만큼 성장한다.</p>
      <p><b>70의 법칙</b>은 어떤 양이 두 배가 되는 데 걸리는 시간을 추정한다.</p>
      <div class="eq">${tex(String.raw`\text{years to double} \approx \frac{70}{\text{annual growth rate (\%)}}`)}</div>
      ${tbl(["연간 성장률", "70의 법칙", 'exactly', `${M.R70.years}년 후`], M.R70.g.map(g => [pc(g, g % 1 ? 1 : 0), `${M.rule70(g).toFixed(0)} years`, `${M.doubling(g).toFixed(1)} years`, `× ${((1 + g / 100) ** M.R70.years).toFixed(1)}`]))}
      <p>그림은 ${M.R70.years}년에 걸친 세 경우를 모두 그리고, 두 배가 될 때마다 공을 하나씩 놓는다. ${pc(M.R70.g[0])}에서는 1인당 실질 GDP가 평생 한 번 두 배가 되고, ${pc(M.R70.g[2], 1)}에서는 세 번 이상 두 배가 된다.</p>
      <p>이 법칙은 일정한 비율로 늘어나는 다른 양에도 적용된다. 일정한 인플레이션율에서의 물가(7%라면 물가 수준은 약 ${M.rule70(7).toFixed(0)}년에 두 배가 된다)나 일정한 이자율에서의 저축이 그 예다.</p>
    `,
    cam: { target: [ST.rule70 - 0.4, 0.2, 0], az: -2, el: 3, dist: 29 }, lit: 'fast', look: {}, scene: 'rule70',
    fig: "두 배, 그리고 다시 두 배",
  },
  {
    kicker: '5.7', title: "공공 정책과 경제 성장", sub: "생산 능력을 높이는 정책",
    body: `
      <p class="lede">생산성, 또는 일하고 저축하고 투자할 유인을 높이는 정책은 LRAS를 오른쪽으로 이동시킨다. 이를 흔히 <b>공급 중시</b> 정책이라 한다.</p>
      <ul>
        <li><b>인적자본 투자</b>: 공교육, 직업 훈련, 학비 지원.</li>
        <li><b>사회기반시설</b>: 도로, 항만, 광대역 통신망, 전력망 등 민간자본의 생산성을 높이는 공공자본.</li>
        <li><b>연구개발</b>: 공공 연구, 그리고 민간 연구에 대한 보조금이나 세액공제.</li>
        <li><b>저축과 투자의 유인</b>: 저축이나 투자에 대한 세금 인하, <b>투자세액공제</b>, 소득에 대한 한계세율 인하로 일의 보상을 높이는 것(이 효과가 얼마나 큰지는 논쟁이 있다).</li>
        <li><b>제도</b>: 확실한 재산권, 집행 가능한 계약, 안정적인 규칙으로 장기 투자가 가치 있게 한다.</li>
      </ul>
      <p>이런 정책은 모형의 양쪽에 작용한다. 그림에서는 지출 자체가 먼저 AD를 높여(파란색) 산출이 ${d(M.POL1.y)}, 물가 수준이 ${M.POL1.p}이 되어 완전고용 수준을 넘는다. 새 자본, 기술, 기술 수준이 쓰이기 시작하면 LRAS와 SRAS가 ${d(M.POL.dyf)}만큼 오른쪽으로 이동하고, 경제는 ${d(M.POL2.y)}에서 안정되며 물가 수준은 ${M.POL2.p}(으)로 돌아온다.</p>
      <p>이것이 수요 측 정책과의 차이다. AD만 이동시키면 단기에는 산출이, 장기에는 물가만 오른다. LRAS를 이동시키면 산출이 영구히 늘고, 인플레이션 없이도 가능하다.</p>
      <p>정책에는 비용이 든다. 지금 그 비용을 대는 세금이 필요하거나, 민간투자를 구축할 수 있는 차입이 필요하다(5.5). 정책이 결국 성장을 높이는지는 그 돈이 지불하는 대상이 얼마나 생산적인가에 달려 있다.</p>
    `,
    cam: { target: [ST.policy - 0.3, 0.3, 0], az: -3, el: 3, dist: 34 }, lit: 'polAS', look: {}, scene: 'policy',
    fig: "먼저 수요, 그다음 생산 능력",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const ch = s => M.chainAt(M.uOf(s, 'chain'));
const ex = s => M.expectAt(M.uOf(s, 'expect'));
const pp = s => M.philAt(M.uOf(s, 'phil'));
const cr = s => M.crowdAt(M.uOf(s, 'crowd'));
const qt = s => M.qtmAt(M.uOf(s, 'qtm'));
const db = s => M.debtAt(M.uOf(s, 'debt'));
const gr = s => M.growthAt(M.uOf(s, 'growth'));
const po = s => M.policyAt(M.uOf(s, 'policy'));
const gp = s => M.gapAt(M.uOf(s, 'gap'));
const eqFacts = q => [["실질 GDP", d(q.y)], ["물가 수준", q.p.toFixed(1)], ["산출 갭", d(q.y - EC.yf)]];
const ppFacts = p => [['unemployment', pc(p.u, 1)], ['inflation', pc(p.pi, 1)], ["기대 인플레이션", pc(p.pe, 1)]];
const asText = "SRAS는 우상향한다. 명목임금이 한동안 고정되어 있으면 물가가 오를 때 더 많은 산출이 수익성을 갖기 때문이다. LRAS는 완전고용 산출량에서 수직이다. 장기에는 산출이 자원과 기술로 결정된다.";
export const PLATES = {
  ms: { text: "중앙은행이 정하는 통화공급. 국채를 공개시장에서 매입하면 은행의 지급준비금이 늘고 통화공급이 증가한다. MS가 오른쪽으로 이동한다.", facts: s => { const c = ch(s); return [["통화량", d(c.m)], ["이자율", pc(c.i, 2)]]; } },
  md: { text: "화폐수요: 사람들이 보유하려는 화폐의 양. 명목이자율이 높아지면 화폐 보유의 비용이 커져 보유량이 줄어든다.", facts: () => [['at ' + d(CH.m0), pc(CH.i0)], ['at ' + d(CH.m1), pc(M.I1)]] },
  inv: { text: "투자 수요: 기업은 이자율보다 수익이 높은 사업에 투자한다. 이자율이 낮아지면 투자할 가치가 있는 사업이 늘어난다.", facts: s => { const c = ch(s); return [["적용되는 비율", pc(c.ib, 2)], ['investment', d(c.inv)], ['change', d(c.inv - CH.inv0)]]; } },
  rate: { text: "화폐시장에서 정해진 이자율은 기업이 투자를 위해 차입할 때 직면하는 이자율이다. 이것이 통화정책을 지출로 전달한다.", facts: s => [["이자율", pc(ch(s).i, 2)]] },
  ad: { text: "총수요. 투자가 늘면 소비를 통해 승수 효과가 나타나, AD가 지출 변화량 곱하기 승수만큼 오른쪽으로 이동합니다.", facts: s => { const c = ch(s); return [['multiplier', `${M.MULT}`], ["완전한 이동", d(M.AD_SHIFT)], ...eqFacts(c)]; } },
  as1: { text: asText, facts: () => [["완전고용 산출량", d(EC.yf)]] },
  gapL: { text: "경기 후퇴 갭: 산출량이 완전고용 수준보다 낮습니다. 확장적 재정정책이나 통화정책은 AD를 오른쪽으로 이동시킵니다.", facts: s => eqFacts(gp(s).left) },
  gapLS: { text: asText, facts: () => [["완전고용 산출량", d(EC.yf)]] },
  gapR: { text: "인플레이션 갭: 산출량이 완전고용 수준보다 높고 물가가 오릅니다. 긴축적 정책은 AD를 왼쪽으로 이동시킵니다.", facts: s => eqFacts(gp(s).right) },
  gapRS: { text: asText, facts: () => [["완전고용 산출량", d(EC.yf)]] },
  philAD: { text: "AD가 오른쪽과 왼쪽으로 움직입니다. 단기에 확장적 정책과 긴축적 정책이 하는 일입니다.", facts: s => eqFacts(pp(s)) },
  philAS: { text: asText, facts: () => [["완전고용 산출량", d(EC.yf)]] },
  philSRPC: { text: "주어진 기대 인플레이션율에서의 단기 필립스 곡선. AD가 변하면 경제는 이 곡선을 따라 움직입니다.", facts: s => ppFacts(pp(s)) },
  philLRPC: { text: "장기 필립스 곡선: 자연실업률에서 수직이며, 이때 경제는 완전고용 산출량에 있습니다.", facts: () => [["자연실업률", pc(EC.un)]] },
  expectAD: { text: "AD: A에서 B로 오른쪽으로, C에서 D로 되돌아옵니다.", facts: s => [['point', ex(s).at], ...eqFacts(ex(s))] },
  expectAS: { text: "노동자와 기업이 더 높은 물가를 예상하면 SRAS가 왼쪽으로 이동하고(B → C), 예상이 낮아지면 다시 오른쪽으로 이동합니다(D → A). 회색 선은 처음 위치입니다.", facts: s => [['point', ex(s).at], ["물가 수준", ex(s).p.toFixed(1)]] },
  expectSRPC: { text: "SRPC는 기대 인플레이션이 오르면 위로, 내리면 아래로 이동합니다. 기대 인플레이션율에서 LRPC와 만납니다.", facts: s => [['point', ex(s).at], ...ppFacts(ex(s))] },
  expectLRPC: { text: "자연실업률에서 수직: 장기에는 인플레이션율과 관계없이 실업률이 이곳으로 돌아옵니다.", facts: () => [["자연실업률", pc(EC.un)]] },
  mv: { text: "통화량 곱하기 유통속도: 1년 동안 최종 재화에 쓰인 총지출. 너비는 M, 높이는 V입니다.", facts: s => { const q = qt(s); return [['M', d(q.m)], ['V', `${q.v}`], ["M × V", d(q.m * q.v)]]; } },
  pq: { text: "물가 수준 곱하기 실질 산출량: 명목 GDP. 너비는 Q, 높이는 P입니다. 넓이는 항상 M × V와 같습니다.", facts: s => { const q = qt(s); return [['P', q.p.toFixed(3)], ['Q', d(q.q)], ["P × Q", d(q.p * q.q)]]; } },
  rates: { text: "증가율로 나타낸 수량방정식: %ΔM + %ΔV ≈ %ΔP + %ΔY.", facts: () => [["통화량 증가", pc(M.RATES.m)], ['velocity', pc(M.RATES.v)], ["실질 성장", pc(M.RATES.y)], ['inflation', pc(M.RATES.p)]] },
  flow: { text: "해마다의 재정 수지: 적자(지출이 수입보다 많음) 또는 어느 해에는 흑자. 매년 측정하는 유량입니다.", facts: s => { const a = db(s); return a.k < D.def.length ? [['year', `${a.k + 1}`], [D.def[a.k] > 0 ? 'deficit' : 'surplus', d(Math.abs(D.def[a.k]))]] : [["적자, 모든 연도", d(D.def.filter(v => v > 0).reduce((x, y) => x + y, 0))], ['surplus', d(-D.def[SUR])]]; } },
  stock: { text: "국가부채: 발행되어 남아 있는 정부 채권의 저량으로, 과거 적자에서 흑자를 뺀 합계입니다.", facts: s => [["현재 부채", d(db(s).debt)], ["시작 시점", d(D.d0)], ["8년 후", d(M.DEBT_END)]] },
  year: { text: "올해의 차입으로, 부채에 더해집니다. 흑자는 그중 일부를 갚습니다.", facts: s => { const a = db(s); return a.k < D.def.length ? [['year', `${a.k + 1}`], ['balance', d(-D.def[a.k])]] : [['', "모든 연도 포함"]]; } },
  lf: { text: "대부 가능 자금 수요: 민간 차입자와, 적자를 내는 경우의 정부. 정부의 차입은 수요를 오른쪽으로 이동시킵니다.", facts: s => { const c = cr(s); return [["정부 차입", d(c.b)], ["실질이자율", pc(c.r, 2)], ["대출 자금", d(c.q)]]; } },
  lfS: { text: "대부 가능 자금 공급: 저축. 실질이자율이 높을수록 더 많이 저축되고 빌려줍니다.", facts: s => [['saving', d(cr(s).saving)]] },
  pinv: { text: "민간 투자 수요. 실질이자율이 높아지면 기업이 덜 빌립니다. 투자가 구축됩니다.", facts: s => { const c = cr(s); return [["민간 투자", d(c.inv)], ["구축됨", d(LF0.inv - c.inv)]]; } },
  rrate: { text: "실질이자율: 시장의 모든 차입자에게 같습니다.", facts: s => [["실질 이자율", pc(cr(s).r, 2)]] },
  paths: { text: "20년에 걸친 잠재 산출량(예시): 회색은 적자가 없는 경우, 빨간색은 적자로 구축된 투자를 반영한 경우입니다.", facts: s => { const c = cr(s); return [['growth', pc(M.growthOf(c.b), 2)], [`${M.LF.years}년 후`, d(M.pathY(c.b, M.LF.years))], ["적자가 없을 때", d(Y20a)]]; } },
  ppc: { text: "생산가능곡선: 경제가 자본재와 소비재를 만들 수 있는 최대치. 성장하면 바깥쪽으로 이동합니다.", facts: s => [['capacity', `× ${gr(s).k.toFixed(2)}`]] },
  sources: { text: "성장의 세 가지 원천을 차례로 더합니다: 물적 자본, 인적 자본, 기술.", facts: s => M.GR.steps.map((n, i) => [n, `+${(100 * M.GR.each * gr(s).st[i]).toFixed(0)}%`]) },
  lras: { text: "장기 총공급: 잠재 산출량에서 수직입니다. 성장하면 오른쪽으로 이동합니다.", facts: s => [["잠재 산출량", d(EC.yf * gr(s).k)]] },
  slow: { text: `연 ${M.R70.g[0]}% 성장: 약 ${M.rule70(M.R70.g[0]).toFixed(0)}년마다 두 배가 됩니다.`, facts: () => [['exactly', `${M.doubling(M.R70.g[0]).toFixed(1)} years`], [`after ${M.R70.years}`, `× ${((1 + M.R70.g[0] / 100) ** M.R70.years).toFixed(2)}`]] },
  mid: { text: `연 ${M.R70.g[1]}% 성장: 약 ${M.rule70(M.R70.g[1]).toFixed(0)}년마다 두 배가 됩니다.`, facts: () => [['exactly', `${M.doubling(M.R70.g[1]).toFixed(1)} years`], [`after ${M.R70.years}`, `× ${((1 + M.R70.g[1] / 100) ** M.R70.years).toFixed(2)}`]] },
  fast: { text: `연 ${M.R70.g[2]}% 성장: 약 ${M.rule70(M.R70.g[2]).toFixed(0)}년마다 두 배가 됩니다.`, facts: () => [['exactly', `${M.doubling(M.R70.g[2]).toFixed(1)} years`], [`after ${M.R70.years}`, `× ${((1 + M.R70.g[2] / 100) ** M.R70.years).toFixed(2)}`]] },
  cursor: { text: "지금까지의 연도: 각 곡선은 시작 시점을 기준으로 한 1인당 실질 GDP의 배수입니다.", facts: s => { const t = M.r70At(M.uOf(s, 'rule70')); return [['year', t.toFixed(0)], ...M.R70.g.map(g => [`${g}%`, `× ${((1 + g / 100) ** t).toFixed(2)}`])]; } },
  polAD: { text: "도로, 학교, 연구에 대한 지출로 AD가 먼저 증가합니다.", facts: s => eqFacts(po(s)) },
  polAS: { text: "새로운 자본, 기술, 지식이 생산 능력을 높여 LRAS와 SRAS가 오른쪽으로 이동합니다. 회색 선은 처음 위치입니다.", facts: s => { const p = po(s); return [["잠재 산출량", d(p.yf)], ["실질 GDP", d(p.y)], ["물가 수준", p.p.toFixed(1)]]; } },
};
