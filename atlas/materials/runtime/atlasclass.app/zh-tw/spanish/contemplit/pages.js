// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every number comes from model.js. All of this unit's required works are under copyright, so they are described in
// Atlas's own words, with at most one quoted line each: Ulibarrí's first line (checked against the College Board's copy,
// secure-media.collegeboard.org/apc/micaballomago_8393.pdf) and Montero's red light (as the 2024 AP scoring guidelines
// quote it, ap24-sg-spanish-literature.pdf, Q4). Explanations in English; quotations and terms in Spanish.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

const essay = t => `<p lang="es" style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const quote = (t, src) => `<blockquote lang="es" style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p>${t}</p></blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const es = t => `<i lang="es">${t}</i>`;
const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));

export const PAGES = [
  {
    kicker: "第 8 章", title: "Escritores contemporáneos de Estados Unidos y España", sub: "邊界、大地，與塞車",
    body: `
      <p class="lede">本課程的最後一個單元最接近現在。它的四篇必讀作品寫於 ${W.caballo.y} 年至 ${W.montero.y} 年之間，其中三篇出自美國的西語裔作家，一篇出自馬德里的一位記者。</p>
      <p>地圖顯示了他們的來處。紅色是新墨西哥州與德州：薩賓·R·烏利巴里（Sabine R. Ulibarrí）${M.LIVES.ulibarri[0]} 年生於新墨西哥州北部山區的蒂埃拉阿馬里亞；托馬斯·里維拉（Tomás Rivera）${M.LIVES.rivera[0]} 年生於德州的水晶城。紅線是 ${es("移工路線")}：墨西哥裔美國農工每年從南德州向北走向愛荷華、明尼蘇達和密西根農田的那條路，也是里維拉自己童年走過的路。藍色是西班牙，蘿莎·蒙特羅（Rosa Montero）${M.LIVES.montero} 年生於馬德里，她為一個正要擺脫四十年獨裁的國家寫作。</p>
      <p>必讀作品是：烏利巴里的短篇小說“Mi caballo mago”，收於 ${es(W.caballo.book)}（${W.caballo.y}）；里維拉 ${es(W.tierra.book)}（${W.tierra.y}）中的兩章：同名的那一篇和“La noche buena”；以及蒙特羅的“Como la vida misma”（${W.montero.y}）。CED 為這個單元安排約 ${M.PERIODS[0]}–${M.PERIODS[1]} 堂課，是除了第一個單元之外最少的。</p>
      <p>這四部作品都仍受著作權保護，所以本章用自己的話來描述，每部最多只引用一行。考試會給你節選；你的任務是對每部作品熟悉到足以說出它的作者與時期、解釋它的主題，並分析它的手法，而且要用西班牙文。</p>`,
    cam: { target: [ST.map, 0, 0.5], az: 0, el: 64, dist: 80 }, lit: 'stream', look: {}, scene: 'map',
    fig: "美國西南部、向北的路，與馬德里",
  },
  {
    kicker: "1.C", title: "Mi caballo mago", sub: "薩賓·R·烏利巴里：一則傳說、一場追逐，以及放手",
    body: `
      <p class="lede">“Mi caballo mago”由一個男人回憶他 ${M.CAB.boyAge} 歲那一年，地點在新墨西哥州北部的牧場地區。故事一開頭就寫那匹馬本身：</p>
      ${quote("Era blanco. Blanco como el olvido.", `薩賓·R·烏利巴里，“Mi caballo mago”，<i>Tierra Amarilla</i>（${W.caballo.y}）`)}
      <p>${es('símil')}（明喻）“blanco como el olvido”讓這匹馬與其說是一隻動物，不如說是一個觀念，白得像從記憶中消失的東西。牛仔們圍著營火談論牠，說牠是一則傳說，沒有任何繩子套得住。男孩和他們一樣著迷。一個夏天的傍晚，他在一處高坡上看見那匹馬，靜止得像一尊雕像，然後牠就不見了。到了冬天，他獨自在深雪中追了牠一整天，兩匹馬在平原上劃出一道長長的白色壕溝，直到疲憊的種馬任由自己被套住。他得意地把牠牽回家，父親和他握手。</p>
      <p>黎明時，畜欄是空的。那匹馬撞破帶刺鐵絲網圍籬逃走了；鐵絲上留著白毛和血。男孩哭了，卻驚訝地發現自己是喜極而泣：馬自由了，並將永遠是牠一直以來的那個理想。父親在那裡找到他，把一隻手臂搭在他的肩上。圖形用一次循環播完整個故事：夏日的異象、冬天追逐時紅色的壕溝、捕獲、圍籬、父親。</p>
      <p>CED 為這篇故事列出的術語是 ${es('descripción')}、${es('ambiente')} 和 ${es('atmósfera')}、${es('hipérbole')}、${es('epíteto')}、${es('asíndeton')} 和 ${es('enumeración')}、${es('cromatismo')}（馬與雪的白，對照血的紅）、${es('metáfora')} 和 ${es('símil')}。它的文體是以簡短、沒有動詞的句子寫成，是意象的羅列，現在式在高潮處闖進回憶。它的主題：${es("la trayectoria y la transformación")}（一個男孩長成男人，學會放手）、${es("la naturaleza y el ambiente")}、${es("el amor y el desprecio")}、${es("la construcción de la realidad")}（傳說與事實）。</p>
      ${essay("En “Mi caballo mago”, Ulibarrí convierte la caza de un caballo en un rito de paso: el muchacho se hace hombre no cuando captura al Mago, sino cuando acepta, llorando de alegría, que el ideal debe quedar libre.")}`,
    cam: { target: [ST.caballo - 1.5, 1.4, 0], az: -8, el: 24, dist: 62 }, lit: 'mago', look: {}, scene: 'caballo',
    fig: "白馬：異象、追逐、捕獲、自由",
  },
  {
    kicker: "2.E", title: "…y no se lo tragó la tierra", sub: "托馬斯·里維拉：那句咒罵，與撐住的大地",
    body: `
      <p class="lede">Tomás Rivera’s ${es(W.tierra.book)} won the Premio Quinto Sol in 1970 and was published in ${W.tierra.y}. It is not a novel in the usual sense: it is a set of short stories and brief vignettes, framed by a boy trying to recover a “lost year” of memories, that together give the voice of a whole community of Mexican American migrant farm workers in the 1940s and 1950s.</p>
      <p>The title story is its center. The boy’s family is working in the fields in the heat. His father falls ill from the sun and has to be laid in the shade and carried home; then his younger brother is struck down too. The boy, furious at a world that lets this happen to people who only work, asks why it is always them, and does what he has been taught never to do: he curses God. He has heard all his life that whoever curses God will be swallowed by the earth. He waits for the ground to open. It does not. He even kicks it. The next morning his father and brother are better, and he goes back to work feeling something new: that he can stand on the earth without fear, and question what he was told to accept.</p>
      <p>The figure follows the day: the sun crossing, the father and the brother falling in the rows, the boy’s curse thrown at the sky (the red arrow), the red ring where he fears the earth will open, the ground that holds.</p>
      <p>CED terms: ${es("la tradición oral")}, ${es('ambiente')}, ${es('hipérbole')}, ${es('verosimilitud')}, ${es('regionalismo')}, ${es('perspectiva')}. Themes: ${es("el tiempo y el espacio")}, ${es("la naturaleza y el ambiente")}, ${es("las relaciones familiares")}, ${es("la espiritualidad y la religión")}, ${es("la tradición y la ruptura")}. The title echoes the old belief (it goes back to the Book of Numbers, where the earth opens and swallows the rebels); the story turns it into an awakening. The exam asks you to relate a text to its context: here, the exploitation of migrant workers that the Chicano movement of the 1960s and 1970s was protesting.</p>
      ${essay("Cuando la tierra no se lo traga, el niño de Rivera descubre que la resignación no es una ley de la naturaleza: el cuento convierte la blasfemia en el primer paso de una conciencia nueva.")}`,
    cam: { target: [ST.tierra, 2.4, 0], az: -6, el: 24, dist: 50 }, lit: 'boy', look: {}, scene: 'tierra',
    fig: "田野、酷熱，與那句咒罵",
  },
  {
    kicker: "1.D", title: "La noche buena", sub: "托馬斯·里維拉：一位獨自在城裡的母親",
    body: `
      <p class="lede">“La noche buena” is another chapter of the same book, told in the third person. It follows doña María, a migrant worker’s wife and mother, on Christmas Eve.</p>
      <p>This year she decides to buy her children Christmas presents herself. That means going downtown alone, something she almost never does: she speaks little English, she is afraid of getting lost, and the crowds and the noise frighten her. She sets out; the figure walks her (in red) from home along the street, the Christmas crowd thickening around her, to a crowded store. Overwhelmed, she walks out with toys she has not paid for. She is stopped and accused of stealing, and her husband has to come and explain her situation before she is let go. She comes home without the gifts.</p>
      <p>Rivera tells it without self-pity, and without blaming her. The point of view (the exam asks about perspective, attitude and tone) stays close to doña María’s fear: the city is shown as she feels it, a press of people and sound she cannot read. The CED’s terms here are ${es("la tradición oral")}, ${es('ambiente')} and ${es('atmósfera')}, ${es('hipérbole')}, ${es('regionalismo')}, ${es('perspectiva')} and ${es('sátira')}; its themes ${es("las sociedades en contacto")}, ${es("las divisiones socioeconómicas")}, ${es("la asimilación y la marginación")}, ${es("la tradición y la ruptura")} and ${es("las relaciones familiares")}.</p>
      <p>The CED pairs it with Carmen Lomas Garza’s painting “Tamalada” and with Lorca’s ${es("La casa de Bernarda Alba")}: two other pictures of women whose lives are bounded by the house. That kind of pairing is what the text-and-art and text-comparison questions ask for.</p>
      ${essay("En “La noche buena”, Rivera mide la distancia entre la familia migrante y la ciudad: el centro, lleno de luces y de regalos, se vuelve para doña María un espacio hostil que la margina por su lengua y por su pobreza.")}`,
    cam: { target: [ST.nochebuena, 1.4, 0], az: -4, el: 24, dist: 52 }, lit: 'maria', look: {}, scene: 'nochebuena',
    fig: "家、人潮、商店，再回到家",
  },
  {
    kicker: "1.E", title: "Como la vida misma", sub: "蘿莎·蒙特羅：城市塞車中的一個早晨",
    body: `
      <p class="lede">蘿莎·蒙特羅把“Como la vida misma”寫成一篇報紙專欄（${W.montero.y}）。它寫的是城市塞車中的幾分鐘，從一位駕駛人的腦袋裡看出去。</p>
      <p>這篇專欄以 ${es('tú')} 對它的駕駛人說話：第二人稱把讀者放到了方向盤後面。時間精確到分鐘，九點差一刻，然後九點差十三分，差十分，差五分，而車子只挪動了幾公分。燈一次又一次地轉紅：</p>
      ${quote("¡Rojjjjo! ¡Rojo de nuevo!", `蘿莎·蒙特羅，“Como la vida misma”（${W.montero.y}），引自 2024 年 AP 西班牙語文學評分指引`)}
      <p>被拉長的字母是變成呻吟的 ${es('onomatopeya')}。CED 為這篇專欄列出的術語是 ${es('onomatopeya')}、${es('exclamaciones')} 和 ${es("narrador omnisciente")}；大學理事會（College Board）2024 年的評分說明還指出：簡短、沒有動詞的句子讓時間飛逝而空間停滯不動，還有反問句、駕駛人朝所有人丟出的咒罵，以及從暴怒擺盪到自憐的意識流。反諷就在標題：它說，這就是生活本身，所有人被困在一起，而每個人又是孤獨的。</p>
      <p>圖形讓時鐘走動：${M.hm(M.TIMES[0])} 到 ${M.hm(M.TIMES.at(-1))}，大部分時間是紅燈，只有幾秒的綠燈，而你的車（紅色）和所有其他車一起一點一點向前挪。主題：${es("la dualidad del ser")}、${es("el individuo y la comunidad")}、${es("el tiempo y el espacio")}、${es("el individuo en su entorno")}。CED 把它與科塔薩爾的“La autopista del sur”配成一組，那是一場長得多的塞車。</p>
      ${essay("Montero usa la segunda persona y el reloj minuto a minuto para que el lector viva el atasco desde dentro: en la ciudad moderna el tiempo corre y el espacio no se mueve, y cada conductor queda solo entre miles.")}`,
    cam: { target: [ST.montero, 1.6, 0], az: -6, el: 28, dist: 48 }, lit: 'driver', look: {}, scene: 'montero',
    fig: "馬德里，8:45 到 8:55：紅燈",
  },
  {
    kicker: "2.E", title: "兩種背景", sub: "奇卡諾運動與佛朗哥之後的西班牙",
    body: `
      <p class="lede">本單元的作品來自兩個截然不同的時刻，時間軸把它們並排擺在一起。</p>
      <p>在美國，1960 與 1970 年代的 ${es("Movimiento chicano")}（紅色）從農工的奮鬥中成長起來（德拉諾葡萄罷工始於 ${M.EVENTS[0].y} 年），也來自學生要求學校尊重他們的語言與歷史。它的文學主張有權用西班牙文、英文或兩者並用來講述墨西哥裔美國人的生活。烏利巴里（${W.caballo.y}）寫的是西語裔的新墨西哥，那裡的家族在它成為美國的一部分之前已經生活了數個世紀；里維拉（${W.tierra.y}）寫的是德州與中西部的移工。</p>
      <p>在西班牙，佛朗西斯科·佛朗哥於 ${M.EVENTS[1].y} 年 11 月 20 日去世。${es("Transición")}（藍色）帶來了 ${M.EVENTS[2].y} 年的民主憲法，以及馬德里新聞界與文化界的一場自由大爆發。蒙特羅是那個新聞界的一位記者，寫的是平凡的城市生活（${W.montero.y}）：不再受審查，常帶反諷，而且是都會的。</p>
      <p>聽一段關於奇卡諾文學起源的簡短報告，就像考試的聽力部分只播放一次的那種。然後回答：根據講者，里維拉與烏利巴里的書有什麼共同點？</p>
      ${listen(M.LECTURE, { lang: 'es-US', label: "Escucha la presentación", kind: 'lecture', plays: 1 })}
      <p>（講者的答案：兩者都堅持，他們社群的經驗值得用自己的語言被講述。）</p>`,
    cam: { target: [ST.contexts, 1, 0.6], az: 0, el: 40, dist: 54 }, lit: 'chicano', look: {}, scene: 'contexts',
    fig: "兩個國家，一條時間軸",
  },
  {
    kicker: "5.B", title: "申論題", sub: "四項任務，以及如何比較兩篇文本",
    body: `
      <p class="lede">考試的申論部分是 ${M.FRQS.length} 道題，1 小時 40 分鐘，占總分的一半，全部用西班牙文寫。圖形依比重把它們立起來。</p>
      <ul>${M.FRQS.map((f, i) => `<li><b>${i + 1}. ${f.name}</b>（${es(f.es)}）：約 ${f.min} 分鐘，占考試的 ${f.pct}%，內容 ${f.pts / 2} 分、語言 ${f.pts / 2} 分計分（共 ${f.pts} 分）。</li>`).join('')}</ul>
      <p>第 1 題和第 2 題是簡答，各一段。第 1 題給你必讀作品的一段節選：說出作者和時期，然後解釋其中的主題如何與整部作品相關地發展。第 2 題把一段必讀節選與一件藝術作品配成一組。第 3 題問一段必讀節選如何代表一個文類或運動及其背景。第 4 題是本單元的作品經常出現的一題，把一篇必讀文本與一篇不在書單上的文本配成一組：你要比較兩者如何發展一個主題，並在每篇中至少分析一項文學手法。</p>
      <p>第 4 題的文章，要像圖形那樣組織：文本 1（紅色）和文本 2（藍色）各帶來一項手法及其效果，兩者共同餵養一個比較它們的論點。最高的內容分數要求明確的比較、來自兩篇文本的相關證據、至少兩項手法，以及清楚的組織；若只是依序描述每一篇文本而不加比較，就停在中間分數。</p>
      ${essay("Tesis modelo: Aunque Montero encierra a su conductor en el atasco de la ciudad y Ulibarrí suelta a su muchacho en la nieve abierta de Nuevo México, los dos textos muestran que el ser humano se define por su relación con el espacio: la ciudad aísla con su prisa, mientras la naturaleza enseña a soltar lo que se ama.")}`,
    cam: { target: [ST.skill, 1.6, 0], az: -6, el: 20, dist: 46 }, lit: 'thesis', look: {}, scene: 'skill',
    fig: "四道題；兩篇文本，一個論點",
  },
];

const now = s => M.cabPhase(M.U(s, 'caballo'));
export const PLATES = {
  southwest: { text: "新墨西哥州與德州：烏利巴里與里維拉的家鄉。", facts: () => [["Ulibarrí", `蒂埃拉阿馬里亞，新墨西哥州，生於 ${M.LIVES.ulibarri[0]}`], ["Rivera", `水晶城，德州，生於 ${M.LIVES.rivera[0]}`]] },
  spain: { text: "西班牙，佛朗哥 1975 年去世之後：蒙特羅的馬德里。", facts: () => [["Montero", `生於馬德里，${M.LIVES.montero}`]] },
  writers: { text: "本單元作家的出生地。", facts: () => M.PLACES.map(p => [p.name, p.who]) },
  stream: { text: "移工路線：每年春天從南德州前往中西部的農田，每年冬天再回來。", facts: () => [['from', "南德州"], ['to', "愛荷華、明尼蘇達、密西根"]] },
  sierra: { text: "場景：新墨西哥州北部的樹林與平原，夏天翠綠，冬天積雪深厚。", facts: s => [['now', now(s)]] },
  mago: { text: "傳說中的白色種馬，“Blanco como el olvido”：一個沒有人能擁有的理想。", facts: s => [['now', now(s)]] },
  boy: { text: "15 歲的敘事者，以成年人的身分回憶。在里維拉那本書的同名故事中，是那個咒罵的男孩。", facts: () => [['age', `${M.CAB.boyAge}`]] },
  trail: { text: "追逐在雪地上劃出的那道長長的白色壕溝。", facts: () => [['season', 'winter']] },
  fence: { text: "那匹馬在夜裡撞破的帶刺鐵絲網圍籬：鐵絲上有白毛與血。", facts: () => [['color', "白底上的紅：cromatismo"]] },
  father: { text: "父親：為捕獲而自豪，到最後沉默而貼近。", facts: () => [['gesture', "一隻手臂搭在兒子的肩上"]] },
  field: { text: "田野：全家人在太陽下做計件工。", facts: s => [['now', M.tierraU(M.U(s, 'tierra')).morning > 0.5 ? "第二天早上" : "一天中最熱的時候"]] },
  sun: { text: "先擊倒父親，再擊倒弟弟的太陽。", facts: () => [['effect', 'sunstroke']] },
  family: { text: "父親和弟弟被酷熱擊倒；第二天早上好轉了。", facts: s => [['now', M.tierraU(M.U(s, 'tierra')).morning > 0.5 ? 'recovered' : 'ill']] },
  earth: { text: "他在咒罵之後害怕會裂開的大地。它撐住了。", facts: () => [['belief', "咒罵上帝的人，會被大地吞掉"]] },
  street: { text: "聖誕夜的市區：人潮、燈光、噪音。", facts: () => [["對她而言", "一個令人害怕的地方"]] },
  home: { text: "家：瑪麗亞太太幾乎總是待著的地方，也是她的孩子們等待的地方。", facts: () => [["她回來了", "沒有帶回禮物"]] },
  store: { text: "一家擠滿人的市區商店，滿是玩具。", facts: () => [["發生了什麼", "她沒付錢就走了出去"]] },
  crowd: { text: "讓她不知所措的人潮與噪音。", facts: s => [['density', `${Math.round(100 * M.nbU(M.U(s, 'nochebuena')).crowd)}%`]] },
  maria: { text: "瑪麗亞太太：一位只會一點英文、很少出門的母親，為了孩子們而勇闖城市。", facts: () => [['themes', "marginación, las relaciones familiares"]] },
  guard: { text: "商店在門口攔下她；她的丈夫趕來說明。", facts: () => [["被指控", 'stealing']] },
  road: { text: "一條平日早晨的城市大道，每個車道都停住了。", facts: s => [['time', M.hm(M.monteroU(M.U(s, 'montero')).min)]] },
  cars: { text: "其他駕駛人：在專欄眼中，是對手與敵人。", facts: () => [['cars', `${3 * M.CARS}`]] },
  driver: { text: "駕駛人，被稱作“tú”：讀者被放到了方向盤後面。", facts: () => [['narration', "第二人稱，內心獨白"]] },
  light: { text: "紅燈：“¡Rojjjjo! ¡Rojo de nuevo!”", facts: s => [['now', M.monteroU(M.U(s, 'montero')).green ? 'green' : 'red']] },
  clock: { text: "專欄把時間精確報到分鐘，而車子幾乎沒有移動。", facts: s => [['time', M.hm(M.monteroU(M.U(s, 'montero')).min)]] },
  timeline: { text: `${M.TL.from}–${M.TL.to}：本單元作品的年份。`, facts: s => [['year', `${Math.floor(M.tlYear(M.U(s, 'contexts')))}`]] },
  chicano: { text: `奇卡諾運動，${M.SPANS[0].a}–${M.SPANS[0].b}：民權、農工、學校，以及自己的一套文學。`, facts: () => [['works', "烏利巴里 1964，里維拉 1971"]] },
  transicion: { text: `La Transición，${M.SPANS[1].a}–${M.SPANS[1].b}：從獨裁走向民主。`, facts: () => [['work', "蒙特羅 1982"]] },
  works: { text: "必讀作品，依首次出版的年份排列。", facts: () => M.WORKS.map(w => [w.what, `${w.y}`]) },
  events: { text: "三個作為背景的年份。", facts: () => M.EVENTS.map(e => [`${e.y}`, e.what]) },
  frqs: { text: "四道申論題，依占考試分數的比例。", facts: () => M.FRQS.map(f => [f.name, `${f.pct}% · ${f.pts} 分`]) },
  textA: { text: "文本 1，來自必讀書單：一項手法，以及它對主題的效果。", facts: () => [['needs', "一項手法，引用的證據"]] },
  textB: { text: "文本 2，不在書單上：一項手法，以及它對同一主題的效果。", facts: () => [['needs', "一項手法，引用的證據"]] },
  thesis: { text: "論點要做比較：兩篇文本如何發展這個主題，相同之處與不同之處。", facts: () => [["最高分", "明確的比較，2 項以上的手法"]] },
};
