// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library, pliny.ep6.html); every English translation is written
// for Atlas, literal enough to check word by word, and says so. Numbers come from model.js.
import * as M from './model.js';
import { ST, bayAt } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "譯文為 Atlas 所撰。";
const la = t => `<span class="la"><i>${t}</i></span>`;
// sections of a letter, numbered, then an Atlas translation and the source
const prose = (L, a, b, en, cite) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${Array.from({ length: b - a + 1 }, (_, i) => `<p><sup style="font: 11px var(--mono); color: var(--muted)">${a + i}</sup> ${L.s[a + i]}</p>`).join('')}</blockquote>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(`普林尼，《<i>書信集</i>》${cite}.${a}${b > a ? `–${b}` : ''}（拉丁文圖書館）。${AT}`)}`;
const P16 = (a, b, en) => prose(M.L16, a, b, en, '6.16'), P20 = (a, b, en) => prose(M.L20, a, b, en, '6.20');
const f1 = x => x.toFixed(1);

export const PAGES = [
  {
    kicker: "第2章", title: "普林尼：維蘇威火山噴發", sub: "書信 6.16 和 6.20",
    body: `
      <p class="lede">In 79 CE Mount Vesuvius erupted and buried Pompeii, Herculaneum, Oplontis and Stabiae. The only eyewitness account to survive is two letters by a man who was seventeen at the time: Pliny the Younger.</p>
      <p><b>Pliny the Younger</b> (61–c. 113 CE) became a lawyer, a senator and, under the emperor Trajan, governor of Bithynia-Pontus. He published nine books of letters to friends, revised for readers, and a tenth of letters to and from Trajan. His uncle, <b>Pliny the Elder</b> (c. 23–79 CE), raised and adopted him; the Elder was a scholar, the author of the <i>Natural History</i>, and commander of the Roman fleet at Misenum.</p>
      <p>Years later the historian <b>Tacitus</b> asked Pliny how his uncle died. Letter 6.16 is the answer; 6.20 answers a second question, what Pliny himself went through.</p>
      <p>The figure is the <b>Bay of Naples</b>: Misenum, the navy’s base, at the northern cape (blue); Vesuvius near the middle of the land round the bay, visible from almost everywhere on it; Stabiae across the water to the south (red), in the path of the ash. The red line is the Elder’s crossing, about ${M.CROSS_KM} km in a straight line; the blue one is his nephew’s flight on foot. Vesuvius is ${M.VESUV_KM} km from Misenum: near enough to see, far enough to survive.</p>
      <p>This chapter reads both letters in full, the CED’s readings 2.1–2.4 (reading 2.5 is a Teacher’s Choice prose text), with the grammar the exam asks about along the way. On the exam, Pliny is half the syllabus: a short set and a long set of multiple-choice questions on these letters and his others, and Free-Response Questions 1–3 may use him.</p>`,
    cam: { target: bayAt(14.32, 40.74, 0), az: 0, el: 60, dist: 52 }, lit: 'vesuvius', look: {}, scene: 'bay',
    fig: "那不勒斯灣",
  },
  {
    kicker: '2.1', title: "一封寫給歷史學家的信", sub: "書信 6.16.1–3：普林尼為何而寫",
    body: `
      <p class="lede">Letter 6.16 opens not with the volcano but with writing: Tacitus is writing a history, and Pliny hopes his uncle will live in it forever.</p>
      ${P16(1, 3, "你請我寫信告訴你我舅舅是怎麼死的，好讓你能更真實地把它傳給後世。我謝謝你；因為我看到，如果他的死由你來傳頌，就會有不朽的榮耀擺在它面前。因為，雖然他是死在最美的土地遭到毀滅之際，像許多民族和城市一樣，死於一場值得紀念的災難，彷彿他將永遠活著；雖然他自己寫了許多會流傳下去的作品，你的著作的永恆仍會為他的長久聲名增添許多。就我而言，我認為那些蒙諸神恩賜，能夠做出值得書寫的事，或寫出值得閱讀的文字的人是有福的，而兩者兼具的人則是最有福的。我舅舅將憑著他自己的書和你的書，名列這些人之中。所以我更樂意接受，甚至要求你所吩咐的事。")}
      <p>The figure lays out the letter’s ${M.nSec(M.L16)} sections as bars, each as long as its section (${M.total(M.WORDS16)} words in all). Sections 1–3 and 21–22 (blue) speak to Tacitus; sections 4–20 (red) tell the story.</p>
      <p>Pliny’s theme is <b>fame that outlives death</b>: ${la("immortalem gloriam")}, ${la("quasi semper victurus")}, ${la('mansura')}, ${la('perpetuitati')}, ${la('aeternitas')}. Note the balanced pairs: ${la("aut facere scribenda aut scribere legenda")}, “either to do things worth writing or to write things worth reading” (two gerundives, ${la('scribenda')} and ${la('legenda')}, with the verb ${la('scribere')} turned round between them), and ${la("beatos … beatissimos")}. The Elder did both; so, Pliny implies, will Tacitus’s book.</p>
      <p><b>Genre</b>: Pliny’s letters were real letters revised for publication. Section 22 draws the line himself: ${la("aliud est enim epistulam aliud historiam, aliud amico aliud omnibus scribere")}, “it is one thing to write a letter, another history; one thing to write to a friend, another to everyone.” He writes a letter, as a source for Tacitus’s history, and expects the world to read it.</p>`,
    cam: { target: [ST.letter, 5.4, 0], az: 0, el: 6, dist: 46 }, lit: 'letter', look: {}, scene: 'letter',
    fig: "信 6.16，逐段看",
  },
  {
    kicker: '2.1', title: "像松樹的雲", sub: "書信 6.16.4–6：第七個時辰",
    body: `
      <p class="lede">The story begins with a date, a time and a shape. Pliny the scientist describes the eruption column as a botanist would a tree.</p>
      ${P16(4, 6, "他在米塞努姆，親自指揮艦隊。在九月朔日前的第九天，大約第七個時辰，我母親向他指出有一朵雲出現了，無論大小還是形狀都不尋常。他曬過太陽，接著洗了冷水澡，躺著吃了飯，正在讀書；他叫人拿涼鞋，登上一個最能看到那奇觀的地方。一朵雲正在升起（從遠處望去，無法確定是哪座山；後來才知道是維蘇威火山），它的樣子和形狀，沒有任何樹比松樹更能表現。因為它像被一根很長的樹幹托到高處，然後向外散開成某種枝條，我想，是因為被新來的氣流托起，後來氣流減弱，失去支撐，或者甚至被自己的重量壓倒，於是向兩側消散，有時是白色的，有時是髒髒的帶斑點，視它捲起的是泥土還是灰燼而定。")}
      <p><b>The date.</b> Romans counted days back to the Kalends (the 1st) of the next month, counting both ends: ${la("nonum Kal. Septembres")}, the ninth day before 1 September, is ${M.DATE} August. (Some scholars argue from finds at Pompeii for a date in the autumn; the manuscripts give August.)</p>
      <p><b>The hour</b>: Romans divided daylight into twelve hours, so an hour’s length changed with the season. At the bay in late August the day was about ${f1(M.DAY_H)} of our hours long, so a Roman hour was about ${Math.round(M.HOUR_MIN)} minutes; the seventh hour (red on the dial) began at noon and ran to a little after 1 p.m. The Elder had sunbathed, bathed, eaten and gone back to his books: a Roman gentleman’s afternoon.</p>
      <p><b>The simile</b>: ${la("non alia magis arbor quam pinus expresserit")}. The Italian stone pine has a tall bare trunk and a flat spreading crown, the shape the figure grows: ${la("longissimo velut trunco elata in altum")}, then ${la("quibusdam ramis diffundebatur")}. Volcanologists now call this kind of eruption <i>Plinian</i>, after this description. Pliny even offers a cause (${la("credo quia …")}) with three participles: ${la('evecta')}, ${la('destituta')}, ${la('victa')}.</p>
      <p>Grammar to notice: the <b>historical present</b> (${la('indicat')}, ${la('poscit')}, ${la('ascendit')}) puts us beside the Elder as he moves; the pluperfects (${la('gustaverat')}) fill in what came before.</p>`,
    cam: { target: [ST.cloud + 6, 8, 0], az: 0, el: 6, dist: 72 }, lit: 'cloud', look: {}, scene: 'cloud',
    fig: "像松樹的雲",
  },
  {
    kicker: '2.1', title: "學者變成救援者", sub: "書信 6.16.7–12：朝危險而去",
    body: `
      <p class="lede">老普林尼出發去研究那朵雲，最後卻領導了一場救援。普林尼用一個句子標出這個轉變：${la("Vertit ille consilium")}，「他改變了計畫」。</p>
      ${P16(7, 11, "他是學識最淵博的人，覺得這是件大事，值得更近一點去了解。他下令準備一艘輕型快船；他給我機會，如果我願意可以和他一起去；我回答說我寧願讀書，而且碰巧他自己才剛給了我一些要寫的東西。他正要離開家；他收到塔斯庫斯的妻子雷克蒂娜的短信，她被迫在眉睫的危險嚇壞了（因為她的別墅就在山腳下，除了乘船之外無路可逃）：她懇求他把她從這麼大的危難中救出來。他改變了計畫，原本懷著學者的心意開始的事，他以英雄的心意去完成。他讓四列槳戰船下水，親自登船，不只是去幫助雷克蒂娜，也去幫助許多人（因為那美麗的海岸住滿了人）。他匆匆趕往別人逃離的地方，保持筆直的航線，舵也是直的，直指危險，無所畏懼，以致他口述並讓人記下了那場災難的一切動態、一切形狀，都是他親眼所見的。灰燼已經落到船上，越靠近就越熱越濃；浮石也已落下，還有被火燒黑、燒裂的石頭；前面已是突然變淺的水，海岸被山崩阻擋。他猶豫了一會兒要不要折返，隨即對勸他這麼做的舵手說：「幸運眷顧勇者：往龐波尼亞努斯那裡去。」")}
      <p>地圖上，紅線跟隨著他：穿過開闊的海灣，駛向山下的海岸，被淺灘和落下的石頭擋回，再隨風向南到斯塔比亞，他的朋友龐波尼亞努斯在那裡等著風向改變（6.16.12）。一艘<b>liburnica</b>（輕快的快船）變成了 ${la('quadriremes')}，也就是艦隊的大型戰艦：從科學家的出遊，變成一次海軍救援。</p>
      <p>普林尼用文采來塑造老普林尼的勇氣：</p>
      <ul>
        <li><b>對偶</b>：${la("properat illuc unde alii fugiunt")}，他匆匆趕往別人逃離的地方；${la("quod studioso animo incohaverat obit maximo")}，以學者的身分開始，以英雄的身分完成。</li>
        <li><b>同詞異形重複</b>（一個詞以另一種形式重複）：${la("rectumque cursum recta gubernacula")}。</li>
        <li><b>首語重複</b>：${la("iam … iam … iam")}（第 11 段），危險一步一步逼近，並使用比較級 ${la("calidior et densior")}。</li>
        <li>他的座右銘 ${la("Fortes fortuna iuvat")} 是一句諺語（見於泰倫提烏斯等人）：幸運眷顧勇者。</li>
      </ul>
      <p>連學者也留了下來：他在駛入時口述筆記，記下 ${la("omnes illius mali motus omnes figuras")}。同時，身為敘述者的普林尼卻選擇留在家裡讀書（第 7 段）：這個細節在 6.20 中很重要。</p>`,
    cam: { target: bayAt(14.3, 40.75, 0), az: 0, el: 62, dist: 42 }, lit: 'elder', look: {}, scene: 'bay',
    fig: "老普林尼橫渡到斯塔比亞",
  },
  {
    kicker: '2.2', title: "斯塔比亞：在落下的房子裡保持鎮定", sub: "書信 6.16.13–16",
    body: `
      <p class="lede">At Stabiae the Elder bathes, dines and sleeps, to calm his frightened host. Meanwhile the house is being buried.</p>
      ${P16(13, 16, "同時，從維蘇威火山的許多地方，極寬的火焰和高聳的大火閃耀著，它們的光芒與明亮在夜晚的黑暗中顯得更強烈。他一再說，為了消除他們的恐懼，那些不過是驚慌的鄉下人留下的火，以及被遺棄的別墅在荒野中燃燒。然後他讓自己休息，睡了一個十足真實的覺；因為他的呼吸，由於身軀龐大而較為沉重響亮，連經過門檻的人都聽得到。但是通往他套房的庭院，這時已被摻著浮石的灰燼填得很高，如果他在臥室裡再多待一會兒，就會出不去了。他被叫醒，走出來，和龐波尼亞努斯以及其他一直沒睡的人會合。他們一起商量，是留在屋頂下，還是到露天去遊蕩。因為建築物在頻繁而猛烈的震動中搖晃，彷彿被從地基上扯起，似乎一會兒往這邊、一會兒往那邊移動，又晃回來。另一方面，在露天之下，雖然浮石又輕又多孔，它們的墜落仍令人害怕；然而比較兩種危險之後，選擇了這一種；對他來說，理智戰勝了理智，對其他人來說，則是恐懼戰勝了恐懼。他們把枕頭放在頭上，用布條綁緊；這就是他們抵禦落下之物的保護。")}
      <p>In the figure the courtyard (red) fills while the Elder sleeps in his bedroom (${la('cubiculum')}): ${la("si longior in cubiculo mora, exitus negaretur")}, a condition with its verb left out of the if-clause (${la('esset')} is understood). Woken, he goes out; the household, pillows tied on their heads (blue), stands in the open under falling pumice.</p>
      <p>Pliny shapes his uncle as a model of Roman <b>calm and self-control</b>: he bathes and dines ${la("aut hilaris aut — quod aeque magnum — similis hilari")}, “either cheerful or (as great a thing) like one cheerful” (6.16.12); he explains away the fires ${la("in remedium formidinis")}; he sleeps ${la("verissimo quidem somno")}, proved by his snoring. Then the sharpest antithesis in the letter, a <b>chiasmus</b>: ${la("apud illum quidem ratio rationem, apud alios timorem timor vicit")}, “with him reason beat reason, with the others fear beat fear.” Same choice, different minds.</p>
      <p>Grammar: ${la("intra tecta subsistant an in aperto vagentur")} is an <b>indirect question</b> (deliberative subjunctives after ${la('consultant')}); ${la("quamquam … casus metuebatur")} is concessive.</p>`,
    cam: { target: [ST.court, 1.2, 0], az: -18, el: 36, dist: 44 }, lit: 'area', look: {}, scene: 'court',
    fig: "斯塔比亞的庭院逐漸被填滿",
  },
  {
    kicker: '2.2', title: "老普林尼之死", sub: "書信 6.16.17–22",
    body: `
      <p class="lede">別處已是黎明，斯塔比亞卻比任何夜晚都更黑。老普林尼走到海岸，躺在一塊布上，在那裡死去。</p>
      ${P16(17, 20, "別處已是白天；那裡卻是比所有夜晚都更黑更濃的夜；然而許多火把和各種燈光劃破了它。他們決定走到海岸去，從近處看看海現在是否允許任何作為；它仍然狂暴而逆著他們。在那裡，他躺在鋪開的一塊布上，要了冷水，一次又一次地喝。然後，火焰，以及預告火焰的硫磺氣味，使其他人逃走，也把他驚醒。他扶著兩個小奴隸站了起來，隨即倒下，據我推斷，是因為更濃的煙霧堵住了他的呼吸，也封住了他的氣管，而他的氣管天生就虛弱、狹窄，又常常發炎。當白晝重新出現時（那是他最後一次看見的那天之後的第三天），人們發現他的遺體完整、未受損，並且蓋著，就像他穿著衣服時那樣：看起來更像在休息，而不像死了。")}
      <p>普林尼講述得很克制。老普林尼不是在行動中死去，而是靜靜地死去：${la("innitens servolis duobus assurrexit et statim concidit")}。普林尼以自己的聲音給出一個原因（${la("ut ego colligo")}，「據我推斷」）：他不在場，並且明說了。最後的畫面 ${la("habitus corporis quiescenti quam defuncto similior")}，回到前一夜的平靜：他看起來像睡著了。</p>
      <p><b>第三天。</b>羅馬人採包含式計算：從最後一次見到他那天算起的 ${la('tertius')}，依我們的算法是兩天之後。人們在他倒下的露天處找到了他的遺體。</p>
      ${P16(21, 22, "同時在米塞努姆，我和母親——但這與歷史無關，而且你也只想知道他的死。所以我就此打住。我再補充一件事：凡是我在場的一切，以及我當場聽到的一切（那時事情記得最真實），我都已經敘述了。你會挑出最重要的；因為寫信是一回事，寫歷史是另一回事；寫給朋友是一回事，寫給所有人是另一回事。再見。")}
      <p>第 21 段在句子中途中斷（<b>中斷法</b>）：${la("Interim Miseni ego et mater —")}。普林尼讓自己打住，而塔西佗要求更多，這就是我們有 6.20 的原因。結尾為這份記述作為目擊者的敘述辯護（${la("omnia me quibus interfueram")}），並把它交給歷史學家。</p>`,
    cam: { target: [ST.court + 3, 1, 1.5], az: 24, el: 30, dist: 38 }, lit: 'shore', look: {}, scene: 'court',
    fig: "在斯塔比亞的海岸上",
  },
  {
    kicker: '2.3', title: "米塞努姆：一個讀李維的年輕人", sub: "書信 6.20.1–10",
    body: `
      <p class="lede">Letter 6.20 is Pliny’s own story, and he tells it with an eye on how he looks. While the ground shakes, he sits in the courtyard reading the historian Livy.</p>
      <p>He opens with a quotation from Vergil, Aeneas’s words to Dido as he begins the story of Troy, ${la("Quamquam animus meminisse horret … incipiam")} (<i>Aeneid</i> 2.12–13): the nephew casts himself, faintly ironically, as an epic hero. Earthquakes had shaken the area for days (${la("Campaniae solitus")}); that night they grew so strong ${la("ut non moveri omnia sed verti crederentur")}.</p>
      ${P20(5, 5, "我不確定該稱之為鎮定還是魯莽（因為我當時正在第十八個年頭）：我要來一本提圖斯·李維的書，像在閒暇似的讀著，甚至還繼續做我已開始的摘錄。你看：舅舅的一位朋友，最近才從西班牙來找他，看見我和母親坐著，而我甚至還在讀書，就責備她的耐心和我的毫不在乎。我絲毫不減專注，繼續讀我的書。")}
      <p>${la("agebam enim duodevicensimum annum")}: “I was living my eighteenth year,” that is, he was ${M.AGE}. He leaves the reader to judge: ${la("constantiam … an imprudentiam")}.</p>
      <p>At the first hour of daylight they leave the town, a crowd pressing behind. Then the portents (in the figure): the carts slide in opposite directions on level ground; the sea draws back (blue), stranding sea creatures; and on the other side the black cloud.</p>
      ${P20(9, 9, "此外，我們看到海水被吸回自己裡面，彷彿被地震逼退。海岸確實向前推進，在乾沙上留下許多海洋動物。在另一邊，一片黑色而可怕的雲，被扭曲、顫動的火焰氣流撕裂，裂開成長條狀的火焰形狀；它們像閃電，卻更大。")}
      <p>The friend from Spain urges them to flee: if his brother (the Elder) is alive he wants them safe; if dead, he wanted them to survive him. They refuse: ${la("non commissuros nos ut de salute illius incerti nostrae consuleremus")}, “we would not allow ourselves, uncertain of his safety, to look after our own,” a result clause after ${la("committere ut")}. <i>Pietas</i> in a sentence.</p>`,
    cam: { target: [ST.flight - 1, 1, -2], az: -12, el: 32, dist: 48 }, lit: 'sea', look: {}, scene: 'flight',
    fig: "米塞努姆退去的海水",
  },
  {
    kicker: '2.4', title: "黑暗中的逃亡", sub: "書信 6.20.11–20",
    body: `
      <p class="lede">雲降到海面和城鎮上方。普林尼和母親離開道路，坐在一片黑暗中，那黑暗像熄了燈的封閉房間。</p>
      ${P20(12, 14, "那時母親懇求、勸促、命令我無論如何都要逃走；她說，年輕人可以；她被歲月和身體壓得沉重，如果不是她成為我死的原因，她會死得很好。我則相反，說除非和她一起，否則我不會得救；然後我牽起她的手，強迫她加快腳步。她勉強服從，並責怪自己拖慢了我。這時灰燼已經落下，但仍然稀疏。我回頭看：濃密的黑暗逼近我們身後，它像洪流一樣傾瀉在大地上，緊隨著我們。「我們轉到一邊吧，」我說，「趁還看得見，免得我們在路上被擠倒，在黑暗中被同行的人群踩踏。」我們剛坐下，夜就來了：不像沒有月亮或多雲的夜，而像在封閉的地方熄了燈的那種。你可以聽到女人的尖叫、嬰兒的哭號、男人的叫喊；有人在找父母，有人在找孩子，有人在找配偶，用聲音尋找他們，用聲音辨認他們；這些人哀嘆自己的命運，那些人哀嘆自己家人的命運；還有些人因為怕死而祈求死亡。")}
      <p>讀讀這種風格：</p>
      <ul>
        <li><b>連詞省略</b>：${la("orare hortari iubere")}，三個動詞，沒有「和」，用的是歷史不定式（把不定式當作主要動詞，表示急速的動作）。</li>
        <li><b>明喻</b>：${la("torrentis modo")}，雲像洪流般傾瀉；${la("non qualis illunis aut nubila, sed qualis in locis clausis lumine exstincto")}，用兩種夜晚來衡量這黑暗。</li>
        <li><b>三項並列與首語重複</b>：${la("ululatus feminarum, infantum quiritatus, clamores virorum")}；${la("alii … alii … alii")}；${la("vocibus requirebant, vocibus noscitabant")}。</li>
        <li><b>悖論</b>：${la("metu mortis mortem precarentur")}。</li>
      </ul>
      <p>有些人以為眾神離去，世界的最後一夜到了（6.20.15）。回來的光是火，然後又是黑暗，灰燼重得他們必須不停站起來把它抖掉（6.20.16）。普林尼承認他唯一的安慰：${la("me cum omnibus, omnia mecum perire")}，「我與萬物同亡，萬物與我同亡」（6.20.17）。</p>
      ${P20(18, 18, "最後，那片黑暗變稀薄，像化作煙或霧般散去；不久是真正的白晝；太陽甚至照了出來，但是慘淡的，像日蝕時常有的那樣。對於仍在顫抖的眼睛來說，一切都變了，被深深的灰燼覆蓋，像覆蓋著雪一樣。")}
      <p>他們回到米塞努姆，${la("spe ac metu")}（帶著希望與恐懼）等待老普林尼的消息。這封信最後把一個「絕不配稱為歷史」的故事交給塔西佗，${la("nequaquam historia digna")}：謙遜，卻明知它會被人讀到。</p>`,
    cam: { target: [ST.flight + 1, 1.5, 0], az: 14, el: 26, dist: 48 }, lit: 'blackcloud', look: {}, scene: 'flight',
    fig: "黑雲跟在他們後面",
  },
  {
    kicker: '2.4', title: "讀普林尼：一個句子，逐字拆解", sub: "分詞、子句，以及它們所依附的格",
    body: `
      <p class="lede">Pliny packs a scene into one long sentence. Read it by finding the main verb, then attaching everything else to it by its ending.</p>
      ${P16(11, 11, '')}
      <p>The figure takes the last sentence of 6.16.11 as tiles:</p>
      <ul>
        <li>The main verb is ${la('inquit')}, “he says.” Its subject, the Elder, is unnamed but described by the <b>participle</b> ${la("Cunctatus")} (red arch), from the deponent ${la('cunctor')}: “having hesitated”.</li>
        <li>${la("an retro flecteret")}: an <b>indirect question</b> after hesitating, imperfect subjunctive, “whether he should turn back”.</li>
        <li>${la("gubernatori … monenti")} (blue arch): dative noun and present participle, “to the helmsman advising,” wrapped round what he advised: ${la("ut ita faceret")}, an <b>indirect command</b>.</li>
        <li>Then the direct speech: a proverb, ${la("Fortes fortuna iuvat")}, and an imperative, ${la('pete')}.</li>
      </ul>
      <p>${M.G11_EN} (${AT})</p>
      <p>The constructions the exam asks about most in these letters:</p>
      <ul>
        <li><b>Ablative absolute</b>: ${la("profecto avunculo")} (6.20.2), “my uncle having set out”; ${la("lumine exstincto")} (6.20.14), “the light put out.”</li>
        <li><b>Indirect statement</b>: ${la("Vesuvium fuisse postea cognitum est")} (6.16.5), accusative + infinitive after a verb of knowing.</li>
        <li><b>Cum clauses</b>: ${la("cum maxime vera memorantur")} (6.16.22).</li>
        <li><b>Purpose and result</b>: ${la("ut … leniret")} (6.16.12), purpose; ${la("ita … ut … crederentur")} (6.20.3), result, signalled by ${la('ita')}.</li>
        <li><b>Gerundive</b>: ${la("scribenda … legenda")} (6.16.3), “things to be written, to be read”.</li>
      </ul>`,
    cam: { target: [ST.grammar - 1.5, 1.6, 0], az: 0, el: 30, dist: 48 }, lit: 'dative', look: {}, scene: 'grammar',
    fig: "6.16.11，逐字拆解",
  },
];

const n0 = n => String(n);
export const PLATES = {
  bay: { text: "那不勒斯灣：米塞努姆角與索倫托半島之間的海灣。普林尼稱其海岸的曲線為 sinus。", facts: () => [["從米塞努姆到斯塔比亞", `直線約 ${M.CROSS_KM} km`], ["從米塞努姆到維蘇威火山", `約${M.VESUV_KM}公里`]] },
  land: { text: "坎帕尼亞的海岸，依今日的海岸線簡化而成。西元 79 年，靠近赫庫蘭尼姆和龐貝的海岸更靠內陸；火山噴發把它推向外側。", facts: () => [] },
  vesuvius: { text: "維蘇威火山，靠近海灣周圍陸地的中央，從灣上幾乎各處都看得見。它的噴發柱被畫成正在增長。", facts: () => [['date', `西元 79 年 8 月 ${M.DATE} 日（依手抄本）`]] },
  places: { text: "海灣的城鎮：米塞努姆（艦隊）、北邊的普泰奧利和那不勒斯；南邊和東邊的赫庫蘭尼姆、龐貝和斯塔比亞，已被掩埋。", facts: () => [] },
  elder: { text: "老普林尼的航程：橫越海灣，駛向山下的海岸，然後在海岸被阻擋後向南到斯塔比亞。", facts: () => [['ships', 'quadriremes'], ['motto', "Fortes fortuna iuvat"]] },
  nephew: { text: "外甥的逃亡：與母親離開米塞努姆，然後離開道路，躲避黑暗中的人群。", facts: () => [['age', n0(M.AGE)]] },
  letter: { text: "信 6.16：每個段落一條長條，長度與該段的字數成比例。", facts: () => [['sections', n0(M.nSec(M.L16))], ['words', n0(M.total(M.WORDS16))]] },
  frame: { text: "開場：普林尼寫信是因為塔西佗要求，好讓他的舅舅能活在塔西佗的歷史中。", facts: () => [['to', "塔西佗"], ['22', "aliud est enim epistulam aliud historiam"]] },
  narrative: { text: "敘事：從第七個時辰的雲，到第三天發現遺體。", facts: () => [['sections', '4-20']] },
  mountain: { text: "從米塞努姆看維蘇威火山：雲從一座還沒有人能叫出名字的山上升起。", facts: () => [] },
  cloud: { text: "像松樹的雲：一根長長的樹幹，然後枝條向兩側散開變稀薄（6.16.5-6）。", facts: s => [['shape', M.cloudU(M.U(s, 'cloud')).crown > 0.5 ? 'spreading' : 'rising']] },
  ash: { text: "從雲中落下的灰燼和浮石：白色或髒髒的帶斑點，視它捲起的是泥土還是灰燼而定。", facts: () => [] },
  hours: { text: "羅馬的一天：白天分成十二個時辰，夏天比冬天長。第七個時辰從正午開始。", facts: () => [["白天，8 月 24 日", `${f1h(M.DAY_H)} h`], ["一個羅馬時辰", `約 ${Math.round(M.HOUR_MIN)} 分鐘`]] },
  villa: { text: "龐波尼亞努斯在斯塔比亞的房子：庭院（area）旁的臥室（cubiculum）。", facts: () => [] },
  sleeper: { text: "熟睡的老普林尼：他沉重的呼吸在門口都聽得到（6.16.13）。", facts: () => [] },
  area: { text: "庭院被灰燼和浮石填滿，直到臥室的門幾乎被堵住（6.16.14）。", facts: s => [['ash', `已傳播 ${Math.round(100 * M.courtU(M.U(s, 'court')).fill)}%`]] },
  others: { text: "在露天之下，一家人用布把枕頭綁在頭上，抵擋落下的浮石（6.16.16）。", facts: () => [] },
  shore: { text: "海岸：老普林尼躺在一塊布上，喝冷水，扶著兩個奴隸站起來，隨即倒下（6.16.18-19）。", facts: () => [['slaves', n0(M.SLAVES)], ['found', (M.FOUND === 3 ? "第三天（含首日計算）" : `第 ${M.FOUND} 天（含首日計算）`)]] },
  sulfur: { text: "火焰和預告火焰的硫磺氣味使其他人逃走（6.16.18）。", facts: () => [] },
  road: { text: "離開米塞努姆的道路，一家人走出建築物後在這裡停下（6.20.8）。", facts: () => [] },
  sea: { text: "海水被吸回，海岸向前推進，海洋生物被留在乾沙上（6.20.9）。", facts: () => [] },
  family: { text: "普林尼和他的母親：她催他丟下她離開；他握住她的手，讓她走得更快（6.20.12）。", facts: () => [["他的年齡", n0(M.AGE)]] },
  crowd: { text: "跟在這一家人後面的人群，寧可相信別人的計畫，也不相信自己的（6.20.7）。", facts: () => [] },
  carts: { text: "馬車在平地上朝相反方向被推動，即使用石頭撐住也不穩（6.20.8）。", facts: () => [] },
  blackcloud: { text: "黑雲，像洪流般傾瀉在大地上（6.20.13），然後是像熄了燈的封閉房間般的黑暗（6.20.14）。", facts: () => [] },
  line11: { text: "信 6.16.11 化為字詞方塊：橫渡的終點。", facts: () => [['translation', M.G11_EN]] },
  subject: { text: "Cunctatus：異態動詞的完成分詞，所以意義是主動的，描述 inquit 的主詞。", facts: () => [] },
  dative: { text: "gubernatori … monenti：與格單數，名詞和它的分詞框住間接命令 ut ita faceret。", facts: () => [] },
};
function f1h(x) { return x.toFixed(1); }
