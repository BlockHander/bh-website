// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 20,000
const pct = x => `${Math.round(x * 100)}%`;
const E = M.levelEnergy, L = M.LOGI, X = M.EXPO, B = M.BOTTLE, Q = M.QUADS;
// the sum of squared shares, grouped: 4(5/20)^2, (17/20)^2 + 3(1/20)^2
const share = ns => { const N = ns.reduce((a, b) => a + b, 0), c = new Map(); ns.forEach(n => c.set(n, (c.get(n) || 0) + 1)); const t = [...c].map(([n, m]) => `${m > 1 ? m : ''}(${n}/${N})^2`); return t.length > 1 ? `\\left[${t.join(' + ')}\\right]` : t[0]; };

export const PAGES = [
  {
    kicker: "Chương 8", title: "Sinh thái học", sub: "năng lượng và quần thể trong quần xã",
    body: `
      <p class="lede">Sinh thái học nghiên cứu cách các sinh vật tương tác với nhau và với môi trường xung quanh, cũng như cách năng lượng và vật chất di chuyển giữa chúng.</p>
      <p>Tháp trong hình là một hệ sinh thái mô hình. Sinh vật sản xuất thu nhận ${k(E(0))} kcal năng lượng trên mỗi mét vuông mỗi năm. Chỉ khoảng một phần mười số đó đến được động vật ăn thực vật, một phần mười của số đó đến được động vật ăn thịt, và cứ tiếp tục như vậy. Phần còn lại rời khỏi mỗi bậc dưới dạng nhiệt (màu đỏ).</p>
      <p>Chương này đi lên theo các cấp độ tổ chức. Một <b>cá thể</b> phản ứng với môi trường và cân bằng ngân sách năng lượng của mình. Một <b>quần thể</b>, gồm các cá thể của một loài trong một khu vực, tăng trưởng cho đến khi nguồn sống cạn dần. Một <b>quần xã</b>, gồm tất cả các quần thể trong một khu vực, được định hình bởi cách các loài ăn nhau, cạnh tranh và hỗ trợ nhau. Một <b>hệ sinh thái</b> còn có thêm các thành phần vô sinh: nước, đất, không khí, ánh sáng.</p>
      <p>Các trang cuối đặt câu hỏi điều gì giữ cho hệ sinh thái ổn định, và điều gì xảy ra khi nó bị xáo trộn.</p>`,
    cam: { target: [ST.pyr + 1.6, 0.2, 0], az: 26, el: 16, dist: 36 }, lit: 'heat', look: {}, scene: 'pyr',
    fig: "Năng lượng qua một hệ sinh thái",
  },
  {
    kicker: '8.1', title: "Phản ứng với môi trường", sub: "hành vi và sinh lí đáp ứng một tín hiệu",
    body: `
      <p class="lede">Sinh vật phát hiện những thay đổi của môi trường và đáp ứng, bằng hành vi hoặc bằng sinh lí, theo những cách giúp chúng tiếp tục sống sót và sinh sản.</p>
      <p>Thực vật cũng đáp ứng. Trong <b>hướng sáng</b>, chồi cây mọc về phía ánh sáng; trong <b>quang chu kì</b>, cây ra hoa khi đêm dài đạt một độ dài nhất định. Ở động vật, <b>taxis</b> (phản ứng định hướng) là chuyển động hướng về phía hoặc tránh xa một kích thích, như con bướm đêm bay tới ngọn đèn. <b>Kinesis</b> (phản ứng không định hướng) chỉ làm thay đổi tốc độ hoặc tần suất đổi hướng của chuyển động không có hướng xác định. Hoạt động về đêm (<b>hoạt động ban đêm</b>) hoặc ban ngày (<b>hoạt động ban ngày</b>) và phản ứng chiến hay chạy cũng là những đáp ứng.</p>
      <p><b>Hình.</b> Trong buồng lựa chọn, rệp đất đi nhanh và khá thẳng trên giấy khô, còn trên giấy ẩm thì đi chậm và đổi hướng nhiều lần. Không con nào nhắm tới chỗ ẩm. Mỗi con chỉ nán lại đó, khoảng ${pct(M.MOIST_FRACTION)} thời gian của nó trong mô hình này, nên nửa ẩm đông dần lên. Đó là kinesis.</p>
      <p><b>Kiểm định kết quả.</b> Sau 10 phút, cả lớp đếm được ${M.COUNT.moist} trong ${M.COUNT.moist + M.COUNT.dry} con rệp ở phía ẩm. Giả thuyết không, tức là không có sự ưa thích, dự đoán ${M.EXPECTED} và ${M.EXPECTED}:</p>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(o-e)^2}{e} = \frac{(${M.COUNT.moist}-${M.EXPECTED})^2}{${M.EXPECTED}} + \frac{(${M.COUNT.dry}-${M.EXPECTED})^2}{${M.EXPECTED}} = ${F(M.CHI2, 1)}`)}</div>
      <p>Với hai nhóm thì có 1 bậc tự do, và giá trị tới hạn tại <i>p</i> = 0.05 là ${M.CRIT.df1}. Vì ${F(M.CHI2, 1)} > ${M.CRIT.df1}, ta bác bỏ giả thuyết không: các con rệp không phân bố ngẫu nhiên.</p>
      <p><b>Giao tiếp.</b> Động vật trao đổi thông tin bằng tín hiệu thị giác, âm thanh, xúc giác, điện và hóa học (<b>pheromone</b> là một tín hiệu hóa học). Điệu nhảy lắc lư của ong mật cho các con cùng tổ biết chỗ có thức ăn; tiếng kêu báo động cảnh báo có kẻ săn mồi. Tín hiệu làm thay đổi hành vi của bên nhận.</p>
      <p><b>Hành vi và độ thích nghi.</b> Chọn lọc tự nhiên ưu tiên những hành vi bẩm sinh và học được giúp tăng khả năng sống sót và thành công sinh sản. Hành vi hợp tác, như các con cầy meerkat thay phiên nhau canh gác, giúp quần thể tồn tại.</p>
    `,
    cam: { target: [ST.bugs, 0, 0.2], az: 8, el: 46, dist: 17 }, lit: 'bugs', look: {}, scene: 'bugs',
    fig: "Mọt ẩm trong buồng lựa chọn",
  },
  {
    kicker: '8.2', title: "Cân bằng năng lượng", sub: "động vật hằng nhiệt, biến nhiệt và kích thước cơ thể",
    body: `
      <p class="lede">Mọi sinh vật đều cần năng lượng để giữ tế bào có tổ chức, để lớn lên và sinh sản. Theo thời gian, năng lượng nó thu vào phải bù được năng lượng nó tiêu tốn.</p>
      <p><b>Động vật hằng nhiệt</b> (chim và thú) giữ nhiệt độ cơ thể ổn định nhờ nhiệt từ chính quá trình chuyển hóa của chúng. <b>Động vật biến nhiệt</b> (đa số cá, lưỡng cư, bò sát và động vật không xương sống) không có cơ chế sưởi ấm bên trong hiệu quả và lấy nhiệt từ môi trường, như con thằn lằn phơi nắng trên tảng đá. Ở cùng khối lượng cơ thể, động vật biến nhiệt cần ít thức ăn hơn nhiều, nhưng chúng chậm chạp khi trời lạnh.</p>
      <p><b>Kích thước cơ thể.</b> Tốc độ trao đổi chất trên một đơn vị khối lượng cơ thể giảm khi khối lượng tăng: động vật nhỏ có nhiều diện tích bề mặt hơn cho mỗi gam cơ thể, mất nhiệt nhanh hơn, và phải đốt nhiên liệu nhanh hơn để bù lại. Đường cong là một đường khớp thực nghiệm cho thú, ${M.KLEIBER.a}<i>M</i><sup>${M.KLEIBER.b}</sup> watt cho cả cơ thể, nên là ${M.KLEIBER.a}<i>M</i><sup>−0.25</sup> watt trên kilogram:</p>
      <table class="data">
        <tr><th>động vật</th><th>khối lượng</th><th>cả cơ thể</th><th>trên mỗi kg</th></tr>
        ${M.ANIMALS.map(([n, m]) => `<tr><td>${n}</td><td>${k(m)} kg</td><td>${+M.bmr(m).toPrecision(2)} W</td><td>${F(M.perKg(m), 2)} W/kg</td></tr>`).join('')}
      </table>
      <p>Voi dùng nhiều năng lượng hơn chuột rất nhiều tính chung cả cơ thể, nhưng mỗi kilogram chuột dùng gấp ${Math.round(M.perKg(0.02) / M.perKg(4000))} lần mỗi kilogram voi. Các mũi tên đỏ trong hình cho thấy nhiệt tỏa ra từ mỗi kilogram.</p>
      <p><b>Thu hoặc mất năng lượng ròng.</b> Sinh vật thu vào nhiều năng lượng hơn mức nó dùng sẽ dự trữ phần dư, dưới dạng mỡ hoặc tinh bột, và lớn lên. Sinh vật thu vào ít hơn sẽ đốt dự trữ và giảm khối lượng; nếu điều đó kéo dài, nó sẽ chết. Sinh sản tốn kém, nên nhiều sinh vật chỉ sinh sản khi năng lượng dồi dào, vào một mùa nhất định.</p>
    `,
    cam: { target: [ST.meta + 0.2, 0, 0], az: -10, el: 6, dist: 36 }, lit: 'mheat', look: {}, scene: 'meta',
    fig: "Tốc độ trao đổi chất trên mỗi kilôgam",
  },
  {
    kicker: '8.2', title: "Năng lượng chảy qua các bậc dinh dưỡng", sub: "khoảng một phần mười được truyền đi, phần còn lại mất đi dưới dạng nhiệt",
    body: `
      <p class="lede">Năng lượng đi vào phần lớn các hệ sinh thái dưới dạng ánh sáng Mặt Trời, truyền từ sinh vật này sang sinh vật khác qua thức ăn, và rời đi dưới dạng nhiệt. Nó chảy theo một chiều; nó không tuần hoàn.</p>
      <p><b>Sinh vật tự dưỡng</b> (sinh vật sản xuất) thu nhận năng lượng từ thế giới vật lí: sinh vật quang hợp từ ánh sáng, còn vi khuẩn và archaea <b>hóa tổng hợp</b>, chẳng hạn ở các miệng phun thủy nhiệt dưới đáy biển sâu, từ các hóa chất vô cơ. <b>Sinh vật dị dưỡng</b> (sinh vật tiêu thụ) lấy năng lượng bằng cách ăn các sinh vật khác. <b>Sinh vật phân giải</b> như nấm và vi khuẩn phân hủy xác chết và chất thải.</p>
      <p>Mỗi bước ăn uống là một <b>bậc dinh dưỡng</b>. <b>Chuỗi thức ăn</b> theo dõi một con đường ăn uống; <b>lưới thức ăn</b> cho thấy tất cả các con đường.</p>
      <table class="data">
        <tr><th>bậc</th><th>năng lượng tích lũy (kcal/m²/năm)</th></tr>
        ${M.LEVELS.map((v, i) => `<tr><td>${v.name}</td><td>${k(E(i))}</td></tr>`).join('')}
      </table>
      <p>Chỉ khoảng ${pct(M.EFF)} năng lượng ở một bậc trở thành sinh khối ở bậc kế tiếp. Phần còn lại được dùng trong hô hấp tế bào và mất đi dưới dạng nhiệt, hoặc không bị ăn, hoặc không được tiêu hóa và chuyển cho sinh vật phân giải. Thể tích các khối lập phương trong hình được vẽ theo tỉ lệ: mỗi khối bằng một phần mười khối bên dưới. Bậc trên cùng nhận ${E(3) / E(0) * 100}% lượng năng lượng mà sinh vật sản xuất tích lũy, đó là lí do chuỗi thức ăn hiếm khi có hơn bốn hoặc năm bậc.</p>
      <p><b>Năng suất sơ cấp</b> là tốc độ sinh vật sản xuất tích lũy năng lượng. <b>Năng suất sơ cấp tổng</b> (GPP) là toàn bộ năng lượng quang hợp thu được; <b>năng suất sơ cấp ròng</b> (NPP) là phần còn lại sau hô hấp của chính sinh vật sản xuất, NPP = GPP − R, và là phần sinh vật tiêu thụ có thể ăn.</p>
      <p><b>Ví dụ.</b> Hai chai nước ao bắt đầu với ${F(B.initial, 1)} mg/L O<sub>2</sub> hòa tan. Sau một ngày, chai để ngoài sáng đo được ${F(B.light, 1)} mg/L và chai để trong tối đo được ${F(B.dark, 1)} mg/L. Trong tối chỉ có hô hấp: R = ${F(B.initial, 1)} − ${F(B.dark, 1)} = ${F(M.RESP, 1)}. Ngoài sáng, năng suất ròng là ${F(B.light, 1)} − ${F(B.initial, 1)} = ${F(M.NET_P, 1)}. Vậy GPP = ${F(M.NET_P, 1)} + ${F(M.RESP, 1)} = ${F(M.GROSS_P, 1)} mg O<sub>2</sub>/L mỗi ngày.</p>
    `,
    cam: { target: [ST.pyr + 1.4, 0.0, 0], az: 16, el: 12, dist: 33 }, lit: 'passed', look: {}, scene: 'pyr',
    fig: "Tháp năng lượng",
  },
  {
    kicker: '8.2', title: "Chu trình vật chất", sub: "carbon, nitrogen, phosphorus và nước",
    body: `
      <p class="lede">Năng lượng chảy qua hệ sinh thái và bị mất đi, nhưng các nguyên tử của nó thì ở lại. Carbon, nitrogen, phosphorus và nước luân chuyển nhiều lần giữa các sinh vật sống và các kho chứa vô sinh: đó là <b>chu trình sinh địa hóa</b>.</p>
      <p><b>Carbon</b> có trong mọi carbohydrate, lipid, protein và nucleic acid. Quang hợp lấy CO<sub>2</sub> từ không khí vào đường (màu đen, trong hình); sinh vật tiêu thụ lấy carbon bằng cách ăn. Hô hấp tế bào, của sinh vật sản xuất, sinh vật tiêu thụ và sinh vật phân giải, trả carbon về dưới dạng CO<sub>2</sub>. Đại dương hòa tan CO<sub>2</sub> và giải phóng nó (màu xanh dương). Đốt nhiên liệu hóa thạch trả lại, chỉ trong vài thập kỉ, lượng carbon đã bị chôn hàng triệu năm (màu đỏ), nên CO<sub>2</sub> trong khí quyển tăng lên.</p>
      <p><b>Nitrogen</b> có trong protein và nucleic acid. Không khí chứa 78% N<sub>2</sub>, mà đa số sinh vật không thể sử dụng. <b>Cố định đạm</b> do vi khuẩn thực hiện, một số sống trong nốt rễ của cây họ đậu, biến N<sub>2</sub> thành ammonia (NH<sub>3</sub>, dưới dạng NH<sub>4</sub><sup>+</sup> trong đất). <b>Nitrate hóa</b> do các vi khuẩn khác thực hiện biến ammonium thành nitrate (NO<sub>3</sub><sup>−</sup>). Thực vật hấp thụ ammonium và nitrate; sinh vật phân giải trả lại ammonium từ xác chết (<b>ammonium hóa</b>); <b>phản nitrate hóa</b> do vi khuẩn thực hiện trả N<sub>2</sub> về không khí.</p>
      <p><b>Phosphorus</b> có trong nucleic acid, ATP và phospholipid. Nó không có pha khí quan trọng: nó đi vào hệ sinh thái dưới dạng phosphate phong hóa từ đá, đi qua lưới thức ăn, rồi lắng xuống trầm tích và lại trở thành đá. Quá trình này chậm, nên phosphorus thường là yếu tố giới hạn sinh trưởng.</p>
      <p><b>Nước</b> bay hơi từ đại dương và hồ, thoát hơi nước từ lá, ngưng tụ và rơi xuống dưới dạng giáng thủy, rồi trở lại qua dòng chảy mặt và nước ngầm.</p>
      <table class="data">
        <tr><th>chu trình</th><th>kho chứa chính</th><th>vào sinh vật sống</th></tr>
        <tr><td>carbon</td><td>CO<sub>2</sub> khí quyển, đại dương, đá</td><td>quang hợp</td></tr>
        <tr><td>nitrogen</td><td>N<sub>2</sub> khí quyển</td><td>cố định, rồi hấp thụ</td></tr>
        <tr><td>phosphorus</td><td>đá và trầm tích</td><td>hấp thụ phosphate</td></tr>
        <tr><td>nước</td><td>đại dương</td><td>rễ hấp thụ</td></tr>
      </table>
    `,
    cam: { target: [ST.carbon + 0.3, -0.5, 0], az: 6, el: 14, dist: 32 }, lit: 'burn', look: {}, scene: 'carbon',
    fig: "Chu trình carbon",
  },
  {
    kicker: '8.3', title: "Tăng trưởng quần thể", sub: "nguồn sống không giới hạn, tăng trưởng theo hàm mũ",
    body: `
      <p class="lede">Quần thể là tập hợp các cá thể của một loài sống trong cùng một khu vực. Quần thể tăng lên nhờ sinh sản và giảm đi do tử vong (và do di cư, ở đây không xét đến).</p>
      <div class="eq">${tex(String.raw`\frac{dN}{dt} = B - D`)}</div>
      <p>trong đó <i>N</i> là kích thước quần thể, còn <i>B</i> và <i>D</i> là số cá thể sinh ra và chết đi trong một đơn vị thời gian. Khi thức ăn và không gian không giới hạn và không có dịch bệnh, mỗi cá thể đóng góp với tốc độ cao nhất của loài, gọi là <b>tốc độ tăng trưởng bình quân đầu người tối đa</b> <i>r</i><sub>max</sub>:</p>
      <div class="eq">${tex(String.raw`\frac{dN}{dt} = r_{\max} N`)}</div>
      <p>Tốc độ tăng trưởng tỉ lệ với kích thước quần thể, nên càng đông thì số cá thể thêm vào càng nhanh: đó là <b>tăng trưởng theo hàm mũ</b>, với đường cong hình chữ J. Trên hình, đường màu đỏ là hệ số góc của đường cong, <i>dN</i>/<i>dt</i>. Nó dốc dần lên khi <i>N</i> tăng.</p>
      <p><b>Hình.</b> ${X.N0} cá thể với <i>r</i><sub>max</sub> = ${X.r} mỗi năm. Sau ${X.tMax} năm có ${k(Math.round(M.expN(X.tMax)))} cá thể. Mỗi chấm bên phải là mười cá thể.</p>
      <p><b>Ví dụ.</b> Khi quần thể này đạt ${M.EXPO_EX.N}:</p>
      <div class="eq">${tex(String.raw`\frac{dN}{dt} = ${M.EXPO_EX.r} \times ${M.EXPO_EX.N} = ${M.EXPO_EX.r * M.EXPO_EX.N}\ \text{individuals per year}`)}</div>
      <p>Tăng trưởng theo hàm mũ xảy ra khi tài nguyên dồi dào: vi khuẩn trong dịch nuôi cấy mới, một loài vừa đến sinh cảnh trống, hay quần thể đang phục hồi sau khi suy giảm mạnh. Nó không bao giờ kéo dài mãi.</p>
    `,
    cam: { target: [ST.expo + 0.3, -0.2, 0], az: -6, el: 4, dist: 37 }, lit: 'etan', look: {}, scene: 'expo',
    fig: "Tăng trưởng theo hàm mũ",
  },
  {
    kicker: '8.4', title: "Mật độ giới hạn sự tăng trưởng", sub: "mô hình logistic và sức chứa của môi trường",
    body: `
      <p class="lede">Khi quần thể lớn lên, mỗi cá thể nhận được ít thức ăn, không gian và nơi trú ẩn hơn. Tăng trưởng chậm lại rồi dừng ở <b>sức chứa của môi trường</b> <i>K</i>, là quần thể lớn nhất mà sinh cảnh có thể duy trì.</p>
      <div class="eq">${tex(String.raw`\frac{dN}{dt} = r_{\max} N \, \frac{K - N}{K}`)}</div>
      <p>Thừa số (<i>K</i> − <i>N</i>)/<i>K</i> là phần sức chứa còn chưa dùng đến. Gần <i>N</i> = 0, nó gần bằng 1 và tăng trưởng gần như theo hàm mũ; tại <i>N</i> = <i>K</i>, nó bằng 0; khi vượt quá <i>K</i>, nó âm và quần thể giảm. Đường cong có dạng chữ S: <b>tăng trưởng logistic</b>.</p>
      <p><b>Hình.</b> Xuất phát giống 8.3, ${L.N0} cá thể với <i>r</i><sub>max</sub> = ${L.r}, nay có <i>K</i> = ${L.K}. Đường cong màu xám là tăng trưởng theo hàm mũ với cùng <i>r</i><sub>max</sub>.</p>
      <table class="data">
        <tr><th><i>N</i></th>${M.LOGI_EX.map(([N]) => `<td>${N}</td>`).join('')}</tr>
        <tr><th><i>dN</i>/<i>dt</i> mỗi năm</th>${M.LOGI_EX.map(([, r]) => `<td>${+r.toFixed(1)}</td>`).join('')}</tr>
      </table>
      <p>Tăng trưởng nhanh nhất tại <i>N</i> = <i>K</i>/2 = ${L.K / 2}: ${L.r} × ${L.K / 2} × ½ = ${M.MAX_RATE} mỗi năm.</p>
      <p><b>Nhân tố phụ thuộc mật độ</b> càng mạnh khi quần thể càng đông đúc: cạnh tranh thức ăn và nơi làm tổ, sự săn mồi, dịch bệnh và kí sinh trùng lây từ vật chủ này sang vật chủ khác, và sự tích tụ chất thải. Chính chúng giữ quần thể ở gần <i>K</i>. <b>Nhân tố không phụ thuộc mật độ</b> tác động bất kể mật độ: giá rét, hạn hán, hỏa hoạn, lũ lụt.</p>
    `,
    cam: { target: [ST.logi + 0.6, -0.2, 0], az: -6, el: 4, dist: 37 }, lit: 'lcurve', look: {}, scene: 'logi',
    fig: "Tăng trưởng logistic",
  },
  {
    kicker: '8.5', title: "Sinh thái học quần xã", sub: "các loài ảnh hưởng lẫn nhau như thế nào",
    body: `
      <p class="lede">Quần xã là tất cả các quần thể sống trong cùng một khu vực. Cấu trúc của quần xã gồm các loài có mặt, số lượng của từng loài và cách chúng tương tác với nhau.</p>
      <table class="data">
        <tr><th>tương tác</th><th>loài 1</th><th>loài 2</th><th>ví dụ</th></tr>
        ${M.INTERACTIONS.map(([n, a, b, e]) => `<tr><td>${n}</td><td>${a}</td><td>${b}</td><td>${e}</td></tr>`).join('')}
      </table>
      <p>(+ có lợi, − bị hại, 0 không bị ảnh hưởng.) Trong <b>quan hệ cộng sinh</b>, cả hai cùng có lợi; trong <b>quan hệ hội sinh</b>, một loài có lợi còn loài kia không bị ảnh hưởng. Săn mồi, ăn thực vật và kí sinh đều nuôi sống loài này bằng thiệt hại của loài kia.</p>
      <p><b>Cạnh tranh.</b> Hai loài cần đúng cùng một nguồn tài nguyên hạn chế thì không thể cùng tồn tại lâu: một loài loại trừ loài kia (<b>loại trừ cạnh tranh</b>). Những loài có ổ sinh thái chồng lấn thường chia nhau tài nguyên, kiếm ăn ở độ cao hoặc thời điểm khác nhau, nhờ đó cùng tồn tại (<b>phân chia tài nguyên</b>).</p>
      <p><b>Vật săn mồi và con mồi.</b> Khi con mồi dồi dào, vật săn mồi ăn no và số lượng tăng. Càng nhiều vật săn mồi thì ăn càng nhiều con mồi, và con mồi giảm xuống. Thiếu thức ăn, vật săn mồi giảm, rồi con mồi phục hồi. Trên hình, con mồi (màu đen) đạt đỉnh vào năm ${M.PP.period / 4}; vật săn mồi (màu đỏ) đạt đỉnh sau đó ${M.PP.period / 4} năm, chậm hơn một phần tư chu kì ${M.PP.period} năm.</p>
      <p>Các tương tác định hình quần xã nhiều hơn bất kì loài riêng lẻ nào: một vật săn mồi có thể kìm hãm loài cạnh tranh ưu thế và nhờ vậy cho phép nhiều loài hơn tồn tại.</p>
    `,
    cam: { target: [ST.pp + 0.2, -0.2, 0], az: -6, el: 4, dist: 30 }, lit: 'pred', look: {}, scene: 'pp',
    fig: "Chu kỳ của sinh vật săn mồi và con mồi",
  },
  {
    kicker: '8.6', title: "Đa dạng sinh học", sub: "vì sao nhiều loài làm hệ sinh thái vững vàng hơn",
    body: `
      <p class="lede">Các hệ sinh thái có đa dạng sinh học cao hơn nhìn chung có khả năng phục hồi tốt hơn: chúng chống chịu và hồi phục sau dịch bệnh, hạn hán hay các thay đổi khác tốt hơn những hệ sinh thái đơn giản.</p>
      <p><b>Đo độ đa dạng.</b> Độ đa dạng phụ thuộc vào số loài và mức độ đồng đều của các cá thể giữa các loài. <b>Chỉ số đa dạng Simpson</b> kết hợp cả hai:</p>
      <div class="eq">${tex(String.raw`\text{SDI} = 1 - \sum \left(\frac{n}{N}\right)^2`)}</div>
      <p>trong đó <i>n</i> là số cá thể của một loài và <i>N</i> là tổng số cá thể của tất cả các loài. Chỉ số này chạy từ 0 (một loài) đến gần 1 (nhiều loài với số lượng đồng đều).</p>
      <p><b>Hình.</b> Hai ô đất, mỗi ô có 20 cây thuộc cùng 4 loài.</p>
      <div class="eq">${tex(String.raw`\text{A: } 1 - ${share(Q.even)} = ${F(M.SDI_EVEN)}`)}</div>
      <div class="eq">${tex(String.raw`\text{B: } 1 - ${share(Q.uneven)} = ${F(M.SDI_UNEVEN)}`)}</div>
      <p>Một bệnh tàn lụi giết chết loài màu đỏ. Ô A còn giữ lại ${pct(M.standing(Q.even, 1))} số cây; ô B, nơi loài đó chiếm ưu thế, còn giữ lại ${pct(M.standing(Q.uneven, 1))}. Đa dạng di truyền trong một quần thể cũng hoạt động theo cách tương tự: một cánh đồng cây trồng giống hệt nhau về di truyền có thể bị một bệnh duy nhất quét sạch.</p>
      <p><b>Loài then chốt.</b> Một số loài có tác động lớn hơn nhiều so với số lượng của chúng. Rái cá biển ăn nhím biển, loài gặm tảo bẹ; ở nơi rái cá bị săn hết, nhím biển sinh sôi và phá trụi các rừng tảo bẹ, kéo theo nhiều loài sống trong đó biến mất. Khi một <b>loài then chốt</b> bị loại bỏ, hệ sinh thái thường sụp đổ.</p>
      <p>Sinh vật sản xuất ở nền tảng của mọi lưới thức ăn, cùng các nhân tố vô sinh như nước, chất dinh dưỡng và nhiệt độ, cũng quyết định hệ sinh thái có thể chứa bao nhiêu đa dạng.</p>
    `,
    cam: { target: [ST.div, 0.1, 0], az: 0, el: 34, dist: 26 }, lit: 'blight', look: {}, scene: 'div',
    fig: "Đa dạng và bệnh cháy lá",
  },
  {
    kicker: '8.7', title: "Sự xáo trộn hệ sinh thái", sub: "loài xâm lấn, tác động của con người và các sự kiện tự nhiên",
    body: `
      <p class="lede">Một hệ sinh thái được hình thành qua thời gian dài có thể thay đổi nhanh khi có yếu tố mới xuất hiện hoặc điều kiện thay đổi.</p>
      <p><b>Loài xâm lấn.</b> Một loài bị đưa đến nơi mới có thể gặp nhiều tài nguyên mà không có vật săn mồi, kí sinh trùng hay đối thủ cạnh tranh kìm hãm như ở quê hương. Nó tăng trưởng theo hàm mũ và chiếm một ổ sinh thái. Vẹm vằn, vốn có nguồn gốc từ vùng Biển Đen và Biển Caspi, đã đến Ngũ Đại Hồ trong nước dằn tàu vào những năm 1980. Chúng lọc thực vật phù du khỏi nước, để lại ít hơn cho động vật phù du và các loài trai bản địa, đồng thời bám lên vỏ trai bản địa và làm chúng ngạt thở.</p>
      <p><b>Hình</b> cho thấy một mô hình lưới thức ăn trong hồ: khi loài xâm lấn màu đỏ tăng lên, thực vật phù du giảm, trai bản địa gần như biến mất, và sự mất mát lan lên các bậc cao của lưới thức ăn đến cá.</p>
      <p><b>Hoạt động của con người</b> làm môi trường thay đổi nhanh hơn khả năng thích nghi của nhiều quần thể: nơi sống bị phá hủy hoặc chia cắt thành các mảnh, khai thác quá mức, ô nhiễm và biến đổi khí hậu.</p>
      <p><b>Phú dưỡng.</b> Phân bón và nước thải đưa nitrogen và phosphorus vào hồ và vùng ven biển. Tảo nở hoa rồi chết; sinh vật phân giải khi phân hủy chúng dùng hết oxygen hòa tan; cá và các động vật khác bị ngạt. Kết quả là một “vùng chết” thiếu oxygen.</p>
      <p><b>Khuếch đại sinh học.</b> Một chất độc bền vững như DDT hay methylmercury được tích trữ trong mỡ chứ không được thải ra. Mỗi sinh vật tiêu thụ ăn nhiều con mồi và giữ lại chất độc của chúng, nên nồng độ tăng lên ở mỗi bậc dinh dưỡng và cao nhất ở các loài săn mồi đầu bảng. DDT làm vỏ trứng của đại bàng và bồ nông mỏng đi.</p>
      <p><b>Các sự kiện tự nhiên</b> cũng gây xáo trộn: núi lửa phun trào, El Niño, lũ lụt và hỏa hoạn, và, trong thời gian địa chất, sự dịch chuyển của các lục địa và các vụ va chạm thiên thạch gây ra các cuộc đại tuyệt chủng. Sau mỗi lần như vậy, các dòng dõi sống sót đa dạng hóa để lấp vào các ổ sinh thái bị bỏ trống.</p>
    `,
    cam: { target: [ST.web + 0.5, -0.6, 0], az: -8, el: 6, dist: 27 }, lit: 'zebra', look: {}, scene: 'web',
    fig: "Một loài xâm lấn trong lưới thức ăn",
  },
];

const n0 = s => M.invasion(s.c);
const node = key => M.NODES.find(n => n.key === key);
const rel = (key, s) => pct(M.size(node(key), n0(s)));
export const PLATES = {
  chamber: { text: "Một buồng chọn lựa: một khay có giấy lọc ẩm ở một bên và giấy lọc khô ở bên kia. Các con bọ có thể di chuyển qua lại tự do.", facts: () => [['bugs', `${M.CHAMBER.n}`]] },
  moist: { text: "Nửa ẩm. Bọ đất (chân đều) thở bằng mang cần được giữ ẩm, nên những nơi ẩm giúp chúng sống sót.", facts: s => [["lỗi ở đây hiện tại", `${M.onMoist(s.c)}`]] },
  bugs: { text: "Mỗi con bọ đi ngẫu nhiên. Trên giấy ẩm, nó chậm lại và quay nhiều hơn; trên giấy khô, nó đi nhanh hơn. Nán lại nơi ẩm nên nó dành phần lớn thời gian ở đó: đây là động ứng (kinesis), không phải xu hướng động (taxis).", facts: s => [["phía ẩm", `${M.onMoist(s.c)}`], ["phía khô", `${M.CHAMBER.n - M.onMoist(s.c)}`], ["thời gian ở phía ẩm, mỗi con bọ", pct(M.MOIST_FRACTION)]] },
  mcurve: { text: "Tốc độ trao đổi chất cơ bản trên mỗi kilogram của động vật có vú, theo khối lượng cơ thể trên thang logarit. Động vật có vú nhỏ đốt nhiên liệu nhanh hơn nhiều trên mỗi kilogram.", facts: s => { const m = 10 ** M.metaLog(s.c); return [['mass', `${+m.toPrecision(2)} kg`], ["trên mỗi kg", `${F(M.perKg(m))} W/kg`]]; } },
  body: { text: "Cơ thể lớn lên theo khối lượng, và tổng nhiệt tỏa ra cũng tăng, nhưng chậm hơn khối lượng.", facts: s => { const m = 10 ** M.metaLog(s.c); return [['mass', `${+m.toPrecision(2)} kg`], ["toàn cơ thể", `${+M.bmr(m).toPrecision(2)} W`]]; } },
  mheat: { text: "Nhiệt mất đi trên mỗi kilogram. Cơ thể nhỏ có diện tích bề mặt trên mỗi kilogram lớn hơn, nên mất nhiệt nhanh hơn và phải sinh nhiệt nhanh hơn.", facts: s => [["trên mỗi kg", `${F(M.perKg(10 ** M.metaLog(s.c)))} W/kg`]] },
  ...Object.fromEntries(M.LEVELS.map((v, i) => [v.key, { text: `${v.name} (${v.eg}). ${i ? `Chúng nhận được khoảng ${pct(M.EFF)} năng lượng tích trữ ở bậc dưới.` : "Chúng thu nhận năng lượng ánh sáng và tích trữ trong các phân tử hữu cơ."}`, facts: () => [["năng lượng tích trữ", `${k(E(i))} kcal/m²/yr`], ["tỉ lệ so với sinh vật sản xuất", `${+(E(i) / E(0) * 100).toPrecision(2)}%`]] }])),
  sun: { text: "Ánh sáng mặt trời. Sinh vật sản xuất chỉ thu nhận một phần nhỏ ánh sáng chiếu tới; phần được thu nhận đó là nền của tháp năng lượng.", facts: () => [] },
  heat: { text: "Khoảng 90% năng lượng của mỗi bậc không đến được bậc tiếp theo: nó được dùng trong hô hấp và thất thoát dưới dạng nhiệt, hoặc nằm trong chất không bị ăn hay không được tiêu hóa, dành cho sinh vật phân giải.", facts: () => [["mất đi ở mỗi bậc", pct(1 - M.EFF)]] },
  passed: { text: "Khoảng 10% năng lượng của mỗi bậc trở thành sinh khối ở bậc trên.", facts: () => [["truyền đi ở mỗi bậc", pct(M.EFF)]] },
  atm: { text: "Carbon dioxide trong không khí. Quang hợp lấy nó đi; hô hấp và sự đốt cháy trả nó lại.", facts: () => [] },
  soil: { text: "Lá chết, gỗ, xác sinh vật và chất thải. Sinh vật phân giải hô hấp, trả carbon về không khí dưới dạng CO₂.", facts: () => [] },
  ocean: { text: "Đại dương hòa tan CO₂ từ không khí và giải phóng nó; đại dương chứa lượng carbon lớn hơn nhiều so với khí quyển.", facts: () => [] },
  fossil: { text: "Than đá, dầu mỏ và khí đốt: tàn tích của sinh vật bị chôn vùi hàng triệu năm. Đốt chúng thải CO₂ vào không khí nhanh hơn tốc độ chu trình loại bỏ.", facts: () => [] },
  plants: { text: "Sinh vật sản xuất cố định CO₂ thành đường nhờ quang hợp và giải phóng lại một phần qua hô hấp tế bào của chính chúng.", facts: () => [] },
  animals: { text: "Sinh vật tiêu thụ nhận carbon từ thức ăn, thải một phần thành CO₂ qua hô hấp, và để phần còn lại trong chất thải và cuối cùng là trong cơ thể chúng.", facts: () => [] },
  photo: { text: "Carbon đi vào sinh vật sống: quang hợp từ không khí, và sự ăn uống từ sinh vật sản xuất đến sinh vật tiêu thụ.", facts: () => [] },
  resp: { text: "Hô hấp tế bào của sinh vật sản xuất, sinh vật tiêu thụ và sinh vật phân giải trả carbon về không khí dưới dạng CO₂. Xác sinh vật đưa carbon vào đất.", facts: () => [] },
  exchange: { text: "CO₂ hòa tan vào nước biển nơi không khí có nhiều CO₂ hơn, và thoát ra nơi nước có nhiều hơn.", facts: () => [] },
  burn: { text: "Đốt nhiên liệu hóa thạch: carbon được tích trữ hàng triệu năm quay lại không khí chỉ trong vài thập kỉ.", facts: () => [] },
  ecurve: { text: `Tăng trưởng theo hàm mũ từ ${X.N0} cá thể với r_max = ${X.r} mỗi năm: N = ${X.N0}e^(${X.r}t).`, facts: s => { const t = M.expT(s.c); return [['t', `${F(t, 1)} yr`], ['N', `${Math.round(M.expN(t))}`]]; } },
  etan: { text: "Độ dốc của đường cong, dN/dt = r_max N. Nó tăng tỉ lệ với N.", facts: s => { const N = M.expN(M.expT(s.c)); return [['N', `${Math.round(N)}`], ['dN/dt', `${Math.round(X.r * N)} mỗi năm`]]; } },
  epop: { text: "Chính quần thể. Mỗi chấm là mười cá thể.", facts: s => [['N', `${Math.round(M.expN(M.expT(s.c)))}`]] },
  lexp: { text: "Tăng trưởng theo hàm mũ với cùng r_max, để so sánh. Hai đường chỉ trùng nhau khi N còn xa nhỏ hơn K.", facts: () => [] },
  lK: { text: `Sức chứa của môi trường, K = ${L.K}: quần thể lớn nhất mà môi trường sống có thể duy trì.`, facts: () => [['K', `${L.K}`], ['K/2', `${L.K / 2}`]] },
  lcurve: { text: "Tăng trưởng logistic: lúc đầu gần như theo hàm mũ, nhanh nhất tại K/2, rồi chững lại ở K.", facts: s => { const t = M.logT(s.c); return [['t', `${F(t, 1)} yr`], ['N', `${Math.round(M.logN(t))}`]]; } },
  ltan: { text: "Tốc độ tăng trưởng dN/dt = r_max N (K − N)/K: lúc đầu nhỏ, lớn nhất tại K/2, bằng không tại K.", facts: s => { const N = M.logN(M.logT(s.c)); return [['N', `${Math.round(N)}`], ["(K − N)/K", F((L.K - N) / L.K)], ['dN/dt', `${F(M.logRate(N), 1)} mỗi năm`]]; } },
  lpop: { text: "Quần thể. Mỗi chấm là mười cá thể.", facts: s => [['N', `${Math.round(M.logN(M.logT(s.c)))}`]] },
  prey: { text: "Con mồi. Chúng tăng lên khi ít động vật ăn thịt và giảm mạnh khi động vật ăn thịt nhiều.", facts: s => { const t = M.ppT(s.c); return [['year', F(t, 1)], ['prey', `${Math.round(M.prey(t))}`]]; } },
  pred: { text: "Động vật ăn thịt. Số lượng của chúng biến đổi theo con mồi, chậm hơn một phần tư chu kì.", facts: s => { const t = M.ppT(s.c); return [['year', F(t, 1)], ['predators', `${Math.round(M.pred(t))}`]]; } },
  quadA: { text: `Ô A: ${Q.even.join(', ')} cây thuộc bốn loài. Số lượng đều nhau cho chỉ số Simpson cao.`, facts: s => [["Chỉ số Simpson", F(M.SDI_EVEN)], ["cây còn đứng", pct(M.standing(Q.even, M.blight(s.c)))]] },
  quadB: { text: `Ô B: ${Q.uneven.join(', ')}. Vẫn bốn loài, nhưng một loài chiếm ưu thế nên chỉ số thấp.`, facts: s => [["Chỉ số Simpson", F(M.SDI_UNEVEN)], ["cây còn đứng", pct(M.standing(Q.uneven, M.blight(s.c)))]] },
  blight: { text: `Loài màu đỏ, bị một bệnh chỉ giết riêng nó. Khi nó là một trong bốn loài đều nhau thì mất mát ít; khi nó chiếm ưu thế thì phần lớn ô bị mất.`, facts: s => [['wilted', pct(M.blight(s.c))]] },
  ...Object.fromEntries(M.NODES.map(n => [n.key, { text: {
    phyto: "Thực vật phù du: sinh vật sản xuất của hồ. Trai vằn lọc chúng ra khỏi nước.",
    zoo: "Động vật phù du ăn thực vật phù du; khi thức ăn ít đi, số lượng của chúng giảm.",
    native: "Trai bản địa cũng lọc thực vật phù du. Chúng mất thức ăn vào tay loài xâm lấn, và bị ngạt khi trai vằn bám lên vỏ.",
    zebra: "Trai vằn: được đưa vào, không có động vật ăn thịt, kí sinh trùng hay đối thủ cạnh tranh kìm hãm, chúng tăng trưởng theo hàm mũ.",
    smallfish: "Cá nhỏ ăn động vật phù du, nên sự suy giảm lan đến chúng ở bậc dinh dưỡng cao hơn.",
    bigfish: "Cá walleye, loài săn mồi đầu bảng, ăn cá nhỏ: chúng chịu ảnh hưởng sau cùng và ít nhất.",
  }[n.key], facts: s => n.key === 'zebra' ? [["độ phong phú (so với đỉnh)", pct(n0(s))]] : [["kích thước so với trước khi xâm lấn", rel(n.key, s)]] }])),
  links: { text: "Mỗi liên kết chỉ từ sinh vật bị ăn đến sinh vật ăn, theo chiều dòng năng lượng.", facts: () => [] },
};
