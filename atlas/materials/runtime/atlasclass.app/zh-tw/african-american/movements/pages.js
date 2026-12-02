// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js. Sources: the AP African American Studies CED
// (effective Fall 2024), Unit 4, for content and framing; quotations are public domain (US government works) with a URL,
// or a single short line from a later work, attributed.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US');
const law = s => M.LAW.find(e => e.short === s).y;
const org = k => M.BIG4.find(o => o.key === k);
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const miss = M.REG.find(r => r.st === 'Miss.');
const ratio = Math.round(M.WEALTH.white / M.WEALTH.black);

export const PAGES = [
  {
    kicker: '4.1–4.2', title: "黑人性運動、黑人主義與離散族群的團結", sub: "黑人自由運動走向全球",
    body: `
      <p class="lede">二次世界大戰前後的幾十年間，大西洋兩岸的非洲裔作家、藝術家與行動者主張，國內的種族主義與海外的殖民主義是同一個體系，非洲離散族群的人民應該團結起來一同抵抗。</p>
      <p><b>黑人性運動</b>（Négritude，法文意為「黑人性」）是 1930 年代到 1950 年代的政治、文化與文學運動，由來自加勒比海與非洲的法語作家在巴黎發起，其中有馬丁尼克的<b>艾梅·塞澤爾</b>與塞內加爾的<b>萊奧波爾·桑戈爾</b>。他們抗議殖民主義，也抗議被殖民者被迫同化於歐洲文化的壓力。同一時期，西語加勒比地區興起了<b>黑人主義</b>（Negrismo），頌揚非洲對拉丁美洲音樂、民俗、文學與藝術的貢獻；古巴詩人<b>尼古拉斯·紀廉</b>與非裔古巴畫家<b>威弗雷多·林</b>是其中最知名的人物，林的《叢林》（<i>The Jungle</i>，1943）把西非與中非面具般的臉孔放進了甘蔗田裡。</p>
      <p>這兩個運動都承襲了哈林文藝復興的<b>新黑人</b>運動，三者相互呼應。巴黎是個樞紐，非裔美國表演者、退伍軍人與作家在這裡遇見非洲人與加勒比人；<b>蘭斯頓·休斯</b>把法語與西班牙語詩人的作品翻譯成英文，串起了這些運動。<b>洛伊絲·梅洛·瓊斯</b>在那裡畫下<i>Les Fétiches</i>（1938）：五個來自不同非洲族群的面具，傳達出祖先傳承中的力量與庇護。這些運動共有文化自豪與政治解放的目標，但它們想像黑人性、想像自己與非洲的關係時，並不總是相同。</p>
      <p>在《論殖民主義》（<i>Discourse on Colonialism</i>，${M.DISCOURSE}）中，塞澤爾駁斥殖民主義使被殖民者文明化的說法；他與其他人主張，種族意識形態替殖民剝削、暴力與強迫勞動提供了正當理由。非裔美國人如<b>潔西·雷德蒙·福賽特</b>（NAACP 機關刊物 <i>The Crisis</i> 的文學編輯）則譴責種族主義與殖民主義是把非洲裔人民非人化的相連手段。</p>
      <p><b>黑人自由運動</b>（1940 年代中期到 1970 年代）包含結束吉姆·克勞法的<b>民權運動</b>，以及提升黑人意識與自豪感的<b>黑人權力運動</b>。它是跨國的。<b>迦納</b>在 ${M.GHANA} 年脫離英國獨立時，馬丁·路德·金恩、麥爾坎·X、瑪雅·安傑盧、波莉·默里，以及現代泛非主義之父 W.E.B. 杜波依斯都前往訪問。獨立慶典上，金恩請副總統理查·尼克森來阿拉巴馬看看，「我們正在那裡爭取黃金海岸此刻慶祝的同一種自由」。1960 年，喬·路易斯隨黑人代表團前往哈瓦那，向想逃離吉姆·克勞法的非裔美國遊客推廣古巴；1963 年，安傑盧、朱利安·梅菲爾德等人在美國駐阿克拉大使館外請願，聲援華盛頓大遊行並反對種族隔離（apartheid）。<b>${M.YEAR_OF_AFRICA}</b> 是「非洲之年」：有 ${M.yearOfAfrica().length} 個非洲國家宣布獨立。</p>
      <p>圖從 ${M.WORLD.from} 年走到 ${M.WORLD.to} 年：${red('red')} 隨著非洲與加勒比海國家擺脫歐洲統治而獨立逐步擴散；${blue('blue')} 是美國；灰色是早已獨立的黑人國家（海地、賴比瑞亞、衣索比亞）。弧線連接離散族群的各個據點，代表作家與行動者往來其間。</p>
      <table class="data">
        <tr><th>主題</th><th></th></tr>
        <tr><td>4.1–4.2</td><td>黑人性運動與黑人主義；反殖民主義與黑人政治思想</td></tr>
        <tr><td>4.3</td><td>第二次世界大戰：雙 V 運動與《退伍軍人安置法》</td></tr>
        <tr><td>4.4–4.5</td><td>種族隔離、布朗訴教育局案；紅線政策</td></tr>
        <tr><td>4.6–4.8</td><td>民權組織；女性的領導；藝術與自由</td></tr>
        <tr><td>4.9–4.14</td><td>黑人權力、黑人藝術、黑豹黨、黑就是美；黑人女性主義</td></tr>
        <tr><td>4.15–4.21</td><td>財富與代表性；多元性；音樂、影視、體育；科學；非洲未來主義</td></tr>
      </table>
      <p>第 4 單元約占 AP 考試的 20–25%。</p>`,
    cam: { target: [ST.world - 0.5, 0, 0.8], az: 0, el: 66, dist: 78 }, lit: 'independence', look: {}, scene: 'world',
    fig: "去殖民化與離散族群，1930–1990",
  },
  {
    kicker: '4.3', title: "雙 V 運動與《退伍軍人安置法》", sub: "海外的勝利，國內的勝利",
    body: `
      <p class="lede">美國參加二次世界大戰時，軍隊仍有種族隔離，但仍有超過兩百萬名非裔美國人登記服兵役或入伍，並在各軍種服役。</p>
      <p><b>塔斯基吉飛行員</b>（Tuskegee Airmen）在阿拉巴馬州的塔斯基吉受訓，是美軍第一批非裔美國飛行員；他們隸屬陸軍航空軍，在北非與歐洲作戰，因機身標記而被稱為「紅尾」（Red Tails）。瑪麗·麥克勞德·貝休恩與埃莉諾·羅斯福力爭黑人女性在陸軍婦女隊中的位置；<b>第 6888 中央郵政總局營</b>由查理蒂·亞當斯少校率領，${M.WAR.bn6888} 名女性負責整理積壓的、寄給駐歐美軍的郵件。</p>
      <p><b>雙 V。</b>${M.WAR.letter} 年，威奇托的自助餐廳員工詹姆斯·G·湯普森寫信給重要的黑人報紙《匹茲堡信使報》（<i>Pittsburgh Courier</i>），標題是〈我該為了活成「半個美國人」而犧牲嗎？〉。他提出<b>雙重勝利</b>：既要戰勝海外的法西斯，也要戰勝國內的吉姆·克勞法。<i>信使報</i>把它變成全國運動，版面上印著雙 V 標誌，還有別針與海報。黑人退伍軍人回國後為對抗種族隔離而奮鬥，有些人因穿著軍服而遭到攻擊。</p>
      <p><b>《退伍軍人安置法》</b>（G.I. Bill，${M.WAR.giBill}）以不分種族的字句寫成：所有退伍軍人，包括 ${M.WAR.veterans} 百萬名黑人退伍軍人，都能獲得大學學費補助、低利房貸與創業貸款。但它由各地執行，經手的是受吉姆·克勞法約束的州政府機構、大學與銀行。許多黑人退伍軍人得到的福利較少，甚至一無所得：被拒絕、受恐嚇、種族隔離的大學名額太少，以及遭不名譽退伍的比率較高，都是原因。${M.LOANS.year} 年，退伍軍人署在密西西比州 ${M.LOANS.cities} 座城市保證的 ${n(M.LOANS.total)} 筆住宅、事業與農場貸款中，只有 <b>${M.LOANS.black}</b> 筆給了黑人退伍軍人（<i>Ebony</i> 雜誌的調查，由歷史學家艾拉·卡茨內爾森引用）。這項在戰後造就了白人中產階級的法案，反而擴大了種族財富差距。</p>
      <p>圖為每一筆貸款放下一個方塊；${red("兩個紅色方塊")} 個獨立在旁。旁邊立著雙 V，${blue('blue')} 代表海外的勝利，${red('red')} 代表國內的勝利，上空還有一架紅尾教練機盤旋。</p>`,
    cam: { target: [ST.war + 0.1, 2.7, 0], az: 0, el: 10, dist: 36 }, lit: 'black', look: {}, scene: 'war',
    fig: "1947 年密西西比州的退伍軍人貸款",
  },
  {
    kicker: '4.4', title: "種族隔離與民權運動的起源", sub: "從「隔離但平等」到布朗案",
    body: `
      <p class="lede">Through the mid-twentieth century African Americans in the South and the North faced discrimination, violence and segregation in schools, housing, transportation and voting. The Civil Rights movement grew from the need to end segregation and to win federal protection for the rights promised by the Reconstruction Amendments and the Civil Rights Act of 1875.</p>
      <p>In <b>Plessy v. Ferguson</b> (${M.PLESSY}) the Supreme Court had upheld state segregation laws as long as facilities were “separate but equal.” They were never equal. The NAACP’s lawyers, led by Charles Hamilton Houston and then <b>Thurgood Marshall</b>, attacked the doctrine case by case, first in graduate and law schools (<i>Gaines</i>, ${law("蓋恩斯案")}; <i>Sweatt v. Painter</i>, ${law("斯威特訴潘特案")}), then in public schools. Five cases from Kansas, South Carolina, Virginia, Delaware and the District of Columbia were decided together as <b>Brown v. Board of Education</b>.</p>
      <p>On 17 May ${M.BROWN_Y} a unanimous Court held that state-sanctioned school segregation violated the Fourteenth Amendment’s equal protection clause: “Separate educational facilities are inherently unequal.” It cited social science, including the <b>doll test</b> of the psychologists <b>Mamie and Kenneth Clark</b>, in which many Black children preferred a white doll to a Black one: evidence of segregation’s harm to children’s self-esteem. Gordon Parks photographed the test in Harlem in ${law("娃娃實驗")}.</p>
      <!-- Brown v. Board of Education, 347 U.S. 483 (1954), opinion of the Court (public domain): https://www.archives.gov/milestone-documents/brown-v-board-of-education -->
      <p><b>Resistance.</b> Integration came slowly and against fierce opposition. In ${law("《南方宣言》")} 101 Southern members of Congress signed the Southern Manifesto against the decision. Some states cut funds to integrated schools while supporting white ones; some white families moved to suburbs or private academies; police were sometimes used to block integration, and Prince Edward County, Virginia, closed its public schools from ${law("學校關閉")} to 1964 rather than integrate. Many Black teachers in the South lost their jobs as schools merged. <b>De facto segregation</b>, by neighborhood rather than law, persisted.</p>
      <p>Students carried the decision into the schools: the <b>Little Rock Nine</b> at Central High School (${law('Little Rock Nine')}), escorted by federal troops after Arkansas’s governor called out the National Guard to keep them out; six-year-old <b>Ruby Bridges</b> in New Orleans (${law("露比·布里奇斯")}); James Meredith at the University of Mississippi (1962).</p>
      <p>The figure is the strip from ${M.BROWN.from} to ${M.BROWN.to}: ${red('red')} pins above it mark the fight against segregation, ${blue('blue')} pins below it segregation and resistance to integration. Behind it, from 1957, nine students walk from one school to the other.</p>`,
    cam: { target: [ST.brown, 1.0, -1.2], az: 0, el: 16, dist: 50 }, lit: 'timeline', look: {}, scene: 'brown',
    fig: "從普萊西案到《民權法案》",
  },
  {
    kicker: '4.5', title: "紅線政策與住房歧視", sub: "哪裡能累積財富，哪裡不能",
    body: `
      <p class="lede">對大多數美國家庭來說，房子是留給下一代的主要財富來源。整個二十世紀，非裔美國人被阻擋在房價上漲的地區之外，由此拉開的差距至今仍影響著黑人的財富。</p>
      <p>在 ${M.HOLC.maps} 年間，聯邦的<b>房主貸款公司</b>（HOLC）替 200 多座城市的社區評定放款風險等級。A 級塗成綠色（「最佳」），B 級藍色（「仍具吸引力」），C 級黃色（「明顯衰退」），D 級紅色（「危險」）。評估員經常只因為有黑人居民，就把社區標成紅色；1937 年費城與卡姆登的地圖，就是 CED 所展示的一例。<b>聯邦住宅管理局</b>的《承保手冊》（<i>Underwriting Manual</i>，${M.HOLC.fhaManual}）偏好種族限制性契約與種族隔離的社區。<b>紅線政策</b>（redlining）是以「危險」風險為藉口，不對某地區的黑人與其他有色人種提供房貸，在二十世紀中葉達到高峰。</p>
      <p>影響層層累積。沒有貸款，紅線地區的房屋就無法以公平條件買賣或修繕，房價也跟著落後。黑人社區往往公共交通、潔淨的水與空氣、公園、健康的食物與醫療都比較少，加深了種族之間的健康差距。公共交通不足時，非裔美國人經營<b>吉特尼</b>（jitney，像計程車一樣運作的小巴士），也成立自己的巴士公司。搬進資源充足的白人社區的黑人家庭，有時會遭到暴民圍攻。</p>
      <p>NAACP 在法庭與國會中對抗住房歧視，${M.HOLC.fairHousing} 年的《公平住房法》（<b>Fair Housing Act</b>）禁止買賣與租賃住房時的歧視。蘿蘭·韓斯貝瑞的劇作《陽光下的葡萄乾》（<b>A Raisin in the Sun</b>，${M.HOLC.raisin}），劇名取自蘭斯頓·休斯的詩〈哈林〉，描寫一個芝加哥黑人家庭在白人社區買下房子，卻被人出錢要求不要搬進去。</p>
      <p>圖是一座示意城市，按 HOLC 的方式分級：邊緣有 ${blue('blue')} 個 A 與 B 區塊，灰色是 C，河流與鐵道旁的舊核心區有 ${red('red')} 個 D 區塊。房貸只落在藍色區塊上，也只有這些區塊的價值會上升。</p>`,
    cam: { target: [ST.city, 0.4, 0.3], az: 22, el: 42, dist: 30 }, lit: 'gradeD', look: {}, scene: 'city',
    fig: "依放款分級的城市",
  },
  {
    kicker: '4.6', title: "主要的民權組織", sub: "四大組織與非暴力直接行動",
    body: `
      <p class="lede">民權運動把背景與觀點各異的非裔美國人團結在同一個目標下：終結種族歧視與不平等。四個全國性組織，也就是「四大組織」（Big Four）領導了它，並透過地方分會，把全國性運動化為成千上萬場地方行動。</p>
      <table class="data">
        <tr><th>組織</th><th>成立</th><th>以什麼聞名</th></tr>
        <tr><td>全國有色人種協進會（NAACP）</td><td>${org('naacp').y}</td><td>${org('naacp').how}；分會書記羅莎·帕克斯協助發起蒙哥馬利公車抵制運動（1955）</td></tr>
        <tr><td>種族平等會議（CORE）</td><td>${org('core').y}，芝加哥</td><td>${org('core').how}</td></tr>
        <tr><td>南方基督教領袖會議（SCLC）</td><td>${org('sclc').y}</td><td>${org('sclc').how}</td></tr>
        <tr><td>學生非暴力協調委員會（SNCC）</td><td>${org('sncc').y}</td><td>${org('sncc').how}</td></tr>
      </table>
      <p>他們的共同方法是<b>非暴力、直接行動、不分種族</b>：遊行、靜坐、訴訟、經濟抵制，以及運用大眾媒體。在〈非暴力與種族正義〉（1957）中，金恩說明非暴力抵抗源自基督教原則與聖雄甘地的榜樣。非暴力的抗議常遭暴力對待，有時也促使人們以武裝自衛回應。</p>
      <p><b>行動。</b>在<b>伯明罕兒童十字軍</b>（1963）中，領導者納入了不會因此丟掉工作或家園的孩子；電視上警察放狗、用消防水柱攻擊他們的畫面，震驚了美國與全世界。<b>為了工作與自由的華盛頓大遊行</b>（1963）由 A·菲利普·蘭道夫、<b>貝亞德·拉斯廷</b>（一位公開的同志顧問，有些領袖曾想把他排除在外）與民權、宗教、勞工團體的聯盟共同籌辦，吸引了超過 ${n(M.MARCH.crowd)} 人；金恩發表了「我有一個夢想」的演說，SNCC 的約翰·路易斯則要求保護人民免受種族暴力。<b>自由之夏</b>（1964）在密西西比州設立了 ${M.FREEDOM_SCHOOLS} 所自由學校，讓黑人居民為登記投票做準備；三名年輕行動者遭到殺害（一名非裔美國人、兩名猶太人），這件事激起了運動，並促成密西西比自由民主黨的成立。</p>
      <p><b>法律。</b><b>1964 年《民權法案》</b>終結了公共場所的法律上種族隔離，並禁止基於種族、膚色、宗教、性別或原國籍的歧視。<b>${M.VRA} 年《投票權法案》</b>在塞爾瑪遊行之後通過，禁止識字測驗等歧視性障礙，並派聯邦檢查員去替選民登記。密西西比州的黑人登記率在兩年內從 ${miss.before}% 升到 ${miss.after}%。</p>
      <p>圖呈現 ${M.ORGS.from} 到 ${M.ORGS.to} 年的運動：${blue('blue')} 條長條代表四個組織活躍的年份，圖釘代表各項行動，後方則是南方七州的黑人登記率，1965 年 3 月為灰色，1967 年為 ${red('red')}（美國民權委員會）。</p>`,
    cam: { target: [ST.orgs + 0.6, 2.2, -1.0], az: 0, el: 20, dist: 48 }, lit: 'after', look: {}, scene: 'orgs',
    fig: "四大組織與《投票權法案》",
  },
  {
    kicker: '4.7', title: "黑人女性的領導與草根組織", sub: "以群體為中心的領導，在地的力量",
    body: `
      <p class="lede">黑人女性是民權運動的核心領袖，儘管她們在運動的組織內部常面臨性別歧視。在黑人女性行動者悠久傳統的基礎上，艾拉·貝克與芬妮·盧·哈默等領袖堅持運動必須同時面對種族與性別歧視。</p>
      <p><b>艾拉·貝克</b>被稱為「民權運動之母」，她曾任職於 NAACP 與 SCLC，並於 ${M.WOMEN.snccFounded} 年協助學生創立 SNCC。她偏好草根組織與<b>以群體為中心的領導</b>（由許多地方領袖共同決策），而非圍繞一位魅力型人物的、以領袖為中心的組織。在談 SNCC 創立的文章〈比漢堡更重要〉（Bigger than a Hamburger，1960）中，她主張靜坐不只是爭取午餐櫃檯的一個座位：它要求非裔美國人完整地融入美國生活的每個層面。</p>
      <p><b>芬妮·盧·哈默</b>是密西西比州的佃農，因試圖登記投票而被趕出家園，後來成為 SNCC 的組織者與密西西比自由民主黨的領袖；人們記得她說過自己「受夠了」（sick and tired of being sick and tired）。<b>桃樂西·海特</b>領導全國黑人婦女理事會 ${M.WOMEN.heightYears} 年，並參與華盛頓大遊行的籌備。<b>塞普蒂馬·克拉克</b>開設公民學校，教成年人識字並通過選民測驗。1964 年，SNCC 的女性在一份立場文件〈運動中的女性〉（Women in the Movement）中，提出了女性在運動中的地位問題。</p>
      <p><b>南方之外。</b><b>葛洛莉亞·理查森</b>領導馬里蘭州的劍橋非暴力行動委員會，那是南方以外第一個由女性領導的民權組織；它推動了關於住房與工作的《劍橋條約》（${M.WOMEN.cambridge}）。在芝加哥，社區組織協調委員會先抗議學校的種族隔離，再抗議住房與就業歧視。${M.WOMEN.boycott} 年 2 月 3 日，<b>${n(M.WOMEN.boycotters)}</b> 名學生，幾乎占紐約市公立學校學生的一半，為抗議種族隔離而罷課，黑人與波多黎各家庭團結一致：這是美國史上單日規模最大的民權抗議。</p>
      <p>圖把兩種領導並排呈現：一個 ${blue('blue')} 的領袖，所有訊息都要經過他；以及一張 ${red('red')} 的在地組織者網絡，訊息可同時沿著許多方向傳遞。後方是罷課的人數逐漸填滿，每個小人代表 ${n(M.BOYCOTT_PER)} 名學生。</p>`,
    cam: { target: [ST.women, 0.4, -0.8], az: 0, el: 36, dist: 30 }, lit: 'group', look: {}, scene: 'women',
    fig: "以領袖為中心與以群體為中心",
  },
  {
    kicker: '4.8', title: "藝術、音樂與自由的政治", sub: "自由之歌與抗議藝術",
    body: `
      <p class="lede">黑人藝術家、詩人與音樂家讓爭取種族平等的奮鬥傳遍美國以外的地方，也加強了其他地方非洲裔後代的類似奮鬥。</p>
      <p><b>海外的詩人與表演者。</b>古巴詩人<b>尼古拉斯·紀廉</b>是黑人主義的重要聲音，他在中央高中事件後寫下〈小岩城〉（Little Rock，${M.SONGS.guillen}），為國外讀者把美國與拉丁美洲的反黑人種族主義連在一起。<b>約瑟芬·貝克</b>在法國成名，她公開批評一個在海外宣揚平等、在國內卻維持種族隔離的民主國家所持的雙重標準。</p>
      <p><b>抗議音樂。</b>爵士貝斯手<b>查爾斯·明格斯</b>寫了〈Fables of Faubus〉，諷刺阿肯色州州長奧維爾·佛巴斯，他在 ${M.SONGS.littleRock} 年動用國民兵阻擋學校整合。1959 年，哥倫比亞唱片不願發行附歌詞的版本，所以它以純演奏的形式問世；${M.SONGS.mingus} 年，明格斯錄製了附歌詞的〈Original Faubus Fables〉，以一唱一和嘲諷種族隔離。</p>
      <p><b>自由之歌。</b>信仰與音樂支撐著運動。自由之歌改編自黑人教會中的<b>聖詩、靈歌、福音歌曲與工會歌曲</b>，這些教會既給了運動聚會的場所，也給了它音樂。唱這些歌的多半是群體而非明星，在群眾大會、遊行途中、被捕時與牢房裡：它們團結了冒生命危險的行動者，以歌詞指引方向，並唱出對更公義未來的希望。金恩稱〈<b>我們終將勝利</b>〉（We Shall Overcome）為運動的聖歌，並在 ${M.SONGS.overcome} 年用這個題目發表了一場演說；〈Ain’t Gonna Let Nobody Turn Me Around〉是另一首愛唱的歌。在《我們為什麼不能等待》（<i>Why We Can’t Wait</i>，1964）中，金恩把自由之歌描述為「運動的靈魂」。</p>
      <p>圖是<b>一呼一應</b>（call and response），一種源自非洲音樂傳統、是自由之歌根源的模式：一位 ${red('red')} 的領唱者唱出一句，${blue('blue')} 的合唱團回應，一同昇高。後方的遊行者在路上歌唱。</p>`,
    cam: { target: [ST.songs, 0.6, -1.4], az: 0, el: 30, dist: 30 }, lit: 'chorus', look: {}, scene: 'songs',
    fig: "一呼一應",
  },
  {
    kicker: '4.9–4.12', title: "黑人權力、黑人藝術與黑就是美", sub: "自決、自衛與自豪",
    body: `
      <p class="lede">到了 1960 年代中期，有些非裔美國人認為，民權運動專注於整合、平等權利與非暴力，並沒有回應他們每天面臨的無力感與危險。許多人轉向<b>黑人權力</b>：自決、主張武裝自衛正當，以及植根於文化自豪的、轉變後的黑人意識。</p>
      <p><b>伊斯蘭國度</b>（Nation of Islam，NOI）於 ${M.POWER.noi} 年在底特律創立，${M.POWER.elijah} 年起由<b>以利亞·穆罕默德</b>在芝加哥領導，它把伊斯蘭的信仰與實踐，與自己的神話及黑人民族主義融合在一起。成員放棄自己的姓氏，常改用「X」，代表被奴隸制奪走的非洲姓名。反誹謗聯盟等組織批評 NOI 的領導人持反猶與恐同觀點，許多穆斯林領袖也不認為它是主流的穆斯林團體。它最著名的傳道人<b>麥爾坎·X</b>，呼籲非裔美國人建立自己的經濟、社會與政治機構，而不是把整合放在優先。在〈選票或子彈〉（The Ballot or the Bullet，${M.POWER.ballot}）中，他呼籲黑人去投票，並在政府不保護他們時自衛，援引第二修正案。他的思想有所轉變：他離開了 NOI，前往麥加朝聖時改信遜尼派伊斯蘭，並以哈吉·馬利克·沙巴茲之名行世，把黑人的權利視為應向全世界申訴的人權。他於 ${M.POWER.malcolmDies} 年遇刺身亡。</p>
      <p><b>黑豹黨</b>（Black Panther Party for Self-Defense）於 ${M.POWER.panthers} 年在奧克蘭由大學生<b>休伊·P·牛頓</b>與<b>巴比·席爾</b>創立，當時麥爾坎·X 剛過世，警察殺害手無寸鐵的黑人事件不斷；它提出以「我們要自由」開頭的<b>十點綱領</b>，要求住房、醫療、教育、工作，並終結警察暴力與大規模監禁。它援引第二修正案進行武裝巡邏；它主張武裝抵抗，導致與警方發生致命槍戰，聯邦調查局則透過反情報計畫，把它視為對國家安全的威脅。女性約占成員的一半，並領導許多分部，它的<b>生存計畫</b>在數十座城市為學童提供免費早餐、免費診所、法律援助與衣物捐贈。</p>
      <p><b>黑人藝術運動</b>（${M.POWER.bam[0]}–${M.POWER.bam[1]}）與阿米里·巴拉卡等人相關，視藝術為解放的工具，認為黑人藝術在來源、形式與目的上自成一格，儘管它並沒有單一的願景。如同哈林文藝復興，它把新一代藝術家與前輩連結起來；它創辦了黑人雜誌、出版社與劇場，並協助創立了第一批非裔美國人研究課程。伊莉莎白·卡特雷特在墨西哥製作的版畫<i>Negro es Bello II</i>（${M.POWER.catlett}）把這句口號帶向全世界。<b>黑就是美</b>（Black is Beautiful）頌揚自然髮型（爆炸頭、玉米辮）、達西基長袍、頭巾、非洲與伊斯蘭名字、寬扎節（自 ${M.POWER.kwanzaa} 起），以及阿肯人的阿丁克拉符號如桑科法鳥，拒絕白人的審美標準。<b>非洲中心論</b>（Afrocentricity）由莫列菲·克提·阿桑特在 ${M.POWER.afrocentricity} 提出，把非洲與非洲裔人民放在歷史的中心；批評者認為它可能抹去非洲各民族的差異，並成為歐洲中心論的鏡像，而非對它的挑戰。</p>
      <p>圖把兩種策略並排，一列一列地比較：${blue('blue')} 的民權一方與 ${red('red')} 的黑人權力一方。許多人與團體在兩者之間移動；爭論的是重點，而非一道牆。</p>
      <table class="data"><tr><th></th><th>民權</th><th>黑人權力</th></tr>${M.ROWS.map(r => `<tr><td>${r.name}</td><td>${r.cr}</td><td>${r.bp}</td></tr>`).join('')}</table>`,
    cam: { target: [ST.power - 0.8, 0, 0.4], az: 0, el: 54, dist: 38 }, lit: 'blackpower', look: {}, scene: 'power',
    fig: "兩種策略",
  },
  {
    kicker: '4.13–4.14', title: "黑人女性主義、婦女主義與交織性", sub: "相互交織的壓迫體系",
    body: `
      <p class="lede">從賈琳娜·李、索傑納·特魯斯與哈莉特·塔布曼，到 1960 年代的行動者，黑人女性始終是爭取自由、爭取種族與性別平等的核心力量。1970 年代，一場黑人女性主義運動承接這段歷史，為黑人女性同時承受種族主義與性別歧視的特殊經驗命名。</p>
      <p><b>康巴希河集體</b>（Combahee River Collective）是波士頓的一個黑人女性主義者與女同志團體，名稱取自哈莉特·塔布曼 ${M.COMBAHEE.raid} 年突襲康巴希河、解放了 ${M.COMBAHEE.freed} 多人的行動。它的<b>宣言</b>（${M.TERMS[0].y}）主張，黑人女性的解放將使所有人自由，因為這需要同時摧毀所有的壓迫體系：種族主義、性別歧視、階級主義與恐同。宣言中說：「如果黑人女性是自由的，那就意味著其他所有人也必須是自由的。」</p>
      <p>黑人女性主義者挑戰自己在主流（以白人為主）女性主義與黑人政治運動中的邊緣化。作家<b>艾莉絲·沃克</b>創造了<b>婦女主義</b>（womanist，定義於 ${M.TERMS[1].y} 年），指一種黑人女性的女性主義，它反對女性主義運動中的種族主義，也反對黑人社群中的性別歧視。法律學者<b>金柏莉·克倫肖</b>提出<b>交織性</b>（intersectionality，${M.TERMS[2].y}）：不能把種族與性別分開看來理解黑人女性的經驗，因為她們的身分與不平等和特權的體系相互作用。社會學家<b>派翠西亞·希爾·柯林斯</b>描述了<b>相互交織的壓迫體系</b>（${M.TERMS[3].y}）：種族、性別、階級、性傾向與能力彼此相連，它們與制度的交互作用，在教育、健康、住房、監禁與財富上造成不平等的結果。這些想法承接了克勞蒂亞·瓊斯、貝爾·胡克斯、奧德雷·洛德、安琪拉·戴維斯與童妮·摩里森等作家。</p>
      <p><b>在文學中。</b><b>葛溫朵琳·布魯克斯</b>是第一位獲得普立茲獎的非裔美國人（${M.BROOKS.pulitzer}），她在 ${M.BROOKS.maud} 年出版了唯一的小說<i>Maud Martha</i>：一系列小品，寫一個在芝加哥南區長大的黑人女孩。在〈We’re the Only Colored People Here〉中，莫德·瑪莎與丈夫去市中心的電影院，她感受到種族與階級如何在白人空間裡標記著他們。布魯克斯與洛德顯示，種族、性別與階級如何共同塑造人們被看待的方式、他們能擔任的角色與機會。</p>
      <p>圖把三個體系滑動到一起：${red('red')} 的種族、${blue('blue')} 的性別，與灰色的階級。三者重疊之處站著一個人，她的生活沒有任何一個體系能單獨解釋。下方的時間軸標出這些詞彙的年代。</p>`,
    cam: { target: [ST.inter, 2.6, 0.6], az: 0, el: 10, dist: 30 }, lit: 'intersection', look: {}, scene: 'inter',
    fig: "相互交織的體系",
  },
  {
    kicker: '4.15–4.16', title: "經濟成長、政治代表性與多元的黑人美國", sub: "進展，以及仍然存在的差距",
    body: `
      <p class="lede">廢除種族隔離打開了學校、職場與公職的大門，黑人中產階級也隨之成長。但住房與就業歧視讓前幾代人無法累積的財富，沒辦法繼承下來，巨大的差距依然存在。</p>
      <p><b>財富與教育。</b>${M.WEALTH.y} 年，黑人家庭的財富中位數為 $${n(M.WEALTH.black)}，白人家庭為 $${n(M.WEALTH.white)}，約是前者的 ${ratio} 倍（聯邦準備系統）。大學畢業生人數倍增：到 ${M.DEGREE.y} 年，${M.DEGREE.pct}% 的非裔美國成年人擁有學士或更高學位。都市化替黑人企業創造了工作與市場，黑人經營的餐廳、銀行與出版社（有些至今仍在營運）服務著黑人社群。</p>
      <p><b>政治權力。</b>1965 年《投票權法案》禁止在投票上歧視的州與地方法律，黑人的投票力量與代表性隨著黑人中產階級一同成長。黑人民選官員從 ${M.OFFICIALS[0][0]} 年的約 ${n(M.OFFICIALS[0][1])} 人，增加到 ${M.OFFICIALS[1][0]} 年的約 ${n(M.OFFICIALS[1][1])} 人，成長了 ${M.OFFICIALS_FOLD} 倍；單年增幅最大的是 ${M.BIGGEST_YEAR} 年。<b>雪莉·奇澤姆</b>是第一位當選國會議員的黑人女性（${M.FIRSTS[0].y}），她協助創立了<b>國會黑人黨團</b>（${M.FIRSTS[1].y}）。<b>柯林·鮑爾</b>成為第一位黑人國務卿（${M.FIRSTS[2].y}），繼任者是第一位擔任該職的黑人女性<b>康朵麗莎·萊斯</b>；鮑爾曾在 1994 年於霍華德大學發表畢業典禮演說。<b>巴拉克·歐巴馬</b>於 ${M.FIRSTS[4].y} 年當選總統，<b>賀錦麗</b>於 ${M.FIRSTS[5].y} 年當選副總統。他們由凱欣迪·懷利繪製的官方肖像，以及由艾米·雪羅繪製的蜜雪兒·歐巴馬肖像，都掛在國家肖像美術館。</p>
      <p><b>更多元的黑人美國。</b>從 ${M.POP.from} 年到 ${M.POP.to} 年，黑人人口成長了 ${M.POP.growth}%，達到約 ${M.POP.millions} 百萬，近全國的 ${M.POP.share}%（皮尤研究中心）。黑人移民的人數幾乎翻倍，主要來自非洲與加勒比海地區，也有更多人認同自己同時是黑人與西語裔或多種族。「黑人」指的是共同的非洲傳承，以及在美國被奴役者的後代（他們可能稱自己為非裔美國人）、新近的移民（他們可能指出自己的國籍，例如非裔哥倫比亞人），與多種族者所共有的經驗。在信仰上，約三分之二的黑人成年人是新教徒，${M.FAITH.none}% 沒有宗教信仰，年輕人中更多。黑人教會仍是組織、教育與辯論社群價值的場所，它們的領袖也動員會眾關心黑人社群內外的議題。</p>
      <p>圖是三張圖表：${M.WEALTH.y} 年的家庭財富中位數（${red("Black")}、${blue('white')}）、${M.OFFICIALS[0][0]} 年與 ${M.OFFICIALS[1][0]} 年的黑人民選官員，以及黑人成年人的信仰（${red("新教")}、${blue('unaffiliated')}）。</p>`,
    cam: { target: [ST.data + 0.1, 2.6, 0], az: 0, el: 6, dist: 36 }, lit: 'wealth', look: {}, scene: 'data',
    fig: "財富、代表性、信仰",
  },
  {
    kicker: '4.17–4.19', title: "音樂、舞台與銀幕，以及體育", sub: "從靈歌到嘻哈，從米肖到奧運",
    body: `
      <p class="lede">從最初抵達美洲的時候起，非裔美國人就以源自非洲的元素建立自己的音樂：<b>即興、一呼一應、切分音、說故事</b>，以及與舞蹈融為一體的音樂。他們締造的傳統，包括靈歌、藍調、爵士、福音、節奏藍調與嘻哈，改變了美國與全世界的音樂。</p>
      <p><b>羅塞塔·薩普修女</b>（Sister Rosetta Tharpe）、博·迪德利與小理查等表演者，讓福音與藍調有了新的節奏與電子樂器，奠定了<b>搖滾樂</b>的基礎；爵士樂與非裔古巴節奏相遇，形成<b>拉丁爵士樂</b>。民族音樂學家波西亞·莫爾茨比在〈非裔美國音樂的演變〉（The Evolution of African American Music，1980）中追溯了這些延續。這些音樂在種族主義的包圍中，仍承載著歡樂、希望、創意與社會批判。</p>
      <p><b>嘻哈</b>1970 年代誕生於布朗克斯，由年輕的黑人與拉丁裔紐約人創造。DJ 在街區派對播放詹姆斯·布朗等人的唱片；DJ 庫爾·赫克延長「間奏」（the break），讓舞者，也就是 <b>b-boy 與 b-girl</b>，能展現舞步，而葛蘭麥斯特·費許等 DJ 加入押韻與唱盤技巧（混音、搓碟），發展成饒舌。<b>塗鴉</b>「寫手」把牆面與地鐵車廂畫滿；尚-米榭·巴斯奇亞就是從那裡起步。嘻哈從黑人自由運動與黑人藝術運動中成長，借用了黑豹黨與非洲中心的風格、黑人民族主義、爵士與詩，並在黑人權力退潮後，把政治抗爭帶向全世界，從拉蒂法女王到肯卓克·拉瑪皆然。</p>
      <p><b>舞台與銀幕。</b>針對早期電影中的種族歧視形象，<b>奧斯卡·米肖</b>從 1920 年代到<i>The Betrayal</i>（1948），拍了近 ${M.SCREEN.micheaux} 部全黑人演員的電影，把黑人的生活呈現得真實而複雜。在大遷徙的移民落腳之處，黑人戲劇蓬勃發展，從政治劇到歌頌黑人喜悅的音樂劇皆有；奧古斯特·威爾遜的<i>Fences</i>於 ${M.SCREEN.fences} 年在百老匯上演。唐·康尼利厄斯的<b>《Soul Train》</b>（自 ${M.SCREEN.soulTrain} 年起全國播出）把黑人音樂與舞蹈帶上電視。1970 年代以來，電視展現了更多黑人生活的面貌：<i>The Jeffersons</i> 與 <i>The Fresh Prince of Bel-Air</i>中的向上流動，<i>Good Times</i> 與 <i>Black-ish</i>中堅強的家庭。</p>
      <p><b>體育。</b>黑人騎師贏得了大部分早期的肯塔基賽馬大賽，從第一屆（${M.SPORTS.derby}）的 ${M.SPORTS.lewis} 開始。哈利法克斯的黑人運動員創立了沿海各省有色人種冰球聯盟（${M.SPORTS.hockey}）；被白人聯盟拒於門外的黑人球員建立了<b>黑人聯盟</b>（Negro leagues），直到 <b>傑基·羅賓森</b>於 ${M.SPORTS.robinson} 年加入美國職棒大聯盟。傑西·歐文斯在 ${M.SPORTS.owens} 年贏得 ${M.SPORTS.golds} 面金牌，回國後仍遭歧視。運動員運用自己的舞台：<b>穆罕默德·阿里</b>於 ${M.SPORTS.ali} 年以宗教理由拒絕入伍，並被廣泛引述說過：“The real enemy of my people is right here”；<b>湯米·史密斯與約翰·卡洛斯</b>在 ${M.SPORTS.mexico} 年於頒獎台上舉起拳頭；${M.SPORTS.kneel} 年，<b>柯林·卡佩尼克</b>與其他 NFL 球員在國歌時下跪，抗議警察暴力。</p>
      <p>圖是把這個傳統畫成家族樹，覆蓋 ${M.MUSIC.from}–${M.MUSIC.to} 的時間軸：${red('red')} 是非裔美國人的主線，${blue('blue')} 是它影響所及的各種流派；一道脈動從靈歌一路流向嘻哈。</p>`,
    cam: { target: [ST.culture - 1.4, 2.6, 0], az: 0, el: 8, dist: 46 }, lit: 'tradition', look: {}, scene: 'culture',
    fig: "從靈歌到嘻哈",
  },
  {
    kicker: '4.20–4.21', title: "科學、黑人研究與非洲未來主義", sub: "知識、關懷與想像的未來",
    body: `
      <p class="lede">非裔美國人的科學家、發明家與醫生改變了農業、醫學、科技與太空飛行，而且往往是在被自己領域的機構拒於門外的情況下。非裔美國人研究與非洲未來主義的想像，探問黑人的過去與未來可以是什麼樣子。</p>
      <p><b>科學與科技。</b><b>喬治·華盛頓·卡弗</b>生來是奴隸，後來成為塔斯基吉學院的植物學家，發展出輪作的方法以防止土壤耗竭，並就農業向西奧多·羅斯福總統提供建議。在 NASA，數學家<b>凱薩琳·強森</b>計算軌道，核對了 1962 年約翰·葛倫飛行的軌道，也參與了登月飛行；工程師<b>瑪麗·傑克森</b>在 1977 年被拍下工作的樣子。醫師兼工程師<b>梅·傑米森</b>於 ${M.JEMISON.y} 年成為第一位進入太空的非裔美國女性。</p>
      <p><b>醫學。</b>波士頓的非洲奴隸<b>奧內西莫斯</b>描述了種痘法（以天花物質接種），幫助遏止 1721 年的疫情。<b>丹尼爾·黑爾·威廉斯</b>在芝加哥創辦了普羅維登斯醫院（1891），那是全國第一家黑人經營的醫院，並在 1893 年進行了心臟手術。被美國醫學會拒於門外的黑人醫生創立了全國醫學會，並在梅哈里、霍華德與其他 HBCU 受訓；黑人醫師協助建立了第一批不實施種族隔離的醫院與免費社區診所。<b>基茲美基亞·柯貝特</b>協助研發了莫德納 COVID-19 疫苗。這段歷史旁邊還有虐待：J·馬里昂·西姆斯在 1840 年代，對安娜爾查、露西與貝琪等被奴役的女性不施麻醉進行實驗；美國公共衛生署的塔斯基吉梅毒研究，讓黑人男性數十年未接受治療；還有未經同意從<b>亨麗埃塔·拉克斯</b>身上取得的細胞（HeLa），建立了現代醫學。優生學加重了對黑人身心障礙者的歧視，包括強制絕育；<b>《美國身心障礙者法》</b>（1990）以民權法為基礎，禁止基於身心障礙的歧視。</p>
      <p><b>黑人研究</b>仍是研究黑人表達的全球影響與種族不平等的主要途徑，它以持續演進的方法，檢視傳統學科所遺漏的部分。<b>非洲未來主義</b>想像沒有壓迫的黑人過去，以及由科學與科技塑造的、以非洲為中心的未來，呈現在藝術、音樂、電影、時尚、文學與建築中。它的根源可追溯到菲莉絲·惠特利對自由的想像、班傑明·班納克的星象年鑑，以及愛德華·A·強生的小說<i>Light Ahead for the Negro</i>（1904）；它的經典作品出自 1970 年代以後，從桑·拉的音樂與電影<i>Space Is the Place</i>，到電影<i>黑豹</i>（Black Panther，2018）。在<i>星艦迷航記</i>（Star Trek）中飾演烏胡拉上尉的妮雪兒·尼可斯，在金恩的勸說下留在劇組，後來為 NASA 招募女性與少數族裔太空人。</p>
      <p>圖：一艘太空船繞著一顆紙做的地球飛行，下方是 ${M.FUTURE.from}–${M.FUTURE.to} 的時間軸，下方有 ${blue('blue')} 個圖釘代表科學與醫學，上方有 ${red('red')} 個圖釘代表想像的未來。</p>`,
    cam: { target: [ST.future - 0.6, 2.2, 0], az: 0, el: 10, dist: 56 }, lit: 'orbit', look: {}, scene: 'future',
    fig: "科學與想像的未來",
  },
];

const yrFact = y => ['year', `${Math.round(y)}`];
export const PLATES = {
  independence: { text: `脫離歐洲統治獨立的非洲與加勒比海國家，每一國在它的那一年升起（大英百科全書）。${M.YEAR_OF_AFRICA}，即「非洲之年」，有 ${M.yearOfAfrica().length} 個非洲國家宣布獨立。`, facts: s => { const y = M.worldYear(s.c); return [yrFact(y), ["1950 年以來獨立", `${M.independentBy(y)}`]]; } },
  oldstates: { text: "早已獨立的黑人國家：海地（1804）、賴比瑞亞（1847），以及衣索比亞，它雖在 1936–1941 年間被義大利占領，卻從未被殖民。", facts: () => [["海地", '1804'], ["賴比瑞亞", '1847'], ["衣索比亞", "從未被殖民"]] },
  usa: { text: "美國：民權與黑人權力運動，行動者把它們與非洲的去殖民化連在一起。", facts: () => [["黑人自由運動", 'mid-1940s–1970s']] },
  hubs: { text: "離散族群的據點：哈林區（新黑人運動）、巴黎（黑人性運動）、哈瓦那（黑人主義）、馬丁尼克（塞澤爾）、達卡（桑戈爾）、阿克拉（迦納，1957）。", facts: () => M.HUBS.map(h => [h.name, h.note]) },
  links: { text: "據點之間的連結，依形成的順序畫出：旅行、翻譯、期刊與造訪。", facts: s => { const l = M.linkNow(M.worldYear(s.c)); return [yrFact(M.worldYear(s.c)), ['latest', l ? `${l.y}: ${l.what}` : '—']]; } },
  loans: { text: `${M.LOANS.year} 年退伍軍人署在密西西比州 ${M.LOANS.cities} 座城市保證的住宅、事業與農場貸款：共 ${n(M.LOANS.total)} 筆（《Ebony》雜誌的調查，由艾拉·卡茨內爾森引用）。`, facts: s => [['shown', n(M.loansShown(s.c))], ["給白人退伍軍人", n(M.LOANS.total - M.LOANS.black)]] },
  black: { text: `在這 ${n(M.LOANS.total)} 筆貸款中，有 ${M.LOANS.black} 筆給了黑人退伍軍人。《退伍軍人安置法》在條文上不分種族，卻由各地在吉姆·克勞法之下執行。`, facts: () => [["給黑人退伍軍人", `${M.LOANS.black}`], ['share', `${(100 * M.LOANS.black / M.LOANS.total).toFixed(2)}%`]] },
  doublev: { text: `雙 V：戰勝海外的法西斯，也戰勝國內的吉姆·克勞法，出自詹姆斯·G·湯普森 ${M.WAR.letter} 年寫給《匹茲堡信使報》的信。`, facts: () => [['abroad', 'fascism'], ["在家中", "吉姆·克勞法"]] },
  tuskegee: { text: "一架塔斯基吉教練機：塔斯基吉飛行員是第一批非裔美國軍事飛行員，因機身標記而被稱為「紅尾」。", facts: () => [["服役於", "北非、歐洲"]] },
  timeline: { text: `從普萊西案（${M.PLESSY}）到布朗案（${M.BROWN_Y}）的法律之路，以及隨後的抵制。上方紅色：對抗種族隔離的奮鬥；下方藍色：種族隔離與抵制。`, facts: s => { const y = M.brownYear(s.c), e = M.lawAt(y); return [yrFact(y), ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
  schools: { text: "兩套學校體系，隔離而不平等：在布朗案之前，南方各州花在黑人學校上的經費少得多。", facts: () => [['doctrine', "「隔離但平等」（1896）"], ['overturned', `${M.BROWN_Y}`]] },
  nine: { text: `小岩城九人於 ${law('Little Rock Nine')} 年在聯邦軍隊的保護下進入中央高中。`, facts: () => [['students', `${M.LITTLE_ROCK}`]] },
  gradeA: { text: "A 級，「最佳」：HOLC 地圖上的綠色；位於城市邊緣、較新、幾乎都是白人的郊區。", facts: () => [['loans', 'readily'], ["地圖顏色", 'green']] },
  gradeB: { text: "B 級，「仍具吸引力」：HOLC 地圖上的藍色。", facts: () => [['loans', 'yes'], ["地圖顏色", 'blue']] },
  gradeC: { text: "C 級，「明顯衰退」：HOLC 地圖上的黃色，常因住宅較舊或鄰近有黑人居民。", facts: () => [['loans', 'limited'], ["地圖顏色", 'yellow']] },
  gradeD: { text: "D 級，「危險」：HOLC 地圖上的紅色，常因黑人居民住在那裡。聯邦支持的房貸被拒絕發放：這就是紅線政策。", facts: () => [['loans', 'withheld'], ["地圖顏色", 'red']] },
  rail: { text: "河流與鐵路：工業的邊緣，最老舊的住宅與被評為 D 級的社區常坐落在這裡。", facts: () => [] },
  mortgages: { text: "聯邦支持的房貸流向被評為 A 與 B 級的街區，它們的價值隨之上升；D 級街區則一筆也拿不到。", facts: () => [['to', "A 與 B"], ["《公平住房法》", `${M.HOLC.fairHousing}`]] },
  orgs: { text: "四大組織：NAACP（1909）、CORE（1942）、SCLC（1957）、SNCC（1960），每根長條隨活躍的年份而增長。", facts: () => M.BIG4.map(o => [o.name, `${o.y}: ${o.how}`]) },
  events: { text: "1955–1965 年的各項行動，從蒙哥馬利到塞爾瑪。", facts: s => { const y = M.orgYear(s.c); return [yrFact(y)]; } },
  before: { text: "1965 年 3 月，《投票權法案》通過前，南方七州的黑人選民登記（美國民權委員會）。", facts: () => M.REG.map(r => [r.name, `${r.before}%`]) },
  after: { text: "1967 年，即《投票權法案》通過兩年後，黑人選民登記（美國民權委員會）。", facts: () => M.REG.map(r => [r.name, `${r.before}% → ${r.after}%`]) },
  leader: { text: "以領袖為中心的團體：決定與訊息都經過一個人。", facts: () => [['links', `${M.NET.n}，全都指向中心`]] },
  group: { text: "艾拉·貝克以群體為中心的領導：許多地方領袖，每人都與其他幾人相連，所以少了任何一人，工作依然繼續。", facts: () => [['links', `${M.NET.n * 2}，彼此之間`]] },
  boycott: { text: `紐約市 ${M.WOMEN.boycott} 年 2 月 3 日的學校罷課：${n(M.WOMEN.boycotters)} 名學生，幾乎占全市學生的一半，為抗議種族隔離而缺席。`, facts: s => [['shown', `${n(M.boycottShown(s.c) * M.BOYCOTT_PER)}`], ["一個小人", `${n(M.BOYCOTT_PER)} students`]] },
  songleader: { text: "領唱者唱出一句：呼。", facts: () => [['pattern', "一呼一應"]] },
  chorus: { text: "合唱團一同回應：應。自由之歌由群體演唱，源自聖詩、靈歌、福音歌曲與工會歌曲。", facts: () => [['anthem', "〈我們終將勝利〉"]] },
  march: { text: "唱著自由之歌的遊行者：在遊行時、被捕時與牢房裡。", facts: () => [] },
  civilrights: { text: "民權策略：透過非暴力直接行動、法院與選票，爭取整合與平等權利。", facts: s => { const r = M.rowNow(s.c); return [[r.name, r.cr]]; } },
  blackpower: { text: "黑人權力策略：自決、黑人自己經營的機構、自衛與文化自豪。", facts: s => { const r = M.rowNow(s.c); return [[r.name, r.bp]]; } },
  race: { text: "種族：一個不平等與特權的體系。", facts: () => [] },
  gender: { text: "性別：第二個體系，與第一個相互作用。", facts: () => [] },
  class: { text: "階級：第三個。柯林斯再加上性傾向與能力；這些體系彼此交織。", facts: () => [] },
  intersection: { text: "體系交會之處：一個同時被所有體系塑造的人生，沒有任何單一體系能解釋。", facts: () => [['term', "交織性（克倫肖，1989）"]] },
  terms: { text: "為它命名：康巴希河集體（1977）、婦女主義（沃克，1983）、交織性（克倫肖，1989）、相互交織的壓迫體系（柯林斯，1990）。", facts: () => M.TERMS.map(t => [`${t.y}`, t.what]) },
  wealth: { text: `${M.WEALTH.y} 年的家庭財富中位數（聯邦準備系統，消費者財務調查）：白人家庭的財富約是黑人家庭的 ${ratio} 倍。`, facts: () => [["Black", `$${n(M.WEALTH.black)}`], ['white', `$${n(M.WEALTH.white)}`]] },
  officials: { text: `美國的黑人民選官員：${M.OFFICIALS[0][0]} 年約 ${n(M.OFFICIALS[0][1])} 人，${M.OFFICIALS[1][0]} 年約 ${n(M.OFFICIALS[1][1])} 人（政治與經濟研究聯合中心，經由 CED）。`, facts: () => [['increase', `${M.OFFICIALS_FOLD}-fold`], ["單年最大增幅", `${M.BIGGEST_YEAR}`]] },
  faith: { text: "黑人成年人的信仰（皮尤研究中心，2021）：約三分之二是新教徒，五分之一沒有宗教信仰。", facts: () => [["新教", "約三分之二"], ['unaffiliated', `${M.FAITH.none}%`]] },
  tradition: { text: "非裔美國音樂傳統，一個流派接著一個流派：靈歌、藍調、爵士、福音、節奏藍調、靈魂樂、放克、嘻哈。年代為約略。", facts: s => [yrFact(M.musicYear(s.c))] },
  influence: { text: "它影響所及的流派：搖滾樂，來自搭配電子樂器的福音與藍調；拉丁爵士樂，來自爵士與非裔古巴節奏。", facts: () => [["搖滾樂", "薩普、博·迪德利、小理查"]] },
  globe: { text: "地球，以及凱薩琳·強森等 NASA 數學家計算的軌道。", facts: () => [["葛倫的軌道經核對", '1962']] },
  orbit: { text: `在軌道上：梅·傑米森於 ${M.JEMISON.y} 年搭乘 ${M.JEMISON.mission} 升空，是第一位進入太空的非裔美國女性。`, facts: () => [['mission', M.JEMISON.mission], ['year', `${M.JEMISON.y}`]] },
  sciline: { text: "科學與醫學（藍色，下方）和想像的未來（紅色，上方），1721–2020。", facts: s => { const y = M.futureYear(s.c), e = M.sciAt(y); return [yrFact(y), ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
};
