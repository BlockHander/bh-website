// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Dates, cases and numbers come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`, y = v => Math.floor(v);
const R = M.RELIG, B = M.BROWN, S = M.SEATS;
const incTable = `<table class="data"><tr><th>quyền</th><th>vụ án</th><th>năm</th></tr>${M.INC.filter(r => ['speech', 'press', "tự do thực hành tôn giáo", 'establishment', "quy tắc loại trừ chứng cứ", 'counsel', 'self-incrimination', "quyền sở hữu và mang vũ khí", "tiền phạt quá mức"].includes(r.right)).map(r => `<tr><td>${r.right} (${r.am})</td><td><i>${r.kase}</i></td><td>${r.year}</td></tr>`).join('')}</table>`;
const caseList = list => `<table class="data"><tr><th>vụ án</th><th>chính quyền đã làm gì</th><th>phán quyết</th></tr>${list.map(r => `<tr><td><i>${r.name}</i>, ${r.year}</td><td>${r.act}</td><td>${r.out}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Quyền tự do dân sự và quyền dân sự", sub: "Tuyên ngôn Nhân quyền và sự bảo vệ bình đẳng",
    body: `
      <p class="lede">Quyền tự do là một giới hạn đối với những gì chính quyền được làm với bạn. Quyền là sự bảo đảm rằng chính quyền sẽ đối xử với bạn như đối xử với mọi người khác.</p>
      <p>Trong hình, chính quyền quốc gia từng bước đẩy về phía nhân dân, mỗi lần một hành động. Mỗi hành động bị chặn lại bởi một trong mười tấm bảng: mười tu chính án đầu tiên, tức là <b>Tuyên ngôn Nhân quyền</b>, được phê chuẩn năm ${M.RATIFIED}.</p>
      <p><b>Quyền tự do dân sự</b> là những sự bảo vệ cá nhân trước chính quyền: được phát ngôn, thờ phụng, xuất bản, giữ vũ khí, và được đối xử công bằng khi bị buộc tội. <b>Quyền dân sự</b> là những sự bảo vệ chống phân biệt đối xử: sự bảo đảm, chủ yếu trong <b>Điều khoản Bảo vệ Bình đẳng</b> của Tu chính án thứ mười bốn, rằng luật pháp đối xử với mọi người như nhau bất kể chủng tộc, giới tính hay nhóm nào khác.</p>
      <p>Không quyền nào là tuyệt đối. Tối cao Pháp viện cân nhắc từng quyền tự do với trật tự và an toàn công cộng, từng vụ một, và ranh giới thay đổi theo thời gian. Chương này đề cập Tu chính án thứ nhất và thứ hai, việc Tuyên ngôn Nhân quyền dần ràng buộc các bang như thế nào, quyền của bị cáo và quyền riêng tư, rồi đến các phong trào đã giành được dân quyền, những đạo luật họ giành được, và các vụ án về bảo vệ bình đẳng và hành động khẳng định.</p>
    `,
    cam: { target: [ST.bill, -1.2, 0.3], az: -10, el: 34, dist: 42 }, lit: 'a1', look: {}, scene: 'bill',
    fig: "Mười giới hạn đối với chính quyền",
  },
  {
    kicker: '3.1', title: "Tuyên ngôn Nhân quyền", sub: "các quyền tự do được bảo đảm trước chính quyền",
    body: `
      <p class="lede">Tuyên ngôn Nhân quyền liệt kê những điều chính quyền quốc gia không được làm đối với cá nhân.</p>
      <p>Những người Chống Liên bang không chấp nhận một bản Hiến pháp nếu thiếu tuyên ngôn này, và những người Liên bang đã hứa sẽ bổ sung. Quốc hội khóa đầu tiên đề xuất các tu chính án; các bang phê chuẩn mười tu chính án trong số đó vào năm ${M.RATIFIED}. Nhấp vào một tấm bia để đọc xem nó bảo vệ điều gì.</p>
      <ul>
        <li><b>I–IV</b>: quyền tự do ngôn luận và tôn giáo, quyền mang vũ khí, quyền về nhà ở và quyền về thân thể (không bị khám xét và bắt giữ vô cớ).</li>
        <li><b>V–VIII</b>: quyền của bị cáo: thủ tục tố tụng hợp pháp, không bị xét xử hai lần cho cùng một tội, không bị buộc tự buộc tội, được xét xử nhanh chóng và công khai trước bồi thẩm đoàn với luật sư, không bị trừng phạt tàn nhẫn và bất thường.</li>
        <li><b>IX</b>: việc liệt kê một số quyền không phủ nhận những quyền khác mà nhân dân giữ. <b>X</b>: những quyền lực không giao cho liên bang được bảo lưu cho các bang hoặc nhân dân.</li>
      </ul>
      <p>Theo nguyên văn, Tuyên ngôn Nhân quyền chỉ ràng buộc chính quyền quốc gia: “<i>Quốc hội</i> sẽ không ban hành đạo luật nào …”. Tòa án Tối cao đã phán quyết như vậy trong vụ <i>Barron v. Baltimore</i> (1833). Chỉ sau Tu chính án thứ Mười bốn (1868), Tòa án mới bắt đầu buộc các bang tuân thủ từng quyền một (3.7).</p>
      <p>Tòa án bảo vệ các quyền tự do này bằng <b>quyền xem xét tư pháp</b>: đạo luật xâm phạm một quyền sẽ bị bác bỏ. Đề thi yêu cầu bạn nêu tu chính án mà một tình huống liên quan đến, và giải thích một vụ án áp dụng nó như thế nào.</p>
      `,
    cam: { target: [ST.bill, -1.0, 0.5], az: 12, el: 30, dist: 38 }, lit: 'people', look: {}, scene: 'bill',
    fig: "Mười tu chính án đầu tiên",
  },
  {
    kicker: '3.2', title: "Tự do tôn giáo", sub: "cấm thiết lập quốc giáo và tự do thực hành tôn giáo",
    body: `
      <p class="lede">“Quốc hội sẽ không ban hành đạo luật nào về việc thiết lập một tôn giáo, hoặc cấm tự do thực hành tôn giáo.”</p>
      <p>Hai điều khoản kéo về hai hướng ngược nhau. <b>Điều khoản Thiết lập</b> ngăn chính quyền bảo trợ hoặc ưu ái tôn giáo (“bức tường ngăn cách” của Jefferson). <b>Điều khoản Thực hành Tự do</b> ngăn chính quyền trừng phạt việc thực hành tôn giáo. Chính quyền phải đi giữa hai điều khoản đó: hình đưa từng vụ án đến vị trí mà Tòa án đã đặt nó.</p>
      ${caseList(R)}
      <p><b><i>Engel v. Vitale</i></b> (bắt buộc): ngay cả một lời cầu nguyện tự nguyện, không thuộc giáo phái nào, do nhà nước soạn và đọc trong trường công cũng vi phạm Điều khoản Thiết lập. <b><i>Wisconsin v. Yoder</i></b> (bắt buộc): bang Wisconsin không thể buộc cha mẹ người Amish cho con học tiếp sau lớp tám; lối sống của người Amish có trọng lượng hơn lợi ích của bang về thêm một hoặc hai năm học.</p>
      <p>Tòa án từ lâu đã kiểm tra việc thiết lập tôn giáo bằng ba tiêu chí của <i>Lemon</i> (mục đích thế tục, tác động chính không thúc đẩy cũng không cản trở tôn giáo, không vướng mắc quá mức). Trong vụ <i>Kennedy v. Bremerton School District</i> (2022), Tòa án nói rằng mình đã “từ lâu từ bỏ <i>Lemon</i>”: điều khoản này nay được hiểu theo “các thực tiễn và cách hiểu lịch sử”. Sách luyện thi có thể vẫn dạy <i>Lemon</i>; hãy biết nó, và biết rằng nó không còn là tiêu chuẩn nữa.</p>
      `,
    cam: { target: [ST.relig, -0.9, 0], az: -6, el: 30, dist: 38 }, lit: 'estab', look: {}, scene: 'relig',
    fig: "Giữa hai bức tường",
  },
  {
    kicker: '3.3', title: "Tự do ngôn luận", sub: "ngôn luận mang tính biểu tượng và ngôn luận ở trường học",
    body: `
      <p class="lede">Tu chính án thứ Nhất bảo vệ sự biểu đạt, không chỉ lời nói: mặc, đốt hoặc trưng bày một thứ gì đó để nêu quan điểm là <b>phát biểu mang tính biểu tượng</b>.</p>
      <p>Tháng 12 năm 1965, ba học sinh ở Des Moines, Iowa đeo băng tay đen đến trường để phản đối Chiến tranh Việt Nam và bị đình chỉ học. Trong vụ <b><i>Tinker v. Des Moines Independent Community School District</i></b> (${M.TINKER.year}, ${M.TINKER.vote}, bắt buộc), Tòa án phán rằng việc đình chỉ là vi hiến: “Khó có thể lập luận rằng học sinh hay giáo viên từ bỏ các quyền hiến định về tự do ngôn luận hay biểu đạt ngay tại cổng trường.”</p>
      <p>Các học sinh trong hình mang băng tay qua cổng mà không thay đổi gì. Nhà trường chỉ được hạn chế phát biểu của học sinh nếu nó gây ra <b>sự gián đoạn đáng kể</b> cho trường học hoặc xâm phạm quyền của người khác; một chiếc băng tay im lặng không làm cả hai điều đó.</p>
      <p>Các vụ án sau này đặt ra giới hạn. Nhà trường có thể phạt lời lẽ tục tĩu tại một buổi họp toàn trường (<i>Bethel v. Fraser</i>, 1986), kiểm soát tờ báo do nhà trường bảo trợ (<i>Hazelwood v. Kuhlmeier</i>, 1988), và phạt phát biểu tại một sự kiện của trường cổ vũ việc dùng ma túy bất hợp pháp (<i>Morse v. Frederick</i>, 2007). Ngoài khuôn viên trường, quyền lực của nhà trường yếu hơn (<i>Mahanoy Area School District v. B.L.</i>, 2021).</p>
      <p>Bên ngoài trường học, đốt quốc kì để phản đối được bảo vệ (<i>Texas v. Johnson</i>, 1989, 5–4), cũng như việc biểu tình đầy thù hận về một vấn đề công cộng (<i>Snyder v. Phelps</i>, 2011).</p>
      `,
    cam: { target: [ST.gate, -0.4, 0], az: -22, el: 16, dist: 36 }, lit: 'students', look: {}, scene: 'gate',
    fig: "Qua cổng trường",
  },
  {
    kicker: '3.3', title: "Khi nào ngôn luận có thể bị xử phạt", sub: "từ mối nguy hiển nhiên và trước mắt đến hành động bất hợp pháp sắp xảy ra",
    body: `
      <p class="lede">Phát biểu không được bảo vệ tuyệt đối. Câu hỏi là ranh giới nằm ở đâu, và Tòa án đã dịch chuyển nó.</p>
      <p>Năm 1917, Charles Schenck gửi qua bưu điện các tờ rơi kêu gọi nam giới chống lại lệnh nhập ngũ và bị kết tội theo Đạo luật Gián điệp năm 1917. Trong vụ <b><i>Schenck v. United States</i></b> (1919, bắt buộc), Tòa án nhất trí giữ nguyên bản án: “Câu hỏi trong mọi vụ án là liệu những lời được dùng có được dùng trong hoàn cảnh và có tính chất tạo ra một <b>mối nguy hiển nhiên và trước mắt</b> dẫn đến những tác hại thực sự mà Quốc hội có quyền ngăn chặn hay không.” Và: “Sự bảo vệ nghiêm ngặt nhất đối với tự do ngôn luận cũng không bảo vệ một người la lên sai sự thật rằng có cháy trong rạp hát và gây ra hoảng loạn.”</p>
      <p>Tiêu chuẩn đó cho phép chính quyền trừng phạt một vùng phát biểu rộng, màu đỏ trong hình. Năm mươi năm sau, <b><i>Brandenburg v. Ohio</i></b> (1969) thu hẹp nó: việc cổ vũ bạo lực hoặc vi phạm pháp luật được bảo vệ “trừ khi sự cổ vũ đó nhằm kích động hoặc tạo ra <b>hành động bất hợp pháp sắp xảy ra</b> và có khả năng kích động hoặc tạo ra hành động như vậy.” Brandenburg là tiêu chuẩn hiện hành; tiêu chuẩn của <i>Schenck</i> là phần lịch sử mà đề thi yêu cầu bạn giải thích.</p>
      <p>Một số phát biểu khác chưa bao giờ được bảo vệ, hoặc được bảo vệ ít hơn: đe dọa thực sự, nội dung khiêu dâm, phỉ báng, bằng văn bản (libel) hoặc bằng lời nói (slander) (đối với quan chức nhà nước, chỉ những tuyên bố sai được đưa ra với “ác ý thực sự”, <i>New York Times v. Sullivan</i>, 1964), và lời lẽ gây hấn. Chính quyền cũng có thể đặt ra các quy định trung lập về nội dung về <b>thời gian, địa điểm và cách thức</b>, chẳng hạn giấy phép cho một cuộc tuần hành.</p>
      `,
    cam: { target: [ST.tests, -1.3, 0], az: -8, el: 38, dist: 31 }, lit: 'zone', look: {}, scene: 'tests',
    fig: "Vùng được bảo vệ thu hẹp lại",
  },
  {
    kicker: '3.4', title: "Tự do báo chí", sub: "không kiểm duyệt trước",
    body: `
      <p class="lede">Chính quyền có thể trừng phạt một số điều sau khi chúng được công bố. Ngăn chặn việc xuất bản từ trước, tức <b>kiểm duyệt trước</b>, hầu như không bao giờ được phép.</p>
      <p>Vào ${M.PRESS.dates[0]}, tờ <i>New York Times</i> bắt đầu đăng <b>Hồ sơ Lầu Năm Góc</b>, một bản lịch sử mật của Bộ Quốc phòng về Chiến tranh Việt Nam. Vào ${M.PRESS.dates[1]}, chính quyền Nixon xin được lệnh của tòa án liên bang chặn loạt bài này, với lập luận rằng nó gây nguy hại cho an ninh quốc gia. Tờ <i>Washington Post</i> cũng bị đưa ra tòa.</p>
      <p>Trong vụ <b><i>New York Times Co. v. United States</i></b> (${M.PRESS.dates[2]}, ${M.PRESS.vote}, bắt buộc), Tòa án phán quyết có lợi cho các tờ báo trong một ý kiến ngắn không kí tên: “Mọi hệ thống kiểm duyệt trước đối với sự biểu đạt khi đến Tòa án này đều mang theo một giả định mạnh mẽ rằng nó vi hiến,” và chính phủ đã không đáp ứng được gánh nặng chứng minh lớn của mình. Trong hình, lệnh màu đỏ hạ xuống giữa báo chí và độc giả, rồi được dỡ bỏ.</p>
      <p>Vụ án này dựa trên <i>Near v. Minnesota</i> (1931), vụ đầu tiên phán rằng việc kiểm duyệt trước báo chí do một bang thực hiện là vi hiến. Báo chí tự do thông tin cho cử tri và kiểm soát chính quyền (một <b>người giám sát</b>), nên Tòa án đặt ngưỡng ngăn chặn nó rất cao; phỉ báng và các tác hại khác có thể được xử lí sau đó.</p>
      `,
    cam: { target: [ST.press, -0.8, 0], az: -12, el: 18, dist: 42 }, lit: 'restraint', look: {}, scene: 'press',
    fig: "Một lệnh cấm trước bị gỡ bỏ",
  },
  {
    kicker: '3.5', title: "Quyền mang vũ khí", sub: "Heller, McDonald, Bruen, Rahimi",
    body: `
      <p class="lede">“Một lực lượng dân quân được tổ chức tốt là cần thiết cho an ninh của một bang tự do, quyền của nhân dân được giữ và mang vũ khí sẽ không bị xâm phạm.”</p>
      <p>Trong phần lớn lịch sử Hoa Kỳ, Tòa án nói rất ít về Tu chính án thứ Hai. Nay bốn vụ án xác định nó; hình làm sáng từng ô vuông của lưới khi vụ án tương ứng xuất hiện.</p>
      <ul>
        <li><i>District of Columbia v. Heller</i> (2008, 5–4): một quyền <b>cá nhân</b> được giữ súng ngắn tại nhà để tự vệ, không chỉ để phục vụ trong dân quân. D.C. thuộc liên bang, nên phán quyết này ràng buộc chính quyền quốc gia.</li>
        <li><b><i>McDonald v. Chicago</i></b> (2010, 5–4, bắt buộc): quyền này được áp dụng cho các bang thông qua Tu chính án thứ Mười bốn và ràng buộc các bang và thành phố. Lệnh cấm súng ngắn của Chicago bị bãi bỏ.</li>
        <li><i>New York State Rifle &amp; Pistol Association v. Bruen</i> (2022, 6–3): quyền này mở rộng đến việc mang súng ngắn ở nơi công cộng; New York không thể đòi hỏi “lí do chính đáng” để cấp giấy phép. Một đạo luật về súng phải phù hợp với truyền thống lịch sử của quốc gia về quản lí vũ khí.</li>
        <li><i>United States v. Rahimi</i> (2024, 8–1): giữ nguyên đạo luật liên bang tước vũ khí của người chịu lệnh cấm tiếp cận vì bạo lực gia đình. Quyền này không vô hạn; những giới hạn có tiền lệ lịch sử vẫn được giữ (màu xanh trong hình).</li>
      </ul>
      <p>Cuộc tranh luận là chủ đề của chương thu nhỏ lại: tự do cá nhân đối lập với an toàn công cộng, và Tòa án quyết định lịch sử vạch ranh giới ở đâu.</p>
      `,
    cam: { target: [ST.guns, -1.4, 0], az: -8, el: 36, dist: 32 }, lit: 'gunright', look: {}, scene: 'guns',
    fig: "Quyền này áp dụng đến đâu",
  },
  {
    kicker: '3.6', title: "Tự do và trật tự", sub: "cân bằng giữa tự do và an toàn công cộng",
    body: `
      <p class="lede">Mọi vụ án về một quyền tự do dân sự đều cân nhắc giữa tự do của cá nhân và lợi ích của chính quyền trong việc giữ trật tự và an toàn.</p>
      <p>Hình lần lượt đặt từng vụ án lên cán cân, về phía bên thắng kiện:</p>
      <table class="data"><tr><th>vụ án</th><th>điều bị đe dọa</th><th>bên thắng</th></tr>${M.BAL.map(k => `<tr><td><i>${k.name}</i>, ${k.year}</td><td>${k.t}</td><td>${k.w}</td></tr>`).join('')}</table>
      <p>Chính quyền cần có lý do nặng đến đâu còn tùy vào quyền đang xét. Một đạo luật hạn chế lời nói dựa trên nội dung, hoặc một quyền cơ bản, phải chịu <b>kiểm tra nghiêm ngặt</b> (strict scrutiny): luật phải phục vụ một lợi ích thiết yếu bằng biện pháp hẹp nhất. Các quy định trung lập về nội dung, chỉ nói về thời gian, địa điểm và cách thức, chịu mức kiểm tra nhẹ hơn. Với Tu chính án thứ Hai, vụ <i>Bruen</i> đã thay kiểu cân nhắc đó bằng một phép thử về lịch sử và truyền thống.</p>
      <p>Hai cuộc tranh luận mà đề thi nêu tên: <b>Tu chính án thứ Tám</b> và án tử hình (bị bác bỏ theo cách áp dụng lúc đó trong vụ <i>Furman v. Georgia</i>, 1972; được cho phép lại theo các đạo luật mới trong vụ <i>Gregg v. Georgia</i>, 1976), và việc quản lý súng đạn cũng như việc chính quyền thu thập <b>siêu dữ liệu số</b> (Tu chính án thứ Hai và thứ Tư) là bảo vệ an toàn công cộng hay xâm phạm quyền cá nhân.</p>
      <p>Thời chiến và tình trạng khẩn cấp đã nghiêng cán cân về phía trật tự (<i>Schenck</i>; việc giam giữ người Mỹ gốc Nhật được giữ nguyên trong vụ <i>Korematsu v. United States</i>, 1944). Trong thời bình hơn, Tòa án thường quay lại nghiêng về tự do. Đề thi yêu cầu bạn giải thích, với một tình huống, phán quyết đã ưu tiên lợi ích nào và vì sao.</p>`,
    cam: { target: [ST.balance, 0.4, 0], az: -4, el: 8, dist: 34 }, lit: 'balcase', look: {}, scene: 'balance',
    fig: "Cán cân nghiêng đi",
  },
  {
    kicker: '3.7', title: "Hợp nhất có chọn lọc", sub: "Tuyên ngôn Nhân quyền, áp dụng cho các bang",
    body: `
      <p class="lede">Tu chính án thứ Mười bốn (1868) quy định không bang nào được “tước đoạt tính mạng, quyền tự do hay tài sản của bất kì người nào mà không qua thủ tục pháp lí thích đáng.” Thông qua điều khoản đó, Tòa án đã áp dụng phần lớn Tuyên ngôn Nhân quyền cho các bang, từng quyền một.</p>
      <p>Quá trình đó gọi là <b>hợp nhất có chọn lọc</b> (selective incorporation): chọn lọc vì Tòa án xét từng quyền một khi có vụ án nêu ra, và hỏi liệu quyền đó có phải là nền tảng của hệ thống công lí Hoa Kỳ hay không. Hình chạy qua một năm trên bàn cờ; mỗi quyền sáng lên khi vụ án của nó xuất hiện.</p>
      ${incTable}
      <p>Vụ <i>Gitlow v. New York</i> (1925) mở đầu với quyền tự do ngôn luận. Hầu hết các quyền về tố tụng hình sự theo sau vào thập niên 1960 dưới Tòa án Warren. <b><i>McDonald v. Chicago</i></b> (2010) bổ sung quyền mang vũ khí; <i>Timbs v. Indiana</i> (2019, 9–0) bổ sung lệnh cấm phạt tiền quá mức; <i>Ramos v. Louisiana</i> (2020) bổ sung yêu cầu bồi thẩm đoàn nhất trí đối với các tội nghiêm trọng.</p>
      <p>Một số quyền chưa bao giờ được hợp nhất: Tu chính án thứ Ba (chưa có vụ án nào phát sinh), việc truy tố qua đại bồi thẩm đoàn của Tu chính án thứ Năm (<i>Hurtado v. California</i>, 1884) và bồi thẩm đoàn dân sự của Tu chính án thứ Bảy. Các bang có thể truy tố mà không cần đại bồi thẩm đoàn và xét xử các vụ kiện dân sự mà không cần bồi thẩm đoàn.</p>
      <p>Hợp nhất là một sự dịch chuyển trong chế độ liên bang: nó cho phép các tòa án liên bang bác bỏ những luật của bang xâm phạm một quyền tự do.</p>`,
    cam: { target: [ST.incorp + 0.4, -0.2, 0], az: 0, el: 2, dist: 44 }, lit: 'incorporated', look: {}, scene: 'incorp',
    fig: "Từng quyền một, áp dụng đối với các bang",
  },
  {
    kicker: '3.8', title: "Quyền của bị can", sub: "thủ tục tố tụng đúng luật từ khám xét đến tuyên án",
    body: `
      <p class="lede">Thủ tục pháp lí thích đáng (due process) nghĩa là chính quyền phải tuân theo các thủ tục công bằng trước khi lấy đi tính mạng, quyền tự do hay tài sản của bất kì ai. Với người bị buộc tội, bốn tu chính án quy định rõ các thủ tục đó.</p>
      <ul>
        <li><b>Thứ Tư</b>: không được khám xét và bắt giữ vô lí. Theo <b>quy tắc loại trừ</b> (exclusionary rule), chứng cứ thu thập bất hợp pháp không được dùng tại phiên tòa; <i>Mapp v. Ohio</i> (1961) áp dụng quy tắc này cho các bang. Trong hình, chứng cứ rơi mất.</li>
        <li><b>Thứ Năm</b>: không ai “bị buộc phải làm nhân chứng chống lại chính mình trong bất kì vụ án hình sự nào.” <i>Miranda v. Arizona</i> (1966, 5–4): trước khi thẩm vấn người đang bị giam giữ, cảnh sát phải báo cho nghi phạm biết quyền im lặng và quyền có luật sư (tấm thẻ màu xanh).</li>
        <li><b>Thứ Sáu</b>: “sự trợ giúp của luật sư.” <b><i>Gideon v. Wainwright</i></b> (1963, 9–0, bắt buộc): Clarence Gideon, quá nghèo để thuê luật sư, bị xét xử ở Florida về một trọng tội mà không có luật sư. Tòa án phán quyết các bang phải cung cấp luật sư cho bị cáo trọng tội không đủ khả năng thuê, qua đó đảo ngược vụ <i>Betts v. Brady</i> (1942). Một luật sư đến bên bị cáo tại phiên tòa.</li>
        <li><b>Thứ Tám</b>: không đòi tiền bảo lãnh hay tiền phạt quá mức, và không có hình phạt tàn ác và bất thường.</li>
      </ul>
      <p>Các ngoại lệ cũng quan trọng trong bài thi: Tòa án đã cho phép ngoại lệ “thiện chí” đối với quy tắc loại trừ (<i>United States v. Leon</i>, 1984) và ngoại lệ an toàn công cộng đối với <i>Miranda</i> (<i>New York v. Quarles</i>, 1984). Mỗi ngoại lệ đều cân nhắc giữa quyền của bị cáo và an toàn công cộng.</p>
      <p>Tu chính án thứ Tư nay đã mở rộng sang đời sống số: cảnh sát nói chung cần có lệnh để khám điện thoại di động bị thu giữ khi bắt người (<i>Riley v. California</i>, 2014), và sau khi Đạo luật Patriot (2001) cho phép Cơ quan An ninh Quốc gia thu thập hàng loạt siêu dữ liệu điện thoại, Đạo luật USA Freedom (2015) đã chấm dứt việc thu thập hàng loạt đó.</p>`,
    cam: { target: [ST.accused, -0.6, 0], az: -10, el: 18, dist: 36 }, lit: 'accused', look: {}, scene: 'accused',
    fig: "Khám xét, thẩm vấn, xét xử, tuyên án",
  },
  {
    kicker: '3.9', title: "Quyền riêng tư", sub: "Griswold, Roe, Casey và Dobbs",
    body: `
      <p class="lede">Từ “quyền riêng tư” không có trong Hiến pháp. Việc quyền riêng tư có nằm trong Điều khoản Thủ tục pháp lí thích đáng hay không là một trong những câu hỏi gây tranh cãi nhất của Tòa án.</p>
      <p>Trong vụ <i>Griswold v. Connecticut</i> (1965), Tòa án bác bỏ lệnh cấm dùng biện pháp tránh thai đối với các cặp vợ chồng, khi nhận thấy quyền riêng tư nằm trong các “vùng bóng” (penumbra) của nhiều tu chính án (I, III, IV, V, IX).</p>
      <p>Những quyền như vậy là quyền <b>không được liệt kê</b>. Một số thẩm phán cho rằng chúng được ngầm hiểu từ các tu chính án vốn đã giả định chúng; số khác viện dẫn <b>Tu chính án thứ Chín</b>, quy định rằng việc liệt kê một số quyền không có nghĩa là phủ nhận các quyền khác mà nhân dân giữ. Dùng Điều khoản Thủ tục pháp lí thích đáng để bảo vệ những quyền đó trước các đạo luật tùy tiện gọi là <b>thủ tục pháp lí thích đáng về thực chất</b> (substantive due process).</p>
      <p><b><i>Roe v. Wade</i></b> (1973, 7–2) phán quyết rằng quyền riêng tư, một phần của “quyền tự do” được Điều khoản Thủ tục pháp lí thích đáng của Tu chính án thứ Mười bốn bảo vệ, bao gồm quyết định phá thai của phụ nữ, và đặt ra khung ba giai đoạn thai kì để xác định khi nào các bang được điều chỉnh. <i>Planned Parenthood v. Casey</i> (1992) giữ lại cốt lõi của Roe nhưng thay các giai đoạn thai kì bằng tiêu chuẩn <b>gánh nặng quá mức</b> (undue burden).</p>
      <p><b>Luật hiện hành</b>: <i>Dobbs v. Jackson Women’s Health Organization</i> (24 tháng 6, 2022) đã bác bỏ cả <i>Roe</i> và <i>Casey</i>, với tỉ lệ 5–4 về vấn đề đó (6–3 để giữ nguyên luật của Mississippi). Hiến pháp không trao quyền phá thai; vấn đề được trả về cho nhân dân và các đại diện do họ bầu. Trong hình, lớp bảo vệ màu đỏ kết thúc vào năm 2022 và năm mươi bang bắt đầu xử lí vấn đề này.</p>
      <p>Từ mùa thu 2026, <i>Roe</i> không còn nằm trong danh sách các vụ án bắt buộc, nhưng khóa học vẫn nêu tên <i>Griswold</i>, <i>Roe</i> và <i>Dobbs</i>: hãy biết mỗi vụ đã phán quyết gì, lập luận (thủ tục pháp lí thích đáng về thực chất và quyền riêng tư), và việc <i>Dobbs</i> đã bác bỏ <i>Roe</i>.</p>`,
    cam: { target: [ST.privacy, -1.0, 0], az: 0, el: 4, dist: 35 }, lit: 'ribbon', look: {}, scene: 'privacy',
    fig: "Một quyền được công nhận rồi bị bác bỏ",
  },
  {
    kicker: '3.10', title: "Bảo vệ bình đẳng", sub: "Brown v. Board of Education",
    body: `
      <p class="lede">Tu chính án thứ Mười bốn cấm bất kì bang nào “từ chối với bất kì ai trong phạm vi quyền hạn của mình sự bảo vệ bình đẳng của pháp luật.” Trong nhiều thập kỉ, Tòa án hiểu lời hứa đó theo nghĩa hẹp.</p>
      <p>Trong vụ <i>Plessy v. Ferguson</i> (${B.plessy}, 7–1), Tòa án giữ nguyên một đạo luật của Louisiana tách riêng các toa tàu: các cơ sở riêng biệt là hợp hiến nếu chúng bình đẳng. “Tách biệt nhưng bình đẳng” trở thành nền tảng pháp lí của sự phân biệt chủng tộc, màu đỏ trong hình.</p>
      <p>NAACP đã kiện thách thức điều này tại tòa suốt nhiều thập kỉ, do Thurgood Marshall dẫn dắt. Trong <b><i>Brown v. Board of Education</i></b> (${B.year}, ${B.vote}, bắt buộc), Chánh án Warren viết thay mặt một Tòa án nhất trí: “Các cơ sở giáo dục tách biệt vốn dĩ là không bình đẳng.” Các trường công lập phân biệt chủng tộc vi phạm Điều khoản Bảo vệ bình đẳng; <i>Plessy</i> bị bác bỏ đối với giáo dục công lập.</p>
      <p>Bức tường sụp đổ, nhưng những chiếc bàn học dịch chuyển chậm chạp. Một năm sau (<i>Brown II</i>, ${B.ii}), Tòa án ra lệnh xóa bỏ phân biệt “với tốc độ thận trọng cần thiết”, và nhiều bang miền Nam đã chống đối suốt nhiều năm. Việc thực thi cần đến Tổng thống (quân đội tại Little Rock năm 1957), Quốc hội (Đạo luật Dân quyền 1964 cắt quỹ liên bang đối với các trường phân biệt chủng tộc) và thêm nhiều vụ kiện.</p>
      <p>Sự bảo vệ bình đẳng nay vượt ra ngoài vấn đề chủng tộc: phân loại theo chủng tộc chịu kiểm tra nghiêm ngặt, theo giới tính chịu kiểm tra trung gian, còn hầu hết các phân loại khác chỉ cần có cơ sở hợp lí.</p>`,
    cam: { target: [ST.brown, -1.0, 0], az: -10, el: 34, dist: 35 }, lit: 'wall', look: {}, scene: 'brown',
    fig: "Tách biệt, rồi chung một lớp học",
  },
  {
    kicker: '3.10', title: "Thư từ nhà tù Birmingham", sub: "lập luận của một phong trào về hành động trực tiếp",
    body: `
      <p class="lede">Các phong trào xã hội sử dụng các quyền tự do của Tu chính án thứ Nhất (ngôn luận, hội họp, kiến nghị) để đòi bình đẳng trước pháp luật.</p>
      <p>Tháng 4 năm 1963, Martin Luther King Jr. bị bắt giam vì dẫn đầu các cuộc tuần hành ở Birmingham, Alabama trái với lệnh của tòa án. Các giáo sĩ da trắng đã công bố một bức thư gọi các cuộc biểu tình là “thiếu khôn ngoan và không đúng lúc”. King đáp lại bằng <b>Letter from a Birmingham Jail</b> (Thư từ nhà tù Birmingham), đề ngày 16 tháng 4 năm 1963 (văn kiện bắt buộc):</p>
      <ul>
        <li>“Bất công ở bất cứ đâu cũng là mối đe dọa đối với công lý ở mọi nơi.”</li>
        <li>“Hành động trực tiếp phi bạo lực nhằm tạo ra một cuộc khủng hoảng và nuôi dưỡng một sự căng thẳng đến mức một cộng đồng vẫn luôn từ chối thương lượng buộc phải đối mặt với vấn đề.”</li>
        <li>“Qua trải nghiệm đau đớn, chúng ta biết rằng kẻ áp bức không bao giờ tự nguyện trao tự do; người bị áp bức phải đòi lấy nó.”</li>
        <li>“Con người không chỉ có trách nhiệm pháp lý mà còn có trách nhiệm đạo đức phải tuân theo những đạo luật công bằng. Ngược lại, con người cũng có trách nhiệm đạo đức phải không tuân theo những đạo luật bất công.”</li>
      </ul>
      <p>Lập luận: các luật phân biệt chủng tộc là bất công, chờ đợi đã thất bại, nên <b>bất tuân dân sự</b> một cách ôn hòa, công khai chấp nhận hình phạt, là chính đáng. Trong bài thi, hãy liên hệ bức thư với lời hứa của Tu chính án thứ Mười bốn, với việc Tu chính án thứ Nhất bảo vệ biểu tình, và với các đạo luật ra đời sau đó (3.11).</p>
      <p>Hình minh họa đi theo chuỗi này: yêu sách của phong trào (màu đỏ) đến Quốc hội, trở thành luật (màu xanh) và được thử thách tại Tòa án. Các phong trào khác cũng đi theo con đường đó: phong trào phụ nữ (National Organization for Women, thành lập năm 1966), các phong trào phản đối và ủng hộ quyền phá thai, phong trào vì quyền của người khuyết tật, phong trào vì quyền của người LGBTQ.</p>`,
    cam: { target: [ST.chain - 2.5, -0.4, 0], az: -14, el: 14, dist: 33 }, lit: 'movement', look: {}, scene: 'chain',
    fig: "Phong trào, luật pháp, tòa án",
  },
  {
    kicker: '3.11', title: "Chính quyền đáp lại", sub: "các đạo luật dân quyền và tòa án",
    body: `
      <p class="lede">Cả ba nhánh quyền lực đều đáp lại phong trào dân quyền: Quốc hội bằng các đạo luật, Tổng thống bằng việc thực thi, các tòa án bằng việc giữ nguyên hiệu lực của luật.</p>
      <ul>
        <li><b>Civil Rights Act of 1964</b> (ký ngày 2 tháng 7 năm 1964): cấm phân biệt đối xử tại các cơ sở phục vụ công cộng (Title II), trong các chương trình nhận tiền liên bang, và trong việc làm theo chủng tộc, màu da, tôn giáo, giới tính hoặc nguồn gốc quốc gia (Title VII). Quốc hội sử dụng <b>quyền điều tiết thương mại</b>; Tòa án giữ nguyên Title II trong vụ <i>Heart of Atlanta Motel v. United States</i> (1964).</li>
        <li><b>Voting Rights Act of 1965</b> (6 tháng 8 năm 1965), sau các cuộc tuần hành ở Selma: đình chỉ các bài kiểm tra biết đọc biết viết ở các bang thuộc phạm vi áp dụng (lệnh cấm trên toàn quốc ra đời năm 1970, được quy định vĩnh viễn năm 1975) và cử các thanh tra viên liên bang đến đăng ký cử tri. Section 5 yêu cầu các bang có tiền sử phân biệt đối xử phải xin <b>phê chuẩn trước</b> của liên bang trước khi thay đổi quy định bầu cử; Section 4(b) đặt ra công thức xác định những bang nào. Được giữ nguyên trong vụ <i>South Carolina v. Katzenbach</i> (1966).</li>
        <li><b>Tu chính án thứ Hai mươi tư</b> (1964): không thu thuế bầu cử trong các cuộc bầu cử liên bang.</li>
        <li><b>Title IX</b> của Education Amendments of 1972: “Không ai tại Hoa Kỳ, vì lý do giới tính, bị loại khỏi việc tham gia, bị từ chối các quyền lợi, hoặc bị phân biệt đối xử trong bất kỳ chương trình hay hoạt động giáo dục nào nhận hỗ trợ tài chính của liên bang.”</li>
      </ul>
      <p><b>Luật hiện hành</b>: trong vụ <i>Shelby County v. Holder</i> (2013, 5–4), Tòa án bãi bỏ công thức áp dụng của Section 4(b) vì đã lỗi thời. Section 5 vẫn còn hiệu lực nhưng không áp dụng cho bang nào cho đến khi Quốc hội viết công thức mới, nên việc phê chuẩn trước đã chấm dứt.</p>
      <p>Các tổng thống cũng hành động: Eisenhower điều quân đến để xóa bỏ phân biệt tại trường Little Rock Central High (1957), và các sắc lệnh hành pháp đã cấm các nhà thầu liên bang phân biệt đối xử.</p>`,
    cam: { target: [ST.chain + 2, -0.4, 0], az: 10, el: 14, dist: 36 }, lit: 'congress', look: {}, scene: 'chain',
    fig: "Yêu sách trở thành luật",
  },
  {
    kicker: '3.12', title: "Quyền của đa số và thiểu số", sub: "Tuyên ngôn Giải phóng nô lệ và những gì diễn ra sau đó",
    body: `
      <p class="lede">Đa số cầm quyền, nhưng Hiến pháp và các tòa án bảo vệ thiểu số trước đa số. Phép thử dài nhất của nguyên tắc ấy là vấn đề chủng tộc.</p>
      <p>Ngày 1 tháng 1 năm 1863, trong Nội chiến, Tổng thống Lincoln ban hành <b>Emancipation Proclamation</b> (Tuyên ngôn Giải phóng nô lệ) (văn kiện bắt buộc). Dùng quyền thời chiến của tổng tư lệnh, ông tuyên bố rằng tất cả những người bị giữ làm nô lệ tại các bang đang nổi dậy “từ nay và mãi mãi được tự do”. Tuyên ngôn chỉ áp dụng cho những vùng vẫn đang nổi dậy, không áp dụng cho các bang nô lệ trung thành với Liên bang hay Tennessee do quân Liên bang kiểm soát, và chỉ có thể được thi hành khi quân đội Liên bang tiến lên.</p>
      <p>Để tự do trở thành vĩnh viễn ở mọi nơi, cần có <b>Tu chính án thứ Mười ba</b> (1865): “Chế độ nô lệ và lao dịch cưỡng bức, trừ khi là hình phạt đối với tội phạm đã bị kết án theo đúng thủ tục, sẽ không tồn tại trong phạm vi Hoa Kỳ.” Tu chính án thứ Mười bốn (1868) bảo đảm quyền công dân, thủ tục tố tụng hợp pháp và sự bảo vệ bình đẳng của pháp luật; Tu chính án thứ Mười lăm (1870) bảo đảm quyền bầu cử không phân biệt chủng tộc.</p>
      <p>Hình minh họa chạy theo dòng thời gian. Sau những lời hứa là vụ <i>Plessy</i> (1896) và gần một thế kỉ phân biệt chủng tộc trước khi có vụ <i>Brown</i> (1954) và các đạo luật năm 1964 và 1965. Những quyền được viết ra cần có một phong trào, một Quốc hội và một Tòa án để thực thi.</p>
      <p>Sự giằng co giữa quyền của đa số và quyền của thiểu số xuyên suốt chương này: <i>Brown</i> bác bỏ các luật phân biệt chủng tộc mà đa số đã thông qua; <i>Yoder</i> bảo vệ một nhóm thiểu số tôn giáo; <i>Tinker</i> bảo vệ một vài học sinh trước hội đồng nhà trường.</p>`,
    cam: { target: [ST.long, -1.2, 0], az: 0, el: 4, dist: 35 }, lit: 'emancipation', look: {}, scene: 'long',
    fig: "Từ giải phóng nô lệ đến các đạo luật dân quyền",
  },
  {
    kicker: '3.12', title: "Chủng tộc và các khu vực bầu cử", sub: "Shaw v. Reno",
    body: `
      <p class="lede">Vạch ra các khu vực bầu cử để giúp một nhóm thiểu số bầu được ứng viên của mình là bảo vệ quyền của thiểu số, nhưng việc phân loại cử tri theo chủng tộc cũng làm nảy sinh vấn đề về sự bảo vệ bình đẳng của pháp luật.</p>
      <p>Sau cuộc điều tra dân số năm 1990, North Carolina vạch thêm một khu vực có đa số là người da đen, khu thứ 12: dài khoảng 160 dặm và có nơi không rộng hơn con đường cao tốc nó chạy theo. Các cử tri da trắng đã kiện. Trong vụ <b><i>Shaw v. Reno</i></b> (${M.SHAW.year}, ${M.SHAW.vote}, bắt buộc), Tòa án phán quyết rằng một khu vực có hình dạng quái dị đến mức chỉ có thể giải thích bằng chủng tộc là <b>gerrymander chủng tộc</b>, phải chịu sự kiểm tra nghiêm ngặt theo Điều khoản Bảo vệ Bình đẳng.</p>
      <p>Hình minh họa là một bang giả định có ${M.GRID.w * M.GRID.h} khu bầu cử nhỏ, trong đó ${pc(M.SH_ALL)} khu chủ yếu là nơi sinh sống của một nhóm thiểu số (màu xanh). Một khu vực gọn có ${pc(M.SH_COMPACT)} màu xanh; một khu vực được vạch theo dải nơi nhóm này sinh sống có ${pc(M.SH_SNAKE)}. Hình dạng và chủng tộc cùng nhau là điều mà <i>Shaw</i> xem xét.</p>
      <p>Sự giằng co: Voting Rights Act cấm làm loãng phiếu bầu của thiểu số, điều có thể đòi hỏi các khu vực như vậy, trong khi Điều khoản Bảo vệ Bình đẳng hạn chế việc dùng chủng tộc để vạch chúng. <b>Luật hiện hành</b>: trong vụ <i>Louisiana v. Callais</i> (ngày 29 tháng 4 năm ${M.SHAW.callais}, 6–3), Tòa án phán quyết rằng khu vực đa số da đen thứ hai của Louisiana là gerrymander chủng tộc vi hiến, vì Section 2 của VRA không yêu cầu điều đó, và đặt ra các điều kiện chặt chẽ hơn về việc khi nào Section 2 yêu cầu một khu vực như vậy.</p>`,
    cam: { target: [ST.districts, -1.6, 0.6], az: -6, el: 50, dist: 31 }, lit: 'district', look: {}, scene: 'districts',
    fig: "Một khu vực bầu cử được vạch ra theo chủng tộc",
  },
  {
    kicker: '3.13', title: "Chính sách ưu tiên", sub: "từ Bakke đến Students for Fair Admissions",
    body: `
      <p class="lede"><b>Hành động khẳng định</b> (affirmative action) là chính sách có tính đến chủng tộc, nguồn gốc dân tộc, giới tính hoặc các đặc điểm khác để khắc phục sự phân biệt đối xử hay chênh lệch trong quá khứ, hoặc để đa dạng hóa một trường học hay lực lượng lao động. Theo nguyên tắc bảo vệ bình đẳng, Tòa án đã thu hẹp chính sách này và, đối với tuyển sinh đại học, đã chấm dứt nó.</p>
      <ul>
        <li><i>Regents of the University of California v. Bakke</i> (${S.bakke}): trường y của Đại học California, Davis dành riêng ${S.reserved} trong số ${S.n} chỗ cho một chương trình tuyển sinh đặc biệt. <b>Hạn ngạch</b> chủng tộc cứng nhắc vi phạm nguyên tắc bảo vệ bình đẳng; nhưng chủng tộc có thể là một yếu tố trong nhiều yếu tố (phần nhỏ màu đỏ trên mỗi chỗ ngồi).</li>
        <li><i>Grutter v. Bollinger</i> (${S.grutter}, 5–4): giữ nguyên cách xét hồ sơ từng cá nhân của Trường Luật Đại học Michigan, dùng chủng tộc như một điểm “cộng” vì sự đa dạng. Cùng ngày, vụ <i>Gratz v. Bollinger</i> bác bỏ việc tự động cộng điểm theo chủng tộc của bậc đại học của trường này.</li>
        <li><b>Luật hiện hành</b>: <i>Students for Fair Admissions v. Harvard</i> và <i>v. University of North Carolina</i> (ngày 29 tháng 6 năm ${S.sffa}; 6–2 và 6–3) phán quyết rằng các chương trình tuyển sinh có xét đến chủng tộc vi phạm Điều khoản Bảo vệ Bình đẳng (và Title VI). Các trường đại học vẫn có thể xem xét lời kể của chính thí sinh về việc chủng tộc đã ảnh hưởng đến cuộc sống của họ như thế nào.</li>
      </ul>
      <p>Trong hình minh họa, các chỗ ngồi được dành riêng chìm xuống ở ${S.bakke}, phần nhỏ trên mỗi chỗ ngồi biến mất ở ${S.sffa}. Cuộc tranh luận đặt sự bình đẳng về cơ hội, việc khắc phục phân biệt đối xử trong quá khứ và sự đa dạng đối lập với nguyên tắc rằng chính quyền không nên phân loại con người theo chủng tộc.</p>`,
    cam: { target: [ST.seats, -1.4, 0.4], az: -10, el: 44, dist: 29 }, lit: 'quota', look: {}, scene: 'seats',
    fig: "Một lớp học 100 người",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const relNow = s => R[M.relAt(M.clk(s, 'relig')).k];
const gunNow = s => M.gunYear(M.clk(s, 'guns'));
const balNow = s => M.BAL[M.balAt(M.clk(s, 'balance')).k];
export const PLATES = {
  ...Object.fromEntries(M.AMEND.map(([n, short, text], i) => [`a${i + 1}`, { text, facts: () => [['amendment', n], ['protects', short.toLowerCase()], ['ratified', M.RATIFIED]] }])),
  gov: { text: "Chính quyền quốc gia. Mỗi lực đẩy màu xanh là một hành động của chính quyền; mỗi hành động bị chặn lại bởi tu chính án mà nó sẽ xâm phạm. Các quyền tự do là giới hạn đối với chính quyền.", facts: s => [["đang xét", `Tu chính án ${M.AMEND[M.billAt(M.clk(s, 'bill')).k][0]}`]] },
  people: { text: "Những cá nhân được Bill of Rights bảo vệ. Nhờ Tu chính án thứ Mười bốn, phần lớn các biện pháp bảo vệ của nó nay cũng áp dụng đối với các bang.", facts: () => [['amendments', `${M.AMEND.length}`], ['ratified', M.RATIFIED]] },
  estab: { text: "Chính quyền không được tài trợ, cấp vốn hay ưu ái tôn giáo. Hành động nào của chính quyền vượt qua bức tường này sẽ bị bác bỏ.", facts: () => [["các vụ bị bác ở đây", R.filter(r => r.x === -1).map(r => r.name.split(' v. ')[0]).join(', ')], ["tiêu chuẩn hiện hành", "lịch sử và truyền thống (Kennedy, 2022)"]] },
  freeex: { text: "Chính quyền không được cấm thực hành tôn giáo. Một luật trung lập áp dụng cho mọi người thường được cho phép (Smith); một luật nhắm vào một đức tin, hoặc gây gánh nặng cho đức tin đó mà không có lý do đủ mạnh, thì không.", facts: () => [["các vụ bị bác ở đây", R.filter(r => r.x === 1).map(r => r.name.split(' v. ')[0]).join(', ')]] },
  relcases: { text: "Mỗi vụ án nằm ở vị trí mà Tòa án đặt nó: dựa vào bức tường nếu bị bác bỏ, nằm trong làn đường nếu hành động được cho phép.", facts: s => { const r = relNow(s); return [['case', `${r.name}, ${r.year}`], ['action', r.act], ['ruling', r.out]]; } },
  gate: { text: "Cổng trường: học sinh không “bỏ lại các quyền hiến định của mình” khi bước qua cổng, nhưng bên trong trường, nhà trường có thể hạn chế lời nói gây rối loạn đáng kể cho hoạt động của trường.", facts: () => [['case', `Tinker v. Des Moines, ${M.TINKER.year}`], ['vote', M.TINKER.vote]] },
  students: { text: "Các học sinh, một số đeo băng tay đen để phản đối Chiến tranh Việt Nam. Băng tay là lời nói mang tính biểu tượng, lặng lẽ và thụ động: được bảo vệ.", facts: () => [['armbands', `${M.TINKER.bands.length} of ${M.TINKER.n}`], ['test', "gây gián đoạn đáng kể"]] },
  allspeech: { text: "Mọi lời nói đều mặc định được bảo vệ. Ngoài vùng đỏ, chính quyền không được trừng phạt lời nói vì nội dung của nó, dù nó xúc phạm đến đâu.", facts: () => [["cũng không được bảo vệ", "đe dọa thực sự, nội dung khiêu dâm, phỉ báng, lời lẽ khiêu chiến"]] },
  zone: { text: "Lời nói mà chính quyền có thể trừng phạt vì mối nguy hiểm của nó. Theo tiêu chuẩn nguy hiểm rõ ràng và sắp xảy ra của Schenck, vùng này rộng; theo Brandenburg, vùng này chỉ gồm lời nói nhằm vào và có khả năng gây ra hành vi phạm pháp sắp xảy ra.", facts: s => { const v = M.testYear(M.clk(s, 'tests')); return [['year', `${y(v)}`], ['test', M.testName(v)]]; } },
  pegs: { text: "Bốn loại lời nói, được xếp theo mức độ gần với hành vi phạm pháp ngay lúc này. Khi vùng này thu hẹp, ba loại trở thành được bảo vệ; chỉ việc kích động đám đông tấn công vẫn nằm trong vùng.", facts: s => { const r = M.testR(M.testYear(M.clk(s, 'tests'))); return M.PEGS.map(p => [p.t, p.r < r ? 'punishable' : 'protected']); } },
  track: { text: "Xuất bản: từ báo chí đến độc giả.", facts: s => [['date', M.PRESS.dates[M.pressPhase(M.clk(s, 'press'))]]] },
  restraint: { text: "Hạn chế trước: lệnh cấm xuất bản từ trước. Lệnh này bị suy đoán mạnh là vi hiến, và chính quyền phải chịu gánh nặng chứng minh lớn để biện minh cho nó.", facts: () => [['ordered', M.PRESS.dates[1]], ['lifted', M.PRESS.dates[2]]] },
  scotus: { text: "New York Times Co. v. United States: ý kiến per curiam ngắn của Tòa án cho rằng chính quyền chưa đáp ứng được gánh nặng chứng minh; việc xuất bản được tiếp tục.", facts: () => [['decided', M.PRESS.dates[2]], ['vote', M.PRESS.vote]] },
  gungrid: { text: "Quyền này ràng buộc ai (hàng) và ở đâu (cột).", facts: () => [['rows', "liên bang; bang và địa phương"], ['columns', "ở nhà; nơi công cộng"]] },
  gunright: { text: "Nơi Tòa án cho rằng Tu chính án thứ hai được áp dụng, mỗi khối dâng lên theo năm của vụ án tương ứng.", facts: s => { const v = gunNow(s), k = M.gunCase(v); return [['year', `${y(v)}`], ['latest', k ? `${k.name}, ${k.year}` : "chưa có"]]; } },
  gunlimits: { text: "Rahimi (2024) giữ nguyên đạo luật liên bang tước vũ khí của những người chịu lệnh cấm bạo lực gia đình: các quy định có tiền lệ lịch sử được giữ nguyên.", facts: () => [['case', "United States v. Rahimi, 2024"], ['vote', '8–1']] },
  guntime: { text: "Bốn vụ án xác định Tu chính án thứ hai thời hiện đại.", facts: () => M.GUNCASES.map(k => [`${k.name}, ${k.year}`, k.vote]) },
  fulcrum: { text: "Tòa án cân nhắc một quyền tự do với trật tự và an toàn công cộng. Cán cân nghiêng về bên nào tùy vào quyền đó, tình tiết vụ việc và thời đại.", facts: s => { const k = balNow(s); return [['case', `${k.name}, ${k.year}`], ['prevailed', k.w]]; } },
  libpan: { text: "Quyền tự do của cá nhân.", facts: () => [["các vụ thắng ở đây", M.BAL.filter(k => k.side === 1).map(k => k.name.split(' v. ')[0]).join(', ')]] },
  ordpan: { text: "Trật tự và an toàn công cộng.", facts: () => [["các vụ thắng ở đây", M.BAL.filter(k => k.side === -1).map(k => k.name.split(' v. ')[0]).join(', ')]] },
  balcase: { text: "Vụ án đang được cân nhắc, đặt xuống phía thắng.", facts: s => { const k = balNow(s); return [['case', `${k.name}, ${k.year}`], ["đang bị đe dọa", k.t], ['prevailed', k.w]]; } },
  fourteenth: { text: "Tu chính án thứ mười bốn, được phê chuẩn năm 1868: “không bang nào được tước đoạt sinh mạng, tự do hay tài sản của bất kỳ người nào mà không qua thủ tục tố tụng thích đáng.” Điều khoản này là con đường để áp dụng Tuyên ngôn Nhân quyền cho các bang.", facts: () => [['ratified', `${M.FOURTEENTH}`]] },
  incorporated: { text: "Mỗi quyền được tính từ năm vụ án phán quyết rằng quyền đó ràng buộc các bang. Có chọn lọc: từng quyền một, khi có vụ án phát sinh.", facts: s => { const v = M.incYear(M.clk(s, 'incorp')), l = M.incLast(v); return [['year', `${y(v)}`], ["đã được hợp nhất (hiển thị)", `${M.incCount(v)} of ${M.INC.length}`], ['latest', l ? `${l.right}: ${l.kase}, ${l.year}` : '—']]; } },
  notinc: { text: "Các quyền chưa bao giờ được hợp nhất: chúng chỉ ràng buộc chính quyền quốc gia.", facts: () => M.NOT_INC.map(r => [`${r.am}: ${r.right}`, r.why]) },
  path: { text: "Một vụ án hình sự, từ khám xét đến tuyên án. Ở mỗi giai đoạn, một tu chính án bảo đảm thủ tục tố tụng thích đáng.", facts: () => M.STAGES.map(st => [st.at, `Tu chính án ${st.am}`]) },
  ...Object.fromEntries(M.STAGES.map((st, k) => [`st${k}`, { text: `${st.at[0].toUpperCase() + st.at.slice(1)}: ${st.what}.`, facts: () => [['amendment', st.am], ['case', st.kase]] }])),
  accused: { text: "Bị cáo, cùng với bằng chứng bị thu giữ trái phép (bị loại bỏ: quy tắc loại trừ), cảnh báo Miranda (thẻ xanh) và, tại phiên tòa, luật sư do nhà nước chỉ định.", facts: s => { const st = M.STAGES[M.accStage(M.accAt(M.clk(s, 'accused')).s)]; return [['stage', st.at], ['amendment', st.am], ['case', st.kase]]; } },
  ribbon: { text: "Quyền hiến định về phá thai, từ Roe (1973) đến Dobbs (2022): cao hơn theo khung tam cá nguyệt của Roe, thấp hơn theo tiêu chuẩn gánh nặng quá mức của Casey, vốn cho phép quản lý nhiều hơn.", facts: () => [['recognised', "Roe v. Wade, 1973, 7–2"], ['overruled', "Dobbs, 24 tháng 6, 2022"]] },
  griswold: { text: "Griswold v. Connecticut (1965): quyền riêng tư, bảo vệ việc các cặp vợ chồng sử dụng biện pháp tránh thai. Dobbs không bác bỏ phán quyết này.", facts: () => [['year', '1965']] },
  privcases: { text: "Bốn vụ án, theo thứ tự.", facts: () => M.PRIV.map(p => [`${p.name}, ${p.year}`, p.t]) },
  states: { text: "Kể từ Dobbs, mỗi bang tự quyết định thông qua luật và hiến pháp của mình.", facts: () => [['states', '50']] },
  wall: { text: "“Tách biệt nhưng bình đẳng”: sự phân biệt chủng tộc theo luật, được giữ nguyên trong Plessy v. Ferguson (1896) và bị bác bỏ đối với trường công bởi Brown (1954).", facts: s => { const b = M.brownAt(M.clk(s, 'brown')); return [['now', b.wall < 0.5 ? `Plessy, ${B.plessy}` : `Brown, ${B.year}`], ["phiếu bầu vụ Brown", B.vote]]; } },
  rooms: { text: "Hai trường cho hai nhóm học sinh; sau Brown, chỉ còn một. Việc xóa bỏ phân biệt diễn ra chậm: “với tất cả tốc độ thận trọng” (Brown II, 1955).", facts: () => [['pupils', '24'], ["Brown II", `${B.ii}`]] },
  movement: { text: "Một phong trào xã hội: tuần hành, tẩy chay, ngồi biểu tình và thư từ, dùng Tu chính án thứ nhất để đòi sự bảo vệ bình đẳng.", facts: s => [['now', M.CHAIN[M.chainAt(M.clk(s, 'chain')).k].move]] },
  congress: { text: "Quốc hội biến yêu cầu đó thành luật: Đạo luật Dân quyền (1964), Đạo luật Quyền bầu cử (1965), Title IX (1972).", facts: s => [['law', M.CHAIN[M.chainAt(M.clk(s, 'chain')).k].law]] },
  court: { text: "Tòa án Tối cao quyết định luật có hợp hiến hay không, và phạm vi áp dụng đến đâu.", facts: s => [['ruling', M.CHAIN[M.chainAt(M.clk(s, 'chain')).k].court]] },
  demand: { text: "Yêu cầu (màu đỏ) đi đến Quốc hội và ra đời thành luật (màu xanh), rồi được thử thách tại tòa.", facts: s => { const e = M.CHAIN[M.chainAt(M.clk(s, 'chain')).k]; return [['movement', e.move], ['law', e.law]]; } },
  events: { text: "Các cột mốc từ Tuyên ngôn Nhân quyền đến các đạo luật dân quyền. Plessy, màu xám, là một bước lùi.", facts: () => M.LONG.map(e => [`${e.year}`, e.t]) },
  emancipation: { text: "Tuyên ngôn Giải phóng Nô lệ (ngày 1 tháng 1 năm 1863) giải phóng những người bị bắt làm nô lệ ở các bang nổi loạn; Tu chính án thứ mười ba (được phê chuẩn ngày 6 tháng 12 năm 1865) xóa bỏ chế độ nô lệ trên toàn nước Mỹ.", facts: () => [['proclamation', "1 tháng 1, 1863"], ["Tu chính án thứ 13", "6 tháng 12, 1865"]] },
  voters: { text: `Một bang giả định có ${M.GRID.w * M.GRID.h} khu bầu cử; các khu màu xanh chủ yếu là nơi sinh sống của một nhóm thiểu số, trải dọc theo một dải quanh co.`, facts: () => [["các khu bầu cử màu xanh", `${M.MINOR.size} of ${M.GRID.w * M.GRID.h}`], ['share', pc(M.SH_ALL)]] },
  district: { text: "Một khu vực gồm 24 khu bầu cử: trước tiên gọn gàng, sau đó được vẽ dọc theo dải đó. Hình dạng chỉ có thể giải thích bằng chủng tộc là gerrymandering chủng tộc theo Shaw v. Reno.", facts: () => [['compact', `${pc(M.SH_COMPACT)} blue`], ["được vạch ra theo chủng tộc", `${pc(M.SH_SNAKE)} blue`]] },
  seats: { text: "100 chỗ trong khóa nhập học của một trường y.", facts: s => [['year', `${M.seatsAt(M.clk(s, 'seats')).year}`]] },
  quota: { text: `UC Davis dành riêng ${S.reserved} trong ${S.n} chỗ cho một chương trình tuyển sinh đặc biệt. Bakke (1978) bác bỏ hạn ngạch này.`, facts: () => [['reserved', `${S.reserved} of ${S.n}`], ["bị tuyên bố vô hiệu", `${S.bakke}`]] },
  plus: { text: "Chủng tộc là một yếu tố trong nhiều yếu tố khi xem xét hồ sơ của mỗi thí sinh, được Bakke và Grutter cho phép, bị chấm dứt trong tuyển sinh đại học bởi SFFA v. Harvard (2023).", facts: () => [['allowed', `${S.bakke}–${S.sffa}`], ['ended', `Ngày 29 tháng 6, ${S.sffa}`]] },
};
