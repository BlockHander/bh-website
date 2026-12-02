// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The sample essay comes from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const essay = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;

export const PAGES = [
  {
    kicker: "Chương 5", title: "Viết nêu ý kiến", sub: "một ý kiến, các lí do và sự kiện",
    body: `
      <p class="lede">Trong một bài <b>nêu ý kiến</b>, bạn nói điều mình nghĩ và cố gắng làm người đọc đồng ý. Một bài viết nêu ý kiến tốt được xây như một tòa nhà.</p>
      ${essay(M.OPINION)}
      <p>Trong hình, các sự kiện được đặt xuống trước, các lí do đứng trên các sự kiện, và ý kiến nằm trên cùng. Bỏ các sự kiện đi thì cả tòa nhà sẽ lung lay.</p>`,
    cam: cam('pillars', 11, { az: -8, el: 8, dy: 0.6 }), lit: 'plOpinion', look: {}, scene: 'pillars',
    fig: "Một ý kiến, được xây trên các lí do",
  },
  {
    kicker: "5.1 · Lớp 3–4", title: "Sự kiện hay ý kiến", sub: "điều có thể kiểm chứng và điều ai đó nghĩ",
    body: `
      <p class="lede">Một <b>sự kiện</b> có thể được chứng minh là đúng hoặc sai. Một <b>ý kiến</b> là điều ai đó nghĩ hoặc cảm thấy. Mọi người có thể không đồng ý về nó.</p>
      ${rows(['statement', "sự kiện hay ý kiến"], M.SORT)}
      <p>Những từ như <i>${M.OPINION_WORDS.join('</i>, <i>')}</i> thường báo hiệu một ý kiến.</p>
      <p>Một bài nêu ý kiến mở đầu bằng một <b>câu nêu ý kiến</b>: một câu rõ ràng cho biết bạn nghĩ gì. “${M.OPINION}”</p>`,
    cam: cam('sort', 11, { az: 6, el: 6, dy: 0.2 }), lit: 'srStatements', look: {}, scene: 'sort',
    fig: "Sự kiện và ý kiến, đã được phân loại",
  },
  {
    kicker: "5.2 · Lớp 3–5", title: "Lí do và sự kiện", sub: "vì sao bạn nghĩ vậy, và làm sao bạn biết",
    body: `
      <p class="lede">Một <b>lí do</b> cho biết <i>vì sao</i> bạn giữ ý kiến đó. Mỗi lí do cần có <b>sự kiện và chi tiết</b> để củng cố.</p>
      ${rows(['reason', "sự kiện và chi tiết"], M.REASONS.map(r => [r.reason, r.fact]))}
      <p>Hai hoặc ba lí do mạnh thì tốt hơn nhiều lí do yếu. Hãy sắp xếp chúng theo thứ tự hợp lí, chẳng hạn để lí do mạnh nhất lại cuối cùng.</p>
      <p>Sự kiện có thể lấy từ sách, bài báo, các cuộc phỏng vấn hoặc những gì chính bạn đã đo được. (Các con số ở đây là của một ngôi trường tưởng tượng.)</p>`,
    cam: cam('pillars', 11, { az: 8, el: 6, dy: 0.6 }), lit: 'plFacts', look: {}, scene: 'pillars',
    fig: "Sự kiện nằm dưới các lí do",
  },
  {
    kicker: "5.3 · Lớp 3–4", title: "Mở bài, thân bài và kết bài", sub: "hình dạng của một bài văn nêu ý kiến",
    body: `
      <p class="lede">Một bài văn nêu ý kiến có phần đầu, phần giữa và phần cuối.</p>
      ${rows(['part', "tác dụng"], M.PARTS)}
      <p><b>Mở bài</b> thu hút người đọc bằng một câu dẫn dắt, rồi nêu ý kiến:</p>
      ${essay(`${M.HOOK} ${M.OPINION}`)}
      <p>Mỗi đoạn <b>thân bài</b> đưa ra một lí do cùng các sự kiện của nó. <b>Kết bài</b> nhắc lại ý kiến bằng những từ ngữ mới:</p>
      ${essay(M.CONCLUSION)}`,
    cam: cam('stack', 11, { az: -6, el: 4, dx: 1.6 }), lit: 'skParts', look: {}, scene: 'stack',
    fig: "Các phần, theo thứ tự",
  },
  {
    kicker: "5.4 · Lớp 3–5", title: "Từ nối", sub: "nối một ý kiến với các lí do của nó",
    body: `
      <p class="lede"><b>Từ nối</b> nối ý kiến, lí do và ví dụ của bạn lại với nhau, để người đọc theo dõi được suy nghĩ của bạn.</p>
      ${essay("Our school should start a recycling club <b>because</b> it would cut our trash. <b>For example</b>, the cafeteria fills six bags a day.")}
      ${rows(["từ nối", 'job'], M.LINKS.map(([w, j]) => [w, j]))}
      <p>Học sinh lớp 3 dùng <i>because</i>, <i>therefore</i>, <i>since</i> và <i>for example</i>. Lớp 4 thêm <i>for instance</i>, <i>in order to</i> và <i>in addition</i>; lớp 5 thêm <i>consequently</i> và <i>specifically</i>.</p>`,
    cam: cam('links', 20, { az: 6, el: 6, dy: 0.6 }), lit: 'lkWords', look: {}, scene: 'links',
    fig: "Từ nối liên kết các ý",
  },
  {
    kicker: "5.5 · Lớp 3–5", title: "Sửa bài và biên tập", sub: "làm cho bản nháp tốt hơn",
    body: `
      <p class="lede">Bản nháp đầu tiên chỉ là khởi đầu. <b>Sửa bài</b> làm cho các ý rõ hơn và mạnh hơn. <b>Biên tập</b> sửa lỗi.</p>
      <p>Hãy sửa bài bằng cách tự hỏi: Ý kiến của mình đã rõ chưa? Lí do nào cũng có sự kiện chưa? Mình có dùng những từ mơ hồ như <i>good</i>, <i>stuff</i> và <i>fun</i> không?</p>
      ${rows(['draft', 'revised'], M.DRAFT.map((d, i) => [d, M.REVISED[i]]).slice(1))}
      <p>Sau đó hãy biên tập bằng <b>CUPS</b>:</p>
      ${rows(['', 'check'], M.CUPS)}
      <p>Hãy đọc to bài của bạn, hoặc đổi bài với một bạn khác. Lỗi nghe ra dễ hơn là nhìn thấy.</p>`,
    cam: cam('revise', 11, { az: -6, el: 4 }), lit: 'rvLines', look: {}, scene: 'revise',
    fig: "Câu yếu được thay bằng câu mạnh",
  },
];

export const PLATES = {
  plFacts: { text: "Sự kiện và chi tiết: phần móng.", facts: () => M.REASONS.map((r, i) => [`fact ${i + 1}`, r.fact]) },
  plReasons: { text: "Các lí do, mỗi lí do đứng trên các sự kiện của nó.", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.reason]) },
  plOpinion: { text: "Ý kiến, nằm trên các lí do.", facts: () => [['opinion', M.OPINION]] },
  srBins: { text: "Sự kiện có thể kiểm chứng; ý kiến là điều ai đó nghĩ.", facts: () => [['facts', String(M.SORT.filter(s => s[1] === 'fact').length)], ['opinions', String(M.SORT.filter(s => s[1] === 'opinion').length)]] },
  srStatements: { text: "Mỗi câu rơi vào đúng thùng của nó.", facts: () => M.SORT.map(([t, k]) => [k, t]) },
  skParts: { text: "Một bài văn nêu ý kiến, từng phần một.", facts: () => M.PARTS },
  lkIdeas: { text: "Các ý mà từ nối liên kết.", facts: () => [['opinion', M.LINKED[0]], ['reason', M.LINKED[2]], ['example', M.LINKED[4]]] },
  lkWords: { text: "Từ nối.", facts: () => [['because', "đưa ra một lí do"], ["ví dụ", "đưa ra một ví dụ"]] },
  rvPage: { text: "Bản nháp đầu tiên.", facts: () => M.DRAFT.map((d, i) => [`line ${i + 1}`, d]) },
  rvLines: { text: "Các câu đã sửa: cụ thể, có sự kiện.", facts: () => M.REVISED.slice(1).map((d, i) => [`line ${i + 2}`, d]) },
};
