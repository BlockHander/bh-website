// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const AMC = { target: [ST.amend, 2.4, 0], az: 0, el: 12, dist: 40 };
const MAP = { target: NP(-89, 33), az: 0, el: 58, dist: 64 };
const [A13, A14, A15] = M.AMENDS;

export const PAGES = [
  {
    kicker: "Chương 10", title: "Tái thiết", sub: '1865–1877',
    body: `
      <p class="lede">Sau chiến tranh, quốc gia phải trả lời những câu hỏi khó. Các bang miền Nam sẽ trở lại Liên bang thế nào? Và tự do sẽ có ý nghĩa gì với bốn triệu người từng bị bắt làm nô lệ?</p>
      <p>Những năm từ 1865 đến 1877 gọi là <b>Thời kỳ Tái thiết (Reconstruction)</b>. Kết quả lớn nhất của nó là ba tu chính án của Hiến pháp, các tấm bảng trong hình:</p>
      <table class="data"><tr><th>tu chính án</th><th>được phê chuẩn</th><th>nó làm gì</th></tr>${M.AMENDS.map(([n, , r, w]) => row(n, r, w)).join('')}</table>
      <p>Thất bại lớn nhất của nó là đến năm 1877, hầu hết những lời hứa này không còn được thực thi ở miền Nam.</p>`,
    cam: AMC, lit: 'a14', look: {}, scene: 'amend',
    fig: "Các tu chính án của Thời kỳ Tái thiết",
  },
  {
    kicker: '10.1', title: "Tu chính án thứ Mười ba", sub: "chấm dứt chế độ nô lệ, 1865",
    body: `
      <p class="lede">Tuyên ngôn Giải phóng Nô lệ là một biện pháp thời chiến, và nó không bao gồm các bang biên giới. Để chấm dứt chế độ nô lệ mãi mãi, điều đó phải được viết vào Hiến pháp.</p>
      <p>Quốc hội thông qua Tu chính án thứ Mười ba vào ${A13[1]}, và nó được phê chuẩn vào ${A13[2]}:</p>
      <blockquote>“${A13[4]}”</blockquote>
      <p>Khoảng bốn triệu người nay đã được tự do. Nhiều người lên đường đi tìm những người thân đã bị bán đi, kết hôn hợp pháp, lập nhà thờ, và tìm đất đai và trường học.</p>`,
    cam: AMC, lit: 'a13', look: { f13: 1 }, scene: 'amend',
    fig: "Tu chính án thứ 13",
  },
  {
    kicker: '10.2', title: "Hai kế hoạch cho Thời kỳ Tái thiết", sub: "tổng thống đối đầu với Quốc hội",
    body: `
      <p class="lede">Lincoln muốn đưa miền Nam trở lại nhanh chóng và nhẹ nhàng. Sau khi ông bị ám sát, Tổng thống <b>Andrew Johnson</b>, một người miền Nam, theo một kế hoạch khoan dung.</p>
      <p>Các bang miền Nam bầu nhiều cựu lãnh đạo Liên minh miền Nam và thông qua các <b>Bộ luật Da đen (Black Codes)</b>, những luật hạn chế nơi người được giải phóng có thể sống và làm việc và buộc nhiều người quay về đồn điền.</p>
      <p>Những <b>người Cộng hòa Cấp tiến (Radical Republicans)</b> trong Quốc hội, như Thaddeus Stevens, muốn trừng phạt các lãnh đạo của cuộc nổi loạn và bảo vệ quyền của những người được giải phóng. Quốc hội đã lập <b>Cục Người được giải phóng (Freedmen’s Bureau)</b> (${M.BUREAU}), cơ quan cung cấp thức ăn và chăm sóc y tế và lập trường học. Năm ${M.ACTS}, Quốc hội thông qua các Đạo luật Tái thiết: miền Nam bị chia thành ${M.DISTRICTS} quân khu, và mỗi bang phải cho đàn ông da đen quyền bỏ phiếu và phê chuẩn Tu chính án thứ Mười bốn trước khi được trở lại Quốc hội.</p>
      <p>Khi Johnson đối đầu với Quốc hội, Hạ viện đã <b>luận tội</b> ông vào năm ${M.IMPEACH.year}. Cuộc bỏ phiếu ở Thượng viện là ${M.IMPEACH.guilty} trên ${M.IMPEACH.notGuilty}, thiếu một phiếu so với ${M.twoThirds(M.IMPEACH.guilty + M.IMPEACH.notGuilty)} phiếu cần để cách chức ông.</p>
      <p>Bản đồ cho thấy từng bang nổi lên khi được nhận trở lại vào Quốc hội, từ Tennessee năm 1866 đến Georgia năm 1870.</p>`,
    cam: MAP, lit: 'readmitted', look: {}, scene: 'south',
    fig: "Các bang miền Nam được nhận trở lại, 1866–1870",
  },
  {
    kicker: '10.3', title: "Tu chính án thứ Mười bốn và thứ Mười lăm", sub: "quyền công dân và quyền bỏ phiếu",
    body: `
      <p class="lede">Hai tu chính án nữa cố gắng làm cho tự do được vững chắc.</p>
      <p><b>Tu chính án thứ Mười bốn</b> (phê chuẩn ${A14[2]}) đã lật ngược phán quyết Dred Scott:</p>
      <blockquote>“${A14[4]}”</blockquote>
      <p>Nó cũng nói rằng không bang nào được từ chối bất kì người nào “due process of law” hay “${M.EQUAL}.” Những chữ này đã được dùng từ đó đến nay để bảo vệ quyền của người Mỹ, từ việc xóa bỏ phân biệt trong trường học cho đến ngày nay.</p>
      <p><b>Tu chính án thứ Mười lăm</b> (phê chuẩn ${A15[2]}) bảo vệ quyền bỏ phiếu:</p>
      <blockquote>“${A15[4]}.”</blockquote>
      <p>Nó không nhắc đến giới tính. Các lãnh đạo phong trào quyền phụ nữ như Elizabeth Cady Stanton và Susan B. Anthony vô cùng thất vọng; phụ nữ phải chờ đến Tu chính án thứ 19 (1920).</p>`,
    cam: AMC, lit: 'a15', look: { f14: 1 }, scene: 'amend',
    fig: "Tu chính án thứ 14 và thứ 15",
  },
  {
    kicker: '10.4', title: "Cuộc sống mới và chế độ lĩnh canh", sub: "tự do và những giới hạn của nó",
    body: `
      <p class="lede">Lần đầu tiên, người da đen miền Nam đi bỏ phiếu và giữ chức vụ. Hàng trăm người phục vụ trong các cơ quan lập pháp bang, và vào ${M.REVELS.date}, <b>Hiram Revels</b> của ${M.REVELS.state} trở thành thượng nghị sĩ da đen đầu tiên của Hoa Kỳ.</p>
      <p>Những người được giải phóng xây trường học và nhà thờ; các trường cao đẳng như Howard và Fisk được thành lập. Nhưng hầu hết không có đất. Quốc hội không bao giờ trao cho họ những trang trại mà nhiều người hy vọng, nên nhiều người trở thành <b>người lĩnh canh (sharecroppers)</b>: họ cày cấy trên đất của một chủ đất và trả bằng một phần vụ mùa.</p>
      <p>Hình theo dõi một ví dụ tưởng tượng. Một gia đình trồng được ${M.SHARE.bales} kiện bông. Chủ đất lấy một nửa, ${M.ownerBales()} kiện. Gia đình nợ cửa hàng giá trị ${M.SHARE.store} kiện cho thức ăn và đồ dùng mua chịu. Họ giữ lại ${M.kept()}, không đủ để khá lên, nên năm sau họ lại vay. Nhiều gia đình bị mắc kẹt trong nợ nần năm này qua năm khác.</p>`,
    cam: { target: [ST.share, 1.2, 0], az: 0, el: 26, dist: 40 }, lit: 'family', look: {}, scene: 'share',
    fig: "Một năm của người lĩnh canh (ví dụ tưởng tượng)",
  },
  {
    kicker: '10.5', title: "Sự kết thúc của Thời kỳ Tái thiết", sub: `1877, và sau đó`,
    body: `
      <p class="lede">Những người da trắng miền Nam chống lại Thời kỳ Tái thiết đã chống lại nó, thường bằng bạo lực.</p>
      <p>Những nhóm như <b>Ku Klux Klan</b> khủng bố cử tri da đen và những người da trắng ủng hộ họ. Quốc hội thông qua các luật chống Klan, nhưng dần dần người miền Bắc mất quan tâm, một cuộc suy thoái kinh tế bắt đầu năm 1873, và những người Dân chủ chống Thời kỳ Tái thiết giành lại hết bang này đến bang khác. Hãy xem các bang chuyển sang màu tối.</p>
      <p>Cuộc bầu cử tổng thống năm ${M.END.election} bị tranh chấp. Trong <b>Thỏa hiệp năm ${M.END.compromise}</b>, những người Dân chủ để Rutherford B. Hayes của đảng Cộng hòa trở thành tổng thống, và quân liên bang rút khỏi miền Nam. Thời kỳ Tái thiết đã kết thúc.</p>
      <p>Các bang miền Nam sau đó thông qua các luật <b>Jim Crow</b> tách biệt người da đen và người da trắng, và dùng thuế đầu người, bài kiểm tra đọc viết và bạo lực để ngăn đàn ông da đen bỏ phiếu. Năm 1896, trong vụ Plessy v. Ferguson, Tòa án Tối cao cho phép các cơ sở “separate but equal”. Những lời hứa của Tu chính án thứ Mười bốn và thứ Mười lăm sẽ không được thực thi ở miền Nam cho đến phong trào dân quyền của những năm 1950 và 1960.</p>`,
    cam: MAP, lit: 'redeemed', look: { end: 1 }, scene: 'south',
    fig: "Thời kỳ Tái thiết kết thúc, từng bang một",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const am = ([n, p, r, w]) => [`a${n}`, { text: `Tu chính án thứ ${n}: ${w}.`, facts: () => [["được Quốc hội thông qua", p], ['ratified', r]] }];
export const PLATES = {
  ...Object.fromEntries(M.AMENDS.map(am)),
  land: { text: "Các bang cũ của Liên minh miền Nam.", facts: s => [['year', `${Math.floor(M.reYear(s.c))}`]] },
  readmitted: { text: "Các bang được nhận trở lại vào Quốc hội.", facts: s => [["cho đến lúc này", `${M.readmitted(M.reYear(s.c))} of ${M.STATES.length}`]] },
  redeemed: { text: "Các bang nơi những người Dân chủ chống Thời kỳ Tái thiết đã giành lại quyền kiểm soát.", facts: s => [["cho đến lúc này", `${M.redeemed(M.reYear(s.c))} of ${M.STATES.length}`]] },
  owner: { text: "Phần của chủ đất: một nửa vụ mùa.", facts: () => [['bales', `${M.ownerBales()}`]] },
  store: { text: "Phần của cửa hàng: thức ăn và đồ dùng mua chịu trong năm.", facts: () => [['bales', `${M.SHARE.store}`]] },
  family: { text: "Phần gia đình giữ lại.", facts: () => [['bales', `${M.kept()} of ${M.SHARE.bales}`]] },
  crop: { text: "Vụ mùa bông của năm, trong một ví dụ tưởng tượng.", facts: () => [['bales', `${M.SHARE.bales}`]] },
};
