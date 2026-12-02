// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js. Quotations are public domain; each source's
// URL is noted beside it.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const yt = M.yearText, pct = x => `${Math.round(x * 100)}%`;
const sud = s => M.SUD_EVENTS.find(e => e.short === s).y, ko = s => M.KO_EVENTS.find(e => e.short === s).y, ib = s => M.IB_EVENTS.find(e => e.short === s).y;
const E = k => M.EMPIRES.find(e => e.key === k), F = M.FIELD, N = M.NJINGA, K = M.KONGO;

export const PAGES = [
  {
    kicker: '1.1–1.2', title: "非裔美國人研究與非洲大陸", sub: "一個學科，與多樣的地貌",
    body: `
      <p class="lede">非裔美國人研究結合許多學科（歷史、文學、藝術、宗教、政治、經濟、地理）與學術探究的嚴謹，來研究美國以及整個<b>非洲離散族群</b>（African diaspora，非洲人及其後裔在大陸以外形成的社群）中非洲裔人民的歷史、文化與貢獻。</p>
      <p><b>根基深厚的領域。</b>早在大學教授黑人歷史之前，黑人作家、藝術家、傳道人與行動者就已研究並書寫黑人歷史。這個領域在 1960 與 1970 年代正式成形。隨著民權運動讓位給黑人權力運動，黑人學生首次大批進入以白人為主的大學。在<b>黑人校園運動</b>（${F.campus[0]}–${F.campus[1]}）中，有數十萬名黑人學生，加上拉丁裔、亞裔與白人的支持者，在超過 ${F.colleges.toLocaleString('en-US')} 所大學抗議，要求有機會研究黑人的歷史與經驗，並要求更多黑人學生、教師與行政人員。在黑人學生聯盟及其盟友領導的一場長期罷課之後，<b>舊金山州立學院</b>設立了第一個四年制大學的黑人研究系（CED 標為 ${F.sfsu} 年）；到 ${F.hunter} 年，杭特學院已開設黑人與波多黎各研究，全國黑人研究理事會於 ${F.ncbs} 年舉行了第一次會議。</p>
      <p>這個領域從<b>非洲</b>開始：人類的發源地，也是非裔美國人祖先的家園。非裔美國人研究的探究，駁斥了把早期非洲視為沒有歷史之地的舊有誤解。它記錄了一個多元的大陸，擁有複雜的社會，早在跨大西洋奴隸貿易之前就與更廣闊的世界相連，它在藝術、建築、科技、政治、宗教與音樂上的創新，影響著非裔美國人的經驗與認同。</p>
      <p><b>地貌。</b>非洲是${M.CONTINENT.rank}的大洲（約 ${M.CONTINENT.mkm2} 百萬 km²），周圍有${M.CONTINENT.seas.slice(0, 3).join(', ')}與${M.CONTINENT.seas[3]}。五大河流（${M.RIVERS.map(r => r.name).join(', ')}）連通了它的內陸地區。它有五個主要氣候帶：</p>
      <table class="data">
        <tr><th>氣候帶</th><th>例如</th><th>人們如何生活與貿易</th></tr>
        <tr><td>沙漠</td><td>撒哈拉、納米布</td><td>${M.ZONES[2].life}</td></tr>
        <tr><td>半乾旱</td><td>薩赫爾</td><td>${M.ZONES[3].life}</td></tr>
        <tr><td>莽原草地</td><td>薩赫爾以南的西非；東非</td><td>${M.ZONES[4].life}</td></tr>
        <tr><td>熱帶雨林</td><td>剛果盆地；幾內亞海岸</td><td>${M.ZONES[1].life}</td></tr>
        <tr><td>地中海型</td><td>極北與極南的海岸</td><td>${M.ZONES[0].life}</td></tr>
      </table>
      <p><b>為何重要。</b>人口中心在<b>薩赫爾與莽原</b>興起，有三個原因：尼日河等河流運送人與貨物；肥沃的土地支撐農耕與馴養動物的畜牧；而且這些草原位於北邊的撒哈拉與南邊的森林之間，因此兼得兩邊的貿易。海洋在大陸的邊緣發揮同樣的作用：紅海、地中海與印度洋把早期的非洲社會與更廣闊的世界相連。</p>
      <p>圖是帶有氣候帶的大陸，各區依序升起：<span style="color:var(--red)">紅色</span>是莽原，<span style="color:var(--blue)">藍色</span>是雨林，淺灰色是半乾旱地帶，深灰色是地中海沿岸，沙漠則是素色。五條河流以黑色畫出。這些氣候帶是簡化的示意圖，並非氣候調查。</p>
      <table class="data">
        <tr><th>主題</th><th></th></tr>
        <tr><td>1.1–1.2</td><td>什麼是非裔美國人研究？非洲大陸</td></tr>
        <tr><td>1.3</td><td>人口成長與民族語言的多樣性</td></tr>
        <tr><td>1.4</td><td>非洲的古代社會</td></tr>
        <tr><td>1.5</td><td>蘇丹諸帝國：迦納、馬利與桑海</td></tr>
        <tr><td>1.6–1.7</td><td>學習傳統；原住民宇宙觀與宗教融合</td></tr>
        <tr><td>1.8</td><td>南非與東非的文化與貿易</td></tr>
        <tr><td>1.9–1.10</td><td>剛果王國；親屬關係與政治領導</td></tr>
        <tr><td>1.11</td><td>全球的非洲人</td></tr>
      </table>
      <p>第 1 單元約占 AP 考試的 20–25%。</p>`,
    cam: { target: camAt('af', 17.5, 1), az: 0, el: 64, dist: 86 }, lit: 'savanna', look: {}, scene: 'zones',
    fig: "非洲的氣候帶與河流",
  },
  {
    kicker: '1.3', title: "人口成長與民族語言的多樣性", sub: `班圖人的擴張，${yt(M.BANTU.y0)}–${yt(M.BANTU.y1)}`,
    body: `
      <p class="lede">兩千多年間，說班圖語的人民從西非與中非的家鄉，擴散到非洲大陸南半部的大部分地區。他們的語言、作物與工具也隨之傳播。</p>
      <p><b>原因。</b>技術創新，尤其是（後來以鐵製成的）<b>工具</b>，以及農業創新，也就是<b>香蕉、山藥與穀物</b>的栽培，讓西非與中非的農民能養活更多人。人口成長引發了一連串漫長的遷徙，約從 ${yt(M.BANTU.y0)} 延續到 ${yt(M.BANTU.y1)}，稱為<b>班圖人的擴張</b>。它不是一次遠征，而是許多世代的許多次短距離遷移，由農耕社群在舊村落稍遠處建立新村落。</p>
      <p><b>路線。</b>歷史學家與語言學家描述了兩條自今日奈及利亞與喀麥隆交界一帶出發的大致路線：一條向南穿過赤道雨林，通往中非的大西洋海岸；另一條沿森林北緣向東到大湖區，再向南通往南部非洲。（地圖顯示的是教科書的這種說法；細節仍在以語言學、考古學與遺傳學的綜合研究與爭論中。）其他語系的土地未受影響：撒哈拉與北非、非洲之角，以及西南部的科伊桑人。</p>
      <p><b>影響。</b>說班圖語的人民，其語言影響遍及整個大陸。今天的班圖語系有${M.BANTU.languages}種語言，通行於西非、中非與南非，其中包括 ${M.BANTU_TODAY.join(', ')}。整個非洲有數千個族群與 ${M.BANTU.africaLangs} 種語言。</p>
      <p><b>與非裔美國人的連結。</b>非裔美國人遺傳血統的很大一部分，來自西非與中西非說班圖語系語言的社群。當歷史學家追溯美洲的剛果語詞彙，或中非式的命名、建築與崇拜方式時，追溯的就是這段歷史。</p>
      <p>圖從 ${yt(M.BANTU.y0)} 走到 ${yt(M.BANTU.y1)}：說班圖語的人民（<span style="color:var(--red)">紅色</span>）從家鄉向外擴散，其他語系的土地則維持<span style="color:var(--blue)">藍色</span>。黑線是兩條路線。</p>`,
    cam: { target: camAt('af', 20, -4), az: 0, el: 62, dist: 82 }, lit: 'bantu', look: { bantu: 1 }, scene: 'bantu',
    fig: "班圖人的擴張",
  },
  {
    kicker: '1.4', title: "非洲的古代社會", sub: "努比亞、阿克蘇姆與諾克",
    body: `
      <p class="lede">世界上最早的一些複雜大型社會出現在非洲。他們採礦、耕作、貿易、建造與書寫，對後來駁斥「非洲沒有歷史」說法的黑人作家意義重大。</p>
      <p><b>埃及與努比亞。</b>兩者都在約公元前 3000 年沿尼羅河興起。<b>努比亞</b>（也稱<b>庫施</b>）位於今日蘇丹與埃及南部的上游，是埃及黃金與奢侈品的來源，也使兩者陷入衝突。約公元前 750 年，庫施征服埃及，其國王以<b>第二十五王朝</b>「黑人法老」之名統治了約一個世紀。後來庫施的首都南遷到<b>麥羅埃</b>，那裡是煉鐵中心，發展出自己的文字，並把統治者葬在約 ${M.MEROE.pyramids} 座陡側的金字塔之下。</p>
      <p><b>阿克蘇姆。</b>阿克蘇姆帝國（今日的厄利垂亞與衣索比亞）約在公元前 100 年興起。<b>紅海</b>把它與從地中海、羅馬帝國到印度的貿易網相連，它的位置助長了它的崛起。阿克蘇姆鑄造自己的錢幣，並以自己的文字<b>吉茲文</b>（Ge’ez）書寫。在<b>埃扎納王</b>的統治下，約在 330 或 340 年代，它成為 CED 所說的第一個接受基督教的非洲社會，而且是以自己的方式，遠早於殖民主義或奴隸貿易。吉茲文至今仍是衣索比亞正教會的禮拜語言。它雕刻的花崗岩石碑至今仍矗立；阿克蘇姆方尖碑約高 ${M.AKSUM.stela} m。</p>
      <p><b>諾克。</b>在今日的奈及利亞，諾克社會約從公元前 500 年起，是西非最早的冶鐵社會之一。它以陶器、石器，以及擁有細緻髮型與珠寶的人與動物的寫實<b>陶土雕塑</b>聞名：這是撒哈拉以南非洲複雜定居社會最古老的現存證據。考古學家從 1940 年代起發掘出它的歷史；諾克雕塑與後來伊費和貝南陶土雕塑的相似，暗示了可能的承襲關係。</p>
      <p><b>為何古代非洲對黑人作家很重要。</b>從 1700 年代後期起，非裔美國作家在宗教與世俗文本中舉出古代非洲，反駁非洲人沒有政府或文化的種族主義說法。這些文本是非裔美國人研究早期經典的一部分。1829 年，大衛·沃克寫道：</p>
      <blockquote>“When we take a retrospective view of the arts and sciences—the wise legislators—the Pyramids, and other magnificent buildings—the turning of the channel of the river Nile, by the sons of Africa or of Ham, among whom learning originated, and was carried thence into Greece …”<br>—— 大衛·沃克，<i>Appeal to the Coloured Citizens of the World</i>，1829</blockquote>
      <p>二十世紀中葉，顯示非洲古代社會複雜性的研究，支持了非洲人要求自治、脫離歐洲殖民強權獨立的主張。</p>
      <p>圖把這些社會放在一條從公元前 3200 年到公元 1000 年的時間軸上（<span style="color:var(--red)">紅色</span>是努比亞，<span style="color:var(--blue)">藍色</span>是阿克蘇姆，深灰色是埃及，黑色是諾克），後方有麥羅埃的金字塔、一個諾克人頭像，以及阿克蘇姆的石碑與錢幣。年代為約略。</p>`,
    // Walker: https://docsouth.unc.edu/nc/walker/walker.html (Article II)
    cam: { target: [ST.anc + 0.4, 1.2, -0.8], az: 0, el: 38, dist: 50 }, lit: 'aksum', look: {}, scene: 'anc',
    fig: "努比亞、諾克與阿克蘇姆",
  },
  {
    kicker: '1.5', title: "蘇丹諸帝國：迦納、馬利與桑海", sub: "黃金、鹽與伊斯蘭",
    body: `
      <p class="lede">七世紀到十六世紀間，三個大帝國在西非的薩赫爾依序興起，每一個都從前一個的衰落中成長：<b>迦納</b>（7–13 世紀）、<b>馬利</b>（13–17 世紀）與<b>桑海</b>（15–16 世紀）。</p>
      <p><b>黃金與貿易。</b>它們坐擁南方礦區的<b>黃金</b>，又位於貿易路線的交會處：駱駝商隊從北非穿越撒哈拉，帶來鹽（開採自塔嘎札等地）、銅、馬、布料與書籍，帶回黃金、象牙、可樂果與被奴役的人。古代的迦納位於今日的茅利塔尼亞與馬利，並不是現代的迦納共和國，後者在 1957 年獨立時沿用了古帝國的名字。</p>
      <p><b>伊斯蘭。</b>北非的商人、學者與行政官員隨商隊而來，並引入了伊斯蘭，它在西非的城市與宮廷間傳播。</p>
      <p><b>馬利。</b>馬利由松迪亞塔·凱塔約於 ${sud("松迪亞塔")} 年創立，在<b>曼薩·穆薩</b>（${M.MUSA.reign} 年在位；<i>mansa</i> 在曼丁語使用者中意為統治者）治下達到鼎盛。財富與跨撒哈拉的路線，讓它的統治者得以培育強壯的北非馬，並購買鋼製武器，因而擴張對鄰國的勢力。曼薩·穆薩使馬利成為貿易、學術與文化交流的中心。他於 ${M.MUSA.hajj} 年經開羅前往麥加的<b>朝覲</b>，使他的名聲傳遍地中海；南歐的商人與製圖師開始規劃前往馬利買黃金的貿易。${M.CATALAN.by} 於 ${M.CATALAN.place} 年在 ${M.CATALAN.y} 繪製的<b>加泰隆尼亞地圖集</b>，畫他頭戴金冠、手持金球：這是歐洲製圖師眼中的馬利財富，以及伊斯蘭在其中的地位。</p>
      <blockquote>“The negroes possess some admirable qualities. They are seldom unjust, and have a greater abhorrence of injustice than any other people. Their sultan shows no mercy to anyone who is guilty of the least act of it. There is complete security in their country.”<br>—— 伊本·白圖泰，摩洛哥旅行家，談 ${M.SUD_EVENTS.find(e => e.short === 'Ibn Battuta').y}–1353 年的馬利（H. A. R. 吉布英譯，1929）</blockquote>
      <p><b>桑海</b>從加奧統治，是三者中最後也最大的一個。松尼·阿里於 ${sud("松尼·阿里")} 年攻下廷巴克圖；阿斯基亞·穆罕默德（1493–1528 年在位）擴張帝國，並支持伊斯蘭學術。隨著葡萄牙船隻探索大西洋海岸，貿易開始從撒哈拉轉向海洋，耗盡了桑海的財富；摩洛哥軍隊於 ${sud("通迪比")} 年在通迪比擊敗了它。</p>
      <p><b>連結。</b>蘇丹諸帝國從塞內甘比亞延伸到今日的象牙海岸與奈及利亞。直接被帶到北美的被奴役非洲人，大多來自兩個地區：西非與中西非。</p>
      <p>圖從 ${M.SUD.y0} 年走到 ${M.SUD.y1} 年：迦納（深灰色）成長又衰退，馬利（<span style="color:var(--red)">紅色</span>）在它之上崛起，桑海（<span style="color:var(--blue)">藍色</span>）從加奧擴散；商隊穿越撒哈拉，曼薩·穆薩前往麥加的路線畫在 ${M.MUSA.hajj} 年。帝國的疆界為約略。</p>`,
    // Ibn Battuta: Travels in Asia and Africa 1325–1354, tr. H. A. R. Gibb (London: Routledge, 1929), via https://sourcebooks.fordham.edu/source/1354-ibnbattuta.asp
    cam: { target: camAt('af', 12, 18.5), az: 0, el: 60, dist: 60 }, lit: 'mali', look: { sudan: 1 }, scene: 'sudan',
    fig: "迦納、馬利與桑海",
  },
  {
    kicker: '1.6–1.7', title: "學習傳統、宇宙觀與宗教融合", sub: "廷巴克圖、格里奧與交融的信仰",
    body: `
      <p class="lede">西非帝國以兩種方式保存知識：在貿易城市的書籍與學校中，以及在格里奧（griot）的記憶與表演中。</p>
      <p><b>廷巴克圖。</b>在馬利與後來的桑海，書籍貿易、一所大學與一群學者在廷巴克圖蓬勃發展，吸引了天文學家、數學家、建築師與法學家。它的清真寺，金加雷貝爾（約 ${M.LEARN.djinguereber} 年動工）與桑科雷，既是禮拜之處也是教學之處。1500 年代初造訪的北非旅行家利奧·阿非利加努斯寫道：</p>
      <blockquote>“Here are great store of doctors, judges, priests, and other learned men, that are bountifully maintained at the king’s cost and charges. And hither are brought divers manuscripts or written books out of Barbary, which are sold for more money than any other merchandise.”<br>—— 利奧·阿非利加努斯，<i>A Geographical Historie of Africa</i>，約翰·波里英譯，${M.LEARN.pory}（拼寫已現代化）</blockquote>
      <p><b>格里奧</b>是備受尊敬的歷史學家、說書人與音樂家，保存並分享社群的歷史、傳統與習俗，常伴著科拉琴的音樂。格里奧有女性也有男性，他們在故事中保存出生、死亡與婚姻的知識。曼丁人的格里奧世代傳頌<b>松迪亞塔史詩</b>，也就是馬利創立者的故事。</p>
      <p><b>宇宙觀與宗教融合。</b>當一些非洲社會的統治者採納伊斯蘭（在馬利與桑海）或基督教（在剛果）時，他們的子民常把新的信仰與原住民的精神信仰與宇宙觀融合起來：這就是<b>宗教融合</b>（syncretism）。非洲人把這些融合的實踐帶到了美洲。抵達北美的被奴役非洲人中，約 ${pct(M.FAITH.christian)} 來自非洲的基督教社會，約 ${pct(M.FAITH.muslim)} 來自穆斯林社會。</p>
      <p>可追溯到西非與中西非的做法（祖先崇敬、占卜、療癒，以及集體歌舞）在 ${M.SYNC.join(', ')} 等離散族群的宗教中存續。被奴役的非洲人及其後代，有時在帶領反抗之前舉行這些信仰的儀式來增強自己。在奈及利亞的約魯巴人中，<b>oshe Shango</b>，一根頂端有一名手持雙斧女子的舞杖，用來榮耀桑戈，雷電的奧里沙（神祇）與歐約的神化國王。</p>
      <p>圖：廷巴克圖的清真寺與手稿（<span style="color:var(--red)">紅色</span>，隨伊斯蘭而來的學問）、一位格里奧與聽眾與一根 oshe Shango（<span style="color:var(--blue)">藍色</span>，原本就在那裡的），以及兩股交織成一股的辮子。</p>`,
    // Leo Africanus: The History and Description of Africa, ed. R. Brown (Hakluyt Society, 1896), vol. 3, pp. 824–825, both sentences checked against the scan's text; source: https://archive.org/download/no94v3works01hakluoft/no94v3works01hakluoft_djvu.txt
    cam: { target: [ST.learn + 1.6, 0.6, 0.2], az: 0, el: 34, dist: 29 }, lit: 'timbuktu', look: {}, scene: 'learn',
    fig: "廷巴克圖、格里奧與辮子",
  },
  {
    kicker: '1.8', title: "南非與東非的文化與貿易", sub: "大辛巴威與斯瓦希里海岸",
    body: `
      <p class="lede">公元第二個千年，南部非洲內陸的黃金與印度洋的貿易，在辛巴威高原上建起一座石造首都，並在海岸沿線建起一串富裕的城邦。</p>
      <p><b>大辛巴威。</b>辛巴威王國及其首都大辛巴威在十二至十五世紀間繁榮。當地的紹納人靠黃金、象牙與牛致富，王國與斯瓦希里海岸的貿易相連。它最著名的是<b>石造建築</b>：用花崗岩塊不加砂漿砌成的牆，既提供防禦，也使這座城市成為長途貿易的樞紐。<b>大圍場</b>（Great Enclosure）的外牆周長約 ${M.ZIMB.wall} m、高達 ${M.ZIMB.h} m，是宗教與行政活動的場所；它的<b>錐形塔</b>約高 ${M.ZIMB.tower} m，可能代表穀倉。這些遺跡仍是紹納諸王的顯赫、自主與農業成就的象徵，也為現代的辛巴威國命名。</p>
      <p><b>斯瓦希里海岸</b>（源自阿拉伯語 <i>${M.SWA.name}</i>，意為「海岸」）從索馬利亞延伸到莫三比克。它的城邦，包括摩加迪休、馬林迪、蒙巴薩、尚吉巴、基爾瓦與索法拉，把非洲內陸與阿拉伯、波斯、印度與中國的商人相連。船隻乘著<b>季風</b>：隨 ${M.MONSOON.out} 到非洲，隨 ${M.MONSOON.home} 回家。黃金、象牙與銅運出去；棉布、珠子與中國瓷器運進來。十一到十五世紀間，這些城邦因共同的語言<b>斯瓦希里語</b>（一種富含阿拉伯語詞彙的班圖通用語）與共同的宗教伊斯蘭而團結。</p>
      <blockquote>“The inhabitants are pious, honourable, and upright, and they have well-built wooden mosques.”<br>—— 伊本·白圖泰談 1331 年的蒙巴薩（吉布英譯，1929）</blockquote>
      <p><b>衰落。</b>貿易國家的強盛招來了葡萄牙人。${M.SWA.gama} 年達伽馬抵達馬林迪後，葡萄牙艦隊於 ${M.SWA.kilwaSacked} 年洗劫基爾瓦與蒙巴薩，並建立堡壘與殖民地來控制印度洋貿易；蒙巴薩的耶穌堡隨後於 ${M.SWA.fortJesus} 年建成。</p>
      <p>圖：辛巴威王國（<span style="color:var(--red)">紅色</span>）與它的大圍場，運往索法拉與基爾瓦的黃金，以及斯瓦希里城邦（<span style="color:var(--blue)">藍色</span>），它們的三角帆船乘著季風往返阿拉伯與印度。</p>`,
    // Ibn Battuta on Mombasa: Gibb 1929, pp. 112–113, via https://sourcebooks.fordham.edu/source/1354-ibnbattuta.asp
    cam: { target: camAt('ind', 52, -1), az: 0, el: 62, dist: 70 }, lit: 'zimbabwe', look: {}, scene: 'swahili',
    fig: "大辛巴威與斯瓦希里海岸",
  },
  {
    kicker: '1.9–1.10', title: "剛果王國；親屬關係與領導", sub: "剛果的天主教、伊迪亞女王與恩津加女王",
    body: `
      <p class="lede">在中西非，剛果王國以自己的方式選擇了基督教，而它與葡萄牙的聯盟，使它被捲入了它無法控制的大西洋奴隸貿易。</p>
      <p><b>皈依。</b>${K.baptism} 年，${K.joao} 國王與他的兒子 ${K.afonso} 自願讓剛果皈依羅馬天主教。皈依加強了與葡萄牙的貿易（${K.goods.join(', ')}）與剛果的財富。由於貴族是自願皈依，教會也沒有與外國占領綁在一起，基督教得到了廣泛接受，並發展出獨特的<b>非洲天主教</b>，把基督教元素與當地的藝術與文化結合，剛果的黃銅十字架就是一例。</p>
      <p><b>奴隸貿易。</b>作為軍事援助的回報，葡萄牙國王要求取得奴隸貿易的管道。剛果的貴族參與其中，但無法限制被賣出的俘虜人數。${K.letter} 年，阿豐索一世寫信給葡萄牙的若昂三世，抱怨葡萄牙商人抓走自由人，甚至貴族與國王自己的親族，王國正在被掏空；他請求葡萄牙派牧師與教師，而不是商人。（這封信以葡萄牙文留存；這裡是摘要。）中西非成為整個跨大西洋貿易史上被奴役者最大的來源地。</p>
      <p><b>前往北美。</b>直接被帶到後來成為美國之地的被奴役非洲人中，約四分之一來自中西非，其中許多人在抵達前就是基督徒。在剛果，孩子常以聖人或出生的星期幾命名。因此早期非裔美國人的基督教名字（胡安、若昂、約翰）也可能有非洲的根源，顯示親屬與血統的觀念如何跨越大西洋。</p>
      <p><b>親屬關係與女性的權力。</b>許多西非與中非社會由以擴大的親屬關係相連的家族群體構成，親屬關係常是政治結盟的基礎。女性擔任精神領袖、政治顧問、市場商人、教育者與農民。</p>
      <table class="data">
        <tr><th></th><th>貝南的伊迪亞女王</th><th>恩東戈與馬坦巴的恩津加女王</th></tr>
        <tr><td>時間</td><td>1400 年代後期–1500 年代初</td><td>${N.queen}–${N.died} 年在位</td></tr>
        <tr><td>角色</td><td>第一位<i>伊約巴</i>（iyoba，王太后），兒子奧巴 ${M.IDIA.oba} 的政治顧問</td><td>恩東戈女王，後為馬坦巴女王（自 ${N.matamba} 年起），位於今日的安哥拉</td></tr>
        <tr><td>戰爭中</td><td>領軍作戰；貝南的勝利仰賴她的精神力量與藥學知識</td><td>領導了 ${N.war} 年對葡萄牙的游擊戰以保住王國；買賣俘虜以換取財富與影響力；收容逃離葡萄牙奴役的人，他們加入了她的軍隊</td></tr>
        <tr><td>遺產</td><td>她 16 世紀的象牙吊飾面具成為 ${M.IDIA.festac} 年 FESTAC（第二屆世界黑人藝術與文化節）的標誌</td><td>整個離散族群中政治與軍事才能的象徵；她之後，女性統治馬坦巴近 ${N.after} 年</td></tr>
      </table>
      <p>恩津加掌權之時，恩東戈人在葡萄牙的戰爭中被俘，成為 ${N.virginia} 年在維吉尼亞被帶到英國殖民地的第一批大規模被奴役非洲人。</p>
      <p>圖從 ${M.KO.y0} 年走到 ${M.KO.y1} 年：<span style="color:var(--red)">紅色</span>的非洲王國，${K.baptism} 年在姆班札剛果升起的十字架，貝南的伊迪亞女王，以及恩東戈、後來馬坦巴的恩津加女王；葡萄牙的安哥拉殖民地（<span style="color:var(--blue)">藍色</span>）自盧安達（${M.ANGOLA.luanda}）成長，船隻從姆平達與盧安達運走俘虜。王國的輪廓為約略。</p>`,
    cam: { target: camAt('af', 12, -1), az: 0, el: 60, dist: 30 }, lit: 'kongo', look: { kongo: 1 }, scene: 'kongo',
    fig: "剛果、貝南與恩東戈",
  },
  {
    kicker: '1.11', title: "全球的非洲人", sub: "伊比利半島與大西洋島嶼上的非洲人",
    body: `
      <p class="lede">在跨大西洋奴隸貿易達到高峰之前，非洲人與歐洲人就已為了貿易、外交、學習與信仰前往彼此的土地，而葡萄牙建立了第一批由被奴役的非洲人耕作的種植園經濟。</p>
      <p><b>貿易。</b>十五世紀後期，西非王國與葡萄牙之間以黃金、貨物與被奴役者為主的貿易穩定成長，繞過了跨撒哈拉的路線。葡萄牙在海岸建造堡壘：阿爾金（${M.POSTS[1].y}）與聖若熱達米納，或稱埃爾米納（${M.POSTS[3].y}）。非洲王國靠買賣俘虜變得更富強；奴隸貿易是階層化西非社會的常見特徵，但那裡的奴隸制通常不同於美洲所發展出的世襲、種族性的動產奴隸制。</p>
      <p><b>歐洲的非洲人。</b>這項貿易使更多歐洲人來到西非，也使更多撒哈拉以南的非洲人來到<b>里斯本</b>與<b>塞維亞</b>等伊比利港城。非洲的菁英、大使與統治者的子女，為外交、教育與宗教任務前往地中海城市。這些城市中自由與被奴役的非洲人擔任家僕、船夫、守衛、藝人與小販，有些人成為騎士。畫作<b>《Chafariz d’El-Rey》</b>（國王噴泉，${ib("噴泉")}–1580）呈現里斯本的人群：${M.IB_PEOPLE[0].name}，${M.IB_PEOPLE[0].what.replace(/, shown.*$/, '')}，騎馬穿過人群。依 CED 的數字，1500 年代非洲人占里斯本人口的 ${pct(M.LISBON_SHARE.ced)}；其他歷史學家估計較接近 ${pct(M.LISBON_SHARE.low)}。在西班牙，${M.IB_PEOPLE[1].name}，${M.IB_PEOPLE[1].what}。</p>
      <p><b>美洲的範本。</b>十五世紀中葉，葡萄牙殖民了無人居住的大西洋島嶼<b>維德角</b>（${M.POSTS[2].y}），後來又殖民了<b>聖多美</b>（${M.POSTS[4].y}），並建立由被奴役的非洲人耕作的棉花、靛藍與甘蔗種植園。到 1500 年，約有 ${M.REMOVED_1500.toLocaleString('en-US')} 名被奴役的非洲人從大陸被帶到這些島嶼與歐洲。島上的種植園成為美洲奴隸勞動經濟的範本。</p>
      <p>圖從 ${M.IB.y0} 年走到 ${M.IB.y1} 年：葡萄牙（<span style="color:var(--blue)">藍色</span>）沿海岸向下推進，它的堡壘與島嶼殖民地隨建立而升起，一艘輕快帆船往返於里斯本與埃爾米納之間。在里斯本的碼頭上，被帶到那裡的非洲人（<span style="color:var(--red)">紅色</span>）與城裡的人聚在一起，每個小人代表到 1500 年為止從非洲帶走的 5,000 人（示意的數量）。</p>`,
    cam: { target: camAt('eu', -6, 22), az: 0, el: 62, dist: 50 }, lit: 'quay', look: {}, scene: 'iberia',
    fig: "葡萄牙、島嶼與里斯本",
  },
];

const zf = k => s => { const z = M.ZONES.find(x => x.key === k); return [['zone', z.name], ['life', z.life]]; };
const empFacts = k => s => { const e = E(k), y = M.sudYear(s.c); return [['flourished', `約 ${yt(e.d0)}–${e.d1}`], ['capital', e.capital], ["所示年份", `${Math.round(y)}`]]; };
const koFacts = s => { const y = M.koYear(s.c), e = M.koEventAt(y); return [['year', `${Math.round(y)}`], ['latest', e ? `${e.y}: ${e.text}` : '—']]; };

export const PLATES = {
  med: { text: "地中海氣候區：非洲極北的海岸與極南的好望角，冬季溫和多雨，夏季乾燥。示意圖。", facts: zf('med') },
  forest: { text: "熱帶雨林：剛果盆地與幾內亞海岸。人們種植可樂果樹與山藥，並把黃金向北運到莽原交易。示意圖。", facts: zf('forest') },
  sahel: { text: "半乾旱地帶：撒哈拉南緣的薩赫爾、非洲之角與喀拉哈里。這裡的牧民交易牲畜。示意圖。", facts: zf('sahel') },
  savanna: { text: "莽原草地：位於沙漠與森林之間、尼日河等河流沿岸，適合種穀物與養牛的肥沃土地。人口中心在這裡與薩赫爾興起。示意圖。", facts: zf('savanna') },
  rivers: { text: "CED 的五大河流：尼羅河、尼日河、剛果河、尚比西河與奧蘭治河，它們在大陸各區域之間運送人與貨物。", facts: () => M.RIVERS.map(r => [r.name, `約${r.km.toLocaleString('en-US')}公里`]) },
  bantu: { text: "說班圖語的人民，約在公元前 1500 年到公元 500 年間，從今日奈及利亞與喀麥隆交界一帶向外擴散。年代與區域為約略。", facts: s => [['year', yt(M.bantuYear(s.c))], ["今日的語言", M.BANTU_TODAY.join(', ')]] },
  others: { text: "其他語系的土地：北非與非洲之角的亞非語系，薩赫爾與尼羅河谷部分地區的尼羅-撒哈拉語系，西南部的科伊桑語系，以及西非其他的尼日-剛果語系語言。", facts: () => [["非洲的語言", M.BANTU.africaLangs]] },
  streams: { text: "教科書說法中的兩條路線：向西並向南穿過雨林；向東繞過雨林到大湖區，再向南。", facts: s => [['year', yt(M.bantuYear(s.c))], ['carried', M.BANTU_TECH.join(', ')]] },
  ghana: { text: "迦納位於今日的茅利塔尼亞與馬利，靠對黃金與鹽的貿易課稅致富。此處畫的輪廓為約略。", facts: empFacts('ghana') },
  mali: { text: "曼薩·穆薩治下鼎盛時期的馬利：從大西洋延伸到尼日河彎曲處以外，包含廷巴克圖與加奧。此處畫的輪廓為約略。", facts: empFacts('mali') },
  songhai: { text: "桑海，從加奧統治：蘇丹諸帝國中最後也最大的一個，直到通迪比（1591）。此處畫的輪廓為約略。", facts: empFacts('songhai') },
  towns: { text: "薩赫爾與撒哈拉的城鎮：首都、尼日河的河港，以及塔嘎札的鹽礦。", facts: () => M.TOWNS.map(t => [t.name, t.what]) },
  caravans: { text: "駝隊用幾週的時間穿越撒哈拉：鹽與貨物向南，黃金向北。", facts: () => [['south', M.GOODS.south.join(', ')], ['north', M.GOODS.north.join(', ')]] },
  hajj: { text: `曼薩·穆薩於 ${M.MUSA.hajj} 年前往麥加朝聖，帶著龐大的商隊與大量黃金；在開羅，這使馬利的名聲傳遍地中海。`, facts: () => [['year', `${M.MUSA.hajj}`], ["途經", "瓦拉塔、圖瓦特、開羅"], ["加泰隆尼亞地圖集", `${M.CATALAN.y}`]] },
  kongo: { text: "剛果王國，位於剛果河口以南，首都是姆班札剛果。此處畫的輪廓為約略。", facts: koFacts },
  ndongo: { text: "恩東戈，位於寬扎河畔，是恩戈拉的王國；恩津加自 1624 年起統治它，並在被葡萄牙逼往東方後，自 1631 年起統治馬坦巴。輪廓為約略。", facts: koFacts },
  benin: { text: "貝南王國（今日的奈及利亞，不是現代的貝南共和國），由奧巴從貝南城統治。", facts: () => [['iyoba', "伊迪亞女王，第一位"], ["奧巴", M.IDIA.oba]] },
  angola: { text: "葡萄牙的安哥拉殖民地，自盧安達（1576）沿寬扎河向上，建立在對恩東戈的戰爭與奴隸貿易之上。", facts: koFacts },
  cross: { text: "剛果的天主教：1491 年由恩津加·阿·恩庫伍國王與他的兒子採納；剛果製作的十字架融合了基督教與剛果的樣式。", facts: () => [['baptism', `${K.baptism}`], ["阿豐索一世", K.afonsoReign]] },
  idia: { text: "伊迪亞女王，貝南第一位伊約巴（王太后）：她是兒子奧巴·埃西吉的顧問，領軍作戰，並在戰爭中運用精神與藥學知識。", facts: () => [['war', `伊達戰爭，${M.IDIA.war}`], ['FESTAC', `${M.IDIA.festac}`]] },
  njinga: { text: "恩東戈與馬坦巴的恩津加女王：外交家、將軍，也是在位近四十年的女王；她與葡萄牙作戰約 30 年。", facts: () => [['queen', `${N.queen}–${N.died}`], ["馬坦巴", `from ${N.matamba}`], ["與葡萄牙議和", `${N.treaty}`]] },
  slaveships: { text: "船隻從剛果河口的姆平達，後來從盧安達，把俘虜運過大西洋。中西非是整個貿易中最大的來源地。", facts: () => [["前往美國", "約四分之一來自中西非"]] },
  anctime: { text: "非洲的古代社會，同在一條時間軸上，公元前 3200 年–公元 1000 年。時期範圍為約略。", facts: s => { const y = M.ancYear(s.c), e = M.ancEventAt(y); return [['year', yt(y)], ['latest', e ? e.text : '—']]; } },
  meroe: { text: "麥羅埃，後來庫施的首都：王室金字塔比埃及的更陡更小，每座都有祭祀小堂；它是煉鐵中心，有自己的文字。", facts: () => [['pyramids', `about ${M.MEROE.pyramids}`], ['script', M.MEROE.script]] },
  nok: { text: "一個諾克陶土頭像：寫實，有精緻的髮型與穿孔的眼睛。諾克是西非最早的冶鐵社會之一。", facts: () => [['dated', "約公元前 900 年–公元 200 年"], ['iron', "約公元前 500 年起"]] },
  aksum: { text: "阿克蘇姆的花崗岩石碑，雕成有假門與假窗的多層建築，標示王室陵墓。", facts: () => [["阿克蘇姆方尖碑", `約 ${M.AKSUM.stela} m`], ["大石碑（已倒塌）", `約 ${M.AKSUM.greatStela} m`]] },
  coin: { text: "埃扎納王的一枚錢幣。阿克蘇姆鑄造自己的錢幣；埃扎納皈依後，錢幣上刻有十字架。", facts: () => [["錢幣自", "公元 200 年代末"], ["埃扎納皈依", `about ${M.AKSUM.ezana}`]] },
  timbuktu: { text: "廷巴克圖的一座清真寺，以泥磚築成，重新粉刷時以棕櫚木樁（torons）作為鷹架。金加雷貝爾與桑科雷既是學校也是清真寺。", facts: () => [["金加雷貝爾", `約 ${M.LEARN.djinguereber} 年動工`], ["利奧·阿非利加努斯", "1500 年代初造訪"]] },
  books: { text: "手稿：法律、神學、天文學、數學與醫學的書籍在廷巴克圖被購買、抄寫與教授；許多留存在家族圖書館中。", facts: () => [['traded', "比任何其他商品都賣得貴（利奧·阿非利加努斯）"]] },
  griot: { text: "一位帶著科拉琴的格里奧：歷史學家、說書人與音樂家，有女性也有男性，保存社群的歷史、出生、死亡與婚姻。", facts: () => [['epic', "松迪亞塔，馬利的創立者"], ['instrument', "科拉琴，一種豎琴琵琶"]] },
  wand: { text: "一根 oshe Shango，約魯巴人的舞杖：一個把手、一位女子，頭上是桑戈的雙斧，桑戈是雷電的奧里沙，也是歐約神化的國王。", facts: () => [['people', "約魯巴（奈及利亞）"], ['orisha', "桑戈"]] },
  braid: { text: "宗教融合：伊斯蘭與基督教在非洲與原住民宇宙觀融合，這些融合的信仰也被帶到美洲。", facts: () => [["來自基督教社會", pct(M.FAITH.christian)], ["來自穆斯林社會", pct(M.FAITH.muslim)], ["在美洲", M.SYNC.join(', ')]] },
  zimbabwe: { text: "辛巴威王國位於它的高原上，介於尚比西河與林波波河之間。此處畫的輪廓為約略。", facts: () => [['flourished', `${M.ZIMB.from}–${M.ZIMB.to}`], ['people', "紹納"], ['wealth', "黃金、象牙、牛"]] },
  enclosure: { text: "大圍場：以乾砌石牆圍成的橢圓，有一條狹窄的內部通道與錐形塔，用於宗教與行政生活。", facts: () => [["外牆", `周長約 ${M.ZIMB.wall} m，高達 ${M.ZIMB.h} m`], ['tower', `約 ${M.ZIMB.tower} m`], ['population', M.ZIMB.pop]] },
  swahili: { text: "斯瓦希里城邦：從摩加迪休到索法拉、信奉伊斯蘭、說斯瓦希里語的港口，彼此獨立。", facts: () => [['language', "斯瓦希里語（班圖語）"], ['religion', "伊斯蘭教"], ["被葡萄牙洗劫", `${M.SWA.kilwaSacked}`]] },
  ports: { text: "印度洋貿易的另一岸：亞丁、荷莫茲、坎貝與卡利卡特，以及它們之外的中國。", facts: () => M.PORTS.map(p => [p.name, `北緯 ${p.lat.toFixed(1)}°`]) },
  dhows: { text: "三角帆船（以縫合木板造成的帆船）乘著季風往來：東北季風時前往非洲，西南季風時返航。", facts: s => [['now', M.frac(s.c / (M.RUN / 2)) < 0.5 ? "航向非洲" : "返航"], ['out', M.SWA_GOODS.out.join(', ')], ['in', M.SWA_GOODS.in.join(', ')]] },
  gold: { text: "辛巴威高原的黃金，運到索法拉，再沿海岸向上運到基爾瓦，基爾瓦因控制這項貿易而致富。", facts: () => [['route', "大辛巴威 – 索法拉 – 基爾瓦"]] },
  portugal: { text: "葡萄牙，自 1440 年代起主導與西非的大西洋貿易。", facts: s => { const y = M.ibYear(s.c), e = M.ibEventAt(y); return [['year', `${Math.round(y)}`], ['latest', e ? e.text : '—']]; } },
  spain: { text: "卡斯提亞與亞拉岡：塞維亞與里斯本一樣，有很多非洲人口，有被奴役的，也有自由的。", facts: () => [['port', "塞維亞"]] },
  voyage: { text: "葡萄牙沿西非海岸而下的航行，從阿爾金到幾內亞灣與聖多美。", facts: s => [['year', `${Math.round(M.ibYear(s.c))}`]] },
  posts: { text: "葡萄牙的堡壘與島嶼殖民地。無人居住的維德角與聖多美，被開發成由被奴役的非洲人耕作的種植園。", facts: () => M.POSTS.filter(p => !p.pt).map(p => [p.name, `${p.y}`]) },
  shuttle: { text: "里斯本與埃爾米納之間的航線：黃金與俘虜向北；布料、金屬器具與馬向南。", facts: () => [["埃爾米納", `${M.POSTS[3].y}`]] },
  quay: { text: "里斯本的非洲人：僕人、船夫、守衛、小販、藝人與少數騎士，有被奴役的，也有自由的。後排計算到 1500 年為止被從非洲帶走的人數，每個小人代表 5,000 人（示意）。", facts: s => [["到 1500 年為止被帶走", `about ${M.REMOVED_1500.toLocaleString('en-US')}`], ["占里斯本的比例", `${pct(M.LISBON_SHARE.low)}–${pct(M.LISBON_SHARE.ced)}（估計）`], ['year', `${Math.round(M.ibYear(s.c))}`]] },
};
