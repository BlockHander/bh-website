// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WX, T = M.TEST, R = M.RUIN;
const MG = M.GAMES.length;

export const PAGES = [
  {
    kicker: "Chương 2", title: "Xác suất có điều kiện", sub: "cập nhật theo những gì bạn biết thêm",
    body: `
      <p class="lede">Một chiếc xe nằm sau một trong ba cánh cửa, còn hai cửa kia là dê. Bạn chọn một cửa. Người dẫn chương trình, biết xe ở đâu, mở một cửa khác và cho thấy một con dê. Bạn có nên đổi cửa không?</p>
      <p>Hầu hết mọi người nói rằng không khác gì: còn hai cửa, nên chắc chắn là 50–50. Khi Marilyn vos Savant trả lời trong một chuyên mục tạp chí năm 1990 rằng đổi cửa thắng 2/3 số lần, hàng nghìn độc giả đã viết thư bảo cô sai. Cô đã đúng.</p>
      <p>Hình này chơi trò đó hết ván này đến ván khác. Giữ nguyên chỉ thắng khi lần chọn đầu đúng, điều xảy ra 1/3 số lần. Trong ${MG} ván này, giữ nguyên thắng ${M.winsSoFar(MG - 1, 'stayWins')} và đổi cửa thắng ${M.winsSoFar(MG - 1, 'switchWins')}.</p>
      <p>Lựa chọn của người dẫn chương trình mang thông tin, và <b>xác suất có điều kiện</b> là cách thông tin làm thay đổi xác suất. Chương này định nghĩa nó, rồi xây dựng hai công cụ lớn của nó là <b>luật xác suất toàn phần</b> và <b>quy tắc Bayes</b>, và dùng chúng cho các xét nghiệm tầm soát, ý nghĩa của tính độc lập, và khả năng một con bạc bị phá sản.</p>`,
    cam: { target: [ST.monty - 0.6, 2.6, 0], az: -6, el: 5, dist: 39 }, lit: 'tally', look: {}, scene: 'monty',
    fig: "Giữ hay đổi?",
  },
  {
    kicker: '2.1', title: "Định nghĩa", sub: "xác suất của A, biết B",
    body: `
      <p class="lede">Nếu P(B) > 0, <b>xác suất có điều kiện</b> của A khi biết B là</p>
      <div class="eq">${tex(String.raw`P(A \mid B) = \frac{P(A \cap B)}{P(B)}`)}</div>
      <p>Biết rằng B đã xảy ra loại bỏ mọi kết cục nằm ngoài B. Phần còn lại của A là A ∩ B, và chia cho P(B) làm các xác suất trong B cộng lại thành 1 trở lại. P(· | B) tự nó là một hàm xác suất: nó thỏa mãn cả ba tiên đề.</p>
      <p><b>Hai đứa con.</b> Một gia đình có hai đứa con, mỗi đứa là gái hoặc trai với xác suất 1/2, độc lập với nhau. Bốn kết cục (con lớn, con nhỏ) BB, BG, GB, GG là đồng khả năng.</p>
      <p>Biết rằng <i>có ít nhất một</i> đứa là gái, còn lại ba kết cục (BG, GB, GG), và</p>
      <div class="eq">${tex(String.raw`P(\text{both girls} \mid \text{at least one girl}) = \frac{1/4}{3/4} = \frac{1}{3}`)}</div>
      <p>Biết rằng <i>con lớn</i> là gái, chỉ còn GB và GG, và đáp số là 1/2. Hai tin này nghe giống nhau nhưng chúng đặt điều kiện trên các biến cố khác nhau. Hình chọn ngẫu nhiên các gia đình và giữ cả hai tỉ lệ; chúng ổn định quanh 1/3 và 1/2.</p>
      <p><b>Quy tắc nhân.</b> Sắp xếp lại, định nghĩa cho ta P(A ∩ B) = P(B) P(A | B). Với nhiều biến cố hơn, P(A<sub>1</sub> ∩ A<sub>2</sub> ∩ A<sub>3</sub>) = P(A<sub>1</sub>) P(A<sub>2</sub> | A<sub>1</sub>) P(A<sub>3</sub> | A<sub>1</sub> ∩ A<sub>2</sub>). Rút hai quân át từ một bộ bài: (4/52)(3/51) = 1/221.</p>`,
    cam: { target: [ST.kids, 3.0, 0], az: 0, el: 3, dist: 31 }, lit: 'gg', look: {}, scene: 'kids',
    fig: "Biết điều gì?",
  },
  {
    kicker: '2.2', title: "Luật xác suất toàn phần", sub: "chia bài toán thành các trường hợp",
    body: `
      <p class="lede">Nếu B<sub>1</sub>, …, B<sub><i>n</i></sub> là một phân hoạch của S (chúng rời nhau và phải có một cái xảy ra), thì mọi xác suất đều có thể tìm theo từng trường hợp:</p>
      <div class="eq">${tex(String.raw`P(A) = \sum_{i=1}^n P(A \mid B_i)\, P(B_i)`)}</div>
      <p>Mỗi số hạng là P(A ∩ B<sub><i>i</i></sub>), phần của A trong trường hợp thứ <i>i</i>, và các trường hợp không chồng lên nhau.</p>
      <p><b>Ví dụ.</b> Trong những buổi sáng đi làm của một người, thời tiết quang đãng, mưa hoặc tuyết với xác suất ${W.p.join(', ')}. Cô ấy đi muộn với xác suất ${W.late.join(', ')} trong mỗi trường hợp.</p>
      ${tbl(['weather', ...W.names], [['P(weather)', ...W.p], ['P(late | weather)', ...W.late], ['P(late ∩ weather)', ...M.JOINT.map(j => f(j, 3))]])}
      <div class="eq">${tex(String.raw`\begin{aligned}P(\text{late}) &= ${W.p.map((p, i) => `(${p})(${W.late[i]})`).join(' + ')} \\ &= ${M.JOINT.map(j => f(j, 3)).join(' + ')} = ${f(M.P_LATE, 3)}\end{aligned}`)}</div>
      <p>Trong hình, hình vuông đơn vị được chia thành các dải rộng bằng từng P(thời tiết), và mỗi khối đỏ cao bằng P(muộn | thời tiết). Diện tích của nó là tích, nên tổng diện tích đỏ là P(muộn). Các ngày rơi vào hình vuông một cách ngẫu nhiên; tỉ lệ rơi vào vùng đỏ tiến gần ${f(M.P_LATE, 3)}.</p>
      <p>Đặt điều kiện là cách chính để tính các xác suất khó: tìm đúng điều cần đặt điều kiện, và mỗi trường hợp trở nên dễ.</p>`,
    cam: { target: [ST.mosaic + 0.4, 3.4, 0], az: 0, el: 3, dist: 37 }, lit: 'late', look: {}, scene: 'mosaic',
    fig: "Từng trường hợp",
  },
  {
    kicker: '2.3', title: "Quy tắc Bayes", sub: "biến P(B | A) thành P(A | B)",
    body: `
      <p class="lede">P(A | B) và P(B | A) là hai số khác nhau. <b>Quy tắc Bayes</b> chuyển số này thành số kia:</p>
      <div class="eq">${tex(String.raw`P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}`)}</div>
      <p>Mẫu số thường đến từ luật xác suất toàn phần. Trong những buổi sáng đi muộn của người đi làm, P(tuyết | muộn) = ${f(M.JOINT[2], 3)}/${f(M.P_LATE, 3)} = ${f(M.POST[2], 3)}: tuyết chỉ rơi vào ${f(100 * W.p[2], 0)}% số buổi sáng nhưng vào ${f(100 * M.POST[2], 0)}% số buổi sáng đi muộn.</p>
      <p><b>Một xét nghiệm tầm soát.</b> ${f(100 * T.prev, 0)}% số người mắc một bệnh. Một xét nghiệm phát hiện ${f(100 * T.sens, 0)}% số ca bệnh (độ nhạy) và loại đúng ${f(100 * T.spec, 0)}% số người khỏe mạnh (độ đặc hiệu). Một người có kết quả dương tính. Khả năng người đó bị bệnh là bao nhiêu?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(D \mid +) &= \frac{(${T.sens})(${T.prev})}{(${T.sens})(${T.prev}) + (${f(1 - T.spec)})(${f(1 - T.prev)})} \\ &= \frac{${f(T.sens * T.prev, 4)}}{${f(M.P_POS, 4)}} \approx ${f(M.PPV, 3)}\end{aligned}`)}</div>
      <p>Chỉ khoảng 1 trong 6. Trong ${T.people.toLocaleString('en-US')} người của hình, ${M.SICK} người bị bệnh và ${M.TP} người trong số đó xét nghiệm dương tính; nhưng ${M.FP} trong ${T.people - M.SICK} người khỏe mạnh cũng dương tính. Số ca dương tính thực sự bị bệnh: ${M.TP}/${M.TP + M.FP}. Khi một tình trạng hiếm, dương tính giả nhiều hơn dương tính thật. Nhầm P(+ | D) = ${T.sens} với P(D | +) được gọi là <b>ngụy biện của công tố viên</b> khi nó xảy ra tại tòa.</p>
      <p><b>Dạng tỉ lệ cược.</b> Tỉ lệ cược hậu nghiệm = tỉ lệ cược tiên nghiệm × tỉ số hợp lý. Tỉ lệ cược tiên nghiệm là 1 : ${Math.round(1 / M.PRIOR_ODDS)}; một kết quả dương tính có tỉ số hợp lý ${T.sens}/${f(1 - T.spec)} = ${Math.round(M.LR)}, nên tỉ lệ cược trở thành ${Math.round(M.LR)} : ${Math.round(1 / M.PRIOR_ODDS)}, tức là ${f(M.PPV, 3)}. Một kết quả dương tính thứ hai trên xét nghiệm độc lập lại nhân với ${Math.round(M.LR)}: P(D) tăng lên ${f(M.PPV2, 3)}.</p>`,
    cam: { target: [ST.screen + 1.6, 1.3, 0], az: 0, el: 3, dist: 48 }, lit: 'tp', look: {}, scene: 'screen',
    fig: "Hai nghìn người",
  },
  {
    kicker: '2.4', title: "Độc lập", sub: "khi biết B không cho bạn biết gì về A",
    body: `
      <p class="lede">Các biến cố A và B là <b>độc lập</b> nếu P(A ∩ B) = P(A) P(B). Khi P(B) > 0 điều này tương đương với P(A | B) = P(A): biết B không làm thay đổi khả năng của A.</p>
      <p>Độc lập không giống với rời nhau. Các biến cố rời nhau có xác suất dương thì phụ thuộc nhau đến mức tối đa: nếu cái này xảy ra, cái kia không thể xảy ra.</p>
      <p>Nếu A và B độc lập thì A và B<sup>c</sup>, A<sup>c</sup> và B, cũng như A<sup>c</sup> và B<sup>c</sup> đều độc lập.</p>
      <p><b>Ba biến cố</b> độc lập chỉ khi mọi cặp đều độc lập <i>và</i> P(A ∩ B ∩ C) = P(A) P(B) P(C). Chỉ các cặp là chưa đủ. Tung một đồng xu cân đối hai lần. Gọi A là “lần đầu ngửa”, B là “lần hai ngửa” và C là “hai lần tung giống nhau”. Mỗi biến cố có xác suất 1/2, và mỗi cặp chỉ giao nhau ở HH, với xác suất 1/4 = (1/2)(1/2). Vậy các biến cố độc lập từng đôi. Nhưng cả ba cùng xảy ra chỉ ở HH:</p>
      <div class="eq">${tex(String.raw`P(A \cap B \cap C) = \tfrac14 \neq \tfrac18 = P(A)\,P(B)\,P(C)`)}</div>
      <p>Biết đồng thời A và B là xác định được C. Hình làm sáng lần lượt từng biến cố.</p>
      <p><b>Độc lập có điều kiện.</b> A và B có thể độc lập khi biết C nhưng không độc lập vô điều kiện, hoặc ngược lại. Hai xét nghiệm tầm soát trên cùng một người thường được mô hình hóa là độc lập <i>khi biết</i> người đó có bệnh hay không (đó là kết quả dương tính thứ hai trong 2.3). Không có điều kiện đó thì chúng phụ thuộc: dương tính ở xét nghiệm này làm xét nghiệm kia dễ dương tính hơn, vì nó làm khả năng bị bệnh cao hơn.</p>`,
    cam: { target: [ST.indep + 1.6, 3.4, 0], az: 0, el: 3, dist: 31 }, lit: 'evC', look: {}, scene: 'indep',
    fig: "Từng đôi là chưa đủ",
  },
  {
    kicker: '2.5', title: "Bài toán Monty Hall", sub: "lựa chọn của người dẫn chương trình cho bạn biết điều gì",
    body: `
      <p class="lede">Ba cánh cửa, một chiếc xe. Bạn chọn cửa 1. Người dẫn chương trình, biết xe ở đâu, luôn mở một cửa bạn chưa chọn có dê phía sau, và chọn ngẫu nhiên nếu có thể mở cửa nào cũng được. Bạn có nên đổi cửa không?</p>
      <p><b>Theo luật xác suất toàn phần,</b> đặt điều kiện theo vị trí của xe (mỗi cửa 1/3):</p>
      ${tbl(["xe ở sau", "người dẫn mở", 'staying', 'switching'], [["cửa 1 (bạn chọn)", "2 hoặc 3", 'wins', 'loses'], ["cửa 2", '3', 'loses', 'wins'], ["cửa 3", '2', 'loses', 'wins']])}
      <div class="eq">${tex(String.raw`P(\text{win by switching}) = 0 \cdot \tfrac13 + 1 \cdot \tfrac13 + 1 \cdot \tfrac13 = \tfrac23`)}</div>
      <p><b>Theo quy tắc Bayes,</b> giả sử người dẫn chương trình mở cửa 3. Nếu xe ở sau cửa 1 thì ông mở cửa 3 với xác suất 1/2; nếu xe ở sau cửa 2 thì ông buộc phải mở cửa 3. Vậy P(người dẫn mở cửa 3) = (1/2)(1/3) + (1)(1/3) + 0 = 1/2, và</p>
      <div class="eq">${tex(String.raw`P(\text{car behind 2} \mid \text{opens 3}) = \frac{1 \cdot \frac13}{\frac12} = \frac23`)}</div>
      <p>Lần chọn đầu của bạn đúng với xác suất 1/3, và không điều gì người dẫn chương trình làm thay đổi được điều đó, vì ông luôn có thể mở một cửa có dê. Phần 2/3 còn lại dồn vào cánh cửa duy nhất ông để đóng.</p>
      <p>Đáp án phụ thuộc vào luật chơi. Nếu người dẫn chương trình mở cửa ngẫu nhiên và tình cờ cho thấy một con dê, thì đổi cửa chỉ thắng 1/2 số lần. Trong ${MG} ván của hình, đổi cửa thắng ${M.winsSoFar(MG - 1, 'switchWins')} (${f(M.winsSoFar(MG - 1, 'switchWins') / MG, 3)}).</p>`,
    cam: { target: [ST.monty - 0.6, 2.6, 0], az: 0, el: 3, dist: 38 }, lit: 'pick', look: {}, scene: 'monty',
    fig: "Ba cánh cửa",
  },
  {
    kicker: '2.6', title: "Phân tích bước đầu: sự phá sản của con bạc", sub: "đặt điều kiện theo điều xảy ra đầu tiên",
    body: `
      <p class="lede">Một con bạc có $<i>i</i> đặt cược $1 mỗi lần, thắng mỗi ván với xác suất <i>p</i>, và dừng khi đạt $<i>N</i> hoặc hết sạch về $0. Khả năng đạt $<i>N</i> là bao nhiêu?</p>
      <p>Gọi nó là <i>p</i><sub><i>i</i></sub>. Đặt điều kiện theo ván cược đầu: nó thắng (xác suất <i>p</i>) hoặc thua (<i>q</i> = 1 − <i>p</i>), và sau đó trò chơi bắt đầu lại từ $<i>i</i> + 1 hoặc $<i>i</i> − 1:</p>
      <div class="eq">${tex(String.raw`p_i = p\,p_{i+1} + q\,p_{i-1}, \qquad p_0 = 0,\; p_N = 1`)}</div>
      <p>Đây là một phương trình sai phân, và nghiệm của nó là</p>
      <div class="eq">${tex(String.raw`p_i = \begin{cases} \dfrac{i}{N} & p = \tfrac12 \\[2ex] \dfrac{1 - (q/p)^i}{1 - (q/p)^N} & p \neq \tfrac12 \end{cases}`)}</div>
      <p><b>Roulette.</b> Cược vào ô đỏ thắng với xác suất 18/38 trên bánh xe kiểu Mỹ (18 ô đỏ trong 38 ô). Bắt đầu với $${R.i} và nhắm tới $${R.N}, khả năng đạt mục tiêu là ${f(M.P_RED, 3)}, so với ${f(M.P_FAIR, 2)} nếu dùng đồng xu cân đối. Một lợi thế nhỏ mỗi ván cược trở thành lợi thế lớn sau nhiều ván. Trong hình, ${M.WALKS.filter(w => w.at(-1) === R.N).length} trong ${R.paths} con bạc đạt $${R.N}.</p>
      <p>Ngay cả một trò chơi công bằng cũng kéo dài một lúc: số ván cược kỳ vọng là <i>i</i>(<i>N</i> − <i>i</i>) = ${M.DUR_FAIR}. Và khi đối đầu với một đối thủ có tiền không giới hạn (<i>N</i> → ∞), con bạc trong một trò chơi công bằng bị phá sản với xác suất 1.</p>`,
    cam: { target: [ST.ruin - 1.3, 3.4, 0], az: 0, el: 3, dist: 41 }, lit: 'walks', look: {}, scene: 'ruin',
    fig: "Đỏ ở roulette",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const kn = s => M.kidsN(M.clk(s, 'kids'));
export const PLATES = {
  // kids
  gg: { text: "Cả hai con đều là gái: một trong bốn gia đình đồng khả năng.", facts: () => [['P(GG)', '1/4'], ['P(GG | at least one G)', '1/3'], ['P(GG | elder G)', '1/2']] },
  given1: { text: "Biết có ít nhất một gái: BB bị loại, còn lại ba gia đình, GG là một trong số đó.", facts: s => { const [a, b] = M.share(kn(s), M.atLeastOne); return [["gia đình thỏa điều kiện", `${b}`], ["GG trong số đó", `${a}`], ['exact', '1/3']]; } },
  given2: { text: "Biết con lớn là gái: chỉ còn GB và GG.", facts: s => { const [a, b] = M.share(kn(s), M.elderGirl); return [["gia đình thỏa điều kiện", `${b}`], ["GG trong số đó", `${a}`], ['exact', '1/2']]; } },
  family: { text: "Một gia đình chọn ngẫu nhiên, được đánh dấu ở cả hai khung.", facts: s => [['family', `${kn(s)}`], ['children', M.famWord(M.FAM[M.FAMS[kn(s) - 1]])]] },
  // mosaic
  strips: { text: "Thời tiết phân hoạch các buổi sáng: đúng một trong quang đãng, mưa và tuyết xảy ra.", facts: () => W.names.map((n, i) => [`P(${n})`, `${W.p[i]}`]) },
  late: { text: "Mỗi khối đỏ cao P(muộn | thời tiết) và rộng P(thời tiết); diện tích của nó là P(muộn ∩ thời tiết).", facts: () => [...W.names.map((n, i) => [`muộn ∩ ${n}`, f(M.JOINT[i], 3)]), ['P(late)', f(M.P_LATE, 3)]] },
  days: { text: "Các buổi sáng là những điểm ngẫu nhiên trong hình vuông. Tỉ lệ rơi vào vùng đỏ ước lượng P(muộn).", facts: s => { const n = M.daysN(M.clk(s, 'mosaic')); return [['mornings', `${n}`], ['late', `${M.lateSoFar(n)}`], ["muộn và có tuyết", `${M.snowLateSoFar(n)}`]]; } },
  // screen
  tp: { text: "Người bệnh có xét nghiệm dương tính: các ca dương tính thật.", facts: () => [['count', `${M.TP}`], ['P(+ | D)', `${T.sens}`]] },
  fn: { text: "Người bệnh mà xét nghiệm bỏ sót: âm tính giả.", facts: () => [['count', `${M.FN}`]] },
  fp: { text: "Người khỏe mạnh có xét nghiệm dương tính. Hiếm với mỗi người, nhưng người khỏe mạnh thì rất nhiều.", facts: () => [['count', `${M.FP}`], ['P(+ | healthy)', f(1 - T.spec)]] },
  tn: { text: "Người khỏe mạnh có xét nghiệm âm tính.", facts: () => [['count', `${M.TN}`]] },
  // indep
  outcomesTwo: { text: "Hai lần tung một đồng xu cân đối: HH, HT, TH, TT, mỗi kết cục 1/4.", facts: () => [['outcomes', '4']] },
  evA: { text: "A: lần tung đầu ngửa.", facts: () => [['P(A)', '1/2'], ['P(A ∩ B)', '1/4'], ['P(A ∩ C)', '1/4']] },
  evB: { text: "B: lần tung thứ hai ngửa.", facts: () => [['P(B)', '1/2'], ['P(B ∩ C)', '1/4']] },
  evC: { text: "C: hai lần tung giống nhau (HH hoặc TT). Độc lập với A, và với B, nhưng không độc lập với cả hai cùng lúc.", facts: () => [['P(C)', '1/2'], ['P(C | A ∩ B)', '1']] },
  // monty
  doors: { text: "Ba cánh cửa; sau một cửa là xe, sau các cửa kia là dê.", facts: s => { const k = M.gameIdx(M.clk(s, 'monty')), g = M.GAMES[k]; return [['game', `${k + 1}`], ["người dẫn mở", `door ${g.open + 1}`]]; } },
  car: { text: "Xe được đặt ngẫu nhiên: mỗi cửa 1/3.", facts: s => [["xe ở sau", `door ${M.GAMES[M.gameIdx(M.clk(s, 'monty'))].car + 1}`]] },
  pick: { text: "Lần chọn đầu đúng với xác suất 1/3. Cửa có dê mà người dẫn chương trình mở không làm thay đổi điều đó.", facts: s => { const g = M.GAMES[M.gameIdx(M.clk(s, 'monty'))]; return [['pick', `door ${g.pick + 1}`], ["đổi sang", `door ${g.other + 1}`]]; } },
  tally: { text: "Tỉ lệ ván thắng khi giữ nguyên và khi đổi cửa, tính đến lúc này.", facts: s => { const k = M.gameIdx(M.clk(s, 'monty')); return [['games', `${k + 1}`], ["giữ nguyên thắng", `${M.winsSoFar(k, 'stayWins')}`], ["đổi cửa thắng", `${M.winsSoFar(k, 'switchWins')}`]]; } },
  // ruin
  bounds: { text: `Trò chơi kết thúc ở $0 (phá sản) hoặc ở $${R.N} (mục tiêu).`, facts: () => [['start', `$${R.i}`], ['goal', `$${R.N}`]] },
  walks: { text: "Số tiền của từng con bạc, qua từng ván cược: tăng $1 với xác suất 18/38, giảm $1 trong trường hợp còn lại.", facts: () => [["P(mục tiêu), đỏ", f(M.P_RED, 4)], ["P(mục tiêu), công bằng", f(M.P_FAIR, 2)], ["đã đạt mục tiêu", `${M.WALKS.filter(w => w.at(-1) === R.N).length} of ${R.paths}`]] },
};
