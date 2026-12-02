// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US');
const share = y => M.LANDSHARE.find(r => r[0] === y)[1];
const ev = (list, y) => list.find(e => e.y === y).text;
const R = k => M.RESIST.find(r => r.key === k);
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;

export const PAGES = [
  {
    kicker: "Chương 6", title: "Hệ quả của công nghiệp hóa", sub: `khoảng ${M.UNIT.from}–${M.UNIT.to}`,
    body: `
      <p class="lede">Giữa năm ${M.UNIT.from} và năm ${M.UNIT.to}, các cường quốc công nghiệp hướng máy móc, tiền bạc và sự tự tin mới của mình ra bên ngoài. Đến năm 1914, người châu Âu và con cháu của họ nắm giữ khoảng ${share(1914)}% diện tích đất đai thế giới, và mọi vùng của châu Phi, trừ Ethiopia và Liberia, đều bị cai trị từ châu Âu.</p>
      <p>Chương này có ba ý lớn. Thứ nhất, <b>các quốc gia công nghiệp hóa mở rộng</b> những đế quốc đã có và dựng nên những đế quốc mới ở châu Phi, châu Á và Thái Bình Dương, bằng chiến tranh, ngoại giao và sức ép kinh tế, rồi biện minh cho điều đó bằng những hệ tư tưởng như <b>thuyết Darwin xã hội</b> và <b>“sứ mệnh khai hóa.”</b> Thứ hai, các dân tộc bị chinh phục đã <b>kháng cự</b>: bằng chiến tranh công khai, bằng việc xây dựng các nhà nước riêng, bằng các phong trào tôn giáo, và bằng chủ nghĩa dân tộc chống thực dân đầu tiên. Thứ ba, công nghiệp <b>làm lại nền kinh tế thế giới</b>: những vùng xa nhà máy trở thành <b>các nền kinh tế xuất khẩu</b> bán một hai loại nguyên liệu thô, các cường quốc thực hành <b>chủ nghĩa đế quốc kinh tế</b> ở Trung Quốc và châu Mỹ Latinh, và hàng chục triệu người <b>di cư</b>, một số tự nguyện, nhiều người theo hợp đồng hoặc trong xiềng xích.</p>
      <p>Các đế quốc không phải là điều mới. Tây Ban Nha và Bồ Đào Nha đã nắm các thuộc địa ở châu Mỹ từ những năm 1500, còn các Công ty Đông Ấn của Hà Lan và Anh đã buôn bán và giao chiến ở châu Á từ những năm 1600. Điều thay đổi sau năm 1750 là lý do (nhà máy cần nguyên liệu thô và thị trường), phương tiện (tàu hơi nước, quinine, súng bắn nhanh) và nhịp độ. Năm 1870, người châu Âu cai trị khoảng ${M.AFR.share1870}% châu Phi, chủ yếu dọc bờ biển; đến năm 1914 họ cai trị khoảng ${M.AFR.share1914}%.</p>
      <p>Hình minh họa là cuộc tranh giành đó, từng mảng một, ${M.AFR.from}–${M.AFR.to}: ${red('red')} là nơi Anh cai trị, ${blue('blue')} là Pháp, màu xám là các cường quốc khác (vua Leopold II của Bỉ, Đức, Bồ Đào Nha, Ý và Tây Ban Nha). Hai quốc gia còn độc lập năm 1914 được nâng cao bằng giấy. Niên đại là gần đúng, theo các quốc gia hiện nay: đây là sơ đồ về quyền kiểm soát, không phải bản đo đạc.</p>
      <table class="data">
        <tr><th>chủ đề</th><th></th></tr>
        <tr><td>6.1</td><td>Những lý lẽ biện minh cho chủ nghĩa đế quốc</td></tr>
        <tr><td>6.2</td><td>Sự mở rộng của các quốc gia</td></tr>
        <tr><td>6.3</td><td>Phản ứng của dân bản địa trước sự mở rộng của các quốc gia</td></tr>
        <tr><td>6.4</td><td>Phát triển kinh tế toàn cầu</td></tr>
        <tr><td>6.5</td><td>Chủ nghĩa đế quốc kinh tế</td></tr>
        <tr><td>6.6</td><td>Nguyên nhân di cư trong một thế giới liên kết</td></tr>
        <tr><td>6.7</td><td>Tác động của di cư</td></tr>
        <tr><td>6.8</td><td>Quan hệ nhân quả trong thời đại đế quốc</td></tr>
      </table>
      <p>Chương 6 chiếm khoảng ${M.UNIT.share} bài thi AP.</p>`,
    cam: { target: [ST.afr, 0, 0.6], az: 0, el: 64, dist: 72 }, lit: 'britain', look: { res: 0, eff: 0 }, scene: 'afr',
    fig: "Cuộc tranh giành châu Phi, 1870–1914",
  },
  {
    kicker: '6.1', title: "Những lý lẽ biện minh cho chủ nghĩa đế quốc từ năm 1750 đến năm 1900", sub: "lợi nhuận, uy tín và ý thức về sứ mệnh",
    body: `
      <p class="lede">Các quốc gia công nghiệp dựng nên đế quốc vì những lý do vật chất, như nguyên liệu thô, thị trường và cạnh tranh, rồi giải thích bằng các ý tưởng: rằng một số dân tộc “xứng đáng” cai trị các dân tộc khác, và cai trị họ là một bổn phận.</p>
      <table class="data">
        <tr><th>động cơ</th><th>ý nghĩa</th><th>ví dụ</th></tr>
        <tr><td>kinh tế</td><td>nguyên liệu thô cho nhà máy; thị trường cho hàng chế tạo; nơi để đầu tư</td><td>bông cho các nhà máy dệt ở Lancashire; dầu cọ làm xà phòng và mỡ máy; cao su làm lốp xe</td></tr>
        <tr><td>chủ nghĩa dân tộc</td><td>thuộc địa như bằng chứng về sự vĩ đại của một dân tộc; cạnh tranh; hải cảng và trạm tiếp than cho các hạm đội chạy hơi nước</td><td>nước Pháp sau thất bại trước Phổ (1871); Đức và Ý, vừa thống nhất, muốn có “một chỗ dưới ánh mặt trời”</td></tr>
        <tr><td>tôn giáo và “văn minh”</td><td>bổn phận truyền bá Cơ Đốc giáo, nền giáo dục và luật pháp phương Tây</td><td>các nhà truyền giáo như David Livingstone; <i>mission civilisatrice</i> của Pháp</td></tr>
        <tr><td>các ý tưởng về chủng tộc</td><td>thuyết Darwin xã hội: các dân tộc và chủng tộc cạnh tranh, và kẻ “thích nghi nhất” nên cai trị</td><td>“Gánh nặng của người da trắng” của Kipling (${M.IDEAS.kipling.y})</td></tr>
      </table>
      <p><b>Thuyết Darwin xã hội.</b> Charles Darwin mô tả chọn lọc tự nhiên giữa các sinh vật (1859). <b>Herbert Spencer</b> và những người khác áp dụng ý tưởng đó vào các xã hội loài người; Spencer đặt ra cụm từ “kẻ thích nghi nhất sẽ sống sót” (${M.IDEAS.spencer.y}). Những người theo thuyết Darwin xã hội xếp hạng các dân tộc và chủng tộc, và lập luận rằng việc kẻ “mạnh hơn” thống trị kẻ “yếu hơn” là điều tự nhiên, thậm chí là tiến bộ. Khoa học chủng tộc tự nhận là có thể đo được thứ bậc ấy. Những ý tưởng này được dùng để biện minh cho chinh phục, và để gạt bỏ những cái chết do chinh phục gây ra.</p>
      <p><b>Sứ mệnh khai hóa.</b> Nhiều người châu Âu và người Mỹ tin rằng họ có bổn phận “khai hóa” người khác: chấm dứt nạn buôn bán nô lệ ở châu Phi, cải đạo, mang đến trường học, bệnh viện, đường sắt và luật pháp. Các hội truyền giáo là một trong những nhóm người châu Âu đầu tiên có mặt ở phần lớn châu Phi và Thái Bình Dương. Bài thơ của Rudyard Kipling, gửi đến nước Mỹ khi nước này chiếm Philippines, mở đầu:</p>
      <blockquote>“Hãy gánh lấy gánh nặng của người da trắng— / Hãy gửi đi những người giỏi nhất mà các người nuôi dưỡng—”<br>— Rudyard Kipling, “Gánh nặng của người da trắng,” ${M.IDEAS.kipling.y}</blockquote>
      <p>Chính trị gia người Pháp <b>${M.IDEAS.ferry.who}</b>, khi bảo vệ chính sách thuộc địa năm ${M.IDEAS.ferry.y}, đã kết hợp hai động cơ: thuộc địa sẽ cho công nghiệp Pháp thị trường, và các “chủng tộc ưu việt”, theo ông, có bổn phận khai hóa các “chủng tộc thấp kém.” Những người chỉ trích thời đó, ở châu Âu và ở các thuộc địa, đáp lại rằng sứ mệnh này chỉ là cái cớ che đậy cho chinh phục và lợi nhuận.</p>
      <p><b>Phương tiện.</b> Động cơ cần có phương tiện. Pháo thuyền chạy bằng hơi nước đưa sức mạnh ngược các dòng sông; <b>quinine</b> (được tách ra năm ${M.IDEAS.quinine}) bảo vệ người châu Âu khỏi bệnh sốt rét, nhờ đó họ có thể sống ở vùng nhiệt đới châu Phi; súng trường nạp đạn từ khóa nòng và <b>súng máy Maxim</b> (${M.IDEAS.maxim}), khẩu súng máy tự động hoàn toàn đầu tiên, cho những lực lượng nhỏ hỏa lực áp đảo. Điện báo và cáp ngầm nối các thuộc địa với thủ đô. Câu thơ của Hilaire Belloc nói thẳng: “Dù chuyện gì xảy ra, chúng ta đã có / Súng máy Maxim, còn họ thì không.”</p>
      <p>Hình minh họa cho thấy các động cơ trên bốn bệ đỡ, ${red('red')} là kinh tế, ${blue('blue')} là tư tưởng, màu xám là chủ nghĩa dân tộc, và các phương tiện bằng giấy; phía sau là tỉ lệ đất đai thế giới của châu Âu: khoảng ${share(1800)}% năm 1800, ${share(1878)}% năm 1878 và ${share(1914)}% năm 1914 (số liệu của D. K. Fieldhouse, được Daniel Headrick trích dẫn; chúng tính cả châu Mỹ, nơi con cháu người châu Âu định cư).</p>`,
    cam: { target: [ST.why, 1.4, 0], az: 0, el: 20, dist: 35 }, lit: 'econ', look: {}, scene: 'why',
    fig: "Vì sao lập đế quốc?",
  },
  {
    kicker: '6.2', title: "Sự mở rộng của các quốc gia từ năm 1750 đến năm 1900", sub: "thuộc địa cũ được siết chặt, đế quốc mới được dựng nên",
    body: `
      <p class="lede">Các quốc gia có thuộc địa siết chặt quyền kiểm soát; những cường quốc đế quốc mới, Đức, Ý, vua của Bỉ, Hoa Kỳ và Nhật Bản, gia nhập hàng ngũ các cường quốc cũ; và châu Phi bị chia cắt chỉ trong một thế hệ.</p>
      <p><b>Siết chặt kiểm soát: người Anh ở Ấn Độ.</b> Công ty Đông Ấn Anh, một công ty thương mại có quân đội riêng, thắng ở <b>Plassey</b> năm ${M.INDIA.plassey} và năm 1765 giành quyền thu thuế ở Bengal. Trong chín mươi năm sau đó, công ty chinh phục hoặc sáp nhập phần lớn tiểu lục địa và cai trị phần còn lại thông qua các thân vương đồng minh. Sau cuộc nổi dậy lớn năm ${M.INDIA.revolt[0]}–${M.INDIA.revolt[1]}, Nghị viện giải tán chế độ cai trị của Công ty và Hoàng gia trực tiếp cai trị Ấn Độ từ năm ${M.INDIA.raj} (<b>Raj thuộc Anh</b>); Nữ hoàng Victoria trở thành Nữ hoàng Ấn Độ năm ${M.INDIA.empress}.</p>
      <p><b>Người Hà Lan ở Indonesia.</b> Sau khi Công ty Đông Ấn Hà Lan sụp đổ (1799), Hà Lan tự cai trị các lãnh địa của mình. Họ dẹp cuộc nổi dậy của Hoàng tử Diponegoro trong <b>Chiến tranh Java</b> (1825–1830) và áp đặt <b>Chế độ Trồng trọt</b> (1830), buộc các làng Java trồng cây xuất khẩu như cà phê, đường và chàm cho chính quyền; họ mở rộng quyền cai trị sang các đảo bên ngoài cho đến khi chinh phục Aceh (1904) và Bali (1908).</p>
      <p><b>Các đế quốc mới ở châu Á và Thái Bình Dương.</b> Pháp chiếm Nam Kỳ (1862) và dựng nên <b>Đông Dương thuộc Pháp</b> (1887, thêm Lào năm 1893). Anh thêm Miến Điện và Malaya. <b>Nhật Bản</b>, công nghiệp hóa sau Duy Tân Minh Trị, chiếm Đài Loan sau khi đánh bại Trung Quốc (1895) và sáp nhập Triều Tiên (1910). <b>Hoa Kỳ</b> sáp nhập Hawaii và lấy Philippines, Guam và Puerto Rico từ Tây Ban Nha năm 1898. Trong khi đó, ảnh hưởng của Tây Ban Nha và Bồ Đào Nha suy giảm: phần lớn châu Mỹ thuộc Tây Ban Nha đã độc lập vào năm 1826, và Tây Ban Nha mất gần hết các thuộc địa còn lại vào năm 1898.</p>
      <p><b>Châu Phi: chiến tranh và ngoại giao.</b> Tại <b>Hội nghị Berlin</b> (${M.BERLIN.from}–${M.BERLIN.to}), ${M.BERLIN.powers} quốc gia, không có người châu Phi nào tham dự, đặt ra quy tắc tuyên bố chủ quyền đất đai châu Phi: một yêu sách phải dựa trên “sự chiếm đóng hữu hiệu.” Tiếp theo là các hiệp ước, thường do các nhà cai trị châu Phi ký mà không hiểu như người châu Âu về điều mình đang nhượng ra, và các cuộc chiến chinh phục. Anh tiến vào Tây Phi (Asante, Nigeria) và từ Ai Cập xuống phía nam; <b>vua Leopold II của Bỉ</b> cai trị Nhà nước Tự do Congo như tài sản riêng, cho đến khi nước Bỉ tiếp quản năm 1908 sau làn sóng phản đối quốc tế về lao động cưỡng bức trong ngành cao su.</p>
      <p><b>Các thuộc địa định cư.</b> Ở một số nơi, người châu Âu đến để ở lại và chiếm đất: người Anh ở miền nam châu Phi, Úc (từ năm 1788) và New Zealand (1840), người Pháp ở Algeria (từ năm 1830). <b>Các đế quốc trên đất liền</b> cũng lớn lên: Nga chinh phục Trung Á (Tashkent 1865, Samarkand 1868), và Hoa Kỳ tiến về phía tây băng qua Bắc Mỹ.</p>
      <p>Hình minh họa là châu Á, ${M.ASIA.from}–${M.ASIA.to}: ${red('red')} là sự cai trị của Anh, ${blue('blue')} là Pháp, màu xám là Hà Lan, Nga, Nhật Bản và Mỹ; những mảng nhạt là các thuộc địa cũ của Tây Ban Nha và Bồ Đào Nha. Trung Quốc, Nhật Bản và Xiêm (Thái Lan) vẫn độc lập, dù không phải không bị đụng chạm (6.5).</p>`,
    cam: { target: [ST.asia, 0, 0.6], az: 0, el: 64, dist: 78 }, lit: 'britishasia', look: {}, scene: 'asia',
    fig: "Các đế quốc ở châu Á, 1750–1914",
  },
  {
    kicker: '6.3', title: "Phản ứng của dân bản địa trước sự mở rộng của các quốc gia từ năm 1750 đến năm 1900", sub: "chiến tranh, nhà nước mới, lời tiên tri và chủ nghĩa dân tộc",
    body: `
      <p class="lede">Những dân tộc bị chinh phục và bị đe dọa không đơn giản chịu khuất phục. Họ chiến đấu, xây dựng những nhà nước đủ mạnh để mặc cả hoặc giành thắng lợi, hướng về lời tiên tri tôn giáo, và, đến cuối thế kỷ, tổ chức lại thành các dân tộc.</p>
      <p><b>Kháng cự trực tiếp trong lòng các đế quốc.</b> Ở Peru, <b>Túpac Amaru II</b> lãnh đạo một cuộc nổi dậy lớn của người bản địa chống lại ách cai trị của Tây Ban Nha (1780–1781). Ở Ấn Độ năm ${M.INDIA.revolt[0]}, lính Ấn Độ của Công ty, tức <b>sepoy</b>, nổi loạn vì những viên đạn súng trường được cho là bôi mỡ bò và mỡ lợn, một sự xúc phạm đối với cả người Hindu lẫn người Hồi giáo, và vì các vụ sáp nhập và cải cách; cuộc nổi dậy lan khắp miền bắc Ấn Độ trước khi bị dập tắt. Ở Tây Phi, <b>Samori Touré</b> chiến đấu chống người Pháp mười sáu năm cho đến khi bị bắt năm 1898; năm 1900, thái hậu Asante <b>Yaa Asantewaa</b> lãnh đạo Chiến tranh Ghế Vàng chống lại người Anh.</p>
      <p><b>Các nhà nước mới ở rìa các đế quốc.</b> Một số dân tộc xây dựng nhà nước có thể đối đáp với những kẻ mới đến theo điều kiện của riêng mình. <b>Quốc gia Cherokee</b> thông qua một hiến pháp thành văn (1827), một bộ chữ âm tiết và một tờ báo; Hoa Kỳ vẫn cưỡng bức họ di dời trên Con đường Nước mắt (1838–1839). <b>Vương quốc Zulu</b>, do Shaka dựng nên vào những năm 1810 và 1820, đã tiêu diệt một đội quân Anh ở Isandlwana (1879) trước khi bị đánh bại. <b>Ethiopia</b>, dưới thời Menelik II, mua súng trường và pháo hiện đại rồi đánh bại Ý ở <b>Adwa</b> năm 1896: nước này giữ được độc lập.</p>
      <p><b>Các phong trào tôn giáo và thiên niên kỷ</b> hứa hẹn rằng đức tin sẽ khôi phục thế giới như trước đây. Năm 1856–1857, nhà tiên tri trẻ người Xhosa Nongqawuse nói rằng nếu dân chúng giết gia súc của mình thì người chết sẽ sống lại và người Anh sẽ bị quét sạch; hàng chục nghìn người chết đói. Ở Sudan, <b>Muhammad Ahmad, tức Mahdi</b>, dựng nên một nhà nước Hồi giáo đã đánh đuổi người Ai Cập và người Anh (Khartoum, 1885), cho đến khi nó sụp đổ ở Omdurman (1898). Trên Đồng bằng lớn của Mỹ, <b>Điệu múa Hồn ma</b> (Ghost Dance, 1889–1890), do nhà tiên tri Paiute Wovoka truyền bá, hứa hẹn người chết và bò rừng bison sẽ trở lại; nỗi sợ của quân đội trước phong trào này dẫn đến vụ thảm sát Wounded Knee (tháng 12 năm 1890).</p>
      <p><b>Chủ nghĩa dân tộc chống thực dân.</b> Giới tinh hoa được giáo dục theo phương Tây bắt đầu lập luận bằng chính ngôn ngữ về tự do và dân tộc của kẻ đi chiếm thuộc địa: <b>Đảng Quốc đại Ấn Độ</b> (thành lập năm ${M.INDIA.congress}) đòi người Ấn Độ có tiếng nói lớn hơn trong chính quyền; ở Philippines, các tác phẩm của José Rizal đã truyền cảm hứng cho một cuộc cách mạng chống Tây Ban Nha (1896) rồi sau đó là cuộc kháng cự chống Hoa Kỳ.</p>
      <table class="data">
        <tr><th>trong hình</th><th>năm</th><th>hình thức</th></tr>
        ${M.RESIST.map(r => `<tr><td>${r.name}</td><td>${r.y}${r.end ? `–${r.end}` : ''}</td><td>${r.kind}</td></tr>`).join('')}
      </table>
      <p>Hình minh họa lại là châu Phi, ${M.AFR.resFrom}–${M.AFR.to}: ${blue('blue')} mọi mảng đã bị thuộc địa hóa, bất kể ai cai trị; ${red('red')} sự kháng cự, và hai quốc gia giữ được độc lập.</p>`,
    cam: { target: [ST.afr + 0.6, 0, 0.6], az: 0, el: 62, dist: 70 }, lit: 'resistance', look: { res: 1, eff: 0 }, scene: 'res',
    fig: "Kháng cự ở châu Phi",
  },
  {
    kicker: '6.4', title: "Phát triển kinh tế toàn cầu từ năm 1750 đến năm 1900", sub: "các nền kinh tế xuất khẩu và vùng lõi công nghiệp",
    body: `
      <p class="lede">Nhà máy cần nguyên liệu thô và các thành phố đang lớn cần lương thực. Trên khắp thế giới, nhiều vùng trở thành <b>các nền kinh tế xuất khẩu</b>, chuyên sản xuất hàng loạt một hai loại tài nguyên thiên nhiên, rồi dùng lợi nhuận để mua hàng thành phẩm từ các nước công nghiệp.</p>
      <table class="data">
        <tr><th>nguyên liệu thô</th><th>ở đâu</th><th>dùng để làm gì</th></tr>
        <tr><td>bông</td><td>miền Nam nước Mỹ, Ai Cập, Ấn Độ</td><td>các nhà máy dệt ở Anh và New England</td></tr>
        <tr><td>cao su</td><td>Congo, Amazon (sau này là Malaya)</td><td>lốp xe đạp và ô tô, ống dẫn, vật liệu cách điện</td></tr>
        <tr><td>dầu cọ</td><td>Tây Phi</td><td>xà phòng, nến, dầu bôi trơn máy</td></tr>
        <tr><td>đường</td><td>Cuba, Hawaii, Java</td><td>nguồn calo rẻ cho công nhân công nghiệp</td></tr>
        <tr><td>lúa mì và thịt bò</td><td>Argentina, Úc (cũng như Canada, Hoa Kỳ)</td><td>bánh mì và thịt cho các thành phố châu Âu (tàu đông lạnh từ cuối thập niên 1870)</td></tr>
        <tr><td>phân chim và nitrat</td><td>Peru, Chile</td><td>phân bón; nitrat cũng dùng làm chất nổ</td></tr>
        <tr><td>vàng, kim cương, đồng</td><td>Nam Phi, Chile</td><td>tiền, đồ trang sức, dây điện</td></tr>
      </table>
      <p><b>Mỏ và đồn điền.</b> Kim cương được tìm thấy ở Kimberley, Nam Phi (${M.KIMBERLEY}) và vàng ở Witwatersrand (${M.RAND}); công ty De Beers của Cecil Rhodes (${M.DEBEERS}) tiến tới kiểm soát phần lớn kim cương thế giới, còn các thợ mỏ châu Phi làm việc theo hợp đồng, giấy thông hành và các khu trại tập trung. Nhà nước Peru sống trong một thế hệ nhờ <b>phân chim</b>, tức phân của chim biển được đào trên các đảo ngoài khơi bờ biển nước này. Ở Nhà nước Tự do Congo, người ta bị ép cạo mủ cao su dại dưới sự đe dọa cắt xẻo thân thể và giết chết.</p>
      <p><b>Công cụ của một thị trường thế giới.</b> Đường sắt vươn vào nội địa, tàu hơi nước và <b>kênh đào Suez</b> (${M.SUEZ.opened}) rút ngắn các chuyến đi, và cáp điện báo chuyển giá cả qua các đại dương trong vài phút. Các ngân hàng như Ngân hàng Hongkong và Shanghai (1865) tài trợ cho thương mại, còn các nhà đầu tư ở London, Paris và New York bỏ tiền vào đường sắt, mỏ và trái phiếu chính phủ ở nước ngoài. <b>Các doanh nghiệp xuyên quốc gia</b> lớn lên, chẳng hạn Công ty United Fruit (${M.LATAM.bananas}) ở Trung Mỹ.</p>
      <p><b>Một sự phân hóa lớn.</b> Vải làm bằng máy giá rẻ bán rẻ hơn thợ kéo sợi và thợ dệt thủ công, và tỉ trọng sản xuất chế tạo thế giới thay đổi:</p>
      <table class="data">
        <tr><th>% sản xuất chế tạo thế giới</th>${M.MFG_YEARS.map(y => `<th>${y}</th>`).join('')}</tr>
        <tr><td>Trung Quốc</td>${M.MFG.china.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><td>Ấn Độ</td>${M.MFG.india.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><td>Vương quốc Anh</td>${M.MFG.uk.map(v => `<td>${v}</td>`).join('')}</tr>
        <tr><td>Hoa Kỳ</td>${M.MFG.us.map(v => `<td>${v}</td>`).join('')}</tr>
      </table>
      <p>(Ước tính của Paul Bairoch, 1982. Một số nhà sử học cho rằng tỉ trọng của châu Á thời kỳ đầu bị đẩy lên quá cao, nhưng không phản đối chiều hướng thay đổi.)</p>
      <p>Hình minh họa: các nền kinh tế xuất khẩu bằng ${red('red')}, mỗi nền sáng lên cùng nguyên liệu thô của nó khi được chở đến London; vùng lõi công nghiệp bằng ${blue('blue')}; rồi hàng thành phẩm quay ngược lại.</p>`,
    cam: { target: [ST.econ, 0, 0.4], az: 0, el: 76, dist: 72 }, lit: 'exports', look: {}, scene: 'econ',
    fig: "Các nền kinh tế xuất khẩu",
  },
  {
    kicker: '6.5', title: "Chủ nghĩa đế quốc kinh tế từ năm 1750 đến năm 1900", sub: "thuốc phiện, thương cảng theo hiệp ước và tư bản nước ngoài",
    body: `
      <p class="lede">Các quốc gia công nghiệp và doanh nghiệp của họ không cần chinh phục một nước để hưởng lợi từ nó. Ở Trung Quốc và châu Mỹ Latinh, họ dùng thương mại, các khoản vay, đầu tư và, khi có lợi, cả pháo thuyền: đó là <b>chủ nghĩa đế quốc kinh tế</b>.</p>
      <p><b>Thuốc phiện.</b> Anh mua trà, lụa và đồ sứ của Trung Quốc, nhưng Trung Quốc ít cần thứ gì do Anh làm ra, nên bạc chảy vào Trung Quốc. Lời giải của Công ty Đông Ấn là thuốc phiện, được trồng độc quyền ở Bengal và bán cho các thương nhân tư nhân buôn lậu vào Trung Quốc, dù nhà Thanh đã cấm. Lượng nhập tăng từ khoảng ${n(M.OPIUM[0][1])} thùng mỗi năm vào năm ${M.OPIUM[0][0]} lên khoảng ${n(M.OPIUM[2][1])} vào năm ${M.OPIUM[2][0]} (các ước tính khác nhau), nạn nghiện lan rộng, và bạc bắt đầu chảy ngược ra khỏi Trung Quốc.</p>
      <p><b>Các cuộc Chiến tranh Nha phiến.</b> Năm ${M.LIN.y}, khâm sai của hoàng đế là <b>Lâm Tắc Từ</b> thu giữ và tiêu hủy ${n(M.LIN.chests)} thùng tại ${M.LIN.place}, rồi viết thư cho Nữ hoàng Victoria hỏi vì sao nước Anh lại bán ra nước ngoài một thứ thuốc mà ở trong nước thì cấm. Anh phát động chiến tranh (${M.OPIUM_WARS[0].from}–${M.OPIUM_WARS[0].to}); pháo thuyền hơi nước của họ không thể chống đỡ. <b>Hiệp ước Nam Kinh</b> (${M.NANJING.y}) nhượng ${M.NANJING.cede}, mở ${M.NANJING.ports} <b>thương cảng theo hiệp ước</b> cho thương mại Anh, ấn định thuế quan thấp và bắt Trung Quốc bồi thường ${M.NANJING.indemnity} triệu đồng đô la bạc; một hiệp ước bổ sung trao cho thần dân Anh <b>quyền ngoại trị pháp quyền</b>, tức được lãnh sự nước mình xét xử. Trong <b>Chiến tranh Nha phiến lần thứ hai</b> (${M.OPIUM_WARS[1].from}–${M.OPIUM_WARS[1].to}), Anh và Pháp buộc Trung Quốc mở thêm cảng và nội địa, hợp pháp hóa việc buôn thuốc phiện và đốt Di Hòa Viên của hoàng đế. Người Trung Quốc gọi đó là <b>các hiệp ước bất bình đẳng</b>.</p>
      <p>Bị suy yếu bởi các cuộc chiến này và bởi Khởi nghĩa Thái Bình Thiên Quốc (1850–1864), Trung Quốc mất Đài Loan vào tay Nhật Bản (1895); năm 1898, các cường quốc chia nhau <b>các phạm vi ảnh hưởng</b>, những vùng mà mỗi nước đòi quyền đặc biệt về đường sắt, mỏ và thương mại. Hoa Kỳ, vốn không có phạm vi ảnh hưởng nào, yêu cầu “Mở cửa” cho tất cả (1899).</p>
      <p><b>Châu Mỹ Latinh.</b> Các quốc gia độc lập ở châu Mỹ Latinh chào đón tư bản nước ngoài. Các nhà đầu tư Anh xây dựng và sở hữu phần lớn đường sắt, cảng và các dịch vụ công ích của Argentina, đồng thời cho chính phủ nước này vay; thịt bò, lúa mì và nitrat đi ra, hàng chế tạo và than đi vào. Anh không có thuộc địa ở đó, nhưng các ngân hàng và thương nhân của họ có ảnh hưởng lớn, một “đế quốc phi chính thức.” Đến năm 1900, các công ty Mỹ như United Fruit đang vươn lên dẫn đầu ở Trung Mỹ và vùng Caribbean.</p>
      <p><b>Nợ như một đòn bẩy.</b> Ai Cập vay nợ nặng để hiện đại hóa và xây kênh đào Suez; năm ${M.SUEZ.shares}, nhà cai trị nước này bán cổ phần kênh đào cho Anh, và từ năm ${M.SUEZ.egyptDebt}, các quan chức Anh và Pháp quản lý tài chính của Ai Cập. Một cuộc nổi dậy dân tộc chủ nghĩa dẫn đến việc Anh chiếm đóng năm 1882.</p>
      <p>Hình minh họa là Trung Quốc, ${M.CHINA.from}–${M.CHINA.to}: tuyến thuốc phiện từ Calcutta và các thùng của nó (${red('red')}, mỗi chấm là một phần nghìn) chất đống ở Quảng Châu cho đến ${M.LIN.y}, bạc chảy ngược trở lại, các thương cảng theo hiệp ước mọc lên, và các phạm vi ảnh hưởng khoảng năm 1898 (${red('red')} là Anh, ${blue('blue')} là Pháp, màu xám là Đức, Nga và Nhật Bản).</p>`,
    cam: { target: [ST.china - 0.6, 0, -0.6], az: 0, el: 64, dist: 68 }, lit: 'opium', look: {}, scene: 'china',
    fig: "Trung Quốc và các cường quốc, 1800–1900",
  },
  {
    kicker: '6.6', title: "Nguyên nhân di cư trong một thế giới liên kết", sub: "việc làm, đất đai, nạn đói và hợp đồng",
    body: `
      <p class="lede">Giữa năm 1846 và 1940, nhiều người di chuyển xa hơn bao giờ hết. Phần lớn đi tìm việc làm hoặc đất đai; nhiều người bị đẩy đi bởi nạn đói, nghèo khổ hoặc đàn áp; và nhiều người đi theo những hợp đồng trói buộc họ trong nhiều năm.</p>
      <p><b>Nhiều người hơn.</b> Dân số thế giới tăng từ khoảng ${M.WORLDPOP[0][1]} tỉ người năm ${M.WORLDPOP[0][0]} lên khoảng ${M.WORLDPOP[1][1]} tỉ người năm ${M.WORLDPOP[1][0]}, khi nông nghiệp được cải thiện, các cây trồng mới lan rộng và, về sau, y học và vệ sinh làm giảm tỉ lệ tử vong. Các thành phố công nghiệp hóa hút người từ nông thôn, còn những nước đông người hơn đất thì đưa người ra nước ngoài.</p>
      <p><b>Di cư tự do.</b> Tàu hơi nước và đường sắt làm cho hành trình rẻ hơn, nhanh hơn và an toàn hơn. Người châu Âu, từ Ireland, Đức, Ý, Scandinavia, Ba Lan và Đế quốc Nga, vượt biển đến Hoa Kỳ, Canada, Argentina và Brazil; người Hoa đến Đông Nam Á, và đến California sau cơn sốt vàng năm 1849; người Nhật đến Hawaii và châu Mỹ. Nạn đói khoai tây ở Ireland (1845–1852) giết chết khoảng ${M.IRELAND.died} triệu người và đẩy khoảng ${M.IRELAND.left} triệu người hoặc hơn ra nước ngoài: cuộc điều tra dân số ghi nhận ${n(M.IRELAND.c1841)} người năm 1841 và ${n(M.IRELAND.c1851)} người năm 1851.</p>
      <p><b>Lao động cưỡng bức và bán cưỡng bức.</b> Nền kinh tế toàn cầu mới vẫn dựa vào lao động không tự do. Anh bãi bỏ chế độ nô lệ trong đế quốc của mình vào năm 1833, nhưng chế độ nô lệ còn kéo dài ở Cuba đến năm 1886 và ở Brazil đến năm 1888. Các đồn điền thay người nô lệ bằng <b>lao động theo hợp đồng</b>, bị ràng buộc bằng hợp đồng làm việc nhiều năm, thường là năm năm, đổi lấy chi phí đi đường và một khoản lương: khoảng ${M.INDIAN_INDENTURED} triệu người Ấn Độ đến Mauritius, vùng Caribbean, Natal và Fiji (${M.BOUND[0].y0}–${M.BOUND[0].y1}); khoảng ${n(M.CUBA_CHINESE)} lao động Trung Quốc theo hợp đồng đến Cuba và khoảng ${n(M.PERU_CHINESE)} đến Peru, nơi nhiều người phải đào phân chim. Anh đày khoảng ${n(M.CONVICTS)} tù nhân sang Úc (${M.BOUND[2].y0}–${M.BOUND[2].y1}).</p>
      <table class="data">
        <tr><th>Các dòng di cư của McKeown, ${M.MCKEOWN.from}–${M.MCKEOWN.to}</th><th>triệu người</th></tr>
        ${M.CIRCUITS.map(c => `<tr><td>${c.name}</td><td>${c.lo}–${c.hi}</td></tr>`).join('')}
      </table>
      <p>(Ước tính của Adam McKeown, 2004. Dòng Đại Tây Dương là dòng nổi tiếng, nhưng hai dòng châu Á cũng lớn gần bằng.)</p>
      <p>Hình minh họa vẽ các dòng di cư lần lượt, ${red('red')} là người châu Âu đến châu Mỹ, ${blue('blue')} là người Ấn Độ và người Hoa miền nam đến Đông Nam Á và Ấn Độ Dương, màu xám là người Đông Bắc Á và người Nga đến Mãn Châu, Siberia và Trung Á, rồi đến các tuyến lao động ràng buộc màu đen.</p>`,
    cam: { target: [ST.mig, 0, 0.4], az: 0, el: 76, dist: 72 }, lit: 'atl', look: { res: 0, eff: 0 }, scene: 'mig',
    fig: "Những cuộc di cư lớn",
  },
  {
    kicker: '6.7', title: "Tác động của di cư", sub: "các khu cư trú biệt lập, vai trò mới và chủ nghĩa bản địa",
    body: `
      <p class="lede">Di cư làm thay đổi nơi người ta rời đi, nơi họ đến, và chính những người di cư.</p>
      <p><b>Ai đi, ai ở lại.</b> Phần lớn người di cư đường xa là nam thanh niên. Ở những nơi họ ra đi với số lượng lớn, phụ nữ ở nhà đảm nhận những vai trò mới, quản lý nông trại và gia đình, và các gia đình trở nên phụ thuộc vào <b>tiền gửi về</b>, tức khoản tiền gửi về quê nhà. Nhiều người di cư định trở về, và nhiều người đã trở về; đặc biệt người Hoa và người Ý đi đi về về.</p>
      <p><b>Các khu cư trú sắc tộc.</b> Người di cư thường định cư cùng nhau, giữ ngôn ngữ, ẩm thực, tôn giáo và các hội đoàn của mình, và giúp người mới đến tìm việc: các cộng đồng người Hoa ở Đông Nam Á, vùng Caribbean, Nam Mỹ và Bắc Mỹ (Khu phố Tàu ở San Francisco); người Ấn Độ ở Đông và Nam Phi, vùng Caribbean và Đông Nam Á; người Ireland ở Boston và New York; người Ý ở Buenos Aires. Các khu cư trú mang văn hóa theo: đền thờ Hindu ở Trinidad, các hội người Hoa ở Singapore, những từ tiếng Ý trong tiếng Tây Ban Nha của Buenos Aires.</p>
      <p><b>Các xã hội tiếp nhận không phải lúc nào cũng chào đón họ.</b> Người di cư bị đổ lỗi cho lương thấp và dịch bệnh, và các ý tưởng về chủng tộc làm sự thù địch thêm gay gắt. Hoa Kỳ thông qua <b>Đạo luật Loại trừ Người Hoa</b> (${M.LIMITS[0].y}), đạo luật đầu tiên của Mỹ cấm người nhập cư theo quốc tịch; Canada đánh thuế đầu người đối với người Hoa nhập cư (1885); chính phủ liên bang mới của Úc thông qua Đạo luật Hạn chế Nhập cư (${M.LIMITS[1].y}), khởi đầu của chính sách <b>Nước Úc Da trắng</b>. Nhật Bản và Hoa Kỳ hạn chế việc di cư của người Nhật bằng “Thỏa thuận Quý ông” (1907).</p>
      <table class="data">
        <tr><th>khu cư trú</th><th>từ khoảng</th></tr>
        ${M.ENCLAVES.map(p => `<tr><td>${p.name}</td><td>${p.y}</td></tr>`).join('')}
      </table>
      <p>Hình minh họa: các tuyến đường mờ dần; ${red('red')} ghim mọc lên ở các khu cư trú khi chúng lớn lên, ${blue('blue')} ở nơi các xã hội tiếp nhận đóng cửa với người di cư, ${M.EFF.from}–${M.EFF.to}.</p>`,
    cam: { target: [ST.mig, 0, 0.4], az: 0, el: 74, dist: 70 }, lit: 'enclaves', look: { res: 0, eff: 1 }, scene: 'eff',
    fig: "Các khu cư trú biệt lập và những hạn chế",
  },
  {
    kicker: '6.8', title: "Quan hệ nhân quả trong thời đại đế quốc", sub: "công nghiệp, đế quốc và di cư",
    body: `
      <p class="lede">Quan hệ nhân quả nghĩa là giải thích vì sao một việc xảy ra, phân biệt nguyên nhân chính với nguyên nhân phụ, và lần theo một kết quả đến những kết quả của chính nó. Chương 6 là một chuỗi dài, có nhiều nhánh.</p>
      <table class="data">
        <tr><th>nguyên nhân</th><th>kết quả</th></tr>
        <tr><td>công nghiệp hóa: nhà máy, hơi nước, nhu cầu mới</td><td>việc tìm kiếm nguyên liệu thô, thị trường và cơ hội đầu tư ở nước ngoài</td></tr>
        <tr><td>việc tìm kiếm đó, chủ nghĩa dân tộc và sự cạnh tranh, được biện minh bằng thuyết Darwin xã hội và sứ mệnh khai hóa</td><td>các đế quốc mới ở châu Phi, châu Á và Thái Bình Dương; sự cai trị chặt chẽ hơn đối với các thuộc địa cũ</td></tr>
        <tr><td>tàu hơi nước, quinine, súng máy Maxim, điện báo</td><td>cuộc chinh phục nhanh và rẻ đối với kẻ chinh phục</td></tr>
        <tr><td>chinh phục, sáp nhập, thuế mới và các đòi hỏi về lao động</td><td>kháng cự: nổi dậy, nhà nước mới, các phong trào thiên niên kỷ, chủ nghĩa dân tộc</td></tr>
        <tr><td>nhu cầu công nghiệp và tư bản nước ngoài</td><td>các nền kinh tế xuất khẩu; chủ nghĩa đế quốc kinh tế ở Trung Quốc và châu Mỹ Latinh</td></tr>
        <tr><td>tăng dân số, nạn đói, chấm dứt chế độ nô lệ, nhu cầu lao động của các đồn điền</td><td>di cư hàng loạt, tự do và theo hợp đồng</td></tr>
        <tr><td>di cư hàng loạt</td><td>các khu cư trú sắc tộc, tiền gửi về, và các đạo luật loại trừ</td></tr>
      </table>
      <p><b>Liên tục và thay đổi.</b> Đế quốc, lao động cưỡng bức và buôn bán đường dài không phải là điều mới (Chương 4 và 5). Điều mới là quy mô và các động lực của chúng: nhu cầu công nghiệp, vũ khí công nghiệp và các ý tưởng về chủng tộc. Một số tác động kéo dài rất lâu sau khi các đế quốc sụp đổ: những đường biên giới vạch ra ở Berlin, những nền kinh tế xây quanh một mặt hàng xuất khẩu, và các cộng đồng di cư từ Trinidad đến Singapore.</p>
      <p><b>So sánh.</b> Phần lớn châu Phi bị chinh phục hoàn toàn trong ba mươi năm; Trung Quốc giữ được chính quyền nhưng mất quyền kiểm soát thương mại, thuế quan và các hải cảng; Nhật Bản tránh được cả hai số phận ấy bằng cách công nghiệp hóa và tự trở thành một đế quốc. Sự khác biệt một phần nằm ở thời điểm và một phần ở sức mạnh của mỗi quốc gia khi các cường quốc công nghiệp đến.</p>
      <p>Hình minh họa là cả thời đại trên một đường: mỗi sự kiện mọc lên vào năm của nó ở hàng của nó, ${red('red')} là công nghiệp và thương mại, ${blue('blue')} là đế quốc và kháng cự, màu xám là những người di chuyển, và các cung nối nguyên nhân với kết quả của chúng.</p>`,
    cam: { target: [ST.cause - 1.2, 0.6, -3.4], az: 0, el: 58, dist: 92 }, lit: 'causes', look: {}, scene: 'cause',
    fig: "Thời đại đế quốc trên một đường",
  },
];

const latest = (pow, s, res = 0) => { const y = M.afrYear(s.c, res), r = M.afrLatest(pow, y); return [['year', `${Math.round(y)}`], ['latest', r ? `${r.name} (${r.d0})` : '—']]; };
const exp = k => M.EXPORTS.find(e => e.key === k);

export const PLATES = {
  britain: { text: "Đế quốc châu Phi của Anh: Ai Cập (bị chiếm đóng năm 1882) và Sudan, Đông Phi, Cape và các nước cộng hòa Boer (bị chiếm trong cuộc chiến 1899–1902), các xứ Rhodesia, và Nigeria, Bờ Biển Vàng, Sierra Leone và Gambia ở phía tây.", facts: s => latest('br', s) },
  france: { text: "Của Pháp: Algeria (từ năm 1830), Tunisia và Morocco; Tây Phi thuộc Pháp và Xích đạo thuộc Pháp, được điều hành từ Dakar và Brazzaville; Madagascar (1896).", facts: s => latest('fr', s) },
  others: { text: "Các cường quốc khác: Nhà nước Tự do Congo của Leopold II (thuộc Bỉ từ năm 1908); Togo, Kamerun, Tây Nam Phi và Đông Phi của Đức; Angola, Mozambique và Guinea của Bồ Đào Nha; Eritrea, Somaliland và Libya của Ý; Sahara và Guinea của Tây Ban Nha.", facts: s => latest('ot', s) },
  independent: { text: "Ethiopia và Liberia, hai quốc gia châu Phi còn độc lập năm 1914. Liberia do những người Mỹ gốc Phi được giải phóng lập nên (độc lập năm 1847); Ethiopia đánh bại Ý ở Adwa năm 1896.", facts: () => [['Adwa', "ngày 1 tháng 3 năm 1896"], ["Liberia", "độc lập năm 1847"]] },
  colonized: { text: "Mọi mảng nằm dưới sự cai trị của châu Âu, bất kể cường quốc nào nắm giữ.", facts: s => [['year', `${Math.round(M.afrYear(s.c, 1))}`]] },
  kept: { text: "Những quốc gia giữ được độc lập. Ethiopia giành được nó bằng chiến thắng trên chiến trường; Liberia giữ được, dù mất các vùng đất biên giới vào tay Anh và Pháp.", facts: () => [["Ethiopia", "Menelik II"], ["Liberia", "Monrovia"]] },
  afrplaces: { text: "Kênh đào Suez (1869), khiến Ai Cập trở nên thiết yếu với Anh; kim cương ở Kimberley (1871); Adwa (1896); Fashoda (1898), nơi các đoàn thám hiểm Anh và Pháp gặp nhau trên sông Nile và Pháp phải nhượng bộ.", facts: s => { const e = M.afrEvent(M.afrYear(s.c)); return [['latest', e ? `${e.y}: ${e.text}` : '—']]; } },
  resistance: { text: "Kháng cự ở châu Phi: chiến tranh trực tiếp, những nhà nước đủ mạnh để giành thắng lợi, và các phong trào tiên tri tôn giáo.", facts: s => { const r = M.resistNow(M.afrYear(s.c, 1)); return r ? [[`${r.y}`, r.name], ['', r.text]] : [['from', `${M.AFR.resFrom}`]]; } },
  econ: { text: "Động cơ kinh tế: công nghiệp cần nguyên liệu thô (bông, cao su, dầu cọ, khoáng sản), thị trường cho hàng hóa của mình, và nơi để đầu tư.", facts: () => [['in', "bông, cao su, dầu cọ, quặng"], ['out', "vải, đường ray, máy móc"]] },
  ideas: { text: "Động cơ tư tưởng: các hội truyền giáo và trường học, “sứ mệnh khai hóa,” và luận điệu của thuyết Darwin xã hội rằng kẻ mạnh nên cai trị kẻ yếu.", facts: () => [["Spencer", `“kẻ thích nghi nhất sẽ sống sót,” ${M.IDEAS.spencer.y}`], ["Kipling", `${M.IDEAS.kipling.what}, ${M.IDEAS.kipling.y}`]] },
  nation: { text: "Chủ nghĩa dân tộc và cạnh tranh: thuộc địa như uy tín, cùng các trạm tiếp than và căn cứ hải quân cho các hạm đội chạy hơi nước.", facts: () => [['rivals', "Anh, Pháp, Đức, Ý, Nga, Mỹ, Nhật Bản"]] },
  tools: { text: "Phương tiện, không phải động cơ: tàu hơi nước, quinine chống sốt rét, súng trường nạp đạn từ khóa nòng và súng máy Maxim khiến chinh phục trở nên nhanh và rẻ đối với kẻ chinh phục.", facts: () => [["quinine được tách ra", `${M.IDEAS.quinine}`], ["súng máy Maxim", `${M.IDEAS.maxim}`]] },
  share: { text: "Đất đai do người châu Âu và con cháu họ chiếm hoặc kiểm soát, tính theo phần trăm bề mặt đất liền của thế giới (số liệu của Fieldhouse, do Headrick trích dẫn). Châu Mỹ được tính, vì là vùng đất người châu Âu định cư.", facts: () => M.LANDSHARE.map(([y, p]) => [`${y}`, `${p}%`]) },
  britishasia: { text: "Ấn Độ thuộc Anh, bị Công ty Đông Ấn sáp nhập từng phần từ năm 1757 và do Hoàng gia cai trị từ năm 1858; Ceylon, Miến Điện, Malaya, Singapore và bắc Borneo.", facts: s => { const e = M.asiaEvent(M.asiaYear(s.c)); return [['year', `${Math.round(M.asiaYear(s.c))}`], ['latest', e ? `${e.y}: ${e.text}` : '—']]; } },
  indochina: { text: "Đông Dương thuộc Pháp: Nam Kỳ (1862), Campuchia (1863), Trung Kỳ và Bắc Kỳ (1883–1885), hợp lại thành một liên bang năm 1887; Lào được thêm vào năm 1893.", facts: () => [["Sài Gòn", '1859'], ['union', '1887'], ["Lào", '1893']] },
  otherasia: { text: "Đông Ấn Hà Lan (Java từ năm 1830, các đảo bên ngoài đến năm 1908); Trung Á thuộc Nga (thập niên 1850–1880) và sông Amur (1858–1860); Đài Loan của Nhật Bản (1895) và Triều Tiên (1910); Philippines thuộc Mỹ (1898).", facts: () => [["Chiến tranh Java", '1825–1830'], ["Tashkent", '1865'], ['Taiwan', '1895'], ["Triều Tiên", '1910']] },
  iberian: { text: "Các đế quốc cũ: Philippines của Tây Ban Nha (từ năm 1571), mất vào tay Hoa Kỳ năm 1898, và Timor của Bồ Đào Nha.", facts: () => [["Manila", '1571–1898']] },
  asiaplaces: { text: "Plassey (1757), Singapore (1819), Hồng Kông (1842), Meerut, nơi cuộc nổi dậy năm 1857 bắt đầu, Sài Gòn (1859), Tashkent (1865), Seoul (1910).", facts: s => [['year', `${Math.round(M.asiaYear(s.c))}`]] },
  exports: { text: "Các nền kinh tế xuất khẩu: những vùng chuyên sản xuất hàng loạt một hai loại nguyên liệu thô cho các nước công nghiệp, và dùng lợi nhuận để mua hàng thành phẩm.", facts: s => { const e = M.exportNow(s.c); return e ? [[e.name, e.where]] : [['now', "hàng thành phẩm quay về"]]; } },
  core: { text: "Vùng lõi công nghiệp: nước Anh, Tây Âu và miền bắc Hoa Kỳ, nơi có các nhà máy.", facts: () => [["Anh, 1880", `${M.mfgAt('uk', 1880)}% sản xuất chế tạo thế giới`], ["Mỹ, 1900", `${M.mfgAt('us', 1900)}%`]] },
  goods: { text: "Hàng thành phẩm quay về: vải làm bằng máy, đường ray và đầu máy, máy móc và súng.", facts: () => [["Ấn Độ, 1750", `${M.mfgAt('india', 1750)}% sản xuất chế tạo thế giới`], ["Ấn Độ, 1900", `${M.mfgAt('india', 1900)}%`]] },
  ...Object.fromEntries(['cotton', 'rubber', 'palm', 'sugar', 'wheat', 'guano', 'minerals'].map(k => [k, { text: `${exp(k).name[0].toUpperCase() + exp(k).name.slice(1)}: từ ${exp(k).where}.`, facts: () => [['from', exp(k).where]] }])),
  yangtze: { text: "Phạm vi ảnh hưởng của Anh, khoảng năm 1898: thung lũng Trường Giang, vùng giàu nhất Trung Quốc, cùng Hồng Kông với Tân Giới và Uy Hải Vệ.", facts: () => [['from', '1898']] },
  frsphere: { text: "Phạm vi ảnh hưởng của Pháp: các tỉnh phía nam giáp Đông Dương, và cảng Quảng Châu Loan thuê lại.", facts: () => [['from', '1897–1898']] },
  otsphere: { text: "Sơn Đông của Đức (Thanh Đảo thuê năm 1898), Mãn Châu của Nga (Lữ Thuận thuê năm 1898), Phúc Kiến của Nhật Bản; và Đài Loan, thuộc địa của Nhật Bản từ năm 1895.", facts: () => [['Taiwan', '1895'], ['spheres', '1898']] },
  opium: { text: "Tuyến thuốc phiện: được trồng độc quyền của Công ty Đông Ấn ở Bengal, bán đấu giá ở Calcutta, bị các thương nhân tư nhân buôn lậu vào Trung Quốc.", facts: s => { const y = M.chinaYear(s.c), o = M.opiumAt(y); return [['year', `${Math.round(y)}`], ["thùng mỗi năm", o ? `about ${n(Math.round(o / 500) * 500)}` : "buôn bán hợp pháp từ 1858–1860"]]; } },
  silver: { text: "Bạc: trước đây chảy vào Trung Quốc để trả tiền trà; đến thập niên 1830, thuốc phiện khiến nó chảy ngược ra, và giá bạc tính bằng tiền đồng tăng lên, gây hại cho nông dân nộp thuế bằng bạc.", facts: () => [['1830s', "bạc rời khỏi Trung Quốc"]] },
  chests: { text: `Số thùng thuốc phiện nhập mỗi năm, cứ một nghìn thùng vẽ một thùng: khoảng ${n(M.OPIUM[0][1])} năm ${M.OPIUM[0][0]}, ${n(M.OPIUM[1][1])} trong thập niên 1820, ${n(M.OPIUM[2][1])} vào năm ${M.OPIUM[2][0]}. Năm ${M.LIN.y}, Lâm Tắc Từ tiêu hủy ${n(M.LIN.chests)}.`, facts: s => { const o = M.opiumAt(M.chinaYear(s.c)); return [['now', o ? `khoảng ${n(Math.round(o / 500) * 500)} mỗi năm` : "tiêu hủy và chiến tranh, 1839–1842"]]; } },
  ports: { text: "Các thương cảng theo hiệp ước: Quảng Châu, Hạ Môn, Phúc Châu, Ninh Ba và Thượng Hải (1842); Thiên Tân, Hán Khẩu và những nơi khác theo các hiệp ước 1858–1860. Người nước ngoài sống ở đó theo luật của nước mình.", facts: s => [['open', `hiển thị ${M.PORTS.filter(p => p.y <= M.chinaYear(s.c)).length} trên ${M.PORTS.length}`]] },
  taiping: { text: "Khởi nghĩa Thái Bình Thiên Quốc (1850–1864), do Hồng Tú Toàn lãnh đạo, người tin mình là em trai của Chúa Jesus: có lẽ 20 triệu người hoặc hơn đã chết. Cuộc khởi nghĩa giữ Nam Kinh từ năm 1853.", facts: () => [['years', '1850–1864'], ['capital', "Nam Kinh"]] },
  atl: { text: "Người châu Âu đến châu Mỹ: trước hết là Hoa Kỳ, rồi Canada, Argentina và Brazil.", facts: () => [['millions', `${M.CIRCUITS[0].lo}–${M.CIRCUITS[0].hi}`]] },
  south: { text: "Người Ấn Độ và người Hoa miền nam đến Đông Nam Á, vành đai Ấn Độ Dương và Nam Thái Bình Dương: đến các mỏ, đồn điền và hải cảng.", facts: () => [['millions', `${M.CIRCUITS[1].lo}–${M.CIRCUITS[1].hi}`]] },
  north: { text: "Người Đông Bắc Á và người Nga đến Mãn Châu, Siberia và Trung Á, thường bằng các tuyến đường sắt mới.", facts: () => [['millions', `${M.CIRCUITS[2].lo}–${M.CIRCUITS[2].hi}`]] },
  bound: { text: "Lao động ràng buộc: người Ấn Độ lao động theo hợp đồng, lao động Trung Quốc theo hợp đồng, tù nhân người Anh.", facts: () => M.BOUND.map(b => [b.name, `đến ${b.to}, ${b.y0}–${b.y1}`]) },
  enclaves: { text: "Các khu cư trú sắc tộc: những khu phố và cộng đồng nơi người di cư giữ ngôn ngữ, ẩm thực, đức tin và hội đoàn của mình.", facts: () => M.ENCLAVES.map(p => [p.name, `từ khoảng ${p.y}`]) },
  limits: { text: "Những hạn chế của các xã hội tiếp nhận: Đạo luật Loại trừ Người Hoa của Mỹ (1882) và chính sách Nước Úc Da trắng (1901).", facts: () => M.LIMITS.map(p => [p.name, `${p.y}`]) },
  line: { text: `Thời đại đế quốc trên một đường, ${M.CAUSE.from}–${M.CAUSE.to}.`, facts: s => [['year', `${Math.floor(M.causeYear(s.c))}`]] },
  row0: { text: "Công nghiệp và thương mại: động cơ hơi nước, kênh đào, tàu đông lạnh, thương cảng theo hiệp ước.", facts: () => M.EVENTS.filter(e => e.row === 0).map(e => [`${e.y}`, e.name]) },
  row1: { text: "Đế quốc và kháng cự: các cuộc chinh phục, các hội nghị và những phản ứng đối với chúng.", facts: () => M.EVENTS.filter(e => e.row === 1).map(e => [`${e.y}`, e.name]) },
  row2: { text: "Người di chuyển: tù nhân, lao động theo hợp đồng, người di cư vì nạn đói, và những đạo luật ngăn họ lại.", facts: () => M.EVENTS.filter(e => e.row === 2).map(e => [`${e.y}`, e.name]) },
  causes: { text: "Mỗi cung nối một nguyên nhân với kết quả của nó: Plassey với Chiến tranh Nha phiến và cuộc nổi dậy năm 1857, cuộc nổi dậy với Raj, Chiến tranh Nha phiến với các thương cảng theo hiệp ước và các phạm vi ảnh hưởng, động cơ hơi nước với kênh Suez và tàu đông lạnh, kênh Suez với Hội nghị Berlin và Adwa.", facts: () => M.EVENTS.filter(e => e.cause >= 0).map(e => [M.EVENTS[e.cause].name, e.name]) },
};
