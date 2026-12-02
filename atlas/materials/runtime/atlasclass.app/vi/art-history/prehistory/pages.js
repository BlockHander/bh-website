// The chapter, page by page: text on the left (each required work as a plate, our drawing of it, with the CED caption),
// and for the figure on the right the camera, the one lit thing and what is shown. Numbers come from model.js; works,
// dates and media from works.js (the CED's own captions).
import * as M from './model.js';
import { ST } from './world.js';
import { work } from '../works.js';
import { plate } from '../plates.js';

const red = t => `<span style="color:var(--red)">${t}</span>`;
const W = n => `<i>${work(n).title}</i>`;
const H = M.HENGE, P = M.PLAN, B = M.BEAKER, C = M.CONG, L = M.LASCAUX;

export const PAGES = [
  {
    kicker: "Chủ đề 1", title: "Tiền sử toàn cầu", sub: "30,000–500 TCN",
    body: `
      <p class="lede">Con người tạo ra hình ảnh từ rất lâu trước khi biết viết. Mười một tác phẩm bắt buộc của chương này đến từ mọi châu lục có người sinh sống, và trải dài hơn hai vạn năm, từ những con vật vẽ bằng than trên các phiến đá ở Namibia đến một vòng tròn đá ở Anh và một mảnh gốm ở quần đảo Solomon.</p>
      <p>Không tác phẩm nào đi kèm lời giải thích bằng chữ viết. Ý nghĩa của chúng được dựng lại từ nơi chúng được tìm thấy, chất liệu làm nên chúng, cách chúng được tạo ra và những gì các dân tộc đời sau đã làm với những vật tương tự. Đó là bài học của chương: nghệ thuật trước khi có chữ viết là bằng chứng, và các cách diễn giải thay đổi theo bằng chứng.</p>
      <p>Hình cho đồng hồ chạy tiến theo thang logarit (để 25,500 TCN và 1000 TCN đều có chỗ): mỗi tác phẩm trồi lên, ${red('red')}, tại địa điểm phát hiện khi đồng hồ chạy tới niên đại của nó.</p>
      <table class="data">
        <tr><th>chủ đề</th><th></th><th>tác phẩm</th></tr>
        <tr><td>1.1</td><td>Những ảnh hưởng văn hóa lên nghệ thuật tiền sử</td><td>1, 9, 10</td></tr>
        <tr><td>1.2</td><td>Chất liệu, quy trình và kĩ thuật</td><td>3, 4, 5, 6, 7, 11</td></tr>
        <tr><td>1.3</td><td>Các lí thuyết và cách diễn giải</td><td>2, 8</td></tr>
      </table>
      <p>Các thời kì được đặt tên theo công cụ bằng đá: <b>Đồ đá cũ</b> (Paleolithic), <b>Đồ đá giữa</b> (Mesolithic) và <b>Đồ đá mới</b> (Neolithic: trồng trọt, chăn nuôi, làng định cư, đồ gốm và đá mài nhẵn). Chương 1 chiếm khoảng ${M.UNIT.share} phần trắc nghiệm.</p>`,
    cam: { target: [ST.map, 0, 1.2], az: 0, el: 66, dist: 74 }, lit: 'w8', look: {}, scene: 'map',
    fig: "Mười một tác phẩm, bốn châu lục",
  },
  {
    kicker: '1.1', title: "Những phiến đá Apollo 11", sub: "tác phẩm bắt buộc cổ nhất, được vẽ trên các phiến đá di động",
    body: `
      ${plate(1)}
      <p class="lede">Năm 1969, nhà khảo cổ Wolfgang Erich Wendt đang khai quật một hốc đá trên dãy núi Huns ở miền nam Namibia thì các phi hành gia Apollo 11 đặt chân lên Mặt Trăng; ông đặt tên hang theo tên sứ mệnh ấy.</p>
      <p>Sâu dưới sàn hang, ông tìm thấy ${M.SLABS} phiến đá vẽ các con vật bằng than, đất son và màu trắng. Than và vỏ trứng đà điểu từ cùng một lớp cho niên đại phóng xạ carbon là ${M.STRATA[2].bp}: đây là một trong những hình ảnh tượng hình cổ nhất ở châu Phi. Một phiến vẽ con vật giống loài mèo với những chân sau có thể là của người, có lẽ là một <b>therianthrope</b>, nửa thú nửa người, một hình tượng xuất hiện lại trong nghệ thuật của các nền văn hóa shaman.</p>
      <p>Các phiến đá là <b>vật di động</b>, được vẽ trên đá mang vào hang, không phải trên vách hang. Hình đào một rãnh xuống sàn hang: ${red('red')} lớp có các phiến đá, được nhấc ra từng phiến một. Các lớp trên và dưới chỉ là sơ đồ; lớp có phiến đá và các niên đại là của Wendt.</p>
      <p>Trong kì thi: nghệ thuật sớm nhất được tìm thấy trên khắp thế giới, và nó có chung mối quan tâm về thế giới tự nhiên, trước hết là các loài vật, và vị trí của con người trong đó.</p>`,
    cam: { target: [ST.strata + 1.2, -0.9, 0], az: -14, el: 16, dist: 26 }, lit: 'slabs', look: {}, scene: 'strata',
    fig: "Đào xuống tới các phiến đá",
  },
  {
    kicker: '1.1', title: "Đá Ambum", sub: "một sinh vật bằng đá từ vùng cao nguyên New Guinea",
    body: `
      ${plate(9)}
      <p class="lede">Một bức tượng nhỏ, cao khoảng ${M.AMBUM.cm} cm, mài từ đá greywacke, một loại đá cứng: đầu một con vật mõm dài trên thân hình gù, hai tay khoanh trước ngực.</p>
      <p>Nó được tìm thấy ở thung lũng Ambum thuộc cao nguyên Enga của Papua New Guinea và có niên đại khoảng 1500 TCN. Nó thể hiện gì thì chưa chắc: một con echidna (thú ăn kiến có gai mà người vùng cao săn bắt và quý trọng), phôi thai của một loài chim hay thú, hoặc một linh hồn tổ tiên. Phần đế của nó có thể từng dùng làm chày giã thức ăn, và người Enga, những người tìm thấy nó nhiều thế kỉ sau, giữ những hòn đá như thế trong các ngôi nhà nghi lễ như vật có quyền năng.</p>
      <p>Nó cho thấy hai điều chương này nhấn mạnh: nghệ thuật Thái Bình Dương sớm nhất đến cùng những dân tộc đã tới New Guinea qua các cầu đất liền và những chặng vượt biển ngắn khi mực nước biển còn thấp, và một vật dụng thực tế với một vật nghi lễ không nhất thiết phải tách biệt.</p>
      <p>Hình xoay nó trên bệ; ${red('red')}, cái mõm.</p>`,
    cam: { target: [ST.ambum, 1.2, 0], az: 20, el: 12, dist: 9 }, lit: 'ambum', look: {}, scene: 'ambum',
    fig: "Đá Ambum",
  },
  {
    kicker: '1.1', title: "Tượng nhỏ nữ Tlatilco", sub: "một hình người có hai khuôn mặt từ một ngôi mộ trong làng",
    body: `
      ${plate(10)}
      <p class="lede">Tlatilco là một ngôi làng nông nghiệp ở Thung lũng Mexico, nay nằm dưới Mexico City. Các ngôi mộ của nó chứa hàng trăm tượng nhỏ bằng đất sét, phần lớn là nữ, với hông và đùi rộng, tay nhỏ và mái tóc cầu kì.</p>
      <p>Bức này có <b>hai khuôn mặt và ba con mắt</b> chung một cái đầu. Việc các tượng nhỏ thể hiện phụ nữ theo lối phóng đại như vậy gợi đến sự sinh sôi; việc một số tượng có hai mặt hoặc đeo mặt nạ gợi đến điều vượt ngoài đời thường: tính đối ngẫu, sự biến hóa, cõi siêu nhiên. CED gắn những đặc điểm này với <b>shaman giáo</b>, một tôn giáo của những chuyến hành trình tâm linh mà những cư dân châu Mĩ đầu tiên có thể đã mang theo từ châu Á.</p>
      <p>Các tượng nhỏ được làm bằng tay, không dùng khuôn, và được chôn cùng người chết, trong đó có phụ nữ và trẻ em: chúng thuộc về các tập tục văn hóa định cư và mai táng mà chương này nêu tên.</p>
      <p>Hình: một hình người bằng giấy với tỉ lệ của Tlatilco, ${red("khuôn mặt thứ hai")} màu đỏ.</p>`,
    cam: { target: [ST.tlatilco, 1.2, 0], az: 16, el: 10, dist: 8 }, lit: 'tlatilco', look: {}, scene: 'tlatilco',
    fig: "Hai khuôn mặt, hông rộng",
  },
  {
    kicker: '1.2', title: "Xương cùng của loài lạc đà", sub: "một chiếc xương vốn đã trông giống một con vật",
    body: `
      ${plate(3)}
      <p class="lede">Được tìm thấy năm 1870 tại Tequixquiac, phía bắc Mexico City, đây là xương cùng (xương hình tam giác ở gốc cột sống) của một loài lạc đà đã tuyệt chủng, họ hàng của lạc đà không bướu llama, có niên đại 14,000–7000 TCN.</p>
      <p>Hình dạng của nó đã gợi đến đầu một con chó hoặc chó sói đồng cỏ. Người thợ chạm chỉ thêm một chút: các lỗ làm lỗ mũi ở đầu mút, và những đường nét làm rõ các đặc điểm. Tác phẩm nói về việc chọn một chất liệu gợi ra hình ảnh và hoàn thiện điều tự nhiên đã bắt đầu, một thói quen mà CED ghi nhận trong nghệ thuật châu Mĩ sơ khai (“điều chỉnh hình ảnh động vật theo đường nét tự nhiên của chất liệu được chọn”).</p>
      <p>Tên của chiếc xương cũng có thể quan trọng: <i>os sacrum</i>, “xương thiêng” trong tiếng Latin, một cái tên do các nhà giải phẫu châu Âu đặt, không phải do người thợ chạm. Khung chậu chứa đựng sự sống mới, và một số học giả đọc tác phẩm chạm này gắn với sự tái sinh; cách đọc đó chỉ là giả thuyết.</p>
      <p>Hình: chiếc xương, và ${red("màu đỏ")} vài dấu mà người thợ chạm để lại, hiện ra từng nét một.</p>`,
    cam: { target: [ST.sacrum, 0.6, 0.2], az: -20, el: 30, dist: 9 }, lit: 'sacrum', look: {}, scene: 'sacrum',
    fig: "Một chiếc xương, hoàn thiện thành một cái đầu",
  },
  {
    kicker: '1.2', title: "Người phụ nữ có sừng đang chạy", sub: "tranh đá từ vùng Sahara xanh",
    body: `
      ${plate(4)}
      <p class="lede">Cao nguyên Tassili n’Ajjer ở đông nam Algeria có hàng nghìn bức tranh và hình khắc trên các hốc đá. Bức này, 6000–4000 TCN, thể hiện một người phụ nữ đang chạy, có sừng trên đầu, thân mình chấm đầy sơn hoặc sẹo, và những tua rua tung bay từ tay và chân.</p>
      <p>Khi nó được vẽ, Sahara là đồng cỏ, có hồ nước, gia súc và những người chăn dắt chúng: <b>Thời kì Ẩm ướt châu Phi</b> kéo dài từ khoảng ${-M.SAHARA.wet[0]} đến ${-M.SAHARA.wet[1]} TCN. Khi nó kết thúc, vùng này hóa thành sa mạc, và các bức tranh ghi lại sự thay đổi ấy: thú hoang và thợ săn trước tiên, đàn gia súc sau đó, rồi ngựa và lạc đà.</p>
      <p>Cặp sừng của nàng có thể là mũ đội đầu, và những chấm là sơn vẽ trên người; hình người này thường được hiểu là một nữ thần hoặc một vũ công trong nghi lễ, có lẽ gắn với nông nghiệp. Sắc tố được nghiền từ đất son và các khoáng chất khác rồi trộn với chất kết dính (người ta cho rằng là sữa, trứng hoặc nhựa cây).</p>
      <p>Hình: ${red('red')} hình người đang chạy trên vách hốc đá, hết sải bước này đến sải bước khác; ${"<span style=\"color:var(--blue)\">xanh dương</span>"} nước của Sahara xanh, cạn dần khi đồng hồ chạy từ ${M.fmtYear(M.SAHARA.from)} đến ${M.fmtYear(M.SAHARA.to)}.</p>`,
    cam: { target: [ST.tassili, 1.7, 0], az: 8, el: 12, dist: 13 }, lit: 'runner', look: {}, scene: 'tassili',
    fig: "Một người chạy, và Sahara đang khô cạn",
  },
  {
    kicker: '1.2', title: "Cốc có họa tiết dê núi", sub: "gốm vẽ từ một nghĩa địa ở Susa",
    body: `
      ${plate(5)}
      <p class="lede">Một chiếc cốc cao, thành mỏng, cao ${B.h} cm, được làm ở Susa, tây nam Iran, khoảng 4200–3500 TCN và được chôn trong nghĩa địa của nó.</p>
      <p>Hình vẽ trên cốc được sắp xếp thành các <b>tầng</b> (register) ngang. Trên cùng là một dải diềm những con chim chân dài lội nước; bên dưới là một dải những con chó duỗi dài (đôi khi được hiểu là đang chạy, đôi khi là đang nằm); và lấp đầy phần lớn thân cốc là một con <b>dê núi ibex</b> (loài dê rừng núi) có cặp sừng cong phình thành hai vòng tròn lớn bao lấy một họa tiết hình học. Các con vật được giản lược thành vài hình học, và các hình ấy vừa khít với chiếc cốc: sự trừu tượng phục vụ cho một bề mặt cong.</p>
      <p>Iran sản xuất đồ gốm từ thiên niên kỉ thứ tám TCN; vào thiên niên kỉ thứ tư, <b>bàn xoay làm gốm</b> (hoặc một bàn xoay chậm) lan rộng và hình dạng bình lọ trở nên tinh xảo hơn. Việc chiếc cốc này có được vuốt trên bàn xoay hay không còn tranh cãi, nhưng thành mỏng và đường nét đều đặn cho thấy sự kiểm soát của một người thợ gốm lão luyện. Những chiếc bình như thế, đặt trong mộ, gợi đến địa vị và niềm tin vào đời sống sau cái chết.</p>
      <p>Hình xoay chiếc cốc: ${red('red')} tầng dê núi ibex, ${"<span style=\"color:var(--blue)\">xanh dương</span>"} những con chó và những con chim phía trên nó.</p>`,
    cam: { target: [ST.beaker, 1.9, 0], az: 0, el: 10, dist: 13 }, lit: 'ibex', look: {}, scene: 'beaker',
    fig: "Các tầng trên chiếc cốc đang xoay",
  },
  {
    kicker: '1.2', title: "Bia đá hình người", sub: "một phiến đá dựng đứng hóa thành một con người",
    body: `
      ${plate(6)}
      <p class="lede">Một phiến sa thạch từ bán đảo Ả Rập, thiên niên kỉ thứ tư TCN, được chạm phù điêu nông chỉ vừa đủ để thành một con người: một khuôn mặt, một sợi dây đôi vắt qua vai, một chiếc thắt lưng, và một <b>con dao găm hai lưỡi</b> ở bên hông.</p>
      <p><b>Bia đá</b> (stele) là một phiến đá dựng đứng chạm hình ảnh hoặc chữ viết. <i>Anthropomorphic</i> nghĩa là “mang hình dạng con người”. CED xếp nó vào “những bia mộ ấn tượng từ Saudi Arabia và Yemen”: những phiến đá như vậy có lẽ đứng ở các ngôi mộ hoặc nơi thiêng, đánh dấu và có lẽ đại diện cho người đã khuất.</p>
      <p>Các đường nét được đơn giản hóa và đặt phẳng trên phiến đá; hòn đá vẫn là hòn đá. Con dao găm và chiếc thắt lưng nói về địa vị (một vũ khí, có lẽ là một chiến binh), và sợi dây có thể là dấu hiệu của cấp bậc hoặc trang phục.</p>
      <p>Hình: phiến đá và các hình nổi của nó, ${red('red')} con dao găm.</p>`,
    cam: { target: [ST.stele, 1.75, 0], az: 14, el: 8, dist: 13 }, lit: 'stele', look: {}, scene: 'stele',
    fig: "Một phiến đá có thắt lưng và dao găm",
  },
  {
    kicker: '1.2', title: "Ngọc tông", sub: "ngoài vuông, trong tròn: Liangzhu, Trung Quốc",
    body: `
      ${plate(7)}
      <p class="lede">Văn hóa Liangzhu ở châu thổ sông Dương Tử, 3300–2200 TCN, chôn tầng lớp tinh hoa của mình cùng ngọc bích: đĩa (<i>bi</i>), rìu và <b>cong</b>, những ống ngoài vuông trong tròn.</p>
      <p>Ngọc bích (ở đây là nephrite) có độ cứng khoảng ${C.mohsJade} trên thang Mohs, cứng hơn sắt (khoảng ${C.mohsIron}): không thể chạm bằng kim loại, nói gì đến đá. Nó được gia công bằng <b>mài mòn</b>, cưa bằng dây hoặc lưỡi cưa mang cát ướt rồi mài và khoan, một quá trình chậm khiến mỗi món đồ trở thành sự phô bày công sức và giá trị. Lỗ khoan được khoan từ cả hai đầu.</p>
      <p>Các góc của cong mang những khuôn mặt cách điệu, mắt và miệng, có thể là một vị thần hoặc mặt nạ linh hồn, lặp lại hết tầng này đến tầng khác. Các văn bản Trung Quốc đời sau gọi chiếc <i>bi</i> tròn là biểu tượng của trời và hình vuông là của đất; việc đọc cong, trong tròn ngoài vuông, như sự nối liền trời và đất là một cách diễn giải từ các nguồn muộn hơn nhiều, không phải từ chính Liangzhu.</p>
      <p>Đây là khởi đầu của một truyền thống ngọc bích Trung Hoa dài năm nghìn năm. Hình: ${red('red')} lỗ khoan tròn, ${"<span style=\"color:var(--blue)\">xanh dương</span>"} một sợi dây cưa một góc.</p>`,
    cam: { target: [ST.cong, 1.6, 0], az: -24, el: 20, dist: 14 }, lit: 'bore', look: {}, scene: 'cong',
    fig: "Trong tròn, ngoài vuông",
  },
  {
    kicker: '1.2', title: "Mảnh đất nung, Lapita", sub: "đồ gốm của những người đầu tiên vượt biển ra vùng Thái Bình Dương xa xôi",
    body: `
      ${plate(11)}
      <p class="lede">Một mảnh đất sét nung từ quần đảo Reef, thuộc quần đảo Solomon, khoảng năm 1000 BCE, với các họa tiết được ép và khắc lên trước khi nung.</p>
      <p>Các thợ gốm Lapita trang trí đồ gốm của họ bằng <b>kĩ thuật đóng dấu răng cưa (dentate stamping)</b>: một dụng cụ có răng được ép vào đất sét ướt, tạo thành những hàng chấm nhỏ, và ở một vài chỗ ghép thành những khuôn mặt cách điệu. Cái tên này bắt nguồn từ một di chỉ ở New Caledonia được khai quật vào năm 1952. Đồ gốm đánh dấu một cuộc di cư: từ quần đảo Bismarck, khoảng ${-M.LAPITA[0].y} BCE, người Lapita chèo thuyền độc mộc có phao đi về phía đông đến những hòn đảo chưa ai từng đặt chân tới, xa tận Fiji, Tonga và Samoa vào khoảng ${-M.LAP.to} BCE, tức khoảng ${M.lapKm.toLocaleString('en-US')} km. Họ là tổ tiên của người Polynesia.</p>
      <p>CED chỉ ra đời sau của các họa tiết này: những mẫu hình học tương tự xuất hiện lại khắp khu vực trong hình xăm, vải vỏ cây (tapa) và điêu khắc cho đến ngày nay.</p>
      <p>Hình vẽ: các hòn đảo được thắp sáng ${red('red')} vào năm xuất hiện đồ gốm Lapita đầu tiên của chúng (các niên đại chỉ là ước chừng), và bên cạnh là mảnh gốm được phóng to, các chấm đóng dấu của nó tạo thành những dải và một khuôn mặt.</p>`,
    cam: { target: [ST.lapita, 0, 1.4], az: 0, el: 58, dist: 38 }, lit: 'lapita', look: {}, scene: 'lapita',
    fig: "Lapita, từng đảo một",
  },
  {
    kicker: '1.3', title: "Đại sảnh Bò rừng, Lascaux", sub: "những bức tranh trong bóng tối, và chúng để làm gì",
    body: `
      ${plate(2)}
      <p class="lede">Năm ${L.found}, bốn thiếu niên tìm thấy hang Lascaux ở Dordogne, Pháp. Gian đầu tiên của nó, <b>Đại sảnh Bò rừng</b>, được vẽ những con bò rừng aurochs (bò hoang, con lớn nhất dài khoảng ${L.bull} m), ngựa và hươu, 15,000–13,000 TCN.</p>
      <p>Các con vật chồng lên nhau và chạy theo mọi hướng, không có đường nền. Nhiều con được thể hiện theo <b>phối cảnh xoắn</b>: thân nhìn nghiêng, sừng quay ra nhìn thẳng vào người xem, mỗi bộ phận ở góc dễ nhận ra nhất. Người họa sĩ dùng sắc tố khoáng (đất son cho màu đỏ và vàng, mangan và than cho màu đen), thoa bằng nắm da, cọ và bằng cách thổi, làm việc dưới ánh sáng những ngọn đèn đá đốt mỡ động vật. Các đường viền theo những chỗ lồi của vách đá.</p>
      <p>Chúng để làm gì? Người ta không sống sâu trong hang, nên các bức tranh được vẽ cho một mục đích khác. Các cách diễn giải đã thay đổi theo bằng chứng: <b>ma thuật săn bắn</b> (của Henri Breuil, để cuộc săn thành công), nhưng các con vật được vẽ không chủ yếu là loài mà xương cho thấy người ta đã ăn (tuần lộc); hệ thống kí hiệu và các cặp đực cái (André Leroi-Gourhan); <b>shaman giáo</b>, hang như lối đi tới thế giới linh hồn, dựa trên phép loại suy dân tộc học với những người săn bắt hái lượm còn sống (David Lewis-Williams). Không cách nào được chứng minh.</p>
      <p>Hơi thở và ánh đèn của du khách đã làm hư hại các bức tranh, và hang đóng cửa với công chúng năm ${L.closed}; nay người ta đến thăm các bản sao. Hình mang một ngọn đèn vào; ${red('frieze')} hiện ra từ bóng tối khi nó đi qua.</p>`,
    cam: { target: [ST.lascaux, 1.8, -1.0], az: 6, el: 10, dist: 25 }, lit: 'frieze', look: {}, scene: 'lascaux',
    fig: "Một ngọn đèn trong Đại sảnh Bò rừng",
  },
  {
    kicker: '1.3', title: "Stonehenge", sub: "một vòng tròn đá thẳng hàng với Mặt Trời",
    body: `
      ${plate(8)}
      <p class="lede">Được xây và xây lại trong hơn một nghìn năm trên đồng bằng Salisbury, c. 2500–1600 TCN theo niên đại của CED: một vòng đá dựng đứng trong một hào và bờ đất hình tròn.</p>
      <ul>
        <li><b>Vòng đá sarsen</b>, đường kính khoảng ${H.d} m: ${H.sarsens} trụ đứng bằng sa thạch địa phương (sarsen, từ West Woods cách khoảng ${H.sarsenKm} km về phía bắc) gánh một vòng các thanh ngang.</li>
        <li>Bên trong, một <b>hình móng ngựa gồm ${H.trilithons} trilithon</b>, mỗi trilithon gồm hai trụ đứng và một thanh ngang, cao nhất ở phía sau.</li>
        <li><b>Đá xanh bluestone</b> nhỏ hơn, được kéo hoặc thả bè từ đồi Preseli ở xứ Wales, cách khoảng ${H.bluestoneKm} km.</li>
      </ul>
      <p>Đây là kiểu xây dựng <b>trụ và thanh ngang</b> (post-and-lintel), và những người xây dựng ghép các khối đá như thợ mộc ghép gỗ: mối nối <b>mộng và lỗ mộng</b> khóa thanh ngang vào trụ đứng, còn mối nối lưỡi và rãnh khóa các thanh ngang với nhau.</p>
      <p>Trục của nó hướng về <b>bình minh giữa hè</b> (khoảng ${H.axis}° về phía đông so với hướng bắc), qua Heel Stone, và theo chiều ngược lại hướng về hoàng hôn giữa đông: nhận thức về các chu kì thiên văn, như CED nêu. Nó là lịch, là đền thờ Mặt Trời, là nghĩa địa (các thi hài hỏa táng được đặt ở đó), hay là nơi chữa bệnh (đá xanh bluestone được cho là có khả năng chữa lành)? Định tuổi bằng phóng xạ carbon, các nghiên cứu về nguồn gốc của các khối đá và về Durrington Walls gần đó (một vòng gỗ lớn và ngôi làng, có lẽ là nơi ở của những người xây dựng) vẫn liên tục thay đổi câu trả lời.</p>
      <p>Hình chạy trọn một năm: điểm mọc của Mặt Trời dịch chuyển dọc chân trời và thẳng hàng với ${red('axis')} vào giữa hè.</p>`,
    cam: { target: [ST.henge + 6, 0, 0.3], az: 0, el: 58, dist: 66 }, lit: 'sun', look: {}, scene: 'henge',
    fig: "Bình minh giữa hè trên trục",
  },
];

const workPlate = n => ({ text: `${work(n).title}. ${[work(n).place, work(n).culture].filter(Boolean).join(', ')}. ${work(n).date}. ${work(n).medium}.`, facts: () => [['date', work(n).date], ['medium', work(n).medium]] });

export const PLATES = {
  ...Object.fromEntries(Object.keys(M.SITE).map(n => [`w${n}`, workPlate(+n)])),
  ...Object.fromEntries(M.STRATA.map((L, i) => [`layer${i}`, { text: `${L.name}: ${L.bp}.${L.slabs ? " Niên đại phóng xạ carbon từ than và vỏ trứng đà điểu trong lớp này (Wendt 1976)." : " Một sơ đồ của hố đào, không phải mặt cắt đo đạc."}`, facts: () => [['age', L.bp]] }])),
  slabs: { text: `${M.SLABS} phiến đá vẽ: các con vật bằng than, đất son và màu trắng, trên đá mang vào hang. Hiện ở Bảo tàng Quốc gia Namibia, Windhoek.`, facts: () => [['found', "1969 (Wendt)"], ['dated', M.STRATA[2].bp]] },
  ambum: { text: "Đá Ambum: đá greywacke, mài thành một sinh vật mõm dài hai tay khoanh. Một con echidna, một phôi thai, một tổ tiên: ý nghĩa của nó chưa chắc chắn.", facts: () => [['height', `khoảng ${M.AMBUM.cm} cm`], ['date', work(9).date]] },
  snout: { text: "Cái mõm: dài và hình ống, cong xuống từ một cái đầu hình vòm. Nó gợi đến mõm của loài echidna, mỏ chim hoặc một phôi thai cuộn tròn; không ai biết người xưa muốn thể hiện điều gì.", facts: () => [['height', `khoảng ${M.AMBUM.cm} cm`]] },
  faces: { text: "Một cái đầu, hai khuôn mặt đặt cạnh nhau: hai cái mũi, hai cái miệng và ba con mắt, con mắt giữa dùng chung. Được hiểu là tính nhị nguyên hoặc sự biến hình, một phần của tôn giáo shaman.", facts: () => [['faces', '2'], ['eyes', '3']] },
  tlatilco: { text: "Một tượng nhỏ Tlatilco: đất sét làm bằng tay, hông rộng, tay nhỏ, và một cái đầu có hai khuôn mặt và ba con mắt. Được chôn cùng người chết.", facts: () => [['date', work(10).date], ['medium', work(10).medium]] },
  sacrum: { text: "Xương cùng của một loài lạc đà đã tuyệt chủng, được chạm lỗ mũi ở đầu mút để chiếc xương trông như đầu một con chó.", facts: () => [['found', "1870, Tequixquiac"], ['date', work(3).date]] },
  water: { text: `Một Sahara xanh: hồ nước và đồng cỏ trong Thời kì Ẩm ướt châu Phi, khoảng ${-M.SAHARA.wet[0]}–${-M.SAHARA.wet[1]} TCN, sau đó khô cạn.`, facts: s => [['year', M.fmtYear(M.saharaYear(M.U(s, 'tassili')))]] },
  runner: { text: "Người phụ nữ có sừng đang chạy: sừng, thân chấm chấm, tay chân có tua rua, giữa một sải bước. Sắc tố trên đá tại Tassili n’Ajjer.", facts: () => [['date', work(4).date], ['medium', work(4).medium]] },
  beaker: { text: `Chiếc cốc có họa tiết dê núi ibex, từ nghĩa địa ở Susa: đất nung vẽ thành mỏng, cao ${B.h} cm và rộng ${B.d} cm.`, facts: () => [['height', `${B.h} cm`], ['date', work(5).date]] },
  ...Object.fromEntries(M.REGISTERS.map(r => [r.key, { text: `${r.name}: một trong các tầng vẽ của chiếc cốc, con vật được giản lược thành các hình học uốn quanh chiếc cốc.`, facts: () => [['register', r.name]] }])),
  stele: { text: "Bia đá hình người: một phiến sa thạch có khuôn mặt, một sợi dây đôi, một chiếc thắt lưng và một con dao găm hai lưỡi chạm phù điêu nông.", facts: () => [['date', work(6).date], ['medium', work(6).medium]] },
  cong: { text: `Cong ngọc bích: ${C.tiers} tầng, ngoài vuông với các khuôn mặt ở các góc, lỗ khoan tròn được khoan từ hai đầu.`, facts: () => [['date', work(7).date], ['culture', "Liangzhu"]] },
  bore: { text: "Lỗ khoan tròn, khoan từ cả hai đầu bằng ống hoặc mũi khoan và cát ướt. Trong tròn ngoài vuông: các văn bản đời sau gắn hình tròn với trời, hình vuông với đất.", facts: () => [['drilled', "từ cả hai đầu"]] },
  saw: { text: `Mài mòn: ngọc bích (độ cứng ${C.mohsJade} trên thang Mohs) cứng hơn sắt (${C.mohsIron}), nên nó được cưa và mài bằng cát mài mòn, không phải chạm khắc.`, facts: () => [['jade', `Mohs ${C.mohsJade}`], ['iron', `Mohs ${C.mohsIron}`]] },
  lapita: { text: `Đồ gốm Lapita lan về phía đông, từng đảo một, từ quần đảo Bismarck (khoảng ${-M.LAPITA[0].y} TCN) tới Samoa (khoảng ${-M.LAP.to} TCN). Các niên đại là xấp xỉ.`, facts: s => { const y = M.lapYear(M.U(s, 'lapita')), r = M.LAPITA.filter(p => p.y <= y); return [['year', M.fmtYear(y)], ['latest', r.length ? r.sort((a, b) => b.y - a.y)[0].name : '—']]; } },
  shard: { text: `${work(11).title}, quần đảo Reef: một phần thành bình gốm được trang trí trước khi nung bằng kĩ thuật đóng dấu răng cưa, những hàng chấm được ép bằng dụng cụ có răng, ở đây xếp thành các dải và một khuôn mặt cách điệu.`, facts: () => [['date', work(11).date], ['technique', "đóng dấu răng cưa"]] },
  frieze: { text: `Đại sảnh Bò rừng: bò rừng aurochs, ngựa và hươu chồng lên nhau trên vách và trần, con bò đực lớn nhất dài khoảng ${L.bull} m.`, facts: () => [['found', `${L.found}`], ['closed', `${L.closed}`]] },
  lamp: { text: "Một ngọn đèn đá: một hòn đá rỗng chứa mỡ động vật và một tim đèn. Các họa sĩ làm việc sâu trong hang dưới ánh sáng của nó.", facts: () => [['fuel', "mỡ động vật"]] },
  circle: { text: `Vòng đá sarsen: đường kính khoảng ${H.d} m, ${H.sarsens} trụ đứng và một vòng thanh ngang liên tục, được khóa bằng mối nối mộng-lỗ mộng và lưỡi-rãnh.`, facts: () => [['diameter', `khoảng ${H.d} m`], ["đá sarsen từ", `khoảng ${H.sarsenKm} km`]] },
  trilithons: { text: `${H.trilithons} trilithon, xếp hình móng ngựa mở về phía bình minh giữa hè, cao nhất ở đầu kín.`, facts: () => [['trilithons', `${H.trilithons}`]] },
  earthwork: { text: `Công trình đất, giai đoạn đầu tiên của di tích: một con hào tròn với một bờ đất bên trong, rộng khoảng ${2 * P.ditchR} m và mở ra phía đông bắc, ${P.aubrey} hố Aubrey nằm trong bờ đất, và Đại lộ (Avenue), hai bờ đất cách nhau khoảng ${P.avenue} m chạy dài ra theo trục.`, facts: () => [['enclosure', `rộng khoảng ${2 * P.ditchR} m`], ["Đá Gót chân", `kéo dài ra khoảng ${P.heel} m`]] },
  bluestones: { text: `Các tảng đá xanh (bluestone), những tảng đá nhỏ hơn được chở từ đồi Preseli ở xứ Wales, cách đó khoảng ${H.bluestoneKm} km: một vòng tròn bên trong các tảng sarsen và một hình móng ngựa bên trong các trilithon.`, facts: () => [['from', `khoảng ${H.bluestoneKm} km`], ['height', `khoảng ${P.blueH} m`]] },
  heel: { text: "Heel Stone, bên ngoài vòng tròn trên trục: nhìn từ tâm, Mặt Trời giữa hè mọc gần nó.", facts: () => [['on', "trục điểm chí"]] },
  sun: { text: `Mặt Trời mọc trong một năm: phương vị của nó dao động giữa khoảng 130° (giữa đông) và khoảng ${H.axis}° (giữa hè) về phía đông so với hướng bắc.`, facts: s => { const u = M.U(s, 'henge'); return [['month', M.monthOf(u)], ["phương vị bình minh", `${Math.round(M.sunBearing(u))}°`]]; } },
};
