// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library, pliny.ep6, ep7, ep10); every English translation is written
// for Atlas, literal enough to check word by word, and says so. Numbers come from model.js.
import * as M from './model.js';
import { ST, geoAt } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Bản dịch viết cho Atlas.";
const n0 = n => n.toLocaleString('en-US');
// sections a-b of a letter as a prose passage with section numbers, then an Atlas translation
const prose = (l, a, b, en) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${M.sec(l, a, b).map(x => `<sup>${x.n}</sup> ${x.text}`).join(' ')}</blockquote>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(`Pliny, <i>Letters</i> ${l}.${a}${b > a ? `–${b}` : ''} (The Latin Library). ${AT}`)}`;
const la = t => `<span class="la"><i>${t}</i></span>`;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Pliny: những bóng ma, Trajan và Calpurnia", sub: "Thư 7.27, 10.5–7, 10.37, 10.90, 6.4 và 6.7",
    body: `
      <p class="lede">Pliny the Younger published nine books of letters to his friends, and a tenth book of letters to and from the emperor Trajan was published with them. This chapter reads the rest of his required letters: a ghost story, three pieces of government business, and two love letters.</p>
      <p>Pliny (61–c. 113 CE) was a lawyer, senator and consul. Near the end of his life Trajan sent him to govern <b>Bithynia-Pontus</b> (red on the map), on the south shore of the Black Sea, from ${M.GOVERNOR[0]} to ${M.GOVERNOR[1]} CE. From there he wrote to Trajan about everything: buildings, fires, money, Christians, and favors for his friends. Trajan answered, briefly.</p>
      <p>The letters move around the Roman world: Athens and Carthage in the ghost letter (7.27), Nicomedia and Sinope in the letters on aqueducts (10.37, 10.90), Alexandria in the letters on his doctor’s citizenship (10.5–7), and Campania, where his wife Calpurnia was recovering, in the letters to her (6.4, 6.7).</p>
      <p>As in Unit 2, read them as <b>literary</b> letters: Pliny revised and published his own correspondence. Even a request to the emperor is shaped to show its writer as loyal, careful and grateful, and a ghost story is shaped as a philosophical question to a learned friend.</p>
      <p>This is CED Unit 3. Its Reading 3.3 is a Teacher’s Choice prose reading; the first chapter of this book reads prose at sight.</p>`,
    cam: { target: geoAt(23, 38.5, 0), az: 0, el: 64, dist: 60 }, lit: 'province', look: {}, scene: 'map',
    fig: "Các địa điểm trong các lá thư",
  },
  {
    kicker: '3.1', title: "Ma có tồn tại không? Curtius Rufus", sub: "Thư 7.27.1–4",
    body: `
      <p class="lede">Pliny writes to his friend Sura with a question: do ghosts (${la('phantasmata')}) have their own form and power, or do they take shape only from our fear?</p>
      ${prose('7.27', 1, 1, "Sự nhàn rỗi cho tôi cơ hội để học và cho bạn cơ hội để dạy. Vì vậy tôi rất muốn biết bạn có nghĩ rằng ma tồn tại và có hình dạng riêng và một sức mạnh thần thánh nào đó, hay rằng chúng, rỗng tuếch và không có thật, thành hình từ nỗi sợ của chúng ta.")}
      <p>His first evidence is a story about Curtius Rufus, a man who later rose to govern Africa. When he was still poor and unknown, walking in a colonnade at dusk, a woman’s figure appeared to him, larger and lovelier than human:</p>
      ${prose('7.27', 2, 3, "Bà nói với người đàn ông đang kinh hãi rằng bà là Africa, báo trước tương lai: ông sẽ đến Rome và giữ các chức vụ, và thậm chí sẽ trở lại chính tỉnh ấy với quyền lực cao nhất, và chết ở đó. Mọi điều đều ứng nghiệm.")}
      <p>The figure follows the prophecy: the towering figure (blue) and the four things she foretold (red), each fulfilled: ${la("Facta sunt omnia")}. When Curtius later fell ill in Africa, he judged the future by the past and gave up hope, though none of his people despaired.</p>
      <p>Look at the grammar of a prophecy: <b>indirect statement</b> after ${la('dixit')}, with future infinitives: ${la('iturum')} (= ${la("iturum esse")}), ${la('gesturum')}, ${la('reversurum')}, ${la('moriturum')}. Omens and portents mattered to Romans; Pliny presents them as evidence to be weighed.</p>`,
    cam: { target: [ST.africa + 1.6, 3, 0], az: 0, el: 12, dist: 51 }, lit: 'prophecy', look: {}, scene: 'africa',
    fig: "Africa báo trước tương lai của ông",
  },
  {
    kicker: '3.1', title: "Ngôi nhà ma ở Athens", sub: "Thư 7.27.5–8",
    body: `
      <p class="lede">Câu chuyện thứ hai đáng sợ hơn, Pliny nói: một ngôi nhà ở Athens không ai ở nổi.</p>
      ${prose('7.27', 5, 5, "Ở Athens có một ngôi nhà rộng rãi và thoáng đãng, nhưng khét tiếng và chết chóc. Trong sự im lặng của đêm, có tiếng sắt, và nếu lắng nghe kỹ hơn, tiếng xiềng xích lẻng kẻng, lúc đầu từ xa hơn, rồi từ gần: chẳng bao lâu một bóng ma hiện ra, một ông già gầy mòn và bẩn thỉu, râu dài, tóc dựng đứng; ông đeo và rung những cùm ở chân và xiềng ở tay.")}
      <p>Ngôi nhà được rao bán hoặc cho thuê với giá thấp đáng ngờ, và triết gia <b>Athenodorus</b> (màu đỏ trong hình vẽ) vẫn nhận nó, ${la("immo tanto magis")}, thậm chí càng hơn. Ông cho đặt một chiếc đi văng ở phía trước nhà, xin bảng viết, bút và đèn, cho người của mình vào các phòng trong, và viết, để một đầu óc trống rỗng không bịa ra nỗi sợ.</p>
      ${prose('7.27', 8, 8, "Lúc đầu, như mọi nơi, là sự im lặng của đêm; rồi sắt bị đập, xiềng xích bị lay động. Ông không ngẩng mắt, không đặt bút xuống, mà rèn lòng và đóng chặt nó trước đôi tai. Rồi tiếng ồn to dần, tiến lại gần hơn, lúc như ở ngưỡng cửa, lúc như ở bên trong. Ông ngoái lại, thấy và nhận ra hình bóng đã được mô tả cho ông.")}
      <p>Hãy để ý các <b>nguyên mẫu lịch sử</b> (historical infinitives) (${la("concuti, moveri, tollere, remittere, offirmare, crebrescere, adventare")}): nguyên mẫu được dùng như động từ chính để khiến hành động dồn dập. Và cách âm thanh tăng dần: ${la("longius primo, deinde e proximo")}, ${la("iam ut in limine, iam ut intra limen")}. Pliny kể chuyện ma đúng như cách nên kể, từ từ tiến lại gần.</p>
    `,
    cam: { target: [ST.house - 1, 1, 0], az: 0, el: 52, dist: 36 }, lit: 'athenodorus', look: {}, scene: 'house',
    fig: "Athenodorus bên bảng viết",
  },
  {
    kicker: '3.2', title: "Hồn ma dẫn đường", sub: "Thư 7.27.9–11",
    body: `
      <p class="lede">Hồn ma vẫy gọi; Athenodorus ra hiệu bảo nó chờ và vẫn tiếp tục viết. Khi nó rung xiềng trên đầu ông, ông cầm đèn và đi theo.</p>
      ${prose('7.27', 9, 11, "Nó đứng và vẫy ngón tay như người đang gọi. Ông đáp lại bằng cách ra hiệu bằng tay bảo nó chờ một chút và lại cúi xuống tấm sáp và bút của mình. Nó rung xiềng trên đầu người đang viết. Ông ngoái lại: nó lại vẫy như trước, và không chần chừ ông cầm đèn đi theo. Nó đi với bước chậm, như nặng trĩu xiềng xích. Sau khi nó rẽ vào sân trong của ngôi nhà, nó đột ngột biến mất và bỏ lại người đồng hành. Bị bỏ lại, ông nhổ cỏ và lá và đặt lên chỗ ấy làm dấu. Hôm sau ông đến gặp các quan và khuyên họ ra lệnh đào chỗ đó lên. Người ta tìm thấy xương, bị xiềng và quấn vào nhau, mà thân thể, bị thời gian và đất làm mục, đã để trơ ra và bị ăn mòn trong xiềng; chúng được gom lại và chôn bằng tiền công. Sau khi các linh hồn được yên nghỉ đúng nghi thức, ngôi nhà không còn bị họ quấy nữa.")}
      <p>Hình vẽ theo sát cuộc đi: hồn ma (màu xanh) dẫn từ phía trước nhà đến sân trong, biến mất, và hài cốt được đào lên. Câu chuyện xoay quanh một niềm tin của người La Mã: người chết không được chôn cất đàng hoàng thì không thể yên nghỉ (${la("rite conditis manibus")}, khi các linh hồn đã được chôn đúng nghi thức). Sự bình tĩnh của Athenodorus chính là điểm mấu chốt: một triết gia đối diện nỗi kinh hoàng bằng lý trí, và giải quyết nó.</p>
      <p>Ngữ pháp cần để ý: <b>ablative absolute</b> (${la("rite conditis manibus")}); các phân từ hợp với danh từ của chúng qua cả câu (${la("ossa inserta catenis et implicita")}); và sự chuyển giữa hoàn thành và hiện tại sinh động (${la("stabat … significat … insonabat … respicit")}).</p>
    `,
    cam: { target: [ST.house + 0.6, 1, 0], az: 10, el: 48, dist: 39 }, lit: 'area', look: {}, scene: 'house',
    fig: "Từ phòng trước đến sân trong",
  },
  {
    kicker: '3.2', title: "Những lần bị cắt tóc, và một hiểm nguy thoát được", sub: "Thư 7.27.12–16",
    body: `
      <p class="lede">Pliny ends with something he can vouch for himself: twice, in his own household, someone woke to find his hair cut in the night.</p>
      ${prose('7.27', 12, 12, "Và những điều này tôi tin theo lời những người khẳng định chúng; điều này tôi có thể khẳng định với người khác. Tôi có một người được giải phóng, không phải kẻ vô học. Em trai của anh ta đang ngủ cùng giường với anh. Anh dường như thấy có ai ngồi trên đi văng, đưa lưỡi dao đến đầu anh và thậm chí cắt cả tóc ngay trên đỉnh đầu. Khi trời sáng, chính anh bị cạo quanh đỉnh đầu, và tóc được thấy nằm đó.")}
      <p>A short time later a slave boy sleeping with the others in the pages’ quarters says two figures in white tunics came in through the windows, cut his hair and left. Nothing followed, says Pliny, except perhaps that he was not put on trial, as he would have been if Domitian, under whom this happened, had lived longer: a charge against him was found in Domitian’s desk. Since defendants let their hair grow, the cutting may have been a sign that the danger had passed.</p>
      <p>Domitian (emperor 81–96 CE) executed several senators; Pliny’s letters often look back on his reign as a time of terror. The letter ends where it began, with a request: ${la("Proinde rogo, eruditionem tuam intendas")}, “so I ask you to apply your learning,” and to argue both sides if he likes, but to come down on one, ${la("ne me suspensum incertumque dimittas")}, “so that you do not send me away doubtful and uncertain.”</p>
      <p><i>On the exam:</i> the structure of 7.27 is a good short-essay topic: a question, three stories ordered from report to personal experience, and a return to the question.</p>`,
    cam: { target: [ST.hair + 1.2, 0.8, 0], az: 0, el: 40, dist: 27 }, lit: 'hair', look: {}, scene: 'hair',
    fig: "Tóc bị cắt trong đêm",
  },
  {
    kicker: '3.4', title: "Cầu dẫn nước cho Nicomedia và Sinope", sub: "Thư 10.37 và 10.90",
    body: `
      <p class="lede">As governor, Pliny found cities wasting money on public works. Nicomedia, his capital, had paid for two aqueducts and had no water.</p>
      ${prose('10.37', 1, 2, "Thưa ngài, người dân Nicomedia đã chi 3,318,000 sesterce cho một cầu dẫn nước; nó bị bỏ dở và thậm chí bị phá; lại chi 200,000 cho một cầu dẫn nước khác. Cái này cũng bị bỏ, và cần thêm chi phí mới để những người đã phung phí nhiều tiền như vậy có nước. Tự tôi đã đến một mạch nước rất trong, từ đó có vẻ nước nên được dẫn về, như đã thử lúc đầu, bằng một công trình vòm, để nó không chỉ đến các khu bằng phẳng và thấp của thành phố. Rất ít vòm còn đứng; một số cũng có thể được dựng lên bằng đá đẽo lấy từ công trình trước; một phần, tôi nghĩ, sẽ phải làm bằng gạch, vì cách đó vừa dễ hơn vừa rẻ hơn.")}
      <p>The figure builds Pliny’s plan: water from a spring on high ground, carried on arches (${la("arcuato opere")}) so it can reach the high parts of the city. ${M.STANDING} arches still stand in squared stone; the rest rise again in brick (red), ${la("et facilius et vilius")}. Read the sums as editors read Pliny’s barred numerals: ${n0(M.NICO.first)} sesterces and ${n0(M.NICO.second)} more, ${n0(M.NICO_TOTAL)} in all, for nothing. He asks Trajan to send an ${la('aquilex')} (water engineer) or an ${la('architectus')} so it doesn’t happen again, and closes with flattery: the work’s usefulness and beauty would be worthy of Trajan’s age (Trajan’s building programs).</p>
      ${prose('10.90', 1, 2, "Thưa ngài, người dân Sinope đang thiếu nước; có vẻ có thể dẫn nước tốt và dồi dào từ cột mốc thứ mười sáu. Tuy nhiên, ngay tại nguồn có một nơi dài hơn một nghìn bước một chút, đáng ngờ và mềm, mà tôi đã tạm ra lệnh thăm dò với chi phí nhỏ, xem nó có thể chịu và đỡ công trình không. Tiền do sự chăm lo của chúng tôi quyên góp sẽ không thiếu, nếu ngài, thưa ngài, ban loại công trình này cho sức khỏe và niềm vui của một thuộc địa đang rất khát.")}
      <p>The numbers: water from the ${M.SINOPE_MILES}th milestone, ${M.SINOPE_MILES} Roman miles (a mile is ${n0(M.MILE_PACES)} paces, a pace ${M.PACE_FT} Roman feet), and a stretch of soft ground of a little over ${n0(M.SOFT_PACES)} paces. Pliny is careful: he tests the ground ${la("modico impendio")}, at small cost, before asking. Compare the tone of the two letters: Nicomedia’s waste is criticized; Sinope is ${la("valde sitientis coloniae")}, a very thirsty colony.</p>`,
    cam: { target: [ST.aqueduct - 1, 3, 0], az: -14, el: 14, dist: 51 }, lit: 'arches', look: {}, scene: 'aqueduct',
    fig: "Các vòm bằng đá và gạch",
  },
  {
    kicker: '3.5', title: "Quyền công dân cho thầy thuốc của Pliny", sub: "Thư 10.5, 10.6 và 10.7",
    body: `
      <p class="lede">Pliny asks Trajan to make his doctor a Roman citizen, discovers he has done it in the wrong order, and asks again.</p>
      ${prose('10.5', 1, 2, "Năm ngoái, thưa ngài, bị một cơn bệnh rất nặng làm khổ đến mức nguy hiểm tính mạng, tôi đã mời một thầy thuốc; vì sự chăm sóc và tận tâm của ông, tôi chỉ có thể đáp lại bằng lòng biết ơn tương xứng nhờ ân huệ khoan dung của ngài. Vì vậy tôi xin ngài ban cho ông quyền công dân La Mã. Vì ông là người ngoại quốc, được một phụ nữ ngoại quốc giải phóng. Ông tên là Harpocras; nữ chủ cũ của ông là Thermuthis, con gái của Theon, đã mất từ lâu.")}
      <p>Trajan grants it. Then the problem (10.6): when Pliny sent Harpocras’s age and property, experts told him that, as an <b>Egyptian</b>, Harpocras should first have received <b>Alexandrian citizenship</b>, and only then Roman. Pliny admits his ignorance (he thought there was no difference between Egyptians and other foreigners) and asks for both. Trajan replies (10.7):</p>
      ${prose('10.7', 1, 1, "Tôi đã quyết định, theo tập quán của các hoàng đế, không dễ dàng ban quyền công dân Alexandria. Nhưng vì bạn đã xin được quyền công dân La Mã cho Harpocras, thầy thuốc của bạn, tôi không nỡ từ chối cả yêu cầu này của bạn. Bạn sẽ phải cho tôi biết ông ấy đến từ quận nào, để tôi có thể gửi bạn một lá thư cho người bạn của tôi là Pompeius Planta, tổng trấn Ai Cập.")}
      <p>The figure shows the steps: a freedman of a foreign (non-citizen) patroness, then Alexandrian citizen (blue), then Roman citizen (red). Citizenship brought rights: a legal trial, the vote, office for men. Manumission could lead to it; most enslaved people were never freed. The letters are also a picture of <b>patronage</b>: Pliny repays his doctor with the emperor’s favor, and Trajan grants what Pliny asks because it is Pliny who asks.</p>`,
    cam: { target: [ST.ladder, 2, 0], az: -10, el: 14, dist: 39 }, lit: 'steps', look: {}, scene: 'ladder',
    fig: "Alexandria trước, rồi đến La Mã",
  },
  {
    kicker: '3.6', title: "Thư gửi Calpurnia", sub: "Thư 6.4 và 6.7",
    body: `
      <p class="lede">Pliny’s wife Calpurnia, much younger than he, has gone to Campania to recover from an illness. He cannot go with her.</p>
      ${prose('6.4', 4, 5, "Nhưng giờ đây ý nghĩ về cả sự vắng mặt lẫn bệnh tình của em khiến anh kinh hãi bằng một nỗi lo âu bất định và đủ loại. Anh sợ mọi thứ, anh tưởng tượng mọi thứ, và, như bản tính của những người sợ hãi, anh bịa ra chính những điều anh sợ nhất. Vì vậy anh càng tha thiết xin em hãy lo cho nỗi sợ của anh bằng một hoặc thậm chí hai lá thư mỗi ngày. Vì anh sẽ bình tâm hơn khi đọc, và ngay khi đọc xong anh sẽ lại sợ.")}
      <p>Look at the style of feeling: the <b>parallelism</b> and <b>anaphora</b> of ${la("Vereor omnia, imaginor omnia")}; the paradox that ends the letter, calm only while reading, afraid again once he has read (${la("Ero enim securior dum lego, statimque timebo cum legero")}), with the future perfect ${la('legero')}.</p>
      ${prose('6.7', 1, 3, "Em viết rằng em không phải chịu tác động vừa phải bởi sự vắng mặt của anh và em có một niềm an ủi, rằng thay vì anh, em cầm những quyển sách của anh, và thường còn đặt chúng vào chỗ của anh. Anh vui vì em nhớ chúng ta, vui vì em nghỉ ngơi nhờ những niềm an ủi này; còn anh thì đọc đi đọc lại thư của em và cầm chúng trong tay hết lần này đến lần khác như thể mới. Nhưng anh càng bị thiêu đốt bởi nỗi khao khát em: vì khi thư của một người đã có nhiều ngọt ngào như vậy, thì lời nói chuyện của nàng duyên dáng biết bao! Dù vậy, hãy viết nhiều nhất có thể, mặc dù điều này làm anh vui đến mức nó hành hạ anh.")}
      <p>In the figure, letters cross between them, red from Pliny and blue from Calpurnia: he asks for up to ${M.PER_DAY} a day. In 6.7 she holds his books (${la("libellos meos")}) in his place. Notice the tender diminutive ${la('corpusculo')} (6.4.2) and the closing paradox ${la("ita me delectet ut torqueat")}, a <b>result clause</b>: it delights him so much that it torments him.</p>
      <p>These are also published letters, and they show Pliny as a devoted husband, an ideal Roman marriage of affection. The CED asks you to think about Roman women’s lives here: what do we learn about Calpurnia only through what he says?</p>`,
    cam: { target: [ST.letters, 2.4, 0], az: 0, el: 14, dist: 45 }, lit: 'epistulae', look: {}, scene: 'letters',
    fig: "Những lá thư qua lại",
  },
];

export const PLATES = {
  province: { text: "Bithynia-Pontus, tỉnh của Pliny ở bờ nam Hắc Hải, nay thuộc Thổ Nhĩ Kỳ.", facts: () => [['governor', `${M.GOVERNOR[0]}-${M.GOVERNOR[1]} CN`]] },
  places: { text: "Các địa điểm trong các lá thư: Rome (Trajan), Nicomedia và Sinope (cầu dẫn nước), Athens và Carthage (7.27), Alexandria (Harpocras).", facts: () => M.PLACES.map(p => [p.name, p.role]) },
  curtius: { text: "Curtius Rufus, nghèo và vô danh khi hình dáng ấy hiện ra, sau này là thống đốc châu Phi.", facts: () => [] },
  africa: { text: "Hình dáng ấy: “Africam se futurorum praenuntiam dixit”, bà nói bà là Africa, báo trước tương lai.", facts: () => [] },
  prophecy: { text: "Những điều bà báo trước, lần lượt ứng nghiệm: “Facta sunt omnia.”", facts: () => M.PROPHECY.map((p, k) => [String(k + 1), p]) },
  house: { text: "Ngôi nhà ở Athens, nhìn từ trên: các phòng quanh một sân trong.", facts: () => [] },
  area: { text: "Sân trong nơi hồn ma biến mất và hài cốt được tìm thấy.", facts: () => [] },
  athenodorus: { text: "Triết gia Athenodorus, viết để đầu óc không bịa ra nỗi sợ (7.27.7).", facts: () => [] },
  ghost: { text: "Idolon: một ông già bị xiềng, vẫy gọi bằng ngón tay.", facts: () => [['beckons', String(M.BECKONS)]] },
  sleepers: { text: "Em trai của người được giải phóng và cậu bé nô lệ, mỗi người bị cắt tóc trong đêm (7.27.12-13).", facts: () => [] },
  hair: { text: "Mái tóc bị cắt, được tìm thấy lúc bình minh (7.27.12-13).", facts: () => [] },
  scrinium: { text: "Bàn làm việc của Domitian, nơi tìm thấy một bản cáo trạng chống lại Pliny (7.27.14).", facts: () => [] },
  spring: { text: "Mạch nước trong, đủ cao để nước chảy tới khu thượng thành.", facts: () => [] },
  arches: { text: "Các vòm: một vài vòm còn đứng bằng đá đẽo, phần còn lại sẽ xây bằng gạch, dễ hơn và rẻ hơn (10.37.2).", facts: () => [['standing', String(M.STANDING)], ['spent', `${n0(M.NICO_TOTAL)} sesterces`]] },
  channel: { text: "Máng dẫn nước trên đỉnh các vòm chuyển nước đi.", facts: () => [["Sinope", `${M.SINOPE_MILES} miles`]] },
  steps: { text: "Con đường của Harpocras: được một phụ nữ ngoại quốc giải phóng, rồi thành công dân Alexandria, rồi công dân La Mã.", facts: () => M.STEPS.map(t => [t.note, t.name]) },
  harpocras: { text: "Harpocras, thầy thuốc của Pliny (iatraliptes), một người Ai Cập được giải phóng.", facts: () => [] },
  pliny: { text: "Pliny, bị công việc giữ lại ở Rome.", facts: () => [] },
  calpurnia: { text: "Calpurnia, đang hồi phục ở Campania.", facts: () => [] },
  epistulae: { text: "Những lá thư qua lại: ông xin một hoặc thậm chí hai lá mỗi ngày (6.4.5).", facts: () => [["một ngày", `tới ${M.PER_DAY}`]] },
  libelli: { text: "Những quyển sách của ông, mà bà cầm thay ông (6.7.1).", facts: () => [] },
};
