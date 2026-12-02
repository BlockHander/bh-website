// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 21,000
const pct = x => `${Math.round(x * 100)}%`;
const hr = h => `${h % 12 === 0 ? 12 : Math.floor(h % 12)}${h % 1 ? ':30' : ''} ${h < 12 ? 'a.m.' : 'p.m.'}`;
const I = M.INV, R = M.RADON, A = M.ACID, N = M.NOISE;

export const PAGES = [
  {
    kicker: "Chương 7", title: "Ô nhiễm khí quyển", sub: "khói bụi quang hóa, nghịch nhiệt và mưa acid",
    body: `
      <p class="lede">Ô nhiễm không khí là bất kỳ chất nào có trong không khí ở mức đủ cao để gây hại cho con người, các sinh vật khác hoặc vật liệu. Phần lớn đến từ việc đốt nhiên liệu: than trong các nhà máy nhiệt điện, xăng và dầu diesel trong các phương tiện.</p>
      <p>Trong hình, một nhà máy nhiệt điện than và một chiếc ô tô thải ra các chất khí và hạt. Một số có hại ngay khi rời khỏi ống khói hoặc ống xả. Một số khác biến đổi trong không khí: ở cuối gió, dưới ánh sáng Mặt Trời và không khí ẩm, sulfur dioxide trở thành những giọt sulfuric acid và nitrogen dioxide góp phần tạo ra ozone (màu đỏ).</p>
      <p>Chương này theo dõi các chất ô nhiễm đó. Nó phân chúng thành sơ cấp và thứ cấp, cho thấy ánh sáng Mặt Trời tạo ra khói bụi quang hóa như thế nào, một lớp không khí ấm giữ nó lại ra sao, và các hạt cùng các chất ô nhiễm trong nhà như radon gây hại cho sức khỏe thế nào. Sau đó chương chuyển sang các thiết bị và đạo luật làm giảm khí thải, sang mưa acid và tiếng ồn.</p>`,
    cam: { target: [ST.stack + 1.2, 4.4, 0], az: 12, el: 10, dist: 54 }, lit: 'plant', look: {}, scene: 'stack',
    fig: "Các chất ô nhiễm từ một nhà máy và một chiếc ô tô",
  },
  {
    kicker: '7.1', title: "Giới thiệu về ô nhiễm không khí", sub: "chất ô nhiễm sơ cấp và thứ cấp, và Đạo luật Không khí Sạch",
    body: `
      <p class="lede"><b>Chất ô nhiễm sơ cấp</b> được thải trực tiếp vào không khí từ một nguồn tự nhiên hoặc do con người. <b>Chất ô nhiễm thứ cấp</b> hình thành khi các chất ô nhiễm sơ cấp phản ứng với nhau hoặc với các chất khác trong không khí, như nước, oxygen hoặc ánh sáng Mặt Trời.</p>
      <p><b>Đốt nhiên liệu hóa thạch.</b> Đốt than thải ra carbon dioxide, sulfur dioxide, các kim loại độc như thủy ngân và bụi hạt. Đốt bất kỳ nhiên liệu hóa thạch nào cũng thải ra các nitrogen oxide (NO<sub>x</sub>), carbon monoxide, hydrocarbon và vật chất dạng hạt. Sulfur dioxide đến từ sulfur trong nhiên liệu: trước hết là than, và dầu diesel.</p>
      <p>Các nitrogen oxide dẫn đến ozone và khói bụi quang hóa, và biến thành nitric acid trong khí quyển, gây ra mưa acid. Trong hình, NO<sub>2</sub> trở thành ozone (O<sub>3</sub>) và SO<sub>2</sub> trở thành sulfuric acid (H<sub>2</sub>SO<sub>4</sub>) ở cuối gió: cả hai đều là thứ cấp.</p>
      <table class="data">
        <tr><th>chất ô nhiễm</th><th>loại</th><th>nguồn chính</th></tr>
        <tr><td>CO<sub>2</sub>, CO</td><td>sơ cấp</td><td>đốt nhiên liệu hóa thạch và gỗ</td></tr>
        <tr><td>SO<sub>2</sub></td><td>sơ cấp</td><td>than, dầu diesel; núi lửa</td></tr>
        <tr><td>NO<sub>x</sub></td><td>sơ cấp</td><td>phương tiện giao thông, nhà máy nhiệt điện; sét</td></tr>
        <tr><td>bụi hạt</td><td>sơ cấp</td><td>đốt cháy, bụi; cháy rừng</td></tr>
        <tr><td>O<sub>3</sub> gần mặt đất</td><td>thứ cấp</td><td>NO<sub>x</sub> và VOC dưới ánh sáng Mặt Trời</td></tr>
        <tr><td>H<sub>2</sub>SO<sub>4</sub>, HNO<sub>3</sub></td><td>thứ cấp</td><td>SO<sub>2</sub> và NO<sub>x</sub> với nước và oxygen</td></tr>
      </table>
      <p><b>Đạo luật Không khí Sạch</b> (${M.CAA_YEAR}) cho phép Cơ quan Bảo vệ Môi trường (EPA) đặt ra các tiêu chuẩn chất lượng không khí cho sáu <b>chất ô nhiễm tiêu chuẩn</b>: ${M.CRITERIA.join(', ')}. Theo đạo luật này, EPA đã loại bỏ dần chì khỏi xăng, và lượng chì trong không khí Hoa Kỳ giảm khoảng ${pct(M.LEAD_DROP)} từ năm 1980 đến năm 2023.</p>`,
    cam: { target: [ST.stack + 1.4, 4.6, 0], az: -6, el: 8, dist: 50 }, lit: 'sulf', look: {}, scene: 'stack',
    fig: "Chất ô nhiễm sơ cấp và thứ cấp",
  },
  {
    kicker: '7.2', title: "Khói bụi quang hóa", sub: "nitrogen oxide, VOC và ánh sáng Mặt Trời tạo ra ozone",
    body: `
      <p class="lede"><b>Khói bụi quang hóa</b> hình thành khi các nitrogen oxide và hợp chất hữu cơ dễ bay hơi phản ứng trong nhiệt và ánh sáng Mặt Trời. Sản phẩm chính của nó là ozone gần mặt đất, cùng các chất kích ứng khác như peroxyacyl nitrate (PAN).</p>
      <p><b>Hợp chất hữu cơ dễ bay hơi</b> (VOC) là các hợp chất carbon bay hơi ở nhiệt độ phòng: xăng, formaldehyde, dung môi sơn. Cây cối là một nguồn tự nhiên.</p>
      <p><b>Các phản ứng.</b> Ánh sáng Mặt Trời (bước sóng dưới khoảng ${M.WAVE.NO2} nm) tách nitrogen dioxide, và nguyên tử oxygen tự do kết hợp với một phân tử O<sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`\mathrm{NO_2} \xrightarrow{\text{sunlight}} \mathrm{NO + O} \qquad \mathrm{O + O_2 \rightarrow O_3}`)}</div>
      <p>Riêng điều đó tạo ra ít ozone, vì NO phá hủy nó nhanh bằng tốc độ nó hình thành (làn trên):</p>
      <div class="eq">${tex(String.raw`\mathrm{NO + O_3 \rightarrow NO_2 + O_2}`)}</div>
      <p>Khi có VOC, ánh sáng Mặt Trời tạo ra các gốc VOC (RO<sub>2</sub>) biến NO trở lại thành NO<sub>2</sub> mà không dùng ozone (làn dưới). Giờ đây mỗi vòng của chu trình để lại một phân tử ozone, và ozone tích tụ.</p>
      <div class="eq">${tex(String.raw`\mathrm{RO_2 + NO \rightarrow RO + NO_2}`)}</div>
      <p><b>Ở đâu và khi nào.</b> Khói bụi nặng nhất ở các thành phố, nơi có nhiều phương tiện, vào những ngày nóng, nắng, lặng gió. Nó gây ra các vấn đề hô hấp, làm bệnh hen nặng thêm, gây kích ứng mắt, và làm hỏng lá cây, giảm năng suất cây trồng. Nó được giảm bằng cách cắt giảm khí thải nitrogen oxide và VOC.</p>
      <p>Ozone ở cao trong tầng bình lưu che chắn sự sống khỏi tia tử ngoại (Chủ đề 9). Gần mặt đất cũng phân tử đó lại là một chất ô nhiễm.</p>`,
    cam: { target: [ST.smog - 0.6, 0.4, 0], az: 0, el: 6, dist: 34 }, lit: 'laneB', look: {}, scene: 'smog',
    fig: "Ozone được tạo ra và bị phá hủy",
  },
  {
    kicker: '7.2', title: "Một ngày đầy khói bụi", sub: "NO vào buổi sáng, ozone vào buổi chiều",
    body: `
      <p class="lede">Vào một ngày nắng ở thành phố, các chất ô nhiễm của khói bụi quang hóa đạt đỉnh lần lượt nối tiếp nhau.</p>
      <p>Đồ thị là một ngày hè giả định với hình dạng điển hình. <b>Nitric oxide</b> (NO) từ ống xả đạt đỉnh vào giờ cao điểm buổi sáng, khoảng ${hr(M.PEAK.NO)}. Khi nó phản ứng với oxygen trong không khí, <b>nitrogen dioxide</b> đạt đỉnh sau đó vài giờ, khoảng ${hr(M.PEAK.NO2)}. <b>Ozone</b> tích tụ khi ánh sáng Mặt Trời mạnh lên và NO<sub>2</sub> tích lũy, và đạt đỉnh vào giữa buổi chiều, khoảng ${hr(M.PEAK.O3)}, ở đây là ${M.O3_PEAK} ppb, vượt tiêu chuẩn ${M.O3_STD} ppb của EPA.</p>
      <p>Sau khi Mặt Trời lặn không còn ozone nào được tạo ra nữa, và NO buổi tối phá hủy phần còn lại (NO + O<sub>3</sub> → NO<sub>2</sub> + O<sub>2</sub>), nên ozone giảm qua đêm.</p>
      <p>Mức ozone vào mùa hè cao hơn mùa đông, vì có nhiều ánh sáng Mặt Trời và nhiệt hơn để thúc đẩy các phản ứng.</p>`,
    cam: { target: [ST.day, 0.2, 0], az: 0, el: 4, dist: 36 }, lit: 'dO3', look: {}, scene: 'day',
    fig: "Khói bụi trong một ngày",
  },
  {
    kicker: '7.3', title: "Nghịch nhiệt", sub: "không khí ấm nằm trên không khí lạnh giữ lại ô nhiễm",
    body: `
      <p class="lede">Thông thường không khí lạnh dần theo độ cao, trung bình khoảng ${I.lapse} °C trên mỗi kilômét. Không khí được làm ấm ở mặt đất bốc lên, mang chất ô nhiễm lên cao và phân tán chúng ra.</p>
      <p>Trong <b>nghịch nhiệt</b>, gradient đó bị đảo ngược gần mặt đất: không khí ở bề mặt lạnh hơn không khí phía trên. Không khí lạnh đặc hơn không khí ấm, nên không thể bốc lên xuyên qua lớp ấm, lớp này đóng vai trò như một cái nắp. Khói bụi và bụi hạt bị giữ lại gần mặt đất, nơi con người hít thở chúng.</p>
      <p>Trong mặt cắt giả định của hình, nghịch nhiệt mạnh nhất khi mặt đất ở ${F(M.T_SURF, 0)} °C và không khí ở độ cao ${I.top} m là ${F(M.T_TOP)} °C: ấm hơn ở phía trên. Khói bốc lên không cao hơn đỉnh của lớp nghịch nhiệt. Khi nghịch nhiệt yếu đi, mặt cắt nghiêng trở lại và khói bốc lên tự do.</p>
      <p><b>Nguyên nhân.</b> Vào những đêm trời quang, lặng gió, mặt đất mất nhiệt nhanh và làm lạnh lớp không khí tiếp xúc với nó. Không khí lạnh cũng chảy xuống các thung lũng. Các thành phố trong thung lũng hoặc lòng chảo được núi bao quanh, như Los Angeles, Mexico City và Salt Lake City, thường xuyên có nghịch nhiệt. Ánh sáng Mặt Trời làm nóng mặt đất, hoặc gió, làm tan chúng.</p>
      <p><b>Tác động.</b> Ô nhiễm bị giữ lại gây ra các vấn đề hô hấp. Ở London vào tháng 12 năm ${M.LONDON.year}, một lớp nghịch nhiệt đã giữ khói than trên thành phố trong ${M.LONDON.days} ngày, và khoảng ${k(M.LONDON.deaths)} người đã chết.</p>`,
    cam: { target: [ST.inv - 1.0, -0.2, 0], az: 4, el: 6, dist: 50 }, lit: 'warm', look: {}, scene: 'inv',
    fig: "Một lớp nghịch nhiệt",
  },
  {
    kicker: '7.4', title: "CO₂ khí quyển và bụi hạt", sub: "nguồn tự nhiên, PM₁₀ và PM₂.₅, và sương mù khô",
    body: `
      <p class="lede">Carbon dioxide và các hạt đi vào không khí cả một cách tự nhiên lẫn từ hoạt động của con người.</p>
      <p><b>Carbon dioxide</b> đến từ tự nhiên qua hô hấp tế bào, sự phân giải và các vụ núi lửa phun trào; con người thêm vào bằng cách đốt nhiên liệu hóa thạch và rừng. Tại Mauna Loa nó đạt trung bình ${M.CO2PPM.now} ppm vào ${M.CO2PPM.year}, so với khoảng ${M.CO2PPM.pre} ppm trước Cách mạng Công nghiệp.</p>
      <p><b>Vật chất dạng hạt</b> (PM) là các hạt rắn hoặc lỏng lơ lửng trong không khí. Các nguồn tự nhiên gồm bụi, muối biển, phấn hoa, tro núi lửa và khói cháy rừng; các nguồn do con người gồm đốt than, dầu diesel và gỗ, xây dựng và nông nghiệp.</p>
      <p>Các hạt được nhóm theo đường kính. <b>PM<sub>10</sub></b> có đường kính ${M.PM.pm10} µm hoặc nhỏ hơn và mắc lại ở mũi, họng và đường hô hấp trên. <b>PM<sub>2.5</sub></b> có đường kính ${M.PM.pm25} µm hoặc nhỏ hơn và đi sâu vào phổi, thậm chí vào máu, gây bệnh hô hấp và tim mạch.</p>
      <p>Hình vẽ chúng theo tỉ lệ bên cạnh một sợi tóc người, rộng khoảng ${M.PM.hair} µm. Tiết diện sợi tóc có diện tích gấp ${M.HAIR_PM25} lần diện tích của một hạt PM<sub>2.5</sub>, và một hạt PM<sub>10</sub> có thể tích gấp ${M.PM10_PM25_VOL} lần một hạt PM<sub>2.5</sub>.</p>
      <p><b>Sương mù khô.</b> Các hạt hấp thụ và tán xạ ánh sáng Mặt Trời, nên không khí đầy hạt trông mờ đục và tầm nhìn giảm. Ánh sáng đến mặt đất và các cây trên đó cũng ít đi.</p>`,
    cam: { target: [ST.pm + 0.6, 0.5, 0], az: 0, el: 6, dist: 40 }, lit: 'pm25', look: {}, scene: 'pm',
    fig: "Các hạt theo tỉ lệ, và sương mù khô",
  },
  {
    kicker: '7.5', title: "Các chất ô nhiễm không khí trong nhà", sub: "radon, carbon monoxide, VOC, chì và amiăng",
    body: `
      <p class="lede">Không khí trong nhà có thể ô nhiễm hơn không khí ngoài trời: con người dành phần lớn thời gian ở bên trong, và các chất ô nhiễm tích tụ ở nơi không khí không được trao đổi.</p>
      <p><b>Các nguồn tự nhiên</b> gồm radon, nấm mốc và bụi. <b>Các nguồn nhân tạo</b> gồm vật liệu cách nhiệt (amiăng trong các tòa nhà cũ), VOC như formaldehyde từ đồ nội thất, ván ốp, thảm và keo dán, và chì từ sơn cũ (bị cấm trong nhà ở Hoa Kỳ vào ${M.LEAD_PAINT}) và đường ống cũ.</p>
      <p><b>Carbon monoxide</b> từ bếp, lò sưởi và việc đốt trong nhà là một <b>chất gây ngạt</b>: nó gắn với hemoglobin chặt hơn oxygen, nên máu mang ít oxygen hơn. Nó không màu, không mùi; một thiết bị dò sẽ cảnh báo.</p>
      <p>Ở các nước đang phát triển, nhiều hộ gia đình nấu ăn và sưởi bằng gỗ, than củi, phân khô hoặc than đá trong nhà với thông gió kém, làm không khí đầy carbon monoxide và bụi hạt. WHO ước tính rằng ô nhiễm không khí hộ gia đình này đã gây ra khoảng ${M.WHO_HH.deaths} triệu ca tử vong mỗi năm vào ${M.WHO_HH.year}.</p>
      <p><b>Radon-222</b> là một khí phóng xạ sinh ra khi uranium phân rã trong một số loại đá và đất. Nó di chuyển lên qua đất và vào nhà qua các vết nứt ở móng và tường và các khe hở quanh đường ống, hoặc hòa tan trong nước giếng. Hít phải nó gây ung thư phổi: radon là nguyên nhân hàng đầu thứ hai gây ung thư phổi ở Hoa Kỳ sau hút thuốc, khoảng ${k(R.deaths)} ca tử vong mỗi năm. EPA khuyến nghị sửa chữa ngôi nhà ở mức ${R.action} pCi/L trở lên; mức trung bình trong nhà là ${R.indoor} pCi/L.</p>
      <p>Trong hình, radon tích tụ trong một tầng hầm đến mức giả định ${R.high} pCi/L, gấp ${R.high / R.action} lần ngưỡng hành động. Sau đó một quạt hút khí đất từ dưới nền ra và thải nó lên trên mái nhà, và mức giảm xuống ${R.low} pCi/L. Trám các vết nứt và thông gió cũng có ích.</p>`,
    cam: { target: [ST.radon + 0.3, -0.4, 0], az: 14, el: 6, dist: 40 }, lit: 'radon', look: {}, scene: 'radon',
    fig: "Radon trong một tầng hầm",
  },
  {
    kicker: '7.6', title: "Giảm các chất ô nhiễm không khí", sub: "các đạo luật, bảo tồn, nhiên liệu sạch hơn và bộ chuyển đổi xúc tác",
    body: `
      <p class="lede">Ô nhiễm không khí được giảm bằng quy định (giới hạn và tiêu chuẩn khí thải), bằng tiết kiệm (dùng ít nhiên liệu hơn), bằng nhiên liệu thay thế, và bằng các thiết bị làm sạch khí thải trước khi nó rời khỏi ống xả hoặc ống khói.</p>
      <p><b>Quy định.</b> Đạo luật Không khí Sạch đặt ra các tiêu chuẩn cho các chất ô nhiễm tiêu chuẩn. Các sửa đổi năm ${M.CAA_1990} của nó đã đặt trần cho khí thải sulfur dioxide từ các nhà máy nhiệt điện và cho phép chúng mua bán hạn ngạch (cap and trade). <b>Tiết kiệm</b>: giao thông công cộng, đi chung xe, phương tiện và tòa nhà tiết kiệm năng lượng. <b>Nhiên liệu thay thế</b>: khí tự nhiên, nhiên liệu ít sulfur, điện tái tạo.</p>
      <p>Một <b>vòi thu hồi hơi</b> trên cột bơm xăng thu giữ hơi, tức VOC, thoát ra từ bình xăng của ô tô khi đang đổ xăng.</p>
      <p>Một <b>bộ chuyển đổi xúc tác</b> nằm trong ống xả của phương tiện. Platinum, palladium và rhodium phủ lên một khối gốm tổ ong có bề mặt rất lớn. Trên đó, carbon monoxide, nitrogen oxide và hydrocarbon chưa cháy biến thành carbon dioxide, nitrogen, oxygen và nước:</p>
      <table class="data">
        <tr><th>chất ô nhiễm vào</th><th>phản ứng trên chất xúc tác</th></tr>
        <tr><td>carbon monoxide</td><td>${M.CAT_EQ[0]}</td></tr>
        <tr><td>nitric oxide</td><td>${M.CAT_EQ[1]}</td></tr>
        <tr><td>một hydrocarbon (ở đây là methane)</td><td>${M.CAT_EQ[2]}</td></tr>
      </table>
      <p>Chất xúc tác làm tăng tốc các phản ứng mà không bị tiêu hao. Chì phủ lên và làm hỏng nó, nên các xe Hoa Kỳ được chế tạo có bộ chuyển đổi xúc tác từ ${M.UNLEADED} cần dùng xăng không chì.</p>`,
    cam: { target: [ST.cat, 0.4, 0], az: 14, el: 12, dist: 42 }, lit: 'honey', look: {}, scene: 'cat',
    fig: "Một bộ chuyển đổi xúc tác",
  },
  {
    kicker: '7.6', title: "Làm sạch ống khói", sub: "bộ lọc bụi tĩnh điện và thiết bị lọc khí",
    body: `
      <p class="lede">Các nhà máy nhiệt điện đốt than làm sạch khí thải của chúng qua nhiều giai đoạn trước khi nó rời khỏi ống khói.</p>
      <p>Một <b>bộ lọc bụi tĩnh điện</b> loại bỏ vật chất dạng hạt bằng điện tích. Các dây tích điện cho các hạt trong khí; các tấm mang điện tích trái dấu hút chúng. Các tấm thỉnh thoảng được gõ rung, và tro rơi vào một phễu chứa. Bộ lọc bụi tĩnh điện loại bỏ ${pct(M.ESP.eff)} hoặc hơn lượng bụi hạt, nhưng không loại bỏ các chất khí.</p>
      <p>Một <b>thiết bị lọc khí</b> (scrubber) loại bỏ bụi hạt hoặc chất khí khỏi dòng khí thải. Trong một <b>thiết bị lọc ướt</b>, một dòng phun huyền phù đá vôi hấp thụ sulfur dioxide:</p>
      <div class="eq">${tex(String.raw`\mathrm{CaCO_3 + SO_2 \rightarrow CaSO_3 + CO_2}`)}</div>
      <p>Calcium sulfite bị oxi hóa thành thạch cao, có thể bán để làm tấm ốp tường. Các thiết bị lọc ướt dùng đá vôi giữ lại ${pct(M.ESP.scrub)} hoặc hơn lượng SO<sub>2</sub>; trong hình, ${M.ESP.gas - 1} phân tử trong mỗi ${M.ESP.gas} bị giữ lại. Một <b>thiết bị lọc khô</b> thay vào đó phun bột vôi hoặc đá vôi khô.</p>
      <p>Sulfur cũng có thể được giảm trước khi đốt, bằng cách chọn than ít sulfur hoặc rửa than. Nitrogen oxide được giảm bằng cách đốt nhiên liệu ở nhiệt độ thấp hơn.</p>
      <p>Không thiết bị nào trong số này loại bỏ carbon dioxide: CO<sub>2</sub> là sản phẩm chính của việc đốt carbon, không phải tạp chất.</p>`,
    cam: { target: [ST.esp - 0.6, 0.4, 0], az: 14, el: 8, dist: 36 }, lit: 'plates', look: {}, scene: 'esp',
    fig: "Một bộ lọc bụi tĩnh điện và một thiết bị lọc khí",
  },
  {
    kicker: '7.7', title: "Mưa acid", sub: "các sulfur oxide và nitrogen oxide rơi trở lại dưới dạng acid",
    body: `
      <p class="lede">Mưa acid và lắng đọng acid đến từ các nitrogen oxide và sulfur oxide trong khí quyển, từ các nguồn do con người và tự nhiên.</p>
      <p>Các nitrogen oxide đến từ phương tiện cơ giới và nhà máy nhiệt điện đốt than; sulfur dioxide chủ yếu từ nhà máy nhiệt điện đốt than. Núi lửa và sét thêm một phần. Trong không khí chúng phản ứng với nước và oxygen tạo thành sulfuric acid (H<sub>2</sub>SO<sub>4</sub>) và nitric acid (HNO<sub>3</sub>), rơi xuống dưới dạng mưa, tuyết và sương mù, hoặc lắng xuống dưới dạng hạt khô. Ống khói cao và gió mang chúng đi xa, nên lắng đọng acid chủ yếu ảnh hưởng đến những nơi ở cuối gió của các nhà máy nhiệt điện đốt than.</p>
      <p><b>Acid đến mức nào.</b> Mưa sạch hơi có tính acid, khoảng pH ${A.clean}, vì CO<sub>2</sub> hòa tan tạo thành carbonic acid. Mưa dưới pH ${A.clean} là mưa acid. pH là thang logarit: mưa ở pH ${A.rain} có nồng độ ion hydrogen gấp 10<sup>${F(A.clean - A.rain)}</sup>, khoảng ${Math.round(M.H_RATIO)}, lần mưa sạch.</p>
      <p><b>Tác động.</b> Lắng đọng acid làm đất và hồ bị acid hóa. Nó rửa trôi calcium và magnesium khỏi đất, và giải phóng nhôm gây hại cho mang cá và rễ cây. Nhiều loài không thể sống trong các hồ bị acid hóa: ở pH ${A.eggs}, hầu hết trứng cá không thể nở. Acid còn ăn mòn các tòa nhà, tượng (đặc biệt là đá vôi và đá cẩm thạch) và kim loại.</p>
      <p><b>Đá nền có vai trò quan trọng.</b> Đá vôi (calcium carbonate) trung hòa acid, nên các hồ nằm trên nó vẫn gần trung tính:</p>
      <div class="eq">${tex(String.raw`\mathrm{CaCO_3 + 2H^+ \rightarrow Ca^{2+} + CO_2 + H_2O}`)}</div>
      <p>Các hồ nằm trên đá granite không có chất đệm như vậy. Trong cơn bão giả định của hình, hồ đá vôi đi từ pH ${F(A.limeA)} xuống ${F(A.limeA - A.dropA)}, trong khi hồ đá granite giảm từ ${F(A.graniteB)} xuống ${F(A.graniteB - A.dropB)} và mất hết cá. Thiết bị lọc khí, nhiên liệu ít sulfur và mức trần ${M.CAA_1990} đối với SO<sub>2</sub> làm giảm mưa acid; thêm vôi vào hồ chỉ xử lý triệu chứng.</p>`,
    cam: { target: [ST.acid, 3.2, 0], az: 6, el: 10, dist: 56 }, lit: 'rain', look: {}, scene: 'acid',
    fig: "Mưa acid trên hai hồ",
  },
  {
    kicker: '7.8', title: "Ô nhiễm tiếng ồn", sub: "decibel, thính giác và động vật hoang dã",
    body: `
      <p class="lede"><b>Ô nhiễm tiếng ồn</b> là âm thanh ở mức đủ cao để gây stress sinh lí và mất thính lực.</p>
      <p><b>Nguồn.</b> Ở các thành phố: giao thông vận tải (xe cộ, máy bay, tàu hỏa), xây dựng, và hoạt động sinh hoạt và công nghiệp.</p>
      <p><b>Decibel.</b> Mức âm được đo bằng decibel (dB) theo thang logarit: cứ tăng 10 dB là cường độ âm gấp mười lần, và tăng khoảng 3 dB là gấp đôi. NIOSH khuyến nghị không quá ${N.limit} dBA tính trung bình trong ${N.hours} giờ, và giảm một nửa thời gian cho mỗi ${N.ex} dB vượt trên đó.</p>
      <div class="eq">${tex(String.raw`t_{\text{safe}} = \frac{${N.hours}\ \text{h}}{2^{(L - ${N.limit})/${N.ex}}}`)}</div>
      <p><b>Khoảng cách.</b> Âm thanh từ một nguồn nhỏ lan ra trên một mặt cầu ngày càng lớn, nên mức của nó giảm khoảng ${F(M.PER_DOUBLE, 0)} dB mỗi khi khoảng cách tăng gấp đôi. Trong hình, một máy khoan đập có ${N.L0} dB ở ${N.r0} m (giả định): chỉ an toàn trong ${Math.round(M.safeHours(N.L0) * 60)} phút mỗi ngày. Nó giảm xuống ${N.limit} dB ở ${F(M.R_LIMIT)} m và xuống ${F(M.level(N.rMax), 0)} dB ở ${N.rMax} m.</p>
      <p><b>Tác động lên động vật hoang dã.</b> Tiếng ồn gây stress cho động vật, che lấp những âm thanh chúng dùng để giao tiếp hoặc săn mồi (tiếng hót của chim, định vị bằng tiếng vang của dơi, tiếng gọi của cá voi), làm tổn thương thính giác, và có thể thay đổi tuyến di cư. Hàng rào chắn dọc đường cao tốc, động cơ êm hơn và quy hoạch phân vùng làm giảm nó.</p>`,
    cam: { target: [ST.noise, 3.0, 0], az: 8, el: 12, dist: 44 }, lit: 'rings', look: {}, scene: 'noise',
    fig: "Mức âm và khoảng cách",
  },
];

const Rlvl = s => M.radonLevel(s.c), ph = x => x.toFixed(1);
export const PLATES = {
  plant: { text: "Đốt than thải ra CO₂, sulfur dioxide, nitrogen oxide, bụi hạt và các kim loại độc như thủy ngân.", facts: () => [['from', "đốt than"]] },
  car: { text: "Đốt xăng hoặc dầu diesel thải ra nitrogen oxide, carbon monoxide, hydrocarbon và bụi hạt.", facts: () => [['from', "đốt nhiên liệu"]] },
  sun1: { text: "Ánh sáng Mặt Trời thúc đẩy các phản ứng biến NO₂ thành ozone ở phía cuối gió: ozone là chất ô nhiễm thứ cấp.", facts: () => [] },
  co2: { text: "Carbon dioxide: sản phẩm chính của việc đốt bất kỳ nhiên liệu carbon nào. Là chất ô nhiễm sơ cấp và là khí nhà kính.", facts: () => [['kind', 'primary']] },
  so2: { text: "Sulfur dioxide, từ lưu huỳnh trong than và dầu diesel. Ở phía cuối gió nó bị oxy hóa thành sulfuric acid.", facts: () => [['kind', 'primary'], ['becomes', 'H₂SO₄']] },
  no2: { text: "Nitrogen oxides, từ nitrogen trong không khí kết hợp với oxygen ở nhiệt độ đốt cháy. Dưới ánh sáng Mặt Trời chúng dẫn tới ozone.", facts: () => [['kind', 'primary'], ['becomes', "O₃, HNO₃"]] },
  co: { text: "Carbon monoxide, từ sự cháy không hoàn toàn. Nó vẫn là carbon monoxide: một chất ô nhiễm sơ cấp.", facts: () => [['kind', 'primary']] },
  pm: { text: "Bụi hạt: muội than, tro và các giọt được thải trực tiếp.", facts: () => [['kind', 'primary']] },
  sulf: { text: "Các giọt sulfuric acid: SO₂ bị oxy hóa trong không khí ẩm. Không bao giờ được thải ra như vậy, nên là chất ô nhiễm thứ cấp.", facts: () => [['kind', 'secondary'], ['from', "SO₂ + O₂ + H₂O"]] },
  o3: { text: "Ozone gần mặt đất: tạo ra từ NO₂, oxygen và ánh sáng Mặt Trời. Là chất ô nhiễm thứ cấp.", facts: () => [['kind', 'secondary'], ['from', "NOₓ, VOC, ánh sáng Mặt Trời"]] },
  light: { text: `Ánh sáng Mặt Trời dưới khoảng ${M.WAVE.NO2} nm có đủ năng lượng để tách NO₂ thành NO và một nguyên tử oxygen.`, facts: () => [] },
  voc: { text: "Một gốc tự do tạo từ hợp chất hữu cơ dễ bay hơi. Nó trao một nguyên tử oxygen cho NO, tạo NO₂ mà không tiêu hao ozone.", facts: () => [['reaction', "RO₂ + NO → RO + NO₂"]] },
  laneA: { text: "Không có VOC: NO₂ tách ra, nguyên tử O tạo ozone, và NO lại phá hủy ozone. Chu trình trở về điểm đầu mà không thu thêm ozone.", facts: () => [["ozone thực", '0']] },
  laneB: { text: "Có VOC: gốc tự do, chứ không phải ozone, biến NO trở lại thành NO₂, nên mỗi vòng chu trình để lại một phân tử ozone.", facts: () => [["ozone thực", "+1 mỗi chu trình"]] },
  dNO: { text: "Nitric oxide từ khí thải xe cộ: cao nhất vào giờ cao điểm buổi sáng.", facts: s => { const h = M.dayHour(s.c); return [['hour', F(h)], ['NO', `${Math.round(M.NO(h))} ppb`]]; } },
  dNO2: { text: "Nitrogen dioxide, tạo ra khi NO phản ứng với oxygen: đạt đỉnh vài giờ sau NO.", facts: s => { const h = M.dayHour(s.c); return [['hour', F(h)], ['NO₂', `${Math.round(M.NO2c(h))} ppb`]]; } },
  dO3: { text: "Ozone: tạo ra từ NO₂ dưới ánh sáng Mặt Trời, nó đạt đỉnh vào giữa buổi chiều và giảm sau khi trời tối.", facts: s => { const h = M.dayHour(s.c); return [['hour', F(h)], ['O₃', `${Math.round(M.O3(h))} ppb`], ['peak', `${M.O3_PEAK} ppb`]]; } },
  dStd: { text: `Tiêu chuẩn ozone của EPA: ${M.O3_STD} ppb tính trung bình trong 8 giờ.`, facts: () => [['standard', `${M.O3_STD} ppb`]] },
  dSun: { text: "Ánh sáng Mặt Trời thúc đẩy sự hình thành ozone, nên ozone tăng suốt ban ngày và giảm sau khi Mặt Trời lặn.", facts: () => [] },
  normal: { text: `Mặt cắt bình thường: không khí lạnh đi khoảng ${I.lapse} °C cho mỗi kilômét độ cao.`, facts: () => [['ground', `${I.T0} °C`], [`${I.zMax} m`, `${F(M.temp(I.zMax, 0))} °C`]] },
  profile: { text: "Nhiệt độ hiện tại. Ở đoạn đường nghiêng sang phải khi độ cao tăng, không khí ấm dần lên trên: đó là nghịch nhiệt.", facts: s => { const q = M.invK(s.c); return [['ground', `${F(M.temp(0, q))} °C`], [`${I.top} m`, `${F(M.temp(I.top, q))} °C`]]; } },
  valley: { text: "Một thị trấn trong thung lũng: các ngọn đồi ngăn không khí lạnh thoát đi, nên nghịch nhiệt thường xảy ra.", facts: () => [] },
  warm: { text: "Lớp ấm nằm trên không khí lạnh hơn: một cái nắp mà không khí lạnh, đặc hơn bên dưới không thể trồi lên qua.", facts: () => [['top', `${I.top} m`]] },
  cool: { text: "Không khí lạnh, đặc ở mặt đất, bị mặt đất làm lạnh vào một đêm quang đãng, lặng gió.", facts: () => [] },
  smoke: { text: "Khói chỉ bốc lên khi nó ấm hơn không khí xung quanh; dưới cái nắp, nó lan sang hai bên và ở lại.", facts: s => [['ceiling', `${Math.round(M.ceiling(M.invK(s.c)))} m`]] },
  hair: { text: "Một sợi tóc người, vẽ cùng tỉ lệ với các hạt.", facts: () => [['diameter', `${M.PM.hair} µm`]] },
  pm10: { text: "PM₁₀: các hạt hít vào được đến 10 µm, như bụi và phấn hoa. Chúng mắc lại ở mũi, họng và đường hô hấp trên.", facts: () => [['diameter', `≤ ${M.PM.pm10} µm`]] },
  pm25: { text: "PM₂.₅: các hạt mịn đến 2.5 µm, chủ yếu từ sự đốt cháy. Chúng đi tới những phần sâu nhất của phổi.", facts: () => [['diameter', `≤ ${M.PM.pm25} µm`], ["diện tích sợi tóc trên con số này", `${M.HAIR_PM25}`]] },
  haze: { text: "Các hạt lơ lửng trong không khí (không theo tỉ lệ). Chúng hấp thụ và tán xạ ánh sáng, mà ta thấy như sương mù khói bụi.", facts: () => [] },
  beam: { text: "Ánh sáng Mặt Trời. Một tia gặp hạt sẽ bị tán xạ đi theo hướng mới.", facts: () => [] },
  rock: { text: "Granite và một số đá phiến chứa vết uranium, mà sự phân rã của nó tạo ra radium rồi radon.", facts: () => [["chu kì bán rã của radon", `${R.half} days`]] },
  soil: { text: "Radon là chất khí, nên nó di chuyển lên qua các lỗ rỗng trong đất.", facts: () => [] },
  house: { text: "Áp suất không khí trong một ngôi nhà thường thấp hơn một chút so với trong đất, nên khí đất bị hút vào.", facts: () => [] },
  crack: { text: "Các vết nứt ở nền và tường, và các khe hở quanh ống, để radon vào tầng hầm.", facts: () => [] },
  stove: { text: "Carbon monoxide từ sự cháy không hoàn toàn trong bếp, lò và lò sưởi: một chất gây ngạt.", facts: () => [] },
  sofa: { text: "Formaldehyde và các VOC khác bay hơi từ keo, gỗ ép, vải bọc và thảm.", facts: () => [] },
  paint: { text: "Chì trong sơn và ống cũ gây hại hệ thần kinh, đặc biệt ở trẻ em.", facts: () => [["bị cấm trong nhà ở Hoa Kỳ", `${M.LEAD_PAINT}`]] },
  insul: { text: "Sợi asbestos từ vật liệu cách nhiệt và gạch cũ gây bệnh bụi phổi amiăng và ung thư phổi khi hít vào.", facts: () => [] },
  fan: { text: "Giảm áp dưới nền: một ống và quạt hút khí đất từ dưới nền và xả lên trên mái.", facts: s => [['fan', M.fanOn(s.c) ? 'on' : 'off']] },
  radon: { text: "Radon-222: không màu, không mùi và có tính phóng xạ. Khi hít vào, sự phân rã của nó làm tổn thương mô phổi.", facts: s => [['basement', `${F(Rlvl(s))} pCi/L`], ["ngưỡng hành động", `${R.action} pCi/L`]] },
  conv: { text: "Bộ chuyển đổi xúc tác: một vỏ thép bao quanh chất xúc tác, giữa động cơ và ống xả.", facts: () => [] },
  honey: { text: "Một tổ ong gốm phủ platinum, palladium và rhodium. Nhiều kênh của nó cho khí thải một bề mặt rất lớn để phản ứng.", facts: () => [['catalysts', "Pt, Pd, Rh"]] },
  catIn: { text: "Từ động cơ: carbon monoxide, nitric oxide và các hydrocarbon chưa cháy.", facts: () => [] },
  catOut: { text: "Ra ống xả: carbon dioxide, nitrogen, oxygen và hơi nước.", facts: () => [] },
  esp: { text: "Bộ lọc tĩnh điện: các dây tích điện cho các hạt, và các tấm mang điện trái dấu thu chúng.", facts: () => [["bụi hạt được loại bỏ", `≥ ${pct(M.ESP.eff)}`]] },
  plates: { text: "Các tấm thu hút các hạt đã tích điện. Gõ rung làm lớp tro rơi xuống phễu.", facts: () => [] },
  dust: { text: "Tro bay: các hạt trong khí thải ống khói từ việc đốt than.", facts: () => [] },
  scrubber: { text: "Tháp rửa ướt: khí bốc lên qua một màn phun bùn đá vôi, hấp thụ SO₂.", facts: () => [['reaction', "CaCO₃ + SO₂ → CaSO₃ + CO₂"]] },
  spray: { text: "Các giọt nước với bột đá vôi (calcium carbonate).", facts: () => [] },
  so2s: { text: "Sulfur dioxide từ lưu huỳnh trong than. Phần lớn được giữ lại; một ít lọt qua.", facts: () => [['captured', `≥ ${pct(M.ESP.scrub)}`]] },
  stackE: { text: "Ống khói thải ra phần còn lại: chủ yếu là CO₂, hơi nước và nitrogen.", facts: () => [] },
  plantA: { text: "Một nhà máy điện chạy than: nguồn chính của SO₂ và nguồn lớn của NOₓ.", facts: () => [] },
  cloud: { text: "Trong mây, SO₂ và NO₂ phản ứng với nước và oxygen tạo thành sulfuric acid và nitric acid.", facts: () => [] },
  rain: { text: "Mưa acid: dưới pH 5.6, pH của nước mưa ở trạng thái cân bằng với CO₂.", facts: () => [['rain', `pH ${A.rain}`], ["[H⁺] so với mưa sạch", `khoảng ${Math.round(M.H_RATIO)}×`]] },
  lakeA: { text: "Một hồ trên nền đá vôi: calcium carbonate hòa tan trung hòa acid.", facts: s => [['pH', ph(M.lakeA(s.c))]] },
  lakeB: { text: "Một hồ trên nền granite: ít khả năng đệm, nên acid làm hạ pH của nó.", facts: s => [['pH', ph(M.lakeB(s.c))]] },
  lime: { text: "Nền đá vôi: calcium carbonate, phản ứng với acid và trung hòa nó.", facts: () => [] },
  granite: { text: "Nền granite: phong hóa chậm và hầu như không giải phóng carbonate để đệm acid.", facts: () => [] },
  fishA: { text: "Cá trong hồ đá vôi: nước giữ gần mức trung tính.", facts: s => [['pH', ph(M.lakeA(s.c))]] },
  fishB: { text: "Cá trong hồ granite: khi pH giảm, các loài mất dần, và dưới khoảng pH 5 phần lớn trứng cá không nở được.", facts: s => [['pH', ph(M.lakeB(s.c))], ["cá còn lại", `${M.FISH.filter(l => M.lakeB(s.c) > l).length} of ${M.FISH.length}`]] },
  source: { text: `Một nguồn ồn lớn: ${N.L0} dB ở ${N.r0} m trong ví dụ này.`, facts: () => [["mức phơi nhiễm an toàn", `${Math.round(M.safeHours(N.L0) * 60)} min`]] },
  rings: { text: "Các mặt sóng lan ra từ nguồn. Cùng năng lượng âm thanh phủ diện tích lớn hơn khi đi xa, nên càng xa càng nhỏ tiếng.", facts: () => [["mỗi lần gấp đôi", `−${F(M.PER_DOUBLE)} dB`]] },
  nline: { text: "Mức âm theo khoảng cách, với khoảng cách gấp đôi ở mỗi bước: một đường thẳng giảm khoảng 6 dB mỗi bước.", facts: s => { const r = 2 ** M.noiseLog2(s.c); return [['distance', `${F(r)} m`], ['level', `${F(M.level(r))} dB`]]; } },
  limit: { text: `Giới hạn khuyến nghị của NIOSH: ${N.limit} dBA trong ${N.hours} giờ. Bên trong vùng đỏ, mức âm vượt quá giới hạn đó.`, facts: () => [["đạt được ở", `${F(M.R_LIMIT)} m`]] },
  ear: { text: "Một người nghe đi ra xa nguồn.", facts: s => { const L = M.level(2 ** M.noiseLog2(s.c)); return [['level', `${F(L)} dB`], ["an toàn trong", L > N.limit ? `${F(M.safeHours(L))} h` : `${N.hours} giờ trở lên`]]; } },
  bird: { text: "Một con chim hót: tiếng ồn giao thông và máy móc che lấp tiếng hót của nó, nên bạn tình và đối thủ nghe kém hơn.", facts: () => [['distance', `${N.bird} m`], ["tiếng ồn ở đó", `${F(M.level(N.bird), 0)} dB`]] },
};
