// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const S = M.SS;
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e}</sup>`; };
const st = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
const g532 = [1, 2, 3, 4].map(m => M.orderAngle(m, 532));

export const PAGES = [
  {
    kicker: "Chương 6", title: "Nhiễu xạ", sub: "khe, lỗ tròn và cách tử",
    body: `
      <p class="lede">Ánh sáng đi qua một mép hoặc một lỗ hở sẽ lan vào vùng bóng tối. Đó chính là giao thoa như ở Chương 5, nhưng bây giờ giữa các sóng từ mọi điểm của cùng một lỗ hở, và nó đặt ra giới hạn cứng cho độ sắc nét của mọi ảnh.</p>
      <p>Trong hình, một cách tử có hàng trăm khe trên mỗi milimét tách ánh sáng trắng: đi thẳng thì mọi màu vẫn nằm cùng nhau; ở mỗi bên, mỗi màu đi ra theo một góc riêng, lam lệch ít nhất và đỏ lệch nhiều nhất, lặp lại hết bậc này đến bậc khác. Khi các khe xích lại gần nhau, các chùm tia xòe rộng hơn.</p>
      <p>Chương này bắt đầu từ hình ảnh sóng lan truyền của Huygens, tính hình nhiễu xạ của một khe và của một thấu kính tròn, rồi kết thúc với cách tử và nhiễu xạ tia X, thứ cho biết khoảng cách giữa các nguyên tử.</p>
`,
    cam: { target: [ST.grating + 4, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'orders', look: {}, scene: 'grating',
    fig: "Cách tử trải ánh sáng thành các bậc",
  },
  {
    kicker: '6.1', title: "Nguyên lý Huygens", sub: "mỗi điểm là một nguồn mới",
    body: `
      <p class="lede">Christiaan Huygens (1678): mỗi điểm trên một mặt sóng đóng vai trò nguồn của những sóng cầu nhỏ, và mặt sóng ở thời điểm sau là mặt tiếp xúc với tất cả chúng.</p>
      <p>Với sóng không bị cản, điều đó chỉ dựng lại cùng một mặt sóng phẳng. Tại một khe hở trên vật cản, các sóng nhỏ ở mép không có gì bên cạnh để giữ cho thẳng, nên các đỉnh sóng sau khe uốn cong vào vùng bóng tối: đó là <b>nhiễu xạ</b>. Về sau Fresnel bổ sung rằng các sóng nhỏ này giao thoa với nhau, tạo ra các hướng sáng và tối ở trang kế tiếp.</p>
      <p>Sóng lan rộng đến mức nào phụ thuộc vào khe hở <i>a</i> so với bước sóng. Hướng tối đầu tiên nằm tại</p>
      <div class="eq">${tex(String.raw`\sin\theta = \frac{\lambda}{a}`)}</div>
      <p>Trong hình, khe hẹp dần từ ${M.HUY.hi}λ xuống ${M.HUY.lo}λ và các đường nét đứt xoay từ ±${M.spreadOf(M.HUY.hi).toFixed(0)}° đến ±${M.spreadOf(M.HUY.lo).toFixed(0)}°. Một ô cửa (khoảng một mét) rộng bằng 2 triệu bước sóng ánh sáng, nên ánh sáng qua đó hầu như không lan ra và cho bóng đổ sắc nét; còn âm thanh, có bước sóng cỡ một mét, thì lan vòng qua cửa. Sự khác biệt đó là lý do quang hình học dùng được cho ánh sáng ở các kích thước thường ngày.</p>
`,
    cam: { target: [ST.huygens + 2.2, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'spread', look: {}, scene: 'huygens',
    fig: "Sóng lan qua một khe hở",
  },
  {
    kicker: '6.2', title: "Khe đơn", sub: "tối ở nơi hai nửa khe triệt tiêu nhau",
    body: `
      <p class="lede">Chia một khe có bề rộng <i>a</i> thành hai nửa. Tại góc mà tia từ mép trên đi xa hơn tia từ mép dưới một đoạn λ, mỗi sóng nhỏ ở nửa trên có một sóng cặp ở nửa dưới chậm hơn nó nửa bước sóng, và chúng triệt tiêu nhau từng cặp: thành tối.</p>
      <div class="eq">${tex(String.raw`a\sin\theta = m\lambda, \qquad m = \pm 1, \pm 2, \ldots \quad \text{(dark)}`)}</div>
      <p>Cộng tất cả các sóng nhỏ lại cho ta cường độ:</p>
      <div class="eq">${tex(String.raw`I = I_0\left(\frac{\sin\beta}{\beta}\right)^{2}, \qquad \beta = \frac{\pi a \sin\theta}{\lambda}`)}</div>
      <p>Dải sáng trung tâm trải đến vân tối thứ nhất ở hai bên, nên trên màn cách khe <i>L</i> nó rộng <b>2λ<i>L</i>/<i>a</i></b>, gấp đôi các dải bên; dải bên đầu tiên chỉ sáng bằng ${(M.SIDE1 * 100).toFixed(1)}% so với tâm. Với ánh sáng heli-neon (${S.lam} nm), khe ${S.ex.toFixed(2)} mm và màn cách ${S.L.toFixed(2)} m, vân trung tâm rộng ${M.SS_W.toFixed(1)} mm.</p>
      <p>Trong hình, khe hẹp dần từ ${S.hi} mm xuống ${S.lo} mm và hình nhiễu xạ lan rộng: lỗ hở càng hẹp thì ánh sáng càng rộng. Quan hệ nghịch đảo đó, giữa kích thước của một lỗ hở và góc mà ánh sáng của nó lan ra, là cốt lõi của nhiễu xạ. Các vân của khe đôi (Chương 5) là những vạch mịn của hình này: bề rộng khe quyết định đường bao, khoảng cách giữa các khe quyết định các vân bên trong đường bao ấy.</p>
`,
    cam: { target: [ST.single, 3.8, 0], az: 0, el: 6, dist: 34 }, lit: 'central', look: {}, scene: 'single',
    fig: "Hình nhiễu xạ một khe",
  },
  {
    kicker: '6.3', title: "Lỗ tròn và độ phân giải", sub: "tiêu chuẩn Rayleigh",
    body: `
      <p class="lede">Thấu kính hay gương là một lỗ tròn. Một nguồn điểm ở xa nhìn qua nó không cho ảnh là một điểm mà là một <b>vân Airy</b>, một đĩa sáng với những vòng mờ, có vòng tối đầu tiên tại</p>
      <div class="eq">${tex(String.raw`\sin\theta = 1.22\,\frac{\lambda}{D}`)}</div>
      <p>Số 1.22 đến từ hình tròn: đó là không điểm đầu tiên của hàm Bessel <i>J</i><sub>1</sub>, ${M.FIRST_ZERO}, chia cho π.</p>
      <p>Hai nguồn điểm, như hai ngôi sao hay hai chấm trên trang giấy, chỉ phân biệt được nếu các đĩa Airy của chúng không nhập vào nhau. Tiêu chuẩn của Lord Rayleigh: chúng <b>vừa đủ phân giải</b> khi tâm của đĩa này rơi vào vòng tối đầu tiên của đĩa kia. Khi đó tổng cường độ lõm xuống còn khoảng ${(73.5).toFixed(1)}% giữa hai đỉnh. Trong hình, khoảng cách quét từ ${M.AI.lo} đến ${M.AI.hi} lần giới hạn đó.</p>
      <p>Đồng tử của mắt, rộng ${M.EYE.D * 1000} mm, với ánh sáng lục (${M.EYE.lam * 1e9} nm):</p>
      <div class="eq">${tex(String.raw`\theta = 1.22\,\frac{${M.EYE.lam * 1e9} \times 10^{-9}\ \text{m}}{${M.EYE.D} \ \text{m}} = ${st(M.EYE_TH)}\ \text{rad}`)}</div>
      <p>khoảng ${(M.EYE_TH * 180 / Math.PI * 60).toFixed(2)} phút cung, gần với độ tinh của mắt trong thực tế. Gương ${M.HUBBLE.D} m của kính viễn vọng không gian Hubble đạt ${sci(M.HUBBLE_TH)} rad, tức ${(M.HUBBLE_TH * M.RAD2ARCSEC).toFixed(3)} giây cung: kính thiên văn càng lớn thì thấy chi tiết càng mịn cũng như ánh sáng càng yếu. Cùng giới hạn này chặn kính hiển vi ở khoảng nửa bước sóng, và quyết định kích thước của điểm laser đọc đĩa Blu-ray.</p>
`,
    cam: { target: [ST.airy, 1.6, 0], az: 0, el: 6, dist: 34 }, lit: 'sumAiry', look: {}, scene: 'airy',
    fig: "Tiêu chuẩn Rayleigh",
  },
  {
    kicker: '6.4', title: "Cách tử nhiễu xạ", sub: "nhiều khe, hướng sắc nét",
    body: `
      <p class="lede">Một <b>cách tử</b> là rất nhiều khe (hoặc rãnh) cách đều nhau một khoảng <i>d</i>. Sóng từ tất cả các khe cùng pha chỉ ở nơi hai khe kề nhau chênh nhau một số nguyên lần bước sóng:</p>
      <div class="eq">${tex(String.raw`d\sin\theta = m\lambda`)}</div>
      <p>cùng điều kiện như hai khe, nhưng với hàng nghìn nguồn thì các vạch sáng trở nên rất hẹp và ánh sáng giữa chúng gần như triệt tiêu hoàn toàn. Một cách tử ${M.GR.lpmm} vạch trên mỗi mm có <i>d</i> = ${M.dOf(M.GR.lpmm).toFixed(0)} nm. Ánh sáng laser lục (532 nm) đi ra khỏi nó ở góc ${g532[0].toFixed(1)}° ở bậc một, ${g532[1].toFixed(1)}° ở bậc hai và ${g532[2].toFixed(1)}° ở bậc ba; bậc bốn sẽ cần sin θ > 1, nên không có.</p>
      <p>Mỗi bước sóng có một góc riêng, nên cách tử là một máy quang phổ, tuyến tính hơn và tán sắc mạnh hơn lăng kính. Trong hình, độ dày vạch tăng từ ${M.GR.lo} lên ${M.GR.hi} vạch trên mỗi mm và các bậc màu xòe ra ngoài.</p>
      <p>Hai bước sóng có thể gần nhau đến đâu mà vẫn tách được là <b>năng suất phân giải</b>, bằng số vạch được chiếu sáng, <i>N</i>, nhân với bậc:</p>
      <div class="eq">${tex(String.raw`R = \frac{\lambda}{\Delta\lambda} = mN`)}</div>
      <p>Để tách hai vạch vàng của natri, ${M.NA_D[0]} và ${M.NA_D[1]} nm, cần <i>R</i> ≈ ${M.NA_R.toFixed(0)}: ít nhất ${M.linesNeeded(1)} vạch ở bậc một. Ánh cầu vồng trên đĩa CD hoặc DVD là do khoảng cách giữa các rãnh hoạt động như một cách tử phản xạ.</p>
`,
    cam: { target: [ST.grating + 4, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'gAngle', look: {}, scene: 'grating',
    fig: "Một cách tử nhiễu xạ",
  },
  {
    kicker: '6.5', title: "Nhiễu xạ tia X", sub: "tinh thể như một cách tử",
    body: `
      <p class="lede">Tia X có bước sóng gần 0.1 nm, bằng khoảng cách giữa các nguyên tử trong chất rắn. Mỗi mặt phẳng nguyên tử của tinh thể phản xạ một phần nhỏ chùm tia X, và các tia phản xạ chỉ cộng lại ở những góc mà chúng cùng pha.</p>
      <p>Tia phản xạ từ mặt phẳng kế tiếp bên dưới đi thêm một đoạn 2<i>d</i> sin θ, trong đó θ là góc trượt đo từ các mặt phẳng. Phản xạ mạnh cần đoạn đó bằng một số nguyên lần bước sóng, đó là <b>điều kiện Bragg</b> (W. H. và W. L. Bragg, 1913):</p>
      <div class="eq">${tex(String.raw`2d\sin\theta = m\lambda`)}</div>
      <p>Muối mỏ có ô lập phương cạnh ${M.NACL.a.toFixed(3)} nm, với một họ mặt phẳng cách nhau ${M.NACL.d.toFixed(3)} nm. Tia X Kα của đồng (λ = ${M.CU_KA} nm) phản xạ từ chúng ở góc</p>
      <div class="eq">${tex(String.raw`\theta_1 = \sin^{-1}\frac{${M.CU_KA}}{2(${M.NACL.d.toFixed(3)})} = ${M.braggAngle(1).toFixed(2)}^\circ, \qquad \theta_2 = ${M.braggAngle(2).toFixed(2)}^\circ`)}</div>
      <p>Trong hình, góc của chùm tia quét từ ${M.BR.lo}° đến ${M.BR.hi}°, và đoạn đường vòng (màu đỏ) tăng qua đúng một bước sóng tại ${M.braggAngle(1).toFixed(1)}°. Làm ngược lại, các góc đo được cho biết khoảng cách, và khoảng cách cho biết cấu trúc: đó là cách người ta tìm ra sự sắp xếp của các nguyên tử trong muối, trong kim loại, và năm 1953 là chuỗi xoắn kép của DNA.</p>
`,
    cam: { target: [ST.bragg, -0.4, 0], az: 0, el: 6, dist: 42 }, lit: 'extra', look: {}, scene: 'bragg',
    fig: "Phản xạ Bragg",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
const deg = x => `${x.toFixed(1)}°`;
export const PLATES = {
  gap: { text: "Một khe hở trên vật cản, rộng vài bước sóng. Nó hẹp lại rồi rộng ra trong suốt vòng lặp.", facts: s => fx(s, 'huygens', c => [['a', `${M.gapOf(c).toFixed(1)} λ`]]) },
  plane: { text: "Một sóng phẳng tới: các đỉnh sóng thẳng, cách nhau một bước sóng.", facts: () => [] },
  spread: { text: "Các đỉnh sóng sau khe: thẳng ở giữa, uốn cong quanh mỗi mép vào vùng bóng tối.", facts: s => fx(s, 'huygens', c => [["cực tiểu đầu tiên tại", `±${deg(M.spreadOf(M.gapOf(c)))}`]]) },
  wavelets: { text: "Các sóng nhỏ Huygens từ những điểm trên khe hở. Mỗi sóng lan ra thành nửa vòng tròn; đỉnh sóng mới chạm tất cả chúng.", facts: () => [] },
  slitPattern: { text: "Cường độ trên màn cách 1 m, với ánh sáng heli-neon qua một khe.", facts: s => fx(s, 'single', c => [['a', `${M.slitA(c).toFixed(3)} mm`], ['λ', `${S.lam} nm`]]) },
  darks: { text: "Các vân tối đầu tiên, tại a sin θ = ±λ: hai nửa của khe triệt tiêu nhau.", facts: s => fx(s, 'single', c => [['at', `±${M.darkY(1, M.slitA(c)).toFixed(2)} mm`]]) },
  central: { text: "Dải sáng trung tâm, rộng 2λL/a: gấp đôi mỗi dải bên.", facts: s => fx(s, 'single', c => [['width', `${M.centralWidth(M.slitA(c)).toFixed(1)} mm`]]) },
  starA: { text: "Ảnh của nguồn điểm thứ nhất: một đĩa Airy và các vòng mờ của nó.", facts: () => [["vòng tối đầu tiên", "sin θ = 1.22 λ/D"]] },
  starB: { text: "Ảnh của nguồn thứ hai, cùng hình dạng, dịch đi một khoảng bằng góc cách nhau của chúng.", facts: s => fx(s, 'airy', c => [['separation', `${M.sepOf(c).toFixed(2)} × 1.22λ/D`]]) },
  sumAiry: { text: "Hai cường độ cộng lại: thứ mà máy dò hay võng mạc nhận được. Dưới giới hạn Rayleigh, chỗ lõm giữa hai đỉnh biến mất.", facts: s => fx(s, 'airy', c => { const sep = M.sepOf(c), dx = sep * M.FIRST_ZERO, mid = 2 * M.airy(dx / 2), peak = 1 + M.airy(dx); return [["chỗ lõm giữa hai đỉnh", `${(mid / peak * 100).toFixed(0)}% so với đỉnh`]]; }) },
  grating: { text: "Một cách tử nhiễu xạ: nhiều khe song song, cách đều nhau.", facts: s => fx(s, 'grating', c => { const lp = M.gratingLines(c); return [["vạch trên mm", lp.toFixed(0)], ['d', `${M.dOf(lp).toFixed(0)} nm`]]; }) },
  beamIn: { text: "Ánh sáng trắng, ở đây là ba màu: lam 450 nm, lục 532 nm, đỏ 650 nm.", facts: () => [] },
  orders: { text: "Các bậc. Mọi màu đi thẳng qua ở bậc 0; ở mỗi bậc cao hơn, mỗi màu đi ra theo một góc riêng.", facts: s => fx(s, 'grating', c => { const lp = M.gratingLines(c); return M.GR.lam.map(l => [`${l} nm, m = 1`, deg(M.orderAngle(1, l, lp))]); }) },
  gAngle: { text: "Góc bậc một của ánh sáng lục, tại đó sin θ = λ/d.", facts: s => fx(s, 'grating', c => [['θ₁', deg(M.orderAngle(1, 532, M.gratingLines(c)))]]) },
  crystal: { text: `Muối mỏ, các mặt phẳng nguyên tử cách nhau ${M.NACL.d.toFixed(3)} nm (natri và clo xen kẽ nhau).`, facts: () => [['d', `${M.NACL.d.toFixed(3)} nm`]] },
  xIn: { text: `Tia X Kα của đồng, λ = ${M.CU_KA} nm.`, facts: s => fx(s, 'bragg', c => [['θ', deg(M.braggTheta(c))]]) },
  xOut: { text: "Các tia phản xạ từ những mặt phẳng liên tiếp. Chúng chỉ cộng mạnh khi cùng pha.", facts: s => fx(s, 'bragg', c => { const p = M.braggPath(M.braggTheta(c)); return [["2d sin θ", `${p.toFixed(2)} λ`], ["cùng pha", Math.abs(p - Math.round(p)) < 0.05 && Math.round(p) > 0 ? 'yes' : 'no']]; }) },
  extra: { text: "Đoạn đường thêm của tia dưới: d sin θ đi vào và d sin θ đi ra.", facts: s => fx(s, 'bragg', c => [["2d sin θ", `${(2 * M.NACL.d * Math.sin(M.braggTheta(c) * Math.PI / 180)).toFixed(4)} nm`]]) },
  glance: { text: "Góc trượt θ, đo từ các mặt phẳng (không phải từ pháp tuyến như ở các phần khác của quang học).", facts: s => fx(s, 'bragg', c => [['θ', deg(M.braggTheta(c))], ["m = 1 tại", deg(M.braggAngle(1))]]) },
};
