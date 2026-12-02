// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the College Board's own words (AP Art and Design
// Course and Exam Description, effective Fall 2026). Students, works, questions and viewers are hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const P = M.PATH, Q = M.QS, T = M.QS[M.TOP];
const rankTable = `<table class="data"><tr><th>hạng</th><th>câu hỏi</th><th>điểm đánh giá</th><th>tổng</th></tr>${M.ORDER.map((i, r) => `<tr><td>${r + 1}</td><td>${Q[i].q}</td><td>${Q[i].r.join(' + ')}</td><td>${Q[i].pot}</td></tr>`).join('')}</table>`;
const pathTable = `<table class="data"><tr><th>tác phẩm</th><th>độ mở</th><th>câu hỏi mà nó đặt ra</th></tr>${P.map((w, k) => `<tr><td>${k + 1}</td><td>${pc(M.removed(w.v))}</td><td>${w.q}</td></tr>`).join('')}</table>`;
const tradTable = `<table class="data"><tr><th>truyền thống</th><th>cách làm</th><th>tác phẩm của học sinh</th></tr>${M.TRAD.map(d => `<tr><td>${d.name}</td><td>${d.how}</td><td>${d.rel}: ${d.why}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Chương 4", title: "Tìm tòi và khảo sát", sub: "câu hỏi, ghi chép, bối cảnh và truyền thống",
    body: `
      <p class="lede">Mỗi hồ sơ AP 3-D đều bắt đầu từ điều mà học sinh thắc mắc. College Board gọi sự thắc mắc ấy là <b>inquiry</b> (sự tìm tòi), và loạt tác phẩm do nó dẫn dắt là <b>sustained investigation</b> (khảo sát bền bỉ).</p>
      ${q(`Inquiry: ${M.TERMS.inquiry}`, "CED, AP Art and Design Rubric Terminology")}
      <p>Hình cho thấy một mạch tìm tòi của một học sinh giả định. Tác phẩm đầu tiên là một khối đặc và một câu hỏi: nếu nó được mở ra thì sao? Mỗi câu trả lời đặt ra một câu hỏi mới, và mỗi tác phẩm mới mở khối rộng hơn, từ ${pc(M.removed(P[0].v))} đến ${pc(M.removed(P[P.length - 1].v))} mặt của nó. Sợi chỉ đỏ là sự tìm tòi: nó chạy qua mọi tác phẩm và buộc chúng thành một cuộc khảo sát.</p>
      <p>Chương này là Big Idea 1, <b>Investigate materials, processes, and ideas</b> (khảo sát vật liệu, quy trình và ý tưởng), cùng phần đầu của Big Idea 2: trải nghiệm trở thành câu hỏi được ghi chép như thế nào; vì sao một chủ đề không phải là sự tìm tòi; cách tạo và xếp hạng câu hỏi; sự tìm tòi dẫn dắt thực hành, thử nghiệm và chỉnh sửa ra sao; bối cảnh định hình cách diễn giải thế nào; cách liên hệ một tác phẩm với các truyền thống mỹ thuật và thiết kế; cách chọn vật liệu, quy trình và ý tưởng; và cách đánh giá một tác phẩm bằng phản hồi.</p>
      <p>Không điều nào trong đó là một bài thi viết. Đó là cách làm ra Sustained Investigation (${M.SI.images} hình ảnh), và hàng A của thang chấm, Inquiry, chấm điểm nó.</p>`,
    cam: { target: [ST.path, 1.6, 0], az: -50, el: 16, dist: 54 }, lit: 'thread', look: {}, scene: 'path',
    fig: "Một sự tìm tòi xuyên qua sáu tác phẩm",
  },
  {
    kicker: '4.1', title: "Trải nghiệm gợi ra câu hỏi", sub: "điều gì định hình lý do, cách thức và nội dung mà nghệ sĩ tạo ra",
    body: `
      <p class="lede">Một cuộc khảo sát bắt đầu trước mọi việc làm ra tác phẩm: từ điều đã xảy ra với bạn, được để ý kỹ đến mức muốn hỏi về nó.</p>
      ${q("An experience is an event or occurrence. Experiences include interacting with actual surroundings; imagining abstract and fictional concepts; communication; and research. Reflecting on experiences often sparks questions and inspires investigation.", 'CED')}
      <p>Trong hình, khối đỏ là trải nghiệm: ${M.EXPERIENCE}. Cầm nó lên đặt ra những câu hỏi mà một nhà điêu khắc có thể làm việc với: vì sao một cái lỗ khiến hòn đá nặng trông nhẹ hơn? Nếu một khối được cố ý bào mòn cho hở ra thì sao? Những câu hỏi như thế là nơi mạch tìm tòi ở hình mở đầu bắt đầu.</p>
      <ul>
        <li><b>Môi trường thực tế</b>: một buổi đi dạo, một tòa nhà bạn đi ngang mỗi ngày, một dụng cụ bếp, cách bà của bạn gấp một tấm vải.</li>
        <li><b>Tưởng tượng</b>: một sinh vật, một nơi không thể tồn tại, một ý niệm trừu tượng như sức nặng hay sự vắng mặt.</li>
        <li><b>Giao tiếp</b>: một cuộc trò chuyện, một câu chuyện, một thông điệp, một buổi phê bình.</li>
        <li><b>Nghiên cứu</b>: đọc sách, đi bảo tàng, trò chuyện với một chuyên gia ở lĩnh vực khác.</li>
      </ul>
      <p>CED nói rõ về nguồn gốc: học sinh ‘should formulate their inquiry based on their own experiences and ideas.’ Một sự tìm tòi mượn từ danh sách đề bài thì không có trải nghiệm nào đứng sau, và điều đó thường lộ ra.</p>`,
    cam: { target: [ST.doc, 1.8, 0.4], az: -10, el: 16, dist: 38 }, lit: 'experience', look: {}, scene: 'doc',
    fig: "Một trải nghiệm",
  },
  {
    kicker: '4.2', title: "Tài liệu", sub: "ghi lại thông tin, để nó trở thành một nguồn tư liệu",
    body: `
      <p class="lede">Một trải nghiệm mà bạn không ghi lại sẽ phai đi. Ghi chép biến nó thành chất liệu để bạn quay lại, so sánh và xây dựng tiếp.</p>
      ${q("Documentation is recording information. Documentation takes many formats, including images (e.g., drawings, photos, diagrams, videos), samples of materials, models, verbal description, and sound.", 'CED')}
      <p>Trong hình, viên đá được ghi chép bằng ${M.FORMATS.length} cách, lần lượt từng cách một (màu xanh): ${M.FORMATS.join(', ')}. Sau đó các tư liệu gom thành một chồng. CED lặp lại một dòng cho mọi kiểu ghi chép: nó ‘becomes a resource for the artist/designer’, và nó ‘can be shared with viewers; it can be presented as a work and/or as part of a sustained investigation.’</p>
      <p>Với học sinh 3-D, điều này rất thiết thực: một mô hình đất sét làm nhanh ghi lại hình khối tốt hơn một bản phác; ảnh viên đá chụp từ ba phía ghi lại chiều sâu của nó; một mẫu bề mặt bị mòn ghi lại chất cảm của nó. Tư liệu về quy trình có thể nằm trong ${M.SI.images} hình ảnh của Sustained Investigation.</p>
      <p>Ba thuật ngữ nữa từ cùng một mục tiêu học tập:</p>
      ${q("Viewers are people who look at a work of art or design (the artist or designer who made the work is also a viewer).", 'CED')}
      ${q("Interpretation is understanding based on personal experiences and perspectives.", 'CED')}
      ${q("Feedback is information about how someone responds to a work of art or design.", 'CED')}`,
    cam: { target: [ST.doc, 1.4, 0], az: 12, el: 24, dist: 46 }, lit: 'docs', look: {}, scene: 'doc',
    fig: "Sáu cách ghi lại nó",
  },
  {
    kicker: "SI", title: "Một sự tìm tòi, không phải một chủ đề", sub: "quy tắc quyết định đầu tiên của hàng A",
    body: `
      <p class="lede">Cách dễ mất điểm hàng A nhất là gọi tên một chủ đề thay vì đặt một câu hỏi dẫn tới khám phá.</p>
      ${q(`Does the written evidence identify an inquiry by describing discovery and exploration? (${M.NOT_INQUIRY})`, "Thang chấm Sustained Investigation, hàng A, quy tắc quyết định")}
      <p>Nếu câu trả lời là không, hàng A được 1 điểm, bất kể tác phẩm trông thế nào. Các thuật ngữ trong thang chấm vạch rõ ranh giới: một <b>theme</b> (chủ đề) là ‘${M.TERMS.theme}’; <b>exploration</b> (thăm dò) là ‘${M.TERMS.exploration}’.</p>
      <p>Trong hình (cả hai hàng đều giả định), hàng xanh là một chủ đề, ‘${M.THEME.name}’: ${M.THEME.works.join(', ')}. Mỗi tác phẩm đều nói về sự cân bằng, nhưng không tác phẩm nào xuất phát từ tác phẩm trước; bạn có thể xáo trộn chúng. Hàng đỏ là một sự tìm tòi: ‘${M.INQ.q}’ Mỗi tác phẩm trả lời nó bằng cách đứng trên phần đế ít hơn, từ ${pc(M.INQ.contact[0])} đế của nó xuống ${pc(M.INQ.contact[M.INQ.contact.length - 1])}, và mỗi tác phẩm nghiêng hơn tác phẩm trước. Thứ tự quan trọng, vì mỗi tác phẩm là điều học sinh học được từ tác phẩm trước.</p>
      <ul>
        <li>Chủ đề: ‘My investigation is about nature.’ Sự tìm tòi: ‘How can a form built from leaves keep its shape as they dry?’</li>
        <li>Chủ đề: ‘Identity.’ Sự tìm tòi: ‘What if a portrait were made only of objects a person carries every day?’</li>
      </ul>
      <p>Đề bài đầu tiên của hàng A, nguyên văn (tối đa ${M.SI.prompt} ký tự, tính cả khoảng trắng):</p>
      ${q(M.PROMPT1, "Sustained Investigation, đề bài viết 1")}`,
    cam: { target: [ST.theme, 1.6, 0], az: -6, el: 30, dist: 56 }, lit: 'inquiryrow', look: {}, scene: 'theme',
    fig: "Một chủ đề, và một sự tìm tòi",
  },
  {
    kicker: '4.4', title: "Tạo và xếp hạng câu hỏi", sub: "nếu như, như thế nào, vì sao: và câu nào có nhiều điều để khám phá nhất",
    body: `
      <p class="lede">A good inquiry is usually chosen, not found: write many questions, sort them, and keep the one with the most room to grow.</p>
      <p>The CED lists ways to identify an inquiry. Among them:</p>
      <ul>
        <li>‘Open-ended queries that begin with what if, how, why’</li>
        <li>‘Organizing questions by grouping similar ones together’</li>
        <li>‘Evaluating and ranking questions according to their potential for discovery’</li>
        <li>‘Exchanging constructive feedback about clarity and the potential for each other’s questions to inspire in-depth investigation over time’</li>
      </ul>
      <p>In the figure, a hypothetical student writes ${Q.length} questions about shelter. They are grouped by how they open (${M.STEMS.map(s => `‘${s}’`).join(', ')}), then three classmates rate each one’s potential, 1 to 5, and the totals rank them:</p>
      ${rankTable}
      <p>‘${T.q}’ ranks first with ${T.pot} of ${3 * 5}: it can be answered many ways, in many materials, and each answer suggests the next. ‘${Q[3].q}’ ranks last: it has one answer, a technique, and when it is solved the investigation is over.</p>`,
    cam: { target: [ST.rank, 2.2, 0], az: -4, el: 14, dist: 46 }, lit: 'chosen', look: {}, scene: 'rank',
    fig: "Các câu hỏi, được xếp nhóm và xếp hạng",
  },
  {
    kicker: '4.5', title: "Sự tìm tòi dẫn dắt cuộc khảo sát như thế nào", sub: "câu hỏi, thực hành, thử nghiệm, chỉnh sửa, học hỏi",
    body: `
      <p class="lede">An inquiry earns its place by steering the work: deciding what you try next, what you change, and what you ask after.</p>
      ${q("A sustained investigation through art and design is an inquiry-based, in-depth study of materials, processes, and ideas done over time. … A question is words used to find information. Questions can be as simple as asking who, what, when, where, why, how, what if, and why not.", 'CED')}
      ${q("Sustained investigation is guided by questions or inquiry. It involves research: discovering or verifying information.", 'CED')}
      <p>In the figure, the inquiry (red) travels round the stations: ${M.STATIONS.join(', ')}. Each time round the center work gains a course, and each station leaves a record (blue). The CED names what to record: ‘questions, lines of inquiry, investigative processes (e.g., practice, experimentation, revision), and outcomes (e.g., learning about materials, processes, and ideas and asking more questions).’</p>
      <p>Row A’s top score turns on exactly this: ‘The inquiry guides the development of the sustained investigation.’ The rubric defines <b>guides</b>: ‘${M.TERMS.guides}.’ Visible change is the test: a reader should see each work answer something.</p>
      <p>Research counts too, and it need not be about art. Research can be indirect (‘examining how a designer’s work shows evidence of inquiry’) or direct, ‘for example, talking with a physicist about questions they asked and how they investigated those questions.’</p>`,
    cam: { target: [ST.cycle, 1.4, 0], az: -8, el: 30, dist: 46 }, lit: 'token', look: {}, scene: 'cycle',
    fig: "Sự tìm tòi dẫn đường, hết vòng này đến vòng khác",
  },
  {
    kicker: '4.6', title: "Các câu hỏi được tinh chỉnh", sub: "mỗi tác phẩm trả lời một câu hỏi và đặt ra câu tiếp theo",
    body: `
      <p class="lede">Một sự tìm tòi được hình thành ở lúc đầu, nhưng không cố định: cuộc khảo sát làm nó thay đổi.</p>
      ${q("Questions are continually formulated, documented (visually and with writing), developed, and evaluated throughout a sustained investigation. Investigation and making often inspire more questions. Learning and discovery during the investigation can lead to refinement of questions.", 'CED')}
      <p>Các trang hồ sơ của CED nói cùng điều đó: một sự tìm tòi ‘is typically formulated at the beginning of portfolio development’ và cần được ‘further developed by students throughout the sustained investigation.’</p>
      <p>Sáu tác phẩm của hình mở đầu (giả định), với phần mặt của mỗi khối được mở ra và câu hỏi mà mỗi tác phẩm để lại:</p>
      ${pathTable}
      <p>Đọc xuống cột cuối: câu hỏi đầu tiên nói về một vật (một khối), câu cuối nói về một mối quan hệ (khung và khoảng rỗng). Sự chuyển dịch ấy là khám phá của cuộc khảo sát, và đó là điều đề bài 1 yêu cầu bạn mô tả: bạn đã phát triển và tinh chỉnh sự tìm tòi ra sao. Trong hình, câu hỏi phía trên các tác phẩm đổi theo từng tác phẩm khi nó nhô lên.</p>`,
    cam: { target: [ST.path + 1.0, 1.6, 0], az: 48, el: 14, dist: 54 }, lit: 'works', look: {}, scene: 'path',
    fig: "Câu hỏi được tinh chỉnh, qua từng tác phẩm",
  },
  {
    kicker: '4.7', title: "Bối cảnh", sub: "khi nào, ở đâu, như thế nào, vì sao và bởi ai",
    body: `
      <p class="lede">Một tác phẩm điêu khắc không bao giờ được nhìn một mình. Nó đứng ở đâu, lớn cỡ nào, ai làm ra nó cho ai, tất cả đều đổi ý nghĩa của nó.</p>
      ${q("Bối cảnh là thông tin về khi nào, ở đâu, như thế nào, vì sao và bởi ai mà một tác phẩm được làm ra và được xem. Bối cảnh ảnh hưởng đến cách tác phẩm được diễn giải bởi người làm và bởi người xem.", 'CED')}
      <p>Trong hình (giả định), cùng một vòm cuốn (đỏ) được xem hai lần. Trên một bệ trong phòng trưng bày, nhỏ bé, nó được đọc là ‘${M.CTX[0].reads[0]}’ hoặc ‘${M.CTX[0].reads[1]}’. Ngoài trời, với kích thước gấp ${M.CTX[1].scale} lần, ${M.CTX[1].where.replace(/^outdoors in a park, /, '')}, nó trở thành ‘${M.CTX[1].reads[0]}’: người xem đi xuyên qua nó. Hình khối không hề đổi; bối cảnh (xanh) mới đổi.</p>
      <ul>
        <li><b>Khi nào</b> và <b>ở đâu</b>: năm làm, nơi làm và nơi trưng bày.</li>
        <li><b>Như thế nào</b>: vật liệu và quy trình, cùng kích cỡ và khung cảnh mà chúng tạo ra.</li>
        <li><b>Vì sao</b> và <b>bởi ai</b>: mục đích của người làm, và tác phẩm được làm cho ai.</li>
      </ul>
      <p>Với tác phẩm 3-D, bối cảnh bao gồm cả không gian xung quanh: một cái bệ đặt tác phẩm tách riêng để ngắm; sàn nhà hay mặt đất đặt nó giữa những người xem.</p>`,
    cam: { target: [ST.context, 2.4, 0], az: -14, el: 14, dist: 50 }, lit: 'work', look: {}, scene: 'context',
    fig: "Một tác phẩm, hai bối cảnh",
  },
  {
    kicker: '4.8', title: "Người xem và cách diễn giải", sub: "điều mọi người mang đến một tác phẩm, và cách tìm hiểu nó",
    body: `
      <p class="lede">Viewers do not read a work the way its maker intended. They read it through themselves.</p>
      ${q("The materials, processes, and ideas used to make a work of art or design influence the artist or designer making the work, and these components influence viewer interpretations. People associate what they perceive in a work with their own experiences, affecting their interpretation.", 'CED')}
      <p>In the figure, each viewer (blue) brings a reading. None of them is wrong; each is evidence of what the work does.</p>
      ${q("By investigating how viewers interpret art and design based on materials, processes, and ideas, artists and designers can develop understanding of how people respond to work, including work that they make.", 'CED')}
      <p>So ask. The CED’s example is a sculptor’s: ‘talking with viewers to learn how they interpret a specific material used in a sculpture’. Say a hypothetical student builds a nest of rusted wire and hears ‘abandoned’ from three viewers out of four, though she meant ‘protected’. She can keep the wire and change the form, or keep the form and change the material: either way the next work is guided by what she learned, and the conversation is documentation.</p>
      <p>Remember: the maker is a viewer too. Coming back to your own work after a week is one of the simplest ways to see it as others do.</p>`,
    cam: { target: [ST.context, 1.4, 1.2], az: 18, el: 20, dist: 40 }, lit: 'viewers', look: {}, scene: 'context',
    fig: "Điều người xem mang đến",
  },
  {
    kicker: '4.9', title: "Các truyền thống mỹ thuật và thiết kế", sub: "so sánh, rồi đồng điệu hoặc thách thức",
    body: `
      <p class="lede">Every way of making form has a history. Knowing it lets you choose your place in it.</p>
      ${q("Artists and designers make work in the context of art and design traditions established throughout history by diverse cultures around the world.", 'CED')}
      <p>Artists connect their work with traditions ‘by comparing materials, processes, and ideas they use with those used by artists and designers who work in different contexts, from the artist or designer working next to them to prehistoric cave painters.’</p>
      <p>In the figure, a hypothetical student’s open coils (red) are compared with four generic traditions, one at a time:</p>
      ${tradTable}
      ${q("When artists and designers relate their work to art and design traditions, they can decide whether to align with or challenge those traditions. Documenting influences of art and design traditions on work can demonstrate integrity by acknowledging references and influences.", 'CED')}
      <p>The comparison is not a history report. Its use is decisions: the student keeps the coil’s ring-on-ring building, and rejects the vessel’s closed wall, because her inquiry is about the space inside.</p>`,
    cam: { target: [ST.trad, 1.6, 0.4], az: -6, el: 28, dist: 56 }, lit: 'compare', look: {}, scene: 'trad',
    fig: "Đồng điệu hoặc thách thức",
  },
  {
    kicker: '4.10', title: "Chọn vật liệu, quy trình và ý tưởng", sub: "vốn có và được diễn giải; một lựa chọn dẫn đến lựa chọn tiếp theo",
    body: `
      <p class="lede">Choosing a material is never only a practical choice: what it is, and what it means, come with it.</p>
      ${q("Selection can be spontaneous, open to experimentation and discovery, or strategic, focused on a question, hypothesis, or goal. Artists and designers consider inherent (observable, physical) and interpreted (determined by context, including personal and cultural perspectives of the artist/designer and viewers) attributes.", 'CED')}
      <p>In the figure, a material is picked (red) and its attributes appear: wire is <b>inherently</b> ${M.PICKS[0].inherent}; it is <b>interpreted</b> as ${M.PICKS[0].interpreted}. Then it raises questions about the other two rows (blue), as the CED describes: ‘selecting a material to investigate can lead to questions about processes: how can the material be used? and ideas: what concepts and connotations are associated with the material?’</p>
      <p>Even this small table of ${M.SEL.materials.length} materials, ${M.SEL.processes.length} processes and ${M.SEL.ideas.length} ideas gives ${M.SEL.materials.length} × ${M.SEL.processes.length} × ${M.SEL.ideas.length} = ${M.COMBOS} combinations. An inquiry is what narrows them: wire, bent, about tension; paper, folded, about shelter.</p>
      ${q("Investigating materials, processes, and ideas beyond those traditionally used to make art and design can expand possibilities for thinking and making.", 'CED')}
      <p>Record the choices and the reasons: they are the raw material of the Materials (${M.SI.materials} characters) and Processes (${M.SI.processes} characters) fields for each Sustained Investigation image.</p>`,
    cam: { target: [ST.select, 0.8, 0], az: -4, el: 38, dist: 46 }, lit: 'pick', look: {}, scene: 'select',
    fig: "Một lựa chọn, và những câu hỏi nó đặt ra",
  },
  {
    kicker: '4.11', title: "Đánh giá, phê bình và phản hồi", sub: "thành phần, liên kết và minh chứng trực quan",
    body: `
      <p class="lede">Evaluation is not ‘do I like it’. It is comparing the work with criteria, using what can be seen in it.</p>
      ${q("Works of art and design can be interpreted through the process of evaluation: using evidence to compare work with specific criteria, such as the artist’s or designer’s goals for making the work.", 'CED')}
      <p>The figure runs the CED’s method on a hypothetical work: ${M.EVAL.join(' → ')}.</p>
      <ul>
        <li>Identify the <b>${M.COMP.join(', ')}</b> individually (red), pointing to visual evidence for each.</li>
        <li>Look at their connections: ${M.COMP.length} components make ${M.LINKS} pairs. Are the relationships clear and strong? ‘Do additional viewers interpret the relationships similarly?’</li>
        <li>Consider ‘how connections among the components could be strengthened to show synthesis: integration or coalescence of materials, processes, and ideas.’</li>
      </ul>
      <p>In the critique, ${M.VIEWERS} classmates point to the same weak connection (blue): the ring floats apart from the rest. The revision brings it to rest on the upright, and the connection is strengthened.</p>
      ${q("Evaluative decisions about relationships of materials, processes, and ideas of a work, whether made by the artist/designer or a viewer, should be supported by visual evidence within the work.", 'CED')}
      <p>Evaluation can be informal, as you work, or formal, ‘with feedback from peer reviews, group critique, a teacher, mentor, or client’. The portfolio rubric scores the same relationships: row C asks whether visual relationships among materials, processes and ideas are evident and demonstrate synthesis.</p>`,
    cam: { target: [ST.evaluate, 2.4, 0], az: -10, el: 18, dist: 40 }, lit: 'links', look: {}, scene: 'evaluate',
    fig: "Đánh giá các liên kết",
  },
  {
    kicker: '4.12', title: "Tìm tòi và khảo sát, tóm tắt", sub: "một nghiên cứu chuyên sâu theo thời gian, dựa trên sự tìm tòi",
    body: `
      <p class="lede">An investigation is a chain: experience, question, work, what you learned, the next question.</p>
      <ul>
        <li><b>Experiences</b>: events, surroundings, imagination, communication, research. Reflecting on them sparks questions.</li>
        <li><b>Documentation</b>: images, samples, models, verbal description, sound. It becomes a resource and can be part of the investigation.</li>
        <li><b>Inquiry, not theme</b> (row A): ‘${M.NOT_INQUIRY}’ An inquiry describes discovery and exploration.</li>
        <li><b>Questions</b>: open-ended (what if, how, why), grouped, ranked by potential for discovery, refined as you learn.</li>
        <li><b>Guiding</b> (row A at 3 points): the inquiry leads making and results in visible change.</li>
        <li><b>Context and interpretation</b>: when, where, how, why, by whom; viewers read through their own experiences, so ask them.</li>
        <li><b>Traditions</b>: compare materials, processes and ideas; align or challenge; acknowledge influences.</li>
        <li><b>Selection</b>: inherent and interpreted attributes; one choice raises questions about the others.</li>
        <li><b>Evaluation</b>: components, connections, synthesis, all supported by visual evidence.</li>
      </ul>
      <p>The figure returns to the opener’s six works. Next chapter: how the ${M.SI.images} images and two ${M.SI.prompt}-character prompts of the Sustained Investigation are scored.</p>`,
    cam: { target: [ST.path, 1.4, 0], az: -32, el: 28, dist: 60 }, lit: 'thread', look: {}, scene: 'path',
    fig: "Toàn bộ cuộc khảo sát",
  },
];

// the breakdown for each assembly: what it is, and live facts
const rk = s => M.rankStep(M.U(s, 'rank')), pk = s => M.PICKS[M.turn(s, 'select', M.PICKS.length).k], tr = s => M.TRAD[M.turn(s, 'trad', M.TRAD.length).k];
export const PLATES = {
  floor: { text: "Sáu cái bệ thành một hàng: thứ tự của các tác phẩm là thứ tự của cuộc khảo sát.", facts: () => [['works', `${P.length}`]] },
  works: { text: "Sáu tác phẩm giả định, mỗi tác phẩm là một khối có lỗ mở vuông; lỗ mở sau rộng hơn lỗ mở trước.", facts: s => { const k = M.pathK(M.U(s, 'path')); return [['work', `${k + 1} of ${P.length}`], ['opened', pc(M.removed(P[k].v))], ["câu hỏi của nó", P[k].q]]; } },
  thread: { text: "Sự tìm tòi: quá trình đặt câu hỏi có chủ đích, dẫn dắt sự thăm dò và khám phá theo thời gian. Nó chạy qua mọi tác phẩm.", facts: s => [["đang hỏi", P[M.pathK(M.U(s, 'path'))].q]] },
  table: { text: "Một bàn làm việc: nơi lưu giữ và quay lại với các tư liệu về một trải nghiệm.", facts: () => [['records', `${M.FORMATS.length}`]] },
  experience: { text: 'An experience: an event or occurrence. Here, a stone worn through by water, found on a walk; hypothetical.', facts: () => [['kinds', "môi trường xung quanh, tưởng tượng, giao tiếp, nghiên cứu"]] },
  docs: { text: 'Documentation: recording information. It becomes a resource and can be shared with viewers.', facts: s => { const n = Math.min(Math.floor(M.docAt(M.U(s, 'doc')).n), M.FORMATS.length); return [['recorded', `${n} of ${M.FORMATS.length}`], ['formats', M.FORMATS.join(', ')]]; } },
  plinths: { text: "Hai hàng, mỗi hàng bốn cái bệ: một chủ đề ở phía sau, một sự tìm tòi ở phía trước.", facts: () => [["tác phẩm mỗi hàng", '4']] },
  themerow: { text: `Một chủ đề: ‘${M.THEME.name}’. Bốn tác phẩm về một đề tài, không cần theo thứ tự nào. Chỉ riêng một chủ đề không phải là sự tìm tòi.`, facts: () => [['works', M.THEME.works.join(', ')], ["hàng A", "1 điểm nếu không xác định được sự tìm tòi nào"]] },
  inquiryrow: { text: `Một sự tìm tòi: ‘${M.INQ.q}’ Mỗi tác phẩm trả lời nó bằng cách có ít phần đế chạm đất hơn, và nghiêng hơn.`, facts: () => [["phần đế tiếp xúc", M.INQ.contact.map(pc).join(' → ')]] },
  rankfloor: { text: "Nơi các câu hỏi được phân loại.", facts: () => [['questions', `${Q.length}`]] },
  cards: { text: 'Six questions from a hypothetical student, about shelter, each beginning with what if, how or why.', facts: s => [['now', rk(s)]] },
  chosen: { text: "Câu hỏi được xếp hạng cao nhất về tiềm năng khám phá: nó dẫn dắt cuộc khảo sát.", facts: () => [['question', T.q], ['ratings', `${T.r.join(' + ')} = ${T.pot}`]] },
  ranks: { text: "Mỗi cột là điểm đánh giá của ba bạn cùng lớp cộng lại: tiềm năng khám phá của câu hỏi.", facts: () => M.ORDER.map((i, r) => [`${r + 1}`, `${Q[i].pot}: ${Q[i].short}`]) },
  ring: { text: 'The stations of an investigation: questions, practice, experimentation, revision, and outcomes that raise more questions.', facts: s => { const c = M.cycleAt(s); return [['station', M.STATIONS[c.k]], ["vòng", `${c.lap + 1} of ${M.LAPS}`]]; } },
  growing: { text: "Tác phẩm, đổi khác sau mỗi vòng: sự thay đổi nhìn thấy được là cách thang chấm nhận ra một sự tìm tòi đang dẫn dắt.", facts: s => { const c = M.cycleAt(s); return [['courses', `${Math.min(c.lap + (c.x >= 3.6 ? 1 : 0), M.LAPS)}`]]; } },
  token: { text: "Sự tìm tòi, dẫn dắt cuộc khảo sát từ trạm này sang trạm khác.", facts: s => [['at', M.STATIONS[M.cycleAt(s).k]]] },
  record: { text: "Một bản ghi để lại ở mỗi trạm: ghi chép trở thành nguồn tư liệu cho nghệ sĩ.", facts: () => [["mỗi vòng", `${M.STATIONS.length}`]] },
  context: { text: "Bối cảnh: khi nào, ở đâu, như thế nào, vì sao và bởi ai mà một tác phẩm được làm ra và được xem.", facts: s => [['now', M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1].where]] },
  work: { text: "Một vòm cuốn giả định, không đổi: chỉ có khung cảnh và kích cỡ khác nhau.", facts: s => { const c = M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1]; return [['scale', `×${c.scale}`], ['viewed', c.where]]; } },
  viewers: { text: 'Viewers associate what they perceive with their own experiences. Their readings are evidence of what the work does.', facts: s => { const c = M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1]; return [['readings', c.reads.map(r => `‘${r}’`).join(', ')]]; } },
  traditions: { text: "Bốn truyền thống chung của việc tạo hình khối, mỗi truyền thống được nhiều nền văn hóa và thời đại thực hành.", facts: () => M.TRAD.map(d => [d.name, d.how]) },
  mine: { text: "Tác phẩm của một học sinh giả định: những cuộn hở được giữ cách nhau trên ba thanh, nên không gian bên trong là một phần của hình khối.", facts: () => [['built', "từng vòng một, không lấy bớt gì"]] },
  compare: { text: 'A comparison of materials, processes and ideas, which lets the student decide to align with or challenge a tradition.', facts: s => { const d = tr(s); return [['with', d.name], ['decision', d.rel], ['why', d.why]]; } },
  studiotable: { text: "Một bàn xưởng được bày thành ba hàng: vật liệu, quy trình và ý tưởng.", facts: () => [['combinations', `${M.COMBOS}`]] },
  samples: { text: "Các mẫu vật liệu. Mỗi mẫu có thuộc tính vốn có (quan sát được, vật lý) và thuộc tính được diễn giải (do bối cảnh quyết định).", facts: () => [['materials', M.SEL.materials.join(', ')]] },
  processes: { text: "Quy trình: các hành động và quyết định dùng để làm ra tác phẩm.", facts: () => [['processes', M.SEL.processes.join(', ')]] },
  ideas: { text: "Ý tưởng: các khái niệm dùng để làm ra tác phẩm, thể hiện bằng hình ảnh hoặc bằng lời viết.", facts: () => [['ideas', M.SEL.ideas.join(', ')]] },
  pick: { text: 'A selection. Choosing one component leads to questions about the others.', facts: s => { const p = pk(s); return [['material', M.SEL.materials[p.m]], ['inherent', p.inherent], ['interpreted', p.interpreted]]; } },
  asks: { text: "Những câu hỏi mà một vật liệu đặt ra: nó dùng được như thế nào (một quy trình)? nó gợi ý nghĩa gì (một ý tưởng)?", facts: s => { const p = pk(s); return [['process', M.SEL.processes[p.p]], ['idea', M.SEL.ideas[p.i]]]; } },
  critique: { text: `A group critique: ${M.VIEWERS} classmates give feedback, one formal kind of evaluation.`, facts: s => [['step', M.evalStep(M.U(s, 'evaluate'))]] },
  piece: { text: "Một tác phẩm giả định: một tấm bản, một cột đứng và một chiếc vòng lúc đầu lơ lửng tách rời chúng.", facts: s => [['ring', M.evalAt(M.U(s, 'evaluate')).rev > 0.5 ? "tựa lên cột đứng" : "lơ lửng tách rời"]] },
  parts3: { text: 'Components, identified individually with visual evidence for each.', facts: () => [['components', M.COMP.join(', ')]] },
  links: { text: "Các mối quan hệ giữa các thành phần. Làm chắc mối quan hệ yếu đưa tác phẩm tới gần sự tổng hợp.", facts: s => [['pairs', `${M.LINKS}`], ["cái yếu", M.evalAt(M.U(s, 'evaluate')).rev > 0.5 ? 'strengthened' : "ý tưởng và vật liệu"]] },
};
