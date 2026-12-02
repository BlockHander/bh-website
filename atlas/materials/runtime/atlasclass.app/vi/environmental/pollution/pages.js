// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 292.4, 8,776
const pct = x => `${Math.round(x * 100)}%`;
const S = M.SAG, W = M.WETLAND, G = M.GULF, T = M.TEST, D = M.DR;
const ppm = i => +M.ppm(i).toPrecision(2);
const mst = n => M.MSW.find(r => r[0] === n)[1];
const st = key => M.STAGES.find(s => s.key === key).bod;

export const PAGES = [
  {
    kicker: "Chương 8", title: "Ô nhiễm thủy vực và đất", sub: "những gì ta thải ra, chúng đi đâu, chúng gây ra gì",
    body: `
      <p class="lede">Ô nhiễm là bất kì chất hay năng lượng nào do con người thải ra gây hại cho sinh vật hoặc nơi chúng sống. Chương này theo dõi nó vào nước và lên đất, rồi vào lưới thức ăn và vào chính chúng ta.</p>
      <p>Kim tự tháp trong hình là một chuỗi thức ăn mẫu trong một cái hồ. Thực vật phù du mang ${ppm(0)} ppm (phần triệu) một chất độc bền vững. Mỗi bậc phía trên chứa khối lượng sống bằng một phần mười bậc dưới, nhưng vẫn giữ lại gần như toàn bộ chất độc nó ăn vào. Trong mô hình này, nồng độ tăng ${M.FACTOR} lần ở mỗi bước, đến ${ppm(3)} ppm ở các loài chim ăn cá trên đỉnh.</p>
      <p>Chương bắt đầu với việc ô nhiễm đến từ đâu và nó làm gì với sông, đất ngập nước, hồ và vùng ven biển. Sau đó nó chuyển sang các hóa chất hoạt động như hormone, tồn tại hàng chục năm, hoặc tập trung dần lên chuỗi thức ăn. Tiếp theo là chất thải ta tạo ra và cách ta xử lí: bãi chôn lấp, tái chế, nhà máy xử lí nước thải. Chương kết thúc với cách đo độc tính và cách ô nhiễm cùng mầm bệnh ảnh hưởng đến sức khỏe con người.</p>`,
    cam: { target: [ST.biomag + 1.4, 0, 0], az: 22, el: 14, dist: 45 }, lit: 'toxin', look: {}, scene: 'biomag',
    fig: "Một chất độc đi lên chuỗi thức ăn",
  },
  {
    kicker: '8.1', title: "Các nguồn ô nhiễm", sub: "nguồn điểm và nguồn phân tán",
    body: `
      <p class="lede">Một chất ô nhiễm đến nước hoặc đất hoặc từ một nơi bạn có thể chỉ ra, hoặc từ nhiều nơi rải khắp cảnh quan.</p>
      <p>Một <b>nguồn điểm</b> là một nguồn đơn lẻ, xác định được: ống xả của một nhà máy, cửa xả của một nhà máy xử lý nước thải, một ống khói. Trong hình, đó là luồng khói màu đỏ, toàn bộ rời đi từ một ống.</p>
      <p>Một <b>nguồn phân tán</b> thì lan rộng: ô nhiễm đến từ một diện tích rộng, không có một nơi duy nhất nó đi vào. Mưa rửa trôi phân bón, phân chuồng và thuốc trừ sâu khỏi các cánh đồng, và dầu, muối rải đường, chất thải thú cưng và rác khỏi đường phố và bãi cỏ. Đất trống ở công trường xây dựng bị cuốn đi dưới dạng bùn cát. Trong hình, dòng chảy bề mặt màu xanh lam thấm vào dọc suốt các cánh đồng.</p>
      <p><b>Vì sao quan trọng.</b> Một nguồn điểm dễ tìm, đo và quản lý. Theo Đạo luật Nước Sạch của Hoa Kỳ (1972), bất kỳ ai xả từ một nguồn điểm vào nước mặt đều cần một giấy phép giới hạn những gì được phép thải. Ô nhiễm phân tán khó truy nguồn và kiểm soát hơn, nên hiện là nguyên nhân lớn hơn gây ô nhiễm sông và hồ ở Hoa Kỳ. Nó được giảm bằng cách thay đổi sử dụng đất: dải đệm thực vật dọc theo suối, bón ít phân hơn, cây phủ đất và mặt lát thấm nước.</p>`,
    cam: { target: [ST.sources + 0.6, 0, 0.6], az: 18, el: 40, dist: 36 }, lit: 'pipe', look: {}, scene: 'sources',
    fig: "Nguồn điểm và nguồn phân tán",
  },
  {
    kicker: '8.2', title: "Tác động của con người lên hệ sinh thái", sub: "giới hạn chịu đựng, dầu, bùn cát, kim loại và chỗ võng oxygen",
    body: `
      <p class="lede">Mỗi sinh vật có một <b>khoảng chịu đựng</b> đối với một chất ô nhiễm. Ngoài khoảng tối ưu, nó bị stress: sinh trưởng ít hơn và sinh sản ít hơn, và vượt quá giới hạn thì chết.</p>
      <p><b>Đường cong võng oxygen</b> vẽ oxygen hòa tan (DO) theo khoảng cách bên dưới một nguồn chất thải hữu cơ, như một cửa xả nước thải. Vi sinh vật phân giải chất thải dùng oxygen; <b>nhu cầu oxygen sinh hóa</b> (BOD) của nó là lượng oxygen chúng sẽ lấy. Bên dưới cửa xả, oxygen bị dùng nhanh hơn không khí có thể bổ sung, và DO võng xuống. Khi chất thải cạn dần, oxygen hòa tan từ không khí lại thắng thế và dòng sông hồi phục.</p>
      <p><b>Hình</b> là một con sông mô hình. Tại cửa xả, BOD vọt lên ${S.L0} mg/L. Oxygen xuống thấp nhất ${F(M.SAG_MIN)} mg/L ở khoảng ${Math.round(M.SAG_XC)} km về hạ lưu, và duy trì dưới ${M.FISH_MIN} mg/L, mức mà nhiều loài cá bị stress, từ khoảng ${Math.round(M.SAG_LOW[0])} km đến ${Math.round(M.SAG_LOW[1])} km. Cá rời đi hoặc chết trong đoạn đó; các loài giun và vi khuẩn chịu đựng tốt phát triển mạnh.</p>
      <p><b>Các tác động khác.</b></p>
      <ul>
        <li><b>Rạn san hô</b> bị hủy hoại bởi đại dương ấm lên, dòng chảy mang bùn cát và các hoạt động đánh bắt mang tính hủy diệt.</li>
        <li><b>Sự cố tràn dầu</b> như Deepwater Horizon (Vịnh Mexico, 2010) giết các sinh vật biển bằng các hydrocarbon độc và bằng cách phủ lên lông chim và bộ lông thú. Dầu dạt vào bờ gây hại cho nghề cá và du lịch.</li>
        <li><b>Vùng chết</b> là những khu vực đại dương thiếu oxygen do ô nhiễm chất dinh dưỡng (8.5).</li>
        <li><b>Kim loại nặng</b> từ khai khoáng, công nghiệp và đốt nhiên liệu hóa thạch có thể đến nước ngầm và nước uống. Đốt than thải ra <b>thủy ngân</b>, lắng xuống nước.</li>
        <li><b>Rác</b> trong nước làm nghẹt và tắc ruột của động vật và đưa các chất độc vào chuỗi thức ăn.</li>
        <li><b>Bùn cát</b> làm nước đục, giảm ánh sáng đến sinh vật sản xuất và che con mồi khỏi những kẻ săn mồi dùng thị giác. Khi lắng xuống, nó có thể phủ ngạt trứng cá.</li>
      </ul>`,
    cam: { target: [ST.sag - 0.5, -0.2, 0], az: -6, el: 4, dist: 33 }, lit: 'docurve', look: {}, scene: 'sag',
    fig: "Đường cong võng oxygen",
  },
  {
    kicker: '8.3', title: "Chất gây rối loạn nội tiết", sub: "các hóa chất giả danh hormone",
    body: `
      <p class="lede">Hệ nội tiết điều khiển sinh trưởng, phát triển và sinh sản bằng hormone: các tín hiệu hóa học tác động lên tế bào có thụ thể tương ứng. Một <b>chất gây rối loạn nội tiết</b> là hóa chất can thiệp vào hệ đó.</p>
      <p><b>Hình.</b> Một tế bào chỉ đáp lại hormone (màu xanh lam) khi hormone gắn vào một trong các thụ thể của nó; thụ thể đã gắn bật các gene. Một <b>chất giả hormone</b> (màu đỏ) có hình dạng đủ gần để gắn vào cùng thụ thể, nên bật đáp ứng khi cơ thể chưa yêu cầu. Các chất gây rối loạn khác <b>chặn</b> thụ thể, khiến hormone thật không thể hoạt động, hoặc thay đổi lượng hormone mà cơ thể tạo ra hay phân hủy.</p>
      <p><b>Tác động.</b> Vì hormone điều khiển sự phát triển, liều nhỏ vào sai thời điểm có thể gây tác động lớn. Các chất gây rối loạn nội tiết liên quan đến dị tật bẩm sinh, rối loạn phát triển và mất cân bằng giới tính ở cá và động vật hoang dã khác: người ta đã tìm thấy cá đực có tế bào trứng trong tinh hoàn ở hạ lưu các cửa xả nước thải và dòng chảy từ trang trại.</p>
      <p><b>Ví dụ</b> gồm thuốc diệt cỏ atrazine, thuốc trừ sâu DDT, PCB, bisphenol A (BPA) trong một số loại nhựa, phthalate làm mềm nhựa, và estrogen tổng hợp từ thuốc tránh thai, đi qua xử lý nước thải vào các con sông.</p>`,
    cam: { target: [ST.endo, 0.4, 0], az: 0, el: 8, dist: 28 }, lit: 'mimic', look: {}, scene: 'endo',
    fig: "Một hormone và chất giả hormone của nó",
  },
  {
    kicker: '8.4', title: "Tác động của con người lên đất ngập nước và rừng ngập mặn", sub: "các dịch vụ mà chúng ta làm cạn đi",
    body: `
      <p class="lede">Đất ngập nước là vùng đất bão hòa nước ít nhất trong một phần của năm: đầm lầy, đầm, bãi lầy than bùn. Rừng ngập mặn là những cây chịu mặn tạo thành rừng dọc các bờ biển nhiệt đới.</p>
      <p><b>Dịch vụ hệ sinh thái.</b> Đất ngập nước làm sạch nước: thực vật và trầm tích giữ lại chất ô nhiễm và chất dinh dưỡng và làm chậm nước để bùn cát lắng xuống. Chúng trữ nước lũ và thả ra từ từ, nạp cho nước ngầm, và cung cấp môi trường sống và nơi ươm cho cá, chim và động vật không xương sống. Rừng ngập mặn bảo vệ bờ biển khỏi nước dâng do bão và xói mòn, và bộ rễ chằng chịt của chúng che chở cho cá con.</p>
      <p><b>Hình.</b> Một đợt sóng bão đi qua ${M.WAVE.belt} m rừng ngập mặn. Các rễ chống cản dòng nước chuyển động, và sóng đến bờ ở mức ${pct(M.WAVE.keep)} chiều cao của nó trong mô hình này. Mức giảm đo được qua ${M.WAVE.belt} m rừng ngập mặn dao động từ khoảng 13% đến 66%.</p>
      <p><b>Mối đe dọa.</b> Đất ngập nước và rừng ngập mặn bị tháo nước và lấp để phát triển thương mại và làm trang trại, bị phá để làm trại nuôi tôm, bị ngập hoặc bị thiếu nước do các đập, và bị suy thoái do đánh bắt quá mức và các chất ô nhiễm từ dòng chảy nông nghiệp và công nghiệp.</p>
      <p><b>Mất mát.</b> 48 bang liền kề phía dưới của Hoa Kỳ có khoảng ${W.before} triệu mẫu Anh đất ngập nước vào những năm 1780 và khoảng ${W.after} triệu vào những năm 1980:</p>
      <div class="eq">${tex(String.raw`\%\ \text{change} = \frac{${W.after} - ${W.before}}{${W.before}} \times 100 = -${Math.round(M.WETLAND_LOSS * 100)}\%`)}</div>`,
    cam: { target: [ST.wet + 1.2, 0.3, 0], az: 8, el: 12, dist: 38 }, lit: 'wave', look: {}, scene: 'wet',
    fig: "Rừng ngập mặn làm yếu một đợt sóng bão",
  },
  {
    kicker: '8.5', title: "Phú dưỡng", sub: "quá nhiều thức ăn trong nước",
    body: `
      <p class="lede">Phú dưỡng là sự làm giàu nước bằng chất dinh dưỡng, chủ yếu nitrogen và phosphorus, nuôi sự phát triển mất kiểm soát của tảo rồi làm nước cạn oxygen.</p>
      <p><b>Trình tự</b>, khi hình chạy qua một năm:</p>
      <ol>
        <li>Dòng chảy bề mặt mang nitrate và phosphate từ phân bón, phân chuồng (kể cả từ các trại chăn nuôi tập trung) và nước thải vào nước.</li>
        <li>Tảo, không còn bị chất dinh dưỡng giới hạn, nở hoa. Đợt nở hoa che bóng thực vật bám rễ bên dưới, khiến chúng chết.</li>
        <li>Tảo chết và chìm. Vi khuẩn phân hủy chúng bằng hô hấp hiếu khí, dùng hết oxygen hòa tan.</li>
        <li>Nước sâu trở nên <b>thiếu oxygen</b> (dưới ${M.EUTRO.hypoxic} mg/L oxygen). Cá rời đi hoặc chết; động vật không thể di chuyển, như nghêu, chết. Trong mô hình, nước đáy giảm từ ${M.EUTRO.DOtop} xuống ${F(M.EUTRO.DOlow)} mg/L.</li>
        <li>Vào mùa thu, sự nguội đi và bão trộn nước và oxygen trở lại, cho đến mùa xuân tiếp theo.</li>
      </ol>
      <p>Nước <b>nghèo dinh dưỡng</b> ít chất dinh dưỡng và nhiều oxygen, thường trong và sâu. Nước <b>phú dưỡng</b> giàu chất dinh dưỡng, đục vì tảo, và ít oxygen ở độ sâu. Các hồ trở nên phú dưỡng một cách tự nhiên qua nhiều thế kỷ; ô nhiễm chất dinh dưỡng do con người (<b>phú dưỡng do con người</b>) làm điều đó trong vài năm.</p>
      <p><b>Vùng chết.</b> Chất dinh dưỡng theo sông Mississippi xuống tạo ra một vùng chết ở Vịnh Mexico mỗi mùa hè. Năm 2017 nó rộng ${k(G.y2017)} dặm vuông, khoảng ${k(Math.round(G.y2017 * G.km2PerMi2 / 100) * 100)} km², lớn nhất từng được ghi nhận; mục tiêu do một lực lượng đặc nhiệm liên bang và tiểu bang đề ra là ${k(G.goal)} dặm vuông.</p>
      <p><b>Giải pháp:</b> bón ít hơn và đúng thời điểm hơn, dải đệm và đất ngập nước được phục hồi để giữ chất dinh dưỡng, quản lý phân chuồng, và các nhà máy xử lý nước thải loại bỏ nitrogen và phosphorus (8.11).</p>`,
    cam: { target: [ST.eutro - 0.8, -1.1, 0], az: 12, el: 16, dist: 35 }, lit: 'algae', look: {}, scene: 'eutro',
    fig: "Một hồ qua một năm",
  },
  {
    kicker: '8.6', title: "Ô nhiễm nhiệt", sub: "nhiệt như một chất ô nhiễm",
    body: `
      <p class="lede">Ô nhiễm nhiệt là nhiệt thải vào nước, làm nhiệt độ của nó tăng đủ để gây hại cho các sinh vật sống trong đó.</p>
      <p>Các nhà máy điện và nhà máy lấy nước từ sông, hồ và biển để làm mát thiết bị, rồi trả lại nước ấm hơn. Việc bỏ cây che bóng dọc theo suối và dòng chảy từ mặt đường nóng cũng làm nước ấm lên.</p>
      <p><b>Nước ấm hòa tan ít oxygen hơn.</b> Hình vẽ lượng oxygen tối đa nước ngọt có thể chứa ở mỗi nhiệt độ:</p>
      <table class="data">
        <tr><th>°C</th>${M.DO_TABLE.map(([t]) => `<td>${t}</td>`).join('')}</tr>
        <tr><th>O<sub>2</sub> (mg/L)</th>${M.DO_TABLE.map(([, d]) => `<td>${F(d)}</td>`).join('')}</tr>
      </table>
      <p>Nước ở ${M.THERMAL.up} °C phía thượng nguồn một nhà máy có thể chứa ${F(M.doSat(M.THERMAL.up))} mg/L; nước ở ${M.THERMAL.out} °C bên dưới cửa xả của nó chỉ có thể chứa ${F(M.doSat(M.THERMAL.out))} mg/L, ít hơn ${F(M.DROP)} mg/L.</p>
      <p>Đồng thời, nước ấm hơn làm tăng tốc độ trao đổi chất của cá và các động vật biến nhiệt khác, nên chúng cần nhiều oxygen hơn đúng lúc có ít hơn. Một thay đổi nhiệt độ đột ngột có thể giết chết ngay: <b>sốc nhiệt</b>.</p>
      <p><b>Giải pháp.</b> Tháp giải nhiệt và ao làm mát để nước tỏa nhiệt vào không khí trước khi được trả lại.</p>`,
    cam: { target: [ST.thermal + 0.2, -0.2, 0], az: -6, el: 4, dist: 32 }, lit: 'warm', look: {}, scene: 'thermal',
    fig: "Độ hòa tan của oxygen và nhiệt độ",
  },
  {
    kicker: '8.7', title: "Chất ô nhiễm hữu cơ khó phân hủy", sub: "POP: được tạo ra để bền, và chúng bền thật",
    body: `
      <p class="lede">Các chất ô nhiễm hữu cơ khó phân hủy (POP) là các hóa chất tổng hợp, gốc carbon, không dễ bị phân hủy trong môi trường.</p>
      <p><b>Điều làm nên một POP.</b></p>
      <ul>
        <li><b>Khó phân hủy:</b> chúng chống lại sự phân hủy bởi ánh sáng, phản ứng hóa học và vi sinh vật, và tồn tại nhiều năm hoặc nhiều thập kỷ.</li>
        <li><b>Tan trong mỡ:</b> chúng tan trong chất béo và dầu thay vì nước, nên được tích trữ trong mô mỡ của động vật thay vì bị bài tiết, và tích tụ trong lưới thức ăn (8.8).</li>
        <li><b>Di động:</b> chúng đi xa nhờ gió và nước.</li>
      </ul>
      <p><b>Hình.</b> Một số POP bay hơi ở nơi ấm, được gió mang đi, và ngưng tụ nơi mát hơn. Chúng bay hơi lại, nhảy tiếp, và cuối cùng đến các vùng lạnh nơi chúng không bay hơi nữa. Đó là lý do POP tích tụ ở Bắc Cực, xa nơi chúng từng được dùng, trong mỡ của hải cẩu, cá voi và gấu Bắc Cực, và trong những người ăn chúng.</p>
      <p><b>Ví dụ:</b> thuốc trừ sâu DDT; PCB, từng được dùng trong thiết bị điện; và dioxin, sản phẩm phụ của việc đốt một số chất thải. POP liên quan đến ung thư, tổn thương hệ thần kinh và miễn dịch, và rối loạn nội tiết (8.3).</p>
      <p><b>Công ước Stockholm</b> (${M.STOCKHOLM.signed}, có hiệu lực ${M.STOCKHOLM.force}) cấm hoặc hạn chế POP trên toàn thế giới. Nó bắt đầu với ${M.STOCKHOLM.first} và đã bổ sung thêm kể từ đó. DDT vẫn được phép phun trong nhà để chống muỗi sốt rét ở nơi không có cách nào khác hiệu quả.</p>`,
    cam: { target: [ST.pops, 0, 0], az: 0, el: 10, dist: 30 }, lit: 'popmol', look: {}, scene: 'pops',
    fig: "Các chất ô nhiễm khó phân hủy nhảy đến Bắc Cực",
  },
  {
    kicker: '8.8', title: "Tích lũy sinh học và khuếch đại sinh học", sub: "nồng độ nhân lên dọc theo chuỗi thức ăn",
    body: `
      <p class="lede"><b>Tích lũy sinh học</b> là sự tích tụ của một chất trong một sinh vật suốt đời của nó, khi nó hấp thụ chất đó nhanh hơn loại bỏ. <b>Khuếch đại sinh học</b> là sự tăng nồng độ từ bậc dinh dưỡng này sang bậc kế tiếp.</p>
      <p>Cả hai đều cần một chất khó phân hủy và tan trong mỡ, như các POP ở 8.7 và methylmercury. Một sinh vật tích trữ nó trong mỡ. Một kẻ săn mồi ăn nhiều con mồi trong đời và giữ chất độc từ tất cả chúng, nhưng phần lớn năng lượng trong thức ăn đó mất đi dưới dạng nhiệt (quy tắc 10%). Vì vậy chất độc cuối cùng nằm trong khối lượng cơ thể ít hơn nhiều, và nồng độ của nó tăng lên.</p>
      <p><b>Hình</b> (số liệu giả định). Mỗi khối lập phương có thể tích bằng một phần mười khối bên dưới, nhưng chứa cùng lượng chất độc (màu đỏ), nên nồng độ nhân lên ${M.FACTOR} ở mỗi bậc:</p>
      <table class="data">
        <tr><th>bậc</th><th>chất độc (ppm)</th></tr>
        ${M.CHAIN.map((v, i) => `<tr><td>${v.name}</td><td>${ppm(i)}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`${ppm(0)} \times ${M.FACTOR}^{3} = ${ppm(3)}\ \text{ppm}`)}</div>
      <p><b>Số liệu thực.</b> Ở một cửa sông Long Island vào những năm 1960, DDT vào khoảng ${M.WOODWELL.water} ppm trong nước và ${M.WOODWELL.plankton} ppm trong sinh vật phù du, và đạt hàng chục ppm ở các loài chim ăn cá như chim cốc và mòng biển ăn cá.</p>
      <p><b>Tác động.</b> DDT làm vỏ trứng của đại bàng đầu trắng, ó cá, chim ưng hành hương và bồ nông nâu mỏng đến mức vỡ dưới thân chim bố mẹ, và quần thể của chúng sụp đổ. Sau khi Hoa Kỳ cấm DDT năm 1972, chúng đã hồi phục. Thủy ngân cũng khuếch đại sinh học, nên các loài cá săn mồi lớn, sống lâu như cá kiếm, cá mập và cá thu vua mang nhiều nhất, và phụ nữ mang thai được khuyên tránh chúng.</p>`,
    cam: { target: [ST.biomag + 1.4, 0, 0], az: 16, el: 12, dist: 44 }, lit: 'eaten', look: {}, scene: 'biomag',
    fig: "Một tháp khuếch đại sinh học",
  },
  {
    kicker: '8.9', title: "Xử lý chất thải rắn", sub: "bãi chôn lấp, lò đốt, và những gì rò rỉ từ chúng",
    body: `
      <p class="lede">Chất thải rắn đô thị (MSW) là rác từ nhà ở, trường học và doanh nghiệp: giấy, thức ăn, cành lá sân vườn, nhựa, kim loại, thủy tinh. Năm 2018, Hoa Kỳ tạo ra ${M.MSW_TOTAL} triệu tấn, khoảng ${F(M.LB_PER_DAY)} pound mỗi người mỗi ngày, và ${pct(mst("Chôn lấp") / M.MSW_TOTAL)} trong số đó đi đến các bãi chôn lấp.</p>
      <p><b>Một bãi chôn lấp hợp vệ sinh</b> (hình) được xây để giữ chất thải cách xa nước và không khí:</p>
      <ul>
        <li>một <b>lớp lót</b> đáy bằng đất sét nén chặt và một tấm nhựa, để chất lỏng không thể đến nước ngầm;</li>
        <li>một <b>hệ thống thu nước rỉ rác</b> gồm các ống trong sỏi. <b>Nước rỉ rác</b> là mưa và chất lỏng thấm qua chất thải và mang theo các chất gây ô nhiễm của nó. Nó được bơm ra và xử lý;</li>
        <li>các <b>ô</b> chất thải nén chặt, được phủ đất mỗi ngày để chống mùi, sinh vật gây hại và rác bay;</li>
        <li>các <b>giếng khí</b> thu <b>methane</b>, do vi khuẩn phân hủy chất thải không có oxygen tạo ra. Methane là khí nhà kính mạnh và có thể nổ; khi được thu, nó được đốt hoặc dùng để tạo điện;</li>
        <li>một <b>nắp</b> bằng đất sét và đất khi bãi chôn lấp đầy.</li>
      </ul>
      <p><b>Vấn đề.</b> Lớp lót có thể rò và để nước rỉ rác vào nước ngầm. Chất thải chôn phân hủy rất chậm vì khô và thiếu oxygen: báo đào lên từ các bãi chôn lấp cũ vẫn có thể đọc được. Các bãi chôn lấp thường được đặt gần các cộng đồng thu nhập thấp.</p>
      <p><b>Đốt rác</b> đốt chất thải, giảm thể tích của nó khoảng 80 đến 90 phần trăm và tạo ra nhiệt có thể phát điện. Nó thải chất ô nhiễm không khí và để lại tro độc mà bản thân nó phải được chôn lấp.</p>
      <p><b>Rác thải điện tử</b> (điện thoại và máy tính cũ) chứa chì, cadmium và thủy ngân, có thể rỉ ra trong các bãi chôn lấp. Nhựa đến biển tụ lại trong các vòng hải lưu đại dương như Mảng rác lớn Thái Bình Dương.</p>`,
    cam: { target: [ST.landfill, -1.6, 0], az: 8, el: 10, dist: 38 }, lit: 'methane', look: {}, scene: 'landfill',
    fig: "Mặt cắt một bãi chôn lấp hợp vệ sinh",
  },
  {
    kicker: '8.10', title: "Các phương pháp giảm chất thải", sub: "giảm thiểu, tái sử dụng, tái chế, ủ phân",
    body: `
      <p class="lede">Chất thải tốt nhất là chất thải không bao giờ được tạo ra. Thứ tự ưu tiên là <b>giảm thiểu</b>, rồi <b>tái sử dụng</b>, rồi <b>tái chế</b>.</p>
      <p><b>Giảm thiểu</b> nghĩa là dùng ít hơn: ít bao bì hơn, sản phẩm bền hơn, chỉ mua những gì cần. <b>Tái sử dụng</b> nghĩa là dùng lại một thứ như nó đang có, như một chai có thể nạp lại. Cả hai đều tiết kiệm năng lượng và vật liệu làm ra thứ mới.</p>
      <p><b>Tái chế</b> biến chất thải thành nguyên liệu cho sản phẩm mới. Nó tiết kiệm tài nguyên và năng lượng: nhôm tái chế dùng ít năng lượng hơn khoảng ${pct(M.ALUMINUM_SAVED)} so với nhôm làm từ quặng. Nhưng việc thu gom, phân loại và tái xử lý cũng dùng năng lượng, vật liệu tái chế thường có chất lượng thấp hơn, và tái chế chỉ hiệu quả ở nơi có thị trường cho vật liệu đó.</p>
      <p><b>Ủ phân compost</b> để vi sinh vật phân hủy thức ăn và chất thải sân vườn với oxygen, thành chất cải tạo đất thay vì methane từ bãi chôn lấp. Thức ăn và chất thải sân vườn cùng nhau chiếm khoảng một phần ba MSW của Hoa Kỳ.</p>
      <p><b>Rác thải điện tử</b> có thể được tháo dỡ để thu hồi vàng, đồng và các kim loại khác và giữ kim loại nặng khỏi các bãi chôn lấp.</p>
      <p><b>Hình.</b> MSW của Hoa Kỳ đã đi đâu năm 2018 (triệu tấn):</p>
      <table class="data">
        ${M.MSW.map(([n, t]) => `<tr><td>${n}</td><td>${t}</td><td>${F(100 * t / M.MSW_TOTAL)}%</td></tr>`).join('')}
        <tr><th>tổng</th><th>${M.MSW_TOTAL}</th><th>100%</th></tr>
      </table>
      <p><b>Giảm thiểu tác động của bãi chôn lấp.</b> Methane từ các bãi chôn lấp có thể được thu và đốt để phát điện, và các bãi chôn lấp đã đóng, sau khi được phủ nắp, có thể trở thành công viên và sân golf.</p>`,
    cam: { target: [ST.msw - 0.3, -0.3, 0], az: -6, el: 4, dist: 30 }, lit: 'landfillbar', look: {}, scene: 'msw',
    fig: "MSW của Hoa Kỳ đã đi đâu năm 2018",
  },
  {
    kicker: '8.11', title: "Xử lý nước thải", sub: "sơ cấp, thứ cấp, bậc ba",
    body: `
      <p class="lede">Xử lý nước thải loại bỏ chất rắn, chất hữu cơ, chất dinh dưỡng và mầm bệnh khỏi nước thải trước khi nó được trả về sông, hồ hoặc biển.</p>
      <ol>
        <li><b>Xử lý sơ cấp</b> là vật lý. Một lưới chắn giữ các vật lớn; rồi nước để yên trong một bể nơi chất rắn chìm xuống thành <b>bùn thải</b> và dầu mỡ nổi lên được vớt đi.</li>
        <li><b>Xử lý thứ cấp</b> là sinh học. Không khí được bơm qua nước, và vi khuẩn hiếu khí ăn chất hữu cơ hòa tan. Sau đó vi khuẩn lắng xuống trong bể thứ hai.</li>
        <li><b>Xử lý bậc ba</b> dùng các quá trình sinh thái hoặc hóa học, như đất ngập nước nhân tạo hoặc hóa chất, để loại bỏ phần còn lại, đặc biệt là nitrogen và phosphorus, vốn sẽ gây phú dưỡng.</li>
        <li><b>Khử trùng</b> bằng chlorine, tia tử ngoại hoặc ozone giết mầm bệnh trước khi nước được thải ra.</li>
      </ol>
      <p><b>Hình</b> theo dõi BOD (8.2) của nước qua một nhà máy điển hình: ${M.RAW_BOD} mg/L khi thô, ${st('primary')} mg/L sau lắng sơ cấp, và ${st('secondary')} mg/L sau xử lý thứ cấp. Mức loại bỏ là</p>
      <div class="eq">${tex(String.raw`\frac{${M.RAW_BOD} - ${st('secondary')}}{${M.RAW_BOD}} \times 100 = ${Math.round(100 * (M.RAW_BOD - st('secondary')) / M.RAW_BOD)}\%`)}</div>
      <p>Các nhà máy ở Hoa Kỳ phải đạt ít nhất xử lý thứ cấp: BOD trung bình tháng không quá ${M.SEC_STD.bod} mg/L, và loại bỏ ít nhất ${pct(M.SEC_STD.removal)}.</p>
      <p><b>Bùn thải</b> được vi khuẩn phân hủy, tạo ra methane có thể làm nhiên liệu cho nhà máy. Sau đó nó được chôn lấp, đốt, hoặc rải lên ruộng làm phân bón nếu đủ sạch. <b>Vấn đề:</b> khi mưa lớn, các thành phố cũ có cống thoát cũng mang nước mưa bị tràn và đưa nước thải thô vào sông. Xử lý không loại bỏ hết thuốc men và các hóa chất khác.</p>`,
    cam: { target: [ST.sewage + 0.8, 0, 0], az: 0, el: 26, dist: 58 }, lit: 'organic', look: {}, scene: 'sewage',
    fig: "Một nhà máy xử lý nước thải",
  },
  {
    kicker: '8.12', title: "Liều gây chết 50% (LD50)", sub: "liều giết một nửa",
    body: `
      <p class="lede">LD50 là liều của một hóa chất giết 50% quần thể thử nghiệm. Đó là thước đo chuẩn về độc tính cấp của một chất.</p>
      <p>Nó được cho trên mỗi kilôgam khối lượng cơ thể, thường theo miligam trên kilôgam (mg/kg), để có thể so sánh giữa các động vật có kích thước khác nhau. <b>LD50 càng thấp, hóa chất càng độc</b>: cần ít hơn để giết.</p>
      <p><b>Hình</b> (một loại thuốc trừ sâu giả định). Năm nhóm ${T.n} con chuột được cho các liều từ ${T.doses[0]} đến ${k(T.doses[T.doses.length - 1])} mg/kg, và số chết được đếm sau 14 ngày:</p>
      <table class="data">
        <tr><th>liều (mg/kg)</th>${T.doses.map(d => `<td>${k(d)}</td>`).join('')}</tr>
        <tr><th>số chết</th>${T.deaths.map(d => `<td>${d}</td>`).join('')}</tr>
        <tr><th>% chết</th>${T.deaths.map(d => `<td>${Math.round(100 * d / T.n)}</td>`).join('')}</tr>
      </table>
      <p>Một nửa số chuột chết ở ${M.LD50_TEST} mg/kg: LD50.</p>
      <p><b>Một số LD50 đường uống ở chuột:</b></p>
      <table class="data">
        ${M.LD50S.map(([n, v]) => `<tr><td>${n}</td><td>${k(v)} mg/kg</td></tr>`).join('')}
      </table>
      <p><b>Quy đổi.</b> Với một động vật 70 kg có cùng độ nhạy, LD50 của caffeine sẽ là</p>
      <div class="eq">${tex(String.raw`${M.LD50S[2][1]}\ \tfrac{\text{mg}}{\text{kg}} \times 70\ \text{kg} = ${k(M.LD50S[2][1] * 70)}\ \text{mg} \approx ${F(M.LD50S[2][1] * 70 / 1000)}\ \text{g}`)}</div>
      <p>Áp dụng kết quả trên động vật cho con người là không chắc chắn, vì các loài khác nhau về cách hấp thụ và phân hủy hóa chất. Đạo đức cấm thử nghiệm như vậy trên người, nên các nhà độc chất học dựa vào thử nghiệm trên động vật, nuôi cấy tế bào và số liệu từ các vụ phơi nhiễm ngẫu nhiên.</p>`,
    cam: { target: [ST.ld50 + 0.8, -0.7, 0.4], az: -4, el: 16, dist: 33 }, lit: 'deaths', look: {}, scene: 'ld50',
    fig: "Một thử nghiệm LD50",
  },
  {
    kicker: '8.13', title: "Đường cong liều–đáp ứng", sub: "tác động tăng theo liều như thế nào",
    body: `
      <p class="lede">Một đường cong liều–đáp ứng mô tả tác động của một hóa chất lên một sinh vật, hoặc tỉ lệ tử vong trong một quần thể, khi liều tăng.</p>
      <p>Khi vẽ theo logarit của liều, đường cong có hình chữ S. Ở liều thấp không đo được tác động; liều mà tại đó một tác động lần đầu xuất hiện là <b>ngưỡng</b>. Đáp ứng sau đó tăng dốc và chững lại khi gần như tất cả đều đáp ứng.</p>
      <p><b>Đọc hình</b> (một loại thuốc giả định):</p>
      <ul>
        <li><b>ED50</b> (liều hiệu quả 50%) là liều mà tại đó một nửa quần thể cho thấy tác dụng mong muốn: ${D.ED50} mg/kg (màu xanh lam);</li>
        <li><b>LD50</b> là nơi một nửa chết: ${D.LD50} mg/kg (màu đỏ);</li>
        <li>dưới khoảng ${Math.round(M.LETHAL_1)} mg/kg, ít hơn 1% chết: ngưỡng gây chết.</li>
      </ul>
      <p>Khoảng cách giữa hai đường cong càng rộng, thuốc càng an toàn. Một thước đo là chỉ số điều trị:</p>
      <div class="eq">${tex(String.raw`\frac{\text{LD}_{50}}{\text{ED}_{50}} = \frac{${D.LD50}}{${D.ED50}} = ${M.TI}`)}</div>
      <p>LD50 đo độc tính <b>cấp</b>, từ một liều lớn. Các tác động <b>mạn tính</b>, từ liều nhỏ trong thời gian dài, như ung thư hoặc tổn thương cơ quan, cần các nghiên cứu khác.</p>
      <p>Số liệu liều–đáp ứng cũng đặt ra giới hạn an toàn. Các cơ quan quản lý tìm liều cao nhất không có tác động quan sát được ở động vật và chia cho các hệ số an toàn, thường là 100, để tính đến sự khác biệt giữa các loài và giữa con người.</p>`,
    cam: { target: [ST.dose, -0.2, 0], az: -6, el: 4, dist: 30 }, lit: 'ldcurve', look: {}, scene: 'dose',
    fig: "Các đường cong liều–đáp ứng",
  },
  {
    kicker: '8.14', title: "Ô nhiễm và sức khỏe con người", sub: "phơi nhiễm, nguyên nhân và kết quả",
    body: `
      <p class="lede">Có thể khó xác lập mối quan hệ nhân quả giữa một chất ô nhiễm và một vấn đề sức khỏe con người, vì con người cùng lúc phơi nhiễm với nhiều hóa chất và chất ô nhiễm.</p>
      <p><b>Vì sao khó.</b> Các tác động có thể xuất hiện nhiều thập kỷ sau khi phơi nhiễm. Chế độ ăn, hút thuốc, gene và thu nhập cũng ảnh hưởng đến sức khỏe. Hai hóa chất cùng nhau có thể gây hại nhiều hơn tổng của từng chất riêng (<b>hiệp đồng</b>). Và các thí nghiệm cố ý cho con người phơi nhiễm là phi đạo đức, nên các nhà khoa học dựa vào <b>dịch tễ học</b>: so sánh sức khỏe của các nhóm phơi nhiễm nhiều hơn và ít hơn.</p>
      <p><b>Các đường phơi nhiễm</b> (hình): hít vào (màu đỏ), nuốt trong nước và thức ăn (màu xanh lam), và hấp thụ qua da (màu xám).</p>
      <ul>
        <li><b>Bệnh lỵ</b>, một nhiễm trùng đường ruột gây tiêu chảy nặng, do nước thải chưa xử lý trong suối và sông.</li>
        <li><b>U trung biểu mô</b>, một bệnh ung thư của lớp lót phổi và ngực, chủ yếu do hít sợi <b>amiăng</b>, từng được dùng trong vật liệu cách nhiệt và xây dựng.</li>
        <li><b>Ozone tầng đối lưu</b>, từ khói bụi quang hóa, kích ứng đường hô hấp và làm giảm chức năng phổi, và làm bệnh hen nặng thêm.</li>
        <li><b>Chì</b> làm tổn thương hệ thần kinh, đặc biệt ở trẻ em. Ở Flint, Michigan, việc đổi nguồn nước năm 2014 đã ăn mòn các đường ống chì cũ.</li>
        <li><b>Thủy ngân</b> từ một nhà máy hóa chất đã đầu độc những người ăn cá từ vịnh Minamata, Nhật Bản, vào những năm 1950.</li>
      </ul>`,
    cam: { target: [ST.health, -0.2, 0], az: 0, el: 6, dist: 23 }, lit: 'inhaled', look: {}, scene: 'health',
    fig: "Các đường phơi nhiễm",
  },
  {
    kicker: '8.15', title: "Mầm bệnh và các bệnh truyền nhiễm", sub: "nguyên nhân sống, và cách chúng lan truyền",
    body: `
      <p class="lede">Mầm bệnh là một sinh vật hoặc virus gây bệnh. Mầm bệnh thích nghi để tận dụng các cơ hội mới lây nhiễm và lan truyền trong quần thể người.</p>
      <p><b>Chúng lan truyền ở đâu.</b> Các mầm bệnh cụ thể có thể xuất hiện ở nhiều môi trường, bất kể điều kiện vệ sinh trông ra sao. Các khu vực nghèo, thu nhập thấp thường thiếu nơi xử lý chất thải an toàn và có nước uống bị ô nhiễm, giúp các bệnh truyền nhiễm lan rộng. Khi các đới khí hậu kiểu nhiệt đới ấm lan về phía bắc và phía nam cùng biến đổi khí hậu, các bệnh do <b>vật trung gian truyền bệnh</b> như muỗi mang cũng lan theo.</p>
      <p><b>Hình.</b> Sốt rét do một ký sinh trùng, <i>Plasmodium</i>, gây ra, được muỗi <i>Anopheles</i> mang từ người này sang người khác. Một con muỗi đốt người nhiễm bệnh lấy ký sinh trùng và truyền chúng trong lần đốt tiếp theo. Năm 2022 có khoảng ${Math.round(M.MALARIA.cases / 1e6)} triệu ca và ${k(M.MALARIA.deaths)} ca tử vong, ${pct(M.MALARIA.africa)} số ca ở châu Phi, phần lớn ở châu Phi cận Sahara.</p>
      <table class="data">
        <tr><th>bệnh</th><th>nguyên nhân</th><th>cách lây lan</th></tr>
        <tr><td>Dịch hạch</td><td>vi khuẩn</td><td>bọ chét nhiễm bệnh đốt; tiếp xúc với dịch hoặc mô nhiễm bệnh</td></tr>
        <tr><td>Lao</td><td>vi khuẩn</td><td>ho vào không khí; tấn công phổi</td></tr>
        <tr><td>Sốt rét</td><td>ký sinh trùng</td><td>muỗi nhiễm bệnh đốt</td></tr>
        <tr><td>Virus Tây sông Nile</td><td>virus</td><td>muỗi nhiễm bệnh đốt</td></tr>
        <tr><td>SARS</td><td>virus</td><td>hít phải giọt bắn trong không khí; một dạng viêm phổi</td></tr>
        <tr><td>MERS</td><td>virus</td><td>từ động vật (lạc đà) sang người; hô hấp</td></tr>
        <tr><td>Zika</td><td>virus</td><td>muỗi nhiễm bệnh đốt; cũng qua quan hệ tình dục</td></tr>
        <tr><td>Tả</td><td>vi khuẩn</td><td>nước nhiễm nước thải</td></tr>
      </table>`,
    cam: { target: [ST.vector, -0.4, 0], az: 0, el: 8, dist: 25 }, lit: 'parasites', look: {}, scene: 'vector',
    fig: "Một con muỗi mang bệnh sốt rét",
  },
];

const wv = s => M.waveAt(s.c);
const bn = s => M.boundNow(s.c);
export const PLATES = {
  // 8.1
  river: { text: "Dòng sông mang theo mọi thứ đi vào nó về phía hạ lưu, nên ô nhiễm từ một nơi ảnh hưởng đến mọi nơi bên dưới.", facts: () => [] },
  banks: { text: "Vùng đất hai bên: một nhà máy ở bờ xa, các cánh đồng ở bờ gần.", facts: () => [] },
  factory: { text: "Một nhà máy dùng nước trong quy trình của nó. Những gì nó thải ra rời đi qua một ống.", facts: () => [] },
  pipe: { text: "Một nguồn điểm: một nơi xác định duy nhất ô nhiễm đi vào. Dễ lấy mẫu, và theo Đạo luật Nước Sạch nó cần một giấy phép giới hạn những gì được phép thải.", facts: () => [] },
  fields: { text: "Phân bón, phân chuồng và thuốc trừ sâu rải khắp một cánh đồng. Không có một nơi duy nhất mang chúng vào sông.", facts: () => [] },
  plume: { text: "Nước thải từ ống, lan ra và loãng dần khi di chuyển về hạ lưu.", facts: () => [] },
  runoff: { text: "Một nguồn phân tán: mưa rửa trôi chất ô nhiễm khỏi một diện tích rộng, đi vào sông dọc suốt bờ.", facts: () => [] },
  // 8.2
  docurve: { text: "Oxygen hòa tan ở hạ lưu cửa xả. Nó võng xuống nơi vi sinh vật dùng oxygen nhanh hơn tốc độ nó hòa tan từ không khí, rồi hồi phục.", facts: s => { const x = M.sagX(s.c); return [['distance', `${F(x, 0)} km`], ['DO', `${F(M.DO(x))} mg/L`], ['lowest', `${F(M.SAG_MIN)} mg/L tại ${Math.round(M.SAG_XC)} km`]]; } },
  bodcurve: { text: "Nhu cầu oxygen sinh hóa: lượng oxygen vi sinh vật sẽ dùng để phân giải chất thải. Nó cao nhất tại cửa xả và giảm khi chất thải bị tiêu thụ.", facts: s => { const x = M.sagX(s.c); return [['distance', `${F(x, 0)} km`], ['BOD', `${F(M.bod(x))} mg/L`]]; } },
  outfall: { text: "Cửa xả nước thải, một nguồn điểm. Phía thượng nguồn dòng sông sạch; bên dưới nó BOD vọt lên.", facts: () => [["BOD ở thượng nguồn", `${S.Lup} mg/L`], ["BOD sau khi hòa trộn", `${S.L0} mg/L`]] },
  fishline: { text: `${M.FISH_MIN} mg/L: dưới mức này, nhiều loài cá bị stress. Chỗ võng giữ dòng sông dưới mức đó hàng chục kilômét.`, facts: () => [["dưới đường này", `${Math.round(M.SAG_LOW[0])}–${Math.round(M.SAG_LOW[1])} km`]] },
  // 8.3
  cell: { text: "Một tế bào đích. Chỉ những tế bào có thụ thể với một hormone mới đáp ứng với nó.", facts: s => [['receptors', `${M.ENDO.receptors}`], ["hiện đã gắn", `${bn(s).hormone + bn(s).mimic}`]] },
  nucleus: { text: "Một thụ thể đang giữ hormone của nó bật hoặc tắt các gene cụ thể ở đây.", facts: () => [] },
  receptors: { text: "Mỗi thụ thể vừa với một hình dạng phân tử. Một chất giả hormone có hình đủ giống hormone cũng vừa.", facts: s => [["đang giữ hormone", `${bn(s).hormone}`], ["đang giữ chất giả hormone", `${bn(s).mimic}`]] },
  hormone: { text: "Hormone tự nhiên, do cơ thể tạo ra với lượng đúng vào thời điểm đúng.", facts: () => [] },
  mimic: { text: "Một chất gây rối loạn nội tiết đóng vai giả hormone: nó gắn vào thụ thể và bật đáp ứng khi cơ thể chưa yêu cầu.", facts: s => [["hiện đã gắn", `${bn(s).mimic}`]] },
  signal: { text: "Đáp ứng: các gene được bật. Hormone điều khiển sinh trưởng, phát triển và sinh sản, nên một tín hiệu sai vào sai thời điểm có thể gây dị tật bẩm sinh hoặc thay đổi sự phát triển giới tính.", facts: () => [] },
  // 8.4
  shore: { text: "Nhà ở và trang trại phía sau bờ biển, được rừng ngập mặn che chắn khỏi sóng bão và xói mòn.", facts: () => [] },
  sea: { text: "Nước ven biển nông.", facts: () => [] },
  mangroves: { text: "Rừng ngập mặn: những cây chịu mặn. Ngoài việc bảo vệ bờ biển, chúng giữ bùn cát, lọc chất ô nhiễm và che chở cho cá con.", facts: () => [["bề rộng rừng", `${M.WAVE.belt} m`]] },
  roots: { text: "Các rễ chống cong xuống bùn. Sự chằng chịt của chúng cản dòng nước chuyển động, lấy năng lượng khỏi sóng.", facts: () => [] },
  wave: { text: `Một đợt sóng bão. Trong mô hình này, nó giảm chiều cao đều đặn trong rừng, đến nơi ở mức ${pct(M.WAVE.keep)} chiều cao của nó sau ${M.WAVE.belt} m.`, facts: s => { const w = wv(s); return [["vào trong rừng", w.d < 0 ? "vẫn ngoài biển" : `${Math.round(Math.min(w.d, M.WAVE.belt))} m`], ['height', `${F(w.H, 2)} m`]]; } },
  // 8.5
  lake: { text: "Một cái hồ: nước mặt có ánh sáng ở trên, nước sâu lạnh ở dưới chỉ nhận oxygen nhờ sự trộn.", facts: s => [["oxygen ở đáy", `${F(M.bottomDO(M.eutroU(s.c)))} mg/L`]] },
  field: { text: "Đất nông nghiệp được bón phân. Mưa xuân rửa trôi nitrate và phosphate vào hồ.", facts: () => [] },
  nutrients: { text: "Nitrate và phosphate. Thường khan hiếm trong nước, chúng giới hạn lượng tảo có thể phát triển; khi được thêm vào, chúng để tảo nở hoa.", facts: () => [] },
  algae: { text: "Đợt tảo nở hoa. Nó che bóng thực vật bên dưới và, khi chết, nuôi các sinh vật phân giải dùng hết oxygen.", facts: s => [['bloom', pct(M.bloom(M.eutroU(s.c)))]] },
  decay: { text: "Tảo chết chìm xuống. Vi khuẩn phân hủy chúng dùng oxygen trong hô hấp hiếu khí, nhanh hơn tốc độ trộn có thể bổ sung ở nước sâu.", facts: () => [] },
  oxygen: { text: `Oxygen hòa tan. Dưới ${M.EUTRO.hypoxic} mg/L nước bị thiếu oxygen và hầu hết động vật không thể sống trong đó.`, facts: s => [["nước đáy", `${F(M.bottomDO(M.eutroU(s.c)))} mg/L`]] },
  fishes: { text: "Cá di chuyển lên khỏi nước thiếu oxygen nếu có thể; những con bị mắc kẹt chết, gây ra cá chết hàng loạt.", facts: () => [] },
  // 8.6
  sat: { text: "Lượng oxygen tối đa nước ngọt ở mực nước biển có thể chứa, theo nhiệt độ. Nước ấm hơn chứa ít hơn.", facts: () => M.DO_TABLE.filter((_, i) => i % 2 === 0).map(([t, d]) => [`${t} °C`, `${F(d)} mg/L`]) },
  warm: { text: "Nước sông, bị làm ấm bởi nước làm mát của một nhà máy điện.", facts: s => { const t = M.thermT(s.c); return [['temperature', `${F(t)} °C`], ["có thể chứa", `${F(M.doSat(t))} mg/L`]]; } },
  thermo: { text: "Sự ấm lên cũng làm tăng tốc độ trao đổi chất của cá, nên chúng cần nhiều oxygen hơn đúng lúc nước chứa ít hơn.", facts: s => [['temperature', `${F(M.thermT(s.c))} °C`]] },
  // 8.7
  earth: { text: "Bề mặt Trái Đất từ vùng nhiệt đới ấm đến Bắc Cực lạnh.", facts: () => [] },
  ice: { text: "Bắc Cực: quá lạnh để các hóa chất bay hơi lại, nên chúng ở lại và đi vào lưới thức ăn.", facts: () => [] },
  wind: { text: "Gió mang các hóa chất đã bay hơi đi xa nơi chúng được dùng.", facts: () => [] },
  popmol: { text: "Một chất ô nhiễm hữu cơ khó phân hủy. Nó chống phân hủy, tan trong mỡ, và đi xa nhờ gió và nước.", facts: () => [["Công ước Stockholm", `${M.STOCKHOLM.signed}`]] },
  // 8.8
  toxin: { text: "Chất độc: khó phân hủy và tan trong mỡ, nên được tích trữ thay vì bài tiết, và đi lên theo thức ăn.", facts: () => [["hệ số mỗi bậc", `× ${M.FACTOR}`]] },
  ...Object.fromEntries(M.CHAIN.map((v, i) => [`lv_${v.key}`, { text: `${v.name}: ${i ? `một phần mười sinh khối của bậc bên dưới, chứa chất độc của mọi thứ nó đã ăn.` : "các sinh vật sản xuất, hấp thụ chất độc từ nước."}`, facts: () => [['toxin', `${ppm(i)} ppm`], ["× của sinh vật sản xuất", `${M.FACTOR ** i}`]] }])),
  eaten: { text: "Mỗi bậc ăn bậc bên dưới. Khoảng 90% năng lượng của thức ăn mất đi dưới dạng nhiệt, nhưng gần như toàn bộ chất độc được giữ lại.", facts: () => [] },
  // 8.9
  groundwater: { text: "Tầng chứa nước dưới bãi chôn lấp. Giữ nước rỉ rác ra khỏi nó là nhiệm vụ của các lớp lót.", facts: () => [] },
  clayliner: { text: "Đất sét nén chặt: nước đi qua nó rất chậm.", facts: () => [] },
  plastic: { text: "Một lớp lót nhựa trên đất sét. Cùng nhau chúng tạo thành một rào chắn; nếu nó rách, nước rỉ rác có thể đến nước ngầm.", facts: () => [] },
  leachpipes: { text: "Các ống đục lỗ trong sỏi thu nước rỉ rác từ đáy bãi chôn lấp, để được bơm ra và xử lý.", facts: () => [] },
  cells: { text: "Chất thải được rải, nén và phủ đất mỗi ngày, theo từng ô.", facts: () => [["đem chôn lấp, Hoa Kỳ 2018", `${mst("Chôn lấp")} triệu tấn`]] },
  cap: { text: "Khi bãi chôn lấp đầy, một lớp phủ gồm đất sét, một lớp lót và đất giữ mưa ra ngoài, và cỏ được trồng lên trên.", facts: () => [] },
  wells: { text: "Các giếng khí hút khí bãi rác, khoảng một nửa là methane, để đốt bỏ hoặc dùng phát điện.", facts: () => [] },
  methane: { text: "Methane, từ vi khuẩn phân hủy chất thải khi không có oxygen. Là khí nhà kính, và dễ nổ.", facts: () => [] },
  leachate: { text: "Nước rỉ rác: mưa và chất lỏng thấm qua chất thải và mang theo các chất gây ô nhiễm trên đường đi.", facts: () => [] },
  // 8.10
  landfillbar: { text: "Đem chôn lấp: một nửa tổng chất thải rắn đô thị của Hoa Kỳ năm 2018.", facts: () => [['tons', `${mst("Chôn lấp")} million`], ['share', `${F(100 * mst("Chôn lấp") / M.MSW_TOTAL)}%`]] },
  divertbars: { text: "Được giữ khỏi bãi chôn lấp: tái chế, đốt có thu hồi năng lượng, ủ phân, hoặc xử lý theo cách khác như làm thức ăn chăn nuôi.", facts: () => M.MSW.slice(1).map(([n, t]) => [n.toLowerCase(), `${t} triệu tấn`]) },
  // 8.11
  sewer: { text: "Nước thải thô từ nhà ở và cơ sở kinh doanh: nước mang chất thải của người, thức ăn, xà phòng và sạn.", facts: () => [['BOD', `${M.RAW_BOD} mg/L`]] },
  screen: { text: "Một song chắn rác giữ lại giẻ, nhựa và que. Sạn lắng ra tiếp theo.", facts: () => [] },
  primary: { text: "Xử lý sơ cấp: nước chảy chậm để chất rắn chìm xuống thành bùn và mỡ nổi lên.", facts: () => [["BOD sau đó", `${st('primary')} mg/L`]] },
  aeration: { text: "Xử lý thứ cấp: không khí sục qua nước nuôi vi khuẩn hiếu khí, chúng ăn chất hữu cơ hòa tan.", facts: () => [["BOD sau đó", `${st('aeration')} mg/L`]] },
  secondary: { text: "Vi khuẩn lắng xuống thành bùn; một phần quay lại bể sục khí để giữ cho nó đủ vi khuẩn.", facts: () => [["BOD sau đó", `${st('secondary')} mg/L`]] },
  disinfect: { text: "Xử lý tam cấp loại bỏ nitrogen và phosphorus; chlorine, tia UV hoặc ozone sau đó diệt mầm bệnh.", facts: () => [] },
  effluent: { text: "Nước đã xử lý trở lại sông.", facts: () => [["BOD được loại bỏ", pct((M.RAW_BOD - st('secondary')) / M.RAW_BOD)]] },
  organic: { text: "Chất hữu cơ trong nước, vẽ theo BOD của nó: nó giảm một chút khi lắng, rồi phần lớn bị vi khuẩn ăn.", facts: () => M.STAGES.slice(0, 4).map(s => [s.name.toLowerCase(), `${s.bod} mg/L`]) },
  solids: { text: "Chất rắn lắng thành bùn, được phân hủy, rồi đem chôn lấp, đốt hoặc rải lên ruộng.", facts: () => [] },
  air: { text: "Không khí được bơm vào: oxygen cho vi khuẩn hiếu khí.", facts: () => [] },
  // 8.12
  rats: { text: `Năm nhóm ${T.n} chuột cống, mỗi nhóm một liều.`, facts: () => [['groups', `${T.doses.length}`], ["chuột mỗi nhóm", `${T.n}`]] },
  deaths: { text: "Số chết trong mỗi nhóm, đếm sau 14 ngày.", facts: s => { const u = M.testU(s.c); return T.doses.map((d, i) => [`${k(d)} mg/kg`, `${M.deadNow(T.deaths[i], u)} of ${T.n}`]); } },
  points: { text: "Phần trăm chết trong mỗi nhóm.", facts: () => T.doses.map((d, i) => [`${k(d)} mg/kg`, `${Math.round(100 * T.deaths[i] / T.n)}%`]) },
  fit: { text: "Một đường cong hình chữ S trơn khớp qua các điểm. Theo logarit của liều, nó đối xứng quanh LD50.", facts: () => [] },
  ldmark: { text: "Đọc ngang từ 50% tới đường cong rồi xuống liều: đó là LD50.", facts: () => [['LD50', `${M.LD50_TEST} mg/kg`]] },
  // 8.13
  edcurve: { text: "Tỉ lệ quần thể biểu hiện tác động dự kiến, theo liều.", facts: s => { const d = 10 ** M.doseLog(s.c); return [['dose', `${+d.toPrecision(2)} mg/kg`], ['responding', pct(M.resp(d, D.ED50))]]; } },
  ldcurve: { text: "Tỉ lệ quần thể bị giết, theo liều.", facts: s => { const d = 10 ** M.doseLog(s.c); return [['dose', `${+d.toPrecision(2)} mg/kg`], ['dead', pct(M.resp(d, D.LD50))]]; } },
  threshold: { text: "Ngưỡng gây chết: dưới liều này, số chết quá ít để đo được.", facts: () => [['dose', `${Math.round(M.LETHAL_1)} mg/kg`]] },
  // 8.14
  body: { text: "Một người tiếp xúc với nhiều chất cùng lúc, đó là lý do khó chứng minh nguyên nhân đơn lẻ.", facts: () => [] },
  lungs: { text: "Hạt mịn, ozone và sợi asbestos đi sâu vào phổi.", facts: () => [] },
  gut: { text: "Nước và thức ăn nuốt vào mang mầm bệnh, chì và thủy ngân vào cơ thể.", facts: () => [] },
  inhaled: { text: "Hít vào: bụi hạt, ozone tầng đối lưu, sợi asbestos, radon.", facts: () => [] },
  swallowed: { text: "Nuốt vào: mầm bệnh trong nước nhiễm nước thải (lỵ, tả), chì từ ống cũ, thủy ngân trong cá.", facts: () => [] },
  dermal: { text: "Hấp thụ qua da: một số dung môi và thuốc trừ sâu.", facts: () => [] },
  // 8.15
  personA: { text: "Người A. Khi bị nhiễm, ký sinh trùng nhân lên trong máu.", facts: s => [['infected', M.infection(M.vecU(s.c)).a > 0.5 ? 'yes' : 'no']] },
  personB: { text: "Người B, bị nhiễm do lần đốt tiếp theo của muỗi.", facts: s => [['infected', M.infection(M.vecU(s.c)).b > 0.5 ? 'yes' : 'no']] },
  parasites: { text: "Plasmodium, ký sinh trùng sốt rét. Nó cần cả hai vật chủ: phát triển trong muỗi và nhân lên trong máu người.", facts: () => [["ca bệnh, 2022", `${Math.round(M.MALARIA.cases / 1e6)} million`], ["ca tử vong, 2022", k(M.MALARIA.deaths)]] },
  mosquito: { text: "Một con muỗi Anopheles: véc-tơ truyền bệnh. Khí hậu ấm hơn cho phép loại muỗi này sống xa xích đạo hơn và ở độ cao lớn hơn.", facts: () => [] },
};
