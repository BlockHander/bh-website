// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { CAM } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
// a work page's figure: its scene, its camera, its lit assembly (the scene's red one)
const S = (n, lit) => ({ scene: M.SCENE[n], cam: CAM[M.SCENE[n]], lit: lit || M.SCENE[n], look: {} });

export const PAGES = [
  {
    kicker: "Chủ đề 4", title: "Châu Âu và châu Mỹ thời kì sau", sub: "1750–1980 SCN",
    body: `
      <p class="lede">Từ thời Khai sáng đến chủ nghĩa hậu hiện đại: ${M.UNIT.works} tác phẩm bắt buộc, đơn vị lớn nhất của khóa học, được làm ra trong hai thế kỉ của các cuộc cách mạng, công nghiệp, đô thị, di cư và các cuộc chiến tranh thế giới.</p>
      <p>Tìm tòi khoa học và niềm tin vào tiến bộ dựng nên sân khấu; <b>chủ nghĩa Lãng mạn</b> đáp lại bằng cảm xúc, thiên nhiên và sự phê phán công nghiệp. Nghệ sĩ đảm nhận những vai trò mới, và các phong cách nhân lên thành một dãy các “chủ nghĩa”, mà những người làm nghệ thuật táo bạo nhất được gọi là <b>avant-garde</b> (tiên phong). Salon, rồi các phòng tranh thương mại và bảo tàng, thay thế nhà thờ và triều đình làm công chúng của nghệ thuật, và nghệ thuật trở thành hàng hóa. Chất liệu mới (khung thép, bê tông cốt thép) và phương tiện mới (tranh in thạch bản, nhiếp ảnh, in lụa) thay đổi những gì nghệ thuật có thể là.</p>
      <table class="data">
        <tr><th>chủ đề</th><th></th><th>tác phẩm</th></tr>
        ${M.TOPICS.map(T => `<tr><td>${T.t}</td><td>${T.name}</td><td>${T.works.join(', ')}</td></tr>`).join('')}
      </table>
      <p>Tác phẩm ${123} (Gauguin) không được gợi ý dưới chủ đề nào; nó nằm ở mục 4.1 cùng các họa sĩ Hậu Ấn tượng khác. Đơn vị 4 chiếm khoảng ${M.UNIT.share} phần trắc nghiệm.</p>
      <p>Hình cho đồng hồ chạy từ ${M.TL.from} đến ${M.TL.to}: mỗi tác phẩm nhô lên, ${red('red')}, vào đúng năm của nó, mỗi chủ đề một hàng, và các phong trào xuất hiện phía trên khi đồng hồ chạy đến chúng.</p>`,
    cam: CAM.cover, lit: 't1', look: {}, scene: 'cover',
    fig: "Năm mươi bốn tác phẩm, 1750–1980",
  },
  // ---------- 4.1 ----------
  {
    kicker: '4.1', title: "Chân dung Sor Juana Inés de la Cruz", sub: "Miguel Cabrera: một nữ tu như một học giả ở Tân Tây Ban Nha", ...S(99),
    body: `
      ${plate(99)}
      <p class="lede">Sor Juana (mất ${M.SORJUANA.died}) là một nữ tu dòng Hieronymite ở Mexico City, một nhà thơ, nhà viết kịch và học giả, nhà văn nổi tiếng nhất của châu Mỹ thuộc địa Tây Ban Nha. Cabrera vẽ bà khoảng ${M.SORJUANA.painted - M.SORJUANA.died} năm sau khi bà mất, có lẽ dựa theo một bức chân dung trước đó.</p>
      <p>Bà ngồi trong thư viện của mình, một tay đặt trên cuốn sách mở, các kệ phía sau đầy những tập sách về thần học, khoa học và triết học; một lọ mực và chiếc bút lông chờ trên bàn. Trên ngực bà là <b>escudo de monja</b>, huy hiệu của nữ tu, vẽ cảnh Truyền Tin. Một khung trang trí ghi lại cuộc đời bà. Cabrera, họa sĩ hàng đầu của Tân Tây Ban Nha thế kỉ mười tám, cho bà tư thế trang trọng của chân dung một người đàn ông uyên bác.</p>
      <p>Bối cảnh: bức chân dung tôn vinh một trí thức <b>criolla</b> (người Tây Ban Nha sinh ở châu Mỹ) vào lúc giới tinh hoa Tân Tây Ban Nha tự hào về những nhân vật uyên bác của chính mình. Nó cho thấy sự gặp gỡ giữa đức tin và học vấn mà thời Khai sáng sẽ đặt dưới sức ép: Sor Juana bảo vệ quyền học tập của phụ nữ, và cuối đời đã từ bỏ sách của mình.</p>
      <p>Trong kì thi: một bức chân dung truyền tải bản sắc như thế nào (áo dòng, huy hiệu, sách), và nghệ thuật châu Mỹ thuộc địa trong một truyền thống châu Âu.</p>
      <p>Hình dựng bức tranh: ${blue('blue')} các hàng sách, ${red('red')} huy hiệu, cuốn sách mở và cây bút.</p>`,
    fig: "Một nữ tu giữa những cuốn sách của mình",
  },
  {
    kicker: '4.1', title: "Một triết gia thuyết giảng về mô hình hệ Mặt Trời (orrery)", sub: "Joseph Wright xứ Derby: khoa học như một điều kì diệu dưới ánh nến", ...S(100),
    body: `
      ${plate(100)}
      <p class="lede"><b>Orrery</b> là một mô hình đồng hồ của hệ Mặt Trời. Ở đây một giảng viên trình diễn một chiếc trong căn phòng tối, một ngọn đèn thay cho Mặt Trời, và những gương mặt quanh đó được chiếu sáng từ trung tâm.</p>
      <p>Bản thân ngọn đèn bị một cậu bé hiện trong bóng che khuất, nên ánh sáng dường như đến từ chính khoa học. Mỗi người nghe phản ứng một cách khác nhau: trẻ con nghiêng người tới đầy thích thú, một người đàn ông ghi chép, một người khác nhìn chằm chằm. Wright dùng <b>chiaroscuro</b> (tương phản sáng tối) mạnh, một thủ pháp trong các bức tranh tôn giáo của Caravaggio, cho một đề tài của <b>thời Khai sáng</b>: tri thức và sự chứng minh thực nghiệm thay chỗ cho mặc khải.</p>
      <p>Wright làm việc ở vùng Midlands công nghiệp của nước Anh, giữa các nhà khoa học và nhà sản xuất của Lunar Society; những buổi giảng như thế này là trò giải trí phổ biến. Ông trao cho một cảnh hiện đại, thường ngày quy mô và sự nghiêm trang của một bức tranh lịch sử.</p>
      <p>Trong kì thi: niềm tin của thời Khai sáng vào lí trí, và cách một phong cách làm ra cho đề tài thiêng liêng được trao cho một đề tài thế tục.</p>
      <p>Hình: ${red("ngọn đèn và các hành tinh")} xoay ở trung tâm, ${blue("các gương mặt")} xung quanh chúng.</p>`,
    fig: "Một ngọn đèn thay cho Mặt Trời",
  },
  {
    kicker: '4.1', title: "Chiếc xích đu", sub: "Jean-Honoré Fragonard: trò chơi Rococo trong khu vườn", ...S(101),
    body: `
      ${plate(101)}
      <p class="lede">Một cô gái trẻ mặc lụa hồng bay lên trên chiếc xích đu trong khu vườn xanh tươi. Bên dưới, một chàng trai trẻ nấp trong bụi cây nhìn lên dưới váy nàng; chiếc giày của nàng văng về phía chàng; một người đàn ông lớn tuổi trong bóng tối kéo dây.</p>
      <p>Đây là <b>Rococo</b>: màu phấn, nét cọ nhẹ như lông, đường cong uốn lượn và một đề tài gợi tình riêng tư, tinh nghịch dành cho một nhà bảo trợ quý tộc. Một bức tượng thần Cupid đặt ngón tay lên môi: hãy giữ bí mật. Tán lá của khu vườn khung lấy cảnh như một bối cảnh sân khấu.</p>
      <p>Theo truyền thống, bức tranh được cho là do nam tước de Saint-Julien đặt, người yêu cầu vẽ tình nhân của mình trên một chiếc xích đu do một giám mục đẩy, còn ông đứng xem (một họa sĩ khác đã từ chối đơn đặt hàng). Những tác phẩm như thế, làm cho các phòng riêng, trở thành biểu tượng của sự phù phiếm của chế độ cũ (ancien régime); chỉ trong một thế hệ, chủ nghĩa Tân cổ điển đã bác bỏ chúng vì sự nghiêm túc đạo đức.</p>
      <p>Trong kì thi: Rococo đối lại với chủ nghĩa Tân cổ điển (so sánh ${work(103).title}), và vai trò của nhà bảo trợ đối với đề tài.</p>
      <p>Hình đu ${red("người phụ nữ và chiếc giày của nàng")} ngang qua ${blue("người tình đang ẩn nấp của nàng")}.</p>`,
    fig: "Lên cao, và chiếc giày văng ra",
  },
  {
    kicker: '4.1', title: "Monticello", sub: "Ngôi nhà của Thomas Jefferson: La Mã và Palladio ở Virginia", ...S(102),
    body: `
      ${plate(102)}
      <p class="lede">Jefferson tự thiết kế ngôi nhà của mình trên đỉnh đồi gần Charlottesville, bắt đầu xây năm ${M.MONTICELLO.begun}, rồi xây lại và mở rộng từ ${M.MONTICELLO.remodel} đến ${M.MONTICELLO.done}.</p>
      <p>Mặt tây có <b>hiên cột</b> kiểu đền thờ (${M.MONTICELLO.columns} cột Doric và một đầu hồi hình tam giác) và một <b>mái vòm</b> trên trống đỡ hình bát giác, cả hai đều lấy từ kiến trúc La Mã và từ kiến trúc sư thời Phục hưng <b>Andrea Palladio</b>, người có những cuốn sách mà Jefferson sở hữu; ngôi nhà sau khi cải tạo còn gợi nhớ các dinh thự ở Paris mà ông thấy khi làm công sứ tại Pháp. Ngôi nhà gạch có ba tầng nhưng được làm trông như một tầng. Bên trong là những thiết bị ông tự thiết kế hoặc cải tiến: thang máy chuyển đồ ăn, đồng hồ hai mặt, máy polygraph để sao chép thư.</p>
      <p>Hình thức cổ điển nghĩa là Cộng hòa La Mã: một nền cộng hòa mới khoác lên mình kiến trúc của một nền cộng hòa cũ. Monticello cũng là một đồn điền do người nô lệ lao động, với khu ở và xưởng của họ nằm dọc Mulberry Row; ý nghĩa của nó ngày nay bao gồm cả họ.</p>
      <p>Trong kì thi: kiến trúc Tân cổ điển như một tuyên ngôn chính trị, và các phong cách phục hưng của thời kì này.</p>
      <p>Hình dựng ngôi nhà lên: khối gạch, rồi ${blue('portico')}, sau đó ${red('dome')}.</p>`,
    fig: "Khối nhà, hiên cột, mái vòm",
  },
  {
    kicker: '4.1', title: "Lời thề của anh em nhà Horatii", sub: "Jacques-Louis David: bổn phận đặt trước gia đình", ...S(103),
    body: `
      ${plate(103)}
      <p class="lede">Ba anh em thề chiến đấu cho Rome, đến chết, chống lại ba chiến binh của một thành phố kẻ thù; người cha giơ cao các thanh gươm của họ. Ở bên phải, những người phụ nữ trong gia đình gục xuống vì đau buồn: một trong họ đã đính hôn với một người của phe địch.</p>
      <p><b>Chủ nghĩa Tân cổ điển</b> của David là một phong cách của sự rõ ràng: một sân khấu nông, các nhân vật xếp hàng như phù điêu, ba vòm cuốn phía sau (mỗi vòm khung một nhóm), đường nét cứng, bề mặt nhẵn và ánh sáng lạnh. Bố cục được đọc như một sự đối lập: những cánh tay thẳng, vững, duỗi ra của ba anh em đối với thân hình mềm, cong, rũ xuống của những người phụ nữ, với các thanh gươm ${M.HORATII.brothers} ở trung tâm.</p>
      <p>Đề tài lấy từ lịch sử La Mã sơ kì (Livy) qua một vở kịch Pháp. Bức tranh được đặt cho Hoàng gia và trưng bày tại Salon ${M.HORATII.salon}; chủ đề hi sinh vì nhà nước của nó nhanh chóng được đọc như một lời kêu gọi đức hạnh công dân của Cách mạng Pháp, mà David tham gia.</p>
      <p>Trong kì thi: phong cách Tân cổ điển và mục đích đạo đức của nó; Salon như công chúng; so sánh ${work(101).title}.</p>
      <p>Hình: ${red("ba anh em, cánh tay của họ và các thanh gươm")}, ${blue("những người phụ nữ")}, trong ba vòm cuốn.</p>`,
    fig: "Những cánh tay hướng về các thanh gươm",
  },
  {
    kicker: '4.1', title: "George Washington", sub: "Jean-Antoine Houdon: một vị tướng đã đặt thanh gươm xuống", ...S(104, 'fasces'),
    body: `
      ${plate(104)}
      <p class="lede">Đại hội đồng Virginia đặt làm một bức tượng Washington năm ${M.HOUDON.asked}, và nhà điêu khắc người Pháp Houdon đến Mount Vernon năm ${M.HOUDON.visit} để làm mặt nạ thạch cao và đo ông. Bức tượng đá cẩm thạch đứng trong Tòa nhà Quốc hội Bang Virginia, do Jefferson thiết kế.</p>
      <p>Washington đứng theo <b>contrapposto</b>, như một bức tượng cổ đại, nhưng trong bộ quân phục của chính ông, không phải áo toga. Tay trái ông đặt trên một bó <b>fasces</b>, bó thanh của La Mã gồm ${M.HOUDON.rods} thanh, mỗi thanh cho một bang ban đầu; thanh gươm của ông treo trên đó. Một chiếc cày đứng phía sau ông; ông cầm một cây gậy chống.</p>
      <p>Chiếc cày chỉ về <b>Cincinnatus</b>, người La Mã rời nông trại để dẫn dắt rồi trao lại quyền lực để quay về với nó: Washington từ bỏ quyền chỉ huy sau chiến tranh. Hình thức cổ điển kết hợp với trang phục hiện đại biến chân dung một công dân còn sống thành một tuyên bố về đức hạnh cộng hòa.</p>
      <p>Trong kì thi: điêu khắc Tân cổ điển và nền cộng hòa Mỹ mới; so sánh với Monticello.</p>
      <p>Hình xoay bức tượng: ${red("bó fasces")}, ${blue("chiếc cày")}.</p>`,
    fig: "Một công dân trong tư thế contrapposto",
  },
  {
    kicker: '4.1', title: "Tự họa", sub: "Elisabeth Louise Vigée Le Brun: họa sĩ của các hoàng hậu, trong cảnh lưu vong", ...S(105),
    body: `
      ${plate(105)}
      <p class="lede">Nữ họa sĩ chân dung hàng đầu của nước Pháp trước Cách mạng tự vẽ mình đang làm việc: tay cầm bảng màu, bút vẽ giơ lên, nhìn ra chúng ta, trước một giá vẽ có bức chân dung Hoàng hậu Marie Antoinette.</p>
      <p>Bà đã vẽ hoàng hậu nhiều lần và là thành viên của Học viện Hoàng gia, một trong rất ít phụ nữ được nhận vào. Khi Cách mạng nổ ra bà rời nước Pháp (${M.VIGEE.fled}), và bà vẽ bức này ở Rome cho bộ sưu tập chân dung tự họa của các nghệ sĩ ở Florence, nay thuộc Uffizi, một vinh dự đối với bất kỳ họa sĩ nào.</p>
      <p>Bức chân dung là một sự khẳng định: một phụ nữ là nghệ sĩ chuyên nghiệp, tài giỏi và thành công, vào thời mà việc phụ nữ được đào tạo (trên hết là học vẽ khỏa thân) còn bị hạn chế. Hoàng hậu trên giá vẽ là lời tuyên bố lòng trung thành, và là lời nhắc về danh tiếng của bà, được vẽ trong cảnh lưu vong.</p>
      <p>Trong kì thi: các nữ nghệ sĩ được công nhận; chân dung tự họa như sự tự thể hiện.</p>
      <p>Hình: ${red("ánh nhìn và cây bút vẽ của bà")}, ${blue("bức chân dung trên giá vẽ")}.</p>`,
    fig: "Người họa sĩ và hoàng hậu",
  },
  {
    kicker: '4.1', title: "La Grande Odalisque", sub: "Jean-Auguste-Dominique Ingres: một nét vẽ Tân cổ điển, một ảo tưởng Phương Đông luận", ...S(107),
    body: `
      ${plate(107)}
      <p class="lede"><b>Odalisque</b> là một phụ nữ trong hậu cung Thổ Nhĩ Kì. Ingres vẽ một người nằm dựa, nhìn từ phía sau, quay đầu nhìn lại chúng ta; xung quanh cô là lụa, một chiếc quạt lông công và một ống điếu hookah.</p>
      <p>Ingres là học trò của David và là người bảo vệ đường nét, nét hoàn thiện mịn và hình thể lí tưởng. Nhưng ông kéo dài lưng cô, làm phẳng không gian và đặt tay chân ở những góc không thể có vì đường cong; sau Salon năm ${M.ODALISQUE.salon}, một nhà phê bình đùa rằng cô có thừa ba đốt sống.</p>
      <p>Bức tranh thuộc về <b>chủ nghĩa Phương Đông</b>: những hình ảnh châu Âu về Bắc Phi và Trung Đông, phần lớn được tạo ra mà không có hiểu biết trực tiếp, tưởng tượng “phương Đông” là kì lạ, gợi cảm và phi thời gian. Ingres chưa từng đến đó. Các học giả ngày nay đọc những hình ảnh này trong bối cảnh chủ nghĩa thực dân (Pháp xâm lược Algeria năm 1830).</p>
      <p>Trong kì thi: phong cách Tân cổ điển áp dụng cho đề tài Lãng mạn; ánh nhìn; sự tiếp xúc thuộc địa với các nền văn hóa khác.</p>
      <p>Hình vẽ ${blue("một tấm lưng dài bình thường")}, rồi ${red("tấm lưng Ingres đã vẽ")}.</p>`,
    fig: "Một tấm lưng quá dài",
  },
  {
    kicker: '4.1', title: "Nữ thần Tự do dẫn dắt nhân dân", sub: "Eugène Delacroix: Cách mạng Tháng Bảy như ẩn dụ và như tin tức", ...S(108),
    body: `
      ${plate(108)}
      <p class="lede">${M.JULY.days} ngày giao tranh trên đường phố Paris vào tháng 7 năm ${M.JULY.year} đã lật đổ vua Charles X. Delacroix thể hiện <b>Nữ thần Tự do</b>, một người phụ nữ ẩn dụ đội mũ Phrygia, dẫn dắt nhân dân vượt qua chiến lũy với lá cờ ba màu trong một tay và khẩu súng hỏa mai trong tay kia.</p>
      <p>Bố cục là một <b>kim tự tháp</b>: người chết ở đáy, Nữ thần Tự do và lá cờ ở đỉnh. Quanh bà là các tầng lớp của cuộc cách mạng: một người đàn ông đội mũ chóp cao (thường được đọc là giai cấp tư sản), một công nhân cầm kiếm, một cậu bé cầm hai khẩu súng lục. Các tháp của Nhà thờ Đức Bà vươn lên qua làn khói: đây là Paris, ngay bây giờ.</p>
      <p>Đây là <b>chủ nghĩa Lãng mạn</b>: nét cọ phóng khoáng, đầy năng lượng, màu mạnh, cảm xúc, một sự kiện trong ngày được xử lí với quy mô của tranh lịch sử. Nữ thần Tự do vừa là một nữ thần cổ đại vừa là một người phụ nữ thực của đường phố. Chính quyền mới mua bức tranh, rồi chẳng bao lâu cất nó khỏi tầm mắt công chúng vì quá kích động.</p>
      <p>Trong kì thi: chủ nghĩa Lãng mạn đối lại chủ nghĩa Tân cổ điển (màu sắc và cảm xúc đối với đường nét và lí trí); nghệ thuật và cách mạng chính trị.</p>
      <p>Hình: ${red("Nữ thần Tự do và kim tự tháp")}, ${blue("lá cờ và Nhà thờ Đức Bà")}.</p>`,
    fig: "Một kim tự tháp các thân thể",
  },
  {
    kicker: '4.1', title: "Cung điện Westminster", sub: "Charles Barry và A. W. N. Pugin: Nghị viện trong y phục Gothic", ...S(112),
    body: `
      ${plate(112)}
      <p class="lede">Cung điện cũ bị cháy năm ${M.WESTMINSTER.fire}. Cuộc thi cho cung điện mới yêu cầu thiết kế Gothic hoặc Elizabeth; Charles Barry thắng năm ${M.WESTMINSTER.won}, với A. W. N. Pugin vẽ các chi tiết Gothic.</p>
      <p>Tòa nhà là hai ý tưởng cùng lúc. Mặt bằng của Barry đều đặn và đối xứng, quanh một Sảnh Trung tâm, một cách sắp xếp công trình theo lối cổ điển. Pugin phủ lên nó, cả trong lẫn ngoài, trang trí <b>Gothic phục hưng</b>: trụ chống, tháp nhọn, hoa văn đá, đến từng viên gạch lát và tay nắm cửa. Người ta kể Pugin đã gọi kết quả là “toàn là Hy Lạp, thưa ngài; chi tiết Tudor trên một thân thể cổ điển.” Hai tòa tháp đánh dấu hai đầu: Tháp Victoria và Tháp Đồng hồ, nay là Tháp Elizabeth, nơi đặt Big Ben.</p>
      <p>Vì sao lại Gothic? Nó được coi là phong cách dân tộc của nước Anh, kiến trúc của vương quốc thời trung cổ nơi Nghị viện bắt đầu, và (với Pugin) của một xã hội Kitô giáo. Đó là một trong những <b>phong cách phục hưng</b> mà CED nêu tên.</p>
      <p>Trong kì thi: sự phục hưng lịch sử và bản sắc dân tộc; so sánh với sự phục hưng cổ điển của Monticello.</p>
      <p>Hình: ${blue("Mặt bằng đối xứng của Barry")}, và ${red("Lớp vỏ Gothic của Pugin")} vươn lên phía trên nó.</p>`,
    fig: "Một thân thể cổ điển, một lớp vỏ Gothic",
  },
  {
    kicker: '4.1', title: "Những người đập đá", sub: "Gustave Courbet: lao động, kích thước thật", ...S(113),
    body: `
      ${plate(113)}
      <p class="lede">Một ông già và một cậu bé đập và khiêng đá để làm đường. Quần áo của họ rách, gương mặt quay đi hoặc bị che; ngọn đồi phía sau chắn mất bầu trời.</p>
      <p>Courbet vẽ họ với kích thước thật, trên tấm vải bố cỡ dành cho tranh lịch sử, và đó chính là sự khiêu khích. <b>Chủ nghĩa Hiện thực</b> chỉ vẽ những gì nghệ sĩ có thể thấy: những người bình thường làm công việc bình thường, không lí tưởng hóa họ hay biến họ thành biểu tượng của một đức hạnh. Courbet thấy hai người đàn ông bên vệ đường và nhờ họ làm mẫu trong xưởng của mình. Hai độ tuổi gợi một bản án chung thân: cậu bé sẽ thành ông già.</p>
      <p>Trưng bày tại Salon 1850–51, sau các cuộc cách mạng năm 1848, nó được đọc như một bức tranh chính trị về nghèo đói nông thôn; người bạn xã hội chủ nghĩa của Courbet là Proudhon ca ngợi nó. Bức tranh bị phá hủy năm ${M.STONE.lost} gần Dresden, trong Thế chiến thứ hai; nó được biết đến qua các bức ảnh.</p>
      <p>Trong kì thi: đề tài và quy mô của chủ nghĩa Hiện thực, và cách Salon đón nhận nghệ thuật phá vỡ truyền thống.</p>
      <p>Hình: ${red("ông già và chiếc búa của ông")}, ${blue("cậu bé")}.</p>`,
    fig: "Hai độ tuổi của lao động",
  },
  {
    kicker: '4.1', title: "Nhà ga Saint-Lazare", sub: "Claude Monet: hơi nước, sắt, kính và ánh sáng", ...S(116),
    body: `
      ${plate(116)}
      <p class="lede">Một đoàn tàu tiến vào ga Saint-Lazare ở Paris dưới mái nhà bằng sắt và kính; hơi nước và khói lấp đầy nhà ga và ánh sáng thay đổi xuyên qua đó.</p>
      <p>Monet vẽ khoảng ${M.LAZARE.canvases} bức tranh về nhà ga vào năm ${M.LAZARE.show}, và trưng bày vài bức tại triển lãm <b>Ấn tượng</b> lần thứ ba trong năm đó. Đề tài là đời sống hiện đại (đường sắt, thành phố, tốc độ) và hiệu ứng của ánh sáng và bầu không khí trong một khoảnh khắc: nét cọ nhanh, đứt đoạn, màu đặt cạnh nhau, hơi nước vừa xanh dương và tím vừa xám.</p>
      <p>Các họa sĩ Ấn tượng tự trưng bày, ngoài Salon, và bán qua các nhà buôn tranh: hệ thống nghệ thuật mới mà CED mô tả. Vẽ cùng một đề tài vào những thời điểm khác nhau, một loạt tranh, trở thành phương pháp của Monet.</p>
      <p>Trong kì thi: trường phái Ấn tượng, công nghiệp và thành phố hiện đại; ảnh hưởng của tác phẩm này đối với các nghệ sĩ sau (CED hỏi nó dẫn đến điều gì).</p>
      <p>Hình: ${red("nhà ga bằng sắt và kính")}, ${blue("hơi nước")} bốc lên và đổi thay.</p>`,
    fig: "Hơi nước dưới mái sắt và kính",
  },
  {
    kicker: '4.1', title: "Thung lũng Mexico nhìn từ sườn đồi Santa Isabel", sub: "José María Velasco: phong cảnh của một quốc gia", ...S(118),
    body: `
      ${plate(118)}
      <p class="lede">Từ một sườn đồi phía bắc thành phố, Thung lũng Mexico mở ra: đồng bằng, hồ Texcoco, thành phố Mexico, và nơi chân trời là hai ngọn núi lửa Popocatépetl và Iztaccíhuatl.</p>
      <p>Velasco học tại Academia de San Carlos ở Mexico City dưới sự hướng dẫn của họa sĩ phong cảnh người Ý Eugenio Landesio, và vẽ thung lũng này hết lần này đến lần khác. Các khung cảnh của ông chính xác: địa chất, thực vật và ánh sáng được nghiên cứu như một nhà khoa học (ông cũng là một nhà tự nhiên học), và bày ra như một <b>toàn cảnh</b> rộng lớn từ điểm nhìn cao.</p>
      <p>Sau độc lập và các cuộc chiến tranh của thế kỉ XIX, các bức phong cảnh của Velasco đã trao cho Mexico một hình ảnh về chính nó: thung lũng của kinh đô Aztec và thủ đô của quốc gia hiện đại trong cùng một khung nhìn, lịch sử của nó được viết trên chính mảnh đất. Tác phẩm của ông được trưng bày ở nước ngoài, tại các triển lãm quốc tế, như nghệ thuật của Mexico.</p>
      <p>Trong kì thi: phong cảnh và bản sắc quốc gia (so sánh ${work(109).title}); đào tạo học viện ở châu Mĩ.</p>
      <p>Hình: tầm nhìn dài từ ngọn đồi đến ${red("thành phố")}, bên cạnh ${blue("cái hồ")}.</p>`,
    fig: "Một thung lũng, một thành phố, hai ngọn núi lửa",
  },
  {
    kicker: '4.1', title: "Đêm đầy sao", sub: "Vincent van Gogh: bầu trời đêm nhìn từ nhà thương điên ở Saint-Rémy", ...S(120),
    body: `
      ${plate(120)}
      <p class="lede">Một bầu trời xoáy cuộn, ${M.STARRY.stars} ngôi sao trong những vầng sáng và một vầng trăng lưỡi liềm phía trên một ngôi làng nhỏ; một cây bách vươn lên như ngọn lửa tối ở tiền cảnh.</p>
      <p>Van Gogh vẽ nó vào tháng Sáu năm 1889 tại nhà thương điên Saint-Rémy-de-Provence, nơi ông tự nhập viện. Nó dựa trên khung cảnh từ cửa sổ của ông, nhưng ngôi làng và cây bách được thêm và sắp xếp lại: bức tranh được vẽ ban ngày, từ trí nhớ và trí tưởng tượng.</p>
      <p>Đây là <b>Hậu Ấn tượng</b>: như các họa sĩ Ấn tượng, ông dùng nét cọ lộ rõ và màu thuần, nhưng để diễn tả cảm xúc chứ không ghi lại một hiệu ứng. Nét cọ dày và có nhịp điệu (<b>impasto</b>), và những đường sơn mang chuyển động ngang qua bầu trời. Cây bách, cây của nghĩa địa, nối đất với trời; ngọn tháp chuông gợi nhớ Hà Lan thuở thiếu thời của ông.</p>
      <p>Trong kì thi: sự chuyển từ Ấn tượng sang biểu hiện; phong cách truyền tải cảm xúc như thế nào; so sánh ${work(122).title}.</p>
      <p>Hình: ${red("vòng xoáy, các ngôi sao và vầng trăng")}, ${blue("cây bách và tháp chuông")}.</p>`,
    fig: "Vòng xoáy, các ngôi sao, cây bách",
  },
  {
    kicker: '4.1', title: "Việc chải tóc", sub: "Mary Cassatt: một bản in Nhật được làm ở Paris", ...S(121),
    body: `
      ${plate(121)}
      <p class="lede">Một người phụ nữ, quay lưng về phía chúng ta, vấn tóc trước gương: một khoảnh khắc riêng tư, thường ngày, được vẽ bằng vài nét gọn và những mảng màu phẳng.</p>
      <p>Cassatt, một người Mĩ làm việc cùng các họa sĩ Ấn tượng ở Paris, làm một bộ ${M.CASSATT.set} bản in màu sau khi xem một triển lãm lớn về tranh khắc gỗ <b>ukiyo-e</b> của Nhật tại École des Beaux-Arts năm ${M.CASSATT.show}. Bà mượn màu phẳng, bề mặt hoa văn, những góc nhìn cắt xén và nghiêng, và đề tài đời sống thường ngày của phụ nữ từ chúng.</p>
      <p>Nhưng bà không làm tranh khắc gỗ. Bà dùng kĩ thuật khắc chìm (intaglio) trên các tấm đồng: <b>drypoint</b>, một nét cào thẳng vào tấm bằng kim, và <b>aquatint</b>, một lớp nền nhựa thông giữ mực thành các sắc độ đều; các màu được bôi mực bằng tay lên các tấm. Kết quả là sự hòa quyện riêng của bà giữa hai truyền thống.</p>
      <p>Trong kì thi: <b>Japonisme</b> (ảnh hưởng của nghệ thuật Nhật Bản lên nghệ thuật phương Tây), các kĩ thuật in, nữ nghệ sĩ.</p>
      <p>Hình: ${red("nét drypoint")} trước, rồi đến ${blue("các sắc độ aquatint")}.</p>`,
    fig: "Nét, rồi sắc độ",
  },
  {
    kicker: '4.1', title: "Tiếng thét", sub: "Edvard Munch: nỗi lo âu hiện hình", ...S(122),
    body: `
      ${plate(122)}
      <p class="lede">Trên một cây cầu phía trên vịnh hẹp lúc hoàng hôn, một hình người với gương mặt như sọ người ôm đầu và hét lên; bầu trời và bờ biển uốn quanh nó thành những dải đỏ, cam và xanh. Hai bóng người đi tiếp, không bị ảnh hưởng.</p>
      <p>Munch viết rằng khi đi dạo lúc hoàng hôn, ông cảm thấy một tiếng thét bất tận xuyên qua thiên nhiên. Lan can lao về phía sau theo một đường chéo dốc; thân hình nhân vật chao đảo như các đường nét của cảnh vật, nên tiếng thét dường như lấp đầy mọi thứ. Màu sắc không phải là miêu tả mà là cảm xúc.</p>
      <p>Munch làm nhiều phiên bản (tranh sơn, phấn màu và một bản litô giúp hình ảnh lan rộng); bản này là tempera và bút chì màu trên bìa các-tông, ở Oslo. Nó thuộc về <b>Chủ nghĩa Tượng trưng</b> và báo trước <b>Chủ nghĩa Biểu hiện</b>: nghệ thuật của các trạng thái nội tâm, của nỗi lo âu và sự xa lạ hiện đại, trong những thập kỉ của Freud.</p>
      <p>Trong kì thi: sự biểu hiện và cảm xúc; so sánh ${work(120).title}; việc tái tạo một hình ảnh trong các bản in.</p>
      <p>Hình: ${red("hình người đang hét")}, ${blue("các dải của bầu trời")} chuyển động quanh nó.</p>`,
    fig: "Tiếng thét trên bầu trời",
  },
  {
    kicker: '4.1', title: "Chúng ta từ đâu đến? Chúng ta là ai? Chúng ta đi về đâu?", sub: "Paul Gauguin: một câu hỏi cỡ bức tranh tường, vẽ ở Tahiti", ...S(123),
    body: `
      ${plate(123)}
      <p class="lede">A frieze about ${(M.GAUGUIN.w / 100).toFixed(1)} m long: Tahitian figures in a landscape, to be read from right to left, from a sleeping baby, through a figure reaching for fruit at the centre, to an old woman near death at the left.</p>
      <p>Gauguin left France for Tahiti looking for what he imagined as a purer, “primitive” life outside Europe. He painted this as his testament, saying he meant to die after it (he later wrote of attempting suicide). An idol stands at the back, the “Beyond”; the title is written in a yellow corner, as on a worn fresco.</p>
      <p>Style: flat areas of strong, unnatural colour, outlines, simplified forms (<b>Synthetism</b>), meant to carry ideas, not to record a scene: Post-Impressionism moving toward Symbolism. Its context is colonial: French Polynesia was a French colony, and Gauguin’s vision of it was a European fantasy, a point scholars now stress.</p>
      <p>On the exam: Post-Impressionism and colonialism; reading a large narrative composition.</p>
      <p>The figure: ${red("đọc từ phải sang trái")}, past ${blue("thần tượng")}.</p>`,
    fig: "Sinh, sống, chết, từ phải sang trái",
  },
  {
    kicker: '4.1', title: "Núi Sainte-Victoire", sub: "Paul Cézanne: một phong cảnh dựng từ màu sắc", ...S(125),
    body: `
      ${plate(125)}
      <p class="lede">Ngọn núi gần Aix-en-Provence, quê hương của Cézanne, mà ông vẽ hơn ${M.CEZANNE.times} lần bằng sơn dầu và màu nước. Trong khung cảnh muộn này, thung lũng bên dưới là một bức khảm các mảng màu.</p>
      <p>Cézanne muốn biến Ấn tượng thành “một thứ vững chắc và bền lâu, như nghệ thuật của các bảo tàng.” Ông dựng phong cảnh từ các nét ngắn song song đặt xuống thành các <b>mặt phẳng</b> màu, ấm và lạnh, tiến lên và lùi xuống để tạo chiều sâu mà không cần đường nét hay phối cảnh truyền thống. Gần và xa được gắn vào bề mặt phẳng của tấm toan.</p>
      <p>Trong một bức thư năm 1904, ông khuyên nên xử lí thiên nhiên “bằng hình trụ, hình cầu, hình nón.” Picasso và Braque lấy các mặt phẳng và nhiều điểm nhìn của ông làm điểm xuất phát cho <b>Chủ nghĩa Lập thể</b>: Cézanne thường được gọi là chiếc cầu nối từ thế kỉ XIX đến nghệ thuật hiện đại.</p>
      <p>Trong kì thi: Hậu Ấn tượng và ảnh hưởng của nó lên Chủ nghĩa Lập thể (so sánh ${work(126).title} và ${work(130).title}).</p>
      <p>Hình đặt xuống ${blue("các mảng màu")}, rồi ${red("ngọn núi")}.</p>`,
    fig: "Các mặt phẳng màu, rồi ngọn núi",
  },
  {
    kicker: '4.1', title: "Les Demoiselles d’Avignon", sub: "Pablo Picasso: bức tranh phá vỡ bức tranh", ...S(126),
    body: `
      ${plate(126)}
      <p class="lede">${M.DEMOISELLES.figures} phụ nữ khỏa thân trong một nhà thổ (tiêu đề nhắc đến một con phố ở Barcelona) đối diện người xem trên một tấm toan khoảng ${(M.DEMOISELLES.w / 100).toFixed(1)} m vuông. Thân thể họ bị vỡ thành những mặt phẳng sắc, phẳng; không gian bị đập vỡ.</p>
      <p>Picasso bỏ phối cảnh một điểm tụ và cách tạo khối: nhân vật ngồi xổm cho thấy cả lưng và mặt cùng lúc. Gương mặt của ba người ở bên trái và giữa gợi nhớ tượng <b>Iberia</b> cổ đại; hai người bên phải có gương mặt như mặt nạ châu Phi, mà Picasso đã thấy ở bảo tàng dân tộc học Trocadéro ở Paris.</p>
      <p>Bức tranh làm chấn động cả bạn bè ông; nó không được trưng bày công khai cho đến năm ${M.DEMOISELLES.shown}. Đó là một bước tiến tới <b>Chủ nghĩa Lập thể</b> và là trường hợp then chốt của chủ đề CED về các nghệ sĩ chịu ảnh hưởng khi tiếp xúc với các nền văn hóa khác qua chủ nghĩa thực dân: các vật phẩm châu Phi đến Paris như chiến lợi phẩm thuộc địa, và Picasso trân trọng chúng vì hình thức và sức mạnh, không phải vì ý nghĩa của những người làm ra chúng.</p>
      <p>Trong kì thi: khởi đầu của Chủ nghĩa Lập thể (từ Cézanne), chủ nghĩa nguyên thủy và sự chiếm dụng, cái nhìn.</p>
      <p>Hình: ${red("những gương mặt như mặt nạ")}, ${blue("những gương mặt Iberia")}, trên các mặt phẳng dịch chuyển.</p>`,
    fig: "Năm nhân vật, vỡ thành các mặt phẳng",
  },
  {
    kicker: '4.1', title: "Nụ hôn (Klimt)", sub: "Gustav Klimt: vàng lá ở Vienna", ...S(128),
    body: `
      ${plate(128)}
      <p class="lede">Một cặp đôi ôm nhau ở mép đồng cỏ đầy hoa, bọc trong một chiếc áo choàng vàng, trên tấm toan vuông cạnh ${M.KLIMT.cm} cm; phía sau họ là một nền vàng.</p>
      <p>Hai thân hình gần như tan vào hoa văn: áo choàng của người đàn ông mang các <b>hình chữ nhật</b> đen trắng, của người phụ nữ mang các <b>hình tròn</b> và hoa. Chỉ có mặt, tay và chân được tạo khối. Klimt dùng <b>vàng lá</b> thật, gợi nhớ nền vàng của các bức tranh khảm Byzantine mà ông đã thấy ở Ravenna, và nghề khắc vàng của cha ông.</p>
      <p>Klimt dẫn đầu <b>Vienna Secession</b>, nhóm nghệ sĩ tách khỏi học viện (“Mỗi thời đại có nghệ thuật của nó, nghệ thuật có tự do của nó” là phương châm). Nhà nước Áo mua bức tranh năm 1908, trước khi nó hoàn thành. Nó thuộc về mặt trang trí, Tượng trưng của chủ nghĩa hiện đại, <b>Art Nouveau</b> của Vienna.</p>
      <p>Trong kì thi: so sánh nó với ${work(129).title} của Brancusi, làm trong cùng những năm: hai hình ảnh rất khác nhau về một cặp đôi hòa làm một.</p>
      <p>Hình: ${red("các hình chữ nhật của anh")}, ${blue("các hình tròn của cô")}, trên nền vàng.</p>`,
    fig: "Hình chữ nhật và hình tròn",
  },
  {
    kicker: '4.1', title: "Người Bồ Đào Nha", sub: "Georges Braque: Chủ nghĩa Lập thể phân tích, và những con chữ in khuôn", ...S(130),
    body: `
      ${plate(130)}
      <p class="lede">Một nghệ sĩ guitar người Bồ Đào Nha trong một quán bar ở Le Havre, vỡ thành những mặt phẳng nhỏ, chồng lên nhau, trong mờ màu nâu và xám, khiến nhân vật và nền hòa thành một bề mặt lung linh.</p>
      <p>Đây là <b>Chủ nghĩa Lập thể phân tích</b>, do Braque và Picasso cùng phát triển bên nhau năm 1909–1912: chủ thể được phân tích thành các mặt nhìn từ nhiều điểm cùng lúc; màu sắc được giảm bớt để cấu trúc lộ ra. Vẫn có thể tìm thấy một kim tự tháp các mặt phẳng, lỗ thoát âm của cây đàn và vài sợi dây.</p>
      <p>Braque in khuôn các chữ cái và con số lên đó (“D BAL” ở trên cùng, các con số ở dưới): những kí hiệu phẳng nằm trên bề mặt tranh trong khi mọi thứ khác như lùi sâu. Chúng nằm trong số những chữ in khuôn đầu tiên trong một bức tranh, một kĩ thuật thương mại hướng tới cắt dán và tới bức tranh như một vật thể, không phải một khung cửa sổ.</p>
      <p>Trong kì thi: Chủ nghĩa Lập thể và món nợ của nó với Cézanne; các chữ cái thay đổi không gian bức tranh như thế nào; so sánh ${work(126).title}.</p>
      <p>Hình: lưới các mặt phẳng, ${blue("kim tự tháp của nghệ sĩ guitar")}, và ${red("những chữ in khuôn")}.</p>`,
    fig: "Các mặt phẳng, và chữ ở trên",
  },
  {
    kicker: '4.1', title: "Cá vàng", sub: "Henri Matisse: bốn con cá đỏ và các màu bổ sung của chúng", ...S(131),
    body: `
      ${plate(131)}
      <p class="lede">${M.GOLDFISH.fish} con cá vàng màu đỏ cam bơi vòng trong một bể thủy tinh trên chiếc bàn tròn nhỏ, xung quanh là cây cối và hoa.</p>
      <p>Matisse đặt các màu bổ sung cạnh nhau: những con cá đỏ cam bên cạnh các sắc xanh của lá, khiến mỗi màu trông rực hơn. Không gian cố ý không nhất quán: mặt bàn được nhìn từ trên xuống, nghiêng về phía chúng ta, trong khi bể và cá được nhìn từ bên cạnh. Những con cá được thấy hai lần, qua lớp kính và phản chiếu trên mặt nước.</p>
      <p>Matisse, người đứng đầu nhóm <b>Fauves</b> (“thú hoang,” vì màu sắc của họ), muốn một nghệ thuật của sự cân bằng và bình lặng. Ông vẽ nó năm 1912, sau chuyến lưu lại Tangier, Morocco; cá vàng, biểu tượng của sự thư nhàn và chiêm nghiệm, xuất hiện trong nhiều tác phẩm của ông những năm này. Nhà sưu tập người Nga Sergei Shchukin đã mua nó; nó hiện ở Moscow.</p>
      <p>Trong kì thi: màu sắc như sự biểu hiện; nhiều điểm nhìn và sự làm phẳng (so sánh Cézanne); vai trò của các nhà sưu tập.</p>
      <p>Hình: ${red("những con cá")}, ${blue("mặt bàn và cây cối")}.</p>`,
    fig: "Cá nhìn từ bên cạnh, bàn nhìn từ trên xuống",
  },
  {
    kicker: '4.1', title: "Ngẫu hứng 28 (bản thứ hai)", sub: "Vassily Kandinsky: màu sắc như âm nhạc", ...S(132),
    body: `
      ${plate(132)}
      <p class="lede">Những đường đen và các vệt màu bùng nổ trên nền trắng, với dấu vết của sự vật (đại bác, thuyền, nhân vật) ở ranh giới của sự nhận ra: một trong những bức tranh đầu tiên tiến tới <b>trừu tượng</b> hoàn toàn.</p>
      <p>Kandinsky, một người Nga ở Munich, đặt tên các tác phẩm của mình như âm nhạc: <b>Improvisations</b> (Ngẫu hứng) là tự phát, từ cảm xúc bên trong; Impressions (Ấn tượng) đến từ thiên nhiên; Compositions (Bố cục) là có kế hoạch. Trong cuốn sách <i>Về cái tinh thần trong nghệ thuật</i> (đề năm 1912), ông lập luận rằng màu sắc và hình thức tác động trực tiếp lên tâm hồn, như âm thanh: vàng thì ồn ào, xanh thì sâu.</p>
      <p>CED nêu chủ nghĩa trừu tượng trong các trào lưu của chủ nghĩa hiện đại. Với Kandinsky, đó là một mục tiêu tinh thần: giải phóng hội họa khỏi thế giới vật chất. Ông là người sáng lập nhóm <b>Der Blaue Reiter</b> (Kị sĩ xanh). Một số học giả đọc hai nửa của nó như thảm họa và hi vọng, một ngày tận thế và một sự đổi mới.</p>
      <p>Trong kì thi: chủ nghĩa trừu tượng và các lí thuyết tinh thần và âm nhạc của nó; so sánh ${work(136).title}.</p>
      <p>Hình: ${red("những màu ấm")} và ${blue("những màu lạnh")}, nhấp nháy như các nốt nhạc.</p>`,
    fig: "Những nốt màu",
  },
  {
    kicker: '4.1', title: "Chân dung tự họa trong vai người lính", sub: "Ernst Ludwig Kirchner: vết thương của chiến tranh", ...S(133),
    body: `
      ${plate(133)}
      <p class="lede">Kirchner vẽ mình trong quân phục, mắt trống rỗng, giơ lên cái cổ tay bị cụt đang chảy máu của bàn tay phải, bàn tay vẽ của ông. Phía sau ông là một người mẫu khỏa thân và một tấm toan.</p>
      <p>Ông chưa bao giờ mất bàn tay. Ông tình nguyện nhập ngũ năm 1915 và suy sụp trong khi huấn luyện; việc cắt cụt là một phép ẩn dụ: chiến tranh đã cắt đứt khả năng vẽ của ông, sức sáng tạo, bản lĩnh đàn ông của ông. Người mẫu và tấm toan trắng là những gì ông không còn với tới được.</p>
      <p>Kirchner là người sáng lập <b>Die Brücke</b> (Cây cầu), nhóm <b>Biểu hiện Đức</b> thành lập ở Dresden năm 1905. Phong cách: màu sắc gắt, phi tự nhiên, hình khối dẹt và góc cạnh, cơ thể méo mó, chịu ảnh hưởng của nghệ thuật châu Phi và châu Đại Dương và của tranh khắc gỗ Đức. Ở đây phong cách mang theo chấn thương.</p>
      <p>Trong kì thi: Chủ nghĩa Biểu hiện và Thế chiến thứ nhất; nghệ thuật như một phản ứng với chiến tranh (so sánh ${work(134).title}).</p>
      <p>Hình: ${blue("quân phục")}, ${red("bàn tay bị cụt")}.</p>`,
    fig: "Bàn tay vẽ, đã mất",
  },
  {
    kicker: '4.1', title: "Bố cục với đỏ, xanh lam và vàng", sub: "Piet Mondrian: một lưới cho sự hài hòa phổ quát", ...S(136),
    body: `
      ${plate(136)}
      <p class="lede">Một hình vuông đỏ lớn ở phía trên bên phải, một hình vuông xanh nhỏ ở phía dưới bên trái, một mảng vàng mảnh ở phía dưới bên phải, các mảng trắng, và các đường đen có độ dày khác nhau: không có gì khác.</p>
      <p>Mondrian giản lược hội họa về các yếu tố của nó: đường thẳng, góc vuông, ba màu cơ bản và các không-màu trắng, xám và đen. Sự cân bằng đến từ <b>sự bất đối xứng</b>: trọng lượng của mảng đỏ lớn được đáp lại bằng mảng xanh và vàng nhỏ, đậm, và bằng các đường kẻ.</p>
      <p>Ông gọi nó là <b>Tân Tạo hình (Neo-Plasticism)</b> và thuộc phong trào <b>De Stijl</b> của Hà Lan, thành lập năm 1917. Chịu ảnh hưởng của Thông thiên học, ông tin rằng những quan hệ thuần túy như vậy có thể biểu đạt sự hài hòa phổ quát nằm dưới bề ngoài, và nghệ thuật như vậy hướng tới một xã hội hài hòa. Chiếc lưới của nó lan sang kiến trúc, đồ nội thất và thiết kế đồ họa.</p>
      <p>Trong kì thi: chủ nghĩa trừu tượng; so sánh ${work(132).title} (tự phát) với tác phẩm này (chính xác).</p>
      <p>Hình vẽ các đường kẻ, rồi ${red("màu đỏ")} và ${blue("màu xanh")} (và màu vàng, bằng màu xám).</p>`,
    fig: "Các đường kẻ, rồi các màu",
  },
  {
    kicker: '4.1', title: "Rừng rậm", sub: "Wifredo Lam: một chủ nghĩa hiện đại Afro-Cuba", ...S(142),
    body: `
      ${plate(142)}
      <p class="lede">Những thân mía cao, và giữa chúng là các nhân vật có gương mặt như mặt nạ, tay chân dài và thân hình của cây cối và thú vật, chen chúc sát nhau.</p>
      <p>Lam, một người Cuba gốc Hoa, châu Phi và châu Âu, làm việc ở Paris cùng Picasso và các họa sĩ Siêu thực, rồi trở về Cuba năm 1941. Ông dùng sự phân mảnh của Lập thể và các hình lai của Siêu thực để vẽ văn hóa Afro-Cuba từ bên trong: các nhân vật gợi các <b>orisha</b> của đạo Santería, và cây mía là cây trồng của các đồn điền thuộc địa nơi những người châu Phi bị bắt làm nô lệ phải lao động.</p>
      <p>Trong khi Picasso mượn mặt nạ châu Phi như những hình thức, Lam nhận chúng là di sản của chính mình, một lời đáp lại <b>chủ nghĩa nguyên thủy</b>; ông nói muốn vẽ bi kịch của đất nước mình. Nó được vẽ bằng gouache trên giấy, sau đó dán lên toan; MoMA mua nó năm 1945.</p>
      <p>Trong kì thi: tương tác văn hóa (so sánh ${work(126).title}); chủ nghĩa thực dân và di sản của nó; chủ nghĩa hiện đại bên ngoài châu Âu.</p>
      <p>Hình: ${blue("cây mía")}, và ${red("những nhân vật có gương mặt như mặt nạ")} trong đó.</p>`,
    fig: "Các nhân vật trong rừng mía",
  },
  {
    kicker: '4.1', title: "Ngôi nhà ở hạt New Castle", sub: "Venturi, Rauch và Scott Brown: một ngôi nhà hậu hiện đại", ...S(152),
    body: `
      ${plate(152)}
      <p class="lede">Một ngôi nhà trong rừng Delaware cho một gia đình ba người rất mê ngắm chim: một đầu hồi rộng lợp ván, và phía trước là một tấm màn phẳng khoét các vòm, đặt cách xa ngôi nhà như một tấm biển.</p>
      <p>Tấm màn không có chức năng kết cấu: nó là một mặt tiền gắn thêm, một biểu tượng của “ngôi nhà” và của lịch sử, mà Venturi truy nguồn từ Baroque Áo. Ở phía sau là những cột thấp lùn, như hoạt hình; bên trong, một phòng âm nhạc có vòm với đàn organ và các vòm cuốn được vẽ. Các cửa sổ lớn mở phòng ăn sáng ra phía lũ chim. Khung gỗ và vữa, không phải thép và kính.</p>
      <p>Đây là <b>chủ nghĩa hậu hiện đại</b>, mà CED nói là đã thách thức Phong cách Quốc tế. Venturi đáp lại câu “ít hơn là nhiều hơn” của Mies bằng “ít hơn là nhàm chán” (trong cuốn sách <i>Tính phức tạp và mâu thuẫn trong kiến trúc</i>, 1966); cùng Denise Scott Brown, ông chủ trương trang trí, biểu tượng, sự dí dỏm và cảnh quan bình thường của nước Mĩ.</p>
      <p>Trong kì thi: chủ nghĩa hậu hiện đại đối lập chủ nghĩa hiện đại (so sánh ${work(146).title} và ${work(135).title}); sự tham chiếu lịch sử được dùng với tính mỉa mai.</p>
      <p>Hình: ${blue("ngôi nhà đầu hồi")}, và ${red("tấm màn có vòm")} trượt khỏi mặt tiền của nó.</p>`,
    fig: "Một mặt tiền, đặt cách xa ngôi nhà",
  },
  // ---------- 4.2 ----------
  {
    kicker: '4.2', title: "Y no hai remedio (Và chẳng còn cách nào cứu vãn)", sub: "Francisco de Goya, Những thảm họa của chiến tranh, bản 15", ...S(106),
    body: `
      ${plate(106)}
      <p class="lede">Một người đàn ông bị trói vào cột, bị bịt mắt, đối diện các khẩu súng trường của đội xử bắn, nòng súng thò vào từ mép phải; phía sau ông, những người khác chờ đến lượt; một thi thể nằm dưới chân ông.</p>
      <p>Quân đội của Napoleon xâm lược Tây Ban Nha năm 1808, và Chiến tranh Bán đảo gây ra những hành động tàn bạo ở cả hai phía. Goya, họa sĩ cung đình của vua Tây Ban Nha, ghi lại chúng trong một loạt bản in, <b>Los Desastres de la Guerra</b>, làm từ 1810 đến những năm 1820. Những người lính không có mặt; nạn nhân là một cá nhân. Các tiêu đề là những lời bình cay đắng: “và chẳng còn cách nào cứu vãn.”</p>
      <p>Ông dùng <b>khắc axit (etching)</b> (các đường được ăn mòn vào tấm đồng bằng acid), drypoint, burin và đánh bóng: nghệ thuật in, một chất liệu cho nhiều bản. Nhưng loạt tranh quá nguy hiểm để xuất bản: nó chỉ xuất hiện năm ${M.GOYA.published}, ${M.GOYA.published - M.GOYA.died} năm sau khi ông qua đời, trong một ấn bản gồm ${M.GOYA.plates} bản.</p>
      <p>Trong kì thi: mục đích và đối tượng (một tác phẩm làm để làm chứng, không được xuất bản trong nhiều thập kỉ); so sánh với bức tranh sơn dầu của Goya <i>Ngày mùng Ba tháng Năm, 1808</i>.</p>
      <p>Hình: ${red("nạn nhân")}, và ${blue("những khẩu súng trường")} chĩa vào từ mép tranh.</p>`,
    fig: "Súng trường từ mép tranh",
  },
  {
    kicker: '4.2', title: "Khúc sông Oxbow", sub: "Thomas Cole: miền hoang dã và vùng đất đã định cư", ...S(109),
    body: `
      ${plate(109)}
      <p class="lede">Từ núi Holyoke ở Massachusetts, sau một cơn giông: ở bên trái, rừng hoang và một cái cây bị sét đánh dưới những đám mây bão; ở bên phải, một thung lũng đầy nắng với các trang trại quanh một khúc uốn lớn của sông Connecticut, khúc oxbow.</p>
      <p>Một đường chéo chia tấm toan giữa <b>miền hoang dã</b> và <b>đất canh tác</b>. Cole vẽ mình ở phía dưới, một dáng nhỏ bên giá vẽ, nhìn ra chúng ta. Quy mô và kịch tính của thiên nhiên, cơn bão đang đi qua, là <b>cái hùng vĩ (sublime)</b> của Chủ nghĩa Lãng mạn; thung lũng yên bình là thể điền viên.</p>
      <p>Cole sáng lập <b>Trường phái sông Hudson (Hudson River School)</b>, phong trào phong cảnh đầu tiên của Mĩ. Ông vẽ bức này để trưng bày tại National Academy of Design ở New York, một tác phẩm trình diễn lớn để chứng tỏ mình với công chúng. Một số học giả đọc sườn đồi đã được phát quang ở phía xa như các chữ cái Hebrew (“Noah,” hoặc ngược lại, “Đấng Toàn Năng”), khiến mảnh đất thành một văn bản thiêng liêng; cách đọc đó còn bị tranh luận. Bức tranh là lời ca ngợi tiến bộ của Mĩ hay một cảnh báo về nó? Cả hai cách đọc đều được đưa ra.</p>
      <p>Trong kì thi: phong cảnh và bản sắc quốc gia; Chủ nghĩa Lãng mạn ở Mĩ; so sánh ${work(118).title}.</p>
      <p>Hình: ${blue("miền hoang dã và cơn bão")}, ${red("khúc sông oxbow và các trang trại")}.</p>`,
    fig: "Một bên hoang dã, một bên đã định cư",
  },
  {
    kicker: '4.2', title: "Con tàu nô lệ", sub: "J. M. W. Turner: một cơn bão và một tội ác", ...S(111),
    body: `
      ${plate(111)}
      <p class="lede">Một con tàu giong buồm vào cơn bão dưới hoàng hôn đỏ như máu; ở tiền cảnh, giữa biển cuộn sóng, những cẳng chân và bàn tay bị xiềng chìm xuống trong khi cá và chim vây lại.</p>
      <p>Turner nhớ lại vụ thảm sát trên tàu <b>Zong</b> năm ${M.ZONG.year}, khi thuyền trưởng một con tàu nô lệ của Anh ném khoảng ${M.ZONG.dead} người châu Phi ốm yếu và sắp chết xuống biển để chủ tàu có thể đòi tiền bảo hiểm. Bức tranh được trưng bày tại Royal Academy năm ${M.ZONG.ra}, khi Hội nghị Chống Chế độ Nô lệ Thế giới họp ở London: Anh đã bãi bỏ chế độ nô lệ ở các thuộc địa của mình, nhưng việc buôn bán vẫn tiếp diễn ở nơi khác.</p>
      <p>Phong cách của Turner là Lãng mạn và gần như trừu tượng: màu sắc và ánh sáng hòa tan các hình khối thành một xoáy lốc, sức mạnh <b>hùng vĩ (sublime)</b> của thiên nhiên phản chiếu sự tàn ác của con người. Giới phê bình chia rẽ; nhà phê bình John Ruskin sở hữu bức tranh và viết về nó với sự ngưỡng mộ.</p>
      <p>Trong kì thi: nghệ thuật có mục đích đạo đức và chính trị; cái hùng vĩ; cách xử lí phóng khoáng, biểu cảm định hình ý nghĩa như thế nào.</p>
      <p>Hình: ${blue("con tàu")} tiếp tục giong buồm, ${red("những người chết đuối")} giữa những con sóng.</p>`,
    fig: "Con tàu tiếp tục giong buồm",
  },
  {
    kicker: '4.2', title: "Olympia", sub: "Édouard Manet: một nàng Venus nhìn lại", ...S(115),
    body: `
      ${plate(115)}
      <p class="lede">Một người phụ nữ khỏa thân nằm trên giường và nhìn thẳng vào chúng ta. Một thị nữ mang đến cho nàng một bó hoa, từ một vị khách; một con mèo đen cong lưng ở chân nàng.</p>
      <p>Manet lấy tư thế từ bức <i>Venus xứ Urbino</i> của Titian (${M.OLYMPIA.titian}), nhưng biến nữ thần thành một kỹ nữ Paris hiện đại: cái tên Olympia là tên thường gặp của gái điếm, và chiếc dép, dải ruy băng, vòng tay và hoa lan của nàng là thời trang. Con chó ngủ của Titian, dấu hiệu của lòng chung thủy, trở thành một con mèo cảnh giác. Người mẫu là Victorine Meurent; thị nữ do một người phụ nữ tên Laure đóng.</p>
      <p>Ánh sáng phẳng, gắt, ít tạo khối, đường viền cứng và ánh nhìn thẳng thừng, đối đầu: tại Salon năm ${M.OLYMPIA.salon}, giới phê bình và đám đông phẫn nộ, và lính canh phải bảo vệ bức tranh. Người xem được đặt vào vai vị khách. Các học giả từ đó đã đặt câu hỏi về thị nữ, một phụ nữ da đen bị giao vai người hầu, như một phần ý nghĩa của bức tranh.</p>
      <p>Trong kì thi: công chúng thù địch với nghệ thuật phá vỡ truyền thống; sự chiếm dụng một bậc thầy xưa; cái nhìn.</p>
      <p>Hình: ${red("ánh nhìn của Olympia")} bước ra khỏi bức tranh, ${blue("người thị nữ")} ở phía sau.</p>`,
    fig: "Ánh nhìn hướng ra chúng ta",
  },
  {
    kicker: '4.2', title: "Những công dân Calais", sub: "Auguste Rodin: sáu người đàn ông, ngang tầm với chúng ta", ...S(119),
    body: `
      ${plate(119)}
      <p class="lede">Năm ${M.BURGHERS.siege}, trong Chiến tranh Trăm Năm, Vua Edward III của Anh đề nghị tha cho thành Calais bị vây hãm nếu sáu công dân hàng đầu của nó tự nộp mình để chịu chết. Sáu người tình nguyện; lời cầu xin của hoàng hậu đã cứu họ.</p>
      <p>Thành phố đặt làm một đài tưởng niệm vào năm ${M.BURGHERS.asked}, mong đợi một nhân vật anh hùng duy nhất. Rodin làm ${M.BURGHERS.men} người đàn ông bằng đồng, lớn hơn người thật, mỗi người đơn độc với nỗi sợ và quyết tâm của mình, chân trần, mặc áo vải thô, dây thừng quanh cổ, chìa khóa thành phố nằm trong tay một người. Cơ thể họ thô ráp, tay và chân được làm to ra, bề mặt được tạo khối với dấu vết của đất sét.</p>
      <p>Rodin muốn đặt họ ngang mặt đất, để người qua đường gặp họ như những người ngang hàng. Thành phố khánh thành chúng năm ${M.BURGHERS.unveiled} trên một bệ cao. Tác phẩm cho thấy bên đặt hàng và nghệ sĩ kéo về hai hướng khác nhau về một đài tưởng niệm công cộng và công chúng của nó.</p>
      <p>Trong kì thi: mục đích, bên đặt hàng và công chúng; một đài tưởng niệm bác bỏ quy ước anh hùng.</p>
      <p>Hình: ${red("sáu công dân")} ở ngang mặt đường, rồi được nâng lên trên ${blue("cái bệ")}.</p>`,
    fig: "Sáu người đàn ông, được nâng lên và đặt xuống",
  },
  {
    kicker: '4.2', title: "Tờ tưởng niệm Karl Liebknecht", sub: "Käthe Kollwitz: lễ tang trong một bản khắc gỗ", ...S(134),
    body: `
      ${plate(134)}
      <p class="lede">Những người lao động cúi xuống bên thi thể Karl Liebknecht, một lãnh đạo phong trào Cộng sản Spartacist của Đức, bị sát hại ở Berlin vào tháng Giêng ${M.KOLLWITZ.murdered}.</p>
      <p>Gia đình ông nhờ Kollwitz vẽ ông; bà phác họa ông trong nhà xác. Bà không phải người cộng sản, nhưng bà đồng cảm với những người lao động thương tiếc ông. Sau khi thử khắc axit và litô, bà cắt hình ảnh này thành một <b>bản khắc gỗ</b>, một bản in nổi: mọi thứ in ra màu đen được để lại, mọi thứ trắng bị cắt đi, tạo nên những hình khối gắt, khoét sâu. Dòng chữ khắc đại ý là: “Người sống gửi người chết. Tưởng nhớ ngày 15 tháng Giêng 1919.”</p>
      <p>Bố cục gợi nhớ cảnh Than khóc trên thi thể Chúa Kitô, được thế tục hóa: một liệt sĩ được nhân dân thương tiếc. Bản in có thể đến với nhiều người với giá rẻ; Kollwitz làm nghệ thuật cho giai cấp lao động và về nỗi đau buồn, chiến tranh và nghèo đói.</p>
      <p>Trong kì thi: mục đích và đối tượng; nghệ thuật in và phát hành đại chúng; so sánh ${work(133).title}.</p>
      <p>Hình: ${red("Liebknecht")}, và ${blue("những người đưa tang")} lần lượt cúi xuống bên ông.</p>`,
    fig: "Những người đưa tang cúi xuống",
  },
  {
    kicker: '4.2', title: "Villa Savoye", sub: "Le Corbusier: một cỗ máy để ở", ...S(135),
    body: `
      ${plate(135)}
      <p class="lede">Một chiếc hộp trắng trên những cột mảnh giữa đồng cỏ ngoài Paris, một ngôi nhà cuối tuần của gia đình Savoye, thiết kế để thể hiện <b>Năm điểm của Một nền Kiến trúc Mới</b> của Le Corbusier.</p>
      <ol>${M.FIVE.map(p => `<li><b>${p}</b></li>`).join('')}</ol>
      <p><b>Pilotis</b> (những cột bê tông cốt thép) nâng ngôi nhà khỏi mặt đất; vì khung chịu trọng lượng, tường có thể đặt ở bất cứ đâu (<b>mặt bằng tự do</b>) và mặt tiền không còn là kết cấu (<b>mặt tiền tự do</b>), nên một <b>cửa sổ băng dài</b> có thể chạy vòng quanh; và mái bằng trở thành một <b>khu vườn</b>. Tầng trệt kính cong theo vòng quay đầu của một chiếc ô tô, chạy dưới ngôi nhà; một con dốc dẫn lên qua đó.</p>
      <p>Le Corbusier gọi một ngôi nhà là “một cỗ máy để ở.” Biệt thự là tác phẩm then chốt của <b>Phong cách Quốc tế</b>, làm cho những thân chủ giàu có nhưng được xem như mẫu hình cho thế giới hiện đại. Nó dột nặng, và gia đình đã phàn nàn.</p>
      <p>Trong kì thi: các vật liệu mới của kiến trúc hiện đại và mục đích của nó; so sánh ${work(139).title} và ${work(152).title}.</p>
      <p>Hình dựng năm điểm từng điểm một: ${red("các cột pilotis")}, chiếc hộp, ${blue("cửa sổ băng dài")}, vườn trên mái.</p>`,
    fig: "Năm điểm, từng điểm một",
  },
  {
    kicker: '4.2', title: "Hình minh họa từ Những kết quả của Kế hoạch Năm năm lần thứ nhất", sub: "Varvara Stepanova: ảnh ghép cho nhà nước", ...S(137),
    body: `
      ${plate(137)}
      <p class="lede">Một trang từ cuốn sách tuyên truyền của Liên Xô: những bức ảnh được cắt ra và ghép lại, chân dung Lenin ở trên, đám đông và nhà máy ở dưới, đặt trên các đường chéo mạnh.</p>
      <p>Kế hoạch Năm năm lần thứ nhất của Stalin (${M.PLAN.from}–${M.PLAN.to}) ép Liên Xô vào công nghiệp nặng và nông trại tập thể, với cái giá khủng khiếp về nhân mạng. Cuốn sách báo cáo kết quả của kế hoạch. <b>Dựng ảnh ghép (photomontage)</b> ghép các mảnh ảnh thành một hình duy nhất: nó mượn uy tín của máy ảnh để cho thấy điều mà không một bức ảnh đơn lẻ nào làm được, một dân tộc, vị lãnh tụ sáng lập và Kế hoạch như một thể thống nhất.</p>
      <p>Stepanova là một nghệ sĩ hàng đầu của <b>chủ nghĩa Kiến tạo (Constructivism)</b>: các nghệ sĩ Nga bác bỏ nghệ thuật vì nghệ thuật để chuyển sang thiết kế phục vụ một xã hội mới (áp phích, sách, vải, sân khấu). Ở đây, sự phục vụ ấy trở thành tuyên truyền dưới một chế độ độc tài sắp chỉ cho phép Hiện thực xã hội chủ nghĩa.</p>
      <p>Trong kì thi: nghệ thuật phục vụ nhà nước; phương tiện mới (nhiếp ảnh và in ấn); mục đích và công chúng.</p>
      <p>Hình trượt các bức ảnh đã cắt vào: ${red("Lenin")}, ${blue("công nhân và nhà máy")}.</p>`,
    fig: "Những bức ảnh cắt, đặt theo đường chéo",
  },
  {
    kicker: '4.2', title: "Đồ vật (Le Déjeuner en fourrure)", sub: "Meret Oppenheim: chiếc tách trà phủ lông thú", ...S(138),
    body: `
      ${plate(138)}
      <p class="lede">Một chiếc tách trà, đĩa lót và thìa mua ở một cửa hàng Paris, phủ lông của một con linh dương Trung Quốc. Hãy hình dung việc uống từ nó.</p>
      <p>Chuyện kể rằng khi Oppenheim đeo một chiếc vòng tay bọc lông ở quán cà phê, Picasso nói với bà rằng có thể bọc lông bất cứ thứ gì, “kể cả cái tách và đĩa này.” Bà làm vật này cho một triển lãm <b>Siêu thực</b> năm 1936; André Breton đặt tên cho nó, “Bữa trưa trong lớp lông thú”, gợi nhớ <i>Le Déjeuner sur l’herbe</i> của Manet và cuốn tiểu thuyết <i>Venus trong lớp lông thú</i>.</p>
      <p>Tác phẩm ghép những thứ không thuộc về nhau, như Siêu thực vẫn làm, để gây bất an: chiếc tách, một vật gia dụng, lịch sự, trở nên thú tính và gợi cảm. Nó thường được đọc theo Freud và tính dục; Oppenheim, một phụ nữ trẻ trong phong trào do đàn ông dẫn dắt, đã chống lại việc bị thu gọn thành một nàng thơ. MoMA mua nó trong cùng năm.</p>
      <p>Trong kì thi: Chủ nghĩa Siêu thực; vật tìm được; phản ứng của công chúng; so sánh ${work(144).title}.</p>
      <p>Hình: ${blue("chiếc tách, đĩa lót và thìa")}, và ${red("lớp lông")} phủ lên chúng.</p>`,
    fig: "Lông thú phủ lên đồ sứ",
  },
  {
    kicker: '4.2', title: "Loạt Di cư, Tấm 49", sub: "Jacob Lawrence: Cuộc Đại di cư trong sáu mươi bức tranh", ...S(141),
    body: `
      ${plate(141)}
      <p class="lede">Trong tấm số ${M.MIGRATION.n}, một sợi dây thừng chia đôi một phòng ăn: một bên là thực khách da trắng, bên kia là người da đen. Chú thích: họ thấy ở miền Bắc cũng có phân biệt đối xử, dù khác với những gì họ từng biết ở miền Nam.</p>
      <p>Lawrence, lớn lên ở Harlem với cha mẹ vốn từ miền Nam lên phía bắc, kể câu chuyện về <b>Cuộc Đại di cư (Great Migration)</b> (cuộc di chuyển của hàng triệu người Mĩ gốc Phi từ miền Nam nông thôn đến các thành phố miền Bắc từ khoảng 1910) trong ${M.MIGRATION.panels} tấm tranh có chú thích. Ông nghiên cứu nó trong các thư viện và từ kí ức của cộng đồng mình.</p>
      <p>Ông vẽ tất cả các tấm cùng lúc, từng màu một trên tất cả, nên cả loạt gắn kết với nhau; các hình phẳng và màu đậm bằng <b>casein tempera</b> trên ván ép cứng. Một tạp chí đã in lại nhiều tấm vào năm 1941, và loạt tranh được chia giữa hai bảo tàng: số lẻ ở Phillips Collection, số chẵn ở Bảo tàng Nghệ thuật Hiện đại.</p>
      <p>Trong kì thi: nghệ thuật kể lịch sử của một dân tộc, cho công chúng rộng rãi; tự sự theo loạt; Phục hưng Harlem.</p>
      <p>Hình: tất cả ${M.MIGRATION.panels} tấm lần lượt đón ${blue("từng màu")}, và ${red(`panel ${M.MIGRATION.n}`)} với sợi dây thừng của nó.</p>`,
    fig: "Một màu trên sáu mươi tấm tranh",
  },
  {
    kicker: '4.2', title: "Giấc mơ về một chiều Chủ nhật ở Công viên Alameda", sub: "Diego Rivera: lịch sử Mexico trên bức tường khách sạn", ...S(143),
    body: `
      ${plate(143)}
      <p class="lede">Một bức <b>tranh tường fresco</b> cao khoảng ${M.ALAMEDA.h} m và dài ${M.ALAMEDA.w} m, được vẽ cho phòng ăn của khách sạn Hotel del Prado, nhìn ra Alameda, công viên lâu đời nhất của Mexico City. Các nhân vật từ bốn thế kỉ lịch sử Mexico cùng dạo bước ở đó vào một ngày Chủ nhật.</p>
      <p>Lịch sử chạy đại thể từ trái sang phải: cuộc chinh phục và thời thuộc địa, cuộc Cải cách và chế độ độc tài của Porfirio Díaz, rồi Cách mạng. Ở giữa là <b>La Catrina</b>, một bộ xương ăn mặc lịch lãm do nghệ sĩ in khắc José Guadalupe Posada sáng tạo, ông đứng bên cạnh cô; cô nắm tay chính Rivera thuở nhỏ, và Frida Kahlo đứng sau cậu bé.</p>
      <p>Fresco được vẽ lên lớp thạch cao còn ướt, từng mảng một cho mỗi ngày làm việc (một <b>giornata</b>). Rivera là một người đứng đầu <b>các họa sĩ tranh tường Mexico</b>, những người vẽ lên các bức tường công cộng để trao cho quốc gia lịch sử của mình. Một dòng chữ trong bức tranh, “Dios no existe” (Thượng đế không tồn tại), gây ra làn sóng phản đối; nó bị che đi, và sau này Rivera đã xóa nó. Sau trận động đất năm 1985, bức tranh được chuyển vào bảo tàng riêng của nó.</p>
      <p>Trong kì thi: nghệ thuật công cộng và công chúng; lịch sử dân tộc; sự bảo trợ và tranh cãi.</p>
      <p>Hình dựng bức tường trong ${'giornate'}, rồi ${red("La Catrina")} với ${blue("Rivera, Kahlo và Posada")}.</p>`,
    fig: "Mỗi lần một mảng thạch cao trong ngày",
  },
  {
    kicker: '4.2', title: "Đài phun nước (bản thứ hai)", sub: "Marcel Duchamp: một bồn tiểu như nghệ thuật", ...S(144),
    body: `
      ${plate(144)}
      <p class="lede">Một bồn tiểu nam, mua từ một nhà cung cấp thiết bị ống nước, lật ngửa và kí “R. Mutt ${M.FOUNTAIN.first}.”</p>
      <p>Duchamp nộp nó năm ${M.FOUNTAIN.first} cho triển lãm của Hội Nghệ sĩ Độc lập ở New York, nơi hứa sẽ trưng bày bất cứ thứ gì được nộp kèm lệ phí; nó không được trưng bày. Bản gốc đã mất, chỉ biết qua một bức ảnh của Alfred Stieglitz; phiên bản này có từ năm ${M.FOUNTAIN.second}, một trong vài bản sao Duchamp cho phép làm vào cuối đời.</p>
      <p>Đó là một <b>readymade</b>: một vật sản xuất thông thường được nghệ sĩ chọn và đặt một tên gọi cùng góc nhìn mới. Luận điểm của nó là nghệ thuật được xác định bởi lựa chọn của nghệ sĩ và ý tưởng, chứ không phải bởi kĩ năng hay vẻ đẹp. Một lời biện hộ xuất bản thời đó lập luận rằng việc ông Mutt có tự tay làm ra nó hay không không quan trọng: ông đã chọn nó. Nó thuộc về <b>Dada</b>, phong trào phản nghệ thuật sinh ra từ Thế chiến thứ nhất, và nó đặt nền cho nghệ thuật khái niệm.</p>
      <p>Trong kì thi: công chúng và thiết chế (ai quyết định cái gì là nghệ thuật?); sản xuất hàng loạt và sự chiếm dụng.</p>
      <p>Hình xoay nó từ ${blue("bức tường mà nó được làm ra cho")} sang nằm ngửa, ${red('signed')}.</p>`,
    fig: "Rời khỏi tường, nằm ngửa",
  },
  {
    kicker: '4.2', title: "Người phụ nữ, I", sub: "Willem de Kooning: một nhân vật được vật lộn ra bằng sơn", ...S(145),
    body: `
      ${plate(145)}
      <p class="lede">Một người phụ nữ ngồi khổng lồ với đôi mắt trợn trừng và hàm răng nhe ra, thân thể bị vỡ ra bởi những nét màu chém ngang.</p>
      <p>De Kooning làm việc trên nó khoảng hai năm, vẽ, cạo bỏ rồi vẽ lại, đôi khi dán giấy báo lên lớp sơn ướt; ông gần như đã bỏ cuộc. Kết quả là <b>trừu tượng cử chỉ (gestural abstraction)</b> (còn gọi là hội họa hành động): tấm toan ghi lại hoạt động thể chất của nghệ sĩ, cuộc vật lộn để tạo nên bức tranh.</p>
      <p>Ông quay lại với hình người nữ khi các bạn <b>Biểu hiện Trừu tượng</b> của ông đã từ bỏ hình người, và dựa trên lịch sử dài của các hình tượng nữ thần cũng như của hình pin-up và quảng cáo (trong một bản phác thảo, nụ cười nhe răng bắt đầu từ một nụ cười cắt từ quảng cáo tạp chí). Người xem đã đọc nó như bài trừ phụ nữ, như một thần tượng đáng sợ, như hài hước. MoMA mua nó năm 1953: New York đã trở thành trung tâm của thế giới nghệ thuật sau Thế chiến thứ hai, như CED ghi nhận.</p>
      <p>Trong kì thi: Biểu hiện Trừu tượng; phản ứng của công chúng; thị trường nghệ thuật Mĩ thời hậu chiến.</p>
      <p>Hình: ${red("nụ cười nhe răng và những nét chém")}, ${blue("những nét cọ")} được phủ lên và cạo đi.</p>`,
    fig: "Những nét cọ được phủ lên rồi cạo đi",
  },
  {
    kicker: '4.2', title: "Thỏi son (đang vươn lên) trên bánh xích", sub: "Claes Oldenburg: một đài tưởng niệm cho một cuộc biểu tình", ...S(150),
    body: `
      ${plate(150)}
      <p class="lede">Một thỏi son khổng lồ nhô lên từ bánh xích của một chiếc xe tăng, cao khoảng ${M.LIPSTICK.ft} feet, được đặt tại Beinecke Plaza của Đại học Yale vào ngày 15 tháng 5 năm ${M.LIPSTICK.installed}.</p>
      <p>Các nghiên cứu sinh ngành kiến trúc đã đặt làm tác phẩm này từ Oldenburg, một cựu sinh viên Yale, mà không hỏi nhà trường, và lắp đặt nó trong quảng trường, giữa các tòa nhà đồ sộ của trường, làm sân khấu cho các bài diễn thuyết chống chiến tranh Việt Nam. Thỏi son ban đầu có phần đầu bằng nhựa vinyl mềm, bơm phồng được, nhưng nó bị xẹp. Oldenburg mang nó đi vào năm sau và làm lại bằng thép và nhôm; Yale chấp nhận phiên bản mới vào năm ${M.LIPSTICK.remade}, và nay nó đứng trong sân của một ký túc xá của trường.</p>
      <p>Oldenburg là một nghệ sĩ <b>Pop</b> nổi tiếng với những vật dụng hằng ngày khổng lồ, mềm hoặc phóng to. Ở đây, một món mỹ phẩm, biểu tượng của nữ tính và gợi tình, cưỡi trên một cỗ máy chiến tranh: “hãy làm tình, đừng làm chiến tranh”.</p>
      <p>Trong kì thi: mục đích và công chúng (một đài tưởng niệm phản đối, một món quà không được phép); điêu khắc công cộng; nghệ thuật Pop.</p>
      <p>Hình: ${blue("xích xe tăng")}, và ${red("thỏi son")} nhô lên.</p>`,
    fig: "Son môi trên xe tăng",
  },
  // ---------- 4.3 ----------
  {
    kicker: '4.3', title: "Tĩnh vật trong xưởng vẽ", sub: "Louis-Jacques-Mandé Daguerre: một bản daguerreotype thuở đầu", ...S(110),
    body: `
      ${plate(110)}
      <p class="lede">Plaster casts, a wicker-covered bottle, a framed picture: one of the first successful daguerreotypes, made in ${M.DAGUERRE.made}.</p>
      <p>A <b>daguerreotype</b> is a single, unique image on a silver-plated copper plate. The plate was made light-sensitive with iodine vapour and exposed in a camera; the invisible image was developed with mercury fumes and fixed with salt. It cannot be copied: there is no negative. The detail is astonishing; the surface is a mirror.</p>
      <p>Exposures then took minutes, so the subject had to hold still: plaster casts were ideal, and the arrangement of classical fragments imitates a painted still life, claiming a place in art’s tradition. The process was announced in 1839 and made public by the French state in August ${M.DAGUERRE.public}, as a gift to the world.</p>
      <p>On the exam: the new medium of photography; how a technique shapes subject and composition.</p>
      <p>The figure: light from ${blue("bức tĩnh vật")} through the lens onto ${red("tấm bản")}, upside down.</p>`,
    fig: "Ánh sáng xuống một tấm mạ bạc",
  },
  {
    kicker: '4.3', title: "Nadar nâng nhiếp ảnh lên tầm nghệ thuật", sub: "Honoré Daumier: một bản litô đùa về nhiếp ảnh", ...S(114),
    body: `
      ${plate(114)}
      <p class="lede">Nhiếp ảnh gia Nadar, trong giỏ khinh khí cầu, nắm chặt mũ và máy ảnh trên bầu trời Paris, nơi tòa nhà nào cũng có biển “Photographie.”</p>
      <p>Nadar là nhiếp ảnh gia chân dung nổi tiếng nhất Paris, và năm ${M.NADAR.aerial} ông chụp những bức ảnh trên không đầu tiên, từ một khinh khí cầu gần Paris. Chú thích của Daumier chơi chữ về cuộc tranh luận thời đó: nhiếp ảnh là nghệ thuật hay một nghề cơ khí? Nâng nó “lên tầm cao của nghệ thuật” là một câu đùa: nhiếp ảnh đã lên cao, nhưng chỉ trong một khinh khí cầu; trong khi đó nó có mặt khắp nơi, như một ngành kinh doanh.</p>
      <p>Daumier vẽ nó dưới dạng <b>litô</b>: vẽ bằng bút chì sáp nhờn trên đá, rồi thấm nước và bôi mực để chỉ những nét nhờn in ra. Nó rẻ và nhanh, lí tưởng cho các tờ báo châm biếm nơi Daumier xuất bản hàng nghìn bản in cho đông đảo công chúng.</p>
      <p>Trong kì thi: các phương tiện mới (litô, nhiếp ảnh) và sự tiếp nhận nhiếp ảnh.</p>
      <p>Hình: ${blue("khinh khí cầu")} bay lên trên một thành phố đầy biển ${red('“Photographie”')}.</p>`,
    fig: "Photographie khắp nơi",
  },
  {
    kicker: '4.3', title: "Ngựa đang chuyển động", sub: "Eadweard Muybridge: mười hai chiếc máy ảnh và một con ngựa phi nước đại", ...S(117, 'muybridge'),
    body: `
      ${plate(117)}
      <p class="lede">Một con ngựa phi nước đại có bao giờ cả bốn móng đều rời mặt đất không? Leland Stanford, cựu thống đốc California và chủ ngựa đua, thuê nhiếp ảnh gia Muybridge để tìm hiểu.</p>
      <p>Tại trang trại của Stanford ở Palo Alto năm 1878, Muybridge xếp ${M.MUYBRIDGE.cameras} chiếc máy ảnh dọc đường đua, mỗi chiếc được kích hoạt bởi một sợi dây mà con ngựa giật đứt khi chạy qua, với thời gian phơi sáng rất nhanh trên phông nền trắng. Các khung hình cho thấy cả bốn móng đúng là rời mặt đất, nhưng co lại dưới thân, không duỗi ra trước và sau như các họa sĩ đã vẽ suốt nhiều thế kỉ.</p>
      <p>Kết quả được xuất bản dưới dạng thẻ ảnh và trên tạp chí; về sau Muybridge chiếu các chuỗi ảnh của mình như hình ảnh chuyển động, một bước tiến tới điện ảnh. Nhiếp ảnh ở đây là bằng chứng: nó tiết lộ những gì mắt không thấy, và các họa sĩ phải thay đổi cách vẽ ngựa.</p>
      <p>Trong kì thi: nhiếp ảnh như một công nghệ của tri thức; loạt và chuỗi.</p>
      <p>Hình: ${red("con ngựa")} chạy qua ${blue(`${M.MUYBRIDGE.cameras} cameras`)}, mỗi khung hình được phơi sáng khi nó đi qua.</p>`,
    fig: "Mười hai khung hình của một cú phi",
  },
  {
    kicker: '4.3', title: "Tòa nhà Carson, Pirie, Scott and Company", sub: "Louis Sullivan: một khung thép, được phô bày trung thực", ...S(124),
    body: `
      ${plate(124)}
      <p class="lede">A department store in Chicago, ${M.CARSON.floors} stories in its extended form: a <b>steel frame</b> clad in white terra cotta, with wide windows, and a rounded corner tower over the entrance.</p>
      <p>Chicago rebuilt after its great fire of 1871 with a new building type: the steel-frame skyscraper, in which a skeleton carries the weight and walls hang on it. Sullivan let the frame show as a grid; each bay holds a <b>Chicago window</b>, a large fixed pane flanked by narrow sashes that open. He wrote that “form ever follows function.”</p>
      <p>The lower two floors, where shoppers walk past, carry lavish cast-iron <b>ornament</b> of plant forms, framing the display windows and the corner entrance like picture frames: to draw customers in. Above, the plain grid of offices and sales floors. Function shapes each part.</p>
      <p>On the exam: the steel frame and skyscrapers; ornament and function; compare ${work(146).title}.</p>
      <p>The figure raises ${red("khung")} floor by floor, then the skin and windows, with ${blue("trang trí")} at the base.</p>`,
    fig: "Khung trước, lớp vỏ sau",
  },
  {
    kicker: '4.3', title: "Khoang hạng ba", sub: "Alfred Stieglitz: một bức ảnh của những hình khối", ...S(127),
    body: `
      ${plate(127)}
      <p class="lede">Trên một con tàu vượt Đại Tây Dương, hành khách hạng rẻ nhất, khoang giữa (steerage), chen chúc ở boong dưới; phía trên họ, trên một cầu thang và boong trên, những người khác nhìn xuống.</p>
      <p>Stieglitz chụp nó năm 1907 trên một tàu thủy đi từ New York sang châu Âu (nên đây chủ yếu là những người quay về, không phải dân nhập cư mới đến). Về sau ông nói rằng ông thấy một bức tranh của các hình khối: đường chéo của cầu thang, một ống khói, cột buồm nghiêng, chiếc mũ rơm, bậc thang sắt, và cảm xúc của con người. Ông chỉ còn lại một tấm bản.</p>
      <p>Stieglitz đề cao nhiếp ảnh như một nghệ thuật hiện đại, trong phòng tranh 291 và tạp chí <i>Camera Work</i> của ông, nơi ông xuất bản bức này dưới dạng <b>photogravure</b> (ảnh được in bằng mực từ một tấm khắc axit) năm 1911. Chi tiết sắc nét, không chỉnh sửa và cấu trúc hình thức của nó đánh dấu bước chuyển từ chủ nghĩa Tạo hình lấy nét mềm (Pictorialism) sang <b>nhiếp ảnh thẳng (straight photography)</b>.</p>
      <p>Trong kì thi: nhiếp ảnh như nghệ thuật; cách đọc hình thức một hình ảnh tư liệu; sự phân chia giai cấp được thể hiện qua hình thức.</p>
      <p>Hình: ${red("cầu thang và các đường nét của nó")} chia đôi con tàu, ${blue("boong trên")} ở phía trên.</p>`,
    fig: "Một con tàu bị chia làm hai",
  },
  {
    kicker: '4.3', title: "Nụ hôn (Brancusi)", sub: "Constantin Brancusi: hai nhân vật, một khối", ...S(129),
    body: `
      ${plate(129)}
      <p class="lede">Hai nhân vật ôm nhau, được tạc từ một khối đá duy nhất gần như không bị thay đổi: cánh tay họ vòng quanh nó, mắt và môi gặp nhau ở đường trung tâm.</p>
      <p>Brancusi, một người Romania ở Paris, từng làm việc một thời gian ngắn trong xưởng của Rodin rồi rời đi (người ta kể ông đã nói “dưới những cây lớn thì không gì mọc được”). Đối lại với việc tạo hình bằng đất sét, ông thực hành <b>tạc trực tiếp</b>: tự mình đẽo đá, tôn trọng hình khối và chất liệu của nó. Các hình được đơn giản hóa gần như thành hình học, gần với điêu khắc dân gian và nghệ thuật ngoài châu Âu mà những người theo chủ nghĩa hiện đại đang khám phá.</p>
      <p>Ông làm nhiều phiên bản của chủ đề này suốt nhiều thập kỉ; một bản đánh dấu một ngôi mộ ở Paris. So với bức <i>Nụ hôn</i> nổi tiếng của Rodin, toàn là da thịt và đam mê, tác phẩm của Brancusi là một khối của sự hợp nhất và bền lâu.</p>
      <p>Trong kì thi: chất liệu và kĩ thuật (tạc trực tiếp); sự trừu tượng trong điêu khắc; so sánh ${work(128).title} của Klimt, làm trong cùng những năm.</p>
      <p>Hình đưa hai nửa lại gần nhau: ${red("đường nối nơi chúng gặp nhau")}, ${blue("những cánh tay")} ràng buộc chúng.</p>`,
    fig: "Hai nửa của một khối",
  },
  {
    kicker: '4.3', title: "Fallingwater", sub: "Frank Lloyd Wright: một ngôi nhà trên thác nước", ...S(139),
    body: `
      ${plate(139)}
      <p class="lede">A weekend house for the Pittsburgh department-store owner Edgar J. Kaufmann and his family, built over a waterfall on Bear Run in the woods of western Pennsylvania.</p>
      <p>The Kaufmanns expected a house facing the falls; Wright put it on top of them. Broad terraces of <b>reinforced concrete</b> project over the stream as <b>cantilevers</b>, anchored at one end to the rock and to a core of local sandstone; the sound of water fills the house. Stone from the site, a boulder left as the hearth, bands of glass: <b>organic architecture</b>, the building growing from its place.</p>
      <p>The cantilever was a new structural possibility of steel and concrete. The long terraces echo the rock ledges; the horizontal lines recall Wright’s Prairie houses and the influence of Japanese architecture. The cantilevers sagged and later had to be reinforced.</p>
      <p>On the exam: technology and material; architecture and setting; compare ${work(135).title}.</p>
      <p>The figure: ${blue("dòng suối và thác nước")}, and ${red("các sân thượng")} sliding out over them.</p>`,
    fig: "Các sân thượng trên thác nước",
  },
  {
    kicker: '4.3', title: "Tòa nhà Seagram", sub: "Ludwig Mies van der Rohe và Philip Johnson: chiếc hộp kính hoàn hảo", ...S(146),
    body: `
      ${plate(146)}
      <p class="lede">Một tòa tháp văn phòng ${M.SEAGRAM.floors} tầng trên Đại lộ Park ở New York, cao khoảng ${M.SEAGRAM.m} m, cho hãng rượu whisky Seagram: một khối thẳng đứng bằng kính màu đồng, lùi lại sau một quảng trường mở.</p>
      <p>Khung thép được bao bởi một <b>tường rèm</b> bằng kính không chịu lực. Mies thêm các <b>dầm chữ I</b> bằng đồng lên mặt ngoài làm thanh đứng: chúng thể hiện kết cấu phía sau, nhưng không làm việc về kết cấu. Việc đặt tòa tháp lùi khoảng ${M.SEAGRAM.back} m so với đại lộ đã tặng cho thành phố một quảng trường lát granite với hai hồ nước, một món quà đất hào phóng trên con phố đắt đỏ nhất thế giới.</p>
      <p>Phyllis Lambert, con gái của người đứng đầu Seagram, đã thúc đẩy chọn Mies làm kiến trúc sư. Tòa nhà là tác phẩm kinh điển của <b>Phong cách Quốc tế</b>: “ít hơn là nhiều hơn,” tỉ lệ, độ chính xác, vật liệu sang trọng. Nó trở thành khuôn mẫu của tòa tháp doanh nghiệp trên toàn thế giới, sự bảo trợ của doanh nghiệp mà CED mô tả, và là mục tiêu của các nhà phê bình hậu hiện đại.</p>
      <p>Trong kì thi: khung thép và tường rèm; sự bảo trợ của doanh nghiệp; so sánh ${work(124).title} và ${work(152).title}.</p>
      <p>Hình: ${blue("quảng trường")} và phần lùi vào của nó, và tòa tháp vươn lên cùng ${red("các thanh đứng bằng đồng của nó")}.</p>`,
    fig: "Một tòa tháp kính sau một quảng trường",
  },
  {
    kicker: '4.3', title: "Song bức họa Marilyn", sub: "Andy Warhol: một ngôi sao, năm mươi lần", ...S(147),
    body: `
      ${plate(147)}
      <p class="lede">Năm mươi hình ảnh khuôn mặt Marilyn Monroe từ một bức ảnh quảng bá: ${M.MARILYN.per} màu rực rỡ ở tấm bên trái, ${M.MARILYN.per} đen trắng ở tấm bên phải, phai và nhòe đi.</p>
      <p>Warhol làm nó trong những tuần sau cái chết của Monroe vào tháng 8 năm 1962. Ông dùng <b>in lụa</b> (serigraphy): một bức ảnh được chuyển lên màn lưới mịn, mực được đẩy qua đó lên vải bố, một phương pháp in thương mại cho phép ông lặp lại hình ảnh như một sản phẩm. Màu được đặt thành các mảng phẳng, hơi lệch khớp: môi, phấn mắt, tóc.</p>
      <p>Đây là <b>nghệ thuật Pop</b>: các hình ảnh lấy từ truyền thông đại chúng và quảng cáo (những hình ảnh có sẵn mà CED nói các nghệ sĩ nhanh chóng chiếm dụng). <b>Diptych</b> là tác phẩm hai tấm, định dạng của các bàn thờ Kitô giáo: ngôi sao như một icon. Phía bên phải phai dần được đọc như cái chết và sự biến mất của con người đằng sau người nổi tiếng.</p>
      <p>Trong kì thi: phương tiện mới và sản xuất hàng loạt; sự chiếm dụng; so sánh ${work(144).title}.</p>
      <p>Hình: ${red("tấm màu")}, và ${blue("tấm đen trắng")} phai dần.</p>`,
    fig: "Màu sắc, và sự phai nhạt",
  },
  {
    kicker: '4.3', title: "Vịnh", sub: "Helen Frankenthaler: kĩ thuật thấm màu", ...S(149),
    body: `
      ${plate(149)}
      <p class="lede">Một mảng màu xanh lớn, với màu xanh lục và các màu khác ở rìa, trên tấm vải bạt vuông khoảng hai mét: bản thân màu sắc là chủ đề.</p>
      <p>Frankenthaler đặt tấm vải bông chưa lót xuống sàn và đổ sơn đã pha loãng lên đó, dẫn dắt nó bằng cách nghiêng tấm vải và dùng bọt biển. Sơn thấm vào vải thay vì nằm trên bề mặt: đó là kĩ thuật <b>thấm nhuộm (soak-stain)</b>, bà phát minh năm 1952 (với sơn dầu pha loãng bằng dầu thông) và ở đây dùng với sơn acrylic, loại không làm vải ngả nâu. Màu và vải trở thành một, phẳng và sáng rực.</p>
      <p>Công trình của bà dẫn đến hội họa <b>Color Field</b>, thế hệ thứ hai sau Chủ nghĩa Biểu hiện trừu tượng; Morris Louis và Kenneth Noland đã tiếp nhận phương pháp của bà sau khi xem xưởng vẽ của bà. Tiêu đề gợi ra một phong cảnh, nhưng bức tranh không vẽ phong cảnh.</p>
      <p>Trong kì thi: chất liệu và quy trình (acrylic, vải chưa lót); các nữ nghệ sĩ trong nghệ thuật Mỹ thời hậu chiến; so sánh ${work(145).title}.</p>
      <p>Hình: ${red("dòng đổ")} lên vải thô, và ${blue("vệt thấm")} lan ra.</p>`,
    fig: "Sơn thấm vào vải",
  },
  // ---------- 4.4 ----------
  {
    kicker: '4.4', title: "Hai bà Frida", sub: "Frida Kahlo: một bản thân bị chia đôi", ...S(140),
    body: `
      ${plate(140)}
      <p class="lede">Two Fridas sit side by side holding hands under a stormy sky. One wears a white European dress; the other a <b>Tehuana</b> dress from Oaxaca. Their hearts are exposed and joined by a vein.</p>
      <p>The Mexican Frida holds a tiny portrait of Diego Rivera as a child, from which the vein runs; the European Frida’s heart is cut open, and she clamps the severed vein with surgical forceps, but blood drips onto her white dress. Kahlo painted it in 1939, the year she and Rivera divorced, and her life gives the picture its most common reading: the self Diego loved and the self he rejected.</p>
      <p>Other interpretations: her mixed heritage (a German father, a Mexican mother of Indigenous and Spanish descent); <b>Mexicanidad</b>, the pride in Mexican culture after the Revolution; her lifelong bodily pain. The Surrealists claimed her; she said she painted her own reality, not dreams. Readings based on her biography have been questioned too, as a way of reducing a woman artist to her life.</p>
      <p>On the exam: how interpretations are built from form, content and context.</p>
      <p>The figure: ${red("mạch máu chung")} joining the two hearts, ${blue("chân dung Diego")}.</p>`,
    fig: "Hai trái tim, một mạch máu",
  },
  {
    kicker: '4.4', title: "Vườn Narcissus", sub: "Yayoi Kusama: những quả cầu gương để bán", ...S(148),
    body: `
      ${plate(148)}
      <p class="lede">At the ${M.NARCISSUS.year} Venice Biennale, uninvited, Kusama laid ${M.NARCISSUS.balls.toLocaleString('en-US')} plastic mirror balls on the lawn outside the Italian Pavilion and, in a gold kimono, offered them for ${M.NARCISSUS.lire.toLocaleString('en-US')} lire each beside a sign: “Your Narcissism for Sale.”</p>
      <p>Every ball reflects the viewer and the others: the myth of Narcissus, who fell in love with his own reflection. Officials stopped the selling. The work was both an <b>installation</b> and a <b>performance</b>, and a critique: of the art market that turns art into a commodity, of the vanity of the art world, and of the attention an artist must win.</p>
      <p>Kusama, a Japanese artist then working in New York, was a woman and an outsider in a world of male stars. How the work is read has changed: at the time it was taken as publicity, a stunt; later as an early work of institutional critique; since, it has been remade many times, in stainless steel, in museums that now celebrate her, which adds its own irony.</p>
      <p>On the exam: performance and installation; changing interpretations; the art market.</p>
      <p>The figure: ${blue("cánh đồng quả cầu gương")}, ${red("nghệ sĩ và tấm biển của bà")}.</p>`,
    fig: "Những quả cầu gương trên bãi cỏ",
  },
  {
    kicker: '4.4', title: "Bến tàu xoắn ốc", sub: "Robert Smithson: một vòng xoắn đá trong hồ muối", ...S(151),
    body: `
      ${plate(151)}
      <p class="lede">From the shore at Rozel Point on the Great Salt Lake in Utah, a road of black basalt and earth runs out into the red-tinged water and curls counterclockwise into a coil about ${M.JETTY.ft.toLocaleString('en-US')} feet long and ${M.JETTY.wide} feet wide.</p>
      <p>Smithson built it in April ${M.JETTY.built} with dump trucks and a loader, moving about ${M.JETTY.tons.toLocaleString('en-US')} tons of rock: an <b>earthwork</b>, made with industrial machinery in the landscape itself, outside the gallery and the market. He also made a film and an essay about it, through which most people first knew it.</p>
      <p>He chose the site for its colour (salt-loving algae and bacteria turn the water red), its salt crystals, and a sense of time and decay (<b>entropy</b>), echoed in the spiral. The lake rose and drowned the jetty for most of the years after 1972; when drought brought it back, it was crusted white with salt. Its meaning changes with the water: the work keeps being remade by nature, as Smithson intended.</p>
      <p>On the exam: earth and environmental art; interpretations that change with the work’s condition.</p>
      <p>The figure: ${red("vòng xoắn")}, and ${blue("cái hồ")} rising over it and falling away.</p>`,
    fig: "Hồ nhấn chìm nó rồi trả nó lại",
  },
];

// the plate (breakdown) for every assembly: the red one is the page's subject, the blue the thing set against it
const ofWork = n => [['date', work(n).date], ['medium', work(n).medium]];
const P = (n, text, facts) => ({ text, facts: facts || (() => ofWork(n)) });
export const PLATES = {
  ...Object.fromEntries(M.TOPICS.map((T, i) => [`t${i + 1}`, P(0, `Chủ đề ${T.t}, ${T.name}: các tác phẩm ${T.works.join(', ')}.`, s => [['year', `${Math.round(M.tlYear(M.U(s, 'cover')))}`], ['works', `${T.works.length}`]])])),
  sorjuana: P(99, "Sor Juana bên bàn của bà: huy hiệu nữ tu có cảnh Truyền Tin trên ngực, một tay đặt trên cuốn sách mở, lọ mực và bút lông."),
  sorjuana2: P(99, "Thư viện của bà: những kệ sách về thần học, khoa học và triết học, học vấn khiến bà nổi tiếng.", () => [['died', `${M.SORJUANA.died}`]]),
  orrery: P(100, "Orrery: một mô hình hệ Mặt Trời trên các cánh tay bằng đồng thau, với một ngọn đèn thay Mặt Trời được giấu sau một cậu bé.", s => [['turn', `${Math.round(100 * M.U(s, 'orrery'))}% của một vòng`]]),
  orrery2: P(100, "Người xem: trẻ em, người lớn, một người ghi chép, mỗi gương mặt được chiếu sáng từ trung tâm, mỗi người phản ứng khác nhau. Giảng viên đứng ở phía sau."),
  swing: P(101, "Người phụ nữ mặc lụa hồng, đu lên cao; chiếc giày của nàng văng về phía bức tượng thần Cupid."),
  swing2: P(101, "Chàng trai trong bụi cây, nhìn lên: bí mật mà thần Cupid ra hiệu giữ kín."),
  monticello: P(102, "Mái vòm trên tang trống bát giác, phía trên mặt tiền phía tây: một hình thức La Mã, qua Palladio.", () => [['begun', `${M.MONTICELLO.begun}`], ['remodelled', `${M.MONTICELLO.remodel}–${M.MONTICELLO.done}`]]),
  monticello2: P(102, `Hiên cột: ${M.MONTICELLO.columns} cột Doric và một đầu hồi, mặt trước kiểu đền thờ cho một ngôi nhà cộng hòa.`),
  horatii: P(103, `Cánh tay của ba anh em cùng hướng về ${M.HORATII.brothers} thanh gươm mà người cha giơ cao: lời thề với Rome.`, () => [["Salon", `${M.HORATII.salon}`], ['medium', work(103).medium]]),
  horatii2: P(103, "Những người phụ nữ, cong và gục xuống: một người chị em đã đính hôn với kẻ thù, một người vợ là chị em của kẻ thù. Tình cảm đối lại với bổn phận."),
  washington: P(104, "Washington trong quân phục, theo tư thế contrapposto, cầm một cây gậy: một bức chân dung từ người thật, được Houdon đo tại Mount Vernon.", () => [['commissioned', `${M.HOUDON.asked}`], ["Chuyến thăm của Houdon", `${M.HOUDON.visit}`]]),
  fasces: P(104, `Bó fasces: ${M.HOUDON.rods} thanh buộc lại với nhau, dấu hiệu quyền lực của La Mã, mỗi thanh cho một bang ban đầu.`, () => [['rods', `${M.HOUDON.rods}`]]),
  washington2: P(104, "Chiếc cày phía sau ông: Cincinnatus, người La Mã quay về nông trại sau khi cứu nhà nước."),
  vigee: P(105, "Họa sĩ đang làm việc, bút vẽ giơ lên, nhìn ra ngoài: một người phụ nữ khẳng định vai trò nghệ sĩ chuyên nghiệp.", () => [["rời nước Pháp", `${M.VIGEE.fled}`], ['medium', work(105).medium]]),
  vigee2: P(105, "Tấm vải bố trên giá vẽ: chân dung Marie Antoinette, người bà đã vẽ nhiều lần."),
  odalisque: P(107, "Tấm lưng Ingres đã vẽ: bị kéo dài vì đường cong.", () => [["Salon", `${M.ODALISQUE.salon}`], ['medium', work(107).medium]]),
  odalisque2: P(107, "Một tấm lưng dài bình thường, để so sánh, và các đạo cụ Phương Đông luận: chiếc quạt và ống điếu hookah."),
  liberty: P(108, "Nữ thần Tự do: mũ Phrygia, ngực trần, súng hỏa mai có lưỡi lê; đỉnh của một kim tự tháp các thân thể.", () => [["Cách mạng Tháng Bảy", `${M.JULY.days} days, ${M.JULY.year}`]]),
  liberty2: P(108, "Lá cờ ba màu và các tháp của Nhà thờ Đức Bà: đây là Paris, vào tháng 7 năm 1830."),
  westminster: P(112, "Chi tiết Gothic của Pugin: trụ chống, tháp nhọn và hoa văn đá phủ khắp mọi bề mặt.", s => [['fire', `${M.WESTMINSTER.fire}`], ["thắng cuộc thi", `${M.WESTMINSTER.won}`]]),
  westminster2: P(112, "Mặt bằng của Barry: một hình chiếu đều đặn, đối xứng quanh Sảnh Trung tâm."),
  stonebreakers: P(113, "Ông già, quỳ, đập đá: kích thước thật, gương mặt bị che.", () => [['destroyed', `${M.STONE.lost}`]]),
  stonebreakers2: P(113, "Cậu bé, mang một giỏ đá: quá khứ của ông già, hoặc tương lai của cậu bé."),
  lazare: P(116, "Nhà ga xe lửa: giàn sắt và kính, kiến trúc của thời đại đường sắt.", () => [["các bức tranh về nhà ga", `about ${M.LAZARE.canvases}`], ['year', `${M.LAZARE.show}`]]),
  lazare2: P(116, "Hơi nước và khói: xanh dương, tím và trắng, đặt lên bằng những nét cọ nhanh."),
  velasco: P(118, "Mexico City trong thung lũng của nó, nhìn từ rất cao: thủ đô của người Aztec và của quốc gia."),
  velasco2: P(118, "Hồ Texcoco, phần còn lại của hồ nơi Tenochtitlan được xây dựng."),
  starry: P(120, `Bầu trời: vòng xoáy, ${M.STARRY.stars} ngôi sao trong quầng sáng, vầng trăng lưỡi liềm.`, () => [['stars', `${M.STARRY.stars}`], ['medium', work(120).medium]]),
  starry2: P(120, "Cây bách, một ngọn lửa tối từ đất lên trời, và tháp chuông của ngôi làng."),
  coiffure: P(121, "Drypoint: các nét được khắc lên tấm đồng bằng một mũi kim, tạo ra gờ ráp mềm.", () => [['set', `${M.CASSATT.set} prints`], ["Nhật Bản cho thấy", `${M.CASSATT.show}`]]),
  coiffure2: P(121, "Aquatint: nhựa chống axit rắc lên tấm tạo ra các sắc độ đều; màu phẳng, như trong ukiyo-e."),
  scream: P(122, "Nhân vật: một thân thể chao đảo, một khuôn mặt như đầu lâu, hai tay ôm đầu."),
  scream2: P(122, "Bầu trời và vịnh hẹp fjord, những dải màu xoáy mang tiếng thét đi qua thiên nhiên."),
  gauguin: P(123, "Cách đọc, từ phải sang trái: một đứa trẻ sơ sinh, một nhân vật hái quả, một bà lão sắp chết.", () => [['size', `khoảng ${M.GAUGUIN.h} × ${M.GAUGUIN.w} cm`]]),
  gauguin2: P(123, "Thần tượng, một vị thần xanh dương giơ cao hai tay: “Thế giới bên kia.”"),
  victoire: P(125, "Núi Sainte-Victoire: ngọn núi Cézanne vẽ đi vẽ lại.", () => [['painted', `hơn ${M.CEZANNE.times} lần`]]),
  victoire2: P(125, "Những mảng màu đặt thành các mặt phẳng: màu ấm tiến lên, màu lạnh lùi lại."),
  demoiselles: P(126, "Những khuôn mặt bên phải, giống mặt nạ châu Phi mà ông thấy ở bảo tàng Trocadéro.", () => [['size', `${M.DEMOISELLES.h} × ${M.DEMOISELLES.w} cm`], ["trưng bày lần đầu", `${M.DEMOISELLES.shown}`]]),
  demoiselles2: P(126, "Những khuôn mặt bên trái và ở giữa, theo điêu khắc Iberia cổ đại."),
  klimt: P(128, "Áo choàng của người đàn ông: các hình chữ nhật đen và trắng.", () => [['size', `${M.KLIMT.cm} × ${M.KLIMT.cm} cm`], ['medium', work(128).medium]]),
  klimt2: P(128, "Áo choàng của người phụ nữ: các hình tròn và hoa, khi nàng quỳ ở mép đồng cỏ."),
  portuguese: P(130, "Chữ và số in khuôn: những ký hiệu phẳng trên bề mặt của một không gian vỡ vụn."),
  portuguese2: P(130, "Người chơi guitar: một kim tự tháp các mặt cắt, lỗ thoát âm và dây đàn chỉ vừa thấy."),
  goldfish: P(131, `${M.GOLDFISH.fish} con cá vàng, màu đỏ cam, trong một chiếc bình nhìn từ bên cạnh.`, () => [['fish', `${M.GOLDFISH.fish}`]]),
  goldfish2: P(131, "Mặt bàn nhìn từ trên xuống, nghiêng về phía chúng ta, và những cây xanh lục: màu bổ sung của màu đỏ."),
  kandinsky: P(132, "Màu ấm: ồn ào, tiến lên, như kèn đồng."),
  kandinsky2: P(132, "Màu lạnh: sâu, lùi lại, như đàn cello."),
  kirchner: P(133, "Phần cụt: bàn tay vẽ bị cắt mất, một ẩn dụ cho những gì chiến tranh đã làm với ông."),
  kirchner2: P(133, "Quân phục: Kirchner tình nguyện nhập ngũ năm 1915 và suy sụp trong lúc huấn luyện."),
  mondrian: P(136, "Hình vuông đỏ lớn ở phía trên bên phải."),
  mondrian2: P(136, "Hình vuông xanh dương nhỏ và dải vàng mảnh: những mảng nhỏ, mạnh làm cân bằng màu đỏ."),
  jungle: P(142, "Những khuôn mặt như mặt nạ trên các thân hình lai ghép: các linh hồn Afro-Cuba trong rừng mía."),
  jungle2: P(142, "Cây mía: cây trồng của các đồn điền thuộc địa Cuba."),
  newcastle: P(152, "Tấm bình phong vòm cuốn: một mặt tiền phẳng, tách khỏi ngôi nhà, một dấu hiệu của “ngôi nhà” và của lịch sử."),
  newcastle2: P(152, "Ngôi nhà phía sau: một đầu hồi rộng lợp ván, khung gỗ và vữa trát."),
  goya: P(106, "Nạn nhân, bị trói và bịt mắt, sắp bị bắn.", () => [['published', `${M.GOYA.published}`], ['plates', `${M.GOYA.plates}`]]),
  goya2: P(106, "Những khẩu súng trường của đội xử bắn, đẩy vào từ mép tranh, người cầm chúng không thấy."),
  oxbow: P(109, "Thung lũng đã định cư: các trang trại và khúc sông uốn hình móng ngựa của sông Connecticut, trong ánh nắng."),
  oxbow2: P(109, "Vùng hoang dã: rừng, một cái cây bị sét đánh, cơn bão đang rời đi."),
  slaveship: P(111, `Những chi bị xiềng trong nước: vụ thảm sát tàu Zong năm ${M.ZONG.year}, khoảng ${M.ZONG.dead} người bị ném xuống biển.`, () => [["Zong", `${M.ZONG.year}`], ['shown', `Học viện Hoàng gia, ${M.ZONG.ra}`]]),
  slaveship2: P(111, "Con tàu nô lệ, vẫn tiếp tục đi vào cơn bão."),
  olympia: P(115, "Ánh nhìn của Olympia, thẳng vào người xem: vị khách.", () => [["Salon", `${M.OLYMPIA.salon}`], ["theo Titian", `${M.OLYMPIA.titian}`]]),
  olympia2: P(115, "Người hầu gái, mang hoa của một vị khách."),
  burghers: P(119, `${M.BURGHERS.men} công dân, mỗi người đứng một mình, dây thừng quanh cổ.`, () => [['siege', `${M.BURGHERS.siege}`], ['unveiled', `${M.BURGHERS.unveiled}`]]),
  burghers2: P(119, `Bệ cao mà thành phố dùng năm ${M.BURGHERS.unveiled}; Rodin muốn các nhân vật đặt ngang mặt đất.`),
  kollwitz: P(134, `Karl Liebknecht, nằm chết, tháng 1 năm ${M.KOLLWITZ.murdered}.`),
  kollwitz2: P(134, "Những người đưa tang: công nhân cúi xuống bên ông, như trong một cảnh Than khóc."),
  savoye: P(135, "Pilotis: những cột bê tông cốt thép mảnh nâng ngôi nhà lên và chống đỡ nó.", s => [['point', M.FIVE[Math.min(4, Math.floor(M.U(s, 'savoye') / 0.18))]]]),
  savoye2: P(135, "Cửa sổ băng ngang: khả thi vì mặt tiền không chịu trọng lượng."),
  stepanova: P(137, "Bức chân dung Lenin, được cắt ra và đặt phía trên phần còn lại.", () => [['plan', `${M.PLAN.from}–${M.PLAN.to}`]]),
  stepanova2: P(137, "Những bức ảnh đám đông, nhà máy và công nhân, được cắt ra và ghép lại: ghép ảnh (photomontage)."),
  fur: P(138, "Bộ lông của một con linh dương Trung Quốc, dán lên cốc, đĩa lót và thìa."),
  fur2: P(138, "Một chiếc cốc, đĩa lót và thìa bình thường, mua ở một cửa hàng ở Paris."),
  migration: P(141, `Tấm ${M.MIGRATION.n}: một sợi dây chia đôi phòng ăn, sự phân biệt đối xử ở miền Bắc.`, () => [['panels', `${M.MIGRATION.panels}`], ['panel', `${M.MIGRATION.n}`]]),
  migration2: P(141, `Tất cả ${M.MIGRATION.panels} tấm, được vẽ cùng nhau, mỗi lần một màu.`, s => [['colour', `${Math.min(M.MIGRATION.colors, 1 + Math.floor(M.U(s, 'migration') * M.MIGRATION.colors))} trên ${M.MIGRATION.colors} (sơ đồ)`]]),
  alameda: P(143, "La Catrina, bộ xương mặc quần áo đẹp của Posada, ở trung tâm.", () => [['size', `khoảng ${M.ALAMEDA.h} × ${M.ALAMEDA.w} m`]]),
  alameda2: P(143, "Rivera lúc còn bé, với Frida Kahlo phía sau ông và Posada bên cạnh La Catrina."),
  fountain: P(144, `Vật làm sẵn (readymade), lật ngửa và kí “R. Mutt ${M.FOUNTAIN.first}.”`, () => [['submitted', `${M.FOUNTAIN.first}`], ["phiên bản này", `${M.FOUNTAIN.second}`]]),
  fountain2: P(144, "Bức tường mà nó được làm ra để treo lên: là một thiết bị vệ sinh, nó hướng ra từ tường, không hướng lên."),
  woman: P(145, "Hàm răng nhe ra và những nét đỏ chém ngang."),
  woman2: P(145, "Bề mặt được gia công: hai năm vẽ, cạo và vẽ lại."),
  lipstick: P(150, "Thỏi son, đang nhô lên; đầu thỏi đầu tiên bằng vinyl bơm hơi và bị xẹp.", () => [['installed', `${M.LIPSTICK.installed}`], ['remade', `${M.LIPSTICK.remade}`]]),
  lipstick2: P(150, "Bánh xích của một chiếc xe tăng: chiến tranh bên dưới thỏi son."),
  daguerre: P(110, "Chiếc máy ảnh và tấm đồng mạ bạc: một hình ảnh duy nhất, không có phim âm bản.", () => [['made', `${M.DAGUERRE.made}`], ["được công bố", `${M.DAGUERRE.public}`]]),
  daguerre2: P(110, "Tĩnh vật: các tượng thạch cao đứng yên suốt thời gian phơi sáng vài phút."),
  nadar: P(114, "Mọi tòa nhà ở Paris được gắn nhãn “Photographie”: nghề mới, ở khắp nơi."),
  nadar2: P(114, `Khinh khí cầu của Nadar: ông chụp những bức ảnh từ trên không đầu tiên vào năm ${M.NADAR.aerial}.`, () => [["ảnh chụp từ trên không", `${M.NADAR.aerial}`]]),
  muybridge: P(117, "Con ngựa phi nước đại: cả bốn móng đều rời mặt đất, thu lại dưới thân."),
  muybridge2: P(117, `${M.MUYBRIDGE.cameras} chiếc máy ảnh, mỗi chiếc được kích hoạt bằng một sợi chỉ khi con ngựa chạy qua.`, () => [['cameras', `${M.MUYBRIDGE.cameras}`]]),
  carson: P(124, "Khung thép: các cột và dầm chịu trọng lượng, hiện ra như một lưới ô.", () => [['stories', `${M.CARSON.floors}`]]),
  carson2: P(124, "Trang trí bằng gang phía trên các cửa sổ cửa hàng và lối vào ở góc."),
  steerage: P(127, "Lối lên tàu, cột buồm và cầu thang: những hình mà Stieglitz nói ông nhìn thấy."),
  steerage2: P(127, "Boong trên, nhìn xuống khoang hạng rẻ (steerage)."),
  brancusi: P(129, "Đường nơi hai nhân vật gặp nhau: mắt, môi, khối đá không bị chia cắt."),
  brancusi2: P(129, "Những cánh tay, một dải quấn quanh cả hai nhân vật."),
  fallingwater: P(139, "Các sân thượng công-xon: bê tông cốt thép neo ở một đầu, vươn ra phía trên dòng suối."),
  fallingwater2: P(139, "Bear Run và thác nước của nó, bên dưới ngôi nhà."),
  seagram: P(146, "Các thanh đứng bằng dầm chữ I đồng: chúng cho thấy khung phía sau lớp kính nhưng không chịu lực.", () => [['stories', `${M.SEAGRAM.floors}`], ['height', `khoảng ${M.SEAGRAM.m} m`]]),
  seagram2: P(146, `Quảng trường và các hồ nước: tòa tháp lùi khoảng ${M.SEAGRAM.back} m so với Đại lộ Park.`, () => [['setback', `khoảng ${M.SEAGRAM.back} m`]]),
  marilyn: P(147, `${M.MARILYN.per} khuôn mặt màu, in lụa, màu theo từng mảng phẳng.`),
  marilyn2: P(147, `${M.MARILYN.per} khuôn mặt đen trắng, phai và nhòe đi.`),
  bay: P(149, "Dòng đổ: acrylic pha loãng lên vải bố chưa lót đặt trên sàn."),
  bay2: P(149, "Vệt thấm: màu thấm vào sợi vải, không nằm trên bề mặt."),
  fridas: P(140, "Mạch máu nối hai trái tim, bị cắt và kẹp, nhỏ giọt lên chiếc váy trắng."),
  fridas2: P(140, "Một chân dung nhỏ xíu của Diego Rivera lúc còn bé, do Frida kiểu Mexico cầm."),
  narcissus: P(148, `Kusama và tấm biển của bà, “Your Narcissism for Sale”: ${M.NARCISSUS.lire.toLocaleString('en-US')} lira một quả.`, () => [['year', `${M.NARCISSUS.year}`]]),
  narcissus2: P(148, `${M.NARCISSUS.balls.toLocaleString('en-US')} quả cầu gương trên bãi cỏ, mỗi quả phản chiếu người xem.`, () => [['balls', M.NARCISSUS.balls.toLocaleString('en-US')]]),
  jetty: P(151, `Vòng xoắn: dài khoảng ${M.JETTY.ft.toLocaleString('en-US')} ft, rộng ${M.JETTY.wide} ft, ${M.JETTY.tons.toLocaleString('en-US')} tấn bazan và đất.`, () => [['length', `khoảng ${M.JETTY.ft.toLocaleString('en-US')} ft`], ['built', `Tháng 4 năm ${M.JETTY.built}`]]),
  jetty2: P(151, "Hồ Muối Lớn, mực nước của nó nhấn chìm bến này rồi trả nó lại.", s => [['lake', M.lakeLevel(M.U(s, 'jetty')) > 0.6 ? 'high' : M.lakeLevel(M.U(s, 'jetty')) < 0.25 ? 'low' : 'changing']]),
};
