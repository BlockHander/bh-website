// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every number comes from model.js. Public-domain texts are copied from es.wikisource (the URL beside each);
// San Manuel Bueno, mártir (1931) is still under US copyright, so it is described, not quoted (the one line given is the
// Apostles' Creed, which the novel's villagers recite). Explanations in English; quotations and terms in Spanish.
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
const es = t => `<i lang="es">${t}</i>`;
const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));

// Darío, “A Roosevelt”, Cantos de vida y esperanza (1905), as in the Madrid edition of 1918 (its punctuation kept):
// https://es.wikisource.org/wiki/A_Roosevelt
const ROOSEVELT = ["Es con voz de la Biblia, o verso de Walt Whitman,", "que habría que llegar hasta ti, Cazador!", "Primitivo y moderno, sencillo y complicado,", "con un algo de Washington y cuatro de Nemrod!", "Eres los Estados Unidos,", "eres el futuro invasor", "de la América ingenua que tiene sangre indígena,", "que aun reza a Jesucristo y aun habla en español."];
// a listening passage written for Atlas: a short talk on Modernismo, by a (fictional) Mexican professor
const LECTURE = [['A', "El modernismo nació en América, no en España. En 1888 el nicaragüense Rubén Darío publicó en Chile un libro breve, Azul, y con él cambió la manera de escribir en nuestra lengua. Los modernistas buscaban la música del verso, los colores, los perfumes, los cisnes y las princesas de tierras lejanas. Pero no todo era evasión. Después de 1898, cuando los Estados Unidos entraron en Cuba y Puerto Rico, el mismo Darío escribió poemas sobre el destino de la América hispana, como “A Roosevelt”. En España, ese mismo año de derrota hizo que un grupo de escritores, la llamada Generación del 98, mirara hacia adentro: hacia Castilla, hacia la fe y hacia la identidad del país."]];

export const PAGES = [
  {
    kicker: "Chương 5", title: "La Generación del 98 y el Modernismo", sub: "một đế quốc đã mất, một lục địa văn chương mới",
    body: `
      <p class="lede">Năm ${M.WAR.start}, Tây Ban Nha thua một cuộc chiến ngắn với Hoa Kỳ và mất theo đó phần cuối cùng của đế quốc: theo Hiệp ước Paris, nước này nhượng ${M.WAR.lost.join(', ')}. Người Tây Ban Nha gọi đơn giản là “el Desastre”.</p>
      <p>Các nhà văn ở cả hai bờ Đại Tây Dương đáp lại ngay trong năm ấy. Ở Tây Ban Nha, một nhóm về sau được gọi là ${es("Generación del 98")} quay vào bên trong, tự hỏi Tây Ban Nha là gì, tin vào điều gì và còn lại gì. Ở châu Mỹ Latinh, nơi một nền thơ mới mang tên ${es("Modernismo")} đã bắt đầu từ một thập niên trước, các nhà văn hỏi châu Mỹ của chính họ là gì, và họ mang ơn hay phải e sợ điều gì từ cường quốc đang lên ở phía bắc.</p>
      <p>Hình vẽ lập bản đồ cho đơn vị này: Tây Ban Nha màu xanh; màu đỏ là Cuba và Puerto Rico, mất vào năm ${M.WAR.treaty} (Philippines và Guam nằm ngoài bản đồ này); và những nơi năm tác phẩm bắt buộc ra đời. José Martí viết ở Cuba và trong những năm lưu vong ở New York; Rubén Darío sinh ra ở Nicaragua; Antonio Machado và Miguel de Unamuno viết ở Castilla; Horacio Quiroga, sinh ở Uruguay, đặt các truyện của mình trong rừng rậm Misiones, Argentina.</p>
      <p>Các tác phẩm bắt buộc là bài tiểu luận “Nuestra América” của Martí (${W.marti.y}), bài thơ “A Roosevelt” của Darío (${W.roosevelt.y}), bài thơ “He andado muchos caminos” của Machado (${W.machado.y}), truyện “El hijo” của Quiroga (${W.quiroga.y}) và tiểu thuyết ngắn <i>San Manuel Bueno, mártir</i> của Unamuno (${W.unamuno.y}). CED dành cho đơn vị này khoảng ${M.PERIODS[0]}–${M.PERIODS[1]} tiết học.</p>
      <p>Như ở mọi đơn vị, khóa học đòi hỏi năm điều ở mỗi tác phẩm: chủ đề, các thủ pháp văn học và hiệu quả của chúng, thể loại, cách nó phản ánh thời kỳ hay trào lưu của mình, và các bối cảnh đã định hình nó. ${M.EXAM.mcq} câu trắc nghiệm của kỳ thi (${M.EXAM.listen} câu trong đó là nghe) và ${M.EXAM.frq} câu tự luận kiểm tra cả năm điều ấy, bằng tiếng Tây Ban Nha.</p>
`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 62, dist: 84 }, lit: 'colonies', look: {}, scene: 'map',
    fig: "Năm 1898 và các nhà văn của đơn vị",
  },
  {
    kicker: "2.C", title: "Hai trào lưu", sub: "Modernismo ở châu Mỹ, Generación del 98 ở Tây Ban Nha",
    body: `
      <p class="lede">The unit holds two movements that overlap in time but face different ways. Relating a text to its period or movement is a core skill, and the exam’s first free-response question asks you to name the period of an excerpt.</p>
      <p><b>${es("Modernismo")}</b> (in red on the strip) began in Spanish America. Its usual starting date is Darío’s <i>Azul…</i>, published in Valparaíso, Chile, in 1888; Martí’s prose and early verse are counted among its forerunners. The ${es('modernistas')} wanted a new music in Spanish verse, renewed meters, rich colour and sensation (${es('sinestesia')}), exotic and classical images (swans, princesses, Greek gods) and a cosmopolitan culture. After 1898 the movement also turned to public themes: Hispanic identity and the power of the United States.</p>
      <p><b>The ${es("Generación del 98")}</b> (in blue) is a Spanish group: Unamuno, Machado, Azorín, Pío Baroja, Valle-Inclán and others, named after the “Disaster” (Azorín gave the label currency in 1913). Their writing is sober rather than ornamental. It returns to the landscape of Castile, to Spain’s history and soul, and to personal questions of faith, doubt and death.</p>
      <p>Listen to a short talk on the two movements, as the exam’s listening section might give it. On the real exam a presentation is played once.</p>
      ${listen(LECTURE, { lang: 'es-MX', label: "Escucha la presentación", kind: 'lecture', plays: 1 })}
      <p>The figure sets the five works on the strip: red blocks for the Americas’ Modernismo and its heirs, blue for the Spaniards of 1898.</p>`,
    cam: { target: [ST.movements + 1, 1, 0.4], az: 0, el: 40, dist: 58 }, lit: 'modernismo', look: {}, scene: 'movements',
    fig: "Modernismo và Generación del 98, 1880–1940",
  },
  {
    kicker: "2.E", title: "“Nuestra América”", sub: "José Martí, 1891: hãy biết mình trước khi gã khổng lồ đến",
    body: `
      <p class="lede">“Nuestra América” là một bài tiểu luận (${es('ensayo')}), xuất bản tháng 1 năm ${W.marti.y} ở New York và Mexico City bởi José Martí, một nhà thơ Cuba lưu vong, người sẽ hy sinh khi chiến đấu cho nền độc lập của Cuba năm 1895. Luận điểm của bài: các nước cộng hòa non trẻ của châu Mỹ Latinh phải hiểu chính dân tộc mình và cai trị dựa trên hiểu biết đó, không dựa vào những mô hình nhập khẩu, và phải đoàn kết trước một người láng giềng hùng mạnh không hiểu họ.</p>
      ${''}${prose([
        "Ya no podemos ser el pueblo de hojas, que vive en el aire, con la copa cargada de flor, restallando o zumbando, según la acaricie el capricho de la luz, o la tundan y talen las tempestades: ¡los árboles se han de poner en fila, para que no pase el gigante de las siete leguas!"],
        "José Martí, “Nuestra América” (1891)")}
      <p>Bài tiểu luận lập luận bằng ${es('metáforas')} (ẩn dụ). “Pueblo de hojas” rải rác, phó mặc cho mọi cơn gió, phải trở thành những cái cây đứng thành hàng: đoàn kết là phòng thủ. “Gigante de las siete leguas”, lấy từ đôi ủng trong truyện cổ tích bước một bước là bảy dặm, là Hoa Kỳ, mà tham vọng của nó Martí đã quan sát tại Hội nghị Liên Mỹ ở Washington (1889–90). Ở trong nước, mối nguy là một ${es('tigre')} đang chờ “detrás de cada árbol”: quá khứ thuộc địa vẫn sống bên trong các nước cộng hòa (“La colonia continuó viviendo en la república”).</p>
      <p>Phương thuốc là tự hiểu mình. “El gobierno ha de nacer del país.” “La universidad europea ha de ceder a la universidad americana.” Thế giới có thể được ghép vào, “pero el tronco ha de ser el de nuestras repúblicas”. Ngay cả thứ rượu chua cũng là niềm tự hào: “El vino, de plátano; y si sale agrio, ¡es nuestro vino!”</p>
      <p>Các thuật ngữ CED cho tác phẩm: ${es("metáfora, símil, símbolo, metonimia, hipérbole, tono, antítesis, paradoja")}. Chủ đề: ${es("las sociedades en contacto")}; ${es("el imperialismo")}; ${es("el nacionalismo y el regionalismo")}. Hãy để ý các phép đối lập mang lập luận: “el libro importado” đối với “el hombre natural”, “la falsa erudición” đối với “la naturaleza”.</p>
      ${essay("Martí convierte la geografía en argumento: el “pueblo de hojas” que se dispersa con el viento debe hacerse fila de árboles, porque sólo una América que se conoce a sí misma podrá detener al “gigante de las siete leguas”.")}
`,
    cam: { target: [ST.marti - 1, 1.8, 0], az: -6, el: 22, dist: 34 }, lit: 'trees', look: {}, scene: 'marti',
    fig: "Những cái cây xếp thành hàng",
  },
  {
    kicker: "1.C", title: "“A Roosevelt”", sub: "Rubén Darío, 1904: lời hô gọi người thợ săn",
    body: `
      <p class="lede">Darío viết “A Roosevelt” năm ${M.POEM_YEAR}, một năm sau khi Hoa Kỳ ủng hộ Panama ly khai khỏi Colombia để xây kênh đào, và đăng nó trong <i>Cantos de vida y esperanza</i> (${M.BOOK_YEAR}). Đây là ${es("Modernismo")} chuyển sang chính trị.</p>
      ${poem(ROOSEVELT, "Rubén Darío, “A Roosevelt”, <i>Cantos de vida y esperanza</i> (1905), các dòng 1–8")}
      <p>Cả bài thơ là một ${es('apóstrofe')} (hô ngữ): giọng thơ nói thẳng với Theodore Roosevelt, “Cazador”, người đi săn thú lớn. Nó dựng chân dung ông ta từ ${es('antítesis')} và ${es('paradojas')}: “Primitivo y moderno, sencillo y complicado”, “un algo de Washington y cuatro de Nemrod” (vị vua thợ săn trong Kinh Thánh). Ông là “el futuro invasor” của “la América ingenua”.</p>
      <p>Rồi bài thơ xoay chiều trên một từ, “No.”, và trên “Mas”, để đáp lại bằng “la América nuestra”: một ${es('enumeración')} dài về những gì châu Mỹ ấy có mà Hoa Kỳ thiếu, từ vị vua thi sĩ Netzahualcóyotl và Moctezuma đến “la América católica, la América española”. Hình ảnh mang tính thần thoại và gợi cảm (“vive de luz, de fuego, de perfume, de amor”), và dãy Andes trở thành một thân thể có “vértebras enormes” rung lên khi Hoa Kỳ cựa mình (${es('prosopopeya')}, nhân hóa). Tượng Nữ thần Tự do “levanta su antorcha en Nueva York”, soi sáng “el camino de la fácil conquista”: tự do như một ${es('símbolo')} mỉa mai.</p>
      <p>Câu cuối giáng đòn: “Y, pues contáis con todo, falta una cosa: Dios!” Hình vẽ xếp hai nửa chồng lên nhau, Hoa Kỳ màu xanh và “la América nuestra” màu đỏ, với một chỗ trống duy nhất trên chồng màu xanh.</p>
      <p>Hình thức: phần lớn là ${es('alejandrinos')} (14 âm tiết, 7 + 7) xen những dòng ngắn hơn, một nhịp điệu tự do, kiểu Whitman, mà CED liệt kê là ${es("verso libre")}. Chủ đề: ${es("las sociedades en contacto, el imperialismo, el nacionalismo y el regionalismo")}.</p>
`,
    cam: { target: [ST.roosevelt, 2.4, 0.6], az: 0, el: 14, dist: 30 }, lit: 'america', look: {}, scene: 'roosevelt',
    fig: "Hai châu Mỹ, xếp chồng",
  },
  {
    kicker: "1.C", title: "“He andado muchos caminos”", sub: "Antonio Machado: người đi bộ đã thấy hai loại người",
    body: `
      <p class="lede">Antonio Machado (Seville, 1875 – Collioure, 1939) đưa bài thơ này vào <i>Soledades. Galerías. Otros poemas</i> (${W.machado.y}), bản mở rộng của tập thơ đầu tay <i>Soledades</i> (1903). Người nói trong thơ là một lữ khách đã thấy thế gian và chia con người thành hai loại.</p>
      ${''}${poem(M.MACHADO, "Antonio Machado, “He andado muchos caminos”, <i>Soledades. Galerías. Otros poemas</i>")}
      ${listen(M.MACHADO.filter(Boolean).map(l => ['A', l]), { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p>Hình thức là của ballad xưa: ${M.MACHADO.filter(Boolean).length} ${es('octosílabos')} với ${es("rima asonante")} trong ${M.ASSONANCE} ở các dòng chẵn (veredas, riberas, tristezas, negra…). Hình vẽ đếm dòng đầu: “He‿an-da-do-mu-chos-ca-mi-nos”, tám âm tiết khi “He andado” được nối bằng ${es('sinalefa')}, trọng âm cuối rơi vào âm tiết thứ bảy.</p>
      <p>Mở đầu là ${es('hipérbole')} (cường điệu): “cien mares”, “cien riberas”. Rồi hai hạng người. Kẻ xấu kiêu căng và u ám, “borrachos de sombra negra” (một ${es('metáfora')}: say không phải vì rượu mà vì bóng tối), và “pedantones al paño”, những kẻ rình rập giấu mặt “miran, callan y piensan / que saben”. Lời phán xét về họ là một khổ hai dòng đứng riêng trên trang: “Mala gente que camina / y va apestando la tierra…”</p>
      <p>Người tốt “danzan o juegan”, cày “sus cuatro palmos de tierra”, uống rượu nơi có rượu và “agua fresca” nơi không có, và cuối cùng “descansan bajo la tierra”. “Tierra” khép ba khổ thơ: mảnh đất họ cày, mặt đất kẻ xấu làm ô uế, nấm mồ. Những người giản dị sống hòa hợp với thời gian và cái chết; đó là đạo lý lặng lẽ của bài thơ, và là một ${es('símbolo')} về Tây Ban Nha của năm 98 mà thế hệ ấy hy vọng tìm thấy trong các ngôi làng.</p>
      <p>Thuật ngữ CED: ${es("hipérbole, alusión, imagen, símbolo, metáfora")}. Chủ đề: ${es("las relaciones interpersonales; el individuo y la comunidad; la amistad y la hostilidad")}.</p>
`,
    cam: { target: [ST.machado - 4, 1.8, 0.6], az: -6, el: 20, dist: 44 }, lit: 'good', look: {}, scene: 'machado',
    fig: "Octosílabo và con đường",
  },
  {
    kicker: "1.E", title: "<i>San Manuel Bueno, mártir</i>", sub: "Miguel de Unamuno, 1931: vị linh mục không thể tin",
    body: `
      <p class="lede">Unamuno (Bilbao, 1864 – Salamanca, 1936), hiệu trưởng Đại học Salamanca, viết tiểu thuyết ngắn này năm 1930 và xuất bản năm ${W.unamuno.y}. Đó là cuốn sách lớn về nghi ngờ của Generación del 98. (Tác phẩm vẫn còn bản quyền ở Hoa Kỳ, nên trang này mô tả chứ không trích dẫn.)</p>
      <p><b>Khung truyện.</b> Người kể là ${es("Ángela Carballino")}, nhiều năm sau viết hồi ký về Don Manuel, cha xứ của làng Valverde de Lucerna. Trong một phần kết ngắn, một giọng thứ hai, tự xưng là tác giả, nói bản thảo đã đến tay mình và ông đã xuất bản nguyên như vậy. Khung truyện đó là ${es('metaficción')} (siêu hư cấu): cuốn tiểu thuyết tự cho thấy nó đang được viết ra và được truyền lại, và hỏi người đọc rằng một câu chuyện về một vị thánh đáng tin đến đâu (${es("narrador fidedigno o no fidedigno")}).</p>
      <p><b>Bí mật.</b> Don Manuel được yêu mến như một vị thánh: ông làm việc, an ủi, hòa giải những mối bất hòa. Nhưng khi cả làng đọc Kinh Tin Kính, giọng ông im bặt ở câu “creo en la resurrección de la carne y la vida perdurable”. Lázaro, em trai của Ángela, từ châu Mỹ trở về với tư cách người hoài nghi, biết được lý do: Don Manuel không tin vào sự sống đời đời, nhưng vẫn giữ đức tin của dân làng vì ông nghĩ nó khiến cuộc sống của họ chịu đựng được. Ông là một ${es('mártir')} của lời nói dối ấy.</p>
      <p><b>Bối cảnh như biểu tượng.</b> Ngôi làng nằm giữa một cái hồ và một ngọn núi. Ngọn núi tượng trưng cho đức tin và sức chịu đựng; mặt hồ lặng, dưới đó người ta nói có một ngôi làng chìm, tượng trưng cho nghi ngờ, và cho đời sống bên dưới bề mặt mà Don Manuel che giấu. Hình vẽ xếp ba khung của lời kể, với hồi ký của Ángela màu xanh, và đặt hồ, núi và những ngôi nhà chìm lên trên.</p>
      <p>Thuật ngữ CED: ${es("flashback, ambigüedad, personaje, narrador fidedigno o no fidedigno, símil, metáfora, símbolo, punto de vista, trama, desdoblamiento, metaficción, yuxtaposición")}. Chủ đề: ${es("la dualidad del ser; la espiritualidad y la religión; la imagen pública y la imagen privada; la introspección")}. Năm 2025, đây là tác phẩm của bài luận một văn bản của kỳ thi (câu 3), về tiểu thuyết như một thể loại và Tây Ban Nha đầu thế kỷ 20.</p>
`,
    cam: { target: [ST.unamuno, 2.2, 0.4], az: -8, el: 32, dist: 54 }, lit: 'manuel', look: {}, scene: 'unamuno',
    fig: "Cái hồ, ngọn núi, và người kể",
  },
  {
    kicker: "1.F", title: "“El hijo”", sub: "Horacio Quiroga, 1928: một người cha, một phát súng, và chuyến đi bộ về nhà vui vẻ",
    body: `
      <p class="lede">Horacio Quiroga (Salto, Uruguay, 1878 – Buenos Aires, 1937) khởi đầu là một ${es('modernista')} và trở thành nhà viết truyện ngắn lớn của vùng sông Plate, sống nhiều năm trong rừng rậm Misiones. “El hijo” (${W.quiroga.y}) diễn ra ở đó trong một ngày hè.</p>
      ${''}${prose([
        "Es un poderoso día de verano en Misiones, con todo el sol, el calor y la calma que puede deparar la estación. La naturaleza plenamente abierta, se siente satisfecha de sí.",
        "Como el sol, el calor y la calma ambiente, el padre abre también su corazón a la naturaleza."],
        "Horacio Quiroga, “El hijo” (1928), phần mở đầu")}
      <p>Một người cha góa để đứa con trai ${M.SON_AGE} tuổi tự đi săn với khẩu súng săn, như ông đã huấn luyện. Người cha mắt yếu và từng bị ảo giác: có lần ông “thấy” đứa bé bị giết trong xưởng. Ông nghe một tiếng súng, lúc mười giờ. Trưa qua, rồi mười hai giờ rưỡi; đứa bé chưa về. Người cha vào rừng, sợ gọi tên con vì gọi tên sẽ là “la confesión de su muerte”. Cuối cùng ông thấy con bước ra từ một lối nhỏ, ôm lấy con, và hai cha con đi bộ về nhà, người cha mỉm cười.</p>
      <p>Rồi đoạn cuối lật ngược tất cả: “Sonríe de alucinada felicidad… Pues ese padre va solo.” Đứa con nằm bên một cột hàng rào, vướng trong dây thép gai, “muerto desde las diez de la mañana”. Cái kết có hậu là một ảo giác. Hình vẽ giữ chiếc đồng hồ: tiếng súng lúc mười giờ, cậu bé màu đỏ ở hàng rào từ lúc đó, và đứa con màu xanh mà người cha tưởng tượng ở bên cạnh trên đường về nhà.</p>
      <p>Lời kể ở thì hiện tại, sát với tâm trí người cha (người kể ngôi thứ ba lách vào ${es("fluir de conciencia")} của ông, dòng ý thức), nên người đọc chia sẻ hy vọng và ${es('desdoblamiento')} của ông, sự tách biệt giữa điều ông thấy và điều có thật. Thiên nhiên được nhân hóa (${es('prosopopeya')}): nó “se siente satisfecha”, về sau “se halla detenida… esperándolo”. CED còn liệt kê ${es("ambiente, ambigüedad, narrador fidedigno o no fidedigno")} và ${es('metaficción')}. Chủ đề: ${es("las relaciones familiares; la construcción de la realidad")}.</p>
`,
    cam: { target: [ST.quiroga + 1.5, 2, 0.4], az: -6, el: 26, dist: 44 }, lit: 'ghost', look: {}, scene: 'quiroga',
    fig: "Một ngày hè, theo đồng hồ",
  },
  {
    kicker: "5.B", title: "Trong kỳ thi: giải thích văn bản", sub: "tác giả, thời kỳ và chủ đề trong một đoạn văn",
    body: `
      <p class="lede">Câu tự luận 1 là một câu trả lời ngắn khoảng 15 phút. Bạn đọc một đoạn trích từ một tác phẩm bắt buộc, không được nêu tên trên trang. Trong một đoạn văn, bằng tiếng Tây Ban Nha, bạn xác định <b>tác giả</b> và <b>thời kỳ</b>, rồi giải thích một <b>chủ đề</b> cho trước phát triển thế nào trong đoạn trích trong mối quan hệ với toàn tác phẩm.</p>
      <p>Bài được chấm ${M.EXAM.q1Pts} điểm: nội dung 1–3 và ngôn ngữ 1–3, mỗi phần xét trên toàn bài. Điểm 3 về nội dung giải thích sự phát triển của chủ đề bằng bằng chứng phù hợp và gọi đúng tên thời kỳ (nêu tác giả thì tốt nhưng điều điểm 3 đòi hỏi là thời kỳ). Chỉ nhắc lại đề bài thì được 0.</p>
      <p>Lấy những dòng cuối của “El hijo” với chủ đề ${es("la construcción de la realidad")}. Gom các cụm từ dựng nên nó (màu đỏ trong hình): “alucinada felicidad”, “se apoya en el vacío”, “muerto desde las diez de la mañana”. Gọi tên tác giả và thời kỳ (Horacio Quiroga; đầu thế kỷ hai mươi, một người Uruguay viết sau ${es("Modernismo")}). Rồi giải thích: đoạn trích cho thấy cả chuyến về nhà của người cha do tâm trí ông dựng nên, và nó nối lại với phần đầu truyện, nơi người kể đã cảnh báo về ảo giác của ông.</p>
      ${essay("El fragmento pertenece a “El hijo”, cuento de Horacio Quiroga, escritor uruguayo de principios del siglo XX. Aquí la realidad se construye y se destruye en dos frases: el padre “sonríe de alucinada felicidad”, pero “su brazo se apoya en el vacío”. Toda la escena del regreso, que el lector había creído, es una alucinación. El final cumple lo que el narrador anunció al principio, cuando contó que el padre, “de estómago y vista débiles”, sufría alucinaciones; la tragedia es que la mente del padre crea la única realidad que puede soportar, mientras el hijo yace “muerto desde las diez de la mañana”.")}
      <p>Hai thói quen tạo nên khác biệt. Trích những cụm từ ngắn và nói mỗi cụm làm gì; và nối đoạn trích với toàn tác phẩm, như đề bài yêu cầu, trong một câu.</p>
`,
    cam: { target: [ST.skill + 0.5, 1.6, 0], az: -4, el: 10, dist: 36 }, lit: 'claim', look: {}, scene: 'skill',
    fig: "Bằng chứng, tác giả và thời kỳ, chủ đề",
  },
];

const tNow = s => M.hm(M.quirogaT(M.U(s, 'quiroga')));
export const PLATES = {
  spain: { text: "Tây Ban Nha năm 1898: cuộc chiến với Hoa Kỳ chấm dứt phần còn lại của đế quốc bắt đầu từ năm 1492.", facts: () => [['war', `${M.WAR.start}`], ['treaty', `Paris, 10 tháng 12 năm ${M.WAR.treaty}`]] },
  colonies: { text: "Cuba và Puerto Rico, các thuộc địa Caribe mà Tây Ban Nha mất năm 1898; Philippines và Guam cũng bị nhượng.", facts: () => [['lost', M.WAR.lost.join(', ')]] },
  writers: { text: "Nơi các nhà văn của đơn vị đã sống và viết.", facts: () => M.PLACES.map(p => [p.name, p.who]) },
  timeline: { text: `Các năm ${M.TL.from}–${M.TL.to}, đánh dấu mỗi năm năm.`, facts: () => M.WORKS.map(w => [`${w.y}`, `${w.who}, ${w.what}`]) },
  modernismo: { text: "Modernismo: sinh ra ở châu Mỹ Latinh; nhạc điệu, màu sắc và văn hóa thế giới, rồi bản sắc Hispano.", facts: () => [['years', `${M.SPANS[0].a}–${M.SPANS[0].b}`], ['leader', "Rubén Darío"]] },
  noventa: { text: "Generación del 98: những người Tây Ban Nha viết sau “Thảm họa”, về Castilla, lịch sử, đức tin và nghi ngờ.", facts: () => [['years', `${M.SPANS[1].a}–${M.SPANS[1].b}`], ['writers', "Unamuno, Machado, Azorín, Baroja, Valle-Inclán"]] },
  works: { text: "Năm tác phẩm bắt buộc, mỗi tác phẩm đứng ở năm xuất bản của nó.", facts: () => M.WORKS.map(w => [w.what, `${w.y}`]) },
  ground: { text: "Châu Mỹ của bài tiểu luận: các nước cộng hòa từ Río Bravo đến Patagonia.", facts: () => [["viết bởi", "José Martí"], ['published', `Tháng 1 năm ${W.marti.y}`]] },
  trees: { text: "“¡los árboles se han de poner en fila, para que no pase el gigante de las siete leguas!” Đoàn kết là phòng thủ.", facts: s => [["thành hàng", `${Math.round(100 * M.martiU(M.U(s, 'marti')).line)}%`]] },
  giant: { text: "Gã khổng lồ đi ủng bảy dặm: Hoa Kỳ, người láng giềng không hiểu châu Mỹ Latinh.", facts: () => [['danger', "“El desdén del vecino formidable”"]] },
  tiger: { text: "“El tigre espera, detrás de cada árbol”: những thói quen thuộc địa vẫn sống bên trong các nước cộng hòa.", facts: () => [['', "“La colonia continuó viviendo en la república”"]] },
  us: { text: "Chân dung Hoa Kỳ trong bài thơ: mạnh, có học, giàu, thờ Hercules và Mammon.", facts: () => M.US_TRAITS.map((t, i) => [`${i + 1}`, `“${t}”`]) },
  america: { text: "“la América nuestra”: thơ ca cổ xưa, các đế quốc cổ đại, Công giáo và nói tiếng Tây Ban Nha, sống “de Amor”.", facts: () => M.AM_TRAITS.map((t, i) => [`${i + 1}`, `“${t}”`]) },
  god: { text: "Câu cuối: “Y, pues contáis con todo, falta una cosa: Dios!” Có tất cả trừ Thượng đế.", facts: () => [['device', "phép đối lập cuối cùng của bài thơ"]] },
  poet: { text: "Giọng thơ gọi Roosevelt là “tú”, và về sau gọi Hoa Kỳ là “vosotros”: một hô ngữ.", facts: () => [['addressee', '“Cazador”']] },
  poem: { text: "Bài thơ của Machado, từng dòng; màu xanh là các dòng chẵn, có chung vần nguyên âm é-a.", facts: () => [['lines', `${M.MACHADO.filter(Boolean).length}`], ['meter', 'octosílabo']] },
  meter: { text: `Dòng đầu được đếm: ${M.SYL} âm tiết, trọng âm cuối ở âm tiết thứ ${M.STRESS} (màu đỏ).`, facts: s => [['counted', `${Math.min(Math.floor(M.machadoU(M.U(s, 'machado')).count + 0.001), M.SYL)} of ${M.SYL}`]] },
  road: { text: "“He andado muchos caminos, / he abierto muchas veredas”: người nói như một lữ khách và nhân chứng.", facts: () => [['hyperbole', "“cien mares”, “cien riberas”"]] },
  bad: { text: "Những kẻ kiêu căng, u ám và những kẻ biết tuốt ẩn mình: “Mala gente que camina / y va apestando la tierra…”", facts: () => [['metaphor', "“borrachos de sombra negra”"]] },
  good: { text: "Những người giản dị nhảy múa, cày mảnh đất nhỏ của mình, và cuối cùng nghỉ ngơi “bajo la tierra”.", facts: () => [["họ làm việc", "“sus cuatro palmos de tierra”"]] },
  frames: { text: "Ba khung: phần kết của tác giả bao quanh hồi ký của Ángela bao quanh cuộc đời Don Manuel.", facts: () => M.FRAMES.map((f, i) => [`${i + 1}`, f]) },
  lake: { text: "Cái hồ: mặt nước lặng trên một ngôi làng chìm trong truyền thuyết; nghi ngờ, và điều ẩn giấu.", facts: () => [["biểu tượng của", "nghi ngờ, chiều sâu ẩn giấu"]] },
  village: { text: "Ngôi làng được cho là nằm dưới hồ: một cuộc sống bị chôn vùi, như bí mật của Don Manuel.", facts: () => [['', "một truyền thuyết dân làng kể"]] },
  mountain: { text: "Ngọn núi trên hồ: đức tin và sức chịu đựng, đứng trên nghi ngờ.", facts: () => [["biểu tượng của", 'faith']] },
  manuel: { text: "Don Manuel: được yêu mến như một vị thánh, im lặng ở “la resurrección de la carne y la vida perdurable”.", facts: () => [['secret', "ông không thể tin vào sự sống đời đời"]] },
  angela: { text: "Ángela Carballino, người kể: bà viết cuộc đời ông từ trí nhớ, nhiều năm sau khi ông mất.", facts: () => [["điểm nhìn", "ngôi thứ nhất, một nhân chứng"]] },
  monte: { text: "Misiones: “un poderoso día de verano”, với monte, bañado và những picada đỏ.", facts: () => [['time', "một ngày, ba giờ kém mười"]] },
  workshop: { text: "Xưởng, nơi người cha từng “thấy” con bị đạn giết: ảo giác đầu tiên.", facts: () => [["ông đang", "giũa khóa thắt lưng"]] },
  fence: { text: "Hàng rào dây thép gai. Khi băng qua nó với khẩu súng trong tay, cậu bé đã ngã.", facts: () => [['when', M.hm(M.TIMES.shot)]] },
  father: { text: "Người cha: một người góa “sin otra fe ni esperanza que la vida de su hijo”.", facts: s => [['now', tNow(s)]] },
  son: { text: `Người con, ${M.SON_AGE} tuổi, ra ngoài với khẩu Saint-Étienne: màu đỏ, nơi cậu thực sự đang ở.`, facts: s => [['now', M.quirogaT(M.U(s, 'quiroga')) >= M.TIMES.shot ? "ở hàng rào" : 'hunting']] },
  ghost: { text: "Người con mà người cha thấy quay về và cùng đi bộ về nhà: một ảo giác. “Pues ese padre va solo.”", facts: () => [["ông nói", '“Piapiá…”']] },
  clock: { text: "Chiếc đồng hồ của câu chuyện: tiếng súng lúc mười giờ, trưa, mười hai giờ rưỡi, ba giờ.", facts: s => [['time', tNow(s)]] },
  hijoleaf: { text: "Những dòng cuối của “El hijo”, như đã in; màu đỏ là ba cụm từ dùng làm bằng chứng.", facts: () => M.HIJO_MARKS.map((m, i) => [`${i + 1}`, `“${m.words}”`]) },
  evidence: { text: "Bước 1: bằng chứng, trích chính xác.", facts: () => [['count', `${M.SKILL_MARKS}`]] },
  who: { text: "Bước 2: tác giả và thời kỳ. Thời kỳ là điều điểm nội dung cao nhất đòi hỏi.", facts: () => [['author', "Horacio Quiroga"], ['period', "đầu thế kỷ 20"]] },
  claim: { text: "Bước 3: chủ đề phát triển thế nào, nối với toàn truyện.", facts: () => [['scored', `nội dung 1–3 + ngôn ngữ 1–3 = ${M.EXAM.q1Pts}`]] },
};
