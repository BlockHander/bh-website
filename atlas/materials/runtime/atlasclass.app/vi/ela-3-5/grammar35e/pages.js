// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The sentences come from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ex = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;
const SENT = M.SENT.map(s => s[0]).join(' ');

export const PAGES = [
  {
    kicker: "Chương 7", title: "Ngữ pháp và quy ước", sub: "từ loại, các thì, dấu phẩy và dấu ngoặc kép",
    body: `
      <p class="lede">Ngữ pháp là cách các từ ghép lại thành câu. Quy ước là những quy tắc đã được thống nhất về chữ viết hoa, dấu câu và chính tả.</p>
      ${ex(SENT)}
      <p>Trong hình, mỗi từ trong câu này có một nhiệm vụ. Hãy xem các danh từ cùng nhấc lên, rồi các động từ, rồi các từ miêu tả.</p>
      <p>Biết nhiệm vụ của từng từ giúp bạn viết những câu rõ ràng và đúng.</p>`,
    cam: cam('parts', 17, { az: -6, el: 6, dy: 0.8 }), lit: 'psSentence', look: {}, scene: 'parts',
    fig: "Một câu, từng từ một",
  },
  {
    kicker: "7.1 · Lớp 3–5", title: "Từ loại", sub: "nhiệm vụ của mỗi từ",
    body: `
      <p class="lede">Mỗi từ trong một câu là một <b>từ loại</b>: một kiểu từ với nhiệm vụ riêng.</p>
      ${rows(["từ loại", 'job', 'examples'], M.POS)}
      <p>Trong “${SENT}”, các danh từ là <i>dog</i>, <i>ball</i> và <i>yard</i>; động từ là <i>chased</i>; <i>quickly</i> là một trạng từ; <i>across the yard</i> là một <b>cụm giới từ</b>.</p>
      <p><i>A</i>, <i>an</i> và <i>the</i> là <b>mạo từ</b>, một loại tính từ nhỏ.</p>`,
    cam: cam('parts', 17, { az: 6, el: 4, dy: 0.8 }), lit: 'psSentence', look: {}, scene: 'parts',
    fig: "Các từ được nhấc lên theo nhiệm vụ của chúng",
  },
  {
    kicker: "7.2 · Lớp 3–5", title: "Thì của động từ", sub: "hành động xảy ra khi nào",
    body: `
      <p class="lede"><b>Thì</b> của một động từ cho biết hành động xảy ra khi nào: trong quá khứ, hiện tại hay tương lai.</p>
      ${rows(['', ...M.TIMES], M.TENSES)}
      <ul class="rules">
        <li>Các thì <b>tiếp diễn</b> cho thấy một hành động đang diễn ra: “I was walking when it started to rain.”</li>
        <li>Các thì <b>hoàn thành</b> cho thấy một hành động đã xong trước một thời điểm khác: “By noon, I had walked two miles.”</li>
      </ul>
      <p>Nhiều động từ thông dụng là động từ <b>bất quy tắc</b>: thì quá khứ của chúng không kết thúc bằng <i>-ed</i>. ${M.IRREG.map(([a, b]) => `${a} → ${b}`).join(', ')}.</p>
      <p>Hãy giữ thì cho nhất quán. Đừng chuyển từ quá khứ sang hiện tại giữa chừng một câu chuyện, trừ khi thời gian thật sự thay đổi.</p>`,
    cam: cam('tense', 13, { az: -6, el: 4, dx: -1.2 }), lit: 'tnVerb', look: {}, scene: 'tense',
    fig: "Walk, từ quá khứ đến tương lai",
  },
  {
    kicker: "7.3 · Lớp 3", title: "Sự hòa hợp", sub: "chủ ngữ và động từ, đại từ và danh từ mà chúng thay thế",
    body: `
      <p class="lede">Một động từ phải <b>hòa hợp</b> với chủ ngữ của nó. Một chủ ngữ số ít đi với động từ số ít; nhiều hơn một thì đi với động từ số nhiều.</p>
      ${rows(['subject', 'verb', "bao nhiêu"], M.AGREE)}
      <p>Mẹo: ở thì hiện tại, động từ của chủ ngữ số ít thường kết thúc bằng <i>-s</i>. “The dog run<b>s</b>.” “The dog<b>s</b> run.”</p>
      <p><b>Đại từ</b> cũng phải hòa hợp. Một đại từ khớp với danh từ mà nó đại diện:</p>
      ${M.PRONOUN.map(ex).join('')}
      <p><i>Her</i> đại diện cho Maya (một bạn gái); <i>their</i> đại diện cho the kids (nhiều hơn một).</p>`,
    cam: cam('agree', 10, { az: 6, el: 4, dx: -0.4, dy: 0.4 }), lit: 'agVerb', look: {}, scene: 'agree',
    fig: "Một chủ ngữ và động từ của nó, hòa hợp với nhau",
  },
  {
    kicker: "7.4 · Lớp 3–4", title: "Câu ghép và câu phức", sub: "nối các ý, và tránh câu dính",
    body: `
      <p class="lede"><b>Câu đơn</b> có một chủ ngữ và một động từ. <b>Câu ghép</b> nối hai câu đơn bằng một dấu phẩy và một liên từ.</p>
      ${ex(`${M.A4}${M.JOIN4} ${M.B4}.`)}
      <p>Các từ nối là <b>liên từ kết hợp</b>: ${M.FANBOYS.join(', ')}.</p>
      <p><b>Câu phức</b> nối thêm một ý không đứng một mình được, dùng các từ như <i>because</i>, <i>when</i> và <i>although</i>:</p>
      ${ex(M.COMPLEX)}
      <ul class="rules">
        <li><b>Câu dính</b> (run-on) dồn hai câu vào nhau mà không có gì nối chúng: <i>${M.RUNON}</i></li>
        <li><b>Câu thiếu</b> (fragment) là một phần của câu nhưng được viết như thể là một câu đầy đủ: <i>${M.FRAG}</i></li>
      </ul>`,
    cam: cam('compound', 11, { az: -6, el: 4, dy: 0.6 }), lit: 'cpJoin', look: {}, scene: 'compound',
    fig: "Hai câu được nối",
  },
  {
    kicker: "7.5 · Lớp 3–5", title: "Dấu phẩy", sub: "nơi người đọc ngắt nghỉ",
    body: `
      <p class="lede"><b>Dấu phẩy</b> cho người đọc biết chỗ cần ngắt nghỉ, và giữ cho các ý không bị dính vào nhau.</p>
      ${rows(["dùng dấu phẩy", 'example'], M.COMMAS)}
      <p>Dấu phẩy đặt trước <i>and</i> ở cuối một danh sách thường được gọi là dấu phẩy nối tiếp (serial comma). Nhiều người viết dùng nó để tách hai mục cuối.</p>`,
    cam: cam('commas', 11, { az: 6, el: 4, dy: 0.6 }), lit: 'cmCommas', look: {}, scene: 'commas',
    fig: "Dấu phẩy trong một danh sách",
  },
  {
    kicker: "7.6 · Lớp 3–4", title: "Dấu ngoặc kép", sub: "cho thấy chính xác điều một người đã nói",
    body: `
      <p class="lede"><b>Dấu ngoặc kép</b> đặt quanh đúng những lời của người nói. Chúng đi thành cặp: một dấu để mở, một dấu để đóng.</p>
      ${rows(["khi nào đến phần chỉ người nói", 'example'], M.QUOTES)}
      <ul class="rules">
        <li>Dấu phẩy và dấu chấm đặt <b>bên trong</b> dấu ngoặc kép đóng. Dấu hỏi và dấu chấm than thuộc về lời của người nói cũng vậy.</li>
        <li>Bắt đầu lời trích bằng một chữ viết hoa.</li>
        <li>Bắt đầu một đoạn mới mỗi khi một người khác nói.</li>
      </ul>
      <p>Tựa đề của các tác phẩm ngắn (bài hát, bài thơ, truyện) cũng đặt trong dấu ngoặc kép.</p>`,
    cam: cam('quotes', 12, { az: -6, el: 4, dx: 0.4, dy: 0.4 }), lit: 'qtMarks', look: {}, scene: 'quotes',
    fig: "Dấu ngoặc kép quanh lời nói",
  },
  {
    kicker: "7.7 · Lớp 3–4", title: "Từ dễ nhầm, chữ viết hoa và sở hữu cách", sub: "những điều nhỏ mà người đọc để ý",
    body: `
      <p class="lede">Một số từ nghe giống nhau nhưng viết khác nhau và có nghĩa khác nhau. Hãy chọn theo nghĩa.</p>
      ${rows(['word', 'means', 'example'], M.MIXED)}
      ${rows(['words', 'examples'], M.MORE_MIXED)}
      <ul class="rules">
        <li><b>Chữ viết hoa</b> bắt đầu câu và tên riêng, cùng các từ quan trọng trong tựa đề: <i>The Cat in the Hat</i>.</li>
        <li><b>Sở hữu cách</b> cho biết ai sở hữu thứ gì: xe đạp của một bạn gái là one girl’s bike (<i>girl’s</i>), xe đạp của hai bạn gái là two girls’ bikes (<i>girls’</i>).</li>
      </ul>`,
    cam: cam('mixed', 10.5, { az: 6, el: 4, dx: -0.4 }), lit: 'mxWords', look: {}, scene: 'mixed',
    fig: "There, their, they’re",
  },
];

export const PLATES = {
  psSentence: { text: "Một câu: các từ được nhấc lên có cùng một từ loại.", facts: s => { const p = M.pos1(s.c); return [["đang hiển thị", `${p}s`], ['words', M.SENT.filter(w => w[1] === p).map(w => w[0].replace('.', '')).join(', ')]]; } },
  tnLine: { text: "Thời gian, từ quá khứ đến tương lai.", facts: () => M.TIMES.map((t, i) => [t, M.TENSES[0][i + 1]]) },
  tnVerb: { text: "Động từ walk, ở mỗi thì.", facts: s => { const [r, k] = M.tense2(s.c); return [['tense', `${M.TENSES[r][0]} ${M.TIMES[k]}`], ['verb', M.TENSES[r][k + 1]]]; } },
  agSubject: { text: "Chủ ngữ: người hoặc vật mà câu nói về.", facts: s => [['subject', M.AGREE[M.agree3(s.c)][0]], ["bao nhiêu", M.AGREE[M.agree3(s.c)][2]]] },
  agVerb: { text: "Động từ thay đổi để hòa hợp với chủ ngữ.", facts: s => [['verb', M.AGREE[M.agree3(s.c)][1]]] },
  cpA: { text: "Một câu đơn.", facts: () => [['sentence', M.A4]] },
  cpB: { text: "Một câu đơn khác.", facts: () => [['sentence', M.B4]] },
  cpJoin: { text: "Một dấu phẩy và một liên từ nối chúng lại.", facts: () => [["các từ nối", M.JOIN4.trim()], ['conjunctions', M.FANBOYS.join(', ')]] },
  cmList: { text: "Một danh sách ba thứ.", facts: () => [['items', "apples, grapes, cheese"]] },
  cmCommas: { text: "Dấu phẩy giữa các mục trong một danh sách.", facts: () => [['rule', M.COMMAS[0][0]]] },
  qtSpoken: { text: "Chính những lời của người nói.", facts: () => [['spoken', M.SPOKEN.join(' ')]] },
  qtMarks: { text: "Dấu ngoặc kép mở và đóng quanh chúng.", facts: () => [['sentence', M.QUOTES[0][1]]] },
  mxSlots: { text: "Ba câu, mỗi câu thiếu một từ.", facts: () => M.MIXED.map(([w, , e]) => [w, e]) },
  mxWords: { text: "Ba từ nghe giống nhau.", facts: () => M.MIXED.map(([w, m]) => [w, m]) },
};
