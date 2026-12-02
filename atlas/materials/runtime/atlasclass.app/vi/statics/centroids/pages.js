// Chapter 8 of Statics, page by page: centroids and area moments of inertia (center of gravity, centroids by
// integration, composite areas, the second moment of area, the parallel-axis theorem, the radius of gyration).
// Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const e6 = (x, n = 2) => `${f(x / 1e6, n)} × 10<sup>6</sup>`;
const LP = M.LP, TS = M.TS, PK = M.PLK, IB = M.IB, SQ = M.SQ;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 6, dist: o.dist ?? 11 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const [WEB, FL] = TS.parts;

export const PAGES = [
  {
    kicker: "Chương 8", title: "Trọng tâm", sub: "nơi một vật cân bằng",
    body: `
      <p class="lede">Mỗi phần nhỏ của vật đều có trọng lượng, nhưng để xét cân bằng, ta có thể thay tất cả bằng một lực: tổng trọng lượng, đặt tại <b>tâm trọng lực</b> <i>G</i>.</p>
      <p>Với một tấm phẳng có độ dày và vật liệu đồng đều, <i>G</i> là <b>trọng tâm</b> của diện tích, tức vị trí trung bình của diện tích:</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{\Sigma \tilde{x} A}{\Sigma A}, \qquad \bar{y} = \frac{\Sigma \tilde{y} A}{\Sigma A}`)}</div>
      <p>Treo một tấm từ một chốt thì nó xoay cho đến khi <i>G</i> nằm thẳng bên dưới chốt, vì ở bất kỳ chỗ nào khác, trọng lượng sẽ có mô-men đối với chốt. Vạch đường thẳng đứng, treo tấm từ một lỗ thứ hai, hai đường sẽ cắt nhau tại <i>G</i>.</p>
      <p>Tấm chữ L này có các cạnh dài ${LP.a} m, rộng ${LP.t} m. Tách nó thành phần đứng (${f(LP.parts[0].A, 2)} m²) và phần chân (${f(LP.parts[1].A, 2)} m²):</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{0.1(0.16) + 0.5(0.12)}{0.28} = 0.271\ \text{m}`)}</div>
      <p>và <i>ȳ</i> = ${f(LP.y, 3)} m do đối xứng. Điểm đó nằm trong khoảng trống của góc, ngoài phần kim loại: trọng tâm không nhất thiết nằm trong vật.</p>`,
    cam: cam('cg', 2.3, { dist: 14 }), lit: 'cg', scene: 'cg', look: {},
    fig: "Một tấm chữ L treo từ hai lỗ",
  },
  {
    kicker: '8.1', title: "Trọng tâm bằng tích phân", sub: "cộng các dải mỏng",
    body: `
      <p class="lede">Với một cạnh cong hoặc xiên, hãy cắt diện tích thành các dải mỏng và để các tổng trở thành tích phân:</p>
      <div class="eq">${tex(String.raw`\bar{y} = \frac{\int \tilde{y}\, dA}{\int dA}`)}</div>
      <p>Với tam giác có đáy <i>b</i> và chiều cao <i>h</i>, một dải ở độ cao <i>y</i> có bề rộng <i>b</i>(<i>h</i> − <i>y</i>)/<i>h</i>, nên d<i>A</i> = (<i>b</i>/<i>h</i>)(<i>h</i> − <i>y</i>) d<i>y</i>:</p>
      <div class="eq">${tex(String.raw`\int_0^h y\,\frac{b}{h}(h - y)\,dy = \frac{bh^2}{6}, \qquad \int dA = \frac{bh}{2}, \qquad \bar{y} = \frac{h}{3}`)}</div>
      <p>Một phần ba chiều cao tính từ đáy, bất kể hình dạng tam giác: các dải rộng gần đáy kéo giá trị trung bình xuống thấp.</p>
      <p>Cùng tích phân đó cho nửa hình tròn bán kính <i>r</i> cho <i>ȳ</i> = 4<i>r</i>/3π = ${f(M.SEMI, 3)}<i>r</i> phía trên đường kính. Kỹ sư hiếm khi tích phân hai lần: các bảng liệt kê trọng tâm của những hình chuẩn, và các diện tích ghép được xây dựng từ chúng.</p>`,
    cam: cam('integrate', 1.9, { dist: 13 }), lit: 'integrate', scene: 'integrate', look: {},
    fig: "Một tam giác được quét bởi một dải mỏng",
  },
  {
    kicker: '8.2', title: "Diện tích ghép", sub: "những hình bạn đã biết",
    body: `
      <p class="lede">Hầu hết các mặt cắt được tạo từ hình chữ nhật, tam giác và hình tròn. Tìm diện tích và trọng tâm của từng hình, rồi lấy trung bình có trọng số. Một lỗ được tính là <b>diện tích âm</b>.</p>
      <p>Mặt cắt chữ T này gồm một cánh ${TS.fw} × ${TS.ft} mm trên một bụng ${TS.ww} × ${TS.wh} mm. Đo <i>ỹ</i> từ đáy:</p>
      ${tbl(['part', "<i>A</i> (mm²)", "<i>ỹ</i> (mm)", "<i>ỹA</i> (mm³)"], [['web', WEB.A, WEB.y, WEB.y * WEB.A], ['flange', FL.A, FL.y, FL.y * FL.A], ['total', TS.A, '', TS.parts.reduce((s, p) => s + p.y * p.A, 0)]])}
      <div class="eq">${tex(String.raw`\bar{y} = \frac{320\,000}{4000} = 80\ \text{mm}`)}</div>
      <p>Đối xứng cho <i>x̄</i> nằm trên đường tâm của bụng. Hai phần có diện tích bằng nhau, nên trọng tâm nằm giữa hai trọng tâm của chúng.</p>`,
    cam: cam('composite', 1.7, { dist: 14 }), lit: 'composite', scene: 'composite', look: {},
    fig: "Một mặt cắt chữ T được tháo rời",
  },
  {
    kicker: '8.3', title: "Mô-men quán tính của một diện tích", sub: "diện tích phân bố cách một trục bao xa",
    body: `
      <p class="lede">Một dầm chống lại sự uốn bằng cách bị kéo giãn và bị nén vật liệu, và vật liệu càng xa trục uốn thì càng đóng góp nhiều. Đại lượng đo điều đó là <b>mô-men quán tính của diện tích</b> (mô-men bậc hai của diện tích):</p>
      <div class="eq">${tex(String.raw`I_x = \int y^2\, dA`)}</div>
      <p>Mỗi dải được tính theo bình phương khoảng cách <i>y</i> của nó đến trục. Với hình chữ nhật rộng <i>b</i>, cao <i>h</i>, đối với trục đi qua trọng tâm:</p>
      <div class="eq">${tex(String.raw`\bar{I} = \frac{b h^3}{12}`)}</div>
      <p>Đặt một tấm ván ${PK.b} × ${PK.h} mm nằm phẳng thì <i>Ī</i> = ${e6(PK.flat)} mm⁴. Dựng nó đứng trên cạnh thì <i>Ī</i> = ${e6(PK.edge)} mm⁴: gấp ${f(PK.edge / PK.flat, 0)} lần, bằng bình phương của 200/50. Đó là lý do xà sàn được đặt đứng trên cạnh.</p>`,
    cam: cam('inertia', 2.0, { dist: 13 }), lit: 'inertia', scene: 'inertia', look: {},
    fig: "Một tấm ván xoay từ nằm phẳng sang đứng trên cạnh",
  },
  {
    kicker: '8.4', title: "Định lý trục song song", sub: "dời một mô-men quán tính",
    body: `
      <p class="lede">Các bảng cho <i>Ī</i> của mỗi hình đối với trục đi qua trọng tâm của chính nó. Để chuyển nó sang một trục song song cách đó một khoảng <i>d</i>:</p>
      <div class="eq">${tex(String.raw`I = \bar{I} + A d^2`)}</div>
      <p>Số hạng <i>Ad</i>² không bao giờ âm, nên <i>I</i> nhỏ nhất đối với trục đi qua trọng tâm.</p>
      <p>Mặt cắt chữ T ở mục 8.2, đối với trục đi qua trọng tâm của chính nó ở độ cao 80 mm: mỗi phần nằm cách trục ${f(Math.abs(WEB.d), 0)} mm.</p>
      ${tbl(['part', "<i>Ī</i> (mm⁴)", "<i>Ad</i>² (mm⁴)", "<i>I</i> (mm⁴)"], TS.parts.map(p => [p.name, e6(p.I, 3), e6(p.Ad2, 3), e6(p.Ix, 3)]).concat([['T-section', '', '', e6(TS.I, 3)]]))}
      <p>Bản thân <i>Ī</i> của cánh rất nhỏ, nhưng nó nằm xa trục: số hạng <i>Ad</i>² gần như đóng góp toàn bộ.</p>`,
    cam: cam('parallel', 1.8, { dist: 13 }), lit: 'parallel', scene: 'parallel', look: {},
    fig: "Mặt cắt chữ T, từng phần một",
  },
  {
    kicker: '8.5', title: "Bán kính quán tính", sub: "và vì sao dầm có dạng chữ I",
    body: `
      <p class="lede"><b>Bán kính quán tính</b> gói một mặt cắt vào một con số: khoảng cách mà tại đó toàn bộ diện tích, dồn thành một dải mỏng, sẽ có cùng <i>I</i>.</p>
      <div class="eq">${tex(String.raw`k = \sqrt{\frac{I}{A}}`)}</div>
      <p>Lấy ${IB.A} mm² thép. Làm thành thanh vuông đặc (cạnh ${f(SQ.s)} mm), <i>I</i> = ${e6(SQ.I)} mm⁴ và <i>k</i> = ${f(SQ.k)} mm. Tạo hình lại thành dầm chữ I cao ${IB.hw + 2 * IB.tf} mm, với các cánh ${IB.bf} × ${IB.tf} mm và bụng ${IB.tw} mm:</p>
      <div class="eq">${tex(String.raw`I = \frac{20(160)^3}{12} + 2\Big[\frac{100(20)^3}{12} + 2000(90)^2\Big] = 39.36 \times 10^6\ \text{mm}^4`)}</div>
      <p>Cùng lượng thép đó khó uốn gấp ${f(IB.ratio)} lần, với <i>k</i> = ${f(IB.k)} mm. Các cánh nằm ở nơi ứng suất uốn lớn nhất; bụng chỉ giữ chúng cách nhau.</p>
      <p>Trong sức bền vật liệu, <i>k</i> còn quyết định độ mảnh của một cột, và do đó mức độ dễ bị oằn.</p>`,
    cam: cam('ibeam', 2.0, { dist: 12 }), lit: 'ibeam', scene: 'ibeam', look: {},
    fig: "Một thanh vuông được tạo hình lại thành dầm chữ I",
  },
];

export const PLATES = {
  cg: { text: "Treo từ lỗ nào thì tấm cũng xoay cho đến khi trọng tâm G nằm dưới chốt.",
    facts: () => [['area', `${f(LP.A, 2)} m²`], ["<i>x̄</i>", `${f(LP.x, 3)} m`], ["<i>ȳ</i>", `${f(LP.y, 3)} m`]] },
  integrate: { text: "Một dải dA ở độ cao y; cộng từ đáy đến đỉnh, độ cao trung bình của chúng là h/3.",
    facts: s => { const p = M.triAt(M.T(s, 'integrate')); return [["<i>y</i>", `${f(Math.min(p.y, M.TRI.h), 2)} m`], ["bề rộng dải", `${f(M.triWidth(Math.min(p.y, M.TRI.h)), 2)} m`], ["<i>ȳ</i>", `${f(M.TRI.y, 2)} m`]]; } },
  composite: { text: "Chữ T gồm một bụng và một cánh, mỗi phần có trọng tâm riêng; cùng nhau, ở độ cao 80 mm.",
    facts: () => [['web', `${WEB.A} mm² tại ${WEB.y} mm`], ['flange', `${FL.A} mm² tại ${FL.y} mm`], ["<i>ȳ</i>", `${TS.y} mm`]] },
  inertia: { text: "Trục giữ nguyên; xoay tấm ván làm diện tích của nó rời xa trục.",
    facts: s => { const phi = M.plankAt(M.T(s, 'inertia')); return [['turned', `${f(phi * 180 / Math.PI, 0)}°`], ["<i>I</i>", `${e6(M.plankI(phi))} mm⁴`], ['flat', `${e6(PK.flat)} mm⁴`], ["đứng trên cạnh", `${e6(PK.edge)} mm⁴`]]; } },
  parallel: { text: "Trục trọng tâm của từng phần, và khoảng cách d của nó đến trục của chữ T.",
    facts: () => [['web', `${e6(WEB.Ix, 3)} mm⁴`], ['flange', `${e6(FL.Ix, 3)} mm⁴`], ["<i>I</i>", `${e6(TS.I, 3)} mm⁴`]] },
  ibeam: { text: "Cùng diện tích thép, các cánh được dời xa trục.",
    facts: s => { const m = M.morph(M.ibAt(M.T(s, 'ibeam'))); return [['area', `${IB.A} mm²`], ["<i>I</i>", `${e6(m.I)} mm⁴`], ["<i>k</i>", `${f(Math.sqrt(m.I / IB.A))} mm`]]; } },
};
