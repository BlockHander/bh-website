// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const TEN = { target: [ST.ten, 2.0, 0.4], az: 0, el: 12, dist: 56 };
const group = g => M.TEN.filter(t => t[2] === g);

export const PAGES = [
  {
    kicker: "Chương 5", title: "Tuyên ngôn Nhân quyền và quyền công dân", sub: "các quyền, và cách giữ gìn chúng",
    body: `
      <p class="lede">Mười tu chính án đầu tiên của Hiến pháp được gọi là <b>Tuyên ngôn Nhân quyền</b>. Chúng liệt kê những quyền tự do mà chính phủ không được lấy đi.</p>
      <p>Mỗi tấm bảng trong hình là một tu chính án, được đọc lần lượt. Hiến pháp nói chính phủ vận hành thế nào; Tuyên ngôn Nhân quyền nói chính phủ không được làm gì với người dân.</p>
      <p>Chương này đọc mười tu chính án đó, cho thấy một tu chính án được thêm vào thế nào, và hỏi làm công dân nghĩa là gì, với các quyền và trách nhiệm.</p>`,
    cam: TEN, lit: 'first', look: { first: 1, accused: 1, other: 1 }, scene: 'ten',
    fig: "Mười tu chính án",
  },
  {
    kicker: '5.1', title: "Thêm một Tuyên ngôn Nhân quyền", sub: '1789–1791',
    body: `
      <p class="lede">Phái Phản Liên bang đã đòi có một tuyên ngôn nhân quyền. Phái Liên bang hứa sẽ có để giành được sự phê chuẩn, và đã giữ lời.</p>
      <p>Năm 1789, trong kì họp đầu tiên của Quốc hội, <b>James Madison</b> soạn các tu chính án dựa trên hiến pháp các bang và Tuyên ngôn Nhân quyền của Virginia. Vào ${M.BOR.passed}, Quốc hội gửi ${M.BOR.proposed} tu chính án đến các bang.</p>
      <p>Lúc đó có ${M.BOR.states} bang, nên ba phần tư trong số đó, tức ${M.needOf(M.BOR.states, 3 / 4)}, phải phê chuẩn. Vào ${M.BOR.ratified}, ${M.BOR.kept} tu chính án trở thành Tuyên ngôn Nhân quyền đã được phê chuẩn. (Một trong hai tu chính án còn lại cuối cùng được phê chuẩn năm 1992, là Tu chính án thứ 27.)</p>
      <p>Lúc đầu, Tuyên ngôn Nhân quyền chỉ hạn chế chính quyền quốc gia. Sau Nội chiến, Tu chính án thứ Mười bốn nói rằng không bang nào được tước đoạt sinh mạng, tự do hay tài sản “without due process of law” (không qua thủ tục pháp lý đúng đắn), và về sau các tòa án áp dụng phần lớn Tuyên ngôn Nhân quyền cho cả các bang.</p>`,
    cam: TEN, lit: 'other', look: { first: 1, accused: 1, other: 1 }, scene: 'ten',
    fig: "Tuyên ngôn Nhân quyền, được phê chuẩn năm 1791",
  },
  {
    kicker: '5.2', title: "Tu chính án thứ nhất", sub: "năm quyền tự do",
    body: `
      <p class="lede">Tu chính án thứ nhất bảo vệ năm quyền tự do trong một câu:</p>
      <blockquote>“${M.FIRST}”</blockquote>
      <table class="data"><tr><th>quyền tự do</th><th>điều được bảo vệ</th></tr>
        ${row('religion', "chính phủ không được lập quốc giáo, hay ngăn người dân thực hành đức tin của họ")}
        ${row('speech', "nói điều mình nghĩ, kể cả chỉ trích chính phủ")}
        ${row('press', "báo chí và các phương tiện truyền thông khác đăng tin mà không cần chính phủ cho phép")}
        ${row('assembly', "tụ họp ôn hòa, như trong một cuộc họp hay một cuộc tuần hành phản đối")}
        ${row('petition', "yêu cầu chính phủ giải quyết một vấn đề")}</table>
      <p>Những quyền này có giới hạn. Chẳng hạn, các tòa án đã phán quyết rằng chính phủ có thể trừng phạt lời nói đe dọa bạo lực, và người ta có thể bị kiện vì những lời dối trá làm tổn hại danh dự của người khác. Nhưng chính phủ không được trừng phạt người dân chỉ vì những ý tưởng không được ưa chuộng.</p>`,
    cam: { target: [ST.five, 2.2, 0], az: 0, el: 12, dist: 46 }, lit: 'freedoms', look: {}, scene: 'five',
    fig: "Năm quyền tự do",
  },
  {
    kicker: '5.3', title: "Quyền của những người bị buộc tội", sub: "Các tu chính án IV, V, VI và VIII",
    body: `
      <p class="lede">Bốn trong số mười tu chính án bảo vệ những người mà chính phủ nghi ngờ hoặc buộc tội phạm tội. Những người dân thuộc địa còn nhớ cảnh lính Anh khám xét nhà và những phiên tòa không có bồi thẩm đoàn.</p>
      <ul class="rules">${group('accused').map(([n, w]) => `<li><b>${n}:</b> ${w}.</li>`).join('')}</ul>
      <p>Tu chính án thứ Năm nói không ai bị “deprived of life, liberty, or property, without due process of law” (bị tước đoạt sinh mạng, tự do hay tài sản mà không qua thủ tục pháp lý đúng đắn): chính phủ phải theo các thủ tục công bằng, đã định sẵn. Tu chính án thứ Tám viết:</p>
      <blockquote>“${M.EIGHTH}”</blockquote>
      <p>Những quyền này thuộc về mọi người bị buộc tội, dù có tội hay vô tội. Phiên tòa quyết định có tội hay không; cho đến lúc đó, người bị buộc tội được coi là vô tội.</p>`,
    cam: TEN, lit: 'accused', look: { accused: 1 }, scene: 'ten',
    fig: "Quyền của người bị buộc tội",
  },
  {
    kicker: '5.4', title: "Các quyền còn lại", sub: "Các tu chính án II, III, VII, IX và X",
    body: `
      <ul class="rules">${group('other').map(([n, w]) => `<li><b>${n}:</b> ${w}.</li>`).join('')}</ul>
      <p>Tu chính án thứ Chín giải đáp một mối lo của Madison: rằng việc liệt kê một số quyền có thể gợi ý rằng người dân không có quyền nào khác. Nó nói rằng danh sách này chưa đầy đủ.</p>
      <p>Tu chính án thứ Mười tóm tắt chế độ liên bang:</p>
      <blockquote>“${M.TENTH}”</blockquote>`,
    cam: TEN, lit: 'other', look: { other: 1 }, scene: 'ten',
    fig: "Các quyền còn lại",
  },
  {
    kicker: '5.5', title: "Sửa đổi Hiến pháp", sub: "Điều V",
    body: `
      <p class="lede">Những người soạn Hiến pháp biết rằng Hiến pháp sẽ cần được thay đổi, nên Điều V nói cách sửa đổi nó. Họ làm cho việc này khó, để chỉ những thay đổi được nhiều người ủng hộ mới được thông qua.</p>
      <ol>
        <li><b>Đề xuất:</b> hai phần ba của cả hai viện Quốc hội bỏ phiếu thuận (hoặc hai phần ba số bang yêu cầu triệu tập một hội nghị toàn quốc, việc này chưa từng xảy ra).</li>
        <li><b>Phê chuẩn:</b> ba phần tư số bang chấp thuận.</li>
      </ol>
      <p>Ngày nay điều đó có nghĩa là ${M.NEED.house} trên ${M.AMEND.house} hạ nghị sĩ, ${M.NEED.senate} trên ${M.AMEND.senate} thượng nghị sĩ, và ${M.NEED.states} trên ${M.AMEND.states} bang. Chỉ có ${M.AMEND.total} tu chính án được thêm vào từ năm 1789. Một số tu chính án về sau:</p>
      <table class="data"><tr><th>tu chính án</th><th>năm phê chuẩn</th><th>tác dụng</th></tr>${M.LATER.map(([n, y, w]) => row(n, y, w)).join('')}</table>`,
    cam: { target: [ST.amend - 2.5, 3.2, 0], az: 0, el: 14, dist: 54 }, lit: 'states50', look: {}, scene: 'amend',
    fig: "Hai phần ba, rồi ba phần tư",
  },
  {
    kicker: '5.6', title: "Công dân: quyền và trách nhiệm", sub: "do sinh ra hoặc do nhập quốc tịch",
    body: `
      <p class="lede">Bất kì ai sinh ra ở Hoa Kỳ đều là công dân (Tu chính án thứ Mười bốn). Người nhập cư có thể trở thành công dân bằng cách <b>nhập quốc tịch</b>.</p>
      <p>Để nhập quốc tịch, một người thường phải ít nhất ${M.NAT.age} tuổi, đã sống ở Hoa Kỳ với tư cách thường trú nhân trong ${M.NAT.years} năm (${M.NAT.married} nếu kết hôn với một công dân), vượt qua các bài kiểm tra tiếng Anh và công dân học, và tuyên thệ Lời thề trung thành. Hình đi theo con đường đó.</p>
      <table class="data"><tr><th>công dân phải</th><th>công dân tốt còn</th></tr>
        ${row("tuân theo pháp luật", "đi bầu cử")}
        ${row("đóng thuế", "theo dõi các vấn đề xã hội")}
        ${row("làm bồi thẩm viên khi được gọi", "giúp đỡ cộng đồng và lên tiếng")}
        ${row("đăng kí nghĩa vụ quân sự (nam giới 18–25 tuổi)", "tôn trọng quyền và ý kiến của người khác")}</table>
      <p>Những lời hứa của Hiến pháp phụ thuộc vào những công dân biết dùng quyền của mình và làm phần việc của mình. Lá phiếu là ví dụ rõ nhất: từ Tu chính án thứ 26 (1971), công dân có thể bỏ phiếu ở tuổi 18.</p>`,
    cam: { target: [ST.citizen + 1, 1.4, 0], az: 0, el: 20, dist: 46 }, lit: 'newcitizen', look: {}, scene: 'citizen',
    fig: "Trở thành công dân",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  first: { text: "Tu chính án thứ nhất: tôn giáo, ngôn luận, báo chí, hội họp và thỉnh nguyện.", facts: () => [['ratified', M.BOR.ratified]] },
  accused: { text: "Quyền của những người bị buộc tội: các Tu chính án IV, V, VI và VIII.", facts: () => group('accused').map(([n, w]) => [n, w]) },
  other: { text: "Các quyền còn lại: các Tu chính án II, III, VII, IX và X.", facts: () => group('other').map(([n, w]) => [n, w]) },
  beam: { text: "Tu chính án thứ nhất: một câu, năm quyền tự do.", facts: () => [] },
  freedoms: { text: "Năm quyền tự do của Tu chính án thứ nhất.", facts: s => [['now', M.FIVE[M.fiveAt(s.c)]]] },
  congress: { text: "Quốc hội đề xuất một tu chính án bằng phiếu thuận hai phần ba của mỗi viện.", facts: () => [["Hạ viện", `${M.NEED.house} of ${M.AMEND.house}`], ["Thượng viện", `${M.NEED.senate} of ${M.AMEND.senate}`]] },
  states50: { text: "Ba phần tư số bang phải phê chuẩn một tu chính án.", facts: s => [["đã được phê chuẩn đến nay", `${M.statesN(s.c)}`], ['needed', `${M.NEED.states} of ${M.AMEND.states}`]] },
  path: { text: "Nhập quốc tịch: các bước một người nhập cư thực hiện để trở thành công dân.", facts: () => M.STEPS.map((t, i) => [`step ${i + 1}`, t]) },
  newcitizen: { text: "Một người nhập cư trở thành công dân.", facts: s => [["các bước đã xong", `${Math.min(M.stepNow(s.c), M.STEPS.length)} of ${M.STEPS.length}`]] },
  born: { text: "Công dân do sinh ra: mọi người sinh ra ở Hoa Kỳ (Tu chính án thứ Mười bốn).", facts: () => [] },
};
