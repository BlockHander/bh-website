// Native nations of North America, page by page: text on the left; for the figure the camera, the one lit thing and
// which scene's readout shows. Every number and place comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const MAPCAM = { target: at('areas', -97, 38.5), az: 0, el: 56, dist: 76 };
const DIO = k => ({ target: [ST[k], 0.6, 0.4], az: 0, el: 34, dist: 42 });

export const PAGES = [
  {
    kicker: "Chương 3", title: "Các quốc gia bản địa ở Bắc Mỹ", sub: "đất đai đã định hình mỗi lối sống như thế nào",
    body: `
      <p class="lede">Con người đã sống ở Bắc Mỹ hàng nghìn năm trước khi người châu Âu đến. Họ lập nên hàng trăm <b>quốc gia</b>, mỗi quốc gia có ngôn ngữ, tín ngưỡng và chính quyền riêng.</p>
      <p>Các quốc gia sống ở cùng một kiểu nơi thường có lối sống giống nhau. Các nhà sử học xếp họ thành các <b>vùng văn hóa</b>. Đất, nước và khí hậu của mỗi vùng định hình nhà ở, thức ăn và quần áo của vùng đó.</p>
      ${rows(["vùng văn hóa", "một số quốc gia của vùng"], M.AREAS.map(a => [a.name, a.nations.join(', ')]))}
      <p>Hình làm sáng từng vùng một. Đường ranh giới của chúng chỉ được vẽ đại khái.</p>`,
    cam: MAPCAM, lit: 'area', look: { today: 0 }, scene: 'areas',
    fig: "Các vùng văn hóa của Bắc Mỹ",
  },
  {
    kicker: "3.1 · Lớp 5", title: "Vùng Rừng Đông", sub: "nhà dài và Ba Chị Em",
    body: `
      <p class="lede">Vùng Rừng Đông có rừng rậm, nhiều sông và mùa đông lạnh.</p>
      <p>Người <b>Haudenosaunee</b> (Iroquois) sống trong những <b>ngôi nhà dài</b> làm bằng cột gỗ phủ vỏ cây du. Nhiều gia đình cùng một thị tộc ở chung một ngôi nhà dài. Các bà mẹ của thị tộc chọn ra các thủ lĩnh.</p>
      <p>Họ trồng <b>Ba Chị Em</b> cùng nhau: ngô mọc cao, đậu leo lên thân ngô, và lá bí rộng che bóng cho đất. Hình trồng một khu vườn và cho nó lớn lên.</p>
      <p>Năm quốc gia, ${M.NATIONS5.slice(0, -1).join(', ')} và ${M.NATIONS5.at(-1)}, hợp lại theo Đại Luật Hòa bình để lập nên <b>Liên minh Haudenosaunee</b>. Người Tuscarora gia nhập vào khoảng ${M.TUSCARORA}, thành sáu quốc gia.</p>`,
    cam: DIO('woodlands'), lit: 'sisters', look: { today: 0 }, scene: 'woodlands',
    fig: "Một ngôi nhà dài và một vườn Ba Chị Em",
  },
  {
    kicker: "3.2 · Lớp 5", title: "Đại Bình nguyên", sub: "bò rừng và ngựa",
    body: `
      <p class="lede">Đại Bình nguyên là một biển cỏ. Những đàn <b>bò rừng</b> (bison, buffalo) khổng lồ từng lang thang ở đó.</p>
      <p>Các quốc gia như Lakota, Cheyenne và Comanche đi theo đàn bò rừng. Nhà của họ là những chiếc <b>tipi</b>: cột gỗ phủ da bò rừng, dựng và dỡ nhanh, dễ mang đi.</p>
      <p>Họ dùng mọi phần của con bò rừng:</p>
      ${rows(['part', "dùng cho"], M.BISON_USES)}
      <p>Những người thực dân Tây Ban Nha mang ngựa đến châu Mỹ. Đến những năm 1700, nhiều quốc gia vùng Đồng bằng cưỡi ngựa để săn bắn và đi lại.</p>`,
    cam: DIO('plains'), lit: 'bison', look: { today: 0 }, scene: 'plains',
    fig: "Một trại tipi và một đàn bò rừng",
  },
  {
    kicker: "3.3 · Lớp 5", title: "Vùng Tây Nam", sub: "các pueblo ở vùng đất khô",
    body: `
      <p class="lede">Vùng Tây Nam nóng và khô, ít mưa.</p>
      <p>Các dân tộc <b>Pueblo</b>, như người Hopi và người Zuni, xây nhà bằng <b>gạch adobe</b>: gạch làm từ bùn và rơm phơi nắng. Tường adobe dày giữ mát vào ban ngày và ấm vào ban đêm.</p>
      <p>Các ngôi nhà được xếp chồng thành từng tầng, mỗi tầng lùi vào so với tầng dưới. Mọi người leo <b>thang</b> lên mái nhà. Họ trồng ngô, đậu và bí, và dùng từng giọt nước một cách cẩn thận.</p>
      <p>Người <b>Diné</b> (Navajo) xây những ngôi nhà tròn gọi là <b>hogan</b>, với cửa quay về hướng đông, phía mặt trời mọc.</p>`,
    cam: DIO('southwest'), lit: 'pueblo', look: { today: 0 }, scene: 'southwest',
    fig: "Một pueblo và một hogan",
  },
  {
    kicker: "3.4 · Lớp 5", title: "Vùng Bờ biển Tây Bắc", sub: "gỗ tuyết tùng và cá hồi",
    body: `
      <p class="lede">Vùng Bờ biển Tây Bắc có mưa nhiều, với những khu rừng tuyết tùng cao và các con sông đầy cá.</p>
      <p>Mỗi năm, <b>cá hồi</b> bơi ngược các con sông. Các quốc gia như Tlingit, Haida và Chinook bắt và phơi khô đủ để dùng cả năm.</p>
      <p>Có nhiều thức ăn ở gần, họ có thể ở yên một chỗ. Họ xây những <b>nhà ván</b> lớn bằng gỗ tuyết tùng, đẽo xuồng từ nguyên một thân cây tuyết tùng, và dựng những <b>cột totem</b> chạm hình các con vật kể lại lịch sử của một gia đình.</p>
      <p>Trong một <b>potlatch</b>, một gia đình đãi tiệc và tặng quà để đánh dấu một sự kiện quan trọng.</p>`,
    cam: DIO('northwest'), lit: 'totem', look: { today: 0 }, scene: 'northwest',
    fig: "Một nhà ván, một cột totem và đàn cá hồi ngược dòng",
  },
  {
    kicker: "3.5 · Lớp 5", title: "Các quốc gia bản địa ngày nay", sub: "có chính quyền riêng",
    body: `
      <p class="lede">Các quốc gia bản địa không chỉ thuộc về quá khứ. Hàng triệu người bản địa đang sống ở Hoa Kỳ ngày nay.</p>
      <p>Hoa Kỳ công nhận ${M.TRIBES} bộ lạc. Mỗi bộ lạc là một quốc gia <b>có chủ quyền</b>: có chính quyền riêng, tự đặt ra luật và tự điều hành trường học, tòa án và cảnh sát của mình.</p>
      <p>Quốc gia Navajo có vùng đất lớn nhất, khoảng ${M.NAVAJO_MI2.toLocaleString('en-US')} dặm vuông ở Arizona, New Mexico và Utah. Hình đánh dấu thủ phủ của ba quốc gia:</p>
      ${rows(['nation', 'capital'], M.CAPS.map(c => [c[0], c[1]]))}`,
    cam: MAPCAM, lit: 'today', look: { today: 1 }, scene: 'areas',
    fig: "Thủ phủ ngày nay của ba quốc gia bản địa",
  },
];

const c = s => s.c;
export const PLATES = {
  namap: { text: "Bắc Mỹ, quê hương của các quốc gia bản địa hàng nghìn năm.", facts: () => [["số vùng văn hóa được hiển thị", String(M.AREAS.length)]] },
  area: { text: "Một vùng văn hóa: các quốc gia có đất đai mang lại cho họ lối sống tương tự.", facts: s => { const a = M.AREAS[M.areaAt(c(s))]; return [['area', a.name], ['nations', a.nations.join(', ')]]; } },
  today: { text: `Ngày nay Hoa Kỳ công nhận ${M.TRIBES} bộ lạc, mỗi bộ lạc có chính quyền riêng.`, facts: s => { const k = M.CAPS[M.capAt(c(s))]; return [['nation', k[0]], ['capital', k[1]]]; } },
  longhouse: { text: "Một ngôi nhà dài: các cột gỗ uốn thành vòm và phủ vỏ cây du. Các gia đình của một thị tộc sống dọc theo nhà, mỗi gia đình có bếp lửa riêng.", facts: () => [['people', "Haudenosaunee"], ['material', "gỗ và vỏ cây du"]] },
  sisters: { text: "Ba Chị Em: ngô đỡ cho đậu, và bí che bóng để cỏ dại không mọc.", facts: s => [['now', M.stage(c(s))]] },
  camp: { text: "Tipi: cột gỗ và da bò rừng, dễ thu dọn và di chuyển theo đàn bò.", facts: () => [['people', "Lakota"], ['material', "cột gỗ và da bò rừng"]] },
  bison: { text: "Bò rừng cho thức ăn, quần áo, nơi ở và dụng cụ.", facts: s => { const u = M.BISON_USES[M.useAt(c(s))]; return [[u[0], u[1]]]; } },
  rider: { text: "Ngựa đến từ các thuộc địa Tây Ban Nha và lan về phía bắc qua Đại Bình nguyên.", facts: () => [['by', "những năm 1700"]] },
  pueblo: { text: "Một pueblo: những ngôi nhà adobe xếp chồng thành từng tầng, đi lên bằng thang.", facts: () => [['stories', String(M.STORIES)], ['material', "adobe (bùn và rơm phơi nắng)"]] },
  climber: { text: "Những chiếc thang nối từ mái này sang mái khác.", facts: s => [['story', String(Math.min(M.STORIES, Math.floor(M.climb(c(s))) + 1))]] },
  hogan: { text: "Một hogan của người Diné: hình tròn, làm bằng gỗ khúc và đất, cửa quay về hướng đông.", facts: () => [["cửa quay về hướng", 'east']] },
  plankhouse: { text: "Một nhà ván: các tấm ván tuyết tùng ghép trên khung tuyết tùng.", facts: () => [['material', 'cedar']] },
  totem: { text: "Một cột totem, đẽo từ gỗ tuyết tùng, chạm hình các con vật kể câu chuyện của một gia đình.", facts: () => [['material', 'cedar']] },
  salmon: { text: "Cá hồi bơi ngược sông mỗi năm. Phơi khô, chúng nuôi sống mọi người suốt mùa đông.", facts: () => [["số cá được hiển thị", String(M.SALMON)]] },
  canoe: { text: "Một chiếc xuồng đẽo từ nguyên một thân cây tuyết tùng.", facts: () => [['material', "một khúc gỗ tuyết tùng"]] },
};
