// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, yr = M.yr, span = M.span;
const B = Object.fromEntries(M.BATTLES.map(b => [b.key, b]));

export const PAGES = [
  {
    kicker: "Chương 7", title: "Hy Lạp cổ đại", sub: "thành bang, dân chủ và những ý tưởng lớn",
    body: `
      <p class="lede">Hy Lạp cổ đại chưa bao giờ là một quốc gia thống nhất. Đó là hàng trăm thành bang nhỏ, độc lập, cùng chung ngôn ngữ, các vị thần, các câu chuyện và Thế vận hội Olympic, và thường đánh nhau.</p>
      <p>Trong khoảng từ 800 đến 300 BCE, những thành phố nhỏ này đã tạo ra những ý tưởng mà thế giới vẫn dùng đến ngày nay: <b>dân chủ</b>, việc viết sử, kịch nghệ, triết học và những kiểu mới của khoa học, nghệ thuật và xây dựng.</p>
      <p>Hình cho thấy thế giới Hy Lạp màu <span style="color:var(--red)">đỏ</span>: lục địa Hy Lạp, các đảo của biển Aegean và bờ biển Tiểu Á (nay là Thổ Nhĩ Kỳ), với những con tàu chở người di cư đến các thuộc địa mới.</p>`,
    cam: { target: camAt('sea', 19.5, 38.8), az: 0, el: 62, dist: 58 }, lit: 'greeks', look: { war: 0 }, scene: 'sea',
    fig: "Thế giới Hy Lạp",
  },
  {
    kicker: '7.1', title: "Núi, biển và polis", sub: "vì sao Hy Lạp là nhiều thành phố chứ không phải một",
    body: `
      <p class="lede">Hy Lạp là vùng đất có núi đá, sông ngắn, ít đất bằng để canh tác và hàng trăm hòn đảo. Núi và biển chia cắt các cộng đồng với nhau, nên mỗi nơi phát triển thành một <b>polis</b> riêng, hay thành bang.</p>
      <ul class="rules">
        <li>Một polis là một thành phố cùng đất canh tác quanh nó, có chính quyền, luật pháp và quân đội riêng. Ở trung tâm là một ngọn đồi cao có tường thành, gọi là <b>acropolis</b>, cùng một khu chợ và nơi họp, gọi là <b>agora</b>.</li>
        <li>Vì đất canh tác tốt khan hiếm, người Hy Lạp hướng ra biển để đánh cá và buôn bán dầu ô liu, rượu vang và đồ gốm.</li>
        <li>Khi một polis trở nên quá đông, nó gửi người đi lập các <b>thuộc địa</b> quanh Địa Trung Hải và Biển Đen, như Syracuse (khoảng ${yr(M.COLONIES[0].y)}) và Byzantium (khoảng ${yr(M.COLONIES[3].y)}).</li>
      </ul>
      <p>Những dân tộc trước đó cũng từng sống ở đây: người <b>Minoan</b> trên đảo Crete (khoảng ${span(...M.EARLY.minoan)}) và người <b>Mycenae</b> hiếu chiến trên lục địa (khoảng ${span(...M.EARLY.mycenae)}). Người Hy Lạp sau này kể những câu chuyện về thời đại của họ, như Chiến tranh thành Troy trong <i>Iliad</i> của Homer. Theo truyền thống, Thế vận hội Olympic đầu tiên được tổ chức vào năm ${yr(M.OLYMPICS)}.</p>`,
    cam: { target: camAt('sea', 18, 39), az: 0, el: 62, dist: 56 }, lit: 'colonies', look: { war: 0 }, scene: 'sea',
    fig: "Các thành bang và thuộc địa",
  },
  {
    kicker: '7.2', title: "Athens", sub: "nền dân chủ đầu tiên",
    body: `
      <p class="lede">Các thành phố Hy Lạp thời đầu do các vua cai trị, rồi do một vài gia đình giàu có. Năm ${yr(M.ATHENS.cleisthenes)}, một nhà lãnh đạo của Athens tên là <b>Cleisthenes</b> trao quyền cho các công dân. Đó là khởi đầu của <b>dân chủ</b>, “quyền lực thuộc về nhân dân”.</p>
      <ul class="rules">
        <li>Đó là một <b>nền dân chủ trực tiếp</b>: công dân tự biểu quyết về các đạo luật trong <b>Đại hội công dân</b>, họp khoảng ${M.ATHENS.meetings} lần mỗi năm trên một ngọn đồi gọi là Pnyx. Bất kì công dân nào cũng được phát biểu.</li>
        <li>Một <b>Hội đồng ${M.ATHENS.council} người</b>, được chọn bằng bốc thăm mỗi năm từ ${M.ATHENS.tribes} bộ lạc, chuẩn bị công việc cho Đại hội. Các bồi thẩm đoàn gồm hàng trăm công dân quyết định các phiên xét xử.</li>
        <li>Mỗi năm một lần, Đại hội có thể <b>trục xuất bằng bỏ phiếu mảnh gốm</b> một nhà lãnh đạo nguy hiểm, đuổi ông ta đi mười năm, nếu có ít nhất ${k(M.ATHENS.quorum)} phiếu được bỏ.</li>
      </ul>
      <p>Nhưng chỉ những người đàn ông trưởng thành tự do có cha mẹ là người Athens (sau ${yr(M.ATHENS.citizenLaw)}, là cả cha lẫn mẹ) mới là công dân. Phụ nữ, người bị nô lệ và người ngoại quốc sống ở Athens, cộng lại là phần lớn dân cư, không được bỏ phiếu. Trong hình, các công dân màu <span style="color:var(--red)">đỏ</span> bỏ phiếu; những người đứng sau họ thì không.</p>`,
    cam: { target: [ST.polis - 5.5, 0.4, 0.4], az: 0, el: 34, dist: 24 }, lit: 'hands', look: { war: 0 }, scene: 'athens',
    fig: "Đại hội công dân biểu quyết",
  },
  {
    kicker: '7.3', title: "Sparta", sub: "một thành phố xây dựng cho chiến tranh",
    body: `
      <p class="lede">Sparta, ở phía nam Hy Lạp, tự biến mình thành đội quân mạnh nhất Hy Lạp, và xây dựng toàn bộ lối sống quanh điều đó.</p>
      <ul class="rules">
        <li>Sparta do <b>${M.SPARTA.kings} vua</b> cai trị, họ chỉ huy quân đội, một <b>hội đồng gồm ${M.SPARTA.elders} trưởng lão</b> trên ${M.SPARTA.elderAge} tuổi, và <b>${M.SPARTA.ephors} ephor</b> được bầu mỗi năm để điều hành công việc hằng ngày. Một đại hội của những người đàn ông Sparta chấp thuận hoặc bác bỏ các kế hoạch của hội đồng.</li>
        <li>Ở tuổi ${M.SPARTA.school}, các cậu bé rời nhà để rèn luyện thành lính. Họ sống cực khổ, ăn ít, để trở nên cứng cỏi và biết vâng lời. Đàn ông phục vụ trong quân đội gần hết cuộc đời.</li>
        <li>Phụ nữ Sparta được kì vọng phải khỏe mạnh và cường tráng. Họ có thể sở hữu đất và có nhiều tự do hơn phụ nữ ở Athens.</li>
        <li>Công việc do các <b>helot</b> làm, là những người bị nô lệ cày cấy đất của Sparta. Họ đông hơn người Sparta rất nhiều, và người Sparta sợ họ nổi dậy.</li>
      </ul>
      <p>Athens coi trọng thương mại, nghệ thuật và tranh luận; Sparta coi trọng kỉ luật, sự vâng lời và chiến tranh.</p>`,
    cam: { target: [ST.polis + 5.5, 0.4, 0], az: 0, el: 34, dist: 24 }, lit: 'kings', look: { war: 0 }, scene: 'sparta',
    fig: "Các vua, trưởng lão, lính và helot",
  },
  {
    kicker: '7.4', title: "Các cuộc chiến với Ba Tư, và với nhau", sub: `${span(B.marathon.y, M.WAR.pelop[1])}`,
    body: `
      <p class="lede"><b>Đế quốc Ba Tư</b>, đế quốc lớn nhất thời đó, cai trị các thành phố Hy Lạp ở Tiểu Á. Khi họ nổi dậy với sự giúp đỡ của Athens, Ba Tư xâm lược Hy Lạp.</p>
      <ul class="rules">
        <li><b>Marathon</b>, ${yr(B.marathon.y)}: quân đội của vua Darius đổ bộ gần Athens, và người Athens ít quân hơn đã đánh bại nó. Truyền thuyết kể rằng một người chạy đã mang tin về Athens.</li>
        <li><b>Thermopylae</b>, ${yr(B.thermopylae.y)}: Xerxes, con trai của Darius, xâm lược với một đội quân khổng lồ. Ở một con đèo hẹp, khoảng 300 người Sparta và đồng minh đã cầm chân quân Ba Tư nhiều ngày trước khi bị giết.</li>
        <li><b>Salamis</b>, ${yr(B.salamis.y)}: hải quân Athens vây và đánh chìm phần lớn hạm đội Ba Tư. Một năm sau, tại Plataea, người Hy Lạp thắng trên bộ, và Ba Tư bỏ cuộc.</li>
      </ul>
      <p>Sau đó Athens dẫn đầu một liên minh các thành phố, <b>Liên minh Delos</b> (${yr(M.WAR.league)}), và trở nên giàu có, hùng mạnh nhờ nó. Sparta và các đồng minh lo sợ Athens, và năm ${yr(M.WAR.pelop[0])} <b>Chiến tranh Peloponnese</b> bắt đầu. Cuộc chiến kéo dài đến ${yr(M.WAR.pelop[1])}, khi Sparta thắng. Cuộc chiến dài làm các thành phố Hy Lạp suy yếu.</p>`,
    cam: { target: camAt('sea', 25, 39), az: 0, el: 62, dist: 38 }, lit: 'battles', look: { war: 1 }, scene: 'war',
    fig: "Các cuộc chiến Ba Tư",
  },
  {
    kicker: '7.5', title: "Thời kì hoàng kim", sub: "Pericles, đền Parthenon và các triết gia",
    body: `
      <p class="lede">Trong những năm sau các cuộc chiến Ba Tư, dưới thời nhà lãnh đạo <b>Pericles</b> (người dẫn dắt Athens từ khoảng ${span(...M.PARTH.pericles)}), Athens có một thời kì hoàng kim.</p>
      <ul class="rules">
        <li>Athens xây lại các đền thờ. <b>Parthenon</b>, đền thờ nữ thần Athena, được xây ${span(...M.PARTH.built)}, với ${M.PARTH.cols} cột ở mỗi đầu và ${M.PARTH.side} cột dọc mỗi bên, như trong hình.</li>
        <li>Các nhà văn sáng tạo ra <b>bi kịch</b> và <b>hài kịch</b> cho sân khấu. Herodotus viết một trong những cuốn sử đầu tiên, về các cuộc chiến Ba Tư, và Hippocrates dạy rằng bệnh tật có nguyên nhân tự nhiên, không phải do lời nguyền.</li>
      </ul>
      <p>Các <b>triết gia</b> Hy Lạp, “những người yêu mến trí tuệ”, dùng lí trí để hỏi con người nên sống như thế nào:</p>
      <table class="data">
        <tr><th>ai</th><th>sống vào</th><th>nổi tiếng vì</th></tr>
        ${M.TEACHERS.slice(0, 3).map(([n, l, w]) => `<tr><td>${n}</td><td>${l}</td><td>${w}</td></tr>`).join('')}
      </table>
      <p>Socrates bị đưa ra xét xử và bị kết án tử hình năm ${yr(-399)}. Học trò của ông là Plato ghi lại các ý tưởng của ông, và học trò của Plato là Aristotle dạy một hoàng tử trẻ của Macedonia: Alexander.</p>`,
    cam: { target: [ST.golden + 1, 0.8, 0], az: -16, el: 28, dist: 40 }, lit: 'newcol', look: { war: 0 }, scene: 'golden',
    fig: "Parthenon mọc lên",
  },
  {
    kicker: '7.6', title: "Alexander Đại đế", sub: "Văn hóa Hy Lạp lan về phía đông",
    body: `
      <p class="lede">Ở phía bắc Hy Lạp là vương quốc <b>Macedonia</b>. Vua của nó, Philip II, đã chinh phục các thành phố Hy Lạp đã suy yếu trong trận Chaeronea năm ${yr(M.ALEX.chaeronea)}.</p>
      <p>Con trai ông là <b>Alexander</b> lên làm vua năm 20 tuổi và trị vì ${span(...M.ALEX.reign)}. Năm ${yr(M.MARCH[0][3])}, ông xâm lược Đế quốc Ba Tư. Trong khoảng mười năm chiến tranh, ông chinh phục toàn bộ đế quốc này, từ Ai Cập đến rìa Ấn Độ, và chưa từng thua một trận nào. Các binh lính mệt mỏi của ông từ chối đi xa hơn, và ông qua đời ở Babylon năm ${yr(M.ALEX.reign[1])}, ở tuổi ${M.ALEX.age}.</p>
      <p>Các tướng của ông chia đế quốc thành các vương quốc, nhưng văn hóa Hy Lạp lan khắp chúng. Sự pha trộn giữa lối sống Hy Lạp, Ba Tư, Ai Cập và Ấn Độ này gọi là văn hóa <b>Hellenistic</b>. Thành phố lớn nhất của nó là <b>Alexandria</b> ở Ai Cập, với một thư viện khổng lồ, nơi Euclid viết cuốn hình học của mình.</p>`,
    cam: { target: camAt('alex', 48, 32), az: 0, el: 62, dist: 62 }, lit: 'march', look: { war: 0 }, scene: 'alex',
    fig: "Cuộc hành quân của Alexander",
  },
];

export const PLATES = {
  sealand: { text: "Đông Địa Trung Hải: núi, đảo và biển.", facts: () => [] },
  greeks: { text: "Các vùng đất Hy Lạp: lục địa, các đảo Aegean và bờ biển Tiểu Á.", facts: () => [['city-states', "hàng trăm, mỗi thành bang độc lập"]] },
  persia: { text: "Đế quốc Ba Tư, cai trị từ Tiểu Á và Ai Cập đến Ấn Độ.", facts: () => [["các vua đã xâm lược Hy Lạp", "Darius I, Xerxes"]] },
  poleis: { text: "Một số thành bang hàng đầu.", facts: () => M.POLEIS.map(([n]) => [n, '']) },
  colonies: { text: "Các thuộc địa Hy Lạp: những thành phố mới do người di cư từ các thành phố cũ lập nên.", facts: () => M.COLONIES.map(c => [c.name, `từ ${c.from}, khoảng ${yr(c.y)}`]) },
  armies: { text: "Các cuộc xâm lược của Ba Tư: Darius bằng đường biển năm 490 BCE, Xerxes bằng đường bộ và đường biển năm 480 BCE.", facts: () => [] },
  battles: { text: "Những trận đánh lớn của các cuộc chiến Ba Tư.", facts: () => M.BATTLES.map(b => [`${b.name}, ${yr(b.y)}`, b.win]) },
  voters: { text: "Công dân: những người đàn ông trưởng thành tự do có cha mẹ là người Athens. Chỉ họ mới bỏ phiếu trong Đại hội.", facts: () => [["Các buổi họp Đại hội", `khoảng ${M.ATHENS.meetings} mỗi năm`]] },
  speaker: { text: "Bất kì công dân nào cũng có thể phát biểu trước Đại hội từ bục.", facts: () => [] },
  hands: { text: "Đại hội biểu quyết bằng giơ tay; đa số quyết định.", facts: s => { const v = M.voteCount(s.c); return v ? [['for', `${v.yes}`], ['against', `${v.no}`], ['result', v.yes > v.no ? 'passed' : 'failed']] : [['now', 'debate']]; } },
  nonvoters: { text: "Phụ nữ, người bị nô lệ và người ngoại quốc: phần lớn dân cư Athens, và không ai trong số họ được bỏ phiếu.", facts: () => [] },
  kings: { text: "Sparta có hai vua cùng lúc, từ hai dòng họ hoàng gia. Họ chỉ huy quân đội.", facts: () => [['kings', `${M.SPARTA.kings}`]] },
  elders: { text: "Hội đồng trưởng lão đề xuất luật và xét xử các tội nghiêm trọng.", facts: () => [['members', `${M.SPARTA.elders} người trên ${M.SPARTA.elderAge} tuổi, cùng với các vua`]] },
  ephors: { text: "Các ephor, được bầu mỗi năm, điều hành công việc hằng ngày và thậm chí có thể đưa một vị vua ra xét xử.", facts: () => [['ephors', `${M.SPARTA.ephors}`]] },
  soldiers: { text: "Các hoplite Sparta, bộ binh chiến đấu thành một khối chặt gọi là phalanx.", facts: () => [["bắt đầu rèn luyện từ tuổi", `${M.SPARTA.school}`]] },
  helots: { text: "Helot: những nông dân bị nô lệ trồng lương thực cho Sparta và đông hơn người Sparta rất nhiều.", facts: () => [] },
  parthenon: { text: "Parthenon, đền thờ Athena, trên Acropolis của Athens.", facts: s => [['built', span(...M.PARTH.built)], ["số cột đã dựng (hình)", `${M.colsUp(s.c)} of ${M.COLS}`]] },
  newcol: { text: "Một cột đang được dựng lên, xây từ các khối đá cẩm thạch chồng lên nhau.", facts: s => [["số cột đã dựng", `${M.colsUp(s.c)} of ${M.COLS}`]] },
  roof: { text: "Phù điêu diềm, các đầu hồi và mái, được chạm khắc các vị thần và anh hùng dưới sự chỉ đạo của nhà điêu khắc Phidias.", facts: () => [] },
  teachers: { text: "Một chuỗi các thầy giáo: người này dạy người kế tiếp.", facts: () => M.TEACHERS.map(([n, l]) => [n, l]) },
  alexland: { text: "Các vùng đất từ Hy Lạp đến Ấn Độ.", facts: () => [] },
  persempire: { text: "Đế quốc Ba Tư trước khi Alexander chinh phục.", facts: () => [] },
  empire: { text: "Đế quốc của Alexander, lớn dần khi ông hành quân.", facts: s => { const st = M.stopAt(M.marchU(s.c)); return [['reached', st[0]], ['year', yr(st[3])]]; } },
  march: { text: "Cuộc hành quân của Alexander, từ Macedonia đến Ấn Độ rồi trở về Babylon.", facts: () => [['reign', span(...M.ALEX.reign)], ["qua đời ở tuổi", `${M.ALEX.age}`]] },
  alexcities: { text: "Các thành phố trên đường hành quân. Alexander lập nhiều thành phố đặt tên là Alexandria.", facts: () => [] },
};
