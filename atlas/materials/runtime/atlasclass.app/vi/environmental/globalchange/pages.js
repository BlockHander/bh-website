// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 10,200
const pct = x => `${Math.round(x * 100)}%`;
const BU = M.BUDGET, G = M.GASES, Fr = M.FRAG;
const sgn = x => (x < 0 ? '−' : '+') + Math.abs(x).toFixed(2);

export const PAGES = [
  {
    kicker: "Chương 9", title: "Biến đổi toàn cầu", sub: "ozone, hiệu ứng nhà kính và sự mất đa dạng sinh học",
    body: `
      <p class="lede">Con người hiện nay thay đổi cả hành tinh: các chất khí trong không khí, nhiệt độ của đại dương, loài nào sống ở đâu và loài nào sống sót.</p>
      <p>Hình cho thấy sự thay đổi ở trung tâm của chủ đề này. Ánh sáng Mặt Trời (màu xanh lam) đi qua không khí và làm ấm mặt đất. Mặt đất ấm bức xạ tia hồng ngoại (màu đỏ). Nitrogen và oxygen để nó đi qua, nhưng một vài khí, carbon dioxide, hơi nước, methane, nitrous oxide, hấp thụ nó và gửi một phần trở xuống. Thêm nhiều các khí đó giữ nhiều nhiệt hơn gần bề mặt.</p>
      <p>Chủ đề gồm ba phần. Đầu tiên là tầng ozone: chlorine từ CFC đã làm nó mỏng đi như thế nào, và một hiệp ước đang để nó lành lại ra sao. Tiếp theo là hiệu ứng nhà kính và biến đổi khí hậu theo sau từ nhiều khí nhà kính hơn, cùng tác động của nó lên đại dương: ấm lên và acid hóa. Cuối cùng là sự mất đa dạng sinh học: các loài xâm lấn, các loài nguy cấp và những áp lực của con người đằng sau cả hai.</p>
      <p>Biến đổi toàn cầu là chủ đề nặng nhất trong kì thi AP, chiếm 15–20% trọng số trắc nghiệm, và thường cung cấp số liệu cho một câu hỏi tự luận.</p>`,
    cam: { target: [ST.green, 1.4, 0], az: 14, el: 10, dist: 40 }, lit: 'back', look: {}, scene: 'green',
    fig: "Hiệu ứng nhà kính",
  },
  {
    kicker: '9.1', title: "Sự suy giảm ozone ở tầng bình lưu", sub: "một nguyên tử chlorine phá hủy hàng nghìn phân tử ozone như thế nào",
    body: `
      <p class="lede">Ozone (O<sub>3</sub>) trong tầng bình lưu, ở độ cao khoảng ${M.OZONE.layer[0]}–${M.OZONE.layer[1]} km, hấp thụ phần lớn bức xạ tử ngoại của Mặt Trời trước khi nó đến mặt đất.</p>
      <p><b>Vì sao quan trọng.</b> UV-B làm tổn thương DNA. Nhiều UV-B hơn ở bề mặt nghĩa là nhiều ung thư da và đục thủy tinh thể hơn ở con người, và gây hại cho cây trồng và cho sinh vật phù du thực vật, nền tảng của lưới thức ăn đại dương. (Ozone gần mặt đất thì khác: ở đó nó là chất ô nhiễm trong khói bụi quang hóa.)</p>
      <p><b>Nguyên nhân.</b> Chlorofluorocarbon (CFC) từng được dùng làm chất làm lạnh, chất đẩy trong bình xịt và trong sản xuất xốp. Chúng bền đến mức tồn tại hàng chục năm ở tầng không khí thấp và trôi lên tầng bình lưu. Ở đó, tia UV mạnh bẻ gãy một liên kết C–Cl và giải phóng một nguyên tử chlorine.</p>
      <p><b>Hình.</b> Chlorine tự do (màu đỏ) kéo một nguyên tử oxygen ra khỏi một phân tử ozone, để lại O<sub>2</sub>. Sau đó chlorine monoxide gặp một nguyên tử oxygen tự do; hai nguyên tử oxygen cùng rời đi dưới dạng O<sub>2</sub>, và chlorine lại tự do:</p>
      <div class="eq">${tex(String.raw`\text{Cl} + \text{O}_3 \rightarrow \text{ClO} + \text{O}_2`)}</div>
      <div class="eq">${tex(String.raw`\text{ClO} + \text{O} \rightarrow \text{Cl} + \text{O}_2`)}</div>
      <p>Cộng hai bước lại và chlorine triệt tiêu: tổng cộng, O<sub>3</sub> + O → 2O<sub>2</sub>. Chlorine là một <b>chất xúc tác</b>, được dùng rồi trả lại, nên một nguyên tử có thể phá hủy hơn ${k(M.OZONE.perCl)} phân tử ozone trước khi bị khóa lại. Bromine (từ halon và methyl bromide) cũng làm điều tương tự.</p>
      <p><b>Lỗ thủng ozone.</b> Sự mỏng đi nặng nhất trên Nam Cực mỗi mùa xuân (tháng 9–tháng 10). Vào mùa đông ở vùng cực, các đám mây tầng bình lưu cực hình thành, và các phản ứng trên tinh thể băng của chúng giải phóng chlorine; khi ánh sáng Mặt Trời trở lại vào mùa xuân, chu trình chạy rất nhanh.</p>`,
    cam: { target: [ST.ozone - 1.2, 0.8, 0], az: 0, el: 8, dist: 34 }, lit: 'cl', look: {}, scene: 'ozone',
    fig: "Chu trình xúc tác của chlorine",
  },
  {
    kicker: '9.2', title: "Giảm sự suy giảm ozone", sub: "Nghị định thư Montreal và các chất thay thế CFC",
    body: `
      <p class="lede">Sự suy giảm ozone đang được đảo ngược bằng cách thay các hóa chất gây ra nó bằng những chất không chứa chlorine hay bromine.</p>
      <p><b>Nghị định thư Montreal</b> (${M.MONTREAL}) đã loại bỏ dần việc sản xuất CFC, halon, carbon tetrachloride và các chất phá hủy ozone khác. Mọi quốc gia trong Liên Hợp Quốc đều đã phê chuẩn nó. Vì CFC tồn tại hàng chục năm trong không khí, tầng ozone lành lại chậm: đánh giá WMO/UNEP năm 2022 dự báo sẽ trở lại mức năm 1980 vào khoảng ${M.RECOVER.rest} đối với phần lớn thế giới, ${M.RECOVER.arctic} trên Bắc Cực và ${M.RECOVER.antarctic} trên Nam Cực.</p>
      <p><b>Hình.</b> Cùng tia UV đó chiếu vào hai chất làm lạnh. CFC-12 (CCl<sub>2</sub>F<sub>2</sub>) nhả ra một nguyên tử chlorine, có thể bắt đầu chu trình của 9.1. Chất thay thế của nó là HFC-134a (CH<sub>2</sub>FCF<sub>3</sub>) hoàn toàn không có chlorine, nên không thể phá hủy ozone.</p>
      <p><b>Điểm vướng.</b> Hydrofluorocarbon (HFC) là các khí nhà kính mạnh. Trong 100 năm, một kilôgam HFC-134a giữ nhiệt gấp ${k(M.gwp('hfc'))} lần một kilôgam CO<sub>2</sub> (CFC-12: gấp ${k(M.gwp('cfc12'))} lần). Sửa đổi Kigali (${M.KIGALI}) của Nghị định thư Montreal lần lượt loại bỏ dần HFC, hướng tới các chất làm lạnh có tiềm năng làm ấm thấp.</p>
      <p>Các giải pháp khác: thu hồi chất làm lạnh từ tủ lạnh và máy điều hòa cũ thay vì xả ra, và dùng các chất đẩy và xốp không cần halocarbon.</p>`,
    cam: { target: [ST.swap, 0.8, 0], az: 0, el: 8, dist: 30 }, lit: 'freecl', look: {}, scene: 'swap',
    fig: "Một CFC và chất thay thế của nó",
  },
  {
    kicker: '9.3', title: "Hiệu ứng nhà kính", sub: "vì sao Trái Đất đủ ấm cho sự sống",
    body: `
      <p class="lede">Các khí nhà kính hấp thụ bức xạ hồng ngoại do bề mặt Trái Đất phát ra và phát lại theo mọi hướng, một phần quay xuống, nên bề mặt vẫn ấm hơn mức nó sẽ có nếu không.</p>
      <p><b>Các dòng năng lượng.</b> Ánh sáng Mặt Trời chủ yếu là ánh sáng nhìn thấy, đi qua không khí. Trung bình ${BU.incoming} W/m² đến đỉnh khí quyển; ${BU.reflected} bị mây, băng và mặt đất phản xạ, ${BU.absAtm} bị không khí hấp thụ và ${BU.absSurface} bị bề mặt hấp thụ. Bề mặt ấm bức xạ ${BU.surfaceIR} W/m² tia hồng ngoại. Phần lớn bị các khí nhà kính và mây hấp thụ, chúng gửi ${BU.backIR} W/m² trở xuống (Trenberth, Fasullo và Kiehl, 2009).</p>
      <p><b>Nếu không có nó</b>, một hành tinh hấp thụ ${pct(1 - M.ALBEDO)} ánh sáng Mặt Trời sẽ cân bằng ở nơi nó bức xạ bằng lượng nó hấp thụ:</p>
      <div class="eq">${tex(String.raw`T = \left(\frac{S_0 (1 - \alpha)}{4\sigma}\right)^{1/4}`)}</div>
      <div class="eq">${tex(String.raw`T = \left(\frac{${M.S0} \times ${F(1 - M.ALBEDO, 1)}}{4 \times 5.67 \times 10^{-8}}\right)^{1/4} \approx ${Math.round(M.T_BARE)}\ \text{K}`)}</div>
      <p>tức là ${F(M.T_BARE_C, 0)} °C, với <i>S</i><sub>0</sub> = ${M.S0} W/m² là ánh sáng Mặt Trời đến ở khoảng cách của Trái Đất, <i>α</i> = ${F(M.ALBEDO, 1)} là phần bị phản xạ, và <i>σ</i> là hằng số Stefan–Boltzmann.</p>
      <p>Nhiệt độ bề mặt trung bình thực tế của Trái Đất là khoảng ${M.T_MEAN_C} °C. Hiệu ứng nhà kính tự nhiên làm nó ấm hơn khoảng ${Math.round(M.T_MEAN_C - M.T_BARE_C)} °C: đủ ấm cho nước lỏng và sự sống.</p>
      <p><b>Các khí.</b> Các khí nhà kính chính là carbon dioxide, methane, hơi nước, nitrous oxide và CFC. Hơi nước dồi dào nhất, nhưng nó chỉ ở trong không khí khoảng chín ngày và lượng của nó theo nhiệt độ, nên nó khuếch đại sự ấm lên chứ không khởi đầu nó.</p>
      <p><b>Tiềm năng làm ấm toàn cầu</b> (GWP) so sánh lượng nhiệt một kilôgam một chất khí giữ lại trong 100 năm với một kilôgam CO<sub>2</sub>. Nó phụ thuộc vào mức độ mạnh mà khí hấp thụ hồng ngoại và thời gian nó tồn tại.</p>
      <table class="data">
        <tr><th>khí</th><th>GWP (100 năm)</th><th>thời gian tồn tại</th></tr>
        ${M.GWP.map(g => `<tr><td>${g.name}, ${g.f}</td><td>${k(g.gwp)}</td><td>${g.life}</td></tr>`).join('')}
      </table>
      <p>(IPCC, 2013. Các nguồn cũ hơn cho methane là 25 và nitrous oxide là 298.) CO<sub>2</sub> có GWP thấp nhất, nhưng con người thải ra quá nhiều nên nó gây ra phần lớn sự ấm lên thêm.</p>`,
    cam: { target: [ST.green, 1.2, 0], az: 6, el: 6, dist: 34 }, lit: 'ghg', look: {}, scene: 'green',
    fig: "Khí nhà kính và tia hồng ngoại",
  },
  {
    kicker: '9.4', title: "Sự gia tăng của các khí nhà kính", sub: "đường cong Keeling và các khí đến từ đâu",
    body: `
      <p class="lede">Kể từ Cách mạng Công nghiệp, việc đốt nhiên liệu hóa thạch, phá rừng và canh tác đã làm tăng nồng độ của mọi khí nhà kính chính.</p>
      <p><b>Đường cong Keeling.</b> Charles David Keeling bắt đầu đo CO<sub>2</sub> trên Mauna Loa, Hawaii, vào năm 1958. Giá trị trung bình năm tăng từ ${M.co2Year(M.CO2_Y0)} ppm vào ${M.CO2_Y0} lên ${M.co2Year(M.CO2_Y1)} ppm vào ${M.CO2_Y1} (NOAA), một phần trăm thay đổi là</p>
      <div class="eq">${tex(String.raw`\frac{${M.co2Year(M.CO2_Y1)} - ${M.co2Year(M.CO2_Y0)}}{${M.co2Year(M.CO2_Y0)}} \times 100 = ${F(M.RISE_PCT, 1)}\%`)}</div>
      <p>Mức tăng đang nhanh dần: ${F(M.RATE_FIRST)} ppm mỗi năm trong thập niên 1960, ${F(M.RATE_LAST)} ppm mỗi năm từ ${M.CO2_Y1 - 10} đến ${M.CO2_Y1}.</p>
      <p><b>Đường ngoằn ngoèo hằng năm.</b> Mỗi năm đường cong đạt đỉnh vào tháng 5 và xuống đáy vào tháng 9, một dao động khoảng ${F(M.SEASON_SWING, 0)} ppm (trung bình 2015–2024). Phần lớn đất liền và rừng nằm ở Bắc bán cầu: vào mùa hè của nó, quang hợp lấy CO<sub>2</sub> khỏi không khí nhanh hơn hô hấp và phân hủy trả lại; vào mùa đông, cán cân đảo ngược.</p>
      <table class="data">
        <tr><th>khí</th><th>1750</th><th>${M.CO2_Y1}</th><th>nguồn chính do con người</th></tr>
        ${G.map(g => `<tr><td>${g.f}</td><td>${g.pre} ${g.unit}</td><td>${g.now} ${g.unit}</td><td>${g.from}</td></tr>`).join('')}
      </table>
      <p>(1750: IPCC, 2021. ${M.CO2_Y1}: NOAA, giá trị trung bình toàn cầu trừ CO<sub>2</sub>, là số liệu Mauna Loa.) Kể từ 1750, CO<sub>2</sub> tăng ${pct(G[0].now / G[0].pre - 1)}, methane ${pct(G[1].now / G[1].pre - 1)} và nitrous oxide ${pct(G[2].now / G[2].pre - 1)}.</p>
      <p><b>Các nguồn tự nhiên</b> cũng tồn tại: núi lửa và hô hấp (CO<sub>2</sub>), đất ngập nước và mối (methane), và vi khuẩn đất (N<sub>2</sub>O). Các lõi băng cho thấy trong 800,000 năm trước công nghiệp, CO<sub>2</sub> luôn nằm giữa khoảng 180 và 300 ppm.</p>`,
    cam: { target: [ST.keel - 0.8, 0.3, 0], az: -4, el: 4, dist: 33 }, lit: 'keel', look: {}, scene: 'keel',
    fig: "Đường cong Keeling",
  },
  {
    kicker: '9.5', title: "Biến đổi khí hậu toàn cầu", sub: "một hành tinh đang ấm lên và hệ quả của nó",
    body: `
      <p class="lede">Khí hậu Trái Đất đã thay đổi suốt lịch sử của nó, nhưng sự ấm lên từ cuối những năm 1800 đang diễn ra nhanh hơn nhiều so với những thay đổi tự nhiên trong quá khứ, và nó bám sát sự gia tăng của các khí nhà kính.</p>
      <p><b>Số liệu ghi nhận.</b> Các cột là nhiệt độ trung bình toàn cầu của NASA, mỗi năm so với trung bình 1951–1980. Năm nóng nhất được ghi nhận là ${M.WARMEST}, ở mức ${sgn(M.tempYear(M.WARMEST))} °C; so với 1880–1900, đó là ấm hơn khoảng ${F(M.WARM_VS_EARLY, 1)} °C. Từng năm riêng lẻ dao động (các năm El Niño thường ấm), nhưng mỗi thập kỷ kể từ những năm 1970 đều ấm hơn thập kỷ trước.</p>
      <p><b>Tác động.</b></p>
      <p>• <b>Mực nước biển dâng</b> vì nước biển giãn nở khi ấm lên và vì sông băng và các tảng băng tan chảy, gây ngập các vùng đất ngập nước ven biển và buộc dân cư ven biển phải di dời.</p>
      <p>• <b>Thời tiết trở nên cực đoan hơn:</b> nhiều đợt nắng nóng hơn, hạn hán dữ dội hơn và mưa lớn hơn; bão mạnh hơn.</p>
      <p>• <b>Các loài dịch chuyển</b> về phía các cực và lên núi, và thời điểm theo mùa (ra hoa, di cư) thay đổi. Các vật trung gian truyền bệnh như muỗi lan sang những nơi mới.</p>
      <p>• <b>Các cực ấm lên nhanh nhất.</b> Băng biển tan để lộ đại dương sẫm màu, hấp thụ nhiều ánh sáng Mặt Trời hơn và ấm lên thêm: một <b>vòng phản hồi dương</b>. Đất đóng băng vĩnh cửu tan giải phóng CO<sub>2</sub> và methane, một vòng khác.</p>
      <p>• <b>Hoàn lưu đại dương</b> có thể chậm lại vì nước ngọt tan chảy làm loãng nước lạnh, mặn chìm xuống để vận hành hoàn lưu nhiệt muối.</p>
      <p><b>Bằng chứng về khí hậu trong quá khứ</b> đến từ các lõi băng (bọt khí chứa khí quyển cổ; các đồng vị oxygen ghi lại nhiệt độ), vòng gỗ của cây, và trầm tích.</p>`,
    cam: { target: [ST.temp - 0.6, -0.5, 0], az: -4, el: 4, dist: 33 }, lit: 'warm', look: {}, scene: 'temp',
    fig: "Số liệu nhiệt độ toàn cầu",
  },
  {
    kicker: '9.6', title: "Đại dương ấm lên", sub: "nơi phần lớn nhiệt dư thừa đi tới",
    body: `
      <p class="lede">Đại dương đã hấp thụ khoảng ${pct(M.OCEAN_HEAT)} lượng nhiệt dư thừa bị các khí nhà kính giữ lại kể từ 1971 (IPCC, 2021).</p>
      <p><b>Tẩy trắng san hô.</b> San hô tạo rạn là động vật sống cộng sinh với tảo, <b>tảo cộng sinh zooxanthellae</b>, trong mô của chúng. Tảo quang hợp và cho san hô đường; san hô cho chúng nơi trú ẩn và chất dinh dưỡng (cộng sinh). Khi nước giữ ở mức cao hơn khoảng 1 °C so với tháng ấm nhất thông thường, san hô bị stress tống tảo ra và chuyển sang màu trắng. Nếu nhiệt qua đi nhanh, tảo có thể trở lại sau vài tuần đến vài tháng; nếu kéo dài, san hô chết đói và chết, và nhiều loài của rạn mất môi trường sống.</p>
      <p><b>Hình.</b> Một polyp trên một rạn san hô giả định có tháng ấm nhất trung bình ${M.REEF.mmm} °C. Khi nước vượt ${M.BLEACH_AT} °C, tảo (màu xanh lam) rời đi và polyp nhợt đi; khi nước mát trở lại, chúng quay về.</p>
      <p><b>Các tác động khác của nước ấm hơn.</b></p>
      <p>• Nước ấm hòa tan ít oxygen hơn, nên cá và các động vật khác có ít để thở hơn.</p>
      <p>• Các loài di chuyển về phía các cực hoặc vào vùng nước sâu hơn; những loài không thể di chuyển, hoặc có con mồi di chuyển, suy giảm.</p>
      <p>• Nước giãn nở khi ấm lên, làm mực nước biển dâng.</p>
      <p>• Băng biển thu hẹp, lấy đi môi trường sống của các loài săn mồi hoặc sinh sản trên đó, như gấu Bắc Cực và hải cẩu.</p>`,
    cam: { target: [ST.reef - 0.6, -0.5, 0], az: 10, el: 12, dist: 28 }, lit: 'algae', look: {}, scene: 'reef',
    fig: "Một san hô bị tẩy trắng",
  },
  {
    kicker: '9.7', title: "Acid hóa đại dương", sub: "CO₂ hòa tan vào nước biển",
    body: `
      <p class="lede">Đại dương hấp thụ khoảng một phần tư lượng CO<sub>2</sub> con người thải ra. Điều đó làm chậm sự ấm lên, nhưng khiến nước biển có tính acid hơn.</p>
      <p><b>Hóa học.</b> CO<sub>2</sub> hòa tan và phản ứng với nước tạo thành carbonic acid, giải phóng một ion hydrogen:</p>
      <div class="eq">${tex(String.raw`\text{CO}_2 + \text{H}_2\text{O} \rightarrow \text{H}_2\text{CO}_3`)}</div>
      <div class="eq">${tex(String.raw`\text{H}_2\text{CO}_3 \rightarrow \text{H}^+ + \text{HCO}_3^-`)}</div>
      <p>Nhiều H<sup>+</sup> hơn nghĩa là pH thấp hơn. pH của đại dương bề mặt đã giảm từ khoảng ${M.PH.pre} trước thời công nghiệp xuống khoảng ${M.PH.now} ngày nay (IPCC, 2021). Thang pH là logarit, nên</p>
      <div class="eq">${tex(String.raw`\frac{[\text{H}^+]_{\text{now}}}{[\text{H}^+]_{\text{before}}} = 10^{${M.PH.pre} - ${M.PH.now}} \approx ${F(M.H_FACTOR)}`)}</div>
      <p>nhiều hơn khoảng ${pct(M.H_FACTOR - 1)} ion hydrogen (thường làm tròn thành 30%).</p>
      <p><b>Vì sao vỏ bị ảnh hưởng.</b> Trong hình, ion hydrogen (màu đỏ) kết hợp với một ion carbonate, biến nó thành bicarbonate:</p>
      <div class="eq">${tex(String.raw`\text{H}^+ + \text{CO}_3^{2-} \rightarrow \text{HCO}_3^-`)}</div>
      <p>San hô, nghêu, hàu, nhím biển và một số sinh vật phù du xây vỏ và bộ xương của chúng bằng calcium carbonate, CaCO<sub>3</sub>, từ Ca<sup>2+</sup> và CO<sub>3</sub><sup>2−</sup>. Khi nước có ít carbonate hơn, việc xây vỏ tốn nhiều năng lượng hơn, và trong nước đủ acid thì các vỏ sẵn có bị hòa tan. Vì những động vật này làm nền tảng cho nhiều lưới thức ăn biển, và rạn san hô che chở khoảng một phần tư số loài biển, nên tổn thất lan rộng.</p>
      <p>Acid hóa do nhiều CO<sub>2</sub> hơn trong không khí, chủ yếu từ đốt nhiên liệu hóa thạch; cách khắc phục lâu dài duy nhất là thải ít hơn.</p>`,
    cam: { target: [ST.acid, 0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'hion', look: {}, scene: 'acid',
    fig: "Carbonic acid và carbonate",
  },
  {
    kicker: '9.8', title: "Loài xâm lấn", sub: "các loài bị đưa vào lan rộng và chiếm lĩnh",
    body: `
      <p class="lede">Một loài xâm lấn là loài mà con người đã mang, cố ý hay vô tình, đến một nơi mà nó lan nhanh và gây hại cho các loài bản địa, hệ sinh thái hoặc nền kinh tế.</p>
      <p><b>Vì sao chúng thành công.</b> Các loài xâm lấn thường là <b>loài rộng sinh cảnh</b> và <b>chọn lọc r</b>: chúng ăn nhiều thứ, chịu được nhiều điều kiện, và sinh sản sớm và thường xuyên. Ở nơi mới, chúng đã bỏ lại phía sau các kẻ săn mồi, ký sinh trùng và đối thủ cạnh tranh từng kiềm chế chúng ở quê nhà. Chúng cạnh tranh vượt trội hoặc ăn các loài bản địa và có thể thay đổi chính môi trường sống.</p>
      <p><b>Hình</b> (giả định): một loài xâm lấn đến một cảng và lan ra ngoài, từng mảng một. Sự lan rộng của nó theo một đường cong hình chữ S: một giai đoạn trễ trong khi ít cá thể thiết lập, rồi lan nhanh, rồi chững lại khi nó lấp đầy môi trường sống sẵn có. Đó là lý do <b>phát hiện sớm và ứng phó nhanh</b> quan trọng nhất: kiểm soát rẻ nhất khi quần thể còn nhỏ.</p>
      <table class="data">
        <tr><th>loài xâm lấn</th><th>cách nó đến</th><th>tác hại</th></tr>
        <tr><td>trai vằn (zebra mussel)</td><td>nước dằn tàu, Ngũ Đại Hồ, thập niên 1980</td><td>lọc hết sinh vật phù du, làm tắc ống lấy nước, làm ngạt các loài trai bản địa</td></tr>
        <tr><td>sắn dây Nhật Bản (kudzu)</td><td>được trồng ở miền Nam Hoa Kỳ để chống xói mòn</td><td>mọc phủ và che khuất các loài cây bản địa</td></tr>
        <tr><td>cá chép châu Á</td><td>được đưa vào để làm sạch các ao nuôi trồng thủy sản</td><td>cạnh tranh vượt trội với cá bản địa về sinh vật phù du</td></tr>
        <tr><td>bọ cánh cứng xanh đục thân tần bì (emerald ash borer)</td><td>trong vật liệu đóng gói bằng gỗ</td><td>đã giết hàng trăm triệu cây tần bì</td></tr>
        <tr><td>cóc mía</td><td>được thả ở Úc để kiểm soát bọ cánh cứng</td><td>đầu độc các loài săn mồi bản địa ăn nó</td></tr>
      </table>
      <p><b>Kiểm soát.</b> Kiểm tra và làm sạch nước dằn tàu, tàu thuyền và hàng hóa; loại bỏ loài xâm lấn bằng tay, bẫy hoặc thuốc diệt cỏ; và, một cách thận trọng, đưa vào một loài săn mồi tự nhiên (kiểm soát sinh học), loài này cũng có thể trở thành xâm lấn, như cóc mía đã làm.</p>`,
    cam: { target: [ST.inv - 1.0, -1.0, 0], az: -4, el: 18, dist: 40 }, lit: 'invader', look: {}, scene: 'inv',
    fig: "Một loài xâm lấn đang lan rộng",
  },
  {
    kicker: '9.9', title: "Loài nguy cấp", sub: "loài nào đang gặp nguy hiểm, và chúng được bảo vệ như thế nào",
    body: `
      <p class="lede">Một loài là nguy cấp khi nó có nguy cơ tuyệt chủng trên toàn bộ hoặc phần lớn vùng phân bố; bị đe dọa, khi nó có khả năng trở thành nguy cấp.</p>
      <p><b>Ai gặp nguy hiểm.</b> Các loài có chế độ ăn hoặc môi trường sống chuyên biệt, vùng phân bố nhỏ, tốc độ sinh sản thấp (các loài chọn lọc K như thú lớn và chim), hoặc lãnh thổ rộng bị ảnh hưởng nặng nhất. Cũng như các loài mà con người coi trọng làm thức ăn, chiến lợi phẩm hay thuốc.</p>
      <p><b>Nguyên nhân</b> chủ yếu là mất môi trường sống, tiếp theo là loài xâm lấn, khai thác quá mức (kể cả săn trộm), ô nhiễm và biến đổi khí hậu.</p>
      <p><b>Bảo vệ.</b></p>
      <p>• <b>Đạo luật Các loài Nguy cấp</b> (Hoa Kỳ, 1973) lập danh sách các loài nguy cấp và bị đe dọa, cấm gây hại cho chúng, và bảo vệ môi trường sống trọng yếu của chúng.</p>
      <p>• <b>CITES</b> (1973, quốc tế) kiểm soát buôn bán các loài nguy cấp và các bộ phận của chúng, như ngà voi.</p>
      <p>• Các khu bảo tồn, nhân giống nuôi nhốt và tái thả, và phục hồi môi trường sống.</p>
      <p><b>Hình: đại bàng đầu trắng.</b> DDT phun lên cây trồng được khuếch đại sinh học dọc theo các chuỗi thức ăn, và những con đại bàng có nồng độ cao đẻ trứng vỏ mỏng bị vỡ. Đến ${M.EAGLE[0][0]}, chỉ biết có ${k(M.EAGLE[0][1])} cặp làm tổ ở 48 bang liền kề phía dưới. Sau khi Hoa Kỳ cấm DDT năm 1972 và đại bàng được bảo vệ theo Đạo luật Các loài Nguy cấp, số lượng đã hồi phục: ${k(M.EAGLE[1][1])} cặp vào ${M.EAGLE[1][0]}, gấp ${Math.round(M.EAGLE_X)} lần, khi nó được loại khỏi danh sách (US Fish and Wildlife Service). Một cuộc khảo sát trên không năm ${M.EAGLE[2][0]} ước tính ${k(M.EAGLE[2][1])} cặp. Các cột theo thang logarit: mỗi đường lưới gấp mười lần đường bên dưới.</p>`,
    cam: { target: [ST.eagle - 0.8, 0, 0], az: -4, el: 4, dist: 32 }, lit: 'pairs', look: {}, scene: 'eagle',
    fig: "Sự hồi phục của đại bàng đầu trắng",
  },
  {
    kicker: '9.10', title: "Tác động của con người lên đa dạng sinh học", sub: "mất môi trường sống, phân mảnh và cách làm chậm chúng",
    body: `
      <p class="lede">Các mối đe dọa chính đối với đa dạng sinh học được tóm tắt là <b>HIPPCO</b>: Habitat destruction (phá hủy môi trường sống), Invasive species (loài xâm lấn), Population growth (tăng dân số), Pollution (ô nhiễm), Climate change (biến đổi khí hậu) và Overexploitation (khai thác quá mức).</p>
      <p><b>Phân mảnh môi trường sống.</b> Đường sá, trang trại, khai thác gỗ và thành phố chia các môi trường sống lớn thành những mảng nhỏ, cô lập. Mỗi vết cắt thêm rìa. Gần rìa có nhiều ánh sáng, gió và khô hơn, và nhiều kẻ săn mồi, ký sinh trùng và loài xâm lấn hơn; các loài cần phần lõi rừng sâu không thể sống ở đó.</p>
      <p><b>Hình</b> (giả định): một khu rừng ${Fr.L} km × ${Fr.L} km, ${M.AREA} km², nơi hiệu ứng rìa vào sâu ${Fr.d} km. Khi nguyên vẹn, vùng lõi của nó là (${Fr.L} − 2 × ${Fr.d})² = ${M.INT_WHOLE} km². Hai con đường cắt nó thành bốn hình vuông ${Fr.L / 2} km, mỗi hình có vùng lõi (${Fr.L / 2} − 2 × ${Fr.d})² = ${(Fr.L / 2 - 2 * Fr.d) ** 2} km²:</p>
      <div class="eq">${tex(String.raw`4 \times ${(Fr.L / 2 - 2 * Fr.d) ** 2} = ${M.INT_CUT}\ \text{km}^2`)}</div>
      <div class="eq">${tex(String.raw`\frac{${M.INT_WHOLE} - ${M.INT_CUT}}{${M.INT_WHOLE}} \times 100 = ${F((M.INT_WHOLE - M.INT_CUT) / M.INT_WHOLE * 100, 0)}\%\ \text{lost}`)}</div>
      <p>Các con đường chiếm gần như không có diện tích, vậy mà ${F((M.INT_WHOLE - M.INT_CUT) / M.INT_WHOLE * 100, 0)}% môi trường sống lõi đã mất. Các mảng nhỏ, cô lập cũng chứa các quần thể nhỏ, mất đa dạng di truyền và dễ bị xóa sổ (địa sinh học đảo, 2.3).</p>
      <p><b>Các áp lực khác.</b> Khai thác quá mức (đánh bắt quá mức, săn trộm, buôn bán thú cưng); ô nhiễm; biến đổi khí hậu làm dịch chuyển môi trường sống nhanh hơn tốc độ các loài có thể theo kịp; và việc thuần hóa và canh tác độc canh làm thu hẹp đa dạng di truyền của cây trồng và vật nuôi.</p>
      <p><b>Cách làm chậm sự mất mát.</b> Bảo vệ các khu dự trữ lớn; <b>hành lang môi trường sống</b> nối các mảng để động vật có thể di chuyển và các quần thể hòa trộn; lối băng qua cho động vật hoang dã phía trên và phía dưới đường; phục hồi môi trường sống đã mất; và sử dụng đất bền vững, như khai thác chọn lọc thay vì chặt trắng.</p>`,
    cam: { target: [ST.frag, -2.2, 0], az: 18, el: 40, dist: 31 }, lit: 'interior', look: {}, scene: 'frag',
    fig: "Môi trường sống rìa và lõi",
  },
];

const T = s => M.water(s.c);
export const PLATES = {
  ground: { text: "Bề mặt hấp thụ ánh sáng Mặt Trời và, vì ấm, bức xạ tia hồng ngoại. Càng ấm, nó bức xạ càng nhiều.", facts: () => [["ánh sáng Mặt Trời được hấp thụ", `${BU.absSurface} W/m²`], ["hồng ngoại phát ra", `${BU.surfaceIR} W/m²`]] },
  atmos: { text: "Nitrogen và oxygen, chiếm 99% không khí khô, hầu như không hấp thụ hồng ngoại. Hiệu ứng nhà kính đến từ một vài khí có hấp thụ.", facts: () => [["ánh sáng Mặt Trời nó hấp thụ", `${BU.absAtm} W/m²`]] },
  ghg: { text: "Các phân tử có ba nguyên tử trở lên (CO₂, H₂O, CH₄, N₂O) dao động khi hấp thụ hồng ngoại, rồi phát lại theo một hướng ngẫu nhiên: lên không gian hoặc quay xuống.", facts: () => [["GWP của methane", `${M.gwp('ch4')}`], ["GWP của nitrous oxide", `${M.gwp('n2o')}`]] },
  sun: { text: "Ánh sáng Mặt Trời chủ yếu là ánh sáng nhìn thấy, mà không khí cho đi qua. Khoảng 30% bị phản xạ; phần còn lại làm ấm không khí và mặt đất.", facts: () => [["đến, trung bình", `${BU.incoming} W/m²`], ['reflected', `${BU.reflected} W/m²`]] },
  ir: { text: "Bề mặt bức xạ hồng ngoại. Một phần thoát ra không gian qua các khe hở nơi không có khí nào hấp thụ; phần lớn bị giữ lại trong khí quyển. (Các làn trong hình mang tính sơ đồ.)", facts: () => [["từ bề mặt", `${BU.surfaceIR} W/m²`], ["rời đi ra không gian", `${BU.outIR} W/m²`]] },
  back: { text: "Hồng ngoại được các khí nhà kính và mây phát lại xuống phía dưới: hiệu ứng nhà kính. Càng nhiều khí nhà kính, càng nhiều tia này.", facts: () => [["quay lại bề mặt", `${BU.backIR} W/m²`], ["bề mặt, khi không có nó", `${F(M.T_BARE_C, 0)} °C`], ["bề mặt, cùng với nó", `khoảng ${M.T_MEAN_C} °C`]] },
  cfc: { text: "CFC-11 (CFCl₃), từng dùng trong bình xịt và bọt xốp. Nó không phản ứng ở tầng không khí thấp, nên tồn tại đủ lâu để lên tới tầng bình lưu.", facts: () => [["nguyên tử chlorine", '3']] },
  uv: { text: "Tia cực tím mạnh (UV-C), chỉ có ở cao trong tầng bình lưu, có đủ năng lượng để bẻ gãy liên kết carbon–chlorine.", facts: () => [] },
  cl: { text: "Chlorine tự do. Nó lấy một oxygen từ O₃, rồi trao cho một nguyên tử O tự do để thành O₂, và sẵn sàng bắt đầu lại: một chất xúc tác.", facts: s => [['step', M.ozStep(s.c)], ["O₃ bị phá hủy trên mỗi Cl", `over ${k(M.OZONE.perCl)}`]] },
  o3: { text: "Ozone hấp thụ UV-B và UV-C, che chắn sự sống trên mặt đất khỏi tổn thương DNA.", facts: () => [['layer', `cao ${M.OZONE.layer[0]}–${M.OZONE.layer[1]} km`]] },
  oatom: { text: "Nguyên tử oxygen tự do được tạo ra trong tầng bình lưu khi UV tách O₂ và O₃. ClO gặp một nguyên tử và nhường oxygen của nó cho nó.", facts: () => [] },
  cfc12: { text: "CFC-12 (CCl₂F₂), từng là chất làm lạnh thông dụng trong tủ lạnh và điều hòa ô tô.", facts: () => [["GWP (100 năm)", k(M.gwp('cfc12'))], ["bị cấm theo", `Nghị định thư Montreal, ${M.MONTREAL}`]] },
  hfc: { text: "HFC-134a chỉ có carbon, hydrogen và fluorine. Không có chlorine, nên không làm mất ozone; nhưng nó giữ nhiệt rất mạnh.", facts: () => [["GWP (100 năm)", k(M.gwp('hfc'))], ["được cắt giảm dần theo", `Sửa đổi Kigali, ${M.KIGALI}`]] },
  freecl: { text: "Mỗi chlorine được giải phóng từ một CFC có thể phá hủy hàng nghìn phân tử ozone.", facts: () => [] },
  uv2: { text: "Cùng một tia cực tím chiếu tới cả hai phân tử; chỉ phân tử có chlorine mới giải phóng chất phá hủy ozone.", facts: () => [] },
  keel: { text: "CO₂ hằng tháng tại Mauna Loa: các trung bình năm (NOAA, 1959–2025) với chu kì mùa trung bình của 2015–2024 phủ lên trên.", facts: s => { const t = M.keelT(s.c); return [['year', F(t, 1)], ['CO₂', `${F(M.co2(t), 1)} ppm`]]; } },
  trend: { text: "Trung bình năm. Nó tăng nhanh hơn mỗi thập kỷ.", facts: () => [['1960s', `${F(M.RATE_FIRST)} ppm/yr`], [`${M.CO2_Y1 - 10}–${M.CO2_Y1}`, `${F(M.RATE_LAST)} ppm/yr`]] },
  warm: { text: "Các năm ấm hơn mức trung bình 1951–1980 (NASA GISTEMP v4). Từ năm 1980 hầu như năm nào cũng vậy.", facts: s => { const y = Math.min(Math.floor(M.tempT(s.c)), M.T_Y1); return [['year', `${y}`], ['anomaly', `${sgn(M.tempYear(y))} °C`]]; } },
  cool: { text: "Các năm lạnh hơn mức trung bình 1951–1980. Chúng hầu như đều trước năm 1980.", facts: () => [] },
  zero: { text: "Nhiệt độ toàn cầu trung bình 1951–1980, đường cơ sở mà NASA đo từ đó mỗi năm.", facts: () => [] },
  skeleton: { text: "Các polyp san hô xây bộ xương bằng calcium carbonate. Lớp này chồng lớp khác, qua nhiều thế kỷ, chúng tạo nên rạn.", facts: () => [] },
  polyp: { text: "Một polyp san hô, một động vật có họ với sứa. Màu của nó chủ yếu đến từ tảo trong mô; thiếu chúng thì nó trắng.", facts: s => [["tảo còn lại", pct(1 - M.expelled(T(s)))]] },
  algae: { text: "Zooxanthellae: tảo quang hợp cung cấp cho san hô phần lớn thức ăn. Khi bị stress nhiệt, san hô thải chúng ra.", facts: s => [['water', `${F(T(s), 1)} °C`], ['expelled', pct(M.expelled(T(s)))]] },
  thermo: { text: `Một rạn san hô giả định có tháng ấm nhất trung bình ${M.REEF.mmm} °C. Tẩy trắng bắt đầu ở khoảng cao hơn mức đó 1 °C.`, facts: s => [['water', `${F(T(s), 1)} °C`], ['threshold', `${M.BLEACH_AT} °C`]] },
  sea: { text: "Nước biển hấp thụ CO₂ từ không khí. Không khí càng nhiều CO₂ thì càng hòa tan nhiều.", facts: () => [["pH trước thời công nghiệp", `about ${M.PH.pre}`], ["pH hiện tại", `about ${M.PH.now}`]] },
  shell: { text: "Vỏ và bộ xương bằng calcium carbonate được xây từ Ca²⁺ và CO₃²⁻. Ít ion carbonate hơn làm việc xây khó hơn.", facts: () => [] },
  co2in: { text: "Một phân tử CO₂ từ không khí. Với nước nó tạo thành carbonic acid, H₂CO₃.", facts: s => [['step', M.acStep(s.c)]] },
  water: { text: "Nước kết hợp với CO₂ tạo carbonic acid; oxygen của nó trở thành oxygen thứ ba của acid.", facts: () => [] },
  hion: { text: "Ion hydrogen do carbonic acid giải phóng. Nó hạ pH, và nó bắt giữ các ion carbonate.", facts: s => [['step', M.acStep(s.c)], ["H⁺ từ thời công nghiệp", `tăng khoảng ${pct(M.H_FACTOR - 1)}`]] },
  carb: { text: "Một ion carbonate, trên đường tới một cái vỏ, cho đến khi một ion hydrogen biến nó thành bicarbonate, thứ mà vỏ không dùng được.", facts: () => [] },
  land: { text: "Một cảnh quan môi trường sống bản địa (giả định), chia thành các mảng để theo dõi sự lan rộng.", facts: s => [["mảng bị xâm lấn", `${M.invCells(M.invT(s.c))} of ${M.INV_N}`]] },
  port: { text: "Phần lớn các cuộc xâm lấn bắt đầu ở nơi hàng hóa và con người đến: cảng, đường, vườn và cửa hàng thú cưng.", facts: () => [] },
  natives: { text: "Các loài bản địa thu hẹp ở nơi loài xâm lấn chiếm không gian, ánh sáng, thức ăn hoặc nước của chúng.", facts: () => [] },
  invader: { text: "Loài xâm lấn: sinh sản nhanh và không có thiên địch, nó lan ra từ nơi nó đến.", facts: s => { const t = M.invT(s.c); return [["số năm kể từ khi đến", F(t, 1)], ["tỉ lệ bị xâm lấn", pct(M.invaded(t))]]; } },
  spread: { text: "Tỉ lệ cảnh quan bị xâm lấn: một giai đoạn trễ, lan nhanh, rồi bão hòa khi còn lại ít để chiếm.", facts: s => { const t = M.invT(s.c); return [['years', F(t, 1)], ['share', pct(M.invaded(t))]]; } },
  pairs: { text: `Số cặp đại bàng đầu trắng làm tổ ở 48 bang phía dưới (USFWS). Con số ${M.EAGLE[2][0]} là ước tính từ khảo sát trên không, một phương pháp khác với các lần đếm tổ trước đó.`, facts: () => M.EAGLE.map(([y, n]) => [`${y}`, k(n)]) },
  laws: { text: "DDT bị cấm ở Hoa Kỳ năm 1972; Đạo luật Các loài Nguy cấp năm 1973 bảo vệ đại bàng và tổ của chúng. Nó được loại khỏi danh sách năm 2007.", facts: () => [] },
  forest: { text: `Một khu rừng vuông giả định, mỗi cạnh ${Fr.L} km.`, facts: () => [['area', `${M.AREA} km²`]] },
  edge: { text: `Môi trường sống ven rìa: trong vòng ${Fr.d} km tính từ mép, nơi ánh sáng, gió, thú săn mồi và loài xâm lấn vươn tới.`, facts: s => [["diện tích ven rìa", `${F(M.AREA - M.interiorNow(M.cut(s.c)), 0)} km²`]] },
  interior: { text: "Môi trường sống bên trong, xa mọi mép rừng: thứ mà các loài rừng sâu cần. Nó thu hẹp nhanh hơn nhiều so với diện tích rừng.", facts: s => [['interior', `${F(M.interiorNow(M.cut(s.c)), 0)} km²`], ["cả khu rừng", `${M.INT_WHOLE} km²`], ["chia làm bốn", `${M.INT_CUT} km²`]] },
  roads: { text: "Hai con đường cắt ngang rừng. Chúng chiếm ít diện tích nhưng thêm rìa ở cả hai bên của mỗi đường.", facts: () => [] },
};
