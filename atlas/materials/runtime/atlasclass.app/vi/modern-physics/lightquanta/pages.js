// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };

export const PAGES = [
  {
    kicker: "Chương 4", title: "Ánh sáng như các hạt", sub: "vật đen, quang electron, tia X và hiệu ứng Compton",
    body: `
      <p class="lede">Đến năm 1900, ánh sáng là một loại sóng: nó nhiễu xạ, giao thoa và tuân theo các phương trình Maxwell. Rồi một số thí nghiệm không chịu khớp. Mỗi thí nghiệm được giải thích bằng một ý tưởng kì lạ: năng lượng của ánh sáng đến từng khối, các <b>photon</b>, mỗi photon mang</p>
      <div class="eq">${tex(String.raw`E = hf = \frac{hc}{\lambda}, \qquad p = \frac{h}{\lambda}`)}</div>
      <p>với hằng số Planck <i>h</i> = 6.626 × 10<sup>−34</sup> J·s. Trong đơn vị nguyên tử, <i>hc</i> = ${M.HC.toFixed(0)} eV·nm: một photon tím ${M.EX2.lam} nm mang ${f(M.EX2_E, 2)} eV.</p>
      <p>Hình này đi theo các bằng chứng theo thứ tự: ánh sáng của các vật nóng, electron bị bật ra khỏi kim loại, tia X và giới hạn sắc nét của nó, tia X bật khỏi electron như những quả bi-a, và photon biến thành vật chất.</p>`,
    cam: { target: [ST.photo + 0.4, 0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'photons', look: {}, scene: 'photo',
    fig: "Ánh sáng làm bật electron ra khỏi kim loại",
  },
  {
    kicker: '4.1', title: "Bức xạ vật đen", sub: "Lượng tử của Planck",
    body: `
      <p class="lede">Mọi vật đều phát sáng với một phổ được quy định bởi nhiệt độ của nó. Một vật hấp thụ hoàn hảo, một <b>vật đen</b>, phát sáng theo một đường cong phổ quát. Vật càng nóng thì càng sáng ở mọi bước sóng, và đỉnh của nó dịch về bước sóng ngắn hơn: <b>định luật Wien</b>,</p>
      <div class="eq">${tex(String.raw`\lambda_{\max}T = 2.898\times 10^{-3}\ \text{m}\cdot\text{K}`)}</div>
      <p>Công suất toàn phần trên một đơn vị diện tích tăng theo <i>σT</i><sup>4</sup> (Stefan–Boltzmann, σ = 5.670 × 10<sup>−8</sup> W/m<sup>2</sup>·K<sup>4</sup>).</p>
      <p><b>Ví dụ.</b> Bề mặt Mặt Trời ở ${M.SUN_T} K, nên đỉnh của nó ở ${f(M.SUN_PEAK, 0)} nm, trong vùng lam lục, và phát ra ${sci(M.SUN_FLUX)} W từ mỗi mét vuông. Da của bạn, ở ${M.BODY_T} K, có đỉnh ở ${f(M.BODY_PEAK, 2)} μm, trong vùng hồng ngoại, đó là thứ mà camera nhiệt nhìn thấy.</p>
      <p>Vật lí cổ điển chia đều năng lượng cho tất cả các mode của ánh sáng trong một hốc nóng. Bước sóng ngắn có vô số mode, nên nó dự đoán độ sáng tăng không giới hạn về phía tử ngoại (đường cong màu xám): đó là <b>sự khủng hoảng tử ngoại</b>. Năm 1900, Planck tìm ra đường cong đúng bằng cách giả sử năng lượng chỉ được trao đổi theo các lượng tử <i>hf</i>. Một lượng tử bước sóng ngắn tốn nhiều hơn năng lượng nhiệt <i>kT</i> hiện có, nên những mode đó hầu như không bị kích thích, và đường cong đổi chiều đi xuống.</p>`,
    cam: { target: [ST.blackbody - 0.4, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'planck', look: {}, scene: 'blackbody',
    fig: "Đường cong Planck và sự khủng hoảng tử ngoại",
  },
  {
    kicker: '4.2', title: "Hiệu ứng quang điện", sub: "Kmax = hf − φ",
    body: `
      <p class="lede">Ánh sáng chiếu vào một kim loại sạch làm bật các electron ra. Ba sự thật đánh bại bức tranh sóng: dưới một <b>tần số ngưỡng</b> thì không có electron nào thoát ra, dù ánh sáng sáng đến đâu; năng lượng cực đại của các electron phụ thuộc vào tần số, không phụ thuộc vào độ sáng; và chúng thoát ra ngay lập tức, kể cả trong ánh sáng yếu.</p>
      <p>Lời giải thích của Einstein năm 1905: mỗi photon trao toàn bộ năng lượng <i>hf</i> của nó cho một electron, và electron đó phải tiêu tốn ít nhất <b>công thoát</b> φ để thoát ra:</p>
      <div class="eq">${tex(String.raw`K_{\max} = hf - \phi = eV_{\text{stop}}`)}</div>
      <p>Ánh sáng sáng hơn nghĩa là nhiều photon hơn, nên nhiều electron hơn, nhưng không nhanh hơn. Hiệu điện thế hãm <i>V</i><sub>stop</sub> làm dừng các electron nhanh nhất cho ta đo <i>K</i><sub>max</sub>. Vẽ theo <i>f</i>, nó là một đường thẳng có hệ số góc <i>h</i> với mọi kim loại: phép đo <i>h</i> của Millikan năm 1916.</p>
      <p><b>Ví dụ.</b> Natri có φ = ${M.NA.phi} eV. Ngưỡng của nó là <i>f</i><sub>0</sub> = φ/<i>h</i> = ${sci(M.F0)} Hz, hay λ = ${f(M.L0, 0)} nm. Ánh sáng tím ở ${M.EX2.lam} nm:</p>
      <div class="eq">${tex(String.raw`E = \frac{${M.HC.toFixed(0)}\ \text{eV}\cdot\text{nm}}{${M.EX2.lam}\ \text{nm}} = ${M.EX2_E.toFixed(2)}\ \text{eV}, \qquad K_{\max} = ${M.EX2_E.toFixed(2)} - ${M.NA.phi} = ${M.EX2_K.toFixed(2)}\ \text{eV}`)}</div>
      <p>Hiệu điện thế hãm là ${f(M.EX2_K, 2)} V, và các electron nhanh nhất rời đi với ${sci(M.EX2_V, 1)} m/s. Ánh sáng đỏ ở 650 nm (1.91 eV) không giải phóng được electron nào.</p>`,
    cam: { target: [ST.photo + 0.4, 0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'kline', look: {}, scene: 'photo',
    fig: "Kmax tăng theo tần số, không theo độ sáng",
  },
  {
    kicker: '4.3', title: "Tia X", sub: "hiệu ứng quang điện theo chiều ngược lại",
    body: `
      <p class="lede">Trong một ống tia X, các electron được tăng tốc qua hiệu điện thế <i>V</i> đập mạnh vào một bia kim loại. Khi bị hãm lại, chúng phát ra tia X, một phổ liên tục gọi là <i>bremsstrahlung</i>, “bức xạ hãm”, với các vạch sắc nét từ nguyên tử của bia chồng lên trên.</p>
      <p>Phổ dừng đột ngột ở một bước sóng ngắn nhất. Đó là nơi một electron trao toàn bộ động năng <i>eV</i> của nó cho một photon:</p>
      <div class="eq">${tex(String.raw`\lambda_{\min} = \frac{hc}{eV}`)}</div>
      <p><b>Ví dụ.</b> Ở ${M.EX3.kv} kV, λ<sub>min</sub> = ${M.HC.toFixed(0)} eV·nm / ${M.EX3.kv * 1000} eV = ${f(M.EX3_L, 4)} nm, hay ${f(M.EX3_L * 1000, 1)} pm. Tăng hiệu điện thế thì giới hạn dịch về bước sóng ngắn hơn; các vạch của đồng (K<sub>α</sub> ở ${M.CU.ka} nm) vẫn giữ nguyên, vì chúng thuộc về nguyên tử.</p>
      <p>Bước sóng tia X cỡ khoảng cách giữa các nguyên tử, nên một tinh thể hoạt động như một cách tử nhiễu xạ. Các tia phản xạ từ các mặt phẳng liên tiếp, cách nhau <i>d</i>, đi thêm một quãng 2<i>d</i> sin θ, và tăng cường nhau khi quãng đó là một số nguyên lần bước sóng: <b>định luật Bragg</b>,</p>
      <div class="eq">${tex(String.raw`2d\sin\theta = n\lambda`)}</div>
      <p>Tia K<sub>α</sub> của đồng trên muối mỏ (<i>d</i> = ${M.NACL.d} nm) phản xạ ở θ = ${f(M.BRAGG, 1)}° ở bậc một và ${f(M.BRAGG2, 1)}° ở bậc hai.</p>`,
    cam: { target: [ST.xray - 1.0, -0.6, 0], az: 0, el: 4, dist: 38 }, lit: 'cutoff', look: {}, scene: 'xray',
    fig: "Giới hạn sắc nét ở hc/eV",
  },
  {
    kicker: '4.4', title: "Hiệu ứng Compton", sub: "photon mang động lượng",
    body: `
      <p class="lede">Năm 1923, Arthur Compton cho tia X tán xạ trên các electron liên kết yếu trong than chì và thấy tia X tán xạ có bước sóng dài hơn, với độ lệch chỉ phụ thuộc vào góc. Sóng không làm như vậy. Những quả bi-a thì có.</p>
      <p>Coi tia X như một photon có động lượng <i>h</i>/λ va chạm với một electron đứng yên, và bảo toàn năng lượng và động lượng tương đối tính (chương 3). Kết quả:</p>
      <div class="eq">${tex(String.raw`\lambda' - \lambda = \frac{h}{m_e c}(1 - \cos\theta), \qquad \frac{h}{m_e c} = ${M.LC}\ \text{pm}`)}</div>
      <p><b>Ví dụ.</b> Tia X của molypden ở λ = ${M.EX4.lam} pm tán xạ một góc ${M.EX4.th}° rời đi ở ${f(M.EX4_L2, 1)} pm. Năng lượng của chúng giảm từ ${f(M.EX4_E, 2)} keV xuống ${f(M.EX4_E2, 2)} keV; electron giật lùi với ${f(M.EX4_K, 2)} keV còn lại.</p>
      <p>Độ lệch không bao giờ vượt quá 2<i>h</i>/<i>m<sub>e</sub>c</i> = ${f(2 * M.LC, 2)} pm, đó là lí do nó không thấy được với ánh sáng: so với bước sóng 500 nm, nó chỉ là một phần 100,000. (Hình vẽ độ thay đổi bước sóng lớn hơn thực tế rất nhiều.)</p>`,
    cam: { target: [ST.compton - 0.3, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'scattered', look: {}, scene: 'compton',
    fig: "Một photon bật khỏi một electron",
  },
  {
    kicker: '4.5', title: "Sự tạo cặp và sự hủy cặp", sub: "ánh sáng thành vật chất, và ngược lại",
    body: `
      <p class="lede">Một tia gamma có đủ năng lượng, đi qua gần một hạt nhân, có thể biến mất và để lại một electron cùng phản hạt của nó, <b>positron</b>, ở chỗ của nó. Positron có khối lượng của electron và điện tích ngược dấu, nên trong từ trường hai hạt cong theo hai hướng ngược nhau (Anderson đã khám phá ra nó theo cách này năm 1932).</p>
      <p>Photon phải cung cấp cả hai năng lượng nghỉ, nên ngưỡng là</p>
      <div class="eq">${tex(String.raw`E_\gamma \ge 2m_ec^2 = ${M.THRESH.toFixed(3)}\ \text{MeV}`)}</div>
      <p><b>Ví dụ.</b> Một tia gamma ${f(M.EX5.E, 2)} MeV tạo ra một cặp với ${f(M.EX5.E, 2)} − ${M.THRESH.toFixed(3)} = ${f(M.EX5_K, 3)} MeV động năng giữa hai hạt.</p>
      <p>Hạt nhân là cần thiết. Một photon có <i>E</i> = <i>pc</i>, nhưng bất kì cặp hạt có khối lượng nào cũng có <i>E</i> &gt; <i>pc</i>: trong không gian trống, năng lượng và động lượng không thể cùng được bảo toàn. Hạt nhân nhận phần động lượng dư, và nhận năng lượng ít đến mức có thể bỏ qua.</p>
      <p>Điều ngược lại cũng xảy ra. Một positron chậm gặp một electron và cả hai biến mất thành hai tia gamma, mỗi tia ${f(M.ANN_E, 0)} keV, bay ngược chiều nhau để tổng động lượng vẫn bằng không. Máy quét PET xác định vị trí chất đánh dấu bằng cách phát hiện các cặp photon này.</p>`,
    cam: { target: [ST.pair, 0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'pairs', look: {}, scene: 'pair',
    fig: "Một tia gamma trở thành một electron và một positron",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  visible: { text: "Dải ánh sáng nhìn thấy, từ 0.38 đến 0.75 μm. Một ngôi sao gần 6000 K có đỉnh nằm trong dải này.", facts: () => [['violet', "0.38 μm"], ['red', "0.75 μm"]] },
  fixed: { text: "Đường cong Planck ở 4000, 5000 và 6000 K. Mỗi đường nằm trên các đường lạnh hơn ở mọi bước sóng.", facts: () => [["đỉnh, 4000 K", `${M.peakUm(4000).toFixed(3)} μm`], ["đỉnh, 6000 K", `${M.peakUm(6000).toFixed(3)} μm`]] },
  planck: { text: "Định luật Planck ở nhiệt độ hiện tại, được chia tỉ lệ sao cho đỉnh 6000 K bằng 1.", facts: s => { const T = M.bbT(s.c); return [['T', `${T.toFixed(0)} K`], ['λmax', `${M.peakUm(T).toFixed(3)} μm`], ['σT⁴', `${sci(M.SIGMA * T ** 4)} W/m²`]]; } },
  rj: { text: "Định luật Rayleigh–Jeans, câu trả lời của vật lí cổ điển. Đúng ở bước sóng dài, vô lí ở bước sóng ngắn: nó tăng không giới hạn.", facts: () => [["tăng theo", '1/λ⁴']] },
  wien: { text: "Đường mà đỉnh vạch ra khi nhiệt độ thay đổi: λmax T = 2.898 × 10⁻³ m·K.", facts: () => [["Mặt Trời", `${f(M.SUN_PEAK, 0)} nm`], ['skin', `${f(M.BODY_PEAK, 2)} μm`]] },
  plate: { text: "Một bề mặt natri sạch. Một electron cần công thoát để thoát ra.", facts: () => [['φ', `${M.NA.phi} eV`], ['threshold', `${f(M.L0, 0)} nm`]] },
  photons: { text: "Các photon ở tần số hiện tại. Năng lượng của chúng là hf, bất kể độ sáng.", facts: s => { const fq = M.peF(s.c); return [['f', `${(fq / 1e14).toFixed(2)} × 10¹⁴ Hz`], ['λ', `${(M.C / fq * 1e9).toFixed(0)} nm`], ['hf', `${(M.H_EV * fq).toFixed(2)} eV`]]; } },
  electrons: { text: "Các quang electron, mỗi photon bị hấp thụ cho một electron. Những electron nhanh nhất có Kmax = hf − φ.", facts: s => { const k = M.kmax(M.peF(s.c)); return [["Kmax", k > 0 ? `${k.toFixed(2)} eV` : "không có electron nào bị phát ra"]]; } },
  kline: { text: "Kmax theo tần số: một đường thẳng có hệ số góc h, cắt không ở ngưỡng f₀ và kéo dài ngược về −φ.", facts: () => [['slope', "4.14 × 10⁻¹⁵ eV/Hz"], ['f₀', `${(M.F0 / 1e14).toFixed(2)} × 10¹⁴ Hz`]] },
  spectrum: { text: "Phổ của một ống có bia đồng: bremsstrahlung, cộng với các vạch Kα và Kβ của đồng.", facts: s => [['V', `${M.xrV(s.c).toFixed(1)} kV`], ["Kα", `${M.CU.ka} nm`], ["Kβ", `${M.CU.kb} nm`]] },
  cutoff: { text: "Bước sóng ngắn nhất mà ống có thể tạo ra: toàn bộ động năng eV của một electron trong một photon.", facts: s => { const kv = M.xrV(s.c); return [['V', `${kv.toFixed(1)} kV`], ['λmin', `${(M.lmin(kv) * 1000).toFixed(1)} pm`]]; } },
  crystal: { text: "Muối mỏ: các ion natri và clorua trong các mặt phẳng cách nhau 0.282 nm.", facts: () => [['d', `${M.NACL.d} nm`]] },
  bragg: { text: "Hai tia phản xạ từ các mặt phẳng kề nhau. Tia dưới đi xa hơn 2d sin θ (màu xanh lam), và chúng tăng cường nhau khi quãng đó là một số nguyên lần bước sóng.", facts: () => [['λ', `${M.CU.ka} nm`], ["θ, bậc một", `${f(M.BRAGG, 1)}°`], ["θ, bậc hai", `${f(M.BRAGG2, 1)}°`]] },
  incoming: { text: "Một photon tia X đi tới.", facts: () => [['λ', `${M.EX4.lam} pm`], ['E', `${f(M.EX4_E, 2)} keV`]] },
  scattered: { text: "Photon tán xạ, bước sóng dài hơn (độ thay đổi được vẽ lớn hơn thực tế rất nhiều).", facts: s => { const a = M.coAngle(s.c), l = M.EX4.lam + M.dLam(a); return [['θ', `${a}°`], ['λ′', `${l.toFixed(2)} pm`], ['E′', `${(M.HC / l).toFixed(2)} keV`]]; } },
  electron: { text: "Electron, bị đánh bật đi với động lượng và năng lượng mà photon đã mất.", facts: s => { const a = M.coAngle(s.c), l = M.EX4.lam + M.dLam(a); return [['K', `${(M.EX4_E - M.HC / l).toFixed(3)} keV`]]; } },
  shift: { text: "Độ lệch Compton theo góc: bằng không khi đi thẳng, 2.43 pm ở 90°, 4.85 pm khi bật thẳng ngược lại.", facts: s => { const a = M.coAngle(s.c); return [['θ', `${a}°`], ["Δλ", `${M.dLam(a).toFixed(2)} pm`]]; } },
  nucleus: { text: "Một hạt nhân nặng. Nó hấp thụ phần động lượng mà một photon đơn lẻ không thể trao cho một cặp, và hầu như không hấp thụ năng lượng.", facts: () => [] },
  gamma: { text: "Một photon tia gamma, trên ngưỡng tạo cặp.", facts: () => [['E', `${M.EX5.E.toFixed(2)} MeV`], ['threshold', `${M.THRESH.toFixed(3)} MeV`]] },
  pairs: { text: "Electron (màu xanh lam) và positron (màu đỏ), cong theo hai hướng ngược nhau trong từ trường hướng vào trang giấy, và xoắn vào trong khi mất năng lượng.", facts: () => [["năng lượng nghỉ, mỗi hạt", `${M.ME} MeV`], ["K chia sẻ", `${M.EX5_K.toFixed(3)} MeV`]] },
  annihilation: { text: "Một positron chậm gặp một electron. Cả hai biến mất thành hai photon, bay ngược chiều nhau.", facts: () => [["mỗi photon", `${f(M.ANN_E, 0)} keV`], ['λ', `${M.ANN_L.toFixed(2)} pm`]] },
};
