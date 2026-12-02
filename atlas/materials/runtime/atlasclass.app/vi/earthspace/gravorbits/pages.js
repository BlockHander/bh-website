// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
// by position, not by name: the translated build renames the planets
const [MERCURY, VENUS, EARTH, MARS] = M.PLANETS;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Quỹ đạo và lực hấp dẫn", sub: "các hành tinh, mặt trăng và vệ tinh chuyển động như thế nào, và vì sao",
    body: `
      <p class="lede">Các hành tinh không chuyển động theo vòng tròn với tốc độ đều. Vào đầu những năm 1600, Johannes Kepler, dựa trên các quan sát cẩn thận của Tycho Brahe về Sao Hỏa, đã tìm ra ba quy tắc mà mọi hành tinh đều tuân theo. Nhiều thập kỷ sau, Isaac Newton chỉ ra rằng cả ba đều xuất phát từ một nguyên nhân: lực hấp dẫn.</p>
      <p>Hình vẽ cho thấy một hành tinh trên quỹ đạo bị kéo dài. Nó lao nhanh qua Mặt Trời và bò chậm ở đầu xa, vậy mà đường nối Mặt Trời với hành tinh quét ra cùng một diện tích trong mỗi khoảng thời gian bằng nhau: hình quạt đỏ gần Mặt Trời và hình quạt xanh ở xa đều được quét trong một phần mười quỹ đạo.</p>
      <p>Chính những định luật điều khiển hệ Mặt Trời đã đặt Mặt Trăng vào quỹ đạo và giữ các vệ tinh trên đầu chúng ta, và nhờ chúng ta có thể cân Mặt Trời.</p>`,
    cam: { target: [ST.areas + 1, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'near', look: {}, scene: 'areas',
    fig: "Diện tích bằng nhau trong thời gian bằng nhau",
  },
  {
    kicker: '3.1', title: "Định luật thứ nhất của Kepler", sub: "mọi quỹ đạo là một elip với Mặt Trời ở một tiêu điểm",
    body: `
      <p class="lede">Một <b>elip</b> là hình bạn vẽ bằng một vòng dây quanh hai chiếc đinh ghim: tổng khoảng cách tới hai đinh ghim (các <b>tiêu điểm</b>) không đổi, bằng ${tex.inline(String.raw`r_1 + r_2 = 2a`)}, trong đó <i>a</i> là <b>bán trục lớn</b>, một nửa chiều rộng dài nhất.</p>
      <p><b>Định luật thứ nhất của Kepler:</b> mỗi hành tinh chuyển động trên một elip với Mặt Trời ở một tiêu điểm. Tiêu điểm còn lại trống. Điểm gần nhất là <b>điểm cận nhật</b>, ở khoảng cách ${tex.inline(String.raw`a(1-e)`)}; điểm xa nhất là <b>điểm viễn nhật</b>, ở ${tex.inline(String.raw`a(1+e)`)}.</p>
      <p><b>Độ lệch tâm</b> <i>e</i> đo mức độ bị kéo dài của elip, từ 0 (hình tròn) về phía 1. Quỹ đạo trong hình có <i>e</i> = ${M.ELL.e}. Quỹ đạo của các hành tinh thật gần như là hình tròn:</p>
      <table class="data">
        <tr><th>quỹ đạo</th><th>độ lệch tâm</th></tr>
        ${[VENUS, EARTH, MARS, MERCURY].map(p => `<tr><td>${p[0]}</td><td>${p[3]}</td></tr>`).join('')}
        <tr><td>Sao chổi Halley</td><td>${M.HALLEY.e}</td></tr>
      </table>
      <p><b>Ví dụ.</b> Quỹ đạo Trái Đất có <i>a</i> = 1 AU (${sci(M.AU, 3)} m) và <i>e</i> = ${EARTH[3]}. Ở điểm cận nhật, vào đầu tháng Giêng, nó cách ${F(M.EARTH_PERI, 3)} AU, khoảng ${F(M.PERI_KM)} triệu km từ Mặt Trời; ở điểm viễn nhật, vào đầu tháng Bảy, ${F(M.EARTH_APH, 3)} AU, khoảng ${F(M.APH_KM)} triệu km. Chênh lệch khoảng 3% đó không phải là nguyên nhân gây ra các mùa: Trái Đất gần Mặt Trời nhất vào mùa đông của Bắc Bán Cầu. Các mùa đến từ độ nghiêng của trục Trái Đất.</p>`,
    cam: { target: [ST.ellipse - 0.5, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'string', look: {}, scene: 'ellipse',
    fig: "Một elip và các tiêu điểm của nó",
  },
  {
    kicker: '3.2', title: "Định luật thứ hai của Kepler", sub: "diện tích quét bằng nhau trong những khoảng thời gian bằng nhau",
    body: `
      <p class="lede"><b>Định luật thứ hai của Kepler:</b> đường nối Mặt Trời với một hành tinh quét ra những diện tích bằng nhau trong những khoảng thời gian bằng nhau.</p>
      <p><b>Hình vẽ.</b> Cả hai hình quạt là phần đường nối quét được trong một phần mười quỹ đạo. Gần Mặt Trời, đường nối ngắn, nên hành tinh phải đi một đoạn quỹ đạo dài để quét diện tích đó; ở xa, đường nối dài, nên một đoạn ngắn là đủ. Vì vậy một hành tinh chuyển động nhanh nhất ở điểm cận nhật và chậm nhất ở điểm viễn nhật (mũi tên cho thấy tốc độ của nó).</p>
      <p>Tỉ số giữa tốc độ nhanh nhất và chậm nhất của nó là</p>
      <div class="eq">${tex(String.raw`\frac{v_{\text{perihelion}}}{v_{\text{aphelion}}} = \frac{r_{\text{aphelion}}}{r_{\text{perihelion}}} = \frac{1 + e}{1 - e}`)}</div>
      <p>Với quỹ đạo trong hình (<i>e</i> = ${M.AREA.e}), tỉ số đó là ${F(M.SPEED_RATIO(M.AREA.e))}: nhanh gấp bốn lần khi ở gần Mặt Trời. Với Trái Đất, nó chỉ là ${F(M.EARTH_V_RATIO, 3)}, chênh lệch khoảng ${Math.round(100 * (M.EARTH_V_RATIO - 1))}%. Các sao chổi trên elip dài lao quanh Mặt Trời trong vài tuần và dành hàng thập kỷ ở rất xa.</p>
      <p><b>Vì sao.</b> Lực kéo của Mặt Trời luôn hướng thẳng vào Mặt Trời, nên nó có thể làm hành tinh nhanh lên hoặc chậm đi nhưng không thể xoắn nó quanh Mặt Trời. Kết quả là mômen động lượng của hành tinh không đổi, và đó chính là diện tích bằng nhau trong thời gian bằng nhau. Một hành tinh rơi vào trong về phía điểm cận nhật thì nhanh lên, giống như một quả bóng lăn xuống dốc.</p>`,
    cam: { target: [ST.areas + 1, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'planet2', look: {}, scene: 'areas',
    fig: "Diện tích bằng nhau trong thời gian bằng nhau",
  },
  {
    kicker: '3.3', title: "Định luật thứ ba của Kepler", sub: "quỹ đạo càng lớn càng mất nhiều thời gian, theo một quy tắc",
    body: `
      <p class="lede"><b>Định luật thứ ba của Kepler:</b> bình phương chu kỳ quỹ đạo của một hành tinh tỉ lệ với lập phương bán trục lớn của nó. Với <i>T</i> tính bằng năm và <i>a</i> tính bằng AU, cho bất kỳ vật nào quay quanh Mặt Trời,</p>
      <div class="eq">${tex(String.raw`T^2 = a^3`)}</div>
      <table class="data">
        <tr><th>hành tinh</th><th><i>a</i> (AU)</th><th><i>T</i> (năm)</th><th><i>T</i>² ÷ <i>a</i>³</th></tr>
        ${M.PLANETS.map(([n, a, T]) => `<tr><td>${n}</td><td>${a}</td><td>${T}</td><td>${F(T * T / a ** 3, 3)}</td></tr>`).join('')}
      </table>
      <p><b>Hình vẽ</b> vẽ các giá trị này trên giấy log-log, nơi định luật trở thành một đường thẳng có hệ số góc 3/2 (vì log <i>T</i> = 1.5 log <i>a</i>). Mọi hành tinh đều nằm trên đó.</p>
      <p><b>Ví dụ.</b> Quỹ đạo của Sao Hỏa rộng ${MARS[1]} AU (bán trục lớn của nó), nên năm của nó là ${tex.inline(String.raw`${MARS[1]}^{3/2} \approx ${F(M.third(MARS[1]), 2)}`)} năm Trái Đất, rất gần với giá trị đo được ${MARS[2]}. Một tiểu hành tinh quay ở ${M.EX3.a} AU mất ${tex.inline(String.raw`${M.EX3.a}^{3/2} = ${M.third(M.EX3.a)}`)} năm.</p>
      <p>Quy tắc này đúng cho mọi vật quay quanh cùng một thiên thể trung tâm: các mặt trăng của Sao Mộc tuân theo <i>T</i>² ∝ <i>a</i>³ riêng của chúng, với hằng số khác, vì hằng số phụ thuộc vào khối lượng của thiên thể trung tâm (trang 3.4).</p>`,
    cam: { target: [ST.third, 0.3, 0], az: 0, el: 4, dist: 29 }, lit: 'law', look: {}, scene: 'third',
    fig: "Định luật thứ ba của Kepler",
  },
  {
    kicker: '3.4', title: "Định luật vạn vật hấp dẫn của Newton", sub: "một lực đứng sau cả ba định luật",
    body: `
      <p class="lede">Newton đề xuất rằng mọi khối lượng hút mọi khối lượng khác bằng một lực tỉ lệ với cả hai khối lượng và tỉ lệ nghịch với bình phương khoảng cách giữa các tâm của chúng:</p>
      <div class="eq">${tex(String.raw`F = \frac{G M m}{r^2}, \qquad G = ${sciT(M.G, 3)}\ \text{N}\,\text{m}^2/\text{kg}^2`)}</div>
      <p><b>Hình vẽ.</b> Hai khối lượng hút nhau bằng những lực bằng nhau và ngược chiều (định luật thứ ba của Newton). Khi chúng xa nhau, lực giảm nhanh: ở khoảng cách gấp đôi nó chỉ bằng một phần tư, ở gấp ba chỉ bằng một phần chín, như đường cong bên dưới.</p>
      <p><b>Ví dụ.</b> Mặt Trời (${sci(M.M_SUN, 3)} kg) và Trái Đất (${sci(M.M_EARTH, 3)} kg), cách nhau ${sci(M.AU, 3)} m, hút nhau bằng một lực khoảng ${sci(M.F_SUN_EARTH)} N. Một học sinh ${M.W_EX.kg} kg trên bề mặt Trái Đất, cách tâm ${k(M.R_E)} km, bị hút với lực ${k(M.WEIGHT)} N: đó là trọng lượng của em.</p>
      <p><b>Từ Newton đến Kepler.</b> Với quỹ đạo tròn, lực hấp dẫn cung cấp lực hướng tâm, ${tex.inline(String.raw`GMm/r^2 = m v^2/r`)}, và tốc độ bằng chu vi chia cho chu kỳ, ${tex.inline(String.raw`v = 2\pi r/T`)}. Kết hợp lại cho</p>
      <div class="eq">${tex(String.raw`T^2 = \frac{4\pi^2}{GM}\, r^3`)}</div>
      <p>đó là định luật thứ ba của Kepler, với hằng số do khối lượng trung tâm <i>M</i> quyết định. Đảo lại, mọi quỹ đạo đều cân được vật mà nó quay quanh. Quỹ đạo Trái Đất (<i>r</i> = 1 AU, <i>T</i> = 1 năm = ${sci(M.YEAR, 3)} s) cho khối lượng của Mặt Trời:</p>
      <div class="eq">${tex(String.raw`M = \frac{4\pi^2 r^3}{G T^2} \approx ${sciT(M.M_SUN_CALC)}\ \text{kg}`)}</div>`,
    cam: { target: [ST.newton, -0.6, 0], az: 0, el: 4, dist: 26 }, lit: 'forces', look: {}, scene: 'newton',
    fig: "Lực hấp dẫn giữa hai khối lượng",
  },
  {
    kicker: '3.5', title: "Vệ tinh và mặt trăng", sub: "rơi vòng quanh Trái Đất",
    body: `
      <p class="lede">Một vệ tinh luôn rơi về phía Trái Đất, nhưng nó chuyển động ngang nhanh đến mức bề mặt Trái Đất cong đi bên dưới nó nhanh bằng tốc độ nó rơi. Với quỹ đạo tròn bán kính <i>r</i> (đo từ tâm Trái Đất), lực hấp dẫn cho tốc độ và chu kỳ:</p>
      <div class="eq">${tex(String.raw`v = \sqrt{\frac{GM}{r}}, \qquad T = \frac{2\pi r}{v}`)}</div>
      <p>Với Trái Đất, <i>GM</i> = ${sci(M.GM_E, 3)} m³/s².</p>
      <p><b>Quỹ đạo thấp.</b> Trạm Vũ trụ Quốc tế bay ở độ cao khoảng ${M.ISS.alt} km, nên <i>r</i> = ${k(M.R_E)} + ${M.ISS.alt} = ${k(M.ISS_R)} km. Nó chuyển động với tốc độ ${F(M.ISS_V / 1000, 2)} km/s và đi hết một vòng trong ${F(M.ISS_T / 60)} phút, khoảng ${F(M.SIDEREAL_DAY / M.ISS_T)} vòng mỗi ngày.</p>
      <p><b>Quỹ đạo địa tĩnh.</b> Một vệ tinh quay một vòng mỗi ngày thiên văn (${k(M.SIDEREAL_DAY)} s), phía trên xích đạo và theo chiều Trái Đất quay, đứng yên trên một điểm. Định luật thứ ba của Kepler xác định bán kính của nó:</p>
      <div class="eq">${tex(String.raw`r = \left(\frac{GM\,T^2}{4\pi^2}\right)^{1/3} \approx ${k(M.GEO_R)}\ \text{km}`)}</div>
      <p>cao khoảng ${k(M.GEO_ALT)} km so với bề mặt. Các vệ tinh thời tiết và truyền hình nằm ở đó, chuyển động chỉ với ${F(M.GEO_V / 1000, 2)} km/s. <b>Hình vẽ</b> theo đúng tỉ lệ: trạm lướt ngay trên Trái Đất trong khi vệ tinh địa tĩnh quay cùng điểm xanh trên xích đạo.</p>
      <p>Mặt Trăng tuân theo cùng định luật, cách ${k(M.MOON.a)} km, mỗi ${M.MOON.T} ngày một vòng. Quỹ đạo càng cao thì luôn càng chậm và mất nhiều thời gian hơn.</p>`,
    cam: { target: [ST.sats, 0, 0], az: 0, el: 8, dist: 46 }, lit: 'geo', look: {}, scene: 'sats',
    fig: "Hai quỹ đạo quanh Trái Đất, theo đúng tỉ lệ",
  },
];

export const PLATES = {
  // 3.1
  orbit: { text: "Một elip, vẽ bị kéo dài hơn nhiều so với quỹ đạo của một hành tinh để thấy rõ hình dạng.", facts: () => [['eccentricity', `${M.ELL.e}`]] },
  sun: { text: "Mặt Trời nằm ở một tiêu điểm của elip. Tiêu điểm còn lại chỉ là một điểm trong không gian.", facts: () => [] },
  planet: { text: "Hành tinh. Khoảng cách của nó tới hai tiêu điểm luôn cộng lại bằng cùng một độ dài, 2a.", facts: s => { const p = M.kepler(M.frac(s.c / M.ELL.run), M.ELL.e), r1 = Math.hypot(p.x, p.y), r2 = Math.hypot(p.x + 2 * M.ELL.e, p.y); return [['r₁', `${F(r1, 2)} a`], ['r₂', `${F(r2, 2)} a`], ["r₁ + r₂", `${F(r1 + r2, 2)} a`]]; } },
  string: { text: "Một vòng dây quanh hai chiếc đinh ghim vẽ ra đúng hình này: độ dài sợi dây không bao giờ đổi.", facts: () => [] },
  // 3.2
  orbit2: { text: "Một quỹ đạo có độ lệch tâm 0.6, gần giống hình dạng quỹ đạo của một số sao chổi.", facts: () => [] },
  near: { text: "Diện tích quét được trong một phần mười quỹ đạo gần điểm cận nhật: bán kính ngắn, cung dài.", facts: () => [['time', "1/10 chu kỳ"]] },
  far: { text: "Diện tích quét được trong một phần mười quỹ đạo gần điểm viễn nhật: bán kính dài, cung ngắn. Cùng diện tích.", facts: () => [['time', "1/10 chu kỳ"]] },
  planet2: { text: "Hành tinh nhanh lên khi rơi về phía Mặt Trời và chậm đi khi leo ra xa.", facts: s => { const r = M.rAt(M.frac(s.c / M.AREA.run), M.AREA.e); return [['distance', `${F(r, 2)} a`], ['speed', `${F(M.speed(r), 2)} × trung bình`]]; } },
  // 3.3
  law: { text: "T² = a³ (năm, AU). Trên giấy log-log, nó là một đường thẳng có hệ số góc 3/2.", facts: () => [] },
  planets: { text: "Tám hành tinh, mỗi hành tinh nằm đúng trên đường thẳng.", facts: () => M.PLANETS.map(([n, a, T]) => [n, `${a} AU, ${T} năm`]) },
  probe3: { text: "Bất kỳ vật nào quay quanh Mặt Trời, từ một tiểu hành tinh gần Trái Đất đến một sao chổi xa.", facts: s => { const a = M.probeA(s.c); return [['a', `${F(a, 2)} AU`], ['T', `${F(M.third(a), 2)} yr`]]; } },
  // 3.4
  masses: { text: "Hai khối lượng bất kỳ. Mỗi khối chịu một lực hút cùng độ lớn, hướng về khối kia.", facts: s => [['separation', `${F(M.rNow(s.c), 2)} × ban đầu`]] },
  forces: { text: "Các lực hấp dẫn: bằng nhau về độ lớn, ngược chiều, giảm theo 1/r².", facts: s => [['force', `${F(1 / M.rNow(s.c) ** 2, 2)} × ban đầu`]] },
  curve: { text: "F theo r: một đường cong nghịch đảo bình phương.", facts: () => [["tại 2r", '1/4'], ["tại 3r", '1/9']] },
  // 3.5
  earth: { text: "Trái Đất, vẽ theo đúng tỉ lệ với hai quỹ đạo.", facts: () => [['radius', `${k(M.R_E)} km`], ['GM', `${sci(M.GM_E, 3)} m³/s²`]] },
  iss: { text: "Trạm Vũ trụ Quốc tế, trên quỹ đạo thấp quanh Trái Đất.", facts: () => [['altitude', `khoảng ${M.ISS.alt} km`], ['speed', `${F(M.ISS_V / 1000, 2)} km/s`], ['period', `${F(M.ISS_T / 60)} min`]] },
  geo: { text: "Một vệ tinh địa tĩnh: một vòng quỹ đạo mỗi ngày thiên văn, nên nó treo trên một điểm của xích đạo. (Hình cho thấy trạm đi " + M.ISS_LAPS + " vòng mỗi ngày; giá trị thực là khoảng " + F(M.SIDEREAL_DAY / M.ISS_T) + '.)', facts: () => [['radius', `${k(M.GEO_R)} km`], ['altitude', `${k(M.GEO_ALT)} km`], ['speed', `${F(M.GEO_V / 1000, 2)} km/s`]] },
};
