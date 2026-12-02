// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every word comes from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const B = M.BUILD, R = M.ROOT;

export const PAGES = [
  {
    kicker: "Chương 1", title: "Tìm hiểu từ", sub: "tiền tố, hậu tố, gốc từ và những từ dài",
    body: `
      <p class="lede">Nhiều từ dài được ghép từ những phần nhỏ hơn. Nếu bạn biết các phần, bạn thường có thể suy ra được từ.</p>
      <p>Trong hình, tiền tố <b>${B.pre}</b> và hậu tố <b>${B.suf}</b> trượt vào từ gốc <b>${B.root}</b>. Ghép lại chúng tạo thành <b>${B.word}</b>: ${B.means}.</p>
      <p>Chương này cho thấy các phần của từ, cách tách một từ dài thành các âm tiết, và cách những từ xung quanh một từ mới giúp bạn hiểu nó.</p>`,
    cam: cam('build', 8, { az: -8, el: 6, dy: 0.4 }), lit: 'bdWord', look: {}, scene: 'build',
    fig: "Một từ được ghép từ ba phần",
  },
  {
    kicker: "1.1 · Lớp 3", title: "Tiền tố", sub: "một phần được thêm vào đầu một từ",
    body: `
      <p class="lede">Một <b>tiền tố</b> (prefix) là một phần của từ được thêm vào đầu một từ gốc. Nó làm thay đổi nghĩa của từ.</p>
      <p>Từ gốc là một từ đứng riêng được, như <b>heat</b>. Thêm <b>pre</b>, nghĩa là “trước,” bạn được <b>preheat</b>: làm nóng trước.</p>
      ${rows(['prefix', 'meaning', 'example'], M.PREFIX.map(p => [p.pre, p.means, `${p.base} → <b>${p.word}</b>`]))}
      <p>Để đọc một từ mới có tiền tố, hãy che tiền tố đi, đọc từ gốc, rồi đặt nghĩa của tiền tố lên trước nó.</p>`,
    cam: cam('prefix', 10, { az: 8, el: 5, dx: 0.6, dy: -0.2 }), lit: 'pfRows', look: {}, scene: 'prefix',
    fig: "Các tiền tố ghép vào từ gốc",
  },
  {
    kicker: "1.2 · Lớp 3", title: "Hậu tố", sub: "một phần được thêm vào cuối một từ",
    body: `
      <p class="lede">Một <b>hậu tố</b> (suffix) là một phần của từ được thêm vào cuối một từ gốc. Nó làm thay đổi nghĩa, và thường làm đổi loại từ.</p>
      ${rows(['suffix', 'meaning', 'example', "loại từ"], M.SUFFIX.map(s => [s.suf, s.means, `${s.base} → <b>${s.word}</b>`, s.kind]))}
      <p><b>Careful</b> và <b>careless</b> có chung từ gốc nhưng nghĩa trái ngược nhau. Hậu tố tạo ra sự khác biệt.</p>
      <p>Tiền tố và hậu tố có thể đi cùng một từ: <b>agree</b>, <b>agreeable</b>, <b>disagreeable</b>.</p>`,
    cam: cam('suffix', 10, { az: -8, el: 5, dx: 1.6, dy: -0.2 }), lit: 'sfRows', look: {}, scene: 'suffix',
    fig: "Các hậu tố ghép vào từ gốc",
  },
  {
    kicker: "1.3 · Lớp 4–5", title: "Gốc từ Hy Lạp và La-tinh", sub: "một gốc từ, nhiều từ",
    body: `
      <p class="lede">Một <b>gốc từ</b> (root) là phần chính của một từ, nhưng thường không đứng riêng được. Nhiều gốc từ tiếng Anh đến từ tiếng Hy Lạp và La-tinh.</p>
      <p>Gốc từ ${R.from} <b>${R.root}</b> nghĩa là “${R.means}.” Nó có trong mọi từ quanh trục giữa:</p>
      ${rows(['word', 'parts', 'meaning'], M.GRAPH.map(w => [`<b>${w.word}</b>`, `${w.part} (${w.partMeans}) + graph`, w.means]))}
      <p>Một số gốc từ khác nên biết:</p>
      ${rows(['root', 'meaning', 'words'], M.MORE_ROOTS)}
      <p>Khi gặp một từ mới, hãy tìm một gốc từ bạn đã biết. <b>Company</b> và <b>companion</b> có chung một gốc từ, nên biết một từ sẽ giúp hiểu từ kia.</p>`,
    cam: cam('roots', 11, { az: 6, el: 6, dy: -0.4 }), lit: 'rtWords', look: {}, scene: 'roots',
    fig: "Gốc từ graph và các từ của nó",
  },
  {
    kicker: "1.4 · Lớp 3–4", title: "Âm tiết trong các từ dài", sub: "tách thành những phần bạn có thể đọc",
    body: `
      <p class="lede">Một <b>âm tiết</b> (syllable) là một phần của từ có một âm nguyên âm. Hãy tách một từ dài thành các âm tiết và đọc từng phần một.</p>
      <p>Trong hình, mỗi từ tách ra, và một chấm đỏ nổi lên trên mỗi âm tiết cho âm nguyên âm của nó: ${M.SYLL.map(s => `<b>${s.join('·')}</b>`).join(', ')}.</p>
      <ul class="rules">
        <li>Hãy vỗ tay theo từ, hoặc đặt một bàn tay dưới cằm: mỗi nhịp là một âm tiết.</li>
        <li>Hai phụ âm giữa các nguyên âm thường được tách ra: <b>rab·bit</b>, <b>fan·tas·tic</b>.</li>
        <li>Một âm tiết <b>đóng</b> (closed) kết thúc bằng một phụ âm và có nguyên âm ngắn: <b>${M.TYPES4.closed[0]}</b>. Một âm tiết <b>mở</b> (open) kết thúc bằng nguyên âm của nó và có nguyên âm dài: <b>${M.TYPES4.open[0]}</b>, như trong <b>ro·bot</b>.</li>
        <li>Tiền tố và hậu tố thường là những âm tiết riêng: <b>re·fill</b>, <b>care·ful</b>.</li>
      </ul>`,
    cam: cam('syll', 11, { az: -6, el: 5, dx: 0.4, dy: 0 }), lit: 'syWords', look: {}, scene: 'syll',
    fig: "Các từ tách thành âm tiết",
  },
  {
    kicker: "1.5 · Lớp 4–5", title: "Manh mối ngữ cảnh", sub: "những từ xung quanh một từ bạn chưa biết",
    body: `
      <p class="lede"><b>Ngữ cảnh</b> (context) là những từ và câu xung quanh một từ. Chúng thường cho manh mối về nghĩa của từ mới.</p>
      <p>“${M.CTX.words.join(' ')}” <b>Treacherous</b> nghĩa là gì? Các từ gợi ý chỉ ra nó: loose rocks và slippery ice. Vậy <b>treacherous</b> nghĩa là <b>${M.CTX.means}</b>.</p>
      <p>Manh mối có nhiều loại:</p>
      ${rows(['clue', 'sentence'], M.CTX_KINDS)}
      <p>Hãy kiểm tra phỏng đoán của bạn: đặt nghĩa của bạn vào chỗ của từ và đọc lại câu. Nếu câu có nghĩa, nhiều khả năng bạn đúng.</p>`,
    cam: cam('context', 17, { az: 6, el: 6, dy: 0.6 }), lit: 'cxClues', look: {}, scene: 'context',
    fig: "Các từ gợi ý chỉ vào một từ mới",
  },
  {
    kicker: "1.6 · Lớp 3–5", title: "Sắc thái nghĩa", sub: "những từ gần nghĩa nhưng không giống hệt",
    body: `
      <p class="lede">Một số từ có nghĩa gần như giống nhau. Chọn giữa chúng sẽ làm thay đổi điều câu nói.</p>
      <p>Bốn từ này cho biết một người chắc chắn đến mức nào. Chúng tăng dần từ ít chắc nhất đến chắc nhất: <b>${M.SURE.join('</b>, <b>')}</b>.</p>
      <p>“Sam <b>wondered</b> if the dog took the sock” nghĩa là cậu ấy hoàn toàn không chắc. “Sam <b>knew</b> the dog took the sock” nghĩa là cậu ấy chắc chắn.</p>
      <ul class="rules">
        <li><b>Từ đồng nghĩa</b> (synonyms) là những từ có nghĩa giống nhau: <i>${M.SIZE6[0]}</i> và <i>${M.SIZE6[1]}</i>. Chúng hiếm khi giống hệt nhau: tiny nhỏ hơn small.</li>
        <li><b>Từ trái nghĩa</b> (antonyms) là những từ có nghĩa đối lập: <i>careful</i> và <i>careless</i>.</li>
        <li><b>Từ đồng âm đồng tự</b> (homographs) được viết giống nhau nhưng nghĩa khác nhau: một con <i>bat</i> biết bay và một cây <i>bat</i> để chơi bóng chày.</li>
      </ul>`,
    cam: cam('shades', 11, { az: -8, el: 8, dy: 0.2 }), lit: 'shToken', look: {}, scene: 'shades',
    fig: "Từ wondered đến knew",
  },
];

export const PLATES = {
  bdWord: { text: `${B.pre} + ${B.root} + ${B.suf} = ${B.word}: ${B.means}.`, facts: () => [['prefix', B.pre], ["từ gốc", B.root], ['suffix', B.suf]] },
  pfRows: { text: "Mỗi tiền tố trượt vào từ gốc của nó và làm đổi nghĩa của từ.", facts: () => M.PREFIX.map(p => [p.pre, p.means]) },
  sfRows: { text: "Mỗi hậu tố trượt vào cuối từ gốc của nó.", facts: () => M.SUFFIX.map(s => [s.suf, s.means]) },
  rtRoot: { text: `${R.root}: ${R.from} nghĩa là “${R.means}.”`, facts: () => [['root', R.root], ['means', R.means]] },
  rtWords: { text: "Mọi từ trên một nan hoa đều có cùng một gốc từ.", facts: s => { const w = M.GRAPH[M.spoke(s.c)]; return [['word', w.word], ['parts', `${w.part} + graph`], ['means', w.means]]; } },
  syWords: { text: "Mỗi âm tiết có một âm nguyên âm: một chấm đỏ.", facts: () => M.SYLL.map(p => [p.join(''), p.join('·')]) },
  cxSentence: { text: "Từ màu đỏ là từ mới; các từ màu xanh là manh mối.", facts: () => [["từ mới", M.CTX.words[M.CTX.unknown].replace(',', '')], ['clues', M.CTX.clues.map(k => M.CTX.words[k].replace('.', '')).join(', ')]] },
  cxClues: { text: "Loose rocks and slippery ice: the trail is dangerous.", facts: () => [['meaning', M.CTX.means]] },
  shSteps: { text: "Mỗi bước cho thấy người nói chắc chắn hơn.", facts: () => M.SURE.map((w, i) => [`step ${i + 1}`, w]) },
  shToken: { text: "Từ được chọn cho người đọc biết Sam chắc chắn đến mức nào.", facts: s => [['word', M.SURE[M.step6(s.c)]]] },
};
