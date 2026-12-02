// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);           // the same, for inside tex
// scientific notation: HTML, and the same inside tex
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const nuc = (A, Z, s) => `<sup>${A}</sup><sub>${Z}</sub>${s}`;
const L = M.LEVELS;

export const PAGES = [
  {
    kicker: "Chương 19", title: "Vật lý hiện đại", sub: "photon, nguyên tử và hạt nhân",
    body: `
      <p class="lede">Vào khoảng năm 1900, ánh sáng và nguyên tử thôi không cư xử như vật lí về sóng và hạt tiên đoán. Hóa ra ánh sáng đến theo từng cục năng lượng. Hóa ra electron trong nguyên tử chỉ nằm ở một số mức nhất định. Hóa ra hạt nhân vỡ ra vào những thời điểm ngẫu nhiên.</p>
      <p>Trong hình, electron của một nguyên tử hydro nhảy từ mức 3 xuống mức 2. Nó mất ${f(M.dE(3, 2), 2)} eV, và năng lượng đó rời đi dưới dạng một photon duy nhất có bước sóng ${f(M.lamOf(M.dE(3, 2)), 0)} nm: ánh sáng đỏ. Mọi nguyên tử hydro ở bất kì đâu trong vũ trụ đều phát ra đúng màu này, và các nhà thiên văn nhờ đó tìm thấy hydro trong các ngôi sao.</p>
      <p>Chương này theo dõi ý tưởng ấy từ ánh sáng đến hạt nhân: photon và sóng vật chất, các mức năng lượng của nguyên tử và các phổ mà chúng tạo ra, ánh phát sáng của vật nóng, ánh sáng làm bật electron ra khỏi kim loại, photon bật ra khỏi electron, và chính hạt nhân, thứ giải phóng năng lượng khi nó tách ra, hợp lại hoặc phân rã.</p>`,
    cam: { target: [ST.spec + 0.1, -1.0, 0], az: 10, el: 6, dist: 30 }, lit: 'emitted', look: {}, scene: 'spec',
    fig: "Một electron nhảy xuống một mức",
  },
  {
    kicker: '19.1', title: "Thuyết lượng tử và lưỡng tính sóng–hạt", sub: "ánh sáng đến theo từng photon, vật chất có bước sóng",
    body: `
      <p class="lede">Ánh sáng là sóng: nó nhiễu xạ và giao thoa. Nhưng nó được hấp thụ và phát ra theo từng cục, gọi là <b>photon</b>. Một photon không có khối lượng và không mang điện, và mang một năng lượng do tần số của nó quyết định:</p>
      <div class="eq">${tex(String.raw`E = hf = \frac{hc}{\lambda}`)}</div>
      <p><i>h</i> là hằng số Planck, ${sci(M.H)} J·s hay ${sci(M.H_EV)} eV·s. Tính theo eV và nm, <i>hc</i> = ${M.HC} eV·nm, nhờ đó ta tính nhanh được năng lượng photon.</p>
      <p><b>Ví dụ.</b> Ánh sáng lục có bước sóng ${M.PH.lam} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f &= \frac{c}{\lambda} = ${ts(M.PH_F)}\ \text{Hz} \\ E &= hf = ${M.PH_E.toFixed(2)}\ \text{eV}\end{aligned}`)}</div>
      <p>Kết quả như nhau khi tính từ <i>hc</i>/λ = ${M.HC}/${M.PH.lam}. Trong thủy tinh (<i>n</i> = ${M.PH.n.toFixed(2)}) photon chậm lại còn <i>c</i>/<i>n</i> = ${sci(M.PH_V)} m/s và bước sóng của nó ngắn đi còn ${f(M.PH_LAMG, 0)} nm, nhưng tần số, và do đó năng lượng, vẫn như cũ.</p>
      <p>Một photon cũng mang động lượng, <i>p</i> = <i>h</i>/λ. De Broglie đảo ngược điều này: mọi hạt có động lượng <i>p</i> đều có một bước sóng</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{p}`)}</div>
      <p>Một electron chuyển động với tốc độ ${sci(M.EL.v)} m/s có <i>p</i> = ${sci(M.EL_P)} kg·m/s và λ = ${sci(M.EL_LAM)} m, cỡ khoảng cách giữa các nguyên tử trong tinh thể, nên tinh thể làm nhiễu xạ electron. Một quả bóng chày (${M.BALL.m} kg ở tốc độ ${f(M.BALL.v, 0)} m/s) có λ = ${sci(M.BALL_LAM)} m, nhỏ đến mức không bao giờ thấy được.</p>
      <p>Bắn từng electron một vào hai khe. Mỗi electron rơi xuống một điểm duy nhất, như một hạt. Nhưng các điểm ấy dần tạo thành vân sáng và vân tối, đúng ở chỗ một sóng đi qua cả hai khe sẽ giao thoa. Không bức tranh nào một mình là toàn bộ sự thật: đây là <b>lưỡng tính sóng–hạt</b>. Thuyết lượng tử còn nói rằng năng lượng của một hệ liên kết, chẳng hạn một electron bị giữ trong nguyên tử, chỉ có thể nhận một số giá trị nhất định.</p>`,
    cam: { target: [ST.dual - 0.3, 0.3, 0], az: 4, el: 6, dist: 30 }, lit: 'screen', look: {}, scene: 'dual',
    fig: "Các electron tạo vân giao thoa từng hạt một",
  },
  {
    kicker: '19.2', title: "Mẫu Bohr về cấu trúc nguyên tử", sub: "những quỹ đạo chứa vừa số nguyên lần bước sóng",
    body: `
      <p class="lede">Nguyên tử gồm một hạt nhân nhỏ bé, đặc, chứa proton và neutron, với các electron xung quanh. Một hạt nhân được viết là <sup><i>A</i></sup><sub><i>Z</i></sub>X: <i>Z</i> là số proton (cho biết nguyên tố nào), <i>A</i> là số proton cộng số neutron. Các đồng vị của một nguyên tố có cùng <i>Z</i> và khác <i>A</i>. Một nguyên tử có số electron nhiều hơn hoặc ít hơn số proton là một ion.</p>
      <p>Trong mẫu Bohr của hydro, electron chuyển động tròn quanh proton, và lực Coulomb là thứ giữ nó quay:</p>
      <div class="eq">${tex(String.raw`\frac{k e^2}{r^2} = \frac{m v^2}{r}`)}</div>
      <p>Chỉ một số đường tròn được phép: những đường có chu vi bằng một số nguyên lần bước sóng de Broglie của electron, để sóng của nó khép kín thành một sóng dừng:</p>
      <div class="eq">${tex(String.raw`2\pi r = n\lambda, \quad n = 1, 2, 3, \dots`)}</div>
      <p><b>Ví dụ.</b> Quỹ đạo nhỏ nhất có <i>r</i> = ${sci(M.R1)} m. Giải phương trình lực để tìm tốc độ, rồi tìm bước sóng:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v &= \sqrt{\frac{k e^2}{m r}} = ${ts(M.bohrV(1))}\ \text{m/s} \\ \lambda &= \frac{h}{mv} = ${ts(M.bohrLam(1))}\ \text{m} \\ 2\pi r &= ${ts(2 * Math.PI * M.R1)}\ \text{m}\end{aligned}`)}</div>
      <p>Chu vi bằng một bước sóng: đây là quỹ đạo <i>n</i> = 1. Các quỹ đạo tiếp theo có bán kính gấp 4 và 9 lần, và chứa vừa 2 và 3 bước sóng.</p>
      <p>Mỗi quỹ đạo được phép có năng lượng riêng. Với hydro:</p>
      <table class="data">
        <tr><th><i>n</i></th>${L.map((_, i) => `<td>${i + 1}</td>`).join('')}<td>∞</td></tr>
        <tr><th><i>E</i> (eV)</th>${L.map(e => `<td>${f(e, 2)}</td>`).join('')}<td>0</td></tr>
      </table>
      <p>Các năng lượng âm vì electron bị liên kết: số không ứng với một electron vừa thoát khỏi nguyên tử. Mẫu này ở đây chỉ được dùng cho các mức năng lượng; nó không nói gì về hình dạng của các orbital.</p>`,
    cam: { target: [ST.bohr - 0.6, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'orbit', look: {}, scene: 'bohr',
    fig: "Các quỹ đạo chứa 1, 2 và 3 bước sóng",
  },
  {
    kicker: '19.3', title: "Phổ phát xạ và phổ hấp thụ", sub: "một photon cho mỗi bước nhảy giữa các mức",
    body: `
      <p class="lede">Một electron trong nguyên tử chỉ có thể đổi mức bằng cách nhận hoặc mất đúng phần năng lượng giữa hai mức. Khi nó làm vậy bằng ánh sáng, một photon mang năng lượng đó:</p>
      <div class="eq">${tex(String.raw`hf = \frac{hc}{\lambda} = \Delta E = |E_\text{upper} - E_\text{lower}|`)}</div>
      <p>Một <b>giản đồ mức năng lượng</b> vẽ mỗi mức như một nấc ở đúng năng lượng của nó. Tụt xuống một nấc thì <b>phát</b> một photon; leo lên một nấc thì <b>hấp thụ</b> một photon, và chỉ photon có năng lượng khớp với một khoảng cách mới bị hấp thụ. Các photon khác đi thẳng qua.</p>
      <p><b>Ví dụ.</b> Trong hình, một nguyên tử hydro bắt đầu với electron ở mức 2:</p>
      <table class="data">
        <tr><th>bước nhảy</th><th>Δ<i>E</i> (eV)</th><th>λ = ${M.HC}/Δ<i>E</i> (nm)</th><th></th></tr>
        ${M.SPEC_STEPS.map(([a, b]) => `<tr><td>${a} → ${b}</td><td>${f(M.dE(a, b), 2)}</td><td>${f(M.lamOf(M.dE(a, b)), 0)}</td><td>${b > a ? "bị hấp thụ, lục lam" : M.lamOf(M.dE(a, b)) > 700 ? "được phát ra, hồng ngoại" : "được phát ra, đỏ"}</td></tr>`).join('')}
      </table>
      <p>Năng lượng thu vào, ${f(M.dE(2, 4), 2)} eV, bằng năng lượng phát ra trong hai lần tụt xuống, ${f(M.dE(4, 3), 2)} + ${f(M.dE(3, 2), 2)}.</p>
      <p>Một chất khí nóng của một nguyên tố chỉ phát sáng ở các bước sóng ứng với những bước nhảy của riêng nó: một <b>phổ phát xạ</b> gồm các vạch sáng. Ánh sáng trắng chiếu qua một chất khí lạnh của cùng nguyên tố đó mất đi đúng những bước sóng ấy: một <b>phổ hấp thụ</b>, các vạch tối trên một dải liên tục. Mỗi nguyên tố có một bộ mức riêng, nên các vạch của nó cho biết đó là nguyên tố nào.</p>
      <p>Năng lượng để tách hẳn electron ra là <b>năng lượng ion hóa</b>. Nó lớn nhất khi tính từ trạng thái cơ bản: ${f(M.IONIZE, 1)} eV đối với hydro từ <i>n</i> = 1, chỉ ${f(-L[1], 2)} eV từ <i>n</i> = 2.</p>`,
    cam: { target: [ST.spec + 0.1, -1.0, 0], az: 0, el: 4, dist: 30 }, lit: 'levels', look: {}, scene: 'spec',
    fig: "Hấp thụ một photon, phát ra hai",
  },
  {
    kicker: '19.4', title: "Bức xạ vật đen", sub: "ánh phát sáng của một vật nóng chỉ phụ thuộc vào nhiệt độ của nó",
    body: `
      <p class="lede">Một <b>vật đen</b> hấp thụ toàn bộ bức xạ chiếu vào nó. Khi bị nung nóng, nó phát sáng với một phổ liên tục có hình dạng chỉ phụ thuộc vào nhiệt độ, không phụ thuộc vào chất cấu tạo nên nó. Các ngôi sao, dây tóc bóng đèn và da của bạn đều gần giống vật đen.</p>
      <p>Khi nhiệt độ tăng, vật đen phát ra nhiều hơn ở mọi bước sóng, và đỉnh của nó dịch về các bước sóng ngắn hơn: một que sắt nung phát sáng đỏ xỉn, rồi cam, rồi trắng. <b>Định luật Wien</b> cho vị trí của đỉnh:</p>
      <div class="eq">${tex(String.raw`\lambda_\text{max} = \frac{b}{T}, \quad b = 2.90\times 10^{-3}\ \text{m}\cdot\text{K}`)}</div>
      <table class="data">
        <tr><th></th><th><i>T</i> (K)</th><th>λ<sub>max</sub></th></tr>
        <tr><td>bề mặt Mặt Trời</td><td>${M.SUN.T}</td><td>${f(M.SUN_LAM, 0)} nm, nhìn thấy được</td></tr>
        <tr><td>dây tóc bóng đèn</td><td>${M.LAMP.T}</td><td>${f(M.LAMP_LAM, 0)} nm, hồng ngoại</td></tr>
        <tr><td>một người</td><td>${M.BODY.T}</td><td>${f(M.BODY_LAM, 2)} μm, hồng ngoại</td></tr>
      </table>
      <p>Tổng công suất bức xạ, bằng diện tích dưới đường cong nhân với diện tích bề mặt, tăng theo lũy thừa bốn của nhiệt độ (<b>Stefan–Boltzmann</b>):</p>
      <div class="eq">${tex(String.raw`P = A\sigma T^4, \quad \sigma = 5.67\times 10^{-8}\ \text{W/(m}^2\cdot\text{K}^4)`)}</div>
      <p><b>Ví dụ.</b> Mặt Trời, một khối cầu bán kính ${sci(M.SUN.R)} m ở ${M.SUN.T} K:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= 4\pi R^2 = ${ts(M.SUN_A)}\ \text{m}^2 \\ \sigma T^4 &= ${ts(M.SUN_FLUX)}\ \text{W/m}^2 \\ P &= A\sigma T^4 = ${ts(M.SUN_P)}\ \text{W}\end{aligned}`)}</div>
      <p>Nhiệt độ tăng gấp đôi thì công suất tăng gấp 2<sup>4</sup> = 16 lần. Lí thuyết sóng tiên đoán rằng một vật đen sẽ bức xạ không giới hạn ở các bước sóng ngắn. Planck sửa đường cong bằng cách giả định rằng năng lượng được phát ra theo từng cục <i>hf</i>: bước đầu tiên của thuyết lượng tử.</p>`,
    cam: { target: [ST.bb, 0.2, 0], az: 0, el: 4, dist: 29 }, lit: 'peak', look: {}, scene: 'bb',
    fig: "Càng nóng: càng sáng, và càng xanh",
  },
  {
    kicker: '19.5', title: "Hiệu ứng quang điện", sub: "một photon giải phóng một electron",
    body: `
      <p class="lede">Chiếu ánh sáng lên một kim loại sạch có thể làm bật electron ra khỏi nó. Cách nó làm điều đó không thể giải thích bằng ánh sáng như một sóng:</p>
      <p>Dưới một <b>tần số giới hạn</b> thì không có electron nào bật ra, dù ánh sáng sáng đến đâu. Trên tần số ấy chúng bật ra ngay lập tức, kể cả với ánh sáng yếu. Động năng cực đại của chúng phụ thuộc vào tần số, không phụ thuộc vào độ sáng; ánh sáng sáng hơn giải phóng nhiều electron hơn, chứ không phải nhanh hơn.</p>
      <p>Lời giải thích của Einstein: mỗi photon trao toàn bộ năng lượng <i>hf</i> của nó cho một electron. Giải phóng electron cần ít nhất <b>công thoát</b> φ của kim loại, và phần còn lại là động năng:</p>
      <div class="eq">${tex(String.raw`K_\text{max} = hf - \phi`)}</div>
      <p><b>Ví dụ.</b> Một kim loại có φ = ${f(M.PE.phi, 2)} eV. Ngưỡng của nó, và điều xảy ra với ánh sáng ${M.PE.lamA} nm và ${M.PE.lamB} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f_0 &= \frac{\phi}{h} = ${ts(M.PE_F0)}\ \text{Hz} \\ E_{${M.PE.lamA}} &= \frac{${M.HC}}{${M.PE.lamA}} = ${M.PE_EA.toFixed(2)}\ \text{eV} \\ K_\text{max} &= ${M.PE_EA.toFixed(2)} - ${M.PE.phi.toFixed(2)} = ${M.PE_KA.toFixed(2)}\ \text{eV} \\ E_{${M.PE.lamB}} &= \frac{${M.HC}}{${M.PE.lamB}} = ${M.PE_EB.toFixed(2)}\ \text{eV} < \phi\end{aligned}`)}</div>
      <p>Các photon ${M.PE.lamB} nm không giải phóng electron nào dù sáng đến đâu; bước sóng dài nhất còn hiệu quả là ${M.HC}/${f(M.PE.phi, 2)} = ${f(M.PE_LAM0, 0)} nm.</p>
      <p>Để đo <i>K</i><sub>max</sub>, người ta đặt một hiệu điện thế qua khe hở sao cho nó đẩy các electron ngược lại, rồi tăng dần cho đến khi dòng điện vừa tắt. Tại <b>hiệu điện thế hãm</b> này, ngay cả các electron nhanh nhất cũng bị đẩy quay lại: <i>e</i>Δ<i>V</i><sub>s</sub> = <i>K</i><sub>max</sub>, nên Δ<i>V</i><sub>s</sub> = ${f(M.PE_VS, 2)} V ở ${M.PE.lamA} nm.</p>
      <p>Đồ thị của <i>K</i><sub>max</sub> theo <i>f</i> là một đường thẳng có hệ số góc <i>h</i>, giống nhau cho mọi kim loại. Nó cắt trục <i>f</i> tại tần số giới hạn <i>f</i><sub>0</sub>, và khi kéo dài ngược lại thì gặp trục <i>K</i> tại −φ.</p>`,
    cam: { target: [ST.photo + 0.5, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'kgraph', look: {}, scene: 'photo',
    fig: "Dưới tần số giới hạn thì không có electron nào",
  },
  {
    kicker: '19.6', title: "Tán xạ Compton", sub: "một photon bật ra khỏi một electron",
    body: `
      <p class="lede">Tia X tán xạ từ các electron trong một chất rắn đi ra với bước sóng dài hơn lúc đi vào, và càng bị lệch mạnh thì càng dài. Một sóng sẽ tán xạ với chính bước sóng của nó. Một hạt va chạm và mất bớt năng lượng thì không.</p>
      <p>Compton coi đó là một va chạm giữa một photon và một electron tự do đứng yên, với cả năng lượng lẫn động lượng đều bảo toàn, dùng <i>E</i> = <i>hf</i> và <i>p</i> = <i>h</i>/λ cho photon. Photon tán xạ có ít năng lượng hơn, và do đó có bước sóng dài hơn một lượng</p>
      <div class="eq">${tex(String.raw`\Delta\lambda = \frac{h}{m_e c}(1 - \cos\theta)`)}</div>
      <p>trong đó θ là góc mà photon bị quay đi. <i>h</i>/(<i>m</i><sub>e</sub><i>c</i>) = ${sci(M.H / (M.ME * M.C))} m, nên độ dịch chỉ đáng kể với tia X và tia gamma có bước sóng ngắn.</p>
      <p><b>Ví dụ.</b> Một photon tia X ${f(M.CO.lam, 4)} nm tán xạ qua góc θ = ${M.CO.th}°:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta\lambda &= \frac{h}{m_e c}(1 - \cos ${M.CO.th}^\circ) \\ &= ${f(M.CO_SHIFT, 5)}\ \text{nm} \\ \lambda' &= ${f(M.CO.lam, 4)} + ${f(M.CO_SHIFT, 5)} = ${f(M.CO_LAM2, 5)}\ \text{nm} \\ E &= ${M.HC}/${f(M.CO.lam, 4)} = ${f(M.CO_E0, 0)}\ \text{keV} \\ E' &= ${M.HC}/${f(M.CO_LAM2, 5)} = ${f(M.CO_E2, 1)}\ \text{keV}\end{aligned}`)}</div>
      <p>Electron giật lùi với ${f(M.CO_KE, 1)} keV mà photon đã mất. Động lượng là một vectơ, và bảo toàn theo cả hai trục. Photon đi vào dọc theo <i>x</i> với <i>p</i> = <i>h</i>/λ = ${sci(M.CO_P0)} kg·m/s và đi ra dọc theo <i>y</i> với <i>h</i>/λ′ = ${sci(M.CO_P2)} kg·m/s, nên electron phải mang (tính theo kg·m/s)</p>
      <div class="eq">${tex(String.raw`\begin{aligned}p_x &= ${ts(M.CO_P0)} \\ p_y &= -${ts(M.CO_P2)} \\ p_e &= \sqrt{p_x^2 + p_y^2} = ${ts(M.CO_PE)} \\ \phi &= \tan^{-1}\frac{|p_y|}{p_x} = ${f(M.CO_PHI, 1)}^\circ\end{aligned}`)}</div>
      <p>Electron bay đi lệch ${f(M.CO_PHI, 1)}° dưới trục <i>x</i>. Trong giản đồ động lượng, động lượng của photon trước va chạm bằng động lượng của photon sau va chạm cộng với động lượng của electron, nối đầu với đuôi.</p>`,
    cam: { target: [ST.comp + 0.6, 0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'pdiag', look: {}, scene: 'comp',
    fig: "Động lượng được bảo toàn trong hai chiều",
  },
  {
    kicker: '19.7', title: "Phân hạch và nhiệt hạch", sub: "khối lượng hao hụt biến thành năng lượng",
    body: `
      <p class="lede">Các proton trong hạt nhân đẩy nhau, vậy mà hạt nhân vẫn gắn kết. <b>Lực mạnh</b>, lực hút mọi nucleon với các nucleon lân cận, là thứ giữ nó lại. Một phản ứng hạt nhân sắp xếp lại các nucleon; nó bảo toàn số nucleon, điện tích, động lượng và năng lượng, khi tính khối lượng như năng lượng:</p>
      <div class="eq">${tex(String.raw`E = mc^2, \quad 1\ \text{u} = 931\ \text{MeV}/c^2`)}</div>
      <p>Nếu các sản phẩm có khối lượng nhỏ hơn các chất phản ứng, thì khối lượng hao hụt đã biến thành năng lượng, được mang đi dưới dạng động năng của các sản phẩm hoặc dưới dạng photon.</p>
      <p><b>Nhiệt hạch</b> kết hợp các hạt nhân nhẹ. Deuteri và triti hợp lại thành heli và một neutron:</p>
      <table class="data">
        <tr><th>trước (u)</th><td><sup>2</sup>H ${M.MU.H2}</td><td><sup>3</sup>H ${M.MU.H3}</td><td>${M.FU_IN.toFixed(6)}</td></tr>
        <tr><th>sau (u)</th><td><sup>4</sup>He ${M.MU.He4}</td><td>n ${M.MU.n}</td><td>${M.FU_OUT.toFixed(6)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta m &= ${M.FU_IN.toFixed(6)} - ${M.FU_OUT.toFixed(6)} \\ &= ${M.FU_DM.toFixed(6)}\ \text{u} \\ E &= (${M.FU_DM.toFixed(6)})(931) \\ &= ${M.FU_E.toFixed(1)}\ \text{MeV}\end{aligned}`)}</div>
      <p>Hai sản phẩm bay ra xa nhau với động lượng bằng nhau và ngược chiều, nên neutron nhẹ nhận phần lớn năng lượng: ${M.FU_KN.toFixed(1)} MeV, còn heli nhận ${M.FU_KHE.toFixed(1)} MeV.</p>
      <p><b>Phân hạch</b> tách một hạt nhân nặng. Một neutron chậm bị urani-235 hấp thụ có thể làm nó vỡ ra:</p>
      <div class="eq">${tex(String.raw`\text{n} + {}^{235}_{92}\text{U} \rightarrow {}^{141}_{56}\text{Ba} + {}^{92}_{36}\text{Kr} + 3\,\text{n}`)}</div>
      <p>Số nucleon (236) và điện tích (92) cân bằng. Các khối lượng (${M.MU.U235}, ${M.MU.Ba141} và ${M.MU.Kr92} u) để lại Δ<i>m</i> = ${M.FI_DM.toFixed(6)} u, tức ${f(M.FI_E, 0)} MeV (${sci(M.FI_J)} J) từ một hạt nhân. Phân hạch là <b>cảm ứng</b> khi một hạt va vào hạt nhân, như ở đây, và <b>tự phát</b> khi một hạt nhân không bền tự tách ra. 3 neutron đó có thể tiếp tục làm vỡ thêm các hạt nhân khác.</p>`,
    cam: { target: [ST.nuc - 0.2, -0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'massbar', look: {}, scene: 'nuc',
    fig: "Một hạt nhân vỡ ra; hai hạt nhân hợp lại",
  },
  {
    kicker: '19.8', title: "Phân rã hạt nhân và chu kì bán rã", sub: "ngẫu nhiên với một hạt nhân, dự đoán được với nhiều hạt nhân",
    body: `
      <p class="lede">Một hạt nhân không bền có thể tự thay đổi, không cần tác động từ bên ngoài, thành một hoặc nhiều hạt nhân khác, hoặc thành một mức năng lượng thấp hơn của cùng hạt nhân đó. Đây là <b>phân rã phóng xạ</b>.</p>
      <p>Không thể dự đoán khi nào một hạt nhân bất kì sẽ phân rã: mọi hạt nhân của một đồng vị đều có cùng xác suất phân rã trong mỗi giây, bất kể tuổi của nó. Với nhiều hạt nhân, xác suất đó làm số hạt nhân còn lại giảm theo một cách dự đoán được. <b>Chu kì bán rã</b> <i>t</i><sub>½</sub> là thời gian để một nửa số hạt nhân phân rã:</p>
      <div class="eq">${tex(String.raw`N = N_0 e^{-\lambda t}, \quad \lambda = \frac{\ln 2}{t_{1/2}}`)}</div>
      <p>λ là <b>hằng số phân rã</b>. Sau mỗi chu kì bán rã, số hạt nhân còn lại giảm một nửa, nên định luật này cũng có thể viết là <i>N</i> = <i>N</i><sub>0</sub>(½)<sup><i>t</i>/<i>t</i><sub>½</sub></sup>.</p>
      <p><b>Ví dụ.</b> Một đồng vị giả định có <i>t</i><sub>½</sub> = ${f(M.DEC.half)} h, và một mẫu ban đầu có ${sci(M.EX.N0, 1)} hạt nhân:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{0.693}{${f(M.DEC.half)}\ \text{h}} = ${M.DEC_L.toFixed(4)}\ \text{h}^{-1} \\ N(${f(M.EX.t)}\ \text{h}) &= ${ts(M.EX.N0, 1)}\,(\tfrac12)^{3} \\ &= ${ts(M.EX_N, 1)} \\ N(${f(M.EX.t2)}\ \text{h}) &= ${ts(M.EX.N0, 1)}\,e^{-${(M.DEC_L * M.EX.t2).toFixed(3)}} \\ &= ${ts(M.EX_N2)}\end{aligned}`)}</div>
      <p>${f(M.EX.t)} h là ba chu kì bán rã, còn lại một phần tám. ${f(M.EX.t2)} h không phải là một số nguyên lần chu kì bán rã, nên cần dùng hàm mũ.</p>
      <p>Hình theo dõi ${M.DEC.N0} hạt nhân. Sau một chu kì bán rã, còn lại ${M.decCount(M.DEC.half)}, không đúng chính xác ${M.DEC.N0 / 2}: với ít hạt nhân, tính ngẫu nhiên lộ rõ. Với hàng tỉ hạt nhân trong một mẫu thực, đường cong được tuân theo gần như chính xác. Chu kì bán rã trải từ một phần của giây đến hàng tỉ năm.</p>`,
    cam: { target: [ST.dec, 0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'ncurve', look: {}, scene: 'dec',
    fig: "Còn lại một nửa sau mỗi chu kì bán rã",
  },
  {
    kicker: '19.9', title: "Các loại phân rã phóng xạ", sub: "alpha, beta và gamma",
    body: `
      <p class="lede">Một hạt nhân phân rã theo kiểu nào tùy thuộc vào đồng vị. Trong mọi phân rã, số nucleon và điện tích trước và sau là như nhau.</p>
      <p><b>Phân rã alpha.</b> Hạt nhân phát ra một hạt alpha, tức hạt nhân heli-4: 2 proton và 2 neutron. <i>A</i> giảm 4 và <i>Z</i> giảm 2.</p>
      <div class="eq">${tex(String.raw`{}^{238}_{92}\text{U} \rightarrow {}^{234}_{90}\text{Th} + {}^{4}_{2}\text{He}`)}</div>
      <p><b>Phân rã beta trừ.</b> Một neutron trong hạt nhân biến thành một proton, phát ra một electron và một phản neutrino. <i>A</i> giữ nguyên và <i>Z</i> tăng 1.</p>
      <div class="eq">${tex(String.raw`{}^{14}_{6}\text{C} \rightarrow {}^{14}_{7}\text{N} + {}^{0}_{-1}e + \bar{\nu}`)}</div>
      <p><b>Phân rã beta cộng.</b> Một proton biến thành một neutron, phát ra một <b>positron</b> (phản hạt của electron: cùng khối lượng, điện tích +<i>e</i>) và một neutrino. <i>Z</i> giảm 1.</p>
      <div class="eq">${tex(String.raw`{}^{22}_{11}\text{Na} \rightarrow {}^{22}_{10}\text{Ne} + {}^{0}_{+1}e + \nu`)}</div>
      <p><b>Phân rã gamma.</b> Một hạt nhân ở trạng thái kích thích, thường sau một phân rã alpha hoặc beta, hạ xuống một mức thấp hơn và phát ra một photon năng lượng cao. <i>A</i> và <i>Z</i> không đổi.</p>
      <div class="eq">${tex(String.raw`{}^{60}_{28}\text{Ni}^{*} \rightarrow {}^{60}_{28}\text{Ni} + \gamma`)}</div>
      <p>Neutrino không mang điện và gần như không có khối lượng, và hầu như không tương tác với vật chất. Trong phân rã beta chúng mang đi một phần năng lượng, và giữ cho <b>số lepton</b> cân bằng: electron hoặc positron và neutrino của nó được tính là +1 và −1.</p>
      <table class="data">
        <tr><th>phân rã</th><th>phát ra</th><th>Δ<i>A</i></th><th>Δ<i>Z</i></th></tr>
        <tr><td>α</td><td>${nuc(4, 2, "He")}</td><td>−4</td><td>−2</td></tr>
        <tr><td>β<sup>−</sup></td><td>e<sup>−</sup> và một phản neutrino</td><td>0</td><td>+1</td></tr>
        <tr><td>β<sup>+</sup></td><td>e<sup>+</sup> và một neutrino</td><td>0</td><td>−1</td></tr>
        <tr><td>γ</td><td>một photon</td><td>0</td><td>0</td></tr>
      </table>`,
    cam: { target: [ST.types, -0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'betam', look: {}, scene: 'types',
    fig: "Alpha, beta trừ, beta cộng, gamma",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const nm = x => `${x.toFixed(0)} nm`, eV = (x, n = 2) => `${f(x, n)} eV`;
const ab = k => { const s = M.sums(k); return [['nucleons', `${s.A[0]} → ${s.A[1]}`], ['charge', `${s.Z[0]} → ${s.Z[1]}`]]; };
export const PLATES = {
  photon: { text: `Một photon ánh sáng lục, ${M.PH.lam} nm. Dù ánh sáng được trải ra hay làm mờ thế nào, nó vẫn được hấp thụ từng photon một, mỗi photon có cùng năng lượng.`, facts: () => [["E = hc/λ", eV(M.PH_E)], ['f', `${sci(M.PH_F)} Hz`], ["p = h/λ", `${sci(M.PH_P)} kg·m/s`]] },
  slits: { text: "Hai khe hẹp. Mỗi electron đi qua như một sóng lan ra từ cả hai khe, và được tìm thấy ở một điểm trên màn.", facts: () => [["λ của electron", `${sci(M.EL_LAM)} m`], ['at', `${sci(M.EL.v)} m/s`]] },
  screen: { text: "Màn, nhìn trực diện. Mỗi chấm là một electron đến nơi. Từng hạt một thì trông ngẫu nhiên; cùng nhau chúng tạo ra các vân mà một sóng sẽ tạo ra.", facts: s => [["số electron đến nay", `${M.dualN(s.c)}`]] },
  nucleus: { text: "Hạt nhân của hydro: một proton. Nó giữ electron bằng lực Coulomb.", facts: () => [['charge', '+e'], ["lực tại n = 1", `${sci(M.BOHR_F1)} N`]] },
  orbit: { text: "Một quỹ đạo được phép: chu vi của nó chứa một số nguyên lần bước sóng của electron, nên sóng khép kín lại.", facts: s => { const n = M.bohrN(s.c); return [['n', `${n}`], ['radius', `${sci(M.bohrR(n))} m`], ["số bước sóng quanh quỹ đạo", `${n}`], ['E', eV(M.lev(n))]]; } },
  electron: { text: "Electron. Lực hút Coulomb hướng về proton (màu xám) là lực hướng tâm làm quay vận tốc của nó (màu xanh).", facts: s => { const n = M.bohrN(s.c); return [['speed', `${sci(M.bohrV(n))} m/s`], ["λ = h/mv", `${sci(M.bohrLam(n))} m`]]; } },
  levels: { text: "Các mức năng lượng của hydro, vẽ đúng tỉ lệ. Số không là electron vừa tự do; các khoảng cách thu hẹp dần về phía đó.", facts: s => [["mức hiện tại", `${Math.round(M.specLevel(s.c))}`], ['E', eV(M.levE(M.specLevel(s.c)))], ["để ion hóa từ n = 1", eV(M.IONIZE, 1)]] },
  atomE: { text: "Electron, ở trên một mức hoặc đang nhảy giữa hai mức.", facts: s => [['E', eV(M.levE(M.specLevel(s.c)))]] },
  emitted: { text: "Các photon phát ra khi electron tụt xuống. Mỗi photon mang đúng năng lượng giữa hai mức.", facts: () => [['4 → 3', `${eV(M.dE(4, 3))}, ${nm(M.lamOf(M.dE(4, 3)))}`], ['3 → 2', `${eV(M.dE(3, 2))}, ${nm(M.lamOf(M.dE(3, 2)))}`]] },
  absorbed: { text: "Một photon có năng lượng khớp với khoảng cách từ mức 2 lên mức 4, bị hấp thụ. Một photon không khớp với khoảng cách nào sẽ đi xuyên qua.", facts: () => [['2 → 4', `${eV(M.dE(2, 4))}, ${nm(M.lamOf(M.dE(2, 4)))}`]] },
  strip: { text: "Phần nhìn thấy được của phổ hydro: các vạch sáng trong phổ phát xạ, cùng những bước sóng ấy bị thiếu trong phổ hấp thụ. Tất cả đều kết thúc hoặc bắt đầu ở mức 2.", facts: () => [3, 4, 5].map(n => [`${n} → 2`, nm(M.lamOf(M.dE(n, 2)))]) },
  planck: { text: "Phổ vật đen: công suất bức xạ ở mỗi bước sóng. Hình dạng của nó chỉ do nhiệt độ quyết định.", facts: s => [['T', `${M.bbT(s.c).toFixed(0)} K`]] },
  peak: { text: "Đỉnh của đường cong, tại λmax = b/T. Nó dịch về các bước sóng ngắn hơn khi nhiệt độ tăng.", facts: s => [['λmax', nm(M.wien(M.bbT(s.c)) * 1e9)], ['T', `${M.bbT(s.c).toFixed(0)} K`]] },
  area: { text: "Diện tích dưới đường cong: tổng công suất bức xạ trên mỗi mét vuông, σT⁴. Nó tăng theo lũy thừa bốn của T.", facts: s => [['σT⁴', `${(M.SIGMA * M.bbT(s.c) ** 4 / 1e6).toFixed(1)} MW/m²`]] },
  band: { text: "Dải nhìn thấy được, từ 400 đến 700 nm. Dưới khoảng 4000 K phần lớn ánh sáng là hồng ngoại.", facts: () => [] },
  metal: { text: `Một bề mặt kim loại sạch có công thoát φ = ${M.PE.phi.toFixed(2)} eV: năng lượng nhỏ nhất giải phóng được một electron của nó.`, facts: () => [['φ', eV(M.PE.phi)], ["tần số giới hạn f₀", `${sci(M.PE_F0)} Hz`]] },
  light: { text: "Ánh sáng đến theo từng photon, mỗi photon có năng lượng hf. Tần số cao hơn: mỗi photon có nhiều năng lượng hơn, bước sóng ngắn hơn.", facts: s => [['f', `${sci(M.peF(s.c))} Hz`], ['hf', eV(M.H_EV * M.peF(s.c))]] },
  pelec: { text: "Các electron bị bật ra, mỗi photon một electron, với động năng tối đa hf − φ. Dưới tần số giới hạn thì không có electron nào.", facts: s => { const k = M.kmax(M.peF(s.c)); return [['K_max', k > 0 ? eV(k) : "không electron nào được giải phóng"]]; } },
  kgraph: { text: "K_max theo tần số: một đường thẳng có hệ số góc h. Nó cắt trục f tại tần số giới hạn và, khi kéo dài, gặp trục K tại −φ.", facts: s => [['f', `${sci(M.peF(s.c))} Hz`], ['K_max', eV(Math.max(M.kmax(M.peF(s.c)), 0))], ['slope', `${sci(M.H_EV)} eV·s`]] },
  xray: { text: `Photon tia X đi vào, ${f(M.CO.lam, 4)} nm.`, facts: () => [['E', `${f(M.CO_E0, 0)} keV`], ["p = h/λ", `${sci(M.CO_P0)} kg·m/s`]] },
  scattered: { text: `Photon tán xạ, bị quay đi ${M.CO.th}°: ít năng lượng hơn, nên bước sóng dài hơn.`, facts: () => [['λ′', `${f(M.CO_LAM2, 5)} nm`], ['E′', `${f(M.CO_E2, 1)} keV`], ['p′', `${sci(M.CO_P2)} kg·m/s`]] },
  recoil: { text: "Electron, trước đó đứng yên, bị đánh bật đi với năng lượng và động lượng mà photon đã mất.", facts: () => [["động năng", `${f(M.CO_KE, 1)} keV`], ['momentum', `${sci(M.CO_PE)} kg·m/s`], ['direction', `${f(M.CO_PHI, 1)}° dưới trục x`]] },
  pdiag: { text: "Động lượng trước = động lượng sau. Động lượng của photon đi vào (màu đỏ) là tổng, nối đầu với đuôi, của động lượng photon tán xạ và electron (màu xanh).", facts: () => [["p trước", `${sci(M.CO_P0)}`], ["p′ của photon", `${sci(M.CO_P2)}`], ["p của electron", `${sci(M.CO_PE)}`]] },
  fission: { text: "Urani-235 hấp thụ một neutron và vỡ thành bari-141, krypton-92 và ba neutron.", facts: () => [["khối lượng hao hụt", `${M.FI_DM.toFixed(6)} u`], ['energy', `${f(M.FI_E, 0)} MeV`]] },
  fusion: { text: "Deuteri (1 proton, 1 neutron) và triti (1 proton, 2 neutron) hợp lại thành heli-4 và một neutron.", facts: () => [['energy', `${M.FU_E.toFixed(1)} MeV`], ["neutron nhận", `${M.FU_KN.toFixed(1)} MeV`], ["heli nhận", `${M.FU_KHE.toFixed(1)} MeV`]] },
  massbar: { text: "Khối lượng của phản ứng nhiệt hạch trước và sau, tính từ 5.000 u trở lên. Phần màu đỏ là khối lượng đã biến thành năng lượng.", facts: () => [['before', `${M.FU_IN.toFixed(6)} u`], ['after', `${M.FU_OUT.toFixed(6)} u`], ["Δm × 931", `${M.FU_E.toFixed(1)} MeV`]] },
  sample: { text: `${M.DEC.N0} hạt nhân của một đồng vị giả định. Màu đỏ: chưa phân rã. Hạt nào đi tiếp theo hoàn toàn do ngẫu nhiên.`, facts: s => { const tt = M.decT(s.c); return [['time', `${tt.toFixed(1)} h`], ['left', `${M.decCount(tt)}`]]; } },
  ncurve: { text: "N = N₀e^(−λt): số hạt nhân còn lại, giảm một nửa sau mỗi chu kì bán rã. Chấm xanh là số đếm được trong mẫu.", facts: s => { const tt = M.decT(s.c); return [['t', `${tt.toFixed(1)} h`], ['N₀e^(−λt)', M.decN(tt).toFixed(1)], ['counted', `${M.decCount(tt)}`], ['t½', `${f(M.DEC.half)} h`]]; } },
  alpha: { text: "Urani-238 phát ra một hạt alpha, tức một hạt nhân heli-4, và trở thành thori-234.", facts: () => ab('alpha') },
  betam: { text: "Trong cacbon-14, một neutron biến thành một proton, phát ra một electron và một phản neutrino. Hạt nhân trở thành nitơ-14.", facts: () => ab('betam') },
  betap: { text: "Trong natri-22, một proton biến thành một neutron, phát ra một positron và một neutrino. Hạt nhân trở thành neon-22.", facts: () => ab('betap') },
  gamma: { text: "Một hạt nhân niken-60 kích thích, sinh ra từ một phân rã beta, hạ xuống trạng thái cơ bản và phát ra một photon tia gamma.", facts: () => ab('gamma') },
};
