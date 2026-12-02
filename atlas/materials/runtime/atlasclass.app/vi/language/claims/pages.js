// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Quotations are verbatim from public-domain texts fetched for this
// chapter (the URL is beside each); the school-start-time argument and its evidence are written for Atlas.
import * as M from './model.js';
import { ST } from './world.js';

// a passage set off, with its source
const q = (t, who) => `<blockquote>${t}<cite>${who}</cite></blockquote>`;
const N = M.EVIDENCE.length;
const evTable = `<table class="data"><tr><th>loại</th><th>cho luận điểm ‘${M.TOPIC}’</th></tr>${M.EVIDENCE.map(e => `<tr><td>${e.name}</td><td>${e.eg}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Chương 2", title: "Luận điểm và chứng cứ", sub: "luận đề, dẫn chứng và việc giới hạn",
    body: `
      <p class="lede">An argument is a structure. It stands only if every part rests on something.</p>
      <p>The figure builds one from the ground up. Pieces of <b>evidence</b> go down first, each kind its own shape. On them stand <b>claims</b>, the reasons the writer gives. On the claims rests the <b>thesis</b> (red), the one main position the whole argument exists to defend.</p>
      <p>The College Board puts the idea in one sentence: writers make claims about subjects, rely on evidence that supports the reasoning that justifies the claim, and often acknowledge or respond to other, possibly opposing, arguments. This chapter takes each part of that sentence in turn:</p>
      <ul>
        <li>what a claim is, the ${N} kinds of evidence the course names, and when evidence is enough;</li>
        <li>the thesis, and how it can preview an argument’s structure;</li>
        <li>qualifying a claim with modifiers, counterarguments and alternative perspectives.</li>
      </ul>
      <p>These skills carry real weight. On the multiple-choice section, claims-and-evidence questions are ${M.WEIGHT.read} (reading) and ${M.WEIGHT.write} (writing). In all three essays, Row A of the rubric is the thesis point, and Row B, worth ${M.RUBRIC.rowB} of the ${M.RUBRIC.total} points, scores your evidence and commentary.</p>`,
    cam: { target: [ST.arch, 2.6, 0], az: -14, el: 14, dist: 46 }, lit: 'thesis', look: {}, scene: 'arch',
    fig: "Một lập luận, dựng từ nền lên",
  },
  {
    kicker: "3.A · luận điểm", title: "Luận điểm và chứng cứ", sub: "một quan điểm cần được bảo vệ, và điều bảo vệ nó",
    body: `
      <p class="lede">Một luận điểm là một quan điểm mà người đọc có thể nghi ngờ một cách hợp lý. Dẫn chứng là thứ làm sự nghi ngờ tan đi.</p>
      <p>Người viết truyền đạt quan điểm của mình qua một hoặc nhiều luận điểm cần được bảo vệ, và họ bảo vệ các luận điểm đó bằng dẫn chứng và/hoặc lập luận. Hai phép thử phân biệt một luận điểm với mọi thứ khác trong một văn bản:</p>
      <ul>
        <li><b>Có thể tranh luận với một luận điểm.</b> ‘The first bell rings at 7:25’ là một sự kiện: xem thời khóa biểu là xong chuyện. ‘The first bell rings too early’ là một luận điểm: ai đó có thể không đồng ý, nên nó cần được ủng hộ.</li>
        <li><b>Một luận điểm cần được bảo vệ.</b> Các luận điểm hiệu quả gợi sự quan tâm và cần được bảo vệ, chứ không chỉ nêu một sự thật hiển nhiên, ai cũng biết mà không cần bảo vệ hay biện minh.</li>
      </ul>
      <p>Trong hình, cột đỏ là một luận điểm không có gì bên dưới: một ý kiến, đang đung đưa. Rồi hai khối dẫn chứng trượt vào, và nó đứng vững.</p>
      <p>Luận điểm của người viết có nhiều cỡ. Luận đề là cỡ lớn nhất: luận điểm chính, bao trùm. Dưới nó là các luận điểm hỗ trợ, thường là câu chủ đề của các đoạn thân bài. Và một câu đơn lẻ cũng có thể mang một luận điểm nhỏ của riêng nó. Câu hỏi đọc hiểu yêu cầu bạn tìm luận điểm ở cả ba cỡ, và phân biệt chúng với dẫn chứng được đưa ra cho chúng.</p>
      <p>Thêm một điểm phân biệt: <b>lập luận</b> (reasoning) là sự suy nghĩ nối dẫn chứng với một luận điểm (‘because the body clock shifts later in the teenage years, an earlier bell cuts sleep’). Dẫn chứng không có lập luận là một đống sự kiện; lập luận không có dẫn chứng là một ý kiến mang hình dáng logic.</p>`,
    cam: { target: [ST.pillar, 2.6, 0], az: -12, el: 12, dist: 30 }, lit: 'claim1', look: {}, scene: 'pillar',
    fig: "Một luận điểm, và điều nó đứng trên",
  },
  {
    kicker: "3.A · các loại dẫn chứng", title: "Các loại dẫn chứng", sub: "sự kiện, giai thoại, thống kê, lời chứng …",
    body: `
      <p class="lede">Khóa học nêu tên ${N} loại dẫn chứng. Mỗi loại là một hình dạng khác nhau trong hình; lần lượt từng loại trồi lên.</p>
      <p>Dẫn chứng có thể gồm sự kiện (facts), giai thoại (anecdotes), phép loại suy (analogies), thống kê (statistics), ví dụ (examples), chi tiết (details), minh họa (illustrations), ý kiến chuyên gia (expert opinions), quan sát cá nhân (personal observations), trải nghiệm cá nhân (personal experiences), lời chứng (testimonies) hoặc thí nghiệm (experiments). Đây là mỗi loại một ví dụ cho cùng một luận điểm, ‘${M.TOPIC}’ (tất cả do Atlas viết; người và con số là giả định):</p>
      ${evTable}
      <p>Một vài cặp dễ nhầm:</p>
      <ul>
        <li>Một <b>giai thoại</b> (anecdote) là một câu chuyện có chuỗi sự việc; một <b>ví dụ</b> (example) là một trường hợp của một ý chung, có hay không có câu chuyện.</li>
        <li><b>Quan sát cá nhân</b> là điều người viết thấy xảy ra với người khác; <b>trải nghiệm cá nhân</b> là điều đã xảy ra với chính người viết.</li>
        <li><b>Lời chứng</b> (testimony) là lời kể của một nhân chứng; <b>ý kiến chuyên gia</b> là nhận định từ sự đào tạo. Y tá đếm số lượt khám vì đau đầu là làm chứng; nhà nghiên cứu giấc ngủ giải thích vì sao là đưa ra ý kiến.</li>
        <li>Một <b>phép loại suy</b> (analogy) tự nó không chứng minh được gì. Nó giải thích bằng so sánh, và chỉ tốt đến mức độ giống nhau mà nó tuyên bố.</li>
      </ul>
      <p>Trong kỳ thi, bạn sẽ được hỏi một đoạn văn dùng loại dẫn chứng nào, và thường xuyên hơn, nó làm gì ở đó.</p>`,
    cam: { target: [ST.kinds, 0.4, 0.6], az: -6, el: 46, dist: 44 }, lit: 'ev_statistic', look: {}, scene: 'kinds',
    fig: "Mười hai loại dẫn chứng",
  },
  {
    kicker: "3.A · việc mà dẫn chứng làm", title: "Dẫn chứng có mục đích", sub: "để minh họa, làm rõ, tạo không khí, nêu ví dụ, gợi liên tưởng hoặc khuếch đại",
    body: `
      <p class="lede">Người viết chọn dẫn chứng cho một việc. Hãy hỏi về từng mẩu: nó đang làm gì ở đây?</p>
      <p>Người viết dùng dẫn chứng có chiến lược và có chủ đích để <b>minh họa</b> (illustrate), <b>làm rõ</b> (clarify), <b>tạo không khí</b> (set a mood), <b>nêu ví dụ</b> (exemplify), <b>gợi liên tưởng</b> (associate) hoặc <b>khuếch đại</b> (amplify) một ý. Dẫn chứng được chọn có chiến lược làm ba việc cùng lúc: nó củng cố tính hợp lệ và lập luận của lập luận, nó chạm tới cảm xúc và giá trị của người đọc, và nó tăng uy tín của người viết.</p>
      <p>Jacob Riis, khi lập luận vào năm 1890 rằng các khu nhà trọ ở New York đang giết chết người thuê, dùng ba loại dẫn chứng chỉ trong vài câu:</p>
      ${q("In this block between Bayard, Park, Mulberry, and Baxter Streets, “the Bend” proper, the late Tenement House Commission counted 155 deaths of children in a specimen year (1882). Their per centage of the total mortality in the block was 68.28, while for the whole city the proportion was only 46.20. The infant mortality in any city or place as compared with the whole number of deaths is justly considered a good barometer of its general sanitary condition.", "Jacob Riis, <i>How the Other Half Lives</i> (1890), chương 5 (đã lược bỏ một dấu chú thích)")}
      ${''}
      <ul>
        <li><b>Số liệu thống kê</b> khuếch đại: 68.28 so với 46.20 biến ‘many children die here’ thành một mức chênh lệch đo được, so sánh được.</li>
        <li>Nguồn, một ủy ban của chính phủ, xây dựng uy tín: các con số không phải phỏng đoán của người viết.</li>
        <li>Câu thứ ba là lập luận, không phải dẫn chứng: nó cho người đọc biết vì sao số trẻ em chết đo được sức khỏe của một khu phố.</li>
      </ul>
      ${q("These figures speak for themselves, when it is shown that in the model tenement across the way at Nos. 48 and 50, where the same class of people live in greater swarms (161, according to the record), but under good management, and in decent quarters, the hearse called that year only twice, once for a baby.", "Riis, chương 5")}
      <p>Sự so sánh được chọn rất cẩn thận: ‘the same class of people’, đông đúc hơn, trong những tòa nhà tốt hơn. Nó đáp lại người đọc muốn đổ lỗi cho người thuê nhà, và gắn nguyên nhân vào nhà ở. Việc xe tang đến ‘only twice’ là một chi tiết tạo ra không khí mà riêng các số liệu không thể làm được.</p>`,
    cam: { target: [ST.kinds + 1.7, 0.8, 0], az: 16, el: 26, dist: 26 }, lit: 'ev_expert', look: {}, scene: 'kinds',
    fig: "Mỗi loại dùng để làm gì",
  },
  {
    kicker: "4.A · dẫn chứng đủ", title: "Đủ, và đúng ý", sub: "liên quan, cụ thể, đủ",
    body: `
      <p class="lede">Một lập luận hiệu quả chứa dẫn chứng đủ; dẫn chứng là đủ khi số lượng và chất lượng của nó đưa ra sự ủng hộ thích đáng cho lập luận.</p>
      <p>Cả số lượng lẫn chất lượng đều được tính. Ba mẩu yếu không cộng lại thành một mẩu mạnh. Hãy kiểm tra từng mẩu dẫn chứng bằng bốn câu hỏi:</p>
      <ul>
        <li><b>Liên quan</b>: nó có liên quan tới luận điểm này, hay tới một điều bên cạnh? Trong hình, luận điểm 2 là ‘${M.SAG.claim}’ Một trong các khối của nó (màu đỏ) là ‘${M.SAG.weak}’ Có thể đúng, nhưng nói về tiền, không phải về đường sá. Một người đọc cẩn thận gạt nó sang một bên, như hình rút nó ra, và luận điểm còn lại với quá ít: nó võng xuống, và luận đề nghiêng theo.</li>
        <li><b>Cụ thể</b>: nó có nêu một thời điểm, một nơi, một con số, một người không? ‘Many students are tired’ là chung chung; ‘in a survey of our ${M.SURVEY.n.toLocaleString('en-US')} students, ${Math.round(100 * M.SURVEY.under7)}% sleep under seven hours’ là cụ thể.</li>
        <li><b>Chính xác và đáng tin</b>: nó có đúng không, và nguồn của nó có ở vị trí để biết không?</li>
        <li><b>Mang tính đại diện</b>: nó điển hình, hay là một trường hợp nổi bật được khoác lên thành một quy luật? Một vụ tai nạn là một giai thoại, không phải một xu hướng.</li>
      </ul>
      <p>Thang chấm bài luận (Hàng B) dùng cùng một thước đo. Dẫn chứng ‘mostly general’ được ${M.RUBRIC.general} điểm trên ${M.RUBRIC.rowB}; cần ‘specific evidence to support all claims in a line of reasoning’ để được ${M.RUBRIC.specific} hoặc ${M.RUBRIC.rowB}.</p>
      <p>Rồi một khối liên quan, cụ thể trượt vào (màu xanh), và luận điểm 2 lại đứng thẳng.</p>`,
    cam: { target: [ST.sag + 1, 2.6, 0], az: -18, el: 14, dist: 40 }, lit: 'weak', look: {}, scene: 'sag',
    fig: "Rút khối không liên quan ra",
  },
  {
    kicker: "3.B · luận đề", title: "Luận điểm", sub: "luận điểm chính, bao trùm",
    body: `
      <p class="lede">Luận đề là luận điểm chính, bao trùm mà người viết tìm cách bảo vệ hoặc chứng minh bằng lập luận được dẫn chứng ủng hộ.</p>
      <p>Mọi lập luận đều có một luận đề, nhưng không phải lập luận nào cũng nêu nó trong một câu. Luận đề của người viết không nhất thiết là một câu đơn hay một phát biểu tường minh và có thể cần đọc kỹ cả văn bản mới nhận ra; khi nó được nêu trực tiếp, nó được gọi là <b>thesis statement</b> (câu luận đề).</p>
      <p>‘Civil Disobedience’ (1849) của Henry David Thoreau mở đầu bằng một châm ngôn nổi tiếng, nhưng châm ngôn ấy không hẳn là luận đề của ông:</p>
      ${q("I heartily accept the motto,—“That government is best which governs least;” and I should like to see it acted up to more rapidly and systematically. Carried out, it finally amounts to this, which also I believe—“That government is best which governs not at all;” and when men are prepared for it, that will be the kind of government which they will have.", "Henry David Thoreau, ‘Civil Disobedience’ (1849)")}
      ${''}
      <p>Vài đoạn sau, ông thu hẹp nó thành điều ông thực sự sẽ lập luận ủng hộ:</p>
      ${q("But, to speak practically and as a citizen, unlike those who call themselves no-government men, I ask for, not at once no government, but <i>at once</i> a better government.", "Thoreau")}
      <p>Để tìm luận đề, hãy hỏi: mọi thứ khác trong văn bản này tồn tại để chứng minh điều gì? Luận đề thường ở phần mở đầu, nhưng nó có thể đến muộn, trải ra hai câu, hoặc chỉ được ngụ ý. Luận đề cũng không phải chủ đề (government) hay đề tài (how much government we need); nó là quan điểm của người viết về chúng.</p>`,
    cam: { target: [ST.arch, 4.0, 0], az: 10, el: 8, dist: 38 }, lit: 'thesis', look: {}, scene: 'arch',
    fig: "Luận đề đứng trên các luận điểm của nó",
  },
  {
    kicker: "3.B · báo trước cấu trúc", title: "Một luận đề báo trước", sub: "các luận điểm sắp tới, theo thứ tự",
    body: `
      <p class="lede">Một câu luận đề có thể báo trước mạch lập luận của một lập luận: các luận điểm sắp tới, và thứ tự của chúng.</p>
      <p>Trong hình, luận đề mang ba cột mờ trước khi có luận điểm nào: những lời hứa. Rồi các luận điểm trồi lên vào đó, trước hết, sau đó, cuối cùng.</p>
      <p>Mary Wollstonecraft cho độc giả biết cuốn sách của bà sẽ được dựng như thế nào:</p>
      ${q("This discussion naturally divides the subject. I shall first consider women in the grand light of human creatures, who, in common with men, are placed on this earth to unfold their faculties; and afterwards I shall more particularly point out their peculiar designation.", "Mary Wollstonecraft, <i>A Vindication of the Rights of Woman</i> (1792), Lời mở đầu")}
      ${''}
      <p>John Stuart Mill làm điều tương tự ở đầu một chương, và nêu quan điểm của mình ngay trong một hơi:</p>
      ${q("It is necessary to consider separately these two hypotheses, each of which has a distinct branch of the argument corresponding to it. We can never be sure that the opinion we are endeavouring to stifle is a false opinion; and if we were sure, stifling it would be an evil still.", "John Stuart Mill, <i>On Liberty</i> (1859), chương 2")}
      ${''}
      <p>Hai giả thuyết là: ý kiến bị bịt miệng có thể đúng, và ngay cả khi sai, việc bịt miệng nó vẫn gây hại. Mỗi giả thuyết trở thành một nhánh của chương.</p>
      <p>Việc báo trước được phép, không bắt buộc. CED nói rõ: điều này không có nghĩa là một câu luận đề phải liệt kê các ý của một lập luận, các khía cạnh cần phân tích, hay dẫn chứng cụ thể sẽ dùng. Một luận đề chỉ liệt kê (‘This essay will discuss X, Y and Z’) thì báo trước mà không đưa ra quan điểm, và không được điểm nào.</p>`,
    cam: { target: [ST.preview, 3.0, 0], az: -10, el: 12, dist: 42 }, lit: 'pthesis', look: {}, scene: 'preview',
    fig: "Luận đề hứa các luận điểm của nó",
  },
  {
    kicker: "4.B · một luận đề có thể bảo vệ được", title: "Một luận đề cần được bảo vệ", sub: "không phải một sự thật, không phải đề bài, không phải cả hai phía",
    body: `
      <p class="lede">Trong mọi bài luận, Hàng A của thang chấm là một điểm: một luận đề đưa ra một quan điểm có thể bảo vệ được để đáp lại đề bài.</p>
      <p>Hình thử bốn luận đề ứng viên cho một đề bài, ‘${M.PROMPT}’ Chỉ một cái cần có luận điểm bên dưới:</p>
      <ul>
        ${M.THESES.map(t => `<li>‘${t.text}’ <i>${t.kind}</i>.</li>`).join('')}
      </ul>
      <p>Quy tắc chấm của thang nêu những cách trượt điểm: luận đề chỉ nhắc lại đề bài; nó không đưa ra quan điểm, hoặc quan điểm mơ hồ hay phải suy ra; nó nêu một sự thật hiển nhiên thay vì đưa ra một luận điểm cần bảo vệ; hoặc nó chỉ nói có lợi và có hại.</p>
      <p>Để viết một luận đề được điểm:</p>
      <ul>
        <li><b>Trả lời câu hỏi mà đề bài đặt ra</b>, bằng lời của bạn, với một phía rõ ràng.</li>
        <li><b>Làm cho nó có thể tranh luận</b>: một người đọc hợp lý có thể không đồng ý.</li>
        <li><b>Thêm một lý do</b> (‘because …’) nếu có thể. Một luận đề có thể thiết lập một mạch lập luận, nhưng không cần làm vậy mới được điểm.</li>
        <li><b>Đặt nó ở nơi người đọc sẽ thấy</b>. Nó có thể ở bất cứ đâu, và có thể dài hơn một câu nếu các câu nằm sát nhau, nhưng cuối phần mở bài là chỗ an toàn.</li>
      </ul>
      <p>Một luận đề có thể phức tạp mà không lưng chừng: ‘Later start times help most students, but only if bus routes are redrawn to match’ chọn một quan điểm và giới hạn nó.</p>`,
    cam: { target: [ST.defend, 4.2, 0], az: -10, el: 12, dist: 44 }, lit: 'candidate', look: {}, scene: 'defend',
    fig: "Chỉ một cái cần được nâng đỡ",
  },
  {
    kicker: "4.A · luận điểm, dẫn chứng, phần bình luận", title: "Đoạn thân bài", sub: "luận điểm, dẫn chứng và phần bình luận nối chúng",
    body: `
      <p class="lede">Việc dùng dẫn chứng hiệu quả dùng phần bình luận để thiết lập mối quan hệ logic giữa dẫn chứng và luận điểm mà nó ủng hộ.</p>
      <p>Một đoạn thân bài có ba phần làm việc, và hình xếp chúng chồng lên nhau: luận điểm ở trên, dẫn chứng ở dưới, và <b>phần bình luận</b> (màu đỏ) ở giữa. Không có phần bình luận, luận điểm lơ lửng trên dẫn chứng của nó, không gắn vào đâu. Phần bình luận là thứ buộc chúng lại.</p>
      <ol class="passage">
        <li><b>Luận điểm.</b> ${M.PARA.claim}</li>
        <li><b>Dẫn chứng.</b> ${M.PARA.evidence} (một học khu giả định)</li>
        <li><b>Phần bình luận.</b> ${M.PARA.commentary}</li>
      </ol>
      <p>Phần bình luận không phải là bản tóm tắt dẫn chứng (‘This shows that crashes went down’). Nó trả lời <i>so what</i>: vì sao dẫn chứng này chứng minh luận điểm này, nó loại trừ điều gì, người đọc giờ nên tin điều gì. Một phép thử hữu ích: che dẫn chứng đi; nếu câu còn lại vẫn giải thích được điều mà riêng dẫn chứng chưa nói, thì đó là phần bình luận.</p>
      <p>Hàng B chấm trực tiếp điều này. Một bài ‘summarizes the evidence but does not explain how the evidence supports the argument’ được ${M.RUBRIC.general} điểm; một bài ‘consistently explains how the evidence supports a line of reasoning’ được ${M.RUBRIC.rowB}.</p>
      <p>Một tỷ lệ ước chừng cho một đoạn thân bài: một luận điểm, một hoặc hai mẩu dẫn chứng, và phần bình luận ít nhất bằng phần dẫn chứng.</p>`,
    cam: { target: [ST.para, 2.4, 0], az: -14, el: 12, dist: 30 }, lit: 'commentary', look: {}, scene: 'para',
    fig: "Phần bình luận nối dẫn chứng với luận điểm",
  },
  {
    kicker: "4.A · dùng nguồn tư liệu", title: "Nguồn tư liệu, được lồng vào và trích dẫn", sub: "trích dẫn nguyên văn, diễn giải, tóm tắt; ghi nguồn cho từng cái",
    body: `
      <p class="lede">Người viết gắn tư liệu nguồn với lập luận của mình bằng cách lồng về mặt cú pháp thông tin được trích nguyên văn, diễn giải hoặc tóm tắt từ một hay nhiều nguồn vào ý tưởng của chính họ.</p>
      <p>Trong hình, ba nguồn giả định mỗi nguồn gửi một sợi chỉ (màu đỏ) vào lập luận, và mỗi sợi chỉ kết thúc bằng một trích dẫn. Ba cách đưa một nguồn vào:</p>
      <ul>
        <li><b>Trích nguyên văn</b> (quotation): chính những chữ của nguồn, đặt trong câu của bạn: Crash records show that the change ‘coincided with a decline’ (Source A).</li>
        <li><b>Diễn giải</b> (paraphrase): một đoạn được nói lại bằng lời của bạn, dài xấp xỉ bản gốc.</li>
        <li><b>Tóm tắt</b> (summary): ý chính của nguồn, ngắn hơn nhiều.</li>
      </ul>
      <p>Dùng cách nào, người viết cũng giới thiệu tư liệu nguồn bằng phần bình luận để lồng nó đúng cách vào mạch lập luận của mình, và phải ghi nhận lời lẽ, ý tưởng, hình ảnh, văn bản và tài sản trí tuệ khác của người khác bằng <b>ghi nguồn</b> (attribution), trích dẫn hoặc tham chiếu.</p>
      <p>Chọn giữa các nguồn (bài luận tổng hợp, Chương 5, làm rõ việc này đầy đủ):</p>
      <ul>
        <li>Một số nguồn đáng tin cậy hơn những nguồn khác. Hãy hỏi ai viết nó, họ biết gì, và họ được lợi gì.</li>
        <li><b>Quan điểm</b> (position) và <b>góc nhìn</b> (perspective) là khác nhau. Hai nguồn có thể giữ cùng một quan điểm từ những góc nhìn khác nhau: một nhà nghiên cứu an toàn giao thông và một phụ huynh lái xe buýt đều có thể ủng hộ giờ vào học muộn vì những lý do khác nhau.</li>
        <li>Những lập luận mạnh nhất nhận ra các thiên kiến và hạn chế của tư liệu và tính đến chúng. Mức độ một nguồn có hay không xét đến các quan điểm khác phản ánh mức độ thiên kiến của nó.</li>
        <li><b>Tổng hợp</b> (synthesis) đòi hỏi xem xét, giải thích và lồng lập luận của người khác vào lập luận của mình: chọn thông tin liên quan nhất và kết hợp tư liệu nguồn thích hợp, cụ thể thành một phần của lập luận, không phải một chuyến tham quan từng nguồn một.</li>
      </ul>`,
    cam: { target: [ST.sources, 1.6, 0], az: -8, el: 22, dist: 42 }, lit: 'cite', look: {}, scene: 'sources',
    fig: "Mọi nguồn đều được luồn vào và gắn nhãn",
  },
  {
    kicker: "3.C · giới hạn một luận điểm", title: "Giới hạn bằng các từ bổ nghĩa", sub: "cắt luận điểm cho vừa với sức dẫn chứng có thể chịu",
    body: `
      <p class="lede">Vì lập luận thường là một phần của cuộc trao đổi đang diễn ra, các lập luận hiệu quả thường tránh diễn đạt luận điểm, lập luận và dẫn chứng bằng những từ tuyệt đối.</p>
      <p>Thiếu hiểu biết về những điều phức tạp của một chủ đề hay một vấn đề có thể dẫn tới <b>đơn giản hóa quá mức</b> (oversimplification) hoặc <b>khái quát hóa</b> (generalizations). Trong hình, luận điểm ‘${M.QUALIFY.absolute}’ vươn quá phần được ủng hộ của nó ở cả hai phía, và phần vươn quá (màu đỏ) võng xuống. Các từ bổ nghĩa cắt nó cho vừa với những gì các cột đỡ được: ‘${M.QUALIFY.qualified}’</p>
      <p>Người viết có thể dùng có chiến lược từ, cụm từ và mệnh đề làm <b>modifiers</b> (từ bổ nghĩa) để giới hạn phạm vi của một lập luận:</p>
      <table class="data">
        <tr><th>từ</th><td>${M.MODIFIERS.words.join(', ')}</td></tr>
        <tr><th>cụm từ</th><td>${M.MODIFIERS.phrases.join('; ')}</td></tr>
        <tr><th>mệnh đề</th><td>${M.MODIFIERS.clauses.join('; ')}</td></tr>
      </table>
      <p>Thoreau, vài dòng sau phần mở đầu ‘Civil Disobedience’, giới hạn một cách chính xác:</p>
      ${q("Government is at best but an expedient; but most governments are usually, and all governments are sometimes, inexpedient.", "Thoreau, ‘Civil Disobedience’ (1849)")}
      ${''}
      <p>‘At best’, ‘most … usually’, ‘all … sometimes’: mỗi từ bổ nghĩa đặt đúng cỡ cho luận điểm. ‘All governments are inexpedient’ sẽ dễ bị bác bỏ; ‘all governments are sometimes inexpedient’ thì khó phủ nhận.</p>
      <p>Giới hạn không phải là làm yếu đi. Một luận điểm có giới hạn là luận điểm mà người viết có thể bảo vệ trọn vẹn; một luận điểm tuyệt đối mời gọi một phản ví dụ duy nhất làm nó sụp. Giới hạn quá mức (‘it might perhaps sometimes be possible’) là thất bại ngược lại: một luận điểm quá nhỏ để có ý nghĩa.</p>`,
    cam: { target: [ST.qualify, 3.6, 0], az: -10, el: 10, dist: 42 }, lit: 'overreach', look: {}, scene: 'qualify',
    fig: "Được cắt cho vừa với sự ủng hộ của nó",
  },
  {
    kicker: "3.C · phản biện", title: "Phản biện, nhượng bộ, bác lại", sub: "đáp lại phía bên kia",
    body: `
      <p class="lede">Người viết tăng uy tín khi họ bác bỏ, bác lại hoặc nhượng bộ các lập luận đối lập và dẫn chứng mâu thuẫn.</p>
      <p>Một <b>phản biện</b> (counterargument) là một luận điểm đối lập, hoặc dẫn chứng chống lại luận điểm của bạn. Trong hình nó đẩy từ bên cạnh (màu đỏ). Người viết có thể đáp lại theo ba cách, và CED định nghĩa từng cách:</p>
      <ul>
        <li><b>Concede</b> (nhượng bộ): chấp nhận toàn bộ hoặc một phần quan điểm hay luận điểm đối lập là đúng, đồng ý rằng nó đúng trong một hoàn cảnh khác, hoặc thừa nhận những hạn chế của chính lập luận của mình. Hình nhường đi một mảnh.</li>
        <li><b>Rebut</b> (bác lại): đưa ra một góc nhìn tương phản về một lập luận và dẫn chứng của nó, hoặc đưa ra dẫn chứng thay thế, để đề xuất rằng toàn bộ hoặc một phần của một luận điểm đối lập không có giá trị. Hình chống đỡ.</li>
        <li><b>Refute</b> (bác bỏ): chứng minh, bằng dẫn chứng, rằng toàn bộ hoặc một phần của một quan điểm hay luận điểm đối lập không có giá trị. Lời bác lại đáp lời; lời bác bỏ chứng minh.</li>
      </ul>
      <p>Thomas Paine, khi lập luận cho nền độc lập của Mỹ năm 1776, làm cả ba điều trong hai đoạn văn:</p>
      ${q("I have heard it asserted by some, that as America hath flourished under her former connexion with Great-Britain, that the same connexion is necessary towards her future happiness, and will always have the same effect. Nothing can be more fallacious than this kind of argument. We may as well assert that because a child has thrived upon milk, that it is never to have meat, or that the first twenty years of our lives is to become a precedent for the next twenty.", "Thomas Paine, <i>Common Sense</i> (1776)")}
      ${q("But she has protected us, say some. That she has engrossed us is true, and defended the continent at our expence as well as her own is admitted, and she would have defended Turkey from the same motive, viz. the sake of trade and dominion.", "Paine")}
      ${''}
      <p>‘I have heard it asserted by some’ và ‘say some’ đưa ra các phản biện; ‘Nothing can be more fallacious’ và phép loại suy sữa-và-thịt bác lại phản biện đầu. ‘Is true … is admitted’ nhượng bộ về việc Anh có che chở, và bước ngoặt (‘from the same motive’) bác lại điều mà sự che chở ấy bị cho là chứng minh: nước Anh bảo vệ thương mại của mình, không phải nước Mỹ.</p>
      <p>Các từ nối có thể dùng để đưa ra phản biện: <i>some argue</i>, <i>critics claim</i>, <i>admittedly</i>, <i>granted</i>, <i>of course</i>, <i>it is true that</i>, theo sau là bước ngoặt: <i>but</i>, <i>yet</i>, <i>however</i>, <i>even so</i>. Không phải lập luận nào cũng đề cập rõ ràng một phản biện.</p>`,
    cam: { target: [ST.counter - 2.5, 3.0, 0], az: -12, el: 12, dist: 46 }, lit: 'push', look: {}, scene: 'counter',
    fig: "Một cú đẩy, một mảnh được nhường, một sự chống đỡ",
  },
  {
    kicker: "4.C · giới hạn luận điểm của chính bạn", title: "Nhượng bộ trong bài viết của bạn", sub: "thừa nhận một điểm, rồi xoay chiều",
    body: `
      <p class="lede">The exam asks you to qualify a claim using modifiers, counterarguments, or alternative perspectives. The most useful sentence shape for it is the concession followed by a turn.</p>
      <p>Dwight Eisenhower’s farewell address (1961) concedes and turns in two short sentences, about a defense industry he had helped build:</p>
      ${q("We recognize the imperative need for this development. Yet we must not fail to comprehend its grave implications.", "Dwight D. Eisenhower, Diễn văn từ biệt, 17 tháng 1 năm 1961")}
      ${q("In the councils of government, we must guard against the acquisition of unwarranted influence, whether sought or unsought, by the military-industrial complex.", "Eisenhower")}
      ${''}
      <p>The concession (‘imperative need’) costs him nothing he needs: he never argued against having a defense industry. The turn (‘Yet’) carries his real claim. And the modifiers in the second sentence set its size: not all influence, but ‘unwarranted influence’; not only influence someone seeks, but ‘whether sought or unsought’.</p>
      <p>Three moves for your own essays:</p>
      <ul>
        <li><b>Concede, then turn</b>: <i>Although</i> early start times let students work afternoon jobs, <i>the</i> lost sleep costs more than the extra hours earn.</li>
        <li><b>Set conditions</b>: Later start times help most, <i>provided</i> bus routes are redrawn.</li>
        <li><b>Name a perspective</b>: <i>For a student who drives to school</i>, the change is a matter of safety, not comfort.</li>
      </ul>
      <p>In the figure the rebuttal (blue) braces the structure after the concession has been given up. A concession you cannot answer is not a concession; it is the other side’s win. Concede only what you can afford, and always turn.</p>`,
    cam: { target: [ST.counter - 4, 2.8, 0], az: 18, el: 10, dist: 36 }, lit: 'brace', look: {}, scene: 'counter',
    fig: "Nhượng bộ những gì bạn chịu được, rồi chống đỡ",
  },
  {
    kicker: "3.C · các góc nhìn thay thế", title: "Một cuộc trò chuyện đang diễn ra", sub: "dẫn chứng ủng hộ, bổ sung hoặc mâu thuẫn",
    body: `
      <p class="lede">Bước vào một cuộc trò chuyện đang diễn ra về một chủ đề một cách hiệu quả nghĩa là tiếp xúc với những quan điểm đã được xem xét và tranh luận.</p>
      <p>Mill lập luận về việc biết phía bên kia, tốt hơn hầu hết các nhà văn sau ông:</p>
      ${q("He who knows only his own side of the case, knows little of that. His reasons may be good, and no one may have been able to refute them. But if he is equally unable to refute the reasons on the opposite side; if he does not so much as know what they are, he has no ground for preferring either opinion.", "John Stuart Mill, <i>On Liberty</i> (1859), chương 2")}
      ${''}
      <p>Dẫn chứng và nguồn sẽ <b>ủng hộ</b>, <b>bổ sung</b> hoặc <b>mâu thuẫn</b> với luận đề của người viết. Trong hình có ba khối mới đến:</p>
      <ul>
        ${M.NEWEV.map(e => `<li><b>${e.name}</b>: ${e.text}.</li>`).join('')}
      </ul>
      <p>Sự ủng hộ thêm sức nặng cho một luận điểm đã nêu; sự bổ sung thêm một lý do mới; sự mâu thuẫn rơi xuống dưới phần luận đề đã khẳng định quá nhiều (màu đỏ), và nó võng xuống. Việc xem xét và dùng dẫn chứng mới có thể đòi hỏi sửa câu luận đề và/hoặc thay đổi mạch lập luận. Vì thế ‘${M.REVISED.before}’ trở thành ‘${M.REVISED.after}’</p>
      <p>Một <b>góc nhìn thay thế</b> (alternative perspective) là một cách khác để nhìn vấn đề (của người lái xe buýt, của huấn luyện viên, của phụ huynh làm ca đêm), không chỉ là quan điểm đối lập. Nêu một góc nhìn và cho thấy luận điểm của bạn vẫn đúng ở đâu, hoặc không đúng ở đâu, là một cách giới hạn luận điểm, và đó là một trong những nước đi mà điểm sophistication (Hàng C) thưởng: ‘identifying and exploring complexities or tensions’.</p>`,
    cam: { target: [ST.revise + 1.5, 3.0, 0], az: -14, el: 14, dist: 44 }, lit: 'rcontradict', look: {}, scene: 'revise',
    fig: "Dẫn chứng mới, và một luận đề được sửa",
  },
  {
    kicker: "3.A · câu hỏi đọc hiểu", title: "Câu hỏi đọc hiểu về luận điểm", sub: "luận điểm, dẫn chứng, và điều nó phục vụ",
    body: `
      <p class="lede">Khoảng một nửa Phần I là câu hỏi đọc hiểu về hai đoạn văn. Câu hỏi về luận điểm và dẫn chứng có vài dạng dễ nhận ra.</p>
      <ul>
        <li><b>Xác định luận điểm</b>: ‘Which of the following best states the writer’s claim in lines 12–18?’ hoặc ‘the writer’s position on …’. Chọn phương án nêu một quan điểm mà đoạn văn bảo vệ, không phải một chi tiết hay chủ đề.</li>
        <li><b>Chức năng của dẫn chứng</b>: ‘The example in the third paragraph serves primarily to …’. Đáp án nêu dẫn chứng làm gì cho một luận điểm (minh họa, ủng hộ, bác bỏ, giới hạn), không chỉ nó nói gì.</li>
        <li><b>Loại dẫn chứng</b>: ‘In lines 20–24 the writer relies chiefly on …’ (giai thoại, thống kê, lời chuyên gia, phép loại suy).</li>
        <li><b>Luận đề và việc báo trước nó</b>: ‘Which of the following best describes the overarching thesis?’ hoặc ‘The first paragraph prepares the reader for …’.</li>
        <li><b>Việc giới hạn</b>: ‘The writer qualifies the claim in line 9 by …’, hoặc ‘the phrase “at best” serves to …’ (giới hạn, nhượng bộ, thừa nhận).</li>
        <li><b>Phản biện</b>: ‘In lines 30–35 the writer addresses the objection that …’; ‘the writer concedes that … but argues …’.</li>
      </ul>
      <p>Những thói quen có ích:</p>
      <ul>
        <li>Trước khi đọc các phương án, hãy tự nói bằng lời của bạn những dòng đó đang làm gì trong lập luận.</li>
        <li>Một phương án có thể đúng với đoạn văn mà vẫn sai với câu hỏi: nó mô tả một đoạn khác, hoặc điều dẫn chứng nói thay vì điều nó làm.</li>
        <li>Chú ý các động từ và mức độ. ‘Proves’, ‘always’, ‘rejects entirely’ thường mạnh hơn đoạn văn; ‘suggests’, ‘acknowledges’, ‘qualifies’ thường khớp với một người viết cẩn trọng.</li>
      </ul>`,
    cam: { target: [ST.arch, 2.4, 0], az: 24, el: 22, dist: 44 }, lit: 'claims', look: {}, scene: 'arch',
    fig: "Tìm từng phần và điều nó chứa",
  },
  {
    kicker: "4.A · câu hỏi viết", title: "Câu hỏi viết về dẫn chứng", sub: "dẫn chứng nào ủng hộ luận điểm tốt nhất",
    body: `
      <p class="lede">Câu hỏi viết đưa cho bạn bản nháp của một học sinh với các câu được đánh số và yêu cầu bạn sửa nó đúng như ý người viết. Những câu về luận điểm và dẫn chứng nằm trong số phổ biến nhất.</p>
      <ul>
        <li><b>Ủng hộ tốt nhất</b>: ‘The writer wants to add evidence to support the claim in sentence 4. Which of the following best accomplishes this goal?’ Đáp án cụ thể và liên quan tới luận điểm đó, không phải chủ đề của bài nói chung.</li>
        <li><b>Xác lập quan điểm tốt nhất</b>: ‘Which version of sentence 3 best establishes the writer’s position on the main argument?’ Hãy đọc cả bản nháp trước: phiên bản đúng nêu luận điểm mà phần còn lại của bản nháp bảo vệ.</li>
        <li><b>Mở rộng một sự nhượng bộ</b> hoặc <b>đưa vào một phản biện</b>: đáp án nêu luận điểm của phía bên kia một cách công bằng, về cùng một vấn đề.</li>
        <li><b>Giới hạn một luận điểm</b>: đáp án giới hạn phạm vi của nó bằng một từ bổ nghĩa mà dẫn chứng của bản nháp biện minh được.</li>
      </ul>
      <p>Trong hình, có ba phương án được đưa vào chỗ trống dưới một luận điểm (màu đỏ), ‘${M.SAG.claim}’:</p>
      <ul>
        ${M.CHOICES.map(c => `<li><b>${c.name}</b>: ‘${c.text}’</li>`).join('')}
      </ul>
      <p>Khối quá chung chung thì đúng chủ đề nhưng không chạm tới luận điểm: mệt không giống với không an toàn. Khối lạc khỏi luận điểm nói về một lợi ích khác. Chỉ khối thứ ba nói về tài xế tuổi teen và an toàn, và đủ cụ thể để được tính.</p>
      <p>Các cái bẫy lặp lại: một phương án đúng nhưng lạc khỏi luận điểm; một phương án liên quan nhưng mơ hồ; một phương án sinh động nhưng không mang tính đại diện; một phương án ủng hộ quan điểm đối lập; một phương án chỉ nhắc lại luận điểm bằng lời khác.</p>`,
    cam: { target: [ST.choose + 3, 2.8, 0], az: -12, el: 14, dist: 36 }, lit: 'fit', look: {}, scene: 'choose',
    fig: "Khối nào khớp với luận điểm?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const kind = s => M.EVIDENCE[M.turn(s, 'kinds', N).k];
const evPlate = e => ({ text: `${e.name}: ${e.def}.`, facts: () => [["thường dùng để", e.use], ["ví dụ", e.eg]] });
export const PLATES = {
  evidence: { text: "Dẫn chứng: thứ mà các luận điểm đứng trên. Mỗi loại có hình dạng riêng ở đây; dưới ba luận điểm này là sáu mẩu thuộc sáu loại.", facts: () => [["loại ở đây", M.ARCH.flat().map(k => M.EV[k].name.toLowerCase()).join(', ')]] },
  claims: { text: "Các luận điểm: những lý do khiến luận đề đúng, mỗi luận điểm là một quan điểm cần được bảo vệ riêng. Trong một bài luận, thường là câu chủ đề của một đoạn thân bài.", facts: () => [['claims', `${M.ARCH.length}`], ["mỗi luận điểm trên", "2 mẩu dẫn chứng"]] },
  thesis: { text: "Luận đề: luận điểm chính, bao trùm mà cả lập luận tồn tại để bảo vệ. Nó đặt trên các luận điểm, không trực tiếp trên dẫn chứng.", facts: s => [['now', M.archStep(M.U(s, 'arch')) || "đang hạ xuống"]] },
  claim1: { text: "Một luận điểm: một quan điểm mà người đọc có thể nghi ngờ. Không có dẫn chứng, nó chỉ là một ý kiến.", facts: s => [['now', M.pillarStep(M.U(s, 'pillar'))]] },
  support: { text: "Dẫn chứng của nó: ở đây là số liệu thống kê và ý kiến của một chuyên gia. Dẫn chứng và/hoặc lập luận là thứ bảo vệ một luận điểm.", facts: () => [['kinds', "thống kê, ý kiến chuyên gia"]] },
  kinds: { text: `${N} loại dẫn chứng mà CED liệt kê, mỗi loại một ô. Lần lượt từng loại trồi lên.`, facts: s => [['now', kind(s).name], ['', kind(s).def]] },
  ...Object.fromEntries(M.EVIDENCE.map(e => [`ev_${e.key}`, evPlate(e)])),
  held: { text: "Dẫn chứng liên quan: nó có liên quan tới luận điểm mà nó đứng dưới.", facts: () => [['claim', M.SAG.claim]] },
  weak: { text: "Dẫn chứng không liên quan: có thể đúng, nhưng nói về điều gì đó khác với luận điểm này. Lấy nó đi không làm thay đổi điều luận điểm cần, và cho thấy thứ thực sự đỡ nó là gì.", facts: () => [["nó nói", M.SAG.weak], ["luận điểm nói về", "an toàn giao thông, không phải tiền bạc"]] },
  strong: { text: "Dẫn chứng liên quan, cụ thể: nói về luận điểm này, có thời gian, địa điểm hoặc con số. Điều luận điểm cần từ đầu đến giờ.", facts: () => [['sufficient', "số lượng và chất lượng cùng nhau"]] },
  sagclaim: { text: "Hai luận điểm dưới một phần của luận đề. Một luận điểm chỉ ngang bằng như chỗ đỡ yếu nhất của nó, và luận đề nghiêng theo.", facts: s => [['now', M.sagStep(M.U(s, 'sag'))]] },
  pthesis: { text: "Một luận đề báo trước: các cột mờ của nó là những luận điểm nó hứa hẹn, theo thứ tự nó gọi tên.", facts: () => [['order', M.PREVIEW.join(', ')], ['required?', "không: một luận đề có thể báo trước, không phải bắt buộc"]] },
  ppillars: { text: "Các luận điểm, mỗi cái trồi lên đúng chỗ mà luận đề đã hứa. Mạch lập luận đi theo phần báo trước.", facts: s => [["tại chỗ", `${M.previewU(M.U(s, 'preview')).filter(v => v > 0.9).length} of ${M.PREVIEW.length}`]] },
  prompt: { text: "Đề bài. Một luận đề phải đáp lại nó, bằng một quan điểm riêng, không nhắc lại nó.", facts: () => [['prompt', M.PROMPT]] },
  dpillars: { text: "Luận điểm và dẫn chứng: chỉ một luận đề có thể bảo vệ được mới cần chúng. Một sự thật thì đã nằm trên mặt đất rồi.", facts: () => [["cần bởi", "một quan điểm mà ai đó có thể tranh cãi"]] },
  candidate: { text: "Một luận đề ứng viên, được kiểm tra theo Hàng A.", facts: s => { const t = M.THESES[M.turn(s, 'defend', M.THESES.length).k]; return [['thesis', t.text], ['verdict', t.kind]]; } },
  pclaim: { text: "Luận điểm: câu chủ đề, một quan điểm mà đoạn văn này sẽ chứng minh.", facts: () => [['', M.PARA.claim]] },
  pevidence: { text: "Dẫn chứng: sự ủng hộ cụ thể, liên quan (ở đây là hồ sơ tai nạn của một học khu giả định).", facts: () => [['', M.PARA.evidence]] },
  commentary: { text: "Phần bình luận: lời giải thích của người viết về việc dẫn chứng chứng minh luận điểm như thế nào và vì sao. Không có nó, luận điểm lơ lửng.", facts: () => [['', M.PARA.commentary]] },
  essay: { text: "Lập luận của bạn: các nguồn được dùng trong đó, không phải thay cho nó.", facts: () => [["nguồn được trích dẫn", `${M.SOURCES.length}`]] },
  ...Object.fromEntries(M.SOURCES.map(sr => [`src${sr.key}`, { text: `${sr.name}: ${sr.what} (giả định).`, facts: () => [["được đưa vào bằng", sr.mode], ['perspective', sr.perspective]] }])),
  cite: { text: "Trích dẫn: mỗi câu trích nguyên văn, diễn giải hoặc tóm tắt đều được ghi nguồn. Trong bài luận tổng hợp, là (Source A) hoặc phần mô tả nguồn.", facts: s => [['cited', `${Math.min(3, Math.floor(M.srcU(M.U(s, 'sources')).n + 0.05))} of ${M.SOURCES.length}`]] },
  gap: { text: "Một luận điểm thiếu một chỗ đỡ, nghiêng về phía chỗ trống.", facts: () => [['claim', M.SAG.claim]] },
  ...Object.fromEntries(M.CHOICES.map(c => [c.key, { text: `${c.name}: ‘${c.text}’`, facts: () => [["có khớp không?", c.key === 'fit' ? "có: đúng luận điểm và cụ thể" : c.key === 'general' ? "không: đúng chủ đề, quá mơ hồ để chạm tới luận điểm" : "không: nói về một lợi ích khác"]] }])),
  qpillars: { text: "Sự ủng hộ: hai luận điểm trên dẫn chứng của chúng. Một luận điểm có thể rộng như thế này, và không hơn.", facts: () => [['evidence', "4 mẩu"]] },
  qslab: { text: "Luận điểm có giới hạn, được các từ bổ nghĩa cắt cho vừa với những gì dẫn chứng đỡ được.", facts: () => [['qualified', M.QUALIFY.qualified]] },
  overreach: { text: "Phần vươn quá tay: một luận điểm tuyệt đối vươn quá chỗ đỡ của nó. Một phản ví dụ sẽ làm nó sụp.", facts: () => [['absolute', M.QUALIFY.absolute], ["cắt gọt bằng", M.MODIFIERS.words.slice(0, 5).join(', ')]] },
  cstruct: { text: "Một lập luận: hai luận điểm dưới một luận đề.", facts: s => [['now', M.counterStep(M.U(s, 'counter'))]] },
  push: { text: "Một phản biện: một luận điểm đối lập, hoặc dẫn chứng mâu thuẫn, ép vào luận đề.", facts: () => [["được dẫn vào bằng", "some argue, critics claim, it is said"]] },
  concede: { text: "Một sự nhượng bộ: chấp nhận một phần phía bên kia là đúng, hoặc đúng trong hoàn cảnh khác, hoặc thừa nhận một giới hạn của lập luận của chính mình.", facts: () => [['signals', "admittedly, granted, it is true that"]] },
  brace: { text: "Một lời bác lại: một góc nhìn tương phản hoặc dẫn chứng thay thế cho thấy luận điểm đối lập, hoặc một phần của nó, không có giá trị. Với dẫn chứng chứng minh được điều đó, nó là một lời bác bỏ.", facts: () => [['signals', "but, yet, however, even so"]] },
  rthesis: { text: "Luận đề, trước và sau dẫn chứng mới.", facts: s => { const p = M.reviseU(M.U(s, 'revise')); return [['now', p.fix > 0.5 && p.back < 0.5 ? M.REVISED.after : M.REVISED.before]]; } },
  rcut: { text: "Điều luận đề đã khẳng định quá nhiều: “every” high school. Dẫn chứng mâu thuẫn cho thấy nó không đúng ở đâu.", facts: () => [['before', M.REVISED.before], ['after', M.REVISED.after]] },
  ...Object.fromEntries(M.NEWEV.map(e => [`r${e.key}`, { text: `Dẫn chứng mới đối với luận đề: ${e.name.toLowerCase()}.`, facts: () => [['', e.text]] }])),
};
