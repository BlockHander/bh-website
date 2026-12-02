// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the AP Art and Design Course and Exam
// Description (effective Fall 2026) in its own words.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const [A, B, C, D] = M.ROWS, P1 = M.DRAFTS[0], P2 = M.DRAFTS[1], EX = M.PLAN[M.EX_I];
const rules = row => `<ul>${row.gates.map((g, i) => `<li>${g.q.replace(/ AND /g, ' <b>and</b> ')} If no, <b>${g.no}</b>.${i === row.gates.length - 1 ? " If yes, <b>3</b>." : ''}</li>`).join('')}</ul>`;
const fieldTable = `<table class="data"><tr><th>ô, cho mỗi hình ảnh</th><th>giới hạn</th><th>hình ảnh ${M.EX_I + 1} (giả định)</th></tr>${M.FIELDS.map(([n, max]) => `<tr><td>${n}</td><td>${max} ký tự</td><td>${M.EX_LEN[n]}</td></tr>`).join('')}<tr><td>Size (height × width × depth)</td><td>tính bằng inch</td><td>${M.sizeStr(EX)}</td></tr></table>`;
const planTable = `<table class="data"><tr><th></th><th>hình ảnh (giả định)</th><th>loại</th><th>kích thước</th></tr>${M.PLAN.map((p, i) => `<tr><td>${i + 1}</td><td>${p.what}</td><td>${p.kind}</td><td>${M.sizeStr(p)}</td></tr>`).join('')}</table>`;
const rowTable = `<table class="data"><tr><th>hàng</th><th>tiêu chí</th><th>kỹ năng</th><th>tỉ trọng</th><th>điểm</th></tr>${M.ROWS.map(r => `<tr><td>${r.key}</td><td>${r.name}</td><td>${r.skills}</td><td>${pc(r.weight)}</td><td>1–3</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Chương 5", title: "Sustained Investigation", sub: "thực hành, thử nghiệm và chỉnh sửa, có chấm điểm",
    body: `
      <p class="lede">Nửa lớn hơn của điểm AP 3-D Art and Design của bạn là một công trình nghiên cứu dài thực hiện bằng vật liệu: ${M.N_IMAGES} hình ảnh, dẫn dắt bởi một câu hỏi do chính bạn chọn.</p>
      ${q("Sustained Investigation is work united by a single guiding inquiry. It involves practice, experimentation, and revision using materials, processes, and ideas.", "CED, Sustained Investigation section")}
      <p>Không có bài thi viết. Hồ sơ có hai phần: <b>Sustained Investigation</b> chiếm ${pc(M.SHARE.si)} tổng điểm và <b>Selected Works</b> chiếm ${pc(M.SHARE.sw)} (Chương 6). Sustained Investigation yêu cầu ‘15 digital images of works of art and process documentation that demonstrate sustained investigation through practice, experimentation, and revision.’</p>
      <p>Trong hình, ${M.N_IMAGES} hình ảnh của một cuộc khảo sát tưởng tượng được treo lên từng cái một, và một sợi chỉ đỏ, là sự tìm tòi, chạy qua tất cả. Một số là tác phẩm hoàn chỉnh, một số là tư liệu quy trình (thẻ xanh: các lần thử, bản phác), và hai là ảnh cận cảnh chi tiết.</p>
      <p>Chương này nói về những gì cần nộp và cần viết cho mỗi hình ảnh; <b>thực hành</b>, <b>thử nghiệm</b> và <b>chỉnh sửa</b> nghĩa là gì; cách sắp xếp thứ tự các hình ảnh; hai đề bài viết; bốn hàng của thang chấm và các quy tắc quyết định của chúng; và các quy định về quyền tác giả và AI.</p>
      <p>Công việc có thể kéo dài hơn một năm học: CED nói các tác phẩm trong hồ sơ ‘may be produced in art classes or on the student’s own time and may cover a period of time longer than a single school year.’</p>`,
    cam: { target: [ST.wall, 6.6, 0], az: -3, el: 4, dist: 84 }, lit: 'thread', look: {}, scene: 'wall',
    fig: "Mười lăm hình ảnh, một cuộc tìm tòi",
  },
  {
    kicker: "SI", title: "Cần nộp gì, và cần viết gì cho mỗi hình ảnh", sub: "15 hình ảnh; vật liệu, quy trình, công cụ kỹ thuật số, kích thước, trích dẫn",
    body: `
      <p class="lede">Với Sustained Investigation của AP 3-D Art and Design, học sinh phải nộp ${M.N_IMAGES} hình ảnh kỹ thuật số thể hiện:</p>
      <ul>
        <li>Sustained investigation through practice, experimentation, and revision</li>
        <li>Sustained investigation of materials, processes, and ideas</li>
        <li>Synthesis of materials, processes, and ideas</li>
        <li>3-D skills</li>
      </ul>
      <p>Với <b>mỗi hình ảnh</b> bạn điền năm ô. Giới hạn ký tự tính cả khoảng trắng. Hình điền chúng cho hình ảnh ${M.EX_I + 1} của cuộc khảo sát tưởng tượng, và đo tác phẩm bằng ba thanh đỏ:</p>
      ${fieldTable}
      <p>Processes được nhiều chỗ nhất: ${M.FIELDS[1][1]} ký tự ở đây, so với ${M.SW_PROCESSES} trong Selected Works. Hãy dùng nó để nói bạn đã làm gì và theo thứ tự nào, kèm số liệu khi có ích (bao nhiêu đơn vị, góc nào).</p>
      ${q("For images that document process or show detail, students should enter “N/A” for size … For digital and virtual work, students should enter the size of the intended visual display.", "CED, AP 3-D Art and Design Portfolio Exam")}
      <p>Nếu bạn dùng tư liệu nguồn có sẵn, bạn phải xác định và ghi nguồn trong các ô viết thích hợp. CED cũng yêu cầu ‘Documentation should make clear the student’s role in developing, manipulating, and transforming materials and processes throughout the investigation.’</p>`,
    cam: { target: [ST.fields + 0.5, 3.8, 0], az: -8, el: 8, dist: 60 }, lit: 'card', look: {}, scene: 'fields',
    fig: "Năm ô cho mỗi hình ảnh",
  },
  {
    kicker: '5.2', title: "Luyện tập", sub: "cùng một vật liệu, quy trình hay ý tưởng, lặp đi lặp lại",
    body: `
      <p class="lede">The first of the three activities the whole section is scored on.</p>
      ${q("Practice is repeatedly using a material, process, or idea over a period of time. Practice should support learning and development.", 'CED')}
      <p>In the figure, a made-up student builds the same coil vessel ${M.WOB.length} times, ${M.COILS} coils each. The newest attempt is red. The coils wander less each time: about ±${M.WOB[0]} mm on the first attempt, ±${M.WOB[M.WOB.length - 1]} mm on the last.</p>
      <p>Practice in 3-D work looks like this: the same joint glued ten times until it holds, a run of cylinders thrown on the wheel, a weld bead laid over and over. On its own it can look like repetition. What makes it evidence is <b>visible change</b>: line the attempts up so a viewer can see the skill develop.</p>
      <p>The CED lists what practice, experimentation and revision can do: ‘Develop understanding of and skills using particular components’, ‘Lead to refinement, distillation, elaboration, and discovery’, and ‘Guide and further investigation, leading to discovery, transformation, and in-depth exploration’.</p>`,
    cam: { target: [ST.practice, 2.4, 0], az: -6, el: 14, dist: 66 }, lit: 'attempt', look: {}, scene: 'practice',
    fig: "Cùng một cái bình, năm lần",
  },
  {
    kicker: '5.3', title: "Thử nghiệm", sub: "nếu như …?",
    body: `
      <p class="lede">Thực hành lặp lại; thử nghiệm đổi một điều gì đó để xem chuyện gì xảy ra.</p>
      ${q("Experimentation is testing a material, process, or idea. An experiment can begin with a question as simple as <i>What if . . . ?</i> Experimenting involves trying something different. Results can be surprising, sparking new ways of thinking about and using components.", 'CED')}
      <p>Trong hình, một khối xếp chồng đơn giản được thử theo ba cách trong khi một bản sao màu xanh, là mẫu đối chứng, giữ nguyên như cũ:</p>
      <ul>${M.TESTS.map(t => `<li><b>${t.q}</b>${t.key === 'layer' ? " Các lớp tách ra và hình khối trở thành một tập hợp các mặt phẳng lơ lửng." : t.key === 'void' ? " Một chốt trượt ra và không gian không chiếm chỗ mở xuyên qua khối." : ` Mỗi lớp xoay thêm một chút, tới ${t.deg}° ở trên cùng, và khối trở thành một khối xoắn.`}</li>`).join('')}</ul>
      <p>Hãy đổi từng điều một khi có thể, để biết điều gì gây ra kết quả, và giữ lại các lần thử ngay cả khi chúng thất bại: một lần thử thất bại dẫn đến hướng mới là minh chứng trực quan mạnh. Trong tác phẩm 3-D, các thử nghiệm kiểm tra vật liệu (cùng một hình bằng đất sét, dây thép, bìa), quy trình (đẽo thay vì dựng) hoặc ý tưởng (cùng hình khối ở kích cỡ con người).</p>`,
    cam: { target: [ST.experiment + 0.2, 2.6, 0], az: -6, el: 14, dist: 66 }, lit: 'tests', look: {}, scene: 'experiment',
    fig: "Nếu như …?",
  },
  {
    kicker: '5.4', title: "Chỉnh sửa", sub: "đưa trạng thái thực tế và trạng thái mong muốn lại gần nhau",
    body: `
      <p class="lede">Revision is the third activity: changing a work, or an idea, after looking hard at it.</p>
      ${q("Practice and experimentation often include revision to modify, clarify, or reimagine works and ideas. Revision can be spontaneous, quick changes made during the working process. Revision can be methodical, complex, substantial changes made after stopping to evaluate work. Revision is often based on bringing together actual and desired states of work. It can include consideration of relationships of materials, processes, and ideas.", 'CED')}
      <p>In the figure, the red stack is the <b>actual state</b> of a work: it leans. The blue ghost is the <b>desired state</b>: the same blocks balanced. First come three <b>spontaneous</b> revisions, small nudges made while working, each closing about ${pc(M.QUICK)} of the gap. Then the work stops to be evaluated, and one <b>methodical</b> revision, a substantial change, brings the two together.</p>
      <p>To show revision in the portfolio, show both states: the version before and the version after, or a process image of the change being made. The CED adds that ‘Feedback on practice, experimentation, and revision can provide insight about the effects of those activities’: a critique is often what starts a methodical revision.</p>`,
    cam: { target: [ST.revise, 3.2, 0], az: -8, el: 10, dist: 46 }, lit: 'actual', look: {}, scene: 'revise',
    fig: "Thực tế, rồi mong muốn",
  },
  {
    kicker: '5.5', title: "Một cuộc khảo sát phát triển qua 15 hình ảnh như thế nào", sub: "thứ tự, tư liệu quy trình và chi tiết",
    body: `
      <p class="lede">The ${M.N_IMAGES} images are read together, so their order is part of the argument.</p>
      ${q("There is no required order; images should be presented to best demonstrate sustained investigation through practice, experimentation, and revision using materials, processes, and ideas.", "CED, Additional information about the Sustained Investigation section")}
      <p>In the figure, the made-up investigation is laid out in the studio in the order it is submitted: ${M.COUNT.work} works, ${M.COUNT.process} process images (blue) and ${M.COUNT.detail} details (ink lenses). The column grows, twists, leans, is rebalanced and finally hangs from a single wire.</p>
      ${planTable}
      <ul>
        <li><b>Process documentation</b> ‘may include any studies or exploratory materials the student used, provided they clearly demonstrate the student’s authorship and development of ideas, materials, and processes.’ The rubric reads it with the same criteria as finished works.</li>
        <li><b>Details</b> ‘should be submitted only when it is important to see a close-up view of a work as evidence of practice, experimentation, and revision or of skillful synthesis of materials, processes, and ideas.’ Here: the creases, and where the column meets its base.</li>
      </ul>
      <p>The CED says documentation ‘should include visual evidence of practice, experimentation, and revision and of their effects.’ A sequence that shows cause and then effect (the load test, then the stronger column) does that.</p>`,
    cam: { target: [ST.path, 2.6, 0], az: -2, el: 16, dist: 100 }, lit: 'cursor', look: {}, scene: 'path',
    fig: "Cuộc khảo sát, theo thứ tự",
  },
  {
    kicker: '5.6', title: "Đề bài viết 1: sự tìm tòi", sub: `${M.PROMPT_MAX} ký tự, tính cả dấu cách`,
    body: `
      <p class="lede">The first of two written responses for the whole section. It feeds row A of the rubric.</p>
      ${q("Identify the inquiry that guided your sustained investigation. Explain how you used tools, research, and experimentation (including digital or AI-assisted ideation, if applicable) to develop and refine this inquiry. If AI tools were used, describe how they expanded your questioning, reflection, or conceptual understanding, not how they generated outcomes. (850 characters maximum, including spaces)", "CED, Writing prompt 1")}
      <p>The rubric defines <b>inquiry</b> as ‘the intentional process of questioning to guide exploration and discovery over time’, and a <b>theme</b> as ‘the subject of a body of work’. A theme (‘nature’, ‘my family’) is not an inquiry. The made-up investigation’s inquiry is a question you can only answer by making things:</p>
      ${q(M.INQUIRY, "cuộc khảo sát ví dụ (giả định)")}
      <p>The CED suggests you ‘Reflect on the questions or inquiry that were initially formulated, and on how they changed as the sustained investigation took place’ and ‘Use clear, concise words to identify questions or inquiry that guided the work’. The CED notes the inquiry ‘is typically formulated at the beginning of portfolio development’ and based on ‘their own experiences and ideas’.</p>
      <p>In the figure (red meter, one block per ${M.CELL} characters): a first draft of ${P1.draft} characters is ${P1.draft - M.PROMPT_MAX} over the limit, and is cut to ${P1.final}.</p>`,
    cam: { target: [ST.writing, 3.6, 0], az: -4, el: 8, dist: 58 }, lit: 'prompt1', look: {}, scene: 'writing',
    fig: "Đề bài 1, cắt cho vừa",
  },
  {
    kicker: '5.7', title: "Đề bài viết 2: nó đã phát triển như thế nào", sub: `${M.PROMPT_MAX} ký tự, tính cả dấu cách`,
    body: `
      <p class="lede">The second response explains the development the images show. It feeds row B.</p>
      ${q("Describe ways your sustained investigation developed through practice, experimentation, and revision. Include how you may have used digital tools or AI for ideation, research, experimentation, or revision to support your creative process. Describe how your reflection and decision-making guided these tools, emphasizing authorship and ethical use. (850 characters maximum, including spaces)", "CED, Writing prompt 2")}
      <p>The CED gives a plan for it:</p>
      ${q("Consider writing about what was done, how it was done (practice, experimentation, and revision in relation to questions), and why it was done (to conduct a sustained investigation through art and design)", 'CED')}
      <ul>
        <li>Name the activity: which images are practice, which experiments, which revisions.</li>
        <li>Point at the images by number, so the writing and the visual evidence meet (‘Consider connections between the words within the description and visual evidence’).</li>
        <li>If you used digital tools or AI, say what you decided, not what the tool made.</li>
      </ul>
      <p>‘Responses are not evaluated for correct spelling, grammar, or punctuation.’ They are evaluated for whether they are related to the images and address the prompt.</p>
      <p>In the figure (blue meter): a draft of ${P2.draft} characters, ${P2.draft - M.PROMPT_MAX} over, revised to ${P2.final}.</p>`,
    cam: { target: [ST.writing, 3.0, 0], az: 4, el: 8, dist: 58 }, lit: 'prompt2', look: {}, scene: 'writing',
    fig: "Đề bài 2, cắt cho vừa",
  },
  {
    kicker: "SI", title: "Hàng A: Cuộc tìm tòi", sub: `${pc(A.weight)} của phần này; minh chứng bằng văn bản và trực quan`,
    body: `
      <p class="lede">Hàng A hỏi liệu có một sự tìm tòi thật hay không, và nó có hiện ra trong tác phẩm hay không.</p>
      <table class="data"><tr><th>1</th><th>2</th><th>3</th></tr><tr><td>Written evidence does not identify an inquiry.</td><td>Written evidence identifies an inquiry AND Visual evidence demonstrates exploration of the inquiry.</td><td>Written evidence identifies an inquiry, AND Visual evidence demonstrates the inquiry, AND The inquiry guides the development of the sustained investigation.</td></tr></table>
      <p>Các quy tắc quyết định, đọc theo thứ tự sau đề bài 1:</p>
      ${rules(A)}
      ${q("Một câu hỏi hay một phát biểu chỉ nêu một chủ đề hoặc đề tài thì không phải là cuộc tìm tòi.", "CED, row A decision rules")}
      <p>Trong hình, mỗi hàng của thang chấm là một làn cổng, mỗi quy tắc quyết định một cổng. Một hồ sơ tưởng tượng (đỏ) đi qua làn; ở chữ ‘không’ đầu tiên, một thanh chắn hạ xuống ngang cổng và hồ sơ nhận điểm của quy tắc đó. Ba hồ sơ chạy lần lượt, kết thúc ở 1, 2 và 3.</p>
      <p>‘Guides’ có định nghĩa riêng: ‘the inquiry leads the process of making works of art and design through directed experimentation, compositional choices, material decisions, or conceptual deepening resulting in visible change’. Sự thay đổi nhìn thấy được, qua các hình ảnh, là điều đưa điểm 2 lên 3.</p>`,
    cam: { target: [ST.rubric, 8.8, 0], az: -3, el: 6, dist: 76 }, lit: 'rowA', look: {}, scene: 'rubric',
    fig: "Hàng A: các cổng",
  },
  {
    kicker: "SI", title: "Hàng B: Practice, Experimentation, and Revision", sub: `${pc(B.weight)} của phần này; minh chứng bằng văn bản và trực quan`,
    body: `
      <p class="lede">Hàng B chấm chính sự phát triển: các hình ảnh, rồi đề bài 2.</p>
      <table class="data"><tr><th>1</th><th>2</th><th>3</th></tr><tr><td>Visual evidence of practice, experimentation, and revision does not relate to a sustained investigation.</td><td>Visual and written evidence of practice, experimentation, and revision relates to a sustained investigation.</td><td>Visual evidence of practice, experimentation, and revision demonstrates development of the sustained investigation. AND Written evidence describes ways the sustained investigation developed through practice, experimentation, and revision.</td></tr></table>
      <p>Các quy tắc quyết định:</p>
      ${rules(B)}
      <p>Lưu ý rằng cả minh chứng trực quan lẫn bằng văn bản đều được kiểm tra hai lần. Phần viết không liên quan đến cuộc khảo sát giữ hàng ở mức 1 ngay cả khi hình ảnh mạnh; và mức 3 cần cả hình ảnh cho thấy sự phát triển lẫn phần viết mô tả nó.</p>
      <p>Sự phát triển là ‘the furthering or advancing of an inquiry in a sustained investigation (through in-depth exploration of materials, processes, and ideas)’. Mười lăm tác phẩm tốt mà không bao giờ thay đổi thì không cho thấy điều đó.</p>`,
    cam: { target: [ST.rubric, 7.6, 0], az: -3, el: 6, dist: 76 }, lit: 'rowB', look: {}, scene: 'rubric',
    fig: "Hàng B: các cổng",
  },
  {
    kicker: "SI", title: "Hàng C và D: tổng hợp và kỹ năng 3-D", sub: `${pc(C.weight)} và ${pc(D.weight)} của phần này; minh chứng trực quan`,
    body: `
      <p class="lede">Hai hàng cuối được đọc từ các hình ảnh.</p>
      <p><b>Hàng C: Materials, Processes, and Ideas.</b> 1: ‘Little to no evidence of visual relationships among materials, processes, and ideas.’ 2: ‘Visual relationships among materials, processes, and ideas are evident.’ 3: ‘Visual relationships among materials, processes, and ideas are evident and demonstrate synthesis.’</p>
      ${rules(C)}
      ${q("In this row, written evidence is not scored but reading student responses may inform the evidence of visual relationships.", "CED, row C decision rules")}
      <p><b>Tổng hợp</b> là ‘the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result.’ Trong ví dụ, quy trình gấp, tờ giấy và ý tưởng về sự không trọng lượng đều chỉ cùng một hướng.</p>
      <p><b>Hàng D: 3-D Skills.</b> 1: ‘Visual evidence of rudimentary and moderate’ skills; 2: ‘moderate and good’; 3: ‘good and advanced’. Chính lời của thang chấm: rudimentary là ‘emerging or undeveloped’, moderate là ‘adequate’, good là ‘proficient’, advanced là ‘highly developed’.</p>
      ${rules(D)}
      <p>Kỹ năng 3-D là ‘the application of three-dimensional elements and principles’, danh sách của Chương 1 và 2. Trong hình, các hàng C và D chạy những hồ sơ riêng của chúng qua những cổng riêng.</p>`,
    cam: { target: [ST.rubric, 5.0, 0], az: -3, el: 6, dist: 76 }, lit: 'rowC', look: {}, scene: 'rubric',
    fig: "Hàng C và D",
  },
  {
    kicker: "SI", title: "Bốn hàng cùng nhau", sub: "mỗi hàng 1–3, chấm riêng, rồi nhân trọng số",
    body: `
      <p class="lede">Người chấm chấm từng hàng riêng; bốn điểm không cần giống nhau.</p>
      ${q("When applying the rubric, score each row independently using the rubric criteria, decision rules, and the preponderance of evidence.", "CED, Sustained Investigation rubric, general scoring notes")}
      <ul>
        <li>‘Portfolios may include both finished works and process documentation; evaluate all images using the same criteria.’</li>
        <li>‘Begin with score point 1 and apply decision rules as written.’</li>
        <li>‘Scores may differ across rows.’</li>
      </ul>
      <p>Các hàng không có trọng số bằng nhau. ‘The final score for the Sustained Investigation section is calculated based on the relative weight of each of the four scoring criteria’:</p>
      ${rowTable}
      <p>Hàng B và C mang ${pc(B.weight + C.weight)} giữa chúng: sự phát triển và sự tổng hợp quan trọng hơn lời phát biểu về sự tìm tòi hay kỹ năng riêng lẻ. Trong hình, cả bốn làn chạy cùng lúc, và cùng một hồ sơ có thể nhận các điểm khác nhau ở các hàng khác nhau.</p>
      <p>College Board không công bố cách điểm các hàng và điểm Selected Works được quy thành điểm AP cuối cùng từ 1–5, nên ở đây không đưa ra phép quy đổi.</p>`,
    cam: { target: [ST.rubric, 6.8, 0], az: 0, el: 4, dist: 82 }, lit: 'sheet', look: {}, scene: 'rubric',
    fig: "Bốn hàng, bốn điểm",
  },
  {
    kicker: "SI", title: "Quyền tác giả và chính sách về AI", sub: "điều gì được phép, điều gì không, và điều gì bạn phải ghi nguồn",
    body: `
      <p class="lede">Từ mùa thu 2026, thang chấm nêu rõ AI được và không được xuất hiện ở đâu.</p>
      <p><b>Được phép</b>:</p>
      <ul>
        <li>‘Generative AI may be used in the early stages of the artistic process (e.g., research, ideation, practice, experimentation, and revision).’</li>
        <li>‘Non-generative AI may be used to edit student-authored images in all stages of the artistic process.’</li>
      </ul>
      <p><b>Không được phép</b>:</p>
      <ul>
        <li>‘Use of generative AI tools to create final submitted artwork is prohibited.’</li>
        <li>Các tính năng AI tạo sinh tích hợp trong phần mềm chỉnh sửa cũng bị cấm trong tác phẩm cuối cùng được nộp: mọi tính năng tạo ra hoặc chèn thêm nội dung mới đều được tính là tạo sinh.</li>
      </ul>
      <p>Trong hình, một công cụ tạo sinh (xanh) ghé qua từng giai đoạn đầu, và bị chặn lại trước tác phẩm cuối cùng (đỏ), thứ chỉ thuộc về học sinh.</p>
      <p><b>Ghi nguồn và mô tả.</b> ‘Any use of preexisting source material—including imagery generated by tools or systems—must be cited.’ Cả hai đề bài đều hỏi bạn đã dùng AI thế nào; ‘AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.’ Nếu hình ảnh AI tạo sinh xuất hiện trong tác phẩm cuối cùng, người chấm ‘do not credit it as evidence and score only the student-authored portions of the images’; và ‘Process documentation alone does not establish authorship of the images’.</p>
      <p>Khi nộp bài, bạn cam đoan:</p>
      ${q("Tôi xin xác nhận rằng tất cả các tác phẩm trong hồ sơ này do chính tôi thực hiện và những hình ảnh này phản ánh đúng tác phẩm thực tế của tôi.", "CED, AP Art and Design Student Artistic Integrity Agreement")}
      <p>Cùng một tác phẩm không được nộp cho nhiều hơn một kỳ thi AP Art and Design Portfolio, và dùng công cụ AI tạo sinh cho tác phẩm cuối cùng được nộp là một trong những vi phạm mà College Board có thể hủy điểm.</p>`,
    cam: { target: [ST.ai, 4.8, 0], az: -4, el: 10, dist: 74 }, lit: 'final', look: {}, scene: 'ai',
    fig: "AI trong quá trình, không phải trong tác phẩm",
  },
  {
    kicker: "SI", title: "Sustained Investigation, trên một trang", sub: "cần làm, cần viết và cần kiểm tra gì",
    body: `
      <p class="lede">${M.N_IMAGES} hình ảnh, hai đề bài ${M.PROMPT_MAX} ký tự, bốn hàng: ${pc(M.SHARE.si)} của hồ sơ.</p>
      <ul>
        <li><b>Sự tìm tòi</b>: một câu hỏi về vật liệu, quy trình và ý tưởng mà bạn chỉ có thể trả lời bằng cách làm ra tác phẩm; không phải một chủ đề. Thường được đặt ở lúc đầu, tinh chỉnh xuyên suốt.</li>
        <li><b>Thực hành</b> (lặp lại), <b>thử nghiệm</b> (nếu như …?), <b>chỉnh sửa</b> (ngẫu hứng hoặc có phương pháp, từ thực tế hướng tới mong muốn): hãy làm cả ba nhìn thấy được.</li>
        <li><b>Các hình ảnh</b>: tác phẩm và tư liệu quy trình, theo thứ tự cho thấy sự phát triển tốt nhất; chi tiết chỉ khi cận cảnh là bằng chứng.</li>
        <li><b>Mỗi hình ảnh</b>: materials ${M.FIELDS[0][1]}, processes ${M.FIELDS[1][1]}, digital tools ${M.FIELDS[2][1]}, citation ${M.FIELDS[3][1]} ký tự; kích thước cao × rộng × sâu tính bằng inch, hoặc N/A cho hình ảnh quy trình và chi tiết.</li>
        <li><b>Đề bài 1</b> xác định sự tìm tòi (hàng A); <b>đề bài 2</b> mô tả sự phát triển (hàng B).</li>
        <li><b>Thang chấm</b>: A ${pc(A.weight)}, B ${pc(B.weight)}, C ${pc(C.weight)}, D ${pc(D.weight)}; mỗi hàng 1–3, chấm độc lập bắt đầu từ mức điểm 1.</li>
        <li><b>Quyền tác giả</b>: không dùng AI tạo sinh trong tác phẩm cuối cùng; ghi nguồn mọi tư liệu có sẵn, kể cả hình ảnh AI, và biến đổi nó một cách rõ ràng.</li>
      </ul>
      <p>Tác phẩm được tải lên qua AP Digital Portfolio, mở vào tháng Tám hằng năm. Hãy chụp mỗi tác phẩm trong ánh sáng tốt, đúng nét, trên phông nền trơn: CED cảnh báo rằng hình ảnh ‘unclear, out of focus, lacking in contrast and detail, distorted, too light or dark, incomplete, ambiguous, and/or include distracting backgrounds do not support success’. Hạn nộp năm 2027 là ${M.DEADLINE}.</p>`,
    cam: { target: [ST.wall, 6.6, 0], az: 3, el: 4, dist: 84 }, lit: 'images', look: {}, scene: 'wall',
    fig: "Toàn bộ cuộc khảo sát",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const wallK = s => M.wallCount(M.U(s, 'wall'));
const rub = (s, row) => { const { k, u } = M.rubAt(s); return M.tokenAt(row, k, u); };
const rowPlate = row => ({ text: `Hàng ${row.key}, ${row.name}: mỗi quy tắc quyết định một cổng. Ở chữ ‘không’ đầu tiên, hồ sơ nhận điểm của quy tắc đó; qua hết mọi cổng thì được 3.`, facts: s => { const t = rub(s, row); return [['weight', pc(row.weight)], ['skills', row.skills], ["hồ sơ này", t.drop > 0.9 ? `${t.sc}` : "đi qua các quy tắc"]]; } });
export const PLATES = {
  wall: { text: "Phần Sustained Investigation: 15 hình ảnh kỹ thuật số, được đọc cùng nhau.", facts: () => [['images', `${M.N_IMAGES}`], ["tỉ trọng của hồ sơ", pc(M.SHARE.si)], ['prompts', `2, mỗi đề bài ${M.PROMPT_MAX} ký tự`]] },
  images: { text: "Các hình ảnh của một cuộc khảo sát tưởng tượng: tác phẩm, tư liệu quy trình (thẻ xanh) và chi tiết (ống kính mực).", facts: s => [["đã lên tường đến nay", `${wallK(s)} of ${M.N_IMAGES}`], ['works', `${M.COUNT.work}`], ['process', `${M.COUNT.process}`], ['details', `${M.COUNT.detail}`]] },
  thread: { text: "Sự tìm tòi: một câu hỏi dẫn dắt kết nối cả cuộc khảo sát, ở đây được vẽ như một sợi chỉ chạy qua mọi hình ảnh.", facts: () => [["sự tìm tòi (giả định)", M.INQUIRY]] },
  work: { text: `Hình ảnh ${M.EX_I + 1} của ví dụ: ${EX.what}.`, facts: () => [['size', M.sizeStr(EX)], ['materials', M.EXAMPLE['Materials used']]] },
  size: { text: "Size: cao × rộng × sâu, tính bằng inch. “N/A” cho hình ảnh quy trình và chi tiết; với tác phẩm kỹ thuật số hoặc ảo, là kích thước của cách hiển thị dự kiến.", facts: () => [["c × r × s", M.sizeStr(EX)]] },
  card: { text: "Các ô viết cho mỗi hình ảnh, với giới hạn của chúng (ký tự, tính cả khoảng trắng).", facts: s => { const w = M.fieldsU(M.U(s, 'fields')); return M.FIELDS.map(([n, max]) => [n, `${Math.round(M.EX_LEN[n] * w)} / ${max}`]); } },
  attempts: { text: "Những lần thử trước của cùng cái bình đắp cuộn: bản ghi của sự thực hành.", facts: () => [["độ lệch, từ đầu đến cuối", M.WOB.map(w => `±${w}`).join(', ') + ' mm']] },
  attempt: { text: 'The attempt being built now. Practice is repeatedly using a material, process or idea over time.', facts: s => { const a = M.pracAt(M.U(s, 'practice')); return [['attempt', `${a.k + 1} of ${M.WOB.length}`], ['coils', `${a.coils} of ${M.COILS}`], ['wobble', `±${M.WOB[a.k]} mm`]]; } },
  control: { text: "Mẫu đối chứng: hình khối giữ nguyên, để mỗi lần thử được so với nơi nó bắt đầu.", facts: () => [['layers', '6']] },
  tests: { text: 'Three experiments, each testing one change.', facts: s => [['now', M.TESTS[M.testAt(s).k].q]] },
  actual: { text: 'The actual state of the work, being revised toward the desired state.', facts: s => { const u = M.U(s, 'revise'); return [['now', M.reviseStep(u)], ['gap', pc(M.gapOf(u))]]; } },
  desired: { text: "Trạng thái mong muốn: điều tác phẩm được định trở thành. Chỉnh sửa đưa trạng thái thực tế và mong muốn lại gần nhau.", facts: () => [["thay đổi nhanh", `mỗi lần thu hẹp ${pc(M.QUICK)} khoảng cách`]] },
  floor: { text: "Cuộc khảo sát ví dụ được bày theo thứ tự nộp các hình ảnh của nó. Không có thứ tự bắt buộc.", facts: () => [['images', `${M.N_IMAGES}`]] },
  works: { text: "Các tác phẩm: cột lớn lên, xoắn, nghiêng, được cân bằng lại, và cuối cùng treo từ một sợi dây.", facts: () => [['works', `${M.COUNT.work}`], ['largest', M.sizeStr(M.PLAN[M.N_IMAGES - 1])]] },
  process: { text: "Tư liệu quy trình: các lần thử, bản phác và bài nghiên cứu cho thấy tác phẩm đã phát triển thế nào, và ai làm ra nó.", facts: () => [['images', `${M.COUNT.process}`], ['size', 'N/A']] },
  details: { text: "Chi tiết: cận cảnh, chỉ dùng khi cái nhìn gần tự nó là bằng chứng.", facts: () => [['images', `${M.COUNT.detail}`], ['size', 'N/A']] },
  cursor: { text: "Hình ảnh đang được xem, đi qua chuỗi.", facts: s => { const p = M.PLAN[M.pathAt(M.U(s, 'path'))]; return [['image', p.what], ['kind', p.kind], ['size', M.sizeStr(p)]]; } },
  prompt1: { text: "Đề bài viết 1: xác định sự tìm tòi và cách nó được phát triển và tinh chỉnh. Một khối = 50 ký tự.", facts: s => [['now', `${M.charsAt(P1, M.U(s, 'writing'))} characters`], ["bản nháp → bản cuối", `${P1.draft} → ${P1.final}`]] },
  prompt2: { text: "Đề bài viết 2: cuộc khảo sát đã phát triển thế nào qua thực hành, thử nghiệm và chỉnh sửa.", facts: s => [['now', `${M.charsAt(P2, M.U(s, 'writing'))} characters`], ["bản nháp → bản cuối", `${P2.draft} → ${P2.final}`]] },
  limit: { text: "Giới hạn cho mỗi đề bài, tính cả khoảng trắng. Các khối mực vượt qua nó sẽ không vừa.", facts: () => [['limit', `${M.PROMPT_MAX} characters`]] },
  sheet: { text: "Thang chấm Sustained Investigation: bốn hàng, mỗi hàng chấm độc lập 1–3, nhân trọng số để ra điểm của phần.", facts: () => M.ROWS.map(r => [`${r.key} ${r.name}`, pc(r.weight)]) },
  rowA: rowPlate(A), rowB: rowPlate(B), rowC: rowPlate(C), rowD: rowPlate(D),
  stages: { text: "Các giai đoạn đầu, nơi AI tạo sinh có thể được dùng (và phải được ghi nguồn và mô tả).", facts: () => [['stages', M.STAGES.join(', ')]] },
  final: { text: "Tác phẩm cuối cùng được nộp: do học sinh tự làm. AI tạo sinh không được tạo ra nó, kể cả qua một tính năng trong công cụ chỉnh sửa.", facts: () => [['attestation', "mọi tác phẩm do tôi làm"]] },
  barrier: { text: "Quy tắc: dùng công cụ AI tạo sinh để tạo tác phẩm cuối cùng được nộp là bị cấm.", facts: () => [["nếu bị phát hiện", "không được tính; chỉ chấm các phần do học sinh tự làm"]] },
  genai: { text: "Một công cụ AI tạo sinh, ghé qua lần lượt từng giai đoạn đầu.", facts: s => { const k = M.aiAt(s).k; return [['now', k < M.STAGES.length ? `${M.STAGES[k]}: được phép` : "tác phẩm cuối cùng: không được phép"]]; } },
};
