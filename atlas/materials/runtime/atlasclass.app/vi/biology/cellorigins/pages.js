// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. The whole chapter is HL material.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const age = s => M.ageAt(s.c);

export const PAGES = [
  {
    kicker: "Chương 9 · IB Sinh học HL", title: "Nguồn gốc của tế bào và virus", sub: "sự sống có thể đã bắt đầu như thế nào, và những hạt không hẳn là sống",
    body: `
      <p class="lede">Mọi tế bào ngày nay đều đến từ một tế bào khác. Vậy các tế bào đầu tiên hẳn đã xuất hiện theo một cách nào đó khác: từ hóa học vô sinh, trên một Trái Đất rất khác, khoảng bốn tỉ năm trước.</p>
      <p>Không ai chứng kiến điều đó xảy ra, và chưa có thí nghiệm nào tạo ra được một tế bào sống từ đầu. Những gì các nhà sinh học có thể làm là kiểm tra từng bước: các phân tử của sự sống có thể hình thành khi chưa có sự sống không? Một phân tử có thể tự sao chép không? Các màng có thể tự hình thành và giữ các phân tử như vậy lại với nhau không? Hình minh họa cho thấy điều họ hình dung: một <b>tế bào nguyên thủy</b>, một bong bóng màng chứa RNA (màu đỏ), lớn lên và phân chia.</p>
      <p>Nửa sau của chương nói về <b>virus</b>: nhỏ bé, đơn giản, không phải là tế bào, không làm được gì bên ngoài vật chủ, nhưng lại thuộc số những thứ có số lượng đông nhất và tiến hóa nhanh nhất trên Trái Đất.</p>`,
    cam: { target: [ST.open - 0.5, 0, 0], az: 8, el: 10, dist: 28 }, lit: 'protocell', look: {}, scene: 'open',
    fig: "Một tế bào nguyên thủy lớn lên và phân chia",
  },
  {
    kicker: "A2.1 · IB Sinh học HL", title: "Trái Đất thuở sơ khai", sub: "bốn tỉ rưỡi năm gói trong một ngày",
    body: `
      <p class="lede">Trái Đất hình thành cách đây ${M.EARTH} tỉ năm. Nén khoảng thời gian đó vào một ngày, và bằng chứng cho thấy sự sống xuất hiện sớm, từ rất lâu trước bữa sáng.</p>
      <table class="data">
        <tr><th>sự kiện</th><th>tỉ năm trước</th><th>trên đồng hồ</th></tr>
        ${M.EVENTS.map(([n, t]) => `<tr><td>${n}</td><td>${t < 0.01 ? '0.0003' : t}</td><td>${M.hhmm(M.clockOf(t))}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`\text{time on the clock} = \frac{${M.EARTH} - t}{${M.EARTH}} \times 24\ \text{h}`)}</div>
      <p>Loài của chúng ta chỉ chiếm ${f(M.LAST_SECONDS, 0)} giây cuối cùng trước nửa đêm.</p>
      <p>Trái Đất non trẻ rất khắc nghiệt theo tiêu chuẩn ngày nay: núi lửa phun trào và thiên thạch va chạm thường xuyên, sấm sét, và một bầu khí quyển gồm carbon dioxide, nitrogen và hơi nước, có lẽ còn một ít methane, ammonia và hydrogen, nhưng <b>hầu như không có oxygen tự do</b>. Không có oxygen thì không có tầng ozone, nên tia cực tím mạnh chiếu xuống bề mặt. Những nguồn năng lượng đó có thể thúc đẩy các phản ứng hóa học mà ngày nay không xảy ra, và vì không có oxygen để phân hủy chúng, các phân tử hữu cơ được tạo ra có thể tích tụ lại.</p>
      <p>Một tế bào đầu tiên cần bốn thứ kết hợp lại: các phân tử <b>xúc tác</b> cho phản ứng, các phân tử <b>tự sao chép</b>, các cấu trúc <b>tự lắp ráp</b>, và một <b>ngăn</b> để giữ chúng lại với nhau. Các trang tiếp theo lần lượt đề cập từng thứ.</p>`,
    cam: { target: [ST.earth, 0.1, 0], az: 0, el: 4, dist: 30 }, lit: 'life', look: {}, scene: 'earth',
    fig: "Lịch sử Trái Đất như một đồng hồ 24 giờ",
  },
  {
    kicker: "A2.1 · IB Sinh học HL", title: "Thí nghiệm Miller–Urey", sub: "các phân tử của sự sống khi chưa có sự sống",
    body: `
      <p class="lede">Năm 1952, Stanley Miller và Harold Urey đã hỏi liệu các khối xây dựng của sự sống có thể hình thành từ những chất khí đơn giản cùng một nguồn năng lượng hay không. Câu trả lời là có.</p>
      <ul>
        <li>Nước được đun sôi trong một bình, tức là "đại dương".</li>
        <li>Hơi nước trộn với ${M.MU.gases.join(', ')}, một phỏng đoán về bầu khí quyển sơ khai, không có oxygen.</li>
        <li>Các điện cực phóng tia lửa liên tục qua các chất khí, thay cho sấm sét.</li>
        <li>Một bộ ngưng tụ làm nguội hỗn hợp, và chất lỏng thu được chảy ngược về bình, nên hệ thống tuần hoàn trong một tuần.</li>
      </ul>
      <p>Nước chuyển sang màu nâu, và trong đó có các <b>axit amin</b>, gồm glycine và alanine, cũng như các hợp chất hữu cơ khác. Một phân tích lại vào năm 2008 các mẫu mà Miller đã cất giữ đã tìm thấy ít nhất ${M.MU_AMINO} axit amin khác nhau.</p>
      <p><b>Điều nó cho thấy</b>: các phân tử hữu cơ đơn giản có thể hình thành từ chất vô cơ nhờ một nguồn năng lượng. <b>Điều nó không cho thấy</b>: các nhà địa chất hiện nay cho rằng khí quyển sơ khai chủ yếu là carbon dioxide và nitrogen, cho hiệu suất thấp hơn; và nó không giải thích được các phân tử nhỏ này nối thành polymer như thế nào, hay vật nào đó bắt đầu tự sao chép như thế nào. Các phân tử hữu cơ cũng đến Trái Đất theo các thiên thạch, và có thể đã hình thành ở các miệng phun thủy nhiệt dưới đáy biển.</p>`,
    cam: { target: [ST.mu - 0.2, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'trap', look: {}, scene: 'mu',
    fig: "Thiết bị Miller–Urey",
  },
  {
    kicker: "A2.1 · IB Sinh học HL", title: "Thế giới RNA", sub: "một phân tử vừa là gene vừa là enzyme",
    body: `
      <p class="lede">Trong các tế bào ngày nay, DNA lưu giữ thông tin còn protein xúc tác, và mỗi thứ đều cần thiết để tạo ra thứ kia. Cái nào có trước? Có lẽ không cái nào cả: <b>RNA</b> có thể làm cả hai việc.</p>
      <ul>
        <li>RNA lưu giữ thông tin trong trình tự các base của nó, và trình tự đó có thể được sao chép nhờ bắt cặp base bổ sung, A với U và G với C, như trong hình.</li>
        <li>Một số RNA là chất xúc tác: <b>ribozyme</b>. Lõi của mọi ribosome, nơi các liên kết peptide được tạo ra, là RNA chứ không phải protein.</li>
      </ul>
      <p>Giả thuyết <b>thế giới RNA</b> cho rằng sự sống sơ khai dùng RNA cho cả hai việc: các phân tử RNA xúc tác cho chính việc sao chép của chúng. Chọn lọc tự nhiên khi đó có thể tác động lên chúng, vì những RNA sao chép tốt nhất sẽ trở nên phổ biến nhất. DNA, ổn định hơn, và protein, xúc tác tốt hơn, sẽ tiếp quản sau đó.</p>
      <p><b>Vấn đề về độ chính xác.</b> Nếu không có khâu kiểm tra lại, việc sao chép sẽ mắc lỗi. Nếu một bộ sao chép sơ khai mắc một lỗi trên mỗi ${1 / M.FID.err} base, thì xác suất sao chép hoàn hảo một RNA gồm ${M.FID.length} base là:</p>
      <div class="eq">${tex(String.raw`(1 - ${M.FID.err})^{${M.FID.length}} = ${f(M.P_PERFECT, 3)}`)}</div>
      <p>chỉ khoảng ${Math.round(M.P_PERFECT * 100)}%. Các lỗi giới hạn độ dài của một phân tử tự sao chép, và do đó giới hạn lượng thông tin nó có thể mang.</p>`,
    cam: { target: [ST.rna, 0.3, 0], az: 0, el: 6, dist: 27 }, lit: 'newstrand', look: {}, scene: 'rna',
    fig: "Một khuôn RNA đang được sao chép",
  },
  {
    kicker: "A2.1 · IB Sinh học HL", title: "Tế bào nguyên thủy", sub: "những màng tự lắp ráp",
    body: `
      <p class="lede">Tế bào cần có một ranh giới. Các acid béo tự hình thành ranh giới đó.</p>
      <p>Một acid béo có tính <b>lưỡng cực</b>: đầu ưa nước và đuôi kị nước. Trong nước, các đuôi tụ lại, tránh xa nước. Các nhóm nhỏ tạo thành <b>mixen</b>, những quả cầu có các đầu hướng ra ngoài; ở nồng độ cao hơn chúng tạo thành <b>túi</b>, những quả cầu rỗng có thành là <b>lớp kép</b>, các đuôi quay vào nhau. Không cần ai xây dựng chúng: chúng tự lắp ráp vì sự sắp xếp đó có năng lượng thấp nhất.</p>
      <p>Các thí nghiệm với túi acid béo cho thấy chúng có thể:</p>
      <ul>
        <li>cho các phân tử nhỏ như nucleotide đi vào, trong khi giữ các polymer RNA ở bên trong;</li>
        <li>lớn lên nhờ hấp thụ thêm acid béo, và phân chia khi bị kéo giãn hoặc lắc;</li>
        <li>hình thành nhanh hơn trên các hạt đất sét, vốn cũng giúp các nucleotide RNA nối thành chuỗi.</li>
      </ul>
      <p>Một ngăn chứa giữ RNA ở cùng với những gì nó tạo ra, nên một chất tự sao chép tốt hơn sẽ có lợi cho chính các bản sao của nó: chọn lọc có thể tác động lên cả gói đó. Đó là một <b>tế bào nguyên thủy</b>.</p>
      <p><b>Màng cho sự phân chia.</b> Khi một túi hình cầu tách thành hai túi con có tổng thể tích bằng nhau, mỗi túi có một nửa thể tích, nên mỗi bán kính giảm đi một hệ số 2<sup>1/3</sup>. Tổng diện tích màng cần thiết tăng lên:</p>
      <div class="eq">${tex(String.raw`\frac{2 \times 4\pi r_d^2}{4\pi r^2} = 2 \times 2^{-2/3} = 2^{1/3} = ${f(M.AREA_GAIN, 2)}`)}</div>
      <p>vì vậy nó phải tạo thêm khoảng ${Math.round((M.AREA_GAIN - 1) * 100)}% màng nữa trước khi có thể phân chia.</p>
`,
    cam: { target: [ST.proto - 0.6, 0, 0], az: 0, el: 4, dist: 29 }, lit: 'bilayer', look: {}, scene: 'proto',
    fig: "Một mixen và một túi, nhìn theo mặt cắt",
  },
  {
    kicker: "A2.1 · IB Sinh học HL", title: "LUCA", sub: "tổ tiên chung gần nhất của mọi sinh vật",
    body: `
      <p class="lede">Mọi sự sống ngày nay có chung những đặc điểm quá chi tiết để có thể xuất hiện riêng rẽ, nên tất cả đều là hậu duệ của một quần thể tế bào: <b>LUCA</b>, tổ tiên chung cuối cùng của mọi sinh vật.</p>
      <p>Những điều mọi tế bào sống đều có chung:</p>
      <ul>
        <li>DNA là vật chất di truyền, các gene được sao chép nhờ bắt cặp bổ sung giữa các base;</li>
        <li>cùng một mã di truyền (chỉ có rất ít biến thể nhỏ);</li>
        <li>ribosome dịch mã mRNA thành protein từ cùng 20 amino acid;</li>
        <li>ATP là đồng tiền năng lượng, được tạo ra bởi ATP synthase;</li>
        <li>một lớp màng lipid bao quanh tế bào.</li>
      </ul>
      <p>LUCA không phải là sự sống đầu tiên. Đã có những dạng sớm hơn, và có lẽ còn những dòng khác cùng tồn tại, nhưng chỉ hậu duệ của LUCA còn sống sót. Bằng cách so sánh các gene có ở cả vi khuẩn và vi khuẩn cổ, một nghiên cứu năm 2016 đã truy ngược ${M.LUCA.families} họ protein về LUCA. Chúng gợi ý rằng nó sống không có oxygen, dùng khí hydrogen và carbon dioxide, và chịu được nhiệt: rất giống các vi sinh vật ngày nay ở <b>các miệng phun thủy nhiệt</b> dưới đáy biển sâu. Các ước tính về thời điểm nó sống dao động từ khoảng ${M.LUCA.age[0]} đến ${M.LUCA.age[1]} tỉ năm trước.</p>
      <p>Từ LUCA, cây sự sống tách thành <b>vi khuẩn</b> và <b>vi khuẩn cổ</b>; <b>sinh vật nhân thực</b> xuất hiện muộn hơn, từ sự hợp nhất giữa một tế bào vi khuẩn cổ với một vi khuẩn trở thành ti thể.</p>
`,
    cam: { target: [ST.luca + 0.2, 0.2, 0], az: 0, el: 4, dist: 29 }, lit: 'luca', look: {}, scene: 'luca',
    fig: "Cây sự sống bắt nguồn từ LUCA",
  },
  {
    kicker: "A2.1 · IB Sinh học HL", title: "Bằng chứng về sự sống sơ khai", sub: "stromatolite và các dấu vết hóa học",
    body: `
      <p class="lede">Sự sống sớm nhất không để lại xương hay vỏ. Bằng chứng nằm trong đá: trong các cấu trúc do vi sinh vật tạo nên, và trong thành phần hóa học của carbon mà chúng để lại.</p>
      <p><b>Stromatolite</b> là những khối đá phân lớp do các thảm vi sinh vật, chủ yếu là vi khuẩn lam, tạo thành. Lớp thảm dính giữ lại trầm tích; vi sinh vật mọc xuyên lên trên để đón ánh sáng, còn lớp bên dưới hóa đá, nên khối đá lớn lên từng lớp một, như trong hình. Các hóa thạch stromatolite lâu đời nhất được chấp nhận rộng rãi, ở Tây Úc, có tuổi khoảng ${M.EVENTS[3][1]} tỉ năm. Những khối còn sống vẫn đang lớn lên ngày nay, ở một vài vịnh rất mặn.</p>
      <p>Stromatolite hiện đại lớn khoảng ${M.STROM.mm} mm mỗi năm, nên một khối cao một mét tương ứng với:</p>
      <div class="eq">${tex(String.raw`\frac{1000\ \text{mm}}{${M.STROM.mm}\ \text{mm/year}} = ${big(M.YEARS_PER_M).replace(/,/g, '{,}')}\ \text{years}`)}</div>
      <p><b>Dấu vết hóa học.</b> Các enzyme cố định carbon hấp thụ đồng vị nhẹ hơn là carbon-12 nhanh hơn một chút so với carbon-13, nên carbon từng đi qua cơ thể sống được làm giàu carbon-12. Graphite có dấu hiệu này được tìm thấy trong đá khoảng ${M.EVENTS[2][1]} tỉ năm tuổi. Một số nhà nghiên cứu cho rằng có những hóa thạch nhỏ hình ống trong đá miệng phun thủy nhiệt có thể còn cổ hơn, nhưng các phát hiện này còn bị tranh cãi.</p>
      <p>Bằng chứng cổ đến vậy luôn có thể bị tranh luận: đá bị nung nóng, ép chặt và biến đổi, và các quá trình không sống cũng có thể bắt chước một số dấu hiệu này.</p>
`,
    cam: { target: [ST.strom, -0.3, 0], az: 0, el: 10, dist: 28 }, lit: 'mat', look: {}, scene: 'strom',
    fig: "Một stromatolite đang lớn lên",
  },
  {
    kicker: "A2.3 · IB Sinh học HL", title: "Cấu trúc của virus", sub: "các gene trong một vỏ protein",
    body: `
      <p class="lede">Virus không phải là tế bào. Bên ngoài vật chủ nó là một hạt trơ; bên trong vật chủ nó chiếm lấy bộ máy của tế bào để tạo các bản sao của chính mình.</p>
      <p>Các đặc điểm chung của mọi virus:</p>
      <ul>
        <li><b>nhỏ</b>: phần lớn có đường kính 20–300 nm, nhỏ hơn nhiều so với một vi khuẩn;</li>
        <li><b>vật chất di truyền</b>: DNA hoặc RNA, không bao giờ cả hai, với ít gene;</li>
        <li>một <b>capsid</b>, lớp vỏ làm từ nhiều bản sao của một hoặc vài loại protein (capsomere);</li>
        <li>không có tế bào chất, không có ribosome và không có chuyển hóa: có ít hoặc không có enzyme riêng;</li>
        <li>chúng chỉ sinh sản bên trong tế bào vật chủ: là ký sinh nội bào <b>bắt buộc</b>.</li>
      </ul>
      <p>Một số virus còn có <b>vỏ ngoài</b>, một lớp màng lấy từ tế bào vật chủ khi chúng rời đi, gắn đầy các glycoprotein của virus để bám vào tế bào vật chủ tiếp theo. Hình cho thấy một virus không có vỏ ngoài (bên trái) và một virus có vỏ ngoài (bên phải), được cắt ra để thấy bộ gene bên trong.</p>
      <table class="data">
        <tr><th>hạt</th><th>kích thước (nm)</th><th>xếp vừa dọc theo một E. coli (${big(M.ECOLI)} nm)</th></tr>
        ${M.SIZES.map(([n, d]) => `<tr><td>${n}</td><td>${d}</td><td>${f(M.ECOLI / d, 1)}</td></tr>`).join('')}
      </table>
`,
    cam: { target: [ST.vstruct, 0, 0], az: 0, el: 6, dist: 28 }, lit: 'capsid', look: {}, scene: 'vstruct',
    fig: "Hai virus, được cắt bỏ một phần để nhìn bên trong",
  },
  {
    kicker: "A2.3 · IB Sinh học HL", title: "Sự đa dạng của virus", sub: "nhiều hình dạng, nhiều bộ gene",
    body: `
      <p class="lede">Ngoài những đặc điểm chung, virus khác nhau ở hầu như mọi thứ: vật chất di truyền, hình dạng capsid, có vỏ ngoài hay không, và chúng nhiễm vào đối tượng nào.</p>
      <table class="data">
        <tr><th>virus</th><th>bộ gene</th><th>capsid</th><th>vỏ ngoài</th><th>vật chủ</th></tr>
        ${M.DIVERSITY.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}
      </table>
      <ul>
        <li><b>Bộ gene</b>: DNA hoặc RNA, đơn hoặc kép, trong một mảnh hoặc nhiều mảnh. Virus cúm mang các gene của nó trên 8 mảnh RNA riêng biệt.</li>
        <li><b>Capsid</b>: dạng xoắn (một thanh hoặc cuộn protein quanh acid nucleic), dạng khối 20 mặt (20 mặt tam giác), hoặc phức tạp, như các phage có đầu và đuôi.</li>
        <li><b>Vật chủ</b>: mọi loại sinh vật đều có virus. Những virus nhiễm vào vi khuẩn là <b>thể thực khuẩn</b>.</li>
        <li>Một số mang theo một enzyme: HIV mang <b>enzyme phiên mã ngược</b>, tạo DNA từ RNA của nó.</li>
      </ul>
      <p>Sự đa dạng này là một lý do khiến phần lớn các nhà sinh học cho rằng virus không phải đều xuất hiện một lần từ một tổ tiên duy nhất, mà xuất hiện nhiều lần.</p>
`,
    cam: { target: [ST.vdiv, 0.2, 0], az: 0, el: 8, dist: 28 }, lit: 't4', look: {}, scene: 'vdiv',
    fig: "Một virus dạng xoắn, một virus dạng khối 20 mặt và một virus phức tạp",
  },
  {
    kicker: "A2.3 · IB Sinh học HL", title: "Chu trình tan", sub: "xâm nhiễm, sao chép, làm vỡ tế bào",
    body: `
      <p class="lede">Trong chu trình <b>tan</b>, virus xâm nhập một tế bào, dùng nó để tạo virus mới và giết chết nó.</p>
      <table class="data">
        <tr><th>bước</th><th></th></tr>
        ${M.LYTIC_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>Một thể thực khuẩn như lambda hoặc T4 bám vào các thụ thể trên thành tế bào vi khuẩn và tiêm DNA của nó vào; lớp vỏ protein ở lại bên ngoài. Các gene của phage chiếm quyền điều khiển: các enzyme, ribosome, ATP và nucleotide của vật chủ giờ đây tạo ra DNA và protein của phage. Các phage mới được lắp ráp, và một enzyme của phage phân giải thành tế bào từ bên trong. Tế bào vỡ ra (bị ly giải).</p>
      <p>Với T4 ở nhiệt độ cơ thể, chu trình mất khoảng ${M.LYTIC.minutes} phút, và mỗi tế bào giải phóng khoảng ${M.LYTIC.burst} phage mới (hình cho thấy ${M.LYTIC.shown}). Mỗi phage có thể nhiễm vào một tế bào khác, nên sau ba vòng một phage có thể cho:</p>
      <div class="eq">${tex(String.raw`${M.LYTIC.burst}^3 = ${big(M.LYTIC.burst ** 3).replace(/,/g, '{,}')}\ \text{phages}`)}</div>
      <p>trong khoảng ${3 * M.LYTIC.minutes} phút, đó là lý do một phage có thể làm sạch một mẻ nuôi cấy vi khuẩn trong một buổi chiều.</p>
`,
    cam: { target: [ST.lytic, -0.2, 0], az: 0, el: 6, dist: 27 }, lit: 'newphages', look: {}, scene: 'lytic',
    fig: "Chu trình tan của một thể thực khuẩn",
  },
  {
    kicker: "A2.3 · IB Sinh học HL", title: "Chu trình tiềm tan", sub: "ẩn trong nhiễm sắc thể của vật chủ",
    body: `
      <p class="lede">Một số phage, như lambda, có lựa chọn thứ hai: thay vì giết tế bào ngay, chúng trở thành một phần của nó.</p>
      <table class="data">
        <tr><th>bước</th><th></th></tr>
        ${M.LYSO_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>Sau khi được tiêm vào, DNA của phage bị cắt và nối vào nhiễm sắc thể của vật chủ tại một vị trí nhất định. Ở đó nó là một <b>prophage</b>: phần lớn các gene của nó bị tắt bởi một protein ức chế mà nó tạo ra. Mỗi lần vi khuẩn sao chép nhiễm sắc thể và phân chia, prophage cũng được sao chép, nên sau n lần phân chia có 2<sup>n</sup> tế bào mang nó, mà không có một phage mới nào được tạo ra.</p>
      <p>Khi tế bào bị tổn thương, ví dụ bởi tia cực tím, prophage lại bị cắt ra và bước vào chu trình tan: một phage rời bỏ một vật chủ vốn có thể sắp chết.</p>
      <p>Prophage có thể làm thay đổi vật chủ của chúng. Độc tố khiến <i>Vibrio cholerae</i> gây bệnh tả được mã hóa bởi các gene trên một prophage: các chủng không có nó thì vô hại.</p>
`,
    cam: { target: [ST.lyso, 0, 0], az: 0, el: 6, dist: 26 }, lit: 'prophage', look: {}, scene: 'lyso',
    fig: "Chu trình tiềm tan của một thể thực khuẩn",
  },
  {
    kicker: "A2.3 · IB Sinh học HL", title: "Nguồn gốc của virus", sub: "ba giả thuyết",
    body: `
      <p class="lede">Virus không để lại hóa thạch, nên nguồn gốc của chúng được lập luận dựa trên gene và cấu trúc. Có ba ý tưởng chính.</p>
      <ul>
        <li><b>Thoát ra</b> (tiến bộ): các mảnh DNA hoặc RNA của tế bào, như plasmid hay transposon, trở nên có thể di chuyển giữa các tế bào và có thêm lớp vỏ protein.</li>
        <li><b>Giản lược</b> (thoái hóa): virus là hậu duệ của các tế bào nhỏ sống ký sinh bên trong các tế bào khác và mất những gene không còn cần đến. <b>Virus khổng lồ</b> ủng hộ giả thuyết này cho một số nhóm: mimivirus có đường kính khoảng ${M.MIMI.nm} nm kể cả các sợi, lớn hơn một số vi khuẩn, với khoảng ${big(M.MIMI.genes)} gene, gồm cả một số gene cho các bộ phận của bộ máy tạo protein.</li>
        <li><b>Virus có trước</b>: virus là hậu duệ của các phân tử tự sao chép trong thế giới RNA, có trước tế bào.</li>
      </ul>
      <p>Hai sự kiện làm khung cho cuộc tranh luận. Virus dùng cùng mã di truyền với vật chủ và phụ thuộc vào ribosome của vật chủ, điều này gợi ý rằng, như chúng ta biết, chúng tiến hóa cùng lúc hoặc sau tế bào. Và virus đa dạng đến mức hầu như không có gene nào chung cho tất cả, nên có lẽ chúng xuất hiện hơn một lần: các nhóm khác nhau có thể có nguồn gốc khác nhau.</p>
      <p>Điều chúng có chung là <b>hội tụ</b>: cùng một lối sống, là những ký sinh bắt buộc nhỏ bé, đạt được từ những điểm xuất phát khác nhau.</p>
`,
    cam: { target: [ST.vorig + 0.1, 0.1, 0], az: 0, el: 6, dist: 28 }, lit: 'escape', look: {}, scene: 'vorig',
    fig: "Thoát ra, thu gọn và virus có trước",
  },
  {
    kicker: "A2.3 · IB Sinh học HL", title: "Sự tiến hóa nhanh ở virus", sub: "cúm và HIV",
    body: `
      <p class="lede">Virus tiến hóa nhanh hơn mọi thứ khác mà chúng ta biết, vì ba lý do: quần thể khổng lồ, thế hệ rất ngắn và tốc độ đột biến cao, do virus RNA sao chép gene mà không hiệu đính.</p>
      <p><b>HIV.</b> Enzyme phiên mã ngược của nó tạo ra khoảng ${f(M.HIVR.rate * 1e5, 0)} lỗi trên mỗi 100,000 nucleotide được sao chép. Với bộ gene khoảng ${big(M.HIVR.genome)} nucleotide:</p>
      <div class="eq">${tex(String.raw`${big(M.HIVR.genome).replace(/,/g, '{,}')} \times ${f(M.HIVR.rate * 1e5, 0)} \times 10^{-5} \approx ${f(M.HIV_MUT, 2)}\ \text{new mutations per copy}`)}</div>
      <p>Một ca nhiễm không điều trị tạo ra khoảng 10<sup>10</sup> virus mới mỗi ngày, nên khoảng ${big(M.PER_SITE)} trong số chúng mang một thay đổi tại một vị trí bất kỳ. Các thể đột biến kháng thuốc, hoặc thoát khỏi kháng thể của người bệnh, xuất hiện trong vòng vài ngày. Đó là lý do HIV được điều trị bằng phối hợp nhiều thuốc cùng lúc: một virus sẽ cần nhiều đột biến hiếm cùng xảy ra để kháng tất cả.</p>
      <p><b>Cúm.</b> Các đột biến nhỏ ở gene của các protein bề mặt hemagglutinin và neuraminidase làm thay đổi kháng nguyên từng chút một (<b>trôi kháng nguyên</b>), nên các tế bào nhớ từ những lần nhiễm hoặc tiêm vaccine trước nhận ra các chủng mới kém hơn. Hình cho thấy một biến thể mới lan trong một quần thể khi nó thoát khỏi miễn dịch. Vaccine được cập nhật mỗi năm. Đôi khi hai chủng nhiễm vào cùng một tế bào, ví dụ ở lợn, và trao đổi cả mảnh RNA (<b>chuyển kháng nguyên</b>), tạo ra một virus có bề mặt mà hầu như không ai có miễn dịch: nguyên nhân của các đại dịch cúm như năm 1957, 1968 và 2009.</p>
`,
    cam: { target: [ST.drift - 0.4, 0.1, 0], az: 0, el: 4, dist: 30 }, lit: 'newvar', look: {}, scene: 'drift',
    fig: "Một biến thể kháng nguyên mới đang lan rộng",
  },
];

export const PLATES = {
  protocell: { text: "Một tế bào nguyên thủy: màng tự lắp ráp bao quanh các phân tử có thể tự sao chép. Nó lớn lên nhờ hấp thụ acid béo và phân chia.", facts: () => [["cần có màng để phân chia", `×${f(M.AREA_GAIN, 2)}`]] },
  rna: { text: "RNA: lưu thông tin trong trình tự base của nó, và một số RNA xúc tác các phản ứng, kể cả sao chép RNA.", facts: () => [] },
  dial: { text: `Toàn bộ lịch sử của Trái Đất, ${M.EARTH} tỉ năm, vẽ thành một ngày 24 giờ.`, facts: s => [["tỉ năm trước", f(age(s), 2)], ["giờ trên đồng hồ", M.hhmm(M.clockOf(age(s)))]] },
  events: { text: "Các sự kiện trong lịch sử Trái Đất, đặt tại thời điểm của chúng trên mặt đồng hồ.", facts: () => M.EVENTS.filter((_, k) => k !== 2 && k !== 3).map(([n, t]) => [n, M.hhmm(M.clockOf(t))]) },
  life: { text: "Bằng chứng sớm nhất về sự sống: dấu vết hóa học, rồi stromatolite. Cả hai đều rơi vào phần tư đầu tiên của ngày.", facts: () => [[M.EVENTS[2][0], M.hhmm(M.clockOf(M.EVENTS[2][1]))], [M.EVENTS[3][0], M.hhmm(M.clockOf(M.EVENTS[3][1]))]] },
  hand: { text: "Kim đồng hồ: đang quét từ lúc Trái Đất hình thành đến ngày nay.", facts: s => [["tỉ năm trước", f(age(s), 2)], ["giờ trên đồng hồ", M.hhmm(M.clockOf(age(s)))]] },
  boil: { text: "Nước sôi, \"đại dương\": cung cấp hơi nước, và các sản phẩm được cuốn trở lại vào đó.", facts: () => [] },
  sparkflask: { text: "Các chất khí, \"khí quyển\": methane, ammonia, hydrogen và hơi nước, không có oxygen.", facts: () => [] },
  spark: { text: "Tia lửa điện, thay cho sét: năng lượng làm đứt các liên kết để liên kết mới có thể hình thành.", facts: () => [] },
  tubes: { text: "Ống thủy tinh: thiết bị được hàn kín, nên mọi thứ tìm thấy đều đến từ các chất ban đầu.", facts: () => [] },
  condenser: { text: "Bộ ngưng tụ: nước lạnh làm nguội hơi để nó ngưng tụ, giống như mưa.", facts: () => [] },
  trap: { text: "Các sản phẩm: amino acid và các phân tử hữu cơ khác, tích tụ qua các ngày của thí nghiệm.", facts: s => [['day', `${f(M.muDay(s.c), 1)} of ${M.MU.days}`], ["axit amin (phân tích lại năm 2008)", `ít nhất ${M.MU_AMINO}`]] },
  flow: { text: "Tuần hoàn: màu xanh, các chất khí và hơi; màu đỏ, sau các tia lửa, là các phân tử hữu cơ mới.", facts: () => [] },
  template: { text: "Mạch khuôn: một trình tự các base. Mỗi base bắt cặp với một đối tác: A với U, G với C.", facts: () => [['template', M.RNA.seq], ['copy', M.COPY]] },
  newstrand: { text: "Bản sao, được xây dựng từng nucleotide một nhờ bắt cặp bổ sung giữa các base. Nó là mạch bổ sung của khuôn, không phải một bản sao y hệt.", facts: s => [["nucleotide đã thêm", `${M.copied(s.c)} of ${M.RNA.seq.length}`]] },
  ribozyme: { text: "Một ribozyme: một RNA gấp cuộn hoạt động như một enzyme. Ở đây nó nối các nucleotide mới.", facts: () => [] },
  micelle: { text: "Một mixen: một lớp acid béo cuộn thành quả cầu, đầu hướng ra, đuôi giấu bên trong.", facts: () => [] },
  bilayer: { text: "Một túi: một lớp kép acid béo bao quanh nước. Nó tự hình thành trong nước.", facts: () => [] },
  freefa: { text: "Các acid béo tự do: chúng đi vào và rời khỏi màng; túi lớn lên khi có nhiều acid béo gia nhập hơn là rời đi.", facts: () => [] },
  inside: { text: "Bên trong túi: RNA quá lớn để rò ra ngoài, nhưng các nucleotide có thể đi qua màng acid béo thấm được.", facts: () => [] },
  luca: { text: "LUCA: tổ tiên chung cuối cùng của mọi sự sống ngày nay. Không phải sự sống đầu tiên, mà là tổ tiên cuối cùng mà mọi sinh vật chung.", facts: () => [["các họ protein có nguồn gốc từ nó", `${M.LUCA.families}`], ['lived', `${M.LUCA.age[0]}–${M.LUCA.age[1]} tỉ năm trước (ước tính)`]] },
  bacteria: { text: "Vi khuẩn: sinh vật nhân sơ; một trong hai nhánh tách ra từ LUCA.", facts: () => [] },
  archaea: { text: "Vi khuẩn cổ: sinh vật nhân sơ, nhánh còn lại. Sinh vật nhân thực xuất hiện từ bên trong nhóm này.", facts: () => [] },
  eukarya: { text: "Sinh vật nhân thực: từ một tế bào vi khuẩn cổ đã nuốt một vi khuẩn, vi khuẩn đó trở thành ti thể.", facts: () => [] },
  mat: { text: "Thảm vi sinh vật: vi khuẩn lam mọc lên phía ánh sáng và giữ lại trầm tích.", facts: () => [['growth', `khoảng ${M.STROM.mm} mm mỗi năm`]] },
  layers: { text: "Các lớp: mỗi lớp từng là bề mặt, rồi bị chôn vùi và hóa đá.", facts: () => [["1 m mất", `${big(M.YEARS_PER_M)} years`]] },
  sediment: { text: "Các hạt trầm tích lắng xuống thảm dính.", facts: () => [] },
  rock: { text: "Đá cổ hơn nằm bên dưới.", facts: () => [] },
  capsid: { text: "Capsid: lớp vỏ gồm nhiều tiểu đơn vị protein giống hệt nhau (capsomere), thường sắp xếp theo dạng khối 20 mặt.", facts: () => [] },
  genome: { text: "Bộ gene: DNA hoặc RNA, không bao giờ cả hai, với từ vài đến vài trăm gene.", facts: () => [] },
  envelope: { text: "Vỏ ngoài: màng lấy từ vật chủ khi virus rời đi, có các protein của virus trong đó.", facts: () => [] },
  spikes: { text: "Protein gai: các glycoprotein bám vào thụ thể trên tế bào vật chủ. Chúng là các kháng nguyên mà kháng thể nhắm tới.", facts: () => [] },
  scalebar: { text: "Thang kích thước: phần lớn virus có đường kính 20–300 nm, thấp hơn nhiều so với độ phân giải của kính hiển vi quang học.", facts: () => M.SIZES.slice(0, 3).map(([n, d]) => [n, `${d} nm`]) },
  tmv: { text: "Virus khảm thuốc lá: một thanh các capsomere xoắn quanh RNA sợi đơn. Nó nhiễm vào thực vật.", facts: () => [['length', "300 nm"]] },
  adeno: { text: "Adenovirus: capsid dạng khối 20 mặt với các sợi ở các đỉnh; DNA sợi kép. Nó gây cảm lạnh.", facts: () => [['size', "90 nm"]] },
  t4: { text: "Phage T4: một đầu chứa DNA trên một cái đuôi tiêm nó vào E. coli. Không có vỏ ngoài.", facts: () => [['size', "200 nm kể cả đuôi"]] },
  host: { text: "Vi khuẩn vật chủ: nhiễm sắc thể của nó bị phân giải và bộ máy của nó tạo ra các bộ phận của phage.", facts: s => [['now', M.lyticStep(s.c)]] },
  phage: { text: "Phage xâm nhiễm: nó bám vào thành tế bào và tiêm DNA vào; lớp vỏ của nó ở lại bên ngoài.", facts: s => [['now', M.lyticStep(s.c)]] },
  phagedna: { text: "DNA của phage, được các enzyme của vật chủ sao chép nhiều lần.", facts: s => [['now', M.lyticStep(s.c)]] },
  newphages: { text: "Các phage mới, được lắp ráp bên trong tế bào và giải phóng khi nó vỡ ra.", facts: s => [['now', M.lyticStep(s.c)], ["trên mỗi tế bào", `about ${M.LYTIC.burst}`], ['cycle', `khoảng ${M.LYTIC.minutes} phút`]] },
  lcell: { text: "Vi khuẩn vật chủ: nó lớn lên và phân chia bình thường, mang theo prophage.", facts: s => [['now', M.lysoStep(s.c)]] },
  prophage: { text: "Prophage: DNA của phage được gắn vào nhiễm sắc thể vật chủ, được sao chép mỗi khi tế bào phân chia.", facts: s => [['now', M.lysoStep(s.c)]] },
  lphage: { text: "Phage: nó tiêm DNA của mình, DNA này nối vào nhiễm sắc thể thay vì chiếm quyền điều khiển tế bào.", facts: () => [] },
  escape: { text: "Thoát ra: một mảnh vật chất di truyền của tế bào rời khỏi nó và có thêm lớp vỏ protein.", facts: () => [] },
  giant: { text: "Một virus khổng lồ: lớn như một vi khuẩn nhỏ, có gene cho một phần bộ máy tạo protein. Bằng chứng cho giả thuyết giản lược.", facts: () => [['size', `khoảng ${M.MIMI.nm} nm`], ['genes', `about ${big(M.MIMI.genes)}`]] },
  smallbact: { text: "Mycoplasma, một trong những vi khuẩn nhỏ nhất, vẽ theo tỉ lệ bên cạnh virus khổng lồ.", facts: () => [['size', "khoảng 300 nm"]] },
  rnafirst: { text: "Virus có trước: các RNA tự sao chép có từ trước tế bào, về sau trở thành ký sinh của chúng.", facts: () => [] },
  oldvar: { text: "Các hạt virus có kháng nguyên bề mặt cũ: tế bào nhớ của con người nhận ra chúng, nên chúng lây lan ít hơn.", facts: s => [['share', f(1 - M.share(M.driftGen(s.c)))]] },
  newvar: { text: "Các hạt virus có kháng nguyên mới, nhờ một vài đột biến: chúng thoát khỏi miễn dịch hiện có và lây lan.", facts: s => [['generation', f(M.driftGen(s.c), 1)], ['share', f(M.share(M.driftGen(s.c)))]] },
  sharecurve: { text: "Tỉ lệ quần thể mang biến thể mới, theo thế hệ (minh họa).", facts: s => [['generation', f(M.driftGen(s.c), 1)], ['share', f(M.share(M.driftGen(s.c)))]] },
};
export const PRACTICE = {};   // the paid questions are in problems/cellorigins.mjs
