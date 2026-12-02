// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every number comes from model.js; every business in it is hypothetical except New Coke.
import * as M from './model.js';
import { ST } from './world.js';

const { usd, pct } = M;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const list = a => a.length < 3 ? a.join(' and ') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`;
const cam = (key, { x = 0, y = 1, z = 0, az = 0, el = 24, dist = 34 } = {}) => ({ target: [ST[key] + x, y, z], az, el, dist });

const segTable = tbl(['', ...M.SEG_RIDE], M.SEG_AGE.map((a, i) => [a, ...M.SEG_RIDE.map((_, j) => `${M.SEGS.find(s => s.age === i && s.ride === j).n}`)]));
const cacTable = tbl(['advertising', 'marketing', 'sales', "신규 고객", 'CAC'], [[usd(M.ACQ.ads), usd(M.ACQ.marketing), usd(M.ACQ.sales), `${M.ACQ.customers}`, usd(M.CAC)]]);
const abTable = tbl(['page', 'visitors', 'orders', "주문율"], [['A', M.AB.a, M.AB.A], ['B', M.AB.b, M.AB.B]].map(([k, what, n]) => [`${k}: ${what}`, M.AB.visitors.toLocaleString('en-US'), `${n}`, pct(n / M.AB.visitors)]));
const sampTable = tbl(['', ...M.POP.map(p => p.k)], [['town', ...M.POP.map(p => `${p.n} (${pct(p.n / M.POP_N, 0)})`)], ["카페 표본", ...M.SKEWED.map(String)], ["공정한 표본", ...M.FAIR.map(String)]]);
const stratTable = tbl(['strategy', 'price', "단위당 이익"], M.STRATS.map(s => [s.k, usd(s.price), usd(s.price - M.UNIT)]));
const powTable = tbl(['', 'price', "판매 수량", 'revenue'], [['before', usd(M.POW.P0), M.POW.Q0.toLocaleString('en-US'), usd(M.REV.before)], ["인상 후, 반응이 큰 고객", usd(M.POW.P1), `${M.POW.elastic}`, usd(M.REV.elastic)], ["인상 후, 반응이 작은 고객", usd(M.POW.P1), `${M.POW.inelastic}`, usd(M.REV.inelastic)]]);
const chanTable = tbl(['channel', "제조사가 받는 단가", 'units', "제조사의 이익"], [["직접(자사 웹사이트)", `${usd(M.DIRECT.price)} − ${usd(M.DIRECT.cost)} = ${usd(M.DIRECT_KEEP)}`, M.DIRECT.units.toLocaleString('en-US'), usd(M.DIRECT_PROFIT)], ["간접(도매업자, 소매업자)", usd(M.CHAIN[0][1]), M.INDIRECT.units.toLocaleString('en-US'), usd(M.INDIRECT_PROFIT)]]);

export const PAGES = [
  {
    kicker: "2장", title: "마케팅", sub: "고객, 조사, 4P",
    body: `
      <p class="lede">해마다 기업은 수천 가지의 새 제품을 시장에 내놓습니다. 어떤 제품은 시장을 장악하고, 어떤 제품은 조용히 사라집니다. 그 차이의 상당 부분은 마케팅에서 옵니다.</p>
      <p><b>마케팅</b>은 고객의 문제, 필요, 욕구를 알아내고 제품을 홍보, 판매, 전달하기 위해 기업이 하는 모든 일입니다. 제품이 아니라 고객에서 시작합니다. 누가 살지, 왜 살지, 얼마를 낼지입니다.</p>
      <p>그림은 한가운데에 <b>표적 고객</b> 한 명을 놓고 그 주위에 마케터가 내리는 네 가지 결정, 흔히 4P라고 부르는 것을 둡니다. <b>제품</b>(product), <b>가격</b>(price), 고객이 제품을 얻는 <b>유통</b>(place), 그리고 제품을 알리는 <b>판촉</b>(promotion)입니다. 각각은 그 고객을 염두에 두고 정합니다.</p>
      <p>이 장은 교과 순서를 따릅니다. 고객이 누구이고 어떤 데이터가 그들을 설명하는지(2.1), 무엇을 살지 어떻게 결정하는지(2.2), 기업이 시장을 어떻게 조사하고 추측을 검증하는지(2.3), 그리고 4P를 차례로(2.4–2.7) 다룹니다.</p>
      <p>이 장은 AP 비즈니스와 개인 금융의 2단원으로 시험 객관식 부분의 20–30%를 차지합니다. 문제에는 설문 결과, 판매표, 그래프, 광고처럼 읽어야 할 데이터가 함께 나옵니다.</p>`,
    cam: cam('mix', { y: 0.8, el: 36, dist: 40 }), lit: 'target', look: {}, scene: 'mix',
    fig: "마케팅 믹스",
  },
  {
    kicker: '2.1', title: "고객과 그들의 데이터", sub: "누구를 대상으로 할지, 그리고 그들을 아는 데 따르는 위험",
    body: `
      <p class="lede">고객 데이터는 마케터가 어떤 고객을 대상으로 할지, 어떤 제품을 만들지, 어떻게 효과적이고 수익성 있게 마케팅할지 결정하는 데 도움이 됩니다.</p>
      <p>마케터는 두 종류의 특성을 수집합니다.</p>
      <ul>
        <li><b>인구통계적 특성</b>: ${list(M.DEMO)} 같은, 집단을 설명하는 측정 가능한 특성.</li>
        <li><b>심리적 특성</b>: 사람들의 ${list(M.PSYCHO)} 같은 인지적, 행동적 요인.</li>
      </ul>
      <p>데이터는 디지털 도구(${list(M.SOURCES.filter(s => s.kind === 'digital').map(s => s.k))}), 전통적 조사(${list(M.SOURCES.filter(s => s.kind === 'traditional').map(s => s.k))}), 그리고 데이터를 파는 다른 기업에서 나옵니다.</p>
      <p>그림에서 기록은 고객에게서 각 출처를 거쳐 하나의 저장소로 흘러갑니다. 파란색 태그는 인구통계적, 붉은색은 심리적 특성입니다.</p>
      <p><b>위험.</b> ${list(M.SENSITIVE)}을 수집, 취합, 저장하는 것은 고객의 개인정보를 침해할 수 있으며, 특히 고객이 데이터가 수집되는 줄 모르거나 어떻게 쓰이는지 모를 때 그렇습니다. 제대로 보호되지 않은 데이터는 <b>데이터 유출</b>(그림에서 저장소를 빠져나가는 붉은 기록)로 새어 나가 고객을 <b>사기</b>와 <b>신원 도용</b>에 노출시킬 수 있습니다.</p>
      <p>그래서 기업은 데이터를 쓰는 이점을 자신의 위험, 즉 고객 이탈, 핵심 가치의 위반, 평판 훼손과 견주어 봅니다.</p>
      <p><b>내 돈을 지키려면</b> 구매에 필요한 데이터만 공유하고, 계정마다 강력하고 서로 다른 비밀번호를 쓰고, 은행과 카드 명세서에서 내가 하지 않은 결제가 있는지 확인하세요.</p>`,
    cam: cam('data', { x: -1.5, y: 1.2, el: 32, dist: 64 }), lit: 'store', look: {}, scene: 'data',
    fig: "들어오는 기록, 나가는 기록",
  },
  {
    kicker: '2.1', title: "세분 시장과 표적 고객", sub: "시장 세분화와 고객 프로필",
    body: `
      <p class="lede"><b>시장 세분화</b>는 공통된 인구통계적, 심리적 특성에 따라 잠재 고객을 <b>세분 시장</b>으로 묶어, 기업이 각 집단이 무엇을 필요로 하고 원하는지, 자사 제품이 어떻게 충족할 수 있는지 파악하게 합니다.</p>
      <p>가상의 자전거 가게가 쇼핑객 ${M.SEG_N}명을 조사해 나이(인구통계적)와 자전거를 타는 이유(심리적)로 분류했습니다.</p>
      ${segTable}
      <p>가게는 <b>표적 고객</b>, 즉 욕구, 필요, 선호 때문에 특정 제품을 살 가능성이 가장 큰 구매자를 고릅니다. 튼튼한 출퇴근용 자물쇠와 펑크 나지 않는 타이어라면 젊은 출퇴근족, ${M.SEG_N}명 중 ${M.SEGS[M.TARGET].n}명입니다.</p>
      <p><b>고객 프로필</b>은 표적을 인물로 그려 낸 것으로, 인구통계적, 심리적 데이터와 욕구, 필요, 선호를 담은 표본 고객 한 명의 가상 묘사입니다. 이 가게의 프로필은 ${M.PROFILE.name}, ${M.PROFILE.age}세입니다. ${list(M.PROFILE.lines)}.</p>
      <p>${M.PROFILE.name}를 위해 제품, 브랜드, 가격, 광고를 설계하는 것은 모두에게 한꺼번에 호소하려는 것보다 대개 더 효과적이고 비용도 적게 듭니다.</p>`,
    cam: cam('seg', { y: 1, el: 44, dist: 52 }), lit: 'targetseg', look: {}, scene: 'seg',
    fig: "세분 시장으로 분류",
  },
  {
    kicker: '2.1', title: "고객 관계", sub: "고객 확보 비용과 고객 생애 가치",
    body: `
      <p class="lede">기업은 맞춤 서비스, 단골을 위한 <b>보상 프로그램</b>, 만족도 조사 같은 <b>피드백</b>의 기회를 통해 고객과 관계를 쌓습니다. 소셜 미디어와 인터넷은 이 세 가지를 모두 쉽게 만듭니다.</p>
      <p>튼튼한 관계는 두 가지 방식으로 이익을 높입니다.</p>
      <p><b>고객 확보 비용(CAC)</b>이 줄어듭니다. 만족한 고객이 새 고객을 소개하기 때문입니다. CAC는 고객을 확보하는 데 든 마케팅, 광고, 영업 비용의 총합을 확보한 고객 수로 나눈 값입니다. 가상의 커피 로스터리의 1년입니다.</p>
      ${cacTable}
      <p>${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers} = 고객당 ${usd(M.CAC)}입니다. 추가 비용 없이 소개로 ${M.ACQ.referred}명이 더 들어오면 CAC는 ${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers + M.ACQ.referred} = ${usd(M.CAC_REF)}로 떨어집니다.</p>
      <p><b>고객 생애 가치</b>가 올라갑니다. 한 고객이 시간이 지나면서 그 기업의 제품에 쓸 것으로 추정되는 금액입니다. 만족한 고객은 <b>브랜드 충성도</b>가 높아 다시 삽니다. 한 달에 ${usd(M.LTV.bag)}짜리 한 봉지를 사는 고객은 일 년에 ${usd(M.YEAR_SPEND)}을 씁니다. ${M.LTV.loyal}년 머물면 생애 가치는 ${usd(M.LTV_LOYAL)}이고, ${M.LTV.once}년 만에 떠나면 ${usd(M.LTV_ONCE)}입니다.</p>
      <p>그림은 둘 다 그립니다. 신규 고객들에게 나뉜 비용 막대와, 해마다 올라가는 고객 한 명 한 명의 지출입니다. 붉은색은 충성 고객, 파란색은 일회성 구매자입니다.</p>`,
    cam: cam('cac', { x: -2, y: 0.6, el: 4, dist: 68 }), lit: 'loyal', look: {}, scene: 'cac',
    fig: "얻는 데 드는 비용, 지키는 가치",
  },
  {
    kicker: '2.2', title: "소비자는 어떻게 결정하는가", sub: "합리적 구매와 습관적 구매, 그리고 이를 좌우하는 것",
    body: `
      <p class="lede">소비자는 기본적인 필요와 욕구를 채우려고 재화와 서비스를 삽니다. 경쟁 제품이 같은 필요를 채울 때는 ${list(M.RIVAL_BY)}에 따라 선택이 갈립니다.</p>
      <p>집을 사는 것처럼 결과가 큰 결정은 <b>합리적 과정</b>을 따릅니다. ${list(M.RATIONAL)}를 체계적으로 합니다. 구매자의 필요와 욕구에 가장 잘 맞는 제품을 찾지만, 특히 정보를 모으는 데 드는 시간이라는 비용이 있습니다. 출근길에 커피를 사는 것 같은 많은 작은 결정은 <b>습관적</b>이거나 일상적입니다. 그림에서 구매자는 집에는 긴 경로를, 커피에는 짧은 경로를 택합니다.</p>
      <p>네 종류의 요인이 모든 구매를 좌우하며, 구매자로 향하는 화살표가 그것입니다.</p>
      <ul>${M.INFLUENCES.map(f => `<li><b>${cap(f.k)}</b>(${f.eg})은 ${f.how}을 정합니다.</li>`).join('')}</ul>
      <p>빠듯한 예산(개인적)으로 친구의 조언을 믿는(사회적) 쇼핑객도, 그날 진열대에 있는 것이 그 브랜드뿐이라서(상황적) 어릴 때부터 써 온 브랜드(학습, 심리적 요인)를 살 수 있습니다.</p>`,
    cam: cam('decide', { y: 1, el: 34, dist: 64 }), lit: 'buyer', look: {}, scene: 'decide',
    fig: "긴 길, 짧은 길",
  },
  {
    kicker: '2.2', title: "구매 패턴", sub: "법과 기술이 이를 바꾸는 방식",
    body: `
      <p class="lede"><b>구매 패턴</b>은 소비자가 물건을 사는 전형적인 습관으로, 구매의 <b>시기</b>, <b>빈도</b>, <b>수량</b>입니다.</p>
      <p>패턴은 사는 곳과 일하는 곳, 소득, 가족과 친구의 패턴에 따라 달라집니다. 그림은 한 가상의 가구를 ${M.WEEKS}주 동안 따라갑니다. 점 하나가 한 번의 구매이고, 크기는 팩 수입니다.</p>
      <p><b>기술</b>과 혁신은 새로운 제품과 새로운 구매 방식을 접할 수 있게 합니다. ${M.EVENTS[0][1]}면, 가구는 매주 매장에서 한 팩씩 사던 것을 격주로 온라인에서 두 팩씩 사는 쪽으로 바꿉니다. 시기, 빈도, 수량이 모두 새로워집니다. 더 큰 규모로는 1990년대의 인터넷과 2010년대의 스마트폰이 사람들이 쇼핑하고, 정보를 찾고, 오락을 즐기는 방식을 바꿨습니다.</p>
      <p><b>법</b>은 소비자가 무엇을 언제 어디서 살 수 있는지를 규제합니다. <b>소비자 보호법</b>은 사람들이 사기성이 있거나 안전하지 않은 제품을 피하도록 돕습니다. ${M.EVENTS[1][1]}면 가구는 <b>대체재</b>로 돌아섭니다. 소비자가 같은 필요와 욕구를 채울 새로운 방법을 찾기 때문에, 법적 제한은 흔히 대체 제품을 낳습니다.</p>`,
    cam: cam('pattern', { x: -1.2, y: 0.2, el: 4, dist: 62 }), lit: 'buys', look: {}, scene: 'pattern',
    fig: "12주간의 구매",
  },
  {
    kicker: '2.2', title: "영향력의 원칙", sub: "치알디니의 일곱 가지와 그 위에 세운 전술",
    body: `
      <p class="lede">심리학자 Robert Cialdini는 <b>영향력의 원칙</b>, 즉 사람들이 요청에 따르게 만드는 심리적 요인을 설명했습니다. 마케터는 이를 바탕으로 판매 전술을 만듭니다.</p>
      ${tbl(['principle', "사람들은 …하는 경향이 있다", "마케터의 전술"], M.CIALDINI.map(p => [`<b>${p.k}</b>`, p.rule, p.tactic]))}
      <p>시험에서는 전술을 보고 원칙의 이름을 대야 합니다. “마지막 기회” 배너는 합의가 아니라 희소성이고, 치과의사가 치약을 추천하는 것은 호감이 아니라 권위입니다. 그림은 한 번에 한 원칙씩 불을 밝힙니다.</p>
      <p><b>구매자로서는</b> 같은 목록이 방어 수단입니다. 긴박감, 무료 선물, 별 다섯 개 후기의 무리는 결정을 서두르게 하려고 설계된 것입니다. 경쟁 제품의 가격과 특징을 천천히 비교하는 것이 2.2의 합리적 과정입니다.</p>`,
    cam: cam('cialdini', { y: 1, el: 32, dist: 50 }), lit: 'principles', look: {}, scene: 'cialdini',
    fig: "일곱 개의 지렛대",
  },
  {
    kicker: '2.3', title: "기업이 시장조사를 하는 이유", sub: "바람직함, 실현 가능성, 사업성",
    body: `
      <p class="lede"><b>시장조사</b>는 마케팅 결정을 이끌기 위해 시장, 제품, 고객 행동에 대한 상세한 정보를 수집하는 일입니다.</p>
      <p>조사자는 두 종류의 데이터를 수집합니다.</p>
      <ul>
        <li><b>정량적</b>: 측정하고 분석할 수 있는 숫자. 얼마나 많이, 얼마나, 얼마나 자주를 답합니다. 가상의 물병 제조사 설문에서 쇼핑객의 ${pct(M.QUANT.share, 0)}가 더 가벼운 물병에 더 많은 돈을 낼 의향이 있었습니다.</li>
        <li><b>정성적</b>: 말과 이미지로 된 설명. 왜, 어떻게를 답합니다. 같은 쇼핑객 중 한 명은 “${M.QUANT.quote}”라고 썼습니다.</li>
      </ul>
      <p><b>신제품</b>에 큰 자원을 투입하기 전에 기업은 조사로 세 가지를 검증합니다. 그림의 세 원입니다.</p>
      <ul>${M.DFV.map(d => `<li><b>${cap(d.k)}</b>: ${d.test}.</li>`).join('')}</ul>
      <p>출시할 만한 제품은 세 원이 모두 겹치는 곳에 있습니다. 고객이 좋아하지만 만드는 데 드는 비용이 고객이 낼 값보다 큰 기기는 바람직하고 실현 가능하지만 사업성이 없습니다.</p>
      <p><b>기존 제품</b>이 있는 기업도 조사합니다. 고객의 변하는 필요와 욕구를 따라가고, 혁신할 기회를 찾고, <b>시장 점유율</b>을 지키거나 키울 방법을 계획하기 위해서입니다.</p>`,
    cam: cam('dfv', { y: 0.6, el: 52, dist: 44 }), lit: 'overlap', look: {}, scene: 'dfv',
    fig: "세 원이 겹치는 곳",
  },
  {
    kicker: '2.3', title: "가설 검증하기", sub: "2차 조사와 1차 조사",
    body: `
      <p class="lede">기업은 <b>PESTEL</b> 요인을 포함해 고객, 경쟁자, 시장 환경에 대해 두 종류의 조사로 알아냅니다.</p>
      <p><b>2차 자료 조사</b>는 다른 사람이 이미 발표한 정보를 모읍니다. 정부, 상업, 학술 간행물과 데이터베이스입니다. 시장 규모(금액과 고객 수), 추세, 세분 시장, 고객 결정을 좌우하는 요인, 경쟁 기업에 대한 상세 정보까지 다룹니다. 대규모 1차 조사보다 저렴하므로 기업은 보통 여기서 시작해 제품의 잠재적 사업성을 판단합니다.</p>
      <p><b>1차 자료 조사</b>는 <b>사업 가설</b>, 즉 기업이 행동을 정하기 전에 검증하는 고객, 제품, 시장에 대한 가정을 시험하기 위해 새 데이터를 수집합니다. 방법은 필요한 데이터에 따라 정합니다.</p>
      <ul>
        <li><b>설문</b>: 한 집단의 견해를 반영하는 많은 정량 데이터.</li>
        <li><b>포커스 그룹</b>과 일대일 <b>인터뷰</b>: 몇 명의 적극적인 고객에게서 후속 질문과 함께 얻는 심층 정성 데이터.</li>
        <li><b>실험</b>과 <b>관찰</b>: 통제된 환경이나 자연스러운 환경에서 고객이 말하는 것이 아니라 하는 것.</li>
        <li><b>A/B 테스트</b>는 실험의 한 종류로, 실행 가능한 두 대안에 대한 실제 고객의 반응.</li>
      </ul>
      <p>가상의 온라인 상점은 무료 배송이 할인보다 더 잘 팔릴 것이라고 짐작하고, 방문자의 절반씩에게 결제 페이지의 각 버전을 보여 주었습니다.</p>
      ${abTable}
      <p>B 버전은 방문자의 ${pct(M.AB_RATE.B)}가 주문으로 이어졌고 A는 ${pct(M.AB_RATE.A)}였습니다. 증거가 가설을 뒷받침합니다.</p>`,
    cam: cam('research', { x: -1, y: 0.8, el: 30, dist: 68 }), lit: 'abbars', look: {}, scene: 'research',
    fig: "묻는 여섯 가지 방법",
  },
  {
    kicker: '2.3', title: "왜곡된 데이터", sub: "표본, 중립적인 질문, 조사의 한계",
    body: `
      <p class="lede">조사는 데이터가 기업이 신경 쓰는 사람들을 반영할 때만 도움이 됩니다. 두 가지가 데이터를 왜곡합니다.</p>
      <p><b>표본.</b> 표본은 연구 대상 집단과 같은 구성이면서 충분히 커야 합니다. 가상의 주스 가게가 있는 마을에는 단골이 ${M.POP_N}명 있습니다. 대학 카페에서 ${M.SAMPLE}명을 조사하면, 그림의 첫 번째 표본인데, 거의 학생만 나옵니다. ${M.SAMPLE}명의 공정한 표본은 각 집단을 비율대로 뽑습니다.</p>
      ${sampTable}
      <p><b>질문.</b> 중립적인 표현은 응답자를 어떤 답으로 몰아가지 않습니다. “${M.LEADING.bad}”는 “예”를 부르고, “${M.LEADING.good}”는 그렇지 않습니다.</p>
      <p><b>좋은 조사도 놓칠 수 있습니다.</b> ${M.NEWCOKE.year}년 Coca-Cola는 대규모 블라인드 시음에서 이긴 더 단 배합으로 자사 제품의 배합을 바꿨습니다. 많은 고객이 분노했습니다. 시음은 한 모금을 측정했을 뿐, 익숙한 브랜드에 대한 애착은 측정하지 못했기 때문입니다. 변경 후 석 달이 채 지나지 않은 ${M.NEWCOKE.year}년 7월, 원래 제품이 Coca-Cola Classic으로 돌아왔습니다.</p>
      <p>기업은 고객과 시장이 어떻게 반응할지 항상 예측할 수는 없습니다. 제한적이거나 불분명하거나 모순되는 데이터를 바탕으로 혁신하고 행동해야 하는 경우가 많으며, 계속 검증해야 합니다.</p>`,
    cam: cam('bias', { x: -2.4, y: 0.8, el: 36, dist: 76 }), lit: 'sample', look: {}, scene: 'bias',
    fig: "마을을 닮은 표본",
  },
  {
    kicker: '2.3', title: "데이터 시각화", sub: "요점에 맞는 그래프",
    body: `
      <p class="lede">그래프는 이해관계자가 조사 데이터의 패턴, 추세, 통찰을 보고 증거에 기반한 결정을 내리도록 돕습니다. 기업은 자기 요점을 가장 잘 보여 주는 그래프를 고릅니다.</p>
      <p>그림은 가상의 주스 시장 하나를 네 가지 방식으로 보여 줍니다.</p>
      <ul>${M.VIZ.map(v => `<li><b>${cap(v.k)}</b>: ${v.shows}. 여기서는 ${v.what}.</li>`).join('')}</ul>
      <p>각각이 무엇을 보여 줄 수 있는지 읽어 봅시다. 막대 그래프는 Citrus Co.가 작년에 가장 많은 매출 ${usd(M.RIVALS[0][1] * 1000)}을 올렸다고 말합니다. 누적 막대는 우리의 총판매가 ${usd(M.LINE_TOT[0] * 1000)}에서 ${usd(M.LINE_TOT.at(-1) * 1000)}으로 늘었고, 스무디가 ${usd(M.LINES[1][1][0] * 1000)}에서 ${usd(M.LINES[1][1].at(-1) * 1000)}으로 가장 빨리 성장했다고 말합니다. 선 그래프는 고객이 해마다 ${M.CUSTOMERS[0].toLocaleString('en-US')}명에서 ${M.CUSTOMERS.at(-1).toLocaleString('en-US')}명으로 늘었음을 보여 줍니다. 원 그래프는 우리의 시장 점유율을 보여 줍니다. ${usd(M.RIVAL_TOT * 1000)} 중 ${usd(M.RIVALS[1][1] * 1000)}, 즉 ${pct(M.SHARE[1][1])}입니다.</p>
      <p>원 그래프는 시간에 따른 변화를 보여 줄 수 없고, 선 그래프는 한 해의 네 기업을 비교하기에 좋지 않습니다.</p>`,
    cam: cam('viz', { x: -1.8, y: -1.8, el: 4, dist: 74 }), lit: 'stacked', look: {}, scene: 'viz',
    fig: "하나의 시장, 네 가지 그래프",
  },
  {
    kicker: '2.4', title: "제품 개발", sub: "아이디어에서 출시까지 여섯 단계",
    body: `
      <p class="lede"><b>제품 개발</b>은 조사와 반복을 통해 제품을 만들거나 개선하는 일로, 보통 여섯 단계를 거치며 그림의 받침대가 그 단계입니다.</p>
      <ol>
        <li><b>아이디어 발상(Ideation)</b>: 시장조사, 기술 연구개발(R&D), 브레인스토밍으로 새롭거나 개선된 제품의 아이디어를 만듭니다.</li>
        <li><b>검증(Validation)</b>: 잠재 고객과 함께 아이디어를 시험합니다. 흔히 <b>최소 기능 제품(MVP)</b>을 쓰는데, 제품이 <b>제품-시장 적합성</b>, 즉 수익을 낼 만큼 큰 고객 수요에 이를 수 있는지 알아보려고 만든 기본 버전입니다.</li>
        <li><b>디자인(Design)</b>: 재료를 조달하고, <b>프로토타입</b>을 만들고, 생산과 배송 비용을 추정하고, 핵심 특징을 정합니다. 기능(작동 방식), 사용자 경험, 크기, 색상, 품질입니다. 프로토타입에 대한 피드백은 누가 살 가능성이 큰지, 특징에 어떻게 반응하는지 보여 줍니다.</li>
        <li><b>메시지 설정(Messaging)</b>: 전체 마케팅 전략. <b>가치 제안</b>은 조사에 근거하여 제품이 누구를 위한 것인지, 어떤 문제나 필요를 다루는지, 대안보다 어떻게 나은지를 말합니다. <b>제품 포지셔닝</b>은 경쟁 제품에 비해 고객이 제품을 어떻게 보는지를 형성합니다.</li>
        <li><b>생산(Production)</b>: 디자인 피드백을 반영해 제품을 만들고, 생산 공정과 공급망을 정하고, 산출량을 수요에 맞춥니다.</li>
        <li><b>출시(Launch)</b>: 주문을 받고, 최종 제품을 유통하고, 표적 세분 시장에 마케팅합니다.</li>
      </ol>`,
    cam: cam('dev', { x: 0.8, y: 1, el: 30, dist: 66 }), lit: 'mvp', look: {}, scene: 'dev',
    fig: "여섯 단계",
  },
  {
    kicker: '2.4', title: "브랜드와 제품 수명 주기", sub: "정체성, 일반 제품, 단계별 마케팅",
    body: `
      <p class="lede"><b>브랜딩</b>은 기업이나 제품의 정체성인 <b>브랜드</b>를 만드는 일로, 경쟁자와 차별화하고 인지도를 높이며 충성도를 쌓습니다.</p>
      <p>브랜드 정체성은 기업의 비전이나 제품의 가치 제안에서 나옵니다. 속도를 약속하는 배달 서비스는 움직임을 떠올리게 하는 이름과 로고를 고를 수 있습니다. 정체성은 이름, 아이디어, 용어, 상징, 디자인으로 전달되며 흔히 <b>상표</b>로 보호됩니다. 일부 고객은 브랜드보다 돈을 아끼는 데 더 신경 쓰므로 기업은 <b>일반(제네릭)</b> 제품도 팝니다. 그림의 진열대에서는 브랜드 제품 ${usd(M.BRAND.brand)}에 맞서 ${usd(M.BRAND.generic)}입니다.</p>
      <p><b>제품 수명 주기</b>는 고객 수요가 변함에 따라 제품이 개발을 마치고 시장에 나오는 도입기부터 쇠퇴기까지 거치는 과정을 따라갑니다. 각 단계에서 마케팅은 경쟁자에 맞서고 시장 점유율을 지키거나 키우도록 바뀝니다.</p>
      ${tbl(['stage', 'sales', "마케팅 초점"], M.PHASES.map(p => [`<b>${p.k}</b>`, p.sales, p.focus]))}
      <p>성장기에는 판매가 점점 빠르게 늘고 생산이 늘며 경쟁자가 들어옵니다. 성숙기에는 시장이 포화되어 기업이 점유율을 지킵니다. 쇠퇴기에는 고객이 경쟁 제품이나 새로운 대체재로 옮겨 갑니다.</p>`,
    cam: cam('plc', { x: -0.3, y: 0.6, el: 6, dist: 82 }), lit: 'cycle', look: {}, scene: 'plc',
    fig: "오르고, 정체하고, 쇠퇴한다",
  },
  {
    kicker: '2.5', title: "가격 전략", sub: "비용, 가치, 경쟁자, 침투",
    body: `
      <p class="lede"><b>가격 전략</b>은 얼마를 받을지 정합니다. 적절한 가격은 기업의 사업성에 결정적입니다. 고객을 끌어들여 붙잡고 매출과 이익을 만들기 때문입니다.</p>
      <p>모든 전략은 제품을 생산하고 유통하는 <b>단위당 원가</b>에서 출발합니다. 낮은 가격은 시장 점유율을 얻을 수 있지만, 가격이 단위당 원가와 같거나 낮으면 수익이 나지 않습니다. 가상의 물병은 단위당 ${usd(M.UNIT)}이 듭니다.</p>
      ${stratTable}
      <ul>
        <li><b>원가 기반 가격 책정</b>은 고객이 느끼는 가치나 경쟁자의 가격을 따지지 않고, 원하는 단위당 이익(가격에서 단위당 원가를 뺀 값)을 얻도록 가격을 정합니다. 건설 도급업자처럼 설명할 수 있는 분명한 단위당 원가가 있는 기업에 맞습니다.</li>
        <li><b>경쟁 기반 가격 책정</b>은 경쟁자의 가격에 맞춰 가격을 정합니다(가격 맞추기). 제품이 충분히 차별화되었다고 생각하는 기업은 프리미엄을 받을 수 있고, 그렇지 않은 기업은 단위당 이익을 희생하며 점유율을 얻으려고 경쟁자와 같거나 낮게 정할 수 있습니다.</li>
        <li><b>가치 기반 가격 책정</b>은 고객이 제품의 가치를 얼마로 보는지에 따라 가격을 정합니다. 크게 차별화되었거나 독특한 가치가 있는 제품이 가장 많이 씁니다.</li>
        <li><b>침투 가격 책정</b>은 나중에 올릴 계획으로(여기서는 ${usd(M.PEN.later)}으로) 단위당 원가보다 낮을 수도 있는 낮은 가격을 매겨, 가격에 민감한 고객을 경쟁자에게서 끌어와 시장 점유율을 빠르게 키웁니다.</li>
      </ul>`,
    cam: cam('price', { x: 1, y: 0.6, el: 4, dist: 52 }), lit: 'pricebar', look: {}, scene: 'price',
    fig: "네 가지 가격, 하나의 원가",
  },
  {
    kicker: '2.5', title: "가격 결정력과 법", sub: "반응하는 고객과 불법인 것",
    body: `
      <p class="lede"><b>가격 결정력</b>은 시장 점유율을 잃을 위험 없이 가격을 올릴 수 있는 능력입니다.</p>
      <p>경쟁이 매우 치열하고 차별화가 거의 없는 시장의 기업은 가격 결정력이 거의 없어 가격을 최대한 낮게 유지해야 할 수 있습니다. 경쟁이 덜하거나 크게 차별화된 제품이 있는 시장의 기업은 더 많이 가지며 더 수익성 있게 가격을 정할 수 있습니다.</p>
      <p>가격 결정력은 고객이 가격에 얼마나 강하게 반응하는지에도 달려 있으며, 이는 <b>수요의 가격탄력성</b>으로 측정합니다. 수요가 탄력적(반응이 큼)이면 고객이 훨씬 적게 사므로 가격 인상이 매출을 줄일 수 있고, 가격 인하는 더 많이 팔 수 있어도 낮아진 가격을 메우기에는 모자랄 수 있습니다. 수요가 비탄력적(반응이 작음)이면 기업은 더 안전하게 가격을 올릴 수 있습니다. 두 가상의 판매자가 같은 가격을 10% 올립니다.</p>
      ${powTable}
      <p>매출은 가격 × 수량이며 그림의 직사각형입니다. 반응이 큰 고객을 가진 판매자는 ${usd(M.REV.before - M.REV.elastic)}을 잃고, 다른 쪽은 ${usd(M.REV.inelastic - M.REV.before)}을 얻습니다. (시험에서는 탄력성을 계산하라고 하지 않습니다.)</p>
      <p><b>법은 가격 결정력을 제한합니다.</b></p>
      <ul>${M.LAWS.map(l => `<li><b>${cap(l.k)}</b>, ${l.what}은(는) ${l.when}.</li>`).join('')}</ul>`,
    cam: cam('power', { y: 0.6, el: 4, dist: 62 }), lit: 'revel', look: {}, scene: 'power',
    fig: "같은 인상, 두 가지 답",
  },
  {
    kicker: '2.6', title: "유통과 경로", sub: "직접과 간접, 고르는 방법",
    body: `
      <p class="lede"><b>유통(place)</b>은 고객이 제품을 어디서 어떻게 얻는지입니다. 소매점, 자사 매장, 회원제 클럽, 온라인이 있습니다.</p>
      <p>유통은 기업의 <b>마케팅 경로</b>(또는 유통 경로)로 정해집니다. 이는 공급망의 마지막 단계로, 완성된 제품을 최종 고객에게 전달하는 데 필요한 모든 사람과 기업입니다. 소비재는 웹사이트와 소매점 같은 <b>기업 대 소비자(B2C)</b> 경로를, 기업용 제품은 산업용 유통업체 같은 <b>기업 대 기업(B2B)</b> 경로를 거칩니다. 처방약이나 건강, 안전 위험이 있는 제품 등 일부 제품은 법에 따라 특정 경로를 거쳐야 합니다.</p>
      <p><b>직접 경로</b>는 중간상 없이 기업과 고객을 잇습니다. <b>간접 경로</b>는 <b>도매업자</b>와 <b>소매업자</b> 같은 중간상을 거치며, 각각 싸게 사서 더 비싸게 팝니다. 가상의 배낭 제조사는 ${usd(M.CHAIN.at(-1)[1])}짜리 배낭을 ${usd(M.MAKE)}에 만듭니다.</p>
      ${chanTable}
      <p>기업은 각 경로의 비용과 잠재 이익, 그 경로가 주는 고객 경험, 표적 고객에게 닿는지를 비교해 고릅니다. 직접 경로는 가격과 고객 경험을 통제할 수 있지만 구축 비용이 더 들고, 닿는 사람이 적고, 영업과 유통 전문성이 필요할 수 있습니다. 간접 경로는 파트너의 전문성과 네트워크를 빌려 비용을 줄이고 더 많은 고객에게 닿지만, 유통업체와 진열 공간을 이미 경쟁자가 지배하고 있을 수 있습니다.</p>`,
    cam: cam('place', { y: 0.8, el: 32, dist: 66 }), lit: 'indirect', look: {}, scene: 'place',
    fig: "고객에게 가는 두 길",
  },
  {
    kicker: '2.7', title: "판촉", sub: "판촉 믹스와 디지털 마케팅",
    body: `
      <p class="lede"><b>마케팅 캠페인</b>은 <b>판촉 믹스</b>의 다섯 가지 도구 중 일부 또는 전부를 써서 제품을 홍보하는 조율된 노력입니다. 각 도구는 제품을 차별화하고, 브랜드 충성도를 쌓고, 판매와 매출을 올리는 메시지를 전달합니다.</p>
      ${tbl(['tool', "예를 들면", "선택하는 이유"], M.TOOLS.map(t => [`<b>${t.k}</b>`, t.eg, t.when]))}
      <p>도구는 고객이 결정하는 방식을 따릅니다. 결과가 큰 구매에는 자세하고 개인적인 상호작용이 필요할 수 있습니다. <b>판매 설득</b>은 제품의 가치 제안을 짧게 발표하는 것입니다. 일상적인 구매는 대중 매체 광고나 전단만으로 할 수 있습니다.</p>
      <p><b>디지털 마케팅</b>은 인터넷과 디지털 도구(${list(M.DIGITAL)})로 고객과 연결하고 서비스합니다. 21세기 초 기업은 마케팅 예산을 신문, 잡지, 라디오, TV 광고에서 디지털 도구 쪽으로 옮겼습니다. 더 높은 개인화와 더 낮은 비용으로 전 세계 청중이나 표적 세분 시장에 닿습니다.</p>
      <p>또한 <b>빅데이터</b>, 즉 고객이 어떻게 반응하고 무엇이 구매 가능성을 높이는지도 수집합니다. 가상의 이메일을 ${M.EMAIL.sent.toLocaleString('en-US')}명의 고객에게 보내면 열람 ${M.EMAIL.opened.toLocaleString('en-US')}건, 클릭 ${M.EMAIL.clicked}건, 주문 ${M.EMAIL.bought}건이 보고됩니다. 인적 판매는 이를 작은 규모로 가능하게 했지만, TV 광고나 옥외 광고판은 결코 그럴 수 없었습니다.</p>`,
    cam: cam('promo', { y: 1, el: 32, dist: 66 }), lit: 'tools', look: {}, scene: 'promo',
    fig: "고객에게 닿는 다섯 가지 방법",
  },
];

// ---------- breakdowns: one per assembly ----------
const dat = s => M.dataNow(M.clk(s));
export const PLATES = {
  target: { text: "표적 고객: 마케팅 믹스 전체가 겨냥하는 구매자.", facts: () => [['decisions', M.MIX.map(m => m.k).join(', ')]] },
  mix: { text: "4P, 각각 표적 고객을 염두에 두고 내리는 결정의 묶음.", facts: s => { const m = M.MIX[M.mixNow(M.clk(s)).k]; return [['now', m.k], ['decides', m.what], ['topic', m.topic]]; } },
  customers: { text: "고객, 각각 인구통계적, 심리적 특성의 기록.", facts: () => [['demographic', M.DEMO.join(', ')], ['psychographic', M.PSYCHO.join(', ')]] },
  sources: { text: "고객 데이터가 나오는 곳: 디지털 도구, 전통적 조사, 데이터를 파는 다른 기업.", facts: s => [['now', dat(s).src.k], ['kind', dat(s).src.kind]] },
  store: { text: "기업의 고객 데이터 저장소. 보호되면 마케팅을 이끌고, 보호되지 않으면 유출로 새어 나갈 수 있습니다.", facts: s => [['state', dat(s).leak > 0.05 ? "유출됨: 기록이 새어 나감" : 'collecting']] },
  leak: { text: "데이터 유출: 보호되지 않은 저장소에서 빼내진 기록, 사기와 신원 도용에 노출.", facts: () => [["위험에 노출", M.SENSITIVE.join(', ')]] },
  shoppers: { text: `자전거 가게가 조사한 쇼핑객 ${M.SEG_N}명을 나이(인구통계적)와 자전거를 타는 이유(심리적)로 분류.`, facts: () => M.SEGS.map(x => [`${M.SEG_AGE[x.age]}, ${M.SEG_RIDE[x.ride]}`, `${x.n}`]) },
  targetseg: { text: "표적 세분 시장: 출퇴근용 자물쇠와 타이어를 살 가능성이 가장 큰 쇼핑객.", facts: () => [['segment', `${M.SEG_AGE[0]}, ${M.SEG_RIDE[0]}`], ['size', `${M.SEGS[M.TARGET].n} of ${M.SEG_N}`]] },
  profile: { text: "고객 프로필: 표적 세분 시장을 대표하는 가상의 표본 고객.", facts: () => [['name', `${M.PROFILE.name}, ${M.PROFILE.age}`], ...M.PROFILE.lines.map((l, i) => [i ? '' : 'notes', l])] },
  costs: { text: "한 해의 고객 확보 비용: 광고, 마케팅, 영업.", facts: () => [['advertising', usd(M.ACQ.ads)], ['marketing', usd(M.ACQ.marketing)], ['sales', usd(M.ACQ.sales)], ['total', usd(M.ACQ_COST)]] },
  cacline: { text: "고객 확보 비용: 총 확보 비용 ÷ 확보한 고객 수.", facts: () => [['CAC', `${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers} = ${usd(M.CAC)}`], ["소개 반영", `${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers + M.ACQ.referred} = ${usd(M.CAC_REF)}`]] },
  loyal: { text: `충성 고객의 해마다 지출: ${M.LTV.loyal}년 동안 연 ${usd(M.YEAR_SPEND)}.`, facts: s => { const t = M.ltvT(M.clk(s)); return [['year', t.toFixed(1)], ["지금까지 지출", usd(Math.round(M.spendAt(t, M.LTV.loyal)))], ["생애 가치", usd(M.LTV_LOYAL)]]; } },
  once: { text: "첫해가 지나면 떠나는 일회성 고객.", facts: () => [["생애 가치", usd(M.LTV_ONCE)]] },
  buyer: { text: "소비자의 결정: 큰 구매는 체계적으로, 작은 구매는 습관으로.", facts: s => { const d = M.decideNow(M.clk(s)); return [['now', d.half ? "커피: 습관적" : "집: 합리적"]]; } },
  rational: { text: "합리적 과정: 체계적이고 필요에 더 잘 맞지만 시간이 많이 듭니다.", facts: () => M.RATIONAL.map((r, i) => [`${i + 1}`, r]) },
  habit: { text: "습관적 구매: 한 단계, 탐색 없음.", facts: () => [['e.g.', "출근길의 커피"]] },
  influences: { text: "소비자가 무엇을 살지 좌우하는 네 종류의 요인.", facts: s => { const f = M.INFLUENCES[M.decideNow(M.clk(s)).inf.k]; return [['now', f.k], ["예를 들어", f.eg], ['shape', f.how]]; } },
  buys: { text: "각 구매: 주차(시기), 얼마나 자주(빈도), 크기(수량).", facts: s => { const w = M.weekAt(M.clk(s)); return [['week', `${Math.min(M.WEEKS, Math.max(1, Math.round(w)))}`], ['buying', M.ROWS[M.stretch(w)]]]; } },
  events: { text: "두 가지 외부 변화: 새 기술, 그다음 새 법.", facts: () => M.EVENTS.map(e => [e[2], e[1]]) },
  principles: { text: "치알디니의 일곱 가지 영향력 원칙.", facts: s => { const p = M.CIALDINI[M.cialNow(M.clk(s)).k]; return [['principle', p.k], ['people', p.rule], ['tactic', p.tactic]]; } },
  shopper: { text: "전술이 겨냥하는 소비자.", facts: () => [] },
  circles: { text: "신제품의 세 가지 검증.", facts: () => M.DFV.map(d => [d.k, d.test]) },
  overlap: { text: "출시할 만한 제품: 바람직하고, 실현 가능하고, 사업성이 동시에 있음.", facts: () => [] },
  secondary: { text: "2차 자료: 정부, 상업, 학술 간행물과 데이터베이스.", facts: () => [['gives', "시장 규모, 추세, 세분 시장, 경쟁자"], ['cost', "1차 조사보다 저렴"]] },
  methods: { text: "1차 조사 방법을 그 데이터에 따라 배치: 의견 또는 행동, 소수를 깊이 또는 다수를.", facts: s => { const m = M.METHODS[M.methNow(M.clk(s)).k]; return [['method', m.k], ['gives', m.data]]; } },
  hyp: { text: "가설: 무료 배송(B)이 할인(A)보다 더 잘 팔린다.", facts: () => [["검증 방법", "A/B 테스트"]] },
  abbars: { text: "A/B 테스트: 각 버전을 방문자의 절반에게 보여 줌.", facts: () => [['A', `${M.AB.visitors}의 ${M.AB.A} = ${pct(M.AB_RATE.A)}`], ['B', `${M.AB.visitors}의 ${M.AB.B} = ${pct(M.AB_RATE.B)}`]] },
  town: { text: `마을의 단골 ${M.POP_N}명: ${M.POP.map(p => `${p.n} ${p.k}`).join(', ')}.`, facts: () => M.POP.map(p => [p.k, pct(p.n / M.POP_N, 0)]) },
  sample: { text: "10명의 표본: 먼저 한 카페에서(왜곡), 그다음 비율대로(공정).", facts: s => { const h = M.sampNow(M.clk(s)).half, v = h ? M.FAIR : M.SKEWED; return [['sample', h ? 'fair' : 'café'], ...M.POP.map((p, i) => [p.k, `${v[i]}`])]; } },
  bar: { text: M.VIZ[0].what, facts: () => M.RIVALS.map(([k, v]) => [k, usd(v * 1000)]) },
  stacked: { text: M.VIZ[1].what, facts: () => M.YEARS.map((y, i) => [`${y}`, `${M.LINES.map(([k, v]) => `${k} ${v[i]}`).join(', ')}: ${M.LINE_TOT[i]}천`]) },
  line: { text: M.VIZ[2].what, facts: () => M.YEARS.map((y, i) => [`${y}`, M.CUSTOMERS[i].toLocaleString('en-US')]) },
  pie: { text: M.VIZ[3].what, facts: () => M.SHARE.map(([k, v]) => [k, pct(v)]) },
  stages: { text: "제품 개발의 여섯 가지 전형적인 단계.", facts: s => { const t = M.STAGES[M.devNow(M.clk(s)).k]; return [['stage', t.k], ['focus', t.focus]]; } },
  mvp: { text: "형태를 갖춰 가는 제품: 검증 단계의 MVP, 디자인 단계의 프로토타입, 생산 단계의 완성품.", facts: s => [['stage', M.STAGES[M.devNow(M.clk(s)).k].k]] },
  cycle: { text: "제품 수명 주기에 걸친 판매(가상, 연 천 개 단위).", facts: s => { const t = M.plcT(M.clk(s)), p = M.phaseAt(t); return [['year', t.toFixed(1)], ['sales', `${Math.round(M.sales(t))} thousand`], ['stage', p.k], ['focus', p.focus]]; } },
  brand: { text: "브랜드: 제품을 차별화하고 충성도를 쌓는 이름과 상징.", facts: () => [['price', usd(M.BRAND.brand)]] },
  generic: { text: "일반 제품: 브랜드가 없는 같은 종류의 제품, 절약을 우선하는 고객을 위한 것.", facts: () => [['price', usd(M.BRAND.generic)], ['saves', usd(M.SAVE)]] },
  unitcost: { text: "물병 한 개를 생산하고 유통하는 단위당 원가. 이 가격 이하로는 이익이 없습니다.", facts: () => [["단위당 원가", usd(M.UNIT)]] },
  pricebar: { text: "각 전략이 정하는 가격. 원가선 위의 붉은 부분은 단위당 이익, 아래는 손실입니다.", facts: s => { const t = M.STRATS[M.priceNow(M.clk(s)).k]; return [['strategy', t.k], ["확정된 시기", t.why], ['price', usd(t.price)], ["단위당 이익", usd(t.price - M.UNIT)]]; } },
  revel: { text: "고객이 반응적(탄력적)일 때 10% 인상 전(회색)과 후의 매출.", facts: () => [['before', usd(M.REV.before)], ['after', usd(M.REV.elastic)]] },
  revin: { text: "고객이 덜 반응적(비탄력적)일 때의 같은 인상.", facts: () => [['before', usd(M.REV.before)], ['after', usd(M.REV.inelastic)]] },
  maker: { text: `제조사: 배낭 한 개를 만드는 데 ${usd(M.MAKE)}.`, facts: () => [["직접 판매 이익", usd(M.DIRECT_PROFIT)], ["간접 판매 이익", usd(M.INDIRECT_PROFIT)]] },
  direct: { text: "직접 경로: 제조사의 자사 웹사이트에서 고객에게 곧장.", facts: () => [['price', usd(M.DIRECT.price)], ["경로 비용", `단위당 ${usd(M.DIRECT.cost)}`], ['units', M.DIRECT.units.toLocaleString('en-US')]] },
  indirect: { text: "간접 경로: 제조사와 고객 사이에 도매업자와 소매업자.", facts: () => M.CHAIN.map(([k, p]) => [`${k}에 판매`, usd(p)]) },
  buyers: { text: "최종 고객.", facts: () => [] },
  launchbuyers: { text: "표적 세분 시장, 출시된 제품의 첫 고객.", facts: () => [] },
  biz: { text: "캠페인을 운영하는 기업.", facts: () => [] },
  tools: { text: "판촉 믹스의 다섯 가지 도구.", facts: s => { const t = M.TOOLS[M.toolNow(M.clk(s)).k]; return [['tool', t.k], ['e.g.', t.eg], ['for', t.when]]; } },
  audience: { text: "잠재 고객.", facts: () => [["보낸 이메일", M.EMAIL.sent.toLocaleString('en-US')], ['opened', M.EMAIL.opened.toLocaleString('en-US')], ['clicked', `${M.EMAIL.clicked}`], ['bought', `${M.EMAIL.bought}`]] },
};
