// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, yr = M.yr, span = M.span;

export const PAGES = [
  {
    kicker: "第 8 章", title: "古羅馬", sub: "從一座城市到一個帝國",
    body: `
      <p class="lede">羅馬最初只是台伯河畔七座山丘上的一個農民小鎮,位於義大利半島中部。羅馬傳說說,雙胞胎羅慕路斯和雷穆斯在 ${yr(M.FOUNDED)} 建立了它。</p>
      <p>義大利的位置幫助它成長。這座半島位於地中海中央,有良田,北邊的阿爾卑斯山也提供了一些保護。羅馬向鄰居學習:北邊的伊特拉斯坎人曾統治它一段時間,還有南邊的希臘殖民地。</p>
      <p>在接下來的幾個世紀裡,羅馬從一座由國王統治的城市,變成<b>共和國</b>,再變成環繞地中海的<b>帝國</b>;羅馬人稱地中海為 <i>mare nostrum</i>,意思是「我們的海」。圖中以<span style="color:var(--red)">紅色</span>顯示羅馬的土地逐漸擴大,在 ${yr(M.GROW.to)} 達到最大。</p>`,
    cam: { target: camAt('map', 18, 40), az: 0, el: 62, dist: 64 }, lit: 'rome', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'map',
    fig: "羅馬的領土擴大",
  },
  {
    kicker: '8.1', title: "羅馬共和國", sub: "權力共享,互相制衡",
    body: `
      <p class="lede">${yr(M.REPUBLIC)},羅馬人趕走了最後一位國王,建立了<b>共和國</b>,這是一種由公民選出領袖來治理的政府。</p>
      <ul class="rules">
        <li>兩位<b>執政官</b>由選舉產生,任期一年,領導政府和軍隊。每人都可以用<b>否決權</b>(veto,拉丁語意思是「我禁止」)阻止對方,所以誰也不能變成國王。</li>
        <li><b>元老院</b>約有 ${M.SENATE} 名終身任職的成員,向執政官提供建議,並掌管開支。遇到緊急情況,可以授予一位<b>獨裁官</b>完整的權力,最長六個月。</li>
        <li>公民在<b>公民大會</b>中投票。起初是<b>貴族</b>,也就是古老的名門家族,擔任官職。<b>平民</b>,也就是一般公民,爭取發言權,並贏得了自己的官員,即<b>護民官</b>(從 ${yr(M.TRIBUNES)} 起),他們可以否決對平民不利的法律。</li>
        <li>約在 ${yr(M.TABLES)},羅馬的法律被寫在<b>十二銅表</b>上,立在廣場中,讓每個人都能知道。</li>
      </ul>
      <p>制衡、元老院、否決權和成文法:美國憲法的起草者研究過羅馬共和國。</p>`,
    cam: { target: [ST.gov + 1, 0.6, -0.6], az: 0, el: 30, dist: 40 }, lit: 'consuls', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'gov',
    fig: "執政官、元老院、護民官與十二銅表法",
  },
  {
    kicker: '8.2', title: "羅馬擴張", sub: "布匿戰爭",
    body: `
      <p class="lede">到了 ${yr(M.PUNIC[0][0])},羅馬統治了義大利大部分地區。它把被擊敗的民族變成盟友,有時也讓他們成為公民,而且由受過訓練的公民兵組成的軍隊<b>軍團</b>不斷獲勝。</p>
      <p>羅馬最大的對手是<b>迦太基</b>,一座位於北非的貿易城市。兩國打了三次<b>布匿戰爭</b>:</p>
      <ul class="rules">
        <li>${span(...M.PUNIC[0])}:羅馬建立海軍,贏得西西里島。</li>
        <li>${span(...M.PUNIC[1])}:迦太基的將軍<b>漢尼拔</b>帶著軍隊和戰象從西班牙翻越阿爾卑斯山,如圖所示,並在 ${yr(-216)} 的坎尼擊潰了羅馬人。但羅馬不肯放棄。一支羅馬軍隊攻打迦太基本土,西庇阿在 ${yr(-202)} 的札馬擊敗了漢尼拔。</li>
        <li>${span(...M.PUNIC[2])}:羅馬徹底毀滅了迦太基。</li>
      </ul>
      <p>在同一時期,羅馬還征服了希臘和西班牙大部分地區。財富和被奴役的俘虜大量湧入,但小農民的土地被富有的地主奪走,貧富差距也越來越大。</p>`,
    cam: { target: camAt('map', 8, 41), az: 0, el: 62, dist: 40 }, lit: 'hannibal', look: { hannibal: 1, paul: 0, emp: 0 }, scene: 'hannibal',
    fig: "漢尼拔翻越阿爾卑斯山",
  },
  {
    kicker: '8.3', title: "從共和國到帝國", sub: "凱撒與奧古斯都",
    body: `
      <p class="lede">西元前 1 世紀,羅馬將軍帶著效忠於他們的軍隊,為了權力打起內戰。</p>
      <ul class="rules">
        <li><b>凱撒</b>征服了高盧(今天的法國),並在 ${yr(M.GOV.rubicon)} 率領軍隊渡過盧比孔河進入義大利,展開內戰。他獲勝後被任命為終身獨裁官。</li>
        <li>擔心他會讓自己當國王的元老們,在 ${yr(M.GOV.caesar)} 的 3 月 15 日(也就是三月望日)把他刺死。</li>
        <li>他的養子兼繼承人屋大維,在 ${yr(M.GOV.actium)} 的亞克興角戰役中擊敗了對手安東尼和克麗奧佩特拉。${yr(M.GOV.augustus[0])},元老院授予他<b>奧古斯都</b>的稱號,意思是「受人尊崇的人」。</li>
      </ul>
      <p>奧古斯都保留了元老院和執政官,但他掌控軍隊並做出決定:他是羅馬的第一位<b>皇帝</b>。他統治到 ${yr(M.GOV.augustus[1])}。圖中呈現這個轉變:舊的官職還在,但有一個人站在它們之上。</p>`,
    cam: { target: [ST.gov, 1.0, -1.2], az: 0, el: 30, dist: 40 }, lit: 'emperor', look: { hannibal: 0, paul: 0, emp: 1 }, scene: 'emp',
    fig: "一個人凌駕於共和國之上",
  },
  {
    kicker: '8.4', title: "羅馬和平", sub: "道路、水道橋與拱門",
    body: `
      <p class="lede">從奧古斯都到皇帝馬可·奧理略去世,約 ${span(...M.ENG.pax)},帝國享有大約 200 年的和平與秩序,稱為<b>羅馬和平</b>(Pax Romana,意思是「羅馬的和平」)。貿易成長,而同一套法律和同一種貨幣把帝國維繫在一起。</p>
      <ul class="rules">
        <li><b>道路</b>:約 ${k(M.ENG.roads)} 公里的主要道路一層層鋪成,連結整個帝國,運送軍隊、商人和消息。</li>
        <li><b>水道橋</b>:石造的水槽和橋憑著重力,把水從泉水和河流往下運到城市。${M.ENG.aqueducts} 供應羅馬城。</li>
        <li><b>拱門</b>能承受重物:楔形的石塊互相擠壓,由頂端的<b>拱心石</b>鎖緊,如圖所示。拱門、拱頂和圓頂,加上堅固的羅馬<b>混凝土</b>,讓羅馬人能蓋出巨大的建築。</li>
        <li><b>羅馬競技場</b>在 ${yr(M.ENG.colosseum)} 啟用,可容納約 ${k(M.ENG.crowd)} 人。<b>萬神殿</b>的混凝土圓頂寬約 ${M.ENG.pantheon} 公尺,至今仍屹立不搖。</li>
      </ul>
      <p>羅馬的語言<b>拉丁語</b>演變成義大利語、西班牙語、法語、葡萄牙語和羅馬尼亞語,也給了英語數以千計的詞彙。</p>`,
    cam: { target: [ST.eng - 1.5, 1.6, 0.8], az: 0, el: 22, dist: 46 }, lit: 'keystone', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'eng',
    fig: "拱門、水道橋與道路",
  },
  {
    kicker: '8.5', title: "基督教的興起", sub: "從猶太地區傳到整個帝國",
    body: `
      <p class="lede">基督教始於拿撒勒的<b>耶穌</b>,他是羅馬猶太行省的一位猶太教師。他教導人要愛上帝、愛鄰人,並要寬恕。約在 ${yr(M.FAITH.jesus[1])},羅馬總督把他釘上十字架。他的追隨者相信他從死裡復活,並且是彌賽亞,也就是基督。</p>
      <ul class="rules">
        <li>使徒<b>保羅</b>約在 ${span(...M.PAUL.years)} 走遍帝國東部,建立教會並寫信給他們,後來以囚犯的身分被送往羅馬。羅馬的道路和和平讓這樣的旅行成為可能。</li>
        <li>因為基督徒不肯敬拜羅馬的神或皇帝,一些皇帝迫害他們,從 ${yr(M.FAITH.nero)} 的尼祿開始。</li>
        <li>皇帝<b>君士坦丁</b>成為基督徒。他的<b>米蘭敕令</b>(${yr(M.FAITH.milan)})允許基督徒自由敬拜。${yr(M.FAITH.official)},基督教成為帝國的官方宗教。</li>
      </ul>
      <p>教會依照帝國的方式組織自己,以羅馬主教(後來稱為<b>教宗</b>)作為西方的領袖。</p>`,
    cam: { target: camAt('map', 25, 37.5), az: 0, el: 62, dist: 42 }, lit: 'paul', look: { hannibal: 0, paul: 1, emp: 0 }, scene: 'paul',
    fig: "保羅的旅程",
  },
  {
    kicker: '8.6', title: "羅馬的衰亡與拜占庭", sub: "西方滅亡;東方延續",
    body: `
      <p class="lede">${M.ENG.pax[1]} CE 之後,帝國變弱了。在一次危機(${span(...M.FALL.crisis)})中,約 50 年間有超過 20 位皇帝在位,大多數都被殺。</p>
      <ul class="rules">
        <li><b>內部</b>:物價上漲、賦稅沉重、官員貪腐,以及帝國大到無法防守。</li>
        <li><b>外部</b>:哥德人和汪達爾人等日耳曼民族,在亞洲匈人的推擠下越過了邊界。</li>
      </ul>
      <p>君士坦丁建了一座新首都<b>君士坦丁堡</b>,在 ${yr(M.FALL.constantinople)} 落成。${yr(M.FALL.split)},帝國永久分裂為西部和東部。西哥德人在 ${yr(M.FALL.sacks[0])} 洗劫了羅馬,汪達爾人在 ${yr(M.FALL.sacks[1])} 也洗劫了羅馬。${yr(M.FALL.end)},一位日耳曼將軍廢黜了最後一位西羅馬皇帝:歷史學家常稱這是<b>羅馬的衰亡</b>。</p>
      <p>東部的帝國後來稱為<b>拜占庭帝國</b>,又延續了將近 1,000 年,直到 ${M.FALL.last} CE。它的皇帝<b>查士丁尼</b>(統治期 ${span(...M.FALL.justinian)})奪回了義大利和北非,建造了聖索菲亞大教堂,並把羅馬的法律彙編成<b>查士丁尼法典</b>,這是今天歐洲許多地方法律的基礎。</p>`,
    cam: { target: camAt('fall', 18, 40), az: 0, el: 62, dist: 64 }, lit: 'east', look: { hannibal: 0, paul: 0, emp: 0 }, scene: 'fall',
    fig: "西方與東方",
  },
];

export const PLATES = {
  mapland: { text: "地中海世界,義大利位於中心。", facts: () => [] },
  rome: { text: "羅馬統治的土地,隨著年代推移而擴大。", facts: s => { const y = M.growYear(s.c); return [['year', yr(y)], ["羅馬是", M.eraOf(y) === 'kings' ? "由國王統治" : `a ${M.eraOf(y).toLowerCase()}`]]; } },
  hannibal: { text: "漢尼拔從西班牙出發,翻越阿爾卑斯山,進入義大利的行軍路線。", facts: () => [["出發", yr(M.HANNIBAL.from)], ["坎尼", yr(-216)]] },
  paul: { text: "保羅的旅程,以及他以囚犯身分前往羅馬的航程。", facts: () => [['journeys', `about ${span(...M.PAUL.years)}`]] },
  places: { text: "這一頁出現的城市和戰場。", facts: () => [] },
  consuls: { text: "兩位執政官,每年選出,領導政府和軍隊。每人都可以否決對方。", facts: () => [['consuls', `${M.GOV.consuls}`], ['term', `${M.GOV.term} year`]] },
  senate: { text: "元老院:約 300 名終身任職的成員,向執政官提供建議並掌管開支。", facts: () => [['members', `about ${M.SENATE}`]] },
  people: { text: "公民:貴族和平民,在公民大會中投票。", facts: () => [] },
  tribunes: { text: "護民官,由平民選出來保護他們,擁有否決權。", facts: () => [['from', yr(M.TRIBUNES)]] },
  tables: { text: "十二銅表法:羅馬第一部成文法,立在廣場中讓所有人都看得見。", facts: s => [['written', `about ${yr(M.TABLES)}`], ["顯示的銅表", `12 人中有 ${M.TABLET(s.c) + 1} 人`]] },
  emperor: { text: "皇帝:從奧古斯都起,由一個人掌握真正的權力。", facts: () => [["奧古斯都", span(...M.GOV.augustus)]] },
  arch: { text: "拱門:楔形的石塊互相推擠,把重量向下傳到橋墩。", facts: s => [['now', M.archStep(s.c)]] },
  keystone: { text: "拱心石最後才放在頂端,把拱門鎖緊,即使沒有木架也能撐住。", facts: () => [] },
  frame: { text: "在拱心石放上去之前,由一個木架撐住石塊。", facts: () => [] },
  aqueduct: { text: "水道橋:拱門撐著一條微微向下傾斜、通往城市的水槽。", facts: () => [["通往羅馬的水道橋", `${M.ENG.aqueducts}`]] },
  water: { text: "水只靠重力移動,一路往低處流。", facts: () => [] },
  road: { text: "一層層鋪成的羅馬道路:夯實的泥土、大石塊、碎石和石灰,最上面是鋪路石。", facts: () => [["主要道路", `約${k(M.ENG.roads)}公里`]] },
  fallland: { text: "帝國分裂,從 395 CE 起。", facts: () => [] },
  west: { text: "西羅馬帝國,在 400 年代 CE 被日耳曼民族攻占。", facts: s => { const y = M.fallYear(s.c); return [['year', yr(y)], ['latest', M.fallEvent(y)]]; } },
  east: { text: "東羅馬帝國,也就是拜占庭帝國,首都是君士坦丁堡。", facts: s => { const y = M.fallYear(s.c); return [['year', yr(y)], ["延續到", `${M.FALL.last} CE`]]; } },
  capitals: { text: "羅馬,以及東方的新首都君士坦丁堡。", facts: () => [["君士坦丁堡落成", yr(M.FALL.constantinople)]] },
};
