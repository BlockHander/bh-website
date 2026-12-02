// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const L = Object.fromEntries(M.LIFE.map(l => [l.key, l]));

export const PAGES = [
  {
    kicker: "Chương 8", title: "Trái Đất và hoạt động của con người", sub: "tài nguyên, thiên tai và cách sống bền vững",
    body: `
      <p class="lede">Con người phụ thuộc vào Trái Đất để có nước, đất, nhiên liệu và kim loại, sống chung với động đất, lũ lụt và bão của nó, và đến lượt mình làm thay đổi nó. Năm ${M.POP[2][0]}, dân số thế giới vượt ${M.POP[2][1]} tỉ người.</p>
      <p>Hình vẽ cắt ra một cảnh quan để cho thấy điều thu hút con người đến một nơi: một con sông cho nước và giao thông, đất màu mỡ trên bãi bồi của nó, nước ngầm bên dưới, than đá và quặng kim loại trong đá.</p>
      <p>Chương này xem xét tài nguyên và thiên tai định hình nơi con người sống như thế nào, cách cân nhắc các nguồn năng lượng khác nhau, cách mô hình hóa liệu một cách sử dụng tài nguyên có thể kéo dài không, và cách con người đã giảm tác động của mình lên các hệ thống Trái Đất.</p>`,
    cam: { target: [ST.land - 0.6, 0.4, 0], az: 0, el: 10, dist: 40 }, lit: 'town', look: {}, scene: 'land',
    fig: "Nơi con người định cư gần",
  },
  {
    kicker: '8.1', title: "Tài nguyên định hình nơi chúng ta sống", sub: "nước, đất, năng lượng và khoáng sản",
    body: `
      <p class="lede"><b>Tài nguyên thiên nhiên</b> là những vật liệu con người lấy từ Trái Đất. Một số là <b>tái tạo được</b> trong thang thời gian của con người (nước ngọt, đất, gỗ, cá, ánh sáng Mặt Trời, gió); số khác là <b>không tái tạo được</b>, hình thành qua hàng triệu năm (than, dầu, khí tự nhiên, quặng kim loại).</p>
      <p><b>Nước và đất trước hết.</b> Những thành phố sớm nhất mọc lên dọc theo các con sông: sông Nile, sông Tigris và Euphrates, sông Indus, sông Hoàng Hà. Sông cho nước ngọt và giao thông, và lũ của chúng bồi đắp đất màu mỡ (lớp sẫm màu trong hình). Đất núi lửa cũng màu mỡ, đó là lý do các trang trại tụ lại trên sườn núi lửa đang hoạt động.</p>
      <p><b>Tài nguyên phân bố không đều</b> vì địa chất tạo ra chúng không đều. Than hình thành từ thực vật đầm lầy bị chôn ở những nơi và thời kỳ nhất định; dầu và khí từ sinh vật phù du đại dương bị chôn trong các bồn trầm tích. Nhiều quặng kim loại, như đồng và vàng, được tập trung bởi các dòng chất lưu nóng quanh magma ở ranh giới các mảng, nên các thị trấn khai mỏ tụ lại trong các vành đai núi. Nước ngầm tích tụ trong các lớp đá xốp gọi là <b>tầng chứa nước</b>.</p>
      <p><b>Sử dụng chúng làm thay đổi đất đai.</b> Bơm một tầng chứa nước nhanh hơn mưa bổ sung làm hạ mực nước ngầm và có thể làm đất sụt lún. Khai mỏ để lại hố và đá thải; đắp đập chặn sông giữ lại trầm tích vốn làm mới bãi bồi của nó.</p>
      <p><b>Sống chung với thiên tai.</b> Chính những nơi thu hút con người có thể nguy hiểm: bãi bồi màu mỡ bị ngập, các bờ biển đối mặt với bão và nước biển dâng, sườn núi lửa phun trào. Nơi con người định cư là sự đánh đổi giữa tài nguyên và rủi ro (trang 8.2).</p>`,
    cam: { target: [ST.land - 0.6, 0.4, 0], az: 0, el: 10, dist: 40 }, lit: 'ore', look: {}, scene: 'land',
    fig: "Nơi con người định cư gần",
  },
  {
    kicker: '8.2', title: "Thiên tai", sub: "động đất, núi lửa phun trào, lũ lụt và bão",
    body: `
      <p class="lede">Một <b>thiên tai</b> trở thành thảm họa khi nó xảy ra nơi con người sống. Không thể ngăn thiên tai, nhưng có thể giảm rủi ro bằng cách chọn nơi và cách xây dựng.</p>
      <p><b>Đo động đất.</b> <b>Độ lớn</b> động đất là một thang logarit. Mỗi bậc nguyên có nghĩa là chuyển động mặt đất trên địa chấn đồ lớn gấp khoảng ${M.AMP_STEP}×, và năng lượng giải phóng lớn gấp khoảng ${k(M.ENERGY_STEP)}× (các khối lập phương, mỗi khối có thể tích gấp khoảng ${k(M.ENERGY_STEP)} lần khối trước):</p>
      <div class="eq">${tex(String.raw`10^{1.5} \approx ${F(M.ENERGY_STEP)}, \qquad \text{M}8 \text{ vs M}6: \; 10^{1.5 \times 2} = ${k(M.energyRatio(6, 8))}`)}</div>
      <p>Địa chấn đồ trong hình cho thấy điều đó: động đất độ lớn 6 hầu như chỉ gợn nhẹ ở thang mà độ lớn 8 dao động vượt khỏi biểu đồ. Trên toàn thế giới mỗi năm có khoảng ${M.PER_YEAR.m7} trận động đất độ lớn 7 trở lên, và khoảng ${M.PER_YEAR.m8} trận độ lớn 8 trở lên. Trận lớn nhất từng ghi nhận là ${M.QUAKES[0].name} (độ lớn ${M.QUAKES[0].m}); trận động đất ${M.QUAKES[1].name} (độ lớn ${M.QUAKES[1].m}) gây ra một cơn sóng thần làm khoảng 18,000 người thiệt mạng.</p>
      <p><b>Nơi thiên tai xảy ra</b> theo các hệ thống của hành tinh. Hầu hết động đất và núi lửa nằm trên ranh giới các mảng (chương 5). Bão nhiệt đới hình thành trên các đại dương nhiệt đới ấm. Lũ lụt theo sau mưa lớn và tuyết tan ở các thung lũng sông.</p>
      <p><b>Giảm rủi ro.</b> Quy chuẩn xây dựng và các bộ cách ly móng giúp nhà cửa đứng vững khi động đất. Bản đồ thiên tai giữ nhà ở tránh xa bãi bồi và đứt gãy. Hệ thống cảnh báo (máy đo địa chấn, phao sóng thần, theo dõi bão bằng vệ tinh) mua thời gian để sơ tán.</p>`,
    cam: { target: [ST.hazards - 1.4, -0.2, 0], az: 0, el: 6, dist: 40 }, lit: 'm8', look: {}, scene: 'hazards',
    fig: "Động đất độ lớn 6, 7 và 8",
  },
  {
    kicker: '8.3', title: "Cân nhắc các lựa chọn năng lượng", sub: "chi phí, lợi ích và rủi ro",
    body: `
      <p class="lede">Mọi cách sản xuất điện đều có chi phí, lợi ích và rủi ro. So sánh chúng một cách công bằng nghĩa là tính cả vòng đời của mỗi nguồn: khai thác hoặc trồng nhiên liệu, xây nhà máy, vận hành và dọn dẹp sau đó.</p>
      <p><b>Khí nhà kính trong toàn bộ vòng đời</b> (IPCC AR5, trung vị gam CO₂ tương đương trên mỗi kWh điện; hình vẽ):</p>
      <table class="data">
        <tr><th>nguồn</th><th>g CO₂e trên mỗi kWh</th></tr>
        ${M.LIFE.map(l => `<tr><td>${l.name}</td><td>${l.g}</td></tr>`).join('')}
      </table>
      <p>Với một hộ gia đình giả định dùng ${k(M.HOME_KWH)} kWh mỗi năm, điện từ than sẽ thải khoảng ${F(M.homeTonnes(L.coal.g))} tấn CO₂ tương đương vào không khí, còn điện gió khoảng ${F(M.homeTonnes(L.wind.g), 2)} tấn:</p>
      <div class="eq">${tex(String.raw`${k(M.HOME_KWH)}\ \text{kWh} \times ${L.coal.g}\ \tfrac{\text{g}}{\text{kWh}} = ${k(M.HOME_KWH * L.coal.g)}\ \text{g} \approx ${F(M.homeTonnes(L.coal.g))}\ \text{t}`)}</div>
      <p><b>Những điều khác cần cân nhắc.</b> Đốt than còn thải lưu huỳnh, bồ hóng và thủy ngân gây hại cho sức khỏe. Khí tự nhiên cháy sạch hơn nhưng rò rỉ methane. Mặt Trời và gió sạch nhưng thay đổi theo thời tiết, nên cần lưu trữ hoặc dự phòng. Thủy điện làm ngập thung lũng và chặn cá. Điện hạt nhân chạy ổn định với ít carbon nhưng để lại chất thải phóng xạ phải lưu trữ hàng nghìn năm. Khai thác kim loại và nhiên liệu làm xáo trộn đất đai với mọi nguồn.</p>
      <p><b>Một giải pháp thiết kế tốt</b> nêu rõ các tiêu chí (chi phí, độ tin cậy, an toàn, tác động môi trường) và các ràng buộc, rồi so sánh các phương án theo tất cả chúng, chứ không chỉ một.</p>`,
    cam: { target: [ST.energy, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'coal', look: {}, scene: 'energy',
    fig: "Phát thải trong vòng đời của điện",
  },
  {
    kicker: '8.4', title: "Mô hình hóa sự bền vững", sub: "cách sử dụng tài nguyên này có thể kéo dài không?",
    body: `
      <p class="lede">Một cách sử dụng tài nguyên là <b>bền vững</b> nếu nó có thể tiếp diễn vô thời hạn mà không làm cạn tài nguyên. Một mô hình máy tính có thể kiểm tra điều đó trước khi tài nguyên cạn kiệt.</p>
      <p><b>Hình vẽ là một mô phỏng</b> một nghề cá, với những con số bịa ra. Biển chứa được tối đa ${M.FISH.K} nghìn tấn cá. Mỗi năm đàn cá tăng thêm</p>
      <div class="eq">${tex(String.raw`\text{growth} = ${M.FISH.r}\,N\left(1 - \frac{N}{${M.FISH.K}}\right)`)}</div>
      <p>con số này nhỏ khi có ít cá để sinh sản, và nhỏ trở lại khi biển gần đầy. Nó lớn nhất khi đầy một nửa, nơi cá bù lại</p>
      <div class="eq">${tex(String.raw`${M.FISH.r} \times 50 \times \left(1 - \tfrac{50}{${M.FISH.K}}\right) = ${M.MSY}\ \text{thousand tonnes a year}`)}</div>
      <p>Đó là mức tối đa có thể đánh bắt năm này qua năm khác. Mô hình trừ sản lượng đánh bắt mỗi năm và tính tiến từng năm một:</p>
      <ul>
        <li><b>Đánh bắt ${M.FISH.low} mỗi năm</b> (xanh): đàn cá giảm cho đến khi mức tăng bằng với sản lượng đánh bắt, rồi ổn định gần ${k(M.settle(M.FISH.low))} nghìn tấn. Bền vững.</li>
        <li><b>Đánh bắt ${M.FISH.high} mỗi năm</b> (đỏ): sản lượng đánh bắt luôn nhiều hơn lượng cá có thể bù lại, nên đàn cá co lại ngày càng nhanh và biến mất vào năm ${M.collapseYear}.</li>
      </ul>
      <p>Điều này đã xảy ra thật: nghề cá tuyết Grand Banks ngoài khơi Newfoundland sụp đổ và bị đóng cửa vào năm 1992. Lập luận tương tự áp dụng cho nước ngầm, đất và rừng. Tăng dân số làm tăng nhu cầu: có ${M.POP[0][1]} tỉ người vào khoảng năm ${M.POP[0][0]}, ${M.POP[1][1]} tỉ vào năm ${M.POP[1][0]}, và ${M.POP[2][1]} tỉ vào năm ${M.POP[2][0]} (LHQ).</p>`,
    cam: { target: [ST.sustain, 0, 0], az: 0, el: 4, dist: 33 }, lit: 'hard', look: {}, scene: 'sustain',
    fig: "Một nghề cá, được mô phỏng",
  },
  {
    kicker: '8.5', title: "Giảm tác động của chúng ta", sub: "tầng ozone đang hồi phục như thế nào",
    body: `
      <p class="lede">Hoạt động của con người làm thay đổi các hệ thống Trái Đất, và con người có thể đổi hướng. Tầng ozone là thành công rõ ràng nhất.</p>
      <p><b>Vấn đề.</b> Ozone trên cao trong tầng bình lưu hấp thụ phần lớn tia cực tím có hại của Mặt Trời. Các hóa chất gọi là <b>CFC</b>, dùng trong tủ lạnh và bình xịt, trôi lên đó, nơi ánh sáng Mặt Trời phá chúng ra và giải phóng clo. Mỗi nguyên tử clo có thể phá hủy hàng nghìn phân tử ozone. Năm 1985, các nhà khoa học báo cáo một “lỗ thủng” ozone theo mùa rất sâu trên Nam Cực.</p>
      <p><b>Giải pháp.</b> Năm ${M.MONTREAL}, <b>Nghị định thư Montreal</b> bắt đầu loại bỏ dần CFC, và mọi quốc gia trên thế giới đã ký nó kể từ đó. Clo trong tầng bình lưu đạt đỉnh vào cuối những năm 1990 và đang giảm chậm, vì CFC tồn tại hàng thập kỷ trong không khí (hình vẽ; sơ đồ). Tầng ozone được kỳ vọng sẽ trở lại trạng thái năm 1980 vào khoảng ${M.RECOVER.rest} ở hầu hết thế giới, ${M.RECOVER.arctic} trên Bắc Cực và ${M.RECOVER.antarctic} trên Nam Cực (WMO/UNEP, 2022).</p>
      <p><b>Những thành công khác.</b> Các bộ lọc khí trên nhà máy điện và giới hạn phát thải lưu huỳnh đã giảm mưa axit ở Bắc Mỹ và châu Âu. Loại bỏ chì khỏi xăng làm giảm chì trong máu trẻ em. Trồng lại rừng, động cơ sạch hơn và tái chế cũng giảm tác động.</p>
      <p><b>Các hệ thống liên kết với nhau</b>. Một thay đổi ở một hệ thống lan sang các hệ thống khác: CFC (do con người tạo ra) làm mỏng ozone trong khí quyển, để nhiều tia cực tím hơn đến sinh vật trong sinh quyển. Carbon dioxide từ đốt nhiên liệu hóa thạch làm khí quyển ấm lên, axit hóa thủy quyển và làm thay đổi nơi thực vật và động vật có thể sống. Các mô hình và phép đo về những liên kết này cho thấy giải pháp nào sẽ hiệu quả.</p>`,
    cam: { target: [ST.ozone - 0.6, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'hole', look: {}, scene: 'ozone',
    fig: "Lỗ thủng ozone mở ra rồi khép lại",
  },
];

export const PLATES = {
  // 8.1
  ground: { text: "Một cảnh quan được cắt ra: núi, một thung lũng sông và bờ biển.", facts: () => [] },
  soil: { text: "Đất bãi bồi, được làm mới sau mỗi trận lũ: đất màu mỡ cho các trang trại.", facts: () => [] },
  aquifer: { text: "Một tầng chứa nước: đá xốp có các lỗ rỗng chứa nước ngầm.", facts: () => [] },
  seam: { text: "Than: tàn tích của thực vật đầm lầy, bị chôn và nén qua hàng triệu năm. Không tái tạo được.", facts: () => [] },
  ore: { text: "Quặng kim loại, được tập trung bởi các dòng chất lưu nóng quanh magma cổ. Không tái tạo được.", facts: () => [] },
  ocean: { text: "Bờ biển: đánh cá, bến cảng và thương mại, cùng bão và nước biển dâng.", facts: () => [] },
  town: { text: "Một thị trấn nơi các tài nguyên gặp nhau: nước ngọt, đất màu mỡ, một tuyến đường ra biển.", facts: () => [] },
  river: { text: "Một con sông: nước, giao thông, năng lượng và những trận lũ bồi đắp phù sa, cùng nguy cơ lũ lụt.", facts: () => [] },
  well: { text: "Một giếng lấy nước ngầm. Bơm nhanh hơn mưa bổ sung làm hạ mực nước ngầm của tầng chứa nước.", facts: () => [] },
  // 8.2
  seismo: { text: "Cùng một máy đo địa chấn ghi các trận động đất độ lớn 6, 7 và 8: mỗi bậc dao động rộng gấp 10 lần.", facts: s => [['magnitude', `${M.magAt(s.c)}`]] },
  ...Object.fromEntries([6, 7, 8].map(m => [`m${m}`, { text: `Năng lượng giải phóng bởi một trận động đất độ lớn ${m}, vẽ dưới dạng thể tích.`, facts: () => [["so với độ lớn 6", `${k(M.energyRatio(6, m))}×`]] }])),
  // 8.3
  ...Object.fromEntries(M.LIFE.map(l => [l.key, { text: `${l.name}: phát thải khí nhà kính trong toàn vòng đời, từ xây nhà máy và lấy nhiên liệu đến vận hành và tháo dỡ.`, facts: () => [["g CO₂e trên mỗi kWh", `${l.g}`], ["hộ gia đình giả định", `${F(M.homeTonnes(l.g), 2)} t/yr`]] }])),
  axis3: { text: "Trung vị phát thải trong vòng đời (IPCC AR5 WG3, Phụ lục III).", facts: () => [] },
  // 8.4
  capacity: { text: "Lượng cá nhiều nhất mà biển có thể nuôi (con số bịa ra).", facts: () => [['capacity', `${M.FISH.K} nghìn tấn`]] },
  gentle: { text: "Đánh bắt ít hơn lượng đàn cá có thể bù lại: nó ổn định.", facts: s => [['catch', `${M.FISH.low} một năm`], ['stock', `${k(M.at(M.LOW, M.fishY(s.c)))}`]] },
  hard: { text: "Đánh bắt nhiều hơn lượng đàn cá có thể bù lại: nó sụp đổ.", facts: s => [['catch', `${M.FISH.high} một năm`], ['stock', `${k(M.at(M.HIGH, M.fishY(s.c)))}`], ["biến mất vào năm", `${M.collapseYear}`]] },
  // 8.5
  chlorine: { text: "Clo từ CFC trong tầng bình lưu (hình dạng sơ đồ): nó tăng đến cuối những năm 1990 và đang giảm chậm.", facts: () => [['peak', "cuối những năm 1990"]] },
  protocol: { text: "Nghị định thư Montreal, ký năm 1987, đã loại bỏ dần CFC trên toàn thế giới.", facts: () => [['signed', `${M.MONTREAL}`]] },
  ozone: { text: "Ozone trong tầng bình lưu trên Nam Cực, hấp thụ tia cực tím có hại.", facts: () => [] },
  hole: { text: "Lỗ thủng ozone mở ra mỗi mùa xuân Nam Cực (kích thước theo sơ đồ).", facts: () => [["trở lại mức năm 1980", `about ${M.RECOVER.antarctic}`]] },
};
