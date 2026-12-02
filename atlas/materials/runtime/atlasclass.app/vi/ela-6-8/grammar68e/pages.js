// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every example sentence comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const [dep, ind] = M.CLAUSES;

export const PAGES = [
  {
    kicker: "Chương 8", title: "Ngữ pháp và câu", sub: "các câu được xây dựng như thế nào",
    body: `
      <p class="lede">Ngữ pháp là tập hợp các mẫu biến các từ thành câu. Biết các mẫu ấy giúp bạn xây câu một cách có chủ ý thay vì ngẫu nhiên.</p>
      <p>Chương này tách câu ra từng phần: thành mệnh đề, thành các loại câu, thành những việc mà từ ngữ trong câu làm. Hình bắt đầu với một câu:</p>
      ${q(M.SENTENCE)}`,
    cam: { target: [ST.clause, -0.4, 0], az: 0, el: 8, dist: 64 }, lit: 'independent', look: {}, scene: 'clause',
    fig: "Một câu, hai mệnh đề",
  },
  {
    kicker: "8.1 · Lớp 7", title: "Cụm từ và mệnh đề", sub: "những nhóm từ, có và không có chủ ngữ và động từ",
    body: `
      <p class="lede">Một <b>mệnh đề</b> (clause) là một nhóm từ có chủ ngữ và động từ. Một <b>cụm từ</b> (phrase) là một nhóm từ không có cặp đó.</p>
      <p>“${M.SENTENCE}” có hai mệnh đề. “${ind.text}” là một <b>mệnh đề độc lập</b>: ${ind.why}. “${dep.text}” là một <b>mệnh đề phụ thuộc</b>: ${dep.why}. Những từ như <i>when, because, although, if</i> và <i>since</i> mở đầu mệnh đề phụ thuộc.</p>
      <p>Cụm từ thêm chi tiết nhưng không thể tạo thành một câu: ${M.PHRASES.map(p => `“${p}”`).join(', ')}. Một mệnh đề phụ thuộc đứng một mình là một <b>câu thiếu</b> (fragment): “When the bell rang.” Hãy nối nó với một mệnh đề độc lập.</p>`,
    cam: { target: [ST.clause, -0.4, 0], az: -6, el: 10, dist: 58 }, lit: 'pairs', look: {}, scene: 'clause',
    fig: "Chủ ngữ được nối với động từ",
  },
  {
    kicker: "8.2 · Lớp 7", title: "Bốn loại câu", sub: "câu đơn, câu ghép, câu phức, câu ghép phức",
    body: `
      <p class="lede">Câu được gọi tên theo các mệnh đề mà nó chứa.</p>
      <table class="data"><tr><th>loại</th><th>mệnh đề</th><th>ví dụ</th></tr>${M.TYPES.map(t => `<tr><td>${t.name}</td><td>${t.parts.map(p => p === 'I' ? 'independent' : 'dependent').join(' + ')}</td><td>${t.ex}</td></tr>`).join('')}</table>
      <p>Hãy nối hai mệnh đề độc lập bằng dấu phẩy và một liên từ kết hợp (<i>${M.FANBOYS.join(', ')}</i>), hoặc bằng dấu chấm phẩy. Nối chúng chỉ bằng dấu phẩy tạo ra một <b>lỗi nối câu bằng dấu phẩy</b> (comma splice). Trộn bốn loại câu làm bài viết dễ đọc hơn và cho bạn thể hiện các ý liên hệ với nhau thế nào.</p>`,
    cam: { target: [ST.types - 1.4, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'typeshown', look: {}, scene: 'types',
    fig: "Các câu theo mệnh đề của chúng",
  },
  {
    kicker: "8.3 · Lớp 8", title: "Dạng động từ biến đổi", sub: "danh động từ, phân từ và động từ nguyên mẫu có to",
    body: `
      <p class="lede">Một <b>dạng động từ biến đổi</b> (verbal) là một dạng của động từ được dùng như một loại từ khác.</p>
      ${M.VERBALS.map(v => `<p>Một <b>${v.name}</b> (“${v.form}”) có chức năng là ${v.job}: ${v.ex}</p>`).join('')}
      <p>Danh động từ và phân từ hiện tại trông giống nhau (cả hai đều kết thúc bằng <i>-ing</i>). Hãy phân biệt chúng bằng chức năng: danh động từ gọi tên một vật (“Swimming is…”); phân từ miêu tả một danh từ (“the swimming dog”).</p>`,
    cam: { target: [ST.verbals, -0.4, 0], az: 0, el: 6, dist: 53 }, lit: 'verbal', look: {}, scene: 'verbals',
    fig: "Một động từ, ba chức năng",
  },
  {
    kicker: "8.4 · Lớp 8", title: "Thể chủ động và thể bị động", sub: "ai làm hành động, và ai đứng đầu",
    body: `
      <p class="lede">Ở <b>thể chủ động</b> (active voice) chủ ngữ làm hành động. Ở <b>thể bị động</b> (passive voice) chủ ngữ nhận hành động.</p>
      ${q(`Active: ${M.ACTIVE.join(' ')}`)}${q(`Passive: ${M.PASSIVE.join(' ')}`)}
      <p>Thể bị động dùng một dạng của <i>be</i> cộng với một phân từ quá khứ (<i>was chased</i>), và người làm hành động chuyển sang cụm “by”, hoặc biến mất: “The window was broken.” Do ai?</p>
      <p>Thể chủ động thường rõ hơn và mạnh hơn. Hãy dùng thể bị động khi người làm hành động không được biết hoặc không quan trọng (“The museum was built in 1902”) hoặc khi bạn muốn người đọc tập trung vào vật chịu tác động.</p>`,
    cam: { target: [ST.voice, 0.4, 0], az: 0, el: 10, dist: 42 }, lit: 'doer', look: {}, scene: 'voice',
    fig: "Người làm hành động chuyển chỗ",
  },
  {
    kicker: "8.5 · Lớp 7", title: "Từ bổ nghĩa đặt sai chỗ", sub: "những từ miêu tả ở sai vị trí",
    body: `
      <p class="lede">Một <b>từ bổ nghĩa</b> (modifier) miêu tả một từ khác. Hãy đặt nó cạnh từ mà nó miêu tả, nếu không câu sẽ nói điều bạn không có ý nói.</p>
      ${q(`${M.WRONG.join(' ')}`)}
      <p>Ở đây, “driving to school” nằm cạnh “a deer,” nên con nai có vẻ đang lái xe. Hãy chuyển nó đến cạnh người đã lái xe:</p>
      ${q(`${M.RIGHT.join(' ')}`)}
      <p>Một <b>từ bổ nghĩa bị treo</b> (dangling modifier) không có gì trong câu để nó miêu tả cả: “Walking home, the rain started.” (Cơn mưa không đi bộ.) Hãy sửa bằng cách nêu rõ ai làm: “Walking home, I got caught in the rain.”</p>`,
    cam: { target: [ST.modifier, 0.4, 0], az: 0, el: 10, dist: 42 }, lit: 'modifier', look: {}, scene: 'modifier',
    fig: "Chuyển từ bổ nghĩa",
  },
];

export const PLATES = {
  dependent: { text: "Mệnh đề phụ thuộc: có chủ ngữ và động từ, nhưng không phải một ý trọn vẹn.", facts: () => [['clause', dep.text]] },
  independent: { text: "Mệnh đề độc lập: một ý trọn vẹn.", facts: () => [['clause', ind.text]] },
  pairs: { text: "Chủ ngữ của mỗi mệnh đề được nối với động từ của nó.", facts: () => [['dependent', "bell / rang"], ['independent', "students / left"]] },
  clauses: { text: "Các khối mệnh đề: khối cao là độc lập, khối thấp là phụ thuộc.", facts: () => M.TYPES.map(t => [t.name, t.parts.map(p => p === 'I' ? 'independent' : 'dependent').join(' + ')]) },
  typeshown: { text: "Loại câu đang được hiển thị.", facts: s => { const t = M.TYPES[M.typeAt(M.U(s, 'types'))]; return [['type', t.name], ['example', t.ex]]; } },
  verb: { text: `Động từ “${M.VERB}”.`, facts: () => [] },
  jobs: { text: "Ba chức năng mà một dạng động từ biến đổi có thể làm.", facts: () => M.VERBALS.map(v => [v.name, v.job]) },
  verbal: { text: "Động từ, ở dạng đảm nhiệm chức năng đó.", facts: s => { const v = M.VERBALS[M.verbalAt(M.U(s, 'verbals'))]; return [['verbal', v.name], ['form', v.form]]; } },
  doer: { text: "Người làm hành động: con chó.", facts: s => [['voice', M.voiceU(M.U(s, 'voice')) > 0.5 ? 'passive' : 'active']] },
  receiver: { text: "Vật nhận hành động: quả bóng.", facts: () => [] },
  verbpart: { text: "Động từ: “chased” ở thể chủ động, “was chased” ở thể bị động.", facts: () => [] },
  words: { text: "Phần còn lại của câu.", facts: () => [] },
  modifier: { text: "Từ bổ nghĩa “driving to school”.", facts: s => [['describes', M.fixU(M.U(s, 'modifier')) > 0.5 ? "I (đúng)" : "a deer (sai)"]] },
  target: { text: "Từ mà từ bổ nghĩa gắn vào.", facts: () => [] },
};
