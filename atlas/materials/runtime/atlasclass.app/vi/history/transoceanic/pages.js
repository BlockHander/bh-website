// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US');
const ev = y => M.EVENTS.find(e => e.y === y).y;
const post = name => M.POSTS.find(p => p.name === name);
const co = k => M.COMPANIES.find(c => c.key === k);
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const Q = M.EMBARKED, RATIO = Math.round(Q[Q.length - 1][2] / Q[0][2]);
const GLOBE = { target: [ST.globe, 0, 0.6], az: 0, el: 64, dist: 92 };

export const PAGES = [
  {
    kicker: "Chủ đề 4", title: "Những kết nối xuyên đại dương", sub: `khoảng ${M.PERIOD.from}–${M.PERIOD.to}`,
    body: `
      <p class="lede">Năm ${M.PERIOD.from}, chưa có con tàu nào đi từ châu Âu đến Ấn Độ hay vượt Đại Tây Dương rồi quay về. Đến năm ${M.PERIOD.to}, các đại dương đã trở thành những con đường lớn của thế giới: bạc châu Mỹ trả cho tơ lụa Trung Quốc, gia vị châu Á được bán ở Amsterdam, hàng triệu người châu Phi bị xiềng xích đưa sang châu Mỹ, và ngô cùng khoai tây của châu Mỹ nuôi sống người dân từ Ireland đến Trung Quốc.</p>
      <p>Chủ đề này có bốn ý tưởng lớn. <b>Công nghệ và tri thức</b>, phần lớn vay mượn từ châu Á và thế giới Hồi giáo, cho phép người châu Âu đi trên biển cả. <b>Thám hiểm và Trao đổi Colombo</b> nối liền hai bán cầu và đưa cây trồng, động vật, bệnh tật và con người qua lại giữa chúng. <b>Các đế quốc hàng hải</b>, do các quốc gia và các công ty cổ phần xây dựng, giàu lên nhờ thương mại và lao động cưỡng bức, trước hết là việc buôn bán nô lệ qua Đại Tây Dương. Và <b>các quốc gia và xã hội đã phản ứng</b>: một số nhà cai trị châu Á và châu Phi tự đặt điều kiện buôn bán hoặc hưởng lợi từ đó, người dân chống lại quyền lực nhà nước, và các thứ bậc xã hội được định hình lại.</p>
      <p>Tầm với của châu Âu chủ yếu là trên biển. Trên đất liền, thời kỳ này thuộc về các <b>đế quốc lục địa</b> lớn của Chủ đề 3: Ottoman, Safavid, Mughal, Trung Quốc thời Minh và Thanh, và Nga, quốc gia mở rộng qua Siberia đến Thái Bình Dương nhanh không kém bất kỳ đế quốc hàng hải nào. Ở châu Á, người châu Âu nắm giữ các pháo đài ven biển và thương điếm nhờ sự cho phép của, hoặc bất chấp, những quốc gia mạnh hơn họ nhiều.</p>
      <p>Hình minh họa là thế giới theo dòng thời gian, từng năm một: ${red('red')} các đế quốc Iberia (Bồ Đào Nha và Tây Ban Nha), ${blue('blue')} người Bắc Âu và các công ty của họ (Hà Lan, Anh và Pháp), màu xám là các đế quốc lục địa. Các chiếc ghim mọc lên tại những trung tâm mới của thương mại thế giới. Các vùng và niên đại chỉ mang tính xấp xỉ: đây là sơ đồ về quyền kiểm soát và yêu sách, không phải một cuộc khảo sát.</p>
      <table class="data">
        <tr><th>chủ đề</th><th></th></tr>
        <tr><td>4.1</td><td>Những đổi mới công nghệ từ năm 1450 đến năm 1750</td></tr>
        <tr><td>4.2</td><td>Thám hiểm: nguyên nhân và sự kiện từ năm 1450 đến năm 1750</td></tr>
        <tr><td>4.3</td><td>Trao đổi Colombo</td></tr>
        <tr><td>4.4</td><td>Sự hình thành các đế quốc hàng hải</td></tr>
        <tr><td>4.5</td><td>Các đế quốc hàng hải được duy trì và phát triển</td></tr>
        <tr><td>4.6</td><td>Những thách thức bên trong và bên ngoài đối với quyền lực nhà nước từ năm 1450 đến năm 1750</td></tr>
        <tr><td>4.7</td><td>Sự thay đổi của các thứ bậc xã hội từ năm 1450 đến năm 1750</td></tr>
        <tr><td>4.8</td><td>Tính liên tục và thay đổi từ năm 1450 đến năm 1750</td></tr>
      </table>
      <p>Chủ đề 4 chiếm khoảng ${M.EXAM} bài thi AP.</p>`,
    cam: GLOBE, lit: 'iberia', look: { voy: 0, ex: 0, trade: 0 }, scene: 'cover',
    fig: `Thế giới, ${M.PERIOD.from}–${M.PERIOD.to}`,
  },
  {
    kicker: '4.1', title: "Những đổi mới công nghệ từ năm 1450 đến năm 1750", sub: "tri thức vay mượn, những con tàu mới",
    body: `
      <p class="lede">Tri thức, khoa học và công nghệ từ thế giới cổ điển, Hồi giáo và châu Á lan sang châu Âu và làm cho những chuyến đi dài của họ trở nên khả thi. Người châu Âu không phát minh ra phần lớn các công cụ mà họ dùng để đi biển; họ kết hợp và cải tiến chúng.</p>
      <table class="data">
        <tr><th>công cụ</th><th>nguồn gốc</th></tr>
        ${M.ORIGINS.map(o => `<tr><td>${o.name}</td><td>${o.from}</td></tr>`).join('')}
      </table>
      <p><b>Tìm đường.</b> <b>La bàn từ</b> cho biết hướng đi khi trời nhiều mây hoặc ban đêm. <b>Astrolabe</b> (và dụng cụ đơn giản hơn là góc phần tư) đo độ cao của Mặt Trời hoặc sao Bắc Cực, và từ đó suy ra <b>vĩ độ</b>. Vào ngày phân, Mặt Trời giữa trưa đứng trên xích đạo, nên độ cao của nó so với đường chân trời bằng 90° trừ đi vĩ độ: tại Lisbon (${M.latText(M.TECH.lat0)}) nó cao ${M.sunAlt(M.TECH.lat0).toFixed(1)}°, tại Mũi Hảo Vọng (${M.latText(M.TECH.lat1)}) cao ${M.sunAlt(M.TECH.lat1).toFixed(1)}°; vào những ngày khác, các nhà hàng hải hiệu chỉnh bằng các bảng in về vị trí của Mặt Trời. <b>Kinh độ</b> vẫn chỉ là đoán mò cho đến khi có đồng hồ đo thời gian hàng hải (chronometer) của những năm 1760. <b>Bản đồ</b> tốt hơn cũng giúp ích: các hải đồ portolan về bờ biển và bến cảng, cuốn <i>Địa lý</i> của Ptolemy được tìm lại, và các hải đồ in sau khi máy in lan rộng từ những năm 1450.</p>
      <p><b>Gió và hải lưu.</b> Các thủy thủ học được các hệ thống gió của đại dương. Người Bồ Đào Nha phát hiện rằng một con tàu từ Tây Phi trở về nên vòng ra thật xa giữa Đại Tây Dương để đón gió tây đưa về nhà (<i>volta do mar</i>), và da Gama dùng chính ý tưởng ấy để đến Mũi Hảo Vọng. Ở Ấn Độ Dương, các thủy thủ Ả Rập, Ấn Độ và Trung Quốc từ lâu đã tính giờ các chuyến đi theo gió mùa; người châu Âu thuê các hoa tiêu của họ. Năm 1565, Andrés de Urdaneta tìm ra tuyến đường về qua Thái Bình Dương, đi lên phía bắc đến vùng gió tây, giúp các thuyền galleon Manila trở nên khả thi.</p>
      <table class="data">
        <tr><th>tàu</th><th>xuất xứ</th><th>công dụng</th></tr>
        ${M.SHIPS.map(s => `<tr><td>${s.name}</td><td>${s.when}</td><td>${s.text}</td></tr>`).join('')}
      </table>
      <p><b>Tàu và súng.</b> <b>Caravel</b> đưa người Bồ Đào Nha đi xuống dọc bờ biển châu Phi; <b>carrack</b> lớn hơn chở hàng hóa và súng đến Ấn Độ; <b>fluyt</b> của Hà Lan, rẻ để đóng và rẻ về nhân sự, chở phần lớn hàng buôn của những năm 1600. Những con tàu trang bị <b>đại bác</b> giúp người châu Âu chiếm ưu thế trên biển, như trong Trận Diu (1509), nơi hạm đội Bồ Đào Nha đánh bại các tàu Mamluk và Gujarat đang tìm cách đuổi họ khỏi Ấn Độ Dương. Trên đất liền, các đế quốc thuốc súng ở châu Á vẫn mạnh hơn nhiều.</p>
      <p>Hình minh họa: ba loại tàu; astrolabe theo dõi Mặt Trời giữa trưa khi một chiếc caravel chạy từ Lisbon đến Mũi Hảo Vọng rồi quay về (vĩ độ của nó, ${red('red')}, trên giấy kẻ ô); kim la bàn giữ hướng bắc.</p>`,
    cam: { target: [ST.tech, 0.6, 0], az: 0, el: 38, dist: 40 }, lit: 'astrolabe', look: { voy: 0, ex: 0, trade: 0 }, scene: 'tech',
    fig: "Tàu và dụng cụ",
  },
  {
    kicker: '4.2', title: "Thám hiểm: nguyên nhân và sự kiện từ năm 1450 đến năm 1750", sub: "các chuyến đi do nhà nước bảo trợ",
    body: `
      <p class="lede">Những chuyến đi mới do nhà nước bảo trợ rời châu Âu vì ba lý do: <b>kinh tế</b> (vàng, gia vị và một đường biển vòng qua các trung gian Venice và Hồi giáo đang kiểm soát việc buôn gia vị), <b>chính trị</b> (sự kình địch giữa các vị vua) và <b>tôn giáo</b> (động lực truyền bá Cơ Đốc giáo, càng gay gắt hơn sau những cuộc chiến dài với người Hồi giáo ở Iberia).</p>
      <p><b>Bồ Đào Nha</b> đi đầu. Hoàng tử Henry “Nhà Hàng hải” bảo trợ các chuyến đi dọc bờ biển châu Phi; các thuyền trưởng Bồ Đào Nha định cư ở Madeira và Azores, buôn vàng và nô lệ, và xây Elmina (${post("Elmina").y}). <b>Bartolomeu Dias</b> vòng qua Mũi Hảo Vọng (${M.VOY[0].y}), và <b>Vasco da Gama</b> đến Calicut ở Ấn Độ (${ev(1498)}). Kỹ thuật và tay nghề hàng hải của Bồ Đào Nha đã dựng nên một <b>đế quốc thương điếm</b> gồm các hải cảng có công sự từ Tây Phi đến vịnh Ba Tư, Ấn Độ và Macau.</p>
      <p><b>Tây Ban Nha</b> đáp lại. Ferdinand và Isabella ủng hộ <b>Christopher Columbus</b>, người đi về phía tây để tìm châu Á và đến vùng Caribe (${ev(1492)}). Hiệp ước Tordesillas (1494) chia thế giới ngoài châu Âu giữa Castile và Bồ Đào Nha. Sau đó Tây Ban Nha bảo trợ chuyến đi vòng quanh thế giới đầu tiên: <b>Ferdinand Magellan</b> dẫn khoảng ${M.MAGELLAN.crew0} người trên ${M.MAGELLAN.ships0} con tàu rời Tây Ban Nha năm 1519, qua eo biển ở mũi cực nam của Nam Mỹ và băng qua Thái Bình Dương; ông bị giết ở Philippines (${M.MAGELLAN.mactan}), và <b>Juan Sebastián Elcano</b> đưa một con tàu cùng ${M.MAGELLAN.crew1} người về nhà năm 1522. Các chuyến đi của Tây Ban Nha qua cả hai đại dương đã khơi dậy sự quan tâm của châu Âu đối với thương mại xuyên đại dương.</p>
      <p><b>Bắc Đại Tây Dương.</b> Ngư dân từ Anh, Pháp và Bồ Đào Nha vượt biển đến các bãi cá tuyết ngoài khơi Newfoundland; <b>John Cabot</b> (1497, cho Anh), Jacques Cartier (1534, cho Pháp) và <b>Henry Hudson</b> (1609, cho Công ty Đông Ấn Hà Lan) tìm kiếm một tuyến đường phía bắc đến châu Á, và những yêu sách của họ dẫn đến việc người Pháp, Anh và Hà Lan định cư vào những năm 1600.</p>
      <p><b>Ở những nơi khác.</b> Các hạm đội lớn của Trịnh Hòa thời Minh đã đi khắp Ấn Độ Dương trong những năm 1405–1433, nhưng nhà Minh đã chấm dứt chúng; không quốc gia châu Á nào sánh được với sự vươn ra đại dương của châu Âu. Ở châu Đại Dương và Polynesia, các mạng lưới trao đổi và liên lạc đường xa của cư dân các đảo phần lớn vẫn không bị xáo trộn trong giai đoạn này, vì người châu Âu hiếm khi đến và ít muốn gì ở đó.</p>
      <table class="data">
        <tr><th>chuyến đi</th><th>cho</th><th>kết quả</th></tr>
        ${M.VOY.map(v => `<tr><td>${v.who}, ${v.years}</td><td>${v.pow}</td><td>${v.what}</td></tr>`).join('')}
      </table>
      <p>Hình minh họa: ${red('red')} các chuyến đi của Bồ Đào Nha, ${blue('blue')} của Tây Ban Nha, màu xám là các cuộc tìm kiếm ở phương bắc.</p>`,
    cam: GLOBE, lit: 'magellan', look: { voy: 1, ex: 0, trade: 0 }, scene: 'voy',
    fig: "Các chuyến thám hiểm",
  },
  {
    kicker: '4.3', title: "Trao đổi Colombo", sub: "cây trồng, động vật, bệnh tật và con người, theo cả hai chiều",
    body: `
      <p class="lede">Cuộc tiếp xúc giữa Đông Bán Cầu và Tây Bán Cầu sau năm 1492 đã khởi động <b>Trao đổi Colombo</b>: sự di chuyển của cây trồng, động vật, bệnh tật và con người giữa hai bán cầu. Nó thay đổi thứ thế giới ăn, nơi con người sống, và cả số người còn sống.</p>
      <table class="data">
        <tr><th></th><th>những gì được chuyển qua</th><th>ở đâu và khi nào (xấp xỉ)</th></tr>
        ${M.EXCH.map(e => `<tr><td>${e.to === 'ow' ? "ra khỏi châu Mỹ" : "vào châu Mỹ"}</td><td>${e.name}</td><td>${e.when}</td></tr>`).join('')}
      </table>
      <p><b>Bệnh tật.</b> Đậu mùa, sởi và cúm, cùng sốt rét và sốt vàng da từ châu Phi, đã giết chết người bản địa châu Mỹ vốn không có miễn dịch. Đậu mùa đến Mexico năm 1520, đi trước và cùng với người Tây Ban Nha. Trên khắp bán cầu, dân số bản địa giảm có lẽ 90 phần trăm trong khoảng một thế kỷ (các ước tính rất khác nhau). Những mất mát ấy làm trống đất cho dân thực dân và thúc đẩy việc tìm kiếm những người lao động khác.</p>
      <p><b>Động vật.</b> Lợn, ngựa và gia súc đến châu Mỹ. Lợn và gia súc chạy hoang trên ruộng của người bản địa; ngựa, lan lên phía bắc sau Cuộc nổi dậy Pueblo năm 1680, đã làm thay đổi cuộc sống trên Đại Bình nguyên của các dân tộc như Comanche và Lakota.</p>
      <p><b>Cây lương thực.</b> <b>Ngô</b>, <b>khoai tây</b> và <b>sắn</b> (cassava, manioc) của châu Mỹ mang đến cho nông dân Á–Âu–Phi những lương thực chính mới mọc được ở nơi lúa mì và lúa gạo kém: khoai tây ở Bắc Âu, sắn và ngô ở Tây và Trung Phi, ngô và <b>khoai lang</b> trên những sườn đồi khô của Trung Quốc. Chế độ ăn tốt hơn giúp dân số tăng; dân số Trung Quốc tăng gần gấp đôi trong thế kỷ mười tám (các ước tính khác nhau). Ớt, cà chua và ca cao đã thay đổi ẩm thực từ Ấn Độ đến Ý.</p>
      <p><b>Cây hàng hóa và con người.</b> Người châu Âu mang cây ăn quả, ngũ cốc và <b>mía</b> của Á–Âu–Phi sang châu Mỹ, và các đồn điền đường ở Brazil và vùng Caribe, rồi thuốc lá, lúa gạo và sau này là cà phê, đã tạo ra nhu cầu về lao động nô lệ châu Phi. Những người châu Phi bị bắt làm nô lệ mang theo thực phẩm và tri thức của riêng họ: <b>lúa gạo</b> và kỹ năng trồng nó, vốn làm nên các đồn điền lúa của Carolina, cùng đậu bắp.</p>
      <p><b>Chính mảnh đất.</b> Đường và chăn thả đã phá rừng và làm đất kiệt màu; cỏ dại và gia súc của Cựu Thế giới lan theo.</p>
      <p>Hình minh họa: ${red('red')} những gì rời châu Mỹ, ${blue('blue')} những gì đến châu Mỹ, mỗi thứ trên đường đi của mình.</p>`,
    cam: GLOBE, lit: 'toworld', look: { voy: 0, ex: 1, trade: 0 }, scene: 'ex',
    fig: "Cuộc trao đổi trên toàn thế giới",
  },
  {
    kicker: '4.4', title: "Sự hình thành các đế quốc hàng hải", sub: "thương điếm, thuộc địa và các quốc gia đặt ra điều kiện",
    body: `
      <p class="lede">Bị thúc đẩy bởi sự kình địch về chính trị, tôn giáo và kinh tế, các quốc gia châu Âu xây dựng các <b>đế quốc hàng hải</b>: Bồ Đào Nha, Tây Ban Nha, Hà Lan, Pháp và Anh. Ở châu Phi và châu Á, chúng chủ yếu là những chuỗi <b>thương điếm</b> và pháo đài ven biển, sinh lợi cho các nhà cai trị và thương nhân có liên quan; ở châu Mỹ, chúng trở thành những đế quốc lãnh thổ.</p>
      <p><b>Người Bồ Đào Nha</b> chiếm các điểm nghẽn của thương mại Ấn Độ Dương dưới thời Afonso de Albuquerque: Goa (${post("Goa").y}), Malacca (${post("Malacca").y}) và Hormuz (${post("Hormuz").y}). Họ bắt các tàu châu Á phải mua giấy thông hành (<i>cartaz</i>) và nộp thuế, rồi chở hồ tiêu và gia vị về nước vòng qua Mũi Hảo Vọng. <b>Tây Ban Nha</b> lập Manila (${post('Manila').y}) làm cảng của mình để buôn bán với châu Á.</p>
      <p>Công ty Đông Ấn <b>Hà Lan</b> (VOC) tiếp quản phần lớn mạng lưới của Bồ Đào Nha: Batavia trên đảo Java (${post("Batavia").y}) trở thành thủ phủ của công ty; công ty chiếm các đảo gia vị (tại quần đảo Banda năm 1621, họ giết, bắt làm nô lệ hoặc đuổi đi phần lớn dân cư để kiểm soát nhục đậu khấu), chiếm Malacca (${post("Malacca").end}) và bờ biển Ceylon, và lập khu định cư ở Mũi Hảo Vọng (${post("Cape Town").y}). Công ty Đông Ấn <b>Anh</b> buôn bán tại Surat (${post("Surat").y}), Madras (${post("Madras").y}), Bombay (${post("Bombay").y}) và Calcutta (${post("Calcutta").y}) với sự cho phép của các hoàng đế Mughal, những người mạnh hơn nhiều trên đất liền; <b>người Pháp</b> lập Pondicherry (${post("Pondicherry").y}).</p>
      <p><b>Các quốc gia châu Á đặt ra giới hạn.</b> Một số nước tìm cách hạn chế những tác động kinh tế và văn hóa gây xáo trộn của thương mại do châu Âu thống trị. <b>Nhật Bản</b> thời Tokugawa cấm Cơ Đốc giáo (${M.JAPAN.christianBan}), ban hành các sắc lệnh tỏa quốc (${M.JAPAN.edicts.join('–')}), trục xuất người Bồ Đào Nha (${M.JAPAN.portugueseOut}) và giam người Hà Lan trên đảo Dejima ở Nagasaki (${M.JAPAN.dejima}). <b>Trung Quốc thời Minh và Thanh</b> hạn chế thương mại hàng hải, nhà Minh nới lỏng lệnh cấm biển năm ${M.CHINA.haijinLifted}; nhà Thanh mở lại các cảng năm ${M.CHINA.kangxiOpen} và sau đó giới hạn người châu Âu ở Quảng Châu (${M.CHINA.canton}).</p>
      <p><b>Các quốc gia châu Phi lớn mạnh.</b> Buôn bán với người châu Âu đã củng cố một số quốc gia châu Phi. Các vua của <b>Vương quốc Kongo</b> trở thành người Công giáo và buôn bán với Bồ Đào Nha (dù năm 1526 Afonso I phàn nàn với Lisbon rằng bọn buôn nô lệ đang bắt chính dân của ông); <b>Asante</b>, được lập nên khoảng năm ${M.STATES[1].d0}, trở nên hùng mạnh nhờ đổi vàng và tù binh lấy súng. Người châu Âu ở lại ven biển; người châu Phi kiểm soát vùng nội địa và nguồn cung tù binh.</p>
      <p><b>Châu Mỹ.</b> Tây Ban Nha và Bồ Đào Nha cai trị từ Mexico đến Chile và ở Brazil; người Pháp xây dựng một đế quốc buôn bán lông thú dọc sông St. Lawrence; người Hà Lan lập Tân Hà Lan (mất vào tay Anh, 1664) và các cảng ở vùng Caribe; người Anh định cư ở bờ biển Đại Tây Dương từ Jamestown (1607) và các đảo đường như Barbados và Jamaica.</p>
      <p>Hình minh họa: các thương điếm mọc lên theo năm, ${red('red')} Bồ Đào Nha và Tây Ban Nha, ${blue('blue')} Hà Lan, Anh và Pháp; những thương điếm đổi chủ thì lún xuống. Màu xám: Kongo, Asante, Nhật Bản và Trung Quốc.</p>`,
    cam: { target: [ST.posts + 0.4, 0, 0.6], az: 0, el: 62, dist: 74 }, lit: 'ptposts', look: { voy: 0, ex: 0, trade: 0 }, scene: 'posts',
    fig: "Các thương điếm, 1480–1750",
  },
  {
    kicker: '4.5', title: "Các đế quốc hàng hải được duy trì và phát triển", sub: "chủ nghĩa trọng thương, các công ty, bạc và buôn bán nô lệ",
    body: `
      <p class="lede">Các nhà cai trị châu Âu điều hành đế quốc hàng hải của mình theo tư tưởng <b>trọng thương</b>, tài trợ chúng qua các <b>công ty cổ phần</b>, và lấp đầy chúng bằng lao động cưỡng bức. Kết quả là nền kinh tế thực sự toàn cầu đầu tiên, được gắn kết bởi bạc châu Mỹ và việc buôn bán nô lệ qua Đại Tây Dương.</p>
      <p><b>Chủ nghĩa trọng thương</b> cho rằng sức mạnh của một quốc gia dựa trên kho vàng và bạc của nó, nên quốc gia phải xuất khẩu nhiều hơn nhập khẩu, còn thuộc địa phải cung cấp nguyên liệu và mua hàng chế tạo của chính quốc. Thomas Mun, một giám đốc của Công ty Đông Ấn Anh, nêu quy tắc này là “mỗi năm bán cho người nước ngoài nhiều hơn giá trị chúng ta tiêu thụ hàng của họ” (<i>England’s Treasure by Foreign Trade</i>, xuất bản 1664). Các quốc gia hậu thuẫn nó bằng các đạo luật như Đạo luật Hàng hải của Anh (từ 1651).</p>
      <table class="data">
        <tr><th>công ty</th><th>được cấp hiến chương</th></tr>
        ${M.COMPANIES.map(c => `<tr><td>${c.name}</td><td>${c.date}</td></tr>`).join('')}
      </table>
      <p><b>Các công ty cổ phần</b> gom tiền của nhiều nhà đầu tư và chia sẻ rủi ro của những chuyến đi dài. <b>VOC</b> huy động khoảng ${co('voc').capital}; cổ phiếu của nó được giao dịch ở Amsterdam; và nhà nước Hà Lan cho phép nó gây chiến và ký hiệp ước, xây pháo đài và cai trị. Các nhà cai trị dùng những công ty như vậy để cạnh tranh với nhau trong thương mại toàn cầu.</p>
      <p><b>Bạc.</b> Các mỏ của Tây Ban Nha tại Potosí (${M.SILVER_FACTS.potosi}) và Zacatecas (${M.SILVER_FACTS.zacatecas}) sản xuất ${M.SILVER_FACTS.americasShare} lượng bạc của thế giới từ năm 1500 đến 1800 (các ước tính khác nhau). Bạc đi về phía đông đến Seville trên các hạm đội chở bạc, và đi về phía tây trên các <b>thuyền galleon Manila</b> (${M.ROUTES[0].years}) để mua tơ lụa và đồ sứ Trung Quốc. Nhu cầu của Trung Quốc thời Minh là khổng lồ, vì cải cách Nhất điều tiên pháp (khoảng ${M.SILVER_FACTS.singleWhip}) đòi phải nộp thuế bằng bạc; phần lớn bạc của thế giới đã chảy về đó. Ở Tây Ban Nha, dòng bạc ồ ạt làm lạm phát gia tăng.</p>
      <p><b>Hệ thống Đại Tây Dương</b> chuyển hàng hóa, của cải và những người lao động tự do lẫn không tự do, đồng thời trộn lẫn các dân tộc và nền văn hóa châu Phi, châu Mỹ và châu Âu. Cốt lõi của nó là <b>đồn điền</b>: đường, rồi thuốc lá, lúa gạo và bông. Hàng hóa châu Âu được đưa đến Tây Phi để đổi lấy tù binh; <b>Hành trình Trung gian (Middle Passage)</b> chở những người bị bắt sang châu Mỹ; đường, rượu rum và thuốc lá được đưa về châu Âu. Các tàu của Bồ Đào Nha và Brazil chở nhiều nhất: ${n(M.FLAGS[0][1])} trong số ${n(M.EMBARKED_ALL)} người bị đưa lên tàu, 1501–1875 (ước tính của SlaveVoyages).</p>
      <table class="data">
        <tr><th>hệ thống lao động</th><th>ở đâu</th><th>ai</th></tr>
        ${M.LABOR.map(l => `<tr><td>${l.name}</td><td>${l.where}</td><td>${l.who}</td></tr>`).join('')}
      </table>
      <p>Nhu cầu lao động tăng cùng với nền kinh tế đồn điền và hầm mỏ. Người Tây Ban Nha chuyển hóa <b>mit’a</b> của người Inca; khi dân số bản địa giảm, dân thực dân chuyển sang <b>chế độ nô lệ tài sản (chattel slavery)</b> đối với người châu Phi, một địa vị vĩnh viễn và được thừa kế, khác với hầu hết các hình thức nô lệ trước đó ở châu Phi và nơi khác. Sự pha trộn ấy sinh ra những nền văn hóa mới: các ngôn ngữ creole, Cơ Đốc giáo hòa trộn với tín ngưỡng châu Phi và bản địa, sự sùng bái Đức Mẹ Guadalupe.</p>
      <p>Hình minh họa: ${red('red')} các tuyến đường bạc (thuyền galleon và hạm đội chở bạc, với những thỏi bạc tiếp tục đến Trung Quốc), ${blue('blue')} các tuyến buôn bán nô lệ, màu xám là một tàu VOC trên tuyến Mũi Hảo Vọng.</p>`,
    cam: GLOBE, lit: 'galleon', look: { voy: 0, ex: 0, trade: 1 }, scene: 'trade',
    fig: "Các tuyến đường của một nền kinh tế toàn cầu",
  },
  {
    kicker: '4.6', title: "Những thách thức bên trong và bên ngoài đối với quyền lực nhà nước từ năm 1450 đến năm 1750", sub: "các cuộc nổi dậy, kháng cự và kình địch",
    body: `
      <p class="lede">Khi các quốc gia mở rộng và tập quyền, họ gặp sự kháng cự từ bên trong, từ giới tinh hoa địa phương, nông dân, người Cossack, người bản địa và người bị nô dịch, và phải đánh với các đối thủ bên ngoài, thường vì tôn giáo, đất đai và thương mại.</p>
      <table class="data">
        <tr><th>thách thức</th><th>năm</th><th>chống lại</th></tr>
        ${M.REVOLTS.map(r => `<tr><td>${r.name}</td><td>${r.a}–${r.b}</td><td>${r.against}</td></tr>`).join('')}
      </table>
      <p><b>Giới tinh hoa và nông dân.</b> Ở Pháp, giới quý tộc và Nghị viện Paris nổi dậy chống thuế khóa và sự tập quyền của vương quyền trong cuộc <b>Fronde</b> (1648–1653); vua Louis XIV còn trẻ không bao giờ quên chuyện này và đã thuần hóa giới quý tộc tại Versailles. Ở Nga, người Cossack <b>Stenka Razin</b> dẫn người Cossack và nông dân ngược sông Volga (1670–1671); ở Ukraine, người Cossack của <b>Bohdan Khmelnytsky</b> tách khỏi Ba Lan–Lithuania (1648). Ở Trung Quốc, người nổi dậy <b>Lý Tự Thành</b> chiếm Bắc Kinh năm 1644, và người Mãn Châu theo sau đã lập nên nhà Thanh. Ở Ấn Độ, người <b>Maratha</b> dưới thời Shivaji lập nên một quốc gia và đánh nhau với người Mughal hàng chục năm.</p>
      <p><b>Chống lại ách thống trị thực dân.</b> <b>Nữ vương Nzinga</b> của Ndongo và Matamba chống lại người Bồ Đào Nha ở Angola trong khoảng bốn mươi năm, bằng chiến tranh và bằng liên minh (với người Hà Lan, 1641–1648). Ở New England, <b>Chiến tranh của Metacom</b> (1675–1676) là cuộc chiến tàn phá nhất của thời kỳ thuộc địa ở đó. Ở New Mexico, <b>Cuộc nổi dậy Pueblo</b> (1680), do Popé lãnh đạo, đã đánh đuổi người Tây Ban Nha trong mười hai năm. Những người bị nô dịch trốn thoát để lập nên các cộng đồng <b>maroon</b>: <b>Palmares</b> ở Brazil trụ vững gần hết những năm 1600, và người Maroon ở Jamaica giành được một hiệp ước năm 1739.</p>
      <p><b>Sự kình địch giữa các quốc gia.</b> Người Ottoman theo dòng Sunni và người Safavid theo dòng Shia đánh nhau hơn một thế kỷ, từ <b>Chaldiran</b> (1514) đến Hiệp ước Zuhab (1639); người Mughal và người Safavid tranh nhau Kandahar. <b>Toyotomi Hideyoshi</b> của Nhật Bản xâm lược Triều Tiên (1592–1598) và bị Triều Tiên cùng nhà Minh đánh đuổi. Ở châu Âu, <b>Chiến tranh Ba mươi năm</b> (1618–1648) và các cuộc chiến Anh–Hà Lan nổ ra vì tôn giáo, quyền lực và thương mại; người Hà Lan đánh người Bồ Đào Nha để giành các thương điếm của họ khắp thế giới.</p>
      <p>Hình minh họa: các năm ${M.CHAL.from}–${M.CHAL.to}, ${red('red')} các cuộc nổi dậy và kháng cự ở phía trên đường kẻ, ${blue('blue')} các cuộc chiến giữa các quốc gia ở phía dưới, mỗi thứ được vẽ ra khi năm tháng chạm tới nó.</p>`,
    cam: { target: [ST.chal - 0.8, 5.6, 0], az: 0, el: 6, dist: 64 }, lit: 'revolts', look: { voy: 0, ex: 0, trade: 0 }, scene: 'chal',
    fig: "Những thách thức đối với quyền lực nhà nước",
  },
  {
    kicker: '4.7', title: "Sự thay đổi của các thứ bậc xã hội từ năm 1450 đến năm 1750", sub: "thiểu số cai trị, thần dân hữu ích, những thứ bậc mới",
    body: `
      <p class="lede">Nhiều quốc gia cai trị các dân tộc khác tôn giáo và sắc tộc. Họ tận dụng những đóng góp kinh tế của các nhóm này trong khi hạn chế khả năng thách thức quyền lực của nhà nước, và những thứ bậc mới hình thành ở các thuộc địa và ở châu Phi.</p>
      <table class="data">
        <tr><th>quốc gia</th><th>giới cai trị</th><th>được dùng nhưng bị kìm giữ</th><th>số đông</th></tr>
        ${M.PYRAMIDS.map(p => `<tr><td>${p.name}</td><td>${p.tiers[2].name}</td><td>${p.tiers[1].name}</td><td>${p.tiers[0].name}</td></tr>`).join('')}
      </table>
      <p><b>Trung Quốc thời Thanh.</b> Người Mãn Châu là một thiểu số nhỏ, chiếm ${M.MANCHU.share} dân số (các ước tính khác nhau). Họ giữ khoa thi Nho giáo và các quan lại người Hán, nhưng ghép người Mãn với người Hán ở các vị trí cao nhất của chính quyền, giữ các đội quân kỳ binh là người Mãn, và buộc đàn ông Hán phải để bím tóc kiểu Mãn, kẻ nào không theo thì bị tử hình.</p>
      <p><b>Đế quốc Ottoman.</b> Thần dân Cơ Đốc giáo và Do Thái được tổ chức thành các cộng đồng tôn giáo (về sau gọi là <b>millet</b>) tự điều hành luật lệ và việc thờ phụng của mình và nộp thuế <i>jizya</i>; người Do Thái bị trục xuất khỏi Tây Ban Nha năm 1492 được chào đón, và các thương nhân và chủ ngân hàng Hy Lạp, Armenia và Do Thái thịnh vượng. Qua <b>devshirme</b>, nhà nước bắt các cậu bé Cơ Đốc giáo, cải đạo và huấn luyện họ thành lính janissary và quan chức chỉ trung thành với sultan.</p>
      <p><b>Người Mughal.</b> Akbar bãi bỏ thuế <i>jizya</i> đánh vào người không theo Hồi giáo (1564) và đưa các quý tộc Rajput theo Ấn Độ giáo vào phục vụ mình; Aurangzeb áp lại thuế này (1679), gây ra sự kháng cự.</p>
      <p><b>Nga và châu Âu.</b> Nước Nga trói buộc nông dân vào đất đai thành <b>nông nô</b> (bộ luật năm 1649) và trói buộc quý tộc vào việc phục vụ nhà nước. Ở Tây Âu, giới <b>địa chủ nhỏ (gentry)</b> và thương nhân thành thị trở nên giàu có và quyền lực hơn khi thương mại phát triển.</p>
      <p><b>Các thuộc địa.</b> Châu Mỹ thuộc Tây Ban Nha xếp hạng con người theo nơi sinh và dòng dõi (hệ thống <b>casta</b>): <b>peninsulare</b> sinh ở Tây Ban Nha nắm các chức vụ cao nhất; <b>criollo</b>, người Tây Ban Nha sinh ở châu Mỹ, thường giàu có nhưng phần lớn bị giữ ở dưới họ; rồi đến những người lai (mestizo, mulatto), người bản địa và người bị nô dịch.</p>
      <p><b>Châu Phi.</b> Việc buôn bán nô lệ bắt nhiều đàn ông hơn phụ nữ (khoảng hai trong số ba người bị bắt là nam; các ước tính khác nhau), khiến một số vùng Tây và Trung Phi có nhiều phụ nữ hơn đàn ông, làm thay đổi gia đình và công việc; và nó làm giàu cho các quốc gia và thương nhân bán tù binh.</p>
      <p>Hình minh họa: mỗi quốc gia là một kim tự tháp bậc thang, ${red('red')} giới cai trị, ${blue('blue')} nhóm được dùng nhưng bị kìm giữ, màu giấy là số đông. Một người ở tầng giữa cứ liên tục với tay lên đỉnh.</p>`,
    cam: { target: [ST.hier, 1.0, 0.3], az: 0, el: 22, dist: 52 }, lit: 'qing', look: { voy: 0, ex: 0, trade: 0 }, scene: 'hier',
    fig: "Ba thứ bậc",
  },
  {
    kicker: '4.8', title: "Tính liên tục và thay đổi từ năm 1450 đến năm 1750", sub: "những gì các đại dương đã thay đổi, và những gì chúng không thay đổi",
    body: `
      <p class="lede">Tính liên tục và thay đổi theo thời gian nghĩa là nói rõ điều gì giữ nguyên, điều gì thay đổi, và vì sao. Giữa năm 1450 và 1750, các đại dương nối thế giới lại theo cách chưa từng có, trong khi trên đất liền phần lớn mọi thứ vẫn diễn ra như trước.</p>
      <table class="data">
        <tr><th></th><th>thay đổi</th><th>liên tục</th></tr>
        <tr><td>thương mại</td><td>một mạng lưới toàn cầu xuyên đại dương, được nối bằng bạc châu Mỹ; các công ty cổ phần</td><td>các tuyến buôn bán Ấn Độ Dương, Con đường Tơ lụa và xuyên Sahara vẫn tiếp diễn; hàng châu Á vẫn được ưa chuộng nhất</td></tr>
        <tr><td>đế quốc</td><td>các đế quốc hàng hải mới gồm thương điếm và thuộc địa</td><td>các đế quốc lục địa lớn vẫn là những quốc gia mạnh nhất trên đất liền</td></tr>
        <tr><td>lao động</td><td>việc buôn bán nô lệ qua Đại Tây Dương tăng lên đến hàng triệu người; chế độ nô lệ tài sản dựa trên chủng tộc</td><td>lao động cưỡng bức (chế độ nông nô, lao động cống nạp, chế độ nô lệ) đã có từ lâu</td></tr>
        <tr><td>con người và lương thực</td><td>Trao đổi Colombo: dân số bản địa sụp đổ; các cây trồng mới nuôi sống Á–Âu–Phi</td><td>hầu hết mọi người ở khắp nơi vẫn làm nông</td></tr>
        <tr><td>tín ngưỡng</td><td>Cơ Đốc giáo lan sang châu Mỹ và một phần châu Á, châu Phi</td><td>sự hỗn dung tôn giáo: các tín ngưỡng cũ hòa vào</td></tr>
      </table>
      <table class="data">
        <tr><th>năm</th><th>người châu Phi bị đưa lên tàu làm nô lệ</th></tr>
        ${Q.map(([a, b, k]) => `<tr><td>${a}–${b}</td><td>${n(k)}</td></tr>`).join('')}
        <tr><td>1501–1750</td><td>${n(M.EMBARKED_SUM)}</td></tr>
      </table>
      <p>(Ước tính của SlaveVoyages.) Phần tư thế kỷ 1726–1750 chứng kiến số người bị bắt đi nhiều gấp khoảng ${RATIO} lần so với giai đoạn 1501–1525; tổng cộng, khoảng ${n(M.EMBARKED_ALL)} người đã bị đưa lên tàu đến năm 1875.</p>
      <p><b>Vì sao có thay đổi?</b> Công nghệ mới và sự kình địch giữa các quốc gia đã đưa người châu Âu vượt đại dương; Trao đổi Colombo làm châu Mỹ vắng người và lấp đầy nó bằng các cây hàng hóa; chủ nghĩa trọng thương và tài chính cổ phần tổ chức nên thương mại. <b>Vì sao có liên tục?</b> Ở châu Á và châu Phi, người châu Âu gặp những quốc gia đủ mạnh để giữ họ ở ven biển, và phần lớn dân thế giới sống bằng nghề nông, dưới những nhà cai trị có quyền lực dựa trên đất đai.</p>
      <p>Hình minh họa: ${red('red')} việc buôn bán nô lệ theo từng phần tư thế kỷ; dưới đường kẻ là vòng đời của các quốc gia, màu xám là các đế quốc lục địa (liên tục), ${blue('blue')} đế quốc hàng hải và các công ty (thay đổi).</p>`,
    cam: { target: [ST.cc, 6.0, 0], az: 0, el: 6, dist: 76 }, lit: 'embarked', look: { voy: 0, ex: 0, trade: 0 }, scene: 'cc',
    fig: "Điều gì đã thay đổi, điều gì còn lại",
  },
];

const ruleFacts = h => s => { const y = M.coverYear(s.c), r = M.RULE.filter(x => M.HUE[x.pow] === h && x.d0 <= y && x.d0 > 1450).map(x => x.name); return [['year', `${Math.round(y)}`], ['latest', r.length ? r[r.length - 1] : '—']]; };
const voyFact = v => () => [['for', v.pow], ['when', v.years], ['what', v.what]];
const routeFact = k => s => [['now', M.legOf(k, s.c)]];
const postFact = pows => s => { const y = M.postYear(s.c); return [['year', `${Math.round(y)}`], ["thương điếm nắm giữ", `${M.postsHeld(y, pows)}`]]; };

export const PLATES = {
  iberia: { text: "Các thương điếm của Bồ Đào Nha từ Elmina đến Macau và thuộc địa của nước này ở Brazil; đế quốc Tây Ban Nha ở châu Mỹ và Philippines. Các vùng và niên đại chỉ mang tính xấp xỉ.", facts: ruleFacts('red') },
  north: { text: "Hà Lan, Anh và Pháp: đến muộn ở châu Mỹ và châu Á, từ năm 1600 họ xây dựng thuộc địa và thương điếm của các công ty, thường bằng cách chiếm của Bồ Đào Nha.", facts: ruleFacts('blue') },
  land: { text: "Các đế quốc lục địa: Ottoman, Ba Tư thời Safavid, Mughal, Trung Quốc thời Minh và Thanh, Nhật Bản thời Tokugawa, và Nga, nước đã băng qua Siberia đến Thái Bình Dương vào năm 1647.", facts: ruleFacts('dark') },
  hubs: { text: "Các trung tâm của nền kinh tế thế giới mới: pháo đài, thương điếm và kinh đô, mỗi nơi mọc lên vào năm được lập hoặc bị chiếm.", facts: () => M.HUBS.slice(0, 5).map(h => [h.name, `${h.y}`]) },
  ...Object.fromEntries(M.VOY.map(v => [v.key, { text: `${v.who}, cho ${v.pow}, ${v.years}: ${v.what}.`, facts: voyFact(v) }])),
  toworld: { text: "Cây trồng châu Mỹ được đưa đến châu Âu, châu Phi và châu Á: những lương thực chính mọc được ở nơi lúa mì và lúa gạo kém, và nuôi sống dân số ngày càng tăng.", facts: s => { const e = M.exNow(s.c); return [['crossing', e && e.to === 'ow' ? e.name : '—'], ['staples', "khoai tây, ngô, sắn, khoai lang"]]; } },
  toamericas: { text: "Bệnh tật, gia súc và cây trồng của Cựu Thế giới được đưa đến châu Mỹ, cùng cây trồng và kiến thức của châu Phi do những người bị nô dịch mang theo.", facts: s => { const e = M.exNow(s.c); return [['crossing', e && e.to === 'am' ? e.name : '—'], ['deadliest', "đậu mùa, sởi"]]; } },
  galleon: { text: "Thuyền galleon Manila: một hoặc hai lần mỗi năm từ Acapulco đến Manila chở bạc, quay về với tơ lụa và đồ sứ mua từ thương nhân Trung Quốc.", facts: routeFact('galleon') },
  fleet: { text: "Các hạm đội chở bạc của Tây Ban Nha: bạc từ Veracruz (và, qua Panama, từ Peru) đến Seville, trở về qua Havana và dòng hải lưu Gulf Stream.", facts: routeFact('fleet') },
  triangle: { text: "“Tam giác” Đại Tây Dương: hàng hóa đến Tây Phi, người châu Phi bị bắt làm nô lệ băng qua Hành trình Trung gian (Middle Passage), hàng hóa đồn điền về châu Âu.", facts: routeFact('triangle') },
  southatl: { text: "Tuyến Nam Đại Tây Dương: thương nhân Brazil buôn bán trực tiếp với Angola, một trong những dòng chảy lớn nhất của việc buôn bán nô lệ.", facts: routeFact('southatl') },
  voc: { text: "Một tàu VOC: từ Amsterdam đến Batavia qua Mũi Hảo Vọng, đi ra với bạc và về nhà với gia vị và hàng dệt.", facts: routeFact('voc') },
  silver: { text: "Bạc từ Potosí và Mexico: về phía đông đến Seville, về phía tây đến Manila, rồi đến Trung Quốc, nơi thuế được nộp bằng bạc.", facts: () => [["Potosí", `${M.SILVER_FACTS.potosi}`], ["Nhất điều tiên pháp", `about ${M.SILVER_FACTS.singleWhip}`]] },
  caravel: { text: `Caravel: ${M.SHIPS[0].text}. Người Bồ Đào Nha đã thám hiểm bờ biển châu Phi bằng loại tàu này.`, facts: () => [['sails', "lateen (hình tam giác)"], ['used', M.SHIPS[0].when]] },
  carrack: { text: `Carrack: ${M.SHIPS[1].text}. Các tàu của da Gama và các hạm đội Ấn Độ của Bồ Đào Nha đều là carrack.`, facts: () => [['sails', "buồm vuông, với một buồm lateen ở phía sau"], ['used', M.SHIPS[1].when]] },
  fluyt: { text: `Fluyt: ${M.SHIPS[2].text}. Nó chở hàng buôn của Hà Lan trong những năm 1600.`, facts: () => [['built', M.SHIPS[2].when], ['crew', "nhỏ so với lượng hàng chở"]] },
  astrolabe: { text: "Astrolabe của thủy thủ: treo nó lên, xoay thanh ngắm hướng về Mặt Trời giữa trưa, đọc độ cao. Vào ngày phân, vĩ độ = 90° − độ cao đó.", facts: s => { const l = M.techLat(s.c); return [['latitude', M.latText(l)], ["Mặt Trời giữa trưa", `${M.sunAlt(l).toFixed(1)}°`]]; } },
  compass: { text: "La bàn từ, một phát minh của Trung Quốc: một kim nhiễm từ chỉ hướng bắc, trong mọi thời tiết.", facts: () => [['from', M.ORIGINS[0].from]] },
  latitude: { text: "Vĩ độ của chiếc caravel, từ Lisbon đến Mũi Hảo Vọng rồi quay về.", facts: s => [['latitude', M.latText(M.techLat(s.c))]] },
  ptposts: { text: "Các thương điếm của Bồ Đào Nha và Tây Ban Nha: pháo đài tại các điểm nghẽn của thương mại châu Á, và Manila cho các thuyền galleon. Những nơi bị người khác chiếm thì lún xuống.", facts: postFact(['pt', 'es']) },
  nlposts: { text: "Các thương điếm của các công ty: người Hà Lan từ 1605, người Anh từ 1613, người Pháp từ 1674.", facts: postFact(['nl', 'en', 'fr']) },
  fleets: { text: "Carreira da Índia của Bồ Đào Nha (Lisbon đến Goa) và một tàu VOC đến Batavia, cả hai đều vòng qua Mũi Hảo Vọng.", facts: () => [['Lisbon–Goa', "khoảng sáu tháng mỗi chiều"], ['VOC', 'Amsterdam–Batavia']] },
  ...Object.fromEntries(M.STATES.map(st => [st.key, { text: `${st.name}: ${st.sub}.`, facts: () => st.key === 'japan' ? [['edicts', M.JAPAN.edicts.join('–')], ["Người Hà Lan ở Dejima", `${M.JAPAN.dejima}`]] : st.key === 'china' ? [["nới lệnh cấm biển", `${M.CHINA.haijinLifted}`], ["Các cảng nhà Thanh mở cửa", `${M.CHINA.kangxiOpen}`]] : [['from', st.d0 > 1450 ? `about ${st.d0}` : "trước 1450"]] }])),
  revolts: { text: "Các cuộc nổi dậy và kháng cự trong nội bộ các quốc gia và chống lại ách thống trị thực dân, 1450–1750.", facts: s => { const y = M.chalYear(s.c), on = M.chalNow(y).filter(e => M.REVOLTS.includes(e)); return [['year', `${Math.round(y)}`], ['now', on.length ? on.map(e => e.name).join(', ') : '—']]; } },
  wars: { text: "Các cuộc chiến giữa các quốc gia: sự kình địch Ottoman–Safavid, Chiến tranh Imjin, các cuộc chiến tôn giáo và thương mại của châu Âu.", facts: s => { const y = M.chalYear(s.c), on = M.chalNow(y).filter(e => M.WARS.includes(e)); return [['year', `${Math.round(y)}`], ['now', on.length ? on.map(e => e.name).join(', ') : '—']]; } },
  ...Object.fromEntries(M.PYRAMIDS.map(p => [p.key, { text: `${p.name}: ${p.tiers.slice().reverse().map(t => t.name).join('; ')}.`, facts: () => p.tiers.slice().reverse().map((t, i) => [['rulers', "được dùng, bị kìm giữ", "số đông"][i], t.short]) }])),
  embarked: { text: "Người châu Phi bị đưa lên tàu làm nô lệ sang châu Mỹ, theo từng phần tư thế kỷ (ước tính của SlaveVoyages).", facts: s => { const r = M.embarkedIn(M.ccYear(s.c)); return [['1501–1750', n(M.EMBARKED_SUM)], ['now', r ? `${r[0]}–${r[1]}: ${n(r[2])}` : '—']]; } },
  landrows: { text: "Các đế quốc lục địa: hầu hết được lập trước hoặc vào đầu giai đoạn này và tồn tại lâu hơn nó.", facts: () => M.DYNASTIES.filter(d => d.kind === 'land').map(d => [d.name, `${d.a}–${d.b}`]) },
  searows: { text: "Đế quốc hàng hải và các công ty: mới xuất hiện trong giai đoạn này.", facts: () => M.DYNASTIES.filter(d => d.kind === 'sea').map(d => [d.name, `${d.a}–${d.b}`]) },
};
