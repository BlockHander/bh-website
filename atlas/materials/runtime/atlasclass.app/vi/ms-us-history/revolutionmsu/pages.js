// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, EP, NP } from './world.js';

const k = n => n.toLocaleString('en-US');
const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Cách mạng Mỹ", sub: '1775–1783',
    body: `
      <p class="lede">Năm 1776, các thuộc địa tuyên bố mình là những bang tự do và độc lập. Phải mất thêm bảy năm chiến tranh mới biến điều đó thành sự thật.</p>
      <p>Hình là <b>Tuyên ngôn Độc lập (Declaration of Independence)</b>. Phần đầu của nó, màu đỏ, nêu các ý tưởng về chính phủ mà người Mỹ từ đó đến nay vẫn tranh luận và viện dẫn. Phần giữa dài của nó, màu xanh lam, liệt kê những lời phàn nàn của dân thuộc địa chống lại Vua George III. Bên dưới, tên những người kí dần được điền vào.</p>
      <p>Chương này theo dõi Cách mạng từ quyết định giành độc lập, qua cuộc chiến, đến nền hòa bình công nhận một quốc gia mới.</p>`,
    cam: { target: [ST.decl, 4.4, 0], az: 0, el: 6, dist: 44 }, lit: 'preamble', look: {}, scene: 'decl',
    fig: "Tuyên ngôn Độc lập",
  },
  {
    kicker: '3.1', title: "Common Sense và Tuyên ngôn", sub: "từ phản đối đến độc lập, 1776",
    body: `
      <p class="lede">Trong một năm sau Lexington, hầu hết dân thuộc địa vẫn hy vọng hòa giải với nhà vua. Một cuốn sách mỏng đã giúp thay đổi suy nghĩ của họ.</p>
      <p><i>Common Sense</i>, của Thomas Paine, xuất hiện vào ${M.DECL.cs}. Bằng những lời giản dị, nó lập luận rằng một hòn đảo cai trị một lục địa là vô lí, và các vị vua chỉ cai trị nhờ thừa kế, không phải nhờ quyền. Nó được đọc to trong các quán rượu và bán khắp nơi.</p>
      <p>Vào ${M.DECL.lee}, Đại hội Lục địa lần thứ hai bỏ phiếu cho độc lập. Vào ${M.DECL.adopted}, nó thông qua bản Tuyên ngôn, do <b>Thomas Jefferson</b> viết phần lớn. Câu nổi tiếng nhất của nó nêu mục đích của chính phủ:</p>
      <blockquote>“${M.TRUTHS}”</blockquote>
      <blockquote>“${M.CONSENT}”</blockquote>
      <p>Những ý tưởng này đến từ thời Khai sáng, đặc biệt là John Locke: con người có <b>quyền tự nhiên</b>; chính phủ tồn tại để bảo vệ các quyền đó; chính phủ có quyền lực từ <b>sự đồng thuận của người bị trị</b>; và con người có thể thay đổi một chính phủ hủy hoại các quyền của họ. ${M.DECL.signers} đại biểu đã kí, hầu hết vào ${M.DECL.signed}.</p>
      <p>Những chữ “all men are created equal” khi đó chưa áp dụng cho mọi người. Khoảng một trên năm người trong các thuộc địa bị bắt làm nô lệ, và phụ nữ không được bỏ phiếu. Nhưng những người Mỹ sau này, kể cả những người chủ trương xóa bỏ chế độ nô lệ và những nhà cải cách quyền phụ nữ, đã dùng chính những chữ này để đòi các quyền của họ.</p>`,
    cam: { target: [ST.decl, 5.2, 0], az: 0, el: 6, dist: 34 }, lit: 'preamble', look: {}, scene: 'decl',
    fig: "Phần mở đầu",
  },
  {
    kicker: '3.2', title: "Những người Yêu nước và những người Trung thành", sub: "một dân tộc bị chia rẽ",
    body: `
      <p class="lede">Không phải dân thuộc địa nào cũng muốn độc lập. Cuộc Cách mạng cũng là một cuộc nội chiến giữa những người Mỹ.</p>
      <ul class="rules">
        <li><b>Những người Yêu nước (Patriots)</b> ủng hộ độc lập. Nhiều người là nông dân, thợ thủ công, thương nhân và chủ đồn điền bất bình với thuế và sự kiểm soát của nước Anh.</li>
        <li><b>Những người Trung thành (Loyalists)</b> vẫn trung thành với nhà vua. Một số là quan chức hoàng gia hoặc thương nhân buôn bán với nước Anh; những người khác chỉ sợ chiến tranh và hỗn loạn. Hàng chục nghìn người rời đến Canada hoặc nước Anh khi chiến tranh kết thúc.</li>
        <li>Nhiều người giữ <b>trung lập</b>, chờ xem ai thắng, và một số đổi phe khi các đạo quân đến rồi đi.</li>
      </ul>
      <p>Những người Mỹ khác chọn phe có vẻ hứa hẹn nhiều nhất cho họ. Năm ${M.SIDES.dunmore.split(', ')[1]}, thống đốc hoàng gia của Virginia, Lord Dunmore, hứa tự do cho những người bị người Yêu nước bắt làm nô lệ nếu họ gia nhập quân Anh. Hàng nghìn người bị bắt làm nô lệ đã trốn sang phía quân Anh trong chiến tranh. Ước tính ${k(M.SIDES.blackPatriots)} binh lính da đen, tự do và bị bắt làm nô lệ, đã chiến đấu bên phía người Yêu nước. Hầu hết các dân tộc bản địa Mỹ đứng về phía nước Anh, nước đã tìm cách ngăn những người định cư vào đất của họ.</p>
      <p>Hình là một minh họa, không phải số đếm: không ai đã đếm số người của các phe.</p>`,
    cam: { target: [ST.people, 0.6, 0.4], az: 0, el: 30, dist: 46 }, lit: 'patriots', look: {}, scene: 'people',
    fig: "Những người Yêu nước, những người Trung thành và những người chưa quyết định",
  },
  {
    kicker: '3.3', title: "Điểm đang quay", sub: "Trenton, Saratoga, Valley Forge và nước Pháp",
    body: `
      <p class="lede">Nước Anh có quân đội và hải quân mạnh hơn. Những người Yêu nước phải tránh thua cho đến khi nước Anh bỏ cuộc.</p>
      <p>Lúc đầu cuộc chiến diễn ra không tốt. Quân Anh chiếm New York năm 1776, và quân đội của Washington rút lui qua New Jersey. Rồi vào đêm ${M.TURN.trenton}, Washington vượt sông Delaware đầy băng và bất ngờ tấn công quân địch ở <b>Trenton</b>, một chiến thắng nhỏ giữ cho quân đội và hy vọng của nó còn sống.</p>
      <p>Năm 1777, một đạo quân Anh hành quân xuống phía nam từ Canada bị bao vây và đầu hàng ở <b>Saratoga</b>, New York, vào ${M.TURN.saratoga}. Saratoga là <b>bước ngoặt</b>: nó thuyết phục nước Pháp rằng người Mỹ có thể thắng. Vào ${M.TURN.france}, nước Pháp kí một liên minh với Hoa Kỳ và gửi binh lính, tiền bạc và hải quân của mình.</p>
      <p>Mùa đông đó, ở <b>Valley Forge</b>, Pennsylvania, gần ${k(M.TURN.valley.died)} trong khoảng ${k(M.TURN.valley.of)} binh lính chết vì bệnh tật và giá lạnh. Nam tước von Steuben, một sĩ quan người Phổ, huấn luyện những người sống sót thành một đạo quân được rèn luyện tốt hơn.</p>
      <p>Các ghim đỏ là chiến thắng của người Yêu nước; các ghim xanh lam là chiến thắng của người Anh.</p>`,
    cam: { target: EP(-75.5, 40.5), az: 0, el: 58, dist: 46 }, lit: 'pwins', look: {}, scene: 'war',
    fig: "Cuộc chiến ở miền Bắc, 1775–1778",
  },
  {
    kicker: '3.4', title: "Yorktown", sub: "cuộc chiến ở miền Nam, và vì sao những người Yêu nước thắng",
    body: `
      <p class="lede">Năm 1778, nước Anh chuyển cuộc chiến xuống phía nam, hy vọng những người Trung thành ở đó sẽ nổi dậy giúp họ.</p>
      <p>Quân Anh chiếm Savannah và Charleston và thắng ở Camden. Nhưng dân quân Yêu nước thắng ở Kings Mountain, và Lục quân Lục địa thắng ở Cowpens. Tướng Anh Cornwallis hành quân vào Virginia và đóng trại ở <b>Yorktown</b>, trên bờ biển, để chờ hải quân.</p>
      <p>Hạm đội Pháp đến trước và phong tỏa vịnh Chesapeake (các con tàu màu tối). Quân đội của Washington và quân Pháp bao vây Yorktown. Vào ${M.YORK.date}, Cornwallis đầu hàng cùng khoảng ${k(M.YORK.surrendered)} binh lính và thủy thủ. Giao tranh còn diễn ra ở vài nơi, nhưng nước Anh bỏ ý định thắng cuộc chiến.</p>
      <table class="data"><tr><th>vì sao những người Yêu nước thắng</th><th></th></tr>
        ${row("họ chiến đấu ở quê nhà", "họ biết rõ vùng đất, và vùng nào cũng có dân quân")}
        ${row('leadership', "Washington giữ cho quân đội đoàn kết qua các thất bại")}
        ${row("sự giúp đỡ từ nước ngoài", "nước Pháp gửi binh lính, tiền bạc và hải quân; Tây Ban Nha và Hà Lan cũng đánh nước Anh")}
        ${row("một lí do để chiến đấu", "họ bảo vệ nhà cửa và các ý tưởng của mình")}
        ${row('distance', "nước Anh phải chở binh lính và đồ tiếp tế đi 3,000 dặm")}</table>`,
    cam: { target: EP(-79, 36), az: 0, el: 58, dist: 44 }, lit: 'fleet', look: {}, scene: 'war',
    fig: "Cuộc chiến ở miền Nam, 1778–1781",
  },
  {
    kicker: '3.5', title: "Hiệp ước Paris, 1783", sub: "một quốc gia mới trên bản đồ",
    body: `
      <p class="lede">Hiệp ước hòa bình được kí ở Paris vào ${M.PEACE.date}.</p>
      <p>Nước Anh công nhận Hoa Kỳ là một quốc gia độc lập. Quốc gia mới trải dài về phía tây đến <b>sông Mississippi</b>, về phía bắc đến Canada thuộc Anh, và về phía nam đến Florida, nơi nước Anh trả lại cho Tây Ban Nha. Người Mỹ giành được quyền đánh cá ngoài khơi Newfoundland, và cả hai bên hứa trả nợ và đối xử công bằng với những người Trung thành.</p>
      <p>Hãy nhìn bản đồ: quốc gia mới lớn hơn nhiều so với mười ba thuộc địa. Hãy xem nó được tô dần từ bờ biển về phía tây đến con sông. Phần lớn đất phía tây dãy Appalachian vẫn là quê hương của các dân tộc bản địa Mỹ, những người không được mời đến các cuộc đàm phán hòa bình. Nước Anh đã cho đi đất của họ mà không hỏi họ, và những người định cư sớm đổ về phía tây.</p>`,
    cam: { target: NP(-84, 39), az: 0, el: 58, dist: 74 }, lit: 'usa', look: {}, scene: 'treaty',
    fig: "Bắc Mỹ sau năm 1783",
  },
  {
    kicker: '3.6', title: "Ai được gì", sub: "phụ nữ, người Mỹ gốc Phi và các dân tộc bản địa",
    body: `
      <p class="lede">Cuộc Cách mạng được tiến hành vì tự do và bình đẳng, nhưng nó không mang chúng đến cho mọi người.</p>
      <p><b>Phụ nữ</b> điều hành trang trại và việc buôn bán trong khi đàn ông chiến đấu, quyên tiền, làm đồ tiếp tế và đi theo quân đội làm đầu bếp và y tá; một vài người, như Deborah Sampson, cải trang và chiến đấu. Năm 1776, Abigail Adams viết cho chồng bà là John, một thành viên của Quốc hội:</p>
      <blockquote>“${M.LADIES}”</blockquote>
      <p>Các bang mới không cho phụ nữ quyền bỏ phiếu (New Jersey cho một số phụ nữ bỏ phiếu cho đến năm 1807).</p>
      <p><b>Người Mỹ gốc Phi</b> chiến đấu ở cả hai phía, hy vọng được tự do. Ở miền Bắc, các bang bắt đầu chấm dứt chế độ nô lệ: Vermont năm 1777, rồi Pennsylvania, Massachusetts và các bang khác. Ở miền Nam, chế độ nô lệ vẫn còn.</p>
      <p><b>Các dân tộc bản địa Mỹ</b> mất nhiều nhất. Khi nước Anh đã đi, họ đối mặt với một quốc gia mới thèm khát đất của họ.</p>
      <p>Dù vậy, những ý tưởng của Cách mạng, rằng con người bình đẳng và chính phủ dựa trên sự đồng thuận của người bị trị, đã trở thành những lời hứa mà những người Mỹ sau này nỗ lực biến thành sự thật cho tất cả mọi người.</p>`,
    cam: { target: [ST.people, 0.6, 0.4], az: 0, el: 30, dist: 46 }, lit: 'undecided', look: {}, scene: 'people',
    fig: "Một dân tộc bị chia rẽ",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  decl: { text: "Tuyên ngôn Độc lập: vì sao các thuộc địa tách khỏi nước Anh.", facts: () => [['adopted', M.DECL.adopted], ["tác giả chính", "Thomas Jefferson"]] },
  preamble: { text: "Phần mở đầu: mọi người sinh ra đều bình đẳng, có quyền sống, tự do và mưu cầu hạnh phúc; chính phủ dựa trên sự đồng thuận của người bị trị.", facts: () => [["nguồn gốc của các ý tưởng", "thời Khai sáng, John Locke"]] },
  grievances: { text: "Những lời phàn nàn: danh sách các điều sai trái của nhà vua, từ thuế đánh không có sự đồng thuận đến việc giữ quân đội trong thời bình.", facts: () => [['charges', `${M.DECL.grievances}`]] },
  signers: { text: "Những người kí: các đại biểu của mười ba bang trong Đại hội Lục địa lần thứ hai.", facts: s => [["đã kí đến nay", `${M.signed(s.c)} of ${M.DECL.signers}`], ["hầu hết kí vào", M.DECL.signed]] },
  colonists: { text: "Một minh họa về một dân tộc bị chia rẽ. Không ai đã đếm số người của các phe.", facts: () => [] },
  patriots: { text: "Những người Yêu nước: dân thuộc địa ủng hộ độc lập.", facts: () => [["Binh lính da đen bên phía người Yêu nước", `about ${k(M.SIDES.blackPatriots)}`]] },
  undecided: { text: "Những người trung lập và chưa quyết định: nhiều người chờ xem ai thắng, và một số đổi phe.", facts: () => [] },
  loyalists: { text: "Những người Trung thành: dân thuộc địa vẫn trung thành với nhà vua.", facts: () => [["sau chiến tranh", "hàng chục nghìn người rời đi"]] },
  seaboard: { text: "Mười ba bang, nơi diễn ra hầu hết giao tranh.", facts: s => [['date', M.monthOf(M.warYear(s.c))]] },
  pwins: { text: "Chiến thắng của người Yêu nước (và, ở Yorktown, của người Pháp).", facts: s => [["cho đến lúc này", `${M.wins(s.c, 'P')}`]] },
  bwins: { text: "Chiến thắng của người Anh: nước Anh chiếm các thành phố lớn nhất nhưng không giữ được vùng nông thôn.", facts: s => [["cho đến lúc này", `${M.wins(s.c, 'B')}`]] },
  fleet: { text: "Hạm đội Pháp đã đóng kín vịnh Chesapeake, nhốt Cornwallis ở Yorktown.", facts: () => [['surrender', M.YORK.date]] },
  na: { text: "Bắc Mỹ, dưới dạng bản đồ nổi bằng giấy.", facts: () => [] },
  usa: { text: "Hoa Kỳ năm 1783: từ Đại Tây Dương đến sông Mississippi, từ Canada đến Florida.", facts: () => [["hiệp ước được kí", M.PEACE.date]] },
  canada: { text: "Bắc Mỹ thuộc Anh: Canada vẫn thuộc Anh, và nhiều người Trung thành chuyển đến đó.", facts: () => [] },
  spainna: { text: "Châu Mỹ thuộc Tây Ban Nha: Louisiana phía tây sông Mississippi, và Florida, nơi nước Anh trả lại cho Tây Ban Nha.", facts: () => [] },
};
