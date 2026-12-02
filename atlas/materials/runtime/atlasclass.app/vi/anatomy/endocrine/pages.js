// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const gl = k => M.GLANDS.find(q => q.key === k);
const zn = k => M.ZONES.find(z => z.key === k);
const glandNow = s => M.GLANDS[M.cycle(s, 'glands', M.GLANDS.length).k];
const zoneNow = s => M.ZONES[M.cycle(s, 'adrenal', M.ZONES.length).k];

export const PAGES = [
  {
    kicker: "Chương 5", title: "Hormone và sinh sản", sub: "các tuyến nội tiết, cách hormone tác dụng và được điều hòa, và chu kì sinh sản",
    body: `
      <p class="lede">Hệ nội tiết là hệ điều khiển chậm và kéo dài của cơ thể. Các tuyến của nó giải phóng <b>hormone</b> vào máu, máu mang chúng đi khắp nơi; chỉ những tế bào có <b>thụ thể</b> phù hợp mới đáp ứng.</p>
      <p>So với hệ thần kinh, nó tác dụng chậm hơn (từ vài giây đến vài ngày, không phải mili giây) nhưng hiệu quả kéo dài hơn: tăng trưởng, chuyển hóa, cân bằng nước và muối, đáp ứng căng thẳng và sinh sản. Hai hệ làm việc cùng nhau, và <b>vùng dưới đồi</b> là nơi chúng gặp nhau.</p>
      ${tbl(['gland', "các hormone chính", 'does'], M.GLANDS.map(q => [q.name, q.makes, q.does]))}
      <p>Hình lần lượt tô sáng từng tuyến. Một số cơ quan thường không được gọi là tuyến cũng tạo hormone: tim, thận, dạ dày và mô mỡ là một số ví dụ.</p>`,
    cam: { target: [ST.glands, 6.2, 0], az: -12, el: 6, dist: 30 }, lit: 'thyroidE', look: {}, scene: 'glands',
    fig: "Các tuyến nội tiết",
  },
  {
    kicker: '5.1', title: "Cách hormone tác dụng", sub: "thụ thể, chất truyền tin thứ hai và steroid",
    body: `
      <p class="lede">Một hormone không làm gì cho đến khi nó gắn vào thụ thể. Thụ thể đó ở đâu phụ thuộc vào việc hormone tan trong nước hay trong chất béo.</p>
      <ul>
        <li><b>Hormone tan trong nước</b> (peptide và protein như insulin, và các hormone amine như epinephrine) không đi qua được màng tế bào. Chúng gắn vào <b>thụ thể trên bề mặt tế bào</b>, kích hoạt một <b>chất truyền tin thứ hai</b> bên trong, thường là <b>AMP vòng (cAMP)</b>. Chất truyền tin thứ hai hoạt hóa các enzyme, và tín hiệu được khuếch đại: một phân tử hormone có thể làm thay đổi hàng nghìn phản ứng.</li>
        <li><b>Hormone tan trong lipid</b> (steroid tạo từ cholesterol, như cortisol, estrogen và testosterone, và hormone tuyến giáp) đi thẳng qua màng và gắn vào <b>thụ thể bên trong tế bào</b>. Cặp hormone–thụ thể tác động lên DNA và thay đổi những gene được đọc, nên các tác dụng này bắt đầu chậm hơn nhưng kéo dài hơn.</li>
      </ul>
      <p>Hình cho thấy cả hai: một peptide gắn vào thụ thể bề mặt và cAMP lan ra bên trong (bên trái); một steroid đi vào và gắn với thụ thể của nó gần nhân (bên phải).</p>
      <p>Đáp ứng của tế bào cũng phụ thuộc vào số thụ thể nó có: khi nồng độ hormone cao liên tục, tế bào có thể tạo ít thụ thể hơn (<b>điều hòa giảm</b>); khi nồng độ thấp, tạo nhiều hơn (<b>điều hòa tăng</b>).</p>`,
    cam: { target: [ST.receptors, 5.4, 0], az: -8, el: 6, dist: 40 }, lit: 'surfaceR', look: {}, scene: 'receptors',
    fig: "Hai con đường đi vào",
  },
  {
    kicker: '5.2', title: "Vùng dưới đồi và tuyến yên", sub: "mắt xích chủ chốt giữa não và các tuyến",
    body: `
      <p class="lede">Tuyến yên, to bằng hạt đậu, treo vào vùng dưới đồi bằng một cuống. Nó có hai phần hoạt động hoàn toàn khác nhau.</p>
      <p><b>Tuyến yên trước</b> là mô tuyến. Vùng dưới đồi gửi cho nó các hormone <b>giải phóng</b> và <b>ức chế</b> qua một mạng mạch máu ngắn, gọi là <b>hệ cửa</b>, và để đáp ứng, nó tạo và giải phóng hormone của chính mình:</p>
      ${tbl(['hormone', 'target', 'effect'], M.ANTERIOR)}
      <p><b>Tuyến yên sau</b> là mô thần kinh và không tạo hormone. Các neuron ở vùng dưới đồi tạo hai hormone, gửi chúng xuống sợi trục, và tuyến yên sau dự trữ và giải phóng chúng:</p>
      ${tbl(['hormone', 'target', 'effect'], M.POSTERIOR)}
      <p>Hình luân phiên hai con đường: máu (đỏ) đến thùy trước, sợi trục (xanh) đến thùy sau.</p>`,
    cam: { target: [ST.pituitary, 5.0, 0], az: -10, el: 6, dist: 34 }, lit: 'anterior', look: {}, scene: 'pituitary',
    fig: "Hai thùy, hai con đường",
  },
  {
    kicker: '5.3', title: "Điều hòa ngược âm tính: tuyến giáp", sub: "nồng độ hormone được giữ trong khoảng bình thường như thế nào",
    body: `
      <p class="lede">Hầu hết hormone được điều khiển bằng <b>điều hòa ngược âm tính</b>: chính tác dụng của hormone làm ngừng sự giải phóng nó. Tuyến giáp là ví dụ chuẩn.</p>
      <ol>
        <li>Vùng dưới đồi giải phóng <b>TRH</b> (hormone giải phóng thyrotropin).</li>
        <li>TRH làm tuyến yên trước giải phóng <b>TSH</b> (hormone kích thích tuyến giáp).</li>
        <li>TSH làm tuyến giáp giải phóng <b>T₄ và T₃</b>, được tạo từ amino acid tyrosine và iodine. T₄ được tạo ra nhiều hơn hẳn, nhưng T₃ mạnh hơn; tế bào chuyển T₄ thành T₃.</li>
        <li>T₃ và T₄ làm tăng tốc độ chuyển hóa của hầu như mọi tế bào, và cũng điều hòa ngược lên vùng dưới đồi và tuyến yên để <b>làm chậm sự giải phóng TRH và TSH</b>.</li>
      </ol>
      <p>Khi nồng độ thấp, điều hòa ngược yếu, nên nhiều TRH và TSH hơn được tiết ra và nồng độ tăng; khi nồng độ cao, điều hòa ngược mạnh và sự giải phóng giảm. Hình chạy vòng điều hòa đó.</p>
      <p>Quá ít iodine trong chế độ ăn nghĩa là quá ít hormone tuyến giáp, nên điều hòa ngược yếu và TSH vẫn cao, thúc tuyến to ra: <b>bướu cổ</b>. Đó là lí do muối ăn được bổ sung iodine.</p>`,
    cam: { target: [ST.thyroid, 5.2, 0], az: -8, el: 6, dist: 38 }, lit: 'feedbackT', look: {}, scene: 'thyroid',
    fig: "Vòng điều hòa giữ cho nó ổn định",
  },
  {
    kicker: '5.4', title: "Glucose máu: insulin và glucagon", sub: "hai hormone từ tụy, tác dụng theo hai hướng ngược nhau",
    body: `
      <p class="lede">Tụy vừa là một tuyến tiêu hóa vừa là một tuyến nội tiết. Các <b>tiểu đảo tụy</b> giữ glucose máu lúc đói trong một khoảng hẹp, khoảng ${M.GLU.normal[0]}–${M.GLU.normal[1]} mg/dL.</p>
      <ul>
        <li>Sau bữa ăn glucose tăng; các <b>tế bào beta</b> tiết <b>insulin</b>. Insulin cho phép tế bào cơ và tế bào mỡ hấp thụ glucose, và gan dự trữ nó dưới dạng <b>glycogen</b>. Glucose giảm.</li>
        <li>Giữa các bữa ăn glucose giảm; các <b>tế bào alpha</b> tiết <b>glucagon</b>. Gan phân giải glycogen và tạo glucose mới, giải phóng vào máu. Glucose tăng.</li>
      </ul>
      <p>Hình vẽ một đoạn của một ngày minh họa: một bữa ăn lúc nửa giờ, sự tăng glucose và đáp ứng insulin, rồi vài giờ sau glucose giảm và được glucagon đáp lại.</p>
      <p>Ở <b>bệnh đái tháo đường</b>, điều này bị hỏng: ở <b>típ 1</b>, hệ miễn dịch phá hủy các tế bào beta, nên không có insulin; ở <b>típ 2</b>, phổ biến hơn, tế bào đáp ứng kém với insulin. Glucose luôn cao (tăng đường huyết); mức lúc đói từ ${M.GLU.diabetes} mg/dL trở lên, qua hai lần xét nghiệm, là ngưỡng chẩn đoán thường dùng (Hiệp hội Đái tháo đường Hoa Kỳ).</p>`,
    cam: { target: [ST.glucose, 4.4, 0], az: -6, el: 4, dist: 46 }, lit: 'glucoseG', look: {}, scene: 'glucose',
    fig: "Sau bữa ăn",
  },
  {
    kicker: '5.5', title: "Tuyến thượng thận và căng thẳng", sub: "vỏ và tủy",
    body: `
      <p class="lede">Mỗi tuyến thượng thận, nằm trên đỉnh một quả thận, thực ra là hai tuyến trong một: <b>vỏ</b> bên ngoài tạo hormone steroid và <b>tủy</b> bên trong hoạt động như một phần của hệ thần kinh giao cảm.</p>
      ${tbl(['layer', 'makes', 'effect'], M.ZONES.map(z => [z.name, z.makes, z.does]))}
      <p>Đáp ứng căng thẳng có hai tốc độ:</p>
      <ul>
        <li><b>Nhanh:</b> thần kinh giao cảm kích thích tủy, tủy giải phóng <b>epinephrine</b> và <b>norepinephrine</b> (khoảng 4 so với 1) trong vài giây: nhịp tim, huyết áp và glucose máu tăng.</li>
        <li><b>Chậm:</b> vùng dưới đồi giải phóng CRH, tuyến yên giải phóng ACTH, và vỏ thượng thận tiết <b>cortisol</b>, trong vài giờ làm tăng glucose máu (từ protein và chất béo) và ức chế viêm cũng như hệ miễn dịch. Cortisol cao kéo dài có cái giá của nó: teo cơ, vết thương lâu lành, dễ nhiễm trùng hơn.</li>
      </ul>
      <p>Hình cắt tuyến ra và lần lượt tô sáng từng lớp, từ ngoài vào trong.</p>`,
    cam: { target: [ST.adrenal + 1, 4.6, 0], az: -6, el: 8, dist: 34 }, lit: 'fasc', look: {}, scene: 'adrenal',
    fig: "Tuyến thượng thận, từ ngoài vào trong",
  },
  {
    kicker: '5.6', title: "Chu kì buồng trứng và chu kì tử cung", sub: "FSH, LH, estrogen và progesterone trong khoảng 28 ngày",
    body: `
      <p class="lede">Hệ sinh sản tạo ra <b>giao tử</b>, tức trứng và tinh trùng, mỗi loại có ${M.CHROMO.gamete} nhiễm sắc thể, bằng giảm phân. Ở nam, tinh hoàn tạo tinh trùng liên tục từ tuổi dậy thì, dưới tác dụng của FSH và testosterone (được tiết ra để đáp ứng LH). Ở nữ, trứng trưởng thành theo chu kì hằng tháng, mà hình vẽ trong ${M.DAYS} ngày điển hình (các hình dạng mang tính minh họa).</p>
      <ul>
        <li><b>Ngày 1–${M.MENSES}, hành kinh:</b> lớp niêm mạc tử cung (nội mạc tử cung) bong ra.</li>
        <li><b>Pha nang trứng:</b> FSH làm một nang trứng ở buồng trứng lớn lên; nang trứng tạo <b>estrogen</b>, xây lại lớp niêm mạc.</li>
        <li><b>Rụng trứng, khoảng ngày ${M.OVULATE}:</b> estrogen cao chuyển tuyến yên từ điều hòa ngược âm tính sang dương tính, và một <b>đỉnh LH</b> làm nang trứng giải phóng trứng.</li>
        <li><b>Pha hoàng thể:</b> nang trứng rỗng trở thành <b>hoàng thể</b>, tạo <b>progesterone</b> (và estrogen) để giữ lớp niêm mạc sẵn sàng. Nếu không có thai, nó thoái hóa sau khoảng hai tuần; progesterone giảm và hành kinh lại bắt đầu.</li>
      </ul>
      <p>Độ dài chu kì khác nhau giữa người này và người khác; pha hoàng thể là phần ổn định hơn, nên rụng trứng xảy ra khoảng 14 ngày <i>trước</i> kì kinh tiếp theo.</p>`,
    cam: { target: [ST.cycle, 5.0, 0], az: -6, el: 4, dist: 38 }, lit: 'lhC', look: {}, scene: 'cycle',
    fig: "Một vòng lặp",
  },
  {
    kicker: '5.7', title: "Thụ tinh và mang thai", sub: "hợp tử, phân cắt, làm tổ và hCG",
    body: `
      <p class="lede">Thụ tinh thường xảy ra ở vòi tử cung. Trong nhiều tinh trùng đến được trứng, chỉ một tinh trùng hợp nhất với nó, và lớp vỏ của trứng sau đó chặn các tinh trùng còn lại.</p>
      <p>Tế bào hợp nhất, <b>hợp tử</b>, có ${M.CHROMO.gamete} + ${M.CHROMO.gamete} = ${M.CHROMO.zygote} nhiễm sắc thể. Nó phân chia bằng nguyên phân mà không lớn lên (<b>phân cắt</b>): 2 tế bào, 4, 8, rồi một khối đặc, <b>phôi dâu</b>, rồi một <b>phôi nang</b> rỗng làm tổ trong niêm mạc tử cung khoảng một tuần sau thụ tinh. Hình chạy những bước đầu tiên.</p>
      <p>Lớp ngoài của phôi nang đang làm tổ giải phóng <b>hormone gonadotropin màng đệm ở người (hCG)</b>, giữ cho hoàng thể còn sống và tiếp tục tạo progesterone, nên lớp niêm mạc không bong ra. Que thử thai phát hiện hCG. Sau đó nhau thai đảm nhận việc tạo progesterone và estrogen.</p>
      <p>Một thai kì đủ tháng kéo dài khoảng ${M.WEEKS} tuần từ lúc thụ tinh (khoảng 40 tuần tính từ kì kinh cuối). Chuyển dạ là một ví dụ về điều hòa ngược dương tính: sự căng giãn cổ tử cung làm tiết <b>oxytocin</b>, làm các cơn co mạnh hơn, lại làm cổ tử cung căng giãn thêm.</p>`,
    cam: { target: [ST.fert, 5.0, 0], az: -8, el: 6, dist: 32 }, lit: 'zygoteF', look: {}, scene: 'fert',
    fig: "Những lần phân chia đầu tiên",
  },
];

const gland = k => ({ text: `${gl(k).name}: ${gl(k).makes}; ${gl(k).does}.`, facts: s => [["đang được tô sáng", glandNow(s).name]] });
const zone = k => ({ text: `${zn(k).name}: ${zn(k).makes}. ${zn(k).does}.`, facts: s => [["đang được tô sáng", zoneNow(s).name]] });
export const PLATES = {
  bodyE: { text: "Cơ thể, vẽ trong suốt, để thấy các tuyến nội tiết.", facts: () => [["các tuyến được hiển thị", `${M.GLANDS.length}`]] },
  hypothalamusE: gland('hypothalamusE'), pituitaryE: gland('pituitaryE'), pineal: gland('pineal'), thyroidE: gland('thyroidE'), parathyroid: gland('parathyroid'),
  thymus: gland('thymus'), adrenalE: gland('adrenalE'), pancreasE: gland('pancreasE'), gonads: gland('gonads'),
  cellsR: { text: "Hai tế bào đích. Một hormone chỉ tác động lên những tế bào có thụ thể của nó.", facts: () => [['receptor', "đặc hiệu cho một hormone"]] },
  surfaceR: { text: "Một thụ thể ở màng tế bào, dành cho các hormone không đi qua được màng.", facts: () => [['hormones', "peptide, protein, epinephrine"]] },
  innerR: { text: "Một thụ thể bên trong tế bào, dành cho các hormone khuếch tán qua màng.", facts: () => [['hormones', "steroid, hormone tuyến giáp"], ["tác động lên", "biểu hiện gene"]] },
  hormoneR: { text: "Một hormone peptide (trái) và một hormone steroid (phải).", facts: s => [['now', M.recStep(M.U(s, 'receptors'))]] },
  cAMP: { text: "AMP vòng, chất truyền tin thứ hai phổ biến nhất: nó chuyển tiếp và khuếch đại tín hiệu bên trong tế bào.", facts: () => [["làm từ", 'ATP']] },
  hypo: { text: "Vùng dưới đồi và cuống (phễu tuyến yên) giữ tuyến yên.", facts: () => [['makes', "các hormone giải phóng; ADH và oxytocin"]] },
  anterior: { text: "Tuyến yên trước: mô tuyến, được điều khiển bởi các hormone đến trong máu cửa.", facts: () => M.ANTERIOR.map(a => [a[0], a[1]]) },
  posterior: { text: "Tuyến yên sau: mô thần kinh dự trữ và giải phóng hai hormone của vùng dưới đồi.", facts: () => M.POSTERIOR.map(a => [a[0], a[1]]) },
  pitH: { text: "Các hormone đang di chuyển: hormone giải phóng đến thùy trước, ADH và oxytocin đi xuống theo sợi trục đến thùy sau.", facts: s => [["tuyến hiện tại", M.cycle(s, 'pituitary', 2).k ? "sợi trục (thùy sau)" : "máu cửa (thùy trước)"]] },
  axisT: { text: "Trục tuyến giáp, từ trên xuống dưới.", facts: () => M.AXIS.slice(0, 3).map((a, i) => [a, `releases ${M.AXIS_H[i]}`]) },
  thyroidT: { text: "Tuyến giáp: hai thùy nối bằng một eo, nằm trước khí quản.", facts: () => [['needs', 'iodine'], ["mạnh hơn", 'T₃']] },
  downT: { text: "Mỗi hormone kích hoạt tuyến kế tiếp bên dưới.", facts: s => [["đang giải phóng", M.driveAt(M.U(s, 'thyroid')) > 0.5 ? 'high' : 'low']] },
  feedbackT: { text: "Điều hòa ngược âm tính: hormone tuyến giáp làm chậm sự giải phóng TRH và TSH.", facts: s => [["mức hiện tại", M.levelAt(M.U(s, 'thyroid')) > 0.5 ? "cao: điều hòa ngược mạnh" : "thấp: điều hòa ngược yếu"]] },
  levelT: { text: "Nồng độ hormone tuyến giáp trong máu (tương đối).", facts: s => [['now', `${Math.round(100 * M.levelAt(M.U(s, 'thyroid')))}% của thang đo`]] },
  glucoseG: { text: "Glucose máu trong năm giờ có một bữa ăn (minh họa).", facts: s => { const t = M.tGlu(M.U(s, 'glucose')); return [['now', `${Math.round(M.gluAt(t))} mg/dL`], ['hour', t.toFixed(1)]]; } },
  normalG: { text: "Khoảng bình thường lúc đói.", facts: () => [['range', `${M.GLU.normal[0]}–${M.GLU.normal[1]} mg/dL`], ["đái tháo đường (lúc đói)", `${M.GLU.diabetes} mg/dL trở lên`]] },
  islets: { text: "Một tiểu đảo tụy, với hai hormone nó tiết ra được vẽ thành các thanh.", facts: () => [["tế bào beta", 'insulin'], ["tế bào alpha", 'glucagon']] },
  insulin: { text: "Insulin: được tiết ra khi glucose cao; làm giảm glucose.", facts: () => [['from', "tế bào beta"], ['liver', "dự trữ glycogen"]] },
  glucagon: { text: "Glucagon: được tiết ra khi glucose thấp; làm tăng glucose.", facts: () => [['from', "tế bào alpha"], ['liver', "phân giải glycogen"]] },
  kidneyA: { text: "Quả thận, với tuyến thượng thận nằm trên đỉnh.", facts: () => [["thượng thận còn gọi là", "tuyến trên thận"]] },
  glom: zone('glom'), fasc: zone('fasc'), retic: zone('retic'), medulla: zone('medulla'),
  hormonesC: { text: "Nồng độ hormone trong chu kì 28 ngày (hình dạng minh họa): FSH, estrogen, vạch đánh dấu hôm nay.", facts: s => [['day', `${Math.min(Math.floor(M.dayAt(M.U(s, 'cycle'))) + 1, M.DAYS)}`]] },
  lhC: { text: "LH: đỉnh của nó, do estrogen cao gây ra, kích hoạt rụng trứng.", facts: () => [['ovulation', `khoảng ngày ${M.OVULATE}`]] },
  progC: { text: "Progesterone, từ hoàng thể sau khi rụng trứng.", facts: () => [['keeps', "lớp niêm mạc sẵn sàng cho làm tổ"]] },
  ovaryC: { text: "Buồng trứng: một nang trứng lớn lên, rụng trứng, và trở thành hoàng thể.", facts: s => [['now', M.phase(M.dayAt(M.U(s, 'cycle')))]] },
  liningC: { text: "Lớp niêm mạc tử cung: bong ra, được xây lại, được duy trì.", facts: s => [['now', M.phase(M.dayAt(M.U(s, 'cycle')))]] },
  eggF: { text: "Trứng (noãn bào thứ cấp), bên trong lớp vỏ của nó.", facts: () => [['chromosomes', `${M.CHROMO.gamete}`]] },
  spermF: { text: "Tinh trùng đến gần trứng.", facts: () => [["nhiễm sắc thể mỗi loại", `${M.CHROMO.gamete}`]] },
  zygoteF: { text: "Hợp tử và những lần phân chia đầu tiên (phân cắt).", facts: s => [['now', M.FERT[M.fertAt(M.U(s, 'fert'))]], ['chromosomes', `${M.CHROMO.zygote}`]] },
};
