// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');                 // 10,000
const pct = x => `${Math.round(x * 100)}%`;
const C = M.CBUDGET, WF = M.WFLUX, H = M.HOPPER;

export const PAGES = [
  {
    kicker: "Chương 1", title: "Thế giới sống: hệ sinh thái", sub: "năng lượng chảy và vật chất tuần hoàn như thế nào",
    body: `
      <p class="lede">Một hệ sinh thái là mọi sinh vật trong một khu vực cùng với thế giới vô sinh mà chúng phụ thuộc vào. Chương này theo dõi hai thứ đi qua nó: năng lượng, chảy một chiều, và vật chất, đi vòng quanh.</p>
      <p>Hình là một tháp năng lượng. Sinh vật sản xuất thu khoảng ${M.SUN_CAPTURED}% ánh sáng Mặt Trời đến chúng, ở đây là ${k(M.pEnergy(0))} kcal trên mỗi mét vuông mỗi năm. Mỗi bậc phía trên chỉ giữ khoảng ${pct(M.RULE)} của bậc bên dưới; phần còn lại rời đi dưới dạng nhiệt (màu đỏ). Đó là lý do đỉnh tháp rất nhỏ.</p>
      <p>Chương bắt đầu với cách các loài tương tác và chúng sống ở đâu: các quần xã sinh vật trên cạn và dưới nước, do khí hậu, ánh sáng và chất dinh dưỡng quyết định. Sau đó chương theo dõi các nguyên tử carbon, nitrogen, phosphorus và nước qua các chu trình của chúng giữa sinh vật, không khí, nước và đá. Cuối cùng, nó theo dõi năng lượng: sinh vật sản xuất thu được bao nhiêu, nó truyền lên các bậc dinh dưỡng thế nào, và các chuỗi thức ăn đan xen thành lưới ra sao.</p>`,
    cam: { target: [ST.pyr - 0.2, -0.8, 0], az: 24, el: 20, dist: 32 }, lit: 'heatP', look: {}, scene: 'pyr',
    fig: "Năng lượng qua một hệ sinh thái",
  },
  {
    kicker: '1.1', title: "Giới thiệu về hệ sinh thái", sub: "các loài tương tác thế nào, và cạnh tranh được giảm bớt ra sao",
    body: `
      <p class="lede">Một <b>hệ sinh thái</b> là toàn bộ sinh vật trong một khu vực cùng với các thành phần vô sinh (phi sinh học) mà chúng phụ thuộc vào: nước, đất, không khí, ánh sáng Mặt Trời và nhiệt độ. Các thành phần sống (sinh học) gắn với nhau bởi ai ăn ai và ai cạnh tranh với ai.</p>
      <p>Trong <b>sự săn mồi</b>, một kẻ săn mồi ăn một sinh vật khác, con mồi của nó. <b>Cộng sinh</b> là tương tác gần gũi, lâu dài giữa hai loài; ba kiểu của nó là cộng sinh hai bên cùng có lợi, hội sinh và ký sinh.</p>
      <table class="data">
        <tr><th>tương tác</th><th>loài 1</th><th>loài 2</th><th>ví dụ</th></tr>
        ${M.INTERACTIONS.map(([n, a, b, e]) => `<tr><td>${n}</td><td>${a}</td><td>${b}</td><td>${e}</td></tr>`).join('')}
      </table>
      <p>(+ được lợi, − bị hại, 0 không bị ảnh hưởng.) Một ký sinh trùng thường ăn vật chủ của nó mà không giết nhanh; một kẻ săn mồi giết con mồi của nó.</p>
      <p><b>Cạnh tranh</b> xảy ra bất cứ khi nào một nguồn lực bị giới hạn: thức ăn, nước, ánh sáng, chỗ làm tổ. Nó có thể giữa các thành viên của một loài hoặc giữa các loài khác nhau, và gây hại cho cả hai bên, vì mỗi bên nhận được ít hơn khi ở một mình.</p>
      <p><b>Phân chia nguồn lực</b> làm giảm cạnh tranh: các loài chia một nguồn lực bằng cách dùng nó theo những cách, ở những nơi hoặc vào những thời điểm khác nhau.</p>
      <ul>
        <li><b>Theo thời gian:</b> vào các thời điểm khác nhau, như diều hâu săn ban ngày và cú săn ban đêm.</li>
        <li><b>Theo không gian:</b> ở các nơi khác nhau, như các loài chim chích trong hình.</li>
        <li><b>Theo hình thái:</b> với các đặc điểm cơ thể khác nhau, như chim sẻ có mỏ vừa với hạt có kích thước khác nhau.</li>
      </ul>
      <p><b>Hình.</b> Nhiều loài chim chích ăn côn trùng trong cùng các khu rừng vân sam. Vào những năm 1950, Robert MacArthur theo dõi nơi mỗi loài kiếm ăn. Chim chích Cape May (màu đỏ) kiếm ăn chủ yếu gần đỉnh và các đầu mút ngoài. Chim chích ngực hạt dẻ (bay-breasted, màu xanh lam) kiếm ăn ở giữa, gần thân cây. Chim chích mông vàng (yellow-rumped, màu đen) kiếm ăn thấp trên cây. Chúng chia sẻ cây, nhưng mỗi loài có phần riêng của mình.</p>`,
    cam: { target: [ST.part + 1.4, -0.1, 0], az: 18, el: 10, dist: 27 }, lit: 'capemay', look: {}, scene: 'part',
    fig: "Các loài chim chích chia nhau một cây vân sam",
  },
  {
    kicker: '1.2', title: "Các quần xã sinh vật trên cạn", sub: "nhiệt độ và giáng thủy quyết định cái gì mọc lên",
    body: `
      <p class="lede">Một <b>quần xã sinh vật (biome)</b> là một vùng rộng lớn mà thực vật và động vật thích nghi với khí hậu của nó. Trên cạn, hai con số quan trọng nhất là nhiệt độ trung bình và giáng thủy hằng năm.</p>
      <p><b>Hình</b> là một biểu đồ khí hậu. Mỗi đĩa là một nơi điển hình trong một quần xã sinh vật, được đặt theo nhiệt độ trung bình năm (theo chiều ngang) và giáng thủy (theo chiều lên). Điểm đỏ ghé thăm lần lượt từng nơi. Các khoảng thực tế rộng và chồng lấn: một quần xã sinh vật là một kiểu mẫu, không phải một hàng rào.</p>
      <table class="data">
        <tr><th>quần xã sinh vật</th><th>°C</th><th>cm/năm</th><th>điều gì đặc trưng cho nó</th></tr>
        ${M.BIOMES.map(b => `<tr><td>${b.name}</td><td>${F(b.temp, 0)}</td><td>${b.precip}</td><td>${b.note}</td></tr>`).join('')}
      </table>
      <p>Đọc biểu đồ theo hai hướng. Đi lên ở nhiệt độ cố định, mưa nhiều hơn nghĩa là thực vật nhiều hơn và cao hơn: ở khoảng 10 °C, đồng cỏ nhường chỗ cho rừng theo mùa rồi rừng mưa. Đi ngang, sự ấm áp quyết định độ dài của mùa sinh trưởng: đài nguyên và sa mạc đều ít mưa, nhưng một nơi đóng băng còn nơi kia nóng.</p>
      <p><b>Chất dinh dưỡng trong đất</b> theo sự phân giải. Trong rừng mưa nhiệt đới, sự ấm áp và mưa phân hủy chất chết nhanh và thực vật hấp thụ lại chất dinh dưỡng ngay, nên bản thân đất mỏng và nghèo. Ở đài nguyên và rừng taiga, cái lạnh làm chậm sự phân giải và chất dinh dưỡng vẫn bị khóa trong chất chết.</p>
      <p>Nơi có cây lấy gỗ, nước ngọt và các tài nguyên đất khác phụ thuộc vào khí hậu, địa lí, vĩ độ, độ cao, chất dinh dưỡng và đất. Các quần xã sinh vật không cố định: ranh giới của chúng đã dịch chuyển trong quá khứ và đang dịch chuyển trở lại khi khí hậu ấm lên. Leo núi giống như đi về phía một cực: các quần xã sinh vật thay đổi theo độ cao như chúng thay đổi theo vĩ độ.</p>`,
    cam: { target: [ST.biome + 0.2, 0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'place', look: {}, scene: 'biome',
    fig: "Các quần xã sinh vật trên biểu đồ khí hậu",
  },
  {
    kicker: '1.3', title: "Các quần xã sinh vật dưới nước", sub: "độ mặn, độ sâu, ánh sáng và chất dinh dưỡng",
    body: `
      <p class="lede">Trong nước, các yếu tố quyết định là <b>độ mặn</b>, <b>độ sâu</b>, <b>độ đục</b> (nước đục đến mức nào), <b>chất dinh dưỡng</b> và <b>nhiệt độ</b>. Cùng nhau chúng quyết định nơi tìm thấy cá và các tài nguyên thủy sinh khác.</p>
      <p>Các quần xã <b>nước ngọt</b> là suối, sông, ao và hồ; chúng là nguồn nước uống quan trọng. Các quần xã <b>biển</b> là đại dương, rạn san hô, đầm nước mặn và cửa sông.</p>
      <p><b>Một cái hồ</b> có bốn vùng, được thể hiện trong hình.</p>
      <ul>
        <li><b>Vùng ven bờ:</b> rìa nông, nơi ánh sáng chiếu tới đáy và thực vật có rễ mọc.</li>
        <li><b>Vùng nước mở có ánh sáng:</b> nước thoáng gần mặt, đủ sáng để sinh vật phù du thực vật quang hợp.</li>
        <li><b>Vùng nước sâu:</b> nước thoáng sâu dưới tầm ánh sáng, nơi quang hợp rất ít hoặc không xảy ra.</li>
        <li><b>Vùng đáy:</b> trầm tích đáy, nơi sống của giun, ấu trùng côn trùng và sinh vật phân giải.</li>
      </ul>
      <p><b>Ánh sáng yếu dần theo độ sâu.</b> Mỗi mét nước hấp thụ cùng một phần ánh sáng đến nó. Trong hồ này (giả định, nước trong), ánh sáng giảm một nửa sau mỗi ${F(M.HALF_DEPTH)} m:</p>
      <div class="eq">${tex(String.raw`I = I_0\,e^{-kz}, \quad k = ${M.KLIGHT.toFixed(2)}\ \text{m}^{-1}`)}</div>
      <p>Ở ${M.LAKE.photic} m chỉ còn ${F(M.light(M.LAKE.photic), 0)}% ánh sáng bề mặt. Độ sâu đó thường được lấy làm đáy của <b>vùng có ánh sáng</b>, lớp nơi quang hợp có thể vượt hô hấp. Nước đục có <i>k</i> lớn hơn và vùng có ánh sáng nông hơn.</p>
      <p><b>Đất ngập nước</b> có đất bão hòa nước trong phần lớn năm. Chúng lọc chất ô nhiễm, hấp thụ nước lũ và nạp nước ngầm. <b>Cửa sông</b>, nơi sông gặp biển, trộn nước ngọt và nước mặn; đầm nước mặn và rừng ngập mặn mọc ở đó, và các con sông mang đến chất dinh dưỡng khiến chúng rất năng suất. <b>Rạn san hô</b> mọc ở nước ấm, nông, trong, do các san hô sống cộng sinh với tảo trong mô của chúng xây nên. <b>Đại dương khơi</b> nghèo chất dinh dưỡng trên mỗi mét vuông, nhưng nó rộng đến mức tảo của nó thực hiện khoảng một nửa quang hợp của Trái Đất, cung cấp phần lớn oxygen trong không khí và hấp thụ carbon dioxide.</p>`,
    cam: { target: [ST.lake + 0.4, -0.6, 0], az: 10, el: 6, dist: 37 }, lit: 'light', look: {}, scene: 'lake',
    fig: "Các vùng của một cái hồ",
  },
  {
    kicker: '1.4', title: "Chu trình carbon", sub: "nguồn, bể chứa, và carbon ở lại trong không khí",
    body: `
      <p class="lede">Chu trình carbon là sự di chuyển của các nguyên tử carbon giữa các <b>nguồn</b>, giải phóng carbon, và các <b>bể chứa</b>, hấp thụ nhiều hơn lượng chúng giải phóng.</p>
      <p><b>Trao đổi nhanh.</b> Quang hợp lấy CO<sub>2</sub> khỏi không khí và xây nó thành đường: một bể chứa. Hô hấp tế bào của thực vật, động vật và sinh vật phân giải trả nó lại: một nguồn. CO<sub>2</sub> cũng hòa tan vào nước mặt đại dương và thoát ra trở lại. Các trao đổi này di chuyển carbon trong khoảng vài năm đến vài thế kỷ.</p>
      <p><b>Kho chứa chậm.</b> Một số kho giữ carbon hàng triệu năm. Sinh vật biển xây vỏ bằng calcium carbonate, lắng xuống và trở thành đá vôi. Thực vật và sinh vật phù du chết bị chôn trước khi kịp phân hủy trở thành than, dầu và khí tự nhiên. Đốt những <b>nhiên liệu hóa thạch</b> này giải phóng, trong vài thập kỷ, carbon từng bị khóa hàng triệu năm.</p>
      <table class="data">
        <tr><th>kho chứa</th><th>carbon (GtC)</th></tr>
        ${M.RESERVOIRS.map(([n, v]) => `<tr><td>${n}</td><td>${v}</td></tr>`).join('')}
      </table>
      <p><b>Ngân sách carbon của khí quyển</b>, trung bình 2010–2019 (Global Carbon Budget 2020), theo gigatấn carbon mỗi năm:</p>
      <table class="data">
        <tr><th>nguồn</th><th>GtC/năm</th><th>bể chứa</th><th>GtC/năm</th></tr>
        <tr><td>nhiên liệu hóa thạch và xi măng</td><td>${C.fossil}</td><td>thực vật trên cạn và đất</td><td>${C.land}</td></tr>
        <tr><td>thay đổi sử dụng đất</td><td>${C.landUse}</td><td>đại dương</td><td>${C.ocean}</td></tr>
        <tr><th>tổng</th><th>${F(M.C_SOURCES)}</th><th>tổng</th><th>${F(M.C_SINKS)}</th></tr>
      </table>
      <p>Phần mà các bể chứa không hấp thụ ở lại trong không khí: ${F(M.C_SOURCES)} − ${F(M.C_SINKS)} = ${F(M.C_GROWTH)} GtC mỗi năm, khoảng ${pct(M.C_GROWTH / M.C_SOURCES)} lượng đã thải ra. Một phần triệu CO<sub>2</sub> trong khí quyển là ${M.GTC_PER_PPM} GtC, nên:</p>
      <div class="eq">${tex(String.raw`\frac{${F(M.C_GROWTH)}\ \text{GtC/yr}}{${M.GTC_PER_PPM}\ \text{GtC/ppm}} = ${F(M.PPM_PER_YR)}\ \text{ppm per year}`)}</div>
      <p><b>Hình.</b> Mỗi quả bóng là ${M.C_TOKEN} GtC. Trong một năm, ${Math.round(M.C_SOURCES / M.C_TOKEN)} đổ vào không khí (màu đỏ) và ${Math.round(M.C_SINKS / M.C_TOKEN)} rời khỏi nó, cho thực vật (màu đen) và đại dương (màu xanh lam). Lớp đỏ là phần còn lại: mức tăng CO<sub>2</sub> khí quyển trong năm.</p>`,
    cam: { target: [ST.carbon - 0.4, 0.8, 0], az: 8, el: 8, dist: 37 }, lit: 'added', look: {}, scene: 'carbon',
    fig: "Ngân sách carbon của khí quyển",
  },
  {
    kicker: '1.5', title: "Chu trình nitrogen", sub: "cố định đạm, đồng hóa, amoni hóa, nitrat hóa, khử nitrat",
    body: `
      <p class="lede">Chu trình nitrogen là sự di chuyển của các nguyên tử và phân tử chứa nitrogen giữa các nguồn và bể chứa. Vi sinh vật trong đất thực hiện hầu hết các bước của nó.</p>
      <p>Nitrogen có trong mọi protein và acid nucleic. <b>Khí quyển</b>, ${M.AIR_N2}% N<sub>2</sub>, là kho chứa lớn nhất cho đến nay, nhưng liên kết ba của N<sub>2</sub> bền đến mức thực vật và động vật không thể dùng nó. Các kho khác, trong đất, nước và sinh vật, giữ các hợp chất nitrogen trong thời gian tương đối ngắn.</p>
      <p><b>Hình</b> theo dõi một nguyên tử nitrogen (màu đỏ) qua cả năm bước.</p>
      <ol>
        <li><b>Cố định đạm.</b> Một số vi khuẩn đất chuyển N<sub>2</sub> khí quyển thành ammonia (NH<sub>3</sub>). Một số sống tự do trong đất; số khác sống trong nốt rễ của cây họ đậu như đậu và cỏ ba lá, trong mối quan hệ cộng sinh. Trong đất, ammonia nhanh chóng trở thành ammonium (NH<sub>4</sub><sup>+</sup>), mà sinh vật sử dụng được.</li>
        <li><b>Đồng hóa.</b> Thực vật hấp thụ ammonium hoặc nitrate qua rễ và đưa nitrogen vào protein và DNA. Động vật đồng hóa nó bằng cách ăn thực vật hoặc động vật khác.</li>
        <li><b>Amoni hóa.</b> Khi sinh vật chết hoặc bài tiết chất thải, sinh vật phân giải phân hủy các hợp chất nitrogen và giải phóng ammonium vào đất.</li>
        <li><b>Nitrat hóa.</b> Các vi khuẩn đất khác chuyển ammonium thành nitrite (NO<sub>2</sub><sup>−</sup>) rồi nitrate (NO<sub>3</sub><sup>−</sup>), mà thực vật cũng hấp thụ dễ dàng.</li>
        <li><b>Khử nitrat.</b> Trong đất ngập nước, thiếu oxygen, vi khuẩn chuyển nitrate trở lại thành N<sub>2</sub> (và một ít N<sub>2</sub>O), quay về khí quyển.</li>
      </ol>
      <p><b>Vì sao nitrogen giới hạn sinh trưởng.</b> Lượng nitrogen dùng được mà một loại đất chứa bị giới hạn bởi tốc độ nó được cố định. Ở nhiều hệ sinh thái, điều đó khiến nitrogen là yếu tố giới hạn sản xuất sơ cấp: thêm nó vào, thực vật lớn nhiều hơn.</p>
      <p><b>Thay đổi do con người.</b> Công nghiệp hiện cố định N<sub>2</sub> ở quy mô khổng lồ để làm phân bón (quy trình Haber–Bosch), và đốt nhiên liệu thải ra nitrogen oxide. Phân bón chảy khỏi ruộng mang nitrate vào sông và hồ, nuôi các đợt tảo nở hoa (phú dưỡng); trong đất được bón nhiều phân, quá trình khử nitrat giải phóng thêm N<sub>2</sub>O, một khí nhà kính.</p>`,
    cam: { target: [ST.nitro, 0.9, 0], az: 6, el: 6, dist: 33 }, lit: 'atomN', look: {}, scene: 'nitro',
    fig: "Một nguyên tử nitrogen qua chu trình",
  },
  {
    kicker: '1.6', title: "Chu trình phosphorus", sub: "một chu trình chậm qua đá, không có pha khí",
    body: `
      <p class="lede">Chu trình phosphorus là sự di chuyển của các nguyên tử và phân tử chứa phosphorus giữa các nguồn và bể chứa. Không giống carbon và nitrogen, nó không có phần đáng kể nào trong khí quyển: phosphorus chỉ di chuyển qua đá, đất, nước và sinh vật.</p>
      <p>Sinh vật cần phosphorus cho DNA và RNA, cho ATP, và cho các phospholipid của mọi màng tế bào, và động vật có xương sống cần cho xương và răng.</p>
      <p><b>Hình</b> theo dõi một nguyên tử phosphorus (màu đỏ):</p>
      <table class="data">
        <tr><th>nó ở đâu</th><th>thời gian lưu thông thường</th><th>nó rời đi thế nào</th></tr>
        ${M.PSTOPS.map(s => `<tr><td>${s.name}</td><td>${s.time}</td><td>${s.step}</td></tr>`).join('')}
      </table>
      <p>Các kho chính là <b>đá</b> và <b>trầm tích đại dương</b> chứa các khoáng vật mang phosphorus. Mưa và rễ làm phong hóa đá, giải phóng phosphate (PO<sub>4</sub><sup>3−</sup>) mà sinh vật sản xuất hấp thụ. Sinh vật tiêu thụ nhận nó bằng cách ăn; chất thải và sự phân giải trả nó về đất. Dòng chảy bề mặt mang phosphate đến hồ và đại dương, nơi nó lắng thành trầm tích. Qua hàng triệu năm, trầm tích trở thành đá, và sự nâng kiến tạo đưa nó lên lại.</p>
      <p><b>Vì sao phosphorus giới hạn sinh trưởng.</b> Đá phong hóa chậm, nên phosphorus tương đối khan hiếm trong các hệ sinh thái. Nó thường là chất dinh dưỡng giới hạn đối với sinh vật sản xuất, đặc biệt ở nước ngọt và một số hệ sinh thái trên cạn.</p>
      <p><b>Thay đổi do con người.</b> Quặng phosphate được khai thác để làm phân bón, và phosphate từ lâu được thêm vào chất tẩy rửa. Dòng chảy từ ruộng và nước thải mang phosphorus vào các hồ, nơi nó là chất dinh dưỡng giới hạn: tảo nở hoa, rồi chết, và sự phân giải của chúng dùng hết oxygen hòa tan (phú dưỡng).</p>`,
    cam: { target: [ST.phos, 0.4, 0], az: 6, el: 6, dist: 35 }, lit: 'atomP', look: {}, scene: 'phos',
    fig: "Một nguyên tử phosphorus qua chu trình",
  },
  {
    kicker: '1.7', title: "Chu trình thủy văn (nước)", sub: "được Mặt Trời cung cấp năng lượng",
    body: `
      <p class="lede">Chu trình thủy văn là sự di chuyển của nước, ở dạng rắn, lỏng và khí, giữa các nguồn và bể chứa. Năng lượng Mặt Trời điều khiển nó.</p>
      <p>Mặt Trời làm nóng đại dương và nước <b>bay hơi</b>. Thực vật hút nước từ đất và thải ra từ lá (<b>thoát hơi nước</b>; cùng với bay hơi từ đất liền, <b>bốc thoát hơi nước</b>). Hơi nước bốc lên, lạnh đi và <b>ngưng tụ</b> thành mây, rồi rơi xuống dưới dạng <b>giáng thủy</b>. Trên đất liền, nó hoặc thấm vào đất (<b>sự thấm</b>), nạp cho nước ngầm trong các tầng chứa nước, hoặc chảy trên bề mặt dưới dạng <b>dòng chảy bề mặt</b> vào sông, hồ và biển.</p>
      <p><b>Nước ở đâu</b> (Shiklomanov, 1993):</p>
      <table class="data">
        <tr><th>kho chứa</th><th>% nước của Trái Đất</th></tr>
        ${M.WSTORE.map(([n, v]) => `<tr><td>${n}</td><td>${v}</td></tr>`).join('')}
      </table>
      <p>Các đại dương là kho chứa chính. Chỉ ${M.FRESH}% toàn bộ nước là nước ngọt, và ${M.ICE_OF_FRESH}% trong số đó bị đóng băng trong chỏm băng và sông băng, phần lớn phần còn lại nằm dưới đất. Chỏm băng và nước ngầm là các kho lớn kế tiếp, nhỏ hơn đại dương rất nhiều.</p>
      <p><b>Các dòng chảy hằng năm</b> (Trenberth và cộng sự, 2007), theo nghìn km³:</p>
      <table class="data">
        <tr><th></th><th>đại dương</th><th>đất liền</th></tr>
        <tr><td>bay hơi, bốc thoát hơi nước</td><td>${WF.oceanEvap}</td><td>${WF.et}</td></tr>
        <tr><td>giáng thủy</td><td>${WF.oceanPrecip}</td><td>${WF.landPrecip}</td></tr>
      </table>
      <p>Đại dương mất ${WF.oceanEvap} − ${WF.oceanPrecip} = ${M.W_TRANSPORT} nhiều hơn lượng mưa trả lại nó; hơi nước đó được gió thổi vào đất liền. Đất liền nhận ${WF.landPrecip} − ${WF.et} = ${M.W_RUNOFF} nhiều hơn lượng nó đưa lên lại, và trả về biển dưới dạng dòng chảy bề mặt và nước ngầm. Chu trình cân bằng.</p>
      <p><b>Hình.</b> Mỗi giọt là ${M.W_TOKEN} nghìn km³. Phần lớn nước Mặt Trời nâng lên từ đại dương rơi thẳng xuống lại nó; một phần nhỏ được mang vào đất liền để rơi mưa trên đó.</p>`,
    cam: { target: [ST.water + 1.0, 1.2, 0], az: 8, el: 6, dist: 37 }, lit: 'sunW', look: {}, scene: 'water',
    fig: "Chu trình nước",
  },
  {
    kicker: '1.8', title: "Sản lượng sơ cấp", sub: "thô, tinh, và điều gì giới hạn nó",
    body: `
      <p class="lede"><b>Sản lượng sơ cấp</b> là tốc độ sinh vật sản xuất chuyển năng lượng Mặt Trời thành các hợp chất hữu cơ bằng quang hợp. Nó được đo bằng năng lượng (hoặc khối lượng) trên một đơn vị diện tích trên một đơn vị thời gian, như kcal/m²/năm.</p>
      <p><b>Sản lượng sơ cấp thô</b> (GPP) là tổng tốc độ quang hợp trong một khu vực. Sinh vật sản xuất đốt một phần của những gì chúng tạo ra trong hô hấp tế bào của chính chúng (R). Phần còn lại, được tích lũy thành chất hữu cơ mới của thực vật và sẵn có cho sinh vật tiêu thụ, là <b>sản lượng sơ cấp tinh</b>:</p>
      <div class="eq">${tex(String.raw`\text{NPP} = \text{GPP} - R`)}</div>
      <p><b>Ví dụ</b> (giả định). Một khu rừng cố định ${k(M.FOREST.gpp)} g chất thực vật trên mỗi m² trong một năm và hô hấp hết ${k(M.FOREST.r)} g của nó. NPP = ${k(M.FOREST.gpp)} − ${k(M.FOREST.r)} = ${k(M.FOREST_NPP)} g/m²/năm, ${pct(M.FOREST_NPP / M.FOREST.gpp)} GPP. Đó là cột xếp chồng bên dưới biểu đồ.</p>
      <p><b>Hình</b> xếp hạng NPP trung bình theo hệ sinh thái (Whittaker, 1975):</p>
      <table class="data">
        <tr><th>hệ sinh thái</th><th>NPP (g/m²/năm)</th></tr>
        ${M.NPP.map(([n, v]) => `<tr><td>${n}</td><td>${k(v)}</td></tr>`).join('')}
      </table>
      <p>Sản lượng cao nhất ở nơi ánh sáng, nước, sự ấm áp và chất dinh dưỡng đều dồi dào: rạn san hô, rừng mưa nhiệt đới, đầm và cửa sông, nơi các con sông mang đến chất dinh dưỡng. Sa mạc bị giới hạn bởi nước, đài nguyên bởi cái lạnh, và đại dương khơi bởi chất dinh dưỡng khan hiếm. Dù vậy, đại dương khơi che phủ một phần lớn hành tinh đến mức tổng sản lượng của nó rất lớn.</p>
      <p><b>Ánh sáng trong nước.</b> Nước hấp thụ các màu của ánh sáng Mặt Trời không đều. Ánh sáng đỏ bị hấp thụ trong vài mét trên cùng, trong khi ánh sáng xanh lam xuyên sâu nhất, qua cả 100 m trong nước đại dương trong, nên hầu hết sinh vật sản xuất dưới nước sống gần mặt.</p>
      <p><b>Hiệu suất.</b> Sinh vật sản xuất chỉ thu khoảng ${M.SUN_CAPTURED}% ánh sáng Mặt Trời đến chúng; phần còn lại bị phản xạ, đi xuyên qua, hoặc làm ấm lá.</p>`,
    cam: { target: [ST.npp + 0.4, 0.2, 0], az: 0, el: 2, dist: 30 }, lit: 'nppNow', look: {}, scene: 'npp',
    fig: "Sản lượng sơ cấp tinh theo hệ sinh thái",
  },
  {
    kicker: '1.9', title: "Các bậc dinh dưỡng", sub: "các định luật nhiệt động lực học trong một chuỗi thức ăn",
    body: `
      <p class="lede">Mọi hệ sinh thái đều phụ thuộc vào nguồn năng lượng liên tục, hầu như luôn từ Mặt Trời. Năng lượng đi vào dưới dạng ánh sáng, truyền từ sinh vật này sang sinh vật khác dưới dạng thức ăn, và rời đi dưới dạng nhiệt.</p>
      <p>Mỗi bước ăn là một <b>bậc dinh dưỡng</b>:</p>
      <table class="data">
        <tr><th>bậc</th><th>nó ăn gì</th><th>ví dụ</th></tr>
        <tr><td>sinh vật sản xuất (sinh vật tự dưỡng)</td><td>tạo thức ăn bằng quang hợp</td><td>cỏ, cây, tảo</td></tr>
        <tr><td>sinh vật tiêu thụ bậc 1</td><td>sinh vật sản xuất</td><td>động vật ăn cỏ: châu chấu, hươu</td></tr>
        <tr><td>sinh vật tiêu thụ bậc 2</td><td>sinh vật tiêu thụ bậc 1</td><td>động vật ăn thịt và ăn tạp: ếch, chuột</td></tr>
        <tr><td>sinh vật tiêu thụ bậc 3</td><td>sinh vật tiêu thụ bậc 2</td><td>động vật ăn thịt: rắn, diều hâu</td></tr>
      </table>
      <p><b>Sinh vật phân giải</b> (vi khuẩn và nấm) và <b>sinh vật ăn mùn bã</b> (giun đất, cuốn chiếu, bọ hung) ăn chất chết và chất thải từ mọi bậc.</p>
      <p><b>Định luật thứ nhất của nhiệt động lực học:</b> năng lượng không được tạo ra cũng không bị phá hủy, chỉ đổi dạng. Ngân sách năng lượng của một động vật phải cân bằng. <b>Định luật thứ hai:</b> mọi sự biến đổi năng lượng đều biến một phần năng lượng thành nhiệt, mà không sinh vật nào dùng để sinh công được. Vì vậy năng lượng chảy một chiều qua một hệ sinh thái; nó không tuần hoàn.</p>
      <p><b>Hình</b> theo dõi một ngày của một con châu chấu (giả định):</p>
      <table class="data">
        <tr><th>năng lượng</th><th>J</th></tr>
        <tr><td>ăn vào</td><td>${H.eaten}</td></tr>
        <tr><td>thải ra dưới dạng chất thải (cho sinh vật phân giải)</td><td>${H.waste}</td></tr>
        <tr><td>dùng trong hô hấp, mất đi dưới dạng nhiệt</td><td>${H.resp}</td></tr>
        <tr><td>tích lũy dưới dạng sinh trưởng</td><td>${M.HOPPER_GROWTH}</td></tr>
      </table>
      <p>Định luật thứ nhất được kiểm chứng: ${H.waste} + ${H.resp} + ${M.HOPPER_GROWTH} = ${H.eaten} J. Chỉ ${M.HOPPER_GROWTH} J sinh trưởng, ${pct(M.HOPPER_GROWTH / H.eaten)} lượng ăn vào, là có sẵn cho một con chim ăn châu chấu. Nhiệt đã mất vĩnh viễn, và chất thải thì nuôi sinh vật phân giải.</p>`,
    cam: { target: [ST.budget - 0.5, 0.6, 0], az: 10, el: 10, dist: 26 }, lit: 'heatB', look: {}, scene: 'budget',
    fig: "Ngân sách năng lượng của một con châu chấu",
  },
  {
    kicker: '1.10', title: "Dòng năng lượng và quy tắc 10%", sub: "vì sao có ít loài săn mồi đầu bảng",
    body: `
      <p class="lede"><b>Quy tắc 10%</b> ước lượng rằng chỉ khoảng 10% năng lượng ở một bậc dinh dưỡng được truyền sang bậc kế tiếp. 90% còn lại bị dùng trong hô hấp và mất đi dưới dạng nhiệt, hoặc không bao giờ bị ăn, hoặc được thải ra dưới dạng chất thải.</p>
      <p><b>Hình.</b> Một khu vực nhận ${k(M.SUN)} kcal ánh sáng Mặt Trời trên mỗi m² mỗi năm (giả định). Sinh vật sản xuất thu nhận khoảng ${M.SUN_CAPTURED}%, và mỗi bậc phía trên giữ lại ${pct(M.RULE)} của bậc ngay bên dưới. Mỗi bước có một ít sinh vật của nó: nhiều cây cỏ, ít châu chấu hơn, ít chuột chù hơn, một con cú. Cứ mười gói năng lượng đến một bậc thì chín gói rời đi, phần lớn dưới dạng nhiệt (đỏ), và một gói đi lên bậc phía trên (xanh):</p>
      <table class="data">
        <tr><th>bậc</th><th>năng lượng (kcal/m²/năm)</th></tr>
        ${M.PLEVELS.map((L, i) => `<tr><td>${L.name} (${L.eg})</td><td>${k(M.pEnergy(i))}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`E_{\text{tertiary}} = ${k(M.pEnergy(0)).replace(',', '{,}')} \times 0.1^3 = ${k(M.pEnergy(3))}\ \text{kcal/m}^2\text{/yr}`)}</div>
      <p>Bậc trên cùng nhận ${+(M.pEnergy(3) / M.pEnergy(0) * 100).toPrecision(2)}% lượng năng lượng mà sinh vật sản xuất tích lũy, và ${+(M.pEnergy(3) / M.SUN * 100).toPrecision(2)}% lượng ánh sáng Mặt Trời. Đó là lí do chuỗi thức ăn hiếm khi có hơn bốn hoặc năm bậc, vì sao các loài săn mồi đầu bảng ít cá thể và sống trên những vùng rộng lớn, và vì sao chúng là những loài chịu ảnh hưởng đầu tiên khi một bậc thấp hơn suy giảm.</p>
      <p><b>Các tháp sinh thái.</b> Tháp năng lượng luôn thu hẹp dần lên phía trên. Tháp số lượng hoặc tháp sinh khối thường cũng vậy, nhưng không phải lúc nào cũng thế: ở đại dương khơi, sinh khối hiện có của thực vật phù du có thể nhỏ hơn sinh khối của động vật phù du ăn chúng, vì thực vật phù du sinh sản rất nhanh.</p>
      <p><b>Ăn ở bậc thấp hơn trong chuỗi thức ăn.</b> Ngũ cốc cho bò ăn mất khoảng 90% năng lượng trước khi đến tay con người dưới dạng thịt bò. Cùng một diện tích đất trồng có thể nuôi được số người nhiều gấp khoảng mười lần nếu họ ăn trực tiếp ngũ cốc.</p>
      <p>Con số 10% chỉ là quy tắc kinh nghiệm: mức truyền năng lượng thực tế dao động từ vài phần trăm đến khoảng 20%.</p>`,
    cam: { target: [ST.pyr - 0.2, -0.3, 0], az: 18, el: 18, dist: 33 }, lit: 'heatP', look: {}, scene: 'pyr',
    fig: "Tháp năng lượng",
  },
  {
    kicker: '1.11', title: "Chuỗi thức ăn và lưới thức ăn", sub: "các đường năng lượng và vật chất đan xen",
    body: `
      <p class="lede">Một <b>chuỗi thức ăn</b> cho thấy dòng năng lượng và vật chất từ sinh vật sản xuất (sinh vật tự dưỡng) đến sinh vật tiêu thụ bậc 1 (động vật ăn cỏ), rồi đến sinh vật tiêu thụ bậc 2 và 3 (động vật ăn tạp và ăn thịt).</p>
      <p>Một <b>lưới thức ăn</b> là mô hình của các chuỗi thức ăn đan xen: nó cho thấy dòng năng lượng và vật chất qua hai hoặc nhiều chuỗi. Mỗi mũi tên chỉ từ sinh vật bị ăn đến sinh vật ăn, theo chiều năng lượng chảy.</p>
      <p><b>Hình</b> là một lưới thức ăn rừng cây. Đường màu đỏ là một chuỗi thức ăn; hình lần theo ${M.CHAINS.length} chuỗi lần lượt, nhưng lưới nhỏ này có tất cả ${M.allChains().length}, từ cỏ hoặc sồi đến một sinh vật tiêu thụ mà ở đây không loài nào ăn. Nhiều sinh vật nằm ở nhiều hơn một bậc: con chuột là sinh vật tiêu thụ bậc 1 khi ăn hạt và quả sồi, và là sinh vật tiêu thụ bậc 2 khi ăn châu chấu.</p>
      <p><b>Sinh vật phân giải và sinh vật ăn mùn bã</b> đóng vai trò thiết yếu. Nấm và vi khuẩn (sinh vật phân giải) cùng giun đất, cuốn chiếu và các sinh vật ăn mùn bã khác phân hủy xác sinh vật chết và chất thải từ mọi bậc và trả các chất dinh dưỡng như nitrogen và phosphorus về đất (màu xanh lam), nơi sinh vật sản xuất hấp thụ lại. Năng lượng chảy qua lưới một lần; vật chất đi vòng quanh.</p>
      <p><b>Lưới bền hơn chuỗi.</b> Một sinh vật tiêu thụ có nhiều nguồn thức ăn có thể chuyển sang nguồn khác khi một nguồn suy giảm. Nhưng loại bỏ một loài vẫn lan rộng: nếu rắn trong lưới này biến mất, chuột có thể sinh sôi và ăn nhiều cỏ và châu chấu hơn, trong khi diều hâu sẽ phụ thuộc nhiều hơn vào chuột. Một tác động truyền xuống qua các bậc theo cách này là một <b>thác dinh dưỡng</b>.</p>`,
    cam: { target: [ST.web + 0.4, 0.1, 0], az: 0, el: 4, dist: 33 }, lit: 'chain', look: {}, scene: 'web',
    fig: "Một lưới thức ăn rừng cây",
  },
];

const Bi = s => M.BIOMES[M.biomeTour(s.c).at];
const nowN = s => M.NSTOPS[M.nAt(s.c).i], nowP = s => M.PSTOPS[M.pAt(s.c).i];
const chain = s => M.CHAINS[M.chainAt(s.c)];
const nm = key => M.FOOD.find(n => n.key === key).name.toLowerCase();
export const PLATES = {
  // 1.1
  spruce: { text: "Một cây vân sam trắng: côn trùng sống khắp cây, từ ngọn các cành trên cùng đến các cành nhỏ trong bóng râm phía thấp. Một cây cung cấp nhiều nơi kiếm ăn khác nhau.", facts: () => [["chiều cao (mô hình)", `${M.SPRUCE.h} m`]] },
  ...Object.fromEntries(M.WARBLERS.map(sp => [sp.key, { text: `${sp.name}. It searches for insects mostly ${{ capemay: "trên đỉnh cây, ở các đầu mút ngoài", baybreast: "ở giữa cây, gần thân", yellowrump: "thấp trên cây và trên mặt đất" }[sp.key]}. Feeding in its own zone, it competes less with the other warblers.`, facts: () => [["vùng kiếm ăn", `${Math.round(sp.zone[0] * 100)}–${Math.round(sp.zone[1] * 100)}% chiều cao`]] }])),
  // 1.2
  ...Object.fromEntries(M.BIOMES.map(b => [b.key, { text: `${b.name}: ${b.note}.`, facts: () => [["nhiệt độ trung bình", `${F(b.temp, 0)} °C`], ['precipitation', `${b.precip} cm/yr`]] }])),
  place: { text: "Một nơi trên biểu đồ khí hậu. Nhiệt độ trung bình năm và giáng thủy của nó dự đoán quần xã sinh vật nào mọc ở đó.", facts: s => { const p = M.biomeTour(s.c); return [['temperature', `${F(p.temp, 0)} °C`], ['precipitation', `${Math.round(p.precip)} cm/yr`], ['biome', Bi(s).name]]; } },
  // 1.3
  littoral: { text: "Vùng ven bờ: nước nông gần bờ, nơi ánh sáng chiếu tới đáy. Thực vật có rễ như cỏ nến mọc ở đây, che chở cho côn trùng, ếch và cá con.", facts: () => [] },
  limnetic: { text: "Vùng nước mở có ánh sáng: nước thoáng đủ sáng để quang hợp. Sinh vật phù du thực vật ở đây là nền tảng của lưới thức ăn của hồ.", facts: () => [['depth', `0–${M.LAKE.photic} m`]] },
  profundal: { text: "Vùng nước sâu: nước thoáng sâu, quá tối để quang hợp. Oxygen của nó đến từ phía trên, và sự phân giải có thể dùng hết.", facts: () => [['depth', `${M.LAKE.photic}–${M.LAKE.depth} m`]] },
  benthic: { text: "Vùng đáy: đáy hồ. Chất chết rơi xuống đó, nuôi giun, ấu trùng côn trùng và sinh vật phân giải.", facts: () => [] },
  light: { text: `Ánh sáng Mặt Trời đi vào hồ. Mỗi mét hấp thụ cùng một phần, nên ánh sáng giảm theo hàm mũ: một nửa mất đi sau mỗi ${F(M.HALF_DEPTH)} m, và còn 1% ở ${M.LAKE.photic} m.`, facts: s => { const d = M.probeZ(s.c); return [["độ sâu tính bằng mét", `${F(d)} m`], ["ánh sáng còn lại", `${F(M.light(d), d > 6 ? 1 : 0)}%`]]; } },
  // 1.4
  air: { text: "Khí quyển chứa carbon dưới dạng CO₂. Nó là một trong các kho nhỏ hơn, nên carbon thêm vào mỗi năm làm nồng độ của nó tăng đo được.", facts: () => [['about', `${M.RESERVOIRS.find(r => r[0] === 'atmosphere')[1]} GtC`]] },
  added: { text: "Carbon mà các bể chứa không hấp thụ: nó ở lại trong không khí và làm tăng nồng độ CO₂.", facts: s => { const u = M.cYear(s.c); return [["năm nay cho đến hiện tại", `${F(M.C_GROWTH * u)} GtC`], ["mỗi năm", `${F(M.C_GROWTH)} GtC = ${F(M.PPM_PER_YR)} ppm`]]; } },
  fossil: { text: "Than, dầu và khí tự nhiên: tàn tích của các sinh vật bị chôn hàng triệu năm trước. Đốt chúng (và sản xuất xi măng) là nguồn carbon mới lớn nhất vào không khí.", facts: () => [['source', `${C.fossil} GtC/yr`]] },
  landuse: { text: "Phá rừng để làm trang trại và thị trấn giải phóng carbon tích trữ trong cây và đất, do cháy hoặc do phân hủy.", facts: () => [['source', `${C.landUse} GtC/yr`]] },
  plants: { text: "Thực vật trên cạn hấp thụ nhiều CO₂ qua quang hợp hơn lượng thực vật, động vật và sinh vật phân giải trả lại qua hô hấp: tổng thể là một bể chứa.", facts: () => [['sink', `${C.land} GtC/yr`]] },
  ocean: { text: "CO₂ hòa tan trong nước biển, và hòa tan nhiều hơn khi CO₂ trong không khí tăng. Đại dương là kho carbon hoạt động lớn nhất; CO₂ thừa cũng khiến nó có tính acid hơn.", facts: () => [['sink', `${C.ocean} GtC/yr`]] },
  sediment: { text: "Vỏ calcium carbonate lắng xuống đáy biển và qua hàng triệu năm trở thành đá vôi, kho carbon lớn nhất trong tất cả và trao đổi chậm nhất.", facts: () => [] },
  // 1.5
  atmN: { text: `Khí quyển có ${M.AIR_N2}% N₂, kho nitrogen lớn nhất. Liên kết ba của nó khiến phần lớn sự sống không dùng được cho đến khi nó được cố định.`, facts: () => [] },
  soilN: { text: "Đất: vi sinh vật ở đây thực hiện cố định đạm, amoni hóa, nitrat hóa và khử nitrat. Các hợp chất chỉ ở lại trong đó một thời gian ngắn.", facts: () => [] },
  legume: { text: "Một cây họ đậu. Vi khuẩn cố định nitrogen sống trong các nốt rễ của nó: cây nuôi chúng bằng đường, chúng cung cấp ammonium cho cây. Một mối quan hệ cộng sinh.", facts: () => [] },
  compounds: { text: "Các dạng của nitrogen: khí N₂, ammonia NH₃, ammonium NH₄⁺, các nhóm amino của protein, nitrite NO₂⁻ và nitrate NO₃⁻. Thực vật chỉ dùng được ammonium và nitrate.", facts: s => [["nguyên tử đang ở", nowN(s).name]] },
  fixation: { text: "Cố định nitrogen: một số vi khuẩn đất chuyển N₂ thành ammonia, NH₃, nhanh chóng trở thành ammonium, NH₄⁺, trong đất. Tốc độ này giới hạn lượng nitrogen dùng được mà đất chứa.", facts: () => [] },
  assimilation: { text: "Đồng hóa: thực vật hấp thụ ammonium hoặc nitrate và đưa nitrogen vào protein và nucleic acid; động vật đồng hóa nó bằng cách ăn.", facts: () => [] },
  ammonification: { text: "Amoni hóa: sinh vật phân giải phân hủy xác sinh vật và chất thải rồi giải phóng nitrogen của chúng dưới dạng ammonium.", facts: () => [] },
  nitrification: { text: "Nitrat hóa: vi khuẩn chuyển ammonium thành nitrite, NO₂⁻, rồi thành nitrate, NO₃⁻.", facts: () => [] },
  denitrification: { text: "Khử nitrat: trong đất ngập nước, ít oxygen, vi khuẩn chuyển nitrate trở lại thành N₂ (và một ít N₂O), đưa nitrogen về không khí.", facts: () => [] },
  atomN: { text: "Một nguyên tử nitrogen, theo dõi qua toàn bộ chu trình rồi trở về không khí.", facts: s => [['now', nowN(s).name], ["bước tiếp theo", nowN(s).step]] },
  // 1.6
  atmP: { text: "Khí quyển không đóng vai trò đáng kể trong chu trình phosphorus: phosphorus không tạo thành khí phổ biến nào.", facts: () => [] },
  rock: { text: "Đá phosphate: các khoáng vật như apatite. Cùng với trầm tích đại dương, là bể chứa chính. Nó phong hóa chậm, nên phosphate được giải phóng chậm.", facts: () => [] },
  soilP: { text: "Đất giữ phosphate do phong hóa và phân hủy giải phóng, phần lớn gắn chặt vào các hạt đất.", facts: () => [] },
  plantP: { text: "Sinh vật sản xuất hấp thụ phosphate qua rễ và dùng nó trong DNA, ATP và phospholipid.", facts: () => [] },
  animalP: { text: "Sinh vật tiêu thụ lấy phosphorus bằng cách ăn sinh vật sản xuất hoặc sinh vật tiêu thụ khác, và trả lại qua chất thải và, khi chết, qua sinh vật phân giải.", facts: () => [] },
  waterP: { text: "Dòng chảy tràn mang phosphate vào hồ và đại dương. Trong nước ngọt, nó thường là chất dinh dưỡng giới hạn, nên chỉ cần thêm một chút cũng gây ra tảo nở hoa.", facts: () => [] },
  sedP: { text: "Phosphate lắng xuống đáy thành trầm tích, qua hàng triệu năm trở thành đá trầm tích.", facts: () => [] },
  phosphate: { text: "Ion phosphate, PO₄³⁻: một nguyên tử phosphorus liên kết với bốn nguyên tử oxygen, dạng phosphorus hòa tan và được hấp thụ.", facts: () => [] },
  ...Object.fromEntries(['weathering', 'uptake', 'feeding', 'decay', 'washoff', 'sedimentation', 'burial', 'uplift'].map((key, i) => [key, { text: { weathering: "Phong hóa: mưa, băng giá và rễ cây từ từ phá vỡ đá phosphate, giải phóng phosphate vào đất.", uptake: "Hấp thụ: sinh vật sản xuất hấp thụ phosphate hòa tan qua rễ.", feeding: "Ăn uống: sinh vật tiêu thụ nhận phosphorus trong thức ăn.", decay: "Chất thải và phân hủy: sinh vật phân giải giải phóng phosphate từ chất thải và xác chết trở lại đất.", washoff: "Dòng chảy tràn: mưa cuốn phosphate từ đất vào suối, hồ và biển.", sedimentation: "Lắng đọng: phosphate lắng khỏi nước xuống đáy.", burial: "Chôn vùi: các lớp trầm tích bị nén thành đá trầm tích qua thời gian địa chất.", uplift: "Nâng lên: lực kiến tạo nâng đá trầm tích trở lại bề mặt, nơi nó lại có thể phong hóa." }[key], facts: () => [['from', M.PSTOPS[i].name], ["thang thời gian ở đó", M.PSTOPS[i].time]] }])),
  atomP: { text: "Một nguyên tử phosphorus, theo dõi từ đá qua đất, sự sống và nước rồi trở về đá. Nó không bao giờ vào không khí.", facts: s => [['now', nowP(s).name], ["thời gian lưu điển hình", nowP(s).time], ["bước tiếp theo", nowP(s).step]] },
  // 1.7
  oceanW: { text: `Đại dương chứa ${M.WSTORE[0][1]}% nước của Trái Đất: bể chứa chính, và là nguồn bay hơi chủ yếu.`, facts: () => [['evaporation', `${WF.oceanEvap} nghìn km³/năm`]] },
  landW: { text: "Mưa rơi trên đất liền thấm vào đất (thấm) hoặc chảy tràn trên mặt. Lát đường và đất bị nén nghĩa là ít thấm hơn và nhiều dòng chảy tràn hơn.", facts: () => [["lượng mưa trên đất liền", `${WF.landPrecip} nghìn km³/năm`]] },
  ice: { text: `Băng ở các chỏm cực, sông băng và tuyết vĩnh cửu: ${M.WSTORE[1][1]}% tổng lượng nước, nhưng ${M.ICE_OF_FRESH}% lượng nước ngọt.`, facts: () => [] },
  aquifer: { text: "Nước ngầm lấp đầy các lỗ rỗng của đá và trầm tích trong các tầng ngậm nước. Sự thấm bổ sung cho nó; nó rỉ chậm ra sông và biển.", facts: () => [["tỉ lệ trong tổng lượng nước", `${M.WSTORE[2][1]}%`]] },
  treesW: { text: "Thực vật hút nước từ đất lên và thải ra dưới dạng hơi qua lá: thoát hơi nước.", facts: () => [] },
  clouds: { text: "Hơi nước nguội đi khi bay lên và ngưng tụ thành mây, rồi rơi xuống dưới dạng mưa hoặc tuyết.", facts: () => [] },
  sunW: { text: "Ánh sáng Mặt Trời làm nóng bề mặt đại dương và làm nước bay hơi: năng lượng thúc đẩy toàn bộ chu trình.", facts: () => [] },
  evap: { text: "Bay hơi từ đại dương, do Mặt Trời thúc đẩy.", facts: () => [["mỗi năm", `${WF.oceanEvap} nghìn km³`]] },
  precip: { text: "Giáng thủy: phần lớn nước bay hơi từ đại dương rơi thẳng trở lại đại dương.", facts: () => [["trên đại dương", `${WF.oceanPrecip} nghìn km³/năm`], ["trên cạn", `${WF.landPrecip} nghìn km³/năm`]] },
  transport: { text: "Lượng hơi mà đại dương mất đi ngoài phần mưa trở lại nó được gió thổi vào đất liền.", facts: () => [["mỗi năm", `${M.W_TRANSPORT} nghìn km³`]] },
  et: { text: "Thoát hơi nước tổng hợp: bay hơi từ đất và hồ cộng với thoát hơi nước từ thực vật.", facts: () => [["mỗi năm", `${WF.et} nghìn km³`]] },
  runoffW: { text: "Dòng chảy tràn trên mặt và dòng nước ngầm trả về biển phần mà đất liền nhận được vượt quá phần nó trả lại lên trời.", facts: () => [["mỗi năm", `${M.W_RUNOFF} nghìn km³`]] },
  // 1.8
  bars: { text: "Năng suất sơ cấp ròng trung bình của mỗi hệ sinh thái: lượng chất thực vật thêm vào trên mỗi mét vuông mỗi năm, sau hô hấp của chính sinh vật sản xuất.", facts: () => [] },
  nppNow: { text: "Hệ sinh thái đang được làm nổi bật.", facts: s => { const [n, v] = M.NPP[M.nppAt(s.c)]; return [['ecosystem', n], ['NPP', `${k(v)} g/m²/yr`]]; } },
  gppSplit: { text: "Một năm của một khu rừng giả định: trong tất cả những gì quang hợp cố định (GPP), phần còn lại sau hô hấp là NPP.", facts: () => [['GPP', `${k(M.FOREST.gpp)} g/m²/yr`], ['NPP', `${k(M.FOREST_NPP)} g/m²/yr`]] },
  respiration: { text: "Hô hấp tế bào của chính sinh vật sản xuất: năng lượng dùng để duy trì sự sống, không bao giờ dành cho sinh vật tiêu thụ.", facts: () => [['R', `${k(M.FOREST.r)} g/m²/yr`]] },
  // 1.9
  grassB: { text: "Cỏ, một sinh vật sản xuất: nó thu năng lượng từ ánh sáng Mặt Trời.", facts: () => [] },
  hopperB: { text: "Một con châu chấu, sinh vật tiêu thụ bậc 1. Cân bằng năng lượng của nó cân đối: những gì nó ăn bằng những gì nó mất đi dưới dạng chất thải và nhiệt cộng với những gì nó tích trữ.", facts: () => [['eaten', `${H.eaten} J`], ['absorbed', `${M.ASSIMILATED} J`]] },
  eaten: { text: "Năng lượng trong cỏ mà châu chấu ăn.", facts: () => [["mỗi ngày", `${H.eaten} J`]] },
  heatB: { text: "Năng lượng dùng trong hô hấp tế bào để di chuyển, tiêu hóa và duy trì hoạt động của cơ thể, kết thúc dưới dạng nhiệt. Theo định luật thứ hai, nó không thể được dùng lại.", facts: () => [["mỗi ngày", `${H.resp} J`], ["tỉ lệ thức ăn", pct(H.resp / H.eaten)]] },
  waste: { text: "Năng lượng được ăn vào nhưng không được hấp thụ, thải ra dưới dạng phân. Nó nuôi sinh vật phân giải và sinh vật ăn mùn bã, không phải bậc tiếp theo.", facts: () => [["mỗi ngày", `${H.waste} J`]] },
  growth: { text: "Năng lượng được tích trữ thành mô cơ thể mới: phần duy nhất mà kẻ săn mồi ăn châu chấu có thể nhận được.", facts: () => [["mỗi ngày", `${M.HOPPER_GROWTH} J`], ["tỉ lệ thức ăn", pct(M.HOPPER_GROWTH / H.eaten)]] },
  // 1.10
  ...Object.fromEntries(M.PLEVELS.map((L, i) => [L.key, { text: `${L.name} (${L.eg}). ${i ? `Chúng nhận khoảng ${pct(M.RULE)} năng lượng của bậc bên dưới.` : `Chúng cố định khoảng ${M.SUN_CAPTURED}% ánh sáng Mặt Trời đến được chúng.`}`, facts: () => [['energy', `${k(M.pEnergy(i))} kcal/m²/yr`]] }])),
  heatP: { text: "Khoảng 90% năng lượng của mỗi bậc không đến được bậc tiếp theo: nó bị hô hấp và mất đi dưới dạng nhiệt, hoặc không bao giờ bị ăn, hoặc thải ra dưới dạng chất thải cho sinh vật phân giải.", facts: () => [["mất đi ở mỗi bậc", pct(1 - M.RULE)]] },
  passedP: { text: "Khoảng 10% năng lượng của mỗi bậc trở thành sinh khối ở bậc trên.", facts: () => [["truyền đi ở mỗi bậc", pct(M.RULE)]] },
  sunP: { text: "Ánh sáng Mặt Trời đến khu vực này. Sinh vật sản xuất chỉ thu một phần nhỏ của nó.", facts: () => [['sunlight', `${k(M.SUN)} kcal/m²/yr`], ['fixed', `${k(M.pEnergy(0))} kcal/m²/yr`]] },
  // 1.11
  ...Object.fromEntries(M.FOOD.map(n => [n.key, { text: {
    grass: "Cỏ: một sinh vật sản xuất, bị châu chấu, chuột và hươu ăn.", oak: "Cây sồi: một sinh vật sản xuất; quả sồi và lá của nó nuôi chuột và hươu.",
    hopper: "Châu chấu: sinh vật tiêu thụ bậc 1 (động vật ăn thực vật).", mouse: "Chuột: một loài ăn tạp. Khi ăn hạt nó là sinh vật tiêu thụ bậc 1; khi ăn châu chấu, là sinh vật tiêu thụ bậc 2.",
    deer: "Hươu: sinh vật tiêu thụ bậc 1. Không có gì trong lưới này ăn nó, nên các chuỗi qua nó kết thúc ở đó.", snake: "Rắn: ăn chuột và châu chấu; sinh vật tiêu thụ bậc 2 hoặc bậc 3.",
    fox: "Cáo: một loài ăn tạp ăn chuột và côn trùng.", hawk: "Diều hâu: một loài ăn thịt đỉnh chuỗi, ở cuối các chuỗi dài nhất.",
    decomp: "Nấm, vi khuẩn (sinh vật phân giải), giun đất và cuốn chiếu (sinh vật ăn mùn bã): chúng phân hủy xác sinh vật và chất thải từ mọi bậc.",
    soil: "Chất dinh dưỡng trong đất, như nitrogen và phosphorus, được sinh vật phân giải trả lại và sinh vật sản xuất hấp thụ lại.",
  }[n.key], facts: () => n.kind === 'consumer' ? [['eats', M.EATS.filter(([, b]) => b === n.key).map(([a]) => nm(a)).join(', ')]] : [] }])),
  links: { text: "Mỗi mũi tên chỉ từ sinh vật bị ăn đến sinh vật ăn: hướng dòng năng lượng và vật chất.", facts: () => [["các mối liên kết dinh dưỡng", `${M.EATS.length}`]] },
  chain: { text: "Một chuỗi thức ăn: một con đường duy nhất qua lưới từ sinh vật sản xuất đến sinh vật tiêu thụ đỉnh chuỗi.", facts: s => [['chain', chain(s).map(nm).join(' → ')], ["các bậc dinh dưỡng", `${chain(s).length}`]] },
  nutrients: { text: "Sinh vật phân giải và sinh vật ăn mùn bã trả chất dinh dưỡng của xác chết và chất thải về đất, và sinh vật sản xuất hấp thụ chúng lại: vật chất tuần hoàn.", facts: () => [] },
};
