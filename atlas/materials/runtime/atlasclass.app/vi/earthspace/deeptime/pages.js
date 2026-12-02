// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const A = Object.fromEntries(M.AGES.map(a => [a.key, a]));
const EV = Object.fromEntries(M.EVENTS);

export const PAGES = [
  {
    kicker: "Chương 4", title: "Lịch sử Trái Đất", sub: "đọc tuổi của đá, và 4.5 tỉ năm thay đổi",
    body: `
      <p class="lede">Trái Đất khoảng ${M.EARTH_AGE} tỉ năm tuổi. Không ai ở đó để thấy nó hình thành, vậy làm sao ta biết? Đá giữ thời gian: một số nguyên tử bị khóa bên trong chúng phân rã với tốc độ đều đặn, đã biết, như cát chảy trong đồng hồ cát.</p>
      <p>Hình vẽ cho thấy chiếc đồng hồ đó. Một khay chứa 100 nguyên tử “mẹ” phóng xạ (màu đỏ). Mỗi nguyên tử phân rã thành một nguyên tử “con” (màu xanh) vào một thời điểm ngẫu nhiên, nhưng trung bình một nửa số đó mất đi sau một <b>chu kỳ bán rã</b>, một nửa số còn lại mất đi sau chu kỳ tiếp theo, và cứ thế. Đếm các nguyên tử mẹ và con trong một hòn đá, bạn có thể đọc được nó hình thành cách đây bao lâu.</p>
      <p>Chương này dùng chiếc đồng hồ đó để định tuổi Trái Đất và hệ Mặt Trời, để cho thấy đáy đại dương thì trẻ trong khi một số phần của các lục địa lại rất cổ, để trình bày thang thời gian địa chất, và để lần theo cách sự sống và hành tinh đã làm thay đổi lẫn nhau.</p>`,
    cam: { target: [ST.decay - 0.6, -0.6, 0], az: 0, el: 22, dist: 36 }, lit: 'parent', look: {}, scene: 'decay',
    fig: "Các nguyên tử đang phân rã",
  },
  {
    kicker: '4.1', title: "Định tuổi bằng phóng xạ", sub: "phân rã phóng xạ như một chiếc đồng hồ",
    body: `
      <p class="lede">Một đồng vị <b>mẹ</b> phóng xạ phân rã thành một đồng vị <b>con</b> bền. Không ai có thể nói khi nào một nguyên tử đơn lẻ sẽ phân rã, nhưng một số lượng lớn chúng phân rã với tốc độ đều đặn, dự đoán được, do <b>chu kỳ bán rã</b> quyết định: thời gian để một nửa số nguyên tử mẹ phân rã. Nhiệt, áp suất và hóa học không làm nó thay đổi.</p>
      <table class="data">
        <tr><th>mẹ</th><th>con</th><th>chu kỳ bán rã</th></tr>
        ${M.ISOTOPES.map(([p, d, t, u]) => `<tr><td>${p}</td><td>${d}</td><td>${t.toLocaleString('en-US')} ${u}</td></tr>`).join('')}
      </table>
      <p>Sau <i>n</i> chu kỳ bán rã, phần nguyên tử mẹ còn lại là ${tex.inline(String.raw`(1/2)^n`)}: một nửa, một phần tư, một phần tám. <b>Hình vẽ</b> chạy ${M.DECAY.halves} chu kỳ bán rã trên ${M.DECAY.n} nguyên tử; các số đếm dao động quanh đường cong mượt vì mỗi nguyên tử phân rã ngẫu nhiên.</p>
      <p><b>Đọc đồng hồ.</b> Khi một khoáng vật kết tinh, nó giữ lại các nguyên tử mẹ nhưng (với những khoáng vật phù hợp) không có nguyên tử con. Từ đó trở đi, mọi nguyên tử con trong nó từng là nguyên tử mẹ. Nếu một hòn đá có 3 nguyên tử con cho mỗi nguyên tử mẹ, thì còn lại một phần tư lượng mẹ ban đầu: ${tex.inline(String.raw`(1/2)^2`)}, nên đã trôi qua ${EX1n()} chu kỳ bán rã. Một cách tổng quát</p>
      <div class="eq">${tex(String.raw`t = T_{1/2} \times \log_2\!\left(1 + \frac{D}{P}\right)`)}</div>
      <p><b>Ví dụ</b> (giả định). Một tinh thể zircon có 1 nguyên tử chì-206 cho mỗi 7 nguyên tử urani-238: ${tex.inline(String.raw`t = ${M.EX2.T} \times \log_2(8/7) \approx ${F(M.EX2_AGE, 2)}`)} tỉ năm.</p>
      <p>Mỗi đồng vị phù hợp với một khoảng tuổi: urani cho những đá cổ nhất, kali–argon cho các lớp núi lửa, và carbon-14 cho các vật từng sống có tuổi đến khoảng 50,000 năm. Các nhà địa chất đối chiếu phương pháp này với phương pháp khác và với thứ tự của các lớp đá.</p>`,
    cam: { target: [ST.decay - 0.6, -0.6, 0], az: 0, el: 22, dist: 36 }, lit: 'halving', look: {}, scene: 'decay',
    fig: "Chu kỳ bán rã",
  },
  {
    kicker: '4.2', title: "Tuổi của Trái Đất", sub: "được định tuổi từ thiên thạch, Mặt Trăng và các tinh thể cổ",
    body: `
      <p class="lede">Bề mặt Trái Đất không ngừng được tạo lại, nên không có hòn đá nào còn sót lại từ lúc nó ra đời. Tuổi của nó đến từ phần còn lại của hệ Mặt Trời, hình thành cùng lúc, và từ những mảnh cổ nhất của Trái Đất còn lại.</p>
      <p><b>Hình vẽ</b> cho thấy vật được định tuổi cổ nhất ở mỗi nơi (tính theo tỉ năm):</p>
      <table class="data">
        ${M.AGES.map(a => `<tr><td>${a.what}</td><td>${a.age}</td></tr>`).join('')}
      </table>
      <p><b>Thiên thạch</b> là đống đá vụn còn sót lại từ lúc hệ Mặt Trời ra đời, chưa bao giờ bị nóng chảy hay tái chế. Những hạt cổ nhất của chúng có tuổi ${A.cai.age} tỉ năm, và các đồng vị chì trong thiên thạch và trong đá Trái Đất cho ra tuổi Trái Đất: ${M.EARTH_AGE} ± ${M.EARTH_ERR} tỉ năm. Clair Patterson là người đầu tiên tìm được con số này vào năm 1956.</p>
      <p><b>Mặt Trăng và Sao Hỏa</b> không có kiến tạo mảng và Mặt Trăng không có thời tiết, nên bề mặt của chúng giữ lại đá cổ và các miệng hố từ hệ Mặt Trời sơ khai, khi các vụ va chạm phổ biến hơn nhiều. Các mẫu Apollo đạt tới ${A.moon.age} tỉ năm.</p>
      <p><b>Trên Trái Đất</b>, hòn đá cổ nhất, gneiss Acasta, có tuổi ${A.acasta.age} tỉ năm, nhưng các tinh thể zircon nhỏ xíu trong đá trẻ hơn ở Úc có tuổi ${A.zircon.age} tỉ năm. Hóa học của chúng gợi ý rằng nước lỏng đã tồn tại từ khi đó.</p>
      <p><b>Vì sao rất ít phần của Trái Đất cổ như vậy:</b> kiến tạo mảng đưa đáy đại dương xuống lớp phủ, còn phong hóa và xói mòn nghiền đá nhỏ ra rồi tạo lại, nên phần lớn bề mặt Trái Đất trẻ hơn hành tinh rất nhiều. Đáy đại dương không bao giờ cổ hơn khoảng ${M.OLDEST_FLOOR} triệu năm (trang 4.3).</p>`,
    cam: { target: [ST.age, 0.4, 0], az: 0, el: 6, dist: 34 }, lit: 'earth', look: {}, scene: 'age',
    fig: "Những vật cổ nhất, được định tuổi",
  },
  {
    kicker: '4.3', title: "Đáy đại dương trẻ, lục địa già", sub: "tuổi của đá như bằng chứng cho kiến tạo mảng",
    body: `
      <p class="lede">Định tuổi đá trên khắp thế giới cho thấy một quy luật. Đáy đại dương trẻ nhất ở các sống núi giữa đại dương và già dần đều đặn, như nhau ở cả hai phía, về phía các lục địa. Không nơi nào nó cổ hơn khoảng ${M.OLDEST_FLOOR} triệu năm. Tuy nhiên, các lục địa chứa những hòn đá có tuổi đến 4 tỉ năm.</p>
      <p><b>Hình vẽ.</b> Lớp vỏ mới hình thành tại sống núi (màu đỏ) và được đưa ra xa về hai phía, như hai băng chuyền. Tuổi của một lõi khoan tăng theo khoảng cách của nó tới sống núi. Với tốc độ tách giãn ${M.FLOOR.halfRate} cm mỗi năm ở mỗi phía (giả định),</p>
      <div class="eq">${tex(String.raw`t = \frac{d}{v} = \frac{${k(M.EDGE_KM)}\ \text{km} \times 10^5\ \text{cm/km}}{${M.FLOOR.halfRate}\ \text{cm/yr}} \approx ${F(M.EDGE_AGE)}\ \text{million years}`)}</div>
      <p>cho lớp vỏ cách sống núi ${k(M.EDGE_KM)} km. Tuổi tăng đều theo khoảng cách nghĩa là đáy biển đã tách giãn với tốc độ ổn định.</p>
      <p><b>Vì sao có sự khác biệt?</b> Vỏ đại dương là bazan đặc. Nơi nó gặp một mảng khác, nó chìm trở lại vào lớp phủ tại đới hút chìm, nên đáy đại dương cũ luôn bị hủy đi. Vỏ lục địa dày hơn và nhẹ hơn, quá nổi để chìm, nên nó tồn tại, và những mảnh vỏ rất cổ (các craton) nằm ở trung tâm các lục địa.</p>
      <p>Cùng với các dải từ phản chiếu nhau ở mỗi bên sống núi, và lớp trầm tích dày lên khi ra xa chúng, những tuổi này là bằng chứng then chốt cho kiến tạo mảng vào những năm 1960 (chương 5).</p>`,
    cam: { target: [ST.seafloor + 0.8, 0, 0], az: 14, el: 16, dist: 33 }, lit: 'drill', look: {}, scene: 'seafloor',
    fig: "Đáy đại dương già đi khi xa khỏi sống núi",
  },
  {
    kicker: '4.4', title: "Thời gian địa chất", sub: "thang thời gian địa chất trên một chiếc đồng hồ 24 giờ",
    body: `
      <p class="lede">Các nhà địa chất chia lịch sử Trái Đất thành các <b>liên đại</b>, rồi đại, kỷ và thế, phần lớn được đánh dấu bằng những thay đổi trong đá và các hóa thạch trong đó, và được định tuổi bằng phương pháp phóng xạ.</p>
      <table class="data">
        <tr><th>liên đại</th><th>tỉ năm trước</th></tr>
        ${M.EONS.map(e => `<tr><td>${e.name}</td><td>${e.from}–${e.to}</td></tr>`).join('')}
      </table>
      <p><b>Hình vẽ</b> nén toàn bộ ${M.EARTH_AGE} tỉ năm vào một ngày, nên mỗi giờ là khoảng ${k(M.MYR_PER_HOUR)} triệu năm:</p>
      <table class="data">
        <tr><th>sự kiện</th><th>thời điểm trên đồng hồ</th></tr>
        ${M.EVENTS.slice(1).map(([n, ga]) => `<tr><td>${n}</td><td>${M.hm(M.clockH(ga))}</td></tr>`).join('')}
      </table>
      <p>Trong phần lớn ngày, sự sống chỉ là các tế bào đơn lẻ. Động vật chỉ xuất hiện vào khoảng 9 giờ tối, khủng long tuyệt chủng khoảng ${Math.round(60 * (24 - M.clockH(EV['dinosaurs die out'])))} phút trước nửa đêm, và loài của chúng ta xuất hiện trong ${F(M.HUMAN_S)} giây cuối cùng.</p>
      <p>Liên đại Phanerozoic (“sự sống nhìn thấy được”) bị chia cắt bởi các cuộc tuyệt chủng hàng loạt, như cuộc tuyệt chủng cuối kỷ Permi, ${EV['end-Permian extinction'] * 1000} triệu năm trước, khi phần lớn các loài ở biển chết hết, và vụ va chạm của tiểu hành tinh ${EV['dinosaurs die out'] * 1000} triệu năm trước đã chấm dứt khủng long.</p>`,
    cam: { target: [ST.clock, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'hand', look: {}, scene: 'clock',
    fig: "Lịch sử Trái Đất trong một ngày",
  },
  {
    kicker: '4.5', title: "Sự sống và Trái Đất cùng thay đổi", sub: "sinh vật đã tạo lại không khí, đại dương và đất liền như thế nào",
    body: `
      <p class="lede">Sự sống không chỉ thích nghi với Trái Đất; nó còn làm Trái Đất thay đổi, và những thay đổi đó định hình điều đến sau. Các nhà địa chất gọi đây là <b>đồng tiến hóa</b> của các hệ thống Trái Đất và sự sống.</p>
      <p><b>Oxy.</b> Không khí của Trái Đất sơ khai gần như không có oxy tự do. Vi khuẩn lam, những tế bào đơn quang hợp, đã thải oxy ít nhất từ ${M.GOE[0]} tỉ năm trước, và các thảm nhiều lớp của chúng để lại hóa thạch gọi là <b>stromatolite</b>, một số có tuổi khoảng ${M.STROMATOLITE} tỉ năm. Lúc đầu oxy bị dùng hết để làm gỉ sắt hòa tan, lắng xuống thành các <b>thành tạo sắt dải</b>. Khoảng từ ${M.GOE[0]} đến ${M.GOE[1]} tỉ năm trước, oxy bắt đầu tích tụ trong không khí: <b>Sự kiện Oxy hóa Lớn</b>. <b>Hình vẽ</b> lần theo sự tăng này (sơ đồ: mức chính xác còn được tranh luận); ngày nay không khí chứa ${M.O2_NOW}% oxy.</p>
      <p><b>Điều xảy ra tiếp theo.</b> Oxy cho phép ozone hình thành ở trên cao trong khí quyển, che chắn bề mặt khỏi tia cực tím; nó làm cho các tế bào tiêu tốn nhiều năng lượng của động vật trở nên khả thi, và chúng đa dạng hóa nhanh chóng trong vụ bùng nổ kỷ Cambri khoảng ${EV['Cambrian explosion'] * 1000} triệu năm trước.</p>
      <p><b>Thực vật trên cạn</b>, từ khoảng ${EV['plants on land'] * 1000} triệu năm trước, đã làm thay đổi chính đất liền: rễ cây làm vỡ đá thành <b>đất</b>, làm chậm xói mòn và thay đổi cách sông chảy, còn sự lan rộng của rừng hút carbon dioxide ra khỏi không khí, làm khí hậu mát đi. Phần còn lại bị chôn vùi của chúng trở thành than đá.</p>
      <p>Phản hồi ngày nay chạy theo cả hai chiều: các rạn đá vôi do san hô xây nên, carbon lưu trữ trong đất và oxy chúng ta thở đều do sự sống tạo ra, và đến lượt mình, những thay đổi của khí hậu và hóa học đại dương quyết định sinh vật nào phát triển mạnh.</p>`,
    cam: { target: [ST.oxygen, -0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'o2', look: {}, scene: 'oxygen',
    fig: "Oxy trong không khí qua thời gian",
  },
];
function EX1n() { return Math.round(Math.log2(1 + M.EX1.dp)); }

export const PLATES = {
  // 4.1
  tray: { text: "Một trăm nguyên tử của một đồng vị phóng xạ. Hình chạy qua bốn chu kỳ bán rã, rồi bắt đầu lại.", facts: s => { const n = M.halvesAt(s.c); return [['half-lives', F(n, 2)], ["nguyên tử mẹ còn lại", `${M.parentsAt(n)}`]]; } },
  parent: { text: "Nguyên tử mẹ: các hạt nhân không bền sẽ phân rã. Mỗi nguyên tử có cùng xác suất phân rã tại bất kỳ khoảnh khắc nào.", facts: s => [['left', `${M.parentsAt(M.halvesAt(s.c))} of ${M.DECAY.n}`]] },
  daughter: { text: "Nguyên tử con: sản phẩm bền. Trong một hòn đá kín, chúng tích lại khi nguyên tử mẹ biến mất.", facts: s => [['made', `${M.DECAY.n - M.parentsAt(M.halvesAt(s.c))}`]] },
  halving: { text: "Phần nguyên tử mẹ còn lại giảm một nửa sau mỗi chu kỳ bán rã: (1/2)ⁿ.", facts: () => [['1', '50%'], ['2', '25%'], ['3', '12.5%'], ['4', '6.25%']].map(([n, p]) => [`after ${n}`, p]) },
  // 4.2
  ...Object.fromEntries(M.AGES.map(a => [a.key, { text: `${a.what[0].toUpperCase() + a.what.slice(1)}.`, facts: () => [['age', `${a.age} tỉ năm`], ['from', a.where]] }])),
  // 4.3
  crust: { text: "Vỏ đại dương, được đưa ra xa sống núi về cả hai phía. Các dải là những bước tuổi bằng nhau.", facts: () => [['spreading', `${M.FLOOR.halfRate} cm/năm mỗi phía`]] },
  ridge: { text: "Một sống núi giữa đại dương, nơi vỏ mới hình thành: đáy đại dương trẻ nhất.", facts: () => [['age', '0']] },
  sea: { text: "Đại dương ở phía trên. Vỏ cũ hơn đã nguội và co lại, nên biển sâu hơn trên đó.", facts: () => [] },
  cont: { text: "Vỏ lục địa: granit dày và nhẹ, nổi cao và chống lại sự hút chìm.", facts: () => [["đá cổ nhất", `${A.acasta.age} tỉ năm`]] },
  drill: { text: "Một lõi khoan từ đáy biển. Lớp bazan ở đáy của nó cho biết tuổi của lớp vỏ.", facts: s => { const km = M.probeKm(s.c); return [["từ sống núi", `${k(km)} km`], ['age', `${F(M.ageAt(km))} triệu năm`]]; } },
  // 4.4
  ...Object.fromEntries(M.EONS.map(e => [e.key, { text: `Liên đại ${e.name}.`, facts: () => [['from', `${e.from} tỉ năm trước`], ['to', `${e.to || 'today'}${e.to ? " tỉ năm trước" : ''}`], ["trên đồng hồ", `${M.hm(M.clockH(e.from))} to ${M.hm(M.clockH(e.to))}`]] }])),
  events: { text: "Những cột mốc của lịch sử Trái Đất, đặt theo tuổi của chúng.", facts: () => M.EVENTS.slice(1).map(([n, ga]) => [n, M.hm(M.clockH(ga))]) },
  hand: { text: "Kim quét từ lúc Trái Đất hình thành vào nửa đêm đến hiện nay vào nửa đêm kế tiếp.", facts: s => { const h = M.clockNow(s.c); return [['time', M.hm(h)], ["tỉ năm trước", F(M.EARTH_AGE * (1 - h / 24), 2)]]; } },
  // 4.5
  o2: { text: "Oxy trong khí quyển, tính theo tỉ lệ so với mức 20.95% hiện nay. Một sơ đồ: các bản tái dựng đã công bố không thống nhất, đặc biệt giữa 2 và 0.6 tỉ năm trước.", facts: s => { const g = M.oxyGa(s.c); return [["tỉ năm trước", F(g, 2)], ['oxygen', `${Math.round(100 * M.o2At(g))}% so với hiện nay`]]; } },
  goe: { text: "Sự kiện Oxy hóa Lớn: oxy do vi khuẩn lam tạo ra cuối cùng đã vượt quá lượng mà đá và sắt hòa tan có thể hấp thụ.", facts: () => [['when', `${M.GOE[0]}–${M.GOE[1]} tỉ năm trước`]] },
  life: { text: "Những cột mốc trong lịch sử sự sống đã làm thay đổi hành tinh.", facts: () => [['stromatolites', `${M.STROMATOLITE} tỉ năm trước`], ['plants on land', `${EV['plants on land'] * 1000} triệu năm trước`]] },
};
