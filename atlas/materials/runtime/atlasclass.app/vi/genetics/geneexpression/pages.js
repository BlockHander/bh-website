// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const G = M.GENE, big = x => x.toLocaleString('en-US');
const cod = s => s.match(/.{3}/g).join(' ');

export const PAGES = [
  {
    kicker: "Chương 4", title: "Từ gene đến protein", sub: "phiên mã, hoàn thiện RNA, dịch mã",
    body: `
      <p class="lede">Trình tự base của một gene trở thành trình tự amino acid của một protein qua hai bước: <b>phiên mã</b> sao chép DNA thành RNA, và <b>dịch mã</b> đọc RNA ba base một lần.</p>
      <p>Crick gọi dòng thông tin này, DNA → RNA → protein, là học thuyết trung tâm. (Retrovirus và telomerase sao chép RNA ngược trở lại thành DNA, nhưng không tế bào nào dịch protein ngược trở lại thành acid nucleic.)</p>
      <p>Chương này bắt đầu với thí nghiệm gắn gene với enzyme, rồi theo dõi một gene qua phiên mã, hoàn thiện RNA, mã di truyền và ribosome.</p>`,
    cam: { target: [ST.tl, 0.4, 0], az: -12, el: 8, dist: 23 }, lit: 'ribosome', look: {}, scene: 'tl',
    fig: "Một ribosome đọc các codon",
  },
  {
    kicker: '4.1', title: "Một gene, một enzyme", sub: "Beadle và Tatum",
    body: `
      <p class="lede">Năm 1941, George Beadle và Edward Tatum chiếu tia X vào nấm mốc bánh mì <i>Neurospora</i> và thu thập các thể đột biến không còn mọc được trên môi trường tối thiểu, dù chúng vẫn mọc nếu được cho một chất dinh dưỡng cụ thể.</p>
      <p>Các học trò của họ là Adrian Srb và Norman Horowitz đã phân loại các thể đột biến <i>Neurospora</i> cần arginine (1944). Mỗi thể mọc được trên arginine; một số cũng mọc trên citrulline; một số mọc trên citrulline hoặc ornithine. Ba loại, theo kiểu mẫu bên dưới:</p>
      <table class="data">
        <tr><th>thể đột biến</th>${M.PATH.media.map(m => `<th>${m}</th>`).join('')}</tr>
        ${M.MUTANTS.map((mu, m) => `<tr><td>${mu.name}</td>${M.PATH.media.map((_, k) => `<td>${M.grows(m, k) ? 'grows' : '–'}</td>`).join('')}</tr>`).join('')}
      </table>
      <p>Kiểu mẫu này phù hợp với một con đường chuyển hóa, ${M.PATH.steps.join(' → ')}, trong đó mỗi loại bị chặn ở một bước khác nhau: một thể đột biến mọc được trên bất cứ chất nào được tạo ra <i>sau</i> bước bị chặn. Loại III chỉ mọc trên arginine, nên bị chặn ở bước cuối; loại I mọc trên ornithine, nên bước bị chặn của nó nằm trước ornithine.</p>
      <p>Mỗi đột biến làm hỏng một gene và làm mất một enzyme: đó là giả thuyết <b>một gene, một enzyme</b>, về sau được tinh chỉnh thành một gene, một polypeptide, vì nhiều protein được tạo từ vài polypeptide do các gene khác nhau tạo ra, và một số gene tạo ra các RNA không bao giờ được dịch mã.</p>
      <p>Phương pháp của họ, sắp xếp một con đường chuyển hóa theo việc chất trung gian nào cứu được thể đột biến nào, vẫn là cách các nhà di truyền học phân tích một con đường chuyển hóa.</p>`,
    cam: { target: [ST.path, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'plates', look: {}, scene: 'path',
    fig: "Thể đột biến nào mọc được trên chất nào",
  },
  {
    kicker: '4.2', title: "Phiên mã", sub: "RNA polymerase sao chép một mạch",
    body: `
      <p class="lede"><b>RNA polymerase</b> gắn vào một <b>promoter</b>, mở chuỗi xoắn kép và tổng hợp RNA bổ sung với một mạch, gọi là mạch <b>khuôn</b>, bằng cách thêm nucleotide vào đầu 3′ của RNA.</p>
      <p>Vì vậy RNA có trình tự giống mạch còn lại, mạch <b>mã hóa</b> (không phải mạch khuôn), với U thay cho T. Với gene của chương này:</p>
      <table class="data">
        <tr><td>mạch mã hóa</td><td>5′-${cod(G.coding)}-3′</td></tr>
        <tr><td>mạch khuôn</td><td>3′-${cod(G.template)}-5′</td></tr>
        <tr><td>mRNA</td><td>5′-${cod(G.mrna)}-3′</td></tr>
      </table>
      <p>Khác với DNA polymerase, RNA polymerase không cần đoạn mồi. Ở <i>E. coli</i>, một RNA polymerase, được dẫn dắt bởi nhân tố σ, tìm thấy promoter nhờ hai trình tự ngắn nằm ở phía trước điểm bắt đầu: hộp −35 (trình tự đồng thuận ${M.PROMOTER.m35}) và hộp −10 (${M.PROMOTER.m10}), cách nhau khoảng ${M.PROMOTER.spacer} bp. Promoter càng gần trình tự đồng thuận thì càng được khởi đầu phiên mã thường xuyên.</p>
      <p>Phiên mã kết thúc ở một <b>trình tự kết thúc</b>. Ở vi khuẩn, một trình tự phổ biến là cấu trúc kẹp tóc giàu GC trong RNA theo sau là một dãy U, làm lỏng lai RNA–DNA cho đến khi nó rã ra.</p>
      <p>Sinh vật nhân thực có ba RNA polymerase trong nhân: I (hầu hết rRNA), II (mRNA) và III (tRNA, rRNA 5S). Pol II không tự tìm thấy promoter: các nhân tố phiên mã chung lắp ráp trước, nhiều promoter có hộp TATA (trình tự đồng thuận ${M.PROMOTER.tata}) ở phía trước khoảng 25–30 bp.</p>`,
    cam: { target: [ST.tx, 0.6, 0], az: 0, el: 3, dist: 25 }, lit: 'rnap', look: {}, scene: 'tx',
    fig: "RNA polymerase di chuyển dọc một gene",
  },
  {
    kicker: '4.3', title: "Xử lí RNA", sub: "mũ, đuôi và cắt nối",
    body: `
      <p class="lede">Bản phiên mã đầu tiên của một gene ở sinh vật nhân thực, tiền mRNA, được hoàn thiện trong nhân trước khi được xuất ra và dịch mã.</p>
      <p><b>Mũ 5′:</b> một 7-methylguanosine được nối với nucleotide đầu tiên bằng cầu triphosphate 5′–5′ khác thường. Nó bảo vệ đầu 5′ và giúp ribosome tìm thấy mRNA.</p>
      <p><b>Đuôi poly(A) ở 3′:</b> RNA bị cắt sau tín hiệu AAUAAA và khoảng ${M.SPLICE.tail} nucleotide A được thêm vào, không cần khuôn. Đuôi giúp xuất mRNA ra khỏi nhân và quyết định mRNA tồn tại được bao lâu.</p>
      <p><b>Cắt nối:</b> gene bị chia thành các <b>exon</b>, được giữ lại, và các <b>intron</b>, bị loại bỏ. Spliceosome, gồm các RNA nhỏ và protein, nhận ra một intron nhờ GU ở đầu 5′, AG ở đầu 3′ và một nucleotide A điểm nhánh ở giữa, cuộn nó thành cấu trúc dạng lasso rồi nối các exon lại.</p>
      <p>Trong hình, một tiền mRNA gồm ${big(M.PRE_NT)} nucleotide (exon ${M.SPLICE.exons.join(', ')}; intron ${M.SPLICE.introns.join(', ')}) trở thành một mRNA gồm ${M.EXON_NT} cộng với mũ và đuôi. Ở gene người, intron thường vượt xa exon.</p>
      <p><b>Cắt nối luân phiên</b> nối các exon khác nhau từ cùng một gene, nên một gene có thể tạo ra nhiều protein. Hơn 90% gene người có nhiều exon được cắt nối theo nhiều hơn một cách. Một gene có <i>k</i> exon tùy chọn, mỗi exon hoặc có hoặc không, có 2<sup><i>k</i></sup> mRNA khả dĩ. Kỷ lục thuộc về <i>Dscam</i> của ruồi giấm, với các cụm gồm ${M.DSCAM_CLUSTERS.join(', ')} exon luân phiên, mỗi cụm chọn một: ${M.DSCAM_CLUSTERS.join(' × ')} = ${big(M.DSCAM)} protein khả dĩ.</p>
      <p>mRNA vi khuẩn không có mũ, intron hiếm gặp, và dịch mã có thể bắt đầu khi RNA vẫn đang được tạo ra (4.6).</p>`,
    cam: { target: [ST.splice, 0.3, 0], az: 0, el: 3, dist: 22 }, lit: 'introns', look: {}, scene: 'splice',
    fig: "Intron bị loại, exon được nối",
  },
  {
    kicker: '4.4', title: "Mã di truyền", sub: "ba base cho mỗi amino acid",
    body: `
      <p class="lede">Bốn loại base phải mã hóa hai mươi amino acid. Các cặp chỉ cho 4<sup>2</sup> = 16 từ; các bộ ba cho 4<sup>3</sup> = 64, đủ và còn dư.</p>
      <p>Năm 1961, Crick, Brenner và các cộng sự chứng minh rằng mã được đọc theo bộ ba, từ một điểm bắt đầu cố định, không có khoảng trống. Trong một gene của phage, thêm hoặc mất một base (đột biến lệch khung) làm hỏng gene, nhưng thêm ba hoặc mất ba base gần nhau thường khôi phục được nó.</p>
      <p>Cùng năm đó, Marshall Nirenberg và Heinrich Matthaei cho một RNA tổng hợp, poly(U), vào hệ dịch mã không có tế bào và thu được polyphenylalanine: UUU nghĩa là Phe. Đến năm 1966, cả 64 codon đã được xác định.</p>
      <table class="data">
        <tr><td>codon</td><td>64</td></tr>
        <tr><td>codon có nghĩa</td><td>${M.SENSE}, cho 20 amino acid</td></tr>
        <tr><td>codon kết thúc</td><td>${M.STOPS.join(', ')}</td></tr>
        <tr><td>codon khởi đầu</td><td>AUG (Met)</td></tr>
      </table>
      <p>Mã này có tính <b>thoái hóa</b> (dư thừa): hầu hết amino acid có nhiều codon, Leu, Ser và Arg có sáu codon mỗi loại, Met và Trp có một. Các codon đồng nghĩa thường khác nhau ở base thứ ba. Mã này <b>gần như phổ biến</b>: ty thể và một vài sinh vật đọc một hay hai codon theo cách khác.</p>
      <p>Mọi đoạn RNA đều có thể được đọc theo ba <b>khung đọc</b>; codon khởi đầu chọn một khung. Hình đọc một trình tự theo ba cách:</p>
      <table class="data">
        ${M.FRAMES.map((fr, k) => `<tr><td>khung ${k + 1}</td><td>${fr.join('-')}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.code, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'codons', look: {}, scene: 'code',
    fig: "Một trình tự, ba khung đọc",
  },
  {
    kicker: '4.5', title: "Chuyển động tịnh tiến", sub: "ribosome và tRNA",
    body: `
      <p class="lede"><b>Ribosome</b> di chuyển dọc mRNA theo chiều 5′ → 3′, từng codon một, và nối các amino acid do các <b>RNA vận chuyển</b> mang đến.</p>
      <p>Mỗi tRNA có một <b>đối mã</b>, ba base bắt cặp với một codon theo kiểu đối song song, và mang amino acid tương ứng ở đầu 3′ của nó. Các enzyme gọi là aminoacyl-tRNA synthetase, mỗi amino acid một enzyme, gắn đúng amino acid vào đúng các tRNA: chính chúng, chứ không phải ribosome, thực hiện việc giải mã.</p>
      <p>Tế bào cần ít hơn 61 loại tRNA, vì sự bắt cặp ở base thứ ba của codon lỏng lẻo, gọi là <b>bắt cặp lệch (wobble)</b>. Một G ở vị trí đầu tiên (5′) của đối mã bắt cặp với C hoặc U; inosine (I) ở đó bắt cặp với U, C hoặc A.</p>
      <p>Ribosome gồm hai tiểu đơn vị làm từ rRNA và protein: 30S và 50S ở vi khuẩn (cùng nhau là 70S), 40S và 60S ở sinh vật nhân thực (80S). Ba vị trí tRNA nằm giữa chúng:</p>
      <table class="data">
        <tr><td>vị trí A</td><td>aminoacyl-tRNA đi vào</td></tr>
        <tr><td>vị trí P</td><td>tRNA giữ chuỗi đang dài ra</td></tr>
        <tr><td>vị trí E</td><td>tRNA rỗng, đang rời đi</td></tr>
      </table>
      <p><b>Khởi đầu:</b> tiểu đơn vị nhỏ, một tRNA khởi đầu (Met; formyl-Met ở vi khuẩn) và codon khởi đầu lắp ráp với nhau, rồi tiểu đơn vị lớn gắn vào. <b>Kéo dài:</b> một tRNA đi vào vị trí A; rRNA của tiểu đơn vị lớn, một ribozyme, chuyển chuỗi sang amino acid của nó; ribosome dịch đi một codon. <b>Kết thúc:</b> một nhân tố giải phóng đọc codon kết thúc và chuỗi được giải phóng.</p>
      <p>mRNA trong hình, 5′-${cod(G.mrna)}-3′, cho ${G.protein.join('-')}. Mỗi amino acid tốn ${M.TL.bondsPerAA} liên kết giàu năng lượng: 2 để nạp tRNA của nó, 1 GTP để đưa nó vào, 1 để dịch chuyển tiếp. Ribosome vi khuẩn thêm khoảng ${M.TL.rateBact.join('–')} amino acid mỗi giây; ribosome sinh vật nhân thực thêm vài amino acid.</p>`,
    cam: { target: [ST.tl, 0.3, 0], az: 0, el: 3, dist: 21 }, lit: 'trnas', look: {}, scene: 'tl',
    fig: "Kéo dài, từng codon một",
  },
  {
    kicker: '4.6', title: "Nhiều bản sao cùng lúc", sub: "phiên mã và dịch mã đồng thời",
    body: `
      <p class="lede">Vi khuẩn không có nhân, nên ribosome bám vào một mRNA trong khi RNA polymerase vẫn đang tạo ra nó.</p>
      <p>Năm 1970, Oscar Miller và các cộng sự trải các gene của <i>E. coli</i> lên lưới của kính hiển vi điện tử và thấy đúng hình ảnh trong hình: một mạch DNA với các RNA polymerase dọc theo nó, mỗi enzyme có một mRNA treo xuống, càng dài khi polymerase đi càng xa, và mỗi mRNA đính đầy ribosome.</p>
      <p>Một chuỗi ribosome trên cùng một mRNA là một <b>polyribosome</b> (polysome). mRNA của sinh vật nhân thực cũng mang polysome, trong tế bào chất, sau khi đã được hoàn thiện và xuất ra khỏi nhân.</p>
      <p>Sự gắn kết này cho phép vi khuẩn điều hòa một gene thông qua việc dịch mã của nó khi nó đang được phiên mã, như trong cơ chế suy giảm của operon <i>trp</i> (chương 5). Nó cũng có nghĩa là mRNA của vi khuẩn tồn tại ngắn, thường chỉ vài phút, nên protein mà tế bào tạo ra bám sát việc phiên mã.</p>
      <table class="data">
        <tr><th></th><th>vi khuẩn</th><th>sinh vật nhân thực</th></tr>
        <tr><td>nơi dịch mã</td><td>cùng lúc với phiên mã</td><td>tế bào chất, sau khi xuất ra</td></tr>
        <tr><td>mũ và đuôi</td><td>không</td><td>có</td></tr>
        <tr><td>intron</td><td>hiếm</td><td>phổ biến</td></tr>
        <tr><td>số gene trên mỗi mRNA</td><td>thường là vài gene (operon)</td><td>thường là một</td></tr>
      </table>`,
    cam: { target: [ST.poly, -0.2, 0], az: 0, el: 3, dist: 24 }, lit: 'polysomes', look: {}, scene: 'poly',
    fig: "Các polymerase có ribosome theo sau",
  },
];

export const PLATES = {
  mrna: { text: "mRNA, được đọc theo chiều 5′ → 3′ thành các codon.", facts: () => [['mRNA', cod(G.mrna)], ['protein', G.protein.join('-')]] },
  ribosome: { text: "Ribosome: một tiểu đơn vị nhỏ trên mRNA và một tiểu đơn vị lớn ở phía trên, với các vị trí A, P và E cho tRNA nằm giữa chúng.", facts: s => [["codon ở vị trí P", `${M.tlStep(s.c) + 1} of ${M.TL.codons}`], ['bacteria', "30S + 50S = 70S"], ['eukaryotes', "40S + 60S = 80S"]] },
  trnas: { text: "Các tRNA (xanh dương). tRNA đang đến khớp với codon ở vị trí A; tRNA ở vị trí P giữ chuỗi; tRNA rỗng rời đi từ vị trí E.", facts: () => [["codon có nghĩa", `${M.SENSE}`], ['pairing', "đối mã với codon, đối song song"]] },
  chain: { text: "Chuỗi polypeptide, amino acid đầu tiên (Met) màu sẫm, dài thêm một amino acid mỗi codon.", facts: s => [["cho đến lúc này", G.protein.slice(0, Math.min(M.tlStep(s.c) + 1, G.protein.length)).join('-')]] },
  pathway: { text: "Con đường tổng hợp arginine: mỗi mũi tên là một phản ứng do một enzyme xúc tác, sản phẩm của một gene.", facts: () => [['steps', M.PATH.steps.join(' → ')]] },
  plates: { text: "Mỗi loại thể đột biến trên mỗi môi trường. Một thể đột biến mọc được trên bất cứ chất trung gian nào được tạo ra sau bước bị chặn của nó.", facts: () => M.MUTANTS.map((mu, m) => [mu.name, M.PATH.media.filter((_, k) => M.grows(m, k)).join(', ')]) },
  txDNA: { text: "Gene: mạch mã hóa ở trên, mạch khuôn ở dưới. Chỉ có mạch khuôn được đọc.", facts: () => [["mạch mã hóa 5′→3′", G.coding], ["mạch khuôn 3′→5′", G.template]] },
  promoter: { text: "Promoter (xanh dương), nơi polymerase gắn vào và DNA mở ra lần đầu, và trình tự kết thúc (xám), nơi nó nhả ra.", facts: () => [["hộp −35", M.PROMOTER.m35], ["hộp −10", M.PROMOTER.m10], ["hộp TATA", M.PROMOTER.tata]] },
  rnap: { text: "RNA polymerase giữ mở một bong bóng DNA không bắt cặp và thêm ribonucleotide vào đầu 3′ của RNA.", facts: s => [['transcribed', `${Math.round(100 * M.txU(s.c))}%`], ["cần đoạn mồi", 'no']] },
  txRNA: { text: "Bản phiên mã, dài ra từ đầu 5′ của nó ra khỏi polymerase.", facts: () => [['mRNA', G.mrna]] },
  exons: { text: "Các exon (đỏ), được giữ lại và nối đầu với đuôi.", facts: () => [['exons', `${M.SPLICE.exons.join(' + ')} = ${M.EXON_NT} nt`]] },
  introns: { text: "Các intron, cuộn ra và bị spliceosome loại bỏ. Mỗi intron bắt đầu bằng GU và kết thúc bằng AG.", facts: () => [['introns', `${M.SPLICE.introns.join(' + ')} nt`], ['pre-mRNA', `${big(M.PRE_NT)} nt`]] },
  capTail: { text: "Mũ 5′ (quả cầu xanh dương) và đuôi poly(A) (mạch xanh dương), được thêm vào trong nhân.", facts: () => [['cap', "7-methylguanosine, 5′–5′"], ['tail', `≈ ${M.SPLICE.tail} A`]] },
  frameRNA: { text: "Một mRNA ngắn. Không có gì trong nó đánh dấu nơi một codon kết thúc và codon tiếp theo bắt đầu.", facts: () => [['sequence', M.FRAME_SEQ]] },
  codons: { text: "Các codon của khung đang được đọc, luân phiên trắng và xanh dương, với amino acid mà mỗi codon mã hóa ở bên dưới.", facts: s => { const k = M.frameAt(s.c); return [['frame', `${k + 1}`], ['reads', M.FRAMES[k].join('-')]]; } },
  polyDNA: { text: "Một gene của vi khuẩn, promoter ở bên trái.", facts: () => [['nucleus', 'none']] },
  polymerases: { text: "Các RNA polymerase nối đuôi nhau dọc theo gene. Càng đi xa, mRNA phía sau nó càng dài.", facts: () => [["trong tầm nhìn", `${M.POLY.rnas}`]] },
  polysomes: { text: "Các ribosome (xanh dương) bám vào mỗi mRNA đang dài ra: dịch mã bắt đầu trước khi phiên mã xong.", facts: () => [['seen', "Miller, Hamkalo và Thomas, 1970"]] },
};
