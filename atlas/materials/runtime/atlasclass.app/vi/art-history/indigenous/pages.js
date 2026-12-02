// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MV = M.MESA, HD = M.HEAD, CU = M.CUSCO, TP = M.TEMPLO, SP = M.SERPENT;

export const PAGES = [
  {
    kicker: "Chủ đề 5", title: "Châu Mỹ bản địa", sub: "1000 TCN–1980 SCN",
    body: `
      <p class="lede">Nghệ thuật của các dân tộc bản địa châu Mỹ là một trong những truyền thống lâu đời nhất thế giới. Cội nguồn của nó nằm ở miền bắc châu Á, nhưng nó tự phát triển hàng nghìn năm, cho đến các cuộc xâm lược của người châu Âu bắt đầu từ năm 1492. Mười bốn tác phẩm bắt buộc của đơn vị này đi từ một ngôi đền ở vùng cao nguyên Peru, khởi công khoảng 900 BCE, đến một chiếc bình làm ở Pueblo San Ildefonso vào thế kỉ hai mươi.</p>
      <p>CED phân loại chúng theo hai cách. <b>Châu Mỹ cổ đại</b> là nghệ thuật làm ra trước năm 1550 ở phía nam biên giới Hoa Kỳ–Mexico ngày nay: <b>Mesoamerica</b> (người Maya, người Mexica hay Aztec) và <b>dãy Andes</b> (Chavín, Inka). <b>Bắc Mỹ bản địa</b> là nghệ thuật của các dân tộc ở phía bắc biên giới đó, từ thời cổ đại đến nay: Tây Nam, Đại Bình nguyên, rừng phía Đông, bờ biển Tây Bắc. Xuyên suốt chúng là những ý tưởng chung: nghệ thuật chứa sinh lực và được dùng để sử dụng, mặc, nhảy múa chứ không chỉ để ngắm nhìn; sự hòa hợp với thế giới tự nhiên; sự biến hình của pháp sư; và coi trọng chất liệu động vật như lông chim và da thú.</p>
      <p>Hình cho đồng hồ chạy từ ${M.fmtYear(M.MAP.from)} đến ${M.fmtYear(M.MAP.to)}: mỗi tác phẩm nhô lên, ${red('red')}, tại địa điểm của nó khi đồng hồ đến năm của tác phẩm. Tác phẩm không có địa điểm tìm thấy thì đứng ở thành phố nơi nó được làm ra.</p>
      <table class="data">
        <tr><th>chủ đề</th><th></th><th>tác phẩm</th></tr>
        <tr><td>5.1</td><td>Tương tác trong và giữa các nền văn hóa</td><td>154, 155, 161, 163, 165</td></tr>
        <tr><td>5.2</td><td>Chất liệu, quy trình và kĩ thuật</td><td>158, 159, 160, 162, 166</td></tr>
        <tr><td>5.3</td><td>Mục đích và đối tượng</td><td>157, 164</td></tr>
        <tr><td>5.4</td><td>Lí thuyết và cách diễn giải</td><td>153, 156</td></tr>
      </table>
      <p>Đơn vị 5 chiếm khoảng ${M.UNIT.share} phần trắc nghiệm.</p>`,
    cam: { target: [ST.map - 2, 0, 1.0], az: 0, el: 68, dist: 86 }, lit: 'w157', look: {}, scene: 'map',
    fig: "Mười bốn tác phẩm, hai châu lục",
  },
  {
    kicker: '5.1', title: "Các nhà vách đá Mesa Verde", sub: "Cliff Palace: một ngôi làng xây trong hốc vách đá",
    body: `
      ${plate(154)}
      <p class="lede">Trên các cao nguyên mesa ở tây nam Colorado, người Ancestral Puebloan canh tác trên đỉnh trong nhiều thế kỉ; khoảng 1200 CE nhiều người chuyển xuống các hốc của vách hẻm núi và xây làng ở đó. Cliff Palace, ngôi làng lớn nhất, có ${MV.rooms} phòng và ${MV.kivas} kiva, dành cho khoảng ${MV.people} người.</p>
      <p>Các bức tường là những khối sa thạch được đẽo bằng đá sông cứng hơn, xây trong vữa đất, nước và tro, với những viên đá nhỏ chèn vào khe, rồi trát màu đất. Các phòng cao từ một đến bốn tầng dựa vào phía sau hốc đá. Phía trước là các <b>kiva</b>: những căn phòng tròn chìm xuống đất và có mái, vào bằng thang qua mái, dùng cho nghi lễ và tụ họp. Một lỗ nhỏ trên sàn, <b>sipapu</b>, gợi nhớ nơi tổ tiên đã bước ra thế giới này. Niên đại theo vòng cây cho thấy phần lớn công trình được xây giữa khoảng 1190 và 1260.</p>
      <p>Địa điểm này đáp lại môi trường của nó. Hốc đá quay về hướng nam-tây nam: vào mùa hè phần đá nhô ra che nắng cho các phòng khỏi mặt trời trên cao, vào mùa đông mặt trời thấp rọi vào trong. Chỉ vài thế hệ sau, trong một đợt hạn hán dài cuối những năm 1200, người dân rời đi và di cư về phía nam; người Hopi, Zuni và các Pueblo Rio Grande coi họ là tổ tiên. Đó là lí do tên gọi cũ <i>Anasazi</i>, một từ của người Navajo, đã nhường chỗ cho <b>Ancestral Puebloan</b>. Các chủ trang trại tình cờ phát hiện Cliff Palace năm 1888; nó trở thành công viên quốc gia năm 1906.</p>
      <p>Trong kì thi: kiến trúc được định hình bởi môi trường, chức năng nghi lễ của kiva, và sự liên tục với các dân tộc Pueblo còn sống. Hình chạy một năm vào buổi trưa: ${red('sun')} chiếu vào các phòng vào mùa đông và gặp phần đá nhô ra vào mùa hè; ${blue('blue')}, các kiva.</p>`,
    cam: { target: [ST.mesa, 1.6, 0], az: 16, el: 14, dist: 34 }, lit: 'sun', look: {}, scene: 'mesa',
    fig: "Nắng mùa đông, bóng râm mùa hè",
  },
  {
    kicker: '5.1', title: "Yaxchilán", sub: "một thành phố Maya bên sông Usumacinta, và thị kiến của một hoàng hậu",
    body: `
      ${plate(155)}
      <p class="lede">Yaxchilán nằm trong một khúc quanh của sông Usumacinta, ở biên giới Mexico và Guatemala ngày nay. Các vị vua của nó xây đền trên những bậc thềm leo từ bờ sông lên và ghi lại công trạng của mình bằng đá chạm.</p>
      <p><b>Công trình 23</b> do vua Itzamnaaj Bahlam III (Shield Jaguar Đại đế; các sách cũ gọi ông là Shield Jaguar II) xây cho người vợ chính của ông, <b>bà K’ab’al Xook</b>, và được khánh thành năm ${M.YAX.dedicated}: nó thường được gọi là ngôi đền Maya đầu tiên làm cho một phụ nữ. Phía trên ba cửa của nó là các Lintel ${M.YAX.lintels.join(', ')}, những thanh đá vôi được chạm ở <b>mặt dưới</b>, xem bằng cách ngước lên khi đi qua bên dưới. Trên Lintel 24, bà kéo một sợi dây gắn gai xuyên qua lưỡi, một nghi lễ <b>trích máu</b>, trong khi nhà vua cầm đuốc. Trên Lintel 25, một <b>con rắn thị kiến</b> trồi lên từ chiếc bát đựng giấy dính máu, và một chiến binh bước ra từ hàm nó: vị sáng lập triều đại, hoặc chính nhà vua, các học giả không đồng ý với nhau. Văn bản chính của nó được chạm theo hình ảnh phản chiếu. Cả hai lintel nằm trong Bảo tàng Anh từ khi Alfred Maudslay lấy đi năm 1882.</p>
      <p>Về sau, Bird Jaguar IV (trị vì 752–768) xây Công trình 33, một ngôi đền có <b>mào mái</b> cao và một cầu thang khắc chữ tượng hình, cao trên sông. Các ký tự trên các lintel, được đọc nhờ công trình của Tatiana Proskouriakoff đầu những năm 1960, cho thấy chữ khắc của người Maya ghi lại lịch sử: các vị vua, niên đại, các bà vợ và chiến tranh.</p>
      <p>Trong kì thi: nghệ thuật tôn vinh một vị vua và dòng dõi của ông, nghi lễ và thị kiến của pháp sư, và vai trò của phụ nữ hoàng gia. Hình nhấc Lintel 25 khỏi Công trình 23 và xoay nó để thấy mặt chạm; ${red('red')} các lintel, ${blue('blue')} dòng sông.</p>`,
    cam: { target: [ST.yax, 1.6, 0.6], az: 18, el: 16, dist: 27 }, lit: 'lintels', look: {}, scene: 'yax',
    fig: "Lintel 25, được chạm ở mặt dưới",
  },
  {
    kicker: '5.1', title: "Thành phố Machu Picchu", sub: "một điền trang hoàng gia của người Inka trên sườn núi, xây vào núi",
    body: `
      ${plate(161)}
      <p class="lede">Machu Picchu nằm trên một sườn núi cao khoảng ${M.MACHU.alt.toLocaleString('en-US')} m, giữa các đỉnh Machu Picchu và Huayna Picchu, phía trên một khúc quanh của sông Urubamba. Nó được xây khoảng 1450, có lẽ là điền trang hoàng gia của vua Inka Pachacuti.</p>
      <p>Những người thợ dùng chính đá granite của sườn núi. Các đền thờ và phòng hoàng gia là <b>ashlar</b> tinh xảo, những khối đá cắt được ghép khít không cần vữa; nhà ở và kho chứa thì dùng đá ruộng thô hơn đặt trong đất sét. Các công trình thuận theo tảng đá: <b>Torreón</b>, một tháp cong xây trên một mỏm đá được chạm khắc, có một cửa sổ mà mặt trời mọc xuyên qua vào ngày hạ chí tháng Sáu, và <b>Intihuatana</b> là nền đá gốc được chạm thành một khối đá bậc thang. Nghệ thuật Andes, theo CED, điêu khắc chính thiên nhiên và đặt kiến trúc cho vừa với đất.</p>
      <p>Các sườn dốc được giữ bằng những <b>thềm ruộng bậc thang</b> để canh tác và giữ ổn định. Phía sau mỗi bức tường chắn là lớp đất đắp nhiều tầng, đá lớn ở đáy, rồi sỏi, cát và đất mặt, để mưa lớn thoát đi ngầm dưới đất thay vì cuốn trôi ngọn núi. Các kĩ sư nghiên cứu địa điểm, Kenneth Wright và Alfredo Valencia Zegarra, ước tính có tới ${M.MACHU.under}% công sức của những người thợ nằm dưới mặt đất.</p>
      <p>Người Tây Ban Nha không bao giờ tìm thấy nó. Hiram Bingham được những nông dân địa phương dẫn đến đó năm 1911, và các gia đình đang sống và canh tác trên các thềm. Hình cắt mở một thềm: ${red('red')} các lớp của nó, ${blue('blue')} mưa thấm thoát qua chúng.</p>`,
    cam: { target: [ST.machu, 3.0, -1.6], az: 34, el: 20, dist: 38 }, lit: 'fill', look: {}, scene: 'machu',
    fig: "Một thềm ruộng, được cắt mở",
  },
  {
    kicker: '5.1', title: "Túi đeo chéo bandolier", sub: "Đồ đính cườm của người Lenape: một hình thức xưa trong chất liệu mới",
    body: `
      ${plate(163)}
      <p class="lede">Một chiếc túi có dây đeo rộng, đeo qua một vai và chéo qua người để phần túi buông ở hông. Chiếc này, nay ở Bảo tàng Quốc gia Người Mỹ bản địa, là của người Lenape (Delaware), khoảng 1850: da thú phủ hạt cườm thủy tinh, cùng vải cotton, ruy băng lụa, sợi len và các ống kim loại hình nón.</p>
      <p>Hình dạng của nó có lẽ theo các túi đạn và túi đựng băng đạn của lính châu Âu, và những <b>hạt cườm thủy tinh</b> của nó được đưa đến qua buôn bán từ châu Âu. Trước đó, các nghệ nhân vùng rừng phía Đông trang trí da thú bằng gai nhím nhuộm màu; hạt cườm, sáng hơn và dễ làm hơn, thay chỗ chúng, và những họa tiết cũ chuyển sang chất liệu mới. Đây là điểm CED nêu: những chất liệu nhập về như hạt cườm thủy tinh nay được coi là truyền thống: “không có một nền nghệ thuật Người Mỹ bản địa nào duy nhất, vượt thời gian, và chính gốc.”</p>
      <p>Phụ nữ làm túi đeo chéo; đàn ông đeo chúng, trong các nghi lễ và như dấu hiệu địa vị. Các họa tiết hoa và đường ruy băng của nó cho thấy vải dệt châu Âu được hấp thụ vào một hình thức bản địa. Đến 1850, người Lenape đã bị buộc rời quê hương dọc sông Delaware, đi về phía tây qua Ohio, Indiana và Kansas đến Oklahoma, cùng các nhóm khác ở Wisconsin và Ontario: chiếc túi được làm từ chất liệu mới bởi một dân tộc ở những nơi mới, giữ vững một tập tục xưa.</p>
      <p>Hình: ${red('bag')} trên người mặc đang xoay, và ${blue('beads')} được khâu lên đó, từng hạt một.</p>`,
    cam: { target: [ST.bag, 1.5, 0], az: 12, el: 8, dist: 10 }, lit: 'bag', look: {}, scene: 'bag',
    fig: "Đeo chéo qua người",
  },
  {
    kicker: '5.1', title: "Da nai sừng tấm sơn màu", sub: "một Lễ Vũ điệu Mặt Trời và cuộc săn bò rừng, được vẽ trong khu bảo tồn",
    body: `
      ${plate(165)}
      <p class="lede">Một tấm da nai sừng tấm được vẽ khoảng 1890–1900 tại Khu bảo tồn Wind River ở Wyoming, được cho là của nghệ sĩ Eastern Shoshone <b>Cotsiogo</b> (Cadzi Cody). Nay ở Bảo tàng Brooklyn, nó rộng khoảng 2 m mỗi chiều. Ở trung tâm là một khu trại và <b>Vũ điệu Mặt Trời</b>, một con đại bàng phía trên cột chính giữa và một đầu bò rừng ở dưới; xung quanh, những người cưỡi ngựa săn bò rừng bằng súng trường.</p>
      <p>Vẽ trên da là nghệ thuật xưa của Đại Bình nguyên: theo tục lệ, đàn ông vẽ hình người và câu chuyện (công trạng, trận đánh, thị kiến), phụ nữ vẽ họa tiết hình học. Cotsiogo vẽ vào lúc cả hai cảnh ấy đã thuộc về quá khứ. Các đàn bò rừng lớn đã bị hủy diệt vào những năm 1880, và chính phủ Hoa Kỳ cấm Vũ điệu Mặt Trời cùng các nghi lễ khác. Trong khu bảo tồn, Cotsiogo bán những tấm da vẽ cho khách du lịch và những người mua không phải bản địa: kí ức được vẽ ra cho một thị trường bên ngoài.</p>
      <p>Đó là lí do tấm da nằm ở mục 5.1. Nó cho thấy sự tương tác: con ngựa, do người Tây Ban Nha mang đến, đã trở thành phần thiết yếu của đời sống và nghệ thuật Đại Bình nguyên, như CED lưu ý; một công chúng bên ngoài định hình tác phẩm; và bức tranh giữ cho các nghi lễ sống trong hình ảnh trong khi chúng bị cấm trên thực tế.</p>
      <p>Hình: ${red('dancers')} vòng quanh cột Vũ điệu Mặt Trời, và quanh rìa là ${blue('riders')} đuổi theo bò rừng bison.</p>`,
    cam: { target: [ST.hide, 2.2, 0], az: 0, el: 6, dist: 17 }, lit: 'sundance', look: {}, scene: 'hide',
    fig: "Vũ điệu, và cuộc săn quanh nó",
  },
  {
    kicker: '5.2', title: "Mũ lông chim của một vị vua", sub: "lông chim quetzal và vàng, của người Mexica",
    body: `
      ${plate(158)}
      <p class="lede">Một chiếc quạt lông chim xanh cao ${HD.h} cm và rộng ${HD.w} cm, nay ở Weltmuseum Wien: chiếc mũ lông chim duy nhất còn sót lại thuộc loại này từ Mexico trước cuộc chinh phục.</p>
      <p>Nó được làm bởi <b>amanteca</b>, những thợ làm đồ lông chim chuyên nghiệp của người Mexica. Chiếc quạt bên ngoài là hàng trăm chiếc lông đuôi dài của chim <b>quetzal</b> đực, loài chim của rừng mây xa về phía nam, có được qua buôn bán và cống nạp. Bên trong là các dải lông <b>cotinga</b> xanh dương cùng lông của loài diệc thìa hồng và loài cu sóc, và hơn một nghìn miếng vàng nhỏ. Lông được buộc vào khung bằng gỗ và sợi.</p>
      <p>Với người Mexica, lông chim là chất liệu quý nhất, hơn cả vàng, và màu xanh lục hơn tất cả: lông quetzal và ngọc jadeite, CED lưu ý, được quý trọng khắp Mesoamerica. Chỉ những tầng lớp cao nhất mới được mang chúng.</p>
      <p>Lịch sử của nó là một phần ý nghĩa của nó. Nó được ghi nhận lần đầu năm 1596, trong bộ sưu tập của Đại công tước Ferdinand II tại lâu đài Ambras ở Áo; cái tên “mũ của Motecuhzoma” là một nhãn đặt về sau mà không có tài liệu nào làm căn cứ, và chính bảo tàng cho rằng nhiều khả năng đó là mũ của một thầy tế. Mexico đã yêu cầu trả lại; một nghiên cứu Mexico–Áo năm 2010–2012 thấy rằng nó quá mong manh để vận chuyển. Hình mở chiếc quạt ra: ${red('red')} lông quetzal, ${blue('blue')} dải cotinga.</p>`,
    cam: { target: [ST.head, 2.6, 0], az: 0, el: 6, dist: 21 }, lit: 'quetzal', look: {}, scene: 'head',
    fig: "Chiếc quạt mở ra",
  },
  {
    kicker: '5.2', title: "Thành phố Cusco", sub: "thủ đô của người Inka, và tu viện xây trên đền thờ của nó",
    body: `
      ${plate(159)}
      <p class="lede">Cusco là thủ đô của đế quốc Inka. Vua Pachacuti, từ khoảng ${CU.built}, xây lại nó bằng đá; các nhà biên niên sử nói mặt bằng của nó có hình con báo sư tử puma, với pháo đài-đền <b>Saqsa Waman</b> là cái đầu, một cách đọc vẫn còn tranh cãi.</p>
      <p>Khối xây của nó là nghệ thuật Inka mà CED đặc biệt nêu ra. Các khối andesite được đẽo bằng cách đập với những búa đá cứng hơn và ghép vào nhau bằng cách thử, không dùng vữa, khít đến mức không lưỡi dao nào lách vào được các khe. Cửa ra vào và hốc tường có hình <b>thang</b>, hẹp hơn ở phía trên. Ba tầng tường dích dắc của Saqsa Waman được xây bằng những viên đá nặng hơn 100 tấn.</p>
      <p><b>Qorikancha</b>, “khu bao vàng,” là đền thờ Inti, thần mặt trời; tường của nó được bọc bằng những tấm vàng. Sau cuộc chinh phục, người Tây Ban Nha lột sạch và giao nó cho dòng Đa Minh, họ xây tu viện <b>Santo Domingo</b> trên các bức tường của nó (${CU.convent.join('–')}), dùng lại bức tường cong của người Inka bên dưới cung thánh của nhà thờ. Trận động đất năm ${CU.quakes[0]} làm nhà thờ hư hại nặng; trận năm ${CU.quakes[1]} lại làm nó hư hại và làm lộ ra những bức tường Inka vẫn đứng vững.</p>
      <p>Trong kì thi: khối xây ashlar của người Inka, và công trình thuộc địa đặt lên trên như cuộc chinh phục được làm cho hữu hình. Hình: ${red("Tường Inka")}, ${blue('convent')} mọc lên trên chúng và rung chuyển trong mỗi trận động đất.</p>`,
    cam: { target: [ST.cusco - 1, 1.6, -0.6], az: 18, el: 22, dist: 31 }, lit: 'inka', look: {}, scene: 'cusco',
    fig: "Một tu viện trên bức tường Inka",
  },
  {
    kicker: '5.2', title: "Bắp ngô", sub: "ngô làm bằng kim loại, cho một khu vườn vàng",
    body: `
      ${plate(160)}
      <p class="lede">Một bắp ngô đang trồi ra khỏi lớp bẹ, làm từ kim loại tấm mỏng: các hạt ngô được nâng lên bằng <b>repoussé</b> (thợ kim hoàn đập tấm kim loại từ phía sau để các hình nổi phồng lên ở mặt trước) giữa những chiếc lá kim loại lởm chởm.</p>
      <p>Ngô là lương thực chính của vùng Andes và là ngũ cốc làm <i>chicha</i>, loại bia ngô được uống trong mọi nghi lễ của người Inka. Các nhà biên niên sử Tây Ban Nha mô tả, trong Qorikancha ở Cusco, một khu vườn bằng vàng và bạc: cây ngô, lạc đà không bướu llama và người chăn chúng, tất cả đều bằng kích thước thật, làm bằng kim loại. Vàng là mồ hôi của mặt trời, bạc là nước mắt của mặt trăng, và những tác phẩm như vậy là vật cúng, không phải tiền. Hầu như tất cả đã bị người Tây Ban Nha nấu chảy, bắt đầu với số tiền chuộc vua Atahualpa năm 1532–1533.</p><p>Sự khan hiếm đó nêu ra câu hỏi khác của trang này. Những bắp ngô trong CED, ở Bảo tàng Ethnologisches của Berlin, dài khoảng 26 cm, và một nghiên cứu năm 2017 thấy rằng chúng được mua từ các tay buôn ở New York vào những năm 1960 và kim loại của chúng là bạc và đồng, không có vàng. Một số học giả nay nghi ngờ chúng có phải của người Inka hay không: một lời nhắc rằng lịch sử sưu tầm của một tác phẩm cũng là bằng chứng.</p>
      <p>CED xếp chúng vào hệ thứ bậc chất liệu của vùng Andes: kim loại đứng giữa, dưới vải dệt, lông chim và đá xanh, trên gốm và gỗ. Bắp ngô là một tác phẩm về loài cây bình thường nhất, làm bằng chất liệu quý, cho một nơi thiêng liêng: lòng tôn kính thế giới thực vật của vùng Andes trong một vật.</p>
      <p>Hình: một bắp ngô rỗng được cắt bớt để thấy tấm kim loại, ${red('kernels')} của nó được nâng lên từng hạt một bởi ${blue('punch')} làm việc từ bên trong.</p>`,
    cam: { target: [ST.maize, 1.8, 0], az: 20, el: 14, dist: 11 }, lit: 'kernels', look: {}, scene: 'maize',
    fig: "Được nâng lên từ phía sau",
  },
  {
    kicker: '5.2', title: "Áo tunic All-T’oqapu", sub: "một chiếc áo dài làm hoàn toàn từ những ô vuông của người Inka",
    body: `
      ${plate(162)}
      <p class="lede">Một chiếc áo dài ${M.TUNIC.h} cm dài và ${M.TUNIC.w} cm rộng, nay ở Dumbarton Oaks tại Washington, DC, được dệt trên sợi dọc cotton không nhuộm với sợi ngang bằng lông lạc đà họ Camelidae nhuộm màu, ${M.TUNIC.wefts.join('–')} sợi trên mỗi centimet, và được phủ gần như hoàn toàn bằng <b>t’oqapu</b>: những ô vuông nhỏ, mỗi ô có họa tiết hình học riêng.</p>
      <p>Vải là chất liệu được quý trọng nhất của vùng Andes, đứng đầu thứ bậc mà CED mô tả, được tặng làm quà, đốt làm vật cúng, được nhà nước cất giữ. Loại tốt nhất, <b>qompi</b>, là vải tapestry dệt với nhiều sợi đến mức hai mặt giống nhau; nó do các chuyên gia làm, trong đó có <b>aqllakuna</b>, những phụ nữ được chọn sống tách biệt để dệt cho nhà nước và các vị thần. Áo dài Andes được dệt theo hình thành một mảnh, không bao giờ bị cắt (cắt sẽ làm hại sinh lực của tấm vải), gấp ở vai với một khe để chui đầu và khâu hai bên sườn.</p>
      <p>Hầu hết áo dài Inka mang một họa tiết duy nhất, hoặc một dải t’oqapu ở eo; không chiếc áo dài nào khác được biết có nhiều ô như thế, hay đa dạng như thế. Một ô là một chiếc áo dài nhỏ xíu kẻ ô bàn cờ với cổ áo màu đỏ, chiếc áo mà lính Inka mặc: những trang phục khác xuất hiện bên trong chiếc áo này. Độ tinh xảo và sự đa dạng của nó gợi ý nó được làm cho nhà vua, <b>Sapa Inka</b>; một cách đọc cho rằng các họa tiết của nó đại diện cho các dân tộc và vùng đất ông cai trị. Người Inka không có chữ viết, và liệu t’oqapu có phải một hệ thống ký hiệu hay không vẫn còn tranh cãi.</p>
      <p>Hình dệt lưới ô từng ô một; ${red('red')} mỗi ô khi nó được dệt. Lưới ô chỉ là sơ đồ, không phải số ô thực.</p>`,
    cam: { target: [ST.tunic, 2.4, 0], az: 0, el: 4, dist: 16 }, lit: 'toqapu', look: {}, scene: 'tunic',
    fig: "Một lưới các ô vuông",
  },
  {
    kicker: '5.2', title: "Bình gốm đen trên nền đen", sub: "Maria và Julian Martínez, Pueblo San Ildefonso",
    body: `
      ${plate(166)}
      <p class="lede">Một chiếc bình đen trên đó họa tiết cũng màu đen: bóng ở chỗ được đánh bóng, mờ ở chỗ được vẽ. Nó do <b>Maria Martínez</b> và chồng bà <b>Julian</b> làm tại Pueblo San Ildefonso, New Mexico.</p>
      <p>Công việc được chia sẻ, như gốm của người Pueblo: Maria nặn và đánh bóng, Julian vẽ. Chiếc bình được <b>cuốn dải đất sét</b> bằng tay, không quay trên bàn xoay, được cạo nhẵn, phủ lớp nước đất và <b>đánh bóng</b> bằng đá. Julian vẽ họa tiết lên trên lớp bóng bằng nước đất mờ. Việc nung là kiểu phủ kín: các bình được phủ phân khô, làm lửa thiếu không khí; khói khiến đất sét đỏ chuyển sang đen, phần nền được đánh bóng thì sáng, còn họa tiết được vẽ thì mờ.</p>
      <p>Phong cách này là một sự <b>phục hưng</b>. Nhà khảo cổ Edgar Lee Hewett, khi đào các địa điểm của tổ tiên trên cao nguyên Pajarito khoảng 1908 (Julian làm việc ở cuộc đào), đã nhờ Maria làm những chiếc bình giống các mảnh gốm cổ ông tìm thấy; đến khoảng 1919, bà và Julian đã tìm ra kĩ thuật đen trên đen. CED nêu nó như trường hợp nơi các câu chuyện bản địa và không bản địa hội tụ: sự phục hưng kĩ thuật cổ được các nhà nhân học khuyến khích. Từ khoảng 1923 Maria kí tên lên các bình của mình (lúc đầu là “Marie”, sau đó có thêm tên Julian), và chúng được bán cho các nhà sưu tầm dưới tên bà; những chiếc bình đưa bà thành một nghệ sĩ cá nhân trên thị trường hiện đại trong khi các thợ gốm San Ildefonso, được bà dạy, giữ gìn truyền thống.</p>
      <p>Hình: cuốn dải, đánh bóng, vẽ, nung; ${red('red')} phần thân được đánh bóng, ${blue('blue')} họa tiết mờ.</p>`,
    cam: { target: [ST.pot, 1.2, 0], az: 14, el: 14, dist: 14 }, lit: 'polished', look: {}, scene: 'pot',
    fig: "Cuốn dải, đánh bóng, vẽ, phủ kín khi nung",
  },
  {
    kicker: '5.3', title: "Templo Mayor", sub: "ngôi đền đôi ở trung tâm Tenochtitlan",
    body: `
      ${plate(157)}
      <p class="lede">Người Mexica lập Tenochtitlan trên một hòn đảo ở hồ Texcoco, theo truyền thống vào năm ${TP.founded}. Ở trung tâm của nó là Templo Mayor: một kim tự tháp bậc thang mang <b>hai ngôi đền song sinh</b> và hai cầu thang song sinh.</p>
      <p>Ở phía nam là đền thờ <b>Huitzilopochtli</b>, thần mặt trời và chiến tranh bảo hộ của người Mexica; ở phía bắc là đền thờ <b>Tlaloc</b>, thần mưa và nông nghiệp. Kim tự tháp tượng trưng cho hai ngọn núi thiêng: Coatepec, Núi Rắn, nơi Huitzilopochtli sinh ra, và Tonacatepetl, Núi Lương Thực. Chiến tranh và nước, cống nạp và lương thực: hai điều đế quốc sống nhờ.</p>
      <p>Nó được mở rộng qua ${TP.phases} giai đoạn chính, mỗi kim tự tháp mới xây chồng lên cái trước, như CED nói về các địa điểm thiêng ở Mesoamerica. Dưới chân cầu thang của Huitzilopochtli là <b>Đá Coyolxauhqui</b>, một đĩa đá núi lửa do các công nhân điện phát hiện năm ${TP.found}: nữ thần mặt trăng, bị anh trai Huitzilopochtli chặt đầu và chia thây khi bà tấn công mẹ họ ở Coatepec. Những tù nhân bị hiến tế bị ném xuống cầu thang để rơi lên bà, lặp lại huyền thoại trước đám đông ở quảng trường. Những vật cúng chôn trong kim tự tháp chứa đồ vật từ khắp đế quốc, trong đó có một <b>mặt nạ jadeite kiểu Olmec</b> đã khoảng hai nghìn năm tuổi: vật gia bảo của một dân tộc xưa hơn. <b>Đá Lịch</b> bằng đá bazan được tìm thấy gần đó năm 1790.</p>
      <p>Trong kì thi: mục đích và đối tượng (những nghi lễ công cộng lớn, và vật cúng chỉ dành cho các vị thần), cùng mặt bằng đôi. Hình cắt đôi kim tự tháp để thấy các giai đoạn lồng bên trong; ${red('red')} đền Huitzilopochtli và Đá Coyolxauhqui, ${blue('blue')} đền Tlaloc.</p>`,
    cam: { target: [ST.templo - 1.2, 2.0, 0.8], az: -42, el: 22, dist: 33 }, lit: 'huitz', look: {}, scene: 'templo',
    fig: "Bảy ngôi đền, cái này nằm trong cái kia",
  },
  {
    kicker: '5.3', title: "Mặt nạ biến hình", sub: "Kwakwaka’wakw: một chiếc mặt nạ mở ra trong điệu múa",
    body: `
      ${plate(164)}
      <p class="lede">Một chiếc mặt nạ bằng gỗ chạm khắc và sơn màu, nay ở Bảo tàng Musée du quai Branly ở Paris, có thể biến đổi: trong điệu múa, người múa giật các sợi dây và gương mặt bên ngoài, một con chim (quạ hoặc đại bàng), tách ra để lộ gương mặt thứ hai bên trong, một tổ tiên con người.</p>
      <p>Người Kwakwaka’wakw ở Bờ Tây Bắc của Canada biểu diễn những chiếc mặt nạ như vậy trong các nghi lễ mùa đông và trong <b>potlatch</b>, một bữa tiệc nơi một gia đình phô bày các quyền thừa kế, tên gọi, điệu múa và huy hiệu của mình, và tặng quà cho những vị khách chứng kiến. Chiếc mặt nạ kể câu chuyện nguồn gốc của một gia đình, khoảnh khắc một tổ tiên cởi bỏ hình dạng con vật; quyền trình diễn nó là có chủ sở hữu. Nó được làm ra để được nhìn thấy khi chuyển động, dưới ánh lửa, vào cao trào của điệu múa, không phải trong tủ kính: nghệ thuật, như CED nói, là “mang tính tham gia và chủ động”.</p>
      <p>Các mặt nạ do những nghệ nhân chuyên nghiệp được các gia đình đặt làm chạm khắc. Canada cấm potlatch từ ${M.POTLATCH.ban} đến ${M.POTLATCH.lifted}; năm 1921, sau một buổi potlatch tổ chức bất chấp luật pháp, chính phủ tịch thu mặt nạ và lễ phục, một số đã được trả về các trung tâm văn hóa Kwakwaka’wakw. Nhiều mặt nạ cuối thế kỉ XIX đã vào các bảo tàng và tay sưu tầm trong những năm này.</p>
      <p>Hình đóng và mở chiếc mặt nạ trên các ${blue('strings')} của nó: ${red("gương mặt bên trong")} hiện ra.</p>`,
    cam: { target: [ST.mask, 1.8, 0.4], az: 22, el: 12, dist: 14 }, lit: 'face', look: {}, scene: 'mask',
    fig: "Gương mặt bên ngoài mở ra",
  },
  {
    kicker: '5.4', title: "Chavín de Huántar", sub: "một ngôi đền gồm những hành lang tối ở dãy Andes",
    body: `
      ${plate(153)}
      <p class="lede">Một quần thể đền thờ ở độ cao khoảng ${M.CHAVIN.alt.toLocaleString('en-US')} m trên vùng cao nguyên phía bắc Peru, nơi hai dòng sông gặp nhau, giữa bờ biển và Amazon. Những người hành hương đến từ rất xa.</p>
      <p><b>Đền Cũ</b> là một hình chữ U gồm các bệ đá mở về phía đông quanh một quảng trường tròn lõm xuống. Bên trong là những <b>hành lang</b> hẹp, không có ánh sáng, rẽ góc liên tục. Ở trung tâm, nơi hai hành lang giao nhau, là <b>Lanzón</b>, một cột đá granite cao khoảng ${M.CHAVIN.lanzon} m, chạm khắc một sinh vật có nanh với tóc rắn, một tay giơ lên và một tay hạ xuống; đỉnh của nó xuyên vào hành lang phía trên. Trên các bức tường ngoài, những <b>đầu chốt (tenon head)</b> chạm khắc cho thấy một gương mặt người dần biến thành gương mặt thú có nanh: sự biến hình của pháp sư, có lẽ nhờ mescaline của cây xương rồng San Pedro. Cổng Đen và Trắng của Đền Mới có một nửa bằng granite trắng và một nửa bằng đá vôi đen. Thợ kim hoàn Chavín rèn <b>hợp kim vàng</b> thành đồ trang sức.</p>
      <p>Cách diễn giải về nó đã thay đổi theo bằng chứng. Julio C. Tello, khai quật từ năm 1919, gọi Chavín là “nền văn hóa mẹ” của dãy Andes. Các cuộc khai quật sau (Richard Burger, John Rick) cho thấy một lịch sử dài, theo từng giai đoạn. Nhóm của Rick tìm thấy những chiếc kèn vỏ ốc trong một hành lang năm 2001 và nghiên cứu các rãnh nước cùng âm thanh của các hành lang: họ lập luận rằng ngôi đền được xây để tác động vào các giác quan của người hành hương, bóng tối, âm thanh vang vọng, ánh sáng đột ngột, để các thầy tư tế có thể cho thấy vị thần và xây dựng quyền uy.</p>
      <p>Trong kì thi: địa điểm, hình tượng học và bằng chứng mới định hình các cách đọc như thế nào. Hình: một ${blue('pilgrim')} đi vào từ quảng trường qua bóng tối đến ${red("Lanzón")}.</p>`,
    cam: { target: [ST.chavin, 1.2, -0.6], az: 24, el: 34, dist: 31 }, lit: 'lanzon', look: {}, scene: 'chavin',
    fig: "Qua bóng tối đến Lanzón",
  },
  {
    kicker: '5.4', title: "Gò Rắn lớn", sub: "một hình tượng bằng đất, và cuộc tranh luận về niên đại của nó",
    body: `
      ${plate(156)}
      <p class="lede">Một công trình đất hình con rắn, dài khoảng ${SP.ft.toLocaleString('en-US')} ft (${SP.m} m) và cao khoảng 3 ft, uốn lượn dọc một sống đồi phía trên Ohio Brush Creek ở miền nam Ohio.</p>
      <p>Đây là một <b>gò hình tượng (effigy mound)</b>, một gò có hình dạng con vật: không ai được chôn trong đó. Thân uốn cong bảy lần giữa cái đuôi cuộn và cái đầu ở cuối sống đồi, với một hình bầu dục ở hàm, được đọc là con mắt, quả trứng hoặc mặt trời. Đầu hướng về phía <b>hoàng hôn hạ chí</b>, và một số người đề xuất các hướng thẳng hàng khác cho các khúc uốn; như mọi cách đọc kiểu này, chúng còn gây tranh cãi. Bản thân sống đồi nằm trong một cấu trúc va chạm cổ xưa, một mảng nền đá bị xáo trộn.</p>
      <p>Ai xây nó, và khi nào, là bài học về diễn giải của trang này. Frederic Ward Putnam của Harvard khai quật tại địa điểm này vào những năm 1880; các gò mộ gần đó thuộc về người <b>Adena</b> sớm hơn. Năm 1991, các mốc carbon phóng xạ từ than củi trong con rắn cho khoảng năm 1070 CE, chỉ về nền văn hóa <b>Fort Ancient</b> muộn hơn: niên đại mà CED dùng, và một liên hệ với sao chổi năm 1066 mà một số người đã gợi ý. Năm 2014, một nghiên cứu mới định niên đại đất từ gò vào khoảng 300 BCE và lập luận rằng người Adena đã xây nó, với những lần sửa chữa về sau; cuộc tranh luận vẫn tiếp diễn. Cùng một gò, phương pháp mới, một câu trả lời khác.</p>
      <p>Hình vẽ ${red('serpent')} từ đuôi đến đầu, rồi đặt ${blue('sun')} hạ chí mùa hè dọc theo đầu nó.</p>`,
    cam: { target: [ST.serpent - 1.0, 0.6, -0.4], az: -10, el: 52, dist: 46 }, lit: 'serpent', look: {}, scene: 'serpent',
    fig: "Đầu hướng về hoàng hôn hạ chí",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).place, work(n).culture].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['culture', work(n).culture || work(n).place]] });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  rooms: { text: `Các phòng của Cung điện Vách đá: những khối sa thạch gắn bằng vữa đất, nước và tro, cao từ một đến bốn tầng dựa vào vách trong của hốc đá. Tổng cộng ${MV.rooms} phòng.`, facts: () => [['rooms', `${MV.rooms}`], ['people', `about ${MV.people}`]] },
  kivas: { text: "Kiva: những căn phòng tròn chìm xuống đất, có mái, vào bằng thang qua mái; một lỗ nhỏ ở sàn, sipapu, gợi nhớ nơi con người xuất hiện.", facts: () => [['kivas', `${MV.kivas}`]] },
  sun: { text: `Mặt trời giữa trưa trong một năm ở ${MV.lat}° B. Dưới khoảng ${Math.round(M.cutoff)}° (hốc đá trong hình) nắng chiếu tới các phòng; cao hơn, mái đá nhô ra che bóng chúng.`, facts: s => { const u = M.U(s, 'mesa'); return [['month', M.monthOf(u)], ["Mặt Trời giữa trưa", `cao ${Math.round(M.noonAlt(u))}°`], ['rooms', M.sunlit(u) ? "có nắng" : "trong bóng râm"]]; } },
  river: { text: "Sông Usumacinta: Yaxchilán nằm trong một khúc uốn của nó, ở biên giới Mexico và Guatemala, các ngôi đền trên những bậc thềm phía trên.", facts: () => [['river', "Usumacinta"]] },
  structure: { text: `Công trình 23, xây cho Lady K’ab’al Xook và hiến dâng năm ${M.YAX.dedicated}: một tòa nhà dài với ba ô cửa trên một bậc thềm.`, facts: () => [['dedicated', `${M.YAX.dedicated} CE`], ['doorways', '3']] },
  lintels: { text: "Lintel 24, 25 và 26: những xà đá vôi trên các ô cửa, chạm khắc ở mặt dưới. Trên Lintel 25, Lady Xook triệu hồi một con rắn thị kiến; một chiến binh trồi ra từ hàm nó.", facts: () => [['carved', "ở mặt dưới"], ["24 và 25", "Bảo tàng Anh"]] },
  fill: { text: "Một bậc thềm nhìn theo mặt cắt: đá lớn ở đáy, sỏi, cát, và lớp đất mặt để trồng trọt. Các lớp này thoát nước mưa xuống dưới đất.", facts: () => [['underground', `đến ${M.MACHU.under}% công trình`]] },
  rain: { text: "Mưa: nặng hạt vào mùa mưa. Nước thấm qua lớp đất đắp của bậc thềm và chảy ra ở chân, để sườn dốc không bị cuốn trôi.", facts: () => [['altitude', `khoảng ${M.MACHU.alt.toLocaleString('en-US')} m`]] },
  bag: { text: "Túi đeo chéo vai: một chiếc túi trên dây đeo rộng, đeo qua một vai và chéo người, đính hạt kín mặt. Do đàn ông đeo trong nghi lễ, như dấu hiệu của địa vị.", facts: () => [['date', work(163).date], ['medium', work(163).medium]] },
  beads: { text: "Hạt cườm thủy tinh, từ thương mại với châu Âu, thay thế cho lông nhím nhuộm màu: một vật liệu nhập khẩu nay được coi là truyền thống.", facts: s => [['sewn', `${Math.round(M.beadU(M.U(s, 'bag')) * M.BAG.beads)} trong ${M.BAG.beads} (trong hình)`]] },
  sundance: { text: "Sun Dance ở trung tâm: các vũ công quanh cột giữa, một con đại bàng phía trên. Chính phủ Hoa Kỳ đã cấm nghi lễ này vào lúc tấm da được vẽ.", facts: () => [['artist', "Cotsiogo (Cadzi Cody)"], ['date', work(165).date]] },
  hunt: { text: "Cuộc săn bò rừng quanh mép: những kị sĩ trên lưng ngựa, do người Tây Ban Nha mang đến, rượt đuổi bò rừng vốn gần như đã biến mất vào những năm 1880.", facts: () => [['riders', `${M.HIDE.riders} (trong hình)`]] },
  quetzal: { text: `Chiếc quạt bên ngoài: hàng trăm chiếc lông đuôi dài của chim quetzal đực, vật liệu quý nhất mà người Mexica biết. Chiếc mũ cao ${HD.h} cm, rộng ${HD.w} cm.`, facts: () => [['height', `${HD.h} cm`], ['width', `${HD.w} cm`]] },
  cotinga: { text: "Bên trong chiếc quạt: những dải lông chim cotinga xanh, lông chim spoonbill và chim cu, và hơn một nghìn tấm vàng, trên khung gỗ và sợi.", facts: () => [["được tạo ra bởi", "amanteca (thợ làm đồ lông vũ)"]] },
  inka: { text: `Các bức tường Inka của Qorikancha: những khối andesite lắp khít không dùng vữa, bức tường cong nay nằm dưới hậu cung của nhà thờ. Chúng vẫn đứng vững qua các trận động đất năm ${CU.quakes.join(' and ')}.`, facts: s => [['year', M.fmtYear(M.cuscoYear(M.U(s, 'cusco')))]] },
  convent: { text: `Santo Domingo, tu viện Dòng Đa Minh xây trên đền thờ Inka, ${CU.convent.join('–')}. Bị hư hại năm ${CU.quakes[0]} và một lần nữa năm ${CU.quakes[1]}.`, facts: () => [['built', CU.convent.join('–')]] },
  saqsa: { text: "Saqsa Waman, phía trên Cusco: ba tầng tường zigzag bằng những khối đá khổng lồ lắp khít, một số nặng hơn 100 tấn.", facts: () => [['tiers', '3']] },
  cob: { text: "Một bắp ngô bằng kim loại tấm mỏng giữa những lá bẹ kim loại lởm chởm. Các nhà biên niên kể về những cây ngô bằng kim loại cỡ thật trong khu vườn vàng và bạc của Qorikancha.", facts: () => [['date', work(160).date], ['medium', work(160).medium]] },
  kernels: { text: "Các hạt ngô, nổi bằng kĩ thuật repoussé: được đục nổi từ mặt sau của tấm kim loại để chúng phồng lên ở mặt trước.", facts: s => [['raised', `${Math.round(M.raiseU(M.U(s, 'maize')) * M.MAIZE.rows * M.MAIZE.per)} trong ${M.MAIZE.rows * M.MAIZE.per} (trong hình)`]] },
  punch: { text: "Một chiếc đục, đóng bằng búa từ bên trong tấm kim loại: repoussé làm việc từ mặt sau.", facts: () => [['technique', 'repoussé']] },
  toqapu: { text: `T’oqapu: những ô vuông nhỏ, mỗi ô là một họa tiết hình học; chiếc áo tunic này phủ đầy chúng. ${M.TUNIC.h} × ${M.TUNIC.w} cm, sợi dọc bông, sợi ngang từ lông các loài thuộc họ lạc đà.`, facts: () => [['size', `${M.TUNIC.h} × ${M.TUNIC.w} cm`]] },
  neck: { text: "Khe cổ: chiếc áo là một tấm vải, gấp ở vai và khâu dọc hai bên, chừa lỗ cho cánh tay.", facts: () => [['woven', "liền một mảnh"]] },
  coils: { text: "Những cuộn đất sét, vê bằng tay và xây dần thành chiếc bình: không dùng bàn xoay của thợ gốm.", facts: () => [['coils', `${M.POT.coils} (trong hình)`]] },
  polished: { text: "Thân bình được đánh bóng: phủ lớp áo đất và đánh bóng bằng đá. Sau khi nung ngạt, nó bóng màu đen.", facts: s => [['stage', M.stageOf(M.U(s, 'pot')).name]] },
  matte: { text: "Họa tiết, do Julian vẽ lên lớp bóng bằng lớp áo đất mờ: đen xỉn trên nền bóng sau khi nung.", facts: () => [["vẽ bởi", "Julian Martínez"]] },
  fire: { text: "Nung ngạt: phân khô đắp lên các bình ngăn không khí; khói làm đất sét hóa đen.", facts: () => [['firing', "khử (không có không khí)"]] },
  ...Object.fromEntries(Array.from({ length: TP.phases }, (_, i) => [`phase${i + 1}`, { text: `Giai đoạn xây dựng ${i + 1} trong ${TP.phases}: ${i === TP.phases - 1 ? "giai đoạn cuối, ngôi đền mà người Tây Ban Nha nhìn thấy" : "được chôn bên trong giai đoạn kế tiếp, mỗi giai đoạn là một kim tự tháp đôi lớn hơn"}.`, facts: () => [['phase', `${i + 1} of ${TP.phases}`]] }])),
  huitz: { text: "Đền của Huitzilopochtli, ở phía nam: vị thần mặt trời và chiến tranh bảo hộ của người Mexica, sinh ra trên Coatepec, Núi Rắn.", facts: () => [['side', 'south'], ['mountain', "Coatepec"]] },
  tlaloc: { text: "Đền của Tlaloc, ở phía bắc: thần mưa và nông nghiệp; Núi Lương Thực.", facts: () => [['side', 'north'], ['mountain', "Tonacatepetl"]] },
  coyol: { text: `Phiến đá Coyolxauhqui: nữ thần mặt trăng, bị Huitzilopochtli phân thây, nằm dưới chân cầu thang của ngài. Được các công nhân điện phát hiện năm ${TP.found}.`, facts: () => [['found', `${TP.found}`], ['medium', "đá núi lửa"]] },
  face: { text: "Gương mặt bên trong: một tổ tiên con người, hiện ra khi sinh vật bên ngoài mở ra, như trong câu chuyện nguồn gốc của gia đình.", facts: s => [['mask', M.openU(M.U(s, 'mask')) > 0.5 ? 'open' : 'closed']] },
  outer: { text: "Mặt nạ bên ngoài: gỗ chạm khắc và sơn màu, đầu một sinh vật gồm hai nửa xoay tách ra.", facts: () => [['medium', work(164).medium]] },
  strings: { text: "Các sợi dây: do người múa giật, dưới ánh lửa, để mở mặt nạ vào cao trào của điệu múa.", facts: () => [["potlatch bị cấm", `${M.POTLATCH.ban}–${M.POTLATCH.lifted}`]] },
  temple: { text: "Đền Cũ: một hình chữ U gồm các bệ đá mở về phía đông quanh một quảng trường tròn lõm xuống, bên trong có những hành lang chằng chịt như tổ ong.", facts: () => [['altitude', `khoảng ${M.CHAVIN.alt.toLocaleString('en-US')} m`]] },
  lanzon: { text: `Lanzón: một cột đá granite cao khoảng ${M.CHAVIN.lanzon} m nơi hai hành lang giao nhau, chạm khắc một sinh vật có nanh, một tay giơ lên, một tay hạ xuống.`, facts: () => [['height', `khoảng ${M.CHAVIN.lanzon} m`], ['stone', 'granite']] },
  path: { text: "Lối vào: từ quảng trường sáng sủa vào những hành lang hẹp, tối, rẽ góc, để đối diện với vị thần.", facts: s => [['walked', `${Math.round(100 * M.walkU(M.U(s, 'chavin')))}%`]] },
  serpent: { text: `Gò Rắn Lớn: một hình tượng bằng đất dài khoảng ${SP.ft.toLocaleString('en-US')} ft (${SP.m} m), cao khoảng 3 ft, đuôi cuộn và một hình bầu dục ở đầu.`, facts: () => [['length', `khoảng ${SP.m} m`], ['dates', "1070 CE, hoặc khoảng 300 BCE"]] },
  sunset: { text: `Hoàng hôn hạ chí, lệch khoảng ${Math.round(M.sunsetAz)}° so với hướng bắc ở vĩ độ này: hướng mà cái đầu chỉ tới.`, facts: () => [['bearing', `khoảng ${Math.round(M.sunsetAz)}°`]] },
};
