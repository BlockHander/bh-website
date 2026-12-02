// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');
const pct = x => `${Math.round(x * 100)}%`;
const [A, B, C] = M.PLOTS.list, [NEAR, FAR] = M.ISLANDS, I = M.ISL, T = M.TOL, S = M.SEL, SEA = M.SEA, CK = M.CATSKILL;
// the sum of squared shares, grouped: 4(5/20)^2, (17/20)^2 + 3(1/20)^2
const share = ns => { const N = ns.reduce((a, b) => a + b, 0), c = new Map(); ns.filter(n => n).forEach(n => c.set(n, (c.get(n) || 0) + 1)); const t = [...c].map(([n, m]) => `${m > 1 ? m : ''}(${n}/${N})^2`); return t.length > 1 ? `\\left[${t.join(' + ')}\\right]` : t[0]; };
const letters = ks => ks.map(j => 'ABCDE'[j]).join(', ');
const kept = [0, 1, 2, 3, 4].filter(j => M.shareAfter(j) > 0), lost = [0, 1, 2, 3, 4].filter(j => !M.shareAfter(j));

export const PAGES = [
  {
    kicker: "Chương 2", title: "Thế giới sống: đa dạng sinh học", sub: "sự đa dạng, giá trị của nó, và cách nó thay đổi",
    body: `
      <p class="lede">Đa dạng sinh học là sự đa dạng của sự sống: của các gen trong một quần thể, của các loài trong một quần xã, và của các môi trường sống trên một cảnh quan.</p>
      <p>Hình là một mô hình về cách các loài tích lũy trên đảo. Các loài mới đến từ đất liền (màu xanh) và những loài khác biến mất (màu đỏ). Trên một hòn đảo lớn gần đất liền, hai quá trình cân bằng ở ${NEAR.S} loài; trên một hòn đảo nhỏ, xa, chỉ ở ${FAR.S}.</p>
      <p>Chương bắt đầu với cách đo đa dạng sinh học và vì sao nó làm hệ sinh thái có khả năng phục hồi, và những gì hệ sinh thái cho con người miễn phí. Sau đó nó hỏi điều gì giới hạn nơi mỗi loài có thể sống: đảo, khả năng chịu đựng các điều kiện, và những xáo trộn tự nhiên từ bão đến các kỷ băng hà. Nó kết thúc với cách các quần thể thích nghi nhờ chọn lọc tự nhiên, và cách các quần xã tái thiết sau một xáo trộn, bằng diễn thế.</p>`,
    cam: { target: [ST.island + 0.4, 1.4, 0], az: 0, el: 30, dist: 34 }, lit: 'nearIsl', look: {}, scene: 'island',
    fig: "Các loài trên đảo",
  },
  {
    kicker: '2.1', title: "Giới thiệu về đa dạng sinh học", sub: "đa dạng di truyền, loài và môi trường sống",
    body: `
      <p class="lede">Đa dạng sinh học được tìm thấy ở ba cấp độ: <b>đa dạng di truyền</b> trong một quần thể, <b>đa dạng loài</b> trong một quần xã, và <b>đa dạng môi trường sống</b> trong một hệ sinh thái hoặc cảnh quan.</p>
      <p><b>Độ phong phú loài</b> là số loài khác nhau. <b>Độ đồng đều loài</b> là mức các cá thể được phân bố đều giữa chúng, tức độ phong phú tương đối của chúng. Một quần xã có thể phong phú nhưng không đồng đều.</p>
      <p><b>Hình.</b> Các học sinh đếm ba ô mẫu gồm 20 cây, từng cây một. A và B có cùng độ phong phú, ${M.richness(A.counts)} loài, nhưng A đồng đều (${A.counts.join(', ')}) còn B bị một loài chi phối (${B.counts.join(', ')}). C đồng đều nhưng chỉ có ${M.richness(C.counts)}. Chỉ số đa dạng Simpson kết hợp độ phong phú và độ đồng đều:</p>
      <div class="eq">${tex(String.raw`D = 1 - \sum \left(\frac{n}{N}\right)^2`)}</div>
      <div class="eq">${tex(String.raw`\text{A: } 1 - ${share(A.counts)} = ${F(M.simpson(A.counts))}`)}</div>
      <div class="eq">${tex(String.raw`\text{B: } 1 - ${share(B.counts)} = ${F(M.simpson(B.counts))}`)}</div>
      <p>C, đồng đều nhưng chỉ có một nửa số loài, đạt ${F(M.simpson(C.counts))}. Ở đây <i>n</i> là số cá thể của một loài và <i>N</i> là số cá thể của tất cả các loài. Chỉ số là xác suất để hai cây chọn ngẫu nhiên thuộc hai loài khác nhau.</p>
      <p><b>Vì sao nó quan trọng.</b> Các hệ sinh thái có nhiều loài hơn có nhiều khả năng phục hồi sau một xáo trộn hơn: nếu mất một loài, các loài khác có thể đảm nhận vai trò của nó. Khi môi trường sống bị mất, các loài <b>chuyên biệt</b>, cần điều kiện hẹp hoặc một loại thức ăn, biến mất trước, rồi đến các loài <b>phổ biến rộng</b>. Những loài cần lãnh thổ lớn, như sói và mèo lớn, cũng suy giảm.</p>`,
    cam: { target: [ST.plots, 0.6, 0.2], az: 0, el: 34, dist: 38 }, lit: 'tally', look: {}, scene: 'plots',
    fig: "Đếm ba ô mẫu",
  },
  {
    kicker: '2.1', title: "Đa dạng di truyền và nút thắt cổ chai", sub: "vì sao một quần thể nhỏ dễ tổn thương",
    body: `
      <p class="lede">Quần thể càng đa dạng về mặt di truyền thì càng đáp ứng tốt các tác nhân gây căng thẳng của môi trường như một bệnh mới, hạn hán hay nhiệt độ tăng: một số cá thể có khả năng mang các allele giúp chúng sống sót.</p>
      <p>Một <b>nút thắt cổ chai quần thể</b> là sự sụt giảm mạnh quy mô của một quần thể, do thảm họa, dịch bệnh hoặc săn bắn quá mức. Số ít cá thể sống sót chỉ mang một số allele của quần thể, và những allele chúng thiếu bị mất ngay cả khi quần thể phục hồi.</p>
      <p><b>Hình.</b> ${M.BOT_N} cá thể mang ${M.ALLELES_BEFORE} allele của một gen, từ A đến E (mỗi allele một hình), với số lượng ${M.BOT.counts.join(', ')}. Một thảm họa giết tất cả trừ ${M.SURV.length}, một cách ngẫu nhiên. Các cá thể sống sót mang các allele ${letters(kept)}. Chúng sinh sản trở lại lên ${M.BOT_N}, nhưng mọi cá thể trong số đó đều thừa hưởng ${letters(kept)}: các allele ${letters(lost)} đã mất, dù ${letters(lost)} từng chiếm ${pct((M.BOT.counts[lost[0]] + M.BOT.counts[lost[1]]) / M.BOT_N)} quần thể ban đầu.</p>
      <p><b>Một trường hợp thực tế.</b> Hải cẩu voi phương bắc bị săn đến còn có lẽ ${M.SEALS.low} con vào ${M.SEALS.lowYear}. Được bảo vệ, hiện nay chúng có hơn ${k(Math.floor(M.SEALS.now / 1e5) * 1e5)} con, nhưng rất ít biến dị di truyền, nên chỉ một bệnh mới cũng có thể đe dọa tất cả chúng.</p>
      <p>Các quần thể nhỏ cũng mất allele một cách ngẫu nhiên từ thế hệ này sang thế hệ khác, và giao phối cận huyết làm các tính trạng lặn có hại phổ biến hơn. Bảo tồn cố gắng giữ các quần thể lớn và được kết nối.</p>`,
    cam: { target: [ST.bottle, 0.2, 0.3], az: 0, el: 40, dist: 30 }, lit: 'lost', look: {}, scene: 'bottle',
    fig: "Một nút thắt cổ chai quần thể",
  },
  {
    kicker: '2.2', title: "Dịch vụ hệ sinh thái", sub: "những gì hệ sinh thái làm cho con người",
    body: `
      <p class="lede">Hệ sinh thái mang lại lợi ích cho con người, gọi là <b>dịch vụ hệ sinh thái</b>. Chúng chia thành bốn loại.</p>
      <table class="data">
        <tr><th>dịch vụ</th><th>nó là gì</th><th>ví dụ</th></tr>
        <tr><td>cung cấp</td><td>hàng hóa lấy trực tiếp từ hệ sinh thái</td><td>lương thực, nước ngọt, gỗ, sợi, thuốc</td></tr>
        <tr><td>điều tiết</td><td>lợi ích từ việc điều tiết các quá trình tự nhiên</td><td>điều hòa khí hậu nhờ lưu trữ carbon, kiểm soát lũ, lọc nước và không khí</td></tr>
        <tr><td>văn hóa</td><td>lợi ích phi vật chất</td><td>giải trí, du lịch, giá trị tinh thần, nghiên cứu khoa học</td></tr>
        <tr><td>hỗ trợ</td><td>các quá trình mà mọi dịch vụ khác phụ thuộc vào</td><td>chu trình dinh dưỡng, hình thành đất, sản xuất sơ cấp, môi trường sống</td></tr>
      </table>
      <p>Thụ phấn cho cây trồng nhờ ong cũng là một dịch vụ; một số danh sách xếp nó vào điều tiết, số khác xếp vào hỗ trợ.</p>
      <p><b>Hình.</b> Mưa rơi trên hai sườn đồi. Trên sườn có rừng, lá, lớp lá rụng và rễ làm chậm nước, và phần lớn thấm vào đất (màu xanh), bổ sung nước ngầm và giải phóng nó chậm và đã được lọc. Trong mô hình này chỉ ${pct(M.RAIN.runoff.forest)} chảy tràn. Trên sườn bị phát quang ${pct(M.RAIN.runoff.cleared)} chảy tràn, nhanh, mang đất (màu đỏ) xuống suối: lũ lụt, nước đục, mất lớp đất mặt. Việc kiểm soát lũ và lọc nước của rừng là các dịch vụ điều tiết.</p>
      <p><b>Dịch vụ có giá trị kinh tế.</b> Thành phố New York lấy nước uống từ dãy núi Catskill. Vào những năm 1990, thay vì xây một nhà máy lọc nước ước tính $${CK.plant[0]}–${CK.plant[1]} tỉ, thành phố đã chi khoảng $${CK.protect} tỉ để bảo vệ lưu vực, để rừng và đất làm sạch nước.</p>
      <p>Hoạt động của con người, như chặt trắng, tháo nước đất ngập nước và đánh bắt quá mức, phá vỡ các dịch vụ hệ sinh thái, với cả hậu quả sinh thái lẫn kinh tế.</p>`,
    cam: { target: [ST.services + 0.4, 1.4, 0], az: 24, el: 22, dist: 36 }, lit: 'infil', look: {}, scene: 'services',
    fig: "Mưa trên hai sườn đồi",
  },
  {
    kicker: '2.3', title: "Địa lý sinh học đảo", sub: "kích thước, khoảng cách và các loài mà một hòn đảo chứa",
    body: `
      <p class="lede"><b>Địa lý sinh học đảo</b> nghiên cứu các mối quan hệ sinh thái và sự phân bố của sinh vật trên đảo, và cách các quần xã của chúng được cấu trúc. Mọi loài trên đảo đều đã đến từ nơi khác vào một thời điểm nào đó, hoặc tiến hóa từ một loài đã làm vậy.</p>
      <p><b>Mô hình cân bằng.</b> Các loài đến đảo từ một vốn loài trên đất liền, ở đây là ${I.P} loài. Đảo đã có càng ít loài thì càng nhiều loài đến là loài mới, nên <b>tốc độ nhập cư</b> giảm khi các loài tích lũy. Đảo có càng nhiều loài thì càng nhiều loài có thể biến mất, nên <b>tốc độ tuyệt chủng</b> tăng. Tại nơi hai đường cắt nhau, số loài đến cân bằng với số loài mất và số loài giữ ổn định, dù những loài hiện diện liên tục thay đổi.</p>
      <ul>
        <li><b>Khoảng cách:</b> một đảo gần nhận được nhiều loài đến hơn. Ở đây nhập cư bắt đầu ở ${I.a.near} loài mới mỗi thế kỉ khi gần và ${I.a.far} khi xa.</li>
        <li><b>Kích thước:</b> một đảo lớn có nhiều môi trường sống hơn và quần thể lớn hơn, ít có khả năng biến mất hơn. Ở đây tốc độ tuyệt chủng của mỗi loài là ${I.b.large} mỗi thế kỉ trên đảo lớn và ${I.b.small} trên đảo nhỏ.</li>
      </ul>
      <p>Đảo lớn, gần cân bằng ở ${NEAR.S} loài; đảo nhỏ, xa ở ${FAR.S}. Các cặp khác cho ${M.eqS(I.a.near, I.b.small)} mỗi cặp.</p>
      <p><b>Loài và diện tích.</b> Trong hầu hết các trường hợp, đảo càng lớn thì càng có nhiều loài. Diện tích gấp mười lần thường chứa số loài gấp khoảng ${Math.round(M.areaFactor(10))} lần.</p>
      <p><b>Tiến hóa trên đảo.</b> Với ít đối thủ cạnh tranh và thức ăn, lãnh thổ hạn chế, các loài trên đảo thường tiến hóa thành các loài <b>chuyên biệt</b>, và một loài đến định cư có thể phân hóa thành nhiều loài (<b>bức xạ thích nghi</b>), như các loài sẻ của Darwin ở Galápagos. Những loài chuyên biệt này dễ bị tổn thương khi các <b>loài xâm lấn</b>, thường là loài phổ biến rộng, được đưa vào và lấn át chúng.</p>
      <p>Mô hình cũng áp dụng cho <b>đảo môi trường sống</b>: một mảnh rừng bị đất nông nghiệp bao quanh, một hồ, một đỉnh núi, một vườn quốc gia.</p>`,
    cam: { target: [ST.island + 0.4, 1.8, -0.6], az: 0, el: 22, dist: 36 }, lit: 'immig', look: {}, scene: 'island',
    fig: "Mô hình cân bằng",
  },
  {
    kicker: '2.4', title: "Giới hạn sinh thái", sub: "khoảng điều kiện mà một loài có thể chịu đựng",
    body: `
      <p class="lede"><b>Giới hạn sinh thái</b> là khoảng điều kiện, như nhiệt độ, độ mặn, tốc độ dòng chảy và ánh sáng Mặt Trời, mà một sinh vật có thể chịu đựng trước khi bị tổn thương hoặc chết.</p>
      <p>Giới hạn áp dụng cho cả cá thể lẫn loài. Trong <b>khoảng tối ưu</b>, sinh vật sinh trưởng và sinh sản tốt nhất, và quần thể lớn nhất. Trong các <b>vùng căng thẳng sinh lý</b> ở hai bên, chúng sống sót nhưng sinh trưởng và sinh sản ít hơn, và số lượng ít hơn. Vượt quá các giới hạn, trong các <b>vùng không chịu đựng được</b>, chúng chết.</p>
      <p><b>Hình.</b> Một loài cá suối giả định. Khoảng tối ưu của nó là ${T.s1}–${T.s2} °C; nó bị căng thẳng từ ${T.lo} đến ${T.s1} °C và từ ${T.s2} đến ${T.hi} °C, và không thể sống sót dưới ${T.lo} °C hoặc trên ${T.hi} °C. Những con cá trong dòng suối bên dưới đồ thị tụ lại ở nơi nước phù hợp với chúng nhất.</p>
      <p>Sinh vật ngoài khoảng tối ưu có thể phản ứng bằng cách di chuyển, thay đổi hành vi, hoặc, qua nhiều thế hệ, thích nghi. Giới hạn chịu đựng của một loài giải thích phần lớn nơi nó sống: chẳng hạn, san hô chỉ sống ở nơi nước đủ ấm, trong và mặn, và chúng <b>bị tẩy trắng</b>, đào thải tảo nuôi chúng, khi nước ấm hơn thường lệ chỉ khoảng 1 °C kéo dài.</p>
      <p>Yếu tố khan hiếm nhất so với nhu cầu của sinh vật thường đặt ra giới hạn (một <b>yếu tố giới hạn</b>): phosphorus ở nhiều hồ, nước ở sa mạc.</p>`,
    cam: { target: [ST.tol, 0.4, 0], az: 0, el: 12, dist: 31 }, lit: 'probe', look: {}, scene: 'tol',
    fig: "Một đường cong giới hạn chịu đựng",
  },
  {
    kicker: '2.5', title: "Các xáo trộn tự nhiên đối với hệ sinh thái", sub: "định kỳ, từng đợt và ngẫu nhiên, từ vài ngày đến nhiều thời đại",
    body: `
      <p class="lede">Các xáo trộn tự nhiên có thể thay đổi một hệ sinh thái nhiều bằng, hoặc hơn, nhiều xáo trộn do con người gây ra. Vụ phun trào núi St. Helens năm 1980 đã san phẳng khoảng 600 km² rừng trong vài phút.</p>
      <p>Các quá trình của hệ Trái Đất vận hành trên nhiều thang thời gian, và chúng có thể là:</p>
      <ul>
        <li><b>định kỳ</b>, lặp lại theo các khoảng đều đặn: thủy triều, các mùa, các chu kỳ của kỷ băng hà;</li>
        <li><b>từng đợt</b>, lặp lại không đều: hạn hán, El Niño vài năm một lần, lũ lụt;</li>
        <li><b>ngẫu nhiên</b>, không theo quy luật: núi lửa phun trào, động đất, va chạm thiên thạch.</li>
      </ul>
      <p><b>Khí hậu qua thời gian địa chất.</b> Khí hậu Trái Đất đã thay đổi vì nhiều lý do: biến đổi quỹ đạo, hoạt động núi lửa, sự dịch chuyển của các lục địa. Trong vài trăm nghìn năm qua, các kỷ băng hà đến và đi khoảng ${k(SEA.cycle)} năm một lần.</p>
      <p><b>Hình.</b> Khi các tảng băng lớn dần trên đất liền, nước chúng giữ lấy ra khỏi đại dương, và mực nước biển hạ xuống. Vào đỉnh của kỷ băng hà gần nhất, khoảng ${k(SEA.lgm)} năm trước, nó thấp hơn hiện nay khoảng ${-SEA.low} m. Đáy eo biển Bering giữa châu Á và Alaska chỉ sâu khoảng ${-SEA.sill} m, nên nó trở thành đất liền, một cây cầu rộng khoảng 1,000 km. Động vật và con người băng qua nó vào Bắc Mỹ; khi băng tan, biển dâng và làm ngập nó trở lại.</p>
      <p>Những biến động môi trường lớn làm thay đổi môi trường sống trên diện rộng, và động vật hoang dã phản ứng bằng cách di cư, trong ngắn hạn (di cư theo mùa) và dài hạn (vùng phân bố dịch chuyển khi khí hậu thay đổi).</p>`,
    cam: { target: [ST.sea - 2.2, -0.8, 0], az: 0, el: 20, dist: 42 }, lit: 'animals', look: {}, scene: 'sea',
    fig: "Cầu đất liền Bering",
  },
  {
    kicker: '2.6', title: "Thích nghi", sub: "cách các quần thể phản ứng với một môi trường thay đổi",
    body: `
      <p class="lede">Chọn lọc tự nhiên tác động lên các tính trạng di truyền được, khiến các quần thể thích nghi với môi trường qua nhiều thế hệ thông qua những thay đổi nhỏ dần ở cấp độ di truyền.</p>
      <p>Cá thể không thích nghi; quần thể mới thích nghi. Các cá thể khác nhau, một phần vì chúng mang các allele khác nhau. Những cá thể có tính trạng phù hợp với môi trường hiện tại sống sót và sinh sản nhiều hơn, và truyền các allele đó đi, nên thế hệ tiếp theo có nhiều chúng hơn.</p>
      <p><b>Hình.</b> Các con sẻ giả định, theo các nghiên cứu của Peter và Rosemary Grant trên đảo Daphne Major ở Galápagos, nơi một đợt hạn hán năm 1977 chỉ còn lại chủ yếu là hạt lớn, cứng và những con sống sót có mỏ sâu hơn. Ở đây ${S.N} con chim có độ sâu mỏ trung bình ${F(S.mu0, 1)} mm. Mỗi thế hệ, ${pct(1 - M.SURVIVE)} con có mỏ nông nhất không thể tách vỏ hạt và chết đói (màu đỏ). Những con sống sót có mỏ trung bình sâu hơn ${F(M.S_DIFF)} mm. Vì tính trạng chỉ di truyền một phần, đời con của chúng (màu xanh) có mỏ trung bình sâu hơn thế hệ cha mẹ ${F(M.RESP)} mm:</p>
      <table class="data">
        <tr><th>thế hệ</th>${[0, 1, 2, 3, 4].map(g => `<td>${g}</td>`).join('')}</tr>
        <tr><th>độ sâu mỏ trung bình (mm)</th>${[0, 1, 2, 3, 4].map(g => `<td>${F(M.meanAt(g))}</td>`).join('')}</tr>
      </table>
      <p>Thay đổi môi trường, đột ngột hay từ từ, có thể đe dọa sự sống còn của một loài. Các cá thể phải thay đổi hành vi, di chuyển, hoặc chết. Một quần thể chỉ thích nghi nếu có biến dị di truyền được và thay đổi đủ chậm so với thời gian thế hệ của nó. Đó là lý do vi khuẩn và côn trùng, với thế hệ ngắn và quần thể khổng lồ, nhanh chóng tiến hóa tính kháng kháng sinh và thuốc trừ sâu, trong khi các loài lớn, sinh sản chậm thường không theo kịp những thay đổi nhanh.</p>`,
    cam: { target: [ST.select + 0.6, -0.4, 0], az: 0, el: 6, dist: 29 }, lit: 'starve', look: {}, scene: 'select',
    fig: "Chọn lọc theo độ sâu mỏ",
  },
  {
    kicker: '2.7', title: "Diễn thế sinh thái", sub: "diễn thế nguyên sinh, từ đá trơ",
    body: `
      <p class="lede"><b>Diễn thế sinh thái</b> là sự thay đổi, theo thời gian, của các loài tạo nên một quần xã. Có hai loại chính: nguyên sinh và thứ sinh.</p>
      <p><b>Diễn thế nguyên sinh</b> xảy ra ở nơi không có đất và không có quần xã trước đó: đá trơ do sông băng rút đi, dòng dung nham nguội, một đảo núi lửa mới. Nó mất hàng thế kỉ hoặc lâu hơn.</p>
      <p><b>Hình.</b> Các <b>loài tiên phong</b>, địa y và rêu (màu đỏ), xâm chiếm đá trơ trước. Chúng chịu được điều kiện khắc nghiệt, khô, nghèo dinh dưỡng, và chúng bắt đầu tạo đất: acid từ địa y làm phong hóa đá, và xác chết của chúng thêm chất hữu cơ. Khi đất dày lên, cỏ và thảo mộc đến, rồi cây bụi, rồi cây ưa sáng, và cuối cùng là cây chịu bóng, có cây con mọc được dưới bóng của những cây phía trên. Mỗi giai đoạn thay đổi điều kiện theo cách cho phép giai đoạn tiếp theo thay thế.</p>
      <p>Trong diễn thế, <b>tổng sinh khối</b> tăng khi thực vật lớn hơn. <b>Độ phong phú loài</b> (màu xanh) có xu hướng đạt đỉnh ở các giai đoạn giữa, nơi các loài của nhiều giai đoạn chồng lên nhau. <b>Năng suất sơ cấp ròng</b> cao ở các quần xã non, sinh trưởng nhanh và thấp hơn ở các quần xã trưởng thành, nơi hô hấp dùng hết phần lớn những gì quang hợp tạo ra.</p>
      <p>Các thành viên tiên phong của các loài diễn thế sớm thường di chuyển vào môi trường sống chưa có ai chiếm và, theo thời gian, thích nghi với điều kiện đặc thù của nó, điều có thể dẫn đến các loài mới, như trên các đảo mới hình thành.</p>`,
    cam: { target: [ST.succ, 2.2, -0.6], az: 0, el: 16, dist: 38 }, lit: 'pioneers', look: { sec: 0 }, scene: 'succ',
    fig: "Diễn thế nguyên sinh",
  },
  {
    kicker: '2.7', title: "Diễn thế thứ sinh, loài chủ chốt và loài chỉ thị", sub: "mọc lại ở nơi còn đất",
    body: `
      <p class="lede"><b>Diễn thế thứ sinh</b> xảy ra ở nơi một xáo trộn đã loại bỏ quần xã nhưng để lại đất: sau một đám cháy, một trận lũ, một cơn bão, khai thác gỗ, hoặc một cánh đồng bị bỏ hoang.</p>
      <p><b>Hình.</b> Một đám cháy (gốc cây màu đỏ) giết chết thực vật, nhưng đất (màu be) vẫn còn, cùng hạt, rễ và chất dinh dưỡng của nó. Không có giai đoạn địa y: cỏ và thảo mộc mọc nhanh trở lại trong vòng một năm, rồi cây bụi, rồi cây thân gỗ. Diễn thế thứ sinh nhanh hơn nhiều so với nguyên sinh, vài thập kỉ đến khoảng ${M.SUCC.secondaryYears} năm để thành rừng trưởng thành, thay vì hàng thế kỉ hoặc hơn.</p>
      <p>Một xáo trộn đặt lại diễn thế, và một cảnh quan gồm các mảng ở các giai đoạn khác nhau chứa nhiều môi trường sống, và nhiều loài, hơn một khu rừng trưởng thành đồng nhất.</p>
      <p><b>Loài chủ chốt</b> là những loài mà hoạt động có vai trò lớn trong việc quyết định cấu trúc quần xã, không tương xứng với số lượng của chúng. Rái cá biển ăn nhím biển; ở nơi rái cá bị săn đến tuyệt chủng, nhím biển gặm hết rừng tảo bẹ, và nhiều loài trú ngụ trong tảo bẹ cũng mất theo. Hải ly, có đập biến suối thành ao và đất ngập nước, là một ví dụ khác. Loại bỏ một loài chủ chốt có thể thay đổi một hệ sinh thái một cách mạnh mẽ.</p>
      <p><b>Loài chỉ thị</b> là những thực vật hoặc động vật có sự hiện diện, độ phong phú, sự khan hiếm hoặc thành phần hóa học cho thấy điều gì đó về chất lượng môi trường của chúng. Địa y nhạy cảm với sulfur dioxide, nên sự vắng mặt của chúng gợi ý không khí bị ô nhiễm. Ấu trùng phù du và ruồi đá cần nước sạch, nhiều oxygen, nên tìm thấy chúng trong một dòng suối cho thấy chất lượng nước tốt.</p>`,
    cam: { target: [ST.succ, 2.2, -0.6], az: 14, el: 16, dist: 38 }, lit: 'soil', look: { sec: 1 }, scene: 'succ',
    fig: "Diễn thế thứ sinh",
  },
];

const tal = (L, s) => M.tally(L.counts, M.counted(s.c));
const plotPlate = L => ({ text: `${L.name}: ${L.counts.filter(n => n).join(', ')} cây thuộc ${M.richness(L.counts)} loài. ${L.counts[0] === 17 ? "Phong phú nhưng không đồng đều: một loài chi phối." : M.richness(L.counts) === 2 ? "Đồng đều, nhưng chỉ có hai loài." : "Phong phú và đồng đều."}`,
  facts: s => [['richness', `${M.richness(L.counts)}`], ["Chỉ số Simpson", F(M.simpson(L.counts))], ["đã đếm được đến lúc này", `${M.counted(s.c)} trên 20`], ['tally', tal(L, s).slice(0, M.richness(L.counts)).join(' · ')]] });
const isl = (Ii, s) => [["số loài hiện tại", `${M.onIsland(Ii, s.c)}`], ['equilibrium', `${Ii.S}`], ['turnover', `${M.turnover(Ii)} loài mỗi thế kỉ`]];
const sec = () => [["nguyên sinh, đến rừng", `~${k(M.SUCC.primaryYears)} năm hoặc hơn`], ["thứ sinh, đến rừng", `~${M.SUCC.secondaryYears} năm`]];
const sc = () => M.SUCC.now || 0, tNow = s => M.succT(s.c, sc());   // the scene's own setting: primary or secondary
export const PLATES = {
  sea: { text: "Vùng nước mở: rào cản mà mọi loài đến định cư phải vượt qua, bằng cách bay, bơi, trôi hoặc được mang đi.", facts: () => [] },
  mainland: { text: `Đất liền: nguồn của các loài đến định cư, ${I.P} loài trong mô hình này.`, facts: () => [["nguồn loài", `${I.P}`]] },
  immig: { text: "Nhập cư: các loài mới đến. Tốc độ giảm khi đảo đầy lên, vì đã có thêm nhiều loài đến, và nó cao hơn với một hòn đảo gần đất liền.", facts: () => [["đảo gần, còn trống", `${I.a.near} mỗi thế kỉ`], ["đảo xa, còn trống", `${I.a.far} mỗi thế kỉ`]] },
  extinct: { text: "Tuyệt chủng: các loài chết dần trên đảo. Tốc độ tăng theo số loài hiện có, và cao hơn trên một hòn đảo nhỏ, nơi các quần thể nhỏ hơn.", facts: () => [["trên mỗi loài, đảo lớn", `${I.b.large} mỗi thế kỉ`], ["trên mỗi loài, đảo nhỏ", `${I.b.small} mỗi thế kỉ`]] },
  equil: { text: "Nơi nhập cư bằng tuyệt chủng, số loài giữ ổn định trong khi chính các loài thì liên tục thay đổi.", facts: () => M.ISLANDS.map(Ii => [Ii.name.toLowerCase(), `${Ii.S} species`]) },
  nearIsl: { text: "Gần và lớn: nhiều loài đến và ít tuyệt chủng, nên chứa nhiều loài.", facts: s => isl(NEAR, s) },
  farIsl: { text: "Xa và nhỏ: ít loài đến và tuyệt chủng thường xuyên, nên chứa ít loài.", facts: s => isl(FAR, s) },
  counter: { text: "Một học sinh ghi lại từng cây một. Đếm từng cá thể cho ra cả độ phong phú lẫn độ đồng đều.", facts: s => [["số cây đã đếm", `${M.counted(s.c)} trên 20`]] },
  tally: { text: "Bảng kiểm đếm: một cột cho mỗi loài. Các cột cao bằng nhau nghĩa là quần xã đồng đều; một cột cao vượt trội nghĩa là nó bị một loài chi phối.", facts: s => M.PLOTS.list.map(L => [L.name, tal(L, s).join(' · ')]) },
  plotA: plotPlate(A), plotB: plotPlate(B), plotC: plotPlate(C),
  trays: { text: "Cùng một quần thể trước thảm họa (trái) và sau khi nó hồi phục (phải). Chỗ cổ hẹp là nút cổ chai.", facts: () => [] },
  pop: { text: `Quần thể trước đó: ${M.BOT_N} cá thể, ${M.ALLELES_BEFORE} allele của một gene, được biểu thị bằng các hình dạng.`, facts: () => M.BOT.counts.map((n, j) => [`allele ${'ABCDE'[j]}`, `${n}`]) },
  lost: { text: `Một thảm họa giết tất cả trừ ${M.SURV.length}. Cá thể nào sống sót là do may rủi, không phải do allele nào tốt nhất.`, facts: s => [['alive', `${M.botAlive(s.c)}`]] },
  young: { text: `Quần thể tái sinh trở lại ${M.BOT_N}, nhưng mỗi cá thể mới thừa hưởng allele của một cá thể sống sót: ${letters(lost)} allele đã mất vĩnh viễn.`, facts: () => [["allele trước", `${M.ALLELES_BEFORE}`], ["allele sau", `${M.ALLELES_AFTER}`], ...kept.map(j => [`allele ${'ABCDE'[j]}`, pct(M.shareAfter(j))])] },
  forest: { text: "Lá làm giảm sức rơi của mưa, thảm mục phủ đất, và rễ mở các kênh vào đất, nên phần lớn nước thấm xuống.", facts: () => [['runoff', pct(M.RAIN.runoff.forest)]] },
  cleared: { text: "Khi cây bị chặt, mưa đập vào đất trống, làm kín bề mặt của nó, và chảy xuống dốc, cuốn theo đất.", facts: () => [['runoff', pct(M.RAIN.runoff.cleared)]] },
  stream: { text: "Con suối nhận dòng chảy tràn: sau khi phát quang, nó lũ nhanh hơn và chảy đục ngầu.", facts: () => [] },
  infil: { text: "Nước thấm vào đất được lọc và thả từ từ ra suối và giếng: kiểm soát lũ và lọc sạch nước, các dịch vụ điều tiết.", facts: () => [["thấm xuống, rừng", pct(1 - M.RAIN.runoff.forest)], ["thấm xuống, đất bị phát quang", pct(1 - M.RAIN.runoff.cleared)]] },
  runoff: { text: "Dòng chảy tràn trên đất trống làm xói mòn đất mặt (màu đỏ) và mang nó vào suối.", facts: () => [["dòng chảy tràn, rừng", pct(M.RAIN.runoff.forest)], ["dòng chảy tràn, đất bị phát quang", pct(M.RAIN.runoff.cleared)]] },
  optimal: { text: "Khoảng tối ưu: những điều kiện mà cá lớn lên và sinh sản tốt nhất.", facts: () => [['range', `${T.s1}–${T.s2} °C`]] },
  stress: { text: "Vùng căng thẳng sinh lí: cá sống sót, nhưng lớn lên và sinh sản ít hơn, nên có ít cá hơn.", facts: () => [["phía lạnh", `${T.lo}–${T.s1} °C`], ["phía ấm", `${T.s2}–${T.hi} °C`]] },
  intol: { text: "Vùng không chịu đựng được: vượt quá giới hạn chịu đựng thì cá chết.", facts: () => [['below', `${T.lo} °C`], ['above', `${T.hi} °C`]] },
  tcurve: { text: "Độ phong phú tương đối theo nhiệt độ: một cao nguyên trên khoảng tối ưu, giảm qua các vùng căng thẳng về không tại các giới hạn.", facts: s => { const t = M.probeT(s.c); return [['temperature', `${F(t, 1)} °C`], ["độ phong phú tương đối", pct(M.perf(t))]]; } },
  probe: { text: "Nhiệt độ đang được đọc, quét từ lạnh đến ấm rồi ngược lại.", facts: s => { const t = M.probeT(s.c); return [['temperature', `${F(t, 1)} °C`], ['zone', M.zone(t)]]; } },
  fish: { text: `${T.fish} con cá của một loài. Hầu hết nằm trong khoảng tối ưu; ít hơn trong các vùng căng thẳng; không con nào vượt quá các giới hạn.`, facts: () => [["trong khoảng tối ưu", `${M.FISH_T.filter(t => t >= T.s1 && t <= T.s2).length}`], ["trong các vùng căng thẳng", `${M.FISH_T.filter(t => t < T.s1 || t > T.s2).length}`]] },
  land: { text: `Châu Á và Alaska, cắt theo mặt cắt. Đáy eo biển Bering chỉ thấp hơn mực nước biển ngày nay khoảng ${-SEA.sill} m.`, facts: () => [["đáy eo biển", `−${-SEA.sill} m`]] },
  ocean: { text: "Đại dương: nước bay hơi từ nó và rơi xuống thành tuyết trên đất liền được trữ trong các tảng băng, nên mực nước biển hạ xuống.", facts: s => [["mực nước biển", `${F(M.seaLevel(s.c), 0)} m`]] },
  ice: { text: "Các tảng băng trên đất liền lớn dần qua một kỉ băng hà và tan trong thời kì gian băng ấm áp tiếp sau đó.", facts: s => [["tỉ phần băng hà", pct(M.iceShare(s.c))]] },
  animals: { text: "Động vật băng qua khi cầu đất liền khô ráo: một cuộc di cư dài hạn được tạo điều kiện bởi một thay đổi tự nhiên.", facts: s => [["mực nước biển", `${F(M.seaLevel(s.c), 0)} m`], ['bridge', M.bridgeOpen(s.c) ? 'dry' : 'flooded']] },
  gen: { text: `Độ sâu mỏ của thế hệ này, ${S.N} con chim trong các khoảng ${S.bin} mm.`, facts: s => [['generation', `${M.selStage(s.c).g}`], ['mean', `${F(M.meanAt(M.selStage(s.c).g))} mm`]] },
  starve: { text: "Chọn lọc: trong hạn hán chỉ còn hạt cứng, và những con chim có mỏ nông nhất không thể bẻ chúng.", facts: () => [['survive', pct(M.SURVIVE)], ["trung bình của những con sống sót, cao hơn toàn thể", `${F(M.S_DIFF)} mm`]] },
  kids: { text: "Thế hệ con của những con sống sót. Độ sâu mỏ được di truyền một phần, nên chúng chỉ dịch một phần về phía trung bình của những con sống sót.", facts: () => [['heritability', `${S.h2}`], ["dịch chuyển mỗi thế hệ", `${F(M.RESP)} mm`]] },
  beak: { text: "Mỏ của một con chim sẻ, sâu bằng mức trung bình của thế hệ này.", facts: s => [['generation', `${M.selStage(s.c).g}`]] },
  rock: { text: "Đá trần: không có đất, không có hạt. Nơi diễn thế nguyên sinh bắt đầu.", facts: () => [] },
  soil: { text: "Đất hình thành từ đá phong hóa và tàn tích của mỗi giai đoạn. Sau một đám cháy hay lũ lụt, nó vẫn còn, nên diễn thế thứ sinh bắt đầu với đất có sẵn.", facts: s => [["độ sâu hiện tại", `${pct(M.soilDepth(tNow(s), sc()) / M.SUCC.soil)} so với trưởng thành`]] },
  ...Object.fromEntries(M.GROUPS.map(G => [G.key, { text: {
    pioneers: "Loài tiên phong: địa y và rêu định cư trên đá trần, làm đá phong hóa, và bắt đầu hình thành đất.",
    grasses: "Cỏ và thảo mộc: thực vật mọc nhanh, ưa nắng, cần một ít đất.",
    shrubs: "Cây bụi: thực vật thân gỗ che bóng làm cỏ lụi dần.",
    pines: "Các cây ưa nắng như thông: chúng mọc nhanh dưới nắng đầy đủ, nhưng cây con của chính chúng không mọc được trong bóng của chúng.",
    hardwoods: "Các cây chịu bóng như sồi, phong và sồi gai: cây con của chúng mọc dưới tán, nên chúng tồn tại thành rừng trưởng thành.",
  }[G.key], facts: s => [['abundance', pct(M.groupOn(G, tNow(s), sc()))]] }])),
  burn: { text: "Một đám cháy: nó giết thực vật, nhưng để lại đất, hạt và rễ, nên quần xã tái sinh qua diễn thế thứ sinh.", facts: () => sec() },
  curves: { text: "Tổng sinh khối (màu đen) tăng qua diễn thế. Độ phong phú loài (màu xanh lam) đạt đỉnh ở nơi nhiều giai đoạn chồng lên nhau.", facts: s => [['stage', M.stageName(tNow(s), sc())], ['biomass', pct(M.biomass(tNow(s), sc()))]] },
};
