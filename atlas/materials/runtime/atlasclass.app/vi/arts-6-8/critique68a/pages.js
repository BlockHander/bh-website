// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every fact and date comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WORK;
const wave = { text: "Con sóng: mô hình giấy về bố cục của bức tranh khắc, đã được đơn giản hóa.", facts: () => [['color', "Xanh Prussian"], ['shape', "một ngọn sóng cuộn với bọt trắng như móng vuốt"]] };
const boats = { text: `${M.BOATS} chiếc thuyền dài, hẹp, được chèo hết sức qua các con sóng.`, facts: () => [['boats', `${M.BOATS}`]] };
const fuji = { text: "Núi Phú Sĩ: chủ đề của cả loạt tranh, và là thứ nhỏ nhất trong bức tranh.", facts: () => [["kích thước trong tranh", 'small'], ['place', "ở giữa, dưới phần sóng cuộn"]] };

export const PAGES = [
  {
    kicker: "Chương 4", title: "Nghệ thuật qua các nền văn hóa và thời đại", sub: "cách nhìn, bàn luận và đánh giá bất kì tác phẩm nghệ thuật nào",
    body: `
      <p class="lede">Con người ở mọi nền văn hóa và mọi thời đại đều làm ra nghệ thuật. Nhìn kĩ nó, và diễn đạt điều mình thấy thành lời, là một kĩ năng bạn có thể học.</p>
      <p>Các nhà phê bình nghệ thuật thường làm việc theo bốn bước, luôn theo thứ tự này:</p>
      ${tbl(['step', "câu hỏi", "bạn làm gì"], M.STEPS.map(([k, q, d], i) => [`${i + 1}. ${k}`, q, d]))}
      <p>Thứ tự rất quan trọng. Nếu bạn đánh giá trước (“I don’t like it”), bạn sẽ ngừng quan sát. Mô tả và phân tích trước sẽ cho bạn bằng chứng, nên nhận định của bạn không chỉ là một cảm giác.</p>
      <p>Chương này đi qua cả bốn bước trên một bức tranh khắc nổi tiếng của Nhật Bản, rồi đặt nó cạnh nghệ thuật của những nơi và thời đại khác.</p>`,
    cam: cam('steps', 46, { dy: 4, el: 8 }), lit: 'step_describe', look: {}, scene: 'steps',
    fig: "Bốn bước",
  },
  {
    kicker: '4.1', title: "Mô tả", sub: "có gì ở đó, và không có gì khác",
    body: `
      <p class="lede">Tác phẩm: <b>${W.title}</b>, thường được gọi là <b>${W.nick}</b>, của ${W.artist}, ${W.date}.</p>
      <p>Để <b>mô tả</b>, chỉ liệt kê những gì ai cũng có thể thấy. Chưa có ý kiến nào cả.</p>
      ${tbl(["bạn thấy", 'details'], M.SEE)}
      <p>Hãy chú ý kích thước: khoảng ${W.cm[0]} nhân ${W.cm[1]} cm, lớn hơn một tờ giấy vở. Nó được làm ra để in nhiều lần và bán rẻ, chứ không phải để treo đơn độc trong một bảo tàng.</p>
      <p>Hình này là một mô hình giấy đơn giản hóa về bố cục của bức tranh khắc, không phải bản thân bức tranh.</p>`,
    cam: cam('wave', 40, { dy: 3, el: 6 }), lit: 'wave1', look: {}, scene: 'wave',
    fig: "The Great Wave, như một mô hình giấy",
  },
  {
    kicker: '4.2', title: "Phân tích", sub: "cách các yếu tố và nguyên lí được sử dụng",
    body: `
      <p class="lede">Để <b>phân tích</b>, hãy giải thích tác phẩm được tổ chức như thế nào, bằng những từ của Chương 1.</p>
      <ul class="rules"><li><b>Chuyển động:</b> mắt đi lên theo con sóng, vòng quanh ngọn sóng cuộn như móng vuốt, rồi rơi xuống núi Phú Sĩ.</li><li><b>Tỉ lệ và tương phản:</b> con sóng khổng lồ đối lập với những chiếc thuyền bé xíu và ngọn núi bé xíu.</li><li><b>Điểm nhấn:</b> núi Phú Sĩ nhỏ, nhưng nằm gần trung tâm, được đóng khung trong khoảng trống dưới ngọn sóng cuộn.</li><li><b>Lặp lại:</b> con sóng nhỏ phía trước có đỉnh hình giống núi Phú Sĩ, một tiếng vang nối hai thứ lại với nhau.</li><li><b>Màu sắc:</b> một bảng màu giới hạn các sắc lam, làm thống nhất bức tranh.</li></ul>
      <p>Mỗi ý gọi tên một yếu tố hoặc nguyên lí và nói nó ở đâu. Chính điều đó làm nên một bài phân tích, chứ không chỉ là thích hay không thích.</p>`,
    cam: cam('path', 40, { dy: 3, el: 6 }), lit: 'eyepath', look: {}, scene: 'path',
    fig: "Con đường mắt đi theo",
  },
  {
    kicker: '4.3', title: "Diễn giải", sub: "ý nghĩa, và bối cảnh giải thích cho nó",
    body: `
      <p class="lede">Để <b>diễn giải</b>, hãy nói tác phẩm có ý nghĩa gì hoặc gợi cảm giác gì, và chứng minh bằng bằng chứng từ hai bước đầu.</p>
      <p>Một cách diễn giải: biển cả to lớn và nguy hiểm, những người trên thuyền nhỏ bé và đang vật lộn, còn núi Phú Sĩ đứng yên bình, tĩnh lặng ở phía xa tất cả. Sức mạnh của thiên nhiên, đối lập với một thứ bền vững mãi.</p>
      <p><b>Bối cảnh</b>, tức những sự việc về thời gian, địa điểm và lí do tác phẩm được làm ra, có thể làm cách diễn giải vững hơn. Nhưng chỉ một số sự việc là <b>liên quan</b>:</p>
      ${tbl(['fact', "giúp giải thích nó?"], M.CONTEXT.map(([t, r]) => [t, r ? 'yes' : 'no']))}
      <p>Hokusai khoảng ${M.AGE[0]} tuổi khi làm ra nó, và sống ở ${W.place}.</p>`,
    cam: cam('context', 48, { dy: 3, el: 10 }), lit: 'cards', look: {}, scene: 'context',
    fig: "Phân loại bối cảnh liên quan",
  },
  {
    kicker: '4.4', title: "Đánh giá", sub: "một nhận định dựa trên tiêu chí",
    body: `
      <p class="lede">Để <b>đánh giá</b>, hãy quyết định tác phẩm có thành công hay không, và nói vì sao. Những nhận định tốt dùng <b>tiêu chí</b>: các chuẩn mực bạn dùng để đo.</p>
      ${tbl(['criterion', "câu hỏi"], [['composition', "Các phần có phối hợp với nhau để dẫn mắt người xem không?"], ['craftsmanship', "Nó có được làm bằng kĩ năng và sự cẩn thận không?"], ['expression', "Nó có khiến bạn cảm thấy hay nghĩ điều gì không?"], ['originality', "Nó có phải một ý tưởng mới hoặc một cách thể hiện ý tưởng mới mẻ không?"]])}
      <p>Các thanh cho thấy điểm đánh giá của một người xem, trên ${M.MAXR}, như một ví dụ; một người xem khác có thể cân nhắc khác đi. Điều làm cho một nhận định vững không phải là điểm số, mà là mỗi điểm đánh giá đều dẫn về bằng chứng.</p>
      <p>Bạn cũng có thể đánh giá tác phẩm của chính mình theo cách này, đó là cách các nghệ sĩ chỉnh sửa.</p>`,
    cam: cam('judge', 36, { dy: 2.6 }), lit: 'ratings', look: {}, scene: 'judge',
    fig: "Bốn tiêu chí, được chấm điểm",
  },
  {
    kicker: '4.5', title: "Qua các nền văn hóa và thời đại", sub: "nghệ thuật cho ta biết điều gì về những người làm ra nó",
    body: `
      <p class="lede">Nghệ thuật cho thấy con người đã sống như thế nào và coi trọng điều gì. Bốn bước đó áp dụng được cho nghệ thuật ở bất kì nơi nào và thời đại nào.</p>
      ${tbl(['work', 'where', 'when'], M.TIMELINE.map(([, n, p, d]) => [n, p, d]))}
      <p>Dòng thời gian xếp chúng theo thứ tự, cũ nhất trước. Nó không theo tỉ lệ: riêng khoảng cách từ Lascaux đến kim tự tháp đã hơn 12,000 năm.</p>
      <p>Mỗi tác phẩm đáp ứng những nhu cầu khác nhau: một ngôi mộ cho một vị vua, một ngôi đền cho một nữ thần, một bức tranh khắc mà ai cũng mua được. Hỏi “ai làm ra nó, và làm cho ai?” là một phần của việc diễn giải nó. Nghệ thuật cũng đi xa: các bức tranh khắc Nhật Bản như ${W.nick} được các họa sĩ châu Âu sưu tầm vào cuối những năm 1800, và Vincent van Gogh đã sao chép một số bức.</p>`,
    cam: cam('time', 70, { dy: 2.6, el: 8 }), lit: 'works', look: {}, scene: 'time',
    fig: "Dòng thời gian các tác phẩm",
  },
];

export const PLATES = {
  ...Object.fromEntries(M.STEPS.map(([k, q, d], i) => [`step_${k}`, { text: `Bước ${i + 1}, ${k}: ${q}`, facts: () => [['you', d]] }])),
  wave1: wave, wave2: wave, boats1: boats, boats2: boats, fuji1: fuji, fuji2: fuji,
  eyepath: { text: "Con đường mắt đi theo, do đường cong của con sóng tạo ra.", facts: () => [['from', "chân trái của con sóng"], ['to', "Núi Phú Sĩ"]] },
  frame: { text: "Khoảng trống dưới ngọn sóng cuộn hoạt động như một khung bao quanh núi Phú Sĩ.", facts: () => [['frames', "Núi Phú Sĩ"]] },
  trays: { text: "Hai khay: bối cảnh giúp giải thích ý nghĩa, và bối cảnh không giúp được.", facts: () => [['relevant', `${M.CONTEXT.filter(x => x[1]).length}`], ["không liên quan", `${M.CONTEXT.filter(x => !x[1]).length}`]] },
  cards: { text: "Các sự việc về tác phẩm, được phân loại từng cái một.", facts: s => { const [t, r] = M.CONTEXT[M.contextAt(s).k]; return [['fact', t], ['relevant', r ? 'yes' : 'no']]; } },
  criteria: { text: `Bốn tiêu chí, mỗi tiêu chí là một thang trên ${M.MAXR}.`, facts: () => M.CRITERIA.map(([n]) => [n, `trên ${M.MAXR}`]) },
  ratings: { text: "Điểm đánh giá của một người xem, như một ví dụ về nhận định có tiêu chí.", facts: () => M.CRITERIA.map(([n, v]) => [n, `${v}`]) },
  timeline: { text: "Một dòng thời gian từ khoảng 17,000 năm trước đến năm 1889, theo thứ tự nhưng không theo tỉ lệ.", facts: () => [['works', `${M.TIMELINE.length}`]] },
  works: { text: "Sáu tác phẩm từ sáu nền văn hóa.", facts: s => { const [, n, p, d] = M.TIMELINE[M.timeAt(s).k]; return [['work', n], ['where', p], ['when', d]]; } },
};
