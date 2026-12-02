// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The essay and every example come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;

export const PAGES = [
  {
    kicker: "Chương 6", title: "Viết bài lập luận", sub: "một luận điểm, sự hỗ trợ cho nó, và phía bên kia",
    body: `
      <p class="lede">Ở chương 5, bạn đã kiểm tra lập luận của người khác. Giờ bạn tự xây dựng một lập luận.</p>
      <p>Một bài văn nghị luận nêu một <b>luận điểm</b>, hỗ trợ nó bằng các <b>lí lẽ</b> và <b>bằng chứng</b>, đáp lại phía bên kia, và kết thúc bằng việc nhắc người đọc vì sao luận điểm quan trọng. Chương này viết một bài về câu hỏi mà học sinh nào cũng có ý kiến: trường nên bắt đầu lúc mấy giờ?</p>`,
    cam: { target: [ST.funnel, -0.6, 0], az: 0, el: 8, dist: 57 }, lit: 'claim', look: {}, scene: 'funnel',
    fig: "Một đề tài, được thu hẹp thành luận điểm",
  },
  {
    kicker: "6.1 · Lớp 6", title: "Một luận điểm có thể tranh luận", sub: "từ đề tài đến luận đề",
    body: `
      <p class="lede">Một luận điểm mạnh thì <b>có thể tranh luận</b> (có người có thể không đồng ý), <b>cụ thể</b>, và đi kèm một <b>lí do</b>.</p>
      <p>Hãy bắt đầu với một đề tài và thu hẹp nó: ${M.FUNNEL.slice(0, 3).join(' → ')} → một luận điểm:</p>
      ${q(M.CLAIM)}
      <p>Có những câu trông giống luận điểm nhưng không phải. ${M.TESTS.map(t => `“${t.not}” là ${t.why}.`).join(' ')}</p>
      <p>Luận điểm của bạn thường nằm ở cuối phần mở bài, sau một hai câu cho người đọc thấy vì sao câu hỏi quan trọng.</p>`,
    cam: { target: [ST.funnel, -0.6, 0], az: -8, el: 8, dist: 55 }, lit: 'claim', look: {}, scene: 'funnel',
    fig: "Thu hẹp thành luận điểm",
  },
  {
    kicker: "6.2 · Lớp 6", title: "Các đoạn thân bài", sub: "một ý, bằng chứng và lời giải thích",
    body: `
      <p class="lede">Mỗi đoạn thân bài chứng minh một lí do. Một mô hình đáng tin cậy: nêu một <b>ý</b>, đưa <b>bằng chứng</b>, rồi <b>giải thích</b> bằng chứng chứng minh ý đó như thế nào.</p>
      ${M.BODY.map(b => q(`<b>${b.part}:</b> ${b.text}`)).join('')}
      <p>Lời giải thích là phần người viết hay bỏ qua nhất, và là phần quan trọng nhất: bằng chứng không tự nói lên điều gì. Hãy nói nó cho thấy điều gì và nó liên hệ với luận điểm của bạn ra sao. Hãy ghi nguồn (“The American Academy of Pediatrics recommended…”) để người đọc tin được.</p>`,
    cam: { target: [ST.body, 0.4, 0], az: 0, el: 6, dist: 52 }, lit: 'writing', look: {}, scene: 'body',
    fig: "Ý, bằng chứng, lời giải thích",
  },
  {
    kicker: "6.3 · Lớp 7", title: "Ý kiến phản đối và lời phản bác", sub: "đáp lại phía bên kia",
    body: `
      <p class="lede"><b>Ý kiến phản đối</b> là điểm mạnh nhất của phía bên kia. <b>Lời phản bác</b> đáp lại nó.</p>
      ${q(M.COUNTER)}${q(M.REBUT)}
      <p>Nêu ra phía bên kia không làm yếu lập luận của bạn; nó làm lập luận mạnh hơn. Nó cho thấy bạn đã suy nghĩ kĩ về câu hỏi, và giải đáp mối nghi ngờ của người đọc trước khi nó trở nên cứng nhắc. Hãy nêu ý kiến phản đối một cách công bằng, rồi cho thấy vì sao luận điểm của bạn vẫn đúng.</p>`,
    cam: { target: [ST.counter, -0.4, 0], az: 0, el: 8, dist: 47 }, lit: 'rebuttal', look: {}, scene: 'counter',
    fig: "Một lực đẩy, và một lực đẩy lại",
  },
  {
    kicker: "6.4 · Lớp 6", title: "Từ chuyển ý", sub: "các từ liên kết các phần",
    body: `
      <p class="lede"><b>Từ nối</b> cho thấy mỗi phần của bài văn liên hệ với phần tiếp theo ra sao.</p>
      <table class="data"><tr><th>từ nối</th><th>nó báo hiệu</th></tr>${M.JOINS.map((j, i) => `<tr><td><i>${j}</i></td><td>${M.JOIN_KIND[i]}</td></tr>`).join('')}</table>
      <p>Không có chúng, bài văn đọc như một danh sách những ý riêng rẽ. Có chúng, người đọc luôn biết lập luận đang đi đâu. Hãy chọn từ nối gọi đúng mối quan hệ thật: <i>however</i> cho sự đối lập, <i>as a result</i> cho kết quả, <i>for example</i> cho ví dụ.</p>`,
    cam: { target: [ST.transitions, -0.2, 0], az: 0, el: 6, dist: 52 }, lit: 'joins', look: {}, scene: 'transitions',
    fig: "Sáu phần, năm chỗ nối",
  },
  {
    kicker: "6.5 · Lớp 7", title: "Văn phong trang trọng và phần kết bài", sub: "nghe như một người đáng được coi trọng",
    body: `
      <p class="lede">Bài nghị luận dùng <b>văn phong trang trọng</b>: không tiếng lóng, từ ngữ chính xác, giọng điệu điềm tĩnh, và không có kiểu “you know what I mean.”</p>
      ${M.STYLES.map(s => q(`<b>${s.level}:</b> ${s.text}`)).join('')}
      <p><b>Kết bài</b> đi theo từ lập luận. Hãy nhắc lại luận điểm bằng lời mới, tóm tắt các lí do, và để lại cho người đọc lí do nó quan trọng: “A later start would let students arrive rested and ready to learn, which is the whole point of school.”</p>`,
    cam: { target: [ST.style, -1, 0], az: 0, el: 8, dist: 52 }, lit: 'version', look: {}, scene: 'style',
    fig: "Từ thân mật đến trang trọng",
  },
];

export const PLATES = {
  topics: { text: "Đề tài, được thu hẹp từng bước.", facts: () => M.FUNNEL.slice(0, 3).map((t, i) => [`step ${i + 1}`, t]) },
  claim: { text: "Luận điểm: có thể tranh luận, cụ thể, có lí do.", facts: () => [['claim', M.CLAIM]] },
  idea: { text: "Ý tưởng của người viết, thu hẹp dần khi rơi xuống.", facts: s => [['step', `${Math.min(4, Math.floor(M.funnelAt(M.U(s, 'funnel'))) + 1)} trên 4`]] },
  paragraph: { text: "Một đoạn thân bài gồm ba phần.", facts: () => M.BODY.map(b => [b.part, b.text]) },
  writing: { text: "Phần đang được viết.", facts: s => [['part', M.BODY[Math.min(2, Math.floor(M.bodyAt(M.U(s, 'body'))))].part]] },
  link: { text: "Lời giải thích nối bằng chứng trở lại với ý.", facts: () => [] },
  own: { text: "Luận điểm của bạn, đứng vững.", facts: () => [] },
  counterclaim: { text: "Ý kiến phản đối: điểm mạnh nhất của phía bên kia.", facts: () => [['counterclaim', M.COUNTER]] },
  rebuttal: { text: "Lời phản bác: câu trả lời của bạn cho ý kiến phản đối.", facts: () => [['rebuttal', M.REBUT]] },
  parts: { text: "Các phần của một bài văn nghị luận, theo thứ tự.", facts: () => M.PARTS.map((p, i) => [`${i + 1}`, p]) },
  joins: { text: "Các từ nối liên kết mỗi phần với phần tiếp theo.", facts: () => M.JOINS.map((j, i) => [j, M.JOIN_KIND[i]]) },
  steps: { text: "Cùng một ý, từ thân mật đến trang trọng.", facts: () => M.STYLES.map(s => [s.level, s.text]) },
  version: { text: "Câu của bạn, leo dần lên văn phong trang trọng.", facts: s => [['now', M.STYLES[Math.min(2, Math.round(M.climb(M.U(s, 'style'))))].level]] },
};
