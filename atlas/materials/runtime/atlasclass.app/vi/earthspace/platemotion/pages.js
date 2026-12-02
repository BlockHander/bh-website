// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const L = Object.fromEntries(M.LAYERS.map(l => [l.key, l]));

export const PAGES = [
  {
    kicker: "Chương 5", title: "Cấu trúc bên trong Trái Đất và kiến tạo mảng", sub: "một hành tinh nóng, có nhiều lớp, với bề mặt luôn chuyển động",
    body: `
      <p class="lede">Dưới chân bạn mặt đất có vẻ đứng yên, nhưng Trái Đất là một động cơ nhiệt. Nhiệt từ bên trong giữ cho lớp phủ cuộn chảy chậm, và chuyển động đó mang các mảng của lớp vỏ ngoài di chuyển trên bề mặt, mở ra đại dương, nâng lên núi non và gây ra động đất và núi lửa.</p>
      <p>Hình vẽ cắt Trái Đất ra. Một <b>lớp vỏ</b> đá mỏng nằm trên một <b>lớp phủ</b> dày; ở trung tâm là một <b>lõi</b> sắt và niken, phần ngoài là lỏng (màu đỏ), phần trong là rắn. Chưa ai khoan sâu hơn khoảng 12 km; hầu như mọi điều chúng ta biết về phần sâu bên trong đều đến từ sóng động đất đi qua nó.</p>
      <p>Chương này đi từ cấu trúc đó đến sự đối lưu điều khiển các mảng, điều xảy ra nơi các mảng gặp nhau, và các quá trình bên trong Trái Đất cùng trên bề mặt của nó cùng định hình đất liền như thế nào qua những thời gian và khoảng cách rất khác nhau.</p>`,
    cam: { target: [ST.layers, 0, 0], az: 18, el: 14, dist: 45 }, lit: 'outer', look: {}, scene: 'layers',
    fig: "Bên trong Trái Đất",
  },
  {
    kicker: '5.1', title: "Bên trong Trái Đất", sub: "vỏ, lớp phủ, lõi ngoài và lõi trong",
    body: `
      <p class="lede">Trái Đất phân lớp theo khối lượng riêng: vật liệu nặng nhất chìm xuống tâm khi hành tinh còn trẻ và nóng, còn vật liệu nhẹ nhất nổi lên trên cùng.</p>
      <table class="data">
        <tr><th>lớp</th><th>độ sâu (km)</th><th>trạng thái</th><th>khối lượng riêng (g/cm³)</th></tr>
        ${M.LAYERS.map(l => `<tr><td>${l.name}</td><td>${k(l.top)}–${k(l.bot)}</td><td>${l.state}</td><td>${l.rho}</td></tr>`).join('')}
      </table>
      <p>Lớp vỏ mỏng: trung bình khoảng ${L.crust.bot} km dưới các lục địa (lên đến khoảng 70 km dưới những dãy núi cao) và khoảng ${M.OCEAN_CRUST} km dưới các đại dương. Trong hình, nó được vẽ dày gấp bốn lần thực tế, nếu không sẽ không thấy được. Lớp vỏ và phần trên cứng của lớp phủ cùng tạo thành <b>thạch quyển</b>, dày khoảng ${M.LITHO} km, bị vỡ thành các mảng.</p>
      <p><b>Một phần bên trong đặc.</b> Khối lượng Trái Đất, ${(M.M_E / 1e24).toFixed(3)} × 10<sup>24</sup> kg, chia cho thể tích của nó (bán kính <i>R</i> = ${k(M.R_E)} km) cho khối lượng riêng trung bình:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{M}{\tfrac{4}{3}\pi R^3} \approx ${F(M.RHO_AVG, 2)}\ \text{g/cm}^3`)}</div>
      <p>Con số đó gấp khoảng hai lần khối lượng riêng của đá vỏ (${M.RHO_CRUST} g/cm³), nên phần sâu bên trong phải đặc hơn nhiều: một lõi sắt, giống các thiên thạch sắt còn sót lại từ lúc hệ Mặt Trời ra đời.</p>
      <p><b>Nhiệt.</b> Nhiệt độ tăng theo độ sâu, đến khoảng ${L.inner.T.replace('about ', '')} ở tâm, gần bằng nhiệt độ bề mặt Mặt Trời. Lõi ngoài ở thể lỏng, và các dòng sắt nóng chảy trong đó tạo ra <b>từ trường</b> của Trái Đất (các đốm đỏ chuyển động), che chắn bề mặt khỏi gió Mặt Trời. Lõi trong vẫn rắn vì áp suất ở đó rất cao.</p>`,
    cam: { target: [ST.layers, 0, 0], az: 18, el: 14, dist: 45 }, lit: 'outer', look: {}, scene: 'layers',
    fig: "Các lớp của Trái Đất",
  },
  {
    kicker: '5.2', title: "Sóng địa chấn tiết lộ phần bên trong", sub: "động đất cho phép chúng ta nhìn vào bên trong hành tinh như thế nào",
    body: `
      <p class="lede">Một trận động đất phát sóng qua toàn bộ Trái Đất. <b>Sóng P</b> (sơ cấp) đẩy và kéo đá dọc theo hướng truyền, giống âm thanh; chúng nhanh nhất và đi qua chất rắn, chất lỏng và chất khí. <b>Sóng S</b> (thứ cấp) làm đá rung sang hai bên; chúng chậm hơn và chỉ truyền qua chất rắn.</p>
      <p><b>Hình vẽ.</b> Sóng rời khỏi tâm động đất ở phía trên. Các máy đo địa chấn cách nó đến ${M.SHADOW.s}° quanh Trái Đất ghi được cả sóng P và sóng S. Xa hơn ${M.SHADOW.s}° không có sóng S nào đến cả: có thứ gì đó trên đường đi của chúng ở thể lỏng. Đó là <b>vùng bóng của sóng S</b>, và kích thước của nó cho biết bán kính của lõi ngoài lỏng, khoảng ${k(M.CMB_R)} km. Sóng P có đi qua lõi, nhưng chúng chậm lại và bị bẻ cong khi đi vào, để lại một vành từ ${M.SHADOW.p0}° đến ${M.SHADOW.p1}° nơi hầu như không có sóng P trực tiếp nào đến: <b>vùng bóng của sóng P</b>. Những sóng P yếu trong vùng đó, phản xạ từ một vật rắn, đã tiết lộ lõi trong vào năm 1936 (Inge Lehmann).</p>
      <p>Sóng cũng nhanh lên và bị bẻ cong khi đá đặc hơn theo độ sâu, đó là lý do đường đi của chúng cong. Đo thời gian hàng nghìn trận động đất tại hàng nghìn trạm cho phép các nhà địa chấn học vẽ bản đồ 3D của phần bên trong.</p>
      <p><b>Định vị một trận động đất.</b> Sóng S đến sau sóng P, và khoảng chênh lệch tăng theo khoảng cách. Ở phần trên của vỏ, với P khoảng ${M.WAVE.vp} km/s và S khoảng ${M.WAVE.vs} km/s,</p>
      <div class="eq">${tex(String.raw`d = \frac{\Delta t}{1/v_S - 1/v_P}`)}</div>
      <p>Một độ chênh S−P là ${M.EX_LAG} s đặt trận động đất cách ${M.EX_LAG} ÷ (1/${M.WAVE.vs} − 1/${M.WAVE.vp}) ≈ ${k(M.EX_KM)} km. Khoảng cách từ ba trạm, vẽ thành các đường tròn trên bản đồ, giao nhau tại chấn tâm.</p>`,
    cam: { target: [ST.seismic, -0.3, 0], az: 0, el: 4, dist: 45 }, lit: 'shadow', look: {}, scene: 'seismic',
    fig: "Các tia địa chấn và vùng bóng",
  },
  {
    kicker: '5.3', title: "Đối lưu lớp phủ", sub: "động cơ nhiệt dưới các mảng",
    body: `
      <p class="lede">Nhiệt chảy ra khỏi bên trong Trái Đất với công suất khoảng ${M.HEAT_TW} nghìn tỉ watt (terawatt). Khoảng một nửa đến từ sự phân rã của urani, thori và kali phóng xạ trong đá; phần còn lại là nhiệt còn sót từ lúc Trái Đất hình thành và từ lõi.</p>
      <p>Nhiệt đó di chuyển qua lớp phủ chủ yếu bằng <b>đối lưu</b>. Lớp phủ là đá rắn, nhưng qua hàng triệu năm nó chảy như chất dẻo rất đặc. Đá được nung nóng ở đáy giãn nở, trở nên ít đặc hơn và từ từ trồi lên; gần đỉnh nó lan ra, nguội đi, trở nên đặc hơn và lại chìm xuống. <b>Hình vẽ</b> cho thấy hai cuộn như vậy: đá nóng trồi lên dưới một sống núi (đỏ), đá lạnh chìm xuống ở hai bên (xanh).</p>
      <p><b>Điều gì làm các mảng chuyển động.</b> Các mảng là phần đỉnh lạnh của hệ thống này. Nơi một mảng già, lạnh và đặc, nó chìm vào lớp phủ tại đới hút chìm và kéo phần còn lại của mảng theo sau (<b>lực kéo của mảng chìm</b>, lực lớn nhất). Tại các sống núi, đá nóng trồi lên nâng đáy biển, và các mảng trượt xuống dốc ra xa (<b>lực đẩy của sống núi</b>). Các mảng di chuyển khoảng ${M.CONV_RATE[0]} đến ${M.CONV_RATE[1]} cm mỗi năm, xấp xỉ tốc độ mọc của móng tay.</p>
      <p>Đối lưu cũng là cách lõi ngoài hoạt động: sắt lỏng của nó cuộn chảy khi nhiệt thoát ra, giữ cho từ trường tiếp diễn. Không có nhiệt bên trong, Trái Đất sẽ chết về mặt địa chất, như Mặt Trăng.</p>`,
    cam: { target: [ST.convect, -0.4, 0], az: 0, el: 6, dist: 42 }, lit: 'flow', look: {}, scene: 'convect',
    fig: "Đối lưu trong lớp phủ",
  },
  {
    kicker: '5.4', title: "Ranh giới mảng", sub: "nơi các mảng tách ra, va chạm và trượt qua nhau",
    body: `
      <p class="lede">Hầu hết động đất, núi lửa và dãy núi nằm dọc theo rìa các mảng. Điều hình thành ở đó phụ thuộc vào cách hai mảng chuyển động.</p>
      <table class="data">
        <tr><th>ranh giới</th><th>chuyển động</th><th>điều hình thành</th><th>ví dụ</th></tr>
        <tr><td>phân kỳ</td><td>tách ra</td><td>sống núi giữa đại dương và đáy biển mới; thung lũng tách giãn trên đất liền</td><td>${M.EXAMPLES.divergent.join('; ')}</td></tr>
        <tr><td>hội tụ</td><td>tiến lại gần</td><td>rãnh và núi lửa nơi một mảng hút chìm; dãy núi nơi các lục địa va chạm</td><td>${M.EXAMPLES.convergent.join('; ')}</td></tr>
        <tr><td>chuyển dạng</td><td>trượt qua nhau</td><td>đứt gãy và động đất; vỏ không được tạo ra cũng không bị hủy</td><td>${M.EXAMPLES.transform.join('; ')}</td></tr>
      </table>
      <p><b>Hình vẽ.</b> Bên trái: hai mảng tách ra và magma lấp đầy khoảng trống. Giữa: một mảng đại dương đặc lặn xuống dưới một lục địa tại một rãnh; nước mang xuống theo nó làm tan chảy lớp phủ phía trên, nuôi các núi lửa. Bên phải: nhìn từ trên xuống, hai mảng cọ xát qua nhau dọc một đứt gãy, và một con đường xây ngang qua bị xé toạc, như những con đường ngang qua đứt gãy San Andreas.</p>
      <p>Các mảng không trượt êm. Ma sát khóa chúng cho đến khi ứng suất tích tụ vượt qua nó, và đá gãy đột ngột: một <b>trận động đất</b>. Những trận động đất lớn nhất xảy ra tại các đới hút chìm, như ở Chile năm 1960 và Nhật Bản năm 2011.</p>`,
    cam: { target: [ST.bounds, 0.3, 0], az: 0, el: 24, dist: 45 }, lit: 'convergent', look: {}, scene: 'bounds',
    fig: "Ba loại ranh giới mảng",
  },
  {
    kicker: '5.5', title: "Xây dựng và bào mòn đất liền", sub: "các lực bên trong nâng nó lên, các lực bề mặt phá nó xuống",
    body: `
      <p class="lede">Hình dạng của đất liền là một cuộc đua tranh. Các quá trình do nhiệt bên trong Trái Đất điều khiển (núi lửa, nâng lên, va chạm mảng) xây nên nó; các quá trình do Mặt Trời và lực hấp dẫn điều khiển (phong hóa, xói mòn do nước, băng và gió, lở đất) bào mòn nó. Chúng tác động ở những quy mô rất khác nhau, từ một trận lở đất trong vài giây đến một dãy núi qua hàng chục triệu năm.</p>
      <p><b>Hình vẽ</b> là một <b>điểm nóng</b>: một cột lớp phủ nóng đứng yên trong khi một mảng chuyển động phía trên nó. Mỗi núi lửa lớn lên trên cột đó, bị đưa đi, tắt hẳn, bị mưa và sóng bào mòn và chìm xuống khi mảng bên dưới nguội đi. Hawaii hình thành theo cách này; chỗ gấp khúc trong chuỗi Hawaii–Emperor ghi lại sự thay đổi hướng của Mảng Thái Bình Dương khoảng ${M.HAWAII_BEND} triệu năm trước.</p>
      <p><b>Ví dụ</b> (chuỗi giả định). Dung nham cổ nhất trên mỗi đảo:</p>
      <table class="data">
        <tr><th>khoảng cách từ điểm nóng (km)</th>${M.CHAIN.map(([d]) => `<td>${d}</td>`).join('')}</tr>
        <tr><th>tuổi (triệu năm)</th>${M.CHAIN.map(([, a]) => `<td>${a}</td>`).join('')}</tr>
      </table>
      <p>Mảng đã di chuyển ${M.CHAIN.at(-1)[0]} km trong ${F(M.CHAIN.at(-1)[1] - M.CHAIN[0][1])} triệu năm: ${M.CHAIN.at(-1)[0]} × 10<sup>5</sup> cm ÷ ${F(M.CHAIN.at(-1)[1] - M.CHAIN[0][1])} × 10<sup>6</sup> năm ≈ ${F(M.RATE)} cm mỗi năm.</p>
      <p><b>Núi</b> hoạt động theo cách tương tự. Một dãy núi cao lên ${M.UPLIFT.up} mm mỗi năm trong khi xói mòn bóc đi ${M.UPLIFT.down} mm mỗi năm (tốc độ giả định) thì tăng ${M.UPLIFT.up - M.UPLIFT.down} mm mỗi năm, ${M.NET_KM_PER_MYR} km trong một triệu năm. Khi sự nâng lên dừng lại, xói mòn thắng thế: dãy Appalachia, từng có lẽ cao như dãy Himalaya, nay chỉ còn là tàn tích bị bào mòn.</p>`,
    cam: { target: [ST.hotspot, 0, 0], az: 10, el: 14, dist: 45 }, lit: 'islands', look: {}, scene: 'hotspot',
    fig: "Một điểm nóng dưới một mảng đang chuyển động",
  },
];

export const PLATES = {
  // 5.1
  ...Object.fromEntries(M.LAYERS.map(l => [l.key, { text: `${l.name}: ${l.state}.`, facts: () => [['depth', `${k(l.top)}–${k(l.bot)} km`], ['density', `${l.rho} g/cm³`], ['temperature', l.T]] }])),
  dynamo: { text: "Sắt lỏng trong lõi ngoài, được giữ chuyển động nhờ nhiệt thoát ra và sự quay của Trái Đất. Kim loại chuyển động hoạt động như một máy phát điện, tạo ra từ trường của Trái Đất.", facts: () => [] },
  // 5.2
  globe: { text: "Trái Đất trong mặt cắt: lớp phủ đá và vỏ quanh lõi ngoài lỏng.", facts: () => [["bán kính lõi", `${k(M.CMB_R)} km`]] },
  quake: { text: "Tiêu điểm của trận động đất, nơi đá gãy đầu tiên. Điểm trên bề mặt phía trên nó là chấn tâm.", facts: () => [] },
  swave: { text: "Sóng S: rung sang hai bên mà chỉ chất rắn mới truyền được. Chúng dừng lại ở lõi ngoài.", facts: () => [["tốc độ (vỏ trên)", `khoảng ${M.WAVE.vs} km/s`]] },
  pwave: { text: "Sóng P: sóng đẩy–kéo, đến đầu tiên. Chúng đi qua lõi nhưng bị bẻ cong khi đi vào và ra khỏi nó.", facts: () => [["tốc độ (vỏ trên)", `khoảng ${M.WAVE.vp} km/s`]] },
  shadow: { text: "Nơi sóng không đến. Không có sóng S xa hơn 104° (lõi là chất lỏng); không có sóng P trực tiếp từ 104° đến 140° (lõi bẻ cong chúng).", facts: () => [["Bóng S", `xa hơn ${M.SHADOW.s}°`], ["Bóng P", `${M.SHADOW.p0}°–${M.SHADOW.p1}°`]] },
  // 5.3
  mantle2: { text: "Một lát cắt của lớp phủ, sâu gần 2,900 km, vẽ phẳng hơn nhiều so với thực tế.", facts: () => [] },
  cells: { text: "Các cuộn đối lưu: cùng một khối đá đi vòng quanh, trồi lên khi nóng và chìm xuống khi lạnh, qua hàng chục triệu năm.", facts: () => [["dòng nhiệt thoát ra khỏi Trái Đất", `khoảng ${M.HEAT_TW} TW`]] },
  flow: { text: "Đá nóng kém đặc nên trồi lên; đá lạnh đặc hơn nên chìm xuống.", facts: () => [] },
  plates2: { text: "Các mảng: bị đưa ra xa nơi đá trồi lên, và bị kéo xuống nơi mảng lạnh chìm.", facts: () => [['speed', `${M.CONV_RATE[0]}–${M.CONV_RATE[1]} cm/năm`]] },
  // 5.4
  divergent: { text: "Một ranh giới phân kỳ: các mảng tách ra và magma trồi lên tạo vỏ mới.", facts: () => [['examples', M.EXAMPLES.divergent.join(', ')]] },
  convergent: { text: "Một ranh giới hội tụ: ở đây một mảng đại dương hút chìm dưới một lục địa, tạo nên một rãnh và một hàng núi lửa.", facts: () => [['examples', M.EXAMPLES.convergent.join(', ')]] },
  transform: { text: "Một ranh giới chuyển dạng, nhìn từ trên xuống: các mảng trượt qua nhau, và mọi thứ xây ngang qua đứt gãy đều bị lệch.", facts: () => [['example', M.EXAMPLES.transform[0]]] },
  // 5.5
  plate5: { text: "Một mảng đại dương chuyển động trên một điểm nóng cố định.", facts: () => [['speed', `khoảng ${F(M.RATE)} cm/năm`]] },
  sea5: { text: "Mực nước biển. Các đảo cổ bị xói mòn và chìm xuống dưới nó, trở thành các núi ngầm.", facts: () => [] },
  plume: { text: "Một cột lớp phủ: đá nóng trồi lên từ sâu trong lớp phủ, nóng chảy khi gần bề mặt.", facts: () => [] },
  islands: { text: "Mỗi đảo được xây trên cột nóng, rồi bị đưa đi, bị xói mòn bào mòn và chìm xuống khi mảng nguội đi.", facts: () => M.CHAIN.map(([d, a]) => [`${d} km`, `${a} triệu năm`]) },
  motion5: { text: "Chuyển động của mảng: các đảo càng già theo hướng nó chuyển động.", facts: () => [] },
};
