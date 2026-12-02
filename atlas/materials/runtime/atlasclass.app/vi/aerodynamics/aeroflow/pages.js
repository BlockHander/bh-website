// Chapter 1, page by page: air in flight. Text on the left page; on the right, the camera, the lit scene and what is
// shown. Fluid basics (pressure, continuity, Bernoulli) are the Fluids book's; this chapter starts where air meets a
// wing. Every number from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');   // 101 325
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const A0 = M.isa(0), A11 = M.isa(11000);

export const PAGES = [
  {
    kicker: "Chương 1", title: "Không khí khi bay", sub: "gió tương đối",
    body: `
      <p class="lede"><b>Khí động lực học</b> là môn nghiên cứu các lực mà không khí tác dụng lên một vật chuyển động trong nó: lực nâng giữ máy bay trên không, lực cản kéo nó lại.</p>
      <p>Chỉ chuyển động <i>tương đối</i> mới quan trọng. Một cánh bay với tốc độ ${M.AIRSPEED} m/s trong không khí lặng chịu đúng các lực như một cánh đứng yên có không khí thổi qua với tốc độ ${M.AIRSPEED} m/s. Vì vậy các nhà khí động lực học ngồi trên cánh và nhìn không khí đi qua: không khí đang tới là <b>gió tương đối</b>, hay <b>dòng tự do</b>, với tốc độ <i>V</i><sub>∞</sub>. Hầm gió là ý tưởng này được dựng bằng thép.</p>
      <p>Các công cụ là những công cụ trong <a href="/atlas/atlas/vi/physics/fluids/">Chất lưu</a>: áp suất, liên tục và phương trình Bernoulli dọc theo một đường dòng. Sách này áp dụng chúng cho cánh, và thêm những gì không khí làm mà nước hầu như không làm: khối lượng riêng của nó thay đổi theo độ cao, và gần tốc độ âm thanh nó bị nén lại.</p>
      <p>Một mặt cắt cánh được vẽ cùng <b>dây cung</b>, từ mũi đến đuôi; góc giữa dây cung và gió tương đối là <b>góc tấn</b> α, ở đây là ${f(M.WIND.alpha * 180 / Math.PI, 0)}°.</p>
      <p class="hintline">Mỗi chấm xanh là một phần tử không khí, chuyển động dọc theo đúng một đường dòng của dòng chảy. Nhấp vào mặt cắt để xem nó là gì.</p>`,
    cam: { target: at('wind', 0, 1.6), az: 0, el: 6, dist: 21 }, lit: 'wing', scene: 'wind', look: {},
    fig: "Một mặt cắt cánh trong gió",
  },
  {
    kicker: '1.1', title: "Khí quyển chuẩn ", sub: "càng lên cao càng loãng và lạnh",
    body: `
      <p class="lede">Các lực lên máy bay tỉ lệ với khối lượng riêng của không khí nó bay trong, và khối lượng riêng đó giảm hơn một nửa khi lên độ cao hành trình. Các kĩ sư thiết kế theo một mức trung bình đã thống nhất: <b>khí quyển chuẩn</b> (Khí quyển chuẩn Hoa Kỳ, 1976).</p>
      <p>Không khí là khí lí tưởng, và mỗi lớp đỡ trọng lượng của không khí phía trên nó:</p>
      <div class="eq">${tex(String.raw`p = \rho R T, \qquad \frac{dp}{dh} = -\rho g`)}</div>
      <p>với <i>R</i> = ${f(M.R_AIR, 1)} J/(kg·K) cho không khí. Trong <b>tầng đối lưu</b>, nhiệt độ giảm ${f(M.LAPSE * 1000, 1)} K mỗi km cho đến đỉnh tầng đối lưu ở ${M.TROPO / 1000} km; phía trên đó, đến 20 km, nó giữ ở ${f(M.T11, 2)} K.</p>
      <table class="data">
        <tr><th><i>h</i></th><th><i>T</i></th><th><i>p</i></th><th>ρ</th></tr>
        ${M.ALTS.map(h => { const a = M.isa(h); return `<tr><td>${h / 1000} km</td><td>${f(a.T, 2)} K</td><td>${g(a.p)} Pa</td><td>${f(a.rho, 4)} kg/m³</td></tr>`; }).join('')}
      </table>
      <p>Khối lượng riêng giảm một nửa ở khoảng ${f(M.RHO_HALF / 1000, 1)} km. Ở 11 km, cánh của một máy bay chở khách gặp không khí chỉ đặc bằng ${f(A11.rho / A0.rho * 100, 0)}% so với ở đường băng, nên nó phải bay nhanh hơn để có cùng lực nâng.</p>
      <p class="hintline">Bên trái: nhiệt độ. Bên phải: khối lượng riêng (xanh) và áp suất (xám), tính theo phần của giá trị ở mực nước biển.</p>`,
    cam: { target: at('isa', 0, 2.6), az: -8, el: 6, dist: 32 }, lit: 'isa', scene: 'isa', look: {},
    fig: "Khí quyển chuẩn đến 20 km",
  },
  {
    kicker: '1.2', title: "Áp suất động", sub: "điều mà ống Pitot đo",
    body: `
      <p class="lede">Làm không khí dừng lại thì áp suất của nó tăng thêm ½ρ<i>V</i>². Đại lượng đó có tên là <b>áp suất động</b>, và hầu như mọi lực khí động đều được viết bằng một hệ số nhân với nó:</p>
      <div class="eq">${tex(String.raw`q_\infty = \tfrac12 \rho_\infty V_\infty^2, \qquad p_0 = p + q`)}</div>
      <p>Một <b>ống Pitot–tĩnh</b> đọc trực tiếp nó. Lỗ ở mũi ống hướng vào gió: không khí ở đó bị dừng lại (<b>điểm dừng</b>) và lỗ chịu <b>áp suất toàn phần</b> <i>p</i><sub>0</sub>. Các lỗ ở bên hông chịu <b>áp suất tĩnh</b> <i>p</i> của dòng chưa bị nhiễu. Hiệu của chúng là <i>q</i>, nên (ở tốc độ thấp)</p>
      <div class="eq">${tex(String.raw`V = \sqrt{\frac{2(p_0 - p)}{\rho}}`)}</div>
      <p>Ở mực nước biển, ${M.PITOT.vMin} m/s cho <i>q</i> = ${g(M.qAt(M.PITOT.vMin))} Pa (${f(M.dhWater(M.qAt(M.PITOT.vMin)) * 100, 1)} cm nước); ${M.PITOT.vMax} m/s cho ${g(M.qAt(M.PITOT.vMax))} Pa (${f(M.dhWater(M.qAt(M.PITOT.vMax)) * 100, 1)} cm). Tốc độ gấp bốn lần, áp suất gấp mười sáu lần.</p>
      <p>Đồng hồ tốc độ bay đổi <i>q</i> thành tốc độ bằng khối lượng riêng ở mực nước biển. Ở trên cao nó đọc thấp: tốc độ chỉ thị ${M.EAS} m/s ở 10 km là tốc độ thật ${f(M.tasFor(M.EAS, 10000), 0)} m/s. Nhưng cánh cảm nhận <i>q</i>, nên phi công bay theo nó.</p>
      <p class="hintline">Nhánh áp suất toàn phần bị đẩy xuống, nhánh tĩnh dâng lên. Nhấp vào ống để xem các số đọc.</p>`,
    cam: { target: at('pitot', -0.3, 1.25), az: -10, el: 10, dist: 12.5 }, lit: 'pitot', scene: 'pitot', look: {},
    fig: "Một ống Pitot–tĩnh và áp kế của nó",
  },
  {
    kicker: '1.3', title: "Số Mach", sub: "tốc độ so với tốc độ âm thanh",
    body: `
      <p class="lede">Không khí có thể bị nén, và một dòng nén nó nhiều hay ít tùy vào tốc độ của dòng so với tốc độ mà tin tức về áp suất lan truyền: <b>tốc độ âm thanh</b>,</p>
      <div class="eq">${tex(String.raw`a = \sqrt{\gamma R T}, \qquad M = \frac{V}{a}`)}</div>
      <p>với γ = ${M.GAMMA} cho không khí. Nó chỉ phụ thuộc vào nhiệt độ: ${f(A0.a, 1)} m/s ở mực nước biển, ${f(A11.a, 1)} m/s trong không khí lạnh trên 11 km.</p>
      <p>Vì vậy cùng một tốc độ là <b>số Mach</b> cao hơn khi ở trên cao. Một máy bay phản lực giữ ${M.MACH.V} m/s đi từ <i>M</i> = ${f(M.machAt(M.MACH.V, 0), 3)} ở đường băng lên <i>M</i> = ${f(M.machAt(M.MACH.V, 11000), 3)} phía trên đỉnh tầng đối lưu.</p>
      <table class="data">
        <tr><th>chế độ</th><th><i>M</i></th></tr>
        <tr><td>gần như không nén được</td><td>dưới 0.3</td></tr>
        <tr><td>dưới âm</td><td>0.3 đến khoảng 0.8</td></tr>
        <tr><td>xuyên âm</td><td>khoảng 0.8 đến 1.2</td></tr>
        <tr><td>siêu âm</td><td>1.2 đến 5</td></tr>
        <tr><td>vượt siêu âm</td><td>trên khoảng 5</td></tr>
      </table>
      <p>Chương 5 bàn về điều xảy ra khi vượt quá <i>M</i> = 1.</p>`,
    cam: { target: at('mach', 0.9, 2.3), az: -6, el: 5, dist: 19 }, lit: 'mach', scene: 'mach', look: {},
    fig: "Tốc độ âm thanh giảm theo độ cao",
  },
  {
    kicker: '1.4', title: "số Reynolds", sub: "vì sao mô hình không phải là máy bay thu nhỏ",
    body: `
      <p class="lede">Không khí cũng hơi dính. Mức độ quan trọng của độ dính được đo bằng <b>số Reynolds</b>, tỉ số giữa quán tính của không khí và các lực nhớt của nó:</p>
      <div class="eq">${tex(String.raw`Re = \frac{\rho V L}{\mu}`)}</div>
      <p>Với một cánh, <i>L</i> là dây cung. Ở mực nước biển, độ nhớt là μ = ${f(M.MU0 * 1e5, 3)} × 10⁻⁵ Pa·s, nên dây cung ${M.RE.chord} m ở ${M.RE.V} m/s có <i>Re</i> = ${f(M.RE_FULL / 1e6, 2)} triệu. Hai dòng có cùng hình dạng, cùng <i>Re</i> và cùng <i>M</i> là cùng một dòng, chỉ khác tỉ lệ: đó là điều làm hầm gió hoạt động được.</p>
      <p>Vướng mắc: một mô hình tỉ lệ 1:10 ở cùng tốc độ có <i>Re</i> = ${f(M.RE_MODEL / 1e6, 3)} triệu, nhỏ hơn mười lần, và lớp không khí mỏng trên bề mặt nó cư xử khác (Chương 3). Muốn khớp <i>Re</i> bằng tốc độ thì cần ${M.V_MATCH} m/s, Mach ${f(M.M_MATCH, 2)}: sai số Mach. Lối ra là không khí đặc hơn: ở ${M.P_MATCH} atm (cùng nhiệt độ) ρ lớn gấp ${M.P_MATCH} lần và <i>Re</i> khớp. Các hầm nghiên cứu lớn nén không khí hoặc làm lạnh nó để tăng khối lượng riêng.</p>
      <p class="hintline">Không khí của mô hình (bên phải) chạy nhanh gấp mười lần quanh một vật nhỏ hơn mười lần: cùng hình mẫu, nhưng không cùng dòng nhớt.</p>`,
    cam: { target: at('re', 0.6, 1.5), az: -12, el: 8, dist: 18 }, lit: 're', scene: 're', look: {},
    fig: "Một cánh và mô hình tỉ lệ 1:10 của nó",
  },
];

export const PLATES = {
  wing: { text: `Mặt cắt là một biên dạng cánh Joukowski, một hình có dòng lí tưởng viết được chính xác; không khí của nó được vẽ từ nghiệm chính xác đó. Ở xa phía trước, không khí chuyển động với <i>V</i><sub>∞</sub> theo đường thẳng; gần mặt cắt, các đường dòng uốn và dồn lại. Các lực đến từ chỗ áp suất thay đổi.`,
    facts: () => [["tốc độ dòng tự do", `${M.AIRSPEED} m/s`], ["góc tấn", `${f(M.WIND.alpha * 180 / Math.PI, 0)}°`], ['frame', "của cánh: không khí chuyển động, cánh đứng yên"]] },
  isa: { text: `Nhiệt độ giảm tuyến tính trong tầng đối lưu và giữ ổn định phía trên 11 km. Áp suất giảm vì mỗi lớp chịu trọng lượng của không khí phía trên; khối lượng riêng suy ra từ <i>p</i> = ρ<i>RT</i>.`,
    facts: s => { const a = M.isa(M.climbH(s.c)); return [['altitude', `${f(a.h / 1000, 2)} km`], ['T', `${f(a.T, 2)} K`], ['p', `${g(a.p)} Pa `], ['ρ', `${f(a.rho, 4)} kg/m³ = ${f(a.rho / M.SL.rho * 100, 1)}% của mực nước biển`]]; } },
  pitot: { text: `Lỗ ở mũi thấy không khí bị dừng lại: áp suất toàn phần. Các lỗ bên hông thấy áp suất của chính dòng. Áp kế giữa chúng giữ một cột nước có trọng lượng cân bằng hiệu đó, ½ρ<i>V</i>².`,
    facts: s => { const v = M.pitotV(s.c), qq = M.qAt(v); return [["tốc độ bay V", `${f(v, 1)} m/s`], ["q = ½ρV²", `${g(qq)} Pa `], ["cột nước Δh = q/(ρ_w g)", `${f(M.dhWater(qq) * 100, 2)} cm`], ["quay lại tốc độ √(2q/ρ)", `${f(M.vFromQ(qq), 1)} m/s`]]; } },
  mach: { text: `Tốc độ âm thanh đi theo nhiệt độ: nó giảm theo nhiệt độ trong tầng đối lưu và giữ nguyên phía trên. Tốc độ của máy bay phản lực cố định, nên số Mach của nó tăng lên.`,
    facts: s => { const h = M.machH(s.c), a = M.isa(h); return [['altitude', `${f(h / 1000, 2)} km`], ['T', `${f(a.T, 2)} K`], ["a = √(γRT)", `${f(a.a, 1)} m/s`], ["M = V/a", f(M.MACH.V / a.a, 3)]]; } },
  re: { text: `Cùng hình dạng, cùng không khí, cùng tốc độ; chỉ khác kích thước, nên <i>Re</i> khác nhau mười lần. Để dòng của mô hình thật sự là dòng của cánh, hãy tăng ρ (hoặc giảm μ) mười lần, chứ không tăng tốc độ, vì như vậy sẽ đổi số Mach.`,
    facts: () => [["kích thước thật: ρVc/μ", `${f(M.RE_FULL / 1e6, 2)} × 10⁶`], ["mô hình: ρVc/μ", `${f(M.RE_MODEL / 1e6, 3)} × 10⁶`], ["tốc độ để khớp", `${M.V_MATCH} m/s (M ${f(M.M_MATCH, 2)})`], ["khối lượng riêng để khớp", `${M.P_MATCH} × mực nước biển`]] },
};
