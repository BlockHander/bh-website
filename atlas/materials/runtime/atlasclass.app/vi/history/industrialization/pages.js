// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US');
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rail = k => M.RAIL[k].km.map(v => `<td>${v == null ? '—' : n(v)}</td>`).join('');
const lvl = k => [1860, 1880, 1900, 1913].map(y => `<td>${M.levelAt(k, y)}</td>`).join('');
const coalRow = r => r.mt.map(v => `<td>${v == null ? '—' : v}</td>`).join('');
const spd = y => M.SPD.find(r => r[0] === y)[1];
const I = M.INVENT;

export const PAGES = [
  {
    kicker: "Chương 6", title: "Công nghiệp hóa và những tác động của nó", sub: `khoảng ${M.UNIT.from}–${M.UNIT.to}`,
    body: `
      <p class="lede">Giữa ${M.UNIT.from} và ${M.UNIT.to}, máy móc, hơi nước và than đã làm châu Âu thay đổi hoàn toàn. Công nghiệp lan từ Anh sang Bỉ, Pháp và các quốc gia Đức, rồi sang phía đông và phía nam; đường sắt nối liền lục địa; hàng chục triệu người chuyển từ làng quê lên thành phố; và người châu Âu tranh luận, bỏ phiếu, biểu tình và chiến đấu về việc thế giới mới nên ra sao.</p>
      <p>Chương này có ba ý lớn. Thứ nhất, <b>Cách mạng Công nghiệp lan từ Đại Anh ra lục địa</b>, nơi nhà nước đóng vai trò lớn hơn trong việc thúc đẩy nó, và một <b>cuộc cách mạng công nghiệp lần thứ hai</b> sau khoảng 1870 đem lại thép, điện, hóa chất và tiêu dùng đại chúng. Thứ hai, công nghiệp hóa <b>thay đổi đời sống thường ngày</b>: nó tạo ra một <b>giai cấp trung lưu</b> và <b>giai cấp công nhân</b> có ý thức về mình, các thành phố chật chội, và những quan niệm mới về gia đình, giới và giải trí. Thứ ba, xã hội mới gặp trật tự chính trị cũ. Những nước thắng Napoléon dựng nên <b>Hòa nhạc châu Âu</b> để ngăn cách mạng; <b>những người theo chủ nghĩa tự do, cấp tiến, dân tộc, xã hội và vô chính phủ</b> thách thức nó, mạnh nhất vào <b>1848</b>; và đến 1914, các chính phủ đã điều tiết nhà máy, xây lại thành phố, cho trẻ em đi học và bảo hiểm cho công nhân.</p>
      <p>Hình vẽ là sự lan truyền đó, ${M.IND.from}–${M.IND.to}: ${red('red')} các vùng công nghiệp của Anh, ${blue('blue')} các vùng của lục địa, mỗi vùng sáng lên vào khoảng thập niên nó trở thành trung tâm công nghiệp cơ giới hóa, và bằng mực là vài tuyến đường sắt đầu tiên và các tuyến trục lớn. Các vùng được vẽ theo vị trí gần đúng: một sơ đồ, không phải một cuộc khảo sát.</p>
      <table class="data">
        <tr><th>đường sắt đã khai thông (km)</th>${M.RAIL_YEARS.map(y => `<th>${y}</th>`).join('')}</tr>
        ${['gb', 'de', 'fr', 'ah', 'ru', 'it'].map(k => `<tr><td>${M.RAIL[k].name}</td>${rail(k)}</tr>`).join('')}
      </table>
      <p>(Fontana Economic History of Europe, được lập bảng trong Internet Modern History Sourcebook.)</p>
      <table class="data">
        <tr><th>chủ đề</th><th></th></tr>
        <tr><td>6.1</td><td>Đặt công nghiệp hóa, nguồn gốc và tác động của nó vào bối cảnh</td></tr>
        <tr><td>6.2</td><td>Sự lan truyền của công nghiệp khắp châu Âu</td></tr>
        <tr><td>6.3</td><td>Công nghiệp hóa làn sóng thứ hai và tác động của nó</td></tr>
        <tr><td>6.4</td><td>Tác động xã hội của công nghiệp hóa</td></tr>
        <tr><td>6.5</td><td>Hòa nhạc châu Âu và chủ nghĩa bảo thủ châu Âu</td></tr>
        <tr><td>6.6</td><td>Phản ứng và các cuộc cách mạng</td></tr>
        <tr><td>6.7</td><td>Các hệ tư tưởng của thay đổi và các phong trào cải cách</td></tr>
        <tr><td>6.8</td><td>Cải cách xã hội thế kỷ 19</td></tr>
        <tr><td>6.9</td><td>Phản ứng và cải cách của các thể chế</td></tr>
        <tr><td>6.10</td><td>Quan hệ nhân quả trong thời đại công nghiệp hóa</td></tr>
      </table>
      <p>Chương 6 chiếm khoảng ${M.UNIT.share} bài thi AP.</p>`,
    cam: { target: [ST.ind + 0.4, 0, 0.6], az: 0, el: 64, dist: 70 }, lit: 'britain', look: { coal: 0, rev: 0 }, scene: 'ind',
    fig: "Công nghiệp và đường sắt lan từ Anh, 1780–1900",
  },
  {
    kicker: '6.1', title: "Đặt công nghiệp hóa, nguồn gốc và tác động của nó vào bối cảnh", sub: "vì sao là Anh, vì sao vào lúc đó, và điều gì theo sau",
    body: `
      <p class="lede">Cách mạng Công nghiệp là sự chuyển từ công cụ thủ công và sức cơ bắp, sức nước và sức gió sang máy móc chạy bằng hơi nước và cấp nhiên liệu bằng than, và từ làm việc tại nhà sang làm việc trong nhà máy. Nó bắt đầu ở Anh vào cuối những năm 1700 và lan khắp châu Âu trong thế kỷ sau ${M.UNIT.from}.</p>
      <p><b>Điều gì có trước.</b> Nó nảy sinh từ những thay đổi trước đó (Chương 1–4): <b>cách mạng thương mại</b> và buôn bán hải ngoại tích lũy vốn và thị trường; <b>cách mạng nông nghiệp</b> (rào đất, luân canh, các cây trồng mới như khoai tây) nuôi được nhiều người hơn bằng ít nông dân hơn; hệ thống <b>phân phối nguyên liệu</b> hay làm việc tại gia, trong đó thương nhân trả tiền cho các gia đình nông thôn kéo sợi và dệt vải tại nhà; và thói quen thí nghiệm của Cách mạng Khoa học.</p>
      <p><b>Trước hết là dệt.</b> Một loạt phát minh cơ giới hóa ngành bông: thoi bay của Kay (${I.kay}), máy kéo sợi jenny của Hargreaves (khoảng ${I.jenny}), khung chạy bằng sức nước của Arkwright (${I.waterframe}) và nhà máy của ông ở Cromford (${I.cromford}), máy kéo sợi mule của Crompton (${I.mule}) và khung dệt cơ của Cartwright (${I.powerloom}). Việc kéo sợi chuyển từ các túp lều vào nhà máy, trước hết bên bờ sông, rồi bên mỏ than.</p>
      <p><b>Hơi nước.</b> Động cơ của Newcomen (${I.newcomen}) bơm nước từ các mỏ nhưng lãng phí nhiên liệu, vì xi lanh duy nhất của nó bị làm nguội ở mỗi hành trình. <b>Bình ngưng riêng</b> của <b>James Watt</b> (cấp bằng sáng chế ${I.watt}) giữ cho xi lanh nóng và giảm lượng than đốt; cùng Matthew Boulton (cộng tác từ ${I.boulton}) ông làm cho động cơ tác dụng kép (${I.doubleAct}) và có thể quay bánh xe (${I.rotary}), nên nó có thể chạy bất kỳ máy nào, ở bất cứ nơi nào than đến được. Việc nấu chảy bằng than cốc của Abraham Darby (${I.darby}) và phương pháp luyện sắt puddling và cán của Henry Cort (${I.cort}) làm sắt trở nên rẻ.</p>
      <p><b>Tác động.</b> Sản lượng tăng và giá giảm; các thành phố lớn lên quanh nhà máy và mỏ; một giai cấp công nhân nhà máy và một giai cấp trung lưu công nghiệp xuất hiện; và nền kinh tế mới đặt ra những câu hỏi, về công việc, tiền công, nhà ở, sức khỏe và quyền lực chính trị, mà phần còn lại của chương này theo dõi. Công nghiệp hóa không đồng đều: năm ${M.LEVEL_YEARS[4]}, công nghiệp bình quân đầu người của Anh gấp hơn ba lần của Pháp.</p>
      <table class="data">
        <tr><th>công nghiệp bình quân đầu người (Anh 1900 = 100)</th><th>1860</th><th>1880</th><th>1900</th><th>1913</th></tr>
        ${['gb', 'be', 'de', 'fr', 'it', 'ru'].map(k => `<tr><td>${M.LEVEL[k].name}</td>${lvl(k)}</tr>`).join('')}
      </table>
      <p>(Ước tính của Paul Bairoch, 1982.)</p>
      <p>Hình vẽ là một động cơ Boulton và Watt của thập niên 1780, được đơn giản hóa: ${red('red')} hơi nước tươi từ nồi hơi đẩy pít-tông, trước hết từ dưới lên rồi từ trên xuống; ${blue('blue')} hơi nước đã dùng được rút sang <b>bình ngưng riêng</b> lạnh; đòn cân bằng lắc, tay quay làm quay bánh đà, và một dây curoa dẫn động một khung kéo sợi.</p>`,
    cam: { target: [ST.engine + 0.4, 2.2, 0], az: 0, el: 16, dist: 36 }, lit: 'condenser', look: {}, scene: 'engine',
    fig: "Động cơ hơi nước của Watt",
  },
  {
    kicker: '6.2', title: "Sự lan truyền của công nghiệp khắp châu Âu", sub: "Anh trước; lục địa theo sau, thường với sự giúp đỡ của nhà nước",
    body: `
      <p class="lede">Anh công nghiệp hóa trước vì có đủ tài nguyên, tiền bạc, nhân lực và chính trị cùng lúc. Lục địa theo sau sau ${M.UNIT.from}, chậm hơn, và với việc các chính phủ làm phần lớn những gì doanh nghiệp tư nhân đã làm ở Anh.</p>
      <p><b>Vì sao là Anh.</b> Nước này có <b>than và quặng sắt</b> ở gần nhau và gần biển; các con sông có thể đi thuyền và, từ những năm 1760, kênh đào; một thị trường nội địa lớn, được bảo hộ và không có thuế nội địa; một đế quốc và một hải quân bảo vệ các thị trường hải ngoại và cung cấp bông thô. Nước này có <b>ngân hàng</b> và thị trường vốn (Ngân hàng Anh, các ngân hàng địa phương, công ty cổ phần), một truyền thống <b>kỹ sư và nhà phát minh</b> thực tiễn được thưởng bằng bằng sáng chế và giải thưởng, và một lực lượng lao động được giải phóng khỏi đất đai nhờ rào đất. <b>Nghị viện</b> của nước này đại diện cho của cải ruộng đất và thương mại, bảo vệ tài sản và thông qua các đạo luật xây kênh đào và đường sắt; khi các nhà sản xuất giành thêm ghế sau 1832, nó bãi bỏ <b>Luật Ngũ cốc</b> (${M.BRITAIN.cornLaws}), thuế quan đánh vào ngũ cốc nhập khẩu, mở cửa nước Anh cho tự do thương mại. <b>Đại Triển lãm</b> năm ${M.BRITAIN.exhibition}, trong <b>Cung điện Pha lê</b> bằng sắt và kính ở Hyde Park, phô bày ưu thế của nước này, với khoảng ${n(M.BRITAIN.exhibitors)} nhà trưng bày.</p>
      <p><b>Lục địa.</b> Chiến tranh và phong tỏa đã kìm hãm nó đến 1815; sau đó nó vay mượn máy móc, thợ máy và tiền của Anh. <b>Bỉ</b>, với than và sắt và một nhà nước xây dựng mạng đường sắt quốc gia từ 1834, công nghiệp hóa trước. <b>Pháp</b> chuyển biến dần dần hơn, với sự hỗ trợ của chính phủ (luật đường sắt năm 1842 để nhà nước xây nền đường còn các công ty tư nhân vận hành các tuyến) và ít làm xáo trộn sản xuất thủ công và nông thôn hơn. Các quốc gia Đức lập một liên minh thuế quan, <b>Zollverein</b> (${M.GERMANY.zollverein}), do Phổ dẫn đầu; nhà kinh tế <b>Friedrich List</b> trong <i>Hệ thống quốc gia</i> (${M.GERMANY.list}) của mình đề xướng thuế quan để bảo vệ “các ngành công nghiệp non trẻ” và một mạng đường sắt quốc gia. Than từ Ruhr và Silesia nuôi sự tăng trưởng nhanh sau 1850.</p>
      <p><b>Sự chậm trễ ở phía đông và phía nam.</b> Tây Ban Nha, miền nam Ý, vùng Balkan, các vùng phía đông của Áo–Hungary và Nga công nghiệp hóa muộn: họ có ít tài nguyên hơn hoặc khó tiếp cận chúng, ít giao thông, giới tinh hoa địa chủ quyền lực, chính phủ yếu hoặc không muốn, và, ở Nga đến 1861, <b>chế độ nông nô</b>. Nông nghiệp vẫn lạc hậu; nạn đói, nợ nần và cơn khát đất tiếp diễn. Trong “Những năm Bốn mươi đói kém”, bệnh mốc sương hủy hoại mùa khoai tây khắp châu Âu, và ở <b>Ireland</b> nạn đói ${M.BRITAIN.ireland[0]}–${M.BRITAIN.ireland[1]} giết chết khoảng một triệu người và đẩy hơn một triệu người ra nước ngoài.</p>
      <table class="data">
        <tr><th>than, triệu tấn mỗi năm</th>${M.COAL_PERIODS.map(p => `<th>${p}</th>`).join('')}</tr>
        ${M.COAL.map(r => `<tr><td>${r.name}</td>${coalRow(r)}</tr>`).join('')}
      </table>
      <p>(Than đá và than non, trung bình hằng năm; Fontana Economic History of Europe.)</p>
      <p>Hình vẽ: sản lượng than, ${M.COAL_PERIODS[0]} đến ${M.COAL_PERIODS[4]}, dưới dạng các cột trên bản đồ, ${red('red')} Vương quốc Anh, ${blue('blue')} lục địa, với các vùng công nghiệp bên dưới.</p>`,
    cam: { target: [ST.ind + 0.4, 1.4, 0.6], az: 0, el: 44, dist: 68 }, lit: 'coal', look: { coal: 1, rev: 0 }, scene: 'coal',
    fig: "Sản lượng than, 1820–1904",
  },
  {
    kicker: '6.3', title: "Công nghiệp hóa làn sóng thứ hai và tác động của nó", sub: "thép, điện, hóa chất và người tiêu dùng",
    body: `
      <p class="lede">Từ khoảng 1870 đến 1914, một <b>cuộc cách mạng công nghiệp lần thứ hai</b> đưa công nghiệp đến nhiều nơi hơn ở châu Âu và làm nó lớn hơn, khoa học hơn và phức tạp hơn: thép thay cho sắt, điện và dầu mỏ bên cạnh hơi nước, các công ty khổng lồ và một thị trường đại chúng.</p>
      <p><b>Những công nghệ mới.</b> Lò chuyển của Henry <b>Bessemer</b> (${M.STEEL.bessemer}) thổi không khí qua gang nóng chảy để đốt cháy carbon, làm ra thép nhanh và rẻ; lò bằng Siemens–Martin (${M.STEEL.openHearth}) và quy trình Gilchrist–Thomas (${M.STEEL.thomas}), có thể dùng quặng giàu phốt pho như quặng Lorraine, theo sau. Thép được dùng làm đường ray, tàu, cầu, dầm và súng; xưởng <b>Krupp</b> ở Essen (thành lập ${M.GERMANY.krupp}) trở thành một trong những công ty lớn nhất thế giới. <b>Điện</b> (máy phát điện, bóng đèn, xe điện và động cơ điện), <b>công nghiệp hóa chất</b> (thuốc nhuộm, phân bón, thuốc, chất nổ), và <b>động cơ đốt trong</b> tạo ra những ngành công nghiệp mới.</p>
      <table class="data">
        <tr><th>năm</th><th>phát minh hoặc bước ngoặt</th></tr>
        ${M.SECOND.map(e => `<tr><td>${e.y}</td><td>${e.what}</td></tr>`).join('')}
      </table>
      <p><b>Các nền kinh tế liên kết.</b> Đường sắt, tàu hơi nước, điện báo và điện thoại nối các thị trường quốc gia lại và tạo nên một nền kinh tế thật sự <b>toàn cầu</b>; toa tàu và tàu thủy làm lạnh chở thịt, và tủ đá giữ nó. Cơ giới hóa và <b>hệ thống nhà máy</b> trở thành cách sản xuất hàng hóa chủ yếu vào năm 1914, và đô thị hóa tăng.</p>
      <p><b>Điều tiết thị trường.</b> Một đợt suy thoái dài với giá cả giảm sau cuộc khủng hoảng 1873 khiến các chu kỳ kinh doanh có vẻ nguy hiểm. Các công ty liên kết thành <b>cartel</b> và tờ-rớt để ấn định giá và sản lượng (nhiều nhất ở Đức); các ngân hàng đầu tư lớn tài trợ cho công nghiệp; và các chính phủ quay lại với <b>thuế quan</b>: Đức vào ${M.GERMANY.tariff}, Pháp vào 1892.</p>
      <p><b>Đức.</b> Công nghiệp của Phổ (than, sắt, đường sắt, Zollverein) cho nó sức mạnh để thống nhất nước Đức vào ${M.GERMANY.empire} (Chương 7); đế quốc mới sau đó công nghiệp hóa với tốc độ rất nhanh dưới sự bảo trợ của chính phủ, với đường sắt nhà nước, trường kỹ thuật và phòng thí nghiệm nghiên cứu. Đến khoảng 1900, nó sản xuất nhiều thép hơn Anh.</p>
      <table class="data">
        <tr><th>gang, nghìn tấn mỗi năm</th>${M.IRON_PERIODS.map(p => `<th>${p}</th>`).join('')}</tr>
        <tr><td>Vương quốc Anh</td>${M.IRON.uk.map(v => `<td>${n(v)}</td>`).join('')}</tr>
        <tr><td>Đức</td>${M.IRON.de.map(v => `<td>${n(v)}</td>`).join('')}</tr>
        <tr><td>Pháp</td>${M.IRON.fr.map(v => `<td>${n(v)}</td>`).join('')}</tr>
        <tr><td>Nga</td>${M.IRON.ru.map(v => `<td>${n(v)}</td>`).join('')}</tr>
      </table>
      <p>(Trung bình hằng năm; Fontana Economic History of Europe.)</p>
      <p><b>Người tiêu dùng.</b> Sản xuất hàng loạt và tiếp thị đại chúng (quảng cáo, <b>cửa hàng bách hóa</b> như Bon Marché ở Paris, catalog đặt hàng qua thư) làm tăng cả nguồn cung lẫn nhu cầu về một loạt hàng tiêu dùng mới: quần áo may sẵn, thực phẩm chế biến và đóng hộp, máy khâu, xe đạp. Mùa màng và thực phẩm tốt hơn giúp dân số tăng, tuổi thọ kéo dài và tỷ lệ tử vong ở trẻ sơ sinh giảm; công nhân có thêm thời gian rảnh, và cùng với nó là những chuyến đi biển, thể thao chuyên nghiệp và du lịch giải trí.</p>
      <p>Hình vẽ là một xưởng thép: lò chuyển thổi (${blue('blue')} không khí qua khối nóng chảy ${red('red')}, ngọn lửa carbon cháy ở miệng lò), nghiêng và rót; các thỏi thép đi đến xưởng cán và ra thành đường ray.</p>`,
    cam: { target: [ST.steel + 1.0, 2.0, 0], az: 0, el: 20, dist: 46 }, lit: 'converter', look: {}, scene: 'steel',
    fig: "Lò chuyển Bessemer và xưởng thép",
  },
  {
    kicker: '6.4', title: "Tác động xã hội của công nghiệp hóa", sub: "giai cấp, thành phố, gia đình và giải trí",
    body: `
      <p class="lede">Công nghiệp hóa tổ chức lại xã hội. Nó chia con người theo vị trí trong nền kinh tế, chủ và quản lý ở một bên và người làm công ăn lương ở bên kia, dồn họ vào các thành phố, và thay đổi cách các gia đình sống, kết hôn, làm việc và vui chơi.</p>
      <p><b>Các giai cấp mới.</b> Ở miền bắc và miền tây châu Âu đã công nghiệp hóa, một sự phân công lao động mới tạo ra các giai cấp có ý thức về mình: <b>giai cấp tư sản</b> (chủ nhà máy, thương nhân, chủ ngân hàng, người làm nghề chuyên môn, và một tầng lớp trung lưu thấp ngày càng đông gồm nhân viên văn phòng và chủ cửa hàng) và <b>giai cấp vô sản</b>, những người làm công ăn lương không sở hữu tư liệu sản xuất. Mỗi giai cấp xây dựng bản sắc của mình trong các hội đoàn: giai cấp trung lưu trong các câu lạc bộ từ thiện, chính trị và xã hội; công nhân trong các hội <b>tương trợ</b> (hữu nghị) và <b>công đoàn</b>. Ở nơi công nghiệp yếu, ở phía nam và phía đông, quý tộc địa chủ vẫn thống trị đến tận thế kỷ hai mươi.</p>
      <p><b>Thành phố.</b> Dân số tăng nhanh: dân số Đại Anh từ khoảng ${M.POP.gb1801} triệu năm 1801 lên khoảng ${M.POP.gb1851} triệu năm 1851, dân số châu Âu từ khoảng ${M.POP.europe1800} triệu lên khoảng ${M.POP.europe1850} triệu. Theo cuộc điều tra dân số 1851, khoảng ${M.URBAN1851}% dân số Anh và Wales sống ở các thị trấn, nước đầu tiên như vậy. Các thành phố lớn nhanh hơn nhà ở, nước hay cống rãnh: các gia đình chen chúc trong hầm và nhà trọ, thường một gia đình một phòng, dùng chung vòi bơm và nhà vệ sinh; bệnh tả và sốt phát ban lan rộng. Friedrich <b>Engels</b> mô tả các khu ổ chuột ở Manchester trong <i>Tình cảnh giai cấp công nhân Anh</i> (${M.ENGELS.y}). Những vùng nông thôn người dân rời đi mất nhân công và thấy cộng đồng của mình suy yếu.</p>
      <p><b>Lao động.</b> Nhà máy áp đặt đồng hồ: ca làm dài, tiền phạt và nhịp độ của máy móc. Trẻ em và phụ nữ làm việc trong nhà máy và mỏ, và Nghị viện bắt đầu hạn chế điều đó:</p>
      <table class="data">
        <tr><th>đạo luật</th><th>nội dung</th></tr>
        <tr><td>Đạo luật Nhà máy, ${M.FACTORY_ACT.y}</td><td>không trẻ em dưới ${M.FACTORY_ACT.minAge} tuổi trong các nhà máy dệt; ${M.FACTORY_ACT.under13} giờ mỗi ngày cho tuổi 9–13, ${M.FACTORY_ACT.under18} giờ cho tuổi 13–18; thanh tra có lương</td></tr>
        <tr><td>Đạo luật Hầm mỏ, ${M.MINES_ACT.y}</td><td>không phụ nữ hay bé gái, và không bé trai dưới ${M.MINES_ACT.boysUnder} tuổi, làm việc dưới lòng đất</td></tr>
        <tr><td>Đạo luật Mười giờ, ${M.TEN_HOURS.y}</td><td>phụ nữ và thanh thiếu niên trong các nhà máy dệt bị giới hạn ${M.TEN_HOURS.hours} giờ mỗi ngày</td></tr>
      </table>
      <p><b>Gia đình và giới.</b> Các gia đình tư sản lấy <b>gia đình hạt nhân</b> và <b>sự sùng bái nội trợ</b> làm trung tâm: những “phạm vi riêng biệt” trong đó người chồng kiếm tiền ở thế giới công cộng còn người vợ quản lý ngôi nhà như một nơi trú ẩn đạo đức và nuôi dạy con (<i>Book of Household Management</i> của Isabella Beeton, ${M.BEETON}). Phụ nữ thuộc giai cấp công nhân thường cũng phải kiếm tiền. Động cơ kinh tế để kết hôn vẫn còn, nhưng lý tưởng của giai cấp trung lưu về <b>hôn nhân bạn bè</b>, dựa trên tình cảm, lan sang người lao động. Đến cuối thế kỷ, tiền lương thực tế cao hơn, chế độ ăn tốt hơn, luật về lao động của phụ nữ và trẻ em, các chương trình phúc lợi và khả năng tiếp cận <b>kiểm soát sinh sản</b> nhiều hơn đã cải thiện đời sống của giai cấp công nhân, và các gia đình ngày càng nhỏ đi.</p>
      <p><b>Giải trí</b> ngày càng xoay quanh gia đình và các nhóm nhỏ, với những không gian mới để vui chơi: công viên công cộng, bảo tàng, nhà hát ca nhạc, nhà hát và nhà hát opera, câu lạc bộ thể thao và sân vận động, bãi biển đến được bằng tàu hỏa du ngoạn, và cửa hàng bách hóa.</p>
      <p>Hình vẽ là một ngày làm việc ở một thị trấn công nghiệp: ${red('red')} công nhân nhà máy rời khu nhà trọ đến nhà máy khi chuông reo và về nhà sau mười hai giờ; người cha ${blue('blue')} thuộc tầng lớp trung lưu đi bộ đến văn phòng trong khi mẹ và con ở lại biệt thự.</p>`,
    cam: { target: [ST.town - 0.4, 1.9, 0], az: 0, el: 24, dist: 46 }, lit: 'tenement', look: {}, scene: 'town',
    fig: "Một ngày ở một thị trấn công nghiệp",
  },
  {
    kicker: '6.5', title: "Hòa nhạc châu Âu và chủ nghĩa bảo thủ châu Âu", sub: "Trật tự của Metternich, 1815–1848",
    body: `
      <p class="lede">Sau Napoléon, những nước thắng trận, Áo, Phổ, Nga và Anh, bắt tay khôi phục và bảo vệ trật tự cũ: các vị vua chính thống, các giáo hội chính thống, và một cán cân quyền lực được giữ bằng cách họp bàn cùng nhau. Hệ thống này, <b>Hòa nhạc châu Âu</b> (hay Hệ thống Hội nghị), tồn tại trong một thế hệ.</p>
      <p><b>Chủ nghĩa bảo thủ</b> trở thành một hệ tư tưởng mạch lạc để phản ứng lại Cách mạng Pháp. Cuốn <i>Suy ngẫm về Cách mạng ở Pháp</i> (${M.BURKE}) của <b>Edmund Burke</b> lập luận rằng xã hội là sự hợp tác giữa người đã khuất, người đang sống và người chưa sinh, và các thể chế kế thừa chứa đựng trí tuệ mà không kế hoạch trừu tượng nào thay thế được; cải cách nên diễn ra chậm. <b>Joseph de Maistre</b> đi xa hơn, bênh vực ngai vàng và bàn thờ, chế độ quân chủ chuyên chế và quyền uy của giáo hoàng. Những người bảo thủ tin rằng bản chất con người có khiếm khuyết và không thể hoàn thiện, nên trật tự cần quyền uy, truyền thống và tôn giáo.</p>
      <p><b>Hòa ước.</b> Tại <b>Hội nghị Viên</b> (${M.VIENNA.from}–${M.VIENNA.to}), bộ trưởng ngoại giao Áo, Hoàng thân <b>Klemens von Metternich</b>, ngoại trưởng Anh Castlereagh, Sa hoàng Aleksandr I và nhà ngoại giao Pháp Talleyrand đã khôi phục nhà Bourbon ở Pháp và Tây Ban Nha, bao quanh nước Pháp bằng những nước láng giềng mạnh hơn, và tìm kiếm một <b>cán cân quyền lực</b>. Nga, Áo và Phổ lập <b>Liên minh Thần thánh</b> (${M.VIENNA.holy}), cam kết cai trị như những quân vương Kitô giáo; bốn nước thắng trận gia hạn <b>Liên minh Tứ cường</b> (${M.VIENNA.quadruple}) và đồng ý họp trong các hội nghị. Pháp được kết nạp vào ${M.VIENNA.aix}.</p>
      <p><b>Dập tắt sự thay đổi.</b> Metternich dùng Hòa nhạc châu Âu để chống lại các phong trào tự do và dân tộc. <b>Các Sắc lệnh Karlsbad</b> (${M.VIENNA.carlsbad}) kiểm duyệt báo chí và giám sát các trường đại học của Liên bang Đức. Tại <b>Troppau</b> (${M.VIENNA.troppau}), các cường quốc phía đông tuyên bố quyền can thiệp chống cách mạng ở các quốc gia khác; quân đội Áo nghiền nát các cuộc cách mạng ở <b>Napoli</b> và <b>Piemonte</b> (${M.VIENNA.laibach}), và năm 1823 một đội quân Pháp khôi phục quyền cai trị chuyên chế của Fernando VII ở <b>Tây Ban Nha</b>. Anh, nơi chính phủ nghị viện không muốn làm cảnh sát cho châu Âu, đoạn tuyệt với các hội nghị sau Verona (${M.VIENNA.verona}). Các vị vua được khôi phục củng cố các giáo hội chính thống, và ở nhiều quốc gia, những người bảo thủ nắm quyền đến 1848.</p>
      <p>Hình vẽ là châu Âu, ${M.CONCERT.from}–${M.CONCERT.to}: ${red('red')} các cường quốc phía đông, ${blue('blue')} Anh, Pháp màu xám, gia nhập năm 1818; các ghim mực tại các hội nghị khi chúng họp; các cuộc hành quân của quân đội Áo và Pháp.</p>`,
    cam: { target: [ST.order + 0.4, 0, 0.6], az: 0, el: 64, dist: 70 }, lit: 'austria', look: { coal: 0, rev: 0 }, scene: 'concert',
    fig: "Hòa nhạc châu Âu, 1814–1825",
  },
  {
    kicker: '6.6', title: "Phản ứng và các cuộc cách mạng", sub: "1820, 1830, 1848, và cải cách từ trên xuống ở Nga",
    body: `
      <p class="lede">Những người theo chủ nghĩa tự do, dân tộc và cấp tiến không chấp nhận hòa ước Viên. Ba làn sóng cách mạng, vào những năm 1820, vào 1830 và vào 1848, đã thử thách Hòa nhạc châu Âu, và làn sóng cuối cùng đã phá vỡ nó.</p>
      <p><b>Những năm 1820.</b> Các sĩ quan quân đội ép các vua Tây Ban Nha (1820), Napoli (1820) và Piemonte (1821) chấp nhận hiến pháp, nhưng Áo và Pháp dập tắt chúng. <b>Chiến tranh giành độc lập của Hy Lạp</b> (từ 1821) thắng lợi, vì Anh, Pháp và Nga, vì đồng cảm với người Hy Lạp theo Kitô giáo và vì lợi ích của chính mình, đã tiêu diệt hạm đội Ottoman–Ai Cập tại Navarino (1827); Hy Lạp độc lập năm 1830. Ở Nga, <b>cuộc nổi dậy Tháng Chạp</b> (tháng 12 năm ${M.RUSSIA.decembrists}), do các sĩ quan tự do muốn có hiến pháp, bị Nikolai I dập tắt ngay trong ngày.</p>
      <p><b>1830.</b> Ở Paris, <b>Cách mạng Tháng Bảy</b> lật đổ Charles X, người đã tìm cách cai trị bằng sắc lệnh, và đưa Louis-Philippe lên làm “vua công dân” lập hiến. Người Bỉ nổi dậy chống sự cai trị của Hà Lan và giành độc lập. <b>Cuộc nổi dậy của Ba Lan</b> chống Nga (1830–1831) bị dập tắt, và Ba Lan mất hiến pháp.</p>
      <p><b>1848, mùa xuân của các dân tộc.</b> Mùa màng thất bát (Những năm Bốn mươi đói kém), giá lương thực cao và thất nghiệp kết hợp với sự bất mãn về trật tự chính trị. Cách mạng nổ ra ở Palermo vào tháng 1 và ở Paris vào tháng 2 (<b>Đệ nhị Cộng hòa</b>, với phổ thông đầu phiếu cho nam giới), rồi vào tháng 3 ở Viên (Metternich bỏ trốn), Budapest, Berlin, Milano và Venezia. <b>Nghị viện Frankfurt</b> họp để thống nhất nước Đức theo một bản hiến pháp. Nhưng những người cách mạng chia rẽ, người tự do chống người cấp tiến và công nhân (Những ngày Tháng Sáu ở Paris), dân tộc này chống dân tộc kia; quân đội vẫn trung thành với các vị vua của mình. Đến cuối 1849, quân đội Áo, Phổ, Nga và Pháp đã khôi phục trật tự gần như khắp nơi. Tuy vậy chế độ nông nô đã bị bãi bỏ ở Đế quốc Áo, Phổ giữ được hiến pháp, và <b>Hòa nhạc châu Âu</b> đã sụp đổ; trong những năm 1850, các cường quốc của nó đánh nhau (Chương 7).</p>
      <p><b>Nga: cải cách từ trên xuống.</b> Sau thất bại trong Chiến tranh Krym, <b>Aleksandr II</b> giải phóng nông nô (${M.RUSSIA.emancipation}), lập các hội đồng địa phương dân bầu (zemstvo, ${M.RUSSIA.zemstvos}) và cải cách tòa án và quân đội. Nông dân được giải phóng phải trả tiền chuộc và vẫn bị ràng buộc với công xã làng; cải cách nâng cao những hy vọng mà nó không đáp ứng được, và những người cách mạng ám sát sa hoàng năm ${M.RUSSIA.assassinated}. Với tư cách bộ trưởng tài chính (${M.RUSSIA.witteFrom}–${M.RUSSIA.witteTo}), <b>Sergei Witte</b> thúc đẩy công nghiệp hóa do nhà nước dẫn dắt, bằng các khoản vay nước ngoài, thuế quan và Đường sắt xuyên Siberia (khởi công ${M.RUSSIA.transSib}). Thất bại trước Nhật Bản và vụ thảm sát “Chủ nhật Đẫm máu” châm ngòi <b>Cách mạng ${M.RUSSIA.bloodySunday}</b>; Nikolai II nhượng bộ một Duma dân bầu trong Bản Tuyên ngôn Tháng Mười, và <b>Pyotr Stolypin</b> (thủ tướng ${M.RUSSIA.stolypinFrom}–${M.RUSSIA.stolypinTo}) kết hợp đàn áp với cải cách ruộng đất.</p>
      <p>Hình vẽ: các cuộc cách mạng 1820–1849 nhô lên vào ${red('red')} trong những tháng của chúng, làn sóng 1848 được làm chậm lại để có thể theo dõi từng tuần của nó, và chuyển ${blue('blue')} khi chúng bị dập tắt.</p>`,
    cam: { target: [ST.order + 0.4, 0, 0.6], az: 0, el: 64, dist: 70 }, lit: 'revolts', look: { coal: 0, rev: 1 }, scene: 'rev',
    fig: "Các cuộc cách mạng, 1820–1849",
  },
  {
    kicker: '6.7', title: "Các hệ tư tưởng của thay đổi và các phong trào cải cách", sub: "người tự do, cấp tiến, xã hội và vô chính phủ",
    body: `
      <p class="lede">Cú sốc kép của Cách mạng Pháp và Cách mạng Công nghiệp sinh ra những “chủ nghĩa” định hình chính trị trong một thế kỷ. Mỗi chủ nghĩa trả lời hai câu hỏi theo cách khác nhau: ai nên cai trị, và ai nên sở hữu.</p>
      <p><b>Chủ nghĩa tự do</b> nhấn mạnh chủ quyền nhân dân, quyền cá nhân (ngôn luận, báo chí, tôn giáo, tài sản), hiến pháp và pháp quyền, và trong kinh tế là thị trường tự do và tư lợi khai sáng. <b>Chủ nghĩa vị lợi</b> của <b>Jeremy Bentham</b> đánh giá luật pháp bằng việc chúng có đem lại “hạnh phúc lớn nhất cho số đông lớn nhất” hay không. <b>Liên đoàn Chống Luật Ngũ cốc</b> của Manchester (${M.TEXTS.acll}), do Richard Cobden và John Bright lãnh đạo, vận động cho tự do thương mại. <b>John Stuart Mill</b> bênh vực tự do cá nhân trước nhà nước và đa số (<i>Bàn về tự do</i>, ${M.TEXTS.onLiberty}) và, cùng Harriet Taylor, sự bình đẳng của phụ nữ (<i>Sự nô dịch phụ nữ</i>, ${M.TEXTS.subjection}). Những người tự do tranh luận xem sự tham gia nên đi xa đến đâu; phần lớn muốn quyền bầu cử giới hạn ở đàn ông có tài sản và học vấn.</p>
      <p><b>Những người cấp tiến</b> ở Anh và <b>những người cộng hòa</b> trên lục địa đòi phổ thông đầu phiếu cho nam giới và quyền công dân đầy đủ không phân biệt của cải. Hiến chương Nhân dân của <b>phong trào Hiến chương</b> (${M.TEXTS.charter}) có ${M.TEXTS.charterPoints} điểm, trong đó có quyền bầu cử cho mọi người đàn ông, bỏ phiếu kín và trả lương cho nghị sĩ; Nghị viện bác bỏ các kiến nghị quần chúng của họ. Một số lập luận rằng các quyền nên mở rộng cho phụ nữ: cuốn <i>Liên hiệp công nhân</i> (${M.TEXTS.tristan}) của <b>Flora Tristan</b> gắn giải phóng công nhân với giải phóng phụ nữ.</p>
      <p><b>Những người xã hội chủ nghĩa</b> kêu gọi phân phối lại của cải và tài nguyên của xã hội. <b>Những người xã hội chủ nghĩa không tưởng</b> hình dung các cộng đồng hợp tác: <b>Henri de Saint-Simon</b> một xã hội do các nhà khoa học và nhà công nghiệp điều hành vì người nghèo nhất, <b>Charles Fourier</b> những “phalanstère” tự cung tự cấp, <b>Robert Owen</b> thị trấn nhà máy mẫu mực của ông ở <b>New Lanark</b>. <b>Karl Marx</b> và <b>Friedrich Engels</b> gạt họ đi như những kẻ mơ mộng và đưa ra chủ nghĩa xã hội “khoa học”: trong <i>Tuyên ngôn của Đảng Cộng sản</i> (${M.TEXTS.manifesto}) và <i>Tư bản</i> (${M.TEXTS.capital}), lịch sử là cuộc đấu tranh giai cấp do kinh tế thúc đẩy, chủ nghĩa tư bản bóc lột giai cấp vô sản, và công nhân sẽ lật đổ nó, xóa bỏ chế độ tư hữu về tư liệu sản xuất và, cuối cùng, tiến tới một xã hội không giai cấp. Những người Marx về sau gồm <b>Clara Zetkin</b>, một lãnh đạo của phụ nữ xã hội chủ nghĩa, và <b>Rosa Luxemburg</b>, một nhà phê phán cách mạng của chủ nghĩa cải lương.</p>
      <p><b>Những người vô chính phủ</b> cho rằng mọi chính quyền đều không cần thiết và áp bức, và cần bị lật đổ và thay bằng sự hợp tác tự nguyện. <b>Mikhail Bakunin</b> đấu với Marx để giành quyền kiểm soát Quốc tế thứ nhất; cuốn <i>Suy nghĩ về bạo lực</i> (${M.TEXTS.reflections}) của <b>Georges Sorel</b> ca ngợi tổng đình công. Một số người vô chính phủ chuyển sang ám sát: một tổng thống Pháp, một hoàng hậu Áo và một vua Ý bị giết trong những năm 1890 và 1900.</p>
      <table class="data">
        <tr><th>hệ tư tưởng</th><th>mong muốn</th><th>tên tuổi</th></tr>
        ${M.IDEAS.map(m => `<tr><td>${m.name}</td><td>${m.what}</td><td>${m.who}</td></tr>`).join('')}
      </table>
      <p>Hình vẽ đặt chúng trên các bệ, ${blue('blue')} các câu trả lời tự do và cấp tiến về quyền bầu cử, ${red('red')} các câu trả lời xã hội chủ nghĩa về tài sản, màu xám là sự bác bỏ nhà nước của chủ nghĩa vô chính phủ.</p>`,
    cam: { target: [ST.ideas, 0.6, 0.6], az: 0, el: 30, dist: 46 }, lit: 'marxist', look: {}, scene: 'ideas',
    fig: "Các hệ tư tưởng của thay đổi",
  },
  {
    kicker: '6.8', title: "Cải cách xã hội thế kỷ 19", sub: "các đảng đại chúng, công đoàn, nữ quyền và các nhà cải cách",
    body: `
      <p class="lede">Đến cuối thế kỷ mười chín, những vấn đề của xã hội công nghiệp được thúc đẩy không chỉ trong sách vở, mà bởi hàng triệu người có tổ chức: các đảng chính trị đại chúng, công đoàn, các phong trào phụ nữ và các chiến dịch tôn giáo và nhân đạo.</p>
      <p><b>Các đảng có cơ sở quần chúng.</b> Khi quyền bầu cử mở rộng (các đạo luật cải cách của Anh năm 1832, 1867 và 1884; phổ thông đầu phiếu cho nam giới ở Đệ tam Cộng hòa Pháp và cho Reichstag của Đức), các đảng trở thành những phương tiện cải cách tinh vi, có đảng viên, báo chí và chi nhánh địa phương: <b>Đảng Bảo thủ</b> và <b>Đảng Tự do</b> ở Anh; những người Bảo thủ, cộng hòa và <b>Xã hội chủ nghĩa</b> ở Pháp.</p>
      <p><b>Công đoàn và đảng của công nhân.</b> Các công đoàn, hợp pháp ở Anh từ 1824–1825, phát triển từ các nghề thủ công lành nghề đến các “công đoàn mới” đại chúng của công nhân bốc dỡ cảng và công nhân khí đốt (cuộc đình công bến tàu London, 1889), và chuyển sang chính trị. Công nhân xã hội chủ nghĩa Đức đoàn kết tại Gotha năm ${M.PARTIES.gotha}; Bismarck cấm họ theo <b>Đạo luật Chống Xã hội chủ nghĩa</b> (${M.ANTISOC.from}–${M.ANTISOC.to}), nhưng các đại biểu của họ vẫn được bầu, và <b>Đảng Dân chủ Xã hội (SPD)</b> trở thành đảng lớn nhất của Đức năm ${M.SPD[M.SPD.length - 1][0]}. Các công đoàn Anh lập Ủy ban Đại diện Lao động (${M.PARTIES.lrc}), tức <b>Đảng Lao động</b> từ ${M.PARTIES.labour}. <b>Đảng Công nhân Dân chủ Xã hội Nga</b> (${M.PARTIES.rsdlp}) chia thành phái Bolshevik và Menshevik vào ${M.PARTIES.split}.</p>
      <table class="data">
        <tr><th>Cuộc bầu cử Reichstag</th>${M.SPD.map(([y]) => `<th>${y}</th>`).join('')}</tr>
        <tr><td>SPD % số phiếu</td>${M.SPD.map(([, p]) => `<td>${p}</td>`).join('')}</tr>
      </table>
      <p><b>Những nhà nữ quyền</b> đòi các quyền pháp lý, kinh tế và chính trị cho phụ nữ và điều kiện làm việc tốt hơn. <b>Barbara Leigh Smith Bodichon</b> vận động cho quyền tài sản của phụ nữ có chồng và giúp thành lập Girton College; <b>Josephine Butler</b> lãnh đạo cuộc đấu tranh chống các Đạo luật Bệnh truyền nhiễm, vốn bắt những phụ nữ bị nghi hành nghề mại dâm phải khám cưỡng bức (bãi bỏ ${M.PARTIES.cdRepeal}). Emmeline <b>Pankhurst</b> và các con gái bà lập <b>Liên minh Xã hội và Chính trị Phụ nữ</b> (${M.PARTIES.wspu}), mà các “suffragette” chiến đấu đập vỡ cửa sổ, tuyệt thực và bị ép ăn trong tù.</p>
      <p><b>Cải cách phi chính phủ</b>, phần lớn mang tính tôn giáo, giúp đỡ người nghèo và hoạt động để chấm dứt chế độ nô lệ và nông nô: <b>phong trào Trường Chủ nhật</b> dạy trẻ em lao động biết đọc; phong trào <b>tiết chế</b> chống rượu; những người <b>bãi nô</b> Anh giành được việc chấm dứt buôn bán nô lệ (${M.PARTIES.slaveTrade}) và chế độ nô lệ trong đế quốc (${M.PARTIES.slavery}).</p>
      <p>Hình vẽ là tỷ lệ phiếu của SPD, ${M.SPD[0][0]}–${M.SPD[M.SPD.length - 1][0]}, vào ${red('red')}: nó gần như tăng gấp đôi từ ${spd(1887)}% lên ${spd(1890)}% khi lệnh cấm chấm dứt, và đạt ${spd(1912)}% năm 1912. Dải ${blue('blue')} là Đạo luật Chống Xã hội chủ nghĩa.</p>`,
    cam: { target: [ST.spd, 4.6, 0], az: 0, el: 6, dist: 44 }, lit: 'spd', look: {}, scene: 'spd',
    fig: "Tỷ lệ phiếu của SPD, 1877–1912",
  },
  {
    kicker: '6.9', title: "Phản ứng và cải cách của các thể chế", sub: "từ tự do kinh doanh đến nhà nước can thiệp",
    body: `
      <p class="lede">Những người tự do thuở đầu muốn chính phủ để mặc nền kinh tế. Đến 1914, các chính phủ tự do và bảo thủ như nhau đều làm sạch thành phố, tuần tra đường phố, cho mọi trẻ em đi học và bảo hiểm cho công nhân: <b>chủ nghĩa tự do chuyển từ tự do kinh doanh sang can thiệp</b>.</p>
      <p><b>Y tế công cộng.</b> Bệnh tả tấn công Anh năm 1832 và lần nữa năm 1848–1849. <i>Báo cáo về tình trạng vệ sinh của dân lao động</i> (${M.CITY.chadwick}) của <b>Edwin Chadwick</b> gắn bệnh tật với rác bẩn, cống rãnh tồi và nước xấu, và lập luận rằng phòng bệnh rẻ hơn cứu trợ người nghèo; <b>Đạo luật Y tế Công cộng</b> (${M.CITY.health}) cho phép các thị trấn lập ban y tế. Sau “Đại hôi thối” năm ${M.CITY.stink}, London xây hệ thống cống lớn của Joseph Bazalgette. Các thành phố đặt đường ống nước và cống, lát đường và thắp sáng bằng khí đốt, mở công viên, xây nhà ở công cộng và chạy xe điện.</p>
      <p><b>Tái thiết kế đô thị.</b> Ở Paris, dưới thời Napoléon III, tỉnh trưởng <b>Georges Haussmann</b> (${M.CITY.haussmannFrom}–${M.CITY.haussmannTo}) mở những đại lộ rộng và thẳng xuyên qua các khu thời trung cổ chật chội, xây dọc hai bên những dãy nhà chung cư đồng nhất, và đặt cống và ống nước bên dưới: lành mạnh hơn, hoành tráng hơn và dễ cho quân đội kiểm soát hơn những con ngõ hẹp nơi những người cách mạng đã dựng chướng ngại vật năm 1830 và 1848. Đại lộ Ringstrasse của Viên thay cho các bức tường cũ.</p>
      <p><b>Trật tự.</b> <b>Cảnh sát Thủ đô</b> (${M.CITY.police}) của Robert Peel cho London một lực lượng mặc đồng phục, và các thành phố khác theo sau; các nhà cải cách như Elizabeth Fry thúc giục có những nhà tù sạch hơn nhằm cải tạo chứ không chỉ trừng phạt.</p>
      <p><b>Trường học.</b> Các nhà cải cách cổ vũ giáo dục công bắt buộc vì trật tự công cộng, sự thống nhất quốc gia và lực lượng lao động lành nghề: Đạo luật Giáo dục của Anh (${M.CITY.forster}), bắt buộc từ ${M.CITY.compulsory}; các luật Ferry của Pháp (${M.CITY.ferry[0]}–${M.CITY.ferry[1]}), trường tiểu học miễn phí, bắt buộc và thế tục; Phổ đã yêu cầu đi học từ những năm 1700.</p>
      <p><b>Bảo hiểm xã hội.</b> Để lôi kéo công nhân khỏi chủ nghĩa xã hội, nước Đức của <b>Bismarck</b> lập bảo hiểm ốm đau (${M.CITY.sickness}), tai nạn (${M.CITY.accident}) và tuổi già và tàn tật (${M.CITY.oldAge}), hệ thống quốc gia đầu tiên. Đảng Tự do Anh theo sau với lương hưu tuổi già (${M.CITY.pensions}) và Đạo luật Bảo hiểm Quốc gia (${M.CITY.insurance}). Các chính phủ hành động dưới áp lực của dư luận, của các cá nhân nổi bật và các tổ chức từ thiện, và vì sợ mất trật tự.</p>
      <p>Hình vẽ là mặt cắt một con phố: khu phố cũ bị phá, một cống ngầm được đào bên dưới, nước của nó vào ${blue('blue')}; các dãy nhà của đại lộ và đèn khí nhô lên vào ${red('red')}.</p>`,
    cam: { target: [ST.city, 0.4, 0], az: 0, el: 30, dist: 42 }, lit: 'sewer', look: {}, scene: 'city',
    fig: "Thành phố được làm lại",
  },
  {
    kicker: '6.10', title: "Quan hệ nhân quả trong thời đại công nghiệp hóa", sub: "công nghệ, xã hội và chính trị",
    body: `
      <p class="lede">Quan hệ nhân quả nghĩa là giải thích vì sao một việc xảy ra, phân biệt nguyên nhân chính với nguyên nhân phụ, và lần theo một kết quả đến những kết quả của chính nó. Chương 6 là một tập hợp các chuỗi bắt đầu từ công nghệ mới và kết thúc ở chính trị mới.</p>
      <table class="data">
        <tr><th>nguyên nhân</th><th>kết quả</th></tr>
        <tr><td>năng lượng hơi nước, ngành dệt cơ giới hóa, than và sắt</td><td>nhà máy, một giai cấp công nhân và một giai cấp trung lưu công nghiệp</td></tr>
        <tr><td>đường sắt, điện báo, tàu hơi nước</td><td>các nền kinh tế quốc gia liên kết, đô thị hóa, một thị trường toàn cầu</td></tr>
        <tr><td>sự hỗ trợ của nhà nước: Zollverein, thuế quan, đường sắt nhà nước</td><td>công nghiệp hóa lục địa; một nước Đức mạnh và thống nhất</td></tr>
        <tr><td>chế độ nông nô, giới tinh hoa địa chủ, giao thông kém</td><td>sự chậm trễ của Đông và Nam Âu; nạn đói và di cư</td></tr>
        <tr><td>thành phố chật chội, mất vệ sinh và lao động nhà máy khắc nghiệt</td><td>các hệ tư tưởng mới; công đoàn và các đảng của công nhân; các luật cải cách</td></tr>
        <tr><td>sự đàn áp của phe bảo thủ và khủng hoảng kinh tế</td><td>các cuộc cách mạng 1830 và 1848; sự chấm dứt của Hòa nhạc châu Âu</td></tr>
        <tr><td>sự lớn mạnh của chủ nghĩa xã hội và nỗi sợ cách mạng</td><td>bảo hiểm xã hội, trường học và nhà nước can thiệp</td></tr>
      </table>
      <p><b>Ảnh hưởng của đổi mới.</b> Công nghệ mới thay đổi nhiều hơn là sản xuất. Đường sắt tạo ra các thị trường quốc gia và giúp nhà nước di chuyển quân đội; sách báo in rẻ và điện báo làm cho chính trị đại chúng và báo chí đại chúng có thể xảy ra; y học và vệ sinh giảm số người chết và giúp dân số tăng; và của cải và vũ khí của công nghiệp cho các nhà nước châu Âu phương tiện để mở rộng ra nước ngoài (Chương 7).</p>
      <p><b>Sự tiếp nối và thay đổi.</b> Các vị vua, quý tộc và giáo hội vẫn giữ nhiều quyền lực năm 1914, nhất là ở Trung và Đông Âu; nhưng họ cai trị những xã hội đô thị hơn, biết chữ hơn, có tổ chức hơn và đòi hỏi chính trị nhiều hơn so với năm 1815. Các sử gia vẫn tranh luận về cái giá phải trả: người lạc quan nhấn mạnh tiền lương thực tế tăng sau khoảng 1850; người bi quan nhấn mạnh sự chen chúc, bệnh tật và bất an của những thế hệ đầu tiên.</p>
      <p>Hình vẽ là cả thời đại trên một đường kẻ: mỗi sự kiện nhô lên vào năm của nó trong hàng của nó, ${red('red')} công nghiệp và kinh tế, ${blue('blue')} xã hội và cải cách, màu xám là chính trị và cách mạng, và các cung nối các nguyên nhân với kết quả của chúng.</p>`,
    cam: { target: [ST.cause + 0.6, 0.6, -3.4], az: 0, el: 58, dist: 112 }, lit: 'causes', look: {}, scene: 'cause',
    fig: "Thời đại công nghiệp trên một đường kẻ",
  },
];

const P0 = (k, list) => list.find(x => x.key === k);
const coalFacts = (s, key) => { const row = M.COAL.find(r => r.key === key), y = M.indYear(s.c, 1); return [['period', M.COAL_PERIODS[Math.max(0, M.coalPeriod(y))]], ["triệu tấn", M.coalNow(row, y).toFixed(1)]]; };

export const PLATES = {
  britain: { text: "Các vùng công nghiệp của Anh: các nhà máy bông Lancashire quanh Manchester, sắt của Black Country và các ngành kim loại của Birmingham, len Yorkshire, than và sắt của Nam Wales và Tyneside, cơ khí và đóng tàu của Clydeside.", facts: s => { const y = M.indYear(s.c); return [['year', `${Math.round(y)}`], ["Đường sắt của Anh, 1840", `${n(M.railAt('gb', 1840))} km`]]; } },
  continent: { text: "Công nghiệp trên lục địa: Wallonie của Bỉ trước tiên; rồi bắc Pháp, Alsace, Sachsen, Ruhr, Silesia và Bohemia; Catalunya; cuối cùng là bắc Ý, Ba Lan thuộc Nga, Sankt-Peterburg, Moskva và Donbas.", facts: s => { const d = M.districtNow(M.indYear(s.c)); return [['latest', d ? `${d.name} (${d.y}s)` : '—']]; } },
  railways: { text: "Vài tuyến đường sắt đầu tiên (Stockton và Darlington, 1825; Liverpool và Manchester, 1830; Bruxelles–Mechelen và Nürnberg–Fürth, 1835) và các tuyến trục lớn cùng đường hầm xuyên dãy Alps.", facts: () => [["Đức, 1840 → 1900", `${n(M.railAt('de', 1840))} → ${n(M.railAt('de', 1900))} km`], ["Nga, 1840 → 1900", `${n(M.railAt('ru', 1840))} → ${n(M.railAt('ru', 1900))} km`]] },
  coal: { text: "Than đá và than non khai thác mỗi năm, tính bằng triệu tấn: nhiên liệu của động cơ hơi nước, xưởng sắt và nhà máy khí đốt. Anh dẫn đầu suốt thế kỷ; sản lượng của Đức tăng nhanh nhất sau 1860.", facts: s => coalFacts(s, 'uk').slice(0, 1).concat(M.COAL.map(r => [r.name, M.coalNow(r, M.indYear(s.c, 1)).toFixed(1)])) },
  enginehouse: { text: "Một động cơ quay Boulton và Watt của thập niên 1780, được đơn giản hóa: nồi hơi, xi lanh tác dụng kép, bình ngưng riêng, đòn cân bằng, và tay quay cùng bánh đà làm quay máy móc của nhà máy.", facts: () => [["Newcomen", `${I.newcomen}`], ["Bình ngưng của Watt", `${I.watt}`], ["Boulton và Watt", `from ${I.boulton}`]] },
  boiler: { text: "Nồi hơi: lửa than biến nước thành hơi nước ở áp suất cao hơn không khí một chút. Động cơ hơi nước gắn công nghiệp với than.", facts: () => [['fuel', 'coal']] },
  cylinder: { text: "Xi lanh. Động cơ tác dụng kép của Watt (1782) cho hơi nước vào phía trên và phía dưới pít-tông lần lượt, nên nó đẩy ở cả hai hành trình.", facts: s => [['now', M.strokeUp(s.c) ? "hơi nước ở dưới: pít-tông đi lên" : "hơi nước ở trên: pít-tông đi xuống"]] },
  condenser: { text: "Bình ngưng riêng của Watt (1769): hơi nước đã dùng được rút vào một bình giữ lạnh trong nước, nên bản thân xi lanh không bao giờ phải làm nguội. Điều đó tiết kiệm phần lớn nhiên liệu mà động cơ của Newcomen lãng phí.", facts: () => [['patent', `${I.watt}`], ['effect', "ít than hơn nhiều mỗi hành trình"]] },
  beam: { text: "Đòn cân bằng lắc trên trục quay, truyền lực đẩy của pít-tông tới tay quay.", facts: s => [['piston', M.pistonAt(s.c) > 0 ? "nửa trên của hành trình" : "nửa dưới của hành trình"]] },
  flywheel: { text: "Chuyển động quay (1781): tay quay (Watt dùng bộ bánh răng mặt trời–hành tinh) và bánh đà biến lực đẩy của động cơ thành chuyển động quay đều, nên nó có thể chạy các khung kéo sợi, khung dệt và xưởng cán, không chỉ máy bơm.", facts: () => [["bằng sáng chế chuyển động quay", `${I.rotary}`], ["quay một chu trình", `${M.ENGINE.turns}`]] },
  spinning: { text: "Một khung kéo sợi, được dẫn động bằng dây curoa từ động cơ: một động cơ có thể chạy cả một nhà máy, nên các nhà máy chuyển từ bờ sông đến vùng than và thị trấn.", facts: () => [["máy kéo sợi chạy bằng nước", `${I.waterframe}`], ['mule', `${I.mule}`]] },
  works: { text: "Một xưởng thép những năm 1870–1900, được đơn giản hóa: lò chuyển, xe chở thỏi và xưởng cán. Các công ty như Krupp ở Essen thuê hàng chục nghìn người.", facts: s => [['now', M.steelPhase(s.c)]] },
  converter: { text: "Lò chuyển của Bessemer (1856): một luồng không khí thổi qua gang nóng chảy đốt cháy carbon và tạp chất trong khoảng hai mươi phút, làm ra thép với số lượng lớn và rẻ.", facts: () => [["Bessemer", `${M.STEEL.bessemer}`], ["lò bằng", `${M.STEEL.openHearth}`], ['Gilchrist–Thomas', `${M.STEEL.thomas}`]] },
  air: { text: "Luồng không khí, thổi vào qua các lỗ (tuyère) ở đáy. Oxy đốt cháy carbon; không cần nhiên liệu, sự cháy giữ cho kim loại nóng chảy.", facts: () => [['fuel', "không có: sự cháy làm nóng khối nóng chảy"]] },
  ingots: { text: "Thỏi thép: thép đúc trong khuôn, được chở khi còn nóng đến xưởng cán. Về sau thành: đường ray, tấm, dầm, giáp.", facts: s => [['now', M.steelPhase(s.c)]] },
  mill: { text: "Xưởng cán: các trục cán ép một thỏi nóng thành đường ray, tấm hoặc dầm.", facts: () => [['products', "đường ray, tấm, dầm"]] },
  rails: { text: "Đường ray thép thành phẩm: bền hơn sắt. Đường sắt là thị trường lớn đầu tiên của thép.", facts: () => [["Gang của Đức", `${n(M.IRON.de[0])} → ${n(M.IRON.de[3])} nghìn tấn mỗi năm`]] },
  townground: { text: "Một thị trấn công nghiệp trong một ngày, từ 5 giờ sáng đến 11 giờ tối", facts: s => [['hour', `${Math.floor(M.hourOf(s.c))}:00`]] },
  tenement: { text: "Một khu nhà trọ của công nhân: các gia đình thường sống một gia đình một phòng, dùng chung một vòi bơm và một nhà vệ sinh ngoài sân. Ẩm thấp, chen chúc và nước xấu lan truyền bệnh tả và sốt phát ban.", facts: () => [["Manchester của Engels", `${M.ENGELS.y}`], ["Tỷ lệ đô thị của Anh và Wales, 1851", `khoảng ${M.URBAN1851}%`]] },
  townmill: { text: "Nhà máy: một ca mười hai giờ, hồi chuông và chiếc đồng hồ, phạt vì đi trễ. Trẻ em làm việc ở đó cho đến khi các Đạo luật Nhà máy hạn chế.", facts: () => [["Đạo luật Nhà máy", `${M.FACTORY_ACT.y}: không trẻ em dưới ${M.FACTORY_ACT.minAge} tuổi`], ["Đạo luật Mười giờ", `${M.TEN_HOURS.y}`]] },
  villa: { text: "Biệt thự của tầng lớp trung lưu: gia đình hạt nhân và sự sùng bái nội trợ, người chồng đi làm ở thế giới công cộng, người vợ quản lý ngôi nhà, người hầu, một khu vườn.", facts: () => [["Sách của bà Beeton", `${M.BEETON}`]] },
  austria: { text: "Đế quốc Áo của Metternich, trung tâm của Hòa nhạc châu Âu: các vùng đất Đức, Hungary, Séc, Ba Lan, Ý và Nam Slav, được giữ lại với nhau bởi triều đại, quân đội và Giáo hội. Chủ nghĩa dân tộc đe dọa nó hơn bất kỳ quốc gia nào khác.", facts: s => { const e = M.concertEvent(M.concertYear(s.c)); return [['latest', e ? e.text : '—']]; } },
  prussia: { text: "Phổ, được mở rộng năm 1815 nhờ Rheinland và Westphalen, một đối tác của Áo và Nga trong Liên minh Thần thánh.", facts: () => [["Liên minh Thần thánh", `${M.VIENNA.holy}`]] },
  russia: { text: "Đế quốc Nga của Aleksandr I, người đề xướng Liên minh Thần thánh; nó nắm Ba Lan Hội nghị dưới quyền sa hoàng.", facts: () => [["Liên minh Thần thánh", `${M.VIENNA.holy}`]] },
  uk: { text: "Anh: trong Liên minh Tứ cường chống một nước Pháp hồi sinh, nhưng phản đối can thiệp vào công việc của các quốc gia khác; nó đoạn tuyệt với các hội nghị năm 1822.", facts: () => [["Liên minh Tứ cường", `${M.VIENNA.quadruple}`], ["tách ra", `${M.VIENNA.verona}`]] },
  france: { text: "Pháp dưới nhà Bourbon được khôi phục (Louis XVIII), được kết nạp vào Hòa nhạc châu Âu tại Aix-la-Chapelle năm 1818; năm 1823 quân đội của nó khôi phục Fernando VII ở Tây Ban Nha.", facts: () => [['admitted', `${M.VIENNA.aix}`]] },
  congresses: { text: "Các hội nghị: Viên (1814–1815), Aix-la-Chapelle (1818), Troppau (1820), Laibach (1821) và Verona (1822); cuộc họp Karlsbad (1819) đặt ra các sắc lệnh của Liên bang Đức.", facts: () => M.CONGRESSES.map(k => [`${Math.floor(k.y)}`, k.text]) },
  marches: { text: "Các đội quân được cử đi khôi phục các vị vua: Áo đến Napoli và Piemonte năm 1821, Pháp đến Tây Ban Nha năm 1823.", facts: () => M.MARCHES.map(m => [m.name, '']) },
  revolts: { text: "Các cuộc cách mạng, 1820–1849: màu đỏ khi chúng còn giữ được, màu xanh khi đã bị dập tắt. Hy Lạp, Pháp (1830) và Bỉ thắng; năm 1848–1849 hầu như mọi cuộc nổi dậy đều bị dập tắt.", facts: s => { const r = M.revNow(M.revYear(s.c)); return r ? [[r.name, `${Math.floor(r.y)}`], ['outcome', r.by]] : [['from', `${M.REV.from}`]]; } },
  liberal: { text: "Chủ nghĩa tự do: quyền, hiến pháp, pháp quyền và tự do thương mại; quyền bầu cử cho đàn ông có tài sản. Bentham, Mill, Liên đoàn Chống Luật Ngũ cốc.", facts: () => [["Bàn về tự do", `${M.TEXTS.onLiberty}`], ["Liên đoàn Chống Luật Ngũ cốc", `${M.TEXTS.acll}`]] },
  radical: { text: "Chủ nghĩa cấp tiến: quyền bầu cử cho mọi người đàn ông bất kể tài sản; một số người cấp tiến, như Flora Tristan, đòi cả cho phụ nữ. Sáu điểm của phong trào Hiến chương.", facts: () => [["Hiến chương Nhân dân", `${M.TEXTS.charter}`], ["Tristan", `${M.TEXTS.tristan}`]] },
  utopian: { text: "Chủ nghĩa xã hội không tưởng: các cộng đồng mẫu mực xây dựng trên hợp tác thay vì cạnh tranh. New Lanark của Owen, các phalanstère của Fourier, xã hội công nghiệp của Saint-Simon.", facts: () => [["New Lanark", `from ${M.TEXTS.newLanark}`]] },
  marxist: { text: "Chủ nghĩa Marx: lịch sử là đấu tranh giai cấp; chủ nghĩa tư bản bóc lột giai cấp vô sản, giai cấp sẽ lật đổ nó. Khoa học, tất định và cách mạng.", facts: () => [["Tuyên ngôn Đảng Cộng sản", `${M.TEXTS.manifesto}`], ["Đầu cột", `${M.TEXTS.capital}`]] },
  anarchist: { text: "Chủ nghĩa vô chính phủ: mọi hình thức chính quyền đều không cần thiết và nên bị xóa bỏ, thay bằng liên kết tự nguyện. Bakunin; Sorel và tổng đình công.", facts: () => [["Suy nghĩ về bạo lực", `${M.TEXTS.reflections}`]] },
  spd: { text: "Tỷ lệ phiếu của SPD trong Reichstag ở mỗi cuộc bầu cử, 1877–1912. Reichstag của Đức được bầu bằng phổ thông đầu phiếu cho nam giới.", facts: s => { const k = M.spdNow(s.c); return k < 0 ? [['from', `${M.SPD[0][0]}`]] : [[`${M.SPD[k][0]}`, `${M.SPD[k][1]}%`]]; } },
  antisocialist: { text: "Đạo luật Chống Xã hội chủ nghĩa (1878–1890) cấm các cuộc họp, báo chí và tổ chức xã hội chủ nghĩa, nhưng không cấm các ứng cử viên xã hội chủ nghĩa; số phiếu của SPD vẫn tăng.", facts: () => [["có hiệu lực", `${M.ANTISOC.from}–${M.ANTISOC.to}`], ['1890', `${spd(1890)}% số phiếu`]] },
  street: { text: "Mặt cắt một con phố, trước và sau khi xây lại.", facts: s => [['now', M.cityPhase(s.c)]] },
  oldquarter: { text: "Khu phố cũ: ngõ quanh co, nhà chật chội, không cống rãnh, và giếng gần hố phân, nơi bệnh tả lan truyền.", facts: () => [["bệnh tả ở Anh", '1832, 1848–1849']] },
  boulevard: { text: "Đại lộ: rộng và thẳng, hai bên là những dãy nhà đồng nhất và hàng cây. Haussmann xây lại trung tâm Paris theo cách này, 1853–1870.", facts: () => [["Haussmann", `${M.CITY.haussmannFrom}–${M.CITY.haussmannTo}`]] },
  lamps: { text: "Đèn khí: đường phố được thắp sáng vì an toàn, tuần tra và một thành phố về đêm với quán cà phê, nhà hát và cửa hàng.", facts: () => [["Cảnh sát London", `${M.CITY.police}`]] },
  sewer: { text: "Cống ngầm: chất thải được dẫn đi dưới lòng đất, tách khỏi các đường ống nước sạch. Cống ngầm và nước sạch làm giảm số người chết vì bệnh tả và thương hàn nhiều hơn các bác sĩ.", facts: () => [["Báo cáo của Chadwick", `${M.CITY.chadwick}`], ["Đạo luật Y tế Công cộng", `${M.CITY.health}`], ["Đại hôi thối", `${M.CITY.stink}`]] },
  line: { text: `Thời đại công nghiệp trên một đường kẻ, ${M.CAUSE.from}–${M.CAUSE.to}.`, facts: s => [['year', `${Math.floor(M.causeYear(s.c))}`]] },
  row0: { text: "Công nghiệp và kinh tế: hơi nước, đường sắt, Zollverein, thép, đường sắt của Witte.", facts: () => M.EVENTS.filter(e => e.row === 0).map(e => [`${e.y}`, e.name]) },
  row1: { text: "Xã hội và cải cách: luật nhà máy, báo cáo, tư tưởng, các đảng và bảo hiểm.", facts: () => M.EVENTS.filter(e => e.row === 1).map(e => [`${e.y}`, e.name]) },
  row2: { text: "Chính trị và cách mạng: trật tự Viên, những người thách thức nó, và cải cách từ trên xuống.", facts: () => M.EVENTS.filter(e => e.row === 2).map(e => [`${e.y}`, e.name]) },
  causes: { text: "Mỗi cung nối một nguyên nhân với kết quả của nó: động cơ hơi nước với đường sắt và luật nhà máy, bệnh mốc sương khoai tây (1845) với việc bãi bỏ Luật Ngũ cốc và với 1848, Marx với SPD và SPD với bảo hiểm của Bismarck, giải phóng nông nô với công nghiệp hóa của Witte và điều đó với 1905.", facts: () => M.EVENTS.filter(e => e.cause >= 0).map(e => [M.EVENTS[e.cause].name, e.name]) },
};
