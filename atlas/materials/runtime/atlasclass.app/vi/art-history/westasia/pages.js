// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const B = M.BASIN, C = M.CARPET, K = M.KAABA, J = M.JOWO, G = M.GAYU, P = M.PETRA, BA = M.BAMIYAN, D = M.DOME, F = M.FOLIO, S = M.STAGES;
const mil = n => `${Math.round(n / 1e6)} million`;

export const PAGES = [
  {
    kicker: "Chương 7", title: "Tây Á và Trung Á", sub: "500 TCN–1980 SCN",
    body: `
      <p class="lede">Các vùng đất từ bán đảo Ả Rập và vùng Levant qua Anatolia và Iran đến Afghanistan và Tây Tạng là trái tim của Con đường Tơ lụa, các tuyến đường nối thế giới Hy Lạp–La Mã với Ấn Độ và Trung Quốc. Mười một tác phẩm bắt buộc của đơn vị này mang các ý tưởng và hình thức đi dọc những tuyến đường ấy: kiến trúc Hy Lạp hóa đục vào vách đá ở Jordan, điêu khắc Phật giáo trong một thung lũng Afghanistan, phong cảnh Trung Hoa trong một cuốn sách Ba Tư.</p>
      <p>Hầu hết được làm ra cho một tôn giáo, một người đặt hàng hoặc một nơi hành hương. Hai truyền thống thống nhất nghệ thuật tôn giáo của khu vực: <b>Phật giáo</b>, bắt đầu ở Nam Á vào thế kỉ 6 BCE, và <b>Hồi giáo</b>, bắt đầu ở Tây Á vào thế kỉ 7 CE. Nghệ thuật tôn giáo Hồi giáo dùng thư pháp, trang trí hình học và thực vật mà không có hình người; các triều đình Hồi giáo vẫn làm nhiều nghệ thuật hình tượng, trong sách, đồ kim loại và vải. Nghệ thuật Phật giáo về cốt lõi là nghệ thuật hình tượng.</p>
      <p>Hình này cho đồng hồ chạy từ ${M.fmtYear(M.MAP.from)} đến ${M.fmtYear(M.MAP.to)}: mỗi tác phẩm hiện lên, ${red('red')}, tại địa điểm của nó khi đồng hồ chạm tới niên đại của nó.</p>
      <table class="data">
        <tr><th>chủ đề</th><th></th><th>tác phẩm</th></tr>
        <tr><td>7.1</td><td>Vật liệu, quy trình và kĩ thuật</td><td>188, 189, 191</td></tr>
        <tr><td>7.2</td><td>Mục đích và đối tượng</td><td>183, 184, 186, 190</td></tr>
        <tr><td>7.3</td><td>Tương tác trong và giữa các nền văn hóa</td><td>181, 182, 185, 187</td></tr>
      </table>
      <p>Các loại hình nghệ thuật CED nêu bật là gốm, đồ kim loại, vải, hội họa và thư pháp. Đơn vị 7 chiếm khoảng ${M.UNIT.share} phần trắc nghiệm.</p>`,
    cam: { target: [ST.map + 0.8, 0, 0.5], az: 0, el: 62, dist: 86 }, lit: 'w183', look: {}, scene: 'map',
    fig: "Mười một tác phẩm trên Con đường Tơ lụa",
  },
  {
    kicker: '7.1', title: "Baptistère de St. Louis", sub: "một chiếc chậu thời Mamluk đã làm lễ rửa tội cho các vua Pháp",
    body: `
      ${plate(188)}
      <p class="lede">Một chiếc chậu rộng bằng đồng thau đập, cao khoảng ${B.h} cm và rộng ${B.d} cm, làm ở Ai Cập hoặc Syria thời Mamluk khoảng 1320–1340 và phủ cả trong lẫn ngoài những hình nhân vật khảm bạc và vàng.</p>
      <p><b>Khảm</b> là kĩ thuật: người thợ nâng chiếc chậu từ một tấm đồng thau duy nhất, khoét hoa văn vào bề mặt, đập bạc và vàng vào các rãnh, khắc các chi tiết lên kim loại quý, và lấp nền bằng một hỗn hợp đen để các hình nổi lên. Ở bên ngoài, một <b>dải phù điêu</b> gồm ${B.onFoot} nhân vật đi bộ (thợ săn, người hầu, quan chức của triều đình Mamluk) bị ngắt quãng bởi ${B.roundels} <b>hình tròn</b>, mỗi hình có một kị sĩ; các dải thú chạy ở trên và dưới, còn cá và sinh vật dưới nước lấp đầy đáy bên trong. Người làm ra nó, <b>Muhammad ibn al-Zain</b>, đã kí tên ${B.signed} lần, một niềm tự hào hiếm thấy ở một thợ kim loại.</p>
      <p>Không có dòng chữ nào nêu tên người đặt làm, và các học giả vẫn bất đồng về việc các nhân vật là ai và nó được làm cho ai: một emir Mamluk, một sultan, hay một người mua châu Âu. Đến khoảng 1440 nó nằm trong kho báu của Sainte-Chapelle ở Vincennes, gần Paris. Nó được dùng để làm lễ rửa tội cho <b>Louis XIII</b> tương lai năm ${B.louis13}, và lần cuối vào năm ${B.last}. Tên gọi của nó là một huyền thoại về sau: Louis IX, Thánh Louis, mất năm ${B.saintDied}, nhiều thập kỉ trước khi nó được làm ra.</p>
      <p>Trong kì thi: đồ kim loại Hồi giáo, được nhiều người xem là một trong những nghệ thuật trang trí tinh xảo nhất của thế giới trung cổ; hình ảnh hình tượng trên một vật thế tục; và một tác phẩm có chức năng thay đổi khi di chuyển từ nền văn hóa này sang nền văn hóa khác.</p>
      <p>Hình này xoay chiếc chậu: ${red('red')} dải phù điêu các nhân vật, ${blue('blue')} các hình tròn; bên cạnh, một dải bạc được đập vào một rãnh khoét trên đồng thau.</p>`,
    cam: { target: [ST.basin + 1.3, 0.8, 0], az: 0, el: 24, dist: 16 }, lit: 'frieze', look: {}, scene: 'basin',
    fig: "Bạc được đập vào đồng thau",
  },
  {
    kicker: '7.1', title: "Bahram Gur Fights the Karg", sub: "một trang từ bộ Shahnama lớn thời Il-Khan",
    body: `
      ${plate(189)}
      <p class="lede"><i>Shahnama</i> (Sách của các vị vua), sử thi của Firdawsi về các vị vua Iran trước Hồi giáo, hoàn thành năm ${G.poem}. Khoảng ba thế kỉ sau, các nhà cai trị Mông Cổ của Iran, <b>Il-Khan</b>, cho chép và vẽ nó trên quy mô lớn tại triều đình của họ ở Tabriz vào những năm 1330; ${M.BAHRAM.survive} bức tranh của nó còn tồn tại, bị phân tán kể từ khi bản thảo bị tháo rời vào đầu thế kỉ 20.</p>
      <p>Bahram Gur là một vị vua Sasan có thật (${M.BAHRAM.reign[0]}–${M.BAHRAM.reign[1]}), được nhớ đến như một thợ săn. Trong thiên sử thi, vua Ấn Độ nhờ ông diệt trừ <b>karg</b>, một quái vật, khỏi đất nước: Bahram làm nó yếu đi bằng mũi tên và chặt đầu nó bằng thanh kiếm. Ở đây karg là một con sói có sừng.</p>
      <p>Bức tranh trải suốt chiều rộng trang, với các câu thơ trong sáu cột ở trên và dưới. Người anh hùng quá lớn so với khung của mình: mép trên cắt mất ông. Cái đầu karg, rỉ máu, nằm gần ta ở giữa, và thân dài của nó kéo mắt sang trái; nhưng một vòng đường dẫn mắt trở lại người anh hùng, lên sừng karg, dọc cành cây cong, tới Bahram, rồi xuống qua ánh nhìn của ông và con ngựa. Những thân cây xù xì, các hình chồng lên nhau và nét bút nhanh đến từ hội họa phong cảnh <b>Trung Hoa</b>, được biết đến ở Tabriz qua các cuộn tranh và gốm nhập khẩu: đế quốc Mông Cổ đã nối Iran với Trung Quốc.</p>
      <p>Ý nghĩa của nó đối với triều đình Mông Cổ: một vị vua công chính đánh bại hỗn loạn, một hình mẫu cho triều đại ngoại bang đang cai trị Iran và nhận các anh hùng của nó làm của mình. Mực, màu nước đặc, vàng và bạc trên giấy: một vật xa xỉ cho khán giả cung đình riêng tư, nơi hội họa hình tượng có chỗ đứng.</p>
      <p>Hình này: ${red('red')} vòng đường mắt di chuyển quanh người anh hùng, ${blue('blue')} con karg.</p>`,
    cam: { target: [ST.bahram, 2.1, 0], az: 0, el: 4, dist: 13 }, lit: 'circuit', look: {}, scene: 'bahram',
    fig: "Một vòng quanh người anh hùng",
  },
  {
    kicker: '7.1', title: "Tấm thảm Ardabil", sub: "một tấm thảm Safavid cho lăng của một triều đại",
    body: `
      ${plate(191)}
      <p class="lede">Một trong cặp thảm dệt cho lăng của Shaykh Safi al-Din ở Ardabil, tây bắc Iran, nơi chôn cất tổ tiên của các vua <b>Safavid</b>. Shah Tahmasp đặt làm chúng khi mở rộng lăng; một tấm ở một đầu ghi niên đại, AH ${C.ah} (1539–40), và tên người phụ trách công việc, <b>Maqsud ở Kashan</b>.</p>
      <p>Nó dài khoảng ${(C.l / 100).toFixed(1)} m và rộng ${(C.w / 100).toFixed(1)} m. Nền của nó (sợi dọc và sợi ngang) là lụa trắng; lớp lông là len với ${C.colours} màu, thắt bằng <b>nút bất đối xứng</b>, trung bình ${C.perIn2} nút trên mỗi inch vuông, tổng cộng chừng ${mil(M.knotsTotal)}. Mật độ đó làm cho các chi tiết tinh xảo trở nên khả thi.</p>
      <p>Họa tiết: một <b>huy chương</b> vàng ở giữa, một mặt trời tỏa sáng được bao quanh bởi ${C.pendants} mặt dây hình bầu dục, trên nền xanh thẫm gồm hai lớp dây leo xoắn ốc; các phần tư huy chương ở các góc; và trên trục dài là hai <b>chiếc đèn treo</b>, một chiếc lớn hơn chiếc kia. Đèn là hình ảnh của ánh sáng thần thánh (và của việc nhà Safavid tuyên bố là hậu duệ của Nhà tiên tri). Vì sao hai kích thước? Một cách đọc: nhìn từ đầu có chiếc đèn nhỏ hơn thì hai chiếc trông bằng nhau. Những người khác nghi ngờ rằng phối cảnh như vậy có chủ ý. Dòng chữ là một cặp câu thơ của nhà thơ Hafiz: “Ngoài ngưỡng cửa của Người, con không có nơi nương náu nào trong cả thế gian. Ngoài cánh cửa này, đầu con không có chốn nghỉ ngơi nào” (bản dịch của V&A).</p>
      <p>Lăng bán các tấm thảm năm 1888; Bảo tàng Victoria và Albert mua tấm này năm ${C.bought}, một phần được vá từ tấm kia, nay ở Los Angeles. Trong kì thi: vải như nghệ thuật buôn bán lớn của khu vực, các xưởng cung đình, và một tấm thảm làm cho một nơi linh thiêng.</p>
      <p>Hình này dệt từng hàng: ${red('red')} huy chương và các mặt dây của nó, ${blue('blue')} hai chiếc đèn và các đường nhìn tới chúng từ đầu gần.</p>`,
    cam: { target: [ST.ardabil, 0, 0.8], az: 0, el: 52, dist: 15 }, lit: 'medallion', look: {}, scene: 'ardabil',
    fig: "Thắt nút từng hàng",
  },
  {
    kicker: '7.2', title: "Kaaba", sub: "nơi linh thiêng nhất của Hồi giáo",
    body: `
      ${plate(183)}
      <p class="lede">Ở trung tâm Đại giáo đường Mecca là Kaaba (“hình khối lập phương”): một công trình xây bằng đá granite, cao chừng ${K.h[0]}–${K.h[1]} m (các số liệu đã công bố khác nhau), các cạnh khoảng ${K.w} và ${K.d} m. Người Hồi giáo ở khắp nơi cầu nguyện hướng về nó: hướng ấy là <b>qibla</b>.</p>
      <p>Nó cổ hơn Hồi giáo. Truyền thống Hồi giáo cho rằng Abraham (Ibrahim) và con trai ông là Ishmael đã xây nó; trước Hồi giáo nó là đền thờ của nhiều vị thần, với tượng thần bên trong và xung quanh. Khi Muhammad chiếm Mecca năm ${K.conquest}, ông dỡ bỏ các tượng và tái hiến dâng nó cho Thượng đế duy nhất; CED xác định việc tái hiến dâng vào 631–632. Từ đó nó đã được sửa chữa và xây lại nhiều lần: sau khi một trận lũ làm đổ tường vào năm 1626, nó được xây lại bằng đá granite. <b>Đá Đen</b> được gắn ở góc phía đông của nó.</p>
      <p>Nó được phủ bằng <b>kiswa</b>, một tấm vải lụa đen được thay mỗi năm, với một dải (<b>hizam</b>) các câu Qur’an thêu bằng chỉ quấn vàng ở khoảng hai phần ba chiều cao. Không có hình ảnh: chỉ có hình khối, tấm vải và những lời văn.</p>
      <p>Kaaba là đích đến của <b>hajj</b>, cuộc hành hương đến Mecca mà mọi người Hồi giáo có khả năng nên thực hiện một lần trong đời. Cốt lõi của nó là <b>tawaf</b>: các tín đồ đi ${K.circuits} lần quanh Kaaba, ngược chiều kim đồng hồ, bắt đầu từ góc Đá Đen. Trong kì thi: hành hương như một mục đích của kiến trúc, qibla, và một công trình mà chức năng và ý nghĩa thay đổi trong khi hình thức vẫn giữ nguyên.</p>
      <p>Hình này: ${red('red')} hizam và góc Đá Đen; ${blue('blue')} các tín đồ của tawaf, đi ${K.circuits} vòng.</p>`,
    cam: { target: [ST.kaaba, 0.9, 0], az: 100, el: 30, dist: 19 }, lit: 'hizam', look: {}, scene: 'kaaba',
    fig: "Bảy vòng, ngược chiều kim đồng hồ",
  },
  {
    kicker: '7.2', title: "Jowo Rinpoche", sub: "hình tượng linh thiêng nhất của Tây Tạng",
    body: `
      ${plate(184)}
      <p class="lede">Jowo Rinpoche (“vị chúa quý báu”) là một bức tượng Đức Phật Thích Ca ngồi, mạ vàng và nạm ngọc, trong Đền Jokhang ở Lhasa. Truyền thống kể rằng công chúa nhà Đường Wencheng mang nó từ Trung Quốc đến như một phần của hồi môn khi bà kết hôn với vua Tây Tạng Songtsen Gampo; CED xác định thời điểm nó đến là ${J.brought}.</p>
      <p>Người ta tin rằng nó thể hiện Đức Phật lúc khoảng mười hai tuổi, và truyền thống cho rằng nó được làm ngay khi Ngài còn sống, theo yêu cầu của chính Ngài, như một bức chân dung của Ngài: đó là lí do nó được tôn kính đến vậy. Ngôi đền của Songtsen Gampo được khởi công khoảng ${J.temple}, với các thợ thủ công người Nepal; pho tượng được chuyển vào đó từ một ngôi đền khác ở Lhasa, Ramoche, sau khi nhà vua qua đời. Diện mạo của nó đã thay đổi theo lòng sùng kính: năm ${J.crowned}, nhà cải cách <b>Tsongkhapa</b> dâng cho nó một chiếc vương miện, và các tín đồ từ đó đã thêm trang sức, y phục và lễ vật. Nó là đối tượng trong ghi chú của CED rằng nghệ thuật Phật giáo là một <b>nền văn hóa thánh tượng</b>: các hình tượng được khấn cầu và tôn kính, hiện diện trong điện thờ.</p>
      <p>Tín đồ đến từ khắp Tây Tạng. Họ đi quanh tượng <b>theo chiều kim đồng hồ</b>, trên ba vòng: <b>Nangkhor</b> bên trong đền, <b>Barkhor</b> quanh đền (khoảng ${J.barkhorKm} km, cũng là con phố chợ của Lhasa) và <b>Lingkhor</b> quanh khu phố cổ, một số người phủ phục toàn thân ở mỗi bước chân.</p>
      <p>Trong kì thi: hành hương trong Phật giáo cũng như trong Hồi giáo, một tác phẩm mà những người đặt hàng và khán giả là các thế hệ tín đồ, và một tác phẩm mà ý nghĩa đến từ câu chuyện và cách dùng của nó không kém hình thức.</p>
      <p>Hình này: ${red('red')} Jowo trong điện thờ; ${blue('blue')} các tín đồ trên ba vòng, theo chiều kim đồng hồ (các vòng tròn chỉ mang tính giản lược, không theo tỉ lệ).</p>`,
    cam: { target: [ST.jowo, 0.9, 0.3], az: 0, el: 36, dist: 18 }, lit: 'jowo', look: {}, scene: 'jowo',
    fig: "Ba vòng, theo chiều kim đồng hồ",
  },
  {
    kicker: '7.2', title: "Đại giáo đường Isfahan", sub: "một thánh đường tập thể được xây trong hơn một nghìn năm",
    body: `
      ${plate(186)}
      <p class="lede">Masjid-e Jameh, thánh đường thứ Sáu (thánh đường tập thể) của Isfahan, được khởi công khoảng ${M.MOSQUE.first} và bị gần như mọi triều đại cai trị Iran sau đó thay đổi. Mặt bằng của nó là bản ghi những thay đổi ấy.</p>
      <ul>
        <li><b>${S[0].when}</b>: một thánh đường <b>nhiều cột (hypostyle)</b>, một sân được bao quanh bởi các sảnh trụ gạch, sâu ${M.BAYS.qibla} gian ở phía qibla (phía hướng về Mecca), ${M.BAYS.back} ở phía đối diện, ${M.BAYS.side} ở hai bên.</li>
        <li><b>${S[1].when}</b>: dưới thời <b>Seljuk</b>, những người lấy Isfahan làm thủ đô, tể tướng Nizam al-Mulk thay các trụ trước <b>mihrab</b> bằng một mái vòm gạch lớn, mái vòm xây bằng gạch đá lớn nhất của thế giới Hồi giáo lúc bấy giờ; năm ${S[2].when}, đối thủ của ông là Taj al-Mulk xây một mái vòm thứ hai ở phía bắc.</li>
        <li><b>Đầu thế kỉ 12</b>, sau một vụ hỏa hoạn năm ${M.MOSQUE.fire}: bốn <b>iwan</b>, các sảnh có vòm mở ra sân, mỗi cạnh một cái ở giữa, cái lớn nhất dẫn tới mái vòm mihrab. <b>Mặt bằng bốn iwan</b> này trở thành mặt bằng thánh đường tiêu chuẩn của Iran và xa hơn nữa.</li>
        <li><b>${M.MOSQUE.mihrab}</b>: một mihrab bằng vữa chạm cho nhà cai trị Il-Khan Uljaytu; từ thế kỉ 15, gạch men phủ các mặt tiền của sân như ngày nay; vào thế kỉ 17, các tháp minaret <b>Safavid</b> cạnh iwan phía nam.</li>
      </ul>
      <p>Các iwan và mái vòm được lót bằng <b>muqarnas</b>, các tầng hốc nhỏ; các bề mặt mang thư pháp, trang trí hình học và thực vật, không có hình người. Mỗi thánh đường đều có một <b>tường qibla</b> với mihrab, hốc đánh dấu hướng cầu nguyện; một thánh đường tập thể còn có thêm <b>minbar</b> (bục giảng), các tháp minaret và một sân cho cộng đồng tụ họp vào thứ Sáu. Trong kì thi: gạch men và gạch Ba Tư, mặt bằng bốn iwan, và sự tiếp nối và thay đổi trong một công trình.</p>
      <p>Hình này dựng mặt bằng theo từng giai đoạn: ${blue('blue')} các trụ của sảnh nhiều cột, ${red('red')} bốn iwan thay thế một số trụ ấy.</p>`,
    cam: { target: [ST.isfahan, 0.5, -0.3], az: 18, el: 46, dist: 26 }, lit: 'iwans', look: {}, scene: 'isfahan',
    fig: "Một mặt bằng được dựng qua nhiều thế kỉ",
  },
  {
    kicker: '7.2', title: "Triều đình Gayumars", sub: "Sultan Muhammad, từ bộ Shahnama của Shah Tahmasp",
    body: `
      ${plate(190)}
      <p class="lede">Một bức tranh từ bản sao <i>Shahnama</i> lộng lẫy nhất từng được làm, khởi công ở Tabriz vào những năm 1520 dưới vị shah Safavid đầu tiên, Ismail I, và hoàn thành cho cậu con trai trẻ của ông là <b>Shah Tahmasp</b>, với ${G.paintings} bức tranh của những nghệ sĩ giỏi nhất triều đình. Bức này, được cho là của <b>Sultan Muhammad</b>, có thể nói là bức lộng lẫy nhất.</p>
      <p>Gayumars là vị vua đầu tiên trong thiên sử thi. Ông cai trị từ núi non trong ${G.reign} năm một thế giới nơi con người mặc da báo và thú hoang hiền lành. Ở đây ông ngồi trên ngai đá ở đầu trang, triều thần quanh ông; ông nhìn về phía con trai Siyamak, và đối diện Siyamak là thiên thần <b>Surush</b>, đến để cảnh báo ông rằng Ahriman độc ác đang mưu hại con trai ông. Ba nhân vật tạo thành một hình tam giác, và trong đó nằm nỗi đau của câu chuyện.</p>
      <p>Phong cách kết hợp hai trường phái: sự thanh nhã tiết chế của <b>Herat</b>, kinh đô thời Timur, và hội họa táo bạo, huyền ảo hơn của <b>Tabriz</b>. Mọi thứ đều là chi tiết: bộ lông, nước bắn tung tóe, những tảng đá chuyển từ xanh lam sang xanh lục, hàng chục khuôn mặt người và thú ẩn trong đá. Các nhân vật sống trong <b>không gian nghiêng, nông</b> mà CED mô tả, dâng lên theo chiều trang, còn phong cảnh và bầu trời vàng tràn qua khung kẻ ra lề ở ba phía.</p>
      <p>Cách đọc của nó đã thay đổi: học giả thời trước gọi nhân vật đứng là Hushang, cháu của Gayumars; Bảo tàng Aga Khan, nơi sở hữu trang này, đọc ông là Surush. Bản thảo được tặng cho sultan Ottoman Selim II năm ${G.gift}, một món quà ngoại giao; nó bị tháo rời vào thế kỉ 20. Trong kì thi: sự bảo trợ của hoàng gia, một cuốn sách cho nhà vua dạy về đạo làm vua, và hội họa Ba Tư hóa, thứ đã định hình nghệ thuật Ottoman và Mughal.</p>
      <p>Hình này: ${red('red')} tam giác của ba nhân vật; ${blue('blue')} bức tranh phá ra khỏi khung.</p>`,
    cam: { target: [ST.gayumars, 2.2, 0], az: 0, el: 4, dist: 13 }, lit: 'triangle', look: {}, scene: 'gayumars',
    fig: "Một tam giác, và một khung bị phá vỡ",
  },
  {
    kicker: '7.3', title: "Petra: Kho báu và Đại đền", sub: "kiến trúc Hy Lạp hóa đục vào vách đá",
    body: `
      ${plate(181)}
      <p class="lede">Petra, ở miền nam Jordan, là thủ đô của người <b>Nabataea</b>, một dân tộc Ả Rập trở nên giàu có nhờ buôn bán lữ hành hương liệu và gia vị. Các công trình của nó không được xây mà được <b>đục từ đá</b>: chính các vách đá sa thạch.</p>
      <p><b>Kho báu</b> (al-Khazneh), đầu thế kỉ 1 CE, là một mặt tiền rộng khoảng ${P.w} m và cao gần ${Math.round(P.h / 10) * 10} m ở cuối hẻm núi hẹp (Siq) dẫn vào thành phố. Hai tầng của nó là một bảng liệt kê các hình thức <b>Hy Lạp hóa</b>, gợi nhớ kiến trúc của Alexandria: một hiên cột Corinth có đầu hồi, và phía trên, một <b>tholos</b> tròn giữa hai nửa của <b>đầu hồi vỡ</b>, với hình các vị thần và nữ chiến binh Amazon chạm nổi. Phía sau chỉ là một căn phòng trơn: có lẽ nó là một lăng mộ hoàng gia, có thể của vua Aretas IV. Tên của nó đến từ một huyền thoại về sau rằng kho báu được giấu trong chiếc bình trên đỉnh, vốn là đá đặc.</p>
      <p><b>Đại đền</b>, cùng thời, được xây chứ không đục: một khu vực gồm các bậc thềm và hàng cột có đầu cột hình đầu voi, và một sảnh giống nhà hát bên trong. Nó là đền thờ hay là sảnh hội đồng thì vẫn còn tranh luận. La Mã sáp nhập Nabataea năm ${P.rome} CE, và thành phố tiếp tục tồn tại dưới sự cai trị của La Mã.</p>
      <p>Trong kì thi: sự chuyển giao văn hóa mà đơn vị này nói đến, các hình thức Hy Lạp và La Mã được một dân tộc Ả Rập ở ngã tư thương mại tiếp nhận và điều chỉnh cho lăng mộ và thần linh của họ.</p>
      <p>Hình này giải phóng mặt tiền khỏi vách đá: ${red('red')} các hình thức Hy Lạp hóa của nó, ${blue('blue')} chiếc bình.</p>`,
    cam: { target: [ST.petra, 3.0, 0.3], az: 12, el: 8, dist: 19 }, lit: 'facade', look: {}, scene: 'petra',
    fig: "Một mặt tiền đục từ vách đá",
  },
  {
    kicker: '7.3', title: "Các tượng Phật ở Bamiyan", sub: "hai pho tượng khổng lồ trên Con đường Tơ lụa, bị phá hủy năm 2001",
    body: `
      ${plate(182)}
      <p class="lede">Trong một thung lũng của dãy Hindu Kush, trên Con đường Tơ lụa nối Trung Quốc với phương Tây, các nhà sư đã đục hai pho tượng Phật đứng vào vách núi: pho phía tây cao ${BA.west} m, pho phía đông cao ${BA.east} m, mỗi pho trong một hốc riêng, giữa vô số hang động nơi các nhà sư sống và cầu nguyện.</p>
      <p>Phần lõi của tượng được đục từ đá, còn bề mặt được hoàn thiện bằng <b>vữa thạch cao</b> và sơn màu (CED ghi là “đá đục với vữa thạch cao và sơn nhiều màu”); các hốc cũng được sơn. Niên đại phóng xạ carbon từ đống đổ nát cho thấy pho Phật phía đông thuộc ${BA.eastC14[0]}–${BA.eastC14[1]} và pho phía tây thuộc ${BA.westC14[0]}–${BA.westC14[1]} SCN. Nhà hành hương Trung Quốc <b>Huyền Trang</b> (Xuanzang), đi qua năm ${BA.xuanzang}, đã thấy chúng được trang trí bằng vàng và ngọc. Phong cách của chúng bắt nguồn từ nghệ thuật <b>Gandhara</b>, sự pha trộn giữa các hình thức Phật giáo Ấn Độ và Hy Lạp–La Mã của vùng này, cùng các yếu tố Gupta của Ấn Độ và Sasan trong các bức tranh.</p>
      <p>Chúng được làm cho các nhà sư và cho những người hành hương, thương nhân trên tuyến đường này, những hình ảnh của Đức Phật ở quy mô vượt quá tầm con người. Vào tháng 3 năm ${BA.destroyed}, Taliban đã phá hủy cả hai, tuyên bố chúng là thần tượng, bất chấp sự phản đối từ khắp thế giới, kể cả các nước Hồi giáo. Những hốc trống vẫn còn đó; việc có xây lại hay không và xây thế nào vẫn còn tranh luận.</p>
      <p>Trong kì thi: nghệ thuật hình tượng Phật giáo lan từ Ấn Độ qua Trung Á, và sự hủy hoại một tác phẩm như một phần của lịch sử và sự tiếp nhận của nó.</p>
      <p>Hình: ${red('red')} pho Phật phía tây, ${blue('blue')} pho phía đông, kèm một người để so tỉ lệ; rồi các hốc trống, kể từ ${BA.destroyed}.</p>`,
    cam: { target: [ST.bamiyan, 2.3, 0.5], az: 0, el: 6, dist: 21 }, lit: 'west', look: {}, scene: 'bamiyan',
    fig: "Hai pho tượng Phật và các hốc của chúng",
  },
  {
    kicker: '7.3', title: "Đền Vòm Đá (Dome of the Rock)", sub: "công trình vĩ đại sớm nhất của Hồi giáo",
    body: `
      ${plate(185)}
      <p class="lede">Được xây bởi vị caliph triều Umayyad <b>Abd al-Malik</b> vào năm 691–692 trên một mỏm đá lớn ở Núi Đền (Haram al-Sharif) tại Jerusalem, đây là công trình kiến trúc Hồi giáo lớn lâu đời nhất còn tồn tại. Nó không phải một nhà thờ Hồi giáo mà là một <b>đền thờ</b>.</p>
      <p>Hình thức của nó vay mượn từ kiến trúc Kitô giáo trong vùng: một hình bát giác <b>đối xứng tâm</b> giống một martyrium Byzantine. Mái vòm bằng gỗ của nó, đường kính khoảng ${D.d} m, có kích thước gần như đúng bằng mái vòm của Nhà thờ Mộ Thánh gần đó (${D.sepulchre} m). Nó đặt trên một tang trống do ${D.drum} điểm đỡ nâng (${D.drumPiers} trụ vuông và ${D.drum - D.drumPiers} cột), bên trong một dãy cổng vòm bát giác gồm ${D.arcade}; giữa chúng có hai <b>hành lang vòng</b> (ambulatory), những lối đi quanh Tảng Đá. Hình học của mặt bằng có thể vẽ từ hai hình vuông xoay 45° trong một hình tròn.</p>
      <p>Bên trong là các bức <b>khảm</b> theo phong cách Byzantine và Sasan, vẽ cây cối cách điệu (một số mọc từ bình hoa), hoa văn hình học và ngọc, không có hình người, cùng một dải chữ khắc Kufic, những dòng chữ sớm nhất tuyên bố về Hồi giáo và nhà tiên tri Muhammad, đồng thời nói thẳng với người Kitô giáo: Jesus là một nhà tiên tri, Thượng đế không có con trai. Bên ngoài, các bức khảm được thay vào thế kỉ 16 bằng gạch men do vua Ottoman <b>Suleiman</b> cho làm; mái vòm được phủ bằng đồng nhôm mạ vàng năm ${D.alloy} và được mạ vàng lại năm ${D.gold}.</p>
      <p>Tảng Đá là thiêng liêng đối với ba tôn giáo: trong truyền thống Do Thái là nơi đặt Đền thờ và nơi Abraham suýt hiến tế con trai mình, còn trong truyền thống Hồi giáo là nơi Muhammad thăng thiên trong Chuyến Dạ hành của ông. Vì sao Abd al-Malik xây nó còn tranh luận: như một tượng đài cho chiến thắng của Hồi giáo trong một thành phố của người Do Thái và Kitô giáo, để sánh với những nhà thờ đẹp đẽ của họ, hoặc, như các nguồn thù địch cáo buộc, để thu hút người hành hương khỏi Mecca khi đó do một caliph đối địch nắm giữ. Trong kì thi: một tượng đài tiếp nhận các hình thức của một nền văn hóa cũ hơn để nói điều gì đó mới.</p>
      <p>Hình vẽ mặt bằng, dựng nó lên và hạ mái vòm xuống: ${red('red')} hình học và mái vòm, ${blue('blue')} hai hành lang vòng.</p>`,
    cam: { target: [ST.dome, 1.2, 0], az: 0, el: 38, dist: 19 }, lit: 'dome', look: {}, scene: 'dome',
    fig: "Hai hình vuông, một hình bát giác, một mái vòm",
  },
  {
    kicker: '7.3', title: "Tờ rời từ Kinh Qur’an", sub: "Chữ Kufic trên da thuộc, triều Abbasid",
    body: `
      ${plate(187)}
      <p class="lede">Qur’an (“sự tụng đọc”) là cuốn thánh thư của Hồi giáo, được mặc khải cho Muhammad bằng tiếng Ả Rập. Những bản sao sớm của nó, thế kỉ 8 đến 10, được viết bằng chữ <b>Kufic</b>, kiểu chữ Ả Rập vĩ đại đầu tiên, trên da thuộc: những cuốn sách xa xỉ dành cho các nhà thờ Hồi giáo và những người bảo trợ giàu có.</p>
      <p>Kufic ưa các nét có độ đậm đều, nét đứng ngắn và các nét <b>ngang</b> dài trên một <b>đường cơ sở</b> thẳng, và đọc từ phải sang trái. Người chép có thể kéo dài chữ dọc theo dòng (<i>mashq</i>) để cân đối trang giấy. Các trang là <b>nằm ngang</b>, rộng hơn cao, chỉ có vài dòng mỗi trang: trong ví dụ của Smarthistory, một tờ đôi (bifolium) nay ở Thư viện Morgan, được tặng cho Đại Thánh đường Damascus năm ${F.gift}, ${F.lines} dòng, trong khối chữ cao ${F.block[0]} và rộng ${F.block[1]} với chiều rộng bằng chiều cao của trang, mọi chữ đều có kích thước theo một đơn vị mô-đun do ngòi bút đặt ra. Các nguyên âm được đánh dấu bằng chấm đỏ; tiêu đề các sura (chương) được viết bằng vàng trong một khung, với một <b>họa tiết palmette</b> vươn ra lề.</p>
      <p>Khoảng cách đều đặn, không theo từng từ, nên văn bản khó đọc với bất cứ ai chưa thuộc lòng nó: cuốn sách phục vụ việc tụng đọc thuộc lòng, và vẻ đẹp của nó tôn vinh lời của Thượng đế. Như CED nói, một bản thảo của văn bản thiêng liêng có thể mang thư pháp, tranh trang trí (illumination) và hoa văn hình học, thực vật, nhưng không có hình người.</p>
      <p>Trong kì thi: thư pháp như nghệ thuật được tôn vinh nhất của Hồi giáo, và sự tương phản với các bức tranh hình tượng <i>Shahnama</i> của chương này, thiêng liêng và thế tục. Chữ Kufic cũng chạy quanh Đền Vòm Đá.</p>
      <p>Hình viết trang giấy từ phải sang trái, từng dòng một: ${red('red')} các nét ngang dài, ${blue('blue')} tiêu đề sura trong khung của nó.</p>`,
    cam: { target: [ST.quran, 1.6, 0], az: 0, el: 4, dist: 9.5 }, lit: 'kufic', look: {}, scene: 'quran',
    fig: "Từ phải sang trái, trên một đường cơ sở",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).artist, work(n).place, work(n).culture].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, { ...workPlate(+n), ...(n === '187' ? { text: `${workPlate(187).text} Không rõ nơi làm ra; chiếc ghim đặt ở Baghdad, thủ đô của triều Abbasid.` } : n === '188' ? { text: `${workPlate(188).text} Được làm ở Ai Cập hoặc Syria thời Mamluk; chiếc ghim đặt ở Damascus.` } : {}) }])),
  basin: { text: `Chiếc chậu: một tấm đồng thau, được đập thành hình, cao khoảng ${B.h} cm và rộng ${B.d} cm. Louvre, Paris.`, facts: () => [['height', `khoảng ${B.h} cm`], ['diameter', `${B.d} cm`]] },
  frieze: { text: `Dải diềm ngoài: ${B.onFoot} hình người đi bộ, mỗi người khác nhau về trang phục và dáng điệu, trên nền lá cây; khảm bạc và vàng với chi tiết khắc.`, facts: () => [['figures', `${B.onFoot}`], ['signed', `${B.signed} times`]] },
  animals: { text: "Các dải diềm thú vật đang chạy, phía trên và phía dưới dải diềm chính, bị ngắt quãng bởi những huy hiệu tròn nhỏ có hình gia huy.", facts: () => [['on', "cả hai bên của dải diềm"]] },
  roundels: { text: `${B.roundels} hình tròn: mỗi hình có một kị sĩ, một thợ săn cầm giáo, một người chơi polo, một cung thủ, một người cưỡi ngựa đâm rồng.`, facts: () => [['roundels', `${B.roundels}`]] },
  inlay: { text: "Khảm: họa tiết được khoét vào đồng thau, bạc và vàng được đập vào các rãnh rồi khắc chi tiết, và một lớp hồ đen lấp phần nền để tạo tương phản.", facts: () => [['metals', "đồng thau, bạc, vàng"]] },
  text: { text: "Văn bản: các câu thơ của Firdawsi, viết thành sáu cột phía trên và phía dưới bức tranh.", facts: () => [['folio', `${M.BAHRAM.h} × ${M.BAHRAM.w} cm`]] },
  karg: { text: "Karg, ở đây là một con sói có sừng: đầu nó ở gần chúng ta ở chính giữa, thân nó trải dài về bên trái.", facts: () => [["trong bài thơ", "bị bắn bằng cung tên, bị chém đầu bằng kiếm"]] },
  hero: { text: `Bahram Gur trên lưng ngựa, đội vương miện và mang vũ khí, quá lớn so với khung tranh: một vị vua triều Sasan (${M.BAHRAM.reign[0]}–${M.BAHRAM.reign[1]}) như hình mẫu của sự cai trị công minh.`, facts: () => [['reigned', `${M.BAHRAM.reign[0]}–${M.BAHRAM.reign[1]}`]] },
  tree: { text: "Một cái cây xù xì có cành uốn cong trên cảnh: một trong những họa tiết lấy từ tranh phong cảnh Trung Quốc.", facts: () => [['source', "Các cuộn tranh và đồ gốm Trung Quốc"]] },
  circuit: { text: "Đường đi vòng: lên theo sừng của karg, dọc cành cây tới Bahram Gur, rồi xuống theo ánh nhìn và con ngựa của ông, trở lại karg.", facts: s => [["con mắt đã rời đi", `${Math.round(100 * Math.min(Math.max((M.U(s, 'bahram') - 0.05) / 0.75, 0), 1))}% quãng đường vòng`]] },
  medallion: { text: `Huy hiệu trung tâm, một hình mặt trời tỏa sáng (shamsa), với ${C.pendants} mặt dây hình bầu dục; các huy hiệu một phần tư lặp lại nó ở bốn góc.`, facts: () => [['pendants', `${C.pendants}`]] },
  border: { text: "Viền chính: các khung cartouche xen kẽ những bông hoa hồng lớn, nằm giữa hai viền hẹp họa tiết đường gấp khúc.", facts: () => [['borders', '3']] },
  field: { text: "Nền thảm: màu xanh lam đậm, phủ bởi hai lớp dây hoa lá xoắn ốc, lớp này mảnh hơn lớp kia, với những bông hoa ở các chỗ uốn.", facts: () => [["các màu trong lớp sợi tuyết", `${C.colours}`]] },
  inscription: { text: `Bảng chữ khắc ở một đầu: câu thơ đối của Hafiz, rồi “tác phẩm của kẻ nô lệ nơi ngưỡng cửa Maqsud ở Kashan vào năm ${C.ah}” (bản dịch của V&A).`, facts: () => [['date', `AH ${C.ah} (1539–40)`]] },
  lamps: { text: "Hai ngọn đèn treo, một ngọn lớn hơn ngọn kia: hình ảnh của ánh sáng thiêng liêng. Nhìn từ đầu có ngọn đèn nhỏ hơn, hai ngọn có thể trông bằng nhau.", facts: () => [['lamps', "2, kích thước khác nhau"]] },
  sight: { text: "Nhìn từ đầu: ngọn đèn gần hơn thì nhỏ hơn, nên các đường nhìn của nó mở rộng gần bằng ngọn xa hơn và lớn hơn (một sơ đồ).", facts: () => [['reading', 'debated']] },
  kaaba: { text: `Kaaba: công trình xây bằng đá granite, mặt bằng khoảng ${K.w} × ${K.d} m và cao ${K.h[0]}–${K.h[1]} m, trong tấm kiswa bằng lụa đen.`, facts: () => [['kiswa', "được thay mới mỗi năm"]] },
  hizam: { text: "Hizam: một dải câu kinh Qur’an thêu bằng chỉ quấn vàng, ở khoảng hai phần ba chiều cao của kiswa.", facts: () => [['height', "khoảng hai phần ba chiều cao"]] },
  stone: { text: "Hòn Đá Đen, đặt ở góc phía đông trong một khung bạc. Mỗi vòng tawaf đều bắt đầu và kết thúc ở đây.", facts: () => [['corner', 'eastern']] },
  tawaf: { text: `Tawaf: ${K.circuits} vòng quanh Kaaba, ngược chiều kim đồng hồ, bắt đầu từ Hòn Đá Đen.`, facts: s => [['circuit', `${M.circuitOf(M.U(s, 'kaaba'))} of ${K.circuits}`], ['direction', 'counterclockwise']] },
  jowo: { text: `Jowo Rinpoche: Đức Phật Thích Ca ngồi, dát vàng và nạm ngọc; theo truyền thống, được đưa tới Tây Tạng năm ${J.brought}; được Tsongkhapa đội vương miện năm ${J.crowned}.`, facts: () => [['arrived', `${J.brought}`], ['crowned', `${J.crowned}`]] },
  chapel: { text: "Điện Jowo, ở trung tâm Jokhang, nơi những người hành hương nối hàng đi qua pho tượng để dâng lễ.", facts: () => [['in', "Jokhang, Lhasa"]] },
  temple: { text: `Jokhang, khởi công khoảng ${J.temple} bởi Songtsen Gampo cùng các thợ thủ công Nepal: ngôi đền linh thiêng nhất ở Tây Tạng.`, facts: () => [['begun', `about ${J.temple}`]] },
  ring0: { text: "Nangkhor: đường đi vòng bên trong ngôi đền, qua các điện thờ và bánh xe cầu nguyện.", facts: () => [['direction', 'clockwise']] },
  ring1: { text: `Barkhor: đường đi vòng quanh ngôi đền, dài khoảng ${J.barkhorKm} km, cũng là con phố chợ của Lhasa.`, facts: () => [['length', `khoảng ${J.barkhorKm} km`], ['direction', 'clockwise']] },
  ring2: { text: "Lingkhor: đường đi vòng bên ngoài quanh khu phố cổ Lhasa.", facts: () => [['direction', 'clockwise']] },
  hypostyle: { text: `Đại sảnh nhiều cột (hypostyle) năm ${S[0].when}: các sảnh trụ gạch quanh sân, sâu ${M.BAYS.qibla} nhịp ở phía qibla, ${M.BAYS.back} nhịp ở phía đối diện, ${M.BAYS.side} nhịp ở hai bên.`, facts: () => [['built', `${S[0].when}`]] },
  domes: { text: `Các mái vòm thời Seljuk: mái vòm của Nizam al-Mulk phía trên mihrab (${S[1].when}), khi đó là mái vòm xây bằng đá/gạch lớn nhất thế giới Hồi giáo, và mái vòm của Taj al-Mulk ở phía bắc (${S[2].when}).`, facts: () => [["mái vòm phía nam", S[1].when], ["mái vòm phía bắc", S[2].when]] },
  iwans: { text: "Bốn iwan, những sảnh có mái vòm cuốn mở ra sân, mỗi bên một cái; cái lớn nhất, ở phía qibla, dẫn tới mái vòm mihrab. Được lát muqarnas.", facts: s => [['stage', S[Math.max(M.stageOf(M.U(s, 'isfahan')), 0)].name]] },
  minarets: { text: "Các tháp minaret thời Safavid hai bên iwan phía nam, thế kỉ 17; gạch men đã phủ các mặt tiền của sân từ thế kỉ 15.", facts: () => [['dynasty', "Safavid"]] },
  qibla: { text: "Qibla: hướng về Mecca. Bức tường qibla có mihrab, một hốc rỗng đánh dấu hướng cầu nguyện.", facts: () => [['faces', "Mecca"]] },
  frame: { text: "Khung kẻ của bức tranh, và phần lề của trang giấy quanh nó.", facts: () => [['page', `${G.h} × ${G.w} cm`]] },
  margin: { text: "Phong cảnh và bầu trời vàng chạy qua khung ra các lề ở ba phía.", facts: () => [['sides', '3']] },
  triangle: { text: "Gayumars trên ngai đá của mình, con trai ông Siyamak, và thiên thần Surush, người cảnh báo về âm mưu của Ahriman: một tam giác gồm ba hình người.", facts: () => [['reign', `${G.reign} years`]] },
  court: { text: "Triều đình: dân của Gayumars, mặc da báo, ngồi quanh ngọn núi trên các gờ đá, cùng những con thú đã được thuần hóa.", facts: () => [['reign', `${G.reign} years`]] },
  rocks: { text: "Những khuôn mặt trong đá: hàng chục khuôn mặt người và thú ẩn trong đá, một trò chơi tưởng tượng của họa sĩ Tabriz.", facts: () => [['faces', 'scores']] },
  facade: { text: `Mặt tiền Kho báu (Treasury), đục từ vách núi: một hiên cột Corinthian và một đầu hồi ở dưới, một tholos trong một đầu hồi gãy ở trên. Rộng khoảng ${P.w} m.`, facts: s => [["đá bị đục bỏ", `${Math.round(100 * M.cutU(M.U(s, 'petra')))}%`]] },
  urn: { text: "Chiếc bình trên đỉnh tholos: sa thạch đặc. Một truyền thuyết rằng nó chứa kho báu của một pharaoh đã đặt tên cho công trình.", facts: () => [['inside', "không có gì: đá đặc"]] },
  west: { text: `Pho Phật phía tây, cao ${BA.west} m trong một hốc cao ${BA.nicheW} m: niên đại phóng xạ carbon ${BA.westC14[0]}–${BA.westC14[1]} SCN.`, facts: () => [['height', `${BA.west} m`], ['destroyed', `${BA.destroyed}`]] },
  east: { text: `Pho Phật phía đông, cao ${BA.east} m: niên đại phóng xạ carbon ${BA.eastC14[0]}–${BA.eastC14[1]} SCN, cổ hơn trong hai pho.`, facts: () => [['height', `${BA.east} m`], ['destroyed', `${BA.destroyed}`]] },
  person: { text: `Một người, cao khoảng ${BA.person} m, để so tỉ lệ.`, facts: () => [['ratio', `pho Phật phía tây cao hơn khoảng ${Math.round(BA.west / BA.person)} lần`]] },
  plan: { text: "Hình học của mặt bằng: hai hình vuông xoay 45° trong một hình tròn cho ra hình bát giác của các bức tường ngoài.", facts: () => [['squares', '2'], ['sides', '8']] },
  octagon: { text: `Các bức tường ngoài hình bát giác và, bên trong, dãy cổng vòm gồm ${D.arcade} điểm đỡ (${D.arcadePiers} trụ vuông, ${D.arcade - D.arcadePiers} cột).`, facts: () => [['arcade', `${D.arcade}`]] },
  rock: { text: "Tảng Đá: hòn đá trần mà công trình bao quanh, thiêng liêng trong truyền thống Do Thái và Hồi giáo.", facts: () => [['under', "mái vòm"]] },
  dome: { text: `Mái vòm bằng gỗ, đường kính khoảng ${D.d} m trên một tang trống có ${D.drum} điểm đỡ. Được xây lại sau khi sụp đổ năm ${D.collapse}; được phủ đồng nhôm mạ vàng năm ${D.alloy}.`, facts: () => [['diameter', `khoảng ${D.d} m`], ["Mộ Thánh", `${D.sepulchre} m`]] },
  ambulatories: { text: "Hai hành lang vòng: những vòng lối đi, một bên trong dãy cổng vòm, một bên ngoài, quanh Tảng Đá.", facts: () => [['rings', '2']] },
  block: { text: `Khối chữ, cao ${F.block[0]} và rộng ${F.block[1]}, chiều rộng bằng chiều cao của trang: trang giấy được bố cục trước khi một chữ nào được viết.`, facts: () => [['lines', `${F.lines} (ví dụ của Smarthistory)`]] },
  sura: { text: "Một tiêu đề sura, viết bằng vàng trong khung dây leo vàng, với một họa tiết palmette vươn ra lề để người đọc dễ tìm.", facts: () => [['ink', 'gold']] },
  kufic: { text: "Chữ Kufic: các nét có độ đậm đều, nét ngang dài trên đường cơ sở thẳng, nét đứng ngắn, đọc từ phải sang trái; một số chữ được kéo dài (mashq).", facts: s => [['line', `${Math.min(Math.floor(M.penU(M.U(s, 'quran')) * F.lines) + 1, F.lines)} of ${F.lines}`]] },
};
