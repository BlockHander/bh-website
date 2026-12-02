// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Public-domain poems (Lorca's 1928 romance, Storni's 1919 poem) are
// quoted whole from the first editions named in model.js. The copyrighted works of the unit (La casa de Bernarda Alba,
// Dragún, Neruda, Guillén, Morejón, Julia de Burgos) are described in Atlas's own words, with at most one line quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/vi/js/speech.js';

const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
// a model sentence for an answer, in Spanish as the exam asks
const essay = t => `<p style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));

export const PAGES = [
  {
    kicker: "Chương 6", title: "Teatro y poesía del siglo XX", sub: "sân khấu, ballad và cái tôi bị chia đôi",
    body: `
      <p class="lede">Đơn vị 6 của khóa học gồm tám tác phẩm viết giữa ${W.storni.year} và ${W.morejon.year}, từ Madrid và Granada đến Havana, San Juan và Buenos Aires: hai vở kịch và sáu bài thơ. Chúng đến từ một thế kỷ của các phong trào tiên phong, nội chiến, độc tài và cách mạng.</p>
      <p>Hình vẽ chạy qua thế kỷ dọc một đường và ghim mỗi tác phẩm ở nơi nó được viết. Ở Tây Ban Nha, các nhà thơ của thập niên 1920 (về sau gọi là <i>Generación del 27</i>) kết hợp các hình thức Tây Ban Nha cổ như ballad với những hình ảnh gây sửng sốt của phong trào tiên phong (<i>las vanguardias</i>). Federico García Lorca là một trong số họ. Nội chiến Tây Ban Nha (${M.WAR[0]}–${M.WAR[1]}) chấm dứt thế giới ấy: Lorca bị bắn gần Granada năm ${M.LORCA_DIED}, vài tuần sau khi hoàn thành <i>La casa de Bernarda Alba</i>. Ở vùng Caribe, Nicolás Guillén và, về sau, Nancy Morejón đưa nửa châu Phi của lịch sử Cuba vào thơ của họ; năm ${M.REVOLUTION} Cách mạng Cuba nắm quyền. Các nhà thơ nữ (Alfonsina Storni ở Argentina, Julia de Burgos ở Puerto Rico) đặt câu hỏi về những vai mà xã hội viết sẵn cho họ.</p>
      <p>Các tác phẩm trong danh sách bắt buộc: <i>La casa de Bernarda Alba</i> và “Prendimiento de Antoñito el Camborio en el camino de Sevilla” của Lorca; <i>El hombre que se convirtió en perro</i> của Osvaldo Dragún; “Walking around” của Pablo Neruda; “Balada de los dos abuelos” của Guillén; “Mujer negra” của Morejón; “A Julia de Burgos” của Burgos; “Peso ancestral” của Storni.</p>
      <p>Các chủ đề chạy xuyên qua chúng là của CED: <i>la construcción del género</i> (sự kiến tạo giới) và <i>el sistema patriarcal</i>; <i>las sociedades en contacto</i> (các xã hội tiếp xúc); <i>las relaciones de poder</i> (quyền lực); <i>la dualidad del ser</i> (cái tôi bị chia đôi). Kịch có những thuật ngữ riêng: <i>acotaciones</i> (chỉ dẫn sân khấu), <i>público</i> (khán giả), <i>acto</i>, <i>tragedia</i>, <i>las tres unidades</i> (tam duy nhất).</p>
`,
    cam: { target: [ST.map - 1, 0, 4], az: 0, el: 58, dist: 92 }, lit: 'works', look: {}, scene: 'map',
    fig: "Tám tác phẩm trên bản đồ và thế kỷ",
  },
  {
    kicker: "2.E", title: "La casa de Bernarda Alba", sub: "một ngôi nhà của những người phụ nữ, luật của người mẹ và cái giá của danh dự",
    body: `
      <p class="lede">Lorca hoàn thành <i>La casa de Bernarda Alba</i>, một bi kịch ${M.ACTS} hồi có phụ đề “drama de mujeres en los pueblos de España”, vào tháng 6 năm ${M.LORCA_DIED}, hai tháng trước khi ông bị giết. Nó được dàn dựng lần đầu ở Buenos Aires năm ${M.PREMIERE}. (Vở kịch còn bản quyền, nên ở đây được mô tả chứ không trích dẫn.)</p>
      <p>Cốt truyện đơn giản. Sau đám tang người chồng thứ hai, Bernarda, ${M.BERNARDA_AGE} tuổi, nhốt mình và năm cô con gái chưa chồng trong nhà để để tang (<i>luto</i>) ${M.MOURNING_YEARS} năm. Cô cả, Angustias (${M.DAUGHTERS[0][1]} tuổi), được thừa kế tiền từ cha, nên Pepe el Romano, một chàng trai trong làng, sẽ cưới cô. Nhưng anh tán tỉnh cô út, Adela (${M.DAUGHTERS[4][1]} tuổi), ở cửa sổ ban đêm. Martirio, cũng yêu anh, theo dõi. Khi Adela chống lại mẹ và bẻ gãy cây gậy của bà, Bernarda bắn Pepe; Martirio nói anh đã chết; Adela treo cổ tự tử. Bernarda ra lệnh mặc cho con gái như một trinh nữ, và khép vở kịch bằng việc đòi sự im lặng.</p>
      <p>Hãy đọc nó như sân khấu. <b>Bối cảnh</b> không bao giờ đổi: một ngôi nhà, những bức tường trắng, những ô cửa có song. Lorca giữ gần với <i>las tres unidades</i> (một nơi, một khoảng thời gian ngắn, một hành động), nên khán giả bị nhốt cùng những người phụ nữ. Đàn ông không bao giờ xuất hiện: Pepe el Romano chỉ được nhắc đến, một hiện diện ở bên kia những bức tường. Các chỉ dẫn sân khấu (<i>acotaciones</i>) và đồ vật trở thành <b>biểu tượng</b>: cây gậy của Bernarda (<i>el bastón</i>) cho quyền uy của bà, chiếc váy xanh của Adela cho khát khao và sự thách thức, con ngựa đực đá vào tường ở Hồi III cho đam mê mà ngôi nhà không thể giữ.</p>
      <p>Các chủ đề là <i>sistema patriarcal</i> và <i>construcción del género</i> của CED: một người phụ nữ thi hành luật lệ của một bộ quy tắc danh dự nam giới lên chính các con gái mình, và quan tâm trên hết đến điều hàng xóm sẽ nói (<i>la imagen pública y la imagen privada</i>). <i>Falla trágica</i> (khuyết điểm bi kịch) của nó là lòng kiêu hãnh của Bernarda; lời cuối của nó là mệnh lệnh của bà: “¡Silencio!”</p>
      ${essay("En <i>La casa de Bernarda Alba</i>, Lorca convierte la casa cerrada en el símbolo de una sociedad que sacrifica el deseo de las mujeres a la apariencia del honor.")}
`,
    cam: { target: [ST.house, 1.8, 0], az: -6, el: 22, dist: 40 }, lit: 'bernarda', look: {}, scene: 'house',
    fig: "Ngôi nhà trắng và cô con gái ở cửa",
  },
  {
    kicker: "1.E", title: "El hombre que se convirtió en perro", sub: "Câu chuyện của Dragún cho diễn viên: cái nghèo biến một người đàn ông thành con chó",
    body: `
      <p class="lede">Nhà viết kịch Argentina Osvaldo Dragún viết <i>El hombre que se convirtió en perro</i> như một trong những <i>Historias para ser contadas</i> (${W.dragun.year}) của ông, những vở kịch ngắn “để được kể”. (Còn bản quyền: được mô tả ở đây.)</p>
      <p>Hình thức của nó là điều đầu tiên cần thấy. Có ${M.ACTORS} người biểu diễn, ba nam và một nữ; họ bước lên một sân khấu trống và nói với khán giả rằng họ sẽ kể một câu chuyện. Họ đóng mọi vai giữa họ, đổi vai ngay trước mắt chúng ta: người đàn ông, vợ ông, các ông chủ, người gác đêm, những người dẫn chuyện. Không gì giả vờ là thật. Các thuật ngữ của CED ở đây là <i>personaje</i>, <i>ambiente</i>, <i>acotaciones</i>, <i>público</i>, <i>diálogo</i>, <i>ironía</i>, <i>sátira</i> và <i>hipérbole</i>.</p>
      <p>Câu chuyện: một người đàn ông tìm việc mà không có, cho đến khi một nhà máy đề nghị ông làm chó giữ nhà của nó, con chó đã chết. Ông nhận, vì gia đình cần tiền, và nó vẫn trả quá ít để sống. Ông ngủ trong chuồng chó, quen với xương, học bò bằng bốn chân và sủa, và từng chút một không còn có thể là gì khác. Cuối cùng ông không dám đối mặt với người vợ đang mang thai và chạy đi, vừa chạy vừa sủa.</p>
      <p>Vở kịch thuộc về <b>sân khấu phi lý</b> (<i>teatro del absurdo</i>): một sự kiện bất khả được kể bằng logic đời thường phẳng lặng. Sự phóng đại (<i>hipérbole</i>) chính là điểm mấu chốt. Thật sự trở thành con chó là cách Dragún cho thấy một công việc hạ thấp nhân phẩm và nỗi sợ nghèo đói làm gì với một con người. Sự lịch sự của các ông chủ là <i>ironía</i>; toàn thể là <i>sátira</i> về một xã hội coi trọng công việc hơn người lao động. CED ghép nó với các chủ đề <i>las divisiones socioeconómicas</i> và <i>las relaciones de poder</i>, và so sánh nó với <i>Lazarillo de Tormes</i>, một câu chuyện khác về cái đói và các ông chủ.</p>
      ${essay("Dragún usa la hipérbole del teatro del absurdo para mostrar que un trabajo degradante puede quitarle a un hombre su humanidad.")}
`,
    cam: { target: [ST.dog, 1.6, 0], az: -8, el: 20, dist: 36 }, lit: 'man', look: {}, scene: 'dog',
    fig: "Một người đàn ông, một cái chuồng chó và những diễn viên kể nó",
  },
  {
    kicker: "1.B", title: "Prendimiento de Antoñito el Camborio", sub: "Ballad gypsy của Lorca: một người đàn ông kiêu hãnh bị bắt trên đường",
    body: `
      <p class="lede"><i>Romancero gitano</i> (${W.lorca1.year}) kể lại chuyện người Roma xứ Andalucía (<i>gitanos</i>) theo hình thức ballad cổ của <i>romance</i>, với những hình ảnh mà không người hát rong thời trung cổ nào có thể tạo ra. Bài này, đề tặng nữ diễn viên Margarita Xirgu, kể về một vụ bắt giữ.</p>
      ${poem(M.ROMANCE, "Federico García Lorca, “Prendimiento de Antoñito el Camborio en el camino de Sevilla”, <i>Romancero gitano</i> (1928)")}
      <p>Câu chuyện là của một <i>romance</i>: nó bắt đầu ở giữa chừng (<i>in medias res</i>), trên đường, với một cái tên, một gia đình (“hijo y nieto de Camborios”) và một cây gậy liễu. Antonio duyên dáng, nhàn rỗi và kiêu hãnh: anh ném chanh xuống sông cho đến khi nước thành màu vàng. Rồi, “bajo las ramas de un olmo”, Vệ binh nông thôn bắt anh “codo con codo”, tay bị trói. Khi anh trở lại trong bài thơ, anh “sin vara de mimbre / entre los cinco tricornios”.</p>
      <p>Ai nói phần thứ ba thì bỏ ngỏ: Vệ binh nhạo anh, tiếng của dân anh, hay nhà thơ. Dù là ai, nó buộc tội Antonio không phải một Camborio thật, người sẽ chiến đấu (“una fuente / de sangre con cinco chorros”). “¡Se acabaron los gitanos / que iban por el monte solos!” than khóc một thế giới tự do hơn, cổ xưa hơn; những con dao “tiritando bajo el polvo” là lòng dũng cảm đã mất của nó.</p>
      <p>Chủ đề là <i>las relaciones de poder</i> và <i>las sociedades en contacto</i> của CED: nhà nước, trong những chiếc mũ ba góc, chống lại một dân tộc bên lề. Cái kết nói điều đó bằng sự mỉa mai: các vệ binh “beben limonada todos”, trong khi bầu trời “reluce / como la grupa de un potro”, tự do như Antonio không được.</p>
      ${essay("Lorca enfrenta la libertad orgullosa del gitano con el orden de la Guardia Civil, y la detención de Antonio se vuelve la derrota de todo un pueblo.")}
`,
    cam: { target: [ST.road, 1.2, 0], az: -6, el: 26, dist: 50 }, lit: 'antonio', look: {}, scene: 'road',
    fig: "Con đường đến Seville, cây du và năm vệ binh",
  },
  {
    kicker: "1.C", title: "Romance và âm thanh của nó", sub: "tám âm tiết, và một âm nguyên âm ở mỗi dòng chẵn",
    body: `
      <p class="lede">Một <i>romance</i> là một bài thơ có độ dài bất kỳ gồm các dòng tám âm tiết (<i>versos octosílabos</i>), với <i>rima asonante</i> (vần nguyên âm: cùng các nguyên âm từ âm tiết có trọng âm cuối trở đi) ở các dòng chẵn và các dòng lẻ để tự do (<i>verso blanco</i>). Đó là hình thức bình dân lâu đời nhất của Tây Ban Nha, hình thức của “Romance de la pérdida de Alhama” thời trung cổ (Đơn vị 1).</p>
      <p><b>Đếm âm tiết</b> như hình vẽ. “${M.OCTO.syl.join('-')}”: ${M.OCTO.syl.length}. Trọng âm cuối rơi vào âm tiết thứ ${M.OCTO.stress}, “-re-”, nên dòng là <i>llano</i> và được tính như viết. “${M.OCTO2.syl.join('-')}” cũng là ${M.OCTO2.syl.length}, vì “-jo y” nối thành một âm tiết: một <i>sinalefa</i> (hai nguyên âm ở ranh giới từ nghe như một).</p>
      <p><b>Nghe vần nguyên âm.</b> Các dòng chẵn kết thúc bằng Camborios, toros, garboso, ojos, redondos, oro, olmo, codo: tất cả đều có ó rồi o (${M.ASSONANCE}). Bài thơ giữ âm ấy đến từ cuối cùng, “potro”. Các dòng lẻ (Heredia, mimbre, luna, bucles) hoàn toàn không vần.</p>
      <p>Vì sao nó quan trọng cho phân tích: nhịp tám âm tiết đều đặn và vần ó-o lặp lại cho bài thơ âm điệu của một ballad cổ hát thành tiếng (<i>la tradición oral</i>), trong khi hình ảnh của nó mới: một người đàn ông “moreno de verde luna”, một buổi chiều “colgada a un hombro”. Sự pha trộn hình thức bình dân với ẩn dụ tiên phong ấy là dấu ấn của Lorca, và là manh mối trong bất kỳ câu hỏi nào yêu cầu bạn gọi tên thời kỳ.</p>
      <p>Các thuật ngữ CED khác cho bài thơ này: <i>voz poética</i> (người nói), <i>símbolo</i>, <i>imagen</i>, <i>alusión</i>, <i>ambigüedad</i> (ai nhạo Antonio?), <i>verosimilitud</i>.</p>
`,
    cam: { target: [ST.meter - 1.5, 3.2, 0], az: 0, el: 6, dist: 40 }, lit: 'count', look: {}, scene: 'meter',
    fig: "Đếm octosílabo; nối vần nguyên âm",
  },
  {
    kicker: "1.F", title: "Walking around", sub: "Neruda: một người đàn ông mệt vì làm người",
    body: `
      <p class="lede">Pablo Neruda, người Chile, viết “Walking around” (trong <i>Residencia en la tierra</i>, Madrid, ${W.neruda.year}) trong những năm làm lãnh sự ở nước ngoài. Bài thơ còn bản quyền; dòng đầu nổi tiếng của nó là “Sucede que me canso de ser hombre.”</p>
      <p>Người nói đi qua một thành phố: vào các tiệm may và rạp chiếu phim, qua các tiệm cắt tóc, bệnh viện, cửa hàng dụng cụ chỉnh hình, ngưỡng cửa và cửa sổ. Không gì ông thấy là đẹp và không gì là của ông: thành phố hiện ra như một danh sách những thứ để bán và những thân thể và quần áo không có người bên trong. Ông ước có bạo lực và lối thoát, và các hình ảnh càng ám ảnh khi ông đi.</p>
      <p>Các thủ pháp làm cho sự xa lạ được cảm thấy. <b>Thơ tự do</b> (<i>verso libre</i>): những dòng dài, không vần, chuyển động như một bước đi mệt mỏi. <b>Điệp ngữ đầu câu</b> (<i>anáfora</i>): dòng này đến dòng khác mở đầu bằng cùng “Sucede que…”, nên bài thơ cứ bắt đầu lại mà không đi đến đâu. <b>Liệt kê</b> (<i>enumeración</i>) không có liên từ (<i>asíndeton</i>) hoặc có quá nhiều (<i>polisíndeton</i>), chất đống sự vật. <b>Hình ảnh siêu thực</b> (<i>imágenes</i>) về thân thể vỡ vụn, cho thấy một cái tôi đang tan rã trong thành phố hiện đại.</p>
      <p>Chủ đề của CED là <i>la dualidad del ser</i> và <i>la construcción de la realidad</i>: cái tôi như một người lạ trong chính thân thể và thành phố của mình. Tựa tiếng Anh tự nó là một manh mối: người nói là một người nước ngoài, lang thang không mục đích.</p>
      ${essay("En “Walking around”, la anáfora y la enumeración convierten el paseo por la ciudad en una experiencia de alienación.")}
`,
    cam: { target: [ST.city - 2, 1.6, 0], az: -10, el: 26, dist: 48 }, lit: 'walker', look: {}, scene: 'city',
    fig: "Một người đàn ông đi trên phố cửa hàng",
  },
  {
    kicker: "2.A", title: "Guillén và Morejón: người châu Phi ở Cuba", sub: "hai ông nội, và một người phụ nữ băng qua các thế kỷ",
    body: `
      <p class="lede">Hai bài thơ Cuba đặt gốc rễ châu Phi của vùng Caribe vào trung tâm lịch sử của nó. Cả hai đều còn bản quyền, nên được mô tả ở đây.</p>
      <p><b>Nicolás Guillén, “Balada de los dos abuelos” (${W.guillen.year}).</b> Nó mở đầu “Sombras que sólo yo veo”: người nói được hai ông nội đi cùng, một người châu Phi và một người Tây Ban Nha. Mỗi người được vẽ bằng hình ảnh riêng (cái trống, rừng rậm và xiềng xích của tàu nô lệ cho một người; áo giáp, vàng và buôn bán cho người kia) và nỗi đau riêng. Bài thơ đi từ lịch sử chinh phục và nô lệ của họ đến lúc người nói đưa họ lại với nhau, và họ ôm nhau và hát. <i>Mestizaje</i> của Cuba (di sản châu Phi và Tây Ban Nha pha trộn) trở thành một con người sống. Thủ pháp: <i>estribillo</i> (điệp khúc), <i>aliteración</i> và <i>elementos auditivos</i> (tiếng trống), <i>gradación</i>.</p>
      <p><b>Nancy Morejón, “Mujer negra” (${W.morejon.year}).</b> Dòng đầu của nó, “Todavía huelo la espuma del mar que me hicieron atravesar”, bắt đầu một lịch sử do một “yo” kể, nói thay cho nhiều thế hệ phụ nữ da đen: bị chở qua Đại Tây Dương, bị bắt làm nô lệ, bỏ trốn (<i>cimarrona</i>) đến các khu định cư tự do trên đồi, chiến đấu trong các cuộc chiến giành độc lập, và cuối cùng xuống từ Sierra cùng Cách mạng. Giọng nói từng bị sở hữu kết thúc như chủ nhân của chính đất đai và lịch sử của mình. Thủ pháp: <i>verso libre</i>, <i>gradación</i>, giọng nói như một người phụ nữ và nhiều người.</p>
      <p>CED xếp chúng vào <i>las sociedades en contacto</i> và <i>el tiempo y el espacio</i>. Trong một bài so sánh, hãy nhìn vào giọng nói (một người cháu hợp nhất hai tổ tiên; một người phụ nữ <i>là</i> tổ tiên của mình) và vào thời gian (một cuộc gặp gỡ ngoài lịch sử; một cuộc hành quân xuyên qua nó).</p>
`,
    cam: { target: [ST.abuelos - 0.5, 1.8, 0], az: -4, el: 20, dist: 58 }, lit: 'woman', look: {}, scene: 'abuelos',
    fig: "Hai ông nội gặp nhau; một người phụ nữ leo lên lịch sử của mình",
  },
  {
    kicker: "1.D", title: "A Julia de Burgos", sub: "nhà thơ nói với cái tôi khác của mình",
    body: `
      <p class="lede">Julia de Burgos ở Puerto Rico xuất bản “A Julia de Burgos” trong <i>Poema en veinte surcos</i> (${W.burgos.year}). Bài thơ còn bản quyền; dòng đầu của nó là “Ya las gentes murmuran que yo soy tu enemiga”.</p>
      <p>Bài thơ là một sự tách đôi trong một con người, điều CED gọi là <i>desdoblamiento</i> (nhân đôi). Tựa đề gọi tên nhà thơ, và người nói gọi “tú”: Julia de Burgos mà xã hội thấy và tán thành, một quý bà đúng mực, một người vợ thuộc về chồng, ăn mặc trang điểm cho người khác, bị chi phối bởi điều người ta sẽ nói. Người nói, “yo”, là cái tôi thật của bà, nhà thơ: tự do, không thuộc về ai, làm từ cảm xúc và tư tưởng.</p>
      <p>Cấu trúc là một <b>phép đối</b> dài (<i>yuxtaposición</i> của các mặt đối lập): hầu như dòng nào cũng đặt một “tú eres…” đối với một “yo…”. Hình ảnh đặt một con búp bê xã hội lạnh lẽo, uốn tóc và tô son, đối với một cái tôi trần trụi và rực cháy. Cuối cùng cả hai không còn sống chung được, và người nói tưởng tượng đám đông nổi dậy và mình diễu hành cùng nó trong khi “tú” bị bỏ lại.</p>
      <p>Chủ đề: <i>la dualidad del ser</i>, <i>la construcción del género</i> và <i>el sistema patriarcal</i>. Giọng điệu (<i>tono</i>) thách thức và khinh miệt đối với “tú”. CED so sánh bài thơ với “Hombres necios” của Sor Juana (Đơn vị 3), “Peso ancestral” của Storni và “Borges y yo” của Borges (Đơn vị 7), một cái tôi khác bị chia đôi.</p>
      ${essay("Mediante el desdoblamiento del yo y el tú, Julia de Burgos separa la mujer que la sociedad exige de la poeta que ella elige ser.")}
`,
    cam: { target: [ST.mirror, 1.6, 0], az: 0, el: 16, dist: 32 }, lit: 'self', look: {}, scene: 'mirror',
    fig: "“Yo” và “tú”, qua tấm gương",
  },
  {
    kicker: "1.E", title: "Peso ancestral", sub: "Storni: giọt lệ của người đàn ông không được khóc",
    body: `
      <p class="lede">Alfonsina Storni, sinh ở Thụy Sĩ và lớn lên ở Argentina, xuất bản “Peso ancestral” trong <i>Irremediablemente…</i> (${W.storni.year}). Bài thơ dài ba khổ ngắn.</p>
      ${poem(M.PESO, "Alfonsina Storni, “Peso ancestral”, <i>Irremediablemente…</i> (Buenos Aires, 1919)")}
      ${listen(M.PESO.filter(l => l).map(l => ['A', l]), { lang: 'es-AR', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p>Bài thơ là một <i>apóstrofe</i>: người nói, một người phụ nữ, nói với “tú”, một người đàn ông. Anh nói với cô rằng đàn ông trong gia đình anh chưa bao giờ khóc (“Eran de acero”) và, khi nói điều đó, anh khóc. Giọt lệ duy nhất của anh rơi vào miệng cô, và đó là thứ độc tệ nhất cô từng uống, từ một chiếc tách nhỏ đến thế. Ở khổ cuối cô hiểu mình đã nuốt gì: “Dolor de siglos”, nỗi đau của mọi thế hệ đàn ông bị cấm cảm nhận, và của những người phụ nữ đã cùng gánh nó. Tâm hồn cô không thể mang “Todo su peso”.</p>
      <p>Hình thức mang ý nghĩa. Ba dòng mười một âm tiết (<i>endecasílabo</i>: “${M.ENDECA.syl.join('-')}”) rồi một dòng ngắn năm âm tiết (“${M.QUEBRADO.syl.join('-')}”), một <i>pie quebrado</i> (bàn chân gãy) kết mỗi khổ bằng một cú đánh: “Eran de acero.” “Así pequeño.” “Todo su peso.” Các dòng chẵn chung vần nguyên âm é-o (abuelo, acero; veneno, pequeño; beberlo, peso). “Tú me dijiste” lặp lại là điệp ngữ đầu câu; giọt lệ là <b>biểu tượng</b> của bài thơ cho một bộ quy tắc nam tính được thừa kế.</p>
      <p>Chủ đề: <i>la construcción del género</i> và <i>el sistema patriarcal</i>, ở đây cho thấy làm tổn thương cả hai giới; <i>perspectiva</i>: lòng kiêu hãnh của người đàn ông được nhìn qua người phụ nữ phải trả giá cho nó. Tựa đề nói sức nặng ấy là của tổ tiên: truyền xuống, không phải do chọn.</p>
      ${essay("En “Peso ancestral”, Storni convierte una sola lágrima en el símbolo de un dolor heredado por los hombres y soportado por las mujeres.")}
`,
    cam: { target: [ST.tear - 3.4, 2.2, 0], az: -4, el: 12, dist: 48 }, lit: 'tear', look: {}, scene: 'tear',
    fig: "Những người đàn ông bằng thép, một giọt lệ, sức nặng của các thế kỷ",
  },
  {
    kicker: "2.C", title: "Trong kỳ thi: giải thích văn bản", sub: "gọi tên tác giả và thời kỳ; giải thích chủ đề",
    body: `
      <p class="lede">Câu tự luận 1 (khoảng ${M.EXAM.q1Min} phút, ${M.EXAM.q1Pct}% điểm, ${M.EXAM.q1Pts} điểm) đưa cho bạn một đoạn trích từ một tác phẩm bắt buộc, không có tên và tác giả. Trong một đoạn văn, bằng tiếng Tây Ban Nha, bạn xác định tác giả và thời kỳ, và giải thích một chủ đề được nêu tên phát triển thế nào trong đoạn trích và trong toàn tác phẩm.</p>
      <p>Lấy phần thứ ba của “Prendimiento” như hình vẽ. <b>Manh mối về hình thức</b>: các dòng tám âm tiết và vần ó-o ở các dòng chẵn, vậy là một <i>romance</i>. <b>Manh mối về thế giới</b>: gitanos, Guardia Civil, Seville. <b>Manh mối về phong cách</b>: một con dao run rẩy, một bầu trời như lưng ngựa con: hình ảnh tiên phong trong hình thức bình dân. Gộp lại, chúng chỉ đến Lorca và <i>Romancero gitano</i>, ${W.lorca1.year}: các phong trào tiên phong, <i>Generación del 27</i>. (Hướng dẫn 2025 chấp nhận bất kỳ cách gọi tên đúng nào của thời kỳ, như “siglo XX” hay tên trào lưu.)</p>
      <p>Rồi đến <b>chủ đề</b>, ví dụ <i>las relaciones de poder</i>: chỉ ra nó trong đoạn trích (Antonio “sin vara de mimbre / entre los cinco tricornios”; lời nhạo rằng anh không phải Camborio thật), rồi nối nó với cả bài thơ (vụ bắt giữ ở đầu, nhà tù và ly nước chanh của các vệ binh ở cuối).</p>
      <p>Chấm điểm (2025): nội dung 1–3 và ngôn ngữ 1–3. Điểm 3 về nội dung giải thích sự phát triển của chủ đề bằng bằng chứng phù hợp và gọi đúng tên thời kỳ; điểm 2 nêu được một trong hai, tác giả hoặc thời kỳ, và bàn về chủ đề với một ít bằng chứng; điểm 1 chỉ nhắc đến chủ đề. Ngôn ngữ được đánh giá theo từ vựng, ngữ pháp và dấu.</p>
      ${essay("El fragmento pertenece al “Prendimiento de Antoñito el Camborio” de Federico García Lorca, del <i>Romancero gitano</i> (1928), época de las vanguardias. El tema de las relaciones de poder se desarrolla cuando Antonio, que antes iba libre “con una vara de mimbre”, aparece “entre los cinco tricornios”: la Guardia Civil le quita su libertad y su orgullo. La voz que lo acusa de no ser “legítimo Camborio” muestra que la derrota es de todo un pueblo, y al final de la obra los guardias “beben limonada” mientras él queda en el calabozo.")}
`,
    cam: { target: [ST.explain - 1, 1.8, 0], az: -4, el: 12, dist: 44 }, lit: 'period', look: {}, scene: 'explain',
    fig: "Manh mối, rồi thời kỳ và tác giả, rồi chủ đề",
  },
];

const now = (s, key, f) => f(M.U(s, key));
export const PLATES = {
  land: { text: "Tây Ban Nha và châu Mỹ, từ Granada đến Buenos Aires: những nơi các tác phẩm của đơn vị được viết.", facts: () => [['works', `${M.WORKS.length}`], ['span', `${M.WORKS[0].year}–${M.WORKS.at(-1).year}`]] },
  war: { text: `Nội chiến Tây Ban Nha (${M.WAR[0]}–${M.WAR[1]}): Lorca bị bắn gần Granada trong những tuần đầu của nó, năm ${M.LORCA_DIED}.`, facts: () => [['began', `${M.WAR[0]}`], ['ended', `${M.WAR[1]}`]] },
  revolution: { text: `Cách mạng Cuba nắm quyền năm ${M.REVOLUTION}; “Mujer negra” của Morejón kết thúc cùng nó.`, facts: () => [['from', `${M.REVOLUTION}`]] },
  works: { text: "Mỗi ghim là một tác phẩm, nhô lên ở năm nó được xuất bản hoặc hoàn thành.", facts: s => { const y = M.mapYear(M.U(s, 'map')); const w = [...M.WORKS].reverse().find(x => x.year <= y); return [['year', `${Math.round(y)}`], ['latest', w ? `${w.who}, ${w.what}` : '—']]; } },
  century: { text: `Thế kỷ, ${M.ERA.from}–${M.ERA.to}: cuộc chiến Tây Ban Nha (đỏ) và Cuba sau Cách mạng (xanh).`, facts: () => [['war', `${M.WAR[0]}–${M.WAR[1]}`], ['revolution', `${M.REVOLUTION}`]] },
  house: { text: "Một bối cảnh cho cả vở kịch: một căn phòng trong nhà Bernarda, tường trắng, cửa và những ô cửa có song đóng lại trước phố.", facts: () => [['acts', `${M.ACTS}`], ['unities', "một nơi, một khoảng thời gian ngắn, một hành động"]] },
  pepe: { text: "Pepe el Romano, đính hôn với Angustias vì tiền, tán tỉnh Adela ban đêm: anh không bao giờ lên sân khấu.", facts: () => [['seen', 'never']] },
  bernarda: { text: `Bernarda, ${M.BERNARDA_AGE} tuổi: bà cai trị bằng cây gậy và sợ trên hết điều cả làng sẽ nói.`, facts: s => [['mourning', `${M.MOURNING_YEARS} years`], ['now', now(s, 'house', u => M.houseU(u).turn > 0.5 ? "quay sang Adela" : 'watching')]] },
  daughters: { text: "Angustias, Magdalena, Amelia và Martirio, bị giữ trong nhà để tang.", facts: () => M.DAUGHTERS.slice(0, 4).map(([n, a]) => [n, `${a}`]) },
  adela: { text: `Adela, ${M.DAUGHTERS[4][1]} tuổi: chiếc váy xanh, ô cửa sổ, cây gậy bị bẻ; cô sẽ không để bị nhốt.`, facts: s => [['now', now(s, 'house', u => M.houseU(u).go > 0.5 ? "ở cửa" : "với các chị")]] },
  stage: { text: "Một sân khấu trống: không gì giả vờ là thật. Các diễn viên nói với khán giả rằng họ sẽ kể một câu chuyện.", facts: () => [['performers', `${M.ACTORS}`]] },
  actors: { text: "Các diễn viên khác đóng mọi người còn lại: các ông chủ, người vợ, một người gác, những người dẫn chuyện.", facts: () => [["vai mỗi người", 'several']] },
  man: { text: "Người đàn ông (Diễn viên 1): thất nghiệp, ông nhận việc của con chó giữ nhà đã chết, và trở thành nó.", facts: s => [['now', now(s, 'dog', u => M.dogU(u).fall > 0.8 ? "bò bằng bốn chân" : M.dogU(u).fall > 0.3 ? 'stooping' : "một người đàn ông")]] },
  kennel: { text: "Cái chuồng chó (la casilla) nơi ông phải ngủ: nhà của công việc trở thành nhà của ông.", facts: () => [['device', "hipérbole, ironía"]] },
  road: { text: "Con đường đến Seville qua những lùm ô liu, dòng sông hóa vàng, cây du nơi anh bị bắt.", facts: () => [['destination', "“a ver los toros”"]] },
  antonio: { text: "Antonio Torres Heredia, “hijo y nieto de Camborios”: kiêu hãnh, duyên dáng, và bị bắt mà không chống cự.", facts: s => [['now', now(s, 'road', u => M.roadU(u).guards > 0.5 ? "“sin vara de mimbre”" : 'free')]] },
  guards: { text: `Guardia Civil: ${M.GUARDS} chiếc mũ ba góc, quyền lực của nhà nước trên những con đường nông thôn.`, facts: () => [['count', `${M.GUARDS}`]] },
  romance: { text: "16 dòng đầu của romance thành các thanh; màu xanh: các dòng chẵn, mang vần nguyên âm.", facts: () => [['lines', `${M.ROMANCE.filter(l => l).length}`], ['meter', 'octosílabo']] },
  ties: { text: `Rima asonante ${M.ASSONANCE}: mọi dòng chẵn, đến từ cuối của bài thơ.`, facts: () => M.EVEN.slice(0, 4).map(i => [`line ${i + 1}`, M.ROMANCE[i].replace(/[,.]$/, '').split(' ').at(-1)]) },
  count: { text: "Hai dòng được đếm, từng âm tiết; màu đỏ: trọng âm cuối, ở âm tiết thứ 7.", facts: () => [["dòng 1", M.OCTO.syl.join('-')], ["dòng 2", M.OCTO2.syl.join('-') + ' (sinalefa)']] },
  street: { text: "Thành phố như một danh mục các cửa hàng và dịch vụ: một thế giới của đồ vật, không thứ nào là của ông.", facts: () => [["các cửa hàng được vẽ", `${M.SHOPS * 2}`]] },
  walker: { text: "Người nói đi lang thang, mệt vì “ser hombre”, nhỏ đi sau mỗi bước.", facts: s => [['walked', `${Math.round(100 * M.cityU(M.U(s, 'city')).walk)}%`]] },
  anaphora: { text: "Điệp ngữ đầu câu: cùng một lời mở đầu, hết lần này đến lần khác, nên bài thơ cứ bắt đầu lại.", facts: () => [['device', 'anáfora']] },
  grandfathers: { text: "Hai ông nội của Guillén, người châu Phi và người Tây Ban Nha, gặp nhau trong người cháu.", facts: () => [['theme', "las sociedades en contacto"]] },
  poet: { text: "Người nói, người duy nhất thấy hai cái bóng, và đưa chúng lại với nhau.", facts: () => [['voice', "người cháu"]] },
  woman: { text: "“Yo” của Morejón: một người phụ nữ là nhiều người, leo lên lịch sử của Cuba.", facts: s => { const k = Math.min(Math.floor(M.abuelosU(M.U(s, 'abuelos')).climb), M.STEPS.length - 1); return [['now', M.STEPS[k]]]; } },
  glass: { text: "Tấm gương: desdoblamiento, một người phụ nữ bị tách đôi.", facts: () => [['device', 'desdoblamiento']] },
  public: { text: "“Tú”: Julia de Burgos mà người khác thấy, gắn với chồng, gia đình và xã hội.", facts: () => [["giọng điệu với bà", 'scorn']] },
  self: { text: "“Yo”: nhà thơ, cái tôi thật, người nói bài thơ.", facts: () => [["thuộc về", "không ai"]] },
  peso: { text: "Bài thơ thành các thanh; màu xanh: các dòng thứ tư ngắn (pie quebrado) kết mỗi khổ.", facts: () => [['stanzas', `${M.STANZAS}`], ['lines', '11, 11, 11, 5']] },
  ancestors: { text: "Người cha, người ông, những người đàn ông của dòng họ: “Eran de acero.”", facts: () => [['cried', 'never']] },
  tu: { text: "“Tú”: người đàn ông khoe rằng đàn ông của mình không bao giờ khóc, và khóc khi nói điều đó.", facts: () => [["được gọi là", 'apóstrofe']] },
  speaker: { text: "Người nói: cô uống giọt lệ và hiểu “Dolor de siglos”.", facts: s => [['now', now(s, 'tear', u => M.tearU(u).weigh > 0.5 ? "mang sức nặng của nó" : "nhận giọt lệ")]] },
  tear: { text: "Giọt lệ: một giọt, biểu tượng của bài thơ cho nỗi đau thừa kế.", facts: () => [['size', "“Así pequeño”"], ['weight', "“Todo su peso”"]] },
  excerpt: { text: "Một đoạn trích thuộc loại câu 1 đưa ra: vụ bắt giữ, không có tên và tác giả.", facts: () => [['lines', '14']] },
  clues: { text: "Ba manh mối: hình thức romance, thế giới của gitano và vệ binh, hình ảnh tiên phong.", facts: () => [['count', `${M.CLUES}`]] },
  period: { text: `Thời kỳ và tác giả: Lorca, Romancero gitano (${W.lorca1.year}), các phong trào tiên phong.`, facts: () => [['scored', "nội dung 1–3"]] },
  theme: { text: "Chủ đề, được giải thích trong đoạn trích và trong toàn tác phẩm.", facts: () => [['e.g.', "las relaciones de poder"]] },
};
