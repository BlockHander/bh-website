// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const k = n => n.toLocaleString('en-US');
const MAP = { target: NP(-86, 36), az: 0, el: 58, dist: 68 };

export const PAGES = [
  {
    kicker: "Chương 9", title: "Nội chiến", sub: '1861–1865',
    body: `
      <p class="lede">Từ năm 1861 đến 1865, người Mỹ đánh nhau với nhau trong cuộc chiến đẫm máu nhất lịch sử đất nước.</p>
      <p>Bản đồ cho thấy hai phe: <b>Liên bang</b> (màu xanh lam) và <b>Liên minh miền Nam</b> (màu đỏ), gồm mười một bang đã ly khai. Các ghim đánh dấu những trận đánh và địa điểm trong chương này, màu xanh lam cho các chiến thắng của Liên bang và màu đỏ cho các chiến thắng của Liên minh miền Nam.</p>
      <p>Cuộc chiến bắt đầu như một cuộc chiến để cứu Liên bang. Nó cũng trở thành cuộc chiến để chấm dứt chế độ nô lệ, và kết thúc khi Liên bang được khôi phục và bốn triệu người được tự do.</p>`,
    cam: MAP, lit: 'confederacy', look: {}, scene: 'map',
    fig: "Liên bang và Liên minh miền Nam",
  },
  {
    kicker: '9.1', title: "Fort Sumter và hai phe", sub: "Tháng 4, 1861",
    body: `
      <p class="lede">Vào ${M.SUMTER}, súng của Liên minh miền Nam nổ vào Fort Sumter, một pháo đài của Liên bang trong cảng Charleston, South Carolina. Cuộc chiến đã bắt đầu.</p>
      <p>Lincoln kêu gọi tình nguyện viên để dập tắt cuộc nổi loạn, và bốn bang nữa là Virginia, Arkansas, North Carolina và Tennessee gia nhập Liên minh miền Nam.</p>
      <p>Miền Bắc có nhiều hơn gần như mọi thứ mà một quân đội cần: khoảng ${M.SIDES.unionPop} triệu người so với khoảng ${M.SIDES.csaPop} triệu người ở miền Nam, trong đó khoảng ${M.SIDES.enslaved} triệu người bị bắt làm nô lệ và không được phép chiến đấu. Miền Bắc làm ra khoảng ${M.SIDES.unionMfg}% hàng hóa nhà máy của cả nước và có hầu hết đường sắt.</p>
      <p>Miền Nam có những lợi thế khác. Họ chỉ cần bảo vệ đất của mình, không cần chinh phục, và binh lính chiến đấu vì quê hương. Họ có các tướng giỏi như <b>Robert E. Lee</b>. Và họ hy vọng nước Anh, nước mua bông của họ, sẽ giúp đỡ.</p>`,
    cam: { target: [ST.sides, 2.8, 0], az: 0, el: 12, dist: 36 }, lit: 'unionres', look: {}, scene: 'sides',
    fig: "Hai phe, 1861",
  },
  {
    kicker: '9.2', title: "Chiến lược và những trận đánh đầu tiên", sub: '1861–1862',
    body: `
      <p class="lede">Kế hoạch của Liên bang là siết chặt miền Nam như một con rắn khổng lồ: <b>Kế hoạch Anaconda</b>.</p>
      <ul class="rules">
        <li>Hải quân <b>phong tỏa</b> các cảng miền Nam, để chặn bông đi ra và vũ khí đi vào (các tàu màu xanh lam).</li>
        <li>Kiểm soát <b>sông Mississippi</b>, để chia Liên minh miền Nam làm đôi (đường màu xanh lam).</li>
        <li>Chiếm Richmond, Virginia, thủ đô của Liên minh miền Nam.</li>
      </ul>
      <p>Cuộc chiến không nhanh chóng. Ở trận Bull Run lần thứ nhất (tháng 7, 1861), binh lính Liên bang chạy trốn về Washington. Ở <b>Antietam</b>, Maryland, vào ${M.PLACES[2][1]}, khoảng ${k(M.ANTIETAM.casualties)} người bị chết, bị thương hoặc mất tích: ngày đẫm máu nhất trong lịch sử nước Mỹ. Quân của Lee rút về Virginia, và điều đó cho Lincoln cơ hội mà ông đã chờ đợi.</p>`,
    cam: MAP, lit: 'blockade', look: { anaconda: 1 }, scene: 'map',
    fig: "Kế hoạch Anaconda",
  },
  {
    kicker: '9.3', title: "Tuyên ngôn Giải phóng Nô lệ", sub: M.EP.date,
    body: `
      <p class="lede">Sau Antietam, Lincoln tuyên bố rằng vào ${M.EP.date} ông sẽ giải phóng những người bị bắt làm nô lệ ở các bang còn đang nổi loạn.</p>
      <p>Bản Tuyên ngôn tuyên bố rằng</p>
      <blockquote>“${M.FREE}.”</blockquote>
      <p>Nó chỉ áp dụng cho các bang của Liên minh miền Nam (màu đỏ). Nó không giải phóng những người bị bắt làm nô lệ ở các bang biên giới vẫn trung thành (màu tối), vì Lincoln không thể liều mất họ. Lúc đầu nó giải phóng được ít người, vì Liên bang chưa kiểm soát miền Nam. Nhưng mỗi bước tiến của quân Liên bang giờ đây đều mang lại tự do, và cuộc chiến trở thành cuộc chiến chống chế độ nô lệ.</p>
      <p>Nó cũng cho phép đàn ông da đen gia nhập quân đội và hải quân Liên bang. Khoảng ${k(M.EP.soldiers)} binh lính da đen phục vụ trong quân đội, khoảng ${M.EP.share}% quân số, như Trung đoàn 54 Massachusetts.</p>`,
    cam: MAP, lit: 'confederacy', look: { emancip: 1 }, scene: 'map',
    fig: "Nơi Tuyên ngôn được áp dụng",
  },
  {
    kicker: '9.4', title: "Gettysburg và Vicksburg", sub: "bước ngoặt, tháng 7, 1863",
    body: `
      <p class="lede">Vào tháng 7, 1863, Liên bang giành hai chiến thắng lớn, cách nhau một ngày.</p>
      <p>Ở <b>Gettysburg</b>, Pennsylvania (${M.PLACES[3][1]}), cuộc xâm lược miền Bắc của Lee bị chặn lại; ông không bao giờ xâm lược nữa. Ở <b>Vicksburg</b>, Mississippi, cuộc bao vây dài của Ulysses S. Grant kết thúc vào ${M.PLACES[4][1]}, và Liên bang kiểm soát toàn bộ sông Mississippi. Liên minh miền Nam bị cắt làm đôi.</p>
      <p>Vào ${M.GA.date}, Lincoln phát biểu tại nghĩa trang mới ở Gettysburg. Bài phát biểu của ông kéo dài khoảng hai phút. Nó mở đầu:</p>
      <blockquote>“${M.SCORE}”</blockquote>
      <p>“Four score and seven years” là 87 năm: ${1863} − 87 = ${M.scoreYear()}, năm của Tuyên ngôn Độc lập. Lincoln kết thúc bằng việc kêu gọi người Mỹ quyết tâm rằng</p>
      <blockquote>“${M.PEOPLE}”</blockquote>`,
    cam: { target: NP(-84, 37), az: 0, el: 58, dist: 54 }, lit: 'battles', look: {}, scene: 'map',
    fig: "Gettysburg và Vicksburg, tháng 7, 1863",
  },
  {
    kicker: '9.5', title: "Kết thúc chiến tranh", sub: '1864–1865',
    body: `
      <p class="lede">Lincoln giao cho Grant chỉ huy tất cả các đạo quân Liên bang. Grant giao chiến với Lee ở Virginia không ngừng nghỉ, trong khi Tướng William Tecumseh Sherman hành quân qua Georgia.</p>
      <p>Sherman chiếm Atlanta vào tháng 9, 1864, giúp Lincoln thắng cử tái nhiệm năm ${M.END.reelected}. Rồi quân của ông hành quân ra biển ở Savannah, phá hủy đường sắt, trang trại và nguồn tiếp tế: <b>chiến tranh toàn diện</b>, nhắm vào khả năng chiến đấu của miền Nam, không chỉ vào các đạo quân của nó (đường màu xanh lam).</p>
      <p>Vào ${M.END.appomattox}, Lee đầu hàng Grant tại <b>Appomattox Court House</b>, Virginia. Năm ngày sau, vào ${M.END.shot}, Lincoln bị John Wilkes Booth bắn tại Nhà hát Ford; ông qua đời vào sáng hôm sau.</p>
      <p>Cuộc chiến đã cứu Liên bang và chấm dứt chế độ nô lệ. Cái giá phải trả thật khủng khiếp: khoảng ${k(M.END.deaths)} binh lính đã chết theo cách đếm được dùng từ lâu, và một nghiên cứu năm 2011 ước tính khoảng ${k(M.END.newer)}. Phần lớn miền Nam nằm trong đống đổ nát.</p>`,
    cam: { target: NP(-81, 35), az: 0, el: 58, dist: 46 }, lit: 'march', look: { end: 1 }, scene: 'map',
    fig: "Cuộc hành quân của Sherman và Appomattox",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Bắc Mỹ dưới dạng bản đồ nổi bằng giấy.", facts: () => [] },
  confederacy: { text: "Liên minh miền Nam Hoa Kỳ: mười một bang đã ly khai.", facts: () => [['states', `${M.SIDES.csaStates}`], ['capital', "Richmond, Virginia"], ['president', "Jefferson Davis"]] },
  union: { text: "Liên bang: các bang vẫn trung thành, và các vùng lãnh thổ phía tây.", facts: () => [['states', `${M.SIDES.unionStates}`], ['president', "Abraham Lincoln"]] },
  border: { text: "Các bang biên giới: những bang có chế độ nô lệ nhưng ở lại Liên bang. Tuyên ngôn Giải phóng Nô lệ không áp dụng ở đó.", facts: () => [] },
  blockade: { text: "Kế hoạch Anaconda: phong tỏa bờ biển và chiếm sông Mississippi.", facts: () => [["Sông Mississippi nằm trong tay Liên bang", M.PLACES[4][1]]] },
  battles: { text: "Các trận đánh và địa điểm của cuộc chiến.", facts: () => M.PLACES.map(([n, d]) => [n, d]) },
  march: { text: "Cuộc hành quân của Sherman từ Atlanta ra biển, rồi lên phía bắc qua các bang Carolina.", facts: () => [['began', "Tháng 11, 1864"]] },
  resources: { text: "Dân số và hàng hóa nhà máy của mỗi bên năm 1861.", facts: () => [] },
  unionres: { text: "Liên bang.", facts: () => [['people', `khoảng ${M.SIDES.unionPop} triệu`], ["hàng hóa nhà máy", `khoảng ${M.SIDES.unionMfg}%`]] },
  csares: { text: "Liên minh miền Nam. Phần màu tối của cột là những người bị bắt làm nô lệ.", facts: () => [['people', `khoảng ${M.SIDES.csaPop} triệu`], ['enslaved', `khoảng ${M.SIDES.enslaved} triệu`], ["hàng hóa nhà máy", `khoảng ${100 - M.SIDES.unionMfg}%`]] },
};
