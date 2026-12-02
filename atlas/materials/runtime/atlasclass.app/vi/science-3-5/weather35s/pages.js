// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
const MONTH = ["Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6", "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"];

export const PAGES = [
  {
    kicker: "Chương 3", title: "Thời tiết và khí hậu", sub: "đo bầu trời và tìm ra các quy luật của nó",
    body: `
      <p class="lede"><b>Thời tiết</b> là trạng thái của không khí ở một nơi và một thời điểm: nóng hay lạnh, ẩm hay khô, lặng hay có gió.</p>
      <p>Các nhà khoa học đo thời tiết mỗi ngày và tìm các quy luật. Các quy luật giúp họ dự đoán thời tiết thường sẽ như thế nào.</p>`,
    cam: { target: [ST.station, 3.4, 0], az: -12, el: 10, dist: 46 }, lit: 'thermo1', look: {}, scene: 'station',
    fig: "Một trạm thời tiết",
  },
  {
    kicker: '3.1 · Grade 3', title: "Đo thời tiết", sub: "các dụng cụ đo không khí",
    body: `
      <p class="lede">Một <b>trạm thời tiết</b> có các dụng cụ đo thời tiết.</p>
      <ul class="rules">
        <li><b>Nhiệt kế:</b> đo nhiệt độ, không khí ấm đến mức nào, bằng độ (°F).</li>
        <li><b>Thùng đo mưa:</b> hứng mưa và tuyết để bạn đo được lượng rơi xuống, bằng inch.</li>
        <li><b>Chong chóng chỉ hướng gió:</b> chỉ hướng gió thổi tới.</li>
        <li><b>Máy đo tốc độ gió:</b> các chén của nó quay nhanh hơn khi gió mạnh hơn.</li>
      </ul>
      <p>Trong hình, một ngày trôi qua (số đo giả định). Không khí ấm lên từ ${M.DAY.low} °F đến ${M.DAY.high} °F. Một đám mây đi qua vào buổi chiều và đổ xuống ${M.DAY.rain} inch mưa. Gió thổi từ hướng ${M.DAY.from}.</p>`,
    cam: { target: [ST.station, 3.4, 0], az: 16, el: 10, dist: 42 }, lit: 'gauge1', look: {}, scene: 'station',
    fig: "Một ngày ở trạm",
  },
  {
    kicker: '3.2 · Grade 3', title: "Số liệu thời tiết trong một biểu đồ", sub: "các quy luật giúp ta dự đoán",
    body: `
      <p class="lede">Thời tiết thay đổi từng ngày. Nhưng nếu bạn ghi lại nó trong nhiều năm, các quy luật sẽ hiện ra.</p>
      <p>Biểu đồ cột cho thấy lượng mưa và tuyết (đã tan) rơi ở Chicago trong một tháng bình thường. Đó là giá trị trung bình trong ${M.NORMAL_YEARS} năm.</p>
      ${rows(['', 'month', 'normal'], [['wettest', MONTH[M.WETTEST], `${f2(M.PRECIP[M.WETTEST])} in`], ['driest', MONTH[M.DRIEST], `${f2(M.PRECIP[M.DRIEST])} in`],
        ['warmest', MONTH[M.WARMEST], `${f1(M.TEMP[M.WARMEST])} °F`], ['coldest', MONTH[M.COLDEST], `${f1(M.TEMP[M.COLDEST])} °F`]])}
      <p>Quy luật này cho phép bạn dự đoán: lên kế hoạch đi dã ngoại ở Chicago vào ${MONTH[M.WARMEST]}, và nhiều khả năng trời sẽ ấm. Cả một năm có khoảng ${M.YEAR_PRECIP} inch.</p>
      <p class="small">Giá trị bình thường giai đoạn 1991–2020, National Weather Service, văn phòng Chicago.</p>`,
    cam: { target: [ST.year, 3.6, 0], az: 0, el: 8, dist: 44 }, lit: 'month2', look: {}, scene: 'year',
    fig: "Lượng mưa của Chicago, từng tháng một",
  },
  {
    kicker: "3.3 · Lớp 3", title: "Khí hậu trên khắp thế giới", sub: "thời tiết thường thấy của một nơi",
    body: `
      <p class="lede"><b>Khí hậu</b> là thời tiết thường thấy của một nơi trong nhiều năm. Thời tiết là một ngày; khí hậu là quy luật.</p>
      <p>Những nơi gần xích đạo nhận ánh nắng trực tiếp nhất, nên ấm. Những nơi gần hai cực nhận ánh nắng chiếu xiên, nên lạnh.</p>
      ${rows(['climate', 'where', "nó như thế nào"], M.CLIMATES)}
      <p>Sinh vật phù hợp với khí hậu của chúng. Gấu Bắc Cực có bộ lông dày để chịu lạnh. Cây xương rồng trữ nước cho sa mạc khô.</p>`,
    cam: { target: [ST.globe - 1, 0, 0], az: 10, el: 6, dist: 46 }, lit: 'tropics3', look: {}, scene: 'globe',
    fig: "Các vùng khí hậu của Trái Đất",
  },
  {
    kicker: "3.4 · Lớp 3", title: "An toàn trước thời tiết", sub: "các thiết kế làm giảm thiệt hại",
    body: `
      <p class="lede">Con người không thể ngăn các cơn bão, nhưng họ có thể thiết kế các cách để làm giảm thiệt hại chúng gây ra.</p>
      ${rows(['hazard', "các thiết kế có ích"], M.HAZARDS)}
      <p>Trong hình, mưa lớn làm nước sông dâng lên. <b>Con đê</b>, một bức tường đất dài, giữ nước không vào thị trấn. Sét đánh vào <b>cột thu lôi</b> cao, và một sợi dây dẫn nó xuống đất một cách an toàn thay vì đi qua ngôi nhà.</p>
      <p>Dự báo thời tiết và cảnh báo cũng giúp ích: chúng cho mọi người thời gian để chuẩn bị hoặc đến nơi an toàn.</p>`,
    cam: { target: [ST.hazard - 0.5, 3.6, 0], az: -14, el: 12, dist: 48 }, lit: 'levee4', look: {}, scene: 'hazard',
    fig: "Một con đê và một cột thu lôi",
  },
];

export const PLATES = {
  ground1: { text: "Một chỗ trống, để các tòa nhà và cây cối không cản gió hay mưa.", facts: () => [] },
  thermo1: { text: "Một nhiệt kế. Chất lỏng màu đỏ dâng lên khi không khí ấm lên.", facts: s => [['now', `${Math.round(M.tempAt(s.c))} °F`], ['low', `${M.DAY.low} °F`], ['high', `${M.DAY.high} °F`]] },
  gauge1: { text: "Một thùng đo mưa. Nước bên trong cho thấy lượng mưa đã rơi.", facts: s => [["mưa tính đến giờ", `${M.rainAt(s.c).toFixed(1)} in`]] },
  pole1: { text: "Một cây cột cao giữ các dụng cụ đo gió ở nơi gió thoáng.", facts: () => [] },
  vane1: { text: "Một chong chóng chỉ hướng gió. Mũi tên của nó chỉ nơi gió thổi tới.", facts: () => [["gió từ", `the ${M.DAY.from}`]] },
  cups1: { text: "Một máy đo tốc độ gió. Gió càng mạnh, các chén của nó quay càng nhanh.", facts: () => [] },
  cloud1: { text: "Một đám mây mưa đi qua vào buổi chiều.", facts: s => [['raining', M.raining(s.c) > 0.5 ? 'yes' : 'no']] },
  wind1: { text: `Gió, thổi từ hướng ${M.DAY.from}.`, facts: () => [] },
  axis2: { text: "Biểu đồ: các tháng ở phía dưới, số inch ở bên cạnh.", facts: () => [] },
  bars2: { text: "Lượng mưa và tuyết bình thường của Chicago mỗi tháng, 1991–2020 (National Weather Service).", facts: () => [["cả năm", `${M.YEAR_PRECIP} in`], ['wettest', M.MONTHS[M.WETTEST]], ['driest', M.MONTHS[M.DRIEST]]] },
  month2: { text: "Tháng đang được vẽ.", facts: s => { const m = M.monthAt(s.c); return [['month', M.MONTHS[m]], ["mưa và tuyết", `${f2(M.PRECIP[m])} in`], ['temperature', `${f1(M.TEMP[m])} °F`]]; } },
  tropics3: { text: "Vùng nhiệt đới, gần xích đạo: nóng quanh năm.", facts: () => [["từ xích đạo", `đến ${M.TILT}°`]] },
  northT3: { text: "Vùng ôn đới phía bắc: mùa hè ấm và mùa đông lạnh. Phần lớn nước Mỹ nằm ở đây.", facts: () => [] },
  southT3: { text: "Vùng ôn đới phía nam.", facts: () => [] },
  northP3: { text: "Vùng cực phía bắc, quanh Bắc Cực: lạnh quanh năm.", facts: () => [] },
  southP3: { text: "Vùng cực phía nam: Nam Cực, châu lục lạnh nhất, nhiều gió nhất và khô nhất.", facts: () => [] },
  sun3: { text: "Ánh nắng chiếu thẳng gần xích đạo và chiếu xiên gần hai cực.", facts: () => [] },
  land4: { text: "Vùng đất thấp bên một dòng sông, nơi một thị trấn được xây dựng.", facts: () => [] },
  river4: { text: "Dòng sông. Sau cơn mưa lớn, nước sông dâng lên.", facts: s => [['level', M.flood(s.c) > 0.5 ? 'flooding' : 'normal']] },
  levee4: { text: "Một con đê: một bức tường đất dài giữ nước lũ không vào thị trấn.", facts: () => [] },
  house4: { text: "Một ngôi nhà, được con đê giữ khô ráo và được cột thu lôi giữ an toàn.", facts: () => [] },
  rod4: { text: "Một cột thu lôi, có một sợi dây chạy xuống đất.", facts: () => [] },
  bolt4: { text: "Sét đánh vào cột cao và chạy xuống theo sợi dây vào đất.", facts: () => [] },
  storm4: { text: "Một đám mây bão mang theo mưa lớn và sét.", facts: () => [] },
};
