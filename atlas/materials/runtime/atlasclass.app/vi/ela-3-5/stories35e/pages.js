// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The stories come from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const story = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p style="margin: 0 0 .5em">${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const FABLE = story(M.FABLE, "“The Ant and the Grasshopper,” một truyện ngụ ngôn của Aesop, được kể lại cho Atlas");

export const PAGES = [
  {
    kicker: "Chương 2", title: "Đọc truyện", sub: "nhân vật, cốt truyện, chủ đề và ngôi kể",
    body: `
      <p class="lede">Một câu chuyện có các nhân vật, một vấn đề, và những sự kiện dâng lên đến một bước ngoặt. Bên dưới tất cả là một thông điệp về cuộc sống: chủ đề tư tưởng (theme).</p>
      ${FABLE}
      <p>Hình là <b>cốt truyện</b> (plot) của câu chuyện này, được vẽ như một ngọn núi. Mỗi khối là một phần, và khối càng cao thì câu chuyện càng căng thẳng ở đó.</p>`,
    cam: cam('mountain', 11, { az: -8, el: 8, dy: 0.4 }), lit: 'mtClimax', look: {}, scene: 'mountain',
    fig: "Một ngọn núi cốt truyện",
  },
  {
    kicker: "2.1 · Lớp 3–5", title: "Nhân vật", sub: "điều họ làm và nói cho thấy họ là ai",
    body: `
      <p class="lede"><b>Tính cách</b> (traits) của một nhân vật là bên trong họ như thế nào: dũng cảm, ích kỉ, tò mò. Người viết hiếm khi nói thẳng với bạn. Họ cho bạn thấy.</p>
      <p>Hãy xem ba loại bằng chứng: điều nhân vật <b>làm</b>, điều họ <b>nói</b>, và điều họ <b>nghĩ hoặc cảm thấy</b>.</p>
      ${rows(['evidence', "từ câu chuyện"], M.TRAIT.evidence)}
      <p>Cả ba đều chỉ cùng một hướng: Ant <b>${M.TRAIT.trait}</b>. Grasshopper ${M.OTHER.evidence[0]} và hỏi, ${M.OTHER.evidence[1]} Nó <b>${M.OTHER.trait}</b>.</p>
      <p>Rồi hãy hỏi <b>vì sao</b> nhân vật hành động như vậy (động cơ của họ) và hành động của họ đưa câu chuyện đi tiếp như thế nào. Việc Grasshopper chọn ca hát cả mùa hè là điều khiến nó đói vào mùa đông.</p>`,
    cam: cam('traits', 10.5, { az: 6, el: 6, dx: -0.8 }), lit: 'chAnt', look: {}, scene: 'traits',
    fig: "Bằng chứng dựng nên một nhân vật",
  },
  {
    kicker: "2.2 · Lớp 3–5", title: "Cốt truyện", sub: "các sự kiện dâng lên như thế nào",
    body: `
      <p class="lede"><b>Cốt truyện</b> (plot) là chuỗi sự kiện trong một câu chuyện. Mỗi sự kiện dẫn đến sự kiện tiếp theo.</p>
      ${rows(['part', "trong truyện ngụ ngôn"], M.PLOT.map(([a, b]) => [a, b]))}
      <p><b>Cao trào</b> (climax) là bước ngoặt, thời điểm căng thẳng nhất. Ở đây đó là mùa đông, khi Grasshopper không có gì để ăn. Sau nó, câu chuyện hạ dần đến <b>kết thúc</b> (resolution), nơi vấn đề được giải quyết.</p>
      <p>Những câu chuyện dài hơn được chia thành các <b>chương</b>. Mỗi chương xây tiếp trên những chương trước, như mỗi khối xây tiếp trên khối trước.</p>`,
    cam: cam('mountain', 11, { az: 8, el: 6, dy: 0.4 }), lit: 'mtEvents', look: {}, scene: 'mountain',
    fig: "Cốt truyện, từng phần một",
  },
  {
    kicker: "2.3 · Lớp 3–5", title: "Chủ đề tư tưởng và tóm tắt", sub: "bài học nằm dưới các sự kiện",
    body: `
      <p class="lede"><b>Chủ đề tư tưởng</b> (theme) là thông điệp về cuộc sống mà một câu chuyện dạy. <b>Đề tài</b> (topic) chỉ là điều câu chuyện nói về.</p>
      <p>Đề tài ở đây là ${M.TOPIC}. Chủ đề tư tưởng là cả một câu: <b>${M.THEME}</b></p>
      <p>Để tìm chủ đề tư tưởng, hãy nhìn các chi tiết chính và hỏi chúng cộng lại thành bài học gì. Trong hình, ba chi tiết nâng đỡ chủ đề như những cây cột:</p>
      <ul class="rules">${M.DETAILS.map(d => `<li>${d}</li>`).join('')}</ul>
      <p>Một <b>bản tóm tắt</b> (summary) kể những sự kiện quan trọng nhất trong vài câu, theo thứ tự, bằng lời của bạn, không kèm ý kiến của bạn:</p>
      <p><i>${M.SUMMARY}</i></p>`,
    cam: cam('theme', 11, { az: -6, el: 6, dy: 0.4 }), lit: 'thTheme', look: {}, scene: 'theme',
    fig: "Một chủ đề tư tưởng được các chi tiết nâng đỡ",
  },
  {
    kicker: "2.4 · Lớp 3–5", title: "Điểm nhìn", sub: "ai đang kể câu chuyện",
    body: `
      <p class="lede"><b>Người kể chuyện</b> (narrator) là giọng kể câu chuyện. <b>Ngôi kể</b> (point of view) của người kể chuyện định hình điều bạn biết.</p>
      <ul class="rules">
        <li><b>Ngôi thứ nhất</b>: người kể là một nhân vật trong truyện và nói <i>I</i> và <i>me</i>. Bạn chỉ biết điều nhân vật đó biết và cảm thấy.</li>
        <li><b>Ngôi thứ ba</b>: người kể ở ngoài câu chuyện và nói <i>he</i>, <i>she</i> và <i>they</i>. Người kể có thể cho thấy nhiều nhân vật.</li>
      </ul>
      ${story([M.THIRD], "ngôi thứ ba")}
      ${story([M.FIRST], "cùng khoảnh khắc đó ở ngôi thứ nhất, do Grasshopper kể (viết riêng cho Atlas)")}
      <p>Khi Grasshopper kể, lựa chọn của nó nghe có vẻ hợp lí. Vì vậy người đọc phải hỏi: đây là quan điểm của ai? Quan điểm của riêng bạn có thể khác với quan điểm của người kể chuyện hoặc của một nhân vật.</p>`,
    cam: cam('pov', 9.5, { az: 10, el: 10, dy: 0.2 }), lit: 'pvNarrator', look: {}, scene: 'pov',
    fig: "Người kể chuyện ở ngoài, rồi ở trong",
  },
  {
    kicker: "2.5 · Lớp 3–5", title: "Suy luận và bằng chứng", sub: "đọc giữa các dòng",
    body: `
      <p class="lede">Một <b>suy luận</b> (inference) là một phỏng đoán thông minh. Bạn đưa ra nó từ các manh mối trong văn bản cộng với điều bạn đã biết.</p>
      ${story([M.INFER.text], "do Atlas soạn")}
      <p>Văn bản không bao giờ nói con chó bị lạc. Nhưng các manh mối (${M.INFER.clues.join(', ')}) cộng với điều bạn biết (${M.INFER.know}) cho ra: <b>${M.INFER.then}</b></p>
      <p>Khi trả lời một câu hỏi về một câu chuyện, hãy chứng minh câu trả lời. <b>Trích dẫn</b> đúng từng từ trong dấu ngoặc kép, hoặc chỉ ra chi tiết, và giải thích nó ủng hộ câu trả lời của bạn như thế nào.</p>`,
    cam: cam('infer', 13, { az: -6, el: 4, dx: 0.6 }), lit: 'inInference', look: {}, scene: 'infer',
    fig: "Manh mối cộng với điều bạn biết",
  },
  {
    kicker: "2.6 · Lớp 3–5", title: "So sánh các câu chuyện", sub: "giống nhau và khác nhau",
    body: `
      <p class="lede">Hai câu chuyện rất khác nhau có thể có cùng một chủ đề tư tưởng. So sánh chúng cho thấy mỗi câu chuyện làm theo cách riêng của nó.</p>
      ${story(M.SNOW, "“The Snow Day Plan,” viết riêng cho Atlas")}
      <p>Hình phân loại hai câu chuyện trong một biểu đồ Venn. Phần giao nhau chứa điều cả hai cùng có.</p>
      ${rows(['', "truyện ngụ ngôn", "The Snow Day Plan"], [['characters', "Ant và Grasshopper", "Ava và Max"], ['setting', "một cánh đồng, từ mùa hè đến mùa đông", "một ngôi nhà, vào một đêm bão"], ["loại truyện", "truyện ngụ ngôn (động vật biết nói)", "truyện hiện thực"], ['theme', M.THEME, M.THEME]])}
      <p>Hãy so sánh các câu chuyện qua nhân vật, bối cảnh, cốt truyện và chủ đề tư tưởng. Truyện ngụ ngôn, thần thoại và truyện dân gian từ nhiều nền văn hóa thường dạy những bài học giống nhau.</p>`,
    cam: cam('compare', 10, { az: 6, el: 4 }), lit: 'cmShared', look: {}, scene: 'compare',
    fig: "Hai câu chuyện, một chủ đề tư tưởng",
  },
];

export const PLATES = {
  mtEvents: { text: "Mỗi khối là một phần của cốt truyện; chiều cao của nó là độ căng thẳng của câu chuyện ở đó.", facts: () => M.PLOT.map(([a, b]) => [a, b]) },
  mtClimax: { text: "Bước ngoặt: khối cao nhất.", facts: () => [['climax', M.PLOT[M.CLIMAX][1]]] },
  mtReader: { text: "Người đọc đi qua các sự kiện theo thứ tự.", facts: s => [["hiện ở", M.PLOT[Math.round(M.walk2(s.c))][0]]] },
  chText: { text: "Những dòng trong truyện cho thấy tính cách của Ant.", facts: () => M.TRAIT.evidence },
  chAnt: { text: `${M.TRAIT.who}: ${M.TRAIT.trait}.`, facts: () => [['trait', M.TRAIT.trait], ["được thể hiện bởi", "hành động và lời nói"]] },
  chOther: { text: `${M.OTHER.who}: ${M.OTHER.trait}.`, facts: () => [['trait', M.OTHER.trait], ["được thể hiện bởi", M.OTHER.evidence[0]]] },
  chEvidence: { text: "Mỗi bằng chứng mang một phần tính cách đến cho nhân vật.", facts: () => [['kinds', "làm, nói, nghĩ hoặc cảm thấy"]] },
  thDetails: { text: "Các chi tiết chính của câu chuyện.", facts: () => M.DETAILS.map((d, i) => [`detail ${i + 1}`, d]) },
  thTheme: { text: "Bài học mà các chi tiết cộng lại thành.", facts: () => [['theme', M.THEME], ['topic', M.TOPIC]] },
  pvStory: { text: "Thế giới của câu chuyện và các nhân vật của nó.", facts: () => [['characters', "Ant, Grasshopper"]] },
  pvNarrator: { text: "Giọng kể câu chuyện.", facts: s => [["điểm nhìn", M.pov4(s.c) > 0.5 ? "ngôi thứ nhất (I)" : "ngôi thứ ba (he, she)"]] },
  inClues: { text: "Điều văn bản cho bạn biết.", facts: () => M.INFER.clues.map((c, i) => [`clue ${i + 1}`, c]) },
  inKnow: { text: "Điều bạn đã biết từ cuộc sống.", facts: () => [["tôi biết", M.INFER.know]] },
  inInference: { text: "Manh mối cộng với điều bạn biết.", facts: () => [['inference', M.INFER.then]] },
  cmFable: { text: "Truyện ngụ ngôn.", facts: () => M.VENN.a.map((t, i) => [['characters', 'setting', 'kind'][i], t]) },
  cmSnow: { text: "Truyện hiện thực.", facts: () => M.VENN.b.map((t, i) => [['characters', 'setting', 'kind'][i], t]) },
  cmShared: { text: "Điều cả hai câu chuyện cùng có.", facts: () => M.VENN.both.map((t, i) => [`shared ${i + 1}`, t]) },
};
