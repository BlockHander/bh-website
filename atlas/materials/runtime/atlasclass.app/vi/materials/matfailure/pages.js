// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const r0 = x => f(x, 0);
const S = M.SCH, G = M.GRIF, K = M.KX, CH = M.CHARPY, FT = M.FAT;
const hp100 = M.hallPetch(M.HP_D[0]), hp10 = M.hallPetch(M.HP_D[1]);
const steelKnee = M.lifeAt(M.SN.steel.limit, 'steel');

export const PAGES = [
  {
    kicker: "Chương 4", title: "Gia cường và phá hủy", sub: "trượt, đứt gãy, mỏi và từ biến",
    body: `
      <p class="lede">Một vết nứt dài một milimét có thể làm sập một tấm được thiết kế chịu tải lớn gấp nhiều lần tải đang đặt lên nó. Vì sao?</p>
      <p>Các đường lực chạy xuyên qua tấm chịu tải như nước chảy trong lòng kênh. Vết nứt là một khoảng trống mà chúng không thể băng qua, nên chúng dồn lại quanh hai đầu vết nứt (màu đỏ), và ứng suất ở đó tăng vọt, cao hơn nhiều so với ứng suất mà cả tấm phải chịu. Hình kéo một tấm có một vết nứt sắc.</p>
      <p>Chương này có hai nửa. Nửa đầu nói về cách kim loại biến dạng dẻo bằng sự trượt, và những cách kĩ sư làm cho sự trượt khó hơn: hạt nhỏ hơn, tạo hợp kim, gia công nguội, và cách nhiệt xóa tác dụng của gia công nguội. Nửa sau nói về cách vật liệu bị phá hủy: đứt gãy và ứng suất tại vết nứt, độ bền dai đứt gãy, thử va đập và sự chuyển tiếp từ dẻo sang giòn, mỏi dưới tải lặp lại, và từ biến ở nhiệt độ cao.</p>`,
    cam: { target: [SC.crack, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'flow', look: {}, scene: 'crack',
    fig: "Các đường lực quanh một vết nứt",
  },
  {
    kicker: '4.1', title: "Hệ trượt", sub: "các mặt phẳng và phương mà lệch mạng chuyển động theo",
    body: `
      <p class="lede">Kim loại biến dạng dẻo bằng <b>sự trượt</b>: cả các mặt phẳng nguyên tử dịch chuyển trên nhau, từng lệch mạng một (Chương 2). Hình kéo một đơn tinh thể và các lát của nó trượt dọc theo một mặt phẳng nghiêng.</p>
      <p>Sự trượt không xảy ra trên một mặt phẳng bất kì. Nó ưu tiên các mặt phẳng xếp chặt nhất, và trong đó là các phương xếp chặt nhất, nơi nguyên tử chỉ cần dịch một bước ngắn nhất. Một mặt phẳng cùng với một phương nằm trong nó là một <b>hệ trượt</b>.</p>
      <table class="data"><tr><th>cấu trúc</th><th>ví dụ</th><th>mặt phẳng</th><th>phương</th><th>số hệ</th></tr>
        ${M.SLIP.map(([s, ex, p, d, n]) => `<tr><td>${s}</td><td>${ex}</td><td>${p}</td><td>${d}</td><td>${n}</td></tr>`).join('')}</table>
      <p>Kim loại FCC và BCC có từ 12 hệ trượt trở lên (BCC còn trượt trên cả những mặt phẳng khác), nên một hạt ở gần như mọi hướng đều có sẵn một hệ để trượt: chúng thường có tính dẻo. Kim loại HCP chỉ dễ trượt trên mặt đáy, với 3 hệ, và có xu hướng giòn hơn.</p>`,
    cam: { target: [SC.slip, 0, 0], az: 18, el: 10, dist: 30 }, lit: 'slipband', look: {}, scene: 'slip',
    fig: "Một đơn tinh thể đang trượt",
  },
  {
    kicker: '4.2', title: "Ứng suất cắt phân giải", sub: "chỉ phần tải dọc theo hệ trượt mới đẩy được",
    body: `
      <p class="lede">Lệch mạng chuyển động dưới tác dụng của ứng suất cắt, nhưng thử kéo lại kéo thẳng dọc theo thanh. Phần lực kéo đó tác dụng như ứng suất cắt lên một hệ trượt là <b>ứng suất cắt phân giải</b>:</p>
      <div class="eq">${tex(String.raw`\tau_R = \sigma\cos\varphi\cos\lambda`)}</div>
      <p>φ là góc giữa tải và pháp tuyến của mặt phẳng trượt (màu đỏ), λ là góc giữa tải và phương trượt (màu xanh). Tích cos φ cos λ là <b>hệ số Schmid</b>; giá trị lớn nhất có thể có của nó là ${f(M.SCHMID_MAX, 1)}, tại φ = λ = 45°. Sự trượt bắt đầu khi τ<sub><i>R</i></sub> trên một hệ nào đó đạt tới <b>ứng suất cắt phân giải tới hạn</b> τ<sub>crss</sub>, một tính chất của kim loại.</p>
      <p><b>Ví dụ.</b> Một tinh thể sắt BCC bị kéo dọc theo [010] với σ = ${S.sigma} MPa. Sự trượt xảy ra trên mặt phẳng (110) theo phương [1̄11], và τ<sub>crss</sub> = ${S.crss} MPa.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\cos\varphi &= \frac{(0,1,0)\cdot(1,1,0)}{1\cdot\sqrt2} = ${f(M.COS_PHI, 3)}\quad(\varphi = ${r0(M.PHI)}^\circ)\\ \cos\lambda &= \frac{(0,1,0)\cdot(-1,1,1)}{1\cdot\sqrt3} = ${f(M.COS_LAM, 3)}\quad(\lambda = ${f(M.LAM, 1)}^\circ)\\ \tau_R &= (${S.sigma})(${f(M.COS_PHI, 3)})(${f(M.COS_LAM, 3)}) = ${f(M.TAU_R, 1)}\ \text{MPa}\end{aligned}`)}</div>
      <p>Giá trị đó nhỏ hơn τ<sub>crss</sub>, nên tải này chưa làm tinh thể trượt. Sự trượt bắt đầu khi σ đạt τ<sub>crss</sub>/(cos φ cos λ) = ${f(M.SIGMA_Y, 1)} MPa, tức giới hạn chảy của tinh thể này.</p>`,
    cam: { target: [SC.slip + 0.6, 0.4, 0], az: 0, el: 6, dist: 27 }, lit: 'angles', look: { angles: 1 }, scene: 'slip',
    fig: "Các góc Schmid φ và λ",
  },
  {
    kicker: '4.3', title: "Tăng bền nhờ kích thước hạt", sub: "biên hạt chặn lệch mạng",
    body: `
      <p class="lede">Quy tắc của kĩ sư để làm kim loại bền hơn: làm cho lệch mạng khó chuyển động hơn. Cách đầu tiên là dùng hạt nhỏ hơn.</p>
      <p>Một lệch mạng đến biên hạt gặp một tinh thể xoay theo hướng khác: mặt phẳng trượt của nó không tiếp tục sang bên kia. Các lệch mạng chồng chất lại ở biên, và trong mỗi đơn vị thể tích có càng nhiều biên thì ứng suất cần để duy trì dòng chảy dẻo càng cao. Nhiều kim loại tuân theo <b>phương trình Hall–Petch</b>:</p>
      <div class="eq">${tex(String.raw`\sigma_y = \sigma_0 + k_y\,d^{-1/2}`)}</div>
      <p><i>d</i> là đường kính hạt trung bình, còn σ<sub>0</sub>, <i>k<sub>y</sub></i> là các hằng số của kim loại. Với một loại đồng thau giả định có σ<sub>0</sub> = ${M.HP.s0} MPa và <i>k<sub>y</sub></i> = ${M.HP.ky} MPa·m<sup>½</sup>, việc làm mịn hạt từ ${M.HP_D[0] * 1e6} µm xuống ${M.HP_D[1] * 1e6} µm nâng giới hạn chảy từ ${r0(hp100)} lên ${r0(hp10)} MPa (các điểm xanh).</p>
      <p>Khác với hầu hết các phương pháp tăng bền khác, làm mịn hạt thường còn cải thiện cả độ dai. Người ta làm việc này bằng cách kiểm soát tốc độ đông đặc và bằng biến dạng dẻo rồi xử lí nhiệt (4.5).</p>`,
    cam: { target: [SC.hp, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'hpline', look: {}, scene: 'hp',
    fig: "Giới hạn chảy theo kích thước hạt",
  },
  {
    kicker: '4.4', title: "Tăng bền dung dịch rắn và biến cứng", sub: "tạo hợp kim và gia công nguội",
    body: `
      <p class="lede">Hai cách nữa để chặn lệch mạng: đặt các nguyên tử lạ vào đường đi của chúng, hoặc làm kim loại đầy lệch mạng đến mức chúng cản nhau.</p>
      <p><b>Tăng bền dung dịch rắn.</b> Một nguyên tử chất tan có kích thước khác làm mạng tinh thể quanh nó bị biến dạng (Chương 2). Trường biến dạng của lệch mạng kết hợp với trường biến dạng của chất tan làm giảm năng lượng, nên các nguyên tử chất tan tụ lại ở lệch mạng và ghim chúng lại. Kim loại nguyên chất hầu như luôn mềm hơn hợp kim của chúng: thêm niken vào đồng làm tăng cả giới hạn chảy lẫn giới hạn bền kéo.</p>
      <p><b>Biến cứng</b> (gia công nguội) là sự tăng bền mà thử kéo đã cho thấy: biến dạng dẻo ở nhiệt độ thấp hơn nhiều so với nhiệt độ nóng chảy. Biến dạng làm lệch mạng nhân lên, từ khoảng 10<sup>${Math.log10(M.RHO.annealed)}</sup> mm đường lệch trên mỗi mm<sup>3</sup> trong kim loại đã ủ đến khoảng 10<sup>${Math.log10(M.RHO.worked)}</sup> trong kim loại bị gia công mạnh, và chúng rối vào nhau (màu đỏ, sau các trục cán). Mức độ gia công nguội được đo bằng sự thay đổi diện tích:</p>
      <div class="eq">${tex(String.raw`\%\text{CW} = \frac{A_0 - A_d}{A_0}\times100`)}</div>
      <p><b>Ví dụ.</b> Một thanh đồng có đường kính ${M.CW.d0} mm được kéo thành ${M.CW.dd} mm. Với tiết diện tròn, diện tích tỉ lệ với bình phương đường kính:</p>
      <div class="eq">${tex(String.raw`\%\text{CW} = \frac{${M.CW.d0}^2 - ${M.CW.dd}^2}{${M.CW.d0}^2}\times100 = ${f(M.CW_PCT, 1)}\%`)}</div>
      <p>Gia công nguội đổi độ dẻo lấy độ bền và độ cứng.</p>`,
    cam: { target: [SC.cold, 0, 0], az: 18, el: 16, dist: 34 }, lit: 'disloc', look: {}, scene: 'cold',
    fig: "Cán nguội làm lệch mạng nhân lên",
  },
  {
    kicker: '4.5', title: "Phục hồi, kết tinh lại và hạt lớn lên", sub: "nhiệt xóa tác dụng của gia công nguội",
    body: `
      <p class="lede">Nung một kim loại đã gia công nguội, năng lượng biến dạng tích trữ trong nó được giải phóng qua ba giai đoạn.</p>
      <p><b>Phục hồi.</b> Nguyên tử khuếch tán dễ hơn, lệch mạng sắp xếp lại thành những dạng có năng lượng thấp hơn, và một phần ứng suất bên trong giảm đi. Các hạt trông vẫn như cũ; độ dẫn điện và dẫn nhiệt được khôi phục.</p>
      <p><b>Kết tinh lại.</b> Những hạt mới, không còn biến dạng, tạo mầm trong các hạt bị biến dạng (màu đỏ trong hình) và lớn lên cho đến khi thay thế hết chúng. Độ bền và độ cứng giảm trở về gần giá trị khi ủ, và độ dẻo trở lại. <b>Nhiệt độ kết tinh lại</b> là nhiệt độ mà tại đó quá trình này hoàn tất trong khoảng một giờ, thường bằng một phần ba đến một nửa nhiệt độ nóng chảy tính theo kelvin (khoảng 0.3 với kim loại nguyên chất, tới 0.7 với một số hợp kim):</p>
      <table class="data"><tr><th>kim loại</th><th><i>T<sub>R</sub></i> (°C)</th><th><i>T<sub>m</sub></i> (°C)</th></tr>
        ${M.TRX.map(([n, tr, tm]) => `<tr><td>${n}</td><td>${tr < 0 ? '−' + -tr : tr}</td><td>${tm}</td></tr>`).join('')}</table>
      <p>Chì kết tinh lại ở dưới nhiệt độ phòng, nên hoàn toàn không thể gia công nguội chì ở nhiệt độ phòng. Biến dạng ở trên <i>T<sub>R</sub></i> là <b>gia công nóng</b>: kim loại luôn mềm và dẻo.</p>
      <p><b>Hạt lớn lên.</b> Giữ nóng lâu hơn, các hạt lớn phát triển lên nhờ các hạt nhỏ, để giảm tổng diện tích biên hạt. Hạt lớn hơn nghĩa là kim loại yếu hơn (4.3), nên thời gian ủ phải được kiểm soát.</p>`,
    cam: { target: [SC.anneal, 0, 0], az: 0, el: 6, dist: 28 }, lit: 'newgrains', look: {}, scene: 'anneal',
    fig: "Các hạt mới thay thế hạt đã gia công",
  },
  {
    kicker: '4.6', title: "Vết nứt", sub: "dẻo và giòn, và ứng suất tại vết nứt",
    body: `
      <p class="lede"><b>Đứt gãy</b> là sự tách thành nhiều mảnh dưới tác dụng của ứng suất. Nó có hai loại: <b>dẻo</b>, với biến dạng dẻo lớn và vết nứt phát triển chậm, và <b>giòn</b>, với biến dạng nhỏ và vết nứt chạy nhanh.</p>
      <p>Đứt gãy dẻo có dấu hiệu báo trước, và hấp thụ nhiều năng lượng hơn hẳn. Một kim loại dẻo thắt lại, các lỗ rỗng nhỏ mở ra bên trong chỗ thắt và nối lại thành vết nứt, và vành kim loại cuối cùng bị cắt ở khoảng 45°: đó là đứt gãy <b>dạng chén–nón</b>. Đứt gãy giòn đi xuyên qua các hạt (xuyên hạt, dọc theo các mặt phẳng phân cắt) hoặc dọc theo biên hạt (giữa các hạt), với các mặt phẳng phẳng.</p>
      <p>Độ bền đứt đo được của vật liệu giòn thấp hơn nhiều so với mức mà liên kết nguyên tử cho phép, vì vật liệu thực nào cũng có những khuyết tật nhỏ. Tại đầu một vết nứt hình elip có chiều dài <i>a</i> (vết nứt bề mặt, hoặc một nửa vết nứt bên trong) và bán kính đầu nứt ρ<sub><i>t</i></sub>, ứng suất tăng lên đến</p>
      <div class="eq">${tex(String.raw`\sigma_m = 2\sigma_0\left(\frac{a}{\rho_t}\right)^{1/2}`)}</div>
      <p>trong đó σ<sub>0</sub> là ứng suất đặt vào. Với một vết nứt bề mặt giả định sâu ${G.a} mm, bán kính đầu nứt ${G.rho * 1000} µm, dưới ứng suất ${G.s0} MPa, <b>hệ số tập trung ứng suất</b> là <i>K<sub>t</sub></i> = σ<sub><i>m</i></sub>/σ<sub>0</sub> = ${r0(M.KT)}: đầu nứt chịu ${r0(M.SIGMA_TIP)} MPa. Trong kim loại dẻo, đầu nứt chảy dẻo và tù đi, làm giảm sự tập trung ứng suất; trong vật liệu giòn thì không.</p>`,
    cam: { target: [SC.crack, 0, 0], az: 0, el: 6, dist: 28 }, lit: 'tips', look: {}, scene: 'crack',
    fig: "Ứng suất tập trung ở các đầu vết nứt",
  },
  {
    kicker: '4.7', title: "Độ bền dai đứt gãy", sub: "vật liệu chịu được vết nứt lớn đến đâu",
    body: `
      <p class="lede">Công trình nào cũng có vết nứt. Câu hỏi là vết nứt hiện có sẽ lan ra hay không. <b>Độ bền dai đứt gãy</b> trả lời câu hỏi đó.</p>
      <p>Vết nứt lan ra khi ứng suất gần đầu nứt vượt một mức tới hạn, cho ta một tổ hợp tới hạn giữa ứng suất và chiều dài vết nứt:</p>
      <div class="eq">${tex(String.raw`K_c = Y\sigma_c\sqrt{\pi a}`)}</div>
      <p><i>Y</i> là một số gần bằng 1, phụ thuộc vào hình dạng của vết nứt và của chi tiết. Với một tấm đủ dày để vật liệu ở đầu nứt không thể co ngang (<b>biến dạng phẳng</b>), <i>K<sub>c</sub></i> đạt giá trị thấp nhất, là <b>độ bền dai đứt gãy biến dạng phẳng</b> <i>K</i><sub>Ic</sub>, một tính chất của vật liệu:</p>
      <table class="data"><tr><th>vật liệu</th><th><i>K</i><sub>Ic</sub> (MPa√m)</th></tr>
        ${M.KIC.map(([n, k]) => `<tr><td>${n}</td><td>${k}</td></tr>`).join('')}</table>
      <p><b>Ví dụ.</b> Một tấm rộng làm bằng hợp kim nhôm giả định có <i>K</i><sub>Ic</sub> = ${K.Kic} MPa√m và σ<sub><i>y</i></sub> = ${K.sy} MPa được thiết kế để chịu ${r0(K.frac * 100)}% giới hạn chảy của nó, tức ${f(K.s, 1)} MPa, với <i>Y</i> = ${K.Y}. Vết nứt bề mặt dài nhất mà nó chịu được:</p>
      <div class="eq">${tex(String.raw`a_c = \frac{1}{\pi}\left(\frac{K_{Ic}}{Y\sigma}\right)^2 = \frac{1}{\pi}\left(\frac{${K.Kic}}{${f(K.s, 1)}}\right)^2 = ${f(M.KX_A * 1000, 1)}\ \text{mm}`)}</div>
      <p>Trên đồ thị, các vết nứt ở bên trái <i>a<sub>c</sub></i> là an toàn ở ứng suất thiết kế (màu xanh); những vết dài hơn sẽ lan ra. Việc kiểm tra phải phát hiện được mọi vết nứt ngắn hơn giá trị đó.</p>`,
    cam: { target: [SC.kic, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'critical', look: {}, scene: 'kic',
    fig: "Chiều dài vết nứt tới hạn",
  },
  {
    kicker: '4.8', title: "Thử va đập", sub: "thử Charpy và sự chuyển tiếp từ dẻo sang giòn",
    body: `
      <p class="lede">Một số loại thép uốn cong được trong thử kéo lại vỡ vụn khi bị đập vào một ngày lạnh. Thử va đập phát hiện được điều này.</p>
      <p>Trong <b>thử Charpy</b>, một con lắc nặng được thả từ độ cao <i>h</i><sub>0</sub>, đung đưa xuống và làm gãy một thanh có khía ở đáy cung đung đưa. Năng lượng thanh hấp thụ chính là năng lượng con lắc mất đi: nó chỉ lên tới <i>h<sub>f</sub></i>.</p>
      <div class="eq">${tex(String.raw`E = mg(h_0 - h_f)`)}</div>
      <p>Với một búa giả định nặng ${CH.m} kg thả từ độ cao ${CH.h0} m và lên tới ${M.CH_HF} m sau khi làm gãy thanh, <i>E</i> = (${CH.m})(${CH.g})(${f(CH.h0 - M.CH_HF, 1)}) = ${r0(M.CH_E)} J.</p>
      <p>Lặp lại phép thử ở nhiều nhiệt độ cho ra đường cong bên phải. Kim loại BCC, trong đó có thép cường độ thấp, thể hiện <b>sự chuyển tiếp từ dẻo sang giòn</b>: dai ở trên một khoảng nhiệt độ, giòn ở dưới nó. Kim loại FCC như nhôm và các hợp kim đồng vẫn dẻo và không có sự chuyển tiếp này. Các tàu thép hàn bị gãy làm đôi trong nước lạnh trong Chiến tranh thế giới thứ hai vì thép của chúng ở dưới nhiệt độ chuyển tiếp. Các kết cấu phải làm việc ở trên nhiệt độ đó.</p>`,
    cam: { target: [SC.charpy + 1.2, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'dbtt', look: {}, scene: 'charpy',
    fig: "Con lắc Charpy và đường cong chuyển tiếp",
  },
  {
    kicker: '4.9', title: "Mỏi", sub: "hỏng dưới tải lặp lại",
    body: `
      <p class="lede">Bẻ cong một chiếc kẹp giấy qua lại và nó gãy ở mức tải mà nó chịu được dễ dàng nếu chỉ đặt một lần. Đó là <b>mỏi</b>, nguyên nhân gây ra khoảng 90% các hư hỏng của kim loại, thường không có dấu hiệu báo trước.</p>
      <p>Ứng suất dao động được mô tả bằng giá trị lớn nhất và nhỏ nhất của nó, từ đó suy ra <b>ứng suất trung bình</b>, <b>khoảng ứng suất</b>, <b>biên độ</b> và <b>tỉ số ứng suất</b>:</p>
      <div class="eq">${tex(String.raw`\sigma_m = \frac{\sigma_{max} + \sigma_{min}}{2},\quad \sigma_r = \sigma_{max} - \sigma_{min},\quad \sigma_a = \frac{\sigma_r}{2},\quad R = \frac{\sigma_{min}}{\sigma_{max}}`)}</div>
      <p>Với chu kì giả định trong hình, σ<sub><i>max</i></sub> = ${FT.smax} MPa và σ<sub><i>min</i></sub> = ${FT.smin < 0 ? '−' + -FT.smin : FT.smin} MPa: σ<sub><i>m</i></sub> = ${FT.sm} MPa, σ<sub><i>r</i></sub> = ${FT.sr} MPa, σ<sub><i>a</i></sub> = ${FT.sa} MPa, <i>R</i> = ${f(FT.R, 1)}.</p>
      <p>Các phép thử ở nhiều biên độ cho ra <b>đường cong S–N</b>: biên độ ứng suất theo số chu kì cho đến khi hỏng, trên thang logarit. Thép và titan trở nên phẳng ở một <b>giới hạn mỏi</b> (ở đây là ${M.SN.steel.limit} MPa, đạt gần ${f(steelKnee / 1e6, 1)} triệu chu kì): dưới mức này chúng không bao giờ hỏng do mỏi. Nhôm và các hợp kim đồng không có giới hạn này, nên người ta cho một <b>độ bền mỏi</b> ở một tuổi thọ định trước, ở đây là ${r0(M.AL_S)} MPa tại 10<sup>8</sup> chu kì. (Cả hai đường cong đều là giả định.)</p>
      <p>Vết nứt mỏi bắt đầu ở một khuyết tật bề mặt hoặc chỗ tập trung ứng suất, lớn thêm một chút sau mỗi chu kì và để lại các vạch bãi biển và vết sọc, rồi phần tiết diện còn lại gãy rất nhanh. Bề mặt nhẵn, góc bo tròn và ứng suất nén ở bề mặt (phun bi) đều kéo dài tuổi thọ mỏi.</p>`,
    cam: { target: [SC.fatigue - 1.2, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'snsteel', look: {}, scene: 'fatigue',
    fig: "Một chu kì ứng suất và hai đường cong S–N",
  },
  {
    kicker: '4.10', title: "Từ biến", sub: "giãn chậm dưới tải không đổi khi nóng",
    body: `
      <p class="lede">Cánh tuabin, ống dẫn hơi và các bộ phận của nồi hơi chịu tải không đổi ở nhiệt độ cao, và giãn ra từ từ. Biến dạng phụ thuộc thời gian đó là <b>từ biến</b>. Với kim loại, nó quan trọng ở trên khoảng 0.4 nhiệt độ nóng chảy tính theo kelvin.</p>
      <p>Giữ một thanh nóng dưới tải không đổi và vẽ biến dạng theo thời gian: đó là <b>đường cong từ biến</b>. Sau lần giãn đàn hồi tức thời là ba giai đoạn:</p>
      <p>Từ biến <b>sơ cấp</b>: tốc độ giảm, vì biến cứng nhanh hơn sự phục hồi. Từ biến <b>thứ cấp</b> (trạng thái ổn định): biến cứng và phục hồi cân bằng nhau và tốc độ không đổi; đây là giai đoạn dài nhất và độ dốc của nó, <b>tốc độ từ biến ổn định</b>, là con số thiết kế chính cho các chi tiết có tuổi thọ dài. Từ biến <b>cấp ba</b>: tốc độ tăng lên khi các lỗ rỗng mở ra, biên hạt tách nhau hoặc thanh bị thắt lại, kết thúc bằng <b>sự đứt</b>.</p>
      <p>Với hợp kim giả định trong hình, tốc độ ổn định là ${f(M.CREEP.rate * 1e4, 1)} × 10<sup>−4</sup> mỗi giờ, và nó đứt sau khoảng ${r0(M.CREEP_TF)} giờ. Tăng ứng suất hoặc nhiệt độ làm tăng tốc độ ổn định và rút ngắn tuổi thọ đến khi đứt. Các hợp kim chịu từ biến dùng điểm nóng chảy cao, dung dịch rắn, các pha tủa mịn, và hạt lớn hoặc đơn tinh thể (ít biên hạt hơn để trượt).</p>`,
    cam: { target: [SC.creep - 0.3, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'creepcurve', look: {}, scene: 'creep',
    fig: "Một thử nghiệm từ biến và đường cong của nó",
  },
];

export const PLATES = {
  plate: { text: "Một tấm bị kéo từ hai đầu. Ở xa vết nứt, ứng suất bằng tải chia cho diện tích.", facts: () => [["ứng suất đặt vào", 'σ₀']] },
  crackline: { text: "Một vết nứt sắc bên trong, vuông góc với tải, dài 2a. Hai đầu của nó là nơi ứng suất tụ lại.", facts: () => [['length', '2a'], ["bán kính đầu nứt", 'ρ_t']] },
  flow: { text: "Các đường lực lẽ ra đi qua vết nứt phải đi vòng quanh nó, dồn lại ở hai đầu.", facts: () => [["K_t (4.6)", r0(M.KT)]] },
  far: { text: "Các đường lực ở xa vết nứt, cách đều nhau: ứng suất ở đó chỉ là ứng suất đặt vào.", facts: () => [['stress', 'σ₀']] },
  load: { text: "Tải kéo đặt lên tấm.", facts: s => [['now', `${f(0.5 + 0.5 * M.sweep(M.U(s, 'crack'), 0, 1), 2)} × tải đầy đủ`]] },
  tips: { text: "Các đầu vết nứt, nơi ứng suất cao nhất. Với vết nứt ở 4.6, nó bằng 2(a/ρ_t)^½ lần ứng suất đặt vào.", facts: () => [['a', `${G.a} mm`], ['ρ_t', `${G.rho * 1000} µm`], ["σ_m tại σ₀ = " + G.s0 + ' MPa', `${r0(M.SIGMA_TIP)} MPa`]] },
  crystal: { text: "Một đơn tinh thể bị kéo dọc theo trục. Nó biến dạng nhờ các lát trượt lên nhau trên một họ mặt phẳng trượt.", facts: s => [['slip', `${f(M.slipAt(M.U(s, 'slip')), 2)} của toàn bộ`]] },
  slipband: { text: "Phương trượt: mỗi lát dịch chuyển theo hướng này dọc theo mặt phẳng trượt của nó, theo một phương xếp chặt.", facts: () => [['FCC', '{111}⟨110⟩'], ['BCC', '{110}⟨111⟩'], ['HCP', '{0001}⟨112̄0⟩']] },
  tension: { text: "Tải kéo dọc theo trục của tinh thể.", facts: () => [["σ (4.2)", `${S.sigma} MPa`]] },
  angles: { text: "Trục tải (màu đen), pháp tuyến của mặt phẳng trượt (màu đỏ) hợp với nó góc φ, và phương trượt (màu xanh) hợp góc λ.", facts: () => [['φ', `${r0(M.PHI)}°`], ['λ', `${f(M.LAM, 1)}°`], ["Hệ số Schmid", f(M.SCHMID, 3)], ['τ_R', `${f(M.TAU_R, 1)} MPa`]] },
  hpline: { text: "Đường Hall–Petch của một loại đồng thau giả định: giới hạn chảy tăng theo nghịch đảo căn bậc hai của kích thước hạt.", facts: s => { const x = M.hpDinv(M.U(s, 'hp')); return [['σ₀', `${M.HP.s0} MPa`], ['k_y', `${M.HP.ky} MPa·m^½`], ["d hiện tại", `${r0(1e6 / x ** 2)} µm`], ["σ_y hiện tại", `${r0(M.HP.s0 + M.HP.ky * x)} MPa`]]; } },
  hpmark: { text: "Hai kích thước hạt của cùng một loại đồng thau.", facts: () => [["100 µm", `${r0(hp100)} MPa`], ["10 µm", `${r0(hp10)} MPa`]] },
  rolls: { text: "Hai trục cán ép tấm mỏng hơn ở nhiệt độ phòng: cán nguội.", facts: () => [] },
  slab: { text: "Tấm trước và sau các trục cán. Thể tích của nó không đổi, nên càng mỏng thì càng dài ra.", facts: () => [["%CW của ví dụ thanh đồng", `${f(M.CW_PCT, 1)}%`]] },
  disloc: { text: "Các lệch mạng, ít trong kim loại đã ủ và nhiều sau khi cán. Chúng cản đường nhau, nên kim loại đã gia công khó biến dạng thêm hơn.", facts: () => [['annealed', "~10⁵ mm/mm³"], ["gia công mạnh", "~10¹⁰ mm/mm³"]] },
  worked: { text: "Các hạt đã gia công nguội, bị cán dẹt và đầy lệch mạng.", facts: () => [] },
  newgrains: { text: "Các hạt mới, không còn biến dạng, tạo mầm trong kim loại đã gia công và lớn lên cho đến khi thay thế nó. Giữ lâu hơn, chúng thô dần.", facts: s => { const a = M.annealAt(M.U(s, 'anneal')); return [['stage', a.grow > 0.05 ? "hạt lớn lên" : a.recrys > 0.98 ? 'recrystallized' : a.recrys > 0.02 ? 'recrystallizing' : 'cold-worked']]; } },
  kcurve: { text: "Ứng suất mà tại đó vết nứt có mỗi chiều dài lan ra, với tấm giả định ở 4.7.", facts: s => { const a = M.kicA(M.U(s, 'kic')); return [['K_Ic', `${K.Kic} MPa√m`], ["a hiện tại", `${f(a * 1000, 1)} mm`], ["σ_c hiện tại", `${r0(M.sigmaC(K.Kic, K.Y, a))} MPa`]]; } },
  design: { text: "Ứng suất thiết kế, một phần của giới hạn chảy.", facts: () => [['σ_y', `${K.sy} MPa`], ['σ', `${f(K.s, 1)} MPa`]] },
  critical: { text: "Chiều dài vết nứt tới hạn: ở ứng suất thiết kế, vết nứt dài như vậy sẽ lan ra.", facts: () => [['a_c', `${f(M.KX_A * 1000, 1)} mm`]] },
  pendulum: { text: "Con lắc: được thả từ h₀, nó làm gãy mẫu thử và đung đưa lên tới h_f. Năng lượng nó mất đi đã dùng để phá gãy.", facts: () => [['m', `${CH.m} kg`], ['h₀', `${CH.h0} m`], ['h_f', `${M.CH_HF} m`], ['E', `${r0(M.CH_E)} J`]] },
  specimen: { text: "Một thanh vuông có khía chữ V, đặt trên hai gối đỡ và bị đập vào mặt đối diện với khía.", facts: () => [] },
  dbtt: { text: "Năng lượng va đập theo nhiệt độ của một loại thép BCC giả định: cao và dẻo khi nóng, thấp và giòn khi lạnh.", facts: s => { const tc = M.sweep(M.U(s, 'charpy'), -90, 90); return [["T hiện tại", `${r0(tc)} °C`], ['energy', `${r0(M.dbtt(tc))} J`]]; } },
  fcc: { text: "Một hợp kim nhôm FCC giả định: nó hấp thụ năng lượng vừa phải ở mọi nhiệt độ, không có sự chuyển tiếp.", facts: () => [] },
  snsteel: { text: "Biên độ ứng suất theo số chu kì cho đến khi hỏng của một loại thép giả định. Dưới giới hạn mỏi, nó không bao giờ hỏng do mỏi.", facts: () => [["giới hạn mỏi", `${M.SN.steel.limit} MPa`], ["đạt được ở", `${f(steelKnee / 1e6, 1)} × 10⁶ chu kì`]] },
  snal: { text: "Một hợp kim nhôm giả định: đường cong của nó cứ tiếp tục đi xuống, nên cuối cùng nó hỏng ở mọi biên độ ứng suất.", facts: () => [["tại 10⁸ chu kì", `${r0(M.AL_S)} MPa`]] },
  cycle: { text: "Ứng suất qua ba chu kì, giữa cực đại kéo và cực tiểu nén.", facts: () => [['σ_m', `${FT.sm} MPa`], ['σ_a', `${FT.sa} MPa`], ['R', f(FT.R, 1)]] },
  creepbar: { text: "Một thanh được giữ ở nhiệt độ cao dưới một quả nặng treo. Nó cứ giãn ra dưới tải không đổi.", facts: s => [['strain', f(M.creepE(M.creepT(M.U(s, 'creep'))), 3)]] },
  creepcurve: { text: "Biến dạng theo thời gian của một hợp kim giả định: giai đoạn sơ cấp nhanh, giai đoạn thứ cấp dài và thẳng, giai đoạn cấp ba, rồi đứt.", facts: s => { const t = M.creepT(M.U(s, 'creep')); return [['t', `${r0(t)} h`], ['ε', f(M.creepE(t), 3)], ['rupture', `${r0(M.CREEP_TF)} h`]]; } },
  rate: { text: "Tốc độ từ biến ổn định, là độ dốc của giai đoạn thứ cấp.", facts: () => [['ε̇_s', `${f(M.CREEP.rate * 1e4, 1)} × 10⁻⁴ mỗi giờ`]] },
};
