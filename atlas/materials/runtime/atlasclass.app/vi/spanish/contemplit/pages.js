// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every number comes from model.js. All of this unit's required works are under copyright, so they are described in
// Atlas's own words, with at most one quoted line each: Ulibarrí's first line (checked against the College Board's copy,
// secure-media.collegeboard.org/apc/micaballomago_8393.pdf) and Montero's red light (as the 2024 AP scoring guidelines
// quote it, ap24-sg-spanish-literature.pdf, Q4). Explanations in English; quotations and terms in Spanish.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/vi/js/speech.js';

const essay = t => `<p lang="es" style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const quote = (t, src) => `<blockquote lang="es" style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p>${t}</p></blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const es = t => `<i lang="es">${t}</i>`;
const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));

export const PAGES = [
  {
    kicker: "Chương 8", title: "Escritores contemporáneos de Estados Unidos y España", sub: "biên giới, mặt đất và vụ kẹt xe",
    body: `
      <p class="lede">Chương cuối của khóa học gần hiện tại nhất. Bốn bài đọc bắt buộc của nó được viết từ năm ${W.caballo.y} đến ${W.montero.y}, ba bài của các nhà văn gốc Tây Ban Nha ở Hoa Kỳ và một bài của một nhà báo ở Madrid.</p>
      <p>Bản đồ cho thấy họ đến từ đâu. Màu đỏ là New Mexico và Texas: Sabine R. Ulibarrí sinh ở Tierra Amarilla, vùng núi bắc New Mexico, năm ${M.LIVES.ulibarri[0]}; Tomás Rivera sinh ở Crystal City, Texas, năm ${M.LIVES.rivera[0]}. Đường màu đỏ là ${es("dòng người di cư")}: con đường hằng năm mà công nhân nông trại người Mỹ gốc Mexico từ Nam Texas đi lên phía bắc đến các cánh đồng ở Iowa, Minnesota và Michigan, con đường thời thơ ấu của chính Rivera. Màu xanh là Tây Ban Nha, nơi Rosa Montero, sinh ở Madrid năm ${M.LIVES.montero}, viết cho một đất nước đang bỏ lại sau lưng bốn mươi năm độc tài.</p>
      <p>Các bài đọc bắt buộc là truyện “Mi caballo mago” của Ulibarrí, trong ${es(W.caballo.book)} (${W.caballo.y}); hai chương trong ${es(W.tierra.book)} (${W.tierra.y}) của Rivera: truyện cùng tên và “La noche buena”; và “Como la vida misma” (${W.montero.y}) của Montero. CED dành cho chương này khoảng ${M.PERIODS[0]}–${M.PERIODS[1]} tiết học, ít nhất trong các chương trừ chương đầu.</p>
      <p>Cả bốn tác phẩm vẫn còn bản quyền, nên chương này mô tả chúng bằng lời của riêng nó và chỉ trích nhiều nhất một dòng của mỗi tác phẩm. Kỳ thi sẽ đưa cho bạn các đoạn trích; việc của bạn là hiểu mỗi tác phẩm đủ rõ để nêu tên tác giả và thời kỳ, giải thích các chủ đề và phân tích các thủ pháp, bằng tiếng Tây Ban Nha.</p>`,
    cam: { target: [ST.map, 0, 0.5], az: 0, el: 64, dist: 80 }, lit: 'stream', look: {}, scene: 'map',
    fig: "Miền Tây Nam, con đường lên phía bắc, và Madrid",
  },
  {
    kicker: "1.C", title: "Mi caballo mago", sub: "Sabine R. Ulibarrí: một huyền thoại, một cuộc rượt đuổi, và sự buông tay",
    body: `
      <p class="lede">“Mi caballo mago” do một người đàn ông kể lại, nhớ về năm ông ${M.CAB.boyAge} tuổi, ở vùng trang trại bắc New Mexico. Truyện mở đầu bằng chính con ngựa:</p>
      ${quote("Era blanco. Blanco como el olvido.", `Sabine R. Ulibarrí, “Mi caballo mago”, <i>Tierra Amarilla</i> (${W.caballo.y})`)}
      <p>${es('símil')} (phép so sánh) “blanco como el olvido” khiến con ngựa không còn là một con vật mà là một ý niệm, trắng như thứ gì đó đã mất khỏi ký ức. Các chàng cao bồi kể về nó quanh đống lửa như một huyền thoại mà không sợi thòng lọng nào giữ được. Cậu bé cũng mê nó như họ. Một buổi chiều hè, cậu thấy con ngựa trên một mỏm đồi, bất động như bức tượng, rồi nó biến mất. Vào mùa đông, một mình giữa tuyết dày, cậu đuổi theo nó cả ngày, hai con ngựa rạch một rãnh trắng dài qua đồng bằng, cho đến khi con ngựa đực mệt lả để mình bị thòng lọng bắt. Cậu dắt nó về trong chiến thắng, và cha cậu bắt tay cậu.</p>
      <p>Lúc bình minh, chuồng trống không. Con ngựa đã phá hàng rào dây thép gai chạy ra; có lông trắng và máu trên dây. Cậu bé khóc, và ngạc nhiên nhận ra mình khóc vì vui: con ngựa được tự do, và sẽ mãi là lý tưởng như nó vốn là. Cha cậu tìm thấy cậu ở đó và quàng tay qua vai cậu. Hình vẽ chạy cả truyện trong một vòng lặp: thị kiến mùa hè, rãnh đỏ của cuộc rượt đuổi mùa đông, việc bắt được, hàng rào, người cha.</p>
      <p>Các thuật ngữ của CED cho truyện này là ${es('descripción')}, ${es('ambiente')} và ${es('atmósfera')}, ${es('hipérbole')}, ${es('epíteto')}, ${es('asíndeton')} và ${es('enumeración')}, ${es('cromatismo')} (màu trắng của con ngựa và tuyết đối với màu đỏ của máu), ${es('metáfora')} và ${es('símil')}. Văn phong của nó là những câu ngắn không có động từ, những chuỗi hình ảnh, thì hiện tại xen vào ký ức ở cao trào. Các chủ đề: ${es("la trayectoria y la transformación")} (một cậu bé trở thành người đàn ông, học cách buông tay), ${es("la naturaleza y el ambiente")}, ${es("el amor y el desprecio")}, ${es("la construcción de la realidad")} (huyền thoại và sự thật).</p>
      ${essay("En “Mi caballo mago”, Ulibarrí convierte la caza de un caballo en un rito de paso: el muchacho se hace hombre no cuando captura al Mago, sino cuando acepta, llorando de alegría, que el ideal debe quedar libre.")}`,
    cam: { target: [ST.caballo - 1.5, 1.4, 0], az: -8, el: 24, dist: 62 }, lit: 'mago', look: {}, scene: 'caballo',
    fig: "Con ngựa trắng: thị kiến, rượt đuổi, bắt giữ, tự do",
  },
  {
    kicker: "2.E", title: "…y no se lo tragó la tierra", sub: "Tomás Rivera: lời nguyền, và mặt đất vẫn vững",
    body: `
      <p class="lede">Tomás Rivera’s ${es(W.tierra.book)} won the Premio Quinto Sol in 1970 and was published in ${W.tierra.y}. It is not a novel in the usual sense: it is a set of short stories and brief vignettes, framed by a boy trying to recover a “lost year” of memories, that together give the voice of a whole community of Mexican American migrant farm workers in the 1940s and 1950s.</p>
      <p>The title story is its center. The boy’s family is working in the fields in the heat. His father falls ill from the sun and has to be laid in the shade and carried home; then his younger brother is struck down too. The boy, furious at a world that lets this happen to people who only work, asks why it is always them, and does what he has been taught never to do: he curses God. He has heard all his life that whoever curses God will be swallowed by the earth. He waits for the ground to open. It does not. He even kicks it. The next morning his father and brother are better, and he goes back to work feeling something new: that he can stand on the earth without fear, and question what he was told to accept.</p>
      <p>The figure follows the day: the sun crossing, the father and the brother falling in the rows, the boy’s curse thrown at the sky (the red arrow), the red ring where he fears the earth will open, the ground that holds.</p>
      <p>CED terms: ${es("la tradición oral")}, ${es('ambiente')}, ${es('hipérbole')}, ${es('verosimilitud')}, ${es('regionalismo')}, ${es('perspectiva')}. Themes: ${es("el tiempo y el espacio")}, ${es("la naturaleza y el ambiente")}, ${es("las relaciones familiares")}, ${es("la espiritualidad y la religión")}, ${es("la tradición y la ruptura")}. The title echoes the old belief (it goes back to the Book of Numbers, where the earth opens and swallows the rebels); the story turns it into an awakening. The exam asks you to relate a text to its context: here, the exploitation of migrant workers that the Chicano movement of the 1960s and 1970s was protesting.</p>
      ${essay("Cuando la tierra no se lo traga, el niño de Rivera descubre que la resignación no es una ley de la naturaleza: el cuento convierte la blasfemia en el primer paso de una conciencia nueva.")}`,
    cam: { target: [ST.tierra, 2.4, 0], az: -6, el: 24, dist: 50 }, lit: 'boy', look: {}, scene: 'tierra',
    fig: "Cánh đồng, cái nóng, lời nguyền",
  },
  {
    kicker: "1.D", title: "La noche buena", sub: "Tomás Rivera: một người mẹ một mình trong thành phố",
    body: `
      <p class="lede">“La noche buena” is another chapter of the same book, told in the third person. It follows doña María, a migrant worker’s wife and mother, on Christmas Eve.</p>
      <p>This year she decides to buy her children Christmas presents herself. That means going downtown alone, something she almost never does: she speaks little English, she is afraid of getting lost, and the crowds and the noise frighten her. She sets out; the figure walks her (in red) from home along the street, the Christmas crowd thickening around her, to a crowded store. Overwhelmed, she walks out with toys she has not paid for. She is stopped and accused of stealing, and her husband has to come and explain her situation before she is let go. She comes home without the gifts.</p>
      <p>Rivera tells it without self-pity, and without blaming her. The point of view (the exam asks about perspective, attitude and tone) stays close to doña María’s fear: the city is shown as she feels it, a press of people and sound she cannot read. The CED’s terms here are ${es("la tradición oral")}, ${es('ambiente')} and ${es('atmósfera')}, ${es('hipérbole')}, ${es('regionalismo')}, ${es('perspectiva')} and ${es('sátira')}; its themes ${es("las sociedades en contacto")}, ${es("las divisiones socioeconómicas")}, ${es("la asimilación y la marginación")}, ${es("la tradición y la ruptura")} and ${es("las relaciones familiares")}.</p>
      <p>The CED pairs it with Carmen Lomas Garza’s painting “Tamalada” and with Lorca’s ${es("La casa de Bernarda Alba")}: two other pictures of women whose lives are bounded by the house. That kind of pairing is what the text-and-art and text-comparison questions ask for.</p>
      ${essay("En “La noche buena”, Rivera mide la distancia entre la familia migrante y la ciudad: el centro, lleno de luces y de regalos, se vuelve para doña María un espacio hostil que la margina por su lengua y por su pobreza.")}`,
    cam: { target: [ST.nochebuena, 1.4, 0], az: -4, el: 24, dist: 52 }, lit: 'maria', look: {}, scene: 'nochebuena',
    fig: "Nhà, đám đông, cửa hàng, rồi lại về nhà",
  },
  {
    kicker: "1.E", title: "Como la vida misma", sub: "Rosa Montero: một buổi sáng trong vụ kẹt xe ở thành phố",
    body: `
      <p class="lede">Rosa Montero viết “Como la vida misma” như một chuyên mục báo (${W.montero.y}). Đó là vài phút trong một vụ kẹt xe ở thành phố, nhìn từ bên trong đầu một người lái xe.</p>
      <p>Chuyên mục nói với người lái xe bằng ${es('tú')}: ngôi thứ hai đặt người đọc sau tay lái. Thời gian được nêu đến từng phút, tám giờ kém mười lăm, rồi kém mười ba, kém mười, kém năm, trong khi chiếc xe chỉ nhích vài xentimét. Đèn cứ đỏ lại hết lần này đến lần khác:</p>
      ${quote("¡Rojjjjo! ¡Rojo de nuevo!", `Rosa Montero, “Como la vida misma” (${W.montero.y}), như được trích trong hướng dẫn chấm điểm AP Spanish Literature năm 2024`)}
      <p>Những chữ kéo dài là ${es('onomatopeya')} biến thành tiếng rên. Các thuật ngữ của CED cho chuyên mục là ${es('onomatopeya')}, ${es('exclamaciones')} và ${es("narrador omnisciente")}; ghi chú chấm điểm 2024 của College Board cũng chỉ ra những câu ngắn không động từ khiến thời gian lao đi trong khi không gian đứng yên, các câu hỏi tu từ, những lời chửi mà người lái ném vào mọi người khác, và dòng suy nghĩ đung đưa từ giận dữ sang thương thân. Sự mỉa mai nằm ở tựa đề: đây, nó nói, là chính cuộc sống, mọi người cùng bị mắc kẹt và mỗi người đều cô độc.</p>
      <p>Hình vẽ chạy chiếc đồng hồ: ${M.hm(M.TIMES[0])} đến ${M.hm(M.TIMES.at(-1))}, đèn đỏ phần lớn thời gian, vài giây xanh, và xe của bạn (màu đỏ) nhích lên cùng tất cả các xe khác. Chủ đề: ${es("la dualidad del ser")}, ${es("el individuo y la comunidad")}, ${es("el tiempo y el espacio")}, ${es("el individuo en su entorno")}. CED ghép nó với “La autopista del sur” của Cortázar, một vụ kẹt xe dài hơn nhiều.</p>
      ${essay("Montero usa la segunda persona y el reloj minuto a minuto para que el lector viva el atasco desde dentro: en la ciudad moderna el tiempo corre y el espacio no se mueve, y cada conductor queda solo entre miles.")}`,
    cam: { target: [ST.montero, 1.6, 0], az: -6, el: 28, dist: 48 }, lit: 'driver', look: {}, scene: 'montero',
    fig: "Madrid, 8:45 đến 8:55: đèn đỏ",
  },
  {
    kicker: "2.E", title: "Hai bối cảnh", sub: "phong trào Chicano và Tây Ban Nha sau Franco",
    body: `
      <p class="lede">Các tác phẩm của chương đến từ hai thời điểm rất khác nhau, được trục thời gian đặt cạnh nhau.</p>
      <p>Ở Hoa Kỳ, ${es("Movimiento chicano")} của thập niên 1960 và 1970 (màu đỏ) lớn lên từ cuộc đấu tranh của công nhân nông trại (cuộc đình công hái nho ở Delano bắt đầu năm ${M.EVENTS[0].y}) và đòi hỏi của sinh viên về những ngôi trường tôn trọng ngôn ngữ và lịch sử của họ. Văn học của phong trào đòi quyền kể cuộc sống của người Mỹ gốc Mexico bằng tiếng Tây Ban Nha, tiếng Anh hoặc cả hai. Ulibarrí (${W.caballo.y}) viết về New Mexico gốc Tây Ban Nha, nơi các gia đình đã sống hàng thế kỷ trước khi nó thuộc Hoa Kỳ; Rivera (${W.tierra.y}) viết về công nhân di cư ở Texas và Trung Tây.</p>
      <p>Ở Tây Ban Nha, Francisco Franco qua đời ngày 20 tháng 11 năm ${M.EVENTS[1].y}. ${es("Transición")} (màu xanh) mang đến một Hiến pháp dân chủ năm ${M.EVENTS[2].y} và sự bùng nổ tự do trên báo chí và văn hóa Madrid. Montero, một nhà báo của nền báo chí mới ấy, viết về đời sống thành phố bình thường (${W.montero.y}): không còn bị kiểm duyệt, thường mỉa mai, và đô thị.</p>
      <p>Hãy nghe một bài thuyết trình ngắn về những khởi đầu của văn học Chicano, loại bài mà phần nghe của kỳ thi phát một lần. Rồi trả lời: theo diễn giả, sách của Rivera và Ulibarrí có điểm chung nào?</p>
      ${listen(M.LECTURE, { lang: 'es-US', label: "Escucha la presentación", kind: 'lecture', plays: 1 })}
      <p>(Câu trả lời của diễn giả: cả hai đều khẳng định rằng trải nghiệm của cộng đồng họ xứng đáng được kể bằng chính ngôn ngữ của họ.)</p>`,
    cam: { target: [ST.contexts, 1, 0.6], az: 0, el: 40, dist: 54 }, lit: 'chicano', look: {}, scene: 'contexts',
    fig: "Hai quốc gia, một trục thời gian",
  },
  {
    kicker: "5.B", title: "Các câu hỏi tự luận", sub: "bốn nhiệm vụ, và cách so sánh hai văn bản",
    body: `
      <p class="lede">Phần tự luận của kỳ thi gồm ${M.FRQS.length} câu trong 1 giờ 40 phút, chiếm một nửa số điểm, tất cả viết bằng tiếng Tây Ban Nha. Hình vẽ dựng chúng lên theo trọng số.</p>
      <ul>${M.FRQS.map((f, i) => `<li><b>${i + 1}. ${f.name}</b> (${es(f.es)}): khoảng ${f.min} phút, ${f.pct}% của kỳ thi, chấm ${f.pts / 2} điểm nội dung và ${f.pts / 2} điểm ngôn ngữ (${f.pts} điểm).</li>`).join('')}</ul>
      <p>Câu 1 và 2 là câu trả lời ngắn, mỗi câu một đoạn. Câu 1 đưa một đoạn trích từ tác phẩm bắt buộc: nêu tên tác giả và thời kỳ, rồi giải thích một chủ đề phát triển trong đó như thế nào trong mối liên hệ với toàn tác phẩm. Câu 2 ghép một đoạn trích bắt buộc với một tác phẩm nghệ thuật. Câu 3 hỏi một đoạn trích bắt buộc đại diện cho một thể loại hoặc phong trào và một bối cảnh như thế nào. Câu 4, câu mà các tác phẩm của chương này thường xuất hiện, ghép một văn bản bắt buộc với một văn bản không có trong danh sách: bạn so sánh cách cả hai phát triển một chủ đề, phân tích ít nhất một thủ pháp văn học trong mỗi văn bản.</p>
      <p>Với câu 4, hãy dựng bài luận như hình vẽ: Văn bản 1 (đỏ) và Văn bản 2 (xanh) mỗi văn bản đưa ra một thủ pháp và hiệu quả của nó, và cả hai nuôi một luận đề so sánh chúng. Điểm nội dung cao nhất yêu cầu một sự so sánh tường minh, bằng chứng phù hợp từ cả hai văn bản, ít nhất hai thủ pháp và một cách tổ chức rõ ràng; việc mô tả lần lượt từng văn bản mà không so sánh chỉ ở mức trung bình.</p>
      ${essay("Tesis modelo: Aunque Montero encierra a su conductor en el atasco de la ciudad y Ulibarrí suelta a su muchacho en la nieve abierta de Nuevo México, los dos textos muestran que el ser humano se define por su relación con el espacio: la ciudad aísla con su prisa, mientras la naturaleza enseña a soltar lo que se ama.")}`,
    cam: { target: [ST.skill, 1.6, 0], az: -6, el: 20, dist: 46 }, lit: 'thesis', look: {}, scene: 'skill',
    fig: "Bốn câu hỏi; hai văn bản, một luận đề",
  },
];

const now = s => M.cabPhase(M.U(s, 'caballo'));
export const PLATES = {
  southwest: { text: "New Mexico và Texas: quê hương của Ulibarrí và Rivera.", facts: () => [["Ulibarrí", `Tierra Amarilla, NM, sinh năm ${M.LIVES.ulibarri[0]}`], ["Rivera", `Crystal City, TX, sinh năm ${M.LIVES.rivera[0]}`]] },
  spain: { text: "Tây Ban Nha, sau khi Franco qua đời năm 1975: Madrid của Montero.", facts: () => [["Montero", `sinh ở Madrid, ${M.LIVES.montero}`]] },
  writers: { text: "Nơi các nhà văn của chương được sinh ra.", facts: () => M.PLACES.map(p => [p.name, p.who]) },
  stream: { text: "Dòng người di cư: từ Nam Texas đến các cánh đồng Trung Tây mỗi mùa xuân, trở về mỗi mùa đông.", facts: () => [['from', "Nam Texas"], ['to', "Iowa, Minnesota, Michigan"]] },
  sierra: { text: "Bối cảnh: rừng và đồng bằng bắc New Mexico, xanh vào mùa hè, tuyết dày vào mùa đông.", facts: s => [['now', now(s)]] },
  mago: { text: "Con ngựa đực trắng của huyền thoại, “Blanco como el olvido”: một lý tưởng không ai sở hữu được.", facts: s => [['now', now(s)]] },
  boy: { text: "Người kể chuyện năm mười lăm tuổi, nhớ lại khi đã trưởng thành. Trong truyện cùng tên của sách Rivera, cậu bé nguyền rủa.", facts: () => [['age', `${M.CAB.boyAge}`]] },
  trail: { text: "Rãnh trắng dài mà cuộc rượt đuổi rạch trên tuyết.", facts: () => [['season', 'winter']] },
  fence: { text: "Hàng rào dây thép gai mà con ngựa phá ra trong đêm: lông trắng và máu trên dây.", facts: () => [['color', "đỏ trên nền trắng: cromatismo"]] },
  father: { text: "Người cha: tự hào về việc bắt được ngựa, im lặng và gần gũi ở cuối truyện.", facts: () => [['gesture', "một cánh tay quàng qua vai con trai"]] },
  field: { text: "Cánh đồng: làm khoán dưới nắng của cả gia đình.", facts: s => [['now', M.tierraU(M.U(s, 'tierra')).morning > 0.5 ? "sáng hôm sau" : "cái nóng ban ngày"]] },
  sun: { text: "Mặt trời làm gục người cha rồi đến người em trai.", facts: () => [['effect', 'sunstroke']] },
  family: { text: "Người cha và người em trai, bị cái nóng làm gục; khá hơn vào sáng hôm sau.", facts: s => [['now', M.tierraU(M.U(s, 'tierra')).morning > 0.5 ? 'recovered' : 'ill']] },
  earth: { text: "Mặt đất mà cậu sợ sẽ nứt ra sau lời nguyền của mình. Nó vẫn vững.", facts: () => [['belief', "ai nguyền rủa Chúa thì đất nuốt"]] },
  street: { text: "Trung tâm thành phố đêm Giáng sinh: đám đông, đèn, tiếng ồn.", facts: () => [["cho các con", "một nơi đáng sợ"]] },
  home: { text: "Nhà: nơi doña María hầu như luôn ở, và nơi các con bà chờ.", facts: () => [["bà trở về", "không có quà"]] },
  store: { text: "Một cửa hàng đông nghẹt trong trung tâm, đầy đồ chơi.", facts: () => [["điều gì xảy ra", "bà bước ra mà không trả tiền"]] },
  crowd: { text: "Đám đông và tiếng ồn làm bà choáng ngợp.", facts: s => [['density', `${Math.round(100 * M.nbU(M.U(s, 'nochebuena')).crowd)}%`]] },
  maria: { text: "Doña María: một người mẹ nói ít tiếng Anh và hiếm khi ra ngoài, can đảm đối mặt với thành phố vì các con.", facts: () => [['themes', "marginación, las relaciones familiares"]] },
  guard: { text: "Cửa hàng chặn bà ở cửa; chồng bà đến giải thích.", facts: () => [["bị buộc tội", 'stealing']] },
  road: { text: "Một đại lộ trong thành phố vào buổi sáng ngày thường, mọi làn đường đều dừng lại.", facts: s => [['time', M.hm(M.monteroU(M.U(s, 'montero')).min)]] },
  cars: { text: "Những người lái xe khác: trong mắt chuyên mục, là đối thủ và kẻ thù.", facts: () => [['cars', `${3 * M.CARS}`]] },
  driver: { text: "Người lái xe, được gọi bằng “tú”: người đọc được đặt sau tay lái.", facts: () => [['narration', "ngôi thứ hai, độc thoại nội tâm"]] },
  light: { text: "Đèn đỏ: “¡Rojjjjo! ¡Rojo de nuevo!”", facts: s => [['now', M.monteroU(M.U(s, 'montero')).green ? 'green' : 'red']] },
  clock: { text: "Chuyên mục báo giờ đến từng phút trong khi chiếc xe hầu như không nhúc nhích.", facts: s => [['time', M.hm(M.monteroU(M.U(s, 'montero')).min)]] },
  timeline: { text: `${M.TL.from}–${M.TL.to}: những năm của các tác phẩm trong chương.`, facts: s => [['year', `${Math.floor(M.tlYear(M.U(s, 'contexts')))}`]] },
  chicano: { text: `Phong trào Chicano, ${M.SPANS[0].a}–${M.SPANS[0].b}: dân quyền, công nhân nông trại, trường học, một nền văn học của riêng mình.`, facts: () => [['works', "Ulibarrí 1964, Rivera 1971"]] },
  transicion: { text: `La Transición, ${M.SPANS[1].a}–${M.SPANS[1].b}: từ độc tài sang dân chủ.`, facts: () => [['work', "Montero 1982"]] },
  works: { text: "Các tác phẩm bắt buộc, theo năm xuất bản lần đầu.", facts: () => M.WORKS.map(w => [w.what, `${w.y}`]) },
  events: { text: "Ba mốc thời gian làm bối cảnh.", facts: () => M.EVENTS.map(e => [`${e.y}`, e.what]) },
  frqs: { text: "Bốn câu hỏi tự luận, theo tỷ trọng trong điểm thi.", facts: () => M.FRQS.map(f => [f.name, `${f.pct}% · ${f.pts} điểm`]) },
  textA: { text: "Văn bản 1, từ danh sách bắt buộc: một thủ pháp và tác động của nó lên chủ đề.", facts: () => [['needs', "một thủ pháp, bằng chứng trích dẫn"]] },
  textB: { text: "Văn bản 2, không có trong danh sách: một thủ pháp và tác động của nó lên cùng chủ đề.", facts: () => [['needs', "một thủ pháp, bằng chứng trích dẫn"]] },
  thesis: { text: "Luận đề so sánh: cả hai văn bản phát triển chủ đề như thế nào, giống và khác nhau.", facts: () => [["điểm cao nhất", "so sánh tường minh, từ 2 thủ pháp trở lên"]] },
};
