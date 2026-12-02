// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const ev = M.ev, n = x => x.toLocaleString('en-US');
const at = M.at, val = M.val, red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = (X, dx = 0) => ({ target: [X + dx, 0, 0.6], az: 0, el: 62, dist: 96 });
const nUN = M.sufLands;
const cupList = cs => cs.map(c => c === 'USA' ? "Hoa Kỳ" : c === 'United Kingdom' ? "Anh" : c).join(' and ');

export const PAGES = [
  {
    kicker: "Chương 9", title: "Toàn cầu hóa", sub: "c. 1900–nay",
    body: `
      <p class="lede">Năm ${M.PERIOD.from}, khoảng ${val(M.POP, 1900).toFixed(1)} tỷ người sống trên Trái Đất, phần lớn là nông dân, ít ai đi xa quá vài ngày đường kể từ nơi mình sinh ra. Đến năm ${M.NOW}, có hơn tám tỷ người, phần lớn sống ở thành phố, và một tin nhắn, một bài hát hay một con virus có thể băng qua thế giới trong một ngày hoặc ít hơn.</p>
      <p>Chương này có ba ý lớn. Thứ nhất, <b>công nghệ</b>: những cách mới để liên lạc, đi lại, trồng lương thực, tạo ra năng lượng và chống bệnh tật đã rút ngắn khoảng cách và kéo dài tuổi thọ, nhưng cũng mang đến những dịch bệnh mới và làm thay đổi môi trường ở quy mô hành tinh. Thứ hai, <b>nền kinh tế toàn cầu</b>: sau Đại suy thoái và hai cuộc chiến tranh thế giới, thương mại, đầu tư và các thể chế mới đan kết các nền kinh tế lại với nhau, và vào cuối thế kỷ XX nhiều chính phủ quay sang thị trường tự do. Thứ ba, <b>xã hội và văn hóa</b>: các phong trào đòi quyền lợi thách thức những định kiến cũ về chủng tộc, giới tính, giai cấp và tôn giáo; văn hóa đại chúng trở nên toàn cầu; và một số người phản đối những cái giá của toàn cầu hóa.</p>
      <p>Chương này chồng lên các chương khác của thế kỷ XX (Chương 7 và 8: các cuộc chiến tranh thế giới, Chiến tranh Lạnh, phi thực dân hóa). Ở đây sợi chỉ xuyên suốt là điều gì đã gắn kết thế giới lại, và ai được lợi, ai chịu thiệt vì điều đó.</p>
      <p>Hình minh họa là thế giới khi thời kỳ này trôi qua, từng năm một: ${red('red')} là những mối liên kết đã thu nhỏ thế giới, mỗi mối vẽ từ năm nó mở ra (vô tuyến qua Đại Tây Dương năm ${ev("Marconi")}, chuyến bay thẳng một mạch đầu tiên, cáp điện thoại, máy bay phản lực, tàu container, Web), và ${blue('blue')} là dân cư thế giới, mỗi tỷ người một chiếc đĩa.</p>
      <table class="data">
        <tr><th>chủ đề</th><th></th></tr>
        <tr><td>9.1</td><td>Những tiến bộ về công nghệ và trao đổi sau năm 1900</td></tr>
        <tr><td>9.2</td><td>Những tiến bộ và hạn chế của công nghệ sau năm 1900: bệnh tật</td></tr>
        <tr><td>9.3</td><td>Những tiến bộ công nghệ: các cuộc tranh luận về môi trường sau năm 1900</td></tr>
        <tr><td>9.4</td><td>Kinh tế trong thời đại toàn cầu</td></tr>
        <tr><td>9.5</td><td>Những lời kêu gọi cải cách và các phản ứng sau năm 1900</td></tr>
        <tr><td>9.6</td><td>Văn hóa toàn cầu hóa sau năm 1900</td></tr>
        <tr><td>9.7</td><td>Sự phản kháng toàn cầu hóa sau năm 1900</td></tr>
        <tr><td>9.8</td><td>Các thể chế phát triển trong một thế giới toàn cầu hóa</td></tr>
        <tr><td>9.9</td><td>Sự tiếp nối và thay đổi trong một thế giới toàn cầu hóa</td></tr>
      </table>
      <p>Chương 9 chiếm khoảng 8–10% bài thi AP.</p>`,
    cam: { target: [ST.cover + 0.5, 0, 0.6], az: 0, el: 70, dist: 96 }, lit: 'links', look: {}, scene: 'cover',
    fig: "Thế giới nối liền, 1900–2024",
  },
  {
    kicker: '9.1', title: "Những tiến bộ về công nghệ và trao đổi sau năm 1900", sub: "khoảng cách thu hẹp",
    body: `
      <p class="lede">Những cách mới để liên lạc và đi lại gần như xóa bỏ vấn đề khoảng cách địa lý. Nông nghiệp mới nuôi sống dân số tăng nhanh, và các nguồn năng lượng mới nâng cao năng suất và sản lượng hàng hóa.</p>
      <p><b>Liên lạc.</b> Guglielmo Marconi gửi một tín hiệu <b>vô tuyến</b> qua Đại Tây Dương năm ${ev("Marconi")}; đến những năm 1920, các đài phát thanh phát tin tức, âm nhạc và các bài diễn văn chính trị vào từng nhà. Truyền hình xuất hiện sau Chiến tranh thế giới thứ hai, vệ tinh từ những năm 1960 (Telstar truyền hình trực tiếp qua Đại Tây Dương năm 1962), và rồi <b>internet</b>: ARPANET nối những chiếc máy tính đầu tiên năm 1969, còn <b>World Wide Web</b>, được viết tại CERN ở Geneva, mở cửa cho công chúng năm ${ev("Web")}. Điện thoại <b>di động</b>, và sau năm 2007 là điện thoại thông minh, đặt mạng lưới ấy vào trong túi. Tỷ lệ người dùng internet trên thế giới tăng từ ${val(M.INTERNET, 2005)}% năm 2005 lên ${val(M.INTERNET, 2024)}% năm 2024 (ITU).</p>
      <p><b>Giao thông.</b> Anh em nhà Wright bay năm 1903; Alcock và Brown bay thẳng một mạch qua Đại Tây Dương năm ${ev("Alcock và Brown")}; máy bay phản lực chở khách bắt đầu bay đều đặn qua đó năm ${ev('jets')}, và <b>đi lại bằng đường hàng không</b> trở nên bình thường với hàng triệu người. Trên biển, <b>container vận chuyển</b>, một chiếc hộp thép tiêu chuẩn được chuyển từ tàu sang tàu hỏa rồi xe tải mà không cần dỡ hàng, khiến việc chuyên chở hàng hóa rẻ hơn nhiều: tàu <i>Ideal X</i> của Malcom McLean chở những container đầu tiên năm ${ev("tàu container")}.</p>
      <table class="data">
        <tr><th>vượt Đại Tây Dương</th><th>năm</th><th>khoảng</th></tr>
        ${M.CROSS.map(r => `<tr><td>${r.name}: ${r.who}</td><td>${r.y}</td><td>${r.h} giờ</td></tr>`).join('')}
        <tr><td>tín hiệu vô tuyến</td><td>${ev("Marconi")}</td><td>khoảng một phần trăm giây</td></tr>
      </table>
      <p><b>Cách mạng Xanh.</b> Từ những năm 1940, các nhà khoa học lai tạo các giống cây trồng năng suất cao: lúa mì thân thấp của Norman Borlaug ở Mexico, rồi Ấn Độ và Pakistan (ông đoạt giải Nobel Hòa bình năm ${M.GREEN.borlaug}), và lúa IR8 của Viện Nghiên cứu Lúa gạo Quốc tế ở Philippines (${M.GREEN.ir8}). Cùng với phân hóa học, thuốc trừ sâu và thủy lợi, chúng khiến mỗi cánh đồng cho năng suất cao hơn nhiều: năng suất ngũ cốc của thế giới tăng từ ${val(M.YIELD, 1961)} tấn mỗi hecta năm 1961 lên ${val(M.YIELD, 2023)} năm 2023 (FAO), tăng hơn gấp ba. <b>Nông nghiệp thương mại</b>, và từ những năm 1990 là cây trồng <b>biến đổi gen</b>, nuôi sống một dân số tăng từ ${val(M.POP, 1950).toFixed(1)} tỷ năm 1950 lên ${val(M.POP, 2023).toFixed(1)} tỷ năm 2023. Giới phê bình lưu ý rằng thành quả chủ yếu thuộc về những nông dân có khả năng mua hạt giống, phân bón và nước, và rằng hóa chất cùng các giếng khoan làm đất và tầng nước ngầm kiệt quệ.</p>
      <p><b>Năng lượng.</b> <b>Dầu mỏ</b> cung cấp nhiên liệu cho ô tô, xe tải, tàu thuyền, máy bay và máy kéo, và trở thành nguyên liệu của nhựa và phân bón; quyền kiểm soát dầu mỏ khiến Trung Đông có vị trí chiến lược. <b>Điện hạt nhân</b> đưa điện vào lưới từ giữa những năm 1950 (Calder Hall ở Anh khai trương năm 1956). Năng lượng rẻ <b>nâng cao năng suất</b> và nhân lên sản xuất hàng hóa vật chất.</p>
      <p>Hình minh họa: bốn phương tiện vượt Đại Tây Dương, mỗi chiếc với tốc độ thật so với các chiếc kia (con tàu viễn dương vượt một lần trong khi Concorde vượt ${M.CROSS[3].n} lần); xung màu mực ở phía sau là một tín hiệu vô tuyến. Trên tờ giấy kẻ ô, năng suất ngũ cốc của thế giới tự vẽ ra, 1961–2023.</p>`,
    cam: { target: [ST.tech, 2.0, -0.8], az: 0, el: 20, dist: 40 }, lit: 'jet', look: {}, scene: 'tech',
    fig: "Đại Tây Dương thu hẹp",
  },
  {
    kicker: '9.2', title: "Những tiến bộ và hạn chế của công nghệ sau năm 1900: bệnh tật", sub: "sống lâu hơn, dịch bệnh mới",
    body: `
      <p class="lede">Y học giúp con người sống sót và sống lâu hơn bao giờ hết. Nhưng các bệnh của sự nghèo đói vẫn tồn tại, các dịch bệnh mới xuất hiện, và cuộc sống dài hơn, ổn định hơn mang đến nhiều bệnh của tuổi già và lối sống hơn.</p>
      <p><b>Những đổi mới y học.</b> Alexander Fleming phát hiện ra <b>penicillin</b> năm ${ev('penicillin')}; được sản xuất hàng loạt từ Chiến tranh thế giới thứ hai, <b>kháng sinh</b> khiến những bệnh nhiễm trùng từng giết hàng triệu người trở nên chữa được. <b>Vắc-xin</b> theo sau: <b>vắc-xin bại liệt</b> của Jonas Salk được cấp phép năm ${ev("vắc-xin bại liệt")}, và số ca bại liệt đã giảm hơn 99% kể từ năm 1988 (WHO). Một chiến dịch tiêm chủng toàn thế giới đã biến <b>đậu mùa</b>, căn bệnh ước tính đã giết ${M.SMALLPOX.deaths20c} triệu người chỉ riêng trong thế kỷ XX, thành bệnh đầu tiên của loài người từng được <b>thanh toán</b>: ca mắc tự nhiên cuối cùng xảy ra ở Somalia năm ${M.SMALLPOX.last}, và Đại hội đồng Y tế Thế giới tuyên bố nó đã biến mất năm ${M.SMALLPOX.declared}. Nước sạch, vệ sinh và dinh dưỡng tốt hơn quan trọng chẳng kém bất kỳ loại thuốc nào.</p>
      <table class="data">
        <tr><th>thế giới</th>${[1900, 1950, 1980, 2000, 2023].map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>tuổi thọ khi sinh (năm)</td>${[1900, 1950, 1980, 2000, 2023].map(y => `<td>${at(M.LIFE, y).toFixed(0)}</td>`).join('')}</tr>
        <tr><td>trẻ em chết trước năm tuổi (%)</td>${[1900, 1950, 1980, 2000, 2023].map(y => `<td>${at(M.CHILD, y).toFixed(0)}</td>`).join('')}</tr>
      </table>
      <p>(Our World in Data, từ Riley, Gapminder, Liên Hợp Quốc. Các ước tính trước năm 1950 chỉ là sơ lược.)</p>
      <p><b>Các bệnh của sự nghèo đói vẫn tồn tại.</b> <b>Sốt rét</b>, <b>lao</b> và <b>tả</b> có thể phòng ngừa hoặc chữa khỏi, nhưng chúng vẫn giết nhiều nhất ở nơi người dân nghèo: năm ${M.POOR.year}, sốt rét giết khoảng ${n(M.POOR.malaria)} người, phần lớn là trẻ em châu Phi, và bệnh lao giết khoảng ${M.POOR.tb} triệu người (WHO).</p>
      <p><b>Dịch bệnh mới.</b> <b>Đại dịch cúm 1918–1920</b>, lây lan nhờ binh lính và tàu bè vào cuối Chiến tranh thế giới thứ nhất, giết khoảng ${M.FLU.dead} triệu người (các ước tính từ ${M.FLU.lo} đến ${M.FLU.hi} triệu). <b>HIV/AIDS</b>, được báo cáo lần đầu năm ${ev('AIDS')}, đã giết khoảng ${M.HIV.dead} triệu người tính đến năm ${M.HIV.year}, và ${M.HIV.living} triệu người đang sống chung với HIV, hai phần ba trong số đó ở châu Phi hạ Sahara (UNAIDS); thuốc kháng virus, từ cuối những năm 1990, biến nó từ bản án tử hình thành một căn bệnh mạn tính đối với những ai tiếp cận được thuốc. <b>Ebola</b> tấn công Tây Phi năm 2014–2016. <b>COVID-19</b>, được tuyên bố là đại dịch năm ${ev('COVID-19')}, lan theo các tuyến đường của một thế giới kết nối; WHO ghi nhận hơn 7 triệu ca tử vong được báo cáo tính đến năm 2024, và các ước tính về số ca tử vong vượt mức bình thường còn cao hơn nhiều.</p>
      <p><b>Các bệnh của cuộc sống dài hơn.</b> Khi con người sống lâu hơn và ăn nhiều hơn, hút thuốc nhiều hơn, ngồi nhiều hơn, <b>bệnh tim</b>, <b>tiểu đường</b>, ung thư và <b>bệnh Alzheimer</b> trở thành những nguyên nhân tử vong hàng đầu, trước hết ở các nước giàu, rồi ở khắp nơi.</p>
      <p><b>Kiểm soát sinh sản.</b> Các biện pháp tránh thai hiệu quả hơn, nhất là thuốc tránh thai (được chấp thuận ở Hoa Kỳ năm 1960), trao cho phụ nữ quyền kiểm soát khả năng sinh sản tốt hơn, làm thay đổi các thực hành tình dục và góp phần hạ tỷ lệ sinh ở nhiều vùng. Một số nhà nước hành động trực tiếp: chính sách một con của Trung Quốc kéo dài từ khoảng năm 1980 đến 2015.</p>
      <p>Hình minh họa: tuổi thọ thế giới (${red('red')}) và tỷ lệ trẻ em chết trước năm tuổi (${blue('blue')}) tự vẽ ra từ năm 1900; các dịch bệnh treo bên dưới đường cong, các phương thuốc đứng bên trên.</p>`,
    cam: { target: [ST.health, 5.1, 0], az: 0, el: 6, dist: 40 }, lit: 'life', look: {}, scene: 'health',
    fig: "Sống lâu hơn",
  },
  {
    kicker: '9.3', title: "Những tiến bộ công nghệ: các cuộc tranh luận về môi trường sau năm 1900", sub: "một hành tinh bị con người làm thay đổi",
    body: `
      <p class="lede">Khi dân số thế giới tăng nhanh hơn bao giờ hết, con người đã thay đổi căn bản mối quan hệ của mình với môi trường: họ dùng nhiều đất, nước và năng lượng hơn, tranh giành những nguồn tài nguyên hữu hạn, và làm thay đổi chính bầu không khí.</p>
      <table class="data">
        <tr><th>dân số thế giới đạt</th>${M.BILLIONS.slice(1).map(([b]) => `<th>${b} tỷ</th>`).join('')}</tr>
        <tr><td>vào năm</td>${M.BILLIONS.slice(1).map(([, y]) => `<td>${y}</td>`).join('')}</tr>
      </table>
      <p>(Liên Hợp Quốc. Tỷ người đầu tiên mất cả lịch sử loài người, đến khoảng ${M.BILLIONS[0][1]}; mỗi tỷ kể từ năm 1960 mất 11 đến 14 năm.)</p>
      <p><b>Tài nguyên.</b> Con người khai thác và tranh giành tài nguyên của Trái Đất gay gắt hơn bao giờ hết. Trước hết là dầu mỏ: các thành viên Ả Rập của OPEC cắt giảm nguồn cung năm 1973, khiến giá tăng gấp bốn lần. Nước cũng vậy: các nhà hoạch định Liên Xô chuyển hướng các con sông nuôi <b>biển Aral</b> để tưới bông từ những năm 1960, và đến những năm 2000 nó đã mất phần lớn diện tích. Rừng bị phát quang để làm nông trại, đồn điền chăn nuôi và lấy gỗ (Amazon, Đông Nam Á); chăn thả quá mức và hạn hán làm <b>sa mạc hóa</b> lan rộng dọc vùng Sahel; và tốc độ <b>tuyệt chủng</b> tăng lên.</p>
      <p><b>Ô nhiễm</b> đe dọa nguồn nước và không khí. Cuốn <i>Mùa xuân im lặng</i> (${ev("Mùa xuân im lặng")}) của Rachel Carson cảnh báo về những gì thuốc trừ sâu như DDT gây ra cho chim và con người. Các thảm họa công nghiệp giáng nặng nhất lên người nghèo: một vụ rò rỉ khí ở nhà máy của Union Carbide tại Bhopal, Ấn Độ, giết hàng nghìn người năm 1984; lò phản ứng Chernobyl phát nổ năm ${ev("Chernobyl")}.</p>
      <p><b>Sự nóng lên toàn cầu</b> là hệ quả lớn của việc thải khí nhà kính. Đốt than, dầu và khí đã đưa ${val(M.CO2, 1900)} tỷ tấn khí carbon dioxide vào không khí năm 1900 và ${val(M.CO2, 2024)} tỷ năm 2024 (Global Carbon Budget). Lượng CO₂ trong khí quyển tăng từ khoảng ${M.PREIND} phần triệu trước thời công nghiệp lên ${val(M.PPM, 2024)} năm 2024, và ${M.WARM.y} ấm hơn cuối thế kỷ XIX khoảng ${M.WARM.c} °C (WMO), là năm nóng nhất từng ghi nhận.</p>
      <table class="data">
        <tr><th></th>${[1900, 1950, 1980, 2000, 2024].map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>CO₂ thải ra (tỷ tấn)</td>${[1900, 1950, 1980, 2000, 2024].map(y => `<td>${at(M.CO2, y).toFixed(1)}</td>`).join('')}</tr>
        <tr><td>CO₂ trong không khí (ppm)</td>${[1900, 1950, 1980, 2000, 2024].map(y => `<td>${Math.round(at(M.PPM, y))}</td>`).join('')}</tr>
      </table>
      <p><b>Các cuộc tranh luận.</b> <b>Ngày Trái Đất</b> đầu tiên (${ev("Ngày Trái Đất")}) và các đạo luật môi trường mới nối tiếp Carson. Các nước hợp tác ở nơi vấn đề rõ ràng và cách chữa rẻ: <b>Nghị định thư Montreal</b> (${ev("Nghị định thư Montreal")}) loại bỏ dần các hóa chất phá hủy tầng ozone, và nó có hiệu quả. Về khí hậu, cuộc tranh luận khó hơn: ai nên cắt giảm trước, các nước giàu đã thải phần lớn lượng carbon hiện có trong không khí, hay các nước đang tăng trưởng nhanh (Trung Quốc trở thành nước thải nhiều nhất vào những năm 2000)? Hội nghị thượng đỉnh Trái Đất ở Rio (${ev("Rio")}), <b>Nghị định thư Kyoto</b> (${ev("Kyoto")}), chỉ ràng buộc các nước giàu, và <b>Thỏa thuận Paris</b> (${ev("Thỏa thuận Paris")}), theo đó mỗi nước tự đặt mục tiêu để giữ mức nóng lên “thấp hơn hẳn” 2 °C, là những bước đi.</p>
      <p>Hình minh họa: lượng carbon dioxide thải ra mỗi năm (${red('red')}) và trong không khí (${blue('blue')}), 1900–2024; khói của nhà máy dày lên khi lượng khí thải tăng.</p>`,
    cam: { target: [ST.env, 5.2, 0], az: 0, el: 8, dist: 42 }, lit: 'emissions', look: {}, scene: 'env',
    fig: "Carbon dioxide",
  },
  {
    kicker: '9.4', title: "Kinh tế trong thời đại toàn cầu", sub: "thị trường tự do và sản xuất toàn cầu",
    body: `
      <p class="lede">Các nhà nước đáp lại những thách thức kinh tế của thế kỷ XX theo những cách khác nhau. Trong một xu hướng được đẩy nhanh bởi sự kết thúc của Chiến tranh Lạnh, nhiều chính phủ vào cuối thế kỷ XX khuyến khích các chính sách <b>thị trường tự do</b> và <b>tự do hóa kinh tế</b>.</p>
      <p><b>Trước đó.</b> Thời kỳ toàn cầu hóa đầu tiên đạt đỉnh trước Chiến tranh thế giới thứ nhất: thương mại chiếm khoảng ${val(M.TRADE, 1913)}% sản lượng thế giới năm 1913. Chiến tranh, Đại suy thoái và thuế quan bảo hộ đã cắt nó xuống còn khoảng ${val(M.TRADE, 1938)}% vào năm 1938. Sau năm 1945, các chính phủ quản lý nền kinh tế của mình nhiều hơn: Chính sách Kinh tế Mới và chi tiêu theo Keynes ở phương Tây, các nhà nước phúc lợi ở châu Âu, các nền kinh tế kế hoạch hóa trong thế giới cộng sản và công nghiệp do nhà nước dẫn dắt ở nhiều nước mới độc lập.</p>
      <p><b>Quay sang thị trường.</b> Vào những năm 1970, các cú sốc dầu mỏ và “đình lạm” (lạm phát cùng với thất nghiệp) làm mất uy tín của sự đồng thuận thời hậu chiến. Các chính phủ cắt giảm thuế, bãi bỏ quy định, bán các công ty nhà nước (<b>tư nhân hóa</b>) và hạ các rào cản thương mại:</p>
      <table class="data">
        <tr><th>ở đâu</th><th>từ</th><th>ai</th></tr>
        ${M.LIBERAL.map(r => `<tr><td>${r.country === 'USA' ? "Hoa Kỳ" : r.country === 'United Kingdom' ? "Anh" : r.country}</td><td>${r.y}</td><td>${r.who}</td></tr>`).join('')}
      </table>
      <p>Chế độ quân sự của <b>Augusto Pinochet</b> ở Chile, sau cuộc đảo chính năm 1973, áp dụng các ý tưởng của những nhà kinh tế được đào tạo tại Đại học Chicago. <b>Margaret Thatcher</b> tư nhân hóa British Telecom, British Gas và nhiều thứ khác, đồng thời bẻ gãy sức mạnh của các công đoàn; <b>Ronald Reagan</b> cắt giảm thuế và các quy định. <b>Đặng Tiểu Bình</b> giữ nguyên sự cai trị của Đảng Cộng sản nhưng mở cửa Trung Quốc cho thị trường và đầu tư nước ngoài, với các Đặc khu Kinh tế như Thâm Quyến từ năm 1980. Sau khi Liên Xô sụp đổ năm 1991, Nga và Đông Âu nhanh chóng chuyển sang thị trường, với những hậu quả đau đớn.</p>
      <p><b>Một sự phân công lao động mới.</b> Những cuộc cách mạng về công nghệ thông tin và truyền thông xây dựng <b>các nền kinh tế tri thức</b> ở một số khu vực (tài chính, phần mềm và nghiên cứu ở Hoa Kỳ, Tây Âu và Nhật Bản; dịch vụ phần mềm ở Bangalore). Trong khi đó, <b>sản xuất chế tạo</b> chuyển sang <b>châu Á và Mỹ Latinh</b>, nơi lao động rẻ hơn: trước hết là “những con hổ châu Á” (Hàn Quốc, Đài Loan, Hồng Kông và Singapore), rồi Trung Quốc, nước gia nhập WTO năm ${ev("Trung Quốc vào WTO")} và trở thành công xưởng của thế giới; các nhà máy <b>maquiladora</b> ở biên giới Mexico (từ 1965) lắp ráp hàng hóa cho thị trường Mỹ. <b>Các tập đoàn đa quốc gia</b> tổ chức sản xuất xuyên biên giới. Thương mại tăng lên khoảng ${val(M.TRADE, 2008)}% sản lượng thế giới năm 2008 trước khi <b>khủng hoảng tài chính toàn cầu</b> kéo nó xuống; tính đến ${M.NOW} nó là khoảng ${val(M.TRADE, 2024)}% (Ngân hàng Thế giới).</p>
      <p>Hội nhập cũng làm khủng hoảng lan rộng: cuộc khủng hoảng tài chính châu Á năm 1997 và cú sụp đổ năm ${ev("khủng hoảng năm 2008")} đi từ thị trường này sang thị trường khác chỉ trong vài tuần.</p>
      <p>Hình minh họa: ${red('red')} là các chính phủ quay sang thị trường, mỗi chính phủ vào năm của mình, cùng đồ thị thương mại tính theo phần trăm sản lượng thế giới, 1870–2024; ${blue('blue')} là các nhà máy xuất khẩu của châu Á khi chúng cất cánh.</p>`,
    cam: { target: [ST.econ + 0.5, 1.5, -2.4], az: 0, el: 54, dist: 100 }, lit: 'trade', look: {}, scene: 'econ',
    fig: "Nền kinh tế toàn cầu",
  },
  {
    kicker: '9.5', title: "Những lời kêu gọi cải cách và các phản ứng sau năm 1900", sub: "quyền cho tất cả mọi người",
    body: `
      <p class="lede">Các lập luận dựa trên quyền con người thách thức những định kiến cũ về <b>chủng tộc, giai cấp, giới tính và tôn giáo</b>. Ở phần lớn thế giới, giáo dục và các vai trò chính trị, nghề nghiệp trở nên cởi mở hơn với mọi người thuộc mọi chủng tộc, giai cấp, giới tính và tín ngưỡng, dù thường chỉ sau những cuộc đấu tranh dài, và một số nhà nước đáp lại bằng đàn áp.</p>
      <p><b>Nhân quyền.</b> Năm ${M.RIGHTS.udhr}, Liên Hợp Quốc thông qua <b>Tuyên ngôn Quốc tế Nhân quyền</b>, do một ủy ban do Eleanor Roosevelt chủ trì soạn thảo: các quyền thuộc về “mọi thành viên của gia đình nhân loại”, không phân biệt chủng tộc, giới tính, tôn giáo hay nguồn gốc. Nó không ràng buộc ai về mặt pháp luật, nhưng các phong trào ở khắp nơi đều viện dẫn nó.</p>
      <p><b>Chủng tộc.</b> Các nhà văn của phong trào Négritude những năm 1930 (Aimé Césaire, Léopold Senghor) khẳng định giá trị của văn hóa châu Phi trước sự phân biệt chủng tộc của thực dân. Ở Hoa Kỳ, <b>phong trào dân quyền</b> giành được Đạo luật Dân quyền (1964) và Đạo luật Quyền bầu cử (${M.RIGHTS.vra}). Ở Nam Phi, chế độ <b>apartheid</b>, sự phân biệt chủng tộc hợp pháp từ năm 1948, sụp đổ trước sự phản kháng trong nước và các lệnh trừng phạt từ bên ngoài; Nelson Mandela, được trả tự do năm 1990, trở thành tổng thống sau cuộc bầu cử đa chủng tộc đầu tiên năm ${M.RIGHTS.apartheid}.</p>
      <p><b>Giới tính.</b> Phụ nữ giành quyền bầu cử từng nước một (hình minh họa cho thấy khi nào mọi người trưởng thành, nam và nữ, có thể bỏ phiếu), và bước vào trường học, đại học và công việc có lương với số lượng ngày càng tăng. Cuốn <i>Giới tính thứ hai</i> (${M.RIGHTS.beauvoir}) của Simone de Beauvoir và <i>Bí ẩn nữ tính</i> (${M.RIGHTS.friedan}) của Betty Friedan đã định hình một phong trào nữ quyền lan ra toàn cầu: công ước của Liên Hợp Quốc chống phân biệt đối xử với phụ nữ (CEDAW, ${M.RIGHTS.cedaw}) và hội nghị Bắc Kinh (${M.RIGHTS.beijing}), nơi “quyền của phụ nữ là quyền con người” trở thành khẩu hiệu. Tỷ lệ người trưởng thành biết đọc tăng từ khoảng ${val(M.LITERACY, 1900)}% năm 1900 lên ${val(M.LITERACY, 2023)}% năm 2023 (UNESCO), với khoảng cách giữa nam và nữ thu hẹp lại.</p>
      <p><b>Giai cấp và tôn giáo.</b> Các phong trào của công nhân và nông dân đòi ruộng đất và tiền công công bằng. Ở Mỹ Latinh, <b>thần học giải phóng</b> (Gustavo Gutiérrez, <i>Thần học giải phóng</i>, ${M.RIGHTS.gutierrez}) kêu gọi Giáo hội Công giáo đứng về phía người nghèo; Tổng giám mục Óscar Romero của El Salvador bị ám sát vì điều đó năm 1980. Công đồng Vatican II (1962–1965) mở Giáo hội ra với thế giới hiện đại.</p>
      <p><b>Các phản ứng.</b> Một số nhà nước mở rộng quyền; những nước khác dập tắt đòi hỏi về quyền, như quân đội Trung Quốc đã làm ở Quảng trường Thiên An Môn vào tháng 6 năm 1989.</p>
      <table class="data">
        <tr><th>quyền bầu cử phổ thông cho nam và nữ từ</th><th></th></tr>
        ${[['New Zealand', 'New Zealand'], ["Phần Lan", "Phần Lan"], ['Russia', 'Russia'], ['United Kingdom', "Anh"], ["Pháp", "Pháp"], ["Ấn Độ", "Ấn Độ"], ['Japan', 'Japan'], ['USA', "Hoa Kỳ"], ["Thụy Sĩ", "Thụy Sĩ"], ["Brazil", "Brazil"], ['South Africa', 'South Africa']].map(([k, nm]) => `<tr><td>${nm}</td><td>${M.SUFFRAGE[k]}</td></tr>`).join('')}
      </table>
      <p>(Chỉ số Từ vựng về Dân chủ Bầu cử: năm mà mọi người đàn ông và phụ nữ trưởng thành có thể bỏ phiếu. Chỉ số này nghiêm ngặt: Hoa Kỳ được tính từ Đạo luật Quyền bầu cử, Brazil từ khi bỏ bài kiểm tra biết chữ. Tính đến năm 2024, Ả Rập Xê Út, Qatar và Các Tiểu vương quốc Ả Rập Thống nhất chưa có quyền bỏ phiếu phổ thông.)</p>
      <p>Hình minh họa: mỗi nước chuyển sang ${red('red')} vào năm nó có quyền bầu cử phổ thông; số đếm chạy từ 1 trong ${nUN} quốc gia và vùng lãnh thổ trên bản đồ vào năm 1893 đến ${M.sufCount(M.NOW)} vào năm ${M.NOW}. Chiếc ghim ${blue('blue')} là Paris, nơi Tuyên ngôn Quốc tế được thông qua.</p>`,
    cam: MAP(ST.rights), lit: 'suffrage', look: {}, scene: 'rights',
    fig: "Quyền bầu cử cho tất cả mọi người",
  },
  {
    kicker: '9.6', title: "Văn hóa toàn cầu hóa sau năm 1900", sub: "một thế giới chung của ca khúc, màn ảnh và thể thao",
    body: `
      <p class="lede">Những biến đổi về chính trị, kinh tế, xã hội và công nghệ đã tạo ra các hình thức mới của <b>văn hóa đại chúng và văn hóa tiêu dùng</b> có tầm ảnh hưởng ngày càng toàn cầu. Ảnh hưởng đi theo nhiều chiều, không chỉ từ phương Tây ra ngoài.</p>
      <p><b>Màn ảnh.</b> <b>Hollywood</b> chiếm lĩnh các rạp chiếu phim trên thế giới từ thập niên 1920. Nền điện ảnh Ấn Độ, tập trung ở Mumbai (<b>Bollywood</b>), sản xuất nhiều phim truyện hơn bất kỳ quốc gia nào khác và có khán giả khắp châu Á, châu Phi và Trung Đông; <b>Nollywood</b> của Nigeria phát triển từ thập niên 1990; các bộ <b>telenovela</b> của Brazil và Mexico cùng <b>anime</b> của Nhật Bản được chiếu trên toàn thế giới.</p>
      <p><b>Âm nhạc.</b> Nhạc jazz và rock lan ra từ Hoa Kỳ; <b>reggae</b> từ Jamaica đi khắp thế giới cùng Bob Marley vào thập niên 1970; nhạc pop Hàn Quốc (<b>K-pop</b>), được nhà nước Hàn Quốc hậu thuẫn, đã đưa “Gangnam Style” thành video YouTube đầu tiên đạt một tỉ lượt xem (${M.GANGNAM}). Internet và mạng xã hội, được ${val(M.INTERNET, 2024)}% dân số thế giới sử dụng tính đến năm 2024, giúp văn hóa của bất kỳ ai cũng có thể đến với mọi người.</p>
      <p><b>Thể thao.</b> Thế vận hội Olympic hiện đại bắt đầu ở Athens năm 1896; <b>World Cup</b> của FIFA bắt đầu ở Uruguay năm 1930 và trở thành sự kiện được xem nhiều nhất hành tinh. Các nước chủ nhà cho thấy môn bóng đá đã toàn cầu hóa ra sao: châu Á lần đầu vào năm ${M.CUPS.find(r => r[1].includes('Japan'))[0]}, châu Phi năm ${M.CUPS.find(r => r[1].includes('South Africa'))[0]}, thế giới Ả Rập năm ${M.CUPS.find(r => r[1].includes('Qatar'))[0]}. Giải cricket Indian Premier League (2008) thu hút cầu thủ và tiền bạc từ khắp thế giới.</p>
      <table class="data">
        <tr><th>World Cup</th><th>nước chủ nhà</th></tr>
        ${M.CUPS.filter(([y]) => [1930, 1950, 1970, 1994, 2002, 2010, 2022].includes(y)).map(([y, cs]) => `<tr><td>${y}</td><td>${cupList(cs)}</td></tr>`).join('')}
      </table>
      <p><b>Văn hóa tiêu dùng.</b> Các thương hiệu toàn cầu (Coca-Cola, McDonald’s, Sony) bán cùng một loại hàng hóa ở khắp nơi, và tiếng Anh trở thành ngôn ngữ chung của kinh doanh, khoa học và internet. Những người chỉ trích nói đến “Mỹ hóa”; nhưng các nền văn hóa địa phương đã tiếp thu có chọn lọc những gì du nhập vào và cũng gửi văn hóa của mình ra ngoài, còn các tôn giáo cũng lan rộng: Ngũ Tuần giáo (Pentecostal) phát triển nhanh ở châu Phi, châu Mỹ Latinh và châu Á.</p>
      <p>Hình minh họa: mỗi nước chủ nhà World Cup chuyển ${red('red')} vào năm đăng cai, nước mới nhất đứng cao nhất; những vòng tròn ${blue('blue')} lan ra từ những nơi văn hóa đại chúng bắt nguồn.</p>`,
    cam: MAP(ST.culture), lit: 'cups', look: {}, scene: 'culture',
    fig: "Văn hóa đi ra toàn cầu",
  },
  {
    kicker: '9.7', title: "Sự phản kháng chống toàn cầu hóa sau năm 1900", sub: "ai phải trả giá?",
    body: `
      <p class="lede">Các phong trào trên khắp thế giới phản đối việc <b>những hệ quả về môi trường và kinh tế</b> của hội nhập toàn cầu đè nặng không đồng đều: lên người nghèo, người lao động, rừng và những dân tộc có rất ít tiếng nói trong các quyết định.</p>
      <p><b>Các phong trào môi trường.</b> <b>Ngày Trái Đất</b> đầu tiên (${ev("Ngày Trái Đất")}) thu hút hàng triệu người ở Hoa Kỳ. <b>Greenpeace</b> ra đời năm ${ev("Greenpeace")} khi các nhà hoạt động dong thuyền từ Vancouver để phản đối các vụ thử hạt nhân của Mỹ ở Alaska, rồi phát triển thành một tổ chức toàn cầu. Ở chân dãy Himalaya của Ấn Độ, dân làng thuộc phong trào <b>Chipko</b> (${ev("Chipko")}), nhiều người là phụ nữ, đã ôm lấy cây để ngăn việc khai thác gỗ thương mại. Ở Kenya, <b>Phong trào Vành đai Xanh</b> (${ev("Vành đai Xanh")}) của <b>Wangari Maathai</b> tổ chức phụ nữ trồng hàng chục triệu cây để chống nạn phá rừng và đói nghèo; năm 2004 bà trở thành người phụ nữ châu Phi đầu tiên giành giải Nobel Hòa bình.</p>
      <p><b>Phản kháng kinh tế.</b> Ngày 1 tháng 1 năm ${ev("NAFTA, Zapatista")}, ngày Hiệp định Thương mại Tự do Bắc Mỹ có hiệu lực, <b>phong trào Zapatista</b>, một phong trào của người bản địa ở Chiapas, Mexico, đã nổi dậy chống lại hiệp định này và chống việc chấm dứt chế độ đất đai công xã. Ở <b>Seattle</b> năm ${ev("Seattle")}, hàng chục nghìn thành viên công đoàn, nhà bảo vệ môi trường và sinh viên đã khiến cuộc họp của Tổ chức Thương mại Thế giới không thể khai mạc đúng giờ. Diễn đàn Xã hội Thế giới (Porto Alegre, 2001) đáp lại diễn đàn của các nhà lãnh đạo doanh nghiệp ở Davos bằng khẩu hiệu “một thế giới khác là có thể.” Sau cuộc khủng hoảng năm 2008, phong trào <b>Chiếm phố Wall</b> (${ev("Occupy")}) phản đối bất bình đẳng với khẩu hiệu “Chúng ta là 99%,” và các chính sách thắt lưng buộc bụng ở Hy Lạp và Tây Ban Nha làm bùng nổ những cuộc biểu tình lớn.</p>
      <p><b>Phản ứng chính trị.</b> Một số cuộc phản kháng mang hình thức dân tộc chủ nghĩa: chống nhập cư và chống các thể chế siêu quốc gia, như khi nước Anh bỏ phiếu rời Liên minh châu Âu năm ${ev("Cuộc bỏ phiếu Brexit")}.</p>
      <table class="data">
        <tr><th>phong trào</th><th>năm</th><th>chống lại</th></tr>
        ${M.PROTESTS.map(p => `<tr><td>${p.name}</td><td>${p.y}</td><td>${p.what}</td></tr>`).join('')}
      </table>
      <p>Hình minh họa: những ghim ${red('red')} mọc lên ở nơi các phong trào bắt đầu; ${blue('blue')} các nước NAFTA từ năm 1994 và WTO ở Geneva từ năm 1995; bên cạnh bản đồ, người biểu tình vây quanh trung tâm hội nghị Seattle.</p>`,
    cam: { target: [ST.resist - 2.2, 0, 0.6], az: 0, el: 62, dist: 104 }, lit: 'protests', look: {}, scene: 'resist',
    fig: "Điện trở",
  },
  {
    kicker: '9.8', title: "Các thể chế phát triển trong một thế giới toàn cầu hóa", sub: "Liên hợp quốc, các khối thương mại và các tổ chức phi chính phủ",
    body: `
      <p class="lede">Các tổ chức quốc tế mới ra đời với mục tiêu tuyên bố là giữ gìn hòa bình và giúp hợp tác dễ dàng hơn. Các thể chế kinh tế, các tập đoàn đa quốc gia và các hiệp định thương mại khu vực lan truyền những nguyên tắc của kinh tế thị trường tự do. Các tổ chức nhân đạo ứng phó với các cuộc khủng hoảng trên khắp thế giới.</p>
      <p><b>Liên hợp quốc</b> được thành lập năm ${ev("Liên Hợp Quốc")}, sau thất bại của Hội Quốc Liên, bởi ${val(M.UNGROW, 1945)} quốc gia. Mọi thành viên đều có chân trong <b>Đại hội đồng</b>; <b>Hội đồng Bảo an</b> có thể cho phép sử dụng vũ lực, và năm ủy viên thường trực của hội đồng (Hoa Kỳ, Liên Xô nay là Nga, Anh, Pháp và Trung Quốc) đều có quyền phủ quyết, điều thường làm hội đồng tê liệt trong Chiến tranh Lạnh. Lực lượng gìn giữ hòa bình của Liên hợp quốc được triển khai từ năm 1956 (Suez). Các cơ quan chuyên môn hoạt động về y tế (WHO, ${ev("nhân quyền")}), trẻ em (UNICEF, 1946), giáo dục và văn hóa (UNESCO). Khi các thuộc địa giành độc lập, số thành viên tăng lên ${val(M.UNGROW, 1960)} vào năm 1960 và ${val(M.UNGROW, 2011)} vào năm 2011.</p>
      <table class="data">
        <tr><th>năm</th>${[1945, 1960, 1975, 1992, 2011].map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>Thành viên Liên hợp quốc</td>${[1945, 1960, 1975, 1992, 2011].map(y => `<td>${val(M.UNGROW, y)}</td>`).join('')}</tr>
      </table>
      <p><b>Các thể chế kinh tế.</b> Hội nghị Bretton Woods (${ev("Bretton Woods")}) lập ra <b>Quỹ Tiền tệ Quốc tế</b> và <b>Ngân hàng Thế giới</b>; <b>GATT</b> (${ev('GATT')}) cắt giảm thuế quan qua từng vòng đàm phán và trở thành <b>Tổ chức Thương mại Thế giới</b> năm ${ev('WTO')}. Các khoản vay của họ thường đi kèm điều kiện cắt giảm chi tiêu, tư nhân hóa và mở cửa thị trường, điều mà những người chỉ trích cho là gây ra khó khăn.</p>
      <p><b>Các khối khu vực.</b> Cộng đồng Kinh tế châu Âu (${ev("Hiệp ước Roma")}) trở thành <b>Liên minh châu Âu</b> (${ev("Liên minh châu Âu")}), dùng đồng euro từ năm 1999; <b>ASEAN</b> (${ev('ASEAN')}) gắn kết Đông Nam Á; Tổ chức Thống nhất châu Phi (1963) trở thành Liên minh châu Phi (2002); Mercosur (1991) gắn kết các nền kinh tế Nam Mỹ; và <b>NAFTA</b> (${ev("NAFTA, Zapatista")}) liên kết Hoa Kỳ, Canada và Mexico (được thay thế bằng USMCA năm 2020).</p>
      <p><b>Các tập đoàn đa quốc gia</b> như ${M.MNC.map(m => `${m.name} (${m.home})`).join(', ')} trở nên sánh ngang các quốc gia về tài sản, sản xuất và bán hàng ở hàng chục nước.</p>
      <p><b>Các tổ chức nhân đạo</b>, của chính phủ và phi chính phủ (NGO): Hội Chữ thập đỏ (1863), UNICEF, Tổ chức Ân xá Quốc tế (1961), Médecins Sans Frontières (Bác sĩ Không biên giới, 1971) và WHO, tổ chức dẫn đầu chiến dịch xóa sổ bệnh đậu mùa.</p>
      <p>Hình minh họa: mỗi quốc gia chuyển ${red('red')} vào năm gia nhập Liên hợp quốc (các quốc gia hiện nay, theo ngày tháng của Liên hợp quốc), và số lượng tăng dần trên tờ giấy kẻ ô phía sau.</p>`,
    cam: { target: [ST.inst + 0.5, 1.5, -2.4], az: 0, el: 54, dist: 100 }, lit: 'unmap', look: {}, scene: 'inst',
    fig: "Liên hợp quốc lớn mạnh",
  },
  {
    kicker: '9.9', title: "Sự liên tục và thay đổi trong một thế giới toàn cầu hóa", sub: "khoa học và công nghệ đã thay đổi được bao nhiêu?",
    body: `
      <p class="lede">Giải thích sự liên tục và thay đổi nghĩa là nói rõ điều gì đã thay đổi, điều gì vẫn như cũ, và vì sao. Với giai đoạn từ năm 1900 đến nay, câu hỏi là khoa học, công nghệ và nền kinh tế toàn cầu đã biến đổi đời sống con người đến mức nào, và đồng đều ra sao.</p>
      <table class="data">
        <tr><th></th><th>thay đổi</th><th>liên tục</th></tr>
        <tr><td>khoảng cách</td><td>radio, hàng không, container, internet: hàng hóa và ý tưởng vượt qua thế giới chỉ trong vài giờ</td><td>khả năng tiếp cận không đồng đều: ${(100 - val(M.INTERNET, 2024)).toFixed(0)}% dân số chưa dùng internet tính đến năm 2024</td></tr>
        <tr><td>sức khỏe</td><td>tuổi thọ ${val(M.LIFE, 1900).toFixed(0)} → ${val(M.LIFE, 2023).toFixed(0)} năm; bệnh đậu mùa bị xóa sổ</td><td>sốt rét, lao, tả vẫn giết chết người nghèo; dịch bệnh mới lan theo những tuyến đường mới</td></tr>
        <tr><td>môi trường</td><td>CO₂ trong không khí ${Math.round(val(M.PPM, 1900))} → ${Math.round(val(M.PPM, 2024))} ppm; trái đất nóng lên</td><td>các nền kinh tế vẫn chủ yếu chạy bằng nhiên liệu hóa thạch</td></tr>
        <tr><td>kinh tế</td><td>thương mại ${val(M.TRADE, 1945)}% → ${val(M.TRADE, 2024)}% sản lượng kể từ năm 1945; sản xuất chuyển sang châu Á; các nền kinh tế tri thức</td><td>bất bình đẳng giữa các nước và trong từng nước; bùng nổ rồi sụp đổ</td></tr>
        <tr><td>xã hội</td><td>phổ thông đầu phiếu, quyền công dân, phụ nữ được học hành và đi làm</td><td>phân biệt đối xử theo chủng tộc, giới tính, giai cấp và tôn giáo vẫn tồn tại</td></tr>
        <tr><td>quản trị</td><td>Liên hợp quốc, WTO, EU, các tổ chức phi chính phủ</td><td>các quốc gia có chủ quyền vẫn là bên quyết định; quyền phủ quyết và chủ nghĩa dân tộc hạn chế hợp tác</td></tr>
      </table>
      <p><b>Thay đổi.</b> Chưa có thế kỷ nào trước đây làm đời sống hằng ngày thay đổi nhiều đến thế đối với nhiều người đến thế. Dân số tăng gấp năm lần, phần lớn người dân chuyển đến các thành phố, còn hàng hóa, tiền bạc, con người, hình ảnh và dịch bệnh di chuyển nhanh hơn bao giờ hết. Công nghệ là động cơ: điện, dầu mỏ, kháng sinh, vaccine, cây trồng năng suất cao, container, máy tính.</p>
      <p><b>Liên tục.</b> Thành quả không đồng đều: những người nghèo nhất vẫn thiếu nước sạch và thuốc men cơ bản, còn các cái giá phải trả, ô nhiễm, phá rừng và biến đổi khí hậu, đè nặng nhất lên những người được hưởng lợi ít nhất. Bản thân toàn cầu hóa không phải điều mới (các Con đường Tơ lụa, Ấn Độ Dương, Trao đổi Columbus), và nó từng bị đảo ngược một lần: thương mại tính theo tỉ lệ sản lượng đã giảm trong khoảng 1913–1945. Mỗi mối liên kết mới đều gặp phản kháng, như trước đây.</p>
      <p><b>Nguyên nhân.</b> Vì sao bây giờ lại có nhiều thay đổi đến thế? Năng lượng rẻ, khoa học được tổ chức trong các trường đại học và công ty, các nhà nước đầu tư vào nghiên cứu trong các cuộc chiến tranh thế giới và Chiến tranh Lạnh, và các thị trường thưởng cho đổi mới.</p>
      <p>Hình minh họa là cả giai đoạn trên một dải: mỗi sự kiện xuất hiện khi năm tương ứng đến. Phía trên dải, ${red('red')}, công nghệ và kinh tế, còn màu đen là các phong trào chống lại; phía dưới, ${blue('blue')} thể chế và quyền, còn màu xám là bệnh tật và môi trường. Các thanh là hai cuộc chiến tranh thế giới, cuộc Đại suy thoái, Chiến tranh Lạnh và đỉnh cao của phong trào phi thực dân hóa.</p>`,
    cam: { target: [ST.time - 0.5, 0.6, 0], az: 0, el: 12, dist: 80 }, lit: 'timeline', look: {}, scene: 'time',
    fig: "Cả giai đoạn trên một dải",
  },
];

const linkNow = s => { const y = M.coverYear(s.c); let k = null; for (const l of M.LINKS) if (l.y <= y) k = l; return [y, k]; };
const crossFacts = r => () => [['year', `${r.y}`], ['crossing', `khoảng ${r.h} giờ`], ["chuyến đi trong khi tàu thủy chạy được một chuyến", `${r.n}`]];

export const PLATES = {
  links: { text: "Những mối liên kết đã thu hẹp thế giới, mỗi cái được vẽ từ năm nó ra đời: radio, chuyến bay thẳng đầu tiên không nghỉ, cáp điện thoại, máy bay phản lực, tàu container, tuyến container Á–Âu và World Wide Web.", facts: s => { const [y, k] = linkNow(s); return [['year', `${Math.floor(y)}`], ['latest', k ? `${k.name}, ${k.y}` : '—'], ['route', k ? k.who : '—']]; } },
  people: { text: "Dân số thế giới, mỗi đĩa là một tỉ người (Liên hợp quốc; Our World in Data). Tỉ thứ hai đến vào năm 1927, tỉ thứ tám vào năm 2022.", facts: s => { const y = M.coverYear(s.c); return [['year', `${Math.floor(y)}`], ['people', `${M.at(M.POP, y).toFixed(2)} billion`]]; } },
  shores: { text: "Bắc Đại Tây Dương, tuyến vượt đại dương bận rộn nhất thế kỷ: từ New York đến châu Âu, khoảng 5,600 km.", facts: () => [] },
  ...Object.fromEntries(M.CROSS.map(r => [r.key, { text: `${r.who} (${r.y}), chiếc ${r.name}: cách đi qua đều đặn nhanh nhất thời đó, khoảng ${r.h} giờ.`, facts: crossFacts(r) }])),
  signal: { text: "Một tín hiệu radio: tín hiệu của Marconi, từ Cornwall đến Newfoundland năm 1901. Radio, cáp điện thoại, vệ tinh và internet truyền thông điệp qua đại dương gần như tức thời.", facts: () => [['first', `${ev("Marconi")}`], ["cáp điện thoại", `${M.LINKS.find(l => l.key === 'cable').y}`], ["Web", `${ev("Web")}`]] },
  yield: { text: "Năng suất ngũ cốc thế giới, tấn trên mỗi héc-ta (FAO): hạt giống năng suất cao, phân bón, thuốc trừ sâu và thủy lợi, tức Cách mạng Xanh, đã làm nó tăng hơn gấp ba.", facts: s => { const y = M.yieldYear(s.c); return [['year', `${Math.floor(y)}`], ['yield', `${M.at(M.YIELD, y).toFixed(2)} t/ha`], ['1961', `${M.val(M.YIELD, 1961)} t/ha`]]; } },
  life: { text: "Tuổi thọ trung bình khi sinh của thế giới (Our World in Data: Riley trước năm 1950, Liên hợp quốc sau đó). Chỗ sụt vào năm 1960 là nạn đói của chiến dịch Đại nhảy vọt ở Trung Quốc; năm 2021 là đại dịch COVID-19.", facts: s => { const y = M.healthYear(s.c); return [['year', `${Math.floor(y)}`], ["tuổi thọ", `${M.at(M.LIFE, y).toFixed(1)} years`]]; } },
  child: { text: "Tỉ lệ trẻ em chết trước sinh nhật thứ năm, trên thế giới (Gapminder; UN IGME). Chỗ nhô lên vào năm 1918 là đại dịch cúm.", facts: s => { const y = M.healthYear(s.c); return [['year', `${Math.floor(y)}`], ["chết trước năm tuổi", `${M.at(M.CHILD, y).toFixed(1)}%`]]; } },
  threats: { text: "Các dịch bệnh: cúm năm 1918, HIV/AIDS từ năm 1981, Ebola ở Tây Phi từ năm 2014, COVID-19 từ năm 2020.", facts: () => M.HEALTH.filter(h => h.pal === 'red').map(h => [`${h.name}`, h.what]) },
  cures: { text: "Các phương thuốc: penicillin, vaccine bại liệt và chiến dịch đã xóa sổ bệnh đậu mùa.", facts: () => M.HEALTH.filter(h => h.pal === 'blue').map(h => [`${h.name}, ${h.y}`, h.what]) },
  emissions: { text: "Khí cacbonic từ nhiên liệu hóa thạch và công nghiệp, tỉ tấn mỗi năm (Global Carbon Budget, qua Our World in Data). Chỗ sụt vào năm 2020 là do đại dịch.", facts: s => { const y = M.envYear(s.c); return [['year', `${Math.floor(y)}`], ['emitted', `${M.at(M.CO2, y).toFixed(1)} tỉ tấn`]]; } },
  ppm: { text: `Khí cacbonic trong khí quyển, phần triệu: lõi băng, sau đó là đo trực tiếp. Khoảng ${M.PREIND} trước thời kỳ công nghiệp (đường sẫm màu).`, facts: s => { const y = M.envYear(s.c); return [['year', `${Math.floor(y)}`], ["trong không khí", `${Math.round(M.at(M.PPM, y))} ppm`], ["nóng lên năm 2024", `khoảng ${M.WARM.c} °C`]]; } },
  factory: { text: "Công nghiệp đốt than, dầu và khí: khói dày lên tỉ lệ với lượng khí thải của năm đó.", facts: s => [["tỉ lệ so với mức của năm 2024", `${Math.round(100 * M.at(M.CO2, M.envYear(s.c)) / M.val(M.CO2, 2024))}%`]] },
  trade: { text: "Thương mại thế giới, xuất khẩu cộng nhập khẩu tính theo tỉ lệ sản lượng thế giới (Klasing và Milionis đến năm 1945; Penn World Table; Ngân hàng Thế giới từ năm 1970). Đỉnh đầu tiên vào năm 1913, sụp đổ đến năm 1945, rồi tăng dài đến năm 2008.", facts: s => { const y = M.econYear(s.c); return [['year', `${Math.floor(y)}`], ['trade', `${M.at(M.TRADE, y).toFixed(0)}% sản lượng`], ['1913 · 1945 · 2008', `${M.val(M.TRADE, 1913)} · ${M.val(M.TRADE, 1945)} · ${M.val(M.TRADE, 2008)}%`]]; } },
  liberal: { text: "Các chính phủ quay sang thị trường: cắt giảm thuế, bãi bỏ quy định, tư nhân hóa, mở cửa thương mại và đầu tư.", facts: () => M.LIBERAL.map(r => [`${r.country === 'USA' ? "Hoa Kỳ" : r.country} ${r.y}`, r.who]) },
  makers: { text: "Các nhà máy xuất khẩu của châu Á: Hàn Quốc và Đài Loan từ thập niên 1960, rồi Đông Nam Á, các nhà may mặc của Bangladesh và, sau năm 1978, Trung Quốc (các mốc thời gian là thập niên gần đúng).", facts: () => [['first', "Hàn Quốc, Đài Loan, Hồng Kông, Singapore"], ['then', "Malaysia, Thái Lan, Indonesia, Bangladesh, Việt Nam, Trung Quốc"]] },
  suffrage: { text: "Các quốc gia có phổ thông đầu phiếu cho cả nam và nữ, mỗi nước tính từ năm đầu tiên (Lexical Index of Electoral Democracy, qua Our World in Data). Nước nào sau đó mất quyền này vẫn giữ ngày đầu tiên.", facts: s => { const y = M.sufYear(s.c); return [['year', `${Math.floor(y)}`], ['countries', `${M.sufCount(y)} of ${nUN}`], ['first', `New Zealand ${M.SUFFRAGE['New Zealand']}`]]; } },
  never: { text: "Các quốc gia không có quyền bầu cử phổ thông, tính đến năm 2024: Ả Rập Xê Út, Qatar và Các Tiểu vương quốc Ả Rập Thống nhất (một số có bầu cử địa phương hoặc tư vấn hạn chế).", facts: () => M.NEVER.map(c => [c, "không có bầu cử phổ thông"]) },
  udhr: { text: "Tuyên ngôn Quốc tế Nhân quyền, được Đại hội đồng Liên hợp quốc thông qua tại Cung Chaillot, Paris, ngày 10 tháng 12 năm 1948.", facts: () => [['adopted', "10 tháng 12 năm 1948"], ['votes', "48 thuận, không phiếu chống, 8 phiếu trắng"]] },
  cups: { text: "Các nước chủ nhà World Cup của FIFA, 1930–2022: nước mới nhất được nâng cao. Châu Âu và châu Mỹ đăng cai mọi kỳ cho đến khi châu Á đăng cai năm 2002.", facts: s => { const k = M.cupNow(M.cupYear(s.c)); return [['latest', k ? `${k[0]}: ${M.CUP_HOST[k[0]] || cupList(k[1])}` : '—'], ['first', "Uruguay 1930"]]; } },
  sources: { text: "Nơi văn hóa đại chúng lan ra: Hollywood, Bollywood của Mumbai, reggae của Kingston, anime của Nhật Bản, telenovela của Brazil, K-pop của Seoul. Mỗi vòng tròn là tầm ảnh hưởng của nó đang lan rộng.", facts: () => M.SOURCES.map(p => [`${p.name}, ${p.y}`, p.what]) },
  protests: { text: "Các phong trào chống lại cái giá của hội nhập toàn cầu, về môi trường và kinh tế, mỗi ghim mọc lên vào năm của nó.", facts: s => { const y = M.resYear(s.c); return M.PROTESTS.filter(p => p.y <= y).map(p => [`${p.name} ${p.y}`, p.what]); } },
  nafta: { text: "Điều bị phản đối: Hiệp định Thương mại Tự do Bắc Mỹ (1994) và Tổ chức Thương mại Thế giới (1995), đặt tại Geneva.", facts: () => [['NAFTA', `${ev("NAFTA, Zapatista")}–2020`], ['WTO', `${ev('WTO')}`]] },
  seattle: { text: `Seattle, ngày 30 tháng 11 năm ${M.SEATTLE.y}: người biểu tình (ước tính khoảng ${n(M.SEATTLE.crowd)}) chặn các đại biểu đến cuộc họp của WTO; cảnh sát dùng hơi cay.`, facts: () => [['crowd', `about ${n(M.SEATTLE.crowd)}`], ['against', "WTO"]] },
  unmap: { text: "Các quốc gia hiện nay, mỗi nước tính từ năm Liên hợp quốc ghi nhận tư cách thành viên. Phần lớn châu Phi gia nhập vào khoảng năm 1960, các nước cộng hòa thuộc Liên Xô cũ vào năm 1991–1992.", facts: s => { const y = M.unYear(s.c); return [['year', `${Math.floor(y)}`], ['members', `${M.unAt(y) || '—'}`]]; } },
  members: { text: "Số thành viên Liên hợp quốc theo năm (số liệu của chính Liên hợp quốc): 51 nước sáng lập năm 1945, 99 năm 1960, 193 kể từ khi Nam Sudan gia nhập năm 2011.", facts: s => { const y = M.unYear(s.c); return [['year', `${Math.floor(y)}`], ['members', `${M.unAt(y) || '—'}`]]; } },
  timeline: { text: "Cả giai đoạn trên một dải, 1895–2030. Phía trên: màu đỏ là công nghệ và kinh tế, màu đen là phản kháng. Phía dưới: màu xanh là thể chế và quyền, màu xám là bệnh tật và môi trường.", facts: s => { const y = M.timeYear(s.c), e = M.eventAt(y); return [['year', `${Math.floor(y)}`], ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
};
