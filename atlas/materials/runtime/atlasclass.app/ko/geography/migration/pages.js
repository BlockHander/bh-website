// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => Math.round(x).toLocaleString('en-US'), f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = (X, dx = 0) => ({ target: [X + dx, 0, 1.4], az: 0, el: 52, dist: 88 });
const nm = M.nm, C = M.COMP, val = M.val, at = M.at;
const dbl = c => M.RNI[c] > 0 ? `${Math.round(M.double70(M.RNI[c]))} years` : "두 배가 되지 않음";
const D = Object.fromEntries(M.DENSITY.map(d => [d.key, d.v]));
const TOWN_OVER = M.TOWN.services.map(s => [s.name, M.overAt(s.cap)]);
const UAE = C['United Arab Emirates'];

export const PAGES = [
  {
    kicker: "2장", title: "인구와 이주", sub: "사람들이 어디에 살고, 어떻게 늘어나고, 왜 이동하는가",
    body: `
      <p class="lede">${M.WORLD.year}년에 지구에는 약 ${M.WORLD.pop}십억 명이 살았습니다(유엔). 이들은 매우 고르지 않게 흩어져 있습니다. 셋 중 하나는 인도와 중국, 단 두 나라에 살고, 광활한 사막, 얼음, 숲에는 거의 아무도 살지 않습니다. 그리고 약 ${M.WORLD.migrants}백만 명, 곧 인류의 ${M.WORLD.migShare}%는 자기가 태어난 나라가 아닌 곳에 삽니다(UN DESA, ${M.WORLD.migYear}).</p>
      <p>이 단원은 세 가지를 묻습니다. <b>사람들은 어디에 살고, 왜 거기에 살까요?</b> 자연적 요인과 인문적 요인이 분포를 설명하며, 밀도를 재는 방법에 따라 서로 다른 압박이 드러납니다. <b>인구는 어떻게 변할까요?</b> 출생, 사망, 이주가 인구의 규모와 연령·성별 구조를 바꿉니다. 인구 변천 같은 모형은 장기적인 양상을 설명하고, 정부는 이를 조절하려 합니다. <b>사람들은 왜, 어떤 영향을 남기며 이동할까요?</b> 배출 요인과 흡인 요인, 강제 이주와 자발적 이주, 그리고 이주가 오가게 하는 송금, 노동, 사상을 다룹니다.</p>
      <p>그림은 기복으로 나타낸 세계입니다. 각 나라의 타일은 인구 밀도(로그 눈금)만큼 솟아오르고, ${blue('blue')}. 인도와 중국은 ${red('red')}. 이주민은 세계에서 가장 큰 이주 통로인 멕시코에서 미국으로 이어지는 ${red('red')} 호를 따라 걷습니다. 멕시코에서 태어난 거의 ${M.CORRIDOR.n}백만 명이 미국에 살고 있습니다(IOM).</p>
      <table class="data">
        <tr><th>주제</th><th></th></tr>
        <tr><td>2.1</td><td>인구 분포</td></tr>
        <tr><td>2.2</td><td>인구 분포의 결과</td></tr>
        <tr><td>2.3</td><td>인구 구성</td></tr>
        <tr><td>2.4</td><td>인구 동태</td></tr>
        <tr><td>2.5</td><td>인구 변천 모형</td></tr>
        <tr><td>2.6</td><td>맬서스 이론</td></tr>
        <tr><td>2.7</td><td>인구 정책</td></tr>
        <tr><td>2.8</td><td>여성과 인구 변화</td></tr>
        <tr><td>2.9</td><td>인구 고령화</td></tr>
        <tr><td>2.10</td><td>이주의 원인</td></tr>
        <tr><td>2.11</td><td>강제 이주와 자발적 이주</td></tr>
        <tr><td>2.12</td><td>이주의 영향</td></tr>
      </table>
      <p>2단원은 AP 시험의 약 12–17%입니다.</p>`,
    cam: { target: [ST.cover + 0.5, 0, 1.4], az: 0, el: 50, dist: 88 }, lit: 'giants', look: {}, scene: 'cover',
    fig: "기복으로 나타낸 세계의 인구",
  },
  {
    kicker: '2.1', title: "인구 분포", sub: "사람들이 사는 곳, 그리고 혼잡을 재는 세 가지 방법",
    body: `
      <p class="lede">사람들은 땅, 물, 기후가 먹여 살릴 수 있는 곳과 역사, 일자리, 정부가 끌어들인 곳에 모입니다. 어떤 밀도를 재느냐에 따라 같은 나라도 텅 비어 보이거나 붐비어 보일 수 있습니다.</p>
      <p><b>자연적 요인.</b> 기후(너무 춥거나, 너무 건조하거나, 너무 습함), 지형(높은 산, 가파른 비탈), 물이 수천 년 동안 어디에서 농사를 지을 수 있었는지를 결정했습니다. 대부분의 사람은 중위도의 낮고 비옥한 평야와 큰 강 유역, 그리고 해안 근처에 삽니다. 중국 동부, 갠지스 평원, 자바, 유럽, 나일강이 그 예입니다. 사막, 극지방, 높은 산, 울창한 열대림에는 사람이 드물게 삽니다.</p>
      <p><b>인문적 요인.</b> 경제적(일자리, 항구, 산업), 정치적(수도, 국경, 정부의 이주 정책), 역사적(오래된 농업 중심지, 식민지 항구 도시) 힘이 사람들을 더욱 한곳에 모읍니다. 오늘날 세계 인구의 절반 넘게 도시에서 삽니다.</p>
      <p><b>세 가지 밀도.</b> <b>산술적 밀도</b>는 전체 토지 면적 단위당 인구입니다. 방글라데시는 km²당 ${n(M.DENS.Bangladesh)}명, 캐나다는 ${n(M.DENS.Canada)}명입니다(${M.YEAR}, 유엔). 계산하기 쉽지만 사람들이 실제로 어디에 있는지는 감춥니다. <b>생리적 밀도</b>는 <i>경작 가능</i> 토지 단위당 인구입니다. 값이 높으면 식량을 기를 수 있는 땅에 큰 압박이 있다는 뜻입니다. <b>농업 밀도</b>는 경작 가능 토지 단위당 <i>농민</i> 수입니다. 값이 높으면 대개 농장이 작고 기계가 적다는 뜻이어서 덜 발전한 경제를 시사하며, 부유한 나라는 넓은 땅에 농민이 적습니다.</p>
      <table class="data">
        <tr><th>이집트, ${M.YEAR}</th><th>km²당</th><th>기준</th></tr>
        ${M.DENSITY.map(d => `<tr><td>${d.name.toLowerCase()}</td><td>${n(d.v)}</td><td>${d.of}</td></tr>`).join('')}
      </table>
      <p>(UN WPP, FAO, ILO. 이집트의 땅은 약 ${n(Math.round(M.EGYPT.land / 1000) * 1000)} km²이며 그중 ${M.EGYPT.arable.toFixed(1)}%가 경작 가능하고, 약 ${f1(M.EGYPT.farmers / 1e6)}백만 명이 농업에 종사합니다.)</p>
      <p>이집트의 산술적 밀도는 그리 높아 보이지 않습니다. 하지만 ${f1(M.EGYPT.pop / 1e6)}백만 명 거의 모두가 나일 계곡과 삼각주의 띠 모양 땅에 살며, 일반적인 추정으로는 약 ${M.NILE_SHARE}%가 그렇습니다. 그래서 생리적 밀도는 산술적 밀도의 ${Math.round(D.phys / D.arith)}배입니다. 생리적 밀도가 높은 곳에서는 식량을 수입하거나 같은 밭을 더 집약적으로 경작할 수 있습니다.</p>
      <p>그림: 계곡과 삼각주가 ${red('red')}으로 표시되고 그 위에 사람들이 서 있는 이집트의 타일, 그리고 하나의 눈금 위에 막대로 나타낸 세 밀도, 곧 산술적(종이색), 농업(${blue('blue')}), 생리적(${red('red')}) 밀도입니다.</p>`,
    cam: { target: [ST.dist - 0.4, 1.4, 0.6], az: 0, el: 30, dist: 48 }, lit: 'phys', look: {}, scene: 'dist',
    fig: "이집트의 세 가지 밀도",
  },
  {
    kicker: '2.2', title: "인구 분포의 결과", sub: "수용력과 서비스에 가해지는 부담",
    body: `
      <p class="lede">사람들이 어디에 얼마나 있는지가 정치, 경제, 사회생활을 빚어냅니다. 어떤 곳이든 기술과 부의 수준이 정해져 있으면 땅, 물, 서비스에 부담이 생기기 전까지 수용할 수 있는 사람의 수에 한계가 있습니다.</p>
      <p><b>수용력</b>은 지역을 훼손하지 않고 부양할 수 있는 사람의 수입니다. 이것은 고정된 값이 아닙니다. 관개, 비료, 무역, 새로운 기반 시설은 수용력을 높이고, 토양 침식, 가뭄, 줄어드는 대수층은 수용력을 낮춥니다. 인구가 수용력을 넘으면 단순히 숫자가 큰 것이 아니라 자원에 비해 <b>과잉 인구</b>인 것입니다. 사헬의 목축민은 km²당 몇 명만으로도 수용력을 넘을 수 있지만, km²당 수백 명인 네덜란드는 필요한 것을 무역으로 얻기 때문에 그렇지 않습니다.</p>
      <p><b>정치.</b> 인구에 따라 선출하는 의회에서는 인구 밀집 지역이 더 많은 의석을 얻고, 인구가 드문 국경 지대는 다스리고 지키기 어려워 일부 국가는 그곳으로 사람들을 옮깁니다(인도네시아의 이주 계획은 붐비는 자바에서 바깥 섬들로 수백만 명을 옮겼습니다). <b>경제.</b> 밀집한 곳은 노동자와 시장을 제공하고, 드문 곳은 투자를 끌어들이기 어렵습니다. <b>사회.</b> 라고스나 다카처럼 빠르게 성장하는 도시는 주택, 학교, 진료소, 교통, 상수도를 충분히 빨리 짓지 못하고, 비공식 거주지가 그 틈을 메웁니다. 비어 가는 곳에서는 반대입니다. 아이가 적은 일본의 마을은 학교를 닫고, 진료소와 상점이 뒤따릅니다.</p>
      <p>그림은 ${M.TOWN.p0}천 명에서 해마다 ${100 * M.TOWN.r}%씩 성장하는 모형 도시(가상)입니다. 각 서비스에는 고정된 수용량(${blue('blue')})이 있고, 수요가 하나씩 이를 넘어섭니다.</p>
      <table class="data">
        <tr><th>서비스</th><th>수용 가능 규모</th><th>가득 차는 시점</th></tr>
        ${M.TOWN.services.map((s, i) => `<tr><td>${s.name.toLowerCase()}</td><td>${s.cap}천</td><td>${f1(TOWN_OVER[i][1])}년 후</td></tr>`).join('')}
      </table>
      <p>해마다 ${100 * M.TOWN.r}%씩 늘면 도시는 약 ${Math.round(M.double70(100 * M.TOWN.r))}년마다 두 배가 되므로, 오늘에 맞춰 지은 서비스는 함께 늘어나지 않으면 한 세대 안에 가득 찹니다. 각 계기판의 ${red('red')}은 그 수용량으로 감당하지 못하는 수요로, 붐비는 교실, 대기자 명단, 물 배급이 그 모습입니다.</p>`,
    cam: { target: [ST.cap - 1.0, 2.0, 1.0], az: 0, el: 16, dist: 54 }, lit: 'townpop', look: {}, scene: 'cap',
    fig: "도시가 서비스를 앞지른다",
  },
  {
    kicker: '2.3', title: "인구 구성", sub: "피라미드, 성비, 부양",
    body: `
      <p class="lede">인구 피라미드는 인구의 연령과 성별 구조를 보여 줍니다. 다섯 살 단위 연령 구간마다 막대 하나가 있고, 남성은 왼쪽, 여성은 오른쪽입니다. 그 모양은 과거의 출생, 사망, 이주를 기록하고 미래를 예측합니다.</p>
      <p><b>팽창형</b>(피라미드형) 피라미드는 밑이 넓으며, 출생률이 높아 빠르게 성장하는 인구에 나타납니다. 니제르에서는 인구의 ${Math.round(C.Niger.youngShare)}%가 15세 미만입니다. <b>정지형</b>(또는 거의 정지형, 종형) 피라미드는 노년까지 구간의 폭이 거의 같으며 미국이 그렇습니다. <b>감소형</b>(항아리형) 피라미드는 밑이 가운데보다 좁아, 출생이 적고 이민이 없으면 줄어들 인구의 표시이며 일본이 그렇습니다.</p>
      <p>같은 시기에 태어난 집단은 불룩한 부분으로 나타납니다. 미국의 <b>베이비붐</b>(1946–1964년 출생)은 ${M.YEAR}년에 약 60–77세인 넓은 구간이며, 그 자녀들이 30대에서 두 번째 불룩한 부분을 만듭니다. 일본의 불룩한 부분 두 개는 전후 자국의 베이비붐 세대(70대)와 그 자녀 세대(50세 안팎)입니다. 전쟁, 기근, 정책은 움푹 들어간 자국을 남깁니다.</p>
      <p><b>성비</b>는 여성 100명당 남성의 수입니다. 여아 100명이 태어날 때 남아는 약 105명이 태어나지만 여성이 더 오래 살기 때문에 나이 든 구간은 여성 쪽으로 기웁니다(일본에는 85세 이상 여성이 ${n(M.PYR.Japan.female[17])}천 명, 남성이 ${n(M.PYR.Japan.male[17])}천 명 있습니다). 성 선택적 낙태는 출생 시 성비를 왜곡하고(중국, 인도), 남성 노동 이주는 목적지의 성비를 왜곡합니다(2.12 참조).</p>
      <p><b>부양비</b>는 대체로 일하기에는 너무 어리거나 나이가 많은 사람(0–14세와 65세 이상)을 생산 가능 연령(15–64세)의 사람과 비교한 것으로, 100명당 값입니다. (유소년 + 노년) ÷ 생산 가능 연령 × 100.</p>
      <table class="data">
        <tr><th>${M.YEAR}</th><th>15세 미만</th><th>유소년 부양비</th><th>노년 부양비</th><th>합계</th><th>성비</th></tr>
        ${M.PYRS.map(p => `<tr><td>${p.name}</td><td>${Math.round(C[p.c].youngShare)}%</td><td>${Math.round(C[p.c].ydr)}</td><td>${Math.round(C[p.c].odr)}</td><td>${Math.round(C[p.c].dr)}</td><td>${Math.round(C[p.c].sexRatio)}</td></tr>`).join('')}
      </table>
      <p>(UN WPP 2024.) 니제르의 피부양자는 거의 모두 아이이고, 일본의 피부양자는 대부분 노인이며, 두 나라 모두 부양비가 높습니다. 젊은 인구에는 <b>인구 관성</b>이 있습니다. 출산율이 내일 당장 대체 수준으로 떨어져도, 규모가 큰 젊은 집단이 부모가 되는 동안 출생 수는 수십 년 동안 높게 유지됩니다.</p>
      <p>그림: 각 나라의 막대는 그 나라 인구에서 차지하는 비중이며, ${red('red')}은 15세 미만, ${blue('blue')}은 65세 이상입니다. 커서는 구간을 하나씩 오릅니다.</p>`,
    cam: { target: [ST.comp + 0.4, 2.3, 0], az: 0, el: 6, dist: 58 }, lit: 'niger', look: {}, scene: 'comp',
    fig: "세 가지 인구 피라미드",
  },
  {
    kicker: '2.4', title: "인구 동태", sub: "출생률, 사망률, 성장, 두 배가 되는 시간",
    body: `
      <p class="lede">인구는 출생, 사망, 이주로 변합니다. 인구학자들은 크기가 다른 나라를 비교할 수 있도록 이를 각각 비율로 측정합니다.</p>
      <p><b>조출생률</b>(CBR)은 해마다 인구 1,000명당 출생 수이고, <b>조사망률</b>(CDR)은 해마다 1,000명당 사망 수입니다. 이 둘의 차이를 10으로 나눈 것이 <b>자연 증가율</b>(RNI)이며 백분율로 나타냅니다. 이주를 빼므로 ‘자연’ 증가입니다. RNI = (CBR − CDR) ÷ 10. RNI가 일정하면 인구는 약 70 ÷ RNI년마다 두 배가 됩니다(<b>70의 법칙</b>).</p>
      <p><b>합계 출산율</b>(TFR)은 현재의 출산율이 유지될 때 여성이 평생 낳는 평균 자녀 수이며, 약 2.1명은 아이가 거의 죽지 않는 곳의 <b>대체 출산율</b>입니다. <b>영아 사망률</b>(IMR)은 출생아 1,000명당 한 살 미만 영아의 사망 수로, 의료, 영양, 위생을 민감하게 보여 주는 지표입니다. 낮은 CDR은 젊은 인구에서 높은 영아 사망률을 가릴 수 있고, 높은 CDR은 나이 들었지만 건강한 인구에서 나타날 수 있습니다(일본의 CDR은 니제르보다 높습니다).</p>
      <table class="data">
        <tr><th>${M.YEAR}</th><th>CBR</th><th>CDR</th><th>RNI</th><th>두 배가 되는 시간</th><th>TFR</th><th>IMR</th></tr>
        ${M.FEATURE.map(c => `<tr><td>${nm(c)}</td><td>${f1(M.CBR[c])}</td><td>${f1(M.CDR[c])}</td><td>${f2(M.RNI[c])}%</td><td>${dbl(c)}</td><td>${f2(M.TFR[c])}</td><td>${f1(M.IMR[c])}</td></tr>`).join('')}
        <tr><td>세계</td><td>${M.WORLD_RATES.cbr}</td><td>${M.WORLD_RATES.cdr}</td><td>${f2(M.rni(M.WORLD_RATES.cbr, M.WORLD_RATES.cdr))}%</td><td>${Math.round(M.double70(M.rni(M.WORLD_RATES.cbr, M.WORLD_RATES.cdr)))}년</td><td>${M.WORLD_RATES.tfr}</td><td>${M.WORLD_RATES.imr}</td></tr>
      </table>
      <p>(UN WPP 2024. 영아 사망률은 UN IGME. RNI는 반올림하지 않은 비율로 계산.) 현재의 사망률이 유지될 때 신생아가 살 평균 햇수인 출생 시 <b>기대 수명</b>이 전체 그림을 완성합니다.</p>
      <p>지도는 그 양상을 보여 줍니다. 자연 증가는 사하라 이남 아프리카와 남아시아·서아시아 일부에서 가장 높고, 유럽 대부분, 일본, 한국, 그리고 이제 중국은 출생보다 사망이 많은 <b>자연 감소</b> 상태입니다. 이민자가 들어오면 자연 감소 중인 나라도 성장할 수 있으며, 미국과 캐나다는 주로 이민으로 성장합니다.</p>
      <p>그림: ${red('red')}은 자연 증가, ${blue('blue')}은 자연 감소이고, 각 나라의 타일이 그 비율만큼 솟아오르며, 다섯 나라가 차례로 올라옵니다.</p>`,
    cam: MAP(ST.dyn), lit: 'increase', look: {}, scene: 'dyn',
    fig: "나라별 자연 증가",
  },
  {
    kicker: '2.5', title: "인구 변천 모형", sub: "사망이 먼저 줄고 출생이 뒤따른다",
    body: `
      <p class="lede">인구 변천 모형(DTM)은 한 나라가 공업화하고 도시화하면서 출생률과 사망률, 그리고 그에 따른 성장이 어떻게 변하는지를 설명합니다. 유럽과 북아메리카의 역사에서 끌어낸 모형입니다.</p>
      <table class="data">
        <tr><th>단계</th><th>출생률</th><th>사망률</th><th>성장</th><th>이유</th></tr>
        <tr><td>1 · ${M.STAGES[0].name.toLowerCase()}</td><td>높음</td><td>높고 오르내림</td><td>느림</td><td>기근, 질병. 오늘날에는 해당하는 나라가 없음</td></tr>
        <tr><td>2 · ${M.STAGES[1].name.toLowerCase()}</td><td>높음</td><td>빠르게 떨어짐</td><td>빠름</td><td>식량 공급, 깨끗한 물, 위생, 백신</td></tr>
        <tr><td>3 · ${M.STAGES[2].name.toLowerCase()}</td><td>떨어짐</td><td>낮음</td><td>둔화</td><td>도시, 학교 교육, 여성의 취업, 피임. 아이를 키우는 데 드는 비용이 벌어들이는 것보다 큼</td></tr>
        <tr><td>4 · ${M.STAGES[3].name.toLowerCase()}</td><td>낮음</td><td>낮음</td><td>0에 가까움</td><td>자발적인 소가족</td></tr>
        <tr><td>5 · ${M.STAGES[4].name.toLowerCase()}</td><td>매우 낮음</td><td>오름</td><td>음수</td><td>고령화된 인구: 사망이 출생을 넘어섬</td></tr>
      </table>
      <p>실제 나라들을 ${M.YEAR} 비율로 보면 ${M.DTM_REAL.map(q => `${nm(q.c)}(CBR ${f1(M.CBR[q.c])}, CDR ${f1(M.CDR[q.c])})`).join('; ')}입니다. 니제르는 2단계 후반이거나 3단계 초반, 인도는 3단계, 미국은 4단계, 일본은 5단계에 있습니다.</p>
      <p><b>모형의 한계.</b> 모든 나라가 공업화로 이끌리며 유럽의 길을 따를 것이라고 가정하지만, 많은 나라의 사망률은 경제 성장이 아니라 들여온 의학 덕분에 몇십 년 만에 떨어졌고, 일부는 2단계나 3단계에서 멈췄습니다. 이주도 무시합니다. 정부 정책이 속도를 높일 수 있고(중국), 문화와 종교가 늦출 수 있습니다. 5단계는 나중에 추가되었고 아직도 논쟁이 있습니다. 모형은 종착점을 예측하지 않고, 한 단계가 얼마나 오래 가는지도 말해 주지 않습니다.</p>
      <p><b>질병 구조의 변천</b>(압델 오므란, 1971)은 이 모형의 짝입니다. 단계를 거치며 사망 원인이 바뀝니다. 1단계는 역병과 기근(흑사병), 2단계는 물러가는 대유행병(깨끗한 물로 콜레라가 줄어듦), 3단계는 퇴행성 질환과 인간이 일으킨 질병(심장병, 암), 4단계는 지연된 퇴행성 질환(의학이 이를 더 높은 나이로 미룸), 그리고 가능한 5단계는 감염병과 기생충 질환의 재출현(항생제 내성, HIV/AIDS, COVID-19)입니다.</p>
      <p>그림은 모형 국가(가상의 곡선)입니다. 잉크색 출생률과 짙은 사망률, 그 사이의 ${red('red')} 자연 증가, 그리고 2단계와 3단계에서 늘어나다가 4단계에서 평평해지고 5단계에서 줄어드는 ${blue('blue')} 인구가 있습니다. 실제 나라 넷이 출생률이 사망률 위에 놓인 채 각자의 단계에 서 있습니다.</p>`,
    cam: { target: [ST.dtm, -0.2, 0], az: 0, el: 4, dist: 44 }, lit: 'gap', look: {}, scene: 'dtm',
    fig: "인구 변천",
  },
  {
    kicker: '2.6', title: "맬서스 이론", sub: "인구가 식량을 앞지를까?",
    body: `
      <p class="lede">${M.MALTHUS.essay}년에 영국 경제학자 토머스 맬서스는 <i>인구론</i>에서, 인구는 억제되지 않으면 기하급수적으로 늘어나지만 식량은 산술급수적으로만 늘어나므로 사람들은 언제나 식량 공급의 한계에 부딪힐 것이라고 주장했습니다.</p>
      <p>인구는 ${M.MALTHUS.period}년마다 두 배가 될 수 있습니다. 1, 2, 4, 8, 16. 식량은 기껏해야 기간마다 같은 양을 더합니다. 1, 2, 3, 4, 5. ${M.MALTHUS.n}기간이 지나면 ${M.mPop(M.MALTHUS.n)}배의 사람이 ${M.mFood(M.MALTHUS.n)}배의 식량을 나누어 갖게 됩니다. 인구는 사망을 늘리는 <b>적극적 억제</b>(기근, 질병, 전쟁)나 출생을 줄이는 <b>예방적 억제</b>(맬서스의 “도덕적 억제”: 늦은 결혼과 절제)에 의해 눌리게 됩니다.</p>
      <p><b>신맬서스주의자</b>들은 지난 세기에 자원 고갈과 환경 문제를 더해 이 주장을 되살렸습니다. 폴 에를리히의 <i>인구 폭탄</i>(1968)은 1970년대의 대기근을 예측했고, 로마 클럽의 <i>성장의 한계</i>(1972)는 자원 사용으로 인한 붕괴를 모형화했습니다.</p>
      <p><b>비판.</b> 덴마크 경제학자 에스터 보스럽(1965)은 반대로 주장했습니다. 인구 압박이 농민들로 하여금 새로운 도구, 관개, 해마다 더 많은 수확으로 집약화하게 만들므로 성장이 식량 생산을 늘릴 수 있다는 것입니다. 줄리언 사이먼은 인간의 창의성을 “궁극의 자원”이라고 불렀습니다. 마르크스주의 비판자들은 굶주림이 사람의 수가 아니라 빈곤과 불평등한 분배 때문에 생긴다고 주장했습니다. 그리고 맬서스는 그의 비율을 깨뜨린 농업 혁명, 무역, 피임을 예견하지 못했습니다.</p>
      <table class="data">
        <tr><th>세계</th><th>${M.REAL.from}</th><th>${M.REAL.to}</th><th>지수(${M.REAL.from} = 100)</th></tr>
        <tr><td>인구(십억 명)</td><td>${f2(M.POP_W[0][1])}</td><td>${f2(val(M.POP_W, M.REAL.to))}</td><td>${Math.round(M.popIdx(M.REAL.to))}</td></tr>
        <tr><td>곡물 생산량(백만 t)</td><td>${n(M.CEREAL[0][1])}</td><td>${n(val(M.CEREAL, M.REAL.to))}</td><td>${Math.round(M.cerIdx(M.REAL.to))}</td></tr>
        <tr><td>1인당 곡물(kg)</td><td>${Math.round(1000 * M.perHead(M.REAL.from))}</td><td>${Math.round(1000 * M.perHead(M.REAL.to))}</td><td>${Math.round(100 * M.perHead(M.REAL.to) / M.perHead(M.REAL.from))}</td></tr>
      </table>
      <p>(UN WPP, FAO.) 1961년 이후 식량은 사람보다 더 빨리 늘었고, 이는 무엇보다 녹색 혁명의 종자, 비료, 관개 덕분입니다. 굶주림은 남아 있지만 대부분 빈곤, 분쟁, 열악한 분배가 식량이 사람에게 닿지 못하게 막는 곳에서 나타나며, 이는 비판자들의 주장을 뒷받침합니다. 신맬서스주의자들은 그 성과가 화석 연료, 줄어드는 대수층, 오래가지 못할 수도 있는 토양에 달려 있다고 답합니다.</p>
      <p>그림: 왼쪽은 맬서스의 모형으로, ${red('red')} 인구와 ${blue('blue')} 식량이 있고 음영이 칠해진 간격은 그의 억제가 없애게 될 사람들이며, 오른쪽은 실제로 일어난 일입니다.</p>`,
    cam: { target: [ST.malthus - 0.3, 2.5, 0], az: 0, el: 6, dist: 54 }, lit: 'model', look: {}, scene: 'malthus',
    fig: "맬서스와 실제로 일어난 일",
  },
  {
    kicker: '2.7', title: "인구 정책", sub: "정부는 출생과 입국을 조절하려 한다",
    body: `
      <p class="lede">정부는 국민이 자녀를 몇 명 낳는지, 그리고 누가 나라에 들어올 수 있는지를 바꾸려고 합니다. 그 결과는 계획보다 작거나, 느리거나, 다른 경우가 많습니다.</p>
      <p><b>출산 억제</b> 정책은 출생률을 낮추려는 것으로, 가족계획 프로그램, 피임 접근성, 교육 캠페인이 있고 극단적으로는 강제가 있습니다. <b>출산 장려</b> 정책은 출생률을 높이려는 것으로, 아이마다 주는 현금, 유급 육아 휴직, 보육, 세금 감면, 주택이 있고 때로는 피임과 낙태의 제한이 있습니다. <b>이민</b> 정책은 누가 들어와서 머무를 수 있는지를 정합니다. 출신지별 할당, 기술에 대한 점수, 가족 재결합, 초청 노동자 프로그램, 난민 재정착이 있습니다.</p>
      <table class="data">
        <tr><th></th><th>연도</th><th>정책</th></tr>
        ${M.POLICIES.map(p => `<tr><td>${nm(p.c)}</td><td>${p.y}</td><td>${p.kind === 'anti' ? 'antinatalist' : p.kind === 'pro' ? 'pronatalist' : 'immigration'}: ${p.what}</td></tr>`).join('')}
      </table>
      <p><b>중국의 한 자녀 정책</b>(${M.CHINA.one}–2015)은 대부분의 도시 부부에게 아이를 한 명으로 제한했고, 벌금, 압력, 강제 낙태와 불임 시술로 시행되었습니다. 농촌 가정은 첫째가 딸이면 둘째를 허용받는 경우가 많았습니다. 하지만 중국의 출산율은 그보다 앞선 “늦게, 길게, 적게” 캠페인으로 이미 1970년 여성당 ${f2(val(M.CHINA_TFR, 1970))}명에서 1980년 ${f2(val(M.CHINA_TFR, 1980))}명으로 떨어져 있었습니다. 그 결과로는 (성 선택적 낙태로 인해) 남아 쪽으로 기운 성비, 빠르게 고령화되는 인구, 그리고 “4-2-1” 가족(조부모 넷, 부모 둘, 자녀 하나)이 있습니다. 제한은 ${M.CHINA.two}년에 두 자녀로, ${M.CHINA.three}년에 세 자녀로 완화되었지만 출산율은 계속 떨어져 ${M.YEAR}년에는 ${f2(val(M.CHINA_TFR, M.YEAR))}이 되었습니다(UN WPP).</p>
      <p><b>출산 장려 정책</b>은 대체로 출산율을 조금밖에 올리지 못했습니다. 한국은 2006년 이후 막대한 돈을 썼지만 TFR은 ${M.YEAR}년에 ${M.TFR['South Korea']}로 세계에서 가장 낮았습니다. 1966년 루마니아의 낙태 금지는 1년 동안 출생을 두 배로 늘렸지만, 이후 많은 여성이 불법 낙태로 향해 산모 사망이 늘었습니다. 프랑스의 오랜 가족 정책은 프랑스의 출산율을 유럽에서 가장 높은 수준으로 유지한 공이 있다고 평가됩니다.</p>
      <p>그림: 지도의 핀이 각자의 해에 솟아오르며, ${red('red')}은 출산 억제, ${blue('blue')}은 출산 장려, 짙은 색은 이민법입니다. 중국은 한 자녀 정책 시기 동안 솟아 있고, 그 뒤에는 1950–${M.YEAR}년 중국의 합계 출산율이 있습니다.</p>`,
    cam: { target: [ST.policy, 1.4, -3.2], az: 0, el: 46, dist: 98 }, lit: 'chinatfr', look: {}, scene: 'policy',
    fig: "인구 정책",
  },
  {
    kicker: '2.8', title: "여성과 인구 변화", sub: "학교 교육, 일, 더 작은 가족",
    body: `
      <p class="lede">여성이 교육, 유급 노동, 보건 의료에 접근하게 되고 법적·사회적 지위가 오르면, 여성은 더 늦게 결혼하고 자녀를 더 적게 낳는 경향이 있습니다. 여성의 역할 변화는 출산율 하락 뒤의 가장 강한 힘 가운데 하나입니다.</p>
      <p><b>교육.</b> 학교에 계속 다니는 소녀들은 결혼과 출산이 더 늦고, 피임과 아동 건강에 대해 더 많이 알며, 더 많이 벌 수 있어 일에서 멀어지는 시간의 비용이 커집니다. <b>일.</b> 집 밖의 유급 노동은 여성에게 소득과 출산을 미루고 제한할 이유를 줍니다. <b>건강과 피임.</b> 영아 사망률이 낮아지면 부모는 원하는 만큼의 아이를 키우기 위해 출산을 덜 해도 되고, 가족계획에 접근할 수 있으면 여성이 선택할 수 있습니다. <b>권리.</b> 결혼 연령, 재산, 상속에 관한 법도 여성의 선택을 바꿉니다.</p>
      <p>${M.SCATTER.length}개 나라를 통틀어 25세 이상 여성이 학교에 다닌 햇수가 길수록 여성이 낳는 자녀 수는 적습니다. 상관계수는 r = ${f2(M.CORR)}입니다(UNDP, UN WPP, ${M.YEAR}).</p>
      <table class="data">
        <tr><th></th><th>${M.PATHS.Bangladesh[0][0]}</th><th>${M.YEAR}</th></tr>
        ${Object.entries(M.PATHS).map(([c, P]) => `<tr><td>${c}: 여성의 학교 교육(년)</td><td>${P[0][1]}</td><td>${P[P.length - 1][1]}</td></tr><tr><td>${c}: 여성당 자녀 수</td><td>${P[0][2]}</td><td>${P[P.length - 1][2]}</td></tr>`).join('')}
      </table>
      <p>1990년에 아직 대부분 농촌이고 가난했던 <b>방글라데시</b>는 소녀들의 학교 교육(중등학교 여학생 장학금 포함), 마을에 피임을 전한 지역 보건 요원, 의류 산업의 여성 일자리를 통해 출산율을 절반으로 낮췄습니다. <b>이란</b>은 여성 교육과 국가 가족계획 프로그램을 추진했고, 출산율은 거의 어느 나라보다 빠르게 떨어졌습니다. 인도에서는 여성의 문해율이 오랫동안 나머지 지역보다 훨씬 앞섰던 <b>케랄라</b>주가 인도 전체보다 수십 년 앞서 대체 출산율에 도달했습니다.</p>
      <p>상관관계가 원인의 증거는 아닙니다. 더 부유하고 도시화된 나라는 학교 교육도 더 많고 출생도 더 적으며, 낮은 아동 사망률은 둘 모두를 돕습니다. 그러나 여성을 학교에 보내는 것은 강제 없이 어디서나 더 낮은 출산율과 연결된 몇 안 되는 정책 가운데 하나입니다.</p>
      <p>그림: 모든 나라는 짙은 점이고, ${red('red')}은 방글라데시의 경로, ${blue('blue')}은 이란의 경로로 ${M.WOMEN.from}–${M.YEAR}년에 걸쳐 아래쪽 오른쪽으로 움직입니다.</p>`,
    cam: { target: [ST.women - 0.4, 0.1, 0], az: 0, el: 4, dist: 36 }, lit: 'bangladesh', look: {}, scene: 'women',
    fig: "여성의 학교 교육과 출산율",
  },
  {
    kicker: '2.9', title: "인구 고령화", sub: "노인 한 명당 일하는 사람이 줄어든다",
    body: `
      <p class="lede">출생률이 낮게 유지되고 사람들이 더 오래 살면 인구는 늙어 갑니다. 노인의 비중은 오르고 일하는 사람의 비중은 떨어집니다. 고령화는 한 나라가 무엇에 돈을 쓰는지, 누가 일을 하는지, 연금을 어떻게 마련하는지를 바꿉니다.</p>
      <table class="data">
        <tr><th>65세 이상</th><th>1950</th><th>${M.YEAR}</th></tr>
        ${M.AGING.map(c => `<tr><td>${nm(c)}</td><td>${f1(val(M.OLD[c], 1950))}%</td><td>${f1(val(M.OLD[c], M.YEAR))}%</td></tr>`).join('')}
      </table>
      <p>(UN WPP 2024.) 일본에는 1950년에 65세 이상 한 명당 15–64세가 ${f1(val(M.WORKERS.Japan, 1950))}명 있었고, ${M.YEAR}년에는 ${f1(val(M.WORKERS.Japan, M.YEAR))}명이 있었습니다. 젊고 빠르게 성장하는 나이지리아는 거의 변하지 않았습니다.</p>
      <p><b>결과.</b> 오르는 <b>노년 부양비</b>는 연금 수급자 한 명당 납세자가 줄어든다는 뜻이므로, 정부는 세금이나 은퇴 연령을 올리거나 급여를 줄입니다. 의료와 장기 요양은 늘어나고, 학교는 문을 닫으며, 노동력 부족이 나타납니다. 고령 인구는 다른 우선순위에 표를 던질 수도 있습니다. 젊은이들이 떠난 농촌 지역이 가장 빠르게 늙습니다. 일본에는 수백만 채의 빈집(<i>아키야</i>)이 있고, 일부 이탈리아 마을은 주민을 끌어들이려고 집을 상징적인 1유로에 팔기도 합니다.</p>
      <p><b>대응.</b> 생산 가능 연령 인구의 <b>이민</b>(캐나다와 독일은 많이 받아들이고, 일본은 외국인 노동자 프로그램을 천천히 열었습니다), <b>출산 장려</b> 정책(2.7), 노인이 더 오래 일하게 하기, 그리고 일본의 공장과 노인 돌봄 로봇 같은 <b>자동화</b>가 있습니다. 여성이 남성보다 오래 살기 때문에 가장 높은 연령대는 대부분 여성이고, 그들을 돌보는 일도 대부분 여성에게 돌아갑니다.</p>
      <p>그림: 65세 이상의 비중으로, ${red('red')}은 일본, ${blue('blue')}은 이탈리아, 짙은 색은 미국, 잉크색은 중국, 연한 색은 나이지리아입니다. 그리고 일본의 생산 가능 연령 인구가 해마다 노인 ${red('red')}명을 대표해 서 있습니다.</p>`,
    cam: { target: [ST.aging - 1.4, 0.9, 0], az: 0, el: 8, dist: 54 }, lit: 'old0', look: {}, scene: 'aging',
    fig: "인구 고령화",
  },
  {
    kicker: '2.10', title: "이주의 원인", sub: "배출, 흡인, 거리, 그리고 그 사이에 놓인 것",
    body: `
      <p class="lede">이주는 새로운 곳으로 영구적으로 또는 장기간 옮겨 가는 것입니다. 사람들은 한 곳에서 밀어내고 다른 곳으로 끌어당기는 조건 때문에 움직이며, 그 사이에 놓인 장애물과 견주어 봅니다.</p>
      <p><b>배출 요인과 흡인 요인</b>에는 경제적(일자리, 임금, 토지), 사회적(교육, 가족, 차별), 정치적(전쟁, 박해, 자유), 환경적(가뭄, 홍수, 기후, 쾌적한 기후), 문화적(종교, 언어) 요인이 있습니다. 같은 요인이 한 곳에서는 밀어내고 다른 곳으로는 끌어당길 수 있습니다. 낮은 임금은 밀어내고 높은 임금은 끌어당깁니다. 경제적 요인이 자발적 이주의 대부분을 이끕니다.</p>
      <p><b>중간 장애물</b>은 출발지와 목적지 사이의 장벽입니다. 거리와 그 비용, 산과 바다, 국경과 이민법, 언어가 그것입니다. <b>중간 기회</b>는 목적지에 이르기 전의 도시에서 찾은 일자리처럼 가는 도중에 만난 기회로, 이동을 거기서 멈추게 합니다(에버렛 리, 1966, 새뮤얼 스토퍼, 1940). <b>거리 감쇠</b>: 멀리 있는 곳일수록 도착하는 이주민이 적습니다.</p>
      <p><b>라벤슈타인의 이주 법칙</b>(E. G. 라벤슈타인, 1885년과 1889년)은 영국의 인구 조사 자료에서 나온 것으로, 지금도 이주의 많은 부분을 설명합니다.</p>
      <table class="data">${M.RAVENSTEIN.map((r, i) => `<tr><td>${i + 1}</td><td>${r}</td></tr>`).join('')}</table>
      <p>(여성은 주로 국내에서, 남성은 해외로 이주한다는 것은 라벤슈타인 시대 영국의 모습이었으며, 오늘날 여성은 국제 이주민의 약 절반입니다.)</p>
      <p><b>젤린스키의 이동 변천</b>(윌버 젤린스키, 1971)은 이주의 종류를 인구 변천의 단계와 연결합니다.</p>
      <table class="data">${M.ZELINSKY.map((z, i) => `<tr><td>${i + 1}단계</td><td>${z}</td></tr>`).join('')}</table>
      <p>그림은 모형 지역(가상)입니다. ${red('red')} 배출 요인이 마을에서 ${M.MOVERS.length} 이주민을 밀어내고, ${blue('blue')} 흡인 요인이 이들을 도시로 끌어당깁니다. ${M.MOVE_COUNT[0]}은 가까운 장터 마을에서, ${M.MOVE_COUNT[1]}은 중간 기회인 지방 도시에서 멈추고, 오직 ${M.MOVE_COUNT[2]}만이 중간 장애물인 능선을 넘어 대도시에 이릅니다. 거리 감쇠이자 단계적 이주입니다.</p>`,
    cam: { target: [ST.causes, 0.4, 0.6], az: 0, el: 42, dist: 56 }, lit: 'migrants', look: {}, scene: 'causes',
    fig: "배출, 흡인, 그 사이의 능선",
  },
  {
    kicker: '2.11', title: "강제 이주와 자발적 이주", sub: "난민, 국내 실향민, 그리고 자기 뜻에 따른 여러 가지 이동",
    body: `
      <p class="lede">폭력, 박해, 재난 때문에 어쩔 수 없이 이동하면 이주는 <b>강제적</b>이고, 대개 경제적 기회를 위해 스스로 옮기기로 하면 <b>자발적</b>입니다. 실제 이동의 대부분은 그 중간에 있습니다. 압박 속에서 내리는 선택입니다.</p>
      <p><b>강제 이주.</b> <b>난민</b>은 박해, 전쟁, 폭력에 대한 충분한 근거가 있는 두려움 때문에 국경을 넘은 사람입니다(1951년 난민 협약). <b>비호 신청자</b>는 그 보호를 요청하고 결정을 기다리는 사람입니다. <b>국내 실향민</b>(IDP)은 집을 떠나 피했지만 여전히 자기 나라 안에 있어서 국제법상 지위가 없는 사람입니다. 약 12.5백만 명의 아프리카인을 아메리카로 실어 나른 대서양 노예무역은 역사상 가장 큰 강제 이주였습니다. ${M.DISPLACED.year}년까지 ${M.DISPLACED.total}백만 명이 넘는 사람이 강제로 쫓겨났습니다(UNHCR).</p>
      <table class="data">
        <tr><th>${M.DISPLACED.year}년 말</th><th>백만 명</th></tr>
        <tr><td>출신 난민</td><td>${M.REF_TOP.slice(0, 5).map(([c, v]) => `${nm(c)} ${v}`).join(' · ')}</td></tr>
        <tr><td>체류 난민</td><td>${M.HOST_TOP.slice(0, 5).map(([c, v]) => `${nm(c)} ${v}`).join(' · ')}</td></tr>
        <tr><td>체류 IDP</td><td>${M.IDP_TOP.slice(0, 5).map(([c, v]) => `${nm(c)} ${v}`).join(' · ')}</td></tr>
      </table>
      <p>(UNHCR. UNHCR의 권한 아래 있는 난민. 해외의 베네수엘라인은 대부분 보호가 필요한 기타 인구로 따로 집계됩니다.) 대부분의 난민은 <b>이웃</b> 나라에 머무르며, 가난한 나라인 경우가 많습니다. 이란과 파키스탄의 아프가니스탄인, 튀르키예의 시리아인, 우간다의 남수단인, 차드의 수단인이 그 예입니다.</p>
      <p><b>자발적 이주</b>에는 여러 형태가 있습니다. <b>국내</b> 이주는 한 나라 안에서 이루어지며, 무엇보다 <b>농촌에서 도시로</b>의 이주(중국의 수억 명에 이르는 농촌 이주민이 해안 도시로 간 것)와 지역 간 이동(1910–1970년 약 육백만 명의 아프리카계 미국인이 농촌인 남부에서 북부와 서부의 도시로 옮겨 간 대이동)이 있습니다. <b>국제</b> 이주는 국경을 넘습니다. <b>연쇄 이주</b>는 먼저 간 친척과 이웃을 따라갑니다. <b>단계적 이주</b>는 마을에서 읍으로, 도시로 단계를 밟아 옮겨 갑니다. <b>초청 노동자</b>는 정해진 기간 동안 초청받은 사람들입니다(미국과 멕시코의 브라세로 프로그램, 1942–1964년, 서독과 튀르키예의 협정, 1961년). <b>초국적 이주자</b>는 두 나라에서 동시에 살며 돈을 보내고 유대를 유지합니다. <b>이목(移牧)</b>은 목축민이 가축과 함께 계절에 따라 목초지 사이를 이동하는 것입니다.</p>
      <p>그림: ${red('red')}은 난민이 나온 나라, ${blue('blue')}은 난민을 받아들이는 나라로, 각각 그 수만큼 솟아오릅니다(${M.REF_MIN * 1000}천 명 이상인 나라). 그 사이의 주요 경로가 있고, 짙은 기둥은 국내 실향민을 나타냅니다.</p>`,
    cam: MAP(ST.forced), lit: 'flows', look: {}, scene: 'forced',
    fig: "난민과 실향민, 2024년",
  },
  {
    kicker: '2.12', title: "이주의 영향", sub: "해외 송금, 두뇌 유출, 이주 노동",
    body: `
      <p class="lede">이주는 사람들이 떠나는 곳과 가는 곳, 곧 그곳들의 경제, 인구, 정치, 문화를 모두 바꿉니다.</p>
      <p><b>해외 송금</b>은 이주민이 고향으로 보내는 돈입니다. 개발도상국으로 가는 가장 큰 자금 흐름 가운데 하나로 해외 원조보다 크며, 식비, 학비, 집, 소규모 사업에 쓰입니다. 일부 나라는 이에 크게 의존합니다.</p>
      <table class="data">
        <tr><th>받은 해외 송금, GDP 대비 %, 2024년</th><th></th></tr>
        ${M.REMIT_TOP.slice(0, 6).map(([c, v]) => `<tr><td>${nm(c)}</td><td>${v}%</td></tr>`).join('')}
      </table>
      <p>(세계은행.) 타지키스탄의 이주민 대부분은 러시아에서, 네팔의 이주민은 걸프 국가, 말레이시아, 인도에서, 중앙아메리카 사람들은 미국에서 일합니다. 인도는 달러 기준으로 해외 송금을 가장 많이 받는 나라입니다.</p>
      <p><b>두뇌 유출</b>은 의사, 간호사, 기술자 같은 교육받은 숙련 인력이 이민으로 빠져나가는 것으로, 그들의 교육비를 댄 나라에 손실입니다. 받아들이는 나라는 이익을 얻고(<b>두뇌 유입</b>), 일부 이주민은 기술과 자본을 갖고 돌아옵니다.</p>
      <p><b>이주 노동에 대한 의존.</b> 걸프 국가는 외국인 노동자로 굴러갑니다. 이민자는 카타르 인구의 ${M.MIGSHARE.Qatar}%, 아랍에미리트 인구의 ${M.MIGSHARE['United Arab Emirates']}%이며(UN DESA, 2024), 대부분 남아시아, 동남아시아, 아프리카 출신의 남성으로 건설과 서비스업에서 일하며 노동자를 고용주에게 묶어 두는 <i>카팔라</i> 후원 제도 아래에 있습니다. UAE에는 여성 100명당 남성이 ${Math.round(UAE.sexRatio)}명 있어(${M.YEAR}, UN WPP) 20–49세 남성 부분이 불룩한 인구 피라미드를 보입니다. 부유한 나라들도 농사일, 돌봄, 보건 의료에서 이주민에게 의존합니다.</p>
      <p><b>그 밖의 영향.</b> 출발지는 젊은 성인을 잃어 아이, 노인, 여성이 더 많이 남을 수 있고, 목적지는 노동자와 납세자, 그리고 흔히 더 젊은 인구를 얻습니다. 이주민은 <b>민족 거주지</b>와 동네를 이루고, 음식, 언어, 종교, 경관을 바꾸며, 사상을 양쪽으로 퍼뜨립니다. 이주는 긴장을 낳기도 합니다. <b>토착민 우선주의</b>와 반이민 정치, 일부 일자리와 주택을 둘러싼 경쟁, 국경과 시민권을 둘러싼 논쟁이 그것입니다.</p>
      <p>그림: ${red('red')} 각 나라가 GDP에서 해외 송금이 차지하는 비중만큼 솟아오르고(비중이 ${M.REMIT_MIN}% 이상인 곳), 다섯 개 통로를 따라 돈이 고향으로 흐릅니다. ${blue('blue')} 걸프 국가들은 인구에서 이주민이 차지하는 비중만큼 솟아오르며, UAE의 피라미드에서는 남성이 ${blue('blue')}.</p>`,
    cam: MAP(ST.effects), lit: 'remit', look: {}, scene: 'effects',
    fig: "해외 송금과 이주 노동",
  },
];

const D21 = d => () => [["km²당", n(d.v)], ['measures', d.def]];
const pyrFacts = r => () => [["15세 미만", `${Math.round(r.youngShare)}%`], ["65세 이상", `${Math.round(r.oldShare)}%`], ["부양비", `${Math.round(r.dr)}`], ["성비", `여성 100명당 남성 ${Math.round(r.sexRatio)}명`]];
const feat = s => M.FEATURE[M.featureAt(s.c)];
const svc = sv => s => { const t = M.townT(s.c), p = M.townPop(t); return [['year', f1(t)], ['demand', `${n(p)} thousand`], ['capacity', `${sv.cap} thousand`], ['use', `${Math.round(100 * p / sv.cap)}%`]]; };
const old = (c, i) => s => { const y = M.ageYear(s.c); return [['year', `${Math.floor(y)}`], ["65세 이상", `${f1(M.oldAt(c, y))}%`], ["1950년", `${f1(val(M.OLD[c], 1950))}%`]]; };

export const PLATES = {
  density: { text: "각 나라의 타일이 토지 km²당 인구인 인구 밀도(UN WPP 2024, 2023년)만큼 로그 눈금으로 솟아오릅니다. 밀도가 열 배인 타일은 열 배가 아니라 한 단계 더 높이 섭니다.", facts: () => [['Bangladesh', `km²당 ${n(M.DENS.Bangladesh)}`], ['India', `km²당 ${n(M.DENS.India)}`], ['United States', `km²당 ${n(M.DENS.USA)}`], ['Canada', `km²당 ${n(M.DENS.Canada)}`]] },
  giants: { text: "인구가 가장 많은 두 나라인 인도와 중국. 유엔 추정으로는 2023년에 인도가 중국을 앞질렀습니다.", facts: () => [['India', `${n(M.GIANTS.India)} million`], ['China', `${n(M.GIANTS.China)} million`], ["세계에서 차지하는 비중", `${Math.round(100 * M.giantShare)}%`]] },
  corridor: { text: "멕시코에서 미국으로, 세계에서 가장 큰 국가 간 이주 통로입니다(IOM, 세계 이주 보고서 2024).", facts: () => [["미국에 사는 멕시코 출생자", `거의 ${M.CORRIDOR.n}백만 명`], ["전 세계 이주민", `${M.WORLD.migrants} million (${M.WORLD.migYear})`]] },
  egypt: { text: "이집트: 토지가 약 백만 km²이고 거의 전부가 사막이며, 나일강의 물만이 농사를 가능하게 합니다.", facts: () => [['land', `${n(M.EGYPT.land)} km²`], ['arable', `${M.EGYPT.arable.toFixed(1)}%(${n(M.EGYPT.arableKm)} km²)`], ['people', `${f1(M.EGYPT.pop / 1e6)} million`]] },
  nile: { text: `지도의 타일 위에 손으로 그린 나일 계곡과 삼각주: 이집트인의 약 ${M.NILE_SHARE}%가 삽니다. 그 위에 서 있는 사람들은 숫자가 아니라 그 비율을 그림으로 나타낸 것입니다.`, facts: () => [["카이로", "삼각주의 꼭대기에"], ["아스완", "아스완 하이 댐, 1970년"]] },
  arith: { text: "산술적 밀도: 전체 토지에 대한 전체 인구. 이집트의 대부분이 비어 있다는 사실을 감춥니다.", facts: D21(M.DENSITY[0]) },
  agri: { text: "농업 밀도: 경작 가능 토지에 대한 농민. 좁은 땅에 많은 농민이 있으면 농장이 작고 노동 집약적이라는 뜻입니다.", facts: D21(M.DENSITY[1]) },
  phys: { text: "생리적 밀도: 식량을 기를 수 있는 땅에 대한 전체 인구. 이집트는 세계에서 가장 높은 편입니다.", facts: () => [...D21(M.DENSITY[2])(), ["배 (산술적 밀도 대비)", `${Math.round(D.phys / D.arith)}`]] },
  townpop: { text: `해마다 ${100 * M.TOWN.r}%씩 성장하는 모형 도시(가상): 약 ${Math.round(M.double70(100 * M.TOWN.r))}년마다 두 배가 됩니다.`, facts: s => { const t = M.townT(s.c); return [['year', f1(t)], ['people', `${n(M.townPop(t))} thousand`]]; } },
  capacity: { text: "각 서비스의 수용량: 과밀해지기 전까지 서비스할 수 있는 사람의 수로, 도시의 수용력에 해당합니다.", facts: () => TOWN_OVER.map(([nmx, y], i) => [nmx, `${M.TOWN.services[i].cap}천 명, ${f1(y)}년 뒤 가득 참`]) },
  ...Object.fromEntries(M.TOWN.services.map(sv => [sv.key, { text: `${sv.name}(모형): 파란색은 감당할 수 있는 수요, 빨간색은 수용량을 넘는 수요.`, facts: svc(sv) }])),
  niger: { text: "니제르, 2023년: 팽창형 피라미드. 각 구간이 위 구간보다 넓습니다. 높은 출생률과 큰 관성을 지닌 젊은 인구입니다.", facts: pyrFacts(C['Niger']) },
  usa: { text: "미국, 2023년: 거의 정지형인 피라미드로, 베이비붐 세대는 60대와 70대, 그 자녀들은 30대입니다.", facts: pyrFacts(C['United States']) },
  japan: { text: "일본, 2023년: 밑이 좁은 감소형 피라미드로, 전후 베이비붐 세대는 70대이고 나이 든 여성이 나이 든 남성보다 훨씬 많습니다.", facts: pyrFacts(C['Japan']) },
  cursor: { text: "세 피라미드를 가로지르는 다섯 살 단위 구간 하나: 각 인구에서 차지하는 비중.", facts: s => { const k = Math.max(M.pyrLit(s.c), 0); return [['ages', M.BANDS[k]], ...M.PYRS.map(p => [p.name, `${f1(100 * (M.PYR[p.c].male[k] + M.PYR[p.c].female[k]) / C[p.c].tot)}%`])]; } },
  increase: { text: "자연 증가, 2023년: 조출생률에서 조사망률을 뺀 값을 10으로 나눈 백분율(UN WPP). 이주는 포함하지 않습니다.", facts: s => { const c = feat(s); return [['country', nm(c)], ['RNI', `${f2(M.RNI[c])}%`], ["배가 시간", dbl(c)]]; } },
  decrease: { text: "자연 감소: 출생보다 사망이 많음. 유럽 대부분, 일본, 한국, 그리고 2022년부터 중국.", facts: () => ['Japan', 'Italy', 'China', 'South Korea'].map(c => [nm(c), `${f2(M.RNI[c])}%`]) },
  featured: { text: "가장 빨리 성장하는 나라부터 줄어드는 나라까지, 다섯 나라가 차례로 나옵니다.", facts: s => { const c = feat(s); return [['country', nm(c)], ['CBR', f1(M.CBR[c])], ['CDR', f1(M.CDR[c])], ['TFR', f2(M.TFR[c])], ['IMR', f1(M.IMR[c])]]; } },
  cbr: { text: "모형 국가(가상의 곡선)의 조출생률: 3단계까지 높다가 그때 떨어집니다.", facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1}`], ["1,000명당 출생", f1(M.dtmCbr(x))]]; } },
  cdr: { text: "조사망률(가상의 곡선): 2단계에서 먼저 떨어지고, 인구가 늙는 5단계에서 다시 오릅니다.", facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1}`], ["1,000명당 사망", f1(M.dtmCdr(x))]]; } },
  gap: { text: "자연 증가: 두 비율의 차이. 사망은 줄었지만 출생은 줄지 않은 2단계 후반에 가장 넓습니다.", facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1} · ${M.STAGES[M.stageOf(x)].name.toLowerCase()}`], ['RNI', `${f2(M.rni(M.dtmCbr(x), M.dtmCdr(x)))}%`]]; } },
  dpop: { text: "인구를 자체 눈금으로 나타낸 것: 2단계에서 가장 빠르게 늘고, 4단계에서 평평해지며, 5단계에서 줄어듭니다.", facts: s => { const x = M.dtmX(s.c); return [['population', `${f1(M.dtmPop(x))} × 1단계`], ["사망 원인", M.STAGES[M.stageOf(x)].et]]; } },
  real: { text: "실제 나라 넷, 2023년: 각각 사망률(짙은 색) 위에 놓인 출생률(잉크색)이며, 비율이 맞는 단계에 놓여 있습니다(UN WPP).", facts: () => M.DTM_REAL.map(q => [nm(q.c), `CBR ${f1(M.CBR[q.c])} · CDR ${f1(M.CDR[q.c])}`]) },
  model: { text: `맬서스의 모형(${M.MALTHUS.essay}): 인구는 ${M.MALTHUS.period}년마다 두 배가 되고 식량은 일정한 양을 더합니다. 음영이 칠해진 간격은 그의 억제가 없애게 될 사람들입니다.`, facts: s => { const k = Math.floor(M.malN(s.c) + 1e-9); return [['period', `${k}(${k * M.MALTHUS.period}년)`], ['people', `${M.mPop(k)}×`], ['food', `${M.mFood(k)}×`]]; } },
  realpop: { text: "1961년 = 100으로 한 지수로 나타낸 세계 인구(UN WPP).", facts: s => { const y = M.malYear(s.c); return [['year', `${Math.floor(y)}`], ['index', `${Math.round(M.popIdx(y))}`]]; } },
  realfood: { text: "1961년 = 100으로 한 지수로 나타낸 세계 곡물 생산(FAO): 인구보다 빠르게 늘었습니다.", facts: s => { const y = M.malYear(s.c); return [['year', `${Math.floor(y)}`], ['index', `${Math.round(M.cerIdx(y))}`], ["1인당", `${Math.round(1000 * M.perHead(y))} kg`]]; } },
  anti: { text: "출산 억제 정책: 출생률을 낮추기 위한 것.", facts: () => M.POLICIES.filter(p => p.kind === 'anti').map(p => [`${nm(p.c)} ${p.y}`, p.what]) },
  pro: { text: "출산 장려 정책: 출생률을 높이기 위한 것.", facts: () => M.POLICIES.filter(p => p.kind === 'pro').map(p => [`${nm(p.c)} ${p.y}`, p.what]) },
  imm: { text: "누가 들어올 수 있는지를 바꾼 이민법.", facts: () => M.POLICIES.filter(p => p.kind === 'imm').map(p => [`${nm(p.c)} ${p.y}`, p.what]) },
  onechild: { text: `한 자녀 정책 시기의 중국, ${M.CHINA.one}–2015년.`, facts: () => [["TFR 1980", f2(val(M.CHINA_TFR, 1980))], ["TFR 2015", f2(val(M.CHINA_TFR, 2015))], [`TFR ${M.YEAR}`, f2(val(M.CHINA_TFR, M.YEAR))]] },
  chinatfr: { text: "중국의 합계 출산율, 1950–2023년(UN WPP), 정책 시기별: 하락의 상당 부분은 한 자녀 정책 이전에 일어났습니다. 1960년 무렵의 움푹 팬 곳은 대약진 운동의 기근입니다.", facts: s => { const y = M.polYear(s.c); return [['year', `${Math.floor(y)}`], ["여성당 자녀 수", y >= 1950 ? f2(M.at(M.CHINA_TFR, y)) : '—']]; } },
  countries: { text: `${M.SCATTER.length}개 나라: 25세 이상 여성의 평균 교육 연수(UNDP)와 합계 출산율(UN WPP), ${M.YEAR}.`, facts: () => [['correlation', `r = ${f2(M.CORR)}`], ['Niger', `${M.SCHOOL.Niger}년 · 자녀 ${f2(M.TFR.Niger)}명`], ['South Korea', `${M.SCHOOL['South Korea']}년 · 자녀 ${f2(M.TFR['South Korea'])}명`]] },
  bangladesh: { text: "방글라데시: 여성의 교육 연수가 늘면서 출산율이 절반으로 줄었습니다.", facts: s => { const y = M.womYear(s.c), [a, b] = M.pathAt(M.PATHS['Bangladesh'], y); return [['year', `${Math.floor(y)}`], ['schooling', `${f1(a)} years`], ['TFR', f2(b)]]; } },
  iran: { text: "이란: 여성의 교육 연수가 두 배 넘게 늘었고, 출산율은 2000년까지 대체 수준 아래로 떨어졌습니다.", facts: s => { const y = M.womYear(s.c), [a, b] = M.pathAt(M.PATHS['Iran'], y); return [['year', `${Math.floor(y)}`], ['schooling', `${f1(a)} years`], ['TFR', f2(b)]]; } },
  ...Object.fromEntries(M.AGING.map((c, i) => [`old${i}`, { text: `${nm(c)}: 65세 이상 인구의 비중(UN WPP).`, facts: old(c, i) }])),
  workers: { text: "65세 이상 한 명당 일본의 생산 가능 연령(15–64세) 인구(UN WPP): 노년 부양비를 뒤집은 값입니다.", facts: s => { const y = M.ageYear(s.c); return [['year', `${Math.floor(y)}`], ["노인 한 명당", f1(M.at(M.WORKERS['Japan'], y))]]; } },
  origin: { text: "마을(모형): 배출 요인이 사람들을 밀어냅니다.", facts: () => [['push', "적은 일자리, 가뭄, 적은 땅, 분쟁"]] },
  neartown: { text: "가까운 장터 마을: 대부분의 이주민은 짧은 거리만 이동합니다(라벤슈타인).", facts: () => [['arrive', `${M.MOVE_COUNT[0]} of ${M.MOVERS.length}`]] },
  midcity: { text: "지방 도시: 중간 기회로, 이주민이 먼 도시에 이르기 전에 찾은 일자리입니다.", facts: () => [['arrive', `${M.MOVE_COUNT[1]} of ${M.MOVERS.length}`]] },
  ridge: { text: "능선: 중간 장애물. 현실에서는 거리와 비용, 산과 바다, 국경, 법, 언어입니다.", facts: () => [] },
  city: { text: "대도시: 흡인 요인이 이주민을 끌어들이지만, 여기까지 오는 사람은 소수입니다.", facts: () => [['arrive', `${M.MOVE_COUNT[2]} of ${M.MOVERS.length}`], ['pull', "일자리, 임금, 학교, 병원"]] },
  push: { text: "배출 요인: 사람들을 밀어내는 경제적, 사회적, 정치적, 환경적, 문화적 조건.", facts: () => [] },
  pull: { text: "흡인 요인: 사람들을 어떤 곳으로 끌어당기는 조건.", facts: () => [] },
  migrants: { text: "이주민(모형): 거리 감쇠와 단계적 이주.", facts: () => ['near', 'between', 'far'].map((t, d) => [t, `${M.MOVE_COUNT[d]}`]) },
  origins: { text: "난민이 나온 나라들, 그 수만큼 솟아오름(UNHCR, 2024년 말).", facts: () => M.REF_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v} million`]) },
  hosts: { text: "비호국들, 받아들인 난민 수만큼 솟아오름(UNHCR, 2024년 말). 대부분 난민이 떠나온 나라의 이웃 나라입니다.", facts: () => M.HOST_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v} million`]) },
  flows: { text: "주요 난민 경로, 출발지에서 비호국까지.", facts: () => M.FLOWS.map(f => [nm(f.from), nm(f.to)]) },
  idps: { text: "국내 실향민: 집을 떠나 피했지만 여전히 자기 나라 안에 있음(UNHCR, 분쟁, 2024년 말).", facts: () => M.IDP_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v} million`]) },
  remit: { text: "받은 개인 해외 송금, GDP 대비 %, 2024년(세계은행). 각 나라가 그 비중만큼 솟아오릅니다.", facts: () => M.REMIT_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v}%`]) },
  gulf: { text: "이민자가 인구에서 차지하는 비중만큼 솟아오른 걸프 국가들(UN DESA, 2024년).", facts: () => M.GULF.map(c => [c, `${M.MIGSHARE[c]}%`]) },
  sends: { text: "다섯 개 통로를 따라 고향으로 보내는 돈: 미국에서 멕시코와 온두라스로, 러시아에서 타지키스탄으로, 걸프에서 네팔과 인도로.", facts: () => M.SENDS.map(f => [nm(f.from), nm(f.to)]) },
  uae: { text: "아랍에미리트, 2023년(UN WPP): 남성은 파란색. 20–49세 남성의 불룩한 부분은 이주 노동자입니다.", facts: () => [["성비", `여성 100명당 남성 ${Math.round(UAE.sexRatio)}명`], ['immigrants', `인구의 ${M.MIGSHARE['United Arab Emirates']}%`]] },
};
