// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The project comes from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ex = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;

export const PAGES = [
  {
    kicker: "Chương 8", title: "Nghiên cứu và trình bày", sub: "câu hỏi, ghi chú, nguồn tài liệu và nói trước đám đông",
    body: `
      <p class="lede">Nghiên cứu nghĩa là tìm ra câu trả lời cho một câu hỏi có thật, rồi chia sẻ những gì bạn đã học được.</p>
      ${ex(M.QUESTION)}
      <p>Hình là vòng tuần hoàn nghiên cứu. Thẻ đỏ là dự án, đi quanh vòng: hỏi, tìm, ghi chú, chia sẻ. Thường thì câu trả lời làm nảy sinh một câu hỏi mới, và vòng tuần hoàn lại bắt đầu.</p>`,
    cam: cam('cycle', 9, { az: -6, el: 6 }), lit: 'cyProject', look: {}, scene: 'cycle',
    fig: "Vòng tuần hoàn nghiên cứu",
  },
  {
    kicker: "8.1 · Lớp 3–5", title: "Một dự án nghiên cứu ngắn", sub: "từ một câu hỏi đến một câu trả lời",
    body: `
      <p class="lede">Một dự án nghiên cứu ngắn bắt đầu bằng một câu hỏi mà bạn thật sự muốn có câu trả lời, và kết thúc khi bạn có thể trả lời nó.</p>
      ${rows(['step', "bạn làm gì"], M.CYCLE)}
      <p>Một câu hỏi nghiên cứu tốt không quá rộng (“What are birds?”) và không quá hẹp (“What color is a hummingbird?”). Cần nhiều sự kiện mới trả lời được.</p>
      <p>Hãy dùng nhiều nguồn, để bạn có thể kiểm tra xem chúng có khớp nhau không.</p>`,
    cam: cam('cycle', 9, { az: 6, el: 4 }), lit: 'cyStations', look: {}, scene: 'cycle',
    fig: "Hỏi, tìm, ghi chú, chia sẻ",
  },
  {
    kicker: "8.2 · Lớp 3–5", title: "Ghi chú", sub: "thu thập sự kiện và sắp xếp chúng",
    body: `
      <p class="lede">Ghi chú thì ngắn: chỉ gồm những sự kiện bạn cần, trong vài từ. Hãy sắp xếp chúng thành nhóm khi làm.</p>
      ${rows(['note', 'group'], M.NOTES)}
      <p>Hãy ghi lại mỗi sự kiện đến từ đâu. Ở cuối bài, hãy liệt kê các <b>nguồn</b> của bạn:</p>
      <ul class="rules">${M.SOURCES.map(([, s]) => `<li>${s}</li>`).join('')}</ul>
      <p>Hãy kiểm tra xem một nguồn có đáng tin không. Ai đã tạo ra nó? Họ có hiểu biết về chủ đề không? Nó có còn mới không?</p>`,
    cam: cam('notes', 11.5, { az: -6, el: 4, dx: -1 }), lit: 'ntCards', look: {}, scene: 'notes',
    fig: "Ghi chú từ các nguồn, đã được sắp xếp",
  },
  {
    kicker: "8.3 · Lớp 4–5", title: "Diễn đạt lại hay trích dẫn", sub: "dùng ý tưởng của một nguồn một cách trung thực",
    body: `
      <p class="lede">Khi dùng điều một nguồn nói, bạn hoặc viết lại bằng lời của mình, hoặc trích dẫn chính xác. Dù cách nào, hãy nêu tên nguồn.</p>
      ${ex(M.SOURCE3.join(' '))}
      <p>Một <b>câu diễn đạt lại</b> (paraphrase) giữ nguyên sự kiện nhưng đổi từ ngữ: <i>${M.PARA3.join(' ')}</i></p>
      <p>Một <b>câu trích dẫn</b> (quotation) dùng đúng từng từ, đặt trong dấu ngoặc kép:</p>
      ${ex(M.QUOTE3)}
      <p>Chép lời của người khác rồi nói đó là của mình là <b>đạo văn</b> (plagiarism). Đó là một kiểu gian lận.</p>`,
    cam: cam('para', 15, { az: 6, el: 4, dy: 0.2 }), lit: 'paNew', look: {}, scene: 'para',
    fig: "Cùng một sự kiện, bằng từ ngữ mới",
  },
  {
    kicker: "8.4 · Lớp 3–5", title: "Thảo luận", sub: "nói và nghe trong một nhóm",
    body: `
      <p class="lede">Trong một cuộc thảo luận tốt, ai cũng có lượt của mình, và mỗi người phát triển ý của những người khác.</p>
      <ul class="rules">${M.RULES4.map(r => `<li>${r}</li>`).join('')}</ul>
      <p>Những câu mở đầu sẽ giúp bạn:</p>
      <ul class="rules">${M.STEMS.map(s => `<li><i>${s}</i></li>`).join('')}</ul>
      <p>Ở cuối buổi, hãy tóm tắt điều nhóm đã quyết định và điều nhóm vẫn còn thắc mắc.</p>`,
    cam: cam('circle', 8, { az: 6, el: 18, dy: 0.2 }), lit: 'dsToken', look: {}, scene: 'circle',
    fig: "Lần lượt từng người",
  },
  {
    kicker: "8.5 · Lớp 3–5", title: "Thuyết trình", sub: "nói trước một nhóm, với hình ảnh minh họa",
    body: `
      <p class="lede">Một bài thuyết trình chia sẻ những gì bạn đã học. Hãy kể theo thứ tự, với sự kiện và chi tiết, và giúp khán giả hình dung được.</p>
      ${rows(["việc cần làm", 'how'], M.TIPS)}
      <p>Một <b>phần hình ảnh minh họa</b> (visual display), như áp phích, sơ đồ hoặc video ngắn, nên làm các ý chính rõ hơn, chứ không chỉ để trang trí. Trong hình, mỗi bảng sáng lên khi người nói đến phần đó.</p>
      <p>Hãy luyện nói to trước. Hãy bấm giờ cho mình.</p>`,
    cam: cam('present', 11.5, { az: 10, el: 8, dx: 0.6, dy: 0.4 }), lit: 'prSpeaker', look: {}, scene: 'present',
    fig: "Một người nói, một áp phích, khán giả",
  },
  {
    kicker: "8.6 · Lớp 3–5", title: "Nghe", sub: "nghe các lí do và bằng chứng của người nói",
    body: `
      <p class="lede">Người nghe giỏi không chỉ nghe. Họ phân loại điều người nói nói thành <b>lí do</b> và <b>bằng chứng</b> cho các lí do đó.</p>
      ${rows(['heard', "chính là"], M.TALK.map(([k, t]) => [t, k]))}
      <p>Sau đó hãy đặt một câu hỏi về điều bạn đã nghe: “Where did you find that?” hoặc “Can you give an example?”</p>
      <p>Hãy để ý một lí do không có bằng chứng theo sau. Đó là chỗ để hỏi.</p>`,
    cam: cam('listen', 12.5, { az: -6, el: 6, dx: 0.8, dy: 0.4 }), lit: 'lsPoints', look: {}, scene: 'listen',
    fig: "Lí do và bằng chứng, đã được phân loại",
  },
];

export const PLATES = {
  cyStations: { text: "Bốn bước của một dự án nghiên cứu.", facts: () => M.CYCLE },
  cyProject: { text: "Dự án, đi quanh vòng tuần hoàn.", facts: s => [['now', M.CYCLE[Math.floor(M.lap1(s.c)) % M.CYCLE.length][0]], ['question', M.QUESTION]] },
  ntSources: { text: "Các sự kiện đến từ đâu.", facts: () => M.SOURCES },
  ntCards: { text: "Mỗi thẻ một sự kiện, được xếp thành nhóm.", facts: () => M.NOTES },
  paSource: { text: "Đúng từng từ của nguồn.", facts: () => [['source', M.SOURCE3.join(' ')]] },
  paNew: { text: "Cùng một sự kiện bằng từ ngữ mới. Chỉ giữ lại các từ màu xanh.", facts: () => [['paraphrase', M.PARA3.join(' ')], ['kept', M.KEPT.join(', ')]] },
  dsTable: { text: "Nhóm thảo luận.", facts: () => [['students', String(M.N4)]] },
  dsToken: { text: "Thẻ phát biểu: ai cầm thẻ thì người đó nói.", facts: s => [['speaker', `student ${M.talk4(s.c) + 1}`]] },
  prSpeaker: { text: "Người nói.", facts: () => M.TIPS.slice(0, 3) },
  prPoster: { text: "Phần hình ảnh minh họa, từng bảng một.", facts: s => [['panel', M.PANELS[M.panel5(s.c)]]] },
  prAudience: { text: "Khán giả.", facts: () => [['listeners', '8']] },
  lsSpeaker: { text: "Người nói đang trình bày một bài nói ngắn.", facts: () => [['reasons', '2'], ['evidence', '2']] },
  lsListener: { text: "Người nghe, đang phân loại điều nghe được.", facts: () => [["phân loại vào", "lí do, bằng chứng"]] },
  lsPoints: { text: "Điều người nói đã nói, đã được phân loại.", facts: () => M.TALK.map(([k, t]) => [k, t]) },
};
