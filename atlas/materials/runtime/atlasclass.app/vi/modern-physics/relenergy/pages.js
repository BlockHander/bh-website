// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const MV = M.MEV;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Năng lượng tương đối tính", sub: "động lượng, E = mc² và các phản ứng hạt",
    body: `
      <p class="lede">Nếu không gian và thời gian thay đổi giữa các hệ quy chiếu, thì động lượng và năng lượng cũng phải thay đổi, nếu không định luật bảo toàn động lượng sẽ đúng trong hệ này và sai trong hệ khác. Sự điều chỉnh này nhỏ ở tốc độ đời thường và khổng lồ gần <i>c</i>.</p>
      <p>Trung tâm của nó là hình vẽ: một tam giác vuông. Một cạnh góc vuông là năng lượng nghỉ <i>mc</i><sup>2</sup> của hạt, không bao giờ đổi. Cạnh kia là động lượng nhân với <i>c</i>, tăng khi hạt nhanh lên. Cạnh huyền là năng lượng toàn phần <i>E</i> của nó. Một photon, không có khối lượng, là tam giác bị ép dẹt: <i>E</i> = <i>pc</i>.</p>
      <p>Từ đây suy ra năng lượng nằm trong khối lượng, khối lượng hụt đi ở các hệ liên kết như hạt nhân, và việc tính toán cho mọi phân rã và va chạm của hạt.</p>`,
    cam: { target: [ST.triangle - 0.8, -0.8, 0], az: 0, el: 4, dist: 32 }, lit: 'total', look: {}, scene: 'triangle',
    fig: "E² = (pc)² + (mc²)²",
  },
  {
    kicker: '3.1', title: "Động lượng tương đối tính", sub: "p = γmv",
    body: `
      <p class="lede">Động lượng <i>mv</i> của Newton không được bảo toàn trong các va chạm nhìn từ những hệ quy chiếu khác nhau, một khi dùng phép biến đổi Lorentz cho vận tốc. Đại lượng được bảo toàn trong mọi hệ quy chiếu là</p>
      <div class="eq">${tex(String.raw`\vec p = \gamma m \vec v = \frac{m\vec v}{\sqrt{1 - v^2/c^2}}`)}</div>
      <p>Ở đây <i>m</i> là khối lượng của hạt, như nhau trong mọi hệ quy chiếu. Ở tốc độ thấp γ ≈ 1 và đây là <i>mv</i> của Newton. Gần <i>c</i>, động lượng tăng không giới hạn trong khi tốc độ vẫn dưới <i>c</i>.</p>
      <p><b>Ví dụ.</b> Một electron ở ${M.EX1.beta}<i>c</i> có γ = ${f(M.EX1_RATIO, 2)}, nên động lượng của nó gấp ${f(M.EX1_RATIO, 2)} lần giá trị của Newton:</p>
      <div class="eq">${tex(String.raw`p = (${M.EX1_RATIO.toFixed(2)})(9.109\times 10^{-31})(${M.EX1.beta})(${(M.C / 1e8).toFixed(3)}\times 10^{8}) = ${ts(M.EX1_P)}\ \text{kg}\cdot\text{m/s}`)}</div>
      <p>Định luật II Newton vẫn còn dưới dạng <i>F</i> = <i>dp</i>/<i>dt</i>. Một lực không đổi làm <i>p</i> tăng đều, nhưng mỗi đơn vị động lượng thêm vào mua được ít tốc độ hơn. Trong đồ thị bên phải, một lực không đổi tác dụng từ trạng thái nghỉ: tốc độ theo Newton vượt qua <i>c</i>; tốc độ thật tiến gần đến nó và không bao giờ đạt tới. Đó là lí do không hạt nào có khối lượng có thể bị đẩy đến tốc độ ánh sáng.</p>`,
    cam: { target: [ST.momentum - 0.2, -0.6, 0], az: 0, el: 4, dist: 38 }, lit: 'prel', look: {}, scene: 'momentum',
    fig: "Động lượng không giới hạn, tốc độ dưới c",
  },
  {
    kicker: '3.2', title: "Năng lượng và khối lượng", sub: "E = γmc², và năng lượng nghỉ mc²",
    body: `
      <p class="lede">Công thực hiện để tăng tốc một hạt từ trạng thái nghỉ, dùng <i>F</i> = <i>dp</i>/<i>dt</i> với <i>p</i> = γ<i>mv</i>, là động năng của nó:</p>
      <div class="eq">${tex(String.raw`K = (\gamma - 1)\,mc^2`)}</div>
      <p>Điều này gợi ý tách nó thành <i>K</i> = γ<i>mc</i><sup>2</sup> − <i>mc</i><sup>2</sup>: một <b>năng lượng toàn phần</b> <i>E</i> = γ<i>mc</i><sup>2</sup> trừ một <b>năng lượng nghỉ</b> <i>E</i><sub>0</sub> = <i>mc</i><sup>2</sup> mà hạt có ngay cả khi đứng yên. Ở tốc độ thấp (γ − 1)<i>mc</i><sup>2</sup> ≈ ½<i>mv</i><sup>2</sup>, giá trị của Newton. Gần <i>c</i> nó tăng không giới hạn.</p>
      <p><b>Ví dụ.</b> Một electron (<i>mc</i><sup>2</sup> = ${MV.e} MeV) được tăng tốc từ trạng thái nghỉ qua ${f(M.EX2.K, 2)} MV, thu được <i>K</i> = ${f(M.EX2.K, 2)} MeV:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\gamma &= 1 + \frac{K}{mc^2} = 1 + \frac{${M.EX2.K.toFixed(2)}}{${MV.e}} = ${M.EX2_G.toFixed(3)} \\ \frac{v}{c} &= \sqrt{1 - 1/\gamma^2} = ${M.EX2_B.toFixed(3)}\end{aligned}`)}</div>
      <p>Năng lượng toàn phần của nó là ${f(M.EX2_E, 3)} MeV. ½<i>mv</i><sup>2</sup> = <i>K</i> của Newton sẽ cho <i>v</i> = ${f(M.EX2_BCL, 2)}<i>c</i>, nhanh hơn ánh sáng.</p>
      <p>Năng lượng nghỉ rất lớn: một gam bất cứ thứ gì có <i>mc</i><sup>2</sup> = (10<sup>−3</sup> kg)(${(M.C / 1e8).toFixed(3)} × 10<sup>8</sup> m/s)<sup>2</sup> = ${sci(M.GRAM_J)} J, năng lượng của khoảng ${f(M.GRAM_TNT / 1000, 0)} nghìn tấn TNT. Các nhà vật lí hạt đo khối lượng bằng MeV/<i>c</i><sup>2</sup>: electron là ${MV.e} MeV/<i>c</i><sup>2</sup>, proton là ${MV.p}.</p>`,
    cam: { target: [ST.energy - 1.6, -0.8, 0], az: 0, el: 4, dist: 33 }, lit: 'krel', look: {}, scene: 'energy',
    fig: "Động năng không giới hạn khi v → c",
  },
  {
    kicker: '3.3', title: "Năng lượng và động lượng cùng nhau", sub: "E² = (pc)² + (mc²)²",
    body: `
      <p class="lede">Khử <i>v</i> giữa <i>E</i> = γ<i>mc</i><sup>2</sup> và <i>p</i> = γ<i>mv</i> cho ra hệ thức mà các nhà vật lí dùng nhiều nhất:</p>
      <div class="eq">${tex(String.raw`E^2 = (pc)^2 + (mc^2)^2, \qquad \frac{v}{c} = \frac{pc}{E}`)}</div>
      <p>Đó là tam giác vuông trong hình. Giá trị của nó là nó không cần tốc độ: động lượng được đo từ độ cong của các vết trong từ trường, và năng lượng trong các nhiệt lượng kế. Động lượng được ghi bằng MeV/<i>c</i>, nên <i>pc</i> tính bằng MeV.</p>
      <p><b>Ví dụ.</b> Một proton có động lượng ${(M.EX3.p / 1000).toFixed(2)} GeV/<i>c</i> = ${M.EX3.p} MeV/<i>c</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= \sqrt{${M.EX3.p}^2 + ${MV.p}^2} = ${M.EX3_E.toFixed(0)}\ \text{MeV} \\ K &= E - mc^2 = ${M.EX3_K.toFixed(0)}\ \text{MeV} \\ v &= \frac{pc}{E}\,c = ${M.EX3_B.toFixed(3)}c\end{aligned}`)}</div>
      <p>Với một hạt không có khối lượng, như photon, <i>E</i> = <i>pc</i>, và <i>v</i>/<i>c</i> = <i>pc</i>/<i>E</i> = 1: nó phải chuyển động với <i>c</i>. Khi <i>pc</i> ≫ <i>mc</i><sup>2</sup>, bất kì hạt nào cũng có <i>E</i> ≈ <i>pc</i> và chuyển động với tốc độ gần <i>c</i>: nó là <b>siêu tương đối tính</b>.</p>
      <p>Năng lượng nghỉ là như nhau trong mọi hệ quy chiếu; <i>E</i> và <i>p</i> thay đổi, nhưng <i>E</i><sup>2</sup> − (<i>pc</i>)<sup>2</sup> thì không, cũng như khoảng không-thời gian không đổi.</p>`,
    cam: { target: [ST.triangle - 0.8, -0.8, 0], az: 0, el: 4, dist: 32 }, lit: 'pc', look: {}, scene: 'triangle',
    fig: "Tam giác năng lượng–động lượng",
  },
  {
    kicker: '3.4', title: "Khối lượng và năng lượng liên kết", sub: "một hệ liên kết nhẹ hơn các phần của nó",
    body: `
      <p class="lede">Năng lượng có khối lượng: khối lượng của một hệ là năng lượng toàn phần của nó trong hệ quy chiếu nghỉ riêng, chia cho <i>c</i><sup>2</sup>. Khi các phần liên kết với nhau và phát ra năng lượng, hệ liên kết có khối lượng nhỏ hơn các phần khi còn rời nhau. Hiệu số đó, nhân với <i>c</i><sup>2</sup>, là <b>năng lượng liên kết</b>: thứ cần có để kéo hệ tách ra lần nữa.</p>
      <p><b>Ví dụ.</b> Một proton và một neutron bắt lấy nhau để tạo thành một deuteron, hạt nhân của hydrogen nặng, và phát ra một tia gamma. Tính bằng MeV/<i>c</i><sup>2</sup>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}m_p + m_n &= ${MV.p} + ${MV.n} = ${(MV.p + MV.n).toFixed(3)} \\ m_d &= ${MV.d} \\ E_B &= ${(MV.p + MV.n).toFixed(3)} - ${MV.d} = ${M.D_B.toFixed(3)}\ \text{MeV}\end{aligned}`)}</div>
      <p>Đó là ${f(M.D_FRAC * 100, 2)}% khối lượng, và tia gamma mang nó đi. Chiếu một tia gamma có năng lượng ít nhất ${f(M.D_B, 2)} MeV vào một deuteron có thể tách nó ra lần nữa.</p>
      <p>Điều tương tự đúng với một nguyên tử, nhưng nó quá nhỏ để nhận ra: năng lượng liên kết 13.6 eV của hydrogen là ${sci(M.H_FRAC)} khối lượng của nó. Năng lượng liên kết của hạt nhân lớn hơn khoảng một triệu lần trên mỗi hạt, đó là lí do các phản ứng hạt nhân giải phóng năng lượng gấp hàng triệu lần phản ứng hóa học (chương 6).</p>`,
    cam: { target: [ST.binding + 0.6, -0.6, 0], az: 0, el: 4, dist: 30 }, lit: 'massbars', look: {}, scene: 'binding',
    fig: "Deuteron nhẹ hơn các phần của nó",
  },
  {
    kicker: '3.5', title: "Sự phân rã của hạt", sub: "cả năng lượng và động lượng đều được bảo toàn",
    body: `
      <p class="lede">Trong một phân rã hay một va chạm, năng lượng toàn phần (kể cả năng lượng nghỉ) và động lượng toàn phần đều được bảo toàn. Khối lượng thì không: năng lượng nghỉ có thể biến thành động năng và ngược lại.</p>
      <p><b>Ví dụ.</b> Một pion dương đứng yên (${MV.pi} MeV/<i>c</i><sup>2</sup>) phân rã thành một muon (${MV.mu} MeV/<i>c</i><sup>2</sup>) và một neutrino (coi như không có khối lượng). Pion không có động lượng, nên hai hạt bay đi với động lượng <i>p</i> bằng nhau và ngược chiều. Bảo toàn năng lượng:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}m_\pi c^2 &= \sqrt{(pc)^2 + (m_\mu c^2)^2} + pc \\ pc &= \frac{(m_\pi c^2)^2 - (m_\mu c^2)^2}{2\,m_\pi c^2} = ${M.PI_P.toFixed(1)}\ \text{MeV}\end{aligned}`)}</div>
      <p>Năng lượng của muon là √(${M.PI_P.toFixed(1)}<sup>2</sup> + ${MV.mu}<sup>2</sup>) = ${M.PI_EMU.toFixed(1)} MeV, nên động năng của nó chỉ là ${f(M.PI_KMU, 2)} MeV và nó chuyển động với <i>pc</i>/<i>E</i> = ${f(M.PI_BMU, 3)}<i>c</i>. Neutrino mang ${M.PI_ENU.toFixed(1)} MeV ở tốc độ gần <i>c</i>. ${f(M.PI_Q, 1)} MeV năng lượng nghỉ mất đi được chia sẻ, nhưng rất không đều: động lượng bằng nhau nghĩa là hạt nhẹ nhận phần lớn năng lượng.</p>
      <p>Một phân rã khi đứng yên chỉ có thể xảy ra nếu năng lượng nghỉ của hạt mẹ ít nhất bằng tổng năng lượng nghỉ của các sản phẩm. Cách tính này cũng xác định năng lượng <b>ngưỡng</b> mà các máy gia tốc cần để tạo ra hạt mới.</p>`,
    cam: { target: [ST.decay + 0.6, 0.3, 0], az: 0, el: 4, dist: 28 }, lit: 'muon', look: {}, scene: 'decay',
    fig: "Động lượng bằng nhau, năng lượng không bằng nhau",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  rest: { text: "Năng lượng nghỉ mc²: năng lượng mà một hạt có trong hệ quy chiếu nghỉ của nó. Mọi người quan sát đều đồng ý về nó.", facts: () => [['electron', `${MV.e} MeV`], ['proton', `${MV.p} MeV`]] },
  pc: { text: "Động lượng nhân với c. Nó tăng không giới hạn khi tốc độ tiến gần c.", facts: s => { const p = M.triP(s.c); return [['p', `${p.toFixed(2)} mc`], ['v', `${(p / Math.hypot(p, 1)).toFixed(3)}c`]]; } },
  total: { text: "Năng lượng toàn phần E, cạnh huyền. Phần mờ vượt quá độ dài mc² là động năng.", facts: s => { const p = M.triP(s.c), e = Math.hypot(p, 1); return [['E', `${e.toFixed(3)} mc²`], ['K', `${(e - 1).toFixed(3)} mc²`], ["γ = E/mc²", e.toFixed(3)]]; } },
  photon: { text: "Một photon không có năng lượng nghỉ: tam giác của nó không có cạnh đứng, và E = pc chính xác.", facts: () => [['mc²', '0'], ['v', 'c']] },
  prel: { text: "p = γmv theo v. Nó bằng mv của Newton ở tốc độ thấp và tăng không giới hạn về phía c.", facts: s => { const b = M.momBeta(s.c); return [['v', `${b.toFixed(2)}c`], ['p', `${M.pRel(b).toFixed(2)} mc`], ['γ', M.gamma(b).toFixed(3)]]; } },
  pcl: { text: "Động lượng mv của Newton. Nó sẽ đạt mc khi v = c và còn đi tiếp.", facts: () => [] },
  push: { text: "Tốc độ dưới một lực không đổi từ trạng thái nghỉ: v/c = (Ft/mc)/√(1 + (Ft/mc)²). Đường thẳng của Newton vượt qua c tại Ft = mc.", facts: s => { const t = 4 * M.phase(s.c, M.MOM.run) / M.MOM.run; return [['Ft/mc', t.toFixed(2)], ['v', `${M.vOfT(t).toFixed(3)}c`]]; } },
  krel: { text: "K = (γ − 1)mc² theo v. Nó khớp với ½mv² ở tốc độ thấp và tăng không giới hạn gần c.", facts: s => { const b = M.eneBeta(s.c); return [['v', `${b.toFixed(2)}c`], ['K', `${M.kRel(b).toFixed(3)} mc²`], ['½mv²', `${M.kCl(b).toFixed(3)} mc²`]]; } },
  kcl: { text: "½mv² của Newton. Khi v = c nó chỉ là ½mc².", facts: () => [] },
  ebar: { text: "Năng lượng toàn phần γmc² dưới dạng một cột: năng lượng nghỉ (màu xám) và động năng (màu đỏ) ở trên.", facts: s => { const b = M.eneBeta(s.c); return [['E', `${M.gamma(b).toFixed(3)} mc²`], ['K', `${M.kRel(b).toFixed(3)} mc²`]]; } },
  nucleons: { text: "Một proton (màu xám) và một neutron (màu trắng). Khi rời nhau và đứng yên, khối lượng của chúng đơn giản là cộng lại.", facts: () => [["mp + mn", `${(MV.p + MV.n).toFixed(3)} MeV/c²`]] },
  gammaray: { text: "Tia gamma được giải phóng khi chúng liên kết. Nó mang đi năng lượng liên kết, và cùng với đó là khối lượng hụt.", facts: () => [['E', `${M.D_B.toFixed(3)} MeV`]] },
  massbars: { text: "Khối lượng trước và sau, từ 1874.5 MeV/c² trở lên. Phần màu đỏ là khối lượng đã rời đi dưới dạng tia gamma.", facts: () => [['before', `${(MV.p + MV.n).toFixed(3)} MeV/c²`], ['deuteron', `${MV.d} MeV/c²`], ["năng lượng liên kết", `${M.D_B.toFixed(3)} MeV`]] },
  pion: { text: "Một pion dương đứng yên, sắp phân rã. Nó có năng lượng nhưng không có động lượng.", facts: () => [['mπc²', `${MV.pi} MeV`], ['p', '0']] },
  muon: { text: "Muon. Nặng, nên động lượng của nó mua được ít tốc độ: phần lớn năng lượng của nó là năng lượng nghỉ.", facts: () => [['p', `${M.PI_P.toFixed(2)} MeV/c`], ['E', `${M.PI_EMU.toFixed(2)} MeV`], ['K', `${M.PI_KMU.toFixed(2)} MeV`], ['v', `${M.PI_BMU.toFixed(3)}c`]] },
  neutrino: { text: "Neutrino, gần như không có khối lượng: cùng động lượng với muon, E = pc, ở tốc độ gần c.", facts: () => [['p', `${M.PI_P.toFixed(2)} MeV/c`], ['E', `${M.PI_ENU.toFixed(2)} MeV`]] },
};
