// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const [ok, dry, dark] = M.TEST1;

export const PAGES = [
  {
    kicker: "Chương 8", title: "Môi trường sống, hạt giống và loài thụ phấn", sub: "cây cối và động vật giúp đỡ lẫn nhau",
    body: `
      <p class="lede">Một con ong đến thăm một bông hoa để hút mật ngọt.</p>
      <p>Một thứ bụi mịn gọi là <b>phấn hoa</b> dính vào con ong. Con ong mang nó đến bông hoa tiếp theo.</p>
      <p>Con ong có thức ăn. Những bông hoa có phấn hoa, nên chúng có thể tạo hạt. Cây cối và động vật giúp đỡ lẫn nhau.</p>`,
    cam: cam('open', 24, { dy: 2.0 }), lit: 'bee0', look: {}, scene: 'open',
    fig: "Một con ong thăm ba bông hoa",
  },
  {
    kicker: "8.1 · Lớp 2", title: "Cây cần gì để lớn lên", sub: "một thí nghiệm công bằng",
    body: `
      <p class="lede">Cây có cần nước và ánh sáng không? Một lớp học thử nghiệm ${M.TEST1.length} cây trong ${M.DAYS1} ngày.</p>
      <p>Cả ba cây đều bắt đầu cao ${M.START_CM} cm. Mỗi cây chỉ có một điều khác nhau.</p>
      <table class="data"><tr><th>cây</th>${M.TEST1.map(p => `<td>${p.name.toLowerCase()}</td>`).join('')}</tr><tr><th>ngày ${M.DAYS1} (cm)</th>${M.TEST1.map(p => `<td>${p.cm}</td>`).join('')}</tr></table>
      <p>Cây có nước và ánh sáng lớn lên đến ${ok.cm} cm. Cây ${dry.name.toLowerCase()} bị héo rũ. Cây ${dark.name.toLowerCase()} mọc gầy và yếu.</p>
      <p>Cây cần <b>nước</b> và <b>ánh sáng</b> để lớn lên tốt.</p>`,
    cam: cam('test', 25, { dy: 2.0 }), lit: 'plants1', look: {}, scene: 'test',
    fig: "Ba cây, hai tuần",
  },
  {
    kicker: "8.2 · Lớp 2", title: "Hạt giống đi xa như thế nào", sub: "gió, lông thú và nước",
    body: `
      <p class="lede">Cây không thể đi bộ. Nhưng hạt của nó có thể đi xa.</p>
      <ul class="rules">${M.WAYS2.map(w => `<li>Một số hạt, như <b>${w.seed}</b>, ${w.how}.</li>`).join('')}</ul>
      <p>Động vật cũng giúp. Một số con ăn quả và thả hạt ra ở rất xa.</p>`,
    cam: cam('seeds', 27, { dy: 1.6 }), lit: 'wind2', look: {}, scene: 'seeds',
    fig: "Hạt giống đi xa bằng ba cách",
  },
  {
    kicker: "8.3 · Lớp 2", title: "Phấn hoa tạo ra hạt", sub: "việc của các loài thụ phấn",
    body: `
      <p class="lede">Nhiều loài hoa cần phấn hoa từ một bông hoa khác để tạo hạt.</p>
      <p>Một con ong nhặt phấn hoa ở bông hoa thứ nhất. Nó mang phấn hoa đến bông hoa thứ hai. Rồi bông hoa thứ hai có thể tạo hạt.</p>
      <p>Những con vật mang phấn hoa được gọi là <b>loài thụ phấn</b>. Ong, bướm, bướm đêm và một số loài chim và dơi là loài thụ phấn.</p>`,
    cam: cam('pollen', 22, { dy: 2.2 }), lit: 'bee3', look: {}, scene: 'pollen',
    fig: "Phấn hoa từ bông hoa này sang bông hoa khác",
  },
  {
    kicker: "8.4 · Lớp 2", title: "Môi trường sống", sub: "nhiều loài sống ở một nơi",
    body: `
      <p class="lede">Một <b>môi trường sống</b> là nơi một cây hay một con vật sống.</p>
      <p>Một lớp học đếm các loài sinh vật mà họ thấy. Ở ao: ${M.POND4.join(', ')}. Đó là ${M.POND4.length} loài.</p>
      <p>Ở cánh đồng: ${M.FIELD4.join(', ')}. Đó là ${M.FIELD4.length} loài.</p>
      <p>Mỗi môi trường sống có nhiều loài sinh vật. Mỗi loài có được ở đó những gì nó cần.</p>`,
    cam: cam('habitat', 24, { dy: 1.6, dx: 0.4 }), lit: 'pond4', look: {}, scene: 'habitat',
    fig: "Một cái ao và một cánh đồng",
  },
  {
    kicker: "8.5 · Mẫu giáo đến lớp 2", title: "Làm một con ong mô hình", sub: "thử xem nó hoạt động thế nào",
    body: `
      <p class="lede">Bạn có thể làm một <b>mô hình</b> của một loài thụ phấn.</p>
      <p>Đặt ${M.DOTS5} chấm bột lên một bông hoa giấy. Chạm vào nó bằng một que lông xù. Rồi chạm vào bông hoa thứ hai.</p>
      <p>Trong một lần thử, que nhặt được ${M.STUCK5} chấm. Nó để lại ${M.LEFT5} chấm trên bông hoa thứ hai. Nó hoạt động giống như một con ong!</p>
      <p>Hãy thử cả một que trơn nữa. Que nào chuyển được nhiều bột hơn?</p>`,
    cam: cam('model', 22, { dy: 2.0 }), lit: 'stick5', look: {}, scene: 'model',
    fig: "Một que lông xù làm con ong mô hình",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  flowers0: { text: "Hoa tạo ra mật ngọt. Ong đến để hút mật.", facts: () => [['flowers', `${M.FLOWERS}`]] },
  bee0: { text: "Nó mang phấn hoa từ hoa này sang hoa khác.", facts: s => [["hiện ở", `flower ${M.visit(s.c).from + 1}`]] },
  plants1: { text: "Mỗi cây chỉ có một điều khác nhau.", facts: s => M.TEST1.map((p, i) => [p.name.toLowerCase(), `${Math.round(M.height1(s.c, i))} cm`]) },
  box1: { text: "Nó che ánh sáng không cho một cây.", facts: () => [['plant', dark.name.toLowerCase()]] },
  water1: { text: "Hai cây được tưới nước.", facts: () => [['watered', `${M.TEST1.filter(p => p.water).length} of ${M.TEST1.length}`]] },
  wind2: { text: "Những hạt nhẹ và xốp bay đi theo gió.", facts: () => [["chuyên chở bằng", "gió"]] },
  fur2: { text: "Các móc bám vào lông. Hạt đi theo.", facts: () => [["chuyên chở bằng", "một con vật"]] },
  water2: { text: "Một quả dừa trôi đi xa trên biển.", facts: () => [["chuyên chở bằng", "mặt nước"]] },
  flower3: { text: "Bông hoa thứ hai cần phấn hoa từ bông hoa thứ nhất.", facts: () => [] },
  seeds3: { text: "Hạt hình thành sau khi phấn hoa đến.", facts: () => [['seeds', '6']] },
  bee3: { text: "Một loài thụ phấn.", facts: s => [["mang phấn hoa", M.U(s.c) < 0.5 ? 'yes' : "một số còn lại"]] },
  pond4: { text: "Một môi trường sống dưới nước.", facts: () => [['kinds', `${M.POND4.length}`], ["sinh vật", M.POND4.join(', ')]] },
  field4: { text: "Một môi trường sống trên cạn.", facts: () => [['kinds', `${M.FIELD4.length}`], ["sinh vật", M.FIELD4.join(', ')]] },
  flowers5: { text: "Những bông hoa giấy. Bột thay cho phấn hoa.", facts: () => [["số chấm lúc đầu", `${M.DOTS5}`]] },
  stick5: { text: "Xù như một con ong. Bột dính vào nó.", facts: () => [["đã nhặt được", `${M.STUCK5}`], ["để lại trên hoa 2", `${M.LEFT5}`]] },
};
