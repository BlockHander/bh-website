// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, UNIT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const t = (x, n = 1) => (x < -5e-4 ? '-' : '') + Math.abs(x).toFixed(n);           // the same, for inside tex
const g = x => +x.toFixed(2) + '';                                                  // 22.5, 10, 6.67
const CV = M.CONCAVE, CX = M.CONVEX, CL = M.CONV, DL = M.DIV, S = M.SNELL;
const si = (O, so) => M.imageAt(O.f, so), mg = (O, so) => Math.abs(si(O, so) / so);
// where a board's middle sits, for the camera
const mid = (X, [x0, x1]) => X + (x0 + x1) / 2 * UNIT;
// the cases as the object slides: s_o, s_i, |M| and what kind of image
const cases = O => `<table class="data">
        <tr><th><i>s</i><sub>o</sub> (cm)</th><th><i>s</i><sub>i</sub> (cm)</th><th>|<i>M</i>|</th><th>ảnh</th></tr>
        ${O.stops.map(so => `<tr><td>${g(so)}</td><td>${f(si(O, so))}</td><td>${mg(O, so).toFixed(2)}</td><td>${M.kindOf(O.f, so)}</td></tr>`).join('')}
      </table>`;
// the worked mirror / lens equation for object distance so
const worked = (O, so) => String.raw`\begin{aligned}\frac{1}{s_i} &= \frac{1}{f} - \frac{1}{s_o} = \frac{1}{${t(O.f, 0)}} - \frac{1}{${g(so)}} \\ s_i &= ${t(si(O, so))}\ \text{cm} \\ |M| &= \left|\frac{s_i}{s_o}\right| = \frac{${f(Math.abs(si(O, so)))}}{${g(so)}} = ${mg(O, so).toFixed(2)}\end{aligned}`;

export const PAGES = [
  {
    kicker: "Chương 17", title: "Quang hình học", sub: "gương, khúc xạ và thấu kính",
    body: `
      <p class="lede">Ánh sáng từ mọi điểm của một vật lan ra theo đường thẳng. Một gương hoặc một thấu kính bẻ những đường ấy để ánh sáng từ mỗi điểm hội tụ lại, hoặc có vẻ như vậy: nơi gặp nhau đó là một ảnh.</p>
      <p>Trong hình, một mũi tên đỏ trượt dọc trục của một thấu kính hội tụ. Ba tia từ đầu mũi tên đi qua thấu kính và gặp nhau ở phía bên kia, nơi ảnh màu xanh đứng lộn ngược. Dịch vật vào trong tiêu điểm thì các tia không còn gặp nhau nữa; kéo ngược lại, chúng có vẻ như xuất phát từ một ảnh cùng chiều ở cùng phía với vật.</p>
      <p>Chương này coi ánh sáng là các tia: nó phản xạ thế nào, bị bẻ thế nào khi đi từ vật liệu này sang vật liệu khác, và gương cùng thấu kính dùng cả hai điều đó để tạo ảnh ra sao, tìm bằng giản đồ tia và bằng một phương trình.</p>`,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: 4, el: 7, dist: 48 }, lit: 'clImage', look: {}, scene: 'conv',
    fig: "Một thấu kính tạo ảnh",
  },
  {
    kicker: '17.1', title: "Phản xạ", sub: "góc tới bằng góc phản xạ",
    body: `
      <p class="lede">Ánh sáng lan ra từ một nguồn dưới dạng sóng. Một <b>tia</b> là một đường vẽ theo hướng sóng truyền, vuông góc với các mặt sóng. Một chùm laser gần như là một tia đơn.</p>
      <p>Các tia mô tả ánh sáng tốt miễn là các khe hở và vật mà nó gặp lớn hơn nhiều so với bước sóng. Chúng không còn đúng khi ánh sáng uốn quanh mép hoặc chồng lên chính nó (nhiễu xạ và giao thoa); những trường hợp ấy cần đến bức tranh sóng.</p>
      <p>Khi ánh sáng phản xạ từ một bề mặt, các góc được đo từ <b>pháp tuyến</b>, đường vuông góc với bề mặt tại nơi tia chiếu tới. <b>Định luật phản xạ</b>:</p>
      <div class="eq">${tex(String.raw`\theta_i = \theta_r`)}</div>
      <p>Tia tới, pháp tuyến và tia phản xạ cùng nằm trong một mặt phẳng. Một tia chiếu tới lệch ${f(M.REFL_EX, 0)}° so với pháp tuyến sẽ đi ra lệch ${f(M.REFL_EX, 0)}° so với pháp tuyến ở phía bên kia, nên tia quay đi một góc ${f(180 - 2 * M.REFL_EX, 0)}° giữa lúc đi vào và lúc đi ra.</p>
      <p>Một bề mặt nhẵn, như gương hoặc mặt nước lặng, có cùng một pháp tuyến ở mọi nơi, nên một chùm song song đi ra vẫn song song: <b>phản xạ gương</b>, tạo ra ảnh. Một bề mặt nhám, như tờ giấy, có pháp tuyến khác nhau dưới mỗi tia. Mỗi tia vẫn tuân theo θ<sub>i</sub> = θ<sub>r</sub>, nhưng chúng đi ra theo mọi hướng: <b>phản xạ khuếch tán</b>, cho phép nhìn thấy bề mặt từ mọi nơi nhưng không tạo ra ảnh.</p>`,
    cam: { target: [ST.refl + 0.6, 1.8, 0], az: 0, el: 8, dist: 50 }, lit: 'reflNormal', look: {}, scene: 'refl',
    fig: "Phản xạ gương và phản xạ khuếch tán",
  },
  {
    kicker: '17.2', title: "Ảnh qua gương phẳng", sub: "sau gương bao xa thì trước gương bấy nhiêu",
    body: `
      <p class="lede">Các tia rời đầu mũi tên của vật theo mọi hướng. Mỗi tia chiếu vào một gương phẳng phản xạ theo θ<sub>i</sub> = θ<sub>r</sub>, và các tia phản xạ tỏa ra xa nhau.</p>
      <p>Một mắt đón được chúng sẽ kéo ngược chúng theo đường thẳng, và tất cả có vẻ như xuất phát từ một điểm phía sau gương. Điểm đó là đầu của <b>ảnh</b>. Không có ánh sáng nào thực sự đến đó, nên đó là một ảnh <b>ảo</b>: không thể hứng nó trên một màn đặt ở đó.</p>
      <p>Hình học của các góc bằng nhau đặt ảnh sau gương đúng bằng khoảng cách vật trước gương, và làm nó cùng kích thước và cùng chiều:</p>
      <div class="eq">${tex(String.raw`s_i = -s_o, \qquad |M| = \left|\frac{h_i}{h_o}\right| = 1`)}</div>
      <p>Dấu trừ là quy ước dấu cho ảnh nằm sau gương: một ảnh <b>ảo</b> có khoảng cách ảnh âm. Một vật cách gương phẳng ${f(M.PLANE.ex, 0)} cm có ảnh tại <i>s</i><sub>i</sub> = ${f(-M.PLANE.ex, 0)} cm, tức ${f(M.PLANE.ex, 0)} cm sau mặt kính. Gương phẳng là một gương cầu có bán kính vô hạn, nên tiêu cự của nó cũng vô hạn và 1/<i>f</i> = 0.</p>`,
    cam: { target: [mid(ST.plane, M.PLANE.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'plImage', look: {}, scene: 'plane',
    fig: "Một gương phẳng",
  },
  {
    kicker: '17.3', title: "Gương cầu lõm", sub: "một gương hội tụ, và ảnh của nó nằm ở đâu",
    body: `
      <p class="lede">Một gương <b>cầu lõm</b> cong như mặt trong của một chiếc thìa, là một phần của mặt cầu bán kính <i>R</i> với tâm <i>C</i> ở phía trước gương. Các tia tới song song với trục phản xạ qua một điểm, <b>tiêu điểm</b> <i>F</i>, nằm giữa gương và <i>C</i>:</p>
      <div class="eq">${tex(String.raw`f \approx \frac{R}{2} = \frac{${g(M.R_MIRROR)}\ \text{cm}}{2} = ${g(CV.f)}\ \text{cm}`)}</div>
      <p>Ba <b>tia chính</b> từ đầu vật xác định ảnh: một tia song song với trục phản xạ qua <i>F</i>; một tia qua <i>F</i> phản xạ song song với trục; một tia tới tâm gương phản xạ với cùng góc ở phía bên kia trục. Chỗ chúng cắt nhau là ảnh. Hai tia là đủ; tia thứ ba để kiểm tra.</p>
      <p><b>Phương trình gương</b> cho cùng đáp án bằng tính toán:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}\frac{1}{s_i} + \frac{1}{s_o} = \frac{1}{f} \\ |M| = \left|\frac{h_i}{h_o}\right| = \left|\frac{s_i}{s_o}\right|\end{gathered}`)}</div>
      <p>Một gương cầu lõm có <i>f</i> > 0. Một <i>s</i><sub>i</sub> dương là một ảnh <b>thật</b> ở phía trước gương, nơi ánh sáng thực sự gặp nhau, và nó ngược chiều; một <i>s</i><sub>i</sub> âm là một ảnh ảo ở phía sau gương, cùng chiều. <b>Ví dụ:</b> một vật cách ${g(CV.ex)} cm:</p>
      <div class="eq">${tex(worked(CV, CV.ex))}</div>
      ${cases(CV)}
      <p>Khi vật ở xa, ảnh nhỏ và gần <i>F</i>. Tại <i>C</i> nó cùng kích thước. Giữa <i>C</i> và <i>F</i> nó được phóng đại và ở xa; tại <i>F</i> các tia đi ra song song và không có ảnh. Bên trong <i>F</i> ảnh là ảnh ảo, cùng chiều và được phóng đại: một chiếc gương cạo râu.</p>`,
    cam: { target: [mid(ST.concave, CV.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cvImage', look: {}, scene: 'concave',
    fig: "Một gương cầu lõm",
  },
  {
    kicker: '17.4', title: "Gương cầu lồi", sub: "một gương phân kì: luôn nhỏ và cùng chiều",
    body: `
      <p class="lede">Một gương <b>cầu lồi</b> phình về phía vật, như mặt sau của một chiếc thìa. Tâm và tiêu điểm của nó nằm phía sau, nên tiêu cự của nó âm: ở đây <i>f</i> = ${f(CX.f, 0)} cm.</p>
      <p>Các tia song song phản xạ tỏa ra xa nhau, như thể xuất phát từ <i>F</i> phía sau gương. Các tia chính hoạt động theo cách tương tự với thay đổi đó: một tia song song với trục đi ra như thể từ <i>F</i>; một tia hướng về <i>F</i> đi ra song song; một tia tới tâm đi ra với cùng góc. Các tia phản xạ không bao giờ gặp nhau. Kéo ngược lại (nét đứt), chúng gặp nhau phía sau gương.</p>
      <p><b>Ví dụ:</b> một vật cách gương ${g(CX.ex)} cm ở phía trước:</p>
      <div class="eq">${tex(worked(CX, CX.ex))}</div>
      ${cases(CX)}
      <p>Dù vật ở đâu, ảnh luôn là <b>ảo, cùng chiều và thu nhỏ</b>, nằm giữa gương và <i>F</i>. Đó là lí do gương cầu lồi được dùng trên ô tô và trong cửa hàng: chúng cho thấy một trường nhìn rộng trong một hình nhỏ.</p>
      <p>Gương phẳng nằm giữa hai loại: khi <i>R</i> tăng không giới hạn, <i>f</i> cũng vậy, và phương trình gương cho <i>s</i><sub>i</sub> = −<i>s</i><sub>o</sub>.</p>`,
    cam: { target: [mid(ST.convex, CX.x), 0, 0], az: -4, el: 7, dist: 46 }, lit: 'cxImage', look: {}, scene: 'convex',
    fig: "Một gương cầu lồi",
  },
  {
    kicker: '17.5', title: "Khúc xạ", sub: "n = c/v và định luật Snell",
    body: `
      <p class="lede">Ánh sáng chậm hơn trong một vật liệu so với trong chân không. <b>Chiết suất</b> so sánh hai tốc độ ấy:</p>
      <div class="eq">${tex(String.raw`n = \frac{c}{v}`)}</div>
      <p>với <i>c</i> = ${(M.C_LIGHT / 1e8).toFixed(2)} × 10<sup>8</sup> m/s. Không khí có <i>n</i> ≈ ${M.N_AIR.toFixed(2)}, nước ${M.N_WATER.toFixed(2)}, thủy tinh khoảng ${M.N_GLASS.toFixed(2)}. Trong loại thủy tinh này ánh sáng truyền với tốc độ ${(M.C_LIGHT / 1e8).toFixed(2)} × 10<sup>8</sup> / ${M.N_GLASS.toFixed(2)} = ${(M.V_GLASS / 1e8).toFixed(2)} × 10<sup>8</sup> m/s. Trong hình, các hạt ánh sáng đến với nhịp đều nhưng chen chúc lại trong thủy tinh, nơi chúng chậm hơn.</p>
      <p>Một tia đi vào một vật liệu mới theo một góc sẽ đổi hướng: <b>khúc xạ</b>. Các góc, đo từ pháp tuyến, tuân theo <b>định luật Snell</b>:</p>
      <div class="eq">${tex(String.raw`n_1 \sin\theta_1 = n_2 \sin\theta_2`)}</div>
      <p>Đi vào vật liệu có <i>n</i> lớn hơn (chậm hơn), tia bị bẻ <b>lại gần</b> pháp tuyến; vào vật liệu có <i>n</i> nhỏ hơn thì <b>ra xa</b> pháp tuyến. Một tia dọc theo pháp tuyến đi thẳng qua. Một phần ánh sáng cũng phản xạ ở mọi ranh giới.</p>
      <p><b>Ví dụ:</b> ánh sáng trong không khí chiếu vào thủy tinh với góc ${f(S.ex, 0)}°:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\sin\theta_2 &= \frac{n_1\sin\theta_1}{n_2} = \frac{(${S.n1.toFixed(2)})\sin ${f(S.ex, 0)}^\circ}{${S.n2.toFixed(2)}} = ${(M.sind(S.ex) / S.n2).toFixed(3)} \\ \theta_2 &= ${M.SNELL_EX2.toFixed(1)}^\circ\end{aligned}`)}</div>`,
    cam: { target: [ST.snell, -0.2, 0], az: 4, el: 8, dist: 38 }, lit: 'snOut', look: {}, scene: 'snell',
    fig: "Từ không khí vào thủy tinh",
  },
  {
    kicker: '17.6', title: "Phản xạ toàn phần", sub: "vượt quá góc giới hạn, không có ánh sáng nào thoát ra",
    body: `
      <p class="lede">Bây giờ cho ánh sáng đi theo chiều ngược lại, từ thủy tinh (<i>n</i><sub>1</sub> = ${M.N_GLASS.toFixed(2)}) sang không khí (<i>n</i><sub>2</sub> = ${M.N_AIR.toFixed(2)}). Nó bị bẻ ra xa pháp tuyến, nên tia khúc xạ luôn xa pháp tuyến hơn tia bên trong.</p>
      <p>Khi θ<sub>1</sub> tăng, θ<sub>2</sub> đạt tới 90°: tia khúc xạ lướt sát bề mặt. Giá trị θ<sub>1</sub> đó là <b>góc giới hạn</b>. Đặt θ<sub>2</sub> = 90° trong định luật Snell:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_1 \sin\theta_c &= n_2 \sin 90^\circ \\ \sin\theta_c &= \frac{n_2}{n_1} = \frac{${M.N_AIR.toFixed(2)}}{${M.N_GLASS.toFixed(2)}} \\ \theta_c &= ${M.CRIT.toFixed(1)}^\circ\end{aligned}`)}</div>
      <p>Vượt quá góc giới hạn, định luật Snell không có nghiệm (sin θ<sub>2</sub> sẽ lớn hơn 1). Không có ánh sáng nào đi ra: tất cả phản xạ trở lại vào thủy tinh. Đó là <b>phản xạ toàn phần</b>. Trong hình, tia phản xạ mờ nhạt dưới ${M.CRIT.toFixed(1)}° và nhận toàn bộ ánh sáng khi vượt quá góc đó.</p>
      <p>Hiện tượng này chỉ xảy ra khi ánh sáng đi về phía một vật liệu có chiết suất <b>nhỏ hơn</b>: từ không khí vào thủy tinh, sin θ<sub>2</sub> luôn nhỏ hơn 1. Với nước sang không khí, θ<sub>c</sub> = ${M.CRIT_WATER.toFixed(1)}°. Sợi quang giữ ánh sáng bằng phản xạ toàn phần, cho nó nảy dọc theo sợi thủy tinh hàng kilômét.</p>`,
    cam: { target: [ST.tir, 0, 0], az: -4, el: 8, dist: 36 }, lit: 'tirBack', look: {}, scene: 'tir',
    fig: "Từ thủy tinh sang không khí, vượt quá góc giới hạn",
  },
  {
    kicker: '17.7', title: "Thấu kính hội tụ", sub: "thấu kính mỏng: ảnh thật và kính lúp",
    body: `
      <p class="lede">Một thấu kính khúc xạ ánh sáng hai lần, khi đi vào và khi đi ra. Một thấu kính <b>hội tụ</b> dày ở giữa: các tia tới song song với trục bị bẻ để gặp nhau tại tiêu điểm <i>F</i> ở phía bên kia. Một thấu kính có một tiêu điểm ở mỗi bên, cách tâm cùng một khoảng <i>f</i>. Với thấu kính <b>mỏng</b>, cả hai lần bẻ đều được vẽ tại đường trung tâm của thấu kính.</p>
      <p>Ba tia chính: song song với trục, đi ra qua <i>F</i> ở xa; qua <i>F</i> ở gần, đi ra song song; qua tâm, đi thẳng. <b>Phương trình thấu kính mỏng</b> lại là phương trình gương:</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_i} + \frac{1}{s_o} = \frac{1}{f}, \qquad |M| = \left|\frac{s_i}{s_o}\right|`)}</div>
      <p>Một thấu kính hội tụ có <i>f</i> > 0. Một <i>s</i><sub>i</sub> dương là một ảnh thật, ngược chiều ở phía bên kia; một giá trị âm là ảnh ảo và cùng chiều, ở cùng phía với vật. <b>Ví dụ:</b> <i>f</i> = ${g(CL.f)} cm, vật ở ${g(CL.ex)} cm:</p>
      <div class="eq">${tex(worked(CL, CL.ex))}</div>
      ${cases(CL)}
      <p>Máy chiếu và máy ảnh dùng ảnh thật. Khi vật nằm trong <i>F</i> (${g(CL.ex2)} cm), <i>s</i><sub>i</sub> = ${f(si(CL, CL.ex2))} cm: thấu kính là một chiếc kính lúp, cho một ảnh cùng chiều cao gấp ${mg(CL, CL.ex2).toFixed(0)} lần.</p>`,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: -4, el: 7, dist: 51 }, lit: 'clRay2', look: {}, scene: 'conv',
    fig: "Một thấu kính hội tụ",
  },
  {
    kicker: '17.8', title: "Thấu kính phân kì", sub: "mỏng ở giữa: luôn cho ảnh ảo",
    body: `
      <p class="lede">Một thấu kính <b>phân kì</b> mỏng ở giữa. Các tia tới song song với trục tỏa ra xa nhau như thể xuất phát từ tiêu điểm ở phía gần, nên tiêu cự của nó âm: ở đây <i>f</i> = ${f(DL.f, 0)} cm.</p>
      <p>Các tia chính: song song với trục, đi ra như thể từ <i>F</i> ở gần; nhắm vào <i>F</i> ở xa, đi ra song song; qua tâm, đi thẳng. Các tia đi ra không bao giờ gặp nhau, nhưng kéo ngược lại (nét đứt) thì chúng gặp nhau ở phía của vật.</p>
      <p><b>Ví dụ:</b> một vật cách thấu kính ${g(DL.ex)} cm:</p>
      <div class="eq">${tex(worked(DL, DL.ex))}</div>
      ${cases(DL)}
      <p>Giống như gương cầu lồi, một thấu kính phân kì đứng riêng luôn tạo ra ảnh <b>ảo, cùng chiều, thu nhỏ</b>, nằm giữa thấu kính và <i>F</i>. Kính cho người cận thị là thấu kính phân kì.</p>
      <p>Cùng một phương trình và cùng các quy tắc dấu dùng cho cả bốn loại: gương cầu lõm và thấu kính hội tụ có <i>f</i> > 0; gương cầu lồi và thấu kính phân kì có <i>f</i> < 0; và một ảnh ảo luôn có <i>s</i><sub>i</sub> < 0.</p>`,
    cam: { target: [mid(ST.div, DL.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'dlImage', look: {}, scene: 'div',
    fig: "Một thấu kính phân kì",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`;
const imgFacts = (scene, O) => s => { const so = M.soOf(scene, s.c), i = si(O, so); return Number.isFinite(i) && Math.abs(i) < 1e4 ? [['s_o', cm(so)], ['s_i', cm(i)], ['|M|', mg(O, so).toFixed(2)], ['image', M.kindOf(O.f, so)]] : [['s_o', cm(so)], ['image', M.kindOf(O.f, so)]]; };
const objFacts = (scene, O) => s => [['s_o', cm(M.soOf(scene, s.c))], ['h_o', cm(O.h)]];
function imagePlates(p, scene, O, optic, rays) {
  return {
    [`${p}Optic`]: { text: optic, facts: () => [['f', cm(O.f)], ...(scene === 'concave' || scene === 'convex' ? [['R', cm(M.R_MIRROR)]] : [])] },
    [`${p}Object`]: { text: `Vật: một mũi tên đỏ cao ${O.h} cm đứng trên trục. Nó trượt vào và ra, dừng ở ${O.stops.map(g).join(', ')} cm.`, facts: objFacts(scene, O) },
    [`${p}Image`]: { text: "Ảnh của đầu mũi tên là nơi các tia từ đầu mũi tên gặp nhau (thật, nét liền) hoặc có vẻ như xuất phát từ đó khi kéo ngược lại (ảo, nét nhạt).", facts: imgFacts(scene, O) },
    [`${p}Ray1`]: { text: rays[0], facts: imgFacts(scene, O) },
    [`${p}Ray2`]: { text: rays[1], facts: imgFacts(scene, O) },
    [`${p}Ray3`]: { text: rays[2], facts: imgFacts(scene, O) },
  };
}
const deg = x => `${x.toFixed(1)}°`;
export const PLATES = {
  smooth: { text: "Một bề mặt nhẵn, được đánh bóng: pháp tuyến của nó hướng cùng một phía ở mọi nơi, nên một chùm song song phản xạ thành một chùm song song. Đây là phản xạ gương, và nó tạo ra ảnh.", facts: s => [['θ_i', deg(M.reflTheta(s.c))], ['θ_r', deg(M.reflTheta(s.c))]] },
  rough: { text: "Một bề mặt nhám, vẽ như các mặt nghiêng nhỏ. Mỗi tia tuân theo θ_i = θ_r tại pháp tuyến của mặt nhỏ riêng của nó, nên một chùm song song bị tán ra. Đây là phản xạ khuếch tán.", facts: () => [] },
  specRays: { text: "Bốn tia song song chiếu lên gương. Tất cả gặp bề mặt dưới cùng một góc và đi ra dưới cùng một góc, vẫn song song.", facts: s => [["θ_i = θ_r", deg(M.reflTheta(s.c))]] },
  diffRays: { text: "Cũng bốn tia song song ấy chiếu lên bề mặt nhám. Định luật phản xạ đúng với mọi tia; chỉ có các pháp tuyến khác nhau.", facts: () => [] },
  reflNormal: { text: "Pháp tuyến: vuông góc với bề mặt tại điểm tia chiếu tới. Góc tới (màu đỏ) và góc phản xạ (màu xanh) đều được đo từ nó, chứ không phải từ bề mặt.", facts: s => [['θ_i', deg(M.reflTheta(s.c))], ['θ_r', deg(M.reflTheta(s.c))]] },
  plMirror: { text: "Một gương phẳng. Tiêu cự của nó vô hạn (1/f = 0), nên phương trình gương cho s_i = −s_o.", facts: () => [['f', '∞']] },
  plObject: { text: `Vật: một mũi tên đỏ cao ${M.PLANE.h} cm, trượt trong khoảng từ ${M.PLANE.lo} đến ${M.PLANE.hi} cm tính từ gương.`, facts: s => [['s_o', cm(M.planeSo(s.c))]] },
  plImage: { text: "Ảnh: ảo (không có ánh sáng nào đến đó), cùng chiều, cùng kích thước, nằm sau gương bao xa thì vật nằm trước gương bấy nhiêu.", facts: s => [['s_i', cm(-M.planeSo(s.c))], ['|M|', '1.00']] },
  plRays: { text: "Ba tia từ đầu mũi tên. Mỗi tia phản xạ với θ_r = θ_i, và chúng tỏa ra xa nhau. Kéo ngược lại (nét đứt), cả ba gặp nhau ở đầu của ảnh.", facts: s => [['s_o', cm(M.planeSo(s.c))]] },
  ...imagePlates('cv', 'concave', CV, `Một gương cầu lõm, là một phần của mặt cầu bán kính ${g(M.R_MIRROR)} cm. Các tia song song với trục phản xạ qua F, cách gương ${g(CV.f)} cm ở phía trước.`,
    ["Tới song song với trục và phản xạ qua F (hoặc, khi vật nằm trong F, đi ra như thể từ một điểm phía sau).", "Đi qua F (hoặc, khi vật nằm trong F, xuất phát từ hướng của F) và phản xạ song song với trục.", "Chiếu vào đỉnh gương, tâm của gương, nơi pháp tuyến là trục, nên nó phản xạ với cùng góc ở phía bên kia."]),
  ...imagePlates('cx', 'convex', CX, `Một gương cầu lồi, bán kính ${g(M.R_MIRROR)} cm, tiêu điểm của nó nằm sau gương ${g(-CX.f)} cm: f = ${f(CX.f, 0)} cm.`,
    ["Tới song song với trục và phản xạ như thể xuất phát từ F phía sau gương.", "Hướng về F phía sau gương và phản xạ song song với trục.", "Chiếu vào đỉnh gương và phản xạ với cùng góc ở phía bên kia của trục."]),
  ...imagePlates('cl', 'conv', CL, `Một thấu kính hội tụ mỏng, f = +${g(CL.f)} cm: một tiêu điểm cách ${g(CL.f)} cm ở mỗi bên.`,
    ["Tới song song với trục và đi ra qua tiêu điểm ở xa (hoặc như thể xuất phát từ nó, với vật nằm trong F).", "Đi qua tiêu điểm ở gần (hoặc xuất phát từ hướng của nó) và đi ra song song với trục.", "Đi qua tâm của thấu kính, nơi hai mặt của nó song song, và đi thẳng."]),
  ...imagePlates('dl', 'div', DL, `Một thấu kính phân kì mỏng, f = ${f(DL.f, 0)} cm.`,
    ["Tới song song với trục và đi ra như thể xuất phát từ tiêu điểm ở gần.", "Hướng về tiêu điểm ở xa và đi ra song song với trục.", "Đi qua tâm của thấu kính và đi thẳng."]),
  glass: { text: `Thủy tinh, n = ${M.N_GLASS.toFixed(2)}: ánh sáng truyền trong nó với tốc độ c/n = ${(M.V_GLASS / 1e8).toFixed(2)} × 10⁸ m/s. Các hạt ánh sáng vẫn đến với cùng nhịp, nên chúng chen sát lại hơn ở nơi chúng chậm hơn.`, facts: () => [['n', M.N_GLASS.toFixed(2)], ['v', `${(M.V_GLASS / 1e8).toFixed(2)} × 10⁸ m/s`]] },
  snNormal: { text: "Pháp tuyến tại điểm tia đi qua. Cả hai góc đều được đo từ nó.", facts: s => { const a = M.snellTheta(s.c); return [['θ₁', deg(a)], ['θ₂', deg(M.snellOut(S.n1, S.n2, a))]]; } },
  snIn: { text: "Tia trong không khí, chiếu vào thủy tinh hợp góc θ₁ với pháp tuyến.", facts: s => { const a = M.snellTheta(s.c); return [['θ₁', deg(a)], ["n₁ sin θ₁", (S.n1 * M.sind(a)).toFixed(3)]]; } },
  snOut: { text: "Tia khúc xạ, trong thủy tinh. Nó bị bẻ lại gần pháp tuyến, vì thủy tinh có chiết suất lớn hơn, và n₂ sin θ₂ bằng n₁ sin θ₁.", facts: s => { const a = M.snellTheta(s.c), b = M.snellOut(S.n1, S.n2, a); return [['θ₂', deg(b)], ["n₂ sin θ₂", (S.n2 * M.sind(b)).toFixed(3)]]; } },
  snBack: { text: "Một phần ánh sáng phản xạ từ bề mặt, với cùng góc mà nó đi tới.", facts: s => [['θ_r', deg(M.snellTheta(s.c))]] },
  block: { text: "Một khối thủy tinh hình nửa trụ. Ánh sáng nhắm vào tâm của mặt phẳng đi vào mặt cong dọc theo một bán kính, tức dọc theo pháp tuyến ở đó, nên nó không bị bẻ khi đi vào.", facts: () => [['n', M.N_GLASS.toFixed(2)]] },
  tirNormal: { text: "Pháp tuyến của mặt phẳng, tại điểm tia đến đó.", facts: s => [['θ₁', deg(M.tirTheta(s.c))]] },
  critical: { text: "Góc giới hạn: góc tới mà tại đó tia khúc xạ sẽ đi ra ở 90°, dọc theo bề mặt.", facts: () => [["sin θc = n₂/n₁", (M.N_AIR / M.N_GLASS).toFixed(3)], ['θc', deg(M.CRIT)]] },
  tirIn: { text: "Tia bên trong thủy tinh, hướng tới mặt phẳng.", facts: s => [['θ₁', deg(M.tirTheta(s.c))], ['θc', deg(M.CRIT)]] },
  tirOut: { text: "Tia thoát ra không khí, bị bẻ ra xa pháp tuyến. Nó mờ dần khi θ₁ tiến gần góc giới hạn và biến mất khi vượt quá góc đó.", facts: s => { const b = M.snellOut(M.N_GLASS, M.N_AIR, M.tirTheta(s.c)); return [['θ₂', Number.isFinite(b) ? deg(b) : 'none']]; } },
  tirBack: { text: "Tia phản xạ. Dưới góc giới hạn nó chỉ mang một phần ánh sáng; vượt quá góc đó, nó mang toàn bộ: phản xạ toàn phần.", facts: s => [['θ₁', deg(M.tirTheta(s.c))], ['now', M.tirTheta(s.c) >= M.CRIT ? "phản xạ toàn phần" : "phản xạ một phần"]] },
};
