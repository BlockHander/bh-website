// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2) + '';
const O = M.MIC, T = M.TEL;

export const PAGES = [
  {
    kicker: "Chương 4", title: "Dụng cụ quang học", sub: "mắt, kính lúp, kính hiển vi và kính thiên văn",
    body: `
      <p class="lede">Một dụng cụ quang học là vài thấu kính được sắp xếp sao cho ảnh cuối cùng rơi vào nơi mắt có thể dùng được, lớn hơn, sáng hơn, hoặc cả hai.</p>
      <p>Trong hình, một kính thiên văn lấy ánh sáng song song từ một ngôi sao qua vật kính tiêu cự dài, hội tụ nó tại một điểm, rồi cho nó đi ra qua thị kính tiêu cự ngắn, lại song song nhưng nghiêng gấp ${Math.abs(M.TEL_M)} lần. Khi ngôi sao trôi qua bầu trời, ảnh của nó quay xa gấp tám lần.</p>
      <p>Chương này bắt đầu với dụng cụ mà mọi thứ khác phục vụ, là mắt, rồi dựng kính lúp, kính hiển vi phức hợp và kính thiên văn từ các thấu kính của Chương 3, và kết thúc với điều giới hạn tất cả chúng: bao nhiêu ánh sáng lọt vào, và một thấu kính thật hội tụ nó sắc nét đến đâu.</p>
`,
    cam: { target: [ST.telescope + 6.8, 0, 0], az: 0, el: 6, dist: 54 }, lit: 'telOut', look: {}, scene: 'telescope',
    fig: "Kính thiên văn khúc xạ",
  },
  {
    kicker: '4.1', title: "Mắt", sub: "một thấu kính thay đổi được độ tụ",
    body: `
      <p class="lede">Mắt hội tụ ánh sáng bằng hai bộ phận: giác mạc cong, làm khoảng hai phần ba việc bẻ tia sáng, và thể thủy tinh phía sau nó. Coi như một thấu kính mỏng với võng mạc ở sau ${M.RETINA} cm (<b>mắt thu gọn</b>), một mắt thư giãn nhìn vô cực có độ tụ</p>
      <div class="eq">${tex(String.raw`P = \frac{1}{${(M.RETINA / 100).toFixed(4)}\ \text{m}} = ${M.P_RELAXED.toFixed(1)}\ \text{D}`)}</div>
      <p>Khoảng cách ảnh là cố định, nên để nhìn rõ vật gần hơn, mắt phải làm thể thủy tinh mạnh hơn. Các cơ làm thể thủy tinh phồng lên: đó là <b>điều tiết</b>. Để nhìn rõ ở <b>điểm cực cận</b> chuẩn ${M.NEAR} cm, độ tụ phải tăng thêm 1/${(M.NEAR / 100).toFixed(2)} m = ${M.ACCOMMODATION.toFixed(1)} D, lên ${M.P_NEAR.toFixed(1)} D. Trong hình, vật đi vào từ xa đến ${M.NEAR} cm và thể thủy tinh phồng lên để giữ ảnh trên võng mạc.</p>
      <p>Khoảng điều tiết thu hẹp theo tuổi, còn khoảng 1 D ở tuổi 60, đó là lý do kính đọc sách xuất hiện ở tuổi trung niên (<b>lão thị</b>).</p>
      <p>Mắt <b>cận thị</b> quá mạnh so với chiều dài của nó: không nhìn rõ được ngoài <b>điểm cực viễn</b>. Với điểm cực viễn ở ${M.MYOPE.far} cm, một thấu kính phân kì phải làm cho vật ở xa có vẻ như ở cách ${M.MYOPE.far} cm, nên <i>f</i> = ${f(M.MYOPE_F, 0)} cm và <i>P</i> = ${f(M.MYOPE_P, 1)} D. Mắt <b>viễn thị</b> có điểm cực cận ở ${M.HYPER.near} cm cần một thấu kính hội tụ cho ảnh của một trang sách cách ${M.NEAR} cm nằm ở ${M.HYPER.near} cm:</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = \frac{1}{${M.NEAR}} - \frac{1}{${M.HYPER.near}} \;\Rightarrow\; f = ${M.HYPER_F.toFixed(1)}\ \text{cm},\ P = +${M.HYPER_P.toFixed(1)}\ \text{D}`)}</div>
`,
    cam: { target: [ST.eye - 1.7, 0, 0], az: 0, el: 6, dist: 42 }, lit: 'eyeLens', look: {}, scene: 'eye',
    fig: "Mắt điều tiết",
  },
  {
    kicker: '4.2', title: "Kính lúp", sub: "tăng góc, không tăng kích thước",
    body: `
      <p class="lede">Một vật trông lớn đến đâu là do góc mà nó chiếm ở mắt. Đưa vật lại gần làm góc lớn hơn, nhưng mắt không nhìn rõ gần hơn ${M.NEAR} cm. Một thấu kính hội tụ cho phép đưa vật lại gần hơn nữa.</p>
      <p>Đặt vật tại tiêu điểm của thấu kính thì các tia ló song song: mắt thư giãn thấy ảnh ảo ở vô cực, chiếm góc <i>h</i>/<i>f</i> thay vì <i>h</i>/${M.NEAR} cm. <b>Số phóng đại góc</b> là</p>
      <div class="eq">${tex(String.raw`m_\theta = \frac{${M.NEAR}\ \text{cm}}{f} = \frac{${M.NEAR}}{${M.MAG.f}} = ${M.MAG_INF}`)}</div>
      <p>Dịch vật vào trong <i>F</i> một chút, đến ${M.MAG_SO_NEAR.toFixed(2)} cm, thì ảnh ảo đến gần ở ${M.NEAR} cm, điểm gần nhất mắt có thể nhìn rõ; số phóng đại tăng lên 1 + ${M.NEAR}/<i>f</i> = ${M.MAG_NEAR}. Trong hình, vật trượt giữa ${M.MAG_SO_NEAR.toFixed(2)} và ${M.MAG.far} cm, và các tia nét đứt kéo dài ngược về một ảnh lớn, cùng chiều, cách thấu kính từ ${M.NEAR} đến ${f(-M.imageAt(M.MAG.f, M.MAG.far), 0)} cm, ở cùng phía với vật. Đẩy vật ra đến <i>F</i> thì ảnh đó lùi ra vô cực.</p>
      <p>Tiêu cự càng ngắn thì phóng đại càng nhiều, nhưng các thấu kính đơn mạnh bị méo nặng; kính lúp thực tế dừng ở khoảng 10×. Hơn thế, hai thấu kính làm tốt hơn.</p>
`,
    cam: { target: [ST.magnifier - 6.3, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'magImage', look: {}, scene: 'magnifier',
    fig: "Một chiếc kính lúp",
  },
  {
    kicker: '4.3', title: "Kính hiển vi phức hợp", sub: "hai giai đoạn phóng đại",
    body: `
      <p class="lede"><b>Vật kính</b> của kính hiển vi, một thấu kính tiêu cự ngắn, tạo ra ảnh thật, ngược chiều và phóng đại của mẫu vật đặt ngay ngoài tiêu điểm của nó. Sau đó <b>thị kính</b>, một kính lúp, phóng đại ảnh đó thêm một lần nữa.</p>
      <p>Trong hình, vật kính có <i>f</i> = ${O.fo} cm và mẫu vật đặt ở ${O.so} cm, nên ảnh thứ nhất tạo ra tại</p>
      <div class="eq">${tex(String.raw`s_i = \frac{1}{1/${O.fo} - 1/${O.so}} = ${M.MIC_SI.toFixed(0)}\ \text{cm}, \qquad m_o = -\frac{${M.MIC_SI.toFixed(0)}}{${O.so}} = ${f(M.MIC_MO, 0)}`)}</div>
      <p>Thị kính (<i>f</i> = ${O.fe} cm) được đặt sao cho ảnh đó nằm ở tiêu điểm của nó, cách vật kính ${M.MIC_X.toFixed(1)} cm, nên ánh sáng ló ra song song và thị kính thêm ${M.NEAR}/${O.fe} = ${M.MIC_ME}×. Tổng là tích của hai, ${f(M.MIC_M, 0)}.</p>
      <p>Với dụng cụ thực, ảnh thứ nhất nằm cách tiêu điểm của vật kính một <b>chiều dài ống</b> chuẩn <i>L</i>, cho</p>
      <div class="eq">${tex(String.raw`M = -\frac{L}{f_o}\cdot\frac{${M.NEAR}\ \text{cm}}{f_e} = -\frac{${M.LAB.L}}{${M.LAB.fo}}\cdot\frac{${M.NEAR}}{${M.LAB.fe}} = ${f(M.LAB_M, 0).replace('−', '-')}`)}</div>
      <p>với ống ${M.LAB.L * 10} mm, vật kính ${M.LAB.fo * 10} mm (khắc 40×) và thị kính ${M.LAB.fe * 10} mm (10×). Phóng đại hơn khoảng 1000× không cho thấy thêm chi tiết nào: nhiễu xạ (Chương 6) làm nhòe mọi thứ mịn hơn khoảng nửa bước sóng ánh sáng.</p>
`,
    cam: { target: [ST.microscope + 7.2, 0, 0], az: 0, el: 6, dist: 44 }, lit: 'micRays', look: {}, scene: 'microscope',
    fig: "Một kính hiển vi phức hợp",
  },
  {
    kicker: '4.4', title: "Kính thiên văn", sub: "phóng đại góc",
    body: `
      <p class="lede">Một ngôi sao coi như ở vô cực: ánh sáng của nó tới thành các tia song song, nghiêng một góc θ của ngôi sao. Vật kính của kính thiên văn hội tụ chúng tại một điểm trên mặt phẳng tiêu, lệch khỏi trục một đoạn <i>f</i><sub>o</sub> tan θ.</p>
      <p>Thị kính dùng chung mặt phẳng tiêu đó (ống dài <i>f</i><sub>o</sub> + <i>f</i><sub>e</sub>), nên ánh sáng ló ra lại song song ở một góc mới θ′ với tan θ′ = (<i>f</i><sub>o</sub>/<i>f</i><sub>e</sub>) tan θ. Số phóng đại góc là</p>
      <div class="eq">${tex(String.raw`M = -\frac{f_o}{f_e} = -\frac{${T.fo}}{${T.fe}} = ${f(M.TEL_M, 0).replace('−', '-')}`)}</div>
      <p>Dấu trừ: kính thiên văn <b>Kepler</b>, gồm hai thấu kính hội tụ, cho thấy bầu trời lộn ngược. Trong hình, ngôi sao trôi giữa ${f(T.lo)}° và ${f(T.hi)}°, và ánh sáng ló ra quay giữa ${f(M.telOut(T.hi))}° và ${f(M.telOut(T.lo))}°. Kính thiên văn <b>Galilei</b> dùng thị kính phân kì đặt trước tiêu điểm, cho ảnh cùng chiều, như ống nhòm xem kịch.</p>
      <p>Một kính khúc xạ nhỏ với vật kính ${M.SCOPE.fo} mm và thị kính ${M.SCOPE.fe} mm phóng đại ${M.SCOPE_M}×: Mặt Trăng tròn, rộng khoảng ${M.MOON}°, chiếm ${(M.MOON * M.SCOPE_M).toFixed(0)}° tầm nhìn. Tuy nhiên phóng đại không phải điều chính. Nhiệm vụ lớn hơn của kính thiên văn là thu ánh sáng, tăng theo diện tích vật kính, và phân giải chi tiết, tăng theo đường kính của nó (Chương 6).</p>
`,
    cam: { target: [ST.telescope + 6.8, 0, 0], az: 0, el: 6, dist: 54 }, lit: 'telImage', look: {}, scene: 'telescope',
    fig: "Kính thiên văn khúc xạ",
  },
  {
    kicker: '4.5', title: "Khẩu độ và quang sai", sub: "số f, và vì sao một thấu kính là chưa đủ",
    body: `
      <p class="lede"><b>Màn chắn khẩu độ</b>, tức mống mắt của ống kính máy ảnh hay đồng tử của mắt, giới hạn chùm tia mà thấu kính nhận. Đường kính <i>D</i> của nó quyết định <b>số f</b>:</p>
      <div class="eq">${tex(String.raw`N = \frac{f}{D}`)}</div>
      <p>Ánh sáng tới mỗi điểm của ảnh tỉ lệ với diện tích màn chắn trên diện tích ảnh, tức là <i>D</i>²/<i>f</i>², nghĩa là 1/<i>N</i>². Các nấc khẩu độ máy ảnh cách nhau √2: ${M.STOPS.map(n => `<i>f</i>/${n}`).join(', ')}. Mỗi nấc giảm một nửa ánh sáng; từ <i>f</i>/2.8 đến <i>f</i>/4 giảm đi (4/2.8)² = ${M.lightRatio(2.8, 4).toFixed(2)}. Khẩu độ nhỏ hơn cũng cho độ sâu trường ảnh lớn hơn, vì các chùm sáng hẹp hơn.</p>
      <p>Một thấu kính thật có <b>quang sai</b>. Các tia ở mép hội tụ ngắn hơn các tia ở giữa (cầu sai, như với gương ở Chương 2), và nó còn tán sắc. Một thấu kính đơn bằng thủy tinh flint ở Chương 1, với <i>f</i> = ${M.AP.f} cm ở ánh sáng vàng, hội tụ ánh sáng lam tại</p>
      <div class="eq">${tex(String.raw`f_F = f_d\,\frac{n_d - 1}{n_F - 1} = ${M.F_BLUE.toFixed(2)}\ \text{cm}`)}</div>
      <p>và ánh sáng đỏ tại ${M.F_RED.toFixed(2)} cm, cách nhau ${(M.LCA * 10).toFixed(1)} mm: đó là <b>sắc sai</b>, các viền màu quanh mọi cạnh. Trong hình, màn chắn mở ra rồi đóng lại; các tiêu điểm màu đứng yên nhưng vệt nhòe giữa chúng tăng theo <i>D</i>. Cách chữa là <b>thấu kính kép tiêu sắc</b>, một thấu kính hội tụ bằng thủy tinh crown dán với một thấu kính phân kì flint yếu hơn, có độ tán sắc triệt tiêu nhau ở hai bước sóng. Chester Moor Hall làm chiếc đầu tiên vào những năm 1730; John Dollond lấy bằng sáng chế năm 1758.</p>
`,
    cam: { target: [ST.aperture + 6, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'stop', look: {}, scene: 'aperture',
    fig: "Một màn chắn khẩu độ và sắc sai",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`, deg = x => `${f(x, 2)}°`;
const fx = (s, k, fn) => fn(M.T(s, k));
export const PLATES = {
  globe: { text: `Mắt, vẽ như mắt thu gọn: một thấu kính với võng mạc ở sau nó ${M.RETINA} cm.`, facts: () => [["từ thấu kính đến võng mạc", cm(M.RETINA)]] },
  retina: { text: "Võng mạc, lớp nhạy sáng ở phía sau mắt. Ảnh phải rơi vào đó mới sắc nét.", facts: () => [["khoảng cách ảnh", cm(M.RETINA)]] },
  eyeLens: { text: "Độ tụ của mắt, giác mạc và thể thủy tinh cộng lại. Các cơ làm thể thủy tinh phồng lên để tăng độ tụ cho vật ở gần.", facts: s => fx(s, 'eye', c => { const V = M.eyeV(c); return [['object', Number.isFinite(M.eyeS(V)) ? cm(M.eyeS(V)) : "ở xa"], ['power', `${(M.P_RELAXED + V).toFixed(1)} D`]]; }) },
  eyeRays: { text: "Các tia từ một điểm ngay phía trước. Điểm càng gần, các tia khi tới càng xòe rộng, và thấu kính càng phải bẻ chúng nhiều.", facts: s => fx(s, 'eye', c => [["độ xòe (độ hội tụ)", `${M.eyeV(c).toFixed(2)} D`]]) },
  magLens: { text: `Một kính lúp, f = +${M.MAG.f} cm.`, facts: () => [['f', cm(M.MAG.f)], ["ảnh ở ∞", `${M.MAG_INF}×`], ["ảnh ở 25 cm", `${M.MAG_NEAR}×`]] },
  magObject: { text: `Vật, cao ${M.MAG.h} cm, trượt giữa F và ${M.MAG_SO_NEAR.toFixed(2)} cm.`, facts: s => fx(s, 'magnifier', c => [["<i>s</i><sub>o</sub>", cm(M.magSo(c))]]) },
  magImage: { text: "Ảnh ảo: cùng chiều, phóng đại, và đủ xa để mắt nhìn rõ.", facts: s => fx(s, 'magnifier', c => { const so = M.magSo(c), si = M.imageAt(M.MAG.f, so); return [["<i>s</i><sub>i</sub>", Math.abs(si) > 1e4 ? '∞' : cm(si)], ["số phóng đại góc", `${(M.NEAR / M.MAG.f + (Math.abs(si) > 1e4 ? 0 : M.NEAR / Math.abs(si))).toFixed(2)}×`]]; }) },
  magRays: { text: "Hai tia từ đỉnh vật: một tia song song với trục, ló ra qua F ở xa; một tia qua tâm, đi thẳng. Kéo dài ngược lại, chúng gặp nhau tại ảnh ảo.", facts: () => [] },
  objective: { text: `Vật kính, f = ${O.fo} cm. Nó tạo ảnh thật, ngược chiều, phóng đại của mẫu vật.`, facts: () => [["<i>f</i><sub>o</sub>", cm(O.fo)], ["<i>m</i><sub>o</sub>", f(M.MIC_MO, 0)]] },
  eyepiece: { text: `Thị kính, f = ${O.fe} cm, cách vật kính ${M.MIC_X.toFixed(1)} cm: một kính lúp cho ảnh thứ nhất.`, facts: () => [["<i>f</i><sub>e</sub>", cm(O.fe)], ["<i>m</i><sub>e</sub>", `${M.MIC_ME}×`]] },
  specimen: { text: `Mẫu vật, cách vật kính ${O.so} cm, ngay ngoài tiêu điểm của nó.`, facts: () => [["<i>s</i><sub>o</sub>", cm(O.so)]] },
  micImage: { text: "Ảnh thật thứ nhất, tại tiêu điểm của thị kính.", facts: () => [['at', cm(M.MIC_SI)], ['size', `${Math.abs(M.MIC_MO)}× mẫu vật, ngược chiều`]] },
  micRays: { text: "Ba tia từ đỉnh mẫu vật. Chúng cắt nhau tại ảnh thứ nhất và ló ra khỏi thị kính song song, cho mắt thư giãn.", facts: () => [['total', `${f(M.MIC_M, 0)}×`]] },
  telObjective: { text: `Vật kính, f = ${T.fo} cm.`, facts: () => [["<i>f</i><sub>o</sub>", cm(T.fo)]] },
  telEyepiece: { text: `Thị kính, f = ${T.fe} cm, sau vật kính ${T.fo + T.fe} cm.`, facts: () => [["<i>f</i><sub>e</sub>", cm(T.fe)], ['M', f(M.TEL_M, 0)]] },
  telImage: { text: "Ảnh của ngôi sao, một điểm trên mặt phẳng tiêu mà hai thấu kính dùng chung.", facts: s => fx(s, 'telescope', c => [['height', cm(T.fo * Math.tan(M.telA(c) * Math.PI / 180))]]) },
  telIn: { text: "Ánh sáng song song từ một ngôi sao ở xa, tới ở một góc nhỏ.", facts: s => fx(s, 'telescope', c => [['θ', deg(M.telA(c))]]) },
  telOut: { text: "Ánh sáng ló ra khỏi thị kính, lại song song ở góc lớn hơn ở phía bên kia của trục: ảnh bị ngược.", facts: s => fx(s, 'telescope', c => [['θ′', deg(-M.telOut(M.telA(c)))], ["tan θ′ / tan θ", f(M.TEL_M, 0)]]) },
  apLens: { text: `Một thấu kính đơn bằng thủy tinh flint đặc, f = ${M.AP.f} cm ở ánh sáng vàng.`, facts: () => [["f (lam)", cm(M.F_BLUE)], ["f (đỏ)", cm(M.F_RED)]] },
  stop: { text: "Màn chắn khẩu độ. Mở nó đến đường kính D cho ánh sáng vào tỉ lệ với D², tức là với 1/N².", facts: s => fx(s, 'aperture', c => { const D = M.apD(c); return [['D', cm(D)], ['N', `f/${M.fNumber(D).toFixed(1)}`]]; }) },
  apRed: { text: "Ánh sáng đỏ. Thủy tinh bẻ nó ít nhất, nên nó hội tụ xa nhất.", facts: () => [['focus', cm(M.F_RED)]] },
  apBlue: { text: "Ánh sáng lam. Thủy tinh bẻ nó nhiều nhất, nên nó hội tụ gần nhất.", facts: () => [['focus', cm(M.F_BLUE)], ["đỏ − lam", cm(M.LCA)]] },
};
