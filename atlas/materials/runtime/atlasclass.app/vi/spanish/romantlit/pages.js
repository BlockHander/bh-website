// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every number comes from model.js. Every passage is public domain, copied from the archive named in the comment
// beside it (model.js for the poems); "Las medias rojas" from Por esos mundos (1914) as reprinted in the Antología abierta
// de literatura hispana (LibreTexts): https://human.libretexts.org/Bookshelves/Languages/Spanish/Spanish_Literature_Bookshelf/
// Antologia_Abierta_de_Literatura_Hispana_(Ward)/13%3A_EMILIA_PARDO_BAZAN_(1851-1921_Espana)/13.2%3A_Las_medias_rojas
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/vi/js/speech.js';

const prose = (paras, src) => `<blockquote lang="es" style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p>${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" lang="es" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
const essay = t => `<p lang="es" style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const stanzas = (ls, n) => ls.flatMap((l, i) => i && i % n === 0 ? ['', l] : [l]);
const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));
const [ROM, REAL, NAT] = M.PERIODS;

export const PAGES = [
  {
    kicker: "Chương 4", title: "La literatura romántica, realista y naturalista", sub: "cơn bão, những con én và đôi tất đỏ",
    body: `
      <p class="lede">The nineteenth century in Spanish literature runs from the Romantic cry of a poet facing a hurricane to the cool, almost clinical look of a novelist at a peasant kitchen. This unit of the course has three required works, one for each stage.</p>
      <p><b>Romanticismo</b> (Romanticism, roughly ${ROM.a}–${ROM.b}, a little earlier in the Americas than in Spain) puts the poet’s own feeling at the centre: the self, freedom, wild nature, the sublime. ${W.heredia.who} (born ${W.heredia.born}, died ${W.heredia.died}) dated ${W.heredia.what} September ${W.heredia.year}; he is often called the first Romantic poet of the Americas.</p>
      <p>${W.becquer.who} (born ${W.becquer.born}, died ${W.becquer.died}) writes later, as Romanticism fades: his <i>Rimas</i> were first printed in ${W.becquer.year}, the year after his death. They are short, intimate and musical, and they look ahead to modern poetry. Critics often call him <i>posromántico</i> (post-Romantic).</p>
      <p><b>Realismo</b> (Realism, roughly ${REAL.a}–${REAL.b}) and <b>Naturalismo</b> (Naturalism, roughly ${NAT.a}–${NAT.b}) turn from the self to society: ordinary people, observed in detail, and, in Naturalism, shaped by heredity and environment. ${W.pardo.who} (born ${W.pardo.born}, died ${W.pardo.died}) brought the debate on Naturalism to Spain with <i>La cuestión palpitante</i> (${M.CUESTION}); ${W.pardo.what} appeared in ${W.pardo.year}.</p>
      <p>The dates of movements are approximate and they overlap: a writer can be Romantic in one poem and realist in another. On the exam you are asked to <i>relacionar el texto con su período o movimiento</i>, so learn the features of each, not just the years.</p>`,
    cam: { target: [ST.map, 0, 0.6], az: 0, el: 50, dist: 78 }, lit: 'works', look: {}, scene: 'map',
    fig: "Một thế kỷ văn học Tây Ban Nha",
  },
  {
    kicker: "2.C", title: "Chủ nghĩa Lãng mạn và cái siêu phàm", sub: "cái tôi, tự do, và thiên nhiên phản chiếu tâm hồn",
    body: `
      <p class="lede">Văn chương Lãng mạn bắt đầu với một con người cảm xúc mãnh liệt và nói “yo”. Thiên nhiên không còn là phông nền yên ả, có trật tự; nó hoang dã, bao la và đầy ý nghĩa, và vọng lại cảm xúc của người nói.</p>
      <p>Các đặc điểm cần nhận ra trong một văn bản Lãng mạn:</p>
      <ul>
        <li><b>El yo</b>: một giọng thơ ngôi thứ nhất (<i>voz poética</i>) mà cảm xúc của nó là đề tài.</li>
        <li><b>La naturaleza</b>: bão, biển, tàn tích, đêm. Thiên nhiên thường được nhân hóa (<i>prosopopeya</i>) và phản chiếu trạng thái bên trong của người nói.</li>
        <li><b>Lo sublime</b> (cái siêu phàm): vẻ đẹp pha lẫn nỗi kinh hoàng, một sức mạnh lớn đến mức vừa áp đảo vừa nâng người xem lên.</li>
        <li><b>La libertad</b>: tự do khỏi quy tắc, xã hội và hình thức; kẻ nổi loạn, kẻ ngoài vòng pháp luật, người lưu vong.</li>
        <li><b>Exclamaciones</b> và câu hỏi tu từ: cảm xúc xô vào cú pháp.</li>
      </ul>
      <p>Hình vẽ cho thấy mô hình trong bài thơ của Heredia. Hình người màu xanh là giọng thơ. Cơn bão đến, làm tối mặt trời và nhấn chìm đất, và người nói không trốn: ông vươn về phía nó. Cùng ý tưởng ấy có trong bức tranh mà khóa học ghép với bài thơ này, <i>El caminante sobre el mar de nubes</i> của Caspar David Friedrich (khoảng 1818), nơi một người đàn ông đơn độc đứng trên đỉnh núi phía trên biển sương mù.</p>
      <p>Trong kỳ thi, một văn bản Lãng mạn thường được đặt cạnh một văn bản muộn hơn. Hãy hỏi: cảm xúc của người nói là đề tài (Lãng mạn), hay thế giới được quan sát từ bên ngoài (hiện thực)?</p>
`,
    cam: { target: [ST.storm, 3.6, 0], az: -6, el: 10, dist: 52 }, lit: 'poeta', look: {}, scene: 'storm',
    fig: "Cái tôi trước cơn bão",
  },
  {
    kicker: "1.C", title: "Heredia, “En una tempestad”", sub: "hô ngữ, nhân hóa, và một giọng vươn lên",
    body: `
      <p class="lede">Bài thơ theo một cơn bão nhiệt đới từ hơi thở đầu tiên đến cơn thịnh nộ cực điểm, và cảm xúc của người nói lớn lên cùng nó, từ kính sợ đến ngây ngất đến những giọt nước mắt tôn thờ.</p>
      ${poem(M.TEMPESTAD_1, "José María Heredia, “En una tempestad” (1822), khổ đầu")}
      <p>Nó mở đầu bằng một <b><i>apóstrofe</i></b> (hô ngữ): người nói nói thẳng với cơn bão, “Huracán, huracán”, như với một người nghe được. Xuyên suốt, <b><i>prosopopeya</i></b> (nhân hóa) biến cơn bão thành một sinh thể: một “Gigante de los aires” với “manto aterrador y majestoso”, cánh tay vươn “de monte a monte”. Mặt trời cũng run rẩy và “vela en triste vapor su faz gloriosa”.</p>
      <p>Cơn bão cũng là cỗ xe của Thượng đế: “En las nubes retumba despeñado / El carro del Señor”. Con bò “llama la tempestad con sus bramidos” và những con chim “tiemblan y se esconden” cho thấy hai cách đáp lại: thách thức và sợ hãi. Người nói không chọn cách nào. Ở khổ cuối, ông quên “mundo vil y miserable” và được nâng lên:</p>
      ${poem(M.TEMPESTAD_8, "José María Heredia, “En una tempestad” (1822), khổ cuối")}
      <p>Hình thức hợp với nội dung. Bài thơ là một <i>silva</i>, các dòng bảy và mười một âm tiết (<i>heptasílabo</i> và <i>endecasílabo</i>) trộn tự do, trong những đoạn thơ có độ dài không đều, điều khóa học gọi là <i>poema no estrófico</i>. Các dòng dài ra và đứt quãng như những cơn gió giật. <b><i>Exclamaciones</i></b> và câu hỏi (“¿Al toro no miráis?”, “¿No le veis?”) kéo người đọc vào cảnh.</p>
      <p>Khóa học xếp bài thơ vào các chủ đề <i>la naturaleza y el ambiente</i>, <i>el individuo en su entorno</i> và <i>el tiempo y el espacio</i>. Bài luận so sánh văn bản của kỳ thi 2025 đặt một đoạn của nó cạnh “Lo fatal” của Rubén Darío, về chủ đề nội quan.</p>
      ${essay("Heredia convierte el huracán en un “Gigante de los aires” para que el yo poético, al enfrentarse a él, descubra en la naturaleza desatada la presencia de Dios y su propia grandeza.")}
`,
    cam: { target: [ST.storm + 1, 4.2, 0], az: 8, el: 8, dist: 42 }, lit: 'huracan', look: {}, scene: 'storm',
    fig: "Cơn bão và nhà thơ",
  },
  {
    kicker: "1.C", title: "Bécquer, Rima LIII", sub: "song song, điệp ngữ đầu câu và pie quebrado",
    body: `
      <p class="lede">Một người yêu nói với người phụ nữ đã rời bỏ mình. Mọi thứ khác sẽ trở lại, anh nói: những con én, cây kim ngân, thậm chí những lời yêu. Điều họ từng chia sẻ thì không.</p>
      ${poem(stanzas(M.RIMA, 4), "Gustavo Adolfo Bécquer, Rima LIII, <i>Rimas</i> (1871)")}
      ${listen([['A', M.RIMA.join('\n')]], { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p>Cấu trúc là một <b><i>paralelismo</i></b> (song song) trong ba cặp, như hình vẽ nối chúng. Các khổ 1, 3 và 5 bắt đầu bằng cùng một từ, “Volverán” (<b><i>anáfora</i></b>, điệp ngữ đầu câu), và hứa rằng thiên nhiên và tình yêu sẽ trở lại. Các khổ 2, 4 và 6 bắt đầu “Pero aquellas…” và kết “¡no volverán!”: những con én cụ thể đã “aprendieron nuestros nombres”, giọt sương “como lágrimas del día”. Cặp cuối chuyển từ thiên nhiên sang con người: ai đó có thể yêu nàng lần nữa, nhưng “¡Así no te querrán!”</p>
      <p>Nhịp thơ là <b><i>pie quebrado</i></b> (“bàn chân gãy”): ba dòng dài, rồi một dòng ngắn. Ba dòng đầu của mỗi khổ là <i>endecasílabo</i> (${M.METER.long} âm tiết); dòng thứ tư là <i>heptasílabo</i> (${M.METER.short}). Hãy đếm “Jugando llamarán”: ${M.SHORT_SYL.join('-')} là ${M.SHORT_SYL.length} âm tiết viết ra, và một dòng kết thúc ở âm tiết có trọng âm (<i>aguda</i>, “llamarán”) được tính thêm một, thành ${M.METER.short}. Dòng ngắn rơi xuống như một tiếng thở dài. Các dòng chẵn chung một <i>asonancia</i> á (colgar, llamarán; contemplar, volverán), tất cả đều có trọng âm ở cuối.</p>
      <p>Bécquer cũng dùng <b><i>hipérbaton</i></b> (đảo trật tự từ: “De tu jardín las tapias a escalar”), <b><i>encabalgamiento</i></b> (vắt dòng: “que el vuelo refrenaban / Tu hermosura y mi dicha a contemplar”) và những quãng ngừng kịch tính của “Esas… ¡no volverán!”</p>
      ${essay("El paralelismo de la Rima LIII enfrenta lo que vuelve, la naturaleza cíclica, con lo que no vuelve, el amor vivido, y así convierte la primavera en una prueba de la pérdida.")}
`,
    cam: { target: [ST.rima, 3.4, 0], az: 0, el: 6, dist: 62 }, lit: 'pairs', look: {}, scene: 'rima',
    fig: "Điều gì trở lại, và điều gì sẽ không",
  },
  {
    kicker: "2.E", title: "Chủ nghĩa Hiện thực và Tự nhiên", sub: "thế giới được quan sát, và những lực định hình một đời người",
    body: `
      <p class="lede">After mid-century, prose takes over. The realist novelist describes ordinary life in a specific place with exact detail, as if holding up a mirror. The naturalist goes further and treats the character almost as a case study.</p>
      <ul>
        <li><b>Realismo</b>: everyday settings, middle-class and working people, careful description (<i>descripción</i>), believable dialogue, an <i>narrador omnisciente</i> (omniscient narrator) who knows and judges.</li>
        <li><b>Naturalismo</b>: influenced by Émile Zola, it shows people shaped, even trapped, by <i>la herencia</i> (heredity) and <i>el medio</i> (environment): poverty, hard labour, violence, illness. Its descriptions dwell on the harsh and the ugly.</li>
        <li><b>Regionalismo</b>: many Spanish realists set their stories in one region and let its speech in (<i>regionalismos</i>). Pardo Bazán writes about her own Galicia.</li>
      </ul>
      <p>The figure shows the naturalist’s picture of a person: a red figure in a village, pressed on by blue forces, ${M.FORCES.map(f => f.es).join(', ')}. The character still chooses, but within narrow walls.</p>
      <p>Pardo Bazán, a devout Catholic, did not accept Zola’s full determinism; in <i>La cuestión palpitante</i> (${M.CUESTION}) she defended the method of observation while keeping free will. Her stories still show how much the setting decides.</p>
      <p>For the exam (relating a text to its historical and social context): when a passage dwells on poverty, work, money and brutal detail, and its narrator watches from above, think <i>realismo</i> or <i>naturalismo</i>.</p>`,
    cam: { target: [ST.medio, 1.4, 0], az: -10, el: 30, dist: 32 }, lit: 'fuerzas', look: {}, scene: 'medio',
    fig: "Một đời người bên trong các lực của nó",
  },
  {
    kicker: "1.B", title: "Pardo Bazán, “Las medias rojas”", sub: "một biểu tượng, một cú đánh, và một cánh cửa đóng",
    body: `
      <p class="lede">Ildara, một cô gái nông dân trẻ xứ Galicia, định di cư sang châu Mỹ. Cha cô, tío Clodio, để ý thấy cô đi tất đỏ và đoán ra tiền từ đâu.</p>
      ${prose(["Sin duda la leña estaba húmeda de tanto llover la semana entera, y ardía mal, soltando una humareda acre; pero el labriego no reparaba: al humo ¡bah!, estaba él bien hecho desde niño. Como Ildara se inclinase para soplar y activar la llama, observó el viejo cosa más insólita: algo de color vivo, que emergía de las remendadas y encharcadas sayas de la moza… Una pierna robusta, aprisionada en una media roja, de algodón…"],
        "Emilia Pardo Bazán, “Las medias rojas” (1914)")}
      <p>Đôi tất là <b>biểu tượng</b> của truyện. Màu đỏ trên nền bùn và khói, chúng tượng trưng cho hư vinh, tuổi trẻ, thành phố và châu Mỹ: cuộc sống rộng lớn hơn mà Ildara muốn. Chúng được mua bằng năm peso “de señal” mà người môi giới di cư (<i>el gancho</i>) ứng trước cho cô. Hãy chú ý từ “aprisionada”: ngay cả chiếc tất cũng giữ chân cô làm tù nhân.</p>
      <p>Người cha đánh cô, với cơn thịnh nộ của một người thà thấy con chết “antes que verla marchar, dejándole a él solo”. Một cú đánh làm bong võng mạc của cô. Cái kết lạnh lùng và chính xác: “Y nunca más el barco la recibió en sus concavidades”, vì “Los que allá vayan, han de ir sanos, válidos, y las mujeres, con sus ojos alumbrando y su dentadura completa…”</p>
      <p>Các thuật ngữ của CED đang vận hành ở đây:</p>
      <ul>
        <li><b><i>Narrador omnisciente</i></b>: người kể đi vào cả hai tâm trí, giấc mơ của Ildara về một vùng đất “donde el oro rueda por las calles” và nỗi sợ bị bỏ lại một mình của người cha, và thuật lại bạo lực không bình luận.</li>
        <li><b><i>Diálogo</i></b> với <b><i>regionalismos</i></b>: “¿Qué novidá es ésa?”, “la hirmán del abade”, “no se las debo a ninguén”, các từ Galicia trong lời nói tiếng Tây Ban Nha.</li>
        <li><b><i>Ambiente</i></b> và <b><i>atmósfera</i></b>: gỗ ẩm, khói cay, cái nồi đen; <b><i>prosopopeya</i></b> trong ngọn lửa “lamedora de la negra panza del pote”.</li>
        <li><b><i>Sinestesia</i></b>: sau cú đánh cô thấy “miles de puntos brillantes … sobre un negro terciopeloso”, ánh sáng và xúc giác hòa lẫn.</li>
      </ul>
      <p>Các chủ đề của nó trong khóa học là <i>la construcción del género</i> (con gái như sức lao động của cha, thân thể người phụ nữ như vốn liếng duy nhất) và <i>las divisiones socioeconómicas</i>.</p>
      ${essay("En “Las medias rojas”, las medias simbolizan el deseo de Ildara de escapar; el golpe del padre convierte ese símbolo de libertad en la causa de su encierro definitivo.")}
`,
    cam: { target: [ST.medias - 1, 1.4, 0], az: 4, el: 14, dist: 38 }, lit: 'ildara', look: {}, scene: 'medias',
    fig: "Đôi tất đỏ",
  },
  {
    kicker: "2.E", title: "Galicia và những con tàu sang châu Mỹ", sub: "bối cảnh đằng sau câu chuyện",
    body: `
      <p class="lede">Ildara’s dream was a common one. From the late nineteenth century into the twentieth, hundreds of thousands of Galicians emigrated to the Americas, above all to Cuba and Argentina, through the ports of Vigo and A Coruña.</p>
      <p>Galicia was a land of small rented plots, large families and little industry. Young people left, and the men and women who stayed behind worked the land alone. Agents (<i>ganchos</i>) recruited emigrants and advanced the fare against future wages. In Buenos Aires and Havana, “gallego” came to be used for any Spaniard.</p>
      <p>This is the social context the story assumes. Tío Clodio is a widower “casi imposibilitado de cultivar la tierra que llevaba en arriendo”; his daughter is his labour and his company. Her plan is not a whim but the path “tanto de su parroquia y de las parroquias circunvecinas” had taken. The narrator calls the father’s love for his land “un cariño maquinal, absurdo”: the land holds him as he holds her.</p>
      <p>The figure follows the ships out of Galicia (blue) toward Havana and Buenos Aires. One red figure stays. The emigrants had to be “sanos, válidos”; the father’s blow has made sure his daughter is not.</p>
      <p>On the exam, a question on context asks how a text “refleja” a historical or social reality. Here: rural poverty, emigration, and a patriarchal family in which a daughter cannot leave without her father’s consent until she comes of age (“Cumplida la mayor edad, libre de la autoridad paterna”).</p>`,
    cam: { target: [ST.barco, 0, 1.6], az: 0, el: 55, dist: 74 }, lit: 'rutas', look: {}, scene: 'barco',
    fig: "Rời khỏi Galicia",
  },
  {
    kicker: "3.A", title: "Viết bài so sánh văn bản", sub: "một văn bản bắt buộc, một văn bản mới, một chủ đề và một thủ pháp ở mỗi bài",
    body: `
      <p class="lede">Câu 4 của kỳ thi là bài luận so sánh văn bản: ${M.EXAM.q4Min} phút, ${M.EXAM.q4Points} điểm (nội dung và ngôn ngữ, mỗi phần 1–5), viết bằng tiếng Tây Ban Nha. Một văn bản nằm trong danh sách bắt buộc; văn bản kia là mới với bạn.</p>
      <p>Giả sử đề bài viết: <i lang="es">Compara cómo se desarrolla el tema de la relación entre el individuo y la naturaleza en el fragmento de “En una tempestad” de José María Heredia y en el fragmento de “Canción del pirata” de José de Espronceda.</i></p>
      ${poem(M.PIRATA, "José de Espronceda, “Canción del pirata” (1835), điệp khúc")}
      <p>Lập kế hoạch trong ba bước, như hình vẽ dựng lên:</p>
      <ol>
        <li><b>Một thủ pháp trong Văn bản 1</b> (đỏ): <i>apóstrofe</i> “¡Sublime tempestad!” biến cơn bão thành một hiện diện mà người nói gọi và hòa vào; ông vươn lên “al trono del Señor”.</li>
        <li><b>Một thủ pháp trong Văn bản 2</b> (xanh): <i>anáfora</i> “Que es mi … / Que es mi …” và danh sách (<i>enumeración</i>) những thứ tên cướp biển sở hữu: tàu, tự do, sức mạnh, gió, biển. Hắn không sở hữu gì ngoài thiên nhiên và tự do.</li>
        <li><b>Sự so sánh</b>: cả hai đều Lãng mạn: cái tôi tìm thấy mái nhà thật của mình trong thiên nhiên hoang dã, chống lại xã hội (“mundo vil” ở Heredia; không luật nào ngoài “la fuerza y el viento” ở Espronceda). Điểm khác: tự do của Heredia là sự ngây ngất tôn giáo; tự do của Espronceda là nổi loạn chống mọi luật lệ.</li>
      </ol>
      <p>Điều giành được điểm nội dung cao nhất (5): một sự so sánh tường minh, với ví dụ phù hợp từ cả hai văn bản, phân tích ít nhất một thủ pháp ở mỗi bài, tổ chức quanh một luận điểm. Mô tả lần lượt từng bài thơ mà không so sánh chúng thì dừng ở 3.</p>
      ${essay("Tanto Heredia como Espronceda presentan a un yo romántico que se libera en la naturaleza salvaje, pero mientras el apóstrofe de Heredia lo eleva hacia Dios, la anáfora de Espronceda lo afirma como rebelde sin más ley que el viento.")}
`,
    cam: { target: [ST.compare, 2.4, 0], az: 0, el: 6, dist: 58 }, lit: 'tema', look: {}, scene: 'compare',
    fig: "Hai văn bản, một chủ đề",
  },
];

export const PLATES = {
  places: { text: "Nơi ba nhà văn sống và viết: vùng Caribe và Mexico, Andalucía và Madrid, Galicia.", facts: () => M.WORKS.map(w => [w.who, w.place]) },
  periods: { text: "Ba trào lưu, với các mốc thời gian ước chừng: chúng chồng lên nhau, và một nhà văn có thể thuộc nhiều hơn một.", facts: () => M.PERIODS.map(p => [p.name, `khoảng ${p.a}–${p.b}`]) },
  works: { text: "Ba tác phẩm bắt buộc của đơn vị, theo năm xuất bản lần đầu.", facts: () => M.WORKS.map(w => [w.what, `${w.year}`]) },
  land: { text: "Vùng đất, những ngọn đồi, con bò rống lên với cơn bão và những con chim trốn nó.", facts: () => [["con bò", 'defiance'], ["những con chim", 'fear']] },
  sky: { text: "Mặt trời, bị che: “Luz fúnebre y sombría, / Que no es noche ni día”.", facts: s => [['light', `${Math.round(100 * (1 - 0.8 * M.stormU(M.U(s, 'storm')).dark))}%`]] },
  huracan: { text: "Cơn bão, được hô gọi và nhân hóa: một gã khổng lồ có áo choàng và cánh tay, cỗ xe của Thượng đế trong mây.", facts: () => [['devices', "apóstrofe, prosopopeya"], ['form', `một silva gồm ${M.STORM_LINES} dòng`]] },
  poeta: { text: "Giọng thơ: không sợ mà ngây ngất, được nâng “al trono del Señor”, khóc khi tôn thờ.", facts: s => [['now', M.stormU(M.U(s, 'storm')).rise > 0.5 ? 'rising' : 'watching']] },
  rima: { text: "Rima LIII thành sáu khổ bốn dòng: mỗi khổ “Volverán” được đáp bằng một khổ “Pero aquellas”.", facts: () => [['stanzas', `${M.RIMA_SIZES.length}`], ['lines', `${M.RIMA.length}`]] },
  pairs: { text: "Sự song song: điều trở lại (xanh) và điều sẽ không (đỏ), ba lần.", facts: () => [['1', 'swallows'], ['2', 'honeysuckle'], ['3', "những lời yêu"]] },
  meter: { text: "Mỗi khổ: ba endecasílabo và một heptasílabo, pie quebrado. Vần cuối aguda được tính thêm một âm tiết.", facts: () => [["dòng dài", `${M.METER.long}`], ["dòng ngắn", `${M.SHORT_SYL.length} + 1 = ${M.METER.short}`], ['rhyme', "vần nguyên âm á, các dòng chẵn"]] },
  golondrinas: { text: "Những con én trở lại mỗi mùa xuân; “aquellas”, những con biết tên đôi tình nhân, thì không bao giờ.", facts: () => [['return', `${M.SWALLOWS}`], ['gone', `${M.GONE}`]] },
  aldea: { text: "Môi trường, được quan sát như nó vốn có: đề tài của nhà hiện thực.", facts: () => [['method', "quan sát, chi tiết"]] },
  persona: { text: "Nhân vật của nhà tự nhiên chủ nghĩa, bị định hình bởi những gì đè lên nó.", facts: () => [['free?', "trong những giới hạn hẹp"]] },
  fuerzas: { text: "Các lực của chủ nghĩa tự nhiên.", facts: () => M.FORCES.map(f => [f.es, f.name]) },
  cocina: { text: "Căn bếp: gỗ ẩm, khói cay, cái nồi đen. Bối cảnh kể ra cái nghèo.", facts: () => [['atmósfera', "khói, ẩm, tối"]] },
  ildara: { text: "Ildara: trẻ, xinh, dành dụm cho con tàu. Đôi tất đỏ tố cáo cô.", facts: s => [["đôi tất", `từ ${M.PESOS} peso “de señal”`], ['now', M.mediasU(M.U(s, 'medias')).hurt > 0.5 ? "mù một mắt" : "định rời đi"]] },
  clodio: { text: "Tío Clodio: một người góa làm ruộng thuê, thà làm con gái tàn tật còn hơn bị bỏ lại một mình.", facts: () => [["ông nói", "“¡Cluecas andan las gallinas que no ponen!”"]] },
  barco: { text: "Con tàu sang châu Mỹ: nó chỉ nhận người khỏe mạnh.", facts: () => [['condition', "“sanos, válidos”"]] },
  galicia: { text: "Galicia, góc tây bắc của Tây Ban Nha: những trang trại thuê nhỏ và biển hướng ra châu Mỹ.", facts: () => M.PORTS.map(q => ['port', q.name]) },
  rutas: { text: "Các tuyến của những con tàu di cư đến Cuba và Argentina.", facts: () => M.DEST.map(d => ['to', d.name]) },
  emigrantes: { text: "Những người di cư (một hình ảnh, không phải số đếm): người trẻ rời các giáo xứ của Galicia.", facts: () => [['who', "những người khỏe mạnh"]] },
  quedada: { text: "Ildara ở lại: cái kết của truyện, đặt cạnh cả một thế hệ đã ra đi.", facts: () => [['why', "võng mạc bị bong"]] },
  heredia: { text: "Văn bản 1, bắt buộc: khổ cuối của “En una tempestad”. Màu đỏ: hô ngữ và sự vươn lên của người nói.", facts: () => [['device', 'apóstrofe'], ["tự do như", "hợp nhất với Thượng đế"]] },
  espronceda: { text: "Văn bản 2, không nằm trong danh sách: điệp khúc của “Canción del pirata”. Màu xanh: điệp ngữ đầu câu.", facts: () => [['device', "anáfora, enumeración"], ["tự do như", 'rebellion']] },
  tema: { text: "Chủ đề hai văn bản chung, dựng từ một thủ pháp ở mỗi bài: sự so sánh chính là bài luận.", facts: () => [['score', `nội dung 1–5 + ngôn ngữ 1–5 = ${M.EXAM.q4Points}`]] },
};
