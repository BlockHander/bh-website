// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const yr = y => y < 0 ? `${-y} BCE` : `${y} CE`;
const K = M.KARNAK, P = M.PAN, C = M.COL, T = M.TRAJ, A = M.APA, PA = M.PARTH;

export const PAGES = [
  {
    kicker: "Chương 2", title: "Địa Trung Hải cổ đại", sub: "3500 TCN–300 SCN",
    body: `
      <p class="lede">Ba mươi sáu tác phẩm bắt buộc trải dài bốn nghìn năm quanh một vùng biển: các đền thờ và vua chúa của Lưỡng Hà và Ba Tư, các lăng mộ và thần linh của Ai Cập các triều đại, cùng các thành phố, vận động viên và hoàng đế của Hy Lạp, Etruria và La Mã.</p>
      <p>Đây là đơn vị đầu tiên có một tập hợp tác phẩm lớn và được ghi chép đầy đủ, và bài học của nó là <b>truyền thống</b>: những hình thức do một nền văn hóa sáng tạo ra được nền văn hóa kế tiếp tiếp nhận, điều chỉnh và biến đổi. Tượng người bước đi của Ai Cập trở thành tượng kouros của Hy Lạp; đền thờ và tượng Hy Lạp được người Etruria và La Mã sao chép và kết hợp lại. Trong kì thi, bạn giải thích một tác phẩm tiếp nối hay đoạn tuyệt với một truyền thống như thế nào, và vì sao.</p>
      <p>Hình này cho đồng hồ chạy từ ${yr(M.MAP.from)} đến ${yr(M.MAP.to)}: mỗi tác phẩm hiện lên, ${red('red')}, tại địa điểm của nó khi đồng hồ chạm tới niên đại của nó.</p>
      <table class="data">
        <tr><th>chủ đề</th><th></th><th>tác phẩm</th></tr>
        <tr><td>2.1</td><td>Bối cảnh văn hóa</td><td>12–18, 20, 22, 24–26, 28, 29, 32, 33, 36, 38, 40, 41, 46, 47</td></tr>
        <tr><td>2.2</td><td>Tương tác trong và giữa các nền văn hóa</td><td>27, 34, 43, 44</td></tr>
        <tr><td>2.3</td><td>Mục đích và đối tượng</td><td>19, 21, 23, 30, 35, 39, 42, 45</td></tr>
        <tr><td>2.4</td><td>Lí thuyết và cách diễn giải</td><td>31, 37</td></tr>
      </table>
      <p>Nghệ thuật Hy Lạp được chia thành các thời kì theo phong cách (<b>Cổ phong</b> (Archaic), <b>Cổ điển</b> (Classical), <b>Hy Lạp hóa</b> (Hellenistic)); nghệ thuật La Mã chia theo chính thể (<b>Cộng hòa</b>, <b>Đế chế</b>, <b>Hậu Đế chế</b>). Đơn vị 2 chiếm khoảng ${M.UNIT.share} phần trắc nghiệm.</p>`,
    cam: { target: [ST.map, 0, 1.5], az: 0, el: 62, dist: 80 }, lit: 'w46', look: {}, scene: 'map',
    fig: "Ba mươi sáu tác phẩm quanh một vùng biển",
  },
  {
    kicker: '2.1', title: "Đền Trắng và ziggurat của nó", sub: "một ngọn núi bằng gạch bùn, ngôi nhà của một vị thần",
    body: `
      ${plate(12)}
      <p class="lede">Ở Uruk, một trong những thành phố đầu tiên, người Sumer dựng một nền gạch bùn cao khoảng ${M.ZIG.m} m và đặt lên đó một ngôi đền quét vôi trắng để nó sáng rực trên đồng bằng phẳng: <b>Đền Trắng</b>, có lẽ dành cho <b>${M.ZIG.god}</b>, thần bầu trời.</p>
      <p><b>Ziggurat</b> là một nền bậc thang hoặc nền dốc: một ngọn núi nhân tạo đưa ngôi đền đến gần trời hơn. Gạch bùn là vật liệu sẵn có (Lưỡng Hà ít đá và gỗ); các bức tường dốc của nó được xây thành từng lớp và ốp mặt để chống mưa.</p>
      <p>Đường lên không thẳng. Cầu thang dẫn lên một bên rồi đường đi rẽ hướng, một <b>lối vào trục gấp khúc</b>, nên điện thờ không bao giờ hiện ra thẳng trước mắt và việc đi lên trở thành một nghi lễ. Bên trong, các thầy tu giữ tượng thần và nhận lễ vật; dân thường chỉ nhìn ngôi đền từ bên dưới. Tôn giáo và thành phố là một: ngôi đền đứng ở trung tâm đời sống và nền kinh tế của Uruk.</p>
      <p>Trong kì thi: ziggurat là bối cảnh đồ sộ cho việc thờ cúng (thuật ngữ của CED), và mối liên hệ giữa độ cao, tôn giáo và quyền lực của thành phố.</p>
      <p>Hình này xếp ziggurat từng lớp một, đặt ${red('temple')} lên đỉnh và đưa ${blue("trục gấp khúc")} đi lên đến cửa hông của nó.</p>`,
    cam: { target: [ST.zig, 1.4, 0.5], az: 30, el: 26, dist: 32 }, lit: 'temple', look: {}, scene: 'zig',
    fig: "Một ziggurat và trục gấp khúc của nó",
  },
  {
    kicker: '2.1', title: "Phiến đá của vua Narmer", sub: "một vị vua thống nhất Ai Cập, ở buổi đầu của các quy ước",
    body: `
      ${plate(13)}
      <p class="lede">Một phiến đá greywacke hình khiên cao khoảng ${M.NARMER.cm} cm, được tìm thấy ở Hierakonpolis năm ${M.NARMER.found}, chạm phù điêu nổi thấp ở cả hai mặt vào khoảng năm 3000 BCE.</p>
      <p>Nó mang dạng một chiếc bảng nghiền mĩ phẩm, được nâng lên thành vật nghi lễ. Ở một mặt, Narmer đội vương miện trắng của <b>Thượng Ai Cập</b>; ở mặt kia là vương miện đỏ của <b>Hạ Ai Cập</b>: người ta thường đọc nó như một bản ghi sự thống nhất Ai Cập dưới một vị vua, dù việc nó ghi lại một sự kiện có thật hay chỉ là một lời tuyên bố vẫn còn tranh luận.</p>
      <p>Ở đây, các quy ước của nghệ thuật Ai Cập xuất hiện gần như đầy đủ. Các cảnh được đặt trong các <b>băng</b> trên các <b>đường nền</b>. Nhà vua được thể hiện theo <b>góc nhìn kết hợp</b> (đầu và chân nhìn nghiêng, mắt và vai nhìn thẳng) và theo <b>tỉ lệ thứ bậc</b>: ông lớn hơn nhiều so với kẻ thù bị ông túm tóc, và còn lớn hơn người mang dép cho ông. Horus, thần chim ưng, giữ vùng đất bị chinh phục bằng một sợi dây: nhà vua hành động cùng các vị thần.</p>
      <p>Trong kì thi: tỉ lệ thứ bậc và các băng là những hình thức sơ khai của tự sự lịch sử, và nhà vua mang tính thần thánh.</p>
      <p>Hình này: ${red("Narmer")}, giơ cao chùy, và ${blue("kẻ thù đang quỳ")}, trong các băng của phiến đá.</p>`,
    cam: { target: [ST.narmer, 2.0, 0], az: 8, el: 6, dist: 17 }, lit: 'narmer', look: {}, scene: 'narmer',
    fig: "Các băng và tỉ lệ thứ bậc",
  },
  {
    kicker: '2.1', title: "Các tượng cúng từ Eshnunna", sub: "những người thờ cúng không bao giờ ngừng cầu nguyện",
    body: `
      ${plate(14)}
      <p class="lede">Năm 1933–34, các nhà khai quật của Viện Phương Đông tìm thấy ${M.VOTIVE.n} bức tượng được chôn cùng nhau dưới nền Đền Vuông ở Eshnunna (Tell Asmar): những người đàn ông và phụ nữ đứng, bức cao nhất khoảng ${M.VOTIVE.tallest} cm.</p>
      <p>Đó là các <b>tượng cúng</b>: những vật thay thế cho người thờ cúng đã bỏ tiền làm ra chúng, được đặt trong đền để cầu nguyện thay họ trước tượng thần. Hai tay họ chắp trước ngực, có người cầm một chiếc chén; đôi mắt rất lớn, khảm bằng vỏ sò và đá vôi đen, mở to trong sự chú tâm vĩnh viễn.</p>
      <p>Các hình khối được đơn giản hóa: hình trụ và hình nón cho thân và váy, đối xứng và nhìn thẳng. Thạch cao mềm và dễ chạm khắc; phần khảm cho đôi mắt sức mạnh. Các tượng có kích thước khác nhau, và những tượng lớn hơn được đọc là thần hoặc các nhà tài trợ quan trọng hơn, nhưng chúng cùng một tư thế: điều quan trọng là hình tượng chứ không phải cá nhân.</p>
      <p>Trong kì thi: chức năng (thờ cúng thay cho người khác) định hình hình thức (tính chính diện, ánh nhìn), và tôn giáo Sumer ở trung tâm thành phố.</p>
      <p>Hình này: nhóm tượng trên bệ, ${red('eyes')} của chúng màu đỏ.</p>`,
    cam: { target: [ST.votive, 1.4, 0], az: 14, el: 14, dist: 18 }, lit: 'eyes', look: {}, scene: 'votive',
    fig: "Một cộng đồng tín đồ bằng đá",
  },
  {
    kicker: '2.1', title: "Thư lại ngồi", sub: "một viên chức giống như thật, dành cho lăng mộ",
    body: `
      ${plate(15)}
      <p class="lede">Một thư lại ngồi xếp bằng, cuộn giấy papyrus trải trên đùi, bàn tay ông xưa kia từng cầm một chiếc bút lông. Đá vôi sơn màu, cao ${M.SCRIBE.cm} cm, được Auguste Mariette tìm thấy ở Saqqara năm ${M.SCRIBE.found}.</p>
      <p>Đôi mắt ông khảm pha lê thạch anh gắn trong đồng, và dường như dõi theo người xem. Cơ thể ông mềm mại: lồng ngực chùng, cái bụng phệ trên chiếc váy kilt. Hãy so với thân hình lí tưởng hóa, vạm vỡ của vua Menkaura: nghệ thuật Ai Cập phân biệt các thứ bậc, và <b>chủ nghĩa tự nhiên</b> thuộc về thứ bậc thấp hơn. Thư lại là một viên chức quan trọng, biết chữ trong một xã hội ít người biết chữ, nhưng ông phục vụ nhà vua.</p>
      <p>Như hầu hết tượng lăng mộ Ai Cập, ông được làm ra để chứa <b>ka</b> (sinh lực) sau khi chết, để người thư lại có thể tiếp tục sống và phục vụ ở thế giới bên kia. Bức tượng được dự định tồn tại mãi mãi, làm bằng đá, sơn để trông như còn sống.</p>
      <p>Trong kì thi: thứ bậc được thể hiện bằng lí tưởng hóa so với chủ nghĩa tự nhiên, và chức năng của tượng ka.</p>
      <p>Hình này: ${red('scribe')}, đôi mắt khảm, và ${blue('papyrus')} trải trên đùi.</p>`,
    cam: { target: [ST.scribe, 1.0, 0], az: 18, el: 12, dist: 10 }, lit: 'scribe', look: {}, scene: 'scribe',
    fig: "Ngồi, tỉnh táo, sẵn sàng viết",
  },
  {
    kicker: '2.1', title: "Cờ hiệu Ur", sub: "chiến tranh ở một mặt, hòa bình ở mặt kia",
    body: `
      ${plate(16)}
      <p class="lede">Một chiếc hộp gỗ rỗng cao ${M.UR.h} cm và dài ${M.UR.l} cm, các mặt bên khảm vỏ sò, đá vôi đỏ và lapis lazuli, được Leonard Woolley tìm thấy ở Nghĩa trang Hoàng gia tại Ur năm ${M.UR.found}. Công dụng của nó chưa rõ: Woolley cho rằng đó là một cờ hiệu cắm trên cột; cũng có thể nó là hộp cộng hưởng của một nhạc cụ.</p>
      <p>Mỗi mặt dài có ba <b>băng</b>, đọc từ dưới lên trên. Ở mặt <b>Chiến tranh</b>, những cỗ xe do lừa kéo giẫm lên kẻ thù, binh lính dẫn tù binh, và trên cùng là nhà vua đứng giữa họ. Ở mặt <b>Hòa bình</b>, những người đàn ông mang gia súc và hàng hóa đến, và trên cùng nhà vua cùng thần dân dự tiệc theo tiếng đàn lia.</p>
      <p>Nhà vua lớn hơn tất cả mọi người: đầu ông phá khung của băng trên cùng (<b>tỉ lệ thứ bậc</b>). Chất liệu nói lên việc buôn bán: lapis lazuli đến từ Afghanistan, xa về phía đông. Chiếc hộp được chôn cùng giới thượng lưu đã chết của Ur, giữa nhiều của cải khác.</p>
      <p>Trong kì thi: các băng như một cách kể chuyện, tỉ lệ thứ bậc, và chất liệu như bằng chứng của một mạng lưới buôn bán rộng lớn.</p>
      <p>Hình này xoay chiếc hộp từ mặt Chiến tranh sang mặt Hòa bình: ${red('red')}, nhà vua ở trên cùng.</p>`,
    cam: { target: [ST.ur, 1.3, 0], az: 0, el: 14, dist: 17 }, lit: 'king', look: {}, scene: 'ur',
    fig: "Chiến tranh và Hòa bình, trong các băng",
  },
  {
    kicker: '2.1', title: "Các Đại kim tự tháp và tượng Đại Nhân sư", sub: "những ngôi mộ cho các vị vua-thần ở Giza",
    body: `
      ${plate(17)}
      <p class="lede">Ba vị vua của Vương triều thứ Tư xây lăng mộ của mình trên cao nguyên Giza: kim tự tháp của Khufu, khi mới xây cao khoảng ${M.PYR[0].h} m và mỗi cạnh ${M.PYR[0].b} m; của con trai ông là Khafre, nhỏ hơn một chút; của Menkaure, khoảng ${M.PYR[2].h} m.</p>
      <p>Kim tự tháp phát triển từ <b>mastaba</b> (ngôi mộ mái bằng) và kim tự tháp bậc thang của Djoser; kim tự tháp nhẵn, đúng dạng đã đạt được ở thế hệ trước Khufu. Các khối đá vôi đẽo được khai thác ngay tại chỗ và ốp mặt bằng đá vôi trắng mịn từ Tura, nay gần như mất hết. Mỗi kim tự tháp có một đền tang lễ áp vào và một con đường đắp cao xuống đền thung lũng cạnh sông Nile.</p>
      <p>Hình dạng này có thể gợi tia nắng mặt trời hoặc gò đất của sự sáng tạo: pharaoh, con trai của thần mặt trời Ra, sẽ bay lên để gia nhập các vị thần. <b>Đại Nhân sư</b>, dài khoảng ${M.SPHINX.l} m, được tạc từ nền đá gốc cạnh con đường đắp cao của Khafre, ghép thân sư tử với đầu nhà vua đội khăn hoàng gia: sức mạnh và sự canh giữ cùng một thể.</p>
      <p>Trong kì thi: sự trường tồn và tín ngưỡng thần mặt trời, nhà vua là thần, và công trình là sản phẩm của một nhà nước có thể tổ chức lao động ở quy mô này.</p>
      <p>Hình này dựng ba kim tự tháp theo thứ tự chúng được xây: ${red('Khufu’s')} màu đỏ, ${blue("Nhân sư")} màu xanh lam.</p>`,
    cam: { target: [ST.giza - 6, 1, 7.5], az: 20, el: 34, dist: 74 }, lit: 'khufu', look: {}, scene: 'giza',
    fig: "Ba kim tự tháp, theo thứ tự",
  },
  {
    kicker: '2.1', title: "Vua Menkaura và hoàng hậu", sub: "quy chuẩn của thân thể hoàng gia",
    body: `
      ${plate(18)}
      <p class="lede">Một vị vua và hoàng hậu đứng cạnh nhau trước một tấm đá greywacke, cao ${M.MENK.cm} cm, được tìm thấy năm ${M.MENK.found} trong đền thung lũng của Menkaura ở Giza. Phần dưới bị bỏ dở.</p>
      <p>Nhà vua có thân hình <b>lí tưởng</b>: vai rộng, eo thon, khuôn mặt trẻ, khăn hoàng gia và râu giả. Ông bước tới bằng chân trái, nhưng trọng lượng vẫn dồn đều lên hai chân và hai tay buông xuôi hai bên, nắm chặt. Ông không đi: bước chân là một dấu hiệu, không phải một chuyển động. Hoàng hậu ôm ông, một tay vòng sau lưng và một tay đặt lên cánh tay ông; thân thể bà lộ ra qua chiếc váy ôm sát.</p>
      <p>Các nhân vật không bao giờ rời khối đá: tấm đá lưng và phần đá giữa chân và thân vẫn còn nguyên. Đây là <b>quy chuẩn</b> tỉ lệ của Ai Cập, được dùng qua nhiều thế kỉ: chính diện, đối xứng, trường tồn. Đặt trong đền thung lũng, bức tượng có thể nhận lễ vật và chứa <b>ka</b> của nhà vua.</p>
      <p>Trong kì thi: quy chuẩn và sự tiếp nối của nó, ka, và tư thế bước đi mà các tượng kouros Hy Lạp tiếp nhận.</p>
      <p>Hình này: ${red("chân trái bước tới")} của nhà vua, ${blue("cánh tay ôm")} của hoàng hậu, cả hai gắn liền với tấm đá.</p>`,
    cam: { target: [ST.menkaura, 1.5, 0], az: 16, el: 8, dist: 12 }, lit: 'pair', look: {}, scene: 'menkaura',
    fig: "Một bước đi không chuyển động",
  },
  {
    kicker: '2.1', title: "Đền Amun-Re và Sảnh nhiều cột", sub: "một rừng cột và cửa sổ trên cao, ở Karnak",
    body: `
      ${plate(20)}
      <p class="lede">Karnak, ngôi đền lớn của thần Amun-Re gần Thebes (nay là Luxor), được hết pharaoh này đến pharaoh khác mở rộng suốt khoảng hai nghìn năm. <b>Sảnh nhiều cột</b> (hypostyle; một sảnh có mái đặt trên các cột) của nó, rộng khoảng ${K.w} × ${K.d} m, được xây dưới thời Seti I và Ramesses II.</p>
      <p>Sảnh có ${K.cols} cột xếp thành ${K.rows} hàng. ${K.nave} cột dọc lối giữa cao khoảng ${K.tall} m, với đầu cột hình hoa papyrus nở; những cột còn lại cao khoảng ${K.short} m, với đầu cột hình nụ khép. Mái giữa cao hơn để lại một dải tường phía trên các mái bên thấp, được đục các ô lưới đá: đó là <b>cửa sổ trên cao</b> (clerestory), ví dụ của CED về một sáng tạo của Ai Cập mà kiến trúc sau này (basilica La Mã, nhà thờ Kitô giáo) sẽ dùng lại.</p>
      <p>Đền được vào qua những cổng đồ sộ có tường dốc (<b>pylon</b>), và càng gần nơi cung thánh, nơi chỉ nhà vua và các thầy tu được vào, thì càng tối và thấp. Các cột, được chạm khắc và sơn hình cây cỏ, gợi lên đầm lầy của sự sáng tạo. Dân thường chỉ ở các sân ngoài.</p>
      <p>Trong kì thi: cửa sổ trên cao, ngôi đền có pylon, và kiến trúc hạn chế sự tiếp cận khi đến gần thần.</p>
      <p>Hình này: ${red('clerestory')} giữa mái cao và mái thấp, và ${blue('light')} qua đó di chuyển trong ngày.</p>`,
    cam: { target: [ST.karnak, 1.6, 0], az: 0, el: 26, dist: 34 }, lit: 'clerestory', look: {}, scene: 'karnak',
    fig: "Một mái nâng cao, một cửa sổ trên cao",
  },
  {
    kicker: '2.1', title: "Akhenaten, Nefertiti và ba người con gái", sub: "một vị thần mới, một phong cách mới",
    body: `
      ${plate(22)}
      <p class="lede">Một phiến đá vôi nhỏ, ${M.AMARNA.h} × ${M.AMARNA.w} cm, chạm <b>phù điêu chìm</b> (các hình được khoét vào bề mặt): một bàn thờ gia đình từ kinh đô mới Amarna của Akhenaten.</p>
      <p>Akhenaten đoạn tuyệt với tôn giáo cũ và đưa <b>Aten</b>, đĩa mặt trời, lên thành vị thần duy nhất của nhà nước. Ở đây, Aten chiếu sáng gia đình hoàng gia, các tia sáng của nó kết thúc bằng những bàn tay, một số cầm <b>ankh</b>, dấu hiệu của sự sống. Nhà vua và hoàng hậu ngồi đối diện nhau; ông nâng một cô con gái lên để hôn, những người khác chơi đùa trên đùi và vai Nefertiti.</p>
      <p><b>Phong cách Amarna</b> là một sự rời bỏ có chủ ý quy chuẩn: đầu dài, vai hẹp, bụng mềm và hông rộng, đường nét uốn cong, và một gia đình được thể hiện với sự âu yếm thay vì trang trọng. Chỉ nhà vua và gia đình ông mới có thể đến gần Aten trực tiếp; những bàn thờ như vậy cho phép triều thần thờ Aten thông qua họ. Sau khi Akhenaten qua đời, các vị thần cũ và phong cách cũ quay trở lại, và Amarna bị bỏ hoang.</p>
      <p>Trong kì thi: thời kì Amarna là “cải cách văn hóa và cách mạng phong cách” theo CED, một sự đứt gãy ngắn ngủi trong một truyền thống dài.</p>
      <p>Hình này: ${red("tia sáng của Aten")} vươn xuống gia đình, ${blue('daughters')} màu xanh lam.</p>`,
    cam: { target: [ST.amarna, 1.7, 0], az: 0, el: 6, dist: 13 }, lit: 'aten', look: {}, scene: 'amarna',
    fig: "Những tia sáng kết thúc bằng bàn tay",
  },
  {
    kicker: '2.1', title: "Cuộc phán xét cuối cùng của Hunefer", sub: "một trang từ Sách của Người chết",
    body: `
      ${plate(24)}
      <p class="lede">Một cuộn giấy papyrus vẽ màu cao khoảng ${M.HUNEFER.cm} cm, từ ngôi mộ của Hunefer, một ký lục hoàng gia: một tờ trong <b>Sách của Người Chết</b> của ông, những thần chú dẫn dắt người chết qua thế giới bên kia.</p>
      <p>Đọc từ trái sang phải, đây là một <b>tự sự liên tục</b>. Thần đầu chó rừng <b>Anubis</b> dẫn Hunefer vào, rồi trông coi chiếc cân nơi trái tim ông được cân với chiếc lông vũ của <b>Maat</b> (chân lí, trật tự). Ammit, nửa cá sấu, nửa sư tử, nửa hà mã, chờ nuốt trái tim nếu nó nặng vì tội lỗi. Thần đầu cò quăm <b>Thoth</b> ghi lại kết quả; <b>Horus</b> dẫn Hunefer đã được minh oan đến trước <b>Osiris</b> đang ngồi trên ngai, với Isis và Nephthys phía sau. Ở dải phía trên, Hunefer quỳ trước các vị thần.</p>
      <p>Các hình tuân theo quy ước: góc nhìn kết hợp, đường nền, tỉ lệ theo thứ bậc (Osiris ngồi trên ngai dưới tán). Chữ và hình phối hợp với nhau, như trong một bản thảo.</p>
      <p>Trong kì thi: tín ngưỡng tang lễ của Ai Cập, sự phán xét và tái sinh, và tự sự được đọc theo trình tự.</p>
      <p>Hình: chiếc cân, khi được đẩy nhẹ, lắc rồi cân bằng: ${red('heart')} không nặng hơn ${blue('feather')}.</p>`,
    cam: { target: [ST.hunefer, 1.4, 0], az: 0, el: 10, dist: 22 }, lit: 'heart', look: {}, scene: 'hunefer',
    fig: "Trái tim đặt đối với chiếc lông vũ",
  },
  {
    kicker: '2.1', title: "Lamassu từ thành lũy của Sargon II", sub: "những người canh giữ cổng cung điện",
    body: `
      ${plate(25)}
      <p class="lede">Ở cổng thủ đô mới Dur Sharrukin (Khorsabad) của Sargon II có những cặp <b>lamassu</b>: bò có cánh với đầu người có râu, được đẽo từ những khối thạch cao tuyết hoa nguyên khối cao khoảng ${M.LAMASSU.m} m.</p>
      <p>Chúng vừa là phù điêu, vừa là điêu khắc tròn, vẫn còn dính liền với tường của cổng. Nhìn từ phía trước, sinh vật đứng yên, hai chân trước khép lại; nhìn từ bên cạnh, nó sải bước với bốn chân. Gộp lại thành <b>${M.LAMASSU.legs} chân</b>: nhà điêu khắc thể hiện đầy đủ từng góc nhìn, thay vì một thân thể nhìn từ một điểm duy nhất.</p>
      <p>Chiếc mũ có sừng đánh dấu thần tính; đầu người là trí tuệ, thân bò là sức mạnh, đôi cánh là tốc độ của đại bàng. Lamassu có tính <b>trừ tà (apotropaic)</b>: chúng xua đuổi điều ác và khiến bất kì ai bước vào phải kính sợ. Cung điện Tân Assyria, được phòng thủ kiên cố, tuyên bố quyền lực của nhà vua, như CED nêu; các phù điêu bên trong thể hiện các cuộc chinh phạt và săn bắn của ông.</p>
      <p>Trong kì thi: năm chân (một góc nhìn khái niệm, không phải quang học), và nghệ thuật cung điện như tuyên truyền của hoàng gia.</p>
      <p>Hình xoay lamassu từ chính diện sang cạnh bên rồi trở lại: ${red("chân thứ năm")} xuất hiện.</p>`,
    cam: { target: [ST.lamassu, 1.4, 0], az: 0, el: 10, dist: 16 }, lit: 'fifth', look: {}, scene: 'lamassu',
    fig: "Năm chân, hai góc nhìn",
  },
  {
    kicker: '2.1', title: "Quảng trường Agora của Athens", sub: "trái tim rộng mở của một nền dân chủ",
    body: `
      ${plate(26)}
      <p class="lede">Agora của Athens là trung tâm công dân của thành phố trong khoảng bảy trăm năm mươi năm, từ khoảng ${-M.AGORA_SPAN[0]} TCN đến ${M.AGORA_SPAN[1]} SCN: một không gian mở được bao quanh bởi các công trình công cộng, có <b>Đường Panathenaic</b> băng qua, dẫn đoàn rước lớn của thành phố lên Acropolis.</p>
      <p>Tác phẩm của CED là một <b>bản vẽ mặt bằng</b>, vì các công trình hầu như chỉ còn lại móng. Ở phía tây có các công trình của nền dân chủ: <b>Bouleuterion</b>, nơi hội đồng họp, và <b>Tholos</b> hình tròn, nơi ủy ban thường trực của hội đồng ăn và ngủ. Những <b>stoa</b> dài (hành lang cột có mái) chạy dọc quảng trường, dùng cho buôn bán, tòa án và triết học: Zeno giảng dạy ở Stoa Sơn họa, và phái Khắc kỉ (Stoic) được đặt tên theo đó. Trên ngọn đồi phía tây là đền Hephaistos.</p>
      <p>Agora thay đổi theo từng thời kì. Các vị vua Hy Lạp hóa tặng thêm các stoa (Stoa của Attalos, dài khoảng 115 m, được xây lại vào những năm 1950); dưới thời La Mã, một nhà hòa nhạc, Odeion của Agrippa, lấp đầy trung tâm trống.</p>
      <p>Trong kì thi: kiến trúc phục vụ các lí tưởng công dân (dân chủ, tranh luận, thương mại), và một địa điểm phát triển qua nhiều thế kỉ.</p>
      <p>Hình dựng các công trình lên theo từng thời kì: ${red('red')} công trình của hội đồng, ${blue('blue')} Đường Panathenaic.</p>`,
    cam: { target: [ST.agora - 0.5, 0, 0], az: 0, el: 60, dist: 56 }, lit: 'ag_civic', look: {}, scene: 'agora',
    fig: "Mặt bằng, theo từng thời kì",
  },
  {
    kicker: '2.1', title: "Kore mặc peplos từ Acropolis", sub: "một thiếu nữ được tô màu, và cô có thể là ai",
    body: `
      ${plate(28)}
      <p class="lede">Một thiếu nữ đứng cao khoảng ${M.KORE.m} m, bằng đá cẩm thạch với các chi tiết được tô màu, tìm thấy trên Acropolis năm ${M.KORE.found}. Cô bị chôn trong đống đổ nát sau khi người Ba Tư cướp phá Athens năm 480 TCN.</p>
      <p><b>Kore</b> (thiếu nữ; số nhiều korai) là tượng nữ mặc y phục, đối ứng với kouros. Tư thế của cô nhìn thẳng, hai chân khép, và cô có <b>nụ cười cổ phong (Archaic smile)</b>. Cánh tay phải buông thõng bên hông; cẳng tay trái, nay đã mất, từng đưa ra phía trước và có lẽ cầm một lễ vật, được tạc riêng và gắn vào một lỗ khớp.</p>
      <p>Cô được đặt tên theo <b>peplos</b>, chiếc váy len dày mà cô dường như đang mặc. Dấu vết sơn kể một câu chuyện khác: chúng cho thấy những dải thú chạy dọc phía trước, và một số học giả, trong đó có Vinzenz Brinkmann trong bản phục dựng có màu của ông, đọc chiếc váy là y phục của một nữ thần, khiến cô không phải là một thiếu nữ dâng cúng mà là một nữ thần, Artemis hoặc Athena. Điêu khắc Hy Lạp được tô màu; màu trắng của nó là do mất màu, không phải nguyên bản.</p>
      <p>Trong kì thi: kiểu kore, phong cách cổ phong, và một cách diễn giải thay đổi theo bằng chứng mới (phân tích sơn).</p>
      <p>Hình: ${red("cẳng tay đã mất")} của cô đỏ lên, và ${blue('paint')} của cô, hiện ra rồi biến mất.</p>`,
    cam: { target: [ST.kore, 1.5, 0], az: 16, el: 8, dist: 12 }, lit: 'kore', look: {}, scene: 'kore',
    fig: "Một cẳng tay đưa ra, và lớp sơn",
  },
  {
    kicker: '2.1', title: "Quan tài đá của đôi vợ chồng", sub: "một cặp vợ chồng Etruscan trong bữa tiệc vĩnh cửu",
    body: `
      ${plate(29)}
      <p class="lede">Hai vợ chồng cùng nằm dựa trên trường kỉ dự tiệc, cao ${M.SPOUSES.h} m và dài ${M.SPOUSES.l} m, bằng đất nung, tìm thấy năm ${M.SPOUSES.found} trong nghĩa địa Banditaccia ở Cerveteri. Dù tên gọi là vậy, nó chứa tro hỏa táng.</p>
      <p>Họ tựa vào gối, tay chồng quàng qua vai vợ, bàn tay họ từng cầm một chiếc chén, nước hoa hoặc thức ăn. Gương mặt họ có nụ cười cổ phong và đôi mắt hạnh nhân, tóc xõa thành những bím dài, thân thể dẹt dần từ eo trở xuống: phần thân trên mang sức sống của tác phẩm.</p>
      <p>Người vợ nằm dựa trong bữa tiệc ngang hàng với chồng. Phụ nữ Hy Lạp thuộc tầng lớp cao không dùng bữa cùng nam giới, và các nhà văn Hy Lạp sửng sốt trước tập tục Etruscan; cỗ quan tài cho thấy phụ nữ Etruscan tham gia đời sống xã hội và công cộng. Đất sét cho phép nặn và nung một tác phẩm lớn: nó được làm thành hai nửa.</p>
      <p>Trong kì thi: nghệ thuật tang lễ Etruscan, bữa tiệc trong cái chết, và địa vị của phụ nữ như bối cảnh.</p>
      <p>Hình: ${red('wife')} và ${blue('husband')}, nằm dựa cùng nhau trên một trường kỉ.</p>`,
    cam: { target: [ST.spouses, 1.1, 0], az: 12, el: 14, dist: 15 }, lit: 'wife', look: {}, scene: 'spouses',
    fig: "Nằm dựa bên nhau",
  },
  {
    kicker: '2.1', title: "Mộ Triclinium", sub: "một phòng ăn được vẽ cho người chết",
    body: `
      ${plate(32)}
      <p class="lede">Một hầm mộ đào vào đá tufa mềm ở Tarquinia, tìm thấy năm ${M.TRICLINIUM.found}, tường được vẽ fresco: bữa tiệc trên tường sau, các vũ công và nhạc công trên tường hai bên.</p>
      <p>Ngôi mộ được đặt tên theo <b>triclinium</b>, phòng ăn có ba trường kỉ. Trên tường sau, các cặp đôi nằm dựa trên trường kỉ, được người hầu phục vụ; ở hai bên, nam nữ nhảy múa giữa cây cối và chim chóc, với đàn lia và sáo đôi. Các nhân vật sống động, có đường viền và được tô màu phẳng; trần được vẽ như một mái đầu hồi, nên căn phòng là một ngôi nhà.</p>
      <p>Ngôi mộ là nhà của người chết, và bữa tiệc cùng điệu múa có thể thể hiện tiệc tang, hoặc cuộc sống mà người chết sẽ tiếp tục. Các bức tranh đã được bóc khỏi tường để bảo tồn và nay nằm trong bảo tàng ở Tarquinia. Nghệ thuật Etruscan được biết chủ yếu qua các ngôi mộ và qua những gì các tác giả bên ngoài nói về nó: rất ít văn học Etruscan còn sót lại.</p>
      <p>Trong kì thi: tập tục tang lễ, ngôi mộ giống ngôi nhà, và mức độ văn hóa Etruscan được dựng lại từ các ngôi mộ.</p>
      <p>Hình: căn phòng được cắt mở, ${red('banqueters')} trên tường sau, ${blue('dancers')} trên các tường bên.</p>`,
    cam: { target: [ST.triclinium, 1.2, 0], az: 26, el: 20, dist: 18 }, lit: 'banquet', look: {}, scene: 'triclinium',
    fig: "Bữa tiệc trên tường",
  },
  {
    kicker: '2.1', title: "Bình krater Niobid", sub: "các hình trong không gian, trên một chiếc bình hình người đỏ",
    body: `
      ${plate(33)}
      <p class="lede">Một calyx krater (bình rộng miệng để pha rượu với nước), cao ${M.KRATER.cm} cm, được vẽ ở Athens bởi nghệ sĩ gọi là <b>Họa sĩ Niobid</b> và tìm thấy ở Orvieto, thuộc Etruria.</p>
      <p>Trong kĩ thuật <b>hình người đỏ (red-figure)</b>, họa sĩ phủ nền bằng men đen bóng và để các hình giữ màu đất sét, vẽ chi tiết bằng cọ. Ở một mặt, Apollo và Artemis bắn các con của Niobe, người từng khoe có nhiều con hơn mẹ của họ: câu chuyện về sự kiêu ngạo bị trừng phạt. Ở mặt kia, Herakles và Athena đứng giữa các anh hùng.</p>
      <p>Các hình không đứng trên một đường duy nhất ở dưới đáy. Chúng đứng trên nhiều <b>đường nền</b> ở các độ cao khác nhau, lên xuống một sườn đồi, một số bị địa hình che khuất một phần: một nỗ lực thể hiện không gian. Nhiều khả năng nó phản ánh những bức tranh tường đã mất của Polygnotos, mà các tác giả cổ đại từng mô tả theo cách này.</p>
      <p>Trong kì thi: kĩ thuật hình người đỏ, bước chuyển sang chiều sâu không gian, và một chiếc bình Hy Lạp được buôn bán đến Etruria (người Etruscan rất quý chúng).</p>
      <p>Hình xoay chiếc krater: ${red("đường nền")} ở các độ cao khác nhau, các nhân vật đứng trên chúng.</p>`,
    cam: { target: [ST.krater, 1.6, 0], az: 0, el: 16, dist: 14 }, lit: 'grounds', look: {}, scene: 'krater',
    fig: "Các đường nền ở độ cao khác nhau",
  },
  {
    kicker: '2.1', title: "Bia mộ của Hegeso", sub: "nỗi đau lặng lẽ ở Athens thời Cổ điển",
    body: `
      ${plate(36)}
      <p class="lede">Một bia mộ bằng đá cẩm thạch cao khoảng ${M.HEGESO.m} m từ nghĩa địa Kerameikos của Athens, tìm thấy năm ${M.HEGESO.found}. Dòng chữ khắc ghi tên Hegeso, con gái của Proxenos.</p>
      <p>Hegeso ngồi trên ghế, chân đặt trên ghế để chân, và nhìn thứ cô vừa lấy từ hộp trang sức mà cô hầu đưa ra: một chiếc vòng cổ, từng được tô màu, nay đã mất. Cảnh được đóng khung như mặt tiền một ngôi đền nhỏ (một <b>naiskos</b>), với các cột ốp tường và một đầu hồi. Nếp áo ôm sát rồi rủ xuống thành những nếp sâu; các nhân vật điềm tĩnh, lí tưởng hóa và hướng vào bên trong: sự tiết chế Cổ điển.</p>
      <p>Tấm bia cho thấy một phụ nữ thuộc gia đình khá giả trong vai trò gia đình mà xã hội mong đợi ở cô (đồ trang sức như của hồi môn và địa vị). Nó tôn vinh người chết và an ủi người sống, như nhiều phù điêu mộ ở Athens cuối thế kỉ thứ năm TCN, và nó được cho là của xưởng Kallimachos.</p>
      <p>Trong kì thi: phong cách Cổ điển trong một tác phẩm riêng tư, tang lễ, và các vai trò giới mà nó ghi lại.</p>
      <p>Hình: ${red("Hegeso")} ngồi, ${blue('maid')} đứng, và chiếc vòng cổ màu đỏ mà lớp sơn từng cho thấy.</p>`,
    cam: { target: [ST.hegeso, 1.8, 0], az: 0, el: 6, dist: 14 }, lit: 'hegeso', look: {}, scene: 'hegeso',
    fig: "Một chiếc vòng cổ từng được tô màu",
  },
  {
    kicker: '2.1', title: "Đại tế đàn Zeus và Athena ở Pergamon", sub: "các vị thần chống lại người khổng lồ, tràn ra khỏi khung",
    body: `
      ${plate(38)}
      <p class="lede">Một bàn thờ đồ sộ được xây ở Pergamon, một vương quốc Hy Lạp hóa ở Tiểu Á, khoảng 175 TCN: một nền cao với hàng cột Ionic ở trên và một cầu thang lớn khoét vào mặt trước. Được khai quật năm ${M.PERG.dug}, nó được đưa về Berlin, nơi nó được dựng lại trong một bảo tàng.</p>
      <p>Quanh chân bàn thờ có một diềm tường dài khoảng ${M.PERG.frieze} m và cao ${M.PERG.fh} m: <b>Gigantomachy</b>, trận chiến giữa các vị thần và người khổng lồ. Athena túm tóc một người khổng lồ trong khi Nike đội vòng nguyệt quế cho bà; Zeus ném sét. Các hình được tạc bằng phù điêu rất cao, xoắn vặn, gắng sức, gương mặt đầy đau đớn: kịch tính và cảm xúc kiểu <b>Hy Lạp hóa</b>. Gần cầu thang, một số người khổng lồ bò ra khỏi diềm tường lên các bậc mà người thờ phụng bước lên, phá vỡ ranh giới giữa nghệ thuật và không gian của người xem.</p>
      <p>Huyền thoại mang một thông điệp: các vua Attalid đã đánh bại người Gaul, và chiến thắng của các vị thần trước người khổng lồ được đọc là chiến thắng của văn minh trước man rợ, với Pergamon là Athens mới.</p>
      <p>Trong kì thi: phong cách Hy Lạp hóa (kịch tính, chuyển động, cảm xúc) và huyền thoại như tuyên truyền chính trị.</p>
      <p>Hình: ${red('frieze')} quanh chân bàn thờ, và ${blue('giants')} bò ra cầu thang.</p>`,
    cam: { target: [ST.pergamon, 0.9, 0.6], az: 26, el: 22, dist: 26 }, lit: 'frieze', look: {}, scene: 'pergamon',
    fig: "Một diềm tường tràn ra cầu thang",
  },
  {
    kicker: '2.1', title: "Tranh khảm Alexander từ Nhà của Faun", sub: "một bức tranh Hy Lạp, được chép lại bằng đá",
    body: `
      ${plate(40)}
      <p class="lede">Một tranh khảm lát sàn từ Nhà của Faun ở Pompeii, khung hình của nó rộng khoảng ${M.MOSAIC.w} × ${M.MOSAIC.h} m, làm từ ${M.MOSAIC.tesserae} viên đá nhỏ xíu được cắt (<b>tesserae</b>).</p>
      <p>Nó thể hiện Alexander Đại đế lao từ bên trái, không đội mũ, về phía vua Ba Tư Darius III. Darius, trên cỗ xe, quay lại với cánh tay giơ ra trong khi người đánh xe quất ngựa chạy đi. Trận chiến có lẽ là Issus (333 TCN). Những ngọn giáo trên nền trời, một con ngựa nhìn từ phía sau với <b>phép rút gọn (foreshortening)</b> sắc nét, gương mặt một người lính phản chiếu trong chiếc khiên, các mảng đổ bóng và ánh sáng: ảo giác về không gian và khối là của một họa sĩ.</p>
      <p>Gần như chắc chắn nó là bản sao của một bức tranh Hy Lạp khoảng 315 TCN, có lẽ của Philoxenos xứ Eretria, nay đã mất. Một gia đình La Mã giàu có ở Pompeii cho lát nó trong nhà hơn hai thế kỉ sau đó một chút: người La Mã ngưỡng mộ và sưu tầm nghệ thuật Hy Lạp, và những bản sao như thế này là cách phần lớn nghệ thuật ấy còn tồn tại.</p>
      <p>Trong kì thi: tranh khảm như bằng chứng về hội họa Hy Lạp đã mất, thị hiếu của người La Mã với các mẫu Hy Lạp, và sự kịch tính của cái đầu quay lại.</p>
      <p>Hình đặt các tesserae vào, rồi vẽ ${red("Cuộc xung phong của Alexander")} và ${blue("Ánh nhìn của Darius")} lùi lại.</p>`,
    cam: { target: [ST.mosaic, 1.65, 0], az: 0, el: 6, dist: 18 }, lit: 'alexander', look: {}, scene: 'mosaic',
    fig: "Cú đấm và cái đầu ngoảnh lại",
  },
  {
    kicker: '2.1', title: "Võ sĩ quyền anh ngồi", sub: "nhà vô địch sau trận đấu",
    body: `
      ${plate(41)}
      <p class="lede">Một võ sĩ quyền anh bằng đồng, cao ${M.BOXER.m} m, ngồi rũ trên một tảng đá, đôi tay đeo găng đặt trên đầu gối, đầu ngẩng lên và nghiêng sang một bên. Tượng được tìm thấy ở Roma vào năm ${M.BOXER.found}, đã được chôn cất cẩn thận.</p>
      <p>Các nhà điêu khắc thời Hy Lạp hóa thể hiện điều mà các nhà điêu khắc thời Cổ điển bỏ qua: tuổi tác, nỗi đau, sự kiệt sức. Võ sĩ này là một lực sĩ mạnh mẽ, nhưng mũi gãy, tai sưng, mặt đầy vết cắt; đồng khảm đánh dấu máu. Ông đeo <b>caestus</b>, những dải da quấn quanh bàn tay. Ông đang nhìn lên người gọi mình, nhìn đối thủ kế tiếp, hay nhìn đám đông? Khoảnh khắc ấy được bỏ ngỏ.</p>
      <p>Tượng được đúc theo phương pháp <b>đúc sáp mất</b> thành nhiều mảnh rồi ghép lại: đồng cho phép tạo dáng mở ra không gian xung quanh. Chỉ còn rất ít tượng đồng cổ đại, vì phần lớn đã bị nấu chảy để lấy kim loại.</p>
      <p>Trong kì thi: chủ nghĩa tự nhiên và cảm xúc của thời Hy Lạp hóa, so sánh với những lực sĩ lí tưởng của thời Cổ điển (Doryphoros).</p>
      <p>Hình vẽ: ${red('head')} của ông ngẩng lên, ${blue('gloves')} của ông thả lỏng.</p>`,
    cam: { target: [ST.boxer, 1.1, 0], az: 20, el: 10, dist: 12 }, lit: 'boxer', look: {}, scene: 'boxer',
    fig: "Một võ sĩ quyền anh, ngẩng nhìn lên",
  },
  {
    kicker: '2.1', title: "Đền Pantheon", sub: "một mái vòm ôm trọn một khối cầu",
    body: `
      ${plate(46)}
      <p class="lede">Một đền thờ tất cả các vị thần, được xây lại ở Roma dưới thời hoàng đế Hadrian. Gian tròn của đền rộng ${P.d} m và cao ${P.d} m từ sàn đến đỉnh mái vòm: một khối cầu có kích thước đó sẽ vừa khít bên trong.</p>
      <p>Mái vòm làm bằng <b>bê tông</b>, đổ trên ván khuôn gỗ, dày ở chân và mỏng dần về phía đỉnh, cốt liệu càng lên cao càng nhẹ (đá bọt). Mái còn được làm nhẹ thêm nhờ các <b>ô trần lõm</b>, ${P.rings} vòng gồm ${P.coffers} ô lõm, và mở ra ở đỉnh thành <b>oculus</b>, rộng khoảng ${P.oculus} m, nguồn sáng duy nhất. Khi ngày trôi qua, vầng sáng mặt trời di chuyển trên các ô lõm và các bức tường.</p>
      <p>Bên ngoài, một <b>tiền sảnh cột</b> gồm ${P.cols} cột đá granite, ${P.front} cột ở mặt trước, có đầu hồi, trông như một ngôi đền Hy Lạp; nó che khuất phần thân tròn khỏi người đang đến gần, nên không gian rộng lớn bên trong là một bất ngờ. Dòng chữ khắc nêu tên Marcus Agrippa, người đã xây Pantheon trước đó: Hadrian giữ nguyên. Công trình tồn tại như một nhà thờ từ năm 609 CN.</p>
      <p>Trong kì thi: bê tông La Mã và mái vòm như một đổi mới kĩ thuật, việc ghép hiên kiểu Hy Lạp với gian tròn kiểu La Mã, và một không gian bên trong mang tính vũ trụ.</p>
      <p>Hình vẽ cắt đôi gian tròn: ${red('sphere')} vừa khít trong đó, và ${blue('sunlight')} qua oculus.</p>`,
    cam: { target: [ST.pantheon - 1.5, 2.0, 0], az: 18, el: 24, dist: 26 }, lit: 'sphere', look: {}, scene: 'pantheon',
    fig: "Khối cầu bên trong mái vòm",
  },
  {
    kicker: '2.1', title: "Quan tài Ludovisi chạm cảnh chiến trận", sub: "một trận chiến đông nghịt, một vị tướng bình thản",
    body: `
      ${plate(47)}
      <p class="lede">Một quan tài đá cẩm thạch cao ${M.LUDO.m} m, được tìm thấy ở Roma năm ${M.LUDO.found}, mặt trước được chạm nổi rất cao cảnh người La Mã giao chiến với người man rợ (người Goth, những nhân vật có râu).</p>
      <p>Không có mặt đất và không có khoảng trống: các thân người lấp đầy khung hình từ mép này sang mép kia (<b>horror vacui</b>). Trật tự ở đây mang tính đạo đức, không phải vật lí: người La Mã, mặc giáp và làm chủ tình thế, ở trên; người man rợ, ngã xuống và bị giẫm đạp, ở dưới. Ở giữa phía trên, vị tướng cưỡi ngựa không đội mũ, tay giang rộng, bình thản giữa hỗn loạn, không bị trận đánh chạm tới. Dấu X trên trán có thể là dấu của một tín đồ thần Mithras; ông được nhận diện, một cách dè dặt, là Hostilian, con trai của hoàng đế Decius.</p>
      <p>Phong cách rời xa sự cân bằng Cổ điển để tiến tới <b>thời kì Hậu Đế quốc</b>: các hình người chen chúc và chồng lên nhau, người anh hùng được tách riêng nhờ vị trí. Lúc này, việc chôn cất trong quan tài đá đã thay thế hỏa táng trong giới người La Mã giàu có.</p>
      <p>Trong kì thi: thứ bậc thể hiện bằng vị trí sắp đặt, horror vacui, và sự thay đổi thời Hậu Đế quốc.</p>
      <p>Hình vẽ làm đầy mặt trước từng nhân vật một: ${red('general')} đến sau cùng, ${blue('barbarians')} ở bên dưới.</p>`,
    cam: { target: [ST.ludovisi, 1.2, 0.5], az: 6, el: 10, dist: 15 }, lit: 'general', look: {}, scene: 'ludovisi',
    fig: "Không còn chỗ trống",
  },
  {
    kicker: '2.2', title: "Tượng kouros Anavysos", sub: "bước đi kiểu Ai Cập, thoát khỏi khối đá",
    body: `
      ${plate(27)}
      <p class="lede">Một thanh niên khỏa thân, cao khoảng ${M.KOUROS.m} m, bằng đá cẩm thạch còn vết sơn, được làm để đặt trên một ngôi mộ ở Anavysos, gần Athens. Dòng chữ khắc trên bệ xin người qua đường hãy dừng lại và thương tiếc Kroisos, người bị Ares, thần chiến tranh, giết khi đang chiến đấu ở hàng đầu.</p>
      <p><b>Kouros</b> (chàng trai; số nhiều kouroi) là kiểu tượng nam đứng của Hy Lạp thời Cổ xưa. Tư thế đứng đến từ Ai Cập: nhìn thẳng, chân trái bước lên trước, hai tay buông bên hông, nắm đấm khép chặt, như trong tượng Menkaura. Nhưng kouros khỏa thân, và đứng tách khỏi khối đá: không có tấm đá phía sau, đá được đục bỏ giữa hai chân và hai tay.</p>
      <p>Anavysos Kouros thuộc cuối thời Cổ xưa: cơ bắp tròn đầy, nở nang, không còn những mảng phẳng của các kouros trước đó, với <b>nụ cười cổ xưa</b>, mái tóc cách điệu và dấu vết của màu sơn. Tượng không phải là chân dung của Kroisos mà là một lí tưởng về tuổi trẻ và cái chết anh hùng.</p>
      <p>Trong kì thi (2.2): sự kế thừa và thay đổi so với quy phạm Ai Cập, trường hợp rõ nhất của việc một nền văn hóa tiếp nhận hình thức của nền văn hóa khác.</p>
      <p>Hình vẽ: ${red('kouros')}, bước lên phía trước, và ${blue('block')} mà các tượng Ai Cập vẫn dính liền, mờ dần đi.</p>`,
    cam: { target: [ST.kouros, 1.6, 0], az: 22, el: 8, dist: 13 }, lit: 'kouros', look: {}, scene: 'kouros',
    fig: "Thoát ra khỏi khối đá",
  },
  {
    kicker: '2.2', title: "Doryphoros (Người cầm giáo)", sub: "Quy phạm của Polykleitos và contrapposto",
    body: `
      ${plate(34)}
      <p class="lede">Người cầm giáo của Polykleitos là một tượng đồng khoảng năm 450–440 TCN, nay đã mất; tác phẩm còn lại qua các bản sao bằng đá cẩm thạch thời La Mã, bản đẹp nhất ở Pompeii, cao ${M.DORY.m} m.</p>
      <p>Polykleitos viết một luận thuyết, <b>Canon</b>, trình bày các tỉ lệ lí tưởng, mỗi bộ phận là thước đo của các bộ phận khác (đầu bằng khoảng một phần bảy chiều cao ở tượng này); bức tượng thể hiện điều đó. Tư thế của tượng là <b>contrapposto</b>: trọng lượng dồn lên chân phải, chân trái thả lỏng và co lại; hông nghiêng một bên, vai nghiêng bên kia; thân người uốn thành hình chữ S. Sự cân bằng giữa căng và chùng chạy xuyên qua tượng, tay đối với chân.</p>
      <p>Kouros đứng yên; Doryphoros có thể chuyển động. Đó là lí tưởng Cổ điển: một cơ thể hoàn hảo, điềm tĩnh, lí tưởng hóa, hài hòa, như CED nói, thể hiện các giá trị hài hòa và trật tự. Bản sao bằng đá cẩm thạch cần một cột chống hình gốc cây mà bản đồng không cần.</p>
      <p>Trong kì thi (2.2): sự chuyển từ kouros thời Cổ xưa sang hình tượng Cổ điển, và bản sao La Mã như một bằng chứng (cùng những thay đổi của nó).</p>
      <p>Hình vẽ dồn trọng lượng sang chỗ khác: ${red("đường hông")} và ${blue("đường vai")} nghiêng ngược chiều nhau; thanh đo bên cạnh đánh dấu ${M.DORY.heads} lần chiều cao đầu.</p>`,
    cam: { target: [ST.doryphoros + 0.4, 1.7, 0], az: 8, el: 6, dist: 13 }, lit: 'hips', look: {}, scene: 'doryphoros',
    fig: "Contrapposto và Canon",
  },
  {
    kicker: '2.2', title: "Augustus ở Prima Porta", sub: "một hoàng đế trong tư thế của Doryphoros",
    body: `
      ${plate(43)}
      <p class="lede">Một bức tượng đá cẩm thạch của vị hoàng đế đầu tiên của Roma, cao ${M.AUG.m} m, được tìm thấy năm ${M.AUG.found} tại biệt thự của vợ ông là Livia ở Prima Porta, ngoài thành Roma.</p>
      <p>Thân hình là <b>Doryphoros</b>: cùng contrapposto và tỉ lệ ấy, được mượn để biến Augustus thành một hình tượng lí tưởng. Khuôn mặt ông trẻ trung và điềm tĩnh (ông sẽ được thể hiện như vậy suốt đời). Cánh tay phải giơ lên là cử chỉ của một nhà hùng biện nói chuyện với binh lính (<b>adlocutio</b>). Trên áo giáp ngực, người Parthia trả lại những lá cờ hiệu quân sự La Mã mà họ đã chiếm được, một thành công ngoại giao năm ${-M.AUG.standards} TCN, giữa các vị thần và các hình nhân hóa.</p>
      <p>Ở chân phải của ông, <b>thần Cupid</b> cưỡi một con cá heo: Cupid là con trai của Venus, người mà dòng họ Augustus nhận là tổ tiên; đôi chân trần của ông có thể gợi đến một anh hùng hoặc một vị thần. Bức tượng kết hợp hình thức Hy Lạp với thông điệp chính trị La Mã: hòa bình (<b>Pax Romana</b>) nhờ chiến thắng, một hoàng đế gần với thần linh.</p>
      <p>Trong kì thi (2.2): việc người La Mã mượn các mẫu hình Hy Lạp, và chân dung như công cụ tuyên truyền.</p>
      <p>Hình vẽ: ${red("cánh tay giơ lên")}, và ${blue("Doryphoros")} bên dưới ông, đến rồi đi.</p>`,
    cam: { target: [ST.augustus, 1.8, 0], az: 14, el: 6, dist: 13 }, lit: 'augustus', look: {}, scene: 'augustus',
    fig: "Doryphoros, được làm thành hoàng đế",
  },
  {
    kicker: '2.2', title: "Đấu trường Colosseum (Nhà hát vòng tròn Flavian)", sub: "Các trật tự Hy Lạp trên nền bê tông La Mã",
    body: `
      ${plate(44)}
      <p class="lede">Một đấu trường hình bầu dục dành cho các trận đấu của võ sĩ giác đấu và các cuộc săn thú, do Vespasian khởi công và con trai ông là Titus khánh thành năm 80 SCN, trên nền hồ nước của cung điện Nero: vùng đất Nero từng giữ cho riêng mình, nay được trả lại cho dân chúng.</p>
      <p>Đấu trường là một hình elip khoảng ${C.a} × ${C.b} m, cao ${C.h} m, có sức chứa khoảng ${C.seats} người. Bên dưới các hàng ghế, một hệ thống vòm cuốn hình trụ bằng <b>bê tông</b> và các bức tường hướng tâm nâng đỡ đám đông và cho họ ra vào qua ${C.arches} cổng vòm ở mỗi tầng. Kĩ thuật xây dựng là của La Mã; phần trang trí là của Hy Lạp. Mặt tiền xếp chồng các trụ cột (order): bán trụ Tuscan (kiểu Doric La Mã) ở tầng trệt, Ionic ở tầng hai, Corinthian ở tầng ba, và trụ ốp tường (pilaster) Corinthian ở tầng gác mái. Chúng không chịu lực: chúng chỉ làm khung cho các cổng vòm.</p>
      <p>Giải trí miễn phí là cách để lấy lòng dân chúng (bánh mì và những trò xiếc). Công trình là một món quà của triều đại Flavian, đồng thời là tượng đài của triều đại ấy.</p>
      <p>Trong kì thi (2.2): sự kết hợp của La Mã giữa các trụ cột Hy Lạp vay mượn với kĩ thuật riêng của mình (bê tông, cổng vòm, vòm cuốn).</p>
      <p>Hình dựng bốn tầng lên và cắt mở chúng ở phần ${red('vaults')} bên dưới các hàng ghế.</p>`,
    cam: { target: [ST.colosseum, 1.4, 0], az: 12, el: 34, dist: 32 }, lit: 'vaults', look: {}, scene: 'colosseum',
    fig: "Cổng vòm, các trụ cột, vòm cuốn",
  },
  {
    kicker: '2.3', title: "Đền tang lễ của Hatshepsut", sub: "các tầng bậc của một nữ pharaoh dựa vào vách đá",
    body: `
      ${plate(21)}
      <p class="lede">Tại Deir el-Bahri, bên kia sông Nile đối diện Thebes, Hatshepsut xây một ngôi đền cho sự thờ cúng của chính bà và thần Amun: ${M.HAT.terraces} tầng bậc nhô dần lên về phía vách đá, nối với nhau bằng các dốc thoải trên cùng một trục, mỗi tầng có hàng cột ở phía trước.</p>
      <p>Hatshepsut trị vì với tư cách pharaoh, không phải hoàng hậu, và ngôi đền là lời khẳng định tính chính danh của bà. Các bức phù điêu kể về việc bà được sinh ra thiêng liêng là con gái của Amun và về chuyến viễn chinh buôn bán của bà đến Punt; các bức tượng thể hiện bà với khăn đội đầu của nhà vua và bộ râu giả, đôi khi dưới dạng nhân sư. Quan chức Senenmut của bà được cho là người thiết kế. Các tầng bậc nằm ngang và các cột trụ của ngôi đền đáp lại vách đá thẳng đứng, khiến công trình như mọc lên từ đá.</p>
      <p>Sau khi bà mất, người kế vị là Thutmose III đã cho phá hủy nhiều hình ảnh của bà và xóa tên bà: một hành động của kí ức chính trị. Ngôi đền phục vụ các đoàn rước lễ hội của Amun từ bên kia sông.</p>
      <p>Trong kì thi (2.3): mục đích và người bảo trợ (một nhà cai trị cần biện minh cho quyền cai trị của mình) định hình tác phẩm, và sự tiếp nhận tác phẩm sau khi bà qua đời.</p>
      <p>Hình dựng các tầng bậc dựa vào vách đá và leo lên ${red('ramps')} trên trục chính.</p>`,
    cam: { target: [ST.hatshepsut, 1.4, 0.5], az: 22, el: 26, dist: 34 }, lit: 'ramps', look: {}, scene: 'hatshepsut',
    fig: "Các tầng bậc và dốc thoải",
  },
  {
    kicker: '2.3', title: "Lăng mộ của Tutankhamun, quan tài trong cùng", sub: "vàng cho cõi vĩnh hằng",
    body: `
      ${plate(23)}
      <p class="lede">Howard Carter tìm thấy lăng mộ của vị vua trẻ Tutankhamun ở Thung lũng các vị vua vào năm ${M.TUT.found}, gần như còn nguyên vẹn. Thi hài nhà vua nằm trong ba cỗ quan tài lồng vào nhau; cỗ trong cùng bằng vàng đặc, nặng ${M.TUT.kg} kg, khảm men và đá bán quý.</p>
      <p>Các quan tài nằm trong một cỗ thạch quan, bên trong bốn điện thờ bằng gỗ dát vàng lấp đầy phòng chôn cất. Cỗ trong cùng thể hiện nhà vua là <b>Osiris</b>, vị thần của người chết và của sự tái sinh: hai tay bắt chéo cầm <b>gậy móc và roi</b> của vương quyền, bộ râu giả, mũ miện hoàng gia, rắn hổ mang và kền kền tượng trưng cho Hạ Ai Cập và Thượng Ai Cập trên trán, đôi cánh che chở của các nữ thần ôm quanh thân.</p>
      <p>Vàng được cho là da thịt của các vị thần, bất hoại: chính chất liệu đã phục vụ cho mục đích ấy. Ngôi mộ không được làm ra cho khán giả nào ngoài nhà vua và các vị thần; sự nổi tiếng của nó đến từ việc phát hiện ra nó, điều đã châm ngòi cho làn sóng say mê Ai Cập trong dân chúng phương Tây.</p>
      <p>Trong kì thi (2.3): mục đích tang lễ, tín ngưỡng tái sinh, và chất liệu mang ý nghĩa.</p>
      <p>Hình lần lượt mở các điện thờ, thạch quan và hai cỗ quan tài, đi xuống tới ${red('gold')}.</p>`,
    cam: { target: [ST.tut, 1.2, 0], az: 14, el: 26, dist: 20 }, lit: 'gold', look: {}, scene: 'tut',
    fig: "Điện thờ, thạch quan, quan tài, vàng",
  },
  {
    kicker: '2.3', title: "Sảnh tiếp kiến (apadana) của Darius và Xerxes", sub: "các dân tộc của một đế quốc, tại Persepolis",
    body: `
      ${plate(30)}
      <p class="lede">Trên một bệ đài ở Persepolis, Darius I và con trai ông là Xerxes xây dựng <b>apadana</b>, một đại sảnh tiếp kiến: một hình vuông gồm ${A.hall} cột, sáu nhân sáu, với hiên cột ở ba mặt, tổng cộng ${A.total} cột, cao khoảng ${A.m} m, trên đỉnh là những đầu cột hình nửa thân trước của thú vật quay lưng vào nhau.</p>
      <p>Các bức phù điêu trên các cầu thang của nó thể hiện ${A.delegations} phái đoàn đại diện cho các dân tộc của đế quốc, mỗi phái đoàn mặc trang phục riêng, mang lễ vật (cống phẩm) đến cho nhà vua: vải vóc, bình lọ, súc vật. Lính canh Ba Tư và Media xếp hàng ở phía bên kia. Các hình người điềm tĩnh và trật tự, lặp đi lặp lại trong đoàn rước, không ai đánh nhau hay đau khổ: hình ảnh về một đế quốc hòa bình, có tổ chức, quy tụ quanh nhà vua.</p>
      <p>Người Ba Tư triều Achaemenid đã học hỏi nghệ thuật của mọi thần dân (Assyria, Ai Cập, Hy Lạp, Lưỡng Hà) và tạo nên một phong cách riêng: theo một bản khắc của Darius, apadana được xây dựng bởi các thợ thủ công từ khắp đế quốc. Alexander Đại đế đã đốt Persepolis vào năm 330 TCN.</p>
      <p>Trong kì thi (2.3): khán giả (những người ra trước nhà vua) và mục đích (quyền lực của nhà vua trên nhiều dân tộc) định hình tác phẩm.</p>
      <p>Hình: rừng cột và ${red('delegations')} đang diễu hành dọc theo cầu thang.</p>`,
    cam: { target: [ST.apadana, 1.8, 1.2], az: 16, el: 26, dist: 40 }, lit: 'delegations', look: {}, scene: 'apadana',
    fig: "Cột và các phái đoàn",
  },
  {
    kicker: '2.3', title: "Acropolis", sub: "đền Parthenon và nữ thần của thành phố",
    body: `
      ${plate(35)}
      <p class="lede">Sau khi người Ba Tư cướp phá Acropolis của Athens vào năm 480 TCN, Pericles đã xây dựng lại nó bằng tiền của Liên minh Delos (một liên minh Hy Lạp do Athens dẫn đầu). <b>Đền Parthenon</b>, do Iktinos và Kallikrates thiết kế, được xây từ ${-PA.built[0]}–${-PA.built[1]} TCN, với phần điêu khắc do Phidias chỉ đạo.</p>
      <p>Parthenon là một ngôi đền kiểu <b>Doric</b> với ${PA.ends} cột ở hai đầu và ${PA.sides} cột dọc hai bên, kích thước ${PA.l} × ${PA.w} m, có thêm vài nét Ionic (một dải diềm liên tục quanh phòng thờ cella). Tỉ lệ của nó theo các tỉ số, và các đường nét hơi cong: nền nhô lên ở giữa, các cột phình ra (entasis) và nghiêng vào, những tinh chỉnh khiến nó trông thẳng và sống động. Bên trong từng đặt tượng Athena Parthenos bằng vàng và ngà của Phidias, cao khoảng 12 m. Gần đó là Propylaia (cổng chính), ngôi đền Ionic nhỏ của Athena Nike và Erechtheion với hiên có sáu tượng nữ trụ (caryatid).</p>
      <p>Acropolis dành cho Athena và cho Athens: đoàn rước Panathenaia đi lên đó, dải diềm thể hiện các công dân, các đầu hồi thể hiện các vị thần. Mục đích của nó vừa mang tính tôn giáo vừa mang tính chính trị, một tượng đài của thành phố, nền dân chủ và đế quốc của nó.</p>
      <p>Trong kì thi (2.3): mục đích và người bảo trợ (Pericles, quỹ của Liên minh Delos), khán giả (các công dân trong đoàn rước).</p>
      <p>Hình: ${red("Đền Parthenon")} trên tảng đá, và ${blue('procession')} đi lên qua Propylaia.</p>`,
    cam: { target: [ST.acropolis - 2, 1, 0.5], az: 6, el: 34, dist: 46 }, lit: 'parthenon', look: {}, scene: 'acropolis',
    fig: "Đền Parthenon và đoàn rước",
  },
  {
    kicker: '2.3', title: "Nhà Vettii", sub: "ngôi nhà của những người tự do, được xây để phô bày",
    body: `
      ${plate(39)}
      <p class="lede">Một ngôi nhà ở Pompeii, được xây lại sau trận động đất năm ${M.VETTII.rebuilt[0]} SCN và bị núi Vesuvius chôn vùi năm ${M.VETTII.rebuilt[1]}, thuộc về hai anh em, Aulus Vettius Conviva và Aulus Vettius Restitutus. Họ là những <b>người nô lệ được giải phóng</b> (freedmen), từng là nô lệ và trở nên giàu có nhờ buôn bán.</p>
      <p>Một ngôi nhà <b>domus</b> La Mã được bố trí theo một trục. Từ đường phố, lối vào hẹp (<b>fauces</b>) mở ra <b>atrium</b>, một đại sảnh có lỗ hổng trên mái (compluvium) phía trên một bể hứng nước mưa (<b>impluvium</b>); xa hơn là <b>peristyle</b>, một khu vườn có hàng cột bao quanh. Tầm nhìn chạy thẳng suốt, từ cửa đến khu vườn: ngôi nhà được làm ra để người ta nhìn vào.</p>
      <p>Các bức tường được vẽ theo <b>Phong cách thứ tư</b>: những cảnh thần thoại có khung, như ở phòng Ixion, đặt giữa kiến trúc vẽ và các mảng màu. Ở lối vào, một hình Priapus được vẽ đang đặt dương vật lên cân với một túi tiền: sự giàu có và sự sinh sôi, vừa là trò đùa vừa là lời khoe khoang. Ngôi nhà là sân khấu cho những buổi viếng thăm buổi sáng của các thân chủ của gia chủ.</p>
      <p>Trong kì thi (2.3): những người bảo trợ (tiền mới, phô bày địa vị) và khán giả (khách viếng thăm) định hình ngôi nhà.</p>
      <p>Hình: ${red('axis')} từ cửa vào khu vườn, và ${blue('impluvium')} ở atrium.</p>`,
    cam: { target: [ST.vettii, 0, 0], az: 26, el: 48, dist: 32 }, lit: 'axis', look: {}, scene: 'vettii',
    fig: "Cửa, atrium, khu vườn",
  },
  {
    kicker: '2.3', title: "Đầu tượng một quý tộc La Mã", sub: "tuổi già như một đức tính",
    body: `
      ${plate(42)}
      <p class="lede">Một tượng đầu chân dung bằng đá cẩm thạch, cao khoảng ${M.PATR.cm} cm, từ Otricoli, thời cuối Cộng hòa La Mã: một ông lão với những nếp nhăn hằn sâu.</p>
      <p>Phong cách của nó là <b>chủ nghĩa chân thực</b> (verism, từ tiếng Latin <i>verus</i>, thật): má hóp, trán nhăn, miệng mỏng và mím chặt. Các nếp nhăn được giữ lại, có thể được nhấn mạnh thêm, vì chúng mang ý nghĩa: kinh nghiệm, sự nghiêm nghị (<b>gravitas</b>), sự cống hiến cho nền Cộng hòa. Đó là điều đối lập với lí tưởng Hy Lạp, vốn khiến cơ thể luôn trẻ trung và khuôn mặt giống nhau.</p>
      <p>Các gia đình quý tộc patrician giữ những mặt nạ sáp của tổ tiên (<b>imagines</b>) và mang chúng đi trong các đám tang, để quá khứ của gia đình đứng sau các thành viên đang sống; các bức chân dung chân thực bằng đá có thể đã phát triển từ tục lệ này. Gương mặt một người đàn ông, in dấu tuổi tác, là một tuyên bố chính trị: đây là dáng vẻ của cả một đời phụng sự công ích.</p>
      <p>Trong kì thi (2.3): mục đích (tôn vinh một tổ tiên và khẳng định vị thế của gia đình) và khán giả của nó, và chủ nghĩa chân thực đối lập với chủ nghĩa lí tưởng Hy Lạp.</p>
      <p>Hình: ${red("tượng đầu theo chủ nghĩa chân thực")} với những nếp nhăn của nó, và một ${blue("tượng đầu lí tưởng hóa")} bên cạnh.</p>`,
    cam: { target: [ST.patrician, 1.2, 0], az: 0, el: 8, dist: 15 }, lit: 'wrinkles', look: {}, scene: 'patrician',
    fig: "Mọi nếp nhăn đều được giữ lại",
  },
  {
    kicker: '2.3', title: "Quảng trường Trajan", sub: "một cây cột quấn quanh một cuộc chiến",
    body: `
      ${plate(45)}
      <p class="lede">Quảng trường cuối cùng và lớn nhất trong các quảng trường hoàng gia của Rome, do Apollodorus xứ Damascus thiết kế và được chi trả bằng chiến lợi phẩm từ cuộc chinh phục Dacia (nay là Romania) của Trajan: một sân lớn, <b>Basilica Ulpia</b>, hai thư viện, Cột Trajan, và trên sườn đồi là Chợ Trajan bằng gạch và bê tông.</p>
      <p>Basilica, một đại sảnh dài có một cung apse ở mỗi đầu, là nơi đặt các tòa án và hoạt động kinh doanh; mặt bằng của nó, một gian giữa có các gian bên, được chiếu sáng bởi cửa sổ tầng cao (clerestory), về sau định hình các nhà thờ Kitô giáo. Phía sau nó là cây cột, cao ${T.feet} bộ La Mã (khoảng ${T.m} m). Một dải diềm dài khoảng ${T.frieze} m quấn quanh cột ${T.turns} vòng, một <b>truyện kể liên tục</b> về các cuộc Chiến tranh Dacia (${T.wars.join(' and ')} SCN) với ${T.figures.toLocaleString('en-US')} hình người: hành quân, dựng trại, vượt sông, vây thành, Trajan phát biểu trước binh lính. Tro cốt của ông được đặt ở chân cột.</p>
      <p>Từ mặt đất khó mà đọc được nó; người xem có thể đã theo dõi nó từ các sân thượng của thư viện. Đó là một tượng đài cho hoàng đế với tư cách vị tướng và người kiến tạo, và cho quân đội.</p>
      <p>Trong kì thi (2.3): sự bảo trợ của hoàng đế và tuyên truyền; mặt bằng basilica; truyện kể trên cây cột.</p>
      <p>Hình cuộn ${red('frieze')} lên thân cột, và trải ${blue('basilica')} ra bên cạnh.</p>`,
    cam: { target: [ST.trajan, 3.8, 0.8], az: 18, el: 14, dist: 30 }, lit: 'helix', look: {}, scene: 'trajan',
    fig: "Một xoắn ốc 23 vòng",
  },
  {
    kicker: '2.3', title: "Bộ luật Hammurabi", sub: "luật pháp do thần Mặt Trời ban",
    body: `
      ${plate(19)}
      <p class="lede">Một tấm bia đá bazan cao ${M.CODE.m} m, do Hammurabi, vua Babylon, dựng khoảng 1792–1750 TCN. Một vị vua Elam đã cướp nó mang về Susa, nay thuộc Iran, vào thế kỉ mười hai TCN; các nhà khai quật người Pháp đã tìm thấy nó ở đó năm ${M.CODE.found}.</p>
      <p>Ở phía trên, trong phù điêu, Hammurabi đứng trước <b>Shamash</b>, thần Mặt Trời và thần công lý, ngồi trên ngai với ngọn lửa bốc lên từ vai và trao cho nhà vua một cây gậy và một chiếc vòng, biểu tượng của quyền lực. Thân của Shamash nhìn nghiêng, chiếc mũ có sừng của ngài quay thẳng về phía chúng ta (góc nhìn tổng hợp); dù ngồi, ngài vẫn cao bằng nhà vua đang đứng: ngài là đấng cao hơn. Bên dưới và vòng ra phía sau là các điều luật, bằng chữ hình nêm: khoảng ${M.CODE.laws} điều, mỗi điều có dạng “nếu… thì…”, hình phạt thường được chia theo địa vị xã hội của những người liên quan.</p>
      <p>Hình ảnh nói cho khán giả biết vì sao phải tuân theo: luật pháp đến từ các vị thần qua nhà vua. Văn bản là một trong những bộ luật thành văn sớm nhất còn tồn tại; tấm bia được đặt nơi công cộng, một tượng đài của công lý hoàng gia.</p>
      <p>Trong kì thi (2.3): mục đích (hợp thức hóa luật pháp và nhà vua) định hình hình thức (phù điêu nằm trên văn bản).</p>
      <p>Hình: ${red("Món quà của Shamash")} của quyền lực ở phía trên, ${blue('laws')} lấp đầy phần đá bên dưới.</p>`,
    cam: { target: [ST.hammurabi, 2.5, 0], az: 8, el: 6, dist: 11 }, lit: 'relief', look: {}, scene: 'hammurabi',
    fig: "Quyền lực đến từ trên cao",
  },
  {
    kicker: '2.4', title: "Đền Minerva và tượng Apollo", sub: "một ngôi đền Etruscan, được biết đến qua Vitruvius",
    body: `
      ${plate(31)}
      <p class="lede">Ngôi đền ở Veii, gần Rome, được xây bằng gỗ, gạch bùn và đá tufa, và hầu như không còn gì đứng vững. Các tác phẩm điêu khắc bằng đất nung của nó còn lại, trong đó có <b>Apollo của Veii</b>, cao khoảng ${M.VEII.m} m, được tìm thấy năm ${M.VEII.found}, được cho là của bậc thầy điêu khắc <b>Vulca</b>.</p>
      <p>Hình dáng của ngôi đền được dựng lại từ móng nền và từ <b>Vitruvius</b>, một kiến trúc sư La Mã đã mô tả ngôi đền Etruscan (Tuscan) khoảng năm thế kỉ sau: một <b>bệ nền</b> cao với <b>cầu thang chỉ ở phía trước</b>, một hiên sâu với các cột Tuscan đặt thưa, và ${M.VEII.cellas} phòng thờ cella ở phía sau; một mái thấp với mái hiên rộng. Khác với đền Hy Lạp có thể tiếp cận từ mọi phía, nó chỉ quay về một hướng.</p>
      <p>Apollo đứng trên sống mái cùng các vị thần khác, một câu chuyện về vị thần tranh giành một con hươu thiêng với Herakles được kể trên nền trời. Ông sải bước về phía trước, nếp áo xếp khít, nụ cười Cổ phong (Archaic) trên khuôn mặt: ảnh hưởng Hy Lạp, làm bằng đất sét, chất liệu của người Etruscan cho điêu khắc lớn.</p>
      <p>Trong kì thi (2.4): các cách diễn giải dựa trên bằng chứng (di tích khai quật, một văn bản La Mã, sự so sánh với tác phẩm Hy Lạp), và các văn bản của chính người Etruscan cho chúng ta biết ít đến mức nào.</p>
      <p>Hình: ngôi đền như Vitruvius mô tả, ${red("Apollo")} sải bước trên sống mái, ${blue("cầu thang phía trước")}.</p>`,
    cam: { target: [ST.veii, 2.0, 0.5], az: 30, el: 16, dist: 22 }, lit: 'apollo', look: {}, scene: 'veii',
    fig: "Một ngôi đền từ một văn bản",
  },
  {
    kicker: '2.4', title: "Nữ thần Chiến thắng có cánh ở Samothrace", sub: "đáp xuống một con tàu, trong gió",
    body: `
      ${plate(37)}
      <p class="lede">Nike, nữ thần chiến thắng, đáp xuống mũi một chiến thuyền, đôi cánh dang ra phía sau, gió ép tà áo vào thân. Tượng đá cẩm thạch cao khoảng ${M.NIKE.m} m; Charles Champoiseau đã tìm thấy nó trên đảo Samothrace năm ${M.NIKE.found}.</p>
      <p>Nếp áo là phần phô diễn lớn nhất của tác phẩm: mỏng và ôm sát nơi gió ép vào, sâu và tung bay nơi nó tung ra phía sau, một trò chơi của ánh sáng và bóng tối. Tư thế xoắn trong không gian, khoảnh khắc được bắt lấy: chuyển động và kịch tính của thời kì <b>Hellenistic</b>.</p>
      <p>Cách tác phẩm được dự định để ngắm nhìn đã thay đổi theo bằng chứng. Các cuộc khai quật sau đó tìm thấy nơi nó từng đứng, trên cao trong Thánh địa của các Đại Thần, có lẽ trong một bể nước, được nhìn từ phía dưới và từ bên cạnh; bàn tay phải của nàng được tìm thấy năm ${M.NIKE.hand}. Đá cẩm thạch xám của con tàu đến từ Rhodes, gợi ý đây là một lễ vật của người Rhodes cho một chiến thắng hải quân; ai đã giành chiến thắng ấy, và khi nào, vẫn còn tranh cãi.</p>
      <p>Trong kì thi (2.4): khảo cổ học đã thay đổi cách diễn giải bối cảnh, cách chiêm ngưỡng và ý nghĩa của tác phẩm như thế nào.</p>
      <p>Hình: ${red('wings')} của nàng màu đỏ, ${blue('wind')} thổi ngược vào nàng.</p>`,
    cam: { target: [ST.nike, 2.4, 0.4], az: 30, el: 8, dist: 18 }, lit: 'nike', look: {}, scene: 'nike',
    fig: "Chiến thắng trong gió",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).artist, work(n).place, work(n).culture].filter(Boolean).join(', ')}${work(n).artist || work(n).place || work(n).culture ? '. ' : ''}${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });
const W = n => [['date', work(n).date], ['medium', work(n).medium]];
const st = (text, facts = () => []) => ({ text, facts });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  ziggurat: st(`Ziggurat: một bệ nền bằng gạch bùn cao khoảng ${M.ZIG.m} m, các bức tường dốc nghiêng, xây từng lớp chồng lên nhau.`, () => [['height', `khoảng ${M.ZIG.m} m`], ['material', "gạch bùn"]]),
  temple: st(`Đền Trắng ở trên cùng, quét vôi trắng, có lẽ dành cho ${M.ZIG.god}. Các thầy tu giữ tượng thần ở bên trong.`, () => W(12)),
  climb: st("Lối lên theo trục gãy: cầu thang đi lên một bên, rồi rẽ, nên không bao giờ nhìn thẳng vào điện thờ từ phía dưới.", s => [['climbed', `${Math.round(100 * M.zigClimb(M.U(s, 'zig')))}%`]]),
  narmer: st("Narmer, nhà vua, theo góc nhìn tổng hợp và lớn hơn mọi người khác rất nhiều: tỉ lệ theo thứ bậc.", () => W(13)),
  enemy: st("Kẻ thù quỳ gối, bị túm tóc: chiến thắng của nhà vua như một dấu hiệu, được lặp lại trong nghệ thuật Ai Cập suốt hàng thiên niên kỉ.", () => [['found', `Hierakonpolis, ${M.NARMER.found}`]]),
  registers: st("Các tầng (register) trên các đường nền: trên cùng là tên nhà vua giữa các nữ thần đầu bò, cảnh chính ở giữa, kẻ thù ngã gục ở dưới.", () => [['height', `khoảng ${M.NARMER.cm} cm`]]),
  votive: st(`${M.VOTIVE.n} bức tượng của kho tượng, được chôn dưới sàn Đền Vuông: những người thờ cúng thay mặt.`, () => [['found', `${M.VOTIVE.found}`], ['tallest', `khoảng ${M.VOTIVE.tallest} cm`]]),
  eyes: st("Đôi mắt: khảm vỏ sò và đá vôi đen, to và mở lớn, chăm chú hướng về vị thần.", () => [['inlay', "vỏ sò, đá vôi đen"]]),
  scribe: st(`Người ghi chép ngồi: đá vôi sơn màu, ${M.SCRIBE.cm} cm, thân hình mềm mại của ông là dấu hiệu địa vị thấp hơn nhà vua.`, () => [['found', `Saqqara, ${M.SCRIBE.found}`], ['height', `${M.SCRIBE.cm} cm`]]),
  scroll: st("Cuộn papyrus, mở ra trên chiếc váy của ông: chức vụ của ông, viết cho nhà vua.", () => [['material', "papyrus (thể hiện bằng đá)"]]),
  box: st(`Chiếc hộp: gỗ khảm vỏ sò, ngọc lưu li (lapis lazuli) và đá vôi đỏ, ${M.UR.h} × ${M.UR.l} cm.`, () => [['found', `Ur, ${M.UR.found}`]]),
  king: st("Nhà vua, ở trên cùng của cả hai mặt, lớn hơn mọi người, đầu ông vượt ra khỏi khung.", s => [['side', `${M.urSide(M.U(s, 'ur') + 0.07)}`]]),
  figures: st(`${M.UR.registers} tầng mỗi mặt, đọc từ dưới lên: mặt Chiến tranh có xe ngựa, binh lính, tù binh; mặt Hòa bình có người khiêng vác, gia súc, bữa tiệc.`, () => [['registers', `${M.UR.registers} mỗi mặt`]]),
  ...Object.fromEntries(M.PYR.map(p => [p.key, st(`Kim tự tháp của ${p.name}: cao khoảng ${p.h} m khi mới xây, mỗi cạnh ${p.b} m, đá vôi đẽo từng được ốp bằng đá vôi trắng.`, s => [['height', `khoảng ${p.h} m`], ['built', `${Math.round(100 * M.pyrRise(M.U(s, 'giza'), M.PYR.indexOf(p)))}%`]])])),
  sphinx: st(`Đại Nhân sư: một con sư tử mang đầu nhà vua, đẽo từ nền đá gốc, dài khoảng ${M.SPHINX.l} m và cao ${M.SPHINX.h} m.`, () => [['length', `khoảng ${M.SPHINX.l} m`]]),
  pair: st(`Vua Menkaura và hoàng hậu: đá greywacke, ${M.MENK.cm} cm, nhà vua sải bước, gắn liền với tấm đá phía sau.`, () => [['found', `${M.MENK.found}, đền thung lũng`], ['height', `${M.MENK.cm} cm`]]),
  queen: st("Hoàng hậu, ôm nhà vua: cánh tay bà vòng qua lưng ông, bàn tay đặt trên cánh tay ông.", () => W(18)),
  columns: st(`${K.cols} cột thành ${K.rows} hàng: ${K.nave} cột giữa cao khoảng ${K.tall} m, các cột còn lại khoảng ${K.short} m.`, () => [['tall', `khoảng ${K.tall} m`], ['short', `khoảng ${K.short} m`]]),
  roofs: st("Các mái: mái giữa được nâng cao trên những cột cao, các mái bên thấp hơn.", () => [['difference', `khoảng ${K.tall - K.short} m`]]),
  clerestory: st("Cửa sổ tầng cao (clerestory): những song đá trong dải tường giữa mái cao và mái thấp, cho ánh sáng vào đại sảnh.", () => [['hall', `khoảng ${K.w} × ${K.d} m`]]),
  light: st("Ánh nắng qua cửa sổ tầng cao, rơi thành những cột sáng vào khu rừng cột mờ tối.", s => [['sun', `cao ${Math.round(M.sunEl(M.U(s, 'karnak')))}°`]]),
  aten: st("Aten, đĩa Mặt Trời, các tia sáng kết thúc bằng những bàn tay, một số cầm ankh (sự sống) trao cho nhà vua và hoàng hậu.", () => [['rays', `${M.AMARNA.rays} drawn`]]),
  family: st("Akhenaten và Nefertiti, ngồi đối diện nhau: đầu dài, bụng mềm, đường nét cong mềm.", () => W(22)),
  daughters: st("Ba cô con gái: một cô được hôn, hai cô chơi đùa trên lòng mẹ.", () => [['size', `${M.AMARNA.h} × ${M.AMARNA.w} cm`]]),
  papyrus: st("Cuộn papyrus, đọc từ trái sang phải: Anubis dẫn Hunefer vào, việc cân tim, Thoth, Horus, Osiris.", () => W(24)),
  scale: st("Chiếc cân, do Anubis trông coi: trái tim không được nặng hơn chiếc lông vũ.", s => [['beam', `${(M.beam(M.U(s, 'hunefer')) * 180 / Math.PI).toFixed(1)}°`]]),
  heart: st("Trái tim của Hunefer: bản ghi các việc làm của ông, được đem cân.", () => [['verdict', 'justified']]),
  feather: st("Chiếc lông vũ của Maat: chân lí, công lý và trật tự.", () => [['goddess', "Maat"]]),
  lamassu: st(`Lamassu: một con bò mộng có cánh, đầu người, bằng alabaster, cao khoảng ${M.LAMASSU.m} m, vẫn còn liền với cổng thành.`, s => [['view', M.lamView(M.U(s, 'lamassu'))]]),
  fifth: st(`Chân thứ năm: nhìn từ phía trước, hai chân trước đứng yên; nhìn từ bên cạnh, bốn chân sải bước. Tổng cộng ${M.LAMASSU.legs}.`, () => [['legs', `${M.LAMASSU.legs}`]]),
  ag_civic: st("Các công trình của nền dân chủ: Royal Stoa, Bouleuterion (nhà hội đồng) và Tholos.", s => [['period', M.AGORA_PERIODS[M.agoraPhase(M.U(s, 'agora'))]]]),
  ag_stoas: st("Các stoa: hàng cột có mái che dành cho buôn bán, tòa án và triết học. Stoa của Attalos dài khoảng 115 m.", s => [['period', M.AGORA_PERIODS[M.agoraPhase(M.U(s, 'agora'))]]]),
  ag_heph: st("Đền Hephaistos, một ngôi đền kiểu Doric trên ngọn đồi phía trên agora, vẫn còn đứng đến nay.", () => [['period', "Cổ điển"]]),
  ag_odeion: st("Odeion của Agrippa, một nhà hòa nhạc La Mã xây giữa khoảng trống của agora.", () => [['period', "La Mã"]]),
  way: st("Đường Panathenaia: lộ trình của đoàn rước từ cổng thành, băng qua agora, lên đến Acropolis.", () => [['span', `${-M.AGORA_SPAN[0]} TCN–${M.AGORA_SPAN[1]} SCN`]]),
  kore: st(`Peplos Kore, cao khoảng ${M.KORE.m} m: nhìn chính diện, hai bàn chân khép lại, nụ cười Cổ phong; cẳng tay trái của nàng, đã mất, từng cầm một lễ vật.`, () => [['found', `${M.KORE.found}, Acropolis`], ['height', `khoảng ${M.KORE.m} m`]]),
  paint: st("Màu sơn của nàng, như các dấu vết cho thấy: những dải thú vật và hoa văn, có lẽ là váy của một nữ thần, không phải peplos.", s => [['shown', `${Math.round(100 * M.paintU(M.U(s, 'kore')))}%`]]),
  couch: st(`Một chiếc giường tiệc bằng đất nung, ${M.SPOUSES.h} × ${M.SPOUSES.l} m, làm thành hai nửa; nó chứa tro cốt hỏa táng.`, () => [['found', `Cerveteri, ${M.SPOUSES.found}`]]),
  wife: st("Người vợ, nằm tựa cạnh chồng trong bữa tiệc, như một người ngang hàng: một phong tục Etruscan mà các tác giả Hy Lạp thấy chướng tai gai mắt.", () => W(29)),
  husband: st("Người chồng, tay choàng qua vai nàng, bàn tay ông từng cầm một vật mà họ cùng chia sẻ.", () => W(29)),
  room: st(`Một căn phòng đào trong đá tufa ở Tarquinia, trần được vẽ như một mái nhà; được tìm thấy năm ${M.TRICLINIUM.found}.`, () => [['found', `${M.TRICLINIUM.found}`]]),
  banquet: st(`Bữa tiệc trên bức tường phía sau: các cặp đôi nằm tựa trên ${M.TRICLINIUM.couches} chiếc giường tiệc, được người hầu phục vụ.`, () => W(32)),
  dancers: st("Các vũ công và nhạc công trên các bức tường bên, với đàn lyre và sáo đôi, giữa cây cối và chim chóc.", () => [['technique', 'fresco']]),
  krater: st(`Một krater dạng đài hoa (calyx krater), ${M.KRATER.cm} cm, theo kĩ thuật hình đỏ (red-figure): lớp men đen quanh các hình người được để lại màu của đất sét.`, () => W(33)),
  grounds: st("Nhiều đường nền ở các độ cao khác nhau: các hình người được đặt lên xuống trong một cảnh quan.", () => [["đường nền", `${M.KRATER.grounds} drawn`]]),
  kfigures: st("Apollo và Artemis bắn các người con của Niobe, ở một bên; Herakles và Athena giữa các anh hùng ở bên kia.", () => [['painter', "Họa sĩ Niobid (Niobid Painter)"]]),
  frame: st("Naiskos: các trụ ốp tường và một đầu hồi, một mặt tiền đền nhỏ bao quanh cảnh; dòng chữ khắc nêu tên Hegeso, con gái của Proxenos.", () => [['height', `khoảng ${M.HEGESO.m} m`]]),
  hegeso: st("Hegeso, ngồi, ngắm món trang sức nàng lấy ra từ chiếc hộp.", () => W(36)),
  maid: st("Cô hầu gái của nàng, đứng, đưa ra chiếc hộp trang sức.", () => [['found', `Kerameikos, ${M.HEGESO.found}`]]),
  necklace: st("Chiếc vòng cổ: được vẽ, không phải chạm khắc, nên đã mất cùng lớp sơn.", s => [['shown', `${Math.round(100 * M.necklace(M.U(s, 'hegeso')))}%`]]),
  altar: st("Bàn thờ: một bệ nền với hàng cột Ionic bao quanh phía trên, các bậc thang lớn cắt vào mặt tây của nó.", () => [['excavated', M.PERG.dug]]),
  frieze: st(`Gigantomachy: các vị thần chống lại những người khổng lồ, dài khoảng ${M.PERG.frieze} m và cao ${M.PERG.fh} m, theo kĩ thuật phù điêu rất cao.`, () => [['length', `khoảng ${M.PERG.frieze} m`], ['height', `${M.PERG.fh} m`]]),
  giants: st("Những người khổng lồ bò từ dải diềm xuống các bậc thang: trận chiến tiến vào không gian của người xem.", () => [['style', "Hy Lạp hóa"]]),
  tiles: st(`Tesserae: ${M.MOSAIC.tesserae} mẩu đá nhỏ đã cắt, đặt vào vữa để sao chép một bức tranh.`, s => [['set', `${Math.round(100 * M.tileU(M.U(s, 'mosaic')))}%`]]),
  alexander: st("Alexander, đầu trần trên lưng ngựa, xông lên từ bên trái.", () => W(40)),
  darius: st("Darius III, quay lại trong cỗ xe ngựa, cánh tay vươn ra, trong lúc người đánh xe bỏ chạy.", () => [['battle', "Issus, 333 TCN (có lẽ)"]]),
  spears: st("Ngọn giáo chĩa lên trời, một con ngựa vẽ rút gọn phối cảnh nhìn từ phía sau: ảo giác không gian của người họa sĩ, thể hiện bằng đá.", () => [['after', "một bức tranh Hy Lạp, c. 315 TCN"]]),
  boxer: st(`Võ sĩ quyền anh ngồi: đồng, ${M.BOXER.m} m, đúc từng mảnh bằng kĩ thuật sáp mất (lost wax); các vết cắt và vết bầm được khảm bằng đồng đỏ.`, s => [['found', `Rome, ${M.BOXER.found}`], ["đầu quay sang", `${Math.round(100 * M.boxerHead(M.U(s, 'boxer')) / 0.55)}%`]]),
  gloves: st("Caestus: dây da quấn quanh bàn tay và cẳng tay.", () => W(41)),
  rotunda: st(`Rotunda: bê tông, đường kính ${P.d} m và cao ${P.d} m, mái vòm có hốc lõm caisson (${P.rings} vòng, mỗi vòng ${P.coffers} hốc) và mở ra thành một oculus.`, () => [['diameter', `${P.d} m`], ['oculus', `khoảng ${P.oculus} m`]]),
  portico: st(`Hiên cổng: ${P.cols} cột đá granite, ${P.front} cột ở mặt trước, và một đầu hồi, như mặt tiền của đền Hy Lạp.`, () => [['columns', `${P.cols}`]]),
  sphere: st(`Hình cầu vừa khít: đường kính ${P.d} m, chạm sàn và mặt trong của mái vòm.`, () => [["đường kính = chiều cao", `${P.d} m`]]),
  sun: st("Mặt Trời qua oculus: một đĩa ánh sáng di chuyển khắp nội thất suốt cả ngày.", s => [["so với phương thẳng đứng", `${Math.round(Math.abs(M.sunTilt(M.U(s, 'pantheon'))) * 180 / Math.PI)}°`]]),
  chest: st(`Thạch quan: đá cẩm thạch, cao ${M.LUDO.m} m, được tìm thấy năm ${M.LUDO.found}.`, () => W(47)),
  romans: st("Lính La Mã ở phần trên: mang giáp, có trật tự, đang chiến thắng.", () => [['position', 'above']]),
  barbarians: st("Những người man tộc (Goth) ở dưới: có râu, ngã xuống, bị giẫm đạp.", () => [['position', 'below']]),
  general: st("Vị tướng, ở giữa phía trên, đầu trần, một tay vung ra: bình thản giữa trận chiến. Có thể là Hostilian, con trai của Decius.", s => [['crowding', `${Math.round(100 * M.crowd(M.U(s, 'ludovisi')))}%`]]),
  kouros: st(`Tượng Kouros ở Anavysos: đá cẩm thạch, khoảng ${M.KOUROS.m} m, chân trái bước trước, hai tay buông xuôi, tách khỏi khối đá.`, () => W(27)),
  block: st("Khối đá: các tượng Ai Cập giữ lại tấm đá lưng và phần đá giữa chân và tay. Tượng kouros thì không.", s => [['block', `${Math.round(100 * M.blockU(M.U(s, 'kouros')))}%`]]),
  dory: st(`Tượng Doryphoros: bản sao bằng đá cẩm thạch của La Mã, ${M.DORY.m} m, theo bản đồng của Polykleitos.`, s => [['contrapposto', `${Math.round(100 * M.contra(M.U(s, 'doryphoros')))}%`]]),
  hips: st("Đường hông: nghiêng, trọng lượng dồn lên chân phải, chân trái cong và thả lỏng.", s => [['tilt', `${(M.HIP * M.contra(M.U(s, 'doryphoros')) * 180 / Math.PI).toFixed(1)}°`]]),
  shoulders: st("Đường vai: nghiêng theo hướng ngược lại. Cơ thể uốn thành hình chữ S: contrapposto.", s => [['tilt', `${(-M.HIP * M.contra(M.U(s, 'doryphoros')) * 180 / Math.PI).toFixed(1)}°`]]),
  canon: st(`Quy chuẩn tỉ lệ: các bộ phận tỉ lệ với nhau; ở đây đầu bằng khoảng 1/${M.DORY.heads} chiều cao.`, () => [['head-heights', `${M.DORY.heads}`]]),
  augustus: st(`Augustus ở Prima Porta: đá cẩm thạch, ${M.AUG.m} m, cánh tay giơ lên, áo giáp ngực, thần Cupid cưỡi cá heo.`, () => [['found', `Prima Porta, ${M.AUG.found}`]]),
  ghost: st("Tượng Doryphoros bên dưới ông: cùng dáng đứng và tỉ lệ, được vay mượn.", s => [['shown', `${Math.round(100 * M.ghostU(M.U(s, 'augustus')))}%`]]),
  storeys: st(`Bốn tầng, mỗi tầng ${C.arches} vòm: bán cột Tuscan, Ionic và Corinth, rồi cột ốp tường Corinth ở tầng áp mái.`, () => [['size', `khoảng ${C.a} × ${C.b} m`], ['height', `khoảng ${C.h} m`]]),
  vaults: st(`Các vòm cuốn hình trụ bằng bê tông trên các bức tường tỏa tròn, chứa khoảng ${C.seats} khán giả và các lối đi tới chỗ ngồi của họ.`, () => [['seats', `about ${C.seats}`]]),
  cliff: st("Vách đá Deir el-Bahri: cung thánh trong cùng của ngôi đền được đục vào đó.", () => [['site', "Deir el-Bahri"]]),
  terraces: st(`${M.HAT.terraces} bậc thềm, mỗi bậc có một hàng cột trụ vuông phía trước.`, () => W(21)),
  ramps: st("Các dốc, trên cùng một trục, đưa đoàn rước từ thung lũng lên cung thánh trong đá.", s => [['climbed', `${Math.round(100 * M.walk(M.U(s, 'hatshepsut')))}%`]]),
  shrines: st("Bốn điện thờ bằng gỗ mạ vàng, lồng vào nhau, lấp đầy phòng mai táng.", () => [['found', `${M.TUT.found}`]]),
  sarcophagus: st("Quan tài đá, bằng quartzite, bên trong các điện thờ.", () => [['material', 'quartzite']]),
  coffins: st("Quan tài ngoài và quan tài giữa, bằng gỗ mạ vàng, mang hình dáng nhà vua.", () => [['coffins', "3 tất cả"]]),
  gold: st(`Quan tài trong cùng: vàng đặc, ${M.TUT.kg} kg, nhà vua trong vai Osiris, cầm gậy móc và roi.`, () => [['weight', `${M.TUT.kg} kg`], ['medium', work(23).medium]]),
  hall: st(`Sảnh: ${A.hall} cột, sáu nhân sáu, và hành lang cột ở ba phía, tổng cộng ${A.total}, cao khoảng ${A.m} m.`, () => [['columns', `${A.total}`]]),
  stairs: st("Cầu thang: mặt cầu thang được chạm khắc những người dâng cống và lính canh.", () => W(30)),
  delegations: st(`${A.delegations} đoàn sứ giả, mỗi đoàn mặc trang phục riêng, mang quà của xứ mình đến cho nhà vua.`, () => [['delegations', `${A.delegations}`]]),
  parthenon: st(`Đền Parthenon: kiểu Doric, ${PA.ends} × ${PA.sides} cột, ${PA.l} × ${PA.w} m, xây từ ${-PA.built[0]}–${-PA.built[1]} BCE.`, () => [['architects', "Iktinos và Kallikrates"]]),
  others: st("Propylaia (cổng vào), Đền Athena Nike, và Erechtheion với hiên có sáu tượng caryatid.", () => [['caryatids', '6']]),
  route: st("Đoàn rước Panathenaic: đi lên qua Propylaia và dọc theo Parthenon đến bàn thờ Athena.", s => [['walked', `${Math.round(100 * M.procession(M.U(s, 'acropolis')))}%`]]),
  house: st(`Nhà Vettii: được xây lại sau năm ${M.VETTII.rebuilt[0]} CE, bị vùi lấp năm ${M.VETTII.rebuilt[1]}.`, () => [['owners', "anh em nhà Vettii, những người nô lệ được giải phóng"]]),
  peristyle: st("Peristyle: một khu vườn được các cột bao quanh, các phòng của nó được vẽ theo Phong cách thứ Tư.", () => [['style', "Phong cách thứ Tư"]]),
  impluvium: st("Impluvium: một bể trong nền atrium, hứng nước mưa qua compluvium phía trên.", () => [['room', 'atrium']]),
  axis: st("Trục: từ lối vào, qua atrium, vào vườn. Khách nhìn thẳng được vào bên trong.", s => [['walked', `${Math.round(100 * M.visit(M.U(s, 'vettii')))}%`]]),
  veristic: st(`Vị quý tộc: đá cẩm thạch, khoảng ${M.PATR.cm} cm, giữ lại mọi đường nét của tuổi tác.`, () => W(42)),
  wrinkles: st("Những nếp nhăn: rãnh trên trán, má hóp, nếp bên miệng: vẻ trang nghiêm và từng trải.", () => [['style', 'verism']]),
  ideal: st("Một chân dung lí tưởng hóa, kiểu Hy Lạp và Cổ điển: nhẵn mịn, không tuổi, giống nhau cho mọi người.", () => [['style', 'idealism']]),
  column: st(`Cột Trajan: ${T.feet} phút La Mã (khoảng ${T.m} m) trên một bệ chứa tro của ông.`, () => [['height', `khoảng ${T.m} m`]]),
  helix: st(`Dải phù điêu: dài khoảng ${T.frieze} m, ${T.turns} vòng, ${T.figures.toLocaleString('en-US')} nhân vật: các cuộc chiến Dacia.`, s => [['wound', `${Math.round(100 * M.frieze(M.U(s, 'trajan')))}%`]]),
  libraries: st("Hai thư viện, Hy Lạp và Latinh, ở hai bên cây cột: từ các tầng trên của chúng, người đọc có thể theo dõi dải phù điêu.", () => [['libraries', '2']]),
  basilica: st("Basilica Ulpia: một sảnh có gian giữa, các gian bên và một hậu cung (apse) ở mỗi đầu, dành cho tòa án và buôn bán.", () => W(45)),
  stele: st(`Tấm bia: đá bazan, cao ${M.CODE.m} m. Bị mang đến Susa làm chiến lợi phẩm; được tìm thấy ở đó năm ${M.CODE.found}.`, () => W(19)),
  relief: st("Shamash, ngồi trên ngai, trao cho Hammurabi một cây gậy và một chiếc vòng: luật của nhà vua đến từ thần.", () => [['god', "Shamash (mặt trời, công lí)"]]),
  laws: st(`Khoảng ${M.CODE.laws} điều luật bằng chữ hình nêm, mỗi điều dạng “nếu… thì…”.`, s => [['written', `${Math.round(100 * M.write(M.U(s, 'hammurabi')))}%`]]),
  etemple: st(`Ngôi đền Etruria theo mô tả của Vitruvius: bệ cao, hiên sâu, ${M.VEII.cellas} cella, mái rộng và thấp.`, () => [['cellas', `${M.VEII.cellas}`]]),
  front: st("Chỉ có cầu thang ở mặt trước: ngôi đền quay về một hướng, không như đền Hy Lạp.", () => [['approach', "nhìn từ phía trước"]]),
  apollo: st(`Apollo ở Veii: đất nung, khoảng ${M.VEII.m} m, sải bước dọc theo nóc mái; được cho là của Vulca.`, () => [['found', `${M.VEII.found}`]]),
  prow: st("Mũi tàu, bằng đá cẩm thạch xám từ Rhodes.", () => [['marble', "xám, từ Rhodes"]]),
  nike: st(`Nike: nhân vật cao khoảng ${M.NIKE.m} m, đang đáp xuống, cánh dang ra sau, tà áo ướt trong gió.`, () => [['found', `Samothrace, ${M.NIKE.found}`], ["đã tìm thấy bàn tay", `${M.NIKE.hand}`]]),
  wind: st("Gió thổi từ phía trước, ép tà áo vào thân bà và kéo nó bay ra phía sau.", () => [['style', "Hy Lạp hóa"]]),
};
