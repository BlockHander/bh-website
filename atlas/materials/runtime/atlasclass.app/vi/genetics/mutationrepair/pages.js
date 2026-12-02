// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const sci = x => { const e = Math.floor(Math.log10(x)), m = x / 10 ** e; return `${m.toFixed(1)} × 10<sup>${e}</sup>`; };
const codons = s => s.match(/.{1,3}/g).join(' ');

export const PAGES = [
  {
    kicker: "Chương 6", title: "Đột biến và sửa chữa", sub: "DNA thay đổi như thế nào, và tế bào sửa chữa nó ra sao",
    body: `
      <p class="lede">DNA được sao chép với rất ít sai sót, nhưng không phải là không có, và hằng ngày nó bị tổn thương bởi hóa chất, bức xạ và chính sự kém bền của nó. Một thay đổi trong trình tự được truyền lại là một <b>đột biến</b>.</p>
      <p>Đột biến là nguyên liệu của tiến hóa và là nguyên nhân của bệnh di truyền và ung thư. Chương này phân loại đột biến theo kích thước, từ một base đến cả bộ nhiễm sắc thể, cho thấy các nhà di truyền học đã chứng minh chúng xuất hiện ngẫu nhiên như thế nào và cách họ kiểm tra hóa chất có gây đột biến hay không, rồi theo dõi các hệ thống sửa chữa giữ tỉ lệ sai sót ở mức khoảng một trên một tỉ.</p>`,
    cam: { target: [ST.subst, 0.2, 0], az: -10, el: 8, dist: 27 }, lit: 'mrnaMut', look: {}, scene: 'subst',
    fig: "Một codon, bốn đột biến",
  },
  {
    kicker: '6.1', title: "Đột biến điểm", sub: "một base bị thay thế, thêm hoặc mất",
    body: `
      <p class="lede">Hình cho thấy phần đầu của mRNA β-globin ở người, ${codons(M.HBB)}, và protein mà nó mã hóa. Methionine đầu tiên bị cắt bỏ, nên amino acid thứ sáu là glutamate do GAG mã hóa.</p>
      <table class="data">
        <tr><th>đột biến</th><th>codon 6</th><th>protein từ vị trí đó</th></tr>
        ${M.MUTS.map(m => `<tr><td>${m.name}</td><td>${m.seq.slice(M.AT6, M.AT6 + 3)}</td><td>${m.protein.slice(6).join('-')}</td></tr>`).join('')}
      </table>
      <p>Đột biến <b>câm</b> (đồng nghĩa) đổi một codon thành codon khác mã hóa cùng amino acid, thường ở base thứ ba. Đột biến <b>sai nghĩa</b> làm đổi amino acid. GAG → GUG, glutamate thành valine, là đột biến gây bệnh hồng cầu hình liềm: valine làm hemoglobin khử oxy dính vào nhau thành các sợi dài, bẻ cong hồng cầu thành hình liềm. Đột biến <b>vô nghĩa</b> tạo ra codon dừng và làm protein bị cụt. Chèn hoặc mất một số base không phải là bội của ba là <b>đột biến lệch khung</b>: mọi codon phía sau đều bị đọc sai khung, thường cho đến khi gặp một codon dừng.</p>
      <p>Thay thế base có hai loại. <b>Chuyển đổi (transition)</b> thay một purine bằng một purine (A ↔ G) hoặc một pyrimidine bằng một pyrimidine (C ↔ T). <b>Chuyển đảo (transversion)</b> thay một purine bằng một pyrimidine hoặc ngược lại. Trong ${M.SUBS.length} thay đổi có thể có, ${M.N_TRANSITIONS} là chuyển đổi và ${M.N_TRANSVERSIONS} là chuyển đảo, vậy mà chuyển đổi lại phổ biến hơn trong các bộ gen thật: những cặp bắt cặp sai gây ra chúng khớp với chuỗi xoắn hơn.</p>
      <p>Đột biến <b>thuận</b> làm thay đổi kiểu dại; đột biến <b>nghịch</b> (hồi biến) khôi phục nó. Một đột biến <b>ức chế</b> ở nơi khác che giấu tác động của đột biến đầu tiên mà không hoàn tác nó.</p>`,
    cam: { target: [ST.subst, 0.2, 0], az: 0, el: 3, dist: 26 }, lit: 'protein', look: {}, scene: 'subst',
    fig: "Câm, sai nghĩa, vô nghĩa, lệch khung",
  },
  {
    kicker: '6.2', title: "Đột biến xảy ra ngẫu nhiên", sub: "thí nghiệm dao động (fluctuation test)",
    body: `
      <p class="lede">Vi khuẩn bị phơi nhiễm virus chẳng bao lâu có các tế bào kháng. Virus gây ra tính kháng, hay các thể đột biến kháng đã có sẵn từ trước? Năm 1943, Salvador Luria và Max Delbrück trả lời bằng một phép kiểm tra phương sai.</p>
      <p>Nếu virus cảm ứng tính kháng, mọi nuôi cấy có cùng kích thước sẽ cho số khuẩn lạc kháng gần như nhau, chỉ khác nhau do ngẫu nhiên, nên phương sai sẽ gần với giá trị trung bình. Nếu đột biến xảy ra ngẫu nhiên trong lúc sinh trưởng, một nuôi cấy có đột biến xuất hiện sớm sẽ đầy các hậu duệ kháng (một <b>jackpot</b>), còn phần lớn các nuôi cấy không có: phương sai cao hơn trung bình rất nhiều.</p>
      <p>Hình dùng số liệu giả định theo mô hình mà họ tìm thấy. Hai mươi nuôi cấy riêng biệt, mỗi nuôi cấy được trải với phage: trung bình ${M.mean(M.CULTURES)}, phương sai ${Math.round(M.variance(M.CULTURES))}. Hai mươi mẫu lấy từ một nuôi cấy lớn: trung bình ${M.mean(M.SAMPLES)}, phương sai ${M.variance(M.SAMPLES).toFixed(1)}, đúng như mong đợi chỉ từ việc lấy mẫu. Các đột biến đã có trước khi có virus. Joshua và Esther Lederberg cho thấy điều tương tự vào năm 1952 bằng cách cấy chuyển bản sao: các khuẩn lạc kháng nằm ở cùng những vị trí trên các bản sao của một đĩa chưa từng tiếp xúc với chọn lọc.</p>
      <p>Các nuôi cấy cũng cho biết <b>tần số đột biến</b>. Đột biến xuất hiện ngẫu nhiên, nên số đột biến trong mỗi nuôi cấy tuân theo phân bố Poisson, và tỉ lệ nuôi cấy không có đột biến nào là P₀ = e<sup>−m</sup>. Ở đây P₀ = ${M.CULTURES.filter(x => x === 0).length}/${M.CULTURES.length}, nên m = −ln ${M.P0} = ${M.M_MUT.toFixed(2)} đột biến mỗi nuôi cấy. Chia cho ${sci(M.FLUCT.cells)} tế bào mà mỗi nuôi cấy đạt tới, tần số khoảng ${sci(M.MU)} trên mỗi lần phân bào.</p>`,
    cam: { target: [ST.fluct - 0.4, -0.6, 0], az: 0, el: 3, dist: 27 }, lit: 'cultures', look: {}, scene: 'fluct',
    fig: "Jackpot so với nhiễu do lấy mẫu",
  },
  {
    kicker: '6.3', title: "Tác nhân gây đột biến", sub: "và thử nghiệm Ames",
    body: `
      <p class="lede">Đột biến xuất hiện mà không có nguyên nhân bên ngoài là đột biến <b>tự phát</b>: lỗi trong sao chép, các dạng hiếm của base, và tổn thương như mất một base hay khử amin của C thành U. Một <b>tác nhân gây đột biến</b> làm tăng tần số này.</p>
      <table class="data">
        <tr><th>loại</th><th>ví dụ</th><th>tác động</th></tr>
        ${M.MUTAGENS.map(([k, e, w]) => `<tr><td>${k}</td><td>${e}</td><td>${w}</td></tr>`).join('')}
      </table>
      <p>Hầu hết các chất gây ung thư đều là tác nhân gây đột biến, nên Bruce Ames xây dựng một thử nghiệm nhanh dựa trên điều đó. Các chủng <i>Salmonella</i> có đột biến ở một gen <i>his</i> không thể tạo histidine và không sinh trưởng nếu thiếu nó. Khi được trải trên môi trường chỉ có một lượng vết histidine, chúng chỉ tạo khuẩn lạc nếu một tế bào đột biến ngược trở lại thành <i>his</i><sup>+</sup>. Một số chủng hồi biến do thay thế base, số khác do lệch khung, nên thử nghiệm cho biết một hóa chất gây ra loại nào.</p>
      <p>Nhiều hóa chất chỉ trở thành tác nhân gây đột biến sau khi enzyme gan xử lý chúng, nên người ta thêm dịch chiết gan chuột (S9). Trong các đĩa giả định của hình, đối chứng có ${M.AMES.control} khuẩn lạc hồi biến còn hóa chất thử nghiệm có ${M.AMES.test}, nhiều gấp ${M.FOLD.toFixed(2)} lần. Một quy tắc thông dụng coi kết quả là dương tính khi gấp ${M.AMES.rule} lần đối chứng trở lên, và tăng theo liều lượng.</p>`,
    cam: { target: [ST.ames, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'testPlate', look: {}, scene: 'ames',
    fig: "Thể hồi biến: đối chứng và thử nghiệm",
  },
  {
    kicker: '6.4', title: "Sửa chữa DNA", sub: "hiệu đính, sửa chữa bắt cặp sai, cắt bỏ",
    body: `
      <p class="lede">Polymerase chọn đúng base trong phần lớn trường hợp; nhiều hệ thống đến sau bắt được phần lớn những gì nó bỏ sót.</p>
      <table class="data">
        <tr><th>bước</th><th>sai sót trên mỗi base</th></tr>
        ${M.FIDELITY.map(([s, r]) => `<tr><td>${s}</td><td>khoảng 10<sup>${Math.log10(r)}</sup></td></tr>`).join('')}
      </table>
      <p><b>Hiệu đính:</b> exonuclease 3′→5′ của polymerase loại bỏ base sai vừa được thêm vào. <b>Sửa chữa bắt cặp sai</b> sửa các cặp base sai còn lại sau sao chép. Ở <i>E. coli</i>, MutS tìm ra chỗ bắt cặp sai, và mạch mới được nhận biết vì nó chưa được methyl hóa tại các vị trí GATC, nên base của mạch cũ được giữ lại.</p>
      <p><b>Đảo ngược trực tiếp</b> hoàn tác tổn thương tại chỗ: photolyase cắt các dimer thymine nhờ ánh sáng, và một methyltransferase lấy nhóm alkyl ra khỏi O⁶-methylguanine. <b>Sửa chữa bằng cắt bỏ base</b> bắt đầu bằng một glycosylase loại bỏ một base bị tổn thương, chẳng hạn uracil. <b>Sửa chữa bằng cắt bỏ nucleotide</b>, như trong hình, xử lý những tổn thương lớn làm biến dạng chuỗi xoắn, chẳng hạn <b>dimer thymine</b> do tia UV tạo ra. Ở <i>E. coli</i>, các protein UvrABC cắt mạch bị tổn thương ở cả hai phía, cách nhau ${M.NER.cut[1] - M.NER.cut[0]} nucleotide; một helicase loại bỏ đoạn đó, DNA polymerase I lấp chỗ khuyết dùng mạch còn lại làm khuôn, và ligase nối kín. Người cắt bỏ 24 đến 32 nucleotide với các protein khác; những người thiếu một trong số chúng mắc bệnh <b>khô da nhiễm sắc tố (xeroderma pigmentosum)</b>, cực kỳ nhạy cảm với ánh nắng và dễ bị ung thư da.</p>
      <p>Đứt cả hai mạch được nối lại bằng <b>nối đầu không tương đồng</b>, có thể làm mất vài base, hoặc bằng <b>tái tổ hợp tương đồng</b>, dùng chromatid chị em làm khuôn. Các lỗi di truyền trong sửa chữa bắt cặp sai gây hội chứng Lynch; lỗi trong tái tổ hợp (BRCA1, BRCA2) gây ung thư vú và buồng trứng.</p>`,
    cam: { target: [ST.repair, 0.6, 0], az: 0, el: 3, dist: 26 }, lit: 'patch', look: {}, scene: 'repair',
    fig: "Sửa chữa bằng cắt bỏ nucleotide",
  },
  {
    kicker: '6.5', title: "Sắp xếp lại nhiễm sắc thể", sub: "mất đoạn, lặp đoạn, đảo đoạn, chuyển đoạn",
    body: `
      <p class="lede">Các đột biến lớn hơn làm thay đổi cấu trúc nhiễm sắc thể. Hình đánh dấu các đoạn của nó từ A đến G, với tâm động nằm giữa D và E.</p>
      <table class="data">
        <tr><th>kiểu sắp xếp lại</th><th>thứ tự mới</th></tr>
        ${M.MODES.map(m => `<tr><td>${m.name}</td><td>${m.order.replace('|', '•').replace(/[a-z]/g, c => `<b>${c.toUpperCase()}</b>`)}</td></tr>`).join('')}
      </table>
      <p><b>Mất đoạn</b> làm mất một đoạn; mất đoạn lớn thường có hại ngay cả ở thể dị hợp, vì một liều một bản sao không đủ cho một số gen. Hội chứng mèo kêu (cri-du-chat) là mất đoạn ở nhánh ngắn của nhiễm sắc thể số 5. <b>Lặp đoạn</b> lặp lại một đoạn. Các gen được lặp tự do thay đổi, và các họ gen như họ globin đã hình thành theo cách đó.</p>
      <p><b>Đảo đoạn</b> quay một đoạn ngược lại (chữ đậm trong bảng). Đảo đoạn <b>không chứa tâm động</b> nằm trong một nhánh; đảo đoạn <b>chứa tâm động</b> bao gồm cả tâm động và có thể làm thay đổi chiều dài các nhánh. Đảo đoạn không làm mất gì, nhưng ở thể dị hợp, một trao đổi chéo bên trong vòng tạo ra các giao tử thiếu hoặc thừa đoạn, nên đời con tái tổ hợp bị mất đi và các gen trong đoạn đảo được di truyền cùng nhau.</p>
      <p><b>Chuyển đoạn</b> chuyển một đoạn sang nhiễm sắc thể khác. Trong chuyển đoạn tương hỗ, hai nhiễm sắc thể trao đổi đầu cho nhau. Nhiễm sắc thể Philadelphia, sự trao đổi giữa nhiễm sắc thể 9 và 22, dung hợp <i>BCR</i> với <i>ABL</i> và gây bệnh bạch cầu dòng tủy mạn tính. Chuyển đoạn Robertson dung hợp hai nhiễm sắc thể tâm đầu tại tâm động của chúng; nó là nguyên nhân của một vài phần trăm trường hợp hội chứng Down.</p>`,
    cam: { target: [ST.rearr, 0.3, 0], az: 0, el: 3, dist: 26 }, lit: 'moved', look: {}, scene: 'rearr',
    fig: "Năm kiểu sắp xếp của một nhiễm sắc thể",
  },
  {
    kicker: '6.6', title: "Lệch bội và đa bội", sub: "thay đổi về số lượng nhiễm sắc thể",
    body: `
      <p class="lede">Sinh vật trong hình có ${M.PLOIDY.n} loại nhiễm sắc thể. Một thể lưỡng bội bình thường có hai chiếc mỗi loại, 2<i>n</i> = ${M.count(0)}.</p>
      <table class="data">
        <tr><th>bộ nhiễm sắc thể đồ</th><th>nhiễm sắc thể</th><th>số lượng</th></tr>
        ${M.KARYO.map((k, i) => `<tr><td>${k.name}</td><td>${k.label}</td><td>${M.count(i)}</td></tr>`).join('')}
      </table>
      <p><b>Lệch bội</b> là thêm hoặc mất từng nhiễm sắc thể riêng lẻ, thường do <b>không phân li</b>, khi các nhiễm sắc thể tương đồng hoặc các chromatid chị em không tách nhau trong giảm phân. Ở người, phần lớn các trường hợp gây chết trước khi sinh. Hội chứng Down là thể ba nhiễm sắc thể 21 (${M.HUMAN.trisomy21} nhiễm sắc thể), và nguy cơ tăng mạnh theo tuổi của người mẹ. Hội chứng Turner là 45,X (${M.HUMAN.turner}), thể một duy nhất sống được ở người. Hội chứng Klinefelter là 47,XXY (${M.HUMAN.klinefelter}). Thừa hoặc thiếu nhiễm sắc thể X được dung nạp tốt hơn nhiễm sắc thể thường vì tất cả trừ một nhiễm sắc thể X đều bị bất hoạt.</p>
      <p><b>Đa bội</b> thêm cả bộ nhiễm sắc thể. Hiện tượng này hiếm ở động vật nhưng phổ biến ở thực vật: <b>thể tự đa bội</b> nhân đôi các bộ của chính nó; <b>thể dị đa bội</b> kết hợp các bộ của hai loài. Lúa mì làm bánh mì là thể dị lục bội của ba loài tổ tiên, 2<i>n</i> = ${M.WHEAT.ploidy}<i>x</i> = ${M.WHEAT.ploidy * M.WHEAT.x}. Thể tam bội thường bất thụ, vì ba bộ không thể chia đều trong giảm phân: đó là lý do chuối thường (3<i>x</i> = ${M.BANANA.ploidy * M.BANANA.x}) và dưa hấu không hạt không có hạt.</p>`,
    cam: { target: [ST.ploidy, 0.3, 0], az: 0, el: 3, dist: 25 }, lit: 'karyotype', look: {}, scene: 'ploidy',
    fig: "Đa bội nguyên, lệch bội, đa bội",
  },
];

export const PLATES = {
  mrnaMut: { text: "Chín codon đầu tiên của mRNA β-globin. Các base bị thay đổi được vẽ đậm hơn.", facts: s => { const m = M.MUTS[M.mutAt(s.c)]; return [['mutation', m.name], ["codon 6", m.seq.slice(M.AT6, M.AT6 + 3)]]; } },
  protein: { text: "Các amino acid mà mRNA mã hóa, mỗi amino acid một hạt; màu đỏ ở nơi đột biến đã làm thay đổi.", facts: s => { const m = M.MUTS[M.mutAt(s.c)]; return [['protein', m.protein.join('-')]]; } },
  cultures: { text: "Các khuẩn lạc kháng thuốc từ 20 nuôi cấy riêng biệt (giả định): phần lớn không có, một vài jackpot.", facts: () => [['mean', `${M.mean(M.CULTURES)}`], ['variance', `${Math.round(M.variance(M.CULTURES))}`], ["các nuôi cấy không có khuẩn lạc kháng", `${M.CULTURES.filter(x => x === 0).length} of ${M.CULTURES.length}`]] },
  samples: { text: "Các khuẩn lạc kháng thuốc từ 20 mẫu của một nuôi cấy (giả định): chỉ có nhiễu do lấy mẫu.", facts: () => [['mean', `${M.mean(M.SAMPLES)}`], ['variance', M.variance(M.SAMPLES).toFixed(1)]] },
  control: { text: "Đĩa đối chứng: Salmonella his⁻ không thêm hóa chất. Mỗi khuẩn lạc là một thể hồi biến tự phát.", facts: () => [['colonies', `${M.AMES.control}`]] },
  testPlate: { text: "Đĩa có hóa chất thử nghiệm và dịch chiết gan.", facts: () => [['colonies', `${M.AMES.test}`], ["lần so với đối chứng", M.FOLD.toFixed(2)]] },
  dnaRepair: { text: "DNA đang được sửa chữa: mạch bị tổn thương ở trên, mạch khuôn nguyên vẹn ở dưới.", facts: s => [['stage', M.NER_STAGES[M.nerStage(s.c)][1]]] },
  dimer: { text: "Hai thymine liền kề bị tia UV nối thành một dimer cyclobutane. Nó làm cong chuỗi xoắn và chặn sao chép.", facts: () => [["được tạo ra bởi", "tia UV"]] },
  excised: { text: "Đoạn bị cắt ra quanh dimer và được helicase loại bỏ.", facts: () => [['length', `${M.NER.cut[1] - M.NER.cut[0]} nucleotide (E. coli)`]] },
  patch: { text: "DNA mới (màu đỏ) do DNA polymerase I tạo từ mạch nguyên vẹn, rồi được ligase nối kín.", facts: s => [['stage', M.NER_STAGES[M.nerStage(s.c)][1]]] },
  segments: { text: "Các đoạn của nhiễm sắc thể, từ A đến G, với tâm động (màu mực) giữa D và E.", facts: s => [['arrangement', M.MODES[M.rearrAt(s.c)].name]] },
  moved: { text: "Các đoạn bị sắp xếp lại làm thay đổi: nhân đôi, quay ngược, hoặc nằm cạnh một chỗ khuyết.", facts: s => { const m = M.MODES[M.rearrAt(s.c)]; return [['order', m.order.replace('|', '•')], ["chứa tâm động", M.pericentric(m.order) ? 'yes' : 'no']]; } },
  karyotype: { text: "Các nhiễm sắc thể của tế bào, sắp xếp theo loại: ba loại, và số bản sao của mỗi loại.", facts: s => { const k = M.karyoAt(s.c); return [['karyotype', `${M.KARYO[k].name}, ${M.KARYO[k].label}`], ['chromosomes', `${M.count(k)}`]]; } },
  extra: { text: "Nhiễm sắc thể thừa của thể ba: ba bản sao của nhiễm sắc thể số 2, do không phân li.", facts: () => [["ví dụ ở người", `thể ba nhiễm sắc thể 21, ${M.HUMAN.trisomy21} nhiễm sắc thể`]] },
};
