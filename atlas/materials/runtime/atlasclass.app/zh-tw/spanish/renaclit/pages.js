// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Every quotation is public domain and copied from the edition named
// beside it:
//   Lazarillo de Tormes (Burgos, 1554), Project Gutenberg #320: https://www.gutenberg.org/cache/epub/320/pg320.txt
//     (the Alcalá interpolations, in braces there, are left out)
//   Hernán Cortés, Segunda carta de relación (30 October 1520), in Cartas del famoso conquistador Hernán Cortés, pp. 142–144,
//     es.wikisource: Página:13_Cartas_del_Famoso_Conquistador_Hernán_Cortés.pdf/153–155
//   Garcilaso de la Vega, Soneto XXIII, Poesías (ed. T. Navarro Tomás, 1919), es.wikisource:
//     Página:Poesías_de_Garcilaso_de_la_Vega_(1919).pdf/161
// León-Portilla’s Visión de los vencidos (1959) is under copyright: it is described here, never quoted.
import * as M from './model.js';
import { ST, MAP_AT } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

const prose = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p>${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
// a model sentence for an essay, in Spanish as the exam's are written
const essay = t => `<p style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const LAZ = "<i>Lazarillo de Tormes</i> (anónimo, 1554)";
export const SONETO = ["En tanto que de rosa y azucena", "se muestra la color en vuestro gesto,", "y que vuestro mirar ardiente, honesto,", "enciende el corazón y lo refrena,", '',
  "y en tanto que el cabello, que en la vena", "del oro se escogió, con vuelo presto,", "por el hermoso cuello blanco, enhiesto,", "el viento mueve, esparce y desordena;", '',
  "coged de vuestra alegre primavera", "el dulce fruto, antes que el tiempo airado", "cubra de nieve la hermosa cumbre.", '',
  "Marchitará la rosa el viento helado,", "todo lo mudará la edad ligera,", "por no hacer mudanza en su costumbre."];
const SONETO_SRC = "Garcilaso de la Vega, Soneto XXIII (escrito antes de 1536; impreso en 1543)";

export const PAGES = [
  {
    kicker: "第2章", title: "El siglo XVI", sub: "流浪漢小說、征服與文藝復興十四行詩",
    body: `
<p class="lede">1492 年,天主教雙王攻下格拉納達,哥倫布抵達加勒比海。在接下來的一個世紀裡,西班牙成為橫跨大西洋兩岸的帝國中心,它的作家為此找到新的形式:第一部流浪漢小說、征服者寫給皇帝的書信,以及義大利式的十四行詩。</p>
<p>圖在地圖上描出這個世紀。Hernán Cortés 於 1519 年從古巴出航,在墨西哥灣沿岸建立維拉克魯斯,並向內陸進軍到墨西卡人的首都特諾奇提特蘭,它在 1521 年 8 月 13 日陷落。他於 1520 年 10 月 30 日寫下的 <i>Segunda carta de relación</i>,向查理五世描述了這座城市。在西班牙,Garcilaso de la Vega 與 Juan Boscán 於 1526 年採用義大利的十一音節詩行;Garcilaso 在 1536 年去世,他們的詩於 1543 年合集印行。1554 年,一本匿名的小書出了三個版本,<i>La vida de Lazarillo de Tormes</i>;宗教裁判所的禁書目錄在 1559 年將它列為禁書。</p>
<p>本單元有四篇指定閱讀。每一篇從不同的角度回答課程的大問題:誰在講故事,誰被排除在故事之外,以及時間對人做了什麼。</p>
<ul>
<li><b><i>Lazarillo de Tormes</i></b>(Prólogo;Tratados 1、2、3 y 7):一個貧窮的男孩一位主人接一位主人地講述自己的一生。主題:<i>las sociedades en contacto</i>、<i>las relaciones interpersonales</i>。</li>
<li><b>Hernán Cortés,“Segunda carta de relación”</b>:征服者以目擊者的身分描述特諾奇提特蘭。主題:<i>las sociedades en contacto</i>、<i>la construcción de la realidad</i>。</li>
<li><b>Miguel León-Portilla,<i>Visión de los vencidos</i></b>(“Los presagios, según los informantes de Sahagún”與“Se ha perdido el pueblo mexica”):由納瓦人講述的征服。</li>
<li><b>Garcilaso de la Vega,Soneto XXIII</b>(“En tanto que de rosa y azucena”):美、青春與時間。主題:<i>el tiempo y el espacio</i>、<i>el carpe diem</i>。</li>
</ul>
<p>在考試中,除了 17 世紀,本單元在 CED 中的授課時數比其他單元都多。它的文本出現在 ${M.EXAM.read} 題的閱讀部分、${M.EXAM.listen} 題的聽力部分,以及問答題中(每道簡答占總分的 ${M.EXAM.saq}%,每篇論文占 ${M.EXAM.essay}%)。</p>
`,
    cam: { target: [ST.map, 0, 3], az: 0, el: 52, dist: 120 }, lit: 'route', look: {}, scene: 'map',
    fig: "西班牙、渡海、墨西哥,1492–1577",
  },
  {
    kicker: "1.C", title: "Lazarillo:對 Vuestra Merced 講述的一生", sub: "流浪漢小說、第一人稱敘事者與 narratario",
    body: `
<p class="lede"><i>Lazarillo de Tormes</i> 是第一部 <i>novela picaresca</i>(流浪漢小說):<i>pícaro</i> 是一個靠機靈求生的貧窮男孩,他在一位位主人之間輾轉,講述自己的一生。每一個 <i>tratado</i>(章)都是一位新主人,也是一堂關於飢餓與欺騙的新課。</p>
${prose(["Suplico a vuestra M. reciba el pobre servicio de mano de quien lo hiciera más rico si su poder y deseo se conformaran. Y pues V.M. escribe se le escriba y relate el caso por muy extenso, parecióme no tomalle por el medio, sino por el principio, porque se tenga entera noticia de mi persona, y también porque consideren los que heredaron nobles estados cuán poco se les debe, pues Fortuna fue con ellos parcial, y cuánto más hicieron los que, siéndoles contraria, con fuerza y maña remando, salieron a buen puerto."], `${LAZ}, Prólogo`)}
<p>仔細讀這個框架。這本書是一封信。<i>narrador en primera persona</i>(第一人稱敘事者)是成年的 Lázaro,現在是托雷多的公告員。他寫給一位有權勢的讀者 <i>Vuestra Merced</i>(“閣下”),對方要他解釋“el caso”(這件事、這樁事件)。Vuestra Merced 就是 <i>narratario</i>(受述者):虛構之內,聽這個故事的人。所以 Lázaro 從“por el principio”開始,從他在 Tormes 河上出生講起,解釋自己是怎麼走到今天的。</p>
<p>這個框架使他成為 <i>narrador no fidedigno</i>(不可靠的敘事者)。他自己選擇要說什麼,而且有理由讓自己看起來好看。他說自己是那些在命運與之作對時,“con fuerza y maña remando, salieron a buen puerto”的人。讀者很快就會評斷他替自己抵達的是什麼樣的港口。</p>
<p>圖展示這條路:七位主人,CED 要求的四位站在前面(盲人、神父、侍從,以及第七個 tratado 中的差役與大司祭),最後是長大的 Lázaro 寫信給 Vuestra Merced。他是 <i>antihéroe</i>(反英雄):沒有高貴、沒有血統、沒有榮譽的主角,這在 1554 年本身就是對一個執迷於 <i>honra</i> 與 <i>limpieza de sangre</i> 的社會的一記諷刺。</p>
${essay("Al dirigirse a “Vuestra Merced” y prometer contar “el caso” desde el principio, el Lázaro adulto convierte su vida en una defensa, y el lector aprende a desconfiar de quien narra.")}
`,
    cam: { target: [ST.frame, 1.2, 0], az: -6, el: 22, dist: 76 }, lit: 'letter', look: {}, scene: 'frame',
    fig: "主人之路,與那封信",
  },
  {
    kicker: "1.E", title: "Tratado 1:盲人", sub: "石牛、酒罐、柱子:一場欺騙的教育",
    body: `
      <p class="lede">Lázaro’s first master is a blind beggar who teaches him to survive. The first tratado is built as three blows, and the figure plays them in order.</p>
      ${prose(["Salimos de Salamanca, y llegando a la puente, está a la entrada della un animal de piedra, que casi tiene forma de toro, y el ciego mandóme que llegase cerca del animal, y allí puesto, me dijo: “Lázaro, llega el oído a este toro, y oirás gran ruido dentro dél.”",
        "Yo simplemente llegué, creyendo ser ansí; y como sintió que tenía la cabeza par de la piedra, afirmó recio la mano y diome una gran calabazada en el diablo del toro, que más de tres días me duró el dolor de la cornada, y díjome: “Necio, aprende que el mozo del ciego un punto ha de saber más que el diablo”, y rió mucho la burla.",
        "Parecióme que en aquel instante desperté de la simpleza en que como niño dormido estaba."], `${LAZ}, Tratado 1`)}
      <p>The bull is a lesson, and Lázaro says so: he “woke” from childish innocence. The next blow is the blind man’s revenge. Lázaro drinks his wine through a straw, then through a hole in the bottom of the jar stopped with wax; the blind man finds the hole, waits, and smashes “aquel dulce y amargo jarro” into the boy’s face, breaking his teeth. Even the adjectives work twice: the jar was sweet with wine and is bitter with pain. The last blow is Lázaro’s. In Escalona he stands the blind man before a stone post, tells him to jump the stream, and watches him crack his head: “¿Cómo, y olistes la longaniza y no el poste?”</p>
      <p>Ask what the structure does (the function of a literary element). The three blows climb from a lesson received to a lesson returned: the pupil now knows “un punto más que el diablo”. The episodes are funny, as <i>burlas</i> (tricks) in folk tales are, but they show a child in a world where no one helps him and charity has no place.</p>
      ${essay("Las tres burlas del primer tratado forman una educación: la calabazada contra el toro despierta a Lázaro “de la simpleza”, y el poste de Escalona demuestra que el alumno ya supera al maestro.")}`,
    cam: { target: [ST.bull, 1.6, 0], az: -4, el: 16, dist: 50 }, lit: 'ciego', look: {}, scene: 'bull',
    fig: "三記重擊:石牛、酒罐、柱子",
  },
  {
    kicker: "2.B", title: "Tratados 2 與 3:飢餓與 honra", sub: "神父上鎖的箱子與侍從空蕩蕩的屋子",
    body: `
      <p class="lede">Each new master is worse fed than the last, and each exposes a pillar of sixteenth-century society: the Church, then the lesser nobility.</p>
      <p>The priest of Maqueda locks the offering bread in an old chest, the <i>arcaz</i>, and gives Lázaro one onion every ${M.ONION_DAYS} days. “Escapé del trueno y di en el relámpago,” Lázaro says: out of the thunder, into the lightning. Next to this priest, the blind man was “un Alejandro Magno”, and “toda la laceria del mundo estaba encerrada en éste”. The satire falls on a cleric whose charity stops at his own table.</p>
      ${prose(["¿A quién no engañara aquella buena disposición y razonable capa y sayo y quién pensara que aquel gentil hombre se pasó ayer todo el día sin comer, con aquel mendrugo de pan que su criado Lázaro trujo un día y una noche en el arca de su seno, do no se le podía pegar mucha limpieza, […]? Nadie por cierto lo sospechara. ¡Oh Señor, y cuántos de aquéstos debéis vos tener por el mundo derramados, que padecen por la negra que llaman honra lo que por vos no sufrirían!"], `${LAZ}, Tratado 3`)}
      <p>In Toledo Lázaro serves an <i>escudero</i> (squire), an impoverished nobleman with good clothes, a sword and an empty house. The squire goes ${M.SQUIRE_DAYS} days without a bite, yet stands at his door picking his teeth with a straw, “escarbando los dientes que nada entre sí tenían”, so the street will think he has eaten. The figure lowers the wall of appearances, <i>parecer</i>, to show what is behind it, <i>ser</i>: nothing. And the servant feeds the master with bread he has begged.</p>
      <p>This is the cultural perspective the exam asks about: <i>honra</i>, a person’s standing in others’ eyes, mattered more in this society than food. Lázaro calls it “la negra que llaman honra”, the wretched thing they call honor, and the irony is that he pities the squire. Of all his masters, this one he loves.</p>
      ${essay("El escudero, que se escarba “los dientes que nada entre sí tenían”, encarna una sociedad que prefiere aparentar a comer: la honra es una capa sobre una casa vacía.")}`,
    cam: { target: [ST.hunger - 0.5, 1.6, 0], az: -8, el: 18, dist: 60 }, lit: 'escudero', look: {}, scene: 'hunger',
    fig: "上鎖的箱子;空屋子上的披風",
  },
  {
    kicker: "1.F", title: "Tratado 7:好運的頂峰", sub: "el caso 與結局的反諷",
    body: `
      <p class="lede">In the last tratado Lázaro arrives. He has an <i>oficio real</i>, a royal post: town crier of Toledo, announcing wines for sale and the crimes of the condemned. The archpriest of San Salvador marries him to his own servant, and she keeps going to the archpriest’s house.</p>
      ${prose(["Esto fue el mesmo año que nuestro victorioso Emperador en esta insigne ciudad de Toledo entró y tuvo en ella cortes, y se hicieron grandes regocijos, como vuestra merced habrá oído. Pues en este tiempo estaba en mi prosperidad y en la cumbre de toda buena fortuna."], `${LAZ}, Tratado 7`)}
      <p>This is “el caso” Vuestra Merced asked about: the gossip that Lázaro’s wife is the archpriest’s mistress. Lázaro answers it with a promise to fight anyone who mentions it, and with a declaration that she is “tan buena mujer como vive dentro de las puertas de Toledo”. He has learned from the squire that appearances can be lived on, and from the blind man that the world rewards cunning.</p>
      <p>The exam asks for <i>implied meaning</i>. The two curves in the figure are a picture of the <i>ironía</i> (irony), not a measurement. Red is Lázaro’s fortune as he tells it, rising to “la cumbre de toda buena fortuna”. Blue is his honor as the reader sees it, falling to a husband who keeps the peace by not asking. The more he gains, the more he has sold. And the sentence that names his summit sets it beside the emperor’s triumph in Toledo, so the little man’s “prosperidad” is measured against the empire’s.</p>
      ${essay("La “cumbre de toda buena fortuna” es irónica: Lázaro asciende socialmente sólo al aceptar un matrimonio deshonroso, y así el autor anónimo critica una sociedad donde medrar exige callar.")}`,
    cam: { target: [ST.summit, 3, 0], az: 0, el: 6, dist: 46 }, lit: 'told', look: {}, scene: 'summit',
    fig: "他自述的命運;讀者評斷的名譽",
  },
  {
    kicker: "2.E", title: "Cortés 描述特諾奇提特蘭", sub: "narrador testigo、enumeración 與 polisíndeton",
    body: `
      <p class="lede">Hernán Cortés wrote five long letters to Charles V about the conquest of Mexico. The second, dated 30 October 1520, describes Tenochtitlan (which he spells Temixtitan) as he saw it before the war.</p>
      ${prose(["Esta gran ciudad de Temixtitan está fundada en esta laguna salada, y desde la Tierra-Firme hasta el cuerpo de la dicha ciudad, por cualquiera parte que quisieren entrar á ella, hay dos leguas. Tiene cuatro entradas, todas de calzada hecha á mano, tan ancha como dos lanzas ginetas. Es tan grande la ciudad como Sevilla y Córdoba. […] Tiene otra plaza tan grande como dos veces la ciudad de Salamanca, toda cercada de portales alrededor, donde hay cotidianamente arriba de sesenta mil ánimas comprando y vendiendo; donde hay todos los géneros de mercadurías que en todas las tierras se hallan, así de mantenimientos como de vituallas, joyas de oro y de plata, de plomo, de laton, de cobre, de estaño, de piedras, de huesos, de conchas, de caracoles y de plumas."],
        "Hernán Cortés, “Segunda carta de relación” (1520)")}
      <p>Cortés is a <i>narrador testigo</i> (eyewitness narrator): he insists that his account falls short of what “con nuestros propios ojos” he and his men saw. His <i>narratario</i> is the emperor, and every detail serves a purpose: to show Charles V a prize worth the cost.</p>
      <p>Look at the techniques the CED names. Comparison makes the unknown measurable for a Spanish reader: the city is as large as Seville and Córdoba, the market plaza ${M.CITY.salamancas} times Salamanca, with more than ${M.CITY.souls.toLocaleString('en-US')} people a day. The long list of goods (gold, silver, lead, brass, copper, tin, stones, bones, shells, snails, feathers) is an <i>enumeración</i> (enumeration): abundance in the shape of a sentence. The repeated “de… de… de…” and “y” pile the items up, close to <i>polisíndeton</i> (polysyndeton, many conjunctions). The figure lights the goods one by one as he lists them.</p>
      <p>Then read the context. Admiration and conquest sit in the same paragraph. Cortés praises the causeways and bridges and, in the very next breath, notes that if the bridges were raised his men could be starved, so he builds four brigantines. The marvel he describes is a city he means to take.</p>
      ${essay("La enumeración de mercancías y las comparaciones con Sevilla y Salamanca traducen Tenochtitlan al mundo del emperador: Cortés admira la ciudad mientras justifica su conquista.")}`,
    cam: { target: [ST.lake + 1, 0.5, 1], az: -10, el: 44, dist: 62 }, lit: 'market', look: {}, scene: 'lake',
    fig: "鹹水湖中的 Temixtitan",
  },
  {
    kicker: "1.D", title: "Visión de los vencidos", sub: "被征服者講述的征服",
    body: `
      <p class="lede">In 1959 the Mexican historian Miguel León-Portilla published <i>Visión de los vencidos</i>, an anthology of Nahua accounts of the conquest, in Spanish translations (many by Ángel María Garibay). Its sources include the testimony Bernardino de Sahagún gathered from Nahua elders, written in Nahuatl in Book XII of the Florentine Codex (completed about 1577). The book is under copyright, so this page describes it in its own words.</p>
      <p><b>“Los presagios, según los informantes de Sahagún.”</b> Ten years before the Spaniards came, the informants say, eight omens appeared in Tenochtitlan. The figure lights them one by one around the temple: ${M.OMENS.map((o, i) => `(${i + 1}) ${o}`).join('; ')}. No one can read the signs: the bird and the two-headed people are brought to Moctezuma, and they vanish before they can be explained.</p>
      <p>Notice the techniques the CED lists for this text. The omens form a <i>paralelismo</i> (parallelism), each told on the same pattern (“Primer presagio funesto…”), and the repetition builds dread. The signs are <i>símbolos</i> and <i>imágenes</i> whose meaning is <i>ambigua</i> until the end: the reader, who knows what is coming, understands them as the people of the city could not. The narration comes after the fact, so prophecy is also memory.</p>
      <p><b>“Se ha perdido el pueblo mexica.”</b> The second required section turns from omens to aftermath. It gathers Nahua accounts of the siege of 1521 and the <i>icnocuícatl</i>, songs of sorrow composed after the city fell: the dead in the streets and canals, the broken houses, the people driven out and searched for gold. It is an <i>elegía</i> (elegy), a lament for a whole people, in a mournful <i>tono</i> with direct address (<i>apóstrofe</i>) to the lost city and to the listener.</p>
      <p>Set it beside Cortés (perspective). The same city is a marvel and a prize in one account, a home and a grave in the other. The exam often pairs them: who is speaking, to whom, and why, decides what each text sees.</p>
      ${essay("Mientras Cortés escribe para ganar el favor del emperador, los informantes de Sahagún recuerdan la conquista como un final anunciado: los presagios dan forma de destino a la derrota.")}`,
    cam: { target: [ST.omens, 1.4, 0], az: -14, el: 30, dist: 48 }, lit: 'omens', look: {}, scene: 'omens',
    fig: "神廟周圍的八個徵兆;城市陷落",
  },
  {
    kicker: "1.C", title: "加西拉索，Soneto XXIII", sub: "十四個 endecasílabo 中的 carpe diem",
    body: `
<p class="lede">Garcilaso de la Vega 是查理五世的軍人與廷臣,他把義大利十四行詩帶進了西班牙語。Soneto XXIII 是一首 <i>carpe diem</i> 詩:趁時間奪走青春之前,享受你的青春。</p>
${poem(SONETO, SONETO_SRC)}
${listen([['A', SONETO.filter(Boolean).join('\n')]], { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}
<p><b>形式。</b><i>soneto</i> 有 ${M.SONNET.lines} 行,分為兩個 <i>cuartetos</i>(四行詩節)和兩個 <i>tercetos</i>(三行詩節),每一行都是 <i>endecasílabo</i>,十一個音節。像圖一樣數第 1 行:en-tan-to-que-de-<b>ro</b>-sa y a-zu-<b>ce</b>-na。“sa y” 因 <i>sinalefa</i>(元音連讀,跨詞的兩個元音讀成一個)而是一個音節,重音落在第 ${M.STRESS[0]} 和第 ${M.STRESS[1]} 個音節。<i>rima consonante</i>(完全韻)的排列是 ABBA ABBA CDE DCE:<i>azucena, refrena, vena, desordena</i>;<i>gesto, honesto, presto, enhiesto</i>。</p>
<p><b>論述。</b>兩個四行詩節是一個長長的“en tanto que”子句,即 <i>anáfora</i>(首語重複):當你的臉上顯出玫瑰與百合,當風吹亂你的金髮…… 直到第 9 行才出現主要動詞,是一個命令式:“coged de vuestra alegre primavera / el dulce fruto”。三行詩節接著轉向時間將要做的事:“el tiempo airado”將以“de nieve la hermosa cumbre”覆蓋(頭上的白髮),而“Marchitará la rosa el viento helado”。</p>
<p><b>意象。</b>文藝復興美的理想所具有的 <i>cromatismo</i>(色彩的遊戲):玫瑰與百合(紅頰、白膚)、金髮、白頸,被冬天的白雪毀去。<i>metáforas</i> 把一生化為一年:春天、果實、雪。最後一行以悖論收尾:年齡改變一切,“por no hacer mudanza en su costumbre”,所以唯一永不改變的就是改變。請注意“el cabello, que en la vena / del oro se escogió”中的 <i>hipérbaton</i>(倒裝語序):從金礦脈中挑選出來的頭髮。</p>
${essay("Garcilaso suspende la oración principal durante ocho versos de “en tanto que”, y así el lector vive la belleza como un presente que el imperativo “coged” y el futuro “marchitará” ya amenazan.")}
`,
    cam: { target: [ST.sonnet + 0.6, 2.8, 0], az: 0, el: 8, dist: 48 }, lit: 'rhymes', look: {}, scene: 'sonnet',
    fig: "十四行、五個韻、一朵玫瑰",
  },
  {
    kicker: "4.B", title: "文本與藝術:文藝復興的理想", sub: "Garcilaso 與 Botticelli 的維納斯並置,如第二題簡答所問",
    body: `
      <p class="lede">The exam’s second free-response question, the <b>Text and Art Comparison</b> (${M.EXAM.saq}% of the score, about 15 minutes), sets an excerpt from a required work beside a painting, photograph, sculpture or drawing. You compare how both present a theme, then relate the theme to the text’s period, movement, genre or technique.</p>
      <p>The CED pairs Soneto XXIII with Sandro Botticelli’s <i>El nacimiento de Venus</i> (${M.VENUS.year}, ${M.VENUS.medium}, ${M.VENUS.where}). In the painting Venus, born from the sea, stands on a shell; on the left the west wind, Zephyr, blows her ashore while roses fall through the air; on the right a figure of the Season waits with a cloak. Her long golden hair streams in the wind.</p>
      <p>The figure ties the shared features with arcs:</p>
      <ul>${M.SHARED.map(s => `<li>“${s.text}” · ${s.art}</li>`).join('')}</ul>
      <p>Both works build the same Renaissance ideal of beauty from the same parts: pale skin and roses, gold hair moved by wind, youth as spring. That shared ideal is the period connection the task wants (situating a text in its literary and artistic heritage): Italian humanism, Petrarch’s portraits of Laura, and classical myth, which Garcilaso brought to Spain with the sonnet itself. The difference is the comparison: the painting holds beauty still at its birth, while the sonnet sets it inside time and announces its end. A strong answer says both.</p>
      <p>How the short answer is scored (2025 scoring guidelines): content and language each from 1 to 3, for 6 points. A 3 in content compares the theme in both works with relevant evidence from each and relates it clearly to the period, movement, genre or technique. Write it in Spanish, in one well-organized paragraph.</p>
      ${essay("Tanto Botticelli como Garcilaso construyen el ideal renacentista de la belleza con los mismos elementos: la piel de “rosa y azucena”, el cabello dorado movido por el viento y la primavera; pero el cuadro detiene la belleza en su nacimiento, mientras el soneto la entrega al “tiempo airado”.")}`,
    cam: { target: [ST.venus, 2.6, 0], az: 0, el: 8, dist: 52 }, lit: 'painting', look: {}, scene: 'venus',
    fig: "維納斯與十四行詩,逐項對照",
  },
];

const mapNow = s => { const y = M.mapU(M.U(s, 'map')).year; return M.EVENTS.filter(e => e.y <= y).at(-1); };
export const PLATES = {
  spain: { text: "查理五世治下的西班牙(1516 年起為國王,1519 年起為皇帝):派出船隻並閱讀書信的王權。", facts: () => [["格拉納達被攻下", '1492'], ["查理五世", "1516 年為國王;1519 年為皇帝"]] },
  mexico: { text: "墨西卡帝國及其鄰近地區的土地,於 1519 年至 1521 年間被征服,並命名為新西班牙。", facts: () => [['capital', "特諾奇提特蘭"], ['fell', "1521 年 8 月 13 日"]] },
  route: { text: "從塞維亞到加勒比海;1519 年從古巴到維拉克魯斯;再向內陸到特諾奇提特蘭。", facts: s => [['drawn', `${Math.round(100 * M.mapU(M.U(s, 'map')).sail)}%`]] },
  places: { text: "本章的地點:Lázaro 的薩拉曼卡與托雷多;Cortés 的維拉克魯斯與特諾奇提特蘭。", facts: () => M.PLACES.map(p => [p.name, `北緯 ${Math.abs(p.lat)}°`]) },
  century: { text: "本世紀的年代,從格拉納達到 Sahagún 的第十二卷。", facts: s => { const e = mapNow(s); return [['now', e ? `${e.y}: ${e.what}` : '1490']]; } },
  road: { text: "七個 tratado,七位主人:流浪漢小說的形態,把一生講成一連串的服侍。", facts: () => M.MASTERS.map(m => [`Tratado ${m.t}`, m.who]) },
  masters: { text: "除了序言,CED 還要求 tratados 1、2、3 與 7。", facts: () => M.REQUIRED.map(t => [`Tratado ${t}`, M.MASTERS[t - 1].who]) },
  lazaro: { text: "Lázaro,生於 Tormes 河;男孩 8 歲時,父親被捕。", facts: s => [["現在跟隨", M.MASTERS[Math.min(Math.floor(M.frameU(M.U(s, 'frame')).walk), 6)].who]] },
  letter: { text: "序言的最後一段:他寫作,是因為 Vuestra Merced 問起“el caso”。", facts: () => [['narrador', "en primera persona;no fidedigno"], ['narratario', "Vuestra Merced"]] },
  vm: { text: "Vuestra Merced,narratario:一位有地位的讀者,也許是大司祭的朋友,整部書都是寫給他的。", facts: () => [["問起", "“el caso”"]] },
  bull: { text: "薩拉曼卡橋上的石牛:盲人的第一課,“un punto más que el diablo”。", facts: () => [["第 1 擊", "el ciego → Lázaro"]] },
  jar: { text: "酒罐:先是吸管,再是用蠟封住的洞;然後“aquel dulce y amargo jarro”打斷了男孩的牙。", facts: () => [["第 2 擊", "el ciego → Lázaro"]] },
  post: { text: "Escalona 的柱子:Lázaro 讓盲人跳過水溝,撞上石柱,然後他跑掉了。", facts: () => [["第 3 擊", "Lázaro → el ciego"]] },
  ciego: { text: "盲眼乞丐:殘忍、狡猾,而且 Lázaro 承認,是教會他生活的人。", facts: s => { const b = M.BLOWS[M.bullU(M.U(s, 'bull')).step]; return [['now', `${b.who} → ${b.to}`]]; } },
  lazaro1: { text: "男孩時的 Lázaro,從天真中醒來:“me cumple avivar el ojo y avisar, pues solo soy”。", facts: () => [['learns', 'deceit']] },
  arcaz: { text: "Arcaz,Maqueda 的神父把奉獻的麵包鎖在裡面;Lázaro 用補鍋匠給的鑰匙打開它。", facts: () => [["他的配給", `每 ${M.ONION_DAYS} 天一顆洋蔥`]] },
  clerigo: { text: "Maqueda 的神父:“toda la laceria del mundo estaba encerrada en éste”。", facts: () => [["諷刺", "神職人員的貪婪"]] },
  escudero: { text: "侍從:好衣服、一把劍,卻沒有東西可吃;僕人乞討來養活主人。", facts: () => [["天沒有食物", `${M.SQUIRE_DAYS}`], ["靠……生活", "“la negra que llaman honra”"]] },
  told: { text: "Lázaro 自述的命運,升到“la cumbre de toda buena fortuna”(是圖像,不是測量)。", facts: () => [["在最高點", "pregonero de Toledo"]] },
  judged: { text: "讀者評斷的他的名譽,隨著登頂的代價增加而下降。", facts: () => [["el caso", "他的妻子與大司祭"]] },
  lake: { text: "城市所在的鹹水湖(Texcoco);南邊有一座淡水湖與它相連。", facts: () => [["到岸邊", `${M.CITY.leagues} leagues`]] },
  city: { text: "Cortés 筆下的 Temixtitan:“tan grande… como Sevilla y Córdoba”,街道一半是陸地、一半是水。", facts: () => [["與……比較", "Sevilla y Córdoba"]] },
  templo: { text: "城市中心的大神廟(Templo Mayor)。", facts: () => [['gods', "惠齊洛波奇特利與特拉洛克"]] },
  causeways: { text: "“Cuatro entradas, todas de calzada hecha á mano, tan ancha como dos lanzas ginetas.”", facts: () => [['entries', `${M.CITY.entries}`]] },
  market: { text: "大市集廣場,一般認為是特拉特洛爾科;Cortés 以一長串 enumeración 列出那裡的貨物。", facts: s => [['size', `${M.CITY.salamancas} × 薩拉曼卡`], ["人次每天", `> ${M.CITY.souls.toLocaleString('en-US')}`], ["至此已列出", `${Math.min(Math.floor(M.lakeU(M.U(s, 'lake')).goods), M.GOODS.length)} of ${M.GOODS.length}`]] },
  salamanca: { text: "兩個薩拉曼卡:Cortés 給西班牙讀者衡量廣場的尺度。", facts: () => [['why', "把未知變得熟悉"]] },
  canoes: { text: "湖上與運河中的獨木舟:“por la cual andan en sus canoas”。", facts: () => [['streets', "一半陸地,一半水"]] },
  cortes: { text: "Cortés,narrador testigo,寫給他的 narratario,查理五世。", facts: () => [['letter', "第二封,1520 年 10 月 30 日"]] },
  temple: { text: "納瓦報導人記憶中的特諾奇提特蘭,以及它在 1521 年的陷落。", facts: s => [['now', M.omensU(M.U(s, 'omens')).fall > 0.5 ? 'fallen' : 'standing']] },
  omens: { text: "第十二卷第 1 章的八個徵兆,依 Visión de los vencidos 的呈現(用描述,不引用)。", facts: s => { const k = Math.min(Math.floor(M.omensU(M.U(s, 'omens')).lit + 0.5), 8); return [['seen', `第 ${k} 個,共 8 個`], ['latest', k ? M.OMENS[k - 1] : '…']]; } },
  sonnet: { text: "Soneto XXIII 排成十四條長條:兩個 cuartetos,兩個 tercetos。紅色是 A 韻,藍色是 B 韻。", facts: () => [['lines', `${M.SONNET.lines}`], ['meter', 'endecasílabo']] },
  rhymes: { text: "以弧線連起逐行的韻:ABBA ABBA CDE DCE,全程是完全韻。", facts: () => [['A', '-ena'], ['B', '-esto'], ["C D E", "-era, -ado, -umbre"]] },
  line1: { text: "數出第 1 行:十一個音節,“sa y”以 sinalefa 相連,重音在第 6 和第 10 個。", facts: s => [['counted', `${Math.min(Math.round(M.sonnetU(M.U(s, 'sonnet')).count), M.SONNET.syl)} of ${M.SONNET.syl}`]] },
  rose: { text: "冷風將使它凋萎的玫瑰,以及將覆蓋“la hermosa cumbre”的雪。", facts: () => [['metaphor', "青春如春天;老年如冬天"]] },
  painting: { text: `Botticelli,El nacimiento de Venus(${M.VENUS.year}),描述:貝殼上的維納斯、Zephyr 的風、落下的玫瑰。`, facts: () => [['where', M.VENUS.where]] },
  zephyr: { text: "西風 Zephyr,與他撒落的玫瑰:十四行詩共有的風與花。", facts: () => [["在十四行詩中", "“el viento mueve, esparce y desordena”"]] },
  sonnet2: { text: "再看一次 Soneto XXIII,三處共有的詩行以紅色標出。", facts: () => M.SHARED.map(s => [s.text, s.art]) },
};
