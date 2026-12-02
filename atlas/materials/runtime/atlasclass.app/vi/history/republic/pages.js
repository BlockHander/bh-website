// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, mapP } from './world.js';

const n = x => x.toLocaleString('en-US');
const mil = x => (x / 1e6).toFixed(1);
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const [jackson24, adams24, crawford24, clay24] = M.E1824;
const census = y => M.CENSUS.find(r => r[0] === y);
const turnout = y => M.TURNOUT.find(r => r[0] === y)[1];
const rail = y => n(M.RAIL.find(r => r[0] === y)[1]);
const imm = k => n(M.IMMIG[k][1]);
const alc = y => M.ALCOHOL.find(r => r[0] === y)[1];
const cot = y => n(M.COTTON.find(r => r[0] === y)[1] * 1000);
const tr = (y, c) => M.TRAVEL.find(r => r[0] === y)[1][c];

export const PAGES = [
  {
    kicker: "Giai đoạn 4", title: "Nền cộng hòa sơ khai", sub: '1800–1848',
    body: `
      <p class="lede">Từ khi Jefferson đắc cử năm 1800 đến khi chiến tranh với Mexico kết thúc năm 1848, Hoa Kì tăng từ ${M.statesIn(1800)} bang lên ${M.statesIn(1848)}, từ ${mil(M.POP[1800])} triệu dân lên ${mil(M.POP[1850])} triệu (theo cuộc điều tra dân số năm 1850), và từ một nước cộng hòa do các quý ông điều hành trở thành một nền dân chủ đại chúng cho nam giới da trắng.</p>
      <p>Hình chạy đồng hồ từ năm 1800 đến năm 1848. <b>Màu đỏ</b> là Hoa Kì: các bang nổi lên, các lãnh thổ thấp hơn. <b>Màu xanh dương</b> là Tây Ban Nha và, sau năm 1821, Mexico. Màu xám là vùng đất không thuộc riêng nước nào: Vùng Oregon, do Anh và Mĩ cùng chiếm giữ từ năm 1818, và Cộng hòa Texas, 1836–45.</p>
      <p>Ba thay đổi lớn xuyên suốt giai đoạn này, và College Board tổ chức nội dung quanh chúng:</p>
      <table class="data">
        <tr><th>khái niệm chủ chốt</th><th>điều đã thay đổi</th></tr>
        ${row(["4.1 dân chủ và văn hóa", "quyền bầu cử của mọi nam giới da trắng trưởng thành thay thế điều kiện về tài sản; các đảng đại chúng; một nền văn hóa quốc gia; phục hưng tôn giáo và các phong trào cải cách"])}
        ${row(["4.2 cách mạng thị trường", "đường sá, kênh đào, tàu hơi nước, đường sắt và nhà máy nối các nông trại với thị trường xa và làm thay đổi lao động, gia đình và vùng miền"])}
        ${row(["4.3 mở rộng lãnh thổ và chế độ nô lệ", "quốc gia trải rộng khắp lục địa, và mỗi lãnh thổ mới lại mở lại câu hỏi về chế độ nô lệ"])}
      </table>
      <p>Giai đoạn này lớn lên từ giai đoạn trước. Hiến pháp năm 1787 để ngỏ câu hỏi chính phủ liên bang nên mạnh đến đâu, và các đảng của thập niên 1790, phe Liên bang của Hamilton và phe Cộng hòa của Jefferson, chia rẽ về ngân hàng quốc gia, thuế quan, và việc nghiêng về Anh hay Pháp. Sắc lệnh Tây Bắc đã mở vùng Ohio, và các dân tộc bản địa ở đó cũng như ở miền Nam tiếp tục chống lại việc định cư. Cách mạng Haiti (1791–1804) làm giới chủ nô hoảng sợ và, do khiến nước Pháp mất một đạo quân, đã góp phần thuyết phục Napoleon bán Louisiana.</p>
      <table class="data">
        <tr><th>năm</th><th>đất được thêm</th><th>từ</th></tr>
        ${M.ACQ.slice(1).map(a => row([a.year, a.name, a.from])).join('')}
      </table>
      <p>Mở rộng không phải là lấp đầy vùng đất trống. Nó chiếm quê hương của các dân tộc bản địa, bằng hiệp ước, chiến tranh và cưỡng bức di dời, và nó mang chế độ nô lệ về phía tây cùng với bông. Đến năm 1848, những câu hỏi mà giai đoạn này giải quyết xong, ai được bầu cử, nền kinh tế sẽ lớn mạnh thế nào, quốc gia sẽ vươn xa đến đâu, đã khiến câu hỏi nó không thể giải quyết, chế độ nô lệ ở các lãnh thổ, không thể né tránh.</p>`,
    cam: { target: mapP('na', -93, 37), az: 0, el: 62, dist: 68 }, lit: 'us', look: {}, scene: 'cover',
    fig: "Hoa Kì, 1800–1848",
  },
  {
    kicker: '4.2', title: "Sự trỗi dậy của các đảng chính trị và thời đại Jefferson", sub: '1800–1815',
    body: `
      <p class="lede">Cuộc bầu cử năm 1800 chuyển quyền lực từ đảng này sang đảng kia mà không có bạo lực: phe Liên bang rời chính quyền và đảng Dân chủ-Cộng hòa của Jefferson nắm quyền. Jefferson gọi đó là một cuộc cách mạng.</p>
      <p>Jefferson và người liên danh Aaron Burr hòa nhau với 73 phiếu đại cử tri mỗi người, và Hạ viện chọn Jefferson ở lá phiếu thứ 36 vào tháng 2 năm 1801. <b>Tu chính án thứ Mười hai</b> (1804) sau đó cho đại cử tri bỏ phiếu riêng cho tổng thống và phó tổng thống.</p>
      <table class="data">
        <tr><th></th><th>Phe Liên bang</th><th>Đảng Dân chủ-Cộng hòa</th></tr>
        ${row(['leaders', "Hamilton, John Adams, John Marshall", "Jefferson, Madison, Monroe"])}
        ${row(["Hiến pháp", "diễn giải lỏng: quyền hạn hàm ý", "diễn giải chặt: quyền của các bang"])}
        ${row(['economy', "ngân hàng quốc gia, thuế quan, thương mại và chế tạo", "một nước cộng hòa nông nghiệp của những nông dân độc lập"])}
        ${row(['abroad', "gần Anh hơn", "gần Pháp hơn"])}
        ${row(['strength', "New England, thương nhân", "miền Nam và miền Tây, nông dân"])}
      </table>
      <p>Khi nắm quyền, Jefferson cắt giảm quân đội, hải quân và nợ quốc gia, bãi bỏ thuế rượu whiskey, nhưng giữ lại ngân hàng quốc gia. Phe Liên bang giữ các tòa án. Chánh án <b>John Marshall</b> (1801–35) biến Tòa án Tối cao thành người phán quyết cuối cùng về ý nghĩa của Hiến pháp và đặt luật liên bang lên trên luật bang:</p>
      <table class="data">
        <tr><th>vụ án</th><th>phán quyết</th></tr>
        ${row(["<i>Marbury v. Madison</i> (1803)", "Tòa án có thể bác bỏ một đạo luật của Quốc hội: quyền xem xét tư pháp"])}
        ${row(["<i>Fletcher v. Peck</i> (1810)", "một bang không thể hủy hợp đồng: luật bang đầu tiên bị bác bỏ"])}
        ${row(["<i>McCulloch v. Maryland</i> (1819)", "Quốc hội có thể cấp phép lập ngân hàng (quyền hạn hàm ý); một bang không được đánh thuế nó"])}
        ${row(["<i>Dartmouth College v. Woodward</i> (1819)", "điều lệ của một pháp nhân là hợp đồng mà các bang phải tôn trọng"])}
        ${row(["<i>Gibbons v. Ogden</i> (1824)", "Quốc hội, chứ không phải New York, điều tiết thương mại giữa các bang"])}
      </table>
      <p><b>Vụ mua Louisiana</b> (1803) mua khoảng ${n(M.LP.area)} dặm vuông đất từ Pháp với giá khoảng ${M.ACQ[1].price}, chưa đến ba xu một mẫu Anh. Jefferson muốn có New Orleans, cửa ngõ cho nông sản của nông dân miền Tây; Napoleon, quân đội bị đánh bại ở Haiti và chiến tranh với Anh sắp đến, đã bán tất cả. Jefferson nghi ngờ Hiến pháp có cho phép hay không nhưng vẫn mua. Đoàn Thám hiểm của <b>Lewis và Clark</b> (1804–06), được dẫn đường một phần bởi người phụ nữ Shoshone <b>Sacagawea</b>, đã vẽ bản đồ sông Missouri và sông Columbia và gặp hàng chục dân tộc bản địa: khám phá phục vụ cho việc kiểm soát. Zebulon Pike thám hiểm miền Tây Nam (1806–07).</p>
      <p>Các đảng cũng tranh cãi về chiến tranh ở châu Âu. Jefferson đánh các nước Barbary (1801–05) để bảo vệ thương mại của Mĩ. Khi Anh và Pháp bắt giữ tàu Mĩ và Anh cưỡng bức thủy thủ vào hải quân (vụ <i>Chesapeake</i>–<i>Leopard</i>, 1807), <b>Đạo luật Cấm vận</b> (tháng 12 năm 1807) của ông chặn mọi hoạt động xuất khẩu. Nó gây hại cho New England nhiều hơn nhiều so với Anh, làm phe Liên bang hồi sinh, và được thay bằng Đạo luật Cấm giao thương năm 1809 và Dự luật số 2 của Macon năm 1810.</p>`,
    cam: { target: mapP('na', -103, 42), az: 0, el: 56, dist: 56 }, lit: 'purchase', look: { lc: 1 }, scene: 'lc',
    fig: "Vụ mua đất và Đoàn Thám hiểm",
  },
  {
    kicker: '4.3', title: "Chính trị và lợi ích vùng miền", sub: "Hệ thống Mĩ và Thỏa hiệp Missouri",
    body: `
      <p class="lede">Sau Chiến tranh 1812, đảng Cộng hòa tiếp nhận phần lớn chương trình của phe Liên bang. Nhưng một kế hoạch kinh tế quốc gia giúp vùng này nhiều hơn vùng khác, và chế độ nô lệ ở miền Tây chia rẽ họ hơn hết.</p>
      <p><b>Hệ thống Mĩ</b> của Henry Clay có ba phần: một <b>biểu thuế</b> bảo hộ (Biểu thuế 1816) để che chở ngành chế tạo miền Bắc; một <b>Ngân hàng Hoa Kì thứ hai</b> (được cấp phép năm ${M.BANK2.chartered} trong ${M.BANK2.years} năm) để có đồng tiền ổn định; và các <b>công trình nội địa</b> do liên bang tài trợ, đường sá và kênh đào, để chở lương thực miền Tây sang phía đông và hàng hóa miền Đông sang phía tây. Madison đã phủ quyết Dự luật Tiền thưởng cho các công trình nội địa năm 1817 vì lí do hiến pháp, dù tiền liên bang đã xây Đường Quốc lộ.</p>
      <table class="data">
        <tr><th>vùng</th><th>kinh tế</th><th>mong muốn</th></tr>
        ${row(["Đông Bắc", "thương mại, rồi chế tạo", "thuế quan cao; ngân hàng quốc gia"])}
        ${row(["Miền Nam", "bông và các nông sản chủ lực khác để xuất khẩu", "thuế quan thấp (thuế cao làm tăng giá hàng hóa và gây trả đũa nhằm vào bông); bảo vệ chế độ nô lệ"])}
        ${row(["Miền Tây (thung lũng Ohio và xa hơn)", "ngũ cốc và gia súc để bán ra thị trường", "công trình nội địa; đất công giá rẻ; tín dụng dễ dàng"])}
      </table>
      <p>Lợi ích vùng miền có thể nặng hơn lòng trung thành quốc gia. Phe Liên bang ở New England, tức giận vì chiến tranh, họp tại <b>Hội nghị Hartford</b> (1814–15) và đề xuất các tu chính án hiến pháp để bảo vệ khu vực của mình, chẳng hạn hai phần ba số phiếu của Quốc hội để tuyên chiến hoặc kết nạp bang. Chiến tranh kết thúc đúng lúc họ báo cáo, và đảng này không bao giờ hồi phục. Chỉ còn một đảng, nhiệm kì của Monroe (1817–25) được gọi là <b>Thời đại Hòa hợp</b>: năm 1820 ông thắng ${M.E1820.monroe} trên ${M.E1820.total} phiếu đại cử tri. Cuộc khủng hoảng năm 1819, khi Ngân hàng thứ hai thu hồi các khoản vay sau cơn sốt đất, cho thấy sự hòa hợp ấy đi được bao xa.</p>
      <p>Năm 1819, Missouri xin gia nhập với tư cách bang nô lệ. Dân biểu James Tallmadge của New York đề nghị cấm nhập thêm người bị nô lệ vào Missouri và trả tự do cho những người sinh ra ở đó khi 25 tuổi. Đề nghị được Hạ viện thông qua, nơi miền Bắc đông dân hơn có nhiều ghế hơn, và thất bại ở Thượng viện, nơi mỗi bang có hai phiếu; đến cuối năm 1819 có ${M.FREE_1819.length} bang tự do và ${M.SLAVE_1819.length} bang nô lệ. <b>Thỏa hiệp Missouri</b> (1820) kết nạp <b>Maine</b> là bang tự do và <b>Missouri</b> là bang nô lệ, và cấm chế độ nô lệ ở phần còn lại của vùng đất Louisiana phía bắc vĩ tuyến <b>36°30′</b>.</p>
      <p>Thỏa hiệp giữ được cân bằng, nhưng chỉ hoãn cuộc đấu. Jefferson viết rằng vấn đề này, “như tiếng chuông báo cháy giữa đêm, đánh thức tôi và làm tôi kinh hãi,” và rằng với chế độ nô lệ “chúng ta đang nắm tai con sói, vừa không thể giữ nó, vừa không thể thả nó đi một cách an toàn.”</p>`,
    cam: { target: mapP('na', -88, 38.5), az: 0, el: 56, dist: 56 }, lit: 'line', look: { mo: 1 }, scene: 'mo',
    fig: "Thỏa hiệp Missouri, 1820–21",
  },
  {
    kicker: '4.4', title: "Nước Mĩ trên trường quốc tế", sub: "Chiến tranh 1812 và Học thuyết Monroe",
    body: `
      <p class="lede">Nước cộng hòa non trẻ cố buôn bán với một thế giới đang có chiến tranh, giành lấy lục địa, và giữ châu Âu ra khỏi Tây bán cầu. Họ đánh hòa với Anh, lấy Florida từ Tây Ban Nha, và bảo châu Âu đừng can thiệp.</p>
      <p><b>Nguyên nhân của Chiến tranh 1812.</b> Anh bắt giữ tàu Mĩ buôn bán với Pháp và cưỡng bức hàng nghìn thủy thủ Mĩ vào hải quân. Ở vùng Tây Bắc, hai anh em người Shawnee <b>Tecumseh</b> và <b>Tenskwatawa</b> (Nhà tiên tri) lập một liên minh để ngăn việc bán đất của người bản địa; người Mĩ đổ lỗi cho vũ khí của Anh, và William Henry Harrison tấn công thị trấn của họ ở <b>Tippecanoe</b> (1811). Các <b>Diều hâu Chiến tranh</b> miền Tây và miền Nam trong Quốc hội, do Henry Clay và John C. Calhoun dẫn đầu, cũng nhòm ngó Canada. Quốc hội tuyên chiến vào ${M.WAR.declared}; phe Liên bang ở New England bỏ phiếu chống.</p>
      <p><b>Cuộc chiến.</b> Các cuộc xâm lược Canada thất bại. Oliver Hazard Perry thắng trận <b>Hồ Erie</b> (1813), và Harrison thắng ở <b>sông Thames</b>, nơi Tecumseh tử trận. Ở miền Nam, Andrew Jackson đánh bại người Creek Gậy Đỏ ở <b>Horseshoe Bend</b> (1814) và lấy khoảng 23 triệu mẫu Anh từ Quốc gia Creek trong Hiệp ước Fort Jackson. Tháng 8 năm 1814 quân Anh đốt Washington, nhưng bị chặn lại ở Baltimore (<b>Pháo đài McHenry</b>, nơi Francis Scott Key viết “The Star-Spangled Banner”) và ở <b>Plattsburgh</b>. <b>Hiệp ước Ghent</b> (${M.WAR.ghent}) khôi phục biên giới trước chiến tranh. Tin tức đi chậm: Jackson thắng <b>Trận New Orleans</b> hai tuần sau đó.</p>
      <p><b>Kết quả:</b> làn sóng chủ nghĩa dân tộc; một người hùng, Jackson; sự cáo chung của phe Liên bang; ngành chế tạo khởi đầu khi thương mại bị cắt đứt; và việc Anh ngừng hỗ trợ cuộc kháng cự của người bản địa ở phía đông sông Mississippi.</p>
      <table class="data">
        <tr><th>năm</th><th>ngoại giao</th></tr>
        ${row(['1817', "Thỏa thuận Rush–Bagot: không có tàu chiến trên các Hồ Lớn"])}
        ${row(['1818', "Công ước 1818: biên giới ở vĩ tuyến 49° đến dãy Rocky; vùng Oregon do Anh và Mĩ cùng chiếm giữ"])}
        ${row(['1819', "Hiệp ước Adams–Onís: Tây Ban Nha nhượng Florida (Jackson đã xâm lược nơi này trong Chiến tranh Seminole thứ nhất, 1817–18) và một đường biên giới được vạch ra đến Thái Bình Dương"])}
        ${row(['1823', "Học thuyết Monroe"])}
      </table>
      <p>Khi các thuộc địa của Tây Ban Nha giành độc lập (Mexico năm 1821), Ngoại trưởng <b>John Quincy Adams</b> soạn thảo <b>Học thuyết Monroe</b> (tháng 12 năm 1823): châu Mĩ đóng cửa với việc châu Âu thực dân hóa mới, và Hoa Kì sẽ đứng ngoài các vấn đề của châu Âu. Khi đó chỉ hải quân Anh mới có thể thực thi nó, nhưng nó trở thành cơ sở cho những tuyên bố ảnh hưởng của Hoa Kì ở Tây bán cầu. Cùng những mục tiêu ấy thúc đẩy hành động quân sự chống các dân tộc bản địa, từ các cuộc Chiến tranh Seminole ở Florida (1817–18, 1835–42) đến việc cưỡng bức di dời, và nỗ lực mở rộng thương mại, từ Địa Trung Hải đến Trung Quốc.</p>`,
    cam: { target: mapP('na', -80.5, 37.5), az: 0, el: 52, dist: 48 }, lit: 'battles', look: { war: 1 }, scene: 'war',
    fig: "Chiến tranh 1812",
  },
  {
    kicker: '4.5', title: "Cách mạng thị trường: công nghiệp hóa", sub: "đường sá, kênh đào, đường sắt và nhà máy",
    body: `
      <p class="lede">Năm 1800, phần lớn người Mĩ tự trồng phần lớn thứ họ ăn và mặc. Đến năm 1850, đường sá, kênh đào, tàu hơi nước và đường sắt chở nông sản của họ đến các thị trường xa và mang hàng nhà máy về: một <b>cách mạng thị trường</b>.</p>
      <p><b>Các nhà kinh doanh</b> tổ chức sản xuất. Samuel Slater xây nhà máy kéo sợi chạy bằng sức nước thành công đầu tiên ở Rhode Island (1790) từ những thiết kế của Anh mà ông đã thuộc lòng. Francis Cabot Lowell và nhóm Boston Associates đặt công đoạn kéo sợi và dệt vải dưới một mái nhà ở Waltham (${M.MILL.waltham}) rồi xây thị trấn nhà máy Lowell (${M.MILL.lowell}).</p>
      <table class="data">
        <tr><th>đổi mới</th><th>ai, khi nào</th></tr>
        ${row(["máy móc dệt may", "Slater (1790); khung dệt chạy máy ở Waltham (1814)"])}
        ${row(["động cơ hơi nước", "tàu hơi nước <i>Clermont</i> của Fulton (1807); tàu hơi nước trên sông Mississippi từ 1811"])}
        ${row(["linh kiện thay thế được cho nhau", "được Eli Whitney quảng bá cho súng hỏa mai; thực hiện được ở các xưởng vũ khí liên bang tại Springfield và Harpers Ferry"])}
        ${row(["phát minh nông nghiệp", "máy gặt cơ khí của McCormick (1831); lưỡi cày thép của Deere (1837)"])}
        ${row(["điện báo", "Đường dây của Morse, Washington đến Baltimore (1844)"])}
      </table>
      <p><b>Giao thông.</b> <b>Đường Quốc lộ</b> do liên bang tài trợ đến Wheeling từ Cumberland, Maryland, năm 1818. Bang New York xây <b>Kênh Erie</b> (khánh thành ${M.ERIE.opened}): dài ${M.ERIE.miles} dặm từ Albany đến Buffalo, ${M.ERIE.locks} âu thuyền, tốn khoảng ${M.ERIE.cost}. Nó giảm chi phí vận chuyển một tấn hàng giữa Buffalo và New York từ khoảng $${M.ERIE.before} xuống khoảng $${M.ERIE.after} và biến thành phố New York thành cảng của cả nước. Các bang khác vội làm theo. Đường sắt theo sau: Baltimore and Ohio được cấp phép năm 1827, và đường ray tăng từ ${rail(1830)} dặm năm 1830 lên ${rail(1840)} năm 1840 và ${rail(1850)} năm 1850.</p>
      <table class="data">
        <tr><th>số ngày từ New York đến</th><th>1800</th><th>1830</th><th>1857</th></tr>
        ${["Charleston", "New Orleans", "Chicago"].map(c => row([c, tr(1800, c), tr(1830, c), tr(1857, c)])).join('')}
      </table>
      <p><b>Luật pháp và chính quyền</b> đã giúp sức. Các bang cấp phép cho các công ty và xây hoặc tài trợ kênh đào, đường sắt; <i>Gibbons v. Ogden</i> (1824) bác bỏ độc quyền tàu hơi nước của New York; và vụ <i>Charles River Bridge v. Warren Bridge</i> (1837) của Chánh án Taney phán rằng một điều lệ không trao độc quyền hàm ý, có lợi cho các đối thủ mới.</p>
      <p>Các tuyến đường mới chủ yếu chạy đông–tây, nên chúng nối miền Bắc và vùng Trung Tây chặt chẽ hơn so với việc nối bất kì vùng nào với miền Nam, nơi các con sông chở bông ra bờ biển. Tuy vậy, bông miền Nam nuôi các nhà máy miền Bắc, và các ngân hàng, công ty bảo hiểm và tàu thuyền miền Bắc tài trợ và chuyên chở vụ mùa: cách mạng thị trường gắn các vùng với nhau về thương mại ngay cả khi nó đặt chúng xa nhau.</p>`,
    cam: { target: [ST.east + 4.6, 0, 0.8], az: 0, el: 46, dist: 70 }, lit: 'canals', look: {}, scene: 'east',
    fig: "Cuộc cách mạng giao thông",
  },
  {
    kicker: '4.6', title: "Cách mạng thị trường: xã hội và văn hóa", sub: "lao động làm công ăn lương, tầng lớp trung lưu và gia đình",
    body: `
      <p class="lede">Cách mạng thị trường thay đổi ai làm việc, ở đâu và cho ai. Ngày càng nhiều người Mĩ kiếm tiền lương từ việc sản xuất hàng cho các thị trường xa thay vì chủ yếu sống nhờ nông trại của mình.</p>
      <p>Những công nhân nhà máy đầu tiên với số lượng lớn là các cô gái trẻ chưa chồng từ các nông trại New England: <b>các nữ công nhân nhà máy Lowell</b>. Các công ty cho họ ở nhà trọ có giờ giới nghiêm và bắt buộc đi lễ nhà thờ, và trả lương tiền mặt mà nhiều người gửi về nhà hoặc để dành. Tuần làm việc khoảng ${M.MILL.hours} giờ. Khi các công ty cắt lương và tăng tiền ăn ở, các cô gái bãi công vào ${M.MILL.strikes[0]} và ${M.MILL.strikes[1]}; năm ${M.MILL.lflra} Sarah Bagley và những người khác lập <b>Hội Cải cách Lao động Nữ Lowell</b> để kiến nghị ngày làm việc mười giờ. Đến thập niên 1840, dân nhập cư Ireland thay thế họ với mức lương thấp hơn.</p>
      <p>Sự phát triển của ngành chế tạo nâng mức sống của một số người và nới rộng khoảng cách giữa các giai tầng:</p>
      <table class="data">
        <tr><th>giai tầng</th><th>ai</th></tr>
        ${row(["một tầng lớp tinh hoa kinh doanh nhỏ và giàu có", "thương nhân, chủ nhà máy, chủ ngân hàng"])}
        ${row(["một tầng lớp trung lưu đang lớn lên", "nhân viên văn phòng, chủ cửa hàng, người làm nghề chuyên môn, thợ cả, nông dân khá giả"])}
        ${row(["một khối người nghèo lao động đông đảo", "công nhân nhà máy, lao động ngày công, thợ học việc không còn có thể lên thợ cả, nhiều người nhập cư"])}
      </table>
      <p>Công nhân tổ chức lại: các Đảng Lao động ở Philadelphia và New York (1828–29) đòi trường công miễn phí và giờ làm ngắn hơn, và trong vụ <i>Commonwealth v. Hunt</i> (1842), tòa án tối cao Massachusetts phán rằng công đoàn không phải là âm mưu bất hợp pháp.</p>
      <p><b>Di cư.</b> Số người nhập cư đến mỗi thập kỉ tăng từ ${imm(0)} trong thập niên 1820 lên ${imm(1)} trong thập niên 1830 và ${imm(2)} trong thập niên 1840, phần lớn là người Ireland và Đức, nhiều người chạy trốn nạn đói ở Ireland sau năm 1845. Hầu hết định cư ở các thành phố phía bắc; những người Công giáo trong số đó gặp phải <b>chủ nghĩa bản địa</b>, như khi một đám đông đốt tu viện Ursuline gần Boston năm 1834. Trong khi đó, người Mĩ di chuyển sang phía tây dãy Appalachia, xây các thị trấn dọc sông Ohio và Mississippi: Cincinnati, Louisville, St. Louis.</p>
      <p><b>Giới và gia đình.</b> Khi công việc có trả lương rời khỏi gia đình, một lí tưởng trung lưu về <b>những phạm vi riêng biệt</b> cho rằng nam giới thuộc về thế giới công cộng của lao động và chính trị còn phụ nữ thuộc về gia đình riêng tư, nơi họ nuôi dạy những đứa trẻ đạo đức và cộng hòa (<b>sùng bái nội trợ</b>). Những tác giả như Catharine Beecher và Lydia Maria Child (<i>The American Frugal Housewife</i>, 1829) truyền bá điều đó. Các gia đình trung lưu có ít con hơn. Lí tưởng này ít phù hợp với phụ nữ lao động, phụ nữ bị nô lệ hay phụ nữ nông trại, và một số phụ nữ dùng lời tuyên bố về uy tín đạo đức của nó để bước vào đời sống công cộng thông qua cải cách.</p>`,
    cam: { target: [ST.mill + 1.5, 1.3, 0.3], az: 14, el: 24, dist: 50 }, lit: 'workers', look: {}, scene: 'mill',
    fig: "Một nhà máy ở Lowell, cắt lớp",
  },
  {
    kicker: '4.7', title: "Dân chủ được mở rộng", sub: "từ điều kiện tài sản đến quyền bầu cử của nam giới da trắng",
    body: `
      <p class="lede">Năm 1800, phần lớn các bang chỉ cho những người đàn ông có tài sản hoặc nộp thuế được bầu cử. Đến thập niên 1840, hầu như mọi nam giới da trắng trưởng thành đều có thể, và tỉ lệ đi bầu đã tăng gấp ba. Trong cùng những năm đó, phụ nữ và hầu hết nam giới da đen tự do bị loại ra.</p>
      <p>Các bang mới ở miền Tây gia nhập Liên bang không có điều kiện về tài sản, và các bang cũ viết lại hiến pháp để bỏ điều kiện này: New York làm vậy cho nam giới da trắng vào ${M.SUFF.nyWhite}, đồng thời nâng điều kiện cho nam giới da đen lên $${M.SUFF.nyBlack} tài sản. Ở Rhode Island, nơi một hiến chương thời thuộc địa vẫn giới hạn quyền bầu cử cho chủ đất, chính quyền đối lập của Thomas Dorr (<b>Cuộc nổi dậy Dorr</b>, 1841–42) sụp đổ, nhưng nó buộc phải có một hiến pháp mới mở rộng quyền bầu cử. Virginia giữ điều kiện về tài sản đến năm 1851.</p>
      <table class="data">
        <tr><th>bị loại trừ</th><th>cách thức</th></tr>
        ${row(['women', "New Jersey, bang duy nhất từng cho phụ nữ có tài sản bầu cử, đã bãi bỏ vào " + M.SUFF.njWomen])}
        ${row(["nam giới da đen tự do", "bị cấm hoặc bị gây khó ở hầu hết các bang: New York (tài sản, 1821), Bắc Carolina (1835), Pennsylvania (" + M.SUFF.paBlack + ')'])}
        ${row(["người da đỏ, người bị nô lệ", "không phải công dân"])}
      </table>
      <p>Cử tri cũng có thêm nhiều thứ để bỏ phiếu. Đến năm 1832, mọi bang trừ Nam Carolina đều chọn đại cử tri tổng thống bằng phổ thông đầu phiếu. Tỉ lệ đi bầu của cử tri đủ điều kiện tăng từ ${turnout(1824)}% năm 1824 lên ${turnout(1828)}% năm 1828 và ${turnout(1840)}% năm 1840.</p>
      <p><b>1824 và 1828.</b> Năm 1824 có bốn ứng cử viên Dân chủ-Cộng hòa. Andrew Jackson dẫn đầu với ${jackson24[1]} phiếu đại cử tri và khoảng ${M.E1824_POP[0][1]}% số phiếu phổ thông, John Quincy Adams có ${adams24[1]}, William Crawford ${crawford24[1]} và Henry Clay ${clay24[1]}; không ai đạt ${M.E1824_MAJ} cần thiết. Hạ viện chọn trong ba người đứng đầu, mỗi bang một phiếu, và Clay, Chủ tịch Hạ viện, ủng hộ Adams, người thắng với ${adams24[2]} bang. Khi Adams chọn Clay làm ngoại trưởng, phe Jackson kêu lên “<b>thương lượng tham nhũng</b>.” Năm 1828, Jackson thắng Adams ${M.E1828[0][1]} so với ${M.E1828[1][1]}.</p>
      <p><b>Các đảng.</b> Martin Van Buren xây đảng Dân chủ thành đảng đại chúng hiện đại đầu tiên: báo chí, ủy ban địa phương, các cuộc mít tinh, và lòng trung thành được thưởng bằng chức vụ (<b>chế độ chia chiến lợi phẩm</b>, mà Jackson bênh vực như sự luân phiên chức vụ). Các đại hội đề cử toàn quốc, do Đảng Chống Hội Tam điểm tổ chức lần đầu năm 1831, thay thế việc chọn ứng cử viên bằng cuộc họp kín của Quốc hội. Những người chống Jackson lập ra <b>Đảng Whig</b> vào giữa thập niên 1830, và <b>Hệ thống Đảng thứ hai</b>, Dân chủ chống Whig, ra đời. Năm 1840, đảng Whig đánh bại đảng Dân chủ bằng chính chiêu của họ với chiến dịch “nhà gỗ và rượu táo” cho William Henry Harrison, người thắng với ${M.E1840[0][1]} phiếu đại cử tri so với ${M.E1840[1][1]}.</p>`,
    cam: { target: [ST.vote - 1.4, 1.1, 0], az: 0, el: 6, dist: 46 }, lit: 'turnout', look: {}, scene: 'vote',
    fig: "Tỉ lệ đi bầu, và các cuộc bầu cử năm 1824 và 1828",
  },
  {
    kicker: '4.8', title: "Jackson và quyền lực liên bang", sub: "Cuộc chiến Ngân hàng, tuyên bố vô hiệu luật, di dời người da đỏ",
    body: `
      <p class="lede">Andrew Jackson dùng chức tổng thống mạnh mẽ hơn bất kì tổng thống nào trước ông: để phá hủy ngân hàng quốc gia, đối đầu với Nam Carolina, và đưa các dân tộc ở đông nam sang phía tây sông Mississippi.</p>
      <table class="data">
        <tr><th></th><th>Đảng Dân chủ (Jackson, Van Buren)</th><th>Đảng Whig (Clay, Webster)</th></tr>
        ${row(["ngân hàng quốc gia", "chống: một con quái vật của đặc quyền", "ủng hộ: tiền tệ và tín dụng lành mạnh"])}
        ${row(['tariffs', 'lower', 'protective'])}
        ${row(["công trình nội địa", "do các bang làm", "do liên bang tài trợ (Hệ thống Mĩ)"])}
        ${row(["chức tổng thống", "mạnh, người bênh vực nhân dân", "yếu hơn; họ gọi Jackson là “Vua Andrew”"])}
        ${row(['strength', "nông dân nhỏ, công nhân, miền Nam và miền Tây, dân nhập cư", "giới kinh doanh, miền Bắc thương mại, những nhà cải cách theo phái Tin Lành"])}
      </table>
      <p><b>Cuộc chiến Ngân hàng.</b> Jackson phủ quyết một con đường liên bang nằm trong Kentucky (<b>Đường Maysville</b>, 1830) và, vào ${M.BANKWAR.veto}, việc gia hạn sớm giấy phép của Ngân hàng thứ hai do Nicholas Biddle điều hành, gọi nó là một độc quyền đặc quyền. Ông thắng Clay năm 1832, ${M.E1832[0][1]} phiếu đại cử tri so với ${M.E1832[1][1]}, và vào ${M.BANKWAR.removal} chuyển tiền gửi của liên bang sang các “ngân hàng cưng” của bang. Tín dụng dễ dãi nuôi cơn sốt đất; <b>Specie Circular</b> (${M.BANKWAR.specie}) của Jackson yêu cầu trả vàng hoặc bạc khi mua đất công, và <b>cuộc khủng hoảng năm ${M.BANKWAR.panic}</b> rơi vào người kế nhiệm ông, Van Buren.</p>
      <p><b>Tuyên bố vô hiệu luật.</b> <b>Biểu thuế 1828</b> (“Ghê tởm”) làm Nam Carolina tức giận. Phó Tổng thống John C. Calhoun viết nặc danh bản <i>South Carolina Exposition and Protest</i>, lập luận, như các Nghị quyết Kentucky và Virginia của Jefferson và Madison, rằng một bang có thể tuyên bố vô hiệu một đạo luật vi hiến. Vào ${M.NULL.ordinance}, Nam Carolina tuyên bố vô hiệu các biểu thuế 1828 và 1832. Jackson tuyên bố việc vô hiệu hóa là phản quốc chống lại Liên bang, và Quốc hội thông qua một <b>Dự luật Cưỡng chế</b> và <b>Biểu thuế Thỏa hiệp</b> (${M.NULL.force}) của Clay, giảm thuế suất trong mười năm. Cả hai bên đều tuyên bố thắng lợi.</p>
      <p><b>Di dời người da đỏ.</b> Dân định cư miền biên cương muốn đất của người bản địa, và người Cherokee, những người có chữ viết, báo chí và hiến pháp, từ chối rời Georgia. <b>Đạo luật Di dời Người da đỏ</b> (${M.REMOVAL_ACT.signed}) được Thượng viện thông qua với ${M.REMOVAL_ACT.senate.join('–')} và Hạ viện với ${M.REMOVAL_ACT.house.join('–')}. Trong vụ <i>Cherokee Nation v. Georgia</i> (1831), Tòa án gọi người Cherokee là một “quốc gia phụ thuộc nội địa”; trong vụ <i>Worcester v. Georgia</i> (1832), Tòa phán rằng luật của Georgia không có hiệu lực trong lãnh thổ Cherokee. Jackson không thi hành. Một thiểu số kí Hiệp ước New Echota (1835) bất chấp sự phản đối của Thủ lĩnh <b>John Ross</b>, và năm 1838–39 quân đội buộc ${M.CHEROKEE.removed} người Cherokee đi về phía tây trên <b>Con đường Nước mắt</b>; ${M.CHEROKEE.died} người chết, theo một ước tính đương thời. Người Choctaw, Creek, Chickasaw và Seminole cũng bị di dời. Một số kháng cự bằng vũ lực: người Sauk dưới quyền Black Hawk (1832), và người Seminole trong Chiến tranh Seminole thứ hai (1835–42).</p>`,
    cam: { target: mapP('jack', -86.0, 32.6), az: 0, el: 54, dist: 70 }, lit: 'routes', look: {}, scene: 'removal',
    fig: "Di dời người da đỏ và Cuộc chiến Ngân hàng",
  },
  {
    kicker: '4.9', title: "Sự phát triển của một nền văn hóa Mĩ", sub: "chủ nghĩa lãng mạn, chủ nghĩa Siêu việt, một nền văn học quốc gia",
    body: `
      <p class="lede">Người Mĩ bắt tay tạo ra một nền văn hóa riêng, và tạo ra nó từ đề tài Mĩ, hình thức châu Âu và cảm quan của các vùng miền.</p>
      <p><b>Chủ nghĩa lãng mạn</b>, từ châu Âu, đề cao cảm xúc, thiên nhiên, cá nhân và niềm tin rằng con người và xã hội có thể trở nên hoàn thiện. Ở Mĩ, nó gặp một quốc gia mới đang tìm tiếng nói của riêng mình.</p>
      <table class="data">
        <tr><th>năm</th><th>ai</th><th>tác phẩm</th></tr>
        ${M.WORKS.map(([y, who, w, note]) => row([y, who, `<i>${w}</i>: ${note}`])).join('')}
      </table>
      <p><b>Văn học.</b> Washington Irving và James Fenimore Cooper viết những truyền thuyết Mĩ và miền biên cương; từ điển của Noah Webster định ra chính tả kiểu Mĩ. Edgar Allan Poe khám phá mặt tối hơn, một dòng Gothic Mĩ. Nathaniel Hawthorne và Herman Melville nghi ngờ rằng con người có thể trở nên hoàn thiện.</p>
      <p><b>Chủ nghĩa Siêu việt.</b> Ralph Waldo Emerson (<i>Nature</i>, 1836) dạy rằng chân lí đến từ trực giác và thiên nhiên chứ không từ truyền thống, và thúc giục người Mĩ độc lập về tư tưởng và tự lực. Henry David Thoreau sống bên ao Walden và vào tù thay vì nộp thuế ủng hộ chế độ nô lệ và Chiến tranh Mexico (“Civil Disobedience,” 1849). Margaret Fuller biên tập tạp chí của họ, <i>The Dial</i>, và lập luận cho sự bình đẳng của phụ nữ. Các lí tưởng của họ nuôi dưỡng cải cách và các cộng đồng không tưởng như Brook Farm.</p>
      <p><b>Nghệ thuật và kiến trúc.</b> Thomas Cole và <b>Trường phái Sông Hudson</b> vẽ phong cảnh Mĩ như hùng vĩ và mang tính quốc gia; họa sĩ người Mĩ gốc Phi Robert Duncanson làm việc trong cùng truyền thống. Các công trình <b>Phục hưng Hy Lạp</b>, từ Ngân hàng thứ hai ở Philadelphia đến các tòa nhà quốc hội bang và nhà nông trại, gắn nước cộng hòa với nền dân chủ cổ đại.</p>
      <p><b>Những tiếng nói khác.</b> Alexis de Tocqueville, người Pháp, thấy người Mĩ bình đẳng, hay lập hội đoàn, và theo chủ nghĩa cá nhân (<i>Democracy in America</i>, 1835). Các tự thuật của người nô lệ như của Frederick Douglass nằm trong số những cuốn sách được đọc nhiều nhất thời đó. Văn hóa đại chúng gồm báo một xu và kịch minstrel, trong đó các diễn viên da trắng bôi mặt đen chế nhạo người Mĩ gốc Phi: thú giải trí quốc dân xây trên nạn phân biệt chủng tộc.</p>`,
    cam: { target: [ST.cult + 0.3, 1.1, 0], az: 0, el: 18, dist: 50 }, lit: 'books', look: {}, scene: 'culture',
    fig: "Sách, công trình và phong cảnh Mĩ",
  },
  {
    kicker: '4.10', title: "Cuộc Đại Thức tỉnh thứ hai", sub: "phục hưng và dân chủ hóa tôn giáo",
    body: `
      <p class="lede">Từ khoảng năm 1800 đến thập niên 1840, một làn sóng phục hưng Tin Lành quét qua cả nước: Đại Thức Tỉnh lần thứ hai. Phong trào dạy rằng ai cũng có thể chọn sự cứu rỗi, và sai những người đã được cứu đi hoàn thiện thế giới.</p>
      <p><b>Nguyên nhân</b>, theo cách gọi của College Board:</p>
      <table class="data">
        <tr><th>nguyên nhân</th><th>nó nuôi dưỡng phong trào phục hưng ra sao</th></tr>
        ${row(["niềm tin dân chủ và cá nhân chủ nghĩa", "nếu người bình thường có thể cai quản, thì người bình thường cũng có thể chọn được cứu rỗi mà không cần giáo sĩ uyên bác cho phép"])}
        ${row(["phản ứng trước chủ nghĩa duy lý", "chống lại lý trí lạnh lùng và thần luận của Khai sáng: tôn giáo của trái tim"])}
        ${row(["cách mạng thị trường", "thị trấn mới, lao động làm công ăn lương, và nỗi lo về rượu chè và rối loạn; tầng lớp trung lưu mới muốn có trật tự đạo đức"])}
        ${row(["sự dịch chuyển xã hội và địa lý", "những người định cư ở biên cương không có nhà thờ; người giảng đạo lưu động và các buổi họp trại đến được với họ"])}
      </table>
      <p>Ở vùng biên cương, các <b>buổi họp trại</b> thu hút cả một vùng dân cư đến nghe giảng nhiều ngày; ước tính số người dự tại <b>Cane Ridge</b>, Kentucky, năm ${M.REVIVAL.caneRidge} dao động từ ${M.REVIVAL.crowd}. Những người giảng đạo lưu động của phái Giám Lý như Peter Cartwright và các nông dân kiêm mục sư Baptist không cần bằng đại học. Phái Giám Lý tăng từ ${M.REVIVAL.meth0}% số tín đồ đi lễ ở Mỹ năm 1776 lên ${M.REVIVAL.meth1}% năm 1850.</p>
      <p>Ở các thị trấn miền tây New York, nơi có quá nhiều đợt phục hưng đến mức được gọi là <b>vùng cháy rụi</b> (burned-over district), <b>Charles Grandison Finney</b> dùng những “biện pháp mới”: ghế sám hối, họp hết đêm này sang đêm khác, phụ nữ cầu nguyện công khai. Bài giảng “Sinners Bound to Change Their Own Hearts” (1834) của ông đoạn tuyệt với giáo lý Calvin rằng Chúa đã chọn sẵn những người được cứu. Đợt phục hưng ở Rochester của ông (${M.REVIVAL.rochester}) thuyết phục được các chủ xưởng, và họ về ép công nhân sống tiết độ.</p>
      <p>Phụ nữ chiếm phần lớn người cải đạo và điều hành hầu hết các hội nhà thờ. Người Mỹ gốc Phi dựng nhà thờ riêng: <b>Giáo hội Giám Lý Tông đồ Phi châu</b> (African Methodist Episcopal) của Richard Allen trở thành một giáo phái năm ${M.REVIVAL.ame}, và những nhà giảng đạo như Jarena Lee và Harry Hosier thu hút cả thính giả da đen lẫn da trắng.</p>
      <p>Đại Thức Tỉnh cũng sinh ra những tín ngưỡng mới. Joseph Smith xuất bản Sách Mặc Môn năm ${M.REVIVAL.bookMormon} và lập ra Giáo hội Các Thánh hữu Ngày sau của Chúa Giê-su Ki-tô; bị đuổi khỏi New York, Ohio, Missouri và Illinois (nơi Smith bị giết năm 1844), người Mặc Môn theo Brigham Young đến Utah năm 1846–47. Tín đồ của William Miller trông đợi Chúa tái lâm năm 1843–44. Phái Shaker sống trong các cộng đồng độc thân. Còn niềm tin rằng người đã được cứu phải chiến đấu với tội lỗi đã khơi mào các phong trào cải cách ở trang sau.</p>`,
    cam: { target: [ST.rev + 1.4, 0.6, -0.8], az: 0, el: 34, dist: 48 }, lit: 'converts', look: {}, scene: 'revival',
    fig: "Một buổi họp trại",
  },
  {
    kicker: '4.11', title: "Thời đại cải cách", sub: "cấm rượu, bãi nô, trường học, trại tế bần, quyền phụ nữ",
    body: `
      <p class="lede">Được cảm hứng từ phong trào phục hưng và niềm tin lãng mạn vào khả năng hoàn thiện của con người, người Mỹ lập các hội tự nguyện để thay đổi hành vi cá nhân và cải tạo các thiết chế, phần lớn nằm ngoài chính quyền.</p>
      <p><b>Cấm rượu</b> là phong trào lớn nhất. Năm 1830, mỗi người Mỹ từ 15 tuổi trở lên uống khoảng ${alc(1830)} ga-lông cồn nguyên chất; Hội Cấm rượu Hoa Kỳ (1826) và sau đó là phái Washingtonian (1840), nhiều người trong đó từng nghiện rượu, thúc đẩy các lời thề kiêng rượu, và đến năm 1845 con số đó là ${alc(1845)}.</p>
      <p><b>Chống chế độ nô lệ.</b> Các bang miền Bắc đã xóa bỏ chế độ nô lệ hoặc thông qua luật giải phóng dần dần (những người bị bắt làm nô lệ cuối cùng ở New York được tự do năm 1827), nên dân số da đen tự do tăng lên, dù các bang hạn chế quyền bầu cử, học hành và cư trú của người da đen. <b>Hội Thuộc địa hóa Hoa Kỳ</b> (1816) đề nghị đưa người da đen tự do sang châu Phi (Liberia); đa số lãnh đạo da đen tự do bác bỏ. Tờ <i>Liberator</i> (1831) của <b>William Lloyd Garrison</b> đòi giải phóng ngay lập tức, và <b>Hội Chống Nô lệ Hoa Kỳ</b> (1833) tràn ngập cả nước bằng thỉnh nguyện thư và sách mỏng như <i>American Slavery As It Is</i> (1839) của Theodore Weld và chị em nhà Grimké. <b>Quy tắc bịt miệng</b> (gag rule, 1836–44) của Hạ viện cho gác lại các thỉnh nguyện chống nô lệ mà không đọc, và đám đông tấn công những người bãi nô, giết biên tập viên Elijah Lovejoy (1837). Phong trào chia rẽ năm 1840; Đảng Tự do đưa mục tiêu này vào chính trường. Số người miền Bắc chống nô lệ nhiều hơn hẳn số người bãi nô: họ phản đối việc chế độ nô lệ lan rộng, chứ không phản đối nó ở nơi nó đã có.</p>
      <table class="data">
        <tr><th>cải cách</th><th>lãnh đạo và cột mốc</th></tr>
        ${row(["trường công", "Horace Mann, thư ký đầu tiên của Hội đồng Giáo dục Massachusetts (1837): trường phổ thông do thuế nuôi"])}
        ${row(["trại tế bần và nhà tù", "các bản kiến nghị của Dorothea Dix gửi cơ quan lập pháp các bang (từ 1843) đòi lập bệnh viện cho người bệnh tâm thần; nhà tù cải huấn"])}
        ${row(["trường cho người điếc", "Thomas Gallaudet và Laurent Clerc, Hartford (1817)"])}
        ${row(["giáo dục đại học", "Oberlin (1833): nhận nữ sinh từ khi thành lập, nhận sinh viên da đen từ 1835"])}
        ${row(['utopias', "Brook Farm và Fruitlands (siêu việt luận), phái Shaker, New Harmony, Oneida (1848)"])}
      </table>
      <p><b>Quyền phụ nữ</b> mọc lên từ phong trào bãi nô, nơi phụ nữ học cách tổ chức và phát biểu rồi bị bảo là không được làm vậy. Bị cấm vào hội trường Đại hội Chống Nô lệ Thế giới ở London (1840), Lucretia Mott và Elizabeth Cady Stanton gặp nhau ở đó; cùng Mary M’Clintock và những người khác, họ triệu tập <b>Hội nghị Seneca Falls</b> (${M.SENECA.dates}). <b>Tuyên ngôn Cảm tưởng</b> (Declaration of Sentiments) của hội nghị, mô phỏng Tuyên ngôn Độc lập, khẳng định “mọi người nam và nữ sinh ra đều bình đẳng” và nêu các bất bình của phụ nữ: không có quyền bầu cử, không có tài sản khi kết hôn, không được vào hầu hết các trường đại học và nghề nghiệp. ${M.SENECA.women} phụ nữ và ${M.SENECA.men} đàn ông đã ký; yêu sách đòi quyền bầu cử được thông qua sát nút, với sự ủng hộ của Frederick Douglass. Theo thời gian, tranh luận nổi lên về việc có nên thu hẹp mục tiêu của phong trào vào phụ nữ da trắng hay không.</p>`,
    cam: { target: [ST.ref - 0.4, 0.5, 0], az: 0, el: 6, dist: 46 }, lit: 'reforms', look: {}, scene: 'reform',
    fig: "Cấm rượu và các hội cải cách",
  },
  {
    kicker: '4.12', title: "Người Mỹ gốc Phi thời đầu cộng hòa", sub: "cộng đồng, kháng cự và cuộc đấu tranh giành tự do",
    body: `
      <p class="lede">Người Mỹ gốc Phi, dù bị bắt làm nô lệ hay tự do, đã xây dựng cộng đồng và chiến lược để bảo vệ gia đình và nhân phẩm, chống lại chế độ nô lệ, và tham gia các nỗ lực chính trị nhằm chấm dứt nó.</p>
      <table class="data">
        <tr><th>điều tra dân số</th><th>nô lệ</th><th>tự do</th></tr>
        ${M.CENSUS.map(([y, f, s]) => row([y, n(s), n(f)])).join('')}
      </table>
      <p>Quốc hội cấm nhập khẩu người châu Phi bị bắt làm nô lệ từ ${M.BLACK.importBan}, nhưng dân số nô lệ vẫn tiếp tục tăng, do sinh sản tự nhiên, từ ${n(census(1800)[2])} năm 1800 lên ${n(census(1850)[2])} năm 1850. Dân số da đen tự do cũng tăng, chủ yếu ở miền Bắc và thượng Nam, khi các bang miền Bắc xóa bỏ chế độ nô lệ và một số chủ nô trả tự do cho người bị bắt làm nô lệ.</p>
      <p><b>Cộng đồng nô lệ.</b> Luật pháp không công nhận hôn nhân của người bị bắt làm nô lệ, và việc bán đi có thể chia lìa bất kỳ gia đình nào, nên họ dựng nên những mạng lưới họ hàng rộng và đặt tên con theo người thân. Họ tạo ra Cơ Đốc giáo của riêng mình, họp kín tránh xa các mục sư của chủ nô, hát những bài thánh ca về sự giải thoát; một số người, như học giả Tây Phi Omar ibn Said, vẫn giữ đạo Hồi. Ở New Orleans, người nô lệ và người da màu tự do tụ họp vào Chủ nhật ở Congo Square để buôn bán, đánh trống và nhảy múa. Kháng cự thường ngày, làm chậm công việc, phá dụng cụ, bỏ trốn, phổ biến hơn nhiều so với nổi dậy.</p>
      <p><b>Nổi dậy.</b> Ở miền Nam, phong trào chống nô lệ có tổ chức phần lớn chỉ gồm các cuộc nổi dậy của người bị bắt làm nô lệ, và tất cả đều bị dập tắt:</p>
      <table class="data">
        <tr><th>năm</th><th>cuộc nổi dậy hoặc âm mưu</th></tr>
        ${M.REVOLTS.map(([y, r]) => row([y, r])).join('')}
      </table>
      <p>Quân nổi dậy của Nat Turner giết khoảng ${M.BLACK.turnerKilled} người da trắng trước khi dân quân dẹp tan họ; Turner bị treo cổ, hàng chục người da đen bị giết để trả thù, và các bang miền Nam siết chặt luật nô lệ, cấm dạy người bị bắt làm nô lệ biết chữ, và hạn chế người da đen tự do. Trong Quốc gia Cherokee, người bị bắt làm nô lệ nổi dậy năm 1842.</p>
      <p><b>Cộng đồng tự do.</b> Người da đen tự do ở miền Bắc lập nhà thờ (Giáo hội AME; Nhà họp Người Phi ở Boston, 1806), trường học, hội tương trợ và hội văn học. Họ tự lên tiếng trên báo chí: những bức thư của thương nhân James Forten chống lại một dự luật của Pennsylvania cấm người da đen nhập cư (1813); <i>Freedom’s Journal</i> (${M.BLACK.freedomsJournal}), tờ báo đầu tiên do người da đen làm chủ; <i>Appeal</i> của David Walker (${M.BLACK.walker}), kêu gọi người bị bắt làm nô lệ chống lại; các bài diễn văn của Maria Stewart; các đại hội người da đen toàn quốc từ 1830. Đa số bác bỏ việc di dân sang châu Phi: đây là đất nước của họ. Frederick Douglass, trốn khỏi chế độ nô lệ năm 1838, trở thành tiếng nói mạnh mẽ nhất của phong trào bãi nô.</p>`,
    cam: { target: [ST.blk, 0.4, 0], az: 0, el: 6, dist: 46 }, lit: 'enslaved', look: {}, scene: 'black',
    fig: "Người Mỹ gốc Phi nô lệ và tự do, 1800–1850",
  },
  {
    kicker: '4.13', title: "Xã hội miền Nam thời đầu cộng hòa", sub: "bông, sự lan rộng của chế độ nô lệ về phía tây và bản sắc vùng miền",
    body: `
      <p class="lede">Bông làm miền Nam giàu lên, đưa chế độ nô lệ về phía tây, và làm vùng này khác biệt. Đến năm 1850 miền Nam trồng phần lớn bông của thế giới nhờ sức lao động của hơn ba triệu người bị bắt làm nô lệ.</p>
      <p><b>Máy tách hạt bông</b> của Eli Whitney (${M.SOUTH.gin}; được cấp bằng sáng chế ${M.SOUTH.patent}) kéo xơ bông khỏi hạt dính của bông xơ ngắn, loại mọc được hầu như khắp miền Nam, nhanh gấp nhiều lần làm bằng tay. Các nhà máy Anh rồi New England mua hết số bông miền Nam trồng được. Sản lượng tăng từ khoảng ${cot(1800)} kiện năm 1800 lên ${cot(1830)} năm 1830 và ${cot(1850)} năm 1850 (các chuỗi số liệu cho tổng khác nhau), và bông trở thành mặt hàng xuất khẩu hàng đầu của cả nước.</p>
      <p><b>Về phía tây, tới đất mới.</b> Thuốc lá và bông làm đất vùng Đông Nam cạn kiệt, nên các chủ nô chuyển đồn điền sang phía tây dãy Appalachia, đến <b>Vành đai Đen</b> màu mỡ của Alabama và Mississippi, thung lũng Mississippi, Louisiana, Arkansas và Texas, trên đất lấy từ các quốc gia bản địa bị cưỡng bức di dời. Họ mang người bị bắt làm nô lệ đi theo và mua thêm từ thượng Nam: <b>buôn nô lệ nội địa</b> đã cưỡng bức khoảng một triệu người từ Virginia, Maryland và hai bang Carolina xuống Deep South giữa 1790 và 1860 (ước tính khác nhau), chia lìa hàng trăm nghìn gia đình. Chế độ nô lệ lớn mạnh, thay vì tự tàn lụi như một số người lập quốc từng hy vọng.</p>
      <table class="data">
        <tr><th>người da trắng miền Nam</th><th></th></tr>
        ${row(['planters', "một tầng lớp tinh hoa nhỏ (theo một định nghĩa phổ biến, là chủ của 20 nô lệ trở lên) nắm phần lớn nô lệ và phần lớn quyền lực chính trị"])}
        ${row(["chủ nô nhỏ hơn", "nông dân có vài nô lệ"])}
        ${row(["nông dân tự canh", "đa số: không có nô lệ; trồng lương thực và một ít bông; mong có đất và nô lệ"])}
        ${row(["người da trắng nghèo", "tá điền và lao động trên đất xấu"])}
      </table>
      <p>Dù đa số người da trắng miền Nam không có nô lệ, đa số lãnh đạo miền Nam lập luận rằng chế độ nô lệ là một phần của lối sống miền Nam. Họ chuyển từ gọi nó là “điều ác cần thiết” sang bênh vực nó, cùng John C. Calhoun (${M.SOUTH.positiveGood}), như một “điều tốt tích cực” khai hóa và chăm sóc người bị bắt làm nô lệ: <b>chủ nghĩa gia trưởng</b>. Chung chủng tộc gắn người da trắng nghèo với giới chủ đồn điền.</p>
      <p>Một <b>bản sắc vùng miền riêng biệt</b> lớn lên từ việc dựa vào xuất khẩu nông sản chủ lực (bông, thuốc lá, gạo, đường): ít thành phố, nhà máy, đường sắt, trường học và người nhập cư hơn miền Bắc; một nền văn hóa trọng danh dự; các nhà thờ Phúc Âm sẽ tách khỏi anh em miền Bắc vì chế độ nô lệ năm 1844–45. Dù vậy, bông miền Nam vẫn gắn miền Nam với các nhà máy dệt, ngân hàng và vận tải biển của miền Bắc, và với nước Anh.</p>`,
    cam: { target: [ST.south - 0.4, 0.7, 0], az: 0, el: 12, dist: 48 }, lit: 'gin', look: {}, scene: 'south',
    fig: "Máy tách hạt bông; bông và chế độ nô lệ, 1800–1850",
  },
  {
    kicker: '4.14', title: "Quan hệ nhân quả ở Giai đoạn 4", sub: "cái gì gây ra cái gì, 1800–1848",
    body: `
      <p class="lede">Quan hệ nhân quả hỏi vì sao một điều xảy ra và nó dẫn đến điều gì. Ở Giai đoạn 4, ba động cơ, dân chủ, thị trường và bành trướng, liên tục kích hoạt lẫn nhau, và mỗi cái đều nuôi thêm xung đột về chế độ nô lệ.</p>
      <p>Hình vẽ xâu cả giai đoạn trên một dải. Phía trên các tổng thống, mỗi cung đi từ một nguyên nhân đến một hệ quả:</p>
      <table class="data">
        <tr><th>nguyên nhân</th><th>hệ quả</th><th>bằng cách nào</th></tr>
        ${row(["máy tách hạt bông (1793)", "Thỏa hiệp Missouri (1820)", "bông sinh lợi đưa chế độ nô lệ về phía tây; mỗi bang mới buộc phải đặt lại câu hỏi về cân bằng"])}
        ${row(["Lệnh cấm vận (1807), Chiến tranh 1812", "Các nhà máy dệt New England (Waltham, 1814)", "bị cắt hàng Anh, các thương nhân đổ vốn vào sản xuất"])}
        ${row(["Ngân hàng thứ hai được cấp phép (1816)", "Phủ quyết Ngân hàng (1832)", "phái Jackson coi đó là độc quyền đặc quyền; Chiến tranh Ngân hàng kéo theo"])}
        ${row(["Thông tư Tiền kim loại (1836)", "Cuộc khủng hoảng năm 1837", "đòi vàng bạc để mua đất làm thắt chặt tín dụng sau cơn bùng nổ đầu cơ"])}
        ${row(["Cane Ridge và các đợt phục hưng (1801–)", "Hội Chống Nô lệ (1833)", "Đại Thức Tỉnh lần thứ hai biến chế độ nô lệ thành một tội lỗi phải chống ngay bây giờ"])}
        ${row(["Thuế quan Ghê tởm (1828)", "sự vô hiệu hóa (1832)", "giới chủ đồn điền Nam Carolina coi thuế quan là khoản thuế đánh vào họ để làm lợi cho miền Bắc"])}
        ${row(["Đạo luật Di dời Người da đỏ (1830)", "Con đường Nước mắt (1838)", "nhu cầu đất và bông của người định cư, và việc Jackson từ chối thi hành phán quyết <i>Worcester</i>"])}
        ${row(["phụ nữ bị cấm vào hội trường ở London (1840)", "Seneca Falls (1848)", "phong trào bãi nô dạy phụ nữ cách tổ chức và cho họ thấy chính họ bị loại trừ"])}
      </table>
      <p><b>Nguyên nhân dài hạn.</b> Cách mạng thị trường nối liền miền Bắc và Trung Tây và tạo nên một tầng lớp trung lưu miền Bắc mà các giá trị của họ, tiết độ, học hành, lao động tự do, thúc đẩy cải cách. Bông trói buộc miền Nam vào chế độ nô lệ và vào thị trường thế giới. Quyền bầu cử mở rộng cho nam giới da trắng biến các đảng thành con đường đến quyền lực, và các đảng cố giữ chế độ nô lệ ra khỏi chương trình nghị sự; quy tắc bịt miệng cho thấy việc đó khó đến mức nào.</p>
      <p><b>Thay đổi và liên tục.</b> Cái thay đổi: quy mô quốc gia, lá phiếu, nền kinh tế, tôn giáo. Cái tiếp diễn: việc loại phụ nữ, người da đen và người Mỹ bản địa khỏi nền dân chủ; chế độ nô lệ, nay lớn hơn và sinh lợi hơn; và cuộc tranh cãi bắt đầu từ thập niên 1790 về quyền lực liên bang, từ Ngân hàng đến sự vô hiệu hóa.</p>
      <p><b>Sang Giai đoạn 5.</b> Texas bị sáp nhập năm 1845; chiến tranh với Mexico (1846–48) thêm vào Vùng nhượng Mexico. Câu hỏi liệu chế độ nô lệ có theo lá cờ vào vùng đất đó hay không, câu hỏi mà Thỏa hiệp Missouri chỉ mới hoãn lại, đã phá vỡ Hệ thống Đảng thứ hai và dẫn đến Nội chiến.</p>`,
    cam: { target: [ST.cause - 1.8, 0.3, -2.6], az: 0, el: 64, dist: 80 }, lit: 'events', look: {}, scene: 'cause',
    fig: "Giai đoạn 4: nguyên nhân và hệ quả",
  },
];

const yr = y => `${Math.floor(y)}`;
export const PLATES = {
  naland: { text: "Bắc Mỹ ngoài Hoa Kỳ: Bắc Mỹ thuộc Anh ở phía bắc (màu xanh trong chiến tranh), Tây Ban Nha rồi Mexico ở phía nam và tây.", facts: () => [] },
  us: { text: "Hoa Kỳ: các bang nổi cao, các lãnh thổ thấp hơn. Nước Mỹ lớn lên bằng mua bán, hiệp ước, sáp nhập và chinh phục.", facts: s => { const y = M.coverYear(s.still ? M.STILL.cover : s.c); return [['year', yr(y)], ['states', `${M.statesIn(y)}`], ["phần thêm mới nhất", M.lastAcq(y).name]]; } },
  purchase: { text: "Vụ mua Louisiana, 1803: nửa phía tây của lưu vực Mississippi, mua từ Pháp. Nó làm quốc gia rộng gần gấp đôi.", facts: () => [['area', `${n(M.LP.area)} dặm vuông`], ['price', M.ACQ[1].price], ["mỗi mẫu Anh", `${M.LP_ACRE.toFixed(1)}¢`]] },
  spain: { text: "Đế quốc Tây Ban Nha ở Bắc Mỹ, độc lập thành Mexico từ 1821. Hoa Kỳ lấy Florida từ Tây Ban Nha (1819), và Texas (1845) cùng Vùng nhượng Mexico (1848) từ Mexico.", facts: () => [["Mexico độc lập", '1821']] },
  third: { text: "Vùng đất không quốc gia nào độc chiếm: Vùng Oregon, do Hoa Kỳ và Anh cùng chiếm giữ theo Công ước 1818 cho đến Hiệp ước Oregon 1846; và Cộng hòa Texas, 1836–45.", facts: () => [["Oregon được chia tại", '49°, 1846'], ["Sáp nhập Texas", '1845']] },
  lewis: { text: "Đoàn Thám hiểm (Corps of Discovery), do Meriwether Lewis và William Clark dẫn đầu: ngược sông Missouri, vượt dãy Rocky, xuôi sông Columbia ra Thái Bình Dương, rồi quay về.", facts: s => [['now', M.lcStep(s.still ? M.STILL.lc : s.c)], ['out', "Tháng 5 năm 1804"], ['back', "Tháng 9 năm 1806"]] },
  free: { text: "Các bang tự do, và phần đất Mua Louisiana cấm chế độ nô lệ ở phía bắc vĩ tuyến 36°30′ (trừ Missouri).", facts: s => [["các bang tự do", `${M.moCount(s.still ? M.STILL.mo : s.c).free}`]] },
  slave: { text: "Các bang nô lệ, trong đó có Missouri từ 1821, và phần đất Mua Louisiana ở phía nam vĩ tuyến 36°30′ (Lãnh thổ Arkansas).", facts: s => [["các bang nô lệ", `${M.moCount(s.still ? M.STILL.mo : s.c).slave}`]] },
  line: { text: "Ranh giới Thỏa hiệp Missouri: cấm chế độ nô lệ ở đất Mua Louisiana phía bắc vĩ tuyến 36°30′, trừ Missouri. Nó có hiệu lực cho đến Đạo luật Kansas–Nebraska năm 1854.", facts: s => { const c = M.moCount(s.still ? M.STILL.mo : s.c); return [['now', M.moStep(s.still ? M.STILL.mo : s.c)], ["tự do · nô lệ", `${c.free} · ${c.slave}`]]; } },
  senate: { text: "Cán cân Thượng viện: năm 1819 Liên bang có số bang nô lệ bằng số bang tự do, nên miền Nam có thể chặn ở Thượng viện những gì miền Bắc đông dân hơn thông qua ở Hạ viện. Việc Maine gia nhập làm bang tự do cho phép Missouri vào làm bang nô lệ mà vẫn giữ được cân bằng.", facts: s => { const c = M.moCount(s.still ? M.STILL.mo : s.c); return [["các bang tự do", `${c.free}`], ["các bang nô lệ", `${c.slave}`], ['senators', `${c.free * M.SENATORS} · ${c.slave * M.SENATORS}`]]; } },
  canada: { text: "Bắc Mỹ thuộc Anh (Thượng và Hạ Canada): các cuộc xâm lược của Mỹ năm 1812–13 thất bại.", facts: () => [] },
  battles: { text: "Các trận đánh trong Chiến tranh 1812, sáng lên khi chiến tranh lan tới: đỏ nơi người Mỹ thắng, xanh nơi người Anh thắng.", facts: s => { const y = M.warYear(s.still ? M.STILL.war : s.c), b = M.BATTLES.filter(r => r[0] <= y).pop(); return [['date', M.fmtMonth(y)], ['latest', b ? b[1] : "Tippecanoe, tháng 11 năm 1811"]]; } },
  fleet: { text: "Hạm đội Anh năm 1814: ngược vịnh Chesapeake để đốt Washington và tấn công Baltimore, rồi đến vùng vịnh, nơi Jackson chặn đạo quân đổ bộ phía dưới New Orleans.", facts: () => [["Washington bị đốt", "24 tháng 8 năm 1814"], ["New Orleans", "8 tháng 1 năm 1815"]] },
  eastland: { text: "Miền đông Hoa Kỳ, từ Đại Tây Dương đến sông Mississippi.", facts: () => [] },
  roads: { text: "Đường Quốc gia (National Road), khởi công tại Cumberland, Maryland, năm 1811: do liên bang tài trợ, tới Wheeling trên sông Ohio năm 1818 và tiếp tục xuyên Ohio.", facts: s => [['year', yr(M.eastYear(s.still ? M.STILL.east : s.c))]] },
  canals: { text: "Kênh đào: kênh Erie (1825) nối Ngũ Đại Hồ với sông Hudson và thành phố New York; Ohio và Pennsylvania xây kênh riêng để cạnh tranh.", facts: () => [["Kênh Erie", `${M.ERIE.miles} dặm, ${M.ERIE.locks} cửa cống`], ["cước mỗi tấn hàng", `$${M.ERIE.before} → khoảng $${M.ERIE.after}`]] },
  rails: { text: "Đường sắt: Baltimore và Ohio (cấp phép 1827) và Charleston và Hamburg (136 dặm, 1833) nằm trong số những tuyến đầu tiên.", facts: () => M.RAIL.map(([y, mi]) => [`${y}`, `${n(mi)} mi`]) },
  wire: { text: "Đường dây điện báo của Morse từ Washington đến Baltimore, 1844: tin tức nay đi nhanh hơn con người.", facts: () => [["thông điệp đầu tiên", "24 tháng 5 năm 1844"]] },
  steam: { text: "Tàu hơi nước: tàu Clermont của Robert Fulton chạy từ New York ngược sông Hudson đến Albany năm 1807, và từ 1811 tàu hơi nước chạy lên xuống sông Ohio và Mississippi, chở nông sản miền tây xuôi dòng và hàng hóa ngược dòng trở lại.", facts: () => M.RIVERS.map(([r, y]) => [r, `from ${y}`]) },
  cities: { text: "Các thành phố trên tuyến đường. New York, ở cửa ngõ thương mại của kênh Erie, trở thành cảng lớn nhất nước; Chicago, Cincinnati và Buffalo lớn lên nhờ giao thương miền tây.", facts: () => [["New York → Chicago, 1800", `${tr(1800, "Chicago")} days`], ['1830', `${tr(1830, "Chicago")} days`], ['1857', `${tr(1857, "Chicago")} days`]] },
  railboard: { text: "Dặm đường sắt đang hoạt động.", facts: () => M.RAIL.map(([y, mi]) => [`${y}`, `${n(mi)} mi`]) },
  river: { text: "Thác sông Merrimack, được dẫn qua các kênh đến nhà máy: Lowell chạy bằng sức nước.", facts: () => [] },
  mill: { text: "Một nhà máy Lowell: gạch, bốn tầng trở lên, mọi công đoạn từ bông thô đến vải dưới một mái nhà, hệ thống Waltham–Lowell.", facts: () => [["Waltham", `${M.MILL.waltham}`], ["Các nhà máy đầu tiên của Lowell", `${M.MILL.lowell}`]] },
  wheel: { text: "Bánh xe nước quay một trục đứng và một trục truyền ở mỗi tầng; dây da truyền sức xuống mọi máy.", facts: () => [] },
  looms: { text: "Máy chải chải bông, máy kéo sợi xe thành chỉ, và khung dệt cơ giới dệt thành vải.", facts: () => [] },
  goods: { text: "Bông vào, vải ra: các kiện bông miền Nam do nô lệ trồng vào ở tầng trệt, và các súc vải thành phẩm rời từ trên cùng. Các nhà máy gắn công nhân làm thuê của New England với nô lệ của miền Nam.", facts: s => [['now', M.millStep(s.still ? M.STILL.mill : s.c)]] },
  boarding: { text: "Nhà trọ của công ty: các cô gái sống theo luật của người quản lý, có giờ giới nghiêm và đi lễ nhà thờ vào Chủ nhật.", facts: () => [] },
  workers: { text: "Các nữ công nhân nhà máy: trẻ, chưa chồng, từ các nông trại New England, đi làm lấy lương vài năm.", facts: s => [['now', M.millStep(s.still ? M.STILL.mill : s.c)], ["tuần làm việc", `khoảng ${M.MILL.hours} giờ`], ["bãi công (turn-out)", M.MILL.strikes.join(', ')]] },
  immig: { text: "Người nhập cư theo thập niên: phần lớn đến các thành phố miền Bắc, nhất là người Ireland và người Đức.", facts: () => M.IMMIG.map(([d, v]) => [d, n(v)]) },
  turnout: { text: "Tỷ lệ cử tri đi bầu trong các cuộc bầu cử tổng thống: việc bỏ điều kiện tài sản, dân chọn đại cử tri và cạnh tranh giữa các đảng đã đẩy nó lên.", facts: () => M.TURNOUT.map(([y, p]) => [`${y}`, `${p}%`]) },
  ev: { text: "Phiếu đại cử tri. Năm 1824 không ai đạt đa số; năm 1828 Jackson thắng dễ dàng.", facts: () => [...M.E1824.map(([who, v]) => [`1824 ${who}`, `${v}`]), ...M.E1828.map(([who, v]) => [`1828 ${who}`, `${v}`])] },
  house: { text: "Cuộc bầu cử tại Hạ viện tháng 2 năm 1825: mỗi đoàn đại biểu bang bỏ một phiếu cho một trong ba người dẫn đầu.", facts: () => M.E1824.slice(0, 3).map(([who, , st]) => [who, `${st} states`]) },
  southland: { text: "Miền Đông Nam và vùng đất phía tây sông Mississippi, khoảng năm 1830.", facts: () => [] },
  nations: { text: "Quê hương của năm quốc gia miền đông nam khoảng năm 1830 (xấp xỉ). Mỗi vùng chìm xuống khi hiệp ước của họ được ký và người dân bị di dời.", facts: () => M.NATIONS.map(x => [x.name, `${x.treaty[1]}, ${x.treaty[0]}`]) },
  territory: { text: "Lãnh thổ Da đỏ: vùng đất phía tây Arkansas dành cho các quốc gia bị di dời, phần lớn là Oklahoma ngày nay.", facts: () => [] },
  routes: { text: "Các tuyến đường về phía tây, bằng bộ và đường sông. Quân đội hộ tống hầu hết các đoàn; hàng nghìn người chết vì giá rét, bệnh tật và đói.", facts: s => { const y = M.remYear(s.still ? M.STILL.removal : s.c); const on = M.NATIONS.filter(x => y >= x.go[0] && y <= x.go[1] + 0.6).map(x => x.name); return [['year', yr(y)], ["đang di chuyển", on.join(', ') || '—'], ["người Cherokee bị di dời", M.CHEROKEE.removed], ["người Cherokee chết", M.CHEROKEE.died]]; } },
  nullify: { text: "Đại hội Nam Carolina tuyên bố thuế quan 1828 và 1832 vô hiệu trong bang. Jackson đáp bằng một tuyên bố và Đạo luật Cưỡng chế (Force Bill); Thuế quan Thỏa hiệp 1833 của Clay hạ mức thuế, và bang rút lại sắc lệnh của mình.", facts: () => [['ordinance', M.NULL.ordinance], ["Tuyên bố của Jackson", M.NULL.proclamation], ["Đạo luật Cưỡng chế", M.NULL.force], ["Thuế quan Thỏa hiệp", `${M.NULL.compromise}`]] },
  bank: { text: "Ngân hàng thứ hai của Hoa Kỳ, trong ngôi đền kiểu Hy Lạp ở Philadelphia. Jackson phủ quyết việc gia hạn đặc quyền và chuyển tiền gửi của chính phủ sang các “ngân hàng cưng” của bang.", facts: () => [['veto', M.BANKWAR.veto], ["tiền gửi bị rút", `${M.BANKWAR.removal}`], ["đặc quyền hết hạn", `${M.BANK2.expired}`]] },
  books: { text: "Sách Mỹ, mỗi cuốn nổi lên vào năm của nó: một nền văn học Mỹ về những đề tài Mỹ.", facts: s => { const y = M.cultYear(s.still ? M.STILL.culture : s.c), w = M.WORKS.filter(r => r[0] <= y).pop(); return [['year', yr(y)], ['latest', w ? `${w[1]}, ${w[2]}` : '—']]; } },
  portico: { text: "Phục hưng Hy Lạp: cột và đầu hồi cho ngân hàng, tòa nhà quốc hội, nhà thờ và nhà ở, nền cộng hòa khoác áo Athens.", facts: () => [] },
  easel: { text: "Một phong cảnh Trường phái Sông Hudson: núi, một dòng sông uốn khúc, ánh sáng, vùng hoang dã Mỹ như báu vật quốc gia. Dòng sông uốn như trong tác phẩm The Oxbow (1836) của Thomas Cole.", facts: () => [["họa sĩ hàng đầu", "Thomas Cole"]] },
  stand: { text: "Bục giảng đạo và, bên dưới, ghế sám hối (ghế của người thống hối), nơi tội nhân bước lên cầu nguyện xin cứu rỗi trước mặt mọi người.", facts: () => [] },
  tents: { text: "Các gia đình cắm trại vài ngày: buổi họp trại cũng là sự kiện xã hội lớn nhất của một năm ở biên cương.", facts: () => [] },
  crowd: { text: "Đám đông ở một buổi họp trại: nam và nữ, da đen và da trắng, dù thường ngồi riêng.", facts: () => [["Cane Ridge, 1801", M.REVIVAL.crowd]] },
  converts: { text: "Những người cải đạo bước lên: trong thần học mới, mỗi người có thể chọn sự cứu rỗi.", facts: () => [] },
  meth: { text: "Tỷ lệ phái Giám Lý trong số tín đồ tôn giáo Mỹ: giáo phái của những người giảng đạo lưu động và các buổi họp trại.", facts: () => [['1776', `${M.REVIVAL.meth0}%`], ['1850', `${M.REVIVAL.meth1}%`]] },
  alcohol: { text: "Ga-lông cồn nguyên chất mỗi năm trên đầu người Mỹ từ 15 tuổi trở lên (ước tính của Rorabaugh): cao đến năm 1830, rồi giảm nhanh khi phong trào cấm rượu lan rộng.", facts: s => { const y = M.refYear(s.still ? M.STILL.reform : s.c); return [['year', yr(y)], ['gallons', M.alcohol(y).toFixed(1)]]; } },
  reforms: { text: "Các hội cải cách và sự nghiệp, mỗi lá cờ ở năm thành lập.", facts: () => M.REFORMS.map(([y, r]) => [r, `${y}`]) },
  enslaved: { text: "Số người bị bắt làm nô lệ theo điều tra dân số: tăng hơn gấp ba từ 1800 đến 1850.", facts: () => M.CENSUS.map(([y, , s]) => [`${y}`, n(s)]) },
  freeb: { text: "Số người Mỹ gốc Phi tự do theo điều tra dân số.", facts: () => M.CENSUS.map(([y, f]) => [`${y}`, n(f)]) },
  revolts: { text: "Các cuộc nổi dậy và âm mưu của người bị bắt làm nô lệ. Mỗi cuộc đều bị dập tắt, và mỗi cuộc đều kéo theo luật nô lệ khắc nghiệt hơn. Đường kẻ đánh dấu năm 1808, khi lệnh cấm nhập khẩu người châu Phi bị bắt làm nô lệ của Quốc hội có hiệu lực: sau đó dân số nô lệ tăng do sinh sản tự nhiên.", facts: () => [...M.REVOLTS.map(([y, r]) => [`${y}`, r]), ["cấm nhập khẩu", `${M.BLACK.importBan}`]] },
  gin: { text: "Máy tách hạt bông: một trục tròn có răng dây thép quay qua các khe của tấm lưới, kéo sợi bông qua; hạt quá to không lọt. Một trục chổi gạt xơ bông khỏi các răng.", facts: () => [['invented', `${M.SOUTH.gin}`], ['patented', `${M.SOUTH.patent}`]] },
  cotton: { text: "Bông trồng ở Hoa Kỳ, tính bằng kiện.", facts: () => M.COTTON.map(([y, b]) => [`${y}`, n(b * 1000)]) },
  slavecurve: { text: "Người bị bắt làm nô lệ ở Hoa Kỳ, theo điều tra dân số.", facts: () => M.CENSUS.map(([y, , s]) => [`${y}`, n(s)]) },
  pres: { text: "Các tổng thống, 1801–1849: đỏ là đảng Cộng hòa Jefferson và đảng Dân chủ của Jackson; xanh là John Quincy Adams và đảng Whig (Tyler bị khai trừ khỏi đảng năm 1841).", facts: () => M.PRES.map(([a, b, who]) => [who, `${a}–${b}`]) },
  events: { text: "Mỗi cung đi từ một nguyên nhân (xanh) đến một hệ quả (đỏ), được vẽ khi năm trôi qua hệ quả.", facts: s => { const y = M.causeYear(s.still ? M.STILL.cause : s.c); return [['year', yr(y)], ...M.CHAINS.filter(r => r[2] <= y).map(r => [r[1], r[3]])]; } },
};
