// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every poem and line quoted comes from model.js.
//   Burns, "A Red, Red Rose" (1794): https://www.gutenberg.org/ebooks/1279
//   Dickinson, "Hope is the thing with feathers" (Poems, Second Series, 1891): https://www.gutenberg.org/ebooks/12242
//   Frost, "Nothing Gold Can Stay" (New Hampshire, 1923): https://www.gutenberg.org/ebooks/58611
import * as M from './model.js';
import { ST } from './world.js';

const poem = (lines, src) => `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${lines.map((l, i) => l ? `<li${i && !lines[i - 1] ? ' style="margin-top: .9em"' : ''}>${l}</li>` : '').join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const [simile, metaphor] = M.COMPARE;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Thơ và ngôn ngữ hình ảnh", sub: "nói về một điều bằng cách dùng một điều khác",
    body: `
      <p class="lede">Nhà thơ nén ý nghĩa vào ít từ. Họ so sánh, lặp lại âm thanh, và chọn từ vì cảm xúc của chúng chứ không chỉ vì nghĩa.</p>
      <p>Ngôn ngữ có nghĩa nhiều hơn những từ theo nghĩa đen là <b>ngôn ngữ tượng hình</b>. Khi Robert Burns viết rằng người yêu của ông “like a red, red rose,” ông không có ý nói nàng có cánh hoa. Ông muốn nói nàng đẹp và tươi mới, như một bông hồng. Hình cho thấy những nét đặc điểm ấy chuyển từ bông hồng sang người yêu.</p>`,
    cam: { target: [ST.compare, 0.3, 0], az: 0, el: 6, dist: 52 }, lit: 'traits', look: {}, scene: 'compare',
    fig: "Các nét đặc điểm đi qua một phép so sánh",
  },
  {
    kicker: "3.1 · Lớp 6", title: "So sánh và ẩn dụ", sub: "phép so sánh, có và không có “like”",
    body: `
      <p class="lede"><b>So sánh</b> (simile) đặt hai thứ khác nhau cạnh nhau bằng <i>like</i> hoặc <i>as</i>. <b>Ẩn dụ</b> (metaphor) so sánh trực tiếp, nói rằng một thứ <i>là</i> một thứ khác.</p>
      ${poem(M.BURNS, "Robert Burns, “A Red, Red Rose” (1794), dòng 1–4")}
      <p>Burns dùng hai phép so sánh. Người yêu của ông giống một bông hồng (đẹp, “newly sprung”) và giống một giai điệu (ngọt ngào, đúng nhịp).</p>
      ${poem(M.HOPE.slice(0, 1), "Emily Dickinson, 1891, dòng 1")}
      <p>Phép so sánh của Dickinson không có <i>like</i>: hy vọng đơn giản là “the thing with feathers.” Đó là một ẩn dụ. Để giải thích một phép so sánh, hãy gọi tên <b>đối tượng chính</b> (${simile.main}; ${metaphor.main}), <b>đối tượng so sánh</b> (${simile.comp}; ${metaphor.comp}), và những nét đặc điểm được chuyển sang.</p>`,
    cam: { target: [ST.compare, 0.3, 0], az: -8, el: 8, dist: 46 }, lit: 'traits', look: {}, scene: 'compare',
    fig: "Phép so sánh ở trên, ẩn dụ ở dưới",
  },
  {
    kicker: "3.2 · Lớp 7", title: "Ẩn dụ kéo dài và nhân hóa", sub: "một phép so sánh kéo dài, và những vật được gán đặc điểm của con người",
    body: `
      <p class="lede"><b>Ẩn dụ kéo dài</b> mang một phép so sánh đi qua nhiều dòng thơ.</p>
      ${poem(M.HOPE, "Emily Dickinson, “Hope is the thing with feathers,” xuất bản lần đầu năm 1891, khổ 1–2")}
      <p>Con chim không bao giờ rời khỏi bài thơ. Nó có ${M.BIRD_WORDS.slice(0, 1)}, nó ${M.BIRD_WORDS.slice(1, 3).join(' and ')}, nó ${M.BIRD_WORDS[3]}, nó “sweetest in the gale,” và nó “kept so many warm.” Mỗi chi tiết nói lên điều gì đó về hy vọng: nó sống trong chúng ta, nó tiếp tục trong những lúc khó khăn, và nó an ủi người khác.</p>
      <p><b>Nhân hóa</b> gán những phẩm chất của con người cho thứ không phải là người. Trong bài “Nothing Gold Can Stay” của Robert Frost, thiên nhiên được gọi bằng đại từ chỉ phụ nữ: “${M.FROST[1]}”</p>`,
    cam: { target: [ST.hope + 0.6, -0.4, 0], az: 0, el: 6, dist: 44 }, lit: 'birdLines', look: {}, scene: 'hope',
    fig: "Con chim, hết dòng này đến dòng khác",
  },
  {
    kicker: "3.3 · Lớp 7", title: "Âm thanh của một bài thơ", sub: "vần, kiểu gieo vần và điệp âm đầu",
    body: `
      <p class="lede">Thơ được làm ra để nghe. Âm thanh lặp lại nối các dòng với nhau và làm các từ nổi bật.</p>
      ${poem(M.FROST, "Robert Frost, “Nothing Gold Can Stay,” from <i>New Hampshire</i> (1923)")}
      <p><b>Vần cuối</b> lặp lại âm cuối của các dòng: ${M.END.filter((_, i) => i % 2 === 0).map((w, k) => `${w}/${M.END[2 * k + 1]}`).join(', ')}. <b>Kiểu gieo vần</b> gán chữ cái tiếp theo cho mỗi âm cuối mới: bài thơ này là <i>${M.SCHEME}</i>, bốn cặp dòng vần với nhau, hay <b>cặp câu</b> (couplet).</p>
      <p><b>Điệp âm đầu</b> (alliteration) lặp lại âm phụ âm đầu ở các từ gần nhau: “${M.FROST[M.ALLIT[0].line]}” (${M.ALLIT[0].sound}) và “${M.FROST[M.ALLIT[1].line]}” (${M.ALLIT[1].sound}). Những âm lặp lại làm dòng thơ chậm lại và dễ nhớ.</p>`,
    cam: { target: [ST.sound - 1.2, -0.2, 0], az: 0, el: 6, dist: 46 }, lit: 'rhymes', look: {}, scene: 'sound',
    fig: "Các cặp câu và điệp âm đầu",
  },
  {
    kicker: "3.4 · Lớp 6", title: "Nghĩa hàm ẩn và sắc thái", sub: "cảm xúc mà một từ mang theo",
    body: `
      <p class="lede"><b>Nghĩa đen</b> (denotation) của một từ là nghĩa trong từ điển. <b>Nghĩa hàm ẩn</b> (connotation) là cảm xúc hay ý nghĩ đi kèm với nó.</p>
      <p>Thử một câu theo ba cách: “${M.TONE.frame[0]} ___ ${M.TONE.frame[1]}” ${M.TONE.words.map(t => `Với <i>${t.w}</i>, câu nghe ${t.feel}.`).join(' ')}</p>
      <p>Cả ba động từ đều có nghĩa là không khí chuyển động. Chỉ nghĩa hàm ẩn thay đổi, và cùng với nó là <b>sắc thái</b> (tone), thái độ của người viết mà người đọc cảm nhận được. Nhà thơ chọn từ với điều này trong đầu: cơn bão của Dickinson là “sore,” và nó sẽ “abash” con chim; cả hai từ khiến cơn bão có vẻ tàn nhẫn, không chỉ mạnh.</p>`,
    cam: { target: [ST.tone, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'word', look: {}, scene: 'tone',
    fig: "Một câu, ba sắc thái",
  },
  {
    kicker: "3.5 · Lớp 8", title: "Hình thức tạo nên ý nghĩa như thế nào", sub: "dòng, khổ thơ và cấu trúc",
    body: `
      <p class="lede"><b>Hình thức</b> của một bài thơ, gồm các dòng, khổ thơ và mô hình của nó, là một phần của điều bài thơ nói.</p>
      <p>“Nothing Gold Can Stay” có tám dòng ngắn trong bốn cặp câu. Mỗi cặp câu đi xuống một bậc từ một thứ màu vàng: ${M.STEPS.map(s => s.fall).join('; ')}. Dòng cuối, “${M.FROST[7]}”, nêu ra quy luật mà các bậc đã cho thấy.</p>
      <p>Hình thức phù hợp với ý nghĩa. Các dòng ngắn, cũng như những khoảnh khắc vàng son ngắn ngủi; bài thơ gần như kết thúc ngay khi vừa bắt đầu. Bài thơ của Dickinson hoạt động khác: ba khổ, mỗi khổ bốn dòng (<b>khổ bốn dòng</b>). Khổ đầu nói hy vọng là gì, khổ hai thử thách nó trong một cơn bão, và khổ ba nói nó chưa bao giờ đòi “a crumb” để đáp lại.</p>
      <p>Để phân tích hình thức, hãy hỏi: bài thơ được chia như thế nào, điều gì thay đổi từ phần này sang phần sau, và vì sao nhà thơ có thể đã xây dựng nó theo cách này?</p>`,
    cam: { target: [ST.form - 0.4, 0.4, 0], az: -10, el: 10, dist: 46 }, lit: 'gold', look: {}, scene: 'form',
    fig: "Bốn bậc đi xuống",
  },
];

export const PLATES = {
  comp: { text: "Các đối tượng so sánh: điều nhà thơ đem ra so sánh.", facts: () => M.COMPARE.map(c => [c.kind, c.comp]) },
  main: { text: "Các đối tượng chính: điều các phép so sánh nói tới.", facts: () => M.COMPARE.map(c => [c.kind, c.main]) },
  traits: { text: "Những nét đặc điểm mà mỗi phép so sánh chuyển sang.", facts: () => M.COMPARE.map(c => [c.main, c.traits.join(', ')]) },
  hopeText: { text: "Bài thơ của Dickinson: hai trong ba khổ bốn dòng đầu.", facts: () => [['lines', `${M.HOPE.filter(l => l).length}`]] },
  birdLines: { text: "Những dòng giữ cho con chim tiếp tục: ẩn dụ kéo dài.", facts: s => [["đã đánh dấu đến nay", `${M.birdAt(M.U(s, 'hope'))} of ${M.BIRD_LINES.length}`]] },
  frost: { text: "Bài thơ của Frost: tám dòng, bốn cặp câu.", facts: () => [["kiểu gieo vần", M.SCHEME]] },
  rhymes: { text: "Các vần cuối, nối thành từng cặp.", facts: s => { const k = M.pairAt(M.U(s, 'sound')); return [['now', `${M.END[2 * k]} / ${M.END[2 * k + 1]}`]]; } },
  allit: { text: "Điệp âm đầu: các âm đầu lặp lại.", facts: () => M.ALLIT.map(a => [`${a.sound}-sound`, a.words.join(', ')]) },
  sentence: { text: "Một câu, với một chỗ trống cho động từ.", facts: () => [] },
  word: { text: "Động từ: nghĩa đen như nhau mỗi lần, nghĩa hàm ẩn khác nhau.", facts: s => { const t = M.TONE.words[M.toneAt(M.U(s, 'tone'))]; return [['word', t.w], ['feels', t.feel]]; } },
  dial: { text: "Sắc thái mà câu toát ra, từ êm dịu đến đe dọa.", facts: () => [] },
  steps: { text: "Bốn cặp câu như bốn bậc đi xuống.", facts: () => [['couplets', `${M.STEPS.length}`]] },
  gold: { text: "Một thứ màu vàng, mất dần sắc vàng ở mỗi bậc.", facts: s => [['couplet', `${Math.min(4, Math.floor(M.stepAt(M.U(s, 'form'))) + 1)} of ${M.STEPS.length}`]] },
};
