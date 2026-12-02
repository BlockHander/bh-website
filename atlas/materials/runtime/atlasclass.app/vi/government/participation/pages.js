// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = (v, n = 1) => `${v.toFixed(n)}%`;
const $ = v => `$${v.toLocaleString('en-US')}`;
const S = M.SMD, SH = M.SMD_SHARE.map(v => pc(100 * v, 0));
const seats = s => s.map((v, j) => `${S.parties[j]} ${v}`).join(', ');
const smdTable = `<table class="data"><tr><th></th>${S.votes.map((_, i) => `<th>khu vực ${i + 1}</th>`).join('')}<th>tất cả</th></tr>
  ${S.parties.map((p, j) => `<tr><th>đảng ${p}</th>${S.votes.map(d => `<td>${d[j]}%</td>`).join('')}<td>${SH[j]}</td></tr>`).join('')}
  <tr><th>người thắng</th>${M.SMD_WIN.map(w => `<td>${S.parties[w]}</td>`).join('')}<td></td></tr></table>`;
const ageTable = `<table class="data"><tr><th>tuổi</th>${M.AGE.map(([g]) => `<th>${g}</th>`).join('')}</tr><tr><th>đã đi bầu</th>${M.AGE.map(([, v]) => `<td>${v.toFixed(1)}%</td>`).join('')}</tr></table>`;
const big = M.UNITS.filter(u => u.n >= 28).map(u => `${u.s} ${u.n}`).join(', ');

export const PAGES = [
  {
    kicker: "Chương 5", title: "Tham gia chính trị", sub: "cách công dân tiếp cận chính quyền",
    body: `
      <p class="lede">Công dân định hình những gì chính quyền làm bằng cách bỏ phiếu, tham gia các đảng phái và nhóm lợi ích, đóng góp tiền, cũng như theo dõi và tạo ra tin tức.</p>
      <p>Hình minh họa cuộc bầu cử tổng thống năm 2024 theo cách Hiến pháp tính. Mỗi khối là số đại cử tri của một bang, bằng số thành viên của bang đó trong Quốc hội; các bang lớn nhất rơi xuống trước (${big}). Tổng cộng có ${M.EV_TOTAL} phiếu, và một ứng cử viên cần đa số, tức <b>${M.EV_WIN}</b>. Chồng phiếu của Donald Trump (màu đỏ) vượt qua vạch và kết thúc ở ${M.EV_R}; chồng phiếu của Kamala Harris (màu xanh) kết thúc ở ${M.EV_D}.</p>
      <p>Bầu cử là một trong bốn <b>thiết chế liên kết</b>, tức các kênh nối người dân với những người hoạch định chính sách: bầu cử, các đảng chính trị, các nhóm lợi ích và truyền thông.</p>
      <p>Chương này lần lượt theo thứ tự của khóa học: ai được bỏ phiếu và vì sao người ta bỏ phiếu như vậy; ai đi bỏ phiếu; các đảng, cách họ thay đổi và vì sao các đảng thứ ba gặp khó khăn; các nhóm lợi ích; cách bầu tổng thống và các thành viên Quốc hội; các chiến dịch vận động và nguồn tiền chi trả cho chúng; và truyền thông, cũ và mới.</p>`,
    cam: { target: [ST.ec, 3.2, 0], az: -14, el: 12, dist: 31 }, lit: 'stackR', look: {}, scene: 'ec',
    fig: "538 đại cử tri, cần 270 để thắng",
  },
  {
    kicker: '5.1', title: "Quyền bầu cử", sub: "các tu chính án và đạo luật đã mở rộng khối cử tri",
    body: `
      <p class="lede">Hiến pháp ban đầu giao việc quy định điều kiện bỏ phiếu cho các bang. Từ đó, các tu chính án và luật liên bang đã lần lượt cấm hết rào cản này đến rào cản khác.</p>
      <p>Năm 1789, hầu hết các bang chỉ cho phép đàn ông da trắng có tài sản hoặc nộp thuế được bỏ phiếu. Hình minh họa leo từng bậc đã mở rộng khối cử tri đó:</p>
      <ul>
        <li><b>Tu chính án thứ 14</b> (1868): quyền công dân cho “mọi người sinh ra hoặc nhập tịch tại Hoa Kỳ”, bao gồm những người từng bị bắt làm nô lệ, và “sự bảo vệ bình đẳng của pháp luật”. Tu chính án này không nêu tên cử tri nào, nhưng các phán quyết sau đó đã dùng nó để chống lại các rào cản đối với việc bỏ phiếu.</li>
        <li><b>Tu chính án thứ 15</b> (1870): “Quyền bỏ phiếu của công dân Hoa Kỳ sẽ không bị Hoa Kỳ hay bất kỳ bang nào từ chối hoặc hạn chế vì lý do chủng tộc, màu da, hoặc tình trạng từng là nô lệ.” Các bang miền Nam né tránh nó suốt gần một thế kỷ bằng thuế đầu phiếu, bài kiểm tra biết đọc biết viết, bầu cử sơ bộ chỉ dành cho người da trắng và bạo lực.</li>
        <li><b>Tu chính án thứ 17</b> (1913): thượng nghị sĩ được “nhân dân bang đó bầu ra”, không phải do các cơ quan lập pháp bang chọn. Tu chính án này không thêm cử tri nào, nhưng trao cho cử tri một chức vụ mới để lựa chọn.</li>
        <li><b>Tu chính án thứ 19</b> (1920): cùng câu chữ với Tu chính án thứ 15, “vì lý do giới tính”: quyền bầu cử của phụ nữ trên toàn quốc.</li>
        <li><b>Tu chính án thứ 24</b> (1964): không có thuế đầu phiếu “hay loại thuế nào khác” trong các cuộc bầu cử liên bang. Vụ <i>Harper v. Virginia Board of Elections</i> (1966) bãi bỏ thuế đầu phiếu cả trong các cuộc bầu cử cấp bang.</li>
        <li><b>Đạo luật Quyền bầu cử năm 1965</b>: đình chỉ các bài kiểm tra biết đọc biết viết ở những nơi luật áp dụng và cử các giám khảo liên bang đến đăng ký cử tri; Điều 5 của luật buộc các bang thuộc diện áp dụng, phần lớn ở miền Nam, phải được liên bang <b>phê duyệt trước</b> khi thay đổi quy định bỏ phiếu.</li>
        <li><b>Tu chính án thứ 26</b> (1971): công dân “từ mười tám tuổi trở lên” không thể bị từ chối quyền bỏ phiếu “vì lý do tuổi tác”.</li>
      </ul>
      <p>Từ đó Tòa án đã thu hẹp Đạo luật Quyền bầu cử. Vụ <i>Shelby County v. Holder</i> (2013) bác bỏ công thức xác định những nơi cần phê duyệt trước, nên cơ chế phê duyệt trước không còn vận hành. Vụ <i>Louisiana v. Callais</i> (2026) giải thích rằng Điều 2, điều khoản cấm các quy định bỏ phiếu phân biệt đối xử trên toàn quốc, chỉ bị vi phạm bởi một bản đồ phân chia khu vực bầu cử khi bằng chứng ủng hộ một suy luận mạnh rằng bang đã cố ý vẽ các khu vực để giảm cơ hội của cử tri thiểu số. Các bang vẫn đặt ra hầu hết các quy định: hạn chót đăng ký, giấy tờ tùy thân của cử tri, bỏ phiếu sớm và bỏ phiếu qua thư.</p>`,
    cam: { target: [ST.steps, 1.8, 0], az: -10, el: 12, dist: 34 }, lit: 'newvoters', look: {}, scene: 'steps',
    fig: "Khối cử tri, từng bước một",
  },
  {
    kicker: '5.1', title: "Các mô hình hành vi bỏ phiếu", sub: "vì sao mọi người bỏ phiếu như vậy",
    body: `
      <p class="lede">Các nhà khoa học chính trị giải thích một lá phiếu bằng vài mô hình đơn giản. Đề thi yêu cầu bạn nêu tên mô hình mà một tình huống mô tả.</p>
      <ul>
        <li><b>Bỏ phiếu theo lựa chọn hợp lí</b> (rational-choice voting): cử tri cân nhắc xem mỗi ứng cử viên sẽ làm gì cho lợi ích của chính mình và bỏ phiếu cho phương án tốt nhất. Một người đã nghỉ hưu bỏ phiếu cho ứng cử viên hứa bảo vệ phúc lợi An sinh Xã hội.</li>
        <li><b>Bỏ phiếu hồi cố</b> (retrospective voting): cử tri nhìn lại và đánh giá người đương nhiệm hoặc đảng của họ dựa trên thành tích. Thời buổi khó khăn, nên họ bỏ phiếu loại đảng cầm quyền.</li>
        <li><b>Bỏ phiếu hướng tới tương lai</b> (prospective voting): cử tri nhìn về phía trước và đánh giá mỗi ứng cử viên có khả năng làm gì, dựa trên lời hứa và kế hoạch của họ.</li>
        <li><b>Bỏ phiếu theo toàn bộ danh sách của đảng</b> (straight-ticket voting, hay party-line voting): cử tri ủng hộ các ứng cử viên của một đảng cho mọi chức vụ trên lá phiếu. Sự đồng nhất với một đảng là yếu tố đơn lẻ dự báo mạnh nhất cách người Mỹ bỏ phiếu.</li>
      </ul>
      <p>Hình minh họa cho một lá phiếu đi qua lần lượt từng lí do: lá phiếu có giá trị như nhau dù do lí do nào thúc đẩy.</p>
      <p>Những yếu tố khác cũng ảnh hưởng đến lựa chọn: hệ tư tưởng của cử tri, đặc điểm của ứng cử viên (kinh nghiệm, phẩm chất, ngoại hình), các vấn đề thời sự và các đặc điểm nhân khẩu học như tôn giáo, chủng tộc và khu vực, vốn hình thành sự đồng nhất với một đảng ngay từ đầu.</p>`,
    cam: { target: [ST.models, 0, 0], az: -6, el: 6, dist: 38 }, lit: 'reasons', look: {}, scene: 'models',
    fig: "Một lá phiếu, bốn lí do",
  },
  {
    kicker: '5.2', title: "Tỉ lệ cử tri đi bầu", sub: "ai bỏ phiếu, và khi nào",
    body: `
      <p class="lede"><b>Tỉ lệ đi bỏ phiếu</b> là phần trăm những người đủ điều kiện thực sự đi bỏ phiếu. Ở Hoa Kỳ, tỉ lệ này tăng trong các năm bầu tổng thống và giảm trong các cuộc bầu cử giữa nhiệm kì.</p>
      <p>Hình minh họa mọi cuộc tổng tuyển cử liên bang từ năm 1980 đến 2024, tính theo tỉ lệ trên <b>dân số đủ điều kiện bỏ phiếu</b> (công dân từ 18 tuổi trở lên, trừ những người bị cấm do bị kết án trọng tội). Từ năm 1980 đến 2024, các năm bầu tổng thống trung bình đạt ${pc(M.VEP_PRES)} và các cuộc bầu cử giữa nhiệm kì (màu đỏ) đạt ${pc(M.VEP_MID)}. Tỉ lệ đi bỏ phiếu là ${pc(M.VEP_2020)} năm 2020, ${pc(M.VEP_2022)} trong cuộc bầu cử giữa nhiệm kì năm 2022 và ${pc(M.VEP_2024)} năm 2024. (Nguồn: University of Florida Election Lab.)</p>
      <p>Vì sao tỉ lệ đi bỏ phiếu thay đổi:</p>
      <ul>
        <li><b>Rào cản và hỗ trợ về cấu trúc.</b> Hầu hết các bang yêu cầu cử tri đăng ký trước, trực tiếp, trực tuyến hoặc tự động (North Dakota hoàn toàn không có đăng ký); bầu cử diễn ra vào ngày thứ Ba là ngày làm việc; giờ mở điểm bỏ phiếu, giấy tờ tùy thân của cử tri, kinh phí cho điểm bỏ phiếu và nhân viên, bỏ phiếu sớm, phiếu vắng mặt và phiếu qua thư, cùng đăng ký trong ngày bầu cử làm tăng hoặc giảm chi phí của việc bỏ phiếu.</li>
        <li><b>Loại hình bầu cử.</b> Các cuộc bầu cử giữa nhiệm kì và bầu cử địa phương thu hút ít sự chú ý, tiền bạc và đưa tin hơn một cuộc bầu cử tổng thống.</li>
        <li><b>Hiệu quả chính trị cảm nhận.</b> Những người tin rằng lá phiếu của mình có ý nghĩa thì đi bỏ phiếu nhiều hơn.</li>
        <li><b>Bỏ phiếu bắt buộc.</b> Một số nền dân chủ yêu cầu điều này: Australia bắt buộc bỏ phiếu trong các cuộc bầu cử liên bang từ năm 1924 và phạt những người không đi bỏ phiếu, và tỉ lệ đi bỏ phiếu năm 2025 của nước này khoảng 91 phần trăm.</li>
      </ul>`,
    cam: { target: [ST.turnout - 1.0, -0.2, 0], az: -6, el: 4, dist: 36 }, lit: 'turnbars', look: {}, scene: 'turnout',
    fig: "Năm bầu cử tổng thống và bầu cử giữa kì",
  },
  {
    kicker: '5.2', title: "Ai đi bầu", sub: "tuổi, học vấn, thu nhập",
    body: `
      <p class="lede">Đặc điểm nhân khẩu học dự báo tỉ lệ đi bỏ phiếu: công dân lớn tuổi hơn, có học vấn cao hơn và giàu hơn đi bỏ phiếu với tỉ lệ cao hơn.</p>
      <p>Trong khảo sát của Cục Điều tra Dân số sau cuộc bầu cử năm 2024, ${pc(M.CPS_REG)} công dân từ 18 tuổi trở lên cho biết họ đã đăng ký và ${pc(M.CPS_ALL)} cho biết họ đã đi bỏ phiếu. Theo độ tuổi:</p>
      ${ageTable}
      <p>Những công dân trẻ nhất đi bỏ phiếu với tỉ lệ ${pc(M.AGE[0][1])}; nhóm từ 65 đến 74 tuổi là ${pc(M.AGE[5][1])}. Tuổi tác, học vấn và thu nhập đều tăng cùng với tỉ lệ đi bỏ phiếu vì mỗi yếu tố mang lại thêm hiểu biết về chính trị, thêm lợi ích gắn với kết quả của nó, một nơi cư trú ổn định và nhiều thói quen hơn giúp việc bỏ phiếu dễ dàng.</p>
      <p>Hai lưu ý khi đọc dữ liệu về tỉ lệ đi bỏ phiếu. Khảo sát này do người trả lời tự báo cáo, và người ta thường nói quá việc mình đã bỏ phiếu, nên con số cao hơn số phiếu được kiểm đếm. Và một tỉ lệ phụ thuộc vào mẫu số của nó: dân số trong độ tuổi bỏ phiếu bao gồm cả người không phải công dân; dân số đủ điều kiện bỏ phiếu thì không.</p>
      <p>Các yếu tố khác: <b>sự huy động của đảng</b> và việc chiến dịch vận động tiếp cận cử tri; các cuộc đua cạnh tranh; và bản sắc nhóm, chẳng hạn một ứng cử viên cùng chủng tộc, tôn giáo hoặc khu vực với cử tri.</p>`,
    cam: { target: [ST.turnout + 11.2, -0.4, 0], az: 6, el: 4, dist: 28 }, lit: 'agebars', look: {}, scene: 'turnout',
    fig: "Tỉ lệ đi bầu theo độ tuổi, 2024",
  },
  {
    kicker: '5.3', title: "Các đảng chính trị", sub: "một thiết chế liên kết",
    body: `
      <p class="lede"><b>Thiết chế liên kết</b> là các kênh mà qua đó người dân truyền đạt nguyện vọng của mình đến những người hoạch định chính sách: bầu cử, các đảng, các nhóm lợi ích và truyền thông.</p>
      <p>Trong hình, các yêu cầu và lá phiếu của người dân đi lên chính quyền qua từng trụ cột (màu đỏ), còn thông tin về những gì chính quyền làm quay trở lại (màu xanh). <b>Đảng chính trị</b> là một nhóm tìm cách thắng cử và nắm quyền kiểm soát chính quyền dưới cùng một nhãn hiệu. Các đảng liên kết người dân với chính quyền bằng cách:</p>
      <ul>
        <li><b>huy động và giáo dục cử tri</b>, đăng ký cho những người ủng hộ và đưa họ đến điểm bỏ phiếu;</li>
        <li><b>soạn cương lĩnh</b>, bản tuyên bố lập trường của đảng;</li>
        <li><b>tuyển chọn và đề cử ứng cử viên</b> và tiến hành chiến dịch cho họ;</li>
        <li><b>tổ chức chính quyền</b>: các đảng chiếm đa số chọn lãnh đạo và chủ tịch các ủy ban của Quốc hội, còn các thành viên đảng phối hợp chính sách giữa các ngành;</li>
        <li><b>gây quỹ</b> và cung cấp dữ liệu cùng chuyên môn.</li>
      </ul>
      <p>Một đảng hoạt động ở ba cấp độ: <b>đảng trong khối cử tri</b> (những cử tri đồng nhất với đảng), <b>tổ chức đảng</b> (các ủy ban quốc gia và cấp bang, nhân viên, đại hội) và <b>đảng trong chính quyền</b> (những người giữ chức vụ của đảng).</p>`,
    cam: { target: [ST.link, 0.2, 0], az: -8, el: 8, dist: 37 }, lit: 'parties', look: {}, scene: 'link',
    fig: "Bốn kênh đến chính quyền",
  },
  {
    kicker: '5.4', title: "Các đảng thay đổi và thích nghi như thế nào", sub: "các cuộc bầu cử có tính bước ngoặt, tái cấu trúc liên minh đảng, suy giảm đồng nhất với đảng",
    body: `      <p class="lede">Các đảng tồn tại nhờ biết thay đổi: liên minh cử tri của họ dịch chuyển, quy tắc thay đổi, và họ áp dụng những cách mới để tiếp cận cử tri.</p>
      <p>Một <b>cuộc bầu cử then chốt</b> (critical election) định hình lại liên minh cử tri của các đảng trong cả một thế hệ, gọi là <b>tái tổ hợp chính trị</b> (realignment). Các nhà khoa học chính trị thường xác định các hệ thống đảng bắt đầu từ các năm 1800, 1828, 1860, 1896 và 1932. Trong hình, ở mỗi cuộc bầu cử then chốt, một số cử tri (màu đỏ) chuyển sang đảng bên kia. Năm 1932, liên minh New Deal gồm công nhân thành thị, đoàn viên công đoàn, người Công giáo, người Do Thái, người da trắng miền Nam và ngày càng nhiều cử tri da đen đã đưa đảng Dân chủ thành đảng đa số trong nhiều thập kỷ.</p>
      <p>Từ khoảng năm 1968, xu hướng là <b>suy giảm gắn kết đảng phái</b> (dealignment): sự gắn bó với hai đảng yếu đi. Ngày càng nhiều cử tri tự nhận là độc lập (màu xanh) và một số bỏ phiếu cho các đảng khác nhau trên cùng một lá phiếu. Theo khảo sát của Gallup, ${M.GALLUP.ind}% người Mỹ tự nhận là độc lập vào năm ${M.GALLUP.yr}, so với ${M.GALLUP.dem}% thuộc đảng Dân chủ và ${M.GALLUP.rep}% thuộc đảng Cộng hòa. Việc những thập kỷ sau đó có phải là hệ thống đảng thứ sáu hay không vẫn còn tranh cãi.</p>
      <p>Các liên minh cũng dịch chuyển dần dần. Sau Đạo luật Dân quyền năm 1964, miền Nam da trắng chuyển từ đảng Dân chủ sang đảng Cộng hòa trong nhiều thập kỷ.</p>
      <p>Các đảng điều chỉnh quy tắc và công cụ của mình: sau năm 1968, các cải cách McGovern–Fraser của đảng Dân chủ chuyển việc chọn ứng cử viên từ giới lãnh đạo đảng sang cử tri bầu sơ bộ; ngày nay cả hai đảng đều dùng dữ liệu cử tri, nhắm mục tiêu vi mô và mạng xã hội. Các chiến dịch lấy ứng cử viên làm trung tâm, được tài trợ bởi những nhà tài trợ riêng và các nhóm bên ngoài, đã làm suy yếu quyền kiểm soát của đảng, và luật tài chính vận động tranh cử cũng tác động đến các đảng. Các đảng cũng điều chỉnh chính sách và thông điệp để thu hút các liên minh nhân khẩu học.</p>`,
    cam: { target: [ST.realign, 0.2, 0], az: -8, el: 16, dist: 32 }, lit: 'switchers', look: {}, scene: 'realign',
    fig: "Cử tri chuyển dịch giữa các đảng",
  },
  {
    kicker: '5.5', title: "Chính trị của đảng thứ ba", sub: "vì sao hai đảng chiếm ưu thế",
    body: `      <p class="lede">Các cuộc bầu cử ở Hoa Kỳ dùng <b>khu vực bầu cử một đại diện</b> (single-member districts) với kết quả theo <b>đa số tương đối</b> (plurality): mỗi khu vực một ghế, thuộc về người có nhiều phiếu nhất. Quy tắc đó có lợi cho hai đảng lớn.</p>
      <p>Hình minh họa một bang giả định có năm khu vực bầu cử. Đảng thứ ba C giành khoảng một phần năm số phiếu ở mọi nơi:</p>
      ${smdTable}
      <p>Theo từng khu vực, C không giành được ghế nào: các ghế được chia ${seats(M.SMD_SEATS)}. Nếu chia theo <b>đại diện tỉ lệ</b> (proportional representation), như nhiều nền dân chủ làm, cùng số phiếu đó cho ${seats(M.PR_SEATS)}. Vì một lá phiếu cho đảng thứ ba hiếm khi giúp ai đắc cử, cử tri dần chuyển sang hai đảng lớn và các chính trị gia đầy tham vọng ra tranh cử dưới tên một trong hai đảng đó: xu hướng này gọi là <b>quy luật Duverger</b>.</p>
      <p>Những rào cản khác: quy định của bang về <b>quyền có tên trên lá phiếu</b> (ballot access, cần chữ ký kiến nghị), quy định về tranh luận (Ủy ban Tranh luận Tổng thống đặt ngưỡng 15 phần trăm trong các khảo sát dư luận năm 2000), và cơ chế đại cử tri thắng ăn cả. Năm 1992, Ross Perot giành 19,741,065 phiếu phổ thông và không có phiếu đại cử tri nào.</p>
      <p>Các đảng thứ ba vẫn có vai trò. Họ nêu ra những vấn đề mà các đảng lớn sau đó tiếp nhận, và họ có thể làm đảo kết quả một cuộc đua sít sao với vai trò <b>người phá đám</b> (spoiler) bằng cách lấy phiếu từ một ứng cử viên của đảng lớn. Nhưng chính việc tiếp nhận đó cũng là một rào cản: khi một đảng lớn nhận vấn đề của đảng thứ ba, cử tri của đảng thứ ba có ít lý do hơn để ở lại.</p>`,
    cam: { target: [ST.smd, 0, 0], az: -8, el: 10, dist: 36 }, lit: 'smdseats', look: {}, scene: 'smd',
    fig: "Một phần năm số phiếu, không có ghế nào",
  },
  {
    kicker: '5.6', title: "Các nhóm lợi ích", sub: "được tổ chức để gây ảnh hưởng đến chính sách",
    body: `      <p class="lede"><b>Nhóm lợi ích</b> (interest group) là tổ chức của những người có chung mục tiêu và cố gắng tác động đến chính sách. Khác với một đảng, nhóm lợi ích không đưa ra ứng cử viên và không tìm cách nắm quyền cai trị.</p>
      <p>Các nhóm tác động đến chính sách bằng cách:</p>
      <ul>
        <li><b>vận động hành lang</b> (lobbying): gặp các nhà lập pháp và nhân viên của họ, làm chứng tại các phiên điều trần, cung cấp nghiên cứu và dự thảo luật;</li>
        <li><b>tham gia bầu cử</b> (electioneering): ủng hộ ứng cử viên và đóng góp tiền thông qua các <b>ủy ban hành động chính trị</b> (PAC);</li>
        <li><b>huy động cơ sở</b> (grassroots mobilization): kêu gọi thành viên gọi điện, viết thư, tuần hành;</li>
        <li><b>kiện tụng</b> (litigation): khởi kiện, và nộp các bản bào chữa <b>amicus curiae</b> (“bạn của tòa án”) trong các vụ kiện của người khác.</li>
      </ul>
      <p>Hình minh họa một <b>tam giác sắt</b> (iron triangle): một ủy ban của Quốc hội, một cơ quan hành chính và một nhóm lợi ích trong cùng một lĩnh vực chính sách, mỗi bên cung cấp cho các bên kia thứ họ cần. Nhóm lợi ích mang đến cho ủy ban sự ủng hộ trong bầu cử và thông tin vận động; ủy ban cấp cho cơ quan kinh phí và thẩm quyền; cơ quan dành cho nhóm những quy định có lợi. Các tam giác bền vững có thể hoạch định chính sách mà ít người bên ngoài để ý.</p>
      <p>Các nhóm đối mặt với <b>vấn đề kẻ ăn không</b> (free-rider problem): mọi người hưởng lợi từ thành quả của nhóm (một dòng sông sạch hơn, một khoản giảm thuế cho ngành của họ) dù có tham gia hay không. Các nhóm đáp lại bằng <b>khuyến khích có chọn lọc</b> (selective incentives), tức những lợi ích chỉ thành viên mới nhận được, như tạp chí, ưu đãi giảm giá và bảo hiểm. Nguồn lực không đồng đều: một số nhóm, như AARP, có lượng thành viên khổng lồ để huy động và nguồn dự trữ tài chính lớn; một số có cơ hội tiếp cận người hoạch định chính sách trực tiếp và thường xuyên hơn; và các nhóm có lợi ích tập trung dễ tổ chức hơn so với công chúng đông đảo nhưng lợi ích phân tán.</p>`,
    cam: { target: [ST.groups - 4.6, 0, 0], az: -6, el: 6, dist: 32 }, lit: 'group', look: {}, scene: 'groups',
    fig: "Một tam giác sắt",
  },
  {
    kicker: '5.7', title: "Các nhóm gây ảnh hưởng đến kết quả chính sách", sub: "mạng lưới vấn đề, phong trào, tòa án",
    body: `      <p class="lede">Chính sách được định hình bởi nhiều chủ thể cùng lúc, không chỉ bởi các tam giác sắt.</p>
      <p>Một <b>mạng lưới vấn đề</b> (issue network, bên phải trong hình) là mạng lưới lỏng lẻo hơn gồm các nhóm lợi ích, viện nghiên cứu chính sách, nhân viên Quốc hội, chuyên gia của các cơ quan, học giả và nhà báo cùng có chuyên môn trong một lĩnh vực chính sách. Khác với tam giác sắt, mạng lưới này mở: thành viên đến và đi, và họ thường bất đồng với nhau.</p>
      <p>Các loại nhóm khác nhau dùng những con đường khác nhau:</p>
      <ul>
        <li><b>Nhóm một vấn đề</b> (single-issue groups) tập trung vào một chính sách (quyền sở hữu súng, phá thai) và thường chỉ chấm điểm hoặc nhắm vào ứng cử viên theo vấn đề đó.</li>
        <li><b>Nhóm ý thức hệ</b> (ideological groups) theo đuổi một chương trình nghị sự rộng theo khuynh hướng tự do hoặc bảo thủ.</li>
        <li><b>Nhóm vì lợi ích công</b> (public interest groups) tìm kiếm những điều tốt đẹp có lợi cho mọi người, như không khí sạch hoặc chính phủ minh bạch.</li>
        <li><b>Nhóm kinh tế</b> (economic groups), như các hiệp hội doanh nghiệp, công đoàn và các nhóm nghề nghiệp, theo đuổi lợi ích vật chất của thành viên.</li>
      </ul>
      <p><b>Các phong trào xã hội</b> (social movements) hành động khi các kênh thông thường bị đóng lại. Phong trào dân quyền đã dùng biểu tình, tẩy chay và kiện tụng để giành được Đạo luật Dân quyền năm 1964 và Đạo luật Quyền bầu cử năm 1965. Các nhóm cũng tìm đến tòa án: Quỹ Bảo vệ Pháp lý NAACP đã đưa vụ <i>Brown v. Board of Education</i> (1954) ra tòa.</p>
      <p>Các nhóm lợi ích, tổ chức nghề nghiệp, phong trào xã hội, quân đội và các cơ quan hành chính đều cạnh tranh để định hình chính sách, chẳng hạn ngân sách liên bang, ở các giai đoạn khác nhau và với mức độ khác nhau. Bầu cử và các đảng tạo ra những chuyển biến chính sách lớn nhất, đôi khi kèm theo sự tái tổ hợp của cử tri (5.4). Kết quả chính sách phản ánh ai tổ chức được, ai có nguồn lực, và nhóm có thể tiếp cận ngành nào của chính quyền.</p>`,
    cam: { target: [ST.groups + 5.2, 0, 0], az: 6, el: 6, dist: 30 }, lit: 'network', look: {}, scene: 'groups',
    fig: "Một mạng lưới vấn đề",
  },
  {
    kicker: '5.8', title: "Giành được đề cử", sub: "bầu cử sơ bộ, caucus và đại hội đảng",
    body: `      <p class="lede">Trước cuộc tổng tuyển cử, mỗi đảng chọn ứng cử viên của mình qua một cuộc đua dài, từng bang một, để giành đại biểu dự đại hội.</p>
      <ul>
        <li>Trong một cuộc <b>bầu cử sơ bộ</b> (primary), cử tri của đảng bỏ phiếu cho các ứng cử viên; số đại biểu được phân bổ theo kết quả. <b>Sơ bộ kín</b> (closed primary) chỉ cho phép đảng viên đã đăng ký; <b>sơ bộ mở</b> (open primary) cho phép bất kỳ cử tri nào chọn lá phiếu của đảng nào cũng được.</li>
        <li>Trong một <b>cuộc họp kín bầu chọn</b> (caucus), đảng viên gặp trực tiếp, thảo luận và lựa chọn. Các caucus thu hút những đám đông nhỏ hơn, tận tâm hơn và thiên về ý thức hệ hơn.</li>
        <li>Các bang đã dời cuộc bầu của mình lên sớm hơn để có thêm ảnh hưởng, gọi là <b>đẩy sớm lịch bầu</b> (front-loading), nên các bang đầu tiên (theo truyền thống là Iowa và New Hampshire) và đà thắng lợi ban đầu có tầm quan trọng rất lớn.</li>
        <li>Tại <b>đại hội toàn quốc</b> (national convention) vào mùa hè, các đại biểu chính thức đề cử ứng cử viên, thông qua cương lĩnh và khởi động chiến dịch tổng tuyển cử.</li>
        <li>Một tổng thống đương nhiệm tìm kiếm nhiệm kỳ thứ hai được hưởng <b>lợi thế của người đương nhiệm</b> (incumbency advantage): độ nhận diện tên tuổi, thành tích, sự chú ý dành cho chức vụ, và thường không có đối thủ sơ bộ đáng gờm.</li>
      </ul>
      <p>Các quy tắc đã thay đổi sau năm 1968, khi Ủy ban McGovern–Fraser của đảng Dân chủ chuyển quyền lựa chọn từ giới lãnh đạo đảng sang cử tri; ngày nay cả hai đảng chọn phần lớn đại biểu qua bầu cử sơ bộ. Kết quả là một quá trình cởi mở hơn, dài hơn và tốn kém hơn, bị chỉ trích vì trao quyền lực quá lớn cho những khối cử tri đầu tiên nhỏ và thiếu tính đại diện, đồng thời có lợi cho các ứng cử viên có tiền và có tên tuổi.</p>
      <p>Sau đó, tổng tuyển cử không được quyết định bằng số phiếu phổ thông toàn quốc mà bằng các đại cử tri, theo từng bang (trang sau).</p>`,
    cam: { target: [ST.ec, 4.0, 0], az: 14, el: 10, dist: 30 }, lit: 'rule', look: {}, scene: 'ec',
    fig: "Mục tiêu: 270 đại cử tri",
  },
  {
    kicker: '5.8', title: "Đại cử tri đoàn", sub: "538 đại cử tri, cần 270 để thắng",
    body: `      <p class="lede">Cử tri chọn ra các <b>đại cử tri</b>, và các đại cử tri chọn tổng thống. Một ứng cử viên cần đa số phiếu của họ.</p>
      <p>Mỗi bang có số đại cử tri bằng số thành viên Quốc hội của bang đó: ${M.HOUSE} ghế Hạ viện cộng ${M.SENATE} thượng nghị sĩ, và Tu chính án thứ 23 trao cho Đặc khu Columbia ${M.DC_EV}, tổng cộng là <b>${M.EV_TOTAL}</b>. Đa số là <b>${M.EV_WIN}</b>. Cuộc điều tra dân số phân bổ lại các ghế Hạ viện mỗi mười năm; cuộc điều tra dân số năm 2020 đã xác định các con số dùng trong năm 2024 và 2028, từ ${M.EV.CA} của California xuống ${M.EV.WY} ở các bang nhỏ nhất.</p>
      <p>Hiến pháp cho phép mỗi bang tự chọn cách bổ nhiệm các đại cử tri của mình (Điều II). <b>Người thắng lấy tất cả</b>: ${M.WTA} bang và DC trao toàn bộ đại cử tri cho người thắng phiếu phổ thông của bang, dù chỉ hơn một phiếu. Maine và Nebraska trao hai đại cử tri cho người thắng trên toàn bang và một đại cử tri cho người thắng ở mỗi khu vực bầu cử quốc hội. Năm 2024, cả hai bang đều bị chia: Maine 3 cho 1 nghiêng về Harris, Nebraska 4 cho 1 nghiêng về Trump.</p>
      <p>Những hệ quả mà kì thi hay hỏi:</p>
      <ul>
        <li>Các chiến dịch tập trung vào một vài <b>bang dao động</b> có cạnh tranh và bỏ qua những bang đã chắc chắn.</li>
        <li>Một ứng cử viên có thể đắc cử tổng thống dù thua phiếu phổ thông toàn quốc, như năm 2000 và 2016.</li>
        <li>Các bang nhỏ được đại diện vượt mức: mỗi bang đều có sẵn hai đại cử tri ứng với các thượng nghị sĩ.</li>
        <li>Nếu không ai đạt đa số, Hạ viện chọn trong ba người dẫn đầu, mỗi đoàn đại biểu của bang có một phiếu (Tu chính án thứ 12).</li>
      </ul>
      <p>Người bảo vệ cho rằng cơ chế này bảo vệ chế độ liên bang và các bang nhỏ; người phê phán cho rằng nó vi phạm nguyên tắc “mỗi người một phiếu”.</p>`,
    cam: { target: [ST.ec, 3.2, 0], az: -8, el: 10, dist: 31 }, lit: 'stackR', look: {}, scene: 'ec',
    fig: "Số phiếu đại cử tri năm 2024",
  },
  {
    kicker: '5.9', title: "Bầu cử Quốc hội", sub: "lợi thế của người đương nhiệm",
    body: `      <p class="lede">Các thành viên Quốc hội tái tranh cử hầu như luôn thắng: đó là <b>lợi thế của người đương nhiệm</b>.</p>
      <p>Hình cho thấy tỉ lệ thành viên Hạ viện tái tranh cử đã thắng, từ năm 1980 đến 2022 (Brookings, <i>Vital Statistics on Congress</i>). Mức trung bình là ${pc(M.INC_AVG)}, và mức thấp nhất là ${pc(M.INC_MIN.v)} trong cuộc bầu cử làn sóng năm ${M.INC_MIN.y}. Năm 2022, có ${M.INC_2022.seek} người đương nhiệm tái tranh cử; ${M.INC_2022.primary} người thua ở vòng bầu cử sơ bộ, ${M.INC_2022.general} người thua ở cuộc tổng tuyển cử và ${M.INC_2022.won} người thắng.</p>
      <p>Vì sao người đương nhiệm thắng:</p>
      <ul>
        <li><b>độ nhận diện tên tuổi</b> và thành tích phục vụ;</li>
        <li><b>giải quyết yêu cầu của cử tri</b> và các dự án <b>pork-barrel</b> cho khu vực bầu cử;</li>
        <li><b>đặc quyền franking</b>, tức gửi thư chính thức miễn phí cho cử tri;</li>
        <li><b>gây quỹ</b>: các nhà tài trợ và PAC ủng hộ những người có khả năng thắng, khiến các đối thủ mạnh e ngại;</li>
        <li><b>vẽ lại ranh giới khu vực bầu cử</b> để tạo ra các ghế an toàn.</li>
      </ul>
      <p>Toàn bộ Hạ viện được bầu lại hai năm một lần; thượng nghị sĩ có nhiệm kì sáu năm, một phần ba được bầu lại mỗi hai năm, trên phạm vi toàn bang, nên các cuộc đua vào Thượng viện thường cạnh tranh hơn. Trong <b>bầu cử giữa nhiệm kì</b>, đảng của tổng thống thường mất ghế ở Hạ viện, và tỉ lệ đi bầu thấp hơn, cử tri lớn tuổi hơn.</p>`,
    cam: { target: [ST.house - 0.6, -0.2, 0], az: -6, el: 4, dist: 36 }, lit: 'incbars', look: {}, scene: 'house',
    fig: "Dân biểu đương nhiệm tái đắc cử",
  },
  {
    kicker: '5.10', title: "Các chiến dịch tranh cử hiện đại", sub: "lấy ứng cử viên làm trung tâm, dựa trên dữ liệu, tốn kém",
    body: `      <p class="lede">Các chiến dịch hiện đại do ứng cử viên và đội ngũ chuyên nghiệp của họ điều hành nhiều hơn là do các đảng, và chúng hầu như không bao giờ dừng hẳn.</p>
      <ul>
        <li><b>Các nhà tư vấn chuyên nghiệp</b> quản lí chiến lược, thăm dò ý kiến, quảng cáo và gây quỹ.</li>
        <li><b>Thăm dò và dữ liệu</b>: các chiến dịch kết hợp hồ sơ cử tri, dữ liệu tiêu dùng và các cuộc thăm dò để <b>nhắm mục tiêu vi mô</b> thông điệp và các nỗ lực vận động cử tri đi bầu tới từng cử tri.</li>
        <li><b>Mạng xã hội</b> cho phép ứng cử viên tiếp cận cử tri trực tiếp, quyên góp các khoản nhỏ qua mạng và qua mặt báo chí.</li>
        <li><b>Quảng cáo truyền hình và kĩ thuật số</b> vẫn là khoản chi lớn nhất, phần lớn tập trung ở một vài bang có cạnh tranh.</li>
        <li><b>Chiến dịch thường trực</b>: những người đang giữ chức vụ tiếp tục gây quỹ và tìm kiếm sự đưa tin giữa các kì bầu cử.</li>
      </ul>
      <p>Các chiến dịch kéo dài và tốn kém, nên ứng cử viên dành nhiều thời gian để gây quỹ. Trong hình, một chiến dịch chỉ nhận các khoản đóng góp có giới hạn từ cá nhân và PAC (màu xanh), trong khi các khoản tiền khác đi vòng qua chiến dịch và được chi tiêu độc lập (màu đỏ). Trang tiếp theo giải thích các quy định.</p>
      <p>Người phê phán cho rằng chi phí này có lợi cho người đương nhiệm và người giàu, đồng thời khiến ứng cử viên chỉ chú ý đến các nhà tài trợ; người bảo vệ cho rằng việc chi tiêu giúp cử tri được thông tin và là phát ngôn được bảo vệ.</p>`,
    cam: { target: [ST.money - 0.6, 0.6, 0], az: 6, el: 6, dist: 36 }, lit: 'campaign', look: {}, scene: 'money',
    fig: "Một chiến dịch tranh cử và nguồn tiền",
  },
  {
    kicker: '5.11', title: "Tài chính vận động tranh cử", sub: "Citizens United, PAC và super PAC",
    body: `      <p class="lede">Luật tài chính vận động tranh cử giới hạn những gì được phép <b>đóng góp</b> cho ứng cử viên; Tòa án đã bảo vệ những gì được <b>chi tiêu độc lập</b> như một hình thức phát ngôn.</p>
      <ul>
        <li><b>FECA</b> (1971, sửa đổi năm 1974) đặt ra các giới hạn đóng góp, nghĩa vụ công khai thông tin và Ủy ban Bầu cử Liên bang. <i>Buckley v. Valeo</i> (1976) giữ nguyên các giới hạn đóng góp nhưng bác bỏ các giới hạn chi tiêu: chi tiền cho phát ngôn chính trị được Tu chính án thứ nhất bảo vệ.</li>
        <li><b>Đạo luật Cải cách Vận động tranh cử lưỡng đảng</b> năm 2002 (<b>McCain–Feingold</b>) cấm <b>tiền mềm</b> (các khoản quyên góp không giới hạn) cho các đảng toàn quốc, hạn chế “truyền thông vận động bầu cử” của các công ty và công đoàn trong vòng 30 ngày trước một cuộc bầu cử sơ bộ hoặc 60 ngày trước tổng tuyển cử, và yêu cầu ứng cử viên nêu rõ họ chấp thuận các quảng cáo của mình.</li>
        <li><b><i>Citizens United v. FEC</i></b> (2010, 5–4): chính phủ không được cấm các công ty và công đoàn chi tiêu chính trị độc lập. Tòa án bác bỏ điều khoản cấm truyền thông vận động bầu cử của họ trong BCRA nhưng giữ nguyên các quy định về tuyên bố miễn trách và công khai thông tin.</li>
        <li><b><i>SpeechNow.org v. FEC</i></b> (Tòa phúc thẩm D.C., 2010): nếu chi tiêu độc lập không thể gây tham nhũng thì không thể giới hạn các khoản đóng góp cho những nhóm chỉ chi tiêu độc lập. Đó là các <b>super PAC</b>: nhận tiền không giới hạn, chi tiêu không giới hạn, không phối hợp với ứng cử viên.</li>
      </ul>
      <p>Trong giai đoạn 2025–26, một cá nhân có thể đóng góp cho một ứng cử viên ${$(M.LIM.toCand)} mỗi cuộc bầu cử và cho một PAC ${$(M.LIM.toPAC)} mỗi năm; một PAC có thể đóng góp cho một ứng cử viên ${$(M.LIM.pacToCand)} mỗi cuộc bầu cử. Các công ty và công đoàn vẫn không được đóng góp trực tiếp cho ứng cử viên. Năm 2026, <i>NRSC v. FEC</i> đã bác bỏ các giới hạn đối với khoản tiền các đảng được chi khi phối hợp với ứng cử viên của mình.</p>
      <p>Cuộc tranh luận: tự do ngôn luận đối lập với việc ngăn chặn tham nhũng và vẻ ngoài của tham nhũng, cùng với sự bình đẳng chính trị giữa người đóng góp và người không đóng góp.</p>`,
    cam: { target: [ST.money - 0.6, -0.1, 0], az: -6, el: 8, dist: 38 }, lit: 'superpac', look: {}, scene: 'money',
    fig: "Tiền bị giới hạn và tiền không giới hạn",
  },
  {
    kicker: '5.12', title: "Truyền thông", sub: "người gác cổng, người ghi điểm, người giám sát",
    body: `      <p class="lede">Truyền thông tin tức kết nối người dân với chính quyền bằng cách chọn đưa tin gì và đưa như thế nào. Sự lựa chọn đó là quyền lực.</p>
      <ul>
        <li>Với vai trò <b>người gác cổng</b>, các biên tập viên và nhà sản xuất quyết định trong vô số sự kiện, sự kiện nào trở thành tin tức, qua đó định hình chương trình nghị sự của công chúng: <b>thiết lập chương trình nghị sự</b>. Trong hình, chỉ một vài sự kiện (màu đỏ) lọt qua cổng.</li>
        <li>Với vai trò <b>người ghi điểm</b>, họ theo dõi ai đang dẫn đầu. <b>Báo chí kiểu đua ngựa</b> đưa tin về các chiến dịch như một cuộc thi của các cuộc thăm dò, chiến lược và lỡ lời, thay vì về chính sách.</li>
        <li>Với vai trò <b>người giám sát</b>, họ điều tra các quan chức và phơi bày sai phạm.</li>
      </ul>
      <p>Việc đưa tin cũng <b>đóng khung</b> một vấn đề, tức chọn góc nhìn định hình cách người ta đánh giá nó, và bản thân các cuộc thăm dò cũng trở thành tin tức. Đọc một cuộc thăm dò cho tốt nghĩa là kiểm tra mẫu, cách đặt câu hỏi, sai số biên của nó, và xem đó có phải là mẫu ngẫu nhiên gồm những cử tri có khả năng đi bầu hay không.</p>
      <p>Tự do báo chí bảo vệ vai trò này: Tòa án đã từ chối ngăn việc công bố Hồ sơ Lầu Năm Góc trong vụ <i>New York Times Co. v. United States</i> (1971).</p>`,
    cam: { target: [ST.media - 5.0, 0.2, 0], az: -6, el: 8, dist: 27 }, lit: 'gate', look: {}, scene: 'media',
    fig: "Người gác cổng",
  },
  {
    kicker: '5.13', title: "Truyền thông đang thay đổi", sub: "nhiều kênh, đối tượng khán giả tự chọn",
    body: `      <p class="lede">Với truyền hình cáp, internet và mạng xã hội, người ta tự chọn tin tức của mình, và nhiều người chọn những nguồn tin đồng tình với họ.</p>
      <ul>
        <li><b>Chương trình có khuynh hướng ý thức hệ</b>: các kênh truyền hình cáp, trang web và podcast nhắm đến khán giả tự do hoặc bảo thủ.</li>
        <li><b>Mạng xã hội</b> cho phép bất kì ai đăng tải, và các thuật toán hiển thị cho người dùng nhiều hơn những gì họ vốn đã tương tác.</li>
        <li><b>Buồng vang</b>: trong hình, mỗi cụm người dùng chủ yếu nghe từ các nguồn tin thuộc một phía. Việc chỉ tiếp xúc có chọn lọc có thể làm sâu sắc thêm <b>sự phân cực</b>.</li>
        <li><b>Độ tin cậy</b>: nhiều nguồn tin hơn nghĩa là nhiều lựa chọn hơn nhưng cũng nhiều thông tin sai lệch hơn, và niềm tin vào truyền thông đại chúng đã suy giảm.</li>
        <li><b>Thiên kiến và quyền sở hữu</b>: một lượng khán giả đa dạng về ý thức hệ đã làm dấy lên các cuộc tranh luận về thiên kiến truyền thông, các trang tin theo đảng phái và ai sở hữu các cơ quan báo chí.</li>
        <li>Các ứng cử viên và quan chức nói chuyện trực tiếp với cử tri, vượt qua những người gác cổng truyền thống.</li>
      </ul>
      <p>Kì thi yêu cầu bạn giải thích những thay đổi này ảnh hưởng thế nào đến sự kết nối: có nhiều cách hơn để tham gia và để được lắng nghe, nhưng công chúng lại chia sẻ ít sự thật hơn và tin vào ít thiết chế hơn.</p>`,
    cam: { target: [ST.media + 5.0, 0.0, 0], az: 6, el: 10, dist: 27 }, lit: 'users', look: {}, scene: 'media',
    fig: "Nhiều nguồn, hai viện",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const tally = s => M.ecTally(M.clk(s, 'ec'));
const era = s => M.ERAS[M.realAt(M.clk(s, 'realign')).e];
export const PLATES = {
  stackR: { text: `Các đại cử tri mà Donald Trump giành được năm 2024, mỗi khối là một bang (và Khu vực bầu cử số 2 của Maine), xếp từ lớn nhất. Chồng khối vượt qua mốc ${M.EV_WIN}, tức đa số của ${M.EV_TOTAL}.`, facts: s => [['now', `${tally(s).R}`], ['final', `${M.EV_R}`], ['needed', `${M.EV_WIN}`]] },
  stackD: { text: "Các đại cử tri mà Kamala Harris giành được năm 2024, mỗi khối là một bang (DC, và Khu vực bầu cử số 2 của Nebraska).", facts: s => [['now', `${tally(s).D}`], ['final', `${M.EV_D}`]] },
  rule: { text: `Đa số của ${M.EV_TOTAL} đại cử tri: ${M.EV_WIN}. Nếu không có đa số, Hạ viện chọn tổng thống, mỗi đoàn đại biểu của bang có một phiếu.`, facts: () => [["Ghế tại Hạ viện", `${M.HOUSE}`], ['senators', `${M.SENATE}`], ['DC', `${M.DC_EV}`], ['total', `${M.EV_TOTAL}`]] },
  stairs: { text: "Mỗi bước là một tu chính án hoặc đạo luật đã xóa bỏ một rào cản đối với việc bỏ phiếu. Chiều cao thể hiện thứ tự, không phải số lượng cử tri.", facts: () => M.STEPS.map(p => [`${p.k}`, `${p.yr}: ${p.who}`]) },
  newvoters: { text: "Số cử tri được bổ sung ở mỗi bước; màu đỏ là bước mới nhất. Chỉ mang tính minh họa, không theo tỉ lệ.", facts: s => { const k = Math.min(Math.floor(M.stepAt(M.clk(s, 'steps'))), M.STEPS.length - 1); return [['step', `${M.STEPS[k].k}, ${M.STEPS[k].yr}`], ['', M.STEPS[k].who]]; } },
  voter: { text: "Một cử tri. Sự gắn bó với đảng, ý thức hệ, các vấn đề, ứng cử viên và đặc điểm nhân khẩu học đều ảnh hưởng đến lựa chọn.", facts: () => [] },
  ballotbox: { text: "Mỗi lá phiếu có giá trị như nhau, dù lập luận nào đã dẫn đến nó.", facts: () => [] },
  reasons: { text: "Bốn mô hình hành vi bỏ phiếu: lựa chọn duy lí (tư lợi), hồi cứu (đánh giá thành tích), triển vọng (đánh giá lời hứa), bỏ phiếu theo một đảng (một đảng cho mọi chức vụ).", facts: s => { const a = M.modAt(M.clk(s, 'models')); return [['now', M.MODELS[a.k].k], ["câu hỏi", M.MODELS[a.k].how]]; } },
  ballot: { text: "Một lá phiếu, mỗi lần được dẫn dắt bởi một lí do.", facts: s => [['model', M.MODELS[M.modAt(M.clk(s, 'models')).k].k]] },
  turnbars: { text: "Tỉ lệ đi bầu của nhóm dân số đủ điều kiện bỏ phiếu trong mỗi cuộc tổng tuyển cử liên bang, 1980–2024 (University of Florida Election Lab). Màu xám: năm bầu cử tổng thống; màu đỏ: bầu cử giữa nhiệm kì.", facts: s => { const e = M.VEP[Math.min(Math.floor(M.turnK(M.clk(s, 'turnout'))), M.VEP.length - 1)]; return [['year', `${e.y}`], ['turnout', pc(e.v)], ['type', e.pres ? 'presidential' : 'midterm']]; } },
  averages: { text: "Trung bình của từng loại bầu cử, 1980–2024. Bầu cử giữa nhiệm kì thấp hơn khoảng mười bảy điểm phần trăm.", facts: () => [['presidential', pc(M.VEP_PRES)], ['midterm', pc(M.VEP_MID)]] },
  agebars: { text: "Công dân cho biết đã đi bầu vào tháng 11 năm 2024, theo độ tuổi (Census Bureau, Current Population Survey). Tỉ lệ đi bầu tăng theo tuổi.", facts: () => M.AGE.map(([g, v]) => [g, pc(v)]) },
  people: { text: "Công chúng: cử tri, đảng viên, thành viên nhóm, khán giả.", facts: () => [] },
  gov: { text: "Những người hoạch định chính sách: Quốc hội, tổng thống, bộ máy hành chính và tòa án.", facts: () => [] },
  elections: { text: "Bầu cử chọn ra người cầm quyền, và cho phép cử tri thưởng hoặc phạt họ.", facts: () => [] },
  parties: { text: "Các đảng tuyển chọn và đề cử ứng cử viên, soạn cương lĩnh, vận động cử tri và tổ chức chính quyền.", facts: () => [] },
  igroups: { text: "Các nhóm lợi ích thúc đẩy những lợi ích riêng bằng cách vận động hành lang, vận động tranh cử, huy động và kiện tụng.", facts: () => [] },
  media: { text: "Truyền thông chuyển thông tin theo cả hai chiều: điều chính quyền làm được truyền xuống công chúng, điều công chúng muốn được truyền lên chính quyền.", facts: () => [] },
  platforms: { text: "Hai đảng lớn của mỗi thời kì, với những người độc lập ở giữa. Cương lĩnh bên trái mang đường lối của phái Jefferson, về sau trở thành đảng Dân chủ.", facts: s => { const e = era(s); return [["hệ thống đảng phái", e.sys], ['from', `${e.yr}`], ['parties', `${e.a} · ${e.b}`]]; } },
  switchers: { text: "Cử tri, mang tính minh họa. Ở mỗi cuộc bầu cử then chốt, một số chuyển sang đảng kia (đỏ); trong thời kì cuối, một số rời bỏ cả hai đảng (xanh lam), gọi là sự suy giảm gắn bó với đảng.", facts: s => { const a = M.realAt(M.clk(s, 'realign')), sd = M.SIDES[a.e]; return [["đảng cánh tả", `${sd.filter(v => v === 0).length}`], ["đảng cánh hữu", `${sd.filter(v => v === 1).length}`], ['independent', `${sd.filter(v => v === 2).length}`]]; } },
  timeline: { text: "Các cuộc bầu cử then chốt, thường được xác định vào các năm 1800, 1828, 1860, 1896 và 1932; việc năm 1968 có mở ra hệ thống đảng thứ sáu hay không vẫn còn tranh cãi.", facts: () => M.ERAS.map(e => [`${e.yr}`, e.sys]) },
  now: { text: "Cuộc bầu cử mà hình đang lướt qua.", facts: s => [['year', `${era(s).yr}`]] },
  districts: { text: "Năm khu vực bầu cử một đại biểu trong một bang giả định, mỗi nơi do người có nhiều phiếu nhất giành chiến thắng.", facts: () => S.votes.map((d, i) => [`district ${i + 1}`, d.map((v, j) => `${S.parties[j]} ${v}`).join(' · ')]) },
  smdseats: { text: "Người thắng lấy hết, theo từng khu vực: C giành khoảng một phần năm số phiếu mà không có ghế nào.", facts: () => [['votes', S.parties.map((p, j) => `${p} ${SH[j]}`).join(' · ')], ['seats', seats(M.SMD_SEATS)]] },
  prseats: { text: "Cùng số phiếu ấy được chia theo tỉ lệ tổng phiếu của mỗi đảng (phần dư lớn nhất).", facts: () => [['seats', seats(M.PR_SEATS)]] },
  triangle: { text: "Tam giác sắt: mối quan hệ ổn định, cùng có lợi giữa một ủy ban, một cơ quan và một nhóm lợi ích trong cùng một lĩnh vực chính sách.", facts: () => M.TRI_EDGES.map(([f, t, w]) => [`${M.TRI[f]} → ${M.TRI[t]}`, w]) },
  committee: { text: "Một ủy ban của Quốc hội: soạn luật trong lĩnh vực của mình, cấp kinh phí cho cơ quan và giám sát cơ quan đó.", facts: () => [] },
  agency: { text: "Một cơ quan hành chính: thi hành luật, soạn các quy định.", facts: () => [] },
  group: { text: "Một nhóm lợi ích: hỗ trợ bầu cử và cung cấp thông tin cho ủy ban; tìm kiếm các quy định có lợi từ cơ quan.", facts: () => [] },
  network: { text: "Mạng lưới vấn đề: mạng lưới mở gồm các chuyên gia và nhà vận động quanh một chính sách, kể cả các nhóm nộp ý kiến amicus brief lên tòa án.", facts: () => M.NET.map(n => ['', n]) },
  incbars: { text: "Các dân biểu Hạ viện tái tranh cử đã thắng cử, 1980–2022 (Brookings, Vital Statistics on Congress, Table 2-7).", facts: s => { const e = M.INC[Math.min(Math.floor(M.incK(M.clk(s, 'house'))), M.INC.length - 1)]; return [['year', `${e.y}`], ['re-elected', pc(e.v)], ['average', pc(M.INC_AVG)], ['lowest', `${pc(M.INC_MIN.v)} (${M.INC_MIN.y})`]]; } },
  donors: { text: "Cá nhân có thể đóng góp cho ứng cử viên, PAC và super PAC. Doanh nghiệp và công đoàn không được đóng góp cho ứng cử viên, nhưng có thể đóng góp cho super PAC và chi tiêu độc lập.", facts: () => [["cho một ứng cử viên", `${$(M.LIM.toCand)} mỗi cuộc bầu cử`], ["cho một PAC", `${$(M.LIM.toPAC)} một năm`], ["cho một super PAC", "không giới hạn"]] },
  pac: { text: "Ủy ban hành động chính trị (PAC): gom các khoản đóng góp có giới hạn và trao cho ứng cử viên những khoản có giới hạn.", facts: () => [["nhận vào, trên mỗi người", `${$(M.LIM.toPAC)} một năm`], ["chi ra, trên mỗi ứng cử viên", `${$(M.LIM.pacToCand)} mỗi cuộc bầu cử`]] },
  superpac: { text: "Ủy ban chỉ chi tiêu độc lập (SpeechNow.org v. FEC, 2010, sau Citizens United): đóng góp không giới hạn, kể cả từ doanh nghiệp và công đoàn; phải công khai nhà tài trợ và không được phối hợp với ứng cử viên.", facts: () => [['in', 'unlimited'], ['out', "không giới hạn, độc lập"], ["cho các ứng cử viên", 'none']] },
  campaign: { text: "Ủy ban riêng của ứng cử viên: chỉ nhận các khoản đóng góp có giới hạn và tự quyết định cách chi tiêu.", facts: () => [["từ một cá nhân", `${$(M.LIM.toCand)} mỗi cuộc bầu cử`], ["từ một PAC", `${$(M.LIM.pacToCand)} mỗi cuộc bầu cử`]] },
  ads: { text: "Chi tiêu độc lập: quảng cáo ủng hộ hoặc chống lại một ứng cử viên, do super PAC chi trả.", facts: () => [] },
  wall: { text: "Quy tắc phối hợp: chi tiêu chỉ là “độc lập” nếu không được phối hợp với ứng cử viên. Chi tiêu có phối hợp được tính là đóng góp và bị giới hạn.", facts: () => [] },
  coins: { text: "Dòng tiền vận động. Xanh lam: đóng góp có giới hạn (hard money). Đỏ: tiền không giới hạn cho chi tiêu độc lập.", facts: () => [] },
  gate: { text: "Người gác cổng: biên tập viên và nhà sản xuất chọn sự kiện nào trở thành tin tức.", facts: () => [["sự kiện đi vào", `${M.MEDIA.events}`], ["tin bài đi ra", `${M.MEDIA.through}`]] },
  agenda: { text: "Chương trình nghị sự của tin tức: điều được đưa tin trở thành điều công chúng nghĩ đến (thiết lập chương trình nghị sự).", facts: () => [] },
  events: { text: "Sự kiện: nhiều hơn rất nhiều so với khả năng đưa tin của bất kì cơ quan báo chí nào.", facts: () => [] },
  sources: { text: "Nhiều nguồn tin, mỗi nguồn có khán giả riêng: truyền hình cáp, trang web, podcast, người có ảnh hưởng.", facts: () => [] },
  users: { text: "Người dùng tụ lại theo các nguồn họ theo dõi: buồng vang.", facts: () => [] },
};
