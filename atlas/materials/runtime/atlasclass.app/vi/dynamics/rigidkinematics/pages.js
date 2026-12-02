// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const C = M.SC60;

export const PAGES = [
  {
    kicker: "Chương 5", title: "Động học phẳng của vật rắn", sub: "mọi điểm của vật chuyển động như thế nào",
    body: `
      <p class="lede">Một chất điểm có một vận tốc. Một vật rắn có vận tốc khác nhau tại mỗi điểm, và nhiệm vụ của chương này là tìm tất cả từ một vài số: chuyển động của một điểm và tốc độ quay của vật.</p>
      <p>Một vật chuyển động trong mặt phẳng thuộc một trong ba dạng:</p>
      <ul>
        <li><b>Chuyển động tịnh tiến</b>: mọi đường thẳng trong vật giữ nguyên phương, nên mọi điểm có cùng vận tốc và gia tốc. Nó có thể chuyển động theo đường thẳng hoặc đường cong (cabin trên vòng đu quay).</li>
        <li><b>Quay quanh trục cố định</b>: mọi điểm chuyển động trên một đường tròn quanh trục (bánh đà, cánh cửa).</li>
        <li><b>Chuyển động song phẳng tổng quát</b>: cả hai cùng lúc (bánh xe lăn, thanh truyền).</li>
      </ul>
      <p>Một bánh xe bán kính ${M.WH.r} m lăn không trượt với ${M.WH.v} m/s, nên nó quay với ${tex.inline(String.raw`\omega = v/r = ${M.W_WH}\text{ rad/s}`)}. Điểm tiếp xúc của nó đứng yên tại khoảnh khắc đó. Mọi điểm khác chuyển động như thể bánh xe đang quay quanh điểm tiếp xúc: tâm với ${M.WH.v} m/s, đỉnh với ${g(M.V_TOP)} m/s, gấp đôi vận tốc của bánh xe, và các điểm ngang với trục với ${g(M.V_SIDE, 2)} m/s, hướng 45° xuống hoặc lên. Một điểm trên vành vẽ nên một đường xycloit, đứng yên mỗi lần chạm mặt đường.</p>
    `,
    cam: cam('open', 20, { az: -3, el: 4 }), lit: 'wVel', look: {}, scene: 'open',
    fig: "Điểm trên cùng chuyển động nhanh gấp đôi",
  },
  {
    kicker: '5.1', title: "Quay quanh trục cố định", sub: "θ, ω và α, và các điểm chúng mang theo",
    body: `
      <p class="lede">Một vật quay quanh trục cố định được mô tả bằng một góc θ, như một chất điểm trên đường thẳng được mô tả bằng một vị trí. <b>Vận tốc góc</b> và <b>gia tốc góc</b> của nó là</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \omega = \frac{d\theta}{dt}, \qquad \alpha = \frac{d\omega}{dt} \\ \alpha\,d\theta = \omega\,d\omega \end{gathered}`)}</div>
      <p>và với α không đổi, các công thức của Chương 1 áp dụng được: ${tex.inline(String.raw`\omega = \omega_0 + \alpha t`)}, ${tex.inline(String.raw`\theta = \omega_0 t + \tfrac12\alpha t^2`)}, ${tex.inline(String.raw`\omega^2 = \omega_0^2 + 2\alpha\theta`)}.</p>
      <p>Một điểm ở bán kính <i>r</i> chuyển động trên một đường tròn, nên các thành phần pháp tuyến và tiếp tuyến của Chương 1 cho chuyển động của nó:</p>
      <div class="eq">${tex(String.raw`v = \omega r, \qquad a_t = \alpha r, \qquad a_n = \omega^2 r`)}</div>
      <p>Một bánh đà bán kính ${M.FW.r} m bắt đầu từ trạng thái nghỉ với α = ${M.FW.al} rad/s². Sau ${M.FW.T} s, ${tex.inline(String.raw`\omega = ${M.W_FW}\text{ rad/s}`)} và nó đã quay được ${tex.inline(String.raw`\theta = \tfrac12(${M.FW.al})(${M.FW.T})^2 = ${M.TH_FW}\text{ rad}`)}, chỉ kém một vòng một chút. Một điểm trên vành khi đó chuyển động với ${g(M.VR_FW, 2)} m/s với</p>
      <div class="eq">${tex(String.raw`\begin{gathered} a_t = ${n(M.AT_FW, 2)}, \quad a_n = ${M.W_FW}^2(${M.FW.r}) = ${n(M.AN_FW, 2)} \\ a = \sqrt{a_t^2 + a_n^2} = ${n(M.A_FW, 2)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>gần như toàn bộ hướng về trục. Sau đó hình để nó quay theo quán tính rồi đưa nó về trạng thái nghỉ; trên đồ thị ω theo <i>t</i>, hệ số góc là α và diện tích là góc quay được.</p>
    `,
    cam: cam('spin', 23, { az: 2, el: 4, dx: 0.4 }), lit: 'fAcc', look: {}, scene: 'spin',
    fig: "Hệ số góc α, diện tích θ",
  },
  {
    kicker: '5.2', title: "Bánh răng và dây đai", sub: "một vận tốc tại chỗ tiếp xúc",
    body: `
      <p class="lede">Hai bánh răng ăn khớp, hoặc hai ròng rọc nối bằng một dây đai không trượt, có chung một vận tốc: các răng (hoặc dây đai) tại chỗ tiếp xúc chuyển động cùng nhau. Chỉ một sự thật đó liên kết chuyển động quay của chúng.</p>
      <div class="eq">${tex(String.raw`v = \omega_A r_A = \omega_B r_B \qquad \frac{\omega_B}{\omega_A} = \frac{r_A}{r_B}`)}</div>
      <p>Bánh răng A, bán kính ${M.GR.rA} m, quay với ${M.GR.wA} rad/s và dẫn động bánh răng B, bán kính ${M.GR.rB} m. Tại chỗ các răng ăn khớp, cả hai vành chuyển động với ${tex.inline(String.raw`${M.GR.wA}(${M.GR.rA}) = ${g(M.V_PITCH)}\text{ m/s}`)}, nên</p>
      <div class="eq">${tex(String.raw`\omega_B = \frac{${g(M.V_PITCH)}}{${M.GR.rB}} = ${g(M.W_B)}\text{ rad/s}`)}</div>
      <p>theo chiều ngược lại. Bánh răng lớn hơn quay chậm hơn ${M.GR.rB / M.GR.rA} lần; số răng cũng theo cùng tỉ lệ (8 trên 20 ở đây), vì răng được chia đều trên cả hai vành. Dây đai giữ nguyên chiều thay vì đảo chiều, trừ khi nó được bắt chéo.</p>
    `,
    cam: cam('gears', 18, { az: 2, el: 6 }), lit: 'gV', look: {}, scene: 'gears',
    fig: "Cùng vận tốc ở vành, tốc độ quay khác nhau",
  },
  {
    kicker: '5.3', title: "Vận tốc tương đối", sub: "vận tốc của B từ vận tốc của A",
    body: `
      <p class="lede">Nhìn từ một điểm A của vật, mọi điểm B khác chỉ có thể chuyển động trên một đường tròn quanh A, vì khoảng cách giữa chúng cố định. Vậy vận tốc của B là vận tốc của A cộng một chuyển động quay quanh A:</p>
      <div class="eq">${tex(String.raw`\mathbf v_B = \mathbf v_A + \boldsymbol\omega\times\mathbf r_{B/A}`)}</div>
      <p>Trong mặt phẳng, ${tex.inline(String.raw`\omega\,\mathbf k\times(x\,\mathbf i + y\,\mathbf j) = \omega(-y\,\mathbf i + x\,\mathbf j)`)}: thành phần tương đối bằng ω nhân với khoảng cách, vuông góc với đường AB.</p>
      <p>Một cơ cấu tay quay – con trượt: tay quay OA, ${M.SC.r} m, quay đều với ${M.SC.w} rad/s ngược chiều kim đồng hồ; thanh truyền AB, ${M.SC.l} m, dẫn con trượt B dọc theo đường đi qua O. Tại θ = ${M.SC.deg}°, A chuyển động với ${tex.inline(String.raw`\omega r = ${g(Math.hypot(...C.vA))}\text{ m/s}`)} vuông góc với tay quay, ${tex.inline(String.raw`\mathbf v_A = (${n(C.vA[0], 3)},\ ${n(C.vA[1], 3)})`)}, và ${tex.inline(String.raw`\mathbf r_{B/A} = (${n(C.rBA[0], 4)},\ ${n(C.rBA[1], 4)})`)} m. B chỉ chuyển động dọc theo <i>x</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf j: \quad 0 &= ${n(C.vA[1], 3)} + ${n(C.rBA[0], 4)}\,\omega_{AB} \\ \mathbf i: \quad v_B &= ${n(C.vA[0], 3)} + ${n(-C.rBA[1], 4)}\,\omega_{AB} \end{aligned}`)}</div>
      <p>nên ${tex.inline(String.raw`\omega_{AB} = ${n(C.wAB, 2)}\text{ rad/s}`)} (cùng chiều kim đồng hồ) và ${tex.inline(String.raw`v_B = ${n(C.vB, 2)}\text{ m/s}`)}: con trượt chuyển động về phía O với ${g(-C.vB, 2)} m/s. Các mũi tên mảnh tại B cộng hai thành phần. Đồ thị cho thấy v<sub>B</sub> suốt một vòng: bằng không tại hai điểm chết, nơi tay quay và thanh truyền thẳng hàng.</p>
    `,
    cam: cam('crank', 19, { az: -2 }), lit: 'cRel', look: {}, scene: 'crank',
    fig: "Hai phần tạo nên vận tốc của B",
  },
  {
    kicker: '5.4', title: "Tâm vận tốc tức thời bằng không", sub: "điểm mà vật quay quanh trong khoảnh khắc này",
    body: `
      <p class="lede">Tại mỗi thời điểm, một vật chuyển động phẳng (không tịnh tiến) có một điểm, có thể nằm ngoài vật, với vận tốc bằng không: <b>tâm vận tốc tức thời bằng không</b>, IC. Trong khoảnh khắc đó mọi điểm chuyển động như thể vật đang quay quanh IC:</p>
      <div class="eq">${tex(String.raw`v = \omega\,r_{/IC}`)}</div>
      <p>vuông góc với đường nối từ IC. Để tìm nó, kẻ các đường vuông góc với vận tốc của hai điểm; chúng cắt nhau tại IC. IC của một bánh xe lăn là điểm tiếp xúc của nó, như phần mở đầu đã cho thấy.</p>
      <p>Một chiếc thang dài ${M.LD.L} m trượt với đầu trên A trên tường và chân B trên sàn; B được kéo ra với ${M.LD.vB} m/s. Khi thang hợp với sàn góc ${M.LD.deg}°, đường vuông góc với v<sub>B</sub> là đường thẳng đứng qua B và đường vuông góc với v<sub>A</sub> là đường nằm ngang qua A, nên IC ở cao hơn B ${n(M.LD.L * Math.sin(M.LD.deg * Math.PI / 180), 2)} m và cách A ${n(M.LD.L * Math.cos(M.LD.deg * Math.PI / 180), 2)} m về phía ngoài:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \omega = \frac{${M.LD.vB}}{${n(M.LD.L * Math.sin(M.LD.deg * Math.PI / 180), 2)}} = ${n(M.W_LD, 2)}\text{ rad/s} \\ v_A = ${n(M.W_LD, 2)}\,(${n(M.LD.L * Math.cos(M.LD.deg * Math.PI / 180), 3)}) = ${n(M.VA_LD, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>hướng xuống. Điểm giữa, G, luôn cách IC ${M.LD.L / 2} m (một nửa đường chéo của hình chữ nhật tạo với góc tường), nên ${tex.inline(String.raw`v_G = ${n(M.W_LD, 2)}(${M.LD.L / 2}) = ${n(M.VG_LD, 2)}\text{ m/s}`)}, và G chuyển động trên một đường tròn quanh góc tường. IC dịch chuyển khi thang trượt: nó chỉ là tâm đối với vận tốc, không phải đối với gia tốc.</p>
    `,
    cam: cam('ladder', 17, { az: 2, el: 4 }), lit: 'lIC', look: {}, scene: 'ladder',
    fig: "Quay quanh một điểm chuyển động",
  },
  {
    kicker: '5.5', title: "Gia tốc tương đối", sub: "gia tốc của B từ gia tốc của A",
    body: `
      <p class="lede">Lấy đạo hàm quy tắc vận tốc cho quy tắc gia tốc. Nhìn từ A, điểm B chuyển động trên một đường tròn quanh A, nên gia tốc tương đối của nó có thành phần tiếp tuyến và pháp tuyến:</p>
      <div class="eq">${tex(String.raw`\mathbf a_B = \mathbf a_A + \boldsymbol\alpha\times\mathbf r_{B/A} - \omega^2\,\mathbf r_{B/A}`)}</div>
      <p>Hãy tìm ω từ các vận tốc trước; nó xuất hiện dưới dạng bình phương. IC không giúp được gì ở đây: gia tốc của chính nó khác không.</p>
      <p>Cũng cơ cấu tay quay – con trượt đó tại θ = ${M.SC.deg}°. Tay quay quay đều, nên gia tốc của A hoàn toàn hướng về O, ${tex.inline(String.raw`\omega^2 r = ${g(Math.hypot(...C.aA))}\text{ m/s}^2`)}: ${tex.inline(String.raw`\mathbf a_A = (${n(C.aA[0], 2)},\ ${n(C.aA[1], 2)})`)}. Với ${tex.inline(String.raw`\omega_{AB}^2 = ${n(C.wAB ** 2, 3)}`)} từ trang 5.3, thành phần pháp tuyến là ${tex.inline(String.raw`-\omega_{AB}^2\,\mathbf r_{B/A} = (${n(-(C.wAB ** 2) * C.rBA[0], 3)},\ ${n(-(C.wAB ** 2) * C.rBA[1], 3)})`)}. Gia tốc của B chỉ dọc theo <i>x</i>, nên:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} 0 &= ${n(C.aA[1], 2)} + ${n(C.rBA[0], 4)}\,\alpha_{AB} + ${n(-(C.wAB ** 2) * C.rBA[1], 3)} \\ a_B &= ${n(C.aA[0], 2)} + ${n(-C.rBA[1], 4)}\,\alpha_{AB} ${n(-(C.wAB ** 2) * C.rBA[0], 3)} \end{aligned}`)}</div>
      <p>vậy ${tex.inline(String.raw`\alpha_{AB} = ${n(C.aAB, 2)}\text{ rad/s}^2`)} (ngược chiều kim đồng hồ) và ${tex.inline(String.raw`a_B = ${n(C.aB, 2)}\text{ m/s}^2`)}. Đồ thị cho thấy a<sub>B</sub> qua một vòng quay: lớn nhất tại điểm chết ngoài, ${tex.inline(String.raw`r\omega^2(1 + r/l)`)} = ${g(-M.crank(0).aB, 2)} m/s² hướng về O, và nhỏ hơn tại điểm chết trong, ${g(M.crank(Math.PI).aB, 2)} m/s². Động cơ piston bị rung chính vì sự không đều này.</p>
    `,
    cam: cam('crankacc', 19, { az: 2 }), lit: 'xRel', look: {}, scene: 'crankacc',
    fig: "Ba phần tạo nên gia tốc của B",
  },
  {
    kicker: '5.6', title: "Lăn không trượt", sub: "tâm và chuyển động quay, gắn với nhau",
    body: `
      <p class="lede">Một bánh xe lăn không trượt quay một vòng cho mỗi chu vi nó đi được, nên tâm và chuyển động quay của nó gắn với nhau:</p>
      <div class="eq">${tex(String.raw`v_G = \omega r, \qquad a_G = \alpha r`)}</div>
      <p>Điểm tiếp xúc có vận tốc bằng không, nhưng gia tốc thì không. Áp dụng quy tắc gia tốc tương đối từ G đến điểm tiếp xúc C, nằm cách <i>r</i> thẳng bên dưới: phần α là ${tex.inline(String.raw`\alpha r`)} hướng ngược lại, triệt tiêu đúng ${tex.inline(String.raw`a_G`)}, và phần còn lại là</p>
      <div class="eq">${tex(String.raw`a_C = \omega^2 r \quad\text{straight up}`)}</div>
      <p>Một đĩa bán kính ${M.RL.r} m đang lăn với ${M.RL.v} m/s và tăng tốc với ${M.RL.a} m/s², nên ω = ${M.W_RL} rad/s và α = ${M.AL_RL} rad/s². Điểm tiếp xúc của nó có gia tốc hướng lên ${tex.inline(String.raw`${M.W_RL}^2(${M.RL.r}) = ${g(M.A_CONTACT[1])}\text{ m/s}^2`)}: nó đang bị nhấc khỏi mặt đất khi điểm kế tiếp đi xuống. Điểm trên cùng có ${tex.inline(String.raw`a_G + \alpha r = ${g(M.A_TOP[0])}`)} m/s² về phía trước và ${g(-M.A_TOP[1])} m/s² hướng xuống, tổng cộng ${g(Math.hypot(...M.A_TOP), 2)} m/s². Khi hình tăng tốc, các phần ω² tăng theo bình phương vận tốc trong khi a<sub>G</sub> giữ nguyên.</p>
    `,
    cam: cam('roll', 20, { az: -2, el: 4 }), lit: 'rContact', look: {}, scene: 'roll',
    fig: "Đứng yên, nhưng có gia tốc",
  },
];

const P = (scene, s) => M.phase(scene, s);
const deg = r => ((r * 180 / Math.PI) % 360 + 360) % 360;
const ck = (k, s) => M.crank(M.scTh(P(k, s)));
const lad = s => { const u = P('ladder', s), th = M.ldTh(u), vb = M.ldVB(u); return { th, vb, w: vb / (M.LD.L * Math.sin(th)) }; };

export const PLATES = {
  wWheel: { text: `Một bánh xe bán kính ${M.WH.r} m lăn với ${M.WH.v} m/s không trượt.`, facts: () => [['ω', `${M.W_WH} rad/s`]] },
  wVel: { text: "Vận tốc của các điểm trên đường thẳng đứng và ngang với trục. Mỗi vận tốc bằng ω nhân với khoảng cách đến điểm tiếp xúc với mặt đất, vuông góc với đường đó.", facts: () => [['top', `${g(M.V_TOP)} m/s`], ['center', `${M.WH.v} m/s`], ["ngang với trục", `${g(M.V_SIDE, 2)} m/s`]] },
  wIC: { text: "Điểm tiếp xúc: đứng yên tại khoảnh khắc này. Đường nét đứt qua các đầu mũi tên gặp nó.", facts: () => [['v', '0']] },
  wCyc: { text: "Một điểm trên vành. Quỹ đạo của nó là một xycloit, có một điểm lùi mỗi khi nó chạm đất.", facts: s => [['rolled', `${g(M.whX(P('open', s)), 2)} m`]] },
  fWheel: { text: `Một bánh đà bán kính ${M.FW.r} m trên trục cố định.`, facts: s => { const f = M.fw(M.fwT(P('spin', s))); return [['ω', `${g(f.w, 2)} rad/s`], ['α', `${g(f.al)} rad/s²`], ['θ', `${g(f.th, 2)} rad`]]; } },
  fPoint: { text: "Một điểm trên vành. Vận tốc của nó là ωr, dọc theo vành.", facts: s => [['v', `${g(M.fw(M.fwT(P('spin', s))).w * M.FW.r, 2)} m/s`]] },
  fAcc: { text: "Gia tốc của điểm trên vành: αr dọc theo vành và ω²r hướng về trục.", facts: s => { const f = M.fw(M.fwT(P('spin', s))); return [['aₜ', `${g(f.al * M.FW.r, 2)} m/s²`], ['aₙ', `${g(f.w * f.w * M.FW.r, 2)} m/s²`]]; } },
  fGraph: { text: "ω theo t: tăng với 3 rad/s², đều, rồi giảm với 3 rad/s². Phần tô là góc đã quay.", facts: () => [["toàn bộ hành trình", `${g(6 * Math.PI, 2)} rad (3 vòng)`]] },
  gA: { text: `Bánh răng A, bán kính ${M.GR.rA} m, 8 răng.`, facts: () => [['ω', `${M.GR.wA} rad/s`]] },
  gB: { text: `Bánh răng B, bán kính ${M.GR.rB} m, 20 răng.`, facts: () => [['ω', `${g(M.W_B)} rad/s, theo chiều ngược lại`]] },
  gV: { text: "Tại chỗ các răng ăn khớp, cả hai vành chuyển động cùng nhau.", facts: () => [['v', `${g(M.V_PITCH)} m/s`]] },
  cCrank: { text: `Tay quay, ${M.SC.r} m, quay đều với ${M.SC.w} rad/s quanh O.`, facts: s => [['θ', `${g(deg(M.scTh(P('crank', s))), 0)}°`]] },
  cMain: { text: "Vận tốc của A, vuông góc với tay quay, và của B, dọc theo rãnh dẫn.", facts: s => { const c = ck('crank', s); return [['v_A', `${g(Math.hypot(...c.vA), 2)} m/s`], ['v_B', `${g(c.vB, 2)} m/s`]]; } },
  cRel: { text: "Tại B: một bản sao của v_A, rồi ω_AB × r_B/A từ đầu mút của nó. Chúng cộng lại thành v_B.", facts: s => { const c = ck('crank', s); return [['ω_AB', `${g(c.wAB, 2)} rad/s`]]; } },
  cGraph: { text: "Vận tốc của con trượt với mọi góc quay của tay quay. Nó bằng không tại hai điểm chết.", facts: () => [["tại 60°", `${g(C.vB, 2)} m/s`]] },
  lLadder: { text: `Một chiếc thang ${M.LD.L} m, chân thang bị kéo ra rồi đẩy lại với ${M.LD.vB} m/s.`, facts: s => [['angle', `${g(lad(s).th * 180 / Math.PI, 1)}°`]] },
  lIC: { text: "Tâm vận tốc tức thời: vuông góc với vận tốc của A và B. Nó dịch chuyển khi thang trượt.", facts: s => [['ω', `${g(lad(s).w, 2)} rad/s`]] },
  lVel: { text: "Vận tốc của hai đầu mút, mỗi vận tốc bằng ω nhân với khoảng cách của nó đến IC.", facts: s => { const { th, vb, w } = lad(s); return [['v_B', `${g(vb, 2)} m/s`], ['v_A', `${g(Math.abs(w) * M.LD.L * Math.cos(th), 2)} m/s`]]; } },
  lG: { text: "Điểm giữa của thang: luôn cách góc tường L/2, nên nó chuyển động trên một đường tròn.", facts: s => [['v_G', `${g(Math.abs(lad(s).w) * M.LD.L / 2, 2)} m/s`]] },
  xCrank: { text: "Cơ cấu tay quay – con trượt ở trang 5.3.", facts: s => [['θ', `${g(deg(M.scTh(P('crankacc', s))), 0)}°`]] },
  xMain: { text: "Gia tốc của A (hướng về O) và của B (dọc theo rãnh dẫn).", facts: s => { const c = ck('crankacc', s); return [['a_A', `${g(Math.hypot(...c.aA), 1)} m/s²`], ['a_B', `${g(c.aB, 2)} m/s²`]]; } },
  xRel: { text: "Tại B: một bản sao của a_A, rồi α_AB × r_B/A, rồi −ω_AB² r_B/A. Chúng cộng lại thành a_B.", facts: s => { const c = ck('crankacc', s); return [['α_AB', `${g(c.aAB, 2)} rad/s²`], ['ω_AB²', `${g(c.wAB ** 2, 2)} rad²/s²`]]; } },
  xGraph: { text: "Gia tốc của con trượt với mọi góc quay của tay quay.", facts: () => [["tại 60°", `${g(C.aB, 2)} m/s²`], ["tại 0°", `${g(M.crank(0).aB, 2)} m/s²`]] },
  rDisk: { text: `Một đĩa bán kính ${M.RL.r} m, lăn và tăng tốc với ${M.RL.a} m/s².`, facts: s => [['v_G', `${g(M.rlV(M.rlT(P('roll', s))), 2)} m/s`], ['α', `${M.AL_RL} rad/s²`]] },
  rAG: { text: "Gia tốc của tâm, dọc theo sàn, và vận tốc của nó.", facts: () => [['a_G', `${M.RL.a} m/s²`]] },
  rContact: { text: "Điểm tiếp xúc: đứng yên trong khoảnh khắc, nhưng có gia tốc thẳng lên ω²r.", facts: s => { const v = M.rlV(M.rlT(P('roll', s))); return [['a', `${g(v * v / M.RL.r, 2)} m/s²`]]; } },
  rRim: { text: "Điểm trên cùng và hai điểm ngang với tâm, mỗi điểm a_G + α × r − ω² r.", facts: s => { const v = M.rlV(M.rlT(P('roll', s))); return [['top', `${g(Math.hypot(...M.rollA(Math.PI / 2, v)), 2)} m/s²`]]; } },
};
export const PRACTICE = {};   // the paid questions are in problems/rigidkinematics.mjs
