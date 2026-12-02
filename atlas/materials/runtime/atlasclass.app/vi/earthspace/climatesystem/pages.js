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
    kicker: "Chương 7", title: "Khí hậu và chu trình carbon", sub: "điều gì quyết định nhiệt độ Trái Đất, và điều gì làm nó thay đổi",
    body: `
      <p class="lede">Khí hậu Trái Đất được quyết định bởi một sự cân bằng: năng lượng đến dưới dạng ánh sáng Mặt Trời và năng lượng rời đi dưới dạng nhiệt. Bất cứ thứ gì làm lệch cân bằng này, từ hình dạng quỹ đạo Trái Đất đến các khí trong khí quyển, đều làm thay đổi khí hậu.</p>
      <p>Hình vẽ cho thấy sự cân bằng đó. Ánh sáng Mặt Trời đi vào; khoảng ${pc(M.ALBEDO)} bị phản xạ thẳng trở lại; phần còn lại làm nóng mặt đất, và mặt đất bức xạ nhiệt dưới dạng hồng ngoại. Các khí trong khí quyển hấp thụ phần lớn hồng ngoại đó và gửi một phần trở lại xuống dưới, giữ cho bề mặt ấm hơn nhiều so với khi không có chúng.</p>
      <p>Chương này tính ngân sách năng lượng, theo dõi carbon qua không khí, đại dương, thực vật và đá, xem điều gì đã làm thay đổi khí hậu trong quá khứ, đọc ghi chép về carbon dioxide từ năm 1959, và kết thúc bằng cách các nhà khoa học dự báo khí hậu đến năm 2100.</p>`,
    cam: { target: [ST.budget - 1.6, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'infrared', look: {}, scene: 'budget',
    fig: "Ngân sách năng lượng của Trái Đất",
  },
  {
    kicker: '7.1', title: "Ngân sách năng lượng của Trái Đất", sub: "ánh sáng Mặt Trời vào, nhiệt ra, và hiệu ứng nhà kính",
    body: `
      <p class="lede">Ở khoảng cách của Trái Đất, ánh sáng Mặt Trời mang ${k(M.SOLAR)} W/m² tới một bề mặt hướng về Mặt Trời. Trái Đất hứng nó trên một đĩa có diện tích πR² nhưng lại trải nó ra một mặt cầu đang quay có diện tích 4πR², nên giá trị trung bình trên toàn bề mặt chỉ bằng một phần tư:</p>
      <div class="eq">${tex(String.raw`\frac{${k(M.SOLAR)}\ \text{W/m}^2}{4} \approx ${k(M.INCOMING)}\ \text{W/m}^2`)}</div>
      <p><b>Phản xạ.</b> Mây, băng, tuyết và mặt đất sáng màu phản xạ khoảng ${pc(M.ALBEDO)} (gọi là <b>suất phản chiếu</b> của Trái Đất). Phần còn lại bị hấp thụ:</p>
      <div class="eq">${tex(String.raw`${k(M.INCOMING)} \times (1 - ${M.ALBEDO}) \approx ${k(M.ABSORBED)}\ \text{W/m}^2`)}</div>
      <p><b>Bức xạ.</b> Một vật nóng bức xạ năng lượng theo σT⁴ (định luật Stefan–Boltzmann). Nếu Trái Đất không có khí quyển, nó sẽ nóng lên cho đến khi bức xạ ra đúng bằng lượng nó hấp thụ:</p>
      <div class="eq">${tex(String.raw`T = \left(\frac{${k(M.ABSORBED)}}{${M.SIGMA.toExponential(2).replace('e-8', '')} \times 10^{-8}}\right)^{1/4} \approx ${k(M.T_BARE)}\ \text{K} \;(${k(M.toC(M.T_BARE))}\ ^\circ\text{C})`)}</div>
      <p><b>Hiệu ứng nhà kính.</b> Bề mặt trung bình của Trái Đất vào khoảng ${M.T_REAL} K (${k(M.toC(M.T_REAL))} °C), ấm hơn khoảng ${k(M.GREENHOUSE)} °C. Ánh sáng Mặt Trời xuyên qua không khí, nhưng hồng ngoại do mặt đất phát ra bị các <b>khí nhà kính</b> (hơi nước, carbon dioxide, methane, nitrous oxide) hấp thụ, rồi chúng phát lại một phần xuống dưới (các mũi tên xanh). Bề mặt nóng lên cho đến khi nhiệt thoát ra không gian lại bằng với ánh sáng Mặt Trời hấp thụ.</p>
      <p><b>Mất cân bằng.</b> Thêm khí nhà kính giữ lại thêm một chút nhiệt, nên hiện nay Trái Đất hấp thụ nhiều hơn một chút so với bức xạ ra, trung bình gần 1 W/m². Khoảng 90% năng lượng dư đó đi vào đại dương.</p>`,
    cam: { target: [ST.budget - 1.6, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'backrad', look: {}, scene: 'budget',
    fig: "Ngân sách năng lượng của Trái Đất",
  },
  {
    kicker: '7.2', title: "Chu trình carbon", sub: "carbon được lưu trữ ở đâu và di chuyển như thế nào",
    body: `
      <p class="lede">Carbon di chuyển giữa <b>khí quyển</b>, <b>sinh quyển</b>, <b>thủy quyển</b> và <b>thạch quyển</b>. Hình vẽ mỗi bể chứa thành một khối lập phương có thể tích tương ứng với lượng carbon trong đó (tỉ tấn carbon, GtC; IPCC AR6, làm tròn).</p>
      <table class="data">
        <tr><th>bể chứa</th><th>GtC</th></tr>
        ${M.STORES.map(s => `<tr><td>${s.name}</td><td>${s.gtc.toLocaleString('en-US')}</td></tr>`).join('')}
      </table>
      <p><b>Các dòng tự nhiên lớn nhưng cân bằng.</b> Thực vật hấp thụ khoảng ${M.NATURAL.photosynthesis} GtC mỗi năm nhờ quang hợp, còn hô hấp và phân hủy trả lại gần bằng chừng đó. Đại dương hấp thụ và giải phóng khoảng ${M.NATURAL.oceanSwap} GtC mỗi năm. Qua hàng triệu năm, sự phong hóa đá và sự chôn vùi vỏ carbonate đưa carbon vào thạch quyển, và núi lửa trả nó trở lại.</p>
      <p><b>Con người thêm vào một dòng một chiều.</b> Năm 2023, đốt nhiên liệu hóa thạch thải ra ${M.HUMAN.fossil} GtC (khoảng ${k(M.HUMAN.fossil * M.CO2_GTC)} tỉ tấn CO₂), và phá rừng lấy đất thải thêm ${M.HUMAN.landUse} GtC (Global Carbon Budget 2024). ${F(M.EMITTED)} GtC đó đã đi đâu?</p>
      <table class="data">
        <tr><th>bể hấp thụ</th><th>GtC</th><th>tỉ lệ</th></tr>
        <tr><td>ở lại trong không khí</td><td>${M.SINKS.air}</td><td>${pc(M.SINKS.air / M.EMITTED)}</td></tr>
        <tr><td>vào đại dương</td><td>${M.SINKS.ocean}</td><td>${pc(M.SINKS.ocean / M.EMITTED)}</td></tr>
        <tr><td>vào thực vật trên cạn và đất</td><td>${M.SINKS.land}</td><td>${pc(M.SINKS.land / M.EMITTED)}</td></tr>
      </table>
      <p>Mỗi phần triệu CO₂ trong không khí tương ứng khoảng ${M.PPM_GTC} GtC, nên ${M.SINKS.air} GtC ở lại đã làm nó tăng thêm</p>
      <div class="eq">${tex(String.raw`\frac{${M.SINKS.air}\ \text{GtC}}{${M.PPM_GTC}\ \text{GtC/ppm}} \approx ${F(M.PPM_RISE)}\ \text{ppm}`)}</div>
      <p>Carbon mà đại dương hấp thụ tạo thành axit carbonic: nước biển bề mặt đã trở nên axit hơn khoảng 0.1 đơn vị pH so với trước thời công nghiệp, khiến san hô và động vật có vỏ khó tạo vỏ hơn.</p>`,
    cam: { target: [ST.carbon - 0.6, 0.2, 0], az: 0, el: 8, dist: 43 }, lit: 'human', look: {}, scene: 'carbon',
    fig: "Các bể chứa carbon, theo đúng tỉ lệ",
  },
  {
    kicker: '7.3', title: "Vì sao khí hậu thay đổi", sub: "quỹ đạo, Mặt Trời, núi lửa và các khí nhà kính",
    body: `
      <p class="lede">Bất cứ điều gì làm thay đổi lượng ánh sáng Mặt Trời mà Trái Đất hấp thụ, hoặc lượng nhiệt thoát đi, đều làm thay đổi khí hậu. Các nguyên nhân tác động trong những khoảng thời gian rất khác nhau.</p>
      <p><b>Quỹ đạo của Trái Đất</b> (hàng chục đến hàng trăm nghìn năm). Ba chu kỳ chậm, gọi là <b>chu kỳ Milankovitch</b>, làm thay đổi cách ánh sáng Mặt Trời phân bố theo mùa và theo vĩ độ (trong hình, vẽ phóng đại):</p>
      <table class="data">
        <tr><th>chu kỳ</th><th>điều thay đổi</th><th>khoảng giá trị</th><th>lặp lại khoảng mỗi</th></tr>
        ${M.MILANK.map(m => `<tr><td>${m.name}</td><td>${m.what}</td><td>${m.range}</td><td>${m.period.toLocaleString('en-US')} năm</td></tr>`).join('')}
      </table>
      <p>Chúng điều chỉnh nhịp của các kỷ băng hà. Ở cực đại băng hà gần nhất, cách đây khoảng ${k(M.LGM.kyr * 1000)} năm, Trái Đất lạnh hơn trung bình khoảng ${M.LGM.colder} °C và mực nước biển thấp hơn khoảng ${M.LGM.sea} m. Không khí bị mắc kẹt trong băng Nam Cực cho thấy CO₂ dao động giữa khoảng ${M.ICE_CORE.lo} ppm trong các kỷ băng hà và ${M.ICE_CORE.hi} ppm trong các thời kỳ ấm suốt ${k(M.ICE_CORE.kyr * 1000)} năm. Quỹ đạo khởi đầu mỗi thay đổi và CO₂ khuếch đại nó: đó là một phản hồi.</p>
      <p><b>Mặt Trời</b> (từ vài năm đến hàng tỉ năm). Công suất của nó dao động khoảng 0.1% trong chu kỳ vết đen Mặt Trời 11 năm. Qua hàng tỉ năm, nó đã sáng lên khoảng 30%.</p>
      <p><b>Núi lửa</b> (một hai năm). Các vụ phun trào lớn đưa những giọt lưu huỳnh lên tầng bình lưu, phản xạ ánh sáng Mặt Trời: sau núi Pinatubo năm 1991, Trái Đất lạnh đi khoảng 0.5 °C trong khoảng một năm.</p>
      <p><b>Các mảng và sự sống</b> (hàng triệu năm trở lên). Các lục địa dịch chuyển làm thay đổi các dòng hải lưu và nơi băng có thể hình thành; sự tạo núi đẩy nhanh quá trình phong hóa, làm giảm CO₂.</p>
      <p><b>Khí nhà kính</b> (hàng thập kỷ đến hàng thiên niên kỷ). Từ những năm 1800, sự gia tăng CO₂ và các khí khác do hoạt động của con người đã trở thành nguyên nhân chính của sự thay đổi.</p>`,
    cam: { target: [ST.milank - 0.4, 0.4, 0], az: 0, el: 28, dist: 36 }, lit: 'tilt', look: {}, scene: 'milank',
    fig: "Quỹ đạo và trục của Trái Đất, thay đổi chậm",
  },
  {
    kicker: '7.4', title: "Ghi chép về carbon dioxide", sub: "đường cong Keeling, từ 1959 đến nay",
    body: `
      <p class="lede">Năm 1958, Charles David Keeling bắt đầu đo carbon dioxide trên Mauna Loa, một ngọn núi lửa ở Hawaii, cách xa các thành phố và rừng. Các phép đo vẫn tiếp tục đến nay (NOAA). Hình vẽ chúng ra.</p>
      <table class="data">
        <tr><th>năm</th><th>CO₂ (ppm, trung bình năm)</th></tr>
        ${M.MLO.map(([y, p]) => `<tr><td>${y}</td><td>${p}</td></tr>`).join('')}
      </table>
      <p><b>Tăng lên, và đang tăng nhanh hơn.</b> CO₂ đã tăng ${F(M.RISE)} ppm từ ${M.MLO[0][0]} đến ${M.MLO[2][0]}:</p>
      <div class="eq">${tex(String.raw`\frac{${M.MLO[1][1]} - ${M.MLO[0][1]}}{${M.MLO[1][0] - M.MLO[0][0]}\ \text{yr}} \approx ${F(M.RATE_EARLY)}\ \tfrac{\text{ppm}}{\text{yr}}, \quad \frac{${M.MLO[2][1]} - ${M.MLO[1][1]}}{${M.MLO[2][0] - M.MLO[1][0]}\ \text{yr}} \approx ${F(M.RATE_LATE)}\ \tfrac{\text{ppm}}{\text{yr}}`)}</div>
      <p>Trước thời công nghiệp nó vào khoảng ${M.PRE} ppm (theo lõi băng), nên bây giờ không khí chứa nhiều hơn khoảng ${pc(M.MLO[2][1] / M.PRE - 1)} CO₂, cao hơn bất kỳ thời điểm nào trong ghi chép lõi băng dài ${k(M.ICE_CORE.kyr * 1000)} năm.</p>
      <p><b>Hình răng cưa hằng năm.</b> Mỗi mùa xuân và mùa hè, rừng ở Bắc Bán Cầu phát triển và hút CO₂ xuống; mỗi mùa thu và mùa đông, sự phân hủy giải phóng nó. Mức này đạt đỉnh vào khoảng tháng 5 và xuống thấp nhất vào khoảng tháng 9, dao động khoảng ${2 * M.SEASON} ppm: hành tinh đang thở.</p>
      <p><b>Làm sao biết nó đến từ nhiên liệu hóa thạch.</b> Carbon hóa thạch đã có tuổi hàng triệu năm, nên nó đã mất hết carbon-14 phóng xạ, và thực vật ưu tiên carbon-12 nhẹ khi tạo ra nó. Khi CO₂ tăng, tỉ lệ cả carbon-14 và carbon-13 trong không khí đã giảm, đúng như dự đoán khi đốt carbon hóa thạch. Oxy trong không khí cũng giảm nhẹ, vì việc đốt cháy tiêu thụ nó.</p>`,
    cam: { target: [ST.keeling, 0, 0], az: 0, el: 4, dist: 33 }, lit: 'keel', look: {}, scene: 'keeling',
    fig: "Đường cong Keeling",
  },
  {
    kicker: '7.5', title: "Dự báo khí hậu", sub: "mô hình, kịch bản và những gì chúng dự báo",
    body: `
      <p class="lede">Một <b>mô hình khí hậu</b> chia khí quyển, đại dương, băng và đất liền thành một lưới 3D và tính tiến các định luật vật lý theo thời gian: năng lượng, chuyển động, nước, carbon. Các nhà khoa học kiểm tra mô hình bằng cách chạy chúng cho quá khứ và đối chiếu với những gì đã đo được.</p>
      <p><b>Những gì đã xảy ra.</b> Năm ${M.OBS.span}, bề mặt Trái Đất ấm hơn khoảng ${M.OBS.warm} °C so với 1850–1900, và mực nước biển dâng khoảng ${M.OBS.sea} m từ 1901 đến 2018, do nước biển giãn nở và các sông băng cùng các tảng băng tan chảy (IPCC AR6).</p>
      <p><b>Những gì có thể xảy ra.</b> Tương lai phụ thuộc nhiều nhất vào lượng CO₂ còn được thải thêm, nên các mô hình được chạy theo các <b>kịch bản</b>. Ước tính tốt nhất về mức ấm lên đến 2081–2100 (trong hình; đường cong chỉ mang tính sơ đồ):</p>
      <table class="data">
        <tr><th>kịch bản</th><th>phát thải</th><th>ấm lên (°C)</th></tr>
        ${M.SSP.map(s => `<tr><td>${s.name}</td><td>${s.what}</td><td>${s.warm}</td></tr>`).join('')}
      </table>
      <p>Mỗi ước tính có một khoảng giá trị, chủ yếu vì chưa chắc chắn mây và các phản hồi khác phản ứng mạnh đến mức nào. Dù theo kịch bản nào, mực nước biển vẫn tiếp tục dâng trong nhiều thế kỷ, vì đại dương sâu ấm lên chậm và các tảng băng đáp ứng dần.</p>
      <p><b>Dùng các dự báo.</b> Dự báo giúp các cộng đồng lập kế hoạch: đê biển cao hơn, cây trồng phù hợp với mùa hè nóng hơn, kho chứa nước cho những đợt hạn hán dài hơn. Thỏa thuận Paris năm 2015 đặt mục tiêu giữ mức ấm lên thấp hơn hẳn 2 °C và hướng tới 1.5 °C (các đường nét đứt).</p>`,
    cam: { target: [ST.forecast, -0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'ssp585', look: {}, scene: 'forecast',
    fig: "Ấm lên đến năm 2100 theo ba kịch bản tương lai",
  },
];

const B = () => [["tới, đã lấy trung bình", `${k(M.INCOMING)} W/m²`], ['absorbed', `${k(M.ABSORBED)} W/m²`]];
export const PLATES = {
  // 7.1
  earth: { text: "Trái Đất hấp thụ ánh sáng Mặt Trời và bức xạ đi cùng lượng năng lượng đó dưới dạng hồng ngoại.", facts: () => [...B(), ['surface', `${M.T_REAL} K (${k(M.toC(M.T_REAL))} °C)`]] },
  atmos: { text: "Khí quyển: gần như trong suốt với ánh sáng Mặt Trời, nhưng các khí nhà kính trong đó hấp thụ hồng ngoại.", facts: () => [["sự ấm lên mà nó gây ra", `khoảng ${k(M.GREENHOUSE)} °C`]] },
  disc: { text: "Ánh sáng Mặt Trời rơi trên mặt cắt ngang của Trái Đất, một đĩa có diện tích πR², nhưng lại trải ra trên toàn bộ mặt cầu, 4πR².", facts: () => [['sunlight', `${k(M.SOLAR)} W/m²`], ['average', `${k(M.INCOMING)} W/m²`]] },
  sunlight: { text: "Ánh sáng Mặt Trời đến Trái Đất.", facts: () => [["tại Trái Đất", `${k(M.SOLAR)} W/m²`]] },
  reflected: { text: "Phần ánh sáng Mặt Trời bị phản xạ thẳng trở lại không gian: suất phản chiếu của Trái Đất.", facts: () => [['albedo', pc(M.ALBEDO)], ['reflected', `${k(M.INCOMING - M.ABSORBED)} W/m²`]] },
  infrared: { text: "Hồng ngoại do bề mặt nóng bức xạ. Ở trạng thái cân bằng, nó mang đi lượng năng lượng bằng với Trái Đất hấp thụ.", facts: () => [["khi không có khí quyển", `${k(M.T_BARE)} K`]] },
  backrad: { text: "Hồng ngoại bị các khí nhà kính hấp thụ và phát lại xuống dưới. Nó giữ cho bề mặt ấm hơn.", facts: () => [["sự ấm lên do nhà kính", `khoảng ${k(M.GREENHOUSE)} °C`]] },
  // 7.2
  ...Object.fromEntries(M.STORES.map(s => [s.key, { text: `${s.name}: một bể chứa carbon.`, facts: () => [['carbon', `${s.gtc.toLocaleString('en-US')} GtC`]] }])),
  natural: { text: "Các trao đổi tự nhiên: quang hợp và hô hấp, cùng việc đại dương hấp thụ và giải phóng CO₂. Mỗi quá trình gần như cân bằng.", facts: () => [['photosynthesis', `khoảng ${M.NATURAL.photosynthesis} GtC/năm`], ["đại dương ⇄ không khí", `khoảng ${M.NATURAL.oceanSwap} GtC/năm`]] },
  human: { text: "Carbon từ nhiên liệu hóa thạch và việc phá rừng lấy đất. Khoảng một nửa ở lại trong không khí; đại dương và đất liền hấp thụ phần còn lại.", facts: () => [["đã thải ra (2023)", `${F(M.EMITTED)} GtC`], ["ở lại trong không khí", pc(M.AIRBORNE)], ["CO₂ tăng", `${F(M.PPM_RISE)} ppm`]] },
  // 7.3
  sun3: { text: "Mặt Trời, ở một tiêu điểm của quỹ đạo elip của Trái Đất.", facts: () => [] },
  ecc: { text: "Độ lệch tâm: quỹ đạo bị kéo dài bao nhiêu. Vẽ kéo dài hơn nhiều so với thực tế.", facts: () => [['range', M.MILANK[0].range], ['cycle', `khoảng ${M.MILANK[0].period.toLocaleString('en-US')} năm`]] },
  earth3: { text: "Trái Đất. Các mùa của nó đến từ độ nghiêng, không phải từ khoảng cách tới Mặt Trời.", facts: () => [] },
  tilt: { text: "Độ nghiêng trục: góc nghiêng của trục Trái Đất. Nghiêng nhiều hơn nghĩa là mùa hè nóng hơn và mùa đông lạnh hơn. Vẽ dốc hơn 5× so với mức thay đổi thực.", facts: s => [["độ nghiêng hiện nay (hình)", `${M.tiltAt(s.c).toFixed(1)}°`], ['today', `${M.TILT.now}°`]] },
  prec: { text: "Tiến động: trục chậm rãi quay quanh một vòng tròn, làm thay đổi mùa nào rơi vào lúc Trái Đất gần Mặt Trời nhất.", facts: () => [['cycle', `khoảng ${M.MILANK[2].period.toLocaleString('en-US')} năm`]] },
  // 7.4
  trend: { text: "Trung bình năm tại Mauna Loa (NOAA), vẽ thành một đường cong mượt qua ba giá trị trung bình năm của nó.", facts: () => M.MLO.map(([y, p]) => [`${y}`, `${p} ppm`]) },
  keel: { text: "CO₂ qua các mùa: tăng vào mùa đông, giảm vào mùa hè, và tăng dần năm này qua năm khác (dao động theo mùa chỉ mang tính sơ đồ).", facts: s => { const t = M.keelT(s.c); return [['year', `${Math.floor(t)}`], ['CO₂', `${M.co2(t).toFixed(0)} ppm`]]; } },
  // 7.5
  observed: { text: "Sự ấm lên quan sát được kể từ 1850–1900 (đã làm mượt, hình dạng mang tính sơ đồ).", facts: () => [[M.OBS.span, `${M.OBS.warm} °C`]] },
  ...Object.fromEntries(M.SSP.map(s => [s.key, { text: `${s.name}: ${s.what}.`, facts: () => [["ấm lên đến 2081–2100", `${s.warm} °C`]] }])),
  paris: { text: "Mục tiêu của Thỏa thuận Paris: thấp hơn hẳn 2 °C, hướng tới 1.5 °C.", facts: () => [] },
};
