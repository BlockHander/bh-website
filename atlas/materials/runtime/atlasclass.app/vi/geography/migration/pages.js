// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => Math.round(x).toLocaleString('en-US'), f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = (X, dx = 0) => ({ target: [X + dx, 0, 1.4], az: 0, el: 52, dist: 88 });
const nm = M.nm, C = M.COMP, val = M.val, at = M.at;
const dbl = c => M.RNI[c] > 0 ? `${Math.round(M.double70(M.RNI[c]))} years` : "không tăng gấp đôi";
const D = Object.fromEntries(M.DENSITY.map(d => [d.key, d.v]));
const TOWN_OVER = M.TOWN.services.map(s => [s.name, M.overAt(s.cap)]);
const UAE = C['United Arab Emirates'];

export const PAGES = [
  {
    kicker: "Chương 2", title: "Dân cư và di cư", sub: "nơi con người sống, cách họ tăng lên và vì sao họ di chuyển",
    body: `
      <p class="lede">Năm ${M.WORLD.year}, khoảng ${M.WORLD.pop} tỉ người sống trên Trái Đất (LHQ). Họ phân bố rất không đều: một phần ba sống chỉ ở hai nước, Ấn Độ và Trung Quốc, trong khi những vùng rộng lớn của sa mạc, băng và rừng hầu như không có ai. Và khoảng ${M.WORLD.migrants} triệu người trong số họ, ${M.WORLD.migShare}% nhân loại, sống ở một nước khác nơi mình sinh ra (UN DESA, ${M.WORLD.migYear}).</p>
      <p>Chương này đặt ra ba câu hỏi. <b>Con người sống ở đâu và vì sao?</b> Các nhân tố tự nhiên và nhân văn giải thích bức tranh phân bố, và những cách đo mật độ khác nhau cho thấy những áp lực khác nhau. <b>Dân số thay đổi như thế nào?</b> Sinh, tử và di cư làm thay đổi quy mô dân số và cơ cấu theo tuổi và giới; các mô hình như chuyển đổi dân số mô tả quy luật dài hạn, và các chính phủ cố gắng điều chỉnh nó. <b>Vì sao con người di chuyển, và kéo theo những tác động gì?</b> Các nhân tố đẩy và hút, di cư cưỡng bức và tự nguyện, cùng kiều hối, lao động và ý tưởng mà di cư gửi đi gửi lại.</p>
      <p>Hình là thế giới dưới dạng địa hình nổi: các ô của mỗi nước nhô lên theo mật độ dân số (trên thang logarit), ${blue('blue')}; Ấn Độ và Trung Quốc là ${red('red')}. Những người di cư đi dọc cung ${red('red')} từ Mexico sang Hoa Kỳ, hành lang di cư lớn nhất thế giới: gần ${M.CORRIDOR.n} triệu người sinh ra ở Mexico sống tại Mỹ (IOM).</p>
      <table class="data">
      <tr><th>chủ đề</th><th></th></tr>
      <tr><td>2.1</td><td>Phân bố dân cư</td></tr>
      <tr><td>2.2</td><td>Hệ quả của phân bố dân cư</td></tr>
      <tr><td>2.3</td><td>Cơ cấu dân số</td></tr>
      <tr><td>2.4</td><td>Biến động dân số</td></tr>
      <tr><td>2.5</td><td>Mô hình chuyển đổi dân số</td></tr>
      <tr><td>2.6</td><td>Thuyết Malthus</td></tr>
      <tr><td>2.7</td><td>Chính sách dân số</td></tr>
      <tr><td>2.8</td><td>Phụ nữ và biến đổi dân số</td></tr>
      <tr><td>2.9</td><td>Dân số già hóa</td></tr>
      <tr><td>2.10</td><td>Nguyên nhân của di cư</td></tr>
      <tr><td>2.11</td><td>Di cư cưỡng bức và tự nguyện</td></tr>
      <tr><td>2.12</td><td>Tác động của di cư</td></tr>
      </table>
      <p>Chương 2 chiếm khoảng 12–17% bài thi AP.</p>`,
    cam: { target: [ST.cover + 0.5, 0, 1.4], az: 0, el: 50, dist: 88 }, lit: 'giants', look: {}, scene: 'cover',
    fig: "Dân số thế giới dưới dạng địa hình nổi",
  },
  {
    kicker: '2.1', title: "Phân bố dân cư", sub: "nơi con người sống, và ba cách đo mức đông đúc",
    body: `
      <p class="lede">Con người tụ lại ở nơi đất, nước và khí hậu có thể nuôi sống họ, và nơi lịch sử, việc làm và chính quyền đã thu hút họ. Cùng một nước có thể trông thưa vắng hay đông đúc tùy theo bạn đo mật độ nào.</p>
      <p><b>Nhân tố tự nhiên.</b> Khí hậu (quá lạnh, quá khô hay quá ẩm), địa hình (núi cao, sườn dốc) và nguồn nước quyết định nơi trồng trọt đã có thể thực hiện suốt hàng nghìn năm. Hầu hết con người sống trên các đồng bằng thấp màu mỡ và thung lũng sông ở vĩ độ trung bình và gần bờ biển: miền đông Trung Quốc, đồng bằng sông Hằng, đảo Java, châu Âu, sông Nile. Sa mạc, vùng cực, núi cao và rừng nhiệt đới rậm rạp có dân cư thưa thớt.</p>
      <p><b>Nhân tố nhân văn.</b> Các lực kinh tế (việc làm, hải cảng, công nghiệp), chính trị (thủ đô, biên giới, chính phủ tái định cư dân) và lịch sử (các lõi nông nghiệp cổ, các thành phố cảng thời thuộc địa) tiếp tục tập trung dân cư. Ngày nay hơn một nửa dân số thế giới sống ở các thành phố.</p>
      <p><b>Ba loại mật độ.</b> <b>Mật độ số học</b> là số người trên một đơn vị tổng diện tích đất: Bangladesh có ${n(M.DENS.Bangladesh)} người trên km², Canada ${n(M.DENS.Canada)} (${M.YEAR}, LHQ). Nó dễ tính nhưng che giấu nơi con người thực sự sinh sống. <b>Mật độ sinh lý</b> là số người trên một đơn vị đất <i>canh tác</i>: con số cao nghĩa là áp lực lớn lên phần đất có thể trồng lương thực. <b>Mật độ nông nghiệp</b> là số <i>nông dân</i> trên một đơn vị đất canh tác: con số cao thường có nghĩa là các trang trại nhỏ và ít máy móc, do đó gợi ý một nền kinh tế kém phát triển hơn; các nước giàu có ít nông dân trên nhiều đất.</p>
      <table class="data">
      <tr><th>Ai Cập, ${M.YEAR}</th><th>trên km²</th><th>của</th></tr>
      ${M.DENSITY.map(d => `<tr><td>${d.name.toLowerCase()}</td><td>${n(d.v)}</td><td>${d.of}</td></tr>`).join('')}
      </table>
      <p>(UN WPP; FAO; ILO. Diện tích đất của Ai Cập khoảng ${n(Math.round(M.EGYPT.land / 1000) * 1000)} km², trong đó ${M.EGYPT.arable.toFixed(1)}% là đất canh tác; khoảng ${f1(M.EGYPT.farmers / 1e6)} triệu người làm nông nghiệp.)</p>
      <p>Mật độ số học của Ai Cập trông khá khiêm tốn. Nhưng gần như toàn bộ ${f1(M.EGYPT.pop / 1e6)} triệu dân sống trên dải thung lũng và đồng bằng sông Nile, khoảng ${M.NILE_SHARE}% theo ước tính thông thường, nên mật độ sinh lý của nước này gấp ${Math.round(D.phys / D.arith)} lần mật độ số học. Nơi mật độ sinh lý cao, một nước có thể nhập khẩu lương thực hoặc canh tác thâm canh hơn trên cùng những cánh đồng.</p>
      <p>Hình: các ô của Ai Cập, với thung lũng và đồng bằng ${red('red')} và dân cư đứng trên đó; ba mật độ dưới dạng cột trên cùng một thang: số học (màu giấy), nông nghiệp (${blue('blue')}) và sinh lý (${red('red')}).</p>`,
    cam: { target: [ST.dist - 0.4, 1.4, 0.6], az: 0, el: 30, dist: 48 }, lit: 'phys', look: {}, scene: 'dist',
    fig: "Ba mật độ của Ai Cập",
  },
  {
    kicker: '2.2', title: "Hệ quả của phân bố dân cư", sub: "sức chứa của môi trường và áp lực lên các dịch vụ",
    body: `
      <p class="lede">Nơi con người ở, và có bao nhiêu người, định hình đời sống chính trị, kinh tế và xã hội. Một nơi chỉ có thể chứa chừng đó người ở một trình độ công nghệ và mức giàu có nhất định trước khi đất, nước và dịch vụ bị quá tải.</p>
      <p><b>Sức chứa của môi trường</b> là số người một khu vực có thể nuôi sống mà không làm suy thoái nó. Nó không cố định: tưới tiêu, phân bón, thương mại và cơ sở hạ tầng mới nâng nó lên, còn xói mòn đất, hạn hán và mực nước ngầm tụt xuống hạ nó xuống. Khi dân số vượt quá sức chứa, kết quả là <b>quá tải dân số</b> so với tài nguyên, chứ không đơn thuần là một con số lớn: những người chăn nuôi ở Sahel có thể vượt sức chứa với vài người trên km², trong khi Hà Lan, với hàng trăm người trên km², thì không, vì nước này buôn bán để có thứ mình cần.</p>
      <p><b>Chính trị.</b> Các vùng đông dân giành được nhiều ghế hơn trong các cơ quan lập pháp bầu theo dân số; những vùng biên giới thưa dân khó cai quản và bảo vệ, và một số nhà nước chuyển dân đến đó (chương trình di dân của Indonesia đã chuyển hàng triệu người từ đảo Java đông đúc ra các đảo ngoài). <b>Kinh tế.</b> Các nơi đông dân cung cấp lao động và thị trường; các nơi thưa dân khó thu hút đầu tư. <b>Xã hội.</b> Các thành phố tăng nhanh như Lagos và Dhaka khó xây nhà ở, trường học, trạm y tế, giao thông công cộng và hệ thống nước đủ nhanh, và các khu định cư tự phát lấp vào chỗ trống. Ở những nơi đang vắng dần thì ngược lại: các làng Nhật Bản ít trẻ em đóng cửa trường học, rồi các trạm y tế và cửa hàng cũng theo sau.</p>
      <p>Hình là một thành phố mô hình (giả định), tăng ${100 * M.TOWN.r}% mỗi năm từ ${M.TOWN.p0} nghìn người. Mỗi dịch vụ của nó có công suất cố định (${blue('blue')}); nhu cầu lần lượt vượt qua chúng:</p>
      <table class="data">
      <tr><th>dịch vụ</th><th>đủ chỗ cho</th><th>đầy sau</th></tr>
      ${M.TOWN.services.map((s, i) => `<tr><td>${s.name.toLowerCase()}</td><td>${s.cap} nghìn</td><td>${f1(TOWN_OVER[i][1])} năm</td></tr>`).join('')}
      </table>
      <p>Với ${100 * M.TOWN.r}% mỗi năm, một thành phố tăng gấp đôi trong khoảng ${Math.round(M.double70(100 * M.TOWN.r))} năm, nên một dịch vụ xây cho hôm nay sẽ đầy trong vòng một thế hệ trừ khi nó cũng được mở rộng. Phần ${red('red')} trong mỗi thước đo là nhu cầu mà công suất không đáp ứng nổi: lớp học chật cứng, danh sách chờ, cắt giảm nước.</p>`,
    cam: { target: [ST.cap - 1.0, 2.0, 1.0], az: 0, el: 16, dist: 54 }, lit: 'townpop', look: {}, scene: 'cap',
    fig: "Một thành phố vượt quá các dịch vụ của mình",
  },
  {
    kicker: '2.3', title: "Cơ cấu dân số", sub: "tháp dân số, tỉ số giới tính và sự phụ thuộc",
    body: `
      <p class="lede">Tháp dân số cho thấy cơ cấu tuổi và giới của một dân số: mỗi thanh là một nhóm năm tuổi, nam ở bên trái và nữ ở bên phải. Hình dạng của nó ghi lại các lần sinh, tử và di cư trong quá khứ, và dự báo tương lai.</p>
      <p>Tháp <b>mở rộng</b>, đáy rộng, thuộc về các dân số tăng nhanh với tỉ suất sinh cao: ở Niger ${Math.round(C.Niger.youngShare)}% dân số dưới 15 tuổi. Tháp <b>ổn định</b> (hay gần ổn định) có các nhóm tuổi gần bằng nhau cho đến tuổi già: Hoa Kỳ. Tháp <b>thu hẹp</b> có đáy hẹp hơn phần giữa, dấu hiệu của một dân số ít sinh sẽ co lại nếu không có nhập cư: Nhật Bản.</p>
      <p>Các thế hệ hiện ra thành những chỗ phình. <b>Bùng nổ trẻ sơ sinh</b> của Mỹ (sinh 1946–1964) là nhóm rộng ở độ tuổi khoảng 60–77 vào năm ${M.YEAR}, và con cái họ tạo nên chỗ phình thứ hai ở độ tuổi 30. Hai chỗ phình của Nhật Bản là đợt bùng nổ sau chiến tranh của chính nước này (ở độ tuổi 70) và con cái của thế hệ ấy (khoảng 50 tuổi). Chiến tranh, nạn đói và các chính sách để lại những vết khuyết.</p>
      <p><b>Tỉ số giới tính</b> là số nam trên 100 nữ. Cứ 100 bé gái thì có khoảng 105 bé trai ra đời, nhưng phụ nữ sống lâu hơn, nên các nhóm tuổi cao nghiêng về nữ (Nhật Bản có ${n(M.PYR.Japan.female[17])} nghìn phụ nữ từ 85 tuổi trở lên và ${n(M.PYR.Japan.male[17])} nghìn nam giới). Phá thai chọn lọc giới tính làm lệch tỉ số khi sinh (Trung Quốc, Ấn Độ), và lao động nam di cư làm lệch chúng ở nơi đến (xem 2.12).</p>
      <p><b>Tỉ lệ phụ thuộc</b> so sánh những người thường quá nhỏ hoặc quá già để làm việc (0–14 và 65+) với những người trong độ tuổi lao động (15–64), trên 100: (trẻ + già) ÷ độ tuổi lao động × 100.</p>
      <table class="data">
      <tr><th>${M.YEAR}</th><th>dưới 15</th><th>phụ thuộc trẻ em</th><th>phụ thuộc người già</th><th>tổng</th><th>tỉ số giới tính</th></tr>
      ${M.PYRS.map(p => `<tr><td>${p.name}</td><td>${Math.round(C[p.c].youngShare)}%</td><td>${Math.round(C[p.c].ydr)}</td><td>${Math.round(C[p.c].odr)}</td><td>${Math.round(C[p.c].dr)}</td><td>${Math.round(C[p.c].sexRatio)}</td></tr>`).join('')}
      </table>
      <p>(UN WPP 2024.) Người phụ thuộc ở Niger hầu như toàn là trẻ em; ở Nhật Bản phần lớn là người già; cả hai đều có tỉ lệ cao. Một dân số trẻ có <b>đà tăng dân số</b>: ngay cả khi mức sinh giảm xuống mức thay thế vào ngày mai, các nhóm trẻ đông đảo của nó vẫn giữ số ca sinh ở mức cao trong nhiều thập kỷ khi họ bước vào tuổi làm cha mẹ.</p>
      <p>Hình: các thanh của mỗi nước là tỉ lệ trong chính dân số của nước ấy, ${red('red')} dưới 15 tuổi và ${blue('blue')} từ 65 tuổi trở lên; con trỏ leo lên từng nhóm một.</p>`,
    cam: { target: [ST.comp + 0.4, 2.3, 0], az: 0, el: 6, dist: 58 }, lit: 'niger', look: {}, scene: 'comp',
    fig: "Ba tháp dân số",
  },
  {
    kicker: '2.4', title: "Biến động dân số", sub: "tỉ suất sinh, tỉ suất tử, tăng trưởng và thời gian nhân đôi",
    body: `
      <p class="lede">Dân số thay đổi do sinh, tử và di cư. Các nhà nhân khẩu học đo mỗi thứ bằng một tỉ suất, để có thể so sánh những nước có quy mô khác nhau.</p>
      <p><b>Tỉ suất sinh thô</b> (CBR) là số ca sinh trên 1,000 người mỗi năm; <b>tỉ suất tử thô</b> (CDR) là số ca tử trên 1,000 người mỗi năm. Hiệu của chúng, chia cho 10, là <b>tỉ suất gia tăng tự nhiên</b> (RNI), tính bằng phần trăm: tự nhiên vì nó bỏ qua di cư. RNI = (CBR − CDR) ÷ 10. Với RNI không đổi, dân số tăng gấp đôi sau khoảng 70 ÷ RNI năm (<b>quy tắc 70</b>).</p>
      <p><b>Tổng tỉ suất sinh</b> (TFR) là số con trung bình một phụ nữ sẽ sinh trong đời với các tỉ suất hiện tại; khoảng 2.1 là <b>mức sinh thay thế</b> khi ít trẻ chết. <b>Tỉ suất tử vong trẻ sơ sinh</b> (IMR) là số trẻ dưới một tuổi chết trên 1,000 ca sinh sống, một thước đo nhạy bén về chăm sóc y tế, dinh dưỡng và vệ sinh. CDR thấp có thể che giấu tử vong trẻ sơ sinh cao trong một dân số trẻ, và CDR cao có thể che giấu một dân số già và khỏe mạnh (CDR của Nhật Bản cao hơn của Niger).</p>
      <table class="data">
      <tr><th>${M.YEAR}</th><th>CBR</th><th>CDR</th><th>RNI</th><th>nhân đôi sau</th><th>TFR</th><th>IMR</th></tr>
      ${M.FEATURE.map(c => `<tr><td>${nm(c)}</td><td>${f1(M.CBR[c])}</td><td>${f1(M.CDR[c])}</td><td>${f2(M.RNI[c])}%</td><td>${dbl(c)}</td><td>${f2(M.TFR[c])}</td><td>${f1(M.IMR[c])}</td></tr>`).join('')}
      <tr><td>thế giới</td><td>${M.WORLD_RATES.cbr}</td><td>${M.WORLD_RATES.cdr}</td><td>${f2(M.rni(M.WORLD_RATES.cbr, M.WORLD_RATES.cdr))}%</td><td>${Math.round(M.double70(M.rni(M.WORLD_RATES.cbr, M.WORLD_RATES.cdr)))} năm</td><td>${M.WORLD_RATES.tfr}</td><td>${M.WORLD_RATES.imr}</td></tr>
      </table>
      <p>(UN WPP 2024; tử vong trẻ sơ sinh UN IGME. RNI tính từ các tỉ suất chưa làm tròn.) <b>Tuổi thọ</b> lúc sinh, số năm trung bình một trẻ sơ sinh sẽ sống với các tỉ suất tử hiện tại, hoàn thiện bức tranh.</p>
      <p>Bản đồ cho thấy quy luật: gia tăng tự nhiên cao nhất ở châu Phi hạ Sahara và một số vùng của Nam Á và Tây Á; hầu hết châu Âu, Nhật Bản, Hàn Quốc và nay là Trung Quốc có <b>suy giảm tự nhiên</b>, tức số ca tử nhiều hơn số ca sinh. Một nước vẫn có thể tăng dân số dù suy giảm tự nhiên nếu có người nhập cư đến; Mỹ và Canada tăng chủ yếu nhờ nhập cư.</p>
      <p>Hình: ${red('red')} gia tăng tự nhiên và ${blue('blue')} suy giảm tự nhiên, các ô của mỗi nước nhô lên theo tỉ suất của nó; năm nước lần lượt nhô lên.</p>`,
    cam: MAP(ST.dyn), lit: 'increase', look: {}, scene: 'dyn',
    fig: "Gia tăng tự nhiên, từng nước một",
  },
  {
    kicker: '2.5', title: "Mô hình chuyển đổi dân số", sub: "tỉ suất tử giảm trước, tỉ suất sinh theo sau",
    body: `
      <p class="lede">Mô hình chuyển đổi dân số (DTM) mô tả cách tỉ suất sinh và tử của một nước, và do đó tốc độ tăng dân số, thay đổi khi nước đó công nghiệp hóa và đô thị hóa. Nó được rút ra từ lịch sử châu Âu và Bắc Mỹ.</p>
      <table class="data">
      <tr><th>giai đoạn</th><th>tỉ suất sinh</th><th>tỉ suất tử</th><th>tăng trưởng</th><th>vì sao</th></tr>
      <tr><td>1 · ${M.STAGES[0].name.toLowerCase()}</td><td>cao</td><td>cao, dao động</td><td>chậm</td><td>đói kém, bệnh tật; không còn nước nào ngày nay</td></tr>
      <tr><td>2 · ${M.STAGES[1].name.toLowerCase()}</td><td>cao</td><td>giảm nhanh</td><td>nhanh</td><td>nguồn lương thực, nước sạch, vệ sinh, vắc-xin</td></tr>
      <tr><td>3 · ${M.STAGES[2].name.toLowerCase()}</td><td>giảm</td><td>thấp</td><td>chậm lại</td><td>thành phố, đi học, phụ nữ đi làm, tránh thai; nuôi con tốn hơn so với phần con kiếm được</td></tr>
      <tr><td>4 · ${M.STAGES[3].name.toLowerCase()}</td><td>thấp</td><td>thấp</td><td>gần bằng không</td><td>gia đình nhỏ do lựa chọn</td></tr>
      <tr><td>5 · ${M.STAGES[4].name.toLowerCase()}</td><td>rất thấp</td><td>tăng</td><td>âm</td><td>dân số già hóa: số ca tử vượt số ca sinh</td></tr>
      </table>
      <p>Các nước có thật, theo tỉ suất ${M.YEAR} của họ: ${M.DTM_REAL.map(q => `${nm(q.c)} (CBR ${f1(M.CBR[q.c])}, CDR ${f1(M.CDR[q.c])})`).join('; ')}. Niger ở cuối giai đoạn 2 hoặc đầu giai đoạn 3, Ấn Độ ở giai đoạn 3, Mỹ ở giai đoạn 4, Nhật Bản ở giai đoạn 5.</p>
      <p><b>Hạn chế của mô hình.</b> Nó giả định mọi nước sẽ đi theo con đường của châu Âu, do công nghiệp hóa thúc đẩy, nhưng tỉ suất tử của nhiều nước giảm chỉ trong vài thập kỷ nhờ y học nhập khẩu hơn là nhờ tăng trưởng kinh tế, và một số nước dừng lại ở giai đoạn 2 hoặc 3. Nó bỏ qua di cư. Chính sách của chính phủ có thể đẩy nhanh nó (Trung Quốc), còn văn hóa và tôn giáo có thể làm chậm nó. Giai đoạn 5 được thêm vào sau này và vẫn còn tranh luận. Nó không dự đoán điểm kết thúc và không nói gì về việc mỗi giai đoạn kéo dài bao lâu.</p>
      <p><b>Chuyển đổi dịch tễ học</b> (Abdel Omran, 1971) là người bạn đồng hành của nó: nguyên nhân tử vong thay đổi qua các giai đoạn. Giai đoạn 1, dịch bệnh và nạn đói (Cái chết Đen); giai đoạn 2, các đại dịch lùi dần (bệnh tả giảm đi nhờ nước sạch); giai đoạn 3, các bệnh thoái hóa và do con người gây ra (bệnh tim, ung thư); giai đoạn 4, các bệnh thoái hóa xuất hiện muộn hơn (y học đẩy chúng lên tuổi cao hơn); và một giai đoạn 5 có thể có, sự tái xuất hiện của các bệnh truyền nhiễm và ký sinh trùng (kháng kháng sinh, HIV/AIDS, COVID-19).</p>
      <p>Hình là một nước mô hình (các đường cong giả định): tỉ suất sinh màu mực và tỉ suất tử màu tối, gia tăng tự nhiên ${red('red')} nằm giữa hai đường, và dân số ${blue('blue')} tăng qua các giai đoạn 2 và 3, ổn định ở giai đoạn 4 và giảm ở giai đoạn 5. Bốn nước có thật đứng ở các giai đoạn của mình, tỉ suất sinh phía trên tỉ suất tử.</p>`,
    cam: { target: [ST.dtm, -0.2, 0], az: 0, el: 4, dist: 44 }, lit: 'gap', look: {}, scene: 'dtm',
    fig: "Chuyển đổi dân số",
  },
  {
    kicker: '2.6', title: "Thuyết Malthus", sub: "liệu con người có vượt quá lương thực của mình?",
    body: `
      <p class="lede">Năm ${M.MALTHUS.essay}, nhà kinh tế người Anh Thomas Malthus lập luận trong <i>An Essay on the Principle of Population</i> rằng dân số, nếu không bị kiềm chế, tăng theo cấp số nhân còn lương thực chỉ tăng theo cấp số cộng, nên con người sẽ luôn đè nặng lên nguồn lương thực của mình.</p>
      <p>Dân số có thể tăng gấp đôi sau mỗi ${M.MALTHUS.period} năm: 1, 2, 4, 8, 16. Lương thực, tốt nhất, cộng thêm cùng một lượng mỗi kỳ: 1, 2, 3, 4, 5. Sau ${M.MALTHUS.n} kỳ, số người gấp ${M.mPop(M.MALTHUS.n)} lần sẽ chia nhau lượng lương thực gấp ${M.mFood(M.MALTHUS.n)} lần. Dân số sẽ bị kìm lại bởi các <b>cản trở tích cực</b> làm tăng tử vong (đói kém, bệnh tật, chiến tranh) hoặc các <b>cản trở phòng ngừa</b> làm giảm sinh (“tiết chế đạo đức” của Malthus: kết hôn muộn và kiêng khem).</p>
      <p>Những người <b>tân Malthus</b> làm sống lại lập luận này trong thế kỷ XX, thêm vào sự cạn kiệt tài nguyên và môi trường: <i>The Population Bomb</i> (1968) của Paul Ehrlich dự đoán nạn đói hàng loạt trong thập niên 1970, và <i>The Limits to Growth</i> (1972) của Câu lạc bộ Rome mô hình hóa sự sụp đổ do sử dụng tài nguyên.</p>
      <p><b>Những người phê phán.</b> Nhà kinh tế người Đan Mạch Ester Boserup (1965) lập luận ngược lại: áp lực dân số thúc đẩy nông dân thâm canh, với công cụ mới, tưới tiêu và nhiều vụ thu hoạch mỗi năm, nên tăng trưởng dân số có thể làm tăng sản lượng lương thực. Julian Simon gọi trí tuệ sáng tạo của con người là “nguồn lực tối thượng”. Các nhà phê phán theo chủ nghĩa Marx cho rằng nạn đói do nghèo đói và phân phối bất bình đẳng gây ra, chứ không phải do số lượng người. Và Malthus không thể lường trước các cuộc cách mạng nông nghiệp, thương mại và tránh thai đã phá vỡ tỉ lệ của ông.</p>
      <table class="data">
      <tr><th>thế giới</th><th>${M.REAL.from}</th><th>${M.REAL.to}</th><th>chỉ số (${M.REAL.from} = 100)</th></tr>
      <tr><td>dân số (tỉ người)</td><td>${f2(M.POP_W[0][1])}</td><td>${f2(val(M.POP_W, M.REAL.to))}</td><td>${Math.round(M.popIdx(M.REAL.to))}</td></tr>
      <tr><td>sản lượng ngũ cốc (triệu tấn)</td><td>${n(M.CEREAL[0][1])}</td><td>${n(val(M.CEREAL, M.REAL.to))}</td><td>${Math.round(M.cerIdx(M.REAL.to))}</td></tr>
      <tr><td>ngũ cốc bình quân đầu người (kg)</td><td>${Math.round(1000 * M.perHead(M.REAL.from))}</td><td>${Math.round(1000 * M.perHead(M.REAL.to))}</td><td>${Math.round(100 * M.perHead(M.REAL.to) / M.perHead(M.REAL.from))}</td></tr>
      </table>
      <p>(UN WPP; FAO.) Từ năm 1961, lương thực tăng nhanh hơn dân số, trước hết nhờ giống, phân bón và tưới tiêu của Cách mạng Xanh. Nạn đói vẫn còn, nhưng chủ yếu ở nơi nghèo đói, xung đột và phân phối kém khiến lương thực không đến được với người dân, điều này ủng hộ các nhà phê phán. Những người tân Malthus đáp lại rằng thành quả phụ thuộc vào nhiên liệu hóa thạch, các tầng nước ngầm đang cạn và đất đai có thể không bền.</p>
      <p>Hình: bên trái, mô hình của Malthus, ${red('red')} dân số và ${blue('blue')} lương thực, khoảng trống tô bóng là số người mà các cản trở của ông sẽ loại bỏ; bên phải, những gì đã xảy ra.</p>`,
    cam: { target: [ST.malthus - 0.3, 2.5, 0], az: 0, el: 6, dist: 54 }, lit: 'model', look: {}, scene: 'malthus',
    fig: "Malthus và những gì đã xảy ra",
  },
  {
    kicker: '2.7', title: "Chính sách dân số", sub: "các chính phủ cố điều chỉnh số ca sinh và số người đến",
    body: `
      <p class="lede">Các chính phủ cố thay đổi số con mà công dân của họ sinh ra, và ai được vào nước. Kết quả thường nhỏ hơn, chậm hơn hoặc khác với dự định.</p>
      <p>Chính sách <b>hạn chế sinh</b> cố hạ tỉ suất sinh: các chương trình kế hoạch hóa gia đình, tiếp cận biện pháp tránh thai, các chiến dịch giáo dục, và ở mức cực đoan là cưỡng chế. Chính sách <b>khuyến khích sinh</b> cố nâng nó lên: tiền cho mỗi đứa con, nghỉ thai sản và nghỉ chăm con có lương, giữ trẻ, ưu đãi thuế, nhà ở, và đôi khi hạn chế biện pháp tránh thai và phá thai. Chính sách <b>nhập cư</b> quyết định ai được vào và ở lại: hạn ngạch theo nguồn gốc, điểm cho kỹ năng, đoàn tụ gia đình, chương trình lao động khách và tái định cư người tị nạn.</p>
      <table class="data">
      <tr><th></th><th>năm</th><th>chính sách</th></tr>
      ${M.POLICIES.map(p => `<tr><td>${nm(p.c)}</td><td>${p.y}</td><td>${p.kind === 'anti' ? 'antinatalist' : p.kind === 'pro' ? 'pronatalist' : 'immigration'}: ${p.what}</td></tr>`).join('')}
      </table>
      <p><b>Chính sách một con của Trung Quốc</b> (${M.CHINA.one}–2015) giới hạn hầu hết các cặp vợ chồng thành thị chỉ có một con, được thực thi bằng tiền phạt, sức ép và việc cưỡng bức phá thai và triệt sản; các gia đình nông thôn thường được phép có con thứ hai nếu con đầu là con gái. Nhưng mức sinh của Trung Quốc đã giảm từ ${f2(val(M.CHINA_TFR, 1970))} con trên mỗi phụ nữ năm 1970 xuống ${f2(val(M.CHINA_TFR, 1980))} năm 1980, dưới chiến dịch trước đó “muộn hơn, thưa hơn, ít hơn”. Hệ quả của nó gồm tỉ số giới tính lệch về phía bé trai (do phá thai chọn lọc giới tính), dân số già hóa nhanh và gia đình “4-2-1” (bốn ông bà, hai cha mẹ, một đứa con). Giới hạn được nâng lên hai con năm ${M.CHINA.two} và ba con năm ${M.CHINA.three}; mức sinh vẫn tiếp tục giảm, xuống ${f2(val(M.CHINA_TFR, M.YEAR))} vào năm ${M.YEAR} (UN WPP).</p>
      <p><b>Các chính sách khuyến khích sinh</b> hầu như chỉ nâng mức sinh lên chút ít: Hàn Quốc đã chi rất nhiều từ năm 2006, và TFR của nước này là ${M.TFR['South Korea']} vào năm ${M.YEAR}, thấp nhất thế giới. Việc Romania cấm phá thai năm 1966 làm số ca sinh tăng gấp đôi trong một năm, rồi nhiều phụ nữ chuyển sang phá thai bất hợp pháp và tử vong mẹ tăng lên. Các chính sách gia đình lâu đời của Pháp được ghi công là đã giữ mức sinh của nước này thuộc hàng cao nhất châu Âu.</p>
      <p>Hình: các ghim trên bản đồ nhô lên vào năm của chúng, ${red('red')} hạn chế sinh, ${blue('blue')} khuyến khích sinh, các đạo luật nhập cư màu tối; Trung Quốc nhô lên trong những năm chính sách một con; phía sau là tổng tỉ suất sinh của Trung Quốc, 1950–${M.YEAR}.</p>`,
    cam: { target: [ST.policy, 1.4, -3.2], az: 0, el: 46, dist: 98 }, lit: 'chinatfr', look: {}, scene: 'policy',
    fig: "Chính sách dân số",
  },
  {
    kicker: '2.8', title: "Phụ nữ và biến đổi dân số", sub: "đi học, đi làm và gia đình nhỏ hơn",
    body: `
      <p class="lede">Khi phụ nữ được tiếp cận giáo dục, việc làm có lương và chăm sóc y tế, và khi địa vị pháp lý và xã hội của họ được nâng lên, họ có xu hướng kết hôn muộn hơn và sinh ít con hơn. Vai trò thay đổi của phụ nữ là một trong những lực mạnh nhất đằng sau việc mức sinh giảm.</p>
      <p><b>Giáo dục.</b> Các cô gái ở lại trường kết hôn và sinh con muộn hơn, biết nhiều hơn về tránh thai và sức khỏe trẻ em, và có thể kiếm được nhiều hơn, điều này làm tăng cái giá của thời gian rời khỏi công việc. <b>Việc làm.</b> Việc làm có lương ngoài gia đình cho phụ nữ thu nhập và lý do để trì hoãn và hạn chế số lần sinh. <b>Sức khỏe và tránh thai.</b> Tử vong trẻ sơ sinh thấp hơn nghĩa là cha mẹ cần sinh ít lần hơn để nuôi được số con mong muốn; tiếp cận kế hoạch hóa gia đình cho phép phụ nữ lựa chọn. <b>Quyền.</b> Các luật về độ tuổi kết hôn, tài sản và thừa kế cũng thay đổi lựa chọn của phụ nữ.</p>
      <p>Trên ${M.SCATTER.length} nước, phụ nữ từ 25 tuổi trở lên có số năm đi học càng nhiều thì phụ nữ sinh càng ít con: hệ số tương quan là r = ${f2(M.CORR)} (UNDP; UN WPP, ${M.YEAR}).</p>
      <table class="data">
      <tr><th></th><th>${M.PATHS.Bangladesh[0][0]}</th><th>${M.YEAR}</th></tr>
      ${Object.entries(M.PATHS).map(([c, P]) => `<tr><td>${c}: số năm đi học của phụ nữ</td><td>${P[0][1]}</td><td>${P[P.length - 1][1]}</td></tr><tr><td>${c}: số con trên mỗi phụ nữ</td><td>${P[0][2]}</td><td>${P[P.length - 1][2]}</td></tr>`).join('')}
      </table>
      <p><b>Bangladesh</b>, vào năm 1990 vẫn chủ yếu là nông thôn và nghèo, đã giảm một nửa mức sinh nhờ việc đi học của các bé gái (gồm cả học bổng cho nữ sinh trung học), các nhân viên y tế cộng đồng đưa biện pháp tránh thai đến các làng, và việc làm của phụ nữ trong ngành may mặc. <b>Iran</b> thúc đẩy giáo dục phụ nữ và một chương trình kế hoạch hóa gia đình quốc gia, và mức sinh của nước này giảm nhanh hơn hầu hết các nước. Ở Ấn Độ, bang <b>Kerala</b>, từ lâu vượt xa phần còn lại của đất nước về tỉ lệ biết chữ của phụ nữ, đã đạt mức sinh thay thế sớm hơn nhiều thập kỷ so với toàn Ấn Độ.</p>
      <p>Tương quan không phải là bằng chứng của nhân quả: các nước giàu hơn, đô thị hơn có cả nhiều năm đi học hơn lẫn ít ca sinh hơn, và tử vong trẻ em thấp hơn góp phần vào cả hai. Nhưng cho phụ nữ đi học là một trong số ít chính sách gắn với mức sinh thấp hơn ở mọi nơi mà không cần cưỡng chế.</p>
      <p>Hình: mỗi nước là một chấm tối; ${red('red')} đường đi của Bangladesh và ${blue('blue')} của Iran, ${M.WOMEN.from}–${M.YEAR}, di chuyển xuống dưới và sang phải.</p>`,
    cam: { target: [ST.women - 0.4, 0.1, 0], az: 0, el: 4, dist: 36 }, lit: 'bangladesh', look: {}, scene: 'women',
    fig: "Việc đi học của phụ nữ và mức sinh",
  },
  {
    kicker: '2.9', title: "Dân số già hóa", sub: "ít lao động hơn cho mỗi người cao tuổi",
    body: `
      <p class="lede">Khi tỉ suất sinh vẫn thấp và con người sống lâu hơn, dân số già đi: tỉ lệ người cao tuổi tăng và tỉ lệ người lao động giảm. Già hóa thay đổi những gì một nước chi tiêu, ai làm việc của nước đó và nước đó trả lương hưu bằng cách nào.</p>
      <table class="data">
      <tr><th>từ 65 tuổi trở lên</th><th>1950</th><th>${M.YEAR}</th></tr>
      ${M.AGING.map(c => `<tr><td>${nm(c)}</td><td>${f1(val(M.OLD[c], 1950))}%</td><td>${f1(val(M.OLD[c], M.YEAR))}%</td></tr>`).join('')}
      </table>
      <p>(UN WPP 2024.) Ở Nhật Bản, năm 1950 có ${f1(val(M.WORKERS.Japan, 1950))} người từ 15–64 tuổi cho mỗi người từ 65 tuổi trở lên; năm ${M.YEAR} có ${f1(val(M.WORKERS.Japan, M.YEAR))}. Nigeria, trẻ và tăng nhanh, hầu như không thay đổi.</p>
      <p><b>Hệ quả.</b> <b>Tỉ lệ phụ thuộc người già</b> tăng nghĩa là ít người nộp thuế hơn cho mỗi người hưởng lương hưu, nên chính phủ tăng thuế hoặc tuổi nghỉ hưu, hoặc cắt giảm phúc lợi. Chăm sóc y tế và chăm sóc dài hạn tăng lên; trường học đóng cửa và thiếu hụt lao động xuất hiện. Dân số già hơn có thể bỏ phiếu cho những ưu tiên khác. Các vùng nông thôn, bị người trẻ rời bỏ, già đi nhanh nhất: Nhật Bản có hàng triệu căn nhà trống (<i>akiya</i>), và một số làng ở Ý bán nhà với giá tượng trưng một euro để thu hút cư dân.</p>
      <p><b>Các giải pháp.</b> <b>Nhập cư</b> của những người trong độ tuổi lao động (Canada và Đức tiếp nhận nhiều; Nhật Bản đã dần mở các chương trình cho lao động nước ngoài); các chính sách <b>khuyến khích sinh</b> (2.7); giữ người cao tuổi làm việc lâu hơn; và <b>tự động hóa</b>, như robot của Nhật Bản trong nhà máy và trong chăm sóc người già. Vì phụ nữ sống lâu hơn nam giới, những độ tuổi cao nhất phần lớn là nữ, và việc chăm sóc họ chủ yếu đổ lên vai phụ nữ.</p>
      <p>Hình: tỉ lệ từ 65 tuổi trở lên, ${red('red')} Nhật Bản, ${blue('blue')} Ý, màu tối là Hoa Kỳ, màu mực là Trung Quốc và màu nhạt là Nigeria; và những người trong độ tuổi lao động của Nhật Bản đứng cho mỗi ${red('red')} người cao tuổi, từng năm một.</p>`,
    cam: { target: [ST.aging - 1.4, 0.9, 0], az: 0, el: 8, dist: 54 }, lit: 'old0', look: {}, scene: 'aging',
    fig: "Dân số già hóa",
  },
  {
    kicker: '2.10', title: "Nguyên nhân của di cư", sub: "đẩy, hút, khoảng cách và những gì nằm giữa",
    body: `
      <p class="lede">Di cư là việc chuyển đến một nơi mới lâu dài hoặc trong thời gian dài. Con người di chuyển vì những điều kiện đẩy họ ra khỏi một nơi và kéo họ đến một nơi khác, được cân nhắc với những trở ngại ở giữa.</p>
      <p><b>Các nhân tố đẩy và hút</b> gồm kinh tế (việc làm, tiền lương, đất đai), xã hội (giáo dục, gia đình, phân biệt đối xử), chính trị (chiến tranh, đàn áp, tự do), môi trường (hạn hán, lũ lụt, khí hậu, một khí hậu dễ chịu) và văn hóa (tôn giáo, ngôn ngữ). Cùng một nhân tố có thể đẩy từ nơi này và hút đến nơi khác: lương thấp đẩy, lương cao hút. Các nhân tố kinh tế thúc đẩy phần lớn di cư tự nguyện.</p>
      <p><b>Trở ngại trung gian</b> là những rào cản giữa nơi đi và nơi đến: khoảng cách và chi phí của nó, núi và biển, biên giới và luật nhập cư, ngôn ngữ. <b>Cơ hội trung gian</b> là một cơ hội gặp trên đường, chẳng hạn một việc làm ở một thành phố trước điểm đến, khiến cuộc di chuyển dừng lại ở đó (Everett Lee, 1966; Samuel Stouffer, 1940). <b>Sự suy giảm theo khoảng cách</b>: nơi càng xa thì càng ít người di cư đến được.</p>
      <p><b>Các quy luật di cư của Ravenstein</b> (E. G. Ravenstein, 1885 và 1889), rút ra từ số liệu điều tra dân số của Anh, vẫn mô tả phần lớn hiện tượng di cư:</p>
      <table class="data">${M.RAVENSTEIN.map((r, i) => `<tr><td>${i + 1}</td><td>${r}</td></tr>`).join('')}</table>
      <p>(Phụ nữ chủ yếu di cư trong nước còn nam giới ra nước ngoài là tình hình nước Anh thời Ravenstein; ngày nay phụ nữ chiếm khoảng một nửa số người di cư quốc tế.)</p>
      <p><b>Chuyển đổi tính di động của Zelinsky</b> (Wilbur Zelinsky, 1971) gắn loại hình di cư với giai đoạn của chuyển đổi dân số:</p>
      <table class="data">${M.ZELINSKY.map((z, i) => `<tr><td>giai đoạn ${i + 1}</td><td>${z}</td></tr>`).join('')}</table>
      <p>Hình là một vùng mô hình (giả định): ${red('red')} nhân tố đẩy khiến ${M.MOVERS.length} người di cư rời làng; ${blue('blue')} nhân tố hút kéo họ đến thành phố. ${M.MOVE_COUNT[0]} dừng lại ở thị trấn chợ gần đó, ${M.MOVE_COUNT[1]} dừng ở thành phố của vùng, một cơ hội trung gian, và chỉ ${M.MOVE_COUNT[2]} vượt qua dãy núi, trở ngại trung gian, để đến thành phố lớn: sự suy giảm theo khoảng cách, và di cư theo từng bước.</p>`,
    cam: { target: [ST.causes, 0.4, 0.6], az: 0, el: 42, dist: 56 }, lit: 'migrants', look: {}, scene: 'causes',
    fig: "Đẩy, hút và dãy núi ở giữa",
  },
  {
    kicker: '2.11', title: "Di cư cưỡng bức và tự nguyện", sub: "người tị nạn, người di dời trong nước, và nhiều dạng di chuyển theo lựa chọn",
    body: `
      <p class="lede">Di cư là <b>cưỡng bức</b> khi con người bị buộc phải di chuyển bởi bạo lực, đàn áp hoặc thiên tai, và là <b>tự nguyện</b> khi họ chọn di chuyển, thường vì cơ hội kinh tế. Hầu hết các cuộc di chuyển thực tế nằm ở giữa: một lựa chọn được đưa ra dưới áp lực.</p>
      <p><b>Di cư cưỡng bức.</b> <b>Người tị nạn</b> là người đã vượt qua biên giới quốc tế vì nỗi sợ bị đàn áp, chiến tranh hoặc bạo lực có cơ sở (Công ước về người tị nạn năm 1951). <b>Người xin tị nạn</b> là người đã xin sự bảo vệ đó và đang chờ quyết định. <b>Người di dời trong nước</b> (IDP) là người đã bỏ nhà chạy đi nhưng vẫn ở trong chính đất nước mình, và do đó không có địa vị pháp lý quốc tế. Buôn bán nô lệ xuyên Đại Tây Dương, đã chở khoảng 12.5 triệu người châu Phi sang châu Mỹ, là cuộc di cư cưỡng bức lớn nhất trong lịch sử. Đến ${M.DISPLACED.year} hơn ${M.DISPLACED.total} triệu người đã bị buộc phải rời bỏ nơi ở (UNHCR).</p>
      <table class="data">
      <tr><th>cuối năm ${M.DISPLACED.year}</th><th>triệu</th></tr>
      <tr><td>người tị nạn từ</td><td>${M.REF_TOP.slice(0, 5).map(([c, v]) => `${nm(c)} ${v}`).join(' · ')}</td></tr>
      <tr><td>người tị nạn ở</td><td>${M.HOST_TOP.slice(0, 5).map(([c, v]) => `${nm(c)} ${v}`).join(' · ')}</td></tr>
      <tr><td>IDP ở</td><td>${M.IDP_TOP.slice(0, 5).map(([c, v]) => `${nm(c)} ${v}`).join(' · ')}</td></tr>
      </table>
      <p>(UNHCR. Người tị nạn thuộc thẩm quyền của UNHCR; người Venezuela ở nước ngoài phần lớn được tính riêng, là những người khác cần được bảo vệ.) Hầu hết người tị nạn ở lại một nước <b>láng giềng</b>, thường là nước nghèo: người Afghanistan ở Iran và Pakistan, người Syria ở Thổ Nhĩ Kỳ, người Nam Sudan ở Uganda, người Sudan ở Chad.</p>
      <p><b>Di cư tự nguyện</b> có nhiều dạng. Di cư <b>trong nước</b> diễn ra bên trong một nước, trước hết là di cư <b>từ nông thôn ra thành thị</b> (hàng trăm triệu lao động nông thôn của Trung Quốc đến các thành phố ven biển) và di chuyển giữa các vùng (Đại Di cư của khoảng sáu triệu người Mỹ gốc Phi từ miền Nam nông thôn đến các thành phố miền Bắc và miền Tây, 1910–1970). Di cư <b>quốc tế</b> vượt qua biên giới. <b>Di cư theo chuỗi</b> đi theo họ hàng và hàng xóm đã đi trước. <b>Di cư theo bước</b> diễn ra từng giai đoạn, từ làng lên thị trấn rồi lên thành phố. <b>Lao động khách</b> được mời trong một thời hạn nhất định (Chương trình Bracero của Mỹ với Mexico, 1942–1964; thỏa thuận của Tây Đức với Thổ Nhĩ Kỳ, 1961). <b>Người di cư xuyên quốc gia</b> sống đồng thời ở hai nước, gửi tiền về và giữ các mối liên hệ. <b>Chăn thả di động theo mùa</b> (transhumance) là việc người chăn nuôi đưa gia súc di chuyển theo mùa giữa các đồng cỏ.</p>
      <p>Hình: ${red('red')} các nước người tị nạn đến từ đó, ${blue('blue')} các nước tiếp nhận họ, mỗi nước nhô lên theo số lượng (các nước có ít nhất ${M.REF_MIN * 1000} nghìn người); các tuyến đường chính ở giữa; và các cột màu tối cho những người di dời trong nước.</p>`,
    cam: MAP(ST.forced), lit: 'flows', look: {}, scene: 'forced',
    fig: "Người tị nạn và người bị di dời, 2024",
  },
  {
    kicker: '2.12', title: "Tác động của di cư", sub: "kiều hối, chảy máu chất xám và lao động nhập cư",
    body: `
      <p class="lede">Di cư làm thay đổi cả những nơi người ta rời đi lẫn những nơi họ đến: nền kinh tế, dân số, chính trị và văn hóa của chúng.</p>
      <p><b>Kiều hối</b> là tiền người di cư gửi về nhà. Chúng là một trong những dòng tiền lớn nhất đến các nước đang phát triển, lớn hơn viện trợ nước ngoài, và chúng chi trả cho lương thực, học phí, nhà cửa và các cơ sở kinh doanh nhỏ. Một số nước phụ thuộc rất nhiều vào chúng:</p>
      <table class="data">
      <tr><th>kiều hối nhận được, % GDP, 2024</th><th></th></tr>
      ${M.REMIT_TOP.slice(0, 6).map(([c, v]) => `<tr><td>${nm(c)}</td><td>${v}%</td></tr>`).join('')}
      </table>
      <p>(Ngân hàng Thế giới.) Phần lớn người di cư của Tajikistan làm việc ở Nga; của Nepal ở các nước vùng Vịnh, Malaysia và Ấn Độ; của người Trung Mỹ ở Hoa Kỳ. Ấn Độ nhận nhiều kiều hối nhất tính bằng đô la trong tất cả các nước.</p>
      <p><b>Chảy máu chất xám</b> là sự mất đi những người có học thức và kỹ năng, như bác sĩ, y tá và kỹ sư, do di cư, gây tổn thất cho các nước đã chi trả cho việc đào tạo họ. Các nước tiếp nhận được lợi (<b>thu hút chất xám</b>), và một số người di cư trở về với kỹ năng và vốn.</p>
      <p><b>Sự phụ thuộc vào lao động nhập cư.</b> Các nước vùng Vịnh vận hành nhờ lao động nước ngoài: người nhập cư chiếm ${M.MIGSHARE.Qatar}% dân số Qatar và ${M.MIGSHARE['United Arab Emirates']}% dân số Các Tiểu vương quốc Ả Rập Thống nhất (UN DESA, 2024), phần lớn là nam giới từ Nam Á, Đông Nam Á và châu Phi làm việc trong xây dựng và dịch vụ theo chế độ bảo trợ <i>kafala</i>, vốn buộc người lao động vào một chủ thuê. UAE có ${Math.round(UAE.sexRatio)} nam trên 100 nữ (UN WPP, ${M.YEAR}): tháp dân số của nước này phình ra ở nam giới từ 20–49 tuổi. Các nước giàu cũng phụ thuộc vào người di cư trong công việc đồng áng, chăm sóc và y tế.</p>
      <p><b>Các tác động khác.</b> Nơi đi có thể mất đi những người trẻ trưởng thành, để lại nhiều trẻ em, người già và phụ nữ hơn; nơi đến có thêm lao động và người nộp thuế, và thường là dân số trẻ hơn. Người di cư lập nên các <b>khu cư trú dân tộc</b> và các khu phố, làm thay đổi ẩm thực, ngôn ngữ, tôn giáo và cảnh quan, và truyền bá ý tưởng theo cả hai chiều. Di cư cũng có thể gây căng thẳng: <b>chủ nghĩa bản địa</b> và chính trị chống người nhập cư, cạnh tranh một số việc làm và nhà ở, và các tranh luận về biên giới và quyền công dân.</p>
      <p>Hình: ${red('red')} mỗi nước nhô lên theo kiều hối tính theo tỉ lệ trong GDP của nó (nơi chúng chiếm ${M.REMIT_MIN}% trở lên), với tiền chảy về nhà dọc năm hành lang; ${blue('blue')} các nước vùng Vịnh nhô lên theo tỉ lệ người di cư trong dân số; và tháp dân số của UAE, nam giới ${blue('blue')}.</p>`,
    cam: MAP(ST.effects), lit: 'remit', look: {}, scene: 'effects',
    fig: "Kiều hối và lao động nhập cư",
  },
];

const D21 = d => () => [["trên km²", n(d.v)], ['measures', d.def]];
const pyrFacts = r => () => [["dưới 15", `${Math.round(r.youngShare)}%`], ["từ 65 tuổi trở lên", `${Math.round(r.oldShare)}%`], ["tỉ lệ phụ thuộc", `${Math.round(r.dr)}`], ["tỉ số giới tính", `${Math.round(r.sexRatio)} nam trên 100 nữ`]];
const feat = s => M.FEATURE[M.featureAt(s.c)];
const svc = sv => s => { const t = M.townT(s.c), p = M.townPop(t); return [['year', f1(t)], ['demand', `${n(p)} thousand`], ['capacity', `${sv.cap} thousand`], ['use', `${Math.round(100 * p / sv.cap)}%`]]; };
const old = (c, i) => s => { const y = M.ageYear(s.c); return [['year', `${Math.floor(y)}`], ["từ 65 tuổi trở lên", `${f1(M.oldAt(c, y))}%`], ["năm 1950", `${f1(val(M.OLD[c], 1950))}%`]]; };

export const PLATES = {
  density: { text: "Các ô của mỗi nước nhô lên theo mật độ dân số, người trên km² đất (UN WPP 2024, 2023), trên thang logarit: một ô đông gấp mười lần thì cao hơn một bậc, chứ không cao gấp mười lần.", facts: () => [['Bangladesh', `${n(M.DENS.Bangladesh)} trên km²`], ['India', `${n(M.DENS.India)} trên km²`], ['United States', `${n(M.DENS.USA)} trên km²`], ['Canada', `${n(M.DENS.Canada)} trên km²`]] },
  giants: { text: "Ấn Độ và Trung Quốc, hai nước đông dân nhất. Ấn Độ vượt Trung Quốc năm 2023 theo ước tính của LHQ.", facts: () => [['India', `${n(M.GIANTS.India)} million`], ['China', `${n(M.GIANTS.China)} million`], ["tỉ lệ của thế giới", `${Math.round(100 * M.giantShare)}%`]] },
  corridor: { text: "Mexico sang Hoa Kỳ, hành lang di cư giữa hai nước lớn nhất thế giới (IOM, World Migration Report 2024).", facts: () => [["người sinh ra ở Mexico sống tại Mỹ", `gần ${M.CORRIDOR.n} triệu`], ["người di cư trên toàn thế giới", `${M.WORLD.migrants} triệu (${M.WORLD.migYear})`]] },
  egypt: { text: "Ai Cập: khoảng một triệu km² đất, hầu như toàn là sa mạc; chỉ nước sông Nile mới làm cho trồng trọt trở nên khả thi.", facts: () => [['land', `${n(M.EGYPT.land)} km²`], ['arable', `${M.EGYPT.arable.toFixed(1)}% (${n(M.EGYPT.arableKm)} km²)`], ['people', `${f1(M.EGYPT.pop / 1e6)} million`]] },
  nile: { text: `Thung lũng và đồng bằng sông Nile, vẽ tay trên các ô của bản đồ: nơi sinh sống của khoảng ${M.NILE_SHARE}% người Ai Cập. Những người đứng trên đó là hình ảnh minh họa cho tỉ lệ ấy, không phải số đếm.`, facts: () => [["Cairo", "ở đầu đồng bằng"], ["Aswan", "Đập Cao, 1970"]] },
  arith: { text: "Mật độ số học: toàn bộ dân số trên toàn bộ diện tích đất. Nó che giấu việc phần lớn Ai Cập là vùng trống.", facts: D21(M.DENSITY[0]) },
  agri: { text: "Mật độ nông nghiệp: nông dân trên đất canh tác. Nhiều nông dân trên ít đất nghĩa là các trang trại nhỏ, thâm dụng sức người.", facts: D21(M.DENSITY[1]) },
  phys: { text: "Mật độ sinh lý: toàn bộ dân số trên phần đất có thể trồng lương thực. Của Ai Cập thuộc hàng cao nhất thế giới.", facts: () => [...D21(M.DENSITY[2])(), ["lần mật độ số học", `${Math.round(D.phys / D.arith)}`]] },
  townpop: { text: `Một thành phố mô hình (giả định) tăng ${100 * M.TOWN.r}% mỗi năm: nó tăng gấp đôi sau khoảng ${Math.round(M.double70(100 * M.TOWN.r))} năm.`, facts: s => { const t = M.townT(s.c); return [['year', f1(t)], ['people', `${n(M.townPop(t))} thousand`]]; } },
  capacity: { text: "Công suất của mỗi dịch vụ: có thể phục vụ bao nhiêu người trước khi quá tải, một sức chứa của thành phố.", facts: () => TOWN_OVER.map(([nmx, y], i) => [nmx, `${M.TOWN.services[i].cap} nghìn, đầy sau ${f1(y)} năm`]) },
  ...Object.fromEntries(M.TOWN.services.map(sv => [sv.key, { text: `${sv.name} (một mô hình): màu xanh lam là nhu cầu có thể đáp ứng, màu đỏ là nhu cầu vượt quá công suất.`, facts: svc(sv) }])),
  niger: { text: "Niger, 2023: một tháp mở rộng. Mỗi nhóm tuổi rộng hơn nhóm trên nó: tỉ suất sinh cao, và một dân số trẻ với đà tăng lớn.", facts: pyrFacts(C['Niger']) },
  usa: { text: "Hoa Kỳ, 2023: một tháp gần ổn định, với thế hệ bùng nổ trẻ sơ sinh ở độ tuổi 60 và 70 và con cái họ ở độ tuổi 30.", facts: pyrFacts(C['United States']) },
  japan: { text: "Nhật Bản, 2023: một tháp thu hẹp, đáy hẹp, với thế hệ bùng nổ sau chiến tranh ở độ tuổi 70 và số bà lão nhiều hơn hẳn số ông lão.", facts: pyrFacts(C['Japan']) },
  cursor: { text: "Một nhóm năm tuổi trên cả ba tháp: tỉ lệ của nó trong mỗi dân số.", facts: s => { const k = Math.max(M.pyrLit(s.c), 0); return [['ages', M.BANDS[k]], ...M.PYRS.map(p => [p.name, `${f1(100 * (M.PYR[p.c].male[k] + M.PYR[p.c].female[k]) / C[p.c].tot)}%`])]; } },
  increase: { text: "Gia tăng tự nhiên, 2023: tỉ suất sinh thô trừ tỉ suất tử thô, chia cho 10, tính bằng phần trăm (UN WPP). Không tính di cư.", facts: s => { const c = feat(s); return [['country', nm(c)], ['RNI', `${f2(M.RNI[c])}%`], ["thời gian tăng gấp đôi", dbl(c)]]; } },
  decrease: { text: "Suy giảm tự nhiên: số ca tử nhiều hơn số ca sinh. Hầu hết châu Âu, Nhật Bản, Hàn Quốc, và từ năm 2022 là Trung Quốc.", facts: () => ['Japan', 'Italy', 'China', 'South Korea'].map(c => [nm(c), `${f2(M.RNI[c])}%`]) },
  featured: { text: "Lần lượt năm nước, từ nước tăng nhanh nhất đến một nước đang thu hẹp.", facts: s => { const c = feat(s); return [['country', nm(c)], ['CBR', f1(M.CBR[c])], ['CDR', f1(M.CDR[c])], ['TFR', f2(M.TFR[c])], ['IMR', f1(M.IMR[c])]]; } },
  cbr: { text: "Tỉ suất sinh thô của một nước mô hình (đường cong giả định): cao đến giai đoạn 3, rồi giảm.", facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1}`], ["ca sinh trên 1,000", f1(M.dtmCbr(x))]]; } },
  cdr: { text: "Tỉ suất tử thô (đường cong giả định): nó giảm trước, ở giai đoạn 2, và tăng lại ở giai đoạn 5 khi dân số già đi.", facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1}`], ["ca tử trên 1,000", f1(M.dtmCdr(x))]]; } },
  gap: { text: "Gia tăng tự nhiên: khoảng cách giữa hai tỉ suất. Rộng nhất vào cuối giai đoạn 2, khi tỉ suất tử đã giảm còn tỉ suất sinh thì chưa.", facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1} · ${M.STAGES[M.stageOf(x)].name.toLowerCase()}`], ['RNI', `${f2(M.rni(M.dtmCbr(x), M.dtmCdr(x)))}%`]]; } },
  dpop: { text: "Dân số, theo thang riêng của nó: tăng nhanh nhất ở giai đoạn 2, ổn định ở giai đoạn 4 và thu hẹp ở giai đoạn 5.", facts: s => { const x = M.dtmX(s.c); return [['population', `${f1(M.dtmPop(x))} × giai đoạn 1`], ["nguyên nhân tử vong", M.STAGES[M.stageOf(x)].et]]; } },
  real: { text: "Bốn nước có thật, 2023, mỗi nước là tỉ suất sinh (màu mực) trên tỉ suất tử (màu tối), đặt ở giai đoạn phù hợp với các tỉ suất của nó (UN WPP).", facts: () => M.DTM_REAL.map(q => [nm(q.c), `CBR ${f1(M.CBR[q.c])} · CDR ${f1(M.CDR[q.c])}`]) },
  model: { text: `Mô hình của Malthus (${M.MALTHUS.essay}): dân số tăng gấp đôi sau mỗi ${M.MALTHUS.period} năm, lương thực chỉ thêm một lượng cố định. Khoảng trống tô bóng là số người mà các cản trở của ông sẽ loại bỏ.`, facts: s => { const k = Math.floor(M.malN(s.c) + 1e-9); return [['period', `${k} (${k * M.MALTHUS.period} năm)`], ['people', `${M.mPop(k)}×`], ['food', `${M.mFood(k)}×`]]; } },
  realpop: { text: "Dân số thế giới, dưới dạng chỉ số với 1961 = 100 (UN WPP).", facts: s => { const y = M.malYear(s.c); return [['year', `${Math.floor(y)}`], ['index', `${Math.round(M.popIdx(y))}`]]; } },
  realfood: { text: "Sản lượng ngũ cốc thế giới, dưới dạng chỉ số với 1961 = 100 (FAO): nó tăng nhanh hơn dân số.", facts: s => { const y = M.malYear(s.c); return [['year', `${Math.floor(y)}`], ['index', `${Math.round(M.cerIdx(y))}`], ["trên mỗi người", `${Math.round(1000 * M.perHead(y))} kg`]]; } },
  anti: { text: "Chính sách hạn chế sinh: để hạ tỉ suất sinh.", facts: () => M.POLICIES.filter(p => p.kind === 'anti').map(p => [`${nm(p.c)} ${p.y}`, p.what]) },
  pro: { text: "Chính sách khuyến khích sinh: để nâng tỉ suất sinh.", facts: () => M.POLICIES.filter(p => p.kind === 'pro').map(p => [`${nm(p.c)} ${p.y}`, p.what]) },
  imm: { text: "Các đạo luật nhập cư làm thay đổi ai được phép đến.", facts: () => M.POLICIES.filter(p => p.kind === 'imm').map(p => [`${nm(p.c)} ${p.y}`, p.what]) },
  onechild: { text: `Trung Quốc trong thời chính sách một con, ${M.CHINA.one}–2015.`, facts: () => [["TFR 1980", f2(val(M.CHINA_TFR, 1980))], ["TFR 2015", f2(val(M.CHINA_TFR, 2015))], [`TFR ${M.YEAR}`, f2(val(M.CHINA_TFR, M.YEAR))]] },
  chinatfr: { text: "Tổng tỉ suất sinh của Trung Quốc, 1950–2023 (UN WPP), dưới các quy định của nước này: phần lớn mức giảm xảy ra trước chính sách một con. Chỗ trũng gần năm 1960 là nạn đói của Đại nhảy vọt.", facts: s => { const y = M.polYear(s.c); return [['year', `${Math.floor(y)}`], ["con trên mỗi phụ nữ", y >= 1950 ? f2(M.at(M.CHINA_TFR, y)) : '—']]; } },
  countries: { text: `${M.SCATTER.length} nước: số năm đi học trung bình của phụ nữ từ 25 tuổi trở lên (UNDP) so với tổng tỉ suất sinh (UN WPP), ${M.YEAR}.`, facts: () => [['correlation', `r = ${f2(M.CORR)}`], ['Niger', `${M.SCHOOL.Niger} năm · ${f2(M.TFR.Niger)} con`], ['South Korea', `${M.SCHOOL['South Korea']} năm · ${f2(M.TFR['South Korea'])} con`]] },
  bangladesh: { text: "Bangladesh: khi việc đi học của phụ nữ tăng, mức sinh giảm một nửa.", facts: s => { const y = M.womYear(s.c), [a, b] = M.pathAt(M.PATHS['Bangladesh'], y); return [['year', `${Math.floor(y)}`], ['schooling', `${f1(a)} years`], ['TFR', f2(b)]]; } },
  iran: { text: "Iran: việc đi học của phụ nữ tăng hơn gấp đôi, và mức sinh giảm xuống dưới mức thay thế vào năm 2000.", facts: s => { const y = M.womYear(s.c), [a, b] = M.pathAt(M.PATHS['Iran'], y); return [['year', `${Math.floor(y)}`], ['schooling', `${f1(a)} years`], ['TFR', f2(b)]]; } },
  ...Object.fromEntries(M.AGING.map((c, i) => [`old${i}`, { text: `${nm(c)}: tỉ lệ dân số từ 65 tuổi trở lên (UN WPP).`, facts: old(c, i) }])),
  workers: { text: "Số người trong độ tuổi lao động (15–64) của Nhật Bản cho mỗi người từ 65 tuổi trở lên (UN WPP): tỉ lệ phụ thuộc người già bị lật ngược.", facts: s => { const y = M.ageYear(s.c); return [['year', `${Math.floor(y)}`], ["trên mỗi người cao tuổi", f1(M.at(M.WORKERS['Japan'], y))]]; } },
  origin: { text: "Ngôi làng (một mô hình): các nhân tố đẩy xua con người ra khỏi.", facts: () => [['push', "ít việc làm, hạn hán, ít đất, xung đột"]] },
  neartown: { text: "Thị trấn chợ gần đó: hầu hết người di cư chỉ di chuyển một quãng ngắn (Ravenstein).", facts: () => [['arrive', `${M.MOVE_COUNT[0]} of ${M.MOVERS.length}`]] },
  midcity: { text: "Thành phố của vùng: một cơ hội trung gian, việc làm tìm được trước khi người di cư đến thành phố xa.", facts: () => [['arrive', `${M.MOVE_COUNT[1]} of ${M.MOVERS.length}`]] },
  ridge: { text: "Dãy núi: một trở ngại trung gian. Ngoài thực tế đó là khoảng cách và chi phí, núi và biển, biên giới, luật pháp và ngôn ngữ.", facts: () => [] },
  city: { text: "Thành phố lớn: các nhân tố hút kéo người di cư vào, nhưng chỉ vài người đến được xa như vậy.", facts: () => [['arrive', `${M.MOVE_COUNT[2]} of ${M.MOVERS.length}`], ['pull', "việc làm, tiền lương, trường học, bệnh viện"]] },
  push: { text: "Nhân tố đẩy: các điều kiện kinh tế, xã hội, chính trị, môi trường và văn hóa xua con người ra đi.", facts: () => [] },
  pull: { text: "Nhân tố hút: các điều kiện thu hút con người đến một nơi.", facts: () => [] },
  migrants: { text: "Những người di cư (một mô hình): sự suy giảm theo khoảng cách và di cư theo bước.", facts: () => ['near', 'between', 'far'].map((t, d) => [t, `${M.MOVE_COUNT[d]}`]) },
  origins: { text: "Các nước người tị nạn rời đi, nhô lên theo số lượng (UNHCR, cuối năm 2024).", facts: () => M.REF_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v} million`]) },
  hosts: { text: "Các nước tị nạn, nhô lên theo số người tị nạn mà họ tiếp nhận (UNHCR, cuối năm 2024). Hầu hết là láng giềng của các nước người tị nạn đã chạy khỏi.", facts: () => M.HOST_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v} million`]) },
  flows: { text: "Các tuyến đường tị nạn chính, từ nơi xuất phát đến nơi tị nạn.", facts: () => M.FLOWS.map(f => [nm(f.from), nm(f.to)]) },
  idps: { text: "Người di dời trong nước: đã chạy khỏi nhà nhưng vẫn ở trong nước mình (UNHCR, xung đột, cuối năm 2024).", facts: () => M.IDP_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v} million`]) },
  remit: { text: "Kiều hối cá nhân nhận được, % GDP, 2024 (Ngân hàng Thế giới), mỗi nước nhô lên theo tỉ lệ của nó.", facts: () => M.REMIT_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v}%`]) },
  gulf: { text: "Các nước vùng Vịnh nhô lên theo tỉ lệ người nhập cư trong dân số (UN DESA, 2024).", facts: () => M.GULF.map(c => [c, `${M.MIGSHARE[c]}%`]) },
  sends: { text: "Tiền gửi về nhà dọc năm hành lang: Mỹ đến Mexico và Honduras, Nga đến Tajikistan, vùng Vịnh đến Nepal và Ấn Độ.", facts: () => M.SENDS.map(f => [nm(f.from), nm(f.to)]) },
  uae: { text: "Các Tiểu vương quốc Ả Rập Thống nhất, 2023 (UN WPP): nam giới màu xanh lam. Chỗ phình của nam giới từ 20–49 tuổi là lao động nhập cư.", facts: () => [["tỉ số giới tính", `${Math.round(UAE.sexRatio)} nam trên 100 nữ`], ['immigrants', `${M.MIGSHARE['United Arab Emirates']}% dân số`]] },
};
