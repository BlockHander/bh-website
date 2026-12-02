// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, LIVE } from './world.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const H2O = "H<sub>2</sub>O";
const capRows = M.CAP.radii.map(r => [r, M.capHeight(r)]);
const tEnd = M.HEAT.tEnd, TwEnd = M.temp(M.HEAT.cWater, tEnd), TeEnd = M.temp(M.HEAT.cEthanol, tEnd);
const qHeat = M.HEAT.P * tEnd;                                   // J delivered to each liquid
const maltose = M.polymerMass(2), hexa = M.polymerMass(M.POLY.n);
const fatG = M.STORE / M.ENERGY.fat, carbG = M.STORE / M.ENERGY.carb;
const CH = M.CHARGAFF;
const HB = M.HELIX.seq;
const elRow = el => M.CLASSES.map(C => `<td>${C.els.includes(el) ? (el === 'P' && C.key === 'lipid' ? '✓*' : '✓') : ''}</td>`).join('');

export const PAGES = [
  {
    kicker: "Chương 1", title: "Hóa học của sự sống", sub: "những phân tử giúp nó vận hành",
    body: `
      <p class="lede">Một sinh vật sống được cấu tạo từ vài loại nguyên tử, sắp xếp thành vài loại phân tử lớn, tất cả đều nằm trong nước.</p>
      <p>Hình này là nước lỏng. Mỗi phân tử gồm một oxygen (màu đỏ) và hai hydrogen (màu trắng). Các đường nối màu xanh dương là <b>liên kết hydrogen</b>: lực hút yếu giữa hydrogen của phân tử này và oxygen của phân tử kế bên. Chúng liên tục hình thành và đứt gãy khi các phân tử chuyển động.</p>
      <p>Những liên kết này giải thích vì sao nước dính vào nhau và dính vào các bề mặt, và vì sao nước khó thay đổi nhiệt độ.</p>
      <p>Chương này bắt đầu với nước, rồi đến các nguyên tố của sự sống, sau đó là các phản ứng nối những phân tử nhỏ thành phân tử lớn. Chương kết thúc với bốn nhóm đại phân tử sinh học: <b>carbohydrate</b>, <b>lipid</b>, <b>nucleic acid</b> và <b>protein</b>. Ở mỗi nhóm, thứ tự và hình dạng của các thành phần quyết định chức năng của phân tử.</p>`,
    cam: { target: [ST.water, 0, 0], az: 14, el: 10, dist: 24 }, lit: null, look: {}, scene: 'water',
    fig: "Nước lỏng",
  },
  {
    kicker: '1.1', title: "Nước là phân tử phân cực", sub: "và liên kết hydrogen giữ chúng lại với nhau",
    body: `
      <p class="lede">Oxygen kéo các electron dùng chung mạnh hơn hydrogen. Sự chia sẻ không đều đó làm nước phân cực, và tính phân cực tạo ra liên kết hydrogen.</p>
      <p>Mỗi liên kết O–H trong nước là một <b>liên kết cộng hóa trị</b>: các nguyên tử dùng chung một cặp electron. Oxygen có <b>độ âm điện</b> lớn hơn (${M.EN.O} theo thang Pauling, so với ${M.EN.H} của hydrogen), nên các electron dùng chung ở gần oxygen hơn. Liên kết này là <b>liên kết cộng hóa trị phân cực</b>.</p>
      <p>Kết quả là <b>điện tích âm riêng phần</b> (δ−) trên oxygen và <b>điện tích dương riêng phần</b> (δ+) trên mỗi hydrogen. Phân tử có dạng gấp khúc, góc ${M.WATER.HOH}°, nên các điện tích không triệt tiêu: nước là <b>phân tử phân cực</b>.</p>
      <p><b>Liên kết hydrogen</b> là lực hút giữa một hydrogen mang δ+ và một nguyên tử mang δ− (oxygen hoặc nitrogen) của phân tử khác, hoặc của một phần khác trong cùng một phân tử lớn. Nó yếu hơn nhiều so với liên kết cộng hóa trị. Mỗi phân tử nước có thể tạo liên kết hydrogen với tối đa bốn phân tử lân cận; trong chất lỏng, các liên kết chỉ tồn tại trong một phần nhỏ của nanosecond rồi lại hình thành.</p>
      <table class="data">
        <tr><th></th>${M.HYDRIDES.map(h => `<td>${h.f}</td>`).join('')}</tr>
        <tr><th>khối lượng mol (g/mol)</th>${M.HYDRIDES.map(h => `<td>${h.M}</td>`).join('')}</tr>
        <tr><th>nhiệt độ sôi (°C)</th>${M.HYDRIDES.map(h => `<td>${f1(h.bp)}</td>`).join('')}</tr>
      </table>
      <p>Các phân tử có kích thước tương đương nhưng nhiệt độ sôi rất khác nhau. Nước sôi ở nhiệt độ cao hơn methane ${f1(M.HYDRIDES[0].bp - M.HYDRIDES[3].bp)} °C vì khi sôi phải phá vỡ các liên kết hydrogen của nó. Liên kết hydrogen cũng giữ hai mạch của DNA với nhau và giúp protein cuộn gấp.</p>`,
    cam: { target: [ST.water, 0, 0], az: -8, el: 6, dist: 21 }, lit: 'hbonds', look: {}, scene: 'water',
    fig: "Liên kết hydrogen hình thành và đứt gãy",
  },
  {
    kicker: '1.1', title: "Lực cố kết và lực bám dính", sub: "nước kéo nước và kéo cả các bề mặt",
    body: `
      <p class="lede">Các liên kết hydrogen giữa những phân tử nước lân cận tạo cho nước lực cố kết, lực bám dính và sức căng bề mặt.</p>
      <p><b>Lực cố kết</b> là nước dính vào nước: liên kết hydrogen giữ các phân tử lại với nhau. <b>Lực bám dính</b> là nước dính vào một bề mặt phân cực hoặc mang điện khác, như thủy tinh hay thành tế bào thực vật. <b>Sức căng bề mặt</b> là lực cố kết tại bề mặt: lớp phân tử trên cùng bị kéo vào trong và sang hai bên, nên bề mặt hoạt động như một màng căng. Nhờ vậy nhện nước đứng được trên mặt nước.</p>
      <p>Trong hình, ba ống thủy tinh đặt trong nước. Lực bám dính kéo nước lên theo thành thủy tinh, làm bề mặt cong lại (<b>mặt khum</b>); lực cố kết kéo phần nước còn lại đi lên theo. Ống càng hẹp thì mỗi gram nước có càng nhiều thành ống, và nước dâng càng cao:</p>
      <table class="data">
        <tr><th>bán kính ống (mm)</th>${capRows.map(([r]) => `<td>${r}</td>`).join('')}</tr>
        <tr><th>độ cao nước dâng (mm)</th>${capRows.map(([, h]) => `<td>${f1(h)}</td>`).join('')}</tr>
      </table>
      <p>Giảm bán kính một nửa thì độ cao tăng gấp đôi. Hiện tượng nước dâng này gọi là <b>hiện tượng mao dẫn</b>.</p>
      <p><b>Trong cây.</b> Nước bốc hơi từ lá, và cột nước trong mạch gỗ bị kéo lên theo. Cột nước được giữ liền nhau nhờ lực cố kết và bám vào thành mạch gỗ nhờ lực bám dính, nên cây có thể đưa nước lên cao hàng chục mét mà không cần bơm.</p>`,
    cam: { target: [ST.cap, 0.5, 0], az: 10, el: 8, dist: 27 }, lit: 'columns', look: {}, scene: 'cap',
    fig: "Nước dâng lên trong ba ống mao dẫn",
  },
  {
    kicker: '1.1', title: "Nước giữ nhiệt", sub: "nhiệt dung riêng cao, nhiệt hóa hơi cao",
    body: `
      <p class="lede">Nhiệt phải phá vỡ các liên kết hydrogen trước khi làm các phân tử nước chuyển động nhanh hơn. Vì vậy nước nóng lên chậm và chỉ bay hơi khi mang đi rất nhiều nhiệt.</p>
      <p><b>Nhiệt dung riêng</b> là năng lượng cần để làm 1 g một chất nóng thêm 1 °C. Nhiệt dung riêng của nước là ${M.HEAT.cWater} J/(g·°C), cao đối với một chất lỏng. Trong hình, các bộ đun ${M.HEAT.P} W giống nhau hoạt động trong ${tEnd} s dưới ${M.HEAT.m} g nước và ${M.HEAT.m} g ethanol, mỗi chất ban đầu ở ${M.HEAT.T0} °C:</p>
      <table class="data">
        <tr><th></th><th>nhiệt dung riêng (J/(g·°C))</th><th>sau ${tEnd} s (°C)</th></tr>
        <tr><td>nước</td><td>${M.HEAT.cWater}</td><td>${f1(TwEnd)}</td></tr>
        <tr><td>ethanol</td><td>${M.HEAT.cEthanol}</td><td>${f1(TeEnd)}</td></tr>
      </table>
      <p><b>Ví dụ có lời giải.</b> Mỗi chất lỏng nhận được ${M.HEAT.P} W × ${tEnd} s = ${qHeat} J. Với nước, Δ<i>T</i> = <i>q</i>/(<i>mc</i>) = ${qHeat}/(${M.HEAT.m} × ${M.HEAT.cWater}) = ${f1(TwEnd - M.HEAT.T0)} °C. Cùng nhiệt lượng đó làm ethanol nóng thêm ${f1(TeEnd - M.HEAT.T0)} °C.</p>
      <p>Nhiệt dung riêng cao giúp một sinh vật, một cái hồ hay một vùng bờ biển giữ nhiệt độ ổn định trong khi không khí xung quanh dao động: đây là một phần của việc duy trì <b>cân bằng nội môi</b>.</p>
      <p><b>Nhiệt hóa hơi</b> là năng lượng cần để làm bay hơi 1 g chất lỏng. Nhiệt hóa hơi của nước là ${M.VAP.water37} kJ/g ở nhiệt độ cơ thể (của ethanol là ${M.VAP.ethanol} kJ/g). Các phân tử thoát ra mang theo lượng nhiệt đó: đây là <b>làm mát bằng bay hơi</b>. Nếu một người nặng ${M.BODY.mass} kg làm bay hơi ${M.BODY.sweat} g mồ hôi, lượng nhiệt mang đi là ${M.BODY.sweat} × ${M.VAP.water37} = ${Math.round(M.sweatHeat)} kJ, đủ để làm cơ thể lạnh đi khoảng ${f1(M.sweatCool)} °C.</p>`,
    cam: { target: [ST.heat - 0.2, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'heatWater', look: {}, scene: 'heat',
    fig: "Cùng một nhiệt lượng, hai chất lỏng",
  },
  {
    kicker: '1.2', title: "Các nguyên tố của sự sống", sub: "các nguyên tử từ môi trường, được tạo thành các phân tử mới",
    body: `
      <p class="lede">Sinh vật tạo ra các phân tử của mình từ những nguyên tử mà nó hấp thụ. Carbon, hydrogen và oxygen chiếm phần lớn mọi phân tử sinh học; nitrogen, phosphorus và sulfur có trong một số nhóm chất mà không có trong những nhóm khác.</p>
      <table class="data">
        <tr><th></th>${M.CLASSES.map(C => `<th>${C.name.toLowerCase()}</th>`).join('')}</tr>
        ${M.ELEMS.map(el => `<tr><td>${el}</td>${elRow(el)}</tr>`).join('')}
      </table>
      <p>* Phosphorus có trong <b>phospholipid</b>, các lipid của màng (phần đầu thường cũng mang nitrogen); chất béo và steroid chỉ gồm C, H và O.</p>
      <ul>
        <li><b>Nitrogen</b> có trong protein (mọi amino acid đều có nhóm amine) và trong nucleic acid (mọi base).</li>
        <li><b>Phosphorus</b> có trong nucleic acid (gốc phosphate của mọi nucleotide) và phospholipid. Protein và carbohydrate không có.</li>
        <li><b>Sulfur</b> có trong protein (ở nhóm R của hai amino acid) nhưng không có trong nucleic acid.</li>
      </ul>
      <p>Sự khác biệt đó là một công cụ. Chất đánh dấu sulfur phóng xạ gắn nhãn cho protein của tế bào mà không gắn nhãn cho DNA; phosphorus phóng xạ gắn nhãn cho DNA và RNA mà không gắn nhãn cho protein.</p>
      <p>Các nguyên tử đến từ môi trường: thực vật lấy carbon từ CO<sub>2</sub>, hydrogen và oxygen từ nước, còn nitrogen, phosphorus và sulfur từ các ion trong đất. Động vật hấp thụ chúng qua thức ăn. Tính theo khối lượng, cơ thể người là ${M.BODY_PCT.slice(0, 4).map(([e, p]) => `${p}% ${e}`).join(', ')}.</p>`,
    cam: { target: [ST.elem, 0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'build', look: {}, scene: 'elem',
    fig: "Các nguyên tố của từng nhóm chất",
  },
  {
    kicker: '1.3', title: "Tạo và phân giải polymer", sub: "phản ứng loại nước và thủy phân",
    body: `
      <p class="lede">Các phân tử sinh học lớn là <b>polymer</b>: những chuỗi gồm các tiểu đơn vị nhỏ, gọi là <b>monomer</b>, nối với nhau bằng liên kết cộng hóa trị. Mỗi liên kết được tạo ra bằng cách loại một phân tử nước và bị phá vỡ khi thêm một phân tử nước vào.</p>
      <p><b>Phản ứng loại nước.</b> Một nhóm hydroxyl (–OH) được lấy khỏi một monomer và một hydrogen được lấy khỏi monomer kia. Hai monomer liên kết cộng hóa trị với nhau, còn OH và H rời đi cùng nhau thành một ${H2O}. Nối nhiều monomer theo cách này gọi là <b>trùng hợp</b>.</p>
      <p><b>Thủy phân</b> (“tách bằng nước”) là quá trình ngược lại. Nước được thêm vào liên kết giữa hai monomer: H gắn vào một monomer, OH gắn vào monomer kia, và liên kết cộng hóa trị bị phá vỡ. Tiêu hóa là thủy phân.</p>
      <p>Hình chạy cùng một đoạn phim theo chiều xuôi (nước thoát ra) và chiều ngược (nước đi vào). Một chuỗi gồm <i>n</i> monomer có <i>n</i> − 1 liên kết, nên khi hình thành nó đã thải ra <i>n</i> − 1 phân tử nước, và cần nhận <i>n</i> − 1 phân tử nước để bị tách ra.</p>
      <p><b>Ví dụ có lời giải.</b> Glucose có khối lượng mol là ${M.MASS.glucose} g/mol; nước là ${M.MASS.water}. Hai glucose nối với nhau: 2 × ${M.MASS.glucose} − ${M.MASS.water} = ${f2(maltose)} g/mol. Chuỗi ${M.POLY.n} trong hình: ${M.POLY.n} × ${M.MASS.glucose} − ${M.POLY.n - 1} × ${M.MASS.water} = ${f2(hexa)} g/mol.</p>
      <p>Tế bào dùng enzyme để làm tăng tốc cả hai phản ứng. Tạo polymer cần năng lượng; thủy phân giải phóng năng lượng.</p>`,
    cam: { target: [ST.poly, 0.2, 0], az: 0, el: 6, dist: 31 }, lit: 'released', look: {}, scene: 'poly',
    fig: "Nước thoát ra, nước đi vào",
  },
  {
    kicker: '1.4', title: "Carbohydrate", sub: "đường và các chuỗi đường",
    body: `
      <p class="lede"><b>Monosaccharide</b>, các đường đơn như glucose và fructose, là monomer của carbohydrate. Các liên kết cộng hóa trị nối chúng thành <b>polysaccharide</b>, các carbohydrate phức tạp có thể thẳng hoặc phân nhánh.</p>
      <p>Hai monosaccharide tạo thành một <b>disaccharide</b> (sucrose, lactose, maltose); hàng trăm đến hàng nghìn monosaccharide tạo thành một polysaccharide. Carbohydrate chỉ gồm C, H và O.</p>
      <p>Hình dạng đi cùng chức năng:</p>
      <table class="data">
        <tr><th>polysaccharide</th><th>hình dạng</th><th>vai trò</th></tr>
        <tr><td>cellulose</td><td>mạch thẳng</td><td>thành tế bào thực vật: các chuỗi nằm song song, nối với nhau bằng liên kết hydrogen thành những sợi bền chắc</td></tr>
        <tr><td>tinh bột</td><td>mạch thẳng và phân nhánh</td><td>dự trữ năng lượng ở thực vật</td></tr>
        <tr><td>glycogen</td><td>phân nhánh nhiều</td><td>dự trữ năng lượng ở động vật (gan, cơ)</td></tr>
        <tr><td>chitin</td><td>mạch thẳng</td><td>thành tế bào nấm, bộ xương ngoài của côn trùng</td></tr>
      </table>
      <p>Trong hình, cả hai chuỗi thêm một đường ở mỗi đầu đang kéo dài trong mỗi bước. Chuỗi thẳng có một đầu. Chuỗi phân nhánh có một đầu ở mỗi nhánh, nên trong cùng thời gian nó nhận thêm nhiều đường hơn hẳn, và enzyme cũng có thể lấy chúng ra nhanh như vậy. Đó là lý do glycogen, phân nhánh dày đặc, là nguồn dự trữ mà động vật huy động khi cần gấp.</p>
      <p>Chỉ một thay đổi nhỏ trong cách nối các monomer cũng làm phân tử khác đi: con người tiêu hóa được tinh bột, nhưng không có enzyme nào của người thủy phân được cellulose.</p>`,
    cam: { target: [ST.carb - 0.1, -0.3, 0], az: 0, el: 5, dist: 29 }, lit: 'branched', look: {}, scene: 'carb',
    fig: "Một đầu hay nhiều đầu",
  },
  {
    kicker: '1.5', title: "Chất béo no và không no", sub: "chỗ gấp khúc ở đuôi làm chất béo nóng chảy như thế nào",
    body: `
      <p class="lede"><b>Lipid</b> phần lớn là các phân tử không phân cực, <b>kị nước</b>: chúng không trộn lẫn với nước. Vai trò của một lipid phụ thuộc vào cách các phần của nó được ghép với nhau.</p>
      <p>Nhiều lipid được tạo từ <b>acid béo</b>: những chuỗi hydrocarbon dài có nhóm carboxyl ở một đầu. Một chất béo (<b>triglyceride</b>) là ba acid béo nối với glycerol bằng phản ứng loại nước.</p>
      <p>Một acid béo <b>no</b> chỉ có liên kết đơn giữa các carbon: nó chứa nhiều hydrogen nhất có thể, và chuỗi của nó thẳng. Một acid béo <b>không no</b> có ít nhất một liên kết đôi carbon–carbon, làm chuỗi bị gấp khúc. Càng nhiều liên kết đôi thì càng không no.</p>
      <p>Các chuỗi thẳng xếp khít và hút nhau dọc theo toàn bộ chiều dài, nên chất béo no ở thể rắn ở nhiệt độ phòng (bơ, mỡ lợn). Các chuỗi gấp khúc không xếp khít được, nên chất béo không no ở thể lỏng (dầu ô liu). Bốn acid béo 18 carbon:</p>
      <table class="data">
        <tr><th>acid béo</th><th>liên kết C=C</th><th>nhiệt độ nóng chảy (°C)</th></tr>
        ${M.FATTY.map(F => `<tr><td>${F.name}</td><td>${F.db}</td><td>${f1(F.mp)}</td></tr>`).join('')}
      </table>
      <p>Lipid càng không no thì ở một nhiệt độ nhất định càng lỏng. Màng giàu các đuôi không no vẫn giữ được độ lỏng khi trời lạnh.</p>`,
    cam: { target: [ST.fat + 1.2, 0.5, 0], az: 0, el: 5, dist: 34 }, lit: 'double', look: {}, scene: 'fat',
    fig: "Đuôi thẳng xếp khít; đuôi gấp khúc thì không",
  },
  {
    kicker: '1.5', title: "Vai trò của lipid", sub: "dự trữ năng lượng, truyền tín hiệu và tạo nên màng",
    body: `
      <p class="lede">Chất béo, steroid và phospholipid đều là lipid, và mỗi loại đảm nhận một vai trò khác nhau.</p>
      <p><b>Chất béo</b> dự trữ năng lượng và hỗ trợ hoạt động của tế bào; dưới da động vật có vú, chúng còn cách nhiệt. Một gram chất béo cho khoảng ${M.ENERGY.fat} kJ, hơn gấp đôi ${M.ENERGY.carb} kJ của một gram carbohydrate. Để dự trữ ${M.STORE} kJ cần ${Math.round(fatG)} g chất béo nhưng cần ${Math.round(carbG)} g carbohydrate.</p>
      <p><b>Steroid</b> là các lipid được tạo từ bốn vòng carbon hợp nhất. Nhiều steroid là hormone (testosterone, estrogen, cortisol) điều hòa sự sinh trưởng và phát triển, chuyển hóa năng lượng và cân bằng nội môi.</p>
      <p><b>Cholesterol</b> là một steroid nằm giữa các đuôi của màng tế bào động vật (màu xanh dương trong hình) và giúp màng ổn định về cấu trúc.</p>
      <p>Một <b>phospholipid</b> có hai đuôi acid béo và một đầu mang nhóm phosphate. Đầu phân cực, <b>ưa nước</b>; các đuôi không phân cực, kị nước. Phân tử có cả hai loại đầu như vậy là <b>lưỡng tính</b>.</p>
      <p>Trong nước, các phospholipid tập hợp thành một <b>lớp kép lipid</b>: hai lớp, phần đầu hướng ra nước ở hai phía, các đuôi giấu ở giữa. Màng sinh chất của mọi tế bào và màng của các bào quan đều là một lớp kép như vậy. Các phân tử nhỏ không phân cực có thể chui qua phần bên trong; ion và các phân tử phân cực lớn thì không thể.</p>`,
    cam: { target: [ST.bilayer, 0, 0], az: 8, el: 6, dist: 31 }, lit: 'heads', look: {}, scene: 'bilayer',
    fig: "Lớp kép phospholipid",
  },
  {
    kicker: '1.6', title: "Nucleic acid", sub: "một mạch nucleotide, có hai đầu khác nhau",
    body: `
      <p class="lede">DNA và RNA lưu trữ thông tin sinh học dưới dạng một trình tự các đơn phân gọi là <b>nucleotide</b>.</p>
      <p>Mỗi nucleotide có ba thành phần:</p>
      <ul>
        <li>một <b>đường</b> năm carbon: <b>deoxyribose</b> trong DNA, <b>ribose</b> trong RNA;</li>
        <li>một nhóm <b>phosphate</b>;</li>
        <li>một <b>base nitrogen</b>: adenine (A), guanine (G), cytosine (C) và thymine (T) trong DNA, hoặc uracil (U) trong RNA.</li>
      </ul>
      <p>Các liên kết cộng hóa trị nối phosphate của một nucleotide với đường của nucleotide kế tiếp, tạo thành <b>khung đường–phosphate</b> với các base nhô ra ngoài. Thứ tự các base dọc theo khung này chính là thông tin.</p>
      <p>Mạch có chiều. Các carbon của đường được đánh số, và hai đầu mạch khác nhau: <b>đầu 5′</b> (“năm phẩy”) có một nhóm phosphate tự do ở carbon 5′ của đường; <b>đầu 3′</b> có một nhóm hydroxyl tự do ở carbon 3′ của đường.</p>
      <p>Khi một nucleic acid được tổng hợp, mỗi nucleotide mới được nối vào <b>đầu 3′</b> của mạch đang dài ra, như trong hình. Vì vậy mạch luôn kéo dài theo chiều 5′ → 3′, và một trình tự được viết theo chiều đó: 5′-${M.STRAND.seq}-3′.</p>
    `,
    cam: { target: [ST.strand - 0.4, 0, 0], az: 10, el: 5, dist: 26 }, lit: 'incoming', look: {}, scene: 'strand',
    fig: "Mạch kéo dài ở đầu 3′",
  },
  {
    kicker: '1.6', title: "Chuỗi xoắn kép", sub: "các mạch đối song song, các base bắt cặp",
    body: `
      <p class="lede">DNA gồm hai mạch xoắn lại thành <b>chuỗi xoắn kép</b>, chạy ngược chiều nhau và được giữ với nhau bằng các liên kết hydrogen giữa các base.</p>
      <p>Hai mạch <b>đối song song</b>: một mạch chạy 5′ → 3′ đi lên theo chuỗi xoắn, mạch kia chạy 5′ → 3′ đi xuống. Các khung đường–phosphate nằm ở phía ngoài; các base bắt cặp ở giữa.</p>
      <p>Sự bắt cặp có tính đặc hiệu. <b>Adenine bắt cặp với thymine</b> (A–T) bằng hai liên kết hydrogen; <b>guanine bắt cặp với cytosine</b> (G–C) bằng ba liên kết. Vì vậy mỗi mạch quyết định trình tự của mạch kia: chúng <b>bổ sung</b> cho nhau. Trong RNA, adenine bắt cặp với uracil (A–U).</p>
      <p>Vì A luôn bắt cặp với T và G với C, DNA mạch kép có lượng A bằng lượng T và lượng G bằng lượng C. Chargaff đã đo DNA người:</p>
      <table class="data">
        <tr><th>base</th><td>A</td><td>T</td><td>G</td><td>C</td></tr>
        <tr><th>% mol</th><td>${CH.A}</td><td>${CH.T}</td><td>${CH.G}</td><td>${CH.C}</td></tr>
      </table>
      <p><b>Ví dụ có lời giải.</b> Nếu một mẫu DNA có 30% A thì cũng có 30% T; 40% còn lại là G và C với tỉ lệ bằng nhau, mỗi loại 20%.</p>
      <p>${HB.length} cặp trong hình, ${HB}, có ${f1(M.gcPercent(HB))}% là cặp G–C, được giữ bởi ${M.hbTotal(HB)} liên kết hydrogen. Càng nhiều cặp G–C thì càng nhiều liên kết hydrogen, và cần nhiệt độ cao hơn để tách hai mạch.</p>
      <table class="data">
        <tr><th></th><th>DNA</th><th>RNA</th></tr>
        <tr><td>đường</td><td>deoxyribose</td><td>ribose</td></tr>
        <tr><td>base</td><td>A, T, G, C</td><td>A, U, G, C</td></tr>
        <tr><td>mạch</td><td>thường là hai</td><td>thường là một</td></tr>
      </table>
    `,
    cam: { target: [ST.helix, 0, 0], az: 0, el: 8, dist: 23 }, lit: 'pairs', look: {}, scene: 'helix',
    fig: "Chuỗi xoắn kép",
  },
  {
    kicker: '1.7', title: "Protein: chuỗi các amino acid", sub: "liên kết peptide và nhóm R",
    body: `
      <p class="lede">Protein là một hay nhiều chuỗi thẳng gồm các <b>amino acid</b>, nối với nhau bằng các <b>liên kết peptide</b> cộng hóa trị. Một chuỗi như vậy là một <b>polypeptide</b>.</p>
      <p>Mỗi amino acid có một carbon trung tâm liên kết với bốn thành phần: một hydrogen, một <b>nhóm amine</b> (–NH<sub>2</sub>), một <b>nhóm carboxyl</b> (–COOH) và một <b>nhóm R</b> (mạch bên) thay đổi. Hai mươi amino acid chỉ khác nhau ở nhóm R.</p>
      <p>Liên kết peptide hình thành bằng phản ứng loại nước giữa nhóm carboxyl của một amino acid và nhóm amine của amino acid kế tiếp, giải phóng một ${H2O}. Chuỗi có một <b>đầu N</b> (nhóm amine tự do) và một <b>đầu C</b> (nhóm carboxyl tự do), và dài ra ở đầu C, như trong hình.</p>
      <p>Các nhóm R chia thành ba loại theo tính chất hóa học:</p>
      <table class="data">
        <tr><th>Nhóm R</th><th>hành vi trong nước</th></tr>
        <tr><td>không phân cực (xám)</td><td>kị nước: tụ lại, tránh xa nước</td></tr>
        <tr><td>phân cực (xanh lam)</td><td>ưa nước: tạo liên kết hydrogen với nước</td></tr>
        <tr><td>mang điện, ion (đỏ)</td><td>ưa nước: hút các điện tích trái dấu</td></tr>
      </table>
      <p>Cách các nhóm R tương tác quyết định hình dạng, và do đó chức năng, của từng vùng trong protein.</p>
      <p><b>Ví dụ có lời giải.</b> Một polypeptide gồm 300 amino acid có 299 liên kết peptide; với các gốc amino acid trung bình khoảng ${M.RESIDUE.avg} dalton, khối lượng của nó khoảng 300 × ${M.RESIDUE.avg} = ${300 * M.RESIDUE.avg / 1000} kDa.</p>
    `,
    cam: { target: [ST.peptide + 0.4, -0.2, 0], az: 0, el: 5, dist: 31 }, lit: 'rgroups', look: {}, scene: 'peptide',
    fig: "Chuỗi polypeptide dài ra",
  },
  {
    kicker: '1.7', title: "Bốn bậc cấu trúc của protein", sub: "bậc một, bậc hai, bậc ba, bậc bốn",
    body: `
      <p class="lede">Trình tự amino acid quyết định cách chuỗi cuộn gấp, và hình dạng sau khi cuộn gấp quyết định protein làm gì.</p>
      <p><b>Cấu trúc bậc một</b> là trình tự các amino acid, được giữ bởi các liên kết peptide. Nó quyết định tất cả các bậc cấu trúc cao hơn.</p>
      <p><b>Cấu trúc bậc hai</b> là sự cuộn gấp cục bộ, được giữ bởi các liên kết hydrogen giữa các nguyên tử của <b>khung chính</b> (không phải nhóm R): các cuộn xoắn gọi là <b>xoắn α</b> và các <b>phiến gấp nếp β</b>.</p>
      <p><b>Cấu trúc bậc ba</b> là hình dạng ba chiều của toàn bộ chuỗi, được giữ bởi tương tác giữa các nhóm R: liên kết hydrogen, <b>tương tác kị nước</b> (các nhóm R không phân cực tụ vào bên trong, tránh xa nước), liên kết ion giữa các nhóm R mang điện, và <b>cầu disulfide</b> cộng hóa trị giữa hai cysteine (màu đỏ trong hình).</p>
      <p><b>Cấu trúc bậc bốn</b> là cách sắp xếp của hai hay nhiều polypeptide trong một protein. Hemoglobin có bốn chuỗi: hai chuỗi α gồm ${M.HEMOGLOBIN.alpha} amino acid và hai chuỗi β gồm ${M.HEMOGLOBIN.beta}.</p>
      <p>Cả bốn bậc cấu trúc cùng tạo nên chức năng của protein. Nhiệt, pH cực đoan hoặc một số hóa chất phá vỡ các liên kết yếu của các bậc cao hơn, protein duỗi ra và mất chức năng: nó bị <b>biến tính</b>. Các liên kết peptide của cấu trúc bậc một vẫn còn.</p>
      <p>Chỉ cần đổi một amino acid, cách cuộn gấp có thể thay đổi. Ở hemoglobin hồng cầu hình liềm, một nhóm R mang điện bị thay bằng một nhóm R không phân cực, và protein dính vào các phân tử bên cạnh.</p>
    `,
    cam: { target: [ST.fold, 0.2, 0], az: 12, el: 8, dist: 30 }, lit: 'chainA', look: {}, scene: 'fold',
    fig: "Protein cuộn gấp rồi biến tính",
  },
];

const W = M.WATER;
export const PLATES = {
  waters: { text: "Nước lỏng: các phân tử chuyển động hỗn loạn và xoay lộn, tại mỗi thời điểm mỗi phân tử tạo liên kết hydrogen với một số phân tử lân cận.", facts: () => [["khoảng cách O–O", `khoảng ${W.OO} Å`], ["liên kết H trên mỗi phân tử", "tối đa 4"]] },
  water: { text: "Một phân tử nước. Hai liên kết O–H cộng hóa trị phân cực, tạo góc 104.5°. Oxygen kéo các electron dùng chung về phía mình, nên mang điện tích âm một phần, còn mỗi hydrogen mang điện tích dương một phần.", facts: () => [["liên kết O–H", `${W.OH} Å`], ["góc H–O–H", `${W.HOH}°`], ["độ âm điện của O, H", `${M.EN.O}, ${M.EN.H}`]] },
  hbonds: { text: "Liên kết hydrogen: mỗi liên kết nối hydrogen δ+ của một phân tử với oxygen δ− của phân tử khác. Chúng yếu và tồn tại ngắn, nhưng có rất nhiều nên cùng nhau giữ nước lỏng lại với nhau.", facts: () => [["đang hiển thị", `${LIVE.hb}`], ["được vẽ khi H···O nhỏ hơn", `${W.hbMax} Å`]] },
  dish: { text: "Bình chứa. Nước trong mỗi ống liên tục với nó.", facts: () => [] },
  tubes: { text: "Thủy tinh phân cực, nên nước bám dính vào nó. Ống càng hẹp thì trên mỗi gam nước bên trong càng có nhiều thủy tinh tiếp xúc.", facts: () => M.CAP.radii.map(r => [`bán kính ${r} mm`, `dâng lên ${f1(M.capHeight(r))} mm`]) },
  columns: { text: "Lực bám dính kéo nước lên theo thành thủy tinh ở mép; lực cố kết kéo phần còn lại của cột nước lên theo, cho đến khi trọng lượng của cột nước cân bằng với lực kéo.", facts: s => M.CAP.radii.map(r => [`r = ${r} mm`, `${f1(M.capHeight(r) * M.capRise(s.c))} mm`]) },
  heatWater: { text: "Nước: 4.18 joule làm một gam tăng 1 °C. Phần lớn nhiệt dùng để phá vỡ liên kết hydrogen thay vì làm các phân tử chuyển động nhanh hơn, nên nhiệt độ tăng chậm.", facts: s => { const t = M.heatTime(s.c); return [['time', `${Math.round(t)} s`], ["nhiệt cấp vào", `${Math.round(M.HEAT.P * t)} J`], ['temperature', `${f1(M.temp(M.HEAT.cWater, t))} °C`]]; } },
  heatEthanol: { text: "Ethanol: ít liên kết hydrogen hơn trên mỗi phân tử, nhiệt dung riêng thấp hơn. Cùng một nhiệt lượng làm nó nóng lên nhiều hơn khoảng 1.7 lần.", facts: s => { const t = M.heatTime(s.c); return [['time', `${Math.round(t)} s`], ['temperature', `${f1(M.temp(M.HEAT.cEthanol, t))} °C`]]; } },
  tiles: { text: "Sáu nguyên tố tạo nên phần lớn khối lượng của sinh vật. Mỗi nguyên tố đến từ môi trường: carbon từ CO₂; nitrogen, phosphorus và sulfur từ các ion trong đất hoặc nước, hoặc từ thức ăn.", facts: () => M.BODY_PCT.map(([e, p]) => [`${e}, % khối lượng cơ thể`, `${p}`]) },
  build: { text: "Mỗi nhóm đại phân tử dùng một tập hợp nguyên tố riêng. Hãy chú ý ô nào gửi nguyên tử: P chỉ có trong nucleic acid và phospholipid, S chỉ có trong protein.", facts: s => { const C = M.CLASSES[M.elemClass(s.c)]; return [["đang tạo", C.name.toLowerCase()], ['elements', C.els.join(', ') + (C.note ? ` (${C.note})` : '')]]; } },
  monomers: { text: "Đơn phân: các tiểu đơn vị tạo nên polymer. Ở đây mỗi đơn phân có một nhóm –OH ở một đầu và một nguyên tử –H gắn vào oxygen ở đầu kia.", facts: s => [["trong chuỗi", `${M.polyJoined(s.c) + 1}`]] },
  released: { text: "Nước. Phản ứng loại nước lấy một OH từ đơn phân này và một H từ đơn phân kế tiếp: mỗi liên kết tạo ra kèm một phân tử nước. Thủy phân dùng một phân tử nước cho mỗi liên kết bị phá vỡ.", facts: s => [['reaction', M.polyBuilding(s.c) ? "phản ứng loại nước" : 'hydrolysis'], ['bonds', `${M.polyJoined(s.c)}`], ["nước đã thoát ra", `${M.polyJoined(s.c)}`]] },
  links: { text: "Các liên kết cộng hóa trị giữa các đơn phân, mỗi liên kết qua một nguyên tử oxygen. Được tạo ra bằng cách loại nước, bị phá vỡ bằng cách thêm nước.", facts: s => [['bonds', `${M.polyJoined(s.c)}`]] },
  linear: { text: "Một polysaccharide mạch thẳng, như cellulose. Chỉ có một đầu đang dài ra: mỗi bước thêm một phân tử đường.", facts: () => [['sugars', `${LIVE.lin}`], ['ends', '1']] },
  branched: { text: "Một polysaccharide phân nhánh, như glycogen. Mỗi nhánh đều có một đầu, và mỗi đầu có thể nhận hoặc mất một phân tử đường ngay lập tức.", facts: () => [['sugars', `${LIVE.br}`], ['ends', `${LIVE.ends}`]] },
  saturated: { text: "Acid béo no: chỉ có liên kết đơn, mạch thẳng. Chúng xếp khít nhau, nên chất béo làm từ chúng ở thể rắn ở nhiệt độ phòng.", facts: () => [["liên kết C=C", '0'], ["acid stearic nóng chảy ở", `${M.FATTY[0].mp} °C`]] },
  unsaturated: { text: "Acid béo không no: mỗi phân tử có một liên kết đôi làm mạch gấp khúc. Chúng không thể xếp khít, nên chất béo vẫn ở thể lỏng.", facts: () => [["liên kết C=C", "mỗi loại 1"], ["acid oleic nóng chảy ở", `${M.FATTY[1].mp} °C`]] },
  double: { text: "Một liên kết đôi carbon–carbon dạng cis. Nó không thể quay, nên mạch vẫn bị uốn cong ở đó.", facts: () => [["chỗ gấp khúc (đã vẽ)", `${M.KINK}°`]] },
  heads: { text: "Phần đầu mang nhóm phosphate và phân cực, nên hướng về phía nước ở hai bên màng.", facts: () => [["trên mỗi phospholipid", "một đầu, hai đuôi"]] },
  tails: { text: "Hai đuôi acid béo trên mỗi phospholipid, không phân cực. Được giấu khỏi nước ở giữa lớp kép. Các đuôi không no bị gấp khúc giữ cho màng linh động.", facts: () => [] },
  chol: { text: "Cholesterol, một steroid. Nhóm hydroxyl nhỏ của nó nằm giữa các đầu; các vòng cứng của nó nằm giữa các đuôi, giúp ổn định màng của tế bào động vật.", facts: () => [] },
  bwater: { text: "Nước ở cả hai phía: tế bào chất bên trong và dịch bên ngoài tế bào.", facts: () => [] },
  phosphates: { text: "Các phosphate nối đường với đường: carbon 3′ của nucleotide này với carbon 5′ của nucleotide kế tiếp. Cùng với các đường, chúng tạo thành khung.", facts: s => [["nucleotide đã thêm", `${M.strandCycle(s.c)}`]] },
  sugars: { text: "Deoxyribose, một đường năm carbon. Carbon 5′ của nó mang nhóm phosphate; carbon 3′ mang nhóm hydroxyl mà nucleotide kế tiếp sẽ nối vào.", facts: () => [["trong RNA", 'ribose']] },
  bases: { text: "Các base mang thông tin: đó là trình tự dọc theo mạch.", facts: () => [["trình tự (lặp lại)", `5′-${M.STRAND.seq}-3′`]] },
  incoming: { text: "Nucleotide kế tiếp. Nó được nối vào nhóm hydroxyl 3′ tự do ở đầu trên của mạch, nên mạch dài ra theo chiều 5′ → 3′.", facts: s => [["base tiếp theo", M.STRAND.seq[(M.strandCycle(s.c) + 1) % 8]]] },
  strand1: { text: "Một mạch: khung đường–phosphate với các base hướng vào trong, chạy theo chiều 5′ → 3′ lên dọc theo chuỗi xoắn.", facts: () => [['sequence', `5′-${HB}-3′`]] },
  strand2: { text: "Mạch còn lại, bổ sung và đối song song: chiều 5′ → 3′ đi xuống dọc theo chuỗi xoắn.", facts: () => [['sequence', `5′-${[...HB].reverse().map(b => M.PAIR[b]).join('')}-3′`]] },
  pairs: { text: "Cặp base: A với T bằng hai liên kết hydrogen (các hạt trắng), G với C bằng ba liên kết.", facts: () => [["cặp base", `${HB.length}`], ['G–C', `${f1(M.gcPercent(HB))}%`], ["liên kết hydrogen", `${M.hbTotal(HB)}`], ["mỗi vòng xoắn", `${M.HELIX.perTurn} bp`]] },
  backbone: { text: "Khung xương lặp lại theo thứ tự nitrogen của nhóm amine, carbon trung tâm, carbon của nhóm carboxyl. Liên kết peptide (màu đỏ) nối carbon carboxyl của amino acid này với nitrogen của amino acid kế tiếp.", facts: s => [["amino acid đã thêm", `${M.peptideCycle(s.c)}`]] },
  rgroups: { text: "Các nhóm R, mỗi amino acid một nhóm: chính chúng làm hai mươi amino acid khác nhau. Xám là không phân cực, xanh lam là phân cực, đỏ là mang điện.", facts: () => Object.entries(M.RCLASS).map(([k, v]) => [{ N: 'grey', P: 'blue', C: 'red' }[k], v]) },
  pwater: { text: "Mỗi liên kết peptide hình thành bằng phản ứng loại nước: mỗi liên kết giải phóng một phân tử nước.", facts: () => [] },
  incomingAA: { text: "Amino acid tiếp theo. Nhóm amine của nó nối vào nhóm carboxyl ở đầu C của chuỗi.", facts: () => [] },
  chainA: { text: "Một chuỗi polypeptide. Trình tự của nó là cấu trúc bậc một; nó xoắn và gấp nếp (bậc hai), cuộn thành một hình dạng (bậc ba), và ở đây ghép với chuỗi thứ hai (bậc bốn).", facts: s => [['now', M.FOLD.names[M.foldStage(s.c)]], ["amino acid", `${M.FOLD.n}`]] },
  chainB: { text: "Chuỗi polypeptide thứ hai. Hai hay nhiều chuỗi trong cùng một protein tạo nên cấu trúc bậc bốn của nó.", facts: () => [] },
  hbonds2: { text: "Liên kết hydrogen giữa các nguyên tử của khung xương: cứ cách bốn amino acid trong chuỗi xoắn, và giữa hai mạch của tấm gấp nếp. Chúng tạo nên cấu trúc bậc hai.", facts: () => [] },
  disulfide: { text: "Cầu disulfide: liên kết cộng hóa trị giữa các nguyên tử sulfur của hai nhóm R của cysteine, một loại liên kết giữ cấu trúc bậc ba.", facts: () => [] },
};
export const PRACTICE = {};   // the paid questions are in problems/biochem.mjs
