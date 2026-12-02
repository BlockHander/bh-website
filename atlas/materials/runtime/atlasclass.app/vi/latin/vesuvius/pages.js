// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library, pliny.ep6.html); every English translation is written
// for Atlas, literal enough to check word by word, and says so. Numbers come from model.js.
import * as M from './model.js';
import { ST, bayAt } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Bản dịch viết cho Atlas.";
const la = t => `<span class="la"><i>${t}</i></span>`;
// sections of a letter, numbered, then an Atlas translation and the source
const prose = (L, a, b, en, cite) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${Array.from({ length: b - a + 1 }, (_, i) => `<p><sup style="font: 11px var(--mono); color: var(--muted)">${a + i}</sup> ${L.s[a + i]}</p>`).join('')}</blockquote>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(`Pliny, <i>Letters</i> ${cite}.${a}${b > a ? `–${b}` : ''} (The Latin Library). ${AT}`)}`;
const P16 = (a, b, en) => prose(M.L16, a, b, en, '6.16'), P20 = (a, b, en) => prose(M.L20, a, b, en, '6.20');
const f1 = x => x.toFixed(1);

export const PAGES = [
  {
    kicker: "Chương 2", title: "Pliny: vụ phun trào của núi Vesuvius", sub: "Thư 6.16 và 6.20",
    body: `
      <p class="lede">In 79 CE Mount Vesuvius erupted and buried Pompeii, Herculaneum, Oplontis and Stabiae. The only eyewitness account to survive is two letters by a man who was seventeen at the time: Pliny the Younger.</p>
      <p><b>Pliny the Younger</b> (61–c. 113 CE) became a lawyer, a senator and, under the emperor Trajan, governor of Bithynia-Pontus. He published nine books of letters to friends, revised for readers, and a tenth of letters to and from Trajan. His uncle, <b>Pliny the Elder</b> (c. 23–79 CE), raised and adopted him; the Elder was a scholar, the author of the <i>Natural History</i>, and commander of the Roman fleet at Misenum.</p>
      <p>Years later the historian <b>Tacitus</b> asked Pliny how his uncle died. Letter 6.16 is the answer; 6.20 answers a second question, what Pliny himself went through.</p>
      <p>The figure is the <b>Bay of Naples</b>: Misenum, the navy’s base, at the northern cape (blue); Vesuvius near the middle of the land round the bay, visible from almost everywhere on it; Stabiae across the water to the south (red), in the path of the ash. The red line is the Elder’s crossing, about ${M.CROSS_KM} km in a straight line; the blue one is his nephew’s flight on foot. Vesuvius is ${M.VESUV_KM} km from Misenum: near enough to see, far enough to survive.</p>
      <p>This chapter reads both letters in full, the CED’s readings 2.1–2.4 (reading 2.5 is a Teacher’s Choice prose text), with the grammar the exam asks about along the way. On the exam, Pliny is half the syllabus: a short set and a long set of multiple-choice questions on these letters and his others, and Free-Response Questions 1–3 may use him.</p>`,
    cam: { target: bayAt(14.32, 40.74, 0), az: 0, el: 60, dist: 52 }, lit: 'vesuvius', look: {}, scene: 'bay',
    fig: "Vịnh Naples",
  },
  {
    kicker: '2.1', title: "Một lá thư cho một sử gia", sub: "Thư 6.16.1–3: vì sao Pliny viết",
    body: `
      <p class="lede">Letter 6.16 opens not with the volcano but with writing: Tacitus is writing a history, and Pliny hopes his uncle will live in it forever.</p>
      ${P16(1, 3, "Bạn yêu cầu tôi viết cho bạn về cái chết của chú tôi, để bạn có thể truyền lại cho hậu thế một cách chân thực hơn. Tôi cảm ơn bạn; vì tôi thấy rằng, nếu cái chết của ông được bạn làm cho nổi tiếng, vinh quang bất tử được đặt trước nó. Vì dù ông chết trong sự hủy diệt của những vùng đất đẹp nhất, như các dân tộc và thành phố đã chết, bởi một tai họa đáng nhớ, như thể ông sẽ sống mãi, và dù chính ông đã viết rất nhiều tác phẩm sẽ trường tồn, sự bất diệt của những trang viết của bạn vẫn sẽ thêm nhiều vào danh tiếng lâu dài của ông. Về phần tôi, tôi cho là có phúc những người được các thần ban cho khả năng hoặc làm những điều đáng viết hoặc viết những điều đáng đọc, và phúc nhất là những người được cả hai. Trong số họ chú tôi sẽ có mặt, nhờ cả sách của chính ông lẫn sách của bạn. Vì vậy tôi càng sẵn lòng nhận, thậm chí đòi hỏi, điều bạn dặn.")}
      <p>The figure lays out the letter’s ${M.nSec(M.L16)} sections as bars, each as long as its section (${M.total(M.WORDS16)} words in all). Sections 1–3 and 21–22 (blue) speak to Tacitus; sections 4–20 (red) tell the story.</p>
      <p>Pliny’s theme is <b>fame that outlives death</b>: ${la("immortalem gloriam")}, ${la("quasi semper victurus")}, ${la('mansura')}, ${la('perpetuitati')}, ${la('aeternitas')}. Note the balanced pairs: ${la("aut facere scribenda aut scribere legenda")}, “either to do things worth writing or to write things worth reading” (two gerundives, ${la('scribenda')} and ${la('legenda')}, with the verb ${la('scribere')} turned round between them), and ${la("beatos … beatissimos")}. The Elder did both; so, Pliny implies, will Tacitus’s book.</p>
      <p><b>Genre</b>: Pliny’s letters were real letters revised for publication. Section 22 draws the line himself: ${la("aliud est enim epistulam aliud historiam, aliud amico aliud omnibus scribere")}, “it is one thing to write a letter, another history; one thing to write to a friend, another to everyone.” He writes a letter, as a source for Tacitus’s history, and expects the world to read it.</p>`,
    cam: { target: [ST.letter, 5.4, 0], az: 0, el: 6, dist: 46 }, lit: 'letter', look: {}, scene: 'letter',
    fig: "Thư 6.16, từng phần một",
  },
  {
    kicker: '2.1', title: "Đám mây như cây thông", sub: "Thư 6.16.4–6: giờ thứ bảy",
    body: `
      <p class="lede">The story begins with a date, a time and a shape. Pliny the scientist describes the eruption column as a botanist would a tree.</p>
      ${P16(4, 6, "Ông đang ở Misenum và đích thân chỉ huy hạm đội. Vào ngày thứ chín trước ngày Kalends của tháng Chín, khoảng giờ thứ bảy, mẹ tôi chỉ cho ông thấy một đám mây đang xuất hiện, khác thường cả về kích thước lẫn hình dạng. Ông đã tắm nắng, rồi tắm nước lạnh, đã ăn trong tư thế nằm và đang học; ông gọi lấy dép, leo lên một chỗ từ đó có thể nhìn rõ nhất điều kỳ diệu ấy. Một đám mây đang bốc lên (những người nhìn từ xa không rõ nó từ ngọn núi nào; sau này mới biết đó là Vesuvius) mà hình dạng và dáng vẻ của nó không cây nào diễn tả tốt hơn một cây thông. Vì, được nâng lên cao như trên một thân rất dài, nó xòe ra thành một kiểu cành nhánh, tôi tin là vì, được một luồng gió mới nâng lên rồi bị bỏ lơ lửng khi luồng gió yếu đi, hoặc thậm chí bị chính sức nặng của nó đè xuống, nó loãng ra hai bên, lúc trắng, lúc bẩn và lốm đốm, tùy theo nó đã mang lên đất hay tro.")}
      <p><b>The date.</b> Romans counted days back to the Kalends (the 1st) of the next month, counting both ends: ${la("nonum Kal. Septembres")}, the ninth day before 1 September, is ${M.DATE} August. (Some scholars argue from finds at Pompeii for a date in the autumn; the manuscripts give August.)</p>
      <p><b>The hour</b>: Romans divided daylight into twelve hours, so an hour’s length changed with the season. At the bay in late August the day was about ${f1(M.DAY_H)} of our hours long, so a Roman hour was about ${Math.round(M.HOUR_MIN)} minutes; the seventh hour (red on the dial) began at noon and ran to a little after 1 p.m. The Elder had sunbathed, bathed, eaten and gone back to his books: a Roman gentleman’s afternoon.</p>
      <p><b>The simile</b>: ${la("non alia magis arbor quam pinus expresserit")}. The Italian stone pine has a tall bare trunk and a flat spreading crown, the shape the figure grows: ${la("longissimo velut trunco elata in altum")}, then ${la("quibusdam ramis diffundebatur")}. Volcanologists now call this kind of eruption <i>Plinian</i>, after this description. Pliny even offers a cause (${la("credo quia …")}) with three participles: ${la('evecta')}, ${la('destituta')}, ${la('victa')}.</p>
      <p>Grammar to notice: the <b>historical present</b> (${la('indicat')}, ${la('poscit')}, ${la('ascendit')}) puts us beside the Elder as he moves; the pluperfects (${la('gustaverat')}) fill in what came before.</p>`,
    cam: { target: [ST.cloud + 6, 8, 0], az: 0, el: 6, dist: 72 }, lit: 'cloud', look: {}, scene: 'cloud',
    fig: "Đám mây như cây thông",
  },
  {
    kicker: '2.1', title: "Nhà bác học thành người cứu hộ", sub: "Thư 6.16.7–12: hướng về nguy hiểm",
    body: `
      <p class="lede">Pliny the Elder lên đường để nghiên cứu đám mây và rốt cuộc dẫn đầu một cuộc cứu hộ. Pliny đánh dấu sự thay đổi trong một câu: ${la("Vertit ille consilium")}, “ông đổi kế hoạch.”</p>
      ${P16(7, 11, "Với một người rất uyên bác, điều ấy có vẻ to lớn, và đáng được biết kỹ hơn. Ông ra lệnh chuẩn bị một chiếc thuyền chiến nhẹ; ông cho tôi cơ hội đi cùng nếu tôi muốn; tôi trả lời rằng tôi thích học hơn, và tình cờ chính ông đã giao cho tôi một bài để viết. Ông đang ra khỏi nhà; ông nhận một bức thư của Rectina, vợ của Tascus, kinh hãi trước hiểm nguy treo trên đầu bà (vì biệt thự của bà nằm dưới chân núi, và không có lối thoát nào ngoài đường tàu thuyền): bà van xin ông cứu bà khỏi một hiểm nguy lớn đến vậy. Ông đổi kế hoạch, và việc ông đã bắt đầu với tinh thần của một học giả thì ông hoàn thành với tinh thần của một anh hùng. Ông hạ thủy các chiến thuyền bốn tầng chèo và tự mình lên tàu, để mang sự giúp đỡ không chỉ cho Rectina mà cho nhiều người (vì bờ biển xinh đẹp có đông dân cư). Ông vội đến nơi người khác đang chạy trốn, và giữ một hướng đi thẳng, với bánh lái thẳng, vào chính hiểm nguy, không hề sợ hãi đến mức ông đọc cho ghi lại mọi chuyển động của tai họa ấy, mọi hình dạng của nó, khi mắt ông bắt được chúng. Tro đã rơi xuống các con tàu, càng gần càng nóng và dày hơn; đã có cả đá bọt, và những viên đá đen, bị lửa thiêu và làm nứt vỡ; đã có một chỗ nước nông đột ngột, và các bờ biển bị chặn bởi sự sụp đổ của ngọn núi. Do dự một chút liệu có nên quay lại không, chẳng bao lâu ông nói với người lái tàu, người đang khuyên ông làm vậy: “Vận may giúp người dũng cảm: hãy hướng tới nhà Pomponianus.”")}
      <p>Trên bản đồ, đường màu đỏ đi theo ông: qua vịnh mở về phía bờ dưới chân núi, bị chệch hướng bởi chỗ nước nông và những viên đá rơi, rồi xuống phía nam theo gió đến Stabiae, nơi người bạn của ông là Pomponianus đang chờ gió đổi chiều (6.16.12). Một chiếc <b>liburnica</b> (thuyền chiến nhẹ, nhanh) trở thành ${la('quadriremes')}, các chiến thuyền lớn của hạm đội: từ một chuyến đi của nhà khoa học thành một cuộc cứu hộ của hải quân.</p>
      <p>Pliny dựng nên lòng dũng cảm của Pliny the Elder bằng văn phong:</p>
      <ul>
        <li><b>Phép đối</b> (antithesis): ${la("properat illuc unde alii fugiunt")}, ông vội đến nơi người khác chạy trốn; ${la("quod studioso animo incohaverat obit maximo")}, bắt đầu như một học giả, hoàn thành như một anh hùng.</li>
        <li><b>Polyptoton</b> (một từ được lặp lại ở dạng khác): ${la("rectumque cursum recta gubernacula")}.</li>
        <li><b>Điệp ngữ đầu</b> (anaphora): ${la("iam … iam … iam")} (phần 11), hiểm nguy siết lại từng bước, với các dạng so sánh ${la("calidior et densior")}.</li>
        <li>Châm ngôn của ông, ${la("Fortes fortuna iuvat")}, là một tục ngữ (trong Terence và những người khác): vận may giúp người dám làm.</li>
      </ul>
      <p>Ngay cả nhà bác học cũng ở lại: ông đọc cho ghi lại các ghi chú về ${la("omnes illius mali motus omnes figuras")} khi đang tiến vào. Còn Pliny người kể chuyện thì chọn ở nhà học (phần 7): một chi tiết quan trọng ở 6.20.</p>
    `,
    cam: { target: bayAt(14.3, 40.75, 0), az: 0, el: 62, dist: 42 }, lit: 'elder', look: {}, scene: 'bay',
    fig: "Chuyến vượt vịnh của Pliny the Elder đến Stabiae",
  },
  {
    kicker: '2.2', title: "Stabiae: bình tĩnh trong ngôi nhà đang đổ", sub: "Thư 6.16.13–16",
    body: `
      <p class="lede">At Stabiae the Elder bathes, dines and sleeps, to calm his frightened host. Meanwhile the house is being buried.</p>
      ${P16(13, 16, "Trong lúc đó, từ núi Vesuvius, những ngọn lửa rất rộng và những đám cháy cao đang rực lên ở nhiều nơi, ánh lửa và độ sáng của chúng càng nổi bật bởi bóng tối của đêm. Ông cứ nói, như một liều thuốc chữa nỗi sợ của họ, rằng đó là những đám lửa do dân quê hoảng loạn bỏ lại và những biệt thự bị bỏ hoang đang cháy trong sự trống vắng. Rồi ông nghỉ ngơi và ngủ một giấc hoàn toàn thật; vì hơi thở của ông, do thân hình đồ sộ nên khá nặng và to, được những người đi qua ngưỡng cửa nghe thấy. Nhưng sân trong, nơi dẫn vào dãy phòng của ông, lúc này đã dâng cao đến mức, đầy tro trộn với đá bọt, nếu ông ở lại lâu hơn trong phòng ngủ thì lối ra sẽ bị chặn. Được đánh thức, ông bước ra và nhập lại với Pomponianus và những người khác, những người đã thức. Họ cùng bàn xem nên ở trong nhà hay đi lang thang ngoài trời. Vì các tòa nhà đang rung lắc với những chấn động dữ dội và dồn dập, và như bị xé khỏi nền móng, dường như lúc dịch chuyển bên này, lúc bên kia, rồi lại quay về. Còn dưới bầu trời mở, mưa đá bọt, tuy nhẹ và xốp, vẫn đáng sợ; nhưng việc so sánh các hiểm nguy đã chọn cách này; và ở ông, lý trí thắng lý trí, ở những người khác, nỗi sợ thắng nỗi sợ. Họ đặt gối lên đầu và buộc bằng vải; đó là sự bảo vệ của họ trước những gì đang rơi xuống.")}
      <p>In the figure the courtyard (red) fills while the Elder sleeps in his bedroom (${la('cubiculum')}): ${la("si longior in cubiculo mora, exitus negaretur")}, a condition with its verb left out of the if-clause (${la('esset')} is understood). Woken, he goes out; the household, pillows tied on their heads (blue), stands in the open under falling pumice.</p>
      <p>Pliny shapes his uncle as a model of Roman <b>calm and self-control</b>: he bathes and dines ${la("aut hilaris aut — quod aeque magnum — similis hilari")}, “either cheerful or (as great a thing) like one cheerful” (6.16.12); he explains away the fires ${la("in remedium formidinis")}; he sleeps ${la("verissimo quidem somno")}, proved by his snoring. Then the sharpest antithesis in the letter, a <b>chiasmus</b>: ${la("apud illum quidem ratio rationem, apud alios timorem timor vicit")}, “with him reason beat reason, with the others fear beat fear.” Same choice, different minds.</p>
      <p>Grammar: ${la("intra tecta subsistant an in aperto vagentur")} is an <b>indirect question</b> (deliberative subjunctives after ${la('consultant')}); ${la("quamquam … casus metuebatur")} is concessive.</p>`,
    cam: { target: [ST.court, 1.2, 0], az: -18, el: 36, dist: 44 }, lit: 'area', look: {}, scene: 'court',
    fig: "Sân trong ở Stabiae đầy dần",
  },
  {
    kicker: '2.2', title: "Cái chết của Pliny the Elder", sub: "Thư 6.16.17–22",
    body: `
      <p class="lede">Ở nơi khác là bình minh, ở Stabiae tối hơn mọi đêm. Pliny the Elder xuống bờ biển, nằm trên một tấm vải, và chết ở đó.</p>
      ${P16(17, 20, "Lúc này ở nơi khác đã là ban ngày; ở đó, là đêm đen và dày hơn mọi đêm; dù vậy nhiều ngọn đuốc và đủ loại ánh sáng đã xuyên qua nó. Họ quyết định ra bờ biển và xem tận nơi liệu biển giờ có cho phép điều gì không; nó vẫn dữ dội và chống lại họ. Ở đó, nằm trên một tấm vải trải ra, ông xin nước lạnh hết lần này đến lần khác và uống. Rồi lửa, và mùi lưu huỳnh báo trước lửa, khiến những người khác bỏ chạy và đánh thức ông dậy. Tựa vào hai người nô lệ trẻ, ông đứng lên và ngay lập tức gục xuống, như tôi suy ra, vì hơi thở của ông bị nghẹt bởi khói dày hơn và khí quản đóng lại, vốn ở ông tự nhiên yếu, hẹp và hay viêm. Khi ánh sáng ban ngày trở lại (đó là ngày thứ ba kể từ ngày ông nhìn thấy lần cuối), thi thể ông được tìm thấy nguyên vẹn, không bị thương và được che phủ, đúng như lúc ông được mặc quần áo: dáng vẻ giống người đang nghỉ hơn là người đã chết.")}
      <p>Pliny kể bằng sự kiềm chế. Pliny the Elder không chết trong hành động mà lặng lẽ: ${la("innitens servolis duobus assurrexit et statim concidit")}. Pliny đưa ra một nguyên nhân bằng giọng của chính ông (${la("ut ego colligo")}, “như tôi suy ra”): ông không có mặt ở đó, và nói rõ như vậy. Hình ảnh cuối, ${la("habitus corporis quiescenti quam defuncto similior")}, quay về sự bình tĩnh của đêm trước: ông trông như đang ngủ.</p>
      <p><b>Ngày thứ ba.</b> Người La Mã đếm gồm cả ngày đầu: ${la('tertius')} kể từ ngày ông được thấy lần cuối là hai ngày sau theo cách đếm của chúng ta. Thi thể ông được tìm thấy ngoài trời, nơi ông ngã xuống.</p>
      ${P16(21, 22, "Trong lúc đó ở Misenum, mẹ tôi và tôi — nhưng điều này không liên quan đến lịch sử, và bạn không muốn biết gì ngoài cái chết của ông. Vì vậy tôi xin kết thúc. Tôi chỉ thêm một điều: rằng tôi đã kể lại mọi việc tôi có mặt và mọi điều tôi nghe được ngay lúc đó, khi mọi chuyện được nhớ chân thực nhất. Bạn sẽ chọn ra điều quan trọng nhất; vì viết một lá thư là một việc, viết sử là việc khác; viết cho một người bạn là một việc, viết cho mọi người là việc khác. Tạm biệt.")}
      <p>Phần 21 ngắt giữa câu (<b>aposiopesis</b>, ngắt lời): ${la("Interim Miseni ego et mater —")}. Pliny tự dừng lại, và Tacitus xin thêm, nhờ vậy chúng ta có thư 6.20. Phần kết bảo vệ bản tường thuật như của một người chứng kiến (${la("omnia me quibus interfueram")}) và trao nó cho nhà sử học.</p>
    `,
    cam: { target: [ST.court + 3, 1, 1.5], az: 24, el: 30, dist: 38 }, lit: 'shore', look: {}, scene: 'court',
    fig: "Trên bờ biển ở Stabiae",
  },
  {
    kicker: '2.3', title: "Misenum: một chàng trai đọc Livy", sub: "Thư 6.20.1–10",
    body: `
      <p class="lede">Letter 6.20 is Pliny’s own story, and he tells it with an eye on how he looks. While the ground shakes, he sits in the courtyard reading the historian Livy.</p>
      <p>He opens with a quotation from Vergil, Aeneas’s words to Dido as he begins the story of Troy, ${la("Quamquam animus meminisse horret … incipiam")} (<i>Aeneid</i> 2.12–13): the nephew casts himself, faintly ironically, as an epic hero. Earthquakes had shaken the area for days (${la("Campaniae solitus")}); that night they grew so strong ${la("ut non moveri omnia sed verti crederentur")}.</p>
      ${P20(5, 5, "Tôi không chắc nên gọi đó là sự vững vàng hay sự liều lĩnh (vì tôi đang ở năm thứ mười tám): tôi gọi lấy một quyển của Titus Livy và, như thể đang nhàn rỗi, tôi đọc, và thậm chí còn chép trích đoạn như tôi đã bắt đầu. Kìa: một người bạn của chú tôi vừa từ Tây Ban Nha đến với ông, khi thấy mẹ tôi và tôi ngồi đó, và tôi còn đang đọc, đã trách sự kiên nhẫn của bà và sự thờ ơ của tôi. Tôi vẫn chú tâm không kém vào quyển sách của mình.")}
      <p>${la("agebam enim duodevicensimum annum")}: “I was living my eighteenth year,” that is, he was ${M.AGE}. He leaves the reader to judge: ${la("constantiam … an imprudentiam")}.</p>
      <p>At the first hour of daylight they leave the town, a crowd pressing behind. Then the portents (in the figure): the carts slide in opposite directions on level ground; the sea draws back (blue), stranding sea creatures; and on the other side the black cloud.</p>
      ${P20(9, 9, "Ngoài ra, chúng tôi thấy biển bị hút ngược vào chính nó và như bị động đất đẩy lùi. Chắc chắn bờ biển đã tiến ra phía trước và giữ nhiều sinh vật biển trên cát khô. Ở phía bên kia, một đám mây đen và khủng khiếp, bị xé bởi những luồng hơi lửa xoắn và rung, đang há ra thành những hình lửa dài; chúng giống như tia chớp, và lớn hơn.")}
      <p>The friend from Spain urges them to flee: if his brother (the Elder) is alive he wants them safe; if dead, he wanted them to survive him. They refuse: ${la("non commissuros nos ut de salute illius incerti nostrae consuleremus")}, “we would not allow ourselves, uncertain of his safety, to look after our own,” a result clause after ${la("committere ut")}. <i>Pietas</i> in a sentence.</p>`,
    cam: { target: [ST.flight - 1, 1, -2], az: -12, el: 32, dist: 48 }, lit: 'sea', look: {}, scene: 'flight',
    fig: "Biển rút lui ở Misenum",
  },
  {
    kicker: '2.4', title: "Chạy trốn trong bóng tối", sub: "Thư 6.20.11–20",
    body: `
      <p class="lede">Đám mây hạ xuống biển và thị trấn. Pliny và mẹ rời con đường và ngồi trong một bóng tối như căn phòng đóng kín khi đèn đã tắt.</p>
      ${P20(12, 14, "Rồi mẹ tôi van xin, thúc giục, ra lệnh cho tôi chạy trốn bằng mọi cách; bà nói một người trẻ có thể; còn bà, nặng nề vì tuổi tác và thân thể, sẽ chết một cách tốt đẹp nếu bà không phải là nguyên nhân cái chết của tôi. Còn tôi, ngược lại, nói rằng tôi sẽ không được cứu trừ khi cùng với bà; rồi, nắm tay bà, tôi buộc bà bước nhanh hơn. Bà miễn cưỡng nghe theo và tự trách mình làm tôi chậm lại. Giờ đã có tro, dù còn thưa. Tôi ngoái lại: một bóng tối dày đặc lù lù phía sau chúng tôi, đổ xuống mặt đất như một dòng thác, đang đuổi theo chúng tôi. “Hãy rẽ sang bên,” tôi nói, “trong khi còn thấy được, kẻo chúng ta bị xô ngã trên đường và bị đám đông đi cùng giẫm đạp trong bóng tối.” Chúng tôi vừa ngồi xuống, và đêm đến: không như đêm không trăng hay đêm có mây, mà như trong những nơi đóng kín khi đèn đã tắt. Có thể nghe tiếng thét của phụ nữ, tiếng khóc của trẻ sơ sinh, tiếng la của đàn ông; có người tìm cha mẹ, có người tìm con, có người tìm vợ chồng bằng giọng nói, nhận ra họ qua giọng; người này than vãn số phận của mình, người kia than vãn số phận gia đình họ; có những người vì sợ chết mà cầu cho được chết.")}
      <p>Hãy đọc phong cách:</p>
      <ul>
        <li><b>Phép bỏ liên từ</b> (asyndeton): ${la("orare hortari iubere")}, ba động từ, không có “và,” ở dạng nguyên mẫu lịch sử (nguyên mẫu được dùng như động từ chính để hành động dồn dập).</li>
        <li><b>Phép so sánh</b> (simile): ${la("torrentis modo")}, đám mây đổ xuống như một dòng thác; ${la("non qualis illunis aut nubila, sed qualis in locis clausis lumine exstincto")}, bóng tối được đo bằng hai loại đêm.</li>
        <li><b>Tricolon và điệp ngữ đầu</b>: ${la("ululatus feminarum, infantum quiritatus, clamores virorum")}; ${la("alii … alii … alii")}; ${la("vocibus requirebant, vocibus noscitabant")}.</li>
        <li><b>Nghịch lý</b> (paradox): ${la("metu mortis mortem precarentur")}.</li>
      </ul>
      <p>Một số người nghĩ các thần đã bỏ đi và đêm cuối cùng của thế giới đã đến (6.20.15). Ánh sáng trở lại là lửa, rồi lại bóng tối, và tro nặng đến mức họ phải liên tục đứng dậy và giũ nó đi (6.20.16). Pliny thừa nhận niềm an ủi duy nhất của mình: ${la("me cum omnibus, omnia mecum perire")}, “rằng tôi đang chết cùng mọi thứ, và mọi thứ cùng tôi” (6.20.17).</p>
      ${P20(18, 18, "Cuối cùng bóng tối ấy mỏng dần và trôi đi như vào khói hay sương mù; chẳng bao lâu là ban ngày thật sự; mặt trời thậm chí còn chiếu sáng, nhưng ghê rợn, như thường thấy khi nhật thực. Với đôi mắt vẫn còn run rẩy, mọi thứ hiện ra đã đổi khác, và phủ một lớp tro dày như tuyết.")}
      <p>Họ trở về Misenum và chờ đợi, ${la("spe ac metu")}, tin tức về Pliny the Elder. Lá thư kết thúc bằng việc trao cho Tacitus một câu chuyện “hoàn toàn không xứng với lịch sử,” ${la("nequaquam historia digna")}: khiêm tốn, và biết rằng nó sẽ được đọc.</p>
    `,
    cam: { target: [ST.flight + 1, 1.5, 0], az: 14, el: 26, dist: 48 }, lit: 'blackcloud', look: {}, scene: 'flight',
    fig: "Đám mây đen đuổi theo họ",
  },
  {
    kicker: '2.4', title: "Đọc Pliny: một câu, từng từ một", sub: "phân từ, mệnh đề và các cách chúng bám vào",
    body: `
      <p class="lede">Pliny packs a scene into one long sentence. Read it by finding the main verb, then attaching everything else to it by its ending.</p>
      ${P16(11, 11, '')}
      <p>The figure takes the last sentence of 6.16.11 as tiles:</p>
      <ul>
        <li>The main verb is ${la('inquit')}, “he says.” Its subject, the Elder, is unnamed but described by the <b>participle</b> ${la("Cunctatus")} (red arch), from the deponent ${la('cunctor')}: “having hesitated”.</li>
        <li>${la("an retro flecteret")}: an <b>indirect question</b> after hesitating, imperfect subjunctive, “whether he should turn back”.</li>
        <li>${la("gubernatori … monenti")} (blue arch): dative noun and present participle, “to the helmsman advising,” wrapped round what he advised: ${la("ut ita faceret")}, an <b>indirect command</b>.</li>
        <li>Then the direct speech: a proverb, ${la("Fortes fortuna iuvat")}, and an imperative, ${la('pete')}.</li>
      </ul>
      <p>${M.G11_EN} (${AT})</p>
      <p>The constructions the exam asks about most in these letters:</p>
      <ul>
        <li><b>Ablative absolute</b>: ${la("profecto avunculo")} (6.20.2), “my uncle having set out”; ${la("lumine exstincto")} (6.20.14), “the light put out.”</li>
        <li><b>Indirect statement</b>: ${la("Vesuvium fuisse postea cognitum est")} (6.16.5), accusative + infinitive after a verb of knowing.</li>
        <li><b>Cum clauses</b>: ${la("cum maxime vera memorantur")} (6.16.22).</li>
        <li><b>Purpose and result</b>: ${la("ut … leniret")} (6.16.12), purpose; ${la("ita … ut … crederentur")} (6.20.3), result, signalled by ${la('ita')}.</li>
        <li><b>Gerundive</b>: ${la("scribenda … legenda")} (6.16.3), “things to be written, to be read”.</li>
      </ul>`,
    cam: { target: [ST.grammar - 1.5, 1.6, 0], az: 0, el: 30, dist: 48 }, lit: 'dative', look: {}, scene: 'grammar',
    fig: "6.16.11, từng từ một",
  },
];

const n0 = n => String(n);
export const PLATES = {
  bay: { text: "Vịnh Naples: vịnh giữa mũi Misenum và bán đảo Sorrento. Pliny gọi đường cong của bờ biển nó là sinus.", facts: () => [["Misenum đến Stabiae", `khoảng ${M.CROSS_KM} km, theo đường thẳng`], ["Misenum đến Vesuvius", `khoảng ${M.VESUV_KM} km`]] },
  land: { text: "Bờ biển Campania, đơn giản hóa từ đường bờ ngày nay. Năm 79 CN, bờ biển gần Herculaneum và Pompeii nằm sâu vào đất liền hơn; vụ phun trào đã đẩy nó ra.", facts: () => [] },
  vesuvius: { text: "Vesuvius, gần giữa vùng đất quanh vịnh và nhìn thấy được từ hầu hết mọi nơi trên đó. Cột phun của nó được vẽ đang lớn lên.", facts: () => [['date', `${M.DATE} tháng Tám 79 CN (các bản thảo)`]] },
  places: { text: "Các thị trấn của vịnh: Misenum (hạm đội), Puteoli và Neapolis ở phía bắc; Herculaneum, Pompeii và Stabiae, bị vùi lấp, ở phía nam và đông.", facts: () => [] },
  elder: { text: "Chuyến vượt vịnh của Pliny the Elder: qua vịnh về phía bờ dưới chân núi, rồi, khi bờ bị chặn, xuống phía nam đến Stabiae.", facts: () => [['ships', 'quadriremes'], ['motto', "Fortes fortuna iuvat"]] },
  nephew: { text: "Cuộc chạy trốn của người cháu: rời Misenum cùng mẹ, rồi rẽ khỏi đường để tránh đám đông trong bóng tối.", facts: () => [['age', n0(M.AGE)]] },
  letter: { text: "Thư 6.16: một thanh cho mỗi phần, dài bằng phần ấy tính theo số từ.", facts: () => [['sections', n0(M.nSec(M.L16))], ['words', n0(M.total(M.WORDS16))]] },
  frame: { text: "Phần khung: Pliny viết vì Tacitus yêu cầu, để người chú của ông có thể sống trong bộ sử của Tacitus.", facts: () => [['to', "Tacitus"], ['22', "aliud est enim epistulam aliud historiam"]] },
  narrative: { text: "Phần kể chuyện: từ đám mây ở giờ thứ bảy đến thi thể được tìm thấy vào ngày thứ ba.", facts: () => [['sections', '4-20']] },
  mountain: { text: "Vesuvius nhìn từ Misenum: đám mây bốc lên từ một ngọn núi chưa ai có thể gọi tên.", facts: () => [] },
  cloud: { text: "Đám mây như cây thông: một thân dài, rồi các cành xòe ra và loãng dần sang hai bên (6.16.5-6).", facts: s => [['shape', M.cloudU(M.U(s, 'cloud')).crown > 0.5 ? 'spreading' : 'rising']] },
  ash: { text: "Tro và đá bọt rơi từ đám mây: trắng hoặc bẩn và lốm đốm, tùy nó mang lên đất hay tro.", facts: () => [] },
  hours: { text: "Ngày La Mã: mười hai giờ ban ngày, mùa hè dài hơn mùa đông. Giờ thứ bảy bắt đầu lúc giữa trưa.", facts: () => [["ban ngày, ngày 24 tháng Tám", `${f1h(M.DAY_H)} h`], ["một giờ La Mã", `khoảng ${Math.round(M.HOUR_MIN)} phút`]] },
  villa: { text: "Nhà của Pomponianus ở Stabiae: phòng ngủ (cubiculum) mở ra sân trong (area).", facts: () => [] },
  sleeper: { text: "Pliny the Elder ngủ: hơi thở nặng của ông nghe được ở cửa (6.16.13).", facts: () => [] },
  area: { text: "Sân trong đầy tro và đá bọt cho đến khi cửa phòng ngủ sẽ bị chặn (6.16.14).", facts: s => [['ash', `Đã đi được ${Math.round(100 * M.courtU(M.U(s, 'court')).fill)}% quãng đường`]] },
  others: { text: "Ngoài trời, cả nhà buộc gối bằng vải để chống đá bọt rơi (6.16.16).", facts: () => [] },
  shore: { text: "Bờ biển: Pliny the Elder nằm trên một tấm vải, uống nước lạnh, đứng lên tựa vào hai nô lệ và gục xuống (6.16.18-19).", facts: () => [['slaves', n0(M.SLAVES)], ['found', (M.FOUND === 3 ? "ngày thứ ba, tính cả ngày đầu" : `ngày thứ ${M.FOUND}, tính cả ngày đầu`)]] },
  sulfur: { text: "Lửa và mùi lưu huỳnh báo trước chúng khiến những người khác bỏ chạy (6.16.18).", facts: () => [] },
  road: { text: "Con đường ra khỏi Misenum, nơi gia đình dừng lại khi đã qua các tòa nhà (6.20.8).", facts: () => [] },
  sea: { text: "Biển bị hút ngược, bờ biển tiến ra, sinh vật biển bị bỏ lại trên cát khô (6.20.9).", facts: () => [] },
  family: { text: "Pliny và mẹ: bà thúc giục ông bỏ bà đi; ông nắm tay bà và buộc bà bước nhanh hơn (6.20.12).", facts: () => [["tuổi của ông", n0(M.AGE)]] },
  crowd: { text: "Đám đông đi theo gia đình, thích kế hoạch của người khác hơn của chính mình (6.20.7).", facts: () => [] },
  carts: { text: "Những chiếc xe bị đẩy theo hai hướng ngược nhau trên nền phẳng, không đứng yên được dù đã chèn đá (6.20.8).", facts: () => [] },
  blackcloud: { text: "Đám mây đen, đổ xuống mặt đất như một dòng thác (6.20.13), rồi một bóng tối như căn phòng đóng kín khi đèn tắt (6.20.14).", facts: () => [] },
  line11: { text: "Thư 6.16.11 dưới dạng các ô chữ: phần cuối của chuyến vượt vịnh.", facts: () => [['translation', M.G11_EN]] },
  subject: { text: "Cunctatus: một phân từ hoàn thành của động từ deponent, nên mang nghĩa chủ động, mô tả chủ ngữ của inquit.", facts: () => [] },
  dative: { text: "gubernatori … monenti: tặng cách số ít, danh từ và phân từ của nó bao quanh mệnh lệnh gián tiếp ut ita faceret.", facts: () => [] },
};
function f1h(x) { return x.toFixed(1); }
