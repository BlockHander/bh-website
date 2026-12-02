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
import { listen } from '/vi/js/speech.js';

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
    kicker: "Chương 2", title: "El siglo XVI", sub: "truyện picaresque, cuộc chinh phục và bài sonnet Phục hưng",
    body: `
      <p class="lede">Năm 1492, Các Quân vương Công giáo chiếm Granada và Columbus đến Caribe. Trong thế kỷ tiếp theo, Tây Ban Nha trở thành trung tâm của một đế quốc trải trên cả hai bờ Đại Tây Dương, và các nhà văn của nó tìm ra những hình thức mới cho đế quốc ấy: tiểu thuyết picaresque đầu tiên, những bức thư của một kẻ chinh phục gửi hoàng đế, và một bài sonnet theo lối Ý.</p>
      <p>Hình vẽ lần theo thế kỷ trên bản đồ. Hernán Cortés rời Cuba năm 1519, lập Veracruz trên bờ vịnh và hành quân vào nội địa đến Tenochtitlan, thủ đô của người Mexica, nơi thất thủ ngày 13 tháng 8 năm 1521. <i>Segunda carta de relación</i> của ông, đề ngày 30 tháng 10 năm 1520, mô tả thành phố cho Charles V. Ở Tây Ban Nha, Garcilaso de la Vega và Juan Boscán tiếp nhận dòng thơ mười một âm tiết của Ý năm 1526; Garcilaso mất năm 1536, và thơ của họ được in chung năm 1543. Năm 1554, ba ấn bản của một cuốn sách nhỏ vô danh xuất hiện, <i>La vida de Lazarillo de Tormes</i>; Danh mục sách cấm của Tòa án Dị giáo đã cấm nó năm 1559.</p>
      <p>Đơn vị có bốn bài đọc bắt buộc. Mỗi bài trả lời những câu hỏi lớn của khóa học từ một phía khác nhau: ai kể câu chuyện, ai bị bỏ ra ngoài, và thời gian làm gì với con người.</p>
      <ul>
        <li><b><i>Lazarillo de Tormes</i></b> (Prólogo; Tratados 1, 2, 3 y 7): một cậu bé nghèo kể cuộc đời mình, hết ông chủ này đến ông chủ khác. Chủ đề: <i>las sociedades en contacto</i>, <i>las relaciones interpersonales</i>.</li>
        <li><b>Hernán Cortés, “Segunda carta de relación”</b>: kẻ chinh phục mô tả Tenochtitlan như một người chứng kiến. Chủ đề: <i>las sociedades en contacto</i>, <i>la construcción de la realidad</i>.</li>
        <li><b>Miguel León-Portilla, <i>Visión de los vencidos</i></b> (“Los presagios, según los informantes de Sahagún” và “Se ha perdido el pueblo mexica”): cuộc chinh phục do người Nahua kể lại.</li>
        <li><b>Garcilaso de la Vega, Soneto XXIII</b> (“En tanto que de rosa y azucena”): sắc đẹp, tuổi trẻ và thời gian. Chủ đề: <i>el tiempo y el espacio</i>, <i>el carpe diem</i>.</li>
      </ul>
      <p>Trong kỳ thi, đơn vị này chiếm nhiều tiết học hơn bất kỳ đơn vị nào trong CED, trừ thế kỷ mười bảy. Các văn bản của nó xuất hiện trong phần đọc ${M.EXAM.read} câu, phần nghe ${M.EXAM.listen} câu và các câu tự luận (mỗi câu trả lời ngắn chiếm ${M.EXAM.saq}% điểm, mỗi bài luận ${M.EXAM.essay}%).</p>
`,
    cam: { target: [ST.map, 0, 3], az: 0, el: 52, dist: 120 }, lit: 'route', look: {}, scene: 'map',
    fig: "Tây Ban Nha, cuộc vượt biển, Mexico, 1492–1577",
  },
  {
    kicker: "1.C", title: "Lazarillo: một cuộc đời kể cho Vuestra Merced", sub: "truyện picaresque, người kể ngôi thứ nhất và narratario",
    body: `
      <p class="lede"><i>Lazarillo de Tormes</i> là <i>novela picaresca</i> (tiểu thuyết picaresque) đầu tiên: một <i>pícaro</i>, cậu bé nghèo sống sót bằng mưu mẹo, kể cuộc đời mình khi đi từ ông chủ này sang ông chủ khác. Mỗi <i>tratado</i> (chương) là một ông chủ mới và một bài học mới về cái đói và sự lừa lọc.</p>
      ${prose(["Suplico a vuestra M. reciba el pobre servicio de mano de quien lo hiciera más rico si su poder y deseo se conformaran. Y pues V.M. escribe se le escriba y relate el caso por muy extenso, parecióme no tomalle por el medio, sino por el principio, porque se tenga entera noticia de mi persona, y también porque consideren los que heredaron nobles estados cuán poco se les debe, pues Fortuna fue con ellos parcial, y cuánto más hicieron los que, siéndoles contraria, con fuerza y maña remando, salieron a buen puerto."], `${LAZ}, Prólogo`)}
      <p>Hãy đọc kỹ khung truyện. Cuốn sách là một bức thư. <i>Narrador en primera persona</i> (người kể ngôi thứ nhất) là Lázaro trưởng thành, nay là người rao tin ở Toledo. Ông viết cho một người đọc có quyền thế, <i>Vuestra Merced</i> (“Ngài”), người đã yêu cầu ông giải thích “el caso” (vụ việc, chuyện ấy). Vuestra Merced là <i>narratario</i> (người nghe kể): người bên trong hư cấu mà câu chuyện được kể cho. Vì vậy Lázaro bắt đầu “por el principio”, với việc chào đời bên sông Tormes, để giải thích ông đã đến được vị trí hiện nay thế nào.</p>
      <p>Khung truyện đó khiến ông thành <i>narrador no fidedigno</i> (người kể không đáng tin). Ông chọn điều để kể, và ông có lý do để tỏ ra tốt đẹp. Ông tự coi mình là một trong những người mà, dù Vận mệnh chống lại, “con fuerza y maña remando, salieron a buen puerto”. Người đọc sẽ sớm đánh giá cái cảng mà ông đã tự đến.</p>
      <p>Hình vẽ cho thấy con đường: bảy ông chủ, bốn người CED yêu cầu đứng lên phía trước (người mù, vị linh mục, người cận thần, và trong tratado thứ bảy là viên cảnh sát và vị tổng linh mục), và ở cuối là Lázaro trưởng thành đang viết cho Vuestra Merced. Ông là một <i>antihéroe</i> (phản anh hùng): nhân vật chính không có cao quý, không dòng dõi và không danh dự, điều mà năm 1554 tự nó đã là một cú châm chọc một xã hội ám ảnh với <i>honra</i> và <i>limpieza de sangre</i>.</p>
      ${essay("Al dirigirse a “Vuestra Merced” y prometer contar “el caso” desde el principio, el Lázaro adulto convierte su vida en una defensa, y el lector aprende a desconfiar de quien narra.")}
`,
    cam: { target: [ST.frame, 1.2, 0], az: -6, el: 22, dist: 76 }, lit: 'letter', look: {}, scene: 'frame',
    fig: "Con đường của các ông chủ, và bức thư",
  },
  {
    kicker: "1.E", title: "Tratado 1: người mù", sub: "con bò đá, bình rượu, cái cột: một nền giáo dục về sự lừa lọc",
    body: `
      <p class="lede">Lázaro’s first master is a blind beggar who teaches him to survive. The first tratado is built as three blows, and the figure plays them in order.</p>
      ${prose(["Salimos de Salamanca, y llegando a la puente, está a la entrada della un animal de piedra, que casi tiene forma de toro, y el ciego mandóme que llegase cerca del animal, y allí puesto, me dijo: “Lázaro, llega el oído a este toro, y oirás gran ruido dentro dél.”",
        "Yo simplemente llegué, creyendo ser ansí; y como sintió que tenía la cabeza par de la piedra, afirmó recio la mano y diome una gran calabazada en el diablo del toro, que más de tres días me duró el dolor de la cornada, y díjome: “Necio, aprende que el mozo del ciego un punto ha de saber más que el diablo”, y rió mucho la burla.",
        "Parecióme que en aquel instante desperté de la simpleza en que como niño dormido estaba."], `${LAZ}, Tratado 1`)}
      <p>The bull is a lesson, and Lázaro says so: he “woke” from childish innocence. The next blow is the blind man’s revenge. Lázaro drinks his wine through a straw, then through a hole in the bottom of the jar stopped with wax; the blind man finds the hole, waits, and smashes “aquel dulce y amargo jarro” into the boy’s face, breaking his teeth. Even the adjectives work twice: the jar was sweet with wine and is bitter with pain. The last blow is Lázaro’s. In Escalona he stands the blind man before a stone post, tells him to jump the stream, and watches him crack his head: “¿Cómo, y olistes la longaniza y no el poste?”</p>
      <p>Ask what the structure does (the function of a literary element). The three blows climb from a lesson received to a lesson returned: the pupil now knows “un punto más que el diablo”. The episodes are funny, as <i>burlas</i> (tricks) in folk tales are, but they show a child in a world where no one helps him and charity has no place.</p>
      ${essay("Las tres burlas del primer tratado forman una educación: la calabazada contra el toro despierta a Lázaro “de la simpleza”, y el poste de Escalona demuestra que el alumno ya supera al maestro.")}`,
    cam: { target: [ST.bull, 1.6, 0], az: -4, el: 16, dist: 50 }, lit: 'ciego', look: {}, scene: 'bull',
    fig: "Ba cú đòn: con bò, cái bình, cái cột",
  },
  {
    kicker: "2.B", title: "Tratados 2 và 3: cái đói và honra", sub: "cái rương khóa của vị linh mục và ngôi nhà trống của người cận thần",
    body: `
      <p class="lede">Each new master is worse fed than the last, and each exposes a pillar of sixteenth-century society: the Church, then the lesser nobility.</p>
      <p>The priest of Maqueda locks the offering bread in an old chest, the <i>arcaz</i>, and gives Lázaro one onion every ${M.ONION_DAYS} days. “Escapé del trueno y di en el relámpago,” Lázaro says: out of the thunder, into the lightning. Next to this priest, the blind man was “un Alejandro Magno”, and “toda la laceria del mundo estaba encerrada en éste”. The satire falls on a cleric whose charity stops at his own table.</p>
      ${prose(["¿A quién no engañara aquella buena disposición y razonable capa y sayo y quién pensara que aquel gentil hombre se pasó ayer todo el día sin comer, con aquel mendrugo de pan que su criado Lázaro trujo un día y una noche en el arca de su seno, do no se le podía pegar mucha limpieza, […]? Nadie por cierto lo sospechara. ¡Oh Señor, y cuántos de aquéstos debéis vos tener por el mundo derramados, que padecen por la negra que llaman honra lo que por vos no sufrirían!"], `${LAZ}, Tratado 3`)}
      <p>In Toledo Lázaro serves an <i>escudero</i> (squire), an impoverished nobleman with good clothes, a sword and an empty house. The squire goes ${M.SQUIRE_DAYS} days without a bite, yet stands at his door picking his teeth with a straw, “escarbando los dientes que nada entre sí tenían”, so the street will think he has eaten. The figure lowers the wall of appearances, <i>parecer</i>, to show what is behind it, <i>ser</i>: nothing. And the servant feeds the master with bread he has begged.</p>
      <p>This is the cultural perspective the exam asks about: <i>honra</i>, a person’s standing in others’ eyes, mattered more in this society than food. Lázaro calls it “la negra que llaman honra”, the wretched thing they call honor, and the irony is that he pities the squire. Of all his masters, this one he loves.</p>
      ${essay("El escudero, que se escarba “los dientes que nada entre sí tenían”, encarna una sociedad que prefiere aparentar a comer: la honra es una capa sobre una casa vacía.")}`,
    cam: { target: [ST.hunger - 0.5, 1.6, 0], az: -8, el: 18, dist: 60 }, lit: 'escudero', look: {}, scene: 'hunger',
    fig: "Một cái rương khóa; một tấm áo choàng che ngôi nhà trống",
  },
  {
    kicker: "1.F", title: "Tratado 7: đỉnh cao của vận may", sub: "caso, và sự mỉa mai của cái kết",
    body: `
      <p class="lede">In the last tratado Lázaro arrives. He has an <i>oficio real</i>, a royal post: town crier of Toledo, announcing wines for sale and the crimes of the condemned. The archpriest of San Salvador marries him to his own servant, and she keeps going to the archpriest’s house.</p>
      ${prose(["Esto fue el mesmo año que nuestro victorioso Emperador en esta insigne ciudad de Toledo entró y tuvo en ella cortes, y se hicieron grandes regocijos, como vuestra merced habrá oído. Pues en este tiempo estaba en mi prosperidad y en la cumbre de toda buena fortuna."], `${LAZ}, Tratado 7`)}
      <p>This is “el caso” Vuestra Merced asked about: the gossip that Lázaro’s wife is the archpriest’s mistress. Lázaro answers it with a promise to fight anyone who mentions it, and with a declaration that she is “tan buena mujer como vive dentro de las puertas de Toledo”. He has learned from the squire that appearances can be lived on, and from the blind man that the world rewards cunning.</p>
      <p>The exam asks for <i>implied meaning</i>. The two curves in the figure are a picture of the <i>ironía</i> (irony), not a measurement. Red is Lázaro’s fortune as he tells it, rising to “la cumbre de toda buena fortuna”. Blue is his honor as the reader sees it, falling to a husband who keeps the peace by not asking. The more he gains, the more he has sold. And the sentence that names his summit sets it beside the emperor’s triumph in Toledo, so the little man’s “prosperidad” is measured against the empire’s.</p>
      ${essay("La “cumbre de toda buena fortuna” es irónica: Lázaro asciende socialmente sólo al aceptar un matrimonio deshonroso, y así el autor anónimo critica una sociedad donde medrar exige callar.")}`,
    cam: { target: [ST.summit, 3, 0], az: 0, el: 6, dist: 46 }, lit: 'told', look: {}, scene: 'summit',
    fig: "Vận may như ông kể; danh dự như người đọc đánh giá",
  },
  {
    kicker: "2.E", title: "Cortés mô tả Tenochtitlan", sub: "narrador testigo, enumeración và polisíndeton",
    body: `
      <p class="lede">Hernán Cortés wrote five long letters to Charles V about the conquest of Mexico. The second, dated 30 October 1520, describes Tenochtitlan (which he spells Temixtitan) as he saw it before the war.</p>
      ${prose(["Esta gran ciudad de Temixtitan está fundada en esta laguna salada, y desde la Tierra-Firme hasta el cuerpo de la dicha ciudad, por cualquiera parte que quisieren entrar á ella, hay dos leguas. Tiene cuatro entradas, todas de calzada hecha á mano, tan ancha como dos lanzas ginetas. Es tan grande la ciudad como Sevilla y Córdoba. […] Tiene otra plaza tan grande como dos veces la ciudad de Salamanca, toda cercada de portales alrededor, donde hay cotidianamente arriba de sesenta mil ánimas comprando y vendiendo; donde hay todos los géneros de mercadurías que en todas las tierras se hallan, así de mantenimientos como de vituallas, joyas de oro y de plata, de plomo, de laton, de cobre, de estaño, de piedras, de huesos, de conchas, de caracoles y de plumas."],
        "Hernán Cortés, “Segunda carta de relación” (1520)")}
      <p>Cortés is a <i>narrador testigo</i> (eyewitness narrator): he insists that his account falls short of what “con nuestros propios ojos” he and his men saw. His <i>narratario</i> is the emperor, and every detail serves a purpose: to show Charles V a prize worth the cost.</p>
      <p>Look at the techniques the CED names. Comparison makes the unknown measurable for a Spanish reader: the city is as large as Seville and Córdoba, the market plaza ${M.CITY.salamancas} times Salamanca, with more than ${M.CITY.souls.toLocaleString('en-US')} people a day. The long list of goods (gold, silver, lead, brass, copper, tin, stones, bones, shells, snails, feathers) is an <i>enumeración</i> (enumeration): abundance in the shape of a sentence. The repeated “de… de… de…” and “y” pile the items up, close to <i>polisíndeton</i> (polysyndeton, many conjunctions). The figure lights the goods one by one as he lists them.</p>
      <p>Then read the context. Admiration and conquest sit in the same paragraph. Cortés praises the causeways and bridges and, in the very next breath, notes that if the bridges were raised his men could be starved, so he builds four brigantines. The marvel he describes is a city he means to take.</p>
      ${essay("La enumeración de mercancías y las comparaciones con Sevilla y Salamanca traducen Tenochtitlan al mundo del emperador: Cortés admira la ciudad mientras justifica su conquista.")}`,
    cam: { target: [ST.lake + 1, 0.5, 1], az: -10, el: 44, dist: 62 }, lit: 'market', look: {}, scene: 'lake',
    fig: "Temixtitan trong hồ nước mặn",
  },
  {
    kicker: "1.D", title: "Visión de los vencidos", sub: "cuộc chinh phục do kẻ bị chinh phục kể",
    body: `
      <p class="lede">In 1959 the Mexican historian Miguel León-Portilla published <i>Visión de los vencidos</i>, an anthology of Nahua accounts of the conquest, in Spanish translations (many by Ángel María Garibay). Its sources include the testimony Bernardino de Sahagún gathered from Nahua elders, written in Nahuatl in Book XII of the Florentine Codex (completed about 1577). The book is under copyright, so this page describes it in its own words.</p>
      <p><b>“Los presagios, según los informantes de Sahagún.”</b> Ten years before the Spaniards came, the informants say, eight omens appeared in Tenochtitlan. The figure lights them one by one around the temple: ${M.OMENS.map((o, i) => `(${i + 1}) ${o}`).join('; ')}. No one can read the signs: the bird and the two-headed people are brought to Moctezuma, and they vanish before they can be explained.</p>
      <p>Notice the techniques the CED lists for this text. The omens form a <i>paralelismo</i> (parallelism), each told on the same pattern (“Primer presagio funesto…”), and the repetition builds dread. The signs are <i>símbolos</i> and <i>imágenes</i> whose meaning is <i>ambigua</i> until the end: the reader, who knows what is coming, understands them as the people of the city could not. The narration comes after the fact, so prophecy is also memory.</p>
      <p><b>“Se ha perdido el pueblo mexica.”</b> The second required section turns from omens to aftermath. It gathers Nahua accounts of the siege of 1521 and the <i>icnocuícatl</i>, songs of sorrow composed after the city fell: the dead in the streets and canals, the broken houses, the people driven out and searched for gold. It is an <i>elegía</i> (elegy), a lament for a whole people, in a mournful <i>tono</i> with direct address (<i>apóstrofe</i>) to the lost city and to the listener.</p>
      <p>Set it beside Cortés (perspective). The same city is a marvel and a prize in one account, a home and a grave in the other. The exam often pairs them: who is speaking, to whom, and why, decides what each text sees.</p>
      ${essay("Mientras Cortés escribe para ganar el favor del emperador, los informantes de Sahagún recuerdan la conquista como un final anunciado: los presagios dan forma de destino a la derrota.")}`,
    cam: { target: [ST.omens, 1.4, 0], az: -14, el: 30, dist: 48 }, lit: 'omens', look: {}, scene: 'omens',
    fig: "Tám điềm báo quanh ngôi đền; thành phố thất thủ",
  },
  {
    kicker: "1.C", title: "Garcilaso, Soneto XXIII", sub: "carpe diem trong mười bốn endecasílabo",
    body: `
      <p class="lede">Garcilaso de la Vega, người lính và triều thần của Charles V, đưa sonnet Ý vào tiếng Tây Ban Nha. Soneto XXIII là một bài thơ <i>carpe diem</i>: hãy tận hưởng tuổi trẻ trước khi thời gian lấy nó đi.</p>
      ${poem(SONETO, SONETO_SRC)}
      ${listen([['A', SONETO.filter(Boolean).join('\n')]], { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p><b>Hình thức.</b> Một <i>soneto</i> có ${M.SONNET.lines} dòng trong hai <i>cuarteto</i> (khổ bốn dòng) và hai <i>terceto</i> (khổ ba dòng), mỗi dòng là một <i>endecasílabo</i>, mười một âm tiết. Hãy đếm dòng 1 như hình vẽ: en-tan-to-que-de-<b>ro</b>-sa y a-zu-<b>ce</b>-na. “sa y” là một âm tiết nhờ <i>sinalefa</i> (hợp âm, hai nguyên âm giữa hai từ được đọc thành một), và trọng âm rơi vào âm tiết thứ ${M.STRESS[0]} và thứ ${M.STRESS[1]}. <i>Rima consonante</i> (vần đầy đủ) chạy ABBA ABBA CDE DCE: <i>azucena, refrena, vena, desordena</i>; <i>gesto, honesto, presto, enhiesto</i>.</p>
      <p><b>Lập luận.</b> Hai khổ bốn dòng là một mệnh đề dài “en tanto que”, <i>anáfora</i> (điệp ngữ đầu câu): trong khi gương mặt em hiện hoa hồng và hoa huệ, trong khi gió làm tung mái tóc vàng của em… Chỉ đến dòng 9 động từ chính mới xuất hiện, ở thức mệnh lệnh: “coged de vuestra alegre primavera / el dulce fruto”. Hai khổ ba dòng rồi chuyển sang điều thời gian sẽ làm: “el tiempo airado” sẽ phủ “de nieve la hermosa cumbre” (tóc bạc trên đầu), và “Marchitará la rosa el viento helado”.</p>
      <p><b>Hình ảnh.</b> <i>Cromatismo</i> (sự chơi màu) của lý tưởng sắc đẹp thời Phục hưng, hoa hồng và hoa huệ (má đỏ, da trắng), tóc vàng, cổ trắng, bị tuyết trắng của mùa đông xóa đi. Các <i>metáfora</i> biến một đời người thành một năm: xuân, quả, tuyết. Dòng cuối khép lại trong một nghịch lý: tuổi tác đổi thay mọi thứ “por no hacer mudanza en su costumbre”, nên điều duy nhất không bao giờ đổi là sự đổi thay. Hãy để ý <i>hipérbaton</i> (đảo trật tự từ) của “el cabello, que en la vena / del oro se escogió”: mái tóc được chọn từ mạch vàng.</p>
      ${essay("Garcilaso suspende la oración principal durante ocho versos de “en tanto que”, y así el lector vive la belleza como un presente que el imperativo “coged” y el futuro “marchitará” ya amenazan.")}
`,
    cam: { target: [ST.sonnet + 0.6, 2.8, 0], az: 0, el: 8, dist: 48 }, lit: 'rhymes', look: {}, scene: 'sonnet',
    fig: "Mười bốn dòng, năm vần, một bông hồng",
  },
  {
    kicker: "4.B", title: "Văn bản và nghệ thuật: lý tưởng Phục hưng", sub: "Garcilaso bên cạnh nàng Venus của Botticelli, như câu trả lời ngắn thứ hai yêu cầu",
    body: `
      <p class="lede">The exam’s second free-response question, the <b>Text and Art Comparison</b> (${M.EXAM.saq}% of the score, about 15 minutes), sets an excerpt from a required work beside a painting, photograph, sculpture or drawing. You compare how both present a theme, then relate the theme to the text’s period, movement, genre or technique.</p>
      <p>The CED pairs Soneto XXIII with Sandro Botticelli’s <i>El nacimiento de Venus</i> (${M.VENUS.year}, ${M.VENUS.medium}, ${M.VENUS.where}). In the painting Venus, born from the sea, stands on a shell; on the left the west wind, Zephyr, blows her ashore while roses fall through the air; on the right a figure of the Season waits with a cloak. Her long golden hair streams in the wind.</p>
      <p>The figure ties the shared features with arcs:</p>
      <ul>${M.SHARED.map(s => `<li>“${s.text}” · ${s.art}</li>`).join('')}</ul>
      <p>Both works build the same Renaissance ideal of beauty from the same parts: pale skin and roses, gold hair moved by wind, youth as spring. That shared ideal is the period connection the task wants (situating a text in its literary and artistic heritage): Italian humanism, Petrarch’s portraits of Laura, and classical myth, which Garcilaso brought to Spain with the sonnet itself. The difference is the comparison: the painting holds beauty still at its birth, while the sonnet sets it inside time and announces its end. A strong answer says both.</p>
      <p>How the short answer is scored (2025 scoring guidelines): content and language each from 1 to 3, for 6 points. A 3 in content compares the theme in both works with relevant evidence from each and relates it clearly to the period, movement, genre or technique. Write it in Spanish, in one well-organized paragraph.</p>
      ${essay("Tanto Botticelli como Garcilaso construyen el ideal renacentista de la belleza con los mismos elementos: la piel de “rosa y azucena”, el cabello dorado movido por el viento y la primavera; pero el cuadro detiene la belleza en su nacimiento, mientras el soneto la entrega al “tiempo airado”.")}`,
    cam: { target: [ST.venus, 2.6, 0], az: 0, el: 8, dist: 52 }, lit: 'painting', look: {}, scene: 'venus',
    fig: "Venus và bài sonnet, từng nét một",
  },
];

const mapNow = s => { const y = M.mapU(M.U(s, 'map')).year; return M.EVENTS.filter(e => e.y <= y).at(-1); };
export const PLATES = {
  spain: { text: "Tây Ban Nha dưới thời Charles V (vua từ 1516, hoàng đế từ 1519): vương miện đã phái các con tàu đi và đọc những bức thư.", facts: () => [["Granada bị chiếm", '1492'], ["Charles V", "vua 1516; hoàng đế 1519"]] },
  mexico: { text: "Các vùng đất của đế quốc Mexica và các nước láng giềng, bị chinh phục giữa 1519 và 1521 và được gọi là Tân Tây Ban Nha.", facts: () => [['capital', "Tenochtitlan"], ['fell', "13 tháng 8 năm 1521"]] },
  route: { text: "Từ Seville đến Caribe; từ Cuba đến Veracruz năm 1519; vào nội địa đến Tenochtitlan.", facts: s => [['drawn', `${Math.round(100 * M.mapU(M.U(s, 'map')).sail)}%`]] },
  places: { text: "Các địa điểm của chương: Salamanca và Toledo của Lázaro; Veracruz và Tenochtitlan của Cortés.", facts: () => M.PLACES.map(p => [p.name, `${Math.abs(p.lat)}° N`]) },
  century: { text: "Các mốc thời gian của thế kỷ, từ Granada đến Quyển XII của Sahagún.", facts: s => { const e = mapNow(s); return [['now', e ? `${e.y}: ${e.what}` : '1490']]; } },
  road: { text: "Bảy tratado, bảy ông chủ: hình dạng của truyện picaresque, một cuộc đời được kể như chuỗi những lần phục vụ.", facts: () => M.MASTERS.map(m => [`Tratado ${m.t}`, m.who]) },
  masters: { text: "CED yêu cầu các tratado 1, 2, 3 và 7, ngoài lời tựa.", facts: () => M.REQUIRED.map(t => [`Tratado ${t}`, M.MASTERS[t - 1].who]) },
  lazaro: { text: "Lázaro, sinh bên sông Tormes; cha cậu bị bắt khi cậu bé lên tám.", facts: s => [["giờ ở với", M.MASTERS[Math.min(Math.floor(M.frameU(M.U(s, 'frame')).walk), 6)].who]] },
  letter: { text: "Đoạn cuối của lời tựa: ông viết vì Vuestra Merced đã hỏi về “el caso”.", facts: () => [['narrador', "en primera persona; no fidedigno"], ['narratario', "Vuestra Merced"]] },
  vm: { text: "Vuestra Merced, narratario: một người đọc có địa vị, có lẽ là bạn của vị tổng linh mục, người nhận cả cuốn sách.", facts: () => [["hỏi về", "“el caso”"]] },
  bull: { text: "Con bò đá ở cầu Salamanca: bài học đầu tiên của người mù, “un punto más que el diablo”.", facts: () => [["cú đòn 1", "el ciego → Lázaro"]] },
  jar: { text: "Bình rượu: một ống hút, rồi một cái lỗ bịt bằng sáp; rồi “aquel dulce y amargo jarro” làm gãy răng cậu bé.", facts: () => [["cú đòn 2", "el ciego → Lázaro"]] },
  post: { text: "Cái cột ở Escalona: Lázaro bắt người mù nhảy qua một con suối vào một trụ đá, rồi bỏ chạy.", facts: () => [["cú đòn 3", "Lázaro → el ciego"]] },
  ciego: { text: "Người ăn xin mù: tàn nhẫn, xảo quyệt, và, Lázaro thừa nhận, là người đã dạy cậu cách sống.", facts: s => { const b = M.BLOWS[M.bullU(M.U(s, 'bull')).step]; return [['now', `${b.who} → ${b.to}`]]; } },
  lazaro1: { text: "Lázaro lúc còn bé, tỉnh khỏi sự ngây thơ: “me cumple avivar el ojo y avisar, pues solo soy”.", facts: () => [['learns', 'deceit']] },
  arcaz: { text: "Cái arcaz, nơi vị linh mục ở Maqueda khóa bánh mì cúng; Lázaro vào được nhờ chiếc chìa của một người thợ hàn nồi.", facts: () => [["khẩu phần của ông", `một củ hành cứ ${M.ONION_DAYS} ngày`]] },
  clerigo: { text: "Vị linh mục ở Maqueda: “toda la laceria del mundo estaba encerrada en éste”.", facts: () => [["châm biếm", "lòng hám lợi của giới giáo sĩ"]] },
  escudero: { text: "Người cận thần: quần áo đẹp, một thanh kiếm, và không có gì để ăn; người hầu đi xin để nuôi ông chủ.", facts: () => [["ngày không có thức ăn", `${M.SQUIRE_DAYS}`], ["sống vì", "“la negra que llaman honra”"]] },
  told: { text: "Vận may của Lázaro như ông kể, tăng lên “la cumbre de toda buena fortuna” (một hình ảnh, không phải một phép đo).", facts: () => [["ở điểm cao nhất", "pregonero de Toledo"]] },
  judged: { text: "Danh dự của ông như người đọc đánh giá, giảm xuống khi cái giá của đỉnh cao tăng lên.", facts: () => [["caso", "vợ ông và vị tổng linh mục"]] },
  lake: { text: "Hồ nước mặn (Texcoco) nơi thành phố đứng; một hồ nước ngọt nối với nó ở phía nam.", facts: () => [["vào bờ", `${M.CITY.leagues} leagues`]] },
  city: { text: "Temixtitan như Cortés mô tả: “tan grande… como Sevilla y Córdoba”, những con phố nửa đất nửa nước.", facts: () => [["so với", "Sevilla y Córdoba"]] },
  templo: { text: "Templo Mayor ở trung tâm thành phố.", facts: () => [['gods', "Huitzilopochtli và Tláloc"]] },
  causeways: { text: "“Cuatro entradas, todas de calzada hecha á mano, tan ancha como dos lanzas ginetas.”", facts: () => [['entries', `${M.CITY.entries}`]] },
  market: { text: "Quảng trường chợ lớn, thường được đồng nhất với Tlatelolco; Cortés liệt kê hàng hóa của nó trong một enumeración dài.", facts: s => [['size', `${M.CITY.salamancas} × Salamanca`], ["người mỗi ngày", `> ${M.CITY.souls.toLocaleString('en-US')}`], ["đã liệt kê đến nay", `${Math.min(Math.floor(M.lakeU(M.U(s, 'lake')).goods), M.GOODS.length)} of ${M.GOODS.length}`]] },
  salamanca: { text: "Salamanca, gấp đôi: thước đo Cortés đưa cho người đọc Tây Ban Nha về quảng trường.", facts: () => [['why', "điều chưa biết được làm cho quen thuộc"]] },
  canoes: { text: "Xuồng trên hồ và các kênh: “por la cual andan en sus canoas”.", facts: () => [['streets', "nửa đất, nửa nước"]] },
  cortes: { text: "Cortés, narrador testigo, viết cho narratario của ông, Charles V.", facts: () => [['letter', "bức thứ hai, 30 tháng 10 năm 1520"]] },
  temple: { text: "Tenochtitlan như các người cung cấp thông tin Nahua nhớ lại, và sự thất thủ của nó năm 1521.", facts: s => [['now', M.omensU(M.U(s, 'omens')).fall > 0.5 ? 'fallen' : 'standing']] },
  omens: { text: "Tám điềm báo trong Quyển XII, chương 1, như Visión de los vencidos trình bày (được mô tả, không trích).", facts: s => { const k = Math.min(Math.floor(M.omensU(M.U(s, 'omens')).lit + 0.5), 8); return [['seen', `${k} trên 8`], ['latest', k ? M.OMENS[k - 1] : '…']]; } },
  sonnet: { text: "Soneto XXIII thành mười bốn thanh: hai cuarteto, hai terceto. Màu đỏ là vần A, màu xanh là vần B.", facts: () => [['lines', `${M.SONNET.lines}`], ['meter', 'endecasílabo']] },
  rhymes: { text: "Các vần nối dòng với dòng: ABBA ABBA CDE DCE, vần đầy đủ suốt bài.", facts: () => [['A', '-ena'], ['B', '-esto'], ["C D E", "-era, -ado, -umbre"]] },
  line1: { text: "Dòng 1 được đếm: mười một âm tiết, “sa y” nối bằng sinalefa, trọng âm ở 6 và 10.", facts: s => [['counted', `${Math.min(Math.round(M.sonnetU(M.U(s, 'sonnet')).count), M.SONNET.syl)} of ${M.SONNET.syl}`]] },
  rose: { text: "Bông hồng mà gió lạnh sẽ làm héo, và tuyết sẽ phủ “la hermosa cumbre”.", facts: () => [['metaphor', "tuổi trẻ như mùa xuân; tuổi già như mùa đông"]] },
  painting: { text: `Botticelli, El nacimiento de Venus (${M.VENUS.year}), được mô tả: Venus trên một vỏ sò, gió của Zephyr, hoa hồng rơi.`, facts: () => [['where', M.VENUS.where]] },
  zephyr: { text: "Zephyr, ngọn gió tây, và những bông hồng ông rải: gió và hoa mà bài sonnet cũng có.", facts: () => [["trong bài sonnet", "“el viento mueve, esparce y desordena”"]] },
  sonnet2: { text: "Lại Soneto XXIII, ba dòng chung được đánh dấu đỏ.", facts: () => M.SHARED.map(s => [s.text, s.art]) },
};
