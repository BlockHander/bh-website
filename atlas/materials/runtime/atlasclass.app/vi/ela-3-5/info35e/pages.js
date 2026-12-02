// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The articles come from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const text = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${[].concat(paras).map(p => `<p style="margin: 0 0 .5em">${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;

export const PAGES = [
  {
    kicker: "Chương 4", title: "Đọc văn bản thông tin", sub: "ý chính, cấu trúc, bằng chứng và các bài tường thuật",
    body: `
      <p class="lede">Văn bản thông tin dạy các sự kiện về thế giới thực: bài báo, sách giáo khoa, trang web, hướng dẫn cách làm.</p>
      ${text(M.BEES.join(' '), "“The Busy Hive,” được viết cho Atlas")}
      <p>Mỗi bài viết hay được xây quanh một <b>ý chính</b>, được nâng đỡ bởi các <b>chi tiết chính</b>, như mặt bàn trên các chân bàn. Đó là hình vẽ này.</p>`,
    cam: cam('table', 11, { az: -8, el: 8, dy: 0.6 }), lit: 'mnIdea', look: {}, scene: 'table',
    fig: "Một ý chính trên các chi tiết chính của nó",
  },
  {
    kicker: "4.1 · Lớp 3–5", title: "Ý chính và chi tiết chính", sub: "nó chủ yếu nói về điều gì",
    body: `
      <p class="lede"><b>Ý chính</b> là điểm quan trọng nhất mà một văn bản nêu ra về chủ đề của nó. <b>Chi tiết chính</b> làm chỗ dựa cho nó.</p>
      <p>Chủ đề của “The Busy Hive” là loài ong mật. Ý chính là: <b>${M.MAIN}</b></p>
      <ul class="rules">${M.KEY.map(k => `<li>${k}</li>`).join('')}</ul>
      <p>Không phải chi tiết nào cũng là chi tiết chính. “${M.BEES[4]}” rất thú vị, nhưng bỏ nó đi thì ý chính vẫn đứng vững. Trong hình, nó trôi đi.</p>
      <p>Để tìm ý chính, hãy hỏi: phần lớn các câu cho tôi biết điều gì về chủ đề? Hãy xem tiêu đề, câu đầu tiên và câu cuối cùng.</p>`,
    cam: cam('table', 11, { az: 8, el: 6, dy: 0.6 }), lit: 'mnDetails', look: {}, scene: 'table',
    fig: "Các chi tiết chính nâng đỡ ý chính",
  },
  {
    kicker: "4.2 · Lớp 3–4", title: "Các thành phần của văn bản", sub: "giúp ích ngoài các từ ngữ",
    body: `
      <p class="lede"><b>Các thành phần của văn bản</b> là những phần của một trang giúp bạn tìm và hiểu thông tin.</p>
      ${rows(['feature', "tác dụng"], [...M.FEATURES, ...M.MORE_FEATURES])}
      <p>Trước khi đọc, hãy xem lướt các thành phần để biết văn bản sẽ nói về những gì. Sau khi đọc, hãy dùng chúng để tìm nhanh một sự kiện.</p>
      <p>Tranh ảnh, sơ đồ, bản đồ và biểu đồ cho thông tin mà các từ ngữ không có. Hãy đọc chúng cẩn thận như các câu văn.</p>`,
    cam: cam('features', 10.5, { az: -6, el: 4, dx: 1.2 }), lit: 'ftFeatures', look: {}, scene: 'features',
    fig: "Các thành phần của một trang",
  },
  {
    kicker: "4.3 · Lớp 4–5", title: "Cấu trúc văn bản", sub: "văn bản được tổ chức như thế nào",
    body: `
      <p class="lede">Người viết tổ chức thông tin theo những mẫu gọi là <b>cấu trúc văn bản</b>. <b>Từ tín hiệu</b> cho biết mỗi cấu trúc.</p>
      ${rows(['structure', "điều đó cho thấy", "từ tín hiệu"], M.STRUCT)}
      <p>“The Busy Hive” là một bài miêu tả: nó nêu các sự kiện về một chủ đề. Một công thức nấu ăn là một trình tự. Một bài viết về lí do sông bị lũ là nguyên nhân và kết quả.</p>
      <p>Biết cấu trúc giúp bạn ghi chú. Một trình tự được ghi thành danh sách đánh số; một sự so sánh được ghi vào sơ đồ Venn.</p>`,
    cam: cam('structure', 17, { az: 6, el: 6, dy: 0.2 }), lit: 'srShapes', look: {}, scene: 'structure',
    fig: "Năm cách tổ chức",
  },
  {
    kicker: "4.4 · Lớp 3–5", title: "Nguyên nhân và hệ quả", sub: "giải thích như thế nào và vì sao",
    body: `
      <p class="lede"><b>Nguyên nhân</b> là lí do một việc xảy ra. <b>Kết quả</b> là điều xảy ra. Thường thì mỗi kết quả trở thành nguyên nhân của việc kế tiếp.</p>
      ${text("The sun heats the water in a lake, so some of it evaporates and becomes vapor. The vapor rises and cools. As a result, it condenses into tiny drops that form clouds. When the drops grow too heavy, they fall as rain.", "“Where Rain Comes From,” được viết cho Atlas")}
      <p>Hình vẽ làm đổ các bước như những quân domino:</p>
      <ul class="rules">${M.CHAIN.map((t, i) => `<li>${i + 1}. ${t}</li>`).join('')}</ul>
      <p>Khi bạn giải thích một quá trình khoa học hoặc một thời kì lịch sử, hãy dùng các từ <i>because</i>, <i>so</i> và <i>as a result</i> để chỉ cái gì gây ra cái gì.</p>`,
    cam: cam('domino', 12, { az: -10, el: 8, dy: 0.6 }), lit: 'dmChain', look: {}, scene: 'domino',
    fig: "Mỗi kết quả gây ra việc kế tiếp",
  },
  {
    kicker: "4.5 · Lớp 3–5", title: "Lí lẽ và bằng chứng", sub: "tác giả ủng hộ một luận điểm như thế nào",
    body: `
      <p class="lede">Tác giả nêu <b>luận điểm</b>, và ủng hộ chúng bằng các <b>lí lẽ</b>. Lí lẽ tốt dựa trên <b>bằng chứng</b>: sự kiện, con số, ví dụ.</p>
      <p>Luận điểm: <b>${M.POINT}</b></p>
      ${rows(['reason', 'evidence'], M.REASONS.map(r => [r.reason, r.evidence ?? "<i>không có</i>"]))}
      <p>Lí lẽ thứ ba không có bằng chứng, nên nó yếu. Trong hình, cột trụ của nó lung lay.</p>
      <p>Khi đọc, hãy hỏi: tác giả đưa ra những lí lẽ nào, và bằng chứng nào chống đỡ cho từng lí lẽ? Một lí lẽ không có sự kiện nào đứng sau chỉ là một ý kiến.</p>`,
    cam: cam('support', 11.5, { az: 6, el: 6, dy: 0.4 }), lit: 'spEvidence', look: {}, scene: 'support',
    fig: "Một luận điểm trên các lí lẽ và bằng chứng",
  },
  {
    kicker: "4.6 · Lớp 4–5", title: "Bài tường thuật trực tiếp và gián tiếp", sub: "ai đã có mặt",
    body: `
      <p class="lede"><b>Bài tường thuật trực tiếp</b> do một người đã có mặt viết. <b>Bài tường thuật gián tiếp</b> do một người biết về việc đó sau này viết.</p>
      ${text(M.FIRST, "trực tiếp: một trang nhật kí, được viết cho Atlas")}
      ${text(M.SECOND, "gián tiếp: một bài báo, được viết cho Atlas")}
      ${rows(['', 'firsthand', 'secondhand'], [['uses', "<i>I</i>, <i>we</i>", "<i>he</i>, <i>she</i>, <i>they</i>"], ['gives', "cảm xúc và giác quan", "sự kiện, con số, ngày tháng"], ['from', "kí ức về việc đã có mặt", "hồ sơ, phỏng vấn, nghiên cứu"]])}
      <p>Hãy đọc cả hai để có bức tranh đầy đủ. Chỉ có bạn gái cho bạn biết cảm giác ra sao; chỉ có phóng viên cho bạn biết nó tốn bao nhiêu. Ghép hai văn bản lại giúp bạn viết hoặc nói về một chủ đề với nhiều hiểu biết hơn.</p>`,
    cam: cam('accounts', 11, { az: 8, el: 8, dx: 1, dy: 0.4 }), lit: 'acFirst', look: {}, scene: 'accounts',
    fig: "Một người đã có mặt, một người không",
  },
];

export const PLATES = {
  mnIdea: { text: "Ý chính: toàn bộ văn bản chủ yếu nói về điều gì.", facts: () => [["ý chính", M.MAIN]] },
  mnDetails: { text: "Các chi tiết chính nâng đỡ ý chính.", facts: () => M.KEY.map((k, i) => [`detail ${i + 1}`, k]) },
  mnExtra: { text: "Thú vị, nhưng ý chính vẫn đứng vững khi thiếu nó.", facts: () => [['detail', M.EXTRA]] },
  ftPage: { text: "Một trang của bài báo: các dòng là phần chữ của nó.", facts: () => [['features', String(M.FEATURES.length)]] },
  ftFeatures: { text: "Các đặc điểm của trang, được làm sáng lên từng cái một.", facts: s => [['feature', M.FEATURES[M.feat2(s.c)][0]], ['does', M.FEATURES[M.feat2(s.c)][1]]] },
  srShapes: { text: "Năm kiểu cấu trúc, mỗi kiểu là một hình dạng: mô tả, trình tự, so sánh và đối chiếu, nguyên nhân và kết quả, vấn đề và giải pháp.", facts: s => [['structure', M.STRUCT[M.struct3(s.c)][0]], ["từ tín hiệu", M.STRUCT[M.struct3(s.c)][2]]] },
  dmChain: { text: "Mỗi quân domino là một bước; mỗi quân đổ làm quân kế tiếp đổ theo.", facts: () => M.CHAIN.map((t, i) => [`step ${i + 1}`, t]) },
  spPoint: { text: "Ý chính của tác giả.", facts: () => [['point', M.POINT]] },
  spReasons: { text: "Các lí do ủng hộ ý chính.", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.reason]) },
  spEvidence: { text: "Các sự kiện nằm dưới các lí do.", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.evidence ?? "không có bằng chứng"]) },
  acEvent: { text: "Điều đã xảy ra: cây cầu được khánh thành.", facts: () => [['event', "cầu Riverside được khánh thành"]] },
  acFirst: { text: "Nhân chứng: cô ấy đã có mặt ở đó.", facts: () => [['account', 'firsthand'], ['writer', M.ACCOUNTS.first]] },
  acSecond: { text: "Phóng viên: biết về việc đó sau này.", facts: () => [['account', 'secondhand'], ['writer', M.ACCOUNTS.second]] },
};
