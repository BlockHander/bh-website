// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sciT = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const E1 = M.EX1, E2 = M.EX2, S = M.ST, D = M.DES, H = M.HB;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Tính chất cơ học", sub: "ứng suất, biến dạng và thử kéo",
    body: `
      <p class="lede">Vật liệu cứng đến đâu, chịu tải bao nhiêu thì biến dạng vĩnh viễn, bao nhiêu thì gãy, và nó giãn ra bao xa trên đường đó? Một phép thử trả lời cả bốn câu hỏi.</p>
      <p>Trong một <b>thử kéo</b>, một thanh tròn được kẹp ở hai đầu và kéo với tốc độ đều trong khi máy ghi lực và độ giãn. Hình chạy một phép thử như vậy: thanh dài ra đều, rồi hẹp lại ở một chỗ, gọi là <b>chỗ thắt</b>, và đứt ở đó. Bên cạnh, bản ghi được vẽ thành một <b>đường cong ứng suất–biến dạng</b> (màu đỏ).</p>
      <p>Chương này định nghĩa ứng suất và biến dạng, rồi đọc đường cong: đường đàn hồi và mô-đun của nó, sự co ngang của hệ số Poisson, giới hạn chảy và giới hạn bền kéo, độ dẻo, độ hồi phục đàn hồi và độ dai, ứng suất thực, độ cứng, và cuối cùng là cách các nhà thiết kế biến các kết quả thử phân tán thành một ứng suất làm việc an toàn.</p>`,
    cam: { target: [SC.tensile + 1, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'sscurve', look: {}, scene: 'tensile',
    fig: "Một thử nghiệm kéo",
  },
  {
    kicker: '3.1', title: "Ứng suất và biến dạng", sub: "tải trên mỗi diện tích, độ giãn trên mỗi chiều dài",
    body: `
      <p class="lede">Một thanh dày chịu được nhiều hơn một thanh mỏng, và một thanh dài giãn nhiều hơn một thanh ngắn dưới cùng một tải. Chia bỏ yếu tố kích thước thì ta được các tính chất của chính vật liệu.</p>
      <p><b>Ứng suất kĩ thuật</b> là lực chia cho tiết diện ban đầu, và <b>biến dạng kĩ thuật</b> là độ thay đổi chiều dài chia cho chiều dài ban đầu:</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{F}{A_0},\qquad \varepsilon = \frac{l_i - l_0}{l_0} = \frac{\Delta l}{l_0}`)}</div>
      <p>Ứng suất tính bằng pascal; 1 MPa = 10<sup>6</sup> N/m<sup>2</sup> = 1 N/mm<sup>2</sup>. Biến dạng không có đơn vị; nó thường được cho bằng phần trăm.</p>
      <p>Hình cho thấy ba cách đặt tải lên một khối lập phương. <b>Kéo</b> làm nó giãn ra; <b>nén</b> là cũng như vậy nhưng lực đổi chiều, cho ứng suất âm. Trong <b>cắt</b> (màu đỏ), các lực song song với các mặt: <b>ứng suất cắt</b> là τ = <i>F</i>/<i>A</i><sub>0</sub> trên mặt mà chúng tác dụng, và <b>biến dạng cắt</b> là γ = tan θ, tang của góc mà khối nghiêng đi. Xoắn một trục (<b>xoắn</b>) cũng là cắt.</p>`,
    cam: { target: [SC.loads, 0.4, 0], az: 8, el: 12, dist: 30 }, lit: 'shear', look: {}, scene: 'loads',
    fig: "Kéo, nén và cắt",
  },
  {
    kicker: '3.2', title: "Biến dạng đàn hồi", sub: "Định luật Hooke và mô-đun",
    body: `
      <p class="lede">Ở biến dạng nhỏ, hầu hết kim loại tuân theo <b>định luật Hooke</b>: ứng suất tỉ lệ với biến dạng, và thanh bật trở lại hoàn toàn khi bỏ tải.</p>
      <div class="eq">${tex(String.raw`\sigma = E\varepsilon`)}</div>
      <p><i>E</i> là <b>mô-đun đàn hồi</b>, hay mô-đun Young: độ dốc của đường đàn hồi, độ cứng của vật liệu. Nó bắt nguồn từ các liên kết: đường cong lực–khoảng cách càng dốc tại <i>r</i><sub>0</sub> (Chương 1) thì <i>E</i> càng cao.</p>
      <table class="data"><tr><th>kim loại</th><th><i>E</i> (GPa)</th><th><i>G</i> (GPa)</th><th>ν</th></tr>
        ${M.MODULI.map(([n, e, g, nu]) => `<tr><td>${n}</td><td>${e}</td><td>${g}</td><td>${nu.toFixed(2)}</td></tr>`).join('')}</table>
      <p>Hình đặt tải lên các thanh thép, đồng và nhôm với cùng ứng suất ${M.ELAST.sigma} MPa: nhôm, có mô-đun bằng một phần ba của thép, giãn dài gấp ba lần.</p>
      <p><b>Ví dụ.</b> Một thanh đồng dài ${E1.L0} mm được kéo đến ${E1.sigma} MPa, trong vùng đàn hồi của nó. Độ giãn của nó:</p>
      <div class="eq">${tex(String.raw`\Delta l = \frac{\sigma l_0}{E} = \frac{(${E1.sigma}\ \text{MPa})(${E1.L0}\ \text{mm})}{${E1.E}\times10^{3}\ \text{MPa}} = ${f(M.EX1_DL)}\ \text{mm}`)}</div>`,
    cam: { target: [SC.elastic + 1.5, 0, 0], az: 0, el: 4, dist: 38 }, lit: 'e_aluminum', look: {}, scene: 'elastic',
    fig: "Ba mô-đun dưới cùng một ứng suất",
  },
  {
    kicker: '3.3', title: "Hệ số Poisson", sub: "bị kéo dài ra thì nó mảnh đi",
    body: `
      <p class="lede">Kéo giãn một thanh thì nó hẹp lại. Tỉ số giữa biến dạng ngang và biến dạng dọc là <b>hệ số Poisson</b>:</p>
      <div class="eq">${tex(String.raw`\nu = -\frac{\varepsilon_x}{\varepsilon_z}`)}</div>
      <p>Dấu trừ làm ν dương: ε<sub><i>x</i></sub> âm khi kéo. Hầu hết kim loại có ν khoảng từ 0.25 đến 0.35. Với vật liệu đẳng hướng, mô-đun cắt suy ra từ <i>E</i> và ν:</p>
      <div class="eq">${tex(String.raw`G = \frac{E}{2(1+\nu)}`)}</div>
      <p><b>Ví dụ.</b> Một hình trụ đồng thau đường kính ${E2.d0} mm được kéo dọc theo trục cho đến khi đường kính của nó co lại ${f(-E2.dd * 1000, 1)} µm. Đồng thau: ν = ${E2.nu}, <i>E</i> = ${E2.E} GPa. Lực là bao nhiêu?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\varepsilon_x &= \frac{${sciT(E2.dd, 2)}}{${E2.d0}} = ${sciT(E2.ex, 2)}\\ \varepsilon_z &= -\frac{\varepsilon_x}{\nu} = ${sciT(E2.ez, 3)}\\ \sigma &= E\varepsilon_z = (${E2.E}\times10^{3})(${sciT(E2.ez, 3)}) = ${f(E2.sigma, 1)}\ \text{MPa}\\ F &= \sigma\,\frac{\pi d_0^2}{4} = ${f(E2.F, 0)}\ \text{N}\end{aligned}`)}</div>
      <p>Hình vẽ các biến dạng lớn gấp 200 lần thực tế; ở đúng tỉ lệ thì sự thay đổi không nhìn thấy được.</p>`,
    cam: { target: [SC.poisson, 0, 0], az: 16, el: 12, dist: 24 }, lit: 'lateral', look: {}, scene: 'poisson',
    fig: "Dài ra và hẹp lại",
  },
  {
    kicker: '3.4', title: "Biến dạng dẻo", sub: "giới hạn chảy và giới hạn bền kéo",
    body: `
      <p class="lede">Qua một điểm nào đó, thanh không còn bật trở lại. Biến dạng <b>dẻo</b> vĩnh viễn đó là các nguyên tử trượt sang những nguyên tử lân cận mới, do các lệch mạng mang đi (Chương 2).</p>
      <p>Ở hầu hết kim loại, sự chuyển từ đàn hồi sang dẻo diễn ra dần dần, nên <b>giới hạn chảy</b> σ<sub><i>y</i></sub> được định nghĩa theo quy ước: vẽ một đường có độ dốc <i>E</i> xuất phát từ ε = 0.002 (<b>độ lệch 0.2%</b>, màu xanh trong hình nhỏ bên phải, phóng to 1% biến dạng đầu tiên) và đọc điểm nó cắt đường cong. Với loại thép giả định này, σ<sub><i>y</i></sub> = ${f(M.SY, 0)} MPa.</p>
      <p>Khi biến dạng dẻo tăng, kim loại trở nên bền hơn (<b>biến cứng</b>, Chương 4), và ứng suất tiếp tục tăng đến cực đại, là <b>giới hạn bền kéo</b>: ở đây TS = ${f(M.SU, 0)} MPa tại ε = ${f(M.EU)}. Tại đó thanh bắt đầu thắt lại. Mọi độ giãn tiếp theo tập trung ở chỗ thắt, tải mà nó chịu được giảm xuống, và nó đứt tại ε = ${f(S.ef)}.</p>
      <p>Thiết kế dùng giới hạn chảy: một chi tiết đã chảy thì đã hỏng chức năng của nó. Giới hạn bền kéo là mức lớn nhất mà một kết cấu chịu được trước khi bắt đầu vỡ ra.</p>`,
    cam: { target: [SC.curve + 2.5, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'yield', look: {}, scene: 'curve',
    fig: "Đọc đường cong ứng suất–biến dạng",
  },
  {
    kicker: '3.5', title: "Độ dẻo, độ hồi phục đàn hồi và độ dai", sub: "giãn được bao xa, và bao nhiêu năng lượng",
    body: `
      <p class="lede"><b>Độ dẻo</b> là lượng biến dạng dẻo mà vật liệu chịu được trước khi đứt. Nó được báo cáo theo hai cách:</p>
      <div class="eq">${tex(String.raw`\%\text{EL} = \frac{l_f - l_0}{l_0}\times100,\qquad \%\text{RA} = \frac{A_0 - A_f}{A_0}\times100`)}</div>
      <p>Với loại thép này, %EL = ${f(M.PCT_EL, 0)}% (biến dạng dẻo tại điểm đứt). Một mẫu đường kính ${M.RA.d0} mm đứt với chỗ thắt ${f(M.RA.df, 1)} mm có %RA = ${f(M.PCT_RA, 0)}%. Vật liệu có độ giãn dài dưới khoảng 5% được gọi là <b>giòn</b>.</p>
      <p><b>Độ hồi phục đàn hồi</b> (màu đỏ, trong hình nhỏ) là năng lượng mà vật liệu hấp thụ một cách đàn hồi và trả lại khi bỏ tải, là diện tích dưới phần đàn hồi:</p>
      <div class="eq">${tex(String.raw`U_r = \frac{\sigma_y^2}{2E} = \frac{(${f(M.SY, 0)})^2}{2(${S.E / 1000}\times10^{3})} = ${f(M.RESIL, 3)}\ \text{MJ/m}^3`)}</div>
      <p><b>Độ dai</b> (màu xanh) là năng lượng để làm đứt, cả diện tích dưới đường cong: ${f(M.TOUGH, 0)} MJ/m<sup>3</sup> với loại thép này. Vật liệu gốm giả định bên cạnh gần bền bằng, nhưng đứt gần như không có diện tích dưới đường của nó: ${f(M.BRITTLE_TOUGH, 2)} MJ/m<sup>3</sup>. Vật liệu dai cần cả độ bền lẫn độ dẻo.</p>`,
    cam: { target: [SC.areas + 2.5, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'tough', look: {}, scene: 'areas',
    fig: "Độ hồi phục đàn hồi và độ dai là các diện tích",
  },
  {
    kicker: '3.6', title: "Ứng suất thực và biến dạng thực", sub: "tải chia cho diện tích thật sự có mặt",
    body: `
      <p class="lede">Ứng suất kĩ thuật chia cho diện tích ban đầu. Sau khi thắt, diện tích thực nhỏ hơn nhiều, nên đường cong đi xuống không có nghĩa là kim loại đang yếu đi; đó là chỗ thắt chịu tải trên một lượng kim loại ngày càng ít.</p>
      <p><b>Ứng suất thực</b> dùng diện tích tức thời <i>A<sub>i</sub></i>; <b>biến dạng thực</b> cộng từng độ giãn nhỏ chia cho chiều dài hiện tại. Trước khi thắt, với thể tích được bảo toàn,</p>
      <div class="eq">${tex(String.raw`\sigma_T = \frac{F}{A_i} = \sigma(1+\varepsilon),\qquad \varepsilon_T = \ln\frac{l_i}{l_0} = \ln(1+\varepsilon)`)}</div>
      <p>Đường cong thực (màu đỏ) tiếp tục tăng cho đến khi đứt. Trong vùng dẻo cho đến lúc thắt, nó thường được khớp bằng <b>phương trình Hollomon</b>,</p>
      <div class="eq">${tex(String.raw`\sigma_T = K\varepsilon_T^{\,n}`)}</div>
      <p>trong đó <i>n</i> là <b>số mũ biến cứng</b>. Loại thép này có <i>K</i> = ${S.K} MPa và <i>n</i> = ${S.n}. Sự thắt bắt đầu khi ε<sub><i>T</i></sub> = <i>n</i>: tại giới hạn bền kéo, ứng suất thực là ${f(M.SUT, 0)} MPa so với ứng suất kĩ thuật ${f(M.SU, 0)} MPa.</p>`,
    cam: { target: [SC.true, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'truecurve', look: {}, scene: 'true',
    fig: "Ứng suất thực và ứng suất kĩ thuật",
  },
  {
    kicker: '3.7', title: "Độ cứng", sub: "khả năng chống lại một vết lõm nhỏ",
    body: `
      <p class="lede"><b>Độ cứng</b> đo khả năng chống biến dạng dẻo cục bộ. Một mũi đâm cứng được ép vào bề mặt dưới một tải định trước và kích thước hoặc độ sâu của vết lõm được đo: vết lõm càng nhỏ thì vật liệu càng cứng. Phép thử này nhanh, rẻ và gần như không phá hủy.</p>
      <p>Trong phép thử <b>Brinell</b>, một viên bi ${H.D} mm được ép vào, thường dưới ${H.P} kg với thép, và đường kính vết lõm <i>d</i> được đo:</p>
      <div class="eq">${tex(String.raw`\text{HB} = \frac{2P}{\pi D\left(D - \sqrt{D^2 - d^2}\right)}`)}</div>
      <p>với <i>P</i> tính bằng kilôgam và <i>D</i>, <i>d</i> tính bằng milimét. Vết lõm ${f(H.d, 1)} mm cho HB = ${f(M.HB_VAL, 0)}.</p>
      <p>Phép thử <b>Rockwell</b> đọc độ sâu từ một tải nhỏ và một tải lớn trên nhiều thang (HRB, HRC); các phép thử độ cứng tế vi <b>Vickers</b> và <b>Knoop</b> dùng một chóp kim cương và tải nhỏ, cho các lớp mỏng hoặc từng hạt riêng lẻ.</p>
      <p>Độ cứng đi theo độ bền. Với hầu hết thép, TS (MPa) ≈ ${M.TS_HB} × HB, nên loại thép này sẽ có giới hạn bền kéo gần ${f(M.TS_HB * M.HB_VAL, 0)} MPa.</p>`,
    cam: { target: [SC.hardness, 1, 0], az: 18, el: 22, dist: 34 }, lit: 'dent', look: {}, scene: 'hardness',
    fig: "Phép thử độ cứng Brinell",
  },
  {
    kicker: '3.8', title: "Sự biến thiên và thiết kế", sub: "từ các phép thử phân tán đến ứng suất làm việc an toàn",
    body: `
      <p class="lede">Hai mươi phép thử kéo cùng một loại thép không cho ra một con số duy nhất. Các mẫu khác nhau ở những chi tiết rất nhỏ, và các thiết lập thử cũng vậy. Hình vẽ hai mươi kết quả giả định: trung bình ${f(M.TEST_MEAN, 0)} MPa, độ lệch chuẩn ${f(M.TEST_SD, 0)} MPa.</p>
      <p>Thiết kế phải tính đến sự phân tán đó, đến các tải lớn hơn dự kiến, và đến hậu quả của sự hỏng. Nó làm điều này bằng một <b>hệ số an toàn</b> <i>N</i>, chia giới hạn chảy để được <b>ứng suất làm việc</b>:</p>
      <div class="eq">${tex(String.raw`\sigma_w = \frac{\sigma_y}{N}`)}</div>
      <p><i>N</i> thường nằm giữa 1.2 và 4: nhỏ hơn khi tải và vật liệu đã biết rõ và khối lượng quan trọng, lớn hơn khi hỏng hóc sẽ tốn kém hoặc nguy hiểm.</p>
      <p><b>Ví dụ.</b> Một thanh thép có σ<sub><i>y</i></sub> = ${D.sy} MPa phải chịu ${(D.F / 1000).toFixed(0)} kN khi kéo với <i>N</i> = ${D.N}. Đường kính tối thiểu của nó:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\sigma_w &= \frac{${D.sy}}{${D.N}} = ${D.sw}\ \text{MPa}\\ d &= 2\sqrt{\frac{F}{\pi\sigma_w}} = 2\sqrt{\frac{${D.F}\ \text{N}}{\pi(${D.sw}\ \text{N/mm}^2)}} = ${f(D.d, 1)}\ \text{mm}\end{aligned}`)}</div>`,
    cam: { target: [SC.design, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'working', look: {}, scene: 'design',
    fig: "Độ phân tán của phép thử và ứng suất làm việc",
  },
];

const r0 = x => x.toFixed(0);
export const PLATES = {
  specimen: { text: "Một mẫu kéo tròn: đoạn đo hẹp nằm giữa hai đầu dày được giữ trong các ngàm kẹp. Thể tích của nó không đổi khi giãn ra, nên nó hẹp lại.", facts: s => { const e = M.tensE(M.U(s, 'tensile')); return [['strain', f(e, 3)], ['necking', e > M.EU ? 'yes' : "chưa"]]; } },
  pull: { text: "Lực, kéo hai ngàm kẹp ra xa nhau với tốc độ đều.", facts: s => { const u = M.U(s, 'tensile'), e = M.tensE(u); return [['σ', M.broken(u) ? 'broken' : `${r0(M.sigmaEng(e))} MPa`]]; } },
  sscurve: { text: "Bản ghi của phép thử: ứng suất kĩ thuật theo biến dạng kĩ thuật, được vẽ khi thanh giãn ra.", facts: () => [['σ_y', `${r0(M.SY)} MPa`], ['TS', `${r0(M.SU)} MPa`], ["biến dạng khi đứt gãy", f(S.ef)]] },
  tension: { text: "Kéo: các lực kéo dọc theo trục. Khối lập phương dài ra và, giữ nguyên thể tích, hẹp lại.", facts: () => [['σ', "F/A₀ > 0"]] },
  compression: { text: "Nén: các lực đẩy dọc theo trục. Ứng suất và biến dạng đều âm.", facts: () => [['σ', "F/A₀ < 0"]] },
  shear: { text: "Cắt: các lực bằng nhau và ngược chiều dọc theo mặt trên và mặt dưới. Khối lập phương nghiêng đi một góc θ.", facts: () => [['τ', 'F/A₀'], ['γ', "tan θ"]] },
  ...Object.fromEntries(M.ELAST.metals.map(n => [`e_${n}`, { text: `${n[0].toUpperCase() + n.slice(1)} dưới ${M.ELAST.sigma} MPa. Biến dạng bằng ứng suất chia cho mô-đun.`, facts: () => [['E', `${M.mod(n)[1]} GPa`], ['ε', `${(M.elastStrain(n) * 1000).toFixed(2)} × 10⁻³`], ["độ giãn của 1 m", `${(M.elastStrain(n) * 1000).toFixed(2)} mm`]] }])),
  cylinder: { text: "Hình trụ đồng thau của ví dụ. Hình mờ là hình dạng ban đầu của nó.", facts: () => [['ν', `${E2.nu}`], ['E', `${E2.E} GPa`]] },
  axial: { text: "Biến dạng dọc, theo hướng kéo.", facts: () => [['ε_z', `${(E2.ez * 1e4).toFixed(2)} × 10⁻⁴`]] },
  lateral: { text: "Biến dạng ngang: đường kính co lại ν lần biến dạng dọc trục.", facts: () => [['ε_x', `${(E2.ex * 1e4).toFixed(2)} × 10⁻⁴`]] },
  fullcurve: { text: "Đường cong ứng suất–biến dạng kĩ thuật của một loại thép cacbon thấp đã ủ giả định: đàn hồi, rồi dẻo có biến cứng, rồi thắt cho đến khi đứt.", facts: () => [['E', `${S.E / 1000} GPa`], ["K, n", `${S.K} MPa, ${S.n}`]] },
  yield: { text: "Cách dựng độ lệch 0.2% trong 1% biến dạng đầu tiên: một đường có độ dốc E xuất phát từ ε = 0.002 cắt đường cong tại giới hạn chảy.", facts: () => [['σ_y', `${r0(M.SY)} MPa`], ["tại ε", f(M.EY, 4)]] },
  uts: { text: "Giới hạn bền kéo: ứng suất kĩ thuật cao nhất. Chỗ thắt bắt đầu từ đây.", facts: () => [['TS', `${r0(M.SU)} MPa`], ["tại ε", f(M.EU, 3)]] },
  fracture: { text: "Thanh đứt ở chỗ thắt.", facts: () => [['ε_f', f(S.ef)], ['%EL', `${r0(M.PCT_EL)}%`]] },
  tough: { text: "Độ dai: năng lượng hấp thụ trên mỗi thể tích cho đến khi đứt, cả diện tích dưới đường cong.", facts: () => [['toughness', `${r0(M.TOUGH)} MJ/m³`]] },
  resil: { text: "Độ hồi phục đàn hồi: năng lượng dự trữ đàn hồi trên mỗi thể tích, được lấy lại khi bỏ tải.", facts: () => [['U_r', `${f(M.RESIL, 3)} MJ/m³`]] },
  brittle: { text: "Một vật liệu gốm giòn giả định: bền, cứng và đàn hồi cho đến tận khi đứt.", facts: () => [['E', `${M.BRITTLE.E / 1000} GPa`], ['strength', `${M.BRITTLE.sf} MPa`], ['toughness', `${f(M.BRITTLE_TOUGH, 2)} MJ/m³`]] },
  eng: { text: "Ứng suất kĩ thuật, F/A₀: giảm sau giới hạn bền kéo vì chỗ thắt chịu tải trên diện tích nhỏ hơn.", facts: () => [['max', `${r0(M.SU)} MPa`]] },
  truecurve: { text: "Ứng suất thực, F/Aᵢ, theo biến dạng thực: tăng suốt đường. Sau chỗ thắt, nó được vẽ theo định luật Hollomon kéo dài.", facts: () => [['K', `${S.K} MPa`], ['n', `${S.n}`], ["σ_T lúc thắt", `${r0(M.SUT)} MPa`]] },
  block: { text: "Mẫu thử: bề mặt của nó phải phẳng và nhẵn để đo được vết lõm.", facts: () => [] },
  indenter: { text: "Một viên bi thép tôi hoặc cacbua vonfram, được ép vào dưới một tải cố định trong một thời gian định trước.", facts: () => [['D', `${H.D} mm`], ['P', `${H.P} kg`]] },
  dent: { text: "Vết lõm để lại, được đo ngang qua bằng kính hiển vi.", facts: () => [['d', `${H.d} mm`], ['HB', r0(M.HB_VAL)]] },
  tests: { text: "Hai mươi phép thử giới hạn chảy của một loại thép (kết quả giả định), xếp chồng theo từng khoảng 10 MPa.", facts: () => [['mean', `${r0(M.TEST_MEAN)} MPa`], ["độ lệch chuẩn", `${r0(M.TEST_SD)} MPa`]] },
  mean: { text: "Giới hạn chảy được dùng trong thiết kế.", facts: () => [['σ_y', `${D.sy} MPa`]] },
  rod: { text: "Thanh đang được tính kích thước.", facts: () => [['F', `${D.F / 1000} kN`], ['d', `${f(D.d, 1)} mm`]] },
  working: { text: "Ứng suất làm việc: giới hạn chảy chia cho hệ số an toàn.", facts: () => [['N', `${D.N}`], ['σ_w', `${D.sw} MPa`]] },
};
