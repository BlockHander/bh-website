// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the document's own words.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
// a quotation from a required document, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const S = M.STATES, NH = M.NINTH, F = M.FAC, FN = M.FAC_N;
const SMALL = F.small[0] / FN.small, LARGE = F.large[0] / FN.large;
const ratTable = `<table class="data"><tr><th></th><th>bang</th><th>đã phê chuẩn</th></tr>${S.map((s, i) => `<tr><td>${i + 1}</td><td>${s.name}</td><td>${M.dateStr(s.date)}</td></tr>`).join('')}</table>`;
const seats = `<table class="data"><tr>${S.slice().sort((a, b) => b.seats - a.seats).slice(0, 4).map(s => `<th>${s.ab}</th>`).join('')}<th>…</th><th>DE</th><th>RI</th></tr><tr>${S.slice().sort((a, b) => b.seats - a.seats).slice(0, 4).map(s => `<td>${s.seats}</td>`).join('')}<td></td><td>1</td><td>1</td></tr></table>`;
const ck = k => M.CHECKS.find(c => c.key === k);

export const PAGES = [
  {
    kicker: "Chương 1", title: "Nền tảng của nền dân chủ Hoa Kỳ", sub: "Hiến pháp và chủ nghĩa liên bang",
    body: `
      <p class="lede">Hiến pháp phải giải quyết đồng thời hai vấn đề: tạo ra một chính quyền quốc gia đủ mạnh để cai trị, và ngăn nó trở nên đủ mạnh để đe dọa các quyền của người dân.</p>
      <p>Hình cho thấy lời giải của nó ở dạng thu nhỏ. Quyền lực được chia cho ba nhánh, mỗi nhánh đứng trên cùng một nền là Hiến pháp. Rồi mỗi nhánh được trao những cách để ngăn các nhánh khác: quyền phủ quyết, việc bác bỏ quyền phủ quyết, phiếu phê chuẩn, xem xét tính hợp hiến của tòa án, luận tội. Hãy xem từng cơ chế kiểm soát di chuyển một lần.</p>
      <p>Chương này theo dõi lập luận theo thứ tự: các ý tưởng đằng sau nền dân chủ Hoa Kỳ (Tuyên ngôn Độc lập, Bài diễn văn Gettysburg), các kiểu dân chủ mà những người soạn Hiến pháp cân nhắc, sự thất bại của Articles of Confederation, các thỏa hiệp và cuộc đấu tranh về phê chuẩn, các nguyên tắc được đưa vào Hiến pháp, và <b>chủ nghĩa liên bang</b>: quyền lực được chia sẻ như thế nào giữa chính quyền quốc gia và các bang, và Tòa án Tối cao đã vạch ra ranh giới đó ra sao.</p>
      <p>Kì thi AP dành cho đơn vị này 15–22% trọng số. Bạn cần biết các văn kiện bắt buộc (Tuyên ngôn Độc lập, Bài diễn văn Gettysburg, Articles of Confederation, Hiến pháp, Federalist 10, 39 và 51, Brutus No. 1; Emancipation Proclamation, cũng được liệt kê cho đơn vị này, nằm ở Chương 3) và hai vụ án bắt buộc (<i>McCulloch v. Maryland</i>, <i>United States v. Lopez</i>), và vận dụng chúng vào những tình huống bạn chưa từng thấy.</p>`,
    cam: { target: [ST.checks - 0.4, 3.4, 0], az: -10, el: 12, dist: 54 }, lit: 'check', look: {}, scene: 'checks',
    fig: "Quyền lực được phân chia và kiềm chế",
  },
  {
    kicker: '1.1', title: "Các lí tưởng của nền dân chủ", sub: "các quyền tự nhiên, sự đồng thuận và quyền thay đổi chính quyền",
    body: `
      <p class="lede">Tuyên ngôn Độc lập (1776) nêu những ý tưởng mà chính quyền Hoa Kỳ dựa vào, trong một câu dài.</p>
      ${q("Chúng tôi coi những chân lý sau đây là hiển nhiên, rằng mọi người sinh ra đều bình đẳng, rằng Tạo hóa đã ban cho họ những quyền không thể chuyển nhượng, trong đó có quyền sống, quyền tự do và quyền mưu cầu hạnh phúc.–Rằng để bảo đảm những quyền ấy, con người lập ra các chính quyền, quyền lực chính đáng của chính quyền bắt nguồn từ sự đồng thuận của người bị trị, –Rằng bất cứ khi nào một hình thức chính quyền nào đi ngược lại những mục đích ấy, thì nhân dân có quyền thay đổi hoặc xóa bỏ nó …", "Tuyên ngôn Độc lập")}
      <ul>
        <li><b>Quyền tự nhiên</b>: những quyền con người có từ khi sinh ra, không phải do chính quyền cho phép (sự sống, tự do, tài sản theo John Locke; mưu cầu hạnh phúc trong Tuyên ngôn).</li>
        <li><b>Khế ước xã hội</b>: con người đồng ý từ bỏ một phần tự do cho chính quyền để đổi lấy sự bảo vệ các quyền của mình.</li>
        <li><b>Chủ quyền nhân dân</b>: thẩm quyền của chính quyền đến từ nhân dân, tức sự đồng thuận của người bị trị.</li>
      </ul>
      <p>Hình vận hành khế ước như một vòng lặp. Sự đồng thuận của mỗi công dân (màu xanh) dâng lên và chính quyền (màu đỏ) hình thành từ đó. Khi chính quyền quay lại chống những quyền mà nó được lập ra để bảo vệ, nhân dân rút lại sự đồng thuận, và nó giảm xuống: đó là lời biện minh của Tuyên ngôn cho việc giành độc lập.</p>`,
    cam: { target: [ST.contract, 2.6, 0], az: -8, el: 12, dist: 38 }, lit: 'consent', look: {}, scene: 'contract',
    fig: "Chính phủ dựa trên sự đồng thuận",
  },
  {
    kicker: '1.1', title: "Của dân, do dân, vì dân", sub: "Bài diễn văn Gettysburg; chế độ cộng hòa và chính quyền hạn chế",
    body: `
      <p class="lede">Bài diễn văn Gettysburg của Lincoln (19 tháng 11 năm 1863) xem Nội chiến là phép thử đối với các lý tưởng của Tuyên ngôn Độc lập.</p>
      ${q("Tám mươi bảy năm trước, cha ông chúng ta đã lập nên trên lục địa này một quốc gia mới, thai nghén trong Tự do và hiến dâng cho luận điểm rằng mọi người sinh ra đều bình đẳng.", "Gettysburg Address, phần mở đầu")}
      ${q("… rằng quốc gia này, dưới sự chứng giám của Thượng đế, sẽ có một sự tái sinh của tự do—và rằng chính quyền của dân, do dân, vì dân sẽ không bao giờ biến mất khỏi trái đất.", "Gettysburg Address, phần kết")}
      <p>‘Tám mươi bảy năm trước’ (87) năm 1863 là năm 1776: Lincoln tính thời điểm lập quốc từ Tuyên ngôn Độc lập chứ không phải từ Hiến pháp, và coi bình đẳng là luận điểm nền tảng của quốc gia. ‘Của dân, do dân, vì dân’ là chủ quyền nhân dân gói trong một câu.</p>
      <p>Kì thi nêu bốn lý tưởng: quyền tự nhiên, khế ước xã hội, chủ quyền nhân dân và một lý tưởng nữa:</p>
      <ul>
        <li><b>Chính quyền hạn chế</b>: quyền lực của chính quyền không thể tuyệt đối; chính quyền chỉ có những quyền do nhân dân trao và bản thân nó cũng phải tuân theo pháp luật (nhà nước pháp quyền).</li>
        <li>Bốn nguyên tắc bảo đảm điều này: phân chia quyền lực, kiểm soát và cân bằng, chế độ liên bang và <b>chế độ cộng hòa</b> (nhân dân cai trị thông qua các đại diện do mình bầu, không phải trực tiếp).</li>
      </ul>
      <p>Trong kì thi, hãy nối một đoạn văn với lý tưởng mà nó thể hiện: sự đồng thuận của người bị trị và ‘của dân’ với chủ quyền nhân dân; ‘các quyền không thể chuyển nhượng’ với quyền tự nhiên.</p>
    `,
    cam: { target: [ST.contract + 0.5, 3.2, 0], az: 8, el: 8, dist: 34 }, lit: 'gov', look: {}, scene: 'contract',
    fig: "Quyền lực đến từ nhân dân",
  },
  {
    kicker: '1.2', title: "Các mô hình dân chủ", sub: "dân chủ tham gia, đa nguyên và tinh hoa",
    body: `
      <p class="lede">Ba mô hình mô tả ai thực sự định hình chính sách trong một nền dân chủ đại diện. Chính quyền Hoa Kỳ có cả ba, và chúng giằng co với nhau.</p>
      <ul>
        <li><b>Dân chủ tham gia</b> nhấn mạnh sự tham gia rộng rãi của công dân vào chính trị và xã hội dân sự. Trong hình, ảnh hưởng (màu đỏ) đi tới chính sách từ mọi công dân. Ngày nay: sáng kiến lập pháp và trưng cầu dân ý ở cấp bang, nơi cử tri trực tiếp làm ra luật.</li>
        <li><b>Dân chủ đa nguyên</b> nhấn mạnh hoạt động theo nhóm: công dân tham gia các nhóm cạnh tranh để gây ảnh hưởng đến chính sách. Ảnh hưởng đi ra từ các nhóm. Ngày nay: các nhóm lợi ích vận động hành lang Quốc hội; các quyền hội họp và kiến nghị trong Tu chính án thứ Nhất bảo vệ điều này.</li>
        <li><b>Dân chủ tinh hoa</b> nhấn mạnh sự tham gia hạn chế: một thiểu số có học vấn cao hơn hoặc giàu hơn nắm ảnh hưởng. Chỉ bốn người trên bục phát ra ảnh hưởng. Trong Hiến pháp: Đại cử tri đoàn, và các thượng nghị sĩ do cơ quan lập pháp bang chọn cho đến khi Tu chính án thứ Mười bảy (1913) khiến họ ‘do dân bầu’.</li>
      </ul>
      <p>Hiến pháp được viết để cho phép cả ba mô hình, và sự cân bằng đã thay đổi: quyền bầu cử được mở rộng, bầu cử sơ bộ đã mở việc đề cử của đảng cho cử tri, và các nhóm lợi ích đã tăng lên nhiều.</p>
      <p>Câu hỏi thi mô tả một tình huống (một dự luật đưa ra cử tri, một liên minh các nhóm vận động, một chính sách do chuyên gia định hình) và hỏi nó thể hiện mô hình nào.</p>
    `,
    cam: { target: [ST.models, 2.6, 0], az: -4, el: 16, dist: 62 }, lit: 'plur', look: {}, scene: 'models',
    fig: "Ai chuyển ảnh hưởng vào chính sách",
  },
  {
    kicker: '1.3', title: "Quyền lực chính phủ và quyền cá nhân", sub: "Federalist 10 và Brutus No. 1",
    body: `
      <p class="lede">Một nước cộng hòa có thể lớn đến mức nào mà vẫn bảo vệ được các quyền? Madison cho rằng càng lớn càng tốt; Brutus cho rằng một nước cộng hòa rộng như Hoa Kỳ không thể tồn tại.</p>
      ${q("Bè phái là một số công dân, dù chiếm đa số hay thiểu số của toàn thể, được liên kết và thúc đẩy bởi một xung lực chung của đam mê hoặc lợi ích …", "Federalist No. 10 (Madison)")}
      <p>Madison (<b>Federalist No. 10</b>): nguyên nhân của bè phái nằm trong bản chất con người, ‘nguồn gốc phổ biến và bền bỉ nhất của các bè phái là sự phân chia tài sản khác nhau và không đồng đều.’ Muốn loại bỏ nguyên nhân thì phải hủy diệt tự do, nên ‘chỉ có thể tìm cách giải quyết bằng việc kiểm soát các TÁC ĐỘNG của nó.’ Giải pháp của ông là một nước cộng hòa rộng lớn:</p>
      ${q("Hãy mở rộng phạm vi, và bạn sẽ bao gồm nhiều đảng phái và lợi ích đa dạng hơn; điều đó khiến khó có khả năng một đa số của toàn thể có chung động cơ xâm phạm quyền của các công dân khác …", "Federalist No. 10")}
      <p>Trong hình (minh họa với số liệu giả định), một bè phái gồm ${F.small[0]} người chiếm ${pc(SMALL)} của một nước cộng hòa nhỏ có ${FN.small}: một đa số có thể đàn áp phần còn lại. Mở rộng phạm vi lên ${FN.large} người trong ${F.large.length} bè phái thì cùng ${F.large[0]} người đó chỉ còn ${pc(LARGE)}.</p>
      <p><b>Brutus No. 1</b>, của một người Chống Liên bang, lập luận ngược lại: ‘Trong một nước cộng hòa, phong tục, tình cảm và lợi ích của nhân dân phải tương đồng,’ và ‘một nước cộng hòa tự do không thể thành công trên một vùng đất rộng lớn như vậy.’ Ông cảnh báo rằng điều khoản cần thiết và thích đáng cùng điều khoản tối thượng sẽ để chính quyền quốc gia nuốt chửng các bang. Ông muốn quyền lực được giữ ở các chính quyền bang nhỏ hơn, gần dân hơn.</p>
    `,
    cam: { target: [ST.fac - 0.4, 1.8, 0], az: -4, el: 22, dist: 48 }, lit: 'faction', look: {}, scene: 'fac',
    fig: "Mở rộng phạm vi",
  },
  {
    kicker: '1.4', title: "Những thách thức của Điều khoản Liên bang", sub: "một liên minh hữu nghị vững chắc, nhưng quá yếu để cai trị",
    body: `
      <p class="lede">Chính quyền quốc gia đầu tiên, theo Điều khoản Liên bang (có hiệu lực từ ngày 1 tháng 3 năm 1781), được xây dựng để tránh một quyền lực trung ương mạnh. Nó tránh quá thành công.</p>
      ${q("Mỗi bang giữ chủ quyền, tự do và độc lập của mình, cùng mọi quyền hạn, thẩm quyền và quyền lợi không được Liên minh này trao rõ ràng cho Hợp chúng quốc trong Quốc hội họp.", "Articles of Confederation, Điều II")}
      <p>Các bang chỉ bị ràng buộc trong ‘một liên minh hữu nghị vững chắc’. Chính quyền quốc gia chỉ gồm một viện Quốc hội, mỗi bang một phiếu. Chính quyền này không thể:</p>
      <ul>
        <li><b>đánh thuế</b>: chỉ có thể xin tiền các bang, và họ thường không đóng;</li>
        <li><b>điều tiết thương mại</b> giữa các bang, vốn đánh thuế hàng hóa của nhau;</li>
        <li>giữ <b>quyền độc quyền đúc tiền</b>: các bang tự phát hành tiền tệ;</li>
        <li>thi hành luật của mình: không có <b>cơ quan hành pháp</b> và <b>hệ thống tòa án quốc gia</b>;</li>
        <li>hành động dễ dàng: các đạo luật lớn cần <b>9 trên 13 bang</b>, và sửa đổi Điều khoản cần <b>cả 13</b>.</li>
      </ul>
      <p>Hình tái hiện một thất bại có thật. Năm 1781, Quốc hội xin quyền thu thuế nhập khẩu 5 phần trăm. Vì là thay đổi Điều khoản nên cần mọi bang đồng ý. Rhode Island từ chối ngày 1 tháng 11 năm 1782 (sau đó Virginia rút lại sự chấp thuận, và Georgia không bao giờ trả lời), và chỉ một bang là đủ để làm đề xuất thất bại. Hình đã đơn giản hóa: mười hai bang đồng ý, một bang từ chối.</p>
      <p><b>Cuộc nổi dậy Shays</b> (1786–87): nông dân mắc nợ ở miền tây Massachusetts, đối mặt với thuế bang nặng và nguy cơ mất nông trại, đã đóng cửa các tòa án và vào tháng 1 năm 1787 tiến đánh kho vũ khí liên bang ở Springfield. Quốc hội không có quân đội hay tiền để ứng phó; bang dẹp cuộc nổi dậy bằng dân quân do tư nhân tài trợ. Với nhiều nhà lãnh đạo, điều đó chứng tỏ chính quyền quốc gia quá yếu, và nó góp phần đưa các đại biểu đến Philadelphia vào tháng 5 năm 1787.</p>
    `,
    cam: { target: [ST.articles, 1.8, 0], az: -4, el: 30, dist: 42 }, lit: 'votes', look: {}, scene: 'articles',
    fig: "Mười hai trên mười ba bang là chưa đủ",
  },
  {
    kicker: '1.5', title: "Constitutional Convention", sub: "những sự thỏa hiệp đã làm cho nó khả thi",
    body: `
      <p class="lede">Các đại biểu họp ở Philadelphia từ tháng 5 đến tháng 9 năm 1787 đã thay thế Điều khoản chứ không chỉ sửa đổi. Sự đồng thuận đạt được nhờ các thỏa hiệp.</p>
      <p><b>Đại diện.</b> Kế hoạch Virginia cho các bang lớn nhiều ghế hơn ở cả hai viện của một cơ quan lập pháp lưỡng viện, theo dân số; Kế hoạch New Jersey giữ một viện, mỗi bang một phiếu. <b>Thỏa hiệp Lớn (Connecticut)</b> lấy cả hai: Hạ viện theo dân số và Thượng viện có hai thượng nghị sĩ mỗi bang. Trong hình, ${M.HOUSE0} ghế của Hạ viện đầu tiên như Hiến pháp quy định (màu xanh) và ${M.SENATE0} thượng nghị sĩ (màu đỏ):</p>
      ${seats}
      <p><b>Thỏa hiệp Ba phần Năm.</b> Các đại biểu miền Nam muốn tính người bị bắt làm nô lệ vào đại diện; các đại biểu miền Bắc thì không. Số ghế và thuế trực thu sẽ được phân bổ bằng cách cộng vào dân số tự do ‘ba phần năm số Người khác’ (Điều I, Mục 2). Hội nghị cũng cấm Quốc hội cấm việc nhập khẩu người bị bắt làm nô lệ trước năm 1808 (Điều I, Mục 9).</p>
      <p><b>Đại cử tri đoàn.</b> Thay vì để Quốc hội bầu hoặc bầu trực tiếp trên toàn quốc, mỗi bang cử số đại cử tri bằng số thượng nghị sĩ cộng số hạ nghị sĩ của bang, và họ chọn tổng thống.</p>
      <p><b>Sửa đổi.</b> Các nhà soạn thảo làm cho Hiến pháp có thể thay đổi, nhưng chỉ khi có sự đồng thuận rộng rãi (Điều V, trang 1.6).</p>
    `,
    cam: { target: [ST.compromise, 2.0, 0], az: -14, el: 14, dist: 42 }, lit: 'senate', look: {}, scene: 'compromise',
    fig: "Hai viện, hai quy tắc",
  },
  {
    kicker: '1.5', title: "Việc phê chuẩn Hiến pháp Hoa Kỳ", sub: "Những người Liên bang, những người Chống Liên bang và chín bang",
    body: `
      <p class="lede">Điều VII tự đặt ra quy tắc riêng: ‘The Ratification of the Conventions of nine States, shall be sufficient for the Establishment of this Constitution between the States so ratifying the Same.’ (Việc phê chuẩn của các hội nghị của chín bang là đủ để thiết lập Hiến pháp này giữa các bang phê chuẩn nó.)</p>
      <p>Chín bang, không phải mười ba: quy tắc nhất trí của Các điều khoản Liên bang bị gạt sang một bên, và người dân được hỏi ý kiến thông qua các hội nghị đặc biệt chứ không phải qua cơ quan lập pháp của bang.</p>
      <p>Những người <b>Liên bang</b> (Hamilton, Madison, Jay, viết dưới bút danh ‘Publius’ trong Federalist Papers) ủng hộ Hiến pháp. Những người <b>Chống Liên bang</b> (Brutus, Patrick Henry) lo ngại một chính phủ quốc gia xa dân và không có tuyên ngôn nhân quyền. Cuộc đối đầu rất sít sao ở các bang lớn: Massachusetts ${S[5].vote}, Virginia ${S[9].vote}, New York ${S[10].vote}.</p>
      ${ratTable}
      <p>${NH.name} là bang thứ chín, vào ${M.dateStr(NH.date)}, và điều đó đã xác lập Hiến pháp. Virginia và New York, quá lớn để bị bỏ lại, theo sau trong vài tuần. Chính phủ mới bắt đầu hoạt động năm 1789. North Carolina và Rhode Island chỉ gia nhập sau khi chính phủ đã vận hành, và Rhode Island vào ${S[12].vote}.</p>
      <p>Một số bang phê chuẩn với điều kiện sẽ có các tu chính án tiếp theo. Madison đề xuất chúng tại Quốc hội khóa đầu tiên; mười tu chính án được phê chuẩn vào ngày 15 tháng 12 năm 1791: đó là <b>Tuyên ngôn Nhân quyền</b> (Bill of Rights), chiến thắng lâu dài của phe Chống Liên bang.</p>
      <p>Các thỏa hiệp để lại một số câu hỏi bỏ ngỏ. Cuộc tranh luận cũ về quyền lực quốc gia, quyền lực của bang và quyền cá nhân vẫn tiếp diễn trong những vấn đề như giám sát của chính phủ sau vụ tấn công 11/9 và vai trò của chính phủ quốc gia đối với các trường công.</p>`,
    cam: { target: [ST.ratify - 0.6, 1.2, 0], az: -3, el: 4, dist: 50 }, lit: 'ratified', look: {}, scene: 'ratify',
    fig: "Chín bang để thành luật",
  },
  {
    kicker: '1.6', title: "Các nguyên tắc của chính phủ Hoa Kỳ", sub: "phân quyền, kiềm chế và đối trọng, Federalist 51",
    body: `
      <p class="lede"><b>Phân quyền</b> trao việc làm luật, thi hành luật và xét xử theo luật cho ba nhánh khác nhau. <b>Kiềm chế và đối trọng</b> cho mỗi nhánh những cách để hạn chế các nhánh còn lại.</p>
      ${q("If men were angels, no government would be necessary. If angels were to govern men, neither external nor internal controls on government would be necessary. In framing a government which is to be administered by men over men, the great difficulty lies in this: you must first enable the government to control the governed; and in the next place oblige it to control itself.", "Federalist số 51 (Madison)")}
      <p>Phương pháp của ông: ‘Ambition must be made to counteract ambition.’ (Phải khiến tham vọng đối trọng với tham vọng.) Hãy trao cho mỗi nhánh phương tiện và động cơ để chống lại các nhánh khác. Hình sẽ lần lượt gửi từng biện pháp kiềm chế:</p>
      <ul>${M.CHECKS.map(c => `<li><b>${c.name}</b>: ${c.text} <i>Cần</i>: ${c.vote}.</li>`).join('')}</ul>
      <p>Các biện pháp khác: Thượng viện phê chuẩn hiệp ước với đa số hai phần ba; Quốc hội kiểm soát chi tiêu (quyền nắm ngân sách) và tuyên chiến, trong khi tổng thống là tổng tư lệnh.</p>
      <p>Federalist 51 bổ sung chế độ liên bang vào thiết kế này: ‘the power surrendered by the people is first divided between two distinct governments, and then the portion allotted to each subdivided among distinct and separate departments. Hence a double security arises to the rights of the people.’ (quyền lực mà người dân trao ra trước hết được chia cho hai chính phủ riêng biệt, rồi phần giao cho mỗi chính phủ lại được chia nhỏ cho các bộ phận riêng biệt và độc lập. Nhờ đó quyền của người dân có được sự bảo đảm kép.)</p>`,
    cam: { target: [ST.checks - 0.8, 3.6, 0], az: 12, el: 14, dist: 54 }, lit: 'check', look: {}, scene: 'checks',
    fig: "Tham vọng chống lại tham vọng",
  },
  {
    kicker: '1.5', title: "Sửa đổi Hiến pháp", sub: "Điều V: hai cách đề xuất, hai cách phê chuẩn",
    body: `
      <p class="lede">Điều V làm cho việc thay đổi trở nên khả thi, nhưng chỉ với đa số vượt trội ở hai giai đoạn: đề xuất ở cấp quốc gia, phê chuẩn bởi các bang.</p>
      ${q("The Congress, whenever two thirds of both Houses shall deem it necessary, shall propose Amendments to this Constitution, or, on the Application of the Legislatures of two thirds of the several States, shall call a Convention for proposing Amendments, which … shall be valid … when ratified by the Legislatures of three fourths of the several States, or by Conventions in three fourths thereof …", "Hiến pháp, Điều V")}
      <table class="data"><tr><th>giai đoạn</th><th>con đường</th><th>ngưỡng</th></tr>
        <tr><td>đề xuất</td><td>Quốc hội</td><td>hai phần ba của cả hai viện</td></tr>
        <tr><td>đề xuất</td><td>hội nghị quốc gia</td><td>được triệu tập theo yêu cầu của hai phần ba cơ quan lập pháp các bang</td></tr>
        <tr><td>phê chuẩn</td><td>cơ quan lập pháp các bang</td><td>ba phần tư số bang</td></tr>
        <tr><td>phê chuẩn</td><td>hội nghị của các bang</td><td>ba phần tư số bang</td></tr></table>
      <p>Với ${M.AMEND.states} bang, ba phần tư là ${M.NEED_STATES}: trong hình, một tu chính án do Quốc hội đề xuất được chuyển đến cơ quan lập pháp các bang và cần ${M.NEED_STATES} trong ${M.AMEND.states} ô vuông. Mười ba bang có thể chặn bất kỳ tu chính án nào.</p>
      <p>Tất cả ${M.AMEND.ratified} tu chính án đều do Quốc hội đề xuất; chưa bao giờ có hội nghị quốc gia nào được triệu tập. Tất cả trừ một tu chính án được cơ quan lập pháp các bang phê chuẩn; Tu chính án thứ Hai mươi mốt (1933, chấm dứt Cấm rượu) được chuyển đến các hội nghị của bang.</p>
      <p>Quy trình này mang tính <b>liên bang</b> theo thiết kế: các bang, chứ không phải dân số cả nước, là bên phê chuẩn. Đó cũng là lý do có rất ít tu chính án.</p>`,
    cam: { target: [ST.amend + 0.2, 2.4, 0], az: -4, el: 8, dist: 56 }, lit: 'states50', look: {}, scene: 'amend',
    fig: "Hai phần ba, rồi ba phần tư",
  },
  {
    kicker: '1.7', title: "Các bang và chính phủ liên bang", sub: "quyền lực độc quyền, quyền lực bảo lưu và quyền lực đồng thời; Federalist 39",
    body: `
      <p class="lede"><b>Chế độ liên bang</b> phân chia quyền lực giữa chính phủ quốc gia và các chính quyền bang, mỗi bên có quyền lực riêng đối với cùng một nhóm người dân.</p>
      <ul>
        <li>Quyền lực <b>độc quyền</b> (được ủy quyền, hay được liệt kê) chỉ thuộc về chính phủ quốc gia: đúc tiền, tuyên chiến, ký hiệp ước, điều tiết thương mại giữa các bang và với nước ngoài.</li>
        <li>Quyền lực <b>bảo lưu</b> thuộc về các bang, theo Tu chính án thứ Mười: ‘The powers not delegated to the United States by the Constitution, nor prohibited by it to the States, are reserved to the States respectively, or to the people.’ (Những quyền lực không được Hiến pháp ủy cho Hoa Kỳ, cũng không bị Hiến pháp cấm đối với các bang, được bảo lưu cho các bang hoặc cho người dân.) Gồm bầu cử, chính quyền địa phương, thương mại trong phạm vi một bang, và <b>quyền hạn cảnh sát</b> về sức khỏe, an toàn, đạo đức và giáo dục.</li>
        <li>Quyền lực <b>đồng thời</b> do cả hai cấp nắm giữ: đánh thuế, vay nợ, làm luật và thi hành luật, lập tòa án. Trong hình, chúng trải ra trên cả hai cấp.</li>
      </ul>
      <p><b>Federalist số 39</b> của Madison đã trả lời lời cáo buộc rằng Hiến pháp tạo ra một chính phủ quốc gia ‘hợp nhất’:</p>
      ${q("The proposed Constitution, therefore, is, in strictness, neither a national nor a federal Constitution, but a composition of both.", "Federalist số 39 (Madison)")}
      <p>Mang tính quốc gia, vì nó tác động trực tiếp lên từng cá nhân và Hạ viện đại diện cho người dân; mang tính liên bang, vì các bang đã phê chuẩn nó, Thượng viện đại diện cho các bang, và thẩm quyền của nó ‘extends to certain enumerated objects only, and leaves to the several States a residuary and inviolable sovereignty over all other objects.’ (chỉ mở rộng đến một số đối tượng được liệt kê, và để lại cho các bang chủ quyền còn lại, bất khả xâm phạm đối với mọi đối tượng khác.)</p>`,
    cam: { target: [ST.levels, 2.6, 0], az: -14, el: 16, dist: 46 }, lit: 'powers', look: {}, scene: 'levels',
    fig: "Mỗi quyền lực nằm ở đâu",
  },
  {
    kicker: '1.7', title: "Tiền và các yêu cầu bắt buộc", sub: "chế độ liên bang tài khóa: trợ cấp, điều kiện và các yêu cầu bắt buộc",
    body: `      <p class="lede">Chính phủ liên bang thu phần lớn tiền thuế. <b>Chủ nghĩa liên bang tài khóa</b> dùng số tiền đó (trợ cấp) và các yêu cầu bắt buộc (mandates) để định hướng những gì các bang làm.</p>
      <ul>
        <li><b>Chia sẻ nguồn thu</b> (revenue sharing) cấp tiền gần như không hạn chế cách sử dụng; đây là hình thức ít được dùng nhất (chương trình 1972–86 đã kết thúc).</li>
        <li><b>Trợ cấp có mục tiêu</b> (categorical grants) chi trả cho một mục đích hẹp, kèm điều kiện (strings) về cách chi tiền. Phần lớn viện trợ liên bang theo cách này. Các điều kiện giúp Washington kiểm soát.</li>
        <li><b>Trợ cấp khoán</b> (block grants) chi trả cho một lĩnh vực rộng (phát triển cộng đồng, dịch vụ xã hội) và để bang tự quyết định cách thực hiện. Các bang ưa chuộng loại này. Cải cách phúc lợi năm 1996 biến chương trình hỗ trợ tiền mặt chính thành một khoản trợ cấp khoán, TANF.</li>
        <li><b>Mandates</b> là các yêu cầu bắt buộc. Một mandate có tài trợ đi kèm tiền; một <b>mandate không được tài trợ</b> thì không, nên bang phải tự trả chi phí để tuân thủ. Đạo luật Người khuyết tật Hoa Kỳ (Americans with Disabilities Act, 1990) là một ví dụ điển hình. Quốc hội đã hạn chế các mandate mới bằng Unfunded Mandates Reform Act năm 1995.</li>
      </ul>
      <p>Các điều kiện có thể vượt ra ngoài mục đích của khoản trợ cấp. National Minimum Drinking Age Act (1984) giữ lại một phần tiền đường cao tốc liên bang của bang nếu bang không đặt tuổi uống rượu là 21. Trong vụ <i>South Dakota v. Dole</i> (1987, 7–2), Tòa án giữ nguyên đạo luật: mất 5 phần trăm số tiền là sự khuyến khích, không phải ép buộc. Trong vụ <i>NFIB v. Sebelius</i> (2012), Tòa án cho rằng ranh giới đã bị vượt qua: đe dọa cắt toàn bộ tiền Medicaid hiện có của bang để buộc bang mở rộng Medicaid theo Affordable Care Act là cưỡng ép.</p>
      <p>Trong hình: năm đồng xu, mỗi đồng buộc vào một sợi dây riêng (trợ cấp có mục tiêu), một khoản tiền lớn buộc bằng sợi dây lỏng (trợ cấp khoán), và một mệnh lệnh không kèm tiền (mandate không được tài trợ).</p>`,
    cam: { target: [ST.grants, 3.2, 0], az: -6, el: 8, dist: 42 }, lit: 'strings', look: {}, scene: 'grants',
    fig: "Tiền kèm điều kiện",
  },
  {
    kicker: '1.8', title: "McCulloch v. Maryland (1819)", sub: "quyền hạn ngầm định và tính tối thượng của quốc gia",
    body: `
      <p class="lede">Hiến pháp liệt kê các quyền lực của Quốc hội, rồi thêm một điều khoản mở rộng chúng: điều khoản <b>cần thiết và thích đáng</b> (điều khoản co giãn).</p>
      ${q("To make all Laws which shall be necessary and proper for carrying into Execution the foregoing Powers, and all other Powers vested by this Constitution in the Government of the United States, or in any Department or Officer thereof.", "Điều I, Khoản 8, điều khoản 18")}
      <p><b>Bối cảnh vụ án.</b> Năm 1816, Quốc hội thành lập Ngân hàng Hoa Kỳ thứ hai. Maryland đánh thuế các tờ tiền của chi nhánh ngân hàng ở Baltimore; thủ quỹ của chi nhánh là James McCulloch từ chối nộp thuế.</p>
      <p><b>Phán quyết</b> (nhất trí, Chánh án Marshall): (1) Quốc hội có thể lập ngân hàng. Không điều khoản nào nhắc đến ngân hàng, nhưng đó là phương tiện để thực thi các quyền lực được liệt kê (đánh thuế, vay mượn, điều tiết thương mại, thành lập quân đội): một <b>quyền lực ngầm định</b>. “Hãy để mục đích là chính đáng, nằm trong phạm vi của hiến pháp, thì mọi phương tiện thích hợp, rõ ràng phù hợp với mục đích đó, không bị cấm, mà phù hợp với câu chữ và tinh thần của hiến pháp, đều hợp hiến.” (2) Maryland không thể đánh thuế ngân hàng này. Theo <b>điều khoản tối cao</b> (Điều VI), Hiến pháp và các đạo luật liên bang “là luật tối cao của đất nước”, và “quyền đánh thuế bao hàm quyền phá hủy”.</p>
      <p>Trong hình: ngân hàng đứng trên các trụ cột là những quyền lực được liệt kê; thuế của Maryland bị chặn lại tại điều khoản tối cao.</p>
      <p><b>Vì sao quan trọng:</b> cách hiểu rộng về quyền lực quốc gia, và luật quốc gia đứng trên luật bang. Tòa án đã giải quyết dứt điểm câu trả lời của phe Liên bang trước nỗi lo của Brutus.</p>`,
    cam: { target: [ST.implied + 1.4, 2.8, 0], az: -8, el: 10, dist: 52 }, lit: 'bank', look: {}, scene: 'implied',
    fig: "Một quyền hạn ngầm định và tính tối thượng",
  },
  {
    kicker: '1.8', title: "Điều khoản thương mại và vụ United States v. Lopez", sub: "quyền lực quốc gia vươn xa đến đâu",
    body: `
      <p class="lede">Quốc hội có thể “điều tiết thương mại với nước ngoài, giữa các bang và với các bộ lạc người da đỏ” (Điều I, Mục 8). Từ thập niên 1930, Tòa án hiểu cụm “giữa các bang” rộng đến mức bao trùm hầu hết mọi hoạt động.</p>
      <p><b><i>United States v. Lopez</i></b> (1995, 5–4, Chánh án Rehnquist). Một học sinh lớp cuối trung học ở Texas mang súng ngắn đến trường và bị truy tố theo Đạo luật Khu vực trường học không có súng năm 1990 của liên bang. Phán quyết: đạo luật vượt quá quyền thương mại. Mang súng gần trường không phải là hoạt động kinh tế mà qua sự lặp lại sẽ ảnh hưởng đáng kể đến thương mại giữa các bang; đó là vấn đề thuộc quyền cảnh sát của các bang. Lần đầu tiên kể từ thập niên 1930, Tòa án bác bỏ một đạo luật liên bang vì vượt ngoài điều khoản thương mại, dấu hiệu của việc siết lại giới hạn đối với quyền lực liên bang.</p>
      <p>So sánh với <i>Gonzales v. Raich</i> (2005, 6–3): Đạo luật Chất kiểm soát có thể cấm cần sa trồng tại nhà để dùng chữa bệnh theo luật California, vì việc trồng nó là một phần của một loại hoạt động kinh tế, một thị trường quốc gia, mà Quốc hội có thể điều tiết. Hình kiểm tra cả hai đạo luật theo điều khoản này: một đạo luật có mối liên hệ kinh tế (cái chốt) và đứng vững; một đạo luật không có và bị bác bỏ.</p>
      <p>Hai tu chính án định khung cho những cuộc tranh cãi này. <b>Tu chính án thứ Mười</b> dành các quyền lực chưa được ủy thác cho các bang (cơ sở cho những giới hạn như <i>Printz v. United States</i>, 1997: Quốc hội không thể ra lệnh cho viên chức bang tiến hành kiểm tra lý lịch liên bang). <b>Tu chính án thứ Mười bốn</b> (1868) ràng buộc các bang: “không bang nào được tước đoạt sinh mạng, tự do hay tài sản của bất kỳ người nào mà không qua thủ tục pháp lý thích đáng; cũng không được từ chối bất kỳ người nào thuộc thẩm quyền của mình sự bảo hộ ngang nhau của pháp luật”, và nhờ đó các tòa án liên bang áp dụng phần lớn Tuyên ngôn Nhân quyền cho các bang (Chương 3).</p>`,
    cam: { target: [ST.commerce, 3.4, 0], az: -6, el: 8, dist: 30 }, lit: 'law', look: {}, scene: 'commerce',
    fig: "Có dựa trên thương mại không?",
  },
  {
    kicker: '1.9', title: "Chế độ liên bang trong thực tế", sub: "từ bánh nhiều lớp đến bánh vân cẩm thạch, rồi quay lại nghiêng về các bang",
    body: `      <p class="lede">Sự cân bằng giữa các cấp đã thay đổi theo thời gian, và chủ nghĩa liên bang cho mọi cuộc tranh cãi chính sách nhiều nơi để giành thắng lợi.</p>
      <p><b>Chủ nghĩa liên bang kép</b> (bánh nhiều lớp): mỗi cấp có quyền tối cao trong phạm vi riêng, các lớp tách biệt nhau, mô hình này tồn tại qua phần lớn thế kỉ 1800. <b>Chủ nghĩa liên bang hợp tác</b> (bánh cẩm thạch): các cấp trộn lẫn trong cùng các chương trình, tiền và quy định của liên bang chạy xuyên qua bộ máy điều hành của bang, từ Chính sách Kinh tế Mới (New Deal) những năm 1930 và Xã hội Vĩ đại (Great Society) những năm 1960. Hình này trộn cái này vào cái kia rồi trở lại.</p>
      <p><b>Phân quyền</b> (devolution) trả trách nhiệm về cho các bang: trợ cấp khoán, cải cách phúc lợi năm 1996, và các phán quyết như <i>Lopez</i>.</p>
      <p>Chủ nghĩa liên bang trong thực tế:</p>
      <ul>
        <li><b>Nhiều điểm tiếp cận.</b> Một nhóm thất bại ở Quốc hội có thể thử ở cơ quan lập pháp bang, thống đốc, tòa án bang hoặc một biện pháp đưa ra bỏ phiếu.</li>
        <li><b>Các bang như phòng thí nghiệm</b>: chính sách khác nhau, và những chính sách thành công lan rộng. Nhiều bang đã hợp pháp hóa cần sa, trong khi nó vẫn là chất bị kiểm soát theo luật liên bang; <i>Raich</i> nghĩa là luật liên bang vẫn áp dụng ở đó.</li>
        <li><b>Khủng hoảng chung.</b> Ứng phó thiên tai, đại dịch và hệ thống đường cao tốc cần cả hai cấp: ai dẫn dắt và ai chi trả là một câu hỏi về chủ nghĩa liên bang.</li>
      </ul>
      <p>Câu hỏi thi đưa ra một tình huống và hỏi cấp nào hành động, theo điều khoản hay tu chính án nào, và liệu luật liên bang có vượt qua một thách thức như <i>Lopez</i> hay không.</p>`,
    cam: { target: [ST.cake, 2.6, 0], az: -12, el: 18, dist: 26 }, lit: 'cake', look: {}, scene: 'cake',
    fig: "Bánh nhiều lớp, bánh vân đá",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const chk = s => M.CHECKS[M.checkAt(s).k];
const facW = s => M.facW(M.U(s, 'fac'));
const art = s => M.U(s, 'articles');
const rat = s => M.ratCount(M.U(s, 'ratify'));
export const PLATES = {
  charter: { text: "Hiến pháp: mỗi nhánh quyền lực tồn tại là nhờ Hiến pháp trao quyền, và chỉ trong phạm vi mà Hiến pháp trao.", facts: () => [['signed', "17 September, 1787"], ["có hiệu lực", `${M.dateStr(NH.date)} (bang thứ chín)`]] },
  congress: { text: "Điều I: Quốc hội làm luật. Hai viện, mỗi viện kiềm chế viện kia: một dự luật phải được cả hai viện thông qua.", facts: () => [["Hạ viện", "theo dân số; nhiệm kì hai năm"], ["Thượng viện", "mỗi bang hai người; nhiệm kì sáu năm"]] },
  pres: { text: "Điều II: tổng thống thi hành luật, chỉ huy các lực lượng vũ trang, ký kết điều ước và đề cử thẩm phán, mỗi quyền đều có một cơ chế kiềm chế đi kèm.", facts: () => [["kiểm soát Quốc hội", 'veto'], ["bị kiểm soát bởi", "phủ quyết bị bác bỏ, luận tội, Thượng viện phê chuẩn"]] },
  court: { text: "Điều III: các tòa án liên bang xét xử các vụ việc theo Hiến pháp và luật liên bang. Thẩm phán giữ chức khi còn cư xử đúng mực, nên được bảo vệ khỏi các nhánh khác.", facts: () => [['checks', "quyền xét lại tính hợp hiến của luật (Marbury v. Madison, 1803)"], ["bị kiểm soát bởi", "bổ nhiệm, phê chuẩn, luận tội"]] },
  check: { text: "Cơ chế kiềm chế đang chuyển từ nhánh này sang nhánh khác.", facts: s => { const c = chk(s); return [['check', c.name], ['needs', c.vote], ['', c.text]]; } },
  people: { text: "Nhân dân: theo lời Tuyên ngôn Độc lập, “được Tạo hóa ban cho những quyền không thể tước bỏ”.", facts: () => [['rights', "sự sống, tự do, mưu cầu hạnh phúc"]] },
  consent: { text: "Sự đồng thuận của người bị trị: nguồn gốc của “quyền lực chính đáng” của chính quyền, được trao đi, và trong hình thì bị thu hồi.", facts: s => [['now', M.contractStep(M.U(s, 'contract'))]] },
  gov: { text: "Chính quyền được lập ra để bảo đảm các quyền. Khi nó trở nên phá hoại những mục đích đó, Tuyên ngôn nói, nhân dân có thể thay đổi hoặc xóa bỏ nó.", facts: s => [['now', M.contractStep(M.U(s, 'contract'))]] },
  part: { text: "Dân chủ tham gia: sự tham gia rộng rãi vào chính trị và xã hội dân sự; ảnh hưởng đến từ mọi người.", facts: () => [['examples', "sáng kiến bỏ phiếu, trưng cầu dân ý, họp cư dân thị trấn"]] },
  plur: { text: "Dân chủ đa nguyên: hoạt động theo nhóm; các nhóm cạnh tranh, và chính sách là kết quả của cuộc đấu đó.", facts: () => [['examples', "nhóm lợi ích, vận động hành lang, liên minh"]] },
  elite: { text: "Dân chủ tinh hoa: sự tham gia hạn chế; một thiểu số có học vấn cao hơn và giàu hơn nắm ảnh hưởng.", facts: () => [['examples', "Cử tri đoàn; thượng nghị sĩ do cơ quan lập pháp bang chọn trước năm 1913"]] },
  republic: { text: "Nền cộng hòa: quy mô mở rộng từ nhỏ đến lớn. Minh họa lập luận của Madison với số liệu giả định.", facts: s => { const sz = M.facSizes(facW(s)); return [['people', `${sz.reduce((a, b) => a + b)}`], ['factions', `${sz.filter(n => n > 0).length}`]]; } },
  faction: { text: "Một phe phái, luôn là cùng 22 người: chiếm đa số trong nền cộng hòa nhỏ, nhưng là một thiểu số nhỏ trong nền cộng hòa lớn.", facts: s => [["phần của nó", pc(M.facShare(facW(s)))], ["đa số?", M.facShare(facW(s)) > 0.5 ? 'yes' : 'no']] },
  others: { text: "Các phe phái khác: trong nền cộng hòa lớn, có nhiều lợi ích, không lợi ích nào tự mình chi phối được đa số.", facts: s => { const sz = M.facSizes(facW(s)); return [["các phe phái khác", `${sz.filter(n => n > 0).length - 1}`]]; } },
  share: { text: "Tỉ lệ của phe phái trong toàn thể, so với mức 50% cần có để thành đa số.", facts: s => [['share', pc(M.facShare(facW(s)))], ["nước cộng hòa nhỏ", pc(SMALL)], ["nước cộng hòa lớn", pc(LARGE)]] },
  states13: { text: "Mười ba bang, mỗi bang có chủ quyền. Điều khoản Liên bang là “một liên minh hữu nghị vững chắc”, không phải một chính quyền đứng trên các cá nhân.", facts: () => [["các đạo luật quan trọng", `${M.ART.laws} trên 13 bang`], ['amendments', "cả 13"]] },
  confed: { text: "Quốc hội Liên bang: một viện, mỗi bang một phiếu. Quốc hội này không thể đánh thuế, điều tiết thương mại giữa các bang, hay cưỡng chế thi hành luật của mình.", facts: () => [['executive', 'none'], ["tòa án quốc gia", 'none'], ["có hiệu lực", "1 March, 1781"]] },
  votes: { text: "Một tu chính án cho Điều khoản Liên bang (ở đây là thuế nhập khẩu năm 1781, được đơn giản hóa): mười hai bang đồng ý, Rhode Island từ chối, và tu chính án thất bại.", facts: s => [['voted', `${M.artVoted(art(s))} trên 13`], ['agree', `${M.artYes(art(s))}`], ['needed', `${M.ART.need}`]] },
  house: { text: "Hạ viện, theo dân số: số ghế của Hạ viện đầu tiên theo quy định của Điều I, Mục 2, cho đến cuộc điều tra dân số đầu tiên.", facts: () => [['seats', `${M.HOUSE0}`], ['most', "Virginia, 10"], ['fewest', "Delaware và Rhode Island, 1"]] },
  senate: { text: "Thượng viện: mỗi bang hai ghế, nên các bang nhỏ ngang bằng các bang lớn ở đây. Đó là Thỏa hiệp Lớn (Thỏa hiệp Connecticut).", facts: () => [['senators', `${M.SENATE0}`], ["được chọn bởi", "cơ quan lập pháp bang, cho đến Tu chính án thứ Mười bảy (1913)"]] },
  row13: { text: "Mười ba bang, từ bắc xuống nam.", facts: () => [['states', '13']] },
  ratified: { text: "Mỗi khối bang xuất hiện vào ngày hội nghị của bang đó phê chuẩn. Màu đỏ: chín bang đã thành lập nó; màu xanh: bốn bang sau đó.", facts: s => { const k = rat(s); return k ? [['ratified', `${k} trên 13`], ['latest', `${S[k - 1].name}, ${M.dateStr(S[k - 1].date)}`], ...(S[k - 1].vote ? [['vote', S[k - 1].vote]] : [])] : [['ratified', "0 trên 13"]]; } },
  nine: { text: "Điều VII: chín hội nghị bang là đủ để thiết lập Hiến pháp giữa các bang đã phê chuẩn.", facts: () => [['ninth', `${NH.name}, ${M.dateStr(NH.date)}`], ['vote', NH.vote]] },
  propose: { text: "Giai đoạn một: đề xuất, bởi hai phần ba của cả hai viện Quốc hội, hoặc bởi một hội nghị được triệu tập theo yêu cầu của hai phần ba các cơ quan lập pháp bang (chưa từng được dùng).", facts: () => [["Quốc hội", "hai phần ba số thành viên của mỗi viện"], ['convention', "chưa từng được triệu tập"]] },
  ratify3: { text: "Giai đoạn hai: phê chuẩn bởi ba phần tư số bang, thông qua cơ quan lập pháp hoặc hội nghị đặc biệt của bang. Quốc hội chọn cách nào.", facts: () => [["số bang cần thiết", `${M.NEED_STATES} of ${M.AMEND.states}`], ["qua các đại hội", "chỉ một lần: Tu chính án thứ Hai mươi mốt"]] },
  paths: { text: "Bốn con đường qua Điều V. Cả 27 tu chính án đều đi qua Quốc hội.", facts: () => [['amendments', `${M.AMEND.ratified}`]] },
  states50: { text: "Năm mươi bang; ba phần tư trong số đó phải phê chuẩn. Mười ba bang có thể chặn lại.", facts: s => [['ratified', `${M.amendU(M.U(s, 'amend')).states}`], ['needed', `${M.NEED_STATES}`]] },
  national: { text: "Chính quyền quốc gia: những quyền lực mà Hiến pháp ủy thác, được liệt kê hoặc được ngầm định bởi điều khoản cần thiết và thích đáng.", facts: () => [['exclusive', M.POWERS.exclusive.join('; ')]] },
  statelvl: { text: "Các bang: mọi quyền lực không được ủy thác cho chính quyền quốc gia và không bị cấm đối với các bang (Tu chính án thứ Mười), bao gồm quyền cảnh sát.", facts: () => [['reserved', M.POWERS.reserved.join('; ')]] },
  powers: { text: "Mỗi quyền lực nằm ở đúng chỗ của nó: độc quyền (đỏ, quốc gia), dành riêng (xanh, các bang), đồng thời (đỏ và xanh, cả hai).", facts: () => [['concurrent', M.POWERS.concurrent.join('; ')]] },
  treasury: { text: "Chính quyền quốc gia, nơi thu phần lớn nguồn thu thuế và chuyển một phần cho các bang.", facts: () => [['tools', "trợ cấp có mục tiêu, các yêu cầu bắt buộc"]] },
  three: { text: "Ba bang, mỗi bang là đối tượng nhận của một công cụ.", facts: s => [['now', M.GRANTS[M.grantAt(s).k].name]] },
  money: { text: "Trợ cấp: tiền từ chính quyền quốc gia chuyển cho các bang.", facts: () => [['categorical', "mục đích hẹp, điều kiện chặt chẽ"], ['block', "mục đích rộng, bang tự quyết"]] },
  strings: { text: "Các điều kiện: nhiều ràng buộc đối với trợ cấp có mục tiêu, một ràng buộc lỏng đối với trợ cấp khoán, và một nhiệm vụ không kèm kinh phí chỉ toàn điều kiện mà không có tiền.", facts: s => { const g = M.GRANTS[M.grantAt(s).k]; return [['now', g.name], ['', g.text]]; } },
  enumerated: { text: "Các quyền lực được liệt kê trong Điều I, Mục 8, mà Marshall dựa vào để bảo vệ ngân hàng.", facts: () => [['pillars', M.MCC.pillars.join('; ')]] },
  bank: { text: "Ngân hàng Hoa Kỳ thứ hai: không điều khoản nào nêu tên nó, nhưng nó là phương tiện cần thiết và thích đáng cho các mục đích được liệt kê, một quyền lực ngầm định.", facts: () => [['case', "McCulloch v. Maryland (1819)"], ['vote', M.MCC.vote], ['opinion', "Chánh án Marshall"]] },
  maryland: { text: "Maryland, bang đã đánh thuế ngân hàng. Một bang không được đánh thuế một công cụ của chính phủ quốc gia.", facts: () => [['held', "‘quyền đánh thuế bao hàm quyền hủy diệt’"]] },
  supremacy: { text: "Điều VI: Hiến pháp, các đạo luật liên bang và các hiệp ước là ‘luật tối cao của đất nước’; luật của bang phải nhường chỗ khi có xung đột.", facts: () => [["được dùng trong", "McCulloch, bác bỏ thuế của Maryland"]] },
  commerceclause: { text: "Điều khoản thương mại: Quốc hội có thể điều chỉnh hoạt động thương mại giữa các bang. Phạm vi của điều khoản này quyết định một đạo luật liên bang được can thiệp đến đâu.", facts: () => [['text', "Điều I, Khoản 8, điều khoản 3"]] },
  law: { text: "Một đạo luật liên bang được kiểm tra theo điều khoản thương mại. Đạo luật điều chỉnh hoạt động kinh tế ảnh hưởng đáng kể đến thương mại giữa các bang thì có hiệu lực; đạo luật không như vậy thì bị bác bỏ.", facts: s => { const c = M.COM[M.comAt(s).k]; return [['law', c.name], ['case', `${c.case} (${c.year})`], ['vote', c.vote], ['held', c.holds ? "nằm trong quyền điều tiết thương mại" : "vượt ngoài quyền điều tiết thương mại"], ['why', c.why]]; } },
  cake: { text: "Màu đỏ là quốc gia, màu xanh là bang: các tầng tách biệt trong chủ nghĩa liên bang kép, hòa trộn vào nhau trong chủ nghĩa liên bang hợp tác.", facts: s => [['now', M.cakeW(M.U(s, 'cake')) < 0.5 ? "nhị nguyên (bánh nhiều lớp)" : "hợp tác (bánh vân đá)"]] },
  plate: { text: "Một bản Hiến pháp chung cho cả hai cấp.", facts: () => [['framework', "Hiến pháp"]] },
};
