// Chapter 3, page by page: drag. Pressure drag and skin friction; the boundary layer; laminar and turbulent friction;
// separation; streamlining; the drag crisis. Every number from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const e = (x, n = 2) => { const p = Math.floor(Math.log10(x)); return `${(x / 10 ** p).toFixed(n)} × 10<sup>${p}</sup>`; };
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const P = M.PLATE;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Lực cản", sub: "lực cản áp suất và ma sát bề mặt",
    body: `
      <p class="lede">Dòng lí tưởng, không có độ nhớt, hoàn toàn không tạo lực cản lên vật. Không khí thật hơi dính, và độ dính đó tạo ra lực cản theo hai cách.</p>
      <p><b>Ma sát bề mặt</b>: không khí cọ xát dọc theo bề mặt. <b>Lực cản áp suất</b> (hay lực cản hình dạng): dòng tách khỏi vật ở phía sau, để lại vệt xoáy nơi áp suất vẫn thấp, nên lực đẩy ở phía trước không được cân bằng bởi lực đẩy ở phía sau.</p>
      <p>Cùng một tấm vuông cạnh 1 m trong gió ${P.V} m/s ở mực nước biển (<i>q</i> = ${f(P.q, 1)} Pa):</p>
      <table class="data">
        <tr><th></th><th>chủ yếu</th><th>lực cản</th></tr>
        <tr><td>vuông góc</td><td>áp suất, <i>C<sub>D</sub></i> ≈ ${P.CD_NORMAL}</td><td>${f(P.Dn, 1)} N</td></tr>
        <tr><td>song song</td><td>ma sát, cả hai mặt</td><td>${f(P.Df, 3)} N</td></tr>
      </table>
      <p>Khi đặt song song thì nhỏ hơn khoảng ${Math.round(P.ratio / 10) * 10} lần. Lực cản được viết giống lực nâng, một hệ số nhân với áp suất động và một diện tích:</p>
      <div class="eq">${tex(String.raw`D = q_\infty S\, C_D`)}</div>
      <p class="hintline">Mũi tên lực cản: khi vuông góc, 8 cm cho mỗi niutơn; khi song song, dài gấp mười lần thế mới nhìn thấy được.</p>`,
    cam: { target: at('kinds', 0.4, 1.5), az: -18, el: 12, dist: 16 }, lit: 'kinds', scene: 'kinds', look: {},
    fig: "Cùng một tấm phẳng, đặt vuông góc và song song",
  },
  {
    kicker: '3.1', title: "Lớp biên", sub: "nơi độ nhớt tác dụng",
    body: `
      <p class="lede">Không khí chạm vào bề mặt thì dính vào nó: tốc độ ở đó bằng không (<b>điều kiện không trượt</b>). Ra xa một chút, nó chuyển động với tốc độ dòng tự do. Lớp mỏng ở giữa, nơi tốc độ tăng từ không, là <b>lớp biên</b>, và gần như toàn bộ ma sát xảy ra trong đó.</p>
      <p>Trên một tấm phẳng, nó bắt đầu từ không ở mép trước và dày dần về phía hạ lưu. Khi chảy tầng, bề dày của nó (đến 99% tốc độ dòng) theo Blasius là</p>
      <div class="eq">${tex(String.raw`\delta \approx \frac{5.0\,x}{\sqrt{Re_x}}, \qquad Re_x = \frac{\rho V x}{\mu}`)}</div>
      <p>nên nó tăng theo √<i>x</i>. Dọc theo tấm dài 1 m ở ${P.V} m/s, nó chỉ đạt ${f(M.deltaLam(1) * 1000, 1)} mm ở mép sau (<i>Re</i> = ${e(P.Re)}). Hình vẽ nó dày gấp 40 lần.</p>
      <p>Bên ngoài lớp biên, dòng gần như lí tưởng, đó là lí do lí thuyết không nhớt của chương trước tính đúng lực nâng. Bên trong, ứng suất trượt thành τ<sub><i>w</i></sub> = μ(∂<i>u</i>/∂<i>y</i>) tại thành chính là ma sát bề mặt.</p>
      <p class="hintline">Mũi tên xanh: tốc độ ở mỗi độ cao. Đầu dò đỏ trượt dọc theo và đo δ.</p>`,
    cam: { target: at('layer', 0, 1.0), az: -10, el: 8, dist: 13.5 }, lit: 'layer', scene: 'layer', look: {},
    fig: "Lớp biên dọc theo một tấm phẳng",
  },
  {
    kicker: '3.2', title: "Chảy tầng và chảy rối", sub: "các lớp mượt, rồi xoáy",
    body: `
      <p class="lede">Gần mép trước, lớp biên là <b>chảy tầng</b>: các lớp không khí mượt trượt qua nhau. Xa hơn, các nhiễu động nhỏ lớn dần và nó trở thành <b>chảy rối</b>, đầy các xoáy. Trên tấm nhẵn, sự chuyển đổi, gọi là <b>sự chuyển tiếp</b>, xảy ra ở khoảng <i>Re<sub>x</sub></i> = ${e(M.RE_CRIT, 0)}; độ nhám hoặc dòng bị nhiễu làm nó đến sớm hơn.</p>
      <p>Lớp chảy rối dày hơn, và các xoáy của nó mang không khí nhanh xuống sát thành, nên biên dạng của nó đầy hơn ở đó và nó cọ xát mạnh hơn. Hệ số ma sát trên cả tấm dài <i>L</i>:</p>
      <div class="eq">${tex(String.raw`C_f = \frac{1.328}{\sqrt{Re_L}}\ \ \text{laminar}, \qquad C_f \approx \frac{0.074}{Re_L^{1/5}}\ \ \text{turbulent}`)}</div>
      <p>Tại <i>Re<sub>L</sub></i> = 10⁶: ${f(M.cfLam(1e6) * 1000, 2)} × 10⁻³ khi chảy tầng so với ${f(M.cfTurb(1e6) * 1000, 2)} × 10⁻³ khi chảy rối, gấp ${f(M.cfTurb(1e6) / M.cfLam(1e6), 1)} lần. Một tấm nhẵn thật chảy tầng đến điểm chuyển tiếp và chảy rối sau đó (chấm đỏ).</p>`,
    cam: { target: at('cf', 0.8, 2.0), az: -6, el: 5, dist: 21 }, lit: 'cf', scene: 'cf', look: {},
    fig: "Ma sát theo số Reynolds",
  },
  {
    kicker: '3.3', title: "Sự tách dòng", sub: "khi dòng tách khỏi bề mặt",
    body: `
      <p class="lede">Vòng ra phía sau một vật, áp suất tăng trở lại: một <b>gradien áp suất nghịch</b>. Dòng tự do đủ động lượng để vượt lên; không khí chậm sâu trong lớp biên thì không. Nó dừng lại, đổi chiều, và dòng <b>tách</b> khỏi bề mặt, để lại một vệt xoáy rộng và cuộn trào.</p>
      <p>Trong dòng lí tưởng (bên trái), áp suất quanh một hình trụ là <i>C<sub>p</sub></i> = 1 − 4 sin²θ, giống nhau ở phía trước và phía sau, nên các lực đẩy triệt tiêu: <i>c<sub>d</sub></i> = 0.</p>
      <p>Trong dòng thật ở số Reynolds thông thường (bên phải), lớp biên tách ở gần θ = ${f(M.CYL.sep / Math.PI * 180, 0)}° và toàn bộ nửa sau nằm trong vệt xoáy ở <i>C<sub>p</sub></i> ≈ ${f(M.CYL.cpBase, 1)}. Phía trước vẫn đẩy còn phía sau giờ kéo. Tích phân áp suất đơn giản hóa này cho <i>c<sub>d</sub></i> = ${f(M.CD_REAL, 2)}, gần với giá trị đo ≈ ${M.CD_CYL_MEASURED} của các hình trụ dài:</p>
      <div class="eq">${tex(String.raw`c_d = \tfrac12 \oint C_p \cos\theta\, d\theta`)}</div>
      <p>Sự tách dòng cũng là điều làm cánh bị thất tốc: vượt quá góc thất tốc, lớp biên rời khỏi mặt trên.</p>`,
    cam: { target: at('separation', 0.6, 1.8), az: -4, el: 8, dist: 21 }, lit: 'separation', scene: 'separation', look: {},
    fig: "Dòng lí tưởng và dòng bị tách quanh một hình trụ",
  },
  {
    kicker: '3.4', title: "Dạng khí động", sub: "để áp suất phục hồi",
    body: `
      <p class="lede">Cách chữa lực cản áp suất là một cái đuôi dài, thon dần. Khi đó áp suất tăng đủ chậm để lớp biên vẫn bám vào gần đến cuối, và phía sau được đẩy về phía trước gần mạnh như phía trước bị đẩy lùi.</p>
      <p>Đổi lại là diện tích bề mặt lớn hơn, nên ma sát lớn hơn; nhưng ma sát nhỏ hơn nhiều. Một thanh dạng khí động tốt có lực cản gần bằng một sợi dây tròn dày khoảng một phần mười của nó, đó là lí do các thanh và dây trên máy bay thời đầu được bọc dạng khí động, và là lí do các biên dạng cánh có hình như vậy.</p>
      <p>Với một mặt cắt cánh, cả hai loại được gộp lại thành <b>lực cản biên dạng</b>, <i>c<sub>d</sub></i>: ma sát cộng với lực cản áp suất do tách dòng. Lực nâng còn kéo thêm một loại nữa trên một cánh thật, hữu hạn (Chương 4).</p>`,
    cam: { target: at('streamline', 0.4, 1.6), az: -6, el: 8, dist: 16 }, lit: 'streamline', scene: 'streamline', look: {},
    fig: "Một thanh dạng khí động và một sợi dây, lực cản gần bằng nhau",
  },
  {
    kicker: '3.5', title: "Khủng hoảng lực cản", sub: "vì sao quả bóng golf có các lõm nhỏ",
    body: `
      <p class="lede">Hệ số lực cản của một quả cầu nhẵn ở gần ${f(M.cdSmooth(1e5), 2)} trên một khoảng rộng số Reynolds, rồi, ở khoảng <i>Re</i> = 3 × 10⁵, giảm xuống còn khoảng một phần tư. Đây là <b>khủng hoảng lực cản</b>.</p>
      <p>Dưới ngưỡng đó, lớp biên chảy tầng tách sớm, trước chỗ rộng nhất của quả cầu, để lại một vệt xoáy rộng. Trên ngưỡng đó, lớp biên trở thành chảy rối trước. Các xoáy của lớp chảy rối liên tục đưa động lượng đến thành, nên nó bám vào bề mặt quá chỗ rộng nhất; vệt xoáy hẹp lại và lực cản áp suất giảm, dù ma sát tăng.</p>
      <p>Các lõm nhỏ kích lớp biên chuyển sang chảy rối sớm. Một quả bóng golf (${f(M.GOLF.d * 1000, 1)} mm) được đánh ở ${M.GOLF.V} m/s có <i>Re</i> = ${e(M.GOLF.Re)}, dưới ngưỡng khủng hoảng của quả cầu nhẵn nhưng trên ngưỡng của quả bóng có lõm, nên các lõm làm lực cản giảm gần một nửa và bóng bay xa hơn nhiều.</p>
      <p class="hintline">Các đường cong là phác họa xu hướng đo được, không phải số liệu. Vệt xoáy màu xám hẹp lại sau khủng hoảng.</p>`,
    cam: { target: at('crisis', -0.4, 2.0), az: -6, el: 5, dist: 20 }, lit: 'crisis', scene: 'crisis', look: {},
    fig: "Lực cản của một quả cầu theo số Reynolds",
  },
];

export const PLATES = {
  kinds: { text: `Khi vuông góc, không khí dồn lại ở phía trước (áp suất cao) và cuộn thành vệt xoáy ở phía sau (áp suất thấp). Khi song song, nó chỉ cọ xát dọc hai mặt. Cùng một tấm, cùng một luồng gió, lực cản chênh nhau hàng trăm lần.`,
    facts: () => [["q ở 5 m/s", `${f(P.q, 2)} Pa `], ["vuông góc: C_D q S", `${P.CD_NORMAL} × ${f(P.q, 2)} × 1 = ${f(P.Dn, 1)} N`], ["song song: 2 C_f q S", `2 × ${f(M.cfLam(P.Re), 5)} × ${f(P.q, 2)} = ${f(P.Df, 3)} N`], ['Re_L', e(P.Re)]] },
  layer: { text: `Mỗi nhóm mũi tên là biên dạng vận tốc tại một vị trí: bằng không ở thành, đủ 5 m/s ở mép đỏ. Lớp biên dày dần khi đi tới vì lực cản của thành lan ra qua ngày càng nhiều không khí.`,
    facts: s => { const x = M.probeX(s.c); return [["đầu dò tại x", `${f(x, 2)} m`], ['Re_x', e(M.reOf(M.PLATE.V, x))], ["δ = 5.0x/√Re_x", `${f(M.deltaLam(x) * 1000, 2)} mm`], ["ứng suất trượt ở thành τ_w", `${f(M.tauW(x), 4)} Pa `]]; } },
  cf: { text: `Đường cong xanh là tấm chảy tầng, đường màu mực là tấm chảy rối ngay từ mép trước. Một tấm nhẵn thật bắt đầu chảy tầng; sau chuyển tiếp nó nằm ngay dưới đường chảy rối, thấp hơn 1700/Re.`,
    facts: s => { const Re = M.cfRe(s.c); return [['Re_L', e(Re)], ["C_f chảy tầng", `${f(M.cfLam(Re) * 1000, 3)} × 10⁻³`], ["C_f chảy rối", `${f(M.cfTurb(Re) * 1000, 3)} × 10⁻³`], ["một tấm nhẵn", `${f(M.cfPlate(Re) * 1000, 3)} × 10⁻³`]]; } },
  separation: { text: `Các mũi tên chỉ C_p quanh mỗi hình trụ, màu đỏ nơi có hút. Bên trái, hình mẫu đối xứng gương trước và sau: không có lực cản. Bên phải, nửa sau nằm trong vệt xoáy với lực hút gần như đều, và hình trụ bị kéo về phía hạ lưu.`,
    facts: () => [["c_d lí tưởng", f(Math.abs(M.CD_IDEAL), 3)], ["góc tách dòng", `${f(M.CYL.sep / Math.PI * 180, 0)}°`], ["áp suất đáy C_p", f(M.CYL.cpBase, 1)], ["c_d đơn giản hóa", f(M.CD_REAL, 2)], ["đo được, hình trụ dài", `≈ ${M.CD_CYL_MEASURED}`]] },
  streamline: { text: `Không khí của thanh dạng khí động rời đuôi một cách êm và gần như không bị nhiễu; sợi dây, tuy nhỏ, để lại vệt xoáy rộng bằng chính nó. Các mũi tên đỏ bằng nhau: lực cản gần như nhau.`,
    facts: () => [['strut', "bám gần đến đuôi; chủ yếu là ma sát"], ['wire', "tách dòng; chủ yếu là lực cản áp suất"], ["tỉ số bề dày để lực cản bằng nhau", `khoảng ${M.STRUT.ratio} : 1`]] },
  crisis: { text: `Mũi tên lực cản và vệt xoáy đi theo đường cong của quả cầu nhẵn. Sau khủng hoảng, lớp chảy rối bám quanh phía sau, vệt xoáy thu nhỏ, và lực cản giảm khoảng ba phần tư.`,
    facts: s => { const Re = M.crisisRe(s.c); return [["Re ", e(Re)], ["C_D nhẵn (phác họa)", f(M.cdSmooth(Re), 2)], ["C_D có lõm (phác họa)", f(M.cdDimpled(Re), 2)], ["Re cú đánh golf", e(M.GOLF.Re)]]; } },
};
