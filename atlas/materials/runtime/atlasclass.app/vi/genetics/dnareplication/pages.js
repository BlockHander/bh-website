// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(n - 1)} × 10<sup>${e}</sup>`; };
const pct = x => `${Math.round(x * 100)}%`;
const CG = M.chargaff(30);

export const PAGES = [
  {
    kicker: "Chương 3", title: "DNA và sự nhân đôi của nó", sub: "sao chép chuỗi xoắn kép",
    body: `
      <p class="lede">Gene là một đoạn DNA, và DNA mang thông tin trong trật tự của bốn loại base. Cấu trúc của nó cho thấy ngay thông tin ấy được sao chép như thế nào.</p>
      <p>Chương này bắt đầu với các thí nghiệm chứng minh gene được cấu tạo từ DNA, rồi đến chuỗi xoắn kép, thí nghiệm cho thấy nó được sao chép ra sao, bộ máy ở chạc nhân đôi, quy mô của công việc này, và vấn đề đặc biệt ở hai đầu nhiễm sắc thể.</p>`,
    cam: { target: [ST.helix, 0, 0], az: -14, el: 10, dist: 22 }, lit: 'pairs', look: {}, scene: 'helix',
    fig: "Chuỗi xoắn kép",
  },
  {
    kicker: '3.1', title: "Vật chất di truyền", sub: "protein hay DNA?",
    body: `
      <p class="lede">Nhiễm sắc thể gồm DNA và protein. Đến thập niên 1940, hầu hết các nhà sinh học đặt cược vào protein: hai mươi amino acid có vẻ là bảng chữ cái phong phú hơn bốn base.</p>
      <table class="data">
        <tr><th>năm</th><th>ai</th><th>phát hiện</th></tr>
        ${M.HISTORY.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}
      </table>
      <p><b>Griffith</b> tiêm phế cầu khuẩn cho chuột. Vi khuẩn trơn (S) sống làm chuột chết; vi khuẩn nhám (R) sống hoặc vi khuẩn S bị giết bằng nhiệt thì không; nhưng vi khuẩn S bị giết bằng nhiệt trộn với vi khuẩn R sống thì có, và vi khuẩn S sống xuất hiện trở lại từ những con chuột chết. Một thứ gì đó từ các tế bào chết đã <b>biến nạp</b> dòng R, và biến đổi ấy di truyền được.</p>
      <p><b>Avery, MacLeod và McCarty</b> tinh sạch nhân tố biến nạp và phá hủy từng loại phân tử một. Các enzyme phá hủy protein hoặc RNA không làm nó mất hoạt tính; DNase thì phá hủy được nó.</p>
      <p><b>Hershey và Chase</b>, trong hình, đánh dấu phage T2 theo hai cách. Phage nuôi với <sup>35</sup>S có protein được đánh dấu (DNA không có lưu huỳnh); phage nuôi với <sup>32</sup>P có DNA được đánh dấu (hầu hết protein không có phosphorus). Sau khi phage nhiễm vào vi khuẩn, một máy xay sinh tố làm bong vỏ của chúng ra. <sup>35</sup>S phần lớn ở lại trong chất lỏng cùng với các vỏ rỗng; <sup>32</sup>P đi vào trong tế bào, và các phage mới xuất hiện sau đó. Thứ đi vào tế bào và điều khiển việc tạo phage mới là DNA.</p>`,
    cam: { target: [ST.phage, -0.2, 0], az: 0, el: 3, dist: 22 }, lit: 'phageDNA', look: {}, scene: 'phage',
    fig: "DNA đi vào; vỏ ở lại bên ngoài",
  },
  {
    kicker: '3.2', title: "Chuỗi xoắn kép", sub: "Watson, Crick, Franklin và Wilkins",
    body: `
      <p class="lede">Năm 1953, James Watson và Francis Crick đề xuất cấu trúc này, dựa trên ảnh nhiễu xạ tia X của Rosalind Franklin và Maurice Wilkins và trên số liệu đếm base của Erwin Chargaff.</p>
      <p>Mỗi mạch là một chuỗi nucleotide: một đường deoxyribose, một nhóm phosphate và một trong bốn loại base, các purine là adenine (A) và guanine (G), các pyrimidine là thymine (T) và cytosine (C). Liên kết phosphodiester nối carbon 3′ của một đường với carbon 5′ của đường kế tiếp, nên mạch có chiều, từ 5′ đến 3′.</p>
      <p>Hai mạch quấn quanh nhau, <b>đối song song</b>, với các base ở bên trong. A bắt cặp với T bằng hai liên kết hydrogen, G với C bằng ba: một purine luôn đối diện một pyrimidine, nên chuỗi xoắn có đường kính không đổi ${M.HELIX.diameter} nm. DNA dạng B có khoảng ${M.HELIX.turn} cặp base mỗi vòng, cách nhau ${M.HELIX.rise} nm, tức ${f(M.PITCH)} nm mỗi vòng.</p>
      <p>Sự bắt cặp giải thích <b>quy tắc Chargaff</b>: trong DNA mạch kép, A = T và G = C. Nếu một hệ gene có ${CG.A}% A, thì nó có ${CG.T}% T, ${CG.G}% G và ${CG.C}% C. (Một virus mạch đơn không nhất thiết tuân theo các quy tắc này.)</p>
      <p>Mạch trong hình, 5′-${M.HELIX.seq}-3′, có ${pct(M.gc(M.HELIX.seq))} G + C, được giữ với mạch bổ sung bằng ${M.hbonds(M.HELIX.seq)} liên kết hydrogen. Càng nhiều G + C thì càng nhiều liên kết, và cần nhiệt độ cao hơn để tách hai mạch.</p>
      <p>Mỗi bản sao hệ gene của tế bào người có ${sci(M.HUMAN_BP)} cặp base, mỗi cặp ${M.HELIX.rise} nm, kéo dài khoảng ${f(M.HUMAN_M, 1)} m. Tế bào có hai bản sao, khoảng 2 m, được nén vào một nhân rộng chỉ vài micrometer.</p>
      <p>Watson và Crick kết thúc bằng một câu nói giảm nổi tiếng: sự bắt cặp này “gợi ý ngay một cơ chế sao chép khả dĩ cho vật chất di truyền.”</p>`,
    cam: { target: [ST.helix, 0, 0], az: 0, el: 4, dist: 20 }, lit: 'backbone', look: {}, scene: 'helix',
    fig: "Các mạch đối song song, các base bắt cặp",
  },
  {
    kicker: '3.3', title: "Sự nhân đôi bán bảo tồn", sub: "Meselson và Stahl, 1958",
    body: `
      <p class="lede">Nếu mỗi mạch là một khuôn, thì mỗi chuỗi xoắn kép mới phải giữ một mạch cũ và nhận thêm một mạch mới. Matthew Meselson và Franklin Stahl kiểm tra điều này bằng các đồng vị nitrogen.</p>
      <p>Họ nuôi <i>E. coli</i> qua nhiều thế hệ trên <sup>15</sup>N, làm cho toàn bộ DNA của nó nặng, rồi chuyển sang <sup>14</sup>N và lấy mẫu ở mỗi thế hệ. Khi quay ly tâm trong gradient cesium chloride, DNA lắng ở chỗ có cùng tỉ trọng: DNA nặng ở ${M.MS.rho.heavy} g/cm³, DNA nhẹ ở ${M.MS.rho.light}.</p>
      <table class="data">
        <tr><th>thế hệ</th><th>nặng</th><th>lai</th><th>nhẹ</th></tr>
        ${[0, 1, 2, 3, 4].map(n => { const s = M.semi(n); return `<tr><td>${n}</td><td>${pct(s.heavy)}</td><td>${pct(s.hybrid)}</td><td>${pct(s.light)}</td></tr>`; }).join('')}
      </table>
      <p>Sau một thế hệ chỉ có một băng nằm ở giữa, tại ${M.MS.rho.hybrid}: mọi phân tử đều nửa cũ, nửa mới. Sau hai thế hệ, một nửa là lai và một nửa là nhẹ. Sau <i>n</i> ≥ 1 thế hệ, tỉ lệ phân tử lai là 2/2<sup><i>n</i></sup>, vì hai mạch gốc không bao giờ mất đi và không bao giờ bắt cặp với nhau nữa.</p>
      <p>Các giả thuyết đối thủ đều thất bại. Sự nhân đôi <b>bảo tồn</b> (chuỗi xoắn cũ được giữ nguyên) sẽ cho băng nặng và băng nhẹ, không có băng lai, sau một thế hệ. Sự nhân đôi <b>phân tán</b> (mạch cũ và mới trộn lẫn dọc theo mỗi mạch) sẽ cho một băng ở mọi thế hệ, mỗi lần nhẹ đi, không bao giờ tách làm hai. Thế hệ thứ hai loại bỏ giả thuyết này.</p>`,
    cam: { target: [ST.ms, 0, 0], az: 0, el: 3, dist: 21 }, lit: 'bands', look: {}, scene: 'ms',
    fig: "Nặng, lai, nhẹ",
  },
  {
    kicker: '3.4', title: "Chạc nhân đôi", sub: "mạch dẫn đầu và mạch chậm",
    body: `
      <p class="lede">DNA polymerase chỉ thêm nucleotide vào đầu 3′, nên mạch mới dài ra theo chiều 5′ → 3′, và chúng không thể bắt đầu một mạch từ con số không. Hai mạch của một chạc được tạo ra theo hai cách khác nhau vì hai quy tắc này.</p>
      <p><b>Helicase</b> tháo xoắn chuỗi xoắn gốc; các protein bám mạch đơn giữ cho hai mạch tách nhau; <b>topoisomerase</b> ở phía trước chạc cắt và nối lại DNA để giải phóng độ xoắn.</p>
      <p><b>Primase</b> tổng hợp một đoạn RNA ngắn gọi là <b>đoạn mồi</b>, cho polymerase một đầu 3′. Sau đó <b>mạch dẫn đầu</b> dài ra liên tục về phía chạc, trên một đoạn mồi.</p>
      <p>Mạch khuôn kia chạy theo chiều ngược lại. Mạch mới của nó, <b>mạch chậm</b>, được tạo thành từng đoạn, mỗi đoạn bắt đầu trên một đoạn mồi mới gần chạc và kéo dài ra xa chạc: đó là các <b>đoạn Okazaki</b>, dài ${M.OKAZAKI.bacteria[0]}–${big(M.OKAZAKI.bacteria[1])} nucleotide ở vi khuẩn và ${M.OKAZAKI.eukaryotes[0]}–${M.OKAZAKI.eukaryotes[1]} ở sinh vật nhân thực.</p>
      <p>Ở <i>E. coli</i>, DNA polymerase III tạo cả hai mạch, DNA polymerase I thay mỗi đoạn mồi RNA bằng DNA, và <b>DNA ligase</b> nối kín các vết đứt giữa các đoạn.</p>
      <table class="data">
        <tr><th>enzyme</th><th>chức năng</th></tr>
        <tr><td>helicase</td><td>tách các mạch</td></tr>
        <tr><td>topoisomerase</td><td>giải phóng độ siêu xoắn phía trước chạc</td></tr>
        <tr><td>primase</td><td>tạo các đoạn mồi RNA</td></tr>
        <tr><td>DNA polymerase III</td><td>kéo dài đoạn mồi, 5′ → 3′, và hiệu đính</td></tr>
        <tr><td>DNA polymerase I</td><td>loại bỏ đoạn mồi và lấp các khoảng trống bằng DNA</td></tr>
        <tr><td>DNA ligase</td><td>nối các đoạn Okazaki</td></tr>
      </table>`,
    cam: { target: [ST.fork, -1.4, 0], az: 0, el: 3, dist: 29 }, lit: 'lagging', look: {}, scene: 'fork',
    fig: "Liên tục và thành từng đoạn",
  },
  {
    kicker: '3.5', title: "Điểm khởi đầu và tốc độ", sub: "một điểm khởi đầu hay hàng chục nghìn",
    body: `
      <p class="lede">Sự nhân đôi bắt đầu ở các <b>điểm khởi đầu</b> và chạy về cả hai phía từ mỗi điểm, nên mỗi điểm khởi đầu tạo ra hai chạc.</p>
      <p>Nhiễm sắc thể của <i>E. coli</i> là một vòng gồm ${big(M.ECOLI.bp)} cặp base với một điểm khởi đầu, <i>oriC</i>. Hai chạc, mỗi chạc khoảng ${big(M.ECOLI.fork)} nucleotide mỗi giây, gặp nhau ở phía đối diện:</p>
      <div class="eq">${tex(String.raw`t = \frac{${(M.ECOLI.bp / 1e6).toFixed(2)} \times 10^{6}}{2 \times ${M.ECOLI.fork}\ \text{s}^{-1}} \approx ${Math.round(M.ECOLI_S / 60)}\ \text{min}`)}</div>
      <p>Tuy nhiên, trong môi trường giàu dinh dưỡng, <i>E. coli</i> phân chia khoảng 20 phút một lần. Nó làm được vậy bằng cách bắt đầu các vòng mới ở <i>oriC</i> trước khi vòng trước hoàn tất.</p>
      <p>Một tế bào người lưỡng bội có khoảng ${sci(M.HUMAN.bp)} cặp base, và các chạc của nó chậm hơn, tối đa khoảng ${M.HUMAN.fork} nucleotide mỗi giây. Từ một điểm khởi đầu duy nhất, việc sao chép sẽ mất</p>
      <div class="eq">${tex(String.raw`\frac{${(M.HUMAN.bp / 1e9).toFixed(1)} \times 10^{9}}{2 \times ${M.HUMAN.fork}\ \text{s}^{-1}} = ${(M.HUMAN_ONE / 1e7).toFixed(1)} \times 10^{7}\ \text{s}`)}</div>
      <p>tức khoảng ${f(M.HUMAN_ONE / 3.156e7, 1)} năm.</p>
      <p>Pha S kéo dài khoảng 8 giờ. Ngay cả khi mọi điểm khởi đầu hoạt động cùng lúc, cũng cần hơn ${big(Math.ceil(M.HUMAN_MIN_ORIGINS / 50) * 50)} điểm khởi đầu; tế bào người có hàng chục nghìn. Các bong bóng của chúng lớn dần và hợp lại, như trong hình.</p>`,
    cam: { target: [ST.ori, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'linear', look: {}, scene: 'ori',
    fig: "Một vòng với một điểm khởi đầu, một đoạn thẳng với nhiều điểm",
  },
  {
    kicker: '3.6', title: "Telomere", sub: "vấn đề sao chép đầu mút",
    body: `
      <p class="lede">Ở tận cùng của một nhiễm sắc thể thẳng, đoạn mồi cuối cùng của mạch chậm không có DNA phía sau để được thay thế. Mỗi vòng, mạch mới ngắn đi một chút so với khuôn của nó.</p>
      <p>Đầu mút nhiễm sắc thể được bọc bằng <b>telomere</b>: hàng nghìn bản sao của một đoạn lặp ngắn, ở người là 5′-${M.TELO.repeat}-3′, dài khoảng ${M.TELO.kb[0]}–${M.TELO.kb[1]} kb, kết thúc bằng một đầu nhô 3′. Telomere là vùng đệm: chúng ngắn đi thay cho gene, và các protein gắn vào chúng giữ cho đầu mút không bị nhầm là nhiễm sắc thể đứt gãy.</p>
      <p><b>Telomerase</b>, được Elizabeth Blackburn và Carol Greider phát hiện năm 1984, khôi phục chúng. Nó là một enzyme phiên mã ngược mang theo khuôn RNA của riêng nó, ở người là 3′-${M.TELO.template}-5′. Nó bắt cặp khuôn với đầu nhô, thêm một đoạn lặp vào đầu 3′, trượt dọc rồi lặp lại. Sau đó primase và polymerase có thể lấp đầy mạch còn lại.</p>
      <p>Tế bào mầm và tế bào gốc giữ telomerase hoạt động; hầu hết tế bào cơ thể thì không, và telomere của chúng ngắn đi sau mỗi lần phân bào. Tế bào người nuôi cấy ngừng phân chia sau khoảng ${M.TELO.hayflick[0]}–${M.TELO.hayflick[1]} lần phân bào (giới hạn Hayflick). Khoảng 85–90% ung thư bật lại telomerase, một cách để khối u thoát khỏi giới hạn đó.</p>`,
    cam: { target: [ST.telo, 0.3, 0], az: 0, el: 3, dist: 22 }, lit: 'telomerase', look: {}, scene: 'telo',
    fig: "Telomerase thêm TTAGGG",
  },
];

export const PLATES = {
  backbone: { text: "Hai khung đường–phosphate chạy theo hai chiều ngược nhau: một khung 5′→3′ từ trái sang phải, khung kia 3′→5′.", facts: () => [["bp mỗi vòng", `${M.HELIX.turn}`], ['rise', `${M.HELIX.rise} nm mỗi bp`], ['diameter', `${M.HELIX.diameter} nm`]] },
  pairs: { text: "Các cặp base: A (đỏ) với T (xanh dương), G (màu mực) với C (xám). Một purine luôn đối diện một pyrimidine.", facts: () => [["G + C", pct(M.gc(M.HELIX.seq))], ["liên kết hydrogen", `${M.hbonds(M.HELIX.seq)}`], ["A–T, G–C", "2 và 3 liên kết"]] },
  bacterium: { text: "Một tế bào E. coli bị phage T2 tấn công.", facts: () => [["bên trong sau khi nhiễm", '³²P'], ["bên ngoài sau khi khuấy tách", "phần lớn ³⁵S"]] },
  coat: { text: "Vỏ protein của phage, được đánh dấu bằng ³⁵S trong một thí nghiệm. Chúng tiêm DNA rồi ở lại bên ngoài; máy khuấy làm chúng bong ra.", facts: () => [["được đánh dấu bằng", "³⁵S (lưu huỳnh trong methionine, cysteine)"]] },
  phageDNA: { text: "DNA của phage, được đánh dấu bằng ³²P trong thí nghiệm kia. Nó đi vào tế bào và điều khiển việc tạo phage mới.", facts: () => [["được đánh dấu bằng", "³²P (khung phosphate)"]] },
  tube: { text: "Một ống ly tâm chứa cesium chloride. Khi quay mạnh, nó tạo ra gradient mật độ, và DNA lắng ở chỗ có cùng tỉ trọng.", facts: () => Object.entries(M.MS.rho).map(([k, v]) => [k, `${v} g/cm³`]) },
  bands: { text: "Các băng DNA, mỗi băng kèm chuỗi xoắn kép mà nó chứa: mạch ¹⁵N màu xanh dương, mạch ¹⁴N màu đỏ. Độ dày của băng là tỉ lệ DNA.", facts: s => { const n = M.genAt(s.c), r = M.semi(n); return [['generation', `${n}`], ['heavy', pct(r.heavy)], ['hybrid', pct(r.hybrid)], ['light', pct(r.light)]]; } },
  templates: { text: "Hai mạch gốc, được tháo xoắn ở chạc. Mỗi mạch được sao chép; đầu 3′ và 5′ của chúng hướng về hai phía ngược nhau.", facts: () => [["mạch mới dài ra", "chỉ theo chiều 5′ → 3′"]] },
  leading: { text: "Mạch dẫn đầu, được tạo liên tục về phía chạc từ một đoạn mồi.", facts: s => [['made', `${Math.round(100 * (M.leadTip(M.phase(s.c, M.FORK.run)) - M.FORK.left) / (M.FORK.knee - 0.2 - M.FORK.left))}%`]] },
  lagging: { text: "Mạch chậm, được tạo ra xa chạc thành các đoạn Okazaki, mỗi đoạn trên một đoạn mồi riêng, về sau được ligase nối lại.", facts: () => [['bacteria', `${M.OKAZAKI.bacteria.join('–')} nt`], ['eukaryotes', `${M.OKAZAKI.eukaryotes.join('–')} nt`]] },
  primers: { text: "Các đoạn mồi RNA (xanh dương), vài nucleotide RNA do primase tạo ra. Sau đó DNA polymerase I thay chúng bằng DNA.", facts: () => [["được tạo ra bởi", 'primase'], ["được loại bỏ bởi", "DNA polymerase I"]] },
  enzymes: { text: "Helicase (vòng ở chạc), topoisomerase (phía trước nó) và ligase (các chấm sẫm nối kín các đoạn).", facts: () => [['helicase', 'unwinds'], ['topoisomerase', "giải phóng độ xoắn"], ['ligase', "nối kín các vết đứt"]] },
  circle: { text: "Một nhiễm sắc thể vi khuẩn: một vòng, một điểm khởi đầu. Hai chạc đi vòng quanh nó và gặp nhau ở điểm kết thúc.", facts: () => [["E. coli", `${big(M.ECOLI.bp)} bp`], ['time', `≈ ${Math.round(M.ECOLI_S / 60)} phút`]] },
  linear: { text: "Một đoạn nhiễm sắc thể sinh vật nhân thực với bốn điểm khởi đầu hoạt động vào những thời điểm khác nhau. Các bong bóng của chúng lớn dần và hợp lại.", facts: () => [["một điểm khởi đầu, người", `≈ ${f(M.HUMAN_ONE / 3.156e7, 1)} năm`], ["số điểm khởi đầu cần có", `> ${big(Math.ceil(M.HUMAN_MIN_ORIGINS / 50) * 50)}`]] },
  chromEnd: { text: "Một đầu mút nhiễm sắc thể: mạch kết thúc ở 3′ nhô ra, còn mạch kia không thể hoàn tất khi đoạn mồi cuối cùng của nó bị loại bỏ.", facts: () => [["đoạn lặp ở người", `5′-${M.TELO.repeat}-3′`], ['length', `${M.TELO.kb.join('–')} kb`]] },
  telomerase: { text: "Telomerase: một protein (enzyme phiên mã ngược) và một RNA. RNA bắt cặp với đầu nhô và là khuôn cho các đoạn lặp mới.", facts: () => [["khuôn RNA", `3′-${M.TELO.template}-5′`]] },
  newRepeats: { text: "Các đoạn lặp mà telomerase đã thêm vào, từng nucleotide một, TTAGGG lặp đi lặp lại.", facts: s => [["số đoạn lặp đã thêm", `${Math.floor(M.teloAdded(M.phase(s.c, M.TELO.run)))}`]] },
};
