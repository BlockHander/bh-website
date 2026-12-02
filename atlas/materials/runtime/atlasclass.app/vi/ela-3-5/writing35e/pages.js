// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The report and the story come from model.js. Kickers name the Common Core standards.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sample = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;

export const PAGES = [
  {
    kicker: "Chương 6", title: "Viết thông tin và viết tự sự", sub: "các sự kiện theo nhóm, và các câu chuyện theo thứ tự",
    body: `
      <p class="lede">Viết thông tin dạy người đọc về một chủ đề. Viết kể chuyện kể một câu chuyện. Cả hai đều cần một dàn ý.</p>
      <p>Trước khi viết một bài báo cáo về ${M.TOPIC.toLowerCase()}, hãy phân loại các sự kiện của bạn. Trong hình, mỗi sự kiện rơi vào hộp của tiểu chủ đề của nó: ${M.GROUPS.join(', ')}.</p>
      <p>Mỗi hộp trở thành một đoạn văn. Chỉ một bước đó biến một đống ghi chú thành một bài báo cáo.</p>`,
    cam: cam('sortbox', 11, { az: -8, el: 8, dy: 0.6 }), lit: 'gbFacts', look: {}, scene: 'sortbox',
    fig: "Các sự kiện được xếp vào tiểu chủ đề",
  },
  {
    kicker: "6.1 · Lớp 3–5", title: "Giới thiệu và nhóm lại", sub: "hình dạng của một bài báo cáo",
    body: `
      <p class="lede">Một bài viết thông tin bắt đầu bằng việc <b>giới thiệu chủ đề</b>, rồi <b>nhóm các thông tin liên quan</b> lại với nhau.</p>
      ${rows(['subtopic', 'facts'], M.GROUPS.map((g, i) => [g, M.FACTS.filter(f => f[1] === i).map(f => f[0]).join('; ')]))}
      <p>Mỗi nhóm có đoạn văn riêng, và thường có <b>tiêu đề</b> riêng. Tranh, sơ đồ và biểu đồ cũng có thể giúp giải thích.</p>
      ${sample("Octopuses are some of the strangest animals in the sea. They have amazing bodies, clever ways to catch food, and even cleverer ways to hide.")}
      <p>Phần giới thiệu này nêu tên chủ đề và báo trước ba nhóm.</p>`,
    cam: cam('sortbox', 11, { az: 8, el: 6, dy: 0.6 }), lit: 'gbBoxes', look: {}, scene: 'sortbox',
    fig: "Ba tiểu chủ đề, ba đoạn văn",
  },
  {
    kicker: "6.2 · Lớp 4–5", title: "Phát triển chủ đề", sub: "sự kiện, định nghĩa, ví dụ và câu trích dẫn",
    body: `
      <p class="lede">Một đoạn văn trở nên vững khi bạn <b>phát triển</b> ý của nó bằng nhiều loại thông tin khác nhau.</p>
      ${rows(['kind', 'example'], M.KINDS)}
      <p>Hãy kết hợp các loại. Một định nghĩa giúp người đọc hiểu một từ mới; một ví dụ giúp dễ hình dung một sự kiện; một câu trích dẫn từ chuyên gia thêm sức nặng.</p>
      <p>Hãy kết thúc bằng một <b>câu kết</b> tóm tắt chủ đề: “Octopuses survive by being clever.”</p>`,
    cam: cam('develop', 9.5, { az: -6, el: 6, dx: -0.6, dy: 0.6 }), lit: 'dvPieces', look: {}, scene: 'develop',
    fig: "Một chủ đề, được xây dựng dần",
  },
  {
    kicker: "6.3 · Lớp 4–5", title: "Từ ngữ chính xác", sub: "đúng từ cần dùng, không phải từ gần đúng",
    body: `
      <p class="lede">Những từ <b>chính xác</b> nói đúng điều bạn muốn nói. Chúng giúp người đọc thấy, nghe và hiểu.</p>
      ${rows(['vague', 'precise'], M.PRECISE)}
      <p>Viết thông tin cũng dùng <b>từ vựng chuyên ngành</b>, tức những từ của môn học đó: ${M.DOMAIN.map(w => `<i>${w}</i>`).join(', ')}. Hãy giải thích từng từ ngay lần đầu bạn dùng.</p>
      <p>Trong truyện, động từ mạnh và từ chỉ giác quan cũng làm việc đó: không phải “the dog went,” mà là “the dog bolted.”</p>`,
    cam: cam('precise', 9.5, { az: 6, el: 4, dx: -1.2, dy: 0 }), lit: 'prPrecise', look: {}, scene: 'precise',
    fig: "Các từ mơ hồ, đã được thay",
  },
  {
    kicker: "6.4 · Lớp 3–5", title: "Viết một câu chuyện", sub: "một người kể chuyện, các nhân vật và các sự kiện theo thứ tự",
    body: `
      <p class="lede">Một <b>bài kể chuyện</b> (narrative) kể những sự kiện có thật hoặc tưởng tượng. Hãy bắt đầu bằng việc thiết lập <b>tình huống</b>: ai, ở đâu, và điều gì đang xảy ra.</p>
      ${rows(['part', 'event'], M.STORY)}
      <p>Hãy giới thiệu người kể chuyện và các nhân vật từ sớm. Sau đó để các sự kiện diễn ra theo một thứ tự hợp lí, để sự kiện này dẫn đến sự kiện kia.</p>
      <p>Những câu chuyện hay nhất xoay quanh một <b>vấn đề</b>. Ở đây đó là nỗi sợ của Maya với bục nhảy cầu cao.</p>`,
    cam: cam('timeline', 11, { az: -8, el: 8, dy: 0.4 }), lit: 'tlMaya', look: {}, scene: 'timeline',
    fig: "Một câu chuyện, từng sự kiện một",
  },
  {
    kicker: "6.5 · Lớp 3–5", title: "Hãy cho thấy, đừng nói thẳng", sub: "lời thoại và miêu tả",
    body: `
      <p class="lede">Thay vì nói thẳng cho người đọc biết một nhân vật cảm thấy thế nào, hãy <b>cho thấy</b> điều đó bằng hành động, lời thoại và chi tiết.</p>
      ${sample(M.TELL)}
      <p>Câu đó nói thẳng. Còn đây là cho thấy:</p>
      ${sample("Maya’s knees shook on the ladder. She counted the steps out loud. At the top, her toes curled over the edge. “Is it always this high?” she whispered.")}
      <p>Người đọc tự suy ra rằng Maya đang lo lắng, và cảm nhận cùng cô ấy. <b>Lời thoại</b> (dialogue, điều các nhân vật nói) và <b>miêu tả</b> (description, điều họ làm và điều bạn có thể thấy, nghe hay cảm nhận) làm nên việc cho thấy ấy.</p>`,
    cam: cam('show', 10, { az: 6, el: 4, dy: 0.4 }), lit: 'swShow', look: {}, scene: 'show',
    fig: "Những chi tiết tiêu biểu quanh một nhân vật",
  },
  {
    kicker: "6.6 · Lớp 3–5", title: "Từ chuyển ý và phần kết", sub: "đi qua thời gian, và kết thúc cho tốt",
    body: `
      <p class="lede"><b>Từ chuyển ý</b> (transitions) cho người đọc biết khi nào mọi việc xảy ra, và giúp câu chuyện chuyển giữa các nơi và các nhân vật.</p>
      ${rows(["để cho thấy", 'transitions'], M.TRANSITIONS)}
      <p>Trong hình, câu chuyện của Maya chạy trên một đường và câu chuyện của bố cô ấy trên một đường khác. <i>Meanwhile</i> và <i>at the same moment</i> nhảy giữa hai đường.</p>
      <p>Hãy kết thúc bằng một <b>phần kết</b> xuất phát từ các sự kiện và cho cảm giác trọn vẹn:</p>
      ${sample(M.ENDING)}`,
    cam: cam('tracks', 11, { az: -6, el: 6 }), lit: 'trToken', look: {}, scene: 'tracks',
    fig: "Hai dòng sự kiện, được nối bằng các từ chuyển ý",
  },
];

export const PLATES = {
  gbBoxes: { text: "Mỗi tiểu chủ đề một hộp: mỗi hộp trở thành một đoạn văn.", facts: () => M.GROUPS.map((g, i) => [g, `${M.FACTS.filter(f => f[1] === i).length} facts`]) },
  gbFacts: { text: "Các sự kiện, mỗi sự kiện được xếp vào tiểu chủ đề của nó.", facts: () => M.FACTS.map(([t, g]) => [M.GROUPS[g], t]) },
  dvTopic: { text: "Chủ đề mà đoạn văn phát triển.", facts: () => [['topic', "how octopuses hide"]] },
  dvPieces: { text: "Mỗi loại thông tin bổ sung cho chủ đề.", facts: () => M.KINDS.map(([k]) => [k, 'added']) },
  prVague: { text: "Từ mơ hồ: gần đúng.", facts: () => M.PRECISE.map(p => [p[0], '→ ' + p[1]]) },
  prPrecise: { text: "Từ chính xác: đúng hoàn toàn.", facts: () => M.PRECISE.map(p => [p[1], "thay vì " + p[0]]) },
  tlEvents: { text: "Các sự kiện, theo thứ tự.", facts: () => M.STORY.map(([p, t]) => [p, t]) },
  tlMaya: { text: "Maya đi qua câu chuyện.", facts: s => [['now', M.STORY[Math.round(M.walk4(s.c))][1]]] },
  swTell: { text: "Một câu nói thẳng.", facts: () => [['telling', M.TELL]] },
  swMaya: { text: "Maya, ở trên đỉnh thang.", facts: () => [['feeling', "lo lắng (được cho thấy, không nói thẳng)"]] },
  swShow: { text: "Những chi tiết cho thấy cô ấy cảm thấy thế nào.", facts: () => M.SHOW.map((t, i) => [`detail ${i + 1}`, t]) },
  trTracks: { text: "Hai dòng sự kiện xảy ra cùng lúc.", facts: () => M.TRACKS.map((t, r) => [r ? "Dad" : "Maya", t.join(' → ')]) },
  trToken: { text: "Câu chuyện đang ở đâu, và từ chuyển ý đã đưa nó đến đó.", facts: s => [['transition', M.HOPS[M.hop6(s.c)][0]]] },
};
