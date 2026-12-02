// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the Course and Exam Description's own words.
import * as M from './model.js';
import { ST } from './world.js';

// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const CED = "AP Art and Design CED (2026)";
const F = k => M.FIELDS.find(f => f.key === k);
const fieldTable = `<table class="data"><tr><th>cho mỗi tác phẩm</th><th>giới hạn</th></tr>${M.FIELDS.map(f => `<tr><td>${f.name}</td><td>${f.max}</td></tr>`).join('')}<tr><td>cả năm ô</td><td>${M.PER_WORK}</td></tr></table>`;
const exTable = `<table class="data"><tr><th>ô</th><th>mục giả định</th><th>đã dùng</th></tr>${M.FIELDS.map(f => `<tr><td>${f.name}</td><td>${M.EXAMPLE[f.key]}</td><td>${M.LEN[f.key]} / ${f.max}</td></tr>`).join('')}</table>`;
const rubricTable = `<table class="data"><tr><th></th><th>B. kỹ năng</th><th>C. vật liệu, quy trình, ý tưởng</th></tr>${M.RUBRIC.map(r => `<tr><td>${r.pt}</td><td>${r.skill}</td><td>${r.rel}</td></tr>`).join('')}</table>`;
const TP = M.TWIG.plain, TS = M.TWIG.specific;
const deg = d => `${Math.round(d)}°`;

export const PAGES = [
  {
    kicker: "Chương 6", title: "Selected Works và cách trình bày", sub: "hai góc nhìn, tổng hợp và minh chứng bằng văn bản",
    body: `
      <p class="lede">Phần Selected Works chiếm ${M.pc(M.SW.weight)} điểm hồ sơ AP 3-D Art and Design: ${M.SW.works} tác phẩm hoàn chỉnh, mỗi tác phẩm được chụp từ ${M.SW.views} góc nhìn, tổng cộng ${M.IMAGES} hình ảnh.</p>
      ${q("This section of the AP Art and Design Portfolio Exams offers students the opportunity to make and present final works of art and design with minimal constraints. Each work is expected to demonstrate skillful synthesis of materials, processes, and ideas.", `${CED}, Selected Works Section`)}
      <p>Trong khi Sustained Investigation (${M.pc(M.SI.weight)}, ${M.SI.images} hình ảnh, Chương 5) cho thấy một loạt tác phẩm lớn lên từ một sự tìm tòi, thì Selected Works cho thấy những tác phẩm hoàn chỉnh tốt nhất của bạn. Trong hình, một máy ảnh lần lượt chụp hai góc nhìn của mỗi tác phẩm trong năm tác phẩm tưởng tượng, và tấm bảng đầy dần với ${M.IMAGES} hình ảnh: góc nhìn 1 (đỏ) ở trên, góc nhìn 2 (xanh) ở dưới.</p>
      <p>Với mỗi tác phẩm bạn còn viết năm ô ngắn: ý tưởng thấy được bằng mắt, vật liệu, quy trình, công cụ kỹ thuật số nếu có, và nguồn trích dẫn hình ảnh. Năm tác phẩm được chấm cùng nhau, theo tổng thể, trên một thang chấm từ 1 đến 5.</p>
      <p>Chương này đi theo thứ tự bạn sẽ làm việc: chọn năm tác phẩm, chụp hai góc nhìn của mỗi tác phẩm, chụp ảnh cho tốt, viết các ô, tổng hợp nghĩa là gì, thang chấm và các quy tắc quyết định hoạt động ra sao, tính liêm chính nghệ thuật, và nộp bài.</p>`,
    cam: { target: [ST.shelf, 4.6, 0], az: -6, el: 10, dist: 72 }, lit: 'camera', look: {}, scene: 'shelf',
    fig: "Năm tác phẩm, mỗi tác phẩm hai góc nhìn",
  },
  {
    kicker: "SW", title: "Chọn năm tác phẩm", sub: "có liên hệ, không liên quan, hoặc cả hai",
    body: `
      <p class="lede">Hãy chọn năm tác phẩm thể hiện tốt nhất sự tổng hợp và kỹ năng 3-D. Chúng không nhất thiết phải thuộc cùng một nhóm.</p>
      ${q("Students should carefully select works that best demonstrate their skillful synthesis of materials, processes, and ideas. The submission can be a group of related works, unrelated works, or a combination of related and unrelated works. These works may also be submitted in the Sustained Investigation section, but they don’t have to be.", `${CED}, Selected Works Section`)}
      <p>Hình lần lượt chạy qua cả ba: năm biến thể của một hình khối xoắn (đỏ), năm tác phẩm không có điểm chung, và ba tác phẩm trong họ cùng hai tác phẩm khác. Các nhãn xanh đánh dấu những tác phẩm cũng dùng trong Sustained Investigation, điều được phép nhưng không bắt buộc.</p>
      <ul>
        <li><b>Mọi chất liệu.</b> ‘There is no preferred (or unacceptable) material, process, idea, style, or content as long as the work is the student’s original creation.’ CED liệt kê điêu khắc tượng hình hoặc phi tượng hình, mô hình kiến trúc, đồ kim loại, gốm, thủy tinh, sắp đặt, trình diễn, lắp ghép và nghệ thuật vải sợi 3-D trong số các khả năng; ảnh tĩnh trích từ video hoặc phim cũng được chấp nhận.</li>
        <li><b>Kỹ năng 3-D trước hết.</b> Một hồ sơ 3-D có thể gồm các bản vẽ liên quan (bản vẽ ý tưởng cho một tác phẩm điêu khắc, một mặt bằng), nhưng với phần này CED nói rằng các hồ sơ ‘are more likely to be successful if divergent forms demonstrate synthesis of materials, processes, and ideas using skills related to the designated portfolio type.’</li>
        <li><b>Chọn theo thang chấm.</b> Một tác phẩm yếu kéo điểm tổng thể xuống. Hãy chọn năm tác phẩm mà vật liệu, quy trình và ý tưởng phối hợp rõ nhất và việc làm tinh xảo nhất, chứ không phải năm tác phẩm bạn thích nhất hay làm lâu nhất.</li>
      </ul>`,
    cam: { target: [ST.choose, 2.0, 0], az: -8, el: 14, dist: 50 }, lit: 'family', look: {}, scene: 'choose',
    fig: "Có liên hệ, không liên quan, hoặc cả hai",
  },
  {
    kicker: "SW", title: "Hai góc nhìn của mỗi tác phẩm", sub: "vì sao một bức ảnh không thể cho thấy một tượng tròn",
    body: `
      <p class="lede">A drawing can be read from one side; a sculpture cannot. That is why the 3-D portfolio asks for ‘digital images of two views each of five works (10 images total)’.</p>
      <p>The figure’s invented work hides most of itself. From view 1 (red), square to the front, you see a flat plane and nothing else. The sphere and the arm behind it exist only for a viewer who walks around.</p>
      <p>View 2 (blue) swings around the work. At ${deg(M.VIEW.near)} from view 1 it is almost the same picture: a face turned ${deg(M.VIEW.near)} from the camera shows only sin ${deg(M.VIEW.near)} ≈ ${M.pc(M.sideShare(M.VIEW.near))} of its true depth. At ${deg(M.VIEW.far)}, the side shows ${M.pc(M.sideShare(M.VIEW.far))} of its depth, and the hidden parts appear.</p>
      <ul>
        <li><b>Pick views that add information.</b> The second view should show what the first cannot: depth, the back, a void, how the parts join. Views about a quarter turn apart usually do this; a work whose back is its point may need views nearer 180° apart.</li>
        <li><b>Show the whole work in each view.</b> A close-up of a detail (the grey camera) is not a second view of the work: it uses up an image and shows less of the form.</li>
        <li><b>Think like the viewer.</b> Presenting is part of the work: ‘The artist or designer has the power to affect how materials, processes, and ideas within a work are perceived, based on decisions they make about how they present or display the work’.</li>
      </ul>`,
    cam: { target: [ST.views, 2.0, 2.0], az: 34, el: 30, dist: 46 }, lit: 'view2', look: {}, scene: 'views',
    fig: "Góc nhìn 2 quét quanh tác phẩm",
  },
  {
    kicker: '6.3', title: "Chụp ảnh tác phẩm 3-D", sub: "ánh sáng, độ nét, độ rõ và phông nền trơn",
    body: `
      <p class="lede">Người chấm chỉ thấy các bức ảnh của bạn, nên với điểm số, các bức ảnh chính là tác phẩm.</p>
      ${q("Khi chụp ảnh tác phẩm nghệ thuật và thiết kế cùng tư liệu quá trình cho hồ sơ, điều quan trọng là kiểm tra ánh sáng, độ nét và độ rõ tổng thể của mỗi hình ảnh để bảo đảm dễ đọc.", CED)}
      ${q("Images that are unclear, out of focus, lacking in contrast and detail, distorted, too light or dark, incomplete, ambiguous, and/or include distracting backgrounds do not support success with the AP Art and Design Portfolio Exams.", `${CED}, Photographing Artwork`)}
      <p>Hình chạy các bước theo thứ tự. Đồ vật lộn xộn phía sau tác phẩm (xám) nhường chỗ cho một bề mặt trơn. Khung hình (đỏ) khép vào cho đến khi tác phẩm chiếm ${M.pc(M.PHOTO.work / M.PHOTO.tight)} chiều rộng thay vì ${M.pc(M.PHOTO.work / M.PHOTO.wide)}, với toàn bộ tác phẩm vẫn nằm trong khung. Sau đó kiểm tra ánh sáng, độ nét và độ rõ.</p>
      <ul>
        <li><b>Ánh sáng</b> từ một bên, được làm dịu, để hình khối hiện ra nhờ sáng và bóng; ánh sáng phẳng từ phía trước làm tác phẩm 3-D trông phẳng.</li>
        <li><b>Lấy nét</b> vào tác phẩm, với toàn bộ hình khối sắc nét; chân máy và hẹn giờ tránh rung.</li>
        <li><b>Phông nền trơn</b>: một bức tường hoặc một tấm giấy cong cùng một tông trung tính, không có gì khác trong ảnh.</li>
        <li><b>Trọn vẹn và không méo</b>: máy ảnh ngang tầm tác phẩm và đủ xa để ống kính không làm nó giãn ra.</li>
      </ul>
      <p>CED cũng khuyên chỉnh sửa trên tệp độ phân giải cao rồi lưu một bản sao đáp ứng quy cách nộp, và lưu ảnh ở nhiều hơn một nơi.</p>`,
    cam: { target: [ST.photo, 2.6, 0.5], az: -26, el: 14, dist: 42 }, lit: 'frame', look: {}, scene: 'photo',
    fig: "Rõ, đầy khung, kiểm tra",
  },
  {
    kicker: "SW", title: "Các trường văn bản", sub: "năm câu trả lời ngắn cho mỗi tác phẩm, có giới hạn cứng",
    body: `
      <p class="lede">Với mỗi tác phẩm trong năm tác phẩm, bạn nêu bằng văn bản ý tưởng thấy được bằng mắt, vật liệu và quy trình, cộng với công cụ kỹ thuật số và nguồn trích dẫn hình ảnh. Mỗi giới hạn đếm ký tự, tính cả khoảng trắng.</p>
      ${fieldTable}
      <p>Tối đa là ${M.PER_WORK} ký tự mỗi tác phẩm, ${M.ALL_WORKS} cho cả ${M.SW.works}. Lưu ý quy trình ở đây được ${F('processes').max} ký tự, so với ${M.SI_PROCESSES} cho mỗi hình ảnh trong Sustained Investigation.</p>
      <p>Trong hình, mỗi thanh dài bằng giới hạn của nó, và phần tô đỏ là mục của một học sinh giả định cho một tác phẩm điêu khắc bìa gấp giả định:</p>
      ${exTable}
      <ul>
        <li><b>Điều được tính.</b> ‘The most successful responses in terms of assessment are those that are clearly related to the images of work submitted, that directly and completely address the prompts, and that provide further evidence of skillful synthesis of materials, processes, and ideas shown in the work. Responses are not evaluated for correct spelling, grammar, or punctuation.’</li>
        <li><b>Ý tưởng phải nhìn thấy được.</b> Ô này là ‘Idea(s) visually evident’: hãy viết ý tưởng mà người xem có thể thấy trong tác phẩm, không phải một câu chuyện nền mà tác phẩm không cho thấy.</li>
        <li><b>AI không phải là vật liệu.</b> Bảng chú giải của thang chấm: ‘AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.’</li>
      </ul>`,
    cam: { target: [ST.fields - 1.4, 3.2, 0], az: 0, el: 6, dist: 46 }, lit: 'typed', look: {}, scene: 'fields',
    fig: "Năm ô, năm giới hạn",
  },
  {
    kicker: '6.5', title: "Viết về vật liệu và quy trình", sub: "những từ cụ thể cho điều người xem không thấy được",
    body: `
      <p class="lede">The CED defines the three things you write about: ‘Materials are physical substances that artists and designers use to make works of art and design. Processes are physical and conceptual activities including applications involved with making works of art and design. Ideas are concepts used to make works of art and design’.</p>
      ${q("When writing about materials, processes, and ideas used, it’s important to make strong connections between visual evidence seen in the work and the words used in writing. It may be helpful to avoid giving information that’s visually obvious and less important, instead focusing on more important and less visible aspects of the components used. For example, when identifying materials, processes, and ideas within a drawing of a tree that was made using a piece of charred twig and paper found on the ground, instead of identifying materials as “charcoal on paper” and process as “drawing,” the artist could identify materials as “burned twig on found paper” and processes as “foraging, burning, recycling, and observational drawing.”", CED)}
      <p>The figure draws the CED’s example: the burned end of a twig (red) draws a tree on found paper, and the plain words are struck out for the specific ones. ‘${TS.materials}’ is ${TS.materials.length} characters against ‘${TP.materials}’ at ${TP.materials.length}; ‘${TS.processes}’ is ${TS.processes.length} against ${TP.processes.length}. Both still fit easily in the ${F('materials').max}- and ${F('processes').max}-character fields, and the specific words tell an evaluator what the photograph cannot.</p>
      <p>For a 3-D work, the same move: not ‘clay’ but where the clay came from and how it was prepared; not ‘sculpture’ but the joining, carving, firing or folding you did, in the order that matters.</p>
      <ul>
        <li>Begin by ‘carefully and methodically observing the work’; then ‘use clear, concise words to provide essential information’.</li>
        <li>Name the decisions, not only the steps: why this material for this idea.</li>
      </ul>`,
    cam: { target: [ST.twig, 1.4, 0.4], az: -10, el: 42, dist: 30 }, lit: 'twig', look: {}, scene: 'twig',
    fig: "Burned twig on found paper",
  },
  {
    kicker: '6.6', title: "Tổng hợp", sub: "không liên quan, có liên quan, được tổng hợp",
    body: `
      <p class="lede">Synthesis is the word the whole section is scored on.</p>
      ${q("Materials, processes, and ideas used to make a work of art or design may be visually unrelated or disconnected within a work. They may be related or connected; or they may be synthesized. Synthesis of materials, processes, and ideas of works of art and design is demonstrated by visual evidence of integration or coalescence of these components.", CED)}
      <p>The figure runs the three stages: a material, a process and an idea (blue) standing apart; then lined up and touching, related; then fused into one form (red) where you can no longer take one away without losing the work. The rubric’s glossary defines synthesis as ‘the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result’, and the CED as ‘the effect of combined components being greater than the effect of individual ones’.</p>
      <p>The CED’s own example: ‘a student investigating negative human impacts on the environment using digital photography might transition to using an anthotype process, making ephemeral images with plant-based photosensitive materials as a way to synthesize idea, material, and process.’ The fading material carries the idea.</p>
      <p>Criterion C of the rubric reads the same scale:</p>
      <table class="data"><tr><th>stage</th><th>rubric C</th><th>score points</th></tr>${M.SYN.map(s => `<tr><td>${s.name}</td><td>${s.c}</td><td>${s.pts}</td></tr>`).join('')}</table>
      <p>(C at 3 is ‘Evident, but unclear or inconsistently demonstrated’, at 4 plainly ‘Evident’.) A test in the studio: ask whether a different material or process would change the idea. If it would not, they are only related.</p>`,
    cam: { target: [ST.synth, 1.8, 0], az: -8, el: 16, dist: 32 }, lit: 'unified', look: {}, scene: 'synth',
    fig: "Tách rời, có liên quan, hợp nhất",
  },
  {
    kicker: "SW", title: "Thang chấm 1–5", sub: "minh chứng bằng văn bản, kỹ năng 3-D, và vật liệu, quy trình và ý tưởng",
    body: `
      <p class="lede">‘The five works will be evaluated collectively and holistically’ on three criteria at once, and earn one score from 1 to 5.</p>
      <ul>
        <li><b>A. Written Evidence</b>: at 1 and 2, ‘${M.RUBRIC[0].A}’; at 3 to 5, ‘${M.RUBRIC[4].A}’</li>
        <li><b>B. 2-D/3-D/Drawing Skills</b>: from ‘${M.RUBRIC[0].B}’ at 1 to ‘${M.RUBRIC[4].B}’ at 5.</li>
        <li><b>C. Materials, Processes, and Ideas</b>: from ‘${M.RUBRIC[0].C}’ to ‘${M.RUBRIC[4].C}’</li>
      </ul>
      <p>The decision rules name each level of B and C:</p>
      ${rubricTable}
      <p>The glossary translates: rudimentary is ‘emerging or undeveloped’, moderate is ‘adequate’, good is ‘proficient’ and advanced is ‘highly developed’.</p>
      <p>‘When applying the rubric, award scores based on the preponderance of evidence’ (the glossary: ‘more than half’), and ‘The response may not meet all criteria.’ In the figure the score points are steps, and the red marker climbs to the step its evidence reaches: in the first hypothetical portfolio, the column 4 descriptions fit best, so it stops at 4. How the section scores combine into the AP score is not published, so this chapter does not convert.</p>`,
    cam: { target: [ST.rubric, 3.8, 0], az: -18, el: 12, dist: 44 }, lit: 'marker', look: {}, scene: 'rubric',
    fig: "Năm bậc",
  },
  {
    kicker: "SW", title: "Các quy tắc quyết định", sub: "khi phần viết giới hạn điểm ở mức 2",
    body: `
      <p class="lede">Hai quy tắc để phần viết kìm điểm ngay cả với tác phẩm xuất sắc.</p>
      ${q("If the written evidence does not identify materials, processes, and ideas, the portfolio is only eligible for score points 1 and 2.", `${CED}, Selected Works rubric, decision rule A`)}
      ${q("If written evidence is completely unrelated to the works, the maximum possible score is 2.", `${CED}, Selected Works rubric, General Scoring Notes`)}
      <p>Hình chạy ba hồ sơ giả định. Quả cầu xám đánh dấu cột mà minh chứng trực quan khớp; dấu đỏ là mức điểm cao nhất hồ sơ có thể đạt. Khi một quy tắc áp dụng, một bức tường xanh đứng giữa 2 và 3:</p>
      <table class="data"><tr><th>hồ sơ giả định</th><th>minh chứng trực quan</th><th>có thể đạt</th></tr>${M.CASES.map(c => `<tr><td>${c.name}</td><td>${c.level}</td><td>${M.best(c)}</td></tr>`).join('')}</table>
      <p>Quy tắc cũng chạy theo chiều ngược lại: ‘If the written evidence identifies materials, processes, and ideas, the portfolio is eligible for all five score points.’ Xác định cả ba, cho mỗi tác phẩm, liên quan rõ ràng đến hình ảnh của nó, là cách rẻ nhất để bảo vệ điểm trong hồ sơ.</p>
      <p><b>AI và quyền tác giả.</b> ‘Automated imagery is not evidence of skill.’ Thang chấm chỉ cho phép AI tạo sinh ở giai đoạn đầu: ‘Generative AI may be used in the early stages of the artistic process (e.g., research, ideation, practice, experimentation, and revision)’, và ‘Non-generative AI may be used to edit student-authored images in all stages of the artistic process.’ Không được phép: ‘Use of generative AI tools to create final submitted artwork is prohibited’, kể cả ‘generative AI features embedded in digital editing tools’. Nếu hình ảnh do AI tạo sinh có mặt trong một tác phẩm cuối cùng, người chấm ‘do not credit it as evidence and score only the student-authored portions of the images.’</p>`,
    cam: { target: [ST.rubric - 1.0, 3.8, 0], az: 14, el: 10, dist: 42 }, lit: 'cap', look: {}, scene: 'rubric',
    fig: "Mức trần ở 2",
  },
  {
    kicker: "SW", title: "Tính liêm chính nghệ thuật", sub: "trích dẫn nó, biến đổi nó, chỉ nộp một lần",
    body: `
      <p class="lede">‘All submitted work must be the student’s original creation.’ Dùng một nguồn thì được; sao chép nó thì không.</p>
      ${q("Any use of preexisting source material—including imagery generated by tools or systems—must be cited and observably transformed through the student’s own practice, experimentation, and revision. Final submitted work must reflect the student’s authorship.", `${CED}, Selected Works Section`)}
      <p>Hình cho thấy quy tắc: một hình ảnh có sẵn (xanh) được trích dẫn, và một hình khối mới (đỏ) được dựng từ nó từng lớp cho đến khi nó rõ ràng là một tác phẩm ba chiều khác. Một tác phẩm dùng tư liệu có sẵn phải:</p>
      <ul>
        <li>‘Give full credit to any preexisting work’ (ô Image Citation, ${F('citation').max} ký tự);</li>
        <li>‘Extend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision.’</li>
      </ul>
      <p><b>Mỗi tác phẩm một hồ sơ.</b> ‘The same artwork may not be submitted for more than one AP Art and Design Portfolio Exam. Redesigning or repurposing artwork submitted to another AP Art and Design Portfolio Exam is not considered new work.’ Một tác phẩm có thể xuất hiện ở cả hai phần của hồ sơ 3-D của bạn, nhưng không được có thêm trong hồ sơ 2-D hay Vẽ của bạn, và nộp lại ở năm sau phải là tác phẩm hoàn toàn khác.</p>
      <p><b>Lời cam đoan.</b> Khi nộp, bạn xác nhận:</p>
      ${q(M.ATTEST, `${CED}, Artistic Integrity Agreement`)}
      <p>Việc không ghi nguồn các tác phẩm có sẵn, dùng công cụ AI tạo sinh cho tác phẩm cuối cùng được nộp, hoặc nhận tác phẩm của người khác là của mình có thể khiến College Board hủy điểm.</p>`,
    cam: { target: [ST.integrity - 0.6, 2.6, 0], az: -10, el: 10, dist: 34 }, lit: 'transformed', look: {}, scene: 'integrity',
    fig: "Được trích dẫn, rồi được biến đổi",
  },
  {
    kicker: "SW", title: "Nộp bài", sub: "AP Digital Portfolio và hạn nộp",
    body: `
      <p class="lede">‘Students upload and submit their work through the AP Digital Portfolio (${M.SUBMIT.site}). Work is submitted digitally only. The AP Digital Portfolio opens in ${M.SUBMIT.opens} each year.’</p>
      <p>The figure uploads the ${M.IMAGES} images: view 1 (red) and view 2 (blue) of each of the five works. For the 2027 exam, final submission is due by <b>${M.SUBMIT.due}, ${M.SUBMIT.time}</b>.</p>
      <ul>
        <li><b>Upload as you finish.</b> Leave the last week for checking, not for photographing.</li>
        <li><b>Check every pair.</b> Each work has its two views, both whole, both sharp, on a plain background, and its five fields, each under its limit and clearly about the images.</li>
        <li><b>Read your writing back.</b> ‘Writing about the works is also part of the presentation. Writing should be carefully reviewed to ensure that it clearly conveys ideas in response to the prompts’.</li>
        <li><b>Keep the originals.</b> High-resolution files, stored in more than one place.</li>
      </ul>`,
    cam: { target: [ST.submit - 1.2, 2.8, 0], az: -8, el: 12, dist: 40 }, lit: 'uploads', look: {}, scene: 'submit',
    fig: "Mười hình ảnh, đã tải lên",
  },
  {
    kicker: "SW", title: "Tóm tắt: Selected Works", sub: "cả phần trên một trang",
    body: `
      <p class="lede">${M.SW.works} tác phẩm × ${M.SW.views} góc nhìn = ${M.IMAGES} hình ảnh, ${M.pc(M.SW.weight)} của hồ sơ, được chấm cùng nhau từ 1 đến 5.</p>
      <ul>
        <li><b>Chọn</b> năm tác phẩm thể hiện tốt nhất sự tổng hợp và kỹ năng 3-D: có liên quan, không liên quan hoặc cả hai; chúng cũng có thể nằm trong Sustained Investigation.</li>
        <li><b>Hai góc nhìn</b> cho mỗi tác phẩm, trọn vẹn, được chọn để cho thấy thông tin khác nhau (chiều sâu, mặt sau, các khoảng rỗng), thường lệch nhau chừng một phần tư vòng; một chi tiết không phải là một góc nhìn.</li>
        <li><b>Chụp ảnh</b> để dễ đọc: ánh sáng, độ nét, độ rõ tổng thể, phông nền trơn, tác phẩm lấp đầy khung hình.</li>
        <li><b>Viết</b> năm ô cho mỗi tác phẩm: idea(s) visually evident ${F('ideas').max}, materials ${F('materials').max}, processes ${F('processes').max}, digital tools ${F('tools').max}, image citation ${F('citation').max} ký tự. Hãy cụ thể: ‘${TS.materials}’, không phải ‘${TP.materials}’.</li>
        <li><b>Tổng hợp</b>: không liên quan, có liên quan, tổng hợp; tiêu chí C chạy từ rất ít hoặc không có đến ‘evident and demonstrate synthesis’.</li>
        <li><b>Thang chấm</b>: A minh chứng bằng văn bản, B kỹ năng 3-D, C vật liệu, quy trình và ý tưởng, được đánh giá theo ưu thế của bằng chứng. Phần viết không xác định vật liệu, quy trình và ý tưởng, hoặc hoàn toàn không liên quan, giới hạn điểm ở mức ${M.CAP}.</li>
        <li><b>Liêm chính</b>: trích dẫn và biến đổi rõ ràng mọi nguồn; không dùng AI tạo sinh trong tác phẩm cuối cùng; mỗi tác phẩm một hồ sơ; lời cam đoan.</li>
        <li><b>Nộp</b> qua AP Digital Portfolio trước ${M.SUBMIT.due}, ${M.SUBMIT.time}.</li>
      </ul>`,
    cam: { target: [ST.shelf, 4.6, 0], az: 8, el: 14, dist: 70 }, lit: 'works', look: {}, scene: 'shelf',
    fig: "Các tác phẩm Selected Works",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const shot = s => M.shotAt(s);
const set = s => M.SETS[M.setAt(s).k];
const v2 = s => M.view2(M.U(s, 'views'));
const fld = s => M.FIELDS[Math.min(M.fieldAt(s).k, M.FIELDS.length - 1)];
const kase = s => M.CASES[M.caseAt(s).k];
const tw = s => M.twigU(M.U(s, 'twig')).swap < 0.5 ? TP : TS;
export const PLATES = {
  works: { text: "Năm tác phẩm tưởng tượng, mỗi tác phẩm một hình khác nhau: xếp chồng, vòm cuốn, xoắn, đục lỗ và tiện. Trong Selected Works chúng có thể có liên quan, không liên quan hoặc cả hai.", facts: () => [['works', `${M.SW.works}`], ["góc nhìn mỗi tác phẩm", `${M.SW.views}`], ["tỉ trọng điểm", M.pc(M.SW.weight)]] },
  images: { text: "Mười hình ảnh: hai góc nhìn của mỗi tác phẩm, góc nhìn 1 ở trên và góc nhìn 2 ở dưới, như máy ảnh đã thấy.", facts: s => [['taken', `${shot(s).taken} of ${M.IMAGES}`]] },
  camera: { text: "Máy ảnh chụp góc nhìn 1 ở góc ba phần tư, rồi đi một phần tư vòng quanh tác phẩm để chụp góc nhìn 2.", facts: s => { const a = shot(s); return a.k < M.SW.works ? [['work', `${a.k + 1} of ${M.SW.works}`], ['angle', deg(M.shotAz(a.u))], ["góc nhìn lệch nhau", deg(M.SHOT.a2 - M.SHOT.a1)]] : [["tất cả hình ảnh", `${M.IMAGES}`]]; } },
  plinths: { text: "Năm chỗ: Selected Works đúng bằng năm tác phẩm.", facts: () => [['works', `${M.SW.works}`]] },
  family: { text: "Một nhóm tác phẩm có liên quan: một hình khối xoắn, đổi chiều cao và độ xoay. Tác phẩm có liên quan thì được phép, không bắt buộc.", facts: s => [['now', set(s).name], ["từ họ tác phẩm", `${set(s).fam.reduce((a, b) => a + b)} of ${M.SW.works}`]] },
  others: { text: "Các tác phẩm không liên quan: mỗi tác phẩm có hình khối và ý tưởng riêng. Một bài nộp gồm các tác phẩm không liên quan cũng hợp lệ như một nhóm có liên quan.", facts: s => [['now', set(s).name], ['unrelated', `${set(s).fam.filter(f => !f).length} of ${M.SW.works}`]] },
  sitag: { text: "Các tác phẩm cũng được nộp trong phần Sustained Investigation: có thể, nhưng không bắt buộc.", facts: s => [["cũng trong SI", `${set(s).si.length}`]] },
  subject: { text: "Một tác phẩm giả định tự giấu mình: nhìn từ phía trước chỉ thấy mặt phẳng; quả cầu và cánh tay ở phía sau nó.", facts: () => [['parts', "mặt phẳng phía trước, quả cầu, cánh tay"]] },
  view1: { text: "Góc nhìn 1, vuông góc với phía trước: nó cho thấy mặt phẳng và không gì phía sau.", facts: () => [['angle', '0°']] },
  view2: { text: "Góc nhìn 2, xoay quanh tác phẩm. Một mặt quay d khỏi máy ảnh cho thấy sin d chiều sâu thật của nó.", facts: s => [["so với góc nhìn 1", deg(v2(s))], ["mặt bên thấy được", M.pc(M.sideShare(v2(s)))]] },
  detail: { text: "Một ảnh chi tiết: cận cảnh một phần của tác phẩm. Nó không phải là góc nhìn thứ hai của toàn bộ tác phẩm.", facts: () => [['use', "không phải một trong hai góc nhìn"]] },
  sweep: { text: "Một bề mặt trơn, đều phía sau và phía dưới tác phẩm, để không có gì tranh chấp với nó.", facts: () => [['tone', "một màu trung tính"]] },
  clutter: { text: "Một phông nền gây xao nhãng: CED liệt kê ‘distracting backgrounds’ trong số các lỗi không hỗ trợ thành công.", facts: s => [['now', M.photoU(M.U(s, 'photo')).clear > 0.5 ? 'cleared' : "trong ảnh"]] },
  frame: { text: "Khung của bức ảnh: toàn bộ tác phẩm nằm trong đó, lấp đầy nó, không bị cắt mất phần nào.", facts: s => [["tác phẩm chiếm", `${M.pc(M.fill(M.U(s, 'photo')))} chiều rộng`], ['step', M.photoStep(M.U(s, 'photo'))]] },
  photowork: { text: "Tác phẩm đang được chụp, trọn vẹn, trên một cái bệ thấp.", facts: () => [['check', "ánh sáng, độ nét, độ rõ tổng thể"]] },
  photocam: { text: "Máy ảnh, ngang tầm tác phẩm và vuông góc với nó, để tác phẩm không bị méo.", facts: () => [['height', "giữa tác phẩm"]] },
  limits: { text: "Năm ô cho mỗi tác phẩm, mỗi ô dài bằng giới hạn ký tự của nó, tính cả khoảng trắng.", facts: () => [...M.FIELDS.map(f => [f.name, `${f.max}`]), ["mỗi tác phẩm", `${M.PER_WORK}`]] },
  typed: { text: "Mục của một học sinh giả định cho một tác phẩm giả định, gõ từng ô một.", facts: s => { const f = fld(s); return [['field', f.name], ['used', `${M.LEN[f.key]} of ${f.max}`]]; } },
  sheet: { text: 'Paper found on the ground, and the drawing of a tree made on it: the CED’s example.', facts: () => [['plainly', TP.materials], ['specifically', TS.materials]] },
  twig: { text: "Một cành củi có đầu cháy, dùng làm than vẽ. ‘Burned twig’ nói ra điều mà ‘charcoal’ che đi.", facts: s => [['materials', `${tw(s).materials} (${tw(s).materials.length})`], ['processes', `${tw(s).processes} (${tw(s).processes.length})`]] },
  synthbase: { text: "Cái đế mà ba thành phần đứng trên đó.", facts: () => [['components', "vật liệu, quy trình, ý tưởng"]] },
  components: { text: "Một vật liệu, một quy trình và một ý tưởng: tách rời thì không liên quan; xếp thẳng hàng và chạm nhau thì có liên quan.", facts: s => { const t = M.SYN[M.synStage(M.U(s, 'synth'))]; return [['now', t.name], ["tiêu chí C", t.c]]; } },
  unified: { text: "Một tác phẩm tổng hợp: ba thứ hòa vào một kết quả, tổng thể lớn hơn các phần.", facts: s => { const t = M.SYN[M.synStage(M.U(s, 'synth'))]; return [['now', t.name], ["mức điểm", t.pts]]; } },
  steps: { text: "Năm mức điểm của thang chấm Selected Works, mỗi mức có mức độ kỹ năng của nó.", facts: () => M.RUBRIC.map(r => [`${r.pt}`, `${r.skill}; ${r.rel.toLowerCase()}`]) },
  marker: { text: "Mức điểm cao nhất mà hồ sơ giả định này có thể đạt theo thang chấm và các quy tắc quyết định của nó.", facts: s => { const c = kase(s); return [['portfolio', c.name], ["có thể đạt", `${M.best(c)}`]]; } },
  evidence: { text: "Nơi chỉ riêng minh chứng trực quan sẽ đặt hồ sơ: cột có mô tả khớp nhất.", facts: s => [['column', `${kase(s).level}`]] },
  cap: { text: "Một quy tắc quyết định: phần viết không xác định vật liệu, quy trình và ý tưởng, hoặc hoàn toàn không liên quan đến các tác phẩm, giới hạn điểm ở mức 2.", facts: s => [["đang áp dụng", M.capped(kase(s)) ? 'yes' : 'no'], ['cap', `${M.CAP}`]] },
  source: { text: "Một hình ảnh có sẵn: phải được ghi nguồn đầy đủ trong ô Image Citation.", facts: () => [['citation', `${F('citation').max} characters`]] },
  transformed: { text: "Tác phẩm của học sinh: nguồn được biến đổi rõ ràng qua thực hành, thử nghiệm và chỉnh sửa thành một hình khối ba chiều mới.", facts: s => [["số lớp đã dựng", `${Math.round(M.integU(M.U(s, 'integrity')).rise * M.LAYERS)} of ${M.LAYERS}`]] },
  portfolio: { text: "AP Digital Portfolio, nơi tác phẩm được tải lên và nộp, chỉ ở dạng kỹ thuật số.", facts: () => [['site', M.SUBMIT.site], ['opens', M.SUBMIT.opens], ['due', `${M.SUBMIT.due}, ${M.SUBMIT.time}`]] },
  uploads: { text: "Mười hình ảnh: hai góc nhìn của mỗi tác phẩm trong năm tác phẩm.", facts: s => [['uploaded', `${M.uploaded(M.U(s, 'submit'))} of ${M.IMAGES}`]] },
};
