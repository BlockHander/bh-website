// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k;
const D = Object.fromEntries(M.DYN.map(d => [d.key, d]));
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const L0 = { canal: 0, ts: 0 };

export const PAGES = [
  {
    kicker: "Chương 10", title: "Trung Quốc thời trung cổ và người Mông Cổ", sub: "từ nhà Tùy đến nhà Minh",
    body: `
      <p class="lede">Sau khi đế quốc Hán sụp đổ năm 220 CN, Trung Quốc bị chia cắt hơn 350 năm. Rồi đến năm ${M.REUNIFY}, nó được thống nhất lại, và trong phần lớn một nghìn năm sau đó, nó là vùng đất giàu có và sáng tạo nhất trên Trái Đất.</p>
      <p>Chương này theo dõi các triều đại của thời kì đó: nhà <b>Tùy</b>, nhà <b>Đường</b>, nhà <b>Tống</b>, triều <b>Nguyên</b> của người Mông Cổ và nhà <b>Minh</b>. Hình cho thấy vùng đất mỗi triều đại cai trị, vào ${red('red')}, khi năm tháng trôi từ ${D.sui.a} đến ${D.ming.b} CN.</p>
      ${rows(['dynasty', 'ruled'], M.DYN.map(d => [d.name, `${d.a}–${d.b}`]))}`,
    cam: { target: camAt('map', 104, 34), az: 0, el: 62, dist: 72 }, lit: 'dyn', look: L0, scene: 'map',
    fig: "Các triều đại của Trung Quốc thời trung đại",
  },
  {
    kicker: '10.1', title: "Trung Quốc thống nhất trở lại", sub: "Nhà Tùy và Đại Vận Hà",
    body: `
      <p class="lede">Nhà <b>Tùy</b> tồn tại chưa đến 40 năm (${D.sui.a}–${D.sui.b}), nhưng đã ghép Trung Quốc lại với nhau. Quân đội của họ thống nhất miền bắc và miền nam vào năm ${M.REUNIFY}.</p>
      <ul class="rules">
        <li>Công trình lớn nhất của nhà Tùy là ${blue("Đại Vận Hà")}. Hàng triệu lao động cưỡng bức đào các kênh nối Hoàng Hà ở phía bắc với Trường Giang ở phía nam. Chúng hoàn thành vào ${M.CANAL.done}.</li>
        <li>Gạo và các loại ngũ cốc khác từ miền nam giàu có, nhiều mưa giờ có thể theo thuyền trôi lên phía bắc để nuôi kinh đô và quân đội. Con kênh nối hai nửa của Trung Quốc lại với nhau.</li>
        <li>Công việc ấy rất tàn khốc, và nhà Tùy còn tiến hành những cuộc chiến tốn kém ở Triều Tiên. Thuế nặng và lao dịch dẫn đến các cuộc nổi dậy, và triều đại sụp đổ vào ${D.sui.b}.</li>
      </ul>
      <p>Các triều đại sau sửa chữa và mở rộng con kênh. Một số đoạn vẫn được dùng đến ngày nay, và nó là một trong những con kênh dài nhất từng được xây.</p>`,
    cam: { target: camAt('map', 114, 35), az: 0, el: 62, dist: 46 }, lit: 'canal', look: { ...L0, canal: 1 }, scene: 'canal',
    fig: "Đại Vận Hà",
  },
  {
    kicker: '10.2', title: "Nhà Đường và nhà Tống", sub: "hai thời kì hoàng kim",
    body: `
      <p class="lede">${blue("Đường")} (${D.tang.a}–${D.tang.b}) xây dựng một đế quốc rộng lớn vươn sâu vào Trung Á dọc theo Con đường Tơ lụa. Kinh đô Trường An của họ có thể có một triệu dân, có lẽ là thành phố lớn nhất thế giới.</p>
      <ul class="rules">
        <li><b>Võ Tắc Thiên</b> trị vì từ ${M.WU[0]} đến ${M.WU[1]}, là người phụ nữ duy nhất từng cai trị Trung Quốc với tư cách hoàng đế bằng chính danh nghĩa của mình.</li>
        <li><b>Phật giáo</b>, vốn đến từ Ấn Độ, lan rộng. Những nhà thơ như Lý Bạch và Đỗ Phủ viết những bài thơ vẫn được thuộc lòng đến ngày nay.</li>
      </ul>
      <p>Sau khi nhà Đường sụp đổ, Trung Quốc lại bị chia cắt cho đến ${red("Tống")} (${D.song.a}–${D.song.b}). Nhà Tống cai trị ít đất hơn, và vào ${M.SONG_SOUTH} mất miền bắc vào tay quân xâm lược và dời kinh đô về phía nam đến Hàng Châu. Nhưng nó trở nên giàu hơn mọi vùng đất trước đó.</p>
      <ul class="rules">
        <li>Một giống lúa chín nhanh từ Chăm Pa (ở Việt Nam), được đưa vào khoảng ${M.CHAMPA}, cho phép nông dân trồng hai vụ mỗi năm. Dân số Trung Quốc tăng lên có lẽ đến ${M.SONG_PEOPLE} triệu.</li>
        <li>Thương mại bùng nổ ở những thành phố đông đúc, dọc theo kênh đào và trên biển, và các phát minh mới lan rộng.</li>
      </ul>`,
    cam: { target: camAt('map', 103, 33), az: 0, el: 62, dist: 66 }, lit: 'song', look: { ...L0, ts: 1 }, scene: 'ts',
    fig: "Nhà Đường khoảng năm 750, nhà Tống khoảng năm 1100",
  },
  {
    kicker: '10.3', title: "Các kì thi và Tân Nho giáo", sub: "chính quyền do người có học đảm nhiệm",
    body: `
      <p class="lede">Để điều hành đế quốc khổng lồ của mình, các hoàng đế Trung Quốc cần hàng nghìn quan lại có tài. Họ chọn nhiều người qua <b>kì thi tuyển quan lại</b>, những bài thi viết khó về kinh điển Nho giáo.</p>
      <ul class="rules">
        <li>Các kì thi bắt đầu dưới thời nhà Tùy, phát triển dưới nhà Đường và trở thành con đường chính vào bộ máy chính quyền dưới nhà Tống. Chúng kéo dài đến ${M.EXAM.end}.</li>
        <li>Có ba bậc, được thể hiện trong hình. Chỉ một phần nhỏ thí sinh vượt qua mỗi bậc.</li>
        <li>Về nguyên tắc, bất kì người đàn ông nào cũng có thể thăng tiến nhờ tài năng, không nhờ xuất thân. Trên thực tế, nhiều năm học tốn kém, nên hầu hết người đỗ đến từ các gia đình giàu có. Phụ nữ không được dự thi.</li>
      </ul>
      <p>Các nhà tư tưởng đời Tống hòa trộn giáo lí Nho giáo với các ý tưởng từ Phật giáo và Đạo giáo: <b>Tân Nho giáo</b>. Người thầy lớn của nó, <b>Chu Hy</b> (${M.EXAM.zhuxi[0]}–${M.EXAM.zhuxi[1]}), dạy về học tập, tự hoàn thiện mình và bổn phận với gia đình và người cai trị. Từ ${M.EXAM.texts}, các tác phẩm của ông là sách thi chính thức.</p>`,
    cam: { target: [ST.exam, 1.2, 0], az: 0, el: 24, dist: 30 }, lit: 'passers', look: L0, scene: 'exam',
    fig: "Ba bậc của kì thi",
  },
  {
    kicker: '10.4', title: "Những phát minh đã thay đổi thế giới", sub: "in ấn, la bàn, thuốc súng và tiền giấy",
    body: `
      <p class="lede">Trung Quốc thời trung đại đã đem đến cho thế giới một số phát minh quan trọng nhất, nhiều thế kỉ trước khi châu Âu có chúng.</p>
      <ul class="rules">
        <li><b>In ấn</b>: thợ in khắc cả một trang vào một khối gỗ, bôi mực rồi ép giấy lên. Cuốn sách in cổ nhất có ghi năm, một văn bản Phật giáo gọi là Kinh Kim Cang, được làm vào ${M.DIAMOND}. Vào những năm ${M.BISHENG}, một thợ in tên Tất Thăng làm chữ rời từ đất sét.</li>
        <li><b>La bàn</b>, một cây kim nhiễm từ chỉ hướng bắc nam, giúp thủy thủ tìm đường khi mây che mặt trời và các vì sao. Tàu Trung Quốc dùng nó từ khoảng ${M.COMPASS}.</li>
        <li><b>Thuốc súng</b> có lẽ được phát hiện bởi những người đi tìm thuốc chữa bệnh. Những công thức viết đầu tiên của nó có từ ${M.POWDER}; nó nhanh chóng được dùng trong pháo hoa, tên lửa, bom và hỏa tiễn.</li>
        <li><b>Tiền giấy</b>, do chính phủ in từ khoảng ${M.MONEY}, mang đi nhẹ hơn nhiều so với những xâu tiền đồng nặng.</li>
      </ul>
      <p>Nhiều ý tưởng này sau đó đến châu Âu theo các tuyến đường buôn bán, và giúp thay đổi châu Âu.</p>`,
    cam: { target: [ST.inv - 0.3, 1.0, 0], az: 0, el: 26, dist: 37 }, lit: 'print', look: L0, scene: 'inv',
    fig: "Bốn phát minh",
  },
  {
    kicker: '10.5', title: "Đế quốc Mông Cổ", sub: "Thành Cát Tư Hãn và Hốt Tất Liệt",
    body: `
      <p class="lede">Ở phía bắc Trung Quốc, trên đồng cỏ thảo nguyên, sống người <b>Mông Cổ</b>, những người du mục chăn nuôi và là những kị sĩ cừ khôi. Năm ${M.MONGOL.genghis[0]}, một thủ lĩnh tên Thiết Mộc Chân thống nhất họ và nhận danh hiệu <b>Thành Cát Tư Hãn</b>, nghĩa là “người cai trị toàn cầu.”</p>
      <ul class="rules">
        <li>Những đội quân nhanh nhẹn, kỉ luật của ông gồm các cung thủ cưỡi ngựa đã chinh phục miền bắc Trung Quốc, Trung Á và Ba Tư, thường phá hủy các thành phố chống cự. Sau khi ông mất năm ${M.MONGOL.genghis[1]}, các con và cháu ông tiến sâu vào nước Nga và chiếm Baghdad năm ${M.MONGOL.baghdad}.</li>
        <li>${red("Đế quốc Mông Cổ")} trở thành đế quốc trên đất liền lớn nhất mà thế giới từng thấy. Người Mông Cổ giữ cho các con đường buôn bán được an toàn, nên hàng hóa và ý tưởng đi lại giữa Trung Quốc và châu Âu.</li>
        <li>Cháu nội của Thành Cát Tư Hãn là <b>Hốt Tất Liệt</b> đặt tên triều đại của mình là <b>Nguyên</b> vào năm ${M.MONGOL.yuan} và hoàn tất việc chinh phục nhà Tống vào năm ${M.MONGOL.songEnd}. Lần đầu tiên, người ngoại quốc cai trị toàn bộ Trung Quốc, từ một kinh đô mới là Đại Đô (nay là Bắc Kinh).</li>
        <li>Người Venice <b>Marco Polo</b> nói rằng ông đã phục vụ Hốt Tất Liệt nhiều năm. Cuốn sách của ông làm người châu Âu kinh ngạc.</li>
      </ul>
      <p>Nhà Nguyên tồn tại chưa đến một thế kỉ. Quân nổi dậy đuổi người Mông Cổ đi vào năm ${M.MONGOL.yuanEnd}.</p>`,
    cam: { target: camAt('mongol', 76, 40), az: 0, el: 62, dist: 84 }, lit: 'empire', look: L0, scene: 'mongol',
    fig: "Đế quốc Mông Cổ lan rộng",
  },
  {
    kicker: '10.6', title: "Nhà Minh và Trịnh Hòa", sub: "những chuyến đi vĩ đại, rồi quay vào bên trong",
    body: `
      <p class="lede">Thủ lĩnh quân nổi dậy đã đuổi người Mông Cổ lập ra triều <b>Minh</b> (${D.ming.a}–${D.ming.b}). Nhà Minh xây lại Vạn Lý Trường Thành bằng đá và gạch, và xây <b>Tử Cấm Thành</b>, cung điện của hoàng đế ở Bắc Kinh (${M.ZHENG.city[0]}–${M.ZHENG.city[1]}).</p>
      <ul class="rules">
        <li>Từ ${M.ZHENG.from} đến ${M.ZHENG.to}, đô đốc <b>Trịnh Hòa</b> dẫn ${M.ZHENG.voyages} chuyến đi vĩ đại qua Ấn Độ Dương, đến Đông Nam Á, Ấn Độ, Ả Rập và Đông Phi.</li>
        <li>Hạm đội đầu tiên của ông có ${M.ZHENG.ships} “tàu bảo vật” khổng lồ, hơn ${M.ZHENG.small} tàu nhỏ hơn và khoảng ${k(M.ZHENG.men)} người. Các nhà sử học vẫn tranh cãi về kích thước của những con tàu lớn nhất, nhưng chúng lớn hơn nhiều so với tàu của Columbus nhiều thập kỉ sau.</li>
        <li>Các hạm đội chở lụa và đồ sứ, và trở về với quà tặng, sứ thần và thậm chí một con hươu cao cổ từ châu Phi, để cho thấy quyền lực của hoàng đế nhà Minh.</li>
      </ul>
      <p>Rồi các chuyến đi chấm dứt. Các quan nói chúng tốn quá nhiều, và đế quốc cần bảo vệ biên giới phía bắc. Nhà Minh hạn chế buôn bán với người nước ngoài và quay vào bên trong, đúng lúc các thủy thủ châu Âu bắt đầu khám phá thế giới.</p>`,
    cam: { target: camAt('sea', 78, 10), az: 0, el: 62, dist: 80 }, lit: 'voyage', look: L0, scene: 'sea',
    fig: "Các chuyến đi của Trịnh Hòa",
  },
];

export const PLATES = {
  land: { text: "Đông Á: Trung Quốc nằm giữa thảo nguyên ở phía bắc, núi ở phía tây và biển ở phía đông.", facts: () => [] },
  dyn: { text: "Vùng đất mà triều đại đang cai trị nắm giữ. Đường viền được đơn giản hóa.", facts: s => { const y = M.yearOf(s.c); return [['year', `${Math.round(y)} CE`], ['ruling', M.dynName(y)]]; } },
  tang: { text: "Nhà Đường ở đỉnh cao, khoảng năm 750, vươn tới Trung Á.", facts: () => [['ruled', `${D.tang.a}–${D.tang.b}`], ['capital', 'Chang’an']] },
  song: { text: "Nhà Tống khoảng năm 1100: một đế quốc nhỏ hơn, nhưng giàu, đông đúc và sáng tạo.", facts: () => [['ruled', `${D.song.a}–${D.song.b}`], ['capital', `Khai Phong; Hàng Châu từ ${M.SONG_SOUTH}`]] },
  rivers: { text: "Hoàng Hà (Huang He) và Trường Giang (Yangtze, Chang Jiang).", facts: () => [] },
  canal: { text: "Đại Vận Hà, nối Hoàng Hà với Trường Giang, để lương thực từ miền nam có thể đến miền bắc.", facts: () => [['finished', `by ${M.CANAL.done}`], ["do", "nhà Tùy xây, bằng lao động cưỡng bức"]] },
  cities: { text: "Kinh đô của các triều đại, và các thành phố trên kênh đào.", facts: () => Object.values(M.CITY).map(([n]) => [n, '']) },
  levels: { text: "Các kì thi có ba bậc, bậc sau khó hơn bậc trước.", facts: () => M.LEVELS },
  candidates: { text: "Thí sinh học kinh điển Nho giáo suốt nhiều năm. Các con số trong hình là một mô hình, không phải số đếm thật.", facts: () => [["trong hình", `${M.TAKERS.join(' → ')}`]] },
  passers: { text: "Số ít người đỗ giành được chức vụ trong chính quyền, và niềm vinh dự lớn cho gia đình họ.", facts: s => [['now', M.onLevel(2, s.c) > 0.5 ? "ở kì thi cung đình" : M.onLevel(1, s.c) > 0.5 ? "ở kì thi kinh đô" : "ở kì thi địa phương"]] },
  cells: { text: "Ở các trường thi, thí sinh ngồi nhiều ngày trong những dãy ô nhỏ xíu, viết bài của mình.", facts: () => [] },
  print: { text: "In khắc gỗ: cả một trang được khắc vào một khối, bôi mực rồi ép lên giấy.", facts: () => [["Kinh Kim Cang", `${M.DIAMOND}`], ["chữ rời", `những năm ${M.BISHENG}, Tất Thăng`]] },
  compass: { text: "Một kim nhiễm từ quay để chỉ hướng bắc và nam.", facts: () => [["được dùng trên biển", `vào khoảng ${M.COMPASS}`]] },
  powder: { text: "Thuốc súng: hỗn hợp diêm tiêu, lưu huỳnh và than củi cháy rất nhanh.", facts: () => [["công thức đầu tiên được viết ra", `${M.POWDER}`]] },
  money: { text: "Tiền giấy: những tờ giấy in mà chính phủ hứa sẽ công nhận, thay cho những xâu tiền nặng.", facts: s => [["giấy bạc của chính phủ", `từ khoảng ${M.MONEY}`], ['shown', M.notes(s.c) > 0.5 ? "một tờ tiền giấy" : "một xâu tiền"]] },
  steppe: { text: "Thảo nguyên: những đồng cỏ trải dài khắp châu Á, quê hương của người Mông Cổ du mục.", facts: () => [] },
  empire: { text: "Đế quốc Mông Cổ. Sự lan rộng được đơn giản hóa: thực ra nó lớn lên qua nhiều chiến dịch.", facts: s => { const y = M.mYear(s.c), e = M.mEvent(y); return [['year', `${Math.round(y)}`], ...(e ? [[`${e[0]}`, e[1]]] : [])]; } },
  mplaces: { text: "Karakorum, kinh đô Mông Cổ, và các thành phố mà người Mông Cổ chiếm.", facts: () => M.M_EVENTS.map(([y, t]) => [`${y}`, t]) },
  ocean: { text: "Ấn Độ Dương, được các tuyến đường buôn bán băng qua từ lâu trước Trịnh Hòa.", facts: () => [] },
  voyage: { text: "Chuyến đi đang diễn ra.", facts: s => { const i = M.voyI(s.c); return [['voyage', `${i + 1} of ${M.ZHENG.voyages}`], ["lên đường", `${M.VOY[i][0]}`], ['farthest', M.REACH[M.VOY[i][1]]]]; } },
  reached: { text: "Các tuyến đường đã đến trong những chuyến đi trước.", facts: () => [] },
  fleet: { text: "Hạm đội bảo vật.", facts: () => [["tàu bảo vật (chuyến đi đầu tiên)", `${M.ZHENG.ships}`], ['men', `about ${k(M.ZHENG.men)}`]] },
  ports: { text: "Một số cảng mà các hạm đội đã ghé.", facts: () => [] },
};
