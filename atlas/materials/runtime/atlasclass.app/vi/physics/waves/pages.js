// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
// a × 10ⁿ, in HTML and in tex
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
const nm = x => (x * 1e9).toFixed(0), mm = (x, n = 2) => (x * 1e3).toFixed(n);
const S = M.STRING;

export const PAGES = [
  {
    kicker: "Chương 18", title: "Sóng, âm thanh và quang học sóng", sub: "sóng, giao thoa và ánh sáng",
    body: `
      <p class="lede">Sóng mang năng lượng từ nơi này đến nơi khác trong khi vật chất mà nó đi qua vẫn ở nguyên chỗ. Một sợi dây được gảy, không khí trong một ống, và chính ánh sáng đều làm như vậy.</p>
      <p>Trong hình, một sợi dây cố định ở cả hai đầu rung thành ba bụng. Hai sóng chạy dọc theo nó theo hai chiều ngược nhau và cộng lại sao cho một số điểm không bao giờ chuyển động. Phía dưới nó, không khí trong một ống hở và một ống kín làm điều tương tự dọc theo ống.</p>
      <p>Chương này bắt đầu với sóng là gì và nó truyền nhanh đến đâu, rồi theo dõi sóng tới các ranh giới, qua các kính phân cực và qua các nguồn chuyển động. Sau đó nó cộng các sóng lại với nhau: phách, sóng dừng, và các vân sáng tối mà ánh sáng tạo ra qua các khe và trong các màng mỏng, bằng chứng rằng ánh sáng là một sóng.</p>`,
    cam: { target: [ST.stand, -0.3, 0], az: 0, el: 6, dist: 34 }, lit: 'standing', look: {}, scene: 'stand',
    fig: "Một sợi dây và hai ống ở trạng thái sóng dừng",
  },
  {
    kicker: '18.1', title: "Tính chất của xung sóng và sóng", sub: "năng lượng chuyển đi, môi trường ở nguyên chỗ",
    body: `
      <p class="lede">Một <b>sóng</b> mang năng lượng và động lượng từ nơi này đến nơi khác mà không mang theo vật chất. Mỗi phần của môi trường chuyển động một chút rồi trở về; cái lan truyền là sự nhiễu động.</p>
      <p><b>Sóng cơ</b>, như sóng trên dây hay âm thanh, cần một môi trường để truyền qua. <b>Sóng điện từ</b> thì không cần: ánh sáng đi qua không gian trống với <i>c</i> = ${sci(M.C_LIGHT)} m/s.</p>
      <p>Trong một sóng <b>ngang</b>, môi trường chuyển động vuông góc với phương sóng truyền, như sợi dây trong hình. Trong một sóng <b>dọc</b>, nó chuyển động qua lại dọc theo phương đó, tạo ra các <b>chỗ nén</b>, nơi môi trường dồn lại gần nhau, và các <b>chỗ giãn</b>, nơi nó thưa ra. Âm thanh trong không khí là sóng dọc.</p>
      <p>Tốc độ của một sóng do môi trường quyết định, không phải do nó bị lắc mạnh hay thường xuyên đến đâu. Trên một sợi dây có lực căng <i>F</i><sub>T</sub> và khối lượng trên đơn vị chiều dài <i>m</i>/ℓ:</p>
      <div class="eq">${tex(String.raw`v = \sqrt{\frac{F_T}{m/\ell}}`)}</div>
      <p><b>Ví dụ.</b> Một sợi dây có <i>m</i>/ℓ = ${S.mu.toFixed(4)} kg/m được căng với lực ${f(S.FT)} N:</p>
      <div class="eq">${tex(String.raw`v = \sqrt{\frac{${f(S.FT)}\ \text{N}}{${S.mu.toFixed(4)}\ \text{kg/m}}} = ${f(M.V_STRING)}\ \text{m/s}`)}</div>
      <p>Lực căng gấp bốn lần thì tốc độ gấp đôi, thành ${f(M.V_STRING4, 0)} m/s. Âm thanh truyền với tốc độ khoảng ${M.V_SOUND} m/s trong không khí ở 20 °C, và nhanh hơn trong không khí ấm hơn.</p>
      <p><b>Biên độ</b> là độ dời lớn nhất khỏi vị trí nghỉ. Biên độ lớn hơn mang nhiều năng lượng hơn. Với âm thanh, biên độ là mức áp suất dao động lên xuống quanh giá trị bình thường, và nó quyết định độ to.</p>`,
    cam: { target: [ST.pulse, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'bit', look: {}, scene: 'pulse',
    fig: "Một xung ngang và một sóng dọc",
  },
  {
    kicker: '18.2', title: "Sóng tuần hoàn", sub: "λ = v/f",
    body: `
      <p class="lede">Một nguồn lặp lại chuyển động của nó phát ra một <b>sóng tuần hoàn</b>. Mỗi điểm của môi trường trải qua cùng một chu trình, hết lần này đến lần khác.</p>
      <p><b>Chu kì</b> <i>T</i> là thời gian của một chu trình, và <b>tần số</b> <i>f</i> là số chu trình mỗi giây:</p>
      <div class="eq">${tex(String.raw`T = \frac{1}{f}`)}</div>
      <p><b>Bước sóng</b> λ là chiều dài của một chu trình dọc theo sóng, từ đỉnh đến đỉnh. Trong một chu kì, sóng đi được một bước sóng, nên</p>
      <div class="eq">${tex(String.raw`v = \frac{\lambda}{T} = \lambda f \qquad \lambda = \frac{v}{f}`)}</div>
      <p><b>Ví dụ.</b> Sợi dây ở mục 14.1 (<i>v</i> = ${f(M.V_STRING)} m/s) được lắc với tần số ${f(M.PER.f)} Hz:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{${f(M.V_STRING)}}{${f(M.PER.f)}} = ${M.PER_LAM.toFixed(2)}\ \text{m} \\ T &= \frac{1}{${f(M.PER.f)}} = ${M.PER_T.toFixed(4)}\ \text{s}\end{aligned}`)}</div>
      <p>Hai đồ thị trông giống nhau nhưng nói những điều khác nhau. Độ dời theo vị trí, một ảnh chụp nhanh của cả sợi dây, cho thấy λ: ${tex.inline(String.raw`y(x) = A\cos(2\pi x/\lambda)`)}. Độ dời theo thời gian, của một điểm, cho thấy <i>T</i>: ${tex.inline(String.raw`y(t) = A\cos(2\pi f t)`)}.</p>
      <p>Nguồn quyết định tần số; môi trường quyết định tốc độ. Vì vậy với âm thanh, <b>độ cao</b> của âm cao hơn nghĩa là tần số cao hơn và bước sóng ngắn hơn: một âm thoa ${M.SOUND.f} Hz tạo ra các sóng dài ${M.SOUND_LAM.toFixed(3)} m trong không khí. Biên độ không phụ thuộc vào tần số, nhưng ở cùng biên độ, một sóng có tần số cao hơn mang nhiều năng lượng hơn.</p>`,
    cam: { target: [ST.per, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'point', look: {}, scene: 'per',
    fig: "Ảnh chụp nhanh và lịch sử của một sóng 40.0 Hz",
  },
  {
    kicker: '18.3', title: "Hành vi của sóng tại ranh giới", sub: "phản xạ, truyền qua, đôi khi bị đảo ngược",
    body: `
      <p class="lede">Khi một sóng đến ranh giới giữa hai môi trường, một phần của nó bị <b>phản xạ</b> trở lại và một phần được <b>truyền</b> vào môi trường mới.</p>
      <p>Khi đi vào một môi trường nơi sóng truyền <b>chậm hơn</b> (chẳng hạn một sợi dây nặng hơn), xung phản xạ quay lại <b>bị đảo ngược</b>. Khi đi vào môi trường nơi sóng truyền <b>nhanh hơn</b>, nó quay lại cùng chiều. Xung truyền qua luôn cùng chiều.</p>
      <p>Một sợi dây buộc vào tường là trường hợp cực đoan của môi trường chậm: đầu dây không thể chuyển động, và toàn bộ xung phản xạ bị đảo ngược. Một sợi dây có đầu tự do trượt phản xạ nó cùng chiều.</p>
      <p><b>Tần số</b> không đổi tại ranh giới: môi trường mới bị môi trường cũ lắc, từng chu kì một. Tốc độ thay đổi, nên bước sóng thay đổi theo.</p>
      <p><b>Ví dụ.</b> Sóng ${f(M.PER.f)} Hz của mục 14.2 truyền sang một sợi dây nặng hơn ${M.BND_MU} lần trên mỗi mét, dưới cùng lực căng:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v_2 &= \sqrt{\frac{${f(S.FT)}}{${M.BND_MU}(${S.mu.toFixed(4)})}} = ${f(M.V_HEAVY)}\ \text{m/s} \\ \lambda_2 &= \frac{${f(M.V_HEAVY)}}{${f(M.PER.f)}} = ${(M.V_HEAVY / M.PER.f).toFixed(2)}\ \text{m}\end{aligned}`)}</div>
      <p>Tốc độ giảm một nửa, bước sóng giảm một nửa, vẫn ${f(M.PER.f)} Hz như cũ. Trong hình, xung truyền qua hẹp hơn trên sợi dây chậm và rộng hơn trên sợi dây nhanh, vì cùng một lí do.</p>`,
    cam: { target: [ST.bnd, 0, 0], az: 0, el: 5, dist: 28 }, lit: 'lightHeavy', look: {}, scene: 'bnd',
    fig: "Một xung gặp sợi dây nặng hơn, và sợi dây nhẹ hơn",
  },
  {
    kicker: '18.4', title: "Sự phân cực", sub: "chỉ sóng ngang mới có thể phân cực",
    body: `
      <p class="lede">Trong một sóng ngang, môi trường, hoặc trường, chuyển động vuông góc với phương truyền, và vuông góc có thể là lên xuống, sang hai bên, hay bất kì hướng nào ở giữa. Một sóng chỉ dao động theo một hướng là sóng <b>phân cực</b>.</p>
      <p>Ánh sáng từ Mặt Trời hay một bóng đèn là ánh sáng <b>không phân cực</b>: điện trường của nó hướng theo mọi phương vuông góc với chùm tia, thay đổi liên tục. Một <b>kính phân cực</b> chỉ cho qua phần của trường dọc theo trục của nó, nên ánh sáng đi ra được phân cực dọc theo trục đó và có cường độ (công suất trên diện tích) thấp hơn.</p>
      <p>Một kính phân cực thứ hai, <b>kính phân tích</b>, xoay đến cùng trục sẽ cho ánh sáng đó đi qua. Xoay lệch đi, nó cho qua ít hơn, và khi vuông góc ở 90° thì nó không cho qua gì cả.</p>
      <p>Chỉ sóng ngang mới có thể phân cực. Ánh sáng có thể, đó là bằng chứng rằng ánh sáng là sóng ngang. Âm thanh thì không: không khí của nó chỉ chuyển động dọc theo phương truyền, nên không có hướng vuông góc nào để chọn.</p>
      <p>Ánh sáng phản xạ từ mặt nước hay mặt đường bị phân cực một phần, chủ yếu theo phương ngang. Kính râm phân cực có trục thẳng đứng, nên chúng chặn phần lớn ánh chói đó trong khi cho phần còn lại của cảnh vật đi qua.</p>`,
    cam: { target: [ST.pol + 0.4, 0, 0], az: 30, el: 18, dist: 30 }, lit: 'analyzer', look: {}, scene: 'pol',
    fig: "Một kính phân cực và một kính phân tích đang quay",
  },
  {
    kicker: '18.5', title: "Sóng điện từ", sub: "những trường tự mang chính mình",
    body: `
      <p class="lede">Một <b>sóng điện từ</b> là một điện trường và một từ trường cùng dao động. Mỗi trường biến thiên tạo ra trường kia, nên sóng không cần môi trường.</p>
      <p>Hai trường vuông góc với nhau và vuông góc với phương truyền: sóng điện từ là sóng ngang. Chúng tăng và giảm cùng pha. Trong chân không, mọi sóng điện từ đều truyền với <i>c</i> = ${sci(M.C_LIGHT)} m/s, nên λ = <i>c</i>/<i>f</i>.</p>
      <p><b>Ví dụ.</b> Một đài phát thanh FM phát ở ${f(M.FM.f / 1e6, 0)} MHz, và ánh sáng lục có bước sóng ${nm(M.GREEN.lam)} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{${sciT(M.C_LIGHT)}}{${sciT(M.FM.f)}} = ${M.FM_LAM.toFixed(2)}\ \text{m} \\ f &= \frac{${sciT(M.C_LIGHT)}}{${sciT(M.GREEN.lam)}} = ${sciT(M.GREEN_F)}\ \text{Hz}\end{aligned}`)}</div>
      <p><b>Phổ điện từ</b> là toàn bộ dải, theo thứ tự bước sóng giảm dần (và tần số tăng dần):</p>
      <p class="eq">${M.SPECTRUM.join(' → ')}</p>
      <p>Ánh sáng nhìn thấy là một dải hẹp ở giữa, từ đỏ (bước sóng dài nhất) qua cam, vàng, lục và lam đến tím (ngắn nhất). Điều quan trọng là thứ tự, không phải ranh giới chính xác của từng dải.</p>`,
    cam: { target: [ST.em, -0.5, 0], az: 16, el: 12, dist: 30 }, lit: 'efield', look: {}, scene: 'em',
    fig: "Một sóng điện từ và phổ của nó",
  },
  {
    kicker: '18.6', title: "Hiệu ứng Doppler", sub: "cao hơn ở phía trước, thấp hơn ở phía sau",
    body: `
      <p class="lede">Tiếng còi xe cứu thương nghe cao hơn khi nó tiến về phía bạn và hạ xuống khi nó đi qua và rời xa. Sự thay đổi đó là <b>hiệu ứng Doppler</b>.</p>
      <p>Nguồn phát ra một đỉnh sóng mỗi chu kì, mỗi đỉnh lan ra với tốc độ sóng từ nơi nguồn ở lúc nó được phát đi. Một nguồn chuyển động về phía người nghe đặt mỗi đỉnh mới gần đỉnh trước hơn, nên các đỉnh đến dồn lại: bước sóng ngắn hơn và tần số quan sát được <b>cao hơn</b>. Phía sau nguồn chúng thưa ra: bước sóng dài hơn và tần số <b>thấp hơn</b>.</p>
      <p>Điều tương tự xảy ra nếu người nghe chuyển động: về phía nguồn, nhiều đỉnh sóng hơn đến người nghe mỗi giây. Điều quan trọng là chuyển động tương đối. Lại gần: cao hơn; ra xa: thấp hơn. Tốc độ tương đối càng lớn, độ dịch càng lớn.</p>
      <p>Bản thân nguồn không đổi tần số của nó. Một người nghe chuyển động cùng nó nghe thấy độ cao thật.</p>
      <p>Ánh sáng cũng cho thấy hiệu ứng này. Một ngôi sao hay thiên hà đang rời xa chúng ta có ánh sáng bị dịch về phía bước sóng dài hơn (dịch chuyển đỏ); một vật đang lại gần bị dịch về phía bước sóng ngắn hơn.</p>
      <p>Trong hình, nguồn đung đưa qua lại với tốc độ lên tới ${f(M.DOP_RATIO, 2)} lần tốc độ sóng.</p>`,
    cam: { target: [ST.dop, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'crests', look: {}, scene: 'dop',
    fig: "Các đỉnh sóng từ một nguồn chuyển động",
  },
  {
    kicker: '18.7', title: "Giao thoa sóng và phách", sub: "sóng cộng lại ở nơi chúng gặp nhau",
    body: `
      <p class="lede">Khi hai sóng gặp nhau trong cùng một môi trường, độ dời tại mỗi điểm là tổng các độ dời mà từng sóng sẽ gây ra riêng rẽ. Đó là <b>nguyên lí chồng chất</b>.</p>
      <p>Hai xung chạy vào nhau, cộng lại khi chúng chồng lên nhau, rồi đi tiếp không đổi, như thể xung kia chưa từng ở đó. Nơi hai đỉnh hoặc hai đáy gặp nhau, các độ dời cộng lại: <b>giao thoa tăng cường</b>. Nơi một đỉnh gặp một đáy, chúng triệt tiêu: <b>giao thoa triệt tiêu</b>.</p>
      <p>Hai âm có tần số hơi khác nhau lúc cùng pha lúc lệch pha. Khi cùng pha chúng cộng lại và âm to; khi lệch pha chúng triệt tiêu và âm nhỏ. Độ to tăng giảm với <b>tần số phách</b>:</p>
      <div class="eq">${tex(String.raw`|f_\text{beat}| = |f_1 - f_2|`)}</div>
      <p><b>Ví dụ.</b> Các âm thoa ${M.FORKS.f1} Hz và ${M.FORKS.f2} Hz cùng vang lên tạo phách ${M.FORKS_BEAT} lần mỗi giây. Trong hình, ${M.BEAT.f1} Hz và ${M.BEAT.f2} Hz tạo phách ${M.BEAT_F} lần trong giây được hiển thị.</p>
      <p>Các nhạc công lên dây theo cách này: cho nốt vang lên cùng với một nốt chuẩn và chỉnh cho đến khi phách chậm dần rồi dừng. Phách cho bạn biết hiệu giữa các tần số, không phải tần số nào cao hơn; để biết, hãy đổi một tần số một chút và xem phách nhanh hơn hay chậm hơn.</p>`,
    cam: { target: [ST.sup, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'beats', look: {}, scene: 'sup',
    fig: "Các xung đi xuyên qua nhau, và phách",
  },
  {
    kicker: '18.8', title: "Sóng dừng", sub: "nút, bụng và các họa âm",
    body: `
      <p class="lede">Hai sóng giống hệt nhau truyền theo hai chiều ngược nhau, như một sóng trên dây và sóng phản xạ của nó từ đầu dây, cộng lại thành một <b>sóng dừng</b>: một mẫu dao động tại chỗ mà không lan truyền.</p>
      <p>Tại các <b>nút</b>, hai sóng luôn triệt tiêu nhau và môi trường không bao giờ chuyển động. Ở giữa chúng, tại các <b>bụng</b>, nó chuyển động nhiều nhất. Các nút liền kề cách nhau nửa bước sóng.</p>
      <p>Chỉ một số bước sóng nhất định vừa khít. Một sợi dây cố định ở cả hai đầu có một nút ở mỗi đầu, nên nó chứa một số nguyên lần nửa bước sóng, và các <b>họa âm</b> của nó là</p>
      <div class="eq">${tex(String.raw`\begin{gathered}\lambda_n = \frac{2L}{n} \qquad f_n = \frac{nv}{2L} \\ n = 1, 2, 3, \dots\end{gathered}`)}</div>
      <p><b>Ví dụ.</b> Sợi dây ${f(M.V_STRING)} m/s dài ${M.STAND.L.toFixed(2)} m. Âm cơ bản của nó là ${f(M.STAND_F1)} Hz, và họa âm bậc ba trong hình là ${f(M.standF(3), 0)} Hz, với λ = ${M.STAND_LAM.toFixed(3)} m.</p>
      <p>Trong một ống, không khí chuyển động qua lại dọc theo ống. Một đầu <b>hở</b> là bụng của độ dời; một đầu <b>kín</b> là nút. Một ống hở cả hai đầu hoạt động như sợi dây (và như một sợi dây tự do ở cả hai đầu): mọi họa âm đều có, ${tex.inline(String.raw`f_n = nv/2L`)}. Một ống kín một đầu có một nút ở một đầu và một bụng ở đầu kia, nên nó chứa một số lẻ lần một phần tư bước sóng: ${tex.inline(String.raw`f_n = nv/4L`)}, chỉ với <i>n</i> lẻ. Một sợi dây cố định ở một đầu và tự do ở đầu kia cũng vậy.</p>
      <table class="data">
        <tr><th>ống ${M.PIPE.L.toFixed(3)} m, <i>v</i> = ${M.V_SOUND} m/s</th><td><i>n</i> = 1</td><td>2</td><td>3</td></tr>
        <tr><th>hở cả hai đầu (Hz)</th><td>${f(M.OPEN_F(1), 0)}</td><td>${f(M.OPEN_F(2), 0)}</td><td>${f(M.OPEN_F(3), 0)}</td></tr>
        <tr><th>kín một đầu (Hz)</th><td>${f(M.CLOSED_F(1))}</td><td>không có</td><td>${f(M.CLOSED_F(3))}</td></tr>
      </table>`,
    cam: { target: [ST.stand, -0.3, 0], az: 0, el: 6, dist: 32 }, lit: 'nodes', look: {}, scene: 'stand',
    fig: "Sóng dừng trên một sợi dây và trong các ống",
  },
  {
    kicker: '18.9', title: "Nhiễu xạ", sub: "sóng lan qua các khe hở và quanh các mép",
    body: `
      <p class="lede">Một sóng đi qua một khe hở, hoặc qua một mép, lan ra vào vùng phía sau nó. Đó là <b>nhiễu xạ</b>. Nó mạnh nhất khi khe hở có kích thước cỡ bước sóng.</p>
      <p>Âm thanh, với bước sóng cỡ một mét, uốn quanh khung cửa, nên bạn nghe được quanh góc tường. Ánh sáng, với bước sóng gần ${nm(M.SS.lam)} nm, cần một khe hẹp hơn nhiều thì sự lan ra mới dễ thấy.</p>
      <p>Ánh sáng qua một khe đơn có bề rộng <i>a</i> tạo ra một vân sáng giữa rộng với các dải mờ hơn bên cạnh. Ánh sáng từ hai nửa khe triệt tiêu nhau tại các góc mà hiệu đường đi qua khe, ${tex.inline(String.raw`\Delta D = a\sin\theta`)}, là một số nguyên lần bước sóng:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}a\sin\theta = m\lambda \qquad a\frac{y_\text{min}}{L} \approx m\lambda \\ m = 1, 2, 3, \dots\end{gathered}`)}</div>
      <p>Dạng thứ hai dùng gần đúng góc nhỏ cho một màn cách khe một khoảng <i>L</i>.</p>
      <p><b>Ví dụ.</b> Ánh sáng ${nm(M.SS.lam)} nm đi qua một khe rộng ${mm(M.SS.a, 4)} mm lên một màn cách ${f(M.SS.L, 2)} m. Vân tối đầu tiên nằm ở</p>
      <div class="eq">${tex(String.raw`\begin{aligned}y_1 &= \frac{\lambda L}{a} = \frac{(${sciT(M.SS.lam)})(${f(M.SS.L, 2)})}{${sciT(M.SS.a)}} \\ &= ${(M.SS_Y1 * 100).toFixed(2)}\ \text{cm}\end{aligned}`)}</div>
      <p>Dải sáng trung tâm chạy từ cực tiểu thứ nhất bên này đến cực tiểu thứ nhất bên kia, ${(2 * M.SS_Y1 * 100).toFixed(2)} cm, rộng gấp đôi các dải khác. Một khe hẹp hơn làm hình mẫu trải rộng hơn. Hình mẫu cũng phụ thuộc vào hình dạng của khe hở: một lỗ tròn tạo ra một đĩa sáng với các vòng xung quanh.</p>`,
    cam: { target: [ST.slit + 2.2, 0, 0], az: 0, el: 6, dist: 31 }, lit: 'slitScreen', look: {}, scene: 'slit',
    fig: "Một khe đơn và các vân của nó",
  },
  {
    kicker: '18.10', title: "Giao thoa khe đôi và cách tử nhiễu xạ", sub: "d sin θ = mλ",
    body: `
      <p class="lede">Ánh sáng qua hai khe hẹp cách nhau một khoảng <i>d</i> lan ra từ mỗi khe và chồng lên nhau. Hai khe được chiếu sáng bởi cùng một sóng, nên chúng hoạt động như hai nguồn cùng pha, và trên một màn chúng tạo ra các <b>vân</b> sáng và tối cách đều nhau.</p>
      <p>Để đến một điểm ở góc θ, ánh sáng từ một khe đi xa hơn ánh sáng từ khe kia một đoạn ${tex.inline(String.raw`\Delta D = d\sin\theta`)}. Nơi đoạn đó là một số nguyên lần bước sóng, các sóng đến cùng pha và vân sáng:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}d\sin\theta = m\lambda \qquad d\frac{y_\text{max}}{L} \approx m\lambda \\ m = 0, 1, 2, \dots\end{gathered}`)}</div>
      <p>Ở giữa hai vân sáng, nơi Δ<i>D</i> bằng một số nguyên cộng nửa bước sóng, chúng triệt tiêu nhau. Các vân sáng cách đều nhau, Δ<i>y</i> = λ<i>L</i>/<i>d</i>, và mờ dần về hai bên vì chúng theo hình mẫu khe đơn của mỗi khe.</p>
      <p><b>Ví dụ.</b> Hai khe cách nhau ${mm(M.DS.d, 3)} mm, ánh sáng ${nm(M.DS.lam)} nm, màn cách ${f(M.DS.L, 2)} m:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta y &= \frac{(${sciT(M.DS.lam)})(${f(M.DS.L, 2)})}{${sciT(M.DS.d)}} \\ &= ${mm(M.DS_DY)}\ \text{mm}\end{aligned}`)}</div>
      <p>Thí nghiệm khe đôi của Young đã cho thấy điều này vào năm 1801. Các hạt sẽ tạo ra hai dải sáng; chỉ sóng mới có thể triệt tiêu nhau để tạo ra vân tối, nên đó là bằng chứng rằng ánh sáng là một sóng.</p>
      <p>Một <b>cách tử nhiễu xạ</b> có nhiều khe cách đều nhau. Các cực đại sáng của nó nằm ở cùng những góc, d sin θ = mλ, nhưng sắc nét và sáng hơn nhiều. Với ánh sáng trắng, vân trung tâm (<i>m</i> = 0) vẫn trắng, và mỗi bậc cao hơn trải ra thành một quang phổ với màu tím gần tâm nhất và màu đỏ xa nhất. Với ${M.GRATING.lines} vạch trên mm, màu đỏ bậc một (${nm(M.RED)} nm) nằm ở ${f(M.gratingDeg(M.RED))}° và màu tím (${nm(M.VIOLET)} nm) ở ${f(M.gratingDeg(M.VIOLET))}°.</p>`,
    cam: { target: [ST.dbl + 2.8, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'paths', look: {}, scene: 'dbl',
    fig: "Hai khe và các vân của chúng",
  },
  {
    kicker: '18.11', title: "Giao thoa màng mỏng", sub: "màu sắc từ hai lần phản xạ",
    body: `
      <p class="lede">Màu sắc của một bong bóng xà phòng hay một vết dầu loang đến từ ánh sáng phản xạ trên mặt trên của màng giao thoa với ánh sáng phản xạ trên mặt dưới của nó.</p>
      <p>Sự phản xạ trên một môi trường có chiết suất <b>lớn hơn</b> làm đảo sóng: một độ lệch pha 180°, nửa chu kì. Sự phản xạ trên chiết suất <b>nhỏ hơn</b> không đảo nó, và ánh sáng đi vào một môi trường mới thì không bao giờ bị đảo.</p>
      <p>Ở tới vuông góc, lần phản xạ thứ hai đi thêm 2<i>t</i> qua một màng có độ dày <i>t</i>, nơi bước sóng là λ/<i>n</i>. Đếm số lần đảo, rồi so sánh: nếu đúng một lần phản xạ bị đảo, hai tia đến cùng pha khi 2<i>t</i> là một số nguyên cộng một nửa của λ/<i>n</i>; nếu cả hai hoặc không lần nào bị đảo, khi 2<i>t</i> là một số nguyên lần λ/<i>n</i> (Δ<i>D</i> = <i>m</i>λ).</p>
      <p><b>Ví dụ.</b> Một màng xà phòng (<i>n</i> = ${M.SOAP.n}) có không khí ở cả hai bên, nên chỉ có phản xạ mặt trên bị đảo. Màng mỏng nhất phản xạ sáng ánh sáng ${nm(M.SOAP.lam)} nm có 2<i>t</i> = ½(λ/<i>n</i>):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t &= \frac{\lambda}{4n} = \frac{${nm(M.SOAP.lam)}\ \text{nm}}{4(${M.SOAP.n})} \\ &= ${(M.SOAP_T * 1e9).toFixed(1)}\ \text{nm}\end{aligned}`)}</div>
      <p>Mỗi độ dày tăng cường một bước sóng khác nhau, nên một màng có độ dày thay đổi cho thấy các dải màu. Một màng mỏng hơn nhiều so với bước sóng hầu như không phản xạ gì: phản xạ mặt trên bị đảo triệt tiêu phản xạ mặt dưới, và một bong bóng tối đi ngay trước khi vỡ.</p>
      <p>Một <b>lớp phủ chống phản xạ</b> trên một thấu kính hoạt động theo cách ngược lại. Magie florua (<i>n</i> = ${M.AR.n}) trên thủy tinh (<i>n</i> = ${M.AR.glass}): cả hai lần phản xạ đều trên chiết suất lớn hơn, cả hai đều bị đảo, và chúng triệt tiêu khi lớp phủ dày một phần tư bước sóng trong lớp phủ, ${tex.inline(String.raw`t = \lambda/4n`)} = ${(M.AR_T * 1e9).toFixed(1)} nm với ánh sáng ${nm(M.AR.lam)} nm.</p>`,
    cam: { target: [ST.film - 0.3, 0, 0], az: 0, el: 5, dist: 30 }, lit: 'sum', look: {}, scene: 'film',
    fig: "Hai lần phản xạ từ một màng xà phòng",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`;
export const PLATES = {
  string: { text: "Một sợi dây dài với một xung duy nhất chạy dọc theo nó. Mỗi đoạn dây chuyển động lên rồi xuống khi xung đi qua; còn xung thì chạy dọc theo dây.", facts: s => [["xung ở", `${f(M.pulseX(s.c))} (đơn vị vẽ)`], ["tốc độ trên sợi dây thực", `${f(M.V_STRING)} m/s`]] },
  bit: { text: "Một đoạn dây nhỏ. Nó chuyển động thẳng lên rồi xuống khi xung đi qua và kết thúc ở chỗ nó bắt đầu: sóng mang năng lượng, không mang vật chất.", facts: s => [['height', `${f(M.pulseY(1.0, s.c), 2)} (đơn vị vẽ)`]] },
  speed: { text: `Vận tốc của sóng. Trên một sợi dây, nó chỉ phụ thuộc vào lực căng và khối lượng trên đơn vị chiều dài: ${f(S.FT)} N và ${S.mu.toFixed(4)} kg/m cho ${f(M.V_STRING)} m/s.`, facts: () => [["v = √(F_T/(m/ℓ))", `${f(M.V_STRING)} m/s`]] },
  coils: { text: "Một hàng vòng lò xo, như một chiếc lò xo bị kéo giãn. Mỗi vòng chuyển động qua lại dọc theo hàng; những chỗ dồn lại (chỗ nén) và những chỗ thưa ra (chỗ giãn) truyền dọc theo đó. Âm thanh trong không khí là loại sóng này.", facts: () => [['wavelength', "từ chỗ nén đến chỗ nén"]] },
  coil: { text: "Một vòng lò xo. Nó dao động quanh vị trí của chính nó và không bao giờ đi theo sóng.", facts: s => [['displacement', `${f(M.longXi(1.0, s.c), 2)} (đơn vị vẽ)`]] },
  snapshot: { text: `Cả sợi dây tại một thời điểm: độ dời theo vị trí. Từ đỉnh đến đỉnh là một bước sóng, ${M.PER_LAM.toFixed(2)} m.`, facts: () => [["λ = v/f", `${M.PER_LAM.toFixed(2)} m`], ['amplitude', cm(M.PER.A)]] },
  point: { text: `Một điểm của sợi dây, cách ${M.PER_X0} m dọc theo dây. Nó chuyển động lên xuống; nó không chuyển động dọc theo sợi dây.`, facts: s => [['displacement', cm(M.perY(M.PER_X0, s.c))]] },
  lambda: { text: "Bước sóng: chiều dài của một chu trình đầy đủ của sóng, ở đây là từ một đỉnh đến đỉnh kế tiếp.", facts: () => [['λ', `${M.PER_LAM.toFixed(2)} m`]] },
  perV: { text: "Sóng đi một bước sóng trong mỗi chu kì, nên v = λ/T = λf.", facts: () => [['v', `${f(M.V_STRING)} m/s`]] },
  history: { text: "Độ dời của điểm được đánh dấu theo thời gian. Một chu trình mất một chu kì.", facts: s => [['t', `${(M.perTime(s.c) * 1000).toFixed(1)} ms`], ['displacement', cm(M.perY(M.PER_X0, s.c))]] },
  period: { text: "Chu kì: thời gian của một chu trình, T = 1/f.", facts: () => [['T', `${(M.PER_T * 1000).toFixed(1)} ms`], ['f', `${f(M.PER.f)} Hz`]] },
  amp: { text: "Biên độ: độ dời lớn nhất khỏi vị trí nghỉ. Nó do sợi dây bị lắc mạnh đến đâu quyết định, không phải do tần số.", facts: () => [['A', cm(M.PER.A)]] },
  lightHeavy: { text: "Một sợi dây nhẹ buộc vào một sợi dây nặng. Xung chậm lại trên sợi dây nặng, và sóng phản xạ quay lại bị đảo ngược.", facts: () => [['reflected', `${f(M.reflF(2, 1), 2)} chiều cao (đảo ngược)`], ['transmitted', `${f(M.transF(2, 1), 2)} chiều cao`]] },
  heavyLight: { text: "Một sợi dây nặng buộc vào một sợi dây nhẹ. Xung nhanh lên trên sợi dây nhẹ, và sóng phản xạ quay lại cùng chiều.", facts: () => [['reflected', `${f(M.reflF(1, 2), 2)} chiều cao (cùng chiều)`], ['transmitted', `${f(M.transF(1, 2), 2)} chiều cao`]] },
  polarizer: { text: "Một kính phân cực có trục thẳng đứng. Nó cho qua phần điện trường dọc theo trục của nó và hấp thụ phần còn lại, nên ánh sáng đi ra được phân cực theo phương thẳng đứng và yếu hơn.", facts: () => [['axis', 'vertical']] },
  analyzer: { text: "Một kính phân cực thứ hai, xoay một góc θ so với kính thứ nhất. Càng xoay nhiều, ánh sáng qua càng ít; ở 90° thì không qua gì cả.", facts: s => [['θ', `${f(M.polAngle(s.c), 0)}°`], ["trường được cho qua", `${(100 * M.polPass(s.c)).toFixed(0)}%`]] },
  field: { text: "Điện trường của ánh sáng, vẽ như các mũi tên dọc theo chùm tia. Trước kính phân cực nó hướng theo mọi phương vuông góc với chùm; sau đó, chỉ dọc theo trục.", facts: () => [['direction', "luôn vuông góc với chùm tia"]] },
  efield: { text: "Điện trường: lên và xuống, vuông góc với phương truyền.", facts: () => [["cùng pha với", "từ trường"]] },
  bfield: { text: "Từ trường: vuông góc với điện trường và với phương truyền, tăng và giảm cùng với nó.", facts: () => [] },
  cdir: { text: "Mọi sóng điện từ đều truyền với cùng một tốc độ trong chân không.", facts: () => [['c', `${sci(M.C_LIGHT)} m/s`]] },
  spectrum: { text: "Phổ điện từ, từ các bước sóng dài nhất đến ngắn nhất. Ánh sáng nhìn thấy là dải hẹp từ đỏ đến tím.", facts: () => [['order', M.SPECTRUM.join(', ')]] },
  source: { text: "Một nguồn âm đung đưa qua lại. Tần số riêng của nó không bao giờ đổi.", facts: s => [['velocity', `${f(M.dopV(s.c) / M.DOP.v, 2)} tốc độ sóng`]] },
  crests: { text: "Mỗi đỉnh sóng lan ra thành một vòng tròn từ nơi nguồn ở lúc nó được phát đi. Phía trước nguồn chuyển động chúng dồn lại; phía sau chúng thưa ra.", facts: () => [["một đỉnh sóng mỗi", `${M.DOP.Te} s (đã vẽ)`]] },
  earR: { text: "Một người nghe ở bên phải. Khi nguồn chuyển động về phía người đó, các đỉnh sóng đến gần nhau hơn: âm cao hơn.", facts: s => [['hears', M.dopV(s.c) > 0.15 ? "cao hơn nguồn" : M.dopV(s.c) < -0.15 ? "thấp hơn nguồn" : "độ cao riêng của nguồn"]] },
  earL: { text: "Một người nghe ở bên trái. Khi nguồn rời xa người đó, các đỉnh sóng đến cách xa nhau hơn: âm thấp hơn.", facts: s => [['hears', M.dopV(s.c) < -0.15 ? "cao hơn nguồn" : M.dopV(s.c) > 0.15 ? "thấp hơn nguồn" : "độ cao riêng của nguồn"]] },
  constructive: { text: "Hai xung cùng chiều gặp nhau. Trong lúc chúng chồng lên nhau, độ dời của sợi dây là tổng của chúng, cao gấp đôi; rồi mỗi xung đi tiếp không đổi.", facts: () => [["khi chồng lên hoàn toàn", "2 × chiều cao"]] },
  destructive: { text: "Một xung cùng chiều và một xung đảo ngược. Khi chồng lên hoàn toàn chúng triệt tiêu và sợi dây phẳng trong chốc lát; rồi mỗi xung đi tiếp không đổi.", facts: () => [["khi chồng lên hoàn toàn", '0']] },
  twoWaves: { text: `Hai sóng ${M.BEAT.f1} Hz và ${M.BEAT.f2} Hz trong một giây. Chúng bắt đầu cùng pha, lệch dần, rồi lại cùng pha.`, facts: () => [['f₁', `${M.BEAT.f1} Hz`], ['f₂', `${M.BEAT.f2} Hz`]] },
  beats: { text: "Tổng của chúng. Nó to ở nơi hai sóng cùng pha và im lặng ở nơi chúng triệt tiêu: phách.", facts: s => [["f_beat = |f₁ − f₂|", `${M.BEAT_F} Hz`], ['t', `${M.beatT(s.c).toFixed(2)} s`]] },
  standing: { text: `Một sợi dây dài ${M.STAND.L.toFixed(2)} m, cố định ở cả hai đầu, ở họa âm bậc ba: vừa ba nửa bước sóng.`, facts: () => [['f₃', `${f(M.standF(3), 0)} Hz`], ["λ₃ = 2L/3", `${M.STAND_LAM.toFixed(3)} m`]] },
  nodes: { text: "Các nút, không bao giờ chuyển động, cách nhau nửa bước sóng. Các bụng, ở giữa chúng, dao động mạnh nhất.", facts: () => [['nodes', `${M.STAND.n + 1}`], ['antinodes', `${M.STAND.n}`]] },
  openPipe: { text: "Một ống hở cả hai đầu, ở âm cơ bản. Không khí chuyển động nhiều nhất ở các đầu hở (bụng) và không chuyển động ở giữa (nút): vừa nửa bước sóng.", facts: () => [["f₁ = v/2L", `${f(M.OPEN_F(1), 0)} Hz`]] },
  closedPipe: { text: "Một ống kín một đầu, ở âm cơ bản. Không khí không thể chuyển động ở đầu kín (nút) và chuyển động nhiều nhất ở đầu hở: vừa một phần tư bước sóng.", facts: () => [["f₁ = v/4L", `${f(M.CLOSED_F(1))} Hz`], ["họa âm kế tiếp", `${f(M.CLOSED_F(3))} Hz (n = 3)`]] },
  slit: { text: "Khe. Bề rộng của nó thay đổi trong hình: so với bước sóng, nó càng hẹp thì sóng càng lan rộng.", facts: s => [['a', `${(M.slitA(s.c) / M.SLIT.lamD).toFixed(1)} λ`]] },
  slitWaves: { text: "Các đỉnh sóng thẳng đến khe; sau khe chúng lan ra thành các đường cong, chủ yếu trong dải sáng trung tâm.", facts: () => [] },
  slitScreen: { text: "Màn và cường độ trên đó: một vân sáng giữa rộng và các vân tối tại nơi a sin θ = mλ.", facts: s => [["vân tối đầu tiên", `θ = ${f(Math.asin(M.SLIT.lamD / M.slitA(s.c)) * 180 / Math.PI)}°`]] },
  slits: { text: "Hai khe hẹp được chiếu bởi cùng một sóng, nên chúng phát ra các sóng cùng pha.", facts: () => [['d', `${(M.DBL.d / M.DBL.lamD).toFixed(0)} λ (đã vẽ)`]] },
  dblWaves: { text: "Các đỉnh sóng từ hai khe. Nơi các đỉnh đỏ và xanh giao nhau, các sóng cộng lại; ở giữa, một đỉnh gặp một đáy và chúng triệt tiêu.", facts: () => [] },
  dblScreen: { text: "Các vân sáng cách đều nhau, mờ dần về phía mép nơi chúng theo hình mẫu khe đơn của chính mỗi khe.", facts: () => [] },
  paths: { text: "Các đường đi từ mỗi khe đến một điểm trên màn. Sáng nơi chúng chênh nhau một số nguyên lần bước sóng, tối nơi chúng chênh thêm một nửa.", facts: s => { const d = M.dblPath(M.dblProbe(s.c)) / M.DBL.lamD; return [['ΔD', `${d.toFixed(2)} λ`], ['here', Math.abs(d - Math.round(d)) < 0.12 ? 'bright' : Math.abs(d - Math.round(d)) > 0.38 ? 'dark' : 'between']]; } },
  film: { text: `Một màng xà phòng, n = ${M.SOAP.n}, có không khí ở cả hai bên. Độ dày của nó thay đổi trong hình.`, facts: s => [['t', `${f(M.filmT(s.c), 0)} nm`], ['2nt', `${f(2 * M.FILM.n * M.filmT(s.c), 0)} nm`]] },
  rays: { text: "Ánh sáng phản xạ ở mặt trên (màu đỏ) bị đảo: nó phản xạ trên chiết suất lớn hơn. Ánh sáng phản xạ ở mặt dưới (màu xanh) không bị đảo, nhưng đi thêm 2t qua màng.", facts: () => [['flips', "1 (chỉ mặt trên)"]] },
  sum: { text: `Hai lần phản xạ của ánh sáng ${M.FILM.lam} nm và tổng của chúng. Cùng pha, màng trông sáng; lệch nửa chu kì, tối.`, facts: s => { const t = M.filmT(s.c); return [['lag', `${(M.filmLag(t) % 1).toFixed(2)} cycle`], ["trường phản xạ", `${(100 * M.filmAmp(t)).toFixed(0)}% của mức lớn nhất`]]; } },
};
