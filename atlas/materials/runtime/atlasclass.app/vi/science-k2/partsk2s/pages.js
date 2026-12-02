// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });

export const PAGES = [
  {
    kicker: "Chương 5", title: "Các bộ phận của cây và con vật", sub: "những bộ phận giúp chúng sống",
    body: `
      <p class="lede">Cây có các bộ phận. Động vật cũng có các bộ phận.</p>
      <p>Mỗi bộ phận có một việc để làm. Các bộ phận giúp nó có được thứ nó cần và được an toàn.</p>
      <p>Hãy xem cái cây lớn lên. Tìm ${M.PARTS.length} bộ phận của nó: ${M.PARTS.map(p => p.name.toLowerCase()).join(', ')}.</p>`,
    cam: cam('open', 23, { dy: 0.9 }), lit: 'plant0', look: {}, scene: 'open',
    fig: "Một cái cây và các bộ phận của nó",
  },
  {
    kicker: '5.1 · Grade 1', title: "Các bộ phận của cây", sub: "mỗi bộ phận làm gì",
    body: `
      <p class="lede">Mỗi bộ phận của cây có một việc để làm.</p>
      <ul class="rules">${M.PARTS.map(p => `<li><b>${p.name}</b> ${p.job}.</li>`).join('')}</ul>
      <p>Hãy nhìn nước. Nó đi vào ở rễ, đi lên theo thân và ra đến lá.</p>`,
    cam: cam('plant', 23, { dy: 0.9 }), lit: 'water1', look: {}, scene: 'plant',
    fig: "Nước đi lên trong cây",
  },
  {
    kicker: '5.2 · Grade 1', title: "Các bộ phận của động vật", sub: "để di chuyển, để cảm nhận, để giữ an toàn",
    body: `
      <p class="lede">Động vật có những bộ phận giúp chúng sống.</p>
      <p>Thỏ có đôi <b>chân</b> khỏe để nhảy và chạy. Nó có <b>mắt</b> để nhìn và đôi <b>tai</b> dài để nghe.</p>
      <p>Rùa có một cái <b>mai</b> cứng. Khi nguy hiểm đến, nó rụt đầu vào trong.</p>
      <p>Cánh, vây, móng vuốt và lông giúp những con vật khác.</p>`,
    cam: cam('animal', 26, { dy: 1.0 }), lit: 'turtle2', look: {}, scene: 'animal',
    fig: "Một chú thỏ và một con rùa",
  },
  {
    kicker: "5.3 · Lớp 1", title: "Bắt chước thiên nhiên", sub: "ý tưởng từ cây cối và động vật",
    body: `
      <p class="lede">Quả gai là một cái vỏ hạt phủ đầy những cái móc nhỏ xíu.</p>
      <p>Những cái móc bám vào lông con vật. Nhờ vậy hạt được mang đi thật xa.</p>
      <p>Năm ${M.IDEA_YEAR3}, một người tên là George de Mestral đi dạo cùng con chó rồi về nhà. Quả gai bám đầy lông chó.</p>
      <p>Ông làm ra một dải băng có những cái móc nhỏ xíu ở một mặt và những cái vòng ở mặt kia. Chúng ta gọi nó là <b>miếng dán gai</b>. Có thể nó đang ở trên giày của bạn!</p>`,
    cam: cam('burr', 26, { dy: 0.8 }), lit: 'burr3', look: {}, scene: 'burr',
    fig: "Một quả gai và miếng dán gai",
  },
  {
    kicker: "5.4 · Lớp 1", title: "Bố mẹ giúp con non", sub: "kêu và cho ăn",
    body: `
      <p class="lede">Chim non chưa tự tìm được thức ăn.</p>
      <p>${M.CHICKS4} chú chim non mở mỏ và kêu. Chim bố mẹ nghe thấy. Nó bay về tổ với thức ăn.</p>
      <p>Nhiều bố mẹ cho con ăn, giữ ấm cho con và giữ con an toàn. Con non kêu hoặc khóc khi cần giúp đỡ.</p>`,
    cam: cam('nest', 24, { dy: 2.2, dx: 0.4 }), lit: 'parent4', look: {}, scene: 'nest',
    fig: "Chim bố mẹ cho chim non ăn",
  },
  {
    kicker: "5.5 · Lớp 1", title: "Giống bố mẹ", sub: "giống nhau, nhưng không giống hệt",
    body: `
      <p class="lede">Con non trông rất giống bố mẹ chúng.</p>
      <p>${M.PUPS5} con non này có hình dáng giống bố mẹ. Chúng có bốn chân, một cái đuôi và hai cái tai.</p>
      <p>Nhưng chúng không giống hệt nhau. Một con có bộ lông sẫm màu. Một con có đôi tai cụp. Chúng cũng nhỏ hơn.</p>
      <p>Cây con cũng giống cây mẹ theo cách như vậy.</p>`,
    cam: cam('family', 25, { dy: 1.0, dx: -0.4 }), lit: 'young5', look: {}, scene: 'family',
    fig: "Một con bố hoặc mẹ và con non của nó",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  soil0: { text: "Rễ mọc xuống đất.", facts: () => [['roots', M.PARTS[0].job]] },
  plant0: { text: "Mỗi bộ phận có một việc để làm.", facts: s => [['part', M.PARTS[M.showPart0(s.c)].name], ['job', M.PARTS[M.showPart0(s.c)].job]] },
  roots1: { text: "Rễ hút nước từ đất.", facts: () => [['job', M.PARTS[0].job]] },
  plant1: { text: "Thân, lá và hoa.", facts: () => M.PARTS.slice(1).map(p => [p.name.toLowerCase(), p.job]) },
  water1: { text: "Nước đi từ rễ lên lá.", facts: () => [['path', "rễ, thân, lá"]] },
  animal2: { text: "Chân để di chuyển. Mắt để nhìn. Tai để nghe.", facts: () => [['legs', '4'], ['ears', "2, dài"]] },
  turtle2: { text: "Một cái mai cứng giữ cho nó an toàn.", facts: s => [['head', M.hide2(s.c) > 0.5 ? 'inside' : 'out']] },
  fur3: { text: "Lông mềm. Những cái móc bám vào lông.", facts: () => [] },
  burr3: { text: "Một cái vỏ hạt có những cái móc nhỏ xíu.", facts: s => [['stuck?', M.stick3(s.c) > 0.9 ? 'yes' : 'no']] },
  tape3: { text: "Móc ở một mặt, vòng ở mặt kia.", facts: () => [['idea', `${M.IDEA_YEAR3}, từ quả gai`]] },
  nest4: { text: "Những chú chim non ở trong tổ.", facts: () => [['chicks', `${M.CHICKS4}`]] },
  chicks4: { text: "Chúng kêu và mở mỏ ra.", facts: s => [['now', M.beg4(s.c) ? 'calling' : 'fed']] },
  parent4: { text: "Chim bố mẹ mang thức ăn về.", facts: () => [['food', "một con giun"]] },
  parent5: { text: "Con vật đã lớn.", facts: () => [['size', 'big']] },
  young5: { text: "Giống bố mẹ, nhưng không giống hệt.", facts: () => M.LITTER5.map((p, i) => [`young ${i + 1}`, `bộ lông ${p.coat === 'dark' ? 'dark' : 'light'}, tai ${p.ears === 'up' ? 'up' : 'flopped'}`]) },
};
