// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const list = a => a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a.at(-1)}` : a[0];

export const PAGES = [
  {
    kicker: "Chương 12", title: "Phục hưng, Cải cách và thám hiểm", sub: "khoảng 1350–1650",
    body: `
      <p class="lede">Sau Cái chết Đen, châu Âu thay đổi nhanh chóng. Ở những thành phố giàu có của Ý, các nghệ sĩ và học giả nhìn lại Hy Lạp và La Mã cổ đại để tìm ý tưởng mới. Sự hồi sinh của học thuật và nghệ thuật này được gọi là <b>Phục Hưng</b>, từ tiếng Pháp có nghĩa là “tái sinh”.</p>
      <p>Các ý tưởng mới lan nhanh khi một thợ kim hoàn người Đức học được cách in sách. Những cuốn Kinh Thánh và tờ truyền đơn in ra đã giúp một tu sĩ tên là Martin Luther chia tách Giáo hội ở Tây Âu, trong cuộc <b>Cải cách Tôn giáo</b>. Và các thủy thủ châu Âu, đi tìm một tuyến đường biển đến các loại gia vị của châu Á, đã vượt qua các đại dương và nối hai nửa của thế giới lại với nhau mãi mãi.</p>
      <p>Hình cho thấy các ${red("thành bang của Ý")} nơi Phục Hưng bắt đầu.</p>`,
    cam: { target: camAt('eu', 10, 47), az: 0, el: 62, dist: 48 }, lit: 'italy', look: { reform: 0, ex: 0 }, scene: 'eu',
    fig: "Ý, nơi Phục Hưng bắt đầu",
  },
  {
    kicker: '12.1', title: "Các thành bang của Ý", sub: "thương mại, ngân hàng và những người bảo trợ",
    body: `
      <p class="lede">Ý không phải là một quốc gia mà là nhiều <b>thành bang</b> độc lập. Việc buôn bán với miền đông Địa Trung Hải, được thúc đẩy nhờ các cuộc Thập tự chinh, đã làm cho họ trở thành một số nơi giàu nhất châu Âu.</p>
      <table class="data">
        ${M.CITIES.map(c => `<tr><td>${c.name}</td><td>${c.what}</td></tr>`).join('')}
      </table>
      <p>Ở Florence, gia tộc <b>Medici</b> trở nên giàu có nhờ ngân hàng. Từ ${M.MEDICI.cosimo}, Cosimo de’ Medici kiểm soát chính quyền thành phố, và cháu nội của ông là Lorenzo, qua đời năm ${M.MEDICI.lorenzoDied}, nổi tiếng là một <b>người bảo trợ</b>: người trả tiền cho các nghệ sĩ và học giả để họ làm việc. Các gia đình giàu có, thương nhân và giáo hoàng cạnh tranh nhau để làm cho thành phố của mình đầy những công trình và tác phẩm nghệ thuật đẹp.</p>`,
    cam: { target: camAt('eu', 11, 44), az: 0, el: 62, dist: 32 }, lit: 'cities', look: { reform: 0, ex: 0 }, scene: 'eu',
    fig: "Các thành bang của Ý",
  },
  {
    kicker: '12.2', title: "Chủ nghĩa nhân văn và nghệ thuật Phục Hưng", sub: "nhìn lại Hy Lạp và La Mã",
    body: `
      <p class="lede">Các học giả thời Phục Hưng nghiên cứu các tác phẩm của Hy Lạp và La Mã cổ đại. Phong trào này, <b>chủ nghĩa nhân văn</b>, coi trọng khả năng của con người, việc nghiên cứu lịch sử, thơ ca và triết học, và cuộc sống ở thế giới này, chứ không chỉ thế giới bên kia.</p>
      <ul class="rules">
        <li>Các nghệ sĩ dùng <b>luật phối cảnh</b>, vẽ những vật ở xa nhỏ hơn để một bức tranh phẳng trông có chiều sâu, và nghiên cứu cơ thể người để vẽ nó đúng như thật.</li>
        <li><b>Leonardo da Vinci</b> (${M.ART.leonardo[0]}–${M.ART.leonardo[1]}) vẽ <i>Mona Lisa</i> và <i>Bữa tiệc cuối cùng</i>, và lấp đầy các cuốn sổ bằng những nghiên cứu về giải phẫu và thiết kế máy móc.</li>
        <li><b>Michelangelo</b> tạc bức tượng <i>David</i> (${M.ART.david[0]}–${M.ART.david[1]}) và vẽ trần Nhà nguyện Sistine ở Roma (${M.ART.sistine[0]}–${M.ART.sistine[1]}).</li>
      </ul>
      <p>Kiến trúc sư <b>Filippo Brunelleschi</b> đã giải quyết một vấn đề mà không ai khác làm được: làm sao lợp mái cho khoảng trống rộng lớn ở giao điểm của nhà thờ chính tòa Florence. Từ ${M.DOME.from} đến ${M.DOME.to}, những người thợ của ông xây một mái vòm, từng vòng một, mà không cần khung gỗ đỡ, như trong hình. Nó vẫn là mái vòm gạch lớn nhất thế giới.</p>`,
    cam: { target: [ST.dome - 1.2, 2.4, 0], az: -18, el: 18, dist: 34 }, lit: 'newring', look: { reform: 0, ex: 0 }, scene: 'dome',
    fig: "Mái vòm của Brunelleschi, 1420–1436",
  },
  {
    kicker: '12.3', title: "Máy in", sub: "sách cho nhiều người",
    body: `
      <p class="lede">Trước khi có in ấn, mọi cuốn sách ở châu Âu đều được chép tay, nên sách rất hiếm và đắt.</p>
      <p>Ở Mainz, nước Đức, khoảng ${M.PRESS.year}, <b>Johannes Gutenberg</b> chế tạo một chiếc máy in in bằng <b>chữ rời</b>: những khối kim loại nhỏ, mỗi khối là một chữ cái, có thể xếp thành dòng, bôi mực, in rồi dùng lại. Một chiếc máy in như trong hình có thể in hàng trăm tờ mỗi ngày.</p>
      <p>Cuốn Kinh Thánh của Gutenberg, hoàn thành khoảng ${M.PRESS.bible}, được in khoảng ${M.PRESS.copies} bản. Đến năm 1500, các thợ in đã làm việc ở hơn ${M.PRESS.towns} thị trấn khắp châu Âu.</p>
      <ul class="rules">
        <li>Sách trở nên rẻ hơn, và nhiều người hơn học đọc.</li>
        <li>Các ý tưởng, bản đồ và phát hiện mới lan nhanh hơn bao giờ hết, và các học giả có thể kiểm tra công trình của nhau.</li>
        <li>Nhiều sách được in bằng các ngôn ngữ thông thường hơn, không chỉ bằng tiếng Latin.</li>
      </ul>
      <p>(In bằng các khối gỗ khắc, và thậm chí bằng chữ rời, đã được phát minh sớm hơn nhiều ở Trung Quốc và Triều Tiên.)</p>`,
    cam: { target: [ST.press + 0.4, 2.0, 0], az: 18, el: 16, dist: 21 }, lit: 'type', look: { reform: 0, ex: 0 }, scene: 'press',
    fig: "Mực, máy ép, kéo",
  },
  {
    kicker: '12.4', title: "Cải cách Tôn giáo", sub: "Luther, Calvin và phản ứng của Công giáo",
    body: `
      <p class="lede">Nhiều tín đồ Kitô giáo bất mãn với sự giàu có của các nhà lãnh đạo Giáo hội và việc bán <b>giấy xá tội</b>, những khoản tiền mà Giáo hội nói có thể rút ngắn hình phạt cho tội lỗi sau khi chết.</p>
      <p>Năm ${M.THESES}, một tu sĩ người Đức, <b>Martin Luther</b>, viết <b>Chín mươi lăm luận đề</b> chống lại những việc làm như vậy ở Wittenberg. Các bản in lan khắp nước Đức chỉ trong vài tuần. Luther dạy rằng con người được cứu nhờ đức tin vào Thiên Chúa, không phải nhờ việc thiện hay tiền bạc, và rằng Kinh Thánh, chứ không phải giáo hoàng, là thẩm quyền cuối cùng. Ông từ chối rút lại lời nói của mình năm ${M.WORMS}, và dịch Kinh Thánh sang tiếng Đức.</p>
      <ul class="rules">
        <li>Những người theo Luther và những người khác tách ra khỏi Giáo hội được gọi là <b>người Tin Lành</b>. Các giáo hội ${red("Luther")} lan khắp miền bắc nước Đức và Scandinavia.</li>
        <li>Ở Geneva, <b>John Calvin</b> lãnh đạo một giáo hội ${blue("Cải cách")} nghiêm khắc, lan sang Thụy Sĩ, Hà Lan và Scotland.</li>
        <li>Ở Anh, Henry VIII đoạn tuyệt với giáo hoàng và tự xưng là người đứng đầu Giáo hội Anh vào năm ${M.SUPREMACY} (màu xám).</li>
      </ul>
      <p>Giáo hội Công giáo đáp lại bằng những cải cách của riêng mình, là <b>Cải cách Công giáo</b>. Dòng Tên mới (${M.JESUITS}) mở trường học và cử các nhà truyền giáo đi khắp thế giới, và <b>Công đồng Trent</b> (${M.TRENT[0]}–${M.TRENT[1]}) chấm dứt những lạm dụng trong khi vẫn giữ giáo lý Công giáo. Nam Âu vẫn theo Công giáo, và các cuộc chiến tranh tôn giáo diễn ra trong một thế kỉ sau đó.</p>`,
    cam: { target: camAt('eu', 10, 52), az: 0, el: 62, dist: 54 }, lit: 'lutheran', look: { reform: 1, ex: 0 }, scene: 'reform',
    fig: "Các giáo hội của châu Âu, vào khoảng năm 1600",
  },
  {
    kicker: '12.5', title: "Các chuyến thám hiểm", sub: "các tuyến đường biển vòng quanh thế giới",
    body: `
      <p class="lede">Gia vị, lụa và những hàng hóa khác từ châu Á đến châu Âu qua nhiều lớp trung gian, và mỗi lớp lại nâng giá lên. Bồ Đào Nha và Tây Ban Nha muốn đi thuyền thẳng đến châu Á.</p>
      <p>Những công cụ mới làm cho các chuyến đi dài trở nên khả thi: <b>caravel</b>, một con tàu nhỏ, nhanh có thể đi ngược gió; <b>la bàn</b> từ tính; và <b>thiên thể kế</b>, để tìm vĩ độ nhờ Mặt Trời và các vì sao. Các nhà thám hiểm ra khơi vì vàng, vì danh vọng, và để truyền bá Kitô giáo.</p>
      <table class="data">
        <tr><th>ai</th><th>khi nào</th><th>cho</th><th>làm gì</th></tr>
        ${M.VOY.map(v => `<tr><td>${v.who}</td><td>${v.years}</td><td>${v.flag}</td><td>${v.what}</td></tr>`).join('')}
      </table>
      <p>Trong số khoảng ${M.MAGELLAN.crew[0]} người lên đường cùng Magellan, chỉ có ${M.MAGELLAN.crew[1]} người trở về trên con tàu cuối cùng; bản thân Magellan bị giết ở Philippines năm ${M.MAGELLAN.killed}. Trước đó rất lâu, từ ${M.ZHENG[0]} đến ${M.ZHENG[1]}, đô đốc Trung Quốc <b>Trịnh Hòa</b> đã dẫn những hạm đội khổng lồ đi xa đến tận Đông Phi, nhưng sau đó Trung Quốc chấm dứt các chuyến đi này.</p>`,
    cam: { target: camAt('world', 10, 5), az: 0, el: 62, dist: 66 }, lit: 'voyages', look: { reform: 0, ex: 0 }, scene: 'world',
    fig: "Bốn chuyến đi, 1487–1522",
  },
  {
    kicker: '12.6', title: "Trao đổi Colombo", sub: "hai thế giới được nối lại",
    body: `
      <p class="lede">Sau năm 1492, thực vật, động vật, con người và bệnh tật vượt Đại Tây Dương theo cả hai chiều. Các nhà sử học gọi đó là <b>Cuộc trao đổi Columbus</b>.</p>
      <table class="data">
        <tr><th>${red("sang châu Mỹ")}</th><td>${list(M.TO_AMERICAS)}</td></tr>
        <tr><th>${blue("sang châu Âu, châu Phi và châu Á")}</th><td>${list(M.TO_EUROPE)}</td></tr>
      </table>
      <ul class="rules">
        <li>Khoai tây và ngô nuôi sống dân số ngày càng tăng ở châu Âu, châu Phi và châu Á.</li>
        <li>Ngựa và gia súc đã thay đổi cuộc sống trên các đồng bằng của châu Mỹ.</li>
        <li>Những bệnh như đậu mùa, mà người Mỹ bản địa không có khả năng miễn dịch, đã giết chết một phần rất lớn dân cư châu Mỹ, ở nhiều nơi là phần lớn họ.</li>
        <li>Người châu Âu lập các đồn điền mía và bắt những người châu Phi bị nô dịch làm việc trong đó, mở đầu cho việc buôn bán nô lệ qua Đại Tây Dương trên quy mô khổng lồ.</li>
      </ul>`,
    cam: { target: camAt('world', -40, 25), az: 0, el: 62, dist: 40 }, lit: 'exchange', look: { reform: 0, ex: 1 }, scene: 'exchange',
    fig: "Qua Đại Tây Dương, theo cả hai chiều",
  },
  {
    kicker: '12.7', title: "Một cách nhìn mới về vũ trụ", sub: "Cách mạng Khoa học bắt đầu",
    body: `
      <p class="lede">Trong nhiều thế kỉ, hầu hết người châu Âu chấp nhận quan điểm cổ xưa rằng Trái Đất đứng yên ở trung tâm vũ trụ, còn Mặt Trời và các hành tinh quay quanh nó.</p>
      <p>Năm ${M.COPERNICUS}, nhà thiên văn người Ba Lan <b>Nicolaus Copernicus</b> xuất bản một cuốn sách lập luận rằng ${red("Mặt Trời")} ở trung tâm và ${blue('Earth')} là một trong những hành tinh quay quanh nó.</p>
      <p>Năm ${M.GALILEO.telescope}, nhà khoa học người Ý <b>Galileo Galilei</b> chế tạo một chiếc kính thiên văn và hướng nó lên bầu trời. Năm ${M.GALILEO.moons}, ông nhìn thấy bốn mặt trăng quay quanh Sao Mộc: bằng chứng rằng không phải mọi thứ đều quay quanh Trái Đất. Vì ông bảo vệ quan điểm của Copernicus, Giáo hội đã đưa ông ra xét xử vào năm ${M.GALILEO.trial} và buộc ông rút lại lời nói.</p>
      <p>Những nhà khoa học như Copernicus và Galileo tin vào quan sát và thí nghiệm hơn là các thẩm quyền cũ. Cách tiếp cận đó, <b>phương pháp khoa học</b>, đã mở đầu Cách mạng Khoa học, và cùng với Phục Hưng, Cải cách Tôn giáo và các chuyến đi biển, nó đánh dấu sự bắt đầu của thế giới hiện đại.</p>`,
    cam: { target: [ST.sky, 0, 0], az: 0, el: 48, dist: 38 }, lit: 'sun', look: { reform: 0, ex: 0 }, scene: 'sky',
    fig: "Mặt Trời ở trung tâm",
  },
];

export const PLATES = {
  euland: { text: "Châu Âu thời Phục Hưng và Cải cách Tôn giáo.", facts: () => [] },
  italy: { text: "Các thành bang của Ý, giàu có nhờ buôn bán và ngân hàng.", facts: () => [] },
  cities: { text: "Những thành phố lớn của thời Phục Hưng Ý.", facts: () => M.CITIES.map(c => [c.name, c.what]) },
  lutheran: { text: "Các giáo hội Luther, lan ra từ Wittenberg.", facts: s => { const e = M.refEvent(s.c); return [['year', `${Math.round(M.refYear(s.c))}`], ['latest', e ? e[1] : "trước thời Luther"]]; } },
  reformed: { text: "Các giáo hội Cải cách (Calvin), lan ra từ Geneva.", facts: () => [["Calvin lãnh đạo Geneva", `${M.CALVIN}`]] },
  anglican: { text: "Giáo hội Anh, tách khỏi Roma từ thời Henry VIII.", facts: () => [["Đạo luật Tối thượng", `${M.SUPREMACY}`]] },
  reformers: { text: "Wittenberg, Geneva và Trent.", facts: () => [["Chín mươi lăm luận đề", `${M.THESES}`], ["Công đồng Trent", `${M.TRENT[0]}–${M.TRENT[1]}`]] },
  mainz: { text: "Mainz, nơi Gutenberg in cuốn Kinh Thánh của ông.", facts: () => [['press', `about ${M.PRESS.year}`]] },
  cathedral: { text: "Nhà thờ chính tòa Florence, có phần giao điểm lớn bị bỏ trống suốt nhiều thập kỉ.", facts: () => [] },
  dome: { text: "Mái vòm của Brunelleschi, xây từng vòng một mà không có khung gỗ bên dưới.", facts: s => [['year', `${Math.floor(M.domeYear(s.c))}`], ["số vòng đã xây (mô hình)", `${Math.floor(M.ringsUp(s.c) + 1e-6)} of ${M.DOME.rings}`]] },
  newring: { text: "Vòng đang được xây. Khi đã khép kín, mỗi vòng tự đứng vững.", facts: s => [['year', `${Math.floor(M.domeYear(s.c))}`]] },
  lantern: { text: "Tháp đèn trên đỉnh, được thêm vào sau khi mái vòm đã hoàn thành.", facts: () => [] },
  frame: { text: "Một máy ép trục vít bằng gỗ: xoay thanh gạt sẽ vặn tấm ép xuống giấy.", facts: () => [] },
  type: { text: "Chữ rời: các chữ cái bằng kim loại xếp thành dòng, bôi mực, in rồi dùng lại.", facts: () => [] },
  sheets: { text: "Các tờ đã in, xếp chồng để gấp và đóng sách.", facts: s => [["lượt in này", `${M.sheetsDone(s.c)} sheets`], ["Kinh Thánh Gutenberg", `about ${M.PRESS.copies}`]] },
  worldland: { text: "Thế giới, như được các chuyến đi nối lại.", facts: () => [] },
  voyages: { text: "Chuyến đi đang diễn ra.", facts: s => { const v = M.VOY[M.voyNow(s.c)]; return [['who', v.who], ['when', v.years], ['for', v.flag], ['what', v.what]]; } },
  oldroutes: { text: "Những chuyến đi đã thực hiện.", facts: () => [] },
  exchange: { text: "Cuộc trao đổi Columbus qua Đại Tây Dương.", facts: () => [] },
  westward: { text: "Được mang đến châu Mỹ.", facts: () => [['goods', M.TO_AMERICAS.join(', ')]] },
  eastward: { text: "Được mang từ châu Mỹ về.", facts: () => [['goods', M.TO_EUROPE.join(', ')]] },
  sun: { text: "Mặt Trời ở trung tâm, như Copernicus đề xuất.", facts: () => [["Cuốn sách của Copernicus", `${M.COPERNICUS}`]] },
  orbits: { text: "Quỹ đạo của các hành tinh quanh Mặt Trời (không theo tỉ lệ).", facts: () => [] },
  planets: { text: "Các hành tinh đã biết trước khi có kính thiên văn.", facts: () => [['planets', M.PLANETS.map(p => p[0]).join(', ')]] },
  earth: { text: "Trái Đất: một hành tinh giữa những hành tinh khác.", facts: () => [] },
  jupiter: { text: "Bốn mặt trăng lớn nhất của Sao Mộc, mà Galileo đã nhìn thấy.", facts: () => [['seen', `${M.GALILEO.moons}`]] },
};
