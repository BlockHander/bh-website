// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const S = Object.fromEntries(M.STORES.map(s => [s.key, s]));

export const PAGES = [
  {
    kicker: "Chương 6", title: "Nước, đá và các phản hồi", sub: "nước định hình hành tinh như thế nào, và các hệ thống Trái Đất phản ứng lại ra sao",
    body: `
      <p class="lede">Bề mặt Trái Đất được định hình bởi bốn hệ thống tương tác: đá của <b>thạch quyển</b>, nước của <b>thủy quyển</b>, không khí của <b>khí quyển</b>, và sự sống của <b>sinh quyển</b>. Nước gắn kết chúng lại với nhau.</p>
      <p>Hình vẽ cho thấy một cách nhỏ. Nước thấm vào khe nứt trong đá. Khi đóng băng, nó giãn nở và làm khe nứt rộng ra; nó tan, thấm sâu hơn, rồi đóng băng lần nữa. Qua nhiều mùa đông, <b>sự nêm băng</b> này làm nứt các tảng đá lớn và tạo nên những sườn đá vỡ dưới chân vách đá.</p>
      <p>Chương này bắt đầu với những tính chất làm nước rất khác thường, theo dõi nước khi nó làm vỡ đá, mang trầm tích và luân chuyển giữa đại dương, không khí, băng và mặt đất, và kết thúc bằng các <b>phản hồi</b>: một thay đổi ở một hệ thống có thể khởi động những thay đổi ở các hệ thống khác làm khuếch đại hay làm giảm thay đổi đầu tiên như thế nào.</p>`,
    cam: { target: [ST.frost, 0.3, 0], az: 12, el: 12, dist: 33 }, lit: 'icewedge', look: {}, scene: 'frost',
    fig: "Sự nêm băng",
  },
  {
    kicker: '6.1', title: "Những tính chất khác thường của nước", sub: "vì sao băng nổi và đại dương giữ cho khí hậu ổn định",
    body: `
      <p class="lede">Một phân tử nước có dạng gấp khúc, với đầu oxy hơi âm và các đầu hydro hơi dương, nên các phân tử nước bám vào nhau bằng <b>liên kết hydro</b>. Hầu như mọi hành vi khác thường của nước đều đến từ đó.</p>
      <p><b>Băng nổi.</b> Hầu hết các chất đặc nhất khi ở thể rắn. Nước đặc nhất khi ở thể lỏng tại 4 °C (đường cong). Khi đóng băng, các liên kết hydro khóa các phân tử vào một mạng tinh thể rỗng, và cùng khối lượng đó chiếm thêm khoảng ${pc(M.EXPAND)} không gian. Băng (${M.ICE} g/cm³) nổi với khoảng ${pc(M.SUNK_FRESH)} phần chìm dưới mặt nước ngọt (khoảng ${pc(M.SUNK_SEA)} trong nước biển). Hồ đóng băng từ trên xuống, và lớp băng cách nhiệt cho nước bên dưới, nên sự sống sống sót qua mùa đông.</p>
      <p><b>Nước tích trữ nhiệt.</b> Nhiệt dung riêng của nó là ${M.CP.water} J/(g·°C), gấp khoảng ${F(M.CP_RATIO)} lần của granit (${M.CP.granite}). Cùng một lượng ánh sáng Mặt Trời làm đá nóng lên gấp năm lần so với nước, nên đại dương nóng lên và nguội đi chậm và khí hậu ven biển ôn hòa hơn trong đất liền. Làm tan băng cần ${M.LATENT.melt} J/g và làm bay hơi nước cần ${k(M.LATENT.boil)} J/g; nhiệt đó được giải phóng trở lại khi hơi nước ngưng tụ trong mây, tạo năng lượng cho các cơn bão và chuyển nhiệt từ vùng nhiệt đới về phía hai cực.</p>
      <p><b>Nước hòa tan.</b> Các đầu mang điện của nó kéo ion ra khỏi khoáng vật, đó là lý do sông mang muối hòa tan ra biển, và vì sao nước phong hóa đá hiệu quả đến vậy (trang 6.2).</p>
      <p><b>Nước chảy và có sức căng bề mặt.</b> Nó thấm vào đất và khe nứt nhờ hiện tượng mao dẫn, mang theo trầm tích, và khi đóng băng trong sông băng, nó khoét thung lũng thành hình chữ U.</p>`,
    cam: { target: [ST.water, -0.8, 0], az: 0, el: 4, dist: 39 }, lit: 'peak', look: {}, scene: 'water',
    fig: "Khối lượng riêng của nước và băng nổi",
  },
  {
    kicker: '6.2', title: "Nước làm vỡ đá", sub: "phong hóa, vật lý và hóa học",
    body: `
      <p class="lede"><b>Phong hóa</b> làm đá vỡ vụn ngay tại chỗ. Nước thúc đẩy phần lớn quá trình đó.</p>
      <p><b>Phong hóa vật lý</b> làm đá vỡ thành các mảnh nhỏ hơn mà không thay đổi thành phần của nó. Trong <b>sự nêm băng</b> (hình vẽ), nước đóng băng trong khe nứt và giãn nở khoảng ${pc(M.EXPAND)}; băng đẩy các thành khe ra xa nhau, và mỗi chu kỳ đóng băng–tan chảy làm khe mở thêm một chút. Nó nhanh nhất ở nơi nhiệt độ thường xuyên đi qua 0 °C, trên núi và ở các vùng khí hậu ôn đới lạnh. Nước còn mài mòn đá bằng cách mang các hạt cọ xát vào nó (mài mòn), và rễ cây cũng nêm các khe nứt mở rộng.</p>
      <p><b>Phong hóa hóa học</b> làm thay đổi chính các khoáng vật. Nước mưa hấp thụ carbon dioxide và trở thành một axit yếu, axit carbonic, hòa tan đá vôi:</p>
      <div class="eq">${tex(String.raw`\text{CaCO}_3 + \text{H}_2\text{O} + \text{CO}_2 \rightarrow \text{Ca}^{2+} + 2\,\text{HCO}_3^{-}`)}</div>
      <p>Qua hàng nghìn năm, điều này khoét rỗng nên hang động và hố sụt. Nước cũng biến fenspat, khoáng vật phổ biến nhất trong granit, thành sét, và oxy hòa tan trong nước làm gỉ các khoáng vật chứa sắt thành màu đỏ (oxy hóa).</p>
      <p>Hai loại phong hóa phối hợp với nhau. Phong hóa vật lý làm đá vỡ thành những mảnh nhỏ hơn với diện tích bề mặt lớn hơn, nơi nước có thể tác động hóa học lên nó. Phong hóa hóa học nhanh nhất ở nơi nóng và ẩm, đó là lý do đất vùng nhiệt đới rất dày.</p>`,
    cam: { target: [ST.frost, 0.3, 0], az: 12, el: 12, dist: 33 }, lit: 'wedge', look: {}, scene: 'frost',
    fig: "Sự nêm băng",
  },
  {
    kicker: '6.3', title: "Nước di chuyển và phân loại trầm tích", sub: "xói mòn, lắng đọng và chu trình đá",
    body: `
      <p class="lede"><b>Xói mòn</b> mang vật liệu đã phong hóa đi, nhờ nước, gió, băng và trọng lực. Nước chảy làm phần lớn việc đó, và lượng nó có thể mang phụ thuộc vào tốc độ chảy.</p>
      <table class="data">
        <tr><th>trầm tích</th><th>cỡ hạt (mm)</th><th>cảm giác</th></tr>
        ${M.GRAINS.map(([n, d, f]) => `<tr><td>${n}</td><td>${d}</td><td>${f}</td></tr>`).join('')}
      </table>
      <p><b>Hình vẽ.</b> Một dòng suối nhanh, dốc mang các hạt đủ mọi cỡ. Khi đổ vào hồ, nó chậm lại và thả tải của mình theo thứ tự: sỏi trước, gần cửa suối; rồi cát; bùn xa hơn; và sét mịn nhất chỉ ở nơi nước gần như đứng yên. Sự <b>phân loại</b> này tạo nên các châu thổ và xếp trầm tích thành lớp theo cỡ hạt. Một trận lũ, chảy nhanh hơn, có thể dời những tảng đá vốn nằm yên suốt phần còn lại của năm.</p>
      <p><b>Chu trình đá.</b> Bị chôn dưới nhiều lớp hơn, trầm tích bị nén và gắn kết thành <b>đá trầm tích</b>: cuội kết từ sỏi, sa thạch từ cát, đá phiến sét từ bùn. Nhiệt và áp suất sâu dưới lòng đất có thể biến bất kỳ loại đá nào thành <b>đá biến chất</b> (đá phiến sét thành đá phiến, đá vôi thành đá hoa), và đá nóng chảy rồi nguội lại thành <b>đá mácma</b>, như granit hay bazan. Sự nâng lên đưa tất cả trở lại bề mặt để lại bị phong hóa. Kiến tạo mảng điều khiển nửa sâu của chu trình này và nước điều khiển nửa bề mặt.</p>`,
    cam: { target: [ST.stream, 0.2, 0], az: 8, el: 14, dist: 42 }, lit: 'gravel', look: {}, scene: 'stream',
    fig: "Một dòng suối phân loại tải của nó",
  },
  {
    kicker: '6.4', title: "Chu trình nước", sub: "nước của Trái Đất ở đâu, và nó di chuyển như thế nào",
    body: `
      <p class="lede">Trái Đất có khoảng ${k(M.TOTAL / 1e6)} triệu km³ nước. Hầu hết nằm trong đại dương; chỉ khoảng ${pc(M.FRESH, 1)} là nước ngọt, và phần lớn đó bị đóng băng hoặc nằm dưới lòng đất.</p>
      <table class="data">
        <tr><th>bể chứa</th><th>km³</th><th>tỉ lệ</th></tr>
        ${M.STORES.map(s => `<tr><td>${s.name}</td><td>${s.km3.toLocaleString('en-US')}</td><td>${(100 * M.share(s.km3)).toPrecision(s.km3 > 1e7 ? 3 : 2)}%</td></tr>`).join('')}
      </table>
      <p><b>Hình vẽ</b> vẽ mỗi bể chứa thành một khối lập phương có thể tích tương ứng với lượng nước của nó, nên đại dương làm mọi thứ khác trông nhỏ bé. Ánh sáng Mặt Trời làm nước bay hơi, chủ yếu từ đại dương; hơi nước bay lên, nguội đi và ngưng tụ thành mây, rơi xuống thành mưa và tuyết, rồi trở lại qua sông và nước ngầm.</p>
      <p><b>Nhanh đến mức nào?</b> Mỗi năm khoảng ${k(M.FLOWS.oceanEvap * 1000)} km³ bay hơi từ đại dương và ${k(M.FLOWS.landEvap * 1000)} km³ từ đất liền và thực vật, trong khi không khí chỉ chứa ${k(S.air.km3)} km³ tại bất kỳ lúc nào. Vì vậy một phân tử nước ở lại trong không khí khoảng</p>
      <div class="eq">${tex(String.raw`\frac{${k(S.air.km3)}\ \text{km}^3}{${k((M.FLOWS.oceanEvap + M.FLOWS.landEvap) * 1000)}\ \text{km}^3/\text{yr}} \times 365\ \tfrac{\text{days}}{\text{yr}} \approx ${Math.round(M.AIR_DAYS)}\ \text{days}`)}</div>
      <p>Lập luận tương tự cho thấy thời gian ở lại trung bình của một phân tử trong đại dương là khoảng ${k(Math.round(M.OCEAN_YEARS / 100) * 100)} năm. Sông mang khoảng ${k(M.FLOWS.runoff * 1000)} km³ mỗi năm từ đất liền về biển, cân bằng lượng mưa dư rơi trên đất liền.</p>`,
    cam: { target: [ST.cycle - 0.6, 0.4, 0], az: 0, el: 8, dist: 42 }, lit: 'flows', look: {}, scene: 'cycle',
    fig: "Chu trình nước, theo tỉ lệ thể tích",
  },
  {
    kicker: '6.5', title: "Các phản hồi trong hệ thống Trái Đất", sub: "những thay đổi tự khuếch đại hoặc tự làm giảm",
    body: `
      <p class="lede">Một <b>phản hồi</b> là một vòng lặp: thay đổi ở một phần của hệ Trái Đất gây ra những thay đổi ở nơi khác, rồi quay lại tác động lên thay đổi đầu tiên. Một <b>phản hồi dương</b> khuếch đại nó; một <b>phản hồi âm</b> làm nó giảm xuống.</p>
      <p><b>Phản hồi băng–suất phản chiếu</b> (dương), trong hình. <b>Suất phản chiếu</b> là tỉ lệ ánh sáng Mặt Trời mà một bề mặt phản xạ: khoảng ${pc(M.ALBEDO.snow)} với tuyết mới, ${pc(M.ALBEDO.ice)} với băng biển, chỉ ${pc(M.ALBEDO.ocean)} với đại dương thoáng. Dưới ${M.SUN_EX} W/m² ánh sáng Mặt Trời (giả định),</p>
      <div class="eq">${tex(String.raw`\text{ice: } ${M.SUN_EX}(1 - ${M.ALBEDO.ice}) = ${M.ICE_ABS}\ \text{W/m}^2`)}</div>
      <div class="eq">${tex(String.raw`\text{ocean: } ${M.SUN_EX}(1 - ${M.ALBEDO.ocean}) = ${M.SEA_ABS}\ \text{W/m}^2`)}</div>
      <p>nên mặt nước thoáng hấp thụ nhiều gấp ${F(M.FEED_RATIO)} lần. Nếu Bắc Cực ấm lên và một phần băng tan, nước sẫm màu hơn hấp thụ nhiều ánh sáng Mặt Trời hơn, làm nó ấm thêm và làm tan thêm băng. Băng biển tháng Chín của Bắc Cực đã co lại khoảng ${M.SEAICE_TREND}% mỗi thập kỷ kể từ khi có ghi chép vệ tinh bắt đầu năm 1979, và Bắc Cực đang ấm lên nhanh hơn mức trung bình toàn cầu nhiều lần.</p>
      <p><b>Các phản hồi khác.</b> Không khí ấm hơn chứa nhiều hơi nước hơn, bản thân nó là một khí nhà kính (dương). Băng vĩnh cửu tan giải phóng carbon dioxide và methane (dương). Qua hàng trăm nghìn năm, phong hóa hóa học hoạt động như một bộ điều nhiệt (âm): khí hậu ấm hơn, ẩm hơn phong hóa đá nhanh hơn, hút carbon dioxide ra khỏi không khí và làm hành tinh nguội đi.</p>
      <p><b>Các hệ thống tương tác.</b> Các phản hồi đi xuyên các hệ thống: việc mất thực vật vì hạn hán (sinh quyển) làm đất trơ ra cho xói mòn (thạch quyển), điều này làm giảm lượng mưa thấm vào đất (thủy quyển). Xây đập, chặt rừng hay lát đường lên đất cũng khởi động những chuỗi như vậy.</p>`,
    cam: { target: [ST.feedback - 0.4, 0.8, 0], az: 10, el: 14, dist: 39 }, lit: 'absorbed', look: {}, scene: 'feedback',
    fig: "Phản hồi băng–suất phản chiếu",
  },
];

export const PLATES = {
  // 6.1
  density: { text: "Khối lượng riêng của nước lỏng từ 0 đến 20 °C (CRC Handbook). Nó tăng đến đỉnh tại 4 °C, rồi giảm.", facts: s => { const T = M.waterT(s.c); return [['temperature', `${F(T)} °C`], ['density', `${M.rhoAt(T).toFixed(5)} g/cm³`]]; } },
  peak: { text: "Nước đặc nhất ở 4 °C. Vào mùa đông, nước 4 °C chìm xuống đáy hồ trong khi nước lạnh hơn và băng nằm ở trên.", facts: () => [['density', `${M.RHO[2][1]} g/cm³`]] },
  glass: { text: "Nước lỏng gần 0 °C.", facts: () => [['density', `${M.RHO[0][1]} g/cm³`]] },
  ice: { text: "Băng nổi vì mạng tinh thể rỗng của nó làm nó kém đặc hơn nước lỏng.", facts: () => [['density', `${M.ICE} g/cm³`], ["dưới mặt nước", pc(M.SUNK_FRESH)]] },
  // 6.2
  rock: { text: "Đá bị nứt dọc theo một khe: mỗi lần đóng băng làm khe mở rộng thêm.", facts: () => [] },
  wedge: { text: "Nước lỏng thấm vào khe nứt.", facts: s => [['stage', M.phaseOf(M.frostU(s.c))]] },
  icewedge: { text: "Băng: cùng lượng nước đó chiếm thêm khoảng 9% không gian và đẩy vào các thành khe.", facts: () => [['expansion', pc(M.EXPAND, 1)]] },
  // 6.3
  channel: { text: "Một dòng suối dốc. Nước chảy nhanh có thể nâng và lăn các hạt lớn hơn.", facts: () => [] },
  lake: { text: "Nơi dòng suối đổ vào nước tĩnh, nó chậm lại và thả những gì nó mang.", facts: () => [] },
  ...Object.fromEntries(M.GRAINS.map(([n, d]) => [n, { text: `${n[0].toUpperCase() + n.slice(1)}: ${d} mm. ${n === 'gravel' ? "Các hạt nặng nhất rơi trước, gần cửa suối." : n === 'clay' ? "Các hạt mịn nhất lắng sau cùng, xa ngoài nước tĩnh." : "Lắng giữa các hạt thô hơn và mịn hơn."}`, facts: () => [['size', `${d} mm`]] }])),
  // 6.4
  ...Object.fromEntries(M.STORES.map(s => [s.key, { text: `${s.name}.`, facts: () => [['volume', `${s.km3.toLocaleString('en-US')} km³`], ['share', `${(100 * M.share(s.km3)).toPrecision(s.km3 > 1e7 ? 3 : 2)}%`]] }])),
  flows: { text: "Nước bay hơi, ngưng tụ, rơi xuống thành mưa và tuyết, rồi chảy trở lại biển.", facts: () => [["đại dương bay hơi", `${k(M.FLOWS.oceanEvap * 1000)} km³/yr`], ['runoff', `${k(M.FLOWS.runoff * 1000)} km³/yr`], ["thời gian trong không khí", `khoảng ${Math.round(M.AIR_DAYS)} ngày`]] },
  // 6.5
  ocean5: { text: "Đại dương thoáng có màu tối: nó hấp thụ phần lớn ánh sáng Mặt Trời chiếu tới.", facts: () => [['albedo', `${M.ALBEDO.ocean}`], ['absorbed', `${M.SEA_ABS} W/m²`]] },
  seaice: { text: "Băng biển sáng màu: nó phản xạ phần lớn ánh sáng Mặt Trời trở lại không gian.", facts: s => [['albedo', `${M.ALBEDO.ice}`], ['cover', pc(M.iceFrac(s.c))]] },
  sunin: { text: "Ánh sáng Mặt Trời đi tới, và tỉ lệ mà mỗi bề mặt phản xạ (các mũi tên quay lại).", facts: () => [['sunlight', `${M.SUN_EX} W/m²`]] },
  absorbed: { text: "Năng lượng hấp thụ trung bình. Khi băng rút đi, nó tăng lên, làm nước ấm lên và làm tan thêm băng: một phản hồi dương.", facts: s => [['absorbed', `${k(M.meanAbs(M.iceFrac(s.c)))} W/m²`]] },
};
