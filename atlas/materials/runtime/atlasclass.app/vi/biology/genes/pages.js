// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const G = M.GENE, cod = s => M.codons(s).join(' ');
const sp = s => s.match(/.{1,3}/g).join(' ');
const mutRow = m => {
  const wc = M.codons(M.MUT.wt), mc = M.codons(m.seq), j = Math.floor(m.at / 3);
  return `<tr><td>${m.name}</td><td>${wc[j]} → ${mc[j]}</td><td>${m.protein.join('-')}${m.protein.length < M.WT_PROTEIN.length ? ' (stop)' : ''}</td></tr>`;
};
const gelRows = M.LADDER.map(bp => `<td>${M.migrate(bp).toFixed(1)}</td>`).join('');

export const PAGES = [
  {
    kicker: "Chương 6", title: "Biểu hiện và điều hòa gene", sub: "từ DNA đến protein",
    body: `
      <p class="lede">Gene là một đoạn DNA mà trình tự các base quy định một RNA, và thường là một protein. Biểu hiện gene gồm hai bước: <b>phiên mã</b>, từ DNA sang RNA, và <b>dịch mã</b>, từ RNA sang protein.</p>
      <p>Hình là một đoạn chuỗi xoắn kép đang xoay. Hai mạch được giữ với nhau bằng các cặp base ở giữa, và thứ tự các base chính là thông tin.</p>
      <p>Chương này theo dõi thông tin đó: DNA được cấu tạo (6.1) và sao chép (6.2) như thế nào, gene được đọc thành RNA (6.3) và thành protein (6.4) ra sao, tế bào quyết định đọc gene nào (6.5, 6.6), điều gì xảy ra khi trình tự thay đổi (6.7), và cách phòng thí nghiệm cắt, nhân bản và phân tách DNA (6.8).</p>`,
    cam: { target: [ST.dna, 0.2, 0], az: 14, el: 10, dist: 32 }, lit: 'pairs', look: {}, scene: 'dna',
    fig: "Chuỗi xoắn kép",
  },
  {
    kicker: '6.1', title: "DNA và RNA", sub: "Cấu trúc của DNA và RNA",
    body: `
      <p class="lede">DNA, và ở một số virus là RNA, là thông tin di truyền của tế bào. Cả hai đều là chuỗi <b>nucleotide</b>: gồm một đường, một nhóm phosphate và một base nitrogen.</p>
      <p>Đường và phosphate xen kẽ nhau tạo nên <b>khung xương</b>. Mỗi mạch có chiều: đầu <b>5′</b> có nhóm phosphate tự do và đầu <b>3′</b> có nhóm –OH tự do trên đường. Hai mạch của DNA chạy ngược chiều nhau, tức <b>đối song song</b>, và xoắn thành chuỗi xoắn kép.</p>
      <p>Các base bắt cặp ở giữa bằng liên kết hydrogen: <b>A với T</b> (hai liên kết) và <b>G với C</b> (ba liên kết). A và G là <b>purine</b>, có hai vòng; C, T và U là <b>pyrimidine</b>, có một vòng. Mỗi cặp gồm một purine và một pyrimidine, nên chuỗi xoắn giữ nguyên bề rộng (khoảng 2 nm), cứ ${M.HELIX.turn} cặp base thì xoắn một vòng.</p>
      <p><b>Quy tắc Chargaff.</b> Do sự bắt cặp, DNA mạch kép có A = T và G = C. Nếu một mẫu có ${M.CHARGAFF.A}% A thì có ${M.CHARGAFF.T}% T, và phần còn lại ${100 - 2 * M.CHARGAFF.A}% chia đều: ${M.CHARGAFF.G}% G và ${M.CHARGAFF.C}% C.</p>
      <table class="data">
        <tr><th></th><th>DNA</th><th>RNA</th></tr>
        <tr><td>đường</td><td>deoxyribose</td><td>ribose</td></tr>
        <tr><td>base</td><td>A, T, G, C</td><td>A, U, G, C</td></tr>
        <tr><td>mạch</td><td>hai mạch, chuỗi xoắn kép</td><td>thường một mạch</td></tr>
      </table>
      <p>Sinh vật nhân sơ giữ DNA trong một nhiễm sắc thể <b>vòng</b>; sinh vật nhân thực giữ trong nhiều nhiễm sắc thể <b>thẳng</b>, quấn quanh các protein histone trong nhân. Cả hai đều có thể mang <b>plasmid</b>: DNA mạch kép, vòng, nhỏ nằm ngoài nhiễm sắc thể.</p>`,
    cam: { target: [ST.dna, -0.4, 0], az: -8, el: 6, dist: 30 }, lit: 'backbone', look: {}, scene: 'dna',
    fig: "DNA và một mạch RNA",
  },
  {
    kicker: '6.2', title: "Sao chép DNA", sub: "nhân đôi DNA",
    body: `
      <p class="lede">Sao chép là <b>bán bảo toàn</b>: mỗi chuỗi xoắn kép mới giữ lại một mạch cũ và nhận thêm một mạch mới, được tạo trên mạch cũ làm khuôn theo nguyên tắc bắt cặp base.</p>
      <p>Tại <b>chạc sao chép</b>, <b>helicase</b> tháo xoắn chuỗi xoắn mẹ, phá vỡ các liên kết hydrogen giữa các base. <b>Topoisomerase</b>, nằm phía trước chạc, làm giảm độ xoắn do việc tháo xoắn gây ra.</p>
      <p><b>DNA polymerase</b> chỉ thêm nucleotide vào đầu 3′ của một mạch, nên mạch mới chỉ dài ra theo chiều 5′→3′. Nó cũng không thể bắt đầu một mạch từ con số không: nó cần một <b>đoạn mồi RNA</b> ngắn (màu xanh) để nối tiếp.</p>
      <p>Hai mạch khuôn chạy ngược chiều nhau, nên hai mạch mới (màu đỏ) được tạo theo hai cách khác nhau:</p>
      <table class="data">
        <tr><th></th><th>mạch dẫn đầu</th><th>mạch trễ</th></tr>
        <tr><td>chiều</td><td>hướng về chạc</td><td>hướng ra xa chạc</td></tr>
        <tr><td>cách tạo</td><td>liên tục, một đoạn mồi</td><td>thành từng đoạn, mỗi đoạn một mồi</td></tr>
      </table>
      <p>Các đoạn của mạch trễ là <b>đoạn Okazaki</b>. Các đoạn mồi RNA của chúng được thay bằng DNA, và <b>DNA ligase</b> nối kín các khoảng hở giữa chúng thành một mạch liên tục.</p>
      <p>DNA polymerase còn kiểm tra và sửa lỗi, nên sai sót khi sao chép rất hiếm, nhưng không bao giờ bằng không: những sai sót còn lại là đột biến (6.7).</p>`,
    cam: { target: [ST.fork, 0, 0], az: -4, el: 8, dist: 42 }, lit: 'lagging', look: {}, scene: 'fork',
    fig: "Chạc nhân đôi DNA",
  },
  {
    kicker: '6.3', title: "từ DNA đến RNA", sub: "phiên mã và xử lí RNA",
    body: `
      <p class="lede">Trong <b>phiên mã</b>, RNA polymerase mở DNA tại một gene và tạo một bản sao RNA của một mạch.</p>
      <p>Nó gắn vào <b>promoter</b>, đọc <b>mạch khuôn</b> theo chiều 3′→5′, và tạo RNA theo chiều 5′→3′, ghép A với U, T với A, G với C và C với G. Nó dừng ở vùng kết thúc. RNA có trình tự của mạch còn lại, <b>mạch mã hóa</b>, với U thay cho T.</p>
      <table class="data">
        <tr><th>mạch mã hóa 5′→3′</th><td>${sp(G.coding)}</td></tr>
        <tr><th>mạch khuôn 3′→5′</th><td>${sp(G.template)}</td></tr>
        <tr><th>mRNA 5′→3′</th><td>${cod(G.mrna)}</td></tr>
      </table>
      <p>Ba loại RNA tham gia tạo nên một protein: <b>mRNA</b> mang thông điệp của gene; <b>tRNA</b> mang các amino acid đến; <b>rRNA</b> tạo nên lõi của ribosome.</p>
      <p><b>Biến đổi sau phiên mã.</b> Ở sinh vật nhân thực, bản phiên mã đầu tiên, pre-mRNA, được biến đổi trong nhân trước khi rời đi: một <b>mũ 5′</b> (một nucleotide guanine biến đổi) và một <b>đuôi poly-A</b> được thêm vào, giúp bảo vệ nó và hỗ trợ dịch mã, còn các <b>intron</b> bị cắt bỏ trong khi các <b>exon</b> được nối lại. Pre-mRNA bên dưới dài ${M.PRE_NT} nucleotide; tổng các exon là ${M.EXON_NT}.</p>
      <p>Nhờ <b>cắt nối thay thế</b>, một gene có thể tạo ra các mRNA khác nhau, và do đó các protein khác nhau, tùy theo những exon nào được giữ lại.</p>`,
    cam: { target: [ST.tx, -0.2, 0], az: -4, el: 6, dist: 38 }, lit: 'transcript', look: {}, scene: 'tx',
    fig: "Phiên mã, rồi cắt nối",
  },
  {
    kicker: '6.4', title: "từ RNA đến protein", sub: "dịch mã",
    body: `      <p class="lede">Trong <b>dịch mã</b>, ribosome đọc mRNA theo từng bộ ba base, mỗi <b>codon</b> ứng với một amino acid.</p>
      <p><b>Khởi đầu.</b> Tiểu đơn vị nhỏ gắn vào mRNA và tìm <b>codon khởi đầu</b> AUG; tRNA đầu tiên mang methionine bắt cặp với codon này; sau đó tiểu đơn vị lớn gắn vào.</p>
      <p><b>Kéo dài.</b> Mỗi tRNA có một <b>anticodon</b> bắt cặp với một codon và mang amino acid tương ứng của codon đó. Một tRNA mới vào vị trí A; ribosome nối chuỗi đang dài ra với amino acid của nó bằng <b>liên kết peptide</b>; ribosome dịch chuyển một codon về phía đầu 3′, và tRNA không còn amino acid rời đi qua vị trí E.</p>
      <p><b>Kết thúc.</b> Tại <b>codon kết thúc</b> (UAA, UAG, UGA) không có tRNA nào bắt cặp; một nhân tố giải phóng làm chuỗi polypeptide tách ra.</p>
      <table class="data">
        <tr><th>mRNA</th>${M.codons(G.mrna).map(c => `<td>${c}</td>`).join('')}</tr>
        <tr><th>amino acid</th>${M.codons(G.mrna).map(c => `<td>${M.CODE[c]}</td>`).join('')}</tr>
      </table>
      <p>Mã di truyền được đọc từ bảng mã di truyền, và gần như <b>phổ biến</b>: các codon giống nhau mã hóa cùng các amino acid ở vi khuẩn và ở người, nên một gene của người có thể biểu hiện trong vi khuẩn. Mã này cũng có tính thoái hóa: 61 codon cho 20 amino acid.</p>
      <p>Ở sinh vật nhân sơ, ribosome dịch mã mRNA ngay khi nó vẫn đang được phiên mã. <b>Retrovirus</b> như HIV đảo ngược dòng thông tin trước tiên: enzyme phiên mã ngược của chúng sao chép RNA của virus thành DNA, rồi DNA này gắn vào bộ gene của vật chủ.</p>`,
    cam: { target: [ST.tl, 0.9, 0], az: -6, el: 8, dist: 34 }, lit: 'trna', look: {}, scene: 'tl',
    fig: "Ribosome trượt trên mRNA",
  },
  {
    kicker: '6.5', title: "Bật và tắt gene", sub: "điều hòa biểu hiện gene",
    body: `      <p class="lede">Tế bào không biểu hiện tất cả các gene của mình mọi lúc. Các <b>trình tự điều hòa</b> trong DNA gắn với các <b>protein điều hòa</b>, làm tăng hoặc giảm phiên mã.</p>
      <p><b>Operon <i>lac</i></b> của <i>E. coli</i> là một <b>operon</b>: các gene cho cùng một chức năng (sử dụng lactose) nằm dưới một promoter và một <b>operator</b>, được phiên mã thành một mRNA. Operon này <b>cảm ứng được</b> và bình thường ở trạng thái tắt:</p>
      <table class="data">
        <tr><th>điều kiện</th><th>protein ức chế</th><th><i>lacZYA</i></th></tr>
        ${M.LAC_CASES.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p><b>Protein ức chế</b>, được tạo ra từ gene riêng <i>lacI</i>, bám trên operator và chặn RNA polymerase. Khi có lactose, allolactose (được tạo ra từ lactose) gắn vào protein ức chế và làm đổi hình dạng của nó; protein ức chế rời ra, và các gene được phiên mã. (Phiên mã mạnh nhất khi glucose cũng khan hiếm.)</p>
      <p><b>Operon <i>trp</i></b> là operon <b>ức chế được</b>, bình thường ở trạng thái bật. Protein ức chế của nó được tạo ra ở dạng bất hoạt; khi tryptophan dồi dào, tryptophan gắn vào protein ức chế, protein này gắn vào operator, và các gene tổng hợp tryptophan bị tắt.</p>
      <p><b>Biến đổi di truyền ngoại gene</b> điều hòa gene mà không làm thay đổi trình tự. <b>Acetyl hóa</b> histone làm DNA quấn trên chúng lỏng ra và cho phép phiên mã; <b>methyl hóa</b> DNA thường làm gene bị im lặng. Các dấu hiệu này có thể đảo ngược, và có thể được truyền lại khi tế bào phân chia.</p>`,
    cam: { target: [ST.lac, 0.8, 0], az: -4, el: 7, dist: 38 }, lit: 'repressor', look: {}, scene: 'lac',
    fig: "Operon lac",
  },
  {
    kicker: '6.6', title: "Một bộ gene, nhiều loại tế bào", sub: "biểu hiện gene và sự biệt hóa tế bào",
    body: `      <p class="lede">Hầu như mọi tế bào trong cơ thể bạn đều có cùng các gene. Các tế bào khác nhau vì chúng biểu hiện những gene khác nhau.</p>
      <p>Một gene ở sinh vật nhân thực được bật nhờ các <b>nhân tố phiên mã</b>. Các nhân tố chung giúp RNA polymerase gắn vào <b>promoter</b>. Các <b>chất hoạt hóa</b> đặc hiệu gắn vào các <b>enhancer</b>, có thể nằm cách hàng nghìn base; DNA uốn cong để chất hoạt hóa chạm vào bộ máy phiên mã ở promoter, và phiên mã tăng lên. Các protein ức chế gắn vào và chặn quá trình này.</p>
      <p>Trong hình: chất nhiễm sắc ở trạng thái đặc và im lặng; các nhóm acetyl (màu đỏ) làm các histone lỏng ra; một chất hoạt hóa (màu xanh) gắn vào enhancer, DNA tạo vòng, và các mRNA được tạo ra.</p>
      <table class="data">
        <tr><th>tế bào</th>${M.TISSUES.genes.map(g => `<th>${g}</th>`).join('')}</tr>
        ${Object.entries(M.TISSUES.cells).map(([c, on]) => `<tr><td>${c}</td>${on.map(x => `<td>${x ? 'on' : '—'}</td>`).join('')}</tr>`).join('')}
      </table>
      <p>Mỗi loại tế bào có bộ nhân tố phiên mã riêng, nên có bộ gene hoạt động và bộ protein riêng. Các gene có chung một trình tự điều hòa đáp ứng với cùng một nhân tố, nên một tín hiệu duy nhất có thể bật cả một chương trình cùng lúc.</p>
      <p>Biểu hiện gene còn được điều chỉnh sau phiên mã: các <b>RNA nhỏ</b> (như microRNA) bắt cặp với những mRNA nhất định và chặn dịch mã của chúng hoặc khiến chúng bị phân hủy.</p>`,
    cam: { target: [ST.spec, 0.8, 0], az: -4, el: 7, dist: 38 }, lit: 'enhancer', look: {}, scene: 'spec',
    fig: "Trình tăng cường uốn vòng đến promoter",
  },
  {
    kicker: '6.7', title: "Khi trình tự thay đổi", sub: "đột biến",
    body: `      <p class="lede">Một <b>đột biến</b> là sự thay đổi trình tự DNA. Nó có thể làm thay đổi protein mà gene tạo ra, và do đó thay đổi kiểu hình.</p>
      <p>Hình này tạo đột biến trên mRNA ${cod(M.MUT.wt)}, mã hóa cho ${M.WT_PROTEIN.join('-')}:</p>
      <table class="data">
        <tr><th>đột biến</th><th>codon</th><th>protein</th></tr>
        ${M.MUTANTS.map(mutRow).join('')}
      </table>
      <p>Thay thế <b>im lặng</b> làm một codon đổi thành codon khác mã hóa cùng amino acid. Thay thế <b>sai nghĩa</b> làm đổi một amino acid: GAG → GUG, glutamate thành valine, là đột biến hồng cầu hình liềm ở hemoglobin. Thay thế <b>vô nghĩa</b> tạo ra codon kết thúc và làm protein bị ngắn lại. Việc thêm hoặc mất một base là <b>đột biến dịch khung</b>: mọi codon phía sau đều bị đọc sai khung.</p>
      <p>Đột biến phát sinh từ các lỗi trong sao chép hoặc sửa chữa DNA, và do bức xạ và hóa chất. Chúng xảy ra ngẫu nhiên, không theo nhu cầu của sinh vật; tác động của chúng có thể có hại, trung tính hoặc có lợi tùy theo môi trường. Chúng là nguồn gốc ban đầu của biến dị di truyền.</p>
      <p>Cả nhiễm sắc thể nguyên vẹn cũng có thể thay đổi: <b>không phân li</b> trong giảm phân làm giao tử thừa hoặc thiếu một nhiễm sắc thể, như trong hội chứng ba nhiễm sắc thể 21 (hội chứng Down). Vi khuẩn cũng nhận gene theo chiều ngang: <b>biến nạp</b> (hấp thu DNA), <b>tải nạp</b> (do virus mang), <b>tiếp hợp</b> (từ tế bào này sang tế bào khác) và <b>chuyển vị</b> (gene di chuyển trong bộ gene).</p>`,
    cam: { target: [ST.mut - 0.5, 0.3, 0], az: -4, el: 6, dist: 34 }, lit: 'mutant', look: {}, scene: 'mut',
    fig: "Bốn đột biến của một gene",
  },
  {
    kicker: '6.8', title: "Đọc và sao chép DNA", sub: "công nghệ sinh học",
    body: `      <p class="lede">Bốn phương pháp trong phòng thí nghiệm xuất phát từ bản chất của DNA.</p>
      <p><b>Điện di trên gel</b> phân tách DNA theo kích thước. DNA mang điện âm (do các nhóm phosphate), nên trong điện trường nó chạy về phía cực +; gel cản các đoạn dài nhiều hơn các đoạn ngắn, nên đoạn ngắn nhất đi xa nhất. Một <b>thang chuẩn</b> gồm các kích thước đã biết được chạy bên cạnh các mẫu. Quãng đường giảm đều theo logarit của kích thước:</p>
      <table class="data">
        <tr><th>kích thước (bp)</th>${M.LADDER.map(b => `<td>${b}</td>`).join('')}</tr>
        <tr><th>quãng đường (mm)</th>${gelRows}</tr>
      </table>
      <p>Một băng cách giếng ${M.UNKNOWN.d} mm nằm giữa các băng 500 và 300 bp; đọc trên đường thẳng cho kết quả khoảng ${Math.round(M.sizeAt(M.UNKNOWN.d) / 10) * 10} bp. Trong hình, các băng của mẫu ở hiện trường vụ án khớp với các băng của nghi phạm 2.</p>
      <p><b>PCR</b> (phản ứng chuỗi polymerase) sao chép một đoạn DNA được chọn: đun nóng đến ${M.PCR.steps[0][1]} °C để tách hai mạch, làm nguội đến khoảng ${M.PCR.steps[1][1]} °C để các mồi gắn vào hai bên đoạn đích, rồi đến ${M.PCR.steps[2][1]} °C để một DNA polymerase chịu nhiệt kéo dài các mồi. Mỗi chu kì làm đoạn đích tăng gấp đôi: ${M.PCR.cycles} chu kì biến một bản sao thành ${M.copies(M.PCR.cycles)}, và 30 chu kì thành khoảng ${(M.copies(30) / 1e9).toFixed(2)} tỉ.</p>
      <p><b>Biến nạp vi khuẩn</b> đưa một gene vào vi khuẩn trên plasmid, thường kèm gene kháng kháng sinh để chỉ những tế bào đã biến nạp mới mọc được trên đĩa có kháng sinh.</p>
      <p><b>Giải trình tự DNA</b> đọc thứ tự các base.</p>`,
    cam: { target: [ST.bio + 0.6, 0, 0], az: -4, el: 6, dist: 36 }, lit: 'bands', look: {}, scene: 'bio',
    fig: "Gel điện di và PCR nhân đôi",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const deg = c => `${Math.round(M.mod(M.helixTurn(c) * 180 / Math.PI, 360))}°`;
const tlNow = s => { const S = M.tlState(s.c), c = M.codons(G.mrna); return { S, A: S.stage === 'init' ? '—' : c[S.p + 1], chain: G.protein.slice(0, S.chain).join('-') }; };
const lacNow = s => M.lacState(s.c);
const specNow = s => M.specState(s.c);
export const PLATES = {
  backbone: { text: "Mỗi khung xương gồm đường, phosphate, đường, phosphate. Các nhóm phosphate mang điện tích âm. Một mạch chạy theo chiều 5′→3′ từ trái sang phải, mạch kia từ phải sang trái.", facts: s => [['strands', "2, đối song song"], ['turned', deg(s.c)]] },
  pairs: { text: "A bắt cặp với T bằng hai liên kết hydrogen, G bắt cặp với C bằng ba liên kết. Mỗi cặp gồm một purine (A, G: hai vòng) và một pyrimidine (T, C: một vòng).", facts: () => [["số cặp base được hiển thị", M.HELIX.seq.length], ["mỗi vòng xoắn", M.HELIX.turn], ["khoảng cách tăng thêm mỗi cặp", `${M.HELIX.rise} nm`]] },
  rna: { text: "RNA thường là một mạch đơn: có ribose thay cho deoxyribose, và uracil (U) thay cho thymine. Nó tự cuộn gấp lại thay vì bắt cặp với một mạch bổ sung.", facts: () => [['sequence', M.GENE.mrna.slice(0, 14)], ['strands', 1]] },
  parent: { text: "Hai mạch cũ đã tháo xoắn. Mỗi mạch là một khuôn: các base của nó quyết định nucleotide nào được thêm vào đối diện.", facts: () => [["số base khuôn được hiển thị", 'grey'], ["được giữ lại trong mỗi chuỗi xoắn mới", "1 mạch cũ"]] },
  leading: { text: "Mạch được tổng hợp hướng về phía chạc sao chép, liên tục, từ một mồi duy nhất. Mạch khuôn của nó chạy theo chiều 3′→5′ về phía chạc.", facts: () => [['grows', "5′→3′, hướng về chạc"], ['primers', '1']] },
  lagging: { text: "Mạch được tổng hợp hướng ra xa chạc sao chép, thành các đoạn Okazaki ngắn, mỗi đoạn từ một mồi riêng, sau đó được ligase nối lại.", facts: s => { const k = Math.floor(s.c / M.FORK.T), o = M.okazaki(k, s.c); return [['grows', "5′→3′, hướng ra xa chạc"], ["đoạn mới nhất", `Đã tạo ${Math.round(100 * (o.right - o.left) / M.FORK.frag)}%`]]; } },
  primer: { text: "DNA polymerase không thể bắt đầu một mạch mới; nó chỉ có thể kéo dài một mạch có sẵn. Một đoạn mồi RNA ngắn cung cấp cho nó một đầu 3′ để kéo dài. Về sau các đoạn mồi được thay bằng DNA.", facts: () => [["cấu tạo từ", 'RNA'], ["trên mạch trễ", "mỗi đoạn một mồi"]] },
  pol: { text: "DNA polymerase thêm các nucleotide vào đầu 3′ của mạch mới, ghép từng nucleotide với mạch khuôn, và kiểm tra sửa lỗi trong khi hoạt động.", facts: () => [['direction', "mạch mới 5′→3′"], ['needs', "một mạch khuôn và một đoạn mồi"]] },
  helicase: { text: "Helicase tháo xoắn chuỗi xoắn kép tại chạc sao chép, tách hai mạch bằng cách phá vỡ các liên kết hydrogen giữa các cặp base.", facts: () => [['breaks', "liên kết hydrogen giữa các base"]] },
  topo: { text: "Việc tháo xoắn làm DNA phía trước chạc bị xoắn quá mức. Topoisomerase cắt, tháo xoắn và nối lại, làm giảm sức căng.", facts: () => [['acts', "phía trước chạc"]] },
  ligase: { text: "Sau khi một đoạn mồi được thay thế, vẫn còn một khoảng hở trong khung xương giữa hai đoạn. DNA ligase hàn kín nó bằng một liên kết cộng hóa trị.", facts: () => [['joins', "Các đoạn Okazaki"]] },
  template: { text: "Chỉ một mạch của gene được đọc: mạch khuôn, theo chiều 3′→5′. Mạch còn lại, mạch mã hóa, có trình tự giống RNA, với T thay cho U.", facts: () => [["mạch mã hóa 5′→3′", sp(G.coding)], ["mạch khuôn 3′→5′", sp(G.template)]] },
  rnap: { text: "RNA polymerase gắn vào promoter, mở một bóng DNA, và thêm các nucleotide RNA theo chiều 5′→3′. Khác với DNA polymerase, nó không cần mồi.", facts: s => { const t = M.txState(s.c); return [["RNA đã tạo ra", `${Math.round(t.u * G.mrna.length)} trong ${G.mrna.length} nt`]]; } },
  transcript: { text: "RNA dài ra từ đầu 5′; mỗi nucleotide mới bắt cặp với mạch khuôn khi được thêm vào, rồi RNA tách ra khỏi khuôn.", facts: s => { const t = M.txState(s.c), k = Math.round(t.u * G.mrna.length); return [["cho đến lúc này", G.mrna.slice(0, k) || '—']]; } },
  splice: { text: "Pre-mRNA ở sinh vật nhân thực được xử lí trong nhân: thêm mũ 5′ và đuôi poly-A, các intron bị cắt bỏ và các exon được nối lại.", facts: s => [['pre-mRNA', `${M.PRE_NT} nt`], ["exon được giữ lại", `${M.EXON_NT} nt`], ["intron bị loại bỏ", `${M.PRE_NT - M.EXON_NT} nt`], ['spliced', `${Math.round(100 * M.spliceU(s.c))}%`]] },
  mrna: { text: "Thông điệp được đọc theo chiều 5′→3′ từ codon khởi đầu AUG, theo các codon không chồng lên nhau gồm ba base.", facts: () => [['codons', cod(G.mrna)], ['protein', G.protein.join('-')]] },
  ribosome: { text: "Hai tiểu đơn vị gồm rRNA và protein. Vị trí A nhận tRNA đi vào, vị trí P giữ tRNA mang chuỗi, vị trí E là lối ra.", facts: s => { const n = tlNow(s); return [['stage', { init: 'initiation', elong: 'elongation', term: 'termination' }[n.S.stage]], ["codon ở vị trí A", n.A]]; } },
  trna: { text: "Mỗi tRNA mang một amino acid và có một anticodon bổ sung với codon của amino acid đó.", facts: s => { const n = tlNow(s); return [["codon ở vị trí A", n.A], ['brings', n.A === '—' ? '—' : M.CODE[n.A] === 'Stop' ? "không có: một yếu tố giải phóng" : M.CODE[n.A]]]; } },
  chain: { text: "Chuỗi polypeptide dài ra từ đầu amino (N); mỗi amino acid được nối vào chuỗi bằng một liên kết peptide hình thành trong ribosome.", facts: s => [["cho đến lúc này", tlNow(s).chain]] },
  lacdna: { text: "Operon lac: một promoter và một operator, tiếp đến là lacZ, lacY và lacA, tất cả được phiên mã cùng nhau thành một mRNA. lacI, với promoter riêng, tạo ra protein ức chế.", facts: s => [['transcription', lacNow(s).txOn ? 'on' : 'off']] },
  operator: { text: "Một đoạn DNA ngắn nằm giữa promoter và các gene. Khi protein ức chế gắn vào, RNA polymerase không thể đi qua.", facts: s => [['repressor', lacNow(s).off > 0.5 ? 'off' : 'bound']] },
  lacgenes: { text: "lacZ mã hóa β-galactosidase (cắt lactose thành glucose và galactose), lacY mã hóa một permease (đưa lactose vào tế bào), lacA mã hóa một transacetylase.", facts: s => [["đang được phiên mã", lacNow(s).txOn ? 'yes' : 'no']] },
  repressor: { text: "Được lacI tạo ra liên tục. Khi đứng riêng, nó gắn vào operator. Khi có allolactose gắn vào, hình dạng của nó thay đổi và nó rời ra.", facts: s => { const L = lacNow(s); return [["allolactose đã gắn", L.bound ? 'yes' : 'no'], ["trên vùng vận hành", L.off > 0.5 ? 'no' : 'yes']]; } },
  lactose: { text: "Khi lactose đi vào, một phần nhỏ được chuyển thành allolactose, chất cảm ứng: tín hiệu bật operon lên.", facts: s => [['lactose', lacNow(s).lact > 0.5 ? 'present' : 'absent']] },
  lacpol: { text: "RNA polymerase gắn vào promoter; nó chỉ có thể di chuyển vào các gene khi operator không bị chặn.", facts: s => [['transcribing', lacNow(s).txOn ? 'yes' : 'no']] },
  lacmrna: { text: "Một mRNA mang cả ba gene (đa cistron), nên các protein của chúng được tạo ra cùng nhau.", facts: () => [["các gene trên đó", "lacZ, lacY, lacA"]] },
  chromatin: { text: "Ở sinh vật nhân thực, DNA quấn quanh các protein histone tạo thành nucleosome. RNA polymerase khó tiếp cận chất nhiễm sắc được nén chặt.", facts: s => [['state', specNow(s).open > 0.5 ? 'loosened' : 'condensed']] },
  acetyl: { text: "Các nhóm acetyl gắn vào histone làm yếu liên kết của chúng với DNA; chất nhiễm sắc giãn ra và gene có thể được phiên mã. Đây là một thay đổi ngoại di truyền: có thể đảo ngược và không làm thay đổi trình tự.", facts: s => [['acetylated', specNow(s).open > 0.5 ? 'yes' : 'no']] },
  enhancer: { text: "Một nhân tố phiên mã đặc hiệu, tức chất hoạt hóa, gắn vào một enhancer nằm xa gene. DNA uốn thành vòng để nó tiếp xúc được với phức hợp polymerase ở promoter.", facts: s => [["chất hoạt hóa đã gắn", specNow(s).loop > 0.5 ? 'yes' : 'no'], ["DNA uốn vòng", `${Math.round(100 * specNow(s).loop)}%`]] },
  specpol: { text: "RNA polymerase và các nhân tố phiên mã chung tập hợp tại promoter. Khi không có chất hoạt hóa, chúng phiên mã rất chậm, nếu có.", facts: s => [['transcribing', specNow(s).tx && specNow(s).loop > 0.9 ? 'yes' : 'no']] },
  specmrna: { text: "mRNA của gene này chỉ được tạo ra trong các tế bào có chất hoạt hóa, và chỉ khi chất nhiễm sắc đang mở.", facts: s => [["đang được tạo ra", specNow(s).tx && specNow(s).loop > 0.9 ? 'yes' : 'no']] },
  codons: { text: "mRNA bình thường, được chia thành các codon bắt đầu từ AUG.", facts: () => [['codons', cod(M.MUT.wt)], ['protein', M.WT_PROTEIN.join('-')]] },
  mutant: { text: "Cũng mRNA đó nhưng một base bị thay đổi, hoặc thêm một base. Base màu đỏ là đột biến.", facts: s => { const m = M.mutState(s.c).m; return [['mutation', m.name], ['sequence', cod(m.seq)]]; } },
  protein: { text: "Mỗi hạt là một amino acid; các hạt màu đỏ khác với protein bình thường.", facts: s => { const m = M.mutState(s.c).m; return [['normal', M.WT_PROTEIN.join('-')], ['mutant', m.protein.join('-')]]; } },
  gel: { text: "Mẫu được nạp vào các giếng ở đầu −. Khi bật dòng điện, DNA mang điện âm chạy về đầu + qua mạng lưới của gel.", facts: s => [['run', `${Math.round(100 * M.gelU(s.c))}%`]] },
  bands: { text: "Mỗi băng gồm nhiều đoạn DNA có cùng chiều dài. Các đoạn ngắn hơn di chuyển xa hơn.", facts: () => M.LANES.slice(1).map(L => [L.name, L.bands.join(', ') + ' bp']) },
  ladder: { text: "Các đoạn có chiều dài đã biết, chạy trong cùng một gel, dùng để xác định kích thước của các đoạn còn lại.", facts: () => M.LADDER.map(b => [`${b} bp`, `${M.migrate(b).toFixed(1)} mm`]) },
  pcr: { text: "Đun nóng để tách các mạch, làm nguội để mồi gắn vào, ấm lên để polymerase kéo dài mạch: mỗi chu kì làm tăng gấp đôi lượng đích.", facts: s => { const n = Math.min(Math.floor(M.pcrCycle(s.c)), M.PCR.cycles); return [['cycles', n], ['copies', M.copies(n)]]; } },
};
export const PRACTICE = {};   // the paid questions are in problems/genes.mjs
