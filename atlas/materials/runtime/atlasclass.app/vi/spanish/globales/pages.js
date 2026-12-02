// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the report, the article, the worked essay and its
// sources) is written for Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/vi/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const commute = `<table class="data"><tr><th lang="es">barrio</th><th lang="es">antes (min)</th><th lang="es">después (min)</th><th lang="es">estación</th></tr>${M.COMMUTE.map(r => `<tr><td lang="es">${r.barrio}</td><td>${r.before}</td><td>${r.after}</td><td lang="es">${r.cable ? 'sí' : 'no'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="es">Almedina</th><th lang="es">antes del cierre</th><th lang="es">dos años después</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="es">${k}</td><td>${a.toLocaleString('es-ES')}</td><td>${b.toLocaleString('es-ES')}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Chương 6", title: "Bối cảnh toàn cầu", sub: "thế giới tự nhiên, sự thay đổi, và bài luận nghị luận",
    body: `
      <p class="lede">Chủ đề cuối cùng hỏi những câu hỏi lớn của thế giới (khí hậu, giao thông, lịch sử, chính sách) đến với các cộng đồng nói tiếng Tây Ban Nha như thế nào, và người ta làm gì về chúng.</p>
      <p>Các câu hỏi cốt lõi của nó: ${es("¿Cómo afectan los fenómenos globales a las comunidades hispanohablantes?")} và ${es("¿Qué papel desempeñan los individuos en la comprensión y respuesta a los fenómenos globales?")} (Các hiện tượng toàn cầu ảnh hưởng đến các cộng đồng nói tiếng Tây Ban Nha như thế nào, và mỗi cá nhân có vai trò gì trong việc hiểu và ứng phó với chúng?)</p>
      <p>Hình ghim sáu nơi của thế giới tự nhiên, mỗi nơi sáng lên cùng quốc gia có nó:</p>
      <ul>${M.PLACES.map(p => `<li>${es(p.es)}: ${p.what}.</li>`).join('')}</ul>
      <p>Các bối cảnh được khuyến nghị của chủ đề là Giao tiếp toàn cầu, Thế giới tự nhiên, Lịch sử, Chính sách và quy hoạch, và Giao thông. Đây cũng là chủ đề tổng kết của môn học: nó luyện mọi mục tiêu học tập diễn giải, và mọi kỹ năng mà <b>bài luận nghị luận</b> chấm điểm. Nửa sau của chương này dựng một bài luận từ các nguồn đến bản nháp cuối cùng.</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'p0', look: {}, scene: 'map',
    fig: "Sáu nơi, sáu quốc gia",
  },
  {
    kicker: '6.1 · audio report', title: "Một bản tin âm thanh, nghe hai lần", sub: "nắm ý chung trước, rồi chi tiết và thái độ",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas, in Bolivian voices (the village is hypothetical):</p>
      ${say(M.REPORT, "Nghe bản tin", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map(p => `<li><b>${p.name}</b> (${p.name === 'first play' ? 'blue' : 'red'} trong hình): ${p.listen}. Các ghi chú như ${p.notes.map(es).join(', ')}.</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${es("No podemos devolver el hielo a la montaña. Pero sí podemos decidir cómo vivir sin él.")} The tone is not despair but resolve: loss accepted, action chosen.</p>
      <p>Note-taking that works in Spanish: abbreviate (${es('q')} for ${es('que')}, ${es('x')} for ${es('por')}), write numbers as digits, and mark each speaker’s attitude with one word.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "Hai lần nghe, hai loại ghi chú",
  },
  {
    kicker: '6.2 · article and chart', title: "Bài báo và biểu đồ", sub: "một tuyến cáp treo, bằng lời và bằng số",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Cable cars as mass transit are real in Spanish-speaking cities: Medellín’s Metrocable has carried commuters since 2004 and La Paz’s Mi Teleférico since 2014. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives minutes from four barrios to the center:</p>
      ${commute}
      <p>The figure draws each barrio’s time before (paper) and after (blue), and the cabin climbing behind. One bar barely moves: La Quebrada (red), the barrio without a station. The chart shows a gap the article only reports as a complaint in its last line.</p>`,
    cam: { target: [ST.cable, 2.8, -1], az: -10, el: 18, dist: 56 }, lit: 'left', look: {}, scene: 'cable',
    fig: "Khu phố mà cáp treo bỏ sót",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "Kết nối hai nguồn", sub: "một luận điểm trong bài báo, một con số trong biểu đồ",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${es("Según el artículo y el gráfico, …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="es">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone. ${es("Los barrios con estación tardan aproximadamente la mitad, pero La Quebrada casi no mejoró: por eso sus vecinos se quejan.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${es("el teleférico redujo la contaminación")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 40 }, lit: 'ties', look: {}, scene: 'link',
    fig: "Mỗi luận điểm gắn với con số của nó",
  },
  {
    kicker: '6.4 · words in context', title: "Một từ bạn không biết", sub: "để câu văn tự định nghĩa nó",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${es(M.CONTEXT.words.join(' ').replace(' ,', ','))} The figure lights the clues (blue) around the unknown word (red): ${es("meses de")} says it lasts a long time, and ${es("racionar el agua")} says what it causes. A long period that forces water rationing: <b>${M.CONTEXT.en}</b>.</p>
      <p>Clues to look for:</p>
      <ul>
        <li><b>Cause and effect</b>: ${es("por eso, por lo tanto, así que")} link the word to what it does.</li>
        <li><b>Contrast</b>: ${es("pero, sino, en cambio")} tell you it means the opposite of something you know.</li>
        <li><b>Word parts</b>: ${es('des-')} (undo: ${es('deshacer')}), ${es('-ero/-era')} (a person or container: ${es('panadero')}), ${es('-dad')} (an abstract noun: ${es("ciudad, libertad")}), ${es('em-/en-')} + adjective (to become: ${es('empeorar')}, to get worse).</li>
        <li><b>Cognates, with care</b>: ${es('contaminación')} is pollution, but ${es('éxito')} is success, ${es('embarazada')} is pregnant, and ${es('actual')} means current.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 66 }, lit: 'ctx', look: {}, scene: 'context',
    fig: "Các manh mối quanh từ",
  },
  {
    kicker: '6.5 · real conditions', title: "Nếu nó xảy ra: si + hiện tại", sub: "những điều kiện có thể thành sự thật",
    body: `
      <p class="lede">Các lập luận chạy trên điều kiện: nếu làm điều này, điều kia sẽ xảy ra. Tiếng Tây Ban Nha đánh dấu khả năng của điều kiện bằng thì sau ${es('si')}.</p>
      <p>Một điều kiện <b>có thật</b>, có thể xảy ra, dùng thì hiện tại sau ${es('si')}, và thì tương lai (hoặc câu mệnh lệnh, hoặc thì hiện tại) ở kết quả: ${es(M.REAL.words.join(' '))} (${M.REAL.en}) Trong hình, điều kiện (màu xanh) nhô lên, và kết quả (màu đỏ) theo sau.</p>
      <ul>
        <li>${es("Si el gobierno invierte en trenes, bajarán las emisiones.")} (tương lai)</li>
        <li>${es("Si ves basura en la playa, recógela.")} (mệnh lệnh)</li>
        <li>${es("Si llueve, el río crece.")} (hiện tại: điều luôn xảy ra)</li>
      </ul>
      <p>Không bao giờ dùng thì tương lai hoặc thức giả định hiện tại ngay sau ${es('si')}: ${es("si lloverá")} và ${es("si llueva")} đều sai. Trong bài luận, các điều kiện có thật tạo ra những dự đoán bạn có thể bảo vệ: ${es("Si las ciudades cierran el centro, el aire mejorará.")}</p>`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'realsi', look: {}, scene: 'real',
    fig: "Điều kiện, rồi kết quả của nó",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "Nếu là như vậy: si + imperfecto del subjuntivo", sub: "tưởng tượng, đề xuất, hối tiếc",
    body: `
      <p class="lede">Một điều kiện <b>giả định</b>, không đúng bây giờ hoặc khó xảy ra, dùng imperfecto del subjuntivo sau ${es('si')} và thức điều kiện ở kết quả.</p>
      <p>Cần gạt trong hình đổi một câu từ có thật sang giả định; điều kiện đổi trước, rồi đến kết quả:</p>
      <table class="data">${M.HYPO.map(h => `<tr><td lang="es">${h.words.join(' ')}</td><td>${h.mood}</td><td>${h.en}</td></tr>`).join('')}</table>
      <p>Sự thật không đổi; cách người nói nhìn chúng thì đổi. Câu đầu coi việc có thêm xe buýt là một khả năng thật, câu thứ hai coi nó là thứ thành phố không có.</p>
      <p>Một điều kiện về quá khứ đã không xảy ra dùng thức giả định quá khứ hoàn thành và, thường là, thức điều kiện hoàn thành: ${es(M.PAST.es)} (${M.PAST.en})</p>
      <p>Trong bài luận, giả định là cách tự nhiên để đề xuất: ${es("Si las ciudades ampliaran el transporte público, nadie necesitaría el coche.")} Đó cũng là cấu trúc mà hàng kiểm soát ngôn ngữ để ý.</p>`,
    cam: { target: [ST.hypo - 1, 0.6, 0.4], az: 0, el: 40, dist: 66 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "Một cần gạt: có thật hay giả định",
  },
  {
    kicker: '6.7 · the imperfect subjunctive', title: "Thức giả định imperfetto", sub: "một quy tắc cho mọi động từ",
    body: `
      <p class="lede">Imperfecto del subjuntivo không có động từ bất quy tắc riêng: nó mượn các bất quy tắc của thì pretérito.</p>
      <p>Lấy dạng ${es('ellos')} của thì pretérito, bỏ ${es('-ron')}, và thêm ${es("-ra, -ras, -ra, -ramos, -rais, -ran")}. Dạng ${es('nosotros')} có dấu viết. Bảng sáng lên từng ngôi một:</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="es">${v.inf} (${v.pret})</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="es">${p}</td>${M.VERBS.map(v => `<td lang="es">${M.imperf(v, r)}</td>`).join('')}</tr>`).join('')}</table>
      <p>Một bộ đuôi thứ hai (${es("-se, -ses, -se, -semos, -seis, -sen")}: ${es("hablase, tuviese")}) có nghĩa như nhau và phổ biến ở Tây Ban Nha và trong văn viết.</p>
      <p>Nơi nó xuất hiện ngoài ${es('si')}:</p>
      <ul>${M.TRIGGERS.map(([w, e]) => `<li>${w}: ${es(e)}</li>`).join('')}</ul>`,
    cam: { target: [ST.imperf, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'conj', look: {}, scene: 'imperf',
    fig: "Ba động từ, từng ngôi một",
  },
  {
    kicker: '6.8 · cohesive devices', title: "Các từ nối", sub: "từ nằm giữa hai ý",
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. The essay’s organization row scores them directly.</p>
      <p>In the figure two clauses stay put and the connector between them (red) changes, and with it the relation:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="es">${c.a} <b>${c.c}</b> ${c.b}</td><td>${c.rel}</td></tr>`).join('')}</table>
      <ul>
        <li>${es("Sin embargo")} and ${es("no obstante")} turn against what came before; ${es("en cambio")} sets two things side by side.</li>
        <li>${es("Aunque")} takes the indicative for a fact (${es("aunque cuesta más")}: it does cost more) and the subjunctive for a possibility or a point conceded without accepting it (${es("aunque cueste más")}: even if it costs more).</li>
        <li>For sequence: ${es("en primer lugar, en segundo lugar, por último")}; to conclude: ${es("en conclusión, en resumen")}; to give an example: ${es("por ejemplo, es decir")}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${es('además')} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.4], az: 0, el: 42, dist: 54 }, lit: 'connector', look: {}, scene: 'conn',
    fig: "Cùng các mệnh đề, quan hệ khác nhau",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "Đề bài và ba nguồn", sub: "một bản âm thanh, một bài báo, một biểu đồ",
    body: `
      <p class="lede">Bài luận nghị luận (15% bài thi, 10 điểm, 55 phút) đưa ra một câu hỏi và ba nguồn có quan điểm khác nhau, một trong số đó là âm thanh nghe hai lần. Bạn chọn một lập trường và bảo vệ nó bằng cả ba nguồn.</p>
      <p>Một đề luyện tập đầy đủ, viết cho Atlas (thành phố và các con số là giả định):</p>
      <p lang="es"><b>${M.PROMPT}</b></p>
      <p><b>Fuente 1</b>, ${M.SOURCES[0].name}:</p>
      ${say(M.ESSAY_AUDIO, "Nghe Fuente 1", 'report', M.LANG, 2)}
      <p><b>Fuente 2</b>, ${M.SOURCES[1].name}:</p>
      <blockquote lang="es">${M.ESSAY_ARTICLE}</blockquote>
      <p><b>Fuente 3</b>, ${M.SOURCES[2].name}:</p>
      ${chart}
      <p>Hãy đọc cả ba nguồn trước khi chọn phe, và ghi chú mỗi nguồn dùng để làm gì: âm thanh cho các giọng nói (một chủ tiệm, các bác sĩ, những cư dân lớn tuổi), bài báo cho một phản đối, biểu đồ cho những con số kiểm chứng cả hai.</p>`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "Ba nguồn, chia ra",
  },
  {
    kicker: '6.10 · claims and evidence', title: "Gắn luận điểm với các nguồn", sub: "mỗi nguồn đều được dùng, mỗi luận điểm đều được hỗ trợ",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="es">${c.es}</td><td>${c.srcs.map(x => `Fuente ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in Spanish: ${es("según la Fuente 3, …")}; ${es("como afirma el autor del artículo, …")}; ${es("el reportaje (Fuente 1) muestra que…")}; a short quotation in ${es('« »')} or a paraphrase. The CED allows citing by number, title or author.</p>
      <p>Then turn the claims into a position: ${es(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "Mỗi luận điểm gắn với bằng chứng của nó",
  },
  {
    kicker: '6.11 · organizing the essay', title: "Bài luận, từng đoạn một", sub: "một bản nháp cuối hoàn chỉnh",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="es">${p.es}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${es("siempre que…")}), which the scoring notes allow; every body paragraph opens with its claim and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${es("es cierto… no obstante…")}); the conclusion ends on a hypothetical (${es("Si las ciudades ampliaran…, nadie tendría…")}).</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "Năm đoạn văn, trải ra",
  },
  {
    kicker: '6.12 · the scoring guidelines', title: "Bài luận được chấm thế nào", sub: `${M.TOTAL} ý trong năm hàng`,
    body: `
      <p class="lede">The Argumentative Essay is scored on five rows. The board raises each row to its points:</p>
      <table class="data">${M.RUBRIC.map(r => `<tr><td>${r.row}</td><td>${r.name}</td><td>${r.pts}</td><td>${r.need}</td></tr>`).join('')}</table>
      <p>Two scoring notes from the CED change how you write:</p>
      <ul>
        <li>A qualified or conditional position (‘it depends…’) can earn the position point, as long as it responds directly to the prompt.</li>
        <li>Responses mostly in English earn no points in language control, and a response in English earns no position point.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written Spanish, counts: accents (${es("está, más, también")}), opening marks (${es('¿…? ¡…!')}), lower case for days, months, languages and nationalities (${es("el lunes, en mayo, el español, los mexicanos")}). Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: "Năm hàng, mười điểm",
  },
  {
    kicker: "Kỳ thi · Bài luận nghị luận", title: "55 phút", sub: "đếm ngược, hai lần nghe, lập kế hoạch, viết, rà soát",
    body: `
      <p class="lede">Trong bài thi, bài luận có ${M.MINUTES} phút. Trước khi âm thanh phát, một đồng hồ đếm ngược ${M.COUNTDOWN} phút xuất hiện: hãy đọc đề và hai nguồn viết trong lúc chờ.</p>
      <p>Hình dẫn một chiếc đồng hồ chạy dọc một kế hoạch gợi ý (cách chia của Atlas; chỉ phần đếm ngược là của College Board):</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} phút</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>Trong lúc đếm ngược, hãy gạch chân ở mỗi nguồn viết một sự kiện bạn có thể dùng và một sự kiện bạn sẽ phải đáp lại.</li>
        <li>Dùng hai lần nghe như ở trang bản tin: nắm ý chung trước, rồi đến chi tiết và thái độ của người nói.</li>
        <li>Lên kế hoạch trên giấy trước khi viết: lập trường trong một câu, ba luận điểm, một nguồn cho mỗi luận điểm, một sự nhượng bộ.</li>
        <li>Hãy viết bằng tiếng Tây Ban Nha ngay từ đầu; dịch từ tiếng Anh tốn thời gian và lộ ra ở hàng kiểm soát ngôn ngữ.</li>
      </ul>`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "Chiếc đồng hồ dọc theo kế hoạch",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Thế giới Đại Tây Dương: châu Âu, châu Phi và châu Mỹ, dưới dạng phù điêu giấy.", facts: () => [["các địa điểm được ghim", `${M.PLACES.length}`]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.es} (${p.en}): ${p.what}.`, facts: () => [['country', p.has.join(' and ')]] }])),
  plays: { text: "Bản ghi âm dọc theo một dải thời gian, phát hai lần: lần đầu (màu xanh) để nắm ý chung, lần thứ hai (màu đỏ) cho chi tiết và thái độ.", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "lần phát thứ hai" : 'first play']]; } },
  radio: { text: "Bản tin âm thanh: một ngôi làng có nước đến từ một sông băng (viết cho Atlas, giọng người Bolivia).", facts: () => [['lines', `${M.REPORT.length}`]] },
  times: { text: "Số phút từ mỗi khu phố đến trung tâm, trước (màu giấy) và sau (màu xanh) khi có cáp treo (giả định).", facts: () => M.COMMUTE.map(r => [r.barrio, `${r.before} → ${r.after}`]) },
  left: { text: "La Quebrada: không có trạm, nên hầu như không đổi. Lời phàn nàn của bài báo, thành một con số.", facts: () => { const r = M.COMMUTE.find(x => !x.cable); return [[r.barrio, `${r.before} → ${r.after} phút`]]; } },
  cable: { text: "Cáp treo: bốn trạm nối các khu phố trên đồi với tàu điện ngầm.", facts: () => [['stations', '4']] },
  ties: { text: "Mỗi luận điểm trong bài báo nối với hàng của biểu đồ chứng minh nó.", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "Một từ lạ (màu đỏ) và các manh mối của nó (màu xanh): nó kéo dài bao lâu, và gây ra điều gì.", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? M.CONTEXT.en : '…']]; } },
  realsi: { text: "Một điều kiện có thật: si + hiện tại, rồi tương lai. Nó có thể xảy ra.", facts: () => [['', M.REAL.en]] },
  hyposi: { text: "Cùng một câu, có thật hoặc giả định: si + imperfecto del subjuntivo, rồi thức điều kiện.", facts: s => { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return [['now', h.words.join(' ')], ['', h.mood]]; } },
  lever: { text: "Lựa chọn của người nói: coi điều kiện là có thể, hay là không phải vậy.", facts: () => [['real', "si + hiện tại"], ['hypothetical', "si + imperfecto del subjuntivo"]] },
  conj: { text: "Imperfecto del subjuntivo: dạng ellos của thì pretérito, bỏ -ron, thêm -ra.", facts: s => { const k = M.turn(s, 'imperf', 6).k; return [[M.PERSONS[k], M.VERBS.map(v => M.imperf(v, k)).join(' · ')]]; } },
  connector: { text: "Một từ nối giữa hai mệnh đề: đổi nó thì quan hệ cũng đổi.", facts: s => { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return [[c.c, c.rel]]; } },
  prompt: { text: "Câu hỏi của bài luận: hãy chọn một lập trường về nó.", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "Ba nguồn: một bản tin âm thanh (nghe hai lần), một bài báo ý kiến, một biểu đồ.", facts: () => M.SOURCES.map(s => [s.es, s.name]) },
  claimties: { text: "Ba luận điểm, mỗi luận điểm gắn với các nguồn hỗ trợ nó. Mỗi nguồn được dùng ít nhất một lần.", facts: () => M.CLAIMS.map(c => [c.es, c.srcs.join(' + ')]) },
  paras: { text: "Năm đoạn của bài luận, theo thứ tự.", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `Năm hàng của hướng dẫn chấm điểm, tổng cộng ${M.TOTAL} điểm.`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `${M.MINUTES} phút: bộ đếm ngược ${M.COUNTDOWN} phút, rồi một kế hoạch gợi ý.`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "Đồng hồ đang ở đâu.", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
