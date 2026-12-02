// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The article and every sentence quoted come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const article = M.ARTICLE.map(p => q(p.join(' '))).join('');
const S = i => M.SENTENCES[i];

export const PAGES = [
  {
    kicker: "Chương 4", title: "Đọc văn bản thông tin", sub: "ý chính, bằng chứng và cấu trúc",
    body: `
      <p class="lede">Văn bản thông tin giải thích thế giới vận hành như thế nào. Đọc tốt loại văn bản này nghĩa là tìm ra ý chính, những sự thật làm rõ ý chính và cách người viết sắp xếp chúng.</p>
      <p>Chương này đọc một bài báo ngắn, “${M.TITLE}”:</p>
      ${article}`,
    cam: { target: [ST.dance + 0.2, 0, 0], az: -10, el: 12, dist: 50 }, lit: 'waggle', look: {}, scene: 'dance',
    fig: "The waggle dance, and the flight it points to",
  },
  {
    kicker: "4.1 · Lớp 6", title: "Ý chính và các chi tiết hỗ trợ", sub: "văn bản chủ yếu nói về điều gì",
    body: `
      <p class="lede"><b>Ý chính</b> (hay ý chủ đạo) là điểm quan trọng nhất của một văn bản. <b>Chi tiết hỗ trợ</b> là những sự thật, ví dụ và lời giải thích làm rõ ý chính đó.</p>
      <p>Ý chính của bài báo: “${M.CENTRAL}” Mỗi đoạn sau đều hỗ trợ ý đó: ${M.DETAILS.map(d => d.text).join('; ')}.</p>
      <p>Để tìm ý chính, hãy hỏi xem mọi đoạn có điểm chung nào. Đoạn đầu thường gợi ra ý chính (“She has told them where to go with a dance”). Rồi kiểm tra: mỗi chi tiết có giúp giải thích ý đó không? Nếu không, chi tiết ấy không thuộc ý chính.</p>`,
    cam: { target: [ST.central, 0.2, 0], az: -6, el: 8, dist: 40 }, lit: 'idea', look: {}, scene: 'central',
    fig: "Một ý chính có bốn điểm tựa",
  },
  {
    kicker: "4.2 · Lớp 7", title: "Trích dẫn bằng chứng từ văn bản", sub: "bằng chứng mạnh nhất, được trích nguyên văn",
    body: `
      <p class="lede">Một nhận định về văn bản cần có <b>bằng chứng</b>: những từ ngữ trong văn bản cho thấy nhận định đó đúng. Có bằng chứng mạnh hơn, có bằng chứng yếu hơn.</p>
      <p>Nhận định: “${M.CLAIM}” Trong hình, ba câu lần lượt được thử.</p>
      <p>“${S(M.EVIDENCE[0].s)}” là bằng chứng <b>mạnh nhất</b>: ${M.EVIDENCE[0].why}. “${S(M.EVIDENCE[1].s)}” hỗ trợ <b>phần nào</b>: ${M.EVIDENCE[1].why}. “${S(M.EVIDENCE[2].s)}” <b>lạc đề</b>: ${M.EVIDENCE[2].why}.</p>
      <p>Để trích dẫn bằng chứng, hãy chép đúng nguyên văn trong dấu ngoặc kép và nói rõ chúng hỗ trợ nhận định của bạn như thế nào. Hãy dùng nhiều đoạn trích khi một đoạn chưa đủ.</p>`,
    cam: { target: [ST.cite + 1.6, -0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'evidence', look: {}, scene: 'cite',
    fig: "Ba câu, một nhận định",
  },
  {
    kicker: "4.3 · Lớp 6", title: "Cấu trúc văn bản", sub: "cách người viết sắp xếp thông tin",
    body: `
      <p class="lede"><b>Cấu trúc văn bản</b> là kiểu mẫu người viết dùng để sắp xếp các ý. Có năm kiểu thường gặp.</p>
      <table class="data"><tr><th>cấu trúc</th><th>từ nối đặc trưng</th></tr>${M.STRUCTURES.map(s => `<tr><td>${s.name}</td><td><i>${s.signal}</i></td></tr>`).join('')}</table>
      <p>“${M.TITLE}” chủ yếu là <b>mô tả</b>: bài mô tả điệu nhảy và ý nghĩa của từng phần. Bên trong đó, đoạn thứ hai dùng <b>trình tự</b> (“Then she circles back”). Người viết thường trộn các cấu trúc; hãy gọi tên cấu trúc tổ chức phần lớn bài.</p>
      <p>Biết cấu trúc giúp bạn ghi chép: trình tự thành danh sách đánh số, so sánh thành bảng hai cột.</p>`,
    cam: { target: [ST.structures, 0, 0], az: 0, el: 8, dist: 48 }, lit: 'pointer', look: {}, scene: 'structures',
    fig: "Năm cấu trúc",
  },
  {
    kicker: "4.4 · Lớp 8", title: "Một đoạn văn xây dựng ý như thế nào", sub: "mỗi câu có một nhiệm vụ",
    body: `
      <p class="lede">Trong một đoạn văn được xây dựng tốt, mỗi câu đều có vai trò phát triển một ý chính.</p>
      ${q(M.ARTICLE[M.PARA].join(' '))}
      <p>${M.ARTICLE[M.PARA].map((t, i) => `${M.ROLES[i].role}, “${t}”, ${M.ROLES[i].does}.`).join(' ')}</p>
      <p>Khi phân tích một đoạn văn, hãy nói mỗi câu bổ sung điều gì: nêu ý, giải thích một thuật ngữ, đưa ví dụ hay giải thích một nguyên nhân? Bỏ đi một câu và xem đoạn văn mất đi điều gì.</p>`,
    cam: { target: [ST.para, 0.2, 0], az: 0, el: 8, dist: 44 }, lit: 'topic', look: {}, scene: 'para',
    fig: "Ba câu xếp chồng lên nhau",
  },
  {
    kicker: "4.5 · Lớp 6", title: "Văn bản và hình ảnh đi cùng nhau", sub: "một sơ đồ nói được điều lời không nói hết",
    body: `
      <p class="lede">Văn bản thông tin thường có thêm <b>các yếu tố trình bày</b>: tiêu đề, ảnh, chú thích, bản đồ và sơ đồ. Mỗi yếu tố bổ sung thông tin mà chỉ riêng lời văn chưa có.</p>
      <p>Hình là sơ đồ của bài báo. Bên trái là tổ ong: đoạn lắc của con ong nghiêng ${M.ANGLE}° về bên phải so với hướng thẳng lên. Bên phải là mặt đất nhìn từ trên xuống: những bông hoa nằm lệch ${M.ANGLE}° về bên phải so với Mặt Trời. Lời văn nói rằng hai góc bằng nhau; sơ đồ giúp bạn nhìn thấy điều đó.</p>
      <p>Để dùng một hình ảnh, hãy đọc nó cùng với văn bản: mỗi phần tượng trưng cho điều gì, và nó giải thích câu nào? Ở đây sơ đồ minh họa một câu: “${S(8)}”</p>
      <p>Bài báo kết thúc với nhà khoa học đã tìm ra điều này, Karl von Frisch, người cùng nhận giải Nobel ${M.NOBEL.year} năm ${M.NOBEL.prize} với ${M.NOBEL.with.join(' and ')}.</p>`,
    cam: { target: [ST.dance + 0.2, 0, 0], az: -18, el: 16, dist: 44 }, lit: 'flight', look: {}, scene: 'dance',
    fig: "Sơ đồ của điệu nhảy",
  },
];

export const PLATES = {
  comb: { text: "Tổ ong: một bức tường thẳng đứng trong tổ tối. Trên đó, hướng thẳng lên là hướng của Mặt Trời.", facts: () => [] },
  waggle: { text: "Đoạn lắc: góc của nó so với hướng thẳng lên chính là góc của chuyến bay so với Mặt Trời.", facts: () => [['angle', `${M.ANGLE}° lệch phải so với hướng lên`]] },
  bee: { text: "Con ong đang nhảy, lắc mình trên đoạn thẳng rồi vòng trở lại.", facts: s => { const b = M.bee(M.U(s, 'dance')); return [['now', b.run ? "đoạn lắc" : `vòng quay về, ${b.side < 0 ? 'left' : 'right'}`]]; } },
  field: { text: "Bên ngoài, nhìn từ trên xuống: tổ ong, hướng Mặt Trời và những bông hoa.", facts: () => [['flowers', `${M.ANGLE}° lệch phải so với Mặt Trời`]] },
  flight: { text: "Chuyến bay mà điệu nhảy mô tả.", facts: () => [['direction', `${M.ANGLE}° lệch phải so với Mặt Trời`], ['distance', "được thể hiện bằng độ dài của đoạn lắc"]] },
  pillars: { text: "Các chi tiết hỗ trợ, mỗi đoạn sau một chi tiết.", facts: () => M.DETAILS.map(d => [`paragraph ${d.para + 1}`, d.text]) },
  idea: { text: "Ý chính của cả bài báo.", facts: () => [['idea', M.CENTRAL]] },
  article: { text: "Bài báo, mỗi câu một thanh.", facts: () => [['sentences', `${M.SENTENCES.length}`], ['paragraphs', `${M.ARTICLE.length}`]] },
  claim: { text: "Một nhận định về bài báo cần có bằng chứng.", facts: () => [['claim', M.CLAIM]] },
  evidence: { text: "Các câu được đưa ra làm bằng chứng, từ mạnh nhất đến lạc đề.", facts: s => { const e = M.EVIDENCE[M.citeAt(M.U(s, 'cite'))]; return [["cái này", e.strength]]; } },
  shapes: { text: "Năm cấu trúc văn bản, mỗi cấu trúc được vẽ thành hình dạng của các phần.", facts: () => [] },
  pointer: { text: "Cấu trúc đang được hiển thị.", facts: s => { const st = M.STRUCTURES[M.structAt(M.U(s, 'structures'))]; return [['structure', st.name], ["từ tín hiệu", st.signal]]; } },
  paragraph: { text: "Đoạn thứ ba, các câu xếp chồng lên nhau theo thứ tự.", facts: () => [['sentences', `${M.ARTICLE[M.PARA].length}`]] },
  topic: { text: "Câu chủ đề: ý mà đoạn văn phát triển.", facts: () => [['sentence', M.ARTICLE[M.PARA][0]]] },
};
