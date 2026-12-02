// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const n = x => x.toLocaleString('en-US');
const C = M.CAPE, D = M.DEITY, N = M.NENE, MD = M.MADOL, MO = M.MOAI, F = M.FIJI;

export const PAGES = [
  {
    kicker: "Chương 9", title: "Thái Bình Dương", sub: "700–1980 SCN",
    body: `
      <p class="lede">Thái Bình Dương bao phủ một phần ba bề mặt Trái Đất. Hơn ${M.UNIT.islands} hòn đảo của nó, trong đó khoảng ${M.UNIT.inhabited} có người ở, là đảo lục địa, đảo núi lửa hoặc đảo san hô vòng, và biển vừa nối liền vừa ngăn cách các dân tộc sống trên đó.</p>
      <p>Mười một tác phẩm bắt buộc của đơn vị này trải từ một thành phố bằng đá bazan xây trên rạn san hô đến một nghi lễ được tổ chức cho một nữ hoàng vào năm 1953. Nhiều tác phẩm được làm ra để biểu diễn, đeo, quấn, trao đổi hoặc hủy đi: trong nghệ thuật Thái Bình Dương, <b>hành động</b> (điệu múa, nghi thức trao tặng, lễ khai mở) thường mang ý nghĩa, chứ không chỉ riêng đồ vật. Quyền năng và sinh lực, <b>mana</b>, được thể hiện và gìn giữ bằng việc che phủ và bằng điều cấm kị, <b>tapu</b>.</p>
      <p>Tên của ba khu vực đều do người châu Âu đặt: năm 1831, nhà thám hiểm người Pháp Jules Dumont d’Urville chia đại dương thành <b>Micronesia</b> (“các đảo nhỏ”), <b>Polynesia</b> (“nhiều đảo”) và <b>Melanesia</b> (“các đảo đen”). Hình này cho đồng hồ chạy từ ${M.MAP.from} đến ${M.MAP.to} CE trên một sơ đồ giản lược: mỗi tác phẩm hiện lên, ${red('red')}, tại vị trí của nó vào đúng năm của nó; ${blue('blue')}, tam giác Polynesia.</p>
      <table class="data">
        <tr><th>chủ đề</th><th></th><th>tác phẩm</th></tr>
        <tr><td>9.1</td><td>Vật liệu, quy trình và kĩ thuật</td><td>215, 217, 219</td></tr>
        <tr><td>9.2</td><td>Tương tác trong và giữa các nền văn hóa</td><td>216, 218, 220, 221, 223</td></tr>
        <tr><td>9.3</td><td>Lí thuyết và cách diễn giải</td><td>213, 214, 222</td></tr>
      </table>
      <p>Đơn vị 9 chiếm khoảng ${M.UNIT.share} phần trắc nghiệm.</p>`,
    cam: { target: [ST.map + 0.8, 0, -0.6], az: 0, el: 70, dist: 72 }, lit: 'w213', look: {}, scene: 'map',
    fig: "Mười một tác phẩm trên một đại dương",
  },
  {
    kicker: '9.1', title: "‘Ahu ‘ula (áo choàng lông vũ)", sub: "áo choàng của một tù trưởng bằng lông vũ đỏ và vàng",
    body: `
      ${plate(215)}
      <p class="lede">Ở Hawaiʻi, các tù trưởng (<b>aliʻi</b>) mặc áo choàng và áo khoác bằng lông vũ, <i>ʻahu ʻula</i>, “y phục đỏ”. Y phục càng lớn thì địa vị càng cao.</p>
      <p>Nền của nó là một tấm lưới sợi từ cây <b>olonā</b>, thắt nút thành mắt lưới mịn. Lên đó, theo từng hàng, thợ làm buộc những bó lông vũ nhỏ xíu sao cho chúng chồng lên nhau như bộ lông chim: đỏ từ chim <b>ʻiʻiwi</b> và ʻapapane, vàng từ chim <b>ʻōʻō</b> và mamo. Mỗi con chim chỉ cho vài chiếc lông. Những người bắt chim bẫy chúng trên cành bôi nhựa dính; chim vàng thường bị nhổ lông rồi thả đi, còn ʻiʻiwi đỏ thì thường bị giết. Áo choàng của Kamehameha I có khoảng ${n(C.kam)} chiếc lông mamo. Những hình khối đậm, nhất là các hình lưỡi liềm, nổi bật trên nền.</p>
      <p>Sự quý hiếm của lông vũ và hàng nghìn giờ lao động khiến chiếc áo choàng trở thành sự phô bày của cải và địa vị. Nó còn hơn cả phô bày: khoác khi ra trận và trong nghi lễ, nó che chắn cho thân thể thiêng liêng của tù trưởng, và <b>mana</b> của ông truyền vào nó. Áo choàng cũng là quà tặng của nhà nước. Năm ${C.cook}, tù trưởng Kalaniʻōpuʻu khoác chiếc áo của chính mình lên người Thuyền trưởng Cook ở vịnh Kealakekua; nó được đưa sang Anh, rồi đến bảo tàng quốc gia của New Zealand, và năm ${C.back} nó trở về Hawaiʻi.</p>
      <p>Trong kì thi: vật liệu quý như sự phô bày địa vị, việc che phủ như sự bảo vệ mana, và sự điêu luyện trong chế tác. Hình này buộc lông vũ lên ${blue("lưới olonā")} từng hàng từ viền dưới: ${red('red')} là lông ʻiʻiwi, giấy là lông vàng.</p>`,
    cam: { target: [ST.cape, 2.3, 0], az: 0, el: 8, dist: 19 }, lit: 'iiwi', look: {}, scene: 'cape',
    fig: "Lông vũ buộc vào một tấm lưới",
  },
  {
    kicker: '9.1', title: "Nữ thần", sub: "một nữ thần từ Nukuoro, được giản lược thành những khối hình học nhẵn",
    body: `
      ${plate(217)}
      <p class="lede">Nukuoro là một đảo san hô vòng ở Micronesia mà người dân nói một ngôn ngữ Polynesia: một <b>vùng ngoại vi Polynesia</b>. Các thợ chạm ở đó làm những tượng gỗ thần linh, <i>tino aitu</i>, cao từ ${D.cmMin} cm đến ${D.cmMax} cm, tất cả đều có tỉ lệ gần giống nhau.</p>
      <p>Hình thức được gọt giản lược đến mức cốt yếu: một cái đầu nhẵn hình quả trứng không có mặt, cổ dài, vai dốc, hai tay dang ra một chút khỏi thân, ngực nhỏ, đầu gối hơi gập. Các mặt phẳng và đường cong gặp nhau gọn gàng; không có trang trí bề mặt. Ở Nukuoro, các vị thần ngự trong muông thú, đá và những khúc gỗ cũng như trong các tượng này, chẳng hạn nữ thần lớn của hòn đảo, từng đứng trong ngôi đền của cộng đồng; và trong các nghi lễ, họ được khoác dải đan, chiếu và mũ đội đầu: thứ ta thấy trần trụi vốn được dành để che phủ.</p>
      <p>Hầu hết các tượng đã rời đảo trước năm ${D.gone}, và trong bảo tàng chúng mất đi chức năng. Ở châu Âu, sự giản dị của chúng thu hút các nhà điêu khắc hiện đại như Alberto Giacometti và Henry Moore: một cách tiếp nhận chẳng liên quan gì đến ý nghĩa của các tượng ở Nukuoro, và là ví dụ về việc ý nghĩa của một đồ vật thay đổi theo bối cảnh của nó.</p>
      <p>Trong kì thi: trừu tượng hóa và hình thức giản lược, gỗ như chất liệu, và khoảng cách giữa chức năng ban đầu của một tác phẩm với cách nó được tiếp nhận về sau. Hình này xoay nó trên bệ; ${red('red')} cái đầu không đường nét.</p>`,
    cam: { target: [ST.deity, 2.0, 0], az: 18, el: 10, dist: 15 }, lit: 'deity', look: {}, scene: 'deity',
    fig: "Những khối nhẵn, một cái đầu không có mặt",
  },
  {
    kicker: '9.1', title: "Hiapo (tapa)", sub: "vải vỏ cây từ Niue, vẽ tự do bằng tay",
    body: `
      ${plate(219)}
      <p class="lede">Vải vỏ cây, gọi là tapa khắp Polynesia và <i>hiapo</i> trên đảo Niue, được làm từ lớp vỏ trong của cây <b>dâu giấy</b>.</p>
      <p>Phụ nữ bóc vỏ, ngâm rồi đập bằng một chiếc chày gỗ có rãnh trên một cái đe cho đến khi các sợi trải ra thành một tấm mỏng; các mảnh được xếp lớp và đập chung, <b>ép nỉ</b>, thành những tấm vải lớn. Ở nơi khác của Polynesia, hoa văn thường được in bằng cách chà lên các tấm khuôn chạm. Phụ nữ Niue thì thay vào đó <b>vẽ tự do</b>, bằng những nét đen mảnh: một lưới các ô vuông được lấp đầy bằng các họa tiết hình học nhỏ, hình xoắn ốc, hình tròn và hình tam giác, và đến cuối thế kỉ mười chín thì có cả cây cối và hình người. Người Niue là một trong những dân tộc đầu tiên ở Polynesia đưa hình người lên vải vỏ cây.</p>
      <p>Bản thân nghệ thuật này là sản phẩm của sự tiếp xúc. Vào những năm 1830, các giáo viên Samoa của Hội Truyền giáo London đã đưa nghề làm tapa đến Niue (người Niue có thể đã làm vải vỏ cây từ trước). Đến cuối những năm 1800, phụ nữ Niue đã biến phong cách này thành của riêng mình; đến đầu những năm 1900 nó gần như biến mất. Khắp Polynesia, vải vỏ cây là của cải của phụ nữ.</p>
      <p>Trong kì thi: quy trình (đập, ép nỉ, vẽ), vai trò của phụ nữ, và việc một thứ du nhập thời truyền giáo đã trở thành một phong cách địa phương riêng biệt như thế nào. Hình này đập ${blue("những dải vỏ cây")} thành một tấm, rồi vẽ lên nó ${red('freehand')}, lưới trước, họa tiết sau.</p>`,
    cam: { target: [ST.hiapo, 0.2, 0], az: 0, el: 52, dist: 15 }, lit: 'paint', look: {}, scene: 'hiapo',
    fig: "Đập, rồi vẽ tự do",
  },
  {
    kicker: '9.2', title: "Thần trượng", sub: "một vị thần được quấn trong vải vỏ cây, từ Rarotonga",
    body: `
      ${plate(216)}
      <p class="lede">Ở Rarotonga, thuộc quần đảo Cook, các vị thần được làm thành những cây gậy gỗ dài: một cái đầu chạm ở một đầu, một cột các tượng nhỏ bên dưới, một đầu chạm ở đầu kia, và ở giữa là một cuộn vải vỏ cây lớn.</p>
      <p>Các tượng nhỏ, nhìn chính diện và nhìn nghiêng, thường được hiểu là các thế hệ tổ tiên từ vị thần mà ra. Lớp quấn là quan trọng nhất. Giấu bên trong là lông vũ đỏ và một chuỗi vỏ trai ngọc đánh bóng; nhà truyền giáo John Williams, người đã thấy những cây gậy này vào năm ${M.STAFF.year}, ghi lại rằng người ta nói đó là <i>manava</i>, “linh hồn”, của vị thần. Lớp quấn giữ quyền năng của thần ở bên trong và giữ người ở bên ngoài: nguyên lí của CED rằng <b>mana</b> được bảo vệ bằng việc che phủ, dưới <b>tapu</b>.</p>
      <p>Williams mô tả ${M.STAFF.idols} “thần tượng khổng lồ” được những người cải đạo đặt dưới chân các nhà truyền giáo, một tượng được quấn “đến khi chu vi của nó lên hai hoặc ba yard”. Hội Truyền giáo London đã bóc phần vải của nhiều tượng, đốt một số, treo số khác trong nhà nguyện, và gửi vài tượng đến London như chiến lợi phẩm của việc cải đạo. Cây gậy còn sót lại ở Bảo tàng Anh đã mất phần lớn lớp quấn và đầu dưới. Từng là bằng chứng của “sự thờ ngẫu tượng”, những đồ vật này nay được nghiên cứu như bản ghi về tín ngưỡng của người Rarotonga và về cuộc chạm trán đã hủy diệt phần lớn chúng.</p>
      <p>Trong kì thi: lớp quấn như sự bảo vệ mana, và việc tiếp xúc với giới truyền giáo đã thay đổi hình thức và ý nghĩa của một tác phẩm như thế nào. Hình này tháo ${red("vải vỏ cây")} ra để lộ ${blue("gỗ chạm")} và lông vũ ở trung tâm, rồi quấn lại.</p>`,
    cam: { target: [ST.staff, 4.2, 0], az: 24, el: 8, dist: 30 }, lit: 'tapa', look: {}, scene: 'staff',
    fig: "Tháo lớp quấn của vị thần",
  },
  {
    kicker: '9.2', title: "Buk (mặt nạ)", sub: "mai rùa từ eo biển Torres",
    body: `
      ${plate(218)}
      <p class="lede">Các đảo ở eo biển Torres, giữa New Guinea và Úc, nổi tiếng với những chiếc mặt nạ làm bằng <b>mai rùa</b>. Chiếc này, từ đảo Mabuiag, cao khoảng ${M.BUK.inch} in.</p>
      <p>Các tấm mai được hơ nóng cho mềm, tạo hình, khoan dọc mép và <b>khâu</b> lại với nhau bằng sợi thành một hình rỗng. Một khuôn mặt người, có lẽ là một anh hùng văn hóa, được đặt phía dưới một con <b>chim frigate (chim cánh dài)</b>, có lẽ là vật tổ của ông; một tua lông đà điểu đầu mào từng treo từ đó xuống. Người và thú, biển và trời, được hợp nhất trong một chiếc mặt nạ.</p>
      <p>Những mặt nạ như thế được cho là đã được đeo, cùng trang phục bằng cỏ, trong các lễ tang và trong các nghi lễ cầu mùa màng bội thu và nguồn lương thực dồi dào: mặt nạ chỉ là một phần của một màn trình diễn. Chiếc này được dùng chính xác như thế nào thì chưa ai biết. Vào tháng 7 năm ${M.BUK.lms}, Hội Truyền giáo London đổ bộ lên Erub (đảo Darnley), một sự kiện mà dân đảo kỉ niệm hằng năm với tên “Ánh sáng đến”; sau đó, các nghi lễ cũ phai dần và mặt nạ rơi vào tay các nhà sưu tầm. Chiếc này nay ở Bảo tàng Nghệ thuật Metropolitan.</p>
      <p>Trong kì thi: chất liệu (mai rùa, hơ nóng và khâu), sự kết hợp giữa người và thú, và trình diễn như bối cảnh. Hình này ghép ${red('plates')} lại thành khuôn mặt và ${blue('sews')} các đường khâu.</p>`,
    cam: { target: [ST.buk, 2.2, 0.6], az: 14, el: 12, dist: 17 }, lit: 'shell', look: {}, scene: 'buk',
    fig: "Các tấm mai được khâu thành một khuôn mặt",
  },
  {
    kicker: '9.2', title: "Tamati Waka Nene", sub: "một tù trưởng Māori trong bức chân dung sơn dầu kiểu châu Âu",
    body: `
      ${plate(220)}
      <p class="lede">Tāmati Wāka Nene là một rangatira (tù trưởng) của Ngāti Hao ở Hokianga, thuộc Ngāpuhi. Ông đã phát biểu thay mặt người Anh tại Waitangi năm ${N.treaty}, và chiến đấu về phía chính phủ trong Chiến tranh phương Bắc ${N.war[0]}–${N.war[1]}. Ông mất năm ${N.died}.</p>
      <p>Gottfried Lindauer, sinh ở Bohemia và được đào tạo ở Vienna, đến New Zealand năm ${N.arrived}. Ông vẽ bức chân dung này năm ${N.painted}, mười chín năm sau khi Nene qua đời, từ một <b>bức ảnh</b>. Lindauer dùng các quy ước châu Âu của chân dung trang trọng: sơn dầu trên toan, nhân vật nửa người ba phần tư trên nền trơn, ánh sáng được mô tả kĩ, một chủ nghĩa hiện thực gần với ảnh chụp. Nhưng những gì Nene mặc và cầm thì đều của người Māori: một chiếc áo choàng, một mặt dây tai bằng đá ngọc xanh, một cây <i>tewhatewha</i> (một cây chùy dài) nạm vỏ bào ngư pāua, và hình xăm mặt đầy đủ, <b>tā moko</b>, được vẽ từng nét một.</p>
      <p>Người đặt tranh là Henry Partridge, người đã đặt vẽ chân dung các thủ lĩnh Māori và năm ${N.gift} đã tặng ${N.portraits} bức cho Phòng trưng bày Nghệ thuật Auckland. Những người định cư xem chúng như bản ghi về một dân tộc mà họ cho rằng sẽ biến mất. Người Māori nhìn khác: là <b>taonga</b> (báu vật) trong đó tổ tiên hiện diện, để được chào hỏi, trò chuyện và thương tiếc.</p>
      <p>Trong kì thi: tương tác giữa các nền văn hóa (một chất liệu và thể loại châu Âu, một chủ thể Māori cùng lễ phục của ông), và hai cách tiếp nhận bức chân dung. Hình này chuyển ${blue('photograph')} lên toan bằng một lưới ô, rồi vẽ ${red('figure')}.</p>`,
    cam: { target: [ST.nene, 2.5, 0], az: 8, el: 8, dist: 18 }, lit: 'figure', look: {}, scene: 'nene',
    fig: "Từ ảnh chụp lên toan",
  },
  {
    kicker: '9.2', title: "Hải đồ", sub: "que và vỏ sò từ quần đảo Marshall",
    body: `
      ${plate(221)}
      <p class="lede">Người dân quần đảo Marshall đi thuyền giữa các đảo san hô vòng của họ bằng cách đọc <b>sóng lừng</b>, những con sóng dài của đại dương mở. Họ dạy các mẫu hình này bằng những tấm hải đồ làm bằng que.</p>
      <p>Hải đồ là một khung hở làm từ gân lá dừa, buộc lại với nhau bằng sợi. Vỏ sò, hoặc chỗ các que giao nhau, đánh dấu các hòn đảo; những que thẳng và cong đánh dấu sóng lừng và cách chúng uốn (khúc xạ) và giao nhau khi gặp một hòn đảo. Người dẫn đường cảm nhận các mẫu hình ấy qua chuyển động của chiếc xuồng. Một số hải đồ dạy các nguyên lí, số khác vẽ một chuỗi đảo san hô vòng hoặc cả hai chuỗi.</p>
      <p>Một tấm hải đồ do một người dẫn đường làm ra và chỉ ông ta mới đọc được đầy đủ. Nó được nghiên cứu và ghi nhớ trên đất liền và không mang theo trong chuyến đi: tri thức nằm trong người dẫn đường, còn hải đồ là bản ghi của nó. Người châu Âu biết đến hệ thống này muộn; Thuyền trưởng Winkler của hải quân Đức đã mô tả nó năm ${M.CHARTS.winkler}.</p>
      <p>CED gắn hải đồ với chủ đề biển, thứ vừa nối vừa chia cách các dân tộc Thái Bình Dương, và với tài đi biển đã đưa các cuộc di cư và trao đổi băng qua nó. Trong kì thi: chức năng (một công cụ dạy và ghi nhớ, không phải bản đồ để mang theo), vật liệu, và tri thức do những người được chỉ định nắm giữ. Hình này gửi ${blue('swells')} qua tấm hải đồ; khi đi qua hòn đảo chúng uốn cong, như ${red("những que cong")} của nó ghi lại.</p>`,
    cam: { target: [ST.chart, 0, 0.2], az: 0, el: 58, dist: 15 }, lit: 'curves', look: {}, scene: 'chart',
    fig: "Sóng lừng uốn quanh một hòn đảo",
  },
  {
    kicker: '9.2', title: "Lễ dâng chiếu và vải tapa của Fiji cho Nữ hoàng Elizabeth II", sub: "một nghi lễ, và bức ảnh ghi lại nó",
    body: `
      ${plate(223)}
      <p class="lede">Vào ${F.day}, Nữ hoàng Elizabeth II đến Fiji, khi đó là thuộc địa của Anh, trong chuyến thăm ${F.days} ngày, điểm dừng chân đầu tiên ở Thái Bình Dương trong chuyến công du Khối Thịnh vượng chung của bà. Bà được đón tiếp bằng các nghi lễ chào mừng và trao tặng của người Fiji.</p>
      <p>Tác phẩm chính là nghi lễ ấy: một <b>màn trình diễn</b> của trang phục, dầu thơm, lời xướng và chuyển động, trong đó những người phụ nữ diễu hành mang và trao <b>masi</b> (vải vỏ cây của Fiji, được đập từ vỏ cây dâu, nối với nhau bằng hồ bột dong và vẽ họa tiết) cùng những tấm chiếu mịn bằng lá <b>dứa dại</b>. Chuyến thăm còn có một nghi lễ kava (yaqona), trong đó Nữ hoàng được mời trước. Chúng ta biết về nghi thức trao tặng qua ảnh và phim ngắn, đó là lí do CED liệt kê tư liệu nhiếp ảnh như một phần của chất liệu.</p>
      <p>Masi và chiếu là của cải của phụ nữ, được tặng trong lễ sinh, lễ cưới, tang lễ và cho những vị khách danh dự. Những món quà như vậy thuộc về một chu trình <b>có đi có lại</b>: việc trao tặng gắn kết người cho và người nhận, mỗi bên có một vai phải đóng. Được dâng lên quốc vương Anh, món quà vừa tôn vinh một vị khách ở bậc cao nhất, vừa khẳng định địa vị và bản sắc Fiji trong thuộc địa.</p>
      <p>Trong kì thi: một tác phẩm là một sự kiện; trao đổi và có đi có lại; và việc màn trình diễn huy động mọi giác quan như thế nào. Chú thích của CED ghi “Polynesia”, dù Fiji thường được xếp vào Melanesia. Hình này: những người phụ nữ mang ${red('masi')} diễu hành và đặt ${red('mats')} trước ${blue('guest')}.</p>`,
    cam: { target: [ST.fiji + 2.0, 1.3, 0.4], az: 4, el: 18, dist: 25 }, lit: 'masi', look: {}, scene: 'fiji',
    fig: "Vải vỏ cây được mang trong đoàn diễu hành",
  },
  {
    kicker: '9.3', title: "Nan Madol", sub: "một thành phố bằng đá bazan xây trên rạn san hô",
    body: `
      ${plate(213)}
      <p class="lede">Ngoài khơi bờ đông Pohnpei, ở Micronesia, gần một trăm đảo nhỏ nhân tạo nằm trên rạn san hô, ngăn cách bởi các kênh đào: trung tâm nghi lễ và chính trị của <b>Vương triều Saudeleur</b>, cai trị hòn đảo đến khoảng năm 1628.</p>
      <p>Các đảo nhỏ được nâng lên từ rạn san hô bằng đá vụn san hô và được xây tường bằng <b>bazan</b>, thứ tự nhiên tạo thành những cột lăng trụ dài. Thợ xây xếp các cột thành từng lớp xen kẽ, theo chiều dọc và chiều ngang như nhà gỗ tròn (<b>gạch đầu và gạch dọc</b>), và lấp lõi bằng đá vụn san hô, không dùng vữa. Quanh hòn đảo mộ hoàng gia, <b>Nandauwas</b>, các bức tường cao khoảng ${MD.wallM} m; một viên đá góc nặng chừng ${MD.cornerT} tấn. Đá được lấy từ phía bên kia Pohnpei, cách hơn ${MD.km} km; người ta không biết nó được vận chuyển như thế nào.</p>
      <p>Thành phố có hai phần: Madol Pah, nơi các vị vua sống và cai trị, và Madol Powe, của các thầy tu và lăng mộ. Truyền thống Pohnpei kể rằng cặp phù thủy song sinh Olisihpa và Olosohpa đã xây nó, những tảng đá tự bay vào chỗ; Saudeleur cuối cùng bị anh hùng Isokelekel lật đổ, và hệ thống tù trưởng của ông còn tồn tại. Khảo cổ học đã thay đổi niên đại và cách đọc: việc xây các đảo nhỏ bắt đầu hàng thế kỉ trước các bức tường, vốn có niên đại từ khoảng 1200, và thành phố nay được xem là công trình của một xã hội phân tầng mạnh, có thể huy động sức lao động cho chừng ${n(MD.totalT)} tấn đá. Năm ${MD.unesco} nơi này trở thành Di sản Thế giới, và cùng năm đó được liệt vào danh sách đang gặp nguy hiểm.</p>
      <p>Trong kì thi: ai chỉ huy nó và vì sao (quyền lực được làm cho hữu hình), cách xây dựng, và cách truyền thống truyền miệng và khảo cổ học diễn giải nó. Hình này dựng một khu vây tường từng lớp một: ${red('red')} các cột bazan, ${blue('blue')} lớp lấp san hô.</p>`,
    cam: { target: [ST.madol, 0.8, 0], az: 22, el: 30, dist: 25 }, lit: 'basalt', look: {}, scene: 'madol',
    fig: "Gạch đầu và gạch dọc bằng bazan",
  },
  {
    kicker: '9.3', title: "Moai trên bệ (ahu)", sub: "tổ tiên bằng đá ở Rapa Nui",
    body: `
      ${plate(214)}
      <p class="lede">Ở Rapa Nui (đảo Phục Sinh), góc cực đông của tam giác Polynesia, người ta đã tạc khoảng ${MO.count} tượng đồ sộ, <b>moai</b>, và đặt nhiều tượng trên các bệ đá, <b>ahu</b>, dọc bờ biển.</p>
      <p>Gần như tất cả được đẽo từ đá tuff núi lửa của một mỏ đá, <b>Rano Raraku</b>. Chúng có chung một hình thức: đầu dài, lông mày nặng, mũi và tai dài, cằm nhô ra, hai tay sát thân và hai bàn tay gặp nhau ở eo, thân kết thúc ở hông. Một số đội một búi tóc, <i>pukao</i>, bằng xỉ núi lửa đỏ lấy từ một miệng núi lửa khác, và mắt bằng san hô trắng với con ngươi bằng đá sẫm được gắn vào chúng trên ahu. Tượng cao nhất từng được dựng, Paro, cao khoảng ${MO.paroM} m và nặng chừng ${MO.paroT} tấn. Trên ahu, chúng đứng quay lưng ra biển, hướng về cộng đồng.</p>
      <p>Chúng có lẽ được tạc để tưởng nhớ các tổ tiên quan trọng, những người mà <b>mana</b> bảo vệ người sống. Chúng được di chuyển như thế nào và điều gì đã xảy ra với hòn đảo là những câu hỏi lớn, và các câu trả lời đã thay đổi. Một giả thuyết cho rằng chúng bị kéo trên các xe trượt bằng gỗ, làm rừng của đảo bị chặt và dẫn đến sụp đổ. Dân đảo nói các moai <b>đi bộ</b>; năm 2013, Carl Lipo và Terry Hunt đã làm một bản sao nặng ${MO.replicaT} tấn dựng đứng lắc lư bằng dây thừng, ${MO.m} m trong ${MO.min} phút với ${MO.crew} người. Hunt và Lipo cũng lập luận rằng chuột, chứ không chỉ con người, đã hủy diệt các rừng cọ, và dân số giảm sau khi tiếp xúc với châu Âu.</p>
      <p>Trong kì thi: mô tả các cách diễn giải và bằng chứng mà mỗi cách dựa vào (phân tích thị giác, truyền thống truyền miệng, thí nghiệm, sinh thái học). Hình này cho một ${red('moai')} “đi bộ” bằng dây thừng, lắc nó sang hai bên; trên ahu, những tượng khác đứng quay lưng ra ${blue('sea')}.</p>`,
    cam: { target: [ST.moai + 1.0, 1.9, 0], az: -24, el: 12, dist: 34 }, lit: 'walker', look: {}, scene: 'moai',
    fig: "Một moai, đi bộ",
  },
  {
    kicker: '9.3', title: "Gian trưng bày và mặt nạ Malagan", sub: "những tác phẩm chạm khắc chỉ được làm để xem một lần, từ New Ireland",
    body: `
      ${plate(222)}
      <p class="lede">Ở New Ireland, Papua New Guinea, <b>malagan</b> (từ này có nghĩa đại khái là “hình dáng” hoặc “chạm khắc”) là các nghi lễ tôn vinh và tiễn biệt người chết, nhiều tháng hoặc nhiều năm sau cái chết, cùng những tác phẩm chạm khắc làm ra cho chúng.</p>
      <p>Các thợ chạm làm việc nhiều tháng trong một khu vây kín, theo những mẫu thuộc về một thị tộc và có thể đến trong giấc mơ. Các tác phẩm chạm là <b>đục thủng</b> tinh xảo: người, cá, chim và rắn đan vào nhau, được sơn màu, với mắt làm từ vỏ một loài ốc biển. Tại buổi lễ, chúng được mở ra trong một ngôi nhà trưng bày dựng riêng cho dịp đó; các vũ công biểu diễn trước chúng với những chiếc mặt nạ như <b>tatanua</b>, bằng gỗ, sợi và vỏ sò, mào tóc của nó cạo một bên như đàn ông cạo đầu khi để tang. Các nghi lễ cũng giải quyết các nghĩa vụ của người chết và chuyển giao quyền, trong đó có quyền về đất.</p>
      <p>Một khi đã được trưng bày, tác phẩm chạm đã hoàn thành nhiệm vụ. Nó “nóng”, nguy hiểm, và bị để mục nát, bị phá hủy, hoặc, từ cuối thế kỉ mười chín, bán cho người ngoài: đó là lí do vì sao có nhiều tác phẩm nằm trong bảo tàng. Điều còn lại là <b>kí ức</b> và quyền đối với mẫu thiết kế, có thể được chuyển nhượng, như bản quyền. CED dùng malagan cho nguyên lí rằng hành động sáng tạo, trình diễn và thậm chí cả hủy hoại có thể mang ý nghĩa của tác phẩm nhiều hơn chính đồ vật. Bảo tàng trưng bày như thứ vĩnh cửu những gì được làm ra để xem một lần.</p>
      <p>Trong kì thi: ý nghĩa nằm trong trình diễn và kí ức, không phải đồ vật; tính phù du; chức năng. Hình này chạm ${red('malagan')} sau một tấm chắn, mở nó ra, nhảy ${blue('tatanua')} trước nó, và thả nó đi.</p>`,
    cam: { target: [ST.malagan, 1.8, 0.4], az: 6, el: 12, dist: 24 }, lit: 'malagan', look: {}, scene: 'malagan',
    fig: "Được chạm, được trưng bày, được thả đi",
  },
];

const workPlate = k => ({ text: `${work(k).title}. ${[work(k).artist, work(k).place, work(k).culture].filter(Boolean).join(', ')}. ${work(k).date}. ${work(k).medium}.`, facts: () => [['date', work(k).date], ['medium', work(k).medium]] });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(k => [`w${k}`, workPlate(+k)])),
  triangle: { text: "Tam giác Polynesia: Hawaiʻi, Aotearoa New Zealand và Rapa Nui ở ba góc của nó. Các dân tộc bên trong có ngôn ngữ liên quan và là hậu duệ của những người đi biển Lapita.", facts: () => [['corners', "Hawaiʻi, Aotearoa, Rapa Nui"]] },
  net: { text: "Nền: một tấm lưới sợi olonā thắt nút thành mắt lưới mịn, các bó lông vũ được buộc vào đó.", facts: () => [['fibre', 'olonā']] },
  iiwi: { text: "Lông vũ đỏ, chủ yếu của chim ʻiʻiwi, buộc thành những bó nhỏ theo các hàng chồng lên nhau.", facts: s => [["các hàng đã buộc", `${Math.floor(M.capeFill(M.U(s, 'cape')) * C.rows)} of ${C.rows}`]] },
  oo: { text: "Lông vũ vàng của chim ʻōʻō và mamo, hiếm hơn lông đỏ, dọc theo các mép và trong các hình lưỡi liềm.", facts: () => [["Áo choàng của Kamehameha", `khoảng ${n(C.kam)} chiếc lông mamo`]] },
  deity: { text: `Một vị nữ thần từ Nukuoro: gỗ, cái đầu hình trứng không đường nét, vai dốc, đầu gối gập. Các tượng như vậy cao từ ${D.cmMin} đến ${D.cmMax} cm.`, facts: () => [['date', work(217).date], ['medium', work(217).medium]] },
  bark: { text: "Lớp vỏ trong của cây dâu giấy, được ngâm và đập cho đến khi các sợi trải ra, rồi xếp lớp và ép nỉ thành một tấm vải.", facts: s => [['beaten', `${Math.round(100 * M.beatU(M.U(s, 'hiapo')))}%`]] },
  ike: { text: "Chày: một chiếc vồ gỗ có rãnh, dùng trên một cái đe bằng gỗ.", facts: () => [['wood', "chày và đe"]] },
  paint: { text: "Vẽ tự do bằng những nét đen mảnh: một lưới các ô vuông và những họa tiết hình học nhỏ, về sau có cả cây cối và hình người.", facts: () => [['date', work(219).date]] },
  carving: { text: "Gỗ chạm: đầu của vị thần, một cột các tượng nhỏ (các thế hệ tổ tiên), thân gậy và đầu chạm của nó.", facts: () => [['date', work(216).date]] },
  core: { text: "Bên trong lớp quấn: lông vũ đỏ và một chuỗi vỏ trai ngọc đánh bóng, manava hay linh hồn của vị thần (Williams, 1827).", facts: () => [['recorded', `${M.STAFF.year}, John Williams`]] },
  tapa: { text: "Lớp vải vỏ cây quấn quanh: nó giữ quyền năng của vị thần ở bên trong và ngăn tiếp xúc của con người. Các nhà truyền giáo đã bóc lớp này khỏi hầu hết các cây gậy.", facts: s => [['wrapped', `${Math.round(100 * M.wrapU(M.U(s, 'staff')))}%`]] },
  shell: { text: "Những mảnh mai rùa, được nung nóng, tạo hình, đục lỗ dọc mép và khâu thành một khuôn mặt rỗng.", facts: () => [['height', `khoảng ${M.BUK.inch} in`]] },
  stitch: { text: "Những mũi khâu bằng sợi qua các lỗ đục dọc mép các mảnh mai.", facts: () => [['material', 'fibre']] },
  fringe: { text: "Một hàng tua lông chim đà điểu đầu mũ (cassowary) từng rủ xuống từ mép dưới của chiếc mặt nạ.", facts: () => [['feathers', 'cassowary']] },
  bird: { text: "Một con chim cốc biển đậu trên khuôn mặt người: có lẽ là vật tổ của vị anh hùng văn hóa mà khuôn mặt thể hiện.", facts: () => [['island', "Mabuiag"]] },
  canvas: { text: `Sơn dầu trên toan, ${N.mm[0]} × ${N.mm[1]} mm. Auckland Art Gallery Toi o Tāmaki, quà tặng của H. E. Partridge, ${N.gift}.`, facts: () => [['painted', `${N.painted}`], ["người mẫu đã mất", `${N.died}`]] },
  photo: { text: "Lindauer vẽ nhiều bức chân dung người Māori của ông từ ảnh chụp, thường là sau khi người mẫu đã qua đời.", facts: () => [["nhiều năm sau khi mất", `${N.painted - N.died}`]] },
  figure: { text: "Nhân vật như được vẽ: một chiếc áo choàng, một mặt dây tai bằng ngọc xanh (greenstone), một cây tewhatewha gắn vỏ pāua, và tā moko đầy đủ.", facts: () => [['artist', "Gottfried Lindauer"]] },
  sticks: { text: "Khung: gân giữa của lá dừa được buộc bằng sợi thành một mạng lưới thưa.", facts: () => [['described', `${M.CHARTS.winkler}, Winkler`]] },
  shells: { text: "Vỏ ốc buộc lên khung đánh dấu các hòn đảo.", facts: () => [['marks', 'islands']] },
  curves: { text: "Những thanh cong: các đợt sóng uốn lại khi gặp một hòn đảo, được người hoa tiêu cảm nhận qua chuyển động của chiếc ca nô.", facts: () => [["được mang theo trên biển", "không: học thuộc lòng"]] },
  swells: { text: "Sóng lừng đại dương: những con sóng dài giữ nguyên hướng khi băng qua vùng nước rộng và uốn quanh các hòn đảo.", facts: () => [["được đọc bởi", "người hoa tiêu"]] },
  masi: { text: "Masi, vải vỏ cây của Fiji: vỏ cây dâu tằm được đập, ghép với hồ bột dong riềng và vẽ màu.", facts: () => [['year', `${F.year}`]] },
  mats: { text: "Chiếu mịn bằng lá dứa dại (pandanus): giống như masi, là của cải của phụ nữ, được tặng để trao đổi.", facts: s => [['laid', `${Math.round(5 * M.layU(M.U(s, 'fiji')))} trên 5`]] },
  women: { text: "Những người dâng tặng: phụ nữ trong đoàn rước, mặc lễ phục và thoa dầu thơm, cùng với tiếng hát xướng.", facts: () => [['date', F.day]] },
  guest: { text: `Vị khách quý: Nữ hoàng Elizabeth II, trong chuyến thăm ${F.days} ngày từ ${F.day}. Fiji là thuộc địa của Anh từ ${F.colony[0]} đến ${F.colony[1]}.`, facts: () => [['visit', `${F.days} days`]] },
  basalt: { text: `Các cột bazan, những lăng trụ tự nhiên, được xếp thành các lớp xen kẽ. Tường của Nandauwas cao khoảng ${MD.wallM} m.`, facts: s => [['course', `${Math.min(Math.ceil(M.buildU(M.U(s, 'madol')) * MD.courses), MD.courses)} of ${MD.courses}`], ['quarried', `cách hơn ${MD.km} km`]] },
  coral: { text: "Đá san hô vụn lấp đầy lõi các bức tường và nâng các đảo nhỏ lên khỏi rạn san hô. Không dùng vữa.", facts: () => [['mortar', 'none']] },
  tomb: { text: "Ngôi mộ trung tâm của Nandauwas, nhà quàn hoàng gia, được lợp bằng các cột bazan.", facts: () => [['islet', "Nandauwas"]] },
  walker: { text: `Một tượng moai được “đi bộ”: lắc từ bên này sang bên kia bằng dây thừng, mỗi lần lắc là một bước. Lipo và Hunt đã di chuyển một bản sao nặng ${MO.replicaT} tấn đi ${MO.m} m trong ${MO.min} phút với ${MO.crew} người.`, facts: () => [['crew', `${MO.crew} people`], ['speed', `${MO.m} m trong ${MO.min} phút`]] },
  ahu: { text: "Ahu: một bệ đá ở bờ biển. Các tượng moai của nó đứng quay lưng ra biển, hướng mặt về cộng đồng.", facts: () => [["tượng moai trên đảo", `about ${MO.count}`]] },
  sea: { text: "Biển phía sau ahu.", facts: () => [["khuôn mặt moai", 'inland']] },
  house: { text: "Ngôi nhà trưng bày, được xây cho buổi lễ; đến lúc ra mắt, tấm màn che của nó được gỡ đi.", facts: s => [['stage', M.malStage(M.U(s, 'malagan'))]] },
  malagan: { text: "Các tác phẩm chạm khắc malagan: những hình người chạm thủng, được sơn màu, mắt bằng vỏ sò, làm cho một buổi lễ duy nhất.", facts: s => [['stage', M.malStage(M.U(s, 'malagan'))]] },
  tatanua: { text: "Một chiếc mặt nạ tatanua bằng gỗ, sợi và vỏ sò, mào của nó được cạo trọc một bên như để tang, được múa trước phần trưng bày.", facts: () => [["do ai đeo", "một vũ công"]] },
};
