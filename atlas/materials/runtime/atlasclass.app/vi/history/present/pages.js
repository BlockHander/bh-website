// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. One page per topic of the College Board's Period 9 (1980–present). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const [E80, E84] = M.ELECTIONS;
const mn = x => `${x.toFixed(1)} million`;
const n0 = x => Math.round(x).toLocaleString('en-US');
const bn = x => `$${n0(x)} tỉ`;
const tr = x => `$${(x / 1000).toFixed(2)} nghìn tỉ`;
const debt = y => M.DEBT.find(d => d[0] === y)[1];
const at = (S, y) => S.find(d => d[0] === y)[1];
const F = y => M.FOREIGN.find(d => d[0] === y);
const H = y => M.HISPANIC.find(d => d[0] === y);
const seat = (st, k) => M.SEATS[st][k];
const ch = st => { const d = seat(st, 4) - seat(st, 0); return `${d > 0 ? '+' : '−'}${Math.abs(d)}`; };
const yearOf = c => Math.floor(c);
const month = t => { const y = Math.floor(t), m = Math.min(11, Math.floor((t - y) * 12)); return `${["Thg 1", "Thg 2", "Thg 3", "Thg 4", "Tháng 5", "Thg 6", "Thg 7", "Thg 8", "Thg 9", "Thg 10", "Thg 11", "Thg 12"][m]} ${y}`; };
const day = d => { const [y, m, dd] = d.split('-').map(Number); return `${dd} ${["Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6", "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"][m - 1]} ${y}`; };

export const PAGES = [
  {
    kicker: "Giai đoạn 9", title: "Chủ nghĩa bảo thủ và thời đại toàn cầu", sub: "1980–nay",
    body: `
      <p class="lede">Sau năm 1980, một phong trào bảo thủ giành được Nhà Trắng và thay đổi các điều kiện của chính trị Mỹ; Chiến tranh Lạnh kết thúc; và một nền kinh tế số, toàn cầu cùng những làn sóng nhập cư mới đã làm thay đổi công việc và xã hội Mỹ.</p>
      <p><b>Bối cảnh.</b> Đến năm 1980, nhiều người Mỹ đã mất niềm tin vào khả năng giải quyết vấn đề của chính phủ liên bang. Chiến tranh Việt Nam, bê bối Watergate, lạm phát đình trệ và các cú sốc dầu mỏ của thập niên 1970, cùng cuộc khủng hoảng con tin Iran (1979–1981) đều bào mòn lòng tin. Cùng lúc, một <b>Cánh hữu Mới</b> đã tổ chức từ chiến dịch năm 1964 của Barry Goldwater: những người bảo thủ ủng hộ thị trường tự do, chống cộng sản, và những người bảo thủ tôn giáo lo ngại trước các thay đổi xã hội của thập niên 1960 và 1970.</p>
      <p>Ba khái niệm chính của giai đoạn:</p>
      <table class="data">
        <tr><th></th><th>khái niệm chính</th><th>chủ đề</th></tr>
        <tr><td>9.1</td><td>Một phong trào bảo thủ mới trỗi dậy đạt được nhiều mục tiêu chính trị và chính sách trong thập niên 1980 và tiếp tục định hình tranh luận công chúng.</td><td>9.2</td></tr>
        <tr><td>9.2</td><td>Thay đổi về công nghệ, kinh tế và nhân khẩu: máy tính và internet, nền kinh tế dịch vụ, sự trỗi dậy của Vành đai Mặt Trời, nhập cư từ Mỹ Latinh và châu Á.</td><td>9.4, 9.5</td></tr>
        <tr><td>9.3</td><td>Chiến tranh Lạnh kết thúc và những thách thức mới buộc quốc gia phải định nghĩa lại chính sách đối ngoại: các can thiệp sau 1991, và cuộc chiến chống khủng bố sau ngày 11 tháng 9 năm 2001.</td><td>9.3, 9.6</td></tr>
      </table>
      <p>Nó nối lại với các giai đoạn trước: Xã hội Vĩ đại (8.9) lập ra các chương trình mà người bảo thủ sẽ tấn công; hòa hoãn (8.2) có trước khi Chiến tranh Lạnh kết thúc; đạo luật nhập cư năm 1965 (8.9) mở đường cho nhập cư từ châu Á và Mỹ Latinh; các luật môi trường của thập niên 1970 định khung cho các tranh luận sau này về khí hậu.</p>
      <p>Hình là thế giới từ ${M.COVER.from} đến ${M.COVER.to}. Liên Xô và các nước vệ tinh ở Đông Âu (xanh) chìm xuống giữa 1989 và 1991, để lại Hoa Kỳ (đỏ) là siêu cường duy nhất. Các liên kết đỏ vươn ra từ nó khi các hiệp định thương mại, đầu tư và internet gắn kết các nền kinh tế thế giới.</p>`,
    cam: { target: [ST.cover, 0, 2.0], az: 0, el: 58, dist: 86 }, lit: 'bloc', look: {}, scene: 'cover',
    fig: "Thế giới, 1980–2020",
  },
  {
    kicker: '9.2', title: "Reagan và chủ nghĩa bảo thủ", sub: "Cánh hữu Mới nắm quyền, và những tranh luận sau đó",
    body: `
      <p class="lede">Cuộc bầu cử của Ronald Reagan năm 1980 cho phép những người bảo thủ cắt giảm thuế và tiếp tục bãi bỏ quy định, dù phần lớn bộ máy chính quyền mà họ chỉ trích vẫn còn đó vì cử tri muốn như vậy.</p>
      <p><b>Cánh hữu Mới.</b> Cội rễ của nó: tờ <i>National Review</i> (1955) của William F. Buckley; kinh tế học thị trường tự do của Milton Friedman; chiến dịch của Phyllis Schlafly đã chặn Tu chính án Quyền bình đẳng; cuộc nổi dậy chống thuế của Dự luật 13 ở California (1978); và <b>Cánh hữu Tôn giáo</b>, những người bảo thủ theo Tin Lành và các tôn giáo khác tổ chức trong các nhóm như <b>Đa số Đạo đức</b> (1979) của Jerry Falwell và Focus on the Family (1977), phản đối phá thai sau vụ <i>Roe v. Wade</i> và muốn giá trị gia đình truyền thống trong đời sống công cộng.</p>
      <p><b>1980.</b> Reagan đánh bại Jimmy Carter với ${E80.ev[0]} phiếu đại cử tri so với ${E80.ev[1]}, thắng ${E80.states[0]} tiểu bang; Đảng Cộng hòa giành Thượng viện. Liên minh của ông kết hợp những người bảo thủ trong giới kinh doanh, Cánh hữu Tôn giáo, người da trắng miền Nam và “những người Dân chủ ủng hộ Reagan”, các cử tri lao động đã rời bỏ đảng của Chính sách Kinh tế Mới. Trong diễn văn nhậm chức, ông nói rằng “${M.REAGAN.quote}.”</p>
      <p><b>Kinh tế học Reagan.</b> <b>Kinh tế học trọng cung</b> cho rằng thuế thấp hơn sẽ thúc đẩy đầu tư và tăng trưởng. Đạo luật Phục hồi Kinh tế năm 1981 cắt thuế suất thu nhập cao nhất từ ${M.topRate(1980)}% xuống ${M.topRate(1982)}%; Đạo luật Cải cách Thuế năm 1986 đưa nó xuống ${M.topRate(1988)}%. Reagan tiếp tục <b>bãi bỏ quy định</b> đã bắt đầu dưới thời Carter (hàng không, vận tải đường bộ) và sa thải các nhân viên kiểm soát không lưu đình công (PATCO, 1981), một đòn giáng vào lao động có tổ chức. Với cắt giảm thuế và tăng chi tiêu quốc phòng, tổng nợ liên bang tăng từ ${tr(debt(1980))} (1980) lên ${tr(debt(1989))} (1989).</p>
      <p><b>Những giới hạn.</b> Những người bảo thủ lập luận rằng các chương trình theo xu hướng tự do như phúc lợi đã không giảm được đói nghèo, nhưng An sinh Xã hội và Medicare vẫn được ưa chuộng và phần lớn còn nguyên. Reagan đưa các tòa án sang phải: Sandra Day O’Connor (1981, nữ thẩm phán đầu tiên), Antonin Scalia, Anthony Kennedy; William Rehnquist trở thành chánh án. Năm ${E84.year}, ông thắng ${E84.states[0]} tiểu bang và ${E84.ev[0]} phiếu đại cử tri.</p>
      <p><b>Sau Reagan.</b> George H. W. Bush (1989–1993) đồng ý tăng thuế năm 1990. Bill Clinton, một “người Dân chủ Mới”, kí NAFTA và, sau khi <b>Hợp đồng với nước Mỹ</b> của Newt Gingrich giúp Đảng Cộng hòa giành Hạ viện năm 1994 lần đầu tiên sau bốn mươi năm, kí cải cách phúc lợi (1996) thay AFDC bằng hỗ trợ có thời hạn. Các tranh luận tiếp diễn về thương mại tự do, phạm vi của <b>mạng lưới an sinh xã hội</b> (chăm sóc sức khỏe, phúc lợi), và cải cách hệ thống tài chính. Cũng như các tranh luận gay gắt về nhập cư, đa dạng và hành động khẳng định, vai trò giới và cấu trúc gia đình, và cuộc khủng hoảng AIDS, mà các nhà hoạt động như ACT UP (1987) thúc ép chính phủ đối mặt.</p>
      <table class="data">
        <tr><th>luật</th><th>thuế suất thu nhập cao nhất</th></tr>
        <tr><td>trước 1981</td><td>${M.topRate(1980)}%</td></tr>
        <tr><td>Đạo luật Phục hồi Kinh tế, 1981</td><td>${M.topRate(1982)}% (từ 1982)</td></tr>
        <tr><td>Đạo luật Cải cách Thuế, 1986</td><td>${M.topRate(1988)}% (từ 1988)</td></tr>
      </table>`,
    cam: { target: [ST.reagan - 3.2, 2.2, -3.2], az: 0, el: 36, dist: 62 }, lit: 'reaganStates', look: {}, scene: 'reagan',
    fig: "Các cuộc bầu cử 1980 và 1984; kinh tế học Reagan",
  },
  {
    kicker: '9.3', title: "Sự kết thúc của Chiến tranh Lạnh", sub: "từ tăng cường vũ trang đến sự sụp đổ của Liên Xô",
    body: `
      <p class="lede">Reagan chống chủ nghĩa cộng sản bằng các bài phát biểu, ngoại giao, những can thiệp quân sự hạn chế và việc tăng cường vũ khí hạt nhân và thông thường; rồi cùng Mikhail Gorbachev ông đàm phán. Giữa 1989 và 1991, khối Xô viết tan rã.</p>
      <p><b>Chiến tranh Lạnh của Reagan.</b> Ông từ bỏ hòa hoãn, gọi Liên Xô là “đế quốc ác” (1983) và đề xuất <b>Sáng kiến Phòng thủ Chiến lược</b> (SDI, “Chiến tranh giữa các vì sao”), một lá chắn tên lửa trong không gian. Chi tiêu quốc phòng liên bang (theo đô la hiện hành) tăng từ ${bn(M.DEFENSE.y1980)} mỗi năm (1980) lên ${bn(M.DEFENSE.y1989)} (1989). <b>Học thuyết Reagan</b> hỗ trợ các lực lượng chống cộng: quân mujahideen Afghanistan chống sự chiếm đóng của Liên Xô, quân Contra chống chính phủ Sandinista của Nicaragua. Quân Mỹ xâm lược Grenada (1983). Trong <b>vụ Iran–Contra</b> (bị phanh phui 1986), các quan chức bí mật bán vũ khí cho Iran và chuyển lợi nhuận cho quân Contra, bất chấp Tu chính án Boland của Quốc hội.</p>
      <p><b>Gorbachev.</b> Lãnh đạo từ 1985, ông cố cứu một nền kinh tế Xô viết trì trệ bằng <b>glasnost</b> (công khai) và <b>perestroika</b> (cải tổ). Ông và Reagan gặp nhau tại Geneva (1985), Reykjavík (1986) và Washington, nơi họ kí <b>Hiệp ước INF</b> (1987), hiệp ước đầu tiên loại bỏ cả một loại tên lửa hạt nhân. Tại Berlin năm 1987, Reagan nói: “Ngài Gorbachev, hãy phá bức tường này!”</p>
      <p><b>1989–1991.</b> Gorbachev không dùng vũ lực để giữ Đông Âu. Công đoàn Đoàn Kết của Ba Lan thắng bầu cử; các chính phủ cộng sản sụp đổ khắp khu vực; vào ${day('1989-11-09')}, Đông Đức mở Bức tường Berlin. Nước Đức thống nhất năm 1990. Các nước cộng hòa Xô viết tuyên bố độc lập, và vào ${day('1991-12-26')}, Liên Xô giải thể thành mười lăm quốc gia. Các sử gia cân nhắc nguyên nhân: chi tiêu quân sự và sức ép của Mỹ, ngoại giao của Reagan, cùng những thay đổi chính trị và vấn đề kinh tế bên trong Liên Xô và Đông Âu đều quan trọng.</p>
      <table class="data">
        <tr><th>năm</th><th>sự kiện</th></tr>
        ${M.COLD_DATES.map(([y, t]) => `<tr><td>${y}</td><td>${t}</td></tr>`).join('')}
      </table>
      <p><b>Sau Chiến tranh Lạnh.</b> George H. W. Bush nói về một “trật tự thế giới mới”. Mỹ xâm lược Panama (1989) và dẫn đầu liên quân được Liên Hợp Quốc ủng hộ đánh đuổi Iraq khỏi Kuwait trong <b>Chiến tranh Vùng Vịnh</b> (1991). Có những sứ mệnh gìn giữ hòa bình và quân sự mới ở Somalia, Bosnia (Hiệp định Dayton, 1995) và Kosovo (1999); NATO kết nạp các nước cũ của Khối Warsaw; Clinton đăng cai <b>Hiệp định Oslo</b> giữa Israel và Palestine (1993) và thúc đẩy thương mại qua APEC. Người Mỹ tiếp tục tranh luận về việc khi nào và bằng cách nào sử dụng sức mạnh Mỹ.</p>`,
    cam: { target: [ST.cold + 1.8, 0.4, 4.8], az: 0, el: 48, dist: 68 }, lit: 'free', look: {}, scene: 'cold',
    fig: "Khối Xô viết tan rã, 1989–1991",
  },
  {
    kicker: '9.4', title: "Một nền kinh tế đang thay đổi", sub: "máy tính, internet, dịch vụ và thương mại toàn cầu",
    body: `
      <p class="lede">Công nghệ số nâng cao năng suất và kéo Hoa Kỳ gắn sâu hơn vào nền kinh tế thế giới. Việc làm chuyển từ sản xuất sang dịch vụ, công đoàn thu hẹp, và tiền lương của tầng lớp lao động và trung lưu trì trệ trong khi bất bình đẳng tăng.</p>
      <p><b>Cuộc cách mạng số.</b> Máy tính rời các phòng thí nghiệm quân sự và các công ty lớn để vào gia đình và văn phòng: Apple II (1977) và IBM PC (1981), phần mềm của Microsoft, rồi internet, phát triển từ ARPANET của Bộ Quốc phòng. World Wide Web (1991) của Tim Berners-Lee và các trình duyệt phổ biến đầu tiên (1993) mở nó ra cho mọi người. Thương mại điện tử, công cụ tìm kiếm và, sau 2007, điện thoại thông minh và mạng xã hội đã thay đổi đời sống hằng ngày, cho mọi người tiếp cận thông tin nhiều hơn hẳn, và tạo ra những hành vi và mạng lưới xã hội mới. Cơn sốt <b>dot-com</b> kết thúc bằng một cuộc sụp đổ năm 2000.</p>
      <p><b>Toàn cầu hóa.</b> Truyền thông số cho phép các công ty Mỹ buôn bán, đầu tư và sản xuất trên khắp thế giới. <b>Hiệp định Thương mại Tự do Bắc Mỹ</b> (NAFTA, 1994) dỡ bỏ phần lớn rào cản thương mại với Canada và Mexico; Tổ chức Thương mại Thế giới ra đời năm 1995, và Trung Quốc gia nhập năm 2001. Người tiêu dùng được hàng rẻ hơn; nhiều thị trấn công nghiệp mất nhà máy, và thương mại tự do vẫn gây tranh cãi.</p>
      <p><b>Dịch vụ tăng, sản xuất giảm.</b> Việc làm trong sản xuất đạt đỉnh năm ${M.MFG_JOBS.peakYear} với ${mn(M.MFG_JOBS.peak / 1000)} việc làm và giảm còn ${mn(M.MFG_JOBS.y2010 / 1000)} vào năm 2010, do tự động hóa và cạnh tranh từ hàng nhập khẩu. Việc làm trong khu vực dịch vụ (chăm sóc sức khỏe, bán lẻ, tài chính, giáo dục, phần mềm) tăng gần gấp đôi, từ ${mn(M.SERV_N[0][1])} năm 1980 lên ${mn(M.SERV_N[M.SERV_N.length - 1][1])} năm 2024. Vùng Đông Bắc và Trung Tây công nghiệp trở thành <b>Vành đai Rỉ sét</b>.</p>
      <table class="data">
        <tr><th></th><th>thập niên 1980</th><th>2000</th><th>2024</th></tr>
        <tr><td>sản xuất, % việc làm</td><td>${at(M.MFG, 1980)} (1980)</td><td>${at(M.MFG, 2000)}</td><td>${at(M.MFG, 2024)}</td></tr>
        <tr><td>đoàn viên công đoàn, % người lao động</td><td>${at(M.UNION, 1983)} (1983)</td><td>${at(M.UNION, 2000)}</td><td>${at(M.UNION, 2024)}</td></tr>
        <tr><td>khu vực dịch vụ, % việc làm</td><td>${at(M.SERV, 1980)} (1980)</td><td>${at(M.SERV, 2000)}</td><td>${at(M.SERV, 2024)}</td></tr>
      </table>
      <p><b>Lao động và tiền lương.</b> Số đoàn viên công đoàn giảm một nửa, nhiều nhất ở khu vực tư nhân, khi các việc làm nhà máy có công đoàn biến mất và giới chủ cùng pháp luật bớt thân thiện với việc tổ chức. Tiền lương thực tế của người Mỹ thuộc tầng lớp lao động và trung lưu trì trệ, trong khi thu nhập ở tầng lớp trên tăng nhanh: khoảng cách giàu nghèo ngày một rộng. Nhiều gia đình chỉ theo kịp bằng cách có thêm người thứ hai đi làm, thường là phụ nữ, hoặc bằng cách vay nợ.</p>
      <p>Hình vẽ hai tỉ lệ này theo từng năm (nguồn: Cục Thống kê Lao động). Ở bên trái, một nhà máy chìm xuống theo số việc làm sản xuất và một tòa tháp nhô lên theo khu vực dịch vụ, mỗi ba triệu một cửa sổ.</p>`,
    cam: { target: [ST.econ - 2.4, 0.2, 0], az: 0, el: 18, dist: 58 }, lit: 'mfg', look: {}, scene: 'econ',
    fig: "Sản xuất, dịch vụ và công đoàn, 1980–2024",
  },
  {
    kicker: '9.5', title: "Di cư và nhập cư trong thập niên 1990 và 2000", sub: "Vành đai Mặt Trời, và những người mới đến từ Mỹ Latinh và châu Á",
    body: `
      <p class="lede">Người Mỹ tiếp tục chuyển về phía nam và tây, và miền Nam và miền Tây có thêm sức nặng về chính trị, kinh tế và văn hóa. Nhập cư từ Mỹ Latinh và châu Á tăng vọt, thay đổi văn hóa Mỹ và cung cấp một lực lượng lao động quan trọng.</p>
      <p><b>Vành đai Mặt Trời.</b> Việc làm trong quốc phòng, hàng không vũ trụ, năng lượng và công nghệ, máy điều hòa không khí, chi phí và thuế thấp hơn, cùng người về hưu thu hút dân đến miền Nam và Tây Nam: đến Houston, Dallas, Atlanta, Phoenix, Las Vegas và Florida, và đến Thung lũng Silicon của California. Atlanta và các thành phố miền Nam khác trở thành trung tâm kinh doanh và văn hóa đại chúng, như hip-hop. Ghế ở Hạ viện, và do đó phiếu đại cử tri, đi theo dân số. Sau mỗi cuộc tổng điều tra, chúng chuyển như sau:</p>
      <table class="data">
        <tr><th>ghế Hạ viện</th>${M.CENSUS.map(y => `<th>${y}</th>`).join('')}<th>thay đổi</th></tr>
        ${['TX', 'FL', 'CA', 'AZ', 'NY', 'PA', 'OH', 'IL', 'MI'].map(st => `<tr><td>${st}</td>${M.SEATS[st].map(v => `<td>${v}</td>`).join('')}<td>${ch(st)}</td></tr>`).join('')}
      </table>
      <p>Phần lớn Vành đai Mặt Trời bỏ phiếu cho Đảng Cộng hòa trong giai đoạn này, nên sự tăng trưởng của nó làm tăng sức nặng chính trị của phong trào bảo thủ.</p>
      <p><b>Làn sóng nhập cư mới.</b> Đạo luật Nhập cư và Quốc tịch năm 1965 đã chấm dứt hạn ngạch theo nguồn gốc quốc gia. Dân số sinh ở nước ngoài tăng từ ${mn(F(1980)[1])} (${F(1980)[2]}% dân Mỹ) năm 1980 lên ${mn(F(2000)[1])} (${F(2000)[2]}%) năm 2000 và ${mn(F(2022)[1])} (${F(2022)[2]}%) năm 2022. Phần lớn đến từ Mỹ Latinh (trên hết là Mexico, cũng có Trung Mỹ và Caribe) và từ châu Á (Trung Quốc, Ấn Độ, Philippines, Việt Nam, Hàn Quốc). Người Mỹ gốc Tây Ban Nha tăng từ ${mn(H(1980)[1])} (${H(1980)[2]}%) năm 1980 lên ${mn(H(2020)[1])} (${H(2020)[2]}%) năm 2020; người Mỹ gốc Á từ khoảng ${M.ASIAN[0][1]} triệu lên ${M.ASIAN[1][1]} triệu (các phân loại của cuộc tổng điều tra khác nhau).</p>
      <p><b>Luật và tranh luận.</b> <b>Đạo luật Cải cách và Kiểm soát Nhập cư</b> (IRCA, ${M.IRCA.year}) cấp tư cách hợp pháp cho khoảng ${M.IRCA.legalized} triệu người nhập cư không giấy tờ và, lần đầu tiên, phạt các chủ sử dụng lao động thuê người không có giấy tờ. Đạo luật Nhập cư năm 1990 nâng số người nhập cư hợp pháp. Dự luật 187 của California (1994) cố từ chối dịch vụ công cho người nhập cư không giấy tờ và bị tòa án chặn lại. Người Mỹ tranh cãi về an ninh biên giới, con đường đến quốc tịch, giáo dục song ngữ, cũng như chi phí và đóng góp của người nhập cư.</p>
      <p><b>Tác động.</b> Người nhập cư làm việc trong nông nghiệp, xây dựng, dịch vụ và công nghệ cao. Truyền hình tiếng Tây Ban Nha (Univision), ẩm thực, âm nhạc và các tác phẩm như <i>The Joy Luck Club</i> (1989) của Amy Tan đi vào dòng chính, còn định kiến coi người Mỹ gốc Á là “nhóm thiểu số kiểu mẫu” che khuất sự đa dạng của các cộng đồng của họ.</p>`,
    cam: { target: [ST.mig - 1.0, 0.4, 0.4], az: 0, el: 52, dist: 56 }, lit: 'gain', look: {}, scene: 'mig',
    fig: "Ghế Hạ viện chuyển sang Vành đai Mặt Trời",
  },
  {
    kicker: '9.6', title: "Những thách thức của thế kỉ 21", sub: "khủng bố, chiến tranh, tự do, năng lượng và một cuộc khủng hoảng tài chính",
    body: `
      <p class="lede">Sau các cuộc tấn công ngày 11 tháng 9 năm 2001, chính sách đối ngoại của Mỹ tập trung vào chống khủng bố, với những cuộc chiến dài và gây tranh cãi ở Afghanistan và Iraq. Trong nước, đất nước tranh luận về an ninh và quyền tự do dân sự, dầu mỏ và khí hậu, và cách phục hồi sau cuộc khủng hoảng tài chính tồi tệ nhất kể từ thập niên 1930.</p>
      <p><b>11/9.</b> Mười chín tên không tặc của <b>al-Qaeda</b>, mạng lưới của Osama bin Laden, chiếm bốn máy bay chở khách: hai chiếc đâm vào Trung tâm Thương mại Thế giới ở New York, một chiếc vào Lầu Năm Góc, và một chiếc rơi ở Pennsylvania sau khi hành khách chống trả. ${n0(M.TERROR.dead911)} người thiệt mạng.</p>
      <p><b>Các cuộc chiến.</b> Vào ${day('2001-10-07')}, Mỹ tấn công Afghanistan, nơi chính phủ Taliban chứa chấp al-Qaeda. Vào ${day('2003-03-20')}, Mỹ xâm lược Iraq, viện dẫn vũ khí hủy diệt hàng loạt mà không bao giờ tìm thấy; Saddam Hussein sụp đổ, nhưng theo sau là nổi dậy và nội chiến giáo phái. Lực lượng Mỹ ở Iraq đạt đỉnh khoảng ${n0(M.TERROR.iraqPeak)} trong đợt “tăng quân” năm 2007 và rời đi vào tháng 12 năm 2011. Bin Laden bị giết ở Pakistan vào tháng 5 năm 2011. Cuộc chiến ở Afghanistan, dài nhất trong lịch sử Mỹ, đạt khoảng ${n0(M.TERROR.afgPeak)} quân năm 2010–11 và kết thúc bằng rút quân vào tháng 8 năm 2021 khi Taliban chiếm lại đất nước. ${M.TERROR.iraqDead[0].toUpperCase() + M.TERROR.iraqDead.slice(1)} quân nhân Mỹ thiệt mạng ở Iraq và ${M.TERROR.afgDead} ở Afghanistan, và nhiều người Iraq và Afghanistan hơn thế nhiều.</p>
      <p><b>An ninh và tự do.</b> <b>Đạo luật USA PATRIOT</b> (2001) mở rộng quyền giám sát của chính phủ; Bộ An ninh Nội địa được thành lập (2002). Việc giam giữ vô thời hạn tại Vịnh Guantánamo, các phương pháp thẩm vấn tàn bạo và lạm dụng ở Abu Ghraib (2004), cùng sự giám sát hàng loạt của Cơ quan An ninh Quốc gia đã làm dấy lên câu hỏi về quyền tự do dân sự và nhân quyền, cũng như định kiến chống người Mỹ gốc Hồi giáo và Ả Rập.</p>
      <p><b>Năng lượng và môi trường.</b> Xung đột ở Trung Đông giàu dầu mỏ và bằng chứng về biến đổi khí hậu làm dấy lên tranh luận về sự phụ thuộc vào nhiên liệu hóa thạch và tác động của tiêu dùng lên môi trường: về khoan dầu và khai thác bằng nứt vỉa thủy lực, tiêu chuẩn nhiên liệu và năng lượng tái tạo, và các thỏa thuận quốc tế về phát thải (Kyoto, 1997; Paris, 2015).</p>
      <p><b>Khủng hoảng tài chính.</b> Một bong bóng nhà ở xây trên các khoản thế chấp “dưới chuẩn” rủi ro đã vỡ; Lehman Brothers sụp đổ vào tháng 9 năm 2008. Quốc hội thông qua gói cứu trợ ngân hàng ${bn(M.CRISIS.tarp)} (TARP) và, năm 2009, gói kích thích ${bn(M.CRISIS.arra)}. <b>Đại suy thoái</b> kéo dài từ ${M.CRISIS.recession[0]} đến ${M.CRISIS.recession[1]}; thất nghiệp đạt đỉnh ${M.CRISIS.peak.toFixed(1)}% vào ${M.CRISIS.peakMonth}. Đạo luật Dodd–Frank (2010) siết chặt quy định tài chính. Năm 2020, đại dịch COVID-19 làm thất nghiệp tăng vọt trong thời gian ngắn.</p>
      <p>Bất chấp những thách thức này, Hoa Kỳ vẫn là cường quốc hàng đầu thế giới, với nền kinh tế và quân đội lớn nhất.</p>`,
    cam: { target: [ST.war + 1.2, 2.6, -3.0], az: 0, el: 32, dist: 68 }, lit: 'afghan', look: {}, scene: 'war',
    fig: "Cuộc chiến chống khủng bố; Đại suy thoái",
  },
  {
    kicker: '9.7', title: "Quan hệ nhân quả trong Giai đoạn 9", sub: "điều gì đã thay đổi sau 1980, và nguyên nhân là gì",
    body: `
      <p class="lede">Kĩ năng của giai đoạn này là quan hệ nhân quả: giải thích nguyên nhân và hệ quả của sự thay đổi, rồi cân nhắc điều nào quan trọng nhất. Câu hỏi của College Board cho kĩ năng này: những thay đổi sau năm 1980 có ý nghĩa đến mức nào đối với bản sắc dân tộc Mĩ?</p>
      <p>Trên trục thời gian, mỗi sự kiện nổi lên đúng năm của nó (đỏ là chính trị, xanh dương là thế giới, xám là kinh tế và xã hội), và các cung mực nối nguyên nhân với hệ quả.</p>
      <table class="data">
        <tr><th>nguyên nhân</th><th>hệ quả</th></tr>
        <tr><td>niềm tin vào chính phủ suy giảm trong thập niên 1970; sự tổ chức của phe Tân Hữu</td><td>Reagan đắc cử (1980); cắt giảm thuế và nới lỏng quản lí</td></tr>
        <tr><td>chạy đua vũ trang; cải cách của Gorbachev; sự thất bại kinh tế của Liên Xô; các cuộc nổi dậy ở Đông Âu</td><td>Chiến tranh Lạnh kết thúc (1989–1991)</td></tr>
        <tr><td>Chiến tranh Lạnh kết thúc</td><td>những cuộc can thiệp mới (Chiến tranh Vùng Vịnh, Bosnia, Kosovo); tranh luận về sức mạnh của nước Mĩ</td></tr>
        <tr><td>máy tính và internet; thương mại tự do (NAFTA, WTO)</td><td>nền kinh tế dịch vụ; ít việc làm trong nhà máy và công đoàn hơn; lương trì trệ, bất bình đẳng gia tăng</td></tr>
        <tr><td>đạo luật nhập cư năm 1965; việc làm và nền kinh tế của châu Mĩ Latinh và châu Á</td><td>một quốc gia đa dạng hơn; tranh luận về chính sách nhập cư</td></tr>
        <tr><td>việc làm và khí hậu ở miền Nam và miền Tây</td><td>sự phát triển và sức nặng chính trị của Vành đai Mặt trời</td></tr>
        <tr><td>vụ tấn công 11/9</td><td>các cuộc chiến ở Afghanistan và Iraq; Đạo luật Patriot và Bộ An ninh Nội địa; tranh luận về tự do</td></tr>
        <tr><td>bong bóng nhà đất và cho vay rủi ro</td><td>cuộc khủng hoảng năm 2008 và cuộc Đại suy thoái; giải cứu ngân hàng, gói kích thích, Dodd–Frank</td></tr>
      </table>
      <p><b>Xây dựng lập luận.</b> Một bài làm tốt cân nhắc các nguyên nhân thay vì chỉ liệt kê. Chiến tranh Lạnh được thắng nhờ sức ép của Mĩ, hay hệ thống Xô viết tự sụp đổ từ bên trong? Sự suy giảm của ngành chế tạo do thương mại hay do công nghệ nhiều hơn? Phong trào bảo thủ có thu nhỏ chính phủ, hay chủ yếu chỉ dời các ưu tiên của nó? Bằng chứng có thể ủng hộ nhiều hơn một câu trả lời: hãy củng cố, giới hạn hoặc điều chỉnh một nhận định bằng bằng chứng đi theo hướng ngược lại.</p>
      <p><b>Sự liên tục và thay đổi.</b> Các cuộc tranh luận về quy mô chính phủ, nhập cư và vai trò của nước Mĩ trên thế giới kéo dài từ những giai đoạn đầu của khóa học đến ngày nay. Điều thay đổi là bối cảnh của chúng: một siêu cường duy nhất, một nền kinh tế số và toàn cầu, và một dân số đa dạng hơn bao giờ hết. Các cuộc bầu cử ghi nhận sự thay đổi ấy: năm 2008, người Mĩ bầu Barack Obama, tổng thống người Mĩ gốc Phi đầu tiên.</p>`,
    cam: { target: [ST.cause - 1.0, 0.6, -3.6], az: 0, el: 60, dist: 84 }, lit: 'causes', look: {}, scene: 'cause',
    fig: "Giai đoạn 9 trên một trục thời gian",
  },
];

const ev = s => M.electionAt(M.reaganYear(s.c));
const cy = s => M.coldYear(s.c), wy = s => M.warYear(s.c), ey = s => M.econYear(s.c);

export const PLATES = {
  // cover
  world: { text: "Thế giới dưới dạng các ô lục giác bằng giấy nổi. Năm của nó chạy từ 1980 đến 2020.", facts: s => [['year', `${yearOf(M.coverYear(s.c))}`], ['superpowers', M.coverYear(s.c) < M.WALL.soviet ? '2' : '1']] },
  usa: { text: "Hoa Kì: sau năm 1991 là siêu cường duy nhất của thế giới, với nền kinh tế và quân đội lớn nhất.", facts: () => [["sinh ở nước ngoài, 1980", `${F(1980)[2]}%`], ["sinh ở nước ngoài, 2022", `${F(2022)[2]}%`]] },
  bloc: { text: "Liên Xô và các nước vệ tinh trong Hiệp ước Warsaw. Từ tháng 6 năm 1989 đến tháng 12 năm 1991, chính quyền cộng sản của mỗi nước sụp đổ hoặc nước cộng hòa của nó tuyên bố độc lập.", facts: s => { const y = M.coverYear(s.c), b = M.lastBreak(y); return [["tách khỏi khối", `${M.leftBy(y)} of ${M.leftBy(3000)}`], ['latest', b ? `${M.nameOf(b.country)}, ${month(b.t)}` : "chưa có"]]; } },
  links: { text: "Các mắt xích của nền kinh tế toàn cầu: thương mại với Nhật Bản trong thập niên 1980, World Wide Web từ CERN (1991), NAFTA (1994), phần mềm và dịch vụ từ Ấn Độ, và việc Trung Quốc gia nhập Tổ chức Thương mại Thế giới (2001). Các hạt đỏ là hàng hóa, tiền và dữ liệu đang lưu chuyển.", facts: s => [['year', `${yearOf(M.coverYear(s.c))}`], ['NAFTA', '1994'], ['WTO', "1995; Trung Quốc gia nhập 2001"]] },
  // 9.2
  us80: { text: "48 bang liền kề, mỗi bang nổi lên với màu của ứng cử viên thắng bang đó. Kết quả đổ về từ phía đông khi các phòng phiếu đóng cửa.", facts: s => { const e = ev(s); return [['election', `${e.year}`], ["số phiếu đại cử tri", `${e.r} ${e.ev[0]}, ${e.d} ${e.ev[1]}`], ["số phiếu phổ thông", `${e.pop[0]}% đến ${e.pop[1]}%${e.third ? `; ${e.third[0]} ${e.third[1]}%` : ''}`]]; } },
  reaganStates: { text: "Các bang Reagan thắng. Năm 1980 ông thắng tất cả trừ sáu bang và DC; năm 1984, tất cả trừ Minnesota, bang quê của đối thủ Walter Mondale, và DC.", facts: s => { const e = ev(s); return [['election', `${e.year}`], ['states', `${e.states[0]}`], ["số phiếu đại cử tri", `${e.ev[0]}`]]; } },
  demStates: { text: "Các bang đối thủ thuộc Đảng Dân chủ của ông thắng: Jimmy Carter năm 1980 (Georgia, Minnesota, Maryland, West Virginia, Rhode Island, Hawaii), Walter Mondale năm 1984 (Minnesota). Mỗi người cũng thắng DC.", facts: s => { const e = ev(s); return [['election', `${e.year}`], ['candidate', e.d], ["số phiếu đại cử tri", `${e.ev[1]}`]]; } },
  taxRate: { text: "Mức thuế thu nhập liên bang cao nhất, tức mức thuế áp cho bậc thu nhập cao nhất. Kinh tế học trọng cung cho rằng giảm thuế sẽ thúc đẩy đầu tư. Các cột mốc đánh dấu hai đạo luật khi được kí.", facts: s => [['year', `${yearOf(M.reaganYear(s.c))}`], ["mức thuế cao nhất", `${M.topRate(M.reaganYear(s.c))}%`], ['laws', "ERTA 1981; Tax Reform Act 1986"]] },
  debt: { text: "Tổng nợ liên bang vào cuối mỗi năm tài khóa. Cắt giảm thuế và chi tiêu quốc phòng cao hơn, trong khi các chương trình trong nước phần lớn được giữ nguyên, dẫn đến thâm hụt lớn.", facts: s => { const y = Math.min(M.reaganYear(s.c), 1989); return [['year', `${yearOf(y)}`], ['debt', tr(M.debtAt(y))], ["thâm hụt 1980 → 1986", `${bn(M.DEFICIT.y1980)} → ${bn(M.DEFICIT.peak)}`]]; } },
  // 9.3
  europe: { text: "Châu Âu và miền tây Liên Xô. Bản đồ chạy từ cuộc bầu cử ở Ba Lan tháng 6 năm 1989 đến khi Liên Xô chấm dứt vào tháng 12 năm 1991.", facts: s => [['date', month(cy(s))]] },
  bloc89: { text: "Khối Xô viết: các nước cộng hòa Xô viết và các nước thuộc Hiệp ước Warsaw ở Đông Âu, dưới chế độ cộng sản do Moscow hậu thuẫn.", facts: s => [['date', month(cy(s))], ["vẫn trong khối", `${M.leftBy(3000) - M.leftBy(cy(s))} of ${M.leftBy(3000)}`]] },
  free: { text: "Các nước đã tách khỏi khối: chính quyền cộng sản của họ sụp đổ vào năm 1989, và các nước cộng hòa Xô viết tuyên bố độc lập trong giai đoạn 1990–1991.", facts: s => { const b = M.lastBreak(cy(s)); return [["tách khỏi khối", `${M.leftBy(cy(s))} of ${M.leftBy(3000)}`], ['latest', b ? `${M.nameOf(b.country)}: ${b.what}` : "chưa có"], ['when', b ? day(b.date) : '']]; } },
  wall: { text: "Bức tường Berlin: các đoạn bê tông có ống tròn trên đỉnh, một dải tử thần, các tháp canh và một bức tường trong, với Cổng Brandenburg bị kẹt trong dải đó (nơi Reagan nói “Hãy phá bỏ bức tường này!” năm 1987). Nó cắt Tây Berlin khỏi Đông Đức từ năm 1961; đêm 9 tháng 11 năm 1989 các cửa khẩu được mở, và trong năm 1990 nó bị phá bỏ.", facts: s => [['built', `${M.WALL.built}`], ['opened', day('1989-11-09')], ["người bị giết tại đó", `ít nhất ${M.WALL.dead}`], ['date', month(cy(s))]] },
  east: { text: "Người Đông Berlin. Sau một thông báo lộn xộn vào ngày 9 tháng 11 năm 1989, đám đông tụ tập ở các cửa khẩu cho đến khi lính gác cho họ đi qua.", facts: () => [["đêm", day('1989-11-09')]] },
  west: { text: "Người Tây Berlin, những người đón đám đông đi qua và trèo lên Bức tường.", facts: () => [["Nước Đức thống nhất", day('1990-10-03')]] },
  // 9.4
  jobsBoard: { text: "Tỉ trọng việc làm theo từng năm, từ Cục Thống kê Lao động.", facts: s => [['year', `${yearOf(ey(s))}`]] },
  mfg: { text: "Ngành chế tạo: tỉ trọng trong việc làm phi nông nghiệp (đường cong) và số việc làm (nhà máy). Tự động hóa và hàng nhập khẩu làm giảm việc làm trong nhà máy; sản lượng vẫn tiếp tục tăng.", facts: s => [['year', `${yearOf(ey(s))}`], ["tỉ trọng việc làm", `${M.lerpSeries(M.MFG, ey(s)).toFixed(1)}%`], ['jobs', mn(M.lerpSeries(M.MFG_N, ey(s)))]] },
  union: { text: "Đoàn viên công đoàn tính theo tỉ lệ lao động làm công ăn lương (chuỗi số liệu bắt đầu từ năm 1983).", facts: s => { const y = Math.max(ey(s), 1983); return [['year', `${yearOf(y)}`], ["đoàn viên công đoàn", `${M.lerpSeries(M.UNION, y).toFixed(1)}%`]]; } },
  milestones: { text: "Các cột mốc của công nghệ và thương mại.", facts: () => M.MILESTONES.map(([y, n]) => [n, `${y}`]) },
  jobs: { text: `Nhà máy chìm xuống cùng số việc làm trong ngành chế tạo; tòa tháp cao lên cùng số việc làm trong ngành dịch vụ. Mỗi hình người ở phía trước tương ứng ${M.JOBS_PER_FIGURE} triệu việc làm.`, facts: s => [['manufacturing', mn(M.lerpSeries(M.MFG_N, ey(s)))], ['services', mn(M.lerpSeries(M.SERV_N, ey(s)))]] },
  services: { text: "Việc làm trong ngành dịch vụ: bán lẻ, y tế, giáo dục, tài chính, chính phủ, phần mềm và nhiều hơn nữa. Mỗi ba triệu việc làm có một ô cửa sổ.", facts: s => [['year', `${yearOf(ey(s))}`], ['jobs', mn(M.lerpSeries(M.SERV_N, ey(s)))], ["tỉ trọng việc làm", `${M.lerpSeries(M.SERV, ey(s)).toFixed(1)}%`]] },
  // 9.5
  us: { text: "Hoa Kì sau mỗi cuộc điều tra dân số, từ 1990 đến 2020: mỗi bang nổi lên theo số ghế Hạ viện mà bang đó đã giành thêm (đỏ) hoặc mất đi (xanh dương) kể từ cuộc điều tra dân số năm 1980.", facts: s => [['census', `${M.CENSUS[Math.min(4, Math.round(M.migK(s.c)))]}`], ["số ghế đã chuyển kể từ 1980", `${M.movedBy(Math.round(M.migK(s.c)))}`]] },
  gain: { text: "Các bang tăng ghế Hạ viện: Vành đai Mặt trời ở miền Nam và miền Tây.", facts: s => { const k = Math.round(M.migK(s.c)); return ['TX', 'FL', 'CA', 'AZ', 'GA'].map(st => [st, `${M.SEATS[st][k]} ghế (${M.SEATS[st][k] - M.SEATS[st][0] >= 0 ? '+' : '−'}${Math.abs(M.SEATS[st][k] - M.SEATS[st][0])})`]); } },
  loss: { text: "Các bang mất ghế Hạ viện: vùng Đông Bắc và vùng Trung Tây công nghiệp.", facts: s => { const k = Math.round(M.migK(s.c)); return ['NY', 'PA', 'OH', 'IL', 'MI'].map(st => [st, `${M.SEATS[st][k]} ghế (−${M.SEATS[st][0] - M.SEATS[st][k]})`]); } },
  migrants: { text: "Dòng người di chuyển: dân nhập cư từ Mexico, Trung Mĩ và vùng Caribe (lên phía bắc qua biên giới và các eo biển) và từ châu Á (qua Thái Bình Dương), cùng người Mĩ chuyển từ Vành đai Rỉ sét và vùng Đông Bắc đến Vành đai Mặt trời (màu xám).", facts: () => [["sinh ở nước ngoài, 1980", `${mn(F(1980)[1])} (${F(1980)[2]}%)`], ["sinh ở nước ngoài, 2000", `${mn(F(2000)[1])} (${F(2000)[2]}%)`], ["sinh ở nước ngoài, 2022", `${mn(F(2022)[1])} (${F(2022)[2]}%)`]] },
  // 9.6
  warmap: { text: "Từ New York và Washington, nơi bị tấn công ngày 11 tháng 9 năm 2001, đến Afghanistan và Iraq.", facts: s => [['date', month(wy(s))]] },
  afghan: { text: "Cuộc chiến ở Afghanistan: từ tháng 10 năm 2001, nhằm vào al-Qaeda và chính quyền Taliban đã che chở cho nó; cuộc chiến dài nhất trong lịch sử nước Mĩ. Lực lượng lớn lên và thu nhỏ theo quân số Mĩ. Chiếc đinh ghim ở Pakistan là Abbottabad, nơi lực lượng Mĩ tiêu diệt Osama bin Laden vào tháng 5 năm 2011.", facts: () => [['began', day('2001-10-07')], ['peak', `khoảng ${n0(M.TERROR.afgPeak)} lính Mĩ (2010–11)`], ["lính Mĩ thiệt mạng", M.TERROR.afgDead], ['ended', day('2021-08-30')]] },
  iraq: { text: "Chiến tranh Iraq: cuộc xâm lược tháng 3 năm 2003 lật đổ Saddam Hussein, rồi nhiều năm nổi dậy. Lực lượng lớn lên và thu nhỏ theo quân số Mĩ.", facts: () => [['began', day('2003-03-20')], ['peak', `khoảng ${n0(M.TERROR.iraqPeak)} lính Mĩ (2007)`], ["lính Mĩ thiệt mạng", M.TERROR.iraqDead], ["lực lượng Mĩ rút đi", day('2011-12-18')]] },
  unemp: { text: "Tỉ lệ thất nghiệp, trung bình theo năm. Đại suy thoái diễn ra sau khi bong bóng nhà đất vỡ; đỉnh nhọn năm 2020 là đại dịch COVID-19. Các cột mốc đánh dấu sự sụp đổ của Lehman Brothers và tình trạng khẩn cấp quốc gia vì COVID-19.", facts: s => { const y = Math.min(Math.max(wy(s), 2000.5), 2021.5); return [['year', `${yearOf(y)}`], ['unemployment', `${M.unempAt(y).toFixed(1)}%`], ["đỉnh theo tháng", `${M.CRISIS.peak.toFixed(1)}%, ${M.CRISIS.peakMonth}`]]; } },
  // 9.7
  line: { text: "Giai đoạn 9 trên một trục thời gian: mỗi sự kiện nổi lên đúng năm của nó.", facts: s => [['year', `${yearOf(M.causeYear(s.c))}`]] },
  presidents: { text: "Các tổng thống của giai đoạn trên trục thời gian.", facts: () => M.PRESIDENTS.map(([a, b, n]) => [n, `${a}–${b}`]) },
  row0: { text: "Chính trị: bầu cử, luật pháp và vai trò của chính phủ.", facts: () => M.EVENTS.filter(e => e.row === 0).map(e => [e.name, `${e.y}`]) },
  row1: { text: "Thế giới: Chiến tranh Lạnh kết thúc và cuộc chiến chống khủng bố.", facts: () => M.EVENTS.filter(e => e.row === 1).map(e => [e.name, `${e.y}`]) },
  row2: { text: "Kinh tế và xã hội.", facts: () => M.EVENTS.filter(e => e.row === 2).map(e => [e.name, `${e.y}`]) },
  causes: { text: "Các cung mực nối nguyên nhân với hệ quả, được vẽ khi hệ quả xảy ra.", facts: () => M.EVENTS.filter(e => e.cause >= 0).map(e => [M.EVENTS[e.cause].name, `→ ${e.name}`]) },
};
