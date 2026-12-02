// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const blue = t => `<span style="color:var(--blue)">${t}</span>`;
const n0 = M.n0;
const T = M.TODAI, A = M.ARMY, F = M.FORB, B = M.BORO, G = M.ANGKOR, L = M.LONG;

export const PAGES = [
  {
    kicker: "Chương 8", title: "Nam Á, Đông Á và Đông Nam Á", sub: "300 TCN–1980 SCN",
    body: `
      <p class="lede">Nghệ thuật châu Á đã và đang mang tính toàn cầu. ${M.UNIT.works} tác phẩm bắt buộc của đơn vị này đi từ một stupa Phật giáo ở miền trung Ấn Độ, khởi công vào thế kỉ ba TCN, đến một áp phích Trung Quốc in hàng trăm triệu bản vào những năm 1960, và chúng đến từ Ấn Độ, Trung Quốc, Hàn Quốc, Nhật Bản, Campuchia và Java.</p>
      <p>Hai lực lượng chạy xuyên qua chúng. Tôn giáo: Phật giáo, Hindu giáo, Đạo giáo, Nho giáo và Thần đạo mỗi tôn giáo cần những hình thức mới (stupa, đền Hindu, thánh tượng, vườn Thiền), và phần lớn đơn vị này được làm ra để nâng đỡ đức tin và thực hành. Và trao đổi: Con đường Tơ lụa trên bộ và các tuyến đường biển theo gió mùa đã đưa Phật giáo từ Ấn Độ sang Trung Quốc, Hàn Quốc và Nhật Bản, đưa đồ sứ Trung Hoa về phía tây, và sau đó đưa đạo Hồi đến Ấn Độ và các bản in châu Âu đến với các họa sĩ Mughal.</p>
      <p>Hình chạy đồng hồ từ ${M.fmtYear(M.MAP.from)} đến ${M.fmtYear(M.MAP.to)}: mỗi tác phẩm nhô lên, ${red('red')}, tại địa điểm của nó khi đồng hồ chạm đến niên đại của nó. Những tác phẩm di chuyển được (một lá cờ, một chiếc bình, một bản in) đứng ở nơi chúng được tìm thấy hoặc được làm ra.</p>
      <table class="data">
        <tr><th>chủ đề</th><th></th><th>tác phẩm</th></tr>
        <tr><td>8.1</td><td>Vật liệu, quy trình và kĩ thuật</td><td>196, 204, 205, 210, 211</td></tr>
        <tr><td>8.2</td><td>Mục đích và khán giả</td><td>192, 193, 194, 197, 200, 201, 202, 203, 206, 212</td></tr>
        <tr><td>8.3</td><td>Tương tác trong và giữa các nền văn hóa</td><td>195, 198, 199, 208, 209</td></tr>
        <tr><td>8.4</td><td>Các lí thuyết và cách diễn giải</td><td>207</td></tr>
      </table>
      <p>Các hình thức đặc trưng của khu vực theo CED: <b>stupa</b> đựng thánh tích của Phật giáo, <b>tranh thủy mặc</b> đơn sắc trên lụa và giấy, <b>chùa tháp</b>, vườn đá và nhà trà, và <b>in khắc gỗ</b> của Nhật Bản. Hội họa ưa đường nét hơn là tạo khối, và ở Trung Quốc <b>thư pháp</b> được xếp trên hội họa. Đơn vị 8 chiếm khoảng ${M.UNIT.share} phần trắc nghiệm, gấp đôi trọng số của Đơn vị 1, 7 và 9.</p>`,
    cam: { target: [ST.map - 2, 0, 1.0], az: 0, el: 64, dist: 104 }, lit: 'w192', look: {}, scene: 'map',
    fig: "Hai mươi mốt tác phẩm, từ Sanchi đến Edo",
  },
  // ---------------- 8.1 Materials, processes and techniques ----------------
  {
    kicker: '8.1', title: "Vương miện vàng và ngọc", sub: "Silla, Hàn Quốc: một vương miện hình cây và gạc hươu",
    body: `
      ${plate(196)}
      <p class="lede">Một vương miện bằng vàng lá mỏng, cao ${M.CROWN.cm} cm, được tìm thấy ở gò phía bắc của ngôi mộ đôi Hwangnam Daechong ở Gyeongju, kinh đô của vương quốc Silla.</p>
      <p>Một dải đai đầu mang ${M.CROWN.trees} thanh dựng có hình những <b>cây</b> cách điệu, cành xếp thành từng tầng, và ở phía sau có ${M.CROWN.antlers} thanh dựng có hình <b>gạc hươu</b>. Hàng trăm miếng vàng dát nhỏ và ngọc hình dấu phẩy (<b>gogok</b>) treo trên dây kim loại khắp vương miện, để nó rung rinh và lấp lánh theo từng chuyển động; những dây trang sức dài rủ xuống hai bên.</p>
      <p>Vàng được cắt, dập và nối bằng dây: <b>đồ kim loại</b>, chất liệu mà CED nêu. Cây và gạc thường được đọc qua <b>tín ngưỡng shaman</b> của Hàn Quốc: cây nối đất với trời, hươu là con vật thiêng, vương miện của một vị vua đồng thời là người trung gian nghi lễ. Một chiếc đai trong cùng gò được khắc tên một phu nhân, nên gò phía bắc này được cho là của một vị hoàng hậu; vương miện của nhà vua ở gò phía nam làm bằng đồng mạ vàng. Mỏng và treo lỏng như vậy, có lẽ nó được làm cho nghi lễ và an táng chứ không phải để đội hằng ngày.</p>
      <p>Trong bài thi: xác định nó là của Silla qua hình thức (cây, gạc, gogok), và gắn vật liệu với địa vị và đức tin. Hình làm nó xoay: ${red('red')} các thanh dựng hình cây, ${blue('blue')} gạc hươu.</p>`,
    cam: { target: [ST.crown, 2.9, 0], az: 16, el: 14, dist: 15 }, lit: 'trees', look: {}, scene: 'crown',
    fig: "Cây ở phía trước, gạc ở phía sau",
  },
  {
    kicker: '8.1', title: "Cặp bình David", sub: "đồ sứ men lam đầu tiên có ghi niên đại",
    body: `
      ${plate(204)}
      <p class="lede">A pair of temple vases, each about ${M.VASES.cm} cm high, of white <b>porcelain</b> painted in cobalt blue <b>under the glaze</b>, made in the Yuan (Mongol) dynasty and dated by their inscriptions to ${M.VASES.year}.</p>
      <p>Each is painted in bands: a four-clawed <b>dragon</b> among clouds winds round the body, phoenixes fly on the neck, and bands of flowers and leaves fill the rest; the handles are shaped as elephants’ heads. The cobalt is painted on the unfired clay, the vase is glazed and fired once at high heat, and the blue fuses under a clear, glassy skin.</p>
      <p>The inscription on each neck names the donor, Zhang Wenjin, and records that he gave the pair, with an incense burner, to a Daoist temple of General Hu Jingyi in Jiangxi, to pray for his family’s protection and prosperity. The vases are named for Sir Percival David, who bought one in the 1920s and reunited the pair in 1935. Because they carry a date, they anchor the history of Chinese blue-and-white: when David found them, they were the earliest dated pieces known.</p>
      <p>On the exam: high-fired porcelain and cobalt underglaze as a Chinese technical achievement, and blue-and-white as a trade good imitated from Iran to Europe. The figure: ${red('red')} the dated inscriptions, ${blue('blue')} the cobalt dragons.</p>`,
    cam: { target: [ST.vases, 1.8, 0], az: 0, el: 8, dist: 15 }, lit: 'inscription', look: {}, scene: 'vases',
    fig: "Một cặp, mỗi chiếc ghi niên đại trên cổ",
  },
  {
    kicker: '8.1', title: "Chân dung Sin Sukju", sub: "một quan chức triều Joseon, ngồi, trong triều phục",
    body: `
      ${plate(205)}
      <p class="lede">Sin Sukju (${M.SUKJU.born}–${M.SUKJU.died}) là một học giả kiêm quan chức của Joseon Hàn Quốc, phục vụ nhiều vị vua, thăng đến những chức vụ cao nhất và tham gia sáng tạo bảng chữ cái Hàn Quốc, Hangul. Bức chân dung này do <b>Cục Họa sĩ Hoàng gia</b> của triều đình vẽ, có lẽ năm 1455, khi ông khoảng 38 tuổi và được phong là công thần.</p>
      <p>Ông ngồi toàn thân trên một chiếc ghế trong quan phục: mũ sa đen có cánh hai bên, áo dài, và trên ngực là một <b>bổ tử</b>, một miếng vuông thêu đôi chim giữa mây cho bất kì người xem nào biết vị trí của ông trong hệ thống quan lại dân sự. Thân hình tạo thành một hình tam giác rộng, vững chãi; khuôn mặt được vẽ bằng nét mảnh với rất ít đổ bóng, áo bằng màu phẳng với các nếp gấp sắc nét.</p>
      <p>Kĩ thuật của nó là điểm mấu chốt của CED: <b>mực và màu trên lụa</b>, nét mảnh cho khuôn mặt, màu phẳng cho áo, do các họa sĩ cung đình được đào tạo vẽ chứ không phải những người nghiệp dư là học giả. Mục đích của nó mang tính <b>Nho giáo</b>: chân dung một công thần tôn vinh sự phục vụ trung thành, và được con cháu của ông (dòng họ Sin xứ Goryeong vẫn còn giữ nó) cất giữ và thờ phụng trong các nghi lễ tổ tiên. Sự giống thật rất quan trọng, vì bức chân dung thay thế cho con người.</p>
      <p>Hình: bố cục của cuộn tranh, ${blue('blue')} hình tam giác của thân hình đang ngồi, ${red('red')} bổ tử ở trung tâm của nó.</p>`,
    cam: { target: [ST.sukju, 2.2, 0], az: 0, el: 4, dist: 15 }, lit: 'badge', look: {}, scene: 'sukju',
    fig: "Một hình tam giác và một huy hiệu phẩm hàm",
  },
  {
    kicker: '8.1', title: "Hoa mai trắng và đỏ", sub: "Cặp bình phong vàng của Ogata Korin",
    body: `
      ${plate(210)}
      <p class="lede">Một cặp <b>bình phong gấp</b> (byobu) hai tấm, mỗi bức ${M.KORIN.h} × ${M.KORIN.w} cm, của Ogata Korin, thời Edo: một cây mai trắng già ở bình phong bên trái, một cây mai đỏ non ở bình phong bên phải, và giữa chúng là một dòng suối nở rộng ra khi chảy về phía chúng ta.</p>
      <p>Nền là <b>lá vàng</b>. Dòng suối được dát bằng <b>lá bạc</b> có các dải hoa văn xoáy; bạc đã sẫm đen theo thời gian, vì thế giờ trông tối (một nghiên cứu năm 2011 của Bảo tàng MOA đã xác nhận đó là bạc). Thân cây dùng kĩ thuật <b>tarashikomi</b>, mực hoặc màu được nhỏ lên lớp còn ướt để nó đọng lại và nhòe thành vỏ cây loang lổ. Nước phẳng, trang trí đối lập với cây cối tự nhiên: hai cách nhìn trên một mặt phẳng.</p>
      <p>Korin là người đặt tên cho trường phái <b>Rinpa</b> (“Rin” từ Korin), một phong cách trang trí ông tiếp nhận từ các họa sĩ trước đó là Tawaraya Sotatsu và Hon’ami Koetsu. Những bình phong như thế này chia và trang trí các căn phòng cho thương nhân giàu có và samurai; khi gấp lại, bố cục vỡ thành những đường zigzag và dòng suối uốn theo chúng.</p>
      <p>CED ghép tác phẩm này với <i>Cơn sóng lớn</i> để so sánh. Hình gấp và mở các bình phong: ${red('red')} cây mai đỏ, ${blue('blue')} dòng suối.</p>`,
    cam: { target: [ST.korin, 1.5, 0.4], az: 0, el: 14, dist: 17 }, lit: 'redplum', look: {}, scene: 'korin',
    fig: "Hai bình phong, gấp lại và mở ra",
  },
  {
    kicker: '8.1', title: "Dưới con sóng ngoài khơi Kanagawa", sub: "Cơn sóng lớn của Hokusai, một bản in khắc gỗ",
    body: `
      ${plate(211)}
      <p class="lede">Một <b>bản in khắc gỗ nhiều màu</b>, ${M.WAVE.h} × ${M.WAVE.w} cm trong bản in của Bảo tàng Metropolitan, của Katsushika Hokusai, thuộc loạt <i>Ba mươi sáu cảnh núi Phú Sĩ</i> (${M.WAVE.series} bản in, sau đó ${M.WAVE.series + M.WAVE.added}).</p>
      <p>Một con sóng khổng lồ cuộn lên trên ba chiếc thuyền của những người chèo, đỉnh sóng vỡ thành bọt trắng như móng vuốt; xa xa và nhỏ bé, <b>núi Phú Sĩ</b> nằm dưới nó, và một con sóng nhỏ ở tiền cảnh lặp lại hình chóp của ngọn núi. Đường chân trời thấp và không gian lùi xa theo kiểu phương Tây mà Hokusai học được từ các bản in châu Âu, trong khi đường nét, màu phẳng và hoa văn vẫn là của Nhật Bản.</p>
      <p>Tranh in khắc gỗ (<b>ukiyo-e</b>, “tranh phù thế”) là công việc của cả một nhóm: nghệ sĩ vẽ thiết kế, một thợ khắc cắt một bản gỗ cho mỗi màu, một thợ in phết mực và ép chúng theo thứ tự, và một nhà xuất bản (ở đây là Nishimuraya Yohachi) trả tiền và bán. Màu xanh đậm là <b>xanh Phổ</b>, một chất màu tổng hợp nhập khẩu qua người Hà Lan và mới trở nên rẻ ở Nhật Bản. Các bản in rẻ, được làm hàng nghìn bản cho khán giả thành thị: ban đầu khoảng một nghìn bản được in, tổng cộng có lẽ tám nghìn.</p>
      <p>Ảnh hưởng của chúng lan về phía tây: khi Nhật Bản mở cửa thương mại, những bản in như thế này đã nuôi dưỡng <b>Japonisme</b> ở châu Âu (Debussy đặt con sóng lên bìa của <i>La Mer</i>, 1905). Hình: ${red('red')} con sóng, được vẽ khi nó dâng lên, ${blue('blue')} núi Phú Sĩ.</p>`,
    cam: { target: [ST.wave, 1.8, 0], az: 0, el: 4, dist: 13 }, lit: 'wave', look: {}, scene: 'wave',
    fig: "Con sóng và núi Phú Sĩ bên dưới",
  },
  // ---------------- 8.2 Purpose and audience ----------------
  {
    kicker: '8.2', title: "Đại Stupa ở Sanchi", sub: "một mái vòm đặc đựng thánh tích, người ta đi vòng quanh để lễ bái",
    body: `
      ${plate(192)}
      <p class="lede">Một <b>stupa</b> là một gò đất xây trên thánh tích của Đức Phật hoặc một vị thầy thánh thiện. Đại Stupa ở Sanchi, rộng ${M.SANCHI.d} m và cao ${M.SANCHI.h} m, khởi đầu là một gò gạch dưới thời hoàng đế Ashoka của triều Maurya vào thế kỉ ba TCN, được nhân đôi và bọc đá vào thế kỉ hai, và được thêm ${M.SANCHI.gates} cổng chạm khắc xung quanh vào khoảng thế kỉ một TCN.</p>
      <p>Nó đặc: không có phần bên trong để bước vào. Mái vòm (<b>anda</b>) đứng trên một bệ; trên đỉnh, một lan can vuông (<b>harmika</b>) bao quanh một cột trụ có ba chiếc lọng đá (<b>chattra</b>), dấu hiệu của sự tôn kính. Một hàng lan can đá (<b>vedika</b>) bao quanh lối đi vòng quanh chân, và bốn <b>torana</b> đứng ở bốn hướng chính, các xà ngang của chúng chạm các tiền kiếp và cuộc đời của Đức Phật, cùng các nữ thần cây dáng đẹp (<b>yakshi</b>) mang lại phì nhiêu và may mắn.</p>
      <p>Chức năng của nó là nghi lễ: <b>pradakshina</b>, đi theo chiều kim đồng hồ quanh mái vòm, luôn giữ nó bên tay phải, một cách thiền định trong chuyển động. Mái vòm thường được hiểu là ngọn núi của thế giới và cột trụ là trục của thế giới. Trong các phù điêu đầu tiên, chính Đức Phật không bao giờ được thể hiện dưới hình người; ngài hiện diện qua các dấu hiệu: một dấu chân, một chiếc ngai trống, một cái cây, một bánh xe.</p>
      <p>Hình: ${red('red')} một người hành hương bước vào cổng đông và đi một vòng quanh, ${blue('blue')} các cổng.</p>`,
    cam: { target: [ST.sanchi, 0.9, 0], az: 24, el: 32, dist: 20 }, lit: 'pilgrim', look: {}, scene: 'sanchi',
    fig: "Một vòng, theo chiều kim đồng hồ",
  },
  {
    kicker: '8.2', title: "Các chiến binh đất nung", sub: "một đội quân canh giữ vị hoàng đế đầu tiên của Trung Hoa",
    body: `
      ${plate(193)}
      <p class="lede">Tần Thủy Hoàng thống nhất Trung Hoa vào năm 221 TCN và tự xưng là hoàng đế đầu tiên của nó. Gần gò mộ của ông ở phía đông Tây An, những người nông dân đào giếng vào năm ${A.found} đã phá vào một hố chứa những người lính đất sét cỡ người thật, hố đầu tiên trong ba hố. Cả ba hố chứa hơn ${n0(A.figures)} hình người; riêng hố số 1, khoảng ${A.pit[0]} × ${A.pit[1]} m, ước tính chứa khoảng ${n0(A.pit1)}.</p>
      <p>Họ đứng theo thế trận, quay về hướng đông, trong các hành lang chia bằng những bức tường đất: cung thủ, bộ binh, xe ngựa, sĩ quan. Mỗi người được lắp ráp từ các bộ phận làm trong <b>khuôn</b> (bệ và bàn chân, chân, thân, tay, bàn tay, đầu) rồi hoàn thiện bằng tay, nên khuôn mặt, tóc và trang phục đều khác nhau: <b>sản xuất theo mô-đun</b> ở quy mô công nghiệp mà vẫn tạo nên cá tính riêng. Họ được sơn màu rực rỡ, nay phần lớn đã bong, và cầm vũ khí đồng thật.</p>
      <p>Mục đích của họ là phục vụ và bảo vệ hoàng đế ở thế giới bên kia, một phần của quần thể lăng mộ đồ sộ; sử gia Tư Mã Thiên viết rằng 700,000 lao động đã xây nó. Gò mộ chưa bao giờ được mở. Đội quân là bằng chứng về nhà nước Tần: sự tiêu chuẩn hóa (chữ viết, cân đo, tiền tệ, và ở đây là cả binh sĩ) và quyền lực điều động sức lao động ở quy mô này.</p>
      <p>Hình: các hàng quân của hố số 1, và trong ${red('red')} một người lính, cao khoảng ${A.m} m, được lắp ráp từ các bộ phận lần lượt.</p>`,
    cam: { target: [ST.warriors + 0.6, 0.6, -1.0], az: 22, el: 28, dist: 20 }, lit: 'soldier', look: {}, scene: 'warriors',
    fig: "Một người lính, từ các bộ phận",
  },
  {
    kicker: '8.2', title: "Cờ tang của Đại phu nhân", sub: "một tấm bản đồ vũ trụ bằng lụa, đặt trên quan tài bà",
    body: `
      ${plate(194)}
      <p class="lede">Một lá cờ hình chữ T bằng lụa vẽ, dài ${M.DAI.cm} cm, được tìm thấy năm ${M.DAI.found} trong mộ số 1 ở Mã Vương Đôi, Trường Sa, phủ lên chiếc quan tài trong cùng trong bốn lớp quan tài lồng nhau của Tân Truy, Đại phu nhân, vợ của Đại Hầu, người mất vào khoảng ${-M.DAI.died} TCN. Thi thể bà, được niêm trong than củi và đất sét, được tìm thấy còn nguyên vẹn một cách đáng kinh ngạc.</p>
      <p>Nó được đọc từ dưới lên trên qua ba cõi. Ở dưới cùng là <b>âm phủ</b>: một người khổng lồ đứng trên cá và rắn nâng đất lên. Phía trên là <b>cõi người sống</b>: những người đưa tang trong một đám tang với các bình lễ. Rồi đến chính Đại phu nhân, chống gậy, với những người hầu phía sau và những hình quỳ trước mặt, dưới một cái lọng. Một <b>đĩa bích</b> bằng ngọc, có hai con rồng luồn qua, nối các cõi. Ở trên cùng, trên thanh ngang, là <b>thiên giới</b>: mặt trời có con quạ trong đó, trăng lưỡi liềm có con cóc, một vị thần mình rắn, và cổng trời với các vị canh giữ.</p>
      <p>Mục đích của nó còn tranh cãi: một lá cờ mang theo trong đám rước tang lễ, một hình ảnh để gọi hồn trở về, hoặc một tấm hướng dẫn cho hành trình của linh hồn bà đến với các bậc bất tử. Cả ba cách đều đặt người đã khuất vào một trật tự vũ trụ, một quan niệm của người Hán về vũ trụ có nhiều tầng và liên kết với nhau.</p>
      <p>Hình: các cõi của chữ T, ${blue('blue')} đĩa bích, ${red('red')} Đại phu nhân và linh hồn bà bay lên về phía thiên giới.</p>`,
    cam: { target: [ST.dai, 2.6, 0], az: 0, el: 4, dist: 16 }, lit: 'lady', look: {}, scene: 'dai',
    fig: "Ba cõi trên một lá cờ",
  },
  {
    kicker: '8.2', title: "Chùa Todai-ji", sub: "tượng Đại Phật của một hoàng đế và những vị hộ pháp khổng lồ",
    body: `
      ${plate(197)}
      <p class="lede">Năm ${T.edict}, Thiên hoàng Shomu ra lệnh đúc một pho tượng Phật đồng khổng lồ, và chùa Todai-ji ở Nara được xây để đặt nó, đứng đầu một mạng lưới các chùa tại các tỉnh khắp Nhật Bản. Đôi mắt của tượng Phật được vẽ vào năm ${T.eye}, trong một buổi lễ có các nhà sư đến từ tận Ấn Độ.</p>
      <p>Đại Phật là <b>Vairocana</b>, vị Phật vũ trụ, ngồi, cao khoảng ${T.buddha} m, đúc bằng đồng theo từng đoạn. Gian điện của nó, <b>Daibutsuden</b>, đã bị cháy và được xây lại; gian hiện nay, hoàn thành năm ${T.rebuilt}, rộng khoảng ${T.wide} m, hẹp hơn gian đầu tiên, khoảng ${T.wideOld} m; nó từng là công trình gỗ lớn nhất thế giới trong thời gian dài. Gỗ với mái lợp ngói gốm theo các mẫu của Trung Hoa, như CED lưu ý về kiến trúc Nhật Bản.</p>
      <p>Cổng nam lớn (<b>Nandaimon</b>), xây lại vào cuối thế kỉ 12, có hai vị <b>Nio</b>, những vị vua hộ pháp dữ tợn cao khoảng ${T.nio} m, được Unkei và Kaikei cùng trường phái Kei tạc năm ${T.nioYear} trong khoảng ${T.days} ngày. Chúng được làm bằng kĩ thuật <b>ghép khối gỗ</b> (yosegi-zukuri), nhiều khối được tạc riêng rồi ghép lại, cho phép một nhóm làm việc nhanh và giữ cho gỗ không nứt. Chủ nghĩa hiện thực cơ bắp của chúng là của thời Kamakura.</p>
      <p>Mục đích: sự bảo trợ của hoàng gia biến Phật giáo thành quốc giáo, và Todai-ji là trung tâm của nó. Hình: ${red('red')} tượng Phật bên trong gian điện được cắt mở, gian đầu tiên, rộng hơn, hiện ra như một bóng ma, ${blue('blue')} các vị Nio ở cổng.</p>`,
    cam: { target: [ST.todaiji, 2.0, 1.2], az: 32, el: 24, dist: 26 }, lit: 'buddha', look: {}, scene: 'todaiji',
    fig: "Tượng Phật, gian điện, các vị hộ pháp",
  },
  {
    kicker: '8.2', title: "Đền Lakshmana", sub: "một ngôi đền Hindu như một ngọn núi vươn lên đến thánh điện",
    body: `
      ${plate(200)}
      <p class="lede">Một ngôi đền thờ thần Vishnu ở Khajuraho, do vua Chandella là Yashovarman khởi công và được cung hiến vào năm ${M.LAK.year} dưới thời con trai ông là Dhanga, theo bia khắc của đền. Đền được xây bằng sa thạch theo phong cách <b>Nagara</b> của miền Bắc Ấn Độ.</p>
      <p>Đền Hindu là ngôi nhà của một vị thần. Người hành lễ leo lên một <b>nền cao</b> (jagati) từ phía đông, đi qua hiên vào, một sảnh (<b>mandapa</b>), một đại sảnh và một tiền sảnh để vào <b>garbhagriha</b> tối tăm, “phòng tử cung”, nơi đặt tượng thần. Phía trên mỗi không gian, mái cao dần lên, cho đến tháp cao nhất, <b>shikhara</b>, đứng trên cung thánh, được vây quanh bởi những tháp nhỏ hơn: như một dãy đỉnh núi, ngọn núi thiêng Meru hay Kailasa. Ở các góc của nền có bốn điện thờ nhỏ hơn, tạo thành năm điện thờ, theo bố cục <b>panchayatana</b>.</p>
      <p>Các bức tường ngoài mang những dải điêu khắc: các vị thần, các nữ thiên thần và các cặp đôi (<b>mithuna</b>), có cặp đang ôm nhau, được xem là điềm lành và là hình ảnh của sự hợp nhất với thần linh. Thờ phụng là <b>darshan</b>, nhìn thấy thần và được thần nhìn thấy, và đi vòng quanh điện thờ. Mặt bằng dẫn từ thế giới sáng sủa bên ngoài vào trung tâm tối tăm.</p>
      <p>Hình vẽ leo lên các mái theo thứ tự, từ hiên đến tháp: ${red('red')} cung thánh và tháp shikhara của nó, ${blue('blue')} bốn điện thờ ở góc.</p>`,
    cam: { target: [ST.lakshmana, 2.0, 0], az: 14, el: 16, dist: 26 }, lit: 'shikhara', look: {}, scene: 'lakshmana',
    fig: "Các mái nâng dần lên thánh điện",
  },
  {
    kicker: '8.2', title: "Lữ khách giữa núi và suối", sub: "Phong cảnh hoành tráng của Phạm Khoan",
    body: `
      ${plate(201)}
      <p class="lede">Một bức tranh cuộn treo bằng mực và màu nhạt trên lụa, ${M.FAN.h} × ${M.FAN.w} cm, của Phạm Khoan, một họa sĩ thời Bắc Tống được cho là đã sống ẩn dật trong núi (Bảo tàng Cố cung Quốc gia, Đài Bắc).</p>
      <p>Nó được xây dựng thành ba vùng. Những tảng đá lớn lấp đầy tiền cảnh. Ở trung cảnh, cây cối phủ trên một sườn núi, một mái chùa lấp ló giữa chúng, và ở phía dưới bên phải là một đoàn la nhỏ xíu cùng các <b>lữ khách</b> đi dọc một con đường. Một dải sương cắt ngang tầm nhìn; phía sau là một <b>ngọn núi hoành tráng</b> duy nhất vươn lên choán hai phần ba tấm lụa, một thác nước mảnh đổ xuống mặt núi. Những nét chấm như giọt mưa tạo khối cho đá. Không có một điểm nhìn duy nhất: ta nhìn xuống tiền cảnh từ trên cao và nhìn lên đỉnh núi.</p>
      <p>Tỉ lệ chính là ý nghĩa: con người nhỏ bé và thiên nhiên mênh mông, có trật tự, một hình ảnh của quan niệm Đạo giáo và Tân Nho giáo về vũ trụ, trong đó con người tìm thấy chỗ đứng nhờ hòa hợp với nó. Phong cảnh trở thành đề tài hàng đầu của hội họa Trung Hoa. Chữ kí của Phạm Khoan chỉ được tìm thấy vào năm 1958, ẩn giữa những chiếc lá bên cạnh các lữ khách.</p>
      <p>Hình: ${blue('blue')} đường viền của ngọn núi, ${red('red')} các lữ khách dưới chân núi.</p>`,
    cam: { target: [ST.fankuan, 2.5, 0], az: 0, el: 4, dist: 16 }, lit: 'travelers', look: {}, scene: 'fankuan',
    fig: "Các lữ khách và ngọn núi",
  },
  {
    kicker: '8.2', title: "Shiva là Vua múa", sub: "Nataraja: một tượng đồng Chola để rước kiệu",
    body: `
      ${plate(202)}
      <p class="lede">Shiva nhảy điệu múa cực lạc tạo ra và hủy diệt vũ trụ, bên trong một vòng lửa. Tượng <b>đồng đúc</b> này được làm bằng phương pháp <b>sáp mất</b> dưới triều đại Chola ở Tamil Nadu, miền nam Ấn Độ; tượng của Bảo tàng Metropolitan cao 68.3 cm.</p>
      <p>Mọi chi tiết đều là thánh tượng học. Ở tay phải phía trên là một chiếc trống nhỏ (<b>damaru</b>), tiếng trống tạo ra; ở tay trái phía trên là lửa, thứ hủy diệt. Tay phải phía dưới giơ lên trong thủ ấn <b>abhaya</b>, “đừng sợ”. Tay trái phía dưới vắt ngang người và chỉ xuống bàn chân trái đang nhấc lên, bàn chân ban sự giải thoát. Bàn chân phải đứng trên <b>Apasmara</b>, người lùn của sự vô minh. Lọn tóc của ngài tung ra theo tốc độ của điệu múa, nữ thần sông Ganga vướng trong đó; vòng lửa (<b>prabhamandala</b>) chính là vũ trụ.</p>
      <p>Những tượng đồng như vậy dùng để <b>rước kiệu</b>: được mặc áo, đeo vòng hoa và khiêng ra khỏi đền trên đòn vào ngày lễ hội, để mọi người có thể nhìn thấy vị thần (<b>darshan</b>). Điểm mấu chốt của CED: thực hành Hindu giáo mang tính thánh tượng, nên hình ảnh các vị thần là trung tâm của việc thờ cúng. Điệu múa này gắn với ngôi đền ở Chidambaram.</p>
      <p>Hình: ${red('red')} Shiva, đung đưa trong điệu múa, ${blue('blue')} vòng lửa.</p>`,
    cam: { target: [ST.nataraja, 1.9, 0], az: 0, el: 6, dist: 15 }, lit: 'shiva', look: {}, scene: 'nataraja',
    fig: "Điệu múa trong vòng lửa",
  },
  {
    kicker: '8.2', title: "Cuộc tập kích ban đêm vào cung Sanjô", sub: "một cuộn tranh ngang của Nhật Bản về chiến tranh, đọc từ phải sang trái",
    body: `
      ${plate(203)}
      <p class="lede">Một <b>cuộn tranh cầm tay</b> bằng mực và màu trên giấy, bức tranh cao ${M.SANJO.h} cm và dài ${M.SANJO.w} cm (Bảo tàng Mỹ thuật Boston), thuộc các cuộn tranh minh họa các sự kiện thời Heiji, được vẽ vào thời Kamakura, khoảng một thế kỉ sau các sự kiện.</p>
      <p>Vào đêm ${M.SANJO.attack} (Heiji 1, tháng mười hai), Fujiwara no Nobuyori và các đồng minh Minamoto của ông tấn công cung Sanjô ở Kyoto, đốt cháy nó và bắt đi thượng hoàng Go-Shirakawa. Cuộn tranh được đọc từ <b>phải sang trái</b>, mở ra mỗi lần khoảng một sải tay: xe và kị sĩ lao tới; cung điện bốc cháy, những mái nhà của nó nhìn từ trên xuống theo góc xiên, một đám binh sĩ, cung thủ và người chết quanh đó; rồi quân đội phóng ngựa đi về bên trái cùng người bị bắt.</p>
      <p>Phong cách là <b>yamato-e</b>, hội họa kiểu Nhật Bản: màu tươi, nét mảnh, góc nhìn xiên cao vào các tòa nhà. Cuộn tranh điều khiển thời gian: người đọc hé lộ câu chuyện theo trình tự, và đám cháy là cao trào ở giữa. Khán giả của nó là triều đình và tầng lớp chiến binh ưu tú, và nó ca ngợi sự trỗi dậy của các samurai, những người sẽ cai trị Nhật Bản hàng thế kỉ từ mạc phủ Kamakura trở đi.</p>
      <p>Hình vẽ mở cuộn tranh từ đầu bên phải: ${red('red')} cung điện đang cháy, ${blue('blue')} các kị sĩ rời đi.</p>`,
    cam: { target: [ST.sanjo + 0.5, 0.4, 0.2], az: 0, el: 58, dist: 10 }, lit: 'fire', look: {}, scene: 'sanjo',
    fig: "Mỗi lần một sải tay",
  },
  {
    kicker: '8.2', title: "Tử Cấm Thành", sub: "cung điện của hoàng đế trên trục của thế giới",
    body: `
      ${plate(206)}
      <p class="lede">Hoàng cung Bắc Kinh, xây từ ${F.from} đến ${F.to} cho hoàng đế Vĩnh Lạc nhà Minh, người dời kinh đô đến đó, và là nơi ở của ${F.emperors} hoàng đế các triều Minh và Thanh cho đến khi vị vua cuối cùng thoái vị. Nó rộng ${F.long} × ${F.wide} m, bên trong một hào nước rộng ${F.moat} m và một bức tường cao ${F.wall} m; từ năm 1925 nó là Bảo tàng Cố Cung.</p>
      <p>Nó bị “cấm” vì không ai được vào nếu không có sự cho phép của hoàng đế. Mọi thứ được bố trí trên một <b>trục bắc–nam</b> nghiêm ngặt, quay mặt về phía nam như nghi lễ Trung Hoa yêu cầu đối với một nhà cai trị. Du khách đi vào qua <b>Ngọ Môn</b> hình chữ U và băng qua những sân lớn để đến <b>ngoại triều</b>: ba điện của quốc gia, lớn nhất là <b>điện Thái Hòa</b>, điện ngai vàng, được nâng trên một nền đá cẩm thạch ba tầng. Phía sau là <b>nội đình</b>, các nơi cư ngụ, và Ngự hoa viên. Các điện phụ lặp lại thành từng cặp đối xứng hai bên trục.</p>
      <p>Mặt bằng thể hiện trật tự thứ bậc Nho giáo, điều mà CED nêu riêng cho Trung Quốc (“một xã hội có thứ bậc và phân hóa”): mỗi cổng, sân và bậc thềm đưa du khách đến gần hoàng đế hơn, Thiên tử ở trung tâm thế giới. Ngói tráng men vàng dành riêng cho hoàng đế; kích thước các điện, số hình tượng trên nóc mái và độ cao các nền đánh dấu cấp bậc.</p>
      <p>Hình vẽ: ${red('red')} trục và một du khách đi dọc nó từ nam lên bắc, ${blue('blue')} hào nước.</p>`,
    cam: { target: [ST.forbidden, 0, 0.4], az: 18, el: 52, dist: 30 }, lit: 'axis', look: {}, scene: 'forbidden',
    fig: "Từ cổng đến vườn, dọc theo trục",
  },
  {
    kicker: '8.2', title: "Chủ tịch Mao trên đường đến An Nguyên", sub: "một bức tranh được làm thành áp phích cho mọi nhà",
    body: `
      ${plate(212)}
      <p class="lede">Năm ${M.MAO.year}, trong thời Cách mạng Văn hóa, sinh viên Liu Chunhua vẽ Mao Trạch Đông thời trẻ đi bộ đến các mỏ than An Nguyên ở Giang Tây vào năm ${M.MAO.walk}, để tổ chức các thợ mỏ. Bức tranh sơn dầu được tái bản thành <b>tranh in thạch bản màu</b>; có báo cáo rằng khoảng ${M.MAO.copies / 1e6} triệu bản đã được in.</p>
      <p>Mao sải bước về phía chúng ta trong chiếc áo dài của học giả, nắm tay siết chặt, cặp một chiếc ô giấy dầu dưới nách, đầu ngẩng cao. Ta thấy ông từ dưới lên trên nền trời có những đám mây và dãy núi đang tách ra: ông trẻ, điềm tĩnh, kiên định, gần như rực sáng. Phong cách là <b>chủ nghĩa hiện thực xã hội chủ nghĩa</b>, một lối vẽ hàn lâm, tự nhiên từ Liên Xô, được làm để mọi người hiểu ngay lập tức.</p>
      <p>Mục đích mang tính chính trị. Hình ảnh đặt Mao vào trung tâm cuộc bãi công An Nguyên năm 1922, một câu chuyện vốn ghi công đối thủ của ông là Liu Shaoqi, lúc đó đang bị thanh trừng, và người tổ chức Li Lisan. Được in hàng trăm triệu bản, dán trong nhà, văn phòng và trường học, in lên huy hiệu và tem, nó phục vụ sùng bái Mao giống như một thánh tượng tôn giáo phục vụ lòng sùng kính; CED liệt kê nó trong số các tác phẩm về mục đích và khán giả.</p>
      <p>Hình vẽ: ${red('red')} Mao trên áp phích, ${blue('blue')} các bản sao chất đống, mỗi tờ ${M.MAO.copies / 30 / 1e6} triệu.</p>`,
    cam: { target: [ST.mao - 0.4, 1.9, 0], az: 0, el: 6, dist: 20 }, lit: 'mao', look: {}, scene: 'mao',
    fig: "Một hình ảnh, chín trăm triệu lần",
  },
  // ---------------- 8.3 Interactions within and across cultures ----------------
  {
    kicker: '8.3', title: "Hang Long Môn", sub: "điêu khắc Phật giáo đục vào vách đá bên sông",
    body: `
      ${plate(195)}
      <p class="lede">Dọc theo khoảng một ki-lô-mét vách đá vôi ở hai bên bờ sông Y, phía nam Lạc Dương, các thợ chạm đã đục ${n0(L.caves)} hang và hốc với khoảng ${n0(L.statues)} pho tượng và ${n0(L.inscriptions)} bia khắc, từ năm 493, khi nhà Bắc Ngụy dời đô đến đây, cho đến thời Tống.</p>
      <p>Công trình lớn nhất là <b>đền Phụng Tiên</b> lộ thiên, được tạo cho hoàng đế Cao Tông nhà Đường và hoàn thành vào năm ${L.done}. Tượng Phật <b>Tì Lô Giá Na</b> (Vairocana) ngồi, cao ${L.vairocana} m, ở chính giữa, hai bên là hai đệ tử tăng nhân, hai <b>bồ tát</b> đội mũ miện, hai thiên vương và hai vị hộ pháp dữ tợn: chín pho tượng, xếp theo kích thước và vẻ tĩnh tại từ đức Phật thanh thản ra đến các hộ pháp vạm vỡ, một <b>trật tự theo tỉ lệ kích thước</b>. Tương truyền Võ Tắc Thiên đã đóng góp 20,000 quan tiền từ khoản tiền son phấn của mình cho công trình này.</p>
      <p>Địa điểm này nói về <b>sự giao lưu</b>: các hang động Phật giáo đục trong đá đã đến Trung Quốc từ Ấn Độ theo <b>Con đường Tơ lụa</b>, qua Trung Á. Các tượng Bắc Ngụy trước đó thanh mảnh và trừu tượng; tượng Tì Lô Giá Na thời Đường thì đầy đặn, tròn trịa và tự nhiên, một sự tổng hợp mang tính Trung Hoa từ các nguồn Ấn Độ và Trung Á, và hình tượng của nó đến lượt mình lại lan sang Hàn Quốc và Nhật Bản (so sánh với tượng Tì Lô Giá Na ở Todai-ji). CED gợi ý một mạng lưới khái niệm liên kết Long Môn, Borobudur và Taj Mahal.</p>
      <p>Hình vẽ: hang mở trong vách đá đầy hốc; một cây thước lần lượt đo từng hàng bên cạnh ${red('red')} đức Phật, ${blue('blue')} các hộ pháp ở hai đầu.</p>`,
    cam: { target: [ST.longmen, 3.2, 0], az: 0, el: 12, dist: 34 }, lit: 'vairocana', look: {}, scene: 'longmen',
    fig: "Chín hình tượng, xếp hạng theo kích thước",
  },
  {
    kicker: '8.3', title: "Đền Borobudur", sub: "một ngọn núi Phật giáo được leo theo hình xoắn ốc",
    body: `
      ${plate(198)}
      <p class="lede">Built by the Sailendra dynasty in central Java over a natural hill, about 123 m square at the base: ${B.square} square terraces and 3 round ones, ${B.buddhas} Buddha statues and ${n0(B.panels)} relief panels, the largest Buddhist monument in the world.</p>
      <p>It is a stupa and a <b>mandala</b>, a diagram of the cosmos, climbed in stages. The pilgrim walks each terrace <b>clockwise</b> before going up, through three realms: the foot, <b>Kamadhatu</b>, the world of desire, whose reliefs of cause and effect were later covered by an added base; the square galleries, <b>Rupadhatu</b>, the world of forms, walled with narrative reliefs of the Buddha’s lives and teaching; and the round terraces, <b>Arupadhatu</b>, the formless world, open to the sky, where ${M.STUPAS} perforated stupas (${B.round.join(', ')}) each hold a seated Buddha half seen through the stone lattice. At the summit, a great closed stupa.</p>
      <p>Borobudur shows Indic religion grafted onto Southeast Asia: Indian Buddhism, carried along the monsoon sea routes, built in Javanese volcanic stone by a local dynasty. Abandoned and overgrown, it was cleared in the 19th century and restored from 1975 to 1982 with UNESCO.</p>
      <p>The figure: ${red('red')} a pilgrim climbing round each level, ${blue('blue')} the ${M.STUPAS} stupas.</p>`,
    cam: { target: [ST.borobudur, 1.6, 0], az: 28, el: 34, dist: 30 }, lit: 'climber', look: {}, scene: 'borobudur',
    fig: "Vòng quanh từng tầng, rồi đi lên",
  },
  {
    kicker: '8.3', title: "Angkor Wat và Angkor Thom", sub: "đền-núi của người Khmer và thành phố bên cạnh",
    body: `
      ${plate(199)}
      <p class="lede">Angkor là kinh đô của đế quốc Khmer ở Campuchia. Ngôi đền lớn nhất của nó, <b>Angkor Wat</b>, được xây vào nửa đầu thế kỉ 12 cho vua Suryavarman II và dâng lên thần Vishnu của Hindu giáo.</p>
      <p>Đó là một <b>đền núi</b>, mô hình của vũ trụ Hindu giáo. Một hào nước rộng ${G.moat} m, tượng trưng cho đại dương quanh thế giới, bao quanh toàn bộ công trình, mép ngoài của nó rộng khoảng ${G.site[0]} × ${G.site[1]} km; bên trong là bức tường ngoài ${n0(G.wall[0])} × ${n0(G.wall[1])} m. Ba hành lang nối tiếp nhau, cái sau nằm trong và cao hơn cái trước, và năm tháp theo hình <b>quincunx</b> (bốn góc và một ở giữa) tượng trưng cho năm đỉnh của <b>núi Meru</b>, tháp ở giữa cao khoảng ${G.tower} m. Điều khác thường là đền quay mặt về hướng <b>tây</b>, hướng gắn với cái chết, gợi ý rằng đây cũng là đền tang lễ của nhà vua. Các hành lang của đền có những bức phù điêu dài, trong đó có cảnh <b>Khuấy biển sữa</b>, dài khoảng 49 m: các vị thần và quỷ cùng kéo một con rắn khổng lồ để khuấy ra nước trường sinh từ biển.</p>
      <p>Cuối thế kỉ ấy, Jayavarman VII xây dựng thành <b>Angkor Thom</b> có tường bao, mỗi cạnh dài 3 km, với đền Bayon ở trung tâm; ông là một tín đồ <b>Phật giáo</b> Đại thừa, và các tháp của đền mang những khuôn mặt khổng lồ, được hiểu là bồ tát Avalokiteshvara, nhà vua, hoặc cả hai. Angkor cho thấy các tôn giáo Ấn Độ được một triều đình Đông Nam Á tiếp nhận và biến đổi, cùng sự chuyển từ bảo trợ Hindu giáo sang Phật giáo ngay trong một thành phố.</p>
      <p>Hình vẽ dựng nên đền từ ngoài vào trong: ${blue('blue')} hào nước, ${red('red')} năm tòa tháp (ngôi đền theo đúng tỉ lệ, tường và hào được thu gọn lại).</p>`,
    cam: { target: [ST.angkor, 0.6, 0], az: 20, el: 40, dist: 38 }, lit: 'towers', look: {}, scene: 'angkor',
    fig: "Đại dương, tường, hành lang, đỉnh núi",
  },
  {
    kicker: '8.3', title: "Jahangir ưu ái một vị shaykh Sufi hơn các vị vua", sub: "ẩn dụ của Bichitr cho một album Mughal",
    body: `
      ${plate(208)}
      <p class="lede">Một bức tranh màu nước, vàng và mực trên giấy, ${M.JAH.h} × ${M.JAH.w} cm, của Bichitr, cho một album của hoàng đế Mughal Jahangir (Freer Gallery of Art).</p>
      <p>Jahangir ngồi trên một chiếc ngai <b>đồng hồ cát</b>, cát của nó đang cạn, và quay sang đưa một cuốn sách cho một người Sufi, Shaikh Husain của đền thờ Chishti ở Ajmer. Bên dưới chờ đợi một vị sultan Ottoman và <b>vua James I</b> của Anh, được chép từ một bức chân dung châu Âu, và ở dưới cùng là chính Bichitr, cầm một bức tranh: một bức tự họa. Sau đầu Jahangir là một <b>vầng hào quang</b> khổng lồ nối mặt trời và trăng lưỡi liềm. Bốn thiên thần nhỏ putti, những cupid có cánh của nghệ thuật châu Âu, bay phía trên và ngồi ở đồng hồ cát, nơi một dòng chữ khắc chúc hoàng đế trị vì một nghìn năm.</p>
      <p>Ý nghĩa là một <b>ẩn dụ</b>: hoàng đế ưa trí tuệ tinh thần hơn quyền lực thế tục, và sự trị vì của ông vượt trội mọi vị vua. Các nguồn của nó hỗn hợp, đúng với sự tương tác giữa các nền văn hóa của CED: hội họa bản thảo Ba Tư, chân dung Ấn Độ, và từ các bản in và tranh châu Âu do thương nhân, nhà truyền giáo và đại sứ Anh Sir Thomas Roe mang đến, vầng hào quang, các putti, cách tạo khối và chân dung tả thực. Hội họa Mughal được làm cho một nhóm khán giả nhỏ, uyên bác của triều đình để cầm xem và nghiên cứu.</p>
      <p>Hình vẽ: ${red('red')} cuốn sách chuyển từ hoàng đế sang vị shaikh, ${blue('blue')} các vị vua mà ông bỏ qua.</p>`,
    cam: { target: [ST.jahangir, 2.1, 0], az: 0, el: 4, dist: 15 }, lit: 'book', look: {}, scene: 'jahangir',
    fig: "Cuốn sách trao cho vị shaikh",
  },
  {
    kicker: '8.3', title: "Taj Mahal", sub: "một lăng mộ trong khu vườn của thiên đường",
    body: `
      ${plate(209)}
      <p class="lede">Hoàng đế Mughal Shah Jahan xây lăng mộ này ở Agra cho vợ mình là Mumtaz Mahal, người mất năm ${M.TAJ.died} khi sinh đứa con thứ mười bốn của họ. Công trình kéo dài từ ${M.TAJ.from} đến ${M.TAJ.to}, dưới sự điều hành của kiến trúc sư Ustad Ahmad Lahori.</p>
      <p>Lăng mộ bằng <b>đá cẩm thạch Makrana</b> trắng, khảm đá bán quý theo họa tiết hoa (<b>pietra dura</b>), với các câu Qur’an quanh các cổng vòm (<b>pishtaq</b>) khảm bằng đá đen, các chữ được làm lớn hơn ở phía trên để nhìn từ dưới lên thấy cùng một cỡ. Một mái vòm hình củ hành trên một trống, bốn đình có mái vòm (chhatri) và bốn tháp minaret ở các góc nền tạo nên đường nét của nó; nó cao khoảng ${M.TAJ.h} m đến chóp. Một nhà thờ Hồi giáo và một sảnh khách tương xứng nằm hai bên.</p>
      <p>Nó đứng ở đầu phía bắc của một <b>charbagh</b>, một khu vườn chia làm bốn bằng các kênh nước, hình ảnh thiên đường của Hồi giáo với bốn con sông của nó; khác thường là lăng mộ không nằm ở trung tâm khu vườn mà ở rìa, bên sông Yamuna. Nhà sử học Wayne Begley lập luận rằng toàn bộ quần thể là một mô hình của thiên đường vào Ngày Phán xét, lăng mộ tượng trưng cho Ngai của Thượng đế. Đây là ví dụ của CED về các hình thức Hồi giáo (mái vòm, lăng mộ vườn, thư pháp) đến từ Iran và Trung Á và kết hợp với những hình thức Ấn Độ (chhatri, nghề khảm).</p>
      <p>Hình vẽ: ${blue('blue')} nước của khu vườn, ${red('red')} lăng mộ ở đầu xa của nó, khi du khách bước vào từ cổng nam.</p>`,
    cam: { target: [ST.taj, 0.6, -1.2], az: 0, el: 30, dist: 22 }, lit: 'tomb', look: {}, scene: 'taj',
    fig: "Lăng mộ ở cuối khu vườn",
  },
  // ---------------- 8.4 Theories and interpretations ----------------
  {
    kicker: '8.4', title: "Chùa Ryoan-ji", sub: "một khu vườn khô Thiền mà không ai thấy trọn vẹn",
    body: `
      ${plate(207)}
      <p class="lede">Vườn đá của ngôi chùa Thiền Ryoan-ji ở Kyoto: khoảng ${M.RYO.w} × ${M.RYO.d} m sỏi trắng được cào, ${M.RYO.rocks} hòn đá trong năm nhóm (${M.RYO.groups.join(', ')}) đặt giữa rêu, và một bức tường đất thấp bằng đất sét trộn dầu, ngả màu theo thời gian khi dầu rỉ ra.</p>
      <p>Nó là một <b>karesansui</b>, một “phong cảnh khô”: nước được thể hiện bằng sỏi, được cào hằng ngày thành những đường bao quanh mỗi nhóm đá. Nó được dự định để ngắm từ hiên của tòa nhà trụ trì, khi ngồi, như một trợ giúp cho <b>thiền định</b>; người ta không đi vào trong đó. Từ bất kì điểm nào trên hiên luôn có ít nhất một hòn đá bị khuất: không ai thấy cả ${M.RYO.rocks} hòn cùng một lúc.</p>
      <p>Các cách diễn giải của nó là trọng tâm của CED ở mục 8.4, và chúng cứ thay đổi. Những hòn đảo trong một dòng suối hay trên biển; một con hổ cái đưa đàn con qua sông; các đỉnh núi trên mây; hoặc thuần túy trừu tượng, như các nhà phê bình hiện đại thường thấy, so sánh nó với nghệ thuật trừu tượng. Ngay cả niên đại của nó cũng không chắc: ngôi chùa được lập năm 1450 và xây lại sau một trận hỏa hoạn, CED cho là khoảng 1480, và thiết kế hiện nay nhiều khả năng có từ thế kỉ 18. Khu vườn không đặt ra ý nghĩa duy nhất nào, đúng như thực hành Thiền mong muốn.</p>
      <p>Hình vẽ: một người xem di chuyển dọc hiên, ${blue('blue')} các đường nhìn tới những hòn đá trong tầm mắt, ${red('red')} hòn đá bị khuất khỏi chỗ ngồi đó. (Vị trí các hòn đá là sơ đồ, không phải khảo sát, được dựng sao cho quy tắc đúng.)</p>`,
    cam: { target: [ST.ryoanji, 0, 0.5], az: 180, el: 44, dist: 42 }, lit: 'rocks', look: {}, scene: 'ryoanji',
    fig: "Mười bốn hòn nhìn thấy, một hòn bị khuất",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).artist, work(n).place, work(n).culture].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });
const P = (text, facts = () => []) => ({ text, facts });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  // the crown
  band: P("Dải đội đầu: vàng lá được cắt và đục, treo các miếng vàng nhỏ và ngọc trên dây xoắn.", () => [['height', `${M.CROWN.cm} cm`]]),
  trees: P("Ba chi tiết thẳng đứng hình cây cách điệu, phân nhánh thành từng tầng: được hiểu là cây vũ trụ nối đất với trời.", () => [['uprights', `${M.CROWN.trees}`]]),
  antlers: P("Hai chi tiết thẳng đứng hình gạc ở phía sau: con hươu, một con vật thiêng trong saman giáo của Silla.", () => [['uprights', `${M.CROWN.antlers}`]]),
  jades: P("Những viên ngọc hình dấu phẩy (gogok), treo sao cho vương miện rung rinh và lấp lánh.", () => [['stone', 'jade']]),
  // the vases
  dragons: P("Một con rồng bốn móng giữa mây quanh thân mỗi chiếc bình, vẽ bằng cobalt lên đất sét chưa nung rồi tráng men.", () => [['technique', "cobalt dưới men"]]),
  inscription: P(`Các dòng chữ khắc: Zhang Wenjin dâng cặp bình cho một đạo quán Đạo giáo của tướng Hu Jingyi, với niên đại tương đương ${M.VASES.year}.`, () => [['date', `${M.VASES.year}`]]),
  vaseL: P(`Một trong những chiếc Bình David: sứ trắng, cao khoảng ${M.VASES.cm} cm, với quai hình đầu voi.`, () => [['height', `khoảng ${M.VASES.cm} cm`]]),
  vaseR: P(`Chiếc bình còn lại của cặp, được Sir Percival David đoàn tụ vào năm 1935.`, () => [['height', `khoảng ${M.VASES.cm} cm`]]),
  // Sin Sukju
  sitter: P("Sin Sukju ngồi toàn thân trong quan phục: chiếc mũ sa có cánh, áo bào, ghế gác chân và tấm chiếu có họa tiết.", () => [['lived', `${M.SUKJU.born}–${M.SUKJU.died}`]]),
  badge: P("Huy hiệu cấp bậc: một hình vuông thêu với đôi chim giữa những đám mây, đánh dấu cấp bậc quan văn của ông.", () => [['shows', 'rank']]),
  triangle: P("Thân hình ngồi như một tam giác rộng trên trục giữa: sự vững vàng, đoan trang, nghi thức Nho giáo.", () => [['composition', "nhìn thẳng, đối xứng"]]),
  // Korin
  screens: P(`Một cặp bình phong hai tấm gập, mỗi chiếc ${M.KORIN.h} × ${M.KORIN.w} cm, lá vàng trên giấy.`, s => [['opened', `${Math.round(100 * M.foldU(M.U(s, 'korin')))}%`]]),
  whiteplum: P("Cây mai trắng già ở bình phong bên trái, thân loang lổ do tarashikomi.", () => [['technique', 'tarashikomi']]),
  redplum: P("Cây mai đỏ non ở bình phong bên phải, vươn lên và uốn cong về phía dòng suối.", () => [['screen', 'right']]),
  streamR: P("Bờ phải của dòng suối, rộng dần về phía mép dưới: cũng là lá bạc ấy, nay đã sẫm.", () => [['material', "lá bạc (đã xỉn)"]]),
  stream: P("Dòng suối: lá bạc, tạo họa tiết thành các dải xoáy, đã đen đi vì xỉn; phẳng và trang trí đối lập với những cái cây tả thực.", () => [['material', "lá bạc (đã xỉn)"]]),
  // the wave
  wave: P("Con sóng lớn: một đường cong dâng lên từ bên trái và vỡ thành những móng vuốt bọt nước trên những chiếc thuyền.", s => [['drawn', `${Math.round(100 * M.waveDraw(M.U(s, 'wave')))}%`]]),
  fuji: P("Núi Phú Sĩ, nhỏ bé và phủ tuyết ở phía xa, được đáy sóng bao khung; chủ đề của loạt tranh.", () => [['series', `${M.WAVE.series} cảnh, rồi ${M.WAVE.series + M.WAVE.added}`]]),
  boats: P("Ba chiếc thuyền nhanh (oshiokuri-bune), những người chèo cúi thấp dưới con sóng.", () => [['boats', '3']]),
  // Sanchi
  stupa: P(`Đại bảo tháp: một mái vòm đặc (anda) trên một nền, harmika và ba chiếc lọng ở trên đỉnh; rộng ${M.SANCHI.d} m.`, () => [['diameter', `${M.SANCHI.d} m`], ['height', `${M.SANCHI.h} m`]]),
  railing: P("Hàng rào đá (vedika), bao quanh lối đi quanh đáy: ranh giới giữa cái thiêng và cái bình thường.", () => [['path', 'clockwise']]),
  gates: P("Bốn cổng (torana) ở bốn hướng chính, các thanh ngang của chúng chạm các kiếp sống của Đức Phật và các yakshi.", () => [['gateways', `${M.SANCHI.gates}`]]),
  pilgrim: P("Một người hành hương làm pradakshina: vào từ phía đông và đi theo chiều kim đồng hồ, bảo tháp luôn ở bên phải.", s => [['bearing', `${Math.round(M.walkBearing(M.U(s, 'sanchi')) % 360)}° về phía đông so với hướng bắc`]]),
  // the army
  army: P(`Các hàng quân của hố 1, quay mặt về phía đông giữa các bức tường đất nện: ước tính khoảng ${M.n0(M.ARMY.pit1)} tượng trong hố này.`, () => [["hố 1", `khoảng ${M.ARMY.pit[0]} × ${M.ARMY.pit[1]} m`], ["tất cả các hố", `hơn ${M.n0(M.ARMY.figures)}`]]),
  soldier: P("Một người lính, ghép từ các bộ phận làm bằng khuôn và hoàn thiện bằng tay, nên không có hai khuôn mặt nào giống nhau.", s => { const b = M.buildU(M.U(s, 'warriors')); return [["các bộ phận đã vào vị trí", `${b.filter(x => x > 0.99).length} of ${M.PARTS.length}`]]; }),
  // Lady Dai
  heaven: P("Thiên đường, ở thanh ngang: mặt trời có con quạ, trăng lưỡi liềm có con cóc, một vị thần thân rắn, cổng trời.", () => [['realm', 'heaven']]),
  lady: P("Phu nhân Đại, chống gậy, với các thị nữ phía sau và những hình quỳ phía trước.", () => [['died', `khoảng ${-M.DAI.died} TCN`]]),
  bi: P("Đĩa ngọc bích bi, hai con rồng luồn qua, nối các cõi.", () => [['object', "đĩa ngọc"]]),
  funeral: P("Thế giới của người sống: những người đưa tang và đồ đựng cho lễ vật tang lễ.", () => [['realm', 'earth']]),
  under: P("Âm phủ: một người khổng lồ nâng trái đất, đứng trên cá và rắn.", () => [['realm', 'underworld']]),
  soul: P("Linh hồn bà bay lên, theo một cách đọc về tang phiên, từ chân dung của bà qua cổng trời.", s => [['risen', `${Math.round(100 * M.soulU(M.U(s, 'dai')))}%`]]),
  // Todai-ji
  hall: P(`Đại Phật điện, xây lại ${M.TODAI.rebuilt}: rộng khoảng ${M.TODAI.wide} m, bằng gỗ với mái lợp ngói gốm.`, () => [['width', `khoảng ${M.TODAI.wide} m`]]),
  oldhall: P(`Điện đầu tiên, rộng khoảng ${M.TODAI.wideOld} m: bản xây lại hẹp hơn.`, () => [['width', `khoảng ${M.TODAI.wideOld} m`]]),
  buddha: P(`Đại Phật, Vairocana: đồng thanh đúc, ngồi cao khoảng ${M.TODAI.buddha} m, mắt được vẽ vào năm ${M.TODAI.eye}.`, () => [['ordered', `${M.TODAI.edict}`], ['eye-opening', `${M.TODAI.eye}`]]),
  nandaimon: P("Cổng Nam Đại Môn, xây lại vào cuối thế kỉ 12, cao hai tầng.", () => [['gate', 'south']]),
  nio: P(`Hai vị hộ pháp Nio, ${M.TODAI.nioYear}: những hình tượng bằng gỗ ghép cao khoảng ${M.TODAI.nio} m của Unkei, Kaikei và trường phái Kei.`, () => [["được chạm vào năm", `khoảng ${M.TODAI.days} ngày`]]),
  // Lakshmana
  platform: P("Nền cao (jagati), lên bằng bậc thang từ phía đông: một sân thượng để đi vòng quanh ngôi đền.", () => [['faces', 'east']]),
  ...Object.fromEntries([0, 1, 2, 3].map(i => [`roof${i}`, P(`${M.LAK.roofs[i]}: mái của nó cao hơn mái trước một bậc, trên đường đến ngọn tháp.`, s => [['reached', `${Math.round(100 * M.riseU(M.U(s, 'lakshmana'))[i])}%`]])])),
  roofline: P("Các mái nhà nâng lên cao dần, từ hiên đến tháp, như một dãy đỉnh núi vươn tới núi Meru.", s => [['at', (i => i ? M.LAK.roofs[i - 1] : "cái bệ")(M.riseU(M.U(s, 'lakshmana')).filter(x => x > 0.5).length)]]),
  shikhara: P("Garbhagriha, gian thờ tối như tử cung với tượng Vishnu, dưới shikhara và các chóp tháp mọc thành cụm: ngọn núi của các vị thần.", () => [['dedicated', `${M.LAK.year} CE`]]),
  corners: P("Bốn đền thờ ở góc trên nền: cùng với ngôi đền chính, năm đền thờ của mặt bằng panchayatana.", () => [['shrines', '4 + 1']]),
  // Fan Kuan
  foreground: P("Những tảng đá ở mép dưới: tiền cảnh gần, nhìn từ trên xuống.", () => [['zone', 'foreground']]),
  middle: P("Trung cảnh: cây trên một sườn núi, một mái đền lẫn trong đó.", () => [['zone', "trung cảnh"]]),
  mountain: P("Ngọn núi đồ sộ phía sau một dải sương mù, một thác nước chảy xuống mặt núi: hai phần ba tấm lụa.", () => [['size', `${M.FAN.h} × ${M.FAN.w} cm`]]),
  travelers: P("Những lữ khách và con la của họ, bé tí ở góc dưới bên phải; chữ kí của Fan Kuan được tìm thấy cạnh họ vào năm 1958.", () => [['found', `${M.FAN.found}`]]),
  // Nataraja
  pedestal: P("Bệ hoa sen và đế: pho tượng đồng được khiêng bằng đòn trong các cuộc rước.", () => [['use', 'processional']]),
  ring: P("Vòng lửa (prabhamandala): vũ trụ mà điệu múa của Shiva tạo ra và hủy diệt.", () => [['symbol', "vũ trụ"]]),
  shiva: P("Shiva Nataraja: trống (sáng tạo), lửa (hủy diệt), “đừng sợ”, bàn tay chỉ vào bàn chân giơ lên (giải thoát).", () => [['arms', `${M.NATA.arms}`], ['medium', "đồng thanh đúc (sáp mất)"]]),
  apasmara: P("Apasmara, chú lùn của sự vô minh, dưới bàn chân phải của Shiva.", () => [["tượng trưng cho", 'ignorance']]),
  // Night Attack
  scroll: P(`Cuộn tranh cầm tay, đọc từ phải sang trái: bức tranh ${M.SANJO.h} × ${M.SANJO.w} cm.`, s => [['read', `${Math.round(100 * M.scrollU(M.U(s, 'sanjo')))}%`]]),
  arrival: P("Phần mở đầu của cuộn tranh: xe và kị sĩ lao về phía cung điện.", () => [['place', "đầu bên phải"]]),
  fire: P(`Cung Sanjo chìm trong lửa, ${M.SANJO.attack}: cao trào ở giữa cuộn tranh.`, () => [['attack', `${M.SANJO.attack}`]]),
  combat: P("Giao tranh trong các sân: cung thủ, kiếm sĩ, người chết.", () => [['style', 'yamato-e']]),
  riders: P("Quân đội phóng ngựa đi về bên trái cùng vị thượng hoàng bị bắt.", () => [['direction', 'leftward']]),
  rollers: P("Hai trục cuộn: tay trái mở cảnh tiếp theo, tay phải cuộn cảnh trước lại.", () => [['open', "khoảng một sải tay"]]),
  // the Forbidden City
  moat: P(`Hào nước quanh cung điện, rộng ${M.FORB.moat} m.`, () => [['width', `${M.FORB.moat} m`]]),
  wall: P(`Tường cung điện, cao ${M.FORB.wall} m, với một tháp canh ở mỗi góc.`, () => [['enclosed', `${M.FORB.long} × ${M.FORB.wide} m`]]),
  ...Object.fromEntries(M.AXIS.map(a => [a.key, P(`${a.name}: trên trục, trong ${a.court}.`, () => [['part', a.court]])])),
  sides: P("Các điện phụ thành từng cặp đối xứng: sự đối xứng của mặt bằng.", () => [['plan', 'symmetric']]),
  axis: P("Trục bắc–nam: mỗi cổng và sân đưa du khách đến gần hoàng đế hơn.", s => { const p = M.placeOn(M.walkZ(M.U(s, 'forbidden'))); return [['at', p.name], ['court', p.court]]; }),
  // Mao
  mao: P(`Mao sải bước về phía người xem, trong chiếc áo dài với chiếc ô, nhìn từ dưới lên: bức tranh năm ${M.MAO.year}.`, () => [["cảnh đi bộ được thể hiện", `${M.MAO.walk}`]]),
  setting: P("Dãy núi và những đám mây đang tách ra phía sau ông, và đường chân trời thấp khiến ông sừng sững.", () => [['viewpoint', "từ dưới lên"]]),
  copies: P(`Các bản sao: có báo cáo khoảng ${M.MAO.copies / 1e6} triệu bản đã được in.`, s => [["đã in đến nay", `${M.n0(Math.round(M.copiesU(M.U(s, 'mao')) * M.MAO.copies / 1e6))} million`]]),
  // Longmen
  cliff: P(`Vách đá vôi bên sông Y: ${M.n0(M.LONG.caves)} hang và hốc, khoảng ${M.n0(M.LONG.statues)} pho tượng.`, () => [['inscriptions', `${M.n0(M.LONG.inscriptions)}`]]),
  vairocana: P(`Phật Vairocana của chùa Phụng Tiên: ${M.LONG.vairocana} m, hoàn thành ${M.LONG.done}.`, () => [['height', `${M.LONG.vairocana} m`]]),
  disciples: P("Hai đệ tử, các nhà sư Kasyapa và Ananda, gần Đức Phật nhất.", () => [['rank', 'second']]),
  bodhisattvas: P("Hai bồ tát, đội mũ miện và đeo châu báu.", () => [['rank', 'third']]),
  kings: P("Hai thiên vương mặc giáp.", () => [['rank', 'fourth']]),
  guardians: P("Hai hộ pháp, vạm vỡ và trừng mắt, ở hai đầu của nhóm tượng.", () => [['rank', 'outermost']]),
  ranks: P("Các pho tượng được đo: đức Phật cao nhất, mỗi hàng ra ngoài thấp hơn một bậc, nên kích thước cho thấy thứ bậc.", s => [['risen', `${Math.round(100 * M.riseNine(M.U(s, 'longmen'))[0])}%`]]),
  // Borobudur
  kama: P(`${M.REALM3[0]}: chân đế, các phù điêu của nó bị một cái đế sau này che đi.`, () => [['realm', "1 trên 3"]]),
  rupa: P(`${M.REALM3[1]}: các bậc thềm vuông và các hành lang phù điêu của chúng.`, () => [["các tấm phù điêu", M.n0(M.BORO.panels)]]),
  arupa: P(`${M.REALM3[2]}: ba bậc thềm tròn mở ra bầu trời, đại stupa ở trên đỉnh.`, () => [['realm', "3 trên 3"]]),
  stupas: P(`${M.STUPAS} stupa đục lỗ, ${M.BORO.round.join(', ')}, mỗi stupa chứa một tượng Phật ngồi.`, () => [['stupas', `${M.STUPAS}`], ["tượng Phật tổng cộng", `${M.BORO.buddhas}`]]),
  climber: P("Một người hành hương leo lên: đi quanh mỗi bậc thềm theo chiều kim đồng hồ, rồi lên bậc tiếp theo.", s => { const v = M.climb(M.U(s, 'borobudur')); return [['level', `${v.lvl + 2}`], ['realm', M.REALM3[M.realmOf(v.lvl)].split(',')[0]]]; }),
  // Angkor
  ocean: P(`Hào nước, rộng ${M.ANGKOR.moat} m: đại dương vũ trụ. Mép ngoài của nó khoảng ${M.ANGKOR.site[0]} × ${M.ANGKOR.site[1]} km.`, () => [['width', `${M.ANGKOR.moat} m`]]),
  enclosure: P(`Tường ngoài, ${M.n0(M.ANGKOR.wall[0])} × ${M.n0(M.ANGKOR.wall[1])} m, vào từ phía tây.`, () => [['faces', 'west']]),
  galleries: P("Ba hành lang, mỗi hành lang nằm bên trong và cao hơn hành lang trước; hành lang thứ nhất mang các phù điêu dài.", () => [['galleries', '3']]),
  towers: P(`Năm ngọn tháp xếp theo hình quincunx, các đỉnh của núi Meru; ngọn ở giữa cao khoảng ${M.ANGKOR.tower} m.`, () => [['towers', `${M.ANGKOR.towers}`], ['central', `khoảng ${M.ANGKOR.tower} m`]]),
  // Jahangir
  jahangir: P("Jahangir trên ngai hình đồng hồ cát, sau lưng có vầng hào quang gồm mặt trời và trăng lưỡi liềm.", () => [['size', `${M.JAH.h} × ${M.JAH.w} cm`]]),
  rulers: P("Một vị sultan Ottoman và Vua James I của Anh, chờ bên dưới vị đạo trưởng.", () => [['figures', '2']]),
  shaikh: P("Shaikh Husain của đền Chishti ở Ajmer, đang nhận cuốn sách.", () => [['order', "Chishti"]]),
  bichitr: P("Chân dung tự họa của Bichitr ở phía dưới, cầm một bức tranh.", () => [['artist', "Bichitr"]]),
  putti: P("Bốn thiên thần nhỏ (putti) mượn từ nghệ thuật châu Âu: hai bay phía trên, hai ở chiếc ngai đồng hồ cát.", () => [['source', "các bản in châu Âu"]]),
  book: P("Cuốn sách được chuyển từ hoàng đế sang đạo trưởng: trí tuệ tâm linh được ưa chuộng hơn quyền lực thế tục.", s => [['handed', `${Math.round(100 * M.bookU(M.U(s, 'jahangir')))}%`]]),
  // Taj Mahal
  water: P("Các kênh nước chia khu vườn làm bốn, và hồ nước ở trung tâm: những dòng sông của thiên đường.", () => [['plan', 'charbagh']]),
  charbagh: P("Charbagh: bốn phần, mỗi phần lại chia làm bốn.", () => [['quarters', '4']]),
  tomb: P(`Lăng mộ: đá cẩm thạch trắng khảm pietra dura, cao khoảng ${M.TAJ.h} m đến đỉnh chóp, ở đầu phía bắc của khu vườn.`, () => [['built', `${M.TAJ.from}–${M.TAJ.to}`]]),
  minarets: P("Bốn tháp minaret ở các góc của bệ, hơi nghiêng ra ngoài.", () => [['minarets', '4']]),
  flank: P("Nhà thờ Hồi giáo ở phía tây và nhà khách tương xứng ở phía đông.", () => [['plan', 'symmetric']]),
  visitor: P("Một du khách bước vào từ cổng nam, lăng mộ phía trước bên kia toàn bộ khu vườn.", s => [['walked', `${Math.round(100 * M.tajWalk(M.U(s, 'taj')))}%`]]),
  // Ryoan-ji
  gravel: P(`Sỏi trắng được cào, khoảng ${M.RYO.w} × ${M.RYO.d} m, cào thành những đường vòng quanh mỗi nhóm đá.`, () => [['type', 'karesansui']]),
  earthwall: P("Bức tường đất thấp, đất sét trộn dầu, loang màu khi dầu thấm ra.", () => [['sides', '2']]),
  veranda: P("Hiên của gian nhà trụ trì, từ đó ngắm khu vườn khi ngồi.", () => [['view', 'seated']]),
  rocks: P(`${M.RYO.rocks} tảng đá trong năm nhóm (${M.RYO.groups.join(', ')}), đặt trong rêu.`, s => [["trong tầm nhìn", `${M.RYO.rocks - M.hiddenFrom(M.viewX(M.U(s, 'ryoanji'))).length} of ${M.RYO.rocks}`]]),
  sight: P("Một người xem đang ngồi và các đường ngắm: từ bất kì chỗ ngồi nào, ít nhất một tảng đá bị tảng khác che khuất.", s => [['hidden', `${M.hiddenFrom(M.viewX(M.U(s, 'ryoanji'))).length}`]]),
};
