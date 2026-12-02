// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, rule and quotation comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const q = s => `“${s}”`;
const rule = row => tbl(['', "quy tắc quyết định (2026-27)", "nếu không"], M.RULES[row].steps.map((st, i) => [`${i + 1}`, st.q.replace(/ AND /g, ' <b>AND</b> '), `${st.no}`]).concat([['', "mọi câu trả lời đều có", `${M.RULES[row].yes}`]]));
const desc = row => tbl(['score', "thang đánh giá nói rằng"], M.DESC[row].map((d, i) => [`${i + 1}`, d]));
const W = M.WEIGHT, F = M.field;

export const PAGES = [
  {
    kicker: "Chương 6", title: "Sustained Investigation", sub: "cuộc tìm tòi, thực hành, thử nghiệm và chỉnh sửa",
    body: `
<p class="lede">Hồ sơ AP 2-D Art and Design không có bài thi viết. ${M.SI.share}% số điểm đến từ một phần: một <b>Sustained Investigation</b> gồm ${M.SI.images} hình ảnh, một năm làm tác phẩm được dẫn dắt bởi một câu hỏi bạn đã chọn.</p>
<p>Thang đánh giá định nghĩa nó: một sustained investigation là ${q(`một nghiên cứu sâu, dựa trên cuộc tìm tòi, về chất liệu, quy trình và ý tưởng theo thời gian`)}. CED gọi nó là ${q("tác phẩm được thống nhất bởi một cuộc tìm tòi dẫn dắt duy nhất")}. Nó bao gồm thực hành, thử nghiệm và chỉnh sửa, và được kỳ vọng thể hiện sự tổng hợp khéo léo chất liệu, quy trình và ý tưởng.</p>
<p>Hình minh họa phủ kín một bức tường bằng ${M.SI.images} hình ảnh của một học sinh giả định, theo thứ tự cô ấy chọn. Sợi chỉ đỏ là cuộc tìm tòi của cô: một câu hỏi chạy xuyên suốt tất cả. Mỗi bản in xếp các tấm xanh bán trong suốt lên một hình tròn đỏ, là giờ trong ngày cô làm nó; qua các hình ảnh, số lượng và thứ tự các lớp thay đổi, vì đó là điều cô đang tìm tòi.</p>
<p>Chương này đi theo phần này từ đầu đến cuối: nó yêu cầu gì; cuộc tìm tòi khác chủ đề ở chỗ nào; cách tạo ra các khả năng và nghiên cứu chúng; thang đánh giá hiểu thực hành, thử nghiệm và chỉnh sửa là gì; chất liệu, quy trình và ý tưởng liên hệ với nhau ra sao; mỗi hàng trong bốn hàng của thang đánh giá được chấm thế nào; phần viết và các trường cho mỗi hình ảnh; trích nguồn và các quy định về AI; và lên kế hoạch cho cả năm. Selected Works, ${M.SW.share}% còn lại, nằm ở Chương 7.</p>`,
    cam: { target: [ST.wall, 0.2, 0], az: -6, el: 6, dist: 46 }, lit: 'thread', look: { tags: 0 }, scene: 'wall',
    fig: "Mười lăm hình ảnh, một cuộc tìm tòi",
  },
  {
    kicker: '6.1', title: "Phần này yêu cầu gì", sub: "15 hình ảnh: tác phẩm, quá trình và chi tiết",
    body: `
<p class="lede">Bạn nộp ${M.SI.images} hình ảnh số. Chúng được đánh giá cùng nhau, như một khối bằng chứng, chứ không phải từng cái một.</p>
<p>CED yêu cầu ${M.SI.images} hình ảnh này thể hiện:</p>
<ul>${M.NEEDS.map(n => `<li>${n}</li>`).join('')}</ul>
<p>Các hình ảnh có thể là <b>tác phẩm hoàn chỉnh</b>, <b>tư liệu quá trình</b> (bài nghiên cứu, thử nghiệm, tác phẩm đang làm dở) và <b>chi tiết</b>. Chỉ nên nộp ảnh chi tiết khi cần xem cận cảnh một tác phẩm làm bằng chứng của thực hành, thử nghiệm và chỉnh sửa hay của sự tổng hợp. Ảnh quá trình nên cho thấy cuộc tìm tòi, suy nghĩ và cách làm của bạn. Hướng dẫn chấm điểm nói hãy đánh giá tác phẩm hoàn chỉnh và tư liệu quá trình theo cùng tiêu chí.</p>
<p><b>Không bắt buộc thứ tự nào.</b> Hãy sắp xếp các hình ảnh sao cho cho thấy rõ nhất sự phát triển của cuộc tìm tòi, và cân nhắc chúng liên hệ với phần bạn viết ra sao. Trong hình minh họa, ${M.SI.images} của học sinh giả định gồm ${M.KIND_N('work')} tác phẩm, ${M.KIND_N('process')} ảnh quá trình và ${M.KIND_N('detail')} chi tiết; các nhãn đánh dấu những ảnh mà cô ghi kích thước là không áp dụng.</p>
<p>Mọi hình thức 2-D đều được tính: thiết kế đồ họa, ảnh số, nhiếp ảnh, cắt dán, thiết kế vải, dệt, thiết kế thời trang, minh họa thời trang, hội họa và in ấn nằm trong số các khả năng, cũng như ảnh tĩnh lấy từ video hay phim và ảnh ghép. Tác phẩm có thể làm ở lớp hoặc trong thời gian riêng, và có thể kéo dài hơn một năm học. Tác phẩm của phần này cũng có thể được nộp ở Selected Works, nhưng không bắt buộc.</p>`,
    cam: { target: [ST.wall, 0.6, 0], az: 4, el: 10, dist: 44 }, lit: 'process', look: { tags: 1 }, scene: 'wall',
    fig: "Tác phẩm, quá trình và một chi tiết",
  },
  {
    kicker: '6.2', title: "Cuộc tìm tòi, không phải chủ đề", sub: "quy tắc quyết định đầu tiên của thang đánh giá",
    body: `
<p class="lede">Hàng A của thang đánh giá bắt đầu bằng một câu hỏi, và nhiều hồ sơ dừng ở đó: bằng chứng bằng văn bản có nêu ra một cuộc tìm tòi <i>bằng cách mô tả sự khám phá và tìm hiểu</i> không?</p>
<p>Thang đánh giá bổ sung: ${q("Một câu hỏi hay một phát biểu chỉ nêu một chủ đề hoặc đề tài thì không phải là cuộc tìm tòi.")} Phần thuật ngữ của nó làm sự khác biệt trở nên chính xác:</p>
<ul>
<li><b>Cuộc tìm tòi (inquiry)</b>: ${q(M.TERMS.inquiry)}.</li>
<li><b>Chủ đề (theme)</b>: ${q(M.TERMS.theme)}.</li>
</ul>
<p>Chủ đề nói tác phẩm <i>nói về điều gì</i>. Cuộc tìm tòi nói bạn sẽ <i>tìm ra điều gì</i> khi làm: bạn sẽ thử chất liệu, quy trình hay ý tưởng nào, và điều gì có thể thay đổi. Dấu hỏi không làm nên một cuộc tìm tòi (${q(M.STATEMENTS[2].text)} chỉ nêu một chủ đề), và một cuộc tìm tòi không nhất thiết là câu hỏi: một phát biểu cũng có thể nêu điều sẽ được tìm hiểu.</p>
<p>Hình minh họa cho sáu phát biểu giả định đi qua cổng:</p>
${tbl(['statement', 'verdict'], M.STATEMENTS.map(s => [s.text, s.inquiry ? "<b>cuộc tìm tòi</b>" : "chủ đề hoặc đề tài"]))}
<p>Phép thử không phải tham vọng hay độ dài. Một cuộc tìm tòi ngắn vẫn đạt nếu nó mô tả sự khám phá và tìm hiểu; một đoạn văn dài, chân thành về một đề tài vẫn không đạt.</p>`,
    cam: { target: [ST.sort - 1.5, 1.2, 0], az: -4, el: 6, dist: 56 }, lit: 'gate', look: {}, scene: 'sort',
    fig: "Cuộc tìm tòi hay chủ đề?",
  },
  {
    kicker: '6.2', title: "Những câu hỏi lớn lên", sub: "hình thành và làm rõ cuộc tìm tòi (Kỹ năng 1.B, 2.A)",
    body: `
<p class="lede">Một cuộc tìm tòi thường được hình thành ở đầu quá trình xây dựng hồ sơ, từ trải nghiệm và ý tưởng của chính bạn, rồi được phát triển xuyên suốt. Các câu hỏi liên tục được hình thành, ghi lại, phát triển và đánh giá.</p>
<p>CED liệt kê các cách tìm ra một cuộc tìm tòi: suy ngẫm về tư liệu trải nghiệm của bạn; nghĩ về tác phẩm, kiến thức, kỹ năng, ý định và mục tiêu trước đây và hiện tại; hỏi về chất liệu, quy trình và ý tưởng; viết các câu hỏi mở bắt đầu bằng <i>nếu như</i>, <i>như thế nào</i>, <i>tại sao</i>; nhóm các câu hỏi giống nhau; và đánh giá, xếp hạng chúng theo <b>tiềm năng khám phá</b>. Trao đổi nhận xét với bạn học về việc câu hỏi của nhau có đủ sức duy trì một năm làm tác phẩm không.</p>
<p>Việc làm tác phẩm sau đó trả lời câu hỏi và làm nó thay đổi. Trong hình minh họa, một học sinh giả định bắt đầu ở ${M.QUESTS[0].when} với ${q(M.QUESTS[0].q)} Các thử nghiệm của cô cho thấy ${M.QUESTS[0].found}, nên đến ${M.QUESTS[1].when} cô hỏi ${q(M.QUESTS[1].q)} Buổi phê bình cho thấy ${M.QUESTS[1].found}, và đến ${M.QUESTS[2].when} câu hỏi của cô là ${q(M.QUESTS[2].q)}</p>
<p>Mỗi phiên bản hẹp hơn và dễ thử hơn phiên bản trước, và mỗi thay đổi đến từ điều tác phẩm bộc lộ. Dấu vết đó, được ghi lại bằng hình ảnh và văn bản, là điều thang đánh giá gọi là cuộc tìm tòi <b>dẫn dắt</b> sự tìm tòi: ${q(M.TERMS.guides)}.</p>`,
    cam: { target: [ST.qtree, 0.6, 0], az: -4, el: 6, dist: 62 }, lit: 'questions', look: {}, scene: 'qtree',
    fig: "Một câu hỏi, được chỉnh lại qua việc làm",
  },
  {
    kicker: '6.3', title: "Tạo ra các khả năng", sub: 'experience, documentation and feedback',
    body: `
      <p class="lede">The first skill is to generate possibilities for investigation. Possibilities start in experience, and survive by being documented.</p>
      <ul>
        <li>An <b>experience</b> is an event or occurrence: interacting with your actual surroundings, imagining abstract and fictional concepts, communication, and research. Reflecting on experiences often sparks questions.</li>
        <li><b>Documentation</b> is recording information. It takes many formats: ${M.DOC_FORMATS.join(', ')}. It becomes a resource you return to, and it can be shared with viewers or become part of the investigation itself.</li>
        <li><b>Feedback</b> is information about how someone responds to a work, informal or structured, spoken, written or nonverbal. Ideally it is constructive.</li>
      </ul>
      <p>The figure fills a sketchbook page with ${M.THUMBS} thumbnails, each a different arrangement of the same few parts. The student ranks ${M.RANKED.length} by their potential for discovery and enlarges one into a study. Quantity first, then judgment: a page of possibilities gives you something to choose between, and the rejected ones are still documentation.</p>
      <p>Thumbnails, photographs of the places you return to, swatches of a material, a list of what-if questions, a recording of a conversation: all of it can become evidence later. Date it and keep it.</p>`,
    cam: { target: [ST.thumbs - 0.2, 0.4, 0], az: -6, el: 8, dist: 44 }, lit: 'ranked', look: {}, scene: 'thumbs',
    fig: "Chín khả năng, một được theo đuổi",
  },
  {
    kicker: '6.3', title: "Nghiên cứu, truyền thống và bối cảnh", sub: "tìm tòi chất liệu, quy trình và ý tưởng (Kỹ năng 1.C–1.E)",
    body: `
      <p class="lede">Investigation includes research: discovering or verifying information. It can confirm your thinking or challenge it.</p>
      <ul>
        <li><b>Indirect and direct research.</b> Research can be indirect, such as examining how a designer’s work shows evidence of inquiry, or direct, such as talking with a physicist about the questions they asked and how they investigated them.</li>
        <li><b>Selecting components</b>. Choosing a material can be spontaneous or strategic. Consider its <b>inherent</b> attributes (observable, physical) and its <b>interpreted</b> ones (determined by context). Selecting one component leads to questions about the others: a material raises questions of process (how can it be used?) and of idea (what concepts and connotations go with it?).</li>
        <li><b>Context</b> is information about when, where, how, why and by whom a work was made and viewed. It affects how the maker and viewers interpret the work.</li>
        <li><b>Traditions.</b> Comparing your materials, processes and ideas with those of artists and designers in other contexts reveals what is distinctive about each. Knowing a tradition lets you decide whether to align with it or challenge it, and documenting its influence demonstrates integrity by acknowledging your references.</li>
        <li><b>Interpretation</b> is understanding based on personal experiences and perspectives. Viewers associate what they see with their own experiences, so asking them what they see is research too.</li>
      </ul>
      <p>In the figure, three kinds of research feed one material, ${M.MATERIAL.name}. Inherent: ${M.MATERIAL.inherent.join(', ')}. Interpreted: ${M.MATERIAL.interpreted.join(', ')}. Choosing it at once raises a question of process and a question of idea.</p>`,
    cam: { target: [ST.select, 0.4, 0], az: -4, el: 6, dist: 60 }, lit: 'material', look: {}, scene: 'select',
    fig: "Một chất liệu, ba nguồn, hai câu hỏi",
  },
  {
    kicker: '6.4', title: "Thực hành, thử nghiệm, chỉnh sửa", sub: "ba từ của thang đánh giá, được định nghĩa",
    body: `
<p class="lede">Hàng B được chấm theo thực hành, thử nghiệm và chỉnh sửa, và thang đánh giá định nghĩa từng thứ. Hãy dùng đúng từ của nó khi bạn viết.</p>
${tbl(['term', "thuật ngữ của thang đánh giá", "trong hình"], [["<b>Thực hành</b>", q(M.TERMS.practice), `một bài nghiên cứu nét được thử ${M.PRACTICE_N} lần; nét vững dần`], ["<b>Thử nghiệm</b>", q(M.TERMS.experimentation), "một mô-típ, mỗi ô đổi một biến số"], ["<b>Chỉnh sửa</b>", q(M.TERMS.revision), "một bản in được đổi sau khi dừng lại đánh giá"]])}
<p>CED bổ sung chi tiết. Thực hành nên hỗ trợ việc học và phát triển. Một thử nghiệm có thể bắt đầu từ câu hỏi đơn giản như <i>Nếu như…?</i>; nó là thử một điều khác đi, và kết quả có thể gây bất ngờ. Chỉnh sửa có thể tự phát (đổi nhanh khi đang làm) hoặc có phương pháp (đổi đáng kể sau khi dừng lại đánh giá), và thường dựa trên việc đưa <b>trạng thái thực tế và trạng thái mong muốn</b> của tác phẩm lại gần nhau.</p>
<p>Các thử nghiệm trong hình minh họa chỉ đổi một biến số mỗi lần: ${M.TRIALS.slice(1).map(t => t.v).join(', ')}. Đổi một thứ mỗi lần là điều làm kết quả đọc được: bạn có thể nói điều gì gây ra sự khác biệt.</p>
<p>Cả ba chỉ được tính cho hàng B khi chúng liên quan đến cuộc tìm tòi. Mười lăm thử nghiệm không liên quan cho thấy sự tò mò, chứ không phải một sustained investigation.</p>`,
    cam: { target: [ST.per - 0.5, 0, 0], az: -4, el: 6, dist: 46 }, lit: 'experiment', look: {}, scene: 'per',
    fig: "Thực hành, thử nghiệm, chỉnh sửa",
  },
  {
    kicker: '6.4', title: "Tư liệu quá trình", sub: "bằng chứng về sự phát triển và quyền tác giả",
    body: `
<p class="lede">Trong suốt cuộc tìm tòi, bạn ghi lại bằng hình ảnh và lời thực hành, thử nghiệm và chỉnh sửa của mình. Từ bản ghi đó, bạn chọn những hình ảnh cho thấy rõ nhất.</p>
<p>Thuật ngữ của thang đánh giá: <b>tư liệu quá trình</b> là ${q(M.TERMS.processDoc)}</p>
<ul>
<li>Nó có thể gồm mọi bài nghiên cứu hoặc tư liệu thăm dò bạn đã dùng, miễn là chúng cho thấy rõ quyền tác giả của bạn và sự phát triển của ý tưởng, chất liệu và quy trình.</li>
<li>Ảnh quá trình nên cho thấy bằng chứng của thực hành, thử nghiệm và chỉnh sửa, hoặc của sự tổng hợp: cái nhìn vào cuộc tìm tòi, suy nghĩ và cách làm của bạn.</li>
<li>Với hình ảnh ghi lại quá trình hoặc cho thấy chi tiết, hãy ghi không áp dụng (N/A) cho kích thước. Với tác phẩm hoàn chỉnh, ghi cao × rộng × sâu tính bằng inch; với tác phẩm số hoặc ảo, ghi kích thước hiển thị dự kiến.</li>
<li>Hướng dẫn chấm điểm cảnh báo: riêng tư liệu quá trình không xác lập quyền tác giả. Người chấm tìm các quan hệ thị giác và sự tổng hợp giữa ảnh quá trình và tác phẩm.</li>
</ul>
<p>Hình minh họa theo một tác phẩm giả định: một ${M.STAGES.slice(0, -1).join(', a ')}, rồi bản in hoàn chỉnh ${M.FINAL_SIZE[0]} × ${M.FINAL_SIZE[1]} in, và một chi tiết ở chỗ ba lớp chồng nhau, bằng chứng mà toàn bộ hình ảnh quá nhỏ để cho thấy.</p>
<p>Hãy chụp ảnh trong lúc làm. CED cảnh báo rằng hình ảnh không rõ, mất nét, thiếu tương phản, méo, quá sáng hoặc quá tối, hay có nền gây xao nhãng thì không giúp đạt kết quả tốt.</p>`,
    cam: { target: [ST.doc - 1.8, 0.2, 0], az: -4, el: 6, dist: 58 }, lit: 'stages', look: {}, scene: 'doc',
    fig: "Các giai đoạn, một tác phẩm, một chi tiết",
  },
  {
    kicker: '6.5', title: "Chất liệu, quy trình và ý tưởng", sub: "không liên quan, có liên quan, được tổng hợp",
    body: `
<p class="lede">Mỗi tác phẩm được làm từ ba loại thành phần, và hàng C hỏi chúng liên hệ với nhau ra sao.</p>
${tbl(['component', "thuật ngữ của thang đánh giá"], M.MPI.map(c => [`<b>${c.name}</b>`, `${c.def}`]))}
<p>Phần thuật ngữ bổ sung: ${q(M.AI_NOT_MATERIAL)}</p>
<p>CED mô tả ba khả năng: chất liệu, quy trình và ý tưởng có thể không liên quan về mặt thị giác hoặc rời rạc trong một tác phẩm; có thể có liên quan hoặc kết nối; hoặc có thể được <b>tổng hợp</b>, tức là ${q(M.TERMS.synthesis)}. Hình minh họa đưa ba mặt phẳng qua các trạng thái đó, cũng là ba mức điểm của hàng C.</p>
<p>Hãy viết về những thành phần ít hiển nhiên hơn. Ví dụ của CED: một bức vẽ cái cây làm bằng cành cây cháy xém trên tờ giấy nhặt được dưới đất. Thay vì ${q("than chì trên giấy")} và ${q('drawing')}, hãy viết chất liệu ${q("cành cây cháy xém trên giấy nhặt được")} và quy trình ${q("tìm nhặt, đốt, tái chế và vẽ quan sát")}. Phiên bản thứ hai cho thấy chất liệu và quy trình mang ý tưởng ra sao.</p>
<p>Ví dụ của CED về việc tiến tới sự tổng hợp: một học sinh tìm tòi tác động tiêu cực của con người lên môi trường bằng nhiếp ảnh số có thể chuyển sang quy trình <b>anthotype</b>, tạo ra những hình ảnh phù du bằng chất liệu nhạy sáng từ thực vật, để chính chất liệu và quy trình nói lên điều ý tưởng nói.</p>`,
    cam: { target: [ST.mpi, 0.4, 0], az: -6, el: 8, dist: 38 }, lit: 'ideas', look: {}, scene: 'mpi',
    fig: "Ba thành phần đến với nhau",
  },
  {
    kicker: '6.6', title: "Hàng A: Cuộc tìm tòi", sub: "bằng chứng bằng văn bản và hình ảnh về một cuộc tìm tòi",
    body: `
<p class="lede">Hàng A đọc câu trả lời của bạn cho đề viết 1 rồi đến các hình ảnh. Các quy tắc quyết định của nó chạy theo thứ tự, bắt đầu từ mức điểm 1; câu “không” đầu tiên quyết định điểm.</p>
${rule('A')}
<p>Quy tắc đầu tiên mang ghi chú từ trang 6.2: một câu hỏi hay phát biểu chỉ nêu một chủ đề hoặc đề tài thì không phải là cuộc tìm tòi, và được 1 điểm dù hình ảnh mạnh đến đâu. Quy tắc 2 hỏi hình ảnh có cho thấy cuộc tìm tòi đang được tìm hiểu không; <b>sự tìm hiểu</b> là ${q("một hành trình thử nghiệm và khám phá do cuộc tìm tòi dẫn dắt")}. Quy tắc 3 hỏi cuộc tìm tòi có <b>dẫn dắt</b> sự phát triển không: nó có dẫn đến thử nghiệm có định hướng, lựa chọn bố cục, quyết định về chất liệu hay đào sâu khái niệm, tạo ra sự thay đổi nhìn thấy được không.</p>
${desc('A')}
<p>Hình minh họa cho ba hồ sơ giả định đi xuống bậc thang. Một hồ sơ có cuộc tìm tòi rõ ràng và hình ảnh tìm hiểu nó, nhưng tác phẩm ngừng thay đổi sớm, sẽ dừng ở quy tắc 3: điểm 2.</p>`,
    cam: { target: [ST.rowA + 1.2, 0.4, 0], az: -4, el: 6, dist: 40 }, lit: 'ruleA', look: {}, scene: 'rowA',
    fig: "Hàng A, từng quyết định một",
  },
  {
    kicker: '6.6', title: "Hàng B: Thực hành, thử nghiệm, chỉnh sửa", sub: "bằng chứng thị giác, và văn bản mô tả nó",
    body: `
<p class="lede">Hàng B đọc câu trả lời của bạn cho đề viết 2 cùng với các hình ảnh. Nó cần cả hai loại bằng chứng, và điểm cao nhất đòi hỏi mỗi loại làm một việc cụ thể.</p>
${rule('B')}
${desc('B')}
<p>Hãy để ý bước nâng lên. Để được 2, bằng chứng thị giác và bằng văn bản về thực hành, thử nghiệm và chỉnh sửa phải <i>liên quan</i> đến sự tìm tòi. Để được 3, hình ảnh phải <i>cho thấy sự phát triển</i> (${q(M.TERMS.development)}) và văn bản phải <i>mô tả những cách</i> sự tìm tòi phát triển. Văn bản liệt kê các bước (“Tôi làm một bản in, rồi một bản nữa”) là có liên quan; văn bản nói mỗi thử nghiệm cho thấy gì và tác phẩm kế tiếp đã đổi ra sao nhờ nó thì mô tả sự phát triển.</p>
<p>Ảnh quá trình tốt là thứ làm sự phát triển nhìn thấy được: một thử nghiệm đặt cạnh tác phẩm mà nó đã làm thay đổi, hoặc một cặp trước và sau.</p>`,
    cam: { target: [ST.rowB + 1.2, 0.4, 0], az: -4, el: 6, dist: 40 }, lit: 'ruleB', look: {}, scene: 'rowB',
    fig: "Hàng B, từng quyết định một",
  },
  {
    kicker: '6.6', title: "Hàng C và D: tổng hợp và kỹ năng 2-D", sub: "chấm chỉ dựa trên hình ảnh",
    body: `
<p class="lede">Hàng C và D được đánh giá từ bằng chứng thị giác. Ở hàng C, bằng chứng bằng văn bản không được chấm điểm, nhưng việc đọc các câu trả lời có thể giúp nhận ra các quan hệ thị giác.</p>
<p><b>Hàng C: Chất liệu, quy trình và ý tưởng.</b></p>
${rule('C')}
<p><b>Hàng D: Kỹ năng 2-D.</b> Các mức được định nghĩa: sơ đẳng nghĩa là ${M.LEVELS.rudimentary}; trung bình, ${M.LEVELS.moderate}; tốt, ${M.LEVELS.good}; nâng cao, ${M.LEVELS.advanced}.</p>
${rule('D')}
<p>Quy tắc thứ ba của hàng D là điều cần lên kế hoạch: để được 3 cần một <b>dải kỹ năng từ tốt đến nâng cao ở mọi tác phẩm</b>, chứ không phải một tác phẩm trình diễn. Một tác phẩm nâng cao giữa những tác phẩm yếu sẽ dừng ở 2.</p>
<p>Kỹ năng 2-D là các yếu tố (${M.ELEMENTS.join(', ')}) và nguyên lý (${M.PRINCIPLES.join(', ')}). Hướng dẫn chấm điểm bổ sung: ${q("Hình ảnh tự động hóa không phải là bằng chứng của kỹ năng.")} Tiêu chí đánh giá áp dụng như nhau cho mọi phương tiện.</p>`,
    cam: { target: [ST.rowCD - 0.5, 0.6, 0], az: -4, el: 6, dist: 56 }, lit: 'ruleD', look: {}, scene: 'rowCD',
    fig: "Hàng C và D",
  },
  {
    kicker: '6.6', title: "Các hàng cộng lại thế nào", sub: "các hàng độc lập, có trọng số; ưu thế của bằng chứng",
    body: `
<p class="lede">${M.SI.images} hình ảnh được đánh giá chung theo bốn tiêu chí, mỗi tiêu chí chấm riêng từ 1 đến 3.</p>
<p>Ghi chú chấm điểm chung: chấm từng hàng độc lập theo tiêu chí của thang đánh giá, các quy tắc quyết định và <b>ưu thế của bằng chứng</b>; bắt đầu từ mức điểm 1; điểm có thể khác nhau giữa các hàng. Phần thuật ngữ định nghĩa ưu thế là ${q(M.TERMS.preponderance)}. Trong hàng giả định của hình minh họa, ${M.PREP.k} trên ${M.PREP.of} hình ảnh cho thấy tiêu chí: hơn một nửa. Một hình ảnh xuất sắc không gánh được cả hàng; một hình ảnh yếu cũng không làm chìm nó.</p>
<p>Điểm của phần được tính từ trọng số tương đối của bốn hàng:</p>
${tbl(['row', 'criterion', 'weight'], [['A', "Cuộc tìm tòi", `${W.A}%`], ['B', "Thực hành, thử nghiệm và chỉnh sửa", `${W.B}%`], ['C', "Chất liệu, quy trình và ý tưởng (tổng hợp)", `${W.C}%`], ['D', "Kỹ năng 2-D", `${W.D}%`]])}
<p>Hàng B và C cùng chiếm ${W.B + W.C}% của phần. Hình minh họa lần lượt cho ba hồ sơ giả định với các kiểu khác nhau: các hàng thực sự độc lập, nên một hồ sơ có thể được 1 ở cuộc tìm tòi và 3 ở sự tổng hợp.</p>
<p>Mỗi phần được ít nhất ${M.READERS} người chấm đọc. Cách điểm các phần kết hợp thành điểm AP từ 1 đến 5 nằm ở Chương 7.</p>`,
    cam: { target: [ST.weights - 0.8, 0.6, 0], az: -6, el: 8, dist: 46 }, lit: 'weights', look: {}, scene: 'weights',
    fig: "Bốn hàng, có trọng số",
  },
  {
    kicker: '6.7', title: "Phần viết và các trường", sub: "hai đề bài, mỗi đề 850 ký tự; năm trường cho mỗi hình ảnh",
    body: `
<p class="lede">Bạn trả lời hai đề bài, mỗi đề tối đa ${M.SI.prompt} ký tự, tính cả dấu cách. Chính tả, ngữ pháp và dấu câu không được đánh giá; tính liên quan thì có.</p>
<p><b>Đề bài 1</b> (chấm ở hàng A): ${q(M.PROMPTS[0])}</p>
<p><b>Đề bài 2</b> (chấm ở hàng B): ${q(M.PROMPTS[1])}</p>
<p>Những câu trả lời thành công nhất liên quan rõ ràng đến hình ảnh, trả lời trực tiếp và đầy đủ các đề bài, và cung cấp bằng chứng về một sustained investigation dựa trên cuộc tìm tòi, qua thực hành, thử nghiệm và chỉnh sửa.</p>
<p>Với mỗi hình ảnh, bạn cũng nêu:</p>
${tbl(['field', 'maximum'], M.FIELDS.map(f => [f.name, f.max ? `${f.max} ký tự, tính cả dấu cách` : "không áp dụng cho ảnh quá trình hoặc ảnh chi tiết"]))}
<p>Quy trình được ${F('proc').max} ký tự ở đây, so với ${M.SW_PROC} ở Selected Works: có chỗ để nêu tên các thử nghiệm và thay đổi đằng sau mỗi hình ảnh.</p>
<p>Một câu trả lời giả định cho đề bài 1, ${M.SAMPLE1_LEN} ký tự: ${q(M.SAMPLE1)} Nó nêu một quy trình được thử trên một ý tưởng, nói điều đã khám phá được, và nghiên cứu cùng một cuộc trò chuyện với AI đã định hình các câu hỏi, chứ không phải các hình ảnh, như thế nào.</p>`,
    cam: { target: [ST.write - 4.5, 0.8, 0], az: -4, el: 6, dist: 48 }, lit: 'prompts', look: {}, scene: 'write',
    fig: "Hai đề bài và năm trường",
  },
  {
    kicker: '6.8', title: "Sự trung thực, nguồn và AI", sub: "Artistic Integrity Agreement và các quy định về AI năm 2026-27",
    body: `
<p class="lede">Mọi tác phẩm nộp phải là sáng tạo nguyên bản của bạn. Khi nộp, bạn xác nhận: ${q(M.AFFIRM)}</p>
<p><b>Tác phẩm có sẵn.</b> Mọi bài nộp dùng ảnh chụp, hình ảnh hay tác phẩm có sẵn thuộc bất kỳ loại nào phải đồng thời:</p>
<ul>${M.PREEXISTING.map(p => `<li>${p}</li>`).join('')}</ul>
<p>Ghi nguồn trong trường trích nguồn hình ảnh. <b>Hình ảnh tự động hóa</b> là ${q(M.TERMS.automated)} Nó được tính là tư liệu nguồn có sẵn, phải được trích nguồn và biến đổi, và không được là thành phần thị giác chính của tác phẩm cuối.</p>
<p><b>AI</b>, như hướng dẫn chấm điểm 2026-27 nêu:</p>
${tbl(['allowed', "không được phép"], [[M.AI_ALLOWED[0], M.AI_NOT[0]], [M.AI_ALLOWED[1], M.AI_NOT[1]]])}
<p>Nếu hình ảnh do AI tạo sinh xuất hiện trong tác phẩm cuối được nộp, người chấm không tính nó làm bằng chứng và chỉ chấm các phần do học sinh tự làm. Không trích nguồn tác phẩm có sẵn, dùng AI tạo sinh cho tác phẩm cuối, hoặc nhận tác phẩm của người khác là của mình có thể khiến College Board hủy điểm. Cùng một tác phẩm không được nộp cho nhiều hơn một hồ sơ AP Art and Design.</p>`,
    cam: { target: [ST.ai, 1.2, 0], az: -4, el: 6, dist: 62 }, lit: 'genAI', look: {}, scene: 'ai',
    fig: "Nơi AI được phép",
  },
  {
    kicker: '6.9', title: "Lên kế hoạch cho cả năm", sub: "từ những khả năng đầu tiên đến hạn chót tháng Năm",
    body: `
<p class="lede">AP Digital Portfolio mở vào ${M.OPENS}. Hạn chót là ${M.DEADLINE}. Giữa hai mốc là một năm làm tác phẩm, và ${M.SI.images} hình ảnh ít hơn bạn tưởng khi tính cả thử nghiệm và chỉnh sửa.</p>
<p>Hình minh họa bày ra một kế hoạch giả định, từng tháng:</p>
${tbl(['month', 'images', 'focus'], M.PLAN.map((p, i) => [p.m, `${M.PLAN_CUM[i]}`, p.task]))}
<p>Những thói quen có ích cho mọi hàng:</p>
<ul>
<li><b>Viết cuộc tìm tòi sớm, và tiếp tục chỉnh nó.</b> Ghi ngày mỗi phiên bản và điều gì khiến nó đổi. Bản ghi đó là phần lớn của đề bài 1.</li>
<li><b>Chụp ảnh mọi giai đoạn</b>, đủ sáng và rõ nét, để sau này bạn chọn được ảnh quá trình thay vì tiếc là không có.</li>
<li><b>Mỗi lần chỉ đổi một thứ</b> khi thử nghiệm, và ghi lại mỗi thử nghiệm cho thấy gì. Bản ghi đó là phần lớn của đề bài 2.</li>
<li><b>Dùng thang đánh giá trong lúc làm.</b> CED gợi ý áp dụng nó theo hướng hình thành suốt năm, trong các buổi phê bình với bạn học và giáo viên.</li>
<li><b>Dành tháng cuối cho việc chọn và sắp xếp.</b> Chọn ${M.SI.images} hình ảnh cho thấy rõ nhất sự phát triển, xếp theo thứ tự kể lại nó, và viết trong giới hạn.</li>
</ul>`,
    cam: { target: [ST.year + 0.6, 1.0, 0], az: -4, el: 6, dist: 70 }, lit: 'images', look: {}, scene: 'year',
    fig: "Một năm, từng tháng",
  },
];

const wallU = s => M.U(s, 'wall');
const ruleFacts = row => s => { const c = M.cycle(s, `row${row}`, M.CASES[row].length), x = M.CASES[row][c.k]; return [['portfolio', x.who], ['answers', x.ans.map(a => a ? 'yes' : 'no').slice(0, M.stopAt(x.ans) + 1).join(', ')], ['score', `${M.score(row, x.ans)}`]]; };
const ruleText = row => `Hàng ${row}, ${M.RULES[row].name}: ${M.RULES[row].steps.length} quyết định, đọc từ mức điểm 1.`;
export const PLATES = {
  thread: { text: "Cuộc tìm tòi: một câu hỏi dẫn dắt chạy xuyên suốt cả phần, hình này đến hình khác.", facts: s => [["hình ảnh được hiển thị", `${M.wallShown(wallU(s))} of ${M.SI.images}`], ['section', `${M.SI.share}% số điểm`]] },
  works: { text: "Tác phẩm hoàn chỉnh: mỗi bản in xếp các tấm bán trong suốt lên hình tròn đỏ của giờ đó (giả định).", facts: () => [['works', `${M.KIND_N('work')}`], ['size', "cao × rộng × sâu, tính bằng inch"]] },
  process: { text: "Ảnh quá trình: bài nghiên cứu và thử nghiệm. Được đánh giá theo cùng tiêu chí với tác phẩm hoàn chỉnh.", facts: () => [["ảnh quá trình", `${M.KIND_N('process')}`], ['size', 'N/A']] },
  detail: { text: "Một chi tiết: cận cảnh, chỉ nộp khi nó cho thấy bằng chứng mà toàn bộ hình ảnh không thể cho thấy.", facts: () => [['details', `${M.KIND_N('detail')}`], ['size', 'N/A']] },
  belt: { text: "Các phát biểu giả định mà học sinh có thể viết cho đề bài 1, từng cái một.", facts: s => { const c = M.cycle(s, 'sort', M.STATEMENTS.length); return [['statement', `${c.k + 1} of ${M.STATEMENTS.length}`]]; } },
  gate: { text: "Quyết định đầu tiên của hàng A: bằng chứng bằng văn bản có nêu ra một cuộc tìm tòi bằng cách mô tả sự khám phá và tìm hiểu không?", facts: () => [["không phải cuộc tìm tòi", "một câu hỏi hay phát biểu chỉ nêu một chủ đề hoặc đề tài"]] },
  inquiryTray: { text: "Các phát biểu mô tả điều sẽ được tìm hiểu và khám phá.", facts: () => [['count', `${M.STATEMENTS.filter(s => s.inquiry).length} of ${M.STATEMENTS.length}`]] },
  themeTray: { text: "Các phát biểu chỉ nêu một đối tượng: một chủ đề hoặc một đề tài. Hàng A cho 1 điểm.", facts: () => [['count', `${M.STATEMENTS.filter(s => !s.inquiry).length} of ${M.STATEMENTS.length}`]] },
  statement: { text: "Phát biểu đang được xét.", facts: s => { const st = M.STATEMENTS[M.cycle(s, 'sort', M.STATEMENTS.length).k]; return [['verdict', st.inquiry ? 'inquiry' : "chủ đề hoặc đề tài"], ['why', st.why]]; } },
  questions: { text: "Ba phiên bản của một cuộc tìm tòi giả định, mỗi phiên bản được chỉnh theo điều việc làm tác phẩm phát hiện.", facts: () => M.QUESTS.map(x => [x.when, x.q]) },
  making: { text: "Việc làm giữa các phiên bản: thực hành và thử nghiệm trả lời câu hỏi và làm nó thay đổi.", facts: () => M.QUESTS.slice(0, -1).map(x => [x.when, `found: ${x.found}`]) },
  book: { text: "Một cuốn sổ phác thảo: tư liệu về trải nghiệm trở thành nguồn tài nguyên cho nghệ sĩ.", facts: () => [['formats', M.DOC_FORMATS.slice(0, 4).join(', ') + ' …']] },
  thumbs: { text: "Bản phác nhỏ: các khả năng nhanh, mỗi bản là một cách sắp xếp khác của cùng các thành phần.", facts: () => [['thumbnails', `${M.THUMBS}`]] },
  ranked: { text: 'The possibilities ranked by their potential for discovery.', facts: () => [['ranked', `${M.RANKED.length} of ${M.THUMBS}`]] },
  pursued: { text: "Khả năng được theo đuổi: phóng to thành một bài nghiên cứu.", facts: () => [['pursued', '1']] },
  material: { text: `Một chất liệu được chọn, ${M.MATERIAL.name}.`, facts: () => [['inherent', M.MATERIAL.inherent.join(', ')], ['interpreted', M.MATERIAL.interpreted.join(', ')]] },
  research: { text: "Nghiên cứu: khám phá hoặc kiểm chứng thông tin. Gián tiếp (xem tác phẩm) hoặc trực tiếp (trò chuyện với ai đó).", facts: () => M.SOURCES.map(x => [x.name.toLowerCase(), x.text]) },
  asks: { text: 'Selecting one component leads to questions about the others.', facts: () => M.ASKS.map(a => [a.to.toLowerCase(), a.q]) },
  practice: { text: `Thực hành: “${M.TERMS.practice}”.`, facts: () => [['tries', `${M.PRACTICE_N}`], ['shows', "nét vững dần"]] },
  experiment: { text: `Thử nghiệm: “${M.TERMS.experimentation}”.`, facts: () => M.TRIALS.slice(1).map((t, i) => [`test ${i + 1}`, t.v]) },
  revision: { text: `Chỉnh sửa: “${M.TERMS.revision}”.`, facts: () => [["dựa trên", "trạng thái thực tế và trạng thái mong muốn của tác phẩm"]] },
  stages: { text: "Tư liệu quá trình: bằng chứng về sự phát triển, dùng để chứng minh quyền tác giả.", facts: () => M.STAGES.slice(0, -1).map(x => [x, "kích thước không áp dụng"]) },
  final: { text: "Tác phẩm hoàn chỉnh mà các giai đoạn dẫn đến (giả định).", facts: () => [['size', `${M.FINAL_SIZE[0]} × ${M.FINAL_SIZE[1]} in`]] },
  detailD: { text: "Một hình ảnh chi tiết: cận cảnh chỗ ba lớp chồng nhau.", facts: () => [['size', 'N/A']] },
  materials: { text: `Chất liệu: ${M.MPI[0].def}.`, facts: () => [["không phải chất liệu", "Công cụ AI (khi chấm điểm)"]] },
  processes: { text: `Quy trình: ${M.MPI[1].def}.`, facts: () => [["giới hạn của trường", `${F('proc').max} ký tự mỗi hình ảnh`]] },
  ideas: { text: `Ý tưởng: ${M.MPI[2].def}.`, facts: s => [['now', M.MPI_STATES[M.mpiAt(M.U(s, 'mpi')).k]]] },
  unified: { text: "Tổng hợp: ba thành phần được tích hợp thành một kết quả thống nhất.", facts: () => [["hàng C", '3']] },
  ...Object.fromEntries(M.ROWS.flatMap(r => [
    [`rule${r}`, { text: ruleText(r), facts: () => M.RULES[r].steps.map((st, i) => [`${i + 1}. if no`, `${st.no}`]).concat([["tất cả đều có", `${M.RULES[r].yes}`]]) }],
    [`score${r}`, { text: "Mức điểm 1 đến 3. Câu “không” đầu tiên cho điểm nằm cạnh nó.", facts: ruleFacts(r) }],
    [`token${r}`, { text: "Một hồ sơ giả định đi xuống các quy tắc.", facts: ruleFacts(r) }],
  ])),
  weights: { text: "Trọng số của bốn hàng trong phần.", facts: () => M.ROWS.map(r => [`row ${r}`, `${W[r]}%`]) },
  rowScores: { text: "Mỗi hàng được chấm theo tiêu chí riêng, từ 1 đến 3. Điểm có thể khác nhau giữa các hàng.", facts: s => { const p = M.PORTFOLIOS[M.cycle(s, 'weights', M.PORTFOLIOS.length).k]; return [[p.name, M.ROWS.map(r => `${r} ${p.s[r]}`).join(' · ')]]; } },
  prep: { text: "Ưu thế: hơn một nửa số bằng chứng.", facts: () => [["cho thấy nó", `${M.PREP.k} of ${M.PREP.of}`]] },
  prompts: { text: `Hai đề bài, mỗi đề tối đa ${M.SI.prompt} ký tự, tính cả dấu cách.`, facts: () => [["đề bài 1", "hàng A"], ["đề bài 2", "hàng B"], ['sample', `${M.SAMPLE1_LEN} characters`]] },
  fields: { text: "Những gì bạn nêu cho mỗi hình trong 15 hình ảnh.", facts: () => M.FIELDS.map(f => [f.name.toLowerCase(), f.max ? `${f.max}` : "không áp dụng cho ảnh quá trình hoặc ảnh chi tiết"]) },
  phases: { text: "Quá trình nghệ thuật, từ nghiên cứu đến tác phẩm cuối được nộp.", facts: () => [['stages', M.PHASES.join(', ')]] },
  genAI: { text: "AI tạo sinh: được phép ở giai đoạn đầu; cấm ở tác phẩm cuối được nộp.", facts: () => [['allowed', M.PHASES.filter((_, i) => M.genAllowed(i)).join(', ')], ['prohibited', M.PHASES.at(-1)]] },
  editAI: { text: "AI không tạo sinh có thể được dùng để chỉnh sửa hình ảnh do học sinh tự làm ở mọi giai đoạn.", facts: () => [['allowed', "mọi giai đoạn"]] },
  source: { text: "Một hình ảnh có sẵn: được ghi nhận đầy đủ nguồn, và được biến đổi quan sát được qua thực hành, thử nghiệm và chỉnh sửa của chính học sinh.", facts: () => [['field', `trích nguồn hình ảnh, ${F('cite').max} ký tự`]] },
  months: { text: "Năm học, từ tháng Tám đến tháng Năm.", facts: () => [['opens', M.OPENS], ['deadline', M.DEADLINE]] },
  images: { text: "Hình ảnh làm ra, từng tháng (một kế hoạch giả định).", facts: s => { const k = M.yearMonth(M.U(s, 'year')); return [['month', M.PLAN[k].m], ['images', `${M.PLAN_CUM[k]} of ${M.SI.images}`]]; } },
  deadline: { text: "Hạn nộp năm 2027.", facts: () => [['deadline', M.DEADLINE]] },
};
