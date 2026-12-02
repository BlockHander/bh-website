// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, UNIT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -5e-4 ? '-' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2) + '';
const CV = M.CONCAVE, CX = M.CONVEX;
const si = (O, so) => M.imageAt(O.f, so);
const mid = (X, [x0, x1]) => X + (x0 + x1) / 2 * UNIT;
const cases = O => `<table class="data">
        <tr><th><i>s</i><sub>o</sub> (cm)</th><th><i>s</i><sub>i</sub> (cm)</th><th><i>M</i></th><th>ảnh</th></tr>
        ${O.stops.map(so => `<tr><td>${g(so)}</td><td>${f(si(O, so), 2)}</td><td>${f(M.magOf(O.f, so), 2)}</td><td>${M.kindOf(O.f, so)}</td></tr>`).join('')}
      </table>`;
const worked = (O, so) => String.raw`\begin{aligned}\frac{1}{s_i} &= \frac{1}{f} - \frac{1}{s_o} = \frac{1}{${t(O.f, 0)}} - \frac{1}{${g(so)}} \\ s_i &= ${t(si(O, so), 2)}\ \text{cm} \\ M &= -\frac{s_i}{s_o} = ${t(M.magOf(O.f, so), 2)}\end{aligned}`;

export const PAGES = [
  {
    kicker: "Chương 2", title: "Gương và sự phản xạ", sub: "gương phẳng, gương cầu và gương góc",
    body: `
      <p class="lede">Một gương gửi mỗi tia trở lại theo định luật phản xạ, θ<sub>i</sub> = θ<sub>r</sub>. Làm cong gương, và các tia từ một điểm của vật có thể được làm cho gặp lại nhau tại một điểm: một ảnh.</p>
      <p>Trong hình, một mũi tên đỏ trượt dọc trục của một gương lõm. Ba tia từ đỉnh của nó phản xạ và cắt nhau tại đỉnh của ảnh màu lam, ảnh này to ra, nhỏ đi, lật thành cùng chiều và chuyển ra sau gương khi vật đi qua tiêu điểm.</p>
      <p>Chương này bắt đầu với gương phẳng, rồi tìm nơi gương cong hội tụ và nơi quy tắc đó không còn đúng, suy ra phương trình gương cho mọi trường hợp, và kết thúc với những gương gửi ánh sáng thẳng trở lại nơi nó đến.</p>
`,
    cam: { target: [mid(ST.concave, CV.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cvImage', look: {}, scene: 'concave',
    fig: "Một gương lõm tạo ảnh",
  },
  {
    kicker: '2.1', title: "Gương phẳng", sub: "gương phải cao bao nhiêu",
    body: `
      <p class="lede">Các tia từ mỗi điểm của vật phản xạ từ một gương phẳng và xòe ra. Kéo dài ngược lại, chúng gặp nhau tại một điểm sau gương, xa sau gương bằng khoảng cách vật ở trước: một <b>ảnh ảo</b>, cùng chiều và cùng kích thước.</p>
      <div class="eq">${tex(String.raw`s_i = -s_o, \qquad M = 1`)}</div>
      <p>Ảnh bị đảo trước-sau, không phải trái-phải: một bàn tay chỉ vào gương có ảnh chỉ ngược ra khỏi nó. Đó là lý do chữ viết đọc ngược trong gương.</p>
      <p><b>Cần gương cao bao nhiêu để thấy toàn thân?</b> Trong hình, một người cao ${M.PERSON.h} cm, mắt ở độ cao ${M.PERSON.eye} cm, đứng trước một gương treo tường. Tia từ đỉnh đầu tới mắt bằng cách phản xạ ở giữa hai độ cao, tại ${M.TOP_HIT} cm; tia từ chân phản xạ ở giữa sàn và mắt, tại ${M.FOOT_HIT} cm. Gương chỉ cần dải ở giữa:</p>
      <div class="eq">${tex(String.raw`${M.TOP_HIT} - ${M.FOOT_HIT} = ${M.MIRROR_NEED}\ \text{cm} = \tfrac{1}{2}\,(${M.PERSON.h}\ \text{cm})`)}</div>
      <p>Bằng nửa chiều cao của bạn, và khoảng cách không quan trọng: khi người đi từ cách ${M.PL.lo} đến ${M.PL.hi} cm, cả hai điểm phản xạ đứng yên.</p>
      <p>Hai điều nữa suy ra từ θ<sub>i</sub> = θ<sub>r</sub>. Quay gương một góc φ làm tia phản xạ quay 2φ, đó là cách máy quét laser và điện kế cũ phóng đại một chuyển động quay nhỏ. Và hai gương hợp một góc α tạo 360°/α − 1 ảnh khi đó là số nguyên: ${M.imagesOf(90)} ở 90°, ${M.imagesOf(60)} ở 60°.</p>
`,
    cam: { target: [ST.plane, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'need', look: {}, scene: 'plane',
    fig: "Một gương cao bằng nửa người bạn",
  },
  {
    kicker: '2.2', title: "Gương cầu và gần đúng gần trục", sub: "nơi các tia song song gặp nhau, gần như vậy",
    body: `
      <p class="lede">Một gương cầu lõm bán kính <i>R</i> có tâm cong <i>C</i> cách nó một khoảng <i>R</i> về phía trước. Mọi pháp tuyến của gương đều đi qua <i>C</i>, nên định luật phản xạ áp dụng được ở bất kì chỗ nào trên nó.</p>
      <p>Một tia song song với trục ở độ cao <i>h</i> gặp gương tại nơi pháp tuyến của nó hợp với trục một góc θ, sin θ = <i>h</i>/<i>R</i>. Nó phản xạ ở góc θ về phía bên kia của pháp tuyến và cắt trục cách <i>C</i> một đoạn <i>R</i>/(2 cos θ), nên, đo từ gương,</p>
      <div class="eq">${tex(String.raw`x = R - \frac{R}{2\cos\theta}`)}</div>
      <p>Với các tia gần trục (các tia <b>gần trục</b>), cos θ ≈ 1 và tất cả chúng cắt nhau tại <b>tiêu điểm</b> <i>F</i>:</p>
      <div class="eq">${tex(String.raw`f = \frac{R}{2} = \frac{${M.R}\ \text{cm}}{2} = ${M.F}\ \text{cm}`)}</div>
      <p>Ở xa trục hơn, chúng cắt nhau trước <i>F</i>. Một tia ở <i>h</i> = ${M.CA.ex} cm trên gương ${M.R} cm này cắt tại ${M.crossAt(M.CA.ex).toFixed(2)} cm, gần gương hơn ${M.LSA(M.CA.ex).toFixed(2)} cm. Vệt nhòe này là <b>cầu sai</b>; đường bao sáng mà các tia cắt nhau vạch ra là một <b>mặt tụ quang</b>, đường ánh sáng ở đáy tách cà phê. Trong hình, khẩu độ mở rộng từ ${M.CA.lo} đến ${M.CA.hi} cm và các tia mép (đỏ) trượt ra xa <i>F</i>.</p>
      <p>Một gương <b>parabol</b>, sâu <i>h</i>²/(4<i>f</i>) ở độ cao <i>h</i>, gửi mọi tia song song với trục của nó qua một điểm. Gần trục, một parabol và một mặt cầu bán kính 2<i>f</i> trùng nhau, đó là lý do các quy tắc gần trục dưới đây đúng cho cả hai. Gương kính thiên văn lớn có dạng parabol (hoặc các hình phức tạp hơn); đèn pha ô tô dùng cùng hình dạng theo chiều ngược lại, với bóng đèn ở <i>F</i>.</p>
`,
    cam: { target: [ST.caustic - 4.4, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'edge', look: {}, scene: 'caustic',
    fig: "Cầu sai",
  },
  {
    kicker: '2.3', title: "Gương lõm và phương trình gương", sub: "một phương trình cho mọi trường hợp",
    body: `
      <p class="lede">Ba <b>tia chính</b> từ đỉnh của một vật xác định ảnh của nó: một tia song song với trục phản xạ qua <i>F</i>; một tia qua <i>F</i> phản xạ song song; một tia tới đỉnh gương phản xạ đối xứng qua trục.</p>
      <p>Các tam giác đồng dạng trong sơ đồ đó cho, với các tia gần trục, <b>phương trình gương</b> và <b>số phóng đại</b>:</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_o} + \frac{1}{s_i} = \frac{1}{f} = \frac{2}{R}, \qquad M = \frac{h_i}{h_o} = -\frac{s_i}{s_o}`)}</div>
      <p>Dấu: <i>s</i><sub>i</sub> > 0 là ảnh thật trước gương, <i>s</i><sub>i</sub> < 0 là ảnh ảo sau gương; <i>M</i> < 0 nghĩa là ngược chiều. Với <i>f</i> = +${M.F} cm và vật ở ${g(CV.ex)} cm:</p>
      <div class="eq">${tex(worked(CV, CV.ex))}</div>
      ${cases(CV)}
      <p>Xa hơn <i>C</i> thì ảnh thật, ngược chiều và thu nhỏ; tại <i>C</i> nó cùng kích thước; giữa <i>C</i> và <i>F</i> nó phóng đại; tại <i>F</i> các tia ló song song và không có ảnh; trong <i>F</i> ảnh ảo, cùng chiều và phóng đại. Trường hợp cuối là gương cạo râu hay gương trang điểm.</p>
`,
    cam: { target: [mid(ST.concave, CV.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cvRay1', look: {}, scene: 'concave',
    fig: "Một gương cầu lõm",
  },
  {
    kicker: '2.4', title: "Gương cầu lồi", sub: "tầm nhìn rộng hơn, ảnh nhỏ hơn",
    body: `
      <p class="lede">Một gương <b>lồi</b> phồng về phía vật. Các tia song song phản xạ như thể từ một tiêu điểm phía sau nó, nên tiêu cự của nó âm: <i>f</i> = −<i>R</i>/2 = ${f(CX.f, 0)} cm ở đây.</p>
      <p>Cùng phương trình gương vẫn đúng. Với vật cách ${g(CX.ex)} cm:</p>
      <div class="eq">${tex(worked(CX, CX.ex))}</div>
      ${cases(CX)}
      <p>Với mọi vật thật, 1/<i>s</i><sub>i</sub> = 1/<i>f</i> − 1/<i>s</i><sub>o</sub> là âm, nên gương lồi luôn tạo ra ảnh <b>ảo, cùng chiều, thu nhỏ</b> giữa gương và <i>F</i>. Đổi lại, nó cho trường nhìn rộng: gương an ninh trong cửa hàng và gương chiếu hậu bên phụ của ô tô.</p>
      <p>Một gương bên phụ điển hình có <i>R</i> ≈ ${g(M.CAR.R / 100)} m, nên <i>f</i> = ${f(M.CAR_F / 100, 1)} m. Một chiếc xe ở sau ${g(M.CAR.so / 100)} m hiện ở <i>s</i><sub>i</sub> = ${f(M.CAR_SI / 100, 2)} m với <i>M</i> = ${M.CAR_M.toFixed(4)}: một ảnh bằng 1/${(1 / M.CAR_M).toFixed(0)} kích thước của xe, nhỏ hơn mức gương phẳng cho thấy. Não đánh giá khoảng cách theo kích thước, nên nó đặt xe xa hơn thực tế; do đó có dòng cảnh báo khắc trên kính: vật trong gương ở gần hơn vẻ ngoài của chúng.</p>
`,
    cam: { target: [mid(ST.convex, CX.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cxImage', look: {}, scene: 'convex',
    fig: "Một gương cầu lồi",
  },
  {
    kicker: '2.5', title: "Gương góc và gương phản xạ ngược", sub: "gửi ánh sáng thẳng trở lại",
    body: `
      <p class="lede">Mỗi lần phản xạ đảo ngược thành phần của tia dọc theo pháp tuyến của gương. Hai lần phản xạ liên tiếp, từ các gương gặp nhau ở góc α, quay tia một góc cố định bất kể nó đến từ hướng nào:</p>
      <div class="eq">${tex(String.raw`\delta = 360^\circ - 2\alpha`)}</div>
      <p>Trong hình, góc giữa các gương quét từ ${M.CO.lo}° đến ${M.CO.hi}°, và tia lam đi ra quay gấp đôi. Tại α = 90°, góc lệch là ${M.deviationOf(90)}°: tia ló ra đúng ngược song song với hướng nó đến, bất kể góc của nó, miễn là nó chạm cả hai gương.</p>
      <p>Ba gương gặp nhau ở các góc vuông, một <b>gương góc khối</b>, làm điều tương tự trong ba chiều: mỗi lần phản xạ đảo ngược một thành phần của hướng, nên (<i>x</i>, <i>y</i>, <i>z</i>) thành (−<i>x</i>, −<i>y</i>, −<i>z</i>). Đèn phản quang xe đạp và biển báo đường dùng các dãy gương góc khối nhỏ, và các dãy gương góc khối do Apollo 11, 14 và 15 để lại trên Mặt Trăng vẫn trả lại các xung laser bắn từ Trái Đất. Đo thời gian đi về cho biết khoảng cách Trái Đất–Mặt Trăng chính xác đến milimét, và cho thấy Mặt Trăng đang lùi xa khoảng 3.8 cm mỗi năm.</p>
`,
    cam: { target: [ST.corner + 2.2, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'cornerRay', look: {}, scene: 'corner',
    fig: "Hai gương hợp một góc",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`, deg = x => `${x.toFixed(1)}°`;
const fx = (s, k, fn) => fn(M.T(s, k));
const imgFacts = (scene, O) => s => fx(s, scene, c => { const so = M.soOf(scene, c), i = si(O, so); return Number.isFinite(i) && Math.abs(i) < 1e4 ? [["<i>s</i><sub>o</sub>", cm(so)], ["<i>s</i><sub>i</sub>", cm(i)], ['M', M.magOf(O.f, so).toFixed(2)], ['image', M.kindOf(O.f, so)]] : [["<i>s</i><sub>o</sub>", cm(so)], ['image', M.kindOf(O.f, so)]]; });
function imagePlates(p, scene, O, optic, rays) {
  return {
    [`${p}Optic`]: { text: optic, facts: () => [['f', cm(O.f)], ['R', cm(M.R)]] },
    [`${p}Object`]: { text: `Vật: một mũi tên đỏ cao ${O.h} cm trên trục. Nó trượt vào ra, dừng ở ${O.stops.map(g).join(', ')} cm.`, facts: s => fx(s, scene, c => [["<i>s</i><sub>o</sub>", cm(M.soOf(scene, c))], ["<i>h</i><sub>o</sub>", cm(O.h)]]) },
    [`${p}Image`]: { text: "Ảnh của đầu mũi tên là nơi các tia từ đầu mũi tên gặp nhau (thật, nét liền) hoặc có vẻ như xuất phát từ đó khi kéo ngược lại (ảo, nét nhạt).", facts: imgFacts(scene, O) },
    [`${p}Ray1`]: { text: rays[0], facts: imgFacts(scene, O) },
    [`${p}Ray2`]: { text: rays[1], facts: imgFacts(scene, O) },
    [`${p}Ray3`]: { text: rays[2], facts: imgFacts(scene, O) },
  };
}
export const PLATES = {
  wall: { text: "Bức tường mà gương treo trên đó. Chỉ phần của nó giữa hai điểm phản xạ cần là gương.", facts: () => [] },
  need: { text: `Gương bạn cần: từ ${M.FOOT_HIT} cm (nửa chiều cao đến mắt) đến ${M.TOP_HIT} cm (giữa mắt và đỉnh đầu). Nó bằng nửa chiều cao của bạn và không phụ thuộc vào việc bạn đứng xa bao nhiêu.`, facts: () => [["mép dưới", `${M.FOOT_HIT} cm`], ["mép trên", `${M.TOP_HIT} cm`], ['length', `${M.MIRROR_NEED} cm`]] },
  person: { text: `Một người cao ${M.PERSON.h} cm có mắt ở ${M.PERSON.eye} cm, đi về phía và ra xa gương.`, facts: s => fx(s, 'plane', c => [['distance', cm(M.planeD(c))]]) },
  mirrorImage: { text: "Ảnh: ảo, cùng chiều, cùng kích thước, ở sau gương xa bằng người đứng trước.", facts: s => fx(s, 'plane', c => [["<i>s</i><sub>i</sub>", cm(-M.planeD(c))], ['M', '1']]) },
  sightRays: { text: "Các tia từ đỉnh đầu và từ chân tới mắt. Mỗi tia phản xạ tại nơi đường từ mắt đến điểm đó của ảnh cắt gương.", facts: () => [["tia từ đầu phản xạ tại", `${M.TOP_HIT} cm`], ["tia từ chân phản xạ tại", `${M.FOOT_HIT} cm`]] },
  sphere: { text: `Một gương cầu lõm, bán kính ${M.R} cm. Các pháp tuyến của nó đều đi qua tâm cong C.`, facts: () => [['R', cm(M.R)], ["f = R/2", cm(M.F)]] },
  focus: { text: "Tiêu điểm gần trục F, ở giữa gương và C, và chính C. Các tia gần trục cắt trục tại F.", facts: () => [['F', `cách gương ${M.F} cm`], ['C', `${M.R} cm`]] },
  parallel: { text: "Các tia tới song song với trục ở các độ cao trải khắp khẩu độ của gương. Mỗi tia tuân theo θ_i = θ_r quanh pháp tuyến riêng của nó.", facts: s => fx(s, 'caustic', c => [['half-opening', cm(M.capOf(c))]]) },
  edge: { text: "Các tia mép, xa trục nhất. Chúng cắt trục trước F: cầu sai.", facts: s => fx(s, 'caustic', c => { const h = M.capOf(c); return [['height', cm(h)], ["cắt tại", `${M.crossAt(h).toFixed(2)} cm`], ["trước F một đoạn", `${M.LSA(h).toFixed(2)} cm`]]; }) },
  ...imagePlates('cv', 'concave', CV, `Một gương cầu lõm, bán kính ${M.R} cm. Các tia gần trục song song với trục phản xạ qua F, ở trước ${M.F} cm.`,
    ["Tới song song với trục và phản xạ qua F (hoặc, khi vật nằm trong F, đi ra như thể từ một điểm phía sau).", "Đi qua F (hoặc, khi vật nằm trong F, xuất phát từ hướng của F) và phản xạ song song với trục.", "Chạm đỉnh gương, nơi pháp tuyến là trục, nên nó phản xạ cùng góc về phía bên kia."]),
  ...imagePlates('cx', 'convex', CX, `Một gương cầu lồi, bán kính ${M.R} cm, tiêu điểm của nó nằm sau gương ${M.F} cm: f = ${f(CX.f, 0)} cm.`,
    ["Tới song song với trục và phản xạ như thể xuất phát từ F phía sau gương.", "Hướng về F phía sau gương và phản xạ song song với trục.", "Chiếu vào đỉnh gương và phản xạ với cùng góc ở phía bên kia của trục."]),
  mirrorA: { text: "Gương A, dọc đáy bảng. Tia gặp nó trước.", facts: () => [] },
  mirrorB: { text: "Gương B, nối bản lề với A tại đỉnh. Góc giữa chúng quét qua lại.", facts: s => fx(s, 'corner', c => [['α', deg(M.cornerAngle(c))]]) },
  cornerRay: { text: "Tia: vào (đỏ), phản xạ trên A, trên B, và ra (lam). Hai lần phản xạ quay nó một góc 360° − 2α, bất kể hướng ban đầu.", facts: s => fx(s, 'corner', c => { const a = M.cornerAngle(c); return [['α', deg(a)], ['reflections', `${M.cornerPath(a).hits}`], ["quay một góc", deg(M.turned(a))]]; }) },
  cornerAngle: { text: "Góc α giữa các gương. Tại 90° tia quay thẳng trở lại.", facts: s => fx(s, 'corner', c => [['α', deg(M.cornerAngle(c))], ["360° − 2α", deg(M.deviationOf(M.cornerAngle(c)))]]) },
};
