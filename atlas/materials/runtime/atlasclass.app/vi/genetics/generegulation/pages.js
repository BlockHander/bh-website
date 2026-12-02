// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every rule and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const yes = b => b ? '+' : '−';

export const PAGES = [
  {
    kicker: "Chương 5", title: "Điều hòa gene", sub: "bật và tắt gene",
    body: `
      <p class="lede">Mọi tế bào trong cơ thể bạn đều có cùng các gene. Một tế bào gan và một neuron khác nhau vì chúng dùng những gene khác nhau, và một vi khuẩn sống sót nhờ bật gene khi cần và tắt khi không cần.</p>
      <p>Hầu hết sự điều hòa tác động lên phiên mã: các protein gắn gần một gene quyết định RNA polymerase có bắt đầu ở đó hay không. Chương này bắt đầu với hệ thống nơi điều đó được làm sáng tỏ lần đầu, operon <i>lac</i> của <i>E. coli</i>, rồi chuyển sang cơ chế suy giảm, các trình tăng cường ở sinh vật nhân thực, và các dấu ấn biểu sinh mà tế bào truyền cho các thế hệ con cháu.</p>`,
    cam: { target: [ST.lac - 0.6, 0.4, 0], az: -10, el: 8, dist: 26 }, lit: 'repressor', look: {}, scene: 'lac',
    fig: "Operon lac",
  },
  {
    kicker: '5.1', title: "Operon lac", sub: "điều khiển âm bởi một protein ức chế",
    body: `
      <p class="lede"><i>E. coli</i> chỉ tạo các enzyme dùng lactose khi có lactose. François Jacob và Jacques Monod giải thích điều đó năm 1961.</p>
      <p>Ba gene, <i>lacZ</i> (β-galactosidase, enzyme phân cắt lactose), <i>lacY</i> (permease, đưa lactose vào) và <i>lacA</i> (transacetylase), nằm cạnh nhau và được phiên mã cùng nhau, từ một promoter, thành một mRNA. Các gene chịu cùng một sự điều khiển như vậy tạo thành một <b>operon</b>.</p>
      <p>Bên cạnh chúng, <i>lacI</i> luôn tạo ra <b>protein ức chế Lac</b>. Protein ức chế gắn vào <b>vùng vận hành</b>, một trình tự chồng lên promoter, và chặn RNA polymerase. Operon bị tắt.</p>
      <p>Khi lactose đi vào, một ít được chuyển thành <b>allolactose</b>, <b>chất cảm ứng</b>. Nó gắn vào protein ức chế và làm đổi hình dạng để protein nhả vùng vận hành ra. RNA polymerase phiên mã <i>lacZYA</i>. Khi lactose đã dùng hết, protein ức chế lại gắn vào.</p>
      <table class="data">
        <tr><th>gene hoặc vị trí</th><th>nó là gì</th></tr>
        ${M.GENES.map(g => `<tr><td>${g.length > 1 ? `<i>${g}</i>` : g}</td><td>${M.PRODUCTS[g] ?? (g === 'P' ? 'promoter' : 'operator')}</td></tr>`).join('')}
      </table>
      <p>Đây là điều khiển <b>âm</b>: chất điều hòa tắt phiên mã, và chất cảm ứng tắt chất điều hòa. Trong phòng thí nghiệm thường dùng IPTG, chất cảm ứng operon mà không bị phân giải.</p>`,
    cam: { target: [ST.lac - 0.6, 0.4, 0], az: 0, el: 3, dist: 25 }, lit: 'lactose', look: {}, scene: 'lac',
    fig: "Lactose kéo protein ức chế ra",
  },
  {
    kicker: '5.2', title: "Thể đột biến và thể lưỡng bội từng phần", sub: "cis và trans",
    body: `
      <p class="lede">Jacob và Monod làm sáng tỏ các thành phần bằng cách đưa một bản sao thứ hai của vùng <i>lac</i> vào tế bào trên một plasmid F′, tạo ra một thể lưỡng bội từng phần, và hỏi đột biến nào là trội.</p>
      <p>Một sản phẩm khuếch tán được, như một protein, có thể tác động lên một trong hai bản sao: nó tác động theo kiểu <b>trans</b>. Một vị trí trên DNA chỉ tác động lên các gene trên cùng phân tử của nó: theo kiểu <b>cis</b>.</p>
      <table class="data">
        <tr><th>kiểu gene</th><th>β-gal, không có chất cảm ứng</th><th>có chất cảm ứng</th></tr>
        ${M.MERO.map(g => { const k = M.parse(g); return `<tr><td>${M.pretty(g)}</td><td>${yes(M.betaGal(k, false))}</td><td>${yes(M.betaGal(k, true))}</td></tr>`; }).join('')}
      </table>
      <p><b><i>I</i><sup>−</sup></b> không tạo protein ức chế, nên operon luôn bật, <b>cấu thành</b>. Với <i>I</i><sup>+</sup> ở bản sao kia, nó lại trở nên cảm ứng được: protein ức chế tốt khuếch tán sang. <i>I</i><sup>−</sup> là lặn, và <i>lacI</i> tác động theo kiểu trans.</p>
      <p><b><i>O</i><sup>c</sup></b> không gắn được protein ức chế, nên operon của chính nó luôn bật. Trong hình, nhiễm sắc thể mang <i>O</i><sup>c</sup> với một <i>Z</i> hỏng, còn F′ mang một operon bình thường: khi không có chất cảm ứng thì hoàn toàn không tạo ra β-galactosidase. <i>O</i><sup>c</sup> chỉ giải phóng các gene nằm cạnh nó. Vùng vận hành tác động theo kiểu cis, như một vị trí trên DNA vẫn thế.</p>
      <p><b><i>I</i><sup>s</sup></b> tạo ra một protein ức chế không gắn được chất cảm ứng, nên nó không bao giờ nhả ra: operon không bao giờ được cảm ứng, kể cả khi có <i>I</i><sup>+</sup>. Một đột biến trội, tác động theo kiểu trans, làm tắt một gene vĩnh viễn là dấu hiệu của một protein ức chế.</p>`,
    cam: { target: [ST.mero - 0.6, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'chromo', look: {}, scene: 'mero',
    fig: "Oᶜ chỉ tác động lên bản sao của chính nó",
  },
  {
    kicker: '5.3', title: "Ức chế dị hóa", sub: "điều khiển dương bởi CAP",
    body: `
      <p class="lede">Khi có cả glucose và lactose, <i>E. coli</i> dùng glucose trước. Promoter <i>lac</i> yếu, và nó cần một chất hoạt hóa để hoạt động tốt.</p>
      <p>Chất hoạt hóa là <b>CAP</b> (catabolite activator protein, còn gọi là CRP). Nó chỉ gắn vào DNA ngay phía trước promoter <i>lac</i> khi nó giữ <b>AMP vòng</b>, và nó giúp RNA polymerase gắn vào. Sự vận chuyển glucose giữ cAMP ở mức thấp; khi glucose cạn, cAMP tăng lên.</p>
      <table class="data">
        <tr><th>glucose</th><th>lactose</th><th>cAMP</th><th>lacZYA</th></tr>
        ${M.CONDS.map(c => `<tr><td>${yes(c.glucose)}</td><td>${yes(c.lactose)}</td><td>${c.cAMP}</td><td>${c.say}</td></tr>`).join('')}
      </table>
      <p>Hai công tắc, hai tín hiệu. Protein ức chế trả lời “có lactose không?” và CAP trả lời “có thứ gì tốt hơn không?” Operon chỉ bật hoàn toàn khi có lactose mà không có glucose. Đây là điều khiển <b>dương</b>: chất điều hòa, khi hoạt động, bật phiên mã.</p>
      <p>Khi nuôi trên hỗn hợp, các tế bào cho thấy hai pha sinh trưởng, với một khoảng dừng ở giữa khi chúng chuyển đổi: <b>sinh trưởng hai pha (diauxie)</b> của Monod (1941), quan sát đã mở đầu toàn bộ nghiên cứu này.</p>`,
    cam: { target: [ST.cap, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'capBars', look: {}, scene: 'cap',
    fig: "Glucose và lactose cùng nhau",
  },
  {
    kicker: '5.4', title: "Suy giảm", sub: "operon trp đọc chính đoạn dẫn đầu của nó",
    body: `
      <p class="lede">Operon <i>trp</i> tạo các enzyme cho tryptophan, và nó phải tắt khi tryptophan dồi dào. Một protein ức chế làm một phần việc này: nó chỉ gắn vào vùng vận hành khi giữ tryptophan. Charles Yanofsky tìm ra một cơ chế điều khiển thứ hai hoạt động qua dịch mã.</p>
      <p>Trước gene đầu tiên, <i>trpE</i>, mRNA có một <b>đoạn dẫn đầu</b> gồm ${M.TRP.leader} nucleotide với bốn vùng có thể bắt cặp: 1 với 2, 2 với 3, hoặc 3 với 4. Kẹp tóc 3:4, theo sau là các U, là một <b>trình tự kết thúc</b>. Vùng 1 mã hóa một peptide dẫn đầu gồm ${M.TRP.peptide.length} amino acid với hai tryptophan liên tiếp, ở các vị trí ${M.TRP_W.join(' and ')}.</p>
      <p>Ở vi khuẩn, ribosome bắt đầu dịch mã đoạn dẫn đầu khi nó vẫn đang được tạo ra, ngay sau polymerase:</p>
      <table class="data">
        <tr><th>tryptophan</th><th>ribosome</th><th>kẹp tóc</th><th>kết quả</th></tr>
        <tr><td>dồi dào</td><td>đọc qua vùng 1, che vùng 2</td><td>3:4</td><td>phiên mã dừng</td></tr>
        <tr><td>khan hiếm</td><td>dừng lại ở các codon Trp trong vùng 1</td><td>2:3</td><td>không có trình tự kết thúc: <i>trpEDCBA</i> được tạo ra</td></tr>
      </table>
      <p>Ribosome là bộ cảm biến: nó chỉ chờ ở các codon Trp khi tRNA<sup>Trp</sup> đã gắn amino acid khan hiếm. Sự ức chế và sự suy giảm cùng nhau làm sản lượng của operon thay đổi hàng trăm lần. Sự suy giảm cần phiên mã và dịch mã diễn ra đồng thời, nên đó là mánh riêng của vi khuẩn.</p>`,
    cam: { target: [ST.trp, 0.3, 0], az: 0, el: 3, dist: 23 }, lit: 'leader', look: {}, scene: 'trp',
    fig: "Kẹp tóc nào hình thành",
  },
  {
    kicker: '5.5', title: "Điều hòa ở sinh vật nhân thực", sub: "trình tăng cường và các tổ hợp",
    body: `
      <p class="lede">Gene của sinh vật nhân thực phần lớn tắt trừ khi được hoạt hóa, và các công tắc của chúng có thể ở rất xa.</p>
      <p><b>Trình tăng cường</b> là các vị trí trên DNA gắn các chất hoạt hóa và tăng phiên mã, nằm ở phía trước, phía sau hoặc trong một intron, theo cả hai chiều, đôi khi rất xa: trình tăng cường chi của gene <i>Sonic hedgehog</i> nằm cách nó khoảng một triệu cặp base. Đoạn DNA ở giữa uốn thành vòng, nên chất hoạt hóa trên trình tăng cường chạm vào phức hợp <b>Mediator</b> và RNA polymerase II ở promoter.</p>
      <p>Các chất hoạt hóa có một vùng gắn DNA và một vùng hoạt hóa, có thể được hoán đổi giữa các protein mà vẫn hoạt động. Nhiều chất tuyển các enzyme làm mở chromatin. Các protein ức chế gắn vào <b>trình tự im lặng</b>. <b>Trình tự cách ly</b> giữ cho một trình tăng cường không với tới gene sai.</p>
      <p>Sự điều khiển mang tính <b>tổ hợp</b>: một gene bật trong các tế bào có tổ hợp đúng của vài nhân tố, nên vài nghìn nhân tố phiên mã có thể xác định hàng trăm loại tế bào.</p>
      <p>Sau phiên mã, sự điều khiển vẫn tiếp tục: exon nào được cắt nối (4.3), mRNA tồn tại bao lâu, nó có được dịch mã hay không. Các RNA nhỏ làm phần lớn việc này. Một <b>microRNA</b> dài khoảng 22 nucleotide dẫn một phức hợp protein (RISC) đến các mRNA mà nó khớp một phần và ức chế chúng. Andrew Fire và Craig Mello chứng minh năm 1998 rằng RNA mạch kép làm im lặng một gene khớp với nó (can thiệp RNA), và Victor Ambros cùng Gary Ruvkun tìm thấy microRNA đầu tiên, <i>lin-4</i>, ở giun vào năm 1993.</p>`,
    cam: { target: [ST.enh, 0.4, 0], az: 0, el: 3, dist: 26.5 }, lit: 'activator', look: {}, scene: 'enh',
    fig: "Trình tăng cường uốn vòng đến promoter",
  },
  {
    kicker: '5.6', title: "Biểu sinh học", sub: "những dấu ấn mà tế bào truyền lại",
    body: `
      <p class="lede">Một số trạng thái của gene, bật hoặc tắt, được sao chép khi tế bào phân chia dù trình tự DNA không đổi. Những dấu ấn di truyền được này là <b>biểu sinh</b>.</p>
      <p><b>Methyl hóa DNA:</b> các nhóm methyl trên cytosine trong các cặp CG, thường làm im lặng gene. Sau khi nhân đôi, một enzyme đọc các nhóm methyl của mạch cũ và methyl hóa mạch mới cho khớp, nên kiểu mẫu được di truyền. <b>Dấu ấn histone:</b> acetyl hóa làm lỏng chromatin và đi cùng với hoạt động; một số methyl hóa làm nó nén chặt lại.</p>
      <p><b>Bất hoạt X.</b> Động vật có vú cái có hai nhiễm sắc thể X, con đực có một. Năm 1961, Mary Lyon đề xuất rằng sớm trong phôi, mỗi tế bào tắt ngẫu nhiên một X, và mọi tế bào con cháu của nó giữ nguyên chiếc X bị tắt đó. X im lặng bị nén lại thành <b>thể Barr</b>: một tế bào có <i>n</i> nhiễm sắc thể X có <i>n</i> − 1 thể Barr. Một RNA dài không mã hóa, <i>Xist</i>, phủ lên chiếc X mà nó xuất phát và làm im lặng chiếc X đó.</p>
      <p>Hình là một con mèo dị hợp tử về một gene màu lông liên kết X, <i>X</i><sup>O</sup> (cam) và <i>X</i><sup>o</sup> (đen). Mỗi mảng là dòng vô tính của một tế bào phôi; trong hình, ${Math.round(M.ORANGE_SHARE * 100)}% bộ lông có màu cam. (Mèo tam thể thật còn có đốm trắng do một gene khác.) Mèo tam thể gần như toàn là mèo cái; những con đực hiếm gặp là XXY.</p>
      <p><b>In dấu bộ gene:</b> một số ít gene chỉ biểu hiện từ bản sao của một bên bố hoặc mẹ, được thiết lập bằng methyl hóa trong trứng hoặc tinh trùng. Ở chuột và người, <i>Igf2</i> biểu hiện từ nhiễm sắc thể của bố và <i>H19</i> từ nhiễm sắc thể của mẹ. Mất bản sao của bố ở một vùng của nhiễm sắc thể 15 gây hội chứng Prader–Willi; mất bản sao của mẹ gây hội chứng Angelman.</p>`,
    cam: { target: [ST.xi, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'coat', look: {}, scene: 'xi',
    fig: "Bất hoạt X ngẫu nhiên",
  },
];

export const PLATES = {
  lacDNA: { text: "Vùng lac: lacI với promoter riêng của nó, rồi promoter, vùng vận hành và ba gene của operon.", facts: () => M.GENES.filter(g => M.PRODUCTS[g]).map(g => [g, M.PRODUCTS[g]]) },
  repressor: { text: "Protein ức chế Lac, một tetramer. Trên vùng vận hành, nó chặn phiên mã; khi có chất cảm ứng gắn vào, nó nhả ra.", facts: s => [["trên vùng vận hành", M.lacState(s.c).off > 0.5 ? 'no' : 'yes']] },
  lactose: { text: "Allolactose, được tạo từ lactose, gắn vào protein ức chế và làm đổi hình dạng của nó.", facts: s => [['lactose', M.lacState(s.c).lactose > 0.5 ? 'present' : 'absent']] },
  rnapLac: { text: "RNA polymerase phiên mã lacZ, lacY và lacA thành một mRNA.", facts: s => [['transcribing', M.lacState(s.c).tx ? 'yes' : 'no']] },
  chromo: { text: "Vùng lac của nhiễm sắc thể: I⁺ Oᶜ Z⁻. Vùng vận hành của nó không gắn được protein ức chế, nên lacZ hỏng của nó được phiên mã liên tục.", facts: () => [['genotype', "I⁺ Oᶜ Z⁻"], ['makes', "protein không hoạt động, luôn luôn"]] },
  fprime: { text: "Vùng lac của plasmid F′: bình thường, nên bị ức chế cho đến khi thêm chất cảm ứng.", facts: s => [['genotype', "I⁺ O⁺ Z⁺"], ['inducer', M.induced(s.c) ? 'present' : 'absent']] },
  meroRep: { text: "Protein ức chế từ cả hai gene lacI khuếch tán khắp tế bào và có thể gắn vào bất kì O⁺ nào, nhưng không gắn được Oᶜ.", facts: () => [['acts', "theo kiểu trans"]] },
  enzyme: { text: "Những gì hai gene lacZ tạo ra: protein không hoạt động màu xám từ Z⁻, β-galactosidase màu đỏ từ Z⁺.", facts: s => [['β-galactosidase', M.betaGal(M.parse(M.FIG_MERO), M.induced(s.c)) ? 'made' : 'none']] },
  capBars: { text: "Sự phiên mã lacZYA trong bốn điều kiện: chỉ cao khi có lactose và không có glucose.", facts: () => M.CONDS.map(c => [`glucose ${yes(c.glucose)}, lactose ${yes(c.lactose)}`, c.say.split(':')[0]]) },
  signals: { text: "Glucose (trắng), lactose (xám) và CAP–cAMP (xanh dương), chỉ gắn gần promoter khi glucose đã hết.", facts: () => [["có glucose", "cAMP thấp"], ["không có glucose", "cAMP cao"]] },
  leader: { text: "Đoạn dẫn đầu trp: vùng 1 (màu mực, với hai codon Trp), 2 (xanh dương), 3 (đỏ) và 4 (xám). 3:4 là trình tự kết thúc; 2:3 ngăn nó hình thành.", facts: s => { const S = M.trpState(s.c); return [['tryptophan', S.mode === 'high' ? 'plenty' : 'scarce'], ['hairpin', S.h34 > 0.5 ? '3:4' : S.h23 > 0.5 ? '2:3' : 'forming']]; } },
  trpRibo: { text: "Ribosome dịch mã peptide dẫn đầu ngay sau polymerase. Nơi nó dừng quyết định kẹp tóc nào hình thành.", facts: () => [["peptide dẫn đầu", M.TRP.peptide], ["Trp ở vị trí", M.TRP_W.join(', ')]] },
  trpPol: { text: "RNA polymerase tạo đoạn dẫn đầu. Một kẹp tóc 3:4 làm nó nhả ra.", facts: s => [['outcome', M.trpState(s.c).end]] },
  enhDNA: { text: "DNA có một trình tăng cường ở rất xa phía trước promoter. Đoạn DNA ở giữa uốn thành vòng.", facts: () => [["trình tăng cường đến promoter", "có thể ~10⁶ bp"]] },
  activator: { text: "Một chất hoạt hóa trên trình tăng cường. Qua vòng DNA, nó với tới Mediator và polymerase.", facts: s => [['bound', M.enhState(s.c).bind > 0.5 ? 'yes' : 'no']] },
  machinery: { text: "RNA polymerase II, các nhân tố phiên mã chung và Mediator ở promoter.", facts: s => [['transcribing', M.enhState(s.c).tx ? 'yes' : 'no']] },
  coat: { text: "Bộ lông: màu cam ở nơi X hoạt động của tế bào mang allele cam, màu đen ở nơi nó mang allele đen.", facts: () => [['cells', `${M.PATCH.cells.length}`], ['orange', `${Math.round(M.ORANGE_SHARE * 100)}%`], ["các tế bào sáng lập", `${M.XI.founders}`]] },
  nucleus: { text: "Một nhân của bộ lông: một X hoạt động, chiếc kia nén lại thành thể Barr.", facts: () => [["Thể Barr, XX", `${M.BARR(2)}`], ['XXX', `${M.BARR(3)}`], ['XY', `${M.BARR(1)}`]] },
};
