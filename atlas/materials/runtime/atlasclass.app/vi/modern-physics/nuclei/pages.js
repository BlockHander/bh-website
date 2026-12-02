// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const MS = M.MASS;
const lam = Math.LN2 / (M.RA.half * M.YEAR), NRA = M.NA / M.RA.A;

export const PAGES = [
  {
    kicker: "Chương 6", title: "Hạt nhân", sub: "kích thước, năng lượng liên kết, phân rã, phân hạch và nhiệt hạch",
    body: `
      <p class="lede">Hạt nhân gồm proton và neutron, gọi chung là <b>nucleon</b>, được giữ lại bởi lực hạt nhân mạnh chống lại lực đẩy tĩnh điện của các proton. Một hạt nhân được viết là <sup>A</sup>X: <i>Z</i> proton, <i>N</i> neutron, và số khối <i>A</i> = <i>Z</i> + <i>N</i>.</p>
      <p>Hình này cho thấy đồ thị duy nhất tổ chức cả chương: năng lượng liên kết trên mỗi nucleon theo <i>A</i>. Nó leo dốc đứng qua các hạt nhân nhẹ, đạt đỉnh gần sắt và nickel ở khoảng 8.8 MeV, rồi võng xuống từ từ về phía uranium. Các hạt nhân đi lên dốc trên đó khi có thể. Hạt nhân nhẹ giải phóng năng lượng khi hợp nhất, hạt nhân nặng khi tách ra.</p>
      <p>Trên đường đi: hạt nhân lớn cỡ nào, vì sao một số hạt nhân tự vỡ, định luật phân rã phóng xạ, và những con số đằng sau năng lượng hạt nhân và các ngôi sao.</p>`,
    cam: { target: [ST.binding - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'curve', look: {}, scene: 'binding',
    fig: "Năng lượng liên kết trên mỗi nucleon",
  },
  {
    kicker: '6.1', title: "Kích thước và khối lượng riêng", sub: "R = 1.2 fm A^(1/3)",
    body: `
      <p class="lede">Các thí nghiệm tán xạ như của Rutherford, làm với các hạt nhanh hơn, đo kích thước hạt nhân. Mọi hạt nhân đều tuân theo một quy tắc:</p>
      <div class="eq">${tex(String.raw`R = R_0A^{1/3}, \qquad R_0 = 1.2\ \text{fm}`)}</div>
      <p>với 1 fm = 10<sup>−15</sup> m. Thể tích ∝ <i>R</i><sup>3</sup> ∝ <i>A</i>: mỗi nucleon chiếm cùng một thể tích, như những quả bóng xếp trong một cái túi. Vật chất hạt nhân là một chất lỏng gần như không nén được.</p>
      <p><b>Ví dụ.</b> Sắt-56 có <i>R</i> = 1.2 × 56<sup>1/3</sup> = ${f(M.radius(56), 2)} fm; uranium-238, ${f(M.radius(238), 2)} fm. Mọi hạt nhân đều có cùng khối lượng riêng:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{m_u}{\frac43\pi R_0^3} = \frac{1.66\times10^{-27}\ \text{kg}}{\frac43\pi(1.2\times10^{-15}\ \text{m})^3} = ${ts(M.DENS, 1)}\ \text{kg/m}^3`)}</div>
      <p>Một thìa cà phê vật chất này nặng khoảng một tỉ tấn. Sao neutron được tạo nên từ nó.</p>`,
    cam: { target: [ST.size - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'u238', look: {}, scene: 'size',
    fig: "Bốn hạt nhân theo tỉ lệ",
  },
  {
    kicker: '6.2', title: "Năng lượng liên kết", sub: "đường cong quyết định năng lượng hạt nhân",
    body: `
      <p class="lede">Một hạt nhân nhẹ hơn các proton và neutron riêng rẽ của nó (chương 3). Hiệu số đó là năng lượng liên kết. Dùng khối lượng nguyên tử, để các electron triệt tiêu,</p>
      <div class="eq">${tex(String.raw`B = \left(Zm_{\text{H}} + Nm_n - M\right)c^2, \qquad 1\ \text{u} = ${M.U}\ \text{MeV}/c^2`)}</div>
      <p><b>Ví dụ.</b> Heli-4: 2(${M.MH}) + 2(${M.MN}) − ${MS.He4} = ${f(2 * M.MH + 2 * M.MN - MS.He4, 6)} u, nên <i>B</i> = ${f(M.HE_B, 1)} MeV, hay ${f(M.HE_B / 4, 2)} MeV trên mỗi nucleon: chặt bất thường với một hạt nhân nhẹ như vậy.</p>
      <p>Trên mỗi nucleon, <i>B</i>/<i>A</i> tăng nhanh qua các hạt nhân nhẹ, nơi mỗi nucleon thêm vào có nhiều láng giềng hơn để liên kết, và đạt đỉnh ở nickel-62 (${f(M.NI_BA, 3)} MeV) và sắt-56 (${f(M.FE_BA, 3)} MeV). Xa hơn, lực đẩy của các proton, vốn vươn khắp hạt nhân trong khi lực mạnh chỉ giữ các láng giềng gần, dần dần thắng thế: uranium-238 giảm xuống ${f(M.perN(92, 238, MS.U238), 2)} MeV.</p>
      <p>Đường cong gần với công thức Weizsäcker, coi hạt nhân là một giọt mang điện: một số hạng thể tích, trừ một số hạng bề mặt, trừ lực đẩy Coulomb, trừ một phần phạt cho số proton và neutron không bằng nhau.</p>`,
    cam: { target: [ST.binding - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'iron', look: {}, scene: 'binding',
    fig: "Đỉnh gần sắt",
  },
  {
    kicker: '6.3', title: "Phân rã phóng xạ", sub: "N = N₀e^(−λt)",
    body: `
      <p class="lede">Một hạt nhân không bền phân rã vào một thời điểm ngẫu nhiên. Nó không già đi: xác suất phân rã trong giây tiếp theo là một hằng số λ, <b>hằng số phân rã</b>. Vì vậy một mẫu giảm theo hàm mũ, và giảm một nửa sau mỗi <b>chu kì bán rã</b>:</p>
      <div class="eq">${tex(String.raw`N = N_0e^{-\lambda t}, \qquad T_{1/2} = \frac{\ln 2}{\lambda}`)}</div>
      <p><b>Độ phóng xạ</b>, số phân rã mỗi giây, là <i>A</i> = λ<i>N</i>, đo bằng becquerel (1 Bq = 1 phân rã/s). Nó giảm với cùng chu kì bán rã.</p>
      <p><b>Ví dụ.</b> Một gam radi-226 (<i>T</i><sub>½</sub> = ${M.RA.half} năm) chứa <i>N</i> = ${sci(NRA)} hạt nhân, với λ = ln 2/(${M.RA.half} × 3.156 × 10<sup>7</sup> s) = ${sci(lam)} s<sup>−1</sup>:</p>
      <div class="eq">${tex(String.raw`A = \lambda N = ${ts(M.RA_ACT)}\ \text{Bq}`)}</div>
      <p>khoảng một curie, đơn vị được định nghĩa từ radi. <b>Xác định tuổi bằng cacbon</b> dùng carbon-14 (<i>T</i><sub>½</sub> = ${M.C14.half} năm): sinh vật sống giữ một tỉ lệ ổn định, và sau khi chết nó phân rã. Một mẩu xương còn 1/8 độ phóng xạ của sinh vật sống đã có tuổi bằng ba chu kì bán rã, ${M.EX3_T.toLocaleString('en-US')} năm.</p>`,
    cam: { target: [ST.decay - 0.4, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'law', look: {}, scene: 'decay',
    fig: "Còn một nửa sau mỗi chu kì bán rã",
  },
  {
    kicker: '6.4', title: "Alpha, beta và gamma", sub: "ba cách phân rã, mỗi cách có Q riêng",
    body: `
      <p class="lede">Một phân rã chỉ có thể xảy ra nếu các sản phẩm nhẹ hơn hạt mẹ. Hiệu khối lượng là năng lượng được giải phóng, <i>Q</i>.</p>
      <p><b>Phân rã alpha</b>: một hạt nhân nặng phóng ra một hạt nhân <sup>4</sup>He. Với uranium-238,</p>
      <div class="eq">${tex(String.raw`\begin{aligned}{}^{238}\text{U} &\to {}^{234}\text{Th} + \alpha \\ Q &= (${MS.U238} - ${MS.Th234} - ${MS.He4})(${M.U}) = ${M.QA.toFixed(2)}\ \text{MeV}\end{aligned}`)}</div>
      <p>Động lượng được chia đều, nên hạt alpha nhẹ nhận phần lớn năng lượng: ${f(M.KA, 2)} MeV, lần nào cũng vậy, một vạch sắc nét.</p>
      <p><b>Phân rã beta</b>: một neutron trở thành một proton, và một electron cùng một phản neutrino bay đi. Carbon-14 → nitrogen-14 giải phóng ${f(M.QB * 1000, 0)} keV. Với ba sản phẩm, năng lượng có thể chia theo bất kì cách nào, nên các electron bay ra với một phổ năng lượng lên đến <i>Q</i>. Phổ đó là cách Pauli, năm 1930, biết rằng một hạt không nhìn thấy, neutrino, đang mang phần còn lại. (Phân rã β<sup>+</sup> biến một proton thành một neutron và phát ra một positron.)</p>
      <p><b>Phân rã gamma</b>: một hạt nhân còn ở trạng thái kích thích hạ xuống trạng thái thấp hơn và phát ra một photon, như một nguyên tử, nhưng với năng lượng gấp một triệu lần. Cobalt-60 phân rã beta thành nickel-60, rồi hạt nhân này phát ra các tia gamma ${M.CO60[0]} và ${M.CO60[1]} MeV.</p>`,
    cam: { target: [ST.modes, -0.4, 0], az: 0, el: 4, dist: 33 }, lit: 'beta', look: {}, scene: 'modes',
    fig: "Alpha, beta và gamma",
  },
  {
    kicker: '6.5', title: "Phân hạch và nhiệt hạch", sub: "leo lên đường cong từ cả hai đầu",
    body: `
      <p class="lede">Một hạt nhân uranium-235 hấp thụ một neutron chậm sẽ dao động, bị kéo dãn và tách làm đôi, giải phóng hai hoặc ba neutron. Một cách tách điển hình:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}{}^{235}\text{U} + n &\to {}^{141}\text{Ba} + {}^{92}\text{Kr} + 3n \\ Q &= ${M.QF.toFixed(0)}\ \text{MeV}\end{aligned}`)}</div>
      <p>Các mảnh phóng xạ giải phóng thêm khi chúng phân rã, tổng cộng khoảng 200 MeV cho mỗi lần phân hạch: ${sci(M.FISS_JKG, 1)} J từ mỗi kilogram, gấp hàng triệu lần so với đốt cháy. Các neutron được giải phóng có thể tách thêm các hạt nhân khác, một <b>phản ứng dây chuyền</b>, được kiểm soát trong một lò phản ứng.</p>
      <p>Ở đầu nhẹ, các hạt nhân giải phóng năng lượng khi hợp nhất. Các lò phản ứng nhiệt hạch đang được xây dựng dùng deuterium và tritium:</p>
      <div class="eq">${tex(String.raw`{}^{2}\text{H} + {}^{3}\text{H} \to {}^{4}\text{He} + n, \qquad Q = ${M.QDT.toFixed(1)}\ \text{MeV}`)}</div>
      <p>Nhiệt hạch khó vì các hạt nhân đẩy nhau: chúng phải va chạm đủ nhanh để đến trong tầm của lực mạnh, ở nhiệt độ khoảng 100 triệu kelvin. Mặt Trời làm được điều đó ở 15 triệu kelvin, một cách chậm rãi, nhờ hiệu ứng đường hầm (một hiệu ứng lượng tử). Chuỗi proton–proton của nó biến bốn proton thành heli-4, giải phóng ${f(M.QPP, 1)} MeV.</p>`,
    cam: { target: [ST.fission + 0.2, 0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'fragments', look: {}, scene: 'fission',
    fig: "Uranium tách; hydrogen hợp nhất",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const sz = (A, nm) => ({ text: `${nm}, vẽ theo tỉ lệ với các hạt nhân khác: proton màu xám, neutron màu trắng.`, facts: () => [['A', `${A}`], ['R', `${M.radius(A).toFixed(2)} fm`]] });
export const PLATES = {
  he4: sz(4, 'Helium-4'), c12: sz(12, 'Carbon-12'), fe56: sz(56, 'Iron-56'), u238: sz(238, 'Uranium-238'),
  scalebar: { text: "Thanh tỉ lệ 5 fm. Một nguyên tử lớn hơn khoảng 100,000 lần.", facts: () => [] },
  curve: { text: "Năng lượng liên kết trên mỗi nucleon theo công thức Weizsäcker, dọc theo thung lũng của các hạt nhân bền.", facts: s => { const A = M.bcA(s.c); return [['A', A.toFixed(0)], ['B/A', `${M.semf(A).toFixed(2)} MeV`]]; } },
  data: { text: "Các giá trị đo được, từ khối lượng nguyên tử.", facts: () => M.NUC.filter(n => ['⁴He', '⁵⁶Fe', '²³⁸U'].includes(n[0])).map(([nm, Z, A, m]) => [nm, `${M.perN(Z, A, m).toFixed(3)} MeV`]) },
  iron: { text: "Đỉnh của đường cong, gần A = 60. Từ đây trở đi, không gì có thể giải phóng năng lượng bằng cách biến thành thứ khác.", facts: () => [['⁶²Ni', `${M.NI_BA.toFixed(3)} MeV`], ['⁵⁶Fe', `${M.FE_BA.toFixed(3)} MeV`]] },
  arrows: { text: "Nhiệt hạch leo lên phía trái dốc đứng; phân hạch trượt xuống từ bên phải, về phía giữa đường cong.", facts: () => [] },
  sample: { text: "144 hạt nhân phóng xạ (màu xanh lam). Mỗi hạt phân rã vào một thời điểm ngẫu nhiên; các chấm xám đã phân rã.", facts: s => { const t = M.deT(s.c); return [['left', `${M.LIFE.filter(l => l > t).length}`], ['t', `${t.toFixed(2)} T½`]]; } },
  law: { text: "Định luật hàm mũ: còn một nửa sau một chu kì bán rã, một phần tư sau hai chu kì, và cứ thế.", facts: s => { const t = M.deT(s.c); return [["N/N₀ kì vọng", (2 ** -t).toFixed(3)]]; } },
  count: { text: "Số đếm thực của mẫu. Ngẫu nhiên, nên nó dao động quanh đường cong.", facts: s => { const t = M.deT(s.c); return [['N/N₀', (M.LIFE.filter(l => l > t).length / M.DE.n).toFixed(3)]]; } },
  alpha: { text: "Phân rã alpha: một hạt nhân ⁴He bay đi với gần như toàn bộ Q.", facts: () => [['Q', `${M.QA.toFixed(2)} MeV`], ["Kα", `${M.KA.toFixed(2)} MeV`]] },
  beta: { text: "Phân rã beta: một neutron trở thành một proton; một electron và một phản neutrino chia nhau năng lượng.", facts: () => [['Q', `${(M.QB * 1000).toFixed(0)} keV`]] },
  gammad: { text: "Phân rã gamma: một hạt nhân kích thích phát ra một photon và ổn định về trạng thái cơ bản.", facts: () => [['γ₁', `${M.CO60[0]} MeV`], ['γ₂', `${M.CO60[1]} MeV`]] },
  spectrum: { text: "Phổ năng lượng electron trong phân rã beta của carbon-14: liên tục, từ không đến Q.", facts: () => [['Q', `${(M.QB * 1000).toFixed(0)} keV`]] },
  uranium: { text: "Uranium-235 (vẽ với ít nucleon hơn 235 của nó).", facts: () => [['Z', '92'], ['N', '143']] },
  neutrons: { text: "Neutron: một cái bị hấp thụ, hai hoặc ba cái được giải phóng.", facts: () => [] },
  fragments: { text: "Hai mảnh phân hạch, bị đẩy xa nhau bởi lực đẩy tĩnh điện: phần lớn năng lượng là động năng của chúng.", facts: () => [["Q (tức thời)", `${M.QF.toFixed(0)} MeV`], ["tổng, kể cả các phân rã", "≈ 200 MeV"]] },
  fusion: { text: "Deuterium và tritium hợp nhất thành heli-4 và một neutron nhanh.", facts: () => [['Q', `${M.QDT.toFixed(1)} MeV`], ['neutron', "14.1 MeV"], ['⁴He', "3.5 MeV"]] },
};
