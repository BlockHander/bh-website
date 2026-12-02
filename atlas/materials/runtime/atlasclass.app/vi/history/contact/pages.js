// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const ev = s => M.EVENTS.find(e => e.short === s).y;
const S = M.SOC, L = M.LABOR, H = M.HEMI, n = x => x.toLocaleString('en-US');
const pct = x => `${Math.round(x * 100)}%`;
const mex = y => M.MEXPOP.find(r => r[0] === y)[1];

export const PAGES = [
  {
    kicker: "Giai đoạn 1", title: "Chạm trán và chinh phục", sub: `${M.PERIOD.from}–${M.PERIOD.to}`,
    body: `
      <p class="lede">Năm ${M.PERIOD.from}, châu Mỹ là quê hương của hàng chục triệu người, trong những xã hội đa dạng bậc nhất trên thế giới. Đến năm ${M.PERIOD.to}, khi người Anh lập Jamestown, Tây Ban Nha đã cai trị một đế quốc từ Mexico đến Chile, Bồ Đào Nha nắm giữ bờ biển Brazil, và dân số bản địa đã sụp giảm.</p>
      <p>Giai đoạn này có hai ý tưởng lớn. Thứ nhất, các dân tộc bản địa đã lan khắp Bắc Mỹ qua hàng nghìn năm và xây dựng <b>những xã hội riêng biệt và ngày càng phức tạp</b> bằng cách thích nghi với môi trường và làm thay đổi nó. Thứ hai, <b>cuộc mở rộng ra hải ngoại của châu Âu</b> sau năm 1492 đưa người châu Âu, người Mỹ bản địa và người châu Phi vào tiếp xúc, khởi động <b>Trao đổi Colombo</b> về cây trồng, động vật và bệnh tật, và sinh ra những hệ thống xã hội và kinh tế mới dựa trên lao động cưỡng bức.</p>
      <p><b>Châu Âu năm 1491</b> đang hướng ra bên ngoài. Thời Phục hưng đã làm sống lại học vấn và thương mại; máy in phổ biến bản đồ và các ghi chép du hành. Các chế độ quân chủ mới đang tập trung quyền lực: Ferdinand của Aragon và Isabella của Castile đã hợp nhất hai vương quốc bằng hôn nhân năm 1469 và hoàn tất cuộc <b>Reconquista</b>, cuộc tái chiếm bán đảo Iberia của người Kitô giáo, khi Granada thất thủ năm ${ev("Columbus")}. Người Thổ Ottoman, đã chiếm Constantinople năm 1453, và các thương nhân Venice kiểm soát những tuyến đường đưa gia vị và lụa châu Á sang phía tây, nên các vương quốc Đại Tây Dương tìm cách đi vòng qua họ bằng đường biển.</p>
      <p><b>Tây và Trung Phi</b> có những vương quốc và đế quốc riêng: Songhai bên sông Niger, với Timbuktu là trung tâm học vấn Hồi giáo; Benin; và Kongo, có vị vua được rửa tội theo Kitô giáo năm 1491. Vàng, muối và tù nhân được chuyển lên phía bắc qua sa mạc Sahara. Bồ Đào Nha đã buôn bán trên bờ biển châu Phi suốt nửa thế kỉ.</p>
      <p>Hình là thế giới Đại Tây Dương khi giai đoạn trôi qua, từng năm một: <span style="color:var(--red)">đỏ</span> nơi Tây Ban Nha cai trị, <span style="color:var(--blue)">xanh dương</span> là Bồ Đào Nha, xám là những đối thủ còn ở nhà, và các hạm đội nối họ lại. Đường sẫm là đường phân chia theo hiệp ước năm ${M.TORDESILLAS.y}; các chốt nhô lên ở những thị trấn, pháo đài và thủ phủ khi chúng được lập hoặc bị chiếm.</p>
      <table class="data">
        <tr><th>chủ đề</th><th></th></tr>
        <tr><td>1.2</td><td>Các xã hội người Mỹ bản địa trước khi tiếp xúc</td></tr>
        <tr><td>1.3</td><td>Thám hiểm của châu Âu ở châu Mỹ</td></tr>
        <tr><td>1.4</td><td>Trao đổi Colombo, thám hiểm và chinh phục của Tây Ban Nha</td></tr>
        <tr><td>1.5</td><td>Lao động, nô lệ và đẳng cấp trong hệ thống thuộc địa Tây Ban Nha</td></tr>
        <tr><td>1.6</td><td>Tương tác văn hóa giữa người châu Âu, người Mỹ bản địa và người châu Phi</td></tr>
        <tr><td>1.7</td><td>So sánh trong Giai đoạn 1</td></tr>
      </table>
      <p>Giai đoạn 1 chiếm khoảng 4–6% kì thi AP.</p>`,
    cam: { target: [ST.atl - 0.5, 0, 0.8], az: 0, el: 66, dist: 78 }, lit: 'spain', look: { voy: 0 }, scene: 'atl',
    fig: "Thế giới Đại Tây Dương, 1491–1607",
  },
  {
    kicker: '1.2', title: "Các xã hội người Mỹ bản địa trước khi tiếp xúc", sub: "thích nghi với nhiều môi trường",
    body: `
      <p class="lede">Những người châu Mỹ đầu tiên đến từ châu Á, qua cầu đất Beringia hoặc dọc bờ Thái Bình Dương, cách đây ít nhất 15,000 năm và có thể hơn 20,000 năm. Qua các thiên niên kỉ sau đó, hậu duệ của họ lan khắp hai lục địa và thích nghi với mọi môi trường ở đó.</p>
      <p><b>Ngô</b> là bước thay đổi lớn. Nông dân ở tây nam Mexico đã thuần hóa nó từ một loài cỏ dại, teosinte, cách đây khoảng 9,000 năm. Ngô lan lên phía bắc, đến vùng Tây Nam vào khoảng ${-M.MAIZE[2].d0} TCN và vùng Rừng Đông vào khoảng ${-M.MAIZE[3].d0} TCN, dù ở đó nó chỉ trở thành lương thực chính sau khoảng ${M.MAIZE_STAPLE} CN. Nơi nào có ngô, nơi đó có <b>phát triển kinh tế, định cư, thủy lợi tiên tiến và phân hóa xã hội</b>: thị trấn, tư tế và tù trưởng, buôn bán, và lượng dư thừa để nuôi họ.</p>
      <p>Ở Mesoamerica và dãy Andes, ngô nuôi sống các đế quốc. Người <b>Mexica (Aztec)</b> cai trị miền trung Mexico từ <b>Tenochtitlan</b>, một thành phố trên hồ với có lẽ ${S.aztec.pop} người (các ước tính khác nhau), và thu <b>cống nạp</b> từ các dân tộc bị chinh phục. Người <b>Inca</b> cai quản dãy Andes từ Cuzco qua một mạng lưới đường sá, kho chứa và lao dịch.</p>
      <table class="data">
        <tr><th>vùng</th><th>cách sống</th><th>ví dụ</th></tr>
        <tr><td>Tây Nam</td><td>ngô với thủy lợi; thị trấn bằng gạch phơi và đá</td><td>Kênh đào Hohokam; người Puebloan cổ đại ở Hẻm Chaco (${S.pueblo.from}–${S.pueblo.to}); các dân tộc Pueblo</td></tr>
        <tr><td>Đại Bồn địa, Đại Bình nguyên</td><td>vùng đất khô và đồng cỏ: phần lớn là săn bắt hái lượm du cư</td><td>Shoshone; các dân tộc Đại Bình nguyên đi bộ săn bò rừng</td></tr>
        <tr><td>Đông Bắc, thung lũng Mississippi, bờ Đại Tây Dương</td><td>trồng trọt và săn bắt hỗn hợp; làng cố định</td><td>Cahokia của người Mississippi; Haudenosaunee (Iroquois); các dân tộc Algonquian ven biển</td></tr>
        <tr><td>Tây Bắc, California</td><td>săn bắt, đánh cá và hái lượm; thị trấn định cư nơi biển và sông dồi dào</td><td>Chinook; Chumash</td></tr>
      </table>
      <p><b>Cahokia</b>, gần St. Louis ngày nay, là thành phố lớn nhất phía bắc Mexico: ${S.cahokia.pop} người vào thời cực thịnh (ước tính của UNESCO), ${S.cahokia.peak} CN, với các gò nền đất tròn; Gò Monks cao khoảng ${S.cahokia.mound} mét. Ở Đông Bắc, người <b>Haudenosaunee</b>, Năm Quốc gia (${S.iroquois.nations.join(', ')}), sống trong những <b>nhà dài</b> bằng vỏ cây và trồng “ba chị em,” ngô, đậu và bí. Phụ nữ làm ruộng và sở hữu ruộng; dòng dõi theo mẹ (<b>mẫu hệ</b>); các bà mẹ trong thị tộc chọn những người đàn ông ngồi làm <b>sachem</b> trong hội đồng. Truyền khẩu cho rằng <b>Người Hòa giải</b> và <b>Hiawatha</b> lập nên Đại Luật Hòa bình của liên minh; thời điểm thành lập còn tranh cãi, ${S.iroquois.founded}.</p>
      <p>Ở bờ Tây Bắc, cá hồi và tuyết tùng nuôi sống những ngôi làng lớn với nhà ván, xã hội phân tầng và <b>potlatch</b>, bữa tiệc nơi các thủ lĩnh giành địa vị bằng cách tặng hàng hóa. Trên khắp lục địa, hầu hết các dân tộc theo <b>thuyết vật linh</b>, thấy sức mạnh tâm linh trong thế giới tự nhiên, và buôn bán đường dài đưa đồng, vỏ sò, đá obsidian và ý tưởng đi giữa các vùng.</p>
      <p>Hình chạy từ ${M.yearText(M.NA.y0)} đến ${M.NA.y1}: nghề trồng ngô (<span style="color:var(--red)">đỏ</span>) lan lên phía bắc, các dân tộc săn bắt hái lượm (<span style="color:var(--blue)">xanh dương</span>) giữ phần còn lại.</p>`,
    cam: { target: [ST.na + 0.3, 0, 0.6], az: 0, el: 56, dist: 64 }, lit: 'maize', look: {}, scene: 'na',
    fig: "Bắc Mỹ trước khi tiếp xúc",
  },
  {
    kicker: '1.3', title: "Thám hiểm của châu Âu ở châu Mỹ", sub: "Thượng đế, vàng và vinh quang",
    body: `
      <p class="lede">Các quốc gia châu Âu thám hiểm và chinh phục ở châu Mỹ vì ba lí do: tìm kiếm <b>nguồn của cải mới</b>, <b>cạnh tranh kinh tế và quân sự</b> với nhau, và mong muốn <b>truyền bá Kitô giáo</b>.</p>
      <p><b>Bồ Đào Nha</b> dẫn đầu. Hoàng tử Henry “Nhà Hàng hải” (1394–1460) tài trợ các chuyến đi xuống dọc bờ biển châu Phi để tìm vàng, nô lệ và một tuyến đường biển tới châu Á. Các thuyền trưởng Bồ Đào Nha định cư ở các đảo Đại Tây Dương, xây pháo đài <b>Elmina</b> trên Bờ biển Vàng (${L.elmina}), và nhích dần xuống phía nam cho đến khi <b>Bartolomeu Dias</b> vòng qua Mũi Hảo Vọng (${M.VOY[0].y}). <b>Vasco da Gama</b> đi thuyền vòng quanh châu Phi tới Ấn Độ (${ev("da Gama ở Ấn Độ")}), mở một tuyến đường biển tới việc buôn bán gia vị. <b>Pedro Álvares Cabral</b>, trên đường tới Ấn Độ, đã đổ bộ vào <b>Brazil</b> (${ev("Cabral, Brazil")}).</p>
      <p><b>Tây Ban Nha</b> theo sau. Sau khi chiếm Granada, Ferdinand và Isabella ủng hộ <b>Christopher Columbus</b>, một nhà hàng hải người Genoa, người đề xuất đến châu Á bằng cách đi về phía tây. Ông đến Bahamas ngày 12 tháng Mười năm ${ev("Columbus")}, rồi Cuba và Hispaniola, và đến hết bốn chuyến đi vẫn tin rằng mình đã tìm thấy các đảo ngoài khơi châu Á; vì thế có tên “Indies” và “Indians.” Năm ${ev("Tordesillas")}, <b>Hiệp ước Tordesillas</b> chia thế giới ngoài Kitô giáo theo một đường cách quần đảo Cape Verde ${M.TORDESILLAS.leagues} dặm về phía tây: đất phía tây thuộc Tây Ban Nha, phía đông thuộc Bồ Đào Nha. Đó là lí do Brazil nói tiếng Bồ Đào Nha.</p>
      <p><b>Amerigo Vespucci</b>, người Florence, lập luận rằng những vùng đất này là một “Tân Thế giới,” và nhà vẽ bản đồ người Đức <b>Martin Waldseemüller</b> đặt tên nó là “America” theo tên ông trên bản đồ năm ${ev('“America”')}. Balboa băng qua Panama tới Thái Bình Dương năm 1513; hạm đội của Magellan đi vòng quanh thế giới, 1519–1522. Nước Anh cử <b>John Cabot</b> (${ev("Cabot")}) và nước Pháp cử <b>Jacques Cartier</b> (${ev("Cartier")}) đi tìm một con đường phía tây bắc tới châu Á; không ai tìm thấy, và không nước nào lập được thuộc địa lâu dài trước thập niên 1600.</p>
      <p><b>Điều làm nên chuyện này</b>: <b>caravel</b>, một loại tàu nhỏ, nhanh có buồm latin (hình tam giác) có thể đi ngược gió; la bàn từ, thiên phan và góc phần tư để xác định vĩ độ; bản đồ tốt hơn; hiểu biết về gió và hải lưu Đại Tây Dương có được từ các chuyến đi ra đảo; vũ khí thuốc súng; và máy in, thứ phổ biến tin tức về mọi chuyến đi.</p>
      <table class="data">
        <tr><th>chuyến đi</th><th>cho</th><th>kết quả</th></tr>
        ${M.VOY.map(v => `<tr><td>${v.who}, ${v.years}</td><td>${v.pow}</td><td>${v.what}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.atl + 0.5, 0, 0.8], az: 0, el: 62, dist: 76 }, lit: 'columbus', look: { voy: 1 }, scene: 'voy',
    fig: "Các chuyến đi",
  },
  {
    kicker: '1.4', title: "Trao đổi Colombo, thám hiểm và chinh phục của Tây Ban Nha", sub: "cây trồng, động vật, vi trùng và đế quốc",
    body: `
      <p class="lede">Sau năm 1492, cây trồng, động vật, con người và bệnh tật vượt Đại Tây Dương theo cả hai chiều: <b>Trao đổi Colombo</b>. Nó làm thay đổi chế độ ăn, cảnh quan và dân số ở cả hai bên đại dương.</p>
      <table class="data">
        <tr><th>tới châu Mỹ</th><th>tới châu Âu, châu Phi và châu Á</th></tr>
        <tr><td>ngựa, bò, lợn, cừu, gà</td><td>ngô, khoai tây, khoai lang, sắn</td></tr>
        <tr><td>lúa mì, lúa gạo, mía, chuối</td><td>cà chua, đậu, bí, ớt, ca cao</td></tr>
        <tr><td>đậu mùa, sởi, cúm; sốt rét và sốt vàng da từ châu Phi</td><td>thuốc lá; bạc và vàng</td></tr>
      </table>
      <p><b>Ở châu Âu</b>, cây trồng châu Mỹ, nhất là ngô và khoai tây, nuôi được nhiều người hơn và giúp dân số tăng; sắn và ngô cũng làm như vậy ở châu Phi. Vàng và bạc châu Mỹ đổ vào Tây Ban Nha rồi sang khắp châu Âu và tới châu Á, đẩy giá lên và giúp châu Âu chuyển <b>từ chế độ phong kiến sang chủ nghĩa tư bản</b>. Tàu thuyền được cải tiến và thương mại có tổ chức hơn, kể cả các <b>công ty cổ phần</b> gộp tiền của nhà đầu tư, đã thay đổi nền kinh tế ở cả hai bên Đại Tây Dương.</p>
      <p><b>Ở châu Mỹ</b>, gia súc và cây trồng của Tây Ban Nha làm thay đổi đất đai và cuộc sống của người sống trên đó: bò và lợn chạy qua ruộng của người bản địa, còn ngựa, lan lên phía bắc trong hai thế kỉ sau, sẽ thay đổi đời sống trên Đại Bình nguyên. Tồi tệ nhất là các <b>dịch bệnh</b>. Người Mỹ bản địa không có miễn dịch với các bệnh của Cựu Thế giới. Đậu mùa đến Hispaniola năm ${M.SMALLPOX.hispaniola} và Tenochtitlan năm ${M.SMALLPOX.mexico}, giết người đi trước cả người Tây Ban Nha.</p>
      <p><b>Bao nhiêu người chết</b> còn tranh cãi, vì không ai đếm. Ước tính cho toàn bán cầu năm 1492 dao động từ ${H.low} triệu đến hơn ${Math.floor(H.high)} triệu; một tổng hợp năm 2019 từ 119 ước tính khu vực cho khoảng ${H.pop1492} triệu (nửa giữa của khoảng ${H.iqr[0]}–${H.iqr[1]} triệu) và khoảng ${H.dead} triệu người chết, tức khoảng ${pct(H.share)}, đến năm 1600. Với miền trung Mexico, số liệu của Borah và Cook giảm từ ${mex(1518)} triệu năm 1518 xuống ${mex(1605)} triệu năm 1605 (đồ thị); các nhà sử học khác bắt đầu từ thấp tới ${M.MEX_RANGE[1519][0]} triệu, nhưng mọi ước tính đều cho thấy một thảm họa.</p>
      <p><b>Chinh phục.</b> <b>Hernán Cortés</b> đổ bộ vào Mexico năm ${ev("Cortés đổ bộ")} với vài trăm người Tây Ban Nha, tranh thủ được hàng chục nghìn đồng minh bản địa, nhất là người <b>Tlaxcala</b>, kẻ thù của người Mexica, và dùng thông dịch viên <b>Malintzin</b> (La Malinche). Moctezuma II tiếp đón ông; người Tây Ban Nha bị đánh bật năm 1520, quay lại, bao vây thành phố và cắt nguồn lương thực, nước, và <b>Tenochtitlan</b> thất thủ năm ${ev("Tenochtitlan thất thủ")}, bị đậu mùa làm suy yếu. <b>Francisco Pizarro</b>, với chưa đến 200 người, bắt vua Inca Atahualpa ở Cajamarca năm ${ev("Cajamarca")}, trong một đế quốc vốn đã bị chia rẽ bởi nội chiến và bệnh tật. Thép, súng và ngựa có ý nghĩa, nhưng <b>đồng minh, dịch bệnh và sự chia rẽ của người bản địa</b> còn quan trọng hơn.</p>
      <p>Các đoàn thám hiểm Tây Ban Nha sau đó tiến lên phía bắc để tìm vàng: Ponce de León tới Florida (1513), Hernando de Soto qua vùng Đông Nam (${ev("de Soto")}–1542), Francisco Vázquez de Coronado qua vùng Tây Nam và lên Đại Bình nguyên (${ev("Coronado")}–1542) để tìm “Bảy Thành phố Cíbola,” và Juan de Oñate vào New Mexico (${ev("Oñate")}).</p>`,
    cam: { target: [ST.ex, 2.3, 0], az: 0, el: 12, dist: 27 }, lit: 'toamericas', look: {}, scene: 'ex',
    fig: "Trao đổi Colombo",
  },
  {
    kicker: '1.5', title: "Lao động, nô lệ và đẳng cấp trong hệ thống thuộc địa Tây Ban Nha", sub: "encomienda, buôn bán nô lệ và các casta",
    body: `
      <p class="lede">Đế quốc Mỹ của Tây Ban Nha vận hành nhờ lao động cưỡng bức: trước hết là của người Mỹ bản địa, sau đó ngày càng nhiều là của người châu Phi bị bắt làm nô lệ. Một thứ bậc theo dòng dõi và tổ tiên, hệ thống casta, phân loại tất cả mọi người trong đó.</p>
      <p><b>Encomienda.</b> Hoàng gia cấp cho những kẻ chinh phục và người định cư (<b>encomendero</b>) quyền đòi <b>cống nạp và lao động</b> từ người bản địa trong một vùng, đổi lại họ phải bảo vệ và dạy Kitô giáo cho người đó (được chính thức hóa năm ${L.encomienda}). Trên thực tế nó có nghĩa là làm việc quá sức trong hầm mỏ và ruộng đồng, và bị ngược đãi. <b>Luật Burgos</b> (${L.burgos}) cố gắng điều chỉnh nó; <b>Luật Mới</b> (${L.newLaws}) cấm bắt người bản địa làm nô lệ và hạn chế encomienda, bất chấp sự phản đối dữ dội của người định cư. Sau đó là các đợt trưng dụng lao động: <b>repartimiento</b> và, ở Peru, <b>mita</b>, lấy từ thuế lao dịch của người Inca, từ năm ${L.mita} đã luân phiên đưa đàn ông bản địa tới các mỏ bạc ở <b>Potosí</b> (được phát hiện năm ${L.potosi}).</p>
      <p><b>Người châu Phi bị bắt làm nô lệ.</b> Khi dân số bản địa sụp giảm, người định cư Tây Ban Nha và Bồ Đào Nha quay sang châu Phi. Thương nhân Bồ Đào Nha đã buôn bán trên bờ biển Tây Phi từ thập niên 1440, và các đồn điền đường của họ ở Madeira và São Tomé là hình mẫu. Họ hợp tác với các vua chúa và thương nhân châu Phi, những người giữ và bán tù nhân, thường là tù binh chiến tranh; chế độ nô lệ ở Tây Phi có tồn tại, nhưng thường không phải là địa vị vĩnh viễn, cha truyền con nối như nó trở thành ở châu Mỹ. Người châu Phi bị bắt làm nô lệ đến Hispaniola từ khoảng ${L.firstAfricans}; từ ${L.asiento}, Hoàng gia cấp phép cho các chuyến hàng đi thẳng từ châu Phi (<b>asiento</b>). Các đồn điền đường ở Brazil, do người châu Phi bị nô dịch làm việc, đã khiến nó trở thành nước sản xuất đường hàng đầu thế giới vào cuối thế kỉ. Đây là <b>chế độ nô lệ tài sản</b>: con người bị coi là tài sản, con cái sinh ra đã là nô lệ.</p>
      <table class="data">
        <tr><th>năm</th><th>người châu Phi bị đưa xuống tàu làm nô lệ</th></tr>
        ${M.EMBARKED.map(([a, b, k]) => `<tr><td>${a}–${b}</td><td>${n(k)}</td></tr>`).join('')}
        <tr><td>1501–1600</td><td>${n(M.EMBARKED_SUM)}</td></tr>
      </table>
      <p>(Ước tính của SlaveVoyages. Đó mới chỉ là sự khởi đầu: tổng cộng khoảng 12.5 triệu người bị đưa xuống tàu, 1501–1866.)</p>
      <p><b>Hệ thống casta.</b> Người Tây Ban Nha xác định, rất tỉ mỉ, địa vị của mọi người trong một dân cư gồm người châu Âu, người châu Phi và người Mỹ bản địa vốn đã hòa huyết ngay từ đầu, nhất là vì phần lớn người Tây Ban Nha di cư thời đầu là đàn ông. Trên cùng là <b>peninsulares</b>, sinh ở Tây Ban Nha; rồi <b>criollos</b>, gốc Tây Ban Nha sinh ở châu Mỹ; rồi những người có tổ tiên hỗn hợp, <b>mestizos</b> (Tây Ban Nha và bản địa), <b>mulattos</b> (Tây Ban Nha và châu Phi) và <b>zambos</b> (châu Phi và bản địa); rồi <b>indios</b>, những người phải nộp cống; và ở dưới cùng là người châu Phi bị nô dịch. Thứ hạng quy định thuế, nghề nghiệp, trang phục và quyền pháp lí. Trật tự khác nhau theo nơi và thời gian, và người ta có di chuyển giữa các hạng, nhưng nguyên tắc, địa vị theo tổ tiên, sẽ tồn tại lâu dài.</p>`,
    cam: { target: [ST.labor + 0.9, 2.6, 0], az: 0, el: 12, dist: 37 }, lit: 'casta', look: {}, scene: 'labor',
    fig: "Lao động và đẳng cấp",
  },
  {
    kicker: '1.6', title: "Tương tác văn hóa", sub: "Người châu Âu, người Mỹ bản địa và người châu Phi",
    body: `
      <p class="lede">Người châu Âu và người Mỹ bản địa nhìn thế giới khác nhau: về tôn giáo, vai trò giới, gia đình, cách dùng đất và quyền lực. Mỗi bên cố hiểu bên kia, thường là hiểu sai, và mỗi bên lấy từ bên kia những gì thấy hữu ích.</p>
      <table class="data">
        <tr><th></th><th>Người châu Âu</th><th>Người Mỹ bản địa (nhiều dân tộc miền đông)</th></tr>
        ${M.ROWS.map(r => `<tr><td>${r.name}</td><td>${r.eu}</td><td>${r.na}</td></tr>`).join('')}
      </table>
      <p><b>Hiểu lầm</b> định hình những năm đầu. Với nhiều dân tộc bản địa, trao đổi hàng hóa củng cố một mối quan hệ và các nghĩa vụ của nó; người châu Âu coi đó là mua bán. Việc cho phép sử dụng đất bị người châu Âu hiểu là bán đứt mãi mãi. Người châu Âu thấy phụ nữ làm ruộng thì cho rằng đàn ông bản địa lười biếng; người bản địa quan sát thì thấy thứ bậc và sự tích trữ của người châu Âu thật lạ.</p>
      <p><b>Tiếp nhận</b> diễn ra hai chiều. Người bản địa dùng công cụ kim loại và ấm đun, vải, súng và, theo thời gian, ngựa; một số chấp nhận Kitô giáo, thường pha trộn nó với tín ngưỡng của mình. Người châu Âu tiếp nhận ngô, thuốc lá, ca nô, giày đi tuyết và các lối mòn của người bản địa, và phụ thuộc vào người dẫn đường, thông dịch viên và lương thực của họ.</p>
      <p><b>Kháng cự và ngoại giao của người bản địa.</b> Khi người châu Âu chiếm thêm đất và lao động, các dân tộc bản địa bảo vệ <b>chủ quyền</b>, sự thịnh vượng, tôn giáo và lối sống của mình bằng <b>đàm phán và liên minh</b> (người Tlaxcala chọn liên minh với Cortés chống người Mexica) và bằng <b>chiến tranh</b>: thủ lĩnh người Taíno Enriquillo cố thủ trong núi Hispaniola từ năm 1519 đến khi có hiệp ước năm 1533; Acoma Pueblo chiến đấu với những người định cư của Oñate năm 1599 và bị phá hủy vì điều đó.</p>
      <p><b>Cuộc tranh luận của châu Âu.</b> Sự tiếp xúc đặt ra câu hỏi người ngoài châu Âu nên được đối xử thế nào. Người Tây Ban Nha đọc cho các dân tộc bị chinh phục bản <b>Requerimiento</b> (1513), một yêu sách bằng tiếng Tây Ban Nha buộc họ phải quy phục Hoàng gia và Giáo hội, nếu không sẽ bị chiến tranh. Tu sĩ Dòng Đa Minh <b>Bartolomé de Las Casas</b>, từng là một encomendero, lập luận rằng người Mỹ bản địa là những con người có lí trí, tự do, cần được cải đạo bằng phương pháp hòa bình, và ghi lại những hành vi tàn bạo trong <i>A Short Account of the Destruction of the Indies</i> (viết năm ${M.DEBATE.written}, in năm ${M.DEBATE.shortAccount}). <b>Juan Ginés de Sepúlveda</b> đáp lại, dẫn Aristotle, rằng họ là “nô lệ bẩm sinh” mà Tây Ban Nha có thể chinh phục một cách chính đáng. Họ tranh luận ở <b>Valladolid</b>, ${M.DEBATE.y0}–${M.DEBATE.y1}; không có phán quyết nào. Những lí lẽ về tôn giáo, văn hóa và, ngày càng nhiều, về <b>chủng tộc</b> được đưa ra để biện minh cho việc khuất phục người Mỹ bản địa và nhất là người châu Phi.</p>
      <p><b>Người châu Phi</b> chống lại chế độ nô lệ công khai, bằng nổi dậy và bỏ trốn (các cộng đồng người chạy trốn, <b>maroon</b>, hình thành ở Hispaniola và Panama), và âm thầm, bằng cách làm chậm công việc và giữ gìn gia đình, ngôn ngữ, âm nhạc và tôn giáo của mình.</p>`,
    cam: { target: [ST.views - 0.8, 0, 0.4], az: 0, el: 54, dist: 38 }, lit: 'native', look: {}, scene: 'views',
    fig: "Hai cách nhìn",
  },
  {
    kicker: '1.7', title: "So sánh trong Giai đoạn 1", sub: "sự tiếp xúc nhìn từ mỗi phía",
    body: `
      <p class="lede">So sánh nghĩa là chỉ ra điểm giống và khác nhau rồi giải thích vì sao. Trong Giai đoạn 1, những so sánh cần biết là giữa các cường quốc châu Âu, và giữa cách người châu Âu và người Mỹ bản địa nhìn nhau, khi nó thay đổi.</p>
      <table class="data">
        <tr><th></th><th>Tây Ban Nha</th><th>Bồ Đào Nha</th><th>Pháp</th><th>Anh</th></tr>
        <tr><td>mục tiêu</td><td>vàng và bạc, cải đạo, đế quốc</td><td>buôn bán với châu Á, vàng và nô lệ châu Phi, đường</td><td>một con đường tới châu Á, rồi cá và lông thú</td><td>một con đường tới châu Á, rồi đất và buôn bán</td></tr>
        <tr><td>đến ${M.PERIOD.to}</td><td>đế quốc từ Mexico đến Chile; St. Augustine (${ev("St. Augustine")}); New Mexico (${ev("Oñate")})</td><td>bờ biển Brazil; pháo đài ở châu Phi và châu Á</td><td>các chuyến đi của Cartier (${ev("Cartier")}–1542); không có thuộc địa lâu dài cho đến Quebec, 1608</td><td>Roanoke thất bại (${ev('Roanoke')}, 1587); Jamestown (${ev("Jamestown")})</td></tr>
        <tr><td>lao động</td><td>encomienda, rồi các đợt trưng dụng và người châu Phi bị nô dịch</td><td>người châu Phi bị nô dịch trên các đồn điền đường</td><td>đối tác buôn bán bản địa</td><td>người định cư (sau này là người làm thuê ràng buộc và người châu Phi bị nô dịch)</td></tr>
        <tr><td>với người bản địa</td><td>chinh phục, cải đạo, hòa huyết (các casta)</td><td>bắt làm nô lệ, rồi dùng lao động châu Phi</td><td>buôn bán và liên minh</td><td>buôn bán, rồi chiến tranh vì đất</td></tr>
      </table>
      <p><b>Điểm giống nhau.</b> Tất cả đều bị thúc đẩy bởi của cải, sự kình địch và tôn giáo; tất cả đều dựa vào hiểu biết và đồng minh bản địa; tất cả đều mang theo bệnh tật. <b>Điểm khác nhau</b> đến từ những gì mỗi bên tìm thấy và mỗi bên muốn. Tây Ban Nha gặp những đế quốc đông dân, nộp cống và có bạc, nên chinh phục và cai trị người bản địa như lao động. Pháp, tìm lông thú, cần thợ săn và đồng minh bản địa hơn là đất. Anh, đến muộn sau thất bại của Tây Ban Nha trên biển năm ${ev("Hạm đội Armada")} và có người để gửi đi, sẽ muốn đất.</p>
      <p><b>Thay đổi theo thời gian.</b> Quan điểm của châu Âu chuyển từ kinh ngạc và hi vọng làm giàu dễ dàng, qua chinh phục, đến cuộc tranh luận Valladolid và trật tự casta. Quan điểm của người bản địa cũng thay đổi: từ tò mò và hi vọng buôn bán hay liên minh chống kẻ thù cũ đến nhận ra một mối đe dọa, được đáp lại bằng ngoại giao, thích nghi và kháng cự. Đến ${M.PERIOD.to}, Đại Tây Dương đã thành một thế giới, nối bởi thương mại, chinh phục và buôn bán nô lệ.</p>
      <p>Hình là cả giai đoạn trên một dải: mỗi sự kiện xuất hiện khi năm đi tới nó, sự kiện của Tây Ban Nha nhô lên phía trên dải và của mọi bên khác treo phía dưới, tô màu theo bên hành động (<span style="color:var(--red)">đỏ</span> Tây Ban Nha, <span style="color:var(--blue)">xanh dương</span> Bồ Đào Nha, xám Anh và Pháp, đen châu Âu nói chung); các thanh trên dải là những cuộc chinh phục người Mexica và Inca, những năm của encomienda, và cuộc Cải cách.</p>`,
    cam: { target: [ST.time - 1.0, 0.6, 0], az: 0, el: 12, dist: 63 }, lit: 'timeline', look: {}, scene: 'time',
    fig: "Cả giai đoạn trên một dải",
  },
];

const ruleFacts = (pow, s) => { const y = M.coverYear(s.c), r = M.RULE.filter(x => x.pow === pow && x.d0 <= y && x.d0 > 1450).map(x => x.name); return [['year', `${Math.round(y)}`], ['latest', r.length ? r[r.length - 1] : '—']]; };
const voyFact = v => () => [['for', v.pow], ['when', v.years], ['what', v.what]];

export const PLATES = {
  spain: { text: "Sự cai trị của Tây Ban Nha ở châu Mỹ, lan từ Caribe tới Mexico (1519–1521), Peru (1532–1533) và xa hơn. Các vùng và niên đại chỉ là gần đúng: một sơ đồ về sự kiểm soát, không phải một cuộc khảo sát.", facts: s => ruleFacts('es', s) },
  portugal: { text: "Bồ Đào Nha: các pháo đài ở Đại Tây Dương và châu Phi từ Ceuta (1415) và Elmina (1482), và bờ biển Brazil phía đông đường Tordesillas.", facts: s => ruleFacts('pt', s) },
  rivals: { text: "Anh, Pháp và Hà Lan: những đối thủ đã thám hiểm nhưng không lập thuộc địa lâu dài nào ở châu Mỹ trong giai đoạn này, cho đến Jamestown năm 1607.", facts: () => [["Anh", `Cabot ${ev("Cabot")}, Roanoke ${ev('Roanoke')}, Jamestown ${ev("Jamestown")}`], ["Pháp", `Cartier ${ev("Cartier")}`]] },
  tordesillas: { text: `Hiệp ước Tordesillas (${M.TORDESILLAS.y}): Tây Ban Nha và Bồ Đào Nha chia thế giới ngoài Kitô giáo theo một kinh tuyến cách quần đảo Cape Verde ${M.TORDESILLAS.leagues} dặm về phía tây, khoảng 46½° T.`, facts: () => [['west', 'Spain'], ['east', "Bồ Đào Nha (nên có Brazil)"]] },
  fleet: { text: "Các hạm đội của Tây Ban Nha đi từ Seville tới Veracruz và về nhà qua Havana và Dòng chảy Vịnh, chở bạc; tàu Bồ Đào Nha chạy từ Lisbon tới châu Phi và Brazil.", facts: () => [['Spain', "Seville – Veracruz – Havana"], ['Portugal', "Lisbon – Elmina – Brazil"]] },
  ...Object.fromEntries(M.VOY.map(v => [v.key, { text: `${v.who}, đi thuyền cho ${v.pow}, ${v.years}: ${v.what}.`, facts: voyFact(v) }])),
  maize: { text: "Nơi trồng ngô: được thuần hóa ở tây nam Mexico khoảng 9,000 năm trước, nó lan lên phía bắc qua hàng nghìn năm. Các vùng và niên đại chỉ là gần đúng.", facts: s => [['year', M.yearText(M.naYear(s.c))], ["trồng ở", M.maizeNow(M.naYear(s.c)).join(', ') || '—']] },
  foragers: { text: "Các dân tộc sống bằng săn bắt, đánh cá và hái lượm: du cư ở Đại Bồn địa và trên Đại Bình nguyên, định cư nơi biển và sông dồi dào, như ở bờ Tây Bắc.", facts: () => [["Đại Bồn địa", "người hái lượm du cư"], ["Đại Bình nguyên", "thợ săn bò rừng"], ["Tây Bắc", "ngư dân định cư"]] },
  aztec: { text: "Tenochtitlan, thủ đô của người Mexica trên một hòn đảo ở Hồ Texcoco, với Templo Mayor ở trung tâm. Người Mexica cai trị một đế quốc gồm các thành bang nộp cống.", facts: () => [['founded', `${S.aztec.founded}`], ['people', S.aztec.pop], ['fell', `${ev("Tenochtitlan thất thủ")}`]] },
  pueblo: { text: "Hẻm Chaco: các đại điện bằng đá của người Puebloan cổ đại, nhiều tầng, với các kiva tròn để hành lễ, nối với nhau bằng đường. Hạn hán góp phần chấm dứt nó.", facts: () => [['flourished', `${S.pueblo.from}–${S.pueblo.to} CN`], ['largest', S.pueblo.rooms]] },
  cahokia: { text: "Cahokia, thành phố lớn nhất của người Mississippi: các gò nền bằng đất quanh các quảng trường, Gò Monks lớn nhất, với một công trình trên đỉnh.", facts: () => [['height', `${S.cahokia.peak} CE`], ['people', S.cahokia.pop], ["Gò Monks", `cao khoảng ${S.cahokia.mound} m`]] },
  iroquois: { text: "Các làng Haudenosaunee: những nhà dài bằng vỏ cây, mỗi nhà là nơi ở của các gia đình có họ hàng thuộc một thị tộc, trong hàng rào cọc, giữa những cánh đồng ngô, đậu và bí.", facts: () => [['nations', S.iroquois.nations.join(', ')], ['descent', "theo dòng mẹ"], ['founded', S.iroquois.founded]] },
  plains: { text: "Đại Bình nguyên: trước khi có ngựa, người ta đi bộ săn bò rừng và di chuyển cùng chó; một số sống trong các làng nông nghiệp dọc các con sông. Ngựa đến cùng người Tây Ban Nha.", facts: () => [['life', "phần lớn du cư"], ['horses', "sau khi tiếp xúc"]] },
  chinook: { text: "Người Chinook, ở hạ lưu sông Columbia: nhà ván tuyết tùng, ca nô khoét từ thân cây, cá hồi và buôn bán rộng khắp. Xã hội phân tầng, với potlatch.", facts: () => [['food', "cá hồi, thú săn, thực vật"], ['homes', "làng cố định"]] },
  places: { text: "Các thị trấn, pháo đài và thủ phủ, mỗi nơi nhô lên vào năm được lập hoặc bị chiếm: màu đỏ của Tây Ban Nha, xanh dương của Bồ Đào Nha, xám của Anh. Roanoke lại chìm xuống: những người định cư đã biến mất khi John White quay lại năm 1590.", facts: s => { const p = M.placeNow(M.coverYear(s.c)); return [['year', `${Math.round(M.coverYear(s.c))}`], ['latest', p ? `${p.name}, ${p.y}` : '—']]; } },
  natrade: { text: "Buôn bán đường dài theo sông vào Cahokia ở thời cực thịnh: đồng từ Hồ Superior, vỏ sò biển từ bờ Vịnh, được làm thành đồ trang sức cho giới thượng lưu.", facts: () => M.NA_TRADE.map(r => [r.name, `từ khoảng ${r.y} CN`]) },
  people: { text: "Người bản địa miền trung Mexico, mỗi hình người là một triệu người theo ước tính của Borah và Cook: từng hình chìm dần khi dân số giảm qua mốc đó.", facts: s => { const y = M.chartYear(s.c); return [['year', `${Math.round(y)}`], ["hình người còn lại", `${Math.ceil(M.mexPop(y))}`]]; } },
  americas: { text: "Châu Mỹ: những gì du nhập (màu đỏ) đã làm thay đổi vùng đất và giết chết phần lớn dân cư.", facts: () => [] },
  oldworld: { text: "Châu Âu, châu Phi và châu Á: những gì du nhập (màu xanh) nuôi sống dân số ngày càng tăng.", facts: () => [] },
  toamericas: { text: "Gia súc, cây trồng và mầm bệnh của Cựu Thế giới được đưa sang châu Mỹ. Bệnh đậu mùa, sởi và cúm tấn công những người chưa có miễn dịch.", facts: s => { const f = M.exInFlight(s.c); return [["đang vượt biển", f ? f.name : '—'], ["bệnh đậu mùa ở Mexico", `${M.SMALLPOX.mexico}`]]; } },
  toworld: { text: "Cây trồng châu Mỹ được đưa sang châu Âu, châu Phi và châu Á: nhất là ngô và khoai tây, giúp dân số tăng.", facts: () => [['staples', "ngô, khoai tây, sắn"], ['luxuries', "ca cao, thuốc lá"]] },
  collapse: { text: "Dân số bản địa miền trung Mexico, theo ước tính của Borah và Cook (cao nhất). Các ước tính thấp hơn bắt đầu từ mức nhỏ hơn, nhưng đều cho thấy sự sụp đổ.", facts: s => { const y = M.chartYear(s.c); return [['year', `${Math.round(y)}`], ['population', `${M.mexPop(y).toFixed(1)} million`], ["mất đi đến năm 1605", pct(M.MEX_FALL)]]; } },
  range: { text: "Khoảng chênh giữa các ước tính của sử gia (bảng của McCaa): năm 1519 từ 4.5 triệu (Rosenblat) đến 30 triệu (cận trên của Cook và Borah); năm 1595 từ 1.1 đến 3.5 triệu.", facts: () => [['1519', `${M.MEX_RANGE[1519][0]}–${M.MEX_RANGE[1519][1]} triệu`], ['1595', `${M.MEX_RANGE[1595][0]}–${M.MEX_RANGE[1595][1]} triệu`]] },
  trade: { text: "Người châu Phi bị bắt làm nô lệ được chở sang châu Mỹ, theo từng phần tư thế kỷ (ước tính của SlaveVoyages). Việc buôn bán tăng lên cùng ngành đường của Brazil.", facts: s => [["số người bị chở đi (hiển thị)", n(M.embarkedSoFar(s.c))], ['1501–1600', n(M.EMBARKED_SUM)]] },
  casta: { text: "Hệ thống casta, xếp hạng theo cách thường thấy: người peninsulares, criollos, mestizos, mulattos và zambos, người indios, người châu Phi bị bắt làm nô lệ. Thứ hạng quy định thuế, lao dịch và quyền lợi; nó thay đổi theo nơi chốn và thời gian.", facts: () => M.CASTA.slice().reverse().map((c, i) => [`${i + 1}`, c.name]) },
  mine: { text: "Cerro Rico ở Potosí, trên dãy Andes: trong nhiều thập kỷ là mỏ bạc giàu nhất thế giới, do những người đàn ông bản địa bị bắt đi làm theo chế độ mita khai thác.", facts: () => [["tìm thấy bạc", `${L.potosi}`], ["chế độ mita được lập", `${L.mita}`]] },
  silver: { text: "Bạc được chở đến Seville bằng các hạm đội chở kho báu, rồi đi tiếp qua châu Âu sang châu Á.", facts: () => [] },
  europe: { text: "Lối sống châu Âu: đất là tài sản tư nhân, một Thượng đế và sứ mệnh cải đạo, gia đình phụ quyền, chế độ quân chủ.", facts: s => { const r = M.rowNow(s.c); return [[r.name, r.eu]]; } },
  native: { text: "Lối sống của người Mỹ bản địa, như ở nhiều dân tộc miền đông (họ rất đa dạng): đất do họ hàng cùng giữ để sử dụng, thần linh trong thiên nhiên, phụ nữ làm nông, hội đồng.", facts: s => { const r = M.rowNow(s.c); return [[r.name, r.na]]; } },
  exchange: { text: "Mỗi bên tiếp nhận những gì thấy hữu ích: ấm đồng, vải và súng theo một chiều; ngô, thuốc lá và xuồng theo chiều kia.", facts: () => M.TRADE.map(t => [t.name, t.to === 'na' ? "đến người Mỹ bản địa" : "đến người châu Âu"]) },
  timeline: { text: "Cả thời kỳ trên một dải, 1490–1610. Ghim: Tây Ban Nha đỏ, Bồ Đào Nha xanh, Anh và Pháp xám, châu Âu nói chung đen.", facts: s => { const y = M.timeYear(s.c), e = M.eventAt(y); return [['year', `${Math.round(y)}`], ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
};
