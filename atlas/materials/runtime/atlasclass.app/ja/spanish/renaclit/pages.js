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
import { listen } from '/ja/js/speech.js';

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
    kicker: "第2章", title: "El siglo XVI", sub: "ピカレスク、征服、そしてルネサンスのソネット",
    body: `
      <p class="lede">1492年、カトリック両王がグラナダを奪い、コロンブスがカリブ海に到達しました。続く1世紀のあいだに、スペインは大西洋の両岸にまたがる帝国の中心となり、その作家たちは新しい形式を見つけました。最初のピカレスク小説、征服者から皇帝への書簡、そしてイタリア風のソネットです。</p>
      <p>図は、この世紀を地図の上にたどります。エルナン・コルテスは1519年にキューバから出航し、メキシコ湾岸にベラクルスを建て、内陸のメシーカ（アステカ）の首都テノチティトランへ進軍しました。都は1521年8月13日に陥落します。1520年10月30日付の <i>Segunda carta de relación</i> は、この都市をカール5世に報告しています。スペインでは、ガルシラソ・デ・ラ・ベガとフアン・ボスカンが1526年にイタリア風の11音節の詩行を取り入れました。ガルシラソは1536年に死去し、二人の詩は1543年にまとめて印刷されました。1554年、作者不詳の小さな本 <i>La vida de Lazarillo de Tormes</i> が3つの版で出ましたが、1559年に異端審問所の禁書目録に載せられました。</p>
      <p>この単元には4つの必読作品があります。どれも、コースの大きな問いに別の側から答えています。誰が物語を語るのか、誰がそこから取り残されるのか、そして時間は人間に何をするのか、という問いです。</p>
      <ul>
        <li><b><i>Lazarillo de Tormes</i></b>（Prólogo、Tratados 1、2、3、7）：貧しい少年が、主人から主人へと自分の生涯を語ります。主題：<i>las sociedades en contacto</i>、<i>las relaciones interpersonales</i>。</li>
        <li><b>エルナン・コルテス「Segunda carta de relación」</b>：征服者が、目撃者としてテノチティトランを描きます。主題：<i>las sociedades en contacto</i>、<i>la construcción de la realidad</i>。</li>
        <li><b>ミゲル・レオン＝ポルティージャ『<i>Visión de los vencidos</i>』</b>（「Los presagios, según los informantes de Sahagún」と「Se ha perdido el pueblo mexica」）：ナワの人々が語る征服。</li>
        <li><b>ガルシラソ・デ・ラ・ベガ「Soneto XXIII」</b>（「En tanto que de rosa y azucena」）：美、若さ、時間。主題：<i>el tiempo y el espacio</i>、<i>el carpe diem</i>。</li>
      </ul>
      <p>試験では、CEDで授業時間がこの単元より多いのは17世紀だけです。この単元のテキストは、${M.EXAM.read}問の読解セクション、${M.EXAM.listen}問のリスニングセクション、そして記述問題（短答は各${M.EXAM.saq}%、小論文は各${M.EXAM.essay}%）に出ます。</p>`,
    cam: { target: [ST.map, 0, 3], az: 0, el: 52, dist: 120 }, lit: 'route', look: {}, scene: 'map',
    fig: "スペイン、大西洋横断、メキシコ、1492～1577年",
  },
  {
    kicker: "1.C", title: "Lazarillo：Vuestra Merced に語られた一生", sub: "ピカレスク、一人称の語り手、narratario",
    body: `
      <p class="lede"><i>Lazarillo de Tormes</i> は最初の <i>novela picaresca</i>（ピカレスク小説）です。機転で生き抜く貧しい少年、<i>pícaro</i> が、主人から主人へと渡り歩きながら自分の生涯を語ります。それぞれの <i>tratado</i>（章）は、新しい主人と、飢えと欺きについての新しい教訓です。</p>
      ${prose(["Suplico a vuestra M. reciba el pobre servicio de mano de quien lo hiciera más rico si su poder y deseo se conformaran. Y pues V.M. escribe se le escriba y relate el caso por muy extenso, parecióme no tomalle por el medio, sino por el principio, porque se tenga entera noticia de mi persona, y también porque consideren los que heredaron nobles estados cuán poco se les debe, pues Fortuna fue con ellos parcial, y cuánto más hicieron los que, siéndoles contraria, con fuerza y maña remando, salieron a buen puerto."], `${LAZ}, Prólogo`)}
      <p>枠組みをよく読みましょう。この本は一通の手紙です。<i>narrador en primera persona</i>（一人称の語り手）は成長したラサロで、いまはトレドの触れ役です。彼は、「el caso」（事件、一件）を説明するよう求めた有力な読み手、<i>Vuestra Merced</i>（「閣下」）に宛てて書いています。Vuestra Merced は <i>narratario</i>（受け手）、つまり物語が語りかけられる虚構の中の人物です。だからラサロは、今の身の上に至った経緯を説明するために、トルメス川での誕生という「por el principio」から始めます。</p>
      <p>この枠組みのせいで、彼は <i>narrador no fidedigno</i>（信頼できない語り手）になります。何を語るかは彼が選び、よく見られたい理由もあります。彼は自分を、運命に逆らいながらも「con fuerza y maña remando, salieron a buen puerto」した者たちの一人だと言います。彼が自分のために着いた港がどんなものかは、やがて読者が判断することになります。</p>
      <p>図は道のりを示します。7人の主人のうち、CEDが必読とする4人（盲人、司祭、従士、そして第7の tratado の警吏と大司祭）が前に出て、最後に成長したラサロが Vuestra Merced に宛てて書いています。彼は <i>antihéroe</i>（アンチヒーロー）です。気高さも血筋も名誉もない主人公は、<i>honra</i> と <i>limpieza de sangre</i> に取りつかれた社会への、1554年当時としては一撃でした。</p>
      ${essay("Al dirigirse a “Vuestra Merced” y prometer contar “el caso” desde el principio, el Lázaro adulto convierte su vida en una defensa, y el lector aprende a desconfiar de quien narra.")}`,
    cam: { target: [ST.frame, 1.2, 0], az: -6, el: 22, dist: 76 }, lit: 'letter', look: {}, scene: 'frame',
    fig: "主人たちの道と、手紙",
  },
  {
    kicker: "1.E", title: "Tratado 1：盲人", sub: "石の雄牛、ワインの壺、杭：欺きの教育",
    body: `
      <p class="lede">Lázaro’s first master is a blind beggar who teaches him to survive. The first tratado is built as three blows, and the figure plays them in order.</p>
      ${prose(["Salimos de Salamanca, y llegando a la puente, está a la entrada della un animal de piedra, que casi tiene forma de toro, y el ciego mandóme que llegase cerca del animal, y allí puesto, me dijo: “Lázaro, llega el oído a este toro, y oirás gran ruido dentro dél.”",
        "Yo simplemente llegué, creyendo ser ansí; y como sintió que tenía la cabeza par de la piedra, afirmó recio la mano y diome una gran calabazada en el diablo del toro, que más de tres días me duró el dolor de la cornada, y díjome: “Necio, aprende que el mozo del ciego un punto ha de saber más que el diablo”, y rió mucho la burla.",
        "Parecióme que en aquel instante desperté de la simpleza en que como niño dormido estaba."], `${LAZ}, Tratado 1`)}
      <p>The bull is a lesson, and Lázaro says so: he “woke” from childish innocence. The next blow is the blind man’s revenge. Lázaro drinks his wine through a straw, then through a hole in the bottom of the jar stopped with wax; the blind man finds the hole, waits, and smashes “aquel dulce y amargo jarro” into the boy’s face, breaking his teeth. Even the adjectives work twice: the jar was sweet with wine and is bitter with pain. The last blow is Lázaro’s. In Escalona he stands the blind man before a stone post, tells him to jump the stream, and watches him crack his head: “¿Cómo, y olistes la longaniza y no el poste?”</p>
      <p>Ask what the structure does (the function of a literary element). The three blows climb from a lesson received to a lesson returned: the pupil now knows “un punto más que el diablo”. The episodes are funny, as <i>burlas</i> (tricks) in folk tales are, but they show a child in a world where no one helps him and charity has no place.</p>
      ${essay("Las tres burlas del primer tratado forman una educación: la calabazada contra el toro despierta a Lázaro “de la simpleza”, y el poste de Escalona demuestra que el alumno ya supera al maestro.")}`,
    cam: { target: [ST.bull, 1.6, 0], az: -4, el: 16, dist: 50 }, lit: 'ciego', look: {}, scene: 'bull',
    fig: "三つの打撃：雄牛、壺、杭",
  },
  {
    kicker: "2.B", title: "Tratados 2 と 3：飢えと honra", sub: "司祭の鍵のかかった櫃と、従士の空っぽの家",
    body: `
      <p class="lede">Each new master is worse fed than the last, and each exposes a pillar of sixteenth-century society: the Church, then the lesser nobility.</p>
      <p>The priest of Maqueda locks the offering bread in an old chest, the <i>arcaz</i>, and gives Lázaro one onion every ${M.ONION_DAYS} days. “Escapé del trueno y di en el relámpago,” Lázaro says: out of the thunder, into the lightning. Next to this priest, the blind man was “un Alejandro Magno”, and “toda la laceria del mundo estaba encerrada en éste”. The satire falls on a cleric whose charity stops at his own table.</p>
      ${prose(["¿A quién no engañara aquella buena disposición y razonable capa y sayo y quién pensara que aquel gentil hombre se pasó ayer todo el día sin comer, con aquel mendrugo de pan que su criado Lázaro trujo un día y una noche en el arca de su seno, do no se le podía pegar mucha limpieza, […]? Nadie por cierto lo sospechara. ¡Oh Señor, y cuántos de aquéstos debéis vos tener por el mundo derramados, que padecen por la negra que llaman honra lo que por vos no sufrirían!"], `${LAZ}, Tratado 3`)}
      <p>In Toledo Lázaro serves an <i>escudero</i> (squire), an impoverished nobleman with good clothes, a sword and an empty house. The squire goes ${M.SQUIRE_DAYS} days without a bite, yet stands at his door picking his teeth with a straw, “escarbando los dientes que nada entre sí tenían”, so the street will think he has eaten. The figure lowers the wall of appearances, <i>parecer</i>, to show what is behind it, <i>ser</i>: nothing. And the servant feeds the master with bread he has begged.</p>
      <p>This is the cultural perspective the exam asks about: <i>honra</i>, a person’s standing in others’ eyes, mattered more in this society than food. Lázaro calls it “la negra que llaman honra”, the wretched thing they call honor, and the irony is that he pities the squire. Of all his masters, this one he loves.</p>
      ${essay("El escudero, que se escarba “los dientes que nada entre sí tenían”, encarna una sociedad que prefiere aparentar a comer: la honra es una capa sobre una casa vacía.")}`,
    cam: { target: [ST.hunger - 0.5, 1.6, 0], az: -8, el: 18, dist: 60 }, lit: 'escudero', look: {}, scene: 'hunger',
    fig: "鍵のかかった櫃、空っぽの家にかぶせたマント",
  },
  {
    kicker: "1.F", title: "Tratado 7：幸運の頂点", sub: "caso と、結末の皮肉",
    body: `
      <p class="lede">In the last tratado Lázaro arrives. He has an <i>oficio real</i>, a royal post: town crier of Toledo, announcing wines for sale and the crimes of the condemned. The archpriest of San Salvador marries him to his own servant, and she keeps going to the archpriest’s house.</p>
      ${prose(["Esto fue el mesmo año que nuestro victorioso Emperador en esta insigne ciudad de Toledo entró y tuvo en ella cortes, y se hicieron grandes regocijos, como vuestra merced habrá oído. Pues en este tiempo estaba en mi prosperidad y en la cumbre de toda buena fortuna."], `${LAZ}, Tratado 7`)}
      <p>This is “el caso” Vuestra Merced asked about: the gossip that Lázaro’s wife is the archpriest’s mistress. Lázaro answers it with a promise to fight anyone who mentions it, and with a declaration that she is “tan buena mujer como vive dentro de las puertas de Toledo”. He has learned from the squire that appearances can be lived on, and from the blind man that the world rewards cunning.</p>
      <p>The exam asks for <i>implied meaning</i>. The two curves in the figure are a picture of the <i>ironía</i> (irony), not a measurement. Red is Lázaro’s fortune as he tells it, rising to “la cumbre de toda buena fortuna”. Blue is his honor as the reader sees it, falling to a husband who keeps the peace by not asking. The more he gains, the more he has sold. And the sentence that names his summit sets it beside the emperor’s triumph in Toledo, so the little man’s “prosperidad” is measured against the empire’s.</p>
      ${essay("La “cumbre de toda buena fortuna” es irónica: Lázaro asciende socialmente sólo al aceptar un matrimonio deshonroso, y así el autor anónimo critica una sociedad donde medrar exige callar.")}`,
    cam: { target: [ST.summit, 3, 0], az: 0, el: 6, dist: 46 }, lit: 'told', look: {}, scene: 'summit',
    fig: "語られる幸運、判断される名誉",
  },
  {
    kicker: "2.E", title: "コルテスがテノチティトランを描く", sub: "narrador testigo、enumeración、polisíndeton",
    body: `
      <p class="lede">Hernán Cortés wrote five long letters to Charles V about the conquest of Mexico. The second, dated 30 October 1520, describes Tenochtitlan (which he spells Temixtitan) as he saw it before the war.</p>
      ${prose(["Esta gran ciudad de Temixtitan está fundada en esta laguna salada, y desde la Tierra-Firme hasta el cuerpo de la dicha ciudad, por cualquiera parte que quisieren entrar á ella, hay dos leguas. Tiene cuatro entradas, todas de calzada hecha á mano, tan ancha como dos lanzas ginetas. Es tan grande la ciudad como Sevilla y Córdoba. […] Tiene otra plaza tan grande como dos veces la ciudad de Salamanca, toda cercada de portales alrededor, donde hay cotidianamente arriba de sesenta mil ánimas comprando y vendiendo; donde hay todos los géneros de mercadurías que en todas las tierras se hallan, así de mantenimientos como de vituallas, joyas de oro y de plata, de plomo, de laton, de cobre, de estaño, de piedras, de huesos, de conchas, de caracoles y de plumas."],
        "Hernán Cortés, “Segunda carta de relación” (1520)")}
      <p>Cortés is a <i>narrador testigo</i> (eyewitness narrator): he insists that his account falls short of what “con nuestros propios ojos” he and his men saw. His <i>narratario</i> is the emperor, and every detail serves a purpose: to show Charles V a prize worth the cost.</p>
      <p>Look at the techniques the CED names. Comparison makes the unknown measurable for a Spanish reader: the city is as large as Seville and Córdoba, the market plaza ${M.CITY.salamancas} times Salamanca, with more than ${M.CITY.souls.toLocaleString('en-US')} people a day. The long list of goods (gold, silver, lead, brass, copper, tin, stones, bones, shells, snails, feathers) is an <i>enumeración</i> (enumeration): abundance in the shape of a sentence. The repeated “de… de… de…” and “y” pile the items up, close to <i>polisíndeton</i> (polysyndeton, many conjunctions). The figure lights the goods one by one as he lists them.</p>
      <p>Then read the context. Admiration and conquest sit in the same paragraph. Cortés praises the causeways and bridges and, in the very next breath, notes that if the bridges were raised his men could be starved, so he builds four brigantines. The marvel he describes is a city he means to take.</p>
      ${essay("La enumeración de mercancías y las comparaciones con Sevilla y Salamanca traducen Tenochtitlan al mundo del emperador: Cortés admira la ciudad mientras justifica su conquista.")}`,
    cam: { target: [ST.lake + 1, 0.5, 1], az: -10, el: 44, dist: 62 }, lit: 'market', look: {}, scene: 'lake',
    fig: "塩湖の中の Temixtitan",
  },
  {
    kicker: "1.D", title: "Visión de los vencidos", sub: "征服された側が語る征服",
    body: `
      <p class="lede">In 1959 the Mexican historian Miguel León-Portilla published <i>Visión de los vencidos</i>, an anthology of Nahua accounts of the conquest, in Spanish translations (many by Ángel María Garibay). Its sources include the testimony Bernardino de Sahagún gathered from Nahua elders, written in Nahuatl in Book XII of the Florentine Codex (completed about 1577). The book is under copyright, so this page describes it in its own words.</p>
      <p><b>“Los presagios, según los informantes de Sahagún.”</b> Ten years before the Spaniards came, the informants say, eight omens appeared in Tenochtitlan. The figure lights them one by one around the temple: ${M.OMENS.map((o, i) => `(${i + 1}) ${o}`).join('; ')}. No one can read the signs: the bird and the two-headed people are brought to Moctezuma, and they vanish before they can be explained.</p>
      <p>Notice the techniques the CED lists for this text. The omens form a <i>paralelismo</i> (parallelism), each told on the same pattern (“Primer presagio funesto…”), and the repetition builds dread. The signs are <i>símbolos</i> and <i>imágenes</i> whose meaning is <i>ambigua</i> until the end: the reader, who knows what is coming, understands them as the people of the city could not. The narration comes after the fact, so prophecy is also memory.</p>
      <p><b>“Se ha perdido el pueblo mexica.”</b> The second required section turns from omens to aftermath. It gathers Nahua accounts of the siege of 1521 and the <i>icnocuícatl</i>, songs of sorrow composed after the city fell: the dead in the streets and canals, the broken houses, the people driven out and searched for gold. It is an <i>elegía</i> (elegy), a lament for a whole people, in a mournful <i>tono</i> with direct address (<i>apóstrofe</i>) to the lost city and to the listener.</p>
      <p>Set it beside Cortés (perspective). The same city is a marvel and a prize in one account, a home and a grave in the other. The exam often pairs them: who is speaking, to whom, and why, decides what each text sees.</p>
      ${essay("Mientras Cortés escribe para ganar el favor del emperador, los informantes de Sahagún recuerdan la conquista como un final anunciado: los presagios dan forma de destino a la derrota.")}`,
    cam: { target: [ST.omens, 1.4, 0], az: -14, el: 30, dist: 48 }, lit: 'omens', look: {}, scene: 'omens',
    fig: "神殿を囲む8つの前兆、そして都の陥落",
  },
  {
    kicker: "1.C", title: "ガルシラソ、ソネット XXIII", sub: "14の endecasílabo に込められた carpe diem",
    body: `
      <p class="lede">カール5世の軍人で廷臣だったガルシラソ・デ・ラ・ベガは、イタリア風ソネットをスペイン語に持ち込みました。Soneto XXIII は <i>carpe diem</i> の詩です。時間に奪われる前に、若さを楽しめ、というものです。</p>
      ${poem(SONETO, SONETO_SRC)}
      ${listen([['A', SONETO.filter(Boolean).join('\n')]], { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p><b>形式。</b><i>soneto</i> は${M.SONNET.lines}行で、2つの <i>cuarteto</i>（4行連）と2つの <i>terceto</i>（3行連）からなり、各行は <i>endecasílabo</i>、つまり11音節です。図と同じように1行目を数えましょう。en-tan-to-que-de-<b>ro</b>-sa y a-zu-<b>ce</b>-na。「sa y」は <i>sinalefa</i>（母音融合、語をまたぐ二つの母音を1音節に読む）で1音節になり、アクセントは${M.STRESS[0]}番目と${M.STRESS[1]}番目の音節に来ます。<i>rima consonante</i>（完全韻）は ABBA ABBA CDE DCE と進みます。<i>azucena, refrena, vena, desordena</i>、<i>gesto, honesto, presto, enhiesto</i>。</p>
      <p><b>議論。</b>二つの4行連は、一つの長い「en tanto que」節で、<i>anáfora</i>（首句反復）です。あなたの顔にバラとユリが見えるあいだ、風があなたの金の髪を揺らすあいだ…。主動詞が来るのは9行目になってからで、命令形です。「coged de vuestra alegre primavera / el dulce fruto」。3行連はそこで、時間が何をするかに転じます。「el tiempo airado」が「de nieve la hermosa cumbre」（頭の白髪）を覆い、「Marchitará la rosa el viento helado」。</p>
      <p><b>イメージ。</b>ルネサンスの美の理想の <i>cromatismo</i>（色彩の戯れ）、すなわちバラとユリ（赤い頬、白い肌）、金の髪、白い首は、冬の白い雪に打ち消されます。<i>metáforas</i> は一生を1年にたとえます。春、果実、雪。最後の行は逆説で閉じます。老いはすべてを変えます、「por no hacer mudanza en su costumbre」。つまり、決して変わらない唯一のものは変化です。「el cabello, que en la vena / del oro se escogió」の <i>hipérbaton</i>（倒置）にも注目しましょう。金の鉱脈から選び出された髪です。</p>
      ${essay("Garcilaso suspende la oración principal durante ocho versos de “en tanto que”, y así el lector vive la belleza como un presente que el imperativo “coged” y el futuro “marchitará” ya amenazan.")}`,
    cam: { target: [ST.sonnet + 0.6, 2.8, 0], az: 0, el: 8, dist: 48 }, lit: 'rhymes', look: {}, scene: 'sonnet',
    fig: "14行、5つの韻、1輪のバラ",
  },
  {
    kicker: "4.B", title: "テキストと芸術：ルネサンスの理想", sub: "ガルシラソとボッティチェリのヴィーナス、第2の短答が求めるとおりに",
    body: `
      <p class="lede">The exam’s second free-response question, the <b>Text and Art Comparison</b> (${M.EXAM.saq}% of the score, about 15 minutes), sets an excerpt from a required work beside a painting, photograph, sculpture or drawing. You compare how both present a theme, then relate the theme to the text’s period, movement, genre or technique.</p>
      <p>The CED pairs Soneto XXIII with Sandro Botticelli’s <i>El nacimiento de Venus</i> (${M.VENUS.year}, ${M.VENUS.medium}, ${M.VENUS.where}). In the painting Venus, born from the sea, stands on a shell; on the left the west wind, Zephyr, blows her ashore while roses fall through the air; on the right a figure of the Season waits with a cloak. Her long golden hair streams in the wind.</p>
      <p>The figure ties the shared features with arcs:</p>
      <ul>${M.SHARED.map(s => `<li>“${s.text}” · ${s.art}</li>`).join('')}</ul>
      <p>Both works build the same Renaissance ideal of beauty from the same parts: pale skin and roses, gold hair moved by wind, youth as spring. That shared ideal is the period connection the task wants (situating a text in its literary and artistic heritage): Italian humanism, Petrarch’s portraits of Laura, and classical myth, which Garcilaso brought to Spain with the sonnet itself. The difference is the comparison: the painting holds beauty still at its birth, while the sonnet sets it inside time and announces its end. A strong answer says both.</p>
      <p>How the short answer is scored (2025 scoring guidelines): content and language each from 1 to 3, for 6 points. A 3 in content compares the theme in both works with relevant evidence from each and relates it clearly to the period, movement, genre or technique. Write it in Spanish, in one well-organized paragraph.</p>
      ${essay("Tanto Botticelli como Garcilaso construyen el ideal renacentista de la belleza con los mismos elementos: la piel de “rosa y azucena”, el cabello dorado movido por el viento y la primavera; pero el cuadro detiene la belleza en su nacimiento, mientras el soneto la entrega al “tiempo airado”.")}`,
    cam: { target: [ST.venus, 2.6, 0], az: 0, el: 8, dist: 52 }, lit: 'painting', look: {}, scene: 'venus',
    fig: "ヴィーナスとソネットを、特徴ごとに",
  },
];

const mapNow = s => { const y = M.mapU(M.U(s, 'map')).year; return M.EVENTS.filter(e => e.y <= y).at(-1); };
export const PLATES = {
  spain: { text: "カール5世のスペイン（1516年から国王、1519年から皇帝）：船を送り、書簡を読んだ王冠。", facts: () => [["グラナダ占領", '1492'], ["カール5世", "1516年から国王、1519年から皇帝"]] },
  mexico: { text: "メシーカ帝国とその近隣の土地。1519年から1521年のあいだに征服され、ヌエバ・エスパーニャと名づけられた。", facts: () => [['capital', "テノチティトラン"], ['fell', "1521年8月13日"]] },
  route: { text: "セビリャからカリブ海へ、キューバからベラクルスへ（1519年）、そして内陸のテノチティトランへ。", facts: s => [['drawn', `${Math.round(100 * M.mapU(M.U(s, 'map')).sail)}%`]] },
  places: { text: "この章の場所：ラサロのサラマンカとトレド、コルテスのベラクルスとテノチティトラン。", facts: () => M.PLACES.map(p => [p.name, `北緯 ${Math.abs(p.lat)}°`]) },
  century: { text: "グラナダからサアグンの第12巻までの、世紀の年代。", facts: s => { const e = mapNow(s); return [['now', e ? `${e.y}: ${e.what}` : '1490']]; } },
  road: { text: "7つの tratado、7人の主人：ピカレスクの形で、一生が一連の奉公として語られる。", facts: () => M.MASTERS.map(m => [`Tratado ${m.t}`, m.who]) },
  masters: { text: "CEDは、プロローグのほか、tratado 1、2、3、7を必読としている。", facts: () => M.REQUIRED.map(t => [`Tratado ${t}`, M.MASTERS[t - 1].who]) },
  lazaro: { text: "トルメス川で生まれたラサロ。少年が8歳のときに父が逮捕された。", facts: s => [["現在は", M.MASTERS[Math.min(Math.floor(M.frameU(M.U(s, 'frame')).walk), 6)].who]] },
  letter: { text: "プロローグの最後の段落：Vuestra Merced が「el caso」について尋ねたので、彼は書く。", facts: () => [['narrador', "en primera persona、no fidedigno"], ['narratario', "Vuestra Merced"]] },
  vm: { text: "narratario の Vuestra Merced：身分のある読み手で、大司祭の友人かもしれない。本全体が彼に宛てられている。", facts: () => [["について尋ねる", "“el caso”"]] },
  bull: { text: "サラマンカの橋の石の雄牛：盲人の最初の教え、「un punto más que el diablo」。", facts: () => [["打撃1", "el ciego → Lázaro"]] },
  jar: { text: "ワインの壺：ストロー、次に蝋でふさいだ穴。そして「aquel dulce y amargo jarro」が少年の歯を折る。", facts: () => [["打撃2", "el ciego → Lázaro"]] },
  post: { text: "エスカロナの杭：ラサロは盲人に小川を跳ばせて石の柱にぶつけ、逃げる。", facts: () => [["打撃3", "Lázaro → el ciego"]] },
  ciego: { text: "盲目の乞食：残酷で悪賢く、そしてラサロが認めるとおり、生き方を教えてくれた人。", facts: s => { const b = M.BLOWS[M.bullU(M.U(s, 'bull')).step]; return [['now', `${b.who} → ${b.to}`]]; } },
  lazaro1: { text: "無邪気さから目覚める少年のラサロ：「me cumple avivar el ojo y avisar, pues solo soy」。", facts: () => [['learns', 'deceit']] },
  arcaz: { text: "arcaz。マケダの司祭が供えのパンに鍵をかけるが、ラサロは鋳掛け屋からもらった鍵で入る。", facts: () => [["彼の配給", `${M.ONION_DAYS}日に玉ねぎ1個`]] },
  clerigo: { text: "マケダの司祭：「toda la laceria del mundo estaba encerrada en éste」。", facts: () => [["の風刺", "聖職者の強欲"]] },
  escudero: { text: "従士：よい服、剣、そして食べるものは何もない。召使いが物乞いして主人を養う。", facts: () => [["食べない日数", `${M.SQUIRE_DAYS}`], ["で生きている", "“la negra que llaman honra”"]] },
  told: { text: "ラサロが語るとおりの幸運は、「la cumbre de toda buena fortuna」まで上がる（絵であって、測定値ではない）。", facts: () => [["最高点", "pregonero de Toledo"]] },
  judged: { text: "読者が判断する彼の名誉。頂点の代償が大きくなるにつれて下がる。", facts: () => [["caso", "妻と大司祭"]] },
  lake: { text: "都市が立つ塩湖（テスココ湖）。南で淡水湖がこれにつながる。", facts: () => [["岸へ", `${M.CITY.leagues} leagues`]] },
  city: { text: "コルテスが描く Temixtitan：「tan grande… como Sevilla y Córdoba」、通りは半分が陸で半分が水。", facts: () => [["比較対象", "Sevilla y Córdoba"]] },
  templo: { text: "都市の中心にある大神殿（テンプロ・マヨール）。", facts: () => [['gods', "ウィツィロポチトリとトラロック"]] },
  causeways: { text: "“Cuatro entradas, todas de calzada hecha á mano, tan ancha como dos lanzas ginetas.”", facts: () => [['entries', `${M.CITY.entries}`]] },
  market: { text: "大市場の広場。一般にトラテロルコとされる。コルテスは長い enumeración で品々を挙げる。", facts: s => [['size', `サラマンカの${M.CITY.salamancas}倍`], ["1日あたりの人数", `> ${M.CITY.souls.toLocaleString('en-US')}`], ["これまでに挙げた数", `${Math.min(Math.floor(M.lakeU(M.U(s, 'lake')).goods), M.GOODS.length)} of ${M.GOODS.length}`]] },
  salamanca: { text: "サラマンカの2倍：コルテスがスペインの読み手に示す広場の物差し。", facts: () => [['why', "未知のものを身近にする"]] },
  canoes: { text: "湖と運河のカヌー：「por la cual andan en sus canoas」。", facts: () => [['streets', "半分は陸、半分は水"]] },
  cortes: { text: "narrador testigo のコルテスが、narratario のカール5世に宛てて書く。", facts: () => [['letter', "第2の手紙、1520年10月30日"]] },
  temple: { text: "ナワの情報提供者たちが記憶していたテノチティトランと、1521年のその陥落。", facts: s => [['now', M.omensU(M.U(s, 'omens')).fall > 0.5 ? 'fallen' : 'standing']] },
  omens: { text: "第12巻第1章の8つの前兆。Visión de los vencidos が示すとおり（引用ではなく説明）。", facts: s => { const k = Math.min(Math.floor(M.omensU(M.U(s, 'omens')).lit + 0.5), 8); return [['seen', `8つのうち${k}`], ['latest', k ? M.OMENS[k - 1] : '…']]; } },
  sonnet: { text: "14本の棒としての Soneto XXIII：2つの cuarteto と2つの terceto。赤は A 韻、青は B 韻。", facts: () => [['lines', `${M.SONNET.lines}`], ['meter', 'endecasílabo']] },
  rhymes: { text: "行から行へ結ばれる韻：ABBA ABBA CDE DCE、すべて完全韻。", facts: () => [['A', '-ena'], ['B', '-esto'], ["C D E", "-era, -ado, -umbre"]] },
  line1: { text: "1行目を数える：11音節、「sa y」は sinalefa でつながり、アクセントは6番目と10番目。", facts: s => [['counted', `${Math.min(Math.round(M.sonnetU(M.U(s, 'sonnet')).count), M.SONNET.syl)} of ${M.SONNET.syl}`]] },
  rose: { text: "冷たい風がしおれさせるバラと、「la hermosa cumbre」を覆う雪。", facts: () => [['metaphor', "春としての若さ、冬としての老い"]] },
  painting: { text: `ボッティチェリ『El nacimiento de Venus』（${M.VENUS.year}）の説明：貝殻の上のヴィーナス、ゼフュロスの風、舞い落ちるバラ。`, facts: () => [['where', M.VENUS.where]] },
  zephyr: { text: "西風ゼフュロスと、彼がまき散らすバラ：ソネットと共有される風と花。", facts: () => [["ソネットの中で", "“el viento mueve, esparce y desordena”"]] },
  sonnet2: { text: "もう一度 Soneto XXIII、共有される3行を赤で示す。", facts: () => M.SHARED.map(s => [s.text, s.art]) },
};
