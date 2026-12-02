// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and line comes from model.js. Every quotation is public domain, copied from the source
// named beside it: Don Quijote from Project Gutenberg's text (https://www.gutenberg.org/ebooks/2000), the poems and
// El burlador from es.wikisource.org (El_burlador_de_Sevilla/Acto_II and Acto_III).
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/vi/js/speech.js';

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
    kicker: "Chương 3", title: "El siglo XVII", sub: "Baroque: sự vỡ mộng, sự dí dỏm và Don Quijote",
    body: `
      <p class="lede">Vào những năm 1600, Tây Ban Nha vẫn cai trị đế chế lớn nhất thế giới, và biết rằng mình đang đánh mất quyền kiểm soát. Các nhà văn của nó biến nhận thức ấy thành một nghệ thuật của ${term('desengaño', "sự vỡ mộng, khoảnh khắc đôi mắt mở ra")}: vẻ đẹp tàn phai, vinh quang sụp đổ, và thế giới là một phông sân khấu che giấu cái chết.</p>
      <p>Hình cho thấy đế chế mà thế kỷ này viết từ đó. Triều đình ở Madrid; Sevilla là cảng của vùng Indies, nơi hạm đội căng buồm đi Veracruz và trở về với bạc; Ciudad de México là thủ đô của Tân Tây Ban Nha, nơi Sor Juana Inés de la Cruz viết trong một tu viện. Tiền bạc chảy về, và những thất bại cũng vậy: Armada năm ${M.DESENGANO_YEARS[0]}, các cuộc nổi dậy của Bồ Đào Nha và Catalonia năm ${M.DESENGANO_YEARS[1]}, Rocroi năm ${M.DESENGANO_YEARS[2]}.</p>
      <p>Đây là ${term("Barroco", "Baroque")}, và nó có hai phong cách. ${term("Culteranismo", 'cultism')}, của Góngora, chất đống các từ gốc Latin, ${term('hipérbaton', "đảo trật tự từ")} và những hình ảnh rực rỡ. ${term("Conceptismo", 'conceptism')}, của Quevedo, nén ý tưởng vào chơi chữ và nghịch lý. Cả hai đẩy các thể loại Phục hưng của Chủ đề 2 (sonnet, ${term("carpe diem", "hãy tận hưởng ngày hôm nay")}) đến cực điểm, và cả hai kết thúc bằng cùng một bài học.</p>
      <p>Năm tác phẩm bắt buộc của chủ đề, theo thứ tự xuất hiện: Soneto CLXVI của Góngora (${yr("Góngora")}); <i>Don Quijote</i> (phần một ${M.QUIJOTE.part1}, phần hai ${M.QUIJOTE.part2}); Salmo XVII của Quevedo (viết năm ${yr("Quevedo")}, in năm ${M.QUEVEDO_PRINTED}); <i>El burlador de Sevilla</i> của Tirso de Molina (in năm ${yr("Tirso de Molina")}); các redondilla “Hombres necios que acusáis” của Sor Juana (in năm ${yr('Sor Juana')}).</p>
      <p>Trong bài thi, đây là chủ đề lớn nhất trong tám chủ đề, và là chủ đề hay được hỏi nhất theo thời kỳ. Trong phần Giải thích văn bản (câu hỏi 1), bạn phải nêu tên tác giả và thời kỳ của một đoạn trích mà không được cho biết: “el Barroco” hoặc “el Siglo de Oro” cho các tác phẩm này, với ${term('desengaño', 'disillusion')} và trò chơi giữa vẻ ngoài và thực tại làm bằng chứng.</p>`,
    cam: { target: [ST.map, 0, -1.6], az: 0, el: 50, dist: 62 }, lit: 'spain', look: {}, scene: 'map',
    fig: "Một đế chế, và thế kỷ của nó",
  },
  {
    kicker: "2.C", title: "Từ Garcilaso đến Góngora", sub: "cùng một carpe diem, tối tăm hơn nửa thế kỷ",
    body: `
      <p class="lede">Soneto CLXVI của Góngora viết lại Soneto XXIII của Garcilaso từ Chủ đề 2. Kế hoạch giống nhau; cái kết thì không. Đọc chúng cạnh nhau là cách nhanh nhất để thấy điều gì thay đổi từ Phục hưng sang Baroque.</p>
      ${poem(sonnet(M.GARCILASO), "Garcilaso de la Vega, Soneto XXIII (trước 1536; in năm 1543)")}
      ${poem(sonnet(M.GONGORA), `Luis de Góngora, Soneto CLXVI (${yr("Góngora")})`)}
      <p>Cả hai đều là ${term('sonetos', 'sonnets')}: mười bốn ${term('endecasílabos', "câu thơ mười một âm tiết")} trong hai ${term('cuartetos', 'quatrains')} và hai ${term('tercetos', 'tercets')}, các khổ bốn câu gieo vần ABBA ABBA (${term("rima consonante", "vần đầy đủ")}). Cả hai dành các khổ bốn câu cho vẻ đẹp của một người phụ nữ trẻ, trong màu sắc của chân dung thời Phục hưng: hoa hồng và hoa huệ, mái tóc vàng, chiếc cổ trắng. Cả hai chuyển ở câu 9 sang một mệnh lệnh: “coged … el dulce fruto” của Garcilaso, “goza” của Góngora. Đó là ${term("carpe diem", "hãy tận hưởng ngày hôm nay")}.</p>
      <p>Giờ là phần kết. Thời gian của Garcilaso là một mùa: tuyết sẽ phủ “la hermosa cumbre”, hoa hồng sẽ tàn, nhưng “por no hacer mudanza en su costumbre”: thay đổi là thói quen của tự nhiên, và mùa xuân sẽ trở lại. Thời gian của Góngora kết thúc ở nấm mồ. Người phụ nữ và mọi kho báu của nàng sẽ hóa không chỉ thành mái tóc bạc và một đóa violet bị cắt mà còn “en tierra, en humo, en polvo, en sombra, en nada”. Bài thơ Phục hưng thúc giục niềm vui; bài thơ Baroque thúc giục nó trong khi nhìn chằm chằm vào một chiếc đầu lâu. Sự chuyển dịch ấy, từ ${term("carpe diem", "hãy tận hưởng ngày hôm nay")} sang ${term("memento mori", "hãy nhớ rằng bạn sẽ chết")}, là ${term('desengaño', 'disillusion')} của Baroque.</p>
      <p>Bài thi thường ghép các bài thơ này. CED liệt kê mỗi bài là tác phẩm so sánh của bài kia, cùng với Salmo XVII của Quevedo và “En perseguirme, mundo, ¿qué interesas?” của Sor Juana.</p>
      ${essay("Mientras que Garcilaso confía en el ciclo de la naturaleza, Góngora convierte el mismo carpe diem en un memento mori: la belleza no se marchita para renacer, sino que acaba “en nada”.")}`,
    cam: { target: [ST.sonnets, 2.6, 0], az: 0, el: 10, dist: 56 }, lit: 'gongorasonnet', look: {}, scene: 'sonnets',
    fig: "Hai bài sonnet, hai cái kết",
  },
  {
    kicker: "1.C", title: "Gradación của Góngora", sub: "bốn cuộc thi thắng, và năm từ về hư không",
    body: `
      <p class="lede">Góngora dựng bài thơ như một loạt cuộc thi mà người phụ nữ thắng, rồi lấy đi mọi giải thưởng trong một câu. Theo dõi cấu trúc và bạn có ý nghĩa.</p>
      <p>${listen([['A', M.GONGORA.join(' ')]], { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}</p>
      <p>Các khổ bốn câu là bốn mệnh đề ${term('mientras', 'while')} (một ${term('anáfora', 'anaphora')}: cùng một từ mở đầu hết câu này đến câu khác), mỗi mệnh đề là một cuộc thi. Mái tóc của nàng thắng vàng, thứ “relumbra en vano”; vầng trán nàng thắng hoa huệ; đôi môi nàng thu hút nhiều ánh mắt hơn hoa cẩm chướng; chiếc cổ nàng thắng pha lê lấp lánh. Mỗi phép so sánh là một ${term('metáfora', 'metaphor')} của chân dung kiểu Petrarca, và mỗi phép là một ${term('hipérbole', 'hyperbole')}.</p>
      <p>Câu 9 gom bốn phần cơ thể của nàng trong một hơi, “goza cuello, cabello, labio, y frente”, và câu 11 gom bốn kho báu, “oro, lilio, clavel, cristal luciente”. Phép liệt kê ấy là một ${term('enumeración', 'enumeration')} không có “và” giữa các mục (${term('asíndeton', 'asyndeton')}), và nó ghép mỗi phần cơ thể với kho báu của nó theo thứ tự ngược: ${term('correlación', 'correlation')} của bài thơ gập lại chính nó.</p>
      <p>Rồi câu cuối, ${term('gradación', 'climax')}: “en tierra, en humo, en polvo, en sombra, en nada”. Mỗi từ kém chắc chắn hơn từ trước: đất, khói, bụi, bóng, hư không. Hình cũng đếm nó như một câu thơ: mười một âm tiết khi các nguyên âm giữa các từ được nối lại (${term('sinalefa', 'synalepha')}: “tie-<b>rraen</b>”, “hu-<b>moen</b>”), với trọng âm ở các âm tiết ${M.LAST_STRESS.join(', ')}, nên câu thơ bước đều xuống từ cuối cùng.</p>
      <p>${term('hipérbaton', 'hyperbaton')} của những câu đầu (“Mientras por competir con tu cabello / oro bruñido al sol relumbra en vano”, nơi chủ ngữ, “oro”, đến sau mục đích) là dấu ấn của culteranismo. Hãy gọi tên nó và nói nó làm gì: nó trì hoãn vàng, nên mái tóc thắng trước khi vàng xuất hiện.</p>
      ${essay("La gradación final, “en tierra, en humo, en polvo, en sombra, en nada”, deshace en cinco palabras la belleza que los cuartetos habían construido verso a verso.")}`,
    cam: { target: [ST.gongora, 1.4, 0.4], az: 0, el: 22, dist: 48 }, lit: 'gradacion', look: {}, scene: 'gongora',
    fig: "Vẻ đẹp làm lu mờ kho báu; rồi hư không",
  },
  {
    kicker: "1.B", title: "Quevedo, Salmo XVII", sub: "tường, cánh đồng, nhà, kiếm: mỗi thứ là một lời nhắc về cái chết",
    body: `
      <p class="lede">Bài sonnet của Quevedo là một cuộc đi từ ngoài vào trong, từ các bức tường của đất nước đến bàn tay của chính ông, và ở mỗi bước ông tìm thấy cùng một điều.</p>
      ${poem(sonnet(M.QUEVEDO), `Francisco de Quevedo, Salmo XVII, <i>Heráclito cristiano</i> (${yr("Quevedo")}; in trong <i>El Parnaso español</i>, ${M.QUEVEDO_PRINTED})`)}
      <p>Cấu trúc là một hành trình qua bốn nơi, mỗi nơi mở đầu bằng một động từ chuyển động hoặc nhìn: “Miré los muros”, “Salime al campo”, “Entré en mi casa”, và cuối cùng là thanh kiếm của ông. Các bức tường của tổ quốc, từng vững chắc, là “desmoronados” (đổ nát). Ngoài cánh đồng, mặt trời uống những dòng suối băng tan, và đàn gia súc than phiền vì bóng núi đã đánh cắp ánh sáng ban ngày. Trong nhà ông mọi thứ là “despojos” (tàn tích), và cây gậy đi bộ của ông “más corvo y menos fuerte”. Cuối cùng, thanh kiếm của ông, “vencida de la edad”.</p>
      <p>Chủ đề mà CED nêu là ${term("el tiempo y el espacio", "thời gian và không gian")}: ${term("memento mori", "hãy nhớ rằng bạn sẽ chết")}. Các nơi thu nhỏ từ quốc gia đến thân thể, và ${term('enumeración', 'enumeration')} các tàn tích trở thành một lập luận: nếu tường, đất, nhà và kiếm đều già đi, thì con người cũng vậy. Khổ ba câu kết biến nó thành một quy luật phổ quát: “y no hallé cosa en que poner los ojos / que no fuese recuerdo de la muerte”.</p>
      <p>Người đọc từ lâu đã nghe sự suy tàn của Tây Ban Nha trong câu đầu: “la patria mía” vừa là nơi sinh vừa là đất nước của ông, và các bức tường của nó đổ “de la carrera de la edad cansados”. Cách đọc kép ấy, bản thân và đế chế cùng già đi, là bối cảnh Baroque bạn sẽ mang vào một bài luận. ${term('hipérbaton', "trật tự đảo")} của “de anciana habitación era despojos” và ${term('metáfora', 'metaphor')} của mặt trời “bebía / los arroyos” là các thủ pháp mà CED liệt kê cho nó.</p>
      ${essay("Quevedo recorre el espacio de lo público a lo íntimo (los muros, el campo, la casa, la espada) para mostrar que el paso del tiempo no perdona ni a la patria ni al yo.")}`,
    cam: { target: [ST.quevedo - 3, 2.0, -0.6], az: 0, el: 18, dist: 60 }, lit: 'muerte', look: {}, scene: 'quevedo',
    fig: "Mọi thứ ông thấy đều nhắc ông về cái chết",
  },
  {
    kicker: "1.D", title: "Sor Juana, “Hombres necios que acusáis”", sub: "redondillas chống lại tiêu chuẩn kép",
    body: `
      <p class="lede">Sor Juana Inés de la Cruz, một nữ tu dòng San Jerónimo ở Ciudad de México và là nhà thơ vĩ đại nhất của Tân Tây Ban Nha, quay sự dí dỏm của Baroque vào những người đàn ông phán xét phụ nữ.</p>
      ${poem([...M.SOR_OPEN, '', ...M.SOR_TAIL, '', ...M.SOR_PAGA], `Sor Juana Inés de la Cruz, “Hombres necios que acusáis”, <i>Inundación castálida</i> (${yr('Sor Juana')}); các khổ 1, 8 và 14 trong ${M.REDONDILLAS}`)}
      <p>Bài thơ có ${M.REDONDILLAS} ${term('redondillas', "các khổ bốn câu tám âm tiết gieo vần abba")}. ${term('octosílabo', "câu thơ tám âm tiết")} là nhịp của thơ dân gian Tây Ban Nha, và hình đếm câu đầu tiên: “Hom-bres-ne-cios-quea-cu-sáis” là bảy âm khi “que a” nối lại, cộng một vì câu kết thúc ở âm tiết nhấn (${term("verso agudo", "câu thơ kết thúc bằng một âm nhấn")}): tám.</p>
      <p>${term("voz poética", "giọng thơ")} nói thẳng với những người đàn ông, ở dạng ${term('vosotros', "các bạn")}, và buộc tội những kẻ buộc tội: họ là “la ocasión / de lo mismo que culpáis”. Mỗi khổ là một cái bẫy nhỏ. Người phụ nữ từ chối họ “es ingrata”; người chấp nhận “es liviana”, nên “Opinión, ninguna gana”. Cán cân trong hình luôn nghiêng chống lại nàng, cho đến khi bài thơ đảo ngược câu hỏi.</p>
      <p>Các thủ pháp mà CED liệt kê là ${term('paradoja', 'paradox')}, ${term('antítesis', 'antithesis')} và trên hết là ${term('retruécano', "phép đảo ngữ chéo, các từ lặp lại theo thứ tự ngược")}: “la que peca por la paga / o el que paga por pecar”. Đảo ngược các từ là đảo ngược lỗi. Các chủ đề là ${term("la construcción del género", "sự kiến tạo giới")}, ${term("el machismo", 'machismo')} và ${term("el sistema patriarcal", "hệ thống phụ quyền")}; CED ghép bài thơ với <i>El burlador de Sevilla</i> và Julia de Burgos.</p>
      ${essay("Con retruécanos y antítesis, Sor Juana demuestra que la lógica de los “hombres necios” se contradice sola: condenan en la mujer lo que ellos mismos provocan.")}`,
    cam: { target: [ST.sorjuana - 2.4, 2.4, 0.6], az: 0, el: 14, dist: 46 }, lit: 'balanza', look: {}, scene: 'sorjuana',
    fig: "Cán cân luôn nghiêng chống lại nàng",
  },
  {
    kicker: "2.C", title: "Don Quijote I.1–5: người đọc trở thành hiệp sĩ", sub: "sự nhại các sách hiệp sĩ",
    body: `
      <p class="lede">Cervantes mở đầu cuốn tiểu thuyết hiện đại đầu tiên bằng một người đàn ông bị hủy hoại vì đọc sách. Trò đùa nhắm vào ${term("libros de caballerías", "sách hiệp sĩ")}, những cuốn bán chạy nhất của thế kỷ 1500, và nó trở thành nhiều hơn thế.</p>
      ${prose(["En un lugar de la Mancha, de cuyo nombre no quiero acordarme, no ha mucho tiempo que vivía un hidalgo de los de lanza en astillero, adarga antigua, rocín flaco y galgo corredor.",
        "En resolución, él se enfrascó tanto en su letura, que se le pasaban las noches leyendo de claro en claro, y los días de turbio en turbio; y así, del poco dormir y del mucho leer, se le secó el celebro, de manera que vino a perder el juicio."],
        `Miguel de Cervantes, <i>Don Quijote de la Mancha</i>, primera parte, capítulo 1 (${M.QUIJOTE.part1})`)}
      <p>${term('hidalgo', "quý tộc nhỏ")} nghèo (các bữa ăn tiêu hết phần lớn thu nhập), khoảng ${M.QUIJOTE.age} tuổi, và nhàn rỗi. Ông bán đất nông nghiệp để mua sách, đọc cho đến khi não khô cạn, và quyết định trở thành một ${term("caballero andante", 'knight-errant')}. Ông chà sạch bộ giáp của ông cố, làm một chiếc mũ che mặt bằng bìa cứng, mất ${M.RENAME[0].days} ngày để đặt tên cho con ngựa gầy là Rocinante và ${M.RENAME[1].days} ngày để đặt tên cho mình là “don Quijote de la Mancha”, và chọn một cô gái nông trại, Aldonza Lorenzo, làm tiểu thư Dulcinea del Toboso của mình.</p>
      <p>Các chương 2–5 đưa ông ra đường. Một quán trọ thành lâu đài, gái điếm thành quý bà, và chủ quán phong ông làm hiệp sĩ trong một nghi lễ giả (ch. 3). Ông “giải cứu” cậu bé Andrés, người bị đánh nặng hơn khi ông rời đi (ch. 4), và chính ông bị một người đánh la của thương nhân đánh và được chở về nhà trên lưng con lừa của người hàng xóm, đọc các bài ballad (ch. 5).</p>
      <p>Các thuật ngữ của CED là ${term('parodia', 'parody')} và ${term('sátira', 'satire')} (phong cách hiệp sĩ bị bắt chước để chế giễu: “La razón de la sinrazón que a mi razón se hace…”), ${term('intertextualidad', 'intertextuality')} (Amadís de Gaula, tác phẩm so sánh, có ở khắp nơi), và ${term('antihéroe', 'anti-hero')}. Ngay cả người kể chuyện cũng trơn tuột từ dòng đầu: ông sẽ không nhớ tên làng, và tên thật của nhân vật là Quijada, Quesada hoặc Quejana, “que en esto hay alguna diferencia en los autores”.</p>`,
    cam: { target: [ST.books + 0.4, 1.2, 0.4], az: -8, el: 18, dist: 30 }, lit: 'hidalgo', look: {}, scene: 'books',
    fig: "Sách vào, hiệp sĩ ra",
  },
  {
    kicker: "1.D", title: "Don Quijote I.8: những chiếc cối xay gió", sub: "một cánh đồng, hai cách nhìn",
    body: `
      <p class="lede">Cảnh nổi tiếng nhất của văn học Tây Ban Nha là một cuộc tranh luận về điều có ở đó.</p>
      ${prose(["— Mire vuestra merced —respondió Sancho— que aquellos que allí se parecen no son gigantes, sino molinos de viento, y lo que en ellos parecen brazos son las aspas, que, volteadas del viento, hacen andar la piedra del molino.",
        "— Bien parece —respondió don Quijote— que no estás cursado en esto de las aventuras: ellos son gigantes; y si tienes miedo, quítate de ahí, y ponte en oración en el espacio que yo voy a entrar con ellos en fiera y desigual batalla."],
        "Cervantes, <i>Don Quijote</i>, primera parte, capítulo 8")}
      <p>Don Quijote thấy ${M.MILLS.seen} “desaforados gigantes” với những cánh tay “de casi dos leguas”; Sancho, người cận vệ mới của ông, thấy những cối xay gió. Đoạn đối thoại đặt hai ${term('perspectivas', "các quan điểm")} cạnh nhau, và người kể chuyện để người đọc thấy cả hai: gió làm quay một cánh quạt, ngọn giáo vỡ, hiệp sĩ lăn “muy maltrecho por el campo”.</p>
      <p>Hãy xem điều xảy ra sau cú ngã. Don Quijote không từ bỏ tầm nhìn của mình; ông giải thích bằng chứng cho qua. Phù thủy Frestón, kẻ đã đánh cắp thư viện của ông, “ha vuelto estos gigantes en molinos por quitarme la gloria de su vencimiento”. Thực tại phải uốn mình cho khớp với cuốn sách trong đầu ông. Đó là chủ đề lớn của cuốn tiểu thuyết, ${term("la construcción de la realidad", "sự kiến tạo thực tại")}, và là lý do <i>Don Quijote</i> thuộc về Baroque: vẻ ngoài và thực tại, ${term('engaño', 'deception')} và ${term('desengaño', 'disillusion')}.</p>
      <p>Sancho là ${term('contrapunto', 'counterpoint')}: thực tế, hay đói, một nông dân nói bằng tục ngữ. Qua cuốn tiểu thuyết, hai người đổi chỗ cho nhau đôi chút (các nhà phê bình gọi là “quijotización de Sancho” và “sanchificación de don Quijote”), nhưng ở đây sự tương phản rõ ràng, và sự hài hước dựa vào nó.</p>
      ${essay("El episodio de los molinos opone dos perspectivas, la del caballero que impone sus libros a la realidad y la del escudero que la ve como es, y deja que el lector juzgue entre ellas.")}`,
    cam: { target: [ST.molinos + 1, 1.8, 0], az: -6, el: 16, dist: 64 }, lit: 'molinosgigantes', look: {}, scene: 'molinos',
    fig: "Cối xay gió hay gã khổng lồ",
  },
  {
    kicker: "1.E", title: "Don Quijote I.9: Cide Hamete Benengeli", sub: "siêu hư cấu: ai đang kể câu chuyện này?",
    body: `
      <p class="lede">Chương 8 kết thúc giữa chừng: don Quijote và một người cận vệ xứ Biscay, gươm giơ lên, và người kể chuyện dừng lại vì nguồn của ông cạn. Chương 9 kể phần còn lại được tìm thấy thế nào.</p>
      ${prose(["Estando yo un día en el Alcaná de Toledo, llegó un muchacho a vender unos cartapacios y papeles viejos a un sedero; y, como yo soy aficionado a leer, aunque sean los papeles rotos de las calles, llevado desta mi natural inclinación, tomé un cartapacio de los que el muchacho vendía, y vile con caracteres que conocí ser arábigos."],
        "Cervantes, <i>Don Quijote</i>, primera parte, capítulo 9")}
      <p>Một “tác giả thứ hai” mua các tờ giấy với giá “${M.PRICE.paper}” (theo ông thừa nhận, đáng “${M.PRICE.worth}”), tìm một ${term('morisco', "người Moor đã cải sang Kitô giáo")} để dịch chúng với giá “${M.PRICE.fee}”, và biết tựa đề của chúng: <i>Historia de don Quijote de la Mancha, escrita por Cide Hamete Benengeli, historiador arábigo</i>. Từ đây cuốn tiểu thuyết được cho là bản dịch biên niên sử của một sử gia Ả Rập, và người kể chuyện cảnh báo rằng người Ả Rập “muy propios … ser mentirosos”.</p>
      <p>Hãy đếm các khung trong hình: người đọc; tác giả thứ hai; người dịch; Cide Hamete; và chỉ sau đó mới là câu chuyện. Đây là ${term('metaficción', 'metafiction')}: hư cấu cho bạn thấy nó được làm ra thế nào, và nhờ vậy nhắc bạn rằng nó được làm ra. Mỗi khung là một ${term("narrador no fidedigno", "người kể chuyện không đáng tin")} có thể có, và trò đùa với các truyện hiệp sĩ, vốn tự nhận là bản thảo tìm được, trở thành một câu hỏi thật về việc ai đáng tin để kể sự thật.</p>
      <p>Bối cảnh văn hóa cũng quan trọng. Ở Toledo năm 1605, giấy tờ Ả Rập bán làm giấy vụn và một người dịch morisco là chuyện thường ngày; người morisco bị trục xuất khỏi Tây Ban Nha năm 1609–1614. Cervantes biến tác giả của cuốn sách vĩ đại của Tây Ban Nha thành một người Moor, một lựa chọn mà các nhà phê bình vẫn tranh luận (${term("las sociedades en contacto", "các xã hội tiếp xúc")}).</p>`,
    cam: { target: [ST.marcos - 1.6, 1.4, 2.6], az: -18, el: 26, dist: 36 }, lit: 'marcos', look: {}, scene: 'marcos',
    fig: "Khung trong khung",
  },
  {
    kicker: "1.B", title: "Don Quijote II.74: Alonso Quijano el Bueno", sub: "người điên chết trong tỉnh táo",
    body: `
      <p class="lede">Chương cuối của phần hai (${M.QUIJOTE.part2}) đưa hiệp sĩ về nhà để chết, và trả lại cho ông cái tên của mình.</p>
      ${prose(["— Señores —dijo don Quijote—, vámonos poco a poco, pues ya en los nidos de antaño no hay pájaros hogaño: yo fui loco, y ya soy cuerdo; fui don Quijote de la Mancha, y soy agora, como he dicho, Alonso Quijano el Bueno."],
        "Cervantes, <i>Don Quijote</i>, segunda parte, capítulo 74")}
      <p>Sau một cơn sốt, ông thức dậy “libre y claro” và nguyền rủa sách hiệp sĩ; nỗi hối tiếc duy nhất của ông là “que este desengaño ha llegado tan tarde”. Bạn bè cho rằng đó là một cơn điên mới. Sansón Carrasco, người đã đánh bại ông để đưa ông về nhà, van xin ông trở thành người chăn cừu; Sancho van xin ông đứng dậy và đi phiêu lưu. Ông lập di chúc, xưng tội và chết “tan sosegadamente y tan cristiano”.</p>
      <p>Đây là ${term('desengaño', 'disillusion')} của cả thế kỷ trong một nhân vật, và Cervantes từ chối làm nó đơn giản là vui vẻ. Sự tỉnh táo khiến ông mất mạng sống và câu chuyện của mình, và văn bia của Sansón ca ngợi sự điên rồ: ông đã “morir cuerdo y vivir loco”. Cái kết cũng đáp lại một đối thủ: năm 1614 một nhà văn tự xưng là Avellaneda đã xuất bản một phần hai giả, nên vị linh mục nhờ công chứng viên xác nhận cái chết, để không tác giả nào khác được “resucitar” don Quijote. Cide Hamete treo bút lên: “Para mí sola nació don Quijote, y yo para él; él supo obrar y yo escribir”.</p>
      <p>Các chủ đề của CED: ${term("la dualidad del ser", "tính hai mặt của bản thể")} (don Quijote và Alonso Quijano), ${term("la imagen pública y la imagen privada", "hình ảnh công khai và riêng tư")}, và ${term("el ser y la creación literaria", "bản thể và sáng tạo văn học")}: nhân vật tồn tại vì được viết ra, và tác giả của nó nhận lấy nó.</p>
      ${essay("Al recuperar su nombre, Alonso Quijano encarna el desengaño barroco, pero Cervantes deja abierta la pregunta de si es más feliz el cuerdo que muere o el loco que vivió.")}`,
    cam: { target: [ST.muerte + 0.6, 2.2, 0], az: -6, el: 14, dist: 34 }, lit: 'identidad', look: {}, scene: 'muerte',
    fig: "Don Quijote trở thành Alonso Quijano",
  },
  {
    kicker: "2.E", title: "El burlador de Sevilla", sub: "Don Juan, danh dự, và một vị khách bằng đá",
    body: `
      <p class="lede">Tirso de Molina (tu sĩ Gabriel Téllez) đã trao cho châu Âu nhân vật Don Juan. Vở kịch được in năm ${M.BURLADOR.printed}; quyền tác giả vẫn còn tranh cãi, nhưng CED và bài thi nêu tên Tirso.</p>
      ${poem(["Sevilla a voces me llama", "el burlador, y el mayor", "gusto que en mí puede haber", "es burlar una mujer", "y dejarla sin honor."], "Tirso de Molina, <i>El burlador de Sevilla y convidado de piedra</i>, jornada II (don Juan)")}
      <p>Đó là một ${term('comedia', "kịch Thời hoàng kim")} trong ba ${term('jornadas', 'acts')}, bằng thơ đổi hình thức theo cảnh (${term('polimetría', "nhiều nhịp thơ")}: ${term('redondillas', "khổ bốn câu tám âm tiết")}, ${term('romance', "nhịp ballad")}). Nó mở đầu ${term("in medias res", "giữa hành động")}, trong một cung điện tối ở Naples, nơi Don Juan vừa lừa nữ công tước Isabela bằng cách giả làm hôn phu của nàng. Rồi đến Tisbea trên bãi biển ở Tarragona, doña Ana de Ulloa ở Sevilla (hắn giết cha nàng, chỉ huy don Gonzalo), và Aminta trong đêm tân hôn ở Dos Hermanas. Mỗi ${term('burla', "trò lừa, sự quyến rũ bằng lừa dối")} là một lời hứa hôn hoặc một danh tính bị đánh cắp.</p>
      <p>Mọi lời cảnh báo đều nhận cùng một câu trả lời, ${term('estribillo', 'refrain')} của vở kịch: “¿Tan largo me lo fiáis?”, “các ngài cho tôi chịu lâu đến thế”, nghĩa là cái chết và sự phán xét còn xa; hắn có thể ăn năn sau. Người hầu Catalinón của hắn, ${term('gracioso', "người hầu hài hước")}, cảnh báo hắn bằng ${term('apartes', 'asides')}. Cái kết đáp lại điệp khúc. Don Juan chế nhạo bức tượng trên mộ don Gonzalo và mời nó ăn tối; nó đến, và mời hắn lại. Trong nhà nguyện các ca sĩ quay điệp khúc chống lại hắn (“no es justo que diga nadie / qué largo me lo fiáis / siendo tan breve el cobrarse”), bức tượng nắm tay hắn, hắn cháy, và lời van xin một vị cha giải tội bị từ chối: “Ésta es justicia de Dios, / quien tal hace, que tal pague”.</p>
      <p>Bối cảnh là Tây Ban Nha thời Phản Cải cách: danh dự, địa vị xã hội, và giáo lý rằng sự ăn năn không thể hoãn mãi. Các chủ đề của CED là ${term("la construcción del género", 'gender')}, ${term("el machismo", 'machismo')} và ${term("el carpe diem y el memento mori", "hãy tận hưởng ngày hôm nay và nhớ đến cái chết")}; các thuật ngữ của nó gồm ${term("falla trágica", "khuyết điểm bi kịch")}, ${term('acotaciones', "chỉ dẫn sân khấu")}, ${term('monólogo', 'monologue')}, ${term('humor', 'humour')} và ${term('ironía', 'irony')}.</p>`,
    cam: { target: [ST.burlador, 2.2, 0.6], az: 0, el: 16, dist: 44 }, lit: 'donjuan', look: {}, scene: 'burlador',
    fig: "Bốn burla, rồi vị khách bằng đá",
  },
  {
    kicker: "5.B", title: "Trong bài thi: phân tích một văn bản đơn lẻ", sub: "thời kỳ, bối cảnh, thủ pháp, và một luận đề nối chúng",
    body: `
      <p class="lede">Câu hỏi 3 cho bạn một đoạn trích từ một tác phẩm bắt buộc và ${M.EXAM.q3min} phút. Nó chiếm ${M.EXAM.q3pct}% bài thi: ${M.EXAM.q3pts} điểm, một nửa cho nội dung và một nửa cho ngôn ngữ, và bạn viết nó bằng tiếng Tây Ban Nha.</p>
      <p>Đề bài có một khuôn cố định: <i>analiza cómo el texto representa las características de</i> [một thời kỳ, trào lưu hoặc thể loại] <i>y el contexto</i> [histórico, social o cultural] <i>de</i> [một địa điểm và thời gian]. <i>En tu ensayo, incluye una discusión de los recursos literarios del texto que apoyan tu análisis.</i> Ba điều, lần nào cũng vậy: một đặc điểm, một bối cảnh, và các thủ pháp mang chúng. Hình gom từng điều từ văn bản bài sonnet của Quevedo và nối chúng dưới một luận đề.</p>
      <p>Với một văn bản Baroque, các đặc điểm là ${term('desengaño', 'disillusion')}, ${term("memento mori", "hãy nhớ rằng bạn sẽ chết")}, sự tương phản giữa vẻ ngoài và thực tại, và sự dí dỏm của ${term('conceptismo', 'conceptism')} hoặc sự trang trí của ${term('culteranismo', 'cultism')}. Bối cảnh là thế kỷ mười bảy của Tây Ban Nha: một đế chế suy tàn, Phản Cải cách, một bộ quy tắc danh dự. Các thủ pháp là những thứ bạn có thể trích dẫn: ${term('enumeración', 'enumeration')}, ${term('metáfora', 'metaphor')}, ${term('hipérbaton', 'hyperbaton')}, ${term('antítesis', 'antithesis')}, ${term('gradación', 'climax')}.</p>
      <p>Điểm nội dung cao nhất (5) yêu cầu bạn <i>giải thích</i> văn bản thể hiện cả thời kỳ và bối cảnh thế nào, với bằng chứng chọn lọc và một luận đề; điểm 4 bàn cả hai nhưng một cái còn yếu; điểm 3 phần lớn là mô tả. Tóm tắt cốt truyện được ít điểm. Một thủ pháp được gọi tên mà không giải thích cũng được thêm chẳng bao nhiêu.</p>
      ${essay("En el Salmo XVII, Quevedo expresa el desengaño barroco de una España en decadencia: la enumeración de ruinas, de los muros de la patria a la espada del yo poético, convierte cada objeto en “recuerdo de la muerte”.")}`,
    cam: { target: [ST.ensayo - 2.6, 2.0, 0], az: 0, el: 12, dist: 52 }, lit: 'tesis', look: {}, scene: 'ensayo',
    fig: "Đặc điểm, bối cảnh, thủ pháp: một luận đề",
  },
];

const turnOf = (s, key, n) => Math.min(Math.floor(n), M.STATIONS.length);
export const PLATES = {
  spain: { text: "Tây Ban Nha dưới triều Habsburg: triều đình ở Madrid, cảng Sevilla, một đế chế trên bốn châu lục.", facts: () => [['court', "Madrid"], ["cảng của vùng Indies", "Sevilla"]] },
  nueva: { text: "Phó vương quốc Tân Tây Ban Nha, được cai quản từ Ciudad de México, nơi Sor Juana viết.", facts: () => [['capital', "Ciudad de México"]] },
  flota: { text: "Hạm đội Indies: từ Sevilla đến Veracruz, bạc trở về nhà. Tuyến đường chỉ là phác họa.", facts: () => [['from', "Sevilla"], ['to', "Veracruz"]] },
  places: { text: "Nơi các tác phẩm của chủ đề được viết và lấy bối cảnh.", facts: () => M.PLACES.map(p => [p.name, p.what]) },
  century: { text: "Các tác phẩm của chủ đề trên trục thời gian của thế kỷ.", facts: () => M.WORKS.map(w => [`${w.y}`, `${w.who}, ${w.what}`]) },
  garcilaso: { text: "Soneto XXIII của Garcilaso, carpe diem thời Phục hưng: màu xanh đánh dấu mệnh lệnh, “coged … el dulce fruto”.", facts: () => [['rhyme', M.RHYME.garcilaso], ['ends', "vòng tuần hoàn của tự nhiên"]] },
  gongorasonnet: { text: "Soneto CLXVI của Góngora, câu đáp của Baroque: màu đỏ đánh dấu “goza” và câu cuối.", facts: () => [['rhyme', M.RHYME.gongora], ['ends', "“en nada”"]] },
  rimas: { text: "Vần của các khổ bốn câu, ABBA ABBA ở cả hai: rima consonante, mọi âm sau trọng âm đều lặp lại.", facts: () => [["Góngora A", "cabello · llano · … · bello"], ['meter', 'endecasílabo']] },
  endings: { text: "Sự khác biệt trong một hình: tuyết của Garcilaso sẽ tan; vẻ đẹp của Góngora lớn lên rồi hóa hư không.", facts: () => [["Garcilaso", "thay đổi là thói quen của tự nhiên"], ["Góngora", "tierra, humo, polvo, sombra, nada"]] },
  dama: { text: "Bốn vẻ đẹp của người phụ nữ, mỗi vẻ thắng cuộc thi của nó trong một câu của khổ bốn câu.", facts: () => M.PAIRS.map(p => [p.her, `beats ${p.thing}`]) },
  tesoros: { text: "Bốn kho báu mà nàng làm lu mờ, các ẩn dụ quen thuộc của chân dung kiểu Petrarca.", facts: () => [["câu 11", "“oro, lilio, clavel, cristal luciente”"]] },
  gradacion: { text: "Gradación của câu cuối: mỗi từ kém chắc chắn hơn từ trước.", facts: s => { const k = Math.min(Math.floor(M.gongoraU(M.U(s, 'gongora')).fall), M.NADA.length); return [['now', k ? `en ${M.NADA[k - 1]}` : "vẻ đẹp của nàng, trọn vẹn"]]; } },
  endecasilabo: { text: "Câu cuối được đếm: mười một âm tiết khi các nguyên âm giữa các từ nối lại (sinalefa), nhấn ở các âm tiết chẵn.", facts: () => [['syllables', `${M.LAST_SYL.length}`], ['stresses', M.LAST_STRESS.join(', ')]] },
  salmo: { text: "Bài sonnet; màu đỏ đánh dấu câu của mỗi chặng khi người nói đến đó.", facts: () => [['written', `${yr("Quevedo")}`], ['printed', `${M.QUEVEDO_PRINTED}`]] },
  muros: { text: "Các bức tường của tổ quốc: “si un tiempo fuertes, ya desmoronados”. Người đọc nghe sự suy tàn của Tây Ban Nha trong đó.", facts: () => [['station', "1 trên 4"]] },
  campo: { text: "Cánh đồng: mặt trời uống các dòng suối tan băng, và bóng núi đánh cắp ánh sáng.", facts: () => [['station', "2 trên 4"]] },
  casa: { text: "Ngôi nhà đổ nát, và cây gậy cong cùng chủ của nó.", facts: () => [['station', "3 trên 4"]] },
  espada: { text: "Thanh gươm, “vencida de la edad”: đến vũ khí của người lính cũng đầu hàng trước tuổi tác.", facts: () => [['station', "4 trên 4"]] },
  speaker: { text: "Giọng thơ đi dần vào bên trong, từ đất nước đến chính thân thể mình.", facts: s => [['reached', `${turnOf(s, 'quevedo', M.quevedoU(M.U(s, 'quevedo')).walk)} of ${M.STATIONS.length}`]] },
  muerte: { text: "Tổng của mọi chặng dừng: “recuerdo de la muerte”, tức memento mori (nhớ rằng rồi sẽ chết).", facts: () => M.STATIONS.map(st => [st.where, st.sign]) },
  octosilabo: { text: "Đếm dòng 1: bảy âm tiết (“que a” nối nhau bằng sinalefa), cộng thêm một vì dòng kết thúc bằng âm tiết có trọng âm (verso agudo).", facts: () => [['count', '7 + 1 = 8'], ['stresses', M.LINE1_STRESS.join(', ')]] },
  balanza: { text: "Tiêu chuẩn kép như một cái cân: nàng làm gì cũng nghiêng về phía bất lợi cho nàng, cho đến khi những câu hỏi của Sor Juana xoay được nó.", facts: () => [['refuses', "“es ingrata”"], ['accepts', "“es liviana”"]] },
  hombres: { text: "Những “hombres necios”, được gọi bằng vosotros: nguyên nhân của chính điều họ đổ lỗi.", facts: () => [["lỗi của họ", "“sois la ocasión”"]] },
  mujer: { text: "Người phụ nữ mà họ phán xét: “Opinión, ninguna gana”.", facts: () => [['retruécano', "“la que peca por la paga / o el que paga por pecar”"]] },
  estudio: { text: "Ngôi nhà của hidalgo ở một ngôi làng không tên vùng La Mancha.", facts: () => [['ama', `past ${M.QUIJOTE.ama}`], ['sobrina', `under ${M.QUIJOTE.sobrina}`]] },
  libros: { text: "Những cuốn sách hiệp sĩ mà ông bán ruộng đất để mua; những cuốn màu đỏ tượng trưng cho Amadís và Feliciano de Silva.", facts: () => [['effect', "“vino a perder el juicio”"]] },
  hidalgo: { text: "Alonso Quijano (hay Quijada, Quesada, Quejana), người tự đổi tên thành don Quijote de la Mancha.", facts: s => [['now', M.booksU(M.U(s, 'books')).mad > 0.5 ? "don Quijote" : "hidalgo đang đọc sách"]] },
  armas: { text: "Bộ giáp của ông cố, chiếc mặt nạ bằng bìa cứng, một ngọn giáo và con ngựa gầy mà ông đặt tên là Rocinante.", facts: () => M.RENAME.map(r => [r.to, `${r.days} ngày để đặt tên`]) },
  llanura: { text: "Cánh đồng nơi Don Quijote và Sancho gặp những chiếc cối xay gió.", facts: () => [['seen', M.MILLS.seen]] },
  molinosgigantes: { text: "Một dãy cối xay, hai cách nhìn: người hiệp sĩ thấy người khổng lồ, người tùy tùng thấy cối xay gió.", facts: () => [["don Quijote", "“desaforados gigantes”"], ["Sancho", "“molinos de viento”"]] },
  caballero: { text: "Don Quijote lao vào chiếc cối xay đầu tiên; một cánh quạt làm gãy ngọn giáo và hất ông ngã.", facts: s => [['now', M.molinosU(M.U(s, 'molinos')).fall > 0.5 ? "trên mặt đất" : 'charging']] },
  sancho: { text: "Sancho Panza trên lưng con lừa: anh thấy những gì thật sự có ở đó.", facts: () => [['says', "“no eran sino molinos de viento”"]] },
  marcos: { text: "Các lớp khung giữa bạn và câu chuyện: tác giả thứ hai, người dịch, Cide Hamete, rồi mới đến câu chuyện.", facts: s => [['open', `${Math.min(Math.floor(M.marcosU(M.U(s, 'marcos')).open), M.FRAMES.length - 1)} of ${M.FRAMES.length - 1}`]] },
  lector: { text: "Người đọc, đứng ngoài mọi lớp khung, được yêu cầu phán xét tất cả.", facts: () => [['prologue', "“desocupado lector”"]] },
  personajes: { text: "Don Quijote và người xứ Biscay, gươm giơ lên từ cuối chương 8.", facts: () => [['resumed', "chương 9"]] },
  lecho: { text: "Giường lâm chung ở II.74.", facts: () => [['died', "“muerto naturalmente”"]] },
  identidad: { text: "Hiệp sĩ mờ dần và con người trở lại: “yo fui loco, y ya soy cuerdo”.", facts: s => [['now', M.muerteU(M.U(s, 'muerte')).fade > 0.5 ? "Alonso Quijano el Bueno" : "don Quijote"]] },
  dolientes: { text: "Cô cháu gái, bà quản gia, Sancho, linh mục, Sansón Carrasco và người thợ cắt tóc.", facts: () => [['epitaph', "“morir cuerdo y vivir loco”"]] },
  pluma: { text: "Cide Hamete treo bút lên để không sử gia giả mạo nào có thể lấy xuống.", facts: () => [['against', "Phần hai giả mạo của Avellaneda (1614)"]] },
  escenario: { text: `Một comedia gồm ${M.BURLADOR.acts} jornada, in năm ${M.BURLADOR.printed}.`, facts: () => [['verse', 'polimetría']] },
  victimas: { text: "Bốn người phụ nữ mà Don Juan lừa dối, theo thứ tự trong vở kịch.", facts: () => M.BURLAS.map(b => [b.where, b.whom]) },
  donjuan: { text: "Don Juan Tenorio: lừa dối như một thú vui, sám hối luôn bị hoãn lại.", facts: () => [['refrain', "“¡qué largo me lo fiáis!”"]] },
  convidado: { text: "Bức tượng don Gonzalo de Ulloa, vị khách bằng đá mang đến sự trừng phạt của thần linh.", facts: () => [['verdict', "“quien tal hace, que tal pague”"]] },
  mesa: { text: "Bữa tối trong nhà nguyện, nơi điệp khúc được hát để chống lại hắn.", facts: () => [['song', "“siendo tan breve el cobrarse”"]] },
  texto: { text: "Văn bản mà bài luận phân tích; màu đỏ đánh dấu những dòng được trích làm bằng chứng.", facts: () => [['lines', '2, 11, 14']] },
  rasgo: { text: "Một đặc điểm của thời kỳ, phong trào hoặc thể loại.", facts: () => [['here', M.ESSAY[0].ex]] },
  contexto: { text: "Bối cảnh lịch sử, xã hội hoặc văn hóa mà đề bài nêu.", facts: () => [['here', M.ESSAY[1].ex]] },
  recurso: { text: "Các thủ pháp văn học thể hiện đặc điểm và bối cảnh đó.", facts: () => [['here', M.ESSAY[2].ex]] },
  tesis: { text: "Luận đề nối cả ba lại, đúng như điểm tối đa yêu cầu.", facts: () => [['scored', `${M.EXAM.q3pts} điểm: nội dung 5, ngôn ngữ 5`]] },
};
