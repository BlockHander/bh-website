// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library); every English translation is written for Atlas, literal
// enough to check word by word, and says so. Scansions come from model.js (checked by ../meter.js).
import * as M from './model.js';
import { ST, geoAt } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Bản dịch viết cho Atlas.";
const L = (b, a, z) => Array.from({ length: z - a + 1 }, (_, i) => ({ n: a + i, text: M.T[`${b}.${a + i}`] }));
const VG = (b, a, z) => `Vergil, <i>Aeneid</i> ${b}.${a}${z > a ? `–${z}` : ''} (The Latin Library). ${AT}`;
const poem = (b, a, z, en) => `<ol class="passage" start="${a}" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${L(b, a, z).map(l => `<li>${l.text}</li>`).join('')}</ol>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(VG(b, a, z))}`;
const la = t => `<span class="la"><i>${t}</i></span>`;
const scanned = k => { const r = M.SCAN[k]; return `<p style="font: 15px/1.6 var(--mono); color: var(--strong)">${r.feet.map(f => f.map(i => r.syl[i].t).join('·')).join(' | ')}<br>${r.feet.map(f => f.map((i, j) => (f.length === 3 && j > 0) ? '˘' : '¯').join(' ')).join(' | ')}</p>`; };

export const PAGES = [
  {
    kicker: "Chương 5", title: "Aeneid: Quyển 4 đến 12", sub: "Dido, âm phủ, nước Ý và cuộc đấu cuối cùng",
    body: `
      <p class="lede">Nửa sau của Aeneid trong chương trình theo Aeneas từ Carthage, nơi ông rời Dido, xuống âm phủ, nơi ông thấy tương lai của Rome, đến Latium, nơi ông phải chiến đấu vì tương lai ấy.</p>
      <p>Đường đỏ trên bản đồ là hành trình của Quyển 4 đến 7: từ Carthage (Quyển 4) trở lại Sicily (Quyển 5), đến Cumae gần Naples, nơi Sibyl dẫn ông xuống âm phủ (Quyển 6), rồi men bờ biển lên cửa sông Tiber (Quyển 7). Ở đó vua Latinus của người Latin gả con gái là Lavinia cho ông, còn Turnus, vua người Rutuli ở Ardea, vốn hy vọng cưới nàng, kéo quân ra chiến. Các Quyển 7–12 là cuộc chiến ấy: nửa <i>Iliad</i> của bài thơ.</p>
      <p>Các đoạn bắt buộc đọc (Đơn vị 5 của CED) có bảy: Dido đang yêu và tin đồn lan truyền nó (4.74–89, 165–197); cuộc cãi vã (4.305–361); bóng Dido và đoàn người La Mã tương lai (6.450–476, 788–800, 847–853); Latinus, Turnus và Camilla (7.45–58, 783–792, 803–817); thời thơ ấu của Camilla (11.532–594); sự hòa giải của Juno (12.791–828, một phần); và cuộc đấu cuối cùng (12.919–952).</p>
      <p>Hai mạch xuyên suốt chúng. Một là <b>${la('pietas')}</b> đối lập với <b>${la('furor')}</b>: bổn phận với các vị thần và sứ mệnh đối lập với đam mê, của Dido và cuối cùng là của chính Aeneas. Mạch kia là cái giá của Rome: mỗi đoạn đều cân nhắc điều sứ mệnh lấy đi của con người (một nữ hoàng, một cô gái chiến binh, một vị vua bại trận) so với điều nó xây dựng nên.</p>`,
    cam: { target: geoAt(12.6, 39.6, 0), az: 0, el: 62, dist: 30 }, lit: 'road', look: {}, scene: 'map',
    fig: "Từ Carthage đến Latium",
  },
  {
    kicker: '5.1', title: "Dido đang yêu; thành phố ngừng lại", sub: "Aeneid 4.74–89",
    body: `
      <p class="lede">Venus đã khiến Dido phải lòng Aeneas. Quyển 4 cho thấy tình yêu như một vết thương và một ngọn lửa, và cho thấy nó làm gì với công việc của một nữ hoàng.</p>
      ${poem(4, 74, 79, "Giờ nàng dẫn Aeneas đi cùng qua giữa các bức tường và khoe của cải xứ Sidon cùng thành phố đã dựng sẵn; nàng bắt đầu nói rồi ngừng giữa chừng; giờ khi ngày trôi đi, nàng lại tìm những bữa tiệc ấy, và điên cuồng xin nghe lại những gian khổ của Troy, và lại treo mình trên môi người kể.")}
      <p>Hãy nhìn các động từ: ${la("incipit effari mediaque in voce resistit")}, nàng bắt đầu nói và ngừng giữa chừng; ${la("iterum … iterum")}, hết lần này đến lần khác, nàng xin nghe chuyện của ông. ${la('demens')}, “mất trí”, là lời phán xét của nhà thơ.</p>
      ${poem(4, 86, 89, "Những tháp đã khởi công không cao thêm, các chàng trai không còn tập võ hay chuẩn bị hải cảng hay thành lũy an toàn cho chiến tranh: các công trình treo lơ lửng dở dang, những đe dọa to lớn của các bức tường, và chiếc cần cẩu ngang tầm trời.")}
      <p>Hình cho thấy các dòng 86–89: những tháp đứng dang dở, các chàng trai rời bỏ buổi tập, và chiếc cần cẩu (đỏ), ${la("aequata machina caelo")}, treo lơ lửng. Hãy chú ý <b>anaphora (điệp ngữ đầu câu)</b> của ${la("non … non")} và việc chủ ngữ bị trì hoãn: ${la("pendent opera interrupta")}, các công trình <i>treo</i>, bị cắt đứt. Nữ hoàng từng ${la("instans operi regnisque futuris")} ở Quyển 1 (1.504), dồn sức vào công việc, giờ đã dừng lại. Trong bài thơ này, tình yêu là mối đe dọa đối với một thành phố.</p>
      <p><i>Trong kỳ thi:</i> “Các dòng 86–89 chủ yếu cho thấy …” (tác động của tình yêu Dido lên Carthage) và “${la('demens')} (dòng 78) gợi ý rằng …” (bà không còn tỉnh táo).</p>`,
    cam: { target: [ST.city, 3, 0], az: -10, el: 14, dist: 42 }, lit: 'crane', look: {}, scene: 'city',
    fig: "Những tháp bị bỏ dở",
  },
  {
    kicker: '5.1', title: "Fama: quái vật Tin đồn", sub: "Aeneid 4.165–197",
    body: `
      <p class="lede">Trong một cơn bão, Dido và Aeneas trú trong cùng một hang, và đất cùng Juno ra hiệu cho một đám cưới. Dido gọi đó là hôn nhân; Tin đồn lan truyền nó.</p>
      ${poem(4, 169, 172, "Ngày ấy là nguyên nhân đầu tiên của cái chết và của những tai họa; vì Dido không còn bận tâm đến vẻ ngoài hay danh tiếng, cũng không còn toan tính một mối tình giấu kín: nàng gọi đó là hôn nhân; bằng cái tên ấy nàng che lấp lỗi lầm của mình.")}
      ${poem(4, 173, 177, "Lập tức Tin đồn đi qua các thành phố lớn của Libya, Tin đồn, một tai họa không gì nhanh hơn: nó sống nhờ chuyển động và có sức mạnh nhờ đi, thoạt đầu nhỏ vì sợ hãi, chẳng mấy chốc nó nâng mình lên không trung, vừa bước trên đất vừa giấu đầu giữa các đám mây.")}
      <p>Vergil biến tin đồn thành một <b>personification (phép nhân hóa)</b>, rồi thành một quái vật (màu đỏ trong hình). Nó lớn lên khi di chuyển (${la("viresque adquirit eundo")}), bắt đầu ${la('parva')} (nhỏ bé) và kết thúc với đầu trong mây. Thân nó phủ đầy mắt, lưỡi, miệng và tai, nhiều như lông của nó:</p>
      ${poem(4, 181, 183, "một quái vật ghê rợn, khổng lồ, có bao nhiêu chiếc lông trên thân thì có bấy nhiêu con mắt thức canh bên dưới (nói ra thật kỳ lạ), bấy nhiêu cái lưỡi, bấy nhiêu cái miệng cất tiếng, bấy nhiêu cái tai vểnh lên.")}
      <p>Dòng 181 được scan bằng bốn spondee, nặng nề như con quái vật nó gọi tên (và hai elision, ${la("monstr(um) horrend(um) ingens")}):</p>
      ${scanned('4.181')}
      <p>Nó là ${la("tam ficti pravique tenax quam nuntia veri")}, “bám lấy điều giả dối và độc ác bấy nhiêu thì cũng là sứ giả của sự thật bấy nhiêu” (188), và nó hát về ${la("facta atque infecta")}, những việc đã làm và chưa làm (190): rằng đôi tình nhân sống xa hoa suốt mùa đông, ${la("regnorum immemores")}, quên cả vương quốc của mình. Nó bay đến Iarbas, vị vua châu Phi mà Dido đã từ chối, và lời cầu nguyện của ông đưa Jupiter vào câu chuyện.</p>`,
    cam: { target: [ST.fama, 3, 0], az: 0, el: 10, dist: 36 }, lit: 'fama', look: {}, scene: 'fama',
    fig: "Fama, mắt và lưỡi",
  },
  {
    kicker: '5.2', title: "Dido và Aeneas: hai bài nói", sub: "Aeneid 4.305–361",
    body: `
      <p class="lede">Jupiter sai Mercury ra lệnh cho Aeneas nhổ neo. Dido biết trước khi ông nói với nàng, và đối chất với ông. Hai bài nói này là cuộc tranh luận nổi tiếng nhất của bài thơ.</p>
      ${poem(4, 305, 308, "Ngươi cũng hy vọng, kẻ bội bạc, rằng có thể giấu một tội lớn đến thế, và lặng lẽ rời bỏ đất của ta sao? Tình yêu của chúng ta chẳng giữ được ngươi, bàn tay phải đã trao một thời cũng không, và cả Dido sắp chết một cái chết tàn nhẫn cũng không?")}
      <p><b>Dido</b> (tờ bên trái; các dòng đỏ kết thúc bằng câu hỏi) tranh luận trong một cơn bão của các <b>rhetorical questions (câu hỏi tu từ)</b> và lời van nài. Nàng gọi ông là ${la('perfide')} (kẻ bội bạc); nàng cầu xin ${la("per ego has lacrimas dextramque tuam … per conubia nostra, per inceptos hymenaeos")} (314–316), với <b>anaphora</b> của ${la('per')}, “nhân danh những giọt nước mắt này và bàn tay phải của chàng … nhân danh hôn nhân của chúng ta, nhân danh đám cưới đã bắt đầu.” Nàng kết bằng một ước mong có con: ${la("si quis mihi parvulus aula luderet Aeneas")}, giá như có một Aeneas bé nhỏ chơi đùa trong đại sảnh của nàng.</p>
      ${poem(4, 340, 347, "Nếu số phận cho phép ta sống đời mình theo điềm báo của chính ta và giải quyết những nỗi lo theo ý ta muốn, thì trước hết ta sẽ chăm lo thành Troy và những tàn dư thân yêu của dân ta, những mái nhà cao của Priam vẫn còn đứng, và chính tay ta sẽ dựng lại một Pergamum tái sinh cho những kẻ bại trận. Nhưng giờ Apollo ở Grynea đã ra lệnh cho ta chiếm lấy nước Ý vĩ đại, các lời sấm Lycia đã ra lệnh nước Ý: đây là tình yêu của ta, đây là quê hương của ta.")}
      <p><b>Aeneas</b> (tờ bên phải; các dòng xanh viện dẫn số phận, các vị thần, nước Ý) đáp ${la('pauca')}, vài lời, ${la("Iovis monitis")}, “theo lời cảnh báo của Jove”, giữ ánh mắt bất động. Ông chưa bao giờ phủ nhận nàng (${la("numquam, regina, negabo promeritam")}), nhưng ông phủ nhận đó là hôn nhân (${la("nec coniugis umquam praetendi taedas")}). Lập luận của ông dựa vào số phận: Apollo, hồn cha ông, gia tài của con trai ông, chính Mercury. ${la("hic amor, haec patria est")}: tình yêu của ông là nước Ý. Những lời cuối là nửa dòng, ${la("Italiam non sponte sequor")}: “Ta tìm đến nước Ý không phải do ý muốn của ta.”</p>
      <p>Ông lạnh lùng hay tận tụy? Bài luận AP thường yêu cầu bạn đánh giá. Bằng chứng cho sự tận tụy: mệnh lệnh của các thần, ${la("curam sub corde premebat")} (332), ông nén nỗi đau trong tim. Bằng chứng cho sự lạnh lùng: ${la("pro re pauca loquar")} của ông đối lập với dòng cảm xúc tuôn trào của nàng. Một bài luận mạnh dùng cả hai.</p>`,
    cam: { target: [ST.speech, 5.4, 0], az: 0, el: 6, dist: 36 }, lit: 'didoSpeech', look: {}, scene: 'speech',
    fig: "Hai bài nói cạnh nhau",
  },
  {
    kicker: '5.3', title: "Bóng Dido", sub: "Aeneid 6.450–476",
    body: `
      <p class="lede">Dưới âm phủ, giữa những người chết vì tình, Aeneas thấy Dido, vết thương còn mới. Giờ ông nói đầy xúc động; giờ nàng im lặng.</p>
      ${poem(6, 450, 455, "Giữa họ, Dido người Phoenicia, vết thương còn mới, đang lang thang trong khu rừng lớn; ngay khi người anh hùng Troy đứng gần nàng và nhận ra nàng mờ mờ qua bóng tối, như người ta thấy, hoặc tưởng mình đã thấy, vầng trăng mọc qua mây vào đầu tháng, ông rơi lệ và nói với nàng bằng tình yêu dịu ngọt:")}
      <p><b>Simile (phép so sánh)</b> về vầng trăng non, được thấy hoặc chỉ tưởng là thấy qua mây, khiến Dido mờ nhạt và bất định, một cái bóng. Aeneas (xanh) khóc và van nài: ${la("invitus, regina, tuo de litore cessi")}, “thưa nữ hoàng, ta rời bờ biển của nàng trái với ý muốn” (460), vang vọng một câu của Catullus, và ông đổ lỗi cho ${la("iussa deum")}, mệnh lệnh của các thần.</p>
      ${poem(6, 469, 474, "Nàng, quay đi, mắt dán xuống đất, và nét mặt không hề lay động trước lời ông vừa cất, như thể nàng đứng đó cứng như đá lửa hay tảng đá Marpesia. Cuối cùng nàng giật mình thoát ra và bỏ chạy, đầy thù địch, vào khu rừng râm mát, nơi người chồng cũ Sychaeus đáp lại những nỗi lo của nàng và đáp lại tình yêu của nàng.")}
      <p>Trong hình, Dido (đỏ) quay đi và bước vào khu rừng, về phía Sychaeus. Cảnh này đảo ngược Quyển 4: ở đó ông là người ${la("immota tenebat lumina")}, giữ ánh mắt bất động (4.331–332), còn nàng là người van nài; ở đây nàng là đá. Dòng 469 được scan:</p>
      ${scanned('6.469')}
      <p>Hãy chú ý ${la('inimica')}: nàng bỏ chạy như một kẻ thù. Sự im lặng của Dido là câu trả lời bài thơ dành cho lời bào chữa của ông, và Aeneas ${la("prosequitur lacrimis longe et miseratur euntem")}: ông theo nàng một quãng xa với nước mắt và thương xót nàng khi nàng đi.</p>`,
    cam: { target: [ST.shade + 1, 2.4, 0], az: 0, el: 16, dist: 34 }, lit: 'didoShade', look: {}, scene: 'shade',
    fig: "Dido quay đi",
  },
  {
    kicker: '5.3', title: "Đoàn người anh hùng: “hỡi người La Mã, hãy nhớ”", sub: "Aeneid 6.788–800, 847–853",
    body: `
      <p class="lede">Aeneas’s father Anchises shows him the souls waiting to be born as Romans: kings, generals, and at the center Augustus.</p>
      ${poem(6, 791, 795, "Đây là người, chính là người mà con thường nghe hứa với con, Augustus Caesar, con của một vị thần, người sẽ lập lại một thời hoàng kim ở Latium, qua những cánh đồng Saturn từng cai trị, và sẽ mở rộng đế quốc vượt quá người Garamantes và người Ấn Độ;")}
      <p>In the figure the future Romans file past (paper), Augustus among them in red. Vergil gives him the language of myth: ${la("aurea … saecula")}, a <b>golden age</b> again in the land where Saturn ruled, an empire past the stars and the sun’s path. This is the poem at its most Augustan: Vergil wrote under the patronage of Maecenas, Augustus’s adviser.</p>
      <p>The parade ends with a definition of Rome. Others (the Greeks) will sculpt bronze and marble, plead cases and map the stars better:</p>
      ${poem(6, 851, 853, "còn ngươi, hỡi người La Mã, hãy nhớ cai trị các dân tộc bằng quyền lực (đây sẽ là những nghệ thuật của ngươi), và áp đặt một lề thói cho hòa bình, tha kẻ bại trận và đánh gục kẻ kiêu ngạo.")}
      ${scanned('6.853')}
      <p>The four “arts” are the plaques in the figure. The last pair, ${la("parcere subiectis et debellare superbos")}, sets mercy against conquest in perfect balance (<b>parallelism</b>; two infinitives, each with its object). Hold on to it: at the end of the poem, Aeneas faces a conquered enemy who begs to be spared.</p>`,
    cam: { target: [ST.parade, 2.4, 0], az: -8, el: 16, dist: 42 }, lit: 'artes', look: {}, scene: 'parade',
    fig: "Các nghệ thuật của Rome",
  },
  {
    kicker: '5.4', title: "Latium: Latinus, Turnus và Camilla", sub: "Aeneid 7.45–58, 783–792, 803–817",
    body: `
      <p class="lede">Book 7 opens the second half with a second invocation and introduces the people of Italy: an old king, a proud rival and a warrior woman.</p>
      ${poem(7, 45, 49, "Vua Latinus, đã già, đang cai trị các cánh đồng và thành phố trong một thời bình dài. Ta nghe rằng ông sinh ra từ Faunus và nữ thần Marica ở Laurentum; Picus là cha của Faunus, và ông gọi ngài, Saturn, là bậc sinh thành; ngài là người sáng lập đầu tiên của dòng máu này.")}
      <p>Latinus has no son; his only daughter, Lavinia, is courted by many, ${la("ante alios pulcherrimus omnis Turnus")}, “Turnus most handsome before all others,” favored by the queen. But portents of the gods stand in the way (7.58).</p>
      <p>In the catalogue of Italian warriors, Turnus (blue) is ${la("toto vertice supra")}, taller by a whole head, his helmet crested with the <b>Chimaera</b> breathing fire, and his shield showing <b>Io</b>, the girl loved by Jupiter and turned into a heifer, hated and hounded by Juno: images of fire and of Juno’s anger, both apt. The catalogue ends with Camilla (red):</p>
      ${poem(7, 805, 811, "một nữ chiến binh, không phải người từng quen tay phụ nữ với con suốt hay giỏ len của Minerva, mà là một thiếu nữ, tôi luyện chịu đựng chiến trận và vượt gió bằng tốc độ đôi chân. Nàng có thể bay trên ngọn lúa chưa gặt mà không làm đau bông non trên đường đi, hoặc đi giữa lòng biển, treo mình trên sóng cuộn, mà không làm ướt gót chân nhanh nhẹn trong nước.")}
      <p>The figure shows the <b>hyperbole</b> of lines 808–809: she runs across the tops of the grain without bending a stalk. Notice the contrast built with ${la("non … sed")}: not the distaff and wool baskets of a Roman woman’s work, but war.</p>`,
    cam: { target: [ST.latium, 1.6, 0], az: 10, el: 16, dist: 31 }, lit: 'camilla', look: {}, scene: 'latium',
    fig: "Camilla trên ngọn lúa",
  },
  {
    kicker: '5.5', title: "Câu chuyện về Camilla", sub: "Aeneid 11.532–594",
    body: `
      <p class="lede">As Camilla rides into battle, Diana tells her nymph Opis the story of the girl’s childhood: why the goddess loves her, and why she will die.</p>
      <p>Her father Metabus, driven from the town of Privernum, fled with his infant daughter through enemies until the flooding river Amasenus blocked his way. Afraid to swim with her, he tied her to his spear:</p>
      ${poem(11, 556, 563, "giữ thăng bằng nó trong bàn tay phải khổng lồ, ông nói với bầu trời như vầy: “Hỡi nữ thần nhân từ, người chăm sóc rừng cây, thiếu nữ con của Latona, chính ta, cha của nàng, xin hiến cô bé này cho ngài làm người hầu; cầm vũ khí của ngài trước tiên, nàng bay qua không trung chạy trốn kẻ thù như một người cầu khẩn. Xin hãy nhận nàng, hỡi nữ thần, như của ngài, nàng đang được phó thác cho những làn gió bất định.” Ông nói xong, và với cánh tay kéo lại, ông phóng ngọn lao xoay tít: nước vang tiếng, và trên dòng sông chảy xiết, Camilla tội nghiệp bay qua trên ngọn lao rít gió.")}
      <p>The figure follows the throw: the spear (red) arcs over the river with the child bound to it, and Metabus swims after it. Line 563 scans:</p>
      ${scanned('11.563')}
      <p>Look at ${la('infelix')} (563): the poet’s pity, looking ahead to her death. Diana’s story explains Camilla’s strangeness: raised in the wild on a mare’s milk, armed with a javelin as soon as she could walk, she wore a tiger skin instead of gold and a long robe, and refused every mother in Etruria who wanted her as a daughter-in-law, ${la("sola contenta Diana")} (582), content with Diana alone.</p>
      <p>Diana ends by grieving and promising revenge: whoever wounds Camilla’s sacred body will pay with his blood, ${la("Tros Italusque")}, Trojan or Italian (592). The gods take sides, but even Diana cannot stop fate (${la("fatis urgetur acerbis")}, 587).</p>`,
    cam: { target: [ST.camilla, 2.4, 0], az: 0, el: 26, dist: 40 }, lit: 'javelin', look: {}, scene: 'camilla',
    fig: "Qua sông Amasenus",
  },
  {
    kicker: '5.6', title: "Số phận của người Troy được quyết định", sub: "Aeneid 12.791–796, 803–812, 818–828",
    body: `
      <p class="lede">Trước cuộc đấu cuối cùng, Jupiter chấm dứt cuộc chiến của Juno. Bà nhượng bộ, với một điều kiện, và bài thơ quyết định Rome sẽ là gì.</p>
      ${poem(12, 803, 806, "Đã đến hồi kết. Ngươi đã có thể đuổi người Troy trên đất liền hay sóng nước, nhóm lên một cuộc chiến không thể nói thành lời, làm nhục một ngôi nhà và trộn lời ca cưới với nỗi đau: ta cấm ngươi cố làm thêm.")}
      <p>Juno chịu nhượng (${la("cedo equidem")}, 818), và xin một điều ${la("pro Latio … pro maiestate tuorum")}, vì Latium và vì sự vĩ đại của chính dân tộc Jupiter:</p>
      ${poem(12, 823, 828, "đừng ra lệnh cho người Latin bản địa đổi tên cổ xưa của họ, cũng đừng bắt họ thành người Troy và gọi là Teucri, cũng đừng bắt họ đổi ngôn ngữ hay thay y phục. Hãy để có Latium, hãy để có các vua Alba qua bao thế kỷ, hãy để có một dòng giống La Mã hùng mạnh nhờ lòng dũng cảm của nước Ý: Troy đã sụp đổ, và hãy để nó mãi sụp đổ, cùng với tên của nó.")}
      <p>Hình cho thấy cuộc mặc cả: các thẻ xanh ở lại (Latium, các vua Alba, dòng giống La Mã, lòng dũng cảm của nước Ý); các thẻ đỏ chìm xuống (tên của Troy, tên của dân Troy, ngôn ngữ và y phục của họ). <b>Anaphora</b> của ${la("sit … sint … sit")} dựng nên Rome bằng ba điều ước; dòng cuối lặp lại ${la("occidit, occideritque")} để chôn vùi Troy mãi mãi. Jupiter đồng ý (các dòng 834–840, ngoài các dòng bắt buộc): người Troy sẽ bị hòa nhập, và người La Mã sẽ nói tiếng Latin.</p>
      <p>Đây là câu trả lời của bài thơ cho ${la("genus unde Latinum")} trong phần mở đầu (1.6): Rome có nguồn gốc Troy và mang tên, ngôn ngữ cùng tính cách của nước Ý, và Juno, nữ thần của Carthage, đã được hòa giải với điều đó.</p>`,
    cam: { target: [ST.bargain - 3, 0.6, 0], az: 0, el: 40, dist: 28 }, lit: 'keep', look: {}, scene: 'bargain',
    fig: "Điều gì ở lại và điều gì sụp đổ",
  },
  {
    kicker: '5.7', title: "Cuộc đấu cuối cùng", sub: "Aeneid 12.919–952",
    body: `
      <p class="lede">Bài thơ kết thúc với Aeneas đứng trên Turnus bại trận đang van xin tha mạng. Điều ông làm, và vì sao, là khoảnh khắc được tranh luận nhiều nhất trong văn học Latin.</p>
      ${poem(12, 919, 921, "Khi Turnus do dự, Aeneas vung ngọn giáo định mệnh, chọn thời cơ bằng đôi mắt, và dồn cả thân mình phóng nó từ xa.")}
      <p>Ngọn giáo bay ${la("atri turbinis instar")}, như một cơn lốc đen, xuyên qua vành chiếc khiên bảy lớp và qua đùi ông (hình, với ${M.LAYERS} lớp của chiếc khiên). Turnus khuỵu một gối. Ông xin lòng thương, hoặc ít nhất là thi thể ông được trả về cho cha: ${la("vicisti … tua est Lavinia coniunx, ulterius ne tende odiis")}, “ngươi đã thắng … Lavinia là vợ ngươi; đừng đẩy lòng thù hận đi xa hơn” (936–938).</p>
      <p>Aeneas do dự, và lời nói ấy bắt đầu lay chuyển ông. Rồi ông thấy dải thắt lưng của Pallas trên vai Turnus (đỏ): dải đeo kiếm Turnus lấy từ chàng Pallas trẻ tuổi, người Aeneas đã hứa bảo vệ, khi giết chàng ở Quyển 10.</p>
      ${poem(12, 945, 952, "Ông, sau khi mắt ông uống cạn những dấu nhắc về nỗi đau man rợ và chiến lợi phẩm, bị cơn thịnh nộ châm lửa và khủng khiếp trong cơn giận: “Ngươi, khoác chiến lợi phẩm của người thân ta, lại định thoát khỏi tay ta sao? Pallas, chính Pallas hiến tế ngươi bằng vết thương này và lấy sự trừng phạt từ máu tội lỗi của ngươi.” Nói vậy, ông vùi thanh kiếm vào ngực trước mặt, rực cháy; và tứ chi Turnus rã rời vì lạnh, và sinh mạng ông, với một tiếng rên, uất hận bay xuống cõi bóng tối.")}
      ${scanned('12.952')}
      <p>Hãy đọc bằng chứng theo cả hai chiều. Chống lại Aeneas: ${la("furiis accensus et ira terribilis")}, ngôn ngữ của <i>furor</i>, điều bài thơ đã lên án ở những người khác; và ${la("parcere subiectis")} của Anchises. Cho ông: ${la('pietas')} đối với Pallas và cha chàng là Evander, một bổn phận trả thù. Dòng 951 lặp lại những lời mô tả chính Aeneas trong cơn bão, ${la("solvuntur frigore membra")} (1.92): bài thơ kết thúc nơi nó bắt đầu, với tứ chi của một người rã ra vì sợ hãi. Và từ cuối cùng là ${la('umbras')}.</p>`,
    cam: { target: [ST.duel - 2, 2.2, 0], az: 14, el: 12, dist: 34 }, lit: 'belt', look: {}, scene: 'duel',
    fig: "Dải thắt lưng của Pallas",
  },
];

export const PLATES = {
  road: { text: "Hành trình của người Troy trong Quyển 4 đến 7: Carthage, Sicily, Cumae (lối vào âm phủ), sông Tiber.", facts: () => [['places', String(M.PLACES.length)]] },
  places: { text: "Các địa điểm của Quyển 4 đến 12: xanh cho người Ý trong cuộc chiến, đỏ cho nơi người Troy đổ bộ.", facts: () => M.PLACES.map(p => [p.name, `Quyển ${p.book}`]) },
  towers: { text: "Những tháp của Carthage, khởi công rồi bỏ dở trong khi nữ hoàng đang yêu (4.86-88).", facts: () => [['4.86', "non coeptae adsurgunt turres"]] },
  crane: { text: "Chiếc cần cẩu, cao ngang trời, nằm yên: “pendent opera interrupta” (4.88-89).", facts: () => [['4.89', "aequataque machina caelo"]] },
  youth: { text: "Các chàng trai không còn luyện tập chiến đấu hay xây hải cảng và thành lũy (4.86-88).", facts: () => [] },
  fama: { text: "Fama: lúc đầu nhỏ bé, nó lớn lên khi đi cho đến khi đầu chạm mây (4.175-177).", facts: () => [['4.173', M.PATTERN['4.173'] + ' + ¯ ×'], ['4.181', M.PATTERN['4.181'] + ' + ¯ ×']] },
  eyes: { text: "Có bao nhiêu lông thì có bấy nhiêu mắt, lưỡi, miệng và tai (4.181-183). Hình chỉ cho xem một phần.", facts: () => [["mắt được hiển thị", String(M.EYES)], ["lưỡi được hiển thị", String(M.TONGUES)]] },
  cities: { text: "Nó ngồi trên mái nhà và các tháp cao và làm các thành phố lớn kinh hoàng (4.186-187).", facts: () => [] },
  didoSpeech: { text: "Bài nói của Dido, 4.305-330, mỗi dòng một thanh. Đỏ: các dòng có câu hỏi.", facts: () => [['lines', String(M.DIDO_SP.length)], ['questions', String(M.QUESTIONS.length)]] },
  aeneasSpeech: { text: "Lời đáp của Aeneas, 4.333-361. Xanh: các dòng viện dẫn số phận, các thần hoặc nước Ý.", facts: () => [['lines', String(M.AEN_SP.length)], ["những lời cuối", "Italiam non sponte sequor"]] },
  grove: { text: "Khu rừng của những người chết vì tình, trong Cánh đồng Thương tiếc (6.440-444).", facts: () => [] },
  sychaeus: { text: "Sychaeus, người chồng đầu của Dido, người “đáp lại tình yêu của nàng” (6.474).", facts: () => [] },
  didoShade: { text: "Bóng Dido quay đi không nói một lời, cứng như đá lửa hay tảng đá Marpesia (6.469-471).", facts: () => [['6.469', M.PATTERN['6.469'] + ' + ¯ ×']] },
  aeneasShade: { text: "Aeneas khóc và van nài: “invitus, regina, tuo de litore cessi” (6.460).", facts: () => [] },
  moon: { text: "Phép so sánh: như người ta thấy, hoặc tưởng mình đã thấy, vầng trăng non mọc qua mây (6.453-454).", facts: () => [] },
  parade: { text: "Linh hồn của những người La Mã tương lai, từ Romulus đến Augustus (6.756-886).", facts: () => [['shown', M.PARADE.join(', ')]] },
  augustus: { text: "Augustus Caesar, divi genus, người sẽ lập lại một thời hoàng kim (6.791-794).", facts: () => [['6.792', "Augustus Caesar, divi genus"]] },
  anchises: { text: "Anchises chỉ cho con trai những người La Mã sắp ra đời từ một gò đất dưới âm phủ (6.752-755).", facts: () => [] },
  artes: { text: "Các nghệ thuật của Rome: cai trị các dân tộc, áp đặt một lề thói cho hòa bình, tha kẻ bại trận, đánh gục kẻ kiêu ngạo (6.851-853).", facts: () => [['6.851', M.PATTERN['6.851'] + ' + ¯ ×'], ['6.853', M.PATTERN['6.853'] + ' + ¯ ×']] },
  turnus: { text: "Turnus, vua người Rutuli, mũ trụ gắn Chimaera và khiên có hình Io (7.783-792).", facts: () => [] },
  field: { text: "Bông lúa chưa gặt nàng chạy qua mà không làm đau bông non (7.808-809).", facts: () => [] },
  camilla: { text: "Camilla, thủ lĩnh người Volsci: một chiến binh, không phải người quay len (7.803-807).", facts: () => [] },
  amasenus: { text: "Sông Amasenus dâng lũ, chặn đường chạy trốn của Metabus (11.547-549).", facts: () => [] },
  metabus: { text: "Metabus, vị vua bị lưu đày của Privernum, bơi theo con gái (11.539-566).", facts: () => [] },
  javelin: { text: "Ngọn giáo, với đứa trẻ được bọc trong vỏ cây bần và buộc vào giữa (11.552-555).", facts: () => [['11.563', M.PATTERN['11.563'] + ' + ¯ ×']] },
  vow: { text: "Metabus hiến con gái cho Diana làm người hầu của nữ thần (11.557-560).", facts: () => [] },
  keep: { text: "Điều Juno xin giữ lại: tên, ngôn ngữ và y phục của người Latin, các vua Alba, một dòng giống La Mã mạnh nhờ lòng dũng cảm của nước Ý (12.823-827).", facts: () => M.KEEP.map(w => ['stays', w]) },
  lose: { text: "Điều sụp đổ: “occidit, occideritque sinas cum nomine Troia” (12.828).", facts: () => M.LOSE.map(w => ['falls', w]) },
  aeneasDuel: { text: "Aeneas, người do dự, rồi thấy dải thắt lưng (12.938-946).", facts: () => [] },
  turnusDuel: { text: "Turnus quỳ một gối, một kẻ cầu xin (12.926-938).", facts: () => [] },
  shield: { text: "Chiếc khiên bảy lớp mà ngọn giáo xuyên qua (12.924-925).", facts: () => [['layers', String(M.LAYERS)]] },
  spearDuel: { text: "Ngọn giáo bay như một cơn lốc đen (12.923-924).", facts: () => [] },
  belt: { text: "Dải thắt lưng của Pallas, người bị Turnus giết ở Quyển 10. Thấy nó, Aeneas giết Turnus (12.941-950).", facts: () => [['12.952', M.PATTERN['12.952'] + ' + ¯ ×']] },
};
