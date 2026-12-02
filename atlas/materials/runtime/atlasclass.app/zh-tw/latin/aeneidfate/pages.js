// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library); every English translation is written for Atlas, literal
// enough to check word by word, and says so. Scansions come from model.js (checked by ../meter.js).
import * as M from './model.js';
import { ST, geoAt } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "譯文為 Atlas 所撰。";
const L = (b, a, z) => Array.from({ length: z - a + 1 }, (_, i) => ({ n: a + i, text: M.T[`${b}.${a + i}`] }));
const VG = (b, a, z) => `維吉爾，<i>埃涅阿斯紀</i> ${b}.${a}${z > a ? `–${z}` : ''}（The Latin Library）。${AT}`;
const poem = (b, a, z, en) => `<ol class="passage" start="${a}" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${L(b, a, z).map(l => `<li>${l.text}</li>`).join('')}</ol>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(VG(b, a, z))}`;
const la = t => `<span class="la"><i>${t}</i></span>`;
const scanned = k => { const r = M.SCAN[k]; return `<p style="font: 15px/1.6 var(--mono); color: var(--strong)">${r.feet.map(f => f.map(i => r.syl[i].t).join('·')).join(' | ')}<br>${r.feet.map(f => f.map((i, j) => (f.length === 3 && j > 0) ? '˘' : '¯').join(' ')).join(' | ')}</p>`; };

export const PAGES = [
  {
    kicker: "第 5 章", title: "《埃涅阿斯紀》：第 4 卷至第 12 卷", sub: "狄多、冥界、義大利與最後的決鬥",
    body: `
      <p class="lede">必讀《埃涅阿斯紀》的後半部，跟隨埃涅阿斯從迦太基（他在那裡離開狄多）到冥界（他在那裡看見羅馬的未來），再到拉提姆（他必須在那裡為它而戰）。</p>
      <p>地圖上的紅線是第 4 至 7 卷的路程：從迦太基（第 4 卷）回到西西里（第 5 卷），到那不勒斯附近的庫邁，女先知西彼拉帶他進入冥界（第 6 卷），再沿海岸北上到台伯河口（第 7 卷）。在那裡，拉丁國王拉丁努斯把女兒拉維妮雅許配給他，而原本希望娶她的阿爾代亞魯圖利人國王圖爾努斯發動了戰爭。第 7 至 12 卷就是這場戰爭：詩的<i>伊利亞特</i>那一半。</p>
      <p>必讀的段落（CED 第 5 單元）共有七處：戀愛中的狄多與傳播這件事的謠言（4.74–89、165–197）；爭吵（4.305–361）；狄多的亡魂與未來羅馬人的行列（6.450–476、788–800、847–853）；拉丁努斯、圖爾努斯與卡米拉（7.45–58、783–792、803–817）；卡米拉的童年（11.532–594）；朱諾的和解（12.791–828，節選）；以及最後的決鬥（12.919–952）。</p>
      <p>有兩條線貫穿其中。一條是<b>${la('pietas')}</b>對<b>${la('furor')}</b>：對神明與使命的責任，對上激情，先是狄多的，最後是埃涅阿斯自己的。另一條是羅馬的代價：每一段必讀選文都衡量這個使命從人們身上拿走了什麼（一位女王、一位女戰士、一位戰敗的國王），又建立了什麼。</p>`,
    cam: { target: geoAt(12.6, 39.6, 0), az: 0, el: 62, dist: 30 }, lit: 'road', look: {}, scene: 'map',
    fig: "從迦太基到拉提姆",
  },
  {
    kicker: '5.1', title: "戀愛中的狄多；城市停工", sub: "《埃涅阿斯紀》4.74–89",
    body: `
      <p class="lede">維納斯讓狄多愛上了埃涅阿斯。第 4 卷把愛寫成傷口與烈火，也寫出它對一位女王的工作造成什麼影響。</p>
      ${poem(4, 74, 79, "現在她領著埃涅阿斯穿過城牆中間，向他展示西頓的財富與現成的城市；她開口說話，卻在話說到一半時停住；現在，隨著白晝漸逝，她又尋求同樣的宴席，瘋狂地再一次請他講述特洛伊的苦難，再一次懸在說話者的唇上。")}
      <p>看看這些動詞：${la("incipit effari mediaque in voce resistit")}，她開口說話，卻在半途停住；${la("iterum … iterum")}，一次又一次，她請他講述他的故事。${la('demens')}，「失去理智」，是詩人的評斷。</p>
      ${poem(4, 86, 89, "開了頭的塔樓不再升高，年輕人不再練習武藝，也不準備港口或能防禦戰爭的城垛：工程懸而未決，城牆巨大的威容，以及與天空齊平的起重機，都停了下來。")}
      <p>圖中呈現第 86–89 行：塔樓蓋到一半，年輕人不再操練，起重機（紅色）${la("aequata machina caelo")}閒置懸著。請注意${la("non … non")}的<b>首語重複</b>，以及主語的延後：${la("pendent opera interrupta")}，工程<i>懸著</i>，被截斷。第 1 卷中那位${la("instans operi regnisque futuris")}、全心推動工程與未來王國的女王（1.504），已經停下了。在這首詩裡，愛是對一座城市的威脅。</p>
      <p><i>考試時：</i>「第 86–89 行主要顯示……」（狄多的愛對迦太基的影響），以及「${la('demens')}（第 78 行）暗示……」（她失去了正常的心智）。</p>`,
    cam: { target: [ST.city, 3, 0], az: -10, el: 14, dist: 42 }, lit: 'crane', look: {}, scene: 'city',
    fig: "未完成的塔樓",
  },
  {
    kicker: '5.1', title: "法瑪：謠言怪物", sub: "《埃涅阿斯紀》4.165–197",
    body: `
      <p class="lede">一場暴風雨中，狄多與埃涅阿斯在同一個洞穴避雨，大地與朱諾發出婚禮的信號。狄多稱之為婚姻；謠言把它傳開。</p>
      ${poem(4, 169, 172, "那一天是死亡的第一個起因，也是災禍的第一個起因；因為狄多既不在意外表，也不在意名聲，也不再謀劃祕密的愛情：她稱之為婚姻；用這個名字遮掩了她的過失。")}
      ${poem(4, 173, 177, "謠言立刻穿過利比亞的大城，謠言，一種沒有任何別的惡事比它更快的惡：她因移動而壯大，因前行而增強力量，起初因恐懼而渺小，不久便升入空中，在地上行走，把頭藏在雲間。")}
      <p>維吉爾把謠言寫成<b>擬人</b>，再寫成怪物（圖中的紅色）。她邊移動邊長大（${la("viresque adquirit eundo")}），起初${la('parva')}，最後頭藏在雲裡。她全身長滿眼睛、舌頭、嘴巴和耳朵，數目和她的羽毛一樣多：</p>
      ${poem(4, 181, 183, "一隻可怕而巨大的怪物，身上有多少羽毛，下面就有多少隻警醒的眼睛（說來驚人），就有多少條舌頭，多少張嘴在發聲，多少隻耳朵豎起。")}
      <p>第 181 行用四個揚揚格（spondee）來掃描，沉重得如同它所描寫的怪物（還有兩處元音省略，${la("monstr(um) horrend(um) ingens")}）：</p>
      ${scanned('4.181')}
      <p>她是${la("tam ficti pravique tenax quam nuntia veri")}，「既緊抓著虛假與邪惡，也傳遞著真相」（188），而且她歌唱${la("facta atque infecta")}，做過與沒做過的事（190）：說這對戀人在奢華中度過整個冬天，${la("regnorum immemores")}，忘了自己的王國。她飛到被狄多拒絕的非洲國王伊阿巴斯那裡，而他的祈禱把朱庇特帶進了故事。</p>`,
    cam: { target: [ST.fama, 3, 0], az: 0, el: 10, dist: 36 }, lit: 'fama', look: {}, scene: 'fama',
    fig: "法瑪，眼睛與舌頭",
  },
  {
    kicker: '5.2', title: "狄多與埃涅阿斯：兩段演說", sub: "《埃涅阿斯紀》4.305–361",
    body: `
      <p class="lede">朱庇特派墨丘利命令埃涅阿斯啟航。狄多在他開口之前就得知了，並當面質問他。這兩段演說是整首詩最著名的爭論。</p>
      ${poem(4, 305, 308, "背信的人啊，你也曾希望能隱瞞這麼大的過錯，默默離開我的國土嗎？既不是我們的愛留得住你，也不是曾經交付的右手，也不是將死於殘酷之死的狄多？")}
      <p><b>狄多</b>（左邊的葉子；紅色的行以問句結尾）以一連串<b>修辭問句</b>與懇求來論辯。她稱他${la('perfide')}；她懇求${la("per ego has lacrimas dextramque tuam … per conubia nostra, per inceptos hymenaeos")}（314–316），用${la('per')}的<b>首語重複</b>，「憑這些眼淚和你的右手……憑我們的婚姻，憑已經開始的婚禮。」她以一個願望結束，希望有個孩子：${la("si quis mihi parvulus aula luderet Aeneas")}，只要有個小小的埃涅阿斯在她的殿裡玩耍。</p>
      ${poem(4, 340, 347, "如果命運允許我依自己的徵兆過生活，依自己的意願平息我的憂慮，我首先會照料特洛伊城和我族人親愛的遺跡，普里阿摩斯的高屋頂仍會矗立，我也會親手為戰敗者重建一座新生的帕加馬。但現在格律尼烏斯的阿波羅命令我奪取偉大的義大利，呂基亞的神諭命令我去義大利：這就是我的愛，這就是我的家鄉。")}
      <p><b>埃涅阿斯</b>（右邊的葉子；藍色的行訴諸命運、神明與義大利）只回答${la('pauca')}，寥寥數語，${la("Iovis monitis")}，「按朱庇特的警告」，目光始終不動。他從不否認她（${la("numquam, regina, negabo promeritam")}），但否認那是一場婚姻（${la("nec coniugis umquam praetendi taedas")}）。他的理由建立在命運上：阿波羅、他父親的亡魂、他兒子的繼承權、墨丘利本人。${la("hic amor, haec patria est")}：他的愛就是義大利。最後的話是半行詩，${la("Italiam non sponte sequor")}：「我追尋義大利，並非出於自己的意願。」</p>
      <p>他是冷漠，還是盡責？AP 論述題常要你做出判斷。盡責的證據：諸神的命令、${la("curam sub corde premebat")}（332），他把痛苦壓在心底。冷漠的證據：他的${la("pro re pauca loquar")}，對比她滿溢的感情。好的論述會兩者並用。</p>`,
    cam: { target: [ST.speech, 5.4, 0], az: 0, el: 6, dist: 36 }, lit: 'didoSpeech', look: {}, scene: 'speech',
    fig: "兩段演說並排",
  },
  {
    kicker: '5.3', title: "狄多的亡魂", sub: "《埃涅阿斯紀》6.450–476",
    body: `
      <p class="lede">在冥界，死於愛情的人們之中，埃涅阿斯看見狄多，傷口仍然新鮮。這一次他帶著感情說話；這一次她沉默不語。</p>
      ${poem(6, 450, 455, "其中腓尼基人狄多，傷口猶新，在大森林裡遊蕩；特洛伊英雄一站到她附近，就在陰影中認出她模糊的身影，就像人在月初看見，或以為看見，月亮從雲間升起，他落下淚來，用甜蜜的愛對她說：")}
      <p>新月的<b>明喻</b>，隔著雲被看見，或只是以為看見，使狄多顯得微弱而不確定，是一個亡魂。埃涅阿斯（藍色）哭著懇求：${la("invitus, regina, tuo de litore cessi")}，「女王啊，我是不情願地離開你的海岸」（460），呼應卡圖盧斯的一行詩，他並歸咎於${la("iussa deum")}，諸神的命令。</p>
      ${poem(6, 469, 474, "她轉過身去，眼睛盯著地面，臉色並不因他開始的話語而有更多觸動，彷彿她站在那裡是堅硬的燧石或馬爾佩西亞的岩石。最後她猛然掙脫，帶著敵意逃進陰暗的樹林，在那裡，她從前的丈夫西凱烏斯回應她的憂慮，並回報她的愛。")}
      <p>圖中，狄多（紅色）轉身走進樹林，走向西凱烏斯。這一幕與第 4 卷正好相反：在那裡，不動目光的是他（${la("immota tenebat lumina")}，保持目光不動，4.331–332），懇求的是她；這裡，她是石頭。第 469 行的格律是：</p>
      ${scanned('6.469')}
      <p>請注意${la('inimica')}：她像仇敵一樣逃走。狄多的沉默，就是這首詩對他藉口的回答，而埃涅阿斯${la("prosequitur lacrimis longe et miseratur euntem")}：他含淚跟了她很遠，憐憫著走遠的她。</p>`,
    cam: { target: [ST.shade + 1, 2.4, 0], az: 0, el: 16, dist: 34 }, lit: 'didoShade', look: {}, scene: 'shade',
    fig: "狄多轉身離去",
  },
  {
    kicker: '5.3', title: "英雄的行列：「羅馬人，要記住」", sub: "《埃涅阿斯紀》6.788–800、847–853",
    body: `
      <p class="lede">Aeneas’s father Anchises shows him the souls waiting to be born as Romans: kings, generals, and at the center Augustus.</p>
      ${poem(6, 791, 795, "這就是那個人，就是你一再聽說被應許給你的他，奧古斯都．凱撒，神之子，他將在拉提姆重建黃金時代，穿過薩圖爾努斯曾經統治的田野，並把帝國擴展到加拉曼特人與印度人之外；")}
      <p>In the figure the future Romans file past (paper), Augustus among them in red. Vergil gives him the language of myth: ${la("aurea … saecula")}, a <b>golden age</b> again in the land where Saturn ruled, an empire past the stars and the sun’s path. This is the poem at its most Augustan: Vergil wrote under the patronage of Maecenas, Augustus’s adviser.</p>
      <p>The parade ends with a definition of Rome. Others (the Greeks) will sculpt bronze and marble, plead cases and map the stars better:</p>
      ${poem(6, 851, 853, "而你，羅馬人，要記得用權力統治萬民（這些將是你的技藝），把慣例加諸和平，寬恕被征服者，並向驕傲者開戰。")}
      ${scanned('6.853')}
      <p>The four “arts” are the plaques in the figure. The last pair, ${la("parcere subiectis et debellare superbos")}, sets mercy against conquest in perfect balance (<b>parallelism</b>; two infinitives, each with its object). Hold on to it: at the end of the poem, Aeneas faces a conquered enemy who begs to be spared.</p>`,
    cam: { target: [ST.parade, 2.4, 0], az: -8, el: 16, dist: 42 }, lit: 'artes', look: {}, scene: 'parade',
    fig: "羅馬的技藝",
  },
  {
    kicker: '5.4', title: "拉提姆：拉丁努斯、圖爾努斯與卡米拉", sub: "《埃涅阿斯紀》7.45–58、783–792、803–817",
    body: `
      <p class="lede">Book 7 opens the second half with a second invocation and introduces the people of Italy: an old king, a proud rival and a warrior woman.</p>
      ${poem(7, 45, 49, "拉丁努斯國王已經年邁，在漫長的和平中統治著田野與城市。我們聽說他是法鳴與勞倫提烏姆的寧芙瑪里卡所生；皮庫斯是法鳴的父親，而他稱你，薩圖爾努斯，為他的先祖；你是這個血脈的最初創建者。")}
      <p>Latinus has no son; his only daughter, Lavinia, is courted by many, ${la("ante alios pulcherrimus omnis Turnus")}, “Turnus most handsome before all others,” favored by the queen. But portents of the gods stand in the way (7.58).</p>
      <p>In the catalogue of Italian warriors, Turnus (blue) is ${la("toto vertice supra")}, taller by a whole head, his helmet crested with the <b>Chimaera</b> breathing fire, and his shield showing <b>Io</b>, the girl loved by Jupiter and turned into a heifer, hated and hounded by Juno: images of fire and of Juno’s anger, both apt. The catalogue ends with Camilla (red):</p>
      ${poem(7, 805, 811, "一位女戰士，不曾讓女人的雙手習慣於密涅瓦的紡桿或羊毛籃，而是一位少女，身經鍛鍊，能忍受戰鬥，並以腳程超越風。她能飛越未割的穀物頂端而不傷到嫩穗，或穿過海中央，懸在澎湃的浪上，而不沾濕她輕快的腳底。")}
      <p>The figure shows the <b>hyperbole</b> of lines 808–809: she runs across the tops of the grain without bending a stalk. Notice the contrast built with ${la("non … sed")}: not the distaff and wool baskets of a Roman woman’s work, but war.</p>`,
    cam: { target: [ST.latium, 1.6, 0], az: 10, el: 16, dist: 31 }, lit: 'camilla', look: {}, scene: 'latium',
    fig: "卡米拉跑過穀物",
  },
  {
    kicker: '5.5', title: "卡米拉的故事", sub: "《埃涅阿斯紀》11.532–594",
    body: `
      <p class="lede">As Camilla rides into battle, Diana tells her nymph Opis the story of the girl’s childhood: why the goddess loves her, and why she will die.</p>
      <p>Her father Metabus, driven from the town of Privernum, fled with his infant daughter through enemies until the flooding river Amasenus blocked his way. Afraid to swim with her, he tied her to his spear:</p>
      ${poem(11, 556, 563, "他把她掂在巨大的右手中，對天空這樣說：「仁慈的女神啊，樹林的守護者，勒托之女，我，她的父親，親自把這個女孩獻給你做侍女；她先握著你的武器，作為祈求者在空中逃離敵人。女神啊，我祈求你，請接受她作為你的人，她現在被託付給不確定的微風。」他說完，手臂向後拉開，擲出旋轉的長矛：河水發出聲響，在奔流的河上，可憐的卡米拉乘著呼嘯的標槍飛逃。")}
      <p>The figure follows the throw: the spear (red) arcs over the river with the child bound to it, and Metabus swims after it. Line 563 scans:</p>
      ${scanned('11.563')}
      <p>Look at ${la('infelix')} (563): the poet’s pity, looking ahead to her death. Diana’s story explains Camilla’s strangeness: raised in the wild on a mare’s milk, armed with a javelin as soon as she could walk, she wore a tiger skin instead of gold and a long robe, and refused every mother in Etruria who wanted her as a daughter-in-law, ${la("sola contenta Diana")} (582), content with Diana alone.</p>
      <p>Diana ends by grieving and promising revenge: whoever wounds Camilla’s sacred body will pay with his blood, ${la("Tros Italusque")}, Trojan or Italian (592). The gods take sides, but even Diana cannot stop fate (${la("fatis urgetur acerbis")}, 587).</p>`,
    cam: { target: [ST.camilla, 2.4, 0], az: 0, el: 26, dist: 40 }, lit: 'javelin', look: {}, scene: 'camilla',
    fig: "越過阿馬塞努斯河",
  },
  {
    kicker: '5.6', title: "特洛伊人的命運已定", sub: "《埃涅阿斯紀》12.791–796、803–812、818–828",
    body: `
      <p class="lede">最後的決鬥之前，朱庇特結束了朱諾的戰爭。她讓步了，附帶一個條件，而這首詩決定了羅馬將成為什麼樣子。</p>
      ${poem(12, 803, 806, "已經到了盡頭。你已經能把特洛伊人趕過陸地與波浪，點燃一場說不出的戰爭，毀壞一個家，把婚禮之歌與悲痛混在一起：我禁止你再試圖做更多。")}
      <p>朱諾讓步了（${la("cedo equidem")}，818），只請求一件事，${la("pro Latio … pro maiestate tuorum")}，為了拉提姆，也為了朱庇特自己子民的尊嚴：</p>
      ${poem(12, 823, 828, "不要命令本地的拉丁人改掉他們古老的名字，也不要讓他們變成特洛伊人、被稱為條克里人，也不要讓人們改變語言或改換服裝。讓拉提姆存在，讓阿爾巴的國王世世代代存在，讓一個以義大利勇氣強大的羅馬民族存在：特洛伊已經陷落，請允許它連同它的名字一起繼續陷落。")}
      <p>圖中呈現這筆交易：藍色方塊留下（拉提姆、阿爾巴國王、羅馬民族、義大利勇氣）；紅色方塊沉沒（特洛伊的名字、它子民的名字、它的語言與服裝）。${la("sit … sint … sit")}的<b>首語重複</b>以三個願望建起羅馬；最後一行重複${la("occidit, occideritque")}，把特洛伊永遠埋葬。朱庇特同意了（第 834–840 行，超出必讀範圍）：特洛伊人將被同化，羅馬人將說拉丁語。</p>
      <p>這就是這首詩對序詩${la("genus unde Latinum")}（1.6）的回答：羅馬在起源上是特洛伊的，在名稱、語言與性格上是義大利的，而迦太基的女神朱諾，與它和解了。</p>`,
    cam: { target: [ST.bargain - 3, 0.6, 0], az: 0, el: 40, dist: 28 }, lit: 'keep', look: {}, scene: 'bargain',
    fig: "什麼留下，什麼墜落",
  },
  {
    kicker: '5.7', title: "最後的決鬥", sub: "《埃涅阿斯紀》12.919–952",
    body: `
      <p class="lede">詩以埃涅阿斯站在戰敗的圖爾努斯身旁作結，圖爾努斯乞求饒命。他做了什麼、為什麼這麼做，是拉丁文學中最受爭議的時刻。</p>
      ${poem(12, 919, 921, "圖爾努斯遲疑時，埃涅阿斯揮舞著致命的長矛，用眼睛選定時機，用全身的力量從遠處擲出。")}
      <p>長矛${la("atri turbinis instar")}，像一陣黑色旋風，穿過七層盾牌的邊緣，也穿過他的大腿（圖中，盾牌有 ${M.LAYERS} 層）。圖爾努斯跪倒一膝。他乞求憐憫，或至少把他的遺體歸還他的父親：${la("vicisti … tua est Lavinia coniunx, ulterius ne tende odiis")}，「你贏了……拉維妮雅是你的妻子；不要再把仇恨推得更遠」（936–938）。</p>
      <p>埃涅阿斯遲疑了，這番話開始動搖他。然後他看見圖爾努斯肩上的帕拉斯腰帶（紅色）：那是圖爾努斯在第 10 卷殺死年輕的帕拉斯時奪走的佩劍腰帶，而埃涅阿斯曾答應保護帕拉斯。</p>
      ${poem(12, 945, 952, "他，在眼睛飽覽了這些殘酷悲痛的紀念與戰利品之後，被憤怒點燃，在怒火中顯得可怕：「你，穿著我所愛之人的戰利品，竟要從我手中被奪走嗎？帕拉斯，是帕拉斯用這一擊獻祭你，從你罪惡的血中討回他的報應。」說著，他燃燒著把劍刺進面前的胸膛；圖爾努斯的四肢因寒意而鬆軟，他的生命帶著呻吟，懷著怨恨，逃向陰影。")}
      ${scanned('12.952')}
      <p>從兩面來讀這些證據。反對埃涅阿斯的：${la("furiis accensus et ira terribilis")}，這是<i>furor</i>的語言，詩曾在別人身上譴責過它；以及安喀塞斯的${la("parcere subiectis")}。支持他的：對帕拉斯與他父親埃萬德的${la('pietas')}，一種復仇的責任。第 951 行重複了暴風雨中描述埃涅阿斯自己的那句話，${la("solvuntur frigore membra")}（1.92）：詩結束在它開始的地方，一個人因恐懼而四肢鬆軟。而最後一個詞是${la('umbras')}。</p>`,
    cam: { target: [ST.duel - 2, 2.2, 0], az: 14, el: 12, dist: 34 }, lit: 'belt', look: {}, scene: 'duel',
    fig: "帕拉斯的腰帶",
  },
];

export const PLATES = {
  road: { text: "特洛伊人在第 4 至 7 卷的路線：迦太基、西西里、庫邁（冥界入口）、台伯河。", facts: () => [['places', String(M.PLACES.length)]] },
  places: { text: "第 4 至 12 卷的地點：藍色是戰爭中的義大利人，紅色是特洛伊人登陸之處。", facts: () => M.PLACES.map(p => [p.name, `第 ${p.book} 卷`]) },
  towers: { text: "迦太基的塔樓，在女王戀愛期間開了頭又被擱置（4.86-88）。", facts: () => [['4.86', "non coeptae adsurgunt turres"]] },
  crane: { text: "起重機，高與天齊，閒置著：“pendent opera interrupta”（4.88-89）。", facts: () => [['4.89', "aequataque machina caelo"]] },
  youth: { text: "年輕人不再為戰爭操練，也不再修築港口與城垛（4.86-88）。", facts: () => [] },
  fama: { text: "法瑪：起初渺小，邊走邊長大，直到頭藏進雲裡（4.175-177）。", facts: () => [['4.173', M.PATTERN['4.173'] + ' + ¯ ×'], ['4.181', M.PATTERN['4.181'] + ' + ¯ ×']] },
  eyes: { text: "眼睛、舌頭、嘴巴和耳朵，數目和她的羽毛一樣多（4.181-183）。圖中只顯示一部分作為示範。", facts: () => [["顯示的眼睛", String(M.EYES)], ["顯示的舌頭", String(M.TONGUES)]] },
  cities: { text: "她坐在屋頂和高塔上，讓大城市驚恐（4.186-187）。", facts: () => [] },
  didoSpeech: { text: "狄多的演說，4.305-330，每行一條長條。紅色：含問句的行。", facts: () => [['lines', String(M.DIDO_SP.length)], ['questions', String(M.QUESTIONS.length)]] },
  aeneasSpeech: { text: "埃涅阿斯的回答，4.333-361。藍色：訴諸命運、神明或義大利的行。", facts: () => [['lines', String(M.AEN_SP.length)], ["最後的話", "Italiam non sponte sequor"]] },
  grove: { text: "死於愛情者所在的樹林，在哀悼之野（6.440-444）。", facts: () => [] },
  sychaeus: { text: "西凱烏斯，狄多的第一任丈夫，他「回報她的愛」（6.474）。", facts: () => [] },
  didoShade: { text: "狄多的亡魂一語不發地轉身離去，像燧石或馬爾佩西亞岩石一樣堅硬（6.469-471）。", facts: () => [['6.469', M.PATTERN['6.469'] + ' + ¯ ×']] },
  aeneasShade: { text: "埃涅阿斯哭著懇求：“invitus, regina, tuo de litore cessi”（6.460）。", facts: () => [] },
  moon: { text: "明喻：就像人看見，或以為看見，新月從雲間升起（6.453-454）。", facts: () => [] },
  parade: { text: "未來羅馬人的靈魂，從羅慕路斯到奧古斯都（6.756-886）。", facts: () => [['shown', M.PARADE.join(', ')]] },
  augustus: { text: "奧古斯都．凱撒，divi genus，他將再次建立黃金時代（6.791-794）。", facts: () => [['6.792', "奧古斯都．凱撒，divi genus"]] },
  anchises: { text: "安喀塞斯在冥界的一座土丘上，向兒子展示未來的羅馬人（6.752-755）。", facts: () => [] },
  artes: { text: "羅馬的技藝：統治萬民、把慣例加諸和平、寬恕被征服者、向驕傲者開戰（6.851-853）。", facts: () => [['6.851', M.PATTERN['6.851'] + ' + ¯ ×'], ['6.853', M.PATTERN['6.853'] + ' + ¯ ×']] },
  turnus: { text: "圖爾努斯，魯圖利人的國王，頭盔上飾著奇美拉，盾牌上畫著伊俄（7.783-792）。", facts: () => [] },
  field: { text: "她從未割的穀物上跑過，卻沒傷到嫩穗（7.808-809）。", facts: () => [] },
  camilla: { text: "卡米拉，沃爾斯奇人的領袖：是一位戰士，而不是紡羊毛的人（7.803-807）。", facts: () => [] },
  amasenus: { text: "氾濫的阿馬塞努斯河，擋住了梅塔布斯的去路（11.547-549）。", facts: () => [] },
  metabus: { text: "梅塔布斯，被流放的普里維爾努姆國王，他游過去追趕自己的女兒（11.539-566）。", facts: () => [] },
  javelin: { text: "長矛，嬰兒用軟木樹皮包裹，綁在矛身中間（11.552-555）。", facts: () => [['11.563', M.PATTERN['11.563'] + ' + ¯ ×']] },
  vow: { text: "梅塔布斯許願，把女兒獻給黛安娜做侍女（11.557-560）。", facts: () => [] },
  keep: { text: "朱諾請求保留的：拉丁的名字、語言與服裝，阿爾巴的國王，以義大利勇氣強大的羅馬民族（12.823-827）。", facts: () => M.KEEP.map(w => ['stays', w]) },
  lose: { text: "墜落的：“occidit, occideritque sinas cum nomine Troia”（12.828）。", facts: () => M.LOSE.map(w => ['falls', w]) },
  aeneasDuel: { text: "埃涅阿斯遲疑，然後看見腰帶（12.938-946）。", facts: () => [] },
  turnusDuel: { text: "圖爾努斯單膝跪地，乞求者（12.926-938）。", facts: () => [] },
  shield: { text: "長矛穿過的七層盾牌（12.924-925）。", facts: () => [['layers', String(M.LAYERS)]] },
  spearDuel: { text: "長矛像一陣黑色旋風般飛去（12.923-924）。", facts: () => [] },
  belt: { text: "帕拉斯的腰帶，帕拉斯在第 10 卷被圖爾努斯殺死。看見它，埃涅阿斯殺了圖爾努斯（12.941-950）。", facts: () => [['12.952', M.PATTERN['12.952'] + ' + ¯ ×']] },
};
