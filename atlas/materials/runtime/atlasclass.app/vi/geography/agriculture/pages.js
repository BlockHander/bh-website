// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US');
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = X => ({ target: [X, 0, 0.6], az: 0, el: 62, dist: 96 });
const ED = M.edges(), EDLOW = M.edges(M.THUNEN.kLow), r0 = x => Math.round(x);
const U = k => M.USES.find(u => u.key === k);
const A = u => u.E * (u.p - u.c), S = u => u.E * u.f;
const mt = x => (x / 1e6).toFixed(1);

export const PAGES = [
  {
    kicker: "Chương 5", title: "Nông nghiệp và sử dụng đất nông thôn", sub: "các hệ thống canh tác, các cuộc cách mạng và von Thünen",
    body: `
      <p class="lede">Nông nghiệp là cách lâu đời nhất con người làm thay đổi bề mặt Trái Đất, và vẫn là cách lớn nhất: đồng ruộng và đồng cỏ chiếm nhiều đất hơn bất cứ thứ gì khác do con người tạo ra. Người ta canh tác ở đâu, trồng gì và chia đất ra sao phụ thuộc vào khí hậu, văn hóa, công nghệ và ngày càng phụ thuộc vào thị trường toàn cầu.</p>
      <p>Ở Burundi hơn tám trên mười lao động làm nông (${M.AGEMP.Burundi}%); ở Hoa Kỳ chưa đến hai trên một trăm người làm nông (${M.AG_US}%), vậy mà họ nuôi cả nước và còn dư nhiều để bán ra nước ngoài. Trên toàn thế giới, ${M.AG_WORLD}% tổng số lao động làm nông nghiệp năm 2023, ${M.AG_LOW}% ở các nước thu nhập thấp và ${M.AG_HIGH}% ở các nước thu nhập cao (ước tính của ILO, qua Ngân hàng Thế giới). Khoảng cách đó là câu chuyện của chương này: các cuộc cách mạng nông nghiệp giúp ít nông dân hơn nuôi được nhiều người hơn, các mô hình giải thích mỗi loại cây trồng được trồng ở đâu, và cái giá của việc canh tác ở quy mô hành tinh.</p>
      <table class="data">
        <tr><th>chủ đề</th><th></th></tr>
        <tr><td>5.1</td><td>Giới thiệu về nông nghiệp</td></tr>
        <tr><td>5.2</td><td>Các mô hình định cư và phương pháp khảo sát</td></tr>
        <tr><td>5.3</td><td>Nguồn gốc và sự lan truyền của nông nghiệp</td></tr>
        <tr><td>5.4</td><td>Cách mạng nông nghiệp lần thứ hai</td></tr>
        <tr><td>5.5</td><td>Cách mạng xanh</td></tr>
        <tr><td>5.6</td><td>Các vùng sản xuất nông nghiệp</td></tr>
        <tr><td>5.7</td><td>Tổ chức không gian của nông nghiệp</td></tr>
        <tr><td>5.8</td><td>Mô hình von Thünen</td></tr>
        <tr><td>5.9</td><td>Hệ thống nông nghiệp toàn cầu</td></tr>
        <tr><td>5.10</td><td>Hệ quả của các hoạt động nông nghiệp</td></tr>
        <tr><td>5.11</td><td>Thách thức của nông nghiệp đương đại</td></tr>
        <tr><td>5.12</td><td>Phụ nữ trong nông nghiệp</td></tr>
      </table>
      <p>Chương 5 chiếm khoảng 12–17% bài thi AP.</p>
      <p>Hình: mỗi quốc gia nổi lên theo tỉ lệ lao động nông nghiệp, 2023. ${red("Đỏ")}: một nửa trở lên. ${blue("Xanh lam")}: dưới ${M.AG_FEW}%. Chiếc ghim lần lượt đi qua sáu quốc gia.</p>`,
    cam: { target: [ST.cover + 0.5, 0, 0.6], az: 0, el: 62, dist: 96 }, lit: 'farmers', look: {}, scene: 'cover',
    fig: "Ai làm ruộng, 2023",
  },
  {
    kicker: '5.1', title: "Giới thiệu về nông nghiệp", sub: "thâm canh và quảng canh",
    body: `
      <p class="lede"><b>Nông nghiệp</b> là việc chủ động chăm sóc cây trồng và vật nuôi để làm ra lương thực, sợi và nhiên liệu. Một nơi canh tác được gì trước hết tùy vào <b>địa lí tự nhiên</b> của nơi đó: khí hậu (nhiệt độ, lượng mưa và độ dài mùa sinh trưởng), đất và địa hình. Canh tác cái gì còn tùy vào văn hóa, công nghệ và thị trường.</p>
      <p>Nông nghiệp <b>thâm canh</b> đưa nhiều lao động và vốn (máy móc, phân bón, hạt giống, tưới tiêu) vào một diện tích đất nhỏ, và thu được sản lượng lớn trên mỗi héc-ta. Nó có ở nơi đất khan hiếm hoặc đắt: gần các thành phố và trong những thung lũng sông đông dân. Nông nghiệp <b>quảng canh</b> dùng ít lao động và vốn trên mỗi héc-ta nhưng trên diện tích rộng, ở nơi đất rẻ hoặc nghèo: đồng cỏ khô, rìa các sa mạc, rừng nhiệt đới.</p>
      <table class="data">
        <tr><th>hệ thống</th><th>loại</th><th>ở đâu</th></tr>
        ${M.SYSTEMS.map(s => `<tr><td>${s.name}</td><td>${s.kind}, ${s.econ}</td><td>${s.where}</td></tr>`).join('')}
      </table>
      <p><b>Ví dụ về thâm canh.</b> <b>Trồng rau quanh đô thị</b> (market gardening, truck farming) trồng rau, quả và hoa cho thị trường thành phố gần đó, thường nhiều vụ một năm. <b>Nông nghiệp đồn điền</b> trồng một loại cây hàng hóa để xuất khẩu trên một điền trang lớn ở vùng nhiệt đới, truyền thống do người nước ngoài sở hữu và nhiều lao động làm thuê: một di sản của chủ nghĩa thực dân. <b>Trồng trọt kết hợp chăn nuôi</b>, như ở Vành đai Ngô của Hoa Kỳ, trồng ngô và đậu nành rồi dùng phần lớn để nuôi gia súc ngay trong trang trại, nên trang trại bán thịt chứ không bán ngũ cốc. <b>Lúa nước</b> thâm canh tự cấp ở Nam Á và Đông Á đổ rất nhiều lao động vào những ruộng nhỏ.</p>
      <p><b>Ví dụ về quảng canh.</b> <b>Nương rẫy</b> (đốt nương làm rẫy, swidden) phát quang một mảnh rừng nhiệt đới, đốt đi để tro bón cho đất nghèo, canh tác khoảng ${M.SHIFT.farmed} năm rồi để rừng mọc lại trong ${M.SHIFT.fallow} năm hoặc hơn trong khi nông dân phát quang một mảnh khác. <b>Chăn nuôi du mục</b> (pastoral nomadism) đưa đàn dê, cừu, lạc đà hoặc bò Tây Tạng (yak) đi giữa các đồng cỏ theo mùa ở vùng khô hạn; khi di chuyển lên xuống núi theo mùa thì gọi là <b>chăn thả theo mùa (transhumance)</b>. <b>Chăn nuôi đại gia súc (ranching)</b> là hình thức thương mại: bò hoặc cừu chăn thả trên những khu đất rộng có rào.</p>
      <p>Canh tác cũng có thể là <b>tự cấp</b> (trồng để nuôi gia đình nông dân) hoặc <b>thương mại</b> (trồng để bán); xem 5.7.</p>
      <p>Hình: sáu trang trại, các hệ thống thâm canh ở phía sau và quảng canh ở phía trước, mỗi mảnh có kích thước theo diện tích đất nó dùng (sơ đồ). Cột phía sau mỗi trang trại là lao động và vốn đưa vào mỗi héc-ta (sơ đồ): ${red('red')} đối với các hệ thống thâm canh, ${blue('blue')} đối với các hệ thống quảng canh.</p>`,
    cam: { target: [ST.systems - 0.6, 0.6, 0.6], az: 0, el: 40, dist: 50 }, lit: 'garden', look: {}, scene: 'systems',
    fig: "Sáu hệ thống canh tác",
  },
  {
    kicker: '5.2', title: "Các mô hình định cư và phương pháp khảo sát", sub: "đất nông thôn được chia như thế nào",
    body: `
      <p class="lede">Định cư nông thôn có ba dạng chính. Trong một khu định cư <b>tập trung</b> (nucleated), các gia đình nông dân sống cùng nhau trong một ngôi làng và đi bộ ra đồng. Trong một khu định cư <b>phân tán</b>, mỗi gia đình sống trên trang trại riêng, xa hàng xóm. Một khu định cư <b>tuyến</b> xếp các ngôi nhà dọc theo một con đường, một dòng sông hoặc một con kênh.</p>
      <p>Cách đất được khảo sát và chia ra đã quyết định mô hình nào hình thành, và những đường ranh ấy vẫn còn nhìn thấy được từ trên không.</p>
      <p><b>Metes and bounds</b> mô tả một thửa đất bằng các đặc điểm tự nhiên cùng phương vị và khoảng cách giữa chúng: từ một cái cây đánh dấu, đi bao nhiêu độ về phía đông so với hướng bắc trong bao nhiêu rod, đến một đống đá, và cứ thế vòng quanh thửa đất. Cách này đến từ Anh và được dùng ở mười ba thuộc địa và các bang tách ra từ đó (Kentucky, Tennessee); các thửa đất có hình dạng không đều, và ở New England chúng mọc quanh các <b>làng tập trung</b> có nhà họp và bãi cỏ chung.</p>
      <table class="data">
        <tr><th>các đoạn của thửa đất (giả định)</th><th></th></tr>
        ${M.calls.map(k => `<tr><td>từ ${k.from}</td><td>${k.ns} ${k.deg}° ${k.ew}, ${k.rods} rod, đến ${k.to}</td></tr>`).join('')}
      </table>
      <p>(Một rod dài ${M.ROD} feet.)</p>
      <p><b>Township and range</b>, tức Hệ thống Khảo sát Đất công (Public Land Survey System) do Sắc lệnh về Đất đai năm ${M.PLSS.ordinance} lập ra, phủ một mạng lưới ô vuông lên phần lớn đất phía tây các bang ban đầu. Một <b>township</b> là hình vuông có cạnh ${M.PLSS.miles} dặm và gồm ${M.PLSS.sections} <b>section</b>, mỗi section là một dặm vuông (${M.PLSS.acres} mẫu Anh), đánh số đi rồi lại từ 1 ở góc đông bắc đến ${M.PLSS.sections} ở góc đông nam. Đạo luật Homestead năm ${M.PLSS.homestead} cấp cho người định cư một phần tư section, ${M.PLSS.quarter} mẫu Anh, nên nông dân sống trên chính đất của mình: một mô hình <b>phân tán</b> gồm các trang trại, với đường đi theo ranh giới các section, vẫn khiến vùng Trung Tây thành một bàn cờ.</p>
      <p><b>Long lots</b> (thửa đất dài), được người Pháp dùng ở Quebec và Louisiana (và ở một số vùng của Texas từ thời Tây Ban Nha cai trị), chia đất thành những dải hẹp chạy dài từ một con sông vào trong, mỗi dải đều có mặt tiền ra sông. Nhà ở nằm ở phía trước mỗi thửa, nên tạo thành một khu định cư <b>tuyến</b> dọc theo đường ven sông.</p>
      <p>Hình: ${red('red')} thửa đất mà người đo đạc đi qua, từng đoạn một; các section của township đánh số theo thứ tự, mỗi section sáng lên khi tới; các thửa đất dài bên một con sông ${blue('blue')}.</p>`,
    cam: { target: [ST.survey, 0, 0.3], az: 0, el: 58, dist: 70 }, lit: 'township', look: {}, scene: 'survey',
    fig: "Ba cách khảo sát",
  },
  {
    kicker: '5.3', title: "Nguồn gốc và sự lan truyền của nông nghiệp", sub: "các cái nôi và cuộc trao đổi Columbus",
    body: `
      <p class="lede">Nông nghiệp bắt đầu một cách độc lập ở nhiều <b>cái nôi</b>, nơi con người thuần hóa các loài cây và vật hoang dã quanh mình, rồi lan ra từ mỗi nơi. Bước chuyển từ hái lượm sang trồng trọt là <b>Cách mạng nông nghiệp lần thứ nhất</b> (cách mạng đồ đá mới, Neolithic), và nó làm cho các làng định cư lâu dài, rồi đô thị và nhà nước, trở nên có thể.</p>
      <table class="data">
        <tr><th>cái nôi</th><th>khoảng</th><th>được thuần hóa</th></tr>
        ${M.HEARTHS.map(h => `<tr><td>${h.name}</td><td>${n(h.ago)} năm trước</td><td>${h.crops}</td></tr>`).join('')}
      </table>
      <p>(Thời điểm thuần hóa đầu tiên ước chừng; các mốc thời gian còn tranh luận và thay đổi khi có phát hiện mới. Ethiopia, nơi có cà phê và teff, và phía đông Bắc Mỹ, với hoa hướng dương và bí, là những cái nôi nhỏ hơn.)</p>
      <p>Carl Sauer cho rằng nghề trồng trọt đầu tiên là <b>trồng sinh dưỡng</b>, tức tạo cây mới từ cành giâm của cây cũ (khoai môn, khoai mỡ), ở Đông Nam Á, và <b>nông nghiệp trồng hạt</b> đến sau ở các cái nôi khác. <b>Động vật</b> thuần hóa gần như đều đến từ các cái nôi ở Cựu Thế giới (cừu, dê, bò, lợn, ngựa); châu Mỹ có lạc đà không bướu llama, alpaca, chuột lang và gà tây.</p>
      <p>Nông nghiệp lan ra từ mỗi cái nôi bằng <b>di cư</b>, khi nông dân chuyển đến vùng đất mới, và bằng <b>mở rộng</b>, khi các cộng đồng lân cận tiếp nhận nó. Vào châu Âu, nó lan với tốc độ khoảng ${M.SPREAD_KM} km mỗi năm (Ammerman và Cavalli-Sforza). Khí hậu hạn chế nó: lúa mì và đại mạch lan sang đông và sang tây dọc theo vĩ độ của Lưỡi liềm Màu mỡ dễ hơn nhiều so với ngô lan lên bắc và xuống nam qua châu Mỹ.</p>
      <p><b>Cuộc trao đổi Columbus.</b> Sau ${M.COLUMBUS}, cây trồng của các cái nôi vượt đại dương. Từ châu Mỹ: <b>ngô, khoai tây, cà chua, sắn, ca cao, lạc, ớt và thuốc lá</b>, nuôi sống sự tăng dân số ở châu Âu, châu Phi và Trung Quốc. Sang châu Mỹ: <b>lúa mì, lúa gạo, mía, cà phê và chuối</b>; <b>bò, ngựa, lợn và cừu</b>; và <b>bệnh đậu mùa và bệnh sởi</b>, đã giết phần lớn dân bản địa. Các đồn điền đường và cà phê, do người châu Phi bị bắt làm nô lệ canh tác, đã làm thay đổi vùng Caribe và Brazil.</p>
      <p>Hình: ${red('red')} nông nghiệp lan ra từ mỗi cái nôi với tốc độ khoảng ${M.SPREAD_KM} km mỗi năm (sơ đồ: phạm vi của mỗi cái nôi có giới hạn, và nông nghiệp chỉ đến Úc cùng với người châu Âu); rồi đến cuộc trao đổi Columbus, ${blue('blue')} từ châu Mỹ và màu xám đi tới đó.</p>`,
    cam: MAP(ST.hearths), lit: 'hearths', look: {}, scene: 'hearths',
    fig: "Các cái nôi và sự lan truyền",
  },
  {
    kicker: '5.4', title: "Cách mạng nông nghiệp lần thứ hai", sub: "máy móc, hóa học và ít nông dân hơn",
    body: `
      <p class="lede"><b>Cách mạng nông nghiệp lần thứ hai</b> bắt đầu ở Anh vào những năm 1700, song hành và nuôi dưỡng Cách mạng công nghiệp, rồi lan sang Tây Âu và Bắc Mỹ qua những năm 1800 và đầu những năm 1900. Dụng cụ mới, các hệ luân canh mới rồi đến máy móc và hóa học giúp ít nông dân hơn rất nhiều làm ra nhiều lương thực hơn rất nhiều.</p>
      <p><b>Phương pháp mới.</b> <b>Máy gieo hạt</b> của Jethro Tull (${M.INVENT[0].y}) gieo hạt thành hàng thay vì vãi. <b>Luân canh bốn vụ Norfolk</b> (lúa mì, củ cải, đại mạch, cỏ ba lá) chấm dứt năm bỏ hóa: củ cải nuôi gia súc suốt mùa đông, còn cỏ ba lá trả đạm lại cho đất. <b>Rào đất (enclosure)</b> rào các cánh đồng mở và đất công thành các trang trại tư nhân, năng suất hơn nhưng đẩy nhiều dân làng rời khỏi đất.</p>
      <p><b>Máy móc.</b> <b>Máy gặt cơ khí</b> của ${M.INVENT[1].who} (${M.INVENT[1].y}), <b>lưỡi cày thép</b> của ${M.INVENT[2].who} (${M.INVENT[2].y}) dành cho lớp đất thảo nguyên cứng, máy đập lúa, rồi <b>máy kéo</b>: ${M.INVENT[4].who} được sản xuất hàng loạt vào năm ${M.INVENT[4].y}. <b>Hóa học</b>: quy trình Haber–Bosch làm ra phân đạm tổng hợp ở quy mô công nghiệp từ ${M.INVENT[3].y}. <b>Giao thông</b>: đường sắt và, từ những năm 1870, toa xe và tàu lạnh chở lương thực đi rất xa nơi nó được trồng.</p>
      <table class="data">
        <tr><th>Hoa Kỳ</th>${[1790, 1840, 1900, 1950, 1990].map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>nông dân, % lực lượng lao động</td>${[1790, 1840, 1900, 1950, 1990].map(y => `<td>${M.val(M.FARMERS, y)}</td>`).join('')}</tr>
      </table>
      <table class="data">
        <tr><th>giờ công để trồng 100 giạ lúa mì</th>${M.WHEAT_H.filter(([y]) => [1830, 1890, 1930, 1955, 1987].includes(y)).map(([y]) => `<th>${y}</th>`).join('')}</tr>
        <tr><td></td>${M.WHEAT_H.filter(([y]) => [1830, 1890, 1930, 1955, 1987].includes(y)).map(([y, h]) => `<td>${M.WHEAT_RANGE[y] || h}</td>`).join('')}</tr>
      </table>
      <p>(USDA, <i>A History of American Agriculture</i>.)</p>
      <p><b>Hệ quả.</b> Khẩu phần tốt hơn và nhiều lương thực hơn hỗ trợ tăng dân số (Giai đoạn 2 của quá trình chuyển đổi dân số). Lao động nông nghiệp được máy móc giải phóng chuyển vào thành phố và vào làm việc trong nhà máy: <b>di cư từ nông thôn ra thành thị</b> ở quy mô rất lớn, và lực lượng lao động công nghiệp của thế kỷ mười chín.</p>
      <p>Hình: ${red('red')} tỉ lệ nông dân trong lực lượng lao động Hoa Kỳ, 1790–1990, có đánh dấu các phát minh; ${blue('blue')} số giờ công để trồng 100 giạ lúa mì. Mỗi hình người là một phần mười lực lượng lao động, đi từ nông trại ra thành phố khi tỉ lệ giảm.</p>`,
    cam: { target: [ST.second + 2.0, 3.6, 0], az: 0, el: 10, dist: 58 }, lit: 'farmshare', look: {}, scene: 'second',
    fig: "Ít nông dân hơn",
  },
  {
    kicker: '5.5', title: "Cách mạng Xanh", sub: "giống năng suất cao và cái giá của chúng",
    body: `
      <p class="lede"><b>Cách mạng xanh</b> là sự lan nhanh, từ những năm 1940 đến những năm 1970 và về sau, của một gói <b>giống năng suất cao</b> (HYV) lúa mì, lúa gạo và ngô, cùng với <b>phân bón hóa học, tưới tiêu, thuốc trừ sâu và cơ giới hóa</b>, từ các trạm nghiên cứu vào các trang trại của thế giới đang phát triển.</p>
      <p>Nó bắt đầu ở Mexico vào năm ${M.GREEN.mexico}, nơi Norman Borlaug lai tạo lúa mì thân thấp, kháng bệnh; ông giành giải Nobel Hòa bình năm ${M.GREEN.nobel}. Các giống lúa mì <b>bán lùn</b> dồn sức sinh trưởng vào hạt thay vì thân: được bón nhiều phân, lúa mì cao mọc bông nặng và đổ rạp (<b>lodged</b>); các giống thấp, cứng thì đứng vững. Viện Nghiên cứu Lúa gạo Quốc tế ở Philippines tung ra giống lúa IR8 năm ${M.GREEN.ir8}. Ấn Độ và Pakistan gieo lúa mì mới ở vùng Punjab từ giữa những năm 1960.</p>
      <table class="data">
        <tr><th>Ấn Độ, lúa mì</th>${M.WHEAT_IN.map(([y]) => `<th>${y}–${String(y + 1).slice(2)}</th>`).join('')}</tr>
        <tr><td>triệu tấn</td>${M.WHEAT_IN.map(([, v]) => `<td>${v}</td>`).join('')}</tr>
      </table>
      <p>(Chính phủ Ấn Độ, <i>Agricultural Statistics at a Glance</i>.) Vụ lúa mì của Ấn Độ tăng khoảng mười lần trong sáu mươi năm trong khi dân số tăng từ ${M.INDIA_POP[1961]} triệu (1961) lên ${n(M.INDIA_POP[2011])} triệu (2011), và nạn đói, vốn đã giết hàng triệu người dưới thời Anh cai trị cho đến tận năm 1943, đã không quay trở lại.</p>
      <p><b>Hệ quả tích cực.</b> Nhiều lương thực hơn hẳn trên cùng diện tích đất; ít nạn đói hơn; giá lương thực thấp hơn; ít rừng bị phát quang để lấy đất canh tác hơn so với trường hợp không có cuộc cách mạng này.</p>
      <p><b>Hệ quả tiêu cực.</b> Cả gói đều tốn tiền, nên những nông dân lớn có khả năng mua hạt giống, phân bón và máy bơm được lợi nhất, còn nhiều tiểu nông mắc nợ hoặc bán đất. <b>Độc canh</b> một vài giống làm giảm đa dạng cây trồng. Nước chảy tràn mang phân bón và thuốc trừ sâu gây ô nhiễm nguồn nước; tưới nhiều làm cạn các tầng ngậm nước (mực nước ngầm của Punjab đang hạ) và làm nhiễm mặn đất (xem 5.10). Lợi ích lớn nhất ở châu Á và châu Mỹ Latinh; phần lớn châu Phi cận Sahara, với các cây trồng nhờ nước mưa đa dạng (cao lương, kê, sắn) và ít tưới tiêu, được hưởng ít hơn nhiều.</p>
      <p>Hình: ${red('red')} vụ lúa mì của Ấn Độ qua từng thập niên, và giống lúa mì bán lùn có bông nặng vẫn đứng vững trong khi lúa mì cao truyền thống đổ rạp; ${blue('blue')} các đầu vào đi kèm với nó.</p>`,
    cam: { target: [ST.green - 0.6, 2.4, 0], az: 0, el: 16, dist: 50 }, lit: 'dwarf', look: {}, scene: 'green',
    fig: "Cách mạng Xanh",
  },
  {
    kicker: '5.6', title: "Các vùng sản xuất nông nghiệp", sub: "khí hậu và giá thuê đất",
    body: `
      <p class="lede">Các vùng nông nghiệp trước hết hình thành theo <b>khí hậu</b>: nhiệt độ và lượng mưa quyết định cây nào mọc được mà không cần trợ giúp. Sau đó các lực kinh tế, trước hết là giá đất và chi phí đến được thị trường, quyết định nông dân chọn cây nào trong số những cây có thể trồng.</p>
      <p><b>Khí hậu.</b> Nơi lượng mưa dưới khoảng ${M.DRY} mm mỗi năm, cây trồng cần tưới, nên vùng khô hạn được dùng để chăn thả: <b>chăn nuôi du mục</b> ở thế giới đang phát triển, <b>chăn nuôi đại gia súc</b> ở thế giới phát triển. <b>Vùng nhiệt đới ẩm</b> (nóng quanh năm, trên khoảng ${n(M.WET_P)} mm) có nương rẫy trong rừng mưa, đồn điền cây hàng hóa, và lúa nước thâm canh nơi mưa đến theo gió mùa. <b>Nông nghiệp Địa Trung Hải</b> trồng ô liu, nho, sung và cam quýt chịu hạn nơi mùa hè nóng và khô (California, miền trung Chile, mũi Cape của Nam Phi, miền nam Úc, chính vùng Địa Trung Hải). Các vĩ độ trung bình ẩm có <b>ngũ cốc thương mại</b> ở rìa khô hơn (lúa mì của Đại Bình nguyên, Ukraine, Pampas), <b>trồng trọt kết hợp chăn nuôi</b> ở giữa, và <b>chăn nuôi bò sữa</b> nơi mùa ngắn và mát.</p>
      <table class="data">
        <tr><th>địa điểm</th><th>°C</th><th>mm</th><th>canh tác</th></tr>
        ${M.PLACES.map(p => `<tr><td>${p.name}</td><td>${String(p.t).replace('-', '−')}</td><td>${n(p.p)}</td><td>${p.farm}</td></tr>`).join('')}
      </table>
      <p>(Nhiệt độ và lượng mưa trung bình năm, các trị số khí hậu chuẩn đã làm tròn.)</p>
      <p><b>Lí thuyết giá thuê đất (bid-rent).</b> Đất gần thị trường được nhiều người cần, nên đắt hơn; nông dân ở đó phải trồng thứ gì cho thu nhập đủ cao trên mỗi héc-ta để trả tiền thuê đó. Vì vậy các cách sử dụng <b>thâm canh</b> (vườn rau, trại bò sữa) chiếm đất gần thành phố nhất và các cách <b>quảng canh</b> (ngũ cốc, chăn thả) chiếm đất rẻ hơn ở xa hơn. Mô hình von Thünen (5.8) tính điều này theo từng vòng. Ngày nay, xe tải lạnh và vận tải hàng không cho phép một loại cây được trồng rất xa nơi bán, nên khí hậu quan trọng hơn còn khoảng cách thì ít hơn trước.</p>
      <p>Hình: mười địa điểm trên giấy kẻ ô, nhiệt độ so với lượng mưa, mỗi nơi sáng lên lần lượt cùng cách canh tác của nó; ${blue('blue')} vùng khô hạn và ${red('red')} vùng nhiệt đới ẩm.</p>`,
    cam: { target: [ST.regions - 0.4, 3.9, 0], az: 0, el: 6, dist: 46 }, lit: 'places', look: {}, scene: 'regions',
    fig: "Khí hậu và canh tác",
  },
  {
    kicker: '5.7', title: "Tổ chức không gian của nông nghiệp", sub: "nông nghiệp thương mại và agribusiness",
    body: `
      <p class="lede">Nông dân <b>tự cấp</b> trồng lương thực chủ yếu cho gia đình mình, trên những mảnh đất nhỏ bằng sức lao động trong nhà; đó vẫn là cách sống của đa số nông dân ở thế giới đang phát triển. Nông dân <b>thương mại</b> trồng cây và nuôi vật để bán, và nông nghiệp thương mại nhất được tổ chức như bất kì ngành công nghiệp nào khác.</p>
      <p><b>Độc canh</b> (monocropping: một loại cây trên một thửa ruộng năm này qua năm khác) và <b>nền nông nghiệp đơn canh</b> (monoculture: cả một vùng dành cho một hoặc vài loại cây) cho phép một trang trại chuyên môn hóa, mua đúng loại máy và bán số lượng lớn, với cái giá là đất bạc màu, sâu bệnh và phụ thuộc vào một mức giá.</p>
      <p><b>Lợi thế kinh tế theo quy mô.</b> Một trang trại lớn chia chi phí của một chiếc máy gặt đập liên hợp, một chuồng trại hay một hợp đồng cho nhiều sản lượng hơn, nên chi phí trên mỗi giạ hay mỗi con gà thấp hơn. Các trang trại Hoa Kỳ ngày càng ít đi và lớn lên trong chín mươi năm:</p>
      <table class="data">
        <tr><th>Hoa Kỳ</th><th>trang trại</th><th>diện tích trung bình</th></tr>
        <tr><td>1935 (đỉnh)</td><td>khoảng ${M.FARMS[1935].n} triệu</td><td>${M.FARMS[1935].acres} mẫu Anh</td></tr>
        <tr><td>2022</td><td>${M.FARMS[2022].n} triệu</td><td>${M.FARMS[2022].acres} mẫu Anh</td></tr>
      </table>
      <p>(USDA; Tổng điều tra Nông nghiệp 2022.)</p>
      <p><b>Agribusiness</b> là nông nghiệp như một phần của hệ thống các công ty: các công ty hạt giống, phân bón và máy móc ở thượng nguồn, các nhà chế biến, phân phối và bán lẻ ở hạ nguồn. <b>Liên kết dọc</b> là khi một công ty sở hữu nhiều khâu của chuỗi đó. Trong ngành gà thịt (broiler) của Hoa Kỳ, một <b>nhà tích hợp</b> như Tyson hay Pilgrim’s Pride sở hữu các nhà máy thức ăn chăn nuôi, đàn giống và trại ấp trứng, đàn gà và các nhà máy chế biến; <b>nông dân nuôi gia công theo hợp đồng</b> sở hữu chuồng trại và nuôi gà khoảng ${M.BROILER.weeks} tuần để lấy một khoản phí. Hơn ${M.BROILER.contract}% gà thịt được nuôi theo cách này (USDA). <b>Liên kết ngang</b> là khi một công ty mua lại các công ty khác ở cùng một khâu, nên vài hãng thống trị ngành đóng gói thịt hoặc hạt giống.</p>
      <p>Những mạng lưới này vượt qua biên giới: các trang trại thương mại ở Brazil hay Kenya trồng cho các chuỗi siêu thị ở châu Âu, và một vài tập đoàn buôn bán phần lớn ngũ cốc của thế giới.</p>
      <p>Hình: một chuỗi gà liên kết dọc, nhà tích hợp ${red('red')} từ nhà máy thức ăn đến nhà máy chế biến, các chuồng trại ${blue('blue')} thuộc về nông dân nuôi gia công, đàn gà lớn dần khi đi qua. Ở phía trước, trang trại trung bình của Hoa Kỳ (diện tích theo tỉ lệ) so với số lượng trang trại, năm 1935 và 2022.</p>`,
    cam: { target: [ST.spatial, 0.4, 2.2], az: 0, el: 50, dist: 46 }, lit: 'integrator', look: {}, scene: 'spatial',
    fig: "Liên kết dọc",
  },
  {
    kicker: '5.8', title: "Mô hình von Thünen", sub: "các vòng sử dụng đất quanh một thị trường",
    body: `
      <p class="lede">Trong <i>The Isolated State</i> (1826), Johann Heinrich von Thünen, một nông dân ở miền bắc nước Đức, đặt câu hỏi vì sao đất quanh một thị trấn lại được sử dụng theo các vòng. Câu trả lời của ông: lợi nhuận của mỗi loại cây giảm theo chi phí chở đến chợ, nên mỗi mảnh đất thuộc về cách sử dụng có thể trả <b>tô</b> cao nhất ở khoảng cách đó.</p>
      <p><b>Giả định.</b> Một thị trấn chợ trong một “quốc gia biệt lập” không buôn bán với bên ngoài; đất bằng phẳng, đồng nhất, độ màu mỡ như nhau; một phương tiện vận chuyển (ngựa và xe kéo), với chi phí tăng đều theo khoảng cách; tất cả nông dân đều tìm lợi nhuận cao nhất.</p>
      <p><b>Tô đất.</b> Với mỗi loại cây, tô mà nông dân có thể trả cho một héc-ta bằng giá trị của nó ở chợ, trừ chi phí trồng, trừ chi phí chở đến đó: <i>R</i> = <i>E</i>(<i>p</i> − <i>c</i>) − <i>E</i><i>f</i><i>d</i> (năng suất <i>E</i>, giá <i>p</i>, chi phí <i>c</i>, cước <i>f</i> mỗi tấn mỗi km, khoảng cách <i>d</i>). Vẽ theo khoảng cách, tô của mỗi loại cây là một <b>đường giá thuê đất (bid-rent)</b> dốc xuống: dốc đứng với cây nặng, cồng kềnh hoặc dễ hỏng so với giá trị, thoải với cây rẻ để chuyển. Đường cao nhất ở mỗi khoảng cách giành được mảnh đất.</p>
      <table class="data">
        <tr><th>vòng (số liệu giả định)</th><th>tô tại thị trấn</th><th>giảm mỗi km</th><th>thắng đến</th></tr>
        ${M.USES.map((u, i) => `<tr><td>${u.name}</td><td>${n(A(u))} USD</td><td>${n(S(u))} USD</td><td>${r0(ED[i])} km</td></tr>`).join('')}
      </table>
      <p><b>Các vòng.</b> (1) <b>Trồng rau và chăn nuôi bò sữa</b>: sữa và rau dễ hỏng phải đến thị trấn còn tươi, và chúng đem lại nhiều nhất trên mỗi héc-ta. (2) <b>Rừng</b>: củi và gỗ nặng, cồng kềnh và thị trấn đốt rất nhiều, nên gỗ được trồng gần, điều đáng ngạc nhiên với con mắt hiện đại. (3) <b>Ngũ cốc và cây trồng ngoài đồng</b>, giữ được lâu và nhẹ hơn so với giá trị. (4) <b>Chăn nuôi đại gia súc</b>: gia súc tự đi bộ đến chợ. Xa hơn nữa là vùng hoang dã, canh tác không đáng giá gì.</p>
      <p><b>Hạn chế ngày nay.</b> Làm lạnh, xe tải, đường sắt và vận tải hàng không làm giảm và san phẳng chi phí vận chuyển (trong hình, giảm cước một phần tư đẩy rìa chăn nuôi từ ${r0(ED[3])} đến ${r0(EDLOW[3])} km); đất không đồng nhất; chính phủ trợ cấp; và thị trường mang tính toàn cầu, nên hoa cắt cành từ Kenya và thịt cừu từ New Zealand đến được châu Âu. Tuy vậy, lôgic của tô và khoảng cách vẫn hiện ra quanh các thành phố ở khắp nơi: trại bò sữa và trại rau gần đó, ngũ cốc và chăn thả ở xa, và trên toàn cầu ở cách nông nghiệp thâm canh tụ lại gần các thị trường giàu.</p>
      <p>Hình: bốn đường giá thuê đất trên giấy kẻ ô, đoạn mà mỗi đường trả cao nhất được vẽ đậm, và bên dưới là các vòng chúng tạo ra quanh thị trấn. Xe kéo của một trang trại đi ra rồi về; ở giữa mỗi vòng lặp, chi phí vận chuyển giảm và các vòng giãn ra.</p>`,
    cam: { target: [ST.thunen - 3, 2.2, -3.5], az: 0, el: 30, dist: 64 }, lit: 'grain', look: {}, scene: 'thunen',
    fig: "Các vòng von Thünen",
  },
  {
    kicker: '5.9', title: "Hệ thống nông nghiệp toàn cầu", sub: "chuỗi hàng hóa và cà phê",
    body: `
      <p class="lede">Phần lớn lương thực hiện nay đi qua một <b>hệ thống toàn cầu</b>: các <b>chuỗi hàng hóa</b> nối những người nông dân trồng một loại cây với các nhà chế biến, hãng vận chuyển, nhà rang xay, nhà bán buôn và bán lẻ đưa nó tới người mua. Ai nắm quyền lực dọc theo chuỗi thì quyết định ai được hưởng lợi từ đó.</p>
      <p><b>Cà phê</b> là một ví dụ kinh điển. Nó chỉ mọc ở vùng nhiệt đới (“vành đai hạt cà phê”), chủ yếu trên các trang trại nhỏ; nó được uống chủ yếu ở các nước giàu ở rất xa. Năm ${M.COFFEE_YEAR} thế giới trồng ${mt(M.COFFEE_WORLD)} triệu tấn cà phê nhân xanh (FAOSTAT):</p>
      <table class="data">
        <tr><th>nước trồng</th><th>triệu tấn</th><th>tỉ trọng</th></tr>
        ${M.COFFEE.slice(0, 6).map(([c, t]) => `<tr><td>${c}</td><td>${mt(t)}</td><td>${(100 * t / M.COFFEE_WORLD).toFixed(0)}%</td></tr>`).join('')}
      </table>
      <p>Hạt được xuất khẩu dưới dạng nhân xanh, và <b>giá trị gia tăng</b> được tạo ra nơi chúng được rang, gắn thương hiệu và bán: ở Hoa Kỳ, Đức, Ý và Nhật Bản. Người trồng có thể chỉ nhận một phần nhỏ trong số tiền người uống trả (trong đồng đô la giả định của hình, ${Math.round(100 * M.VALUE[0].v)} xu). Các nước phụ thuộc vào xuất khẩu một hai loại cây dễ bị tổn thương trước giá cả, vốn dao động theo thời tiết và thị trường; mô hình thời thuộc địa là cây hàng hóa xuất khẩu vẫn tồn tại.</p>
      <p><b>Chuối</b> cho thấy mặt chính trị. Các công ty Hoa Kỳ như United Fruit Company sở hữu những đồn điền, đường sắt và cảng khổng lồ ở Trung Mỹ từ cuối những năm 1800, và ảnh hưởng của họ lên các chính phủ đã sinh ra cụm từ “banana republic” (cộng hòa chuối). Ecuador là nước xuất khẩu chuối lớn nhất ngày nay.</p>
      <p><b>Các mối quan hệ chính trị</b> định hình hệ thống: thuế quan và trợ cấp (đạo luật nông nghiệp farm bill của Hoa Kỳ, Chính sách Nông nghiệp Chung của EU) làm cây trồng của các nước giàu rẻ hơn trên thị trường thế giới; các hiệp định thương mại và WTO đặt ra quy tắc; viện trợ lương thực có thể giúp hoặc làm hại nông dân địa phương; và các nước thiếu đất (các nước vùng Vịnh, Trung Quốc) mua hoặc thuê đất nông nghiệp ở nước ngoài. <b>Các mạng lưới phân phối lương thực toàn cầu</b> rất dài: một gián đoạn (chiến tranh ở một vựa lúa như Ukraine, một con kênh bị chặn) làm tăng giá ở rất xa.</p>
      <p>Hình: ${red('red')} các nước trồng cà phê, nổi lên theo sản lượng; ${blue('blue')} các nước nhập khẩu lớn nhất; hạt đi theo các tuyến đường biển, và chồng ở Thái Bình Dương là nơi một đô la cà phê đi tới (giả định).</p>`,
    cam: MAP(ST.global), lit: 'coffee', look: {}, scene: 'global',
    fig: "Một chuỗi hàng hóa",
  },
  {
    kicker: '5.10', title: "Hệ quả của các hoạt động nông nghiệp", sub: "đất, nước và thổ nhưỡng",
    body: `
      <p class="lede">Mỗi hoạt động canh tác đều làm thay đổi vùng đất nó tác động. Một số thay đổi kéo dài hàng thế kỷ; một số phá hủy khả năng canh tác của đất.</p>
      <p><b>Cải biến cảnh quan.</b> <b>Ruộng bậc thang</b> đào các bậc phẳng vào sườn dốc để nước thấm xuống thay vì chảy đi, giữ lại đất: ruộng bậc thang của Bali, dãy Cordillera ở Philippines và miền nam Trung Quốc, ruộng bậc thang của người Inca ở dãy Andes. <b>Tưới tiêu</b> đưa nước đến đất khô, từ các kênh của Lưỡng Hà cổ đại đến các vòng tròn tưới trục xoay trung tâm của Đại Bình nguyên. <b>Tháo nước các vùng đất ngập nước</b> biến các polder của Hà Lan và phần lớn vùng Trung Tây Hoa Kỳ cùng rìa Everglades thành đất canh tác, với cái giá là môi trường sống và khả năng chống lũ tự nhiên. <b>Đốt nương làm rẫy</b> phát quang rừng; bền vững khi để hoang lâu, nhưng không còn thế khi dân số tăng và thời gian bỏ hoang rút ngắn. <b>Chăn nuôi du mục</b> di chuyển đàn gia súc để cỏ phục hồi, nhưng khi đàn tăng hoặc biên giới và hàng rào chặn sự di chuyển, đất bị chăn thả quá mức.</p>
      <p><b>Tác động môi trường.</b></p>
      <table class="data">
        <tr><th>vấn đề</th><th>nguyên nhân</th><th>ví dụ</th></tr>
        <tr><td>xói mòn đất</td><td>cày trên sườn dốc, ruộng trống, chăn thả quá mức</td><td>Dust Bowl (Vùng bão bụi) ở Hoa Kỳ những năm 1930</td></tr>
        <tr><td>nhiễm mặn đất</td><td>tưới mà không thoát nước: mực nước ngầm dâng lên và nước bốc hơi để lại muối</td><td>Lưỡng Hà; đồng bằng sông Ấn của Pakistan; ước tính ${M.SALINE}% hoặc hơn đất được tưới của thế giới</td></tr>
        <tr><td>sa mạc hóa</td><td>chăn thả quá mức, canh tác quá mức và hạn hán trên đất khô</td><td>Sahel</td></tr>
        <tr><td>phá rừng</td><td>phát quang để nuôi bò, trồng đậu nành và dầu cọ</td><td>Amazon; Indonesia và Malaysia</td></tr>
        <tr><td>ô nhiễm nước</td><td>nước chảy tràn mang phân bón và phân chuồng, thuốc trừ sâu</td><td>“vùng chết” ở Vịnh Mexico</td></tr>
        <tr><td>cạn kiệt tầng ngậm nước</td><td>bơm nhanh hơn lượng mưa bổ sung</td><td>tầng ngậm nước Ogallala; Punjab</td></tr>
      </table>
      <p><b>Biển Aral</b>, hồ lớn thứ tư trên Trái Đất năm ${M.ARAL.from} (khoảng ${n(M.ARAL.area1960)} km²), đã co lại chỉ còn một phần nhỏ sau khi các nhà hoạch định Liên Xô chuyển dòng ${M.ARAL.rivers} để tưới bông; lòng hồ khô thổi bụi muối và thuốc trừ sâu lên các trang trại xung quanh.</p>
      <p><b>Bảo tồn</b> đưa ra các giải pháp: cày theo đường đồng mức, canh tác không cày xới, cây phủ đất, luân canh, hàng rào chắn gió, tưới nhỏ giọt, thoát nước, và chăn thả luân phiên.</p>
      <p>Hình: trong mỗi cơn mưa, mưa cuốn lớp đất mặt ${red('red')} xuống sườn dốc trống trong khi các bậc thang giữ nước ${blue('blue')}; ở bên phải, tưới mà không thoát nước làm mực nước ngầm dâng lên qua ${M.SALT.years} năm, muối tích tụ trên bề mặt và cây trồng còi cọc, rồi việc thoát nước hạ nó xuống lần nữa.</p>`,
    cam: { target: [ST.impacts - 1.8, 0.6, 0], az: 0, el: 20, dist: 44 }, lit: 'salt', look: {}, scene: 'impacts',
    fig: "Sườn dốc và muối",
  },
  {
    kicker: '5.11', title: "Thách thức của nông nghiệp đương đại", sub: "công nghệ, khẩu phần ăn và khả năng tiếp cận lương thực",
    body: `
      <p class="lede">Nông nghiệp ngày nay phải nuôi hơn tám tỉ người, nhiều người trong số họ giàu hơn và ăn nhiều thịt hơn, mà không làm cạn kiệt đất, nước và khí hậu. Các cách ứng phó còn gây tranh cãi.</p>
      <p><b>Công nghệ sinh học.</b> <b>Sinh vật biến đổi gen</b> (GMO) mang các gen được thêm vào trong phòng thí nghiệm: cây kháng côn trùng hoặc thuốc diệt cỏ, hay “gạo vàng” có vitamin A. Hơn ${M.GMO}% diện tích ngô và đậu nành của Hoa Kỳ được biến đổi gen (USDA). Người ủng hộ chỉ ra năng suất cao hơn và ít thuốc trừ sâu hơn; người phản đối chỉ ra cỏ dại kháng thuốc diệt cỏ, quyền lực của các công ty hạt giống đăng kí bằng sáng chế hạt giống, và những tác động lâu dài chưa chắc chắn; EU hạn chế chúng.</p>
      <p><b>Các phong trào thay thế.</b> Nông nghiệp <b>hữu cơ</b> tránh dùng phân bón và thuốc trừ sâu tổng hợp. <b>Cây đặc sản giá trị gia tăng</b> (sản phẩm hữu cơ, giống cổ truyền, thương mại công bằng hoặc thương hiệu địa phương) đem lại nhiều tiền hơn trên mỗi đơn vị. Chứng nhận <b>thương mại công bằng (fair trade)</b> hứa với người trồng cà phê, ca cao hay chuối một mức giá tối thiểu và khoản tiền thưởng cho cộng đồng của họ. <b>Các phong trào thực phẩm địa phương</b> (chợ nông sản, nông nghiệp do cộng đồng hỗ trợ) rút ngắn quãng đường lương thực đi và giữ tiền ở gần nhà. <b>Nông nghiệp đô thị</b> trồng lương thực trên mái nhà và các lô đất trống; <b>vườn cộng đồng</b> chia sẻ các mảnh đất.</p>
      <p><b>Thay đổi khẩu phần ăn.</b> Khi thu nhập tăng, người ta ăn nhiều thịt, sữa và thực phẩm chế biến hơn, và nuôi động vật cần nhiều đất, nước và ngũ cốc hơn hẳn trên mỗi calo so với trồng cây cho con người. Thịt ngày càng đến từ các <b>CAFO</b> (cơ sở chăn nuôi tập trung): hàng nghìn con nhốt trong chuồng, hiệu quả và rẻ, nhưng phân chuồng làm ô nhiễm nước, dùng nhiều kháng sinh và có những lo ngại về phúc lợi động vật. <b>Nuôi trồng thủy sản</b> (nuôi cá) tăng nhanh: năm ${M.FISH.year}, lần đầu tiên, động vật thủy sinh nuôi (${M.FISH.farmed} triệu tấn) vượt trội hơn động vật đánh bắt tự nhiên (${M.FISH.caught} triệu tấn) (FAO).</p>
      <p><b>Khả năng tiếp cận lương thực.</b> Nạn đói chủ yếu là vấn đề nghèo đói và phân phối, không phải do thế giới có quá ít lương thực. <b>Sa mạc lương thực (food desert)</b> là khu vực khó mua được thực phẩm lành mạnh với giá phải chăng: USDA coi một khu điều tra dân số thu nhập thấp là ít tiếp cận khi ít nhất ${M.DESERT.share}% dân (hoặc ${M.DESERT.people}) sống cách siêu thị hơn ${M.DESERT.urbanMi} dặm ở thành phố, hoặc ${M.DESERT.ruralMi} dặm ở nông thôn. Sa mạc lương thực phổ biến ở các khu dân cư đô thị thu nhập thấp và các vùng nông thôn hẻo lánh; cư dân phải dựa vào cửa hàng tiện lợi và đồ ăn nhanh. Mất an ninh lương thực cũng tăng lên cùng xung đột, hạn hán và giá tăng vọt.</p>
      <p>Hình: một thành phố giả định gồm ${M.CITY.n} nhân ${M.CITY.n} khối phố một phần tư dặm. ${blue('blue')} siêu thị mỗi cái với tới một dặm; khi một siêu thị đóng cửa, những ngôi nhà cách mọi cửa hàng hơn một dặm, ${red('red')}, trở thành sa mạc lương thực. Ở bên phải, cá nuôi và cá đánh bắt, ${M.FISH.year}.</p>`,
    cam: { target: [ST.challenges - 1.6, 0.4, 0.6], az: 0, el: 50, dist: 42 }, lit: 'desert', look: {}, scene: 'challenges',
    fig: "Một sa mạc lương thực",
  },
  {
    kicker: '5.12', title: "Phụ nữ trong nông nghiệp", sub: "những nông dân bị bỏ quên",
    body: `
      <p class="lede">Phụ nữ làm một phần lớn công việc đồng áng của thế giới, vậy mà từ lâu họ bị thống kê thiếu và được chia ít hơn đất đai, tín dụng và lời khuyên giúp nông nghiệp sinh lời. Vai trò của họ khác nhau theo vùng, văn hóa và loại hình canh tác.</p>
      <p><b>Bao nhiêu.</b> Phụ nữ chiếm khoảng ${M.WOMEN.labor}% lực lượng lao động nông nghiệp ở các nước đang phát triển, từ khoảng một phần năm ở châu Mỹ Latinh đến khoảng một nửa ở một số vùng của châu Phi và Đông Á (FAO, 2011). Các hệ thống nông nghiệp–thực phẩm sử dụng ${M.WOMEN.agrifoodW}% tổng số phụ nữ có việc làm trên thế giới và ${M.WOMEN.agrifoodM}% nam giới có việc làm (FAO, 2023). Ở Hoa Kỳ, ${M.WOMEN.usProducers}% người sản xuất nông nghiệp là phụ nữ năm 2022 (Tổng điều tra Nông nghiệp).</p>
      <p><b>Họ làm gì.</b> Trong nông nghiệp tự cấp, phụ nữ thường trồng cây lương thực cho gia đình còn nam giới trồng cây hàng hóa; họ cũng chế biến và bán thực phẩm, lấy nước và chất đốt, chăm sóc vật nuôi nhỏ, phần lớn là lao động gia đình không được trả công mà thống kê bỏ sót. Trong nông nghiệp thương mại, nhiều phụ nữ làm thuê trên các đồn điền và trong các xưởng đóng gói (hoa ở Kenya và Colombia, trái cây ở Chile), thường ở những công việc kém ổn định nhất.</p>
      <p><b>Khoảng cách.</b> Phụ nữ canh tác với ít hơn: ít người đứng tên đất (luật thừa kế và phong tục thiên về nam giới), họ nhận ít tín dụng, tư vấn khuyến nông, phân bón và hạt giống cải tiến hơn. Vì vậy năng suất trên đất của phụ nữ thấp hơn ${M.WOMEN.gapLo}–${M.WOMEN.gapHi}% so với của nam giới, không phải vì thiếu kỹ năng. FAO ước tính rằng tiếp cận bình đẳng sẽ nâng năng suất trên các trang trại của phụ nữ thêm ${M.WOMEN.gapLo}–${M.WOMEN.gapHi}%, tổng sản lượng nông nghiệp ở các nước đang phát triển thêm ${M.WOMEN.outLo}–${M.WOMEN.outHi}%, và giảm số người đói đi ${M.WOMEN.hungryLo}–${M.WOMEN.hungryHi} triệu.</p>
      <p><b>Thay đổi.</b> Cải cách ruộng đất trao quyền đứng tên cho phụ nữ, tín dụng vi mô (Ngân hàng Grameen ở Bangladesh), hợp tác xã của phụ nữ và các chương trình khuyến nông nhắm vào phụ nữ đang thu hẹp khoảng cách ở nhiều nơi. Khi nam giới di cư lên thành phố tìm việc, phụ nữ ngày càng điều hành các trang trại họ để lại: đó là <b>nữ hóa nông nghiệp (feminization of agriculture)</b> ở Nam Á và một số vùng của châu Phi.</p>
      <p>Hình: một trăm lao động nông nghiệp ở thế giới đang phát triển, ${M.WOMEN.labor} trong số đó là ${red('women')}; ở bên phải, năng suất trên đất của nam giới và của ${red('women’s')}, khoảng cách thu hẹp khi tiếp cận bình đẳng (ước tính trung bình của FAO, ${M.WGAP}%).</p>`,
    cam: { target: [ST.women - 0.5, 0.8, 0.4], az: 0, el: 36, dist: 38 }, lit: 'women', look: {}, scene: 'women',
    fig: "Phụ nữ trong nông nghiệp",
  },
];

const t = (title, rows = () => []) => ({ text: title, facts: rows });
export const PLATES = {
  farmers: t(`Các nước có ${M.AG_FARM}% trở lên tổng số lao động làm nông nghiệp, 2023 (ước tính theo mô hình của ILO, qua Ngân hàng Thế giới). Hầu hết nằm ở châu Phi cận Sahara, cùng với Afghanistan, Lào và Triều Tiên.`, () => [['world', `${M.AG_WORLD}%`], ['highest', `Burundi ${M.AGEMP.Burundi}%`], ["các nước thu nhập thấp", `${M.AG_LOW}%`]]),
  between: t(`Các nước có ${M.AG_FEW}–${M.AG_FARM - 1}% lao động làm nông nghiệp: phần lớn châu Á và châu Mỹ Latinh, nơi nông nghiệp đang thu hẹp khi người dân chuyển ra thành phố.`, () => [['India', `${M.AGEMP.India}%`], ['China', `${M.AGEMP.China}%`], ['Brazil', `${M.AGEMP.Brazil}%`]]),
  few: t(`Các nước có dưới ${M.AG_FEW}% lao động làm nông: thế giới giàu, với nông nghiệp cơ giới hóa, thương mại.`, () => [["Hoa Kỳ", `${M.AG_US}%`], ["các nước thu nhập cao", `${M.AG_HIGH}%`]]),
  agpin: t("Sáu quốc gia, từ lực lượng lao động nông nghiệp nhiều nhất đến một trong những nước ít nhất.", () => M.AG_PINS.map(([c, , , w]) => [w, `${M.AGEMP[c]}%`])),
  ...Object.fromEntries(M.SYSTEMS.map(s => [s.key, t(`${s.name}: ${s.kind} và ${s.econ}. ${s.what[0].toUpperCase() + s.what.slice(1)}. Ở đâu: ${s.where}.`, () => [['kind', s.kind], ['economy', s.econ]])])),
  metes: t("Metes and bounds: một thửa đất được mô tả từ mốc này đến mốc kia bằng phương vị và khoảng cách, như trong các chứng thư của mười ba thuộc địa. Người đo đạc đi qua từng đoạn một.", st => { const k = M.calls[M.metesAt(st.c).k]; return [['from', k.from], ['call', `${k.ns} ${k.deg}° ${k.ew}, ${k.rods} rod`], ['to', k.to]]; }),
  village: t("Các thửa đất lân cận không đều, và một ngôi làng tập trung quanh bãi cỏ chung và nhà họp, như ở New England thời thuộc địa."),
  creek: t("Một con lạch: các chứng thư metes-and-bounds theo các đặc điểm tự nhiên, nên các thửa đất uốn theo dòng suối và gờ đất."),
  township: t(`Một township của Hệ thống Khảo sát Đất công (${M.PLSS.ordinance}): hình vuông cạnh ${M.PLSS.miles} dặm, ${M.PLSS.sections} section, mỗi section ${M.PLSS.acres} mẫu Anh, đánh số từ 1 ở góc đông bắc đi rồi lại đến ${M.PLSS.sections}.`, st => [['section', `${M.surveyOrder(st.c)}`], ["một section", `1 dặm vuông, ${M.PLSS.acres} mẫu Anh`]]),
  homesteads: t(`Các nông trại trên phần tư section (${M.PLSS.quarter} mẫu Anh, Đạo luật Homestead năm ${M.PLSS.homestead}): mỗi gia đình trên đất riêng của mình, một khu định cư phân tán.`, () => [["phần tư section", `${M.PLSS.quarter} acres`]]),
  longlots: t(`Long lots: các dải hẹp sâu gấp khoảng ${M.LONGLOT.ratio} lần mặt tiền sông, mỗi dải có một bến; nhà xếp thành hàng dọc đường ven sông.`, () => [["được dùng trong", "Quebec, Louisiana, một số vùng của Texas"]]),
  river: t("Dòng sông: ở Bắc Mỹ thuộc Pháp nó là đường cao tốc, nên mỗi thửa đất đều cần một đoạn bờ sông."),
  spread: t(`Nông nghiệp lan ra từ các cái nôi với tốc độ khoảng ${M.SPREAD_KM} km mỗi năm, tốc độ ước tính cho châu Âu (sơ đồ).`, st => [["năm trước", n(Math.round(M.hearthAgo(st.c) / 100) * 100)]]),
  hearths: t("Các cái nôi thuần hóa, mỗi chiếc ghim nhô lên vào thời điểm xấp xỉ của nó.", () => M.HEARTHS.map(h => [`${h.name}, ${n(h.ago)}`, h.crops])),
  exchange: t(`Cuộc trao đổi Columbus, sau ${M.COLUMBUS}: màu xanh từ châu Mỹ, màu xám đi tới châu Mỹ.`, () => M.EXCHANGE.map(r => [r.name, r.what])),
  farmshare: t("Nông dân theo tỉ lệ trong lực lượng lao động Hoa Kỳ (USDA). Chín mươi trên một trăm lao động làm nông năm 1790; dưới ba năm 1990.", st => { const y = M.secondYear(st.c); return [['year', `${Math.floor(y)}`], ['farmers', `${M.at(M.FARMERS, y).toFixed(1)}%`]]; }),
  wheat: t("Giờ công để trồng 100 giạ lúa mì (USDA): cày tay và gieo bằng tay năm 1830, máy móc kéo bằng ngựa đến năm 1890, máy kéo và máy gặt đập liên hợp sau đó.", () => M.WHEAT_H.map(([y, h]) => [`${y}`, `${M.WHEAT_RANGE[y] || h} hours`])),
  inventions: t("Các phát minh của Cách mạng nông nghiệp lần thứ hai.", () => M.INVENT.map(r => [`${r.name}, ${r.y}`, r.who])),
  people: t("Người lao động ở đâu: mỗi hình người là một phần mười lực lượng lao động Hoa Kỳ, đi từ nông trại ra thành phố khi tỉ lệ nông nghiệp giảm.", st => [["ở nông trại", `${(M.at(M.FARMERS, M.secondYear(st.c)) / 10).toFixed(1)} trên 10`]]),
  indiawheat: t("Vụ lúa mì của Ấn Độ, triệu tấn, theo vụ mùa (Chính phủ Ấn Độ).", () => M.WHEAT_IN.map(([y, v]) => [`${y}–${String(y + 1).slice(2)}`, `${v}`])),
  tall: t("Lúa mì cao truyền thống: khi được bón phân, bông nặng kéo thân yếu đổ xuống (đổ rạp), và hạt bị mất."),
  dwarf: t(`Lúa mì bán lùn, do Norman Borlaug lai tạo ở Mexico từ ${M.GREEN.mexico}: thân thấp, cứng mang bông hạt nặng.`, () => [["Giải Nobel Hòa bình", `${M.GREEN.nobel}`], ["gạo IR8", `${M.GREEN.ir8}`]]),
  inputs: t("Gói Cách mạng xanh: hạt giống chỉ cho năng suất khi có đủ phần còn lại.", () => M.INPUTS.map(q => [q.name, q.what])),
  dry: t(`Vùng khô hạn, dưới khoảng ${M.DRY} mm mưa mỗi năm: chăn thả (chăn nuôi du mục, chăn nuôi đại gia súc), hoặc chỉ trồng trọt khi có tưới.`),
  tropics: t(`Vùng nhiệt đới ẩm: nóng quanh năm và trên khoảng ${n(M.WET_P)} mm: nương rẫy, đồn điền và lúa nước.`),
  places: t("Mười địa điểm, nhiệt độ so với lượng mưa, và cách mỗi nơi canh tác (các trị số khí hậu chuẩn đã làm tròn).", st => { const p = M.PLACES[M.placeAt(st.c).k]; return [['place', p.name], ['climate', `${String(p.t).replace('-', '−')} °C, ${n(p.p)} mm: ${p.zone}`], ['farming', p.farm]]; }),
  integrator: t("Nhà tích hợp: một công ty sở hữu nhà máy thức ăn chăn nuôi, đàn giống và trại ấp trứng, đàn gà và nhà máy chế biến (liên kết dọc).", () => M.CHAIN.map(q => [q.name, q.who])),
  grower: t(`Nông dân nuôi gia công theo hợp đồng sở hữu chuồng trại và đất, nuôi gà của nhà tích hợp để lấy phí; hơn ${M.BROILER.contract}% gà thịt Hoa Kỳ được nuôi theo cách này.`),
  store: t("Siêu thị: nhà bán lẻ ở cuối chuỗi."),
  birds: t(`Đàn gà: gà con từ trại ấp, lớn trong khoảng ${M.BROILER.weeks} tuần, được chế biến và bán.`),
  scale: t("Ít trang trại hơn, lớn hơn: trang trại trung bình của Hoa Kỳ (diện tích theo tỉ lệ) và số lượng trang trại (USDA).", () => [['1935', `${M.FARMS[1935].n} triệu trang trại, ${M.FARMS[1935].acres} mẫu Anh`], ['2022', `${M.FARMS[2022].n} triệu trang trại, ${M.FARMS[2022].acres} mẫu Anh`]]),
  ...Object.fromEntries(M.USES.map((u, i) => [u.key, t(`${u.name}: tô ${n(A(u))} USD mỗi héc-ta tại thị trấn, giảm ${n(S(u))} USD mỗi km (giả định: R = E(p − c) − Efd).`, st => { const k = M.freightK(st.c), e = M.edges(k); return [["năng suất E", `${u.E} t/ha`], ["giá − chi phí", `$${u.p - u.c}/t`], ["cước f", `${u.f} USD mỗi tấn mỗi km`], ['ring', `${r0(i ? e[i - 1] : 0)}–${r0(e[i])} km`]]; })])),
  town: t("Thị trấn chợ: thị trường duy nhất của quốc gia biệt lập."),
  probe: t("Một trang trại ở khoảng cách này trồng thứ nào trả tô cao nhất ở đó.", st => { const d = M.probeD(st.c), k = M.freightK(st.c), b = M.best(d, k); return [['distance', `${Math.round(d)} km`], ["cách sử dụng tốt nhất", b ? b.name : "không có (hoang dã)"], ['rent', b ? `${Math.round(M.rent(b, d, k))} USD mỗi ha` : '$0']]; }),
  coffee: t(`Các nước trồng cà phê, ${M.COFFEE_YEAR}, nổi lên theo sản lượng cà phê nhân xanh (FAOSTAT).`, () => M.COFFEE.slice(0, 5).map(([c, v]) => [c, `${mt(v)} triệu tấn`])),
  importers: t("Các nước nhập khẩu cà phê nhân xanh lớn nhất, nơi nó được rang, gắn thương hiệu và uống."),
  routes: t("Các tuyến đường biển từ cảng của người trồng đến các nhà rang xay: Santos đến New York và Rotterdam, Thành phố Hồ Chí Minh đến Genoa, Buenaventura đến New Orleans, Djibouti đến Hamburg."),
  value: t("Một đô la cà phê bán lẻ đi đâu dọc theo chuỗi (giả định): phần lớn giá trị được thêm vào sau khi hạt rời khỏi người trồng.", () => M.VALUE.map(q => [q.who, `${Math.round(q.v * 100)}¢`])),
  bare: t("Một sườn dốc trống, đã cày, trong cơn mưa: nước chảy đi và cuốn lớp đất mặt (xói mòn)."),
  terraces: t("Ruộng bậc thang: các bậc phẳng giữ mưa đủ lâu để thấm xuống, và đất ở lại."),
  salt: t("Nhiễm mặn: tưới mà không thoát nước làm mực nước ngầm dâng lên; nước được hút lên bề mặt bốc hơi và để lại muối, và cây trồng còi cọc. Thoát nước hạ mực nước xuống lần nữa.", st => [["năm tưới", `${Math.round(M.SALT.years * M.saltU(st.c))}`], ['world', `khoảng ${M.SALINE}% hoặc hơn đất được tưới bị muối làm hại`]]),
  desert: t(`Nhà cách mọi siêu thị hơn ${M.DESERT.urbanMi} dặm (thành phố giả định): tiêu chí đô thị của USDA cho mức tiếp cận thấp.`),
  homes: t("Nhà trong phạm vi một dặm của một siêu thị."),
  stores: t("Các siêu thị, mỗi siêu thị với vòng một dặm quanh nó. Cửa hàng C đóng rồi mở lại theo vòng lặp.", st => [["cửa hàng C", M.storeOpen(st.c) > 0.98 ? 'open' : M.storeOpen(st.c) < 0.02 ? 'closed' : "đóng hoặc mở lại"]]),
  fish: t(`Động vật thủy sinh, ${M.FISH.year}: lần đầu tiên nuôi vượt đánh bắt tự nhiên (FAO, SOFIA 2024).`, () => [['aquaculture', `${M.FISH.farmed} triệu tấn`], ['capture', `${M.FISH.caught} triệu tấn`]]),
  women: t(`Phụ nữ: khoảng ${M.WOMEN.labor}% lực lượng lao động nông nghiệp ở các nước đang phát triển (FAO).`),
  men: t(`Nam giới: khoảng ${100 - M.WOMEN.labor}%.`),
  yields: t(`Năng suất trên đất của nam giới và nữ giới: của phụ nữ thấp hơn ${M.WOMEN.gapLo}–${M.WOMEN.gapHi}% vì thiếu đất, tín dụng, hạt giống, phân bón và lời khuyên. Tiếp cận bình đẳng thu hẹp khoảng cách (FAO).`, () => [["sản lượng ở các nước đang phát triển", `+${M.WOMEN.outLo}–${M.WOMEN.outHi}%`], ["người đói", `−${M.WOMEN.hungryLo}–${M.WOMEN.hungryHi} triệu`]]),
};
