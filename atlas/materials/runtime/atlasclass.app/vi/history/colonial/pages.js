// Colonial America, page by page: text on the left; for the figure on the right the camera, the one lit thing and what
// is shown. Every number the figure draws comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const fmt = n => Math.round(n).toLocaleString('en-US');
const pct = (x, n = 0) => `${(x * 100).toFixed(n)}%`;
const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const head = cells => `<tr>${cells.map(c => `<th>${c}</th>`).join('')}</tr>`;
const pop = y => fmt(M.POP.find(p => p[0] === y)[1]);
const col = st => M.COLONIES.find(c => c[0] === st);
const ev = name => M.EVENTS.find(e => e[0] === name);
const R = Object.fromEntries(M.REGIONS.map(r => [r.key, r]));

export const PAGES = [
  {
    kicker: "Thời kỳ 2", title: "Châu Mỹ thuộc địa", sub: '1607–1754',
    body: `
      <p class="lede">Năm ${col('VA')[2]}, khoảng một trăm đàn ông và cậu bé người Anh dựng một pháo đài bên sông James ở Virginia. Đến năm 1750, khoảng ${pop(1750)} người sống trong các thuộc địa lục địa của Anh, và bốn đế quốc châu Âu đang tranh giành Bắc Mỹ cùng các quốc gia bản địa ở đây.</p>
      <p><b>Bối cảnh.</b> Tây Ban Nha đã chinh phục các đế quốc Aztec và Inca vào những năm 1500 và trở nên giàu có nhờ bạc châu Mỹ; Trao đổi Columbus đã đưa cây trồng, động vật và dịch bệnh qua Đại Tây Dương (Thời kỳ 1). Nước Anh đến muộn. Sự cạnh tranh với Tây Ban Nha Công giáo sau cuộc Cải cách Tin Lành, dân số tăng mà thiếu đất, và các <b>công ty cổ phần</b> mới gom vốn của nhiều nhà đầu tư đã thúc đẩy Anh thử lại sau thất bại ở Roanoke vào thập niên 1580. Pháp và Hà Lan cũng làm điều tương tự trong những năm đó.</p>
      <p>Hình này chạy thời kỳ trên bản đồ. Tây Ban Nha (màu tối) nắm Mexico và Caribe và đẩy các trạm truyền giáo lên phía bắc vào Florida và New Mexico; Pháp (xanh lam) dựng một chuỗi mỏng các trạm buôn lông thú dọc sông St. Lawrence, quanh Ngũ Đại Hồ và xuôi sông Mississippi; người Hà Lan (màu mực) giữ thung lũng Hudson cho đến ${M.NN.lost}; và khu định cư của Anh (màu đỏ) lan sâu vào đất liền từ bờ biển, từng nông trại một. Hãy xem New Mexico trống dần vào ${M.PUEBLO.revolt}, và thuộc địa Hà Lan trở thành thuộc địa Anh.</p>
      <p>Theo cách nói của College Board, hai ý tưởng lớn của thời kỳ này là: <b>người châu Âu phát triển nhiều mô hình thực dân hóa và di cư khác nhau</b>, do mục tiêu đế quốc, văn hóa và môi trường Bắc Mỹ quyết định, và cạnh tranh với nhau cũng như với người Mỹ da đỏ để giành tài nguyên; và <b>các thuộc địa Anh gắn chặt với nước Anh</b> qua việc trao đổi hàng hóa, niềm tin và tư tưởng chính trị, vừa nuôi dưỡng lòng trung thành vừa gieo mầm kháng cự.</p>
      <table class="data">
        ${head(['topic', "câu hỏi"])}
        ${row(['2.2', "Người Tây Ban Nha, Pháp, Hà Lan và Anh thực dân hóa khác nhau như thế nào?"])}
        ${row(['2.3', "Tại sao các thuộc địa Anh phát triển thành những vùng riêng biệt?"])}
        ${row(['2.4', "Thương mại Đại Tây Dương và chủ nghĩa trọng thương đã gắn kết đế quốc như thế nào?"])}
        ${row(['2.5', "Quan hệ với người Mỹ da đỏ chuyển đổi giữa liên minh và chiến tranh ra sao?"])}
        ${row(['2.6', "Tại sao và bằng cách nào chế độ nô lệ bén rễ, và những người bị nô dịch đã phản kháng ra sao?"])}
        ${row(['2.7', "Tư tưởng, tôn giáo và in ấn đã định hình nền văn hóa thuộc địa như thế nào?"])}
      </table>
      <p>Thời kỳ kết thúc vào ${M.PERIOD.to}, khi giao tranh ở thung lũng Ohio mở màn Chiến tranh Pháp và người da đỏ (Thời kỳ 3).</p>`,
    cam: { target: at('cover', -84.5, 35.5), az: 0, el: 58, dist: 62 }, lit: 'brit', look: {}, scene: 'cover',
    fig: "Bắc Mỹ, 1600–1754",
  },
  {
    kicker: '2.2', title: "Thực dân hóa của người châu Âu", sub: "bốn đế quốc, bốn mô hình",
    body: `
      <p class="lede">Tây Ban Nha, Pháp, Hà Lan và Anh muốn những điều khác nhau ở Bắc Mỹ, và mục tiêu của họ về đất đai và lao động đã định hình các thuộc địa cũng như cách họ đối xử với người bản địa.</p>
      <p><b>Tây Ban Nha</b> tìm kiếm của cải và người cải đạo. Nước này xây dựng các thiết chế dựa trên sự khuất phục người bản địa: <b>encomienda</b> (cấp quyền thu cống nạp và lao động của người bản địa) và về sau là <b>repartimiento</b> (chế độ cưỡng bức lao động theo đợt), các <b>trạm truyền giáo</b> nơi các tu sĩ dòng Phanxicô cải đạo và bắt người bản địa làm việc, và các <b>presidio</b> (đồn lũy) để canh giữ họ. Ở biên giới phía bắc, nước này lập St. Augustine (1565), Santa Fe (1610) và, sau năm 1690, các trạm truyền giáo ở Texas. Người bản địa và người châu Phi bị nô dịch lẫn tự do được đưa vào một xã hội <b>casta</b> phân tầng gồm người Tây Ban Nha, mestizo, mulatto và các nhóm khác; ở New Mexico, <b>genízaro</b> là những người bản địa, thường là tù binh, bị hấp thụ vào xã hội Tây Ban Nha.</p>
      <p><b>Pháp</b> gửi ít người định cư: khoảng ${fmt(M.RIVALS.newFrance)} người sống ở Tân Pháp và Louisiana vào năm ${M.RIVALS.newFranceYear}. Samuel de Champlain lập Quebec năm 1608. Của cải của họ là <b>lông thú</b>, thứ chỉ thợ săn bản địa mới cung cấp được, nên các thương nhân (<b>coureurs de bois</b>) sống giữa các dân tộc bản địa, kết hôn vào gia đình họ và tham gia các liên minh của họ, còn các nhà truyền giáo Dòng Tên học ngôn ngữ của họ. La Salle tuyên bố lưu vực Mississippi là Louisiana năm 1682.</p>
      <p><b>Người Hà Lan</b> cũng đến để buôn bán. Henry Hudson đi thuyền ngược con sông mang tên ông năm 1609; <b>Công ty Tây Ấn Hà Lan</b>, được cấp phép năm ${M.NN.company}, điều hành New Netherland từ New Amsterdam và mua lông thú từ người Mohawk và Mahican tại Fort Orange. Để thu hút nông dân, công ty cấp cho các <b>patroon</b> những điền trang rộng lớn để lập tá điền. Với khoảng ${fmt(M.RIVALS.newNetherland)} dân, thuộc địa rơi vào tay người Anh năm ${M.RIVALS.newNetherlandYear} và trở thành New York.</p>
      <p><b>Nước Anh</b> gửi người. Một số lượng tương đối lớn đàn ông, phụ nữ và người châu Âu khác đã đến để tìm đất, thăng tiến xã hội, tự do tôn giáo và cuộc sống tốt hơn. Họ làm nông trên đất lấy từ người bản địa và sống tách biệt với họ. Đến năm 1750, vùng lục địa Anh có ${pop(1750)} người.</p>
      <table class="data">
        ${head(['', 'goal', "Người châu Âu", "quan hệ với người bản địa"])}
        ${row(["Tây Ban Nha", "bạc, đất đai, người cải đạo", "ít; binh lính, tu sĩ", "chinh phục, cưỡng bức lao động, cải đạo"])}
        ${row(["Pháp", "lông thú, người cải đạo", "rất ít", "buôn bán, liên minh, kết hôn với người bản địa"])}
        ${row(['Netherlands', "lông thú, buôn bán", 'few', "buôn bán; chiến tranh gần New Amsterdam"])}
        ${row(["Anh", "đất đai, nông trại, nơi lánh nạn", "nhiều, theo gia đình", "bị đuổi khỏi đất; bị tách biệt; chiến tranh"])}
      </table>`,
    cam: { target: [ST.settle, 0.4, 0.4], az: 0, el: 42, dist: 33 }, lit: 'engtown', look: {}, scene: 'settle',
    fig: "Cách mỗi đế quốc định cư",
  },
  {
    kicker: '2.3', title: "Các vùng của thuộc địa Anh", sub: "môi trường, kinh tế, dân cư",
    body: `
      <p class="lede">Các thuộc địa của Anh dọc Đại Tây Dương phát triển thành những vùng riêng biệt, do khí hậu và thổ nhưỡng, do thứ họ có thể bán, và do những người đến đó quyết định.</p>
      <p><b>Vùng Chesapeake</b> (Virginia, Maryland) và Bắc Carolina. Jamestown của Công ty Virginia suýt chết trong “thời kỳ đói” 1609–1610; thuốc lá của John Rolfe, lần đầu được chở đi năm 1614, đã cứu nó. Thuốc lá cần rất nhiều lao động, nên các chủ đồn điền nhập công nhân: lúc đầu là <b>người làm thuê theo giao kèo</b> da trắng, phần lớn là nam giới, làm việc từ bốn đến bảy năm để trả tiền chuyến đi; chế độ <b>headright</b> cấp ${M.HEADRIGHT} mẫu cho mỗi người được đưa sang. Về sau, người châu Phi bị nô dịch làm công việc này. <b>Viện Burgesses</b> (${M.BURGESSES}) của Virginia là hội đồng dân cử đầu tiên ở nước Anh tại châu Mỹ; Virginia trở thành thuộc địa hoàng gia năm 1624. Maryland (${col('MD')[2]}) là nơi lánh nạn của Lord Baltimore dành cho người Công giáo; Đạo luật Khoan dung (${M.TOLERATION}) bảo vệ mọi tín đồ Kitô giáo tin vào Chúa Ba Ngôi.</p>
      <p><b>New England.</b> Những người <b>Pilgrim</b> theo phái ly khai kí <b>Mayflower Compact</b> (${M.MAYFLOWER}) và lập Plymouth; <b>Thanh giáo</b> dưới sự dẫn dắt của John Winthrop lập Massachusetts Bay năm 1630, một “thành phố trên đồi” theo giao ước. Khoảng 20,000 người đến trong Cuộc Đại Di cư thập niên 1630, theo từng gia đình. Họ xây các thị trấn gọn gàng quanh nhà hội, được quản lý bằng <b>họp thị trấn</b>, với nền kinh tế hỗn hợp gồm nông trại gia đình, đánh cá, gỗ, đóng tàu và buôn bán. Những người bất đồng lập các thuộc địa mới: Roger Williams, bị trục xuất vì chủ trương tách nhà thờ khỏi nhà nước, lập Rhode Island (${col('RI')[2]}); Anne Hutchinson theo sau; Connecticut soạn Fundamental Orders (${M.FUNDAMENTAL}).</p>
      <p><b>Các thuộc địa miền Trung</b> (New York, New Jersey, Pennsylvania, Delaware) trồng lúa mì và các loại ngũ cốc khác để xuất khẩu qua New York và Philadelphia. Họ thu hút nhiều nhóm di dân đa dạng nhất (Hà Lan, Anh, Đức, Scots-Irish, Thụy Điển, Huguenot, người Do Thái) và khoan dung nhất. William Penn, một tín đồ Quaker, lập Pennsylvania (${col('PA')[2]}) như một “thí nghiệm thiêng liêng” với tự do lương tâm.</p>
      <p><b>Bờ biển Đại Tây Dương phía Nam và Tây Ấn thuộc Anh</b> tận dụng các mùa trồng trọt dài cho cây trồng đồn điền: đường ở Barbados và Jamaica; lúa gạo (trồng bằng kĩ năng của Tây Phi) và về sau là chàm ở vùng đất thấp Carolina, nơi được định cư từ Barbados. Người châu Phi bị nô dịch thường là đa số (Nam Carolina vào khoảng ${M.SC_BLACK_MAJORITY}) và xây dựng nền văn hóa riêng. Georgia (${col('GA')[2]}) là vùng đệm chống lại Florida thuộc Tây Ban Nha.</p>
      <p><b>Tự quản.</b> Khoảng cách xa và sự lơ là của nước Anh cho phép các thuộc địa xây dựng những thiết chế dân chủ khác thường: các cuộc họp thị trấn của New England bầu ra cơ quan lập pháp; ở miền Nam, tầng lớp chủ đồn điền ưu tú điều hành các hạt và chi phối các hội đồng.</p>
      <table class="data">
        ${head(['region', 'economy', 'labor'])}
        ${M.REGIONS.map(r => row([r.name, r.crops, r.labor])).join('')}
      </table>`,
    cam: { target: at('regions', -75.5, 37.6), az: 0, el: 60, dist: 62 }, lit: 'colonies', look: {}, scene: 'regions',
    fig: "Các thuộc địa và vùng của chúng",
  },
  {
    kicker: '2.4', title: "Thương mại xuyên Đại Tây Dương", sub: "chủ nghĩa trọng thương và nền kinh tế Đại Tây Dương",
    body: `
      <p class="lede">Một nền kinh tế Đại Tây Dương gắn châu Âu, châu Phi và châu Mỹ với nhau: nông sản thuộc địa đi về phía đông, hàng chế tạo đi về phía tây, còn người châu Phi và người Mỹ da đỏ bị đem ra buôn bán như hàng hóa.</p>
      <p><b>Chủ nghĩa trọng thương</b> cho rằng một quốc gia giàu lên nhờ xuất khẩu nhiều hơn nhập khẩu. Thuộc địa tồn tại để cung cấp nguyên liệu mà chính quốc thiếu và mua hàng chế tạo của chính quốc, và thương mại của chúng phải nằm trong đế quốc. Nước Anh đưa điều này vào luật qua các <b>Đạo luật Hàng hải</b>, lúc đầu nhằm vào người Hà Lan, những người có tàu chở phần lớn hàng hóa của thuộc địa.</p>
      <table class="data">
        ${head(['year', 'law', "nó làm gì"])}
        ${M.ACTS.map(([y, n, t]) => row([y, n, t])).join('')}
      </table>
      <p>Các chặng của thương mại này thường được vẽ như một <b>tam giác</b>: hàng chế tạo từ Anh đến Tây Phi, người châu Phi bị nô dịch qua <b>Middle Passage</b> đến Tây Ấn, đường và mật mía quay về Anh hoặc đến New England, nơi mật mía được làm thành rượu rum bán sang châu Phi. Các chuyến đi thực tế đa dạng hơn, nhưng mô hình vẫn đúng: các thuộc địa đồn điền gửi thuốc lá, lúa gạo, chàm và đường sang Anh, còn các thương nhân New England đóng tàu và chở lương thực, gỗ đến các đảo trồng mía. Người thuộc địa cũng <b>buôn lậu</b>, nhất là mật mía của Pháp.</p>
      <p><b>Người Mỹ da đỏ</b> bị cuốn vào cùng nền thương mại này. Lông thú và da hươu đổi lấy súng, công cụ kim loại, vải và rượu, làm thay đổi cách các cộng đồng bản địa săn bắn, chiến đấu và sinh sống; ngựa lan khắp Đại Bình nguyên, nhất là sau Cuộc nổi dậy Pueblo; và dịch bệnh theo chân các thương nhân, gây thiệt hại dân số nghiêm trọng. Các thương nhân Carolina mua tù binh bản địa từ các dân tộc đối địch và chở nhiều người đến Tây Ấn làm nô lệ; ước tính cho giai đoạn 1670–1715 dao động từ khoảng 24,000 đến hơn 50,000 người.</p>
      <p><b>Kiểm soát chặt hơn, thi hành không đồng đều.</b> Nước Anh cố gắn các thuộc địa vào một đế quốc có thứ bậc. James II gộp các thuộc địa phía bắc thành <b>Dominion of New England</b> (${M.DOMINION.from}–${M.DOMINION.to}) dưới quyền ${M.DOMINION.governor}, bãi bỏ các hội đồng của họ. Khi <b>Cách mạng Vinh quang</b> (${M.GLORIOUS}) lật đổ James, người Boston bắt giam Andros; New York (Cuộc nổi dậy của Leisler) và Maryland cũng nổi dậy. Sau đó Nghị viện lập Ủy ban Thương mại (1696), nhưng trong nhiều thập kỉ <b>salutary neglect</b> dưới thời Thủ tướng Robert Walpole (từ 1721), Nghị viện thi hành các luật thương mại lỏng lẻo, và các hội đồng thuộc địa quen dần với việc tự quản lý công việc của mình.</p>`,
    cam: { target: at('trade', -38, 25), az: 0, el: 62, dist: 72 }, lit: 'mp', look: {}, scene: 'trade',
    fig: "Thương mại Đại Tây Dương",
  },
  {
    kicker: '2.5', title: "Tương tác giữa người Mỹ da đỏ và người châu Âu", sub: "thích nghi và xung đột",
    body: `
      <p class="lede">Các quốc gia bản địa không phải là người ngoài cuộc. Họ liên minh với người châu Âu, buôn bán với họ, chiến đấu với họ và lợi dụng họ chống lẫn nhau, còn người châu Âu thì trang bị vũ khí cho đồng minh bản địa để chống lại các dân tộc đối địch.</p>
      <p><b>Liên minh.</b> Người Pháp liên minh với người Huron (Wendat) và các dân tộc Algonquian ở phía bắc; người Hà Lan, rồi người Anh, buôn bán với <b>Haudenosaunee</b> (Liên minh Iroquois), nơi các <b>Chiến tranh Hải ly</b> chống các đối thủ giành quyền buôn bán lông thú đã làm rung chuyển vùng Ngũ Đại Hồ cho đến năm 1701. New York và Haudenosaunee gắn kết với nhau trong <b>Covenant Chain</b> (1677); năm 1701 Haudenosaunee kí <b>Hòa ước Lớn Montreal</b> với Tân Pháp và hàng chục quốc gia, và giữ thế trung lập để có thể lợi dụng các đế quốc chống lại nhau.</p>
      <p><b>Người Anh và đất đai.</b> Các nông trại Anh cần đất, không cần đối tác, nên xung đột nổ ra sớm. Liên minh của Powhatan ban đầu đổi lương thực cho Jamestown; John Smith bị Opechancanough bắt năm 1607; hòa bình đến sau cuộc hôn nhân của Pocahontas với John Rolfe năm 1614. Năm 1622, chiến binh của Opechancanough giết khoảng ${M.POWHATAN_1622} người định cư; Hoàng gia tiếp quản Virginia, và một cuộc chiến cuối cùng năm 1644–1646 đã phá vỡ liên minh. Ở New England, <b>Chiến tranh Pequot</b> (1636–1638) kết thúc bằng vụ thảm sát ở Mystic. Các nhà truyền giáo Thanh giáo như John Eliot tập hợp người cải đạo trong các “praying town”. <b>Chiến tranh của Metacom</b> (Chiến tranh Vua Philip, 1675–1676), do thủ lĩnh Wampanoag Metacom lãnh đạo chống sự mở rộng của người Anh, đã phá hủy khoảng một chục thị trấn và, tính theo dân số, là một trong những cuộc chiến đẫm máu nhất lịch sử Mỹ; các quốc gia bản địa ở nam New England mất độc lập, và nhiều tù binh bị bán làm nô lệ.</p>
      <p><b>Cuộc nổi dậy của Bacon</b> (1676) ở Virginia khởi đầu là cuộc chiến của dân biên giới chống người bản địa, trái với chính sách của Thống đốc William Berkeley; người của Nathaniel Bacon đã đốt Jamestown. Các cuộc chiến sau đó, <b>Tuscarora</b> (1711–1715) và <b>Yamasee</b> (1715–1717), giáng vào các vùng Carolina. Ở Pennsylvania, <b>Walking Purchase</b> (${M.WALK.walk}) dùng một văn tự cũ và một nhóm người chạy tiếp sức để chiếm khoảng ${fmt(M.WALK.acres)} mẫu đất của người Lenape.</p>
      <p><b>Tây Nam thuộc Tây Ban Nha.</b> Năm ${M.PUEBLO.revolt}, các dân tộc Pueblo, do ${M.PUEBLO.leader} lãnh đạo, nổi dậy chống cưỡng bức lao động và việc đàn áp tôn giáo của họ, giết khoảng ${M.PUEBLO.killed} người Tây Ban Nha (${M.PUEBLO.friars} trong số đó là tu sĩ) và đuổi số còn lại ra khỏi New Mexico. ${M.PUEBLO.reconquest} chiếm lại vùng này năm ${M.PUEBLO.back}, nhưng Tây Ban Nha giờ đây <b>thích nghi</b> với văn hóa Pueblo: khoan dung hơn với tôn giáo của họ, cấp đất cho từng pueblo và chỉ định một người bảo vệ cho các vụ kiện của họ.</p>
      <table class="data">
        ${head(['event', 'years', ''])}
        ${M.EVENTS.map(e => row([e[0], e[1], e[7]])).join('')}
      </table>`,
    cam: { target: at('meet', -87.6, 37.0), az: 0, el: 54, dist: 68 }, lit: 'wars', look: {}, scene: 'meet',
    fig: "Chiến tranh và liên minh, 1607–1754",
  },
  {
    kicker: '2.6', title: "Chế độ nô lệ ở các thuộc địa Anh", sub: "luật pháp, lao động và phản kháng",
    body: `
      <p class="lede">Mọi thuộc địa của Anh đều tham gia buôn bán nô lệ Đại Tây Dương, nhưng chế độ nô lệ mang hình dạng riêng theo nền kinh tế, số lượng và đất đai của từng vùng.</p>
      <p><b>Vì sao chế độ nô lệ phát triển.</b> Đất đai dồi dào mà lao động khan hiếm, và châu Âu muốn nhiều thuốc lá, lúa gạo và đường hơn. Ở Chesapeake, những người làm thuê theo giao kèo làm hầu hết công việc cho đến thập niên 1670; sau đó ít người đến hơn do kinh tế Anh cải thiện, trong khi những người làm thuê cũ đòi đất, như trong Cuộc nổi dậy của Bacon. Những người bị nô dịch, bị trói buộc suốt đời và con cái họ cũng vậy, trở thành lời đáp của các chủ đồn điền; Công ty Hoàng gia Châu Phi (được cấp phép năm ${M.ROYAL_AFRICAN.chartered}) và, sau ${M.ROYAL_AFRICAN.monopolyEnds}, các thương nhân độc lập đã cung cấp họ.</p>
      <p><b>Họ được đưa đến đâu.</b> Trong khoảng ${fmt(M.TRADE_TOTAL.embarked)} người châu Phi bị chở qua Đại Tây Dương từ năm 1501 đến 1866, khoảng ${fmt(M.TRADE_TOTAL.landed)} người sống sót qua <b>Middle Passage</b>, bị nhồi nhét dưới boong tàu nhiều tuần; dưới ${Math.ceil(M.NA_SHARE * 100)} trên 100 người (khoảng ${fmt(M.TRADE_TOTAL.northAmerica)}) được đưa lên đất liền Bắc Mỹ. Trong đế quốc Anh, đại đa số đến Tây Ấn. Các nông trại nhỏ ở New England dùng ít lao động bị nô dịch; mọi thành phố cảng đều có nhóm thiểu số đáng kể; Chesapeake và bờ biển phía nam có rất nhiều. Đến năm 1750, các thuộc địa lục địa có khoảng ${fmt(M.BLACK_1750)} người da đen, xấp xỉ một phần năm tổng dân số, phần lớn bị nô dịch; khác với các đảo trồng mía, số lượng của họ tăng nhờ sinh sản tự nhiên.</p>
      <p><b>Luật pháp biến chế độ nô lệ thành chế độ theo chủng tộc và cha truyền con nối.</b> Khi <b>chế độ nô lệ tài sản</b> (con người bị sở hữu như tài sản) trở thành hệ thống lao động chính của miền Nam, luật pháp vạch một ranh giới chủng tộc nghiêm ngặt, cấm hôn nhân khác chủng tộc và khiến con của các bà mẹ bị nô dịch làm nô lệ suốt đời.</p>
      <table class="data">
        ${head(['year', 'where', ''])}
        ${M.LAWS.filter(l => l[3] !== 'revolt').map(l => row([l[0], l[1], l[2]])).join('')}
      </table>
      <p><b>Phản kháng.</b> Những người bị nô dịch phản kháng công khai lẫn âm thầm: họ làm chậm công việc, phá công cụ, bỏ trốn (Florida thuộc Tây Ban Nha hứa hẹn tự do, và năm ${M.LAWS.find(l => l[1] === 'Florida')[0]} lập Fort Mose cho những người đến đó), và nổi dậy. Trong <b>Cuộc nổi dậy Stono</b> (${M.STONO.date}), khoảng ${M.STONO.start} người đàn ông bị nô dịch, do ${M.STONO.leader} lãnh đạo, tiến về phía nam từ ${M.STONO.river}, tăng lên khoảng ${M.STONO.peak} người, và giết ${M.STONO.whites} người định cư trước khi dân quân bắt kịp; ${M.STONO.rebels} người nổi dậy thiệt mạng. Nam Carolina đáp lại bằng Negro Act năm 1740. Họ cũng giữ gìn gia đình, ngôn ngữ, âm nhạc, tên gọi và đức tin, như trong văn hóa <b>Gullah</b> của vùng đất thấp và <b>chế độ khoán việc</b> ở các ruộng lúa, vốn để lại cho họ chút thời gian riêng.</p>
      <p>Biểu đồ cho thấy tỉ lệ người da đen trong dân cư mỗi vùng, theo ước tính điều tra dân số; các ô vuông là mỗi 100 người bị bắt được đưa đến châu Mỹ còn sống.</p>`,
    cam: { target: [ST.slave + 1.0, 0.2, 0], az: 0, el: 6, dist: 44 }, lit: 'chart', look: {}, scene: 'slave',
    fig: "Tỉ lệ người da đen trong dân cư các thuộc địa",
  },
  {
    kicker: '2.7', title: "Xã hội và văn hóa thuộc địa", sub: "thức tỉnh, Khai sáng, Anh hóa",
    body: `
      <p class="lede">Con người và tư tưởng băng qua Đại Tây Dương khiến xã hội thuộc địa đa dạng hơn, giống nước Anh hơn và độc lập hơn trong suy nghĩ, tất cả cùng một lúc.</p>
      <p><b>Đa dạng.</b> Người Đức (nhiều người là <b>redemptioner</b>, trả tiền chuyến đi bằng lao động sau khi đến nơi), người Scots-Irish theo Trưởng Lão từ Ulster, người Huguenot Pháp, người Hà Lan, Thụy Điển và Do Thái cùng gia nhập với người Anh và người châu Phi. Sự khoan dung tôn giáo tăng lên: Đạo luật Khoan dung của Maryland (${M.TOLERATION}), tự do lương tâm của Rhode Island, và <b>Charter of Privileges</b> (${M.CHARTER_PRIV}) của Pennsylvania.</p>
      <p><b>Đại Thức tỉnh lần thứ nhất</b> (thập niên 1730–1740) là làn sóng hồi sinh của đạo Tin Lành nhấn mạnh trải nghiệm cải đạo mang tính cá nhân và cảm xúc. Jonathan Edwards dẫn dắt một cuộc hồi sinh ở Northampton, Massachusetts, năm 1734–1735 và giảng bài “Sinners in the Hands of an Angry God” năm 1741. George Whitefield, một nhà thuyết giáo người Anh, đi khắp các thuộc địa năm 1739–1740 và giảng ngoài trời cho những đám đông khổng lồ: Benjamin Franklin ước tính hơn ${fmt(M.AWAKE.heard)} người có thể nghe ông cùng lúc ở Philadelphia. Các nhà thờ chia rẽ giữa <b>New Lights</b> theo hồi sinh và <b>Old Lights</b> truyền thống; các giáo phái và trường đại học mới (Princeton, 1746) phát triển; người dân thường, phụ nữ và người châu Phi bị nô dịch giành được tiếng nói trong tôn giáo, và uy quyền của các mục sư chính thống suy yếu.</p>
      <p><b>Khai sáng</b> dạy rằng lí trí và quan sát có thể giải thích tự nhiên và cải thiện xã hội. Cuốn <i>Principia</i> (1687) của Isaac Newton mô tả một vũ trụ vận hành theo các quy luật tự nhiên; cuốn <i>Two Treatises of Government</i> (1689) của John Locke lập luận rằng con người có <b>quyền tự nhiên</b> về sự sống, tự do và tài sản và chính quyền dựa trên sự đồng thuận của họ. Franklin, thợ in và nhà khoa học, là hiện thân của nó; một số người thuộc địa có học trở thành <b>Deist</b>, tin vào một đấng tạo hóa không can thiệp.</p>
      <p><b>Anh hóa.</b> Các thuộc địa ngày càng giống nước Anh: các hội đồng mô phỏng Nghị viện, các nhà thờ Anh giáo, hàng hóa Anh trong một <b>cuộc cách mạng tiêu dùng</b>, và một <b>văn hóa in ấn xuyên Đại Tây Dương</b> gồm báo chí (Boston News-Letter, 1704), lịch niên giám và sách mỏng. Thương mại giữa các thuộc địa và các nhà thuyết giáo lưu động của Đại Thức tỉnh gắn các thuộc địa với nhau.</p>
      <p><b>Mất lòng tin ngày càng tăng.</b> Các nhà lãnh đạo Anh và mục tiêu của người thuộc địa ngày càng khác nhau về thương mại, phòng thủ biên giới, đất đai và tự quản. Các hội đồng đấu với các thống đốc hoàng gia về quyền kiểm soát ngân sách. Trong <b>phiên tòa Zenger</b> (${M.ZENGER.year}), bồi thẩm đoàn ở New York tuyên trắng án cho một thợ in bị buộc tội phỉ báng sau khi luật sư của ông, ${M.ZENGER.lawyer}, lập luận rằng in sự thật không phải là tội; năm ${M.KNOWLES} Boston nổi loạn chống việc hải quân <b>cưỡng bức tuyển</b> thủy thủ. Người thuộc địa dựa vào kinh nghiệm tự quản của mình, tư tưởng Khai sáng, sự độc lập tôn giáo và một hệ tư tưởng đối lập của Anh coi các bộ trưởng của đế quốc là tham nhũng.</p>`,
    cam: { target: [ST.culture, 0.6, 0.4], az: 0, el: 28, dist: 36 }, lit: 'pulpit', look: {}, scene: 'culture',
    fig: "Hồi sinh, in ấn và Đại Tây Dương",
  },
  {
    kicker: '2.8', title: "So sánh trong Thời kỳ 2", sub: "thời kỳ trong một trang",
    body: `
      <p class="lede">Kì thi AP yêu cầu bạn so sánh: các xã hội thuộc địa phát triển thế nào ở những vùng và đế quốc khác nhau, và vì sao. Bằng chứng là của thời kì này, trên một dải.</p>
      <table class="data">
        ${head(['', "New England", "Trung bộ", "Chesapeake", "Nam bộ thấp và Tây Ấn"])}
        ${row(['economy', "hỗn hợp: nông trại, cá, tàu thuyền, buôn bán", "lúa mì, bột mì, buôn bán", 'tobacco', "lúa gạo, chàm; đường"])}
        ${row(['labor', 'families', "gia đình, tá điền, người làm thuê", "người làm thuê ràng buộc, rồi đến nô lệ", "nô lệ chiếm đa số"])}
        ${row(['religion', "Thanh giáo (Giáo đoàn)", "nhiều giáo phái: Quaker, Cải cách Hà Lan, Luther …", "Anh giáo", "Anh giáo"])}
        ${row(['government', "họp thị trấn", "các chủ sở hữu và hội đồng", "chủ đồn điền trong hội đồng", "chủ đồn điền trong hội đồng"])}
      </table>
      <p><b>So sánh các đế quốc.</b> Tây Ban Nha chinh phục và cải đạo; Pháp và Hà Lan buôn bán và liên minh, với ít người định cư; Anh định cư đông và chiếm đất của người bản địa. Tất cả đều cạnh tranh về buôn bán, đất đai và đồng minh với người bản địa, và ở mức độ nào đó đều dựa vào lao động không tự do.</p>
      <p><b>Thay đổi và liên tục.</b> Vùng đất liền thuộc Anh tăng từ ${fmt(M.POP[0][1])} người vào năm ${M.POP[0][0]} lên ${pop(1750)} vào năm 1750, nhờ di cư và tỉ lệ sinh thuộc hàng cao nhất thế giới phương Tây. Lao động chuyển từ chế độ người làm thuê ràng buộc sang chế độ nô lệ; chính quyền thuộc địa trên thực tế vẫn tự quản, theo những đạo luật buộc thương mại phải gắn với nước Anh. Các cuộc chiến giữa các đế quốc (chiến tranh của Vua William, của Nữ hoàng Anne và của Vua George) lan sang châu Mỹ, và Hiệp ước Utrecht (${M.ACADIA_TO_BRITAIN}) trao Nova Scotia cho Anh.</p>
      <table class="data">
        ${head(["chiến tranh giữa các đế quốc", 'years', "ở châu Âu, và kết cục"])}
        ${M.WARS.map(([n, a, b, t]) => row([n, `${a}–${b}`, t])).join('')}
      </table>
      <p><b>Hướng tới Giai đoạn 3.</b> Năm ${M.ALBANY}, các đại biểu thuộc địa họp ở Albany; Kế hoạch Liên minh Albany của Franklin, nhằm phòng thủ chung và quản lí các vấn đề người da đỏ, bị mọi hội đồng thuộc địa bác bỏ. Mùa xuân năm đó, quân Pháp và người Virginia dưới quyền George Washington giao tranh ở thung lũng Ohio, và Chiến tranh Pháp và người da đỏ bắt đầu.</p>`,
    cam: { target: [ST.line - 1.6, 0.6, 0], az: 0, el: 6, dist: 64 }, lit: 'timeline', look: {}, scene: 'line',
    fig: "Cả giai đoạn trên một dải",
  },
];

const yr = y => `${Math.round(y)}`;
export const PLATES = {
  na: { text: "Bắc Mỹ dưới dạng phù điêu giấy. Mỗi ô rộng khoảng nửa độ; ô nhô lên và mang màu của một đế quốc khi đế quốc đó định cư hoặc nắm giữ nơi ấy.", facts: s => [['year', yr(M.coverYear(s.c))]] },
  brit: { text: "Người Anh định cư, lan vào đất liền từ những khu định cư đầu tiên ở bờ biển về phía dãy Appalachia. Từ năm 1707, khi Anh và Scotland hợp nhất, đây là các thuộc địa của Anh.", facts: s => { const y = M.coverYear(s.c); return [['year', yr(y)], ["người (ước tính của Điều tra dân số)", fmt(M.popAt(y))], ["thuộc địa được thành lập", `${M.foundedBy(y)} of ${M.COLONIES.length}`]]; } },
  france: { text: "Tân Pháp và Louisiana: pháo đài, trạm buôn bán và các trạm truyền giáo dọc các con sông, ít nông trại ngoài thung lũng St. Lawrence. Acadia thành Nova Scotia thuộc Anh năm 1713; phía tây Hispaniola thành Saint-Domingue thuộc Pháp năm 1697.", facts: s => [['year', yr(M.coverYear(s.c))], ["Người châu Âu, khoảng " + M.RIVALS.newFranceYear, `about ${fmt(M.RIVALS.newFrance)}`], ["trạm được hiển thị", `${M.FRANCE.filter(p => p[1] <= M.coverYear(s.c)).length}`]] },
  spain: { text: "Tân Tây Ban Nha nắm giữ Mexico, Trung Mỹ và các đảo lớn ở Caribe, rồi đẩy các trạm truyền giáo và đồn lũy lên phía bắc tới Florida, New Mexico và Texas. New Mexico mất trong Cuộc nổi dậy Pueblo và được chiếm lại năm 1692; Jamaica mất vào tay Anh năm 1655.", facts: s => [['year', yr(M.coverYear(s.c))], ["Cuộc nổi dậy Pueblo", `${M.PUEBLO.revolt}–${M.PUEBLO.back}`]] },
  dutch: { text: "Tân Hà Lan: Pháo đài Orange và New Amsterdam trên sông Hudson, và từ năm 1655, vùng Tân Thụy Điển cũ trên sông Delaware. Người Anh chiếm năm 1664 và đặt tên là New York.", facts: () => [["trạm đầu tiên", `${M.NN.first}`], ["Công ty Tây Ấn", `${M.NN.company}`], ["bị Anh chiếm", `${M.NN.lost}`], ["người, 1664", `about ${fmt(M.RIVALS.newNetherland)}`]] },
  mission: { text: "Một trạm truyền giáo Tây Ban Nha: một nhà thờ cùng các tu sĩ, những người bản địa cải đạo bị bắt làm ruộng và xây dựng, và lính của đồn lũy canh giữ. Các trạm truyền giáo truyền bá Kitô giáo và quyền cai trị của Tây Ban Nha cùng lúc.", facts: () => [['labor', "encomienda, rồi đến các đợt trưng dụng repartimiento"], ['examples', "St. Augustine 1565, Santa Fe 1610, San Antonio 1718"]] },
  furpost: { text: "Một trạm buôn bán lông thú của Pháp. Thợ săn bản địa mang da hải li đến bằng ca nô và mang đi ấm đun, vải và súng. Thương nhân Pháp kết hôn vào các gia đình bản địa; các tu sĩ Dòng Tên sống giữa người Huron và các bộ tộc khác.", facts: s => [["ca nô", M.frac(s.c / M.SETTLE.run) < 0.5 ? "mang lông thú đến" : "ra đi với hàng hóa trao đổi"], ["Người châu Âu ở Tân Pháp, khoảng 1754", `about ${fmt(M.RIVALS.newFrance)}`]] },
  dutchpost: { text: "Pháo đài Orange (Albany) và việc buôn bán của Công ty Tây Ấn. Các patroon được cấp điền trang để định cư cùng tá điền; ít người đến.", facts: () => [["công ty được cấp phép", `${M.NN.company}`], ['surrendered', `${M.NN.lost}`]] },
  engtown: { text: "Một thị trấn nông nghiệp của người Anh: các gia đình, một nhà hội, những cánh đồng có hàng rào. Dân Anh đến rất đông để làm ruộng, nên họ muốn đất của người bản địa, chứ không phải lao động hay sự hợp tác của họ.", facts: () => [["Vùng đất liền thuộc Anh, 1750", fmt(M.POP_1750)]] },
  native: { text: "Một ngôi làng bản địa bên ngoài hàng rào của người Anh. Dân Anh phần lớn sống tách biệt với người bản địa, không như người Pháp.", facts: () => [] },
  regionmap: { text: "Bờ Đại Tây Dương từ Maine đến Florida. Các ô nhô lên là đất được định cư đến khoảng năm 1754, phía đông biên giới Appalachia.", facts: s => [['year', yr(M.regionYear(s.c))]] },
  colonies: { text: "Mười ba thuộc địa, mỗi thuộc địa nhô lên vào năm được thành lập. Phần lớn lúc đầu là thuộc địa của chủ sở hữu hoặc công ty, và là thuộc địa hoàng gia vào năm 1754.", facts: s => { const y = M.regionYear(s.c), last = M.COLONIES.filter(c => c[2] <= y).pop(); return [['year', yr(y)], ['founded', `${M.foundedBy(y)} of ${M.COLONIES.length}`], ['latest', last ? `${last[1]} (${last[2]}): ${last[3]}` : '—']]; } },
  nf: { text: "Tân Pháp, dọc sông St. Lawrence: Quebec và Montreal. Nova Scotia (Acadia) thành thuộc Anh năm 1713.", facts: () => [["Quebec", '1608']] },
  sf: { text: "Florida thuộc Tây Ban Nha. Georgia được lập năm 1732 một phần làm vùng đệm giữa Nam Carolina và người Tây Ban Nha; Tây Ban Nha trao tự do cho những người thoát khỏi chế độ nô lệ ở đó.", facts: () => [["St. Augustine", '1565']] },
  ne: { text: R.ne.name + ': ' + R.ne.crops + '. Cod was salted and dried for export; New England ships carried the empire’s trade.', facts: () => [['labor', R.ne.labor], ['also', R.ne.ex]] },
  mid: { text: R.mid.name + ': ' + R.mid.crops + '. Gristmills ground the grain; flour went to the West Indies and Europe.', facts: () => [['labor', R.mid.labor], ['people', R.mid.ex]] },
  ches: { text: R.ches.name + ': ' + R.ches.crops + ", đóng trong thùng lớn để chở sang Anh. Thuốc lá làm đất cạn kiệt, nên chủ đồn điền liên tục lấy thêm đất mới.", facts: () => [['labor', R.ches.labor], ['assembly', R.ches.ex]] },
  south: { text: R.south.name + ': ' + R.south.crops + '. Rice grew in flooded fields, with skills enslaved West Africans brought; indigo was steeped and beaten in vats for dye.', facts: () => [['labor', R.south.labor], ['culture', R.south.ex]] },
  bwi: { text: R.bwi.name + ': ' + R.bwi.crops + ", ép giữa các trục lăn rồi đem nấu. Đây là những thuộc địa giàu nhất và chết chóc nhất; phần lớn người châu Phi bị bắt làm nô lệ trong đế quốc Anh được đưa đến đó.", facts: () => [['labor', R.bwi.labor], ['colonies', R.bwi.ex]] },
  atl: { text: "Thế giới Đại Tây Dương: châu Âu, Tây Phi và châu Mỹ, nối với nhau bằng đường biển.", facts: () => [] },
  empire: { text: "Đế quốc Anh ở Đại Tây Dương: nước Anh, các thuộc địa đất liền và các đảo đường. Theo chủ nghĩa trọng thương, thương mại của họ phải nằm trong khuôn khổ đế quốc.", facts: () => [] },
  africa: { text: "Bờ biển Tây và Trung-Tây Phi, từ Senegambia đến Angola, nơi các thương nhân châu Âu mua tù nhân từ các quốc gia và thương nhân châu Phi.", facts: () => [["bị đưa xuống tàu, 1501–1866", `about ${fmt(M.TRADE_TOTAL.embarked)}`]] },
  rival: { text: "Cộng hòa Hà Lan, đội tàu vận tải lớn của thương mại thế kỉ mười bảy. Các Đạo luật Hàng hải loại tàu Hà Lan khỏi thương mại thuộc địa của Anh, và ba cuộc chiến Anh–Hà Lan nổ ra sau đó.", facts: () => [] },
  routes: { text: "Các chặng của hoạt động buôn bán, mỗi chặng với hàng hóa của nó. “Tam giác” là cách đơn giản hóa: nhiều tàu chạy tuyến hai chiều.", facts: s => M.LEGS.filter(L => L.key !== 'mp').map(L => [`${L.from} → ${L.to}`, L.cargo]) },
  mp: { text: "Hành trình Trung gian: tù nhân bị xích dưới boong tàu hàng tuần hoặc hàng tháng. Nhiều người chết vì bệnh tật, bạo hành và tuyệt vọng.", facts: s => [["tàu này", `Đã đi được ${Math.round(M.tradeU(s.c, 1) * 100)}% quãng đường`], ["được chở, 1501–1866", `about ${fmt(M.TRADE_TOTAL.embarked)}`], ["đến nơi còn sống", `about ${fmt(M.TRADE_TOTAL.landed)}`]] },
  acts: { text: "Các Đạo luật Hàng hải chặn thương mại trực tiếp của các thuộc địa với người Hà Lan và những nước khác: hàng hóa liệt kê chỉ được đưa sang Anh, trên tàu Anh hoặc tàu thuộc địa.", facts: () => M.ACTS.slice(0, 5).map(([y, n]) => [y, n]) },
  meetmap: { text: "Đông Bắc Mỹ và Tây Nam, cùng một số quốc gia bản địa của thời kì này.", facts: s => [['year', yr(M.meetYear(s.c))]] },
  settled: { text: "Đất do người Anh, Hà Lan và Pháp định cư (nhô lên), mở rộng dần trong suốt giai đoạn.", facts: s => [['year', yr(M.meetYear(s.c))]] },
  pueblo: { text: "New Mexico thuộc Tây Ban Nha, bị bỏ trống sau Cuộc nổi dậy Pueblo năm 1680 và được chiếm lại từ năm 1692.", facts: () => [['leader', M.PUEBLO.leader], ["người Tây Ban Nha bị giết", `about ${M.PUEBLO.killed}`], ["những người sống sót chạy trốn", `about ${fmt(M.PUEBLO.fled)}`]] },
  moves: { text: "Hai cuộc di chuyển do các cuộc chiến gây ra. Sau Cuộc nổi dậy Pueblo, người Tây Ban Nha sống sót rút xuống dọc sông Rio Grande đến El Paso, và Diego de Vargas dẫn cuộc quay trở lại phía bắc năm 1692–1693. Sau Chiến tranh Tuscarora, nhiều người Tuscarora đi bộ lên phía bắc đến với người Haudenosaunee, và họ được nhận làm quốc gia thứ sáu.", facts: () => [["rút về El Paso", `${M.RETREAT.go[0]}`], ['reconquest', `${M.RETREAT.back[0]}–${M.RETREAT.back[1]}`], ["người Tuscarora lên phía bắc", `${M.TUSCARORA.go[0]}–${M.TUSCARORA.go[1]}`]] },
  wars: { text: "Các cuộc chiến giữa người định cư và các quốc gia bản địa, lần lượt được làm sáng lên: vì đất đai, buôn bán, tù nhân và chủ quyền.", facts: s => { const a = M.activeEvent(M.meetYear(s.c)); return [['year', yr(M.meetYear(s.c))], ['now', a ? `${a[0]} (${a[1]})` : '—'], ['', a ? a[7] : '']]; } },
  pacts: { text: "Liên minh và hiệp ước: Chuỗi Giao ước, Hòa ước Lớn Montreal, và Vụ mua đất bằng cách đi bộ, một hiệp ước dùng để tước đoạt đất đai.", facts: () => M.EVENTS.filter(e => e[6] === 'pact').map(e => [e[0], e[1]]) },
  chart: { text: "Tỉ lệ người da đen trong dân số, tính theo phần trăm, ở từng vùng của vùng đất liền thuộc Anh, theo Thống kê Lịch sử của Điều tra dân số (Series Z). Tỉ lệ ở miền Nam tăng nhanh nhất sau năm 1680.", facts: s => { const y = M.slaveYear(s.c); return [['year', yr(y)], ["Miền Nam", `${M.share('south', y).toFixed(1)}%`], ["Trung bộ", `${M.share('mid', y).toFixed(1)}%`], ["New England", `${M.share('ne', y).toFixed(1)}%`]]; } },
  laws: { text: "Các đạo luật (mực đen) và hành động kháng cự (đỏ), đặt theo năm dưới biểu đồ.", facts: s => M.LAWS.filter(l => l[0] <= M.slaveYear(s.c) + 0.5).slice(-4).map(l => [`${l[0]} ${l[1]}`, l[2]]) },
  hundred: { text: "Mỗi ô vuông là một trong mỗi một trăm người châu Phi đến châu Mỹ còn sống, 1501–1866. Các ô đỏ đến lục địa Bắc Mỹ; gần như tất cả số còn lại đến Caribe và Brazil.", facts: () => [["lục địa Bắc Mỹ", `${(M.NA_SHARE * 100).toFixed(1)}%`], ["đến đó", `about ${fmt(M.TRADE_TOTAL.northAmerica)}`]] },
  pulpit: { text: "George Whitefield thuyết giảng ngoài trời từ một bục giảng di động, trước những đám đông mà không nhà thờ nào chứa nổi, hoặc khi các nhà thờ từ chối ông.", facts: s => [["số người nghe lúc này", fmt(M.crowdAt(s.c) / M.AWAKE.crowd * M.AWAKE.heard)], ["mỗi hình", `khoảng ${fmt(M.AWAKE.heard / M.AWAKE.crowd)} người`]] },
  listeners: { text: "Đám đông các buổi phục hưng gồm nông dân, thợ thủ công, người làm thuê, nô lệ, phụ nữ và nam giới, và Cuộc Đại Thức tỉnh mời tất cả họ đánh giá các mục sư của mình.", facts: s => [['figures', `${M.crowdAt(s.c)} of ${M.AWAKE.crowd}`]] },
  church: { text: "Một nhà hội của giáo xứ. Các mục sư Ánh sáng Cũ nghi ngờ cảm xúc của các buổi phục hưng và các nhà thuyết giảng lưu động; phái Ánh sáng Mới gọi họ là chưa được cải hóa.", facts: () => [] },
  press: { text: "Một máy in tay: thanh đòn xoay trục vít, tấm ép ép giấy lên chữ đã bôi mực. Thợ in thuộc địa in báo, niên lịch, bài giảng và luật.", facts: () => [["tờ báo bền vững đầu tiên", "Boston News-Letter, 1704"], ["Phiên tòa Zenger", `${M.ZENGER.year}`]] },
  ideas: { text: "Tàu mang sách, báo và mốt từ London: Locke và Newton, tờ Spectator, các bài giảng và hàng hóa mới nhất. Các thuộc địa càng giàu thì càng giống nước Anh.", facts: () => [] },
  timeline: { text: "Cả giai đoạn trên một dải, trong năm hàng: định cư, chiến tranh với các quốc gia bản địa, chiến tranh giữa các đế quốc, đế quốc và thương mại, và văn hóa. Đường đỏ là năm.", facts: s => { const y = M.lineYear(s.c); return [['year', yr(y)], ...M.SPANS.filter(([a, b]) => y >= a && y <= b + 3).map(([a, b, n]) => [n, a === b ? `${a}` : `${a}–${b}`])]; } },
  popchart: { text: "Dân số các thuộc địa đất liền của Anh, theo ước tính của Điều tra dân số cho mỗi thập kỉ. Dân số tăng gấp đôi khoảng mỗi 20 đến 25 năm.", facts: s => { const y = M.lineYear(s.c); return [['year', yr(y)], ['people', y >= 1610 ? fmt(M.popAt(y)) : '—']]; } },
};
