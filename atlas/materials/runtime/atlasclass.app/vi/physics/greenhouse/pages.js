// The chapter, page by page (IB Physics B.2, the greenhouse effect): text on the left, and for the figure on the
// right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const exp10 = x => Math.floor(Math.log10(Math.abs(x)));
// 3.83 × 10²⁶ as HTML, and as tex
const sci = (x, n = 2) => { const e = exp10(x); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const tsci = (x, n = 2) => { const e = exp10(x); return String.raw`${(x / 10 ** e).toFixed(n)} \times 10^{${e}}`; };
const W2 = x => `${x.toFixed(0)} W/m²`;
const S = M.SUN, Ea = M.EARTH, al = Ea.albedo;

export const PAGES = [
  {
    kicker: "Chương 20", title: "Hiệu ứng nhà kính", sub: "bức xạ vào, bức xạ ra",
    body: `
      <p class="lede">Ánh sáng mặt trời đổ qua không khí và làm ấm mặt đất. Đến lượt mình, mặt đất ấm phát sáng, ở vùng hồng ngoại, và phần lớn ánh sáng đó không bao giờ đến được không gian: một vài khí trong không khí hấp thụ nó và gửi một phần của nó trở xuống.</p>
      <p>Trong hình, các hạt đỏ là ánh sáng mặt trời đi vào; các hạt xanh lam là tia hồng ngoại, bay lên từ bề mặt, bị giữ lại trong lớp không khí và phát lại lên trên và xuống dưới. Bề mặt cuối cùng ấm hơn so với khi không có không khí chút nào, khoảng ${f(Ea.Tobs - M.T_BARE, 0)} K.</p>
      <p>Chương này, dành cho IB Physics, dựng bức tranh đó từ các phần của nó: mọi vật ấm bức xạ như thế nào, các định luật bức xạ vật đen, độ phát xạ và suất phản chiếu, ánh sáng mặt trời đến Trái Đất, cân bằng năng lượng của hành tinh, các khí nhà kính hấp thụ tia hồng ngoại ra sao, và việc thêm nhiều khí đó hơn gây ra điều gì.</p>
    `,
    cam: { target: [ST.atmos, 0.7, 0], az: 12, el: 10, dist: 38 }, lit: 'irPaths', look: {}, scene: 'atmos',
    fig: "Ánh sáng Mặt Trời vào, tia hồng ngoại bị giữ lại",
  },
  {
    kicker: "B.2 · IB Vật lí", title: "Bức xạ nhiệt và vật đen", sub: "mọi vật ấm đều phát sáng",
    body: `
      <p class="lede">Mọi vật trên độ không tuyệt đối đều phát ra bức xạ điện từ. Các hạt mang điện của nó rung theo chuyển động nhiệt, và các điện tích chuyển động có gia tốc thì bức xạ. Đây là <b>bức xạ nhiệt</b>.</p>
      <p>Các vật nóng hơn phát ra nhiều hơn, và ở các bước sóng ngắn hơn. Một bếp điện ở vài trăm kelvin chỉ phát sáng ở vùng hồng ngoại, thứ bạn cảm thấy mà không nhìn thấy; nung nóng thêm thì nó phát sáng đỏ đục, rồi cam. Con người, mặt đất và đại dương, gần 300 K, phát ra gần như hoàn toàn ở vùng hồng ngoại.</p>
      <p>Các vật cũng hấp thụ bức xạ rơi lên chúng. Một <b>vật đen tuyệt đối</b> là một vật lí tưởng hấp thụ <i>mọi</i> bức xạ rơi lên nó, ở mọi bước sóng, không phản xạ gì. Nó cũng là vật phát xạ tốt nhất có thể: ở một nhiệt độ cho trước, không bề mặt nào bức xạ nhiều hơn. Bức xạ nó phát ra chỉ phụ thuộc vào nhiệt độ của nó, không phụ thuộc vào chất liệu.</p>
      <p>Một lỗ nhỏ trên vách của một hốc kín gần như là một vật đen. Ánh sáng đi vào nảy quanh bên trong và bị hấp thụ một chút ở mỗi lần nảy trước khi nó có thể tìm lại được lỗ.</p>
      <p><b>Ví dụ.</b> Nếu vách bên trong hấp thụ một nửa ánh sáng ở mỗi lần nảy, thì sau ${M.CAV.bounces} lần nảy, phần còn lại là (½)<sup>${M.CAV.bounces}</sup> = 1/${1 / M.CAV_LEFT}, khoảng ${f(100 * M.CAV_LEFT)}%. Hầu như không có gì quay ra: cái lỗ trông đen. Nung nóng hốc và cái lỗ phát sáng bằng bức xạ chỉ do nhiệt độ của vách quyết định.</p>
      <p>Mặt Trời gần như là một vật đen ở khoảng ${S.T} K. Bề mặt Trái Đất, ở khoảng ${Ea.Tobs} K, cư xử như một vật đen trong vùng hồng ngoại.</p>
    `,
    cam: { target: [ST.body + 0.2, 0.2, 0], az: 14, el: 10, dist: 26 }, lit: 'ray', look: {}, scene: 'body',
    fig: "Một khoang bẫy một tia sáng",
  },
  {
    kicker: "B.2 · IB Vật lí", title: "Định luật Stefan–Boltzmann", sub: "công suất tỉ lệ với lũy thừa bốn của nhiệt độ",
    body: `
      <p class="lede">Tổng công suất mà một vật đen bức xạ, trên mọi bước sóng, tỉ lệ với diện tích bề mặt của nó và với lũy thừa bốn của nhiệt độ tuyệt đối của nó:</p>
      <div class="eq">${tex(String.raw`L = \sigma A T^4`)}</div>
      <p><i>L</i> là công suất phát ra (với một ngôi sao, là <b>độ trưng</b> của nó), <i>A</i> diện tích bề mặt của nó, <i>T</i> tính bằng kelvin, và σ = ${sci(M.SIGMA)} W m<sup>−2</sup> K<sup>−4</sup> là <b>hằng số Stefan–Boltzmann</b>. Lũy thừa bốn rất dốc: tăng gấp đôi nhiệt độ thì công suất tăng 2<sup>4</sup> = 16.</p>
      <p><b>Ví dụ.</b> Một quả cầu đen bán kính ${f(M.BALL.r * 100)} cm được giữ ở ${M.BALL.hi} K. Diện tích của nó là 4π<i>r</i><sup>2</sup> = ${f(M.BALL_A, 4)} m², nên</p>
      <div class="eq">${tex(String.raw`\begin{aligned}L &= (${tsci(M.SIGMA)})(${f(M.BALL_A, 4)})(${M.BALL.hi})^4 \\ &= ${f(M.BALL_P, 0)}\ \text{W}\end{aligned}`)}</div>
      <p>Ở ${M.BALL.lo} K, một nửa nhiệt độ, nó bức xạ ${f(M.BALL_P_LO)} W, bằng một phần mười sáu.</p>
      <p><b>Ví dụ.</b> Mặt Trời có bán kính ${sci(S.R)} m và nhiệt độ bề mặt ${S.T} K:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}L &= \sigma (4\pi R^2) T^4 \\ &= (${tsci(M.SIGMA)})\,4\pi(${tsci(S.R)})^2(${S.T})^4 \\ &= ${tsci(M.SUN_L)}\ \text{W}\end{aligned}`)}</div>
      <p>Một vật cũng hấp thụ bức xạ từ môi trường xung quanh. Một vật đen ở <i>T</i> trong môi trường ở <i>T</i><sub>s</sub> mất công suất với tốc độ ròng σ<i>A</i>(<i>T</i><sup>4</sup> − <i>T</i><sub>s</sub><sup>4</sup>), bằng không khi hai nhiệt độ bằng nhau.</p>
    `,
    cam: { target: [ST.sb - 1.2, 0.1, 0], az: 6, el: 6, dist: 32 }, lit: 'rays', look: {}, scene: 'sb',
    fig: "Nóng gấp đôi, công suất gấp mười sáu lần",
  },
  {
    kicker: "B.2 · IB Vật lí", title: "Định luật dịch chuyển Wien", sub: "các vật nóng hơn có đỉnh ở bước sóng ngắn hơn",
    body: `
      <p class="lede">Một vật đen không bức xạ đều ở mọi bước sóng. Phổ của nó tăng từ gần như không có gì ở các bước sóng ngắn đến một đỉnh, rồi giảm dần trong một đuôi dài.</p>
      <p>Khi nhiệt độ tăng, đường cong lớn lên ở mọi bước sóng (diện tích của nó, tổng công suất trên mỗi mét vuông, là σ<i>T</i><sup>4</sup>), và đỉnh của nó dịch về các bước sóng ngắn hơn. <b>Định luật dịch chuyển Wien</b> cho đỉnh:</p>
      <div class="eq">${tex(String.raw`\lambda_\text{max}\,T = b = 2.9 \times 10^{-3}\ \text{m K}`)}</div>
      <p><b>Ví dụ.</b> Mặt Trời, ở ${S.T} K:</p>
      <div class="eq">${tex(String.raw`\lambda_\text{max} = \frac{2.9 \times 10^{-3}}{${S.T}} = ${tsci(M.LMAX_SUN)}\ \text{m} = ${f(M.LMAX_SUN * 1e9, 0)}\ \text{nm}`)}</div>
      <p>Đó là ở giữa dải ánh sáng nhìn thấy, và phần lớn công suất của Mặt Trời nằm giữa cực tím gần và hồng ngoại gần: bức xạ <b>sóng ngắn</b>.</p>
      <p>Bề mặt Trái Đất, ở ${Ea.Tobs} K, có đỉnh ở 2.9 × 10<sup>−3</sup>/${Ea.Tobs} = ${f(M.LMAX_EARTH * 1e6)} µm, sâu trong vùng hồng ngoại: bức xạ <b>sóng dài</b>. Hai phổ hầu như không chồng lên nhau, và sự khác biệt đó là điều hiệu ứng nhà kính xoay quanh.</p>
      <p>Đọc theo chiều ngược lại, đỉnh cho nhiệt độ. Một ngôi sao có phổ đỉnh ở ${f(M.STAR_LMAX * 1e9, 0)} nm có <i>T</i> = 2.9 × 10<sup>−3</sup>/(${sci(M.STAR_LMAX, 1)}) = ${f(M.STAR_T, 0)} K: trắng xanh.</p>
    `,
    cam: { target: [ST.planck - 0.5, -0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'peak', look: {}, scene: 'planck',
    fig: "Phổ của vật đen",
  },
  {
    kicker: "B.2 · IB Vật lí", title: "Hệ số phát xạ và suất phản chiếu", sub: "các bề mặt thực phát ra ít hơn và phản xạ một phần",
    body: `
      <p class="lede">Các bề mặt thực không phải là vật đen hoàn hảo. Hai con số cho biết chúng kém đến đâu: độ phát xạ cho điều chúng phát ra, suất phản chiếu cho điều chúng phản xạ.</p>
      <p><b>Độ phát xạ</b> <i>e</i> là công suất một bề mặt bức xạ chia cho công suất mà một vật đen cùng diện tích sẽ bức xạ ở cùng nhiệt độ. Nó chạy từ 0 đến 1 (bằng 1 với vật đen), và định luật Stefan–Boltzmann trở thành</p>
      <div class="eq">${tex(String.raw`L = e\sigma A T^4`)}</div>
      <p><b>Ví dụ.</b> Ở ${M.EM.T} K một vật đen bức xạ σ<i>T</i><sup>4</sup> = ${W2(M.EM_BLACK)}; một vật xám với <i>e</i> = ${f(M.EM.e, 2)} bức xạ ${f(M.EM.e, 2)} × ${M.EM_BLACK.toFixed(0)} = ${W2(M.EM_GREY)}. Một vật hấp thụ tốt là một vật phát xạ tốt: một bề mặt hấp thụ tốt một bước sóng cũng phát xạ tốt bước sóng đó.</p>
      <p><b>Suất phản chiếu</b> (albedo) α là phần của bức xạ rơi lên một bề mặt bị tán xạ (phản xạ) trở lại, không bị hấp thụ:</p>
      <div class="eq">${tex(String.raw`\alpha = \frac{\text{total scattered power}}{\text{total incident power}}`)}</div>
      <table class="data">
        <tr><th>bề mặt</th>${M.SURF.map(s => `<td>${s.name}</td>`).join('')}</tr>
        <tr><th>suất phản chiếu (điển hình)</th>${M.SURF.map(s => `<td>${s.a.toFixed(2)}</td>`).join('')}</tr>
      </table>
      <p><b>Ví dụ.</b> ${M.ALB.I} W/m² ánh sáng mặt trời rơi lên tuyết mới: nó tán xạ ${f(M.SURF[0].a * M.ALB.I, 0)} W/m² và chỉ hấp thụ ${f((1 - M.SURF[0].a) * M.ALB.I, 0)} W/m². Trên đại dương, nó hấp thụ ${f((1 - M.SURF[3].a) * M.ALB.I, 0)} W/m².</p>
      <p>Suất phản chiếu của Trái Đất, lấy trung bình trên toàn hành tinh và cả năm, khoảng ${f(al, 2)}. Mây, băng và tuyết làm nó tăng; đại dương và rừng làm nó giảm. Nó thay đổi theo mùa, độ che phủ của mây và vĩ độ.</p>
    `,
    cam: { target: [ST.albedo - 1.1, -0.3, 0], az: 6, el: 10, dist: 40 }, lit: 'light', look: {}, scene: 'albedo',
    fig: "Bốn bề mặt, bốn suất phản chiếu",
  },
  {
    kicker: "B.2 · IB Vật lí", title: "Hằng số Mặt Trời", sub: "công suất của Mặt Trời, trải ra trên một mặt cầu",
    body: `
      <p class="lede">Mặt Trời phát công suất của nó ra đều theo mọi hướng. Ở khoảng cách <i>d</i>, nó được trải trên một mặt cầu có diện tích 4π<i>d</i><sup>2</sup>, nên <b>cường độ</b> (công suất trên một đơn vị diện tích, còn gọi là độ sáng biểu kiến) là</p>
      <div class="eq">${tex(String.raw`I = \frac{L}{4\pi d^2}`)}</div>
      <p>Đây là một định luật bình phương nghịch đảo. Xa gấp đôi, cùng công suất đi qua diện tích gấp bốn lần: cường độ bằng một phần tư.</p>
      <p><b>Hằng số mặt trời</b> <i>S</i> là cường độ ánh sáng mặt trời ở khoảng cách trung bình từ Trái Đất đến Mặt Trời, ${sci(S.d, 3)} m, trên một bề mặt hướng về Mặt Trời, ở phía trên khí quyển:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}S &= \frac{${tsci(S.L)}}{4\pi(${tsci(S.d, 3)})^2} \\ &= ${f(M.S0, 0)}\ \text{W m}^{-2}\end{aligned}`)}</div>
      <p>Nó không hoàn toàn là hằng số: công suất của Mặt Trời thay đổi khoảng 0.1% trong chu kì 11 năm của nó, và khoảng cách của Trái Đất thay đổi khoảng 3% trong năm.</p>
      <p><b>Ví dụ.</b> Sao Hỏa quay ở ${sci(M.MARS_D, 2)} m. Cường độ ánh sáng mặt trời ở đó là ${f(M.S_MARS, 0)} W/m², ${f(M.S_MARS / M.S0, 2)} của Trái Đất: (${f(S.d / 1e11, 3)}/${f(M.MARS_D / 1e11, 2)})<sup>2</sup>.</p>
    `,
    cam: { target: [ST.solar - 5.2, 0.3, 0], az: 22, el: 12, dist: 30 }, lit: 'square', look: {}, scene: 'solar',
    fig: "Định luật nghịch đảo bình phương",
  },
  {
    kicker: "B.2 · IB Vật lí", title: "Ánh sáng Mặt Trời trên một mặt cầu đang quay", sub: "một cái đĩa hứng nó, một mặt cầu chia sẻ nó",
    body: `
      <p class="lede">Trái Đất chắn ánh sáng mặt trời trên tiết diện của nó, một đĩa có diện tích π<i>R</i><sup>2</sup>: cái bóng nó đổ ra. Nhưng nó quay, và năng lượng đó được chia ra trên toàn bộ bề mặt của nó, một mặt cầu diện tích 4π<i>R</i><sup>2</sup>, lớn gấp bốn lần.</p>
      <p>Vì vậy cường độ trung bình của ánh sáng mặt trời, lấy trung bình trên toàn bộ bề mặt và cả ngày lẫn đêm, bằng một phần tư hằng số mặt trời:</p>
      <div class="eq">${tex(String.raw`\frac{S\,\pi R^2}{4\pi R^2} = \frac{S}{4} = \frac{${f(M.S0, 0)}}{4} = ${f(M.S_MEAN, 0)}\ \text{W m}^{-2}`)}</div>
      <p>Phía ban đêm không nhận được gì, các cực nhận ánh sáng mặt trời xiên, và điểm ngay dưới Mặt Trời nhận đủ ${f(M.S0, 0)} W/m²; ${f(M.S_MEAN, 0)} W/m² là giá trị trung bình.</p>
      <p>Trong đó, một phần α bị mây, băng và bề mặt tán xạ thẳng trở lại không gian. Điều Trái Đất hấp thụ, trên mỗi mét vuông bề mặt của nó, là</p>
      <div class="eq">${tex(String.raw`(1-\alpha)\frac{S}{4} = (1 - ${f(al, 2)})(${f(M.S_MEAN, 0)}) = ${f(M.S_ABS, 0)}\ \text{W m}^{-2}`)}</div>
      <p><b>Ví dụ.</b> Toàn bộ Trái Đất (<i>R</i> = ${sci(Ea.R, 2)} m) chắn <i>S</i>π<i>R</i><sup>2</sup> = ${sci(M.P_EARTH, 2)} W ánh sáng mặt trời.</p>
    `,
    cam: { target: [ST.solar + 6.4, 0, 0], az: 30, el: 12, dist: 19 }, lit: 'disc', look: {}, scene: 'solar',
    fig: "Cái đĩa và mặt cầu",
  },
  {
    kicker: "B.2 · IB Vật lí", title: "Cân bằng năng lượng của Trái Đất", sub: "năng lượng vào bằng năng lượng ra",
    body: `
      <p class="lede">Nhiệt độ của một hành tinh ổn định ở nơi công suất nó hấp thụ từ Mặt Trời bằng công suất nó bức xạ ra không gian. Quá lạnh thì nó bức xạ ít hơn nó hấp thụ, nên nó ấm lên; quá nóng thì nó bức xạ nhiều hơn, và nguội đi.</p>
      <p>Trên mỗi mét vuông bề mặt, ánh sáng mặt trời hấp thụ (1 − α)<i>S</i>/4 phải bằng tia hồng ngoại phát ra <i>e</i>σ<i>T</i><sup>4</sup>:</p>
      <div class="eq">${tex(String.raw`(1-\alpha)\frac{S}{4} = e\sigma T^4`)}</div>
      <p><b>Ví dụ.</b> Coi Trái Đất là một vật đen (<i>e</i> = 1) không có khí quyển, nhưng cùng suất phản chiếu:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T &= \left(\frac{${f(M.S_ABS, 1)}}{${tsci(M.SIGMA)}}\right)^{1/4} \\ &= ${f(M.T_BARE, 0)}\ \text{K}\end{aligned}`)}</div>
      <p>Đó là ${f(M.T_BARE - 273, 0)} °C: cả hành tinh đóng băng. Nhiệt độ bề mặt trung bình đo được khoảng ${Ea.Tobs} K (${Ea.Tobs - 273} °C), ấm hơn ${f(Ea.Tobs - M.T_BARE, 0)} K. Sự khác biệt là hiệu ứng nhà kính của khí quyển.</p>
      <p>Một bề mặt ${Ea.Tobs} K bức xạ σ<i>T</i><sup>4</sup> = ${W2(M.OUT_OBS)}, nhiều hơn hẳn ${W2(M.S_ABS)} hấp thụ. Mô hình cân bằng nếu <b>độ phát xạ hiệu dụng</b> của Trái Đất, nhìn từ không gian, là ${f(M.S_ABS, 0)}/${f(M.OUT_OBS, 0)} = ${f(M.E_EFF, 2)}: chỉ phần đó của tia hồng ngoại từ bề mặt thoát ra.</p>
      <p>Suất phản chiếu cũng quan trọng: một Trái Đất không phản xạ gì sẽ ở ${f(M.T_NOALB, 0)} K trong mô hình này.</p>
    `,
    cam: { target: [ST.balance - 0.7, 0.1, 0], az: 4, el: 6, dist: 40 }, lit: 'trial', look: {}, scene: 'balance',
    fig: "Năng lượng hấp thụ so với năng lượng phát ra",
  },
  {
    kicker: "B.2 · IB Vật lí", title: "Các khí nhà kính hấp thụ tia hồng ngoại như thế nào", sub: "các phân tử dao động đúng tần số",
    body: `
      <p class="lede">Nitơ và oxy, 99% không khí khô, để tia hồng ngoại đi thẳng qua. Một vài khí có mặt với lượng nhỏ hấp thụ nó mạnh: hơi nước, carbon dioxide, mêtan, nitơ oxit và ozone. Đây là các <b>khí nhà kính</b>.</p>
      <p>Các nguyên tử trong một phân tử được nối bằng các liên kết cư xử như các lò xo, nên phân tử có các tần số dao động riêng: giãn, uốn. Bức xạ hồng ngoại là một điện trường dao động. Nếu tần số của nó khớp với một tần số riêng của phân tử, và dao động làm chuyển điện tích (làm thay đổi lưỡng cực điện của phân tử), điện trường kích thích dao động ở <b>cộng hưởng</b> và photon bị hấp thụ.</p>
      <p>Phân tử bị kích thích khi đó hoặc phát lại một photon cùng tần số, theo một hướng ngẫu nhiên, hoặc truyền năng lượng cho các phân tử lân cận qua va chạm, làm ấm không khí. Dù theo cách nào, tia hồng ngoại hướng ra không gian bị đổi hướng.</p>
      <p>N<sub>2</sub> và O<sub>2</sub> là hai nguyên tử giống hệt nhau: kéo giãn chúng không làm chuyển điện tích nào, nên chúng không thể hấp thụ theo cách này.</p>
      <p><b>Ví dụ.</b> Dao động uốn của carbon dioxide khớp với tia hồng ngoại bước sóng ${f(M.CO2_LAM * 1e6)} µm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f &= \frac{c}{\lambda} = \frac{${tsci(M.C)}}{${tsci(M.CO2_LAM, 1)}} = ${tsci(M.CO2_F, 1)}\ \text{Hz} \\ E &= hf = ${tsci(M.PHOTON_E)}\ \text{J}\end{aligned}`)}</div>
      <p>${f(M.CO2_LAM * 1e6, 0)} µm gần đỉnh phát xạ của Trái Đất (${f(M.LMAX_EARTH * 1e6)} µm), còn ánh sáng mặt trời, có đỉnh ở ${f(M.LMAX_SUN * 1e9, 0)} nm, hầu như không có gì ở đó. Các khí hấp thụ theo các dải trải khắp vùng hồng ngoại; giữa ${f(M.WINDOW[0], 0)} và ${f(M.WINDOW[1])} µm là <b>cửa sổ khí quyển</b>, nơi phần lớn bức xạ của bề mặt thoát ra.</p>
    `,
    cam: { target: [ST.absorb - 0.8, 0.0, 0], az: 4, el: 6, dist: 38 }, lit: 'co2', look: {}, scene: 'absorb',
    fig: "Cộng hưởng trong một phân tử CO₂",
  },
  {
    kicker: "B.2 · IB Vật lí", title: "Hiệu ứng nhà kính", sub: "không khí gửi một phần nhiệt trở xuống",
    body: `
      <p class="lede">Khí quyển gần như trong suốt đối với bức xạ sóng ngắn của Mặt Trời nhưng hấp thụ phần lớn tia hồng ngoại sóng dài từ mặt đất. Sự khác biệt đó giữ cho bề mặt ấm.</p>
      <ul><li>Ánh sáng mặt trời đi qua không khí và bị bề mặt hấp thụ, làm nó ấm lên.</li>
      <li>Bề mặt phát ra tia hồng ngoại. Các khí nhà kính hấp thụ phần lớn nó.</li>
      <li>Chúng phát lại tia hồng ngoại theo mọi hướng: một phần lên phía không gian, một phần trở xuống bề mặt.</li>
      <li>Bề mặt giờ nhận ánh sáng mặt trời <i>và</i> tia hồng ngoại từ không khí, nên nó ấm lên cho đến khi bức xạ đủ để cân bằng cả hai.</li></ul>
      <p><b>Ví dụ.</b> Ở ${Ea.Tobs} K bề mặt phát ra ${W2(M.OUT_OBS)}. Khi cân bằng, chỉ ${W2(M.S_ABS)} hấp thụ từ Mặt Trời mới có thể rời khỏi đỉnh khí quyển. Trong mô hình đơn giản này (không đối lưu, bay hơi hay ánh sáng mặt trời bị hấp thụ trong không khí), bề mặt phải nhận lại ${f(M.OUT_OBS, 0)} − ${f(M.S_ABS, 0)} = ${f(M.BACK, 0)} W/m² từ khí quyển.</p>
      <p><b>Mô hình một lớp.</b> Giả sử không khí hấp thụ <i>toàn bộ</i> tia hồng ngoại của bề mặt và bức xạ σ<i>T</i><sub>a</sub><sup>4</sup> cả lên và xuống. Ở đỉnh, σ<i>T</i><sub>a</sub><sup>4</sup> = ${f(M.S_ABS, 0)} W/m², nên <i>T</i><sub>a</sub> = ${f(M.T_BARE, 0)} K. Ở bề mặt, σ<i>T</i><sub>s</sub><sup>4</sup> = ${f(M.S_ABS, 0)} + σ<i>T</i><sub>a</sub><sup>4</sup>, gấp đôi, nên</p>
      <div class="eq">${tex(String.raw`T_s = 2^{1/4}\,T_a = ${f(M.T_ONE, 0)}\ \text{K}`)}</div>
      <p>Không khí thực để một phần tia hồng ngoại đi qua cửa sổ, nên bề mặt thực, ở ${Ea.Tobs} K, nằm giữa ${f(M.T_BARE, 0)} K và ${f(M.T_ONE, 0)} K. Không có hiệu ứng nhà kính tự nhiên, Trái Đất sẽ đóng băng.</p>
    `,
    cam: { target: [ST.atmos + 0.3, 0.7, 0], az: 8, el: 8, dist: 36 }, lit: 'layer', look: {}, scene: 'atmos',
    fig: "Ánh sáng Mặt Trời vào, tia hồng ngoại đi lên và quay lại",
  },
  {
    kicker: "B.2 · IB Vật lí", title: "Hiệu ứng nhà kính tăng cường", sub: "nhiều khí hơn, bề mặt ấm hơn",
    body: `
      <p class="lede">Hoạt động của con người đang thêm các khí nhà kính vào không khí nhanh hơn các quá trình tự nhiên loại bỏ chúng. Điều đó làm mạnh thêm hiệu ứng tự nhiên: <b>hiệu ứng nhà kính tăng cường</b>.</p>
      <ul><li><b>Carbon dioxide</b>: đốt than, dầu và khí; sản xuất xi măng; phá rừng.</li>
      <li><b>Mêtan</b>: chăn nuôi, ruộng lúa, bãi chôn lấp, rò rỉ từ giếng khí và đường ống.</li>
      <li><b>Nitơ oxit</b>: phân bón đạm.</li></ul>
      <p>Trước công nghiệp, không khí chứa khoảng ${M.CO2_PRE} phần triệu CO<sub>2</sub> (đo được trong các bọt khí bị giữ trong lõi băng). Tại Mauna Loa, trung bình là ${f(M.KEELING[0][1], 0)} ppm năm ${M.KEELING[0][0]} và ${f(M.CO2_NOW, 0)} ppm năm ${M.KEELING[M.KEELING.length - 1][0]}: cao hơn mức tiền công nghiệp ${f(100 * M.CO2_RISE, 0)}%.</p>
      <p>Nhiều khí hấp thụ hơn nghĩa là tia hồng ngoại đến được không gian đến từ không khí cao hơn, lạnh hơn, nên thoát ra ít hơn: trong một thời gian, Trái Đất hấp thụ nhiều hơn phát ra. Nó ấm lên cho đến khi tia hồng ngoại đi ra lại khớp với ánh sáng mặt trời hấp thụ.</p>
      <p><b>Ví dụ.</b> Trong mô hình cân bằng, giả sử độ phát xạ hiệu dụng giảm ${f(M.E_DROP, 2)}, từ ${f(M.E_EFF, 3)} xuống ${f(M.E_EFF - M.E_DROP, 3)}, với cùng ${f(M.S_ABS, 0)} W/m² được hấp thụ:</p>
      <div class="eq">${tex(String.raw`T = \left(\frac{${f(M.S_ABS, 1)}}{(${f(M.E_EFF - M.E_DROP, 3)})(${tsci(M.SIGMA)})}\right)^{1/4} = ${f(M.T_DROP, 1)}\ \text{K}`)}</div>
      <p>ấm hơn khoảng ${f(M.T_DROP - Ea.Tobs, 1)} K. Các phản hồi thay đổi nó thêm: không khí ấm hơn chứa nhiều hơi nước hơn, bản thân nó cũng là khí nhà kính; băng và tuyết tan làm giảm suất phản chiếu, nên nhiều ánh sáng mặt trời hơn được hấp thụ. Cả hai đều khuếch đại sự nóng lên.</p>
    `,
    cam: { target: [ST.enhanced - 1.3, 0.1, 0], az: 6, el: 6, dist: 38 }, lit: 'keeling', look: {}, scene: 'enhanced',
    fig: "Carbon dioxide tăng lên",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const K = x => `${x.toFixed(0)} K`;
export const PLATES = {
  cavity: { text: "Một cái hộp kín có một lỗ nhỏ. Ánh sáng đi vào bị hấp thụ một chút ở mỗi lần nảy trước khi tìm được đường ra, nên cái lỗ hấp thụ gần như tất cả: một vật đen.", facts: () => [["phản xạ ngược trở ra", "hầu như không ai"], ["cái nó phát ra phụ thuộc vào", "chỉ nhiệt độ của nó"]] },
  ray: { text: `Một tia đi vào lỗ. Vách bên trong xỉn hấp thụ một nửa những gì chạm vào nó ở mỗi lần nảy.`, facts: () => [["số lần nảy được vẽ", `${M.CAV.bounces}`], ["còn lại sau chúng", `1/${1 / M.CAV_LEFT} = ${f(100 * M.CAV_LEFT)}%`]] },
  glow: { text: "Khi được nung nóng, các vách bức xạ, và những gì ra khỏi lỗ là bức xạ vật đen: phổ của nó chỉ do nhiệt độ quyết định.", facts: () => [["Mặt Trời", `gần một vật đen ở ${S.T} K`]] },
  sphere: { text: `Một quả cầu đen bán kính ${f(M.BALL.r * 100)} cm, nhiệt độ của nó được quét giữa ${M.BALL.lo} K và ${M.BALL.hi} K.`, facts: s => [['T', K(M.ballT(s.c))], ["diện tích 4πr²", `${f(M.BALL_A, 4)} m²`]] },
  rays: { text: "Công suất nó bức xạ, σAT⁴. Các mũi tên lớn lên theo lũy thừa bốn của nhiệt độ.", facts: s => [["L hiện tại", `${f(M.power(M.ballT(s.c), M.BALL_A), 1)} W`], [`ở ${M.BALL.lo} K`, `${f(M.BALL_P_LO)} W`], [`ở ${M.BALL.hi} K`, `${f(M.BALL_P, 0)} W`]] },
  t4: { text: "Công suất trên mỗi mét vuông theo nhiệt độ: σT⁴. Mỗi lần gấp đôi T nhân nó lên 16.", facts: s => [['T', K(M.ballT(s.c))], ['σT⁴', `${f(M.power(M.ballT(s.c)), 0)} W/m²`]] },
  visible: { text: "Dải bước sóng mắt có thể nhìn thấy, từ 0.38 µm (tím) đến 0.75 µm (đỏ).", facts: () => [["đỉnh của Mặt Trời", `${f(M.LMAX_SUN * 1e9, 0)} nm, nằm trong đó`]] },
  fixed: { text: "Các phổ vật đen ở 4000, 5000 và 6000 K, vẽ cùng một thang. Đường cong nóng hơn cao hơn ở mọi bước sóng.", facts: () => M.PL.fixed.map(T => [`đỉnh ở ${T} K`, `${f(M.lmax(T) * 1e9, 0)} nm`]) },
  live: { text: "Một vật đen có nhiệt độ tăng giảm. Nóng hơn: cả đường cong nhô lên và đỉnh của nó dịch sang trái.", facts: s => [['T', K(M.plT(s.c))], ['λmax', `${f(M.lmax(M.plT(s.c)) * 1e9, 0)} nm`]] },
  peak: { text: "Bước sóng của cường độ cực đại, từ định luật Wien: λmax = 2.9 × 10⁻³ m K / T.", facts: s => [['λmax', `${f(M.lmax(M.plT(s.c)) * 1e9, 0)} nm`], ["λmax T", "2.9 × 10⁻³ m K"]] },
  light: { text: `Cùng ánh sáng mặt trời trên bốn bề mặt. Các hạt nảy ngược lại là phần bị tán xạ, suất phản chiếu; phần còn lại bị hấp thụ.`, facts: () => [["chiếu tới mỗi bề mặt", `${M.ALB.I} W/m²`]] },
  ...Object.fromEntries(M.SURF.map(s => [s.key, { text: `${s.name[0].toUpperCase()}${s.name.slice(1)}: suất phản chiếu ${s.a.toFixed(2)}. Cột bên dưới nó là phần được hấp thụ.`, facts: () => [['scattered', `${f(s.a * M.ALB.I, 0)} W/m²`], ['absorbed', `${f((1 - s.a) * M.ALB.I, 0)} W/m²`]] }])),
  black: { text: `Một vật đen ở ${M.EM.T} K: độ phát xạ 1, nhiều nhất mà một bề mặt có thể bức xạ ở nhiệt độ đó.`, facts: () => [['σT⁴', W2(M.EM_BLACK)]] },
  grey: { text: `Một vật xám cùng ${M.EM.T} K với độ phát xạ ${f(M.EM.e, 2)}: nó bức xạ phần đó của công suất một vật đen.`, facts: () => [['eσT⁴', W2(M.EM_GREY)]] },
  sun: { text: "Mặt Trời, bức xạ công suất của nó đều theo mọi hướng.", facts: () => [['luminosity', `${sci(S.L)} W`], ["nhiệt độ bề mặt", `${S.T} K`]] },
  fronts: { text: "Công suất của Mặt Trời đi qua các mặt cầu có bán kính tăng dần. Cùng một công suất trên diện tích lớn hơn: cường độ thấp hơn.", facts: () => [['I', 'L/4πd²']] },
  square: { text: "Các tia đi qua một ô vuông ở khoảng cách d đi qua bốn ô vuông cùng cỡ ở 2d: cường độ bằng một phần tư.", facts: () => [["tại d", 'I'], ["tại 2d", 'I/4'], ["tại 3d", 'I/9']] },
  earth: { text: "Trái Đất quay trong ánh sáng mặt trời. Ngày và đêm chia sẻ những gì nửa được chiếu sáng nhận được.", facts: () => [["hằng số Mặt Trời S", W2(M.S0)], ["trung bình trên mặt cầu, S/4", W2(M.S_MEAN)]] },
  disc: { text: "Cái bóng của Trái Đất: diện tích πR² chắn ánh sáng mặt trời, một phần tư diện tích bề mặt mặt cầu 4πR².", facts: () => [["công suất bị chặn lại", `${sci(M.P_EARTH, 2)} W`]] },
  planet: { text: "Trái Đất với suất phản chiếu của nó nhưng không có khí quyển, đặt ở một nhiệt độ thử để xem nó sẽ đi hướng nào.", facts: s => [['T', K(M.balT(s.c))]] },
  inflow: { text: `Ánh sáng mặt trời lấy trung bình trên mặt cầu, S/4. ${f(100 * al, 0)}% bị tán xạ (suất phản chiếu); phần còn lại bị hấp thụ.`, facts: () => [['S/4', W2(M.S_MEAN)], ["được hấp thụ, (1 − α)S/4", W2(M.S_ABS)]] },
  outflow: { text: "Tia hồng ngoại do bề mặt phát ra, σT⁴ với một vật đen. Nó tăng dốc theo nhiệt độ.", facts: s => [['σT⁴', W2(M.power(M.balT(s.c)))]] },
  absLine: { text: "Công suất hấp thụ trên mỗi mét vuông. Nó không phụ thuộc vào nhiệt độ của hành tinh.", facts: () => [["(1 − α)S/4", W2(M.S_ABS)]] },
  emitCurve: { text: "Công suất phát ra trên mỗi mét vuông bởi một vật đen ở nhiệt độ T.", facts: () => [["tại 255 K", W2(M.power(255))], [`ở ${Ea.Tobs} K`, W2(M.OUT_OBS)]] },
  eq: { text: "Nơi các đường cong cắt nhau: hấp thụ bằng phát ra. Không có khí quyển, Trái Đất sẽ ổn định ở đây.", facts: () => [['T', `${f(M.T_BARE, 1)} K`], ['observed', `${Ea.Tobs} K`]] },
  trial: { text: "Khoảng cách giữa hấp thụ và phát ra ở nhiệt độ thử: công suất ròng. Dưới cân bằng, nó hướng vào và hành tinh ấm lên; trên cân bằng, hướng ra và nó nguội đi.", facts: s => [['T', K(M.balT(s.c))], ["thu vào thuần", `${f(M.net(M.balT(s.c)), 0)} W/m²`]] },
  co2: { text: "O=C=O. Trong dao động uốn, carbon di chuyển một hướng và các oxy hướng kia, nên lưỡng cực điện của phân tử dao động: nó có thể hấp thụ tia hồng ngoại ở tần số đó.", facts: () => [["cộng hưởng uốn", `${f(M.CO2_LAM * 1e6)} µm`], ['frequency', `${sci(M.CO2_F, 1)} Hz`]] },
  n2: { text: "N≡N. Hai nguyên tử giống hệt nhau: kéo giãn liên kết không làm chuyển điện tích nào, nên tia hồng ngoại đi thẳng qua.", facts: () => [["hấp thụ tia hồng ngoại?", 'no']] },
  photons: { text: "Các photon hồng ngoại từ mặt đất. Photon nào khớp với dao động thì bị hấp thụ, phân tử rung mạnh hơn, và một photon được phát lại theo một hướng ngẫu nhiên.", facts: () => [["năng lượng photon hf", `${sci(M.PHOTON_E)} J`]] },
  spectrum: { text: `Tia hồng ngoại mà một bề mặt ${Ea.Tobs} K phát ra, theo bước sóng, có đỉnh gần ${f(M.LMAX_EARTH * 1e6, 0)} µm.`, facts: () => [['λmax', `${f(M.LMAX_EARTH * 1e6)} µm`]] },
  bands: { text: "Các dải hấp thụ chính của các khí nhà kính (gần đúng). Giữa chúng, cửa sổ khí quyển để bức xạ thoát ra.", facts: () => M.BANDS.filter((b, i) => i !== 5).map(b => [b.gas, `${f(b.a)}–${f(b.b)} µm`]) },
  ground: { text: "Bề mặt hấp thụ ánh sáng mặt trời và tia hồng ngoại từ không khí, và bức xạ như một vật đen gần 288 K.", facts: () => [['σT⁴', W2(M.OUT_OBS)]] },
  layer: { text: "Khí quyển: gần như trong suốt với ánh sáng mặt trời, nhưng các khí nhà kính của nó hấp thụ phần lớn tia hồng ngoại và phát lại nó, lên và xuống.", facts: () => [["quay lại bề mặt", W2(M.BACK)], ["một lớp đục sẽ cho", `${f(M.T_ONE, 0)} K`]] },
  sunIn: { text: "Ánh sáng mặt trời sóng ngắn đi qua không khí đến bề mặt.", facts: () => [["được hấp thụ, trên mỗi m²", W2(M.S_ABS)]] },
  irPaths: { text: "Tia hồng ngoại sóng dài: đi lên từ bề mặt, bị hấp thụ trong không khí, phát lại theo cả hai hướng. Một chút thoát thẳng qua cửa sổ.", facts: () => [["bề mặt phát ra", W2(M.OUT_OBS)], ["đến được không gian", W2(M.S_ABS)]] },
  space: { text: "Đỉnh khí quyển. Khi cân bằng, những gì rời đi ở đây bằng ánh sáng mặt trời hấp thụ.", facts: () => [['out', W2(M.S_ABS)]] },
  keeling: { text: "CO₂ trung bình năm tại Đài quan sát Mauna Loa, Hawaii, được đo liên tục từ năm 1958 (NOAA).", facts: s => [['year', `${M.enhYear(s.c).toFixed(0)}`], ['CO₂', `${M.co2At(M.enhYear(s.c)).toFixed(0)} ppm`]] },
  pre: { text: "Mức trước công nghiệp, từ các bọt không khí cổ bị giữ trong băng Nam Cực.", facts: () => [['CO₂', `${M.CO2_PRE} ppm`], [`tăng ${M.KEELING[M.KEELING.length - 1][0]}`, `${f(100 * M.CO2_RISE, 0)}%`]] },
  column: { text: "Một cột không khí. Khi CO₂ tích tụ, nhiều tia hồng ngoại của bề mặt hơn bị hấp thụ và một phần được phát lại xuống dưới.", facts: s => [['CO₂', `${M.co2At(M.enhYear(s.c)).toFixed(0)} ppm`]] },
  thermo: { text: "Bề mặt ấm lên cho đến khi tia hồng ngoại đi ra lại cân bằng với ánh sáng mặt trời hấp thụ.", facts: () => [["e giảm 0.01", `T tăng ${f(M.T_DROP - Ea.Tobs, 1)} K`]] },
};
