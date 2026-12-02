// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, EP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const BR = { target: [ST.branches, 2.4, 0], az: 0, el: 14, dist: 74 };

export const PAGES = [
  {
    kicker: "Chương 4", title: "Hiến pháp", sub: '1781–1790',
    body: `
      <p class="lede">Hiến pháp, được viết năm 1787, vẫn đang điều hành Hoa Kỳ. Nó là bản hiến pháp quốc gia thành văn lâu đời nhất còn được dùng ngày nay.</p>
      <blockquote>“${M.PREAMBLE}”</blockquote>
      <p>Những chữ đầu tiên của nó, “We the People”, cho biết quyền lực của chính phủ đến từ đâu. Phần còn lại chia quyền lực đó: giữa ba ngành, các ngành kiểm soát lẫn nhau (các tòa sảnh và mũi tên đỏ), và giữa chính phủ quốc gia với các bang.</p>
      <p>Chương này bắt đầu với kế hoạch chính phủ có trước nó, và vì sao nó thất bại.</p>`,
    cam: BR, lit: 'checks', look: {}, scene: 'branches',
    fig: "Ba ngành quyền lực và sự kiểm soát giữa chúng",
  },
  {
    kicker: '4.1', title: "Các Điều khoản Liên bang", sub: "một chính phủ quốc gia yếu, 1781–1789",
    body: `
      <p class="lede">Chính phủ quốc gia đầu tiên được lập ra bởi <b>Các Điều khoản Liên hiệp (Articles of Confederation)</b>, có hiệu lực từ ${M.ART.inForce}.</p>
      <p>Người Mỹ vừa đánh một cuộc chiến chống lại một chính phủ trung ương mạnh, nên họ cố ý làm cho chính phủ mới yếu. Quốc hội chỉ có một viện, và mỗi bang có <b>một phiếu</b>, dù bang lớn hay nhỏ. Không có tổng thống để thi hành luật và không có tòa án quốc gia.</p>
      <p>Hình cho thấy hai lần bỏ phiếu. Một đạo luật lớn cần ${M.ART.pass} trên ${M.ART.states} bang, nên một vài bang có thể chặn nó. Sửa đổi Các Điều khoản cần cả ${M.ART.amend} bang: khi Rhode Island nói không với một loại thuế quốc gia đánh vào hàng nhập khẩu, việc sửa đổi thất bại.</p>
      <table class="data"><tr><th>theo Các Điều khoản, Quốc hội không thể</th><th>nên</th></tr>
        ${row("thu thuế", "nó chỉ có thể xin các bang tiền, và họ thường đóng rất ít")}
        ${row("kiểm soát thương mại giữa các bang", "các bang đánh thuế hàng hóa của nhau")}
        ${row("buộc các bang tuân theo luật của mình", "luật của nó thường bị phớt lờ")}</table>
      <p>Các Điều khoản đã làm tốt một việc lớn: <b>Sắc lệnh Tây Bắc (Northwest Ordinance)</b> (${M.ART.nwo}) đặt ra cách để các vùng lãnh thổ phía tây trở thành các bang bình đẳng, và cấm chế độ nô lệ ở đó.</p>
      <p>Năm ${M.ART.shays}, nông dân ở Massachusetts, nợ nần chồng chất, đóng cửa các tòa án để không bị lấy mất trang trại: <b>Cuộc nổi dậy Shays (Shays’ Rebellion)</b>. Quốc hội không có quân đội để giúp. Các lãnh đạo như George Washington và James Madison quyết định rằng chính phủ quốc gia phải mạnh hơn.</p>`,
    cam: { target: [ST.articles, 1.2, -1.2], az: 0, el: 30, dist: 54 }, lit: 'states', look: {}, scene: 'articles',
    fig: "Mười ba bang, mỗi bang một phiếu",
  },
  {
    kicker: '4.2', title: "Constitutional Convention", sub: "Thỏa hiệp Lớn, 1787",
    body: `
      <p class="lede">Từ ${M.CONV.opened}, ${M.CONV.delegates} đại biểu họp ở Philadelphia. Họ được cử đến để sửa Các Điều khoản. Thay vào đó họ viết một bản hiến pháp mới.</p>
      <p>George Washington làm chủ tọa. James Madison ở Virginia lập kế hoạch phần lớn đến mức ông được gọi là “Cha đẻ của Hiến pháp”. Câu hỏi khó nhất là các bang sẽ được đại diện thế nào trong Quốc hội:</p>
      <ul class="rules">
        <li><b>Kế hoạch Virginia (Virginia Plan)</b>: hai viện, cả hai dựa trên dân số. Các bang lớn thích nó.</li>
        <li><b>Kế hoạch New Jersey (New Jersey Plan)</b>: một viện, mỗi bang một phiếu, như theo Các Điều khoản. Các bang nhỏ thích nó.</li>
        <li><b>Thỏa hiệp Lớn (Great Compromise)</b> (hay Thỏa hiệp Connecticut): hai viện. Ở <b>Hạ viện</b>, số ghế tùy theo dân số. Ở <b>Thượng viện</b>, mỗi bang có hai thượng nghị sĩ.</li>
      </ul>
      <p>Hình cho thấy lần lượt từng kế hoạch, dùng số ghế Hạ viện mà Hiến pháp dành cho mỗi bang cho đến cuộc điều tra dân số đầu tiên: ${M.HOUSE} ở Hạ viện, và ${M.SENATE} ở Thượng viện. Virginia có ${M.STATES[9][2]} đại biểu; Delaware có ${M.STATES[7][2]}. Ở Thượng viện, mỗi bang có 2.</p>
      <p>Vào ${M.CONV.signed}, ${M.CONV.signers} đại biểu kí Hiến pháp.</p>`,
    cam: { target: [ST.congress, 1.8, 0], az: 0, el: 18, dist: 52 }, lit: 'senate', look: {}, scene: 'congress',
    fig: "Quốc hội theo ba kế hoạch",
  },
  {
    kicker: '4.3', title: "Các thỏa hiệp về chế độ nô lệ", sub: "ba phần năm, buôn bán nô lệ và người bỏ trốn",
    body: `
      <p class="lede">Các đại biểu cũng mặc cả về chế độ nô lệ. Từ “nô lệ” không xuất hiện trong bản Hiến pháp gốc, nhưng nó định hình ba quy định của Hiến pháp.</p>
      <ul class="rules">
        <li><b>Thỏa hiệp Ba phần Năm (Three-Fifths Compromise).</b> Các bang miền Nam muốn tính những người bị bắt làm nô lệ khi chia ghế Hạ viện, để có thêm ghế; các bang miền Bắc không muốn. Họ đồng ý tính ${M.FIFTHS.counted} trên mỗi ${M.FIFTHS.of} người bị bắt làm nô lệ. Những người bị bắt làm nô lệ không có quyền bỏ phiếu, nhưng cách tính này cho các bang có nô lệ thêm quyền lực trong Quốc hội.</li>
        <li><b>Buôn bán nô lệ.</b> Quốc hội không thể cấm đưa người bị bắt làm nô lệ vào nước trước năm ${M.FIFTHS.tradeUntil}. (Quốc hội cấm việc buôn bán này ngay khi có thể, từ ngày 1 tháng 1 năm 1808.)</li>
        <li><b>Người bỏ trốn.</b> Những người thoát khỏi chế độ nô lệ sang một bang khác phải bị trả về.</li>
      </ul>
      <p>Nhiều đại biểu không thích chế độ nô lệ, và một số hy vọng nó sẽ tự mất đi. Nhưng họ sợ các bang miền Nam sẽ từ chối gia nhập một liên bang đe dọa nó. Những thỏa hiệp này giữ các bang ở lại với nhau, và để vấn đề nô lệ cho những người Mỹ sau này tranh đấu.</p>`,
    cam: { target: [ST.congress + 2.5, 1.8, 0.8], az: 0, el: 18, dist: 40 }, lit: 'house', look: {}, scene: 'congress',
    fig: "Số ghế ở Hạ viện",
  },
  {
    kicker: '4.4', title: "Phân chia quyền lực", sub: "ba ngành quyền lực",
    body: `
      <p class="lede">Hiến pháp chia quyền lực của chính phủ quốc gia cho ba ngành, để không một người hay một nhóm nào nắm giữ tất cả.</p>
      <table class="data"><tr><th>ngành</th><th>ai</th><th>nhiệm vụ</th><th>điều khoản</th></tr>
        ${row('legislative', "Quốc hội: Hạ viện và Thượng viện", "làm ra luật", 'I')}
        ${row('executive', "tổng thống", "thi hành và bảo đảm luật được tuân thủ", 'II')}
        ${row('judicial', "Tòa án Tối cao và các tòa án cấp dưới", "quyết định luật có nghĩa là gì và giải quyết các tranh chấp", 'III')}</table>
      <p>Ý tưởng này đến từ nhà văn Pháp Montesquieu, người lập luận rằng tự do an toàn nhất khi các quyền lực của chính phủ được tách riêng. Các nhà soạn thảo đã thấy một người cai trị nắm mọi quyền lực có thể làm gì: họ vừa đánh một cuộc chiến chống lại một vị vua.</p>
      <p>Mỗi ngành được chọn theo một cách khác nhau: các hạ nghị sĩ do cử tri bầu hai năm một lần, các thượng nghị sĩ sáu năm một lần (do các cơ quan lập pháp bang chọn cho đến năm 1913), tổng thống bốn năm một lần qua Cử tri đoàn (Electoral College), và các thẩm phán do tổng thống chỉ định với sự chuẩn thuận của Thượng viện, phục vụ trong suốt thời gian hành vi tốt.</p>`,
    cam: BR, lit: 'executive', look: {}, scene: 'branches',
    fig: "Ba ngành quyền lực",
  },
  {
    kicker: '4.5', title: "Kiểm soát và cân bằng", sub: "mỗi ngành có thể hạn chế các ngành khác",
    body: `
      <p class="lede">Tách riêng các quyền lực là chưa đủ. Các nhà soạn thảo còn trao cho mỗi ngành những cách để <b>kiểm soát</b>, tức hạn chế, các ngành khác, để quyền lực của họ được giữ <b>cân bằng</b>.</p>
      <p>Hãy xem mũi tên đỏ đi từ ngành này sang ngành khác:</p>
      <ul class="rules">${M.CHECKS.map(([f, t, x]) => `<li>${x}.</li>`).join('')}</ul>
      <p>Việc vô hiệu hóa quyền phủ quyết khó là có chủ ý. Ngày nay Hạ viện có ${M.OVERRIDE.house} thành viên và Thượng viện có ${M.OVERRIDE.senate}, nên vô hiệu hóa một quyền phủ quyết cần ${M.need(M.OVERRIDE.house)} phiếu ở Hạ viện và ${M.need(M.OVERRIDE.senate)} ở Thượng viện (nếu mọi thành viên đều bỏ phiếu).</p>
      <p>Quyền của các tòa án phán một đạo luật là vi hiến, <b>xét lại tư pháp (judicial review)</b>, không được viết trong Hiến pháp. Tòa án Tối cao tự nhận quyền này trong vụ <i>Marbury v. Madison</i> năm 1803 (chương 6).</p>`,
    cam: BR, lit: 'checks', look: {}, scene: 'branches',
    fig: "Kiểm soát và cân bằng",
  },
  {
    kicker: '4.6', title: "Chủ nghĩa liên bang", sub: "quyền lực được chia sẻ giữa quốc gia và các bang",
    body: `
      <p class="lede">Hiến pháp cũng chia quyền lực giữa chính phủ quốc gia và các chính quyền bang. Điều này gọi là <b>chủ nghĩa liên bang (federalism)</b>.</p>
      <ul class="rules">
        <li><b>Quyền được ủy thác (delegated powers)</b> thuộc về chính phủ quốc gia: ${M.POWERS.national.join(', ')}.</li>
        <li><b>Quyền được bảo lưu (reserved powers)</b> thuộc về các bang: ${M.POWERS.state.join(', ')}. Tu chính án thứ Mười nói rằng những quyền không trao cho quốc gia được bảo lưu cho các bang hoặc cho nhân dân.</li>
        <li><b>Quyền đồng thời (concurrent powers)</b> được cả hai cùng chia sẻ: ${M.POWERS.shared.join(', ')}.</li>
      </ul>
      <p>Khi một luật của bang xung đột với Hiến pháp hoặc một luật quốc gia, luật quốc gia thắng. Điều VI gọi Hiến pháp và các luật quốc gia là “the supreme Law of the Land”. Đây là <b>điều khoản tối thượng (supremacy clause)</b>.</p>`,
    cam: { target: [ST.federal, 0, 0.6], az: 0, el: 64, dist: 50 }, lit: 'shared', look: {}, scene: 'federal',
    fig: "Quyền quốc gia, quyền chung và quyền của bang",
  },
  {
    kicker: '4.7', title: "Phê chuẩn", sub: "Những người Liên bang và những người Chống Liên bang, 1787–1790",
    body: `
      <p class="lede">Hiến pháp sẽ có hiệu lực khi ${M.NEEDED} trong 13 bang phê chuẩn (chấp thuận) nó, mỗi bang trong một hội nghị đặc biệt.</p>
      <p>Người Mỹ tranh cãi về nó trong nhiều tháng. <b>Những người Liên bang (Federalists)</b> ủng hộ nó: quốc gia cần một chính phủ mạnh hơn để tồn tại. Alexander Hamilton, James Madison và John Jay viết ${M.FEDERALIST} bài luận trên báo để bảo vệ nó, nay gọi là <i>The Federalist Papers</i>. <b>Những người Chống Liên bang (Anti-Federalists)</b>, như Patrick Henry, sợ một chính phủ quốc gia mạnh sẽ đè bẹp các bang và các quyền tự do của nhân dân. Trên hết, họ phản đối việc nó không có <b>tuyên ngôn nhân quyền (bill of rights)</b>.</p>
      <p>Delaware phê chuẩn đầu tiên, vào ${M.RATIFY[0][1]}. New Hampshire là bang thứ chín, vào ${M.RATIFY[8][1]}, và Hiến pháp có hiệu lực. Nhưng Virginia và New York, lớn và mạnh, vẫn đang cân nhắc; họ phê chuẩn sau khi những người Liên bang hứa bổ sung một tuyên ngôn nhân quyền. Rhode Island là bang cuối cùng, vào ${M.RATIFY[12][1]}.</p>
      <p>Hãy xem các bang chuyển sang màu đỏ khi mỗi bang phê chuẩn.</p>`,
    cam: { target: EP(-76.5, 39), az: 0, el: 60, dist: 68 }, lit: 'ratified', look: {}, scene: 'ratify',
    fig: "Phê chuẩn, từng bang một",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  legislative: { text: "Quốc hội, ngành lập pháp (Điều I): Hạ viện và Thượng viện làm ra luật.", facts: () => [["Hạ viện ngày nay", `${M.OVERRIDE.house} members`], ["Thượng viện ngày nay", `${M.OVERRIDE.senate} members`]] },
  executive: { text: "Tổng thống, ngành hành pháp (Điều II): thi hành luật và chỉ huy quân đội.", facts: () => [['term', "4 năm"]] },
  judicial: { text: "Tòa án Tối cao, ngành tư pháp (Điều III): quyết định các vụ việc về ý nghĩa của các luật và Hiến pháp.", facts: () => [["các thẩm phán phục vụ", "trong suốt thời gian hành vi tốt"]] },
  checks: { text: "Kiểm soát và cân bằng: mỗi ngành có thể hạn chế hai ngành còn lại.", facts: s => [['now', M.CHECKS[M.checkAt(s.c)][2]]] },
  confed: { text: "Quốc hội Liên hiệp: một viện, mỗi bang một phiếu.", facts: () => [["các đạo luật lớn cần", `${M.ART.pass} of ${M.ART.states}`], ["các thay đổi cần", `${M.ART.amend} of ${M.ART.states}`]] },
  states: { text: "Mười ba bang, bình đẳng theo Các Điều khoản dù lớn hay nhỏ.", facts: s => { const v = M.vote(s.c); return [["đang bỏ phiếu về", v.half ? "một tu chính án" : "một đạo luật lớn"], ['yes', `cần ${v.yes} trên ${v.need}`]]; } },
  chamber: { text: "Mười ba bang, từ bắc xuống nam, theo thứ tự Hiến pháp liệt kê.", facts: s => [["kế hoạch đang xem", M.stepOfPlan(s.c).split(':')[0]]] },
  house: { text: "Hạ viện: số ghế theo dân số.", facts: () => [["Hạ viện đầu tiên", `${M.HOUSE} seats`], ["Virginia", `${M.STATES[9][2]}`], ["Delaware", `${M.STATES[7][2]}`]] },
  senate: { text: "Thượng viện: hai thượng nghị sĩ từ mỗi bang.", facts: () => [["Thượng viện đầu tiên", `${M.SENATE} seats`]] },
  national: { text: "Quyền được ủy thác, do chính phủ quốc gia nắm giữ.", facts: () => M.POWERS.national.slice(0, 3).map(p => ['', p]) },
  statepw: { text: "Quyền được bảo lưu, do các bang nắm giữ.", facts: () => M.POWERS.state.slice(0, 3).map(p => ['', p]) },
  shared: { text: "Quyền đồng thời, do cả hai nắm giữ.", facts: () => M.POWERS.shared.map(p => ['', p]) },
  land: { text: "Mười ba bang. Mỗi bang tổ chức một hội nghị để bỏ phiếu về Hiến pháp.", facts: s => [['date', M.monthOf(M.ratYear(s.c))]] },
  ratified: { text: "Các bang đã phê chuẩn Hiến pháp.", facts: s => [["cho đến lúc này", `${M.ratifiedBy(M.ratYear(s.c))} trên 13`], ['needed', `${M.NEEDED}`]] },
  notyet: { text: "Các bang còn đang cân nhắc.", facts: s => [['left', `${13 - M.ratifiedBy(M.ratYear(s.c))}`]] },
};
