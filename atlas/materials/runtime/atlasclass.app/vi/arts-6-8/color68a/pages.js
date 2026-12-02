// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every hue and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const names = is => is.map(i => M.HUES[i]).join(', ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Chương 2", title: "Lí thuyết màu sắc", sub: "vòng màu, độ sáng, bảng phối màu và nhiệt độ màu",
    body: `
      <p class="lede">Một <b>vòng màu</b> đặt các sắc độ vào một hình tròn, theo thứ tự của cầu vồng, để bạn có thể thấy chúng liên hệ với nhau thế nào.</p>
      <p>Đây là vòng màu của họa sĩ với ${M.N} sắc độ. Ba <b>màu cơ bản</b> của nó là ${names(M.PRIMARY)}: bạn không thể pha chúng từ các loại sơn khác, nhưng bạn có thể pha gần như mọi sắc độ khác từ chúng.</p>
      <p>Lí thuyết màu sắc là một bộ công cụ để chọn màu có chủ đích: những màu nào pha được với nhau, những màu nào xung khắc, những màu nào tạo cảm giác êm dịu, và những màu nào nhảy lên phía trước.</p>`,
    cam: cam('open', 42, { dy: 2.6, el: 8 }), lit: 'primaries', look: {}, scene: 'open',
    fig: "Vòng màu mười hai sắc độ",
  },
  {
    kicker: '2.1', title: "Màu cơ bản, thứ cấp và bậc ba", sub: "màu nào pha thành màu nào",
    body: `
      <p class="lede">Pha hai màu cơ bản và bạn được một <b>màu thứ cấp</b>, nằm giữa hai màu đó trên vòng màu.</p>
      ${tbl(['mix', 'makes'], M.MIXES.map(([a, b, c]) => [`${M.HUES[a]} + ${M.HUES[b]}`, M.HUES[c]]))}
      <p>Pha một màu cơ bản với màu thứ cấp bên cạnh nó và bạn được một <b>màu bậc ba</b>. Tên của nó đặt màu cơ bản lên trước: ${names(M.TERTIARY)}.</p>
      <p>Như vậy có ${M.PRIMARY.length} màu cơ bản, ${M.SECONDARY.length} màu thứ cấp và ${M.TERTIARY.length} màu bậc ba: tổng cộng ${M.N} sắc độ.</p>
      <p>Sơn pha khác với ánh sáng. Màn hình pha ánh sáng từ đỏ, lục và lam; máy in dùng mực cyan, magenta và vàng. Vòng màu đỏ, vàng và lam của họa sĩ là vòng màu dùng để pha sơn trong phòng mĩ thuật.</p>`,
    cam: cam('mix', 40, { dy: 0.8 }), lit: 'mixed', look: {}, scene: 'mix',
    fig: "Hai màu cơ bản tạo ra một màu thứ cấp",
  },
  {
    kicker: '2.2', title: "Độ sáng: màu pha trắng, màu pha đen và màu pha xám", sub: "sáng hơn, tối hơn, xỉn hơn",
    body: `
      <p class="lede">Mỗi màu cũng có một <b>độ sáng</b> (value): mức sáng hay tối của nó.</p>
      <ul class="rules"><li><b>Màu pha trắng (tint):</b> một sắc độ cộng với màu trắng. Hồng là màu pha trắng của đỏ.</li><li><b>Màu pha đen (shade):</b> một sắc độ cộng với màu đen. Đỏ đô là màu pha đen của đỏ.</li><li><b>Màu pha xám (tone):</b> một sắc độ cộng với màu xám. Nó xỉn hơn và dịu hơn.</li></ul>
      <p>Hình này thêm ${M.LEVELS.map(x => `${x * 100}%`).join(', ')} màu trắng, đen hoặc xám vào màu đỏ.</p>
      <p>Các sắc độ thuần cũng có độ sáng khác nhau. Trên vòng màu, ${M.HUES[M.LIGHTEST]} là màu sáng nhất và ${M.HUES[M.DARKEST]} là màu tối nhất. Hãy chụp một bức tranh bằng ảnh đen trắng và bạn sẽ chỉ thấy độ sáng của nó.</p>`,
    cam: cam('value', 44, { dy: 2.4 }), lit: 'tints', look: {}, scene: 'value',
    fig: "Màu pha trắng, màu pha đen và màu pha xám của màu đỏ",
  },
  {
    kicker: '2.3', title: "Bảng phối màu", sub: "kế hoạch cho việc những màu nào đi cùng nhau",
    body: `
      <p class="lede">Một <b>bảng phối màu</b> là một kế hoạch để chọn màu từ vòng màu. Mỗi lần, hình này bắt đầu từ ${M.HUES[M.BASE]}.</p>
      ${tbl(['scheme', "nó chọn những màu nào", `from ${M.HUES[M.BASE]}`], M.SCHEMES.map(([n, d, f]) => [n, d, names(f(M.BASE))]))}
      <p>Các màu <b>bổ sung</b> nằm đối diện nhau. Đặt cạnh nhau, chúng làm nhau trông rực hơn, đó là lí do các đội thể thao và biển hiệu dùng chúng. Pha lẫn với nhau, chúng triệt tiêu nhau thành màu nâu hoặc xám xỉn.</p>
      <p>Các màu <b>tương cận</b> tạo cảm giác êm dịu và tự nhiên, như hoàng hôn hay một khu rừng. Bảng phối màu <b>đơn sắc</b> là bảng thống nhất nhất trong tất cả.</p>`,
    cam: cam('schemes', 42, { dy: 2.2, el: 8 }), lit: 'picked', look: {}, scene: 'schemes',
    fig: "Năm bảng phối màu xuất phát từ màu đỏ",
  },
  {
    kicker: '2.4', title: "Ấm và lạnh", sub: "nhiệt độ màu, tâm trạng và chiều sâu",
    body: `
      <p class="lede">Một nửa vòng màu gợi cảm giác <b>nóng</b>, như lửa và mặt trời: ${names(M.WARM)}. Nửa còn lại gợi cảm giác <b>lạnh</b>, như nước và bóng râm: ${names(M.COOL)}.</p>
      <p>Các màu nóng có vẻ như tiến <b>lên phía trước</b>; các màu lạnh có vẻ như chìm <b>lùi lại</b>. Các họa sĩ tranh phong cảnh dùng điều này: những ngọn đồi ở xa được vẽ xanh hơn, và một chuồng trại màu đỏ nóng nổi bật lên giữa cánh đồng xanh.</p>
      <p>Nhiệt độ màu cũng tạo nên tâm trạng. Màu nóng gợi sự tràn đầy năng lượng hoặc giận dữ; màu lạnh gợi sự bình tĩnh hoặc buồn bã. ${M.HUES[5][0].toUpperCase() + M.HUES[5].slice(1)} và ${M.HUES[11]} nằm ở giữa và có thể nghiêng về bên nào cũng được.</p>`,
    cam: cam('temp', 42, { dy: 2.4, az: 28, el: 10 }), lit: 'warm', look: {}, scene: 'temp',
    fig: "Màu nóng tiến lên, màu lạnh lùi lại",
  },
];

export const PLATES = {
  primaries: { text: "Ba màu cơ bản của sơn. Chúng nằm cách đều nhau quanh vòng màu.", facts: () => [['hues', names(M.PRIMARY)], ['spacing', `cứ ${M.N / 3} sắc độ một lần`]] },
  secondaries: { text: "Mỗi màu thứ cấp nằm giữa hai màu cơ bản, và được pha từ chúng.", facts: () => M.MIXES.map(([a, b, c]) => [M.HUES[c], `${M.HUES[a]} + ${M.HUES[b]}`]) },
  tertiaries: { text: "Sáu màu bậc ba: một màu cơ bản và màu thứ cấp bên cạnh nó, gọi tên màu cơ bản trước.", facts: () => [['count', `${M.TERTIARY.length}`], ['example', M.HUES[1]]] },
  paints: { text: "Hai loại sơn cơ bản, sắp được pha trộn.", facts: s => { const [a, b] = M.MIXES[M.mixAt(s).k]; return [['paints', `${M.HUES[a]} and ${M.HUES[b]}`]]; } },
  mixed: { text: "Hỗn hợp của chúng: màu thứ cấp nằm giữa chúng trên vòng màu.", facts: s => { const [, , c] = M.MIXES[M.mixAt(s).k]; return [['makes', M.HUES[c]], ['kind', 'secondary']]; } },
  pure: { text: "Màu đỏ, lấy thẳng từ ống sơn.", facts: () => [['added', 'nothing']] },
  tints: { text: "Màu pha trắng: đỏ thêm màu trắng. Độ sáng cao hơn.", facts: () => M.LEVELS.map(o => [`${o * 100}% trắng`, 'tint']) },
  shades: { text: "Màu pha đen: đỏ thêm màu đen. Độ sáng thấp hơn.", facts: () => M.LEVELS.map(o => [`${o * 100}% đen`, 'shade']) },
  tones: { text: "Màu pha xám: đỏ thêm màu xám. Xỉn hơn, với độ sáng thay đổi ít hơn.", facts: () => M.LEVELS.map(o => [`${o * 100}% xám`, 'tone']) },
  wheel2: { text: "Vòng màu mười hai sắc độ, dùng để chọn một bảng phối màu.", facts: () => [['hues', `${M.N}`], ["bắt đầu từ", M.HUES[M.BASE]]] },
  picked: { text: "Các sắc độ mà bảng phối màu chọn.", facts: s => { const [n, , f] = M.SCHEMES[M.schemeAt(s).k]; return [['scheme', n], ['hues', names(f(M.BASE))]]; } },
  warm: { text: "Nửa nóng của vòng màu: nó có vẻ như tiến về phía bạn.", facts: () => [['hues', names(M.WARM)]] },
  cool: { text: "Nửa lạnh: nó có vẻ như chìm ra xa.", facts: () => [['hues', names(M.COOL)]] },
  between: { text: "Hai sắc độ nằm ở ranh giới giữa nóng và lạnh.", facts: () => [['hues', `${M.HUES[5]}, ${M.HUES[11]}`]] },
};
