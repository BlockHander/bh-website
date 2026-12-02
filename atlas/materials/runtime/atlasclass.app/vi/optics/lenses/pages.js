// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, UNIT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -5e-4 ? '-' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2) + '';
const CL = M.CONV, DL = M.DIV, S = M.SURF, P = M.PAIR, PX = M.PAIR_EX;
const si = (O, so) => M.imageAt(O.f, so);
const mid = (X, [x0, x1]) => X + (x0 + x1) / 2 * UNIT;
const cases = O => `<table class="data">
        <tr><th><i>s</i><sub>o</sub> (cm)</th><th><i>s</i><sub>i</sub> (cm)</th><th><i>M</i></th><th>ảnh</th></tr>
        ${O.stops.map(so => `<tr><td>${g(so)}</td><td>${f(si(O, so), 2)}</td><td>${f(M.magOf(O.f, so), 2)}</td><td>${M.kindOf(O.f, so)}</td></tr>`).join('')}
      </table>`;
const worked = (O, so) => String.raw`\begin{aligned}\frac{1}{s_i} &= \frac{1}{f} - \frac{1}{s_o} = \frac{1}{${t(O.f, 0)}} - \frac{1}{${g(so)}} \\ s_i &= ${t(si(O, so), 2)}\ \text{cm} \\ M &= -\frac{s_i}{s_o} = ${t(M.magOf(O.f, so), 2)}\end{aligned}`;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Khúc xạ và thấu kính", sub: "mặt cong, thấu kính mỏng và hệ hai thấu kính",
    body: `
      <p class="lede">Một thấu kính là hai mặt cong bằng thủy tinh. Mỗi mặt bẻ ánh sáng theo định luật Snell, và độ cong của chúng được chọn sao cho mọi tia từ một điểm của vật đều bị bẻ về một điểm của ảnh.</p>
      <p>Trong hình, một mũi tên đỏ trượt dọc trục của một thấu kính hội tụ. Ba tia từ đỉnh của nó đi qua thấu kính và gặp nhau tại ảnh màu lam, thật và ngược chiều khi mũi tên ở ngoài tiêu điểm, ảo và cùng chiều khi nó di chuyển vào trong.</p>
      <p>Chương này dựng thấu kính từ một mặt cong, tìm tiêu cự của nó từ hình dạng (công thức người làm kính), làm việc với công thức thấu kính mỏng cho thấu kính hội tụ và phân kì, rồi ghép hai thấu kính lại, khởi đầu của mọi dụng cụ quang học.</p>
`,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: 4, el: 7, dist: 56 }, lit: 'clImage', look: {}, scene: 'conv',
    fig: "Một thấu kính tạo ảnh",
  },
  {
    kicker: '3.1', title: "Khúc xạ tại một mặt cong", sub: "một mặt đã tạo được ảnh",
    body: `
      <p class="lede">Ánh sáng từ một điểm trong không khí tới đầu tròn của một thanh thủy tinh. Mỗi tia gặp mặt cong ở một góc riêng so với pháp tuyến, hướng về tâm cong, và bị bẻ theo định luật Snell. Gần trục, tất cả chúng đều bị bẻ về một điểm bên trong thủy tinh.</p>
      <p>Với các tia gần trục, sin θ ≈ θ, và hình học cho một phương trình cho một mặt cầu đơn giữa các chiết suất <i>n</i><sub>1</sub> và <i>n</i><sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`\frac{n_1}{s_o} + \frac{n_2}{s_i} = \frac{n_2 - n_1}{R}`)}</div>
      <p><i>R</i> ở đây dương vì tâm cong nằm trong thủy tinh, sau mặt cong. Với <i>R</i> = +${S.R} cm, <i>n</i><sub>2</sub> = ${S.n2.toFixed(2)} và nguồn cách ${S.ex} cm:</p>
      <div class="eq">${tex(String.raw`\frac{${S.n2.toFixed(2)}}{s_i} = \frac{${(S.n2 - S.n1).toFixed(2)}}{${S.R}} - \frac{${S.n1.toFixed(2)}}{${S.ex}} \quad\Rightarrow\quad s_i = ${M.SURF_EX.toFixed(0)}\ \text{cm}`)}</div>
      <p>Ánh sáng từ rất xa (<i>s</i><sub>o</sub> → ∞) hội tụ tại <i>n</i><sub>2</sub><i>R</i>/(<i>n</i><sub>2</sub> − <i>n</i><sub>1</sub>) = ${M.SURF_F2.toFixed(0)} cm bên trong. Giác mạc của mắt hoạt động theo cách này: phần lớn việc hội tụ của mắt do một mặt cong này đảm nhiệm.</p>
      <p>Một mặt phẳng là trường hợp <i>R</i> → ∞, cho <i>s</i><sub>i</sub> = −(<i>n</i><sub>2</sub>/<i>n</i><sub>1</sub>)<i>s</i><sub>o</sub>: <b>độ sâu biểu kiến</b>. Nhìn xuống nước, một con cá ở sâu ${M.FISH.depth} cm trông chỉ sâu ${M.FISH_SEEN.toFixed(0)} cm (${M.FISH.depth} × ${M.N_AIR.toFixed(2)}/${M.N_WATER}), đó là lý do bể bơi trông nông hơn thực tế.</p>
`,
    cam: { target: [ST.surface + 1.3, 0, 0], az: 0, el: 6, dist: 44 }, lit: 'surfRays', look: {}, scene: 'surface',
    fig: "Một mặt thủy tinh cong",
  },
  {
    kicker: '3.2', title: "Công thức người làm kính", sub: "tiêu cự từ hình dạng",
    body: `
      <p class="lede">Một thấu kính mỏng là hai mặt đặt sát nhau. Mặt thứ nhất tạo ảnh bên trong thủy tinh; ảnh đó là vật cho mặt thứ hai. Áp dụng phương trình một mặt hai lần, bỏ qua bề dày, ta được <b>công thức người làm kính</b>:</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = (n - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)`)}</div>
      <p>Mỗi <i>R</i> dương khi tâm cong của nó nằm ở phía sau thấu kính (phía mà ánh sáng đi ra). Một thấu kính hai mặt lồi đối xứng có <i>R</i><sub>1</sub> = +<i>R</i>, <i>R</i><sub>2</sub> = −<i>R</i>. Với <i>n</i> = ${M.LM.n.toFixed(2)} và <i>R</i> = ${M.LM.ex} cm:</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = ${(M.LM.n - 1).toFixed(2)}\left(\frac{1}{${M.LM.ex}} + \frac{1}{${M.LM.ex}}\right) \quad\Rightarrow\quad f = ${M.LM_EX.toFixed(0)}\ \text{cm}`)}</div>
      <p>Làm phẳng một mặt (<i>R</i><sub>2</sub> → ∞) thì <i>f</i> tăng gấp đôi lên ${M.PCX.toFixed(0)} cm. Trong hình, <i>R</i> quét từ ${M.LM.hi} cm xuống ${M.LM.lo} cm rồi trở lại; thấu kính càng cong gắt thì tiêu điểm càng gần.</p>
      <p>Thừa số <i>n</i> − 1 thật ra là <i>n</i><sub>kính</sub>/<i>n</i><sub>xung quanh</sub> − 1. Đặt cùng thấu kính đó dưới nước thì thừa số đó giảm từ ${(M.LM.n - 1).toFixed(2)} xuống ${(M.LM.n / M.N_WATER - 1).toFixed(3)}: tiêu cự của nó tăng lên ${M.LM_WATER.toFixed(0)} cm. Đó là lý do mắt của bạn, vốn dựa vào bước chuyển từ không khí vào mô ở giác mạc, thấy mờ dưới nước khi không đeo kính bơi.</p>
      <p>Các thợ quang học nói <b>độ tụ</b> thay vì tiêu cự: <i>P</i> = 1/<i>f</i> tính bằng diop (D) khi <i>f</i> tính bằng mét. Thấu kính ${M.LM_EX.toFixed(0)} cm là +${M.power(M.LM_EX).toFixed(0)} D.</p>
`,
    cam: { target: [ST.lensmaker + 3, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'lmFocus', look: {}, scene: 'lensmaker',
    fig: "Tiêu cự của thấu kính từ độ cong của nó",
  },
  {
    kicker: '3.3', title: "Thấu kính hội tụ", sub: "công thức thấu kính mỏng",
    body: `
      <p class="lede">Một thấu kính mỏng tuân theo cùng phương trình như gương, với ảnh bây giờ nằm ở phía bên kia khi nó là ảnh thật:</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_o} + \frac{1}{s_i} = \frac{1}{f}, \qquad M = -\frac{s_i}{s_o}`)}</div>
      <p>Ba tia chính xác định ảnh: song song với trục, ló ra qua tiêu điểm xa; qua tiêu điểm gần, ló ra song song; qua tâm, đi thẳng (hai mặt ở đó song song, và thấu kính mỏng). Với <i>f</i> = +${CL.f} cm và vật cách ${g(CL.ex)} cm:</p>
      <div class="eq">${tex(worked(CL, CL.ex))}</div>
      ${cases(CL)}
      <p>Ngoài 2<i>f</i>: thật, ngược chiều, thu nhỏ, như trong máy ảnh hay mắt. Giữa <i>f</i> và 2<i>f</i>: thật, ngược chiều, phóng đại, như trong máy chiếu. Trong <i>f</i>: ảo, cùng chiều, phóng đại, một kính lúp.</p>
`,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: 4, el: 7, dist: 56 }, lit: 'clRay1', look: {}, scene: 'conv',
    fig: "Một thấu kính hội tụ",
  },
  {
    kicker: '3.4', title: "Thấu kính phân kì", sub: "mỏng ở giữa, luôn cho ảnh ảo",
    body: `
      <p class="lede">Thấu kính <b>phân kì</b> mỏng ở giữa. Theo công thức người làm kính, tiêu cự của nó âm: các tia song song xòe ra như thể từ tiêu điểm ở phía gần. Ở đây <i>f</i> = ${f(DL.f, 0)} cm.</p>
      <p>Các tia chính: tới song song, ló ra như thể từ <i>F</i> gần; hướng về <i>F</i> xa, ló ra song song; qua tâm, đi thẳng. Các tia ló không bao giờ gặp nhau; kéo dài ngược lại (nét đứt) chúng gặp nhau ở phía của vật. Với vật cách ${g(DL.ex)} cm:</p>
      <div class="eq">${tex(worked(DL, DL.ex))}</div>
      ${cases(DL)}
      <p>Với mọi vật thật, ảnh là <b>ảo, cùng chiều và thu nhỏ</b>, nằm giữa thấu kính và <i>F</i>. Kính đeo chữa cận thị là kính phân kì: thấu kính này là ${f(M.power(DL.f), 0)} D (Chương 4).</p>
`,
    cam: { target: [mid(ST.div, DL.x), 0, 0], az: 4, el: 7, dist: 54 }, lit: 'dlImage', look: {}, scene: 'div',
    fig: "Một thấu kính phân kì",
  },
  {
    kicker: '3.5', title: "Hệ hai thấu kính", sub: "ảnh của thấu kính này là vật của thấu kính kế tiếp",
    body: `
      <p class="lede">Với hai thấu kính, tìm ảnh của thấu kính thứ nhất và coi nó là vật của thấu kính thứ hai. Các số phóng đại nhân với nhau.</p>
      <p>Trong hình, thấu kính 1 (<i>f</i><sub>1</sub> = +${P.f1} cm) có vật cách phía trước ${P.so1} cm, nên ảnh của nó ở ${f(PX.si1, 0)} cm, ngược chiều, <i>M</i><sub>1</sub> = ${f(PX.m1, 0)}. Thấu kính 2 (<i>f</i><sub>2</sub> = +${P.f2} cm) đặt sau thấu kính 1 ${P.ex} cm, nên ảnh đó ở phía trước nó ${f(PX.so2, 0)} cm:</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_{i2}} = \frac{1}{${P.f2}} - \frac{1}{${f(PX.so2, 0)}} \;\Rightarrow\; s_{i2} = ${f(PX.si2, 0)}\ \text{cm}, \qquad M = M_1 M_2 = (${t(PX.m1, 0)})(${t(PX.m2, 0)}) = ${t(PX.m, 0)}`)}</div>
      <p>Ảnh cuối cùng là thật, cùng chiều và cao gấp đôi vật, cách thấu kính 1 ${f(PX.x2, 0)} cm. Khi thấu kính 2 di chuyển giữa ${P.lo} và ${P.hi} cm, ảnh thứ nhất đứng yên còn ảnh cuối trượt và đổi kích thước.</p>
      <p>Các thấu kính mỏng ghép sát chỉ cộng độ tụ của chúng, <i>P</i> = <i>P</i><sub>1</sub> + <i>P</i><sub>2</sub>: một thấu kính +${M.power(M.TOUCH.f1).toFixed(0)} D ghép với một thấu kính ${f(M.power(M.TOUCH.f2), 0)} D hoạt động như một thấu kính +${M.power(M.TOUCH_F).toFixed(0)} D, <i>f</i> = ${M.TOUCH_F.toFixed(1)} cm. Khi cách nhau <i>d</i>, tiêu cự của cặp là</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = \frac{1}{f_1} + \frac{1}{f_2} - \frac{d}{f_1 f_2}`)}</div>
`,
    cam: { target: [ST.pair + 5, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'image2', look: {}, scene: 'pair',
    fig: "Hai thấu kính liên tiếp",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`;
const fx = (s, k, fn) => fn(M.T(s, k));
const imgFacts = (scene, O) => s => fx(s, scene, c => { const so = M.soOf(scene, c), i = si(O, so); return Number.isFinite(i) && Math.abs(i) < 1e4 ? [["<i>s</i><sub>o</sub>", cm(so)], ["<i>s</i><sub>i</sub>", cm(i)], ['M', M.magOf(O.f, so).toFixed(2)], ['image', M.kindOf(O.f, so)]] : [["<i>s</i><sub>o</sub>", cm(so)], ['image', M.kindOf(O.f, so)]]; });
function imagePlates(p, scene, O, optic, rays) {
  return {
    [`${p}Optic`]: { text: optic, facts: () => [['f', cm(O.f)], ['P', `${f(M.power(O.f), 0)} D`]] },
    [`${p}Object`]: { text: `Vật: một mũi tên đỏ cao ${O.h} cm trên trục. Nó trượt vào ra, dừng ở ${O.stops.map(g).join(', ')} cm.`, facts: s => fx(s, scene, c => [["<i>s</i><sub>o</sub>", cm(M.soOf(scene, c))], ["<i>h</i><sub>o</sub>", cm(O.h)]]) },
    [`${p}Image`]: { text: "Ảnh của đầu mũi tên là nơi các tia từ đầu mũi tên gặp nhau (thật, nét liền) hoặc có vẻ như xuất phát từ đó khi kéo ngược lại (ảo, nét nhạt).", facts: imgFacts(scene, O) },
    [`${p}Ray1`]: { text: rays[0], facts: imgFacts(scene, O) },
    [`${p}Ray2`]: { text: rays[1], facts: imgFacts(scene, O) },
    [`${p}Ray3`]: { text: rays[2], facts: imgFacts(scene, O) },
  };
}
export const PLATES = {
  rod: { text: `Một thanh thủy tinh, chiết suất ${S.n2.toFixed(2)}, có đầu tròn bán kính ${S.R} cm với tâm nằm trong thủy tinh.`, facts: () => [['n₂', S.n2.toFixed(2)], ['R', cm(S.R)], ['F′', cm(M.SURF_F2)]] },
  surfObject: { text: "Một nguồn điểm trên trục, trong không khí. Các tia của nó xòe ra về phía thủy tinh.", facts: s => fx(s, 'surface', c => [["<i>s</i><sub>o</sub>", cm(M.surfSo(c))]]) },
  surfImage: { text: "Ảnh: điểm trong thủy tinh nơi các tia khúc xạ gặp nhau.", facts: s => fx(s, 'surface', c => [["<i>s</i><sub>i</sub>", cm(M.surfImage(M.surfSo(c)))]]) },
  surfRays: { text: "Các tia từ nguồn. Mỗi tia bị bẻ theo định luật Snell tại pháp tuyến riêng của nó, hướng về tâm cong; gần trục chúng đều gặp nhau tại ảnh.", facts: s => fx(s, 'surface', c => { const so = M.surfSo(c); return [["<i>s</i><sub>o</sub>", cm(so)], ["<i>s</i><sub>i</sub>", cm(M.surfImage(so))]]; }) },
  lmLens: { text: `Một thấu kính hai mặt lồi đối xứng, chiết suất ${M.LM.n.toFixed(2)}. Hai mặt của nó cong gắt hơn, và nó phình dày hơn, khi R giảm.`, facts: s => fx(s, 'lensmaker', c => [["R₁ = −R₂", cm(M.lmR(c))]]) },
  lmFocus: { text: "Tiêu điểm: nơi các tia song song với trục cắt nhau sau thấu kính.", facts: s => fx(s, 'lensmaker', c => { const R = M.lmR(c), fl = M.lensmaker(M.LM.n, R, -R); return [['f', cm(fl)], ['P', `${M.power(fl).toFixed(1)} D`]]; }) },
  lmRays: { text: "Các tia song song với trục, mỗi tia bị bẻ tại thấu kính về phía tiêu điểm.", facts: s => fx(s, 'lensmaker', c => { const R = M.lmR(c); return [['f', cm(M.lensmaker(M.LM.n, R, -R))]]; }) },
  ...imagePlates('cl', 'conv', CL, `Một thấu kính hội tụ mỏng, f = +${g(CL.f)} cm: một tiêu điểm cách ${g(CL.f)} cm ở mỗi bên.`,
    ["Tới song song với trục và ló ra qua tiêu điểm xa (hoặc như thể từ tiêu điểm gần, với vật trong F).", "Đi qua tiêu điểm ở gần (hoặc xuất phát từ hướng của nó) và đi ra song song với trục.", "Đi qua tâm thấu kính, nơi hai mặt song song, và đi thẳng."]),
  ...imagePlates('dl', 'div', DL, `Một thấu kính phân kì mỏng, f = ${f(DL.f, 0)} cm.`,
    ["Tới song song với trục và đi ra như thể xuất phát từ tiêu điểm ở gần.", "Hướng về tiêu điểm ở xa và đi ra song song với trục.", "Đi qua tâm thấu kính và đi thẳng."]),
  lens1: { text: `Thấu kính 1, hội tụ, f₁ = +${P.f1} cm.`, facts: () => [['f₁', cm(P.f1)], ["<i>s</i><sub>o1</sub>", cm(P.so1)], ["<i>s</i><sub>i1</sub>", cm(PX.si1)]] },
  lens2: { text: `Thấu kính 2, hội tụ, f₂ = +${P.f2} cm. Nó trượt giữa ${P.lo} và ${P.hi} cm tính từ thấu kính 1.`, facts: s => fx(s, 'pair', c => { const d = M.pairD(c), r = M.pairImage(d); return [['d', cm(d)], ["<i>s</i><sub>o2</sub>", cm(r.so2)], ["<i>s</i><sub>i2</sub>", cm(r.si2)]]; }) },
  pairObject: { text: `Vật, cao ${P.h} cm, cách phía trước thấu kính 1 ${P.so1} cm.`, facts: () => [['h', cm(P.h)]] },
  image1: { text: "Ảnh do thấu kính 1 tạo ra: thật, ngược chiều, cùng kích thước. Thấu kính 2 coi nó là vật của mình.", facts: () => [['at', cm(PX.si1)], ['M₁', f(PX.m1, 2)]] },
  image2: { text: "Ảnh cuối cùng, do thấu kính 2 tạo ra từ ảnh thứ nhất. Bị ngược hai lần, nó cùng chiều với vật.", facts: s => fx(s, 'pair', c => { const r = M.pairImage(M.pairD(c)); return [["từ thấu kính 1", cm(r.x2)], ['M', f(r.m, 2)]]; }) },
  pairRays: { text: "Ba tia từ đỉnh vật, vẽ qua cả hai thấu kính. Chúng cắt nhau tại ảnh thứ nhất, rồi lại cắt nhau tại ảnh cuối.", facts: () => [] },
};
