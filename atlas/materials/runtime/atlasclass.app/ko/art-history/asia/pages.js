// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const n0 = M.n0;
const T = M.TODAI, A = M.ARMY, F = M.FORB, B = M.BORO, G = M.ANGKOR, L = M.LONG;

export const PAGES = [
  {
    kicker: "8단원", title: "남아시아, 동아시아, 동남아시아", sub: "기원전 300년–서기 1980년",
    body: `
      <p class="lede">아시아 미술은 예나 지금이나 세계적이었습니다. 이 단원의 필수 작품 ${M.UNIT.works}점은 기원전 3세기에 짓기 시작한 인도 중부의 불교 스투파에서 1960년대에 수억 장이 인쇄된 중국 포스터까지 이어지며, 인도, 중국, 한국, 일본, 캄보디아, 자바에서 나왔습니다.</p>
      <p>두 가지 힘이 이 작품들을 관통합니다. 하나는 종교입니다. 불교, 힌두교, 도교, 유교, 신토는 저마다 새로운 형식(스투파, 힌두 사원, 성상, 선불교 정원)을 필요로 했고, 이 단원의 상당수는 신앙과 수행을 뒷받침하려고 만들어졌습니다. 다른 하나는 교류입니다. 육로의 비단길과 몬순 바닷길은 불교를 인도에서 중국, 한국, 일본으로 실어 갔고, 중국 자기를 서쪽으로 실어 갔으며, 나중에는 이슬람을 인도에, 유럽 판화를 무굴 화가들에게 가져왔습니다.</p>
      <p>그림에서는 시계가 ${M.fmtYear(M.MAP.from)}부터 ${M.fmtYear(M.MAP.to)}까지 흐르며, 시계가 어떤 작품의 연대에 이르면 그 작품이 제 장소에서 ${red('red')}, 떠오릅니다. 옮겨 다니는 작품(깃발, 화병, 판화)은 발견되었거나 만들어진 곳에 놓입니다.</p>
      <table class="data">
        <tr><th>주제</th><th></th><th>작품</th></tr>
        <tr><td>8.1</td><td>재료, 제작 과정, 기법</td><td>196, 204, 205, 210, 211</td></tr>
        <tr><td>8.2</td><td>목적과 관객</td><td>192, 193, 194, 197, 200, 201, 202, 203, 206, 212</td></tr>
        <tr><td>8.3</td><td>문화 안팎의 상호작용</td><td>195, 198, 199, 208, 209</td></tr>
        <tr><td>8.4</td><td>이론과 해석</td><td>207</td></tr>
      </table>
      <p>CED가 꼽는 이 지역의 대표적 형식은 불교의 사리 봉안 <b>스투파</b>, 비단과 종이에 그린 단색 <b>수묵화</b>, <b>탑</b>(파고다), 돌 정원과 다실, 일본의 <b>목판화</b>입니다. 회화는 입체감을 내는 표현보다 윤곽선을 중시하고, 중국에서는 <b>서예</b>를 회화보다 높이 쳤습니다. 8단원이 객관식 영역에서 차지하는 비중은 ${M.UNIT.share}이며, 1단원, 7단원, 9단원의 두 배입니다.</p>`,
    cam: { target: [ST.map - 2, 0, 1.0], az: 0, el: 64, dist: 104 }, lit: 'w192', look: {}, scene: 'map',
    fig: "스물한 점의 작품, 산치에서 에도까지",
  },
  // ---------------- 8.1 Materials, processes and techniques ----------------
  {
    kicker: '8.1', title: "금과 옥으로 만든 왕관", sub: "한국 신라: 나무와 사슴뿔의 관",
    body: `
      ${plate(196)}
      <p class="lede">신라 왕국의 수도 경주의 쌍분 황남대총 북분에서 나온, 얇은 금판으로 만든 높이 ${M.CROWN.cm} cm의 관입니다.</p>
      <p>머리띠에는 도식화한 <b>나무</b> 모양의 세움 장식 ${M.CROWN.trees}개가 달려 있고, 가지는 층층이 뻗어 있습니다. 뒤쪽에는 <b>사슴뿔</b> 모양의 세움 장식 ${M.CROWN.antlers}개가 있습니다. 작은 금 달개 수백 개와 쉼표 모양의 옥(<b>곡옥</b>, gogok)이 철사에 매달려 관 전체를 덮고 있어, 움직일 때마다 떨리며 반짝였을 것입니다. 양옆으로는 긴 드리개가 늘어져 있습니다.</p>
      <p>금을 자르고 두드려 무늬를 내고 철사로 이어 붙였습니다. 이것이 CED가 꼽은 매체인 <b>금속공예</b>입니다. 나무와 사슴뿔은 보통 한국의 <b>샤머니즘</b>으로 해석합니다. 나무는 땅과 하늘을 잇고, 사슴은 신성한 동물이며, 관은 의례의 중개자이기도 했던 통치자가 쓴 것입니다. 같은 고분에서 나온 허리띠에 한 여인의 이름이 새겨져 있어 이 북분은 왕비의 무덤으로 여겨집니다. 남분에서 나온 왕의 관은 금동입니다. 이렇게 얇고 헐겁게 달았으니 일상용이 아니라 의례와 매장을 위해 만든 것으로 보입니다.</p>
      <p>시험에서는 형태(나무, 사슴뿔, 곡옥)로 신라의 것임을 가려내고, 재료를 신분과 신앙에 연결합니다. 그림은 금관을 돌립니다. ${red('red')} 나무 모양 세움 장식, ${blue('blue')} 사슴뿔 장식.</p>`,
    cam: { target: [ST.crown, 2.9, 0], az: 16, el: 14, dist: 15 }, lit: 'trees', look: {}, scene: 'crown',
    fig: "앞에는 나무, 뒤에는 사슴뿔",
  },
  {
    kicker: '8.1', title: "데이비드 화병", sub: "연대가 확인된 가장 오래된 청화 백자",
    body: `
      ${plate(204)}
      <p class="lede">A pair of temple vases, each about ${M.VASES.cm} cm high, of white <b>porcelain</b> painted in cobalt blue <b>under the glaze</b>, made in the Yuan (Mongol) dynasty and dated by their inscriptions to ${M.VASES.year}.</p>
      <p>Each is painted in bands: a four-clawed <b>dragon</b> among clouds winds round the body, phoenixes fly on the neck, and bands of flowers and leaves fill the rest; the handles are shaped as elephants’ heads. The cobalt is painted on the unfired clay, the vase is glazed and fired once at high heat, and the blue fuses under a clear, glassy skin.</p>
      <p>The inscription on each neck names the donor, Zhang Wenjin, and records that he gave the pair, with an incense burner, to a Daoist temple of General Hu Jingyi in Jiangxi, to pray for his family’s protection and prosperity. The vases are named for Sir Percival David, who bought one in the 1920s and reunited the pair in 1935. Because they carry a date, they anchor the history of Chinese blue-and-white: when David found them, they were the earliest dated pieces known.</p>
      <p>On the exam: high-fired porcelain and cobalt underglaze as a Chinese technical achievement, and blue-and-white as a trade good imitated from Iran to Europe. The figure: ${red('red')} the dated inscriptions, ${blue('blue')} the cobalt dragons.</p>`,
    cam: { target: [ST.vases, 1.8, 0], az: 0, el: 8, dist: 15 }, lit: 'inscription', look: {}, scene: 'vases',
    fig: "목에 각각 연대가 적힌 한 쌍",
  },
  {
    kicker: '8.1', title: "신숙주 초상", sub: "관복을 입고 앉은 조선의 관료",
    body: `
      ${plate(205)}
      <p class="lede">신숙주(${M.SUKJU.born}–${M.SUKJU.died})는 조선의 학자이자 관료로, 여러 왕을 섬기며 최고 관직에 올랐고 한글 창제에 관여했습니다. 이 초상은 궁중의 <b>도화서</b>가 그렸으며, 아마도 약 38세로 공신에 책봉된 1455년경의 것입니다.</p>
      <p>그는 의자에 앉은 전신상으로, 관복 차림입니다. 양옆에 날개가 달린 검은 사모를 쓰고 긴 도포를 입었으며, 가슴에는 <b>흉배</b>를 달았습니다. 구름 사이의 한 쌍의 새를 수놓은 네모난 천으로, 보는 이 누구에게나 문관 서열에서 그의 자리를 알려 줍니다. 몸은 넓고 안정된 삼각형을 이루고, 얼굴은 음영이 거의 없는 가는 선으로, 관복은 또렷한 주름이 있는 평평한 색으로 그렸습니다.</p>
      <p>기법이 CED의 요점입니다. <b>비단에 먹과 채색</b>으로, 얼굴은 가는 선, 관복은 평면 채색이며, 문인 아마추어가 아니라 훈련받은 궁중 화가가 그렸습니다. 목적은 <b>유교적</b>입니다. 공신의 초상은 충성스러운 봉사를 기렸고, 그 후손(고령 신씨 가문이 지금도 소장)이 간직하며 조상 제례에서 공경했습니다. 초상이 그 사람을 대신했기 때문에 닮은 것이 중요했습니다.</p>
      <p>그림: 두루마리의 구도, ${blue('blue')} 앉은 몸이 이루는 삼각형, ${red('red')} 그 중심의 흉배.</p>`,
    cam: { target: [ST.sukju, 2.2, 0], az: 0, el: 4, dist: 15 }, lit: 'badge', look: {}, scene: 'sukju',
    fig: "삼각형 그리고 신분의 표지",
  },
  {
    kicker: '8.1', title: "백매홍매도(흰 매화와 붉은 매화)", sub: "오가타 고린의 금빛 병풍 한 쌍",
    body: `
      ${plate(210)}
      <p class="lede">에도 시대 오가타 고린이 그린 2폭 <b>접이식 병풍</b>(byobu) 한 쌍으로, 각각 ${M.KORIN.h} × ${M.KORIN.w} cm입니다. 왼쪽 병풍에는 늙은 백매, 오른쪽 병풍에는 젊은 홍매가 있고, 그 사이로 이쪽을 향해 불어나는 시냇물이 흐릅니다.</p>
      <p>바탕은 <b>금박</b>입니다. 시냇물은 소용돌이 띠 무늬를 넣은 <b>은박</b>으로 입혔는데, 은이 세월에 검게 변해 지금은 어둡게 보입니다(2011년 MOA미술관의 조사로 은임이 확인되었습니다). 나무줄기에는 <b>다라시코미</b>(tarashikomi)를 썼습니다. 마르지 않은 층에 먹이나 물감을 떨어뜨려 번지고 고이게 하여 얼룩덜룩한 나무껍질을 표현하는 기법입니다. 평면적이고 장식적인 물과 사실적인 나무, 한 화면에 두 가지 보는 방식이 있습니다.</p>
      <p>고린은 <b>린파</b>(Rinpa, 고린의 “린”에서 따옴)라는 유파의 이름이 된 인물로, 이 장식적 양식은 앞선 화가 다와라야 소타쓰와 혼아미 고에쓰에게서 이어받은 것입니다. 이런 병풍은 부유한 상인과 사무라이의 방을 나누고 꾸몄습니다. 접으면 구도가 지그재그로 꺾이고 시냇물도 따라서 굽이칩니다.</p>
      <p>CED는 이 작품을 <i>거대한 파도</i>와 짝지어 비교하게 합니다. 그림은 병풍을 접었다 폅니다. ${red('red')} 홍매, ${blue('blue')} 시냇물.</p>`,
    cam: { target: [ST.korin, 1.5, 0.4], az: 0, el: 14, dist: 17 }, lit: 'redplum', look: {}, scene: 'korin',
    fig: "접고 펼쳐지는 병풍 두 틀",
  },
  {
    kicker: '8.1', title: "가나가와 앞바다의 큰 파도 아래", sub: "호쿠사이의 거대한 파도, 목판화",
    body: `
      ${plate(211)}
      <p class="lede">가쓰시카 호쿠사이의 연작 <i>후지산 삼십육경</i>(${M.WAVE.series}점, 이후 ${M.WAVE.series + M.WAVE.added}점) 중 하나인 <b>다색 목판화</b>로, 메트로폴리탄 미술관 소장본은 ${M.WAVE.h} × ${M.WAVE.w} cm입니다.</p>
      <p>거대한 파도가 노 젓는 사람들이 탄 배 세 척 위로 말려 올라가며, 마루가 발톱 같은 거품으로 부서집니다. 멀리 작게 <b>후지산</b>이 그 아래에 앉아 있고, 앞쪽의 작은 파도가 후지산의 원뿔 모양을 되풀이합니다. 수평선은 낮고 공간은 호쿠사이가 유럽 판화에서 배운 서양식으로 물러나는데, 선, 평면 채색, 무늬는 일본의 것으로 남아 있습니다.</p>
      <p>목판화(<b>우키요에</b>, “떠다니는 세상의 그림”)는 팀의 작업이었습니다. 화가가 밑그림을 그리고, 조각가가 색마다 판을 새기고, 인쇄공이 순서대로 먹을 묻혀 찍고, 출판업자(여기서는 니시무라야 요하치)가 돈을 대고 팔았습니다. 짙은 파랑은 네덜란드를 통해 수입된 합성 안료 <b>프러시안 블루</b>로, 일본에서 막 값이 싸졌습니다. 판화는 값이 쌌고 도시 관객을 위해 수천 장씩 만들었습니다. 처음에 약 천 장을 찍었고 모두 합쳐 약 팔천 장이었을 것입니다.</p>
      <p>영향은 서쪽으로 뻗었습니다. 일본이 교역을 열자 이런 판화가 유럽의 <b>자포니슴</b>(Japonisme)을 키웠습니다(드뷔시는 <i>La Mer</i>(1905)의 표지에 이 파도를 실었습니다). 그림: ${red('red')} 솟아오르는 모습으로 그려지는 파도, ${blue('blue')} 후지산.</p>`,
    cam: { target: [ST.wave, 1.8, 0], az: 0, el: 4, dist: 13 }, lit: 'wave', look: {}, scene: 'wave',
    fig: "파도, 그리고 그 아래의 후지산",
  },
  // ---------------- 8.2 Purpose and audience ----------------
  {
    kicker: '8.2', title: "산치 대탑", sub: "참배하며 도는, 사리를 모신 속이 찬 돔",
    body: `
      ${plate(192)}
      <p class="lede"><b>스투파</b>는 부처나 성스러운 스승의 사리 위에 쌓은 봉분입니다. 산치 대탑은 지름 ${M.SANCHI.d} m, 높이 ${M.SANCHI.h} m로, 기원전 3세기 마우리아 왕조의 아소카 황제 때 벽돌 봉분으로 시작했고, 2세기에 두 배로 키우고 돌로 덧씌웠으며, 기원전 1세기 무렵에 새겨진 문 ${M.SANCHI.gates}개를 얻었습니다.</p>
      <p>속이 찼습니다. 들어갈 수 있는 내부가 없습니다. 돔(<b>안다</b>, anda)은 단 위에 서 있고, 꼭대기에는 네모난 난간(<b>하르미카</b>)이 돌 일산 세 개(<b>차트라</b>, 존엄의 표시)가 달린 기둥을 에워쌉니다. 돌 난간(<b>베디카</b>)이 기단을 도는 길을 둘러싸고, 네 곳의 <b>토라나</b>(문)가 동서남북에 서 있습니다. 그 가로대에는 부처의 전생과 일생, 다산과 행운을 가져다주는 몸매 좋은 나무 정령(<b>약시</b>)이 새겨져 있습니다.</p>
      <p>이곳의 의례는 <b>프라닥시나</b>(pradakshina), 곧 돔을 늘 오른쪽에 두고 시계 방향으로 도는 걷는 명상입니다. 돔은 보통 세계의 산으로, 기둥은 세계의 축으로 해석합니다. 초기 부조에서는 부처 자신이 사람의 모습으로 나타나지 않고, 발자국, 빈 옥좌, 나무, 바퀴 같은 표지로 존재합니다.</p>
      <p>그림: ${red('red')} 동쪽 문으로 들어가 한 바퀴 도는 순례자, ${blue('blue')} 문들.</p>`,
    cam: { target: [ST.sanchi, 0.9, 0], az: 24, el: 32, dist: 20 }, lit: 'pilgrim', look: {}, scene: 'sanchi',
    fig: "시계 방향으로 한 바퀴",
  },
  {
    kicker: '8.2', title: "병마용", sub: "중국 최초의 황제를 지키는 군대",
    body: `
      ${plate(193)}
      <p class="lede">진시황제는 기원전 221년에 중국을 통일하고 스스로를 첫 황제라 불렀습니다. 시안 동쪽 그의 무덤 근처에서 ${A.found}년에 우물을 파던 농부들이 실물 크기의 흙 병사가 가득한 구덩이(세 곳 중 첫 번째)를 만났습니다. 세 구덩이 모두 합쳐 ${n0(A.figures)}점이 넘는 인물상이 있고, 1호갱만 해도 약 ${A.pit[0]} × ${A.pit[1]} m에 ${n0(A.pit1)}점 정도가 있을 것으로 추정합니다.</p>
      <p>병사들은 흙벽으로 나뉜 복도에 전투 대형으로 동쪽을 향해 서 있습니다. 궁수, 보병, 말이 끄는 전차, 지휘관이 있습니다. 각 상은 <b>틀</b>로 만든 부품(받침과 발, 다리, 몸통, 팔, 손, 머리)을 조립한 뒤 손으로 마무리하여 얼굴, 머리 모양, 옷차림이 저마다 다릅니다. 산업 규모의 <b>모듈식 생산</b>이면서도 개성을 낳은 것입니다. 밝은 색으로 채색했으나 지금은 대부분 벗겨졌고, 진짜 청동 무기를 들고 있었습니다.</p>
      <p>목적은 내세에서 황제를 섬기고 지키는 것이었으며, 거대한 능 단지의 일부입니다. 역사가 사마천은 700,000명의 노동자가 이를 지었다고 썼습니다. 봉분 자체는 한 번도 열린 적이 없습니다. 이 군대는 진나라의 증거입니다. 문자, 도량형, 화폐, 그리고 여기서는 병사까지 표준화했으며, 이만한 규모로 노동력을 동원하는 권력이 있었습니다.</p>
      <p>그림: 1호갱의 대열, 그리고 ${red('red')} 병사 한 점(키 약 ${A.m} m)이 부품에서 차례로 조립됩니다.</p>`,
    cam: { target: [ST.warriors + 0.6, 0.6, -1.0], az: 22, el: 28, dist: 20 }, lit: 'soldier', look: {}, scene: 'warriors',
    fig: "부품으로 만든 병사 한 점",
  },
  {
    kicker: '8.2', title: "대부인의 장례용 백화", sub: "관 위에 얹은 우주의 비단 지도",
    body: `
      ${plate(194)}
      <p class="lede">채색한 비단으로 만든 T자형 백화로, 길이 ${M.DAI.cm} cm이며 ${M.DAI.found}년에 창사 마왕퇴 1호묘에서 나왔습니다. 기원전 ${-M.DAI.died}년경에 죽은 대후의 아내 대부인 신추의 네 겹 관 가운데 가장 안쪽 관 위에 덮여 있었습니다. 숯과 점토로 밀봉된 시신은 놀랍도록 잘 보존된 채 발견되었습니다.</p>
      <p>아래에서 위로 세 세계를 읽습니다. 맨 아래는 <b>지하 세계</b>로, 물고기와 뱀 위에 선 거인이 땅을 떠받칩니다. 그 위는 <b>산 자의 세계</b>로, 제기를 늘어놓고 장례를 치르는 조문객들이 있습니다. 그다음 대부인 자신이 지팡이를 짚고 일산 아래 서 있으며, 뒤에는 시종들이, 앞에는 무릎 꿇은 이들이 있습니다. 옥 <b>벽(璧) 원반</b>에 용 두 마리가 꿰어 있어 세계들을 잇습니다. 맨 위 가로대에는 <b>천상</b>이 있습니다. 까마귀가 있는 해, 두꺼비가 있는 초승달, 뱀의 몸을 한 신, 수호신이 지키는 하늘의 문입니다.</p>
      <p>목적은 논쟁 중입니다. 장례 행렬에서 들고 간 깃발이라는 설, 영혼을 불러오는 그림이라는 설, 신선에게 가는 영혼의 여정을 안내하는 것이라는 설이 있습니다. 모두 죽은 이를 우주의 질서 속에 놓는데, 우주를 층층이 이어진 것으로 보는 한나라 중국의 관념입니다.</p>
      <p>그림: T자의 세 세계, ${blue('blue')} 벽 원반, ${red('red')} 대부인과 하늘로 오르는 그의 영혼.</p>`,
    cam: { target: [ST.dai, 2.6, 0], az: 0, el: 4, dist: 16 }, lit: 'lady', look: {}, scene: 'dai',
    fig: "한 장의 백화에 담긴 세 세계",
  },
  {
    kicker: '8.2', title: "도다이지", sub: "황제의 대불과 거대한 수호신들",
    body: `
      ${plate(197)}
      <p class="lede">${T.edict}년 쇼무 천황이 거대한 청동 불상을 명했고, 이를 모시기 위해 일본 전역 지방 사찰망의 정점에 나라의 도다이지가 세워졌습니다. 불상의 눈은 ${T.eye}년에, 멀리 인도에서 온 승려들도 참석한 법회에서 그려 넣었습니다.</p>
      <p>대불은 우주의 부처 <b>비로자나불</b>로, 앉은 모습이며 높이 약 ${T.buddha} m, 청동을 부분별로 주조했습니다. 그것을 모신 <b>대불전</b>(Daibutsuden)은 불타고 다시 지어졌는데, ${T.rebuilt}년에 완공된 지금의 건물은 너비가 약 ${T.wide} m로, 처음 것(약 ${T.wideOld} m)보다 좁습니다. 오랫동안 세계에서 가장 큰 목조 건물이었습니다. CED가 일본 건축에 대해 말하듯, 기와지붕을 얹은 목조는 중국의 모델을 따랐습니다.</p>
      <p>12세기 말에 다시 지은 남쪽의 큰 문(<b>난다이몬</b>)에는 높이 약 ${T.nio} m의 무서운 수호왕 <b>인왕</b>(Nio) 둘이 있습니다. ${T.nioYear}년에 운케이와 가이케이가 게이파와 함께 약 ${T.days}일 만에 깎았습니다. <b>조립 목조</b>(寄木造, yosegi-zukuri), 곧 여러 나무토막을 따로 깎아 조립하는 기법으로 만들어 팀이 빠르게 작업할 수 있었고 나무가 갈라지는 것도 막았습니다. 근육이 두드러진 사실적 표현은 가마쿠라 시대의 것입니다.</p>
      <p>목적: 황실의 후원이 불교를 국가 종교로 만들었고, 도다이지가 그 중심이었습니다. 그림: ${red('red')} 단면을 열어 보인 홀 안의 대불, 유령처럼 보이는 처음의 더 넓은 홀, ${blue('blue')} 문 안의 인왕.</p>`,
    cam: { target: [ST.todaiji, 2.0, 1.2], az: 32, el: 24, dist: 26 }, lit: 'buddha', look: {}, scene: 'todaiji',
    fig: "대불, 대불전, 수호신",
  },
  {
    kicker: '8.2', title: "락슈마나 사원", sub: "성소를 향해 산처럼 솟은 힌두 사원",
    body: `
      ${plate(200)}
      <p class="lede">카주라호의 비슈누 신전으로, 찬델라 왕 야쇼바르만이 짓기 시작해 비문에 따르면 그의 아들 당가 때인 ${M.LAK.year}에 봉헌되었다. 사암으로 지었으며 북방의 <b>나가라</b> 양식이다.</p>
      <p>힌두 사원은 신의 집이다. 참배자는 동쪽에서 높은 <b>기단</b>(자가티)에 올라, 입구 현관, 홀(<b>만다파</b>), 대회당, 전실을 지나 신상이 모셔진 어두운 <b>가르바그리하</b>, 곧 '자궁 방'에 이른다. 공간마다 지붕이 점점 높아져, 가장 높은 탑인 <b>시카라</b>가 성소 위에 솟고 그 둘레를 작은 첨탑들이 에워싼다. 마치 성스러운 산 메루나 카일라사 같은 산맥이다. 기단의 모서리에는 더 작은 사당 네 채가 서 있어 모두 다섯 채가 되는데, 이것이 <b>판차야타나</b> 평면이다.</p>
      <p>바깥벽에는 조각 띠가 둘러져 있다. 신들, 천상의 여인들, 연인상(<b>미투나</b>)이 있고, 그중 일부는 서로 껴안고 있어 상서로운 것이자 신과의 합일을 나타내는 이미지로 읽힌다. 예배는 <b>다르샨</b>, 곧 신을 보고 신에게 보이는 것이며 사당을 돌며 도는 것이다. 이 평면은 밝은 바깥세상에서 어두운 중심으로 이끈다.</p>
      <p>그림은 현관에서 탑까지 지붕을 차례로 오른다. ${red('red')} 성소와 그 시카라, ${blue('blue')} 네 모서리 사당.</p>`,
    cam: { target: [ST.lakshmana, 2.0, 0], az: 14, el: 16, dist: 26 }, lit: 'shikhara', look: {}, scene: 'lakshmana',
    fig: "성소를 향해 높아지는 지붕",
  },
  {
    kicker: '8.2', title: "계산행려도(산과 시내 사이의 나그네들)", sub: "범관의 웅장한 산수화",
    body: `
      ${plate(201)}
      <p class="lede">비단에 먹과 옅은 채색으로 그린 ${M.FAN.h} × ${M.FAN.w} cm의 족자로, 북송의 화가 범관의 작품이다. 범관은 산속에서 은둔하며 살았다고 전해진다(타이베이 국립고궁박물원).</p>
      <p>세 구역으로 구성되어 있다. 앞쪽에는 바위들이 가득하다. 중경에서는 나무들이 능선 위를 덮고 그 사이로 사찰 지붕이 보이며, 오른쪽 아래에는 작은 노새 행렬과 <b>나그네들</b>이 길을 따라 온다. 안개 띠가 시야를 가르고, 그 뒤에서 단 하나의 <b>웅장한 산</b>이 비단의 삼분의 이를 채우며 솟고, 가는 폭포가 그 벽면을 따라 떨어진다. 빗방울 같은 준법이 바위의 질감을 만든다. 단일한 시점은 없다. 앞쪽은 위에서 내려다보고 봉우리는 올려다본다.</p>
      <p>크기가 곧 의미이다. 사람은 작고 자연은 거대하며 질서가 있다. 이는 사람이 우주와 조화를 이룰 때 자리를 찾는다는 도가와 성리학의 우주관을 보여 주는 이미지이다. 산수화는 중국 회화의 주요 소재가 되었다. 범관의 서명은 1958년에야, 나그네들 옆 나뭇잎 사이에 숨겨진 채로 발견되었다.</p>
      <p>그림: ${blue('blue')} 산의 윤곽, ${red('red')} 산 아래의 나그네들.</p>`,
    cam: { target: [ST.fankuan, 2.5, 0], az: 0, el: 4, dist: 16 }, lit: 'travelers', look: {}, scene: 'fankuan',
    fig: "나그네들과 산",
  },
  {
    kicker: '8.2', title: "춤의 왕 시바", sub: "나타라자: 행렬용 촐라 청동상",
    body: `
      ${plate(202)}
      <p class="lede">시바는 불의 고리 안에서 우주를 창조하고 파괴하는 환희의 춤을 춘다. 이 <b>주조 청동상</b>은 남인도 타밀나두의 촐라 왕조 때 <b>납형 주조</b>(밀랍 주조)로 만들어졌으며, 메트로폴리탄 미술관의 것은 높이가 68.3 cm이다.</p>
      <p>모든 요소가 도상이다. 위쪽 오른손에는 작은 북(<b>다마루</b>)이 있고, 그 소리가 창조한다. 위쪽 왼손에는 파괴하는 불이 있다. 아래쪽 오른손은 “두려워 말라”는 뜻의 <b>아바야</b> 무드라로 들어 올렸다. 아래쪽 왼손은 몸을 가로질러 들어 올린 왼발을 가리키며, 그 발은 해탈을 베푼다. 오른발은 무지의 난쟁이 <b>아파스마라</b>를 밟고 있다. 춤의 속도에 머리카락이 휘날리고 강의 여신 강가가 그 속에 붙잡혀 있다. 불의 고리(<b>프라바만달라</b>)는 우주 그 자체이다.</p>
      <p>이런 청동상은 <b>행렬용</b>이었다. 축제일에 옷을 입히고 화환을 걸어 장대에 얹어 사원 밖으로 모시고 나가, 모두가 신을 볼 수 있게(<b>다르샨</b>) 했다. CED가 강조하는 점은 힌두교의 실천이 도상적이어서 신상이 예배의 중심이라는 것이다. 이 춤은 치담바람 사원과 연결된다.</p>
      <p>그림: ${red('red')} 춤추며 흔들리는 시바, ${blue('blue')} 불의 고리.</p>`,
    cam: { target: [ST.nataraja, 1.9, 0], az: 0, el: 6, dist: 15 }, lit: 'shiva', look: {}, scene: 'nataraja',
    fig: "불의 고리 속의 춤",
  },
  {
    kicker: '8.2', title: "산조 궁전 야습", sub: "오른쪽에서 왼쪽으로 읽는 일본의 전쟁 두루마리",
    body: `
      ${plate(203)}
      <p class="lede">종이에 먹과 채색으로 그린 <b>두루마리</b>로, 그림은 높이 ${M.SANJO.h} cm, 길이 ${M.SANJO.w} cm이다(보스턴 미술관). 헤이지 시대의 사건들을 그린 그림 두루마리에서 나온 것으로, 사건이 있고 약 백 년 뒤인 가마쿠라 시대에 그려졌다.</p>
      <p>${M.SANJO.attack}(헤이지 1년 십이월) 밤, 후지와라노 노부요리와 그의 미나모토 동맹군이 교토의 산조 궁전을 공격해 불을 지르고 고시라카와 상황을 끌고 갔다. 두루마리는 <b>오른쪽에서 왼쪽으로</b> 읽으며, 한 팔 길이만큼씩 펼친다. 수레와 말 탄 이들이 달려 들어오고, 궁전이 불타며 그 지붕이 비스듬히 위에서 내려다보이고, 병사와 궁수와 죽은 이들이 그 둘레에 가득하다. 그다음 군대가 포로를 데리고 왼쪽으로 말을 몰아 나간다.</p>
      <p>양식은 일본풍 회화인 <b>야마토에</b>로, 밝은 색, 가는 선, 건물 안을 높은 사선 시점에서 들여다본 구도가 특징이다. 두루마리는 시간을 조절한다. 읽는 사람이 이야기를 순서대로 펼치며, 화재는 중앙에 놓인 절정이다. 관객은 조정과 무사 지배층이었고, 가마쿠라 막부 이래 수 세기 동안 일본을 다스린 사무라이의 부상을 기념한다.</p>
      <p>그림은 두루마리를 오른쪽 끝에서 펼친다. ${red('red')} 불타는 궁전, ${blue('blue')} 떠나는 기수들.</p>`,
    cam: { target: [ST.sanjo + 0.5, 0.4, 0.2], az: 0, el: 58, dist: 10 }, lit: 'fire', look: {}, scene: 'sanjo',
    fig: "한 번에 한 팔 길이씩",
  },
  {
    kicker: '8.2', title: "자금성", sub: "세계의 축 위에 놓인 황제의 궁전",
    body: `
      ${plate(206)}
      <p class="lede">베이징의 황궁으로, 수도를 이곳으로 옮긴 명의 영락제를 위해 ${F.from}–${F.to}에 지어졌고, 마지막 황제가 퇴위할 때까지 명과 청의 황제 ${F.emperors}명이 살았다. 폭 ${F.moat} m의 해자와 높이 ${F.wall} m의 성벽 안쪽으로 ${F.long} × ${F.wide} m를 차지하며, 1925년부터 고궁박물원이다.</p>
      <p>황제의 허락 없이는 누구도 들어갈 수 없었기에 “금지된” 성이라 불렸다. 모든 것이 엄격한 <b>남북 축</b> 위에 배치되어 있으며, 통치자는 남쪽을 향해야 한다는 중국 의례를 따른 것이다. 방문객은 U자형 <b>오문</b>으로 들어와 큰 뜰들을 가로질러 <b>외조</b>에 이르렀다. 외조에는 국가의 세 전각이 있고, 가장 큰 것은 옥좌가 있는 <b>태화전</b>으로 삼층 대리석 기단 위에 높이 솟아 있다. 그 뒤에 <b>내정</b>, 곧 거처와 어화원이 있었다. 곁 전각들은 축의 양쪽에 거울처럼 짝을 이루어 되풀이된다.</p>
      <p>이 배치는 유교적 위계를 나타내며, CED는 이를 중국의 특징으로 꼽는다(“위계적이고 차별화된 사회”). 문, 뜰, 계단 하나하나가 방문객을 세상의 중심에 있는 천자인 황제에게 한 걸음씩 가까이 데려간다. 황색 유약 기와는 황제에게만 허용되었고, 전각의 크기, 지붕 용마루 위 조각상의 수, 기단의 높이가 신분을 나타냈다.</p>
      <p>그림: ${red('red')} 축과 그 위를 남쪽에서 북쪽으로 걷는 방문객, ${blue('blue')} 해자.</p>`,
    cam: { target: [ST.forbidden, 0, 0.4], az: 18, el: 52, dist: 30 }, lit: 'axis', look: {}, scene: 'forbidden',
    fig: "문에서 정원까지, 축을 따라",
  },
  {
    kicker: '8.2', title: "안위안으로 가는 마오 주석", sub: "모든 집을 위한 포스터가 된 그림",
    body: `
      ${plate(212)}
      <p class="lede">문화대혁명이 한창이던 ${M.MAO.year}에 학생 류춘화는 광부들을 조직하려고 ${M.MAO.walk}에 장시의 안위안 탄광으로 걸어가는 젊은 마오쩌둥을 그렸다. 이 유화는 <b>컬러 석판화</b>로 복제되었으며, 약 ${M.MAO.copies / 1e6}백만 장이 인쇄된 것으로 보도되었다.</p>
      <p>마오는 긴 학자풍 두루마기를 입고 주먹을 쥔 채, 기름종이 우산을 겨드랑이에 끼고 고개를 든 모습으로 우리를 향해 성큼성큼 걸어온다. 우리는 구름과 산이 갈라지는 하늘을 배경으로 그를 아래에서 올려다본다. 그는 젊고, 침착하고, 단호하며, 거의 빛이 나는 듯하다. 양식은 소련에서 온 아카데믹하고 자연주의적인 방식인 <b>사회주의 리얼리즘</b>으로, 누구나 한눈에 읽을 수 있게 만든 것이다.</p>
      <p>목적은 정치적이었다. 이 이미지는 마오를 1922년 안위안 파업의 중심에 놓았는데, 이 이야기는 본래 당시 숙청되던 그의 경쟁자 류사오치와 조직가 리리싼의 공으로 돌려졌던 것이다. 수억 장이 인쇄되어 집, 사무실, 학교에 붙었고 배지와 우표에도 쓰였으며, 종교 성상이 신앙을 돕듯 마오 숭배에 쓰였다. CED는 이 작품을 목적과 관객의 관점에서 다루는 작품으로 꼽는다.</p>
      <p>그림: ${red('red')} 포스터 속의 마오, ${blue('blue')} 쌓여 가는 인쇄물, 한 장이 ${M.MAO.copies / 30 / 1e6}백만.</p>`,
    cam: { target: [ST.mao - 0.4, 1.9, 0], az: 0, el: 6, dist: 20 }, lit: 'mao', look: {}, scene: 'mao',
    fig: "하나의 이미지, 구억 번",
  },
  // ---------------- 8.3 Interactions within and across cultures ----------------
  {
    kicker: '8.3', title: "룽먼 석굴", sub: "강가 절벽에 새긴 불교 조각",
    body: `
      ${plate(195)}
      <p class="lede">뤄양 남쪽 이허강 양안에 약 1킬로미터에 걸쳐 이어진 석회암 절벽에, 장인들은 북위가 이곳으로 수도를 옮긴 493년부터 송대까지 동굴과 감실 ${n0(L.caves)}개를 파고 불상 약 ${n0(L.statues)}점과 비문 ${n0(L.inscriptions)}개를 새겼다.</p>
      <p>가장 큰 것은 노천의 <b>봉선사</b>로, 당 황제 고종을 위해 조성되어 ${L.done}에 완성되었다. 앉아 있는 <b>비로자나</b>불은 높이가 ${L.vairocana} m이며 한가운데에 앉아 있고, 양옆에 승려 제자 둘, 관을 쓴 <b>보살</b> 둘, 천왕 둘, 사나운 수호신 둘이 늘어서 있다. 모두 아홉 존상으로, 고요한 부처에서 바깥쪽의 근육질 수호신으로 갈수록 크기와 평온함이 차례로 줄어드는 <b>크기의 위계</b>를 이룬다. 측천무후가 화장품 비용에서 20,000관의 돈을 보탰다고 전해진다.</p>
      <p>이 유적의 핵심은 <b>상호작용</b>이다. 석굴 불교 사원은 인도에서 중앙아시아를 거쳐 <b>비단길</b>을 따라 중국에 들어왔다. 앞선 북위의 불상은 날씬하고 추상적이지만, 당의 비로자나불은 풍만하고 둥글며 자연스럽다. 인도와 중앙아시아의 원류를 중국이 종합한 것이며, 그 도상은 다시 한국과 일본에 전해졌다(도다이지의 비로자나불과 비교해 보라). CED는 룽먼, 보로부두르, 타지마할을 잇는 개념도를 제안한다.</p>
      <p>그림: 감실이 늘어선 절벽 속의 열린 동굴. 막대가 각 줄을 차례로 재는데, ${red('red')} 부처 옆에서, ${blue('blue')} 양 끝의 수호신 옆에서 잰다.</p>`,
    cam: { target: [ST.longmen, 3.2, 0], az: 0, el: 12, dist: 34 }, lit: 'vairocana', look: {}, scene: 'longmen',
    fig: "크기로 서열을 매긴 아홉 존상",
  },
  {
    kicker: '8.3', title: "보로부두르 사원", sub: "나선으로 오르는 불교의 산",
    body: `
      ${plate(198)}
      <p class="lede">Built by the Sailendra dynasty in central Java over a natural hill, about 123 m square at the base: ${B.square} square terraces and 3 round ones, ${B.buddhas} Buddha statues and ${n0(B.panels)} relief panels, the largest Buddhist monument in the world.</p>
      <p>It is a stupa and a <b>mandala</b>, a diagram of the cosmos, climbed in stages. The pilgrim walks each terrace <b>clockwise</b> before going up, through three realms: the foot, <b>Kamadhatu</b>, the world of desire, whose reliefs of cause and effect were later covered by an added base; the square galleries, <b>Rupadhatu</b>, the world of forms, walled with narrative reliefs of the Buddha’s lives and teaching; and the round terraces, <b>Arupadhatu</b>, the formless world, open to the sky, where ${M.STUPAS} perforated stupas (${B.round.join(', ')}) each hold a seated Buddha half seen through the stone lattice. At the summit, a great closed stupa.</p>
      <p>Borobudur shows Indic religion grafted onto Southeast Asia: Indian Buddhism, carried along the monsoon sea routes, built in Javanese volcanic stone by a local dynasty. Abandoned and overgrown, it was cleared in the 19th century and restored from 1975 to 1982 with UNESCO.</p>
      <p>The figure: ${red('red')} a pilgrim climbing round each level, ${blue('blue')} the ${M.STUPAS} stupas.</p>`,
    cam: { target: [ST.borobudur, 1.6, 0], az: 28, el: 34, dist: 30 }, lit: 'climber', look: {}, scene: 'borobudur',
    fig: "층마다 돌고, 그다음에 위로",
  },
  {
    kicker: '8.3', title: "앙코르 와트와 앙코르 톰", sub: "크메르의 사원 산과 그 옆의 도시",
    body: `
      ${plate(199)}
      <p class="lede">앙코르는 캄보디아 크메르 제국의 수도였다. 가장 위대한 사원인 <b>앙코르와트</b>는 12세기 전반에 수리야바르만 2세를 위해 지어졌으며 힌두교의 신 비슈누에게 봉헌되었다.</p>
      <p>이 사원은 힌두교 우주의 모형인 <b>사원산</b>이다. 세상을 둘러싼 바다인 폭 ${G.moat} m의 해자가 전체를 에워싸며, 그 바깥 가장자리는 약 ${G.site[0]} × ${G.site[1]} km이고, 안쪽의 바깥 담은 ${n0(G.wall[0])} × ${n0(G.wall[1])} m이다. 회랑 세 겹이 하나씩 안쪽으로, 위로 솟아 있고, <b>오점형</b>(네 모서리와 중앙)으로 선 탑 다섯 기는 <b>메루산</b>의 다섯 봉우리를 상징하며, 중앙 탑의 높이는 약 ${G.tower} m이다. 특이하게 죽음과 연결되는 방향인 <b>서쪽</b>을 향하고 있어, 왕의 장례 사원이기도 했음을 시사한다. 회랑에는 긴 부조가 새겨져 있으며, 그중 약 49 m에 이르는 <b>젖의 바다 휘젓기</b>에서는 신들과 악마가 커다란 뱀을 잡아당겨 바다에서 불사의 영약을 휘저어 낸다.</p>
      <p>그 세기 후반에 자야바르만 7세가 한 변이 3 km인 성곽 도시 <b>앙코르톰</b>을 지었고 그 중심에 바욘 사원이 있다. 그는 대승 <b>불교도</b>였으며, 이 사원의 탑에는 거대한 얼굴이 새겨져 있는데 보살 관세음, 왕, 또는 둘 다를 나타내는 것으로 읽힌다. 앙코르는 동남아시아 궁정이 받아들여 바꾼 인도의 종교들과, 한 도시 안에서 이루어진 힌두교에서 불교로의 후원 전환을 보여 준다.</p>
      <p>그림은 바깥에서 안쪽으로 사원을 쌓아 올린다. ${blue('blue')} 해자, ${red('red')} 탑 다섯 기(사원을 축척대로 보여 주며, 담과 해자는 안쪽으로 당겨 놓았다).</p>`,
    cam: { target: [ST.angkor, 0.6, 0], az: 20, el: 40, dist: 38 }, lit: 'towers', look: {}, scene: 'angkor',
    fig: "바다, 담, 회랑, 봉우리",
  },
  {
    kicker: '8.3', title: "왕들보다 수피 샤이크를 더 좋아하는 자항기르", sub: "무굴 화첩을 위한 비치트르의 알레고리",
    body: `
      ${plate(208)}
      <p class="lede">종이에 수채화 물감, 금, 먹으로 그린 ${M.JAH.h} × ${M.JAH.w} cm의 그림으로, 무굴 황제 자항기르의 화첩을 위해 비치트르가 그렸다(프리어 미술관).</p>
      <p>자항기르는 모래가 다 떨어져 가는 <b>모래시계</b> 모양의 옥좌에 앉아 아지메르 치슈티 성지의 수피 셰이크 후세인에게 책을 건네려 몸을 돌린다. 아래에는 오스만 술탄과 유럽의 초상화를 본떠 그린 잉글랜드의 <b>제임스 I</b>이 기다리고, 맨 아래에는 그림을 든 비치트르 자신이 있다. 자화상이다. 자항기르의 머리 뒤에는 태양과 초승달이 합쳐진 거대한 <b>후광</b>이 있다. 유럽 미술의 날개 달린 큐피드인 푸토 네 명이 위에서 날고 모래시계 곁에도 앉아 있는데, 그곳의 명문은 황제의 천 년 치세를 기원한다.</p>
      <p>그 의미는 <b>알레고리</b>이다. 황제는 세속의 권력보다 영적 지혜를 택하며, 그의 통치는 모든 왕을 능가한다. 여러 원천이 섞여 있어 CED가 말하는 문화 간 상호작용에 해당한다. 페르시아 필사본 회화, 인도의 초상화, 그리고 상인, 선교사, 잉글랜드 대사 토머스 로 경이 가져온 유럽의 판화와 그림에서 온 후광, 푸토, 입체 표현, 자연주의적 초상이다. 무굴 회화는 학식 있는 소규모 궁정 관객이 손에 들고 감상하도록 만들어졌다.</p>
      <p>그림: ${red('red')} 황제에게서 셰이크에게로 건네지는 책, ${blue('blue')} 그가 지나치는 왕들.</p>`,
    cam: { target: [ST.jahangir, 2.1, 0], az: 0, el: 4, dist: 15 }, lit: 'book', look: {}, scene: 'jahangir',
    fig: "책이 셰이크에게 건너감",
  },
  {
    kicker: '8.3', title: "타지마할", sub: "낙원의 정원에 있는 무덤",
    body: `
      ${plate(209)}
      <p class="lede">무굴 황제 샤 자한은 열네 번째 아이를 낳다가 ${M.TAJ.died}에 세상을 떠난 아내 뭄타즈 마할을 위해 아그라에 이 무덤을 지었다. 공사는 건축가 우스타드 아흐마드 라호리의 지휘 아래 ${M.TAJ.from}부터 ${M.TAJ.to}까지 이어졌다.</p>
      <p>무덤은 흰 <b>마크라나 대리석</b>으로 지었고 꽃무늬로 준보석을 상감했으며(<b>피에트라 두라</b>), 아치형 출입구(<b>피슈타크</b>) 둘레에는 쿠란 구절을 검은 돌로 상감했다. 글자는 위로 갈수록 커져서 아래에서 보면 같은 크기로 읽힌다. 북 위에 얹은 구근 모양 돔, 네 개의 돔 지붕 정자(차트리), 테라스 모퉁이의 네 첨탑이 윤곽을 이루며, 꼭대기 장식까지 약 ${M.TAJ.h} m이다. 모스크와 똑같은 손님용 건물이 양옆에 있다.</p>
      <p>무덤은 <b>차르바그</b>의 북쪽 끝에 서 있다. 차르바그는 물길로 네 부분으로 나눈 정원으로, 네 개의 강이 흐르는 이슬람의 낙원 이미지이다. 특이하게 무덤은 정원 한가운데가 아니라 야무나강가의 가장자리에 있다. 역사가 웨인 베글리는 이 단지 전체가 최후의 심판일의 낙원 모형이며 무덤은 신의 옥좌를 나타낸다고 주장했다. 이란과 중앙아시아에서 온 이슬람의 형태(돔, 정원 무덤, 서예)가 인도의 형태(차트리, 상감 공예)와 결합한 CED의 사례이다.</p>
      <p>그림: ${blue('blue')} 정원의 물, ${red('red')} 방문객이 남문에서 걸어 들어올 때 멀리 끝에 있는 무덤.</p>`,
    cam: { target: [ST.taj, 0.6, -1.2], az: 0, el: 30, dist: 22 }, lit: 'tomb', look: {}, scene: 'taj',
    fig: "정원 끝의 무덤",
  },
  // ---------------- 8.4 Theories and interpretations ----------------
  {
    kicker: '8.4', title: "료안지", sub: "누구도 한눈에 볼 수 없는 선종의 마른 정원",
    body: `
      ${plate(207)}
      <p class="lede">교토 선종 사찰 료안지의 석정으로, 고무래질한 흰 자갈 약 ${M.RYO.w} × ${M.RYO.d} m 위에 이끼 속에 놓인 다섯 무리의 바위 ${M.RYO.rocks}개(${M.RYO.groups.join(', ')})가 있고, 기름을 섞은 점토로 만든 낮은 흙담은 기름이 스며 나오면서 세월에 얼룩졌다.</p>
      <p>이것은 “마른 풍경”이라는 뜻의 <b>가레산스이</b>이다. 물은 자갈로 나타내며, 매일 고무래질한 선이 각 바위 무리를 고리처럼 둘러싼다. 주지 거처의 툇마루에 앉아서 <b>명상</b>을 돕도록 감상하게 되어 있고, 정원 안을 걷지 않는다. 툇마루 어느 지점에서든 적어도 바위 하나는 가려져, 누구도 ${M.RYO.rocks}개를 한꺼번에 볼 수 없다.</p>
      <p>해석은 CED의 8.4에서 다루는 요점이며 계속 바뀐다. 시내나 바다 속의 섬, 새끼들을 데리고 강을 건너는 호랑이 어미, 구름 위의 산봉우리, 또는 순수한 추상으로, 현대 비평가들이 흔히 추상 미술에 비교하며 보는 방식이다. 연대조차 확실하지 않다. 사찰은 1450년에 창건되어 화재 뒤 재건되었고, CED는 c. 1480으로 보며, 지금의 설계는 18세기의 것으로 추정된다. 선의 실천이 그러하듯 정원은 하나의 의미를 정해 두지 않는다.</p>
      <p>그림: 툇마루를 따라 움직이는 관람자, ${blue('blue')} 보이는 바위로 향하는 시선, ${red('red')} 그 자리에서 가려진 바위. (바위의 위치는 측량이 아니라 규칙이 성립하도록 만든 도식이다.)</p>`,
    cam: { target: [ST.ryoanji, 0, 0.5], az: 180, el: 44, dist: 42 }, lit: 'rocks', look: {}, scene: 'ryoanji',
    fig: "열네 개는 보이고 하나는 숨겨짐",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).artist, work(n).place, work(n).culture].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });
const P = (text, facts = () => []) => ({ text, facts });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  // the crown
  band: P("머리띠: 얇은 금판을 오려 두드려 무늬를 내고 꼬은 철사에 금 장식과 옥을 달았다.", () => [['height', `${M.CROWN.cm} cm`]]),
  trees: P("나무를 양식화한 세 개의 곧은 장식이 층층이 가지를 뻗는다. 땅과 하늘을 잇는 세계수로 읽힌다.", () => [['uprights', `${M.CROWN.trees}`]]),
  antlers: P("뒤쪽의 사슴뿔 모양 곧은 장식 둘: 사슴은 신라 샤머니즘에서 신성한 동물이다.", () => [['uprights', `${M.CROWN.antlers}`]]),
  jades: P("곡옥(곡 모양 옥): 관이 움직일 때마다 반짝이도록 매달았다.", () => [['stone', 'jade']]),
  // the vases
  dragons: P("각 병의 몸통을 감싼 구름 사이의 발톱이 네 개인 용: 굽기 전의 흙에 코발트로 그리고 유약을 입혔다.", () => [['technique', "유약 아래 코발트"]]),
  inscription: P(`명문: 장원진이 이 한 쌍을 후징이 장군의 도교 사원에 바쳤으며, 날짜는 ${M.VASES.year}에 해당한다.`, () => [['date', `${M.VASES.year}`]]),
  vaseL: P(`데이비드 화병 중 하나: 백자, 높이 약 ${M.VASES.cm} cm, 코끼리 머리 모양 손잡이.`, () => [['height', `약 ${M.VASES.cm} cm`]]),
  vaseR: P(`한 쌍의 다른 화병: 1935년에 퍼시벌 데이비드 경이 다시 하나로 모았다.`, () => [['height', `약 ${M.VASES.cm} cm`]]),
  // Sin Sukju
  sitter: P("관복을 입고 전신을 드러내며 앉은 신숙주: 날개 달린 사모, 관복, 발받침, 무늬 있는 돗자리.", () => [['lived', `${M.SUKJU.born}–${M.SUKJU.died}`]]),
  badge: P("흉배: 구름 사이의 한 쌍의 새를 수놓은 네모난 장식으로, 문관의 품계를 나타낸다.", () => [['shows', 'rank']]),
  triangle: P("앉은 몸은 중앙 축 위의 넓은 삼각형을 이룬다. 안정, 위엄, 유교적 예법.", () => [['composition', "정면, 대칭"]]),
  // Korin
  screens: P(`두 폭 병풍 한 쌍, 각각 ${M.KORIN.h} × ${M.KORIN.w} cm, 종이에 금박.`, s => [['opened', `${Math.round(100 * M.foldU(M.U(s, 'korin')))}%`]]),
  whiteplum: P("왼쪽 병풍의 늙은 흰 매화: 줄기에 타라시코미 기법으로 얼룩무늬를 냈다.", () => [['technique', 'tarashikomi']]),
  redplum: P("오른쪽 병풍의 어린 붉은 매화: 시내 쪽으로 솟았다가 구부러진다.", () => [['screen', 'right']]),
  streamR: P("시내의 오른쪽 둑: 아래쪽 가장자리로 갈수록 넓어지며, 같은 은박이지만 지금은 어둡다.", () => [['material', "은박(변색됨)"]]),
  stream: P("시내: 은박에 소용돌이 띠 무늬를 넣었으며 변색으로 검게 되었다. 자연주의적으로 그린 나무와 대비되는 평면적이고 장식적인 표현.", () => [['material', "은박(변색됨)"]]),
  // the wave
  wave: P("큰 파도: 왼쪽에서 솟아올라 배들 위에서 발톱 같은 물보라로 부서지는 곡선.", s => [['drawn', `${Math.round(100 * M.waveDraw(M.U(s, 'wave')))}%`]]),
  fuji: P("멀리 눈 덮인 작은 후지산: 파도의 골에 둘러싸여 있으며 연작의 주제이다.", () => [['series', `${M.WAVE.series}경, 그다음 ${M.WAVE.series + M.WAVE.added}`]]),
  boats: P("빠른 배 세 척(오시오쿠리부네): 노 젓는 이들이 파도 아래에서 몸을 낮게 굽히고 있다.", () => [['boats', '3']]),
  // Sanchi
  stupa: P(`대탑: 단 위의 속이 꽉 찬 돔(안다), 그 위의 하르미카와 세 개의 우산 모양 장식. 지름 ${M.SANCHI.d} m.`, () => [['diameter', `${M.SANCHI.d} m`], ['height', `${M.SANCHI.h} m`]]),
  railing: P("돌 난간(베디카): 기단 둘레의 길을 둘러싸며, 신성한 곳과 일상의 경계를 이룬다.", () => [['path', 'clockwise']]),
  gates: P("동서남북에 선 네 개의 문(토라나): 가로대에는 부처의 생애와 약시가 새겨져 있다.", () => [['gateways', `${M.SANCHI.gates}`]]),
  pilgrim: P("프라닥시나를 하는 순례자: 동쪽에서 들어와 시계 방향으로 걸으며, 탑이 늘 오른쪽에 있다.", s => [['bearing', `북쪽에서 동쪽으로 ${Math.round(M.walkBearing(M.U(s, 'sanchi')) % 360)}°`]]),
  // the army
  army: P(`갱 1의 행렬: 다져 쌓은 흙벽 사이에서 동쪽을 향해 서 있으며, 이 갱에는 약 ${M.n0(M.ARMY.pit1)}개의 병사상이 있는 것으로 추정된다.`, () => [["갱 1", `약 ${M.ARMY.pit[0]} × ${M.ARMY.pit[1]} m`], ["모든 갱", `${M.n0(M.ARMY.figures)} 초과`]]),
  soldier: P("병사 한 명: 틀로 찍은 부품을 조립해 손으로 마무리하여 같은 얼굴이 하나도 없다.", s => { const b = M.buildU(M.U(s, 'warriors')); return [["제자리에 놓인 부품", `${b.filter(x => x > 0.99).length} of ${M.PARTS.length}`]]; }),
  // Lady Dai
  heaven: P("가로대 속의 하늘: 까마귀가 있는 해, 두꺼비가 있는 초승달, 뱀의 몸을 한 신, 하늘의 문.", () => [['realm', 'heaven']]),
  lady: P("지팡이에 기대어 선 대부인과 그 뒤의 시종들, 앞에 무릎 꿇은 인물들.", () => [['died', `약 ${-M.DAI.died} BCE`]]),
  bi: P("옥 벽(璧) 원반: 용 두 마리가 꿰뚫고 지나가며 세계들을 잇는다.", () => [['object', "옥 원반"]]),
  funeral: P("산 자의 세계: 조문객들과 장례 제물을 담은 그릇들.", () => [['realm', 'earth']]),
  under: P("저승: 물고기와 뱀 위에 서서 땅을 떠받치는 거인.", () => [['realm', 'underworld']]),
  soul: P("깃발 그림을 하나의 방식으로 읽으면, 그녀의 영혼은 초상에서 하늘의 문을 지나 올라간다.", s => [['risen', `${Math.round(100 * M.soulU(M.U(s, 'dai')))}%`]]),
  // Todai-ji
  hall: P(`대불전, ${M.TODAI.rebuilt}에 재건: 폭 약 ${M.TODAI.wide} m, 나무 구조에 도자 기와 지붕.`, () => [['width', `약 ${M.TODAI.wide} m`]]),
  oldhall: P(`처음의 전각, 폭 약 ${M.TODAI.wideOld} m: 재건된 것은 더 좁았다.`, () => [['width', `약 ${M.TODAI.wideOld} m`]]),
  buddha: P(`대불, 비로자나불: 주조한 청동, 앉은 높이 약 ${M.TODAI.buddha} m, 눈은 ${M.TODAI.eye}에 그려 넣음.`, () => [['ordered', `${M.TODAI.edict}`], ['eye-opening', `${M.TODAI.eye}`]]),
  nandaimon: P("남대문, 12세기 말에 재건, 이층 구조.", () => [['gate', 'south']]),
  nio: P(`인왕 두 수호신, ${M.TODAI.nioYear}: 운케이, 가이케이, 게이파의 높이 약 ${M.TODAI.nio} m 조립식 목조상.`, () => [["새긴 해", `약 ${M.TODAI.days}일`]]),
  // Lakshmana
  platform: P("동쪽에서 계단으로 오르는 높은 기단(자가티): 사원을 도는 테라스.", () => [['faces', 'east']]),
  ...Object.fromEntries([0, 1, 2, 3].map(i => [`roof${i}`, P(`${M.LAK.roofs[i]}: 지붕이 앞의 것보다 한 단 높아지며 탑으로 이어진다.`, s => [['reached', `${Math.round(100 * M.riseU(M.U(s, 'lakshmana'))[i])}%`]])])),
  roofline: P("현관에서 탑까지, 메루산으로 솟아오르는 산맥처럼 하나씩 높아지는 지붕들.", s => [['at', (i => i ? M.LAK.roofs[i - 1] : "기단")(M.riseU(M.U(s, 'lakshmana')).filter(x => x > 0.5).length)]]),
  shikhara: P("가르바그리하: 시카라와 그 둘레의 첨탑 무리 아래, 비슈누의 신상을 모신 어두운 자궁실. 신들의 산이다.", () => [['dedicated', `${M.LAK.year} CE`]]),
  corners: P("기단 위의 모서리 사당 네 개: 본당과 함께 판차야타나 배치의 다섯 사당을 이룬다.", () => [['shrines', '4 + 1']]),
  // Fan Kuan
  foreground: P("아래쪽 가장자리의 바위들: 위에서 내려다본 가까운 곳.", () => [['zone', 'foreground']]),
  middle: P("중경: 능선 위의 나무들과 그 사이의 사찰 지붕.", () => [['zone', "중경"]]),
  mountain: P("안개 띠 뒤의 웅장한 산, 그 벽면을 따라 떨어지는 폭포: 비단의 삼분의 이.", () => [['size', `${M.FAN.h} × ${M.FAN.w} cm`]]),
  travelers: P("오른쪽 아래에 작게 보이는 나그네들과 노새들. 범관의 서명이 1958년에 그 옆에서 발견되었다.", () => [['found', `${M.FAN.found}`]]),
  // Nataraja
  pedestal: P("연꽃 받침과 기단: 청동상은 행렬에서 장대에 얹어 옮겼다.", () => [['use', 'processional']]),
  ring: P("불의 고리(프라바만달라): 시바의 춤이 창조하고 파괴하는 우주.", () => [['symbol', "우주"]]),
  shiva: P("시바 나타라자: 북(창조), 불(파괴), “두려워 말라”, 들어 올린 발을 가리키는 손(해탈).", () => [['arms', `${M.NATA.arms}`], ['medium', "주조 청동(납형 주조)"]]),
  apasmara: P("아파스마라, 시바의 오른발 아래 놓인 무지의 난쟁이.", () => [["상징함", 'ignorance']]),
  // Night Attack
  scroll: P(`두루마리, 오른쪽에서 왼쪽으로 읽음: 그림 ${M.SANJO.h} × ${M.SANJO.w} cm.`, s => [['read', `${Math.round(100 * M.scrollU(M.U(s, 'sanjo')))}%`]]),
  arrival: P("두루마리의 시작: 궁전을 향해 달려가는 수레와 기수들.", () => [['place', "오른쪽 끝"]]),
  fire: P(`불타는 산조 궁전, ${M.SANJO.attack}: 두루마리 중앙의 절정.`, () => [['attack', `${M.SANJO.attack}`]]),
  combat: P("뜰에서의 싸움: 궁수, 칼잡이, 죽은 이들.", () => [['style', 'yamato-e']]),
  riders: P("포로가 된 상황을 데리고 왼쪽으로 말을 몰아 떠나는 군대.", () => [['direction', 'leftward']]),
  rollers: P("두 개의 축: 왼손은 다음 장면을 펼치고 오른손은 지난 장면을 만다.", () => [['open', "약 한 팔 길이"]]),
  // the Forbidden City
  moat: P(`궁전을 두른 해자, 폭 ${M.FORB.moat} m.`, () => [['width', `${M.FORB.moat} m`]]),
  wall: P(`궁전의 성벽, 높이 ${M.FORB.wall} m, 모서리마다 망루.`, () => [['enclosed', `${M.FORB.long} × ${M.FORB.wide} m`]]),
  ...Object.fromEntries(M.AXIS.map(a => [a.key, P(`${a.name}: 축 위의 ${a.court}.`, () => [['part', a.court]])])),
  sides: P("거울처럼 짝을 이루는 곁 전각들: 배치의 대칭.", () => [['plan', 'symmetric']]),
  axis: P("남북 축: 문과 뜰 하나하나가 방문객을 황제에게 가까이 데려간다.", s => { const p = M.placeOn(M.walkZ(M.U(s, 'forbidden'))); return [['at', p.name], ['court', p.court]]; }),
  // Mao
  mao: P(`마오가 긴 두루마기에 우산을 들고 관람자를 향해 성큼성큼 걸어온다. 아래에서 올려다본 모습: ${M.MAO.year}의 그림.`, () => [["걷는 모습", `${M.MAO.walk}`]]),
  setting: P("그의 뒤의 산과 갈라지는 구름, 그리고 그를 우뚝 솟아 보이게 하는 낮은 지평선.", () => [['viewpoint', "아래에서"]]),
  copies: P(`인쇄물: 약 ${M.MAO.copies / 1e6}백만 장이 인쇄된 것으로 보도됨.`, s => [["지금까지 인쇄된 수", `${M.n0(Math.round(M.copiesU(M.U(s, 'mao')) * M.MAO.copies / 1e6))} million`]]),
  // Longmen
  cliff: P(`이허강의 석회암 절벽: 석굴과 감실 ${M.n0(M.LONG.caves)}개, 조상 약 ${M.n0(M.LONG.statues)}구.`, () => [['inscriptions', `${M.n0(M.LONG.inscriptions)}`]]),
  vairocana: P(`봉선사의 비로자나불: ${M.LONG.vairocana} m, ${M.LONG.done}에 완성.`, () => [['height', `${M.LONG.vairocana} m`]]),
  disciples: P("부처 가장 가까이에 선 제자 둘, 승려 가섭과 아난.", () => [['rank', 'second']]),
  bodhisattvas: P("관과 보석으로 장식한 보살 둘.", () => [['rank', 'third']]),
  kings: P("갑옷을 입은 천왕 둘.", () => [['rank', 'fourth']]),
  guardians: P("무리의 양 끝에 선, 근육질에 눈을 부릅뜬 수호신 둘.", () => [['rank', 'outermost']]),
  ranks: P("측정한 존상들: 부처가 가장 크고 바깥 줄로 갈수록 한 단계씩 작아져, 크기가 위계를 보여 준다.", s => [['risen', `${Math.round(100 * M.riseNine(M.U(s, 'longmen'))[0])}%`]]),
  // Borobudur
  kama: P(`${M.REALM3[0]}: 밑부분. 부조는 나중에 덧댄 기단에 가려졌다.`, () => [['realm', "3개 중 1"]]),
  rupa: P(`${M.REALM3[1]}: 사각 단과 부조 회랑.`, () => [["부조 패널", M.n0(M.BORO.panels)]]),
  arupa: P(`${M.REALM3[2]}: 하늘을 향해 열린 세 개의 원형 단, 꼭대기의 대스투파.`, () => [['realm', "3개 중 3"]]),
  stupas: P(`구멍 뚫린 스투파 ${M.STUPAS}기, ${M.BORO.round.join(', ')}, 각각 앉은 부처를 품고 있음.`, () => [['stupas', `${M.STUPAS}`], ["부처상 합계", `${M.BORO.buddhas}`]]),
  climber: P("오르는 순례자: 각 단을 시계 방향으로 돈 다음 다음 단으로 올라감.", s => { const v = M.climb(M.U(s, 'borobudur')); return [['level', `${v.lvl + 2}`], ['realm', M.REALM3[M.realmOf(v.lvl)].split(',')[0]]]; }),
  // Angkor
  ocean: P(`해자, 폭 ${M.ANGKOR.moat} m: 우주의 바다. 바깥 가장자리는 약 ${M.ANGKOR.site[0]} × ${M.ANGKOR.site[1]} km.`, () => [['width', `${M.ANGKOR.moat} m`]]),
  enclosure: P(`바깥 담, ${M.n0(M.ANGKOR.wall[0])} × ${M.n0(M.ANGKOR.wall[1])} m, 서쪽에서 들어감.`, () => [['faces', 'west']]),
  galleries: P("회랑 세 겹, 각각 앞의 것 안쪽 위에 놓임. 첫 번째 회랑에 긴 부조가 있다.", () => [['galleries', '3']]),
  towers: P(`오점형으로 선 탑 다섯 개, 메루산의 봉우리들. 가운데 탑은 약 ${M.ANGKOR.tower} m.`, () => [['towers', `${M.ANGKOR.towers}`], ['central', `약 ${M.ANGKOR.tower} m`]]),
  // Jahangir
  jahangir: P("모래시계 옥좌에 앉은 자항기르, 뒤에는 태양과 초승달의 후광.", () => [['size', `${M.JAH.h} × ${M.JAH.w} cm`]]),
  rulers: P("셰이크 아래에서 기다리는 오스만 술탄과 잉글랜드의 제임스 I.", () => [['figures', '2']]),
  shaikh: P("아지메르 치슈티 성지의 셰이크 후세인이 책을 받는다.", () => [['order', "치슈티"]]),
  bichitr: P("아래쪽에 그림을 든 비치트르의 자화상.", () => [['artist', "비치트르"]]),
  putti: P("유럽 미술에서 빌려 온 푸토 네 명: 둘은 위에서 날고, 둘은 모래시계 곁에 있음.", () => [['source', "유럽의 판화"]]),
  book: P("황제에게서 셰이크에게로 건너가는 책: 세속의 권력보다 영적 지혜를 택함.", s => [['handed', `${Math.round(100 * M.bookU(M.U(s, 'jahangir')))}%`]]),
  // Taj Mahal
  water: P("정원을 넷으로 나누는 물길과 그 중앙의 연못: 낙원의 강들.", () => [['plan', 'charbagh']]),
  charbagh: P("차르바그: 네 구역, 각 구역은 다시 넷으로 나뉨.", () => [['quarters', '4']]),
  tomb: P(`무덤: 피에트라 두라 상감을 한 흰 대리석, 꼭대기 장식까지 약 ${M.TAJ.h} m, 정원 북쪽 끝에 있음.`, () => [['built', `${M.TAJ.from}–${M.TAJ.to}`]]),
  minarets: P("테라스 모서리의 첨탑 네 개, 약간 바깥으로 기울어 있음.", () => [['minarets', '4']]),
  flank: P("서쪽의 모스크와 동쪽의 똑같은 손님용 건물.", () => [['plan', 'symmetric']]),
  visitor: P("남문으로 들어서는 방문객, 정원 전체 너머 앞쪽에 있는 무덤.", s => [['walked', `${Math.round(100 * M.tajWalk(M.U(s, 'taj')))}%`]]),
  // Ryoan-ji
  gravel: P(`고무래질한 흰 자갈, 약 ${M.RYO.w} × ${M.RYO.d} m: 각 바위 무리를 고리처럼 두르는 선으로 고무래질함.`, () => [['type', 'karesansui']]),
  earthwall: P("낮은 흙담, 기름을 섞은 점토로, 기름이 스며 나오며 얼룩짐.", () => [['sides', '2']]),
  veranda: P("주지 거처의 툇마루: 여기에 앉아서 정원을 본다.", () => [['view', 'seated']]),
  rocks: P(`다섯 무리의 바위 ${M.RYO.rocks}개(${M.RYO.groups.join(', ')}), 이끼 속에 놓임.`, s => [["보임", `${M.RYO.rocks - M.hiddenFrom(M.viewX(M.U(s, 'ryoanji'))).length} of ${M.RYO.rocks}`]]),
  sight: P("앉은 관람자와 시선: 어느 자리에서든 적어도 바위 하나는 다른 바위에 가려진다.", s => [['hidden', `${M.hiddenFrom(M.viewX(M.U(s, 'ryoanji'))).length}`]]),
};
