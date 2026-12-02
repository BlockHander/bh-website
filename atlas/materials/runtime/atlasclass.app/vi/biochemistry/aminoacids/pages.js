// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, LIVE } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const G = M.GLY;
// worked examples: histidine and aspartate side chains at the pH of blood
const His = M.AMINO.find(a => a[0] === 'His'), Asp = M.AMINO.find(a => a[0] === 'Asp');
const hisRatio = 10 ** (M.PH_CELL - His[3]), hisProt = 100 / (1 + hisRatio);
const aspRatio = 10 ** (M.PH_CELL - Asp[3]);
const mass300 = 300 * M.RESIDUE / 1000;
const levY = 10 ** (M.levYears - Math.floor(M.levYears));
const byClass = k => M.AMINO.filter(a => a[2] === k);
const sci = (m, e) => `${m.toFixed(1)} × 10<sup>${e}</sup>`;

export const PAGES = [
  {
    kicker: "Chương 1", title: "Amino acid và protein", sub: "20 khối xây dựng, một hình dạng cuộn gấp",
    body: `
      <p class="lede">Mọi protein ở mọi sinh vật đều là một chuỗi được xây từ cùng ${M.STANDARD} amino acid. Thứ tự của các amino acid quyết định chuỗi cuộn gấp ra sao, và hình dạng cuộn gấp quyết định protein làm gì.</p>
      <p>Hình vẽ là alanine, amino acid đơn giản thứ hai, bên cạnh ảnh qua gương của nó. Cả hai đều có một <b>carbon α</b> ở giữa mang bốn nhóm khác nhau: một nhóm amino (nitrogen xanh lam), một nhóm carboxyl (các oxygen đỏ), một hydrogen, và một chuỗi bên, tức <b>nhóm R</b> (carbon đỏ). Nhóm R là phần duy nhất khác nhau giữa các amino acid.</p>
      <p>Chương này đi từ một amino acid đơn lẻ đến protein đã cuộn gấp: amino acid nhận và mất proton như thế nào, 20 chuỗi bên có đặc điểm gì, liên kết peptide nối chúng thành một khung chính cứng ra sao, và khung chính đó cuộn thành xoắn và tấm rồi gấp thành hình dạng hoạt động như thế nào.</p>
      <p>Chương này giả định bạn đã biết hóa học đại cương: acid và base, liên kết cộng hóa trị và không cộng hóa trị, và năng lượng tự do.</p>`,
    cam: { target: [ST.aa, 0, 0], az: 0, el: 8, dist: 36 }, lit: null, look: {}, scene: 'aa',
    fig: "Alanine và ảnh qua gương của nó",
  },
  {
    kicker: '1.1', title: "Amino acid", sub: "một carbon α với bốn nhóm khác nhau",
    body: `
      <p class="lede">Một α-amino acid có một nhóm amino và một nhóm carboxyl trên cùng một carbon, là carbon α, cùng với một hydrogen và một nhóm R.</p>
      <p>Với bốn nhóm khác nhau xung quanh, carbon α là một <b>tâm bất đối</b>: phân tử và ảnh qua gương của nó không thể chồng khít lên nhau, giống như bàn tay trái không thể chồng lên bàn tay phải. Hai dạng này là các <b>đồng phân đối quang</b>, gọi là <b>L</b> và <b>D</b>. Chỉ glycine, có nhóm R là một hydrogen thứ hai, là không có tâm bất đối.</p>
      <p>Các amino acid trong protein đều là dạng <b>L</b>. Ribosome và các enzyme gắn amino acid vào tRNA chỉ nhận ra các dạng L. D-amino acid có xuất hiện trong tự nhiên, ở thành tế bào vi khuẩn và một số kháng sinh peptide, nhưng chúng được đưa vào đó bởi các enzyme khác.</p>
      <p>Trong nước ở gần pH 7, không đầu nào là trung hòa. Nhóm carboxyl đã nhường proton (–COO<sup>−</sup>) và nhóm amino đã nhận một proton (–NH<sub>3</sub><sup>+</sup>). Một phân tử có cả hai điện tích và không có điện tích tổng là một <b>ion lưỡng cực</b> (zwitterion), như vẽ trong hình.</p>
      <p>Khi nối với nhau trong một protein, các amino acid được gọi là <b>gốc amino acid</b> (residue): phần còn lại sau khi một phân tử nước bị loại để nối mỗi gốc với gốc kế tiếp. Một gốc nặng trung bình ${M.RESIDUE} dalton, nên một protein gồm 300 gốc có khối lượng khoảng 300 × ${M.RESIDUE} = ${mass300} kDa.</p>`,
    cam: { target: [ST.aa, 0, 0], az: 0, el: 10, dist: 32 }, lit: 'lAla', look: {}, scene: 'aa',
    fig: "L và D: ảnh qua gương của nhau",
  },
  {
    kicker: '1.2', title: "Amino acid như acid và base", sub: "pKa, chuẩn độ và điểm đẳng điện",
    body: `
      <p class="lede">Một amino acid mang ít nhất hai nhóm có thể nhường proton. Nhóm nào đã nhường phụ thuộc vào pH, và điều đó quyết định điện tích của phân tử.</p>
      <p><b>Phương trình Henderson–Hasselbalch</b> liên hệ pH với tỉ lệ giữa hai dạng của một nhóm:</p>
      <div class="eq">${tex(String.raw`\mathrm{pH} = \mathrm{p}K_a + \log\frac{[\mathrm{A^-}]}{[\mathrm{HA}]}`)}</div>
      <p>Khi pH = p<i>K</i><sub>a</sub>, hai dạng bằng nhau. Mỗi đơn vị pH trên p<i>K</i><sub>a</sub> làm tỉ lệ nhân lên mười lần.</p>
      <p>Hình chuẩn độ glycine, bắt đầu từ dạng đã gắn đủ proton, bằng base. Có hai đoạn bằng phẳng, mỗi đoạn ứng với một nhóm. Gần đoạn thứ nhất, p<i>K</i><sub>a1</sub> = ${G.pKa1}, nhóm carboxyl nhường proton; gần đoạn thứ hai, p<i>K</i><sub>a2</sub> = ${G.pKa2}, nhóm amino nhường proton. Mỗi đoạn bằng phẳng là một vùng <b>đệm</b>: base thêm vào làm pH thay đổi rất ít vì nó bị dùng hết để lấy đi proton.</p>
      <p>Ở giữa hai đoạn đó, tại <b>điểm đẳng điện</b>, gần như mọi phân tử đều là ion lưỡng cực, không có điện tích tổng. Với amino acid không có chuỗi bên ion hóa được, pI là trung bình của hai giá trị p<i>K</i><sub>a</sub>:</p>
      <div class="eq">${tex(String.raw`\mathrm{pI} = \tfrac{1}{2}(${G.pKa1} + ${G.pKa2}) = ${M.pI.toFixed(2)}`)}</div>
      <p><b>Ví dụ có lời giải.</b> Chuỗi bên của histidine có p<i>K</i><sub>a</sub> ${His[3].toFixed(2)}. Ở pH ${M.PH_CELL}, [A<sup>−</sup>]/[HA] = 10<sup>${f1(M.PH_CELL - His[3])}</sup> = ${f1(hisRatio)}, nên ${f1(hisProt)}% chuỗi bên histidine mang proton. Vì p<i>K</i><sub>a</sub> của nó gần 7, histidine có thể nhường hoặc nhận proton ở pH của tế bào, đó là lý do nó xuất hiện trong rất nhiều trung tâm hoạt động của enzyme. Chuỗi bên của aspartate (p<i>K</i><sub>a</sub> ${Asp[3]}) bị khử proton với tỉ lệ khoảng ${Math.round(aspRatio).toLocaleString('en-US')} so với 1.</p>`,
    cam: { target: [ST.titr, -0.6, 0], az: 0, el: 4, dist: 44 }, lit: 'curve', look: {}, scene: 'titr',
    fig: "Glycine được chuẩn độ bằng base",
  },
  {
    kicker: '1.3', title: "20 chuỗi bên", sub: "xếp nhóm theo cách chúng tiếp xúc với nước",
    body: `
      <p class="lede">Các nhóm R làm cho 20 amino acid khác nhau. Chúng được xếp theo độ phân cực: mức độ tương tác mạnh với nước.</p>
      <table class="data">
        <tr><th>nhóm</th><th>amino acid</th></tr>
        ${M.CLASSES.map(C => `<tr><td>${C.name}</td><td>${byClass(C.k).map(a => `${a[0]} (${a[1]})`).join(', ')}</td></tr>`).join('')}
      </table>
      <ul>
        <li>Chuỗi bên <b>không phân cực, mạch thẳng</b> là các hydrocarbon. Chúng tụ lại với nhau bên trong protein đã cuộn gấp, tránh xa nước. Glycine nhỏ nhất và linh hoạt nhất; chuỗi bên của proline quay lại nối với nhóm amino của chính nó, tạo thành một chỗ gấp khúc cứng.</li>
        <li>Chuỗi bên <b>thơm</b> mang các vòng. Tyrosine và tryptophan hấp thụ tia cực tím ở 280 nm, đây là cách thường dùng để đo nồng độ protein.</li>
        <li>Chuỗi bên <b>phân cực, không tích điện</b> tạo liên kết hydrogen với nước. Hai cysteine có thể bị oxi hóa để tạo một <b>liên kết disulfide</b> cộng hóa trị, giữ chặt các phần của protein với nhau.</li>
        <li>Chuỗi bên <b>tích điện</b> ion hóa hoàn toàn ở pH 7 (trừ histidine, chỉ một phần): lysine và arginine mang điện dương, aspartate và glutamate mang điện âm. Chúng nằm ở bề mặt và tạo liên kết ion (<b>cầu muối</b>).</li>
      </ul>
      <p>p<i>K</i><sub>a</sub> của các chuỗi bên: ${M.AMINO.filter(a => a[3]).map(a => `${a[0]} ${a[3].toFixed(2)}`).join(', ')}.</p>`,
    cam: { target: [ST.side, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'cls0', look: {}, scene: 'side',
    fig: "20 amino acid, theo nhóm",
  },
  {
    kicker: '1.4', title: "Liên kết peptide", sub: "cứng và phẳng, hai lần quay cho mỗi gốc",
    body: `
      <p class="lede">Một liên kết peptide nối carbon carboxyl của một amino acid với nitrogen amino của amino acid kế tiếp, giải phóng một phân tử nước. Cộng hưởng làm nó cứng.</p>
      <p>Cặp electron tự do của nitrogen được dùng chung với nhóm carbonyl, nên liên kết C–N có một phần là liên kết đôi. Nó dài ${M.BOND.CN} Å: nằm giữa liên kết đơn C–N (${M.BOND.single} Å) và liên kết đôi C=N (${M.BOND.double} Å). Nó không quay được. Sáu nguyên tử quanh nó, cả hai carbon α, C, O, N và H của nó, nằm trong một mặt phẳng, là <b>nhóm peptide</b>, hầu như luôn ở dạng <i>trans</i>, với hai carbon α nằm ở hai phía đối diện.</p>
      <p>Vì vậy khung chính là một chuỗi các tấm phẳng có bản lề tại các carbon α. Mỗi gốc chỉ có hai liên kết quay được: <b>φ</b> (phi), quanh liên kết N–Cα, và <b>ψ</b> (psi), quanh liên kết Cα–C. Hình dạng khung chính của một protein là danh sách các cặp (φ, ψ) của nó.</p>
      <p>Phần lớn các cặp sẽ đẩy các nguyên tử vào nhau. Các cặp được phép được vẽ trên một <b>đồ thị Ramachandran</b>, và chúng tập trung ở hai vùng: xoắn α thuận tay phải, gần (${M.ANGLES.helix[0]}°, ${M.ANGLES.helix[1]}°), và tấm β, gần (${M.ANGLES.sheet[0]}°, ${M.ANGLES.sheet[1]}°). Hình vẽ chuyển động qua lại giữa hai vùng này.</p>`,
    cam: { target: [ST.pep, 0, 0], az: 18, el: 14, dist: 30 }, lit: 'plane1', look: {}, scene: 'pep',
    fig: "Các mặt phẳng peptide xoay quanh φ và ψ",
  },
  {
    kicker: '1.5', title: "Xoắn và tấm", sub: "cấu trúc bậc hai, giữ bằng các liên kết hydrogen của khung chính",
    body: `
      <p class="lede">Cấu trúc bậc hai là một dạng khung chính đều đặn, lặp lại, được giữ với nhau bằng các liên kết hydrogen giữa các nhóm C=O và N–H của chính khung chính.</p>
      <p><b>Xoắn α.</b> Khung chính cuộn thành một vòng xoắn thuận tay phải với ${M.HELIX.perTurn} gốc mỗi vòng. Mỗi gốc tiến lên ${M.HELIX.rise} Å dọc theo trục, nên một vòng là ${M.HELIX.perTurn} × ${M.HELIX.rise} = ${M.pitch.toFixed(1)} Å. C=O của gốc <i>n</i> tạo liên kết hydrogen với N–H của gốc <i>n</i> + ${M.HB_GAP}, vì vậy mọi C=O và N–H của khung chính bên trong xoắn đều tạo liên kết, các liên kết chạy gần song song với trục. Các chuỗi bên hướng ra ngoài.</p>
      <p><b>Tấm β.</b> Khung chính gần như duỗi thẳng hoàn toàn, khoảng ${M.SHEET.rise} Å mỗi gốc, theo hình zích zắc. Hai hoặc nhiều sợi nằm cạnh nhau và tạo liên kết hydrogen ngang qua, <b>song song</b> (các sợi chạy cùng chiều) hoặc <b>đối song song</b> (ngược chiều, như vẽ trong hình). Các chuỗi bên hướng xen kẽ lên trên và xuống dưới tấm.</p>
      <p>Một số gốc ưu tiên dạng này hoặc dạng kia. Proline phá vỡ xoắn (nitrogen của nó không có H để nhường và vòng của nó chặn vòng xoắn); glycine, quá linh hoạt, thường gặp ở các <b>khúc quanh β</b> chặt nối các sợi.</p>
      <p><b>Ví dụ có lời giải.</b> Một xoắn gồm 36 gốc tạo 36 / ${M.HELIX.perTurn} = ${36 / M.HELIX.perTurn} vòng và dài 36 × ${M.HELIX.rise} = ${36 * M.HELIX.rise} Å; cũng 36 gốc đó ở dạng sợi β kéo dài khoảng 36 × ${M.SHEET.rise} = ${36 * M.SHEET.rise} Å.</p>`,
    cam: { target: [ST.helix, 0, 0], az: 0, el: 8, dist: 38 }, lit: 'hbonds', look: {}, scene: 'helix',
    fig: "Xoắn α và tấm β",
  },
  {
    kicker: '1.6', title: "Sự cuộn gấp", sub: "cấu trúc bậc ba và bậc bốn, và vì sao nó bền",
    body: `
      <p class="lede">Một chuỗi cuộn gấp thành cấu trúc bậc ba vì dạng cuộn gấp có năng lượng tự do thấp hơn. Mức chênh lệch nhỏ, và thông tin nằm ở trình tự.</p>
      <p><b>Cấu trúc bậc ba</b> là sự sắp xếp 3D của toàn chuỗi; <b>cấu trúc bậc bốn</b> là cách nhiều chuỗi khớp vào nhau. Cả hai chủ yếu được giữ bằng các tương tác yếu: <b>hiệu ứng kị nước</b> (các chuỗi bên không phân cực bị chôn vào trong, giải phóng nước đang xếp trật tự quanh chúng, làm tăng entropy), liên kết hydrogen, cầu muối, tiếp xúc van der Waals, và ở một số protein còn có liên kết disulfide.</p>
      <p>Sự cuộn gấp đánh đổi entropy của chính chuỗi để lấy các tương tác đó, và hai thứ gần như triệt tiêu nhau. Một protein cuộn gấp điển hình chỉ bền hơn dạng duỗi của nó ${M.FOLD.dGlo}–${M.FOLD.dGhi} kJ/mol, tức năng lượng của vài liên kết hydrogen. Đó là lý do nhiệt, pH cực đoan, chất tẩy rửa hay urea <b>làm biến tính</b> protein dễ dàng như vậy.</p>
      <p><b>Thí nghiệm của Anfinsen.</b> Ribonuclease, bị biến tính bằng urea và các cầu disulfide bị khử, đã cuộn gấp lại thành enzyme hoạt động khi urea được loại bỏ từ từ. Chỉ riêng trình tự đã chứa thông tin về hình dạng cuộn gấp.</p>
      <p><b>Nghịch lý Levinthal.</b> Một chuỗi gồm ${M.LEVINTHAL.n} gốc, mỗi gốc có thể có ${M.LEVINTHAL.states} dạng, có ${M.LEVINTHAL.states}<sup>${M.LEVINTHAL.n}</sup> = 10<sup>${M.levCount}</sup> cấu hình. Thử một cấu hình sau mỗi 10<sup>${Math.log10(M.LEVINTHAL.tryS)}</sup> s sẽ mất khoảng ${sci(levY, Math.floor(M.levYears))} năm. Protein thật cuộn gấp trong vài mili giây đến vài giây, nên sự cuộn gấp không phải là tìm kiếm ngẫu nhiên: chuỗi trượt xuống một <b>phễu cuộn gấp</b>, mỗi trạng thái cuộn gấp một phần lại thấp hơn và gọn hơn trạng thái trước. Nhiều protein được hỗ trợ bởi các <b>chaperone</b>, giúp các chuỗi mới gấp một nửa không bị vón cục.</p>`,
    cam: { target: [ST.fold, 0, 0], az: 0, el: 22, dist: 38 }, lit: 'chain', look: {}, scene: 'fold',
    fig: "Xuống phễu cuộn gấp",
  },
];

export const PLATES = {
  lAla: { text: "L-Alanine, như được tìm thấy trong protein. Carbon α giữ bốn nhóm khác nhau: amino, carboxyl, hydrogen và một nhóm R methyl.", facts: () => [["tâm bất đối", "carbon α"], ["điện tích tổng ở pH 7", "0 (ion lưỡng cực)"]] },
  dAla: { text: "D-Alanine: cùng các nguyên tử, liên kết giống nhau, nhưng bị phản chiếu. Không phép quay nào làm nó chồng khít lên dạng L.", facts: () => [["trong protein", 'never'], ["gặp ở", "thành tế bào vi khuẩn"]] },
  mirror: { text: "Một tấm gương đổi chỗ hai nhóm quanh carbon α. Glycine, có hai hydrogen ở đó, là ảnh qua gương của chính nó.", facts: () => [] },
  curve: { text: "pH theo lượng base đã thêm. Mỗi đoạn phẳng là một vùng đệm: một nhóm đang trao đổi proton của nó.", facts: s => { const e = M.titrE(s.c); return [["OH⁻ đã thêm", `${f2(e)} eq`], ['pH', f2(M.titrPH(e))]]; } },
  pka: { text: "Tại mỗi pKa, một nửa nhóm đó đã mất proton. pI nằm ở giữa hai giá trị.", facts: () => [["pKa₁ (–COOH)", `${G.pKa1}`], ["pKa₂ (–NH₃⁺)", `${G.pKa2}`], ['pI', M.pI.toFixed(2)]] },
  forms: { text: "Tỉ lệ glycine ở mỗi dạng tại pH hiện tại: cation, ion lưỡng cực, anion.", facts: s => { const F = M.glyForms(M.titrPH(M.titrE(s.c))); return [['cation', `${Math.round(F[0] * 100)}%`], ['zwitterion', `${Math.round(F[1] * 100)}%`], ['anion', `${Math.round(F[2] * 100)}%`]]; } },
  ...Object.fromEntries(M.CLASSES.map((C, k) => [`cls${k}`, { text: `Các chuỗi bên ${C.name}.`, facts: () => byClass(C.k).map(a => [`${a[0]} (${a[1]})`, a[3] ? `pKa chuỗi bên ${a[3].toFixed(2)}` : '']) }])),
  plane1: { text: "Một nhóm peptide: sáu nguyên tử trong một mặt phẳng. Liên kết peptide C–N màu đỏ có một phần là liên kết đôi, nên nó không quay được.", facts: () => [['C–N', `${M.BOND.CN} Å`], ["đơn, đôi", `${M.BOND.single}, ${M.BOND.double} Å`]] },
  plane2: { text: "Nhóm peptide kế tiếp. Góc của nó so với nhóm đầu chỉ được quyết định bởi φ và ψ tại carbon α nằm giữa hai nhóm.", facts: () => [['φ', `${Math.round(LIVE.phi)}°`], ['ψ', `${Math.round(LIVE.psi)}°`]] },
  rgroup: { text: "Chuỗi bên của gốc 2, trên carbon α giữa hai mặt phẳng. Các chuỗi bên cồng kềnh loại bỏ nhiều cặp (φ, ψ).", facts: () => [] },
  helix: { text: "Một xoắn α thuận tay phải: khung chính cuộn lại, các chuỗi bên hướng ra ngoài. Cứ mỗi gốc thứ tư được đánh dấu màu đỏ.", facts: () => [["gốc mỗi vòng xoắn", `${M.HELIX.perTurn}`], ["độ tiến mỗi gốc", `${M.HELIX.rise} Å`], ['pitch', `${M.pitch.toFixed(1)} Å`]] },
  hbonds: { text: "Liên kết hydrogen của khung chính: trong xoắn từ gốc n đến n + 4; trong tấm thì chạy thẳng ngang giữa các sợi.", facts: () => [["xoắn, C=O của n đến N–H của", `n + ${M.HB_GAP}`]] },
  sheet: { text: "Hai sợi duỗi thẳng chạy ngược chiều nhau, nối với nhau bằng liên kết hydrogen ngang qua.", facts: () => [["mỗi gốc", `khoảng ${M.SHEET.rise} Å`]] },
  funnel: { text: "Phác họa bề mặt năng lượng. Vành rộng (vô số dạng duỗi); đáy hẹp (một dạng tự nhiên duy nhất).", facts: () => [["độ bền của dạng cuộn gấp", `${M.FOLD.dGlo}–${M.FOLD.dGhi} kJ/mol`]] },
  chain: { text: "Chuỗi đang cuộn gấp: mỗi bước đi xuống gọn hơn và có năng lượng tự do thấp hơn, cho đến khi đạt trạng thái tự nhiên.", facts: s => [['progress', `${Math.round(M.foldU(s.c) * 100)}%`]] },
  native: { text: "Trạng thái tự nhiên: protein đã cuộn gấp và hoạt động. Chỉ riêng trình tự của nó quyết định nó nằm ở đâu.", facts: () => [] },
};
export const PRACTICE = {};   // the paid questions are in problems/aminoacids.mjs
