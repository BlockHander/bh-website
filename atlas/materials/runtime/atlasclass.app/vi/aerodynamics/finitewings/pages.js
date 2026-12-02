// Chapter 4, page by page: finite wings. Tip vortices, downwash and induced drag, the spanwise lift, aspect ratio and
// the finite-wing lift slope. Every number from model.js (Prandtl's lifting-line theory, solved there).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const F = M.FLIGHT;

export const PAGES = [
  {
    kicker: "Chương 4", title: "Cánh hữu hạn", sub: "điều xảy ra ở đầu cánh",
    body: `
      <p class="lede">Biên dạng cánh ở Chương 2 là một lát cắt của một cánh không có đầu. Một cánh thật thì dừng lại, và ở các đầu cánh, áp suất cao ở dưới cánh tràn vòng lên mặt trên có áp suất thấp hơn.</p>
      <p>Dòng tràn đó, bị cuốn về hạ lưu, cuộn lại thành một cặp <b>xoáy đầu cánh</b>: không khí xoáy lên ở ngoài mỗi đầu cánh và xuống ở trong. Chúng kéo dài sau mỗi máy bay hàng kilômét, mạnh đến mức kiểm soát không lưu phải giãn cách các máy bay phía sau máy bay nặng hơn để chúng tan đi.</p>
      <p>Lưu số tạo ra lực nâng cho một mặt cắt cánh không thể cứ thế kết thúc ở đầu cánh: một đường xoáy không thể dừng giữa không trung (định lí Helmholtz). Lí thuyết đường nâng hình dung cánh như một <b>xoáy gắn liền</b> dọc theo sải, uốn ra sau ở mỗi đầu cánh thành các xoáy kéo theo, hình móng ngựa.</p>
      <p class="hintline">Các chấm xanh đi theo hai xoáy về hạ lưu. Nhấp vào cánh để xem các số.</p>`,
    cam: { target: at('vortex', 2.4, 1.0, 0), az: -38, el: 22, dist: 23 }, lit: 'vortex', scene: 'vortex', look: {},
    fig: "Một cánh kéo theo các xoáy đầu cánh",
  },
  {
    kicker: '4.1', title: "Dòng đẩy xuống và lực cản cảm ứng", sub: "cái giá của lực nâng trên một cánh hữu hạn",
    body: `
      <p class="lede">Các xoáy kéo theo đẩy không khí tại cánh xuống: <b>dòng đẩy xuống</b> <i>w</i>. Mỗi mặt cắt khi đó gặp một <b>gió tương đối cục bộ</b> nghiêng xuống bởi <b>góc cảm ứng</b> α<sub><i>i</i></sub> ≈ <i>w</i>/<i>V</i><sub>∞</sub>, và nó thấy một góc tấn hiệu dụng nhỏ hơn:</p>
      <div class="eq">${tex(String.raw`\alpha_\text{eff} = \alpha - \alpha_i`)}</div>
      <p>Lực nâng của nó vuông góc với gió cục bộ đó, nên nó nghiêng ra sau một góc α<sub><i>i</i></sub>. Đo theo dòng tự do, nó có một thành phần hướng về sau: <b>lực cản cảm ứng</b>, lực cản chỉ tồn tại vì cánh tạo lực nâng với sải hữu hạn.</p>
      <div class="eq">${tex(String.raw`D_i \approx L\,\alpha_i, \qquad C_{D,i} = \frac{C_L^2}{\pi e\, AR}`)}</div>
      <p>Một máy bay nặng ${f(F.W / 1000, 0)} kN trên cánh ${M.RECT.b} m nhân ${M.RECT.c} m ở ${F.V} m/s (mực nước biển) bay với <i>C<sub>L</sub></i> = ${f(F.CL, 3)}. Góc cảm ứng khoảng ${f(F.ai / M.DEG, 2)}°, dòng đẩy xuống gần ${f(F.w, 1)} m/s, và lực cản cảm ứng ${f(F.Di, 0)} N.</p>
      <p class="hintline">Hình nhìn ngang của một mặt cắt. Các góc được vẽ lớn gấp năm lần thực tế.</p>`,
    cam: { target: at('downwash', -1.0, 1.9), az: 0, el: 4, dist: 14 }, lit: 'downwash', scene: 'downwash', look: {},
    fig: "Lực nâng bị nghiêng ra sau bởi dòng đẩy xuống",
  },
  {
    kicker: '4.2', title: "Lực nâng dọc theo sải", sub: "lí tưởng elip",
    body: `
      <p class="lede">Lực nâng giảm về không ở mỗi đầu cánh và đạt đỉnh ở giữa. Cách nó được chia dọc theo sải quyết định dòng đẩy xuống, và dòng đẩy xuống quyết định lực cản cảm ứng.</p>
      <p>Prandtl chỉ ra rằng với một sải và một lực nâng cho trước, lực cản cảm ứng nhỏ nhất khi lực nâng được phân bố <b>theo elip</b>. Khi đó dòng đẩy xuống như nhau dọc theo sải, và</p>
      <div class="eq">${tex(String.raw`\alpha_i = \frac{C_L}{\pi AR}, \qquad C_{D,i} = \frac{C_L^2}{\pi AR}\quad (e = 1)`)}</div>
      <p>Một cánh không xoắn có hình dạng elip làm được điều này. Mọi hình dạng khác có <b>hiệu suất sải cánh</b> <i>e</i> &lt; 1. Lí thuyết đường nâng, giải cho hai cánh cùng sải và cùng diện tích này, cho:</p>
      <table class="data">
        <tr><th>hình dạng cánh</th><th><i>e</i></th><th><i>C<sub>L</sub></i> tại α − α<sub>L0</sub> = ${f(M.ALPHA / M.DEG, 0)}°</th></tr>
        <tr><td>elip</td><td>${f(M.ell.e, 3)}</td><td>${f(M.ell.CL, 3)}</td></tr>
        <tr><td>chữ nhật, <i>AR</i> ${f(M.rect.AR, 2)}</td><td>${f(M.rect.e, 3)}</td><td>${f(M.rect.CL, 3)}</td></tr>
      </table>
      <p>Hình chữ nhật mất không nhiều. Làm cánh thon dần gần như đạt toàn bộ lợi ích của elip và dễ chế tạo hơn nhiều.</p>
      <p class="hintline">Thanh đỏ: lực nâng trên một đơn vị sải. Mũi tên xanh: dòng đẩy xuống, đều dưới elip, mạnh nhất ở các đầu cánh hình chữ nhật.</p>`,
    cam: { target: at('distribution', 0, 1.9), az: -10, el: 24, dist: 18 }, lit: 'distribution', scene: 'distribution', look: {},
    fig: "Cánh elip và cánh chữ nhật",
  },
  {
    kicker: '4.3', title: "Độ giãn dài cánh", sub: "cánh dài, thon",
    body: `
      <p class="lede"><b>Độ giãn dài cánh</b> đo một cánh dài và thon đến mức nào: sải bình phương chia cho diện tích.</p>
      <div class="eq">${tex(String.raw`AR = \frac{b^2}{S}`)}</div>
      <p>Lực cản cảm ứng tỉ lệ với 1/<i>AR</i>: trải cùng một lực nâng trên một sải dài hơn thì đẩy nhiều không khí hơn xuống nhẹ nhàng hơn. Hai cánh hình chữ nhật cùng diện tích ${f(M.rect.S, 0)} m²:</p>
      <table class="data">
        <tr><th></th><th><i>AR</i></th><th><i>e</i></th><th><i>D<sub>i</sub></i> tại ${F.V} m/s, ${f(F.W / 1000, 0)} kN</th></tr>
        <tr><td>${M.RECT.b} m × ${M.RECT.c} m</td><td>${f(M.rect.AR, 2)}</td><td>${f(M.rect.e, 3)}</td><td>${f(F.Di, 0)} N</td></tr>
        <tr><td>${M.GLIDER.b} m × ${M.GLIDER.c} m</td><td>${f(M.glider.AR, 0)}</td><td>${f(M.glider.e, 3)}</td><td>${f(F.DiG, 0)} N</td></tr>
      </table>
      <p>Đó là lí do các tàu lượn hiệu suất cao có độ giãn dài cánh từ 20 trở lên, và lí do lực cản cảm ứng quan trọng nhất ở tốc độ thấp, nơi <i>C<sub>L</sub></i> cao. Các cánh nhỏ ở đầu cánh (winglet) lấy lại một phần lợi ích đó mà không cần thêm sải.</p>`,
    cam: { target: at('aspect', 0.5, 2.3), az: -4, el: 5, dist: 22 }, lit: 'aspect', scene: 'aspect', look: {},
    fig: "Cùng diện tích, khác độ giãn dài cánh",
  },
  {
    kicker: '4.4', title: "Độ dốc lực nâng của cánh hữu hạn", sub: "một cánh nâng kém hơn biên dạng của nó",
    body: `
      <p class="lede">Vì dòng đẩy xuống ăn mất một phần góc tấn, một cánh hữu hạn cần góc lớn hơn biên dạng của nó để có cùng lực nâng. Độ dốc lực nâng <i>a</i> của nó nhỏ hơn <i>a</i><sub>0</sub> của biên dạng:</p>
      <div class="eq">${tex(String.raw`a = \frac{a_0}{1 + \dfrac{a_0}{\pi e\, AR}}`)}</div>
      <p>Với một cánh elip có <i>AR</i> ${f(M.RECT.b / M.RECT.c, 2)}, đó là ${f(M.slopeFormula(6.25), 2)} trên mỗi radian so với 2π = ${f(M.A0, 2)}. Lí thuyết đường nâng cho các cánh hình chữ nhật cho:</p>
      <table class="data">
        <tr><th><i>AR</i></th><th><i>a</i> (trên mỗi radian)</th><th>trên mỗi độ</th></tr>
        ${M.SLOPES.map(s => `<tr><td>${s.AR}</td><td>${f(s.ll, 2)}</td><td>${f(s.ll * M.DEG, 4)}</td></tr>`).join('')}
        <tr><td>∞ (biên dạng cánh)</td><td>${f(M.A0, 2)}</td><td>${f(M.A0 * M.DEG, 4)}</td></tr>
      </table>
      <p>Các cánh có độ giãn dài nhỏ (máy bay chiến đấu, cánh bay) cần góc lớn để nâng; máy bay chở khách và tàu lượn có độ dốc gần với biên dạng của chúng.</p>`,
    cam: { target: at('slope', 0.35, 2.3), az: -4, el: 4, dist: 14.5 }, lit: 'slope', scene: 'slope', look: {},
    fig: "Độ dốc lực nâng của các cánh hữu hạn",
  },
];

export const PLATES = {
  vortex: { text: `Dưới cánh, áp suất cao hơn trên cánh. Ở mỗi đầu cánh, không khí tràn vòng từ dưới lên trên; phía sau cánh, dòng tràn đó cuộn thành hai xoáy quay ngược chiều nhau, chìm từ từ khi chúng kéo xa dần.`,
    facts: () => [["chuyển động quay, nhìn từ phía sau", "lên ở ngoài mỗi đầu cánh, xuống ở trong"], ["chúng mang theo gì", "lưu số của cánh, đi vào vệt xoáy phía sau"], ["chúng tốn kém gì", "lực cản cảm ứng"]] },
  downwash: { text: `Dòng tự do cộng với dòng đẩy xuống là luồng gió mà mỗi mặt cắt thật sự gặp. Lực nâng vuông góc với nó, nên nó nghiêng ra sau; thành phần hướng về sau là lực cản cảm ứng.`,
    facts: () => [['C_L', f(F.CL, 3)], ["α_i ≈ C_L/(π AR)", `${f(F.ai / M.DEG, 2)}°`], ["dòng đẩy xuống w", `${f(F.w, 2)} m/s`], ['C_D,i', f(F.CDi, 5)], ['D_i', `${f(F.Di, 0)} N`]] },
  distribution: { text: `Lí thuyết đường nâng thay cánh bằng một xoáy có cường độ Γ thay đổi dọc theo sải; mỗi thay đổi của Γ thải ra một xoáy kéo theo, và cùng nhau chúng tạo ra dòng đẩy xuống. Một Γ dạng elip cho dòng đẩy xuống như nhau ở mọi nơi.`,
    facts: () => [["elip: e", f(M.ell.e, 4)], ["chữ nhật: e", f(M.rect.e, 4)], ["chữ nhật: dòng đẩy xuống ở đầu cánh / ở giữa", f(M.rect.w(M.RECT.b / 2 * 0.98) / M.rect.w(0), 2)], ["cùng sải, cùng diện tích", `${M.RECT.b} m, ${f(M.rect.S, 0)} m²`]] },
  aspect: { text: `Cả hai đường cong đều là parabol, C_L²/(π e AR); đường của cánh dài dốc chỉ bằng khoảng một phần tư. Máy bay hạng nhẹ bay ở C_L ≈ ${f(F.CL, 2)}; bay chậm lại hoặc vào cua thì C_L, và cùng với nó là lực cản cảm ứng, tăng rất nhanh.`,
    facts: s => { const CL = M.arCL(s.c); return [['C_L', f(CL, 3)], [`C_D,i, AR ${f(M.rect.AR, 2)}`, f(M.cdi(CL, M.rect.e, M.rect.AR), 5)], [`C_D,i, AR ${f(M.glider.AR, 0)}`, f(M.cdi(CL, M.glider.e, M.glider.AR), 5)]]; } },
  slope: { text: `Mỗi đường là C_L của một cánh hình chữ nhật theo góc của nó, từ lí thuyết đường nâng. Chấm đỏ chạy trên đường AR 6.25; đường xám là chính biên dạng cánh.`,
    facts: s => { const a = M.slopeA(s.c), ll = M.SLOPES.find(x => x.AR === 6.25).ll; return [["α − α_L0", `${f(a / M.DEG, 1)}°`], ["C_L của cánh (AR 6.25)", f(ll * a, 3)], ["c_l của biên dạng", f(M.A0 * a, 3)]]; } },
};
