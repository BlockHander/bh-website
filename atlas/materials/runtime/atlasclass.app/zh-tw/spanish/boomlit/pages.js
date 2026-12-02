// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every date comes from model.js. Every required work of this unit is under copyright: the pages tell the stories in
// Atlas's own words and quote at most one line of each, attributed. The one long quotation, Darío's “Lo fatal” (1905), is
// public domain (https://es.wikisource.org/wiki/Lo_fatal). The CED's literary terms and themes for each work are from its
// unit guide (Unit 7, pp. 119–126).
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));
const cite = w => `${w.author}, “${w.title}”, <i>${w.book}</i> (${w.year})`;
// one line from a copyrighted work, attributed
const line = (t, w) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p>${t}</p></blockquote><p style="font: 12px var(--mono); color: var(--muted)">${cite(w)}</p>`;
const poem = (lines, src) => `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${lines.map((l, i) => `<li${[4, 8, 11].includes(i) ? ' style="margin-top: .9em"' : ''}>${l}</li>`).join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
// a model sentence for an essay, in Spanish as the exam asks
const essay = t => `<p style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const terms = t => `<p style="font: 12px var(--mono); color: var(--muted)">CED terms: ${t}</p>`;

export const PAGES = [
  {
    kicker: "第 7 章", title: "El Boom latinoamericano", sub: "迷宮、魔法，以及被拉進故事裡的讀者",
    body: `
      <p class="lede">1960 年代，拉丁美洲寫成的小說忽然在全世界被閱讀。胡立歐·柯塔薩爾的 <i>Rayuela</i>（${M.BOOM.rayuela}）、卡洛斯·富恩特斯的 <i>La muerte de Artemio Cruz</i>（${M.BOOM.artemio}）和賈布列·賈西亞·馬奎斯的 <i>Cien años de soledad</i>（${M.BOOM.cien}）被翻譯、被討論，也賣出大量冊數。評論家稱之為 <i>Boom</i>。</p>
      <p>這個單元讀八篇短篇小說。有些寫在 Boom 之前：博爾赫斯和魯爾福在 1950 年代寫作，Boom 的作家向他們學習。伊莎貝爾·阿言德的故事則在 Boom 之後，寫於 ${W.palabras.year} 年。圖形把每位作者的國家放在地圖上，把每篇故事放在時間軸上，Boom 的那十年以藍色標示。</p>
      <p>三個概念貫穿整個單元。<b><i>Lo real maravilloso</i></b>（神奇的現實）是阿萊霍·卡彭鐵爾 ${M.BOOM.carpentier} 年提出的說法：拉丁美洲的歷史與自然本身就已令人驚嘆。<b><i>Realismo mágico</i></b>（魔幻寫實主義）是一種敘事方式：不可能的事以和日常一樣平靜的口吻講述，故事裡沒有人感到驚訝。還有<b>主動的讀者</b>：這些故事打亂時間的順序、混合不同的現實層面，並讓結尾保持開放，所以讀者必須自己建構故事。</p>
      <p>這裡的每一篇故事都仍受著作權保護，所以本章用自己的話來講述，每篇最多只引用一行。考試時你會以節選的形式讀到它們。你需要帶去的，是本章所教的內容：每篇故事的結構、敘事者、主要手法與背景。</p>
      <p>聽一段關於 Boom 的簡短訪談（為 Atlas 撰寫；其中的評論家是虛構的）。考試時，訪談只會播放一次。</p>
      ${listen(M.INTERVIEW, M.INTERVIEW_OPTS)}`,
    cam: { target: [ST.boom, 0, 1.5], az: 0, el: 60, dist: 78 }, lit: 'countries', look: {}, scene: 'boom',
    fig: "作者的國家，作品的年份",
  },
  {
    kicker: "1.C", title: "Borges y yo", sub: "豪爾赫·路易斯·博爾赫斯，El hacedor（1960）：公開的自我與私下的自我",
    body: `
      <p class="lede">在一頁散文裡，一位名叫“yo”的敘事者描述另一個人“Borges”：那位名聲響亮的作家，名字出現在一本人物傳記辭典裡。敘事者在布宜諾斯艾利斯漫步、生活；功勞與名聲則歸於 Borges。</p>
      <p>兩人共享一切。敘事者喜愛沙漏、地圖、十八世紀的活字字體、詞源、咖啡的味道和史蒂文森的散文；Borges 也喜歡這些，卻帶著虛榮，把它們變成演員的道具。多年來，敘事者把越來越多的自己交給 Borges，連他玩弄時間與無限的文學遊戲也一併給了。圖形中，這些喜好一項一項從藍色的“yo”傳到基座上紅色的“Borges”。</p>
      <p>關鍵手法是 <i>desdoblamiento</i>（自我一分為二）。它把 <i>la dualidad del ser</i> 這個古老主題變成一道謎題：敘事者說他正在把自己輸給那個公眾人物，而我們正在讀的這篇文字，本身就是署名“Borges”的一件文學作品。最後一行逼讀者面對這個矛盾：</p>
      ${line("“No sé cuál de los dos escribe esta página.”", W.borges)}
      <p>敘事者是第一人稱（<i>narrador en primera persona</i>），但問題正出在這個第一人稱：到底是哪一個人稱？這就是 CED 為這篇文本列出 <i>ambigüedad</i>、<i>perspectiva</i> 和 <i>paradoja</i>，以及 <i>la creación literaria</i> 這個主題的原因：作者成為自己筆下所創造的一個角色。</p>
      ${terms("narrador en primera persona, ambigüedad, perspectiva, paradoja · 主題：la dualidad del ser, la imagen pública y la imagen privada, la introspección, la creación literaria")}
      ${essay("En “Borges y yo”, el desdoblamiento convierte la identidad en una paradoja: el texto que leemos es la prueba de que “Borges” ha ganado.")}`,
    cam: { target: [ST.borges, 2.2, 0], az: -6, el: 16, dist: 44 }, lit: 'borges', look: {}, scene: 'borges',
    fig: "Yo 與 Borges，以及兩者之間的那一頁",
  },
  {
    kicker: "2.E", title: "El Sur", sub: "博爾赫斯，Ficciones（1956）：兩條血脈、一趟旅程、一個曖昧的結尾",
    body: `
      <p class="lede">胡安·達爾曼是 ${M.SUR.year} 年布宜諾斯艾利斯的一位圖書館員。他的一位祖父約翰內斯·達爾曼是 ${M.SUR.arrived} 年抵達的德國牧師；另一位祖父弗朗西斯科·弗洛雷斯則是在邊境被長矛刺死的軍人。達爾曼選擇了第二條血脈，也就是 <i>criollo</i>（克里奧爾）的那一條，並夢想著南方，他在那裡有一座牧場。</p>
      <p>情節隨著圖形中的行走展開：他匆匆爬上樓梯，帶著剛買到的 <i>一千零一夜</i>，頭被劃破；發燒、敗血症、療養院、手術。康復後，他搭火車南下。在鄉下的一家雜貨店（<i>almacén</i>），幾個年輕農工嘲弄他；一位老高喬人（gaucho）向他扔來一把匕首；不會打鬥的達爾曼撿起它，走向平原。最後的字句是他“sale a la llanura”。</p>
      <p>背景是阿根廷由來已久的對立：<i>civilización</i> 與 <i>barbarie</i>（文明與野蠻），這是薩米恩托（Sarmiento）在 <i>Facundo</i>（1845）中的用語：書本的歐洲城市，對上高喬人的平原。達爾曼的血液裡同時帶著兩者。他前往的南方，同時也是一趟回到過去、回到他所讀過的文學之中的旅程。</p>
      <p>結尾是<b>曖昧的</b>。博爾赫斯本人曾暗示，這個故事可以當作對事件的直接敘述來讀，也可以用另一種方式來讀。第二種讀法是：達爾曼從未離開療養院，而那場決鬥是他本會選擇的死亡，在手術台上夢見的。許多細節重複出現（雜貨店的老闆長得像療養院的一名員工），這支持了夢境的讀法。圖形中，每次循環結束時，一座藍色圓頂會落在旅程的後半段之上：那就是夢境的讀法。</p>
      ${terms("narrador omnisciente, ambigüedad, imagen, prefiguración, trama, desdoblamiento · 主題：las sociedades en contacto, el nacionalismo y el regionalismo, el machismo, la relación entre el tiempo y el espacio")}
      ${essay("La llanura de “El Sur” es a la vez un lugar y un deseo: Dahlmann, hombre de biblioteca, elige morir como su abuelo criollo, y Borges deja abierto si lo hace o lo sueña.")}`,
    cam: { target: [ST.sur, 1.4, 0.6], az: -4, el: 26, dist: 56 }, lit: 'dahlmann', look: {}, scene: 'sur',
    fig: "從圖書館到平原",
  },
  {
    kicker: "1.D", title: "No oyes ladrar los perros", sub: "胡安·魯爾福，El Llano en llamas（1953）：一位父親、一個兒子、一線希望",
    body: `
      <p class="lede">夜裡，一位老人走在通往托納亞鎮的路上，肩上扛著已經長大的兒子伊格納西奧。伊格納西奧身受重傷。父親看不清路，所以不斷地問他的兒子，那顆頭比他自己的更高，有沒有聽見狗吠，那意味著鎮子就在附近。</p>
      <p>故事大部分是<b>對話</b>（<i>diálogo</i>），由一位簡短而克制的敘事者包住。透過對話，我們得知伊格納西奧是什麼人：一個小偷兼殺人犯，殺過人，其中包括他自己的教父。父親扛著他，並不是出於對兒子的愛，他說，而是為了兒子已經過世的母親。他一邊扛著伊格納西奧，一邊咒罵他。<i>Tono</i>（語氣）既嚴厲又哀傷。</p>
      <p>狗是這篇故事最重要的手法。牠們的吠聲代表小鎮、代表援助、代表希望；而在伊格納西奧還能回答的時候，從來聽不到。到了最後，在托納亞，父親把兒子放下，聽見四處都是狗吠聲。他的責備是故事的最後一行：</p>
      ${line("“No me ayudaste ni siquiera con esta esperanza.”", W.perros)}
      <p>伊格納西奧很可能在路上已經死了；故事從未明說，讀者是從他的沉默和無力垂下的雙手推斷出來的。這就是透過 <i>ambiente</i> 和 <i>atmósfera</i> 所達成的 <i>prefiguración</i>（伏筆）：月亮、兩人合成的單一影子、寂靜。背景是革命之後的哈利斯科鄉間，一片充滿暴力與貧困的土地，語言也因此簡省。</p>
      ${terms("narrador omnisciente, diálogo, tono, prefiguración, ambiente, atmósfera · 主題：las relaciones interpersonales, las relaciones familiares, la comunicación o falta de comunicación, el amor y el desprecio")}`,
    cam: { target: [ST.perros, 1.8, 0], az: -6, el: 18, dist: 52 }, lit: 'hijo', look: {}, scene: 'perros',
    fig: "通往托納亞的路",
  },
  {
    kicker: "2.E", title: "Chac Mool", sub: "卡洛斯·富恩特斯，Los días enmascarados（1954）：新城市裡的舊神",
    body: `
      <p class="lede">墨西哥城的政府職員菲利貝托，在阿卡普爾科度假時溺水身亡。一位朋友前去領回遺體，途中讀了菲利貝托的日記。這本日記講述了故事裡的故事。</p>
      <p>菲利貝托收藏前哥倫布時期的藝術品。在拉拉古尼利亞市集（La Lagunilla），他買下一尊 <i>Chac Mool</i> 的複製品，那是一尊斜倚的石像，與雨神有關，他把它放進地下室。水管漏水，地下室淹水，雕像也改變了：先長青苔，再變柔軟，然後長出皮膚。它活了過來，佔據了整間屋子，並把它的主人變成僕人。菲利貝托逃往阿卡普爾科，逃向大海，卻溺水而死。圖形呈現了這個變化：水（藍色）上升，石頭（灰色）變成血肉（紅色）。</p>
      <p>這個框架（朋友讀日記）讓富恩特斯得以同時保留兩種讀法：菲利貝托瘋了，或是神真的存在。最後一幕什麼也沒有解決，卻又解決了一切。朋友帶著棺木來到那間屋子時，開門的是“un indio amarillo”，穿著睡袍，抹著廉價的乳液和化妝品，要他把遺體搬到地下室去。</p>
      <p>主題是 <i>el tiempo lineal y el tiempo circular</i>（線性時間與循環時間）：現代的、官僚的墨西哥以為阿茲特克的過去已經死去，可以拿來收藏，而過去卻回來了，要求水與服從。富恩特斯筆下的墨西哥同時活在兩種時間裡。這個故事屬於奇幻，而非嚴格意義上的魔幻寫實，因為菲利貝托對所發生的事感到恐懼。</p>
      ${terms("realismo mágico, ambigüedad, desdoblamiento, flashback, personificación, atmósfera, prefiguración, símbolo, suspenso · 主題：el tiempo y el espacio, la trayectoria y la transformación, las relaciones de poder")}`,
    cam: { target: [ST.chac + 1, 0.6, 0], az: 8, el: 20, dist: 52 }, lit: 'chacmool', look: {}, scene: 'chac',
    fig: "石頭化為血肉",
  },
  {
    kicker: "1.E", title: "La noche boca arriba", sub: "胡立歐·柯塔薩爾，Final del juego（1956）：兩個平面，一個人",
    body: `
      <p class="lede">一位騎機車的年輕人為了閃避一位過馬路的女人而急轉彎，然後撞車。在醫院裡，手臂骨折的他夢見自己是一個莫特卡人（Moteca），在沼澤與叢林中逃亡，被阿茲特克人追捕，那是一場 <i>guerra florida</i>，即“花之戰”，目的是抓俘虜來獻祭。</p>
      <p>故事在兩個平面之間交替，就像圖形中的步驟那樣：車禍、醫院、叢林、醫院、逃亡、祭石。每個平面都從另一個平面中醒來，兩者之間的銜接靠的是感官：氣味、發燒、炎熱、臉朝上躺著。這些就是 CED 為這篇故事所列的術語：<i>ambiente</i>、<i>atmósfera</i>、<i>sinestesia</i>、<i>suspenso</i>。</p>
      <p>在故事開始之前，題詞就先設定了框架：</p>
      ${line("“Y salían en ciertas épocas a cazar enemigos; le llamaban la guerra florida.”", W.noche)}
      <p>結尾出現了逆轉。莫特卡人臉朝上躺在祭石上，明白了真正的夢是另一個：一座巨大的城市，一隻金屬的昆蟲在他雙腿之間嗡嗡作響。兩個平面互換了位置，就像圖形中每次循環結束時那樣。一位相信現代世界才是真實世界的讀者，就這樣被抓個正著。</p>
      <p>這就是 Boom 的主動讀者在運作。柯塔薩爾讓我們先做假設，再糾正我們；循環的結構把阿茲特克的時間與現代的時間連在一起。這個人一分為二的 <i>desdoblamiento</i>，把這篇故事與“Borges y yo”和“Chac Mool”連在一起。</p>
      ${terms("ambigüedad, desdoblamiento, flashback, ambiente, atmósfera, sinestesia, suspenso · 主題：el tiempo y el espacio, el tiempo lineal y el tiempo circular, la construcción de la realidad")}`,
    cam: { target: [ST.noche, 2, 1], az: -10, el: 18, dist: 46 }, lit: 'hombre', look: {}, scene: 'noche',
    fig: "兩個平面，以及逆轉",
  },
  {
    kicker: "2.B", title: "La siesta del martes", sub: "賈布列·賈西亞·馬奎斯，Los funerales de la Mamá Grande（1962）：小鎮目光下的尊嚴",
    body: `
      <p class="lede">一位貧窮的女人和她十二歲的女兒，兩人都穿著喪服，搭火車穿過香蕉產區，前往一個炎熱的、她們誰也不認識的小鎮。她們在午睡時分抵達，那時一切都關著門，她們去教區神父的住所，要墓園的鑰匙。</p>
      <p>讀者要很慢才會明白原因。前一個星期，一位獨居的寡婦在夜裡開槍打死了一個想強行闖入她家門的年輕人。他是這位女人的兒子卡洛斯·森特諾（Carlos Centeno），一個從拳擊手變成小偷的人；他躺在鎮上的墓園裡，沒有名字。神父感到不安，向她提出問題。她回答時沒有羞愧，也沒有眼淚。她唯一的解釋是，她教過他，絕不能偷別人用來吃飯的東西：</p>
      ${line("“Yo le decía que nunca robara nada que le hiciera falta a alguien para comer.”", W.siesta)}
      <p>敘述大多來自外部（<i>narrador observador</i>）：我們看見她的靜止、她的雙手、她要女孩穿上鞋子的方式，並從中推斷出她的悲痛與尊嚴。<i>Ambiente</i>（炎熱、空蕩的街道、午睡）到了結尾，讓位給小鎮的目光：人們聚集在窗口和門口觀看。神父的妹妹遞上一把傘。母親牽起女孩的手，走進街上。圖形隨著她的步伐，讓窗口擠滿了旁觀者。</p>
      <p>CED 把這篇故事與 <i>las divisiones socioeconómicas</i> 和 <i>el sistema patriarcal</i> 歸為一組：貧窮的外來者對上小鎮和它的教會。它的 <i>realismo</i> 和 <i>verosimilitud</i> 值得注意：完全沒有魔法，而作者正是寫下 <i>Cien años de soledad</i> 的那位。</p>
      ${terms("descripción, ambiente, flashback, diálogo, narrador observador, realismo, verosimilitud · 主題：las sociedades en contacto, las divisiones socioeconómicas, las relaciones familiares, el sistema patriarcal")}`,
    cam: { target: [ST.siesta, 1, 0], az: -8, el: 30, dist: 52 }, lit: 'madre', look: {}, scene: 'siesta',
    fig: "午睡時分的一段路",
  },
  {
    kicker: "1.B", title: "El ahogado más hermoso del mundo", sub: "賈西亞·馬奎斯（1968；收入 La increíble y triste historia…，1972）：一座重生的村莊",
    body: `
      <p class="lede">孩子們在一處貧瘠的海岬上發現一具被沖上海灘的溺水男子。他的身形巨大，比任何男人都重，比任何門都高。村裡的女人們，那個地方大約有 ${M.HOUSES} 戶人家，替他清洗，並發現他也是她們見過最英俊的男人。</p>
      <p>女人們想像他的生活。她們決定他一定叫埃斯特班；她們為他縫製衣服；她們想像他要穿過她們的門得彎下腰。起初，男人們嫉妒又不耐煩。後來，他們也被打動了。村子為他辦了所能辦到的最隆重的葬禮，從自己人當中替他選出親人，然後把他送還大海。</p>
      <p>改變才是重點。在埃斯特班之後，村民們明白自己的房子太窄，院子太光禿。他們要把房子漆成鮮豔的顏色，把門加寬，在懸崖上種花，好讓經過的船隻認得出這個地方。圖形顯示溺水的男人隨著村民的注視而變大，然後房子被重新粉刷並加寬。故事最後的字句把這座村莊稱為“el pueblo de Esteban”。</p>
      <p>這是最純粹的 <i>realismo mágico</i>，由一位從不懷疑的 <i>narrador observador</i> 講述。主要手法是 <i>hipérbole</i>（誇飾）：他的身形、他的俊美、女人們的哀傷都無限增長，而這種誇張承載了 <i>el individuo y la comunidad</i> 這個主題。一個陌生人，即使是死去的，也能改變一個社群看待自己的方式。它的副標題稱之為“un cuento para niños”。</p>
      ${terms("descripción, ambiente, diálogo, narrador observador, hipérbole, desdoblamiento · 主題：las relaciones interpersonales, el individuo y la comunidad, la trayectoria y la transformación")}`,
    cam: { target: [ST.ahogado, 1, 1.6], az: 0, el: 34, dist: 52 }, lit: 'ahogado', look: {}, scene: 'ahogado',
    fig: "溺水的男人與村莊",
  },
  {
    kicker: "1.F", title: "Dos palabras", sub: "伊莎貝爾·阿言德，Cuentos de Eva Luna（1989）：文字的力量",
    body: `
      <p class="lede">Belisa Crepusculario chose her own name. Born into extreme poverty, she survives a drought, discovers that words can be sold, learns to read and write, and travels from fair to fair selling them: verses, love letters, insults, dreams.</p>
      <p>The opening insists on that choice: the name was not given at her baptism or picked by her mother; she went looking for it herself. A woman who names herself is already a woman who makes things with words.</p>
      <p>One day the men of a feared Colonel kidnap her. The Colonel, tired of war, wants to become President, and needs a speech. Belisa writes it; the crowds that hear it are won over. As a gift, she whispers to him <b>two secret words</b> for his use alone. The reader is never told what they are. The Colonel cannot forget them, or her; his man, el Mulato, brings Belisa back so that she will “return his manhood”, and the story ends as she takes the Colonel’s hand.</p>
      <p>The figure separates the two kinds of language: the speech goes out to everyone (paper tokens to the crowd); the two words go only to him (red). The implied meaning is that public words win power, but private words win the person. The withheld words are the story’s <i>ambigüedad</i>: the reader fills them in.</p>
      <p>Allende writes after the Boom, but inherits its devices: a storyteller’s <i>narrador omnisciente</i>, <i>hipérbole</i>, a hint of the marvelous. She turns them toward <i>la construcción del género</i>: a poor woman, armed only with words, tames a warlord.</p>
      ${terms("ambiente, atmósfera, diálogo, narrador omnisciente, hipérbole, crónica, gradación, trama, desenlace · 主題：la construcción del género, la sexualidad, las relaciones de poder, la comunicación o falta de comunicación, el proceso creativo")}`,
    cam: { target: [ST.palabras, 1.4, 0], az: -4, el: 22, dist: 46 }, lit: 'dospalabras', look: {}, scene: 'palabras',
    fig: "一篇給所有人的演說，兩個字只給一個人",
  },
  {
    kicker: "3.A", title: "撰寫文本比較", sub: "第 4 題：一部必讀作品，對照一部你從未見過的作品",
    body: `
      <p class="lede">第四道申論題給你兩篇談同一主題的文本：一篇是必讀作品的節選，另一篇則是不在書單上的文本。你有大約 ${M.EXAM.q4Min} 分鐘比較兩者如何發展這個主題，並在每篇中至少分析一項文學手法。滿分 ${M.EXAM.q4Pts} 分：內容 1–5 分，語言 1–5 分。你要用西班牙文寫作。</p>
      <p>用一首公有領域的詩來練習，魯文·達里奧（Rubén Darío）的“Lo fatal”，主題是 <i>la introspección</i>：</p>
      ${poem(M.FATAL, "魯文·達里奧，“Lo fatal”，<i>Cantos de vida y esperanza</i>（1905）")}
      <p>第一步，在每篇文本中標出手法（紅色的行）。在達里奧的詩中：開頭的比較，羨慕樹和石頭幾乎沒有感覺，或根本沒有感覺（“no hay dolor más grande que el dolor de ser vivo”）；接著是 <i>polisíndeton</i>（連詞疊用），一連串的“y … y … y”，把恐懼疊上恐懼，沒有喘息；然後是結尾的開放式提問。在“Borges y yo”中：自我一分為“yo”與“Borges”的 <i>desdoblamiento</i>，以及最後一行的矛盾。</p>
      <p>第二步，把每一項手法與主題連起來（弧線指向藍色方塊），然後比較。兩位說話者都審視自己，並發現自我認識是痛苦的。達里奧的說話者痛苦在於根本有意識；博爾赫斯的敘事者痛苦在於變成了一個他無法與自己分辨的公眾人物。兩者都以不確定作結：“¡y no saber a dónde vamos, / ni de dónde venimos!”與“no sé cuál de los dos…”。</p>
      <p>第三步，論點：是一篇比較，而不是兩份摘要。</p>
      ${essay("Tanto Darío como Borges presentan la introspección como una herida: en “Lo fatal” el polisíndeton acumula el miedo de la conciencia, y en “Borges y yo” el desdoblamiento hace que el yo se pierda en su propia imagen pública.")}`,
    cam: { target: [ST.compara, 1.6, 0.6], az: 0, el: 14, dist: 46 }, lit: 'tema', look: {}, scene: 'compara',
    fig: "兩篇文本，一個主題",
  },
];

const nowBoom = s => M.WORKS[M.boomK(M.U(s, 'boom'))];
export const PLATES = {
  map: { text: "紙雕浮雕式的拉丁美洲：本單元各位作者生活與寫作的地方。", facts: () => [['authors', `${new Set(M.WORKS.map(w => w.author)).size}`], ['works', `${M.WORKS.length}`]] },
  countries: { text: "現在亮起的作品所屬國家，以紅色升起。", facts: s => [['now', `${nowBoom(s).title} · ${nowBoom(s).country}`]] },
  pins: { text: "這些故事的出處或發生地附近的地方。", facts: () => [...new Set(M.WORKS.map(w => w.city))].map(c => [c, M.WORKS.filter(w => w.city === c).map(w => w.author.split(' ').at(-1)).filter((a, i, x) => x.indexOf(a) === i).join(', ')]) },
  timeline: { text: `依首次出書年份排列的作品，${M.TL.from}–${M.TL.to}；Boom 的那十年以藍色標示。`, facts: () => M.WORKS.map(w => [`${w.year}`, w.title]) },
  yo: { text: "私下的自我：那個在布宜諾斯艾利斯漫步、過著日子的人。", facts: () => [["他喜愛", "沙漏、地圖、咖啡、史蒂文森"]] },
  borges: { text: "被名聲托起的公眾作家：傳記辭典裡的那個名字。", facts: () => [["他得到", "那些喜好，變成演員的道具"]] },
  pagina: { text: "我們正在讀的這一頁：由兩者之一所寫，敘事者說不出是哪一個。", facts: () => [['device', 'paradoja']] },
  gustos: { text: "敘事者的喜好，一項一項傳給 Borges。", facts: () => M.TASTES.map((t, i) => [`${i + 1}`, t]) },
  pregunta: { text: "最後一行的提問，始終沒有答案。", facts: () => [['effect', 'ambigüedad']] },
  linajes: { text: `達爾曼的兩位祖父：約翰內斯·達爾曼，德國牧師（${M.SUR.arrived} 年抵達），以及弗朗西斯科·弗洛雷斯，在邊境被長矛刺死。他選了 criollo 的那一位。`, facts: () => [['blue', "歐洲，書本"], ['red', "criollo 的過去"]] },
  ciudad: { text: "布宜諾斯艾利斯：他工作的圖書館，以及他差點死去的療養院。", facts: () => [["象徵", 'civilización']] },
  tren: { text: "往南的火車：離開城市，回到過去的時間。", facts: () => [["他讀的書", "一千零一夜"]] },
  llanura: { text: "平原：almacén、老高喬人、匕首、決鬥。", facts: () => [["象徵", "barbarie，以及他自己選擇的死亡"]] },
  dahlmann: { text: "胡安·達爾曼，一位夢想成為他那位 criollo 祖父的圖書館員。", facts: s => [['now', M.SUR.stops[Math.min(Math.floor(M.surU(M.U(s, 'sur')).walk * M.SUR.stops.length), M.SUR.stops.length - 1)]]] },
  sueno: { text: "第二種讀法：也許他死在療養院裡，並夢見他所希望的那種死亡。", facts: () => [['support', "療養院的細節在南方重複出現"]] },
  camino: { text: "夜裡的路，從山丘通往托納亞。", facts: () => [['light', "只有月亮"]] },
  tonaya: { text: "托納亞，那裡有醫生：這趟路的終點。", facts: () => [['state', "Jalisco"]] },
  luna: { text: "月亮：父親藉以行走的光，兩人唯一的那個影子也因它而落下。", facts: () => [['device', "ambiente, atmósfera"]] },
  padre: { text: "年老而筋疲力盡的父親，扛著他咒罵的兒子。", facts: () => [["他扛著他", "為了已死的母親"]] },
  hijo: { text: "伊格納西奧在父親肩上：一個強盜兼殺人犯，沉默不語，很可能在抵達之前就已經死了。", facts: s => [['answering', M.perrosU(M.U(s, 'perros')).walk > 0.6 ? "不再" : 'barely']] },
  perros: { text: "狗吠聲：直到最後才聽見，那時它所代表的希望已經沒了。", facts: () => [["的象徵", "援助、小鎮、希望"]] },
  casa: { text: "菲利貝托在墨西哥城的家，以及它的地下室。", facts: () => [["神所居住的地方", "地下室"]] },
  agua: { text: "漏水的水管流出的水：雨神的元素，讓雕像活了過來。", facts: s => [['level', `${Math.round(100 * M.chacU(M.U(s, 'chac')).water)}%`]] },
  chacmool: { text: "在拉拉古尼利亞買來的複製品恰克穆爾：先是石頭，然後是青苔，再來是血肉。", facts: s => [['now', M.chacU(M.U(s, 'chac')).flesh > 0.5 ? 'alive' : 'stone']] },
  acapulco: { text: "阿卡普爾科：菲利貝托逃向大海，並在那裡溺水而死。", facts: () => [["求得方法", "他的朋友，讀了那本日記"]] },
  filiberto: { text: "菲利貝托，一位職員兼收藏家，他的日記就是內層的故事。", facts: () => [['narration', "朋友框架之中的日記"]] },
  diario: { text: "朋友讀的那本日記：讓兩種讀法同時成立的框架。", facts: () => [['readings', "瘋狂，或是神真的存在"]] },
  ciudad2: { text: "城市與醫院：機車、車禍、病房。", facts: () => [["起初被讀作", 'reality']] },
  selva: { text: "guerra florida 的叢林，以及神廟頂端的那塊石頭。", facts: () => [["起初被讀作", "一場夢"]] },
  hombre: { text: "一個人，兩個世界；每一個都從另一個中醒來。", facts: s => [['episode', M.EPISODES[M.nocheU(M.U(s, 'noche')).ep]]] },
  tiempo: { text: "各幕的順序：城市為藍色，叢林為紅色。", facts: () => M.EPISODES.map((e, i) => [`${i + 1}`, e]) },
  pueblo: { text: "小鎮，為了午睡而關門閉戶。", facts: () => [['hour', "午後"]] },
  casacural: { text: "神父的住所，她在那裡要墓園的鑰匙。", facts: () => [["她要的是", "la llave del cementerio"]] },
  tren2: { text: "穿過香蕉園的火車。", facts: () => [['passengers', "一位母親和她的女兒"]] },
  madre: { text: "母親：身穿喪服，挺直腰桿，不為她的兒子感到羞愧。", facts: () => [["她的兒子", "Carlos Centeno"]] },
  nina: { text: "女兒，十二歲，捧著花。", facts: () => [["她帶著", "獻給墳墓的花"]] },
  mirada: { text: "窗口後的小鎮：好奇與評斷。", facts: s => [['watching', `${Math.floor(M.siestaU(M.U(s, 'siesta')).gaze * (M.WINDOWS + 6))}`]] },
  playa: { text: "貧瘠的海岬，以及帶來埃斯特班又把他帶走的大海。", facts: () => [['before', "沒有花，門很窄"]] },
  aldea: { text: `約有 ${M.HOUSES} 戶人家的村莊，在他之後被重新粉刷、加寬。`, facts: s => [['changed', `${Math.round(100 * M.ahogadoU(M.U(s, 'ahogado')).paint)}%`]] },
  ahogado: { text: "埃斯特班，溺水的男人：誇飾化為一具身體。", facts: () => [['device', 'hipérbole']] },
  mujeres: { text: "女人們，她們替他清洗、為他取名，並想像他的生活。", facts: () => [["她們為他取名", "Esteban"]] },
  belisa: { text: "貝利莎·克雷普斯庫拉里奧，賣文字的人。", facts: () => [["她賣的是", "詩句、信件、辱罵、夢"]] },
  coronel: { text: "上校，他想當總統，卻再也無法忘記她。", facts: () => [["他的手下", "el Mulato"]] },
  discurso: { text: "她為他寫的演說：公開的話語，說給群眾聽。", facts: () => [['effect', "群眾被打動"]] },
  pueblo2: { text: "聽演說的群眾。", facts: () => [["他們聽到的是", "演說，而不是那兩個字"]] },
  dospalabras: { text: "那兩個秘密字詞，她的禮物：從未向讀者揭露。", facts: () => [['device', 'ambigüedad']] },
  fatal: { text: "達里奧，“Lo fatal”（1905）：不在必讀書單上。紅色：使用了手法的詩行。", facts: () => [['devices', "比較、polisíndeton、開放式提問"]] },
  borgesyo: { text: "你對“Borges y yo”的筆記：考試時你拿到的是節選；這裡是你的摘要。", facts: () => [['devices', "desdoblamiento, paradoja"]] },
  tema: { text: "題目所指明的主題：la introspección。每一項手法都與它相連。", facts: () => [['ties', `${M.FATAL_MARKS.length + 2}`]] },
  tesis: { text: "論點：用一句話比較兩篇文本如何發展這個主題。", facts: () => [['scored', `內容 1–5 分，語言 1–5 分`]] },
};
