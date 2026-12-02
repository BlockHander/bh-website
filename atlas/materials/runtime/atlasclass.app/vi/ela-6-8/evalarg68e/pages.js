// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The argument, its facts and every example come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const [r1, r2, r3] = M.REASONS;

export const PAGES = [
  {
    kicker: "Chương 5", title: "Đánh giá lập luận", sub: "luận điểm có được ủng hộ tốt không?",
    body: `
      <p class="lede">Một <b>lập luận</b> (argument) cố gắng thuyết phục bạn rằng một luận điểm là đúng. Trước khi chấp nhận nó, hãy kiểm tra xem nó được xây dựng tốt đến đâu.</p>
      <p>Chương này cân nhắc một lập luận, từ thư của một học sinh gửi hội đồng nhà trường: “${M.CLAIM}” Hình xây nó như một tòa nhà: luận điểm ở trên cùng, các lí lẽ nâng đỡ nó, bằng chứng ở bên dưới.</p>`,
    cam: { target: [ST.build, -0.4, 0], az: 0, el: 8, dist: 53 }, lit: 'claim', look: {}, scene: 'build',
    fig: "Một lập luận, được dựng nên",
  },
  {
    kicker: "5.1 · Lớp 6", title: "Luận điểm, lí lẽ và bằng chứng", sub: "ba phần của một lập luận",
    body: `
      <p class="lede"><b>Luận điểm</b> (claim) là điều người viết muốn bạn tin. <b>Lí lẽ</b> (reasons) nói vì sao nó đúng. <b>Bằng chứng</b> (evidence: sự kiện, số liệu, ví dụ, lời của chuyên gia) cho thấy mỗi lí lẽ là đúng.</p>
      <p>Bức thư đưa ra ba lí lẽ. “${r1.reason}”: bằng chứng của nó là ${r1.evidence}. “${r2.reason}”: ${r2.evidence}.</p>
      <p>Lí lẽ thứ ba, “${r3.reason},” hoàn toàn không có bằng chứng, và nó cũng không đúng với tất cả mọi người. Trong hình, nó không có gì ở dưới và bị nghiêng. Khi lần theo một lập luận, hãy kiểm tra xem mỗi lí lẽ có bằng chứng không; một lí lẽ không có bằng chứng thì không nâng đỡ được luận điểm.</p>`,
    cam: { target: [ST.build, -0.4, 0], az: -10, el: 10, dist: 48 }, lit: 'reasons', look: {}, scene: 'build',
    fig: "Một lí lẽ không có gì ở dưới",
  },
  {
    kicker: "5.2 · Lớp 8", title: "Bằng chứng liên quan và đủ", sub: "có phù hợp không, và có đủ không?",
    body: `
      <p class="lede">Bằng chứng tốt thì <b>liên quan</b> (relevant): nó nói về lí lẽ mà nó ủng hộ. Và nó <b>đủ</b> (sufficient): có đủ bằng chứng để thuyết phục.</p>
      <p>Cho lí lẽ “${r1.reason},” có ba bằng chứng được đưa ra. ${M.OFFERED.map(o => `“${o.text}” là ${o.relevant ? 'relevant' : 'irrelevant'}.`).join(' ')}</p>
      <p>Một sự kiện liên quan thì có ích; hai sự kiện từ các loại nguồn khác nhau (một kết luận của chuyên gia và một cuộc khảo sát địa phương) tạo nên một lập luận mạnh hơn nhiều. Bằng chứng không liên quan, dù đúng đến đâu, cũng không thêm được gì: trong hình, nó rơi ra. Hãy để ý nó trong các lập luận bạn đọc, vì nó có thể làm một lập luận trông dài hơn và mạnh hơn thực tế.</p>`,
    cam: { target: [ST.relevant + 1.4, -0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'offered', look: {}, scene: 'relevant',
    fig: "Bằng chứng phù hợp, và bằng chứng rơi ra",
  },
  {
    kicker: "5.3 · Lớp 6", title: "Sự kiện và ý kiến", sub: "điều có thể kiểm chứng, và điều có thể tranh luận",
    body: `
      <p class="lede">Một <b>sự kiện</b> (fact) có thể được kiểm chứng và chứng minh là đúng hoặc sai. Một <b>ý kiến</b> (opinion) là một niềm tin hoặc nhận định mà mọi người có thể không đồng ý.</p>
      <p>${M.STATEMENTS.map(s => `“${s.text}” ${s.fact ? "là một sự kiện" : "là một ý kiến"}.`).join(' ')}</p>
      <p>Những từ chỉ ý kiến tố giác nó: <i>best, worst, should, amazing</i>. Lập luận cần cả hai: luận điểm thường là một ý kiến, còn bằng chứng nên là sự kiện. Một lập luận mà “bằng chứng” lại là ý kiến khác thì yếu.</p>`,
    cam: { target: [ST.factop, 0, 0], az: 0, el: 8, dist: 53 }, lit: 'facts', look: {}, scene: 'factop',
    fig: "Phân loại sự kiện và ý kiến",
  },
  {
    kicker: "5.4 · Lớp 7", title: "Quan điểm và thiên kiến", sub: "điều người viết bỏ qua",
    body: `
      <p class="lede">Mọi lập luận đều có một <b>quan điểm</b> (point of view). Nó <b>thiên kiến</b> (biased) khi trình bày một phía không công bằng: bỏ qua phía còn lại, hoặc dùng những từ ngữ mang cảm xúc.</p>
      <p>Lập luận ủng hộ giờ học bắt đầu muộn hơn: ${M.FOR.join('; ')}. Lập luận phản đối: ${M.AGAINST.join('; ')}. Một người viết công bằng cân nhắc cả hai và vẫn bênh vực một phía. Một người viết thiên kiến bỏ qua phía còn lại, và cán cân nghiêng đi.</p>
      <p><b>Ngôn ngữ mang cảm xúc</b> (loaded language) là những từ được chọn vì cảm xúc mạnh của chúng: ${M.LOADED.map(w => `“${w.loaded}” thay cho “${w.plain}”`).join(', ')}. Hãy hỏi mục đích của người viết là gì, điều gì còn thiếu, và những từ ngữ ấy có công bằng không.</p>`,
    cam: { target: [ST.bias, 0.6, 0], az: 0, el: 6, dist: 48 }, lit: 'kept', look: {}, scene: 'bias',
    fig: "Một cái cân, bị nghiêng",
  },
  {
    kicker: "5.5 · Lớp 8", title: "Ngụy biện", sub: "lập luận chỉ trông như có sức ủng hộ",
    body: `
      <p class="lede">Một <b>ngụy biện</b> (fallacy) là một lỗi trong lập luận. Nó có thể nghe thuyết phục, nhưng không chứng minh được luận điểm.</p>
      <table class="data"><tr><th>ngụy biện</th><th>ví dụ</th><th>lỗi</th></tr>${M.FALLACIES.map(f => `<tr><td>${f.name}</td><td>“${f.example}”</td><td>${f.flaw}</td></tr>`).join('')}</table>
      <p>Mỗi cái trông như một cột trụ dưới luận điểm, nhưng không cái nào chịu được sức nặng. Khi bạn phát hiện một ngụy biện, hãy gọi tên nó và giải thích lỗi.</p>`,
    cam: { target: [ST.fallacy, -0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'tested', look: {}, scene: 'fallacy',
    fig: "Năm cột trụ bị sụp",
  },
];

export const PLATES = {
  evidence: { text: "Bằng chứng: những sự kiện nằm dưới mỗi lí lẽ.", facts: () => M.REASONS.filter(r => r.evidence).map(r => [r.reason, r.evidence]) },
  reasons: { text: "Lí lẽ: vì sao luận điểm đúng. Một lí lẽ không có bằng chứng ở dưới.", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.evidence ? 'supported' : "không có bằng chứng"]) },
  claim: { text: "Luận điểm: điều bức thư muốn hội đồng tin.", facts: () => [['claim', M.CLAIM]] },
  reason: { text: "Một lí lẽ, đang chờ được ủng hộ.", facts: () => [['reason', M.REASONS[0].reason]] },
  offered: { text: "Bằng chứng được đưa ra cho lí lẽ, từng cái một.", facts: s => { const o = M.OFFERED[M.offerAt(M.U(s, 'relevant'))]; return [["bằng chứng này", o.relevant ? 'relevant' : 'irrelevant']]; } },
  facts: { text: "Sự kiện: những câu có thể kiểm chứng.", facts: () => [['facts', `${M.STATEMENTS.filter(s => s.fact).length}`]] },
  opinions: { text: "Ý kiến: những nhận định mà mọi người có thể không đồng ý.", facts: () => [['opinions', `${M.STATEMENTS.filter(s => !s.fact).length}`]] },
  statements: { text: "Các câu trích từ những lá thư về giờ bắt đầu học.", facts: s => { const d = M.STATEMENTS[M.sortAt(M.U(s, 'factop'))]; return [["cái này", d.fact ? 'fact' : 'opinion']]; } },
  stand: { text: "Điểm tựa của cái cân.", facts: () => [] },
  beam: { text: "Đòn cân: thăng bằng khi cả hai phía được cân nhắc.", facts: s => [['tipped', M.omitU(M.U(s, 'bias')) > 0.5 ? 'yes' : 'no']] },
  kept: { text: "Phía mà người viết giữ lại.", facts: () => M.FOR.map((t, i) => [`point ${i + 1}`, t]) },
  omitted: { text: "Phía mà một người viết thiên kiến bỏ qua.", facts: () => M.AGAINST.map((t, i) => [`point ${i + 1}`, t]) },
  fclaim: { text: "Luận điểm, đặt trên những thứ trông như sự ủng hộ.", facts: () => [] },
  fallacies: { text: "Năm ngụy biện thường gặp.", facts: () => M.FALLACIES.map(f => [f.name, f.flaw]) },
  tested: { text: "Ngụy biện đang được kiểm tra: nó sụp đổ.", facts: s => { const f = M.FALLACIES[M.fallAt(M.U(s, 'fallacy'))]; return [['fallacy', f.name], ['flaw', f.flaw]]; } },
};
