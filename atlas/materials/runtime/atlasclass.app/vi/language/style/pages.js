// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every passage is quoted verbatim from a public-domain text fetched for this chapter (URL beside it);
// sentences without a source were written for Atlas and the page says so. Figure words and weights come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

// a passage, set off, with its source on the line below
const q = (t, who) => `<blockquote>${t}<span class="who">${who}</span></blockquote>`;
const E = M.EXAM, J = M.JOINTS, C = M.COMPARE;
const PAINE = "Thomas Paine, <i>The American Crisis</i>, No. I, December 1776";   // https://www.gutenberg.org/cache/epub/3741/pg3741.txt
const DOUG = "Frederick Douglass, <i>Narrative of the Life of Frederick Douglass</i>, 1845, chapter VI";   // https://www.gutenberg.org/cache/epub/23/pg23.txt
const FDR33 = "Franklin D. Roosevelt, first inaugural address, March 4, 1933";   // https://www.presidency.ucsb.edu/documents/inaugural-address-8
const FDR41 = "Franklin D. Roosevelt, address to Congress, December 8, 1941";   // https://www.presidency.ucsb.edu/documents/address-congress-requesting-declaration-war-with-japan
const JFK = "John F. Kennedy, inaugural address, January 20, 1961";   // https://www.presidency.ucsb.edu/documents/inaugural-address-2
const EMER = "Ralph Waldo Emerson, “Self-Reliance,” 1841";   // https://www.gutenberg.org/cache/epub/2944/pg2944.txt
const WALDEN = "Henry David Thoreau, <i>Walden</i>, 1854";   // https://www.gutenberg.org/cache/epub/205/pg205.txt
const SWIFT = "Jonathan Swift, <i>A Modest Proposal</i>, 1729";   // https://www.gutenberg.org/cache/epub/1080/pg1080.txt
const scaleTable = `<table class="data"><tr><th>từ</th><th>sắc thái (connotation)</th></tr>${M.SCALE.map(s => `<tr><td>${s.w}</td><td>${M.feel(s.c)}</td></tr>`).join('')}</table>`;
const jointTable = `<table class="data"><tr><th>dấu</th><th>điều nó nói về hai phần</th></tr>${J.map(j => `<tr><td>${j.mark} (${j.sign.trim()})</td><td>${j.job}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Chương 4", title: 'Style', sub: "cách chọn từ, phép so sánh, cú pháp và dấu câu",
    body: `
      <p class="lede">Two writers can make the same claim and sound nothing alike. The difference is <b>style</b>: the mix of word choice, syntax and conventions a writer uses.</p>
      <p>The figure runs one sentence, written for Atlas, through all three. A single word changes, “approved” to “forced through”, and the council goes from doing its job to bullying. The dependent clause moves from the front to the back. The comma marks where the opening clause ends, and goes when the clause moves.</p>
      <p>The course frames every one of these as a choice. Its enduring understanding for style: the rhetorical situation informs the strategic stylistic choices that writers make. A writer picks a word, a comparison or a sentence shape because of the audience, the purpose and the moment. Your job, reading, is to explain the choice by its effect on that audience; writing, it is to make choices that serve your own purpose.</p>
      <p>This chapter covers the four style skills in order: word choice and comparisons, clauses and how they combine, and grammar and punctuation.</p>
      <p>On the exam, style is two of the eight skill categories in the multiple-choice section: ${E.stlRead} of it reading style, ${E.stlWrite} writing style. In the essays, analysis of style is part of row B, and row C (sophistication) can be earned by “employing a style that is consistently vivid and persuasive.”</p>`,
    cam: { target: [ST.row, 1.4, 0], az: -8, el: 18, dist: 46 }, lit: 'word', look: {}, scene: 'row',
    fig: "Một câu, ba loại lựa chọn",
  },
  {
    kicker: "7.A · nghĩa gốc và nghĩa hàm ý", title: "Cách chọn từ (diction): một từ có nghĩa gì, và gợi điều gì", sub: "nghĩa gốc, nghĩa hàm ý và cảm nhận của người đọc về người viết",
    body: `
      <p class="lede">Từ có cả <b>nghĩa gốc (denotation)</b>, tức nghĩa trong từ điển, và <b>nghĩa hàm ý (connotation)</b>, tức cảm xúc và liên tưởng đi kèm.</p>
      <p>Hình đặt năm từ cùng một nghĩa gốc (${M.DENOTE}) lên một thang. Gọi ai đó là thrifty là khen họ; gọi họ là stingy là buộc tội họ cùng một thói quen. Một từ nằm ở đâu là do phán đoán của người đọc, nhưng thứ tự thì không phải bàn:</p>
      ${scaleTable}
      <p><b>Diction</b> là cách chọn từ của người viết. Paine mở đầu bài <i>Crisis</i> đầu tiên, viết khi quân đội Washington rút lui qua New Jersey, bằng hai cụm từ nổi tiếng:</p>
      ${q("THESE are the times that try men’s souls. The summer soldier and the sunshine patriot will, in this crisis, shrink from the service of their country; but he that stands it now, deserves the love and thanks of man and woman.", PAINE)}
      <p>Về nghĩa gốc, a summer soldier là người phục vụ vào mùa hè. Nghĩa hàm ý mới làm nên tác dụng: người chỉ phục vụ khi việc còn dễ. “Sunshine patriot” nói điều tương tự về lòng yêu nước, và “shrink” khiến cuộc rút lui trở nên nhỏ nhen và hèn nhát.</p>
      <p>Việc sửa bản thảo cho thấy rõ nhất cách chọn từ. Cục Lưu trữ Quốc gia giữ bản nháp đánh máy của Roosevelt cho thông điệp chiến tranh: dòng đầu đọc là “a date which will live in world history.” Ông đã sửa bằng tay. Bài phát biểu ông đọc:</p>
      ${q("Yesterday, December 7, 1941—a date which will live in infamy—the United States of America was suddenly and deliberately attacked by naval and air forces of the Empire of Japan.", FDR41)}
      <p>Cả hai phiên bản đều chỉ rằng ngày đó sẽ được nhớ. Chỉ “infamy” nói rằng nó sẽ được nhớ vì nỗi ô nhục, và đặt nỗi ô nhục ấy lên Nhật Bản.</p>`,
    cam: { target: [ST.scale, 1.2, 0], az: -6, el: 18, dist: 50 }, lit: 'pointer', look: {}, scene: 'scale',
    fig: "Một nghĩa, năm cảm xúc",
  },
  {
    kicker: "7.A · từ miêu tả và từ chính xác", title: "Từ miêu tả và từ chính xác", sub: "những bổ ngữ đứng về một phía; những từ chỉ để lại một cách hiểu",
    body: `
      <p class="lede">Từ miêu tả, như tính từ và trạng từ, làm hai việc cùng lúc: chúng hạn định hoặc bổ nghĩa cho điều chúng miêu tả, và truyền đạt quan điểm của người viết về điều đó.</p>
      <p>Roosevelt có thể nói Trân Châu Cảng bị tấn công. Ông nói nó bị tấn công “suddenly and deliberately.” “Suddenly” miêu tả; “deliberately” buộc tội. Sau đó trong cùng bài phát biểu, ông yêu cầu Quốc hội tuyên chiến “since the unprovoked and dastardly attack by Japan.” Hai tính từ quyết định ý nghĩa đạo đức của sự kiện trước khi Quốc hội bỏ phiếu.</p>
      <p>Cách chọn từ <b>chính xác (precise)</b> giảm bớt sự nhầm lẫn và có thể giúp người đọc nhận ra quan điểm của người viết. Một từ mơ hồ để người đọc tự chọn giữa các nghĩa; một từ chính xác chọn thay họ. Hình thử ba động từ trong một câu, viết riêng cho Atlas: “The school ___ phones in class.”</p>
      <ul>${M.PRECISE.verbs.map(v => `<li>“${v.w}”: ${v.n.length === 1 ? "một cách hiểu" : `${v.n.length} readings`} (${v.n.map(i => M.PRECISE.readings[i]).join('; ')})</li>`).join('')}</ul>
      <p>Người viết tranh luận về quy định cần người đọc biết đó là quy định nào. “Changed” giấu điều đó; “banned” nêu rõ, và nêu rõ cả lập trường của người viết.</p>
      <p>Khi phân tích cách chọn từ, hãy trích từ đó, nói nó gợi điều gì ngoài nghĩa gốc, và nói điều đó giúp gì cho lập luận: “deliberately” biến một cuộc tấn công thành một tội ác, khiến chiến tranh trở thành một sự đáp trả chứ không phải một lựa chọn.</p>`,
    cam: { target: [ST.precise - 0.3, 2.6, 0], az: -8, el: 16, dist: 58 }, lit: 'verb', look: {}, scene: 'precise',
    fig: "Một động từ mơ hồ, một động từ chính xác",
  },
  {
    kicker: "7.A · giọng điệu", title: "Giọng điệu (tone): thái độ của người viết", sub: "được suy ra từ cách chọn từ và nghĩa hàm ý của chúng",
    body: `
      <p class="lede"><b>Giọng điệu (tone)</b> của người viết là thái độ hay cảm xúc của họ về một chủ đề, được truyền đạt qua cách chọn từ và phong cách viết.</p>
      <p>Người đọc suy ra giọng điệu từ cách chọn từ, và đặc biệt từ nghĩa hàm ý tích cực, tiêu cực hay khác của các từ. Roosevelt nhậm chức vào tháng 3 năm 1933, khi các ngân hàng sụp đổ khắp cả nước:</p>
      ${q(M.FDR33, FDR33)}
      <p>Hình cân chín từ và cụm từ của đoạn trên một cán cân: ${M.TONE_POS} có nghĩa hàm ý tích cực (truth, boldness, endurance, revival), ${M.TONE_NEG} có nghĩa hàm ý tiêu cực (shrinking, terror, paralysis). Đòn cân nghiêng về phía tự tin. Đó là giọng điệu: thẳng thắn và kiên quyết. Ông gọi tên nỗi sợ, rồi gạt nó đi là “nameless, unreasoning, unjustified.”</p>
      <p>Hãy gọi tên giọng điệu bằng những từ chính xác, như đề thi làm. Không phải “positive” mà là <i>resolute</i>, <i>reverent</i>, <i>admiring</i>, <i>urgent</i>; không phải “negative” mà là <i>indignant</i>, <i>contemptuous</i>, <i>sardonic</i>, <i>grave</i>, <i>wry</i>. Và nói rõ hướng về điều gì: Roosevelt tự tin về quốc gia và khinh thường nỗi sợ.</p>
      <p>Các trọng lượng trong hình là phán đoán của người đọc, không phải số đo. Điều làm một nhận định về giọng điệu mạnh là dẫn chứng: những từ được trích, và điều chúng gợi ra.</p>`,
    cam: { target: [ST.tone, 5.0, 0], az: -6, el: 10, dist: 56 }, lit: 'positive', look: {}, scene: 'tone',
    fig: "Những từ được cân thành một giọng điệu",
  },
  {
    kicker: "7.A · chuyển giọng điệu", title: "Chuyển giọng điệu, và sự mỉa mai (irony)", sub: "khi thái độ đổi hướng, và khi nó nói điều ngược lại",
    body: `
      <p class="lede">Những chuyển giọng điệu của người viết từ phần này sang phần khác của văn bản có thể cho thấy việc người viết giới hạn, tinh chỉnh hoặc xem xét lại quan điểm của mình về một chủ đề.</p>
      <p>Douglass miêu tả Sophia Auld, bà chủ mới của ông ở Baltimore, như lần đầu ông biết bà (lược bớt một số câu):</p>
      ${q(`${M.SHIFT.slice(0, M.HINGE).map(s => s.t).join(' … ')}<br><br>${M.SHIFT.slice(M.HINGE).map(s => s.t).join(' ')}`, DOUG)}
      <p>Hình vẽ giọng điệu thành một đường chạy trên bảy câu. Nó ấm áp, rồi đổi hướng ở bản lề, “But, alas!”, và đi xuống. Sự chuyển đó chính là lập luận: chế độ nô lệ đã làm bà hư hỏng. Cùng gương mặt, giọng nói và ánh mắt trở lại ở câu cuối, mỗi thứ đều đổi khác (“that cheerful eye … that voice … that angelic face”), nên người đọc thấy sự thay đổi xảy ra với một con người.</p>
      <p>Hãy tìm các chuyển đổi ở những từ như <i>but</i>, <i>yet</i>, <i>still</i>, <i>however</i>, ở một đoạn mới, và ở chỗ cách chọn từ đổi văn phong.</p>
      <p><b>Mỉa mai (irony)</b>: người viết có thể báo hiệu một quan điểm phức tạp hoặc mỉa mai qua các lựa chọn phong cách. Sự mỉa mai có thể nảy sinh từ khoảng cách giữa một lập luận và kì vọng hay giá trị của người đọc. Swift đề nghị người nghèo Ireland bán con làm thức ăn, bằng giọng của một nhà hoạch định điềm tĩnh, vì lợi ích chung:</p>
      ${q("I shall now therefore humbly propose my own thoughts, which I hope will not be liable to the least objection.", SWIFT)}
      <p>“Humbly” và “not … the least objection” là cách chọn từ của một người biết điều. Đề nghị đó thì quái đản. Khoảng cách giữa giọng lịch sự và nỗi kinh hoàng chính là đòn công kích: nhằm vào một xã hội vốn đã coi người nghèo là hàng hóa.</p>`,
    cam: { target: [ST.shift - 0.8, 2.2, 0], az: -6, el: 14, dist: 58 }, lit: 'hinge', look: {}, scene: 'shift',
    fig: "Giọng điệu đổi hướng ở “But, alas!”",
  },
  {
    kicker: "7.A · phép so sánh", title: "Phép so sánh: simile, ẩn dụ, loại suy", sub: "mang điều người đọc biết sang điều họ chưa biết",
    body: `
      <p class="lede">Một phép so sánh đặt chủ đề của người viết cạnh một điều người đọc đã biết, để cảm xúc của họ về điều quen thuộc truyền sang.</p>
      <ul>
        <li>Một <b>simile</b> ${C[0].how}: “${C[0].text}” (${C[0].who}). Hình bắc một tấm ván từ địa ngục sang chế độ chuyên chế, và phẩm chất được mang qua là điều Paine muốn độc giả cảm thấy về cuộc chiến: đó là cuộc đấu chống lại một thứ xấu xa, và nó sẽ kéo dài.</li>
        <li>Một <b>ẩn dụ (metaphor)</b> ${C[1].how}: “${C[1].text}, in which the members agree, for the better securing of his bread to each shareholder, to surrender the liberty and culture of the eater” (${C[1].who}). Xã hội thôi là một cộng đồng mà trở thành một doanh nghiệp đổi tự do của bạn lấy bữa trưa.</li>
        <li>Một <b>loại suy (analogy)</b> ${C[2].how}: “${C[2].text} …” (${C[2].who}). Hình tách cả hai thành cùng một mẫu gồm những phần nhỏ không chịu đứng yên.</li>
      </ul>
      <p>Khóa học cũng xếp giai thoại vào các phép so sánh: một câu chuyện ngắn đại diện cho trường hợp lớn hơn.</p>
      <p>Phép so sánh hiệu quả phải được người đọc chia sẻ và hiểu để thúc đẩy mục đích của người viết. Độc giả của Thoreau năm 1854 biết Liên bang Đức, một liên minh lỏng lẻo gồm hàng chục bang với biên giới thay đổi; hầu hết độc giả ngày nay phải tra cứu, và phép loại suy mất sức mạnh. Roosevelt năm 1933 có thể nói “the money changers have fled from their high seats in the temple of our civilization” với những người nghe biết câu chuyện Phúc Âm về việc Chúa Giêsu đuổi họ đi.</p>
      <p>Để phân tích một phép so sánh: gọi tên hai vật, gọi tên phẩm chất được mang qua, nói vì sao phẩm chất đó phục vụ mục đích với người đọc ấy.</p>`,
    cam: { target: [ST.compare, 2.6, 0], az: -8, el: 14, dist: 54 }, lit: 'bridge', look: {}, scene: 'compare',
    fig: "Điều gì đi qua cây cầu",
  },
  {
    kicker: "7.A · cú pháp", title: "Cú pháp: độ dài, mô hình và thứ tự", sub: "song song, lặp lại, đối lập, câu ngắn, câu hỏi",
    body: `
      <p class="lede"><b>Cú pháp (syntax)</b> là cách sắp xếp từ thành cụm từ, mệnh đề và câu. Giống như cách chọn từ, nó mang giọng điệu.</p>
      <ul>
        <li><b>Cấu trúc song song (parallel structure)</b> cho các ý có sức nặng ngang nhau cùng một dạng ngữ pháp. Kennedy: “we shall pay any price, bear any burden, meet any hardship, support any friend, oppose any foe to assure the survival and the success of liberty” (${JFK}). Trong hình, năm cụm là năm hàng cùng một khuôn. Mô hình này khiến lời cam kết nghe như trọn vẹn, và “any”, lặp lại, khiến nó không có giới hạn.</li>
        <li><b>Lặp lại (repetition)</b> ở đầu các câu liên tiếp (anaphora) tạo áp lực. Roosevelt, ngày sau vụ Trân Châu Cảng: “Last night Japanese forces attacked Hong Kong. Last night Japanese forces attacked Guam. Last night Japanese forces attacked the Philippine Islands.” Mỗi câu là một cuộc tấn công mới; sự lặp lại biến chúng thành một chiến dịch.</li>
        <li><b>Đối lập (antithesis)</b> đặt các ý trái ngược trong dạng song song. Douglass: “What he most dreaded, that I most desired. What he most loved, that I most hated.” Một <b>chiasmus</b> đảo thứ tự ở lần thứ hai: “ask not what your country can do for you—ask what you can do for your country.” Hình bắt chéo các từ tương ứng.</li>
        <li><b>Độ dài câu</b>. Sau những câu dài, một câu ngắn giáng mạnh. Roosevelt: “Hostilities exist.”</li>
        <li><b>Câu hỏi tu từ (rhetorical questions)</b> khiến người đọc phải trả lời. Emerson: “Is it so bad then to be misunderstood?” Ông trả lời bằng một danh sách những người bị hiểu lầm: Pythagoras, Socrates, Jesus, Luther, Copernicus, Galileo, Newton.</li>
        <li><b>Thứ tự đảo (inverted order)</b> đặt sức nặng vào chỗ không ngờ. Roosevelt: “But always will our whole Nation remember the character of the onslaught against us.”</li>
      </ul>
      <p>Trong đề thi, đừng dừng lại ở việc gọi tên biện pháp. Hãy nói mô hình đó làm gì: sức nặng ngang nhau, dồn tích, đối lập, nhấn mạnh.</p>`,
    cam: { target: [ST.parallel + 0.2, 2.4, 0], az: -6, el: 14, dist: 62 }, lit: 'repeat', look: {}, scene: 'parallel',
    fig: "Năm cụm, một khuôn",
  },
  {
    kicker: "7.B · mệnh đề độc lập và mệnh đề phụ thuộc", title: "Mệnh đề độc lập và mệnh đề phụ thuộc", sub: "điều có thể đứng một mình, và điều phải bám vào",
    body: `
      <p class="lede">Người viết diễn đạt ý tưởng trong các câu. Câu được tạo từ các mệnh đề, trong đó ít nhất một mệnh đề phải độc lập.</p>
      <p>Một <b>mệnh đề (clause)</b> là một nhóm từ có chủ ngữ và vị ngữ. Một <b>mệnh đề độc lập (independent clause)</b> có thể đứng một mình như một câu. Một <b>mệnh đề phụ thuộc (dependent clause)</b> cũng có chủ ngữ và vị ngữ, nhưng nó bắt đầu bằng một từ khiến nó dựa vào mệnh đề khác: một liên từ phụ thuộc (<i>although</i>, <i>because</i>, <i>when</i>, <i>if</i>, <i>since</i>, <i>whilst</i>) hoặc một đại từ quan hệ (<i>who</i>, <i>which</i>, <i>that</i>). Nếu chấm câu như một câu riêng, mệnh đề phụ thuộc là một <b>câu cụt (fragment)</b>.</p>
      ${q(M.CLAUSE.full, DOUG)}
      <p>Trong hình, “I was gladdened” tự đứng vững trên hai chân, với chủ ngữ và động từ của nó. “Whilst I was saddened” cũng có chủ ngữ và động từ, nhưng “whilst” móc nó vào mệnh đề chính; bị cắt rời, nó đổ. Ý chính của câu nằm trong mệnh đề độc lập: điều Douglass có được, không phải điều ông mất.</p>
      <p>Tiếp theo là bốn loại câu:</p>
      <table class="data"><tr><th>loại</th><th>mệnh đề</th></tr><tr><td>câu đơn (simple)</td><td>một mệnh đề độc lập</td></tr><tr><td>câu ghép (compound)</td><td>hai mệnh đề độc lập trở lên</td></tr><tr><td>câu phức (complex)</td><td>một mệnh đề độc lập, một hay nhiều mệnh đề phụ thuộc</td></tr><tr><td>câu ghép phức (compound-complex)</td><td>hai mệnh đề độc lập trở lên, một hay nhiều mệnh đề phụ thuộc</td></tr></table>
      <p>Khóa học yêu cầu bạn đọc và phân tích cấu trúc mệnh đề phức tạp; nó không đòi bạn viết chúng trong bài luận có giới hạn thời gian. Câu rõ ràng được điểm; câu cầu kì thì không, trừ khi chúng làm phần phân tích tốt hơn.</p>`,
    cam: { target: [ST.clauses, 1.8, 0], az: -10, el: 14, dist: 46 }, lit: 'dependent', look: {}, scene: 'clauses',
    fig: "Một mệnh đề đứng, một mệnh đề treo",
  },
  {
    kicker: "7.B · liên kết đẳng lập và phụ thuộc", title: "Liên kết đẳng lập và phụ thuộc", sub: "các ý ngang nhau, và một ý chính cùng điều kiện của nó",
    body: `
      <p class="lede">Liên kết phụ thuộc và đẳng lập được dùng để diễn đạt mối quan hệ dự định giữa các ý trong một câu.</p>
      <p><b>Liên kết đẳng lập (coordination)</b> nối các mệnh đề ngang hàng, bằng một liên từ đẳng lập (<i>for, and, nor, but, or, yet, so</i>) hoặc dấu chấm phẩy. Người viết thường dùng nó để minh họa sự cân bằng hay bình đẳng giữa các ý. <b>Liên kết phụ thuộc (subordination)</b> khiến một mệnh đề phụ thuộc vào mệnh đề khác. Người viết thường dùng nó để minh họa sự mất cân bằng hay bất bình đẳng: mệnh đề độc lập mang ý chính, mệnh đề phụ thuộc mang điều kiện, nguyên nhân, thời gian hay sự nhượng bộ của nó.</p>
      <p>Hình đặt hai mệnh đề, viết riêng cho Atlas, lên hai bệ, và đặt một chiếc mũ đỏ lên ý chính:</p>
      <ul>${M.BAL_STATES.map(b => `<li>“${b.text}” Ý chính: ${b.main}.</li>`).join('')}</ul>
      <p>Cùng sự việc, ba lập luận. Lập luận thứ nhất công bằng với cả hai. Lập luận thứ hai trấn an. Lập luận thứ ba cảnh báo. Mệnh đề nào là chính cho người đọc biết người viết muốn họ tin điều gì.</p>
      <p>Paine cân bằng: “Tyranny, like hell, is not easily conquered; yet we have this consolation with us, that the harder the conflict, the more glorious the triumph.” Không nửa nào thắng; khó khăn và niềm an ủi được giữ cùng nhau, đúng tâm trạng ông cần ở người lính. Douglass đặt phụ thuộc: việc mất người thầy nằm trong mệnh đề “whilst”, bài học ông rút ra từ đó nằm trong mệnh đề chính.</p>`,
    cam: { target: [ST.balance, 3.0, 0], az: -8, el: 12, dist: 46 }, lit: 'main', look: {}, scene: 'balance',
    fig: "Mệnh đề nào đứng cao hơn",
  },
  {
    kicker: "7.B · sắp xếp để nhấn mạnh", title: "Vị trí: câu tiệm tiến và câu tích lũy", sub: "mệnh đề chính nằm đâu, và câu hạ cánh ở đâu",
    body: `
      <p class="lede">Cách sắp xếp mệnh đề, cụm từ và từ trong một câu có thể nhấn mạnh ý, và cách sắp xếp các câu trong văn bản cũng vậy.</p>
      <p>Cuối câu là vị trí nhấn: điều đến sau cùng là điều người đọc mang đi. Hình dịch chuyển cùng các mảnh ghép, viết riêng cho Atlas, giữa hai thứ tự:</p>
      <ul>
        <li>Một <b>câu tiệm tiến (periodic sentence)</b> giữ mệnh đề chính đến cuối: “Through three days of rain, against every forecast, while the town slept, the dam held.” Các chi tiết tạo hồi hộp; mệnh đề chính giải tỏa nó.</li>
        <li>Một câu <b>tích lũy (cumulative)</b> (câu rời) nêu mệnh đề chính trước và để chi tiết chất đống sau nó: “The dam held through three days of rain, against every forecast, while the town slept.”</li>
      </ul>
      <p>Thông điệp chiến tranh của Roosevelt dùng thứ tự tiệm tiến để biến chiến thắng thành lời cuối:</p>
      ${q("No matter how long it may take us to overcome this premeditated invasion, the American people in their righteous might will win through to absolute victory.", FDR41)}
      <p>Bài diễn văn nhậm chức của Kennedy dùng thứ tự tích lũy để mô tả một thế hệ, từng cụm một:</p>
      ${q("Let the word go forth from this time and place, to friend and foe alike, that the torch has been passed to a new generation of Americans—born in this century, tempered by war, disciplined by a hard and bitter peace, proud of our ancient heritage …", JFK)}
      <p>Cùng logic đó áp dụng giữa các câu. Emerson kết một đoạn bằng câu ngắn nhất, dễ trích nhất: “To be great is to be misunderstood.” Hãy đặt ý bạn muốn được nhớ ở cuối câu và cuối đoạn.</p>`,
    cam: { target: [ST.order + 0.4, 1.4, 0], az: -6, el: 18, dist: 62 }, lit: 'mainclause', look: {}, scene: 'order',
    fig: "Mệnh đề chính, ở cuối hoặc ở đầu",
  },
  {
    kicker: "7.C · dấu câu nối", title: "Dấu câu thể hiện mối quan hệ", sub: "dấu chấm phẩy, dấu hai chấm, dấu gạch ngang, dấu phẩy",
    body: `
      <p class="lede">Người viết dùng dấu câu có chiến lược để thể hiện mối quan hệ giữa các ý trong một câu. Giữa hai mệnh đề, dấu câu là một nhận định về cách chúng liên hệ với nhau.</p>
      ${jointTable}
      <p>Hình nối bốn cặp mệnh đề có thật, mỗi cặp một dấu:</p>
      <ul>${J.map(j => `<li><b>${j.mark}</b>: “${j.a}${j.sign === '—' ? '—' : `${j.sign} `}${j.b} …” (${j.who})</li>`).join('')}</ul>
      <p>Dấu hai chấm của Paine là một lời hứa được giữ: mệnh đề sau nó giải thích vì sao thứ ta có được rẻ thì ta quý nhẹ. Dấu gạch ngang của Roosevelt dồn sức nặng lên ba tính từ theo sau. Dấu chấm phẩy nói rằng hai mệnh đề là đối tác ngang nhau; “yet” của Paine rồi quay mệnh đề sau chống lại mệnh đề trước.</p>
      <p>Dấu hai chấm cũng có thể mở đầu một danh sách hay một chuỗi, và Paine chất chúng lên để tăng sức mạnh:</p>
      ${q("I call not upon a few, but upon all: not on this state or that state, but on every state: up and help us; lay your shoulders to the wheel …", PAINE)}
      <p>Hai lỗi cần tránh trong bài viết của bạn: <b>lỗi nối bằng dấu phẩy (comma splice)</b>, hai mệnh đề độc lập chỉ nối bằng một dấu phẩy (“The bridge is old, it is safe”); và dấu chấm phẩy đặt trước một mệnh đề phụ thuộc (“The bridge is safe; although it is old”). Sửa lỗi thứ nhất bằng dấu chấm phẩy, dấu chấm, hoặc dấu phẩy với một liên từ; sửa lỗi thứ hai bằng dấu phẩy.</p>`,
    cam: { target: [ST.joints - 0.5, 4.2, 0], az: -6, el: 10, dist: 54 }, lit: 'colon', look: {}, scene: 'joints',
    fig: "Bốn mối nối giữa các mệnh đề",
  },
  {
    kicker: "7.C · lời xen và nhấn mạnh", title: "Dấu ngoặc đơn, dấu gạch ngang và các dấu khác", sub: "lời xen, dấu ngoặc kép, chữ nghiêng và chữ hoa",
    body: `
      <p class="lede">Dấu câu (dấu phẩy, dấu hai chấm, dấu chấm phẩy, dấu gạch ngang, dấu nối, dấu ngoặc đơn, dấu ngoặc kép hay dấu kết câu) thúc đẩy mục đích của người viết bằng cách làm rõ, tổ chức, nhấn mạnh, chỉ ra mục đích, bổ sung thông tin hoặc góp phần tạo giọng điệu.</p>
      <p><b>Thành phần xen (parenthetical elements)</b>, tuy không thiết yếu để hiểu điều chúng mô tả, ngắt câu để cung cấp thông tin bổ sung có thể đáp ứng nhu cầu của người đọc hoặc thúc đẩy mục đích của người viết. Phép thử: nhấc lời xen ra và câu vẫn đứng được. Hình làm vậy với một câu viết riêng cho Atlas, rồi đặt lời xen trở lại theo ba cách:</p>
      <ul>${M.PAREN.marks.map(m => `<li><b>${m.name}</b>: ${m.loud}</li>`).join('')}</ul>
      <p>“The new law, passed without a hearing, takes effect today” thông báo. “The new law—passed without a hearing—takes effect today” buộc tội.</p>
      <p>Paine dùng gần như mọi công cụ trong một câu:</p>
      ${q("Britain, with an army to enforce her tyranny, has declared that she has a right (not only to TAX) but “to BIND us in ALL CASES WHATSOEVER,” and if being bound in that manner, is not slavery, then is there not such a thing as slavery upon earth.", PAINE)}
      <p>Dấu phẩy tách đội quân ra; dấu ngoặc đơn tách khoản thuế ra, như thể đó là sự xúc phạm nhỏ hơn; dấu ngoặc kép cho thấy “to bind us in all cases whatsoever” là chính lời của Nghị viện (Đạo luật Tuyên bố năm 1766), nên lời buộc tội dùng chính ngôn từ của nước Anh; chữ hoa hét lên điều đó.</p>
      <p>Một số đặc điểm trình bày, như chữ nghiêng hay chữ đậm, tạo sự nhấn mạnh. Thoreau in nghiêng hai từ để một lời nghi ngờ nghe nhẹ nhàng mà lại mang nghĩa ngược lại: hầu hết mọi người “have <i>somewhat hastily</i> concluded that it is the chief end of man here to ‘glorify God and enjoy him forever.’” Dấu kết câu cũng mang giọng điệu: “Simplicity, simplicity, simplicity!”</p>`,
    cam: { target: [ST.paren, 1.8, 0], az: -8, el: 16, dist: 46 }, lit: 'aside', look: {}, scene: 'paren',
    fig: "Một lời xen, được nhấc ra rồi đặt lại",
  },
  {
    kicker: "8.C · ngữ pháp và quy ước viết", title: "Ngữ pháp và quy ước viết để rõ ràng", sub: "bổ ngữ, sự hòa hợp, quy chiếu và dạng song song",
    body: `
      <p class="lede">Grammar and mechanics that follow established conventions of language enable clear communication. An error is a place where the reader has to stop and guess.</p>
      <p><b>Modifiers</b>, whether words, phrases or clauses, qualify, clarify or specify information about the thing with which they are associated. To reduce ambiguity, modifiers should be placed closest to the word, phrase or clause they are meant to modify. The figure shows a sentence written for Atlas:</p>
      <ul>
        <li><b>Dangling</b>: “Rushing to class, my phone fell out of my bag.” The opening phrase attaches to the first noun after it, so the phone was rushing.</li>
        <li><b>Fixed</b>: “Rushing to class, I dropped my phone.” The person who rushed comes right after the phrase.</li>
        <li><b>Misplaced</b>: “The council only approved the park on Tuesday” could mean it did nothing else, or approved nothing else, or did so on no other day. Put <i>only</i> beside what it limits: “approved only the park.”</li>
      </ul>
      <p>The other conventions the exam tests:</p>
      <ul>
        <li><b>Subject–verb agreement</b>, across words in between: “The list of demands <i>was</i> long,” not “were” (the subject is <i>list</i>).</li>
        <li><b>Pronoun reference</b>: “When the mayor met the senator, she agreed” leaves two candidates for <i>she</i>. Name the person.</li>
        <li><b>Parallel form</b>: items in a series take the same grammatical form. “The plan saves money, cuts traffic, and it would be popular” breaks the pattern; “saves money, cuts traffic, and wins votes” keeps it.</li>
        <li><b>Sentence boundaries</b>: no fragments, no comma splices (see the page on punctuation that shows relationships).</li>
      </ul>`,
    cam: { target: [ST.modifier, 2.4, 0], az: -6, el: 16, dist: 46 }, lit: 'modifier', look: {}, scene: 'modifier',
    fig: "Bổ ngữ tìm đúng danh từ của nó",
  },
  {
    kicker: "8.A · phong cách của chính bạn", title: "Viết có phong cách", sub: "từ, phép so sánh và câu hợp với lập luận của bạn",
    body: `
      <p class="lede">The writing skills turn the reading skills around: strategically use words, comparisons and syntax to convey a specific tone or style in an argument, and write sentences that clearly convey ideas and arguments.</p>
      <p><b>Words.</b> Choose for denotation first, then connotation, then effect on this audience. A student draft, written for Atlas, arguing for a later school start to the school board: “The board’s ridiculous schedule is torturing students.” The connotations are strong and the audience is the board: it will stop listening. “The current schedule costs students sleep they need” makes the same claim in words the board can accept. Precise words also do the arguing: “costs sleep” is a claim you can support; “torturing” is one you cannot.</p>
      <p><b>Comparisons.</b> Use one the audience already shares, and only when it carries a quality your argument needs. Comparing a first-period class to “a meeting at 3 a.m.” works for a board of adults who work days.</p>
      <p><b>Sentences.</b> Put each main idea in an independent clause. Subordinate what is background or concession (“Although later start times cost money to schedule buses, …”). Use coordination when two ideas really are equal. End sentences and paragraphs on the point you want remembered.</p>
      <p><b>In your essays.</b> When you analyze a writer’s style (Question 2, rhetorical analysis), every observation needs three parts: the choice (quoted), its effect, and how that effect serves the writer’s purpose with that audience. “Douglass shifts from warm to bitter diction at ‘But, alas!’ so that his readers watch slavery corrupt a kind woman, and see that it harms the enslaver too.” Naming a device without the purpose earns little.</p>`,
    cam: { target: [ST.precise + 1, 2.6, 0], az: 12, el: 22, dist: 52 }, lit: 'readings', look: {}, scene: 'precise',
    fig: "Chọn từ nói đúng điều muốn nói",
  },
  {
    kicker: "7.A · câu hỏi đọc", title: "Câu hỏi đọc về phong cách", sub: "“the shift in tone”, “the parallel structure emphasizes”",
    body: `
      <p class="lede">Phần I có ${E.mcq} câu trong ${E.minutes} phút, ${E.reading} câu trong đó về các đoạn đọc. Câu hỏi phong cách chỉ cho bạn một từ, một câu hay một mô hình và hỏi nó làm gì.</p>
      <p>Các dạng đề thường gặp:</p>
      <ul>
        <li>“The writer’s use of the word ‘___’ (line 12) primarily serves to …”</li>
        <li>“The shift in tone in the third paragraph reflects …”</li>
        <li>“The parallel structure of lines 20–23 emphasizes …”</li>
        <li>“In context, lines 30–34 (‘…’) could be used to support which claim about the writer’s tone?”</li>
        <li>“The writer places the dependent clause at the beginning of the sentence most likely to …”</li>
      </ul>
      <p>Một phương pháp:</p>
      <ol>
        <li><b>Tìm nó và đọc lại các câu quanh nó.</b> Nghĩa hàm ý của một từ và ý nghĩa của một chuyển đổi phụ thuộc vào ngữ cảnh.</li>
        <li><b>Tự gọi tên lựa chọn</b> trước khi nhìn các đáp án: “warm diction turning dark”, “three parallel clauses”, “a concession first”.</li>
        <li><b>Nối nó với mục đích.</b> Đáp án đúng nêu một chức năng trong đoạn này: nhấn mạnh, đối lập, nhượng bộ, buộc tội.</li>
      </ol>
      <p>Cách các đáp án sai được dựng: một mô tả đúng nhưng chức năng sai; một từ chỉ giọng điệu quá cực đoan so với dẫn chứng (<i>furious</i> trong khi văn bản là <i>disappointed</i>); đúng một nửa (phần đầu của chuyển đổi nhưng không phải phần sau); một nhận định mà đoạn văn không bao giờ nêu.</p>`,
    cam: { target: [ST.shift - 0.4, 2.2, 0], az: 10, el: 20, dist: 58 }, lit: 'toneline', look: {}, scene: 'shift',
    fig: "Nơi thái độ đổi hướng",
  },
  {
    kicker: "8.A · câu hỏi viết", title: "Câu hỏi viết về phong cách", sub: "“which version best”, “which punctuation”",
    body: `
      <p class="lede">${E.writing} câu còn lại của Phần I cho bạn một bản nháp của học sinh, với các câu đánh số, và yêu cầu bạn sửa nó như người viết sẽ làm.</p>
      <p>Các dạng đề thường gặp:</p>
      <ul>
        <li>“In sentence 4 (reproduced below), which of the following versions of the underlined text best conveys the writer’s concern … ?” với “(as it is now)” là đáp án (A).</li>
        <li>“The writer wants to combine sentences 6 and 7. Which version best shows that the second idea is a result of the first?”</li>
        <li>“Which choice most effectively maintains the formal tone of the passage?”</li>
        <li>“The writer wants to emphasize the final example. Which punctuation …?”</li>
      </ul>
      <p>Một phương pháp, khi hình thử từng phiên bản vào chỗ trống:</p>
      <ol>
        <li><b>Đọc mục tiêu trong đề bài trước.</b> Mỗi câu đều nêu một mục tiêu: một giọng điệu, một mối quan hệ, một sự nhấn mạnh, một mục đích. Đó là phép thử duy nhất quan trọng; cả bốn phiên bản đều có thể đúng ngữ pháp.</li>
        <li><b>Thử từng phiên bản với mục tiêu.</b> Phiên bản nói quá nhiều (thêm một luận điểm) hoặc quá ít (mất mối quan hệ) đều loại, dù đọc xuôi tai.</li>
        <li><b>Giữ “(as it is now)” trong cuộc.</b> Đó là một lựa chọn thật, và đôi khi bản gốc là phiên bản tốt nhất.</li>
        <li><b>Khớp với bản nháp.</b> Phiên bản đúng hợp với người đọc, văn phong và mạch lập luận của người viết.</li>
      </ol>`,
    cam: { target: [ST.slot, 1.2, 1.4], az: -6, el: 30, dist: 44 }, lit: 'versions', look: {}, scene: 'slot',
    fig: "Phiên bản phù hợp",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cyc = (s, k, n) => M.cycle(s, k, n).k;
export const PLATES = {
  sentence: { text: "Một câu, viết riêng cho Atlas: một mệnh đề phụ thuộc, một dấu phẩy và một mệnh đề độc lập.", facts: s => [['now', M.rowStep(M.U(s, 'row'))]] },
  depclause: { text: "Mệnh đề phụ thuộc: một chủ ngữ và một động từ (“the debate ended”), nhưng “after” khiến nó dựa vào mệnh đề chính. Nó có thể đứng đầu hoặc cuối.", facts: () => [['words', M.ROW.dep.join(' ')]] },
  word: { text: "Cách chọn từ: cùng một hành động, hai thái độ. “Approved” trung tính; “forced through” buộc tội.", facts: s => [['now', M.rowU(M.U(s, 'row')).flip > 0.5 ? M.ROW.swap : M.ROW.main[M.ROW.at]]] },
  rowcomma: { text: "Dấu phẩy sau mệnh đề phụ thuộc mở đầu đánh dấu nơi nó kết thúc và mệnh đề chính bắt đầu.", facts: s => [['shown', M.rowU(M.U(s, 'row')).comma > 0.5 ? "có: mệnh đề đứng đầu" : "không: mệnh đề đứng cuối"]] },
  scale: { text: "Một thang nghĩa hàm ý, từ tiêu cực qua trung tính đến tích cực. Vị trí là phán đoán của người đọc; thứ tự mới là điều quan trọng.", facts: () => M.SCALE.map(w => [w.w, M.feel(w.c)]) },
  denotation: { text: "Nghĩa gốc: nghĩa trong từ điển mà cả năm từ cùng có.", facts: () => [['meaning', M.DENOTE]] },
  cards: { text: "Năm từ, một nghĩa gốc. Mỗi từ mang một thái độ khác nhau với người được miêu tả.", facts: () => [['words', M.SCALE.map(w => w.w).join(', ')]] },
  pointer: { text: "Từ đang được cân, và nơi nghĩa hàm ý của nó nằm.", facts: s => { const w = M.SCALE[cyc(s, 'scale', M.SCALE.length)]; return [['word', w.w], ['connotation', M.feel(w.c)]]; } },
  psentence: { text: "Một câu viết riêng cho Atlas, với động từ còn để trống.", facts: () => [['frame', `${M.PRECISE.before} ___ ${M.PRECISE.after}`]] },
  verb: { text: "Động từ. Một động từ mơ hồ để người đọc tự chọn giữa các cách hiểu; một động từ chính xác chọn thay họ.", facts: s => { const v = M.PRECISE.verbs[cyc(s, 'precise', M.PRECISE.verbs.length)]; return [['verb', v.w], ['readings', `${v.n.length} of ${M.PRECISE.readings.length}`]]; } },
  readings: { text: "Điều người đọc có thể hiểu câu này nghĩa là gì.", facts: () => M.PRECISE.readings.map((r, i) => [`${i + 1}`, r]) },
  balance: { text: "Một cán cân cho giọng điệu: nghĩa hàm ý tích cực một bên, tiêu cực bên kia. Độ nghiêng là thái độ, theo phán đoán của người đọc.", facts: s => { const n = M.toneN(M.U(s, 'tone')); return [['weighed', `${n} of ${M.TONE_W.length}`], ['net', `${M.toneNet(n)}`]]; } },
  positive: { text: "Những từ có nghĩa hàm ý tích cực trong bài nhậm chức đầu tiên của Roosevelt: truth, boldness, endurance, revival.", facts: () => M.TONE_W.filter(t => t.v > 0).map(t => ['', t.w]) },
  negative: { text: "Những từ có nghĩa hàm ý tiêu cực: điều Roosevelt nêu ra để gạt bỏ.", facts: () => M.TONE_W.filter(t => t.v < 0).map(t => ['', t.w]) },
  passage: { text: "Bảy câu trong Narrative của Douglass, chương VI, mỗi khối dài bằng câu của nó (một số câu ở giữa được lược bỏ).", facts: s => { const k = Math.min(M.SHIFT.length - 1, Math.floor(M.shiftU(M.U(s, 'shift')) * M.SHIFT.length)); return [['reading', `sentence ${k + 1}`], ['', M.SHIFT[k].t]]; } },
  hinge: { text: "“But, alas!”: câu mà giọng điệu chuyển từ ngưỡng mộ sang đau buồn và buộc tội.", facts: () => [['sentence', `${M.HINGE + 1} of ${M.SHIFT.length}`], ['', M.SHIFT[M.HINGE].t]] },
  toneline: { text: "Giọng điệu như người đọc nghe thấy, ấm áp phía trên đường và tối phía dưới. Một phán đoán của người đọc, được vẽ ra.", facts: () => [["trước bước ngoặt", "ngưỡng mộ, ấm áp"], ['after', "cay đắng, đau buồn"]] },
  cmpbase: { text: "Hai thứ cạnh nhau: chủ đề của người viết và điều người đọc đã biết.", facts: s => { const c = C[cyc(s, 'compare', C.length)]; return [['subject', c.a], ['familiar', c.b]]; } },
  subject: { text: "Chủ đề: điều người viết muốn người đọc nhìn khác đi.", facts: s => [['now', C[cyc(s, 'compare', C.length)].a]] },
  image: { text: "Vật quen thuộc: các phẩm chất của nó, và cảm xúc của người đọc về nó, là điều được truyền sang.", facts: s => [['now', C[cyc(s, 'compare', C.length)].b]] },
  bridge: { text: "Bản thân phép so sánh: simile nói like, ẩn dụ nói is, loại suy mang cả một mối quan hệ sang phía bên kia.", facts: s => { const c = C[cyc(s, 'compare', C.length)]; return [['kind', c.name], ['', `“${c.text}”`], ['source', c.who]]; } },
  parallel: { text: "Cấu trúc song song: năm cụm trong một dạng ngữ pháp, động từ + “any” + danh từ.", facts: () => M.PAR.map((g, i) => [`${i + 1}`, g.join(' ')]) },
  repeat: { text: "Từ lặp “any”: nó khiến lời cam kết không có giới hạn.", facts: () => [['times', `${M.PAR.length}`]] },
  chiasmus: { text: "Đối lập với thứ tự đảo (chiasmus): “your country” và “you” đổi chỗ cho nhau.", facts: () => [['first', M.CHI.a.join(' ')], ['second', M.CHI.b.join(' ')]] },
  ground: { text: "Đứng một mình: điều một câu phải làm được.", facts: () => [['needs', "ít nhất một mệnh đề độc lập"]] },
  independent: { text: "Mệnh đề độc lập: một chủ ngữ và một động từ, và không có gì khiến nó dựa vào mệnh đề khác. Nó có thể là một câu riêng.", facts: () => [['clause', M.CLAUSE.main.join(' ')]] },
  dependent: { text: "Mệnh đề phụ thuộc: một chủ ngữ và một động từ, nhưng “whilst” khiến nó phụ thuộc vào mệnh đề chính. Đứng riêng, nó là câu cụt.", facts: s => { const p = M.clauseU(M.U(s, 'clauses')); return [['clause', M.CLAUSE.dep.join(' ')], ['now', p.drop > 0.5 && p.back < 0.5 ? "bị cắt rời: một câu cụt" : 'attached']]; } },
  pedestals: { text: "Mỗi mệnh đề nặng bao nhiêu trong câu: ngang nhau khi đẳng lập, không ngang nhau khi phụ thuộc.", facts: s => [['now', M.BAL_STATES[cyc(s, 'balance', M.BAL_STATES.length)].text]] },
  clausepair: { text: "Hai ý độc lập, viết riêng cho Atlas.", facts: () => [['first', M.BAL.a], ['second', M.BAL.b]] },
  main: { text: "Ý chính: mệnh đề mà câu khẳng định nhiều nhất. Khi phụ thuộc, nó là mệnh đề độc lập.", facts: s => [["ý chính", M.BAL_STATES[cyc(s, 'balance', M.BAL_STATES.length)].main]] },
  conj: { text: "Từ nối: liên từ đẳng lập giữ các mệnh đề ngang nhau; liên từ phụ thuộc xếp hạng chúng.", facts: () => [['coordinating', "for, and, nor, but, or, yet, so"], ['subordinating', "although, because, when, if, since, while"]] },
  orderline: { text: "Câu từ chữ đầu đến chữ cuối. Cuối câu là vị trí nhấn.", facts: s => [['order', M.orderW(M.U(s, 'order')) < 0.5 ? 'periodic' : 'cumulative']] },
  mainclause: { text: "Mệnh đề chính, một mệnh đề độc lập. Ở cuối, nó là sự giải tỏa; ở đầu, nó là khung cho điều theo sau.", facts: () => [['clause', M.ORDER.main]] },
  modifiers: { text: "Các bổ ngữ: hai cụm từ và một mệnh đề phụ thuộc, thêm chi tiết.", facts: () => M.ORDER.mods.map((m, i) => [`${i + 1}`, m]) },
  jbase: { text: "Bốn câu, mỗi câu gồm hai phần nối bằng một dấu khác nhau.", facts: () => J.map(j => [j.mark, j.who]) },
  ...Object.fromEntries(J.map(j => [j.key, { text: `${j.mark}: ${j.job}.`, facts: () => [['before', j.a], ['after', j.b], ['writer', j.who]] }])),
  host: { text: "Câu khi bỏ lời xen, viết riêng cho Atlas: vẫn hoàn chỉnh.", facts: () => [['sentence', [...M.PAREN.before, ...M.PAREN.after].join(' ')]] },
  aside: { text: "Thành phần xen: thông tin thêm ngắt câu. Không thiết yếu, nhưng có thể đáp ứng nhu cầu của người đọc hoặc thúc đẩy mục đích.", facts: () => [['aside', M.PAREN.aside.join(' ')]] },
  pmarks: { text: "Các dấu đặt lời xen riêng ra. Cùng từ, âm lượng khác nhau.", facts: s => { const m = M.PAREN.marks[M.parenU(M.U(s, 'paren')).k]; return [['now', m.name], ['effect', m.loud]]; } },
  modifier: { text: "Bổ ngữ: một cụm mở đầu miêu tả danh từ đầu tiên theo sau. Hãy đặt điều nó miêu tả ngay sau nó.", facts: s => [['phrase', M.MOD.mod], ["gắn vào", M.modU(M.U(s, 'modifier')).fix < 0.5 ? M.MOD.bad[0] : M.MOD.good[0]]] },
  dangling: { text: "Phiên bản treo: cụm từ rơi vào chiếc điện thoại.", facts: () => [['sentence', `Rushing to class, ${M.MOD.bad.join(' ')}.`]] },
  fixed: { text: "Phiên bản đã sửa: người đang vội đi ngay sau cụm từ.", facts: () => [['sentence', `Rushing to class, ${M.MOD.good.join(' ')}.`]] },
  slotsentence: { text: "Một câu trong bản nháp của học sinh, với phần gạch chân để sửa.", facts: () => [['test', "mục tiêu mà đề bài nêu"]] },
  versions: { text: "Bốn phiên bản. Chỉ một phiên bản làm đúng điều đề bài yêu cầu; những phiên bản khác nói quá nhiều hoặc quá ít.", facts: s => { const i = [0, 1, 3, 2][M.slotAt(s).k]; return [['trying', `(${'ABCD'[i]})`], ['fits', i === M.SLOT.key ? 'yes' : 'no']]; } },
};
