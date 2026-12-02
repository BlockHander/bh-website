// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const list = a => a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a.at(-1)}` : a[0];

export const PAGES = [
  {
    kicker: "第 12 章", title: "文藝復興、宗教改革與探險", sub: "約 1350–1650 年",
    body: `
      <p class="lede">黑死病之後,歐洲變化得很快。在義大利富裕的城市裡,藝術家和學者回頭向古希臘和古羅馬尋找新的想法。這場學問與藝術的重生稱為<b>文藝復興</b>(Renaissance),在法語裡是「重生」的意思。</p>
      <p>一位德國金匠學會印刷書籍後,新想法傳得很快。印刷的聖經和小冊子幫助一位名叫馬丁·路德的修士讓西歐的教會分裂,這就是<b>宗教改革</b>。而歐洲的水手為了尋找通往亞洲香料的海路,橫越了海洋,把世界的兩半永遠連在一起。</p>
      <p>圖中呈現文藝復興開始的地方:${red("義大利城邦")}。</p>`,
    cam: { target: camAt('eu', 10, 47), az: 0, el: 62, dist: 48 }, lit: 'italy', look: { reform: 0, ex: 0 }, scene: 'eu',
    fig: "義大利,文藝復興開始的地方",
  },
  {
    kicker: '12.1', title: "義大利城邦", sub: "貿易、銀行業與贊助者",
    body: `
      <p class="lede">義大利不是一個國家,而是許多獨立的<b>城邦</b>。它們和東地中海的貿易(十字軍東征也推了一把)使它們成為歐洲最富有的地方之一。</p>
      <table class="data">
        ${M.CITIES.map(c => `<tr><td>${c.name}</td><td>${c.what}</td></tr>`).join('')}
      </table>
      <p>在佛羅倫斯,<b>麥地奇</b>家族靠銀行業致富。從 ${M.MEDICI.cosimo} 起,科西莫·德·麥地奇掌控了這座城市的政府,而他的孫子羅倫佐(死於 ${M.MEDICI.lorenzoDied})以<b>贊助者</b>聞名:就是出錢請藝術家和學者工作的人。富有的家族、商人和教宗競相用美麗的建築和藝術品裝點他們的城市。</p>`,
    cam: { target: camAt('eu', 11, 44), az: 0, el: 62, dist: 32 }, lit: 'cities', look: { reform: 0, ex: 0 }, scene: 'eu',
    fig: "義大利的城邦",
  },
  {
    kicker: '12.2', title: "人文主義與文藝復興藝術", sub: "回頭看向希臘和羅馬",
    body: `
      <p class="lede">文藝復興時期的學者研究古希臘和古羅馬的著作。這場運動稱為<b>人文主義</b>,它重視人的能力,重視歷史、詩歌和哲學的研究,也重視今生,而不只是來世。</p>
      <ul class="rules">
        <li>藝術家運用<b>透視法</b>,讓遠處的東西畫得更小,使平面的畫看起來有深度,並研究人體,把它畫得符合真實樣貌。</li>
        <li><b>達文西</b>(${M.ART.leonardo[0]}–${M.ART.leonardo[1]})畫了<i>《蒙娜麗莎》</i>和<i>《最後的晚餐》</i>,筆記本裡畫滿了解剖研究和機器設計。</li>
        <li><b>米開朗基羅</b>雕出了<i>《大衛》</i>像(${M.ART.david[0]}–${M.ART.david[1]}),並畫了羅馬西斯汀禮拜堂的天頂(${M.ART.sistine[0]}–${M.ART.sistine[1]})。</li>
      </ul>
      <p>建築師<b>布魯內萊斯基</b>解決了別人都解決不了的難題:如何為佛羅倫斯大教堂巨大的十字交會處蓋上屋頂。從 ${M.DOME.from} 到 ${M.DOME.to},他的工人一圈一圈地蓋起圓頂,不用木架支撐,就像圖中那樣。它至今仍是世界上最大的磚造圓頂。</p>`,
    cam: { target: [ST.dome - 1.2, 2.4, 0], az: -18, el: 18, dist: 34 }, lit: 'newring', look: { reform: 0, ex: 0 }, scene: 'dome',
    fig: "布魯內萊斯基的圓頂,1420–1436",
  },
  {
    kicker: '12.3', title: "印刷機", sub: "讓許多人都有書讀",
    body: `
      <p class="lede">印刷術發明以前,歐洲的每一本書都是用手抄的,所以書很稀少也很貴。</p>
      <p>約 ${M.PRESS.year},在德國的美因茨,<b>約翰內斯·古騰堡</b>造出了一台用<b>活字</b>印刷的印刷機:活字是一個個小金屬塊,每個代表一個字母,可以排成一行行,上墨、印刷,然後重複使用。像圖中那樣的印刷機,一天能印數百張。</p>
      <p>古騰堡的聖經約在 ${M.PRESS.bible} 完成,印了約 ${M.PRESS.copies} 本。到了 1500 年,歐洲各地有超過 ${M.PRESS.towns} 個城鎮都有印刷業者在工作。</p>
      <ul class="rules">
        <li>書變便宜了,學會讀書的人也變多了。</li>
        <li>新的想法、地圖和發現比以往傳得更快,學者也能互相檢驗彼此的成果。</li>
        <li>用日常語言印的書變多了,不再只有拉丁文。</li>
      </ul>
      <p>(用雕刻的木板印刷,甚至用活字印刷,早在中國和朝鮮就已發明。)</p>`,
    cam: { target: [ST.press + 0.4, 2.0, 0], az: 18, el: 16, dist: 21 }, lit: 'type', look: { reform: 0, ex: 0 }, scene: 'press',
    fig: "上墨、壓印、拉開",
  },
  {
    kicker: '12.4', title: "宗教改革", sub: "路德、加爾文與天主教的回應",
    body: `
      <p class="lede">許多基督徒對教會領袖的財富不滿,也對販賣<b>贖罪券</b>不滿;教會說,付錢買贖罪券可以縮短人死後為罪所受的刑罰。</p>
      <p>${M.THESES},一位德國修士<b>馬丁·路德</b>在維滕堡寫下<b>《九十五條論綱》</b>,反對這類做法。印刷的副本在幾週內傳遍德國。路德教導說,人是因信仰上帝而得救,不是靠善行或付錢,而且聖經而不是教宗才是最高的權威。他在 ${M.WORMS} 拒絕收回自己的話,並把聖經翻譯成德語。</p>
      <ul class="rules">
        <li>路德和其他脫離教會的人的追隨者,被稱為<b>新教徒</b>。${red("路德宗")} 教會傳遍德國北部和斯堪地那維亞。</li>
        <li>在日內瓦,<b>約翰·加爾文</b>領導一個嚴格的 ${blue("改革宗")} 教會,後來傳到瑞士、荷蘭和蘇格蘭。</li>
        <li>在英格蘭,亨利八世與教宗決裂,並在 ${M.SUPREMACY}(灰色)讓自己成為英國國教會的領袖。</li>
      </ul>
      <p>天主教會以自己的改革來回應,稱為<b>天主教改革</b>。新成立的耶穌會(${M.JESUITS})開辦學校,並派傳教士到世界各地,而<b>特倫托會議</b>(${M.TRENT[0]}–${M.TRENT[1]})在保留天主教教義的同時,終結了一些弊端。南歐仍是天主教地區,之後的一百年裡接連發生宗教戰爭。</p>`,
    cam: { target: camAt('eu', 10, 52), az: 0, el: 62, dist: 54 }, lit: 'lutheran', look: { reform: 1, ex: 0 }, scene: 'reform',
    fig: "歐洲的教會,約 1600 年",
  },
  {
    kicker: '12.5', title: "探險航行", sub: "環繞世界的海路",
    body: `
      <p class="lede">亞洲的香料、絲綢和其他貨物經過許多中間商才到達歐洲,而每經一手,價錢就升高一次。葡萄牙和西班牙想直接航行到亞洲。</p>
      <p>新的工具讓長途航行成為可能:<b>卡拉維爾帆船</b>是一種小而快、能逆風航行的船;磁<b>羅盤</b>;還有<b>星盤</b>,可以用太陽和星星來測定緯度。探險家出航是為了黃金、榮耀,也為了傳播基督教。</p>
      <table class="data">
        <tr><th>誰</th><th>何時</th><th>為了</th><th>做了什麼</th></tr>
        ${M.VOY.map(v => `<tr><td>${v.who}</td><td>${v.years}</td><td>${v.flag}</td><td>${v.what}</td></tr>`).join('')}
      </table>
      <p>隨麥哲倫出發的約 ${M.MAGELLAN.crew[0]} 人中,只有 ${M.MAGELLAN.crew[1]} 人乘最後一艘船回到家;麥哲倫本人在 ${M.MAGELLAN.killed} 死於菲律賓。早在很久以前,從 ${M.ZHENG[0]} 到 ${M.ZHENG[1]},中國的海軍將領<b>鄭和</b>曾率領龐大的艦隊遠達東非,但中國後來停止了這些航行。</p>`,
    cam: { target: camAt('world', 10, 5), az: 0, el: 62, dist: 66 }, lit: 'voyages', look: { reform: 0, ex: 0 }, scene: 'world',
    fig: "四次航行,1487–1522",
  },
  {
    kicker: '12.6', title: "哥倫布大交換", sub: "兩個世界連在一起",
    body: `
      <p class="lede">1492 年之後,植物、動物、人和疾病在大西洋兩岸來回傳播。歷史學家稱之為<b>哥倫布大交換</b>。</p>
      <table class="data">
        <tr><th>${red("前往美洲")}</th><td>${list(M.TO_AMERICAS)}</td></tr>
        <tr><th>${blue("傳到歐洲、非洲和亞洲")}</th><td>${list(M.TO_EUROPE)}</td></tr>
      </table>
      <ul class="rules">
        <li>馬鈴薯和玉米養活了歐洲、非洲和亞洲不斷增加的人口。</li>
        <li>馬和牛改變了美洲大平原上的生活。</li>
        <li>天花等疾病讓美洲原住民毫無免疫力,奪走了美洲極大比例的人口,在許多地方是大多數人。</li>
        <li>歐洲人建立了甘蔗種植園,並強迫被奴役的非洲人在那裡工作,大規模的大西洋奴隸貿易就此展開。</li>
      </ul>`,
    cam: { target: camAt('world', -40, 25), az: 0, el: 62, dist: 40 }, lit: 'exchange', look: { reform: 0, ex: 1 }, scene: 'exchange',
    fig: "橫越大西洋,雙向往返",
  },
  {
    kicker: '12.7', title: "對宇宙的新看法", sub: "科學革命開始",
    body: `
      <p class="lede">幾個世紀以來,大多數歐洲人接受古代的看法:地球靜止不動,位在宇宙的中心,太陽和行星繞著它轉。</p>
      <p>${M.COPERNICUS},波蘭天文學家<b>哥白尼</b>出版了一本書,主張 ${red("太陽")} 位在中心,而 ${blue('Earth')} 只是繞著它轉的行星之一。</p>
      <p>${M.GALILEO.telescope},義大利科學家<b>伽利略</b>製造了一架望遠鏡,並把它對準天空。${M.GALILEO.moons} 他看見四顆衛星繞著木星轉:這證明並非所有東西都繞著地球轉。因為他支持哥白尼的看法,教會在 ${M.GALILEO.trial} 審判他,並逼他收回主張。</p>
      <p>哥白尼和伽利略這樣的科學家,相信觀察和實驗,而不是古老的權威。這種方法,也就是<b>科學方法</b>,開啟了科學革命;它和文藝復興、宗教改革以及大航海一起,標示著近代世界的開端。</p>`,
    cam: { target: [ST.sky, 0, 0], az: 0, el: 48, dist: 38 }, lit: 'sun', look: { reform: 0, ex: 0 }, scene: 'sky',
    fig: "太陽在中心",
  },
];

export const PLATES = {
  euland: { text: "文藝復興與宗教改革時期的歐洲。", facts: () => [] },
  italy: { text: "義大利城邦,因貿易和銀行業而富有。", facts: () => [] },
  cities: { text: "義大利文藝復興的幾座大城市。", facts: () => M.CITIES.map(c => [c.name, c.what]) },
  lutheran: { text: "路德宗教會,從維滕堡向外傳開。", facts: s => { const e = M.refEvent(s.c); return [['year', `${Math.round(M.refYear(s.c))}`], ['latest', e ? e[1] : "路德之前"]]; } },
  reformed: { text: "改革宗(加爾文宗)教會,從日內瓦向外傳開。", facts: () => [["加爾文領導日內瓦", `${M.CALVIN}`]] },
  anglican: { text: "英國國教會,自亨利八世起與羅馬分離。", facts: () => [["《至尊法案》", `${M.SUPREMACY}`]] },
  reformers: { text: "維滕堡、日內瓦和特倫托。", facts: () => [["九十五條論綱", `${M.THESES}`], ["特倫托大公會議", `${M.TRENT[0]}–${M.TRENT[1]}`]] },
  mainz: { text: "美因茨,古騰堡印刷聖經的地方。", facts: () => [['press', `about ${M.PRESS.year}`]] },
  cathedral: { text: "佛羅倫斯大教堂,它巨大的十字交會處空了幾十年。", facts: () => [] },
  dome: { text: "布魯內萊斯基的圓頂,一圈一圈砌成,下面沒有木架。", facts: s => [['year', `${Math.floor(M.domeYear(s.c))}`], ["已砌的圈數(模型)", `${Math.floor(M.ringsUp(s.c) + 1e-6)} of ${M.DOME.rings}`]] },
  newring: { text: "正在砌的那一圈。一旦合攏,每一圈都能自己撐住。", facts: s => [['year', `${Math.floor(M.domeYear(s.c))}`]] },
  lantern: { text: "頂上的採光塔,在圓頂本身完成後才加上去。", facts: () => [] },
  frame: { text: "木製螺旋壓印機:轉動橫桿,就把壓板往下旋到紙上。", facts: () => [] },
  type: { text: "活字:金屬字母排成一行,上墨、印刷,然後重複使用。", facts: () => [] },
  sheets: { text: "印好的紙張,堆起來等著摺疊和裝訂。", facts: s => [["這一批", `${M.sheetsDone(s.c)} sheets`], ["古騰堡聖經", `about ${M.PRESS.copies}`]] },
  worldland: { text: "大航海所連結起來的世界。", facts: () => [] },
  voyages: { text: "正在進行的航行。", facts: s => { const v = M.VOY[M.voyNow(s.c)]; return [['who', v.who], ['when', v.years], ['for', v.flag], ['what', v.what]]; } },
  oldroutes: { text: "已經完成的航行。", facts: () => [] },
  exchange: { text: "橫越大西洋的哥倫布大交換。", facts: () => [] },
  westward: { text: "帶到美洲的東西。", facts: () => [['goods', M.TO_AMERICAS.join(', ')]] },
  eastward: { text: "從美洲帶出的東西。", facts: () => [['goods', M.TO_EUROPE.join(', ')]] },
  sun: { text: "太陽在中心,正如哥白尼所提出的。", facts: () => [["哥白尼的書", `${M.COPERNICUS}`]] },
  orbits: { text: "行星繞太陽的軌道(未依比例)。", facts: () => [] },
  planets: { text: "望遠鏡發明之前已知的行星。", facts: () => [['planets', M.PLANETS.map(p => p[0]).join(', ')]] },
  earth: { text: "地球:眾多行星中的一顆。", facts: () => [] },
  jupiter: { text: "木星最大的四顆衛星,伽利略看見了它們。", facts: () => [['seen', `${M.GALILEO.moons}`]] },
};
