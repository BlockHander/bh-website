// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 1,000
const frac = M.frac;
const pct = x => `${Math.round(x * 100)}%`;
const H = M.HERD, FT = M.FOOT, FI = M.FISH, Y = M.YLD, I = M.IPM, R = M.RESIST, G = M.GH;
const NEED = 1000;   // m³ of water a field's roots must get, for the irrigation example
const y0 = M.YIELD[0], yN = M.YIELD[M.YIELD.length - 1];
const [beef, , poultry, tofu] = M.PROTEIN;   // by position: the food names are translated
const wellTable = h => M.table(G.well, h);

export const PAGES = [
  {
    kicker: "Chương 5", title: "Sử dụng đất và nước", sub: "nông nghiệp, đánh bắt cá, khai thác mỏ, thành phố và tính bền vững",
    body: `
      <p class="lede">Con người biến đất và nước thành lương thực, gỗ, kim loại và nơi ở. Chương này hỏi mỗi cách sử dụng đó phải trả giá gì, và làm thế nào để lấy những gì chúng ta cần mà không dùng cạn.</p>
      <p>Hình đo toàn bộ mức tiêu thụ cùng lúc. <b>Dấu chân sinh thái</b> của nhân loại là khoảng ${FT.per} héc-ta toàn cầu đất và nước sản xuất trên mỗi người, trong khi Trái Đất tái tạo khoảng ${FT.bio}: chúng ta dùng lượng mà ${F(M.EARTHS, 1)} Trái Đất mới tái tạo được. Phần lớn nhất, khoảng ${pct(FT.carbon)}, là diện tích rừng cần có để hấp thụ carbon dioxide của chúng ta (màu đỏ).</p>
      <p>Các trang đi theo từng cách sử dụng: một tài nguyên chung không có quy tắc (5.1), rừng bị đốn (5.2), nông nghiệp (5.3 đến 5.7: Cách mạng Xanh, cày xới và phân bón, tưới tiêu, kiểm soát sâu bệnh, thịt), đánh bắt cá (5.8), khai thác mỏ (5.9) và thành phố (5.10).</p>
      <p>Sau đó là các phép đo, dấu chân và sản lượng bền vững (5.11, 5.12), và các biện pháp khắc phục: giảm nước chảy tràn đô thị, quản lý dịch hại tổng hợp, nông nghiệp bền vững, nuôi trồng thủy sản và lâm nghiệp bền vững (5.13 đến 5.17).</p>`,
    cam: { target: [ST.foot + 1.4, -0.2, 0], az: 18, el: 12, dist: 38 }, lit: 'carbon', look: {}, scene: 'foot',
    fig: "Dấu chân sinh thái",
  },
  {
    kicker: '5.1', title: "Bi kịch của tài sản chung", sub: "một tài nguyên chung, mỗi người dùng vì lợi ích riêng",
    body: `
      <p class="lede"><b>Bi kịch của tài sản chung</b> cho rằng các cá nhân sẽ dùng một tài nguyên chung vì lợi ích riêng của mình thay vì vì lợi ích chung, và vì thế làm cạn kiệt nó.</p>
      <p><b>Tài sản chung</b> là một tài nguyên không ai sở hữu và ai cũng có thể dùng: một đồng cỏ chung, cá ngoài đại dương mở, nước ngầm dưới nhiều trang trại, không khí. Mỗi người dùng nhận toàn bộ lợi ích của việc lấy thêm, nhưng chỉ chịu một phần thiệt hại, phần còn lại đổ lên mọi người.</p>
      <p><b>Hình</b> (một đồng cỏ giả định). ${H.herders} người chăn nuôi dùng chung nó. Khi có <i>n</i> con bò gặm cỏ, mỗi con cho ${H.v0}(1 − <i>n</i>/${H.max}) lít sữa mỗi ngày, vì chúng chia nhau cỏ. Cả đồng cỏ cho nhiều sữa nhất, ${k(M.total(M.BEST))} L mỗi ngày, với ${M.BEST} con bò: đỉnh của đường cong.</p>
      <p><b>Vì sao nó vượt quá ${M.BEST}.</b> Với ${M.EX_N} con bò, mỗi người chăn nuôi có ${M.EX_N / H.herders} con. Nếu một người thêm một con bò, ông ta nhận toàn bộ sữa của nó, nhưng mỗi con trong ${M.EX_N / H.herders} con bò của ông giờ cho ít hơn ${F(M.perCow(M.EX_N) - M.perCow(M.EX_N + 1), 1)} L:</p>
      <div class="eq">${tex(String.raw`\text{gain} = ${F(M.perCow(M.EX_N + 1), 1)} - ${M.EX_N / H.herders}(${F(M.perCow(M.EX_N) - M.perCow(M.EX_N + 1), 1)}) = ${F(M.gainToHerder(M.EX_N), 1)}\ \text{L}`)}</div>
      <p>${M.EX_N - M.EX_N / H.herders} con bò còn lại mất ${F((M.EX_N - M.EX_N / H.herders) * (M.perCow(M.EX_N) - M.perCow(M.EX_N + 1)), 0)} L giữa chúng, nên cả đồng cỏ mất ${F(-M.changeToAll(M.EX_N), 1)} L mỗi ngày. Mọi người chăn nuôi đều suy luận như vậy, và thêm một con bò vẫn có lợi cho đến khi có ${M.STOP} con, vượt xa ${M.BEST}, với cỏ bị gặm trụi (những con bò đỏ là những con vượt quá con số tốt nhất).</p>
      <p><b>Tài sản chung ngoài đời thực.</b> Chăn thả quá mức trên đất chung, đánh bắt quá mức, và ô nhiễm không khí và nước: kẻ gây ô nhiễm giữ khoản tiết kiệm trong khi mọi người cùng chịu thiệt hại. Các biện pháp khắc phục gồm quy định (hạn ngạch, giấy phép), sở hữu tư nhân hoặc cộng đồng, và những người dùng thống nhất quy tắc và giám sát lẫn nhau, như Elinor Ostrom đã thấy nhiều cộng đồng làm.</p>`,
    cam: { target: [ST.commons + 0.8, -0.4, 0], az: 8, el: 18, dist: 38 }, lit: 'extra', look: {}, scene: 'commons',
    fig: "Một đồng cỏ chung",
  },
  {
    kicker: '5.2', title: "Chặt trắng", sub: "mọi cây trong một khối, bị đốn cùng lúc",
    body: `
      <p class="lede"><b>Chặt trắng</b> là loại bỏ tất cả cây trong một khu vực cùng một lúc. Đó là cách thu hoạch gỗ rẻ nhất, nhanh nhất, nên có thể có lợi về kinh tế, nhưng nó gây hại cho đất và nước xung quanh.</p>
      <p><b>Xói mòn đất.</b> Rễ không còn giữ đất, và không có tán lá hay lớp lá rụng làm giảm sức mưa. Đất bị cuốn xuống suối, nơi bùn cát làm đục nước và làm ngạt trứng cá.</p>
      <p><b>Đất và suối ấm hơn.</b> Không có bóng râm, ánh sáng Mặt Trời chiếu thẳng xuống đất và nước. Nước ấm hơn chứa ít oxygen hòa tan hơn.</p>
      <p><b>Lũ lụt.</b> Cây hút nước và thoát hơi nước, và đất rừng thấm nước. Không có chúng, nhiều mưa chảy tràn hơn, nhanh hơn, nên suối dâng cao hơn sau bão. Chất dinh dưỡng cũng bị rửa trôi: khi thí nghiệm Hubbard Brook ở New Hampshire chặt trắng một lưu vực nhỏ vào những năm 1960, dòng suối của nó mang nhiều nước và nitrate hơn hẳn lưu vực không bị đốn bên cạnh.</p>
      <p><b>Carbon và không khí sạch.</b> Rừng hấp thụ chất ô nhiễm và lưu trữ carbon. Đốn và đốt cây thải carbon của chúng dưới dạng CO<sub>2</sub>, góp phần gây biến đổi khí hậu.</p>
      <p><b>Hình.</b> Một sườn đồi có ${M.N_TREES} cây; một khối ${M.N_CUT} cây bị đốn. Trong mưa, đất của khối trơ (màu đỏ) bị cuốn xuống suối, trong khi khu rừng bên cạnh giữ được. Sau đó khối mọc lại, điều mà trong một khu rừng thật mất hàng thập kỉ.</p>`,
    cam: { target: [ST.clear, 0, 0.6], az: 4, el: 30, dist: 31 }, lit: 'erosion', look: {}, scene: 'clear',
    fig: "Một sườn đồi bị chặt trắng trong mưa",
  },
  {
    kicker: '5.3', title: "Cách mạng Xanh", sub: "nhiều ngũ cốc hơn từ mỗi héc-ta",
    body: `
      <p class="lede"><b>Cách mạng Xanh</b> là sự chuyển sang các phương pháp canh tác mới, từ giữa thế kỉ 20, nhằm tăng sản lượng lương thực. Nó đã có hiệu quả, với cả kết quả tích cực lẫn tiêu cực.</p>
      <p><b>Các phương pháp.</b> Các giống năng suất cao, như lúa mì thân thấp của Norman Borlaug, lần đầu được trồng ở Mexico rồi ở Ấn Độ và Pakistan, dồn nhiều hơn của mỗi cây vào hạt; về sau là cây trồng biến đổi gen (GMO). Phân bón tổng hợp, tưới tiêu và thuốc trừ sâu để nuôi, tưới và bảo vệ chúng. Và <b>cơ giới hóa</b>: máy kéo và máy gặt đập liên hợp thay cho người và động vật.</p>
      <table class="data">
        <tr><th>năm</th>${M.YIELD.map(([yr]) => `<td>${yr}</td>`).join('')}</tr>
        <tr><th>năng suất ngũ cốc thế giới (t/ha)</th>${M.YIELD.map(([, v]) => `<td>${F(v, 2)}</td>`).join('')}</tr>
      </table>
      <p>Năng suất ngũ cốc thế giới tăng từ khoảng ${F(y0[1], 2)} tấn trên mỗi héc-ta năm ${y0[0]} lên khoảng ${F(yN[1], 2)} năm ${yN[0]}, gấp ${F(M.YIELD_X, 0)} lần, trong khi diện tích gieo trồng tăng ít hơn nhiều (số liệu xấp xỉ, từ FAO).</p>
      <p><b>Tích cực.</b> Nhiều lương thực hơn từ cùng một diện tích đất, nên ít rừng và đồng cỏ phải bị phát quang hơn, và cơ giới hóa nâng lợi nhuận và hiệu quả của các trang trại.</p>
      <p><b>Tiêu cực.</b> Máy móc chạy bằng nhiên liệu hóa thạch, và phân đạm tổng hợp được làm bằng khí thiên nhiên, nên nông nghiệp phải dựa vào chúng. Dòng chảy tràn phân bón gây phú dưỡng; tưới tiêu làm cạn các tầng ngậm nước và có thể làm đất nhiễm mặn; sâu bệnh tiến hóa tính kháng thuốc trừ sâu. Những cánh đồng chỉ trồng một giống năng suất cao (<b>độc canh</b>) mất đa dạng di truyền, nên một bệnh duy nhất có thể quét qua chúng.</p>`,
    cam: { target: [ST.green - 0.3, 0.2, 0], az: -4, el: 8, dist: 34 }, lit: 'cereal', look: {}, scene: 'green',
    fig: "Năng suất ngũ cốc thế giới",
  },
  {
    kicker: '5.4', title: "Tác động của các thực hành nông nghiệp", sub: "cày xới, đốt nương làm rẫy và phân bón",
    body: `
      <p class="lede">Một số thực hành canh tác phổ biến làm hỏng chính đất mà chúng dựa vào: cày xới, đốt nương làm rẫy và lạm dụng phân bón.</p>
      <p><b>Cày xới</b> trộn và đảo đất để vùi cỏ dại và chuẩn bị luống gieo. Nó để lại đất tơi và trơ, nên làm tăng xói mòn lớp đất mặt và mất chất hữu cơ của nó, và thêm bụi (vật chất dạng hạt) vào không khí. Trong hình, cùng một cơn mưa cuốn đi nhiều đất (màu đỏ) khỏi cánh đồng cày xới hơn hẳn khỏi cánh đồng không cày, nơi tàn dư cây trồng năm ngoái che phủ mặt đất.</p>
      <p><b>Đốt nương làm rẫy</b> là chặt và đốt rừng để lấy đất trồng trọt. Tro bón cho đất, nhưng chỉ trong vài năm; rồi người nông dân đi nơi khác và phát quang thêm. Việc đốt thải CO<sub>2</sub> và các khí nhà kính khác và phá hủy môi trường sống.</p>
      <p><b>Phân bón.</b> Phân bón <b>tổng hợp</b> cung cấp nitrogen, phosphorus và potassium ở dạng cây hấp thụ được ngay, nhưng không có chất hữu cơ. Phân bón <b>hữu cơ</b> như phân chuồng và phân ủ bổ sung chất hữu cơ và giải phóng chất dinh dưỡng chậm. Bất cứ thứ gì cây trồng không hấp thụ đều có thể rời khỏi cánh đồng.</p>
      <p><b>Hình.</b> ${M.FERT.applied} kg nitrogen trên mỗi héc-ta được rải (một cánh đồng giả định); cây trồng hấp thụ khoảng một nửa, ${M.N_UPTAKE} kg (màu đen). Nitrate rất dễ tan và không được các hạt đất giữ, nên phần lớn ${M.N_LOST} kg còn lại bị rửa trôi xuống nước ngầm hoặc chảy tràn đi (màu đỏ), nơi nó có thể làm ô nhiễm nước uống và gây phú dưỡng. Phosphate bám vào các hạt đất, nên rời đi cùng đất bị xói mòn.</p>`,
    cam: { target: [ST.till, -0.6, 0], az: 8, el: 24, dist: 29 }, lit: 'soilloss', look: {}, scene: 'till',
    fig: "Cánh đồng cày xới và không cày xới",
  },
  {
    kicker: '5.5', title: "Các phương pháp tưới tiêu", sub: "khoảng 70% nước ngọt con người dùng đi vào nông nghiệp",
    body: `
      <p class="lede">Trên quy mô toàn cầu, khoảng ${pct(M.AG_SHARE)} lượng nước ngọt con người tiêu thụ được dùng cho nông nghiệp, chủ yếu để tưới cây trồng. Cách nước đến cánh đồng quyết định bao nhiêu trong đó bị lãng phí.</p>
      <table class="data">
        <tr><th>phương pháp</th><th>cách thực hiện</th><th>mất do bay hơi và chảy tràn</th></tr>
        ${M.IRRIG.map(m => `<tr><td>${m.name}</td><td>${m.how}</td><td>khoảng ${pct(m.lost)}</td></tr>`).join('')}
      </table>
      <p>Tưới <b>rãnh</b> rẻ nhưng mất khoảng một phần ba lượng nước. Tưới <b>ngập</b> có thể làm đất úng nước. Hệ thống <b>phun</b> mất ít hơn, nhưng tốn kém hơn và cần năng lượng để bơm. Tưới <b>nhỏ giọt</b> hiệu quả nhất, nhưng chi phí của nó khiến nó ít phổ biến hơn.</p>
      <p><b>Ví dụ.</b> Rễ cây của một cánh đồng cần ${k(NEED)} m³ nước. Người nông dân phải cấp ${k(NEED)}/(1 − tỉ lệ mất): ${M.IRRIG.map(m => `${m.name.toLowerCase()} ${k(Math.round(NEED / (1 - m.lost)))} m³`).join(', ')}.</p>
      <p><b>Úng nước</b>: quá nhiều nước thấm vào cánh đồng, mực nước ngầm dâng lên, và rễ, thiếu không khí, không hút được nước. <b>Nhiễm mặn</b>: nước tưới mang muối hòa tan, và khi nó bay hơi muối ở lại; qua nhiều năm đất trở nên độc với thực vật. Tưới nhỏ giọt và rửa đất bằng nước ngọt có thể ngăn điều đó.</p>
      <p><b>Các tầng ngậm nước</b> có thể bị cạn kiệt nghiêm trọng khi bị bơm để tưới nhanh hơn tốc độ chúng được bổ sung, như tầng ngậm nước Ogallala dưới vùng Đại Bình nguyên của Hoa Kỳ đã bị.</p>`,
    cam: { target: [ST.irrig, 0.1, 0], az: 0, el: 24, dist: 35 }, lit: 'drip', look: {}, scene: 'irrig',
    fig: "Bốn cách tưới tiêu",
  },
  {
    kicker: '5.6', title: "Các phương pháp kiểm soát dịch hại", sub: "thuốc trừ sâu, tính kháng thuốc và cây trồng biến đổi gene",
    body: `
      <p class="lede">Kiểm soát dịch hại làm giảm thiệt hại do dịch hại gây ra cho cây trồng và tăng năng suất. Công cụ phổ biến của nó là các hóa chất: thuốc diệt cỏ, thuốc diệt nấm, thuốc diệt loài gặm nhấm và thuốc trừ sâu, gọi chung là thuốc bảo vệ thực vật.</p>
      <p><b>Tính kháng thuốc.</b> Một loại thuốc trừ sâu là tác nhân chọn lọc mạnh. Một vài cá thể trong quần thể dịch hại mang một tính trạng di truyền giúp chúng sống sót qua thuốc. Chúng sống, sinh sản và truyền tính trạng đó đi, nên sau vài thế hệ thuốc gần như không còn tác dụng. (Vì con người áp đặt sự chọn lọc, đó là một dạng chọn lọc nhân tạo.) Nông dân khi đó phun nhiều hơn, hoặc chuyển sang một hóa chất mới.</p>
      <p><b>Hình vẽ</b> (giả định). ${pct(R.p0)} số côn trùng ban đầu có tính kháng. Mỗi lần phun giết ${pct(1 - R.sS)} số côn trùng mẫn cảm nhưng chỉ ${pct(1 - R.sR)} số côn trùng kháng, và những con sống sót sinh sản trở lại về cùng số lượng. Tỉ lệ cá thể kháng sau một lần phun là</p>
      <div class="eq">${tex(String.raw`p' = \frac{${R.sR}\,p}{${R.sR}\,p + ${R.sS}(1-p)}`)}</div>
      <div class="eq">${tex(String.raw`p' = \frac{${R.sR}(${R.p0})}{${R.sR}(${R.p0}) + ${R.sS}(${1 - R.p0})} = ${F(M.pGen(1), 3)}`)}</div>
      <p>nên nó tăng từ ${pct(R.p0)} lên ${F(100 * M.pGen(1), 0)}%, ${F(100 * M.pGen(2), 0)}% và ${F(100 * M.pGen(3), 0)}% trong ba thế hệ.</p>
      <p><b>Tác hại ngoài loài dịch hại.</b> Thuốc trừ sâu có thể giết các loài không phải mục tiêu, như loài thụ phấn và thiên địch từng ăn dịch hại, và có thể chảy tràn vào nước.</p>
      <p><b>Cây trồng biến đổi gene</b> có thể được làm cho kháng sâu bệnh tốt hơn: ngô và bông Bt tạo ra một loại protein độc với một số côn trùng, và các cây chịu thuốc diệt cỏ sống sót khi phun thuốc giết cỏ dại. Nhưng trồng cùng một giống biến đổi gene ở khắp nơi làm giảm đa dạng di truyền của cây trồng, và việc dùng nhiều một loại thuốc diệt cỏ đã chọn lọc ra cỏ dại kháng thuốc.</p>`,
    cam: { target: [ST.pests + 1, -0.4, 0], az: 4, el: 16, dist: 34 }, lit: 'resistant', look: {}, scene: 'pests',
    fig: "Chọn lọc tính kháng thuốc",
  },
  {
    kicker: '5.7', title: "Các phương pháp sản xuất thịt", sub: "trại vỗ béo và CAFO, chăn thả luân phiên và chăn thả tự do",
    body: `
      <p class="lede">Thịt được sản xuất trong các trại vỗ béo và <b>cơ sở chăn nuôi tập trung (CAFO)</b>, và trong các hệ thống dựa vào đồng cỏ như <b>chăn thả luân phiên</b> và <b>chăn thả tự do</b>.</p>
      <p><b>CAFO</b> nhốt động vật trong không gian hẹp và cho ăn khẩu phần dựa trên ngũ cốc và đậu tương. Chúng có thể hiệu quả kinh tế hơn, làm giảm chi phí cho người tiêu dùng. Nhưng chúng tập trung phân chuồng: phân của một CAFO có thể làm ô nhiễm các đường nước gần đó nếu không được quản lí đúng cách. Và việc dùng kháng sinh thường xuyên trong CAFO có thể góp phần vào nguy cơ kháng kháng sinh toàn cầu.</p>
      <p>Các hệ thống <b>chăn thả tự do hoặc dựa vào đồng cỏ</b> để động vật ăn cỏ hoặc thức ăn tự nhiên phần lớn cuộc đời. Phân của chúng đưa chất dinh dưỡng vào đất đồng cỏ, nhưng dòng chảy tràn và xói mòn vẫn là rủi ro nếu động vật được nuôi với mật độ cao. Chăn thả luân phiên có thể làm các hệ thống này bền vững hơn. Chúng cần nhiều đất hơn, làm tăng chi phí cho người tiêu dùng, và không phải mọi hệ thống chăn thả tự do đều không dùng kháng sinh.</p>
      <p><b>Thịt và tài nguyên.</b> Sản xuất thịt cần nhiều đất, nước và năng lượng hơn trên mỗi gam protein so với thực phẩm thực vật, và nó thêm ô nhiễm dinh dưỡng và khí nhà kính như methane (từ tiêu hóa của động vật nhai lại và từ phân). Tác động của nó thay đổi theo loại vật nuôi và các biện pháp được dùng:</p>
      <table class="data">
        <tr><th>trên 100 g protein</th><th>đất (m²)</th><th>khí nhà kính (kg CO<sub>2</sub>-eq)</th></tr>
        ${M.PROTEIN.map(p => `<tr><td>${p.food}</td><td>${p.land}</td><td>${p.ghg}</td></tr>`).join('')}
      </table>
      <p>(Trung vị toàn cầu, Poore và Nemecek, 2018.) Thịt bò từ đàn bò thịt cần đất gấp khoảng ${Math.round(beef.land / poultry.land)} lần thịt gia cầm và gấp ${Math.round(beef.land / tofu.land)} lần đậu phụ cho cùng lượng protein.</p>`,
    cam: { target: [ST.cafo, -0.2, 0.6], az: 6, el: 32, dist: 34 }, lit: 'manure', look: {}, scene: 'cafo',
    fig: "Một CAFO và một đồng cỏ",
  },
  {
    kicker: '5.7', title: "Chăn thả quá mức và sa mạc hóa", sub: "nhiều gia súc hơn mức cỏ có thể tái sinh",
    body: `
      <p class="lede"><b>Chăn thả quá mức</b> xảy ra khi số lượng vật nuôi vượt quá khả năng phục hồi thảm thực vật của đất.</p>
      <p>Nó làm giảm lớp phủ thực vật, và đất trống bị xói mòn và bị giẫm nén thành đất chai cứng; cả ba đều làm giảm độ màu mỡ của đất. Chăn thả quá mức cũng làm giảm đa dạng sinh học và giảm lượng carbon tích trữ trong thực vật và đất.</p>
      <p><b>Sa mạc hóa.</b> Ở các vùng khô hạn và bán khô hạn, chăn thả quá mức có thể dẫn đến <b>sa mạc hóa</b>: đất màu mỡ thoái hóa thành đất giống sa mạc không còn nuôi được nhiều thực vật. Các nỗ lực phục hồi, bảo tồn đất và các phương pháp chăn thả tốt hơn có thể làm chậm hoặc đảo ngược quá trình này.</p>
      <p><b>Hình vẽ.</b> Bên trái, ${M.GRAZE.n} con vật gặm một đồng cỏ mà không được nghỉ. Cỏ bị ăn nhanh hơn tốc độ tái sinh, đất bị phơi trần, bị gió thổi và nước cuốn đi (màu đỏ); chỉ khi đàn bị dắt đi nơi khác thì cỏ mới mọc lại. Bên phải, cũng ${M.GRAZE.n} con vật đó được chuyển lần lượt qua ${M.GRAZE.paddocks} ô chăn thả, mỗi ô chiếm một phần tư thời gian: mỗi ô bị gặm xuống một nửa, rồi nghỉ gấp ba lần thời gian đó trong khi cỏ tái sinh. Đó là <b>chăn thả luân phiên</b>, có thể ngăn chặn hoặc giảm thiểu tác hại.</p>
      <p><b>Ăn ít thịt hơn</b>, nhất là thịt từ động vật nhai lại như bò và cừu, có thể giảm phát thải CO<sub>2</sub> và N<sub>2</sub>O, bảo tồn nước ngọt, và giảm sự phụ thuộc vào kháng sinh và hormone tăng trưởng. Thức ăn tốt hơn và nông nghiệp chính xác cũng có thể giảm các tác động. Những lợi ích này lớn đến đâu phụ thuộc vào phương pháp sản xuất, và vào việc đất không còn dùng để chăn nuôi sau đó được quản lí ra sao.</p>`,
    cam: { target: [ST.graze, -1, 0.2], az: 0, el: 40, dist: 30 }, lit: 'dust', look: {}, scene: 'graze',
    fig: "Chăn thả liên tục và luân phiên",
  },
  {
    kicker: '5.8', title: "Tác động của đánh bắt quá mức", sub: "đánh bắt cá nhanh hơn tốc độ chúng sinh sản",
    body: `
      <p class="lede">Đánh bắt quá mức đã làm một số loài cá trở nên cực kì khan hiếm. Điều đó làm giảm đa dạng sinh học trong các hệ thủy sinh và gây hại cho những người sống nhờ nghề cá để có thức ăn và thu nhập.</p>
      <p><b>Có thể đánh bắt được bao nhiêu?</b> Một quần thể cá tái sinh nhanh nhất ở khoảng một nửa sức chứa của môi trường. Sản lượng đánh bắt lớn nhất mà nó có thể duy trì năm này qua năm khác là <b>sản lượng bền vững tối đa</b> (MSY). Với tăng trưởng logistic có tốc độ <i>r</i> và sức chứa của môi trường <i>K</i>:</p>
      <div class="eq">${tex(String.raw`\text{MSY} = \frac{rK}{4} = \frac{${FI.r} \times ${k(FI.K)}}{4} = ${M.MSY}\ \text{thousand t per year}`)}</div>
      <p><b>Hình vẽ</b> (một nghề cá giả định). Đội tàu đánh bắt ${FI.H} nghìn tấn mỗi năm, nhiều hơn ${M.MSY} mà trữ lượng có thể bù lại. Trữ lượng thu hẹp, làm chậm thêm sự tái sinh của nó, rồi sụp đổ: đến năm ${Math.round(M.BAN)} nó chỉ còn ${FI.low} nghìn tấn, một phần mười sức chứa của nó, và việc đánh bắt bị dừng lại. Dưới lệnh cấm tạm thời, trữ lượng này phục hồi sau khoảng ${Math.round(FI.years - M.BAN)} năm.</p>
      <p>Những vụ sụp đổ thật thường lâu lành hơn. Canada đóng cửa nghề cá tuyết phía bắc ngoài khơi Newfoundland năm 1992, khiến hàng chục nghìn người mất việc; nhiều thập kỉ sau, số lượng cá tuyết vẫn thấp hơn rất nhiều so với trước đây.</p>
      <p><b>Thêm tác hại.</b> <b>Đánh bắt ngoài ý muốn</b>, tức cá không mong muốn, rùa, cá heo và chim biển mắc vào lưới, bị giết chết rồi ném trả lại. Lưới kéo đáy cào nạo môi trường sống dưới đáy biển. Khi các loài cá săn mồi lớn bị đánh bắt hết, các đội tàu chuyển sang các loài nhỏ hơn ở thấp hơn trong lưới thức ăn.</p>
      <p><b>Các biện pháp khắc phục</b> gồm hạn ngạch đánh bắt đặt dưới MSY, các khu bảo tồn biển cấm đánh bắt, và ngư cụ cho phép cá đánh bắt ngoài ý muốn thoát ra.</p>`,
    cam: { target: [ST.fish - 0.8, -0.3, 0], az: -6, el: 8, dist: 35 }, lit: 'catch', look: {}, scene: 'fish',
    fig: "Một nghề cá đang sụp đổ",
  },
  {
    kicker: '5.9', title: "Tác động của khai thác mỏ", sub: "lớp đất đá phủ, quặng nghèo hơn và nước thải axit",
    body: `
      <p class="lede">Khi các quặng dễ tiếp cận nhất đã được khai thác hết, việc khai thác chuyển sang các quặng nghèo hơn. Tiếp cận chúng cần nhiều năng lượng, nước và đào bới hơn, nên tạo ra nhiều chất thải và ô nhiễm hơn.</p>
      <p><b>Hàm lượng quặng.</b> Ở hàm lượng ${pct(M.ORE.gradeOld)} kim loại, cần ${M.rockPer(M.ORE.gradeOld)} tấn quặng để có một tấn kim loại; ở ${F(100 * M.ORE.grade, 1)}%, cần ${M.rockPer(M.ORE.grade)} tấn, gấp bốn lần lượng đá phải đào, nghiền và thải bỏ, chưa kể lớp đất đá phủ phía trên.</p>
      <p><b>Khai thác lộ thiên</b> loại bỏ một lượng lớn đất và đá, tức <b>lớp đất đá phủ</b>, để tiếp cận quặng bên dưới. Trong <b>khai thác theo dải</b>, phương pháp trong hình, mỗi lần đào một dải dài và lớp đất đá phủ của nó được đổ vào hố do dải trước để lại. Nó bóc đi thảm thực vật nên đất dễ bị xói mòn. <b>Phá đỉnh núi</b> là nổ mìn phá đỉnh núi để tiếp cận các vỉa than và đổ đá xuống các thung lũng bên dưới. Các mỏ <b>lộ thiên dạng hố</b> đào một hố ngày càng rộng ra.</p>
      <p><b>Khai thác hầm lò</b> tiếp cận quặng sâu qua giếng đứng và đường hầm. Nó làm xáo trộn ít đất hơn, nhưng đắt hơn và nguy hiểm hơn cho thợ mỏ: sập hầm, nổ khí methane, và bệnh phổi do bụi.</p>
      <p><b>Chất thải.</b> <b>Bã thải quặng</b> là đá nghiền còn lại sau khi chiết quặng; <b>xỉ</b> là phần còn lại sau khi nấu luyện. Mưa chảy qua đá lộ thiên và đất đá thải chứa khoáng chất sulfide tạo ra sulfuric acid, hòa tan kim loại: <b>nước thải mỏ axit</b> (màu đỏ) có thể làm suối quá chua và độc đối với sự sống.</p>
      <p><b>Hoàn thổ</b> phục hồi đất đã khai thác: các hố được lấp lại, đất được san lại, đất mặt được trả về và khu vực được trồng lại.</p>`,
    cam: { target: [ST.mine - 1.4, -0.4, 0], az: 18, el: 22, dist: 31 }, lit: 'ore', look: {}, scene: 'mine',
    fig: "Một mỏ khai thác theo dải",
  },
  {
    kicker: '5.10', title: "Tác động của đô thị hóa", sub: "nước, carbon và sự lan tỏa đô thị",
    body: `
      <p class="lede">Đô thị hóa thay đổi đất và các chu trình chạy qua nó: nó có thể làm cạn kiệt tài nguyên, làm xáo trộn chu trình nước, và thêm carbon vào khí quyển.</p>
      <p><b>Xâm nhập mặn.</b> Gần bờ biển, nước ngầm ngọt nổi trên nước biển đặc hơn. Vì nước biển là ${G.rhoS} g/cm³ và nước ngọt là ${G.rhoF}, nước ngọt đạt độ sâu dưới mực nước biển gấp ${Math.round(M.GH_RATIO)} lần chiều cao của mực nước ngầm phía trên (<i>h</i>, chiều cao mực nước ngầm; <i>d</i>, độ sâu của nước mặn):</p>
      <div class="eq">${tex(String.raw`d = \frac{${G.rhoF}}{${G.rhoS} - ${G.rhoF}}\,h = ${Math.round(M.GH_RATIO)}h`)}</div>
      <p><b>Hình vẽ.</b> Giếng của một thành phố lấy nước từ độ sâu ${G.wellDepth} m dưới mực nước biển. Khi mực nước ngầm tại giếng ở cao hơn mực nước biển ${F(wellTable(G.hHi), 1)} m, nước ngọt xuống sâu ${Math.round(M.iface(G.well, G.hHi))} m. Khi việc bơm hạ nó xuống ${F(wellTable(G.hLo), 1)} m, nước mặn dâng lên ${Math.round(M.iface(G.well, G.hLo))} m và giếng hút nó vào (màu đỏ). Mỗi mét mực nước ngầm hạ xuống cho nước mặn dâng lên ${Math.round(M.GH_RATIO)} m.</p>
      <p><b>Bề mặt không thấm nước</b>, những bề mặt nhân tạo như đường, tòa nhà, vỉa hè và bãi đỗ xe, không cho nước đến được đất. Ít mưa bổ sung nước ngầm hơn, và nhiều nước chảy tràn hơn, nhanh hơn, nên lũ dâng cao hơn (5.13).</p>
      <p><b>Carbon.</b> Qua việc đốt nhiên liệu hóa thạch và qua các bãi chôn lấp thải methane, đô thị hóa làm tăng CO<sub>2</sub> và các khí nhà kính khác trong khí quyển.</p>
      <p><b>Đô thị lan tỏa</b> là sự dịch chuyển dân cư từ các thành phố đông đúc sang các vùng ngoại ô mật độ thấp lan vào đất nông thôn. Nó thay thế đất nông nghiệp và môi trường sống, và việc đi làm xa bằng ô tô đốt nhiều nhiên liệu hơn.</p>`,
    cam: { target: [ST.urban + 0.6, 0.6, 0], az: -2, el: 4, dist: 31 }, lit: 'salt', look: {}, scene: 'urban',
    fig: "Xâm nhập mặn dưới một thành phố",
  },
  {
    kicker: '5.11', title: "Dấu chân sinh thái", sub: "đất và nước cần để duy trì một lối sống",
    body: `
      <p class="lede"><b>Dấu chân sinh thái</b> so sánh các tài nguyên mà một cá nhân hay một xã hội đòi hỏi, và chất thải nó tạo ra, với những gì môi trường có thể cung cấp.</p>
      <p>Nó được đo bằng diện tích đất và nước có năng suất sinh học cần thiết, theo <b>hecta toàn cầu</b> (hecta có năng suất trung bình của thế giới): đất trồng cho lương thực và sợi, đất chăn thả, rừng lấy gỗ, ngư trường, đất dưới các tòa nhà và đường sá, và diện tích rừng cần để hấp thụ CO<sub>2</sub> từ việc đốt nhiên liệu hóa thạch. <b>Sức tải sinh học</b> là diện tích thực sự sẵn có.</p>
      <p><b>Hình vẽ.</b> Dấu chân trung bình của thế giới khoảng ${FT.per} hecta toàn cầu trên mỗi người; sức tải sinh học khoảng ${FT.bio}. Vậy nhân loại dùng</p>
      <div class="eq">${tex(String.raw`\frac{${FT.per}}{${FT.bio}} = ${F(M.EARTHS, 2)}\ \text{Earths}`)}</div>
      <p>Phần chênh lệch được bù bằng cách làm cạn các trữ lượng: đánh bắt cá quá mức, chặt rừng nhanh hơn tốc độ tái sinh, và để CO<sub>2</sub> tích tụ trong không khí. Trên vòng tròn, sự tái tạo của năm hết vào ngày ${tex(String.raw`365 \times \frac{${FT.bio}}{${FT.per}} \approx ${M.OVERSHOOT_DAY}`)}, cuối tháng Bảy (Ngày Vượt Giới hạn Trái Đất; Global Footprint Network đặt nó vào ngày 1 tháng Tám năm 2024).</p>
      <p>Phần lớn nhất, khoảng ${pct(FT.carbon)}, là carbon. <b>Dấu chân carbon</b> chỉ tính phát thải khí nhà kính, theo tấn CO<sub>2</sub> tương đương. Dấu chân khác nhau rất nhiều: một người ở nước thu nhập cao thường có dấu chân gấp vài lần một người ở nước thu nhập thấp.</p>`,
    cam: { target: [ST.foot + 1.4, -0.2, 0], az: -4, el: 8, dist: 35 }, lit: 'year', look: {}, scene: 'foot',
    fig: "Dấu chân và sức tải sinh học",
  },
  {
    kicker: '5.12', title: "Giới thiệu về tính bền vững", sub: "dùng tài nguyên mà không làm cạn kiệt chúng",
    body: `
      <p class="lede"><b>Tính bền vững</b> nghĩa là con người sống trên Trái Đất và dùng tài nguyên của nó mà không làm cạn kiệt chúng đối với các thế hệ tương lai.</p>
      <p><b>Sản lượng bền vững</b> là lượng một tài nguyên tái tạo có thể lấy đi mà không làm giảm nguồn cung sẵn có: không nhiều hơn lượng tái sinh. Cá trong một hồ, gỗ trong một khu rừng, nước trong một tầng chứa nước đều là một trữ lượng, được lấp đầy bằng tái sinh hoặc bổ cập và bị rút bớt bởi những gì ta lấy đi.</p>
      <p><b>Hình vẽ</b> (giả định). Trữ lượng tái sinh ${Y.R} đơn vị mỗi năm (màu xanh lam). Sản lượng khai thác (màu đỏ) dao động giữa ${Y.R * (1 - Y.swing)} và ${Y.R * (1 + Y.swing)} mỗi năm. Khi sản lượng khai thác trên ${Y.R}, trữ lượng giảm, từ ${Y.L0} xuống ${Math.round(M.stock(Y.run / 2))}; khi nó dưới mức đó, trữ lượng đầy lại. Tính trung bình trên cả chu kì, sản lượng khai thác bằng lượng tái sinh, nên trữ lượng tồn tại lâu dài. Lấy nhiều hơn ${Y.R} mỗi năm thì nó giảm không ngừng.</p>
      <p>(Với một trữ lượng sống, bản thân sự tái sinh phụ thuộc vào kích thước của trữ lượng: sản lượng bền vững tối đa ở 5.8 là sản lượng khai thác lớn nhất mà một quần thể cá có thể bù lại.)</p>
      <p><b>Các chỉ thị môi trường</b> cho thấy chúng ta có đang đi trên con đường bền vững hay không:</p>
      <table class="data">
        <tr><th>chỉ thị</th><th>nó cho thấy điều gì</th></tr>
        <tr><td>đa dạng sinh học</td><td>đa dạng di truyền, loài và hệ sinh thái, và tốc độ tuyệt chủng</td></tr>
        <tr><td>sản xuất lương thực</td><td>đất, nước và thổ nhưỡng có thể tiếp tục nuôi một dân số ngày càng tăng hay không</td></tr>
        <tr><td>nhiệt độ và CO<sub>2</sub></td><td>nhiệt độ bề mặt trung bình toàn cầu và nồng độ CO<sub>2</sub> trong khí quyển</td></tr>
        <tr><td>dân số loài người</td><td>tài nguyên phải nuôi sống bao nhiêu người</td></tr>
        <tr><td>cạn kiệt tài nguyên</td><td>các trữ lượng như nhiên liệu hóa thạch, khoáng sản, rừng và tầng chứa nước bị dùng hết nhanh đến đâu</td></tr>
      </table>`,
    cam: { target: [ST.yield + 0.3, -0.6, 0], az: -4, el: 10, dist: 29 }, lit: 'harvest', look: {}, scene: 'yield',
    fig: "Một trữ lượng và các dòng chảy của nó",
  },
  {
    kicker: '5.13', title: "Các phương pháp giảm dòng chảy tràn đô thị", sub: "để mưa thấm vào ngay nơi rơi xuống",
    body: `
      <p class="lede">Lát nền một cảnh quan biến mưa vốn sẽ thấm xuống thành dòng chảy tràn. Nhiều nước đến suối hơn, nhanh hơn, mang theo dầu, kim loại, phân bón và rác, và ít nước bổ cập cho nước ngầm hơn.</p>
      <table class="data">
        <tr><th>mặt đất</th><th>bốc thoát hơi nước</th><th>dòng chảy tràn</th><th>thấm nông</th><th>thấm sâu</th></tr>
        ${M.COVER.map(c => `<tr><td>${c.name}</td><td>${c.et}%</td><td>${c.run}%</td><td>${c.shallow}%</td><td>${c.deep}%</td></tr>`).join('')}
      </table>
      <p>(Tỉ lệ điển hình của lượng mưa, theo Nhóm Công tác Liên cơ quan Phục hồi Dòng suối của Hoa Kỳ, 1998.) Từ lớp phủ tự nhiên đến một thành phố phần lớn được lát nền, dòng chảy tràn tăng từ ${M.COVER[0].run}% lên ${M.COVER[3].run}%, gấp ${F(M.COVER[3].run / M.COVER[0].run, 1)} lần, và lượng thấm giảm từ ${M.COVER[0].shallow + M.COVER[0].deep}% xuống ${M.COVER[3].shallow + M.COVER[3].deep}%. Trong hình, mỗi giọt là 5% lượng mưa.</p>
      <p><b>Tăng lượng thấm.</b></p>
      <ul>
        <li><b>Mặt lát thấm nước</b>, nhựa đường, bê tông hoặc gạch lát xốp cho nước đi qua xuống đất bên dưới.</li>
        <li><b>Trồng cây</b> và các thực vật khác, có rễ làm tơi đất và có lá chặn mưa và thoát hơi nước; vườn mưa và mái nhà xanh làm điều tương tự ở quy mô nhỏ.</li>
        <li><b>Nhiều phương tiện giao thông công cộng hơn</b>, nên cần ít đường và bãi đỗ xe hơn.</li>
        <li><b>Xây lên cao, không xây rộng ra</b>: các tòa nhà cao hơn chứa nhiều người hơn trên ít đất lát nền hơn.</li>
      </ul>`,
    cam: { target: [ST.runoff, -0.8, 0], az: 14, el: 16, dist: 35 }, lit: 'runoff', look: {}, scene: 'runoff',
    fig: "Mưa đi về đâu",
  },
  {
    kicker: '5.14', title: "Quản lý dịch hại tổng hợp", sub: "nhiều phương pháp, và hóa chất là biện pháp cuối cùng",
    body: `
      <p class="lede"><b>Quản lý dịch hại tổng hợp (IPM)</b> kết hợp các phương pháp để kiểm soát hiệu quả các loài dịch hại đồng thời giảm thiểu sự xáo trộn đối với môi trường.</p>
      <p><b>Các phương pháp.</b> <b>Kiểm soát sinh học</b>, thả các thiên địch, ký sinh trùng hoặc bệnh của loài dịch hại. <b>Trồng xen</b>, trồng hai hay nhiều loại cây cùng nhau để dịch hại tìm được ít vật chủ hơn và cây trồng thêm che chở cho thiên địch. <b>Luân canh</b>, đổi cây trồng mỗi vụ để những dịch hại phụ thuộc vào một loại cây chết dần. Và theo dõi: nông dân khảo sát đồng ruộng và chỉ hành động khi dịch hại đạt một <b>ngưỡng hành động</b>, mức mà thiệt hại sẽ tốn hơn chi phí kiểm soát. Thuốc trừ sâu được giữ làm biện pháp cuối cùng, dùng với lượng nhỏ, đúng mục tiêu.</p>
      <p><b>Hình vẽ</b> (giả định). Rệp sinh sôi trên một vụ mùa. Nếu để mặc, chúng sẽ đạt ${I.K} con trên mỗi cây (đường cong màu xám). Việc khảo sát phát hiện chúng ở ngưỡng ${I.thr} vào ngày ${Math.round(M.T_THR)}; bọ rùa (màu xanh lam) được thả ra, và rệp giảm xuống ${Math.round(M.aphids(I.days))} con trên mỗi cây vào ngày ${I.days}, mà không phải phun thuốc trừ sâu.</p>
      <p><b>Lợi ích.</b> IPM giảm các rủi ro mà thuốc trừ sâu gây ra cho động vật hoang dã, nguồn nước và sức khỏe con người, và nó làm chậm sự tiến hóa tính kháng thuốc (5.6), vì ít dịch hại tiếp xúc với bất kì hóa chất nào.</p>
      <p><b>Nhược điểm.</b> Nó có thể phức tạp và tốn kém: cần hiểu biết về từng loài dịch hại, thời gian đi khảo sát, và sự kiên nhẫn trong khi thiên địch làm việc.</p>`,
    cam: { target: [ST.ipm, -0.4, 0], az: -4, el: 6, dist: 32 }, lit: 'ladybugs', look: {}, scene: 'ipm',
    fig: "Rệp và thiên địch của chúng",
  },
  {
    kicker: '5.15', title: "Nông nghiệp bền vững", sub: "giữ đất và độ màu mỡ của nó",
    body: `
      <p class="lede">Nông nghiệp bền vững sản xuất lương thực mà không làm suy thoái đất, nước và đa dạng sinh học mà các vụ thu hoạch tương lai phụ thuộc vào. Nhiệm vụ đầu tiên của nó là <b>bảo tồn đất</b>: đất mặt hình thành qua nhiều thế kỉ và có thể mất chỉ sau vài trận bão.</p>
      <table class="data">
        <tr><th>phương pháp</th><th>cách nó giữ đất</th></tr>
        <tr><td>cày theo đường đồng mức</td><td>các hàng được cày ngang sườn dốc, theo đường đồng mức, nên mỗi luống giữ nước thay vì dẫn nó xuống dốc</td></tr>
        <tr><td>ruộng bậc thang</td><td>các bậc phẳng cắt vào sườn dốc: nước dừng lại ở mỗi bậc và thấm xuống</td></tr>
        <tr><td>rặng chắn gió</td><td>các hàng cây làm chậm gió thổi qua cánh đồng, nên ít đất bị gió thổi đi</td></tr>
        <tr><td>cây lâu năm</td><td>thực vật sống nhiều năm, nên rễ của chúng giữ đất và đất không bị cày mỗi vụ</td></tr>
        <tr><td>canh tác không cày xới</td><td>hạt được gieo xuyên qua tàn dư của năm ngoái, lớp này che phủ và bảo vệ mặt đất</td></tr>
        <tr><td>trồng theo dải</td><td>luân phiên một cây trồng theo hàng với một cây phủ đất mọc sát nhau để giữ những gì bị cuốn đi từ dải đất trống</td></tr>
      </table>
      <p><b>Hình vẽ.</b> Cùng một trận bão trên hai sườn dốc. Các hàng chạy thẳng xuống dốc biến mỗi luống thành một kênh dẫn, và đất (màu đỏ) bị cuốn xuống đáy; ruộng bậc thang giữ nước trên từng bậc.</p>
      <p><b>Độ màu mỡ của đất.</b> <b>Luân canh</b> thay phiên các loại cây để không một chất dinh dưỡng nào bị rút cạn năm này qua năm khác; cây họ đậu trong luân canh bổ sung nitrogen nhờ vi khuẩn nốt sần ở rễ. <b>Phân xanh</b> là cây phủ đất được cày vùi trở lại đất để thêm chất hữu cơ và chất dinh dưỡng. <b>Đá vôi</b> (calcium carbonate) trung hòa đất chua để cây trồng hấp thụ được chất dinh dưỡng.</p>
      <p><b>Chăn thả luân phiên</b> chuyển vật nuôi đều đặn giữa các đồng cỏ để không khu vực nào bị chăn thả quá mức (5.7).</p>`,
    cam: { target: [ST.terrace, -0.8, 0], az: 30, el: 22, dist: 26 }, lit: 'washoff', look: {}, scene: 'terrace',
    fig: "Ruộng bậc thang và các hàng xuống dốc",
  },
  {
    kicker: '5.16', title: "Nuôi trồng thủy sản", sub: "nuôi cá và động vật có vỏ trong các khu vực quây",
    body: `
      <p class="lede"><b>Nuôi trồng thủy sản</b> là việc nuôi cá, động vật có vỏ và thực vật thủy sinh trong ao, bể hoặc lồng lưới. Năm ${M.AQUA.year} nó cung cấp ${pct(M.AQUA.share)} động vật thủy sinh của thế giới, lần đầu tiên nhiều hơn đánh bắt tự nhiên (FAO, 2024).</p>
      <p><b>Vì sao nó mở rộng.</b> Nó rất hiệu quả trong việc sản xuất thực phẩm, chỉ cần diện tích mặt nước nhỏ, và dùng ít nhiên liệu so với các đội tàu đánh cá. Nó cũng có thể giảm áp lực lên các quần thể hoang dã bị đánh bắt quá mức.</p>
      <p><b>Các vấn đề của nó.</b></p>
      <ul>
        <li><b>Chất thải.</b> Thức ăn thừa, phân và thuốc chảy ra từ các lồng hở (màu đỏ), thêm chất dinh dưỡng có thể gây phú dưỡng; nước thải nuôi trồng thủy sản có thể làm ô nhiễm vùng nước xung quanh.</li>
        <li><b>Thoát ra ngoài.</b> Cá nuôi thoát ra có thể cạnh tranh hoặc giao phối với cá hoang dã, làm yếu các thích nghi của quần thể hoang dã.</li>
        <li><b>Dịch bệnh.</b> Cá nuôi ở mật độ cao mắc bệnh và ký sinh trùng thường xuyên hơn, và chúng có thể lây sang cá hoang dã bơi ngang qua (màu xanh lam).</li>
      </ul>
      <p>Các loài ăn thịt như cá hồi cũng được cho ăn bột cá làm từ cá đánh bắt tự nhiên. Các bể kín xử lí và tuần hoàn nước của chúng tránh được hầu hết các vấn đề này, với chi phí cao hơn.</p>`,
    cam: { target: [ST.aqua, -0.9, 0], az: 6, el: 22, dist: 29 }, lit: 'escapee', look: {}, scene: 'aqua',
    fig: "Một lồng lưới trong vịnh",
  },
  {
    kicker: '5.17', title: "Lâm nghiệp bền vững", sub: "khai thác rừng mà không đánh mất nó",
    body: `
      <p class="lede">Rừng có thể được khai thác bền vững: bằng cách lấy không nhiều gỗ hơn lượng mọc lại, và bằng cách bảo vệ đất, nước và động vật hoang dã phụ thuộc vào nó.</p>
      <p><b>Lâm nghiệp bền vững về sinh thái</b> giữ cho rừng còn đứng vững. Trong <b>chặt chọn</b>, chỉ một số cây, thường là cây trưởng thành, được loại bỏ, mỗi lần vài cây, nên tán rừng, rễ và môi trường sống vẫn còn. Các dải đệm gồm cây không chặt được để lại dọc theo suối.</p>
      <p><b>Hình vẽ</b> (giả định). Một khu rừng gồm ${M.STAND.n} cây ở nhiều độ tuổi. Mỗi cây bị chặt khi trưởng thành (màu đỏ) và một cây con được trồng thay thế; vì độ tuổi phân bố đều, mỗi lần chặt vài cây và rừng không bao giờ biến mất.</p>
      <p><b>Tái trồng rừng</b> trồng lại cây ở nơi rừng đã bị chặt hoặc cháy. Dùng và mua <b>sản phẩm gỗ tái chế</b> làm giảm nhu cầu về gỗ mới.</p>
      <p><b>Mầm bệnh và côn trùng</b> được kiểm soát bằng quản lý dịch hại tổng hợp (5.14) và bằng cách loại bỏ những cây bị ảnh hưởng trước khi đợt bùng phát lan rộng.</p>
      <p><b>Đốt có kiểm soát</b> đốt những đám cháy nhỏ trong điều kiện được kiểm soát để dọn lá khô, cành và bụi rậm tích tụ trên nền rừng. Với ít nhiên liệu hơn, các đám cháy tự nhiên ít thường xuyên hơn và ít nghiêm trọng hơn; nhiều khu rừng, và một số loài, phụ thuộc vào lửa để tự đổi mới.</p>`,
    cam: { target: [ST.forest, -0.4, 0], az: 10, el: 22, dist: 26 }, lit: 'select', look: {}, scene: 'forest',
    fig: "Chặt chọn",
  },
];

const n = s => M.cows(s.c);
const fishYr = s => Math.max(M.fishT(s.c), 0.05);
const ipmDay = s => Math.max(M.ipmT(s.c), 0.2);
const gh = s => M.ghHead(s.c);
const strip = s => M.stripAt(s.c);
export const PLATES = {
  // 5.1
  pasture: { text: `Một đồng cỏ chung: không ai sở hữu nó và bất kì người nào trong ${H.herders} người chăn nuôi cũng có thể cho gia súc gặm cỏ ở đó.`, facts: s => [["số bò hiện tại", `${n(s)}`]] },
  grass: { text: "Cỏ. Càng nhiều bò dùng chung, mỗi con càng được ít cỏ và cho ít sữa hơn; hình vẽ cỏ ngắn dần khi đàn bò lớn lên.", facts: s => [["sữa trên mỗi con bò", `${F(M.perCow(n(s)), 1)} L/day`]] },
  herd: { text: `Đến ${M.BEST} con bò, thêm một con vẫn làm tăng tổng lượng sữa của đồng cỏ.`, facts: s => [['cows', `${Math.min(n(s), M.BEST)}`]] },
  extra: { text: `Quá ${M.BEST} con bò: mỗi con có lợi cho người chăn nuôi thêm nó vào, nhưng làm những người khác mất nhiều sữa hơn lượng nó cho. Việc thêm bò chỉ ngừng có lời ở ${M.STOP}.`, facts: s => [["số bò thêm", `${Math.max(0, n(s) - M.BEST)}`], ["cho người chăn nuôi thêm một con", `${F(M.gainToHerder(n(s)), 1)} L/day`], ["cho cả đồng cỏ", `${F(M.changeToAll(n(s)), 1)} L/day`]] },
  herders: { text: "Năm người chăn nuôi, mỗi người tự quyết định. Không ai có thể ngăn người khác thêm một con bò.", facts: () => [['herders', `${H.herders}`]] },
  milk: { text: `Tổng lượng sữa theo số bò: n × ${H.v0}(1 − n/${H.max}). Nó đạt đỉnh ở ${M.BEST} con bò.`, facts: s => [['cows', `${n(s)}`], ["tổng lượng sữa", `${k(Math.round(M.total(n(s))))} L/day`]] },
  // 5.2
  hill: { text: "Một sườn đồi có rừng dốc xuống một con suối.", facts: () => [] },
  stream: { text: "Con suối bên dưới. Phù sa từ khu rừng bị chặt trắng làm nó đục, và không có bóng râm thì nước ấm lên.", facts: () => [] },
  forest: { text: "Rừng chưa bị chặt. Rễ giữ đất, lá và thảm mục làm giảm sức mưa, và tán rừng che bóng cho mặt đất.", facts: () => [['trees', `${M.N_TREES - M.N_CUT}`]] },
  cut: { text: "Khu rừng bị chặt trắng: mọi cây bị đốn cùng lúc. Chỉ còn gốc cây giữ đất cho đến khi cây mới lớn lên.", facts: s => [["số cây còn đứng", `${M.cutSize(M.clearAt(s.c)) > 0.5 ? M.N_CUT : 0} of ${M.N_CUT}`]] },
  rain: { text: "Mưa. Trên rừng, nó bị chặn lại và thấm xuống; trên đất trống, nó chảy tràn đi.", facts: () => [] },
  erosion: { text: "Đất bị cuốn khỏi khu vực bị phát quang, xuống suối.", facts: () => [] },
  // 5.3
  cereal: { text: "Năng suất ngũ cốc thế giới, tấn hạt trên mỗi hecta (xấp xỉ, FAO).", facts: s => { const yr = M.grYear(s.c); return [['year', `${Math.round(yr)}`], ['yield', `${F(M.yieldAt(yr), 2)} t/ha`]]; } },
  field: { text: "Một ruộng lúa mì: thân cây giữ nguyên và bông hạt được vẽ tỉ lệ theo năng suất.", facts: () => [] },
  heads: { text: "Hạt. Các giống năng suất cao dồn nhiều phần của mỗi cây vào hạt hơn, khi có đủ nước và phân bón.", facts: s => [['yield', `${F(M.yieldAt(M.grYear(s.c)), 2)} t/ha`]] },
  inputs: { text: "Năng suất cao đòi hỏi những gì: tưới tiêu, phân bón tổng hợp, thuốc trừ sâu, và máy móc chạy bằng nhiên liệu hóa thạch.", facts: () => [] },
  // 5.4
  groundwater: { text: "Nước ngầm dưới các cánh đồng. Nitrate bị rửa trôi làm ô nhiễm nó, và các giếng hút nó để uống.", facts: () => [] },
  ditch: { text: "Một mương thoát nước: dòng chảy tràn mang đất và chất dinh dưỡng từ cánh đồng đến suối.", facts: () => [] },
  tilled: { text: "Một cánh đồng cày xới: được cày, tơi và trống giữa các cây trồng, nên mưa làm bong đất của nó và cuốn đi.", facts: () => [] },
  notill: { text: "Một cánh đồng không cày xới: hạt được gieo xuyên qua tàn dư của năm ngoái, lớp này che chắn đất khỏi mưa và giữ nước.", facts: () => [] },
  rain2: { text: "Cùng một trận mưa trên cả hai cánh đồng.", facts: () => [] },
  soilloss: { text: "Đất mặt bị cuốn đi: nhiều nhất từ cánh đồng cày xới, ít từ cánh đồng có lớp phủ.", facts: () => [] },
  nitrate: { text: "Nitrogen trong phân bón. Cây trồng hấp thụ khoảng một nửa; nitrate, tan được và không bị đất giữ lại, rửa trôi xuống nước ngầm.", facts: () => [['applied', `${M.FERT.applied} kg/ha`], ["được hấp thụ", `${M.N_UPTAKE} kg/ha`], ["bị rửa trôi hoặc cuốn đi", `${M.N_LOST} kg/ha`]] },
  // 5.5
  ...Object.fromEntries(M.IRRIG.map(m => [m.key, { text: `Tưới ${m.name}: ${m.how}. Mỗi giọt hoặc đến được rễ (màu xanh lam) hoặc mất đi do bay hơi và chảy tràn (màu đỏ); thanh phía sau cho biết các tỉ phần.`, facts: () => [['lost', `about ${pct(m.lost)}`], [`để đưa ${k(NEED)} m³ đến rễ`, `${k(Math.round(NEED / (1 - m.lost)))} m³`]] }])),
  // 5.6
  crop: { text: "Một cánh đồng được phun cùng một loại thuốc trừ sâu mỗi thế hệ.", facts: s => [['generation', `${M.resAt(s.c).g}`]] },
  susceptible: { text: "Côn trùng không có tính trạng kháng. Thuốc phun giết gần hết chúng.", facts: () => [["sống sót sau một lần phun", pct(R.sS)]] },
  resistant: { text: "Côn trùng có tính trạng kháng di truyền. Hầu hết sống sót qua thuốc, sinh sản và truyền tính trạng đó đi.", facts: s => { const g = M.resAt(s.c).g; return [['generation', `${g}`], ["tỉ lệ kháng", `${F(100 * M.pGen(g), 1)}%`], ["sống sót sau một lần phun", pct(R.sR)]]; } },
  boom: { text: "Cần phun thuốc đi qua một lần mỗi thế hệ.", facts: () => [] },
  share: { text: "Tỉ lệ cá thể kháng trong quần thể, theo từng thế hệ.", facts: s => { const g = M.resAt(s.c).g; return [['now', `${F(100 * M.pGen(g), 1)}%`], ['next', `${F(100 * M.pGen(g + 1), 1)}%`]]; } },
  // 5.7
  shed: { text: "Một cơ sở chăn nuôi tập trung: động vật bị nhốt ở mật độ cao và cho ăn ngũ cốc và đậu tương.", facts: () => [['animals', `${M.CAFO.n}`]] },
  feed: { text: "Thức ăn ngũ cốc và đậu tương, trồng trên đất canh tác ở nơi khác và chở đến.", facts: () => [] },
  cafoherd: { text: "Đàn bị nhốt. Rẻ để nuôi trên mỗi con, nhưng phân của chúng chất đống ở một chỗ, và kháng sinh thường được cho dùng thường xuyên.", facts: () => [['animals', `${M.CAFO.n}`]] },
  lagoon: { text: "Một hồ chứa phân. Nếu nó rò rỉ hoặc tràn, nitrogen, phosphorus và vi khuẩn đến được nguồn nước.", facts: () => [] },
  stream2: { text: "Một con suối ở phía dưới dốc của cả hai hệ thống.", facts: () => [] },
  manure: { text: "Dòng chảy tràn phân từ CAFO: các chất dinh dưỡng gây phú dưỡng, và vi khuẩn.", facts: () => [] },
  pasture2: { text: "Một đồng cỏ: cần nhiều đất hơn hẳn cho cùng số động vật. Phân của chúng được rải khi rơi xuống và nuôi đất.", facts: () => [] },
  freerange: { text: "Cùng đàn đó được nuôi trên đồng cỏ, ăn cỏ hoặc thức ăn tự nhiên phần lớn cuộc đời.", facts: () => [['animals', `${M.CAFO.n}`]] },
  overgrazed: { text: "Một đồng cỏ bị chăn thả không nghỉ bởi nhiều động vật hơn mức cỏ có thể tái sinh.", facts: s => [["cỏ còn lại", pct(M.overGrass(frac(s.c / M.GRAZE.run)))]] },
  overherd: { text: "Đàn được giữ trên một đồng cỏ duy nhất, rồi bị dắt đi để nó phục hồi.", facts: () => [['animals', `${M.GRAZE.n}`]] },
  dust: { text: "Đất trống, bị giẫm nát bị gió thổi và nước cuốn đi. Ở các vùng khô hạn, đây là cách chăn thả quá mức dẫn đến sa mạc hóa.", facts: () => [] },
  paddocks: { text: "Bốn ô chăn thả lần lượt được gặm: mỗi ô được gặm trong một phần tư chu kì và nghỉ ba phần tư.", facts: s => { const u = frac(s.c / M.GRAZE.run); return [["đàn trong ô", `${M.padHerd(u) + 1}`], ["cỏ, ô thấp nhất", pct(Math.min(...[0, 1, 2, 3].map(j => M.padGrass(j, u))))]]; } },
  rotherd: { text: "Cùng số động vật, được chuyển đi trước khi chúng gặm trụi bất kì ô nào.", facts: () => [['animals', `${M.GRAZE.n}`]] },
  // 5.8
  stock: { text: `Trữ lượng cá, tính bằng nghìn tấn. Sự tái sinh của nó là ${FI.r}N(1 − N/${k(FI.K)}): nhanh nhất ở một nửa sức chứa của môi trường.`, facts: s => { const t = fishYr(s); return [['year', F(t, 1)], ['stock', `${Math.round(M.fishN(t))} nghìn tấn`], ['regrowth', `${Math.round(M.regrow(M.fishN(t)))} nghìn tấn/năm`]]; } },
  catch: { text: `Sản lượng đánh bắt: ${FI.H} nghìn tấn mỗi năm, vượt sản lượng bền vững tối đa, cho đến khi trữ lượng sụp đổ và việc đánh bắt bị dừng lại.`, facts: s => [['catch', `${M.fishCatch(fishYr(s))} nghìn tấn/năm`]] },
  msy: { text: "Sản lượng bền vững tối đa: sản lượng đánh bắt lớn nhất mà trữ lượng có thể bù lại mỗi năm.", facts: () => [['MSY', `${M.MSY} nghìn tấn/năm`], ["ở trữ lượng", `${FI.K / 2} nghìn tấn`]] },
  sea: { text: "Ngư trường. Mỗi con cá được vẽ đại diện cho 25 nghìn tấn trữ lượng.", facts: s => [['stock', `${Math.round(M.fishN(fishYr(s)))} nghìn tấn`]] },
  fleet: { text: "Đội tàu. Lưới kéo của nó cũng bắt phải các loài không mong muốn (đánh bắt ngoài ý muốn) và kéo lê trên đáy biển.", facts: s => [['fishing', fishYr(s) < M.BAN ? 'yes' : "không: lệnh cấm tạm thời"]] },
  // 5.9
  bedrock: { text: "Lớp đá dưới vỉa than, được để nguyên tại chỗ.", facts: () => [] },
  overburden: { text: "Lớp đất đá phủ: đất và đá phía trên vỉa than. Phần của mỗi dải được đổ vào hố của dải trước, rồi toàn bộ được lấp lại khi đất được hoàn thổ.", facts: s => [['strip', `${Math.min(strip(s).k + 1, M.STRIP.n)} of ${M.STRIP.n}`]] },
  ore: { text: `Vỉa quặng: ${F(100 * M.ORE.grade, 1)}% kim loại, nên phải khai thác ${M.rockPer(M.ORE.grade)} tấn quặng cho mỗi tấn kim loại.`, facts: () => [['grade', `${F(100 * M.ORE.grade, 1)}%`], ["quặng trên mỗi tấn kim loại", `${M.rockPer(M.ORE.grade)} t`]] },
  acid: { text: "Nước thải mỏ có tính acid: mưa thấm qua đá vỡ và đất đá thải chứa sulfide tạo thành sulfuric acid, mang kim loại vào dòng suối.", facts: () => [] },
  // 5.10
  sea2: { text: "Biển: nước mặn, đặc hơn nước ngọt.", facts: () => [['density', `${G.rhoS} g/cm³`]] },
  salt: { text: `Nước mặn trong tầng chứa nước, nằm dưới nước ngọt. Đỉnh của nó nằm dưới mực nước biển sâu gấp ${Math.round(M.GH_RATIO)} lần độ cao mực nước ngầm so với mực nước biển.`, facts: s => [["độ sâu tại giếng", `${Math.round(M.iface(G.well, gh(s)))} m`]] },
  fresh: { text: "Nước ngầm ngọt, một thấu kính nổi trên nước mặn, được bù lại bởi mưa thấm xuống.", facts: s => [["mực nước ngầm tại giếng", `${F(wellTable(gh(s)), 2)} m trên mực nước biển`]] },
  city: { text: "Thành phố: mái nhà và mặt đường đưa mưa ra biển dưới dạng dòng chảy tràn thay vì vào tầng chứa nước.", facts: () => [] },
  well: { text: `Một giếng của thành phố có lưới lọc ở độ sâu ${G.wellDepth} m dưới mực nước biển. Bơm làm hạ mực nước ngầm, và nước mặn dâng lên về phía nó.`, facts: s => [["nước được hút", M.wellSalty(gh(s)) ? 'salty' : 'fresh'], ["trở nên mặn khi mực nước ngầm xuống dưới", `${F(wellTable(M.H_SALT), 2)} m`]] },
  // 5.11
  footprint: { text: "Dấu chân sinh thái trung bình của thế giới: đất và nước sản xuất cần thiết để cung cấp cho một người và hấp thụ chất thải của họ.", facts: () => [['footprint', `${FT.per} gha mỗi người`]] },
  carbon: { text: "Phần carbon của dấu chân: rừng cần có để hấp thụ CO₂ từ nhiên liệu hóa thạch.", facts: () => [['share', pct(FT.carbon)], ['area', `${F(FT.per * FT.carbon, 1)} gha mỗi người`]] },
  biocap: { text: "Sức tải sinh học: đất và nước sản xuất thực sự có sẵn trên mỗi người.", facts: () => [['biocapacity', `${FT.bio} gha mỗi người`]] },
  earths: { text: "Dấu chân ÷ sức tải sinh học: cần bao nhiêu Trái Đất để tái tạo những gì con người dùng.", facts: () => [["Trái Đất", F(M.EARTHS, 2)]] },
  year: { text: "Một năm. Trái Đất tái tạo lượng tài nguyên của một năm vào khoảng ngày 211; phần còn lại của năm là rút dần trữ lượng.", facts: s => [['day', `${Math.floor(M.footDay(s.c)) + 1}`], ["vượt ngưỡng từ ngày", `${M.OVERSHOOT_DAY}`]] },
  // 5.12
  stock2: { text: "Một trữ lượng tái tạo: cá trong hồ, gỗ trong rừng, nước trong tầng chứa nước.", facts: s => [['stock', `${Math.round(M.stock(s.c))}`]] },
  regrowth: { text: "Phần mọc lại hoặc được bổ sung mỗi năm: sản lượng bền vững.", facts: () => [['regrowth', `${Y.R} một năm`]] },
  harvest: { text: "Sản lượng thu hoạch. Trên mức tái sinh, trữ lượng giảm; dưới mức đó, trữ lượng được bù đầy.", facts: s => [['harvest', `${Math.round(M.harvest(s.c))} một năm`], ['regrowth', `${Y.R} một năm`]] },
  // 5.13
  ...Object.fromEntries(M.COVER.flatMap((c, i) => {
    const plate = (key, nm, v, text) => [key, { text, facts: () => [[nm, `${v}%`]] }];
    return [
      [`cover${i}`, { text: `Mặt đất với ${c.name}. Trong lượng mưa rơi xuống đó, ${c.run}% chảy tràn.`, facts: () => [['evapotranspiration', `${c.et}%`], ['runoff', `${c.run}%`], ['infiltration', `${c.shallow + c.deep}%`]] }],
      plate(`et${i}`, 'evapotranspiration', c.et, "Nước trả về không khí qua bay hơi và qua thoát hơi nước từ thực vật."),
      plate(i === 3 ? 'runoff' : `run${i}`, 'runoff', c.run, "Dòng chảy tràn: nước chảy trên bề mặt tới cống và suối, mang theo chất ô nhiễm."),
      plate(`shallow${i}`, "thấm nông", c.shallow, "Nước thấm vào lớp đất trên, nơi rễ hút nó hoặc nó rỉ chậm ra suối."),
      plate(`deep${i}`, "thấm sâu", c.deep, "Nước thấm xuống để bổ sung nước ngầm."),
    ];
  })),
  // 5.14
  nocontrol: { text: `Rệp không có kiểm soát nào: chúng tăng cho đến khi cây không nuôi nổi nữa, ${I.K} con mỗi cây.`, facts: () => [["sức chứa của môi trường", `${I.K} mỗi cây`]] },
  threshold: { text: "Ngưỡng hành động: số lượng mà tại đó thiệt hại sẽ tốn hơn chi phí kiểm soát. Dưới ngưỡng, IPM để yên các loài gây hại.", facts: () => [['threshold', `${I.thr} mỗi cây`]] },
  ipmcurve: { text: "Rệp dưới IPM: được theo dõi cho đến khi đạt ngưỡng, rồi bị thiên địch kiểm soát.", facts: s => { const d = ipmDay(s); return [['day', `${Math.round(d)}`], ['aphids', `${Math.round(M.aphids(d))} mỗi cây`]]; } },
  plant: { text: "Một cây trồng, được khảo sát tìm loài gây hại. Mỗi chấm đỏ là 10 con rệp.", facts: s => [['aphids', `${Math.round(M.aphids(ipmDay(s)))} mỗi cây`]] },
  aphids: { text: "Rệp hút nhựa cây và lây các virus thực vật.", facts: s => [["mỗi cây", `${Math.round(M.aphids(ipmDay(s)))}`]] },
  ladybugs: { text: "Bọ rùa, thiên địch của rệp, được thả làm biện pháp kiểm soát sinh học khi đạt ngưỡng.", facts: s => [['released', ipmDay(s) >= M.T_THR ? `day ${Math.round(M.T_THR)}` : "chưa"]] },
  // 5.15
  terraces: { text: "Ruộng bậc thang: các bậc phẳng ngang sườn dốc. Mưa dừng lại ở mỗi bậc và thấm vào.", facts: () => [['steps', `${M.TERR.steps}`]] },
  downhill: { text: "Các hàng cày thẳng xuống dốc. Mỗi rãnh thành một kênh, và nước trong đó tăng tốc và cuốn theo đất.", facts: () => [] },
  washoff: { text: "Đất bị cuốn xuống các rãnh, chất đống ở chân dốc và đổ vào suối.", facts: () => [] },
  rain3: { text: "Cùng một trận bão trên cả hai sườn.", facts: () => [] },
  // 5.16
  bay: { text: "Một vịnh ven biển: nước chảy tự do vào và ra khỏi lồng.", facts: () => [] },
  pen: { text: "Một lồng lưới hở. Nước, chất thải và bệnh đi qua lưới.", facts: () => [] },
  farmed: { text: "Cá nuôi với mật độ cao: cho ăn hiệu quả, nhưng bệnh và ký sinh trùng dễ lây giữa chúng.", facts: () => [['drawn', `${M.AQUA.n}`]] },
  waste: { text: "Chất thải từ lồng: thức ăn thừa, phân và thuốc trôi theo dòng chảy.", facts: () => [] },
  escapee: { text: "Một con cá nuôi trốn thoát. Nó có thể tranh thức ăn và nơi đẻ trứng, lai với cá hoang, và mang bệnh sang chúng.", facts: () => [] },
  wild: { text: "Cá hoang của vịnh, bên ngoài lồng.", facts: () => [] },
  // 5.17
  floor: { text: "Nền rừng. Khi phần lớn cây còn đứng, đất vẫn được che phủ và giữ lại.", facts: () => [] },
  stand2: { text: "Một lâm phần nhiều tuổi. Mỗi cây bị chặt khi trưởng thành và được thay bằng một cây con.", facts: () => [['trees', `${M.STAND.n}`]] },
  select: { text: "Những cây được chọn để chặt: chỉ cây trưởng thành, mỗi lần một ít, để rừng không bao giờ bị phát quang.", facts: s => [["đánh dấu bây giờ", `${Array.from({ length: M.STAND.n }, (_, i) => M.treeAge(i, s.c)).filter(a => a >= M.STAND.cutAt).length}`]] },
  fuel: { text: "Lá chết, cành và bụi cây trên nền rừng: nhiên liệu cho đám cháy.", facts: s => [['fuel', pct(M.fuel(s.c))]] },
  burn: { text: "Đốt có kiểm soát: một đám cháy nhỏ đốt trong điều kiện được kiểm soát để dọn nhiên liệu trước khi cháy rừng tìm thấy nó.", facts: () => [] },
};
