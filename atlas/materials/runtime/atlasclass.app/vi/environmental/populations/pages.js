// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 1,000
const pct = x => `${Math.round(x * 100)}%`;
const G = M.GROW, O = M.OVER, N = M.NIGER;
const R = c => M.rni(c.cbr, c.cdr);
const country = name => M.COUNTRIES.find(c => c.name === name);
const US = country("Hoa Kỳ"), JP = country("Nhật Bản");
const GROW_N = M.GROW_EX.N;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Quần thể", sub: "quần thể tăng trưởng, chững lại, sụp đổ và thay đổi như thế nào",
    body: `
      <p class="lede">Một quần thể là tất cả các cá thể của một loài sống trong một khu vực. Kích thước của nó thay đổi qua sinh, tử và di chuyển ra vào, và môi trường quyết định nó có thể lớn đến đâu.</p>
      <p>Chương bắt đầu với các chiến lược: các loài có ổ sinh thái hẹp hay rộng, các loài sinh nhiều con non hay ít, và các đường cong sống sót theo sau từ đó. Sau đó nó chuyển sang các giới hạn: sức chứa của môi trường, vượt ngưỡng và suy giảm, và các đường cong tăng trưởng hình J và hình S khi tài nguyên dồi dào hoặc khan hiếm.</p>
      <p>Nửa sau áp dụng cùng những ý tưởng đó cho con người. Hình cho thấy ba biểu đồ cấu trúc tuổi mẫu, mỗi nhóm tuổi đi lên từng dải một: đáy rộng nghĩa là quần thể đang tăng, đáy hẹp nghĩa là quần thể đang thu nhỏ. Các trang cuối đo mức sinh, tỉ suất sinh và tử, tỉ lệ gia tăng tự nhiên và thời gian nhân đôi, và theo dõi một quốc gia qua quá trình chuyển đổi dân số.</p>`,
    cam: { target: [ST.ages, -0.2, 0], az: 8, el: 10, dist: 44 }, lit: 'rapid', look: {}, scene: 'ages',
    fig: "Ba quần thể, ba tương lai",
  },
  {
    kicker: '3.1', title: "Các loài đa dụng và chuyên biệt", sub: "ổ sinh thái rộng, ổ sinh thái hẹp, và một thế giới thay đổi",
    body: `
      <p class="lede"><b>Ổ sinh thái</b> của một loài là vai trò của nó và những điều kiện nó cần: nó ăn gì, sống ở đâu, nhiệt độ nó chịu được. Một số ổ sinh thái rộng, một số hẹp.</p>
      <p><b>Loài chuyên biệt</b> có ổ sinh thái hẹp. Chúng cần một loại thức ăn hoặc môi trường sống cụ thể, và dùng nó rất tốt. Gấu trúc khổng lồ hầu như chỉ ăn tre; gấu koala ăn lá bạch đàn. Trong môi trường ổn định, loài chuyên biệt sống tốt, vì ít thứ cạnh tranh với nó ở điều nó giỏi nhất.</p>
      <p><b>Loài đa dụng</b> có ổ sinh thái rộng. Gấu mèo, chuột, sói đồng cỏ và gián ăn nhiều thức ăn và sống ở nhiều môi trường, kể cả thành phố. Không một mất mát đơn lẻ nào làm chúng chết đói.</p>
      <p><b>Hình vẽ.</b> Hai loài mẫu cùng dùng mười loại thức ăn. Loài chuyên biệt (màu đỏ) lấy ${pct(Math.max(...M.DIET.spec))} khẩu phần từ một loại thức ăn; loài đa dụng trải khẩu phần ra cả mười loại. Sau đó một đợt chết hàng loạt xóa sổ phần lớn thức ăn mà loài chuyên biệt dựa vào (các khối màu xanh lam hạ xuống). Ở mức tệ nhất, loài chuyên biệt chỉ tìm được ${pct(M.FOOD_LOW.spec)} thức ăn thường ngày và số lượng của nó giảm theo; loài đa dụng vẫn tìm được ${pct(M.FOOD_LOW.gen)}.</p>
      <p><b>Loài nào sống tốt hơn?</b> Loài chuyên biệt có lợi khi điều kiện giữ nguyên; loài đa dụng có lợi khi môi trường thay đổi, dù do hạn hán, dịch bệnh mới, hay con người phát quang rừng. Đó là lí do loài chuyên biệt dễ trở thành loài nguy cấp hơn, và loài đa dụng dễ trở thành loài xâm lấn thành công hơn.</p>`,
    cam: { target: [ST.niche - 0.2, -0.6, 0], az: -6, el: 8, dist: 42 }, lit: 'spec', look: {}, scene: 'niche',
    fig: "Một loài chuyên biệt và một loài đa dụng",
  },
  {
    kicker: '3.2', title: "Các loài chọn lọc K và chọn lọc r", sub: "nhiều con non phó mặc cho may rủi, hoặc vài con được chăm sóc cẩn thận",
    body: `
      <p class="lede">Chiến lược sinh sản của một loài là một sự đánh đổi: năng lượng dành cho sinh sản có thể tạo ra nhiều con nhỏ hoặc vài con lớn.</p>
      <p><b>Loài chọn lọc r</b> (r là tốc độ tăng trưởng) tạo ra nhiều con nhỏ, trưởng thành sớm, và ít hoặc không chăm sóc con, nên hầu hết con non chết sớm. Nhiều loài chỉ sinh sản một lần. Quần thể của chúng tăng nhanh sau một xáo trộn và thường vượt quá rồi sụp đổ. Côn trùng, chuột, cỏ dại, hàu và nhiều loài cá là loài chọn lọc r.</p>
      <p><b>Loài chọn lọc K</b> (K là sức chứa của môi trường) tạo ra ít con, kích thước lớn, trưởng thành muộn, sinh sản nhiều lần trong đời, và đầu tư nhiều vào việc chăm sóc con. Quần thể của chúng giữ gần sức chứa của môi trường và chúng là những đối thủ cạnh tranh mạnh khi tài nguyên hạn chế. Voi, cá voi, vượn lớn và con người là loài chọn lọc K.</p>
      <p><b>Hình vẽ.</b> Trong một mùa mẫu, bố mẹ chọn lọc r thả ra ${M.RK.r.young} con non rồi bỏ đi; hầu hết bị ăn thịt hoặc chết đói, và ${M.RK.r.live} con sống sót. Bố mẹ chọn lọc K nuôi ${M.RK.K.young} con non bên mình, và cả hai đều sống sót.</p>
      <p><b>Xáo trộn.</b> Một quần thể của loài chọn lọc K phục hồi chậm sau một tổn thất, nên các loài chọn lọc K có nguy cơ cao hơn trước thay đổi môi trường sống, săn bắn quá mức và loài xâm lấn. Các loài chọn lọc r hồi phục nhanh, và nhiều loài xâm lấn là loài chọn lọc r. Hầu hết các loài nằm đâu đó giữa hai thái cực.</p>
      <table class="data">
        <tr><th></th><th>chọn lọc r</th><th>chọn lọc K</th></tr>
        <tr><td>con non</td><td>nhiều, nhỏ</td><td>ít, lớn</td></tr>
        <tr><td>chăm sóc con</td><td>ít hoặc không</td><td>nhiều</td></tr>
        <tr><td>trưởng thành</td><td>sớm</td><td>muộn</td></tr>
        <tr><td>quần thể</td><td>bùng nổ rồi sụp đổ</td><td>giữ gần K</td></tr>
      </table>`,
    cam: { target: [ST.rk, 0.2, 0], az: 0, el: 34, dist: 40 }, lit: 'ryoung', look: {}, scene: 'rk',
    fig: "Một mùa sinh sản, hai chiến lược",
  },
  {
    kicker: '3.3', title: "Đường cong sống sót", sub: "có bao nhiêu cá thể của một thế hệ còn sống ở mỗi độ tuổi",
    body: `
      <p class="lede">Một <b>đường cong sống sót</b> theo dõi một nhóm cùng sinh ra cùng lúc và vẽ có bao nhiêu cá thể còn sống ở mỗi độ tuổi. Số cá thể còn sống được vẽ trên thang logarit, nên các bước giảm bằng nhau nghĩa là mất đi những tỉ lệ bằng nhau.</p>
      <p>Mỗi đường cong mẫu bắt đầu với ${k(M.SURV.born)} cá thể sinh ra và kết thúc với 1 ở tuổi thọ tối đa.</p>
      <p><b>Loại I</b> (màu xanh lam): hầu hết sống đến tuổi già, rồi chết trong một khoảng thời gian ngắn. Cái chết đến muộn, như ở con người và voi, những loài có ít con và chăm sóc con nhiều.</p>
      <p><b>Loại II</b> (màu đen): một tỉ lệ không đổi chết ở mọi độ tuổi, nên trên thang logarit đường này thẳng. Nhiều loài chim hót và một số loài thằn lằn gần giống như vậy.</p>
      <p><b>Loại III</b> (màu đỏ): hầu hết chết rất sớm, và số ít đến được tuổi trưởng thành sống lâu. Hàu, rùa biển và hầu hết các loài cá thải ra số lượng khổng lồ trứng hoặc con non mà không chăm sóc.</p>
      <p>Ở 10% tuổi thọ, ${M.HALF[0]} của nhóm Loại I còn sống, ${M.HALF[1]} của Loại II, và chỉ ${M.HALF[2]} của Loại III.</p>
      <p><b>Liên kết các ý tưởng.</b> Các loài chọn lọc K có xu hướng có đường cong Loại I và các loài chọn lọc r có đường cong Loại III. Các đường cong thực thay đổi theo điều kiện: sự sống sót của con người dịch về phía Loại I khi chăm sóc sức khỏe, vệ sinh và dinh dưỡng được cải thiện.</p>`,
    cam: { target: [ST.surv + 0.2, -0.4, 0], az: -4, el: 6, dist: 34 }, lit: 'three', look: {}, scene: 'surv',
    fig: "Đường cong sống sót",
  },
  {
    kicker: '3.4', title: "Sức chứa môi trường", sub: "vượt ngưỡng, cạn kiệt tài nguyên và suy giảm",
    body: `
      <p class="lede"><b>Sức chứa của môi trường</b> (<i>K</i>) là quần thể lớn nhất của một loài mà nó có thể duy trì, được quyết định bởi thức ăn, nước, không gian và các tài nguyên khác.</p>
      <p>Khi một quần thể tăng quá <i>K</i>, nó đang ở trạng thái <b>vượt ngưỡng</b>. Nó dùng tài nguyên nhanh hơn tốc độ chúng được làm mới, làm suy thoái môi trường: thức ăn bị gặm quá mức, nước bị làm bẩn, đất bị xói mòn.</p>
      <p>Một hệ quả lớn của vượt ngưỡng là <b>suy giảm đột ngột</b>: sự sụt giảm mạnh, thường nghiêm trọng, của quần thể khi thiếu tài nguyên gây ra nạn đói, dịch bệnh hoặc xung đột.</p>
      <p><b>Hình vẽ.</b> Một quần thể mẫu bắt đầu ở ${O.N0} với <i>K</i> = ${k(O.K)}. Mức sinh của nó phản ứng với sự đông đúc chậm vài năm, nên nó tiếp tục tăng vượt <i>K</i> đến khoảng ${k(Math.round(M.PEAK.N / 10) * 10)} vào năm ${Math.round(M.PEAK.t)}. Nguồn thức ăn của nó (màu xanh lam) bị gặm xuống còn ${pct(M.FOOD_MIN)} so với nguyên vẹn. Sau đó nó suy giảm xuống khoảng ${Math.round(M.TROUGH.N / 10) * 10} vào năm ${Math.round(M.TROUGH.t)}, và dao động theo các chu kì nhỏ dần quanh <i>K</i> trong khi thức ăn mọc lại.</p>
      <p><b>Một trường hợp thực tế.</b> Năm ${M.MATTHEW[0][0]}, ${M.MATTHEW[0][1]} con tuần lộc được thả lên đảo St. Matthew, Alaska, nơi không có chó sói. Số lượng của chúng khoảng ${k(M.MATTHEW[1][1])} vào năm ${M.MATTHEW[1][0]} và khoảng ${k(M.MATTHEW[2][1])} vào năm ${M.MATTHEW[2][0]}, lúc đó chúng đã gặm quá mức địa y mà chúng sống nhờ suốt mùa đông. Sau mùa đông khắc nghiệt 1963–64, chỉ còn ${M.MATTHEW[3][1]} con vào năm ${M.MATTHEW[3][0]}. Khi địa y của nó đã mất, hòn đảo sau đó chỉ nuôi được ít tuần lộc hơn hẳn trước đây.</p>`,
    cam: { target: [ST.over + 0.2, -0.3, 0], az: -4, el: 6, dist: 34 }, lit: 'overN', look: {}, scene: 'over',
    fig: "Vượt ngưỡng và suy giảm",
  },
  {
    kicker: '3.5', title: "Tăng trưởng quần thể và nguồn tài nguyên", sub: "đường cong J, đường cong S và sự phụ thuộc mật độ",
    body: `
      <p class="lede">Sự tăng trưởng của quần thể bị giới hạn bởi các yếu tố môi trường, trước hết là tài nguyên và không gian sẵn có. Tài nguyên là hữu hạn ở mọi quy mô.</p>
      <p><b>Tăng trưởng theo hàm mũ.</b> Khi tài nguyên dồi dào, mỗi cá thể thêm con với cùng một tốc độ, nên càng có nhiều cá thể thì quần thể tăng càng nhanh. Vẽ theo thời gian, quần thể tạo ra một <b>đường cong J</b>. Không quần thể thực nào có thể duy trì nó lâu.</p>
      <p><b>Tăng trưởng logistic.</b> Khi một quần thể lớn lên, mỗi cá thể nhận được phần thức ăn, nước và không gian nhỏ hơn. Sinh giảm và tử tăng, và tăng trưởng chậm lại cho đến khi quần thể chững lại ở sức chứa của môi trường. Vẽ theo thời gian, nó tạo ra một <b>đường cong S</b>:</p>
      <div class="eq">${tex(String.raw`\frac{\Delta N}{\Delta t} = rN\left(1 - \frac{N}{K}\right)`)}</div>
      <p>trong đó <i>r</i> là tốc độ tăng trưởng bình quân mỗi cá thể khi không đông đúc. Trong hình <i>r</i> = ${G.r} mỗi năm và <i>K</i> = ${G.K}. Ở <i>N</i> = ${GROW_N}, quần thể tăng ${G.r} × ${GROW_N} × (1 − ${GROW_N}/${G.K}) = ${M.GROW_EX.rate.toFixed(0)} cá thể mỗi năm. Đồ thị bên phải cho thấy mức tăng trưởng trên mỗi cá thể giảm theo đường thẳng từ ${G.r} xuống không tại <i>K</i>.</p>
      <p><b>Các yếu tố phụ thuộc mật độ</b> tác động mạnh hơn khi quần thể trở nên đông đúc: cạnh tranh thức ăn, nước và lãnh thổ, bệnh lan truyền, kẻ săn mồi. <b>Các yếu tố không phụ thuộc mật độ</b> tác động bất kể mật độ: bão, cháy, đợt nắng nóng, hạn hán, lũ lụt.</p>
      <p><b>Cơ sở tài nguyên thu hẹp.</b> Khi tài nguyên thu hẹp, chúng có xu hướng được chia sẻ bất bình đẳng hơn, và kết quả là nhiều ca tử vong hơn, ít ca sinh hơn, hoặc cả hai.</p>`,
    cam: { target: [ST.grow - 0.4, -0.4, 0], az: -4, el: 6, dist: 44 }, lit: 'scurve', look: {}, scene: 'grow',
    fig: "Đường cong J và đường cong S",
  },
  {
    kicker: '3.6', title: "Biểu đồ cấu trúc tuổi", sub: "những lần sinh trong quá khứ của một quần thể, và tương lai của nó",
    body: `
      <p class="lede">Một <b>biểu đồ cấu trúc tuổi</b> (tháp dân số) cho thấy có bao nhiêu người ở mỗi nhóm tuổi, nam ở bên trái và nữ ở bên phải. Hình dạng của nó cho bạn biết một quần thể đang tăng, ổn định hay thu nhỏ.</p>
      <p><b>Tăng nhanh</b> (tháp có đáy rộng): mỗi nhóm trẻ em mới lớn hơn nhóm trước. Nhiều nước ở châu Phi cận Sahara và Nam Á có hình dạng này.</p>
      <p><b>Tăng chậm hoặc ổn định</b> (cạnh thẳng): mỗi nhóm trẻ em lớn xấp xỉ nhóm trước; cạnh chỉ thu hẹp ở tuổi già.</p>
      <p><b>Suy giảm</b> (đáy hẹp hơn phần giữa): số trẻ em sinh ra ít hơn trước đây. Nhật Bản và Ý có hình dạng này.</p>
      <p><b>Hình vẽ.</b> Ba quần thể mẫu có cùng mức sống sót nhưng khác mức sinh. Các thanh đi lên một dải 5 năm sau mỗi vòng lặp: dải màu đỏ là những đứa trẻ mới nhất, các dải màu xanh lam là độ tuổi 15–44, những người sẽ sinh thế hệ con tiếp theo. Trong mô hình tăng nhanh, ${pct(M.YOUNG[0])} số người dưới 15 tuổi và ${pct(M.OLD[0])} từ 65 tuổi trở lên; trong mô hình suy giảm, là ${pct(M.YOUNG[2])} và ${pct(M.OLD[2])}.</p>
      <p><b>Đà tăng.</b> Đáy rộng nghĩa là một nhóm lớn sắp đến tuổi sinh đẻ, nên một quần thể tăng nhanh tiếp tục tăng hàng chục năm dù mỗi phụ nữ sinh ít con hơn. Đáy hẹp nghĩa là lực lượng lao động thu nhỏ đang nuôi một số lượng người cao tuổi ngày càng tăng.</p>`,
    cam: { target: [ST.ages, -0.2, 0], az: 0, el: 6, dist: 44 }, lit: 'rapid', look: {}, scene: 'ages',
    fig: "Ba biểu đồ cấu trúc tuổi",
  },
  {
    kicker: '3.7', title: "Tổng tỉ suất sinh", sub: "số con trung bình trên mỗi phụ nữ",
    body: `
      <p class="lede"><b>Tổng tỉ suất sinh</b> (TFR) là số con trung bình mà một phụ nữ trong một quần thể sẽ có trong đời với các tỉ suất sinh hiện tại.</p>
      <p><b>Mức sinh thay thế</b> là TFR mà tại đó mỗi thế hệ thay thế đúng bằng chính nó. Nó khoảng ${M.REPLACE} ở nơi tỉ lệ tử vong trẻ em thấp: hai con để thay thế bố mẹ, cộng thêm một chút vì một số trẻ chết trước khi có con và vì số bé trai sinh ra hơi nhiều hơn bé gái. Nó cao hơn ở nơi tỉ lệ tử vong trẻ em cao.</p>
      <p><b>Hình vẽ.</b> Mỗi chấm là một phụ nữ, và mỗi hàng là một thế hệ, bắt đầu từ ${M.TFR.start} phụ nữ. Ở TFR ${M.REPLACE} mỗi thế hệ có cùng kích thước. Ở TFR ${M.TFR.cases[0].tfr} nó thu nhỏ còn ${Math.round(M.women(M.TFR.cases[0].tfr, 2))} sau hai thế hệ; ở TFR ${M.TFR.cases[2].tfr} nó tăng lên ${Math.round(M.women(M.TFR.cases[2].tfr, 2))}.</p>
      <table class="data">
        <tr><th>quốc gia</th><th>TFR</th><th>nguồn</th></tr>
        ${M.TFR_REAL.map(([c, t, s]) => `<tr><td>${c}</td><td>${t}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p><b>Điều làm giảm TFR:</b> phụ nữ được tiếp cận giáo dục, kế hoạch hóa gia đình và tránh thai, tuổi mang thai lần đầu muộn hơn, phụ nữ đi làm ngoài gia đình, và các chính sách của chính phủ (chính sách một con của Trung Quốc, 1980–2015). <b>Điều làm tăng TFR:</b> trẻ em lao động trên nông trại hoặc chăm sóc cha mẹ lúc tuổi già, các chuẩn mực văn hóa hoặc tôn giáo, và tỉ lệ tử vong trẻ sơ sinh cao.</p>
      <p><b>Tỉ suất tử vong trẻ sơ sinh</b> là số trẻ sơ sinh chết trước sinh nhật đầu tiên trên 1,000 ca sinh sống. Ở nơi nó cao, các gia đình có xu hướng sinh nhiều con hơn; khi nó giảm, TFR thường cũng giảm.</p>`,
    cam: { target: [ST.tfr - 0.9, -0.8, 0], az: 0, el: 8, dist: 42 }, lit: 'tfr_high', look: {}, scene: 'tfr',
    fig: "Các thế hệ ở ba mức sinh",
  },
  {
    kicker: '3.8', title: "Động lực học dân số loài người", sub: "tỉ suất sinh và tử, gia tăng tự nhiên và thời gian nhân đôi",
    body: `
      <p class="lede">Sự tăng và giảm dân số loài người được quyết định bởi bốn tỉ suất: sinh, tử, nhập cư và xuất cư. Tỉ suất sinh và tử phụ thuộc vào việc tiếp cận giáo dục, kế hoạch hóa gia đình, chăm sóc sức khỏe và dinh dưỡng.</p>
      <p><b>Tỉ suất sinh thô</b> (CBR) và <b>tỉ suất tử thô</b> (CDR) là số ca sinh và tử trên 1,000 người mỗi năm. <b>Tỉ lệ gia tăng tự nhiên</b> (RNI) lấy cái này trừ cái kia và được viết dưới dạng phần trăm:</p>
      <div class="eq">${tex(String.raw`\text{RNI}\ (\%) = \frac{\text{CBR} - \text{CDR}}{10}`)}</div>
      <p>Tốc độ tăng chung còn tính cả di cư: (số sinh + người nhập cư) − (số tử + người xuất cư), chia cho dân số.</p>
      <p><b>Thời gian nhân đôi.</b> Một quần thể tăng với phần trăm đều đặn nhân đôi sau khoảng 70 chia cho phần trăm đó, <b>quy tắc 70</b>:</p>
      <div class="eq">${tex(String.raw`t_{\text{double}} \approx \frac{70}{\text{annual growth rate (\%)}}`)}</div>
      <table class="data">
        <tr><th>2023</th><th>CBR</th><th>CDR</th><th>RNI</th><th>thời gian nhân đôi</th></tr>
        ${M.COUNTRIES.map(c => `<tr><td>${c.name}</td><td>${c.cbr.toFixed(1)}</td><td>${c.cdr.toFixed(1)}</td><td>${F(R(c), 2)}%</td><td>${R(c) > 0 ? `${k(Math.round(M.double70(R(c))))} yr` : 'shrinking'}</td></tr>`).join('')}
      </table>
      <p><b>Ví dụ.</b> Niger: (${N.cbr} − ${N.cdr}) / 10 = ${M.NIGER_RNI}%, và 70 / ${M.NIGER_RNI} ≈ ${Math.round(M.NIGER_DBL)} năm. Hình làm đầy một quần thể với tốc độ đó: số sinh (màu đỏ) vượt xa số tử, và nó nhân đôi ba lần trong ${Math.round(3 * M.NIGER_DBL)} năm. RNI của Hoa Kỳ chỉ là ${F(R(US), 2)}%; dân số nước này tăng nhanh hơn thế vì nhập cư. RNI của Nhật Bản là ${F(R(JP), 2)}%: số tử nhiều hơn số sinh, nên nếu không có di cư thì nó thu nhỏ.</p>
      <p><b>Giới hạn.</b> Sự tăng dân số loài người chịu ảnh hưởng của <b>các yếu tố không phụ thuộc mật độ</b> (bão lớn, cháy, đợt nắng nóng, hạn hán) và <b>các yếu tố phụ thuộc mật độ</b> (tiếp cận nước sạch và không khí sạch, lương thực, lây truyền bệnh, lãnh thổ). Thomas Malthus lập luận năm 1798 rằng dân số sẽ vượt nguồn cung lương thực. Thế giới vượt 8 tỉ người vào năm 2022, và Trái Đất nuôi được bao nhiêu người phụ thuộc vào mỗi người dùng bao nhiêu.</p>`,
    cam: { target: [ST.rni - 0.2, -0.2, 0], az: 4, el: 8, dist: 40 }, lit: 'dcurve', look: {}, scene: 'rni',
    fig: "Sinh, tử và thời gian nhân đôi",
  },
  {
    kicker: '3.9', title: "Chuyển đổi dân số", sub: "tỉ suất tử giảm trước, tỉ suất sinh theo sau",
    body: `
      <p class="lede"><b>Mô hình chuyển đổi dân số</b> mô tả tỉ suất sinh và tử thay đổi thế nào khi một quốc gia phát triển kinh tế, qua bốn giai đoạn.</p>
      <p><b>Giai đoạn 1, tiền công nghiệp.</b> Tỉ suất sinh và tử đều cao (khoảng ${Math.round(M.cbr(0))} và ${Math.round(M.cdr(0))} trên 1,000 trong mô hình). Bệnh tật, nạn đói và vệ sinh kém giữ tỉ suất tử cao; dân số tăng chậm.</p>
      <p><b>Giai đoạn 2, chuyển tiếp.</b> Lương thực, nước sạch, vệ sinh và y học tốt hơn cắt giảm tỉ suất tử, nhưng tỉ suất sinh vẫn cao. Khoảng cách giữa chúng (màu đỏ) rộng nhất ở đây, khoảng ${Math.round(M.GAP_MAX.gap)} trên 1,000, tốc độ tăng ${F(M.GAP_MAX.gap / 10, 1)}% mỗi năm, và dân số tăng nhanh nhất.</p>
      <p><b>Giai đoạn 3, công nghiệp.</b> Tỉ suất sinh giảm: người dân chuyển đến thành phố, trẻ em đi học thay vì đi làm, phụ nữ được giáo dục và có việc làm, và biện pháp tránh thai lan rộng. Tăng trưởng chậm lại.</p>
      <p><b>Giai đoạn 4, hậu công nghiệp.</b> Tỉ suất sinh và tử đều thấp (khoảng ${Math.round(M.cbr(4))} và ${Math.round(M.cdr(4))} trên 1,000). Dân số ổn định hoặc giảm chậm, và nhiều người già. Một số nước, như Nhật Bản, có tỉ suất sinh thấp hơn tỉ suất tử.</p>
      <p>Dân số (màu xanh lam) tăng dốc qua các giai đoạn 2 và 3; nước mẫu kết thúc lớn hơn khoảng ${Math.round(M.dtmPop(4))} lần so với lúc bắt đầu. Các nước đang phát triển, chủ yếu ở giai đoạn 2 và 3, có xu hướng tăng nhanh hơn các nước phát triển ở giai đoạn 4.</p>`,
    cam: { target: [ST.dtm + 0.2, -0.1, 0], az: -4, el: 6, dist: 34 }, lit: 'gap', look: {}, scene: 'dtm',
    fig: "Chuyển đổi dân số",
  },
];

const tfrCase = key => M.TFR.cases.find(c => c.key === key);
const gens = tfr => Array.from({ length: M.TFR.gens }, (_, n) => Math.round(M.women(tfr, n))).join(' → ');
const pyr = key => M.AGES.pops.findIndex(p => p.key === key);
export const PLATES = {
  spec: { text: "Khẩu phần của loài chuyên biệt: phần lớn từ một loại thức ăn. Nó dùng loại thức ăn đó hiệu quả, và bất lực nếu thiếu nó.", facts: s => [["tỉ phần của thức ăn hàng đầu", pct(Math.max(...M.DIET.spec))], ["thức ăn thường ngày hiện tìm được", pct(M.food('spec', M.dieOff(s.c)))]] },
  gen: { text: "Khẩu phần của loài đa dụng: trải ra nhiều loại thức ăn, nên mất một loại thì thiệt hại rất ít.", facts: s => [["tỉ phần của thức ăn hàng đầu", pct(Math.max(...M.DIET.gen))], ["thức ăn thường ngày hiện tìm được", pct(M.food('gen', M.dieOff(s.c)))]] },
  food: { text: "Mười loại thức ăn. Một đợt chết hàng loạt giáng vào các loại thức ăn mà loài chuyên biệt dựa vào, rồi chúng mọc lại.", facts: s => [['die-off', pct(M.dieOff(s.c))]] },
  specpop: { text: "Các cá thể chuyên biệt, nhiều như thức ăn của chúng nuôi được.", facts: s => [['animals', `${Math.round(M.NICHE.full * M.food('spec', M.dieOff(s.c)))}`]] },
  genpop: { text: "Các cá thể đa dụng, nhiều như thức ăn của chúng nuôi được.", facts: s => [['animals', `${Math.round(M.NICHE.full * M.food('gen', M.dieOff(s.c)))}`]] },
  rpar: { text: "Một bố mẹ chọn lọc r: trưởng thành sớm, tạo nhiều con nhỏ và bỏ chúng lại.", facts: () => [["con non mỗi mùa", `${M.RK.r.young}`]] },
  kpar: { text: "Một bố mẹ chọn lọc K: trưởng thành muộn, tạo ít con lớn và nuôi chúng.", facts: () => [["con non mỗi mùa", `${M.RK.K.young}`]] },
  ryoung: { text: "Nhiều con nhỏ không được chăm sóc: hầu hết bị ăn thịt hoặc chết đói.", facts: s => [["còn sống hiện giờ", `${M.rAlive(s.c)} of ${M.RK.r.young}`], ["sống sót qua mùa", `${M.RK.r.live}`]] },
  kyoung: { text: "Vài con lớn, được cho ăn và bảo vệ: hầu hết sống sót.", facts: () => [["sống sót qua mùa", `${M.RK.K.live} of ${M.RK.K.young}`]] },
  ...Object.fromEntries(M.SURV.types.map((T, i) => [T.key, { text: `${T.name}: ${["hầu hết sống đến tuổi già và chết muộn", "một tỉ lệ không đổi chết ở mọi độ tuổi", "hầu hết chết sớm; số ít sống sót sống lâu"][i]}. Ví dụ: ${T.eg}.`, facts: s => { const a = M.survAge(s.c); return [['age', `${Math.round(a)}% tuổi thọ`], ['alive', `${k(Math.round(M.survivors(T.k, a)))} of ${k(M.SURV.born)}`]]; } }])),
  overK: { text: "Sức chứa của môi trường: quần thể lớn nhất mà môi trường sống có thể duy trì.", facts: () => [['K', k(O.K)]] },
  overN: { text: "Quần thể vượt K vì mức sinh của nó phản ứng muộn với sự đông đúc, rồi suy giảm khi hết thức ăn.", facts: s => { const t = M.overT(s.c); return [['year', F(t, 1)], ['N', k(Math.round(M.overN(t)))], ['peak', `${k(Math.round(M.PEAK.N))} vào năm ${F(M.PEAK.t, 1)}`]]; } },
  overF: { text: "Nguồn thức ăn, tính theo tỉ phần so với nguyên vẹn. Một quần thể trên K ăn nó nhanh hơn tốc độ nó tái sinh: suy thoái môi trường.", facts: s => [["nguồn thức ăn", pct(M.overF(M.overT(s.c)))], ['lowest', pct(M.FOOD_MIN)]] },
  jcurve: { text: `Tăng trưởng theo hàm mũ từ ${G.N0} với r = ${G.r} mỗi năm: đường cong J của một quần thể có tài nguyên không giới hạn.`, facts: () => [] },
  growK: { text: `Sức chứa của môi trường, K = ${G.K}.`, facts: () => [['K', `${G.K}`]] },
  scurve: { text: "Tăng trưởng logistic: gần như theo hàm mũ khi tài nguyên dồi dào, chậm lại khi chúng cạn, chững lại ở K.", facts: s => { const t = M.growT(s.c); return [['year', F(t, 1)], ['N', `${Math.round(M.sN(t))}`]]; } },
  srate: { text: "Mức tăng trưởng trên mỗi cá thể giảm khi quần thể đông đúc: sự phụ thuộc mật độ.", facts: s => { const n = M.sN(M.growT(s.c)); return [['N', `${Math.round(n)}`], ["tốc độ bình quân mỗi cá thể", `${F(M.perCap(n), 3)} mỗi năm`]]; } },
  ...Object.fromEntries(M.AGES.pops.map((p, i) => [p.key, { text: `${p.name}: ${["mỗi nhóm trẻ em mới lớn hơn nhóm trước", "mỗi nhóm trẻ em mới có quy mô xấp xỉ nhau", "mỗi nhóm trẻ em mới nhỏ hơn nhóm trước"][i]}. Đỏ: những đứa trẻ mới nhất; xanh lam: độ tuổi 15–44.`, facts: () => [["dưới 15", pct(M.YOUNG[pyr(p.key)])], ["từ 65 tuổi trở lên", pct(M.OLD[pyr(p.key)])]] }])),
  ...Object.fromEntries(['low', 'rep', 'high'].map(key => [`tfr_${key}`, { text: `Tổng tỉ suất sinh ${tfrCase(key).tfr}. Mỗi chấm là một người phụ nữ; mỗi hàng là một thế hệ.`, facts: () => [["phụ nữ mỗi thế hệ", gens(tfrCase(key).tfr)]] }])),
  tank: { text: "Dân số như một lượng dự trữ: sinh chảy vào, chết chảy ra. Mức tăng theo tốc độ gia tăng tự nhiên.", facts: s => [['population', `${F(M.dblN(M.dblT(s.c)), 2)} × ban đầu`]] },
  births: { text: `Số ca sinh theo tỉ suất sinh thô năm 2023 của Niger, ${N.cbr} trên 1,000 dân mỗi năm.`, facts: () => [['CBR', `${N.cbr} trên 1,000`]] },
  deaths: { text: `Số ca chết theo tỉ suất chết thô năm 2023 của Niger, ${N.cdr} trên 1,000 dân mỗi năm.`, facts: () => [['CDR', `${N.cdr} trên 1,000`]] },
  dcurve: { text: `Tăng trưởng ${M.NIGER_RNI}% mỗi năm làm dân số tăng gấp đôi khoảng mỗi ${Math.round(M.NIGER_DBL)} năm: ×2, ×4, ×8.`, facts: s => { const t = M.dblT(s.c); return [['year', F(t, 1)], ['population', `${F(M.dblN(t), 2)} × ban đầu`]]; } },
  cbr: { text: "Tỉ suất sinh thô: cao cho đến khi người dân chuyển lên thành phố, cho con học hành và dùng kế hoạch hóa gia đình.", facts: s => [['now', `${F(M.cbr(M.dtmX(s.c)), 1)} trên 1,000`]] },
  cdr: { text: "Tỉ suất chết thô: giảm trước, nhờ thức ăn tốt hơn, nước sạch, vệ sinh và y học.", facts: s => [['now', `${F(M.cdr(M.dtmX(s.c)), 1)} trên 1,000`]] },
  gap: { text: "Tỉ suất sinh trừ tỉ suất chết: tốc độ gia tăng tự nhiên. Lớn nhất ở giai đoạn 2.", facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1}`], ['RNI', `${F(M.rni(M.cbr(x), M.cdr(x)), 2)}%`]]; } },
  dpop: { text: "Dân số, theo thang riêng của nó: tăng nhanh nhất khi khoảng cách còn rộng.", facts: s => [['population', `${F(M.dtmPop(M.dtmX(s.c)), 1)} × ban đầu`]] },
};
