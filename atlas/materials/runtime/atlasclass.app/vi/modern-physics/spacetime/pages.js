// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);
const us = x => (x * 1e6).toFixed(2);
const fx = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

export const PAGES = [
  {
    kicker: "Chương 2", title: "Không-thời gian", sub: "sự kiện, đường thế giới và phép biến đổi Lorentz",
    body: `
      <p class="lede">Mỗi biến cố đều có một nơi và một thời điểm: một <b>sự kiện</b>. Chương 1 thấy rằng các người quan sát chuyển động tương đối bất đồng về cả hai. Chương này tìm ra quy tắc chính xác đưa tọa độ của người quan sát này sang người kia, và điều duy nhất mà tất cả đều đồng ý.</p>
      <p>Hình vẽ là một <b>giản đồ không-thời gian</b>: vị trí <i>x</i> theo chiều ngang, thời gian lên trên, đo bằng <i>ct</i> để cả hai đều tính bằng kilômét và ánh sáng chạy ở 45°. Chấm đỏ là một sự kiện. Khi hệ quy chiếu thứ hai tăng tốc đến ${M.EV.beta}<i>c</i>, các trục của nó (màu xanh lam) nghiêng về phía đường ánh sáng như chiếc kéo đóng lại, và sự kiện có tọa độ mới trong đó.</p>
      <p>Từ một bức tranh này suy ra phép biến đổi Lorentz, khoảng bất biến, cách các vận tốc cộng lại mà không bao giờ vượt <i>c</i>, độ dịch Doppler của ánh sáng, và lời giải cho nghịch lí cặp song sinh.</p>`,
    cam: { target: [ST.diagram + 0.2, -0.3, 0], az: 0, el: 4, dist: 30 }, lit: 'primed', look: {}, scene: 'diagram',
    fig: "Một sự kiện trong hai hệ quy chiếu",
  },
  {
    kicker: '2.1', title: "Phép biến đổi Lorentz", sub: "từ tọa độ của hệ quy chiếu này sang hệ kia",
    body: `
      <p class="lede">Hệ quy chiếu S′ chuyển động với vận tốc <i>v</i> dọc theo trục <i>x</i> của hệ S, và gốc của chúng trùng nhau tại <i>t</i> = <i>t</i>′ = 0. Một sự kiện tại (<i>x</i>, <i>t</i>) trong S thì ở tại</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x' &= \gamma\,(x - vt) \\ t' &= \gamma\left(t - \frac{vx}{c^2}\right)\end{aligned}`)}</div>
      <p>và <i>y</i>′ = <i>y</i>, <i>z</i>′ = <i>z</i>. Để đi ngược lại, đổi các dấu phẩy và đổi dấu của <i>v</i>. Ở tốc độ thấp γ ≈ 1 và <i>vx</i>/<i>c</i><sup>2</sup> rất nhỏ, còn lại <i>x</i>′ = <i>x</i> − <i>vt</i>, <i>t</i>′ = <i>t</i> của Galileo.</p>
      <p>Sự giãn nở thời gian, sự co chiều dài và tính tương đối của sự đồng thời đều suy ra từ hai dòng này. Số hạng <i>vx</i>/<i>c</i><sup>2</sup> là sự đồng thời: các sự kiện có cùng <i>t</i> nhưng khác <i>x</i> sẽ có <i>t</i>′ khác nhau.</p>
      <p><b>Ví dụ.</b> Trong S một sự kiện xảy ra tại <i>x</i> = ${M.EV.x} m, <i>t</i> = ${f(M.EV.t * 1e6, 2)} μs. S′ chuyển động với ${M.EV.beta}<i>c</i>, nên γ = ${f(M.EV_G, 2)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x' &= ${M.EV_G.toFixed(2)}\left[${M.EV.x} - (${M.EV.beta})(${(M.C / 1e8).toFixed(3)}\times 10^8)(${t(M.EV.t * 1e6, 2)}\times 10^{-6})\right] \\ &= ${M.EV_XP.toFixed(0)}\ \text{m} \\ t' &= ${M.EV_G.toFixed(2)}\left[${t(M.EV.t * 1e6, 2)}\times 10^{-6} - \frac{(${M.EV.beta})(${M.EV.x})}{${(M.C / 1e8).toFixed(3)}\times 10^8}\right] \\ &= ${us(M.EV_TP)}\ \mu\text{s}\end{aligned}`)}</div>
      <p>Trong hình, tọa độ S của sự kiện được đọc song song với lưới (màu xám); tọa độ S′ của nó, song song với các trục nghiêng (màu xanh lam).</p>`,
    cam: { target: [ST.diagram + 0.2, -0.3, 0], az: 0, el: 4, dist: 30 }, lit: 'event', look: {}, scene: 'diagram',
    fig: "Tọa độ của sự kiện trong S và S′",
  },
  {
    kicker: '2.2', title: "Giản đồ không-thời gian", sub: "đường thế giới, đường ánh sáng và các trục nghiêng",
    body: `
      <p class="lede">Trên giản đồ không-thời gian, một vật vạch ra một <b>đường thế giới</b>. Vật đứng yên là một đường thẳng đứng; vật chuyển động với tốc độ không đổi là một đường thẳng nghiêng so với phương thẳng đứng; ánh sáng là một đường ở 45°. Vì không gì chuyển động nhanh hơn ánh sáng, mọi đường thế giới đều dốc hơn 45°.</p>
      <p>Trục thời gian của hệ quy chiếu chuyển động (<i>ct</i>′, nơi <i>x</i>′ = 0) là đường thế giới của gốc của nó: đường <i>x</i> = <i>vt</i>, nghiêng so với phương thẳng đứng một góc có tang là β = <i>v</i>/<i>c</i>. Trục không gian của nó (<i>x</i>′, nơi <i>t</i>′ = 0) là đường <i>ct</i> = β<i>x</i>, nghiêng so với phương ngang cùng góc đó. Cả hai khép lại về phía đường ánh sáng, vốn giữ ở 45° trong mọi hệ quy chiếu: tiên đề thứ hai, được vẽ ra.</p>
      <p>Các đường song song với trục <i>x</i>′ là các đường “bây giờ” của S′. Chúng không nằm ngang, đó là tính tương đối của sự đồng thời trong một bức tranh: các sự kiện trên một đường nằm ngang (đồng thời trong S) nằm trên các đường “bây giờ” khác nhau trong S′.</p>
      <p>Đơn vị của các trục có dấu phẩy bị kéo giãn: các hạt đánh dấu <i>ct</i>′ và <i>x</i>′ bằng 0.5 và 1 km, tại (<i>x</i>, <i>ct</i>) = (γβ, γ) × 0.5 km và cứ thế. Không thể so sánh trực tiếp độ dài trên trang giấy giữa hai hệ quy chiếu, chỉ có thể so sánh các sự kiện.</p>`,
    cam: { target: [ST.diagram + 0.2, -0.3, 0], az: 0, el: 4, dist: 30 }, lit: 'primed', look: {}, scene: 'diagram',
    fig: "Các trục của hệ quy chiếu chuyển động khép lại về phía đường ánh sáng",
  },
  {
    kicker: '2.3', title: "Khoảng không-thời gian", sub: "khoảng cách duy nhất mà mọi hệ quy chiếu đồng ý",
    body: `
      <p class="lede">Các người quan sát bất đồng về Δ<i>x</i> và Δ<i>t</i> giữa hai sự kiện, nhưng tất cả đều đồng ý về <b>khoảng không-thời gian</b>:</p>
      <div class="eq">${tex(String.raw`s^2 = (c\,\Delta t)^2 - (\Delta x)^2`)}</div>
      <p>(thêm −Δ<i>y</i><sup>2</sup> − Δ<i>z</i><sup>2</sup> trong ba chiều). Thay phép biến đổi Lorentz vào thì nó không đổi.</p>
      <p><b>Ví dụ.</b> Với gốc và sự kiện của mục 2.1:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{in S:}\quad s^2 &= ${M.EV_CT.toFixed(0)}^2 - ${M.EV.x}^2 = ${(M.S2 / 1e5).toFixed(2)}\times 10^{5}\ \text{m}^2 \\ \text{in S}':\quad s^2 &= ${M.EV_CTP.toFixed(0)}^2 - ${M.EV_XP.toFixed(0)}^2 = ${(M.S2P / 1e5).toFixed(2)}\times 10^{5}\ \text{m}^2\end{aligned}`)}</div>
      <p>Khoảng này phân các cặp sự kiện thành ba loại:</p>
      <ul>
        <li><b>Kiểu thời gian</b> (<i>s</i><sup>2</sup> &gt; 0): một sự kiện nằm trong nón ánh sáng của sự kiện kia. Một vật có thể có mặt ở cả hai, nên mọi hệ quy chiếu đều đồng ý về thứ tự của chúng, và một đồng hồ mang giữa chúng chỉ thời gian riêng <i>s</i>/<i>c</i>: ở đây ${us(M.TAU_EV)} μs, trong hệ quy chiếu chuyển động ở ${(M.REST_B).toFixed(3)}<i>c</i> nơi chúng xảy ra tại một chỗ.</li>
        <li><b>Kiểu ánh sáng</b> (<i>s</i><sup>2</sup> = 0): chỉ ánh sáng mới nối được chúng.</li>
        <li><b>Kiểu không gian</b> (<i>s</i><sup>2</sup> &lt; 0): cách nhau quá xa để bất kì tín hiệu nào đi tới. Các sự kiện cách nhau ${M.SP.x} m và ${f(M.SP.t * 1e6, 2)} μs là kiểu không gian, vì ánh sáng chỉ đi được ${(M.C * M.SP.t).toFixed(0)} m trong thời gian đó. Các hệ quy chiếu khác nhau có thể thấy chúng theo thứ tự nào cũng được, nên sự kiện này không thể gây ra sự kiện kia.</li>
      </ul>
      <p>Trong hình, khi tốc độ của hệ quy chiếu quét từ ${f(M.INT.lo)}<i>c</i> đến ${M.INT.hi}<i>c</i>, sự kiện trượt dọc theo đường hyperbol (<i>ct</i>)<sup>2</sup> − <i>x</i><sup>2</sup> = <i>s</i><sup>2</sup> của nó, không bao giờ rời khỏi nó.</p>`,
    cam: { target: [ST.interval - 3.2, 0.2, 0], az: 0, el: 4, dist: 30 }, lit: 'hyper', look: {}, scene: 'interval',
    fig: "Mọi hệ quy chiếu đặt sự kiện trên cùng một đường hyperbol",
  },
  {
    kicker: '2.4', title: "Cộng vận tốc", sub: "không gì vượt qua tốc độ ánh sáng",
    body: `
      <p class="lede">Một tên lửa chuyển động với <i>v</i> so với mặt đất và bắn một đầu dò về phía trước với <i>u</i>′ so với tên lửa. Galileo sẽ cộng: <i>u</i> = <i>u</i>′ + <i>v</i>. Phép biến đổi Lorentz thay vào đó cho</p>
      <div class="eq">${tex(String.raw`u = \frac{u' + v}{1 + u'v/c^2}`)}</div>
      <p><b>Ví dụ.</b> <i>v</i> = <i>u</i>′ = ${M.ADD.v}<i>c</i>:</p>
      <div class="eq">${tex(String.raw`u = \frac{${M.ADD.u}c + ${M.ADD.v}c}{1 + (${M.ADD.u})(${M.ADD.v})} = \frac{1.2c}{1.36} = ${M.ADD_U.toFixed(3)}c`)}</div>
      <p>không phải 1.2<i>c</i>. Ngay cả ${M.EX4.u}<i>c</i> cộng ${M.EX4.v}<i>c</i> thì tổng là ${M.EX4_U.toFixed(4)}<i>c</i>. Nếu đầu dò là một xung sáng, <i>u</i>′ = <i>c</i>, và</p>
      <div class="eq">${tex(String.raw`u = \frac{c + v}{1 + v/c} = c`)}</div>
      <p>với mọi <i>v</i>: lại là tiên đề thứ hai. Ở tốc độ đời thường, mẫu số gần 1 đến mức tổng của Galileo đúng đến nhiều chữ số thập phân.</p>
      <p>Trong hình, đầu dò (màu đỏ) rời tên lửa với ${M.ADD_U.toFixed(3)}<i>c</i> so với mặt đất, hơi sau một xung sáng được bắn cùng lúc. Một đầu dò ở 1.2<i>c</i> theo Galileo (màu xám) sẽ vượt mặt ánh sáng. Đồ thị cho thấy tổng với mọi <i>u</i>′: nó cong xuống và không bao giờ cắt <i>c</i>.</p>`,
    cam: { target: [ST.addition - 0.4, -0.6, 0], az: 0, el: 4, dist: 31 }, lit: 'addcurve', look: {}, scene: 'addition',
    fig: "0.6c cộng 0.6c là 0.882c",
  },
  {
    kicker: '2.5', title: "Hiệu ứng Doppler tương đối tính", sub: "ánh sáng của một nguồn chuyển động bị dịch tần số",
    body: `
      <p class="lede">Một nguồn chuyển động về phía người quan sát với tốc độ <i>v</i>, phát ánh sáng tần số <i>f</i><sub>s</sub> trong hệ quy chiếu riêng của nó. Hai hiệu ứng kết hợp: mỗi đỉnh sóng được phát ra gần người quan sát hơn đỉnh trước, làm các đỉnh dồn lại, và đồng hồ của nguồn chạy chậm đi γ. Gộp lại:</p>
      <div class="eq">${tex(String.raw`f_\text{obs} = f_s\sqrt{\frac{1 + \beta}{1 - \beta}} \qquad (\beta = v/c,\ \text{approaching})`)}</div>
      <p>Với một nguồn đang lùi xa, đổi dấu của β. Không như âm thanh, kết quả chỉ phụ thuộc vào vận tốc tương đối: không có môi trường nào để đứng yên trong đó.</p>
      <p>Trong hình, nguồn chuyển động với ${M.DOP.beta}<i>c</i>. Ở phía trước, tần số được nhân với √(1.5/0.5) = ${M.DOP_UP.toFixed(2)} (một <b>dịch chuyển xanh</b>); ở phía sau, nhân với ${M.DOP_DN.toFixed(3)} (một <b>dịch chuyển đỏ</b>).</p>
      <p><b>Ví dụ.</b> Vạch đỏ của hydrogen là ${M.HA.lam} nm. Một thiên hà lùi xa với ${M.HA.beta.toFixed(3)}<i>c</i> cho thấy nó ở</p>
      <div class="eq">${tex(String.raw`\lambda_\text{obs} = \lambda_s\sqrt{\frac{1 + \beta}{1 - \beta}} = (${M.HA.lam})\sqrt{\frac{1.100}{0.900}} = ${M.HA_OBS.toFixed(1)}\ \text{nm}`)}</div>
      <p>(bước sóng tỉ lệ với 1/<i>f</i>, nên hệ số đảo ngược). Ở tốc độ thấp, độ dịch gần bằng β: λ(1 + β) = ${M.HA_CLASS.toFixed(1)} nm. Các độ dịch chuyển đỏ đo được của các thiên hà là cách người ta tìm ra sự giãn nở của vũ trụ.</p>`,
    cam: { target: [ST.doppler, 0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'crests', look: {}, scene: 'doppler',
    fig: "Các đỉnh sóng dồn lại phía trước một nguồn chuyển động",
  },
  {
    kicker: '2.6', title: "Nghịch lí cặp song sinh", sub: "người du hành trở về trẻ hơn",
    body: `
      <p class="lede">Một người song sinh ở lại Trái Đất. Người kia bay đến một ngôi sao cách ${M.TW.d} năm ánh sáng với ${M.TW.beta}<i>c</i> (γ = ${f(M.TW_G, 3)}) và bay thẳng về.</p>
      <p>Theo đồng hồ Trái Đất, chuyến đi mất 2 × ${M.TW.d}/${M.TW.beta} = ${f(M.TW_EARTH)} năm. Đồng hồ của người du hành chạy chậm đi γ, nên cô già đi ${f(M.TW_EARTH)}/${f(M.TW_G, 3)} = ${f(M.TW_TRIP)} năm. Trong hệ quy chiếu của cô, khoảng cách co lại còn ${f(M.TW_LC)} ly mỗi chiều, mà ở ${M.TW.beta}<i>c</i> mất ${f(M.TW_TRIP / 2)} năm: cùng một đáp số.</p>
      <p>Nghịch lí: trong chuyến bay, mỗi người song sinh thấy đồng hồ của người kia chạy chậm. Vì sao tình huống không đối xứng? Vì người du hành quay đầu. Người song sinh ở Trái Đất ở yên trong một hệ quy chiếu quán tính; người du hành dùng hai hệ, và chuyển từ hệ này sang hệ kia. Giản đồ cho thấy hiệu ứng. Các đường “bây giờ” của cô trên đường đi gặp đường thế giới của Trái Đất ở ${f(M.TW_OUT)} năm tại lúc quay đầu; trên đường về, ở ${f(M.TW_IN)} năm. ${f(M.TW_IN - M.TW_OUT)} năm ở giữa là những năm Trái Đất mà cô bỏ qua khi đổi hệ quy chiếu.</p>
      <p>Trên giản đồ không-thời gian, thời gian riêng dọc một đường thế giới là dài nhất với đường thẳng: chuyển động không có gia tốc giữa hai sự kiện làm cực đại sự già đi. Các đồng hồ được đưa bay vòng quanh thế giới trên máy bay chở khách (Hafele và Keating, 1971) và các đồng hồ của vệ tinh GPS xác nhận hiệu ứng này.</p>`,
    cam: { target: [ST.twins, 0.4, 0], az: 0, el: 4, dist: 32 }, lit: 'traveler', look: {}, scene: 'twins',
    fig: "Mười năm với người song sinh này, sáu năm với người kia",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  light: { text: "Các đường thế giới của ánh sáng: x = ±ct. Chúng ở 45° trên giản đồ của mọi hệ quy chiếu, vì tốc độ ánh sáng là như nhau trong tất cả.", facts: () => [['slope', '1 (45°)']] },
  primed: { text: "Các trục của hệ quy chiếu S′, chuyển động với βc. Trục thời gian của nó là đường thế giới của gốc; trục không gian của nó là đường “bây giờ” tại t′ = 0. Cả hai nghiêng về phía đường ánh sáng một góc có tang là β.", facts: s => { const b = M.diaBeta(s.c); return [['β', b.toFixed(2)], ['tilt', `${(Math.atan(b) * 180 / Math.PI).toFixed(1)}°`], ['γ', M.gamma(b).toFixed(3)]]; } },
  event: { text: "Một sự kiện, với tọa độ của nó trong mỗi hệ quy chiếu.", facts: s => { const b = M.diaBeta(s.c), [x, ct] = M.boost(b, M.EV.x, M.EV_CT); return [["x, t trong S", `${M.EV.x} m, ${us(M.EV.t)} μs`], ["β của S′", b.toFixed(2)], ['x′', `${x.toFixed(0)} m`], ['t′', `${us(ct / M.C)} μs`]]; } },
  cone: { text: "Nón ánh sáng của sự kiện gốc. Các sự kiện bên trong nó (màu đỏ nhạt) có thể được tới từ gốc bởi một thứ chậm hơn ánh sáng; bên ngoài thì không thứ gì.", facts: () => [] },
  hyper: { text: "Mọi điểm có (ct)² − x² bằng s² của sự kiện này. Dùng hệ quy chiếu nào đi nữa, tọa độ của sự kiện đều nằm trên nó.", facts: () => [['s', `${M.S.toFixed(0)} m`], ["thời gian riêng s/c", `${us(M.TAU_EV)} μs`]] },
  evframe: { text: "Sự kiện được vẽ cùng tọa độ của nó trong một hệ quy chiếu chuyển động với β. x và ct của nó thay đổi theo hệ quy chiếu; khoảng của nó từ gốc thì không.", facts: s => { const b = M.intBeta(s.c), [x, ct] = M.intAt(b); return [['β', fx(b)], ['x′', `${(x * 1000).toFixed(0)} m`], ['ct′', `${(ct * 1000).toFixed(0)} m`], ["(ct′)² − x′²", `${((ct * ct - x * x) * 1e6 / 1e5).toFixed(2)} × 10⁵ m²`]]; } },
  spacelike: { text: "Một sự kiện nằm ngoài nón ánh sáng của gốc: Δx lớn hơn cΔt. Các hệ quy chiếu bất đồng về thứ tự của những sự kiện như vậy, nên sự kiện này không thể gây ra sự kiện kia.", facts: () => [["Δx", `${M.SP.x} m`], ['cΔt', `${(M.C * M.SP.t).toFixed(0)} m`], ['s²', `${(M.SP_S2 / 1e6).toFixed(2)} km² (âm)`]] },
  rocket: { text: "Một tên lửa chuyển động với 0.6c so với mặt đất.", facts: () => [['v', `${M.ADD.v}c`]] },
  probe: { text: "Đầu dò được bắn về phía trước với 0.6c so với tên lửa. So với mặt đất nó chuyển động với (0.6 + 0.6)/(1 + 0.36) của c.", facts: () => [['u′', `${M.ADD.u}c`], ['u', `${M.ADD_U.toFixed(3)}c`]] },
  galileo: { text: "Nơi đầu dò sẽ ở nếu các tốc độ chỉ đơn giản cộng lại: 1.2c, vượt trước ánh sáng. Không có gì làm như vậy.", facts: () => [["u′ + v", `${M.ADD_GAL.toFixed(1)}c`]] },
  lightp: { text: "Một xung sáng được bắn về phía trước từ tên lửa. Nó chuyển động với c so với tên lửa và so với mặt đất.", facts: () => [['u', 'c']] },
  addcurve: { text: "Tốc độ so với mặt đất u ứng với mỗi tốc độ phóng u′ từ một tên lửa ở 0.6c: tổng tương đối tính (màu mực) cong xuống để gặp c tại u′ = c; đường thẳng của Galileo (màu xám) vượt qua nó.", facts: () => [["tại u′ = 0.6c", `${M.ADD_U.toFixed(3)}c`], ["tại u′ = c", 'c']] },
  source: { text: "Một nguồn sáng chuyển động ở 0.5c, phát các đỉnh sóng đều đặn theo thời gian riêng (bị giãn) của nó.", facts: () => [['β', `${M.DOP.beta}`], ['γ', M.gamma(M.DOP.beta).toFixed(3)]] },
  crests: { text: "Mỗi đỉnh sóng lan ra với c từ nơi nguồn đã ở khi nó rời đi. Ở phía trước chúng dồn lại; ở phía sau, chúng giãn ra.", facts: () => [['ahead', `f × ${M.DOP_UP.toFixed(2)}`], ['behind', `f × ${M.DOP_DN.toFixed(3)}`]] },
  observers: { text: "Một người quan sát ở phía trước thấy tần số cao hơn (dịch chuyển xanh), một người ở phía sau thấy tần số thấp hơn (dịch chuyển đỏ).", facts: () => [['√((1+β)/(1−β))', M.DOP_UP.toFixed(3)]] },
  earthtwin: { text: "Người song sinh ở Trái Đất: một hệ quy chiếu quán tính suốt, một đường thế giới thẳng. Mỗi hạt màu xám là một năm trên đồng hồ của cô.", facts: s => [["năm Trái Đất", M.twT(s.c).toFixed(1)]] },
  traveler: { text: `Người song sinh du hành: đi ra ở ${M.TW.beta}c, quay đầu, về ở ${M.TW.beta}c. Mỗi hạt màu xanh lam là một năm trên đồng hồ của cô, cách nhau γ = ${M.TW_G.toFixed(3)} năm Trái Đất.`, facts: s => [["những năm của cô", M.twTau(M.twT(s.c)).toFixed(1)], ['trip', `${M.TW_TRIP.toFixed(1)} yr`]] },
  nows: { text: "Các đường đồng thời của người du hành, ngay trước và ngay sau khi cô quay đầu. Đổi hệ quy chiếu làm chúng xoay đi, bỏ qua những năm Trái Đất ở giữa.", facts: () => [["“bây giờ” chiều đi tại Trái Đất", `${M.TW_OUT.toFixed(1)} yr`], ['inbound', `${M.TW_IN.toFixed(1)} yr`]] },
};
