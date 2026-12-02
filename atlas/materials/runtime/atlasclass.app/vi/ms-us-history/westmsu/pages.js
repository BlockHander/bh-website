// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const k = n => n.toLocaleString('en-US');
const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const MAP = { target: NP(-97, 38), az: 0, el: 58, dist: 78 };

export const PAGES = [
  {
    kicker: "Chương 7", title: "Mở rộng về phía Tây và cải cách", sub: '1820–1860',
    body: `
      <p class="lede">Giữa năm 1783 và 1853, Hoa Kỳ mở rộng từ Đại Tây Dương đến Thái Bình Dương.</p>
      <p>Hãy xem bản đồ: mỗi mảnh đất mới nổi lên màu đỏ khi được thêm vào, rồi nhập với phần còn lại thành màu xanh.</p>
      <table class="data"><tr><th>năm</th><th>vùng đất</th><th>cách có được</th></tr>${M.ACQ.map(([, n, y, h]) => row(y, n, h)).join('')}</table>
      <p>Sự mở rộng này phải trả giá: các quốc gia bản địa bị buộc rời khỏi đất của mình, và một cuộc chiến đã diễn ra với Mexico. Cùng lúc đó, người Mỹ xây kênh đào, nhà máy và đường sắt, và những nhà cải cách làm việc để thay đổi chính xã hội Mỹ.</p>`,
    cam: MAP, lit: 'louisiana', look: {}, scene: 'grow',
    fig: "Hoa Kỳ mở rộng, 1783–1853",
  },
  {
    kicker: '7.1', title: "Jackson và việc di dời người da đỏ", sub: "Con đường Nước mắt",
    body: `
      <p class="lede">Andrew Jackson, đắc cử năm 1828, là tổng thống đầu tiên đến từ miền Tây, một người hùng đối với những nông dân và công nhân da trắng bình thường. Đối với các quốc gia người Mỹ bản địa ở Đông Nam, ông là một tai họa.</p>
      <p>Người Cherokee, Creek, Choctaw, Chickasaw và Seminole nắm giữ vùng đất mà dân định cư và chủ đồn điền bông muốn có. Người Cherokee có chữ viết, một tờ báo và một bản hiến pháp, và họ tìm đến tòa án. Trong vụ <b>Worcester v. Georgia</b> (${M.REMOVAL.worcester}), Tòa án Tối cao phán quyết rằng luật của Georgia không có hiệu lực trong Quốc gia Cherokee. Jackson không thi hành phán quyết đó.</p>
      <p><b>Đạo luật Di dời người da đỏ</b> (${M.REMOVAL.act}) cho phép tổng thống đổi đất ở miền Tây lấy quê hương của các quốc gia này. Năm ${M.REMOVAL.trail}, binh lính buộc khoảng ${k(M.REMOVAL.removed)} người Cherokee rời nhà vào các trại rồi đi về phía tây đến <b>Lãnh thổ người da đỏ</b>, nay là Oklahoma. Các nhà sử học ước tính khoảng ${k(M.REMOVAL.died)} người chết vì bệnh tật, giá lạnh và đói. Người Cherokee gọi đó là <b>Con đường Nước mắt</b>.</p>`,
    cam: { target: NP(-89, 36), az: 0, el: 58, dist: 46 }, lit: 'trail', look: { trail: 1 }, scene: 'grow',
    fig: "Con đường Nước mắt, 1838–1839",
  },
  {
    kicker: '7.2', title: "Manifest Destiny", sub: "Texas và Oregon",
    body: `
      <p class="lede">Năm 1845, một biên tập viên báo, John O’Sullivan, viết rằng việc Mỹ lan rộng khắp lục địa là “manifest destiny” (vận mệnh hiển nhiên) của nước Mỹ. Nhiều người Mỹ tin điều đó.</p>
      <p><b>Texas.</b> Người Mỹ đã định cư ở Texas thuộc Mexico, nhiều người mang theo những người bị bắt làm nô lệ. Năm ${M.WAR.alamo}, họ nổi dậy; sau khi thua ở Alamo, họ giành độc lập ở San Jacinto. Cộng hòa Texas gia nhập Hoa Kỳ năm 1845.</p>
      <p><b>Oregon.</b> Hàng nghìn gia đình đi bộ trên <b>Đường mòn Oregon</b>, mất khoảng năm tháng đi xe ngựa, để làm nông ở Tây Bắc. Anh và Mỹ từng cùng chia sẻ Vùng Oregon; năm 1846, họ chia nó ở vĩ tuyến 49.</p>
      <p>Với những người tin vào nó, Vận mệnh hiển nhiên nghĩa là truyền bá nền dân chủ. Với người Mexico và các quốc gia bản địa, nó nghĩa là mất đất.</p>`,
    cam: MAP, lit: 'texas', look: { tx: 1, or: 1 }, scene: 'grow',
    fig: "Texas (1845) và Oregon (1846)",
  },
  {
    kicker: '7.3', title: "Chiến tranh với Mexico, và vàng", sub: `${M.WAR.from}–${M.WAR.ca}`,
    body: `
      <p class="lede">Mexico chưa bao giờ chấp nhận nền độc lập của Texas, và hai nước bất đồng về đường biên giới của nó.</p>
      <p>Năm ${M.WAR.from}, sau các cuộc giao tranh dọc sông Rio Grande, Hoa Kỳ tuyên chiến. Quân đội Mỹ chiếm California và New Mexico và chiếm thành phố Mexico. Một số người Mỹ, như Abraham Lincoln khi còn trẻ, phản đối cuộc chiến vì cho rằng nó chỉ là cái cớ để chiếm đất.</p>
      <p>Trong <b>Hiệp ước Guadalupe Hidalgo</b> (${M.WAR.treaty}), Mexico nhường <b>Vùng nhượng đất Mexico</b>: California, Nevada, Utah và một phần của bốn bang khác. Hoa Kỳ trả $${M.WAR.paid} triệu. Tính cả Texas, Mexico mất khoảng một nửa lãnh thổ. Năm 1853, Hoa Kỳ mua một dải đất ở nam Arizona và New Mexico, gọi là <b>Vụ mua Gadsden</b>, với giá $${M.WAR.gadsden} triệu.</p>
      <p>Vài ngày trước hiệp ước, vào ${M.WAR.gold}, người ta tìm thấy vàng ở xưởng cưa Sutter ở California. Trong <b>Cơn sốt vàng</b> năm 1849, hàng chục nghìn người đổ về từ khắp nơi trên thế giới. California trở thành một bang vào năm ${M.WAR.ca}, đặt ra một câu hỏi sẽ xé nát quốc gia: các vùng đất mới có cho phép chế độ nô lệ không?</p>`,
    cam: MAP, lit: 'cession', look: { mc: 1 }, scene: 'grow',
    fig: "Vùng nhượng đất Mexico và Vụ mua Gadsden",
  },
  {
    kicker: '7.4', title: "Kênh đào, nhà máy và đường sắt", sub: "một nền kinh tế thị trường",
    body: `
      <p class="lede">Những cách mới để vận chuyển và làm ra hàng hóa đã thay đổi cách người Mỹ sống và làm việc.</p>
      <p><b>Kênh đào Erie</b> khai trương vào ${M.ERIE.opened}. Nó dài ${M.ERIE.miles} dặm băng qua New York từ sông Hudson đến hồ Erie, lên cao khoảng ${M.ERIE.rise} feet qua ${M.ERIE.locks} âu thuyền, mỗi âu khoảng ${M.perLock().toFixed(1)} feet. Chi phí vận chuyển hàng giữa vùng Ngũ Đại Hồ và thành phố New York giảm mạnh, và New York trở thành hải cảng lớn nhất của quốc gia. Hình cho thấy một âu thuyền hoạt động thế nào: thuyền vào, cửa đóng lại, nước đổ đầy âu, và thuyền nâng lên mực nước tiếp theo.</p>
      <p><b>Nhà máy.</b> Ở Lowell, Massachusetts, các nhà máy dệt thuê những cô gái trẻ từ các gia đình nông dân, gọi là “mill girls” (các cô gái nhà máy), vận hành máy kéo sợi và máy dệt. Ở miền Bắc, nhiều người làm việc hưởng lương hơn.</p>
      <p><b>Đường sắt</b> lan rộng nhanh; đến năm 1860, Hoa Kỳ có khoảng ${k(M.RAIL.miles1860)} dặm đường ray, phần lớn ở miền Bắc.</p>
      <p><b>Người nhập cư</b> lấp đầy những công việc mới, nhiều người trong số đó là người Ireland chạy nạn đói cuối những năm 1840 và người Đức chạy khỏi thời buổi khó khăn và những cuộc cách mạng thất bại.</p>`,
    cam: { target: [ST.canal, 2.0, 0.5], az: 0, el: 16, dist: 50 }, lit: 'boat', look: {}, scene: 'canal',
    fig: "Các âu thuyền trên Kênh đào Erie",
  },
  {
    kicker: '7.5', title: "Thời đại cải cách", sub: "bãi bỏ chế độ nô lệ, quyền của phụ nữ và hơn nữa",
    body: `
      <p class="lede">Một cuộc phục hưng tôn giáo, <b>Đại Thức tỉnh lần thứ hai</b>, dạy rằng con người có thể cải thiện bản thân và xã hội. Nhiều người Mỹ bắt tay sửa những gì họ cho là sai.</p>
      <table class="data"><tr><th>cải cách</th><th>người lãnh đạo và mục tiêu</th></tr>${M.REFORMS.map(([a, b]) => row(a, b)).join('')}</table>
      <p><b>Những người theo chủ nghĩa bãi nô</b> đòi chấm dứt chế độ nô lệ. Năm ${M.LIBERATOR}, William Lloyd Garrison bắt đầu tờ báo của mình, <i>The Liberator</i>. Frederick Douglass, người đã thoát khỏi chế độ nô lệ, trở thành diễn giả mạnh mẽ nhất của nó. Harriet Tubman dẫn những người bị bắt làm nô lệ đến tự do trên Đường sắt Ngầm.</p>
      <p>Những phụ nữ trong phong trào bãi nô nhận ra rằng chính họ cũng không có quyền. Vào ${M.SENECA.dates}, khoảng 300 người họp ở <b>Seneca Falls</b>, New York. Elizabeth Cady Stanton viết một bản <b>Tuyên ngôn Cảm nghĩ</b> theo mẫu Tuyên ngôn Độc lập:</p>
      <blockquote>“${M.SENTIMENTS}.”</blockquote>
      <p>Bản tuyên ngôn đòi quyền cho phụ nữ, kể cả quyền bầu cử. ${M.SIGNERS} người đã ký: ${M.SENECA.women} phụ nữ và ${M.SENECA.men} nam giới, trong đó có Frederick Douglass.</p>`,
    cam: { target: [ST.seneca, 3.2, 0], az: 0, el: 8, dist: 44 }, lit: 'women', look: {}, scene: 'seneca',
    fig: "Tuyên ngôn Cảm nghĩ, 1848",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const acq = ([key, name, year, how]) => [key, { text: `${name} (${year}): ${how}.`, facts: () => [['added', `${year}`]] }];
export const PLATES = {
  land: { text: "Bắc Mỹ như một phù điêu giấy, vẽ với đường ranh giới các bang ngày nay.", facts: s => [['year', `${Math.floor(M.growYear(s.c))}`]] },
  ...Object.fromEntries(M.ACQ.map(acq)),
  territory: { text: "Lãnh thổ người da đỏ, nay là Oklahoma: nơi các quốc gia bị di dời được đưa đến.", facts: () => [] },
  trail: { text: "Con đường Nước mắt: người Cherokee bị buộc đi về phía tây năm 1838–1839.", facts: s => [['removed', `about ${k(M.REMOVAL.removed)}`], ['died', `about ${k(M.REMOVAL.died)}`], ['now', M.stepOfTrail(s.c)]] },
  canal: { text: "Kênh đào Erie, từ sông Hudson đến hồ Erie.", facts: () => [['opened', M.ERIE.opened], ['length', `${M.ERIE.miles} miles`], ['locks', `${M.ERIE.locks}`], ['rise', `khoảng ${M.ERIE.rise} feet`]] },
  locks: { text: "Một âu thuyền: một buồng có cửa ở hai đầu. Nước đổ đầy để nâng thuyền lên, hoặc xả ra để hạ thuyền xuống.", facts: () => [["độ nâng mỗi âu", `khoảng ${M.perLock().toFixed(1)} feet`]] },
  boat: { text: "Một chiếc thuyền kênh, được la hoặc ngựa kéo đi trên đường kéo thuyền.", facts: s => [['lock', `đã vẽ ${Math.min(M.STEPS_DRAWN, Math.floor(M.boatAt(s.c)) + 1)} trên ${M.STEPS_DRAWN}`]] },
  sentiments: { text: "Tuyên ngôn Cảm nghĩ, do Elizabeth Cady Stanton viết là chính.", facts: () => [['signed', M.SENECA.dates]] },
  women: { text: "Những phụ nữ đã ký Tuyên ngôn Cảm nghĩ.", facts: s => [["đã kí đến nay", `${Math.min(M.signedN(s.c), M.SENECA.women)} of ${M.SENECA.women}`]] },
  men: { text: "Những người đàn ông đã ký, được liệt kê riêng, trong đó có Frederick Douglass.", facts: s => [["đã kí đến nay", `${Math.max(0, M.signedN(s.c) - M.SENECA.women)} of ${M.SENECA.men}`]] },
};
