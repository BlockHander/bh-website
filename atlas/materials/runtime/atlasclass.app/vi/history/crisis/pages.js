// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US');
const yr = y => Math.floor(y);
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const [CL, NO, TH] = M.ESTATES;
const rev = s => M.REV.find(e => e.short === s);
const war = k => M.WARS[k];
const N = M.NAPOLEON, H = M.HAITI, VI = M.VIENNA, SD = M.SAINT_DOMINGUE;
// the empire's map, in world units (europe map, 28 wide at ST.empire / ST.vienna): for the cameras
const geo = (X, lon, lat) => [X + (lon - 18) * 0.4667, 0, -(lat - 48.5) * 0.6975];
const gainOf = k => M.GAINS.find(g => g.key === k);
const minard = `about ${n(M.MARCH.out)}`;

export const PAGES = [
  {
    kicker: "Chủ đề 5", title: "Xung đột, khủng hoảng và phản ứng", sub: "vào cuối thế kỷ 18, c. 1648–1815",
    body: `
      <p class="lede">Trong một thế kỷ sau Hòa ước Westphalia (${M.PERIOD.from}), các cường quốc châu Âu đánh nhau vì quyền kế vị, biên giới và thương mại, và cái giá của những cuộc chiến ấy làm căng thẳng ngay cả những vương quốc giàu nhất. Năm 1789, sự căng thẳng làm nước Pháp đổ vỡ: một chế độ quân chủ phá sản triệu tập các đẳng cấp của mình, và Cách mạng Pháp đặt mục tiêu làm lại chính quyền, xã hội và tôn giáo theo các nguyên tắc của thời Khai sáng. Napoléon Bonaparte sau đó đã mang các ý tưởng của nó, cùng sự cai trị của Pháp, đi khắp phần lớn lục địa, cho đến khi một liên minh các cường quốc châu Âu đánh bại ông và họp tại Wien để lắp ráp lại trật tự cũ.</p>
      <p>Đơn vị này có bốn ý tưởng lớn. Thứ nhất, <b>sự cạnh tranh thương mại và đế quốc</b>, nhất là giữa Anh và Pháp, thúc đẩy một loạt cuộc chiến tranh thế giới diễn ra ở châu Âu và các thuộc địa, từ đó nước Anh nổi lên như cường quốc lớn nhất châu Âu. Thứ hai, <b>Cách mạng Pháp</b> đặt ra một thách thức căn bản đối với trật tự chính trị và xã hội của châu Âu: nó xóa bỏ đặc quyền cha truyền con nối, quốc hữu hóa giáo hội, xử tử một vị vua và dựng lên những đạo quân quần chúng. Thứ ba, <b>Napoléon</b>, tuyên bố bảo vệ các lý tưởng của Cách mạng, áp đặt sự kiểm soát của Pháp lên phần lớn châu Âu, điều mà theo thời gian đã khơi dậy sự kháng cự mang tính dân tộc. Thứ tư, thời đại ấy tự sinh ra những <b>phản ứng</b> của riêng nó: chủ nghĩa bảo thủ, sự phục hồi của Đại hội Wien, và thách thức của chủ nghĩa lãng mạn đối với lý trí thời Khai sáng.</p>
      <p>Hình vẽ là châu Âu từng năm từ ${M.EMP.y0} đến Waterloo: ${red('red')} nước Pháp và các vùng đất sáp nhập vào nó, do Paris cai trị; ${blue('blue')} các quốc gia phụ thuộc mà nó lập ra (các nước cộng hòa chị em, các vương quốc dưới quyền anh em và các thống chế của Napoléon, Liên bang sông Rhein, Đại công quốc Warszawa); xám là các quốc gia bị ràng buộc với Pháp như đồng minh sau thất bại. Biên giới ngày nay thay cho biên giới xưa: một sơ đồ về ai nắm giữ gì vào lúc nào.</p>
      <table class="data">
        <tr><th>chủ đề</th><th></th></tr>
        <tr><td>5.1</td><td>Đặt các quốc gia thế kỷ 18 vào bối cảnh</td></tr>
        <tr><td>5.2</td><td>Sự trỗi dậy của các thị trường toàn cầu</td></tr>
        <tr><td>5.3</td><td>Sự thăng tiến của nước Anh</td></tr>
        <tr><td>5.4</td><td>Cách mạng Pháp</td></tr>
        <tr><td>5.5</td><td>Tác động của Cách mạng Pháp</td></tr>
        <tr><td>5.6</td><td>Sự trỗi dậy, thống trị và thất bại của Napoléon</td></tr>
        <tr><td>5.7</td><td>Đại hội Wien</td></tr>
        <tr><td>5.8</td><td>Chủ nghĩa lãng mạn</td></tr>
        <tr><td>5.9</td><td>Sự liên tục và thay đổi trong các quốc gia thế kỷ 18</td></tr>
      </table>
      <p>Đơn vị 5 chiếm ${M.PERIOD.examShare} của kỳ thi AP.</p>
`,
    cam: { target: geo(ST.empire, 10, 47.5), az: 0, el: 62, dist: 50 }, lit: 'empire', look: { nap: 0 }, scene: 'empire',
    fig: "Châu Âu của Napoléon, 1789–1815",
  },
  {
    kicker: '5.1', title: "Đặt các quốc gia thế kỷ 18 vào bối cảnh", sub: "chiến tranh, nợ nần và một xã hội các đẳng cấp",
    body: `
      <p class="lede">Các cuộc khủng hoảng cuối những năm 1700 nảy sinh từ hệ thống các quốc gia châu Âu được dựng nên sau ${M.PERIOD.from}. Các quốc gia có chủ quyền, mỗi nước không phải trả lời trước quyền lực nào cao hơn, cạnh tranh nhau về lãnh thổ, thương mại và uy tín; <b>cán cân quyền lực</b> có nghĩa là khi một nước trở nên quá mạnh, các nước khác liên kết chống lại nó. Theo kịp cuộc cạnh tranh ấy đồng nghĩa với những đạo quân và hạm đội ngày càng lớn, và những món nợ ngày càng lớn.</p>
      <p><b>Hai mô hình chủ quyền.</b> Các vị vua chuyên chế như Louis XIV của Pháp tuyên bố cai trị theo quyền thiêng liêng, không cần sự đồng ý của nghị viện, và xây dựng quân đội thường trực cùng bộ máy quan liêu để làm điều đó. Ngược lại, ở Anh và Cộng hòa Hà Lan, chính quyền lập hiến trao cho nghị viện hay các đẳng cấp quyền kiểm soát thuế, điều làm yên lòng người cho vay và nhờ đó các nước này vay được với giá rẻ. Những nhà chuyên chế khai sáng, như Friedrich II của Phổ, Ekaterina II của Nga và Joseph II của Áo, áp dụng các cải cách mà các triết gia (philosophes) thúc giục trong khi vẫn giữ nguyên quyền lực của mình.</p>
      <p><b>Những cuộc chiến không dứt.</b> Các cường quốc đánh nhau để quyết định ai sẽ thừa kế ngai vàng (Tây Ban Nha năm 1701, Áo năm 1740), vì thuộc địa và thương mại, và vì Ba Lan, mà Nga, Phổ và Áo đã chia cắt đến biến mất vào các năm 1772, 1793 và 1795. Những cuộc chiến giữa Anh và Pháp, diễn ra trên nhiều lục địa, là tốn kém nhất (5.2, 5.3).</p>
      <p><b>Xã hội của chế độ cũ.</b> Phần lớn châu Âu vẫn được tổ chức thành một <b>xã hội các đẳng cấp</b>: con người thuộc về những đẳng cấp được pháp luật xác định ngay từ khi sinh ra, với quyền và nghĩa vụ khác nhau. Ở Pháp, giới giáo sĩ lập nên Đẳng cấp thứ nhất và giới quý tộc là Đẳng cấp thứ hai; mọi người còn lại, từ các chủ ngân hàng giàu có đến những người lao động không có đất, hợp thành Đẳng cấp thứ ba. Hai đẳng cấp đầu phần lớn được miễn loại thuế trực thu chính là taille, loại thuế đè lên Đẳng cấp thứ ba, nhất là nông dân, những người còn phải nộp các khoản cho lãnh chúa và thuế thập phân cho giáo hội.</p>
      <table class="data">
        <tr><th>Pháp, khoảng 1789 (ước tính)</th><th>tỷ lệ dân số</th><th>tỷ lệ đất đai</th><th>đại biểu năm 1789</th></tr>
        ${M.ESTATES.map(e => `<tr><td>${e.name} (${e.who.split(':')[0]})</td><td>khoảng ${e.pop}%</td><td>khoảng ${e.land}%</td><td>khoảng ${e.deputies}</td></tr>`).join('')}
      </table>
      <p>Nước Pháp có khoảng ${M.FRANCE_POP} triệu dân. Số liệu của các nhà sử học về các đẳng cấp khác nhau, nhưng mọi ước tính đều cho thấy một thiểu số đặc quyền rất nhỏ nắm giữ một phần lớn đất đai và nhiều quyền lực.</p>
      <p><b>Những ý tưởng mới và những áp lực mới.</b> Các nhà văn thời Khai sáng đặt nghi vấn về đặc quyền, quyền thiêng liêng và uy quyền của giáo hội, và một công chúng đọc sách ngày càng đông trong các salon, quán cà phê và báo chí tranh luận về những ý tưởng ấy. Một giai cấp tư sản thịnh vượng bực bội vì bị gạt khỏi những danh vị và chức tước dành riêng cho quý tộc. Trong khi đó dân số tăng đẩy giá lương thực lên. Những áp lực dài hạn này, cùng với cuộc khủng hoảng tài chính ngắn hạn của thập niên 1780, đã sinh ra Cách mạng Pháp, và cách mạng, chiến tranh và nổi dậy sẽ cho thấy <b>sức mạnh cảm xúc của chính trị quần chúng và chủ nghĩa dân tộc</b>.</p>
      <p>Hình vẽ là nước Pháp trước thềm 1789: một quân tốt cho mỗi nửa phần trăm dân số (${blue('blue')} giới giáo sĩ, xám là quý tộc, ${red('red')} Đẳng cấp thứ ba), số đất mỗi đẳng cấp sở hữu, và các đại biểu của họ trong Hội nghị Các đẳng cấp, nơi bỏ phiếu theo đẳng cấp cho mỗi đẳng cấp một phiếu. Rồi Đẳng cấp thứ ba, cùng nhiều giáo sĩ, rời phòng họp để lập Quốc hội.</p>
`,
    cam: { target: [ST.estates, 0.6, 0.3], az: 0, el: 34, dist: 40 }, lit: 'third_people', look: {}, scene: 'estates',
    fig: "Ba đẳng cấp của nước Pháp, 1789",
  },
  {
    kicker: '5.2', title: "Sự trỗi dậy của các thị trường toàn cầu", sub: "đường, nô lệ, gia vị và các cường quốc biển",
    body: `
      <p class="lede">Trong những năm 1600 và 1700, sự mở rộng thương mại châu Âu đã gắn cả thế giới vào một mạng lưới kinh tế. Các cường quốc biển, trước tiên là Bồ Đào Nha và Tây Ban Nha, rồi Cộng hòa Hà Lan, Anh và Pháp, cạnh tranh nhau giành lợi nhuận từ thương mại đường dài, và sự cạnh tranh thương mại của họ định hình ngoại giao và chiến tranh của họ.</p>
      <p><b>Chủ nghĩa trọng thương.</b> Các quốc gia tin rằng của cải của thế giới là có hạn và một dân tộc làm giàu bằng cách bán nhiều hơn mua. Các thuộc địa phải cung cấp nguyên liệu và mua hàng chế tạo của mẫu quốc; tàu nước ngoài phải bị loại ra. <b>Đạo luật Hàng hải</b> của Anh năm ${M.BRITAIN.navAct} yêu cầu hàng hóa vào nước Anh hay các thuộc địa của nó phải được chở bằng tàu Anh (hoặc tàu của nước sản xuất), một đòn thẳng vào ngành vận tải của Hà Lan, và dẫn đến ba <b>cuộc chiến tranh Anh–Hà Lan</b> (1652–1654, 1665–1667, 1672–1674). Năm 1664, người Anh chiếm New Amsterdam, nơi sau này thành New York.</p>
      <p><b>Các công ty đặc quyền.</b> Các thương nhân gộp vốn trong các công ty cổ phần có hiến chương và độc quyền của vua hoặc nhà nước: Công ty Đông Ấn Anh (1600) và Công ty Đông Ấn Hà Lan (VOC, 1602), mạnh nhất trong số đó, có hạm đội và quân đội riêng và có thể gây chiến và ký hiệp ước ở châu Á.</p>
      <p><b>Nền kinh tế Đại Tây Dương.</b> Các thuộc địa đồn điền ở vùng Caribe và Brazil trồng mía, và sau đó là thuốc lá, cà phê, chàm và bông, bằng sức lao động của người châu Phi bị bắt làm nô lệ. Các con tàu chở hàng chế tạo và súng của châu Âu đến Tây Phi, chở những người bị bắt làm nô lệ băng qua Đại Tây Dương (Hành trình xuyên Đại Tây Dương, Middle Passage), và chở hàng đồn điền trở về châu Âu: <b>thương mại tam giác</b>. Khoảng ${M.SLAVE_TRADE.embarked} triệu người châu Phi bị ép lên các tàu nô lệ trong khoảng từ ${M.SLAVE_TRADE.from} đến ${M.SLAVE_TRADE.to}, và những năm 1700 là giai đoạn nhộn nhịp nhất của hoạt động buôn bán này; Anh là nước chuyên chở nhiều nhất. Tại Hòa ước Utrecht (1713), Anh giành được <b>asiento</b>, quyền cung cấp người châu Phi bị bắt làm nô lệ cho các thuộc địa của Tây Ban Nha, trong ${M.BRITAIN.asientoYears} năm. Saint-Domingue thuộc Pháp trở thành thuộc địa giàu nhất thế giới.</p>
      <p><b>Cạnh tranh ở châu Á.</b> Người Bồ Đào Nha đến trước, tới Goa và Malacca; người Hà Lan lấy Malacca (1641) và Ceylon (1658) từ tay họ và, từ Batavia trên đảo Java (thành lập 1619), xây dựng quyền kiểm soát các đảo gia vị, về sau trở thành Đông Ấn Hà Lan. Các công ty Đông Ấn của Anh và Pháp cạnh tranh ở Ấn Độ; sau chiến thắng của Robert Clive tại Plassey (1757), công ty Anh nắm quyền kiểm soát Bengal và nguồn thu của nó (1765), và đến đầu những năm 1800 nó cai trị hay chi phối phần lớn Ấn Độ. Sự cạnh tranh của Bồ Đào Nha, Hà Lan, Pháp và Anh vì thế kết thúc bằng <b>sự thống trị của Anh ở Ấn Độ và sự kiểm soát của Hà Lan ở Đông Ấn</b>.</p>
      <table class="data">
        <tr><th>thương mại</th><th>tuyến đường</th></tr>
        ${M.ROUTES.map(r => `<tr><td>${r.short}</td><td>${r.name.split(': ')[1] || r.name.split('Company: ')[1] || r.name}</td></tr>`).join('')}
      </table>
      <p><b>Người tiêu dùng và vốn.</b> Đường, trà, cà phê, thuốc lá và vải bông Ấn Độ từ những món xa xỉ trở thành hàng hóa hằng ngày của nhiều người châu Âu. Các thành phố cảng như Liverpool, Nantes, Bordeaux và Amsterdam trở nên giàu có, và lợi nhuận thương mại nuôi dưỡng ngành ngân hàng và, sau này, công nghiệp.</p>
      <p>Hình vẽ là thế giới từ ${M.GLOBE.y0} đến ${M.GLOBE.y1}, các thuộc địa của mỗi cường quốc biển nhô lên khi giành được và lún xuống khi mất đi: ${red('red')} Anh, ${blue('blue')} Pháp, xám là Hà Lan; các tuyến thương mại chạy ngang qua đó, mỗi tuyến có một con tàu lướt đi.</p>
`,
    cam: { target: [ST.globe - 1.5, 0, 0.6], az: 0, el: 70, dist: 80 }, lit: 'rt_tri_brit', look: { trade: 1, rival: 0 }, scene: 'globe',
    fig: "Thương mại của các cường quốc biển",
  },
  {
    kicker: '5.3', title: "Sự thăng tiến của nước Anh", sub: "Chiến tranh Trăm năm lần thứ hai, 1689–1815",
    body: `
      <p class="lede">Từ ${M.BRITAIN.hundredYears[0]} đến ${M.BRITAIN.hundredYears[1]}, Anh và Pháp đánh nhau bảy cuộc chiến lớn, nhiều đến mức các nhà sử học gọi thời đại này là “Chiến tranh Trăm năm lần thứ hai”. Sự cạnh tranh của họ sinh ra những cuộc chiến tranh thế giới diễn ra cả ở châu Âu lẫn ở các thuộc địa, và nó kết thúc với việc Anh thay Pháp làm cường quốc lớn nhất châu Âu.</p>
      <table class="data">
        <tr><th>cuộc chiến</th><th>hòa ước</th><th>điều thay đổi</th></tr>
        ${M.WARS.map(w => `<tr><td>${w.name}, ${w.a}–${w.b}</td><td>${w.peace}</td><td>${w.moved}</td></tr>`).join('')}
      </table>
      <p><b>Chiến tranh Bảy năm</b> (${war(3).a}–${war(3).b}) là hiệp quyết định. Diễn ra ở châu Âu (nơi Phổ, đồng minh của Anh, sống sót trước Áo, Pháp và Nga), ở Bắc Mỹ (nơi nó bắt đầu như Chiến tranh Pháp–Da đỏ) và ở Ấn Độ, nó kết thúc bằng thắng lợi của Anh. Theo Hiệp ước Paris (1763), Pháp nhượng Canada và toàn bộ đất phía đông sông Mississippi cho Anh và Louisiana phía tây sông cho Tây Ban Nha; ở Ấn Độ nó chỉ giữ lại các trạm buôn bán không có công sự.</p>
      <p><b>Sự trả thù của Pháp và cái giá của nó.</b> Để làm suy yếu Anh, Pháp ủng hộ <b>Cách mạng Mỹ</b>, tham chiến vào năm 1778; tại Yorktown (1781), một hạm đội và quân đội Pháp đã giúp buộc quân Anh đầu hàng. Hoa Kỳ giành được độc lập (1783), nhưng Pháp được rất ít, và cuộc chiến tiêu tốn của nước này ${M.CRISIS.americanWar}, trả bằng các khoản vay. Đến năm 1788, trả nợ chiếm ${M.CRISIS.debtShare} ngân sách hoàng gia: cuộc khủng hoảng tài chính dẫn thẳng đến năm 1789.</p>
      <p><b>Vì sao Anh thắng.</b></p>
      <table class="data">
        <tr><th>lợi thế</th><th>Anh</th><th>Pháp</th></tr>
        <tr><td>tiền bạc</td><td>một “cuộc cách mạng tài chính”: Ngân hàng Anh (${M.BRITAIN.bank}) và một khoản nợ quốc gia được đảm bảo bằng thuế của Nghị viện, nên vay rẻ</td><td>một hệ thống thuế đầy rẫy các miễn trừ; vương triều vay đắt và vỡ nợ</td></tr>
        <tr><td>biển</td><td>một hòn đảo, không cần quân đội lớn; hải quân mạnh nhất</td><td>một cường quốc lục địa phải cùng lúc chiến đấu ở biên giới và trên biển</td></tr>
        <tr><td>thương mại</td><td>một nền thương mại đang lớn lên và, từ cuối những năm 1700, công nghiệp để đánh thuế</td><td>một nền kinh tế lớn, nhưng phần nhiều gắn với đất đai</td></tr>
        <tr><td>đồng minh</td><td>trả trợ cấp cho các đồng minh lục địa (Phổ, Áo) để đánh Pháp ở châu Âu</td><td>thường phải đối mặt với các liên minh</td></tr>
      </table>
      <p>Năm ${M.BRITAIN.union}, Anh và Scotland hợp nhất thành Vương quốc Liên hiệp Anh (Great Britain) (và cùng với Ireland vào năm ${M.BRITAIN.union2}). Trong các cuộc chiến chống nước Pháp Cách mạng và Napoléon, Anh là cường quốc duy nhất chiến đấu gần như suốt thời gian đó; những chiến thắng của Nelson ở sông Nile (1798) và Trafalgar (1805) giữ quyền kiểm soát biển, và tiền của Anh trả cho hết liên minh này đến liên minh khác. Đến năm 1815, Anh nắm giữ đế quốc lớn nhất thế giới và, với sự khởi đầu của Cách mạng Công nghiệp, nền kinh tế mạnh nhất.</p>
      <p>Hình vẽ là cùng bản đồ thế giới với các trận đánh của cuộc đối đầu làm những chiếc ghim, mỗi cái nhô lên vào năm của nó: ${red('red')} một chiến thắng của Anh, ${blue('blue')} một chiến thắng của Pháp hay đồng minh của Pháp. Hãy xem Tân Pháp chuyển sang màu đỏ vào năm ${war(3).b}, và mười ba thuộc địa rời khỏi bản đồ vào năm 1783.</p>
`,
    cam: { target: [ST.globe - 3, 0, -1.2], az: 0, el: 70, dist: 70 }, lit: 'col_brit', look: { trade: 0, rival: 1 }, scene: 'globe',
    fig: "Anh chống Pháp, 1650–1815",
  },
  {
    kicker: '5.4', title: "Cách mạng Pháp", sub: "từ Hội nghị Các đẳng cấp đến Brumaire, 1789–1799",
    body: `
      <p class="lede">Cách mạng Pháp là kết quả của những nguyên nhân xã hội và chính trị dài hạn cùng các ý tưởng Khai sáng, được châm ngòi bởi những cuộc khủng hoảng tài chính và kinh tế ngắn hạn. Trong mười năm, nó chuyển từ một nền quân chủ lập hiến sang một nền cộng hòa cấp tiến và Khủng bố, rồi quay lại một chế độ hẹp hơn kết thúc bằng cuộc đảo chính của một vị tướng.</p>
      <p><b>Nguyên nhân.</b> Dài hạn: một xã hội gồm các đẳng cấp đặc quyền (5.1), nỗi bất bình của nông dân bị đè nặng bởi thuế, các khoản nộp cho lãnh chúa và thuế thập phân, và của giai cấp tư sản bị gạt khỏi các danh vị; các ý tưởng Khai sáng về quyền tự nhiên và chủ quyền của nhân dân. Ngắn hạn: món nợ của vương triều, bị phình lên do việc Pháp can dự vào Cách mạng Mỹ; những quý tộc từ chối các loại thuế mới (Hội nghị Các nhân sĩ, ${M.CRISIS.notables}); và vụ mùa tồi tệ năm 1788, đẩy giá bánh mì lên mức cao nhất trong nhiều thập kỷ vào mùa hè 1789.</p>
      <p><b>Giai đoạn tự do (ôn hòa), 1789–1792.</b> Hội nghị Các đẳng cấp họp tại Versailles ngày 5 tháng 5 năm 1789. Khi các đẳng cấp đặc quyền khăng khăng đòi bỏ phiếu theo đẳng cấp, Đẳng cấp thứ ba tự tuyên bố là <b>Quốc hội</b> (17 tháng 6) và tuyên thệ <b>Lời thề ở sân chơi bóng</b> không giải tán cho đến khi nước Pháp có hiến pháp. Người Paris tấn công ngục Bastille (14 tháng 7); ở nông thôn, “Nỗi sợ Lớn” khiến nông dân đốt các sổ sách của lãnh địa. Đêm 4 tháng 8, Quốc hội bãi bỏ các khoản nộp phong kiến và đặc quyền cha truyền con nối, và ngày 26 tháng 8 ban hành <b>Tuyên ngôn Nhân quyền và Dân quyền</b>: bình đẳng trước pháp luật, chủ quyền của nhân dân, tự do ngôn luận và tôn giáo. Sau đó nó tịch thu và bán đất của giáo hội, quốc hữu hóa giáo hội bằng <b>Hiến pháp Dân sự dành cho Giáo sĩ</b> (1790), biến các linh mục thành viên chức nhà nước do dân bầu, thay các tỉnh cũ bằng ${M.DEPARTMENTS} <b>département (tỉnh)</b>, và soạn <b>Hiến pháp 1791</b>: một nền quân chủ lập hiến với Quốc hội Lập pháp được bầu và quyền bầu cử giới hạn ở những người đàn ông nộp một mức thuế nhất định.</p>
      <p><b>Giai đoạn cấp tiến, 1792–1794.</b> Chiến tranh với Áo và Phổ (tháng 4 năm 1792) và việc nhà vua cố trốn đến Varennes (1791) đã phá hủy lòng tin vào chế độ quân chủ. Một đám đông Paris tấn công cung Tuileries (10 tháng 8 năm 1792); Quốc ước mới, do mọi đàn ông trưởng thành bầu ra, tuyên bố nền cộng hòa, và Louis XVI bị chém bằng máy chém (21 tháng 1 năm 1793). Phái <b>Jacobin</b>, do Maximilien Robespierre lãnh đạo cùng Georges Danton và nhà báo Jean-Paul Marat, thanh trừng các đối thủ Girondin. <b>Ủy ban An ninh Công cộng</b> đáp lại chiến tranh bên ngoài và nổi dậy bên trong (Vendée, các thành phố liên bang) bằng <b>Chế độ Khủng bố</b>: Luật Những kẻ bị tình nghi, các tòa án cách mạng, máy chém. Nó <b>ấn định giá cả và tiền lương</b> (Giá tối đa chung) và theo đuổi <b>phi Kitô giáo hóa</b>: một lịch mới tính từ nền cộng hòa, nhà thờ bị đóng cửa, một giáo phái thờ Lý trí. <b>Levée en masse</b> (tháng 8 năm 1793) bắt cả quốc gia nhập ngũ: mọi người đàn ông chưa kết hôn từ ${M.LEVEE.ages[0]} đến ${M.LEVEE.ages[1]} tuổi bị gọi nhập ngũ. Những đạo quân quần chúng này tìm cách mang các thay đổi của Cách mạng đến phần còn lại của châu Âu. Tháng 2 năm 1794, Quốc ước xóa bỏ chế độ nô lệ ở các thuộc địa.</p>
      <table class="data">
        <tr><th>${n(M.GREER.total)} bản án tử hình của Khủng bố, theo giai cấp</th><th>%</th></tr>
        ${M.GREER.rows.map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('')}
      </table>
      <p>(Donald Greer, 1935; chỉ tính các bản án chính thức, không tính nhiều người chết trong tù hay trong nội chiến ở Vendée. Phần còn lại không rõ giai cấp.) Hầu hết nạn nhân của Khủng bố là thường dân, không phải quý tộc hay linh mục.</p>
      <p><b>Thermidor và Chế độ Đốc chính, 1794–1799.</b> Khi Khủng bố quay sang Danton và thậm chí cả những người ủng hộ chính nó, Quốc ước lật đổ Robespierre vào ngày 9 Thermidor (27 tháng 7 năm 1794) và chém ông bằng máy chém vào hôm sau. Một hiến pháp mới lập ra <b>Chế độ Đốc chính</b> (1795), một cơ quan hành pháp năm người và một cơ quan lập pháp do các chủ sở hữu tài sản bầu ra. Yếu ớt, tham nhũng và phụ thuộc vào quân đội, nó sụp đổ trước cuộc đảo chính 18 Brumaire (9 tháng 11 năm 1799) của Napoléon.</p>
      <p><b>Phụ nữ trong Cách mạng.</b> Phụ nữ nhiệt tình tham gia các giai đoạn đầu: những người phụ nữ bán hàng ở chợ dẫn đầu <b>cuộc tuần hành tháng 10 đến Versailles</b> (5–6 tháng 10 năm 1789) đưa gia đình hoàng gia về Paris. <b>Olympe de Gouges</b> đáp lại Tuyên ngôn Nhân quyền bằng Tuyên ngôn về Quyền của Phụ nữ và Nữ công dân (1791). <b>Hội Phụ nữ Cộng hòa Cách mạng</b> (1793) đòi quyền mang vũ khí. Ly hôn được hợp pháp hóa (1792) và con gái được thừa kế bình đẳng; nhưng vào tháng 10 năm 1793, Quốc ước cấm các câu lạc bộ chính trị của phụ nữ, de Gouges bị chém bằng máy chém, và quyền công dân trong nền cộng hòa bị giới hạn cho đàn ông.</p>
      <p>Hình vẽ là thập niên trên một dải: ${blue('blue')} giai đoạn tự do, ${red('red')} nền cộng hòa cấp tiến và Khủng bố, xám là Thermidor và Chế độ Đốc chính; các đạo luật của các hội đồng nhô lên trên đường kẻ, đám đông, phụ nữ và chiến tranh treo bên dưới. Bên cạnh đó, lưỡi dao máy chém rơi xuống theo từng vụ trong bốn vụ hành quyết: nhà vua, hoàng hậu, Danton và Robespierre.</p>
`,
    cam: { target: [ST.terror + 0.6, 1.2, 0], az: 0, el: 12, dist: 66 }, lit: 'revstrip', look: {}, scene: 'terror',
    fig: "Cuộc Cách mạng, 1789–1799",
  },
  {
    kicker: '5.5', title: "Tác động của Cách mạng Pháp", sub: "Haiti, và cuộc tranh luận về Cách mạng",
    body: `
      <p class="lede">Các lý tưởng của Cách mạng lan ra xa ngoài nước Pháp. Nhiều người được truyền cảm hứng bởi sự nhấn mạnh của nó vào bình đẳng và nhân quyền; những người khác lên án bạo lực của nó và việc nó coi thường uy quyền truyền thống. Ở vùng Caribe, các lý tưởng của nó truyền cảm hứng cho cuộc nổi dậy nô lệ thành công nhất trong lịch sử.</p>
      <p><b>Haiti.</b> Saint-Domingue, thuộc địa giàu nhất của Pháp, sản xuất phần lớn đường và cà phê của châu Âu. Năm 1789, nơi đây có khoảng ${n(SD.enslaved)} người bị bắt làm nô lệ, khoảng ${n(SD.white)} người da trắng và khoảng ${n(SD.free)} người da màu tự do (các ước tính khác nhau). Những người da màu tự do đòi các quyền bình đẳng mà Tuyên ngôn Nhân quyền hứa hẹn; vào tháng 8 năm ${yr(H.revolt)}, những người nô lệ nổi dậy. <b>Toussaint L’Ouverture</b>, một người từng bị bắt làm nô lệ, trở thành vị tướng hàng đầu của cuộc cách mạng; Pháp xóa bỏ chế độ nô lệ ở các thuộc địa vào năm ${yr(H.abolition)}, và Toussaint cai quản thuộc địa. Khi Napoléon cử một đạo quân dưới quyền anh rể của mình là Leclerc (${yr(H.leclerc)}) đến khôi phục quyền kiểm soát của Pháp, Toussaint bị bắt và chết trong một nhà tù ở Pháp (${yr(H.toussaintDied)}); bệnh sốt vàng da và cuộc kháng chiến do Jean-Jacques Dessalines lãnh đạo đã tiêu diệt đạo quân Pháp. Ngày 1 tháng 1 năm ${yr(H.independence)}, Dessalines tuyên bố quốc gia độc lập <b>Haiti</b>, nhà nước đầu tiên do những người từng bị bắt làm nô lệ lập nên.</p>
      <p><b>Cuộc tranh luận trên mặt giấy.</b> Cách mạng khơi mào một cuộc chiến của những cuốn sách đã đặt nền móng cho các hệ tư tưởng chính trị hiện đại:</p>
      <table class="data">
        <tr><th>năm</th><th>tác giả, tác phẩm</th><th>lập luận</th></tr>
        ${M.DEBATE.map(b => `<tr><td>${yr(b.y)}</td><td>${b.who}, <i>${b.title}</i></td><td>${b.side ? red('for') : blue('against')}: ${b.idea}</td></tr>`).join('')}
      </table>
      <p><b>Edmund Burke</b>, một người thuộc đảng Whig của Anh từng bênh vực những người dân thuộc địa Mỹ, trong cuốn <i>Reflections</i> (1790), trước thời Khủng bố, đã cảnh báo rằng một cuộc cách mạng xây trên các quyền trừu tượng và sự khinh miệt các thể chế kế thừa sẽ kết thúc trong bạo lực và độc tài. Ông lập luận rằng xã hội là một sự hợp tác giữa người đã chết, người đang sống và người chưa sinh, và nên được cải cách từ từ, không nên bị phá bỏ. Cuốn sách của ông trở thành văn bản nền tảng của <b>chủ nghĩa bảo thủ</b> hiện đại. <b>Thomas Paine</b> đáp lại trong <i>Rights of Man</i> rằng không thế hệ nào có thể ràng buộc thế hệ sau, và <b>Mary Wollstonecraft</b> đáp lại Burke rồi mở rộng lập luận sang phụ nữ. Ở lục địa, <b>Joseph de Maistre</b> coi Cách mạng là sự trừng phạt của thần linh và kêu gọi khôi phục ngai vàng và bàn thờ.</p>
      <p><b>Cảm hứng và đàn áp.</b> Những người cấp tiến ở Anh, Ireland và các nước Đức và Ý lập các câu lạc bộ và trao đổi thư từ với Paris; Hội Người Ireland Thống nhất nổi dậy năm 1798 với sự giúp đỡ của Pháp. Các chính phủ đáp lại bằng đàn áp: Anh đình chỉ habeas corpus (1794) và cấm các cuộc họp có tính kích động (1795). Các đạo quân của Cách mạng lập ra các nước cộng hòa chị em ở Hà Lan, Thụy Sĩ và Ý, truyền bá luật pháp và lý tưởng của nó, nhưng cũng cả thuế má và việc trưng thu.</p>
      <p>Hình vẽ là cuộc tranh luận dưới dạng hai chồng sách, mỗi cuốn rơi xuống vào năm của nó: ${red('red')} bạn hữu của Cách mạng, ${blue('blue')} những người chỉ trích nó, với cờ tam tài ở giữa. Năm ${yr(H.flag)}, lá cờ của Haiti nhô lên phía sau, theo truyền thống là cờ tam tài bị xé bỏ dải trắng.</p>
`,
    cam: { target: [ST.debate, 1.4, 0], az: 0, el: 16, dist: 29 }, lit: 'burke', look: {}, scene: 'debate',
    fig: "Bạn hữu và những người chỉ trích Cách mạng",
  },
  {
    kicker: '5.6', title: "Sự trỗi dậy, thống trị và thất bại của Napoléon", sub: "người thừa kế của Cách mạng, chủ nhân của châu Âu, và sự sụp đổ của ông",
    body: `
      <p class="lede">Napoléon Bonaparte, một sĩ quan pháo binh người Corse vươn lên trong các cuộc chiến tranh cách mạng, nắm quyền vào năm ${yr(N.brumaire)} và cai trị nước Pháp đến năm 1815. Ông thực hiện những cải cách trong nước bền vững trong khi cắt xén các quyền lợi sau bức màn của những thể chế đại diện, và các đạo quân của ông truyền bá lý tưởng của Cách mạng khắp châu Âu, cho đến khi đế quốc của ông khơi dậy chủ nghĩa dân tộc đã góp phần hủy diệt nó.</p>
      <p><b>Sự trỗi dậy.</b> Napoléon nổi danh nhờ chiếm lại Toulon (1793), chinh phục miền bắc nước Ý (1796–1797) và xâm lược Ai Cập (1798). Trong cuộc đảo chính 18 Brumaire (9 tháng 11 năm 1799), ông tự lập mình làm Đệ nhất Tổng tài; các cuộc trưng cầu dân ý phê chuẩn hiến pháp của ông, phong ông làm tổng tài suốt đời (${N.plebiscite}) và hoàng đế: ông tự đội vương miện ở Nhà thờ Đức Bà Paris vào ngày 2 tháng 12 năm 1804.</p>
      <table class="data">
        <tr><th>cải cách</th><th>điều nó làm</th></tr>
        <tr><td>Bộ luật Dân sự (${yr(N.code)})</td><td>một bộ luật chung cho toàn nước Pháp: bình đẳng trước pháp luật, quyền sở hữu, chấm dứt đặc quyền phong kiến, tự do tôn giáo; cũng như quyền của người chồng đối với vợ và của người cha đối với con cái</td></tr>
        <tr><td>Concordat (${yr(N.concordat)})</td><td>hòa bình với giáo hoàng: Công giáo được công nhận là tôn giáo của đa số người Pháp; đất của giáo hội vẫn ở trong tay người đã mua; nhà nước chỉ định các giám mục</td></tr>
        <tr><td>sự nghiệp rộng mở cho tài năng</td><td>thăng tiến nhờ năng lực, không phải nhờ dòng dõi, trong quân đội và nhà nước; Bắc đẩu Bội tinh (Legion of Honor) (1802)</td></tr>
        <tr><td>giáo dục</td><td>các trường trung học nhà nước (lycée, 1802) để đào tạo sĩ quan và quan chức</td></tr>
        <tr><td>một bộ máy quan liêu tập trung</td><td>các tỉnh trưởng (prefect), do Paris bổ nhiệm, điều hành mọi département; Ngân hàng Pháp (1800) ổn định tiền tệ</td></tr>
      </table>
      <p><b>Quyền lợi bị cắt xén.</b> Napoléon giữ các hội đồng dân cử với ít quyền lực và cai trị bằng trưng cầu dân ý, điều khiến chế độ độc tài mang vẻ đồng thuận của nhân dân. Một <b>cảnh sát mật</b> dưới quyền Joseph Fouché theo dõi các đối thủ; <b>kiểm duyệt</b> đóng cửa hầu hết báo chí Paris và kiểm soát phần còn lại; Bộ luật <b>hạn chế quyền của phụ nữ</b>, khiến người vợ lệ thuộc người chồng về mặt pháp lý. Ông khôi phục chế độ nô lệ ở các thuộc địa (1802).</p>
      <p><b>Sự thống trị.</b> Các phương pháp quân sự mới, những đạo quân nghĩa vụ đông đảo chia thành các quân đoàn tự lực di chuyển nhanh và tập trung để giao chiến, pháo binh tập trung và thăng tiến theo năng lực, cho phép ông nghiền nát hết liên minh này đến liên minh khác: Áo và Nga ở Austerlitz (1805), Phổ ở Jena (1806), Nga ở Friedland (1807), Áo lần nữa ở Wagram (1809). Ông giải thể Đế quốc La Mã Thần thánh (1806) và tổ chức các nước Đức thành Liên bang sông Rhein, đặt các anh em của mình lên ngai vàng Hà Lan, Napoli, Westphalia và Tây Ban Nha, và lập Đại công quốc Warszawa. Ở đâu ông cai trị, ông cũng bãi bỏ đặc quyền phong kiến và đưa vào Bộ luật, truyền bá các lý tưởng của Cách mạng khắp châu Âu. Nhưng trên biển Anh thắng ở Trafalgar (1805), và <b>Hệ thống Lục địa</b> của ông (Sắc lệnh Berlin, ${yr(N.berlin)}), vốn cấm hàng hóa Anh vào châu Âu, làm hại thương mại của chính châu Âu hơn là của Anh.</p>
      <p><b>Những phản ứng dân tộc chủ nghĩa.</b> Sự cai trị của Pháp, thuế má và nghĩa vụ quân sự khơi dậy sự kháng cự. Ở <b>Tây Ban Nha</b>, từ cuộc nổi dậy ở Madrid ngày 2 tháng 5 năm 1808, chiến tranh du kích cầm chân hàng trăm nghìn quân Pháp, trong khi một đạo quân Anh dưới quyền Wellington chiến đấu ở Bồ Đào Nha và Tây Ban Nha. Ở <b>các nước Đức</b>, <i>Diễn văn gửi dân tộc Đức</i> (1807–1808) của Johann Gottlieb Fichte cùng các hội sinh viên và yêu nước kêu gọi một dân tộc Đức; các nhà cải cách Phổ giải phóng nông nô (1807) và xây lại quân đội. Ở <b>Nga</b> (1812), quân đội rút lui và đất đai bị tàn phá trước mặt kẻ xâm lược (một <b>chính sách tiêu thổ</b>); Moskva bốc cháy. Trong số ${minard} người của Grande Armée vượt sông Niemen, khoảng ${n(M.MARCH.moscow)} đến được Moskva và khoảng ${n(M.MARCH.home)} quay trở lại qua sông ấy (số liệu của Charles Minard).</p>
      <p><b>Thất bại.</b> Một liên minh gồm Nga, Phổ, Áo, Anh và Thụy Điển đánh bại Napoléon tại Leipzig, “Trận chiến của các Dân tộc” (tháng 10 năm 1813), và chiếm Paris. Ông thoái vị (tháng 4 năm 1814) và bị đày đến Elba, trốn thoát để bắt đầu <b>Trăm ngày</b>, và bị đánh bại ở <b>Waterloo</b> (18 tháng 6 năm 1815) bởi Wellington và Blücher của Phổ. Ông chết khi còn là tù nhân trên đảo St. Helena vào năm ${N.died}.</p>
      <p>Hình vẽ lại là bản đồ đế quốc, giờ có các trận đánh của Napoléon làm những chiếc ghim (${red('red')} những chiến thắng của ông, ${blue('blue')} những thất bại của ông) và, vào năm 1812, cuộc hành quân đến Moskva và quay về, đạo quân thu nhỏ theo các con số của Minard.</p>
`,
    cam: { target: geo(ST.empire, 17, 49), az: 0, el: 60, dist: 60 }, lit: 'battles', look: { nap: 1 }, scene: 'empire',
    fig: "Các trận đánh của Napoléon và cuộc hành quân đến Moskva",
  },
  {
    kicker: '5.7', title: "Đại hội Wien", sub: "cân bằng, tính chính danh và sự kiềm chế, 1814–1815",
    body: `
      <p class="lede">Sau khi Napoléon bị một liên minh các cường quốc châu Âu đánh bại, Đại hội Wien (1814–1815) tìm cách khôi phục cán cân quyền lực ở châu Âu và kiềm chế nguy cơ của những biến động cách mạng hay dân tộc chủ nghĩa trong tương lai.</p>
      <p><b>Những người kiến tạo hòa bình.</b> Ngoại trưởng Áo là Hoàng thân Klemens von <b>Metternich</b> chủ tọa; Anh cử Tử tước <b>Castlereagh</b>, Sa hoàng Nga <b>Aleksandr I</b> đích thân đến, Phổ cử Hoàng thân Hardenberg, và nước Pháp bại trận được đại diện bởi <b>Talleyrand</b>, người giành cho Pháp một chỗ ngồi giữa các cường quốc. Đại hội họp từ tháng 9 năm 1814; Văn kiện Cuối cùng của nó được ký vào ngày 9 tháng 6 năm 1815, chín ngày trước Waterloo.</p>
      <p><b>Các nguyên tắc.</b> <b>Cán cân quyền lực</b>: không quốc gia đơn lẻ nào được thống trị lục địa lần nữa, nên các cường quốc được bù đắp bằng lãnh thổ ở mức cân bằng tương đối. <b>Kiềm chế nước Pháp</b>: nước Pháp bị bao quanh bởi những nước láng giềng mạnh hơn, một vương quốc Hà Lan ở phía bắc, Phổ ở sông Rhein, Piemonte-Sardegna ở phía đông nam. <b>Tính chính danh</b>: các triều đại hợp pháp bị Cách mạng và Napoléon lật đổ được khôi phục, nhà Bourbon ở Pháp, Tây Ban Nha và Napoli, giáo hoàng ở Roma.</p>
      <table class="data">
        <tr><th>cường quốc</th><th>giành được</th></tr>
        ${M.GAINS.map(g => `<tr><td>${g.who}</td><td>${g.what}</td></tr>`).join('')}
        <tr><td>Anh</td><td>không có đất ở châu Âu, nhưng có các căn cứ: Malta, Quần đảo Ionia (một xứ bảo hộ), Heligoland, Thuộc địa Cape, Ceylon</td></tr>
      </table>
      <p><b>Nước Pháp</b> lúc đầu được đối xử khoan dung: Hiệp ước Paris thứ nhất (1814) để nó giữ biên giới năm 1792. Sau Trăm ngày, hiệp ước thứ hai (tháng 11 năm 1815) cắt nó về biên giới năm 1790, áp đặt một khoản bồi thường ${VI.indemnity} triệu franc và một cuộc chiếm đóng của quân Đồng minh kéo dài đến ${VI.occupationYears} năm (chấm dứt vào ${VI.aixla}). Louis XVIII, em của Louis XVI, trị vì dưới một hiến chương vẫn giữ một nghị viện và nhiều thành quả dân quyền của Cách mạng.</p>
      <p>Đế quốc La Mã Thần thánh không được khôi phục: thay vào đó là một <b>Liên bang Đức</b> gồm ${VI.confed} quốc gia, dưới quyền chủ tịch của Áo, nối lỏng lẻo các vùng đất Đức. Hy vọng của những người dân tộc chủ nghĩa bị bỏ qua: người Ba Lan lại bị chia cắt, người Ý bị để lại dưới sự cai trị hoặc ảnh hưởng của Áo, và người Bỉ bị ghép với người Hà Lan (họ nổi dậy năm 1830).</p>
      <p><b>Hệ thống Hòa hợp châu Âu (Concert of Europe).</b> Để giữ cuộc dàn xếp, Anh, Nga, Áo và Phổ gia hạn liên minh của họ trong <b>Liên minh Tứ cường</b> (20 tháng 11 năm 1815) và đồng ý họp trong các đại hội; Pháp tham gia năm ${VI.aixla}. <b>Liên minh Thần thánh</b> của Aleksandr (tháng 9 năm 1815) ràng buộc Nga, Áo và Phổ cai trị theo các nguyên tắc Kitô giáo. Trên thực tế, các cường quốc bảo thủ dùng Concert để dẹp các phong trào tự do và dân tộc chủ nghĩa, như Metternich đã làm với các Sắc lệnh Carlsbad (${VI.carlsbad}), vốn kiểm duyệt báo chí và các trường đại học Đức. Anh rút khỏi việc can thiệp, và hệ thống suy yếu; nhưng không có cuộc chiến tranh chung nào ở châu Âu nổ ra trong một thế kỷ, và không có cuộc nào giữa các cường quốc cho đến Chiến tranh Krym (1853).</p>
      <p>Hình vẽ là bản đồ năm 1815 được dựng từng phần được thêm: ${blue('blue')} nước Pháp trong biên giới năm 1790, ${red('red')} những gì mỗi nước thắng trận giành được, xám là đất của chính các cường quốc; rồi các căn cứ của Anh nhô lên, và cuối cùng là các thủ đô của những triều đại được khôi phục.</p>
`,
    cam: { target: geo(ST.vienna, 12, 49), az: 0, el: 62, dist: 50 }, lit: 'g_prussia', look: {}, scene: 'vienna',
    fig: "Bản đồ năm 1815",
  },
  {
    kicker: '5.8', title: "Chủ nghĩa lãng mạn", sub: "cảm xúc chống lại lý trí; đức tin hồi sinh",
    body: `
      <p class="lede">Trong khi các giá trị Khai sáng thống trị tư tưởng và văn hóa châu Âu, chúng bị thách thức vào cuối những năm 1700 và đầu những năm 1800 bởi sự hồi sinh của việc công khai biểu lộ cảm xúc và tình cảm. Chủ nghĩa lãng mạn nổi lên như một thách thức đối với lý tính Khai sáng, và sự phục hưng tôn giáo lớn lên song song với nó.</p>
      <p><b>Rousseau</b> dẫn đường. Bản thân là một nhà văn Khai sáng, ông đặt nghi vấn về việc chỉ dựa vào lý trí và nhấn mạnh vai trò của cảm xúc và của thiên nhiên trong việc hoàn thiện đạo đức của bản thân và xã hội. Cuốn tiểu thuyết <i>Julie</i> (1761) của ông làm cho cảm xúc trở thành mốt, và <i>Émile</i> (1762) kêu gọi giáo dục trẻ em bằng trải nghiệm thiên nhiên chứ không phải bằng học thuộc lòng.</p>
      <p><b>Phong trào lãng mạn</b> coi trọng:</p>
      <table class="data">
        <tr><th>thời Khai sáng</th><th>chủ nghĩa lãng mạn</th></tr>
        <tr><td>lý trí, logic, khoa học</td><td>cảm xúc, trực giác, trí tưởng tượng</td></tr>
        <tr><td>thiên nhiên như một cỗ máy trật tự, cần được thấu hiểu</td><td>thiên nhiên hoang dã, hùng vĩ, nguồn cảm xúc tâm linh</td></tr>
        <tr><td>các quy luật phổ quát cho mọi người</td><td>cá nhân độc đáo, thiên tài sáng tạo</td></tr>
        <tr><td>quá khứ cổ điển; tiến bộ</td><td>thời Trung cổ, truyền thống dân gian, quá khứ của dân tộc</td></tr>
        <tr><td>tôn giáo được phán xét bằng lý trí (thuyết thần giáo, hoài nghi)</td><td>đức tin và cảm xúc tôn giáo</td></tr>
      </table>
      <table class="data">
        <tr><th>năm</th><th>ai</th><th>điều gì</th></tr>
        ${M.ROMANTIC.map(r => `<tr><td>${r.y}</td><td>${r.who}</td><td>${r.what}</td></tr>`).join('')}
      </table>
      <p><i>Werther</i> của Goethe, câu chuyện về một chàng trai bị đam mê hủy hoại, quét qua châu Âu. Các nhà thơ Anh Wordsworth và Coleridge tìm thấy chân lý trong thiên nhiên và lời nói thường ngày; các nhà văn Đức sưu tầm truyện dân gian (anh em Grimm, từ 1812) như tinh thần của nhân dân. Các họa sĩ như Friedrich cho thấy cá nhân đơn độc trước thiên nhiên choáng ngợp; Goya vẽ nỗi kinh hoàng của chiến tranh.</p>
      <p><b>Sự phục hưng tôn giáo.</b> Song hành với Phong trào lãng mạn, sự phục hưng tôn giáo quét qua châu Âu. Ở Anh, <b>John Wesley</b>, một linh mục Anh giáo, cảm thấy trái tim mình “ấm lên kỳ lạ” trong một buổi họp ở phố Aldersgate (${M.WESLEY.aldersgate}) và từ ${M.WESLEY.fieldPreaching} giảng ngoài trời cho đám đông thợ mỏ và người lao động. <b>Giám Lý giáo</b> (Methodism) của ông nhấn mạnh sự hoán cải cá nhân, đức tin giàu cảm xúc và lối sống kỷ luật, và lan rộng trong những người nghèo lao động; nó tách khỏi Giáo hội Anh sau khi ông qua đời (${M.WESLEY.died}). Ở các vùng đất Đức, phái Pietism nhấn mạnh lòng sùng kính nội tâm; sau Cách mạng, một cuộc phục hưng Công giáo diễn ra sau đó, được cất tiếng qua cuốn <i>Thiên tài của Kitô giáo</i> của Chateaubriand.</p>
      <p><b>Sức mạnh cảm xúc của chính trị quần chúng.</b> Cách mạng, chiến tranh và nổi dậy cho thấy cảm xúc có thể lay động được gì: các lễ hội cách mạng, bài <i>Marseillaise</i> (1792), levée en masse, và các cuộc nổi dậy yêu nước chống Napoléon ở Tây Ban Nha và các nước Đức. Các nhà văn lãng mạn sẽ biến dân tộc, ngôn ngữ và lịch sử của nó thành những đối tượng của đam mê, và chủ nghĩa dân tộc lãng mạn sẽ định hình thế kỷ sau 1815.</p>
      <p>Hình vẽ đặt lý trí đối lập với cảm xúc: một bên là khu vườn hình học của thời Khai sáng (${blue('blue')}), hình học áp đặt lên thiên nhiên; bên kia là cái hùng vĩ, các vách đá, sương mù trôi và một người lữ hành đơn độc (${red('red')}) trên đỉnh núi cao nhất, một tàn tích Gothic, và một đám đông tụ tập quanh một nhà thuyết giáo ngoài trời.</p>
`,
    cam: { target: [ST.roman - 0.3, 1.2, 0.3], az: 0, el: 22, dist: 42 }, lit: 'wanderer', look: {}, scene: 'roman',
    fig: "Lý trí và cảm xúc",
  },
  {
    kicker: '5.9', title: "Sự liên tục và thay đổi trong các quốc gia thế kỷ 18", sub: "những gì thời đại cách mạng đã thay đổi, và những gì không",
    body: `
      <p class="lede">Giữa ${M.PERIOD.from} và ${M.PERIOD.to}, những diễn biến và thách thức đối với trật tự chính trị đã tạo ra những thay đổi sâu sắc, nhưng phần lớn trật tự cũ vẫn tồn tại, và một phần trong đó được cố ý khôi phục.</p>
      <table class="data">
        <tr><th></th><th>thay đổi</th><th>tiếp tục</th></tr>
        <tr><td>chủ quyền</td><td>ý tưởng về chủ quyền nhân dân và các bản hiến pháp thành văn; các nền cộng hòa ở Pháp và các quốc gia chư hầu của Pháp</td><td>chế độ quân chủ được khôi phục ở Pháp, Tây Ban Nha và Napoli; chế độ chuyên chế ở Nga, Áo và Phổ</td></tr>
        <tr><td>xã hội</td><td>đặc quyền cha truyền con nối và các khoản nộp phong kiến bị bãi bỏ ở Pháp và nhiều vùng đất Napoléon cai trị; sự nghiệp rộng mở cho người có tài; bình đẳng trước pháp luật (Bộ luật)</td><td>quý tộc giữ ruộng đất và địa vị khắp châu Âu; chế độ nông nô ở Nga; phụ nữ vẫn bị loại khỏi quyền công dân</td></tr>
        <tr><td>tôn giáo</td><td>đất đai của Giáo hội bị bán; khoan dung tôn giáo; nhà nước kiểm soát giới tăng lữ (Concordat)</td><td>Công giáo vẫn là đức tin của phần lớn người Pháp; các phong trào phục hưng (Giám lý, Pietism, phục hưng Công giáo)</td></tr>
        <tr><td>hệ thống các quốc gia</td><td>Đế quốc La Mã Thần thánh biến mất; quân đội đại chúng bằng chế độ nghĩa vụ quân sự; Hòa nhạc châu Âu của các cường quốc</td><td>cán cân quyền lực, được khôi phục tại Viên</td></tr>
        <tr><td>thế giới</td><td>Anh là cường quốc hàng đầu; Haiti độc lập; sự cai trị của Anh ở Ấn Độ</td><td>chế độ nô lệ Đại Tây Dương ngoài Haiti; các đế quốc trọng thương và sự cạnh tranh giữa chúng</td></tr>
        <tr><td>tư tưởng</td><td>chủ nghĩa bảo thủ (Burke), chủ nghĩa tự do và chủ nghĩa dân tộc trở thành lực lượng chính trị; chủ nghĩa lãng mạn</td><td>niềm tin của thời Khai sáng vào lý trí và quyền con người vẫn chiếm ưu thế</td></tr>
      </table>
      <p><b>Quan hệ nhân quả.</b> Sự cạnh tranh thương mại gây ra các cuộc chiến tranh (5.2, 5.3); chi phí của chúng, cộng với sự bất bình đẳng của chế độ cũ và các tư tưởng Khai sáng, gây ra Cách mạng (5.1, 5.4); các cuộc chiến của Cách mạng sinh ra Napoléon, người mà các cuộc chinh phục đã lan truyền những cải cách của Cách mạng và khơi dậy chủ nghĩa dân tộc (5.6); thất bại của ông dẫn đến hòa ước Viên (5.7). Mỗi diễn biến lại gây ra một phản ứng: Burke chống lại Cách mạng, Hòa nhạc châu Âu chống lại cách mạng nói chung, chủ nghĩa lãng mạn chống lại sự thống trị của lý trí.</p>
      <p><b>Viết về chủ đề này.</b> Một luận điểm mạnh nêu rõ mức độ thay đổi: ví dụ, “Mặc dù Hội nghị Viên đã khôi phục các vị vua chính thống và cán cân quyền lực, Cách mạng Pháp đã thay đổi vĩnh viễn nền chính trị châu Âu khi biến chủ quyền nhân dân, bình đẳng pháp lý và chủ nghĩa dân tộc thành những lực lượng mà trật tự được khôi phục có thể đàn áp nhưng không thể xóa bỏ.” Hãy củng cố nó bằng bằng chứng cụ thể: sự tồn tại của Bộ luật dưới thời Louis XVIII, các cuộc cách mạng năm 1820 và 1830, cuộc nổi dậy của Bỉ.</p>
      <p>Hình vẽ là toàn bộ thời kỳ trên một dải: ${red('red')} các cuộc chiến tranh và cách mạng ở phía trên đường kẻ, ${blue('blue')} các hiệp ước và hòa ước tìm cách kiềm chế chúng ở phía dưới.</p>`,
    cam: { target: [ST.long - 1.8, 0.8, 0], az: 0, el: 12, dist: 66 }, lit: 'longstrip', look: {}, scene: 'long',
    fig: "Khủng hoảng và phản động, 1648–1815",
  },
];

const debPlate = b => ({ text: `${b.who}, <i>${b.title}</i> (${yr(b.y)}): ${b.idea}.`, facts: () => [['published', `${yr(b.y)}`], ['side', b.side ? "ủng hộ Cách mạng" : "chống lại Cách mạng"]] });
const estPlate = (e, what) => ({ text: `${e.name}: ${e.who}. ${what}`, facts: () => [['people', `khoảng ${e.pop}%`], ['land', `khoảng ${e.land}%`], ["đại biểu, 1789", `about ${e.deputies}`]] });
const routePlate = r => ({ text: `${r.name}.`, facts: () => [['power', { brit: "Anh", fr: 'France', dutch: "Cộng hòa Hà Lan" }[r.kind]]] });
const colPlate = k => ({ text: { brit: "Anh và các thuộc địa, tăng dần khi từng thuộc địa được giành (Jamaica và các đảo Caribe quá nhỏ so với các ô của bản đồ).", fr: "Pháp và các thuộc địa: Tân Pháp và Louisiana đến thập niên 1760, Saint-Domingue đến 1804, Sénégal, Guyane; miền nam Ấn Độ chịu ảnh hưởng của Dupleix, 1749–1761.", dutch: "Cộng hòa Hà Lan và các thuộc địa: Đông Ấn, Tích Lan đến 1796, Mũi Hảo Vọng đến 1806, Suriname, Tân Hà Lan đến 1664." }[k],
  facts: s => { const y = M.globeYear(s.c), r = M.overNow(y); return [['year', `${yr(y)}`], ["thay đổi gần nhất", r ? `${yr(r.y)}: ${r.o.name} → ${r.k ? { brit: "Anh", fr: 'France', dutch: "người Hà Lan" }[r.k] : 'lost'}` : '—']]; } });
const gainPlate = g => ({ text: `${g.who} giành được ${g.what}.`, facts: () => [['gainer', g.who]] });
const empFacts = k => s => { const y = M.empYear(s.c), e = M.empEvent(y); return [['year', `${yr(y)}`], ['latest', e ? e.text : '—']]; };

export const PLATES = {
  empire: { text: "Pháp và các vùng đất bị sáp nhập vào Pháp, do Paris cai trị: Bỉ và tả ngạn sông Rhein (1795–1797), Piemonte, Genova, Toscana và Roma, Hà Lan và bờ Biển Bắc (1810), Illyria và, từ 1812, Catalunya.", facts: empFacts('emp') },
  satellites: { text: "Các quốc gia phụ thuộc: các nền cộng hòa chị em của thập niên 1790 (Batavia, Helvetia, Cisalpina, Liguria, Roma), rồi các vương quốc dưới quyền gia đình Napoléon (Hà Lan, Napoli, Westphalia, Tây Ban Nha), Vương quốc Ý, Liên bang sông Rhein và Công quốc Warszawa.", facts: empFacts('sat') },
  allies: { text: "Các quốc gia bị ràng buộc với Pháp làm đồng minh sau thất bại hoặc theo hiệp ước: Phổ sau Tilsit (1807), Áo sau khi Napoléon cưới Marie-Louise (1810), Đan Mạch–Na Uy sau khi Anh bắn phá Copenhagen (1807). Nga là đồng minh của Pháp từ Tilsit đến 1812, ở đây được thể hiện đúng như vậy: chưa bị chinh phục.", facts: empFacts('ally') },
  battles: { text: "Các trận đánh của Napoléon, mỗi cột ghim nhô lên vào năm của nó: đỏ là Pháp thắng, xanh là thất bại hoặc một cuộc nổi dậy chống Pháp.", facts: () => M.BATTLES.map(b => [`${b.name} ${yr(b.y)}`, b.text]) },
  march: { text: `Cuộc hành quân đến Moskva, 1812: Đại quân vượt sông Niemen ngày 24 tháng 6, đến Moskva ngày 14 tháng 9 và rời đi ngày 19 tháng 10. Biểu đồ nổi tiếng của Charles Minard (1869) ghi ${minard} người lúc đầu, khoảng ${n(M.MARCH.moscow)} người ở Moskva và khoảng ${n(M.MARCH.home)} người lúc cuối.`, facts: s => { const y = M.empYear(s.c); return [['year', `${yr(y)}`], ["người (Minard)", M.marchOn(y) ? `about ${n(Math.round(M.marchMen(y) / 1000) * 1000)}` : '—']]; } },
  clergy_people: estPlate(CL, "Giám mục và viện trưởng tu viện thường là quý tộc; các linh mục xứ thường cùng chung nỗi bất bình với Đẳng cấp thứ ba."),
  nobles_people: estPlate(NO, "“Quý tộc gươm” cũ và “quý tộc áo choàng” mới, những người đã mua chức vụ; được miễn thuế taille."),
  third_people: estPlate(TH, "Từ chủ ngân hàng, luật sư đến nông dân và lao động: họ đóng phần lớn thuế."),
  land: { text: "Tỷ lệ đất đai của nước Pháp mà mỗi đẳng cấp sở hữu (ước tính). Nông dân sở hữu phần lớn phần còn lại, trong những mảnh đất nhỏ, và vẫn phải nộp các khoản cho lãnh chúa.", facts: () => M.ESTATES.map(e => [e.name, `khoảng ${e.land}%`]) },
  clergy_deputies: estPlate(CL, "Năm 1789, các đại biểu của đẳng cấp này phần lớn là linh mục xứ, và ngày 19 tháng 6 đa số bỏ phiếu gia nhập Đẳng cấp thứ ba."),
  nobles_deputies: estPlate(NO, "Phần lớn đại biểu của đẳng cấp này phản đối biểu quyết theo đầu người; một thiểu số tự do gia nhập Quốc hội ngày 25 tháng 6."),
  third_deputies: estPlate(TH, "Nhà vua tăng gấp đôi số đại biểu của đẳng cấp này (tháng 12 năm 1788) nhưng lúc đầu vẫn giữ biểu quyết theo đẳng cấp, khiến việc tăng gấp đôi trở nên vô nghĩa."),
  assembly: { text: "Ngày 17 tháng 6 năm 1789, Đẳng cấp thứ ba tuyên bố mình là Quốc hội, nhân danh quốc gia; bị chặn ngoài phòng họp, họ tuyên thệ Lời thề Trường Quần vợt ngày 20 tháng 6.", facts: () => [['declared', "17 tháng 6 năm 1789"], ['oath', "20 tháng 6 năm 1789"]] },
  vote: { text: "Biểu quyết theo đẳng cấp cho mỗi đẳng cấp một phiếu, nên giới tăng lữ và quý tộc có thể thắng phiếu Đẳng cấp thứ ba với tỷ lệ hai chọi một; biểu quyết theo đầu người sẽ cho Đẳng cấp thứ ba, với số đại biểu tăng gấp đôi, khoảng một nửa số phiếu.", facts: s => [['now', { people: "người dân", land: "đất đai", seat: "các đại biểu vào chỗ ngồi", order: "biểu quyết theo đẳng cấp: 2 chọi 1", assembly: "Quốc hội", back: '—' }[M.estPhase(s.c)]]] },
  ...Object.fromEntries(['brit', 'fr', 'dutch'].map(k => [`col_${k}`, colPlate(k)])),
  ...Object.fromEntries(M.ROUTES.map(r => [`rt_${r.key}`, routePlate(r)])),
  ports: { text: "Các cảng của hoạt động buôn bán: các cảng buôn nô lệ và đường của châu Âu, bờ biển Tây Phi, các đảo đường và các căn cứ châu Á của các công ty.", facts: () => M.PORTS.map(p => [p.name, { brit: "Anh", fr: "Pháp", dutch: "Hà Lan" }[p.kind]]) },
  rivalpins: { text: "Các trận đánh của cuộc cạnh tranh Anh–Pháp, mỗi cột nhô lên vào năm của nó: đỏ là Anh thắng, xanh là Pháp hoặc đồng minh của Pháp thắng.", facts: () => M.RIVAL_PINS.map(b => [`${b.name} ${yr(b.y)}`, b.text]) },
  revstrip: { text: "Cách mạng, 1789–1799, trên một dải. Xanh: giai đoạn tự do; đỏ: nền cộng hòa cấp tiến và Khủng bố; xám: Thermidor và Chế độ Đốc chính. Phía trên đường kẻ là các hành động của quốc hội và chính phủ; phía dưới là đám đông, phụ nữ và chiến tranh.", facts: s => { const y = M.terrorYear(s.c), e = M.revNow(y), p = M.phaseAt(y); return [['date', `${yr(y)}`], ['phase', p ? p.name : "trước Hội nghị Các đẳng cấp"], ['last', e ? e.text : '—']]; } },
  guillotine: { text: `Máy chém, được áp dụng vào tháng 4 năm 1792 như một cái chết nhanh và bình đẳng cho mọi người bị kết án, bất kể địa vị. Dưới thời Khủng bố, nó thi hành phần lớn trong số ${n(M.GREER.total)} bản án tử hình chính thức.`, facts: s => [['blade', M.bladeDown(M.terrorYear(s.c)) > 0.5 ? 'down' : 'up'], ["được dùng lần đầu", "tháng 4 năm 1792"]] },
  ...Object.fromEntries(M.DEBATE.map(b => [b.key, debPlate(b)])),
  tricolour: { text: "Cờ tam tài, xanh, trắng và đỏ: lá cờ của Cách mạng, là quốc kỳ của Pháp từ 1794.", facts: () => [] },
  haiti: { text: `Lá cờ của Haiti, được thông qua tại Arcahaie ngày 18 tháng 5 năm ${yr(H.flag)}; theo truyền thống, Dessalines làm ra nó bằng cách xé phần màu trắng khỏi cờ tam tài của Pháp. Haiti tuyên bố độc lập ngày 1 tháng 1 năm ${yr(H.independence)}.`, facts: () => [['flag', `${yr(H.flag)}`], ['independence', `${yr(H.independence)}`]] },
  france1815: { text: `Nước Pháp sau Hòa ước Paris lần thứ hai (tháng 11 năm 1815): biên giới năm 1790, khoản bồi thường ${VI.indemnity} triệu franc, quân đội đồng minh chiếm đóng đến ${VI.aixla}.`, facts: () => [['borders', '1790'], ['indemnity', `${VI.indemnity} triệu franc`]] },
  ...Object.fromEntries(M.GAINS.map(g => [`g_${g.key}`, gainPlate(g)])),
  powers: { text: "Lãnh thổ của chính các cường quốc: Anh, Nga, Áo, Phổ. Cùng với Pháp từ 1818, họ lập nên Hòa nhạc châu Âu.", facts: () => [["Liên minh Tứ cường", "20 tháng 11 năm 1815"], ["Liên minh Thần thánh", "tháng 9 năm 1815"]] },
  bases: { text: "Anh không lấy đất nào ở châu Âu, nhưng lấy các căn cứ kiểm soát đường biển: Malta và quần đảo Ionia ở Địa Trung Hải, Heligoland ở Biển Bắc, và ngoài bản đồ này là Thuộc địa Mũi và Tích Lan trên đường tới Ấn Độ.", facts: () => M.BRIT_BASES.map(b => [b.name, "Anh"]) },
  restored: { text: "Tính chính thống: những triều đại mà Cách mạng và Napoléon đã lật đổ, nay trở lại ngai vàng.", facts: () => M.RESTORED.map(r => [r.name, r.who]) },
  garden: { text: "Khu vườn chính thức, như ở Versailles: cây cắt tỉa trên lưới ô vuông, đường đi thẳng. Thiên nhiên của thời Khai sáng: có trật tự, hợp lý, được chế ngự.", facts: () => [] },
  peaks: { text: "Cái hùng vĩ: thiên nhiên hoang dã áp đảo, gợi lên sự kính sợ và thậm chí kinh hoàng. Các nhà thơ và họa sĩ lãng mạn tìm nó ở dãy Alps và vùng Lake District.", facts: () => [] },
  wanderer: { text: "Một người lữ khách đơn độc trên đỉnh núi, như trong bức Người lữ hành trên biển mây của Caspar David Friedrich (khoảng 1818): cảm xúc của cá nhân trước thiên nhiên.", facts: () => [] },
  fog: { text: "Sương mù trôi qua các vách đá: sự huyền bí và điều không thể biết, những thứ lý trí không thể vẽ thành bản đồ.", facts: () => [] },
  ruin: { text: "Một tàn tích Gothic: những người lãng mạn yêu thời Trung cổ, thời kỳ mà Khai sáng từng khinh miệt là “tăm tối”, và nhìn thấy trong đó quá khứ của một dân tộc.", facts: () => [] },
  revival: { text: `Phục hưng tôn giáo: John Wesley giảng đạo ngoài trời từ ${M.WESLEY.fieldPreaching} cho những đám đông không thể hoặc không muốn đến nhà thờ, nhấn mạnh sự cải đạo cá nhân và đức tin giàu cảm xúc. Phong trào Giám lý ra đời từ đó.`, facts: () => [["Aldersgate", `${M.WESLEY.aldersgate}`], ["giảng đạo ngoài trời", `from ${M.WESLEY.fieldPreaching}`], ["Wesley qua đời", `${M.WESLEY.died}`]] },
  longstrip: { text: "Toàn bộ thời kỳ trên một dải, 1648–1815. Đỏ: chiến tranh và cách mạng; xanh: hiệp ước, hòa ước và cải cách.", facts: s => { const y = M.longYear(s.c), e = M.longNow(y); return [['year', `${yr(y)}`], ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
};
