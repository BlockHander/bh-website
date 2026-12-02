// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every date comes from model.js. Every required work of this unit is under copyright: the pages tell the stories in
// Atlas's own words and quote at most one line of each, attributed. The one long quotation, Darío's “Lo fatal” (1905), is
// public domain (https://es.wikisource.org/wiki/Lo_fatal). The CED's literary terms and themes for each work are from its
// unit guide (Unit 7, pp. 119–126).
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/vi/js/speech.js';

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
    kicker: "Chương 7", title: "El Boom latinoamericano", sub: "mê cung, phép màu và người đọc được biến thành một phần của câu chuyện",
    body: `
      <p class="lede">Vào thập niên 1960, các tiểu thuyết viết ở châu Mỹ Latinh bỗng được đọc khắp thế giới. <i>Rayuela</i> (${M.BOOM.rayuela}) của Julio Cortázar, <i>La muerte de Artemio Cruz</i> (${M.BOOM.artemio}) của Carlos Fuentes và <i>Cien años de soledad</i> (${M.BOOM.cien}) của Gabriel García Márquez được dịch, tranh luận và bán với số lượng lớn. Giới phê bình gọi hiện tượng đó là <i>Boom</i>.</p>
      <p>Chương này đọc tám truyện ngắn. Một số ra đời trước Boom: Borges và Rulfo viết vào thập niên 1950, và các nhà văn Boom đã học từ họ. Truyện của Isabel Allende đến sau Boom, năm ${W.palabras.year}. Hình vẽ đặt quốc gia của mỗi tác giả lên bản đồ và mỗi truyện lên một trục thời gian, với thập niên Boom màu xanh.</p>
      <p>Ba ý tưởng xuyên suốt chương này. <b><i>Lo real maravilloso</i></b> (cái thực kỳ diệu) là cụm từ của Alejo Carpentier năm ${M.BOOM.carpentier}: lịch sử và thiên nhiên của châu Mỹ Latinh vốn đã kỳ vĩ. <b><i>Realismo mágico</i></b> (chủ nghĩa hiện thực huyền ảo) là một cách kể: điều không thể xảy ra được kể bằng cùng giọng điềm tĩnh như chuyện thường ngày, và không ai trong truyện ngạc nhiên. Và <b>người đọc chủ động</b>: những truyện này phá vỡ trật tự thời gian, trộn lẫn các bình diện của thực tại và để ngỏ phần kết, nên người đọc phải tự dựng nên câu chuyện.</p>
      <p>Mọi truyện ở đây vẫn còn bản quyền, nên chương này kể lại bằng lời của riêng nó và chỉ trích tối đa một dòng của mỗi truyện. Trong kỳ thi, bạn sẽ gặp chúng dưới dạng đoạn trích. Điều bạn cần mang theo là những gì chương này dạy: cấu trúc của mỗi truyện, người kể chuyện, các thủ pháp chính và bối cảnh của nó.</p>
      <p>Hãy nghe một cuộc phỏng vấn ngắn (viết riêng cho Atlas; nhà phê bình là nhân vật hư cấu) về Boom. Trong kỳ thi, bài phỏng vấn chỉ được phát một lần.</p>
      ${listen(M.INTERVIEW, M.INTERVIEW_OPTS)}`,
    cam: { target: [ST.boom, 0, 1.5], az: 0, el: 60, dist: 78 }, lit: 'countries', look: {}, scene: 'boom',
    fig: "Quốc gia của các tác giả, năm của các tác phẩm",
  },
  {
    kicker: "1.C", title: "Borges y yo", sub: "Jorge Luis Borges, El hacedor (1960): cái tôi công chúng và cái tôi riêng tư",
    body: `
      <p class="lede">Trong một trang văn xuôi, người kể chuyện tên “yo” mô tả một người đàn ông khác, “Borges”: nhà văn nổi tiếng có tên trong một cuốn từ điển tiểu sử. Người kể chuyện đi bộ qua Buenos Aires và sống; Borges nhận lấy công trạng và danh tiếng.</p>
      <p>Hai người chia sẻ mọi thứ. Người kể chuyện thích đồng hồ cát, bản đồ, kiểu chữ in thế kỷ mười tám, từ nguyên học, vị cà phê và văn xuôi của Stevenson; Borges cũng thích chúng, nhưng một cách phù phiếm, biến chúng thành đạo cụ của một diễn viên. Qua năm tháng, người kể chuyện trao cho Borges ngày càng nhiều phần của mình, cả những trò chơi văn chương về thời gian và vô tận. Trong hình vẽ, các sở thích lần lượt chuyển từ “yo” màu xanh sang “Borges” màu đỏ trên bệ của ông.</p>
      <p>Thủ pháp then chốt là <i>desdoblamiento</i> (sự chia đôi của cái tôi). Nó biến đề tài cũ <i>la dualidad del ser</i> thành một câu đố: người kể chuyện nói rằng mình đang đánh mất bản thân vào tay nhân vật công chúng, và chính văn bản ta đang đọc là một tác phẩm văn chương mang chữ ký “Borges”. Dòng cuối buộc người đọc đối diện với nghịch lý đó:</p>
      ${line("“No sé cuál de los dos escribe esta página.”", W.borges)}
      <p>Người kể chuyện ở ngôi thứ nhất (<i>narrador en primera persona</i>), nhưng chính ngôi thứ nhất là vấn đề: là ngôi của ai? Vì vậy CED liệt kê <i>ambigüedad</i>, <i>perspectiva</i> và <i>paradoja</i> cho văn bản này, cùng chủ đề <i>la creación literaria</i>: tác giả như một nhân vật do chính văn bản của mình tạo ra.</p>
      ${terms("narrador en primera persona, ambigüedad, perspectiva, paradoja · chủ đề: la dualidad del ser, la imagen pública y la imagen privada, la introspección, la creación literaria")}
      ${essay("En “Borges y yo”, el desdoblamiento convierte la identidad en una paradoja: el texto que leemos es la prueba de que “Borges” ha ganado.")}`,
    cam: { target: [ST.borges, 2.2, 0], az: -6, el: 16, dist: 44 }, lit: 'borges', look: {}, scene: 'borges',
    fig: "Yo và Borges, và trang giấy giữa họ",
  },
  {
    kicker: "2.E", title: "El Sur", sub: "Borges, Ficciones (1956): hai dòng dõi, một hành trình, một cái kết mơ hồ",
    body: `
      <p class="lede">Juan Dahlmann là thủ thư ở Buenos Aires năm ${M.SUR.year}. Một người ông, Johannes Dahlmann, là mục sư người Đức đến năm ${M.SUR.arrived}; người kia, Francisco Flores, là một người lính bị giáo đâm chết ở biên giới. Dahlmann chọn dòng dõi thứ hai, dòng <i>criollo</i>, và mơ về miền Nam, nơi ông có một trang trại.</p>
      <p>Cốt truyện diễn ra như bước đi trong hình: vội leo cầu thang với cuốn <i>Nghìn lẻ một đêm</i> mới mua, ông bị rạch đầu; sốt, nhiễm trùng huyết, nhà điều dưỡng, một ca phẫu thuật. Khỏi bệnh, ông đi tàu xuống phương Nam. Ở một tiệm tạp hóa miền quê (<i>almacén</i>), vài công nhân trẻ chế giễu ông; một gaucho già ném cho ông một con dao găm; Dahlmann, người không biết đánh nhau, nhặt nó lên và đi ra đồng bằng. Những lời cuối là ông “sale a la llanura”.</p>
      <p>Bối cảnh là sự đối lập lâu đời của Argentina giữa <i>civilización</i> và <i>barbarie</i>, các thuật ngữ của Sarmiento trong <i>Facundo</i> (1845): thành phố châu Âu của sách vở đối lập với đồng bằng của gaucho. Dahlmann mang cả hai trong dòng máu. Miền Nam ông tới cũng là một chuyến đi về quá khứ và về nền văn học ông đã đọc.</p>
      <p>Cái kết <b>mơ hồ</b>. Chính Borges gợi ý rằng truyện có thể được đọc như một bản tường thuật trực tiếp các sự kiện hoặc theo một cách khác. Cách đọc thứ hai: Dahlmann chưa bao giờ rời nhà điều dưỡng, và cuộc đấu dao là cái chết ông sẽ chọn, được mơ thấy trên bàn mổ. Nhiều chi tiết lặp lại (chủ tiệm tạp hóa trông giống một nhân viên nhà điều dưỡng), ủng hộ cách hiểu giấc mơ. Trong hình vẽ, một vòm xanh phủ xuống nửa sau của hành trình ở cuối mỗi vòng lặp: cách đọc như giấc mơ.</p>
      ${terms("narrador omnisciente, ambigüedad, imagen, prefiguración, trama, desdoblamiento · chủ đề: las sociedades en contacto, el nacionalismo y el regionalismo, el machismo, la relación entre el tiempo y el espacio")}
      ${essay("La llanura de “El Sur” es a la vez un lugar y un deseo: Dahlmann, hombre de biblioteca, elige morir como su abuelo criollo, y Borges deja abierto si lo hace o lo sueña.")}`,
    cam: { target: [ST.sur, 1.4, 0.6], az: -4, el: 26, dist: 56 }, lit: 'dahlmann', look: {}, scene: 'sur',
    fig: "Từ thư viện ra đồng bằng",
  },
  {
    kicker: "1.D", title: "No oyes ladrar los perros", sub: "Juan Rulfo, El Llano en llamas (1953): một người cha, một người con, một niềm hy vọng",
    body: `
      <p class="lede">Ban đêm, một ông già đi trên con đường đến thị trấn Tonaya, cõng trên vai đứa con trai đã lớn là Ignacio. Ignacio bị thương nặng. Người cha không nhìn thấy đường, nên cứ hỏi con, người có cái đầu cao hơn đầu ông, xem có nghe tiếng chó sủa không, vì điều đó nghĩa là thị trấn đã gần.</p>
      <p>Phần lớn truyện là <b>đối thoại</b> (<i>diálogo</i>), nằm trong khung của một người kể chuyện ngắn gọn, kiệm lời. Qua đó ta biết Ignacio là ai: một tên trộm và kẻ giết người đã sát hại nhiều người, trong đó có cả cha đỡ đầu của mình. Người cha cõng anh ta không phải vì yêu con, ông nói, mà vì người mẹ đã khuất của anh. Ông chửi rủa Ignacio trong lúc cõng. <i>Tono</i> (giọng điệu) vừa khắc nghiệt vừa đau xót.</p>
      <p>Tiếng chó là thủ pháp lớn của truyện. Tiếng sủa tượng trưng cho thị trấn, cho sự giúp đỡ, cho hy vọng; và nó không bao giờ được nghe thấy khi Ignacio còn có thể trả lời. Cuối cùng, tại Tonaya, người cha đặt con xuống và nghe tiếng chó sủa khắp nơi. Lời trách móc của ông là dòng cuối của truyện:</p>
      ${line("“No me ayudaste ni siquiera con esta esperanza.”", W.perros)}
      <p>Ignacio có lẽ đã chết dọc đường; truyện không bao giờ nói ra, và người đọc suy ra từ sự im lặng và đôi tay buông thõng của anh. Đó là <i>prefiguración</i> (điềm báo trước) qua <i>ambiente</i> và <i>atmósfera</i>: ánh trăng, chiếc bóng duy nhất mà hai người cùng đổ xuống, sự im lặng. Bối cảnh là vùng nông thôn Jalisco sau Cách mạng, một vùng đất của bạo lực và nghèo đói, nơi ngôn ngữ kiệm lời.</p>
      ${terms("narrador omnisciente, diálogo, tono, prefiguración, ambiente, atmósfera · chủ đề: las relaciones interpersonales, las relaciones familiares, la comunicación o falta de comunicación, el amor y el desprecio")}`,
    cam: { target: [ST.perros, 1.8, 0], az: -6, el: 18, dist: 52 }, lit: 'hijo', look: {}, scene: 'perros',
    fig: "Con đường đến Tonaya",
  },
  {
    kicker: "2.E", title: "Chac Mool", sub: "Carlos Fuentes, Los días enmascarados (1954): vị thần cổ trong thành phố mới",
    body: `
      <p class="lede">Filiberto, một viên chức nhà nước ở Mexico City, chết đuối trong kỳ nghỉ ở Acapulco. Một người bạn đi đưa thi thể về và đọc nhật ký của Filiberto trên đường. Cuốn nhật ký kể câu chuyện nằm trong câu chuyện.</p>
      <p>Filiberto sưu tầm nghệ thuật tiền Colombo. Ở một khu chợ, La Lagunilla, anh mua một bản sao <i>Chac Mool</i>, pho tượng đá nằm dài gắn với thần mưa, và đặt nó trong hầm nhà. Đường ống rò rỉ, căn hầm ngập nước, và bức tượng biến đổi: rêu, rồi sự mềm đi, rồi làn da. Nó sống dậy, chiếm lấy ngôi nhà và biến chủ nhân thành người hầu. Filiberto chạy trốn đến Acapulco, ra biển, và chết đuối. Hình vẽ chạy lại sự biến đổi đó: nước (xanh) dâng lên, đá (xám) hóa thành thịt (đỏ).</p>
      <p>Khung truyện (người bạn đọc nhật ký) cho phép Fuentes để ngỏ hai cách đọc: Filiberto đã phát điên, hoặc vị thần có thật. Cảnh cuối chẳng giải quyết gì mà lại giải quyết tất cả. Khi người bạn đến ngôi nhà cùng quan tài, người ra mở cửa là “un indio amarillo” trong áo choàng ngủ, bôi kem rẻ tiền và trang điểm, bảo anh đưa thi thể xuống hầm.</p>
      <p>Chủ đề là <i>el tiempo lineal y el tiempo circular</i>: nước Mexico hiện đại, quan liêu cho rằng quá khứ Aztec đã chết và có thể đem ra sưu tầm, và quá khứ quay trở lại, đòi nước và sự phục tùng. Mexico của Fuentes sống trong hai thời gian cùng lúc. Truyện thuộc loại kỳ ảo hơn là hiện thực huyền ảo đúng nghĩa, vì Filiberto kinh hoàng trước những gì xảy ra.</p>
      ${terms("realismo mágico, ambigüedad, desdoblamiento, flashback, personificación, atmósfera, prefiguración, símbolo, suspenso · chủ đề: el tiempo y el espacio, la trayectoria y la transformación, las relaciones de poder")}`,
    cam: { target: [ST.chac + 1, 0.6, 0], az: 8, el: 20, dist: 52 }, lit: 'chacmool', look: {}, scene: 'chac',
    fig: "Đá hóa thành thịt",
  },
  {
    kicker: "1.E", title: "La noche boca arriba", sub: "Julio Cortázar, Final del juego (1956): hai bình diện, một người đàn ông",
    body: `
      <p class="lede">Một chàng trai đi xe máy tránh một người phụ nữ băng qua đường và bị ngã. Trong bệnh viện, tay gãy, anh mơ mình là một người Moteca chạy trốn qua đầm lầy và rừng rậm, bị người Aztec truy lùng trong một <i>guerra florida</i>, “cuộc chiến hoa” được tiến hành để bắt tù binh làm vật tế.</p>
      <p>Truyện luân phiên hai bình diện, như các bước trong hình: tai nạn, bệnh viện, rừng rậm, bệnh viện, cuộc chạy trốn, phiến đá. Mỗi bình diện tỉnh dậy từ bình diện kia, và các mối nối giữa chúng là giác quan: mùi, cơn sốt, cái nóng, nằm ngửa. Đó là các thuật ngữ của CED cho truyện này: <i>ambiente</i>, <i>atmósfera</i>, <i>sinestesia</i>, <i>suspenso</i>.</p>
      <p>Đề từ dựng khung trước khi truyện bắt đầu:</p>
      ${line("“Y salían en ciertas épocas a cazar enemigos; le llamaban la guerra florida.”", W.noche)}
      <p>Cuối truyện là cú đảo ngược. Nằm ngửa trên phiến đá tế, người Moteca hiểu rằng giấc mơ thật là giấc mơ kia: một thành phố khổng lồ, một con côn trùng bằng kim loại vo ve giữa hai chân anh. Hai bình diện đổi chỗ cho nhau, như ở cuối mỗi vòng lặp trong hình. Người đọc đã tin thế giới hiện đại là thực sẽ bị bắt quả tang.</p>
      <p>Đó là người đọc chủ động của Boom đang làm việc. Cortázar khiến ta giả định, rồi sửa lại cho ta; cấu trúc vòng tròn nối thời gian Aztec và hiện đại. <i>Desdoblamiento</i> của người đàn ông thành hai nối truyện này với “Borges y yo” và “Chac Mool”.</p>
      ${terms("ambigüedad, desdoblamiento, flashback, ambiente, atmósfera, sinestesia, suspenso · chủ đề: el tiempo y el espacio, el tiempo lineal y el tiempo circular, la construcción de la realidad")}`,
    cam: { target: [ST.noche, 2, 1], az: -10, el: 18, dist: 46 }, lit: 'hombre', look: {}, scene: 'noche',
    fig: "Hai bình diện, và sự đảo ngược",
  },
  {
    kicker: "2.B", title: "La siesta del martes", sub: "Gabriel García Márquez, Los funerales de la Mamá Grande (1962): phẩm giá dưới ánh nhìn của thị trấn",
    body: `
      <p class="lede">Một người phụ nữ nghèo và cô con gái mười hai tuổi, cả hai đang để tang, đi tàu qua miền chuối đến một thị trấn nóng bức nơi họ không quen ai. Họ đến vào giờ ngủ trưa, khi mọi thứ đóng cửa, và đến nhà xứ để xin chìa khóa nghĩa trang.</p>
      <p>Phải từ từ người đọc mới biết lý do. Tuần trước, một góa phụ sống một mình đã bắn một chàng trai cố phá cửa bà vào ban đêm. Anh ta là con trai của người phụ nữ, Carlos Centeno, một võ sĩ quyền anh thành kẻ trộm; anh nằm trong nghĩa trang của thị trấn không tên. Vị linh mục, bất an, hỏi bà vài câu. Bà trả lời không xấu hổ và không rơi lệ. Lời giải thích duy nhất của bà là bà đã dạy con không bao giờ ăn trộm thứ người khác cần để ăn:</p>
      ${line("“Yo le decía que nunca robara nada que le hiciera falta a alguien para comer.”", W.siesta)}
      <p>Lời kể chủ yếu từ bên ngoài (<i>narrador observador</i>): ta thấy sự bất động của bà, đôi bàn tay, cách bà bắt cô bé mang giày, và suy ra nỗi đau và phẩm giá của bà. <i>Ambiente</i> (cái nóng, những con phố vắng, giờ ngủ trưa) nhường chỗ ở cuối truyện cho ánh nhìn của thị trấn: người ta tụ lại ở cửa sổ và cửa ra vào để xem. Chị của vị linh mục đưa ra một chiếc ô. Người mẹ nắm tay cô bé và bước ra đường. Hình vẽ lấp đầy các ô cửa sổ bằng những người quan sát khi bà bước đi.</p>
      <p>CED xếp truyện này với <i>las divisiones socioeconómicas</i> và <i>el sistema patriarcal</i>: người lạ nghèo đối lập với thị trấn và nhà thờ của nó. Đáng chú ý là <i>realismo</i> và <i>verosimilitud</i> của nó: hoàn toàn không có phép màu, từ tác giả của <i>Cien años de soledad</i>.</p>
      ${terms("descripción, ambiente, flashback, diálogo, narrador observador, realismo, verosimilitud · chủ đề: las sociedades en contacto, las divisiones socioeconómicas, las relaciones familiares, el sistema patriarcal")}`,
    cam: { target: [ST.siesta, 1, 0], az: -8, el: 30, dist: 52 }, lit: 'madre', look: {}, scene: 'siesta',
    fig: "Một chuyến đi bộ vào giờ ngủ trưa",
  },
  {
    kicker: "1.B", title: "El ahogado más hermoso del mundo", sub: "García Márquez (1968; trong La increíble y triste historia…, 1972): một ngôi làng được làm lại",
    body: `
      <p class="lede">Bọn trẻ trên một mũi đất cằn cỗi tìm thấy một người chết đuối dạt vào bãi biển. Ông khổng lồ, nặng hơn bất kỳ người đàn ông nào, cao hơn mọi cánh cửa. Những người phụ nữ trong làng, một nơi có khoảng ${M.HOUSES} ngôi nhà, lau rửa cho ông và phát hiện ông cũng là người đàn ông đẹp trai nhất họ từng thấy.</p>
      <p>Những người phụ nữ tưởng tượng cuộc đời ông. Họ quyết định ông phải tên là Esteban; họ may quần áo cho ông; họ hình dung ông sẽ phải cúi người thế nào để chui qua cửa nhà họ. Lúc đầu những người đàn ông ghen tị và sốt ruột. Rồi họ cũng bị thuyết phục. Cả làng tổ chức cho ông đám tang huy hoàng nhất có thể, chọn họ hàng cho ông từ chính mình, và trả ông về biển.</p>
      <p>Sự thay đổi mới là điều cốt lõi. Sau Esteban, dân làng biết nhà mình quá hẹp, sân quá trống. Họ sẽ sơn nhà màu rực rỡ, nới rộng cửa, trồng hoa trên vách đá, để tàu đi qua biết có một nơi như vậy. Hình vẽ cho thấy người chết đuối lớn dần khi dân làng nhìn ông, rồi những ngôi nhà được sơn lại và nới rộng. Những lời cuối của truyện gọi tên ngôi làng là “el pueblo de Esteban”.</p>
      <p>Đây là <i>realismo mágico</i> ở dạng thuần khiết nhất, do một <i>narrador observador</i> không bao giờ nghi ngờ kể lại. Thủ pháp chính là <i>hipérbole</i> (phóng đại): kích thước, vẻ đẹp của ông, nỗi đau của những người phụ nữ lớn lên không giới hạn, và sự cường điệu mang chủ đề <i>el individuo y la comunidad</i>. Một người lạ, dù đã chết, có thể thay đổi cách một cộng đồng nhìn chính mình. Phụ đề gọi nó là “un cuento para niños”.</p>
      ${terms("descripción, ambiente, diálogo, narrador observador, hipérbole, desdoblamiento · chủ đề: las relaciones interpersonales, el individuo y la comunidad, la trayectoria y la transformación")}`,
    cam: { target: [ST.ahogado, 1, 1.6], az: 0, el: 34, dist: 52 }, lit: 'ahogado', look: {}, scene: 'ahogado',
    fig: "Người chết đuối và ngôi làng",
  },
  {
    kicker: "1.F", title: "Dos palabras", sub: "Isabel Allende, Cuentos de Eva Luna (1989): sức mạnh của lời nói",
    body: `
      <p class="lede">Belisa Crepusculario chose her own name. Born into extreme poverty, she survives a drought, discovers that words can be sold, learns to read and write, and travels from fair to fair selling them: verses, love letters, insults, dreams.</p>
      <p>The opening insists on that choice: the name was not given at her baptism or picked by her mother; she went looking for it herself. A woman who names herself is already a woman who makes things with words.</p>
      <p>One day the men of a feared Colonel kidnap her. The Colonel, tired of war, wants to become President, and needs a speech. Belisa writes it; the crowds that hear it are won over. As a gift, she whispers to him <b>two secret words</b> for his use alone. The reader is never told what they are. The Colonel cannot forget them, or her; his man, el Mulato, brings Belisa back so that she will “return his manhood”, and the story ends as she takes the Colonel’s hand.</p>
      <p>The figure separates the two kinds of language: the speech goes out to everyone (paper tokens to the crowd); the two words go only to him (red). The implied meaning is that public words win power, but private words win the person. The withheld words are the story’s <i>ambigüedad</i>: the reader fills them in.</p>
      <p>Allende writes after the Boom, but inherits its devices: a storyteller’s <i>narrador omnisciente</i>, <i>hipérbole</i>, a hint of the marvelous. She turns them toward <i>la construcción del género</i>: a poor woman, armed only with words, tames a warlord.</p>
      ${terms("ambiente, atmósfera, diálogo, narrador omnisciente, hipérbole, crónica, gradación, trama, desenlace · chủ đề: la construcción del género, la sexualidad, las relaciones de poder, la comunicación o falta de comunicación, el proceso creativo")}`,
    cam: { target: [ST.palabras, 1.4, 0], az: -4, el: 22, dist: 46 }, lit: 'dospalabras', look: {}, scene: 'palabras',
    fig: "Một bài diễn văn cho tất cả, hai từ cho một người",
  },
  {
    kicker: "3.A", title: "Viết bài so sánh văn bản", sub: "Q4: một tác phẩm bắt buộc đặt cạnh một tác phẩm bạn chưa từng thấy",
    body: `
      <p class="lede">Câu hỏi tự luận thứ tư cho bạn hai văn bản về cùng một chủ đề: một đoạn trích của tác phẩm bắt buộc và một văn bản không có trong danh sách. Bạn có khoảng ${M.EXAM.q4Min} phút để so sánh cách mỗi văn bản phát triển chủ đề, phân tích ít nhất một thủ pháp văn học trong mỗi văn bản. Câu được chấm trên ${M.EXAM.q4Pts} điểm: nội dung 1–5 và ngôn ngữ 1–5. Bạn viết bằng tiếng Tây Ban Nha.</p>
      <p>Hãy luyện với một bài thơ thuộc phạm vi công cộng, “Lo fatal” của Rubén Darío, và chủ đề <i>la introspección</i>:</p>
      ${poem(M.FATAL, "Rubén Darío, “Lo fatal”, <i>Cantos de vida y esperanza</i> (1905)")}
      <p>Trước hết, đánh dấu các thủ pháp trong mỗi văn bản (các dòng đỏ). Ở Darío: phép so sánh mở đầu, ghen tị với cái cây và hòn đá vì chúng ít cảm nhận hoặc không cảm nhận gì (“no hay dolor más grande que el dolor de ser vivo”); rồi <i>polisíndeton</i>, chuỗi “y … y … y” chồng nỗi sợ lên nỗi sợ không ngừng nghỉ; rồi câu hỏi bỏ ngỏ ở cuối. Ở “Borges y yo”: <i>desdoblamiento</i> của cái tôi thành “yo” và “Borges”, và nghịch lý của dòng cuối.</p>
      <p>Thứ hai, gắn mọi thủ pháp với chủ đề (các cung đến khối xanh), rồi so sánh. Cả hai người nói đều xét mình và thấy rằng hiểu bản thân thì đau. Người nói của Darío đau khổ chỉ vì có ý thức; người kể chuyện của Borges đau khổ vì trở thành một nhân vật công chúng mà ông không phân biệt được với chính mình. Cả hai kết thúc trong bất định: “¡y no saber a dónde vamos, / ni de dónde venimos!” và “no sé cuál de los dos…”.</p>
      <p>Thứ ba, luận đề: một phép so sánh, không phải hai bản tóm tắt.</p>
      ${essay("Tanto Darío como Borges presentan la introspección como una herida: en “Lo fatal” el polisíndeton acumula el miedo de la conciencia, y en “Borges y yo” el desdoblamiento hace que el yo se pierda en su propia imagen pública.")}`,
    cam: { target: [ST.compara, 1.6, 0.6], az: 0, el: 14, dist: 46 }, lit: 'tema', look: {}, scene: 'compara',
    fig: "Hai văn bản, một chủ đề",
  },
];

const nowBoom = s => M.WORKS[M.boomK(M.U(s, 'boom'))];
export const PLATES = {
  map: { text: "Châu Mỹ Latinh như một phù điêu giấy: nơi các tác giả của chương này sống và viết.", facts: () => [['authors', `${new Set(M.WORKS.map(w => w.author)).size}`], ['works', `${M.WORKS.length}`]] },
  countries: { text: "Quốc gia của tác phẩm đang sáng lên, nổi màu đỏ.", facts: s => [['now', `${nowBoom(s).title} · ${nowBoom(s).country}`]] },
  pins: { text: "Những nơi các truyện xuất phát hoặc diễn ra gần đó.", facts: () => [...new Set(M.WORKS.map(w => w.city))].map(c => [c, M.WORKS.filter(w => w.city === c).map(w => w.author.split(' ').at(-1)).filter((a, i, x) => x.indexOf(a) === i).join(', ')]) },
  timeline: { text: `Các tác phẩm theo năm xuất bản cuốn sách đầu tiên, ${M.TL.from}–${M.TL.to}; thập niên Boom màu xanh.`, facts: () => M.WORKS.map(w => [`${w.year}`, w.title]) },
  yo: { text: "Cái tôi riêng tư: người đi bộ qua Buenos Aires và sống.", facts: () => [["ông thích", "đồng hồ cát, bản đồ, cà phê, Stevenson"]] },
  borges: { text: "Tác giả công chúng, được nâng lên bởi danh tiếng: cái tên trong từ điển tiểu sử.", facts: () => [["ông nhận lấy", "những sở thích, biến thành đạo cụ của một diễn viên"]] },
  pagina: { text: "Trang giấy ta đang đọc: do một trong hai người viết, người kể chuyện không nói được là ai.", facts: () => [['device', 'paradoja']] },
  gustos: { text: "Những sở thích của người kể chuyện, lần lượt chuyển sang Borges.", facts: () => M.TASTES.map((t, i) => [`${i + 1}`, t]) },
  pregunta: { text: "Câu hỏi ở dòng cuối, không bao giờ được trả lời.", facts: () => [['effect', 'ambigüedad']] },
  linajes: { text: `Hai người ông của Dahlmann: Johannes Dahlmann, mục sư người Đức (đến năm ${M.SUR.arrived}), và Francisco Flores, bị giáo đâm chết ở biên giới. Ông chọn dòng criollo.`, facts: () => [['blue', "Châu Âu, sách vở"], ['red', "quá khứ criollo"]] },
  ciudad: { text: "Buenos Aires: thư viện nơi ông làm việc, nhà điều dưỡng nơi ông suýt chết.", facts: () => [["tượng trưng cho", 'civilización']] },
  tren: { text: "Chuyến tàu xuống phương Nam: ra khỏi thành phố và ngược về quá khứ.", facts: () => [["ông đọc", "Nghìn lẻ một đêm"]] },
  llanura: { text: "Đồng bằng: tiệm almacén, gaucho già, con dao găm, cuộc đấu dao.", facts: () => [["tượng trưng cho", "barbarie, và cái chết do ông tự chọn"]] },
  dahlmann: { text: "Juan Dahlmann, một thủ thư mơ được làm người ông criollo của mình.", facts: s => [['now', M.SUR.stops[Math.min(Math.floor(M.surU(M.U(s, 'sur')).walk * M.SUR.stops.length), M.SUR.stops.length - 1)]]] },
  sueno: { text: "Cách đọc thứ hai: có lẽ ông chết trong nhà điều dưỡng và mơ thấy cái chết mà ông muốn.", facts: () => [['support', "các chi tiết từ nhà điều dưỡng lặp lại ở miền Nam"]] },
  camino: { text: "Con đường ban đêm, từ những ngọn đồi đến Tonaya.", facts: () => [['light', "chỉ có ánh trăng"]] },
  tonaya: { text: "Tonaya, nơi có bác sĩ: điểm cuối của chặng đường.", facts: () => [['state', "Jalisco"]] },
  luna: { text: "Mặt trăng: ánh sáng để người cha bước đi, và làm đổ chiếc bóng chung của hai người.", facts: () => [['device', "ambiente, atmósfera"]] },
  padre: { text: "Người cha, già yếu và kiệt sức, cõng đứa con mà ông nguyền rủa.", facts: () => [["ông cõng anh", "vì người mẹ đã khuất"]] },
  hijo: { text: "Ignacio trên vai cha: một tên cướp và kẻ giết người, im lặng, có lẽ đã chết trước khi họ đến.", facts: s => [['answering', M.perrosU(M.U(s, 'perros')).walk > 0.6 ? "không còn" : 'barely']] },
  perros: { text: "Tiếng sủa: chỉ nghe thấy ở cuối, khi hy vọng mà nó tượng trưng đã mất.", facts: () => [["biểu tượng của", "sự giúp đỡ, thị trấn, hy vọng"]] },
  casa: { text: "Nhà của Filiberto ở Mexico City, và căn hầm của nó.", facts: () => [["nơi vị thần sống", "căn hầm"]] },
  agua: { text: "Nước từ đường ống rò rỉ: nguyên tố của thần mưa, làm bức tượng sống dậy.", facts: s => [['level', `${Math.round(100 * M.chacU(M.U(s, 'chac')).water)}%`]] },
  chacmool: { text: "Chac Mool, mua làm bản sao ở La Lagunilla: đá, rồi rêu, rồi thịt.", facts: s => [['now', M.chacU(M.U(s, 'chac')).flesh > 0.5 ? 'alive' : 'stone']] },
  acapulco: { text: "Acapulco: Filiberto chạy ra biển và chết đuối ở đó.", facts: () => [["tìm bằng", "người bạn của anh, người đọc nhật ký"]] },
  filiberto: { text: "Filiberto, một viên chức và nhà sưu tầm, có cuốn nhật ký là câu chuyện bên trong.", facts: () => [['narration', "cuốn nhật ký nằm trong khung của người bạn"]] },
  diario: { text: "Cuốn nhật ký, do người bạn đọc: khung truyện giữ hai cách đọc cùng để ngỏ.", facts: () => [['readings', "điên loạn, hoặc vị thần có thật"]] },
  ciudad2: { text: "Thành phố và bệnh viện: chiếc xe máy, vụ tai nạn, khu bệnh nhân.", facts: () => [["đọc trước hết như là", 'reality']] },
  selva: { text: "Rừng rậm của guerra florida, và phiến đá trên đỉnh đền.", facts: () => [["đọc trước hết như là", "một giấc mơ"]] },
  hombre: { text: "Một người đàn ông, hai thế giới; mỗi thế giới tỉnh dậy từ thế giới kia.", facts: s => [['episode', M.EPISODES[M.nocheU(M.U(s, 'noche')).ep]]] },
  tiempo: { text: "Thứ tự các đoạn: xanh ở thành phố, đỏ ở rừng rậm.", facts: () => M.EPISODES.map((e, i) => [`${i + 1}`, e]) },
  pueblo: { text: "Thị trấn, đóng cửa vì giờ ngủ trưa.", facts: () => [['hour', "đầu buổi chiều"]] },
  casacural: { text: "Nhà xứ, nơi bà xin chìa khóa nghĩa trang.", facts: () => [["bà xin", "la llave del cementerio"]] },
  tren2: { text: "Chuyến tàu qua những đồn điền chuối.", facts: () => [['passengers', "một người mẹ và con gái"]] },
  madre: { text: "Người mẹ: đang để tang, thẳng lưng, không xấu hổ vì con trai.", facts: () => [["con trai bà", "Carlos Centeno"]] },
  nina: { text: "Cô con gái, mười hai tuổi, ôm những bông hoa.", facts: () => [["cô mang", "hoa cho ngôi mộ"]] },
  mirada: { text: "Thị trấn ở các ô cửa sổ: tò mò và phán xét.", facts: s => [['watching', `${Math.floor(M.siestaU(M.U(s, 'siesta')).gaze * (M.WINDOWS + 6))}`]] },
  playa: { text: "Mũi đất cằn cỗi và biển đưa Esteban đến rồi đưa ông đi.", facts: () => [['before', "không hoa, cửa hẹp"]] },
  aldea: { text: `Ngôi làng khoảng ${M.HOUSES} ngôi nhà, được sơn lại và nới rộng sau khi có ông.`, facts: s => [['changed', `${Math.round(100 * M.ahogadoU(M.U(s, 'ahogado')).paint)}%`]] },
  ahogado: { text: "Esteban, người chết đuối: phép phóng đại hóa thành thân thể.", facts: () => [['device', 'hipérbole']] },
  mujeres: { text: "Những người phụ nữ lau rửa cho ông, đặt tên cho ông và tưởng tượng cuộc đời ông.", facts: () => [["họ đặt tên cho ông", "Esteban"]] },
  belisa: { text: "Belisa Crepusculario, người bán lời nói.", facts: () => [["bà bán", "thơ, thư, lời chửi rủa, giấc mơ"]] },
  coronel: { text: "Viên Đại tá, người muốn làm Tổng thống và rồi không thể quên bà.", facts: () => [["người của ông", "el Mulato"]] },
  discurso: { text: "Bài diễn văn bà viết cho ông: lời nói công khai, dành cho đám đông.", facts: () => [['effect', "đám đông bị thuyết phục"]] },
  pueblo2: { text: "Đám đông nghe bài diễn văn.", facts: () => [["họ nghe", "bài diễn văn, không phải hai từ"]] },
  dospalabras: { text: "Hai từ bí mật, món quà của bà: không bao giờ được tiết lộ cho người đọc.", facts: () => [['device', 'ambigüedad']] },
  fatal: { text: "Darío, “Lo fatal” (1905): không có trong danh sách bắt buộc. Màu đỏ: các dòng có thủ pháp.", facts: () => [['devices', "so sánh, polisíndeton, câu hỏi bỏ ngỏ"]] },
  borgesyo: { text: "Ghi chú của bạn về “Borges y yo”: trong kỳ thi bạn nhận một đoạn trích; ở đây là bản tóm tắt của bạn.", facts: () => [['devices', "desdoblamiento, paradoja"]] },
  tema: { text: "Chủ đề đề bài nêu: la introspección. Mọi thủ pháp đều gắn với nó.", facts: () => [['ties', `${M.FATAL_MARKS.length + 2}`]] },
  tesis: { text: "Luận đề: một câu so sánh cách hai văn bản phát triển chủ đề.", facts: () => [['scored', `nội dung 1–5, ngôn ngữ 1–5`]] },
};
