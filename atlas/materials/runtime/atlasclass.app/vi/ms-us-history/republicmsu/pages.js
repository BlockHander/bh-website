// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP, AP } from './world.js';

const k = n => n.toLocaleString('en-US');
const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const MAPCAM = { target: NP(-98, 39), az: 0, el: 58, dist: 78 };

export const PAGES = [
  {
    kicker: "Chương 6", title: "Nền cộng hòa sơ khai", sub: '1789–1825',
    body: `
      <p class="lede">Hiến pháp là một kế hoạch trên giấy. Các tổng thống đầu tiên phải làm cho nó vận hành, và trên đường đi họ đã nhân đôi diện tích đất nước.</p>
      <p>Trong hình, vùng đất màu đỏ là <b>Vụ mua Louisiana (Louisiana Purchase)</b> năm 1803; đường màu đen là lộ trình của Lewis và Clark đến Thái Bình Dương.</p>
      <table class="data"><tr><th>tổng thống</th><th>các năm</th><th>đảng</th></tr>${M.PRESIDENTS.map(([n, a, b, p]) => row(n, `${a}–${b}`, p)).join('')}</table>`,
    cam: MAPCAM, lit: 'purchase', look: {}, scene: 'lp',
    fig: "Vụ mua Louisiana và Lewis và Clark",
  },
  {
    kicker: '6.1', title: "Washington đặt ra các tiền lệ", sub: '1789–1797',
    body: `
      <p class="lede">George Washington tuyên thệ nhậm chức vào ${M.INAUG.date}, ở ${M.INAUG.city}. Mọi việc ông làm đều đặt ra một <b>tiền lệ</b>, một ví dụ cho các tổng thống sau này.</p>
      <ul class="rules">
        <li><b>Nội các.</b> Hiến pháp không nhắc đến nội các. Washington chọn các người đứng đầu bộ để cố vấn cho ông: ${M.CABINET.map(([j, w]) => `${w} (${j})`).join(', ')}.</li>
        <li><b>Thi hành luật.</b> Năm ${M.WHISKEY}, nông dân ở miền tây Pennsylvania nổi dậy chống một loại thuế đánh vào rượu whiskey. Washington dẫn dân quân đến chấm dứt <b>Cuộc nổi dậy Whiskey (Whiskey Rebellion)</b>, cho thấy chính phủ mới có thể thi hành luật của mình, điều mà chính phủ cũ theo Các Điều khoản không làm được.</li>
        <li><b>Hai nhiệm kì.</b> Ông rời chức sau hai nhiệm kì. Mọi tổng thống đều theo gương ông cho đến Franklin Roosevelt; Tu chính án thứ 22 (1951) biến nó thành luật.</li>
      </ul>
      <p>Trong <b>Bài diễn văn từ biệt (Farewell Address)</b> (${M.FAREWELL}), Washington cảnh báo người Mỹ chống lại các đảng chính trị gay gắt và chống lại các liên minh lâu dài với nước ngoài.</p>`,
    cam: { target: [ST.pres - 5, 1.6, 0.8], az: 0, el: 18, dist: 40 }, lit: 'cabinet', look: {}, scene: 'pres',
    fig: "Washington và nội các của ông",
  },
  {
    kicker: '6.2', title: "Hamilton, Jefferson và các đảng đầu tiên", sub: "hai tầm nhìn về quốc gia",
    body: `
      <p class="lede">Lời cảnh báo của Washington đến quá muộn: nội các của chính ông đã chia thành các đảng chính trị đầu tiên.</p>
      <table class="data"><tr><th></th><th>Đảng Liên bang (Federalists)</th><th>Đảng Dân chủ–Cộng hòa (Democratic-Republicans)</th></tr>
        ${row('leader', "Alexander Hamilton", "Thomas Jefferson")}
        ${row("chính phủ quốc gia", 'strong', "hạn chế; nhiều quyền hơn cho các bang")}
        ${row("cách hiểu Hiến pháp", "<b>rộng</b>: Quốc hội có thể làm những gì “necessary and proper”", "<b>chặt</b>: chỉ làm những gì Hiến pháp cho phép rõ ràng")}
        ${row("nền kinh tế", "thương mại, ngân hàng và sản xuất", "nông dân và đất đai")}
        ${row("mạnh nhất ở", "New England và các thành phố", "miền Nam và miền Tây")}</table>
      <p>Kế hoạch của Hamilton là để chính phủ quốc gia trả các khoản nợ chiến tranh của các bang và lập một <b>ngân hàng quốc gia</b> (${M.BANK}). Jefferson lập luận rằng Hiến pháp không trao cho Quốc hội quyền lập ngân hàng.</p>
      <p>Trong cuộc bầu cử năm 1800, Jefferson đánh bại Tổng thống John Adams, một người của Đảng Liên bang, và quyền lực được chuyển giao hòa bình từ đảng này sang đảng khác. Jefferson gọi đó là “Cuộc cách mạng năm 1800”. Các tấm bảng cho thấy đảng của mỗi tổng thống: màu xanh lam là Đảng Liên bang, màu đỏ là Đảng Dân chủ–Cộng hòa.</p>`,
    cam: { target: [ST.pres, 1.6, 0.4], az: 0, el: 16, dist: 56 }, lit: 'republicans', look: {}, scene: 'pres',
    fig: "Năm tổng thống đầu tiên, theo đảng",
  },
  {
    kicker: '6.3', title: "Marbury v. Madison", sub: `xét lại tư pháp, ${M.MARBURY.date.split(', ')[1]}`,
    body: `
      <p class="lede">Năm 1803, Tòa án Tối cao tự nhận quyền bác bỏ một đạo luật mâu thuẫn với Hiến pháp.</p>
      <p>William Marbury được Tổng thống Adams bổ nhiệm làm thẩm phán hòa giải vào những ngày cuối nhiệm kì của ông, nhưng giấy bổ nhiệm của ông ấy chưa bao giờ được trao. Ông ấy đề nghị Tòa án Tối cao ra lệnh cho ngoại trưởng của Jefferson, James Madison, trao nó.</p>
      <p>Chánh án <b>John Marshall</b> phán rằng Marbury xứng đáng nhận giấy bổ nhiệm, nhưng phần của ${M.MARBURY.act} cho phép ông đưa vụ việc thẳng lên Tòa án Tối cao đã vượt quá những gì Hiến pháp cho phép. Vì vậy phần đó của đạo luật vô hiệu. Marshall viết:</p>
      <blockquote>“${M.SAY}”</blockquote>
      <p>Quyền này, <b>xét lại tư pháp (judicial review)</b>, làm cho các tòa án trở thành một ngành ngang hàng, có thể kiểm soát Quốc hội và tổng thống. Hình thể hiện nó như một cái cân: Hiến pháp nặng hơn bất kì đạo luật nào mâu thuẫn với nó.</p>`,
    cam: { target: [ST.court, 2.4, 0], az: 0, el: 10, dist: 30 }, lit: 'constitution', look: {}, scene: 'court',
    fig: "Quyền xem xét tính hợp hiến của tòa án",
  },
  {
    kicker: '6.4', title: "Vụ mua Louisiana", sub: "và Lewis và Clark, 1803–1806",
    body: `
      <p class="lede">Năm 1803, Hoa Kỳ mua Louisiana từ nước Pháp và diện tích gần như tăng gấp đôi.</p>
      <p>Jefferson chỉ muốn mua New Orleans, cảng nơi nông dân miền Tây chở nông sản xuôi sông Mississippi. Nhưng Napoleon, người cai trị nước Pháp, cần tiền cho chiến tranh ở châu Âu và đề nghị bán cả Louisiana. Hiệp ước được kí vào ${M.LP.date}: khoảng ${k(M.LP.sqmi)} dặm vuông với $${k(M.LP.cost)}, khoảng $${Math.round(M.perSqMi())} một dặm vuông, hay khoảng ${Math.round(100 * M.perAcre())} xu một mẫu Anh.</p>
      <p>Jefferson tin vào cách hiểu chặt Hiến pháp, vốn không nói gì về việc mua đất. Ông vẫn mua nó, vì cho rằng cơ hội quá tốt để bỏ lỡ.</p>
      <p>Ông cử <b>Meriwether Lewis</b> và <b>William Clark</b> đi khám phá. Đoàn Khám phá (Corps of Discovery) của họ lên đường vào ${M.LC.left}, đi ngược sông Missouri, vượt dãy Rocky với sự giúp đỡ của <b>Sacagawea</b>, một phụ nữ người Shoshone làm thông dịch, và đến Thái Bình Dương vào ${M.LC.pacific}. Họ trở về vào ${M.LC.back} với các bản đồ, ghi chép về cây cối và động vật, và hiểu biết về các dân tộc sống ở đó.</p>`,
    cam: MAPCAM, lit: 'lewisclark', look: {}, scene: 'lp',
    fig: "Lộ trình của Lewis và Clark",
  },
  {
    kicker: '6.5', title: "Chiến tranh 1812", sub: '1812–1815',
    body: `
      <p class="lede">Hoa Kỳ lại gây chiến với nước Anh vào ${M.WAR.declared}.</p>
      <p><b>Nguyên nhân.</b> Đang chiến tranh với Pháp, nước Anh chặn các tàu Mỹ và bắt hàng nghìn thủy thủ Mỹ phục vụ trong hải quân của mình (<b>cưỡng bức đi lính (impressment)</b>). Ở miền Tây, những người định cư đổ lỗi cho nước Anh vì đã trang bị vũ khí cho các dân tộc bản địa; thủ lĩnh người Shawnee <b>Tecumseh</b> đang đoàn kết các dân tộc để chống lại sự mở rộng của nước Mỹ. Những “War Hawks” trong Quốc hội cũng hy vọng chiếm Canada.</p>
      <p><b>Cuộc chiến.</b> Các cuộc tấn công của Mỹ vào Canada thất bại. Người Mỹ thắng trên Hồ Erie và ở sông Thames, nơi Tecumseh bị giết. Vào ${M.WAR.burned}, quân Anh đốt Washington, D.C., kể cả Nhà Trắng. Nhưng Fort McHenry đứng vững ở Baltimore, truyền cảm hứng cho Francis Scott Key viết “The Star-Spangled Banner”.</p>
      <p><b>Kết quả.</b> Hiệp ước Ghent (${M.WAR.ghent}) không thay đổi đường biên giới nào. Trước khi tin tức đến, Andrew Jackson thắng Trận New Orleans (${M.WAR.orleans}). Người Mỹ cảm thấy một niềm tự hào mới về đất nước, và các dân tộc bản địa phía đông sông Mississippi mất đi đồng minh người Anh.</p>
      <p>Các ghim đỏ là chiến thắng của Mỹ, các ghim xanh lam là của Anh.</p>`,
    cam: { target: NP(-82, 38), az: 0, el: 58, dist: 52 }, lit: 'war1812', look: { war: 1 }, scene: 'lp',
    fig: "Chiến tranh 1812",
  },
  {
    kicker: '6.6', title: "Học thuyết Monroe", sub: M.MONROE.date,
    body: `
      <p class="lede">Sau chiến tranh, người Mỹ cảm thấy đoàn kết đến mức những năm của Tổng thống James Monroe được gọi là “Era of Good Feelings”. Đảng Liên bang dần tàn lụi.</p>
      <p>Trong khi đó, hầu hết các thuộc địa của Tây Ban Nha ở châu Mỹ Latinh đã giành độc lập. Monroe lo rằng các cường quốc châu Âu sẽ tìm cách lấy lại chúng. Trong thông điệp gửi Quốc hội vào ${M.MONROE.date}, ông tuyên bố rằng</p>
      <blockquote>“${M.DOCTRINE}.”</blockquote>
      <p>Đổi lại, Hoa Kỳ sẽ đứng ngoài các cuộc chiến của châu Âu. <b>Học thuyết Monroe (Monroe Doctrine)</b> này đã định hướng chính sách đối ngoại của Mỹ trong thế kỉ tiếp theo. Lúc đầu, Hoa Kỳ chưa có hải quân đủ mạnh để thực thi nó; hải quân Anh, vốn cũng muốn châu Mỹ Latinh mở cửa buôn bán, đã làm việc đó.</p>`,
    cam: { target: AP(-45, 18), az: 0, el: 58, dist: 84 }, lit: 'usa1823', look: {}, scene: 'doc',
    fig: "Châu Mỹ và châu Âu, 1823",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  washington: { text: "George Washington, tổng thống 1789–1797. Ông không thuộc đảng nào.", facts: () => [['inaugurated', M.INAUG.date]] },
  federalists: { text: "Đảng Liên bang: một chính phủ quốc gia mạnh, cách hiểu rộng Hiến pháp, thương mại và sản xuất.", facts: () => [['leader', "Alexander Hamilton"], ['president', "John Adams, 1797–1801"]] },
  republicans: { text: "Đảng Dân chủ–Cộng hòa: một chính phủ quốc gia hạn chế, cách hiểu chặt Hiến pháp, nông dân.", facts: () => [['leader', "Thomas Jefferson"]] },
  cabinet: { text: "Nội các đầu tiên của Washington: các người đứng đầu bộ cố vấn cho tổng thống.", facts: () => M.CABINET.map(([j, w]) => [j, w]) },
  scales: { text: "Cán cân công lí: khi một đạo luật và Hiến pháp mâu thuẫn, Hiến pháp thắng.", facts: () => [['case', "Marbury v. Madison"], ['decided', M.MARBURY.date]] },
  constitution: { text: "Hiến pháp, luật tối cao.", facts: () => [["Chánh án", M.MARBURY.chief]] },
  law: { text: `Điều 13 của ${M.MARBURY.act}, mà Tòa án cho là vượt quá Hiến pháp.`, facts: s => [['status', M.struck(s.c) > 0.5 ? 'void' : 'challenged']] },
  na: { text: "Bắc Mỹ, dưới dạng bản đồ nổi bằng giấy.", facts: () => [] },
  us1803: { text: "Hoa Kỳ năm 1803, từ Đại Tây Dương đến sông Mississippi.", facts: () => [] },
  purchase: { text: "Vụ mua Louisiana: mua từ nước Pháp năm 1803.", facts: () => [['area', `khoảng ${k(M.LP.sqmi)} dặm vuông`], ['price', `$${k(M.LP.cost)}`], ["mỗi mẫu Anh", `khoảng ${Math.round(100 * M.perAcre())}¢`]] },
  lewisclark: { text: "Lộ trình của Lewis và Clark, từ gần St. Louis đến Thái Bình Dương.", facts: s => [['now', M.trekStep(s.c)]] },
  war1812: { text: "Các trận đánh của Chiến tranh 1812.", facts: () => [['declared', M.WAR.declared], ['peace', M.WAR.ghent]] },
  atl: { text: "Thế giới Đại Tây Dương năm 1823.", facts: () => [] },
  newnations: { text: "Các quốc gia mới của châu Mỹ Latinh, độc lập khỏi Tây Ban Nha và Bồ Đào Nha, và Haiti độc lập khỏi Pháp.", facts: () => [] },
  usa1823: { text: "Hoa Kỳ, nước đã cảnh báo châu Âu không lập thêm thuộc địa ở châu Mỹ.", facts: () => [["thông điệp gửi Quốc hội", M.MONROE.date]] },
  europe: { text: "Các cường quốc châu Âu. Học thuyết cảnh báo họ tránh xa việc lập thêm thuộc địa ở châu Mỹ.", facts: () => [] },
};
