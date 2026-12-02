// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const ev = s => M.EVENTS.find(e => e.short === s).y;
const n = x => x.toLocaleString('en-US');
const Z = M.ZHENG, MF = M.MON_FACTS;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;

export const PAGES = [
  {
    kicker: "Chương 2", title: "Các mạng lưới trao đổi", sub: "c. 1200–1450",
    body: `
      <p class="lede">Từ khoảng ${M.PERIOD.from} đến ${M.PERIOD.to}, ba mạng lưới lớn đã chuyên chở hàng hóa, con người và ý tưởng nhiều hơn và xa hơn bao giờ hết: <b>Con đường Tơ lụa</b> trên bộ qua Trung Á, các tuyến đường biển của <b>Ấn Độ Dương</b>, và các tuyến đường lạc đà qua <b>Sahara</b>. Trong một thế kỷ, Đế quốc Mông Cổ hợp nhất phần lớn Á–Âu dưới một sự cai trị.</p>
      <p>Chương này có ba ý lớn. Thứ nhất, <b>công nghệ vận tải và tập quán thương mại được cải tiến</b> (caravanserai, tín dụng và tiền giấy, la bàn và tàu lớn hơn, yên lạc đà) làm tăng khối lượng buôn bán và mở rộng tầm với của nó, còn <b>sự mở rộng của các đế quốc</b>, nhất là Mông Cổ, làm cho nó an toàn hơn. Thứ hai, thương mại có <b>hệ quả</b>: các quốc gia giàu lên nhờ nó, thương nhân định cư ở các cảng nước ngoài, và tôn giáo, công nghệ, cây trồng và bệnh tật đi theo hàng hóa. Thứ ba, các mạng lưới có thể được <b>so sánh</b>: chúng chuyên chở gì, bằng cách nào, và ai được lợi.</p>
      <p>Phần lớn những gì được chuyên chở là <b>hàng xa xỉ</b>, nhẹ và đắt giá đủ để bù cho một hành trình dài: tơ lụa và vải bông, đồ sứ, gia vị, kim loại quý và đá quý, và những người bị bắt làm nô lệ. Rất ít thương nhân đi hết một tuyến; hàng hóa chuyển từ tay này sang tay khác, từ chợ này sang chợ khác.</p>
      <p>Hình minh họa là châu Phi–Âu–Á với ba mạng lưới trên đó: ${red('red')} Con đường Tơ lụa, ${blue('blue')} Ấn Độ Dương, màu xám là các tuyến xuyên Sahara. Đoàn lạc đà và tàu thuyền đi và về dọc mỗi tuyến; hàng đỏ trên lưng lạc đà là đang đi về phía tây hoặc phía bắc (tơ lụa, vàng), hàng xanh lam đi về phía đông hoặc phía nam (bạc, muối).</p>
      <table class="data">
        <tr><th>chủ đề</th><th></th></tr>
        <tr><td>2.1</td><td>Con đường Tơ lụa</td></tr>
        <tr><td>2.2</td><td>Đế quốc Mông Cổ và sự hình thành thế giới hiện đại</td></tr>
        <tr><td>2.3</td><td>Trao đổi ở Ấn Độ Dương</td></tr>
        <tr><td>2.4</td><td>Các tuyến thương mại xuyên Sahara</td></tr>
        <tr><td>2.5</td><td>Hệ quả văn hóa của sự kết nối</td></tr>
        <tr><td>2.6</td><td>Hệ quả môi trường của sự kết nối</td></tr>
        <tr><td>2.7</td><td>So sánh trao đổi kinh tế</td></tr>
      </table>
      <p>Chương 2 chiếm khoảng 8–10% đề thi AP.</p>`,
    cam: { target: camAt('net', 65, 13), az: 0, el: 64, dist: 86 }, lit: 'ocean', look: { silk: 0, trav: 0 }, scene: 'net',
    fig: "Ba mạng lưới, c. 1200–1450",
  },
  {
    kicker: '2.1', title: "Con đường Tơ lụa", sub: "đoàn lạc đà qua Trung Á",
    body: `
      <p class="lede">Con đường Tơ lụa không phải một con đường mà là một mạng lưới các tuyến đường của đoàn lạc đà nối Trung Quốc, Trung Á, Ba Tư và Địa Trung Hải. Sau năm 1200, nó chuyên chở nhiều hơn bao giờ hết, vì <b>tập quán thương mại và công nghệ vận tải được cải tiến</b> và vì <b>nhu cầu về hàng xa xỉ</b> tăng lên khắp châu Phi–Âu–Á.</p>
      <p><b>Công nghệ và tập quán.</b> <b>Caravanserai</b>, những quán trọ có tường bao cách nhau chừng một ngày đường (${M.SERAI.km} km), cho các đoàn lạc đà nước, thức ăn, chỗ trú và một khu chợ. Lạc đà hai bướu, mang được khoảng ${M.MONEY.camelKg} kg (ước tính khác nhau), vượt qua sa mạc và các đèo. Thương nhân tin vào các <b>hình thức tín dụng</b>: “tiền bay” của Trung Quốc, phiếu gửi tiền từ ${M.MONEY.flying}; <b>hối phiếu</b> và séc (sakk) của thương nhân Hồi giáo, được trả ở thành phố khác; và các <b>nhà ngân hàng</b> Ý. Một <b>nền kinh tế tiền tệ</b> lan rộng: nhà Tống phát hành <b>tiền giấy</b> đầu tiên của nhà nước (từ ${M.MONEY.jiaozi}), và nhà Nguyên Mông Cổ lấy tiền giấy làm tiền tệ từ ${M.MONEY.yuanChao}.</p>
      <p><b>Hàng hóa.</b> Nhu cầu hàng xa xỉ quyết định việc buôn bán. <b>Thợ thủ công và thương nhân Trung Quốc, Ba Tư và Ấn Độ mở rộng sản xuất vải vóc và đồ sứ để xuất khẩu</b>, và sản lượng <b>sắt và thép</b> của nhà Tống tăng lên. Hàng nhẹ mà đắt giá bù được chi phí hành trình; hàng cồng kềnh thì không.</p>
      <table class="data">
        <tr><th>về phía tây</th><th>về phía đông</th></tr>
        <tr><td>${M.SILK_GOODS.west.join(', ')}</td><td>${M.SILK_GOODS.east.join(', ')}</td></tr>
      </table>
      <p><b>Tác động.</b> Thương mại làm cho các <b>thành phố buôn bán</b> giàu lên: những ốc đảo như <b>Kashgar</b>, nơi các tuyến quanh sa mạc Taklamakan gặp nhau, và <b>Samarkand</b> cùng Bukhara ở Trung Á. Khi người Mông Cổ cai trị toàn tuyến, từ những năm 1250 đến những năm 1350, thương nhân đi qua an toàn hơn trước và sau đó, và Con đường Tơ lụa đạt đến đỉnh cao. Tuyến vẽ từ Trường An đến Constantinople dài khoảng ${n(M.SILK_KM)} km; rất ít thương nhân đi hết quãng đường. Thương nhân Ý từ Venice và Genoa gặp các đoàn lạc đà ở Hắc Hải và vùng Levant.</p>
      <p>Hình minh họa đi theo các đoàn lạc đà: ${red('red')} những chuyến hàng về phía tây, ${blue('blue')} về phía đông, qua các caravanserai và các thành phố buôn bán.</p>`,
    cam: { target: camAt('net', 64, 24), az: 0, el: 66, dist: 52 }, lit: 'silk', look: { silk: 1, trav: 0 }, scene: 'silk',
    fig: "Con đường Tơ lụa",
  },
  {
    kicker: '2.2', title: "Đế quốc Mông Cổ và sự hình thành thế giới hiện đại", sub: "chinh phục, rồi kết nối",
    body: `
      <p class="lede">Năm ${MF.chinggis}, một thủ lĩnh Mông Cổ, Temüjin, được tôn là <b>Chinggis (Thành Cát Tư) Hãn</b>. Trong khoảng bảy mươi năm, quân đội của ông và của các người kế vị đã dựng nên đế quốc trên đất liền liền mạch lớn nhất lịch sử, khoảng ${MF.area}, và hợp nhất Trung Quốc, Trung Á, Ba Tư và các công quốc Rus’ dưới sự cai trị của một dòng họ.</p>
      <p><b>Họ chinh phục bằng cách nào.</b> Cung thủ cưỡi ngựa, mỗi người có vài con ngựa, di chuyển nhanh hơn mọi đối thủ. Quân đội được tổ chức thành các đơn vị 10, 100, 1,000 và 10,000, thăng chức theo tài năng, và được nuôi bằng tin tức tình báo về kẻ thù. Các kỹ sư từ Trung Quốc và Ba Tư chế tạo máy công thành. Những thành phố đầu hàng thường được tha; những thành phố chống cự, như Merv, Nishapur và Baghdad, bị phá hủy để răn đe.</p>
      <table class="data">
        <tr><th>năm</th><th>cuộc chinh phục</th></tr>
        <tr><td>1209–1227</td><td>vương quốc Tangut Tây Hạ</td></tr>
        <tr><td>1211–1234</td><td>nhà Kim ở miền bắc Trung Quốc (Trung Đô, tức Bắc Kinh, thất thủ 1215)</td></tr>
        <tr><td>1219–1221</td><td>Khwarazm ở Trung Á (Bukhara và Samarkand, ${ev("Samarkand")})</td></tr>
        <tr><td>1236–1241</td><td>thảo nguyên và các công quốc Rus’ (Kyiv, ${ev("Kyiv")}); đột kích vào Ba Lan và Hungary (${MF.legnica})</td></tr>
        <tr><td>${ev("Baghdad")}</td><td>Baghdad bị Hülegü cướp phá: triều đại caliph Abbasid chấm dứt</td></tr>
        <tr><td>1268–${MF.song}</td><td>Nam Tống, do Hốt Tất Liệt</td></tr>
      </table>
      <p><b>Giới hạn.</b> Quân Mamluk ở Ai Cập đánh bại người Mông Cổ ở <b>Ain Jalut</b> (${ev("Ain Jalut")}); các cuộc xâm lược Nhật Bản (1274 và 1281) bị bão và sự kháng cự phá hỏng; Đại Việt và Vương quốc Hồi giáo Delhi chặn được họ. Sau ${M.MON.split}, một cuộc chiến tranh kế vị chia đế quốc thành bốn <b>hãn quốc</b>:</p>
      <table class="data">
        <tr><th>hãn quốc</th><th>cai trị</th><th>kết thúc</th></tr>
        ${M.KHANATES.map(k => `<tr><td>${k.name}</td><td>${k.ruled}</td><td>${k.end}</td></tr>`).join('')}
      </table>
      <p><b>Sự hình thành thế giới hiện đại.</b> Sự cai trị của Mông Cổ (<b>Pax Mongolica</b>) bảo vệ thương nhân, cho họ vay vốn, và vận hành <b>yam</b>, các trạm tiếp sức có ngựa mới cho người đưa tin; một tấm thẻ kim loại, <b>paiza</b>, bảo đảm đi lại an toàn. Người Mông Cổ chuyển thợ thủ công, học giả và quan chức từ đầu này sang đầu kia của đế quốc, và kéo theo đó là những <b>chuyển giao công nghệ và văn hóa</b>: người Mông Cổ viết ngôn ngữ của mình bằng <b>chữ Uyghur</b>; Hülegü lập một đài thiên văn ở Maragha (${MF.maragha}), nơi các nhà thiên văn Ba Tư và Trung Quốc làm việc; tri thức y học Hy Lạp và Hồi giáo đến Tây Âu; hệ thống số, chữ số Ấn Độ–Ả Rập có số không, lan sang châu Âu. Các vua chúa theo tín ngưỡng địa phương: các Ilkhan trở thành người Hồi giáo (Ghazan, ${MF.ghazan}), nhà Nguyên ưa chuộng Phật giáo Tây Tạng.</p>
      <p><b>Cái giá</b> là rất lớn: hàng triệu người chết, các công trình thủy lợi ở Ba Tư và Iraq bị phá hủy. Và những tuyến đường chuyên chở tơ lụa cũng chuyên chở dịch hạch (2.6). Hãn quốc Y Nhi tan rã sau 1335, và nhà Minh đuổi nhà Nguyên khỏi Trung Quốc năm ${MF.ming}.</p>
      <p>Hình minh họa chạy từ ${M.MON.y0} đến ${M.MON.y1}: quyền cai trị của Mông Cổ (${red('red')}) lan ra từng chiến dịch một, rồi đứng ở bốn độ cao, mỗi hãn quốc một độ; ${blue('blue')} các quốc gia đã chặn được người Mông Cổ.</p>`,
    cam: { target: camAt('mon', 80, 36), az: 0, el: 62, dist: 74 }, lit: 'mongols', look: { plague: 0 }, scene: 'mon',
    fig: "Đế quốc Mông Cổ, 1206–1294",
  },
  {
    kicker: '2.3', title: "Trao đổi ở Ấn Độ Dương", sub: "cưỡi gió mùa",
    body: `
      <p class="lede">Ấn Độ Dương là mạng lưới lớn nhất trong tất cả. Các thủy thủ ở đây hiểu <b>gió mùa</b>: từ khoảng tháng 6 đến tháng 9 gió thổi từ tây nam, từ khoảng tháng 12 đến tháng 3 gió thổi từ đông bắc. Một con tàu có thể đi Ấn Độ hoặc Trung Quốc theo một mùa gió và về nhà theo mùa gió sau.</p>
      <p><b>Công nghệ.</b> <b>La bàn từ</b>, được dùng để định hướng ở Trung Quốc thời Tống từ đầu những năm 1100; <b>astrolabe</b>, do các học giả Hồi giáo hoàn thiện, để xác định vĩ độ; <b>thuyền dhow</b> của người Ả Rập có buồm tam giác và ván ghép bằng dây; và <b>thuyền buồm junk</b> của Trung Quốc, những con tàu lớn có nhiều cột buồm, bánh lái ở đuôi và các khoang kín nước, chở được hàng cồng kềnh cũng như hàng xa xỉ.</p>
      <table class="data">
        <tr><th>từ</th><th>hàng hóa</th></tr>
        <tr><td>Đông Phi</td><td>vàng (từ Great Zimbabwe), ngà voi, người bị bắt làm nô lệ, gỗ</td></tr>
        <tr><td>Ả Rập, Ba Tư</td><td>ngựa, nhũ hương, ngọc trai</td></tr>
        <tr><td>Ấn Độ</td><td>vải bông (Gujarat), hồ tiêu (Malabar), đá quý</td></tr>
        <tr><td>Đông Nam Á</td><td>đinh hương, nhục đậu khấu và các gia vị khác; thiếc</td></tr>
        <tr><td>Trung Quốc</td><td>đồ sứ, tơ lụa, đồ sắt</td></tr>
      </table>
      <p><b>Các cộng đồng hải ngoại.</b> Vì thương nhân phải chờ nhiều tháng cho gió đổi chiều, nhiều người định cư ở nước ngoài và kết hôn với người địa phương: <b>thương nhân Ả Rập và Ba Tư ở các cảng Đông Phi</b>, <b>thương nhân Trung Quốc ở Đông Nam Á</b>, thương nhân Hồi giáo ở Tuyền Châu và Calicut, người Gujarat ở Malacca, thương nhân Do Thái từ Cairo đến Ấn Độ. Họ mang theo tín ngưỡng và phong tục; Hồi giáo lan dọc các bờ biển theo cách này.</p>
      <p><b>Các quốc gia lớn lên cùng thương mại.</b> Các <b>thành bang Swahili</b> trên bờ biển Đông Phi, Kilwa, Mombasa, Malindi và Mogadishu, giàu lên nhờ xuất khẩu vàng và ngà voi; ngôn ngữ của họ, tiếng Swahili, là tiếng Bantu có nhiều từ Ả Rập, và các vua của họ theo Hồi giáo. Trong nội địa, <b>Great Zimbabwe</b> (${M.STATES.zimbabwe}), một thành phố có tường đá với dân số có lẽ khoảng ${M.STATES.zimPop} người, gửi vàng của mình ra bờ biển. <b>Gujarat</b> bán vải bông khắp đại dương. <b>Vương quốc Hồi giáo Malacca</b>, lập khoảng ${M.STATES.malacca}, kiểm soát eo biển giữa Ấn Độ Dương và Biển Đông và giàu lên nhờ đánh thuế các tàu đi qua.</p>
      <p><b>Trịnh Hòa.</b> Hoàng đế nhà Minh Vĩnh Lạc sai đô đốc Trịnh Hòa, một hoạn quan Hồi giáo, đi ${Z.voyages} chuyến (${Z.y0}–${Z.y1}) đến Đông Nam Á, Ấn Độ, vịnh Ba Tư và Đông Phi. Theo sử chính thức, hạm đội đầu tiên có ${Z.ships} “bảo thuyền” lớn và khoảng ${n(Z.men)} người. Các chuyến đi phô bày sức mạnh nhà Minh và đưa các quốc gia vào <b>hệ thống triều cống</b> của Trung Quốc; chúng không lập thuộc địa nào. Sau ${Z.y1}, nhà Minh, đối mặt với người Mông Cổ ở biên giới phía bắc và với chi phí tốn kém, đã chấm dứt các chuyến đi.</p>
      <p>Hình minh họa chạy qua một năm: các mũi tên gió mùa xoay vòng, tàu buôn (${red('red')}) đi về phía đông bắc theo gió mùa mùa hè và quay về theo gió mùa mùa đông; ${blue('blue')} hạm đội của Trịnh Hòa; màu xám là các quốc gia lớn lên cùng thương mại.</p>`,
    cam: { target: camAt('ind', 76, 4), az: 0, el: 62, dist: 64 }, lit: 'lanes', look: {}, scene: 'ind',
    fig: "Ấn Độ Dương trong một năm",
  },
  {
    kicker: '2.4', title: "Các tuyến thương mại xuyên Sahara", sub: "vàng đi lên bắc, muối đi xuống nam",
    body: `
      <p class="lede">Các đoàn lạc đà vượt Sahara giữa những thị trấn Bắc Phi và Sahel, vùng thảo nguyên ở rìa phía nam của sa mạc. Việc buôn bán làm cho các vương quốc Tây Phi giàu lên, nhất là <b>Đế quốc Mali</b>.</p>
      <p><b>Công nghệ.</b> <b>Con lạc đà</b>, có thể đi nhiều ngày không uống nước, và <b>yên lạc đà</b>, cho phép người cưỡi chở nặng và chiến đấu trên lưng nó, đã làm cho cuộc vượt sa mạc khả thi. Thương nhân đi theo <b>đoàn lạc đà</b>, thường gồm hàng trăm con, do người du mục Berber dẫn đường từ ốc đảo này sang ốc đảo khác.</p>
      <table class="data">
        <tr><th>lên phía bắc qua Sahara</th><th>xuống phía nam qua Sahara</th></tr>
        <tr><td>${M.TRADE.north.join(', ')}</td><td>${M.TRADE.south.join(', ')}</td></tr>
      </table>
      <p>Tây Phi có vàng, từ các mỏ Bambuk và Bure, nhưng ít muối, thứ con người cần trong khí hậu nóng; sa mạc có muối, được khai thác thành từng phiến ở <b>Taghaza</b>. Bắc Phi và châu Âu cần vàng để đúc tiền.</p>
      <p><b>Sự lớn mạnh của Mali.</b> <b>Sundiata Keita</b> đánh bại người Sosso ở Kirina (c. ${M.MALI.kirina}) và lập nên Mali. Các vua của nó (mansa) kiểm soát các mỏ vàng và các thị trấn buôn bán trên sông Niger, Timbuktu, Djenné và, từ khoảng 1325, Gao, và đánh thuế vàng, muối và đồng đi qua. Các mansa theo Hồi giáo, điều này gắn họ với thương nhân và học giả Bắc Phi; phần lớn thần dân của họ giữ tín ngưỡng cũ hơn.</p>
      <p><b>Mansa Musa</b> (trị vì ${M.MUSA.reign}; niên đại khác nhau) đi <b>hajj</b> đến Mecca năm ${M.MUSA.hajj}–${M.MUSA.back} với một đoàn lạc đà khổng lồ. Ở Cairo, ông cho đi và tiêu nhiều vàng đến nỗi, theo học giả Ả Rập al-Umari viết khoảng mười hai năm sau, giá trị của vàng ở đó vẫn chưa hồi phục. Ông trở về cùng các học giả và một kiến trúc sư; Nhà thờ Hồi giáo Djinguereber ở Timbuktu có từ ${M.MUSA.mosque}, và thành phố trở thành trung tâm học vấn Hồi giáo. Một bản đồ châu Âu, Catalan Atlas (1375), vẽ ông cầm một cục vàng. Ibn Battuta đến thăm Mali năm ${M.IBN_MALI.y}–${M.IBN_MALI.back}. Trong những năm 1400, Mali suy yếu, và Songhai, lấy Gao làm trung tâm, thế chỗ nó.</p>
      <p>Hình minh họa chạy từ ${M.SAH.y0}: Mali (${red('red')}) lan ra từ Niani; các đoàn lạc đà chở vàng lên bắc (${red('red')} chuyến hàng) và muối xuống nam (${blue('blue')}); tuyến đường đi Mecca của Mansa Musa hiện ra khi năm đến ${M.MUSA.hajj} (tuyến chính xác không được biết).</p>`,
    cam: { target: camAt('sah', 10, 21), az: 0, el: 64, dist: 52 }, lit: 'caravans', look: {}, scene: 'sah',
    fig: "Qua Sahara",
  },
  {
    kicker: '2.5', title: "Hệ quả văn hóa của sự kết nối", sub: "tín ngưỡng, ý tưởng và lữ khách",
    body: `
      <p class="lede">Không chỉ có hàng hóa di chuyển. Thương nhân, người hành hương, nhà truyền giáo và học giả mang theo <b>tôn giáo, công nghệ, truyền thống văn học và nghệ thuật</b> dọc những tuyến đường ấy, và một số <b>thành phố</b> trở nên giàu có và lớn mạnh nhờ là nơi gặp gỡ.</p>
      <p><b>Tôn giáo.</b> <b>Phật giáo</b> tiếp tục định hình Đông Á: Thiền (Chan) bén rễ ở Nhật Bản từ những năm 1190. <b>Ấn Độ giáo và Phật giáo</b> định hình Đông Nam Á, nơi Angkor Wat được xây làm đền Ấn Độ giáo vào những năm 1100 và sau đó trở thành Phật giáo. <b>Hồi giáo</b> lan vào châu Phi hạ Sahara (Mali, bờ biển Swahili) và Đông Nam Á (Sumatra vào những năm 1290, Malacca vào những năm 1400), do thương nhân và các thầy Sufi mang đến nhiều hơn là do chinh phục.</p>
      <p><b>Khoa học và công nghệ.</b> Các học giả Hồi giáo xây dựng trên <b>toán học Hy Lạp và Ấn Độ</b>, trong đó có chữ số Ấn Độ và số không. <b>Khoa học và triết học Hy Lạp trở lại Tây Âu</b> qua al-Andalus (Tây Ban Nha) của người Hồi giáo, nơi các văn bản được dịch sang tiếng Latin, như ở Toledo. <b>Giấy, in ấn và thuốc súng</b> lan từ Đông Á vào thế giới Hồi giáo và châu Âu: một công thức thuốc súng xuất hiện ở châu Âu vào năm 1267 và một hình vẽ đại bác vào năm 1326.</p>
      <p><b>Nghệ thuật.</b> Dưới thời Mông Cổ, họa sĩ Ba Tư tiếp thu phong cách Trung Quốc; thợ gốm Trung Quốc ở Cảnh Đức Trấn vẽ đồ sứ bằng màu xanh coban từ Ba Tư, kiểu men lam trắng rồi được chở ngược về thế giới Hồi giáo.</p>
      <table class="data">
        <tr><th>lữ khách</th><th>hành trình</th><th>để lại cho ta</th></tr>
        ${M.TRAV.map(t => `<tr><td>${t.who}, từ ${t.from}</td><td>${t.years}</td><td>${t.book}</td></tr>`).join('')}
      </table>
      <p><b>Các lữ khách</b> cho thấy thế giới đã kết nối đến mức nào. <b>Ibn Battuta</b>, một thẩm phán Hồi giáo từ Tangier, đã đi ${M.TRAV[0].km} qua Dar al-Islam, từ Mali đến Trung Quốc, làm thẩm phán ở Delhi và Maldives: ở đâu ông cũng thấy các cộng đồng Hồi giáo, luật Hồi giáo và tiếng Ả Rập. <b>Marco Polo</b>, người Venice, phục vụ Hốt Tất Liệt khoảng mười bảy năm; cuốn sách của ông khiến người châu Âu tò mò về sự giàu có của châu Á (một số sử gia nghi ngờ một vài phần). <b>Margery Kempe</b>, một nhà thần bí Kitô giáo người Anh, hành hương đến Jerusalem, Roma và Santiago de Compostela; sách của bà thường được gọi là cuốn tự truyện đầu tiên bằng tiếng Anh.</p>
      <p>Hình minh họa vẽ lần lượt ba hành trình: ${red('red')} Ibn Battuta, ${blue('blue')} Marco Polo, màu xám là Margery Kempe.</p>`,
    cam: { target: camAt('net', 64, 15), az: 0, el: 64, dist: 86 }, lit: 'ibn', look: { silk: 0, trav: 1 }, scene: 'trav',
    fig: "Ba lữ khách",
  },
  {
    kicker: '2.6', title: "Hệ quả môi trường của sự kết nối", sub: "cây trồng và Cái Chết Đen",
    body: `
      <p class="lede">Dọc các tuyến thương mại, <b>cây trồng</b> di chuyển, giúp nông dân nuôi được nhiều người hơn, và <b>mầm bệnh</b> cũng di chuyển, giết chết họ. Cả hai đều làm thay đổi dân số của cả vùng.</p>
      <p><b>Cây trồng.</b> <b>Lúa Chiêm</b>, từ Champa ở Việt Nam ngày nay, chín nhanh và chịu được hạn; hoàng đế nhà Tống ${M.CHAMPA.emperor} cho phát hạt giống khắp thung lũng sông Dương Tử năm ${M.CHAMPA.y}. Với hai vụ một năm ở miền nam, dân số Trung Quốc vượt ${M.CHAMPA.chinaPop} (ước tính khác nhau). <b>Chuối</b>, từ Đông Nam Á, đã vượt Ấn Độ Dương đến Đông Phi và lan vào nội địa, nuôi dân số nông nghiệp đang tăng. <b>Cam quýt</b>, cam chua, chanh vàng và chanh xanh, được nông dân và thương nhân Hồi giáo mang về phía tây đến Sicilia và al-Andalus, một phần của sự lan truyền rộng hơn của cây trồng và kỹ thuật tưới tiêu trong thế giới Hồi giáo.</p>
      <p><b>Cái Chết Đen.</b> Dịch hạch thể hạch do một loại vi khuẩn gây ra, truyền qua bọ chét trên loài gặm nhấm; khi vào phổi, nó lây từ người sang người. DNA từ các ngôi mộ gần hồ Issyk-Kul, ở Kyrgyzstan ngày nay, có niên đại 1338–1339, cho thấy nguồn gốc ở Trung Á. Nó đi về phía tây dọc các tuyến thương mại Mông Cổ đến Hãn quốc Kim Trướng, và năm ${M.PLAGUE.caffa} đến Caffa, một cảng của người Genoa ở Crimea. Tàu Genoa mang nó đến Constantinople, Sicilia và Ai Cập năm ${M.PLAGUE.messina}; đến 1353 nó đã vượt châu Âu đến Moscow.</p>
      <table class="data">
        <tr><th>vùng</th><th>đến năm</th></tr>
        ${M.SPREAD.filter((_, i) => [0, 2, 3, 4, 5, 10, 13, 14].includes(i)).map(s => `<tr><td>${s.name}</td><td>${Math.floor(s.d0)}</td></tr>`).join('')}
      </table>
      <p><b>Thiệt hại.</b> Châu Âu mất ${M.PLAGUE.europe} dân số từ 1347 đến 1351; Ai Cập và Syria có lẽ mất ${M.PLAGUE.egypt} (ước tính khác nhau). Dịch hạch quay lại cứ vài chục năm. <b>Hệ quả:</b> vì ít người làm việc hơn, tiền công tăng và nông dân đòi hỏi nhiều hơn, như trong cuộc Jacquerie ở Pháp (1358) và Khởi nghĩa Nông dân ở Anh (1381); chế độ nông nô suy yếu ở Tây Âu; người Do Thái bị đổ lỗi và bị tàn sát ở nhiều thị trấn; thương mại giảm sút, và các hãn quốc Mông Cổ vốn đã yếu thì tan rã.</p>
      <p>Hình minh họa chạy từ ${M.PLAGUE.y0} đến ${M.PLAGUE.y1}: dịch hạch (${red('red')}) lan ra từng vùng, ghi năm nó đến nơi; ${blue('blue')} các tuyến mà lúa Chiêm, chuối và cam quýt lan truyền.</p>`,
    cam: { target: camAt('mon', 62, 26), az: 0, el: 64, dist: 80 }, lit: 'plague', look: { plague: 1 }, scene: 'plague',
    fig: "Cái Chết Đen, 1338–1353",
  },
  {
    kicker: '2.7', title: "So sánh trao đổi kinh tế", sub: "ba mạng lưới song song",
    body: `
      <p class="lede">So sánh nghĩa là nêu ra điểm giống và khác nhau rồi giải thích chúng. Ba mạng lưới giai đoạn 1200–1450 giống nhau ở điều thúc đẩy chúng và khác nhau ở cách vận hành.</p>
      <table class="data">
        <tr><th></th><th>Con đường Tơ lụa</th><th>Ấn Độ Dương</th><th>xuyên Sahara</th></tr>
        ${M.COMPARE.map(r => `<tr><td>${r.row}</td><td>${r.silk}</td><td>${r.ocean}</td><td>${r.sahara}</td></tr>`).join('')}
      </table>
      <p><b>Điểm giống nhau.</b> Cả ba đều lớn lên nhờ <b>công nghệ mới thích ứng với môi trường của mình</b> (yên lạc đà, caravanserai, la bàn và gió mùa) và <b>tập quán thương mại mới</b> như tín dụng. Cả ba chủ yếu chuyên chở <b>hàng xa xỉ</b> cho giới tinh hoa. Thương nhân, không phải chính quyền, làm phần lớn việc buôn bán, nhưng <b>các quốc gia giàu lên nhờ bảo vệ và đánh thuế nó</b>: người Mông Cổ, Mali, Malacca, các thành phố Swahili. Cả ba đều truyền bá <b>Hồi giáo</b>, thứ cho thương nhân một hệ thống luật, ngôn ngữ và lòng tin chung từ Tây Phi đến Đông Nam Á, và cả ba đều mang theo cây trồng và bệnh tật.</p>
      <p><b>Điểm khác nhau.</b> <b>Khối lượng:</b> một con tàu chở nhiều hơn hẳn một đoàn lạc đà, nên Ấn Độ Dương cũng chuyên chở hàng cồng kềnh (vải, gỗ, gạo) và là mạng lưới lớn nhất. <b>Sự phụ thuộc vào đế quốc:</b> Con đường Tơ lụa hưng thịnh dưới một cường quốc, Mông Cổ, và suy tàn khi các hãn quốc tan rã và dịch hạch ập đến; không có đế quốc nào kiểm soát Ấn Độ Dương (các chuyến đi của Trịnh Hòa là một ngoại lệ ngắn ngủi); thương mại xuyên Sahara gắn liền với một quốc gia, Mali, mà các vua đánh thuế vàng và muối của nó. <b>Môi trường:</b> thảo nguyên và sa mạc đi bằng lạc đà, biển cả đi nhờ gió.</p>
      <p><b>Tính liên tục và biến đổi.</b> Trong suốt thời kỳ, khối lượng thương mại và phạm vi của các mạng lưới tăng lên, nhờ các tuyến cũ và tập quán mới. Sau 1450, Ottoman nằm chắn ngang các tuyến đường bộ, và năm 1498 một hạm đội Bồ Đào Nha đến Ấn Độ vòng qua châu Phi: Chương 4 bắt đầu từ đó.</p>
      <p>Hình minh họa là cả thời kỳ trên một dải: các sự kiện hiện ra khi năm đến, sự kiện của Mông Cổ và Con đường Tơ lụa (${red('red')}) ở phía trên, của Ấn Độ Dương (${blue('blue')}), của Sahara (màu xám) và của việc đi lại, dịch hạch và ý tưởng (màu đen) ở phía dưới; các thanh là Pax Mongolica, Mali, Cái Chết Đen và các chuyến đi của Trịnh Hòa.</p>`,
    cam: { target: [ST.time - 1.6, 1.2, 0], az: 0, el: 12, dist: 68 }, lit: 'timeline', look: {}, scene: 'time',
    fig: "Cả giai đoạn trên một dải",
  },
];

const cap = s => s[0].toUpperCase() + s.slice(1);
const mon = s => { const y = M.monYear(s.c), r = M.monNow(y); return [['year', `${Math.round(y)}`], ['latest', r ? r.name : '—']]; };
const trav = t => s => { const i = M.TRAV.indexOf(t), st = M.stopAt(t, M.travU(s.c, i)); return [['years', t.years], ['now', `${st[3]}, ${st[2]}`], ['distance', t.km || '—']]; };

export const PLATES = {
  silk: { text: `Con đường Tơ lụa: các tuyến đoàn lạc đà từ Trường An qua Trung Á đến Ba Tư, Constantinople và Hắc Hải, với Venice và Genoa ở đầu xa. Khoảng ${n(M.SILK_KM)} km từ Trường An đến Constantinople trên tuyến được vẽ.`, facts: s => [['westward', M.SILK_GOODS.west.join(', ')], ['eastward', M.SILK_GOODS.east.join(', ')], ["đoàn đi ra", `Đã đi được ${Math.round(M.tripU(s.c, 0) * 100)}% quãng đường`]] },
  ocean: { text: "Ấn Độ Dương: các tuyến đường biển từ Đông Phi và Ả Rập đến Ấn Độ, Malacca và Trung Quốc, đi theo gió mùa. Mạng lưới lớn nhất trong ba mạng lưới.", facts: () => [['ships', "thuyền dhow và junk"], ['winds', "gió mùa"], ['ports', "Kilwa, Aden, Hormuz, Calicut, Malacca, Tuyền Châu"]] },
  sahara: { text: "Các tuyến xuyên Sahara: đoàn lạc đà giữa Bắc Phi và Sahel, vàng đi lên bắc và muối đi xuống nam.", facts: () => [['north', M.TRADE.north.join(', ')], ['south', M.TRADE.south.join(', ')]] },
  serai: { text: `Caravanserai: quán trọ có tường bao với sân cho súc vật và các phòng xung quanh, cách nhau chừng một ngày đường (${M.SERAI.km} km), thường do các vua xây để thu hút thương mại.`, facts: () => [['gave', "nước, thức ăn, chỗ trú, một khu chợ"], ['spacing', `khoảng ${M.SERAI.km} km`]] },
  cities: { text: "Các thành phố buôn bán trên Con đường Tơ lụa: ốc đảo và kinh đô nơi các đoàn lạc đà nghỉ chân, buôn bán và đổi chủ.", facts: () => M.CITIES.slice(0, 6).map(c => [c.name, c.what]) },
  ...Object.fromEntries(M.TRAV.map(t => [t.key, { text: `${t.who}, ${t.years}, từ ${t.from}. Để lại cho ta ${t.book}. Tuyến được vẽ đã đơn giản hóa.`, facts: trav(t) }])),
  mongols: { text: `Đế quốc Mông Cổ, được chinh phục từng vùng một từ ${MF.chinggis}; sau ${M.MON.split} chia thành bốn hãn quốc, vẽ ở bốn độ cao. Các vùng và niên đại chỉ là ước chừng: một sơ đồ về quyền kiểm soát, không phải một bản khảo sát.`, facts: s => [...mon(s), ["diện tích ở thời cực thịnh", MF.area]] },
  armies: { text: "Quân đội Mông Cổ: cung thủ cưỡi ngựa theo các đơn vị 10, 100, 1,000 và 10,000, cùng các kỹ sư công thành Trung Quốc và Ba Tư. Mỗi đạo quân đứng ở nơi một chiến dịch diễn ra, trong lúc nó diễn ra.", facts: s => { const y = M.monYear(s.c), a = M.MONGOL.filter(r => r.d0 <= y && y <= r.d1 + 1).map(r => r.name); return [['year', `${Math.round(y)}`], ['campaigns', a.length ? a.join('; ') : '—']]; } },
  resist: { text: "Các quốc gia đã chặn được người Mông Cổ: quân Mamluk ở Ain Jalut, Nhật Bản, Đại Việt và Vương quốc Hồi giáo Delhi.", facts: () => M.RESIST.map(r => [cap(r.name.replace(/^the /, '')), r.what]) },
  mplaces: { text: "Các bước ngoặt của những cuộc chinh phục, mỗi cái nổi lên vào năm của nó: chiến thắng của Mông Cổ màu đỏ, thất bại của Mông Cổ màu xanh lam.", facts: s => { const y = M.monYear(s.c), p = M.MPLACES.filter(q => q.y <= y).pop(); return [['year', `${Math.round(y)}`], ['latest', p ? `${p.name}: ${p.text}` : '—']]; } },
  plague: { text: `Cái Chết Đen, từng vùng một từ Trung Á (${M.SPREAD[0].d0}) đến các công quốc Rus’ (1353). Các năm là khi nó đến nơi; sự lan rộng trong mỗi vùng chỉ là sơ đồ.`, facts: s => { const y = M.plagueYear(s.c), r = M.spreadNow(y); return [['year', `${Math.round(y)}`], ['reached', r ? r.name : '—'], ["Châu Âu mất", M.PLAGUE.europe]]; } },
  ...Object.fromEntries(M.CROPS.map(c => [c.key, { text: `${cap(c.name)}: ${c.what}.`, facts: () => c.y ? [["lan ở Trung Quốc", `from ${c.y}`]] : [] }])),
  lanes: { text: "Tàu buôn, đi về phía đông bắc theo gió mùa tây nam và về nhà theo gió mùa đông bắc: thuyền dhow ở phía tây Ấn Độ, thuyền junk ở phía đông. Mỗi tuyến là một chặng của một chuyến buôn dài hơn.", facts: s => [['month', M.MONTHS[Math.floor(M.month(s.c))]], ['wind', M.windText(s.c)]] },
  monsoon: { text: "Gió mùa: từ tây nam khoảng tháng 6 đến tháng 9, từ đông bắc khoảng tháng 12 đến tháng 3. Thủy thủ tính thời gian chuyến đi theo chúng.", facts: s => [['month', M.MONTHS[Math.floor(M.month(s.c))]], ['wind', M.wind(s.c) > 0.35 ? "từ tây nam" : M.wind(s.c) < -0.35 ? "từ đông bắc" : 'turning']] },
  zheng: { text: `${Z.voyages} chuyến đi của Trịnh Hòa, ${Z.y0}–${Z.y1}: các hạm đội nhà Minh đến Đông Nam Á, Ấn Độ, Hormuz và Đông Phi, để phô bày sức mạnh nhà Minh và thu cống nạp. Tuyến đã đơn giản hóa.`, facts: () => [["hạm đội đầu tiên", `${Z.ships} bảo thuyền, khoảng ${n(Z.men)} người (sử nhà Minh)`], ['ended', `${Z.y1}`]] },
  ports: { text: "Các thành phố cảng của Ấn Độ Dương, mỗi nơi có khu thương nhân nước ngoài.", facts: () => M.PORTS.slice(0, 6).map(p => [p.name, p.what]) },
  swahili: { text: "Các thành bang Swahili: những thị trấn buôn bán Hồi giáo độc lập trên bờ biển Đông Phi, nói tiếng Swahili, một ngôn ngữ Bantu có các từ vay mượn tiếng Ả Rập.", facts: () => [['exports', "vàng, ngà voi, gỗ, người bị bắt làm nô lệ"], ['towns', "Kilwa, Mombasa, Malindi, Mogadishu"]] },
  gujarat: { text: "Gujarat, trên bờ biển phía tây Ấn Độ: vải bông của thợ dệt nơi đây được bán khắp đại dương, và thương nhân của họ định cư ở Malacca và Đông Phi.", facts: () => [['port', "Cambay"], ["vương quốc Hồi giáo từ", `${M.STATES.gujarat}`]] },
  malacca: { text: "Vương quốc Hồi giáo Malacca, trên eo biển giữa Ấn Độ Dương và Biển Đông: giàu lên nhờ đánh thuế các tàu đi qua, và các vua của nó theo Hồi giáo.", facts: () => [['founded', `about ${M.STATES.malacca}`], ["bị Bồ Đào Nha chiếm", '1511']] },
  mali: { text: `Đế quốc Mali: do Sundiata Keita lập nên sau Kirina (c. ${M.MALI.kirina}); thời cực thịnh khoảng 1350 nó trải từ Đại Tây Dương đến quá khúc quanh sông Niger. Phạm vi chỉ là ước chừng.`, facts: s => [['year', `${Math.round(M.sahYear(s.c))}`], ['capital', "Niani (vị trí còn tranh cãi)"], ['wealth', "vàng, và thuế buôn bán"]] },
  caravans: { text: "Các đoàn lạc đà trên những tuyến xuyên Sahara chính: vàng đi lên bắc (hàng đỏ), muối đi xuống nam (hàng xanh lam).", facts: () => [['north', M.TRADE.north.join(', ')], ['south', M.TRADE.south.join(', ')], ["nhờ có", "con lạc đà và yên lạc đà"]] },
  musa: { text: `Chuyến hajj của Mansa Musa, ${M.MUSA.hajj}–${M.MUSA.back}: từ Mali qua Cairo đến Mecca. Việc ông tiêu vàng đã làm giá vàng ở Cairo thấp đi trong nhiều năm. Tuyến chỉ là ước chừng.`, facts: () => [['reigned', M.MUSA.reign], ["Nhà thờ Hồi giáo Djinguereber", `${M.MUSA.mosque}`]] },
  gold: { text: "Các mỏ vàng Bambuk và Bure, trên thượng nguồn sông Senegal và Niger: nguồn của số vàng vượt Sahara.", facts: () => [['went', "lên bắc, đến Bắc Phi và châu Âu"]] },
  salt: { text: "Các mỏ muối Taghaza, trong sa mạc: muối được cắt thành phiến và chở xuống nam, nơi nó khan hiếm.", facts: () => [['went', "xuống nam, đến Sahel"]] },
  stowns: { text: "Các thị trấn ở hai đầu của những chặng vượt sa mạc, nơi các đoàn lạc đà bốc và dỡ hàng.", facts: () => M.STOWNS.slice(0, 5).map(t => [t.name, t.what]) },
  timeline: { text: "Cả thời kỳ trên một dải, 1200–1450. Các đinh ghim: Mông Cổ và Con đường Tơ lụa màu đỏ, Ấn Độ Dương màu xanh lam, Sahara màu xám, việc đi lại, dịch hạch và ý tưởng màu đen.", facts: s => { const y = M.timeYear(s.c), e = M.eventAt(y); return [['year', `${Math.round(y)}`], ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
};
