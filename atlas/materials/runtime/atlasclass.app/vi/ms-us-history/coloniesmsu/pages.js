// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, EP, AP } from './world.js';

const k = n => n.toLocaleString('en-US');
const list = r => M.inRegion(r).map(c => `${c[0]} (${c[2]})`).join(', ');
const ALL = { ne: 1, mid: 1, ches: 1, south: 1 };

export const PAGES = [
  {
    kicker: "Chương 1", title: "Mười ba thuộc địa", sub: `${M.COLONIES[0][2]}–${M.COLONIES[12][2]}`,
    body: `
      <p class="lede">Từ ${M.COLONIES[0][2]} đến ${M.COLONIES[12][2]}, nước Anh lập mười ba thuộc địa dọc bờ biển Đại Tây Dương của Bắc Mỹ.</p>
      <p>Trong hình, các năm chạy từ ${M.FOUND.y0} đến ${M.FOUND.y1}. Mỗi thuộc địa nổi lên khi nó được lập, và một ghim đánh dấu thị trấn đầu tiên của nó. Các thuộc địa được vẽ với đường biên giới các bang ngày nay, nên Maine là một phần của Massachusetts và West Virginia là một phần của Virginia, như thời đó.</p>
      <p>Vùng đất này không hề trống. Hàng triệu người Mỹ bản địa sống ở Bắc Mỹ, trong hàng trăm quốc gia, và các thuộc địa lớn lên trên quê hương của họ, bằng buôn bán, bằng hiệp ước và bằng chiến tranh.</p>
      <p>Các nhà sử học chia các thuộc địa thành các vùng. Mỗi vùng có đất đai, khí hậu, con người và cách kiếm sống riêng:</p>
      <ul class="rules">
        <li><b>New England:</b> ${list('ne')}.</li>
        <li><b>Các thuộc địa miền Trung:</b> ${list('mid')}.</li>
        <li><b>Các thuộc địa miền Nam:</b> vùng Chesapeake, ${list('ches')}; và xa hơn về phía nam, ${list('south')}.</li>
      </ul>`,
    cam: { target: EP(-77.5, 38.5), az: 0, el: 60, dist: 70 }, lit: 'ches', look: ALL, scene: 'map',
    fig: "Mười ba thuộc địa được lập",
  },
  {
    kicker: '1.1', title: "Jamestown và vùng Chesapeake", sub: "thuốc lá, hội đồng đầu tiên và chế độ nô lệ",
    body: `
      <p class="lede">Thuộc địa Anh đầu tiên tồn tại lâu dài là Jamestown, Virginia, được lập vào tháng 5 năm ${M.JAMES.year}.</p>
      <p>${M.JAMES.settlers} người đàn ông và con trai đã đổ bộ. Họ đến để tìm vàng và làm giàu, không phải để làm ruộng. Nhiều người chết vì bệnh tật và đói, và thuộc địa chỉ sống sót qua những năm đầu nhờ lương thực trao đổi, hoặc lấy, từ người Powhatan.</p>
      <p><b>Thuốc lá</b> đã cứu nó. John Rolfe gửi vụ thu hoạch đầu tiên của ông vào năm ${M.JAMES.tobacco}, và thuốc lá bán chạy ở nước Anh. Các chủ đồn điền muốn có thêm đất và thêm lao động. Lúc đầu hầu hết lao động là <b>người ở giao kèo (indentured servants)</b>, làm việc vài năm để trả tiền đi tàu.</p>
      <p>Năm ${M.JAMES.burgesses} là một bước ngoặt theo hai cách:</p>
      <ul class="rules">
        <li><b>House of Burgesses</b> (Viện Burgesses) họp, hội đồng được bầu đầu tiên trong các thuộc địa Anh. Chế độ tự quản bắt đầu từ đây.</li>
        <li>Những người châu Phi đầu tiên được ghi nhận đã đến Virginia thuộc Anh. Trong những thập kỉ sau, chế độ nô lệ trở thành luật, và những người châu Phi bị bắt làm nô lệ thay thế những người ở giao kèo làm lao động chính trên các đồn điền Chesapeake.</li>
      </ul>
      <p>Maryland, được lập vào năm ${M.COLONIES[3][2]}, là nơi nương náu của người Công giáo Anh. Đạo luật Khoan dung (Toleration Act) năm 1649 bảo vệ việc thờ phụng của mọi người theo đạo Cơ Đốc.</p>`,
    cam: { target: EP(-77.5, 38), az: 0, el: 58, dist: 44 }, lit: 'ches', look: { ches: 1 }, scene: 'map',
    fig: "Chesapeake: Virginia và Maryland",
  },
  {
    kicker: '1.2', title: "New England", sub: "Người Hành hương, người Thanh giáo và các cuộc họp thị trấn",
    body: `
      <p class="lede">New England được định cư bởi những gia đình đến vì lí do tôn giáo.</p>
      <p><b>Người Hành hương (Pilgrims)</b> muốn tách khỏi Giáo hội Anh. Năm ${M.NE.compact}, ${M.NE.passengers} hành khách đi trên tàu <i>Mayflower</i>. Trước khi cập bờ ở Plymouth, ${M.NE.signers} người đàn ông đã kí <b>Mayflower Compact</b>, một thỏa thuận làm ra những luật công bằng và tuân theo chúng. Đó là một ví dụ đầu tiên về việc con người đồng ý tự cai quản mình.</p>
      <p><b>Người Thanh giáo (Puritans)</b> muốn thanh lọc giáo hội từ bên trong. Bắt đầu từ năm ${M.NE.bay}, hàng nghìn người đến định cư ở Thuộc địa Vịnh Massachusetts. Mỗi thị trấn tự lo việc của mình trong một <b>cuộc họp thị trấn (town meeting)</b>, và các thị trấn xây trường để trẻ em đọc được Kinh Thánh. Trường Harvard College mở cửa vào năm ${M.NE.harvard}.</p>
      <p>Không phải ai cũng đồng ý với các lãnh đạo Thanh giáo. <b>Roger Williams</b> bị trục xuất và lập ra Providence, Rhode Island, vào năm ${M.COLONIES[5][2]}, nơi nhà thờ và chính quyền được tách riêng. Anne Hutchinson cũng bị trục xuất.</p>
      <p>Đất đá sỏi và mùa đông dài, nên người New England sống bằng các trang trại nhỏ, đánh cá, gỗ xẻ, đóng tàu và buôn bán.</p>`,
    cam: { target: EP(-71.5, 43), az: 0, el: 58, dist: 40 }, lit: 'ne', look: { ne: 1 }, scene: 'map',
    fig: "New England",
  },
  {
    kicker: '1.3', title: "Các thuộc địa miền Trung", sub: "nhiều dân tộc, nhiều tín ngưỡng, nhiều lúa mì",
    body: `
      <p class="lede">Các thuộc địa miền Trung là vùng đa dạng nhất trong ba vùng.</p>
      <p>Người Hà Lan lập New Netherland trên sông Hudson. Khi người Anh chiếm nó vào năm ${M.MID.taken}, nó trở thành New York và New Jersey. Người Thụy Điển đã định cư ở Delaware. Người Đức, người Scots-Irish, người Hà Lan, người Anh và người châu Phi, tự do và bị bắt làm nô lệ, sống cạnh nhau.</p>
      <p><b>William Penn</b>, một tín đồ Quaker, nhận được Pennsylvania vào năm ${M.MID.penn}. Ông gọi đó là một “cuộc thử nghiệm thiêng liêng” (holy experiment): người định cư theo bất kì tín ngưỡng nào cũng được chào đón, và Penn mua đất của người Lenape bằng hiệp ước. Philadelphia trở thành thành phố lớn nhất trong các thuộc địa.</p>
      <p>Đất đai màu mỡ và khí hậu ôn hòa hơn đã biến vùng này thành <b>vựa lúa</b> của các thuộc địa. Nông dân trồng lúa mì và ngô và chở bột mì từ New York và Philadelphia.</p>
      <table class="data">
        <tr><th>vùng</th><th>đất đai và khí hậu</th><th>cách kiếm sống</th></tr>
        <tr><td>New England</td><td>đất sỏi đá, mùa đông lạnh</td><td>trang trại nhỏ, đánh cá, tàu thuyền, buôn bán</td></tr>
        <tr><td>Miền Trung</td><td>đất màu mỡ, ôn hòa hơn</td><td>lúa mì và các loại ngũ cốc khác, buôn bán</td></tr>
        <tr><td>Miền Nam</td><td>đất màu mỡ, mùa hè dài và ấm</td><td>các đồn điền thuốc lá, gạo và chàm</td></tr>
      </table>`,
    cam: { target: EP(-75.5, 41), az: 0, el: 58, dist: 40 }, lit: 'mid', look: { mid: 1 }, scene: 'map',
    fig: "Các thuộc địa miền Trung",
  },
  {
    kicker: '1.4', title: "Các thuộc địa miền Nam", sub: "đồn điền và lao động nô lệ",
    body: `
      <p class="lede">Ở miền Nam, khí hậu ấm và mùa trồng trọt dài khiến các <b>đồn điền</b> sinh lời.</p>
      <p>Các thuộc địa Carolina được cấp hiến chương vào năm ${M.COLONIES[7][2]}. Ở South Carolina, các chủ đồn điền trồng <b>gạo</b> và <b>cây chàm</b> (một loại thuốc nhuộm xanh) bằng sức lao động của những người châu Phi bị bắt làm nô lệ, nhiều người trong số họ vốn đã biết trồng lúa ở Tây Phi. Đến đầu những năm 1700, số người bị bắt làm nô lệ đông hơn số dân tự do ở đó. Năm 1739, trong cuộc nổi dậy Stono (Stono Rebellion), những người bị bắt làm nô lệ nổi dậy và đi về phía nam hướng tới tự do ở Florida thuộc Tây Ban Nha trước khi bị chặn lại.</p>
      <p><b>Georgia</b>, thuộc địa cuối cùng, được cấp hiến chương vào năm ${M.COLONIES[12][2]}. James Oglethorpe lập kế hoạch cho nó như một khởi đầu mới cho người Anh nghèo và như một vùng đệm giữa South Carolina và Florida thuộc Tây Ban Nha. Lúc đầu nó cấm chế độ nô lệ, rồi cho phép vào năm 1751.</p>
      <p>Chế độ nô lệ hợp pháp ở cả mười ba thuộc địa. Nhưng nó là nền tảng của nền kinh tế miền Nam, và những người giàu nhất của vùng là các chủ đồn điền sở hữu nhiều lao động nô lệ.</p>`,
    cam: { target: EP(-80.5, 34), az: 0, el: 58, dist: 46 }, lit: 'south', look: { south: 1 }, scene: 'map',
    fig: "Carolina và Georgia",
  },
  {
    kicker: '1.5', title: "Hành trình Trung gian", sub: "buôn bán nô lệ Đại Tây Dương",
    body: `
      <p class="lede">Những người châu Phi bị bắt làm nô lệ bị chở qua Đại Tây Dương trong <b>Hành trình Trung gian (Middle Passage)</b>, chặng giữa của một tam giác thương mại.</p>
      <p>Từ ${M.SLAVE.from} đến ${M.SLAVE.to}, khoảng ${M.SLAVE.embarked} triệu người châu Phi bị ép lên các tàu nô lệ. Khoảng ${M.SLAVE.landed} triệu người sống sót sau chuyến đi; khoảng ${M.pctLost()}% chết trên biển, vì bệnh tật, đói và sự tàn ác trong các khoang tàu chật chội.</p>
      <p>Hầu hết bị đưa đến vùng Caribe và Brazil. Khoảng ${k(M.SLAVE.mainland)} người được chở thẳng đến lục địa Bắc Mỹ. Ở đó, dân số bị bắt làm nô lệ tăng chủ yếu nhờ sinh đẻ, và chế độ nô lệ truyền từ cha mẹ sang con cái.</p>
      <p>Những người châu Phi bị bắt làm nô lệ giữ cho một phần văn hóa của họ còn sống: âm nhạc, món ăn, truyện kể và đức tin. Họ phản kháng bằng cách làm việc chậm, bỏ trốn và đôi khi nổi dậy.</p>
      <p>Tuyến màu đỏ là Hành trình Trung gian, từ Tây Phi đến Tây Ấn.</p>`,
    cam: { target: AP(-38, 26), az: 0, el: 58, dist: 82 }, lit: 'passage', look: {}, scene: 'trade',
    fig: "Hành trình Trung gian",
  },
  {
    kicker: '1.6', title: "Thương mại và chế độ tự quản", sub: "chủ nghĩa trọng thương, và các thuộc địa tự lo việc của mình",
    body: `
      <p class="lede">Nước Anh tin rằng các thuộc địa tồn tại để làm giàu cho chính quốc.</p>
      <p>Ý tưởng này gọi là <b>chủ nghĩa trọng thương (mercantilism)</b>. Các thuộc địa gửi nguyên liệu thô (thuốc lá, gạo, da lông thú, gỗ xẻ) cho nước Anh, và mua hàng chế tạo của nước Anh (vải, dụng cụ). Các <b>Đạo luật Hàng hải (Navigation Acts)</b>, từ năm 1651 trở đi, quy định nhiều hàng hóa thuộc địa chỉ được chở đến nước Anh, trên tàu của Anh hoặc của thuộc địa.</p>
      <p>Các thương nhân New England cũng đi theo một <b>tam giác thương mại</b>: rượu rum đến Tây Phi, người châu Phi bị bắt làm nô lệ đến Tây Ấn, và đường cùng mật mía trở về New England để làm thêm rượu rum.</p>
      <p>Nước Anh ở xa, và thường không thi hành nghiêm các luật thương mại. Các nhà sử học gọi đó là <b>sự lơ là có lợi (salutary neglect)</b>. Trong khi đó mỗi thuộc địa bầu một <b>hội đồng (assembly)</b> thông qua luật và biểu quyết thuế, như House of Burgesses và các cuộc họp thị trấn của New England. Chỉ một số người dân thuộc địa được bỏ phiếu, thường là đàn ông da trắng có tài sản. Dù vậy, dân thuộc địa quen dần với việc tự cai quản, và thói quen đó trở nên quan trọng khi nước Anh tìm cách siết chặt quyền kiểm soát.</p>`,
    cam: { target: AP(-40, 32), az: 0, el: 58, dist: 86 }, lit: 'england', look: {}, scene: 'trade',
    fig: "Các tuyến thương mại của các thuộc địa",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const reg = r => ({ text: `${M.REGIONS[r][0].toUpperCase()}${M.REGIONS[r].slice(1)}: ${M.inRegion(r).map(c => c[0]).join(', ')}.`, facts: s => M.inRegion(r).map(c => [c[0], M.foundYear(s.c) >= c[2] ? `founded ${c[2]}` : `chưa có (${c[2]})`]) });
export const PLATES = {
  land: { text: "Bờ biển Đại Tây Dương của Bắc Mỹ, dưới dạng bản đồ nổi bằng giấy. Các thuộc địa được vẽ với đường biên giới các bang ngày nay.", facts: s => [['year', `${Math.floor(M.foundYear(s.c))}`], ["thuộc địa được thành lập", `${M.foundedBy(M.foundYear(s.c))} trên 13`]] },
  ne: reg('ne'), mid: reg('mid'), ches: reg('ches'), south: reg('south'),
  atlantic: { text: "Thế giới Đại Tây Dương: các thuộc địa buôn bán với nước Anh, Tây Ấn và Tây Phi.", facts: () => [] },
  passage: { text: "Hành trình Trung gian (Middle Passage): những người châu Phi bị bắt làm nô lệ bị chở từ Tây Phi đến châu Mỹ.", facts: () => [["bị ép lên tàu, 1501–1866", `khoảng ${M.SLAVE.embarked} triệu`], ["sống sót sau chuyến đi", `khoảng ${M.SLAVE.landed} triệu`], ["đến lục địa Bắc Mỹ", `about ${k(M.SLAVE.mainland)}`]] },
  triangle: { text: "Tam giác thương mại: rượu rum đến châu Phi, người bị bắt làm nô lệ đến Tây Ấn, mật mía về New England.", facts: s => [["chặng đang đi", `${M.legOn(s.c)} trên 3`]] },
  england: { text: "Chủ nghĩa trọng thương: hàng thô đến nước Anh, hàng chế tạo trở lại các thuộc địa.", facts: () => [["đến nước Anh", "thuốc lá, gạo, da lông thú, gỗ xẻ"], ["đến các thuộc địa", "vải, dụng cụ, các hàng hóa khác"]] },
};
