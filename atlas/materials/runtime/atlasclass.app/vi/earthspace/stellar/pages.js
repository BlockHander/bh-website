// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
// 4.26 × 10⁹ as HTML, and as TeX
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
const pct = (x, n = 2) => `${(100 * x).toFixed(n)}%`;
const S = M.SUN;

export const PAGES = [
  {
    kicker: "Chương 1", title: "Mặt Trời và các ngôi sao", sub: "các ngôi sao tỏa sáng như thế nào, tồn tại bao lâu, và tạo ra những gì",
    body: `
      <p class="lede">Hầu như toàn bộ năng lượng điều khiển thời tiết, đại dương và sự sống của Trái Đất đến từ một ngôi sao. Mặt Trời tỏa sáng vì, sâu trong lõi của nó, các hạt nhân hydro kết hợp thành heli và một phần nhỏ khối lượng của chúng biến thành năng lượng.</p>
      <p>Hình vẽ cắt Mặt Trời ra. <b>Lõi</b> của nó (màu đỏ) là nơi xảy ra phản ứng nhiệt hạch, ở khoảng ${S.core} triệu kelvin. Năng lượng tạo ra ở đó đi một con đường dài và chậm ra ngoài: qua <b>vùng bức xạ</b>, nơi ánh sáng bị hấp thụ và phát lại hết lần này đến lần khác (đường lang thang của photon xanh), rồi lên qua <b>vùng đối lưu</b>, nơi khí nóng trồi lên, nguội đi ở bề mặt và lại chìm xuống.</p>
      <p>Chương này theo dõi năng lượng đó từ lõi đến Trái Đất, rồi mở rộng ra: Mặt Trời có thể tỏa sáng bao lâu, các ngôi sao khác so với nó ra sao, và các ngôi sao tạo ra các nguyên tố hóa học cấu thành hành tinh và con người như thế nào.</p>`,
    cam: { target: [ST.core + 4.6, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'core', look: {}, scene: 'core',
    fig: "Bên trong Mặt Trời",
  },
  {
    kicker: '1.1', title: "Phản ứng nhiệt hạch trong lõi Mặt Trời", sub: "bốn hạt nhân hydro đi vào, một hạt nhân heli và năng lượng đi ra",
    body: `
      <p class="lede">Trong lõi, nhiệt độ và áp suất cao đến mức các hạt nhân hydro (proton) va chạm đủ mạnh để kết hợp. Qua một chuỗi các bước gọi là <b>chuỗi proton–proton</b>, bốn hạt trong số đó trở thành một hạt nhân heli-4, giải phóng năng lượng, hai positron và hai nơtrinô.</p>
      <p>Hạt nhân heli có khối lượng nhỏ hơn một chút so với bốn proton tạo ra nó. Dùng khối lượng nguyên tử,</p>
      <div class="eq">${tex(String.raw`4(${M.MASS.H}) - ${M.MASS.He} = ${M.DM.toFixed(6)}\ \text{u}`)}</div>
      <p>bằng ${pct(M.DM_FRAC)} khối lượng ban đầu. ${tex.inline(String.raw`E = mc^2`)} của Einstein nói rằng khối lượng hụt đó đã biến thành năng lượng: ${M.DM.toFixed(6)} u × ${M.U_MEV} MeV/u = ${F(M.E_MEV)} MeV cho mỗi hạt nhân heli được tạo ra.</p>
      <p><b>Mặt Trời mất bao nhiêu khối lượng?</b> Mặt Trời phát ra <i>L</i> = ${sci(S.L)} watt (jun mỗi giây). Chia cho ${tex.inline(String.raw`c^2`)}, với <i>c</i> = ${sci(M.C, 3)} m/s,</p>
      <div class="eq">${tex(String.raw`\frac{\Delta m}{\Delta t} = \frac{L}{c^2} \approx ${sciT(M.LOSS)}\ \text{kg/s}`)}</div>
      <p>Vậy mỗi giây Mặt Trời biến khoảng ${k(M.LOSS / 1e9)} tỉ kilôgam khối lượng thành năng lượng. Vì chỉ ${pct(M.DM_FRAC)} khối lượng hydro bị mất, nó phải nhiệt hạch khoảng ${sci(M.FUSED, 1)} kg hydro mỗi giây. Dù vậy, Mặt Trời nặng đến mức (${sci(S.M)} kg) điều này gần như không làm nó hao đi.</p>
      <p><b>Thoát ra ngoài.</b> Năng lượng rời lõi dưới dạng ánh sáng năng lượng cao. Trong vùng bức xạ, khí đặc đến mức ánh sáng chỉ đi được một quãng rất ngắn trước khi bị hấp thụ và phát lại theo hướng ngẫu nhiên, nên năng lượng mất hàng nghìn năm để băng qua. Ở ${pct(1 - S.radR, 0)} bán kính ngoài cùng, đối lưu mang năng lượng lên <b>quang quyển</b>, bề mặt nhìn thấy ở khoảng ${k(S.surface)} K.</p>`,
    cam: { target: [ST.core + 8.2, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'fuse', look: {}, scene: 'core',
    fig: "Hydro nhiệt hạch thành heli",
  },
  {
    kicker: '1.2', title: "Ánh sáng Mặt Trời đến Trái Đất", sub: "cùng một năng lượng trải ra trên những mặt cầu ngày càng lớn",
    body: `
      <p class="lede">Mặt Trời gửi năng lượng của nó ra đều theo mọi hướng. Ở khoảng cách <i>d</i>, năng lượng đó được trải ra trên một mặt cầu có diện tích ${tex.inline(String.raw`4\pi d^2`)}, nên năng lượng đến mỗi mét vuông giảm theo ${tex.inline(String.raw`1/d^2`)}: <b>định luật nghịch đảo bình phương</b>.</p>
      <p><b>Hình vẽ.</b> Ánh sáng đi qua một hình vuông ở khoảng cách <i>d</i> bao phủ 4 hình vuông ở 2<i>d</i> và 9 hình vuông ở 3<i>d</i>. Xa gấp đôi, năng lượng trên mỗi mét vuông còn một phần tư; xa gấp ba, còn một phần chín.</p>
      <p>Ở khoảng cách của Trái Đất, 1 đơn vị thiên văn (AU) hay ${sci(M.AU, 3)} m, năng lượng trên mỗi mét vuông hướng về Mặt Trời, với <i>L</i> = ${sci(S.L)} W, là</p>
      <div class="eq">${tex(String.raw`S = \frac{L}{4\pi d^2} \approx ${k(M.SOLAR)}\ \text{W/m}^2`)}</div>
      <p>Đây là <b>hằng số Mặt Trời</b>, đo phía trên khí quyển. Cùng định luật đó cho các hành tinh khác giá trị của chúng:</p>
      <table class="data">
        <tr><th>hành tinh</th><th>khoảng cách (AU)</th><th>ánh sáng Mặt Trời (W/m²)</th></tr>
        ${M.PLANETS.map(([n, d]) => `<tr><td>${n}</td><td>${d}</td><td>${k(M.flux(d))}</td></tr>`).join('')}
      </table>
      <p>Ánh sáng đi qua 1 AU trong ${k(M.LIGHT_S)} giây, khoảng ${F(M.LIGHT_S / 60)} phút: chúng ta thấy Mặt Trời như nó đã có ${F(M.LIGHT_S / 60)} phút trước.</p>
      <p><b>Nó có hằng số không?</b> Gần như vậy. Công suất của Mặt Trời tăng giảm chỉ khoảng ${M.CYCLE.swing}% trong <b>chu kỳ vết đen Mặt Trời</b> khoảng ${M.CYCLE.years} năm, khi bề mặt của nó hoạt động mạnh hơn và yếu hơn. Các vụ bùng nổ Mặt Trời và các hạt của <b>gió Mặt Trời</b> vẫn có thể gây nhiễu vệ tinh, vô tuyến và lưới điện, và tạo ra cực quang.</p>`,
    cam: { target: [ST.flux - 2, 0, 0], az: 30, el: 16, dist: 34 }, lit: 'light', look: {}, scene: 'flux',
    fig: "Định luật nghịch đảo bình phương",
  },
  {
    kicker: '1.3', title: "Tuổi thọ của Mặt Trời", sub: "khoảng 10 tỉ năm hydro, rồi một sao khổng lồ, rồi một sao lùn",
    body: `
      <p class="lede">Cuộc đời một ngôi sao là cuộc đua giữa lực hấp dẫn kéo vào trong và áp suất của khí nóng đẩy ra ngoài. Phản ứng nhiệt hạch giữ lõi đủ nóng để chống lại lực hấp dẫn, chừng nào lõi còn hydro để nhiệt hạch.</p>
      <p><b>Hình vẽ</b> chạy cuộc đời Mặt Trời dọc một đường thời gian:</p>
      <table class="data">
        <tr><th>giai đoạn</th><th>tỉ năm</th></tr>
        ${M.STAGES.map(s => `<tr><td>${s.name}</td><td>${s.t0}–${s.t1}</td></tr>`).join('')}
      </table>
      <p>Mặt Trời hình thành khoảng ${S.age} tỉ năm trước từ một đám mây khí và bụi co sụp, nên nó đã đi qua chút ít dưới một nửa cuộc đời khoảng ${S.life} tỉ năm trên <b>dãy chính</b>. Khi heli tích tụ trong lõi, lõi từ từ co lại và nóng lên, và Mặt Trời sáng dần: Mặt Trời trẻ chỉ phát ra khoảng ${Math.round(M.YOUNG * 100)}% năng lượng so với ngày nay.</p>
      <p>Trong khoảng ${S.life - S.age > 5 ? 'five' : F(S.life - S.age)} tỉ năm nữa, hydro trong lõi sẽ cạn. Lõi sẽ co lại và các lớp ngoài sẽ phình ra thành một <b>sao khổng lồ đỏ</b> có bán kính khoảng ${M.GIANT_R} lần hiện nay, gần quỹ đạo Trái Đất. Khi đó lõi sẽ nhiệt hạch heli thành carbon và oxy trong một thời gian. Cuối cùng các lớp ngoài trôi đi thành một lớp vỏ phát sáng (tinh vân hành tinh), để lại một <b>sao lùn trắng</b>: một lõi khoảng ${M.DWARF.mass} khối lượng Mặt Trời, ${M.DWARF.size}, từ từ nguội đi.</p>
      <p><b>Bằng chứng.</b> Chúng ta không thể quan sát một ngôi sao sống hàng tỉ năm. Thay vào đó các nhà thiên văn quan sát hàng nghìn ngôi sao ở những giai đoạn khác nhau, và đối chiếu chúng với các mô hình xây dựng từ vật lý của khí, lực hấp dẫn và phản ứng nhiệt hạch, kiểm tra theo khối lượng, kích thước, độ sáng của chính Mặt Trời, và các hạt nơtrinô từ lõi của nó.</p>`,
    cam: { target: [ST.life, -0.4, 0], az: 0, el: 8, dist: 36 }, lit: 'star', look: {}, scene: 'life',
    fig: "Cuộc đời Mặt Trời, sơ đồ",
  },
  {
    kicker: '1.4', title: "Các ngôi sao đủ mọi khối lượng", sub: "giản đồ Hertzsprung–Russell",
    body: `
      <p class="lede">Vẽ các ngôi sao theo nhiệt độ bề mặt và độ trưng (tổng công suất, tính theo Mặt Trời) và chúng không phân tán ngẫu nhiên. Hầu hết nằm trên một dải, <b>dãy chính</b>: các ngôi sao đang nhiệt hạch hydro trong lõi. Đồ thị này là <b>giản đồ Hertzsprung–Russell (H-R)</b>.</p>
      <p>Nhiệt độ chạy ngược, nóng ở bên trái, và độ trưng ở trên thang mà mỗi vạch gấp mười lần vạch bên dưới. Phía trên dãy chính là các sao khổng lồ và <b>sao siêu khổng lồ</b>, rất lớn và sáng nhưng lạnh (Betelgeuse); phía dưới là các <b>sao lùn trắng</b>, nóng nhưng rất nhỏ và mờ (Sirius B).</p>
      <p><b>Khối lượng quyết định.</b> Dọc dãy chính, các ngôi sao khối lượng lớn hơn thì nóng hơn và có độ trưng lớn hơn nhiều. Một quy tắc kinh nghiệm là ${tex.inline(String.raw`L \approx M^{${M.MS.exp}}`)} (tính theo Mặt Trời). Tuổi thọ của một ngôi sao là nhiên liệu của nó (∝ <i>M</i>) chia cho tốc độ nó đốt (∝ <i>L</i>):</p>
      <div class="eq">${tex(String.raw`t \approx ${M.MS.lifeSun}\ \text{Gyr} \times \frac{M}{L} = ${M.MS.lifeSun}\ \text{Gyr} \times M^{-2.5}`)}</div>
      <p>(Gyr: một tỉ năm.)</p>
      <table class="data">
        <tr><th>khối lượng (Mặt Trời)</th><th>độ trưng (Mặt Trời)</th><th>tuổi thọ</th></tr>
        ${M.LIFE_EX.map(r => `<tr><td>${r.m}</td><td>${r.L < 10 ? F(r.L, 2) : k(r.L)}</td><td>${r.t >= 1 ? `${F(r.t)} tỉ năm` : `${k(r.t * 1000)} triệu năm`}</td></tr>`).join('')}
      </table>
      <p>Một ngôi sao có khối lượng gấp 10 lần Mặt Trời cháy sáng gấp khoảng ${k(M.lum(10))} lần và chỉ tồn tại khoảng ${k(M.msLife(10) * 1000)} triệu năm. Những sao lùn đỏ nhỏ nhất sẽ tỏa sáng lâu hơn nhiều so với tuổi của vũ trụ cho đến nay.</p>
      <p><b>Cách chúng kết thúc</b> cũng phụ thuộc vào khối lượng. Các ngôi sao như Mặt Trời trở thành sao lùn trắng. Các ngôi sao trên khoảng ${M.SN_MIN} khối lượng Mặt Trời kết thúc bằng một <b>siêu tân tinh</b>, để lại một sao nơtron hoặc một lỗ đen.</p>`,
    cam: { target: [ST.hr, 0.2, 0], az: 0, el: 4, dist: 34 }, lit: 'probe', look: {}, scene: 'hr',
    fig: "Giản đồ H-R",
  },
  {
    kicker: '1.5', title: "Các nguyên tố đến từ đâu", sub: "được tạo ra trong Vụ Nổ Lớn, trong các ngôi sao và trong các vụ nổ của chúng",
    body: `
      <p class="lede">Vụ Nổ Lớn gần như chỉ tạo ra hydro và heli, cùng một lượng vết liti. Hầu như mọi nguyên tố khác, carbon trong bạn, oxy bạn hít thở, sắt trong máu bạn, được tạo ra sau đó bên trong các ngôi sao: <b>tổng hợp hạt nhân trong sao</b>.</p>
      <p><b>Từ heli đến carbon.</b> Khi lõi của một ngôi sao cạn hydro, nó co lại và nóng lên cho đến khi heli có thể nhiệt hạch. Ba hạt nhân heli-4 (hạt alpha) kết hợp thành carbon-12, <b>quá trình ba alpha</b> trong hình:</p>
      <div class="eq">${tex(String.raw`3(${M.MASS.He}) - ${M.C12} = ${M.DM3.toFixed(6)}\ \text{u}`)}</div>
      <p>Khối lượng đó trở thành ${M.E3_MEV.toFixed(2)} MeV năng lượng. Thêm một hạt nhân heli nữa vào carbon tạo ra oxy.</p>
      <p><b>Các lớp vỏ.</b> Một ngôi sao có khối lượng hơn khoảng ${M.SN_MIN} lần Mặt Trời đi xa hơn. Mỗi lần một nhiên liệu cạn, lõi co lại, nóng lên và bắt đầu nhiệt hạch tro của giai đoạn trước, trong khi các nhiên liệu trước đó tiếp tục cháy trong các lớp vỏ quanh nó, như các lớp của củ hành: hydro, heli, carbon, oxy và neon, silic, và ở trung tâm là sắt.</p>
      <p><b>Vì sao sắt là điểm kết thúc.</b> Hạt nhân sắt và niken liên kết chặt nhất trong tất cả (khoảng ${M.BIND.Fe56} MeV trên mỗi nucleon với sắt-56). Nhiệt hạch các hạt nhân nhẹ hơn hướng về chúng giải phóng năng lượng; nhiệt hạch sắt thành bất cứ thứ gì nặng hơn phải thu năng lượng vào. Không còn năng lượng để đỡ nó, một lõi sắt khoảng ${M.CHANDRA} khối lượng Mặt Trời sụp đổ trong chưa đầy một giây và ngôi sao nổ thành một <b>siêu tân tinh</b>.</p>
      <p><b>Nặng hơn sắt.</b> Các nguyên tố vượt qua sắt hình thành khi hạt nhân bắt nơtron: chậm trong các sao khổng lồ (quá trình s), và nhanh trong siêu tân tinh và trong va chạm của các sao nơtron (quá trình r), nguồn của phần lớn vàng, bạch kim và urani trên Trái Đất. Các vụ nổ và gió sao phát tán tất cả vào không gian, nơi nó được gom vào các ngôi sao và hành tinh mới.</p>
      <p><b>Bằng chứng</b> nằm trong ánh sáng sao: mỗi nguyên tố hấp thụ và phát ra một tập bước sóng riêng, nên <b>quang phổ</b> của một ngôi sao cho thấy nó được tạo nên từ gì. Các ngôi sao già có ít nguyên tố nặng hơn các ngôi sao trẻ như Mặt Trời, vốn hình thành từ khí đã được các thế hệ trước làm giàu.</p>`,
    cam: { target: [ST.nucleo + 4.8, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'alpha', look: {}, scene: 'nucleo',
    fig: "Các lớp vỏ của một ngôi sao khối lượng lớn",
  },
];

export const PLATES = {
  // 1.1
  core: { text: "Lõi của Mặt Trời, kéo dài đến khoảng một phần tư bán kính. Chỉ ở đây nó mới đủ nóng và đặc để hydro nhiệt hạch.", facts: () => [['temperature', `${S.core} triệu K`], ["khối lượng thành năng lượng", `${sci(M.LOSS)} kg/s`]] },
  radiate: { text: "Vùng bức xạ. Năng lượng di chuyển ra ngoài dưới dạng ánh sáng, bị hấp thụ và phát lại theo các hướng ngẫu nhiên, nên mất hàng nghìn năm để băng qua.", facts: () => [['extent', `${S.coreR}–${S.radR} bán kính`]] },
  convect: { text: "Vùng đối lưu. Khí được nung từ bên dưới trồi lên, nhường nhiệt ở bề mặt và lại chìm xuống, trong các ô hiện trên bề mặt thành các hạt granule.", facts: () => [['surface', `${k(S.surface)} K`]] },
  photon: { text: "Đường đi của một photon, vẽ ngắn hơn nhiều so với thực tế: một bước đi ngẫu nhiên ra khỏi lõi, rồi được đối lưu đưa lên, rồi 8 phút đến Trái Đất.", facts: () => [["Từ Mặt Trời đến Trái Đất", `${F(M.LIGHT_S / 60)} minutes`]] },
  fuse: { text: "Phản ứng tổng của chuỗi proton–proton: bốn proton thành một hạt nhân heli-4 (hai proton, hai nơtron), và khối lượng hụt được giải phóng thành năng lượng.", facts: () => [["khối lượng hao hụt", pct(M.DM_FRAC)], ["năng lượng cho mỗi He", `${F(M.E_MEV)} MeV`]] },
  // 1.2
  sunball: { text: "Mặt Trời bức xạ đều theo mọi hướng, nên tổng công suất của nó được trải ra trên một mặt cầu quanh nó.", facts: () => [['luminosity', `${sci(S.L)} W`]] },
  squares: { text: "Cùng một ánh sáng đi qua 1 hình vuông ở d, 4 ở 2d và 9 ở 3d: năng lượng trên mỗi hình vuông giảm theo 1/d².", facts: () => [["tại 2d", '1/4'], ["tại 3d", '1/9']] },
  light: { text: "Ánh sáng giữ nguyên năng lượng khi truyền đi; nó chỉ lan ra trên một diện tích lớn hơn.", facts: () => [["tại Trái Đất", `${k(M.SOLAR)} W/m²`]] },
  // 1.3
  timeline: { text: "Cuộc đời Mặt Trời tính bằng tỉ năm, từ một đám mây co sụp đến một sao lùn trắng đang nguội.", facts: () => [["tuổi hiện nay", `${S.age} tỉ năm`]] },
  proto: { text: "Một tiền sao: một đám mây khí và bụi co sụp dưới lực hấp dẫn, nóng lên khi co lại, cho đến khi lõi của nó đạt hàng triệu kelvin và phản ứng nhiệt hạch bắt đầu.", facts: () => [] },
  main: { text: "Dãy chính: hydro nhiệt hạch đều đặn trong lõi. Đây là phần lớn cuộc đời của một ngôi sao.", facts: () => [['length', `khoảng ${S.life} tỉ năm`]] },
  giant: { text: "Một sao khổng lồ đỏ: khi hydro trong lõi hết, lõi co lại và các lớp ngoài phình ra và nguội đi.", facts: () => [['radius', `khoảng ${M.GIANT_R} × hiện nay`]] },
  dwarf: { text: "Một sao lùn trắng: lõi còn lại, không còn nhiệt hạch, chỉ phát sáng nhờ nhiệt tích trữ.", facts: () => [['mass', `khoảng ${M.DWARF.mass} Mặt Trời`]] },
  today: { text: "Vị trí hiện tại của Mặt Trời.", facts: () => [['age', `${S.age} tỉ năm`]] },
  star: { text: "Kích thước Mặt Trời trong suốt cuộc đời, sơ đồ: sao khổng lồ đỏ được vẽ nhỏ hơn nhiều so với thực tế.", facts: () => [] },
  // 1.4
  mainseq: { text: "Các ngôi sao nhiệt hạch hydro trong lõi nằm dọc dải này, từ các sao lùn đỏ lạnh và mờ (phía dưới bên phải) đến các sao xanh nóng và sáng (phía trên bên trái).", facts: () => [["quy tắc kinh nghiệm", "L ≈ M^3.5"]] },
  stars: { text: "Sáu ngôi sao thật, với giá trị danh mục đã làm tròn.", facts: () => M.STARS.map(s => [s.name, `${k(s.T)} K, ${s.L < 1 ? s.L : k(s.L)} L☉`]) },
  probe: { text: "Một ngôi sao dãy chính có khối lượng như đã cho: sao nặng hơn thì nóng hơn, sáng hơn nhiều và sống ngắn hơn nhiều.", facts: s => { const m = M.hrM(s.c); return [['mass', `${F(m, 2)} Mặt Trời`], ['luminosity', `${m < 2 ? F(M.lum(m), 2) : k(M.lum(m))} Mặt Trời`], ['lifetime', `${F(M.msLife(m), M.msLife(m) < 1 ? 3 : 1)} tỉ năm`]]; } },
  // 1.5
  ...Object.fromEntries(M.SHELLS.map(s => [s.key, { text: `Lớp vỏ ${s.name}, ${s.key === 'sFe' ? "lõi" : 'fusing'}: ${s.fuses}.`, facts: () => [['element', s.el]] }])),
  alpha: { text: "Ba hạt nhân heli-4 tạo thành một hạt nhân carbon-12; khối lượng hụt được giải phóng thành năng lượng.", facts: () => [["khối lượng hao hụt", `${M.DM3.toFixed(6)} u`], ['energy', `${M.E3_MEV.toFixed(2)} MeV`]] },
};
