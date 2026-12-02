// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');                 // 1,300
const pct = x => `${Math.round(x * 100)}%`;
const S = M.SEASON_EX, R = M.RAIN, H = M.HORIZONS;
const lat = d => `${F(Math.abs(d), 1)}° ${d >= 0 ? 'N' : 'S'}`;

export const PAGES = [
  {
    kicker: "Chương 4", title: "Các hệ thống của Trái Đất và tài nguyên", sub: "đá, đất, không khí và nước định hình nơi sự sống có thể tồn tại",
    body: `
      <p class="lede">Bề mặt Trái Đất được định hình bởi các hệ thống vận chuyển vật chất và năng lượng: các mảng mang theo lục địa, đất tích tụ rồi bị cuốn trôi, không khí xoay thành những hoàn lưu lớn, nước chảy qua các lưu vực, và ánh sáng Mặt Trời tới với một góc thay đổi.</p>
      <p>Quả cầu trong hình cho thấy một trong số đó. Ánh sáng Mặt Trời làm nóng xích đạo nhiều nhất, nên không khí ấm bốc lên ở đó, chảy về phía hai cực ở trên cao và chìm xuống gần 30°; Trái Đất quay biến luồng không khí quay về dọc mặt đất thành gió mậu dịch (xanh dương). Ba hoàn lưu như vậy ở mỗi bán cầu quyết định nơi mưa rơi và nơi có sa mạc.</p>
      <p>Chương này bắt đầu từ Trái Đất rắn, với kiến tạo mảng và lớp đất hình thành trên đó, đi lên qua các tầng của khí quyển và gió của nó, theo nước qua các lưu vực, và kết thúc ở các hình thái khí hậu mà những hệ thống này tạo ra: các mùa, bóng mưa, và những dao động của El Niño và La Niña.</p>`,
    cam: { target: [ST.winds + 0.4, 0, 0], az: -14, el: 12, dist: 27 }, lit: 'hadley', look: {}, scene: 'winds',
    fig: "Các hoàn lưu của Trái Đất",
  },
  {
    kicker: '4.1', title: "Kiến tạo mảng", sub: "nơi các mảng gặp nhau: sống núi, rãnh, đứt gãy",
    body: `
      <p class="lede">Lớp vỏ cứng bên ngoài của Trái Đất, <b>thạch quyển</b>, bị vỡ thành các mảng di chuyển vài centimét mỗi năm trên <b>quyển mềm (asthenosphere)</b> nóng, chảy chậm bên dưới, do đối lưu trong lớp phủ và do lực kéo của các mảng chìm xuống.</p>
      <p>Điều xảy ra ở ranh giới mảng phụ thuộc vào cách hai mảng chuyển động.</p>
      <table class="data">
        <tr><th>ranh giới</th><th>chuyển động</th><th>cái hình thành</th></tr>
        <tr><td>phân kì</td><td>tách xa nhau</td><td>sống núi giữa đại dương và sự tách giãn đáy biển, thung lũng tách giãn; núi lửa, động đất</td></tr>
        <tr><td>hội tụ</td><td>va vào nhau</td><td>đới hút chìm với rãnh và núi lửa, cung đảo, hoặc dãy núi</td></tr>
        <tr><td>chuyển dạng</td><td>trượt qua nhau</td><td>đứt gãy và động đất, như đứt gãy San Andreas</td></tr>
      </table>
      <p><b>Hình.</b> Ở <b>sống núi giữa đại dương</b> (bên trái), các mảng tách xa nhau và macma (đỏ) trồi lên lấp khe hở, tạo nên đáy biển mới. Khi đá nguội đi, nó ghi lại từ trường của Trái Đất, vốn đã đảo chiều nhiều lần, nên đáy biển mang các <b>sọc từ</b> tương ứng ở hai bên sống núi. Ở bên phải, mảng đại dương đặc gặp một lục địa dày, nhẹ và chìm xuống bên dưới nó: <b>hút chìm</b>. Một <b>rãnh</b> đại dương sâu đánh dấu nơi nó đi xuống, động đất bắt đầu ngày càng sâu dọc theo phiến chìm, và nước bị ép ra từ nó làm nóng chảy lớp phủ phía trên, nuôi một chuỗi núi lửa như dãy Andes.</p>
      <p>Nơi hai mảng đại dương hội tụ, sự hút chìm xây nên một <b>cung đảo</b> núi lửa (Nhật Bản, quần đảo Aleutian). Nơi hai lục địa va nhau, không bên nào chìm và vỏ Trái Đất nhàu lại thành núi (dãy Himalaya). <b>Điểm nóng</b>, các cột lớp phủ nóng dưới giữa một mảng, tạo nên các chuỗi đảo núi lửa như Hawaii. Phần lớn núi lửa và động đất lớn của thế giới vây quanh Thái Bình Dương dọc theo các đới hút chìm của nó: <b>Vành đai Lửa</b>.</p>
      <p><b>Nhanh đến mức nào?</b> Đại Tây Dương rộng thêm khoảng ${M.SPREAD.rate} cm mỗi năm ở Sống núi giữa Đại Tây Dương. Đáy biển cách sống núi ${k(M.AGE_EX.km)} km, bị mang đi với tốc độ ${M.SPREAD.rate} cm mỗi năm, có tuổi</p>
      <div class="eq">${tex(String.raw`t = \frac{${k(M.AGE_EX.km)}\ \text{km} \times 10^5\ \text{cm/km}}{${M.SPREAD.rate}\ \text{cm/yr}} = ${M.ageMyr(M.AGE_EX.km)} \times 10^6\ \text{years old}`)}</div>
      <p>Trong hình, rãnh cách sống núi ${k(M.RIDGE_KM)} km, nên đáy biển chìm xuống ở đó có tuổi khoảng ${M.TRENCH_AGE} triệu năm.</p>`,
    cam: { target: [ST.plates - 0.2, -2.2, 0], az: 16, el: 12, dist: 42 }, lit: 'ocean', look: {}, scene: 'plates',
    fig: "Một sống núi và một đới hút chìm",
  },
  {
    kicker: '4.2', title: "Sự hình thành và xói mòn đất", sub: "các tầng đất được xây chậm, mất nhanh",
    body: `
      <p class="lede">Đất là hỗn hợp của đá phong hóa, chất hữu cơ, nước và không khí. Nó hình thành ở nơi <b>vật liệu mẹ</b>, đá gốc hoặc trầm tích bên dưới, bị phong hóa và chất hữu cơ được thêm vào từ sinh vật sống.</p>
      <p><b>Phong hóa</b> phá vỡ đá. Nó có thể là vật lý (băng nở trong khe nứt, rễ chèn), hóa học (mưa acid, carbonic acid hòa tan đá vôi, oxy hóa) hoặc sinh học (địa y, động vật đào hang). Năm yếu tố quyết định loại đất hình thành: vật liệu mẹ, khí hậu, sinh vật, <b>địa hình</b> (độ dốc) và thời gian.</p>
      <p><b>Hình</b> là một mặt cắt đất điển hình. Các lớp của nó, các <b>tầng đất</b>, hình thành khi nước mang vật chất đi xuống:</p>
      <table class="data">
        <tr><th>tầng</th><th>độ sâu (cm)</th><th>nó là gì</th></tr>
        ${H.map(h => `<tr><td>${h.name.replace(' horizon', '')}</td><td>${h.top}–${h.bot}</td><td>${h.what}</td></tr>`).join('')}
      </table>
      <p>Đất hình thành chậm: có thể mất tới ${k(M.FORM.years)} năm để hình thành ${M.FORM.cm} cm đất mặt. Nó có thể bị mất nhanh hơn rất nhiều.</p>
      <p><b>Xói mòn</b> là sự lấy đi đất bởi nước và gió, chúng lắng đọng nó ở nơi khác, thường là trầm tích trong suối. Ở nửa có cỏ của hình, mưa thấm vào (xanh dương) và rễ giữ đất; ở nửa trần, nó chảy tràn và mang đất mặt (đỏ) tới suối. Cày xới, chăn thả quá mức, phá rừng và xây dựng đều để đất trần. Hàng cây chắn gió, cày theo đường đồng mức, làm ruộng bậc thang, canh tác không xới đất và giữ cây phủ đất đều làm chậm xói mòn.</p>
      <p><b>Ví dụ</b> (tốc độ giả định). Một hecta đất mặt sâu 1 cm, với khối lượng riêng khối ${M.EROSION.density} g/cm³, có khối lượng</p>
      <div class="eq">${tex(String.raw`10^8\ \text{cm}^2 \times 1\ \text{cm} \times ${M.EROSION.density}\ \text{g/cm}^3 = ${M.EROSION.density} \times 10^8\ \text{g} = ${M.T_PER_CM}\ \text{t}`)}</div>
      <p>Đất trần mất ${M.EROSION.bare} t/ha mỗi năm sẽ mất centimét đó trong ${M.YEARS_PER_CM.bare} năm; với lớp cỏ phủ, mất ${M.EROSION.grass} t/ha mỗi năm, sẽ mất ${M.YEARS_PER_CM.grass} năm.</p>`,
    cam: { target: [ST.soil + 0.6, -1.4, 0], az: 24, el: 18, dist: 30 }, lit: 'erosion', look: {}, scene: 'soil',
    fig: "Một mặt cắt đất",
  },
  {
    kicker: '4.3', title: "Thành phần và tính chất của đất", sub: "tam giác kết cấu, nước và độ phì",
    body: `
      <p class="lede">Phần khoáng của đất là hỗn hợp ba cỡ hạt. Tỉ lệ của chúng, <b>kết cấu</b> của đất, quyết định đất giữ bao nhiêu nước, nước thoát qua nó nhanh thế nào và nó nuôi cây tốt ra sao.</p>
      <table class="data">
        <tr><th>hạt</th><th>đường kính (mm)</th></tr>
        ${M.SIZES.map(([n, d]) => `<tr><td>${n}</td><td>${d}</td></tr>`).join('')}
      </table>
      <p><b>Tam giác kết cấu đất</b> cho phép bạn nhận biết và so sánh các loại đất từ phần trăm sét, bột và cát. Một loại đất là một điểm: đọc sét ngang sang cạnh trái, bột lên dọc theo các đường song song với cạnh trái đến cạnh phải, và cát xuống dọc theo các đường song song với cạnh phải đến đáy. Ba giá trị luôn cộng lại bằng 100%. Điểm trong hình đi một vòng tam giác; chiếc lọ bên cạnh cho thấy cùng mẫu đó lắng trong nước, cát ở đáy (nó chìm trước), rồi bột, rồi sét.</p>
      <p>Một loại đất gồm ${M.TOUR[0][0]}% cát, ${M.TOUR[0][1]}% bột và ${M.TOUR[0][2]}% sét thuộc loại <b>${M.texture(...M.TOUR[0])}</b>. <b>Đất thịt (loam)</b> là hỗn hợp sét, bột và cát có thể nuôi nhiều loại cây trồng.</p>
      <p><b>Nước.</b> <b>Độ xốp</b> là phần thể tích đất là khoảng rỗng; <b>độ thấm</b> là mức dễ dàng nước di chuyển qua các khoảng rỗng đó. Đất cát có lỗ rỗng lớn: nước thấm và thoát nhanh, nên giữ ít cho cây và mất chất dinh dưỡng do rửa trôi. Sét có lỗ rỗng nhỏ li ti: thoát chậm, giữ nước chặt và có thể bị úng nước. Đất thịt cân bằng cả hai. Đất có nhiều chất hữu cơ hơn giữ nhiều nước hơn.</p>
      <p><b>Độ phì</b> là khả năng của đất nuôi cây sinh trưởng. Hạt sét và mùn mang điện tích âm giữ các cation dinh dưỡng như K<sup>+</sup>, Ca<sup>2+</sup> và Mg<sup>2+</sup> (<b>trao đổi cation</b>), nên đất giàu sét và đất hữu cơ thường phì nhiêu. Xói mòn, rửa trôi và thu hoạch cây trồng làm cạn chất dinh dưỡng. Các xét nghiệm đất đo pH, nitrate, phosphate và potassium, tốc độ nước thấm xuống, và lượng nước đất giữ.</p>`,
    cam: { target: [ST.texture + 0.5, -0.5, 0], az: 0, el: 4, dist: 36 }, lit: 'sample', look: {}, scene: 'texture',
    fig: "Tam giác kết cấu đất",
  },
  {
    kicker: '4.4', title: "Khí quyển của Trái Đất", sub: "các chất khí và các tầng của nó",
    body: `
      <p class="lede">Khí quyển là một lớp khí mỏng được trọng lực giữ lại. Không khí khô gồm ${M.AIR[0][2]}% nitrogen, ${M.AIR[1][2]}% oxygen và ${M.AIR[2][2]}% argon theo thể tích, với carbon dioxide khoảng ${M.CO2_PPM} phần triệu (0.04%). Hơi nước thay đổi từ gần như không có đến khoảng 4%.</p>
      <p>Các tầng được đặt tên theo cách nhiệt độ thay đổi theo độ cao (đường cong đen):</p>
      <table class="data">
        <tr><th>tầng</th><th>độ cao (km)</th><th>nhiệt độ</th><th>điều xảy ra ở đó</th></tr>
        <tr><td>tầng đối lưu</td><td>0–${M.LAYERS[0].hi}</td><td>giảm theo độ cao</td><td>thời tiết; phần lớn khối lượng không khí và gần như toàn bộ hơi nước</td></tr>
        <tr><td>tầng bình lưu</td><td>${M.LAYERS[1].lo}–${M.LAYERS[1].hi}</td><td>tăng theo độ cao</td><td>tầng ozone hấp thụ tia cực tím</td></tr>
        <tr><td>tầng trung quyển</td><td>${M.LAYERS[2].lo}–${M.LAYERS[2].hi}</td><td>giảm theo độ cao</td><td>tầng lạnh nhất; thiên thạch cháy rụi</td></tr>
        <tr><td>tầng nhiệt quyển</td><td>trên ${M.LAYERS[3].lo}</td><td>tăng theo độ cao</td><td>hấp thụ tia X và tia cực tím xa; cực quang</td></tr>
      </table>
      <p>Phía trên tầng nhiệt quyển, <b>tầng ngoài (exosphere)</b> mỏng nhạt dần vào không gian. Các ranh giới thay đổi: tầng đối lưu dày hơn ở trên xích đạo so với trên các cực.</p>
      <p><b>Vì sao lại ngoằn ngoèo?</b> Tầng đối lưu được làm nóng từ bên dưới, bởi mặt đất, nên nó lạnh dần lên trên, khoảng ${M.LAPSE} °C mỗi km trong khí quyển chuẩn. Ở tầng bình lưu, ozone (O<sub>3</sub>, ${M.OZONE.lo}–${M.OZONE.hi} km, xanh dương) hấp thụ tia cực tím và làm ấm không khí, nên nhiệt độ lại tăng. Tầng trung quyển có ít thứ hấp thụ ánh sáng Mặt Trời và lạnh dần lên trên. Ở tầng nhiệt quyển, ít phân tử ở đó hấp thụ bức xạ năng lượng cao nhất của Mặt Trời và đạt nhiệt độ rất cao.</p>
      <p>Tầng ozone bảo vệ sự sống khỏi bức xạ cực tím gây hại DNA. Các khí nhà kính của tầng đối lưu, hơi nước, CO<sub>2</sub>, methane và các khí khác, giữ cho bề mặt Trái Đất đủ ấm cho sự sống.</p>`,
    cam: { target: [ST.atmos - 0.4, -0.1, 0], az: 0, el: 4, dist: 46 }, lit: 'tcurve', look: {}, scene: 'atmos',
    fig: "Nhiệt độ xuyên khí quyển",
  },
  {
    kicker: '4.5', title: "Các kiểu gió toàn cầu", sub: "sự đun nóng không đều và Trái Đất quay",
    body: `
      <p class="lede">Gió toàn cầu bắt đầu từ ánh sáng Mặt Trời. Nó mạnh nhất ở xích đạo, nên không khí ở đó được làm nóng nhiều nhất, trở nên ít đặc hơn và bốc lên; không khí ở các cực lạnh và đặc và chìm xuống. Không khí chảy từ áp suất cao sang thấp để cân bằng chênh lệch.</p>
      <p><b>Ba hoàn lưu ở mỗi bán cầu.</b> Ở xích đạo, không khí ấm, ẩm bốc lên, nguội đi và trút nước thành mưa lớn: rừng mưa nhiệt đới. Ở trên cao nó chảy về phía hai cực và chìm xuống gần 30° N và S dưới dạng không khí khô, nên nhiều sa mạc lớn của thế giới nằm gần 30° (Sahara, Ả Rập, Úc). Vòng này là <b>hoàn lưu Hadley</b> (đỏ). Gần 60°, không khí lại bốc lên, mang mưa, và ở các cực nó chìm xuống: <b>hoàn lưu cực</b>. Giữa chúng, <b>hoàn lưu Ferrel</b> quay theo chiều ngược lại.</p>
      <p><b>Hiệu ứng Coriolis.</b> Trái Đất quay về phía đông, nên không khí chuyển động trên bề mặt của nó bị lệch sang phải ở Bắc bán cầu và sang trái ở Nam bán cầu. Không khí quay về xích đạo dọc mặt đất bị xoay thành <b>gió mậu dịch</b>, thổi từ đông bắc (phía nam xích đạo thì từ đông nam). Không khí chảy về phía cực giữa 30° và 60° thành <b>gió tây ôn đới</b>; không khí rời các cực thành <b>gió đông vùng cực</b>.</p>
      <table class="data">
        <tr><th>vĩ độ</th><th>gió bề mặt</th><th>không khí</th><th>khí hậu</th></tr>
        <tr><td>0°</td><td>lặng gió (vùng lặng gió xích đạo)</td><td>bốc lên</td><td>ẩm ướt</td></tr>
        <tr><td>0–30°</td><td>gió mậu dịch</td><td></td><td></td></tr>
        <tr><td>30°</td><td>lặng gió</td><td>chìm xuống</td><td>khô</td></tr>
        <tr><td>30–60°</td><td>gió tây ôn đới</td><td></td><td></td></tr>
        <tr><td>60°</td><td></td><td>bốc lên</td><td>ẩm ướt</td></tr>
        <tr><td>60–90°</td><td>gió đông vùng cực</td><td></td><td></td></tr>
      </table>
      <p>Những cơn gió này mang nhiệt từ vùng nhiệt đới về phía các cực, thúc đẩy các dòng hải lưu bề mặt, và quyết định nơi mưa, nên chúng định hình mô hình của các biome.</p>`,
    cam: { target: [ST.winds + 0.9, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'hadley', look: {}, scene: 'winds',
    fig: "Các hoàn lưu khí quyển",
  },
  {
    kicker: '4.6', title: "Lưu vực", sub: "toàn bộ đất thoát nước về một nơi",
    body: `
      <p class="lede">Một <b>lưu vực</b> (vùng thoát nước) là toàn bộ đất thoát nước vào một vùng nước: một dòng suối, một con sông, một hồ hay một vịnh. Biên của nó là các <b>đường phân thủy</b>, đỉnh sống núi nơi mưa rơi một bên chảy về một cửa ra và mưa bên kia chảy về cửa khác.</p>
      <p><b>Hình.</b> Giọt mưa đi theo đường dốc nhất xuống dưới. Mọi giọt bên trong các đường phân thủy đỏ đều vào suối và rời đi qua hồ ở cửa ra; một giọt rơi ngay bên kia đường phân thủy thì chảy về lưu vực kế bên.</p>
      <p>Các lưu vực lồng nhau: lưu vực nhỏ thoát vào lưu vực lớn hơn. Lưu vực của Vịnh Chesapeake phủ khoảng ${k(M.CHESAPEAKE.mi2)} dặm vuông ở sáu bang và Washington, D.C.</p>
      <p><b>Điều định hình một lưu vực.</b> Diện tích, chiều dài và độ dốc, đất và thảm thực vật của nó quyết định nước tới suối nhanh thế nào. Đất dốc, trần hoặc lát nhựa đưa nước đi nhanh thành dòng chảy tràn, mang theo bùn cát và chất ô nhiễm; rừng và đất ngập nước làm chậm nó, lọc nó và để nó thấm vào bổ sung nước ngầm.</p>
      <p><b>Hoạt động của con người ở bất cứ đâu trong lưu vực đều tới được cửa ra của nó.</b> Phân bón và phân chuồng từ nông trại mang nitrogen và phosphorus xuôi dòng (nuôi tảo nở hoa trong vịnh); phát quang rừng và lát đất cho thành phố thêm bùn cát và làm lũ lên cao và nhanh hơn; khai khoáng và công nghiệp thêm kim loại độc.</p>
      <p><b>Ví dụ</b> (giả định). ${F(M.STORM.cm)} cm mưa rơi trên một lưu vực ${M.STORM.km2} km²:</p>
      <div class="eq">${tex(String.raw`${M.STORM.km2}\ \text{km}^2 \times 10^6\ \tfrac{\text{m}^2}{\text{km}^2} \times ${M.STORM.cm / 100}\ \text{m} = ${k(M.STORM_M3)}\ \text{m}^3`)}</div>
      <p>Nếu ${pct(M.STORM.runoff)} chảy tràn thay vì thấm vào, ${k(M.STORM_RUNOFF)} m³ tới suối.</p>`,
    cam: { target: [ST.shed, 0.3, 0.4], az: 12, el: 36, dist: 34 }, lit: 'divide', look: {}, scene: 'shed',
    fig: "Một lưu vực và các đường phân thủy của nó",
  },
  {
    kicker: '4.7', title: "Bức xạ Mặt Trời và các mùa của Trái Đất", sub: "góc của ánh sáng, và độ nghiêng của trục",
    body: `
      <p class="lede"><b>Bức xạ Mặt Trời tới (insolation)</b> là bức xạ Mặt Trời đến bề mặt Trái Đất. Nó mạnh nhất ở nơi Mặt Trời ở cao trên đỉnh đầu, và yếu dần về phía các cực.</p>
      <p><b>Góc.</b> Một chùm ánh sáng Mặt Trời chiếu thẳng xuống đất làm sáng một mảng nhỏ nhất. Khi Mặt Trời thấp hơn, cùng chùm đó trải ra trên một mảng lớn hơn (hình nhỏ), và nó đi qua nhiều khí quyển hơn trên đường tới. Năng lượng trên mỗi mét vuông giảm tỉ lệ với sin của độ cao Mặt Trời. Ở đỉnh khí quyển, chiếu thẳng, ánh sáng Mặt Trời cung cấp khoảng ${k(M.SOLAR)} W/m².</p>
      <p><b>Các mùa.</b> Trục Trái Đất nghiêng ${M.TILT}° và luôn chỉ cùng một hướng trong không gian khi Trái Đất quay quanh Mặt Trời (trục đỏ). Vào khoảng hạ chí, Bắc bán cầu ngả về phía Mặt Trời: Mặt Trời lên cao lúc giữa trưa, ngày dài, và ở đó là mùa hè còn phía nam là mùa đông. Sáu tháng sau, phía nam ngả về phía Mặt Trời. Vào các ngày phân, không bên nào ngả, và Mặt Trời ở trên đỉnh đầu tại xích đạo.</p>
      <p>Độ cao Mặt Trời giữa trưa ở vĩ độ <i>φ</i>, khi Mặt Trời ở trên đỉnh đầu tại vĩ độ <i>δ</i>, là 90° − |<i>φ</i> − <i>δ</i>|. Ở ${M.SUN.lat}° N:</p>
      <table class="data">
        <tr><th>ngày</th><th>Mặt Trời ở đỉnh đầu tại</th><th>độ cao Mặt Trời giữa trưa</th><th>năng lượng trên mỗi m² mặt đất</th></tr>
        ${S.map(x => `<tr><td>${x.n}</td><td>${x.d ? lat(x.d) : "0° (xích đạo)"}</td><td>${F(x.e)}°</td><td>${pct(x.i)} so với chiếu thẳng</td></tr>`).join('')}
      </table>
      <p>Khoảng cách không gây ra các mùa: Trái Đất gần Mặt Trời nhất vào đầu tháng 1 (khoảng ${M.ORBIT.peri} triệu km) và xa nhất vào đầu tháng 7 (khoảng ${M.ORBIT.aph} triệu km), trong mùa đông và mùa hè ở bắc bán cầu.</p>`,
    cam: { target: [ST.sun + 4.6, -0.2, 0], az: 0, el: 30, dist: 54 }, lit: 'axis', look: {}, scene: 'sun',
    fig: "Các mùa",
  },
  {
    kicker: '4.8', title: "Địa lý và khí hậu của Trái Đất", sub: "núi, đại dương và bóng mưa",
    body: `
      <p class="lede"><b>Thời tiết</b> là trạng thái của khí quyển trong vài giờ và vài ngày; <b>khí hậu</b> là kiểu mẫu dài hạn của nhiệt độ và lượng giáng thủy. Khí hậu phụ thuộc vào vĩ độ, gió toàn cầu, hải lưu, khoảng cách tới biển, độ cao và địa hình.</p>
      <p><b>Bóng mưa.</b> Không khí ẩm từ đại dương, bị đẩy vào một dãy núi, bị buộc đi lên sườn <b>đón gió</b>. Không khí bốc lên giãn nở và nguội đi; khi nguội tới điểm sương, hơi nước của nó ngưng tụ thành mây và rơi xuống thành mưa hoặc tuyết. Đã mất hơi ẩm, không khí chìm xuống sườn <b>khuất gió</b>, bị nén và ấm lên, và vùng đất phía bên kia khô: một sa mạc trong bóng mưa của dãy núi, như Great Basin ở phía đông Sierra Nevada, hay thảo nguyên Patagonia ở phía đông dãy Andes.</p>
      <p><b>Hình</b> dùng các tốc độ điển hình: không khí chưa bão hòa nguội đi khoảng ${R.dry} °C mỗi km khi bốc lên; khi mây hình thành, sự ngưng tụ tỏa nhiệt và nó chỉ nguội khoảng ${R.wet} °C mỗi km. Không khí ở ${R.T0} °C tại mực nước biển đạt tới chân mây ở độ cao ${R.base} km:</p>
      <div class="eq">${tex(String.raw`${R.T0} - ${R.dry}(${R.base}) - ${R.wet}(${R.peak - R.base}) = ${F(M.SUMMIT_T, 0)}\ ^\circ\text{C at the ${R.peak} km summit}`)}</div>
      <p>Chìm xuống khô, nó ấm lên ${R.dry} °C mỗi km suốt chặng đi xuống: ${F(M.SUMMIT_T, 0)} + ${R.dry * R.peak} = ${M.LEE_T} °C khi về mực nước biển, ấm hơn và khô hơn nhiều so với lúc bắt đầu.</p>
      <p><b>Đại dương.</b> Nước có nhiệt dung riêng cao, khoảng ${M.HEAT.water} J/(g·°C) so với khoảng ${M.HEAT.soil} của đất khô, nên nó nóng lên và nguội đi chậm: vùng ven biển có mùa hè và mùa đông ôn hòa hơn nội địa lục địa ở cùng vĩ độ. Hải lưu cũng chuyển nhiệt: Dòng Gulf Stream mang nước ấm lên phía bắc và giữ cho Tây Âu ôn hòa so với vĩ độ của nó.</p>
      <p><b>Độ cao.</b> Không khí nguội đi theo độ cao, nên khí hậu miền núi mát hơn vùng đất thấp xung quanh.</p>`,
    cam: { target: [ST.shadow, 1.0, 0], az: 8, el: 10, dist: 42 }, lit: 'parcel', look: {}, scene: 'shadow',
    fig: "Một bóng mưa",
  },
  {
    kicker: '4.9', title: "El Niño và La Niña", sub: "những dao động của Thái Bình Dương, và thời tiết thế giới",
    body: `
      <p class="lede"><b>El Niño–Dao động Nam (ENSO)</b> là một chu kì tự nhiên của vùng nhiệt đới Thái Bình Dương: cứ 2 đến 7 năm gió và nước bề mặt của nó dao động từ kiểu này sang kiểu khác, và thời tiết khắp thế giới thay đổi theo.</p>
      <p><b>Một năm bình thường (trung tính).</b> Gió mậu dịch thổi từ đông sang tây dọc xích đạo và dồn nước bề mặt ấm lên ở tây Thái Bình Dương, gần Indonesia và Úc. Ở đó ranh giới giữa nước bề mặt ấm và nước sâu lạnh, <b>tầng nhảy nhiệt (thermocline)</b>, nằm sâu khoảng ${M.WEST_M} m; ngoài khơi Nam Mỹ nó chỉ sâu khoảng ${M.EAST_M} m. Ngoài khơi Peru, khi gió đẩy nước bề mặt đi, nước lạnh, giàu chất dinh dưỡng <b>trồi lên</b> từ bên dưới và nuôi một số ngư trường giàu nhất trên Trái Đất. Nước ấm ở phía tây nuôi không khí bốc lên và mưa lớn.</p>
      <p><b>El Niño.</b> Gió mậu dịch yếu đi, thậm chí đảo chiều. Nước ấm lan sang phía đông qua Thái Bình Dương và tầng nhảy nhiệt phẳng đi, nên nước trồi ngoài khơi Nam Mỹ chỉ mang lên nước ấm. Ngư trường sụp đổ; Peru và Ecuador bị lũ; Indonesia và Úc bị hạn hán và cháy rừng; miền nam Hoa Kỳ thường có mùa đông ẩm hơn. Nhiệt độ trung bình toàn cầu tăng trong một thời gian.</p>
      <p><b>La Niña</b> thì ngược lại: gió mậu dịch mạnh hơn, nước lạnh hơn và nước trồi nhiều hơn ở phía đông, mưa lớn hơn ở phía tây, và thường hạn hán khắp miền nam Hoa Kỳ.</p>
      <p>NOAA tuyên bố điều kiện El Niño khi nhiệt độ mặt biển ở trung tâm xích đạo Thái Bình Dương (vùng Niño 3.4) cao hơn trung bình ít nhất ${M.ENSO.thr} °C, và La Niña khi thấp hơn ít nhất ${M.ENSO.thr} °C. Hình lặp qua trung tính, El Niño, trung tính và La Niña.</p>`,
    cam: { target: [ST.enso + 0.5, -0.4, 0], az: 12, el: 12, dist: 42 }, lit: 'warm', look: {}, scene: 'enso',
    fig: "Thái Bình Dương xích đạo",
  },
];

const samp = s => M.pctRound(M.sample(s.c));
const day = s => M.dayOf(s.c);
export const PLATES = {
  // 4.1
  ocean: { text: "Thạch quyển đại dương: basalt tạo ra ở sống núi, càng già, càng lạnh (và sâu) khi đi càng xa. Ở rãnh nó đủ đặc để chìm vào lớp phủ.", facts: () => [["từ sống núi tới rãnh", `${k(M.RIDGE_KM)} km`], ["tuổi tại rãnh", `${M.TRENCH_AGE} triệu năm`]] },
  west: { text: "Mảng ở phía bên kia sống núi, di chuyển ra xa với cùng tốc độ. Các sọc từ của nó phản chiếu những sọc ở phía gần.", facts: () => [['spreading', `${M.SPREAD.rate} cm/yr`]] },
  cont: { text: "Vỏ lục địa dày hơn và ít đặc hơn vỏ đại dương, nên khi hai loại hội tụ, mảng đại dương chìm xuống bên dưới nó. Dung thể bốc lên từ phiến chìm xây nên núi lửa ở rìa lục địa.", facts: () => [] },
  mantle: { text: "Quyển mềm: đá rắn đủ nóng để chảy rất chậm. Đối lưu ở đây mang nhiệt ra khỏi Trái Đất và làm các mảng phía trên chuyển động.", facts: () => [] },
  sea: { text: "Đại dương phía trên các mảng. Nó nông nhất ở trên sống núi trẻ, nóng và sâu nhất ở rãnh.", facts: () => [] },
  ridge: { text: "Một ranh giới phân kì. Macma trồi lên vào khe hở khi các mảng tách ra và nguội thành đáy biển mới, ghi lại từ trường của thời đó.", facts: () => [['type', 'divergent']] },
  melt: { text: "Nước bị ép ra từ mảng chìm hạ điểm nóng chảy của lớp phủ phía trên nó. Macma bốc lên nuôi các núi lửa.", facts: () => [['type', 'convergent']] },
  quakes: { text: "Động đất xảy ra ở nơi các mảng nghiến qua nhau, ngày càng sâu dọc theo phiến chìm.", facts: () => [] },
  motion: { text: "Các mảng di chuyển vài centimét mỗi năm: chậm, nhưng qua hàng triệu năm đủ để mở ra và đóng lại đại dương.", facts: () => [['example', `${k(M.AGE_EX.km)} km trong ${M.ageMyr(M.AGE_EX.km)} triệu năm`]] },
  // 4.2
  ...Object.fromEntries(H.map(h => [h.key, { text: `${h.name}: ${h.what}.`, facts: () => [['depth', `${h.top}–${h.bot} cm`]] }])),
  grass: { text: "Lớp phủ thực vật bảo vệ đất: lá làm giảm tác động của hạt mưa, rễ giữ đất, và xác thực vật chết bổ sung mùn.", facts: () => [["xói mòn, có cỏ", `${M.EROSION.grass} t/ha/yr`]] },
  rain: { text: "Mưa hoặc thấm vào đất hoặc chảy tràn trên bề mặt. Đất trần, bị nén hoặc lát nhựa đưa nhiều hơn của nó đi thành dòng chảy tràn.", facts: () => [] },
  infil: { text: "Nước thấm xuống mang các khoáng chất hòa tan và sét mịn ra khỏi các tầng trên (rửa trôi) và lắng chúng ở tầng B.", facts: () => [] },
  erosion: { text: "Đất mặt bị dòng chảy tràn từ đất trần cuốn đi. Tầng A, lớp phì nhiêu nhất, mất đi trước.", facts: () => [["đất trần", `${M.EROSION.bare} t/ha/yr`], ["1 cm đất mặt bị mất trong", `${M.YEARS_PER_CM.bare} years`]] },
  stream: { text: "Đất bị xói mòn thành trầm tích: nó làm đục nước, vùi sỏi nơi cá đẻ trứng, và mang theo chất dinh dưỡng và thuốc trừ sâu.", facts: () => [] },
  // 4.3
  triangle: { text: "Tam giác kết cấu đất của USDA. Mỗi cạnh là một cỡ hạt từ 0 đến 100%; mỗi điểm bên trong là một hỗn hợp của ba loại.", facts: () => [] },
  classes: { text: "Mười hai lớp kết cấu, từ cát đến sét. Đất thịt nằm ở giữa: hỗn hợp cát, bột và sét.", facts: () => [] },
  sample: { text: "Điểm của mẫu. Đọc sét ngang sang cạnh trái, bột dọc theo các đường song song với cạnh trái, và cát dọc theo các đường song song với cạnh phải.", facts: s => { const [a, b, c] = samp(s); return [['sand', `${a}%`], ['silt', `${b}%`], ['clay', `${c}%`], ['class', M.texture(a, b, c)]]; } },
  jar: { text: "Thử bằng lọ: lắc đất trong nước và để lắng. Cát chìm trong khoảng một phút, bột trong vài giờ, sét có thể mất một ngày hoặc hơn.", facts: () => [] },
  sandL: { text: "Cát: hạt lớn nhất, 0.05 đến 2 mm. Lỗ rỗng lớn: nước thoát nhanh và giữ ít chất dinh dưỡng.", facts: s => [['share', `${samp(s)[0]}%`]] },
  siltL: { text: "Bột: 0.002 đến 0.05 mm, ở giữa cát và sét về mọi tính chất.", facts: s => [['share', `${samp(s)[1]}%`]] },
  clayL: { text: "Sét: dưới 0.002 mm. Lỗ rỗng nhỏ li ti giữ nước chặt và thoát chậm; bề mặt tích điện giữ các cation dinh dưỡng.", facts: s => [['share', `${samp(s)[2]}%`]] },
  // 4.4
  ...Object.fromEntries(M.LAYERS.map(L => [L.key, { text: `${L.name}: từ khoảng ${L.lo} đến ${L.hi} km${L.key === 'thermo' ? " và cao hơn" : ''}; nhiệt độ ${L.trend}.`, facts: () => [['altitude', `${L.lo}–${L.hi} km`], ["đỉnh tầng", `${F(M.tempAt(L.hi), 0)} °C`]] }])),
  ozone: { text: "Tầng ozone, nơi O₃ tập trung. Nó hấp thụ phần lớn bức xạ cực tím của Mặt Trời, làm ấm tầng bình lưu và che chắn sự sống bên dưới.", facts: () => [['altitude', `${M.OZONE.lo}–${M.OZONE.hi} km`]] },
  tcurve: { text: "Nhiệt độ theo độ cao trong Khí quyển Chuẩn Hoa Kỳ (1976). Mỗi lần đổi hướng đánh dấu rìa của một tầng.", facts: () => [["mực nước biển", `${M.PROFILE[0][1]} °C`], ['tropopause', `${M.PROFILE[1][1]} °C ở ${M.PROFILE[1][0]} km`], ['mesopause', `${M.PROFILE[7][1]} °C ở ${M.PROFILE[7][0]} km`]] },
  probe: { text: "Một số đo ở một độ cao, như một khinh khí cầu hay tên lửa sẽ đo trên đường đi lên.", facts: s => { const z = M.altitude(s.c); return [['altitude', `${F(z, 0)} km`], ['temperature', `${F(M.tempAt(z), 0)} °C`], ['layer', M.layerAt(z).name.toLowerCase()]]; } },
  n2: { text: "Nitrogen, N₂: phần lớn không khí, và không phản ứng hóa học. Vi khuẩn cố định nó thành dạng sinh vật dùng được.", facts: () => [["tỉ lệ trong không khí khô", `${M.AIR[0][2]}%`]] },
  o2: { text: "Oxygen, O₂, do quang hợp tạo ra và được dùng trong hô hấp và sự cháy.", facts: () => [["tỉ lệ trong không khí khô", `${M.AIR[1][2]}%`]] },
  ar: { text: "Argon, một khí trơ, chiếm gần hết 1% còn lại. Carbon dioxide là một tỉ lệ nhỏ nhưng là khí nhà kính mạnh.", facts: () => [['argon', `${M.AIR[2][2]}%`], ['CO₂', `khoảng ${M.CO2_PPM} ppm`]] },
  // 4.5
  globe: { text: "Trái Đất, được đun nóng mạnh nhất ở xích đạo, nơi ánh sáng Mặt Trời tới gần như thẳng góc, và quay về phía đông.", facts: () => [] },
  hadley: { text: "Các hoàn lưu Hadley: không khí bốc lên ở xích đạo, chảy về phía cực ở trên cao, chìm xuống gần 30° và quay về dọc mặt đất thành gió mậu dịch.", facts: s => { const p = M.hadleyPhase(M.frac(s.c / M.WIND.run)); return [['parcel', `${F(p.lat, 0)}° N`], ['now', p.stage]]; } },
  ferrel: { text: "Các hoàn lưu Ferrel, giữa 30° và 60°: được các hoàn lưu hai bên dẫn động, chìm ở 30° và bốc lên ở 60°.", facts: () => [] },
  polar: { text: "Các hoàn lưu cực: không khí lạnh, đặc chìm trên các cực và lan về phía 60°, nơi nó gặp không khí ôn hòa hơn và bốc lên.", facts: () => [] },
  trades: { text: "Gió mậu dịch: không khí bề mặt chảy ngược về xích đạo, bị hiệu ứng Coriolis xoay về phía tây. Từ đông bắc ở phía bắc, đông nam ở phía nam.", facts: () => [['latitudes', '0–30°']] },
  westerlies: { text: "Gió tây ôn đới: không khí bề mặt chảy về phía cực giữa 30° và 60°, bị xoay về phía đông. Chúng mang thời tiết qua Bắc Mỹ và châu Âu từ tây sang đông.", facts: () => [['latitudes', '30–60°']] },
  easterlies: { text: "Gió đông vùng cực: không khí lạnh chảy ra xa các cực, bị xoay về phía tây.", facts: () => [['latitudes', '60–90°']] },
  // 4.6
  land: { text: "Bề mặt đất. Nước luôn chảy xuống dốc, nên hình dạng của đất quyết định mỗi giọt đi đâu.", facts: () => [] },
  streamS: { text: "Dòng suối và hồ ở cửa ra: mọi giọt rơi bên trong các đường phân thủy đều đi qua đây.", facts: () => [["dòng chảy tràn do bão (giả định)", `${k(M.STORM_RUNOFF)} m³`]] },
  divide: { text: "Các đường phân thủy: những đường sống núi bao quanh lưu vực. Mưa rơi ở một trong hai bên chảy về cửa ra khác nhau.", facts: () => [] },
  inside: { text: "Mưa bên trong các đường phân thủy. Bất cứ gì nó mang theo trên đường, đất, phân bón, dầu từ đường, đều kết thúc ở cửa ra.", facts: () => [] },
  outside: { text: "Mưa ngay bên kia đường phân thủy chảy theo hướng khác, vào lưu vực lân cận.", facts: () => [] },
  // 4.7
  sunS: { text: "Mặt Trời. Ánh sáng của nó tới Trái Đất dưới dạng các tia gần như song song.", facts: () => [["ở đỉnh khí quyển", `${k(M.SOLAR)} W/m²`]] },
  orbit: { text: "Quỹ đạo của Trái Đất gần như tròn. Trái Đất gần Mặt Trời nhất vào đầu tháng 1, nên khoảng cách không thể giải thích các mùa.", facts: () => [['closest', `${M.ORBIT.peri} triệu km`], ['farthest', `${M.ORBIT.aph} triệu km`]] },
  earth: { text: "Trái Đất với xích đạo, các chí tuyến và các vòng cực. Các chí tuyến đánh dấu Mặt Trời có thể ở thiên đỉnh xa đến đâu về phía bắc và phía nam.", facts: s => [['date', M.dateOf(day(s))]] },
  axis: { text: `Trục của Trái Đất, nghiêng ${M.TILT}° và luôn hướng về cùng một phía. Chấm đỏ đánh dấu nơi Mặt Trời ở thẳng trên đầu.`, facts: s => { const d = M.decl(day(s)); return [['date', M.dateOf(day(s))], ["Mặt Trời ở thiên đỉnh tại", lat(d)]]; } },
  rays: { text: "Ánh sáng Mặt Trời đến từ Mặt Trời.", facts: () => [] },
  ground: { text: `Mặt đất phẳng ở ${M.SUN.lat}° B.`, facts: s => [["độ cao Mặt Trời lúc trưa", `${F(M.noonElev(M.SUN.lat, M.decl(day(s))))}°`]] },
  beam: { text: "Một chùm ánh sáng Mặt Trời có bề rộng cố định: cùng một năng lượng, bất kể ngày nào.", facts: () => [] },
  patch: { text: "Mặt đất mà chùm sáng chiếu tới. Diện tích của nó bằng 1/sin của độ cao Mặt Trời nhân với diện tích chùm, nên năng lượng trên mỗi mét vuông bằng sin của độ cao Mặt Trời nhân với giá trị khi chiếu vuông góc.", facts: s => { const e = M.noonElev(M.SUN.lat, M.decl(day(s))); return [["mảng / chùm", F(1 / M.intensity(e), 2)], ["năng lượng trên mỗi m²", `${pct(M.intensity(e))} so với khi chiếu vuông góc`]]; } },
  // 4.8
  sea2: { text: "Đại dương, nơi không khí thu hơi nước.", facts: () => [] },
  range: { text: "Một dãy núi chắn ngang hướng gió thịnh hành, buộc không khí phải trồi lên qua nó.", facts: () => [['height', `${R.peak} km`]] },
  forest: { text: "Sườn đón gió nhận mưa, và nuôi rừng.", facts: () => [] },
  cloud: { text: "Mây hình thành ở nơi không khí đang trồi lên đã nguội đủ để hơi nước của nó ngưng tụ.", facts: () => [["chân mây", `${R.base} km`]] },
  rainR: { text: "Mưa ở phía đón gió: nước mà không khí mang từ đại dương tới.", facts: () => [] },
  parcel: { text: "Một khối không khí. Khi trồi lên, nó nở ra và lạnh đi; khi đã bão hòa, nó lạnh đi chậm hơn, vì sự ngưng tụ giải phóng nhiệt. Khi chìm xuống, nó bị nén và ấm lên.", facts: s => { const x = M.parcelX(M.frac(s.c / R.run)); return [["độ cao của mặt đất", `${F(M.ground(x), 1)} km`], ['temperature', `${F(M.parcelT(x), 0)} °C`]]; } },
  // 4.9
  cold: { text: "Nước lạnh bên dưới tầng nhiệt phân: đặc và giàu chất dinh dưỡng từ sự phân hủy của chất hữu cơ chìm xuống.", facts: () => [] },
  warm: { text: "Lớp bề mặt ấm. Gió mậu dịch dồn nó về phía tây; khi chúng yếu đi, nó lan sang phía đông.", facts: s => { const e = M.enso(s.c); return [["Dị thường Niño 3.4 (mô hình)", `${M.anomaly(e) >= 0 ? '+' : '−'}${F(Math.abs(M.anomaly(e)))} °C`], ['state', M.phase(M.anomaly(e))]]; } },
  thermocline: { text: "Tầng nhiệt phân, nơi nhiệt độ giảm nhanh theo độ sâu. Nó nghiêng lên về phía đông vào năm bình thường và phẳng ra trong El Niño.", facts: s => { const e = M.enso(s.c); return [['west', `${k(M.thermo(-M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m`], ['east', `${k(M.thermo(M.ENSO.halfW, e) * M.ENSO.mPerUnit)} m`]]; } },
  asia: { text: "Indonesia và miền bắc Úc: mưa khi nước ấm nằm gần, hạn hán trong El Niño.", facts: () => [] },
  samerica: { text: "Peru và Ecuador: thường khô, với nước lạnh trồi lên ngoài khơi; ngập lụt trong những năm El Niño.", facts: () => [] },
  tradesE: { text: "Gió mậu dịch, thổi từ đông sang tây dọc theo xích đạo. Chúng yếu đi trong El Niño và mạnh lên trong La Niña.", facts: s => [['strength', `${pct(Math.max(0, M.trades(M.enso(s.c))))} so với bình thường`]] },
  upwell: { text: "Nước trồi ngoài khơi Nam Mỹ: khi nước bề mặt bị đẩy về phía tây, nước lạnh, giàu chất dinh dưỡng trồi lên thay thế, nuôi sinh vật phù du và nghề cá cơm.", facts: () => [] },
  storms: { text: "Không khí trồi lên và mưa lớn nằm trên vùng nước ấm nhất. Trong El Niño chúng dịch chuyển sang phía đông tới trung tâm Thái Bình Dương.", facts: () => [] },
};
export const PRACTICE = {};   // the paid questions are in problems/earthsystems.mjs
