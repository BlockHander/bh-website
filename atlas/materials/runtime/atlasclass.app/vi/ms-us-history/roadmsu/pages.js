// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const yr = y => Math.floor(y);
const acts = kind => M.ACTS.filter(r => r[2] === kind);

export const PAGES = [
  {
    kicker: "Chương 2", title: "Con đường dẫn đến cách mạng", sub: '1754–1775',
    body: `
      <p class="lede">Năm 1763, hầu hết dân thuộc địa tự hào là người Anh. Mười hai năm sau, dân quân thuộc địa bắn vào lính Anh.</p>
      <p>Điều gì đã thay đổi? Nước Anh thắng một cuộc chiến dài, và để trả chi phí, Quốc hội Anh bắt đầu đánh thuế trực tiếp các thuộc địa. Dân thuộc địa đáp lại rằng chỉ các hội đồng do chính họ bầu ra mới có quyền đánh thuế họ.</p>
      <p>Dòng thời gian cho thấy cách mọi việc diễn ra. Mỗi khối đỏ ở phía trước là một đạo luật của Anh, phần lớn là luật của Quốc hội Anh; mỗi khối xanh ở phía sau là một lời đáp lại của dân thuộc địa. Một đạo luật, một lời đáp, một đạo luật mạnh tay hơn, một lời đáp mạnh mẽ hơn: từ ${M.TL.y0} đến ${yr(M.ACTS.at(-1)[0])}, những bước đó dẫn đến chiến tranh.</p>`,
    cam: { target: [ST.acts, 1.4, 0.4], az: 0, el: 22, dist: 66 }, lit: 'timeline', look: {}, scene: 'acts',
    fig: "Các đạo luật và lời đáp, 1763–1775",
  },
  {
    kicker: '2.1', title: "Chiến tranh Pháp và người da đỏ", sub: `${M.WAR.y0}–${M.WAR.y1}`,
    body: `
      <p class="lede">Anh và Pháp đều đòi quyền sở hữu thung lũng sông Ohio. Cuộc tranh giành đó trở thành một cuộc chiến tranh thế giới.</p>
      <p>Năm ${M.WAR.y0}, một sĩ quan trẻ người Virginia, <b>George Washington</b>, đụng độ với quân Pháp gần sông Ohio và buộc phải đầu hàng ở Pháo đài Necessity. Dân thuộc địa gọi cuộc chiến sau đó là <b>Chiến tranh Pháp và người da đỏ</b>, vì người Pháp chiến đấu cùng nhiều quốc gia người Mỹ bản địa.</p>
      <p>Cùng năm đó, Benjamin Franklin đề xuất <b>Kế hoạch Liên minh Albany</b>, một hội đồng để đoàn kết các thuộc địa trong phòng thủ. Các hội đồng thuộc địa bác bỏ nó: mỗi nơi đều muốn giữ quyền lực riêng.</p>
      <p>Sau những thất bại ban đầu, nước Anh gửi thêm quân và tiền. Họ chiếm Pháo đài Duquesne (1758), Quebec (1759) và Montreal (1760). Trong <b>Hiệp ước Paris</b> (${M.WAR.paris}), Pháp nhường Canada và vùng đất phía đông sông Mississippi cho Anh; trước đó Pháp đã trao Louisiana phía tây con sông cho Tây Ban Nha. Hãy xem bản đồ: vùng Tân Pháp màu xanh chuyển sang màu đỏ.</p>
      <p><b>Hậu quả.</b> Nước Anh đã giành được một đế quốc, nhưng nợ quốc gia gần như tăng gấp đôi, từ khoảng £${M.DEBT.before} triệu lên khoảng £${M.DEBT.after} triệu. Quốc hội Anh quyết định rằng dân thuộc địa nên góp phần trả chi phí bảo vệ chính họ.</p>`,
    cam: { target: NP(-84, 40), az: 0, el: 58, dist: 80 }, lit: 'britain', look: {}, scene: 'na',
    fig: "Bắc Mỹ, 1754 và 1763",
  },
  {
    kicker: '2.2', title: "Tuyên cáo năm 1763", sub: "một đường vạch dọc theo dãy núi",
    body: `
      <p class="lede">Khi Pháp không còn ở đó, các quốc gia người Mỹ bản địa không còn đồng minh châu Âu nào để dựa vào chống lại người Anh.</p>
      <p>Năm 1763, một thủ lĩnh người Ottawa, <b>Pontiac</b>, dẫn các quốc gia vùng Ngũ Đại Hồ tấn công các pháo đài của Anh. Để giữ hòa bình và tránh một cuộc chiến tốn kém khác, Vua George III ban hành <b>Tuyên cáo năm 1763</b>: dân thuộc địa không được định cư ở phía tây dãy núi Appalachia (đường màu đen).</p>
      <p>Cùng một đường vạch, nhưng mỗi bên nhìn một khác:</p>
      <ul class="rules">
        <li>Với các quốc gia bản địa, nó bảo vệ một phần quê hương của họ, trong một thời gian.</li>
        <li>Với chính phủ Anh, đó là cách rẻ tiền để giữ hòa bình ở vùng biên giới.</li>
        <li>Với dân thuộc địa, nhất là những người đầu cơ đất và nông dân đã chiến đấu vì thung lũng Ohio, nó lấy đi phần thưởng họ đã giành được. Nhiều người bỏ qua nó và vẫn di cư về phía tây.</li>
      </ul>`,
    cam: { target: NP(-82, 38), az: 0, el: 60, dist: 60 }, lit: 'proc', look: { proc: 1 }, scene: 'na',
    fig: "Tuyến Tuyên bố năm 1763",
  },
  {
    kicker: '2.3', title: "Không có đại diện thì không đóng thuế", sub: "Đạo luật Tem và các Đạo luật Townshend",
    body: `
      <p class="lede">Dân thuộc địa nói Quốc hội Anh không có quyền đánh thuế họ, vì họ không bầu ra nghị sĩ nào của Quốc hội Anh.</p>
      <p><b>Đạo luật Tem</b> (1765) đánh thuế giấy in: báo, giấy phép, giấy tờ pháp lý, thậm chí cả bài lá. Dân thuộc địa phản đối. Đại biểu của ${M.STAMP.congress} thuộc địa họp trong <b>Đại hội chống Đạo luật Tem</b>, lần đầu tiên các thuộc địa cùng hành động chống lại một đạo luật của Anh. Các thương nhân đồng ý <b>tẩy chay</b>, tức không mua hàng Anh. Tổ chức Những Người con của Tự do làm những người bán tem sợ hãi mà bỏ việc.</p>
      <p>Quốc hội Anh bãi bỏ Đạo luật Tem năm 1766, nhưng trong <b>Đạo luật Tuyên bố</b> họ nói rằng mình có thể làm luật cho các thuộc địa “in all cases whatsoever.” Năm 1767, các <b>Đạo luật Townshend</b> đánh thuế thủy tinh, chì, sơn, giấy và trà. Việc tẩy chay quay lại, và <b>Những Người con gái của Tự do</b> tự xe sợi dệt vải, gọi là vải nhà dệt, thay vì mua vải Anh.</p>
      <table class="data"><tr><th>năm</th><th>các đạo luật của Anh</th></tr>${acts('act').map(r => row(yr(r[0]), r[1])).join('')}</table>`,
    cam: { target: [ST.acts - 4.5, 1.2, 0.4], az: 0, el: 22, dist: 40 }, lit: 'acts', look: {}, scene: 'acts',
    fig: "Các đạo luật của Anh",
  },
  {
    kicker: '2.4', title: "Vụ Thảm sát Boston và Tiệc Trà Boston", sub: "1770 và 1773",
    body: `
      <p class="lede">Quân Anh được đưa đến Boston năm 1768 để giữ trật tự. Căng thẳng tăng lên.</p>
      <p>Vào ${M.MASSACRE.date}, một đám đông ném bóng tuyết và lời lăng mạ vào lính trên phố King. Lính nổ súng, và ${M.MASSACRE.killed} người dân thuộc địa bị giết, trong đó có Crispus Attucks, một thủy thủ gốc Phi và gốc bản địa. Bức khắc của Paul Revere về vụ “Boston Massacre” lan truyền sự phẫn nộ khắp các thuộc địa. Tuy vậy, John Adams, một luật sư thuộc phái Yêu nước, đã bào chữa cho những người lính trước tòa, vì ông tin rằng ai cũng xứng đáng được xét xử công bằng.</p>
      <p>Năm 1773, <b>Đạo luật Trà</b> cho Công ty Đông Ấn bán trà giá rẻ ở các thuộc địa, nhưng vẫn kèm thuế. Dân thuộc địa thấy đó là một mánh để buộc họ chấp nhận quyền đánh thuế của Quốc hội Anh. Vào đêm ${M.TEA.date}, những người cải trang thành người da đỏ Mohawk lên ba chiếc tàu ở Boston và đổ ${M.TEA.chests} thùng trà xuống cảng: đó là <b>Tiệc Trà Boston</b>.</p>`,
    cam: { target: [ST.tea, 1.2, 0.4], az: 16, el: 26, dist: 58 }, lit: 'chests', look: {}, scene: 'tea',
    fig: "Cảng Boston, 16 tháng 12 năm 1773",
  },
  {
    kicker: '2.5', title: "Các Đạo luật Không thể chấp nhận", sub: "Nước Anh trừng phạt Boston, và các thuộc địa đoàn kết",
    body: `
      <p class="lede">Quốc hội Anh đáp lại Tiệc Trà bằng những đạo luật khắc nghiệt đến mức dân thuộc địa gọi chúng là <b>Các Đạo luật Không thể chấp nhận</b> (1774).</p>
      <ul class="rules">
        <li>Cảng Boston bị đóng cho đến khi trả tiền số trà.</li>
        <li>Massachusetts mất phần lớn quyền tự quản; các cuộc họp thị trấn bị hạn chế.</li>
        <li>Lính Anh có thể được bố trí ở trong các tòa nhà trống của dân thuộc địa.</li>
      </ul>
      <p>Các đạo luật này nhằm cô lập Boston. Nhưng các thuộc địa khác lại gửi lương thực và sự ủng hộ cho nó. Các <b>ủy ban liên lạc</b>, những nhóm viết thư cho nhau giữa các thuộc địa, lan truyền tin tức.</p>
      <p>Vào tháng 9 ${M.FCC.year}, đại biểu của ${M.FCC.colonies} trong 13 thuộc địa (tất cả trừ Georgia) họp ở Philadelphia, gọi là <b>Đại hội Lục địa lần thứ nhất</b>. Họ kiến nghị lên nhà vua, đồng ý tẩy chay hàng Anh, và kêu gọi dân thuộc địa huấn luyện dân quân.</p>
      <table class="data"><tr><th>năm</th><th>dân thuộc địa đáp lại</th></tr>${acts('answer').map(r => row(yr(r[0]), r[1])).join('')}</table>`,
    cam: { target: [ST.acts + 4.5, 1.6, -0.2], az: 0, el: 22, dist: 40 }, lit: 'answers', look: {}, scene: 'acts',
    fig: "Những lời đáp lại của dân thuộc địa",
  },
  {
    kicker: '2.6', title: "Lexington và Concord", sub: M.ROAD.date,
    body: `
      <p class="lede">Chiến tranh bắt đầu khi lính Anh hành quân ra khỏi Boston để thu giữ vũ khí của dân quân ở Concord.</p>
      <p>Đêm 18 tháng 4 năm 1775, Paul Revere và William Dawes phi ngựa báo cho các thị trấn biết quân chính quy Anh đang tới. Vào bình minh ${M.ROAD.date}, quân chính quy gặp dân quân trên bãi cỏ Lexington. Tiếng súng nổ, và tám dân quân bị giết. Ở cầu North của Concord, dân quân bắn trả và quân Anh quay về Boston. Suốt đường về, dân quân từ các thị trấn quanh đó bắn vào họ từ sau cây và tường.</p>
      <p>Nhiều thập kỉ sau, nhà thơ Ralph Waldo Emerson gọi phát súng đầu tiên ở Concord là “the shot heard round the world.”</p>
      <p>Vào ${M.ROAD.second}, <b>Đại hội Lục địa lần thứ hai</b> họp. Đại hội cử George Washington làm tổng tư lệnh của Quân đội Lục địa mới. Vào ${M.ROAD.bunker}, trong trận Bunker Hill, dân thuộc địa cho thấy họ có thể đứng vững trước quân chính quy Anh. Các thuộc địa đã ở trong chiến tranh, dù hầu hết vẫn hy vọng làm hòa với nhà vua.</p>`,
    cam: { target: [ST.road, 0.4, 0.6], az: 0, el: 34, dist: 54 }, lit: 'regulars', look: {}, scene: 'road',
    fig: "Con đường đến Concord, 19 tháng 4 năm 1775",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  na: { text: "Bắc Mỹ như một phù điêu giấy: ai đòi đất nào, trước và sau cuộc chiến.", facts: s => [['year', `${yr(M.warYear(s.c))}`]] },
  britain: { text: "Bắc Mỹ thuộc Anh: mười ba thuộc địa, Nova Scotia và vịnh Hudson; sau chiến tranh, có thêm Canada và vùng đất đến sông Mississippi.", facts: () => [["nợ trước chiến tranh", `khoảng £${M.DEBT.before} triệu`], ["nợ sau chiến tranh", `khoảng £${M.DEBT.after} triệu`]] },
  france: { text: "Tân Pháp và Louisiana: ít người định cư, nhiều pháo đài và trạm buôn bán, nhiều đồng minh bản địa.", facts: () => [['lost', `toàn bộ đất liền của nó, ${M.WAR.paris}`]] },
  spain: { text: "Châu Mỹ thuộc Tây Ban Nha. Tây Ban Nha mất Florida cho Anh năm 1763 nhưng có được Louisiana phía tây sông Mississippi.", facts: () => [] },
  proc: { text: "Đường Tuyên cáo năm 1763, dọc đường phân thủy Appalachia: không cho định cư ở bên kia đường này.", facts: () => [["do", "Vua George III"], ['year', `${M.WAR.proclamation}`]] },
  battles: { text: "Các trận đánh của Chiến tranh Pháp và người da đỏ, từ việc Washington đầu hàng đến khi Montreal thất thủ.", facts: () => [] },
  timeline: { text: "Dòng thời gian từ 1763 đến 1776, mỗi vạch là một năm.", facts: s => [['year', `${yr(M.tlYear(s.c))}`], ['latest', M.lastAct(s.c)?.[1] ?? '']] },
  acts: { text: "Các đạo luật của Anh: luật và biện pháp được đặt ra ở London cho các thuộc địa, và lính Anh ở Boston.", facts: s => [["cho đến lúc này", `${M.count(s.c, 'act')} of ${acts('act').length}`]] },
  answers: { text: "Những lời đáp lại của dân thuộc địa: kiến nghị, tẩy chay, đại hội và đám đông.", facts: s => [["cho đến lúc này", `${M.count(s.c, 'answer')} of ${acts('answer').length}`]] },
  harbor: { text: "Bến Griffin, Boston, nơi ba chiếc tàu trà neo đậu.", facts: () => [['date', M.TEA.date]] },
  ships: { text: `Các tàu trà: ${M.TEA.ships.join(', the ')}.`, facts: () => [['ships', `${M.TEA.ships.length}`]] },
  chests: { text: "Các thùng trà của Công ty Đông Ấn, bị đập vỡ và đổ xuống cảng.", facts: s => [["đã đổ cho đến nay", `${M.dumped(s.c)}`], ["tổng cộng", `${M.TEA.chests}`]] },
  road: { text: "Con đường từ Boston đi về phía tây đến Lexington và Concord.", facts: s => [['now', M.roadStep(s.c)]] },
  towns: { text: "Boston, Lexington và Concord, Massachusetts.", facts: () => [] },
  regulars: { text: "Quân chính quy Anh, được cử đến để thu giữ vũ khí và thuốc súng của dân quân ở Concord.", facts: s => [['now', M.roadStep(s.c)]] },
  militia: { text: "Dân quân và minutemen, những người lính là dân thường từ các thị trấn, sẵn sàng chỉ trong một phút báo động.", facts: () => [['date', M.ROAD.date]] },
};
