// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date, number and quotation comes from model.js (sources there).
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const L = M.THINKERS;

export const PAGES = [
  {
    kicker: "Chương 13", title: "Cách mạng khoa học và Khai sáng", sub: "những cách hiểu biết mới, những ý tưởng mới về chính quyền",
    body: `
      <p class="lede">Trong nhiều thế kỉ, người châu Âu trả lời những câu hỏi lớn bằng cách tìm đến các tác giả cổ đại và Giáo hội. Khoảng từ ${M.COPERNICUS} đến ${M.DOCS.at(-1).y}, ngày càng nhiều người bắt đầu trả lời chúng theo một cách mới: tự quan sát, kiểm chứng và suy luận.</p>
      <p>Đầu tiên là <b>Cách mạng Khoa học</b>, thay đổi cách người ta nhìn vũ trụ. Sau đó là <b>Thời kì Khai sáng</b>, khi các nhà tư tưởng dùng lí trí để hỏi con người nên được cai trị như thế nào. Những ý tưởng của họ đã góp phần hình thành Tuyên ngôn Độc lập và Hiến pháp Hoa Kỳ.</p>
      <p>Hình cho thấy, trong ${red('red')}, các thành phố nơi một số cuốn sách lớn của thời kì này được viết, khi năm tháng trôi qua.</p>`,
    cam: { target: camAt(8, 49), az: 0, el: 62, dist: 46 }, lit: 'places', look: {}, scene: 'eu',
    fig: "Nơi những ý tưởng mới bắt đầu",
  },
  {
    kicker: '13.1', title: "Mặt Trời ở trung tâm", sub: "Copernicus, Kepler và Galileo",
    body: `
      <p class="lede">Từ thời Hy Lạp cổ đại, hầu hết người châu Âu tin rằng Trái Đất đứng yên ở trung tâm vũ trụ, còn Mặt Trời, Mặt Trăng, các hành tinh và các ngôi sao quay quanh nó. Giáo hội cũng dạy quan điểm này.</p>
      <ul class="rules">
        <li>Năm ${M.COPERNICUS}, nhà thiên văn người Ba Lan <b>Nicolaus Copernicus</b> xuất bản một cuốn sách lập luận rằng ${red("Mặt Trời")} ở trung tâm, và ${blue('Earth')} là một hành tinh quay quanh nó.</li>
        <li>Năm ${M.KEPLER}, <b>Johannes Kepler</b> dùng các phép đo cẩn thận để chứng minh rằng các hành tinh chuyển động theo hình elip (hình tròn bị kéo dài), không phải hình tròn hoàn hảo.</li>
        <li>Từ ${M.GALILEO.scope}, <b>Galileo Galilei</b> hướng kính thiên văn lên bầu trời. Ông thấy các ngọn núi trên Mặt Trăng và, vào năm ${M.GALILEO.moons}, các mặt trăng quay quanh Sao Mộc: bằng chứng rằng không phải mọi thứ đều quay quanh Trái Đất.</li>
      </ul>
      <p>Việc Galileo ủng hộ Copernicus đã gây rắc rối cho ông. Năm ${M.GALILEO.trial}, một tòa án của Giáo hội buộc ông phải rút lại quan điểm của mình, và ông sống phần đời còn lại trong cảnh bị quản thúc tại nhà.</p>`,
    cam: { target: [ST.sky, 0, 0.4], az: 0, el: 48, dist: 25 }, lit: 'center', look: {}, scene: 'sky',
    fig: "Từ Trái Đất ở trung tâm đến Mặt Trời",
  },
  {
    kicker: '13.2', title: "Isaac Newton", sub: "một bộ định luật cho cả bầu trời và Trái Đất",
    body: `
      <p class="lede">Năm ${M.NEWTON.principia}, nhà khoa học người Anh <b>Isaac Newton</b> xuất bản cuốn <i>Principia</i>, một trong những cuốn sách khoa học quan trọng nhất từng được viết.</p>
      ${rows(["Ý tưởng của Newton", "nội dung của định luật"], M.LAWS)}
      <p>Một định luật hấp dẫn giải thích cả quả táo rơi lẫn các hành tinh. Newton hình dung một khẩu đại bác trên đỉnh một ngọn núi rất cao, như trong hình. Một phát đạn chậm rơi xuống đất. Một phát đạn nhanh hơn rơi xa hơn. Bắn đủ nhanh, và viên đạn rơi vòng quanh Trái Đất mà không bao giờ chạm đất: đó là một <b>quỹ đạo</b>.</p>`,
    cam: { target: [ST.cannon, 0.8, 0], az: 0, el: 6, dist: 30 }, lit: 'ball', look: {}, scene: 'cannon',
    fig: "Khẩu đại bác của Newton",
  },
  {
    kicker: '13.3', title: "Phương pháp khoa học", sub: "Bacon và Descartes",
    body: `
      <p class="lede">Các nhà khoa học mới cần một cách đáng tin cậy để tìm ra điều gì là đúng. Hai nhà tư tưởng đã góp phần định hình nó.</p>
      <ul class="rules">
        <li><b>Francis Bacon</b>, một nhà văn người Anh, lập luận vào năm ${M.BACON} rằng con người nên tìm hiểu tự nhiên bằng cách quan sát và làm thí nghiệm, chứ không chỉ tin vào những cuốn sách cũ.</li>
        <li><b>René Descartes</b>, một nhà tư tưởng người Pháp, viết vào năm ${M.DESCARTES} rằng ta nên nghi ngờ mọi thứ cho đến khi lí trí chứng minh được. Điều duy nhất ông không thể nghi ngờ là việc ông đang suy nghĩ: “Tôi tư duy, nên tôi tồn tại.”</li>
      </ul>
      <p>Các ý tưởng của họ cùng nhau phát triển thành <b>phương pháp khoa học</b>, chu trình trong hình: đặt câu hỏi, đưa ra giả thuyết, kiểm tra nó, quan sát và đo đạc, rồi rút ra một kết luận mà người khác có thể kiểm chứng. Các dụng cụ mới cũng giúp ích, như kính hiển vi, kính thiên văn và khí áp kế (${M.TORRICELLI}).</p>
      <p>Nhiều nhà khoa học trong số này theo tôn giáo. Họ tin rằng mình đang khám phá những định luật mà Chúa dùng để vận hành thế giới.</p>`,
    cam: { target: [ST.method, -0.3, 0], az: 0, el: 6, dist: 40 }, lit: 'step', look: {}, scene: 'method',
    fig: "Phương pháp khoa học",
  },
  {
    kicker: '13.4', title: "Thời đại Khai sáng", sub: "lí trí được áp dụng vào chính quyền và xã hội",
    body: `
      <p class="lede">Nếu lí trí có thể giải thích tự nhiên, các nhà tư tưởng hỏi, thì liệu nó có thể chỉ ra con người nên sống và được cai trị như thế nào không? Phong trào này được gọi là <b>Thời kì Khai sáng</b>.</p>
      ${rows(['thinker', "ý tưởng lớn"], L.map(t => [`${t.name}<br><small>${t.book}, ${t.y}</small>`, t.idea]))}
      <p>Ý tưởng then chốt là <b>quyền tự nhiên</b>, thứ mà mỗi người sinh ra đã có và không chính quyền nào được lấy đi: theo lời Locke, “sinh mạng, tự do và tài sản”. Rousseau mở đầu cuốn sách của mình: “Con người sinh ra tự do, nhưng đâu đâu cũng bị xiềng xích.”</p>`,
    cam: { target: camAt(4, 49), az: 0, el: 62, dist: 34 }, lit: 'places', look: {}, scene: 'eu',
    fig: "Nơi các nhà tư tưởng viết sách",
  },
  {
    kicker: '13.5', title: "Phân chia quyền lực", sub: "Ba nhánh quyền lực của Montesquieu",
    body: `
      <p class="lede">Năm ${L[1].y}, nhà văn người Pháp <b>Montesquieu</b> lập luận rằng tự do chỉ được bảo đảm khi quyền lực của chính quyền được tách ra, để không một người hay một nhóm nào nắm hết.</p>
      ${rows(['branch', "công việc của nó", "ở Hoa Kỳ"], M.BRANCHES)}
      <p>Mỗi nhánh có thể hạn chế, hay <b>kiềm chế</b>, các nhánh khác, nên ba nhánh luôn giữ được sự <b>cân bằng</b>. Hình cho thấy từng sự kiềm chế một.</p>
      <p>Những người viết Hiến pháp Hoa Kỳ đã nghiên cứu Montesquieu kĩ lưỡng. James Madison viết vào năm ${M.FED47}: “Nhà tiên tri luôn được hỏi ý và được trích dẫn về chủ đề này là Montesquieu lừng danh.”</p>`,
    cam: { target: [ST.branches, 1.4, 0], az: 0, el: 16, dist: 37 }, lit: 'check', look: {}, scene: 'branches',
    fig: "Kiểm soát và cân bằng",
  },
  {
    kicker: '13.6', title: "Những ý tưởng đã xây dựng nên các chính quyền", sub: "từ Thời kì Khai sáng đến Hiến pháp",
    body: `
      <p class="lede">Những ý tưởng của Thời kì Khai sáng không chỉ nằm trong sách. Chúng được viết vào luật pháp của các chính quyền mới.</p>
      <ul class="rules">
        <li><b>Tuyên ngôn Độc lập</b> (${M.DOCS[1].y}) vang lại tư tưởng của Locke: “mọi người sinh ra đều bình đẳng, được Đấng Tạo hóa ban cho những quyền không ai có thể tước đoạt, trong đó có quyền được sống, quyền được tự do và quyền mưu cầu hạnh phúc.” Chính quyền, theo bản tuyên ngôn, có quyền lực từ “sự đồng thuận của người bị trị”.</li>
        <li><b>Hiến pháp Hoa Kỳ</b> (${M.DOCS[2].y}) theo Montesquieu, chia quyền lực cho ba nhánh. <b>Tuyên ngôn Nhân quyền</b> (${M.DOCS[4].y}) bảo vệ những quyền tự do mà Voltaire đã bênh vực, như tự do ngôn luận và tôn giáo.</li>
        <li>Năm ${M.DOCS[3].y}, <b>Tuyên ngôn Nhân quyền và Dân quyền</b> của Cách mạng Pháp tuyên bố rằng mọi người đàn ông sinh ra đều tự do và bình đẳng về quyền.</li>
      </ul>
      <p>Lúc đầu, những lời hứa này không được thực hiện cho tất cả mọi người: người bị nô lệ và phụ nữ bị bỏ ra ngoài. Nhưng các ý tưởng về quyền tự nhiên và bình đẳng đã cho họ những lời lẽ để đòi các quyền đó sau này.</p>`,
    cam: { target: [ST.time, 0.8, 0], az: 0, el: 30, dist: 42 }, lit: 'docs', look: {}, scene: 'time',
    fig: "Từ sách vở đến các văn kiện lập quốc",
  },
];

export const PLATES = {
  land: { text: "Châu Âu, nơi Cách mạng Khoa học và Thời kì Khai sáng bắt đầu.", facts: () => [] },
  places: { text: "Các thành phố nơi một số cuốn sách lớn của thời đại được viết.", facts: () => M.PLACES.map(p => [`${p.name}, ${p.y}`, p.who]) },
  orbits: { text: "Các quỹ đạo quanh tâm. Kích thước, khoảng cách và tốc độ không theo tỉ lệ.", facts: () => [["Kepler", `${M.KEPLER}: hình elip, không phải hình tròn`]] },
  center: { text: "Thứ nằm ở trung tâm: Trái Đất theo quan điểm cũ, Mặt Trời theo Copernicus.", facts: s => [['now', M.helio(s.c) > 0.5 ? "Mặt Trời ở trung tâm" : "Trái Đất ở trung tâm"], ["Copernicus", `${M.COPERNICUS}`]] },
  earth: { text: "Trái Đất: một hành tinh tự quay mỗi ngày và quay quanh Mặt Trời mỗi năm.", facts: () => [] },
  planets: { text: "Các hành tinh gần Mặt Trời nhất.", facts: () => M.ORBITS.map(([n]) => [n, '']) },
  globe: { text: "Trái Đất, hút mọi vật về phía tâm của nó.", facts: () => [] },
  mountain: { text: "Ngọn núi do Newton tưởng tượng, cao đến mức đỉnh của nó nằm trên bầu khí quyển.", facts: () => [] },
  paths: { text: "Đường đi của các phát đạn trước: phát càng nhanh thì rơi càng xa quanh Trái Đất.", facts: () => [] },
  ball: { text: "Phát đạn đang bay: nó rơi về phía Trái Đất suốt thời gian đó, nhưng chuyển động ngang nhanh đến mức mặt đất cong đi bên dưới nó.", facts: s => [['shot', `${M.shotOf(s.c) + 1} of ${M.CANNON.shots.length}`], ['speed', `${Math.round(100 * M.CANNON.shots[M.shotOf(s.c)])}% tốc độ quỹ đạo`]] },
  cycle: { text: "Phương pháp khoa học: một chu trình gồm các câu hỏi và các thử nghiệm.", facts: () => M.METHOD.map((t, i) => [`${i + 1}`, t]) },
  step: { text: "Bước mà chu trình đang ở.", facts: s => [['step', M.METHOD[M.cycStep(s.c)]]] },
  reason: { text: "Lí trí và bằng chứng: Bacon nhấn mạnh thí nghiệm, Descartes nhấn mạnh suy luận.", facts: () => [["Bacon", `${M.BACON}`], ["Descartes", `${M.DESCARTES}`]] },
  branches: { text: "Ba nhánh của chính quyền, mỗi nhánh có công việc riêng.", facts: () => M.BRANCHES.map(([n, w, who]) => [n, `${w} (${who})`]) },
  check: { text: "Một sự kiềm chế: một nhánh hạn chế nhánh khác.", facts: s => [['now', M.CHECKS[M.chkI(s.c)][2]]] },
  timeline: { text: "Những năm từ Copernicus đến Tuyên ngôn Nhân quyền.", facts: s => [['year', `${Math.round(M.tlYear(s.c))}`]] },
  ideas: { text: "Những cuốn sách lớn về khoa học và tư tưởng.", facts: () => M.EVENTS.filter(([y]) => !M.DOCS.some(d => d.y === y)).map(([y, t]) => [`${y}`, t]) },
  docs: { text: "Các văn kiện lập quốc đưa tư tưởng Khai sáng vào luật pháp.", facts: () => M.DOCS.map(d => [`${d.y}`, `${d.name}: ${d.what}`]) },
  cursor: { text: "Năm mà dòng thời gian đã đến.", facts: s => [['year', `${Math.round(M.tlYear(s.c))}`]] },
};
