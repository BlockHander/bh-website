// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js (simulate() computes every schedule).
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const f1 = x => (Math.round(x * 10) / 10).toString();
const jobs = js => tbl(['job', 'arrives', 'needs'], js.map(j => [j.name, `${j.arrive} ms`, `${j.len} ms`]));
const per = (js, r) => tbl(['job', "chạy lần đầu", 'finishes', 'response', 'turnaround'], js.map(j => [j.name, r.first[j.name], r.done[j.name], r.first[j.name] - j.arrive, r.done[j.name] - j.arrive]));
const pct = x => `${(x * 100).toFixed(1)}%`;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Lập lịch CPU", sub: "ai chạy tiếp theo, và đánh giá lựa chọn đó thế nào",
    body: `
      <p class="lede">Nhiều tiến trình sẵn sàng; một lõi đang rảnh. <b>Bộ lập lịch</b> (scheduler) chọn tiến trình nào chạy. Mỗi lựa chọn đều ưu ái ai đó, nên trước hết hãy quyết định “tốt” nghĩa là gì.</p>
      <p>Hai thước đo, cho một công việc (một đợt làm việc của tiến trình) đến, chờ, chạy và kết thúc:</p>
      <ul>
        <li><b>Thời gian hoàn thành</b> (turnaround) = lúc nó kết thúc − lúc nó đến. Tốt cho công việc theo lô: bao lâu thì có kết quả?</li>
        <li><b>Thời gian phản hồi</b> (response) = lúc nó chạy lần đầu − lúc nó đến. Tốt cho công việc tương tác: bao lâu thì có gì đó xảy ra?</li>
      </ul>
      <p>Bắt đầu với chính sách đơn giản nhất, <b>vào trước ra trước</b> (FIFO, còn gọi là đến trước phục vụ trước). Trong hình, ba công việc đến lúc 0, theo thứ tự A, B, C (thời gian tính bằng ms, giả định):</p>
      ${jobs(M.CONVOY)}
      ${per(M.CONVOY, M.FIFO)}
      <p>Thời gian hoàn thành trung bình: (${M.CONVOY.map(j => M.FIFO.done[j.name]).join(' + ')}) ÷ 3 = ${f1(M.FIFO_T)} ms. B và C chỉ cần ${M.CONVOY[1].len} ms mỗi công việc nhưng phải chờ ${M.CONVOY[0].len} ms sau A. Đó là <b>hiệu ứng đoàn xe</b> (convoy effect): các công việc ngắn bị kẹt sau một công việc dài, như ô tô sau xe tải trên đường một làn.</p>
    `,
    cam: { target: [ST.metrics, 2.6, 0], az: -3, el: 8, dist: 44 }, lit: 'p_fifo0', look: {}, scene: 'sc_metrics',
    fig: "FIFO và đoàn xe",
  },
  {
    kicker: "3.1 · SJF", title: "Công việc ngắn nhất trước", sub: "cùng các công việc, thứ tự tốt hơn",
    body: `
      <p class="lede">Nếu bộ lập lịch biết mỗi công việc cần bao lâu, nó có thể chạy các công việc ngắn trước.</p>
      <p><b>Công việc ngắn nhất trước</b> (SJF) chạy, trong các công việc đã đến, công việc cần ít thời gian nhất. Với cùng ba công việc, nó chạy B, C, rồi A:</p>
      ${per(M.CONVOY, M.SJF)}
      <p>Thời gian hoàn thành trung bình: (${M.CONVOY.map(j => M.SJF.done[j.name]).join(' + ')}) ÷ 3 = ${f1(M.SJF_T)} ms, so với ${f1(M.FIFO_T)} ms của FIFO. A kết thúc cùng lúc trong cả hai cách; B và C không còn phải chờ nó.</p>
      <p>Khi mọi công việc đến cùng lúc, SJF cho thời gian hoàn thành trung bình thấp nhất có thể: đưa một công việc ngắn lên trước một công việc dài luôn có lợi cho công việc ngắn nhiều hơn là hại công việc dài.</p>
      <p>Hai điểm vướng. Bộ lập lịch thật không biết một công việc sẽ chạy bao lâu (chỉ đoán từ quá khứ). Và các công việc không đến cùng lúc, như trang sau sẽ cho thấy.</p>
    `,
    cam: { target: [ST.sjf, 3.2, 0], az: -3, el: 8, dist: 46 }, lit: 'p_sjf1', look: {}, scene: 'sc_sjf',
    fig: "FIFO so với SJF",
  },
  {
    kicker: "3.2 · STCF", title: "Giành quyền", sub: "thời gian còn lại ngắn nhất trước",
    body: `
      <p class="lede">Bây giờ A đến lúc 0, còn B và C đến lúc ${M.LATE[1].arrive} ms, ngay sau khi A bắt đầu.</p>
      ${jobs(M.LATE)}
      <p>SJF không <b>giành quyền</b> (preempt): khi A đã chạy thì nó chạy đến hết, nên B và C vẫn phải chờ.</p>
      ${per(M.LATE, M.SJF_LATE)}
      <p>Thời gian hoàn thành trung bình ${f1(M.SJF_LATE_T)} ms: đoàn xe quay lại.</p>
      <p><b>Thời gian còn lại ngắn nhất trước</b> (STCF, còn gọi là shortest remaining time first) quyết định lại mỗi khi có công việc đến. Lúc ${M.LATE[1].arrive} ms, A còn cần ${M.LATE[0].len - M.LATE[1].arrive} ms; B và C cần ${M.LATE[1].len}. Nên nó dừng A, chạy B và C, rồi hoàn tất A:</p>
      ${per(M.LATE, M.STCF)}
      <p>Thời gian hoàn thành trung bình ${f1(M.STCF_T)} ms. Giành quyền là điều mà ngắt định thời ở chương 1 làm được: bộ lập lịch có thể lấy lại CPU giữa chừng một công việc.</p>
    `,
    cam: { target: [ST.stcf, 3.2, 0], az: -3, el: 8, dist: 46 }, lit: 'p_stcf', look: {}, scene: 'sc_stcf',
    fig: "SJF so với STCF",
  },
  {
    kicker: "3.3 · Round robin", title: "Round robin", sub: "thời gian phản hồi, và cái giá của nó",
    body: `
      <p class="lede">STCF rất tốt cho thời gian hoàn thành và kém cho phản hồi: một công việc đến sau các công việc ngắn phải chờ cho đến khi chúng xong hết. Ở bàn phím, điều đó có cảm giác như bị hỏng.</p>
      <p><b>Round robin</b> (RR) chạy mỗi công việc sẵn sàng một <b>lát thời gian</b> (time slice, còn gọi là quantum), rồi chuyển sang công việc kế tiếp, quay vòng qua chúng. Trong hình, ba công việc bằng nhau ${M.EQUAL[0].len} ms đến lúc 0:</p>
      ${tbl(['', "phản hồi trung bình", "thời gian hoàn thành trung bình"], [['SJF', `${f1(M.SJF_EQ_R)} ms`, `${f1(M.SJF_EQ_T)} ms`], [`RR, lát ${M.RR_Q} ms`, `${f1(M.RR_R)} ms`, `${f1(M.RR_T)} ms`]])}
      <p>Round robin làm mọi công việc bắt đầu gần như ngay lập tức (phản hồi ${f1(M.RR_R)} ms so với ${f1(M.SJF_EQ_R)}). Nhưng vì chia đều CPU, nó kéo dài mọi công việc tới gần cuối, nên thời gian hoàn thành tệ hơn (${f1(M.RR_T)} ms so với ${f1(M.SJF_EQ_T)}).</p>
      <p>Sự đánh đổi đó là chung: chính sách công bằng trong khoảng ngắn thì tệ cho thời gian hoàn thành, còn chính sách tốt cho thời gian hoàn thành thì không công bằng.</p>
      <p>Độ dài lát cũng quan trọng. Lát ngắn hơn nghĩa là phản hồi tốt hơn nhưng nhiều lần chuyển ngữ cảnh hơn, mỗi lần là chi phí phụ thuần túy (chương 2). Lát thật dài từ vài mili giây đến vài chục mili giây, đủ dài để việc chuyển chỉ tốn một phần nhỏ thời gian.</p>
    `,
    cam: { target: [ST.rr, 3.2, 0], az: -3, el: 8, dist: 46 }, lit: 'p_rr', look: {}, scene: 'sc_rr',
    fig: "SJF so với round robin",
  },
  {
    kicker: "3.4 · MLFQ", title: "Học từ quá khứ", sub: "hàng đợi phản hồi nhiều cấp",
    body: `
      <p class="lede">Bộ lập lịch muốn thời gian hoàn thành của SJF và phản hồi của round robin, mà không biết công việc nào chạy bao lâu. Nó có thể quan sát cách các công việc hành xử và điều chỉnh.</p>
      <p><b>Hàng đợi phản hồi nhiều cấp</b> (MLFQ), được Corbató và đồng nghiệp mô tả đầu tiên năm 1962 cho hệ chia sẻ thời gian CTSS, giữ nhiều hàng đợi, mỗi hàng là một mức ưu tiên. Các quy tắc của nó:</p>
      <ol>${M.RULES.map(r => `<li>${r}</li>`).join('')}</ol>
      <p>Trong hình (lát giả định: ${M.LEVELS.map(l => l.q + ' ms').join(', ')} từ mức cao nhất xuống), một công việc dài ngốn CPU dùng hết định mức ở mỗi mức và chìm xuống đáy, nơi các lát dài nhất. Một công việc tương tác chạy một lát rồi chờ nhập liệu, nên không bao giờ dùng hết định mức và ở lại trên cùng: nó chạy ngay mỗi khi sẵn sàng.</p>
      <p>Quy tắc 4 tính tổng thời gian đã dùng ở một mức, chứ không xét việc công việc có nhường CPU sớm hay không. Nếu không, một chương trình có thể qua mặt bộ lập lịch bằng cách nhường ngay trước khi hết lát. Quy tắc 5, <b>tăng ưu tiên</b> (boost, ở đây cứ ${M.BOOST} ms), giữ cho các công việc dài không bị <b>đói</b> (starve) trước dòng công việc tương tác, và cho một công việc đổi hành vi leo lên lại.</p>
      <p>Windows và macOS lập lịch bằng các thiết kế hàng đợi ưu tiên thuộc họ này.</p>
    `,
    cam: { target: [ST.mlfq, 2.4, 0], az: -6, el: 16, dist: 38 }, lit: 'p_longjob', look: {}, scene: 'sc_mlfq',
    fig: "Hàng đợi phản hồi nhiều cấp",
  },
  {
    kicker: "3.5 · Chia sẻ công bằng", title: "Chia sẻ theo tỉ lệ", sub: "vé xổ số và trọng số của Linux",
    body: `
      <p class="lede">Một mục tiêu khác: không phải hoàn thành hay phản hồi nhanh, mà là cho mỗi công việc một <b>phần</b> CPU định trước.</p>
      <p><b>Lập lịch xổ số</b> (lottery scheduling, Waldspurger và Weihl, 1994) cấp vé cho mỗi công việc. Ở mỗi lát thời gian, bộ lập lịch rút một vé ngẫu nhiên, và người giữ vé đó chạy. Trong hình A có ${M.TICKETS.A} vé và B có ${M.TICKETS.B}, nên A sẽ nhận ${M.TICKETS.A} ÷ ${M.TOTAL} = ${M.TICKETS.A}% số lát.</p>
      <p>Qua ${M.DRAWS} lần rút trong hình, A thắng ${M.winsA(M.DRAWS)} (${Math.round(M.winsA(M.DRAWS) / M.DRAWS * 100)}%), không đúng ${M.TICKETS.A}%: tính ngẫu nhiên chỉ công bằng về lâu dài. Nhưng nó đơn giản: không cần lưu lịch sử, và công việc mới chỉ cần được cấp vé.</p>
      <p>Linux loại bỏ tính ngẫu nhiên. Bộ lập lịch cho tiến trình thông thường của nó (Completely Fair Scheduler từ 2007, được thay bằng EEVDF trong Linux 6.6 năm 2023) theo dõi mỗi tiến trình đã có bao nhiêu thời gian CPU, nhân với một <b>trọng số</b>, và chạy tiến trình tụt lại xa nhất. Trọng số lấy từ giá trị <b>nice</b> của tiến trình, từ −20 (nhiều CPU nhất) đến 19 (ít nhất):</p>
      ${tbl(['nice', '−10', '−5', '0', '1', '5', '10'], [['weight', ...['-10', '-5', 0, 1, 5, 10].map(k => M.WEIGHT[k].toLocaleString('en-US'))]])}
      <p>Mỗi bước của nice đổi trọng số khoảng 1.25 lần. Phần chia của một tiến trình là trọng số của nó trên tổng: hai tiến trình bận ở nice 0 và nice 5 nhận ${M.WEIGHT[0]} ÷ (${M.WEIGHT[0]} + ${M.WEIGHT[5]}) = ${pct(M.cpuShare(0, 5))} và ${pct(1 - M.cpuShare(0, 5))} của một lõi, gần với 75 so với 25 của xổ số, mà không cần may rủi.</p>
    `,
    cam: { target: [ST.share + 0.4, 2.0, 0], az: -3, el: 10, dist: 46 }, lit: 'p_tickets', look: {}, scene: 'sc_share',
    fig: "Một xổ số",
  },
];

const at = (s, k) => M.T(s, k);
const now = (s, k, end) => M.sweep(at(s, k), M.RUN[k], end).now.toFixed(0);
export const PLATES = {
  p_fifo0: { text: "FIFO chạy các công việc theo thứ tự đến. Một công việc dài đứng đầu làm các công việc ngắn phải chờ.", facts: s => [['time', `${now(s, 'k_metrics', 120)} ms`], ["thời gian hoàn thành trung bình", `${f1(M.FIFO_T)} ms`]] },
  p_metric0: { text: "Hoàn thành: lúc kết thúc − lúc đến. Phản hồi: lần chạy đầu − lúc đến.", facts: () => M.CONVOY.map(j => [j.name, `${M.FIFO.done[j.name] - j.arrive} ms`]) },
  p_fifo1: { text: "FIFO với đoàn xe: B và C chờ sau A.", facts: () => [["thời gian hoàn thành trung bình", `${f1(M.FIFO_T)} ms`]] },
  p_sjf1: { text: "SJF chạy công việc ngắn nhất đã đến trước: B, C, rồi A.", facts: () => [["thời gian hoàn thành trung bình", `${f1(M.SJF_T)} ms`]] },
  p_sjf2: { text: "SJF không bao giờ giành quyền: A, đã đang chạy, kết thúc trước dù B và C ngắn hơn.", facts: () => [["thời gian hoàn thành trung bình", `${f1(M.SJF_LATE_T)} ms`]] },
  p_stcf: { text: "STCF quyết định lại ở mỗi lần có công việc đến và giành quyền của A cho các công việc ngắn hơn.", facts: () => [["thời gian hoàn thành trung bình", `${f1(M.STCF_T)} ms`], ["A bị giành quyền lúc", `${M.LATE[1].arrive} ms`]] },
  p_arrive: { text: "B và C đến trong khi A chạy.", facts: () => [['arrival', `${M.LATE[1].arrive} ms`]] },
  p_sjf3: { text: "SJF với các công việc bằng nhau: mỗi công việc chạy xong lần lượt.", facts: () => [["phản hồi trung bình", `${f1(M.SJF_EQ_R)} ms`], ["thời gian hoàn thành trung bình", `${f1(M.SJF_EQ_T)} ms`]] },
  p_rr: { text: `Round robin với lát ${M.RR_Q} ms: mọi công việc bắt đầu ngay, mọi công việc kết thúc muộn.`, facts: () => [["phản hồi trung bình", `${f1(M.RR_R)} ms`], ["thời gian hoàn thành trung bình", `${f1(M.RR_T)} ms`]] },
  p_queues: { text: "Các mức ưu tiên: mức cao chạy trước; mức thấp có lát dài hơn.", facts: () => M.LEVELS.map((l, i) => [`Q${M.LEVELS.length - 1 - i}`, `${l.q} ms`]) },
  p_longjob: { text: "Công việc ngốn CPU dùng hết định mức ở mỗi mức và xuống dần.", facts: s => [['level', `Q${M.LEVELS.length - 1 - M.mlfqAt(at(s, 'k_mlfq')).long}`]] },
  p_interactive: { text: "Công việc tương tác nhường CPU để chờ nhập liệu trước khi dùng hết định mức, nên ở lại trên cùng.", facts: () => [['level', `Q${M.LEVELS.length - 1}`]] },
  p_boost: { text: "Tăng ưu tiên: mọi công việc về lại mức trên cùng, để không công việc nào bị đói.", facts: () => [['period', `${M.BOOST} ms`]] },
  p_tickets: { text: "Vé: mỗi lát thuộc về người giữ một vé được rút ngẫu nhiên.", facts: () => [['A', M.TICKETS.A], ['B', M.TICKETS.B]] },
  p_tally: { text: "Các lần rút đến giờ. Phần chia chỉ tiến gần 75% về lâu dài.", facts: s => { const p = M.shareAt(at(s, 'k_share')); return [['draws', p.n], ["số lần A thắng", p.a]]; } },
};
