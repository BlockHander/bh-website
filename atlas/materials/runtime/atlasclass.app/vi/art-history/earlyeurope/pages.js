// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
// a flat work's camera: square on to its board, far enough back to frame it
const cp = (sc, w, h, o = {}) => ({ target: [ST[sc], 0.3 + h / 2, 0], az: 0, el: 6, dist: Math.max(w / 0.25, h / 0.33) + 1.5, ...o });
const topics = M.TOPICS.map(t => `<tr><td>${t.t}</td><td>${t.name}</td><td>${t.works.join(', ')}</td></tr>`).join('');

export const PAGES = [
  {
    kicker: "Chương 3", title: "Châu Âu thời kì đầu và châu Mỹ thuộc địa", sub: "200–1750 SCN",
    body: `
      <p class="lede">Mười lăm thế kỉ nghệ thuật của châu Âu và châu Mĩ thuộc Tây Ban Nha: những hầm mộ đào bên ngoài thành Rome, các mái vòm của Constantinople và Edirne, nhà thờ Gothic, các họa sĩ thời Phục hưng và Baroque, cùng nghệ thuật lai của các phó vương quốc Tây Ban Nha ở châu Mĩ.</p>
      <p>Nghệ thuật thời Trung đại (ở châu Âu, khoảng 300–1400) phục vụ việc thờ phụng, dù là của đạo Do Thái, Kitô giáo hay Hồi giáo, phục vụ các triều đình và việc học; nghệ thuật này tránh lối tả thực, kết hợp hình ảnh với chữ viết và có phong cách rất đa dạng. Nghệ thuật thế kỉ XV hướng về các mẫu mực cổ điển, chủ nghĩa tự nhiên và việc đào tạo bài bản. Sang thế kỉ XVI, cuộc Cải cách Tin Lành và phong trào Phản Cải cách của Công giáo chia châu Âu làm hai: miền bắc, nơi tranh tôn giáo suy giảm còn tranh phong cảnh, tĩnh vật, tranh thể loại và chân dung nở rộ; và miền nam, nơi Giáo hội và các triều đình dùng kịch tính, màu sắc và cảnh tượng hoành tráng. Các cuộc thám hiểm và thuộc địa hóa nối châu Âu với châu Mĩ, và nghệ thuật ở đó pha trộn các nguồn châu Âu, bản địa, châu Phi và châu Á.</p>
      <table class="data">
        <tr><th>chủ đề</th><th></th><th>tác phẩm</th></tr>
        ${topics}
      </table>
      <p>Đây là chương lớn nhất, chiếm khoảng ${M.UNIT.share} phần trắc nghiệm. Hình chạy đồng hồ từ năm 200 đến năm 1750: mỗi tác phẩm hiện lên, ${red('red')}, tại nơi nó được làm ra hoặc nơi nó đang đứng khi đồng hồ đến năm của nó.</p>`,
    cam: { target: [ST.map - 1, 0, 2], az: 0, el: 62, dist: 96 }, lit: 'w75', look: {}, scene: 'map',
    fig: "Năm mươi mốt tác phẩm, 200–1750",
  },

  // ---------------- 3.1 Cultural contexts ----------------
  {
    kicker: '3.1', title: "Hầm mộ Priscilla", sub: "chôn cất và hội họa Kitô giáo sơ khai dưới thời La Mã", work: 48,
    body: `
      ${plate(48)}
      <p class="lede">Luật La Mã đặt người chết ra ngoài tường thành. Dọc theo đường Via Salaria, người Kitô giáo, cũng như những người khác ở Rome, đào các hành lang vào lớp đá núi lửa mềm gọi là <b>tufa</b>, và chôn người chết trong những hốc như giá kệ gọi là <b>loculi</b>, được bịt bằng gạch hoặc đá cẩm thạch.</p>
      <p>Các gia đình khá giả có những phòng nhỏ gọi là <b>cubicula</b>, vẽ bằng <b>fresco</b>. CED chọn ba hình ảnh: <b>Nhà nguyện Hy Lạp</b>, đặt tên theo hai dòng chữ khắc tiếng Hy Lạp; một <b>orant</b>, người phụ nữ giơ hai tay cầu nguyện; và <b>Người Chăn Chiên Lành</b>, một chàng trai vác con cừu trên vai. Các họa sĩ mượn vốn hình ảnh ngoại giáo của La Mã (người chăn cừu là một nhân vật đồng quê quen thuộc) và gán cho nó ý nghĩa Kitô giáo: Chúa Kitô chăm sóc đàn chiên, linh hồn đang cầu nguyện, niềm hi vọng được cứu rỗi.</p>
      <p>Các hầm mộ là nơi chôn cất và nơi tổ chức bữa ăn tưởng niệm, không phải những nhà thờ bí mật: Kitô giáo thời kì đầu là một tín ngưỡng thiểu số, và nghệ thuật đầu tiên của nó nhỏ, mang tính biểu tượng và gắn với tang lễ.</p>
      <p>Hình: các hành lang với những hốc loculi, và một ngọn đèn được mang đến một ${red('cubiculum')} vẽ bằng fresco.</p>`,
    cam: { target: [ST.catacomb, 0.4, -0.6], az: -18, el: 50, dist: 30 }, lit: 'catacomb.cubiculum', look: {}, scene: 'catacomb',
    fig: "Hành lang, loculi, một phòng cubiculum",
  },
  {
    kicker: '3.1', title: "Nhà thờ lớn Chartres", sub: "Gothic: đá mở ra đón ánh sáng", work: 60,
    body: `
      ${plate(60)}
      <p class="lede">Một trận hỏa hoạn năm ${M.CHARTRES.fire} đã phá hủy phần lớn nhà thờ cũ ở Chartres; mặt tiền phía tây với <b>Cổng Hoàng gia</b> (khoảng 1145–1155) và hầm mộ còn sót lại, cùng với thánh tích lớn của nhà thờ, một chiếc áo dài được cho là của Đức Mẹ. Nhà thờ mới được dựng rất nhanh, khoảng ${M.CHARTRES.fire}–${M.CHARTRES.done}.</p>
      <p>Các thợ xây Gothic kết hợp <b>vòm nhọn</b>, <b>vòm sườn</b> và <b>trụ chống bay</b>. Vòm cao khoảng ${M.CHARTRES.vault} m so với sàn và đẩy ra phía ngoài; các nửa vòm bên ngoài tòa nhà truyền lực xô ngang đó xuống các trụ nặng, nên các bức tường ở giữa không cần dày. Gian giữa cao ba tầng, <b>arcade</b> (dãy vòm cuốn), <b>triforium</b> (hành lang ba ô) và <b>clerestory</b> (cửa sổ tầng cao), và các ô mở được lấp đầy bằng <b>kính màu</b>, chẳng hạn <i>Notre-Dame de la Belle Verrière</i>. Ở Cổng Hoàng gia, các vị vua và hoàng hậu trong Cựu Ước đứng làm <b>tượng cột bên cửa</b>, tức tượng gắn với cột, bên dưới Chúa Kitô trong tympanum.</p>
      <p>Ánh sáng được hiểu là thiêng liêng; các cửa sổ dạy các câu chuyện Kinh Thánh, và các phường hội trả tiền làm cửa sổ cũng xuất hiện trong đó. Chartres trở thành hình mẫu cho các nhà thờ lớn về sau.</p>
      <p>Hình: mặt cắt qua gian giữa. ${blue('thrust')} của vòm đẩy ra ngoài; ${red("trụ chống bay")} đẩy ngược lại.</p>`,
    cam: { target: [ST.chartres, 3, 0], az: 24, el: 16, dist: 42 }, lit: 'chartres.buttress', look: {}, scene: 'chartres',
    fig: "Trụ chống bay giữ vòm",
  },
  {
    kicker: '3.1', title: "Nhà nguyện Arena (Scrovegni)", sub: "Tranh fresco của Giotto và cảnh Than khóc", work: 63,
    body: `
      ${plate(63)}
      <p class="lede">Enrico Scrovegni, một chủ ngân hàng giàu có ở Padua, xây nhà nguyện này cạnh dinh thự của ông trên nền đấu trường La Mã cũ; nhà nguyện được thánh hiến năm ${M.ARENA.consecrated}. Cha ông là một kẻ cho vay nặng lãi khét tiếng, và Dante đặt người cha trong Địa ngục giữa những kẻ cho vay lãi: nhà nguyện là một hành động sùng đạo và, nhiều người cho rằng, cũng là một sự chuộc lỗi.</p>
      <p>Bên trong là một căn phòng gạch giản dị dưới <b>vòm thùng</b> sơn xanh với những ngôi sao vàng. Giotto phủ kín các bức tường bằng <b>buon fresco</b> (bột màu trên lớp thạch cao còn ướt, mỗi ngày vẽ một mảng) thành ${M.ARENA.tiers} tầng tự sự: cuộc đời của Joachim và Anna, của Đức Mẹ, và của Chúa Kitô cho đến cuộc Khổ nạn, với các Nhân đức và Tật xấu vẽ đơn sắc (grisaille) ở phía dưới và cảnh <b>Phán xét Cuối cùng</b> trên bức tường cửa vào, nơi Enrico dâng một mô hình nhà nguyện.</p>
      <p>Trong cảnh <b>Than khóc</b>, những người đưa tang vây quanh thi thể Chúa Kitô; hai người ngồi quay lưng về phía chúng ta, đầy đặn và nặng trĩu. Một sườn đá chạy chéo xuống đầu Chúa Kitô, các thiên thần kêu khóc trên trời, và Thánh Gioan dang rộng hai tay ra sau. Giotto mang lại cho các nhân vật khối, không gian và cảm xúc con người: một bước chuyển sang chủ nghĩa tự nhiên của thời Phục hưng.</p>
      <p>Hình: nhà nguyện được cắt mở, ${blue('vault')} của nó, các tầng được đọc theo thứ tự, và ${red("Than khóc")} với sườn đá nghiêng.</p>`,
    cam: { target: [ST.arena + 2.4, 1.8, 0], az: 8, el: 16, dist: 31 }, lit: 'arena.lamentation', look: {}, scene: 'arena',
    fig: "Ba tầng và cảnh Than khóc",
  },
  {
    kicker: '3.1', title: "Golden Haggadah", sub: "một cuốn sách Lễ Vượt Qua từ Catalonia", work: 64,
    body: `
      ${plate(64)}
      <p class="lede"><b>Haggadah</b> là văn bản được đọc trong <b>seder</b> của Lễ Vượt Qua, bữa tiệc kể lại cuộc Xuất hành khỏi Ai Cập. Cuốn này, làm ở Catalonia, có lẽ là Barcelona, khoảng năm 1320, mở đầu bằng ${M.HAGGADAH.pages} tranh minh họa toàn trang, mỗi tranh chia thành ${M.HAGGADAH.cells} cảnh trên nền vàng được đánh bóng và dập hoa văn.</p>
      <p>Các trang trong CED cho thấy <b>Các tai ương của Ai Cập</b>, <b>Các cảnh Giải phóng</b> (trong đó có Miriam và những người phụ nữ nhảy múa với trống lục lạc) và <b>Chuẩn bị cho Lễ Vượt Qua</b>, các gia đình dọn dẹp và nướng bánh cho bữa tiệc. Các cảnh được đọc <b>từ phải sang trái</b>, như tiếng Hebrew. Các nhân vật thanh thoát và mảnh mai, với những tư thế uyển chuyển của hội họa Gothic Pháp và Catalonia.</p>
      <p>Cuốn sách thuộc về một gia đình Do Thái ở Tây Ban Nha theo Kitô giáo, được làm để dùng tại nhà: dấu hiệu của một cộng đồng giàu có, có học thức, cùng chia sẻ ngôn ngữ thị giác với các láng giềng Kitô giáo. Chưa đầy hai thế kỉ sau, người Do Thái ở Tây Ban Nha bị trục xuất (1492).</p>
      <p>Hình: một trang gồm bốn cảnh, một ${red('frame')} bước qua từng cảnh theo thứ tự đọc.</p>`,
    cam: cp('haggadah', 3.4, 4.2), lit: 'haggadah.order', look: {}, scene: 'haggadah',
    fig: "Bốn cảnh, đọc từ phải sang trái",
  },
  {
    kicker: '3.1', title: "Cung điện Alhambra", sub: "thành phố cung điện của triều Nasrid", work: 65,
    body: `
      ${plate(65)}
      <p class="lede">Trên một ngọn đồi phía trên Granada, triều đại Hồi giáo cuối cùng ở Tây Ban Nha, triều <b>Nasrid</b>, đã xây một thành phố cung điện; tên của nó bắt nguồn từ tiếng Ả Rập có nghĩa là “màu đỏ”. Ferdinand và Isabella chiếm Granada năm ${M.LIONS.fell}.</p>
      <p>CED giới thiệu <b>Sân Sư tử</b> và <b>Sảnh Hai chị em</b>, xây dưới thời Muhammad V. Quanh sân, ${M.LIONS.columns} cột đá cẩm thạch thanh mảnh đỡ các dãy vòm bằng vữa chạm khắc; ở giữa sân, một chậu nước đặt trên lưng ${M.LIONS.lions} con sư tử, và ${M.LIONS.channels} rãnh dẫn nước chảy ra các sảnh, một mặt bằng vườn gợi nhớ bốn con sông của Thiên đường. Trong Sảnh Hai chị em, một mái vòm <b>muqarnas</b> (hàng nghìn ô nhỏ như tổ ong) dường như tan vào ánh sáng, và những bài thơ được khắc trên tường.</p>
      <p>Vật liệu rất giản dị: gạch không nung quét vôi trắng, gỗ, gạch men và vữa, được sơn và mạ vàng để trông quý giá: hiệu quả mới quan trọng, không phải chất liệu. Nước, ánh sáng, hình học và thư pháp phối hợp với nhau; những con sư tử mang hình tượng hiếm gặp trong một nghệ thuật phần lớn mang tính <b>phi tượng hình</b>.</p>
      <p>Hình: các cột của sân, ${red('fountain')} của những con sư tử, và nước chảy ra theo ${blue("bốn rãnh nước")}.</p>`,
    cam: { target: [ST.alhambra, 0.6, 0], az: 18, el: 46, dist: 26 }, lit: 'alhambra.fountain', look: {}, scene: 'alhambra',
    fig: "Cột, sư tử, bốn rãnh nước",
  },
  {
    kicker: '3.1', title: "Bộ ba tranh Truyền tin (Bàn thờ Merode)", sub: "Lễ Truyền Tin trong một ngôi nhà xứ Flanders", work: 66,
    body: `
      ${plate(66)}
      <p class="lede">Một bức <b>triptych</b> (tranh ba cánh gắn bản lề) nhỏ dùng để cầu nguyện riêng, vẽ bằng <b>sơn dầu</b> bởi xưởng của Robert Campin ở Flanders.</p>
      <p>Tấm giữa đặt cảnh <b>Truyền Tin</b> trong một căn phòng của tầng lớp trung lưu. Thiên thần Gabriel đến khi Đức Mẹ đang đọc sách; trên bàn có những bông huệ trong bình (sự trong trắng của bà) và một ngọn nến vừa tắt. Theo các tia sáng từ cửa sổ, một Hài nhi Giêsu bé xíu vác thánh giá trượt xuống. Ở cánh trái, các nhà bảo trợ quỳ ở cửa; ở cánh phải, Giuse đang làm bẫy chuột, có lẽ gợi lại lời Thánh Augustinô mô tả thánh giá như một cái bẫy chuột đối với ma quỷ. Erwin Panofsky gọi thói quen giấu ý nghĩa trong những vật thường ngày này là <b>biểu tượng ngụy trang</b>.</p>
      <p>Sơn dầu, phủ thành các lớp mỏng trong mờ, cho phép tạo những chất cảm nhỏ li ti và ánh sáng dịu mà các họa sĩ xứ Flanders ưa chuộng. Do một gia đình thương nhân đặt vẽ, bức tranh cho thấy lòng sùng kính riêng tư ngày càng lớn của tầng lớp thị dân.</p>
      <p>Hình: ba tấm tranh, các cánh đóng rồi mở; ${red('red')} các tia sáng và đứa trẻ trượt xuống theo chúng, ${blue('blue')} các nhà bảo trợ.</p>`,
    cam: cp('merode', 5.6, 2.6, { target: [ST.merode, 1.8, 0], el: 14, dist: 20 }), lit: 'merode.rays', look: {}, scene: 'merode',
    fig: "Ba tấm tranh, một tia sáng",
  },
  {
    kicker: '3.1', title: "Madonna và Chúa Hài Đồng với hai thiên thần", sub: "một Đức Mẹ rất con người, của một tu sĩ dòng Cát Minh", work: 71,
    body: `
      ${plate(71)}
      <p class="lede">Filippo Lippi là một tu sĩ dòng Cát Minh đã rời đời tu để sống với Lucrezia Buti, một nữ tu; bà có thể là người mẫu cho Đức Mẹ này. Vẽ bằng tempera trên gỗ, khoảng năm 1465.</p>
      <p>Đức Mẹ ngồi quay về phía Hài nhi, hai tay chắp lại, trước một ô cửa sổ mở ra phong cảnh: một khung trong khung, bức tranh như một cửa sổ, như Alberti đã viết. Hai thiên thần nâng Hài nhi, và một thiên thần cười toe nhìn ra phía chúng ta. Các nhân vật rất trần thế: khăn đội đầu hợp thời, ngọc trai, một đứa trẻ tinh nghịch, một không gian đáng tin.</p>
      <p>Tác phẩm thuộc về lòng sùng kính riêng tư ở Florence thời Medici, nơi cái thiêng liêng được làm cho gần gũi và đẹp đẽ. Lippi là thầy của Botticelli.</p>
      <p>Hình: khung ${blue('window')} và phong cảnh của nó, và ${red("ánh nhìn của thiên thần")} vươn ra khỏi bức tranh về phía người xem.</p>`,
    cam: cp('lippi', 2.8, 3.8, { az: 18 }), lit: 'lippi.gaze', look: {}, scene: 'lippi',
    fig: "Một ô cửa sổ và một ánh nhìn hướng ra ngoài",
  },
  {
    kicker: '3.1', title: "Sự ra đời của thần Venus", sub: "một nữ thần cổ điển cho Florence thời Medici", work: 72,
    body: `
      ${plate(72)}
      <p class="lede">Venus đến trên một chiếc vỏ sò, được Zephyr và một ngọn gió nữ thổi dạt vào bờ; một Hora, nữ thần của các mùa, chờ sẵn với chiếc áo choàng. Một bức tranh lớn trên vải bố vẽ một thân thể khỏa thân ngoại giáo, của Sandro Botticelli, khoảng 1484–1486.</p>
      <p>Tư thế của nàng là <b>Venus Pudica</b> (Venus e thẹn) của các bức tượng cổ đại, trọng lượng dồn lên một chân, nhưng thân hình nàng thon dài và không trọng lượng, đường viền được vẽ bằng nét uốn lượn; ít có khối và chiều sâu. Bức tranh được làm cho giới thân cận nhà Medici.</p>
      <p>Ý nghĩa của nó còn tranh cãi. Một cách đọc phổ biến dựa trên <b>chủ nghĩa Tân Plato</b> của Marsilio Ficino và nhóm của ông: Venus là tình yêu và vẻ đẹp thiêng liêng, nâng linh hồn hướng về Thiên Chúa, nên một thần thoại cổ điển có thể mang tư tưởng Kitô giáo. Những người khác đọc đơn giản hơn, như lời ca ngợi tình yêu và hôn nhân.</p>
      <p>Hình: ${red('axis')} của thân hình nàng, hông và vai nghiêng ngược nhau, và hơi thở của ${blue('winds')}.</p>`,
    cam: cp('venus', 5.4, 3.4), lit: 'venus.venus', look: {}, scene: 'venus',
    fig: "Venus Pudica, được gió thổi dạt vào bờ",
  },
  {
    kicker: '3.1', title: "Bích họa trần và bức tường bàn thờ của Nhà nguyện Sistine", sub: "Michelangelo, từ Sáng thế đến Phán xét Cuối cùng", work: 75,
    body: `
      ${plate(75)}
      <p class="lede">Nhà nguyện của Giáo hoàng ở Vatican. Giáo hoàng Julius II giao cho Michelangelo, người tự xem mình là nhà điêu khắc, vẽ trần nhà bằng <b>fresco</b> (${M.SISTINE.ceiling[0]}–${M.SISTINE.ceiling[1]}); một thế hệ sau, ông vẽ bức <b>Phán xét Cuối cùng</b> trên bức tường sau bàn thờ (${M.SISTINE.judgment[0]}–${M.SISTINE.judgment[1]}) cho Paul III.</p>
      <p>Dọc giữa trần nhà là ${M.SISTINE.scenes} cảnh trong sách <b>Sáng thế</b>: việc Tạo dựng, Adam và Eva, và Noah. Quanh chúng là ${M.SISTINE.prophets} nhà tiên tri và ${M.SISTINE.sibyls} nữ tiên tri, những nhà tiên tri của Kinh Thánh Hebrew và của thế giới cổ điển được tin là đã báo trước Chúa Kitô, trong đó có <b>Nữ tiên tri Delphi</b>, cùng những chàng trai khỏa thân (ignudi) ở các góc của các cảnh. Ông vẽ từ lối vào về phía bàn thờ; cảnh <b>Đại hồng thủy</b> ở đầu đông đúc những nhân vật nhỏ, các cảnh sau có ít nhân vật hơn nhưng lớn hơn.</p>
      <p>Trong Phán xét Cuối cùng, một Chúa Kitô vạm vỡ, không râu nâng những người được cứu và ném xuống những kẻ bị đày; Thánh Bartholomew cầm tấm da bị lột của mình, khuôn mặt trên đó thường được cho là chân dung tự họa của Michelangelo. Sự khỏa thân của bức tranh bị công kích sau Công đồng Trento, và người ta đã vẽ thêm vải che lên một số nhân vật.</p>
      <p>Hình: nhà nguyện với trần nhà được trải phẳng phía trên; các cảnh ${red("Các cảnh Sáng thế")} sáng lên theo thứ tự được vẽ, từ cửa đến bàn thờ, giữa các ${blue("nhà tiên tri và nữ tiên tri")}.</p>`,
    cam: { target: [ST.sistine + 1.5, 2.4, 0], az: 16, el: 42, dist: 40 }, lit: 'sistine.ceiling', look: {}, scene: 'sistine',
    fig: "Chín cảnh, từ cửa đến bàn thờ",
  },
  {
    kicker: '3.1', title: "Chôn cất Chúa Kitô", sub: "Pontormo và chủ nghĩa Kiểu cách", work: 78,
    body: `
      ${plate(78)}
      <p class="lede">Một bức họa bàn thờ cho Nhà nguyện Capponi ở Santa Felicita, Florence, do Jacopo da Pontormo vẽ, 1525–1528, khi sự cân bằng của thời Thịnh Phục hưng đang nhường chỗ cho <b>chủ nghĩa Kiểu cách (Mannerism)</b>.</p>
      <p>Không có thánh giá, không có ngôi mộ và gần như không có mặt đất. Những nhân vật thon dài trong các màu hồng, xanh dương và xanh lục chói nhạt chen đầy bức tranh và như đang lơ lửng, xoay quanh một khoảng trống ở giữa. Hai chàng trai đỡ thi thể Chúa Kitô theo một đường nghiêng; Đức Mẹ ngất đi; các khuôn mặt nhìn ra với đôi mắt lo âu. Pontormo dường như tự vẽ mình ở mép phải.</p>
      <p>Chủ nghĩa Kiểu cách cố ý mang tính nhân tạo: sự bất ổn, tư thế gượng ép và màu sắc kì lạ thay cho không gian rõ ràng và sự bình lặng. Sức nặng cảm xúc phù hợp với một nhà nguyện nơi người xem suy niệm về cái chết của Chúa Kitô.</p>
      <p>Hình: các nhân vật vây quanh một ${blue("khoảng trống ở giữa")}, và ${red("thi thể Chúa Kitô")} được đỡ theo đường nghiêng.</p>`,
    cam: cp('pontormo', 2.6, 4.2), lit: 'pontormo.christ', look: {}, scene: 'pontormo',
    fig: "Một khoảng trống ở giữa, không có mặt đất",
  },
  {
    kicker: '3.1', title: "Ẩn dụ về Luật pháp và Ân sủng", sub: "Cải cách Tin Lành, qua bản in", work: 79,
    body: `
      ${plate(79)}
      <p class="lede">Một bản <b>tranh khắc gỗ</b> kèm chữ in <b>letterpress</b> của Lucas Cranach Cha, bạn của Martin Luther và là họa sĩ của cuộc Cải cách ở Wittenberg.</p>
      <p>Một cái cây chia đôi tờ giấy: một bên chết khô, bên kia xanh lá. Ở phía <b>Luật pháp</b>, Moses cầm các bia đá điều răn trong khi Thần Chết và Ma quỷ đẩy một người đàn ông về phía Địa ngục: không ai được cứu nhờ tuân giữ luật. Ở phía <b>Ân sủng</b>, Gioan Tẩy giả chỉ cho người ấy thấy Chúa Kitô bị đóng đinh, máu Ngài chảy về phía người ấy: sự cứu rỗi đến nhờ ân sủng của Thiên Chúa, qua đức tin. Các câu Kinh Thánh bằng tiếng Đức được in ở phía dưới.</p>
      <p>Đây là một hình ảnh giảng dạy của phái Luther: in số lượng lớn, rẻ, cho những độc giả bình thường bằng ngôn ngữ của chính họ. Các bản in lan truyền tư tưởng Cải cách như không bức tranh nào làm được.</p>
      <p>Hình: một khuôn gỗ ép lên tờ giấy, ${blue("Luật")} ở một nửa, ${red("Ân sủng")} ở nửa kia.</p>`,
    cam: { target: [ST.cranach, 0.8, 0.3], az: 0, el: 50, dist: 19 }, lit: 'cranach.print', look: {}, scene: 'cranach',
    fig: "Luật pháp và Ân sủng, được in",
  },
  {
    kicker: '3.1', title: "Il Gesù", sub: "nhà thờ mẹ của dòng Tên", work: 82,
    body: `
      ${plate(82)}
      <p class="lede">Dòng Tên (Society of Jesus), được phê chuẩn năm ${M.GESU.jesuits}, là mũi nhọn của phong trào <b>Phản Cải cách</b>. Nhà thờ của dòng ở Rome, do Hồng y Alessandro Farnese chi tiền xây, trở thành mẫu hình được sao chép khắp châu Âu và châu Mĩ.</p>
      <p>Mặt bằng của Vignola (${M.GESU.plan}) là một <b>thập giá Latinh</b> với một gian giữa rộng và không có gian bên: ${M.GESU.chapels} nhà nguyện mở ra mỗi bên, để cả giáo dân có thể thấy bàn thờ và nghe người giảng. Một mái vòm chiếu sáng giao điểm của hai cánh. <b>Mặt tiền</b> của Della Porta có hai tầng nối với nhau bằng các hình cuộn (volute), một thiết kế được bắt chước suốt hai thế kỉ.</p>
      <p>Một thế kỉ sau, Giovanni Battista Gaulli vẽ trần gian giữa, bức <b>Chiến thắng của Danh Giêsu</b> (${M.GESU.ceiling}): chữ lồng IHS rực sáng, những người được chúc phúc bay lên hướng về đó, còn những kẻ bị đày rơi xuống đè lên khung tranh, với các nhân vật vẽ và nhân vật đắp vữa tràn xuống mái vòm. Đó là sân khấu Baroque: trần nhà như mở ra thành thiên đàng.</p>
      <p>Hình: ${red("gian giữa rộng")}, ${blue("các nhà nguyện bên")}, mái vòm, mặt tiền, và các nhân vật tràn qua khung của trần nhà.</p>`,
    cam: { target: [ST.gesu, 1.4, 0.2], az: 28, el: 36, dist: 32 }, lit: 'gesu.nave', look: {}, scene: 'gesu',
    fig: "Một gian giữa, các nhà nguyện, một mái vòm",
  },
  {
    kicker: '3.1', title: "Những thợ săn trong tuyết", sub: "một mùa, không phải một vị thánh", work: 83,
    body: `
      ${plate(83)}
      <p class="lede">Một trong loạt tranh về các thời điểm trong năm mà Pieter Bruegel Cha vẽ cho một thương nhân ở Antwerp, Niclaes Jongelinck, năm 1565.</p>
      <p>Những người thợ săn mệt mỏi cùng đàn chó lê bước về nhà trong tuyết với một con cáo duy nhất. Những cây trơ trụi tạo thành một đường chéo dẫn mắt từ ngọn đồi xuống thung lũng, nơi dân làng trượt băng trên các ao đóng băng, về phía những dãy núi lởm chởm. Điểm nhìn cao, các sắc xanh lục và trắng dịu, và những con quạ trên cây tạo nên không khí giữa mùa đông giá rét.</p>
      <p>Đây là <b>tranh phong cảnh</b> và <b>tranh thể loại</b> (đời sống thường ngày), những đề tài nở rộ ở miền bắc khi các đơn đặt hàng tôn giáo suy giảm; một thương nhân treo nó trong nhà. Mùa đông khắc nghiệt được liên hệ với những thập kỉ lạnh hơn của <b>Tiểu băng hà</b>.</p>
      <p>Hình: ${red('hunters')} đi xuống theo đường chéo, ${blue('skaters')} trên các ao phía dưới.</p>`,
    cam: cp('bruegel', 4.8, 3.5), lit: 'bruegel.hunters', look: {}, scene: 'bruegel',
    fig: "Một đường chéo xuống thung lũng",
  },
  {
    kicker: '3.1', title: "San Carlo alle Quattro Fontane", sub: "Nhà thờ nhỏ của Borromini, toàn bộ là chuyển động", work: 88,
    body: `
      ${plate(88)}
      <p class="lede">Một nhà thờ nhỏ và tu viện cho dòng Ba Ngôi chân đất Tây Ban Nha, trên một góc chật hẹp của Rome nơi bốn đài phun nước đánh dấu một ngã tư; Francesco Borromini thiết kế.</p>
      <p>Mặt bằng được dựng từ hình học: hai <b>tam giác đều</b> chung một cạnh đáy tạo ra một hình bầu dục, và các bức tường uốn lượn quanh nó. Ở trên, một <b>mái vòm bầu dục</b> được lát các ô lõm hình thánh giá, hình bát giác và lục giác thu nhỏ dần về phía đỉnh lồng đèn, khiến mái vòm trông cao hơn thực tế. Bên trong, hầu như mọi thứ là vữa trắng: hình khối và ánh sáng, không phải màu sắc. <b>Mặt tiền</b> xây sau uốn lượn lõm, lồi, lõm, như thể chính bức tường đang chuyển động.</p>
      <p>Những hình khối phức tạp, năng động của Borromini là Baroque trong kiến trúc: các yếu tố cổ điển bị uốn thành đường cong, không gian được làm cho chảy.</p>
      <p>Hình: ${red("hai tam giác")} trên mặt bằng sàn, mái vòm ô lõm được nhấc lên, và ${blue("mặt tiền uốn lượn")}.</p>`,
    cam: { target: [ST.sancarlo + 2.2, 1.6, 0], az: 18, el: 30, dist: 30 }, lit: 'sancarlo.plan', look: {}, scene: 'sancarlo',
    fig: "Hai tam giác, một mái vòm bầu dục",
  },
  {
    kicker: '3.1', title: "Cơn xuất thần của Thánh Teresa", sub: "Nhà nguyện của Bernini như một sân khấu", work: 89,
    body: `
      ${plate(89)}
      <p class="lede">Nhà nguyện Cornaro trong nhà thờ Santa Maria della Vittoria, Rome, do Gian Lorenzo Bernini xây cho Hồng y Federico Cornaro.</p>
      <p>Thánh Teresa thành Ávila, một nhà thần bí người Tây Ban Nha được phong thánh năm 1622, viết về một thiên thần đã đâm xuyên trái tim bà bằng một mũi tên vàng, để lại bà bừng cháy trong tình yêu Thiên Chúa. Bernini thể hiện khoảnh khắc ấy bằng đá cẩm thạch trắng: vị thánh ngất lịm trên một đám mây, nếp áo cuộn xoáy; một thiên thần mỉm cười cầm mũi tên. Những tia sáng bằng đồng mạ vàng rủ xuống phía sau họ, được chiếu sáng từ một ô cửa sổ ẩn phía trên. Trên các bức tường bên, các thành viên gia đình Cornaro ngồi trong những lô như khán giả nhà hát, đang quan sát.</p>
      <p>Kiến trúc, điêu khắc, hội họa và ánh sáng thật được hòa làm một, gọi là <b>bel composto</b>. Mục đích là sức thuyết phục của phong trào Phản Cải cách: khiến người xem cảm nhận một trải nghiệm thần bí.</p>
      <p>Hình: vị thánh và thiên thần, ${red('light')} từ cửa sổ ẩn và những tia sáng mạ vàng của nó, và ${blue("gia đình Cornaro")} trong các lô của họ.</p>`,
    cam: { target: [ST.teresa, 2.4, 0], az: 0, el: 10, dist: 25 }, lit: 'teresa.light', look: {}, scene: 'teresa',
    fig: "Một cửa sổ ẩn, một sân khấu",
  },
  {
    kicker: '3.1', title: "Las Meninas", sub: "ai đang nhìn, và nhìn ai?", work: 91,
    body: `
      ${plate(91)}
      <p class="lede">Một căn phòng trong cung điện hoàng gia ở Madrid. Công chúa Margarita Teresa năm tuổi đứng giữa các thị nữ (meninas), hai người lùn trong cung và một con chó; Diego Velázquez đứng trước một tấm toan khổng lồ, tay giơ cọ, nhìn ra ngoài.</p>
      <p>Một tấm gương trên bức tường phía sau phản chiếu Vua Philip IV và Hoàng hậu Mariana, đứng đúng chỗ chúng ta đứng: có thể họ là đối tượng ông đang vẽ, có thể họ vừa bước vào. Một quan chức triều đình dừng lại ở ô cửa sáng, nơi các đường của căn phòng hội tụ. Velázquez đeo thập giá của Dòng Santiago, được phong năm ${M.MENINAS.knight}, sau khi bức tranh hoàn thành: nó được thêm vào sau.</p>
      <p>Bức tranh là một câu đố về việc nhìn và sự biểu đạt, đồng thời khẳng định phẩm giá của hội họa, một nghệ thuật trí tuệ xứng đáng kề vai nhà vua. Nó đã gợi ra vô số diễn giải, trong đó có của Michel Foucault, và Picasso vẽ hàng chục biến thể của nó.</p>
      <p>Hình: ${red('orthogonals')} dẫn đến ô cửa, và ${blue('mirror')} cùng nhà vua và hoàng hậu mà nó gợi ra, ở nơi người xem đứng.</p>`,
    cam: { target: [ST.meninas, 2, 0.8], az: 32, el: 12, dist: 24 }, lit: 'meninas.mirror', look: {}, scene: 'meninas',
    fig: "Tấm gương và ô cửa",
  },
  {
    kicker: '3.1', title: "Người phụ nữ cầm cân", sub: "Vermeer: sự tĩnh lặng, ánh sáng và sự phán xét", work: 92,
    body: `
      ${plate(92)}
      <p class="lede">Một người phụ nữ đứng bên chiếc bàn cạnh cửa sổ trong một ngôi nhà ở Delft, giữ một chiếc cân nhỏ thăng bằng. Hai đĩa cân trống rỗng. Trên bàn có ngọc trai và vàng; sau lưng bà treo một bức tranh <b>Phán xét Cuối cùng</b>.</p>
      <p>Johannes Vermeer dựng bức tranh từ ánh sáng dịu rọi từ bên trái, một hình học tĩnh lặng, cân đối và ít đồ vật. Người phụ nữ và chiếc cân nằm ở trung tâm, dưới hình Chúa Kitô phán xét: cân kho báu trần gian với sự phán xét của linh hồn, lời kêu gọi sống tiết độ và cân bằng. Có người cho rằng bà đang mang thai, người khác cho rằng bà mặc chiếc áo khoác viền lông thời thượng lúc bấy giờ.</p>
      <p>Một cảnh <b>thể loại</b> Hà Lan mang bài học đạo đức, làm cho các nhà sưu tập tư nhân chứ không phải cho Giáo hội. Vermeer có lẽ đã theo Công giáo khi kết hôn, và một số người đọc việc cân này như một cuộc xét mình theo kiểu Công giáo, kiểu dòng Tên.</p>
      <p>Hình: ${red('balance')} dần thăng bằng trên trục dọc ở giữa bức tranh, dưới ${blue("Phán xét Cuối cùng")}.</p>`,
    cam: cp('vermeer', 3, 3.4), lit: 'vermeer.balance', look: {}, scene: 'vermeer',
    fig: "Một chiếc cân trống, giữ thăng bằng",
  },
  {
    kicker: '3.1', title: "Trái cây và côn trùng", sub: "một bức tranh tĩnh vật của Rachel Ruysch", work: 96,
    body: `
      ${plate(96)}
      <p class="lede">Rachel Ruysch, con gái của một nhà giải phẫu học và thực vật học nổi tiếng ở Amsterdam, trở thành một trong những họa sĩ tranh tĩnh vật thành công nhất thời bà và là họa sĩ cung đình của Tuyển hầu tước Palatine ở Düsseldorf.</p>
      <p>Trên nền rừng phủ rêu có nho, đào, một quả lựu nứt toác, những bông lúa mì, với bướm, kiến và các côn trùng khác bò trên đó, được vẽ chính xác như khoa học trên nền tối.</p>
      <p><b>Tranh tĩnh vật</b> nở rộ ở miền bắc theo đạo Tin Lành. Nó phô bày sự giàu có và việc nghiên cứu tự nhiên, và có thể được đọc như <b>vanitas</b>: trái chín sắp thối rữa, côn trùng ăn nó, đời người trôi qua. Lúa mì và nho cũng có thể gợi bánh và rượu của Thánh Thể.</p>
      <p>Hình: trái cây trên một cái gờ, ${red('insects')} bò trên đó và một con bướm lượn quanh.</p>`,
    cam: { target: [ST.ruysch, 1.4, 0], az: 0, el: 16, dist: 20 }, lit: 'ruysch.insects', look: {}, scene: 'ruysch',
    fig: "Trái chín, côn trùng bò",
  },

  // ---------------- 3.2 Interactions within and across cultures ----------------
  {
    kicker: '3.2', title: "Nhà thờ Santa Sabina", sub: "nhà thờ bazilica Kitô giáo sơ khai", work: 49,
    body: `
      ${plate(49)}
      <p class="lede">Được xây trên đồi Aventine ở Rome vào khoảng 422–432, sau khi Kitô giáo trở thành quốc giáo của đế quốc. Nhà thờ chuyển thể từ một công trình công cộng của La Mã, <b>basilica</b>, chứ không phải từ đền thờ ngoại giáo.</p>
      <p>Mặt bằng theo chiều dọc: một <b>gian giữa</b> cao hai bên là các <b>gian bên</b> thấp hơn, dẫn tới một <b>hậu cung</b> nơi đặt bàn thờ. ${M.SABINA.columns} cột Corinth có rãnh, tái sử dụng từ các công trình cũ (<b>spolia</b>), đỡ các dãy vòm cuốn; phía trên, tường gian giữa được khoét các cửa sổ <b>clerestory</b>; một mái gỗ phủ lên trên. Bên ngoài là gạch trơn; bên trong là ánh sáng, đá cẩm thạch và từng có tranh khảm, một sự tương phản giữa bên ngoài khiêm nhường và bên trong rực rỡ. Những cánh cửa gỗ bách chạm khắc của nó có một trong những hình ảnh Đóng đinh sớm nhất còn tồn tại.</p>
      <p>Trục dọc dẫn giáo dân từ cửa đến bàn thờ, như basilica La Mã dẫn đến ghế của quan tòa: kiến trúc đế quốc được chuyển sang việc thờ phượng Kitô giáo.</p>
      <p>Hình: nhà thờ với mái được nhấc lên; ${red("tường gian giữa và ánh sáng clerestory")} phía trên các hàng cột.</p>`,
    cam: { target: [ST.sabina, 2.2, 0.5], az: 34, el: 26, dist: 36 }, lit: 'sabina.nave', look: {}, scene: 'sabina',
    fig: "Gian giữa, gian bên, clerestory",
  },
  {
    kicker: '3.2', title: "Vienna Genesis", sub: "Rebecca bên giếng, Jacob và thiên thần", work: 50,
    body: `
      ${plate(50)}
      <p class="lede">Một trong những cuốn Kinh Thánh minh họa cổ nhất còn tồn tại: các trang giấy da dê nhuộm <b>tím</b>, màu của hoàng gia, với văn bản Sáng thế bằng tiếng Hy Lạp viết mực bạc ở phía trên và tranh vẽ ở phía dưới.</p>
      <p>Trong cảnh <b>Rebecca và Eliezer bên giếng</b> (Sáng thế 24), Rebecca rời thành, đi xuống một con đường có hàng cột tới một mạch nước, được nhân cách hóa thành một nữ thần nước nằm nghiêng theo lối cổ điển, và đưa nước cho Eliezer cùng những con lạc đà của ông, cho thấy mình là cô dâu xứng đáng của Isaac. Trong cảnh <b>Jacob vật lộn với thiên thần</b> (Sáng thế 32), Jacob băng qua một cây cầu, vật lộn với thiên thần và nhận lời chúc phúc. Cả hai đều dùng <b>tự sự liên tục</b>: cùng một nhân vật xuất hiện nhiều lần trong một bức tranh.</p>
      <p>Các quy ước cổ điển (nữ thần nước, hàng cột) phục vụ một cuốn sách Kitô giáo; chất liệu đắt tiền cho thấy một nhà bảo trợ giàu có, có lẽ thuộc hoàng gia, ở phía đông Byzantine.</p>
      <p>Hình: chữ ở trên, tranh ở dưới, và ${red("Rebecca")} di chuyển dọc theo con đường của mình qua những nơi bà xuất hiện; ${blue('blue')} nữ thần nước của mạch suối.</p>`,
    cam: cp('genesis', 4, 3.6), lit: 'genesis.rebecca', look: {}, scene: 'genesis',
    fig: "Một nhân vật, nhiều khoảnh khắc",
  },
  {
    kicker: '3.2', title: "Hagia Sophia", sub: "một mái vòm trên một hình vuông", work: 52,
    body: `
      ${plate(52)}
      <p class="lede">Justinian xây lại nhà thờ Holy Wisdom (Hagia Sophia) ở Constantinople trong năm năm, ${M.HAGIA.built}, sau khi các cuộc bạo loạn thiêu rụi công trình tiền thân. Các nhà thiết kế của ông, Anthemius xứ Tralles và Isidorus xứ Miletus, vừa là thợ xây vừa là nhà toán học.</p>
      <p>Bài toán: đặt một mái vòm tròn lên một hình vuông. Lời giải là <b>trụ cầu vòm (pendentive)</b>, bốn tam giác cong vươn lên từ các góc hình vuông tới một đường tròn. Mái vòm, rộng khoảng ${M.HAGIA.d} m và cao chừng ${M.HAGIA.h} m so với sàn, đặt trên một vòng ${M.HAGIA.windows} cửa sổ, nên trông như lơ lửng trên ánh sáng; sử gia Procopius viết rằng nó như được treo từ trời. Các <b>bán mái vòm</b> ở phía đông và tây kéo mặt bằng tâm thành một gian giữa dài. Mái vòm đầu tiên sụp năm ${M.HAGIA.fell}; mái vòm xây lại hoàn thành năm ${M.HAGIA.rebuilt}.</p>
      <p>Sau cuộc chinh phục của người Ottoman năm ${M.HAGIA.mosque}, nó trở thành một nhà thờ Hồi giáo: các tháp minaret được thêm vào, và sau đó là những hình tròn thư pháp lớn. Nó được biến thành bảo tàng năm ${M.HAGIA.museum} và lại thành nhà thờ Hồi giáo năm ${M.HAGIA.again}. Các kiến trúc sư Ottoman, trước hết là Sinan, đã nghiên cứu nó suốt một thế kỉ.</p>
      <p>Hình dựng nó lên: các trụ và vòm cuốn, ${red('pendentives')}, mái vòm trên các cửa sổ của nó, và ${blue('minarets')} được thêm vào sau.</p>`,
    cam: { target: [ST.hagia, 3.6, 0], az: 30, el: 22, dist: 44 }, lit: 'hagia.pendentives', look: {}, scene: 'hagia',
    fig: "Từ hình vuông sang hình tròn: trụ cầu vòm",
  },
  {
    kicker: '3.2', title: "Đại thánh đường Hồi giáo Córdoba", sub: "một rừng cột dưới các vòm cuốn đôi", work: 56,
    body: `
      ${plate(56)}
      <p class="lede">Abd al-Rahman I, một hoàng tử của triều Umayyad đã trốn thoát khi nhà Abbasid lật đổ gia đình ông ở Damascus, chọn Córdoba làm thủ đô và khởi công xây Đại thánh đường của nó năm ${M.CORDOBA.begun}, trên nền một nhà thờ của người Visigoth.</p>
      <p>Phòng cầu nguyện theo kiểu <b>hypostyle</b> (nhiều cột): một lưới cột, nhiều cột được tái sử dụng từ các công trình La Mã và Visigoth. Để có thêm chiều cao từ những cột thấp, thợ xây chồng hai tầng vòm cuốn, <b>vòm móng ngựa</b> ở dưới và vòm tròn ở trên, các <b>phiến đá vòm (voussoir)</b> xen kẽ gạch đỏ và đá trắng. Các nhà cai trị sau mở rộng phòng nhiều lần; al-Hakam II thêm một khu có mái vòm và một <b>mihrab</b> (hốc trên tường <b>qibla</b>, chỉ hướng cầu nguyện) lấp lánh tranh khảm của các thợ thủ công đến từ Byzantium. Ngày nay còn ${M.CORDOBA.columns} cột.</p>
      <p>Sau khi Córdoba rơi vào tay Castile năm ${M.CORDOBA.cathedral}, thánh đường trở thành nhà thờ lớn, và vào thế kỉ XVI một nhà thờ kiểu Phục hưng được xây vào giữa nó. Công trình pha trộn các nguồn La Mã, Visigoth, Syria và Byzantine: sự tương tác văn hóa của CED trong một tòa nhà.</p>
      <p>Hình: căn phòng được mở rộng từng giai đoạn, ${red("vòm cuốn đôi")} của nó, và ${blue('mihrab')} trên tường qibla.</p>`,
    cam: { target: [ST.cordoba, 1.2, -3], az: 32, el: 26, dist: 36 }, lit: 'cordoba.arches', look: {}, scene: 'cordoba',
    fig: "Vòm cuốn đôi, từng giai đoạn",
  },
  {
    kicker: '3.2', title: "David (Donatello)", sub: "bức tượng đồng khỏa thân đứng tự do đầu tiên kể từ thời cổ đại", work: 69,
    body: `
      ${plate(69)}
      <p class="lede">Một cậu bé đội mũ chăn cừu quấn vòng nguyệt quế, khỏa thân chỉ mang đôi ủng, đặt một chân lên đầu bị chặt của Goliath. Đồng, cao ${M.DAVID.cm} cm, đúc bằng phương pháp <b>sáp mất</b>.</p>
      <p>Đây là tượng đồng khỏa thân cỡ người thật, đứng tự do, đầu tiên kể từ thời cổ đại. Donatello làm sống lại <b>contrapposto</b> cổ điển: trọng lượng dồn lên một chân, hông nghiêng một hướng còn vai nghiêng hướng kia, thân thể thả lỏng và sống động. Tuy vậy thân hình mềm mại của thiếu niên và bề mặt gợi cảm không giống bất kì lực sĩ cổ đại nào.</p>
      <p>Nó đứng trong sân của dinh thự nhà Medici. David, người anh hùng nhỏ bé đánh bại gã khổng lồ, là biểu tượng công dân của Florence trước những kẻ thù mạnh hơn; trong sân nhà Medici, nó cũng nói thay cho gia tộc. Vẻ gợi cảm của nó cũng dẫn đến những cách đọc khác.</p>
      <p>Hình: dáng đứng trên một bàn xoay, ${red("đường hông và đường vai")} nghiêng ngược nhau, ${blue("đầu Goliath")} dưới chân.</p>`,
    cam: { target: [ST.david, 1.4, 0], az: 12, el: 8, dist: 11 }, lit: 'david.david', look: {}, scene: 'david',
    fig: "Contrapposto bằng đồng",
  },
  {
    kicker: '3.2', title: "Cung điện Palazzo Rucellai", sub: "các trật tự cổ đại trên nhà của một thương nhân", work: 70,
    body: `
      ${plate(70)}
      <p class="lede">Leon Battista Alberti, nhà nhân văn và nhà lí luận kiến trúc, thiết kế mặt tiền của dinh thự này cho Giovanni Rucellai, một thương nhân giàu có ở Florence.</p>
      <p>Alberti phủ một lưới <b>cột ốp (pilaster)</b> và dầm đỡ lên ba tầng đá nhẵn có khe mạch khắc chìm. Các trật tự được chồng lên như ở <b>Đấu trường Colosseum</b> La Mã: <b>Tuscan</b> trơn ở dưới, một đầu cột do chính Alberti thiết kế ở giữa, <b>Corinth</b> ở trên cùng. Các cửa sổ vòm đôi nằm trong mỗi gian, một đường diềm mái nặng đội lên khối nhà, và phần diềm tường mang biểu tượng của gia đình, một cánh buồm.</p>
      <p>Một ngôi nhà riêng bằng ngôn ngữ của La Mã đế quốc: sự phục hưng cổ điển hiển hiện trên một con phố ở Florence, và một thương nhân được thể hiện như một công dân văn minh, đức hạnh.</p>
      <p>Hình: mặt tiền dựng lên từng tầng, ${red('pilasters')} của nó đổi trật tự khi lên cao, bên cạnh ${blue("các dãy vòm chồng tầng của Colosseum")}.</p>`,
    cam: { target: [ST.rucellai + 0.8, 2.9, 0], az: 12, el: 8, dist: 36 }, lit: 'rucellai.orders', look: {}, scene: 'rucellai',
    fig: "Ba tầng của các trật tự",
  },
  {
    kicker: '3.2', title: "Adam và Eva (Dürer)", sub: "Lí tưởng Ý, độ chính xác phương Bắc", work: 74,
    body: `
      ${plate(74)}
      <p class="lede">Một bản <b>khắc kim loại</b> năm 1504 của Albrecht Dürer ở Nuremberg, người đã đến Ý và sẽ còn đến nữa.</p>
      <p>Adam và Eva đứng theo thế <b>contrapposto</b> trước một khu rừng tối, thân thể của họ dựng trên các tỉ lệ lí tưởng mà Dürer đã nghiên cứu từ tượng cổ đại và lí thuyết Ý. Xung quanh họ, bằng nét vẽ chính xác kiểu phương Bắc, là những con vật tượng trưng cho bốn <b>thể dịch</b> của y học trung đại: mèo (nóng nảy), thỏ (lạc quan), nai sừng tấm (u sầu) và bò (điềm tĩnh), được giữ cân bằng cho đến khi xảy ra sự Sa ngã. Một tấm bảng treo trên cành cây mang chữ kí bằng tiếng Latinh và ngày tháng của ông.</p>
      <p>Bản khắc kết hợp lí tưởng cổ điển của Phục hưng Ý với chi tiết tinh xảo của phương Bắc. Là một bản in, nó được lưu hành rộng rãi và làm Dürer nổi danh khắp châu Âu.</p>
      <p>Hình: hai nhân vật theo thế contrapposto, ${red("đường tỉ lệ")} vẽ ngang qua họ, và ${blue("bốn thể dịch")} dưới chân họ.</p>`,
    cam: { target: [ST.durer, 1.9, 0], az: 0, el: 8, dist: 20 }, lit: 'durer.grid', look: {}, scene: 'durer',
    fig: "Những thân hình lí tưởng, được đo đạc",
  },
  {
    kicker: '3.2', title: "Nhà thờ Hồi giáo Selim II", sub: "Kiệt tác của Sinan", work: 84,
    body: `
      ${plate(84)}
      <p class="lede">Sinan, kiến trúc sư trưởng của Đế quốc Ottoman, xây thánh đường này ở Edirne cho Quốc vương Selim II, 1568–1575, và gọi nó là kiệt tác của mình.</p>
      <p>Mái vòm của nó, rộng ${M.SELIM.d} m, tựa trên ${M.SELIM.piers} trụ đặt thành hình bát giác, nên không gian bên dưới là một sảnh mở, thống nhất, được chiếu sáng bởi cửa sổ ở mọi bức tường. Sinan sánh ngang mái vòm Hagia Sophia về kích thước, nhưng trong khi Hagia Sophia là một gian giữa dài bị che sau các vách, thì Selimiye có mặt bằng tập trung và thoáng rõ. ${M.SELIM.minarets} <b>tháp minaret</b> thanh mảnh, cao khoảng ${M.SELIM.mh} m, đứng ở các góc của phòng cầu nguyện. Dưới tâm mái vòm là bục nơi muezzin xướng kinh; gạch men Iznik nhiều màu ốp quanh các bức tường xung quanh mihrab.</p>
      <p>Thánh đường nằm trong một quần thể trường học và cửa hàng: một lời tuyên bố về lòng sùng đạo và quyền lực của quốc vương, và về một nền kiến trúc Ottoman đã hấp thụ Byzantium rồi vượt lên khỏi nó.</p>
      <p>Hình: hình bát giác của các trụ, ${red('dome')} được nhấc lên và hạ xuống, ${blue("bục của muezzin")}, và các tháp minaret theo đúng tỉ lệ thật.</p>`,
    cam: { target: [ST.selim, 5, 2.5], az: 26, el: 18, dist: 60 }, lit: 'selim.dome', look: {}, scene: 'selim',
    fig: "Một mái vòm trên tám trụ",
  },
  {
    kicker: '3.2', title: "Thiên thần cầm súng hỏa mai, Asiel Timor Dei", sub: "một thiên thần xứ Andes trong trang phục cận thần", work: 90,
    body: `
      ${plate(90)}
      <p class="lede">Từ loạt tranh thiên thần vẽ cho nhà thờ Calamarca, gần La Paz thuộc Bolivia ngày nay, của một họa sĩ chỉ được biết đến là Bậc thầy Calamarca.</p>
      <p>Thiên thần mặc áo ren, áo thêu và đội mũ lông vũ của một quý tộc Tây Ban Nha, cầm một khẩu <b>arquebus</b>, súng hỏa mai ngòi; dòng chữ ghi tên ngài là Asiel Timor Dei, “sự kính sợ Thiên Chúa”. Các tư thế lấy từ những sách hướng dẫn thao diễn quân sự in ở châu Âu. Các thiên thần có tên từ những văn bản ngoại thư bị ngăn cản ở châu Âu nhưng lại phổ biến ở vùng Andes.</p>
      <p>Các thiên thần có vũ khí tạo thành một đạo quân trên trời trong trang phục của quyền lực thuộc địa. Các học giả cũng liên hệ chúng với lòng tôn kính của người Andes đối với các thực thể trên trời, để những hình ảnh này có thể nói với người xem bản địa: một nghệ thuật lai của các phó vương quốc Tây Ban Nha, nguồn gốc châu Âu, cách dùng kiểu Andes.</p>
      <p>Hình: thiên thần thực hiện bài thao diễn, ${red('arquebus')} trong tay ngài, bên cạnh ${blue("nguồn bản khắc")} của tư thế.</p>`,
    cam: { target: [ST.angel - 0.6, 1.7, 0], az: 10, el: 8, dist: 14 }, lit: 'angel.arquebus', look: {}, scene: 'angel',
    fig: "Một thiên thần đang thao diễn",
  },

  // ---------------- 3.3 Materials, processes and techniques ----------------
  {
    kicker: '3.3', title: "Nhà thờ San Vitale", sub: "một hình bát giác ở Ravenna và những bức tranh khảm của nó", work: 51,
    body: `
      ${plate(51)}
      <p class="lede">Ravenna trở thành trung tâm cai trị của Byzantine ở Ý sau khi quân đội của Justinian chiếm nó năm 540. San Vitale, khởi công dưới thời Giám mục Ecclesius và thánh hiến năm 547, là một nhà thờ <b>mặt bằng tập trung</b>.</p>
      <p>Một lõi hình bát giác có mái vòm được bao quanh bởi hành lang vòng với tầng lầu ở trên; hiên cửa vào, <b>narthex</b>, đặt chéo góc. Ánh sáng vào lõi ở trên cao, và mọi bề mặt đều rực rỡ với lớp ốp đá cẩm thạch và <b>tranh khảm</b>: những khối nhỏ bằng thủy tinh màu và vàng (tesserae), đặt hơi nghiêng để bắt sáng.</p>
      <p>Trong hậu cung, hai bức tranh khảm đối diện nhau. <b>Justinian</b>, cùng giáo sĩ và binh lính, mang bánh của Thánh Thể; <b>Theodora</b>, cùng triều thần, mang rượu, và các đạo sĩ dâng lễ vật được thêu trên gấu áo bà. Các nhân vật nhìn chính diện, không trọng lượng và phẳng trên nền vàng: quyền lực và sự thánh thiêng, không phải chủ nghĩa tự nhiên. Hoàng đế và hoàng hậu, những người chưa từng đến Ravenna, mãi mãi hiện diện trong buổi lễ.</p>
      <p>Hình: hình bát giác được cắt mở, mái vòm nhấc lên, ${red("hai bức tranh khảm")} đối diện nhau qua hậu cung, ${blue('narthex')} bị lệch.</p>`,
    cam: { target: [ST.vitale, 1.8, -1], az: 160, el: 38, dist: 38 }, lit: 'vitale.mosaics', look: {}, scene: 'vitale',
    fig: "Một hình bát giác, hai bức tranh khảm",
  },
  {
    kicker: '3.3', title: "Những chiếc trâm cài Merovingian hình vòng", sub: "vàng dễ mang theo của thời kì di cư", work: 53,
    body: `
      ${plate(53)}
      <p class="lede">Một cặp trâm cài, do người Frank của vương quốc Merovingian làm vào thế kỉ VI và được tìm thấy trong một ngôi mộ.</p>
      <p><b>Fibula</b> là loại trâm cài kiểu kim băng dùng để cài áo; những cặp như vậy do phụ nữ đeo. Chúng làm bằng bạc mạ vàng, chế tác bằng sợi dây mảnh (<b>filigree</b>) và khảm <b>đá garnet</b> đặt trong các ô (<b>cloisonné</b>). Các vòng bao quanh phần đầu hình bán nguyệt; đầu xa có hình đầu đại bàng cách điệu, và những con cá nhỏ xuất hiện trên thân.</p>
      <p>Nhỏ, quý và dễ mang theo, chúng phù hợp với những người luôn di chuyển: nghệ thuật như của cải để đeo và để chôn theo, theo phong cách động vật trừu tượng không giống chủ nghĩa tự nhiên của La Mã. CED xếp chúng vào các truyền thống di cư đã định hình nghệ thuật đầu thời Trung đại.</p>
      <p>Hình: cặp trâm xoay tròn, ${red('garnets')} trong các ô của chúng.</p>`,
    cam: { target: [ST.fibulae, 0.3, 0.2], az: 0, el: 48, dist: 13 }, lit: 'fibulae.garnets', look: {}, scene: 'fibulae',
    fig: "Đá garnet trong các ô vàng",
  },
  {
    kicker: '3.3', title: "Lindisfarne Gospels", sub: "một tấm thảm hoa văn đan xen", work: 55,
    body: `
      ${plate(55)}
      <p class="lede">Một cuốn sách Phúc Âm, ${M.LINDIS.leaves} tờ da bê, được làm tại tu viện Lindisfarne (Đảo Thánh) ngoài khơi Northumbria; một ghi chú về sau nêu tên người làm là Eadfrith, giám mục của Lindisfarne. Vào thế kỉ mười, một linh mục tên Aldred đã thêm bản dịch tiếng Anh cổ vào giữa các dòng.</p>
      <p>CED giới thiệu ba trang. <b>Trang thảm thập tự</b> của Thánh Matthew đặt một cây thập tự lên nền <b>hoa văn đan xen</b> dày đặc: dải ruy băng, chim và chó thắt nút qua lại, giống hệt một tấm thảm dệt. <b>Chân dung Thánh Luke</b> theo mẫu vùng Địa Trung Hải vẽ một thánh sử đang viết, kèm biểu tượng của ông là con bê. Trang <b>incipit</b> phóng to những chữ cái đầu của Phúc Âm Luke thành họa tiết, nổi bật nhờ hàng nghìn chấm đỏ nhỏ.</p>
      <p>Đây là nghệ thuật <b>Hiberno-Saxon</b>: hoa văn kim loại của người Ireland và Anglo-Saxon cùng cách thiết kế sách của vùng Địa Trung Hải, phục vụ Kinh Thánh Kitô giáo. Làm ra nó mất nhiều năm và da của rất nhiều con bê: một món quà dâng lên Thiên Chúa.</p>
      <p>Hình: trang thảm thập tự, ${red('cross')} phía trên ${blue('interlace')}, một hạt cườm lần theo một dải ruy băng.</p>`,
    cam: cp('lindisfarne', 3, 4.2), lit: 'lindisfarne.cross', look: {}, scene: 'lindisfarne',
    fig: "Một cây thập tự trên nền hoa văn đan xen",
  },
  {
    kicker: '3.3', title: "Hộp pyxis của al-Mughira", sub: "một chiếc hộp ngà chạm khắc dành cho con trai của một vị caliph", work: 57,
    body: `
      ${plate(57)}
      <p class="lede">Một chiếc hộp tròn có nắp vòm, chạm khắc từ ngà voi trong các xưởng của triều caliph ở Córdoba năm 968 cho al-Mughira, một người con trai nhỏ của caliph quá cố Abd al-Rahman III. Những chiếc hộp như vậy dùng để đựng nước hoa hoặc châu báu.</p>
      <p>Một dòng chữ Ả Rập chạy quanh nắp, cầu phúc cho al-Mughira. Bốn <b>huy chương tám múi</b> bao lấy các cảnh sinh hoạt cung đình: một vị vua ngồi cùng nhạc công chơi đàn lute, sư tử tấn công bò mộng, những người đàn ông lấy trứng từ tổ chim ưng, giữa dây nho và muông thú. Ngà voi, nhập từ châu Phi, là vật liệu xa xỉ.</p>
      <p>Một số học giả đọc ra ý nghĩa chính trị trong các cảnh này, một gợi ý về việc al-Mughira đòi quyền kế vị ngai vàng; ông bị giết năm 976. Chiếc pyxis cho thấy nghệ thuật tạo hình nhân vật của một triều đình Hồi giáo, làm ra cho giới tinh hoa dùng riêng.</p>
      <p>Hình: chiếc pyxis xoay, ${red('medallions')} của nó, và ${blue('inscription')} quanh nắp khi nắp được nâng lên.</p>`,
    cam: { target: [ST.pyxis, 1.3, 0], az: 0, el: 16, dist: 10 }, lit: 'pyxis.medallions', look: {}, scene: 'pyxis',
    fig: "Bốn huy chương nhiều múi",
  },
  {
    kicker: '3.3', title: "Tấm thảm Bayeux", sub: "cuộc chinh phục của người Norman, được thêu lại", work: 59,
    body: `
      ${plate(59)}
      <p class="lede">Hoàn toàn không phải tấm thảm treo: đó là một tác phẩm <b>thêu</b>, len màu thêu trên vải lanh, dài khoảng ${M.BAYEUX.m} m mà chỉ cao ${M.BAYEUX.cm} cm. Nó kể câu chuyện về cuộc chinh phục nước Anh của người Norman năm ${M.BAYEUX.year}.</p>
      <p>Câu chuyện chạy dài như một dải truyện tranh, từ chuyến thăm Normandy của Harold và lời thề của ông với William đến Trận Hastings, kèm chú thích bằng tiếng Latin. Ở cảnh <b>Bữa ăn đầu tiên</b>, người Norman yến tiệc sau khi đổ bộ và Giám mục Odo ban phước cho thức ăn; ở cảnh <b>Kị binh tấn công</b>, các hiệp sĩ Norman xông vào bộ binh Anh. Viền trên và viền dưới có thú vật và truyện ngụ ngôn, còn trong trận đánh là những người chết.</p>
      <p>Có lẽ Odo, giám mục xứ Bayeux và là anh cùng mẹ khác cha của William, đã đặt làm, và nó được thực hiện ở Anh, có thể dành cho nhà thờ lớn của ông. Đó là sự tuyên truyền cho phía Norman, một câu chuyện dài liên tục để vừa đi vừa đọc dọc theo nó, và là một tư liệu phong phú về áo giáp, tàu thuyền và đời sống thường ngày.</p>
      <p>Hình: dải thêu chạy qua, ${blue('borders')} của nó và ba ${red('scenes')}.</p>`,
    cam: { target: [ST.bayeux, 1.5, 0], az: 0, el: 6, dist: 24 }, lit: 'bayeux.scenes', look: {}, scene: 'bayeux',
    fig: "Một dải dài, từng cảnh nối tiếp nhau",
  },
  {
    kicker: '3.3', title: "Nhà nguyện Pazzi", sub: "hình học của Brunelleschi bằng màu xám và trắng", work: 67,
    body: `
      ${plate(67)}
      <p class="lede">Một nhà họp của tu viện (chapter house), phòng họp của các tu sĩ, bên cạnh nhà thờ Santa Croce ở Florence, do gia tộc Pazzi chi tiền và Filippo Brunelleschi thiết kế.</p>
      <p>Gian sảnh là một hình chữ nhật: phần giữa vuông được che bằng một mái vòm có gân trên các <b>pendentive</b>, hai bên có một cánh ngắn mái vòm hình trụ và một không gian nhỏ có vòm cho bàn thờ. Đá <b>pietra serena</b> màu xám đánh dấu các cột áp tường, các vòm cuốn và các đường gờ trên nền thạch cao trắng, nên hình học hiện ra như một bản vẽ. Các huy chương tròn bằng đất nung tráng men từ xưởng của Luca della Robbia thể hiện các Tông đồ, và bốn huy chương khác trên các pendentive (tác giả còn tranh cãi) thể hiện các Thánh sử.</p>
      <p>Tỉ lệ, đối xứng và chi tiết cổ điển khiến công trình này trở thành một tuyên ngôn của kiến trúc Phục Hưng sơ kì. Âm mưu của nhà Pazzi chống lại nhà Medici năm 1478 đã làm gia tộc sụp đổ.</p>
      <p>Hình: gian sảnh được cắt mở, ${red('dome')} nhấc lên khỏi các pendentive, đá pietra serena sẫm màu, ${blue('roundels')}.</p>`,
    cam: { target: [ST.pazzi, 2.4, 0], az: 16, el: 34, dist: 30 }, lit: 'pazzi.dome', look: {}, scene: 'pazzi',
    fig: "Một mái vòm trên nền vuông",
  },
  {
    kicker: '3.3', title: "Trường học Athens", sub: "triết học trong phối cảnh một điểm tụ", work: 76,
    body: `
      ${plate(76)}
      <p class="lede">Một bức <b>bích họa</b> của Raphael trong Stanza della Segnatura, một căn phòng trong các phòng ở của giáo hoàng, được vẽ cho Julius II, 1509–1511. Đối diện với nó, bức <b>Disputa</b> thể hiện thần học; còn ở đây là triết học.</p>
      <p>Dưới những vòm trần ô hộp giống các bản vẽ của Bramante cho nhà thờ Saint Peter mới, các triết gia thời cổ đại tụ họp. Ở chính giữa, <b>Plato</b> chỉ lên cao, về thế giới ý niệm; <b>Aristotle</b> đặt bàn tay úp phẳng trên mặt đất, hướng về thế giới quan sát được. <b>Điểm tụ</b> của <b>phối cảnh một điểm tụ</b> nằm giữa hai người. Raphael gán cho một số nhân vật gương mặt của những người cùng thời: người ta thường nói Plato là Leonardo, Heraclitus là Michelangelo, và Raphael đưa cả mình vào ở bên phải.</p>
      <p>Sự cân bằng, sáng rõ và sự hài hòa giữa học vấn ngoại giáo với đức tin Kitô giáo: lí tưởng của thời Cao Phục Hưng.</p>
      <p>Hình: ${red('orthogonals')} được kéo vào điểm tụ, và ${blue("hai cử chỉ")}.</p>`,
    cam: cp('athens', 5.4, 3.6), lit: 'athens.vp', look: {}, scene: 'athens',
    fig: "Mọi đường đều hướng về trung tâm",
  },
  {
    kicker: '3.3', title: "Thần Vệ nữ xứ Urbino", sub: "bức khỏa thân nằm của Titian", work: 80,
    body: `
      ${plate(80)}
      <p class="lede">Được Titian vẽ bằng sơn dầu trên vải bố ở Venice, khoảng năm 1538, cho Guidobaldo della Rovere, sau này là Công tước xứ Urbino.</p>
      <p>Một người phụ nữ khỏa thân nằm trên ga trải giường trắng, nhìn thẳng vào người xem, tay cầm những bông hồng. Một chú chó nhỏ ngủ dưới chân nàng; phía sau, một tấm màn tối chia bức tranh với căn phòng nơi các cô hầu đang lục tìm trong một <b>cassone</b>, tức rương cưới. Tư thế này theo bức <i>Sleeping Venus</i> của Giorgione, nhưng nàng Venus của Titian thì tỉnh táo và ý thức.</p>
      <p>Titian dựng cơ thể bằng các lớp màu và lớp sơn bóng, đó là <b>colorito</b> của Venice đối lại với <b>disegno</b> của Florence. Dù được đọc như một lời ca ngợi hôn nhân (chiếc rương, chú chó trung thành) hay như một bức tranh gợi tình cho phòng riêng, nó đã đặt ra khuôn mẫu cho tranh khỏa thân nằm cho đến <i>Olympia</i> của Manet.</p>
      <p>Hình: ${red('diagonal')} dài của cơ thể nàng và ánh nhìn hướng ra phía chúng ta; ${blue('blue')} các cô hầu bên chiếc rương.</p>`,
    cam: cp('urbino', 5, 3.6, { az: 14 }), lit: 'urbino.pose', look: {}, scene: 'urbino',
    fig: "Một đường chéo, một ánh nhìn trực diện",
  },
  {
    kicker: '3.3', title: "Sự kêu gọi Thánh Matthew", sub: "ánh sáng của Caravaggio", work: 85,
    body: `
      ${plate(85)}
      <p class="lede">Một trong ba bức tranh về Thánh Matthew của Caravaggio cho Nhà nguyện Contarelli ở San Luigi dei Francesi, Rome.</p>
      <p>Người thu thuế Matthew ngồi đếm tiền cùng những người bạn ăn mặc theo thời hiện đại. Chúa Kitô, nửa khuất sau Peter ở bên phải, đưa tay chỉ; Matthew chỉ vào mình, hoặc vào chàng trai bên cạnh, điều này còn tranh cãi. Một chùm sáng sắc nét rọi từ phía trên bên phải, đúng hướng của ô cửa sổ thật trong nhà nguyện, xuyên qua căn phòng tối. Bàn tay Chúa Kitô gợi nhớ bàn tay Adam trên trần Nhà nguyện Sistine, nhưng đảo ngược.</p>
      <p>Đây là <b>tenebrism</b>: tương phản mạnh giữa sáng và tối, nhân vật dựng theo người thật, một sự kiện thiêng liêng diễn ra trong một quán rượu bình thường. Nó phù hợp với lời kêu gọi của phong trào Phản Cải cách về những hình ảnh mà người dân thường có thể cảm nhận.</p>
      <p>Hình: ${red("chùm sáng")} cắt ngang bức tường tối, với ${blue("bàn tay chỉ của Chúa Kitô")} bên dưới.</p>`,
    cam: cp('matthew', 4.4, 4.2), lit: 'matthew.light', look: {}, scene: 'matthew',
    fig: "Một chùm sáng xuyên qua bóng tối",
  },
  {
    kicker: '3.3', title: "Tự họa với Saskia", sub: "bản khắc axit của Rembrandt", work: 87,
    body: `
      ${plate(87)}
      <p class="lede">Rembrandt van Rijn kết hôn với Saskia van Uylenburgh năm 1634. Hai năm sau, ông tự vẽ mình đang phác họa bên bàn, đội mũ nồi cắm lông vũ, với Saskia ở phía sau.</p>
      <p>Trong <b>khắc axit</b> (etching), một tấm đồng được phủ một lớp chống axit; nghệ sĩ vẽ xuyên qua lớp đó bằng một mũi kim, thoải mái như dùng bút; rồi tấm đồng được cho vào axit, axit chỉ ăn thành đường ở nơi mũi kim làm lộ đồng. Tấm đồng được bôi mực, lau sạch rồi in lên giấy ẩm, và hình ảnh hiện ra bị đảo ngược. Khắc axit cho Rembrandt những nét nhanh, phác thảo và những mảng tối đậm đà.</p>
      <p>Tranh in đến với thị trường các nhà sưu tập ở Cộng hòa Hà Lan, và chân dung tự họa rất được ưa chuộng. Rembrandt thể hiện mình là một nghệ sĩ đang làm việc và là một người chồng: một hình ảnh thân mật, không nghi thức.</p>
      <p>Hình: mũi kim vẽ ${red('lines')} xuyên qua lớp phủ, ${blue("bể axit")}, và bản in, đảo ngược.</p>`,
    cam: { target: [ST.rembrandt, 0.5, 0.2], az: 0, el: 46, dist: 20 }, lit: 'rembrandt.lines', look: {}, scene: 'rembrandt',
    fig: "Mũi kim, axit, bản in",
  },
  {
    kicker: '3.3', title: "Bình phong Cuộc vây hãm Belgrade và cảnh săn bắn", sub: "một tấm biombo của Mexico", work: 94,
    body: `
      ${plate(94)}
      <p class="lede">Một tấm bình phong gấp được làm ở Mexico City khoảng năm 1700 bởi nhóm nghệ nhân quanh gia đình González, những chuyên gia người Mexico về tranh khảm vỏ sò.</p>
      <p>Hình thức là của châu Á: <b>biombo</b>, từ chữ <i>byōbu</i> trong tiếng Nhật, đến Tân Tây Ban Nha qua thương mại thuyền buồm Manila và các phái đoàn Nhật Bản. Kĩ thuật <b>enconchado</b> gắn những mảnh xà cừ vào bề mặt tranh, nên bức tranh lấp lánh. Mặt trước thể hiện <b>Cuộc vây hãm Belgrade</b> năm 1688, một chiến thắng của nhà Habsburg trước người Ottoman; mặt sau thể hiện một <b>cuộc săn</b> yên bình của tầng lớp tinh hoa thuộc địa.</p>
      <p>Có lẽ nó được làm cho một phó vương: một cuộc chiến châu Âu, một đồ vật châu Á và một kĩ thuật Mexico trong một tác phẩm. Chiến tranh được thể hiện ở một mặt để trưng bày công khai, thú tiêu khiển ở mặt kia dành cho các phòng riêng phía sau.</p>
      <p>Hình: tấm bình phong gấp lại và xoay, ${red('battle')} ở mặt trước, ${blue('hunt')} ở mặt sau.</p>`,
    cam: { target: [ST.biombo, 1.8, 0], az: 16, el: 12, dist: 18 }, lit: 'biombo.screen', look: {}, scene: 'biombo',
    fig: "Chiến trận ở mặt trước, cuộc săn ở mặt sau",
  },

  // ---------------- 3.4 Purpose and audience ----------------
  {
    kicker: '3.4', title: "Đức Trinh Nữ (Theotokos) và Chúa Hài Đồng giữa các Thánh Theodore và George", sub: "một bức icon từ núi Sinai", work: 54,
    body: `
      ${plate(54)}
      <p class="lede">Một bức <b>icon</b>, hình ảnh thánh để tôn kính, vẽ bằng <b>encaustic</b> (bột màu trộn sáp nóng) trên gỗ và được lưu giữ tại Tu viện Saint Catherine trên núi Sinai.</p>
      <p>Đức Mẹ Maria, <b>Theotokos</b> (Mẹ Thiên Chúa), ngồi trên ngai cùng Hài Nhi Giêsu, giữa hai vị thánh quân nhân là Theodore và George. Phía sau Mẹ, hai thiên thần ngước nhìn bàn tay của Thiên Chúa; các vị thánh nhìn thẳng ra phía chúng ta; Đức Mẹ nhìn sang một bên. Các nhân vật đứng trong một không gian nông, theo một thứ bậc tả thực sơ lược: thiên thần siêu thoát nhất, các vị thánh vững chãi nhất.</p>
      <p>Người ta tin rằng icon làm cho điều thiêng liêng hiện diện; các tín hữu cầu nguyện trước chúng. Trong <b>Cuộc tranh cãi về phá hủy thánh tượng</b> vào thế kỉ tám và chín, các hoàng đế Byzantine đã cho phá hủy những hình ảnh như vậy. Bức này còn sống sót vì Sinai nằm ngoài tầm kiểm soát của đế quốc.</p>
      <p>Hình: ${red("ánh nhìn của các thiên thần")} hướng lên bàn tay Thiên Chúa, ánh nhìn của các thánh hướng ra ngoài, và ${blue('Mary’s')} sang một bên.</p>`,
    cam: cp('theotokos', 2.8, 3.9, { az: 16 }), lit: 'theotokos.gazes', look: {}, scene: 'theotokos',
    fig: "Ba hướng nhìn",
  },
  {
    kicker: '3.4', title: "Nhà thờ Sainte-Foy", sub: "một nhà thờ hành hương và thánh tích của nó", work: 58,
    body: `
      ${plate(58)}
      <p class="lede">Conques, ở miền nam nước Pháp, nằm trên một tuyến đường hành hương tới Santiago de Compostela. Của cải của nó là một thánh tích: hài cốt của Sainte Foy (Thánh Faith), một cô gái tử đạo vào cuối thời La Mã, bị một tu sĩ của Conques đánh cắp từ một nhà thờ ở Agen vào thế kỉ chín.</p>
      <p>Nhà thờ <b>Romanesque</b> này có <b>mặt bằng hành hương</b>: một gian giữa mái vòm hình trụ với các gian bên và hành lang tầng trên, một gian ngang, và một <b>hành lang vòng</b> quanh cung thánh với các <b>nhà nguyện tỏa tròn</b>, để đám đông có thể đi vòng quanh thánh tích mà không làm phiền các buổi lễ của tu sĩ. Phía trên cửa tây, <b>tympanum</b> về <b>Phán xét cuối cùng</b> cảnh báo những người hành hương khi họ bước vào: Chúa Kitô ở giữa, những người được cứu ở bên phải Ngài, những kẻ bị đày ở bên trái.</p>
      <p><b>Hòm thánh tích</b> của Sainte Foy là một hình tượng ngồi bằng vàng và bạc bọc quanh lõi gỗ, đính đá quý và đá khắc nổi do những người hành hương dâng tặng; cái đầu có thể được dùng lại từ một bức tượng cuối thời La Mã. Người ta tin nó làm nên các phép lạ.</p>
      <p>Hình: mặt bằng, ${red("lối đi của những người hành hương")} đi lên theo một gian bên, vòng quanh hành lang rồi quay lại, và ${blue('reliquary')} ở trung tâm.</p>`,
    cam: { target: [ST.conques, 0.4, 0.5], az: 0, el: 58, dist: 25 }, lit: 'conques.path', look: {}, scene: 'conques',
    fig: "Vòng quanh hành lang",
  },
  {
    kicker: '3.4', title: "Bibles moralisées", sub: "một cuốn Kinh Thánh của hoàng gia, kèm những bài học của nó", work: 61,
    body: `
      ${plate(61)}
      <p class="lede">Các bản Kinh Thánh minh họa đạo lý được làm ở Paris cho hoàng gia Pháp. Mỗi trang ghép một cảnh trong Kinh Thánh với một cảnh thứ hai nêu ý nghĩa đạo đức hay thần học của nó, trong những <b>khung tròn</b> xếp chồng bên cạnh các đoạn văn ngắn, trên nền vàng.</p>
      <p>CED giới thiệu hai trang từ hai bản thảo riêng biệt. Trên <b>trang đề tặng</b>, Blanche xứ Castile, nữ hoàng và nhiếp chính, ngồi trên ngai bên cạnh cậu con trai nhỏ là vua Louis IX; bên dưới, một giáo sĩ đang chỉ dẫn một người chép sách hoặc họa sĩ vẽ tranh minh họa làm việc trên một trang được bố trí thành các khung tròn. Trang còn lại cho thấy <b>các cảnh trong Khải huyền</b>. Các khung tròn trông giống như cửa kính màu của các nhà thờ Gothic.</p>
      <p>Một cuốn sách đắt giá, uyên bác, được làm để dạy một vị vua trẻ đạo làm vua theo Kitô giáo, dưới sự bảo trợ của một người phụ nữ quyền lực.</p>
      <p>Hình vẽ: trang đề tặng bên cạnh một trang có tám khung tròn, từng cặp một, mỗi ${red("cảnh Kinh Thánh")} được ghép với ${blue('moral')} của nó.</p>`,
    cam: cp('bible', 7, 4.2), lit: 'bible.bible', look: {}, scene: 'bible',
    fig: "Mỗi cảnh kèm bài học của nó",
  },
  {
    kicker: '3.4', title: "Tượng Pietà Röttgen", sub: "một hình ảnh làm ra để được cảm nhận", work: 62,
    body: `
      ${plate(62)}
      <p class="lede">Một bức <b>Pietà</b> (Đức Mẹ khóc thương Chúa Kitô đã chết nằm trên lòng) được chạm bằng gỗ và sơn màu, cao khoảng ${M.ROTTGEN.cm} cm, làm ở Đức vào đầu thế kỉ mười bốn.</p>
      <p>Chúa Kitô nhỏ bé, cứng đờ và gầy guộc, thấy rõ các xương sườn, những vết thương sưng lên thành từng cụm máu; gương mặt Đức Mẹ méo mó vì đau đớn. Cảnh này không có trong các sách Phúc Âm: nó được tưởng tượng ra để phục vụ lòng sùng kính.</p>
      <p>Một <b>Andachtsbild</b> (hình ảnh sùng kính) như thế phục vụ việc cầu nguyện riêng tư, thường ở các nữ tu viện, nơi nó mời gọi người xem chia sẻ nỗi đau của Đức Mẹ. Sự biến dạng biểu cảm của nó là cố ý: mục đích là cảm xúc chứ không phải vẻ đẹp, trong thời đại của những nhà thần bí tìm cách cảm nhận nỗi đau của Chúa Kitô.</p>
      <p>Hình: Đức Mẹ ngồi, ${red("thi hài Chúa Kitô")} nằm ngang trên lòng, đặt trên một bàn xoay.</p>`,
    cam: { target: [ST.rottgen, 1.3, 0], az: 0, el: 10, dist: 11 }, lit: 'rottgen.christ', look: {}, scene: 'rottgen',
    fig: "Nỗi đau, chạm khắc trong gỗ",
  },
  {
    kicker: '3.4', title: "Bữa Tiệc Ly", sub: "bức tường nhà ăn của Leonardo", work: 73,
    body: `
      ${plate(73)}
      <p class="lede">Được vẽ cho nhà ăn tập thể (refectory) của tu viện Santa Maria delle Grazie ở Milan, dưới sự bảo trợ của Công tước Ludovico Sforza. Các tu sĩ dùng bữa bên dưới bức tranh.</p>
      <p>Leonardo thể hiện khoảnh khắc Chúa Kitô nói rằng một trong các tông đồ sẽ phản bội Ngài. Các tông đồ giật mình thành ${M.SUPPER.groups} nhóm, mỗi nhóm ${M.SUPPER.per} người; Judas, trong bóng tối, nắm chặt túi tiền. Chúa Kitô ngồi bình thản ở giữa, một hình tam giác vững chắc được khung bởi một ô cửa sổ. Mọi đường <b>trực giao</b> của căn phòng đều gặp nhau ở đầu Ngài: <b>điểm tụ</b>.</p>
      <p>Leonardo vẽ bằng tempera và sơn dầu trên lớp thạch cao khô thay vì bích họa thực sự, để có thể làm chậm rãi; sơn nhanh chóng bắt đầu bong tróc. Một cuộc trùng tu năm ${M.SUPPER.restored} đã gỡ bỏ nhiều thế kỉ sơn chồng lên. Kích thước khoảng ${M.SUPPER.h} × ${M.SUPPER.w} cm.</p>
      <p>Hình: ${red('orthogonals')} gặp nhau ở đầu Chúa Kitô, và ${blue("bốn nhóm")} giật mình lùi lại.</p>`,
    cam: cp('supper', 6, 3.1, { target: [ST.supper, 1.9, 0] }), lit: 'supper.vp', look: {}, scene: 'supper',
    fig: "Mọi đường đều hướng về Chúa Kitô",
  },
  {
    kicker: '3.4', title: "Bàn thờ Isenheim", sub: "một bàn thờ dành cho người bệnh", work: 77,
    body: `
      ${plate(77)}
      <p class="lede">Được Matthias Grünewald vẽ cho bệnh viện của các tu sĩ dòng Antonite ở Isenheim, những người chăm sóc nạn nhân của Lửa Thánh Anthony, một căn bệnh (ngộ độc cựa lúa mạch) gây đau rát, hoại tử và lở loét.</p>
      <p>Bàn thờ có các cánh mở ra theo từng giai đoạn. Khi <b>đóng</b>, nó thể hiện cảnh <b>Chúa chịu đóng đinh</b>: thân thể Chúa Kitô vặn vẹo và đầy lở loét, giống như các bệnh nhân, cùng Đức Mẹ, Thánh John, Mary Magdalene và John Tẩy Giả. <b>Lần mở thứ nhất</b> cho thấy cảnh Truyền Tin, một buổi hòa nhạc của các thiên thần và cảnh Chúa Giáng Sinh, cùng cảnh Phục Sinh. <b>Lần mở thứ hai</b> lộ ra một khám thờ chạm khắc của Thánh Anthony cùng các Thánh Augustine và Jerome.</p>
      <p>Các bệnh nhân thấy một Chúa Kitô cũng chịu đau đớn như họ, và lời hứa về sự chữa lành và phục sinh: một hình ảnh được may đo cho người xem của nó.</p>
      <p>Hình: cảnh Chúa chịu đóng đinh ${red('closed')} mở ra ${blue("lần mở thứ nhất")}, rồi mở ra khám thờ chạm khắc.</p>`,
    cam: { target: [ST.isenheim, 2.4, 0], az: 0, el: 10, dist: 25 }, lit: 'isenheim.closed', look: {}, scene: 'isenheim',
    fig: "Các cánh mở ra theo từng giai đoạn",
  },
  {
    kicker: '3.4', title: "Henri IV nhận chân dung của Marie de’ Medici", sub: "Rubens, vẽ nên lời biện hộ cho một hoàng hậu", work: 86,
    body: `
      ${plate(86)}
      <p class="lede">Từ một loạt tranh về cuộc đời bà mà Marie de’ Medici, hoàng thái hậu nước Pháp, đặt Peter Paul Rubens vẽ cho Cung điện Luxembourg của bà ở Paris.</p>
      <p>Vua Henri IV, mặc giáp trụ, ngắm chân dung của bà, do Cupid và Hymen, thần hôn nhân, nâng lên; nước Pháp đứng bên cạnh ông, và ở trên, Jupiter và Juno dõi xem. Một cuộc hôn nhân chính trị trở thành tình yêu sét đánh, được các thần ban phước.</p>
      <p>Marie góa chồng khi Henri bị ám sát năm 1610, cai trị với tư cách nhiếp chính, và bất hòa với con trai là Louis XIII. Loạt tranh này là <b>tuyên truyền</b>: ẩn dụ và thần thoại biện hộ cho tính chính đáng của bà. Nét cọ đầy năng lượng, màu sắc phong phú và các đường chéo xoáy cuộn của Rubens là phong cách Baroque ở quy mô đầy đủ.</p>
      <p>Hình: ${red('gaze')} của Henri được giữ bởi bức chân dung, và ${blue('gods')} ở phía trên.</p>`,
    cam: cp('rubens', 3, 4.4), lit: 'rubens.portrait', look: {}, scene: 'rubens',
    fig: "Một vị vua, một bức chân dung, các thần",
  },
  {
    kicker: '3.4', title: "Cung điện Versailles", sub: "triều đình của Vua Mặt Trời", work: 93,
    body: `
      ${plate(93)}
      <p class="lede">Louis XIV biến nhà nghỉ săn của cha mình thành một trong những cung điện lớn nhất châu Âu và chuyển triều đình đến đó năm ${M.MIRRORS.court}. Louis Le Vau rồi Jules Hardouin-Mansart là các kiến trúc sư, Charles Le Brun thiết kế nội thất và André Le Nôtre thiết kế các khu vườn.</p>
      <p>Mọi thứ nằm trên một trục: từ thị trấn, qua các sân đến phòng ngủ của nhà vua ở trung tâm, rồi ra khắp các khu vườn đến Đại Kênh hình chữ thập và mặt trời lặn. <b>Phòng Gương</b> (${M.MIRRORS.built}), dài khoảng ${M.MIRRORS.m} m, đặt ${M.MIRRORS.arches} cửa sổ đối diện với ${M.MIRRORS.arches} vòm cuốn gắn ${M.MIRRORS.mirrors} tấm gương, vào thời mà gương là món xa xỉ đắt tiền; trần do Le Brun vẽ ca ngợi triều đại của nhà vua. Các khu vườn áp đặt hình học lên thiên nhiên.</p>
      <p>Versailles là <b>chế độ chuyên chế</b> được làm cho hữu hình: giới quý tộc được giữ ở triều đình dưới con mắt nhà vua, Apollo và mặt trời là huy hiệu của ông. Nó được sao chép khắp châu Âu.</p>
      <p>Hình: cung điện trên ${red('axis')} của nó, mặt trời di chuyển dọc theo đó từ thị trấn đến ${blue("Đại Vận Hà")}.</p>`,
    cam: { target: [ST.versailles - 6, 0.5, 0], az: 0, el: 52, dist: 76 }, lit: 'versailles.axis', look: {}, scene: 'versailles',
    fig: "Mọi thứ trên một trục",
  },
  {
    kicker: '3.4', title: "Đức Mẹ Guadalupe", sub: "một hình ảnh Đức Mẹ của Mexico", work: 95,
    body: `
      ${plate(95)}
      <p class="lede">Một bản sao, bằng sơn dầu và xà cừ khảm (<b>enconchado</b>), của Đức Mẹ Guadalupe, hình ảnh được tôn kính trong thánh đường của Đức Mẹ ở Tepeyac, ngoại ô Mexico City.</p>
      <p>Theo truyền thống, năm 1531 Đức Mẹ hiện ra với một người bản địa cải đạo là Juan Diego trên đồi Tepeyac và xin xây một nhà thờ; khi giám mục đòi bằng chứng, những đóa hồng rơi ra từ áo choàng của Juan Diego, trên đó có hình Đức Mẹ. Ở đây Mẹ đứng trong một <b>mandorla</b> gồm các tia sáng, trên vầng trăng lưỡi liềm do một thiên thần nâng, với các lần hiện ra ở bốn góc.</p>
      <p>Tepeyac đã là một thánh địa trước cuộc chinh phục, và hình ảnh này kết hợp lòng sùng kính của người bản địa và người Tây Ban Nha. Đến thế kỉ mười bảy, Guadalupe là biểu tượng của căn tính người sinh ra ở Mexico (criollo); Mẹ trở thành thánh bảo trợ của Mexico.</p>
      <p>Hình: ${red('mandorla')} và các tia sáng của nó, và ${blue('apparitions')} sáng lên ở các góc.</p>`,
    cam: cp('guadalupe', 3, 4.2), lit: 'guadalupe.mandorla', look: {}, scene: 'guadalupe',
    fig: "Một mandorla và bốn cảnh",
  },
  {
    kicker: '3.4', title: "Người Tây Ban Nha và người bản địa sinh ra một người lai mestizo", sub: "một bức tranh casta", work: 97,
    body: `
      ${plate(97)}
      <p class="lede">Từ một loạt <b>tranh casta</b> sớm, được cho là của Juan Rodríguez Juárez ở Mexico City. Mỗi bức vẽ một gia đình: một người cha và người mẹ có nguồn gốc khác nhau cùng đứa con, với một dòng chữ ghi tên loại của đứa trẻ.</p>
      <p>Ở đây, một người cha Tây Ban Nha mặc trang phục châu Âu và một người mẹ bản địa mặc áo huipil thêu nhìn đứa con của họ, một đứa trẻ <b>mestizo</b>, được một người hầu trẻ bế. Gia đình được lí tưởng hóa: ăn mặc chỉnh tề, điềm tĩnh, âu yếm.</p>
      <p>Tranh casta phản ánh <b>sistema de castas</b>, một quan niệm thuộc địa về việc xếp hạng con người theo dòng dõi, và thường được làm cho người xem Tây Ban Nha và châu Âu tò mò về Tân Tây Ban Nha. Chúng trình bày sự pha trộn như có trật tự và, thường là, dòng dõi Tây Ban Nha ở trên cùng: một cách nhìn đã góp phần hình thành các quan niệm hiện đại về chủng tộc.</p>
      <p>Hình: ${red("hình tam giác của gia đình")}, và ${blue('label')} ghi tên sự pha trộn.</p>`,
    cam: cp('casta', 3.4, 2.8), lit: 'casta.family', look: {}, scene: 'casta',
    fig: "Một gia đình, và nhãn của nó",
  },
  {
    kicker: '3.4', title: "Cuộc trò chuyện riêng (Tête à Tête), từ Marriage à la Mode", sub: "tranh châm biếm của Hogarth trong sáu cảnh", work: 98,
    body: `
      ${plate(98)}
      <p class="lede">Bức thứ hai trong ${M.HOGARTH.series} bức tranh của William Hogarth kể câu chuyện về một cuộc hôn nhân sắp đặt giữa con trai của một bá tước nghèo mà kiêu hãnh và con gái của một thương gia giàu có: tước vị của chàng đổi lấy tiền của nàng.</p>
      <p>Sáng hôm sau một đêm chơi bài, chàng chồng trẻ lả người trên ghế, một chiếc mũ nữ trong túi áo bị chú chó đánh hơi; vợ chàng vươn vai, nhìn đi chỗ khác. Một người quản gia rời đi với một xấp hóa đơn chưa thanh toán, tay giơ lên tuyệt vọng. Một chiếc ghế đổ, một thanh gươm gãy và sự bừa bộn của căn phòng nói nốt phần còn lại.</p>
      <p>Hogarth cho khắc loạt tranh và bán các bản in từ ${M.HOGARTH.prints}, đến được với đông đảo công chúng trung lưu. Đó là châm biếm đạo đức, một câu chuyện hiện đại kể bằng tranh để đọc từng chi tiết một.</p>
      <p>Hình: loạt tranh từng cảnh một, rồi cảnh thứ hai được đưa lên phía trước, ${red('gazes')} của đôi vợ chồng quay đi khỏi nhau và ${blue('steward')}.</p>`,
    cam: { target: [ST.hogarth, 2.2, 0], az: 0, el: 10, dist: 26 }, lit: 'hogarth.tete', look: {}, scene: 'hogarth',
    fig: "Sáu cảnh, cảnh thứ hai",
  },

  // ---------------- 3.5 Theories and interpretations ----------------
  {
    kicker: '3.5', title: "Chân dung Arnolfini", sub: "một bức tranh luôn thay đổi ý nghĩa", work: 68,
    body: `
      ${plate(68)}
      <p class="lede">Một thương nhân người Ý sống ở Bruges, Giovanni Arnolfini, và vợ ông, trong một căn phòng được Jan van Eyck vẽ bằng <b>sơn dầu</b>; phía trên tấm gương ông viết “Johannes de eyck fuit hic 1434” (“Jan van Eyck đã ở đây 1434”).</p>
      <p>Mọi bề mặt đều tỉ mỉ: lông thú, đồng thau, những quả cam trên bệ cửa sổ (một mặt hàng nhập đắt tiền), một chú chó nhỏ. Một tấm gương lồi phản chiếu cặp vợ chồng từ phía sau và hai người ở ô cửa, một trong hai có lẽ là họa sĩ. Phối cảnh được dựng bằng mắt: các đường gặp nhau ở nhiều điểm, không phải một.</p>
      <p>Các cách diễn giải đã thay đổi. Năm 1934, Erwin Panofsky đọc nó như bản ghi một cuộc hôn nhân, với van Eyck là nhân chứng và các đồ vật là biểu tượng ngụy trang (ngọn nến duy nhất, con chó tượng trưng cho lòng chung thủy). Các học giả sau lập luận rằng nó cho thấy một lễ đính hôn, hoặc sự phô bày của cải và địa vị; có người đề xuất đó là một tác phẩm tưởng niệm, vì một người vợ trước của Arnolfini đã mất. Các bằng chứng (tài liệu về những người được vẽ, kĩ thuật của bức tranh) liên tục làm câu hỏi được mở lại.</p>
      <p>Hình: ${red('orthogonals')} gặp nhau ở nhiều điểm, và ${blue('mirror')} cho thấy hai nhân chứng ở nơi người xem đứng.</p>`,
    cam: { target: [ST.arnolfini, 1.8, 0.4], az: 30, el: 12, dist: 20 }, lit: 'arnolfini.perspective', look: {}, scene: 'arnolfini',
    fig: "Một tấm gương, hai nhân chứng",
  },
  {
    kicker: '3.5', title: "Trang đầu của Codex Mendoza", sub: "Việc lập Tenochtitlan, dành cho một vị vua Tây Ban Nha", work: 81,
    body: `
      ${plate(81)}
      <p class="lede">Codex Mendoza được làm ở Mexico City khoảng 1541–1542, dưới thời phó vương Antonio de Mendoza, để giải thích đế quốc Mexica (Aztec) cho vua Tây Ban Nha. Các họa sĩ bản địa vẽ hình; một phần chú giải bằng tiếng Tây Ban Nha được thêm vào.</p>
      <p>Trang đầu cho thấy việc lập <b>Tenochtitlan</b> năm ${M.MENDOZA.founded}: một con đại bàng đậu trên cây xương rồng nopal mọc từ một tảng đá, dấu hiệu mà thần Huitzilopochtli đã hứa. Các đường nước chia thành phố làm bốn phần; ${M.MENDOZA.founders} người sáng lập, do Tenoch dẫn đầu, ngồi giữa đám lau sậy. Phía dưới là những cuộc chinh phục đầu tiên. Một viền gồm ${M.MENDOZA.years} kí hiệu năm đếm thời gian cai trị của Tenoch.</p>
      <p>Đó là một văn kiện thuộc địa, làm dưới ách cai trị Tây Ban Nha cho một độc giả Tây Ban Nha, bằng ngôn ngữ hình ảnh bản địa. Con tàu chở nó bị các tàu cướp biển Pháp bắt, và nó cuối cùng đến Anh, trong Thư viện Bodleian của Oxford. Các học giả đọc nó vừa như một bản ghi lịch sử Mexica vừa như một tác phẩm bị định hình bởi cuộc chinh phục đã đặt làm nó. Con đại bàng trên cây xương rồng hiện nằm trên quốc kì Mexico.</p>
      <p>Hình: con đại bàng trên cây xương rồng, ${blue('canals')}, và ${red("kí hiệu năm")} được đếm quanh viền.</p>`,
    cam: cp('mendoza', 3, 4.2), lit: 'mendoza.years', look: {}, scene: 'mendoza',
    fig: "Một con đại bàng, một cây xương rồng, những năm tháng",
  },
];

// a whole work's plate: its caption and its date and medium
const W = n => work(n);
const wp = n => ({ text: `${W(n).title}. ${[W(n).artist, W(n).place, W(n).culture].filter(Boolean).join('. ')}. ${W(n).date}. ${W(n).medium}.`, facts: () => [['date', W(n).date], ['medium', W(n).medium]] });
const sceneWork = Object.fromEntries(PAGES.filter(p => p.work).map(p => [p.scene, p.work]));
// a part's plate: one sentence, and the work's date as its fact
const P = (key, text, facts) => [key, { text, facts: facts || (() => [['date', W(sceneWork[key.split('.')[0]]).date]]) }];

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, wp(+n)])),
  ...Object.fromEntries([
    P('catacomb.galleries', "Các hành lang được đào trong đá núi lửa tufa mềm, bên ngoài tường thành Rome; người chết nằm trong các hốc loculi, những hốc như giá kệ được bịt bằng gạch hoặc đá cẩm thạch."),
    P('catacomb.cubiculum', "Một phòng cubiculum: phòng chôn cất nhỏ của gia đình, tường vẽ fresco (hình orant, Người Chăn Chiên Lành)."),
    P('chartres.nave', `Gian giữa: arcade, triforium và clerestory dưới một vòm sườn nhọn cao khoảng ${M.CHARTRES.vault} m.`, () => [['vault', `khoảng ${M.CHARTRES.vault} m`], ['rebuilt', `${M.CHARTRES.fire}–${M.CHARTRES.done}`]]),
    P('chartres.aisles', "Các gian bên: những không gian có vòm thấp hơn, tường ngoài được mở thành kính màu."),
    P('chartres.buttress', "Trụ chống bay: những nửa vòm bên ngoài tường truyền lực xô ra ngoài của vòm xuống các trụ nặng, nên tường có thể mỏng và đầy kính."),
    P('arena.chapel', `Nhà nguyện Arena: một hộp gạch giản dị xây cho Enrico Scrovegni, thánh hiến năm ${M.ARENA.consecrated}.`),
    P('arena.vault', "Vòm thùng, sơn màu xanh thẫm và rải sao vàng: một bầu trời thiên đường phủ lên câu chuyện."),
    P('arena.tiers', `${M.ARENA.tiers} tầng tranh fresco: Joachim và Anna, Đức Mẹ, cuộc đời và Khổ nạn của Chúa Kitô; các Nhân đức và Tật xấu vẽ đơn sắc (grisaille) ở bên dưới.`),
    P('arena.lamentation', "Than khóc: những người đưa tang vây quanh thi thể Chúa Kitô, một sườn đá dốc xuống đầu Ngài, các thiên thần than khóc trên trời."),
    P('haggadah.haggadah', `Một bức minh họa toàn trang gồm ${M.HAGGADAH.cells} cảnh trên lá vàng được đánh bóng và dập hoa văn.`, () => [['miniatures', `${M.HAGGADAH.pages} trang đầy`], ['date', W(64).date]]),
    P('haggadah.order', "Thứ tự đọc: từ phải sang trái, hàng trên rồi hàng dưới, như cách đọc tiếng Hebrew."),
    P('alhambra.court', `Sân Sư tử: ${M.LIONS.columns} cột đá cẩm thạch thanh mảnh đỡ các dãy vòm bằng vữa chạm khắc.`, () => [['columns', `${M.LIONS.columns}`]]),
    P('alhambra.fountain', `Đài phun nước: một chậu nước đặt trên lưng ${M.LIONS.lions} con sư tử đá cẩm thạch ở giữa sân.`, () => [['lions', `${M.LIONS.lions}`]]),
    P('alhambra.channels', `${M.LIONS.channels} rãnh dẫn nước từ đài phun nước ra các sảnh: bốn con sông của Thiên đường.`),
    P('merode.center', "Tấm giữa: cảnh Truyền Tin trong một căn phòng của tầng lớp trung lưu xứ Flanders, những bông huệ trên bàn, một ngọn nến vừa tắt."),
    P('merode.rays', "Các tia sáng từ cửa sổ, và trên đó là một Hài nhi Giêsu bé xíu vác thánh giá."),
    P('merode.wings', "Các cánh: các nhà bảo trợ quỳ ở cửa (trái), Giuse làm bẫy chuột trong xưởng của ông (phải)."),
    ['lippi.lippi', wp(71)],
    P('lippi.window', "Ô cửa sổ: một khung trong khung, mở ra một phong cảnh xa."),
    P('lippi.gaze', "Một thiên thần cười toe nhìn ra khỏi bức tranh về phía người xem, kéo chúng ta vào."),
    ['venus.panel', wp(72)],
    P('venus.venus', "Venus Pudica: tư thế e thẹn của một kiểu tượng cổ đại, thân hình thon dài, hông và vai nghiêng."),
    P('venus.winds', "Zephyr và một ngọn gió nữ thổi Venus dạt vào bờ, hoa hồng rơi quanh họ."),
    P('sistine.chapel', "Nhà nguyện của Giáo hoàng, xây cho Sixtus IV; các bức tường bên do các bậc thầy trước đó vẽ."),
    P('sistine.judgment', `Bức Phán xét Cuối cùng trên bức tường sau bàn thờ, ${M.SISTINE.judgment[0]}–${M.SISTINE.judgment[1]}, cho Paul III.`, () => [['painted', `${M.SISTINE.judgment[0]}–${M.SISTINE.judgment[1]}`]]),
    P('sistine.ceiling', `${M.SISTINE.scenes} cảnh trong sách Sáng thế dọc giữa trần nhà, vẽ ${M.SISTINE.ceiling[0]}–${M.SISTINE.ceiling[1]}, từ cửa về phía bàn thờ.`, s => { const u = M.U(s, 'sistine'), k = Math.min(8, Math.floor(9 * Math.max(0, (u - 0.05) / 0.72))); return [['painting', M.GENESIS9[8 - k]]]; }),
    P('sistine.seers', `${M.SISTINE.prophets} nhà tiên tri và ${M.SISTINE.sibyls} nữ tiên tri dọc theo các mép, trong đó có Nữ tiên tri Delphi.`),
    ['pontormo.pontormo', wp(78)],
    P('pontormo.christ', "Chúa Kitô đã chết, được hai chàng trai đỡ theo đường nghiêng: không có thánh giá, không có ngôi mộ."),
    P('pontormo.void', "Khoảng trống ở giữa: các nhân vật vây quanh một khoảng không nơi mắt mong thấy một chủ thể."),
    P('cranach.print', "Bản in: Luật pháp ở một bên cây, Ân sủng ở bên kia, các câu Kinh Thánh tiếng Đức in letterpress ở dưới."),
    P('cranach.block', "Khuôn gỗ: những nét còn nổi lên thành phù điêu, phần còn lại bị khoét đi; được bôi mực và ép lên, nó in ra nhiều bản."),
    P('gesu.nave', "Một gian giữa rộng không có gian bên: ai cũng thấy bàn thờ và nghe người giảng."),
    P('gesu.walls', `Mặt bằng thập giá Latinh của Vignola, ${M.GESU.plan}: gian giữa, cánh ngang ngắn, hậu cung.`),
    P('gesu.chapels', `Các nhà nguyện bên thay cho gian bên, mỗi bên ${M.GESU.chapels}.`),
    P('gesu.dome', "Mái vòm trên giao điểm hai cánh, chiếu sáng bàn thờ."),
    P('gesu.facade', "Mặt tiền của Della Porta: hai tầng nối với nhau bằng các hình cuộn, một mẫu hình cho các nhà thờ thời Phản Cải cách."),
    P('gesu.ceiling', `Bức Chiến thắng của Danh Giêsu của Gaulli, ${M.GESU.ceiling}: các nhân vật vẽ và đắp vữa tràn qua khung tranh.`),
    ['bruegel.bruegel', wp(83)],
    P('bruegel.hunters', "Những người thợ săn và đàn chó, lê bước về nhà với một con cáo duy nhất, đi xuống theo đường chéo vào thung lũng."),
    P('bruegel.skaters', "Những người trượt băng trên các ao đóng băng: đời sống mùa đông của ngôi làng ở bên dưới."),
    P('sancarlo.plan', "Mặt bằng: hai tam giác đều chung một cạnh đáy tạo ra hình bầu dục."),
    P('sancarlo.dome', "Mái vòm bầu dục, các ô lõm hình thánh giá, bát giác và lục giác thu nhỏ dần về phía lồng đèn."),
    P('sancarlo.facade', "Mặt tiền: lõm, lồi, lõm, chính bức tường đang chuyển động."),
    P('teresa.teresa', "Thánh Teresa ngất lịm trên đám mây, thiên thần mỉm cười cầm mũi tên vàng: đá cẩm thạch trắng."),
    P('teresa.light', "Ánh sáng từ một ô cửa sổ ẩn phía trên, được lặp lại bằng các tia sáng đồng mạ vàng."),
    P('teresa.cornaro', "Gia đình Cornaro trong các lô kiểu nhà hát trên tường bên, đang quan sát."),
    ['meninas.meninas', wp(91)],
    P('meninas.vp', "Các đường trực giao của căn phòng gặp nhau ở ô cửa sáng."),
    P('meninas.mirror', "Tấm gương phản chiếu Vua Philip IV và Hoàng hậu Mariana, những người hẳn đang đứng ở chỗ người xem đứng."),
    ['vermeer.vermeer', wp(92)],
    P('vermeer.judgment', "Bức Phán xét Cuối cùng trên tường phía sau bà: Chúa Kitô cân các linh hồn."),
    P('vermeer.balance', "Chiếc cân: trống rỗng, được giữ thăng bằng, trên trục dọc ở giữa, dưới hình Chúa Kitô phán xét."),
    P('ruysch.fruit', "Trái cây và ngũ cốc trên nền rừng: chín mọng, sắp thối rữa."),
    P('ruysch.insects', "Côn trùng và một con bướm được vẽ với độ chính xác của nhà tự nhiên học; thời gian trôi qua."),
    P('sabina.colonnade', `${M.SABINA.columns} cột Corinth có rãnh, tái sử dụng từ các công trình cũ (spolia).`, () => [['columns', `${M.SABINA.columns}`]]),
    P('sabina.nave', "Tường gian giữa và các cửa sổ clerestory, chiếu sáng gian giữa từ phía trên."),
    P('sabina.aisles', "Các gian bên, thấp hơn gian giữa, bên ngoài là gạch trơn."),
    P('sabina.apse', "Hậu cung ở cuối trục, nơi đặt bàn thờ."),
    P('sabina.roof', "Một mái giàn gỗ phủ trên gian giữa."),
    P('genesis.page', "Một trang giấy da dê màu tím: chữ Hy Lạp bằng mực bạc ở trên, tranh vẽ ở dưới."),
    P('genesis.nymph', "Một nữ thần nước nằm nghiêng nhân cách hóa mạch suối: một quy ước cổ điển trong một cuốn sách Kitô giáo."),
    P('genesis.rebecca', "Tự sự liên tục: Rebecca xuất hiện nhiều lần trong một bức tranh khi bà đi dọc con đường của mình."),
    P('hagia.arches', "Bốn trụ và bốn vòm cuốn lớn: một hình vuông, nền mà mái vòm phải che phủ."),
    P('hagia.pendentives', "Trụ cầu vòm (pendentive): bốn tam giác cong của cùng một mặt cầu, biến hình vuông thành hình tròn để mái vòm đặt lên."),
    P('hagia.dome', `Mái vòm, rộng khoảng ${M.HAGIA.d} m, trên một vòng ${M.HAGIA.windows} cửa sổ; được xây lại sau khi sụp năm ${M.HAGIA.fell}.`, () => [['diameter', `khoảng ${M.HAGIA.d} m`], ['windows', `${M.HAGIA.windows}`]]),
    P('hagia.halfdomes', "Các bán mái vòm ở phía đông và tây, kéo hình vuông có mái vòm thành một gian giữa dài."),
    P('hagia.minarets', `Các tháp minaret được thêm vào sau cuộc chinh phục của người Ottoman năm ${M.HAGIA.mosque}, khi nhà thờ trở thành nhà thờ Hồi giáo.`),
    P('cordoba.arches', "Hai tầng vòm cuốn, vòm móng ngựa ở dưới và vòm tròn ở trên, các phiến đá vòm xen kẽ gạch đỏ và đá trắng."),
    P('cordoba.columns', `Một lưới cột, nhiều cột tái sử dụng từ các công trình La Mã và Visigoth; ngày nay còn ${M.CORDOBA.columns} cột.`, () => [['columns', `${M.CORDOBA.columns}`], ['begun', `${M.CORDOBA.begun}`]]),
    P('cordoba.court', "Sân Cam: một sân có tường bao, trồng cây, dùng để rửa tay chân trước khi cầu nguyện."),
    P('cordoba.mihrab', "Mihrab: hốc trên tường qibla, được thêm dưới thời al-Hakam II cùng các bức tranh khảm Byzantine."),
    P('david.david', `David của Donatello theo thế contrapposto: hông và vai nghiêng ngược nhau. Đồng, ${M.DAVID.cm} cm.`, () => [['height', `${M.DAVID.cm} cm`], ['date', W(69).date]]),
    P('david.goliath', "Đầu bị chặt của Goliath dưới chân David, một cánh trên mũ của hắn chạm vào chân David."),
    P('rucellai.facade', "Mặt tiền: đá nhẵn có khe mạch khắc chìm, các cửa sổ vòm đôi, một đường diềm mái nặng."),
    P('rucellai.orders', "Các cột ốp xếp chồng theo trật tự, Tuscan ở dưới, đầu cột do chính Alberti thiết kế ở giữa, Corinth ở trên cùng, như ở Colosseum."),
    P('rucellai.colosseum', "Các dãy vòm chồng tầng của Colosseum, hình mẫu cổ đại cho mặt tiền của Alberti."),
    P('durer.figures', "Adam và Eva theo thế contrapposto, thân thể dựng trên các tỉ lệ lí tưởng."),
    P('durer.grid', "Đường tỉ lệ: cơ thể được bố trí theo các tỉ số mà Dürer nghiên cứu từ các nguồn cổ đại và Ý."),
    P('durer.humours', "Mèo, thỏ, nai sừng tấm và bò: bốn thể dịch, cân bằng cho đến khi xảy ra sự Sa ngã."),
    P('selim.piers', `${M.SELIM.piers} trụ xếp thành hình bát giác đỡ mái vòm; không gian bên dưới mở ra mọi hướng.`),
    P('selim.dome', `Mái vòm, rộng ${M.SELIM.d} m: lời đáp của Sinan trước Hagia Sophia.`, () => [['diameter', `${M.SELIM.d} m`]]),
    P('selim.platform', "Bục của muezzin bên dưới tâm mái vòm."),
    P('selim.court', "Sân trong: các hành lang cột với những mái vòm nhỏ quanh một đài phun nước để thanh tẩy."),
    P('selim.minarets', `${M.SELIM.minarets} tháp minaret thanh mảnh, cao khoảng ${M.SELIM.mh} m, mỗi tháp có ba ban công.`, () => [['height', `khoảng ${M.SELIM.mh} m`]]),
    P('angel.source', "Các sách hướng dẫn thao diễn in ở châu Âu cung cấp các tư thế."),
    P('angel.angel', "Asiel Timor Dei, “sự kính sợ Thiên Chúa”: một thiên thần mặc như quý tộc Tây Ban Nha."),
    P('angel.arquebus', "Khẩu arquebus, súng hỏa mai ngòi: binh lính của thiên đàng được trang bị như quân của nhà vua."),
    P('vitale.ambulatory', "Hành lang vòng và tầng lầu bao quanh lõi hình bát giác."),
    P('vitale.core', "Lõi: tám trụ đỡ một mái vòm trên tang trống, được chiếu sáng từ phía trên."),
    P('vitale.mosaics', "Justinian cầm bánh và Theodora cầm rượu: các bức tranh khảm đối diện nhau qua hậu cung."),
    P('vitale.narthex', "Narthex, hiên cửa vào, đặt chéo góc so với trục của nhà thờ."),
    P('fibulae.fibulae', "Một cặp fibula có vòng: bạc mạ vàng và filigree, đeo để cài áo."),
    P('fibulae.garnets', "Đá garnet đặt trong các ô: cloisonné."),
    P('lindisfarne.interlace', "Hoa văn đan xen: dải ruy băng, chim và chó thắt nút qua lại lên nhau."),
    P('lindisfarne.cross', "Thánh giá đặt trên tấm thảm hoa văn đan xen.", () => [['leaves', `${M.LINDIS.leaves}`], ['date', W(55).date]]),
    ['pyxis.pyxis', wp(57)],
    P('pyxis.inscription', "Chữ Ả Rập quanh nắp, cầu phúc cho al-Mughira."),
    P('pyxis.medallions', "Bốn huy chương tám thùy với cảnh cung đình, sư tử và người nuôi chim ưng."),
    P('bayeux.strip', `Len thêu trên vải lanh, dài khoảng ${M.BAYEUX.m} m và cao ${M.BAYEUX.cm} cm.`, () => [['length', `${M.BAYEUX.m} m`], ['height', `${M.BAYEUX.cm} cm`]]),
    P('bayeux.borders', "Các viền: động vật và ngụ ngôn, và trong trận đánh là những người chết."),
    P('bayeux.scenes', "Các cảnh trong cuộc chinh phục, trong đó có Bữa ăn đầu tiên và Cuộc tấn công của kị binh."),
    P('pazzi.hall', "Sảnh: phần giữa hình vuông dưới mái vòm, hai cánh có vòm thùng ở hai bên."),
    P('pazzi.pilasters', "Đá pietra serena màu xám đánh dấu hình học trên nền thạch cao trắng."),
    P('pazzi.roundels', "Các hình tròn bằng đất nung tráng men của Luca della Robbia."),
    P('pazzi.dome', "Mái vòm có sườn trên các trụ cầu vòm phía trên hình vuông."),
    ['athens.athens', wp(76)],
    P('athens.vp', "Phối cảnh một điểm tụ: mọi đường trực giao gặp nhau giữa Plato và Aristotle."),
    P('athens.gestures', "Plato chỉ lên cái lí tưởng; Aristotle đặt bàn tay phẳng trên thế giới."),
    ['urbino.urbino', wp(80)],
    P('urbino.room', "Hai thị nữ bên một cassone, rương cưới, trong căn phòng phía sau."),
    P('urbino.pose', "Đường chéo dài của thân hình nằm nghiêng; ánh mắt bà nhìn thẳng vào người xem."),
    ['matthew.matthew', wp(85)],
    P('matthew.christ', "Chúa Kitô, nửa ẩn sau Peter, đang chỉ tay; bàn tay Ngài gợi nhớ bàn tay Adam trên trần nhà Sistine."),
    P('matthew.light', "Một chùm sáng từ phía trên bên phải, hướng của cửa sổ nhà nguyện: tenebrism."),
    P('rembrandt.plate', "Một tấm đồng được phủ lớp nền chống acid."),
    P('rembrandt.lines', "Các đường được vẽ bằng kim xuyên qua lớp nền, tự do như vẽ bằng bút."),
    P('rembrandt.acid', "Bể acid chỉ ăn mòn đồng ở nơi kim đã làm lộ ra."),
    P('rembrandt.print', "Bản in: được bôi mực, lau, ép lên giấy ẩm, hình ảnh bị đảo ngược."),
    P('biombo.screen', "Một tấm biombo: Cuộc vây hãm Belgrade ở mặt trước, một cảnh săn ở mặt sau, khảm xà cừ."),
    ['theotokos.icon', wp(54)],
    P('theotokos.gazes', "Các thiên thần nhìn lên bàn tay của Thiên Chúa."),
    P('theotokos.mary', "Đức Mẹ nhìn sang một bên, không nhìn Hài nhi cũng không nhìn chúng ta."),
    P('conques.church', "Mặt bằng hành hương: các gian bên, cánh ngang và hành lang vòng quanh hậu cung."),
    P('conques.chapels', "Các nhà nguyện tỏa ra từ hành lang vòng, mỗi nhà nguyện có một bàn thờ."),
    P('conques.reliquary', "Hòm thánh tích của Sainte Foy: vàng và bạc phủ trên lõi gỗ, nạm đá quý."),
    P('conques.path', "Lối đi của người hành hương: lên theo một gian bên, vòng quanh hành lang cung thánh, rồi xuống theo gian bên kia."),
    P('bible.dedication', "Trang đề tặng: Blanche xứ Castile và cậu bé Louis IX ngồi trên ngai ở phía trên, một giáo sĩ và một người chép sách đang làm việc trên cuốn sách ở phía dưới."),
    P('bible.page', "Một trang của Bible moralisée: các huy chương tròn trên nền vàng, kèm những đoạn văn ngắn bên cạnh."),
    P('bible.bible', "Huy chương tròn phía trên của mỗi cặp: một cảnh trong Kinh Thánh."),
    P('bible.moral', "Huy chương tròn phía dưới: bài học đạo đức hoặc thần học của cảnh đó."),
    P('rottgen.mary', "Đức Mẹ ngồi, gương mặt méo mó vì đau đớn."),
    P('rottgen.christ', `Chúa Kitô đã chết, teo tóp và cứng đờ, các vết thương sưng lên đầy máu. Gỗ sơn màu, khoảng ${M.ROTTGEN.cm} cm.`, () => [['height', `khoảng ${M.ROTTGEN.cm} cm`]]),
    ['supper.supper', wp(73)],
    P('supper.groups', `Các tông đồ thành ${M.SUPPER.groups} nhóm, mỗi nhóm ${M.SUPPER.per} người, giật mình lùi lại trước tin bị phản bội.`),
    P('supper.vp', "Mọi đường trực giao đều gặp nhau ở đầu Chúa Kitô: điểm tụ.", () => [['size', `khoảng ${M.SUPPER.h} × ${M.SUPPER.w} cm`]]),
    P('isenheim.shrine', "Khám thờ chạm khắc: Thánh Anthony giữa các Thánh Augustine và Jerome."),
    P('isenheim.first', "Lần mở thứ nhất: Truyền Tin, buổi hòa nhạc của các thiên thần và Chúa Giáng Sinh, Phục Sinh."),
    P('isenheim.closed', "Khi đóng: cảnh Chúa chịu đóng đinh, thân thể Chúa Kitô đầy lở loét giống như các bệnh nhân."),
    ['rubens.rubens', wp(86)],
    P('rubens.gods', "Jupiter và Juno ở phía trên, ban phước cho cuộc hôn nhân."),
    P('rubens.portrait', "Bức chân dung của Marie de’ Medici, do Cupid và Hymen nâng lên."),
    P('versailles.palace', `Cung điện, với Phòng Gương (${M.MIRRORS.built}) dài khoảng ${M.MIRRORS.m} m.`, () => [['arches', `${M.MIRRORS.arches}`], ['mirrors', `${M.MIRRORS.mirrors}`]]),
    P('versailles.canal', "Đại Kênh, một hình chữ thập bằng nước ở cuối trục."),
    P('versailles.axis', "Một trục duy nhất từ thị trấn qua phòng ngủ của nhà vua đến các khu vườn và mặt trời lặn."),
    ['guadalupe.guadalupe', wp(95)],
    P('guadalupe.mandorla', "Một mandorla gồm các tia sáng quanh Đức Mẹ."),
    P('guadalupe.scenes', "Các lần hiện ra với Juan Diego ở bốn góc."),
    ['casta.casta', wp(97)],
    P('casta.label', "Dòng chữ ghi tên cha mẹ và loại của đứa trẻ."),
    P('casta.family', "Cha, mẹ và con: một gia đình được lí tưởng hóa."),
    P('hogarth.series', `Một loạt ${M.HOGARTH.series} bức tranh, được khắc và bán dưới dạng tranh in từ ${M.HOGARTH.prints}.`),
    P('hogarth.tete', "Sáng hôm sau: người chồng và người vợ, mỗi người nhìn một hướng."),
    P('hogarth.steward', "Người quản gia rời đi cùng những hóa đơn chưa thanh toán, tay giơ lên tuyệt vọng."),
    ['arnolfini.arnolfini', wp(68)],
    P('arnolfini.perspective', "Phối cảnh theo mắt nhìn: các đường gặp nhau ở nhiều điểm."),
    P('arnolfini.mirror', "Một chiếc gương cầu lồi phản chiếu hai nhân vật ở ngưỡng cửa, nơi người xem đang đứng."),
    P('mendoza.page', `Việc thành lập Tenochtitlan, ${M.MENDOZA.founded}: một con đại bàng trên cây xương rồng.`),
    P('mendoza.canals', "Các đường thủy chia thành phố làm bốn phần."),
    P('mendoza.years', `Một đường viền gồm ${M.MENDOZA.years} ký hiệu năm.`, s => [['counted', `${M.mendozaYears(M.U(s, 'mendoza'))} of ${M.MENDOZA.years}`]]),
  ]),
};
