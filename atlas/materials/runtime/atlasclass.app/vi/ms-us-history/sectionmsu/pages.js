// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const BAL = { target: [ST.balance, 3.2, 0], az: 0, el: 10, dist: 44 };
const MAP = { target: NP(-92, 37), az: 0, el: 58, dist: 70 };

export const PAGES = [
  {
    kicker: "Chương 8", title: "Chủ nghĩa địa phương và chế độ nô lệ", sub: '1820–1861',
    body: `
      <p class="lede">Đến những năm 1820, miền Bắc và miền Nam ngày càng xa nhau. <b>Chủ nghĩa địa phương</b> nghĩa là trung thành với vùng của mình hơn là với cả quốc gia.</p>
      <p>Khác biệt sâu sắc nhất là chế độ nô lệ. Mỗi bang mới đều đặt ra cùng một câu hỏi: nó sẽ là bang tự do hay bang nô lệ? Hình là một cái cân: một khối xanh vào đĩa trái cho mỗi bang tự do, một khối đỏ vào đĩa phải cho mỗi bang nô lệ. Ở Thượng viện, nơi mỗi bang có hai phiếu, giữ cho cán cân cân bằng nghĩa là không bên nào có thể thắng phiếu bên kia.</p>
      <p>Chương này theo dõi các thỏa hiệp đã giữ cán cân suốt bốn mươi năm, và vì sao cuối cùng chúng thất bại.</p>`,
    cam: BAL, lit: 'scales', look: {}, scene: 'balance',
    fig: "Bang tự do và bang nô lệ, 1789–1861",
  },
  {
    kicker: '8.1', title: "Hai nền kinh tế", sub: "nhà máy ở miền Bắc, bông ở miền Nam",
    body: `
      <p class="lede">Miền Bắc và miền Nam kiếm sống theo những cách khác nhau, và điều đó định hình những gì mỗi bên muốn ở chính phủ.</p>
      <table class="data"><tr><th></th><th>Miền Bắc</th><th>Miền Nam</th></tr>
        ${row('work', "nông trại, nhà máy, cửa hàng, thương mại", "nông trại và đồn điền")}
        ${row('labor', "công nhân tự do, nhiều người là dân nhập cư", "gần 4 triệu người bị bắt làm nô lệ vào năm 1860")}
        ${row("các thành phố và đường sắt", 'many', 'few')}
        ${row("điều muốn ở Quốc hội", "thuế quan để bảo vệ các nhà máy", "thuế quan thấp; bảo vệ chế độ nô lệ")}</table>
      <p>Năm ${M.GIN}, <b>máy tỉa hạt bông</b> của Eli Whitney giúp tách hạt khỏi bông rất nhanh. Trồng bông trở nên rất có lời, và các chủ đồn điền di cư về phía tây vào Alabama, Mississippi, Louisiana và Texas. Thay vì tàn lụi, chế độ nô lệ phát triển. Các thanh cho thấy dân số bị bắt làm nô lệ trong mỗi cuộc điều tra: từ khoảng ${M.ENSLAVED[0][1]} triệu năm ${M.ENSLAVED[0][0]} đến khoảng ${M.ENSLAVED.at(-1)[1]} triệu năm ${M.ENSLAVED.at(-1)[0]}, gấp hơn ${Math.floor(M.growth())} lần. Hàng trăm nghìn người bị bán đi xa gia đình đến những vùng đất trồng bông mới.</p>
      <p>Những người bị bắt làm nô lệ đã kháng cự: họ bỏ trốn, làm việc chậm lại, giữ gìn gia đình và đức tin, và đôi khi nổi dậy, như Nat Turner ở Virginia năm 1831.</p>`,
    cam: { target: [ST.census, 3.2, 0], az: 0, el: 12, dist: 40 }, lit: 'census', look: {}, scene: 'census',
    fig: "Người bị bắt làm nô lệ, theo từng cuộc điều tra dân số",
  },
  {
    kicker: '8.2', title: "Thỏa hiệp Missouri", sub: `${M.MISSOURI.year}`,
    body: `
      <p class="lede">Năm 1819 có ${M.MISSOURI.before} bang tự do và ${M.MISSOURI.before} bang nô lệ. Missouri xin gia nhập với tư cách bang nô lệ, điều đó sẽ phá vỡ cán cân.</p>
      <p>Henry Clay của Kentucky giúp dàn xếp <b>Thỏa hiệp Missouri</b> (${M.MISSOURI.year}):</p>
      <ul class="rules">
        <li>Missouri gia nhập với tư cách bang nô lệ.</li>
        <li>Maine, tách ra từ Massachusetts, gia nhập với tư cách bang tự do, giữ cán cân: ${M.MISSOURI.before + 1} và ${M.MISSOURI.before + 1}.</li>
        <li>Ở phần còn lại của Vụ mua Louisiana, chế độ nô lệ bị cấm ở phía bắc vĩ tuyến 36°30′.</li>
      </ul>
      <p>Thomas Jefferson, lúc đó đã già, gọi cuộc khủng hoảng này là “a fire bell in the night” (tiếng chuông báo cháy trong đêm): ông lo rằng nó báo trước một sự chia rẽ sâu hơn sắp tới.</p>`,
    cam: BAL, lit: 'slave', look: {}, scene: 'balance',
    fig: "Cán cân năm 1820",
  },
  {
    kicker: '8.3', title: "Thỏa hiệp 1850", sub: "California, và Đạo luật Nô lệ Bỏ trốn",
    body: `
      <p class="lede">Vùng đất giành được từ Mexico mở lại câu hỏi cũ. Năm 1850, California xin gia nhập với tư cách bang tự do, khiến có ${M.countBy(1850, 'F')} bang tự do so với ${M.countBy(1850, 'S')} bang nô lệ.</p>
      <p>Clay, lúc này đã già, đề xuất thêm một thỏa thuận nữa, <b>Thỏa hiệp năm 1850</b>:</p>
      <table class="data"><tr><th>cho miền Bắc</th><th>cho miền Nam</th></tr>
        ${row("California gia nhập với tư cách bang tự do", "một <b>Đạo luật Nô lệ Bỏ trốn</b> nghiêm khắc")}
        ${row("việc buôn bán nô lệ chấm dứt ở Washington, D.C.", "các lãnh thổ New Mexico và Utah tự quyết định về chế độ nô lệ (<b>chủ quyền nhân dân</b>)")}</table>
      <p>Đạo luật Nô lệ Bỏ trốn buộc người miền Bắc phải giúp bắt những người đã thoát khỏi chế độ nô lệ, và không cho người bị buộc tội được xét xử bằng bồi thẩm đoàn. Nó làm nhiều người miền Bắc vốn chẳng mấy quan tâm đến chế độ nô lệ phải tức giận. Năm ${M.C1850.tom}, tiểu thuyết <i>Uncle Tom’s Cabin</i> của Harriet Beecher Stowe cho hàng trăm nghìn độc giả thấy sự tàn ác của chế độ nô lệ.</p>`,
    cam: BAL, lit: 'free', look: {}, scene: 'balance',
    fig: "Cán cân nghiêng đi",
  },
  {
    kicker: '8.4', title: "Kansas đẫm máu và Dred Scott", sub: '1854–1859',
    body: `
      <p class="lede">Trong những năm 1850, sự thỏa hiệp sụp đổ.</p>
      <p><b>Đạo luật Kansas-Nebraska</b> (${M.KN}) cho những người định cư ở Kansas và Nebraska bỏ phiếu về chế độ nô lệ, hủy bỏ đường Thỏa hiệp Missouri. Những người định cư ủng hộ và chống chế độ nô lệ đổ xô vào Kansas và đánh nhau: “Bleeding Kansas” (Kansas đẫm máu). Những người miền Bắc phản đối việc chế độ nô lệ lan rộng đã lập ra <b>Đảng Cộng hòa</b>.</p>
      <p><b>Dred Scott</b>, một người bị bắt làm nô lệ, kiện đòi tự do vì từng sống ở lãnh thổ tự do. Vào ${M.DRED.date}, Tòa án Tối cao phán quyết ${M.DRED.vote} chống lại ông: người Mỹ da đen không thể là công dân, và Quốc hội không thể cấm chế độ nô lệ ở các lãnh thổ.</p>
      <p>Năm ${M.DEBATES}, Abraham Lincoln, khi tranh cử Thượng viện ở Illinois, đã cảnh báo: “${M.HOUSE_DIVIDED}” Ông thua Stephen Douglas, nhưng các cuộc tranh luận khiến ông nổi tiếng. Năm ${M.BROWN}, người theo chủ nghĩa bãi nô <b>John Brown</b> đột kích kho vũ khí liên bang ở Harpers Ferry, Virginia, hy vọng khơi mào một cuộc nổi dậy của những người bị bắt làm nô lệ. Ông bị treo cổ; nhiều người miền Bắc gọi ông là liệt sĩ, còn người miền Nam thì kinh hoàng.</p>`,
    cam: MAP, lit: 'kansas', look: { kansas: 1 }, scene: 'map',
    fig: "Bang tự do và bang nô lệ, và Kansas",
  },
  {
    kicker: '8.5', title: "Cuộc bầu cử của Lincoln và sự ly khai", sub: '1860–1861',
    body: `
      <p class="lede">Vào ${M.ELECTION}, Abraham Lincoln, người của Đảng Cộng hòa, được bầu làm tổng thống. Ông thắng mà không có một phiếu đại cử tri nào từ miền Nam.</p>
      <p>Lincoln hứa sẽ không chấm dứt chế độ nô lệ ở nơi nó đang tồn tại, mà chỉ ngăn nó lan rộng. Nhiều người da trắng miền Nam tin rằng chế độ nô lệ, và lối sống của họ, không thể tồn tại. Vào ${M.SECEDE[0][1]}, South Carolina <b>ly khai</b>, tuyên bố rằng mình đã rời Liên bang. Đến ${M.SECEDE[6][1]}, đã có ${M.seceded(M.SECEDE[6][2])} bang ly khai. Họ lập ra <b>Liên minh miền Nam Hoa Kỳ</b>, với Jefferson Davis làm tổng thống.</p>
      <p>Lincoln nói ly khai là bất hợp pháp: Liên bang không thể bị chia cắt. Bốn bang nữa rời đi vào mùa xuân năm 1861, sau khi chiến tranh bắt đầu. Bốn bang nô lệ ở biên giới, ${M.BORDER.join(', ')}, ở lại Liên bang. Hãy xem các bang ly khai nổi lên, theo thứ tự họ rời đi.</p>`,
    cam: MAP, lit: 'confederacy', look: { secede: 1 }, scene: 'map',
    fig: "Sự ly khai, tháng 12 năm 1860 – tháng 6 năm 1861",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  scales: { text: "Một cán cân giữa các bang tự do và bang nô lệ. Ở Thượng viện, mỗi bang có hai phiếu.", facts: s => { const y = M.balYear(s.c); return [['year', `${Math.floor(y)}`], ['free', `${M.countBy(y, 'F')}`], ['slave', `${M.countBy(y, 'S')}`]]; } },
  free: { text: "Các bang tự do, nơi chế độ nô lệ bị cấm hoặc đang được chấm dứt.", facts: s => [['now', `${M.countBy(M.balYear(s.c), 'F')}`], ["năm 1861", `${M.countBy(1862, 'F')}`]] },
  slave: { text: "Các bang nô lệ, nơi chế độ nô lệ hợp pháp.", facts: s => [['now', `${M.countBy(M.balYear(s.c), 'S')}`], ["năm 1861", `${M.countBy(1862, 'S')}`]] },
  census: { text: "Người bị bắt làm nô lệ ở Hoa Kỳ, qua từng cuộc điều tra dân số (triệu người, làm tròn).", facts: () => M.ENSLAVED.map(([y, v]) => [`${y}`, `${v} million`]) },
  gin: { text: "Máy tỉa hạt bông của Eli Whitney (1793) khiến bông, và chế độ nô lệ, có lời hơn nhiều.", facts: () => [] },
  land: { text: "Bắc Mỹ dưới dạng bản đồ nổi bằng giấy.", facts: () => [] },
  freestates: { text: "Các bang tự do năm 1861.", facts: () => [] },
  slavestates: { text: "Các bang nô lệ ở lại Liên bang: các bang biên giới.", facts: () => [["các bang biên giới", M.BORDER.join(', ')]] },
  kansas: { text: "Kansas, nơi những người định cư ủng hộ bang tự do và ủng hộ chế độ nô lệ đánh nhau. Nó gia nhập với tư cách bang tự do vào tháng 1 năm 1861.", facts: () => [["được mở ra bởi", `Đạo luật Kansas-Nebraska, ${M.KN}`]] },
  confederacy: { text: "Mười một bang ly khai và lập ra Liên minh miền Nam.", facts: s => [["đã ly khai cho đến nay", `${M.seceded(M.secYear(s.c))} of ${M.SECEDE.length}`], ['first', `South Carolina, ${M.SECEDE[0][1]}`]] },
  line: { text: "Đường Thỏa hiệp Missouri, vĩ tuyến 36°30′ bắc, trong Vụ mua Louisiana.", facts: () => [['drawn', `${M.MISSOURI.year}`], ['repealed', `${M.KN}`]] },
};
