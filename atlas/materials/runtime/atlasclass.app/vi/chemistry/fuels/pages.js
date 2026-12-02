// The chapter, page by page (IB Chemistry Reactivity 1.3, energy from fuels): text on the left, and for the figure on
// the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);
const FU = M.FUELS, CH4 = FU.ch4, OCT = FU.oct, ETH = FU.eth, H2 = FU.h2, MEOH = FU.meoh;
const CO2 = "CO<sub>2</sub>", H2O = "H<sub>2</sub>O", O2 = "O<sub>2</sub>";
const ROW = k => `<tr><td>${FU[k].name}</td><td>${FU[k].f}</td><td>${f(FU[k].dHc, 0)}</td><td>${f(M.specE(k))}</td><td>${FU[k].rho ? f(M.densE(k)) : '–'}</td></tr>`;
const CO2KG = 1000 / CH4.M * M.M_CO2 / 1000;                               // kg CO₂ per kg methane
const OCT_L = 1000 * OCT.rho / OCT.M, OCT_CO2 = OCT_L * 8 * M.M_CO2 / 1000;   // mol per liter; kg CO₂ per liter

export const PAGES = [
  {
    kicker: "Chương 11", title: "Năng lượng từ nhiên liệu", sub: "đốt cháy, lưu trữ và chuyển đổi năng lượng hóa học",
    body: `
      <p class="lede">Nhiên liệu là một chất giải phóng năng lượng hữu ích khi nó phản ứng, thường là với oxygen. Phần lớn năng lượng của thế giới vẫn đến từ việc đốt các hợp chất carbon.</p>
      <p>Trong hình, methane, thành phần chính của khí tự nhiên, cháy. Với đủ oxygen, mọi nguyên tử carbon cuối cùng nằm trong carbon dioxide và ${f(-CH4.dHc, 0)} kJ được giải phóng trên mỗi mol methane. Với quá ít, một số carbon dừng ở carbon monoxide, và năng lượng thoát ra ít hơn.</p>
      <p>Chương này, cho IB Chemistry, bao gồm sự cháy hoàn toàn và không hoàn toàn, các nhiên liệu hóa thạch, cách so sánh nhiên liệu theo năng lượng riêng và mật độ năng lượng, lượng carbon dioxide chúng thải ra, nhiên liệu sinh học tạo ra nhờ quang hợp, và pin nhiên liệu, biến năng lượng của nhiên liệu thành điện mà không đốt nó.</p>
`,
    cam: { target: [ST.burn + 0.3, -0.1, 0], az: 0, el: 6, dist: 28 }, lit: 'complete', look: {}, scene: 'burn',
    fig: "Methane cháy",
  },
  {
    kicker: "Khả năng phản ứng 1.3 · IB Hóa học", title: "Cháy hoàn toàn và cháy không hoàn toàn", sub: "carbon cuối cùng đi về đâu",
    body: `
      <p class="lede">Sự cháy là phản ứng tỏa nhiệt của một nhiên liệu với oxygen. Khi một hợp chất carbon cháy trong nhiều oxygen, sự cháy là <b>hoàn toàn</b>: các sản phẩm là carbon dioxide và nước.</p>
      <div class="eq">${tex(String.raw`\text{CH}_4(g) + 2\,\text{O}_2(g) \rightarrow \text{CO}_2(g) + 2\,\text{H}_2\text{O}(l) \qquad \Delta H = ${t(CH4.dHc, 0)}\ \text{kJ mol}^{-1}`)}</div>
      <p>Với nguồn cung oxygen hạn chế, sự cháy là <b>không hoàn toàn</b>. Hydrogen vẫn thành nước, nhưng một phần carbon còn lại dưới dạng carbon monoxide, CO, hoặc chính carbon, C, thấy được dưới dạng muội than:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}2\,\text{CH}_4 + 3\,\text{O}_2 &\rightarrow 2\,\text{CO} + 4\,\text{H}_2\text{O} \\ \text{CH}_4 + \text{O}_2 &\rightarrow \text{C} + 2\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>Sự cháy không hoàn toàn giải phóng ít năng lượng hơn trên mỗi mol nhiên liệu, vì carbon không bị oxi hóa hoàn toàn. <b>Ví dụ.</b> CO cháy tiếp thành CO<sub>2</sub> với ΔH = ${f(M.DHC_CO, 0)} kJ mol<sup>−1</sup>, nên dừng ở CO là bỏ mất chừng đó:</p>
      <div class="eq">${tex(String.raw`${f(-CH4.dHc, 0)} - ${f(-M.DHC_CO, 0)} = ${f(M.Q_CO, 0)}\ \text{kJ per mol CH}_4`)}</div>
      <p>Đó là ${f(100 * M.Q_CO / -CH4.dHc, 0)}% năng lượng. Dừng ở muội than (C cháy với ΔH = ${f(M.DHC_C, 0)} kJ mol<sup>−1</sup>) chỉ còn ${f(M.Q_SOOT, 0)} kJ.</p>
      <p>Các sản phẩm cũng quan trọng. Carbon monoxide độc: nó gắn với hemoglobin mạnh hơn oxygen và cắt nguồn cung oxygen của máu. Nó không màu, không mùi. Các hạt muội than gây hại cho phổi và làm đen các bề mặt. Cả hai đều là dấu hiệu cho thấy một ngọn lửa cần thêm không khí.</p>
`,
    cam: { target: [ST.burn + 0.3, -0.1, 0], az: 0, el: 6, dist: 28 }, lit: 'incomplete', look: {}, scene: 'burn',
    fig: "Đủ oxygen, và quá ít",
  },
  {
    kicker: "Khả năng phản ứng 1.3 · IB Hóa học", title: "Cần bao nhiêu oxygen", sub: "cân bằng phương trình cháy",
    body: `
      <p class="lede">Để cân bằng một phương trình cháy, cân bằng carbon, rồi hydrogen, và oxygen sau cùng, vì O<sub>2</sub> xuất hiện đơn lẻ. Cho phép dùng phân số một nửa với O<sub>2</sub>, hoặc có thể nhân đôi cả phương trình.</p>
      <p><b>Ví dụ.</b> Octane, C<sub>8</sub>H<sub>18</sub>, một mô hình cho xăng. Tám carbon cho 8CO<sub>2</sub>; mười tám hydrogen cho 9H<sub>2</sub>O. Các sản phẩm chứa 16 + 9 = 25 nguyên tử oxygen, nên cần 12½ O<sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{C}_8\text{H}_{18} + 12\tfrac12\,\text{O}_2 &\rightarrow 8\,\text{CO}_2 + 9\,\text{H}_2\text{O} \\ \text{C}_8\text{H}_{18} + 8\tfrac12\,\text{O}_2 &\rightarrow 8\,\text{CO} + 9\,\text{H}_2\text{O} \\ \text{C}_8\text{H}_{18} + 4\tfrac12\,\text{O}_2 &\rightarrow 8\,\text{C} + 9\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>Hình theo một mô hình đơn giản của một ngọn lửa có nguồn cung hạn chế: oxygen đến hydrogen trước, rồi biến carbon thành CO, và chỉ sau đó mới biến CO thành CO<sub>2</sub>. Dưới ${M.OCT_CO} mol O<sub>2</sub> trên mỗi mol octane, một phần carbon còn lại dưới dạng muội than; giữa ${M.OCT_CO} và ${M.OXY.hi}, CO và CO<sub>2</sub> chia nhau carbon; ở ${M.OXY.hi}, sự cháy hoàn toàn.</p>
      <p>Các ngọn lửa thật trộn cả ba sản phẩm, nhưng xu hướng là như nhau: càng ít oxygen, càng nhiều CO và muội than. Đó là lý do động cơ và lò sưởi được chỉnh để cháy với không khí dư.</p>
`,
    cam: { target: [ST.oxy, 0, 0], az: 0, el: 6, dist: 27 }, lit: 'oxMarker', look: {}, scene: 'oxy',
    fig: "Sản phẩm so với lượng oxygen cung cấp",
  },
  {
    kicker: "Khả năng phản ứng 1.3 · IB Hóa học", title: "Nhiên liệu hóa thạch", sub: "than đá, dầu thô và khí tự nhiên",
    body: `
      <p class="lede">Than đá, dầu thô và khí tự nhiên là các <b>nhiên liệu hóa thạch</b>: tàn tích của các sinh vật bị chôn vùi hàng triệu năm trước và bị biến đổi bởi nhiệt và áp suất khi không có không khí. Chúng lưu trữ năng lượng mà quang hợp đã thu từ ánh sáng Mặt Trời từ rất lâu về trước.</p>
      <ul><li><b>Than đá</b> hình thành từ thực vật trên cạn trong các đầm lầy. Nó chủ yếu là carbon, với một ít hydrogen, oxygen, sulfur và nitrogen.</li>
      <li><b>Dầu thô</b> hình thành từ sinh vật phù du biển. Nó là hỗn hợp các hydrocarbon, được tách bằng chưng cất phân đoạn thành các nhiên liệu như xăng, dầu hỏa và dầu diesel.</li>
      <li><b>Khí tự nhiên</b> hình thành theo cùng cách với dầu và được tìm thấy cùng với nó. Nó chủ yếu là methane.</li></ul>
      <p>Chúng là <b>không tái tạo</b>: chúng hình thành chậm hơn nhiều so với tốc độ chúng ta dùng. Ưu điểm của chúng là năng lượng riêng cao, dễ vận chuyển (dầu, khí) và hạ tầng sẵn có. Nhược điểm là CO<sub>2</sub> chúng thải ra, ô nhiễm như SO<sub>2</sub> từ sulfur trong than và CO từ sự cháy không hoàn toàn, và thiệt hại do khai thác chúng.</p>
      <p>Tỉ lệ nguyên tử hydrogen so với carbon tăng từ than sang dầu sang khí. Khi đó nhiều năng lượng hơn đến từ việc tạo nước thay vì CO<sub>2</sub>, đó là lý do khí tự nhiên thải ra ít carbon dioxide nhất trên mỗi megajoule (các trang sau).</p>
`,
    cam: { target: [ST.fossil, -0.5, 0], az: 0, el: 6, dist: 27 }, lit: 'gas', look: {}, scene: 'fossil',
    fig: "Ba loại nhiên liệu hóa thạch",
  },
  {
    kicker: "Khả năng phản ứng 1.3 · IB Hóa học", title: "Năng lượng riêng và mật độ năng lượng", sub: "trên mỗi kilogam, và trên mỗi lít",
    body: `
      <p class="lede">Hai con số so sánh các nhiên liệu. <b>Năng lượng riêng</b> là năng lượng giải phóng trên một đơn vị khối lượng; <b>mật độ năng lượng</b> là năng lượng giải phóng trên một đơn vị thể tích.</p>
      <div class="eq">${tex(String.raw`\text{specific energy} = \frac{\text{energy released}}{\text{mass of fuel}} \qquad \text{energy density} = \frac{\text{energy released}}{\text{volume of fuel}}`)}</div>
      <p><b>Ví dụ.</b> Octane: ΔH<sub>c</sub> = ${f(OCT.dHc, 0)} kJ mol<sup>−1</sup>, <i>M</i> = ${f(OCT.M, 2)} g mol<sup>−1</sup>, khối lượng riêng ${OCT.rho} g cm<sup>−3</sup>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{specific energy} &= \frac{${f(-OCT.dHc, 0)}\ \text{kJ}}{${f(OCT.M, 2)}\ \text{g}} = ${f(M.specE('oct'), 1)}\ \text{kJ g}^{-1} = ${f(M.specE('oct'), 1)}\ \text{MJ kg}^{-1} \\ \text{energy density} &= ${f(M.specE('oct'), 1)}\ \text{MJ kg}^{-1} \times ${OCT.rho}\ \text{kg L}^{-1} = ${f(M.densE('oct'), 1)}\ \text{MJ L}^{-1}\end{aligned}`)}</div>
      <table class="data"><tr><th>nhiên liệu</th><th></th><th>ΔH<sub>c</sub> (kJ mol<sup>−1</sup>)</th><th>MJ kg<sup>−1</sup></th><th>MJ L<sup>−1</sup></th></tr>${M.SCAT.map(ROW).join('')}</table>
      <p>Hydrogen có năng lượng riêng cao nhất cho đến nay, ${f(M.specE('h2'), 0)} MJ kg<sup>−1</sup>, nhưng ngay cả khi hóa lỏng ở −253 °C nó nhẹ đến mức (${H2.rho} g cm<sup>−3</sup>) mật độ năng lượng của nó chỉ là ${f(M.densE('h2'), 1)} MJ L<sup>−1</sup>, chưa đến một phần ba của octane. Methane ở đây được tính là khí tự nhiên hóa lỏng; ở thể khí, cả hai sẽ thấp hơn vài trăm lần trên mỗi lít.</p>
      <p>Năng lượng riêng quan trọng khi khối lượng tốn kém, như ở máy bay và tên lửa; mật độ năng lượng quan trọng khi không gian hạn chế, như trong bình xăng ô tô. Ethanol và methanol đã chứa oxygen, nên chúng giải phóng ít hơn trên mỗi gram so với các hydrocarbon.</p>
`,
    cam: { target: [ST.energy, -0.7, 0], az: 0, el: 6, dist: 29 }, lit: 'scatMarker', look: {}, scene: 'energy',
    fig: "Trên mỗi kilogam so với trên mỗi lít",
  },
  {
    kicker: "Khả năng phản ứng 1.3 · IB Hóa học", title: "Carbon dioxide và khí hậu", sub: "carbon trong mọi nhiên liệu đều đi về đâu đó",
    body: `
      <p class="lede">Mỗi nguyên tử carbon trong một nhiên liệu cháy hoàn toàn trở thành một phân tử CO<sub>2</sub>. Đốt nhiên liệu hóa thạch trả lại khí quyển, trong vài thập kỷ, lượng carbon đã bị chôn vùi hàng triệu năm.</p>
      <p><b>Ví dụ.</b> Đốt 1.00 kg methane:</p>
      <div class="eq">${tex(String.raw`n = \frac{1000}{${f(CH4.M, 2)}} = ${f(1000 / CH4.M, 1)}\ \text{mol} \qquad m_{\text{CO}_2} = ${f(1000 / CH4.M, 1)} \times ${f(M.M_CO2, 2)} = ${f(CO2KG * 1000, 0)}\ \text{g}`)}</div>
      <p>Vậy mỗi kilogam methane tạo ra ${f(CO2KG, 2)} kg CO<sub>2</sub>: nhiều hơn khối lượng của chính nó, vì oxygen đến từ không khí. Một lít octane (${f(OCT_L, 2)} mol) tạo ra ${f(OCT_CO2, 2)} kg.</p>
      <p>Để so sánh công bằng các nhiên liệu, chia cho năng lượng giải phóng. Hình cho thấy gam CO<sub>2</sub> trên mỗi megajoule: than đá (coi là carbon) ${f(M.co2PerMJ('c'), 0)}, dầu (coi là octane) ${f(M.co2PerMJ('oct'), 0)}, khí tự nhiên (methane) ${f(M.co2PerMJ('ch4'), 0)}. Càng nhiều hydrogen trên mỗi carbon, càng ít CO<sub>2</sub> trên mỗi đơn vị năng lượng.</p>
      <p>CO<sub>2</sub> là một khí nhà kính: nó hấp thụ bức xạ hồng ngoại do bề mặt Trái Đất phát ra. Nồng độ của nó đã tăng từ khoảng ${M.CO2_PRE} ppm trước công nghiệp hóa lên ${f(M.CO2_2023, 0)} ppm (2023), chủ yếu do đốt nhiên liệu hóa thạch, và sự hấp thụ thêm này đang làm khí hậu ấm lên. Methane, thải ra do rò rỉ từ các giếng khí và đường ống, là một khí nhà kính mạnh hơn CO<sub>2</sub> trên mỗi phân tử.</p>
`,
    cam: { target: [ST.fossil, -0.3, 0], az: 0, el: 6, dist: 26 }, lit: 'co2Bars', look: {}, scene: 'fossil',
    fig: "Carbon dioxide trên mỗi megajoule",
  },
  {
    kicker: "Khả năng phản ứng 1.3 · IB Hóa học", title: "Nhiên liệu sinh học", sub: "nhiên liệu từ ánh nắng của năm nay",
    body: `
      <p class="lede">Một <b>nhiên liệu sinh học</b> được làm từ vật chất sống, như cây trồng, gỗ hoặc rác thải. Năng lượng của nó đến từ ánh sáng Mặt Trời qua quang hợp, gần đây chứ không phải hàng triệu năm trước.</p>
      <div class="eq">${tex(String.raw`6\,\text{CO}_2 + 6\,\text{H}_2\text{O} \xrightarrow{\text{light}} \text{C}_6\text{H}_{12}\text{O}_6 + 6\,\text{O}_2`)}</div>
      <p>Chlorophyll hấp thụ ánh sáng; năng lượng được lưu trong glucose. Rồi nấm men lên men glucose thành ethanol, không có oxygen:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{C}_6\text{H}_{12}\text{O}_6 &\rightarrow 2\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{CO}_2 \\ \text{C}_2\text{H}_5\text{OH} + 3\,\text{O}_2 &\rightarrow 2\,\text{CO}_2 + 3\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>Hãy theo dõi carbon trong hình. Sáu phân tử CO<sub>2</sub> đi vào một glucose; lên men trả lại hai, và đốt hai phân tử ethanol trả lại bốn. Về nguyên tắc nhiên liệu này <b>trung hòa carbon</b>: nó trả lại những gì cây đã lấy.</p>
      <p>Trên thực tế, việc trồng, thu hoạch, bón phân, lên men và chưng cất đều dùng năng lượng, thường từ nhiên liệu hóa thạch, nên mức tiết kiệm nhỏ hơn. Cây trồng làm nhiên liệu sinh học cũng cạnh tranh với cây lương thực về đất và nước. Diesel sinh học và khí sinh học (methane từ rác thải phân hủy) là các nhiên liệu sinh học khác. Năng lượng riêng của ethanol, ${f(M.specE('eth'))} MJ kg<sup>−1</sup>, thấp hơn của xăng, nên nó thường được pha trộn với xăng.</p>
`,
    cam: { target: [ST.bio, -0.4, 0], az: 0, el: 6, dist: 31 }, lit: 'carbons', look: {}, scene: 'bio',
    fig: "Carbon từ không khí và quay trở lại",
  },
  {
    kicker: "Khả năng phản ứng 1.3 · IB Hóa học", title: "Pin nhiên liệu", sub: "điện từ một nhiên liệu, không cần ngọn lửa",
    body: `
      <p class="lede">Một <b>pin nhiên liệu</b> chuyển hóa năng lượng hóa học của nhiên liệu trực tiếp thành điện năng. Nhiên liệu và chất oxi hóa được cung cấp liên tục và phản ứng ở các điện cực riêng biệt, nên chúng không bao giờ cháy.</p>
      <p>Trong một pin nhiên liệu hydrogen với chất điện li acid (màng trao đổi proton), hydrogen bị oxi hóa ở <b>anode</b> (âm) và oxygen bị khử ở <b>cathode</b> (dương):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{anode:}\quad \text{H}_2 &\rightarrow 2\,\text{H}^+ + 2\,e^- \\ \text{cathode:}\quad \text{O}_2 + 4\,\text{H}^+ + 4\,e^- &\rightarrow 2\,\text{H}_2\text{O} \\ \text{overall:}\quad 2\,\text{H}_2 + \text{O}_2 &\rightarrow 2\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>Các electron đi qua mạch ngoài, thực hiện công trong bóng đèn; các ion H<sup>+</sup> đi qua màng. Với chất điện li kiềm, các ion OH<sup>−</sup> mang điện tích thay thế: H<sub>2</sub> + 2OH<sup>−</sup> → 2H<sub>2</sub>O + 2e<sup>−</sup> và O<sub>2</sub> + 2H<sub>2</sub>O + 4e<sup>−</sup> → 4OH<sup>−</sup>.</p>
      <p>Sản phẩm duy nhất là nước: ${f(M.H2O_PER_KG_H2, 2)} kg nước cho mỗi kilogam hydrogen. Pin nhiên liệu hiệu quả hơn việc đốt nhiên liệu trong động cơ, vốn biến nhiều năng lượng thành nhiệt thải. Nhưng phần lớn hydrogen vẫn được tạo từ khí tự nhiên, và nó khó lưu trữ, như mật độ năng lượng của nó cho thấy.</p>
`,
    cam: { target: [ST.cell, 3.1, 0], az: 0, el: 6, dist: 22 }, lit: 'circuit', look: {}, scene: 'cell',
    fig: "Một pin nhiên liệu hydrogen",
  },
  {
    kicker: "Khả năng phản ứng 1.3 · IB Hóa học", title: "Pin nhiên liệu methanol", sub: "một nhiên liệu lỏng, sáu electron trên mỗi phân tử",
    body: `
      <p class="lede">Một pin nhiên liệu methanol trực tiếp dùng một nhiên liệu lỏng, dễ lưu trữ và mang theo hơn hydrogen. Methanol phản ứng với nước ở anode:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{anode:}\quad \text{CH}_3\text{OH} + \text{H}_2\text{O} &\rightarrow \text{CO}_2 + 6\,\text{H}^+ + 6\,e^- \\ \text{cathode:}\quad \tfrac32\,\text{O}_2 + 6\,\text{H}^+ + 6\,e^- &\rightarrow 3\,\text{H}_2\text{O} \\ \text{overall:}\quad \text{CH}_3\text{OH} + \tfrac32\,\text{O}_2 &\rightarrow \text{CO}_2 + 2\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>Để viết nửa phương trình ở anode, cân bằng carbon, thêm nước để cân bằng oxygen, thêm H<sup>+</sup> để cân bằng hydrogen, rồi thêm electron để cân bằng điện tích. Carbon đi từ số oxi hóa −2 trong methanol đến +4 trong CO<sub>2</sub>: sáu electron trên mỗi phân tử, so với hai trên mỗi H<sub>2</sub>.</p>
      <p><b>Ví dụ.</b> 1.00 mol methanol cho ${M.E_PER.meoh} mol electron đi qua, một điện tích ${M.E_PER.meoh} × ${M.F} = ${(M.E_PER.meoh * M.F / 1e5).toFixed(2)} × 10<sup>5</sup> C, qua mạch.</p>
      <p>Không như pin hydrogen, pin methanol thải ra CO<sub>2</sub>. Phản ứng tổng của nó giống như đốt methanol, nên nó giải phóng tối đa ${f(-MEOH.dHc, 0)} kJ trên mỗi mol, và trong một pin phần lớn là dưới dạng điện năng chứ không phải nhiệt.</p>
`,
    cam: { target: [ST.cell, -3.7, 0], az: 0, el: 6, dist: 22 }, lit: 'meohCell', look: {}, scene: 'cell',
    fig: "Một pin nhiên liệu methanol",
  },
];

const T0 = s => M.tOf(s, 'oxy'), x0 = s => M.oxyX(T0(s));
export const PLATES = {
  complete: { text: "Một phân tử methane và hai phân tử oxygen: các liên kết của chúng đứt và các nguyên tử kết hợp lại thành carbon dioxide và hai phân tử nước.", facts: () => [['ΔH', `${f(CH4.dHc, 0)} kJ trên mol CH₄`], ["carbon cuối cùng thành", 'CO₂']] },
  incomplete: { text: "Hai phân tử methane và chỉ ba phân tử oxygen: carbon dừng ở carbon monoxide.", facts: () => [['released', `${f(M.Q_CO, 0)} kJ trên mol CH₄`], ["carbon cuối cùng thành", 'CO']] },
  heatOut: { text: "Năng lượng tỏa ra, vẽ trên mỗi mol methane bị đốt: ngắn hơn với sự cháy không hoàn toàn.", facts: () => [['complete', `${f(-CH4.dHc, 0)} kJ`], ["thành CO", `${f(M.Q_CO, 0)} kJ`], ["thành muội than", `${f(M.Q_SOOT, 0)} kJ`]] },
  sootC: { text: "Số mol carbon còn lại dưới dạng muội than trên mỗi mol octane: cả 8 ở 4½ mol O₂, không còn từ 8½ trở đi.", facts: s => [['now', f(M.soot(x0(s)), 2)]] },
  coC: { text: "Số mol carbon monoxide: đạt đỉnh 8 khi cung cấp 8½ mol O₂.", facts: s => [['now', f(M.co(x0(s)), 2)]] },
  co2C: { text: "Số mol carbon dioxide: tăng từ 8½ mol O₂ lên 8 ở 12½, sự cháy hoàn toàn.", facts: s => [['now', f(M.co2(x0(s)), 2)]] },
  oxMarker: { text: "Lượng oxygen cung cấp trên mỗi mol octane, quét từ 4½ đến 12½ rồi quay lại.", facts: s => [['O₂', `${f(x0(s), 2)} mol`], ["C, CO, CO₂", `${f(M.soot(x0(s)), 1)}, ${f(M.co(x0(s)), 1)}, ${f(M.co2(x0(s)), 1)} mol`]] },
  coal: { text: "Than đá: hình thành từ thực vật bị chôn trong các đầm lầy; chủ yếu là carbon.", facts: () => [["được lấy là", "carbon, ΔHc −394 kJ/mol"], ["năng lượng riêng", `${f(M.specE('c'))} MJ/kg`]] },
  oil: { text: "Dầu thô: một hỗn hợp các hydrocarbon từ sinh vật phù du biển, được tách bằng chưng cất phân đoạn.", facts: () => [["được lấy là", "octane, C₈H₁₈"], ["năng lượng riêng", `${f(M.specE('oct'))} MJ/kg`]] },
  gas: { text: "Khí tự nhiên: chủ yếu là methane, thường được tìm thấy cùng với dầu.", facts: () => [["được lấy là", "methane, CH₄"], ["năng lượng riêng", `${f(M.specE('ch4'))} MJ/kg`]] },
  co2Bars: { text: "Số gam CO₂ thải ra cho mỗi megajoule nhiệt: carbon trong một mol nhiên liệu × 44.01 g, chia cho năng lượng nó giải phóng.", facts: () => M.FOSSIL.map(F => [F.name, `${f(M.co2PerMJ(F.key), 1)} g/MJ`]) },
  fuelDots: { text: "Năm nhiên liệu, được đặt theo năng lượng riêng (ngang) và mật độ năng lượng (dọc), ở thể lỏng.", facts: () => M.SCAT.map(k => [FU[k].name, `${f(M.specE(k))} MJ/kg, ${f(M.densE(k))} MJ/L`]) },
  densLine: { text: "Một đường thẳng qua gốc tọa độ và nhiên liệu: hệ số góc của nó là khối lượng riêng của nhiên liệu, vì MJ/L = MJ/kg × kg/L.", facts: s => { const k = M.scatNow(M.tOf(s, 'energy')); return [['density', `${FU[k].rho} kg/L`]]; } },
  scatMarker: { text: "Nhiên liệu mà dấu đánh dấu đang nằm ở đó.", facts: s => { const k = M.scatNow(M.tOf(s, 'energy')); return [['fuel', `${FU[k].name}, ${FU[k].f.replace(/<\/?sub>/g, '')}`], ['ΔHc', `${f(FU[k].dHc, 0)} kJ/mol`], ["năng lượng riêng", `${f(M.specE(k))} MJ/kg`], ["mật độ năng lượng", `${f(M.densE(k))} MJ/L (${FU[k].as})`]]; } },
  plant: { text: "Quang hợp: năng lượng ánh sáng được lưu trong glucose, tạo từ CO₂ và nước.", facts: () => [['equation', "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂"]] },
  fermenter: { text: "Lên men bởi nấm men, không có oxygen: glucose thành ethanol, thải ra hai trong sáu carbon dưới dạng CO₂.", facts: () => [['equation', "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂"]] },
  burner: { text: "Đốt ethanol trả lại bốn carbon còn lại dưới dạng CO₂.", facts: () => [['equation', "C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O"], ['ΔHc', `${f(ETH.dHc, 0)} kJ/mol`]] },
  carbons: { text: "Sáu nguyên tử carbon, được theo dõi quanh chu trình. Các oxygen màu đỏ cho thấy khi một carbon ở trong CO₂.", facts: s => [['stage', M.BIO_STAGES[M.bioStage(M.tOf(s, 'bio'))]], ["hấp thụ vào, trả lại", '6, 2 + 4']] },
  h2Cell: { text: "Một pin nhiên liệu hydrogen: hai điện cực ở hai bên một màng.", facts: () => [["anode (−)", "H₂ → 2H⁺ + 2e⁻"], ["cathode (+)", "O₂ + 4H⁺ + 4e⁻ → 2H₂O"]] },
  meohCell: { text: "Một pin nhiên liệu methanol trực tiếp: methanol và nước vào ở anode, CO₂ ra.", facts: () => [["anode (−)", "CH₃OH + H₂O → CO₂ + 6H⁺ + 6e⁻"], ["cathode (+)", "1½O₂ + 6H⁺ + 6e⁻ → 3H₂O"]] },
  circuit: { text: "Các electron giải phóng ở anode chạy qua mạch ngoài, làm sáng bóng đèn, đến cathode.", facts: () => [["trên mỗi H₂", `${M.E_PER.h2} e⁻`], ["trên mỗi CH₃OH", `${M.E_PER.meoh} e⁻`]] },
  membrane: { text: "Chất điện li: nó mang các ion H⁺ từ anode đến cathode, và chặn electron, vốn phải đi vòng qua mạch.", facts: () => [['carries', "H⁺ (acid), hoặc OH⁻ theo chiều ngược lại (kiềm)"]] },
  fuelIn: { text: "Nhiên liệu đến anode và oxygen đến cathode, liên tục, miễn là pin còn chạy.", facts: () => [] },
  products: { text: "Nước rời cathode; một pin methanol cũng thải CO₂ ở anode.", facts: () => [["nước trên mỗi kg H₂", `${f(M.H2O_PER_KG_H2, 2)} kg`]] },
};
