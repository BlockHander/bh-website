// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = (X, dz = 0.6, dist = 96) => ({ target: [X, 0, dz], az: 0, el: 62, dist });
const n = x => x.toLocaleString('en-US');
const S = M.PLANS.map(P => M.seats(P));
const euIn = y => M.EU[y].filter(c => c !== 'Luxembourg' && c !== 'Malta').concat(M.EU[y].filter(c => c === 'Luxembourg' || c === 'Malta')).join(', ');

export const PAGES = [
  {
    kicker: "第 4 章", title: "政治模式與歷程", sub: "國家、邊界與主權",
    body: `
      <p class="lede">地球的陸地表面幾乎全被劃分給各個國家,而它們之間的界線,是人類畫過的最具影響力的東西之一。政治地理學要問的是:這張地圖是怎麼畫出來的、它為誰服務,以及是什麼把它拉開、又是什麼把它維繫在一起。</p>
      <p>這個單元從個別的部分談到背後的力量。先是詞彙:<b>國家</b>、<b>民族</b>、<b>主權</b>,以及民族和國家如何相符或不相符。接著是畫出這張地圖的過程:<b>殖民主義</b>、<b>帝國主義</b>、<b>獨立</b>和<b>權力下放</b>。然後是<b>邊界</b>:如何分類、如何劃定、如何在海上和國家內部發揮作用。最後是<b>政府形式</b>,以及挑戰或強化主權的<b>離心力</b>和<b>向心力</b>,從分離主義運動到歐洲聯盟。</p>
      <p>整個單元中,尺度都很重要:邊界爭端同時是地方的也是全球的,超國家組織在國家之上運作,而選區重劃則在國家之下運作。</p>
      <p>圖中是世界各國,每個國家升到四種高度之一,使相鄰的兩國高度不同,每條邊界都畫上墨線;${red('red')},逐一標出本章造訪的國家。</p>
      <table class="data">
        <tr><th>主題</th><th></th></tr>
        <tr><td>4.1</td><td>政治地理學導論</td></tr>
        <tr><td>4.2</td><td>政治過程</td></tr>
        <tr><td>4.3</td><td>政治權力與領域性</td></tr>
        <tr><td>4.4</td><td>界定政治邊界</td></tr>
        <tr><td>4.5</td><td>政治邊界的功能</td></tr>
        <tr><td>4.6</td><td>內部邊界</td></tr>
        <tr><td>4.7</td><td>治理形式</td></tr>
        <tr><td>4.8</td><td>界定權力下放因素</td></tr>
        <tr><td>4.9</td><td>對主權的挑戰</td></tr>
        <tr><td>4.10</td><td>離心力與向心力的後果</td></tr>
      </table>
      <p>第 4 單元約占 AP 考試的 12–17%。</p>`,
    cam: { target: [ST.cover + 0.5, 0, 0.6], az: 0, el: 64, dist: 76 }, lit: 'example', look: {}, scene: 'cover',
    fig: "世界的國家",
  },
  {
    kicker: '4.1', title: "政治地理學導論", sub: "國家、民族,以及兩者如何相符",
    body: `
      <p class="lede"><b>國家</b>是一個政治單位:有固定人口、政府和<b>主權</b>的領土,而主權是不受外來干涉而自我治理的被承認的權利。<b>民族</b>是一群人:共享文化,常常還共享語言、宗教、歷史,以及彼此屬於同一群體的歸屬感。</p>
      <p><b>國家。</b>主權領土國家的現代概念,通常追溯到西發里亞和約(${M.WESTPHALIA}),它結束了三十年戰爭,承認每位統治者在自己疆界內的權威。蒙特維多公約(${M.MONTEVIDEO})列出國家所需的條件:${M.CRITERIA.join(', ')}。實際上,其他國家的承認也很重要:臺灣符合所有條件,卻只被少數國家承認,而擁有 ${M.UN.members} 個會員的聯合國,既沒有讓臺灣入座,也沒有讓 ${M.UN.observers.join(' and ')} 入座,它們是觀察員。「國家」(country)是 state 的日常說法。</p>
      <p><b>民族。</b>民族不需要領土或政府就能存在。班納迪克·安德森(Benedict Anderson)稱民族為「想像的共同體」:成員彼此認識的不過寥寥數人,卻覺得被聯繫在一起。<b>民族主義</b>是相信一個民族應該擁有自己的國家,或是對該國家的忠誠。</p>
      <table class="data">
        <tr><th>術語</th><th>意義</th><th>例子</th></tr>
        <tr><td>民族國家</td><td>人民幾乎都屬於同一民族的國家</td><td>${M.KINDS[0].eg}</td></tr>
        <tr><td>多民族國家</td><td>有兩個以上民族的國家</td><td>英國(英格蘭、蘇格蘭、威爾斯、北愛爾蘭)、俄羅斯</td></tr>
        <tr><td>跨國民族</td><td>居住在兩個以上國家的民族</td><td>${M.KINDS[2].eg};庫德人</td></tr>
        <tr><td>無國家民族</td><td>沒有自己國家的民族</td><td>${M.KINDS[3].eg}、巴勒斯坦人</td></tr>
        <tr><td>自治區或半自治區</td><td>國家的一部分,在某些事務上享有自治</td><td>${M.KINDS[4].eg}、香港</td></tr>
      </table>
      <p><b>庫德人</b>是無國家、跨國民族的教科書案例。對他們人數的估計從約 ${M.KURDS.lo} 到 ${M.KURDS.hi} 百萬,多半集中在${M.KURDS.states.slice(0, 3).join(', ')}和${M.KURDS.states[3]}交會之處。第一次世界大戰後,色佛爾條約(1920)承諾給他們建國的機會;劃定現代土耳其疆界的洛桑條約(1923)卻放棄了這項承諾。伊拉克 ${M.KURDS.krg} 年的憲法承認<b>庫德斯坦地區</b>,有自己的議會和安全部隊:這是一個自治區。它在 ${M.KURDS.vote} 年舉行的公投,有 ${M.KURDS.yes}% 贊成獨立,但沒有任何國家承認,而且幾週後巴格達就收回了有爭議的城市基爾庫克。</p>
      <p>很少有國家是真正的民族國家。連日本和冰島也有少數族群(日本的愛努人和琉球人),大多數國家都是多民族的。民族地圖與國家地圖之間的落差,是本單元衝突的主要來源。</p>
      <p>圖中:${red('red')} 是橫跨四個國家、庫德人占多數的土地(大略範圍);${blue('blue')} 是伊拉克的自治庫德斯坦地區。下方是五種對應關係的圖解:平台是國家,人形是人民,紅色是所討論的民族。</p>`,
    cam: { target: [ST.nation, 0, -0.4], az: 0, el: 58, dist: 60 }, lit: 'kurds', look: {}, scene: 'nation',
    fig: "民族與國家",
  },
  {
    kicker: '4.2', title: "政治過程", sub: "殖民主義、帝國主義、獨立與權力下放",
    body: `
      <p class="lede">政治地圖是歷史過程的產物。<b>殖民主義</b>和<b>帝國主義</b>在世界大部分地區畫下了邊界;<b>獨立運動</b>和<b>民族自決</b>把殖民地變成國家;而<b>權力下放</b>則不斷改變國家內部與國家之間的地圖。</p>
      <p><b>殖民主義</b>是一個國家對本國疆界以外的領土進行移民定居與直接控制;<b>帝國主義</b>是國家權力對其他民族更廣泛的延伸,透過統治、武力或經濟控制。歐洲的第一波殖民(1500 年代起)占領了美洲和沿海貿易據點;第二波在 1800 年代晚期,占領了非洲和亞洲、太平洋的大部分地區。在柏林會議(${M.BERLIN[0]}–${M.BERLIN[1]})上,歐洲列強訂下宣稱占有非洲的規則;到 1914 年,只有衣索比亞和賴比瑞亞是獨立的。</p>
      <table class="data">
        <tr><th>1914 年的強權</th><th>地圖上的非洲領地</th></tr>
        ${M.EMPIRES.map(p => `<tr><td>${p}</td><td>${Object.keys(M.AFRICA).filter(c => M.AFRICA[c][0] === p).length}</td></tr>`).join('')}
      </table>
      <p><b>獨立。</b>兩次世界大戰削弱了殖民強權,聯合國憲章(1945)確認各民族的<b>民族自決</b>,即一個民族選擇自己政府的權利。殖民地透過談判(迦納,${M.AFRICA.Ghana[1]} 年,常被稱為撒哈拉以南非洲第一個)或戰爭(阿爾及利亞脫離法國,${M.AFRICA.Algeria[1]} 年;安哥拉和莫三比克脫離葡萄牙,${M.AFRICA.Angola[1]} 年)贏得獨立。${M.YEAR_OF_AFRICA} 年,即「非洲年」,有 ${M.inYear(M.YEAR_OF_AFRICA).length} 個非洲國家獨立。新國家大多保留了殖民時期的邊界,非洲統一組織(1963)選擇尊重而不是重劃,所以許多國家境內有相互競爭的民族,或是民族被分割在不同國家之間。</p>
      <p><b>權力下放</b>是權力從中央政府轉移到地區,或是一個國家分裂成較小的國家:${M.USSR.end} 年的蘇聯、從 ${M.YUGO.from} 年起的南斯拉夫、${M.SSUDAN.free} 年南蘇丹脫離時的蘇丹。權力下放可以是和平的(捷克斯洛伐克的「天鵝絨離婚」,1993),也可以是暴力的(南斯拉夫)。主題 4.8 和 4.9 還會回到這個話題。</p>
      <p>圖中:1914 到 2014 年的非洲。${red("紅色")} 是殖民統治(英國領地最高,法國次之,其他強權最低;德國殖民地在第一次世界大戰後轉給託管國);每個國家在獨立時轉為 ${blue('blue')},並短暫升起。厄利垂亞和南蘇丹在作為衣索比亞和蘇丹一部分時顯示為藍色。西撒哈拉(灰色)從來不是一個國家。</p>`,
    cam: { target: [ST.process, 0, 0.6], az: 0, el: 70, dist: 72 }, lit: 'free', look: {}, scene: 'process',
    fig: "非洲,1914–2014 年",
  },
  {
    kicker: '4.3', title: "政治權力與領域性", sub: "對空間及其中資源的控制",
    body: `
      <p class="lede">政治權力在地理上表現為對人、土地和資源的控制。<b>領域性</b>是人們、他們的文化和經濟體系與土地的連結:透過宣稱和捍衛來控制一個區域的企圖。</p>
      <p><b>領域性</b>在每個尺度上都運作:幫派的地盤、有門禁的社區、國家的邊界、國家對海洋的主張。中國自 2013 年起在南沙群島建造的人工島,以及它在南海的「九段線」,就是海上的領域性:對底下的漁業、石油和天然氣提出主張,並在 2016 年被國際仲裁庭駁回。</p>
      <p><b>新殖民主義</b>是一個國家或公司不靠直接統治,而是以經濟、政治或文化壓力控制另一個國家:對貸款及其附帶條件的依賴、對單一原料出口的依賴,或是對擁有礦場和種植園的外國公司的依賴。迦納首任總統夸梅·恩克魯瑪(Kwame Nkrumah)在 1965 年為它命名。批評者認為,窮國的債務以及一些對非洲土地和礦場的外國投資,都呈現新殖民主義的模式。</p>
      <p><b>咽喉要道</b>是一條難以避開的路線上的狹窄之處:海峽或運河。誰控制了其中一處,誰就對必須經過的貿易握有權力。${M.HORMUZ.year} 年,每天約有 ${M.HORMUZ.mbd} 百萬桶石油通過荷莫茲海峽,約占世界消費量的 ${M.HORMUZ.share}%(EIA),所以關閉它的威脅會使世界油價波動。</p>
      <table class="data">
        <tr><th>咽喉要道</th><th>為什麼重要</th></tr>
        ${M.CHOKE.map(k => `<tr><td>${k.name}</td><td>${k.what}</td></tr>`).join('')}
      </table>
      <p><b>破碎地帶</b>是夾在較強的外部強權之間、內部又因族群、宗教或政治衝突而分裂的地區,使地方爭端變成代理人戰爭。地理學家索爾·科恩(Saul Cohen)將中東,以及冷戰期間的東南亞和撒哈拉以南非洲,列為破碎地帶;位於德國與俄羅斯之間的東歐,在兩次世界大戰中都是破碎地帶。2011 年後的敘利亞內戰,俄羅斯、伊朗、土耳其和美國全都捲入,就顯示了這個模式。</p>
      <p>圖中:${red('red')} 個咽喉要道,被點名的那個升起,油輪行駛在穿過它們的航線上;${blue('blue')} 是作為破碎地帶的中東。</p>`,
    cam: MAP(ST.power + 0.5, 0.2, 80), lit: 'choke', look: {}, scene: 'power',
    fig: "咽喉要道",
  },
  {
    kicker: '4.4', title: "界定政治邊界", sub: "邊界是何時、如何劃定的",
    body: `
      <p class="lede">邊界有兩種分類方式:依<b>何時</b>劃定,相對於土地被定居的時間(先成、後成、外加、遺跡),以及依<b>如何</b>劃定,也就是沿著什麼劃定(順成、幾何,以及河流和山脈等自然特徵)。</p>
      <table class="data">
        <tr><th>類型</th><th>意義</th><th>例子</th></tr>
        ${M.BTYPES.map(b => `<tr><td>${b.name}</td><td>${b.note}</td><td>${b.eg} (${b.when})</td></tr>`).join('')}
      </table>
      <p><b>先成</b>邊界出現在人民之前:美國與加拿大之間的北緯 ${M.US_CANADA} 度線,1818 年劃定到五大湖以西,1846 年延伸到太平洋,當時大部分土地還沒有人定居。(它同時也是幾何邊界。)<b>後成</b>邊界是在定居之後、往往是在衝突之後、隨著文化發展而劃定的;中越邊界在兩千年的接觸中不斷移動,1999 年由條約確定。<b>順成</b>(或族群)邊界是依語言或宗教等文化分界而劃定的後成邊界:1947 年英屬印度依宗教分割為印度和巴基斯坦(東巴基斯坦在 1971 年成為孟加拉),使大約 15 百萬人流離失所。</p>
      <p><b>外加</b>邊界是外部強權不顧當地原有文化而強加於一個地區的邊界:非洲的殖民邊界,或是美國和蘇聯在 1945 年選定、用來瓜分韓國的北緯 38 度線。<b>遺跡</b>邊界已不再發揮作用,卻仍在地景上留下痕跡:${M.INNER.from}–${M.INNER.to} 年的內德邊界,以及柏林圍牆(${M.INNER.wall[0]}–${M.INNER.wall[1]});哈德良長城;中國的長城。</p>
      <p><b>幾何</b>邊界是沿著緯線或經線畫出的直線,常見於劃界者對那片土地所知甚少、又離得很遠的地方:埃及與蘇丹之間的北緯 ${M.EGYPT_SUDAN} 度線、美國的許多州界。<b>自然</b>邊界沿著河流(格蘭德河)、山脈(法國與西班牙之間的庇里牛斯山)或湖泊;它們看似天然,但河流會改道,分水嶺也有爭議。</p>
      <p>一條邊界可以有好幾種標籤:韓國的邊界是外加的,劃定時是幾何的;美加邊界是先成的,也是幾何的。</p>
      <p>圖中:六條真實的邊界,每種類型一條,${red('red')} 在一側,${blue('blue')} 在另一側;每個面板依序站起。輪到遺跡邊界時,兩側升到同樣的高度:邊界已經從土地上消失了。</p>`,
    cam: { target: [ST.types, 0, 0.8], az: 0, el: 66, dist: 80 }, lit: 'superimposed', look: {}, scene: 'types',
    fig: "六條邊界",
  },
  {
    kicker: '4.5', title: "政治邊界的功能", sub: "從條約到邊境哨所,再到海上",
    body: `
      <p class="lede">邊界標示主權的界限:一個國家的法律、稅收和武裝力量在哪裡結束,另一個國家的從哪裡開始。建立一條邊界要經過四個階段,而且每個階段都可能引起爭議。</p>
      <table class="data">
        <tr><th>階段</th><th>邊界是</th></tr>
        ${M.STAGES.map(s => `<tr><td>${s.name}</td><td>${s.what}</td></tr>`).join('')}
      </table>
      <p>邊界在條約的法律語言中被<b>界定</b>,畫在地圖上時被<b>劃定</b>,以界柱、圍籬或圍牆標示在地面上時被<b>標定</b>,國家加以執行時被<b>管理</b>:誰和什麼可以越過,有海關和護照。許多邊界被界定了,卻從未標定;喜馬拉雅山區的印中邊界從未獲得共識,兩國軍隊在 2020 年在那裡交火。</p>
      <p><b>爭端</b>有幾種:<b>定義上的</b>(對條約用詞的爭議)、<b>位置上的</b>(對界線在地面上的位置,例如河界移動時)、<b>運作上的</b>(對邊界如何運作:移民、走私)和<b>資源分配上的</b>(對跨越邊界的資源,如油田或水)。邊界可以反映或創造權力:可以分割一個民族,也可以統一一個國家,而隨著政治、經濟和文化條件的變化,它們可以被重新劃定。</p>
      <p><b>海洋。</b>聯合國海洋法公約(UNCLOS)於 ${M.UNCLOS.signed} 年簽署、${M.UNCLOS.force} 年生效,從沿海國的基線(沿海岸的低潮線)向外測量各海域。一海里是 ${M.NMI} 公里。</p>
      <table class="data">
        <tr><th>海域</th><th>延伸至</th><th>沿海國</th></tr>
        <tr><td>領海</td><td>${M.UNCLOS.terr} 海里(${(M.UNCLOS.terr * M.NMI).toFixed(1)} 公里)</td><td>擁有主權,如同在陸地上;外國船舶只有無害通過權</td></tr>
        <tr><td>鄰接區</td><td>${M.UNCLOS.contig} 海里</td><td>可執行海關、稅務、移民和污染法律</td></tr>
        <tr><td>專屬經濟海域(EEZ)</td><td>${M.UNCLOS.eez} 海里(${n(Math.round(M.UNCLOS.eez * M.NMI))} 公里)</td><td>只有該國可以捕魚、開採石油、天然氣和礦物;其他國家可以在其中航行和飛越</td></tr>
        <tr><td>公海</td><td>以外</td><td>沒有任何國家擁有主權</td></tr>
      </table>
      <p>當兩處海岸相距不到 ${2 * M.UNCLOS.eez} 海里時,它們的 EEZ 就會重疊,必須以協議劃分,這是爭端的常見來源(南海、東地中海的天然氣田)。國家可以主張 EEZ 以外的大陸礁層,最遠到 ${M.UNCLOS.shelf} 海里。美國尚未批准 UNCLOS,不過遵守其中關於海域的規則。</p>
      <p>圖中:後方是四個階段,被點名的那個升起;前方是按比例畫出的海域:${red('red')} 是領海和鄰接區,${blue('blue')} 是 EEZ,還有一艘船向外駛過它們。</p>`,
    cam: { target: [ST.sea - 2.0, 0, -1.2], az: 0, el: 44, dist: 50 }, lit: 'eez', look: {}, scene: 'sea',
    fig: "陸地與海上的邊界",
  },
  {
    kicker: '4.6', title: "內部邊界", sub: "選區、選區重劃與傑利蠑螈劃分",
    body: `
      <p class="lede">國家內部的邊界把它分成省、郡、城市和投票選區。這些界線落在哪裡,決定了誰代表誰,所以它們也是政治性的。</p>
      <p><b>席次重新分配與選區重劃。</b>美國眾議院有 ${M.HOUSE.seats} 個席次,每次人口普查後依各州人口分配給各州(<b>席次重新分配</b>)。2020 年人口普查後,德州增加了 ${M.HOUSE.gained.Texas} 席,${Object.keys(M.HOUSE.gained).filter(s => s !== 'Texas').join(', ')} 各增加一席;${M.HOUSE.lost.join(', ')} 各減少一席。然後各州重新劃分選區界線,使各選區人口相等(<b>選區重劃</b>),在大多數州由議會自己進行。</p>
      <p><b>傑利蠑螈劃分</b>(gerrymandering)是劃分選區以使某個政黨或團體占優勢。這個詞出自 ${M.GERRY} 年,當時麻薩諸塞州州長埃爾布里奇·格里(Elbridge Gerry)簽署成法的一個選區,據說形狀像一隻蠑螈。它靠兩種手法運作:</p>
      <ul>
        <li><b>集中</b>(packing):把對方的選民集中在少數選區,他們在那裡以巨大的「浪費」票差獲勝;</li>
        <li><b>分散</b>(cracking):把對方的選民稀薄地分散到許多選區,使他們在每個選區都是少數。</li>
      </ul>
      <table class="data">
        <tr><th>同樣的 ${M.VOTES.red + M.VOTES.blue} 位選民(假設)</th><th>紅方席次</th><th>藍方席次</th></tr>
        ${M.PLANS.map((P, i) => `<tr><td>${P.name}: ${P.how}</td><td>${S[i].red}</td><td>${S[i].blue}</td></tr>`).join('')}
      </table>
      <p>在 ${M.VOTES.red} 位紅方選民和 ${M.VOTES.blue} 位藍方選民、也就是 ${(100 * M.VOTES.red / (M.VOTES.red + M.VOTES.blue)).toFixed(0)}% 對 ${(100 * M.VOTES.blue / (M.VOTES.red + M.VOTES.blue)).toFixed(0)}% 的情況下,光靠地圖就能讓紅方從 ${Math.min(...S.map(x => x.red))} 席到 ${M.GRID.seats} 席中的 ${Math.max(...S.map(x => x.red))} 席都有可能。</p>
      <p><b>法律與限制。</b>1965 年的《投票權法》促成了<b>多數少數族裔選區</b>,這種選區的劃分使少數種族能選出自己的候選人;最高法院在<i>Shaw v. Reno</i>(1993)中裁定,主要依種族劃分的選區可能因違憲而被推翻,並在<i>Rucho v. Common Cause</i>(2019)中裁定,聯邦法院不能裁判政黨傑利蠑螈劃分,交由各州處理。有些州(加州、亞利桑那州、密西根州)把選區重劃交給獨立委員會。其他國家的內部邊界也影響代表制:在英國,由獨立的邊界委員會劃定選區。</p>
      <p>圖中:五十位選民,${red('red')} ${M.VOTES.red} 和 ${blue('blue')} ${M.VOTES.blue},在三張各有五個選區的地圖下;每個選區的旗幟是它的勝方,席次堆疊在右側。</p>`,
    cam: { target: [ST.district - 0.6, 0.4, 0.6], az: 0, el: 50, dist: 42 }, lit: 'pack', look: {}, scene: 'district',
    fig: "同樣的票數,三張地圖",
  },
  {
    kicker: '4.7', title: "治理形式", sub: "單一制國家與聯邦制國家",
    body: `
      <p class="lede">國家在中央政府與各地區之間分配權力,有兩大類方式。<b>單一制國家</b>把權力集中在中央政府;<b>聯邦制國家</b>則依憲法,由中央政府與擁有自己權力的州或省共享權力。</p>
      <p><b>單一制國家</b>從中央治理:雖然有地方和區域政府,但它們只擁有中央政府借給它們的權力,而且中央政府可以收回。這種形式適合國土緊湊、文化一致的國家。法國是典型:由巴黎透過政府任命省長的省來治理;日本、中國、瑞典和世界上大多數國家都是單一制。</p>
      <p><b>聯邦制國家</b>分割主權:憲法把某些權力給中央政府,另一些保留給各州,任何一方都不能廢除另一方。這種形式適合國土廣大的國家(美國、俄羅斯、巴西、澳洲),或是境內有多個民族或語言的國家(瑞士、比利時、印度、奈及利亞、衣索比亞),因為它讓各地區能自行管理自己的學校、警察或語言。德國的聯邦制度有 ${M.LANDER} 個邦,是 1945 年後設計的,為了避免權力再次集中。</p>
      <p>依這裡的計算,共有 ${M.FEDERAL.length + M.FED_SMALL.length} 個聯邦國家(地圖上的 ${M.FEDERAL.length} 個加上 ${M.FED_SMALL.join(', ')}),但其中包含許多最大的國家,世界上約有五分之二的人口住在聯邦國家(聯邦論壇 Forum of Federations)。</p>
      <p><b>介於兩者之間。</b>單一制國家可以<b>下放</b>權力而不變成聯邦:</p>
      <table class="data">
        <tr><th>單一制國家</th><th>下放給</th></tr>
        ${M.DEVOLVED.map(d => `<tr><td>${d.country === 'Greenland' ? 'Denmark' : d.country}</td><td>${d.what}</td></tr>`).join('')}
      </table>
      <p>利弊得失:單一制國家能快速行動、一視同仁,但可能忽視地區的少數族群,這會助長分離主義;聯邦制國家能容納多元,但可能行動緩慢、各州之間不平等,並使地區分歧根深蒂固。</p>
      <p>圖中:${red('red')} 是地圖上的聯邦國家,${blue('blue')} 是下放權力的單一制國家。前方是兩種模型:單一制國家中,權力從中央向外流到只擁有被借出權力的省;聯邦制國家中,${blue('blue')} 個州有自己的權力,權力雙向流動。</p>`,
    cam: { target: [ST.govern, 0, 3.2], az: 0, el: 60, dist: 102 }, lit: 'federal', look: {}, scene: 'govern',
    fig: "單一制與聯邦制",
  },
  {
    kicker: '4.8', title: "界定權力下放因素", sub: "是什麼把地區從國家拉開",
    body: `
      <p class="lede">有幾種因素把國家推向<b>權力下放</b>,也就是把權力移轉給地區,或是地區分離出去:${M.FACTORS.join(', ')}。大多數實際案例結合了好幾種。</p>
      <p><b>自然地理。</b>距離、山脈和水域把地區與核心分隔開來。像印尼這樣散布在數千座島嶼上的<b>分裂國家</b>,或是菲律賓,難以整合各個部分,亞齊、東帝汶(2002 年獨立)和民答那峨都曾爆發分離主義。遠離首都的島嶼(科西嘉、格陵蘭)往往有自己的認同。</p>
      <p><b>族群分離主義。</b>集中在一個地區、有自己語言或宗教的民族,可能尋求自治或獨立:蘇格蘭、加泰隆尼亞、巴斯克地區、法蘭德斯、科索沃、加拿大的魁北克(1980 年的公投失敗,1995 年則以些微差距落敗)。</p>
      <p><b>恐怖主義</b>,即對平民使用暴力以迫使政治改變,一些分離主義運動曾使用過:北愛爾蘭衝突中的愛爾蘭共和軍(IRA)、巴斯克地區的 ETA、科西嘉的 FLNC、俄羅斯的車臣分離分子。它可能贏得讓步,也可能讓國家變得更強硬。</p>
      <p><b>經濟與社會問題。</b>發展不均會雙向助長怨恨:較富裕的地區反對補貼較貧窮的地區(加泰隆尼亞、法蘭德斯、義大利北部),較貧窮或被忽視的地區則抗議被剝削或被排除(蘇格蘭對北海石油的爭論)。</p>
      <p><b>民族統一主義</b>(irredentism)是一個國家對鄰國境內有本民族居住的領土提出主張:2014 年俄羅斯從烏克蘭併吞克里米亞,理由是當地說俄語的居民;納粹德國併吞蘇台德區(1938);索馬利亞為歐加登與衣索比亞開戰(1977–1978)。</p>
      <table class="data">
        <tr><th>地區</th><th>因素</th><th></th></tr>
        ${M.DEVO.map(r => `<tr><td>${r.name}</td><td>${r.f.map(i => M.FACTORS[i]).join(', ')}</td><td>${r.what}</td></tr>`).join('')}
      </table>
      <p>蘇格蘭議會(${M.SCOT.parl})顯示出為了讓一個地區滿意而進行的權力下放;它的 ${M.SCOT.y} 年公投(${M.SCOT.yes}% 贊成,${M.SCOT.no}% 反對)顯示壓力仍在持續。</p>
      <p>圖中:${red('red')} 是各個地區,被點名的升起;前方是因素矩陣,適用的地方有一個紅色方塊。</p>`,
    cam: { target: [ST.devo, 0, -0.8], az: 0, el: 60, dist: 70 }, lit: 'matrix', look: {}, scene: 'devo',
    fig: "正在拉開的地區",
  },
  {
    kicker: '4.9', title: "對主權的挑戰", sub: "分裂、超國家組織與變遷的氣候",
    body: `
      <p class="lede">國家主權受到三方面的挑戰:來自下方的權力下放與分裂;來自上方的超國家組織,國家把一些權力交給它們;以及跨越邊界的問題,是任何一個國家都無法單獨解決的,例如氣候變遷。</p>
      <p><b>權力下放與分裂。</b>蘇聯在 ${M.USSR.end} 年沿著各共和國的界線解體成 ${M.USSR.republics} 個獨立國家。南斯拉夫從 ${M.YUGO.from} 年起分裂成 ${M.YUGO.states} 個國家(斯洛維尼亞、克羅埃西亞、波士尼亞與赫塞哥維納、塞爾維亞、蒙特內哥羅、北馬其頓和科索沃),經歷了帶來「種族清洗」和斯雷布雷尼察種族滅絕(1995)的戰爭。捷克斯洛伐克在 1993 年和平分裂。蘇丹南部是非洲人、大多信仰基督教或泛靈信仰,與阿拉伯人、穆斯林的北部打了幾十年的仗;在 ${M.SSUDAN.vote} 年的公投中,${M.SSUDAN.yes}% 投票贊成分離,南蘇丹成為最新的聯合國會員國。</p>
      <p><b>超國家組織</b>是由三個以上國家組成的聯盟,它們為了共同目標而放棄一些主權:貿易、國防、環境。</p>
      <table class="data">
        <tr><th>組織</th><th>成立</th><th>成員</th></tr>
        ${M.SUPRA.map(o => `<tr><td>${o.name}</td><td>${o.y}</td><td>${o.n}${o.note ? ` (${o.note})` : ''}</td></tr>`).join('')}
      </table>
      <p><b>歐洲聯盟</b>走得最遠:商品、資本、服務和人員自由流動的單一市場;大多數成員使用共同貨幣歐元;法律凌駕於國家法律之上。它從 1958 年的六個成員成長到英國在 ${M.LEFT['United Kingdom']} 年離開之前的 ${M.euCount(2019)} 個,英國是在 2016 年一場主要圍繞主權而爭論的公投後離開的。北約(NATO)是軍事聯盟,成員承諾攻擊其中一國就是攻擊所有國家;非洲聯盟和東協(ASEAN)協調政治與貿易;北極理事會匯集了八個北極國家。</p>
      <table class="data">
        <tr><th>加入 EEC 或歐盟</th><th></th></tr>
        ${Object.keys(M.EU).map(y => `<tr><td>${y}</td><td>${euIn(y)}</td></tr>`).join('')}
      </table>
      <p><b>氣候變遷。</b>海平面上升威脅低窪島國(吐瓦魯、吉里巴斯、馬爾地夫)的領土,引發一個問題:國家在失去土地之後還能不能存續;2023 年,澳洲同意讓吐瓦魯人有權遷往澳洲。北極冰融開通了新的航線和海底資源,北極國家對大陸礁層提出彼此競爭的主張。</p>
      <p>圖中:${red('red')} 每個國家從加入 EEC 或歐盟的那一年起升起(東德隨 ${M.EAST_JOIN} 年統一,英國在 ${M.LEFT['United Kingdom']} 年後消失);${blue('blue')},站在它們上面的,是蘇聯、南斯拉夫和捷克斯洛伐克分裂後誕生的國家;方格紙上是計數。</p>`,
    cam: { target: [ST.sover, 1.0, 0.6], az: 0, el: 56, dist: 66 }, lit: 'eu', look: {}, scene: 'sover',
    fig: "歐洲,1950–2026 年",
  },
  {
    kicker: '4.10', title: "離心力與向心力的後果", sub: "是什麼把國家拉開,又是什麼把它維繫在一起",
    body: `
      <p class="lede"><b>離心力</b>分裂國家,可能導致它失敗;<b>向心力</b>則使它團結。國家能不能維繫在一起,取決於兩者之間的平衡,而這種平衡是會改變的。</p>
      <p><b>離心力</b>:<b>族群民族主義</b>,即民族對自己的忠誠高於對國家;<b>發展不均</b>,即一個地區繁榮而另一個被忽視;<b>無國家民族</b>與分離主義運動;宗教分歧;軟弱或貪腐的政府。當它們獲勝時,國家可能分裂,或成為<b>失敗國家</b>,即無法再提供安全或基本服務、無法控制其領土的國家:1991 年後的索馬利亞,有二十年沒有有效的中央政府;被內戰撕裂的葉門和南蘇丹;有時候的阿富汗。失敗國家可能成為武裝團體的避風港,並把難民送過邊界。</p>
      <p><b>向心力</b>:作為共同公民認同的<b>民族主義</b>,以旗幟、國歌、節日和國家故事建立;<b>共同的制度</b>,教授單一語言和歷史的公立學校、法院、軍隊;<b>共同的基礎建設</b>,把各地區相互連結並連到首都的道路、鐵路和通訊(美國的州際公路系統,於 ${M.INTERSTATE} 年批准;中國的高速鐵路網);共同的外部威脅;以及各地區之間公平分享財富與權力。</p>
      <table class="data">
        <tr><th>離心力(分裂)</th><th>向心力(團結)</th></tr>
        <tr><td>族群民族主義、分離主義</td><td>公民民族主義、共同認同</td></tr>
        <tr><td>發展不均</td><td>共同的基礎建設與經濟整合</td></tr>
        <tr><td>國家內部的無國家民族</td><td>包容少數族群的制度(權力下放、聯邦制)</td></tr>
        <tr><td>宗教或語言分歧</td><td>共同的語言,或對多種語言的包容</td></tr>
      </table>
      <p><b>後果。</b>同一個國家可以同時表現出兩者。瑞士有四種國家語言,靠聯邦制、直接民主和強大的公民認同維繫在一起。比利時分成說荷蘭語和說法語的兩部分,權力下放得如此徹底,以至於 2010–2011 年有 541 天沒有民選政府。南斯拉夫在 1980 年後,族群民族主義壓倒了共同認同,在戰爭中分崩離析。民族主義本身也是雙面刃:它團結民族國家,卻分裂多民族國家。</p>
      <p>作為對策的<b>權力下放</b>兩種結果都可能出現:自治可能讓一個地區滿意(蘇格蘭、加泰隆尼亞的自治章程),也可能助長更多的要求。超國家合作可以把國家綁在一起,也可能像英國脫歐一樣,以主權之名引發反彈。</p>
      <p>圖是一個模型,不是資料:一個有六個地區的國家,有三個 ${red('red')} 離心力向外拉,三個 ${blue('blue')} 向心力向內推,各自起伏;只要紅色勝過藍色,國家就會裂開。</p>`,
    cam: { target: [ST.forces, 0, 0.4], az: 0, el: 52, dist: 46 }, lit: 'centrifugal', look: {}, scene: 'forces',
    fig: "離心力與向心力",
  },
];

export const PLATES = {
  states: { text: `世界各國,每個升到四種高度之一,使相鄰的兩國不同、每條邊界都看得見:政治地圖。聯合國有 ${M.UN.members} 個會員國。`, facts: () => [["聯合國會員國", `${M.UN.members}`], ['observers', M.UN.observers.join(', ')]] },
  example: { text: "本章逐一造訪的國家:民族國家、多民族國家、最新的國家、聯邦、單一制國家、分裂國家。", facts: s => { const e = M.coverNow(s.c); return [['state', e.name], ['', e.what]]; } },
  kurds: { text: `庫德人占多數的土地(大略範圍),橫跨 ${M.KURDS.states.join(', ')}:約有 ${M.KURDS.lo}–${M.KURDS.hi} 百萬人的民族,沒有自己的國家。`, facts: () => [['people', `約 ${M.KURDS.lo}–${M.KURDS.hi} 百萬(估計)`], ['states', M.KURDS.states.join(', ')]] },
  krg: { text: `伊拉克的庫德斯坦地區:依伊拉克 ${M.KURDS.krg} 年憲法享有自治,有自己的議會和部隊。它在 ${M.KURDS.vote} 年舉行的獨立公投未獲承認。`, facts: () => [['autonomy', `${M.KURDS.krg} constitution`], ['referendum', `${M.KURDS.vote}:${M.KURDS.yes}% 贊成`]] },
  ...Object.fromEntries(M.KINDS.map(k => [k.key, { text: `${k.name}:${{ nstate: "一個國家,一個民族(幾乎)。", multinational: "一個國家,多個民族。", multistate: "一個民族分散在兩個以上的國家。", stateless: "一個民族(紅色),在好幾個國家中都是少數,自己卻沒有國家。", autonomous: "國家的一個地區(升起),在某些事務上享有自治。" }[k.key]}`, facts: () => [['example', k.eg], ["已繪出的國家", `${k.states}`]] }])),
  colonies: { text: "非洲的殖民統治:英國領地最高,法國次之,其他強權(德國、比利時、葡萄牙、義大利、西班牙)最低。德國殖民地在第一次世界大戰後轉給託管國。", facts: s => { const y = M.afYear(s.c); return [['year', Y(y)], ["尚未獨立", `${M.AF_STATES.length - M.afFree(y)}`]]; } },
  free: { text: "獨立的非洲國家,各從其獨立日開始;衣索比亞和賴比瑞亞自始獨立(義大利於 1936–1941 年占領衣索比亞)。", facts: s => { const y = M.afYear(s.c); return [['year', Y(y)], ['independent', `${M.afFree(y)} of ${M.AF_STATES.length}`], [`${M.YEAR_OF_AFRICA}`, `${M.inYear(M.YEAR_OF_AFRICA).length} states`]]; } },
  wsahara: { text: "西撒哈拉:1975 年前屬西班牙,此後大部分由摩洛哥控制、由波利薩里奧陣線(Polisario Front)主張主權;是非自治領土,不是國家。", facts: () => [["西班牙統治到", '1975']] },
  shatter: { text: "作為破碎地帶的中東:內部因宗教、族群和政治而分裂,並受外部強權爭奪。", facts: () => [["所示國家", `${M.SHATTER.length}`]] },
  choke: { text: "咽喉要道:貿易必須通過的海峽和運河。誰控制其中一處,誰就對貿易握有權力。", facts: s => { const k = M.chokeNow(s.c); return [['now', k.name], ['', k.what]]; } },
  tankers: { text: "穿過咽喉要道的三條航線上的油輪:波斯灣到東亞(荷莫茲、麻六甲)、到歐洲(荷莫茲、曼德海峽、蘇伊士、直布羅陀),以及美國墨西哥灣沿岸經巴拿馬。", facts: () => M.ROUTES.map(r => [r.name, `所示油輪 ${r.ships} 艘`]) },
  ...Object.fromEntries(M.BTYPES.map(b => [b.key, { text: `${b.name}邊界,${b.note}:${b.eg}(${b.when})。`, facts: () => [['type', b.name], ['example', b.eg], ['drawn', b.when]] }])),
  coast: { text: "一個沿海國。它在海上的各海域從基線(沿海岸的低潮線)量起。", facts: () => [["海里", `${M.NMI} km`]] },
  terr: { text: `領海,至 ${M.UNCLOS.terr} 海里:擁有主權,如同在陸地上,外國船舶享有無害通過權。鄰接區,至 ${M.UNCLOS.contig}:海關、移民和污染方面的法律。`, facts: s => [['ship', `離岸 ${Math.round(M.shipAt(s.c))} 海里`], ['zone', M.zoneAt(M.shipAt(s.c))]] },
  eez: { text: `專屬經濟海域,至 ${M.UNCLOS.eez} 海里(UNCLOS,${M.UNCLOS.signed}):只有沿海國可以捕魚和開採石油、天然氣與礦物。`, facts: s => [['ship', `離岸 ${Math.round(M.shipAt(s.c))} 海里(${Math.round(M.shipAt(s.c) * M.NMI)} 公里)`], ['zone', M.zoneAt(M.shipAt(s.c))]] },
  high: { text: "公海:在所有 EEZ 之外,對所有國家開放。", facts: () => [] },
  ship: { text: "一艘外國船從海岸向外駛去:它可以做什麼,取決於它所在的海域。", facts: s => [['distance', `${Math.round(M.shipAt(s.c))} nmi`], ['zone', M.zoneAt(M.shipAt(s.c))]] },
  ...Object.fromEntries(M.STAGES.map(st => [st.key, { text: `一條${st.name}邊界:${st.what}。`, facts: () => [['stage', `${M.STAGES.indexOf(st) + 1} of ${M.STAGES.length}`]] }])),
  voters: { text: `一個假設國家的選民:${M.VOTES.red} 位紅方、${M.VOTES.blue} 位藍方,分布在 ${M.GRID.cols * M.GRID.rows} 個投票區。`, facts: () => [['red', `${M.VOTES.red}`], ['blue', `${M.VOTES.blue}`]] },
  ...Object.fromEntries(M.PLANS.map((P, i) => [P.key, { text: `${P.name[0].toUpperCase() + P.name.slice(1)}: ${P.how}.`, facts: () => [["紅黨席次", `${S[i].red}`], ["藍方席次", `${S[i].blue}`], ['districts', S[i].districts.map(d => `${d.red}–${d.blue}`).join(' · ')]] }])),
  seats: { text: "每種劃分方案給出的席次,每個選區一席。", facts: s => { const P = M.PLANS[M.planNow(s.c).k], r = M.seats(P); return [['plan', P.name], ['red', `${r.red}`], ['blue', `${r.blue}`]]; } },
  federal: { text: `聯邦國家:地圖上有 ${M.FEDERAL.length} 個(以及 ${M.FED_SMALL.join(', ')})。它們的憲法在中央政府與各州之間劃分權力。`, facts: () => [["在地圖上", `${M.FEDERAL.length}`]] },
  devolved: { text: "把權力下放給各地區、但沒有成為聯邦的單一制國家。", facts: () => M.DEVOLVED.map(d => [d.country, d.what]) },
  unitary: { text: "單一制國家:權力從中央向外流到只擁有被借出權力的省。", facts: () => [['example', 'France']] },
  federation: { text: "聯邦制國家:憲法賦予各州自己的權力,權力雙向流動。", facts: () => [['example', "美國、德國、印度"]] },
  ...Object.fromEntries(M.DEVO.map(r => [r.key, { text: `${r.name}: ${r.what}.`, facts: () => [['factors', r.f.map(i => M.FACTORS[i]).join(', ')]] }])),
  matrix: { text: "每個地區適用哪些權力下放因素:適用的地方有一個紅色方塊。大多數地區結合了好幾種。", facts: s => { const r = M.DEVO[M.devoNow(s.c).k]; return [['region', r.name], ['factors', r.f.map(i => M.FACTORS[i]).join(', ')]]; } },
  eu: { text: "歐洲聯盟(1993 年前為 EEC),各國從加入那一年起;東德隨 1990 年統一;英國於 2020 年離開。", facts: s => { const y = M.euYear(s.c); return [['year', Y(y)], ['members', `${M.euCount(y)}`]]; } },
  newstates: { text: "蘇聯(1991)、南斯拉夫(自 1991 年起)和捷克斯洛伐克(1993)分裂後誕生的國家。", facts: s => { const y = M.euYear(s.c); return [['year', Y(y)], ["地圖上的新國家", `${M.newCount(y)}`]]; } },
  count: { text: "各年份的 EEC 和歐盟成員。", facts: s => [['members', `${M.euCount(M.euYear(s.c))}`]] },
  state: { text: "一個有六個地區的國家。只要向心力(藍)勝過離心力(紅),它就能維繫;力量的大小僅供示意。", facts: s => { const x = M.sums(s.c); return [['centrifugal', x.out.toFixed(1)], ['centripetal', x.inn.toFixed(1)]]; } },
  centrifugal: { text: "離心力使國家分裂:族群民族主義、發展不均、無國家民族與分離主義。", facts: s => M.FORCES.filter(f => f.pal === 'red').map(f => [f.name, M.pull(f, s.c).toFixed(1)]) },
  centripetal: { text: "向心力使國家團結:作為共同認同的民族主義、共同的基礎建設、共同的制度。", facts: s => M.FORCES.filter(f => f.pal === 'blue').map(f => [f.name, M.pull(f, s.c).toFixed(1)]) },
};
function Y(y) { return `${Math.floor(y)}`; }
