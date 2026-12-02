// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, HX, SX } from './world.js';

const n = x => x.toLocaleString('en-US');
const pc = (x, d = 0) => `${(100 * x).toFixed(d)}%`;
const B = M.BILLS, V0 = M.VOTES[0], V1 = M.VOTES[1];
const H = M.HOUSE, S = M.SENATE, D = M.DISTRICTS;
const q = (text, by) => `<blockquote>“${text}”${by ? ` (${by})` : ''}</blockquote>`;

export const PAGES = [
  {
    kicker: "Chương 2", title: "Tương tác giữa các nhánh của chính quyền", sub: "Quốc hội, tổng thống, tòa án và bộ máy hành chính",
    body: `
      <p class="lede">Hiến pháp trao cho mỗi nhánh quyền lực riêng và khiến mỗi nhánh phải phụ thuộc vào các nhánh khác để sử dụng chúng.</p>
      <p>Hình là Quốc hội đang làm việc: ${H.seats} ghế của Hạ viện và ${S.seats} của Thượng viện, đang biểu quyết một dự luật (số phiếu là giả định). Ghế của mỗi thành viên nâng lên màu đỏ nếu tán thành hoặc chuyển sang màu xám nếu phản đối khi điểm danh. Các bảng kiểm phiếu cho thấy ngưỡng mà mỗi cuộc biểu quyết phải đạt.</p>
      <p>Ở Hạ viện, dự luật cần đa số: ${V0.house} phiếu tán thành là thông qua. Ở Thượng viện, ${V0.senate} phiếu tán thành cũng là đa số, nhưng chưa đủ ${S.cloture} cần thiết để chấm dứt tranh luận. Một nhóm thiểu số thượng nghị sĩ kiên quyết có thể chặn dự luật.</p>
      <p>Đó là chương này thu nhỏ: quyền lực được chia sẻ, và quy tắc của mỗi thiết chế quyết định các thiết chế khác có thể làm gì. Chương này bàn về Quốc hội (2.1–2.3), tổng thống (2.4–2.7), tòa án (2.8–2.11) và bộ máy hành chính (2.12–2.14), rồi cách bốn bên cùng hoạch định chính sách (2.15). Đây là đơn vị lớn nhất của kỳ thi AP: 25–36% số điểm.</p>
`,
    cam: { target: [ST.ch - 0.6, 1.0, -2.0], az: 0, el: 32, dist: 56 }, lit: 'house', look: {}, scene: 'ch',
    fig: "Quốc hội biểu quyết",
  },
  {
    kicker: '2.1', title: "Quốc hội: Thượng viện và Hạ viện", sub: "hai viện, được thiết kế để khác nhau",
    body: `
      <p class="lede">Quốc hội Hoa Kỳ theo chế độ <b>lưỡng viện</b>: Thượng viện đại diện cho các bang một cách bình đẳng, Hạ viện đại diện cho người dân.</p>
      <p>Cả hai đều dựa trên <b>chủ nghĩa cộng hòa</b>: ý chí của nhân dân đến được với chính quyền qua các cuộc tranh luận và bỏ phiếu của những người đại diện do dân bầu.</p>
      <ul>
        <li><b>Hạ viện</b>: ${H.seats} thành viên, số ghế được chia cho các bang theo dân số sau mỗi cuộc điều tra dân số. Nhiệm kì hai năm; tối thiểu ${H.age} tuổi và là công dân ${H.cit} năm. Sau cuộc điều tra dân số năm 2020, trung bình mỗi thành viên đại diện cho ${n(H.perSeat)} người.</li>
        <li><b>Thượng viện</b>: mỗi bang có hai thượng nghị sĩ, tổng cộng ${S.seats}. Nhiệm kì sáu năm, luân phiên để cứ hai năm lại bầu một phần ba; tối thiểu ${S.age} tuổi và là công dân ${S.cit} năm. Trước đây do cơ quan lập pháp bang chọn, cho đến khi Tu chính án thứ Mười bảy (1913) quy định bầu trực tiếp.</li>
      </ul>
      <p>Mỗi viện có quyền hạn riêng. <b>Hạ viện</b> khởi xướng các dự luật về thu ngân sách và luận tội (buộc tội) quan chức bằng đa số phiếu. <b>Thượng viện</b> xét xử các vụ luận tội (cần hai phần ba để kết tội), đưa ra <b>lời khuyên và sự chấp thuận</b> đối với các đề cử của tổng thống (đa số phiếu) và các hiệp ước (hai phần ba số thượng nghị sĩ có mặt; sau đó tổng thống phê chuẩn).</p>
      <p>Quy mô và nhiệm kì định hình cách hành xử. Tranh luận ở Hạ viện ${H.seats} thành viên mang tính hình thức hơn, theo quy tắc chặt chẽ và do đa số kiểm soát; ở Thượng viện ${S.seats} thành viên thì lỏng hơn, và mỗi thượng nghị sĩ có nhiều quyền trì hoãn hơn. Mọi ghế Hạ viện đều được bầu lại hai năm một lần; chỉ một phần ba Thượng viện được bầu, nên Thượng viện là cơ quan <b>liên tục</b>. Hệ thống hai đảng chi phối cả hai viện.</p>
      <p><b>Quyền hạn được liệt kê</b> trong Điều I, Mục 8, cùng với <b>quyền hạn ngụ ý</b> của điều khoản cần thiết và thích đáng (<i>McCulloch v. Maryland</i>, Chương 1), cho phép Quốc hội thông qua ngân sách, đánh thuế, vay nợ và đúc tiền; tuyên chiến và cấp ngân sách cho lực lượng vũ trang; đặt ra quy tắc nhập quốc tịch; điều tiết thương mại giữa các bang; thành lập các tòa án liên bang dưới Tòa án Tối cao và quy định thẩm quyền của chúng; và giám sát ngành hành pháp cùng các cơ quan của nó.</p>`,
    cam: { target: [SX, 1.0, -1.6], az: 4, el: 28, dist: 30 }, lit: 'senate', look: {}, scene: 'ch',
    fig: "Thượng viện",
  },
  {
    kicker: '2.2', title: "Các ủy ban và lãnh đạo", sub: "nơi dự luật được soạn thảo, và nơi phần lớn bị bỏ rơi",
    body: `
      <p class="lede">Hai viện khác nhau có chủ ý, và sự khác biệt này quyết định cách một dự luật trở thành luật.</p>
      <p>Các lãnh đạo điều hành từng viện. <b>Chủ tịch Hạ viện</b> do đa số Hạ viện bầu, chủ tọa công việc lập pháp của viện, cùng với các thủ lĩnh đa số và thiểu số và các whip. Ở Thượng viện, phó tổng thống chủ tọa nhưng chỉ bỏ phiếu khi cần phá thế hòa; <b>thủ lĩnh đa số</b> sắp xếp lịch trình nghị trường.</p>
      <p>Cả hai viện chuyển dự luật cho các <b>ủy ban</b>, nơi tổ chức điều trần, tranh luận và <b>chỉnh sửa</b> dự luật bằng các sửa đổi và bổ sung. Đảng đa số nắm mọi ghế chủ tịch ủy ban và đa số ghế ở hầu hết các ủy ban (các ủy ban đạo đức chia đều). Các loại ủy ban: <b>thường trực</b> (lâu dài, theo lĩnh vực, như Ủy ban Phân bổ ngân sách), <b>chuyên trách</b> (tạm thời, thường để điều tra), <b>liên viện</b> (gồm thành viên của cả hai viện) và <b>hội nghị</b> (để dung hòa bản dự luật của Hạ viện và Thượng viện).</p>
      <p>Ủy ban là nơi phần lớn dự luật bị bỏ rơi. Tại Quốc hội khóa 118 (2023–24), có ${n(B[0].n)} dự luật được đưa ra; các ủy ban báo cáo ${n(B[1].n)}; ${n(B[2].n)} được thông qua ở viện khởi xướng; và ${n(B[3].n)} đạo luật công được ban hành: ${pc(M.lawShare, 1)} số dự luật được đưa ra. (Số liệu lấy từ bản tóm tắt hoạt động của Congressional Record. Một dự luật có thể bỏ qua một giai đoạn, nên đây là các số đếm, không phải một nhóm dự luật được theo dõi từ đầu đến cuối.)</p>`,
    cam: { target: [ST.bill - 0.4, 1.6, 0.3], az: -4, el: 26, dist: 52 }, lit: 'reported', look: {}, scene: 'bill',
    fig: "Rất ít dự luật trở thành luật",
  },
  {
    kicker: '2.2', title: "Con đường của một dự luật", sub: "Ủy ban Quy tắc, filibuster và cloture",
    body: `
      <p class="lede">Một dự luật phải được cả hai viện thông qua với nội dung giống hệt nhau; quy tắc của mỗi viện quyết định việc đó khó đến đâu.</p>
      <p><b>Ở Hạ viện</b>, dự luật được ủy ban báo cáo thường chuyển đến <b>Ủy ban Quy tắc</b>, nơi soạn một quy tắc cho tranh luận tại nghị trường: kéo dài bao lâu và có cho phép sửa đổi hay không (quy tắc đóng không cho phép sửa đổi nào). Đa số kiểm soát Ủy ban Quy tắc, nên kiểm soát nghị trường. Để đẩy nhanh tranh luận, Hạ viện có thể họp dưới hình thức <b>Ủy ban toàn viện</b>. Mọi dự luật về thu ngân sách phải bắt đầu từ Hạ viện. Một <b>kiến nghị giải phóng</b> có chữ ký của ${M.majority(H.seats)} thành viên, tức đa số, có thể buộc một dự luật rời khỏi ủy ban đang giữ nó; việc này hiếm khi xảy ra.</p>
      <p><b>Ở Thượng viện</b>, tranh luận không bị giới hạn. Một thượng nghị sĩ có thể giữ diễn đàn để trì hoãn cuộc bỏ phiếu: đó là <b>filibuster</b>. Để chấm dứt tranh luận cần có <b>cloture</b>, theo Quy tắc XXII của Thượng viện cần ba phần năm số thượng nghị sĩ: ${S.cloture} trên ${S.seats}. Trong hình, ${V0.senate} thượng nghị sĩ sẽ thông qua dự luật nhưng không thể đưa nó ra bỏ phiếu.</p>
      <p>Dự luật thường đến nghị trường Thượng viện nhờ <b>sự đồng thuận nhất trí</b>: các thỏa thuận bỏ qua những quy tắc mà bất kì thượng nghị sĩ nào cũng có thể ngăn chặn. <b>Hold</b> là thông báo của một thượng nghị sĩ rằng ông hoặc bà sẽ phản đối, làm chậm một dự luật hoặc một đề cử.</p>
      <p>Ngưỡng 60 phiếu không còn áp dụng cho các đề cử. Tháng 11 năm 2013, Thượng viện hạ ngưỡng cloture đối với các đề cử, trừ Tòa án Tối cao, xuống đa số đơn giản; tháng 4 năm 2017, Thượng viện làm điều tương tự với các đề cử vào Tòa án Tối cao. Các dự luật <b>điều chỉnh ngân sách</b> (reconciliation) có thời gian tranh luận giới hạn, nên không thể bị filibuster.</p>
      <p>Khi hai viện thông qua các bản khác nhau, một <b>ủy ban hội nghị</b> (hoặc việc trao đổi các sửa đổi) sẽ chốt một văn bản duy nhất. Sau đó dự luật được chuyển đến tổng thống.</p>`,
    cam: { target: [SX + 0.4, 1.4, -2.2], az: 8, el: 20, dist: 30 }, lit: 'stally', look: {}, scene: 'ch',
    fig: "Đa số, nhưng không đủ phiếu cloture",
  },
  {
    kicker: '2.2', title: "Quyền kiểm soát ngân sách", sub: "chi tiêu bắt buộc và chi tiêu tùy nghi",
    body: `
      <p class="lede">Không khoản tiền nào được chi trừ khi Quốc hội phân bổ; nhưng phần lớn chi tiêu không được biểu quyết hằng năm.</p>
      <p>Trong năm tài khóa 2024, chính phủ liên bang đã chi $${M.OUTLAYS.total} nghìn tỉ (Văn phòng Ngân sách Quốc hội):</p>
      <ul>
        <li><b>Chi tiêu bắt buộc</b>, $${M.OUTLAYS.mandatory} nghìn tỉ (${pc(M.share('mandatory'))}): các khoản trợ cấp theo quyền lợi như An sinh xã hội, Medicare và Medicaid, được chi trả tự động cho mọi người đủ điều kiện theo luật hiện hành. Muốn thay đổi cần có luật mới.</li>
        <li><b>Chi tiêu tùy nghi</b>, $${M.OUTLAYS.discretionary} nghìn tỉ (${pc(M.share('discretionary'))}): quốc phòng, giáo dục, nghiên cứu và các khoản còn lại, được ấn định hằng năm trong ${M.APPROP.bills} dự luật phân bổ ngân sách thường kì.</li>
        <li><b>Lãi ròng</b> của khoản nợ, $${M.OUTLAYS.interest.toFixed(2)} nghìn tỉ (${pc(M.share('interest'))}).</li>
      </ul>
      <p>Khi chi phí trợ cấp tăng, dư địa cho chi tiêu tùy nghi thu hẹp, trừ khi thuế tăng hoặc thâm hụt tăng. Hình dựng lại chồng màu đỏ của chi tiêu tùy nghi, như Quốc hội phải làm mỗi năm. Nếu ngân sách phân bổ hết hiệu lực, các cơ quan không có kinh phí sẽ phải đóng cửa; Quốc hội thường thông qua một <b>nghị quyết tạm thời</b> để duy trì kinh phí cho họ ở mức hiện tại.</p>
      <p>Các thành viên dùng quyền chi tiêu để phục vụ khu vực của mình. Chi tiêu <b>pork barrel</b> (thông qua các <b>earmark</b>) đưa tiền về các dự án ở địa phương; <b>logrolling</b> là trao đổi phiếu bầu: tôi ủng hộ dự luật của bạn nếu bạn ủng hộ dự luật của tôi.</p>`,
    cam: { target: [ST.budget, 2.0, 0], az: -8, el: 14, dist: 40 }, lit: 'disc', look: {}, scene: 'budget',
    fig: "Chi ngân sách liên bang, 2024",
  },
  {
    kicker: '2.3', title: "Hành vi của các nghị sĩ", sub: "vai trò, đảng phái và đường ranh giới các khu vực bầu cử",
    body: `
      <p class="lede">Cách các thành viên bỏ phiếu phụ thuộc vào việc họ nghĩ mình đại diện cho ai, vào đảng phái, và vào các khu vực bầu cử đã bầu ra họ.</p>
      <p>Ba mô hình đại diện: <b>người ủy nhiệm</b> (delegate) bỏ phiếu theo ý cử tri; <b>người được ủy thác</b> (trustee) dùng phán đoán riêng về lợi ích công; <b>politico</b> chuyển qua lại giữa hai kiểu, tùy vấn đề và mức độ quan tâm của cử tri.</p>
      <p>Đảng phái hiện nay dự đoán được phần lớn các phiếu bầu. <b>Phân cực</b> gia tăng khiến ít thành viên đứng ở giữa và làm thỏa hiệp khó hơn, nên <b>bế tắc</b> là chuyện thường, nhất là trong <b>chính quyền phân chia</b>, khi một đảng nắm chức tổng thống còn đảng kia nắm ít nhất một viện. Chính quyền phân chia làm tinh thần bè phái gay gắt hơn: các thành viên bỏ phiếu chống các sáng kiến và đề cử của tổng thống, nhất là của một <b>tổng thống sắp mãn nhiệm</b> (lame duck, người có nhiệm kì sắp kết thúc).</p>
      <p>Các khu vực bầu cử Hạ viện được vẽ lại sau mỗi cuộc điều tra dân số, thường do cơ quan lập pháp bang thực hiện. Vẽ chúng để có lợi cho một đảng là <b>gerrymandering</b>. Hình (giả định) có 50 cử tri, ${pc(M.RED.filter(Boolean).length / 50)} người đỏ, và năm ghế:</p>
      <ul>
        <li>Các khu vực gọn gàng cho đỏ ${M.seatsRed(0)} ghế trên 5.</li>
        <li><b>Cracking</b> (chia nhỏ) rải cử tri đỏ ra mọi khu vực, ở đâu cũng là thiểu số: đỏ thắng ${M.seatsRed(1)}.</li>
        <li><b>Packing</b> (dồn cụm) dồn cử tri xanh vào hai khu vực mà họ thắng áp đảo, làm lãng phí phiếu của họ: đỏ thắng ${M.seatsRed(2)} với ${pc(M.RED.filter(Boolean).length / 50)} số phiếu.</li>
      </ul>
      <p>Các khu vực an toàn của một đảng khiến các thành viên phải chịu trách nhiệm trước cử tri bầu sơ bộ, làm phân cực thêm.</p>`,
    cam: { target: [ST.dist, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'lines', look: {}, scene: 'dist',
    fig: "Cùng số phiếu, khác số ghế",
  },
  {
    kicker: '2.3', title: "Phân chia lại khu vực bầu cử tại tòa", sub: "<i>Baker v. Carr</i> (1962) và <i>Shaw v. Reno</i> (1993)",
    body: `
      <p class="lede">Tòa án đã phán quyết rằng các khu vực bầu cử phải có số dân bằng nhau và không được vẽ chủ yếu dựa trên chủng tộc.</p>
      <p><b><i>Baker v. Carr</i> (1962).</b> Bang Tennessee đã không vẽ lại các khu vực bầu cử của cơ quan lập pháp kể từ năm 1901, dù dân cư đã chuyển về các thành phố, nên một lá phiếu ở nông thôn có giá trị lớn hơn nhiều so với một lá phiếu ở đô thị. Các tòa án trước đây coi đây là một <b>vấn đề chính trị</b> thuộc về các cơ quan lập pháp. Tòa án tối cao phán quyết, với tỉ lệ 6–2, rằng khiếu kiện này là <b>có thể xét xử</b>: tòa án có thể xem xét các khiếu kiện về việc phân chia khu vực bầu cử theo Điều khoản Bảo vệ Bình đẳng của Tu chính án thứ Mười bốn.</p>
      <p>Các phán quyết tiếp theo đã đặt ra quy tắc <b>mỗi người một phiếu</b>: các khu vực bầu cử Hạ viện trong một bang phải có dân số bằng nhau (<i>Wesberry v. Sanders</i>, 1964), và các khu vực bầu cử của cơ quan lập pháp bang cũng vậy (<i>Reynolds v. Sims</i>, 1964). Trong hình, chiều cao của một bệ đỡ là trọng lượng của một lá phiếu: trong khu vực có ${D[3][4].size} cử tri, một lá phiếu có giá trị gấp ${M.weight(3, 4).toFixed(1)} lần so với trong một khu vực bằng nhau có 10 cử tri, và gấp ${(D[3][0].size / D[3][4].size).toFixed(1)} lần so với một lá phiếu trong khu vực có ${D[3][0].size} cử tri.</p>
      <p><b><i>Shaw v. Reno</i> (1993).</b> Bang North Carolina đã vẽ khu vực bầu cử quốc hội thứ hai có đa số là người da đen, khu vực số 12, một dải dài và hẹp chạy dọc theo một tuyến đường liên bang. Tòa án phán quyết, với tỉ lệ 5–4, rằng một khu vực bất thường đến mức chỉ có thể giải thích bằng chủng tộc thì phải chịu <b>sự xem xét nghiêm ngặt</b> theo Điều khoản Bảo vệ Bình đẳng. Phương án cuối cùng trong hình vẽ các khu vực bằng nhau, nhưng một khu vực uốn lượn để gom nhóm màu đỏ: ${D[5][0].red} trong số ${D[5][0].size} cử tri của nó.</p>
      <p>Việc chia khu vực bầu cử thiên vị đảng phái là một vấn đề khác: trong vụ <i>Rucho v. Common Cause</i> (2019), Tòa án phán quyết, với tỉ lệ 5–4, rằng các khiếu kiện về chia khu vực bầu cử thiên vị đảng phái là vấn đề chính trị nằm ngoài thẩm quyền của tòa án liên bang.</p>`,
    cam: { target: [ST.dist, 0.6, 0.4], az: 6, el: 30, dist: 34 }, lit: 'seats', look: { legal: 1 }, scene: 'dist',
    fig: "Các khu vực bầu cử bằng nhau và không bằng nhau",
  },
  {
    kicker: '2.4', title: "Vai trò và quyền hạn của tổng thống", sub: "quyền hạn chính thức và phi chính thức; quyền phủ quyết",
    body: `
      <p class="lede">Điều II trao “quyền hành pháp” cho tổng thống và chỉ liệt kê một vài quyền; phần còn lại phát triển trong thực tiễn.</p>
      <p>Các tổng thống theo đuổi một chương trình chính sách với sự giúp đỡ của phó tổng thống, Nội các và <b>Văn phòng Hành pháp của Tổng thống</b>.</p>
      <p><b>Quyền hạn chính thức</b> đến từ Hiến pháp: tổng tư lệnh các lực lượng vũ trang; quyền <b>phủ quyết</b>; ân xá; ký kết điều ước (với hai phần ba số phiếu của Thượng viện); bổ nhiệm đại sứ, thẩm phán và các quan chức (với sự đồng ý của Thượng viện); tiếp nhận đại sứ; báo cáo về Tình hình Liên bang.</p>
      <p><b>Quyền hạn không chính thức</b> không được viết thành văn bản: <b>sắc lệnh hành pháp</b> điều hành ngành hành pháp (suy ra từ quyền hành pháp được trao hoặc do Quốc hội ủy quyền), <b>thỏa thuận hành pháp</b> với các nước khác (chính sách đối ngoại không cần điều ước), <b>tuyên bố khi ký</b> nêu cách tổng thống hiểu một đạo luật, và sự thuyết phục: thương lượng với Quốc hội và kêu gọi công chúng.</p>
      <p>Hình theo dõi một dự luật đến bàn làm việc của tổng thống. Theo Điều I, Mục 7, tổng thống có ${M.DESK.days} ngày, không tính Chủ nhật, để hành động:</p>
      <ul>
        <li>Ký, và dự luật trở thành luật.</li>
        <li><b>Phủ quyết</b>: trả lại cho Quốc hội kèm ý kiến phản đối. Quốc hội có thể bác bỏ phủ quyết (2.5).</li>
        <li>Không làm gì khi Quốc hội đang họp: sau ${M.DESK.days} ngày, dự luật trở thành luật mà không cần chữ ký.</li>
        <li>Không làm gì khi Quốc hội đã bế mạc và do đó không thể nhận lại dự luật: dự luật bị hủy. Đó là <b>phủ quyết bỏ túi</b>, và không thể bị bác bỏ.</li>
      </ul>`,
    cam: { target: [ST.desk, 1.2, 0], az: 0, el: 20, dist: 38 }, lit: 'calendar', look: {}, scene: 'desk',
    fig: "Bốn kết cục của một dự luật",
  },
  {
    kicker: '2.5', title: "Các cơ chế kiềm chế đối với tổng thống", sub: "bác bỏ phủ quyết, phê chuẩn, luận tội",
    body: `
      <p class="lede">Quốc hội có thể hủy một phủ quyết, từ chối một người được đề cử hoặc một điều ước, cắt ngân sách và, cuối cùng, cách chức tổng thống.</p>
      <p>Để <b>bác bỏ</b> một phủ quyết, mỗi viện phải thông qua lại dự luật với hai phần ba số thành viên có mặt và bỏ phiếu: ${M.OVR.house} hạ nghị sĩ và ${M.OVR.senate} thượng nghị sĩ khi tất cả cùng bỏ phiếu. Trong hình (giả định), Hạ viện vượt ngưỡng với ${V1.house}, nhưng ${V1.senate} thượng nghị sĩ là chưa đủ, nên phủ quyết vẫn giữ nguyên. Việc bác bỏ phủ quyết rất hiếm: kể từ năm 1789, chưa đến một trong hai mươi phủ quyết bị bác bỏ.</p>
      <ul>
        <li><b>Sự phê chuẩn của Thượng viện</b> đối với các thành viên Nội các, đại sứ, một số vị trí trong Văn phòng Hành pháp và các thẩm phán liên bang: một cơ chế kiềm chế có thể gây xung đột về người mà tổng thống chọn. Ảnh hưởng lâu dài nhất của một tổng thống là các thẩm phán giữ chức suốt đời.</li>
        <li>Thượng viện phê chuẩn hoặc bác bỏ các điều ước.</li>
        <li>Quốc hội kiểm soát việc chi ngân sách, và điều tra ngành hành pháp qua các phiên điều trần giám sát.</li>
        <li><b>Nghị quyết về Quyền chiến tranh</b> (1973) yêu cầu tổng thống thông báo cho Quốc hội trong vòng 48 giờ sau khi đưa quân vào xung đột, và rút quân trong vòng 60 ngày (cộng thêm 30 ngày để rút) nếu không có sự chấp thuận của Quốc hội.</li>
        <li><b>Luận tội</b>: Hạ viện luận tội theo đa số; Thượng viện kết tội và cách chức bằng hai phần ba số thành viên có mặt. Đến năm 2021, Hạ viện đã luận tội ba tổng thống (Andrew Johnson, Bill Clinton, Donald Trump hai lần); Thượng viện không kết tội ai. Richard Nixon từ chức năm 1974 trước khi Hạ viện bỏ phiếu.</li>
      </ul>
      <p>Khi chương trình của tổng thống xung đột với Quốc hội, các tổng thống chuyển sang dùng sắc lệnh hành pháp và chỉ thị cho bộ máy hành chính. Tòa án cũng kiềm chế những việc này: họ có thể tuyên bố một hành động hành pháp là vi hiến hoặc vượt quá phạm vi luật.</p>`,
    cam: { target: [ST.ch - 0.6, 1.0, -2.0], az: 0, el: 30, dist: 56 }, lit: 'stally', look: { ovr: 1 }, scene: 'ch',
    fig: "Việc bác bỏ phủ quyết không đủ phiếu",
  },
  {
    kicker: '2.6', title: "Sự mở rộng quyền lực của tổng thống", sub: "Federalist No. 70 và các con đường đơn phương",
    body: `
      <p class="lede">Hamilton lập luận cho một nhánh hành pháp duy nhất, mạnh mẽ; các tổng thống sau này đã mở rộng sức mạnh ấy.</p>
      ${q("Sức mạnh của nhánh hành pháp là một yếu tố hàng đầu trong định nghĩa về một chính quyền tốt.", "Federalist No. 70")}
      ${q("Nó cần thiết để bảo vệ cộng đồng trước các cuộc tấn công từ bên ngoài; nó cũng không kém phần cần thiết để thi hành luật pháp một cách ổn định; để bảo vệ tài sản trước những liên minh bất thường và ngang ngược đôi khi làm gián đoạn tiến trình bình thường của công lí; để bảo đảm tự do trước những mưu đồ và tấn công của tham vọng, của phe phái và của tình trạng vô chính phủ.", "Federalist No. 70")}
      ${q("Các yếu tố tạo nên sức mạnh của nhánh hành pháp là: thứ nhất, sự thống nhất; thứ hai, thời hạn nhiệm kỳ; thứ ba, sự bảo đảm đầy đủ cho việc duy trì nó; thứ tư, các quyền hạn thích đáng.", "Federalist No. 70")}
      <p>Lập luận của Hamilton: một người hành động với “sự quyết đoán, năng động, bí mật và nhanh chóng,” và một người có thể bị truy cứu trách nhiệm, trong khi một hội đồng sẽ “che giấu sai sót và làm tiêu tan trách nhiệm.” Những người Chống Liên bang lo rằng một nhánh hành pháp duy nhất sẽ trở thành một vị vua.</p>
      <p>Các tổng thống đã mở rộng chức vụ qua những con đường không cần Quốc hội bỏ phiếu. Hình so sánh một <b>điều ước</b>, phải chờ ở cổng cho ${M.TREATY} thượng nghị sĩ, với một <b>thỏa thuận hành pháp</b> và một <b>sắc lệnh hành pháp</b>, đi thẳng qua. Các thỏa thuận hành pháp nay nhiều hơn hẳn các điều ước. Các tổng thống cũng tuyên bố có quyền chiến tranh rộng và sử dụng tuyên bố khi ký.</p>
      <p>Các giới hạn vẫn còn: tòa án có thể bác bỏ các sắc lệnh; Quốc hội có thể vô hiệu hóa chúng bằng luật hoặc từ chối cấp ngân sách; tổng thống kế nhiệm có thể thu hồi chúng. <b>Tu chính án thứ Hai mươi hai</b> (${M.AMEND22.year}) giới hạn tổng thống ở ${M.AMEND22.terms} nhiệm kỳ được bầu, và tối đa ${M.AMEND22.years} năm tại nhiệm: một dấu hiệu của mối lo về sự mở rộng của chức vụ này. Cuộc tranh luận vẫn tiếp diễn giữa quan điểm hạn chế (William Howard Taft: tổng thống chỉ được dùng những quyền mà Hiến pháp hoặc một đạo luật trao, một cách rõ ràng hoặc theo suy luận hợp lí) và quan điểm mở rộng (Theodore Roosevelt: tổng thống có thể làm bất cứ điều gì lợi ích công cộng đòi hỏi mà luật không cấm).</p>`,
    cam: { target: [ST.routes, 0.6, 0.3], az: 0, el: 38, dist: 46 }, lit: 'direct', look: {}, scene: 'routes',
    fig: "Qua Thượng viện, hoặc đi vòng qua nó",
  },
  {
    kicker: '2.7', title: "Truyền thông của tổng thống", sub: "bully pulpit",
    body: `
      <p class="lede">Các tổng thống lãnh đạo bằng cách thuyết phục công chúng, và công chúng đến lượt mình gây sức ép lên Quốc hội.</p>
      <p>Theodore Roosevelt gọi chức vụ này là <b>bục giảng đầy quyền lực</b> (bully pulpit): một diễn đàn để tổng thống nói với cả nước cùng một lúc. Việc vượt qua Quốc hội để đến với công chúng, khiến cử tri gọi điện và viết thư cho các nghị sĩ của mình, gọi là <b>tranh thủ công chúng</b> (going public). Trong hình, thông điệp của tổng thống lan truyền trong công chúng, và sức ép chuyển tiếp đến Quốc hội.</p>
      <p>Hiến pháp yêu cầu một thông điệp: tổng thống “thỉnh thoảng phải cung cấp cho Quốc hội thông tin về Tình hình Liên bang.” <b>Thông điệp Liên bang</b> hằng năm nay trình bày chương trình nghị sự của tổng thống trước Quốc hội và khán giả cả nước.</p>
      <p>Công nghệ đã thay đổi bục giảng: phát thanh (các buổi trò chuyện bên lò sưởi của Franklin Roosevelt), rồi truyền hình, rồi internet và mạng xã hội, giúp tổng thống phản ứng với các sự kiện trong vài phút và tiếp cận trực tiếp những người ủng hộ, mà không để báo chí quyết định điều gì được đưa tin. Thông điệp Liên bang và bục giảng đầy quyền lực là các công cụ của <b>định hướng chương trình nghị sự</b>: chúng cho công chúng biết vấn đề nào quan trọng nhất.</p>`,
    cam: { target: [ST.pulpit, 1.0, 0], az: 0, el: 32, dist: 40 }, lit: 'public', look: {}, scene: 'pulpit',
    fig: "Hướng tới công chúng",
  },
  {
    kicker: '2.8', title: "Nhánh tư pháp", sub: "Federalist No. 78 và <i>Marbury v. Madison</i> (1803)",
    body: `
      <p class="lede">Các thẩm phán liên bang giữ chức trong thời gian “hành xử đúng mực” và quyết định xem luật có phù hợp với Hiến pháp hay không: đó là <b>quyền xét xử tính hợp hiến</b> (judicial review).</p>
      <p>Điều III lập ra một Tòa án Tối cao và các tòa cấp dưới do Quốc hội quyết định thành lập; các thẩm phán “giữ chức vụ của mình trong thời gian hành xử đúng mực”, trên thực tế là suốt đời. Trong Federalist No. 78, Hamilton bảo vệ cả hai điều này:</p>
      ${q("Bất cứ ai xem xét kĩ các nhánh quyền lực khác nhau đều phải nhận ra rằng, trong một chính quyền mà các nhánh được tách biệt với nhau, ngành tư pháp, xét theo bản chất chức năng của mình, sẽ luôn là nhánh ít nguy hiểm nhất đối với các quyền chính trị của Hiến pháp; bởi vì nó ít có khả năng nhất để quấy nhiễu hay gây tổn hại cho các quyền đó.", "Federalist No. 78")}
      ${q("Có thể nói đúng rằng nó không có LỰC LƯỢNG cũng không có Ý CHÍ, mà chỉ có sự phán xét.", "Federalist No. 78")}
      <p>Vì vậy, các tòa án phải tuyên bố vô hiệu những đạo luật trái với Hiến pháp: “Do đó, không đạo luật nào của cơ quan lập pháp trái với Hiến pháp có thể có hiệu lực.” Nhiệm kỳ vĩnh viễn bảo đảm sự độc lập, giúp thẩm phán làm được điều đó.</p>
      <p><b><i>Marbury v. Madison</i> (1803).</b> Quyết định bổ nhiệm William Marbury làm thẩm phán hòa giải chưa bao giờ được trao, và ông đề nghị Tòa án Tối cao ra lệnh trao quyết định đó. Chánh án John Marshall phán quyết rằng Marbury có quyền được nhận, nhưng Mục 13 của Đạo luật Tư pháp năm 1789, cho phép ông kiện thẳng lên Tòa án Tối cao, đã mở rộng trái hiến pháp thẩm quyền xét xử sơ thẩm của Tòa. Tòa đã bãi bỏ điều khoản này: đây là lần đầu tiên quyền xét xử tính hợp hiến được dùng để chống lại một đạo luật của Quốc hội.</p>
      ${q("Rõ ràng, tuyên bố luật là gì chính là phạm vi quyền hạn và nghĩa vụ của ngành tư pháp.", "<i>Marbury v. Madison</i>")}`,
    cam: { target: [ST.review, 1.1, 0], az: 24, el: 16, dist: 36 }, lit: 'gauge', look: {}, scene: 'review',
    fig: "Quyền xem xét tính hợp hiến của tòa án",
  },
  {
    kicker: '2.9', title: "Vai trò của nhánh tư pháp", sub: "các tòa án và vai trò của tiền lệ",
    body: `
      <p class="lede">Các tòa án xét xử theo tiền lệ; các thẩm phán mới có thể thay đổi những tiền lệ nào còn được giữ.</p>
      <p>Các tòa án liên bang hợp thành một kim tự tháp (uscourts.gov): ${M.COURTS.district} <b>tòa án quận</b> xét xử các vụ án (thẩm quyền sơ thẩm); ${M.COURTS.appeals} <b>tòa phúc thẩm</b>, ${M.COURTS.regional} các khu vực tư pháp và Tòa Phúc thẩm Liên bang, xét các kháng cáo; <b>Tòa án Tối cao</b> có thẩm quyền sơ thẩm trong một số ít vụ (như tranh chấp giữa các bang) và thẩm quyền phúc thẩm đối với phần còn lại.</p>
      <p>Phần lớn các vụ án đến Tòa thông qua đơn yêu cầu <b>writ of certiorari</b> (lệnh điều hồ sơ). Các thẩm phán nhận hàng nghìn đơn mỗi năm và chỉ chấp nhận ít, gần đây khoảng 60 vụ mỗi phiên; theo <b>quy tắc bốn phiếu</b> (rule of four), phiếu của bốn thẩm phán là đủ để chấp nhận xem xét.</p>
      <p>Theo nguyên tắc <b>stare decisis</b> (“giữ nguyên phán quyết”), các tòa án tuân theo <b>tiền lệ</b>, tức là các phán quyết trước đó trong những vụ án có tình tiết tương tự, giúp luật có thể dự đoán được và đặt các phán quyết trên cơ sở pháp luật chứ không phải sở thích. Khi việc bổ nhiệm của các tổng thống làm thay đổi khuynh hướng tư tưởng của Tòa, Tòa sẽ đặt ra tiền lệ mới hoặc bác bỏ tiền lệ cũ: <i>Brown v. Board of Education</i> (1954) bác bỏ <i>Plessy v. Ferguson</i>; <i>Dobbs v. Jackson</i> (2022) đảo ngược <i>Roe v. Wade</i>; <i>Loper Bright</i> (2024) đảo ngược <i>Chevron</i> (2.13).</p>
`,
    cam: { target: [ST.courts, 1.0, 0.2], az: -4, el: 26, dist: 38 }, lit: 'district', look: {}, scene: 'courts',
    fig: "Các tòa án liên bang",
  },
  {
    kicker: '2.10', title: "Tòa án Tối cao hoạt động", sub: "nhiệm kì trọn đời, các ý kiến phán quyết và tranh cãi",
    body: `
      <p class="lede">Nhiệm kỳ suốt đời cho phép Tòa phán quyết đi ngược tâm trạng chính trị của thời điểm, và sự độc lập đó làm dấy lên tranh luận về quyền lực của Tòa.</p>
      <p>Hình minh họa theo dõi một vụ án đi lên kim tự tháp. Ở trên cùng, ${M.COURTS.cert} thẩm phán bỏ phiếu đồng ý xem xét vụ án, rồi cả ${M.COURTS.justices} thẩm phán quyết định (một kết quả giả định là ${M.DECISION.majority}–${M.DECISION.dissent}).</p>
      <ul>
        <li><b>Ý kiến đa số</b> nêu phán quyết và lập luận của nó: nó có giá trị ràng buộc như một tiền lệ.</li>
        <li><b>Ý kiến đồng thuận</b> đồng ý với kết quả nhưng vì những lí do khác hoặc bổ sung.</li>
        <li><b>Ý kiến bất đồng</b> không đồng ý; ý kiến này có thể thuyết phục một Tòa án sau này.</li>
      </ul>
      <p>Các thẩm phán không bao giờ phải đối mặt với cử tri, nên Tòa có thể đưa ra những phán quyết gây tranh cãi hoặc không được lòng dân: chấm dứt sự phân biệt chủng tộc trong trường học trong <i>Brown v. Board of Education</i> (1954), hoặc đảo ngược <i>Roe v. Wade</i> trong <i>Dobbs</i> (2022). Những người ủng hộ cho rằng sự độc lập bảo vệ các quyền khỏi đa số; những người phê phán cho rằng các thẩm phán không do dân bầu đang lấn át các nhánh được bầu. Dù theo cách nào, cuộc tranh luận vẫn xoay quanh quyền lực của Tòa.</p>
      <p>Vì các thẩm phán giữ chức suốt đời, cán cân của Tòa chỉ thay đổi khi có ghế trống. Mỗi lần bổ nhiệm có thể làm thay đổi các phán quyết trong nhiều thập kỉ, đó là lí do các cuộc đề cử gây ra những cuộc tranh giành gay gắt.</p>`,
    cam: { target: [ST.courts, 1.2, -1.0], az: 0, el: 28, dist: 30 }, lit: 'justices', look: {}, scene: 'courts',
    fig: "Bốn phiếu để thụ lý, đa số để quyết định",
  },
  {
    kicker: '2.11', title: "Các cơ chế kiềm chế đối với nhánh tư pháp", sub: "bổ nhiệm, luật, tu chính án, thi hành",
    body: `
      <p class="lede">Quyền xét xử tính hợp hiến làm dấy lên tranh luận về việc các tòa án nên đi xa đến đâu, và các nhánh khác có thể hạn chế họ.</p>
      <p><b>Chủ nghĩa tích cực tư pháp</b> (judicial activism) cho rằng quyền xét xử tính hợp hiến cho phép các tòa án lật lại tiền lệ và bãi bỏ các hành vi của cơ quan lập pháp hoặc hành pháp. <b>Chủ nghĩa kiềm chế tư pháp</b> (judicial restraint) cho rằng việc xét xử nên nằm trong khuôn khổ tiền lệ hiến pháp và tiền lệ án lệ hiện có, tôn trọng các nhánh được bầu. Cả hai nhãn này đều có thể áp dụng cho các phán quyết thuộc bất kì khuynh hướng nào.</p>
      <p>Các nhánh khác tác động đến tòa án qua việc ai được ngồi ở đó, tòa được xét những gì, và các phán quyết có được thi hành hay không:</p>
      <ul>
        <li><b>Bổ nhiệm và phê chuẩn.</b> Tổng thống đề cử; Thượng viện phê chuẩn theo đa số. Từ năm 2017, điều đó bao gồm cả việc chấm dứt tranh luận đối với các ứng viên vào Tòa án Tối cao.</li>
        <li><b>Lập pháp.</b> Khi Tòa giải thích một đạo luật, Quốc hội có thể sửa đạo luật đó. Sau khi <i>Ledbetter v. Goodyear</i> (2007) hạn chế các khiếu kiện về phân biệt đối xử trong trả lương, Quốc hội đã thông qua Đạo luật Lilly Ledbetter về Trả lương Công bằng (2009).</li>
        <li><b>Tu chính án Hiến pháp</b> có thể đảo ngược một phán quyết về hiến pháp (Tu chính án thứ Mười sáu cho phép đánh thuế thu nhập mà Tòa đã bác bỏ năm 1895).</li>
        <li><b>Thẩm quyền và cơ cấu.</b> Quốc hội có thể thông qua luật loại bỏ thẩm quyền phúc thẩm của Tòa đối với một số loại vụ án; Quốc hội quy định số lượng thẩm phán (chín người từ năm 1869; kế hoạch năm 1937 của Franklin Roosevelt nhằm thêm thẩm phán đã thất bại) và lập ra các tòa cấp dưới.</li>
        <li><b>Luận tội</b> thẩm phán bởi Hạ viện và bãi nhiệm bởi Thượng viện: hiếm khi xảy ra.</li>
        <li><b>Thi hành.</b> Các tòa án phụ thuộc vào nhánh hành pháp để thực thi phán quyết; Federalist No. 78 nói rằng ngành tư pháp “rốt cuộc phải phụ thuộc vào sự trợ giúp của cánh tay hành pháp, ngay cả để các phán quyết của mình có hiệu lực”. Tổng thống hoặc các bang có thể trì hoãn việc thi hành một phán quyết.</li>
      </ul>
      <p>Các mũi tên được tô sáng là các cơ chế kiềm chế đối với các tòa án. Những mũi tên còn lại trong hình nằm giữa Quốc hội, tổng thống, các tòa án và bộ máy hành chính.</p>`,
    cam: { target: [ST.checks, 0.6, -0.8], az: 0, el: 46, dist: 48 }, lit: 'oncourt', look: { chk: 3 }, scene: 'checks',
    fig: "Các cơ chế kiềm chế đối với tòa án",
  },
  {
    kicker: '2.12', title: "Bộ máy hành chính", sub: "các cơ quan, công chức nhà nước và các tam giác sắt",
    body: `
      <p class="lede">Bộ máy hành chính liên bang thi hành các đạo luật: soạn thảo và thực thi các quy định, ra quyết định phạt và điều trần trước Quốc hội.</p>
      <p>Bộ máy này gồm ${M.DEPTS} <b>bộ</b> thuộc nội các (Ngoại giao, Quốc phòng, Ngân khố và các bộ còn lại), <b>các cơ quan quản lí độc lập</b> (như Ủy ban Chứng khoán và Giao dịch), <b>các công ty chính phủ</b> (như Bưu điện) và các cơ quan khác.</p>
      <p>Phần lớn nhân viên được tuyển theo năng lực chứ không theo đảng phái. <b>Đạo luật Pendleton</b> (1883), được thông qua sau khi một người xin việc thất vọng ám sát Tổng thống Garfield, bắt đầu thay thế <b>chế độ chia chiến lợi phẩm</b> (spoils system; việc làm như phần thưởng cho lòng trung thành với đảng) bằng một nền <b>công vụ</b> (civil service) được chọn qua thi tuyển. <b>Chế độ trọng dụng nhân tài</b> (merit system) tuyển dụng và đề bạt dựa trên tính chuyên nghiệp, chuyên môn hóa và trung lập, chứ không dựa trên <b>sự bảo trợ chính trị</b> (patronage).</p>
      <p>Chính sách thường được hình thành trong một <b>tam giác sắt</b> (iron triangle): một ủy ban của Quốc hội, một cơ quan hành chính và một nhóm lợi ích phục vụ lẫn nhau. Ủy ban cấp kinh phí và thẩm quyền cho cơ quan; cơ quan soạn ra các quy định mà nhóm lợi ích ưa thích; nhóm lợi ích hỗ trợ vận động tranh cử cho các thành viên. Mỗi dòng chảy màu đỏ trong hình đều có một dòng chảy màu xanh quay lại. Với chính sách nông nghiệp, tam giác này gồm các ủy ban nông nghiệp, Bộ Nông nghiệp và các nhóm nông dân.</p>
      <p><b>Mạng lưới vấn đề</b> (issue network; vòng màu xám) thì lỏng lẻo hơn: đó là một liên minh tạm thời gồm các chuyên gia, nhà vận động, nhà báo và quan chức, hình thành để thúc đẩy một vấn đề chung.</p>`,
    cam: { target: [ST.tri, 0.4, 0.4], az: 0, el: 40, dist: 40 }, lit: 'flows', look: {}, scene: 'tri',
    fig: "Một tam giác sắt",
  },
  {
    kicker: '2.13', title: "Thẩm quyền tùy nghi và thẩm quyền xây dựng quy định", sub: "từ lời văn của một đạo luật đến một quy tắc; <i>Loper Bright</i> (2024)",
    body: `      <p class="lede">Quốc hội ban hành các đạo luật khái quát và giao phần chi tiết cho các cơ quan hành chính: đó là <b>quyền tự quyết</b> (discretionary authority).</p>
      <p>Một đạo luật có thể yêu cầu cơ quan đặt ra giới hạn “an toàn” hoặc mức giá “hợp lí”. Cơ quan biến điều đó thành các <b>quy định</b> (regulations) có hiệu lực như luật. Theo Đạo luật Thủ tục Hành chính (Administrative Procedure Act, 1946), hầu hết các quy tắc đều trải qua quy trình <b>thông báo và góp ý</b> (notice and comment), như trong hình:</p>
      <ol>
        <li>Quốc hội thông qua một đạo luật ủy quyền.</li>
        <li>Cơ quan soạn thảo một quy tắc.</li>
        <li>Cơ quan công bố quy tắc dự kiến trên <b>Federal Register</b>.</li>
        <li>Bất kì ai cũng có thể góp ý: doanh nghiệp, nhóm lợi ích, công dân.</li>
        <li>Cơ quan ban hành quy tắc cuối cùng và trả lời các góp ý quan trọng.</li>
        <li>Những người bị ảnh hưởng có thể khởi kiện ra tòa.</li>
      </ol>
      <p>Các cơ quan sử dụng quyền tự quyết được ủy quyền theo cách này gồm Bộ An ninh Nội địa, Bộ Giao thông Vận tải, Bộ Cựu chiến binh, Bộ Giáo dục, Cơ quan Bảo vệ Môi trường (các tiêu chuẩn chất lượng không khí theo Đạo luật Không khí Sạch), Ủy ban Bầu cử Liên bang và Ủy ban Chứng khoán và Giao dịch.</p>
      <p>Trong bốn mươi năm, các tòa án tôn trọng cách hiểu hợp lí của cơ quan hành chính về một đạo luật mơ hồ (<i>Chevron v. NRDC</i>, 1984). Trong vụ <i>Loper Bright Enterprises v. Raimondo</i> (2024), Tòa án Tối cao đã bác bỏ <i>Chevron</i>: thẩm phán phải tự mình đánh giá độc lập xem cơ quan có hành động trong phạm vi thẩm quyền do luật quy định hay không, dù vẫn có thể cân nhắc quan điểm của cơ quan. Các quy tắc của cơ quan hành chính nay chịu sự xem xét chặt chẽ hơn tại tòa.</p>`,
    cam: { target: [ST.rules, 0.6, 0.2], az: 0, el: 28, dist: 48 }, lit: 'court2', look: {}, scene: 'rules',
    fig: "Thông báo và góp ý",
  },
  {
    kicker: '2.14', title: "Buộc bộ máy hành chính phải giải trình", sub: "giám sát, ngân sách và tổng thống",
    body: `      <p class="lede">Các quan chức không qua bầu cử phải chịu trách nhiệm trước Quốc hội, tổng thống và tòa án.</p>
      <p><b>Quốc hội</b>:</p>
      <ul>
        <li><b>Giám sát</b> (oversight), để bảo đảm luật được thi hành đúng như dự định: xem xét, theo dõi và giám sát các cơ quan, cùng các cuộc điều tra và phiên điều trần của ủy ban nơi các quan chức ra làm chứng. Giám sát cũng kiềm chế việc tổng thống sử dụng quyền hành pháp.</li>
        <li><b>Quyền nắm ngân sách</b>: phân bổ ngân sách có thể tăng, cắt giảm hoặc cấm khoản chi của một cơ quan.</li>
        <li>Luật mới có thể viết lại thẩm quyền của cơ quan; Thượng viện phê chuẩn các quan chức cấp cao; Đạo luật Xem xét của Quốc hội (Congressional Review Act, 1996) cho phép Quốc hội bác bỏ một quy tắc mới bằng nghị quyết chung.</li>
      </ul>
      <p><b>Tổng thống</b> bổ nhiệm người đứng đầu các cơ quan, có thể bãi nhiệm nhiều người trong số đó, chỉ đạo các cơ quan bằng sắc lệnh hành pháp và đề xuất ngân sách của họ thông qua Văn phòng Quản lí và Ngân sách; hệ tư tưởng và ảnh hưởng của tổng thống định hình cách các cơ quan theo đuổi mục tiêu của chính quyền.</p>
      <p><b>Giám sát tuân thủ</b> kiểm tra việc sử dụng quỹ đúng cách và việc chấp hành quy định; nó cũng có thể làm chậm việc thực hiện một chính sách.</p>
      <p><b>Tòa án</b> xét xử các khiếu kiện về quy tắc và các biện pháp cưỡng chế, và kể từ vụ <i>Loper Bright</i> thì tự quyết định ý nghĩa của các đạo luật.</p>
      <p>Các cơ chế kiềm chế này có thể kéo ngược nhau. Tổng thống có thể thúc đẩy một cơ quan hành động trong khi một ủy ban phản đối, và cơ quan, phải chịu trách nhiệm trước cả hai, có thể ưu tiên bên nắm ngân sách của mình.</p>`,
    cam: { target: [ST.checks, 0.6, 0.6], az: 0, el: 48, dist: 48 }, lit: 'onbureau', look: { chk: 4 }, scene: 'checks',
    fig: "Trách nhiệm giải trình",
  },
  {
    kicker: '2.15', title: "Chính sách và các nhánh của chính quyền", sub: "bốn nhánh cùng hoạch định chính sách như thế nào",
    body: `      <p class="lede">Không nhánh quyền lực nào tự mình làm ra chính sách: mỗi bước đều có thể bị nhánh khác chặn, thay đổi hoặc trì hoãn.</p>
      <p>Một ý tưởng chính sách phải qua cả hai viện (2.1–2.3), vượt qua quyền phủ quyết của tổng thống (2.4–2.5), được các cơ quan thực hiện với quyền tự quyết riêng của họ (2.12–2.14), và đứng vững trước sự xem xét của tòa án (2.8–2.11). Hình cho thấy mọi cơ chế kiềm chế cùng lúc; các mũi tên sáng là những kiềm chế đối với Quốc hội.</p>
      <p>Việc chia sẻ quyền lực giữa các nhánh mang lại cho các nhóm lợi ích, các bang và công dân <b>nhiều điểm tiếp cận</b> để tác động đến chính sách (vận động hành lang Quốc hội, kiến nghị lên cơ quan, khởi kiện ra tòa) và hạn chế những gì mỗi nhánh có thể làm. Việc buộc bộ máy hành chính chịu trách nhiệm khó khăn vì cùng lí do đó: Quốc hội, tổng thống và tòa án đều kéo nó về phía mục tiêu riêng.</p>
      <p>Cấu trúc này tạo ra những hệ quả có thể dự đoán:</p>
      <ul>
        <li><b>Chính quyền bị chia rẽ</b> (divided government) khiến tình trạng bế tắc dễ xảy ra hơn: ít đạo luật lớn hơn, các cuộc tranh cãi về bổ nhiệm và ngân sách kéo dài hơn. Nó cũng có thể buộc các bên thỏa hiệp.</li>
        <li>Khi Quốc hội không thể hành động, tổng thống dùng sắc lệnh hành pháp còn các cơ quan dùng quy tắc, và những thứ này có thể bị tổng thống kế nhiệm hoặc tòa án hủy bỏ.</li>
        <li>Nhiệm kì khác nhau tạo ra tầm nhìn khác nhau: Hạ viện đối mặt với cử tri mỗi 2 năm, tổng thống mỗi 4 năm (tối đa hai lần), thượng nghị sĩ mỗi 6 năm, còn thẩm phán thì không bao giờ.</li>
        <li>Tòa án giải quyết xung đột giữa các nhánh, nhưng chỉ trong những vụ việc được đưa đến tòa.</li>
      </ul>
      <p>Trong bài thi, hãy giải thích một sự tương tác như nguyên nhân và kết quả: nêu quyền lực, nhánh nắm quyền đó và cách nó hạn chế nhánh kia.</p>`,
    cam: { target: [ST.checks, 0.6, 0], az: 0, el: 52, dist: 52 }, lit: 'oncong', look: { chk: 2 }, scene: 'checks',
    fig: "Mọi cơ chế kiềm chế cùng lúc",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const u = (s, k) => M.uOf(s, k);
const roll = (s, k, m) => { const t = M.tally(k, m, u(s, 'ch')); return [['yeas', `${t.yea}`], ['nays', `${t.nay}`]]; };
const plan = s => { const a = M.distAt(u(s, 'dist'), 0), b = M.distAt(u(s, 'dist'), 1); return [a, b]; };
const desk = s => M.deskAt(u(s, 'desk'));
export const PLATES = {
  house: { text: `Hạ viện: ${H.seats} thành viên, số ghế được phân bổ cho các bang theo dân số sau mỗi cuộc điều tra dân số. Nhiệm kì hai năm; mọi thành viên đối mặt với cử tri cứ hai năm một lần vào tháng 11. Ghế nâng lên màu đỏ cho phiếu thuận, màu xám cho phiếu chống, khi danh sách được xướng tên.`, facts: s => [['members', `${H.seats}`], ["đa số (tất cả đều bỏ phiếu)", `${M.majority(H.seats)}`], ["khu vực bầu cử trung bình", `${n(H.perSeat)} people`], ...roll(s, 0, 0)] },
  senate: { text: `Thượng viện: mỗi bang hai thượng nghị sĩ, nhiệm kì sáu năm, cứ hai năm bầu lại một phần ba. Tranh luận không giới hạn: muốn chấm dứt phải có biểu quyết chấm dứt tranh luận (cloture), cần ba phần năm số thượng nghị sĩ.`, facts: s => [['senators', `${S.seats}`], ['majority', `${M.majority(S.seats)}`], ['cloture', `${S.cloture}`], ...roll(s, 1, 0)] },
  htally: { text: "Phiếu thuận (đỏ) và phiếu chống (xám) của Hạ viện so với mức mà cuộc bỏ phiếu phải đạt: đa số để thông qua dự luật, hai phần ba để bác bỏ quyền phủ quyết.", facts: () => [['majority', `${M.majority(H.seats)}`], ['two-thirds', `${M.OVR.house}`], ["số phiếu giả định", `${V0.house} cho dự luật, ${V1.house} để bác bỏ phủ quyết`]] },
  stally: { text: "Phiếu thuận và phiếu chống của Thượng viện. Với dự luật, đa số là chưa đủ: nếu không có 60 phiếu chấm dứt tranh luận, việc cản trở tranh luận (filibuster) sẽ chặn nó. Để bác bỏ phủ quyết cần 67.", facts: () => [['majority', `${M.majority(S.seats)}`], ['cloture', `${S.cloture}`], ['two-thirds', `${M.OVR.senate}`], ["số phiếu giả định", `${V0.senate} cho dự luật, ${V1.senate} để bác bỏ phủ quyết`]] },
  introduced: { text: "Mọi dự luật được đưa ra tại Quốc hội khóa 118 (2023–24), mỗi khối là một trăm. Bất kì thành viên nào cũng có thể đưa ra dự luật; hầu hết không bao giờ được xem xét.", facts: () => [['bills', n(B[0].n)], ['blocks', `${M.BLOCKS[0]}`]] },
  reported: { text: "Các dự luật được ủy ban báo cáo: chuyển ra phiên họp toàn viện sau các phiên điều trần và sửa đổi (markup). Ủy ban là nơi hầu hết các dự luật bị loại bỏ.", facts: () => [['reported', n(B[1].n)], ["trong số được đề xuất", pc(B[1].n / B[0].n, 1)]] },
  passed: { text: "Các dự luật được viện nơi chúng bắt đầu thông qua. Sau đó mỗi dự luật phải được viện kia thông qua với đúng nguyên văn.", facts: () => [['passed', n(B[2].n)], ["trong số được đề xuất", pc(B[2].n / B[0].n, 1)]] },
  law: { text: "Các luật công (public laws) được Quốc hội khóa 118 ban hành: do tổng thống kí, hoặc được thông qua bất chấp quyền phủ quyết.", facts: () => [["luật công", n(B[3].n)], ["trong số dự luật được đề xuất", pc(M.lawShare, 1)]] },
  path: { text: "Đưa ra dự luật, ủy ban, phiên họp toàn viện của mỗi viện, ủy ban hòa giải nếu các bản khác nhau, rồi đến tổng thống.", facts: () => B.map(b => [b.name, n(b.n)]) },
  mand: { text: "Chi tiêu bắt buộc: chi trả cho mọi người đủ điều kiện theo luật hiện hành, không cần bỏ phiếu hằng năm. Các phần lớn nhất là An sinh Xã hội, Medicare và Medicaid.", facts: () => [["năm tài khóa 2024", `$${M.OUTLAYS.mandatory} nghìn tỉ`], ['share', pc(M.share('mandatory'))]] },
  disc: { text: `Chi tiêu tùy ý: được ấn định mỗi năm trong ${M.APPROP.bills} dự luật phân bổ ngân sách thường lệ. Được dựng lại trong hình như cách Quốc hội phải dựng lại hằng năm.`, facts: () => [["năm tài khóa 2024", `$${M.OUTLAYS.discretionary} nghìn tỉ`], ['share', pc(M.share('discretionary'))]] },
  interest: { text: "Lãi suất ròng của nợ liên bang: phải trả dù Quốc hội quyết định thế nào.", facts: () => [["năm tài khóa 2024", `$${M.OUTLAYS.interest.toFixed(3)} nghìn tỉ`], ['share', pc(M.share('interest'))]] },
  voters: { text: "Năm mươi cử tri (giả định). Ở trang về gian lận phân chia khu vực bầu cử (gerrymandering), đỏ và xanh là hai đảng; ở trang về tòa án, đỏ là một nhóm thiểu số.", facts: () => [["đảng đỏ", `${M.RED.filter(Boolean).length} trên 50`], ["nhóm thiểu số", `${M.MINOR.filter(Boolean).length} trên 50`]] },
  seats: { text: "Nền của mỗi khu vực bầu cử: được tô màu theo đảng thắng cử; ở trang về tòa án, được nâng lên theo trọng số của một lá phiếu.", facts: s => { const [a, b] = plan(s); return [["phương án của đảng phái", `${M.PLANS[a.v < 0.5 ? a.p : a.q].name}`], ["ghế của đảng đỏ", `${M.seatsRed(a.v < 0.5 ? a.p : a.q)} trên 5`], ["phương án của tòa án", `${M.PLANS[b.v < 0.5 ? b.p : b.q].name}`]]; } },
  lines: { text: "Ranh giới các khu vực bầu cử, do bang vẽ lại sau mỗi cuộc điều tra dân số. Cùng những cử tri đó bầu ra các thành viên khác nhau khi ranh giới thay đổi.", facts: () => M.PLANS.slice(0, 3).map((p, k) => [p.name, `đỏ ${M.seatsRed(k)}, xanh ${5 - M.seatsRed(k)}`]) },
  congress: { text: "Quốc hội trình dự luật đã được cả hai viện thông qua với nội dung giống hệt nhau. Khi Quốc hội bế mạc, một dự luật không thể được gửi trả lại sẽ mất hiệu lực vì không được kí.", facts: s => [['now', desk(s).k === 3 ? 'adjourned' : "đang họp"]] },
  desk: { text: "Tổng thống: kí, phủ quyết, hoặc để thời hạn trôi qua.", facts: s => [['ending', M.CASES[desk(s).k].name]] },
  calendar: { text: `Mười ngày, trừ Chủ nhật. Nếu tổng thống không làm gì, dự luật trở thành luật, trừ khi Quốc hội đã bế mạc: khi đó là phủ quyết bỏ túi (pocket veto).`, facts: s => [['ending', M.CASES[desk(s).k].name]] },
  lawpile: { text: "Đã ban hành: được đánh số thành luật công và đưa vào tập luật.", facts: () => [["Quốc hội khóa 118", `${n(B[3].n)} luật công`]] },
  dbill: { text: "Dự luật đã đăng kí (enrolled bill): cùng nguyên văn do cả hai viện thông qua.", facts: s => [['ending', M.CASES[desk(s).k].name]] },
  returns: { text: "Dự luật đã được kí (hoặc để quá mười ngày khi Quốc hội đang họp) sẽ vào tập luật; dự luật bị phủ quyết được trả về viện nơi nó bắt đầu.", facts: () => [['override', `hai phần ba mỗi viện`]] },
  pres: { text: "Tổng thống: tổng tư lệnh, nhà ngoại giao hàng đầu, người đứng đầu hành pháp. Điều II (Article II) liệt kê ngắn gọn các quyền hạn; thực tiễn đã bổ sung thêm.", facts: () => [['term', "4 năm"], ['limit', `${M.AMEND22.terms} nhiệm kì được bầu (Tu chính án thứ 22, ${M.AMEND22.year})`]] },
  treaty: { text: `Một hiệp ước chỉ có hiệu lực khi hai phần ba số thượng nghị sĩ có mặt đồng ý: ${M.TREATY} trên 100 khi tất cả cùng bỏ phiếu.`, facts: s => { const w = consent(u(s, 'routes')); return [["số thượng nghị sĩ cần thiết", `${M.TREATY}`], ["đang đồng ý", `${w}`]]; } },
  direct: { text: "Các thỏa thuận hành pháp (với nước khác) và sắc lệnh hành pháp (gửi đến nhánh hành pháp) không cần Quốc hội bỏ phiếu. Tòa án, Quốc hội và tổng thống kế nhiệm vẫn có thể hủy bỏ chúng.", facts: () => [["biểu quyết của Quốc hội", 'none']] },
  ends: { text: "Đang có hiệu lực: ràng buộc cho đến khi bị thu hồi, bác bỏ hoặc bị tuyên vô hiệu.", facts: () => [] },
  podium: { text: "Diễn đàn của tổng thống (bully pulpit): tổng thống nói chuyện trực tiếp với cả nước, qua các bài phát biểu, thông điệp và bài đăng.", facts: () => [['required', "Thông tin trong Thông điệp Liên bang (State of the Union) (Điều II, §3)"]] },
  waves: { text: "Thông điệp lan truyền trong công chúng.", facts: s => [['reached', `Đã đi được ${Math.round(100 * M.smooth(M.PUBLIC.ring[0], M.PUBLIC.ring[1], u(s, 'pulpit')))}% quãng đường`]] },
  public: { text: "Công chúng nghe tổng thống nói và gây sức ép lên các thành viên Quốc hội của mình: đó là hướng ra công chúng (going public).", facts: () => [] },
  congress2: { text: "Quốc hội cảm nhận áp lực từ cử tri: cuộc gọi, thư, thăm dò ý kiến, phiếu bầu.", facts: () => [] },
  gauge: { text: "Hiến pháp, thước đo mà tòa án dùng để đánh giá mọi đạo luật. Federalist No. 78: “Vì vậy, không một đạo luật nào của cơ quan lập pháp trái với Hiến pháp có thể có hiệu lực.”", facts: () => [['established', "Marbury v. Madison, 1803"]] },
  belt: { text: "Các đạo luật của Quốc hội (và, theo Điều khoản Tối cao, luật của các bang) vượt qua việc xem xét.", facts: () => [] },
  laws: { text: "Các đạo luật đang được xem xét. Đạo luật màu đỏ, Mục 13 của Đạo luật Tư pháp năm 1789, đã cố mở rộng thẩm quyền xét xử ban đầu của Tòa án Tối cao vượt quá Điều III: vô hiệu.", facts: s => { const r = M.reviewAt(u(s, 'review')); return [['now', M.LAWS[r.k].name], ['result', M.LAWS[r.k].fits ? 'constitutional' : 'void']]; } },
  district: { text: `${M.COURTS.district} tòa án quận (district courts): các tòa sơ thẩm, có thẩm quyền xét xử ban đầu đối với hầu hết các vụ án liên bang. Một thẩm phán, thường có bồi thẩm đoàn.`, facts: () => [["tòa án quận", `${M.COURTS.district}`]] },
  appeals: { text: `${M.COURTS.appeals} tòa phúc thẩm: ${M.COURTS.regional} khu vực tư pháp (circuit) và Tòa phúc thẩm Liên bang. Các hội đồng thẩm phán xem xét hồ sơ xét xử; không có bồi thẩm đoàn, không có chứng cứ mới.`, facts: () => [["tòa phúc thẩm", `${M.COURTS.appeals}`]] },
  justices: { text: "Tòa án Tối cao: chín thẩm phán. Bốn phiếu là đủ để chấp nhận xem xét vụ án (certiorari); đa số quyết định phán quyết.", facts: s => [['justices', `${M.COURTS.justices}`], ["để chấp nhận xem xét", `${M.COURTS.cert}`], ["phán quyết được hiển thị", `${M.DECISION.majority}–${M.DECISION.dissent} (giả định)`], ['moment', u(s, 'courts') < M.CASE.vote[0] ? 'certiorari' : 'decision']] },
  case: { text: "Một vụ án: được xét xử tại tòa án quận, kháng cáo lên tòa phúc thẩm khu vực, rồi đơn yêu cầu xem xét (certiorari) lên Tòa án Tối cao.", facts: () => [] },
  committee: { text: "Một ủy ban (hoặc tiểu ban) của Quốc hội có thẩm quyền đối với chính sách: ủy ban cho phép và cấp kinh phí cho cơ quan.", facts: () => [['example', "các ủy ban nông nghiệp"]] },
  agency: { text: "Cơ quan thực thi chính sách và soạn ra các quy định của chính sách đó.", facts: () => [['example', "Bộ Nông nghiệp"]] },
  group: { text: "Nhóm lợi ích có các thành viên chịu tác động của chính sách.", facts: () => [['example', "các nhóm nông dân"]] },
  flows: { text: "Kinh phí và thẩm quyền, thông tin, quy định thuận lợi, chuyên môn, hỗ trợ vận động tranh cử, luật có lợi: mỗi bên nhận từ các bên khác điều mình cần, còn người ngoài bị gạt ra.", facts: () => [] },
  network: { text: "Mạng lưới vấn đề: một mạng lưới rộng hơn và lỏng lẻo hơn gồm những người quan tâm đến một chính sách, thường bất đồng với nhau.", facts: () => [] },
  statute: { text: "Đạo luật: Quốc hội ủy quyền bằng những lời lẽ khái quát.", facts: () => [] },
  draft: { text: "Cơ quan soạn thảo một quy định để thi hành đạo luật.", facts: () => [] },
  register: { text: "Quy định dự thảo được đăng trên Federal Register để mọi người đều có thể đọc.", facts: () => [] },
  comments: { text: "Lấy ý kiến công chúng: ai cũng có thể góp ý, và cơ quan phải xem xét các ý kiến quan trọng.", facts: s => [["ý kiến góp ý được vẽ", `${Math.floor(M.smooth(M.RULE[3][0], M.RULE[3][1], u(s, 'rules')) * M.COMMENTS)}`]] },
  final: { text: "Quy định cuối cùng, kèm phần giải đáp của cơ quan cho các ý kiến: có giá trị ràng buộc như luật.", facts: () => [] },
  court2: { text: "Tòa án xem xét. Kể từ vụ Loper Bright (2024), thẩm phán tự quyết định quy định có nằm trong thẩm quyền mà đạo luật trao hay không; họ không còn tôn trọng cách hiểu hợp lí của cơ quan về một đạo luật mơ hồ (Chevron, 1984, bị bác bỏ).", facts: () => [["Chevron", "bị bác bỏ, 28 tháng 6, 2024"]] },
  doc: { text: "Quy định: từ những lời lẽ khái quát của đạo luật đến chi tiết có tính ràng buộc.", facts: () => [] },
  congress3: { text: "Quốc hội: làm luật, nắm quyền chi tiêu ngân sách, giám sát hành pháp.", facts: () => [] },
  president3: { text: "Tổng thống: thi hành luật, chỉ huy quân đội, đề cử các quan chức và thẩm phán.", facts: () => [] },
  courts3: { text: "Tòa án: xét xử các vụ việc, và qua đó quyết định ý nghĩa của luật và Hiến pháp.", facts: () => [] },
  bureau: { text: `Bộ máy hành chính: ${M.DEPTS} bộ thuộc hành pháp và nhiều cơ quan, thi hành các đạo luật.`, facts: () => [] },
  onpres: { text: "Kiểm soát đối với tổng thống: Quốc hội bác quyền phủ quyết, luận tội, phê chuẩn người được bổ nhiệm, đồng ý các hiệp ước và kiểm soát ngân sách; tòa án tuyên bố các hành động là trái luật.", facts: () => [['override', `${M.OVR.house} Hạ viện, ${M.OVR.senate} Thượng viện`]] },
  oncong: { text: "Kiểm soát đối với Quốc hội: quyền phủ quyết và chương trình nghị sự của tổng thống; quyền xem xét tính hợp hiến của tòa án.", facts: () => [] },
  oncourt: { text: "Kiểm soát đối với tòa án: tổng thống đề cử; Thượng viện phê chuẩn; Quốc hội quy định thẩm quyền xét xử, có thể luận tội thẩm phán và đề xuất tu chính án.", facts: () => [] },
  onbureau: { text: "Trách nhiệm giải trình của bộ máy hành chính: Quốc hội giám sát và cấp kinh phí; tổng thống bổ nhiệm, bãi nhiệm và ra lệnh; tòa án xem xét các quy định.", facts: () => [] },
};
// how many senators have consented so far in the treaty route (mirrors world.js)
function consent(u) { return Math.round(M.TREATY * M.smooth(0.2, 0.6, u)) * (u < 0.92 ? 1 : 0); }
