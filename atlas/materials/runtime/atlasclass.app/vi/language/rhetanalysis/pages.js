// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. The passage is Roosevelt's own words (source in model.js); the
// prompt, theses, paragraphs and the sample essay are written for Atlas and the pages say so. Rubric wording is the
// College Board's scoring rubric for Question 2 (effective Fall 2019) and the CED (effective Fall 2024).
import * as M from './model.js';
import { ST } from './world.js';

const { EXAM, ROWS, SENT, CHOICES, MOVES, BODIES, THESES, CHAIN, BANDS, ESSAY, SCORE, TRAPS } = M;
// a quotation set off like an equation, with its source
const q = (t, who) => `<blockquote style="border-left: 1px solid var(--mid); margin: 0 0 14px; padding-left: 14px; font: 17px/1.45 var(--serif); color: var(--strong)">${t}${who ? `<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span>` : ''}</blockquote>`;
// a student's (Atlas-written) writing, set as a draft
const draft = (t, who = "do Atlas soạn") => `<div style="border: 1px dashed var(--faint); border-radius: 8px; padding: 10px 14px; margin: 0 0 14px; font: 16px/1.5 var(--serif); color: var(--strong)">${t}<br><span style="font: 11px var(--mono); color: var(--muted)">${who}</span></div>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const stable = M.PROMPT_STABLE.replace(/\[[^\]]+\]/g, m => `<i>${m}</i>`);
const tasks = `<ul>${M.PROMPT_TASKS.map(t => `<li>${t}</li>`).join('')}</ul>`;
const passage = `<ol class="passage">${SENT.map((s, i) => `<li${i && s.p !== SENT[i - 1].p ? ' class="pp"' : ''}>${s.text}</li>`).join('')}</ol>`;
const prompt = `${q(`${M.BACKGROUND} ${M.TASK}`, "một đề Câu hỏi 2 do Atlas soạn")}<p>Trong bài làm, bạn cần làm những việc sau (In your response you should do the following):</p>${tasks}`;
const range = m => `${m.a}–${m.b}`;
const pts = n => `${n} ${n === 1 ? 'point' : 'points'}`;
const B = k => BANDS[k];
const pace = M.PACE.reduce((a, p) => a + p[1], 0);

export const PAGES = [
  {
    kicker: "Chương 6", title: "Bài luận phân tích tu từ", sub: "Câu hỏi 2: người viết làm gì, và vì sao",
    body: `
      <p class="lede">Question 2 hands you a passage of nonfiction, ${EXAM.words[0]} to ${EXAM.words[1]} words long, and asks what choices its writer made and why those choices work on the people the writer was addressing.</p>
      <p>The figure lays a whole passage on the table: the opening of Franklin D. Roosevelt’s first inaugural address, ${M.WORDS} words in ${SENT.length} sentences, one grey bar for each stretch of a line. A reader’s highlighter lights one choice at a time in red. Then two blue threads run from it, one to the writer’s purpose and one to the audience.</p>
      <p>A <b>rhetorical analysis</b> is an essay about those threads. Highlighting is only where it starts. The points come from explaining how each choice serves the writer’s purpose with that audience.</p>
      ${tbl(['row', 'scores', 'points'], ROWS.map(r => [r.key, r.name.toLowerCase(), `0–${r.max}`]))}
      <p>The essay is worth ${EXAM.points} points. The three essays of Section II share ${EXAM.section}, including a ${EXAM.reading}-minute reading period, and make up ${EXAM.weight}% of the exam score. About ${EXAM.minutes} minutes per essay is the recommended pace.</p>
      <p>This chapter follows the essay in the order you write it: the prompt, the situation, the choices, a thesis, a plan, evidence and commentary, each rubric row, and a full sample essay on the Roosevelt passage, scored row by row. It puts to work the skills of Chapters 1 to 4: the rhetorical situation, introductions and conclusions, claims and theses, the line of reasoning and commentary, and style.</p>`,
    cam: { target: [ST.strip + 3.2, 0.6, 0.4], az: -12, el: 44, dist: 64 }, lit: 'choice', look: {}, scene: 'strip',
    fig: "Một lựa chọn, và nó dùng để làm gì",
  },
  {
    kicker: "Q2 · đề bài", title: "Đề bài", sub: "lời văn cố định, và dòng đứng trước",
    body: `
      <p class="lede">Mọi đề Câu hỏi 2 đều dùng cùng những từ ngữ. Chỉ các phần trong ngoặc vuông thay đổi theo từng năm.</p>
      ${q(`<i>[Bối cảnh về tình huống tu từ].</i> ${stable}`, "lời văn đề bài cố định, CED của AP English Language")}
      <p>Bên dưới là năm nhiệm vụ, năm nào cũng giống nhau:</p>
      ${tasks}
      <p>Dòng đứng trước “Read the passage carefully” là <b>phần bối cảnh</b>: một hai câu nói ai viết đoạn trích, khi nào, cho ai, và nhân dịp nào. Hãy coi nó là dẫn chứng. Nó cho bạn tình huống tu từ trước khi bạn đọc một chữ của đoạn trích, và bạn được kỳ vọng sẽ dùng nó. Đây là một đề cho đoạn trích của chương này:</p>
      ${q(`${M.BACKGROUND} ${M.TASK}`, "một đề Câu hỏi 2 do Atlas soạn")}
      ${tbl(["từ phần bối cảnh", ''], M.FACTS.map(f => [f.name, f.val]))}
      <p>Hãy đọc kỹ cả phần cuối của câu nhiệm vụ. “To convey his message about the crisis” cho bạn biết mọi lựa chọn phải được gắn với điều gì. Một số đề nêu thẳng thông điệp, như mẫu của CED: “to convey her message that perseverance can make a difference.” Một luận đề chỉ lặp lại cụm đó là nhắc lại đề bài. Luận đề của bạn phải nói người viết đạt tới đó bằng cách nào.</p>
      <p>Một cách dùng ${pace} phút:</p>
      ${tbl(['step', 'minutes'], M.PACE.map(p => [p[0], p[1]]))}
      <p>Hình làm dòng bối cảnh sáng lên màu đỏ. Bốn dữ kiện của nó nhấc khỏi tấm thẻ từng cái một và đáp xuống bảng tình huống tu từ.</p>
`,
    cam: { target: [ST.prompt + 1.2, 0.4, 0.2], az: -6, el: 50, dist: 46 }, lit: 'background', look: {}, scene: 'prompt',
    fig: "Dòng bối cảnh, đọc như dẫn chứng",
  },
  {
    kicker: "Q2 · tình huống tu từ", title: "Đọc để tìm tình huống", sub: "exigence, thính giả, mục đích, bối cảnh",
    body: `
      <p class="lede">Trước khi tìm các lựa chọn, hãy đọc đoạn trích một lần để tìm tình huống của nó. Một lựa chọn chỉ có thể được giải thích dựa trên tình huống đó.</p>
      <p><b>Tình huống tu từ</b> (rhetorical situation) của một văn bản là exigence, mục đích, thính giả, người viết, bối cảnh và thông điệp của nó, xét cùng nhau.</p>
      <ul>
        <li><b>Exigence</b> (tình huống thôi thúc) là điều thúc người viết viết, và viết ngay lúc này.</li>
        <li><b>Mục đích</b> (purpose) là điều người viết hy vọng đạt được. Một văn bản có thể có nhiều hơn một mục đích.</li>
        <li><b>Thính giả</b> (audience) có những niềm tin, giá trị, nhu cầu và hoàn cảnh vừa chung vừa riêng.</li>
        <li><b>Bối cảnh</b> (context) là thời gian, địa điểm và dịp.</li>
      </ul>
      ${tbl(['', "Roosevelt, 1933"], [['writer', M.SITUATION.writer], ['audience', M.SITUATION.audience], ['exigence', M.SITUATION.exigence], ['purpose', M.SITUATION.purpose], ['context', M.SITUATION.context]])}
      <p>Hãy tìm mục đích ngay trong đoạn trích, không chỉ trong đề bài. Roosevelt nêu mục đích của mình hai lần. Ông “convinced that you will again give that support to leadership” (câu 7), và ông kết: “This Nation asks for action, and action now” (câu ${SENT.length}). Mọi thứ ở giữa có thể được đọc như sự chuẩn bị cho lời đề nghị đó.</p>
      <p>Rồi hãy hỏi thính giả này tin gì, sợ gì và cần gì. Người viết chọn với hình dung đó trong đầu. Thính giả của Roosevelt đã mất tiền tiết kiệm và việc làm, không tin các ngân hàng, và đã nghe các nhà lãnh đạo hứa hồi phục trước đây. Họ cần sự trung thực trước khi chấp nhận hy vọng. Một câu duy nhất về thính giả đó sẽ giải thích gần như mọi lựa chọn trong đoạn trích.</p>
      <p>Trong hình, exigence trồi lên màu đỏ từ nền của bối cảnh. Người viết đáp lại bằng một thông điệp, và khi nó tới thính giả, mục đích hiện lên phía trên họ màu xanh dương.</p>
`,
    cam: { target: [ST.situation, 1.2, 0.2], az: -10, el: 26, dist: 44 }, lit: 'exigence', look: {}, scene: 'situation',
    fig: "Ai, nói với ai, vì sao lúc này",
  },
  {
    kicker: "Q2 · các lựa chọn", title: "Lựa chọn, không phải thủ pháp", sub: "gọi tên điều người viết làm, và vì sao",
    body: `
      <p class="lede">Một <b>lựa chọn tu từ</b> (rhetorical choice) là bất kỳ quyết định nào người viết đưa ra để tiếp cận thính giả: đưa gì vào, theo thứ tự nào, bằng từ ngữ nào, và bằng kiểu câu nào. Bài luận của bạn nói người viết làm gì, và vì sao.</p>
      <ul>
        <li><b>Dẫn chứng và ví dụ</b>: sự kiện, giai thoại, một danh mục chi tiết, một ám chỉ tới văn bản thính giả biết.</li>
        <li><b>So sánh</b>: so sánh trực tiếp, ẩn dụ, loại suy và giai thoại, chỉ có tác dụng nếu thính giả cùng chia sẻ và hiểu chúng.</li>
        <li><b>Diction và cú pháp</b>: chọn từ và cấu trúc câu, định hình cách thính giả nhìn người viết.</li>
        <li><b>Phương pháp triển khai</b>: kể chuyện, nguyên nhân và kết quả, so sánh và đối chiếu, định nghĩa, miêu tả.</li>
        <li><b>Sắp xếp</b>: cái gì đứng trước, cái gì được giữ lại, đoạn trích chuyển hướng ở đâu.</li>
      </ul>
      <p>Sai lầm thường gặp là săn thủ pháp: “Roosevelt uses anaphora, metaphor and pathos.” Một cái nhãn tự nó không giải thích gì. Mô tả của thang chấm về một bài luận 1 điểm là bài chỉ nhắc tới “rhetorical choices with little or no explanation.” Hãy gọi tên thủ pháp nếu bạn biết tên, nhưng hãy xây câu của bạn trên một động từ nói người viết làm gì.</p>
      ${tbl(['sentence', 'Roosevelt…', "một cái nhãn, nếu bạn muốn", "vì sao nó có tác dụng"], CHOICES.map(c => [c.n, c.name, c.device, c.why]))}
      <p>Các động từ mô tả lựa chọn: nhượng bộ, liệt kê, đối chiếu, định nghĩa lại, đổ lỗi, ám chỉ, trì hoãn, lặp lại, ca ngợi, chế giễu, cảnh báo, mời gọi. Mỗi động từ dẫn thẳng tới một “vì sao”.</p>
      <p>Hình chạy lần lượt năm lựa chọn. Mỗi lần làm sáng nâng lên một thẻ đỏ gọi tên điều Roosevelt làm, và các sợi chỉ xanh nối nó với mục đích và thính giả của ông.</p>
`,
    cam: { target: [ST.strip + 1.6, 0.4, -0.6], az: -6, el: 52, dist: 50 }, lit: 'choice', look: {}, scene: 'strip',
    fig: "Năm lựa chọn, từng cái một",
  },
  {
    kicker: "Q2 · hàng A của thang chấm", title: "Một luận đề phân tích các lựa chọn", sub: "Hàng A: một điểm, và điều gì đạt được nó",
    body: `
      <p class="lede">Hàng A được một điểm, cho một bài làm “responds to the prompt with a defensible thesis that analyzes the writer’s rhetorical choices.”</p>
      <p>Quy tắc chấm của thang nói một luận đề không được điểm nếu nó:</p>
      <ul>
        <li>chỉ nhắc lại đề bài;</li>
        <li>không đề cập các lựa chọn tu từ của người viết;</li>
        <li>mô tả hoặc lặp lại đoạn trích thay vì nêu một luận điểm cần được bảo vệ.</li>
      </ul>
      <p>Và thang rất rộng rãi về mọi thứ khác. Luận đề có thể dài hơn một câu, nếu các câu ở gần nhau. Nó có thể xuất hiện ở bất kỳ đâu trong bài. Nó cần có thể bảo vệ được: đoạn trích phải chứa ít nhất một số dẫn chứng có thể ủng hộ nó. Nó không cần báo trước cấu trúc bài luận hay liệt kê các ý, và nó vẫn được điểm dù phần còn lại của bài không ủng hộ nó tốt.</p>
      ${tbl(["luận đề (do Atlas soạn)", "Hàng A"], [...THESES.map(t => [t.text, t.ok ? `1: ${t.why}` : `0: ${t.why}`]), ["Roosevelt uses ethos, pathos, and logos to convey his message.", "0: gọi tên các hạng mục, nhưng không nói Roosevelt làm gì hay vì sao"]])}
      <p>Luận đề đạt điểm làm ba việc: nó gọi tên điều người viết làm (thừa nhận mất mát, rồi chuyển trách nhiệm), gọi tên mục đích các lựa chọn đó phục vụ (lòng tin, rồi sự ủng hộ), và gọi tên thính giả (một quốc gia đang hoảng sợ). Một khuôn thực dụng: <i>By [doing what], [the writer] [achieves what] with [whom].</i></p>
      <p>Trong hình, một luận đề phải đứng trên hai cột, một lựa chọn và một mục đích. Luận đề nhắc lại đề không đứng trên cột nào và rơi xuống. Luận đề tóm tắt chỉ chạm tới mục đích và nghiêng đổ. Luận đề phân tích bắc qua cả hai và đứng vững.</p>
`,
    cam: { target: [ST.thesis, 2.8, 0], az: -6, el: 14, dist: 40 }, lit: 'thesisplank', look: {}, scene: 'thesis',
    fig: "Một luận đề đứng trên một lựa chọn và một mục đích",
  },
  {
    kicker: "Q2 · tổ chức", title: "Tổ chức bài luận", sub: "theo diễn tiến của đoạn trích, hoặc theo lựa chọn",
    body: `
      <p class="lede">Có hai kế hoạch hiệu quả. Hãy chọn một trước khi viết đoạn thân bài đầu tiên.</p>
      <p><b>Theo diễn tiến của đoạn trích.</b> Đi theo đoạn trích theo thứ tự, mỗi giai đoạn một đoạn thân bài, và giải thích vì sao mỗi bước chuẩn bị cho bước sau. Đoạn trích của Roosevelt đi qua năm giai đoạn:</p>
      ${tbl(['sentences', "Roosevelt"], MOVES.map(m => [range(m), m.name]))}
      <p>Kế hoạch này làm mạch lập luận hiện rõ, vì thứ tự bài luận phản chiếu thứ tự của chính đoạn trích. Từ chuyển ý gần như tự viết ra: “Having admitted the losses, Roosevelt next explains who caused them.”</p>
      <p><b>Theo lựa chọn.</b> Mỗi đoạn một lựa chọn và gom các ví dụ của nó từ khắp đoạn trích: ${BODIES.choice.map(b => `${b.name} (câu ${b.s.join(', ')})`).join('; ')}. Thang chấm cho phép điều này; một bài làm có thể lần theo “multiple instances of the same rhetorical choice if each instance further contributes to the argument, purpose, or message.” Rủi ro là một danh sách các thủ pháp không có mạch lập luận giữa chúng. Hãy kết mỗi đoạn bằng cách nối lựa chọn của nó với lựa chọn kế tiếp.</p>
      <p>Dù theo cách nào, mỗi đoạn thân bài nêu một luận điểm về một lựa chọn, ủng hộ nó bằng dẫn chứng, và giải thích nó bằng bình luận. Dùng từ chuyển ý để cho thấy một luận điểm dẫn tới luận điểm sau như thế nào, chứ không chỉ là nó đứng sau: “Having shown…”, “Only then…”, “That trust lets him…”, thay vì “Secondly.”</p>
      <p>Hình nối ba đoạn thân bài với các câu chúng trích dẫn. Khi tổ chức theo diễn tiến, các sợi chỉ chạy theo thứ tự. Khi tổ chức theo lựa chọn, chúng tỏa ra khắp đoạn trích.</p>
`,
    cam: { target: [ST.organize + 0.8, 0.6, 0], az: -4, el: 52, dist: 56 }, lit: 'bodies', look: {}, scene: 'organize',
    fig: "Hai kế hoạch cho ba đoạn",
  },
  {
    kicker: "Q2 · dẫn chứng", title: "Dẫn chứng: trích dẫn ngắn, lồng vào câu", sub: "một luận điểm, và những từ chứng minh nó",
    body: `
      <p class="lede">Ở Câu hỏi 2, dẫn chứng của bạn là chính lời lẽ của đoạn trích. Hãy trích ngắn và lồng mỗi trích dẫn vào câu của chính bạn.</p>
      <ul>
        <li><b>Trích những từ mang lựa chọn</b>: vài từ, một cụm, nhiều nhất là một mệnh đề. Trích dẫn dài chen mất phần bình luận, mà bình luận mới là nơi có điểm.</li>
        <li><b>Lồng</b> trích dẫn vào để nó thành một phần ngữ pháp của câu bạn, như người viết vẫn làm khi đưa tư liệu vào ý tưởng của mình.</li>
        <li><b>Trích đúng nguyên văn.</b> Đánh dấu các từ bạn bỏ bằng dấu ba chấm ( … ) và các từ bạn đổi bằng ngoặc vuông [ ].</li>
        <li><b>Nói rõ vị trí</b> nếu giúp người đọc: “in sentence 10,” “in the second paragraph.”</li>
      </ul>
      ${draft("Roosevelt says this: “We are stricken by no plague of locusts.” This is a metaphor.", "một trích dẫn bị thả rời (do Atlas soạn)")}
      ${draft("By insisting that the nation is “stricken by no plague of locusts,” Roosevelt rules out the idea that the Depression is a natural disaster, one his listeners could only wait out.", "một trích dẫn lồng vào câu (do Atlas soạn)")}
      <p>Câu thứ nhất dừng ở trích dẫn và thêm một cái nhãn. Câu thứ hai chọn ${M.EMBED_WORDS} từ, giữ câu là của mình, và đã đi được nửa đường tới bình luận.</p>
      <p>Dẫn chứng cụ thể là dẫn chứng mà từ ngữ của nó quan trọng. Các bài 3 và 4 điểm của thang chấm “focus on the importance of specific words and details from the passage.” Hãy trích “withered leaves” hoặc “money changers,” không phải cả một đoạn, rồi nói vì sao lại là những từ đó.</p>
      <p>Trong hình, một trích dẫn đỏ ngắn rơi vào chỗ trống trong câu của bạn và các từ khép lại quanh nó. Một trích dẫn dài đáp bên cạnh câu và chặn nó lại.</p>
`,
    cam: { target: [ST.evidence, 0.8, -0.6], az: -8, el: 34, dist: 36 }, lit: 'embed', look: {}, scene: 'evidence',
    fig: "Một trích dẫn trong câu của bạn",
  },
  {
    kicker: "Q2 · bình luận", title: "Bình luận", sub: "lựa chọn, hiệu quả, mục đích, thính giả",
    body: `
      <p class="lede"><b>Bình luận</b> (commentary) là lập luận của bạn: nó giải thích một dẫn chứng ủng hộ luận điểm của bạn như thế nào, và vì sao nó quan trọng với mạch lập luận. Trong phân tích tu từ, lập luận đó chạy qua bốn mắt xích.</p>
      ${tbl(['link', 'ask', "Roosevelt"], CHAIN.map(c => [c.name, c.ask, c.ex]))}
      <p>Ghép lại, các mắt xích tạo thành một câu phân tích (do Atlas soạn):</p>
      ${draft("When Roosevelt insists that the nation is “stricken by no plague of locusts,” he rules out a disaster sent by nature, so that the crisis becomes a human failure that human action can repair: a hope his frightened, angry listeners can act on.")}
      <p>Bình luận yếu dừng ở mắt xích đầu tiên:</p>
      <ul>
        <li>“This shows that things were bad.” Nó lặp lại trích dẫn bằng lời khác.</li>
        <li>“This appeals to pathos.” Nó gắn nhãn hiệu quả mà không nói cảm xúc gì, ở ai, nhằm mục đích gì.</li>
        <li>“This makes the reader want to keep reading.” Nó hợp với bất kỳ văn bản nào từng được viết.</li>
      </ul>
      <p>Những từ mang lập luận: <i>so that, because, which lets him, by …ing, in order to, only after</i>. Nếu một câu của bạn có thể chuyển sang bài luận về một đoạn trích khác, nó vẫn chưa phải bình luận về đoạn trích này.</p>
      <p>Trong hình, một sợi chỉ xanh được kéo từ lựa chọn đến hiệu quả của nó, đến mục đích, và đến các thính giả. Mỗi trạm đặt câu hỏi của mình khi sợi chỉ tới.</p>
`,
    cam: { target: [ST.chain, 1.4, 0], az: -4, el: 22, dist: 46 }, lit: 'cpurpose', look: {}, scene: 'chain',
    fig: "Bốn mắt xích của bình luận",
  },
  {
    kicker: "Q2 · hàng B của thang chấm", title: "Hàng B: dẫn chứng và bình luận", sub: "bốn điểm, một đoạn được cải thiện qua từng mức",
    body: `
      <p class="lede">Hàng B được tối đa ${ROWS[1].max} điểm, nhiều nhất trong thang chấm. Nó chấm cả bài; ở đây một đoạn đại diện cho cả bài, được viết lại qua từng mức (tất cả do Atlas soạn).</p>
      ${tbl(['', 'evidence', 'commentary'], [['0', "nhắc lại luận điểm, lặp lại thông tin đã cho, hoặc không liên quan", ''], ['1', "phần lớn chung chung", "tóm tắt dẫn chứng; không giải thích nó ủng hộ lập luận như thế nào"], ['2', "một số bằng chứng cụ thể, liên quan", "giải thích một phần, nhưng không có mạch lập luận, hoặc mạch đó có lỗi"], ['3', "bằng chứng cụ thể cho mọi luận cứ trong một line of reasoning", "giải thích một phần; giải thích ít nhất một lựa chọn đóng góp cho mục đích như thế nào"], ['4', "bằng chứng cụ thể cho mọi luận cứ trong một line of reasoning", "giải thích nhất quán; giải thích nhiều lựa chọn đóng góp cho mục đích như thế nào"]])}
      ${draft(B(0).text, `${pts(B(0).pts)}: không dẫn chứng, không lựa chọn`)}
      ${draft(B(1).text, `${pts(B(1).pts)}: tóm tắt và một cái nhãn; dẫn chứng chung chung`)}
      ${draft(B(2).text, `${pts(B(2).pts)}: có trích dẫn cụ thể, nhưng “pathos” và “emotional” giải thích rất ít`)}
      ${draft(B(3).text, `${pts(B(3).pts)}: một lựa chọn gắn với mục đích, trong một mạch lập luận`)}
      ${draft(B(4).text, `${pts(B(4).pts)}: lựa chọn được giải thích qua các chi tiết và thứ tự của nó, và nối với luận điểm kế tiếp`)}
      <p>Hai lưu ý từ thang chấm. Bài viết có lỗi ngữ pháp hoặc kỹ thuật làm cản trở việc truyền đạt không thể được điểm thứ tư. Và điểm thứ tư cần nhiều lựa chọn, nhưng có thể là nhiều ví dụ của cùng một lựa chọn, nếu mỗi ví dụ đóng góp cho mục đích.</p>
      <p>Hình xây đoạn văn từng khối: nhắc lại màu xám, tóm tắt, các trích dẫn đỏ, giải thích, một nối xanh tới mục đích, một nối xanh đi tiếp. Cột đỏ đếm điểm.</p>
`,
    cam: { target: [ST.bands - 0.4, 1.4, 0], az: -8, el: 26, dist: 40 }, lit: 'para', look: {}, scene: 'bands',
    fig: "Một đoạn, năm mức",
  },
  {
    kicker: "Q2 · hàng C của thang chấm", title: "Hàng C: sự tinh tế", sub: "sự phức tạp, bối cảnh, và văn phong sống động",
    body: `
      <p class="lede">Hàng C là một điểm, cho một bài làm “demonstrates sophistication of thought and/or a complex understanding of the rhetorical situation.”</p>
      <p>Thang chấm nêu ba cách để được điểm này:</p>
      <ol>
        <li>giải thích ý nghĩa hoặc sự liên quan của các lựa chọn tu từ của người viết, xét theo tình huống tu từ;</li>
        <li>giải thích mục đích hoặc chức năng của những phức tạp hay căng thẳng trong đoạn trích;</li>
        <li>dùng một văn phong nhất quán sống động và thuyết phục.</li>
      </ol>
      <p>Điểm này không dành cho bài luận chỉ phác ra. Những mở bài rộng lớn (“Since the beginning of time…”) không được tính. Những gợi ý tới quan điểm khác (“While some may argue…”) cũng không, hay các lựa chọn được xét từng cái một mà không có mối quan hệ giữa chúng, những phức tạp bị đơn giản hóa, hoặc ngôn ngữ rối rắm không giúp ích cho phân tích. Sự tinh tế phải là một phần của lập luận, không phải một cụm từ hay một lời nhắc tới.</p>
      <p>Đoạn trích của Roosevelt chứa một <b>sự căng thẳng</b> thật sự. Ông phải thừa nhận “${M.TENSION.candor}” mà không nuôi dưỡng nỗi sợ mà ông gọi là kẻ thù thật sự của quốc gia. Ông giải quyết nó bằng một luận điểm, rằng nỗi khốn khó “comes from ${M.TENSION.hinge}”: tin xấu cũng là tin tốt, vì một thất bại của con người có thể được con người sửa chữa. Một bài luận giải thích các lựa chọn phối hợp ra sao để giữ thế cân bằng đó đã làm được hai điều đầu trong danh sách.</p>
      <p>Bối cảnh rộng hơn có ích khi nó giải thích một lựa chọn. Đoạn trích chuẩn bị cho lời đề nghị Roosevelt đưa ra gần cuối bài diễn văn, về “${M.LATER.power}”. Một thính giả đã chấp nhận rằng khủng hoảng là tình trạng khẩn cấp do con người gây ra thì sẵn sàng trao quyền đó.</p>
      <p>Văn phong là con đường khó lập kế hoạch nhất. Những động từ chính xác và câu rõ ràng mang theo phân tích có giá trị hơn từ vựng vay mượn.</p>
      <p>Trong hình, sự thẳng thắn và niềm tin treo trên một xà. Nó lắc, rồi cân bằng ngang trên bản lề, sáng màu đỏ: “${M.TENSION.hinge}.”</p>
`,
    cam: { target: [ST.tension, 2.4, 0], az: -6, el: 14, dist: 36 }, lit: 'fulcrum', look: {}, scene: 'tension',
    fig: "Một sự căng thẳng, được giữ thăng bằng",
  },
  {
    kicker: "Q2 · mở bài và kết bài", title: "Mở bài và kết bài", sub: "đóng khung phân tích, rồi mở rộng nó",
    body: `
      <p class="lede">Phần mở bài đặt đoạn trích vào tình huống của nó và nêu luận đề. Phần kết bài nói vì sao các lựa chọn có ý nghĩa.</p>
      <p>Một <b>mở bài</b> (introduction) giới thiệu chủ đề và người viết với thính giả, có thể nêu luận đề, và có thể định hướng người đọc bằng bối cảnh. Ở Câu hỏi 2, đó là hai hoặc ba câu, không phải một đoạn lịch sử:</p>
      <ol>
        <li>tình huống, từ phần bối cảnh và đoạn trích: ai, khi nào, nói với ai, dưới áp lực nào;</li>
        <li>điều làm nhiệm vụ trở nên khó (ở đây: thính giả đã nghe những lời hứa trước đây);</li>
        <li>luận đề.</li>
      </ol>
      <p>Hãy bỏ qua những mở đầu có thể bắt đầu bất kỳ bài luận nào: định nghĩa trong từ điển, “Throughout history…”, “In this essay I will…”.</p>
      <p>Một <b>kết bài</b> (conclusion) đưa lập luận tới một kết thúc thống nhất. Nó có thể giải thích ý nghĩa của lập luận trong một bối cảnh rộng hơn, tạo liên hệ, hoặc giải thích các hệ quả. Một bản tóm tắt các đoạn thân bài không thêm gì mà người đọc chưa vừa đọc. Hãy dùng kết bài để lùi lại: các lựa chọn, cùng nhau, đạt được gì, và vì sao tình huống này đòi hỏi chúng? Đó thường là chỗ một ý của Hàng C được hoàn tất.</p>
      ${draft(ESSAY[0].text, "mở bài của bài luận mẫu (do Atlas soạn)")}
      <p>Mở bài của bài mẫu nêu ngày tháng, trạng thái của thính giả và khó khăn trong hai câu, rồi đến luận đề. Kết bài của nó, ở các trang sau, giải thích sự căng thẳng mà các lựa chọn giải quyết.</p>
      <p>Hình nhấc các đoạn của bài luận mẫu lên từng đoạn một. Mở bài và kết bài đóng khung phần thân, và các sợi chỉ của chúng cũng nối ngược về đoạn trích.</p>
`,
    cam: { target: [ST.essay + 1.4, 0.4, 0], az: -8, el: 48, dist: 58 }, lit: 'frame', look: {}, scene: 'essay',
    fig: "Khung quanh phần thân",
  },
  {
    kicker: "Q2 · đoạn trích", title: "Đoạn trích", sub: "Roosevelt, 1933: một đề bài, và văn bản",
    body: `
      <p class="lede">Here is a full Question 2 task for this chapter. The prompt is written for Atlas; the passage is the opening of Roosevelt’s first inaugural address, ${M.WORDS} words in ${M.PARAS} paragraphs, numbered by sentence.</p>
      ${prompt}
      ${passage}
      <p style="font: 12px var(--mono); color: var(--muted)">Franklin D. Roosevelt, First Inaugural Address, March 4, 1933, from Inaugural Addresses of the Presidents of the United States (Senate Document 101-10), via the Avalon Project, Yale Law School.</p>
      <p>Before you read the sample essay, try it yourself: read the passage twice, mark three choices, and write a thesis.</p>`,
    cam: { target: [ST.strip + 1.8, 0.2, 0], az: 0, el: 62, dist: 66 }, lit: 'choice', look: {}, scene: 'strip',
    fig: "Đoạn trích, từng dòng",
  },
  {
    kicker: "Q2 · một bài luận mẫu", title: "Một bài luận mẫu", sub: "đoạn trích của Roosevelt, được phân tích",
    body: `
      <p class="lede">A full response to the prompt on the previous page, written for Atlas: ${M.ESSAY_WORDS} words, an introduction, three body paragraphs that follow the passage’s movement, and a conclusion.</p>
      ${ESSAY.map(p => `<p style="font: 17px/1.5 var(--serif); color: var(--strong)">${p.text}</p>`).join('')}
      <p style="font: 11px var(--mono); color: var(--muted)">sample essay written for Atlas</p>
      <p>Notice what each body paragraph does first: it states a claim about what Roosevelt does (“begins by promising candor,” “turns to its cause,” “widens the blame into a moral lesson”). The quotations are short and inside the essay’s own sentences. Every paragraph ends by saying what the choice does for his purpose with his audience.</p>
      <p>In the figure each paragraph in turn lifts off the stack, and its threads run back to the sentences it quotes.</p>`,
    cam: { target: [ST.essay + 0.2, 0.4, 0], az: -4, el: 52, dist: 60 }, lit: 'body', look: {}, scene: 'essay',
    fig: "Mỗi trích dẫn có một sợi chỉ",
  },
  {
    kicker: "Q2 · bài mẫu được chấm", title: "Bài mẫu, được chấm", sub: `từng hàng một: ${SCORE.map(r => r.pts).join(' + ')} = ${M.TOTAL}`,
    body: `
      <p class="lede">Bài mẫu được ${M.TOTAL} trên ${EXAM.points} điểm. Đây là lý do, từng hàng một, theo ngôn ngữ của thang chấm.</p>
      ${tbl(['row', 'points', 'why'], SCORE.map(r => [r.row, `${r.pts} of ${ROWS.find(x => x.key === r.row).max}`, r.why]))}
      <p><b>Hàng A.</b> Câu cuối của mở bài gọi tên hai lựa chọn (thừa nhận mất mát, chuyển nguyên nhân của chúng từ thiên nhiên sang các chủ ngân hàng), mục đích của chúng (một cuộc khủng hoảng thính giả “can correct”) và phản ứng nó tìm kiếm (sự ủng hộ cho “action, and action now”). Nó có thể bảo vệ từ đoạn trích và không nhắc lại đề bài.</p>
      <p><b>Hàng B.</b> Mọi luận điểm đều có dẫn chứng cụ thể: danh mục các mất mát gồm ${M.LOSSES} mệnh đề, “plague of locusts,” “money changers.” Bình luận nhất quán: mỗi trích dẫn được theo sau bởi điều nó làm (“rules out” một thảm họa tự nhiên, “separates himself from the optimists”) và vì sao điều đó quan trọng với thính giả này. Các đoạn thân bài tạo thành một mạch lập luận, vì mỗi đoạn mở ra từ đoạn trước (“Having admitted the damage…”, “Roosevelt then widens the blame…”). Nhiều lựa chọn được giải thích, nên điểm thứ tư được cho.</p>
      <p><b>Hàng C.</b> Kết bài giải thích một sự căng thẳng trong đoạn trích, sự trung thực đối lập với sự trấn an, và các lựa chọn giải quyết nó ra sao. Ý này không phải một nét hoa mỹ ở cuối: các đoạn thân bài xây nó, từ sự thẳng thắn đến đổ lỗi đến khôi phục.</p>
      <p>Điều gì sẽ làm giảm điểm? Thay bình luận bằng các nhãn (“This is a metaphor”) và Hàng B tụt xuống 1 hoặc 2. Cắt sự căng thẳng ở kết bài và Hàng C nhiều khả năng mất, dù Hàng A và B vẫn được điểm.</p>
      <p>Hình thả sáu điểm vào các hàng của chúng.</p>
`,
    cam: { target: [ST.score + 0.4, 0.4, 0], az: -6, el: 46, dist: 42 }, lit: 'rowB', look: {}, scene: 'score',
    fig: "Sáu điểm, từng hàng một",
  },
  {
    kicker: "Q2 · các bẫy", title: "Những cái bẫy thường gặp", sub: "và cách sửa cho từng cái",
    body: `
      <p class="lede">Hầu hết điểm thấp ở Câu hỏi 2 đến từ một nhúm thói quen. Thói quen nào trông cũng giống phân tích nhưng không phải.</p>
      ${tbl(['trap', 'fix'], TRAPS.map(t => [t.name, t.fix]))}
      <ul>
        <li><b>Trôi thành tóm tắt</b>: một đoạn kể lại đoạn trích theo thứ tự (“Then he says…”) mà không nói phần được kể lại làm gì. Hãy bắt đầu mỗi đoạn thân bài bằng một động từ chỉ lựa chọn của người viết.</li>
        <li><b>Săn thủ pháp</b>: ba đoạn cho ba thuật ngữ. Người chấm thưởng cho chức năng của một lựa chọn, không phải tên của nó.</li>
        <li><b>Hiệu quả chung chung</b>: “makes the reader think,” “grabs attention,” “creates an emotional appeal.” Hãy gọi tên thính giả và điều lựa chọn khiến họ tin hay làm.</li>
        <li><b>Trích dẫn bị thả rời</b>: một câu của đoạn trích được đặt xuống mà không có gì của bạn xung quanh. Hãy lồng vài từ vào câu.</li>
        <li><b>Bài luận về các phương thức thuyết phục</b>: mỗi đoạn một phương thức ethos, pathos và logos. Các phương thức thuyết phục là hiệu quả của các lựa chọn, không phải dàn ý cho bài luận.</li>
        <li>Ngoài ra: tranh luận xem người viết đúng hay sai (Câu hỏi 2 hỏi đoạn trích vận hành thế nào, không hỏi bạn có đồng ý không); bỏ qua dòng bối cảnh; và hết giờ trước đoạn cuối. Một bài hoàn chỉnh với ba đoạn thân bài ngắn hơn một bài dở dang có đoạn đầu dài.</li>
      </ul>
      <p>Hình bày mạch lập luận thành những viên đá bước từ đoạn trích đến luận đề. Từng viên một, một viên đá bẫy chuyển đỏ và chìm xuống.</p>
`,
    cam: { target: [ST.traps, 0.6, 0], az: -6, el: 26, dist: 42 }, lit: 'trap', look: {}, scene: 'traps',
    fig: "Những viên đá trông như bậc thang",
  },
];

// live state for plates: the beat each scene is on
const ch = s => CHOICES[M.beat(s, 'strip', CHOICES.length).k];
const band = s => BANDS[M.beat(s, 'bands', BANDS.length).k];
const th = s => THESES[M.beat(s, 'thesis', 3).k];
const ep = s => ESSAY[M.beat(s, 'essay', ESSAY.length).k];
const tr = s => TRAPS[M.beat(s, 'traps', TRAPS.length).k];

export const PLATES = {
  passage: { text: `Phần mở đầu bài diễn văn nhậm chức đầu tiên của Roosevelt: ${M.WORDS} từ trong ${SENT.length} câu và ${M.PARAS} đoạn, bày từng dòng. Mỗi thanh xám là một đoạn của một dòng chữ.`, facts: () => [['delivered', "ngày 4 tháng 3 năm 1933"], ['length', `${M.WORDS} words`], ["Đoạn trích Câu hỏi 2", `${EXAM.words[0]}–${EXAM.words[1]} từ`]] },
  choice: { text: "Lựa chọn đang được làm sáng: điều Roosevelt làm, và những từ làm điều đó.", facts: s => { const c = ch(s); return [['sentence', `${c.n}`], ["Roosevelt", c.name], ["những từ", `“${c.quote}”`], ['why', c.why]]; } },
  purpose: { text: "Mục đích: điều người viết hy vọng đạt được. Mọi lựa chọn trong bài luận của bạn đều gắn với nó.", facts: () => [['Roosevelt’s', M.SITUATION.purpose]] },
  audience: { text: "Thính giả: những người nghe mà người viết hình dung niềm tin, nỗi sợ và nhu cầu của họ.", facts: () => [['Roosevelt’s', M.SITUATION.audience]] },
  promptcard: { text: "Thẻ đề bài. Câu nhiệm vụ và năm gạch đầu dòng năm nào cũng như nhau; các ô trong ngoặc vuông, người viết và thông điệp, thì thay đổi.", facts: () => [['task', "phân tích các lựa chọn tu từ"], ['changes', "bối cảnh, người viết, thông điệp"]] },
  background: { text: "Dòng bối cảnh: ai, khi nào, nói với ai và nhân dịp nào. Đó là tình huống tu từ, được đưa cho bạn trước đoạn trích.", facts: s => { const k = Math.min(M.FACTS.length - 1, Math.floor((M.U(s, 'prompt') - 0.06) / 0.16)); return M.FACTS.map((f, i) => [f.name, i <= k ? f.val : '…']); } },
  situationboard: { text: "Tình huống tu từ, được điền từ phần bối cảnh trước khi bạn đọc đoạn trích.", facts: () => M.FACTS.map(f => [f.name, f.val]) },
  context: { text: "Bối cảnh: thời gian, địa điểm và dịp mà văn bản được viết hoặc được đọc.", facts: () => [["Roosevelt", M.SITUATION.context]] },
  writer: { text: "Người viết: ai đang nói, và từ vị thế nào. Roosevelt nói với tư cách một tổng thống mới, vào ngày nhậm chức.", facts: () => [["Roosevelt", M.SITUATION.writer]] },
  exigence: { text: "Exigence: điều thúc người viết viết, và viết ngay lúc này.", facts: () => [["Roosevelt", M.SITUATION.exigence]] },
  crowd: { text: "Thính giả: những niềm tin, giá trị, nhu cầu và hoàn cảnh vừa chung vừa riêng, mà các lựa chọn của người viết đáp lại.", facts: () => [["Roosevelt", M.SITUATION.audience]] },
  message: { text: "Thông điệp: điều văn bản nói với thính giả của nó.", facts: () => [["Roosevelt", "khủng hoảng là có thật, do con người gây ra, và hành động có thể xóa bỏ nó"]] },
  aim: { text: "Mục đích: điều người viết hy vọng văn bản đạt được. Một văn bản có thể có nhiều hơn một mục đích.", facts: () => [["Roosevelt", M.SITUATION.purpose]] },
  posts: { text: "Điều một luận đề Hàng A dựa vào: ít nhất một lựa chọn tu từ của người viết, và mục đích hoặc hiệu quả nó phục vụ.", facts: () => [["được điểm", "một luận đề có thể bảo vệ, phân tích các lựa chọn tu từ của người viết"]] },
  thesisplank: { text: "Luận đề đang được thử với thang chấm.", facts: s => { const t = th(s); return [['thesis', t.text], ["Hàng A", t.ok ? "1 điểm" : "0 điểm"], ["vì nó", t.why]]; } },
  movements: { text: "Diễn tiến của đoạn trích: năm giai đoạn, theo thứ tự. Một bài luận có thể đi theo chúng, mỗi giai đoạn một đoạn.", facts: () => MOVES.map(m => [`sentences ${range(m)}`, m.name]) },
  bodies: { text: "Ba đoạn thân bài và các câu mà mỗi đoạn trích dẫn.", facts: s => { const w = M.orgW(M.U(s, 'organize')), o = w < 0.5 ? BODIES.movement : BODIES.choice; return [['organized', w < 0.5 ? "theo diễn tiến" : "theo lựa chọn"], ...o.map((b, i) => [`paragraph ${i + 1}`, `${b.name}: câu ${b.s.join(', ')}`])]; } },
  sentence: { text: "Câu của bạn. Lời của bạn nêu luận điểm và bình luận; trích dẫn nằm bên trong chúng.", facts: () => [["lời của bạn", "luận điểm và bình luận"], ["của người viết", "vài từ, trích đúng nguyên văn"]] },
  embed: { text: "Một trích dẫn ngắn lồng trong câu của bạn: chỉ những từ có lựa chọn mà bạn sẽ giải thích.", facts: () => [['quoted', `“${M.EMBED.quote}”`], ['from', `sentence ${M.EMBED.n}`], ['length', `${M.EMBED_WORDS} words`]] },
  blockquote: { text: "Một trích dẫn bị thả rời: một đoạn dài của đoạn trích mà không có gì của bạn xung quanh. Nó chiếm chỗ mà bình luận cần.", facts: () => [['instead', "hãy trích vài từ, và giải thích chúng"]] },
  cchoice: { text: `${CHAIN[0].name}: ${CHAIN[0].ask}`, facts: () => [["Roosevelt", CHAIN[0].ex]] },
  ceffect: { text: `${CHAIN[1].name}: ${CHAIN[1].ask}`, facts: () => [["Roosevelt", CHAIN[1].ex]] },
  cpurpose: { text: `${CHAIN[2].name}: ${CHAIN[2].ask}`, facts: () => [["Roosevelt", CHAIN[2].ex]] },
  caudience: { text: `${CHAIN[3].name}: ${CHAIN[3].ask}`, facts: () => [["Roosevelt", CHAIN[3].ex]] },
  gauge: { text: "Hàng B: dẫn chứng và bình luận, chấm từ 0 đến 4 cho cả bài.", facts: s => [["đoạn này", pts(band(s).pts)]] },
  para: { text: "Đoạn văn ở mức đang hiển thị, được xây từ những gì nó chứa.", facts: s => { const b = band(s); return [['band', pts(b.pts)], ['text', b.text]]; } },
  fulcrum: { text: `Bản lề của đoạn trích: nỗi khốn khó đến từ “${M.TENSION.hinge}.” Một cuộc khủng hoảng do con người gây ra có thể được con người xóa bỏ.`, facts: () => [['sentence', '13'], ['resolves', "sự thẳng thắn đối lập với niềm tin"]] },
  beam: { text: "Sự căng thẳng Roosevelt phải giữ: trung thực về khủng hoảng, mà không nuôi dưỡng nỗi sợ.", facts: () => [["Hàng C", "giải thích mục đích hoặc chức năng của những phức tạp hay căng thẳng trong đoạn trích"]] },
  candor: { text: `Sự thẳng thắn: “Only a foolish optimist can deny ${M.TENSION.candor}.”`, facts: () => [['sentence', '12'], ['also', "danh mục các mất mát, câu 10"]] },
  confidence: { text: `Niềm tin: “${M.TENSION.hope}.”`, facts: () => [['sentence', '5'], ['also', "“This great Nation will endure,” câu 4"]] },
  essaystrip: { text: "Đoạn trích, thu nhỏ: mỗi sợi chỉ từ bài luận kết thúc ở một câu mà nó trích dẫn.", facts: s => [["đang được trích dẫn", `sentences ${ep(s).s.join(', ')}`]] },
  frame: { text: "Mở bài và kết bài: tình huống và luận đề ở một đầu, ý nghĩa ở đầu kia.", facts: () => [['introduction', "tình huống, khó khăn, luận đề"], ['conclusion', "sự căng thẳng mà các lựa chọn giải quyết"]] },
  body: { text: "Các đoạn thân bài: mỗi đoạn một luận điểm về một giai đoạn của đoạn trích, cùng dẫn chứng và bình luận của nó.", facts: s => { const p = ep(s); return [['paragraph', p.key], ["trích các câu", p.s.join(', ')]]; } },
  rowA: { text: "Hàng A, luận đề: 0 hoặc 1.", facts: () => [["bài mẫu", `${SCORE[0].pts}: ${SCORE[0].why}`]] },
  rowB: { text: "Hàng B, dẫn chứng và bình luận: 0 đến 4.", facts: () => [["bài mẫu", `${SCORE[1].pts}: ${SCORE[1].why}`]] },
  rowC: { text: "Hàng C, sự tinh tế: 0 hoặc 1.", facts: () => [["bài mẫu", `${SCORE[2].pts}: ${SCORE[2].why}`]] },
  path: { text: "Mạch lập luận: các luận điểm dẫn từng bước từ đoạn trích đến luận đề.", facts: () => [["mỗi bước", "một luận điểm, dẫn chứng và bình luận của nó"]] },
  trap: { text: "Một cái bẫy: một bước trông như phân tích nhưng không phải.", facts: s => { const t = tr(s); return [['trap', t.name], ['fix', t.fix]]; } },
};
