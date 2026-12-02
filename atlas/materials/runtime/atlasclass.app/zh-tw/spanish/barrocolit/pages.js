// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and line comes from model.js. Every quotation is public domain, copied from the source
// named beside it: Don Quijote from Project Gutenberg's text (https://www.gutenberg.org/ebooks/2000), the poems and
// El burlador from es.wikisource.org (El_burlador_de_Sevilla/Acto_II and Acto_III).
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

// a prose passage (paragraphs) or a poem (lines; '' starts a new stanza), with its source line
const prose = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p>${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
// a sonnet's fourteen lines with its stanza breaks (4 + 4 + 3 + 3)
const sonnet = ls => [...ls.slice(0, 4), '', ...ls.slice(4, 8), '', ...ls.slice(8, 11), '', ...ls.slice(11)];
// a model sentence for an essay (in Spanish, as the exam is written)
const essay = t => `<p style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const term = (es, en) => `<i>${es}</i> (${en})`;
const W = M.WORKS, yr = who => W.find(w => w.who === who).y;

export const PAGES = [
  {
    kicker: "第 3 章", title: "El siglo XVII", sub: "巴洛克：幻滅、機智與 Don Quijote",
    body: `
      <p class="lede">1600 年代，西班牙仍統治著世界上最大的帝國，也知道自己正在失去掌控。它的作家把這份認知化為一種 ${term('desengaño', "幻滅，眼睛睜開的那一刻")} 的藝術：美貌會衰敗，榮耀會崩塌，世界是一座遮住死亡的舞台布景。</p>
      <p>圖中顯示本世紀寫作所在的帝國。宮廷設在 Madrid；Sevilla 是通往西印度的港口，艦隊從這裡駛向 Veracruz，滿載白銀歸來；Ciudad de México 是新西班牙的首都，Sor Juana Inés de la Cruz 在那裡的修道院中寫作。錢財源源不斷流入，敗仗也接連而至：${M.DESENGANO_YEARS[0]} 年的無敵艦隊、${M.DESENGANO_YEARS[1]} 年葡萄牙和加泰隆尼亞的叛亂、${M.DESENGANO_YEARS[2]} 年的 Rocroi。</p>
      <p>這就是 ${term("Barroco", "巴洛克")}，它有兩種風格。${term("Culteranismo", 'cultism')} 是 Góngora 的，堆疊拉丁化的字詞、${term('hipérbaton', "倒裝語序")} 和炫目的意象。${term("Conceptismo", 'conceptism')} 是 Quevedo 的，把思想濃縮在文字遊戲和悖論之中。兩者都把第 2 單元的文藝復興形式（十四行詩、${term("carpe diem", "及時行樂")}）推到極端，並且都以同一個教訓作結。</p>
      <p>本單元的五部指定作品，依出現順序：Góngora 的 Soneto CLXVI（${yr("Góngora")}）；<i>Don Quijote</i>（上卷 ${M.QUIJOTE.part1}，下卷 ${M.QUIJOTE.part2}）；Quevedo 的 Salmo XVII（作於 ${yr("Quevedo")}，${M.QUEVEDO_PRINTED} 年刊行）；Tirso de Molina 的 <i>El burlador de Sevilla</i>（${yr("Tirso de Molina")} 年刊行）；Sor Juana 的 redondillas “Hombres necios que acusáis”（${yr('Sor Juana')} 年刊行）。</p>
      <p>在考試中，這是八個單元裡最大的一個，也是最常以時期來出題的一個。在文本說明（第 1 題）中，你必須在沒被告知的情況下，說出一段節錄的作者和時期：這些作品是「el Barroco」或「el Siglo de Oro」，並以 ${term('desengaño', 'disillusion')} 和表象與現實的遊戲作為證據。</p>`,
    cam: { target: [ST.map, 0, -1.6], az: 0, el: 50, dist: 62 }, lit: 'spain', look: {}, scene: 'map',
    fig: "一個帝國，與它的世紀",
  },
  {
    kicker: "2.C", title: "從 Garcilaso 到 Góngora", sub: "同一個 carpe diem，晚了半個世紀而更加黯淡",
    body: `
      <p class="lede">Góngora 的 Soneto CLXVI 改寫了第 2 單元 Garcilaso 的 Soneto XXIII。結構相同；結尾不同。把它們並排來讀，是看出從文藝復興到巴洛克有什麼變化的最快方法。</p>
      ${poem(sonnet(M.GARCILASO), "Garcilaso de la Vega，Soneto XXIII（1536 年前；1543 年刊行）")}
      ${poem(sonnet(M.GONGORA), `Luis de Góngora，Soneto CLXVI（${yr("Góngora")}）`)}
      <p>兩首都是 ${term('sonetos', 'sonnets')}：十四行 ${term('endecasílabos', "十一音節詩行")}，分成兩個 ${term('cuartetos', 'quatrains')} 和兩個 ${term('tercetos', 'tercets')}，四行詩節押 ABBA ABBA（${term("rima consonante", "完全韻")}）。兩首都用四行詩節寫一位年輕女子的美貌，用的是文藝復興肖像的色彩：玫瑰與百合、金色的頭髮、白皙的頸項。兩首都在第 9 行轉為一個命令：Garcilaso 的「coged … el dulce fruto」，Góngora 的「goza」。這就是 ${term("carpe diem", "及時行樂")}。</p>
      <p>再看結尾。Garcilaso 的時間是一個季節：雪會覆蓋「la hermosa cumbre」，玫瑰會凋謝，但「por no hacer mudanza en su costumbre」：變化是大自然的習慣，春天會再回來。Góngora 的時間終於墳墓。那位女士和她所有的珍寶，不只會變成白髮和被折斷的紫羅蘭，還會「en tierra, en humo, en polvo, en sombra, en nada」。文藝復興的詩勸人享樂；巴洛克的詩勸人享樂，卻同時盯著一顆骷髏。這個轉變，從 ${term("carpe diem", "及時行樂")} 到 ${term("memento mori", "記住你終將死去")}，就是巴洛克的 ${term('desengaño', 'disillusion')}。</p>
      <p>考試常把這兩首詩配成一對。CED 把每一首列為另一首的比較作品，同時還有 Quevedo 的 Salmo XVII 和 Sor Juana 的 “En perseguirme, mundo, ¿qué interesas?”。</p>
      ${essay("Mientras que Garcilaso confía en el ciclo de la naturaleza, Góngora convierte el mismo carpe diem en un memento mori: la belleza no se marchita para renacer, sino que acaba “en nada”.")}`,
    cam: { target: [ST.sonnets, 2.6, 0], az: 0, el: 10, dist: 56 }, lit: 'gongorasonnet', look: {}, scene: 'sonnets',
    fig: "兩首十四行詩，兩種結尾",
  },
  {
    kicker: "1.C", title: "Góngora 的 gradación", sub: "贏下四場較量，以及五個字走向虛無",
    body: `
      <p class="lede">Góngora 把這首詩建構成一連串由那位女士獲勝的較量，然後在一行中把所有獎品都奪走。跟著結構走，你就有了意義。</p>
      <p>${listen([['A', M.GONGORA.join(' ')]], { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}</p>
      <p>四行詩節是四個 ${term('mientras', 'while')} 子句（一種 ${term('anáfora', 'anaphora')}：同一個字一行接一行地開頭），每一個都是一場競賽。她的頭髮勝過黃金，黃金「relumbra en vano」；她的額頭勝過百合；她的嘴唇比康乃馨吸引更多目光；她的頸項勝過閃亮的水晶。每個比較都是佩脫拉克式肖像的 ${term('metáfora', 'metaphor')}，每一個也都是 ${term('hipérbole', 'hyperbole')}。</p>
      <p>第 9 行一口氣收攏她身體的四個部分，「goza cuello, cabello, labio, y frente」，第 11 行則收攏四種珍寶，「oro, lilio, clavel, cristal luciente」。這種列舉是 ${term('enumeración', 'enumeration')}，項目之間沒有「和」（${term('asíndeton', 'asyndeton')}），而且它把每個身體部位與它的珍寶以相反的順序配對：這首詩的 ${term('correlación', 'correlation')} 又折回到自身。</p>
      <p>然後是最後一行，${term('gradación', 'climax')}：「en tierra, en humo, en polvo, en sombra, en nada」。每個字都比前一個更不實在：土、煙、塵、影、無。圖中也把它當作詩行來數：把字與字之間的母音連起來，就是十一個音節（${term('sinalefa', 'synalepha')}：“tie-<b>rraen</b>”、“hu-<b>moen</b>”），重音落在第 ${M.LAST_STRESS.join(', ')} 個音節，所以這一行平穩地走向它的最後一個字。</p>
      <p>前幾行的 ${term('hipérbaton', 'hyperbaton')}（“Mientras por competir con tu cabello / oro bruñido al sol relumbra en vano”，主詞 “oro” 在目的之後才出現）是文飾主義的標誌。說出它的名稱，並說明它的作用：它延遲了黃金的出現，所以在黃金出現之前，頭髮就已經贏了。</p>
      ${essay("La gradación final, “en tierra, en humo, en polvo, en sombra, en nada”, deshace en cinco palabras la belleza que los cuartetos habían construido verso a verso.")}`,
    cam: { target: [ST.gongora, 1.4, 0.4], az: 0, el: 22, dist: 48 }, lit: 'gradacion', look: {}, scene: 'gongora',
    fig: "美貌勝過珍寶；然後歸於虛無",
  },
  {
    kicker: "1.B", title: "Quevedo, Salmo XVII", sub: "城牆、田野、房屋、劍：每一樣都是對死亡的提醒",
    body: `
      <p class="lede">Quevedo 的十四行詩是一趟由外向內的行走，從他祖國的城牆走到他自己的手，每走一步，他都發現同樣的東西。</p>
      ${poem(sonnet(M.QUEVEDO), `Francisco de Quevedo，Salmo XVII，<i>Heráclito cristiano</i>（${yr("Quevedo")}；刊於 <i>El Parnaso español</i>，${M.QUEVEDO_PRINTED}）`)}
      <p>結構是經過四個地方的旅程，每一處都由一個表示移動或視覺的動詞開啟：“Miré los muros”、“Salime al campo”、“Entré en mi casa”，最後是他的劍。祖國的城牆曾經堅固，如今“desmoronados”（崩塌的）。在田野裡，太陽喝乾融冰的溪流，羊群哀鳴，因為山的陰影偷走了日光。在他的家中，一切都是 “despojos”（廢墟），而他的手杖 “más corvo y menos fuerte”。最後是他的劍，“vencida de la edad”。</p>
      <p>CED 點名的主題是 ${term("el tiempo y el espacio", "時間與空間")}：${term("memento mori", "記住你終將死去")}。地點從國家縮小到身體，而廢墟的 ${term('enumeración', 'enumeration')} 成了一個論證：如果城牆、土地、房屋和劍都會老，人也一樣。結尾的三行詩節把它變成一條普遍的法則：“y no hallé cosa en que poner los ojos / que no fuese recuerdo de la muerte”。</p>
      <p>讀者早就在第一行聽出西班牙的衰落：“la patria mía” 既是他的出生地，也是他的國家，它的城牆 “de la carrera de la edad cansados” 而倒下。這種雙重解讀，也就是自我與帝國一同衰老，是你在作文中可以帶入的巴洛克脈絡。“de anciana habitación era despojos” 的 ${term('hipérbaton', "倒裝語序")} 和太陽 “bebía / los arroyos” 的 ${term('metáfora', 'metaphor')}，就是 CED 為它列出的手法。</p>
      ${essay("Quevedo recorre el espacio de lo público a lo íntimo (los muros, el campo, la casa, la espada) para mostrar que el paso del tiempo no perdona ni a la patria ni al yo.")}`,
    cam: { target: [ST.quevedo - 3, 2.0, -0.6], az: 0, el: 18, dist: 60 }, lit: 'muerte', look: {}, scene: 'quevedo',
    fig: "他看見的每一樣東西都讓他想起死亡",
  },
  {
    kicker: "1.D", title: "Sor Juana，“Hombres necios que acusáis”", sub: "反對雙重標準的 redondillas",
    body: `
      <p class="lede">Sor Juana Inés de la Cruz 是 Ciudad de México 聖哲羅姆會的修女，也是新西班牙最偉大的詩人，她把巴洛克的機智轉向那些評判女性的男人。</p>
      ${poem([...M.SOR_OPEN, '', ...M.SOR_TAIL, '', ...M.SOR_PAGA], `Sor Juana Inés de la Cruz，“Hombres necios que acusáis”，<i>Inundación castálida</i>（${yr('Sor Juana')}）；${M.REDONDILLAS} 節中的第 1、8、14 節`)}
      <p>這首詩是 ${M.REDONDILLAS} 個 ${term('redondillas', "四行八音節、押 abba 韻的詩節")}。${term('octosílabo', "八音節詩行")} 是西班牙民間詩歌的格律，圖中數第一行：“Hom-bres-ne-cios-quea-cu-sáis” 在 “que a” 連音之後是七個音，再加一個，因為這一行結束於重讀音節（${term("verso agudo", "以重音結尾的詩行")}）：共八個。</p>
      <p>${term("voz poética", "詩的聲音")}直接對男人說話，用 ${term('vosotros', "你們")} 的形式，並指控那些指控者：他們就是 “la ocasión / de lo mismo que culpáis”。每一節都是一個小陷阱。拒絕他們的女人 “es ingrata”；接受的則 “es liviana”，所以 “Opinión, ninguna gana”。圖中的天平總是向她不利的一邊傾斜，直到這首詩把問題翻轉過來。</p>
      <p>CED 列出的手法有 ${term('paradoja', 'paradox')}、${term('antítesis', 'antithesis')}，尤其是 ${term('retruécano', "交錯配列，字詞以相反順序重複")}：“la que peca por la paga / o el que paga por pecar”。把字詞倒過來，責任也倒過來。主題有 ${term("la construcción del género", "性別的建構")}、${term("el machismo", 'machismo')} 和 ${term("el sistema patriarcal", "父權體制")}；CED 把這首詩與 <i>El burlador de Sevilla</i> 和 Julia de Burgos 配成一對。</p>
      ${essay("Con retruécanos y antítesis, Sor Juana demuestra que la lógica de los “hombres necios” se contradice sola: condenan en la mujer lo que ellos mismos provocan.")}`,
    cam: { target: [ST.sorjuana - 2.4, 2.4, 0.6], az: 0, el: 14, dist: 46 }, lit: 'balanza', look: {}, scene: 'sorjuana',
    fig: "總是向她不利的天平",
  },
  {
    kicker: "2.C", title: "Don Quijote I.1–5：成為騎士的讀者", sub: "對騎士小說的戲仿",
    body: `
      <p class="lede">Cervantes 以一個因讀書而毀掉的人，開啟了第一部現代小說。笑話針對的是 ${term("libros de caballerías", "騎士小說")}，1500 年代的暢銷書，而它變得遠不止於此。</p>
      ${prose(["En un lugar de la Mancha, de cuyo nombre no quiero acordarme, no ha mucho tiempo que vivía un hidalgo de los de lanza en astillero, adarga antigua, rocín flaco y galgo corredor.",
        "En resolución, él se enfrascó tanto en su letura, que se le pasaban las noches leyendo de claro en claro, y los días de turbio en turbio; y así, del poco dormir y del mucho leer, se le secó el celebro, de manera que vino a perder el juicio."],
        `Miguel de Cervantes，<i>Don Quijote de la Mancha</i>，primera parte，capítulo 1（${M.QUIJOTE.part1}）`)}
      <p>這位 ${term('hidalgo', "小貴族")} 很窮（伙食花掉大部分收入）、約 ${M.QUIJOTE.age} 歲，無所事事。他賣掉農田買書，讀到腦袋乾枯，決定成為 ${term("caballero andante", 'knight-errant')}。他把曾祖父的盔甲擦亮，用紙板做了一副面罩，花 ${M.RENAME[0].days} 天替他的瘦馬取名為 Rocinante，又花 ${M.RENAME[1].days} 天替自己取名為 “don Quijote de la Mancha”，並挑了一位農家女 Aldonza Lorenzo 當他的意中人 Dulcinea del Toboso。</p>
      <p>第 2–5 章讓他出發。一家客棧變成城堡，妓女變成貴婦，客棧老闆用一場模擬儀式封他為騎士（第 3 章）。他「解救」了男孩 Andrés，這孩子在他離開之後被打得更慘（第 4 章），而他自己被一位商人的騾夫打了，騎在鄰居的驢子上被載回家，一路背誦著民謠（第 5 章）。</p>
      <p>CED 的術語有 ${term('parodia', 'parody')} 和 ${term('sátira', 'satire')}（模仿騎士風格是為了嘲弄它：“La razón de la sinrazón que a mi razón se hace…”）、${term('intertextualidad', 'intertextuality')}（Amadís de Gaula，也就是比較作品，無所不在），以及 ${term('antihéroe', 'anti-hero')}。連敘述者從第一行起就滑溜溜的：他不肯記起村子的名字，而主角的真名是 Quijada、Quesada 或 Quejana，“que en esto hay alguna diferencia en los autores”。</p>`,
    cam: { target: [ST.books + 0.4, 1.2, 0.4], az: -8, el: 18, dist: 30 }, lit: 'hidalgo', look: {}, scene: 'books',
    fig: "書進去，騎士出來",
  },
  {
    kicker: "1.D", title: "Don Quijote I.8：風車", sub: "同一片平原，兩種看法",
    body: `
      <p class="lede">西班牙文學中最著名的場景，是一場關於眼前有什麼的爭論。</p>
      ${prose(["— Mire vuestra merced —respondió Sancho— que aquellos que allí se parecen no son gigantes, sino molinos de viento, y lo que en ellos parecen brazos son las aspas, que, volteadas del viento, hacen andar la piedra del molino.",
        "— Bien parece —respondió don Quijote— que no estás cursado en esto de las aventuras: ellos son gigantes; y si tienes miedo, quítate de ahí, y ponte en oración en el espacio que yo voy a entrar con ellos en fiera y desigual batalla."],
        "Cervantes, <i>Don Quijote</i>, primera parte, capítulo 8")}
      <p>Don Quijote 看見 ${M.MILLS.seen} “desaforados gigantes”，手臂 “de casi dos leguas”；他的新侍從 Sancho 看見的卻是風車。對話把這兩種 ${term('perspectivas', "觀點")} 並排，而敘述者讓讀者兩邊都看到：風轉動風車葉，長矛折斷，騎士 “muy maltrecho por el campo” 滾落。</p>
      <p>看看摔倒之後發生了什麼。Don Quijote 並沒有放棄他的幻象；他把證據解釋掉。偷了他藏書的魔法師 Frestón，“ha vuelto estos gigantes en molinos por quitarme la gloria de su vencimiento”。現實必須彎曲，以配合他腦中的那本書。這是小說的重大主題，${term("la construcción de la realidad", "現實的建構")}，也是 <i>Don Quijote</i> 屬於巴洛克的原因：表象與現實、${term('engaño', 'deception')} 與 ${term('desengaño', 'disillusion')}。</p>
      <p>Sancho 是 ${term('contrapunto', 'counterpoint')}：務實、肚子餓、說話滿是諺語的農民。整部小說中，兩人稍微換了位置（評論家所說的 “quijotización de Sancho” 和 “sanchificación de don Quijote”），但在這裡對比很乾淨，喜劇效果就靠它。</p>
      ${essay("El episodio de los molinos opone dos perspectivas, la del caballero que impone sus libros a la realidad y la del escudero que la ve como es, y deja que el lector juzgue entre ellas.")}`,
    cam: { target: [ST.molinos + 1, 1.8, 0], az: -6, el: 16, dist: 64 }, lit: 'molinosgigantes', look: {}, scene: 'molinos',
    fig: "風車或巨人",
  },
  {
    kicker: "1.E", title: "Don Quijote I.9：Cide Hamete Benengeli", sub: "後設小說：是誰在講這個故事？",
    body: `
      <p class="lede">第 8 章結束在揮劍的半空中：don Quijote 和一位比斯開侍從，劍已舉起，而敘述者停了下來，因為他的資料來源用完了。第 9 章講述其餘部分是如何找到的。</p>
      ${prose(["Estando yo un día en el Alcaná de Toledo, llegó un muchacho a vender unos cartapacios y papeles viejos a un sedero; y, como yo soy aficionado a leer, aunque sean los papeles rotos de las calles, llevado desta mi natural inclinación, tomé un cartapacio de los que el muchacho vendía, y vile con caracteres que conocí ser arábigos."],
        "Cervantes, <i>Don Quijote</i>, primera parte, capítulo 9")}
      <p>一位「第二作者」用 “${M.PRICE.paper}” 買下這些文稿（他承認它值 “${M.PRICE.worth}”），找到一位 ${term('morisco', "改信基督教的摩爾人")} 來翻譯，酬勞是 “${M.PRICE.fee}”，並得知它們的書名：<i>Historia de don Quijote de la Mancha, escrita por Cide Hamete Benengeli, historiador arábigo</i>。從這裡起，這部小說據稱是一位阿拉伯歷史學家所寫編年史的翻譯，而敘述者警告說，阿拉伯人 “muy propios … ser mentirosos”。</p>
      <p>數一數圖中的框架：讀者；第二作者；譯者；Cide Hamete；然後才是故事。這就是 ${term('metaficción', 'metafiction')}：一種讓你看見它如何被製作、因此提醒你它是被製作出來的小說。每一層框架都可能是 ${term("narrador no fidedigno", "不可靠的敘述者")}，而對騎士傳奇（它們自稱是被發現的手稿）的玩笑，變成了一個真正的問題：誰可以被信任來說真話。</p>
      <p>文化背景也很重要。在 1605 年的托雷多，阿拉伯文稿當廢紙賣、請 morisco 翻譯，都是日常小事；moriscos 在 1609–1614 年被逐出西班牙。Cervantes 讓西班牙這部偉大著作的作者成為一個摩爾人，這個選擇評論家至今仍在爭論（${term("las sociedades en contacto", "相互接觸的社會")}）。</p>`,
    cam: { target: [ST.marcos - 1.6, 1.4, 2.6], az: -18, el: 26, dist: 36 }, lit: 'marcos', look: {}, scene: 'marcos',
    fig: "框架中的框架",
  },
  {
    kicker: "1.B", title: "Don Quijote II.74：Alonso Quijano el Bueno", sub: "瘋子在清醒中死去",
    body: `
      <p class="lede">下卷（${M.QUIJOTE.part2}）的最後一章，把騎士帶回家等死，並把他的名字還給他。</p>
      ${prose(["— Señores —dijo don Quijote—, vámonos poco a poco, pues ya en los nidos de antaño no hay pájaros hogaño: yo fui loco, y ya soy cuerdo; fui don Quijote de la Mancha, y soy agora, como he dicho, Alonso Quijano el Bueno."],
        "Cervantes, <i>Don Quijote</i>, segunda parte, capítulo 74")}
      <p>一場高燒之後，他醒來時 “libre y claro”，並咒罵騎士小說；他唯一的遺憾是 “que este desengaño ha llegado tan tarde”。他的朋友以為那是一種新的瘋病。擊敗他、把他帶回家的 Sansón Carrasco 求他當牧羊人；Sancho 求他起床繼續去冒險。他立下遺囑，懺悔，然後 “tan sosegadamente y tan cristiano” 地死去。</p>
      <p>這就是整個世紀的 ${term('desengaño', 'disillusion')} 集中在一個人物身上，而 Cervantes 拒絕把它寫成單純的快樂。清醒讓他付出了生命和他的故事，Sansón 的墓誌銘讚美那份瘋狂：他做到了 “morir cuerdo y vivir loco”。結局也回應了一位對手：1614 年，一位自稱 Avellaneda 的作者出版了偽造的第二部，所以神父讓公證人證明他的死亡，使其他作者不能 “resucitar” don Quijote。Cide Hamete 把筆掛起：“Para mí sola nació don Quijote, y yo para él; él supo obrar y yo escribir”。</p>
      <p>CED 的主題：${term("la dualidad del ser", "存在的二元性")}（don Quijote 與 Alonso Quijano）、${term("la imagen pública y la imagen privada", "公眾形象與私人形象")}，以及 ${term("el ser y la creación literaria", "存在與文學創作")}：這個人物之所以存在，是因為他被寫了出來，而他的作者宣稱擁有他。</p>
      ${essay("Al recuperar su nombre, Alonso Quijano encarna el desengaño barroco, pero Cervantes deja abierta la pregunta de si es más feliz el cuerdo que muere o el loco que vivió.")}`,
    cam: { target: [ST.muerte + 0.6, 2.2, 0], az: -6, el: 14, dist: 34 }, lit: 'identidad', look: {}, scene: 'muerte',
    fig: "Don Quijote 變成 Alonso Quijano",
  },
  {
    kicker: "2.E", title: "El burlador de Sevilla", sub: "Don Juan、榮譽與石像客人",
    body: `
      <p class="lede">Tirso de Molina（修士 Gabriel Téllez）給了歐洲 Don Juan 這個人物。這部戲於 ${M.BURLADOR.printed} 年刊行；作者歸屬至今仍有爭論，但 CED 和考試都指名 Tirso。</p>
      ${poem(["Sevilla a voces me llama", "el burlador, y el mayor", "gusto que en mí puede haber", "es burlar una mujer", "y dejarla sin honor."], "Tirso de Molina，<i>El burlador de Sevilla y convidado de piedra</i>，jornada II（don Juan）")}
      <p>它是一部 ${term('comedia', "黃金世紀的戲劇")}，分三個 ${term('jornadas', 'acts')}，詩句的形式隨場景改變（${term('polimetría', "多種格律")}：${term('redondillas', "八音節四行詩節")}、${term('romance', "民謠格律")}）。它 ${term("in medias res", "從事件中途")} 開場，地點是那不勒斯一座黑暗的宮殿，Don Juan 剛剛冒充 duquesa Isabela 的未婚夫欺騙了她。接著是塔拉戈納海灘上的 Tisbea、Sevilla 的 doña Ana de Ulloa（他殺死了她的父親，comendador don Gonzalo），以及 Dos Hermanas 新婚之夜的 Aminta。每一次 ${term('burla', "戲弄，以欺騙來引誘")}，不是一個結婚的承諾，就是一個被偷來的身分。</p>
      <p>每一次警告都得到同樣的回答，也就是這部戲的 ${term('estribillo', 'refrain')}：“¿Tan largo me lo fiáis?”，意思是「你們給我這麼長的賒期」，也就是死亡和審判還很遠；他以後再懺悔。他的僕人 Catalinón 是 ${term('gracioso', "喜劇僕人")}，在 ${term('apartes', 'asides')} 中警告他。結局回答了這句疊句。Don Juan 嘲弄 don Gonzalo 墓上的雕像，並邀它共進晚餐；它來了，並回請他。在禮拜堂裡，歌者把疊句轉過來對付他（“no es justo que diga nadie / qué largo me lo fiáis / siendo tan breve el cobrarse”），雕像握住他的手，他被燒灼，他請求神父告解卻被拒絕：“Ésta es justicia de Dios, / quien tal hace, que tal pague”。</p>
      <p>背景是反宗教改革時期的西班牙：榮譽、社會地位，以及悔改不可無限拖延的教義。CED 的主題有 ${term("la construcción del género", 'gender')}、${term("el machismo", 'machismo')} 和 ${term("el carpe diem y el memento mori", "及時行樂與記住死亡")}；它的術語包括 ${term("falla trágica", "悲劇性缺陷")}、${term('acotaciones', "舞台指示")}、${term('monólogo', 'monologue')}、${term('humor', 'humour')} 和 ${term('ironía', 'irony')}。</p>`,
    cam: { target: [ST.burlador, 2.2, 0.6], az: 0, el: 16, dist: 44 }, lit: 'donjuan', look: {}, scene: 'burlador',
    fig: "四次 burla，然後是石像客人",
  },
  {
    kicker: "5.B", title: "考試中：分析單一文本", sub: "時期、背景、手法，以及把它們結合起來的論點",
    body: `
      <p class="lede">第 3 題給你一段指定作品的節錄和 ${M.EXAM.q3min} 分鐘。它占考試的 ${M.EXAM.q3pct}%：${M.EXAM.q3pts} 分，一半給內容、一半給語言，而且用西班牙語寫。</p>
      <p>題目有固定的形式：<i>analiza cómo el texto representa las características de</i> [一個時期、運動或體裁] <i>y el contexto</i> [histórico, social o cultural] <i>de</i> [一個地點和時間]。<i>En tu ensayo, incluye una discusión de los recursos literarios del texto que apoyan tu análisis.</i> 每次都是三件事：一項特徵、一個背景，以及承載它們的手法。圖中從 Quevedo 十四行詩的文本中把每一項收集起來，並把它們合併在一個論點之下。</p>
      <p>對巴洛克文本來說，特徵有 ${term('desengaño', 'disillusion')}、${term("memento mori", "記住你終將死去")}、表象與現實的對照，以及 ${term('conceptismo', 'conceptism')} 的機智或 ${term('culteranismo', 'cultism')} 的裝飾。背景是西班牙的十七世紀：衰落的帝國、反宗教改革、榮譽準則。手法則是你能引用的那些：${term('enumeración', 'enumeration')}、${term('metáfora', 'metaphor')}、${term('hipérbaton', 'hyperbaton')}、${term('antítesis', 'antithesis')}、${term('gradación', 'climax')}。</p>
      <p>內容最高分（5）要求你<i>解釋</i>文本如何體現時期和背景，並有選得好的證據和一個論點；4 分是兩者都談到，但其中一項較弱；3 分大多是描述。劇情摘要得分很少。只點出手法名稱而不解釋，也幾乎沒什麼分。</p>
      ${essay("En el Salmo XVII, Quevedo expresa el desengaño barroco de una España en decadencia: la enumeración de ruinas, de los muros de la patria a la espada del yo poético, convierte cada objeto en “recuerdo de la muerte”.")}`,
    cam: { target: [ST.ensayo - 2.6, 2.0, 0], az: 0, el: 12, dist: 52 }, lit: 'tesis', look: {}, scene: 'ensayo',
    fig: "特徵、背景、手法：一個論點",
  },
];

const turnOf = (s, key, n) => Math.min(Math.floor(n), M.STATIONS.length);
export const PLATES = {
  spain: { text: "哈布斯堡王朝統治下的西班牙：Madrid 的宮廷、Sevilla 的港口、橫跨四大洲的帝國。", facts: () => [['court', "馬德里"], ["西印度的港口", "Sevilla"]] },
  nueva: { text: "新西班牙總督轄區，由 Ciudad de México 統治，Sor Juana 在那裡寫作。", facts: () => [['capital', "Ciudad de México"]] },
  flota: { text: "西印度艦隊：從 Sevilla 到 Veracruz，白銀歸來。航線只是示意。", facts: () => [['from', "Sevilla"], ['to', "韋拉克魯斯"]] },
  places: { text: "本單元的作品寫成並設定的地方。", facts: () => M.PLACES.map(p => [p.name, p.what]) },
  century: { text: "本單元的作品在本世紀時間軸上的位置。", facts: () => M.WORKS.map(w => [`${w.y}`, `${w.who}, ${w.what}`]) },
  garcilaso: { text: "Garcilaso 的 Soneto XXIII，文藝復興的 carpe diem：藍色標出命令「coged … el dulce fruto」。", facts: () => [['rhyme', M.RHYME.garcilaso], ['ends', "自然的循環"]] },
  gongorasonnet: { text: "Góngora 的 Soneto CLXVI，巴洛克的回答：紅色標出 “goza” 和最後一行。", facts: () => [['rhyme', M.RHYME.gongora], ['ends', "“en nada”"]] },
  rimas: { text: "四行詩節的韻腳，兩首都是 ABBA ABBA：rima consonante，重音之後的每個音都重複。", facts: () => [["Góngora A", "cabello · llano · … · bello"], ['meter', 'endecasílabo']] },
  endings: { text: "一幅圖說出差別：Garcilaso 的雪會融化；Góngora 的美貌增長，然後歸於虛無。", facts: () => [["Garcilaso", "變化是大自然的習慣"], ["Góngora", "tierra, humo, polvo, sombra, nada"]] },
  dama: { text: "那位女士的四種美貌，各自在四行詩節的一行中贏下它的較量。", facts: () => M.PAIRS.map(p => [p.her, `beats ${p.thing}`]) },
  tesoros: { text: "她勝過的四種珍寶，佩脫拉克式肖像的慣用隱喻。", facts: () => [["第 11 行", "“oro, lilio, clavel, cristal luciente”"]] },
  gradacion: { text: "最後一行的 gradación：每個字都比前一個更不實在。", facts: s => { const k = Math.min(Math.floor(M.gongoraU(M.U(s, 'gongora')).fall), M.NADA.length); return [['now', k ? `en ${M.NADA[k - 1]}` : "她完整的美貌"]]; } },
  endecasilabo: { text: "最後一行的音節計數：字與字之間的母音連起來，就是十一個音節（sinalefa），重音落在偶數音節。", facts: () => [['syllables', `${M.LAST_SYL.length}`], ['stresses', M.LAST_STRESS.join(', ')]] },
  salmo: { text: "這首十四行詩；紅色標出說話者走到每一站時的那一行。", facts: () => [['written', `${yr("Quevedo")}`], ['printed', `${M.QUEVEDO_PRINTED}`]] },
  muros: { text: "祖國的城牆：“si un tiempo fuertes, ya desmoronados”。讀者在其中聽出西班牙的衰落。", facts: () => [['station', "1 / 4"]] },
  campo: { text: "田野：太陽喝乾融化的溪流，山的陰影偷走了光。", facts: () => [['station', "2 / 4"]] },
  casa: { text: "破敗的房屋，以及隨主人一起彎曲的手杖。", facts: () => [['station', "3 / 4"]] },
  espada: { text: "劍，“vencida de la edad”：連士兵的武器也敵不過歲月。", facts: () => [['station', "4 / 4"]] },
  speaker: { text: "詩人的聲音向內行走，從國家走到自己的身體。", facts: s => [['reached', `${turnOf(s, 'quevedo', M.quevedoU(M.U(s, 'quevedo')).walk)} of ${M.STATIONS.length}`]] },
  muerte: { text: "每一站加總起來的結果：“recuerdo de la muerte”，即死亡的提醒（memento mori）。", facts: () => M.STATIONS.map(st => [st.where, st.sign]) },
  octosilabo: { text: "第 1 行的音節數：七個音（“que a” 以合音 sinalefa 連成一個），再加一個，因為它以重音音節結尾（verso agudo）。", facts: () => [['count', '7 + 1 = 8'], ['stresses', M.LINE1_STRESS.join(', ')]] },
  balanza: { text: "雙重標準如同一座天秤：無論她怎麼做，天秤總是向不利於她的一邊傾斜，直到胡安娜修女的提問扭轉了它。", facts: () => [['refuses', "“es ingrata”"], ['accepts', "“es liviana”"]] },
  hombres: { text: "“hombres necios”，以 vosotros 稱呼：他們所責怪之事，正是他們自己造成的。", facts: () => [["他們的過錯", "“sois la ocasión”"]] },
  mujer: { text: "被他們評斷的女人：“Opinión, ninguna gana”。", facts: () => [['retruécano', "“la que peca por la paga / o el que paga por pecar”"]] },
  estudio: { text: "鄉紳位於拉曼查一座無名村莊的家。", facts: () => [['ama', `past ${M.QUIJOTE.ama}`], ['sobrina', `under ${M.QUIJOTE.sobrina}`]] },
  libros: { text: "他賣掉田地去買的騎士小說；紅色的幾本代表阿馬迪斯（Amadís）和費利西亞諾·德·席爾瓦（Feliciano de Silva）。", facts: () => [['effect', "“vino a perder el juicio”"]] },
  hidalgo: { text: "阿隆索·基哈諾（或寫作 Quijada、Quesada、Quejana），後來為自己改名為拉曼查的唐吉訶德。", facts: s => [['now', M.booksU(M.U(s, 'books')).mad > 0.5 ? "don Quijote" : "正在讀書的鄉紳"]] },
  armas: { text: "曾祖父的盔甲、一個硬紙板做的面甲、一支長矛，以及他取名為駑騂難得（Rocinante）的瘦馬。", facts: () => M.RENAME.map(r => [r.to, `花了 ${r.days} 天取名`]) },
  llanura: { text: "唐吉訶德與桑丘遇見風車的那片平原。", facts: () => [['seen', M.MILLS.seen]] },
  molinosgigantes: { text: "同一組風車，兩種解讀：在騎士眼中是巨人，在侍從眼中是風車。", facts: () => [["don Quijote", "“desaforados gigantes”"], ["Sancho", "“molinos de viento”"]] },
  caballero: { text: "唐吉訶德衝向第一座風車；一片風車翼打斷了他的長矛，並把他甩了出去。", facts: s => [['now', M.molinosU(M.U(s, 'molinos')).fall > 0.5 ? "在地面上" : 'charging']] },
  sancho: { text: "桑丘·潘薩騎在驢子上：他看見的是眼前真實存在的東西。", facts: () => [['says', "“no eran sino molinos de viento”"]] },
  marcos: { text: "你與故事之間隔著的層層框架：第二作者、譯者、熙德·哈梅特，然後才是故事本身。", facts: s => [['open', `${Math.min(Math.floor(M.marcosU(M.U(s, 'marcos')).open), M.FRAMES.length - 1)} of ${M.FRAMES.length - 1}`]] },
  lector: { text: "讀者站在所有框架之外，被要求對它們全部做出判斷。", facts: () => [['prologue', "“desocupado lector”"]] },
  personajes: { text: "唐吉訶德與比斯開人，從第 8 章末尾起一直舉著劍。", facts: () => [['resumed', "第 9 章"]] },
  lecho: { text: "第二部第 74 章的臨終病榻。", facts: () => [['died', "“muerto naturalmente”"]] },
  identidad: { text: "騎士逐漸消退，那個普通人回來了：“yo fui loco, y ya soy cuerdo”。", facts: s => [['now', M.muerteU(M.U(s, 'muerte')).fade > 0.5 ? "Alonso Quijano el Bueno" : "don Quijote"]] },
  dolientes: { text: "外甥女、女管家、桑丘、神父、參孫·卡拉斯科（Sansón Carrasco）與理髮師。", facts: () => [['epitaph', "“morir cuerdo y vivir loco”"]] },
  pluma: { text: "熙德·哈梅特掛起他的筆，讓任何假歷史家都無法再把它取下。", facts: () => [['against', "阿維亞內達（Avellaneda）偽造的第二部（1614）"]] },
  escenario: { text: `一部分為 ${M.BURLADOR.acts} 幕（jornadas）的喜劇（comedia），於 ${M.BURLADOR.printed} 年出版。`, facts: () => [['verse', 'polimetría']] },
  victimas: { text: "唐璜欺騙的四位女子，依劇中出場順序排列。", facts: () => M.BURLAS.map(b => [b.where, b.whom]) },
  donjuan: { text: "唐璜·特諾里奧：把欺騙當作樂趣，悔改永遠一再拖延。", facts: () => [['refrain', "“¡qué largo me lo fiáis!”"]] },
  convidado: { text: "唐貢薩洛·德·烏略亞（don Gonzalo de Ulloa）的雕像，即帶來神聖審判的石客。", facts: () => [['verdict', "“quien tal hace, que tal pague”"]] },
  mesa: { text: "禮拜堂中的晚宴，副歌在此處被唱來針對他。", facts: () => [['song', "“siendo tan breve el cobrarse”"]] },
  texto: { text: "這篇文章所分析的文本；紅色標出被引用作證據的詩行。", facts: () => [['lines', '2, 11, 14']] },
  rasgo: { text: "該時期、運動或文類的一項特徵。", facts: () => [['here', M.ESSAY[0].ex]] },
  contexto: { text: "題目所指明的歷史、社會或文化背景。", facts: () => [['here', M.ESSAY[1].ex]] },
  recurso: { text: "承載這項特徵與這個背景的文學手法。", facts: () => [['here', M.ESSAY[2].ex]] },
  tesis: { text: "把三者結合起來的論點，正如最高分的標準所要求的。", facts: () => [['scored', `${M.EXAM.q3pts} 分：內容 5 分，語言 5 分`]] },
};
