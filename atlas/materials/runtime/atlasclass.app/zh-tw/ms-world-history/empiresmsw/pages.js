// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const ev = (es, y) => { let e = null; for (const x of es) if (x[0] <= y) e = x; return e; };

export const PAGES = [
  {
    kicker: "第 9 章", title: "伊斯蘭教、非洲與美洲", sub: "約 600–1500 CE",
    body: `
      <p class="lede">羅馬的西部帝國分崩離析的同時,其他地方興起了偉大的文明:西南亞出現新的信仰與帝國,西非出現貿易帝國,美洲則有石造的城市。</p>
      <p>${M.MUHAMMAD.hijra} CE,一位名叫穆罕默德的商人帶著追隨者離開麥加,前往麥地那。大約一個世紀之內,從西班牙到印度的土地都在穆斯林的統治下,他所傳授的宗教<b>伊斯蘭教</b>(Islam)也在這些地方傳播。在西非,<b>迦納</b>與<b>馬利</b>的國王靠著橫越撒哈拉運來的黃金致富。在美洲,<b>瑪雅</b>、<b>阿茲特克</b>與<b>印加</b>建造了城市、道路與曆法,完全沒有與非洲、亞洲或歐洲接觸。</p>
      <p>圖中顯示隨著年代推移,穆斯林統治的土地,以 ${red('red')} 表示,從 ${M.MUHAMMAD.died} 的阿拉伯,擴展到 ${M.SPREAD[2].y} 的西班牙與中亞。</p>`,
    cam: { target: camAt('islam', 30, 28), az: 0, el: 62, dist: 84 }, lit: 'rule', look: { mali: 0 }, scene: 'islam',
    fig: "穆斯林的統治從阿拉伯擴展",
  },
  {
    kicker: '9.1', title: "伊斯蘭教的興起", sub: "穆罕默德與五功",
    body: `
      <p class="lede">穆罕默德約在 ${M.MUHAMMAD.born} CE 出生於阿拉伯的貿易城鎮麥加。穆斯林相信,從約 ${M.MUHAMMAD.first} 起,真主透過天使加百列向他傳達訊息。這些訊息後來被寫下來,成為伊斯蘭教的聖書<b>古蘭經</b>。</p>
      <p>穆罕默德教導說只有一位神(安拉,阿拉伯文的「神」)。麥加的許多領袖靠著來城中拜許多神的朝聖者賺錢,因此與他為敵。${M.MUHAMMAD.hijra},他和追隨者遷往麥地那。這次旅程稱為<b>聖遷</b>,是伊斯蘭曆的第 1 年。到 ${M.MUHAMMAD.mecca} 時,穆罕默德已回到麥加,${M.MUHAMMAD.died}他去世時,阿拉伯大部分地區已是穆斯林。</p>
      <p>伊斯蘭教與猶太教、基督教有許多共同的先知,包括亞伯拉罕、摩西與耶穌。它的實踐方式被總結為<b>五功</b>:</p>
      <table class="data">
        ${M.PILLARS.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>`,
    cam: { target: camAt('islam', 40, 23), az: 0, el: 64, dist: 26 }, lit: 'hijra', look: { mali: 0 }, scene: 'islam',
    fig: "從麥加到麥地那,622 年",
  },
  {
    kicker: '9.2', title: "哈里發國", sub: "由許多民族組成的帝國",
    body: `
      <p class="lede">穆罕默德去世後,他的追隨者選出領袖,稱為<b>哈里發</b>(意思是「繼承者」)。阿拉伯軍隊很快從已經衰弱的拜占庭帝國和波斯帝國手中奪下敘利亞、伊拉克、埃及和波斯。</p>
      <ul class="rules">
        <li>對於該由誰來領導的意見不同,使穆斯林分成<b>遜尼派</b>和<b>什葉派</b>,這是今天伊斯蘭教的兩大支派。</li>
        <li><b>倭馬亞王朝</b>的哈里發在大馬士革統治。到了 ${M.SPREAD[2].y},他們的帝國東起印度河,西到西班牙。</li>
        <li>${M.ABBASID.from} 時,<b>阿拔斯王朝</b>掌權,並在 ${M.ABBASID.baghdad} 建立新首都<b>巴格達</b>。那裡的學者在智慧宮等地方,把希臘、波斯和印度的書翻譯成阿拉伯文,還加以補充。</li>
        <li>數學家 ${M.KHWARIZMI} 寫了一本書,<b>代數</b>(algebra)這個詞就是從這本書來的。穆斯林學者也把印度的數字傳了出去,就是我們所說的阿拉伯數字。</li>
      </ul>
      <p>大多數被征服的人可以保有自己的宗教。基督徒和猶太人是「有經人」,他們繳納一種特別稅,就不必當兵。久而久之,許多人改信伊斯蘭教,阿拉伯語也成了做學問的語言。</p>`,
    cam: { target: camAt('islam', 30, 28), az: 0, el: 62, dist: 84 }, lit: 'wisdom', look: { mali: 0 }, scene: 'islam',
    fig: "從西班牙到印度河",
  },
  {
    kicker: '9.3', title: "黃金與鹽", sub: "橫越撒哈拉的貿易",
    body: `
      <p class="lede">撒哈拉是世界上最大的熱沙漠。駱駝商隊穿越沙漠,在北非和西非之間做買賣。</p>
      <p>西非有 ${red('gold')},但缺少鹽。撒哈拉有 ${blue('salt')},南方炎熱的地方需要鹽來維持健康,也需要鹽來防止食物腐壞。商人在中途相會,黃金往北送,鹽往南送,就像圖中那樣。</p>
      <p><b>迦納王國</b>(不是現代的迦納)靠著對這項貿易徵稅而變得富有。國王掌控黃金貿易,每一批運進來的鹽都要課稅。阿拉伯作家稱它為「黃金之地」。</p>
      <p>商人也帶來了思想。穆斯林商人把伊斯蘭教帶到西非的貿易城鎮,許多統治者和城裡的人成了穆斯林。</p>`,
    cam: { target: camAt('sahara', -2, 22), az: 0, el: 62, dist: 52 }, lit: 'caravan', look: { mali: 0 }, scene: 'sahara',
    fig: "黃金往北,鹽往南",
  },
  {
    kicker: '9.4', title: "馬利帝國", sub: "松迪亞塔與曼薩·穆薩",
    body: `
      <p class="lede">迦納衰落後,尼日河沿岸興起了新的帝國。大約在 ${M.MALI.from},一位名叫<b>松迪亞塔</b>的領袖建立了<b>馬利帝國</b>。它掌控了金礦產區和貿易城鎮,比迦納更大。</p>
      <p>馬利最有名的統治者<b>曼薩·穆薩</b>是穆斯林。${M.MUSA.hajj} 時,他前往麥加朝聖,帶著數千人,還有許多駱駝載著黃金。他在開羅送出的黃金太多,使那裡的黃金價格連續好幾年下跌。歐洲的製圖師也開始把馬利畫在地圖上。</p>
      <p>曼薩·穆薩帶回了學者和建築師。他在<b>廷巴克圖</b>建造了一座大清真寺,約在 ${M.MUSA.mosque} 完工,這座城市成為伊斯蘭學術的中心,有藏著手抄書的圖書館。</p>
      <p>在圖中,${red('red')} 馬利從它的核心地帶向外擴展,接著曼薩·穆薩出發前往麥加。</p>`,
    cam: { target: camAt('sahara', 10, 21), az: 0, el: 62, dist: 70 }, lit: 'musa', look: { mali: 1 }, scene: 'mali',
    fig: "馬利,以及前往麥加的路",
  },
  {
    kicker: '9.5', title: "馬雅", sub: "雨林中的城邦",
    body: `
      <p class="lede">馬雅人住在今天的墨西哥南部和瓜地馬拉。他們的城市在<b>古典期</b>最興盛,大約從 ${M.MAYA.from} 到 ${M.MAYA.classicEnd} CE。</p>
      <ul class="rules">
        <li>馬雅從來不是一個統一的帝國。每個城邦,例如提卡爾,都有自己的國王,城邦之間常常打仗。</li>
        <li>他們建造頂上有神殿的石造<b>金字塔</b>,也建球場和宮殿。</li>
        <li>他們種玉米、豆類和南瓜,在森林裡開墾田地,還建造高架田和梯田。</li>
        <li>他們的祭司觀測天空,制定準確的<b>曆法</b>,還用符號表示<b>零</b>。</li>
        <li>他們有完整的文字系統,由<b>字符</b>組成,刻在石碑上,也畫在書裡。</li>
      </ul>
      <p>大約 ${M.MAYA.classicEnd} 之後,人們離開了南方的大城市,也許是因為乾旱、戰爭和可耕地太少。北方的馬雅城市繼續存在,今天這個地區還有數百萬馬雅人。</p>`,
    cam: { target: camAt('am', -92, 17), az: 0, el: 62, dist: 34 }, lit: 'maya', look: { mali: 0 }, scene: 'am',
    fig: "馬雅",
  },
  {
    kicker: '9.6', title: "阿茲特克", sub: "湖中的城市",
    body: `
      <p class="lede">梅希卡人,後來稱為阿茲特克人,最初是窮困的流浪者,來到墨西哥谷地。大約在 ${M.AZTEC.founded},他們在德斯科科湖的一座島上建立了<b>特諾奇提特蘭</b>。</p>
      <p>他們建造<b>浮田</b>來增加土地:用湖底的泥土堆成田地,用籬笆和樹固定住,就像圖中那樣。這些田地非常肥沃,一年可以收成好幾次。堤道把島和湖岸連在一起。</p>
      <p>${M.AZTEC.alliance} 時,梅希卡人和另外兩座城市結成三方聯盟,開始征服鄰近的民族。被征服的民族必須進貢<b>貢品</b>:食物、布料、羽毛、黃金,還有獻給神明當祭品的俘虜。到了 ${M.AZTEC.height},特諾奇提特蘭已是世界上最大的城市之一。</p>
      <p>那一年,以埃爾南·科爾特斯為首的西班牙人來了。有些民族痛恨阿茲特克的統治,西班牙人得到他們的幫助,再加上天花等疾病,在 ${M.AZTEC.fall} 攻下了特諾奇提特蘭。</p>`,
    cam: { target: [ST.city, 0, 0.6], az: 0, el: 44, dist: 30 }, lit: 'chinampas', look: { mali: 0 }, scene: 'city',
    fig: "特諾奇提特蘭與它的浮田",
  },
  {
    kicker: '9.7', title: "印加", sub: "安地斯山上的帝國",
    body: `
      <p class="lede">印加最初只是高高坐落在安地斯山脈的<b>庫斯科</b>一帶的小王國。從 ${M.INCA.pachacuti} 起,統治者<b>帕查庫特克</b>、他的兒子和孫子征服了一個帝國,沿著南美洲西岸綿延約 4,000 公里。</p>
      <ul class="rules">
        <li>一個由 ${red('roads')} 組成的網絡,全長約 ${M.INCA.roadKm.toLocaleString('en-US')} 公里,穿過山脈和沙漠,沿途有繩索橋、倉庫和接力傳遞消息的跑者。</li>
        <li>印加沒有文字。官員用<b>奇普</b>記錄,奇普是打了結的繩子,結大多代表數字。</li>
        <li>農民在陡峭的山坡上開出<b>梯田</b>,種馬鈴薯和玉米。</li>
        <li>人民不用繳錢當稅,而是要為國家出力,稱為<b>米塔</b>(mit’a):修路、耕種國家的土地,或是當兵。</li>
      </ul>
      <p>${M.INCA.fall - 1} 時,以法蘭西斯科·皮薩羅為首的西班牙人來到,當時兩位兄弟正為了爭奪王位而內戰。到了 ${M.INCA.fall},他們抓住並殺死了印加統治者,占領了庫斯科。</p>`,
    cam: { target: camAt('am', -86, 0), az: 0, el: 62, dist: 82 }, lit: 'road', look: { mali: 0 }, scene: 'am',
    fig: "美洲的三個文明",
  },
];

export const PLATES = {
  islamland: { text: "西南亞、北非和南歐,最早的哈里發國統治的地方。", facts: () => [] },
  rule: { text: "到所示年份為止,受穆斯林統治的土地。", facts: s => { const e = M.islEvent(s.c); return [['year', `${Math.round(M.islYear(s.c))} CE`], ['latest', e ? e[1] : "穆罕默德第一次受到啟示之前"]]; } },
  hijra: { text: "聖遷:穆罕默德和追隨者從麥加遷到麥地那。伊斯蘭曆從這一年開始。", facts: () => [['year', `${M.MUHAMMAD.hijra} CE`]] },
  cities: { text: "麥加和麥地那,伊斯蘭教的聖城;大馬士革和巴格達,哈里發的首都;科爾多瓦,穆斯林統治下的西班牙城市。", facts: () => [["巴格達建城", `${M.ABBASID.baghdad} CE`]] },
  wisdom: { text: "巴格達的書:學者翻譯希臘、波斯和印度的科學著作,也寫出新的作品。", facts: () => [["阿拔斯王朝,從", `${M.ABBASID.from} CE`]] },
  saharaland: { text: "北非和西非,中間隔著撒哈拉。", facts: () => [] },
  ghana: { text: "迦納:靠對黃金和鹽的貿易徵稅而致富的帝國。", facts: () => [['capital', "可能是庫姆比薩利赫"]] },
  mali: { text: "馬利:由松迪亞塔建立,統治金礦產區和尼日河沿岸的貿易城鎮。", facts: s => [['year', `${Math.round(M.maliYear(s.c))} CE`]] },
  caravan: { text: "橫越撒哈拉的商隊之路,從西吉勒馬薩,經過塔加扎的鹽礦,到廷巴克圖。", facts: () => [] },
  gold: { text: "來自西非礦區的黃金,往北運到北非,再運到歐洲。", facts: () => [] },
  salt: { text: "來自塔加扎的鹽,往南運到缺鹽又需要鹽的地方。", facts: () => [] },
  places: { text: "商隊路線兩端的城鎮。", facts: () => [] },
  musa: { text: "曼薩·穆薩前往麥加的朝聖之旅,途經開羅。", facts: () => [['year', `${M.MUSA.hajj}`], ['reign', `約 ${M.MUSA.reign[0]}–${M.MUSA.reign[1]}`]] },
  amland: { text: "中美洲和南美洲。", facts: () => [] },
  maya: { text: "馬雅城邦。", facts: () => [["古典期", `約 ${M.MAYA.from}–${M.MAYA.classicEnd} CE`]] },
  aztec: { text: "阿茲特克帝國,由特諾奇提特蘭統治。", facts: () => [["三方同盟", `${M.AZTEC.alliance}`], ['fell', `${M.AZTEC.fall}`]] },
  inca: { text: "印加帝國,由庫斯科統治。", facts: () => [["開始征服", `${M.INCA.pachacuti}`], ['fell', `${M.INCA.fall}`]] },
  road: { text: "沿著安地斯山的印加道路,是大得多的道路網的主幹。", facts: () => [["全部的道路", `約${M.INCA.roadKm.toLocaleString('en-US')}公里`]] },
  amcities: { text: "三座首都:提卡爾、特諾奇提特蘭和庫斯科。", facts: s => { const e = ev(M.AM_EVENTS, M.amYear(s.c)); return [['year', `${Math.round(M.amYear(s.c))} CE`], ['latest', e ? e[1] : '']]; } },
  lake: { text: "德斯科科湖,環繞特諾奇提特蘭的淺湖。", facts: () => [] },
  island: { text: "特諾奇提特蘭,以堤道與湖岸相連。", facts: () => [['founded', `about ${M.AZTEC.founded}`]] },
  templo: { text: "城市中心的大神廟:一座金字塔,頂上有兩間神殿。", facts: () => [] },
  chinampas: { text: "浮田:向湖中延伸出去的肥沃泥土田地,種玉米、豆類和南瓜。", facts: s => [['now', M.cityStep(s.c)]] },
};
