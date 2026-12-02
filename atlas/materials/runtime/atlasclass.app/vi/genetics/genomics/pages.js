// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence, size and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n0 = x => x.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Chương 8", title: "Hệ gene và công nghệ sinh học", sub: "đọc, sao chép và chỉnh sửa DNA",
    body: `
      <p class="lede">Năm 1970, không ai đọc được một gene. Ngày nay, một hệ gene người có thể được giải trình tự trong khoảng một ngày, và một base duy nhất trong đó có thể được thay đổi có chủ đích.</p>
      <p>Chương này đi theo các công cụ theo thứ tự chúng xuất hiện: các enzyme cắt DNA tại những trình tự được chọn, PCR để sao chép nó, gel để sắp xếp nó, giải trình tự để đọc nó, toàn bộ hệ gene, và CRISPR để chỉnh sửa nó. Mỗi công cụ dựa trên các phân tử của những chương trước: sự bắt cặp base, các polymerase, và một cơ chế phòng vệ của vi khuẩn chống lại virus.</p>`,
    cam: { target: [ST.cut, 0, 0], az: -10, el: 8, dist: 27 }, lit: 'ecoRI', look: {}, scene: 'cut',
    fig: "EcoRI cắt GAATTC",
  },
  {
    kicker: '8.1', title: "Enzyme giới hạn và tạo dòng", sub: "cắt và dán DNA",
    body: `
      <p class="lede">Vi khuẩn tự bảo vệ trước virus bằng các <b>enzyme giới hạn</b>, cắt DNA tại những trình tự ngắn, đặc hiệu. Chúng bảo vệ DNA của chính mình bằng cách methyl hóa các vị trí đó.</p>
      <p>EcoRI, từ <i>E. coli</i>, cắt tại ${M.ECORI.site}. Vị trí này là một <b>trình tự đối xứng gương (palindrome)</b>: đọc 5′→3′, hai mạch cho cùng một trình tự, nên enzyme (một dimer, mỗi nửa cho một mạch) cắt cả hai mạch giữa G và A. Các vết cắt so le, để mỗi đầu có một đoạn nhô mạch đơn 5′ ${M.OVERHANG}. Các <b>đầu dính</b> này bắt cặp với bất kì đầu EcoRI nào khác, và DNA ligase nối kín chúng. Trong trình tự ngẫu nhiên, một vị trí 6 base xuất hiện khoảng một lần trong mỗi 4<sup>6</sup> = ${n0(M.EXPECT_EVERY)} bp; một vị trí 4 base, cứ 256.</p>
      <p>Đó là cơ sở của <b>DNA tái tổ hợp</b> (Stanley Cohen và Herbert Boyer, 1973). Cắt một gene và một vector <b>plasmid</b> bằng cùng một enzyme, trộn và nối, rồi đưa plasmid vào vi khuẩn (<b>biến nạp</b>). Một vector mang một điểm khởi đầu sao chép, một gene kháng kháng sinh để chọn các tế bào đã nhận nó, và một cụm vị trí cắt. Ở nhiều vector, các vị trí này nằm trong <i>lacZ</i>α: plasmid có đoạn chèn không còn tạo β-galactosidase, nên khuẩn lạc của nó vẫn trắng trên X-gal trong khi các khuẩn lạc không có đoạn chèn chuyển sang màu xanh.</p>
      <p>Một gene từ sinh vật nhân thực thường được tạo dòng dưới dạng <b>cDNA</b>, được sao chép từ mRNA của nó nhờ enzyme phiên mã ngược, nên không có intron và vi khuẩn có thể biểu hiện nó. Insulin người tạo ra trong <i>E. coli</i> được phê duyệt năm 1982.</p>`,
    cam: { target: [ST.cut, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'rightEnd', look: {}, scene: 'cut',
    fig: "Các đầu dính",
  },
  {
    kicker: '8.2', title: "PCR", sub: "phản ứng chuỗi polymerase",
    body: `
      <p class="lede">Kary Mullis nghĩ ra PCR năm 1983 (giải Nobel, 1993). Nó sao chép một đoạn DNA, được chọn bằng hai đoạn mồi ngắn, hết lần này đến lần khác trong một ống.</p>
      <table class="data">
        <tr><th>bước</th><th>khoảng</th><th>điều xảy ra</th></tr>
        <tr><td>${M.PCR.steps[0][0]}</td><td>${M.PCR.steps[0][1]} °C</td><td>các mạch tách ra</td></tr>
        <tr><td>${M.PCR.steps[1][0]}</td><td>${M.PCR.steps[1][1]} °C</td><td>một đoạn mồi bắt cặp với mỗi mạch, ở hai đầu của đích</td></tr>
        <tr><td>${M.PCR.steps[2][0]}</td><td>${M.PCR.steps[2][1]} °C</td><td>DNA polymerase kéo dài mỗi đoạn mồi</td></tr>
      </table>
      <p>Mỗi chu kì nhân đôi đích: sau n chu kì có 2<sup>n</sup> bản sao, và 30 chu kì biến một phân tử thành 2<sup>30</sup> = ${n0(M.COPIES_30)}, khoảng một tỉ, trong một hoặc hai giờ. Polymerase phải chịu được nhiệt, nên PCR dùng <b>Taq polymerase</b> từ <i>Thermus aquaticus</i>, một loài vi khuẩn ở suối nước nóng. (Nhiệt độ bắt cặp phụ thuộc vào các đoạn mồi.)</p>
      <p>PCR được dùng để chẩn đoán, pháp y (sao chép DNA từ một vết máu nhỏ) và tạo dòng. <b>PCR định lượng</b> đo lượng đích mà một mẫu chứa từ chu kì tại đó sản phẩm xuất hiện; <b>RT-PCR</b> trước hết sao chép RNA thành DNA, như trong các xét nghiệm virus RNA.</p>`,
    cam: { target: [ST.pcr, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'copies', look: {}, scene: 'pcr',
    fig: "Nhân đôi mỗi chu kì",
  },
  {
    kicker: '8.3', title: "Điện di trên gel", sub: "sắp xếp DNA theo kích thước",
    body: `
      <p class="lede">DNA mang điện tích âm dọc theo khung phosphate của nó, nên trong điện trường nó di chuyển về phía điện cực dương. Khi được đẩy qua gel agarose, các đoạn ngắn chui qua nhanh hơn các đoạn dài.</p>
      <p>Quãng đường một đoạn đi được giảm xấp xỉ theo logarit của chiều dài nó, nên một <b>thang kích thước</b> với các kích thước đã biết ở một làn cho biết kích thước của các đoạn còn lại. Các băng được nhìn thấy nhờ một thuốc nhuộm gắn DNA và phát sáng dưới tia UV hoặc ánh sáng xanh.</p>
      <p>Trong hình, một đoạn giả định dài ${n0(M.INSERT.length)} bp có các vị trí EcoRI cách một đầu ${M.INSERT.sites.map(n0).join(' and ')} bp. Khi chưa cắt, nó chạy thành một băng; khi đã cắt, thành ba băng: ${M.FRAGMENTS.join(', ')} bp, cộng lại được ${n0(M.INSERT.length)}. Việc xác định nơi các enzyme cắt gọi là lập <b>bản đồ giới hạn</b>.</p>
      <p>Một <b>thấm Southern</b> (Edwin Southern, 1975) chuyển DNA của gel sang một màng và tìm một trình tự trong số đó bằng một mẫu dò có đánh dấu bắt cặp với nó; cũng làm như vậy với RNA là thấm Northern, và với protein và kháng thể là thấm Western. <b>Dấu vân tay DNA</b> so sánh chiều dài của các trình tự lặp khác nhau giữa người này với người khác; các phòng thí nghiệm pháp y ngày nay khuếch đại các đoạn lặp ngắn liền kề bằng PCR.</p>`,
    cam: { target: [ST.gel, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'gelDigest', look: {}, scene: 'gel',
    fig: "Một thang, một đoạn, một sản phẩm cắt",
  },
  {
    kicker: '8.4', title: "Giải trình tự DNA", sub: "từ Sanger đến hệ gene người",
    body: `
      <p class="lede">Phương pháp của Frederick Sanger năm 1977 tạo ra các bản sao của một khuôn dừng lại ở mọi vị trí, rồi sắp xếp chúng theo chiều dài.</p>
      <p>Phản ứng có một đoạn mồi, DNA polymerase, bốn nucleotide thông thường và một ít mỗi loại <b>dideoxynucleotide</b> (ddNTP). Một ddNTP thiếu nhóm OH ở 3′ mà nucleotide tiếp theo phải nối vào, nên bất cứ nơi nào một ddNTP được thêm vào thì chuỗi kết thúc. Mỗi chuỗi kết thúc bằng một ddNTP của base mà khuôn yêu cầu ở vị trí đó, và với đủ nhiều chuỗi thì mọi chiều dài đều được tạo ra.</p>
      <p>Mỗi ddNTP mang một thuốc nhuộm huỳnh quang riêng. Một ống mao dẫn sắp xếp các chuỗi theo chiều dài, ngắn nhất trước, và một máy dò đọc thuốc nhuộm của từng chuỗi: các màu, theo thứ tự, là trình tự, 5′→3′. Trong hình, các chuỗi đọc được ${M.READ}. Một lần chạy đọc được khoảng 700 đến 1,000 base.</p>
      <p>Dự án Hệ gene người dùng giải trình tự Sanger và được tuyên bố hoàn thành năm 2003, còn thiếu khoảng 8%; trình tự không còn khoảng trống đầu tiên ra đời năm 2022. Các phương pháp <b>thế hệ mới</b> đọc hàng trăm triệu đoạn ngắn cùng một lúc, và các phương pháp <b>đọc dài</b> (từng phân tử đơn, hàng chục nghìn base) bắc qua các đoạn lặp; các lần đọc chồng lấp được lắp ráp bằng máy tính.</p>`,
    cam: { target: [ST.sanger, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'fragments', look: {}, scene: 'sanger',
    fig: "Mọi chiều dài, được sắp xếp",
  },
  {
    kicker: '8.5', title: "Hệ gene", sub: "những gì các trình tự cho thấy",
    body: `
      <p class="lede">Các bộ gen đã được giải trình tự có kích thước từ dưới 200,000 bp ở một số vi khuẩn cộng sinh đến hơn 100 tỉ ở một số loài thực vật. Kích thước cho biết rất ít về độ phức tạp.</p>
      <table class="data">
        <tr><th>sinh vật</th><th>bộ gen</th><th>gen mã hóa protein</th></tr>
        ${M.GENOMES.map(g => `<tr><td>${g.name === 'E. coli' ? "<i>E. coli</i>" : g.name}</td><td>${M.sizeLabel(g.bp)}</td><td>khoảng ${n0(g.genes)}</td></tr>`).join('')}
      </table>
      <p>Một loài giun tròn có số gen gần bằng con người, còn cây cải dại có nhiều gen hơn. Việc kích thước bộ gen không phản ánh độ phức tạp được gọi là <b>nghịch lý giá trị C</b>: phần lớn sự khác biệt nằm ở DNA không mã hóa. Chỉ khoảng ${Math.round(M.HUMAN.coding * 1000) / 10}% bộ gen người mã hóa protein; gần một nửa có nguồn gốc từ các <b>yếu tố di truyền vận động (transposon)</b>. Phần còn lại gồm intron, vùng điều hòa, gen mã hóa RNA, và các trình tự lặp ở tâm động và đầu mút nhiễm sắc thể.</p>
      <p>So sánh các bộ gen cho thấy trình tự nào được chọn lọc tiến hóa bảo tồn, và do đó quan trọng. Bộ gen của hai người khác nhau khoảng 1 base trên ${n0(M.HUMAN.snpEvery)}, chủ yếu là các <b>đa hình đơn nucleotide</b> (SNP). Một <b>nghiên cứu liên kết toàn bộ gen (GWAS)</b> kiểm tra hàng trăm nghìn SNP để tìm những SNP phổ biến hơn ở người có một tính trạng hay bệnh; với các tính trạng số lượng như chiều cao, nó tìm ra hàng nghìn SNP, mỗi SNP có tác động nhỏ (7.7). <b>Phiên mã học</b> và <b>protein học</b> khảo sát mọi RNA và protein trong một tế bào.</p>`,
    cam: { target: [ST.genome, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'geneCount', look: {}, scene: 'genome',
    fig: "Kích thước và số gen",
  },
  {
    kicker: '8.6', title: "CRISPR và chỉnh sửa bộ gen", sub: "một hệ miễn dịch của vi khuẩn, được dùng cho mục đích mới",
    body: `
      <p class="lede">Vi khuẩn lưu các đoạn DNA của virus giữa những trình tự lặp trong bộ gen của chúng (CRISPR). Các bản sao RNA của chúng dẫn một nuclease, Cas9, đến cắt đúng virus đó khi nó quay lại.</p>
      <p>Năm 2012, Jennifer Doudna và Emmanuelle Charpentier chứng minh rằng có thể lập trình Cas9 bằng một <b>RNA dẫn đường</b> duy nhất để cắt bất kỳ DNA nào được chọn (giải Nobel Hóa học, 2020). ${M.CRISPR.guide} base của RNA dẫn đường bắt cặp với đích; vị trí cắt còn cần một <b>PAM</b>, NGG, nằm ngay sau đích trên mạch mà RNA dẫn đường không bắt cặp. Cas9 cắt cả hai mạch tại vị trí cách PAM ${M.CRISPR.cutFromPam} bp, tạo ra đầu bằng.</p>
      <p>Sau đó tế bào sửa chữa chỗ đứt (6.4). <b>Nối đầu không tương đồng</b> thường thêm hoặc làm mất vài base; trong một trình tự mã hóa, điều đó thường làm lệch khung đọc và làm bất hoạt gen, như trong hình. Nếu cung cấp một khuôn sửa chữa mang thay đổi mong muốn, <b>sửa chữa nhờ tương đồng</b> có thể chép thay đổi đó vào. Các biến thể mới hơn thay đổi một base mà không cắt cả hai mạch (chỉnh sửa base).</p>
      <p>Ứng dụng trải rộng từ làm bất hoạt gen ở các sinh vật nghiên cứu đến cây trồng và y học. Liệu pháp CRISPR đầu tiên được phê duyệt (2023) điều trị bệnh hồng cầu hình liềm (6.1), không phải bằng cách sửa đột biến mà bằng cách phá hủy một vùng tăng cường của gen <i>BCL11A</i> trong tế bào gốc máu, làm bật trở lại hemoglobin thai nhi. Chỉnh sửa phôi, vì những thay đổi này sẽ được di truyền, đặt ra những câu hỏi đạo đức vẫn chưa ngã ngũ.</p>`,
    cam: { target: [ST.crispr, 0, 0], az: 0, el: 3, dist: 28 }, lit: 'cas9', look: {}, scene: 'crispr',
    fig: "Tìm, cắt, sửa chữa",
  },
];

export const PLATES = {
  leftEnd: { text: "Đoạn bên trái sau khi EcoRI cắt. Mạch dưới của nó kéo dài ra hơn mạch trên: một đoạn nhô đơn mạch.", facts: () => [['site', M.ECORI.site], ['overhang', `5′ ${M.OVERHANG}`]] },
  rightEnd: { text: "Đoạn bên phải. Mạch trên của nó bắt đầu bằng đoạn nhô có thể bắt cặp với bất kỳ đầu EcoRI nào khác.", facts: () => [['overhang', `5′ ${M.OVERHANG}`], ["kỳ vọng cứ mỗi", `${n0(M.EXPECT_EVERY)} bp`]] },
  ecoRI: { text: "EcoRI, một dimer: nó gắn vào trình tự palindrome và cắt mỗi mạch giữa G và A.", facts: () => [['site', `${M.ECORI.site}, cắt G^AATTC`], ['palindrome', M.PALINDROME ? 'yes' : 'no']] },
  template: { text: "Phân tử mà PCR xuất phát từ đó (màu xanh). Nó vẫn ở trong ống và được sao chép ở mỗi chu kỳ.", facts: () => [["bản sao sau 30 chu kỳ", n0(M.COPIES_30)]] },
  copies: { text: "Các bản sao: mỗi bản có một mạch cũ hơn (màu mực) và một mạch được tạo ở chu kỳ sau (màu đỏ).", facts: s => { const S = M.pcrState(s.c); return [['cycle', `${S.n}`], ['copies', `${M.copies(S.n)}`]]; } },
  gelLadder: { text: "Một thang các đoạn có kích thước đã biết, dùng để đọc kích thước các đoạn khác.", facts: () => [["kích thước, bp", M.LADDER.join(', ')]] },
  gelUncut: { text: "Đoạn không bị cắt: một vạch.", facts: () => [['size', `${n0(M.INSERT.length)} bp`]] },
  gelDigest: { text: "Đoạn bị EcoRI cắt: ba vạch, vạch nhỏ nhất đi xa nhất.", facts: () => [["các đoạn, bp", M.FRAGMENTS.join(', ')], ['sum', n0(M.FRAGMENTS.reduce((a, b) => a + b, 0))]] },
  primer: { text: "Mồi mà mọi chuỗi đều bắt đầu từ đó.", facts: () => [['chains', `${M.READ.length}`]] },
  fragments: { text: "Các chuỗi với mọi độ dài, mỗi chuỗi kết thúc bằng một base dideoxy gắn thuốc nhuộm. Khi được sắp xếp, các base cuối của chúng đọc ra trình tự.", facts: () => [['read', `5′-${M.READ}-3′`]] },
  genomeSize: { text: "Kích thước bộ gen trên một thang mà mỗi vạch gấp mười lần vạch trước.", facts: () => M.GENOMES.map(g => [g.name, M.sizeLabel(g.bp)]) },
  geneCount: { text: "Gen mã hóa protein, xấp xỉ. Kích thước và số gen không tương ứng với nhau.", facts: () => M.GENOMES.map(g => [g.name, `~${n0(g.genes)}`]) },
  target: { text: "DNA cần chỉnh sửa: đích 20 bp khớp với RNA dẫn đường, rồi đến PAM.", facts: () => [['target', M.TARGET], ['PAM', M.PAM]] },
  guide: { text: "20 base của RNA dẫn đường, bắt cặp với mạch đích.", facts: () => [['length', `${M.CRISPR.guide} nt`]] },
  cas9: { text: "Cas9 giữ RNA dẫn đường. Nó cần PAM để gắn vào, rồi cắt cả hai mạch.", facts: () => [['PAM', 'NGG'], ['cut', `${M.CRISPR.cutFromPam} bp trước PAM, đầu bằng`]] },
  indel: { text: "Một cặp base thừa được thêm vào khi các đầu được nối lại: trong một gen, đó là đột biến lệch khung.", facts: s => [['stage', M.CR_STAGES[M.crStage(s.c)][1]]] },
};
