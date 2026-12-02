// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Steps and counts come from model.js. Every quotation is verbatim from the public-domain text fetched
// from the URL in the comment beside it; drafts and examples marked as written for Atlas are ours.
import * as M from './model.js';
import { ST } from './world.js';

// a passage set off from the text, with its source
const q = (t, who) => `<blockquote style="margin: 14px 0; border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.45 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></blockquote>`;
// an Atlas-written example, set off the same way but marked as ours
const ex = (t, who = "do Atlas soạn") => q(t, who);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const C = M.COMPONENTS, CX = M.CONTEXTS;

export const PAGES = [
  {
    kicker: "Chương 1", title: "Tình huống tu từ", sub: "người viết, thính giả, exigence, mục đích",
    body: `
      <p class="lede">No one writes into a vacuum. Something happens, someone decides to answer it, and they shape what they say for the particular people who will read or hear it.</p>
      <p>The figure is that idea as a paper diorama. A red spark, the <b>exigence</b>, sets it off. The <b>writer</b> at the desk produces a <b>message</b>, a sheet that travels toward a ring, the <b>purpose</b>, and on to an <b>audience</b> of pawns, who turn to face it. All of it stands on a floor: the <b>context</b>, the time, place and occasion.</p>
      <p>AP English Language calls this whole arrangement the <b>rhetorical situation</b>, and the course is built on one enduring understanding about it: individuals write within a particular situation and make strategic writing choices based on that situation.</p>
      <p>This chapter takes each component apart, then turns to the two things the exam asks you to do with them. As a reader, you identify the situation and explain how an argument shows an understanding of its audience’s beliefs, values or needs. As a writer, you write introductions and conclusions that fit the situation and make choices that show you understand your own audience.</p>
      <p>On the exam, rhetorical situation reading and writing questions are each 11–14% of the multiple-choice section, and both the rhetorical analysis and the argument essay ask you to demonstrate an understanding of the rhetorical situation.</p>`,
    cam: { target: [ST.stage, 2.4, 0], az: -8, el: 14, dist: 46 }, lit: 'message', look: {}, scene: 'stage',
    fig: "Một tình huống tu từ",
  },
  {
    kicker: "1.A · sáu thành phần", title: "Tình huống tu từ", sub: "exigence, người viết, thông điệp, mục đích, thính giả, bối cảnh",
    body: `
      <p class="lede">Tình huống tu từ của một văn bản nói chung chỉ sáu thứ: exigence, mục đích, thính giả, người viết, bối cảnh và thông điệp.</p>
      ${tbl(['component', 'ask'], C.map(c => [`<b>${c.name}</b>`, c.q]))}
      <p>Hãy lấy một trường hợp có thật. Tháng 8 năm 1862, mười sáu tháng sau khi Nội chiến bắt đầu, Horace Greeley, chủ bút tờ <i>New York Tribune</i>, đăng một bức thư ngỏ gửi Tổng thống Lincoln đòi ông hành động chống chế độ nô lệ. Lincoln trả lời công khai:</p>
      ${q("I have just read yours of the 19th instant, addressed to myself through the “New York Tribune.” … As to the policy I “seem to be pursuing,” as you say, I have not meant to leave any one in doubt. I would save the Union. I would save it in the shortest way under the Constitution.", "Abraham Lincoln, letter to Horace Greeley, August 22, 1862")}
      ${tbl(['', "trong bức thư này"], [['exigence', "bức thư công khai của Greeley buộc tội ông có chính sách không rõ ràng"], ['writer', "tổng thống, viết cho một người bạn cũ và là người phê bình"], ['message', "mục tiêu duy nhất của ông là cứu Liên bang"], ['purpose', "chấm dứt nghi ngờ về chính sách của mình, một cách công khai"], ['audience', "Greeley, và độc giả báo đang theo dõi"], ['context', "tháng 8 năm 1862, chiến tranh diễn biến xấu; một lời đáp trên báo"]])}
      <p>Các thành phần phụ thuộc lẫn nhau. Vì Greeley viết <i>qua</i> một tờ báo, thính giả thật của Lincoln cũng là công chúng, và một thính giả công chúng định hình điều một tổng thống có thể nói. Đó là ý nghĩa của “strategic writing choices based on that situation”.</p>
`,
    // Lincoln text: https://www.gutenberg.org/cache/epub/14721/pg14721.txt (Speeches & Letters of Abraham Lincoln, 1832-1865)
    cam: { target: [ST.stage, 2.2, 0], az: 10, el: 18, dist: 44 }, lit: 'audience', look: {}, scene: 'stage',
    fig: "Sáu thành phần, một tình huống",
  },
  {
    kicker: "1.A · exigence", title: "Exigence", sub: "điều thúc một văn bản ra đời",
    body: `
      <p class="lede"><b>Exigence</b> (tình huống thôi thúc) là phần của một tình huống tu từ khơi gợi, kích thích, thúc đẩy hoặc thúc giục người viết tạo ra một văn bản.</p>
      <p>Nó thường cụ thể: một sự kiện, một cuộc khủng hoảng, một quyết định, một văn bản khác, một lời mời phát biểu. Trong hình, một sự kiện tỏa ra những vòng sóng. Chúng chạm tới mọi người, nhưng chỉ người viết đáp lại, và một văn bản trồi lên từ chiếc bàn.</p>
      <p>Ngày 2 tháng 4 năm 1917, Woodrow Wilson mở đầu bài phát biểu trước một phiên họp đặc biệt của Quốc hội bằng cách gọi tên exigence của mình:</p>
      ${q("I have called the Congress into extraordinary session because there are serious, very serious, choices of policy to be made, and made immediately, which it was neither right nor constitutionally permissible that I should assume the responsibility of making. On the 3rd of February last, I officially laid before you the extraordinary announcement of the Imperial German government that on and after the 1st day of February it was its purpose to put aside all restraints of law or of humanity and use its submarines to sink every vessel that sought to approach either the ports of Great Britain and Ireland or the western coasts of Europe …", "Woodrow Wilson, address to Congress, April 2, 1917")}
      <p>Exigence là chiến tranh tàu ngầm không giới hạn của Đức, và quyết định mà nó buộc phải đưa ra. Nó không giống chủ đề (chiến tranh với Đức) hay mục đích (đề nghị Quốc hội tuyên chiến).</p>
      <ul>
        <li><b>Exigence</b> trả lời <i>vì sao lúc này?</i> Nó có trước văn bản.</li>
        <li><b>Mục đích</b> trả lời <i>để làm gì?</i> Đó là điều văn bản hy vọng tạo ra.</li>
        <li><b>Bối cảnh</b> trả lời <i>khi nào, ở đâu, nhân dịp nào?</i> Nó bao quanh văn bản.</li>
      </ul>
      <p>Một câu hỏi về exigence trong kỳ thi thường có một phương án nhiễu đúng với thời kỳ đó nhưng không phải điều đã thúc đẩy <i>văn bản này</i>. Hãy tìm nguyên nhân mà người viết phản ứng lại, thường được nêu trong phần chú dẫn đầu hoặc những dòng đầu.</p>
`,
    // Wilson: https://millercenter.org/the-presidency/presidential-speeches/april-2-1917-address-congress-requesting-declaration-war
    cam: { target: [ST.spark - 1.5, 1.4, 0], az: -10, el: 26, dist: 42 }, lit: 'event', look: {}, scene: 'spark',
    fig: "Một sự kiện đòi hỏi một câu đáp",
  },
  {
    kicker: "1.A · mục đích và thông điệp", title: "Mục đích và thông điệp", sub: "điều người viết hy vọng đạt được, và điều văn bản nói",
    body: `
      <p class="lede"><b>Mục đích</b> (purpose) của một văn bản là điều người viết hy vọng đạt được với nó. Người viết có thể có nhiều hơn một mục đích trong một văn bản. <b>Thông điệp</b> (message) là ý chính mà văn bản truyền tải.</p>
      <p>Hãy nêu mục đích bằng một động từ: thông tin, giải thích, thuyết phục, bác bỏ, bảo vệ, tập hợp, an ủi, thúc đẩy thính giả hành động. Hình nhắm một thông điệp vào ba chiếc vòng; chiếc nào nó chạm tới vẫn sáng, vì một văn bản có thể làm nhiều việc.</p>
      <p>Lời đáp của Lincoln cho Greeley nêu thông điệp của nó trong một câu:</p>
      ${q("My paramount object in this struggle is to save the Union, and not either to save or to destroy slavery. If I could save the Union without freeing any slave, I would do it; if I could save it by freeing all the slaves, I would do it; and if I could save it by freeing some and leaving others alone, I would also do that.", "Abraham Lincoln, letter to Horace Greeley, August 22, 1862")}
      <p>Và nó kết bằng cách gọi tên hai mục đích, một mục đích chính thức và một mục đích cá nhân:</p>
      ${q("I have here stated my purpose according to my views of official duty, and I intend no modification of my oft-expressed personal wish that all men everywhere could be free.", "cùng bức thư đó")}
      <p>Hãy đọc bối cảnh và các tầng nghĩa sẽ hiện ra. Lincoln đã đọc cho nội các nghe một bản nháp của tuyên bố giải phóng nô lệ hồi tháng 7 đó; ông ban hành tuyên bố sơ bộ một tháng sau bức thư này, vào tháng 9. Một mục đích là đáp lại Greeley. Một mục đích khác, nhiều sử gia cho rằng, là chuẩn bị cho công chúng: nếu giải phóng người nô lệ sẽ cứu được Liên bang, ông vừa nói rằng ông sẽ làm.</p>
      <p>Một câu nêu mục đích tốt trong kỳ thi gọi tên hành động, thính giả và hiệu quả: “to reassure anxious depositors that reopened banks are safe,” chứ không phải “to talk about banks.”</p>
`,
    // Lincoln text: https://www.gutenberg.org/cache/epub/14721/pg14721.txt
    cam: { target: [ST.aim, 1.6, 0], az: -12, el: 16, dist: 42 }, lit: 'aims', look: {}, scene: 'aim',
    fig: "Một thông điệp, nhiều hơn một mục tiêu",
  },
  {
    kicker: "1.A · thính giả", title: "Khán giả", sub: "niềm tin, giá trị, nhu cầu và hoàn cảnh chung và riêng",
    body: `
      <p class="lede"><b>Thính giả</b> (audience) của một văn bản có những niềm tin, giá trị, nhu cầu và hoàn cảnh vừa chung vừa riêng.</p>
      <p>Hình gắn cho mỗi quân cờ một huy hiệu cho điều nó coi trọng. Một số huy hiệu được chia sẻ khắp phòng (màu xanh dương); số khác thuộc về một người hoặc một nhóm (màu xám). Người viết có thể trông cậy vào những huy hiệu chung và phải xử lý phần còn lại.</p>
      <p>Bài diễn văn nhậm chức của John F. Kennedy (ngày 20 tháng 1 năm 1961) có một thính giả khổng lồ, và ông chia họ ra thành tiếng, từng nhóm một:</p>
      ${q("To those old allies whose cultural and spiritual origins we share, we pledge the loyalty of faithful friends. … To those new states whom we welcome to the ranks of the free, we pledge our word that one form of colonial control shall not have passed away merely to be replaced by a far more iron tyranny. … Finally, to those nations who would make themselves our adversary, we offer not a pledge but a request: that both sides begin anew the quest for peace …", "John F. Kennedy, inaugural address, January 20, 1961")}
      <p>Mỗi nhóm nhận được điều mình cần: đồng minh, lòng trung thành; các quốc gia mới độc lập, một lời hứa chống lại một “tyranny” mới; đối thủ, một lời đề nghị thay vì một lời cam kết. Bên dưới là điều mà tất cả được cho là cùng chia sẻ: mong muốn sống sót qua thời đại hạt nhân.</p>
      <ul>
        <li><b>Thính giả dự kiến</b> (intended audience) là người mà người viết hướng tới hoặc có trong đầu; một văn bản có thể có thính giả chính và những người khác nghe lỏm.</li>
        <li>Thính giả được nêu trong phần chú dẫn (“delivered to the graduating class of a women’s college”) là dẫn chứng. Đại từ cũng vậy: <i>we</i>, <i>you</i>, “my fellow citizens.”</li>
        <li>Hãy hỏi thính giả này đã tin gì, coi trọng gì, cần gì, và mang hoàn cảnh nào tới chủ đề.</li>
      </ul>
`,
    // Kennedy: https://millercenter.org/the-presidency/presidential-speeches/january-20-1961-inaugural-address
    cam: { target: [ST.crowd, 0.8, 0.6], az: -6, el: 22, dist: 35 }, lit: 'values', look: { appeal: 0 }, scene: 'crowd',
    fig: "Một thính giả, với các giá trị của họ",
  },
  {
    kicker: "1.A · bối cảnh", title: "Bối cảnh", sub: "thời gian, địa điểm và dịp",
    body: `
      <p class="lede">Người viết tạo ra văn bản trong một <b>bối cảnh</b> (context) cụ thể gồm thời gian, địa điểm và dịp.</p>
      ${tbl(['', 'time', 'place', 'occasion'], CX.map(c => [c.who, c.time, c.place, c.occasion]))}
      <p>Hình mang một thông điệp qua ba bối cảnh đó, và nó đổi dạng ở mỗi nơi. Cùng một tổng thống, cách nhau tám ngày, nghe khác nhau. Tại Capitol, nhậm chức giữa lúc Đại suy thoái ở đáy, Franklin Roosevelt nói với buổi lễ:</p>
      ${q("This is a day of national consecration. And I am certain that on this day my fellow Americans expect that on my induction into the Presidency I will address them with a candor and a decision which the present situation of our people impels.", "Franklin D. Roosevelt, first inaugural address, March 4, 1933")}
      <p>Trên radio, sau khi đóng cửa mọi ngân hàng trong cả nước, ông nói với các gia đình ở nhà:</p>
      ${q("First of all let me state the simple fact that when you deposit money in a bank the bank does not put the money into a safe deposit vault.", "Franklin D. Roosevelt, fireside chat, March 12, 1933")}
      <p>Dịp tạo ra kỳ vọng. Lễ nhậm chức đòi ngôn ngữ trang trọng, mang tầm quốc gia (“consecration”); một buổi nói chuyện qua radio với những người gửi tiền lo lắng đòi lời giải thích giản dị (“the simple fact”). Mỗi loại văn bản cũng có những <b>quy ước</b> (conventions): thư có lời chào, diễn văn có thể nói thẳng với người nghe, xã luận chọn một phía. Bối cảnh gồm cả những gì đang diễn ra lúc đó: những cuộc rút tiền ồ ạt, chiến tranh, cuộc tranh luận mà văn bản tham gia.</p>
`,
    // inaugural: https://millercenter.org/the-presidency/presidential-speeches/march-4-1933-first-inaugural-address
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    cam: { target: [ST.context, 0.4, 0], az: -4, el: 24, dist: 41 }, lit: 'now', look: {}, scene: 'context',
    fig: "Cùng loại thông điệp, ba bối cảnh",
  },
  {
    kicker: "1.A · người viết", title: "Người viết", sub: "vị thế, mối quan hệ và uy tín",
    body: `
      <p class="lede"><b>Người viết</b> (writer) là người tạo ra văn bản, và vị thế của người viết (vai trò, kinh nghiệm, mối quan hệ với thính giả) định hình cách thính giả nghe nó.</p>
      <p>Lựa chọn cú pháp và diction của người viết ảnh hưởng đến cách thính giả nhìn họ và có thể ảnh hưởng đến mức thính giả chấp nhận lập luận. Trong hình, người viết đứng trên những khối vị thế; lòng tin của thính giả là thanh bên phải. Một từ mang định kiến rơi xuống và làm khối trên cùng nghiêng lệch.</p>
      <p>Dwight Eisenhower mở đầu bài diễn văn chia tay bằng vị thế của mình:</p>
      ${q("Three days from now, after half a century in the service of our country, I shall lay down the responsibilities of office as, in traditional and solemn ceremony, the authority of the Presidency is vested in my successor.", "Dwight D. Eisenhower, Diễn văn từ biệt, 17 tháng 1 năm 1961")}
      <p>Vị thế đó chính là điểm mấu chốt của bài diễn văn. Vị tướng từng chỉ huy cuộc đổ bộ của Đồng minh vào châu Âu sau đó cảnh báo về “the acquisition of unwarranted influence, whether sought or unsought, by the military-industrial complex.” Từ một người chỉ trích quân đội thì điều đó là dễ đoán; từ ông thì là tin tức. Ông tựa vào nó lần nữa gần cuối bài: “As one who has witnessed the horror and the lingering sadness of war …”</p>
      <ul>
        <li><b>Uy tín</b> (credibility) là mức độ thính giả này tin người viết này về chủ đề này. Nó có thể đến từ kinh nghiệm, chức vụ hay chuyên môn, từ giá trị chung, hoặc từ sự công bằng với phía bên kia.</li>
        <li>Cách chọn từ có thể phản ánh <b>định kiến</b> (bias) của người viết và có thể ảnh hưởng đến uy tín với một thính giả cụ thể: một cái nhãn miệt thị có thể làm hài lòng người đồng ý và đánh mất những người mà người viết cần.</li>
        <li>Người viết và giọng của văn bản có thể khác nhau. Một nhà châm biếm có thể viết như một người nói mà ông khinh bỉ (xem trang về câu hỏi đọc hiểu).</li>
      </ul>
`,
    // Eisenhower: https://millercenter.org/the-presidency/presidential-speeches/january-17-1961-farewell-address
    cam: { target: [ST.writer + 1.2, 1.6, 0], az: -10, el: 14, dist: 35 }, lit: 'standing', look: {}, scene: 'writer',
    fig: "Vị thế, và điều một từ ngữ làm với nó",
  },
  {
    kicker: "1.B · niềm tin, giá trị, nhu cầu", title: "Viết cho các giá trị của thính giả", sub: "một lập luận cho thấy nó hiểu thính giả của mình như thế nào",
    body: `
      <p class="lede">Writers’ perceptions of an audience’s values, beliefs, needs and background guide the choices they make. To achieve a purpose, writers make choices in an attempt to relate to an intended audience’s emotions and values.</p>
      <p>The figure passes a message across the room carrying one value (blue). Those who hold it turn toward it; the rest turn away. The exam asks you to explain how an argument does that: which belief, value or need it reaches for, and with what choice.</p>
      <p>In 1792 Mary Wollstonecraft dedicated <i>A Vindication of the Rights of Woman</i> to Talleyrand, a French statesman whose recent report on national education gave girls far less schooling than boys:</p>
      ${q("Having read with great pleasure a pamphlet, which you have lately published, on National Education, I dedicate this volume to you, the first dedication that I have ever written, to induce you to read it with attention; and, because I think that you will understand me, which I do not suppose many pert witlings will, who may ridicule the arguments they are unable to answer.", "Mary Wollstonecraft, dedication of A Vindication of the Rights of Woman, 1792")}
      <p>She appeals to what he values: his own pamphlet, his reason, his place above “pert witlings.” Later she asks him to “weigh” her argument and insists “I plead for my sex, not for myself,” answering the suspicion that she writes from self-interest.</p>
      <p>Arguments seek to persuade or motivate action through <b>appeals</b>, the modes of persuasion:</p>
      <ul>
        <li>to the audience’s trust in the writer (<b>ethos</b>): her disinterested motive;</li>
        <li>to its reason (<b>logos</b>): his own principles of education, carried to their end;</li>
        <li>to its emotions and values (<b>pathos</b>): “the firm tone of humanity.”</li>
      </ul>
      <p>On the exam, a good answer connects a choice to the audience: not “she uses flattery,” but “she praises his pamphlet so that rejecting her argument would mean rejecting his own principles.”</p>`,
    // Wollstonecraft: https://www.gutenberg.org/cache/epub/3420/pg3420.txt
    cam: { target: [ST.crowd, 0.8, 1.0], az: 8, el: 18, dist: 35 }, lit: 'appeal', look: { appeal: 1 }, scene: 'crowd',
    fig: "Một lời kêu gọi gặp giá trị của nó",
  },
  {
    kicker: "1.B · so sánh và cách chọn từ", title: "So sánh, diction và định kiến", sub: "gắn với thính giả, hoặc đánh mất họ",
    body: `
      <p class="lede">Người viết có thể dùng <b>phép so sánh</b> (so sánh trực tiếp, ẩn dụ, loại suy, giai thoại) để gắn với thính giả. Phép so sánh hiệu quả phải được thính giả chia sẻ và hiểu để thúc đẩy mục đích của người viết.</p>
      <p>Hình đặt một phép so sánh như tấm ván bắc từ người viết sang thính giả. Khi phía thính giả không có gì để tựa, nó rơi; trên kinh nghiệm chung (trụ cầu màu xanh dương) nó vững, và thông điệp đi qua.</p>
      <p>Buổi nói chuyện bên lò sưởi của Roosevelt chấm dứt một cơn hoảng loạn ngân hàng bằng những hình ảnh mà thính giả nào cũng có:</p>
      ${q("I can assure you that it is safer to keep your money in a reopened bank than under the mattress.", "Franklin D. Roosevelt, fireside chat, March 12, 1933")}
      <p>Ai cũng biết cái nệm. Một phép so sánh với thị trường trái phiếu có thể đúng nhưng vô dụng với hầu hết họ. Năm 1895, Booker T. Washington xây bài diễn văn tại Atlanta Exposition của mình trên một giai thoại mà thính giả có thể hình dung:</p>
      ${q("A ship lost at sea for many days suddenly sighted a friendly vessel. From the mast of the unfortunate vessel was seen a signal, “Water, water; we die of thirst!” The answer from the friendly vessel at once came back, “Cast down your bucket where you are.”", "Booker T. Washington, address at the Atlanta Exposition, September 18, 1895")}
      <p>Cách chọn từ cũng vận hành như vậy. Lựa chọn diction và cú pháp của người viết ảnh hưởng đến cách thính giả nhìn họ, và cách chọn từ có thể phản ánh định kiến và ảnh hưởng đến uy tín với một thính giả cụ thể. Roosevelt gọi việc rút tiền hoảng loạn là “hoarding” và nói nó “has become an exceedingly unfashionable pastime”: một cụm nhẹ nhàng, hơi giễu cợt, làm xấu hổ hành vi đó mà không xúc phạm người nghe.</p>
`,
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    // Washington: https://www.gutenberg.org/cache/epub/2376/pg2376.txt (Up From Slavery, chapter XIV)
    cam: { target: [ST.bridge, 1.8, 0], az: -10, el: 14, dist: 40 }, lit: 'plank', look: {}, scene: 'bridge',
    fig: "Một phép so sánh cần một trụ cầu",
  },
  {
    kicker: "1.B · một thông điệp, hai thính giả", title: "Một thông điệp, hai thính giả", sub: "dẫn chứng, tổ chức và ngôn ngữ được chọn cho người đọc",
    body: `
      <p class="lede">Because audiences are unique and dynamic, writers must consider the perspectives, contexts and needs of the intended audience when making choices of evidence, organization and language.</p>
      <p>Roosevelt named his two audiences in his first sentence, and chose the larger one:</p>
      ${q("I want to talk for a few minutes with the people of the United States about banking—with the comparatively few who understand the mechanics of banking but more particularly with the overwhelming majority who use banks for the making of deposits and the drawing of checks.", "Franklin D. Roosevelt, fireside chat, March 12, 1933")}
      <p>The figure splits one claim (red) into two versions and sends each to its room. Here is one claim written for Atlas twice:</p>
      ${ex("Our district should start high school at 8:30 instead of 7:25. Pushing the first bell back an hour would cost about $40,000 a year in bus contracts; the attendance and grade gains in districts that made the change suggest the cost would be repaid.", "cho hội đồng nhà trường (do Atlas soạn)")}
      ${ex("What if first period started after the sun came up? An 8:30 start means an extra hour of sleep on school nights, and that hour would show up in how you feel, and in your grades, by spring.", "cho học sinh (do Atlas soạn)")}
      ${tbl(['', "hội đồng nhà trường", 'students'], [['evidence', "chi phí, kết quả ở các khu học chánh khác", "giấc ngủ và buổi sáng của chính họ"], ['organization', "luận điểm trước, rồi chi phí và lợi ích", "câu hỏi trước, rồi sự thay đổi"], ['language', "trang trọng, ngôi thứ ba", "trực tiếp, ngôi thứ hai"]])}
      <p>The claim never changes; everything around it does. Showing that you see why (what each audience needs to be persuaded) is the core of the skill, as a reader and as a writer.</p>`,
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    cam: { target: [ST.two, 1.2, 0], az: -4, el: 16, dist: 41 }, lit: 'versions', look: {}, scene: 'two',
    fig: "Một luận điểm, hai phiên bản",
  },
  {
    kicker: "1.A · câu hỏi đọc hiểu", title: "Câu hỏi đọc hiểu về tình huống", sub: "kỳ thi hỏi về người viết, thính giả, exigence và mục đích như thế nào",
    body: `
      <p class="lede">Mỗi bộ đọc hiểu đều mở đầu bằng một chú dẫn (headnote): “The following passage is excerpted from …”. Nó nêu người viết, ngày tháng, thường cả thính giả và dịp. Hãy đọc nó như một phần của đoạn trích.</p>
      <p>Các câu hỏi về tình huống có vài dạng cố định:</p>
      <ul>
        <li>Which of the following best describes the writer’s <b>exigence</b>?</li>
        <li>The writer’s <b>primary purpose</b> in the passage is to …</li>
        <li>The <b>audience</b> of the passage is most likely …</li>
        <li>The writer refers to X most likely in order to … (một lựa chọn được giải thích bằng thính giả)</li>
        <li>The writer’s attitude toward the audience is best described as …</li>
      </ul>
      <p>Đáp án đúng khớp với <i>toàn bộ</i> đoạn trích. Các đáp án sai hỏng theo những kiểu quen thuộc: quá hẹp (đúng với một đoạn), quá rộng (đúng với bất kỳ văn bản nào), đúng nhưng không phải điều đã thúc đẩy văn bản này, sai thính giả, hoặc một từ cực đoan mà đoạn trích không bao giờ ủng hộ.</p>
      <p>Câu hỏi về mục đích khó nhất khi giọng nói không phải của người viết. <i>A Modest Proposal</i> (1729) của Jonathan Swift mở đầu bằng giọng của một nhà cải cách điềm tĩnh:</p>
      ${q("It is a melancholy object to those, who walk through this great town, or travel in the country, when they see the streets, the roads, and cabbin-doors crowded with beggars of the female sex, followed by three, four, or six children, all in rags, and importuning every passenger for an alms.", "Jonathan Swift, A Modest Proposal, 1729")}
      <p>Mục đích của người nói là đề nghị người nghèo bán con nhỏ làm thức ăn. Mục đích của Swift thì ngược lại: gây sốc để độc giả thấy kẻ quyền thế đã đối xử với người nghèo Ireland ra sao. Khi một câu hỏi hỏi mục đích của người viết, nó muốn nói mục đích của Swift.</p>
`,
    // Swift: https://www.gutenberg.org/cache/epub/1080/pg1080.txt
    cam: { target: [ST.stage + 0.5, 2.4, 0], az: -18, el: 10, dist: 46 }, lit: 'purpose', look: {}, scene: 'stage',
    fig: "Sáu câu hỏi cho mọi đoạn trích",
  },
  {
    kicker: "2.A · mở bài", title: "Viết một mở bài", sub: "định hướng, thu hút, tập trung",
    body: `
      <p class="lede"><b>Mở bài</b> (introduction) của một lập luận giới thiệu chủ đề và/hoặc người viết của lập luận với thính giả. Một mở bài có thể nêu luận đề của lập luận.</p>
      <p>Một mở bài có thể định hướng, thu hút và/hoặc tập trung thính giả bằng cách đưa ra trích dẫn, câu nói gây tò mò, giai thoại, câu hỏi, số liệu thống kê, dữ liệu, thông tin có bối cảnh hoặc một kịch bản. Trong hình, người đọc bước lên mở bài, qua ba bậc (định hướng, thu hút, tập trung) và luận đề, trước khi thân bài bắt đầu.</p>
      <p>Henry David Thoreau mở đầu “Civil Disobedience” (1849) bằng một trích dẫn, rồi đẩy nó đi xa hơn những người sở hữu nó định nói:</p>
      ${q("I heartily accept the motto,—“That government is best which governs least;” and I should like to see it acted up to more rapidly and systematically. Carried out, it finally amounts to this, which also I believe—“That government is best which governs not at all;” …", "Henry David Thoreau, Civil Disobedience, 1849")}
      <p>Châm ngôn quen thuộc định hướng người đọc đã biết nó; cú xoay (“not at all”) thu hút họ; phần còn lại của mở đầu tập trung vào vụ việc đang bàn, Chiến tranh Mexico.</p>
      <p>Trong kỳ thi, mở bài của một bài luận ngắn: hai đến bốn câu đặt chủ đề vào bối cảnh và kết thúc ở một luận đề có thể bảo vệ. Trong bài phân tích tu từ, nó đặt văn bản vào tình huống:</p>
      ${ex("Days after ordering every bank in the country closed, Franklin Roosevelt went on the radio to explain why it was safe to put money back. Speaking to “the overwhelming majority who use banks” rather than to bankers, he trades financial terms for plain facts and household images, so that by the end the panic itself, not the banks, seems the thing to fear.", "một mở bài của học sinh (do Atlas soạn)")}
      <p>Hãy bỏ qua những mở đầu có thể bắt đầu bất kỳ bài luận nào (“Throughout history, people have …”). Hãy hỏi thính giả này cần gì trước: bối cảnh, một lý do để quan tâm, hay chính luận điểm, và liệu luận đề hiệu quả hơn khi đặt ở đầu hay giữ lại đến cuối.</p>
`,
    // Thoreau: https://www.gutenberg.org/cache/epub/71/pg71.txt
    cam: { target: [ST.frame - 3, 1.0, 0], az: -16, el: 18, dist: 32 }, lit: 'intro', look: {}, scene: 'frame',
    fig: "Dẫn vào: định hướng, thu hút, tập trung",
  },
  {
    kicker: "2.A · kết bài", title: "Viết một kết bài", sub: "một kết thúc thống nhất",
    body: `
      <p class="lede"><b>Kết bài</b> (conclusion) của một lập luận đưa lập luận tới một kết thúc thống nhất. Một kết bài có thể nêu luận đề của lập luận.</p>
      <p>Nó có thể thu hút và/hoặc tập trung thính giả bằng cách giải thích ý nghĩa của lập luận trong một bối cảnh rộng hơn, tạo liên hệ, kêu gọi thính giả hành động, gợi ý thay đổi hành vi hoặc thái độ, đề xuất giải pháp, để lại cho thính giả một hình ảnh thuyết phục, giải thích các hệ quả, tóm tắt lập luận hoặc nối với mở bài. Trong hình, khi người đọc đến nơi, một vòng cung nối phần cuối về phần đầu và một mũi tên chỉ ra ngoài bài luận.</p>
      <p>Ba kết thúc, ba lựa chọn từ danh sách đó:</p>
      ${q("And so, my fellow Americans: ask not what your country can do for you—ask what you can do for your country.", "John F. Kennedy, inaugural address, 1961: lời kêu gọi hành động")}
      ${q("It is your problem no less than it is mine. Together we cannot fail.", "Franklin D. Roosevelt, fireside chat, 1933: một thay đổi thái độ, được chia sẻ")}
      ${q("To such a task we can dedicate our lives and our fortunes, everything that we are and everything that we have, with the pride of those who know that the day has come when America is privileged to spend her blood and her might for the principles that gave her birth and happiness and the peace which she has treasured. God helping her, she can do no other.", "Woodrow Wilson, war message, 1917: ý nghĩa trong bối cảnh lớn nhất")}
      <p>Trong kỳ thi, một kết bài chỉ lặp lại luận đề không được thêm điểm. Một kết bài giải thích các hệ quả hoặc giới hạn của lập luận bằng cách đặt nó vào một bối cảnh rộng hơn là một trong những cách mà hàng C của thang chấm bài luận lập luận nêu ra để thể hiện sự tinh tế. Một kết bài cho bài luận về giờ vào học có thể quay lại trạm xe buýt lúc 7:25 trong bóng tối ở mở bài, giờ đã là bình minh.</p>
`,
    // Kennedy: https://millercenter.org/the-presidency/presidential-speeches/january-20-1961-inaugural-address
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    // Wilson: https://millercenter.org/the-presidency/presidential-speeches/april-2-1917-address-congress-requesting-declaration-war
    cam: { target: [ST.frame + 1, 1.6, 0], az: 12, el: 18, dist: 38 }, lit: 'outro', look: {}, scene: 'frame',
    fig: "Dẫn ra, và quay lại điểm bắt đầu",
  },
  {
    kicker: "2.B · viết cho thính giả", title: "Thể hiện sự hiểu biết về thính giả", sub: "điểm chung, phản đối và văn phong",
    body: `
      <p class="lede">Now turn it around: you are the writer, and your choices must show that you understand your audience’s beliefs, values or needs.</p>
      <p>Before you write, ask: who is the audience, what do they already know, what do they value, what will make them doubt me, and how do I want them to see me? The figure shows three answers at work.</p>
      <ul>
        <li><b>Common ground.</b> Start from a value you share with skeptics (the blue floor under both sides): “We all want students to be safe on the way to school.” A reader who agrees with your premise is halfway to your claim.</li>
        <li><b>Anticipate objections.</b> Name the strongest reason a reader might reject you, and answer it before they raise it (the blue blocks stopping the red arrows). A <b>concession</b> grants what is true in it; a <b>rebuttal</b> shows why it does not decide the question.</li>
        <li><b>Register and diction.</b> Choose a level of formality and words that build credibility with this reader. Avoid slang where it would undercut a serious point; don’t define terms the audience already uses, and do define ones it doesn’t.</li>
        <li><b>Evidence they trust.</b> Budget figures for a board, a teacher’s observation for parents, an experience students recognize for students.</li>
      </ul>
      ${ex("Some parents worry that a later start would push sports and jobs into the evening. That cost is real: practices would end about an hour later. But the districts that changed kept their athletic seasons by moving practices, not canceling them, and an athlete who sleeps eight hours plays better than one who sleeps six.", "một phản đối được lường trước, nhượng bộ và trả lời (viết riêng cho Atlas)")}
      <p>On the argument and synthesis essays, this is also how you show complexity: an essay that sees what a thoughtful opponent would say and answers it reads as an argument made to real people.</p>`,
    cam: { target: [ST.objection, 1.2, 0], az: -12, el: 18, dist: 34 }, lit: 'answer', look: {}, scene: 'objection',
    fig: "Phản đối, được trả lời trước khi chúng xuất hiện",
  },
  {
    kicker: "2.B · câu hỏi viết", title: "Câu hỏi viết về bối cảnh", sub: "lựa chọn nào phù hợp nhất với mục đích và người đọc này",
    body: `
      <p class="lede">Câu hỏi viết cho bạn một bản nháp có các câu đánh số và yêu cầu bạn sửa nó. Các câu hỏi về bối cảnh đều hỏi một điều: lựa chọn nào làm đúng điều người viết muốn, với người đọc này?</p>
      <p>Phần đề bài nêu rõ mục tiêu. Các dạng thường gặp:</p>
      <ul>
        <li>Which of the following sentences, if placed before sentence 1, would both capture the audience’s interest and provide the most effective introduction to the topic?</li>
        <li>The writer wants to appeal to an audience of [parents, city officials, scientists]. Which version of sentence 4 best achieves this purpose?</li>
        <li>Which choice most effectively concludes the paragraph by emphasizing the significance of the argument?</li>
        <li>The writer wants to address a likely objection from readers who … Which sentence best accomplishes this goal?</li>
      </ul>
      <p>Hãy làm như sau. Thứ nhất, gạch chân mục tiêu trong đề bài: người đọc và nhiệm vụ. Thứ hai, đọc các câu quanh chỗ trống. Thứ ba, thử từng lựa chọn với <i>cả hai</i> phần của mục tiêu: trong hình, bốn câu thử vào chỗ trống, và chỉ một câu khớp. Các đáp án nhiễu thường là những câu hay nhưng làm sai việc: thú vị nhưng lạc đề, chính xác nhưng khô khan, thuyết phục nhưng sai người đọc, hoặc chỉ nhắc lại trong khi đề bài hỏi về ý nghĩa.</p>
      ${ex("(1) Our city spends $2.1 million a year cleaning up litter. (2) A ten-cent deposit on bottles and cans would cut that cost. (3) Michigan, which pays a ten-cent deposit, has one of the highest container return rates in the country. (4) ______", "một bản nháp của học sinh (viết riêng cho Atlas)")}
      <p>Nếu người viết muốn kết thúc bằng lời kêu gọi các thành viên hội đồng thành phố đang lo về ngân sách, câu 4 tốt nhất quay lại chuyện tiền của thành phố (“every container returned is one the city does not pay to pick up”), chứ không phải vẻ đẹp của các công viên, dù điều đó có đúng đến đâu.</p>`,
    cam: { target: [ST.fit, 0.4, 0.6], az: -6, el: 26, dist: 30 }, lit: 'cands', look: {}, scene: 'fit',
    fig: "Bốn lựa chọn, một chỗ trống",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const comp = k => C.find(c => c.key === k);
const plate = k => ({ text: `${comp(k).name}: ${comp(k).text}.`, facts: () => [['ask', comp(k).q]] });
export const PLATES = {
  exigence: plate('exigence'), writer: plate('writer'), message: plate('message'), purpose: plate('purpose'), audience: plate('audience'), context: plate('context'),
  world: { text: "Thế giới quanh người viết, nơi các sự kiện xảy ra với tất cả mọi người.", facts: () => [["trong hình", "nền mà các vòng sóng lan ra"]] },
  event: { text: "Exigence (lí do thúc đẩy viết): điều truyền cảm hứng, kích thích, khơi dậy hoặc thúc đẩy người viết tạo ra một văn bản.", facts: () => [['examples', "một sự kiện, một cuộc khủng hoảng, một quyết định, một văn bản khác, một lời mời"], ['asks', "vì sao lại là lúc này?"]] },
  writer2: { text: "Người viết, người đáp lại exigence bằng một văn bản.", facts: () => [["trong hình", "một tấm giấy nhô lên khi vòng sóng chạm tới"]] },
  text: { text: "Văn bản: điều người viết tạo ra để đáp lại exigence.", facts: s => [['now', M.frac(M.clk(s, 'spark') / M.RING_P) < M.WRITER_D / M.RING_R ? "chưa được thúc đẩy" : "đang được viết"]] },
  others: { text: "Những người đứng ngoài. Cùng sự kiện đó đến với họ, nhưng họ không đáp lại: exigence thuộc về một bối cảnh, không chỉ thuộc về một sự kiện.", facts: () => [['bystanders', '6']] },
  floor2: { text: "Bối cảnh: một người viết, một thông điệp, và điều người viết muốn thông điệp đó làm được.", facts: () => [['aims', `${M.AIMS.length}`]] },
  writer4: { text: "Người viết, người quyết định văn bản dùng để làm gì.", facts: () => [['purpose', "điều người viết hy vọng đạt được"]] },
  aims: { text: "Mục đích: một văn bản có thể có nhiều hơn một. Mỗi vòng sóng mà thông điệp chạm tới vẫn sáng cho đến hết vòng lặp.", facts: s => { const a = M.AIMS[M.turn(s, 'aim', M.AIMS.length).k]; return [['now', a.name], ["nghĩa là", a.verb]]; } },
  message2: { text: "Thông điệp: ý chính mà văn bản truyền tải. Dải màu đỏ là luận điểm của nó.", facts: () => [["một thông điệp", "nhiều mục đích"]] },
  floor3: { text: "Căn phòng nơi người đọc tụ họp.", facts: () => [['groups', `${M.GROUPS.length}`]] },
  audience2: { text: "Người đọc: những niềm tin, giá trị, nhu cầu và hoàn cảnh vừa chung vừa riêng.", facts: () => [['people', `${M.CROWD_N}`], ['groups', `${M.GROUPS.length}`]] },
  values: { text: "Mỗi huy hiệu là một giá trị một người coi trọng. Xanh: giá trị mà thông điệp này hướng tới. Xám: các giá trị khác.", facts: () => [["coi trọng giá trị màu xanh", `${M.SHARE} of ${M.CROWD_N}`]] },
  appeal: { text: "Sự hấp dẫn (appeal): một lựa chọn hướng tới niềm tin, giá trị hoặc nhu cầu mà người đọc có. Những ai có điều đó sẽ quay về phía nó.", facts: () => [["các phương thức thuyết phục", "ethos, logos, pathos"]] },
  occasion: { text: "Ba bối cảnh: mỗi bối cảnh có một thời điểm, một địa điểm và một dịp.", facts: () => CX.map(c => [c.who.split(' ').pop(), `${c.time}, ${c.occasion}`]) },
  now: { text: "Bối cảnh hiện tại, màu đỏ: bối cảnh mà thông điệp đang ở trong đó.", facts: s => { const c = CX[M.ctxAt(s).k]; return [['time', c.time], ['place', c.place], ['occasion', c.occasion], ['form', c.form]]; } },
  listeners: { text: "Người đọc mà mỗi bối cảnh mang lại: một đám đông ở Capitol, các gia đình bên radio, độc giả báo chí.", facts: () => [["mỗi bối cảnh", "3 trong hình"]] },
  message3: { text: "Thông điệp, được mỗi bối cảnh định hình lại: trang trọng, giản dị, ngắn gọn.", facts: s => [['now', CX[M.ctxAt(s).k].form]] },
  floor4: { text: "Một người viết và một người đọc.", facts: () => [['audience', "8 trong hình"]] },
  standing: { text: "Vị thế của người viết, được xây từ kinh nghiệm, vai trò và lợi ích chung với người đọc.", facts: () => M.STANDING.map((n, i) => [`block ${i + 1}`, n]) },
  writer3: { text: "Người viết, được nhìn nhận qua những gì người đọc biết về họ và những gì văn bản cho thấy.", facts: s => [['now', M.writerStep(M.U(s, 'writer'))]] },
  bias: { text: "Một từ mang thiên kiến: cách chọn từ để lộ định kiến có thể làm mất uy tín với chính những người đọc mà người viết cần nhất.", facts: () => [['example', "một nhãn mỉa mai dành cho phía bên kia"]] },
  audience3: { text: "Người đọc, đang quyết định tin người viết này đến đâu về chủ đề này.", facts: () => [["họ cân nhắc", "vị thế, sự công bằng, cách chọn từ"]] },
  cred: { text: "Uy tín: mức độ người đọc này tin người viết này. Nó tăng theo vị thế và giảm vì từ mang thiên kiến.", facts: s => { const p = M.writerU(M.U(s, 'writer')); return [['credibility', `${Math.round(100 * Math.max(0, (smoothIn(M.U(s, 'writer')) - 0.55 * p.tip) * (1 - p.out)))}%`]]; } },
  banks: { text: "Người viết và người đọc, với một khoảng cách giữa điều bên này biết và bên kia biết.", facts: () => [["cây cầu", "một phép so sánh"]] },
  pier: { text: "Điểm chung về hiểu biết: điều người đọc đã biết hoặc đã trải qua. Phép so sánh phải dựa trên đó.", facts: () => [['example', "một tấm nệm, một con tàu trên biển"]] },
  plank: { text: "Một phép so sánh: simile, ẩn dụ, loại suy hoặc giai thoại, bắc từ ý của người viết sang trải nghiệm của người đọc.", facts: s => [['now', M.BRIDGES[M.bridgeAt(s).k].name], ['holds', M.BRIDGES[M.bridgeAt(s).k].holds ? 'yes' : 'no']] },
  message4: { text: "Thông điệp, băng qua một phép so sánh vững chắc.", facts: () => [['crosses', "chỉ trên nền chung"]] },
  floor5: { text: "Hai căn phòng, hai nhóm người đọc.", facts: () => M.AUDS.map(a => [a.name, a.wants]) },
  claim: { text: "Luận điểm: cùng một lập trường trong cả hai phiên bản.", facts: () => [['changes', 'never']] },
  versions: { text: "Hai phiên bản: dẫn chứng, cách tổ chức và ngôn ngữ được chọn cho từng người đọc quanh một luận điểm.", facts: () => M.AUDS.map(a => [a.name, `${a.register}; ${a.wants}`]) },
  board: { text: "Hội đồng nhà trường: phiên bản dành cho họ mở đầu bằng luận điểm, rồi đến chi phí và kết quả.", facts: () => [['register', M.AUDS[0].register]] },
  students: { text: "Học sinh: phiên bản dành cho các em bắt đầu bằng một câu hỏi về những buổi sáng của chính các em.", facts: () => [['register', M.AUDS[1].register]] },
  intro: { text: "Phần mở bài: định hướng, thu hút và tập trung người đọc, bằng một câu trích dẫn, một phát biểu gây tò mò, một giai thoại, một câu hỏi, một số liệu thống kê, bối cảnh hoặc một tình huống.", facts: () => [['steps', M.INTRO.join(', ')]] },
  thesis: { text: "Luận đề. Ở đây nó khép phần mở bài; một lập luận có thể để nó đến phần kết bài.", facts: () => [['where', "mở bài hoặc kết bài"]] },
  body: { text: "Thân bài: mạch lập luận, từng đoạn một (Chương 3).", facts: () => [['paragraphs', `${M.BODY_N} trong hình`]] },
  outro: { text: "Kết bài: một phần kết thống nhất, giải thích ý nghĩa, tạo kết nối, kêu gọi hành động, để lại một hình ảnh hoặc quay về phần mở bài.", facts: s => [['now', M.frameStep(M.U(s, 'frame')) || "bắt đầu lại"]] },
  reader: { text: "Người đọc, được dẫn vào bằng phần mở bài và dẫn ra bằng phần kết bài.", facts: s => [['now', M.frameStep(M.U(s, 'frame')) || "bắt đầu lại"]] },
  ground: { text: "Điểm chung: một giá trị người viết chia sẻ với người đọc hoài nghi, nằm dưới cả hai phía của lập luận.", facts: () => [['example', "we all want students safe on the way to school"]] },
  argument: { text: "Lập luận của người viết: các luận điểm, vị thế của nó.", facts: () => [['claims', '3']] },
  skeptics: { text: "Người đọc hoài nghi: phần người đọc mà lập luận cần thuyết phục nhất.", facts: () => [['objections', `${M.OBJ.n}`]] },
  objectionA: { text: "Một phản đối: lí do khiến người đọc nghi ngờ lập luận.", facts: s => [['now', M.OBJECTIONS[M.objAt(s).k]]] },
  answer: { text: "Một câu trả lời, đưa ra trước khi phản đối xuất hiện: nhượng bộ phần đúng trong đó, và một lời bác lại.", facts: s => [['now', M.ANSWERS[M.objAt(s).k]]] },
  draft: { text: "Một bản nháp, từng câu một, với một chỗ cần điền.", facts: () => [['sentences', "4, thiếu một"]] },
  gap: { text: "Chỗ trống: điều phù hợp do mục đích và người đọc trong đề bài quyết định, không phải do câu nào hay nhất nói chung.", facts: () => [['test', "cả hai phần của mục tiêu"]] },
  cands: { text: "Bốn lựa chọn. Một lựa chọn hợp với mục đích và người đọc; những lựa chọn khác là các câu hay nhưng làm sai việc.", facts: s => { const i = [0, 1, 3, 2][M.fitAt(s).k]; return [['trying', `(${M.CANDS[i]})`], ['fits', i === M.FIT_KEY ? 'yes' : 'no']]; } },
};
function smoothIn(u) { return M.smooth(0.04, 0.42, u); }
