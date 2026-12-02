// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The texts come from model.js; “My Shadow” is quoted exactly from its 1885 edition
// (source in model.js). Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const PS = 'font: 16px/1.5 var(--serif); color: var(--strong)';
const src = s => `<p style="font: 12px var(--mono); color: var(--muted)">${s}</p>`;
const poem = (lines, from) => { let gap = false; return `<ol class="passage" style="${PS}; padding-left: 2.6em; margin: 8px 0 6px">${lines.map(l => { if (!l) { gap = true; return ''; } const s = gap ? ' style="margin-top: .9em"' : ''; gap = false; return `<li${s}>${l}</li>`; }).join('')}</ol>${src(from)}`; };
const quote = (t, from) => `<blockquote style="${PS}; border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${t}</blockquote>${from ? src(from) : ''}`;
const script = M.SCRIPT.map(([k, t]) => k === 'title' ? `<b>${t}</b>` : k === 'direction' ? `<i>${t}</i>` : t.replace(/\(([^)]*)\)/g, '<i>($1)</i>')).join('<br>');
const S = M.SIMILE;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Thơ, kịch và ngôn ngữ hình ảnh", sub: "khổ thơ, phép so sánh, ẩn dụ và kịch bản",
    body: `
      <p class="lede">Thơ và kịch được xây dựng khác với truyện. Và người viết ở mọi thể loại đều dùng từ ngữ theo những cách bất ngờ để giúp bạn hình dung.</p>
      ${poem(M.SHADOW.slice(0, 4), M.SRC.replace('stanzas 1–2', 'stanza 1'))}
      <p>Hình cho thấy bài thơ này như một trang gồm các dòng. Hãy xem các liên kết đỏ: chúng nối những dòng có vần với nhau.</p>`,
    cam: cam('stanza', 10, { az: -8, el: 6, dx: -1.2, dy: 0.2 }), lit: 'stRhymes', look: {}, scene: 'stanza',
    fig: "Một bài thơ, các vần được nối lại",
  },
  {
    kicker: "3.1 · Lớp 3–4", title: "Các phần của một bài thơ", sub: "dòng, khổ thơ, vần và nhịp",
    body: `
      <p class="lede">Một bài thơ được viết thành các <b>dòng</b>, không phải những câu chạy hết mép trang. Các dòng được nhóm thành các <b>khổ thơ</b>, giống như các đoạn văn trong một câu chuyện.</p>
      ${poem(M.SHADOW, M.SRC)}
      <ul class="rules">
        <li>Bài thơ này có ${M.LINES} dòng trong ${M.STANZAS} khổ (phần còn lại của bài thơ có thêm hai khổ nữa).</li>
        <li><b>Vần</b>: những từ kết thúc bằng cùng một âm. Ở đây các dòng vần với nhau theo từng cặp: ${M.RHYMES.map(r => `<i>${r[2]}</i>`).join(', ')}.</li>
        <li><b>Nhịp</b>: tiếng phách bạn nghe được khi đọc to. Hãy gõ theo: “I <b>have</b> a <b>lit</b>tle <b>sha</b>dow.” Một nhịp đều đặn được gọi là <b>meter</b> (nhịp điệu).</li>
      </ul>
      <p>Khi viết về một bài thơ, hãy nói <b>khổ</b> và <b>dòng</b>, không nói đoạn và câu: “In stanza 2, line 3, the shadow shoots up.”</p>`,
    cam: cam('stanza', 10, { az: 6, el: 4, dx: -1.2, dy: 0.2 }), lit: 'stPoem', look: {}, scene: 'stanza',
    fig: "Hai khổ, bốn cặp vần",
  },
  {
    kicker: "3.2 · Lớp 4–5", title: "Phép so sánh và ẩn dụ", sub: "nói rằng một thứ giống một thứ khác",
    body: `
      <p class="lede">Một <b>phép so sánh</b> (simile) so sánh hai thứ khác nhau bằng <b>like</b> hoặc <b>as</b>. Một <b>ẩn dụ</b> (metaphor) so sánh chúng mà không dùng những từ đó: nó nói rằng một thứ <i>là</i> một thứ khác.</p>
      ${quote(S.line, "Stevenson, “My Shadow,” khổ 2, dòng 3")}
      <p>Cái bóng được so sánh với ${S.comp}. Không phải đặc điểm nào của quả bóng cũng hợp với cái bóng. Chỉ những đặc điểm có nghĩa mới được chuyển sang:</p>
      ${rows(["đặc điểm của quả bóng", "có hợp với cái bóng không?"], S.traits.map(([t, f]) => [t, f ? 'yes' : 'no']))}
      ${quote(M.METAPHOR.line, "một ẩn dụ, viết riêng cho Atlas")}
      <p>Hành lang không thật sự là một dòng sông. Nó ${M.METAPHOR.carries}.</p>`,
    cam: cam('simile', 10.5, { az: 6, el: 6, dy: 0.2 }), lit: 'smTraits', look: {}, scene: 'simile',
    fig: "Điều được chuyển sang trong một phép so sánh",
  },
  {
    kicker: "3.3 · Lớp 4–5", title: "Nhân hóa và nói quá", sub: "cho đồ vật sự sống, và phóng đại sự thật",
    body: `
      <p class="lede"><b>Nhân hóa</b> (personification) gán cho một thứ không phải người những hành động hoặc cảm xúc của con người.</p>
      ${quote(M.PERS.line, "do Atlas soạn")}
      <p>Xe hơi không thể thật sự ho, rên rỉ hay từ chối. Những hành động của con người ấy khiến bạn nghe thấy một chiếc xe cũ đang gắng sức và hình dung nó vất vả leo lên đồi.</p>
      <p><b>Nói quá</b> (hyperbole) là sự phóng đại rất lớn mà không ai định cho là thật. “${M.HYPER.line}” nghĩa là ${M.HYPER.means}.</p>
      <p>Cả hai đều là các kiểu <b>ngôn ngữ tu từ</b> (figurative language): những từ có nghĩa nhiều hơn, hoặc khác với, điều chúng nói theo nghĩa đen.</p>`,
    cam: cam('pers', 9, { az: -8, el: 6, dx: 0.4, dy: 0 }), lit: 'psHuman', look: {}, scene: 'pers',
    fig: "Một chiếc xe hành động như một con người",
  },
  {
    kicker: "3.4 · Lớp 4–5", title: "Thành ngữ, ngạn ngữ và tục ngữ", sub: "những câu nói không có nghĩa như chữ nghĩa của nó",
    body: `
      <p class="lede">Một <b>thành ngữ</b> (idiom) là một câu nói có nghĩa khác với các từ của nó. Ngạn ngữ và tục ngữ là những câu nói xưa đưa ra lời khuyên.</p>
      ${rows(['saying', 'kind', "các từ nói rằng", "nghĩa là"], M.IDIOMS.map(i => [i.say, i.kind, i.literal, i.means]))}
      <p>Trong hình, kim đu đưa từ bức tranh mà các từ tạo ra đến nghĩa của câu nói. Khi một cụm từ không hợp lí nếu hiểu từng từ, hãy tự hỏi nó có phải là thành ngữ không.</p>`,
    cam: cam('idiom', 12.5, { az: 6, el: 4, dx: 0.6 }), lit: 'idMeaning', look: {}, scene: 'idiom',
    fig: "Từ con chữ đến ý nghĩa",
  },
  {
    kicker: "3.5 · Lớp 4", title: "Kịch", sub: "những câu chuyện được viết để biểu diễn",
    body: `
      <p class="lede">Một <b>vở kịch</b> là một câu chuyện được các diễn viên kể trên sân khấu. Nó được viết thành một <b>kịch bản</b> (script).</p>
      ${quote(script, "“The Lost Mitten,” viết riêng cho Atlas")}
      <ul class="rules">
        <li><b>Danh sách vai</b> (cast) liệt kê những ai có trong vở kịch.</li>
        <li><b>Bối cảnh</b> (setting) cho biết sự việc xảy ra ở đâu và khi nào.</li>
        <li><b>Lời thoại</b> (dialogue) là những gì các nhân vật nói. Mỗi dòng bắt đầu bằng tên người nói.</li>
        <li><b>Chỉ dẫn sân khấu</b> (stage directions), đặt trong ngoặc đơn và in nghiêng, cho diễn viên biết cách di chuyển và nói. Chúng không được đọc to.</li>
      </ul>
      <p>Vở kịch được chia thành các <b>hồi</b> (acts) và các <b>cảnh</b> (scenes) thay vì các chương.</p>`,
    cam: cam('stage', 12.5, { az: 8, el: 8, dx: -1.6, dy: -0.4 }), lit: 'drScript', look: {}, scene: 'stage',
    fig: "Một kịch bản và sân khấu của nó",
  },
  {
    kicker: "3.6 · Lớp 3–5", title: "Âm thanh và hình ảnh", sub: "những từ bạn có thể nghe, thấy và cảm nhận",
    body: `
      <p class="lede">Người viết chọn từ vì âm thanh của chúng và vì những hình ảnh chúng gợi lên trong đầu bạn.</p>
      <ul class="rules">
        <li><b>Từ tượng thanh</b> (onomatopoeia): một từ có âm giống thứ mà nó gọi tên: ${M.SOUNDS.map(s => `<i>${s}</i>`).join(', ')}.</li>
        <li><b>Điệp âm đầu</b> (alliteration): những từ ở gần nhau bắt đầu bằng cùng một âm: “${M.ALLIT}”</li>
        <li><b>Hình ảnh</b> (imagery): những từ tác động đến các giác quan.</li>
      </ul>
      ${rows(['sense', 'words'], M.IMAGERY)}
      <p>Hãy hỏi mỗi lựa chọn đem lại điều gì. “Thunder grumbled” vừa là âm thanh vừa là tâm trạng: một cơn bão nghe như đang bực bội.</p>`,
    cam: cam('sound', 13, { az: -6, el: 4, dx: 3.4 }), lit: 'snWord', look: {}, scene: 'sound',
    fig: "Một từ tượng thanh lan ra như sóng",
  },
];

export const PLATES = {
  stPoem: { text: "Mỗi thanh là một dòng của bài thơ, dài bằng dòng đó. Một khoảng trống ngăn cách các khổ thơ.", facts: () => [['lines', String(M.LINES)], ['stanzas', String(M.STANZAS)]] },
  stRhymes: { text: "Mỗi liên kết nối hai dòng có vần với nhau.", facts: () => M.RHYMES.map(r => [`dòng ${r[0] + 1} và ${r[1] + 1}`, r[2]]) },
  smComp: { text: `${S.comp}: thứ mà cái bóng được so sánh với.`, facts: () => [['comparison', S.comp]] },
  smMain: { text: `${S.main}: điều mà phép so sánh nói đến.`, facts: () => [["chủ thể chính", S.main]] },
  smTraits: { text: "Những đặc điểm phù hợp được chuyển sang; những đặc điểm khác ở lại.", facts: () => S.traits.map(([t, f]) => [t, f ? "được chuyển sang" : 'stays']) },
  psCar: { text: "Chiếc xe: không phải người.", facts: () => [['thing', M.PERS.thing]] },
  psHuman: { text: "Những hành động của con người mà người viết gán cho nó.", facts: () => M.PERS.human.map((w, i) => [`action ${i + 1}`, w]) },
  idSaying: { text: "Câu nói, từng từ một.", facts: () => [['saying', M.IDIOMS[0].say]] },
  idLiteral: { text: "Điều các từ nói theo nghĩa đen.", facts: () => [['literal', M.IDIOMS[0].literal]] },
  idMeaning: { text: "Điều câu nói có nghĩa.", facts: () => [['meaning', M.IDIOMS[0].means]] },
  drScript: { text: "Kịch bản, từng dòng một. Dòng màu đỏ là dòng đang được đọc.", facts: s => [['now', M.SCRIPT[M.line5(s.c)][0]]] },
  drStage: { text: "Nơi các diễn viên biểu diễn kịch bản.", facts: () => [['setting', "một sân chơi phủ đầy tuyết"]] },
  snWord: { text: "Một từ có âm giống thứ mà nó gọi tên.", facts: s => [['word', M.word6(s.c)]] },
  snRipples: { text: "Âm thanh, lan rộng ra.", facts: () => [['kind', 'onomatopoeia']] },
};
