// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every word, root and sentence comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const C = M.CONTEXT;

export const PAGES = [
  {
    kicker: "Chương 9", title: "Từ vựng", sub: "suy ra nghĩa của từ",
    body: `
      <p class="lede">Người đọc giỏi không biết mọi từ. Họ biết cách suy ra những từ mình chưa biết.</p>
      <p>Ba công cụ làm phần lớn công việc: <b>ngữ cảnh</b> quanh một từ, các <b>thành phần</b> tạo nên nó, và <b>mối quan hệ</b> của nó với những từ bạn đã biết. Hình bắt đầu với ngữ cảnh:</p>
      ${q(C.words.map((w, i) => i === C.target ? `<b>${w}</b>` : w).join(' '))}`,
    cam: { target: [ST.context, 0.6, 0], az: 0, el: 8, dist: 66 }, lit: 'unknown', look: {}, scene: 'context',
    fig: "Các manh mối bay đến một từ chưa biết",
  },
  {
    kicker: "9.1 · Lớp 6", title: "Manh mối ngữ cảnh", sub: "những từ quanh một từ",
    body: `
      <p class="lede"><b>Manh mối ngữ cảnh</b> là những gợi ý trong các từ hoặc câu gần đó giúp bạn đoán nghĩa của một từ.</p>
      <p>Trong hình, “no rain had fallen for a year” cho bạn biết <i>arid</i> nghĩa là ${C.meaning}. Manh mối có nhiều loại:</p>
      <table class="data"><tr><th>manh mối</th><th>ví dụ</th></tr>${M.CLUE_KINDS.map(c => `<tr><td>${c.kind}</td><td>${c.ex}</td></tr>`).join('')}</table>
      <p>Các từ tín hiệu sẽ giúp ích: <i>or, that is, such as, for example, unlike, but</i>. Sau khi đoán, hãy thử lại: đặt nghĩa của bạn vào chỗ từ đó và xem câu còn hợp lí không.</p>`,
    cam: { target: [ST.context, 0.6, 0], az: -6, el: 10, dist: 60 }, lit: 'clues', look: {}, scene: 'context',
    fig: "Ba manh mối, một nghĩa",
  },
  {
    kicker: "9.2 · Lớp 6", title: "Gốc từ và phụ tố", sub: "các phần tạo nên từ",
    body: `
      <p class="lede">Nhiều từ tiếng Anh được tạo từ các thành phần Hy Lạp và Latin. <b>Gốc từ</b> mang nghĩa cốt lõi; <b>tiền tố</b> đứng trước và <b>hậu tố</b> đứng sau làm thay đổi nghĩa đó.</p>
      ${M.BUILDS.map(b => `<p><b>${b.word}</b> = ${b.parts.map(p => `<i>${p[0]}</i> (“${p[1]}”)`).join(' + ')}: ${b.meaning}.</p>`).join('')}
      <p>Khi đã biết một thành phần, bạn mở được mọi từ dùng nó: <i>vis</i> có trong <i>vision</i>, <i>visible</i> và <i>visitor</i>; <i>tele</i> có trong <i>television</i> và <i>telescope</i>.</p>`,
    cam: { target: [ST.build, 0.4, 0], az: 0, el: 8, dist: 40 }, lit: 'wordroot', look: {}, scene: 'build',
    fig: "Một từ ghép lại với nhau",
  },
  {
    kicker: "9.3 · Lớp 7", title: "Họ từ", sub: "một gốc từ, nhiều từ",
    body: `
      <p class="lede">Những từ có chung một gốc tạo thành một <b>họ từ</b>. Biết gốc từ giúp bạn có lợi thế với tất cả chúng.</p>
      <p>Gốc Latin <i>${M.ROOT.root}</i> nghĩa là “${M.ROOT.means}.” ${M.FAMILY.map(f => `<i>${f.word}</i>: ${f.gloss}`).join('; ')}.</p>
      <p>Từ điển xác nhận một phỏng đoán: nó cho nghĩa chính xác, từ loại, và thường cả nguồn gốc của từ (<b>từ nguyên</b>). Hãy dùng gốc từ để đoán, rồi dùng từ điển để kiểm tra.</p>`,
    cam: { target: [ST.tree, 0.4, 0], az: 0, el: 6, dist: 46 }, lit: 'portroot', look: {}, scene: 'tree',
    fig: "Họ từ port",
  },
  {
    kicker: "9.4 · Lớp 7", title: "Sắc thái nghĩa", sub: "những từ gần nghĩa, mức độ mạnh khác nhau",
    body: `
      <p class="lede">Những từ có <b>nghĩa đen</b> (nghĩa trong từ điển) gần nhau có thể khác nhau về mức độ mạnh và cảm xúc.</p>
      <p>${M.SHADES.map(w => `<i>${w}</i>`).join(', ')}: tất cả đều gọi tên một cảm xúc tốt, từ nhẹ đến tràn ngập. Nói bạn “ecstatic” về một chiếc bánh sandwich nghe thật buồn cười; nói bạn “content” sau khi vô địch thì nghe quá bình thản.</p>
      <p>Hãy chọn từ có mức độ mạnh khớp với điều bạn muốn nói. Cảm xúc cũng vậy: <i>thrifty</i> khen ai đó biết tiết kiệm tiền; <i>stingy</i> chê họ vì điều đó.</p>`,
    cam: { target: [ST.scale, -0.6, 0], az: 0, el: 8, dist: 46 }, lit: 'marker', look: {}, scene: 'scale',
    fig: "Từ nhẹ đến mạnh",
  },
  {
    kicker: "9.5 · Lớp 8", title: "Phép loại suy", sub: "mối quan hệ giữa các từ",
    body: `
      <p class="lede"><b>Phép loại suy</b> (analogy) so sánh hai cặp từ có cùng một mối quan hệ. Đọc “A : B :: C : D” là “A đối với B như C đối với D.”</p>
      ${M.ANALOGIES.map(a => `<p><b>${a.a.join(' : ')} :: ${a.b.join(' : ')}</b>: ${a.rel}.</p>`).join('')}
      <p>Để giải, hãy nêu mối quan hệ của cặp đầu thành một câu (“a nest is where a bird lives”), rồi tìm cặp phù hợp với cùng câu đó (“a hive is where a bee lives”). Các mối quan hệ thường gặp: bộ phận và toàn thể, từ trái nghĩa, từ đồng nghĩa, nguyên nhân và kết quả, một dụng cụ và công dụng của nó.</p>`,
    cam: { target: [ST.analogy, 0, 0], az: 0, el: 8, dist: 43 }, lit: 'relation', look: {}, scene: 'analogy',
    fig: "Một mối quan hệ, hai cặp",
  },
];

export const PLATES = {
  sentence: { text: "Câu chứa từ chưa biết.", facts: () => [] },
  clues: { text: "Các manh mối ngữ cảnh: “no rain had fallen.”", facts: () => [['clues', C.clues.map(i => C.words[i]).join(', ')]] },
  unknown: { text: "Từ chưa biết.", facts: s => [['meaning', M.meaningU(M.U(s, 'context')) > 0.5 ? C.meaning : '?']] },
  parts: { text: "Các phần khác của từ: tiền tố, hậu tố, một gốc từ thứ hai.", facts: s => { const b = M.BUILDS[M.buildAt(M.U(s, 'build'))]; return b.parts.map(p => [p[0], `${p[1]} (${p[2]})`]); } },
  wordroot: { text: "Gốc từ: cốt lõi của nghĩa từ.", facts: s => { const b = M.BUILDS[M.buildAt(M.U(s, 'build'))]; return [['word', b.word], ['meaning', b.meaning]]; } },
  portroot: { text: `Gốc từ “${M.ROOT.root}”: ${M.ROOT.means}.`, facts: () => [['words', `${M.FAMILY.length}`]] },
  family: { text: "Các từ được tạo từ gốc từ đó.", facts: () => M.FAMILY.map(f => [f.word, f.gloss]) },
  litword: { text: "Từ đang được đọc.", facts: s => { const f = M.FAMILY[M.famAt(M.U(s, 'tree'))]; return [['word', f.word], ['meaning', f.gloss]]; } },
  shades: { text: "Bốn từ chỉ một cảm xúc tốt, từ yếu nhất đến mạnh nhất.", facts: () => [['scale', M.SHADES.join(' → ')]] },
  marker: { text: "Từ được chọn cho câu.", facts: s => [['word', M.SHADES[Math.round(M.shadeAt(M.U(s, 'scale')))]]] },
  pairone: { text: "Cặp đầu: nó đặt ra mối quan hệ.", facts: s => [['pair', M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))].a.join(' : ')]] },
  pairtwo: { text: "Cặp thứ hai: nó phải có cùng mối quan hệ.", facts: s => [['pair', M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))].b.join(' : ')]] },
  relation: { text: "Mối quan hệ mà cả hai cặp cùng có.", facts: s => [['relationship', M.ANALOGIES[M.anaAt(M.U(s, 'analogy'))].rel]] },
};
