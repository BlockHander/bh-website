// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; quotations are the College Board's words (AP Art and Design Course
// and Exam Description, Fall 2026, and the 2026 Scoring Guidelines).
import * as M from './model.js';
import { ST } from './world.js';

const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a quotation from the College Board, set off, with where it is from
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const lim = k => M.limit(k), F = M.SW_FIELDS, SIR = k => M.SI_ROWS.find(r => r.key === k);
const n = M.SW.works;

export const PAGES = [
  {
    kicker: "Chương 7", title: "Selected Works và cách trình bày", sub: "tổng hợp, phê bình, phần viết và điểm",
    body: `
      <p class="lede">The AP 2-D Art and Design exam has no test day and no written exam. It is a portfolio: images of your work, and the words you write about them. This chapter is about the part that rests on ${n} works, and about presenting work so that readers can see what you did.</p>
      <p>The figure shows the Selected Works section as a reader meets it: ${n} works, each with its <b>written evidence</b> underneath. The two are read together. The writing is not an essay; it is a few short fields per work, each with a character limit, and it is scored.</p>
      <p>This is Big Idea 3 of the course framework, Present Art and Design:</p>
      ${q("Nghệ sĩ và nhà thiết kế đưa ra các lựa chọn về cách trình bày tác phẩm. Lựa chọn của họ ảnh hưởng đến cách người xem diễn giải.", "CED, Big Idea 3")}
      <p>The chapter follows that idea through the exam: what Selected Works asks for (${M.SW.weight}% of the score); <b>synthesis</b> of materials, processes and ideas, and how to describe it; the rubric and its decision rules, exactly; writing the fields for each work; citing sources; critique, context and presenting work to viewers; photographing 2-D work; how the two sections become one AP score; and choosing which ${n} works to send. The Sustained Investigation and its rubric are Chapter 6.</p>
      <p>The portfolio is submitted through the AP Digital Portfolio. The 2027 deadline is ${M.DEADLINE}.</p>`,
    cam: { target: [ST.wall, 1.6, 0], az: -6, el: 8, dist: 56 }, lit: 'works', look: {}, scene: 'wall',
    fig: "Năm tác phẩm và phần viết của chúng",
  },
  {
    kicker: '7.1', title: "Selected Works yêu cầu gì", sub: "năm tác phẩm; có liên hệ, không liên quan, hoặc cả hai",
    body: `
      <p class="lede">Selected Works is your strongest finished work: ${n} digital images of ${n} works that each, in the CED’s words, “demonstrate synthesis of materials, processes, and ideas using 2-D art and design skills.”</p>
      <ul>
        <li><b>Any mix.</b> “The submission can be a group of related works, unrelated works, or a combination of related and unrelated works.” In the figure the first three are related (one red circle, worked three ways) and the last two are unrelated: a combination.</li>
        <li><b>Overlap is allowed.</b> These works “may also be submitted in the Sustained Investigation section, but they don’t have to be.”</li>
        <li><b>No preferred style.</b> “There is no preferred (or unacceptable) material, process, idea, style, or content as long as the work is the student’s original creation.” For 2-D: graphic design, digital imaging, photography, collage, fabric design, weaving, fashion design, fashion illustration, painting and printmaking are among the possibilities; still images from videos or film and composite images are accepted.</li>
        <li><b>2-D skills.</b> Each work should show the 2-D elements and principles at work (Chapters 1–5). Work in another form can go in, but the CED notes it is more likely to succeed if it shows synthesis “using skills related to the designated portfolio type”: here, 2-D skills.</li>
      </ul>
      <p>The ${n} works are scored <b>collectively and holistically</b> on three criteria:</p>
      ${tbl(["tiêu chí chấm điểm"], [["Làm tác phẩm thể hiện kỹ năng 2-D"], ["Làm tác phẩm thể hiện sự tổng hợp chất liệu, quy trình và ý tưởng"], ["Nêu bằng văn bản chất liệu, quy trình và ý tưởng đã dùng"]])}
      <p>The CED names what the most successful submissions show: advanced 2-D skills, synthesis of materials, processes, and ideas, and “visual evidence of the written idea in all five works of art.”</p>`,
    cam: { target: [ST.wall, 2.4, 0], az: 4, el: 6, dist: 52 }, lit: 'motif', look: { rel: 1 }, scene: 'wall',
    fig: "Có liên hệ, không liên quan, hoặc cả hai",
  },
  {
    kicker: '7.2', title: "Tổng hợp", sub: "không liên quan, có liên quan, được tổng hợp",
    body: `
      <p class="lede">Synthesis is the word the whole section turns on. The rubric defines it in four words: “coalescence/integration of materials, processes, and ideas.”</p>
      <p>The CED describes three conditions a work can be in, and the figure moves through them:</p>
      <ul>
        <li><b>Unrelated</b>: the materials, processes and ideas are “visually unrelated or disconnected within a work.” The circles stand apart.</li>
        <li><b>Related</b>: they are “related or connected.” Lines join the circles, but each is still its own thing.</li>
        <li><b>Synthesized</b>: they coalesce. The circles overlap until no one of them can be taken out without changing the others: the material carries the idea, and the process is part of the meaning.</li>
      </ul>
      <p>The test the CED gives is “the effect of combined components being greater than the effect of individual ones.” Its own example: a student photographing human damage to the environment switches to an <b>anthotype</b>, “making ephemeral images with plant-based photosensitive materials.” The image fades as the plant pigment does, so the material (plants), the process (a slow, fragile print) and the idea (a damaged environment) all say the same thing.</p>
      <p>Making for synthesis, from the CED’s list: choose materials, processes and ideas by considering their individual and combined characteristics; make “deliberate, clear, visual connections” among them; practice, experiment and revise the combinations; and ask for feedback about whether the relationships are clear.</p>`,
    cam: { target: [ST.synth, 3.6, 0], az: -4, el: 6, dist: 48 }, lit: 'whole', look: {}, scene: 'synth',
    fig: "Ba thành phần, một tác phẩm",
  },
  {
    kicker: '7.2', title: "Chất liệu, quy trình và ý tưởng", sub: "mỗi từ nghĩa là gì, và cách mô tả sự tổng hợp",
    body: `
      <p class="lede">The rubric uses the three words in exact senses, and the written fields ask for each one separately.</p>
      ${tbl(['term', "định nghĩa của thang đánh giá", "ví dụ"], [["Chất liệu", `“${M.MPI[0].def}”`, "gouache, bìa các-tông nhặt được, giấy cyanotype, chỉ, cảm biến camera điện thoại"], ["Quy trình", `“${M.MPI[1].def}”`, "cắt, xếp lớp, che phủ, in, may, quét; và các hoạt động khái niệm: thu thập, sắp xếp thứ tự, dịch chuyển, xóa"], ["Ý tưởng", `“${M.MPI[2].def}”`, "chờ đợi như một nghi thức chung; ký ức như thứ mòn đi; một bản đồ như một kiểu chân dung"]])}
      <p>Note that processes include <i>conceptual</i> activities. Choosing to collect a material from a place, or to repeat an image until it breaks down, is a process, and it can be named in the processes field.</p>
      <p><b>Describing synthesis</b> is a skill in its own right. The CED’s steps:</p>
      <ul>
        <li>observe carefully, and identify the components one by one: point them out, list them;</li>
        <li>compare one component with another: similarities and differences;</li>
        <li>describe the relationships among all three kinds, “giving examples of visual evidence of their connections”;</li>
        <li>consider how the connections could be strengthened to show synthesis.</li>
      </ul>
      <p>A hypothetical example: “The figures are cut from bus-route maps (material), so the routes run through their bodies (process), tying strangers into one city (idea).” One sentence names all three and points at what a reader can see.</p>`,
    cam: { target: [ST.synth, 3.4, 0], az: 8, el: 10, dist: 52 }, lit: 'idea', look: {}, scene: 'synth',
    fig: "Chất liệu, quy trình, ý tưởng",
  },
  {
    kicker: '7.3', title: "Thang đánh giá Selected Works", sub: "một điểm từ 1 đến 5, trên ba tiêu chí",
    body: `
<p class="lede">Selected Works nhận một điểm toàn diện từ 1 đến 5. Ba tiêu chí được đọc cùng nhau: A, bằng chứng bằng văn bản; B, kỹ năng 2-D; C, chất liệu, quy trình và ý tưởng.</p>
${tbl(['', "A. bằng chứng bằng văn bản", "B. bằng chứng thị giác về kỹ năng 2-D", "C. quan hệ thị giác giữa chất liệu, quy trình và ý tưởng"], M.LEVELS.slice().reverse().map(l => [`<b>${l}</b>`, M.RUB_A[l], M.RUB_B[l], M.RUB_C[l]]))}
<p>Hãy đọc theo các cột. <b>A</b> chỉ đổi một lần, giữa 2 và 3: “may identify” thành “identifies.” <b>B</b> lên một mức mỗi bước: gần như không, sơ đẳng, trung bình, tốt, nâng cao. <b>C</b> là “little to no evidence” ở cả 1 và 2, rồi rõ ràng nhưng chưa rõ, rõ ràng, và chỉ ở 5 mới là “evident and demonstrate synthesis.”</p>
<p>Ghi chú chấm điểm chung:</p>
${q("Khi áp dụng thang đánh giá, hãy cho điểm dựa trên ưu thế của bằng chứng. Câu trả lời có thể không đáp ứng mọi tiêu chí. Nếu bằng chứng bằng văn bản hoàn toàn không liên quan đến các tác phẩm, điểm tối đa có thể đạt là 2.", "Hướng dẫn chấm điểm 2026, Selected Works")}
<p><b>Ưu thế</b> được định nghĩa trong thuật ngữ của thang đánh giá là “more than half.” ${n} tác phẩm được chấm như một bộ, nên điểm là nơi phần lớn bằng chứng nằm, không phải tác phẩm tốt nhất hay tệ nhất. Trong hình minh họa, các ô nơi bằng chứng của một hồ sơ giả định nằm được tô đỏ nhạt, và dấu bên dưới cho thấy điểm nó đạt.</p>`,
    cam: { target: [ST.rubric - 0.6, 3.0, 0], az: -4, el: 6, dist: 52 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "Ba tiêu chí, năm mức",
  },
  {
    kicker: '7.3', title: "Các quy tắc quyết định", sub: "cổng bằng chứng văn bản, các mức kỹ năng, sự tổng hợp",
    body: `
<p class="lede">Các quy tắc quyết định của thang đánh giá nói cách đọc nó, qua ba bước.</p>
<p><b>A. Xem bằng chứng bằng văn bản.</b></p>
${q("Nếu bằng chứng bằng văn bản không nêu chất liệu, quy trình và ý tưởng, hồ sơ chỉ đủ điều kiện cho mức điểm 1 và 2. Nếu bằng chứng bằng văn bản nêu chất liệu, quy trình và ý tưởng, hồ sơ đủ điều kiện cho cả năm mức điểm.", "Quy tắc quyết định A")}
<p>Đây là một cái cổng, bức tường xanh trong hình minh họa. Tác phẩm mạnh đến đâu, phần viết không nêu cả ba thì điểm bị giới hạn ở 2. Phần viết “completely unrelated to the works” cũng bị giới hạn ở 2.</p>
<p><b>B. Xem các kỹ năng 2-D</b> để xác định mức thành tựu của chúng:</p>
${tbl(['level', '1', '2', '3', '4', '5'], [['skills', ...M.LEVELS.map(l => M.SKILL_LVL[l])]])}
<p><b>C. Đọc bằng chứng bằng văn bản, rồi đánh giá các quan hệ thị giác</b> giữa chất liệu, quy trình và ý tưởng:</p>
${tbl(['level', '1', '2', '3', '4', '5'], [['relationships', ...M.LEVELS.map(l => M.MPI_LVL[l])]])}
<p>Hình minh họa cho chạy ${M.CASES.length} hồ sơ giả định. Hai hồ sơ có cùng tác phẩm tốt (mức 4) được ${M.swScore('identifies', 4)} và ${M.swScore('missing', 4)}: hồ sơ thứ hai để các trường ý tưởng chỉ là tên tác phẩm. Việc chấm điểm cũng chỉ xét những gì học sinh làm ra: “Automated imagery is not evidence of skill,” và hình ảnh AI tạo sinh trong tác phẩm cuối không được tính; người chấm chỉ chấm các phần do học sinh tự làm.</p>`,
    cam: { target: [ST.rubric - 0.6, 3.4, 0], az: 6, el: 10, dist: 54 }, lit: 'gate', look: {}, scene: 'rubric',
    fig: "Cổng bằng chứng bằng văn bản",
  },
  {
    kicker: '7.4', title: "Các trường văn bản", sub: "năm trường cho mỗi tác phẩm, và giới hạn của chúng",
    body: `
<p class="lede">Với mỗi trong ${n} tác phẩm, bạn điền năm trường ngắn. Mỗi trường có giới hạn ký tự, “including spaces.”</p>
${tbl(['field', "Selected Works", "Sustained Investigation"], [["Ý tưởng thể hiện rõ về mặt thị giác", `${lim('ideas')}`, '—'], ["Chất liệu đã dùng", `${lim('materials')}`, `${M.limit('materials', 'SI')}`], ["Quy trình đã dùng", `${lim('processes')}`, `${M.limit('processes', 'SI')}`], ["Công cụ số", `${lim('digital')}`, `${M.limit('digital', 'SI')}`], ["Trích nguồn hình ảnh", `${lim('citation')}`, `${M.limit('citation', 'SI')}`]])}
<p>Hai điểm khác so với Sustained Investigation: Selected Works hỏi về <b>ý tưởng thể hiện rõ về mặt thị giác</b> trong mỗi tác phẩm, và trường quy trình ngắn hơn (${lim('processes')} ký tự, không phải ${M.limit('processes', 'SI')}). Sustained Investigation còn hỏi kích thước của mỗi tác phẩm và hai đề bài ${M.SI.prompt} ký tự (Chương 6).</p>
<p>CED nói người chấm đánh giá cao điều gì:</p>
${q("Những câu trả lời thành công nhất về mặt đánh giá là những câu trả lời liên quan rõ ràng đến các hình ảnh tác phẩm đã nộp, trả lời trực tiếp và đầy đủ các đề bài, và cung cấp thêm bằng chứng về sự tổng hợp khéo léo chất liệu, quy trình và ý tưởng thể hiện trong tác phẩm. Câu trả lời không bị đánh giá về chính tả, ngữ pháp hay dấu câu đúng.", "CED, phần Selected Works")}
<p>Trong hình minh họa, mỗi thanh dài bằng mức trường cho phép. Chính tả không được tính, nhưng tính liên quan thì có: một trường phải trả lời đúng đề của nó, về tác phẩm bên cạnh.</p>`,
    cam: { target: [ST.fields + 0.4, 3.0, 0], az: -4, el: 6, dist: 50 }, lit: 'tracks', look: {}, scene: 'fields',
    fig: "Năm trường và giới hạn của chúng",
  },
  {
    kicker: '7.4', title: "Viết bằng chứng mạnh", sub: "cụ thể, ít lộ liễu hơn, và nhìn thấy được trong tác phẩm",
    body: `
      <p class="lede">Weak entries are true but say only what a reader can already see. Strong ones name what matters and is harder to see, and point at the work.</p>
      <p>The CED’s own example: a drawing of a tree made with a charred twig on paper found on the ground. Instead of materials “charcoal on paper” and process “drawing,” the artist could write materials “burned twig on found paper” and processes “foraging, burning, recycling, and observational drawing.” As it puts it, “it’s important to make strong connections between visual evidence seen in the work and the words used in writing.”</p>
      <p>The figure types two sets of entries for one hypothetical work, ${M.WORK}:</p>
      ${tbl(['field', 'weak', 'strong'], F.slice(0, 3).map(f => [`${f.name} (${f.max})`, `${M.WEAK[f.key]} <span style="color:var(--muted)">${M.LEN(M.WEAK[f.key])}</span>`, `${M.STRONG[f.key]} <span style="color:var(--muted)">${M.LEN(M.STRONG[f.key])}</span>`]))}
      <ul>
        <li><b>Ideas</b> names an idea a reader can find in the work, not a title or a topic. “A bus stop” is a subject; “waiting as a quiet ritual shared by strangers” is an idea, and the pools of light show it.</li>
        <li><b>Materials</b> are specific substances: “transit maps,” not “paper.”</li>
        <li><b>Processes</b> are what you did, as verbs, including the conceptual choices.</li>
        <li><b>Digital tools</b> names software or devices used, or says none were; <b>image citation</b> names any source (next page).</li>
      </ul>
      <p>You do not need to fill every character: the strong ideas entry uses ${M.LEN(M.STRONG.ideas)} of ${lim('ideas')}. Every word should do work.</p>`,
    cam: { target: [ST.fields + 0.4, 3.4, 0], az: 6, el: 8, dist: 52 }, lit: 'entries', look: {}, scene: 'fields',
    fig: "Một mục yếu, rồi một mục mạnh",
  },
  {
    kicker: '7.4', title: "Nguồn, trích dẫn và AI", sub: "sự trung thực nghệ thuật: trích nguồn và biến đổi",
    body: `
<p class="lede">Mọi tác phẩm nộp phải là sáng tạo nguyên bản của học sinh. Bất cứ thứ gì bạn dùng mà đã có sẵn đều phải được ghi nguồn, và được bạn thay đổi.</p>
<p>Khi nộp, bạn xác nhận: “I hereby affirm that all works in this portfolio were done by me and that these images accurately represent my actual work.” Một tác phẩm dùng “preexisting photographs, images, or works of any kind” phải đồng thời:</p>
<ul>
<li>“Give full credit to any preexisting work” (trường <b>trích nguồn hình ảnh</b>, tối đa ${lim('citation')} ký tự);</li>
<li>“Extend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision.”</li>
</ul>
<p>Trong hình minh họa, một ảnh nguồn được trích dẫn (xanh) bị cắt thành các dải, dịch chuyển, dàn ra và vẽ đè lên (đỏ): sự biến đổi nhìn thấy ngay trong tác phẩm, chứ không chỉ được nói bằng chữ.</p>
<p><b>AI</b>, theo hướng dẫn chấm điểm 2026:</p>
${tbl(['allowed', "không được phép"], [["AI tạo sinh ở giai đoạn đầu: nghiên cứu, hình thành ý tưởng, thực hành, thử nghiệm, chỉnh sửa", "AI tạo sinh để tạo tác phẩm cuối được nộp"], ["AI không tạo sinh để chỉnh sửa hình ảnh của chính bạn, ở mọi giai đoạn", "Các tính năng tạo sinh trong phần mềm chỉnh sửa, ở tác phẩm cuối: “Any AI feature that generates or inserts new content … is treated as generative.”"]])}
<p>Hình ảnh có sẵn bao gồm “imagery generated by tools or systems”: nó cũng phải được trích nguồn và biến đổi một cách quan sát được. Không ghi nguồn hoặc dùng AI tạo sinh cho tác phẩm cuối có thể khiến điểm bị hủy. Và cùng một tác phẩm không được nộp trong nhiều hơn một hồ sơ AP Art and Design.</p>`,
    cam: { target: [ST.source - 0.4, 3.2, 0], az: -4, el: 6, dist: 44 }, lit: 'transform', look: {}, scene: 'source',
    fig: "Một nguồn được trích dẫn, đã biến đổi",
  },
  {
    kicker: '7.5', title: "Phê bình", sub: "mô tả, phân tích, diễn giải, đánh giá",
    body: `
      <p class="lede">Critique is looking at a work in a fixed order, from what is there to what it is worth. The same habits write your fields and judge your five.</p>
      <ul>
        <li><b>Describe</b>: “using words to communicate relevant information” (rubric terms). Point out and list the components, as the CED keeps saying: a red circle, three gray bars, a blue square.</li>
        <li><b>Analyze</b>: how the components interact (“analyzing interactions of components”). The red circle contrasts with the gray bars; the square balances the circle across the diagonal.</li>
        <li><b>Interpret</b>: “Interpretation is understanding based on personal experiences and perspectives”. Three viewers in the figure read the same work three ways. The CED counts the maker as a viewer too.</li>
        <li><b>Evaluate</b>: “using evidence to compare work with specific criteria, such as the artist’s or designer’s goals for making the work”. For the AP portfolio the criteria are the rubric’s.</li>
      </ul>
      <p>The CED’s method for evaluating: identify the components; focus on one and its visual connections to the others; ask whether the relationships are “clear and strong,” and whether other viewers read them the same way; consider how they could be strengthened to show synthesis; and identify specific skills, for example “how color is skillfully used to emphasize shapes that are integral to a graphic design concept.” Describing skills that way, with visual evidence, is what the course asks for.</p>
      <p><b>Feedback</b> is “information about how someone responds to a work,” spontaneous or structured, spoken, written or nonverbal; “ideally, feedback is constructive (useful).” Evaluative claims, by you or a viewer, “should be supported by visual evidence within the work.”</p>`,
    cam: { target: [ST.critique + 1.2, 2.8, 1], az: -6, el: 8, dist: 56 }, lit: 'describe', look: {}, scene: 'critique',
    fig: "Bốn cách nhìn",
  },
  {
    kicker: '7.5', title: "Bối cảnh và cách trình bày", sub: "khi nào, ở đâu, như thế nào, vì sao, bởi ai; đưa tác phẩm đến người xem",
    body: `
      <p class="lede">The same work means different things in different places and to different people. That is context, and presenting is choosing it.</p>
      ${q("Bối cảnh là thông tin về khi nào, ở đâu, như thế nào, vì sao và bởi ai mà một tác phẩm được làm ra và được xem. Bối cảnh ảnh hưởng đến cách tác phẩm được diễn giải bởi người làm và bởi người xem.", 'CED')}
      <p>The course asks you to describe how materials, processes and ideas relate to context. One part of context is <b>art and design traditions</b>: comparing your materials, processes and ideas with those of other makers, “from the artist or designer working next to them to prehistoric cave painters,” and deciding “whether to align with or challenge those traditions.” Documenting those influences “can demonstrate integrity by acknowledging references and influences.”</p>
      <p><b>Presenting</b> is a set of decisions: “what to show, when to show it, how to show it, and to whom it is shown,” and “different ways of presenting work can lead to different interpretations—even for the artist or designer who made the work.” It can be:</p>
      <ul>
        <li><b>informal</b>: work in progress, with questions to get feedback on one component;</li>
        <li><b>formal</b>: a collection of finished works shown publicly to many viewers, perhaps with information about materials, processes and ideas.</li>
      </ul>
      <p>Showing work and recording what viewers say (what was shown, why, how and to whom, and how they read it) “can inform thinking and making.” For the exam, the portfolio is the presentation: the CED notes that the writing is part of it too.</p>`,
    cam: { target: [ST.critique, 3.0, 1], az: 6, el: 10, dist: 56 }, lit: 'context', look: { ctx: 1 }, scene: 'critique',
    fig: "Được làm ra, và được xem",
  },
  {
    kicker: '7.6', title: "Chụp ảnh tác phẩm 2-D", sub: "ánh sáng đều, vuông góc với ống kính, cắt sát mép",
    body: `
<p class="lede">Người chấm chỉ thấy hình ảnh của bạn. Một tác phẩm tốt trong bức ảnh tối, nghiêng, lộn xộn sẽ được chấm theo những gì bức ảnh cho thấy.</p>
${q("Khi chụp ảnh tác phẩm nghệ thuật và thiết kế cùng tư liệu quá trình cho hồ sơ, điều quan trọng là kiểm tra ánh sáng, độ nét và độ rõ tổng thể của mỗi hình ảnh để bảo đảm dễ đọc.", 'CED')}
<p>CED liệt kê những gì không giúp ích: hình ảnh ${M.BAD_IMAGES.slice(0, -1).join(', ')}, hoặc có ${M.BAD_IMAGES.at(-1)}. Hình minh họa đi qua các cách sửa thường gặp với một tác phẩm giả định ${M.PHOTO.W} × ${M.PHOTO.H} inch:</p>
<ul>
<li><b>Ánh sáng đều.</b> Một đèn ở góc ${M.PHOTO.ANG}° bên trái, cách tâm ${M.PHOTO.L} inch, khiến mép xa chỉ nhận ${pc(M.ONE_LAMP)} lượng ánh sáng mà mép gần nhận (định luật nghịch đảo bình phương, nhân với góc). Một đèn giống hệt ở bên phải đưa mọi điểm về trong khoảng ${pc(M.TWO_LAMP - 1)} so với tâm. Ánh sáng ban ngày khuếch tán từ cửa sổ, không có nắng trực tiếp, cũng được.</li>
<li><b>Vuông góc với ống kính.</b> Nghiêng tác phẩm ${M.PHOTO.tilt}° so với máy ảnh cách ${M.PHOTO.cam} inch thì mép xa hẹp hơn mép gần ${pc(1 - M.KEY)}: méo hình thang. Hãy đặt máy ảnh trên đường trung tâm của tác phẩm, với ống kính song song bề mặt.</li>
<li><b>Cắt sát mép.</b> Lấp đầy khung hình, rồi cắt bỏ tường, giá vẽ và bàn tay bạn: không có nền gây xao nhãng.</li>
<li><b>Đúng màu và rõ nét.</b> Chỉnh ảnh cho khớp tác phẩm khi xem tận mắt (cân bằng trắng, không dùng bộ lọc), và giữ cho nó sắc nét. Bạn xác nhận rằng hình ảnh của bạn “accurately represent my actual work.”</li>
</ul>
<p>Lời khuyên về tệp của CED: chỉnh sửa trong tệp độ phân giải cao, rồi lưu một bản sao đáp ứng thông số của AP Digital Portfolio (đăng tại apstudents.org/digitalportfolio), và lưu hình ảnh “in more than one location.”</p>`,
    cam: { target: [ST.photo + 6.5, 2.6, 3], az: 6, el: 22, dist: 76 }, lit: 'lamps', look: {}, scene: 'photo',
    fig: "Ánh sáng, góc, cắt",
  },
  {
    kicker: '7.7', title: "Hồ sơ trở thành điểm thế nào", sub: "hai phần, có trọng số; người chấm; điểm năm 2025",
    body: `
<p class="lede">Mỗi phần có điểm riêng; hai phần được tính trọng số và kết hợp thành một điểm AP từ 1 đến 5.</p>
${tbl(['part', "trọng số trong phần của nó", "tỉ lệ trong điểm AP"], [...M.SI_ROWS.map(r => [`Sustained Investigation, hàng ${r.key}: ${r.name}`, `${r.w}%`, `${M.ofTotal(r.w)}%`]), ["Selected Works (một điểm toàn diện, 1–5)", '—', `${M.SW.weight}%`]])}
<p>Vì vậy Selected Works có trọng số lớn hơn bất kỳ hàng đơn lẻ nào của Sustained Investigation: ${M.SW.weight}% so với ${M.ofTotal(SIR('B').w)}% của hàng B hoặc C.</p>
<p><b>Người chấm.</b> Hồ sơ được chấm bởi giảng viên đại học và giáo viên AP giàu kinh nghiệm. Với cả hai phần, “multiple readers independently score student work” (mỗi phần được ít nhất ${M.READERS} người chấm đọc), và nếu điểm của họ lệch nhau, “an experienced reading leader adjudicates and assigns a final score.” Các điểm “are weighted and converted into a composite AP score on a 1–5 scale.” Điểm AP dựa trên tiêu chí, không chấm theo đường cong.</p>
<p><b>Điểm năm 2025</b>, AP 2-D Art and Design (${M.N2025.toLocaleString('en-US')} học sinh):</p>
${tbl(["Điểm AP", ...M.DIST.map(d => d.s)], [['students', ...M.DIST.map(d => `${d.p}%`)]])}
<p>${M.PASS}% đạt 3 trở lên. Điểm phổ biến nhất là 3.</p>`,
    cam: { target: [ST.score - 3, 3.0, 0], az: -4, el: 6, dist: 58 }, lit: 'weights', look: {}, scene: 'score',
    fig: "Trọng số và điểm năm 2025",
  },
  {
    kicker: '7.8', title: "Chọn năm tác phẩm", sub: "tổng hợp mạnh nhất, kỹ năng mạnh nhất, ý tưởng nhìn thấy được",
    body: `
<p class="lede">Bạn có lẽ có nhiều tác phẩm hoàn chỉnh hơn số chỗ. Hãy chọn ${n} tác phẩm cho thấy rõ nhất điều thang đánh giá coi trọng, vì cả bộ được chấm cùng nhau.</p>
<ul>
<li><b>Tổng hợp trước tiên.</b> Mức 5 đòi hỏi các quan hệ “evident and demonstrate synthesis.” Một tác phẩm đẹp mà chất liệu và ý tưởng chẳng liên quan gì nhau là bằng chứng cho một mức thấp hơn.</li>
<li><b>Kỹ năng.</b> Ưu tiên tác phẩm có kỹ năng 2-D từ tốt đến nâng cao: kiểm soát rõ ràng các yếu tố và nguyên lý.</li>
<li><b>Ý tưởng, nhìn thấy được.</b> CED muốn có “visual evidence of the written idea in all five works.” Nếu bạn không chỉ ra được ý tưởng hiện ra ở đâu, hãy chọn tác phẩm khác hoặc viết lại.</li>
<li><b>Tính nhất quán.</b> Điểm theo ưu thế, hơn một nửa, của bằng chứng. Với bốn tác phẩm mạnh và một yếu, phần lớn bằng chứng là mạnh; với ba và hai, đa số phụ thuộc vào một tác phẩm. Hãy thay tác phẩm yếu nhất thay vì thêm một tác phẩm cho đa dạng.</li>
<li><b>Có liên hệ hay không</b> do bạn quyết; cả hai đều được phép. Một bộ có liên hệ có thể cho thấy sự phong phú; một bộ không liên quan phải tự đứng vững từng tác phẩm.</li>
<li><b>Rồi đến phần viết</b>: mọi trường, cả ${n} tác phẩm, nêu chất liệu, quy trình và ý tưởng. Không có nó, bộ tác phẩm bị giới hạn ở 2.</li>
</ul>
<p>Hình minh họa sắp xếp ${M.POOL.length} ứng viên giả định, mỗi ứng viên được ghi mức kỹ năng và mức tổng hợp; ${n} ứng viên có cả hai mạnh nhất, và ý tưởng nhìn thấy được, được nâng lên tường. Selected Works có thể gồm tác phẩm từ Sustained Investigation của bạn. Hãy dành thời gian chụp ảnh và viết trước ${M.DEADLINE}.</p>`,
    cam: { target: [ST.choose, 2.8, 1], az: -4, el: 14, dist: 58 }, lit: 'chosen', look: {}, scene: 'choose',
    fig: "Mười ứng viên, năm được chọn",
  },
];

const fieldOf = s => M.fieldsAt(M.U(s, 'fields'));
const cs = s => M.caseAt(s);
export const PLATES = {
  works: { text: `${n} tác phẩm Selected Works: mỗi tác phẩm là một tác phẩm hoàn chỉnh, được chấm cùng các tác phẩm khác như một bộ.`, facts: s => [['now', `tác phẩm ${M.cycle(s, 'wall', n).k + 1} / ${n}`], ["trọng số của phần", `${M.SW.weight}%`]] },
  motif: { text: "Một mô-típ chung: hình tròn đỏ liên hệ ba tác phẩm. Hai tác phẩm còn lại không liên quan, khiến bộ này là một sự kết hợp, điều CED cho phép.", facts: () => [['allowed', "có liên hệ, không liên quan, hoặc cả hai"]] },
  cards: { text: "Bằng chứng bằng văn bản bên cạnh mỗi tác phẩm: ý tưởng thể hiện rõ về mặt thị giác, chất liệu, quy trình, công cụ số, trích nguồn hình ảnh.", facts: () => F.map(f => [f.name, `${f.max} characters`]) },
  mat: { text: `Chất liệu: ${M.MPI[0].def}.`, facts: () => [["trường văn bản", `${lim('materials')} characters`]] },
  proc: { text: `Quy trình: ${M.MPI[1].def}.`, facts: () => [["trường văn bản", `${lim('processes')} characters`]] },
  idea: { text: `Ý tưởng: ${M.MPI[2].def}.`, facts: () => [["trường văn bản", `${lim('ideas')} characters`]] },
  links: { text: "Các kết nối nhìn thấy được giữa các thành phần: tác phẩm có liên hệ, nhưng mỗi phần vẫn có thể được nhấc ra.", facts: () => [["mức của thang đánh giá", "3 đến 4: rõ ràng"]] },
  whole: { text: "Tổng hợp: “coalescence/integration of materials, processes, and ideas.” Hiệu quả kết hợp lớn hơn tổng các phần.", facts: s => [['now', M.STAGES[M.synthStage(M.U(s, 'synth'))]], ["mức của thang đánh giá", '5']] },
  rubric: { text: "Thang đánh giá: các hàng A (bằng chứng bằng văn bản), B (kỹ năng 2-D), C (chất liệu, quy trình, ý tưởng); các cột là năm mức điểm. Màu đỏ: nơi bằng chứng nằm.", facts: s => [['case', cs(s).text], ['score', `${cs(s).score}`]] },
  gate: { text: "Quy tắc quyết định A: phần viết không nêu chất liệu, quy trình và ý tưởng thì chỉ còn mức điểm 1 và 2; phần viết hoàn toàn không liên quan giới hạn điểm ở 2.", facts: s => [['writing', M.WRITTEN[cs(s).written]], ['capped', cs(s).capped ? 'yes' : 'no']] },
  score: { text: "Điểm: nơi bằng chứng thị giác nằm, trừ khi quy tắc bằng chứng văn bản giới hạn nó.", facts: s => [["bằng chứng thị giác", `${cs(s).level}`], ['score', `${cs(s).score}`]] },
  tracks: { text: "Giới hạn của mỗi trường, tính bằng ký tự, gồm cả dấu cách.", facts: () => F.map(f => [f.name, `${f.max}`]) },
  entries: { text: `Các mục cho một tác phẩm giả định, ${M.WORK}: bộ yếu, rồi bộ mạnh.`, facts: s => { const p = fieldOf(s), e = p.strong ? M.STRONG : M.WEAK; return [['set', p.strong ? 'strong' : 'weak'], ...F.slice(0, 3).map(f => [f.name, `${M.LEN(e[f.key])} of ${f.max}`])]; } },
  sourceA: { text: "Một bức ảnh có sẵn. Được phép dùng, nếu được trích nguồn và biến đổi một cách quan sát được.", facts: () => [['must', "ghi nhận đầy đủ nguồn"]] },
  transform: { text: "Tác phẩm của học sinh: nguồn bị cắt thành các dải, dịch chuyển, dàn ra và vẽ đè lên. Sự thay đổi nhìn thấy trong tác phẩm.", facts: () => [['must', "vượt ra ngoài sự sao chép đơn thuần"]] },
  cite: { text: "Trích nguồn hình ảnh: nguồn đến từ đâu, trong trường riêng của tác phẩm.", facts: () => [['limit', `${lim('citation')} characters`]] },
  workC: { text: "Một tác phẩm giả định của học sinh: một hình tròn đỏ, ba thanh xám, một hình vuông xanh trên nền sáng.", facts: () => [['components', "3 hình"]] },
  describe: { text: "Mô tả: chỉ ra và liệt kê những gì có đó, chưa phán xét.", facts: () => [['found', "hình tròn đỏ, các thanh xám, hình vuông xanh"]] },
  analyze: { text: "Phân tích: các thành phần tương tác ra sao. Tương phản (đỏ so với xám) và cân bằng (hình vuông so với hình tròn).", facts: () => [['principles', "tương phản, cân bằng, lặp lại"]] },
  viewers: { text: "Diễn giải: người xem đọc tác phẩm qua trải nghiệm của chính mình. Người làm cũng là một người xem.", facts: () => [['readings', "3, đều khác nhau"]] },
  criteria: { text: "Đánh giá: so sánh tác phẩm với tiêu chí, dùng bằng chứng thị giác. Với hồ sơ, đó là tiêu chí của thang đánh giá.", facts: () => [['criteria', "tổng hợp, kỹ năng 2-D, ý tưởng rõ ràng"]] },
  context: { text: "Bối cảnh: khi nào, ở đâu, như thế nào, vì sao và bởi ai mà một tác phẩm được làm ra và được xem.", facts: () => M.CONTEXT.map(c => [c, "được làm ra · được xem"]) },
  workP: { text: `Một tác phẩm giả định ${M.PHOTO.W} × ${M.PHOTO.H} inch trên tường. Các màu xám cho thấy mỗi phần nhận bao nhiêu ánh sáng.`, facts: s => { const p = M.photoU(M.U(s, 'photo')); return [["đèn bật", p.two > 0.5 ? '2' : '1'], ['tilt', `${Math.round(M.PHOTO.tilt * p.tilt)}°`]]; } },
  lamps: { text: `Hai đèn giống nhau ở góc ${M.PHOTO.ANG}°, mỗi bên một đèn, cách tâm ${M.PHOTO.L} inch.`, facts: () => [["một đèn: mép xa", `${pc(M.ONE_LAMP)} so với mép gần`], ["hai đèn: mép", `${pc(M.TWO_LAMP)} so với tâm`]] },
  camera: { text: `Máy ảnh trên đường trung tâm của tác phẩm, cách ${M.PHOTO.cam} inch, ống kính song song bề mặt.`, facts: () => [[`nghiêng ${M.PHOTO.tilt}°`, `mép xa rộng ${pc(M.KEY)}`]] },
  photo: { text: "Những gì máy ảnh ghi lại. Cuối cùng được cắt sát mép tác phẩm, không còn tường xung quanh.", facts: s => [['now', M.photoStep(M.U(s, 'photo'))]] },
  weights: { text: `Trọng số của điểm AP: Selected Works ${M.SW.weight}%; bốn hàng của Sustained Investigation ${M.SI_ROWS.map(r => `${M.ofTotal(r.w)}%`).join(', ')}.`, facts: () => [["Selected Works", `${M.SW.weight}%`], ["Sustained Investigation", `${M.SI.weight}%`]] },
  readers: { text: `Người chấm: mỗi phần được ít nhất ${M.READERS} người đọc độc lập; một trưởng nhóm chấm phân xử khi điểm lệch nhau.`, facts: () => [["người chấm mỗi phần", `ít nhất ${M.READERS}`]] },
  dist: { text: `AP 2-D Art and Design, 2025: ${M.N2025.toLocaleString('en-US')} học sinh. Màu đỏ: điểm từ 3 trở lên.`, facts: () => M.DIST.map(d => [`score ${d.s}`, `${d.p}%`]) },
  pool: { text: "Các ứng viên còn lại trên bàn: kỹ năng hoặc sự tổng hợp yếu hơn, hoặc ý tưởng không hiện ra trong tác phẩm.", facts: () => [['candidates', `${M.POOL.length}`]] },
  chosen: { text: `${n} tác phẩm được chọn: kỹ năng và sự tổng hợp mạnh nhất cùng nhau, mỗi tác phẩm có ý tưởng nhìn thấy được.`, facts: () => M.CHOSEN.map(i => [`work ${i + 1}`, `kỹ năng ${M.POOL[i].skill} · tổng hợp ${M.POOL[i].mpi}`]) },
};
