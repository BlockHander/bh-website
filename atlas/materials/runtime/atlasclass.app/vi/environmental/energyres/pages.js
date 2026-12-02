// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');
const pct = x => `${Math.round(x * 100)}%`;
const GJ = x => Math.round(M.GJ(x));
const P = M.PERCAP, D = M.DAM, B = M.BULB, H = M.HEAT;
const mixRow = M.MIX.map(m => `<tr><td>${m.name}</td><td>${m.ej}</td><td>${F(100 * m.ej / M.MIX_TOTAL)}%</td></tr>`).join('');
const resTable = ['oil', 'gas', 'coal'].map(f => `<tr><td>${f === 'gas' ? "khí tự nhiên" : f}</td>${M.RESERVES[f].slice(0, 3).map(([n, s]) => `<td>${n} ${F(s)}%</td>`).join('')}</tr>`).join('');
const rankRows = M.RANKS.slice(1).map(r => `<tr><td>${r.name}</td><td>${r.c ? `${r.c[0]}–${r.c[1]}%` : "thấp hơn than"}</td><td>${r.note}</td></tr>`).join('');
const incKwh = M.kwhYear(B.inc), ledKwh = M.kwhYear(B.led);

export const PAGES = [
  {
    kicker: "Chương 6", title: "Tài nguyên năng lượng và mức tiêu thụ", sub: "năng lượng của chúng ta đến từ đâu, và giá phải trả",
    body: `
      <p class="lede">Hầu như mọi việc con người làm đều chạy bằng năng lượng: nhiệt cho nhà ở, nhiên liệu cho phương tiện, điện cho đèn và máy móc. Chủ đề này hỏi năng lượng đó đến từ đâu và việc sử dụng nó tác động gì đến môi trường.</p>
      <p>Cột trong hình là năng lượng sơ cấp của thế giới năm 2023, ${M.MIX_TOTAL} EJ, theo đúng tỉ lệ. Dầu mỏ, than đá và khí tự nhiên, các khối màu sẫm, cung cấp khoảng ${pct(M.FOSSIL_SHARE)} trong số đó. Các cột cho thấy nó được chia sẻ không đồng đều đến mức nào: một người ở Hoa Kỳ dùng gấp khoảng ${Math.round(P[0].y1 / P[3].y1)} lần một người ở Ấn Độ.</p>
      <p>Chương bắt đầu với sự khác biệt giữa tài nguyên không tái tạo và tái tạo và cách thế giới sử dụng chúng. Sau đó chương lần lượt theo từng nguồn: nhiên liệu hóa thạch cùng cách chúng được khai thác và đốt, phân hạch hạt nhân, sinh khối, năng lượng Mặt Trời, thủy điện, địa nhiệt, pin nhiên liệu hydrogen và gió, mỗi nguồn đều có những đánh đổi. Chương kết thúc với nguồn rẻ nhất trong tất cả: năng lượng không phải dùng đến.</p>`,
    cam: { target: [ST.use - 0.3, 0.2, 0], az: 0, el: 4, dist: 40 }, lit: 'mix', look: {}, scene: 'use',
    fig: "Năng lượng của thế giới",
  },
  {
    kicker: '6.1', title: "Tài nguyên tái tạo và không tái tạo", sub: "một lượng dự trữ cố định, hoặc một dòng được bổ sung liên tục",
    body: `
      <p class="lede">Một tài nguyên năng lượng là <b>không tái tạo</b> nếu nó tồn tại với một lượng cố định và không thể thay thế trong thang thời gian của con người. Nó là <b>tái tạo</b> nếu các quá trình tự nhiên bổ sung nó với tốc độ bằng hoặc gần bằng tốc độ chúng ta dùng.</p>
      <p><b>Không tái tạo.</b> Than, dầu và khí tự nhiên hình thành từ các sinh vật bị chôn vùi hàng triệu năm; uranium được tạo ra trong các ngôi sao trước khi Trái Đất hình thành. Một khi đã đốt hoặc phân hạch, năng lượng chúng chứa đã mất đi, biến đổi thành nhiệt và chất thải. Trong hình, ${M.STOCK.mined} trong ${M.STOCK.blocks} khối than của vỉa bị khai thác cạn trong một vòng lặp: vỉa chỉ nhỏ đi.</p>
      <p><b>Tái tạo.</b> Một số tài nguyên tái tạo là <b>không cạn kiệt</b>: ánh sáng Mặt Trời, gió, nước chuyển động, thủy triều và nhiệt bên trong Trái Đất luôn có mặt dù ta có dùng hay không. Những tài nguyên khác là <b>có thể cạn kiệt</b>: gỗ và sinh khối khác mọc lại, nhưng chỉ khi ta thu hoạch không nhanh hơn tốc độ chúng mọc lại. Khu rừng lấy gỗ trong hình mất từng cây một và mọc lại cây đó trước khi cây tiếp theo bị chặt, nên nó giữ ổn định. Nếu chặt nhanh hơn tốc độ mọc lại, nó sẽ cạn dần giống như than.</p>
      <table class="data">
        <tr><th>loại</th><th>ví dụ</th><th>điều gì giới hạn nó</th></tr>
        <tr><td>không tái tạo</td><td>than, dầu, khí tự nhiên, uranium</td><td>lượng cố định trong lòng đất</td></tr>
        <tr><td>tái tạo, có thể cạn kiệt</td><td>gỗ, cây trồng làm ethanol, sinh khối khác</td><td>tốc độ mọc lại</td></tr>
        <tr><td>tái tạo, không cạn kiệt</td><td>Mặt Trời, gió, thủy điện, thủy triều, địa nhiệt</td><td>nơi nào và khi nào có sẵn</td></tr>
      </table>
      <p>Điện hạt nhân được tính là không tái tạo vì nhiên liệu uranium của nó được khai thác từ một nguồn cung cố định.</p>`,
    cam: { target: [ST.stock, 0.4, 0], az: 10, el: 12, dist: 42 }, lit: 'mined', look: {}, scene: 'stock',
    fig: "Lượng dự trữ và dòng bổ sung",
  },
  {
    kicker: '6.2', title: "Tiêu thụ năng lượng toàn cầu", sub: "ai dùng bao nhiêu, và loại nào",
    body: `
      <p class="lede">Mức sử dụng năng lượng không được chia sẻ đồng đều. Người dân ở các nước phát triển mỗi người dùng nhiều lần năng lượng hơn người dân ở các nước đang phát triển, và phần lớn năng lượng của thế giới vẫn đến từ nhiên liệu hóa thạch.</p>
      <table class="data">
        <tr><th>năng lượng sơ cấp trên đầu người</th><th>${M.YEARS[0]}</th><th>${M.YEARS[1]}</th></tr>
        ${P.map(p => `<tr><td>${p.name}</td><td>${GJ(p.y0)} GJ</td><td>${GJ(p.y1)} GJ</td></tr>`).join('')}
      </table>
      <p>(Our World in Data, từ Energy Institute Statistical Review.) Năm ${M.YEARS[1]}, một người Mỹ dùng gấp khoảng ${Math.round(P[0].y1 / P[3].y1)} lần năng lượng của một người Ấn Độ. Mức dùng trên đầu người giảm ở Hoa Kỳ và Đức khi nền kinh tế của họ chuyển sang dịch vụ và hiệu quả hơn. Ở Trung Quốc nó tăng gấp khoảng ${F(P[2].y1 / P[2].y0, 1)} lần, gần bằng mức của Đức.</p>
      <p><b>Phát triển làm tăng nhu cầu.</b> Khi các nước đang phát triển công nghiệp hóa, họ xây nhà máy, lưới điện và đường sá, mua ô tô và thiết bị gia dụng, và mức sử dụng năng lượng của họ, chủ yếu là nhiên liệu hóa thạch, tăng lên. Khi thế giới công nghiệp hóa, tổng nhu cầu tăng: năng lượng sơ cấp thế giới đạt kỷ lục ${M.MIX_TOTAL} EJ (exajoule, 10<sup>18</sup> J) vào năm 2023, khoảng ${M.WORLD_GJ} GJ trên đầu người.</p>
      <table class="data">
        <tr><th>thế giới, 2023</th><th>EJ</th><th>tỉ trọng</th></tr>${mixRow}
      </table>
      <p>Dầu mỏ, than đá và khí tự nhiên cùng nhau cung cấp khoảng ${pct(M.FOSSIL_SHARE)} (Energy Institute, 2024).</p>
      <p><b>Điều con người lựa chọn.</b> Một quốc gia dùng những nguồn nào, và dùng như thế nào, phụ thuộc vào <b>tính sẵn có</b> (than ở Trung Quốc và Ấn Độ, thủy điện ở Na Uy và Brazil), <b>giá cả</b>, và <b>quy định của chính phủ</b>: trợ cấp, thuế, tiêu chuẩn hiệu quả và giới hạn ô nhiễm.</p>`,
    cam: { target: [ST.use - 0.3, 0.2, 0], az: 0, el: 4, dist: 40 }, lit: 'developing', look: {}, scene: 'use',
    fig: "Mức sử dụng năng lượng trên đầu người",
  },
  {
    kicker: '6.3', title: "Các loại nhiên liệu và công dụng", sub: "gỗ, than bùn, than đá, dầu và khí",
    body: `
      <p class="lede">Một nhiên liệu tích trữ hóa năng được giải phóng dưới dạng nhiệt khi nó cháy. Con người dùng nhiên liệu nào phụ thuộc vào cái gì có sẵn, giá bao nhiêu, và nó sẽ được dùng để làm gì.</p>
      <p><b>Gỗ</b> được đốt làm củi hoặc làm <b>than củi</b> (gỗ được nung với ít không khí, nên phần còn lại chủ yếu là carbon). Nó được dùng rộng rãi ở các nước đang phát triển vì dễ kiếm, thường miễn phí chỉ cần đi nhặt.</p>
      <p><b>Than bùn</b> là chất thực vật phân hủy một phần từ các đầm lầy ngập nước, nơi quá ít oxygen khiến nó không thể mục nát hoàn toàn. Khi phơi khô, nó cháy được.</p>
      <p><b>Than đá.</b> Bị chôn sâu hơn dưới nhiều trầm tích hơn, than bùn bị ép và nung nóng. Nước và các hợp chất khác bị đẩy đi và carbon trở nên đậm đặc: than non, rồi than á bitum và than bitum, rồi than antraxit. Nhiệt, áp suất và độ sâu chôn vùi quyết định loại than. Than có bậc cao hơn chứa nhiều carbon hơn và giải phóng nhiều nhiệt hơn trên mỗi kilôgam.</p>
      <table class="data">
        <tr><th>giai đoạn</th><th>carbon (EIA)</th><th></th></tr>${rankRows}
      </table>
      <p><b>Khí tự nhiên</b> chủ yếu là methane (CH<sub>4</sub>). Đây là nhiên liệu hóa thạch cháy sạch nhất: nó thải ra ít CO<sub>2</sub> hơn than hoặc dầu trên mỗi đơn vị năng lượng, và gần như không có sulfur hay bụi hạt.</p>
      <p><b>Dầu thô</b> được tinh chế thành các nhiên liệu cho những mục đích cụ thể: xăng và dầu diesel cho phương tiện, nhiên liệu phản lực, dầu sưởi và nhựa đường. Nó cũng có thể được thu hồi từ <b>cát dầu</b>, hỗn hợp của đất sét, cát, nước và <b>bitum</b> (một loại dầu nặng, giống hắc ín), như ở Alberta, Canada; việc khai thác nó cần nhiều năng lượng và nước và làm trơ trụi đất.</p>
      <p><b>Đồng phát</b> dùng một nhiên liệu để tạo ra cả điện lẫn nhiệt hữu ích: nhiệt thải của nhà máy điện làm ấm các tòa nhà gần đó hoặc một nhà máy thay vì bị xả bỏ.</p>`,
    cam: { target: [ST.coal + 0.2, 0.4, 0], az: -6, el: 8, dist: 36 }, lit: 'burial', look: {}, scene: 'coal',
    fig: "Than từ chất thực vật",
  },
  {
    kicker: '6.4', title: "Sự phân bố của các tài nguyên năng lượng tự nhiên", sub: "vì sao dầu, khí và than ở nơi chúng ở",
    body: `
      <p class="lede">Than, dầu thô, khí tự nhiên và quặng kim loại không phân bố đều trên Trái Đất. Nơi chúng xuất hiện phụ thuộc vào <b>lịch sử địa chất</b> của mỗi vùng.</p>
      <p><b>Dầu và khí</b> hình thành từ sinh vật phù du bị chôn trong bùn đáy biển. Qua hàng triệu năm, nhiệt ở độ sâu “nấu” chất hữu cơ trong <b>đá mẹ</b> này thành dầu và khí. Nhẹ hơn nước, chúng <b>di chuyển</b> lên trên qua đá xốp cho đến khi có thứ gì đó chặn chúng lại. Trong hình, dầu (màu đỏ) bốc lên khỏi đá phiến sét, vào đá cát xốp, và lên theo nếp uốn đến đỉnh của nó, bị giữ ở đó bởi <b>đá chắn</b> không thấm nước: một <b>bẫy</b>. Khí tụ lại ở trên cùng, rồi đến dầu, rồi đến nước.</p>
      <p>Vì vậy dầu chỉ được tìm thấy ở nơi bốn điều cùng hội tụ: một biển cổ giàu sự sống, độ chôn vùi đủ sâu để “nấu” nó, đá xốp để chứa nó, và một lớp chắn phía trên. Than cần các đầm lầy cổ bị chôn sâu. Quặng hình thành ở nơi magma hoặc nước nóng tuần hoàn làm kim loại tập trung lại.</p>
      <table class="data">
        <tr><th>trữ lượng đã xác minh, cuối năm 2020</th><th colspan="3">tỉ trọng lớn nhất của thế giới</th></tr>${resTable}
      </table>
      <p>(BP Statistical Review of World Energy, 2021.) Riêng Trung Đông nắm giữ ${F(M.MIDEAST_OIL)}% lượng dầu đã xác minh của thế giới. Sự phân bố không đồng đều định hình thương mại và chính trị: các nước không có trữ lượng phải nhập khẩu, và giá dao động theo các sự kiện ở những nước xuất khẩu.</p>`,
    cam: { target: [ST.trap + 1.6, -0.8, 0], az: 10, el: 8, dist: 40 }, lit: 'migrate', look: {}, scene: 'trap',
    fig: "Một bẫy dầu và khí",
  },
  {
    kicker: '6.5', title: "Nhiên liệu hóa thạch", sub: "khai thác, đốt cháy và điện",
    body: `
      <p class="lede">Đốt một nhiên liệu hóa thạch là một phản ứng hóa học với oxygen giải phóng năng lượng và tạo ra carbon dioxide và nước. Với methane:</p>
      <div class="eq">${tex(String.raw`\mathrm{CH_4 + 2\,O_2 \rightarrow CO_2 + 2\,H_2O}`)}</div>
      <p>Mỗi mol methane cháy giải phóng ${M.CH4_KJ} kJ.</p>
      <p><b>Điện từ nhiệt.</b> Trong một nhà máy điện, nhiên liệu cháy dưới một nồi hơi. Nhiệt biến nước thành hơi áp suất cao, hơi làm quay một <b>tuabin</b>, và tuabin làm quay một <b>máy phát điện</b> tạo ra điện. Sau đó hơi được làm nguội trở lại thành nước trong một bình ngưng và bơm quay vòng lại. Phần lớn năng lượng của nhiên liệu rời đi dưới dạng nhiệt thải: một nhà máy có hệ số nhiệt ${k(M.HEAT_RATE)} Btu trên kWh chuyển đổi ${k(M.BTU_KWH)} ÷ ${k(M.HEAT_RATE)} = ${pct(M.PLANT_EFF)} của nó.</p>
      <p><b>Khai thác.</b> Than được đào từ các mỏ hầm lò hoặc bằng khai thác lộ thiên, lột bỏ lớp đất phía trên vỉa than. Dầu và khí được bơm từ các giếng.</p>
      <p><b>Bẻ gãy thủy lực (fracking)</b> giải phóng khí tự nhiên, và dầu, từ đá phiến sét, nơi các lỗ rỗng quá hẹp để khí chảy. Một giếng được khoan xuống rồi khoan ngang dọc theo lớp đá phiến. Dung dịch, khoảng ${M.FLUID.water}% nước, ${M.FLUID.sand}% cát và ${M.FLUID.chem}% hóa chất (US DOE), được bơm xuống ở áp suất cao để làm nứt đá; cát chống cho các vết nứt mở ra, và khí chảy lên theo giếng. Một giếng dùng trung vị khoảng ${F(M.FLUID.gallons / 1e6)} triệu gallon nước (EPA, 2016).</p>
      <p><b>Rủi ro của nó.</b> Bẻ gãy thủy lực có thể gây <b>ô nhiễm nước ngầm</b>: vỏ giếng bị lỗi hoặc một vụ tràn trên mặt đất để methane, dung dịch bẻ gãy hoặc nước thải mặn chứa kim loại lọt vào các tầng chứa nước. Nó cũng giải phóng <b>hợp chất hữu cơ dễ bay hơi</b> (VOC) vào không khí từ các giếng, thiết bị và nước hồi lưu chứa trên bề mặt, làm khói bụi nặng thêm. Nước thải của nó, được bơm sâu dưới lòng đất, cũng đã gây ra những trận động đất nhỏ.</p>`,
    cam: { target: [ST.frack - 0.6, 0.6, 0], az: 10, el: 8, dist: 40 }, lit: 'risks', look: {}, scene: 'frack',
    fig: "Bẻ gãy thủy lực và một nhà máy điện",
  },
  {
    kicker: '6.6', title: "Điện hạt nhân", sub: "phân hạch, phóng xạ và chu kì bán rã",
    body: `
      <p class="lede">Một nhà máy điện hạt nhân tạo hơi nước từ nhiệt của <b>sự phân hạch</b>: các nguyên tử uranium-235 tách ra.</p>
      <p>Nhiên liệu là các viên uranium oxide xếp chồng trong các <b>thanh nhiên liệu</b>. Khi một neutron va vào hạt nhân U-235, hạt nhân tách thành hai hạt nhân nhỏ hơn (mảnh phân hạch), giải phóng khoảng ${M.FISSION.mev} MeV năng lượng dưới dạng nhiệt, và phóng ra hai hoặc ba neutron có thể tách thêm các hạt nhân: một <b>phản ứng dây chuyền</b>. Các <b>thanh điều khiển</b> hấp thụ neutron; hạ chúng xuống làm chậm phản ứng. Nước mang nhiệt đi để tạo hơi nước, làm quay một tuabin và máy phát điện như trong nhà máy nhiên liệu hóa thạch.</p>
      <p><b>Phóng xạ.</b> Một hạt nhân không bền (phóng xạ) mất năng lượng bằng cách phát ra bức xạ. Các mảnh phân hạch có tính phóng xạ rất mạnh, và bản thân U-235 phân rã chậm (chu kì bán rã ${k(M.HALF.u235 / 1e6)} triệu năm), nên nhiên liệu đã qua sử dụng vẫn nguy hiểm trong hàng nghìn năm và phải được lưu trữ và cô lập; chưa có nước nào có kho lưu trữ vĩnh viễn đang hoạt động cho nó.</p>
      <p><b>Chu kì bán rã</b> là thời gian để một nửa mẫu phóng xạ phân rã. Sau <i>n</i> chu kì bán rã, phần còn lại là (½)<sup><i>n</i></sup>. Cesium-137, một sản phẩm phân hạch, có chu kì bán rã ${M.HALF.cs137} năm:</p>
      <div class="eq">${tex(String.raw`\frac{${F(3 * M.HALF.cs137, 2)}\ \text{yr}}{${M.HALF.cs137}\ \text{yr}} = 3 \text{ half-lives}`)}</div>
      <div class="eq">${tex(String.raw`\left(\tfrac12\right)^3 = \tfrac18 = ${F(100 * M.remaining(3 * M.HALF.cs137))}\%\ \text{left}`)}</div>
      <p><b>Đánh đổi.</b> Điện hạt nhân là không tái tạo (uranium được khai thác), nhưng nó không thải chất ô nhiễm không khí hay CO<sub>2</sub> khi vận hành. Nó có thải ra <b>ô nhiễm nhiệt</b>, nước ấm trả lại các con sông, và tạo ra chất thải rắn nguy hại. Nó tạo ra ${M.US_ELEC.nuclear}% lượng điện của Hoa Kỳ năm 2023 (EIA).</p>
      <table class="data">
        <tr><th>tai nạn</th><th>ở đâu</th><th>năm</th></tr>
        ${M.ACCIDENTS.map(([n, w, y]) => `<tr><td>${n}</td><td>${w}</td><td>${y}</td></tr>`).join('')}
      </table>
      <p>Tại Three Mile Island, một vụ nóng chảy lõi một phần đã giải phóng ít khí phóng xạ. Tại Chernobyl, một lò phản ứng đã nổ và cháy, rải bụi phóng xạ khắp châu Âu; một vùng quanh đó vẫn bị đóng cửa. Tại Fukushima, một trận động đất và sóng thần làm hỏng hệ thống làm mát, ba lõi lò nóng chảy, và chất phóng xạ lọt vào không khí và Thái Bình Dương.</p>`,
    cam: { target: [ST.nuke - 0.4, 0, 0], az: 6, el: 8, dist: 40 }, lit: 'fission', look: {}, scene: 'nuke',
    fig: "Một lò phản ứng và một phản ứng dây chuyền",
  },
  {
    kicker: '6.7', title: "Năng lượng từ sinh khối", sub: "gỗ, than củi, phân chuồng và ethanol",
    body: `
      <p class="lede"><b>Sinh khối</b> là nhiên liệu từ các sinh vật sống hoặc mới sống gần đây: gỗ, than củi, phụ phẩm cây trồng, phân khô, và các nhiên liệu lỏng làm từ cây trồng.</p>
      <p><b>Đốt sinh khối</b> cho nhiệt với chi phí thấp, và ở nhiều nước đang phát triển đó là nhiên liệu chính để nấu ăn và sưởi ấm. Nhưng nó thải ra <b>carbon dioxide, carbon monoxide, nitrogen oxide, bụi hạt và hợp chất hữu cơ dễ bay hơi</b>. Đốt trong nhà trên bếp lửa hở, nó là nguyên nhân hàng đầu của ô nhiễm không khí trong nhà. Chặt cây làm nhiên liệu nhanh hơn tốc độ chúng mọc lại gây ra <b>nạn phá rừng</b>.</p>
      <p><b>Ethanol</b> được làm bằng cách lên men đường trong ngô hoặc mía, rồi chưng cất. Nó có thể thay thế xăng hoặc được pha trộn với xăng. Carbon trong ethanol được cây trồng lấy từ không khí chỉ vài tháng trước, nên đốt nó không thêm carbon mới vào khí quyển: carbon trong hình (màu đen) đi vòng một vòng kín từ không khí đến ngô đến ô tô rồi trở lại.</p>
      <p>Điểm vướng là <b>lợi suất năng lượng trên năng lượng đầu tư</b>. Trồng, bón phân, thu hoạch và chưng cất ngô cần năng lượng hóa thạch (màu đỏ), và năng lượng đó có thêm carbon. Một nghiên cứu cho thấy ethanol từ ngô chứa ${M.EROI} đơn vị năng lượng cho mỗi đơn vị năng lượng hóa thạch dùng để tạo ra nó (USDA, 2002), mức lợi ròng chỉ ${Math.round(100 * (M.EROI - 1))}%. Ethanol từ mía tốt hơn nhiều, vì mía giàu đường hơn và phụ phẩm của nó làm nhiên liệu cho nhà máy chưng cất. Trồng cây lấy nhiên liệu còn lấy đất, nước và phân bón từ lương thực.</p>
      <div class="eq">${tex(String.raw`\text{net energy} = \text{energy out} - \text{energy in};\qquad \text{EROI} = \frac{\text{energy out}}{\text{energy in}}`)}</div>`,
    cam: { target: [ST.bio + 0.6, 1.4, 0], az: 4, el: 8, dist: 42 }, lit: 'fossil7', look: {}, scene: 'bio',
    fig: "Ethanol từ ngô",
  },
  {
    kicker: '6.8', title: "Năng lượng Mặt Trời", sub: "pin quang điện, Mặt Trời chủ động và thụ động",
    body: `
      <p class="lede">Ánh sáng Mặt Trời có thể được biến trực tiếp thành điện, hoặc thu lại dưới dạng nhiệt.</p>
      <p><b>Pin quang điện (PV)</b> biến ánh sáng trực tiếp thành điện. Một tế bào gồm hai lớp silicon được pha các tạp chất khác nhau (loại n và loại p). Ánh sáng chiếu vào làm bật các electron ra ở lớp tiếp giáp giữa chúng, và lớp tiếp giáp đẩy chúng đi theo một hướng: vòng qua mạch ngoài, qua thiết bị được cấp điện, rồi quay lại. Một tấm pin tốt chuyển đổi khoảng ${pct(M.PV.eff)} ánh sáng: dưới nắng đầy đủ, ${k(M.PV.sun)} W trên mỗi m², tức khoảng ${Math.round(M.PV.eff * M.PV.sun)} W từ mỗi mét vuông. PV chỉ hoạt động khi Mặt Trời chiếu sáng, nên sản lượng của nó phụ thuộc vào vĩ độ, mùa, thời tiết và giờ trong ngày.</p>
      <p>Hệ thống <b>Mặt Trời chủ động</b> dùng thiết bị cơ khí hoặc điện, như máy bơm và quạt, để thu và dịch chuyển nhiệt của Mặt Trời: các bộ thu trên mái làm nóng nước, hoặc các nhà máy <b>điện Mặt Trời hội tụ</b> có gương hội tụ ánh sáng để tạo hơi nước.</p>
      <p>Thiết kế <b>Mặt Trời thụ động</b> thu nhiệt mà không cần thiết bị nào. Ngôi nhà trong hình, ở ${M.LAT}° N, có các cửa sổ lớn hướng nam, một nền nhà đặc hấp thụ nhiệt ban ngày và tỏa ra ban đêm (khối nhiệt), và một mái hiên. Mặt Trời giữa trưa ở độ cao ${F(M.NOON.winter)}° trên đường chân trời vào đông chí và ${F(M.NOON.summer)}° vào hạ chí (${M.LAT}° ∓ ${M.TILT}° tính từ thiên đỉnh):</p>
      <div class="eq">${tex(String.raw`90^\circ - ${M.LAT}^\circ - ${M.TILT}^\circ = ${F(M.NOON.winter, 2)}^\circ \qquad 90^\circ - ${M.LAT}^\circ + ${M.TILT}^\circ = ${F(M.NOON.summer, 2)}^\circ`)}</div>
      <p>Mái hiên này che nắng cửa sổ khỏi mọi tia Mặt Trời cao hơn ${Math.round(M.SHADE_ELEV)}°: Mặt Trời mùa đông thấp chiếu tới nền nhà; Mặt Trời mùa hè cao thì không.</p>
      <p><b>Được và mất.</b> Năng lượng Mặt Trời không gây ô nhiễm không khí hay thải CO<sub>2</sub> khi hoạt động và có tác động môi trường thấp, nhưng các tấm pin tốn tiền, khai thác kim loại cho chúng có tác động, và các trang trại điện mặt trời lớn có thể làm xáo trộn hệ sinh thái sa mạc.</p>`,
    cam: { target: [ST.solar - 0.2, 1.2, 0], az: 8, el: 8, dist: 36 }, lit: 'sun8', look: {}, scene: 'solar',
    fig: "Một pin mặt trời và một ngôi nhà thụ động",
  },
  {
    kicker: '6.9', title: "Thủy điện", sub: "đập, thủy điện dòng chảy và thủy triều",
    body: `
      <p class="lede">Thủy điện biến năng lượng của nước chuyển động thành điện: nước quay một tuabin, và tuabin quay một máy phát.</p>
      <p><b>Đập.</b> Một con đập chắn ngang sông tạo nên một hồ chứa. Nước rơi từ hồ chứa qua một đường ống, <b>ống dẫn nước áp lực</b>, tới các tuabin ở chân đập: thế năng của nó thành động năng, rồi thành điện. Độ cao nước rơi là <b>cột nước</b>. Mỗi mét khối nước (${k(D.rho)} kg) rơi ${D.h} m nhường</p>
      <div class="eq">${tex(String.raw`mgh = ${k(D.rho)} \times ${D.g} \times ${D.h}`)}</div>
      <div class="eq">${tex(String.raw`= ${k(M.J_PER_M3)}\ \text{J} \approx ${F(M.J_PER_M3 / M.KWH_MJ / 1e6, 2)}\ \text{kWh}`)}</div>
      <p>Đập mô hình trong hình cho ${D.Q} m³ nước mỗi giây đi qua các tuabin có hiệu suất ${pct(D.eff)}: ${pct(D.eff)} × ${k(M.J_PER_M3)} J × ${D.Q} mỗi giây ≈ ${Math.round(M.DAM_MW)} MW. Đập Tam Hiệp của Trung Quốc, lớn nhất, có các tuabin ${k(M.THREE_GORGES_MW)} MW.</p>
      <p>Nhà máy <b>thủy điện dòng chảy</b> đặt tuabin ngay trong dòng chảy của sông với rất ít hoặc không có hồ chứa. Điện <b>thủy triều</b> dùng dòng chảy của thủy triều, vào và ra khỏi một vịnh hay cửa sông, để quay tuabin.</p>
      <p><b>Được và mất.</b> Nhà máy thủy điện không tạo ô nhiễm không khí hay chất thải khi hoạt động và có thể theo kịp nhu cầu bằng cách đổi lưu lượng. Nhưng đập tốn kém để xây. Một hồ chứa làm ngập đất, thung lũng và thị trấn; môi trường sống bị mất hoặc thay đổi; đập chặn các loài cá di cư như cá hồi; và bùn cát từng nuôi sông ở hạ lưu lắng lại phía sau nó.</p>`,
    cam: { target: [ST.hydro + 0.2, 0.2, 0], az: 24, el: 12, dist: 34 }, lit: 'penstock', look: {}, scene: 'hydro',
    fig: "Một đập thủy điện",
  },
  {
    kicker: '6.10', title: "Địa nhiệt", sub: "nhiệt từ bên trong Trái Đất",
    body: `
      <p class="lede">Bên trong Trái Đất nóng, được nung bởi sự phân rã của các nguyên tố phóng xạ và bởi nhiệt còn lại từ lúc hành tinh hình thành. Năng lượng địa nhiệt khai thác nhiệt đó.</p>
      <p><b>Một nhà máy điện địa nhiệt</b> hút nước được đá nóng làm nóng lên qua một giếng khai thác. Ở bề mặt nó bốc thành hơi, quay một tuabin và máy phát. Nước đã nguội được bơm xuống lại qua một giếng bơm ép để được làm nóng lần nữa, nên vòng tuần hoàn trong hình là khép kín. Ở nơi đá nóng nằm nông, nhiệt của nó cũng có thể sưởi ấm trực tiếp các tòa nhà.</p>
      <p><b>Nơi nó hiệu quả.</b> Đá nóng nằm gần bề mặt chủ yếu ở các ranh giới mảng và điểm nóng: Iceland, New Zealand, miền tây Hoa Kỳ, Kenya, Indonesia. Iceland, nằm trên Dãy núi giữa Đại Tây Dương, lấy khoảng ${M.ICELAND.elec}% điện và khoảng ${M.ICELAND.heat}% nhiệt sưởi ấm nhà từ năng lượng địa nhiệt (Cơ quan Năng lượng Quốc gia Iceland, 2020).</p>
      <p><b>Được và mất.</b> Năng lượng địa nhiệt là tái tạo miễn là nước được bơm ngược xuống và đá không bị làm nguội nhanh hơn tốc độ nó nóng lại. Một nhà máy thải ít CO<sub>2</sub> hơn nhiều so với nhà máy nhiên liệu hóa thạch và chạy cả ngày lẫn đêm. Nhưng khoan sâu rất tốn kém, và ở phần lớn thế giới nhiệt nằm quá sâu để tiếp cận với chi phí rẻ. Nước nóng có thể thải <b>hydrogen sulfide</b> (H<sub>2</sub>S), một chất khí độc có mùi trứng thối.</p>`,
    cam: { target: [ST.geo, 0.4, 0], az: 10, el: 8, dist: 36 }, lit: 'geowells', look: {}, scene: 'geo',
    fig: "Một nhà máy điện địa nhiệt",
  },
  {
    kicker: '6.11', title: "Pin nhiên liệu hydrogen", sub: "hydrogen và oxygen thành nước và điện",
    body: `
      <p class="lede">Pin nhiên liệu kết hợp hydrogen với oxygen từ không khí để tạo nước, và giải phóng năng lượng dưới dạng điện chứ không phải ngọn lửa.</p>
      <div class="eq">${tex(String.raw`\mathrm{2\,H_2 + O_2 \rightarrow 2\,H_2O}`)}</div>
      <p><b>Cách hoạt động.</b> Ở <b>anode</b>, một chất xúc tác tách mỗi H<sub>2</sub> thành hai proton (H<sup>+</sup>) và hai electron. <b>Màng</b> giữa các điện cực chỉ cho proton đi qua, nên các electron phải đi vòng qua mạch ngoài, qua một động cơ hay bóng đèn: đó là dòng điện. Ở <b>cathode</b>, electron, proton và oxygen kết hợp thành nước. Một tế bào cho khoảng ${M.CELL.volts} V; một chồng chúng mắc nối tiếp cấp điện cho một chiếc xe hay một tòa nhà.</p>
      <p><b>Được và mất.</b> Khí thải duy nhất là nước: không có CO<sub>2</sub> hay chất ô nhiễm không khí tại nơi sử dụng. Nhưng hydrogen không phải là nguồn năng lượng; nó là chất mang năng lượng, và tạo ra nó tốn năng lượng. Khoảng ${M.H2_FROM_GAS}% hydrogen của Hoa Kỳ được làm từ khí tự nhiên, thải CO<sub>2</sub> (US DOE). Hydrogen làm bằng cách tách nước với điện từ gió hay Mặt Trời thì sạch, nhưng đắt hơn. Pin nhiên liệu và chất xúc tác của chúng đắt, và hydrogen khó lưu trữ và vận chuyển.</p>`,
    cam: { target: [ST.cell, 0.8, 0], az: 8, el: 8, dist: 26 }, lit: 'protons', look: {}, scene: 'cell',
    fig: "Một pin nhiên liệu hydrogen",
  },
  {
    kicker: '6.12', title: "Năng lượng gió", sub: "không khí chuyển động quay một tuabin",
    body: `
      <p class="lede">Một tuabin gió biến động năng của không khí chuyển động thành điện. Gió quay các cánh; rotor quay một trục, thường qua hộp số, và một máy phát trong <b>vỏ động cơ (nacelle)</b> chuyển cơ năng đó thành điện năng.</p>
      <p><b>Đường cong công suất.</b> Dưới tốc độ <b>khởi động</b> (${M.TURB.cutIn} m/s với tuabin ${M.TURB.P} MW mô hình trong hình), tuabin không tạo ra gì. Sau đó sản lượng tăng vọt, vì công suất của gió tăng theo lập phương tốc độ của nó: tốc độ gió gấp đôi mang công suất gấp 2<sup>3</sup> = 8 lần. Ở tốc độ <b>định mức</b> (${M.TURB.rated} m/s), nó đạt công suất tối đa và giữ nguyên ở đó. Trên tốc độ <b>ngắt</b> (${M.TURB.cutOut} m/s) nó dừng lại để tự bảo vệ.</p>
      <p>Tuabin được đặt ở nơi gió mạnh và đều: đồng bằng trống, sườn núi và ngoài khơi. Gió tạo ra ${M.US_WIND}% điện của Hoa Kỳ năm 2023 (EIA).</p>
      <p><b>Được và mất.</b> Gió là tái tạo và sạch: không nhiên liệu, không ô nhiễm không khí, không CO<sub>2</sub> khi chạy, và đất nông nghiệp dưới các tuabin vẫn canh tác được. Nhưng nó gián đoạn, cần đất và đường dây truyền tải, và chim cùng dơi bị giết khi bay vào các cánh quay. Một số người phản đối tiếng ồn và cảnh quan.</p>`,
    cam: { target: [ST.wind - 0.6, 0.4, 0], az: 16, el: 6, dist: 38 }, lit: 'rotor', look: {}, scene: 'wind',
    fig: "Một tuabin gió và đường cong công suất của nó",
  },
  {
    kicker: '6.13', title: "Bảo tồn năng lượng", sub: "năng lượng rẻ nhất là năng lượng không dùng",
    body: `
      <p class="lede">Dùng ít năng lượng hơn cho cùng kết quả tiết kiệm tiền và giảm ô nhiễm từ mọi nguồn cùng lúc.</p>
      <p><b>Ở nhà.</b> Một ngôi nhà mất nhiệt qua tường, mái và cửa sổ với tốc độ tỉ lệ thuận với chênh lệch nhiệt độ giữa trong và ngoài. Hạ nhiệt độ bộ điều nhiệt, nhất là ban đêm hoặc khi đi vắng, thu hẹp chênh lệch đó (các mũi tên đỏ trong hình). Trong ngôi nhà mô hình, với ${H.out} °C bên ngoài, hạ bộ điều nhiệt từ ${H.day} °C xuống ${H.night} °C trong ${H.hours} giờ tiết kiệm được</p>
      <div class="eq">${tex(String.raw`\frac{${H.hours}\ \text{h} \times (${H.day} - ${H.night})\,{}^\circ\text{C}}{24\ \text{h} \times (${H.day} - ${H.out})\,{}^\circ\text{C}} \approx ${F(100 * M.SAVE_FRAC)}\%`)}</div>
      <p>năng lượng dùng để sưởi.</p>
      <p>Các biện pháp khác: cách nhiệt và cửa sổ kín, dùng ít nước nóng hơn, thiết bị tiết kiệm năng lượng, và cảnh quan bảo tồn năng lượng (cây che bóng ở phía nắng, hàng cây chắn gió ở phía gió).</p>
      <p><b>Chiếu sáng.</b> Một bóng đèn sợi đốt biến khoảng ${pct(M.INC_HEAT)} năng lượng của nó thành nhiệt. Một đèn LED cho cùng ánh sáng từ ${B.led} W thay vì ${B.inc} W. Dùng ${B.hours} giờ mỗi ngày trong một năm:</p>
      <div class="eq">${tex(String.raw`${B.inc}\ \text{W} \times ${B.hours}\ \text{h} \times ${B.days} = ${k(B.inc * B.hours * B.days)}\ \text{Wh} = ${F(incKwh)}\ \text{kWh}`)}</div>
      <div class="eq">${tex(String.raw`${B.led}\ \text{W} \times ${B.hours}\ \text{h} \times ${B.days} = ${F(ledKwh)}\ \text{kWh}`)}</div>
      <p>Với $${F(B.price, 2)} mỗi kWh (trung bình của Hoa Kỳ, 2023, EIA), đó là $${F(incKwh * B.price, 2)} so với $${F(ledKwh * B.price, 2)} một năm cho một bóng đèn.</p>
      <p><b>Ở quy mô lớn.</b> Nâng mức tiết kiệm nhiên liệu của xe; chuyển sang xe chạy pin và xe hybrid; mở rộng giao thông công cộng; và xây các tòa nhà xanh, với cách nhiệt tốt, thiết kế Mặt Trời thụ động, sưởi và làm mát hiệu quả, và mái xanh.</p>`,
    cam: { target: [ST.save + 0.4, 0, 0], az: 10, el: 10, dist: 34 }, lit: 'heatloss', look: {}, scene: 'save',
    fig: "Tiết kiệm nhiệt và ánh sáng",
  },
];

const c = (s, key) => M.clk(s, key);
const rk = M.RANKS;
export const PLATES = {
  ground1: { text: "Lớp đá phủ trên một vỉa than, tới được bằng một hầm lò.", facts: () => [] },
  seam: { text: "Than: một trữ lượng cố định phải mất hàng triệu năm để hình thành. Mỗi khối được khai thác lại làm còn ít đi.", facts: s => [["khối còn lại", `${M.blocksLeft(c(s, 'stock'))} of ${M.STOCK.blocks}`]] },
  mined: { text: "Than trên đường lên khỏi hầm lò, để bị đốt trong vài thập kỷ. Nó sẽ không được bù lại trong bất kỳ thang thời gian nào của con người: không tái tạo.", facts: s => [["đã khai thác trong vòng này", `${M.STOCK.blocks - M.blocksLeft(c(s, 'stock'))}`]] },
  forest: { text: "Một lô rừng gỗ là tái tạo nhưng có thể cạn kiệt: nó chỉ tồn tại khi cây bị chặt không nhanh hơn tốc độ mọc lại. Ở đây mỗi lần một cây bị đốn thì một cây khác đã lớn trở lại.", facts: s => [["cây đã lớn hoàn toàn", `${M.treesStanding(c(s, 'stock'))} of ${M.STOCK.trees}`]] },
  sun1: { text: "Ánh sáng Mặt Trời là không cạn kiệt: một tấm pin mặt trời dùng nó không làm người khác, hay ngày mai, còn ít hơn.", facts: () => [] },
  developed: { text: "Hoa Kỳ và Đức dùng nhiều năng lượng hơn hẳn trên mỗi người so với các nước đang phát triển, dù mức dùng của họ đã giảm từ năm 2000.", facts: s => { const w = M.yearW(c(s, 'use')); return P.filter(p => p.dev).map(p => [p.name, `${GJ(M.perCap(p, w))} GJ`]); } },
  developing: { text: "Trung Quốc và Ấn Độ: khi họ công nghiệp hóa, mức dùng năng lượng trên mỗi người tăng, chủ yếu từ than.", facts: s => { const w = M.yearW(c(s, 'use')); return P.filter(p => !p.dev).map(p => [p.name, `${GJ(M.perCap(p, w))} GJ`]); } },
  worldavg: { text: "Mức trung bình thế giới năm 2023: tổng năng lượng sơ cấp chia cho mọi người đang sống.", facts: () => [["trên mỗi người", `${M.WORLD_GJ} GJ`]] },
  mix: { text: "Năng lượng sơ cấp của thế giới năm 2023, theo nguồn, đúng tỉ lệ. Dầu, than và khí (các khối tối) chiếm ưu thế.", facts: () => [['total', `${M.MIX_TOTAL} EJ`], ["nhiên liệu hóa thạch", pct(M.FOSSIL_SHARE)]] },
  ...Object.fromEntries(rk.map(r => [r.key, { text: { plant: "Thực vật chết chất đống trong một đầm lầy, nơi bùn ngập nước ngăn oxygen vào.", peat: "Than bùn: chất thực vật phân hủy một phần. Nó có thể được cắt, phơi khô và đốt.", lignite: "Than non: than nâu mềm, còn ướt; hạng thấp nhất và ít nhiệt nhất trên mỗi kilogram.", sub: "Than á bitum: nhiều carbon hơn, ít nước hơn than non.", bit: "Than bitum: bị chôn sâu hơn và nóng hơn; phần lớn điện của thế giới đến từ nó.", anth: "Than antraxit: loại than cứng nhất, nhiều carbon nhất, nhiều nhiệt nhất trên mỗi kilogram, và hiếm nhất." }[r.key], facts: () => r.c ? [['carbon', `${r.c[0]}–${r.c[1]}%`]] : [['carbon', "chưa thành than"]] }])),
  burial: { text: "Chôn sâu hơn nghĩa là nhiều nhiệt hơn (đỏ) và sức nặng của đá phía trên lớn hơn (xám). Cùng nhau chúng đẩy nước ra và làm cô đặc carbon.", facts: s => [["lớp này", rk[Math.min(Math.floor(M.U(c(s, 'coal'), 'coal') * rk.length), rk.length - 1)].name]] },
  carbon: { text: "Hàm lượng carbon của mỗi loại than khi khai thác, phần trăm theo khối lượng (EIA). Các khoảng giá trị ít chồng lấn: hạng than đi theo carbon.", facts: () => rk.filter(r => r.c).map(r => [r.name, `${r.c[0]}–${r.c[1]}%`]) },
  basement: { text: "Đá kết tinh cổ bên dưới các lớp trầm tích: dầu không hình thành trong nó.", facts: () => [] },
  source: { text: "Đá phiến giàu sinh vật phù du bị chôn vùi. Bị nung ở độ sâu hàng triệu năm, chất hữu cơ của nó thành dầu và khí.", facts: () => [] },
  reservoir: { text: "Cát kết có các lỗ rỗng thông nhau, như miếng bọt biển: dầu và khí có thể di chuyển qua nó và tụ lại trong đó.", facts: () => [] },
  cap: { text: "Một lớp không thấm (đá phiến hoặc muối) bịt kín bể chứa. Không có nó, dầu sẽ trồi lên bề mặt và mất đi.", facts: () => [] },
  over: { text: "Đá trẻ hơn lắng đọng bên trên, về sau cùng các lớp bên dưới bị uốn thành một vòm: một nếp lồi.", facts: () => [] },
  pool: { text: "Cái bẫy: dầu và khí bị giữ dưới lớp đá chắn ở đỉnh nếp uốn, nổi trên nước, khí ở trên dầu.", facts: () => [['oil', `trữ lượng đã xác minh lớn nhất thế giới: ${M.RESERVES.oil[0][0]} ${F(M.RESERVES.oil[0][1])}%`]] },
  well1: { text: "Một giếng khoan vào đỉnh cái bẫy tới được khí và dầu.", facts: () => [] },
  migrate: { text: "Dầu và khí nhẹ hơn nước trong các lỗ rỗng của đá, nên chúng trồi lên, qua cát kết và dọc theo nếp uốn tới điểm cao nhất.", facts: () => [] },
  soil5: { text: "Đất và đá rời ở bề mặt.", facts: () => [] },
  aquifer: { text: "Một tầng chứa nước: đá chứa nước ngầm, thường là nước uống của một thị trấn. Vỏ giếng đi xuyên qua nó.", facts: () => [] },
  rock5: { text: "Trong một mỏ khí thực tế, đá phiến nằm sâu hàng nghìn mét, thấp hơn nhiều so với tầng chứa nước.", facts: () => [] },
  shale: { text: "Đá phiến giữ khí trong các lỗ rỗng nhỏ li ti không thông nhau, nên khí không thể chảy tới một giếng thông thường.", facts: () => [] },
  frackwell: { text: "Giếng chuyển từ thẳng đứng sang nằm ngang để chạy hàng kilômét dọc theo lớp đá phiến mỏng. Dung dịch được bơm xuống dọc theo nó dưới áp suất cao.", facts: s => [['pumping', pct(M.frackPhase(c(s, 'frack')).pump)]] },
  fractures: { text: "Áp suất làm nứt đá phiến; cát trong dung dịch chèn các vết nứt mở để khí chảy ra.", facts: () => [['fluid', `${M.FLUID.water}% nước, ${M.FLUID.sand}% cát, ${M.FLUID.chem}% hóa chất`]] },
  gasflow: { text: "Khí tự nhiên (methane) chảy lên giếng và dọc đường ống để được đốt.", facts: s => [['flowing', pct(M.frackPhase(c(s, 'frack')).gas)]] },
  risks: { text: "Nước ngầm bị ô nhiễm ở nơi vỏ giếng rò rỉ vào tầng chứa nước; các hợp chất hữu cơ dễ bay hơi thoát ra từ giếng và từ nước hồi lưu chứa ở bề mặt.", facts: () => [] },
  plant5: { text: "Khí cháy dưới nồi hơi; hơi nước quay tuabin và máy phát; hơi được ngưng tụ và bơm trở lại. Khoảng hai phần ba năng lượng của nhiên liệu thoát ra dưới dạng nhiệt thải.", facts: () => [['efficiency', pct(M.PLANT_EFF)]] },
  vessel: { text: "Bình lò phản ứng bằng thép. Nước chảy qua lõi mang nhiệt ra để tạo hơi, và làm chậm các neutron để chúng phân chia U-235 dễ hơn.", facts: () => [] },
  fuel: { text: "Thanh nhiên liệu: các chồng viên uranium oxide, được làm giàu đến vài phần trăm U-235.", facts: () => [["chu kì bán rã của U-235", `${k(M.HALF.u235 / 1e6)} triệu năm`]] },
  control: { text: "Thanh điều khiển hấp thụ neutron. Hạ vào lõi, chúng làm chậm phản ứng dây chuyền; nâng lên, chúng để nó tăng tốc.", facts: () => [] },
  fission: { text: "Một neutron va vào U-235; hạt nhân tách thành hai mảnh và giải phóng năng lượng cùng neutron.", facts: () => [["năng lượng mỗi lần phân hạch", `khoảng ${M.FISSION.mev} MeV`], ["neutron được giải phóng", "2 hoặc 3"]] },
  neutrons: { text: "Mỗi lần phân hạch giải phóng hai hoặc ba neutron. Một neutron đi tiếp phân chia một hạt nhân khác; các neutron còn lại bị hấp thụ, ở đây bởi một thanh điều khiển, hoặc thoát ra ngoài.", facts: () => [] },
  decay: { text: `Cesium-137 từ nhiên liệu đã qua sử dụng: một nửa của nó phân rã sau mỗi ${M.HALF.cs137} năm.`, facts: s => { const t = M.decayT(c(s, 'nuke')); return [['years', F(t, 0)], ['left', `${F(100 * M.remaining(t))}%`]]; } },
  farm: { text: "Ngô hấp thụ CO₂ qua quang hợp khi lớn lên.", facts: () => [] },
  ethanol: { text: "Nấm men lên men đường của ngô thành ethanol; chưng cất, tốn nhiều nhiệt, tách nó khỏi nước.", facts: () => [] },
  car: { text: "Một động cơ đốt ethanol trả CO₂ về không khí, chính là carbon mà ngô đã hấp thụ.", facts: () => [] },
  air7: { text: "Khí quyển: carbon rời khỏi nó để vào ngô và trở lại từ chiếc xe.", facts: () => [] },
  cloop: { text: "Carbon trong ethanol đi vòng quanh một vòng khép kín, nên đốt nó không thêm carbon mới vào không khí.", facts: () => [] },
  fossil7: { text: "Năng lượng hóa thạch dùng để canh tác và chưng cất: dầu diesel, phân bón làm từ khí tự nhiên, nhiệt cho các nồi chưng. Carbon này là mới đối với không khí.", facts: () => [["năng lượng thu ra trên mỗi đơn vị bỏ vào", `${M.EROI}`]] },
  eroi: { text: "Tỉ suất năng lượng thu về trên năng lượng đầu tư của ethanol ngô (USDA, 2002): thấp, nên mức lợi thực nhỏ.", facts: () => [['in', '1.00'], ['out', `${M.EROI}`]] },
  pvcell: { text: "Hai lớp silicon, loại n trên loại p. Ánh sáng giải phóng electron ở lớp tiếp giáp giữa chúng và lớp tiếp giáp đẩy chúng ra mạch.", facts: () => [['efficiency', pct(M.PV.eff)], ["nắng đầy đủ", `${k(M.PV.sun)} W/m²`]] },
  photons: { text: "Ánh sáng Mặt Trời đến dưới dạng photon. Mỗi photon được hấp thụ có thể giải phóng một electron.", facts: () => [] },
  current: { text: "Electron bị đẩy vòng quanh mạch, qua bóng đèn, rồi trở lại tế bào: dòng điện một chiều.", facts: () => [] },
  house8: { text: "Một ngôi nhà Mặt Trời thụ động: kính hướng nam, nền nhà đặc tích nhiệt, và không có máy bơm hay quạt.", facts: s => [["ánh nắng trên nền nhà", M.sunElev(c(s, 'solar')) > M.SHADE_ELEV ? "không, bị che" : 'yes']] },
  overhang: { text: "Được tính kích thước để Mặt Trời mùa hè cao không chiếu vào cửa sổ trong khi Mặt Trời mùa đông thấp chiếu vào bên dưới nó.", facts: () => [["che nắng phía trên", `${Math.round(M.SHADE_ELEV)}°`]] },
  sun8: { text: `Mặt Trời giữa trưa ở ${M.LAT}° N di chuyển giữa độ cao ${F(M.NOON.winter)}° trên đường chân trời vào đông chí và ${F(M.NOON.summer)}° vào hạ chí.`, facts: s => [["độ cao giữa trưa", `${F(M.sunElev(c(s, 'solar')))}°`]] },
  dam: { text: "Một con đập bê tông giữ dòng sông lại và nâng mực nước lên, nên nước có quãng rơi xa hơn.", facts: () => [['head', `${D.h} m`]] },
  lake9: { text: "Hồ chứa làm ngập thung lũng phía sau đập: môi trường sống mất đi, đường di cư của cá bị chặn, bùn cát bị giữ lại.", facts: () => [] },
  hturb: { text: "Nước rơi quay tuabin; trục của nó quay máy phát ở phía trên.", facts: () => [['flow', `${D.Q} m³/s`], ['power', `${Math.round(M.DAM_MW)} MW`]] },
  penstock: { text: "Ống dẫn nước áp lực đưa nước từ hồ chứa xuống qua đập. Thế năng của nó thành động năng.", facts: () => [["năng lượng mỗi m³", `${k(M.J_PER_M3)} J`]] },
  crust10: { text: "Lớp vỏ phía trên vùng nóng.", facts: () => [] },
  hot: { text: "Đá nóng được macma làm nóng từ bên dưới, gần ranh giới mảng hoặc điểm nóng.", facts: () => [] },
  geowells: { text: "Nước lạnh (xanh) đi xuống giếng bơm ép, được làm nóng trong đá nóng, và đi lên giếng khai thác dưới dạng hơi và nước nóng (đỏ).", facts: () => [] },
  geoplant: { text: "Hơi quay tuabin và máy phát; sau đó nó được làm nguội và bơm trở xuống.", facts: () => [["Điện của Iceland từ địa nhiệt", `khoảng ${M.ICELAND.elec}%`]] },
  h2s: { text: "Hydrogen sulfide từ nước sâu: độc, và có mùi trứng thối.", facts: () => [] },
  anode: { text: "Ở anode, một chất xúc tác tách H₂ thành proton và electron.", facts: () => [] },
  cathode: { text: "Ở cathode, oxygen, proton và electron kết hợp thành nước.", facts: () => [] },
  membrane: { text: "Màng trao đổi proton cho proton đi qua nhưng không cho electron, buộc electron đi vòng qua mạch ngoài.", facts: () => [] },
  circuit: { text: "Mạch ngoài: các electron chảy từ anode tới cathode qua tải chính là dòng điện.", facts: () => [["trên mỗi tế bào", `khoảng ${M.CELL.volts} V`]] },
  h2: { text: "Khí hydrogen, nhiên liệu. Phần lớn ngày nay được làm từ khí tự nhiên.", facts: () => [["hydrogen của Hoa Kỳ từ khí tự nhiên", `khoảng ${M.H2_FROM_GAS}%`]] },
  o2: { text: "Oxygen từ không khí.", facts: () => [] },
  protons: { text: "Proton (H⁺) đi qua màng từ anode sang cathode.", facts: () => [['product', "chỉ có nước"]] },
  tower: { text: "Một tháp cao nâng rotor lên vùng gió nhanh hơn, đều hơn.", facts: () => [] },
  nacelle: { text: "Vỏ máy chứa hộp số, làm tăng tốc độ của rotor chậm, và máy phát, biến chuyển động quay thành điện.", facts: () => [] },
  rotor: { text: "Các cánh quạt bắt động năng của gió và làm rotor quay.", facts: s => { const v = M.windV(c(s, 'wind')); return [['wind', `${F(v)} m/s`], ['power', `${F(M.power(v), 2)} MW`]]; } },
  wind12: { text: "Không khí chuyển động. Công suất nó mang tăng theo lập phương tốc độ của nó.", facts: s => [['wind', `${F(M.windV(c(s, 'wind')))} m/s`]] },
  pcurve: { text: "Công suất đầu ra theo tốc độ gió của một tuabin mô hình 3 MW: bằng không dưới tốc độ khởi động, tăng dốc theo lập phương, phẳng ở công suất định mức, ngắt khi vượt tốc độ cắt.", facts: () => [['cut-in', `${M.TURB.cutIn} m/s`], ['rated', `${M.TURB.rated} m/s`], ['cut-out', `${M.TURB.cutOut} m/s`]] },
  house13: { text: "Một ngôi nhà vào mùa đông. Mỗi watt nhiệt rò rỉ ra ngoài phải được máy sưởi bù lại.", facts: () => [['outside', `${H.out} °C`]] },
  furnace: { text: "Lò sưởi đốt nhiên liệu (hoặc bơm nhiệt dùng điện) để bù lượng nhiệt đã mất.", facts: () => [] },
  thermostat: { text: `Đặt ở ${H.day} °C ban ngày và ${H.night} °C trong ${H.hours} giờ ban đêm.`, facts: s => [["đặt ở", `${F(M.thermo(c(s, 'save')))} °C`]] },
  heatloss: { text: "Nhiệt thoát ra qua tường, mái và cửa sổ tỉ lệ với chênh lệch trong–ngoài. Mức cài đặt thấp hơn nghĩa là các mũi tên ngắn hơn.", facts: s => [["mất nhiệt so với ban ngày", pct((M.thermo(c(s, 'save')) - H.out) / (H.day - H.out))]] },
  bulbs: { text: "Hai bóng đèn cho cùng ánh sáng. Đèn LED dùng một phần nhỏ công suất.", facts: () => [["đèn sợi đốt, một năm", `${F(incKwh)} kWh`], ["đèn LED, một năm", `${F(ledKwh)} kWh`]] },
  bulbheat: { text: "Phần lớn năng lượng của bóng đèn sợi đốt thoát ra dưới dạng nhiệt, không phải ánh sáng.", facts: () => [["dưới dạng nhiệt", `about ${pct(M.INC_HEAT)}`]] },
};
