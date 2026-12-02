// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every number comes from model.js. All of this unit's required works are under copyright, so they are described in
// Atlas's own words, with at most one quoted line each: Ulibarrí's first line (checked against the College Board's copy,
// secure-media.collegeboard.org/apc/micaballomago_8393.pdf) and Montero's red light (as the 2024 AP scoring guidelines
// quote it, ap24-sg-spanish-literature.pdf, Q4). Explanations in English; quotations and terms in Spanish.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ko/js/speech.js';

const essay = t => `<p lang="es" style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const quote = (t, src) => `<blockquote lang="es" style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p>${t}</p></blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const es = t => `<i lang="es">${t}</i>`;
const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));

export const PAGES = [
  {
    kicker: "8장", title: "Escritores contemporáneos de Estados Unidos y España", sub: "국경, 땅, 그리고 교통 정체",
    body: `
      <p class="lede">이 과정의 마지막 단원은 현재에 가장 가깝다. 필수 읽기 네 편은 ${W.caballo.y}년부터 ${W.montero.y}년 사이에 쓰였고, 그중 세 편은 미국의 히스패닉 작가가, 한 편은 마드리드의 한 기자가 썼다.</p>
      <p>지도는 그들이 어디 출신인지 보여 준다. 빨강은 뉴멕시코와 텍사스다. 사빈 R. 울리바리는 ${M.LIVES.ulibarri[0]}년 뉴멕시코 북부 산악 지대의 티에라 아마리야에서, 토마스 리베라는 ${M.LIVES.rivera[0]}년 텍사스주 크리스털 시티에서 태어났다. 빨간 선은 ${es("이주 노동의 흐름")}다. 남부 텍사스의 멕시코계 미국인 농장 노동자들이 해마다 아이오와, 미네소타, 미시간의 들판으로 북상하던 길이며, 리베라가 어린 시절에 직접 걸은 길이다. 파랑은 스페인이다. ${M.LIVES.montero}년 마드리드에서 태어난 로사 몬테로는 사십 년의 독재를 뒤로하는 나라를 위해 글을 썼다.</p>
      <p>필수 읽기는 ${es(W.caballo.book)}(${W.caballo.y})에 실린 울리바리의 단편 “Mi caballo mago”, 리베라의 ${es(W.tierra.book)}(${W.tierra.y}) 중 두 장인 표제작과 “La noche buena”, 그리고 몬테로의 “Como la vida misma”(${W.montero.y})다. CED는 이 단원에 약 ${M.PERIODS[0]}–${M.PERIODS[1]} 수업 시간을 배정하는데, 첫 단원을 제외하면 가장 적다.</p>
      <p>네 작품 모두 아직 저작권이 있으므로, 이 장에서는 자기 말로 작품을 설명하고 각 작품에서 많아야 한 줄만 인용한다. 시험에서는 발췌문이 주어진다. 여러분이 할 일은 각 작품을 충분히 알아서 작가와 시기를 말하고, 주제를 설명하고, 장치를 분석하는 것이다. 모두 스페인어로 한다.</p>`,
    cam: { target: [ST.map, 0, 0.5], az: 0, el: 64, dist: 80 }, lit: 'stream', look: {}, scene: 'map',
    fig: "미국 남서부, 북쪽으로 가는 길, 그리고 마드리드",
  },
  {
    kicker: "1.C", title: "Mi caballo mago", sub: "사빈 R. 울리바리: 전설, 추격, 그리고 놓아 주기",
    body: `
      <p class="lede">“Mi caballo mago”는 ${M.CAB.boyAge}살이던 해를 회상하는 한 남자가 들려주는 이야기로, 배경은 뉴멕시코 북부의 목장 지대다. 이야기는 말 자체로 시작한다.</p>
      ${quote("Era blanco. Blanco como el olvido.", `사빈 R. 울리바리, “Mi caballo mago”, <i>Tierra Amarilla</i>(${W.caballo.y})`)}
      <p>${es('símil')}(직유) “blanco como el olvido”는 이 말을 동물이라기보다 하나의 관념, 기억에서 사라진 것처럼 하얀 무언가로 만든다. 카우보이들은 모닥불가에서 어떤 밧줄로도 붙잡을 수 없는 전설로 이 말을 이야기한다. 소년도 그들의 집착을 함께한다. 어느 여름 저녁 그는 언덕 위에서 조각상처럼 꼼짝 않는 그 말을 보지만, 말은 이내 사라진다. 겨울, 홀로 깊은 눈 속에서 그는 하루 종일 그 말을 쫓는다. 두 마리 말이 평원에 길고 하얀 고랑을 파며 달리다가, 지친 종마가 마침내 올가미에 걸려 준다. 그는 의기양양하게 말을 끌고 집으로 가고, 아버지가 그의 손을 잡아 악수한다.</p>
      <p>새벽에 가축 우리가 텅 비어 있다. 말은 철조망 울타리를 뚫고 나갔고, 철사에는 흰 털과 피가 묻어 있다. 소년은 울다가, 자신이 기쁨 때문에 울고 있다는 것을 알고 놀란다. 말은 자유로워졌고, 언제나 그랬던 이상으로 남을 것이다. 아버지가 거기서 그를 발견하고 어깨에 팔을 두른다. 그림은 이야기 전체를 한 번의 반복으로 보여 준다. 여름의 환영, 겨울 추격의 붉은 고랑, 포획, 울타리, 아버지.</p>
      <p>이 이야기에 대한 CED의 용어는 ${es('descripción')}, ${es('ambiente')}와 ${es('atmósfera')}, ${es('hipérbole')}, ${es('epíteto')}, ${es('asíndeton')}와 ${es('enumeración')}, ${es('cromatismo')}(말과 눈의 흰색 대 피의 붉은색), ${es('metáfora')}와 ${es('símil')}다. 문체는 동사 없는 짧은 문장, 이미지의 나열, 절정에서 기억을 뚫고 들어오는 현재 시제로 쓰였다. 주제는 ${es("la trayectoria y la transformación")}(소년이 놓아 줄 줄 아는 어른이 되는 과정), ${es("la naturaleza y el ambiente")}, ${es("el amor y el desprecio")}, ${es("la construcción de la realidad")}(전설과 사실)이다.</p>
      ${essay("En “Mi caballo mago”, Ulibarrí convierte la caza de un caballo en un rito de paso: el muchacho se hace hombre no cuando captura al Mago, sino cuando acepta, llorando de alegría, que el ideal debe quedar libre.")}`,
    cam: { target: [ST.caballo - 1.5, 1.4, 0], az: -8, el: 24, dist: 62 }, lit: 'mago', look: {}, scene: 'caballo',
    fig: "흰 말: 환영, 추격, 포획, 자유",
  },
  {
    kicker: "2.E", title: "…y no se lo tragó la tierra", sub: "토마스 리베라: 저주, 그리고 버텨 주는 땅",
    body: `
      <p class="lede">Tomás Rivera’s ${es(W.tierra.book)} won the Premio Quinto Sol in 1970 and was published in ${W.tierra.y}. It is not a novel in the usual sense: it is a set of short stories and brief vignettes, framed by a boy trying to recover a “lost year” of memories, that together give the voice of a whole community of Mexican American migrant farm workers in the 1940s and 1950s.</p>
      <p>The title story is its center. The boy’s family is working in the fields in the heat. His father falls ill from the sun and has to be laid in the shade and carried home; then his younger brother is struck down too. The boy, furious at a world that lets this happen to people who only work, asks why it is always them, and does what he has been taught never to do: he curses God. He has heard all his life that whoever curses God will be swallowed by the earth. He waits for the ground to open. It does not. He even kicks it. The next morning his father and brother are better, and he goes back to work feeling something new: that he can stand on the earth without fear, and question what he was told to accept.</p>
      <p>The figure follows the day: the sun crossing, the father and the brother falling in the rows, the boy’s curse thrown at the sky (the red arrow), the red ring where he fears the earth will open, the ground that holds.</p>
      <p>CED terms: ${es("la tradición oral")}, ${es('ambiente')}, ${es('hipérbole')}, ${es('verosimilitud')}, ${es('regionalismo')}, ${es('perspectiva')}. Themes: ${es("el tiempo y el espacio")}, ${es("la naturaleza y el ambiente")}, ${es("las relaciones familiares")}, ${es("la espiritualidad y la religión")}, ${es("la tradición y la ruptura")}. The title echoes the old belief (it goes back to the Book of Numbers, where the earth opens and swallows the rebels); the story turns it into an awakening. The exam asks you to relate a text to its context: here, the exploitation of migrant workers that the Chicano movement of the 1960s and 1970s was protesting.</p>
      ${essay("Cuando la tierra no se lo traga, el niño de Rivera descubre que la resignación no es una ley de la naturaleza: el cuento convierte la blasfemia en el primer paso de una conciencia nueva.")}`,
    cam: { target: [ST.tierra, 2.4, 0], az: -6, el: 24, dist: 50 }, lit: 'boy', look: {}, scene: 'tierra',
    fig: "들판, 더위, 저주",
  },
  {
    kicker: "1.D", title: "La noche buena", sub: "토마스 리베라: 도시에 홀로 남은 어머니",
    body: `
      <p class="lede">“La noche buena” is another chapter of the same book, told in the third person. It follows doña María, a migrant worker’s wife and mother, on Christmas Eve.</p>
      <p>This year she decides to buy her children Christmas presents herself. That means going downtown alone, something she almost never does: she speaks little English, she is afraid of getting lost, and the crowds and the noise frighten her. She sets out; the figure walks her (in red) from home along the street, the Christmas crowd thickening around her, to a crowded store. Overwhelmed, she walks out with toys she has not paid for. She is stopped and accused of stealing, and her husband has to come and explain her situation before she is let go. She comes home without the gifts.</p>
      <p>Rivera tells it without self-pity, and without blaming her. The point of view (the exam asks about perspective, attitude and tone) stays close to doña María’s fear: the city is shown as she feels it, a press of people and sound she cannot read. The CED’s terms here are ${es("la tradición oral")}, ${es('ambiente')} and ${es('atmósfera')}, ${es('hipérbole')}, ${es('regionalismo')}, ${es('perspectiva')} and ${es('sátira')}; its themes ${es("las sociedades en contacto")}, ${es("las divisiones socioeconómicas")}, ${es("la asimilación y la marginación")}, ${es("la tradición y la ruptura")} and ${es("las relaciones familiares")}.</p>
      <p>The CED pairs it with Carmen Lomas Garza’s painting “Tamalada” and with Lorca’s ${es("La casa de Bernarda Alba")}: two other pictures of women whose lives are bounded by the house. That kind of pairing is what the text-and-art and text-comparison questions ask for.</p>
      ${essay("En “La noche buena”, Rivera mide la distancia entre la familia migrante y la ciudad: el centro, lleno de luces y de regalos, se vuelve para doña María un espacio hostil que la margina por su lengua y por su pobreza.")}`,
    cam: { target: [ST.nochebuena, 1.4, 0], az: -4, el: 24, dist: 52 }, lit: 'maria', look: {}, scene: 'nochebuena',
    fig: "집, 인파, 가게, 다시 집으로",
  },
  {
    kicker: "1.E", title: "Como la vida misma", sub: "로사 몬테로: 도시 교통 정체 속의 아침",
    body: `
      <p class="lede">로사 몬테로는 “Como la vida misma”를 신문 칼럼(${W.montero.y})으로 썼다. 도시의 교통 정체 속에서 보낸 몇 분을, 한 운전자의 머릿속에서 바라본 글이다.</p>
      <p>이 칼럼은 운전자에게 ${es('tú')}로 말을 건다. 2인칭은 독자를 운전대 앞에 앉힌다. 시간은 분 단위로 주어진다. 아홉 시 십오 분 전, 이어 십삼 분 전, 십 분 전, 오 분 전. 그동안 차는 겨우 몇 센티미터 움직일 뿐이다. 신호등은 몇 번이고 다시 빨갛게 바뀐다.</p>
      ${quote("¡Rojjjjo! ¡Rojo de nuevo!", `로사 몬테로, “Como la vida misma”(${W.montero.y}), 2024년 AP 스페인어 문학 채점 지침에서 인용`)}
      <p>길게 늘인 글자는 신음으로 바뀐 ${es('onomatopeya')}다. 이 칼럼에 대한 CED의 용어는 ${es('onomatopeya')}, ${es('exclamaciones')}, ${es("narrador omnisciente")}이다. 2024년 College Board 채점 노트는 또한 공간은 멈춰 있는데 시간만 질주하게 만드는 동사 없는 짧은 문장, 수사 의문문, 운전자가 다른 모두에게 퍼붓는 욕설, 분노에서 자기 연민으로 오가는 의식의 흐름도 짚는다. 아이러니는 제목에 있다. 이것이 바로 삶 자체라는 것, 모두가 함께 갇혀 있으면서 각자는 혼자라는 것이다.</p>
      <p>그림은 시계를 돌린다. ${M.hm(M.TIMES[0])}에서 ${M.hm(M.TIMES.at(-1))}까지, 신호등은 대부분 빨강이고 초록은 몇 초뿐이며, 여러분의 차(빨강)가 다른 차들과 함께 조금씩 앞으로 나아간다. 주제: ${es("la dualidad del ser")}, ${es("el individuo y la comunidad")}, ${es("el tiempo y el espacio")}, ${es("el individuo en su entorno")}. CED는 이 작품을 훨씬 더 긴 교통 정체를 다룬 코르타사르의 “La autopista del sur”와 짝짓는다.</p>
      ${essay("Montero usa la segunda persona y el reloj minuto a minuto para que el lector viva el atasco desde dentro: en la ciudad moderna el tiempo corre y el espacio no se mueve, y cada conductor queda solo entre miles.")}`,
    cam: { target: [ST.montero, 1.6, 0], az: -6, el: 28, dist: 48 }, lit: 'driver', look: {}, scene: 'montero',
    fig: "마드리드, 8:45에서 8:55까지: 빨간 신호등",
  },
  {
    kicker: "2.E", title: "두 가지 맥락", sub: "치카노 운동과 프랑코 이후의 스페인",
    body: `
      <p class="lede">이 단원의 작품들은 매우 다른 두 시기에서 나왔고, 연표가 둘을 나란히 놓는다.</p>
      <p>미국에서 1960년대와 1970년대의 ${es("Movimiento chicano")}(빨강)는 농장 노동자들의 투쟁(델라노 포도 파업은 ${M.EVENTS[0].y}년에 시작되었다)과 자신들의 언어와 역사를 존중하는 학교를 요구한 학생들에게서 자라났다. 이 문학은 멕시코계 미국인의 삶을 스페인어로, 영어로, 또는 둘 다로 이야기할 권리를 주장했다. 울리바리(${W.caballo.y})는 미국의 일부가 되기 전부터 가족들이 수 세기 동안 살아온 히스패닉 뉴멕시코를, 리베라(${W.tierra.y})는 텍사스와 중서부의 이주 노동자들을 쓴다.</p>
      <p>스페인에서는 프란시스코 프랑코가 ${M.EVENTS[1].y}년 11월 20일에 사망했다. ${es("Transición")}(파랑)는 ${M.EVENTS[2].y}년의 민주 헌법과 마드리드의 언론과 문화에서의 자유의 폭발을 가져왔다. 그 새로운 언론의 기자였던 몬테로는 평범한 도시 생활(${W.montero.y})을 쓴다. 더는 검열받지 않고, 종종 아이러니하며, 도시적이다.</p>
      <p>시험의 듣기 영역에서 한 번만 재생되는 것과 같은 유형의, 치카노 문학의 시작에 대한 짧은 발표를 들어 보자. 그런 다음 답해 보자. 화자에 따르면 리베라와 울리바리의 책에는 어떤 공통점이 있는가?</p>
      ${listen(M.LECTURE, { lang: 'es-US', label: "Escucha la presentación", kind: 'lecture', plays: 1 })}
      <p>(화자의 답: 둘 다 자기 공동체의 경험이 그들 자신의 언어로 이야기될 가치가 있다고 주장한다.)</p>`,
    cam: { target: [ST.contexts, 1, 0.6], az: 0, el: 40, dist: 54 }, lit: 'chicano', look: {}, scene: 'contexts',
    fig: "두 나라, 하나의 연표",
  },
  {
    kicker: "5.B", title: "자유 응답 문제", sub: "네 가지 과제, 그리고 두 텍스트를 비교하는 법",
    body: `
      <p class="lede">시험의 자유 응답 영역은 1시간 40분 동안 ${M.FRQS.length}문항으로, 점수의 절반을 차지하며 모두 스페인어로 쓴다. 그림은 이를 비중에 따라 세워 놓는다.</p>
      <ul>${M.FRQS.map((f, i) => `<li><b>${i + 1}. ${f.name}</b>(${es(f.es)}): 약 ${f.min}분, 시험의 ${f.pct}%, 내용 ${f.pts / 2}점과 언어 ${f.pts / 2}점으로 채점(${f.pts}점).</li>`).join('')}</ul>
      <p>1번과 2번은 각각 한 문단의 단답이다. 1번은 필수 작품의 발췌문을 주고, 작가와 시기를 말한 다음 작품 전체와의 관계 속에서 주제가 어떻게 전개되는지 설명하게 한다. 2번은 필수 발췌문과 미술 작품을 짝짓는다. 3번은 필수 발췌문이 장르나 사조, 그리고 맥락을 어떻게 나타내는지 묻는다. 4번은 이 단원의 작품이 자주 나오는 문제로, 필수 텍스트를 목록에 없는 텍스트와 짝짓는다. 두 텍스트가 주제를 어떻게 전개하는지 비교하며 각각에서 문학적 장치를 최소한 하나씩 분석한다.</p>
      <p>4번에서는 그림이 보여 주는 대로 글을 구성한다. 텍스트 1(빨강)과 텍스트 2(파랑)가 각각 장치와 그 효과를 내놓고, 둘 다 둘을 비교하는 하나의 주제문으로 모인다. 최고 내용 점수는 명시적인 비교, 두 텍스트 모두에서의 적절한 근거, 장치 최소 두 개, 명확한 구성을 요구한다. 비교 없이 각 텍스트를 차례로 서술하기만 하면 중간 점수에 머문다.</p>
      ${essay("Tesis modelo: Aunque Montero encierra a su conductor en el atasco de la ciudad y Ulibarrí suelta a su muchacho en la nieve abierta de Nuevo México, los dos textos muestran que el ser humano se define por su relación con el espacio: la ciudad aísla con su prisa, mientras la naturaleza enseña a soltar lo que se ama.")}`,
    cam: { target: [ST.skill, 1.6, 0], az: -6, el: 20, dist: 46 }, lit: 'thesis', look: {}, scene: 'skill',
    fig: "네 문제, 두 텍스트, 하나의 주제문",
  },
];

const now = s => M.cabPhase(M.U(s, 'caballo'));
export const PLATES = {
  southwest: { text: "뉴멕시코와 텍사스: 울리바리와 리베라의 고향.", facts: () => [["Ulibarrí", `뉴멕시코주 티에라 아마리야, ${M.LIVES.ulibarri[0]}년생`], ["Rivera", `텍사스주 크리스털 시티, ${M.LIVES.rivera[0]}년생`]] },
  spain: { text: "1975년 프랑코 사망 이후의 스페인: 몬테로의 마드리드.", facts: () => [["Montero", `마드리드 출생, ${M.LIVES.montero}`]] },
  writers: { text: "이 단원의 작가들이 태어난 곳.", facts: () => M.PLACES.map(p => [p.name, p.who]) },
  stream: { text: "이주 노동의 흐름: 해마다 봄이면 남부 텍사스에서 중서부의 들판으로 갔다가 겨울이면 돌아온다.", facts: () => [['from', "남부 텍사스"], ['to', "아이오와, 미네소타, 미시간"]] },
  sierra: { text: "배경: 뉴멕시코 북부의 숲과 평원, 여름에는 푸르고 겨울에는 깊은 눈에 덮인다.", facts: s => [['now', now(s)]] },
  mago: { text: "전설 속의 흰 종마, “Blanco como el olvido”: 누구도 가질 수 없는 이상.", facts: s => [['now', now(s)]] },
  boy: { text: "열다섯 살 때를 어른이 되어 회상하는 서술자. 리베라의 책 표제작에서는 저주를 퍼붓는 소년.", facts: () => [['age', `${M.CAB.boyAge}`]] },
  trail: { text: "추격이 눈 위에 새기는 길고 하얀 고랑.", facts: () => [['season', 'winter']] },
  fence: { text: "말이 밤에 뚫고 나간 철조망 울타리: 철사에 묻은 흰 털과 피.", facts: () => [['color', "흰색 위의 빨강: cromatismo"]] },
  father: { text: "아버지: 붙잡은 것이 자랑스럽고, 마지막에는 말없이 곁에 있다.", facts: () => [['gesture', "아들의 어깨를 감싼 팔"]] },
  field: { text: "들판: 온 가족이 햇볕 아래서 하는 삯일.", facts: s => [['now', M.tierraU(M.U(s, 'tierra')).morning > 0.5 ? "다음 날 아침" : "낮의 더위"]] },
  sun: { text: "아버지를, 이어 어린 동생을 쓰러뜨리는 해.", facts: () => [['effect', 'sunstroke']] },
  family: { text: "더위에 쓰러진 아버지와 어린 동생, 다음 날 아침에는 나아진다.", facts: s => [['now', M.tierraU(M.U(s, 'tierra')).morning > 0.5 ? 'recovered' : 'ill']] },
  earth: { text: "저주 뒤에 갈라질까 두려운 땅. 땅은 버틴다.", facts: () => [['belief', "하느님을 저주하는 사람은 땅이 삼킨다"]] },
  street: { text: "크리스마스 이브의 시내: 인파, 불빛, 소음.", facts: () => [["그녀를 위한", "무서운 곳"]] },
  home: { text: "집: 도냐 마리아가 거의 늘 머무는 곳, 아이들이 기다리는 곳.", facts: () => [["그녀가 돌아온다", "선물 없이"]] },
  store: { text: "장난감이 가득한 붐비는 시내 가게.", facts: () => [["일어나는 일", "그녀는 값을 치르지 않고 걸어 나온다"]] },
  crowd: { text: "그녀를 압도하는 인파와 소음.", facts: s => [['density', `${Math.round(100 * M.nbU(M.U(s, 'nochebuena')).crowd)}%`]] },
  maria: { text: "도냐 마리아: 영어를 거의 못 하고 좀처럼 외출하지 않는 어머니, 아이들을 위해 도시와 맞서다.", facts: () => [['themes', "marginación, las relaciones familiares"]] },
  guard: { text: "가게는 문간에서 그녀를 막고, 남편이 와서 사정을 설명한다.", facts: () => [["~로 추궁받는", 'stealing']] },
  road: { text: "평일 아침의 도시 대로, 모든 차선이 멈췄다.", facts: s => [['time', M.hm(M.monteroU(M.U(s, 'montero')).min)]] },
  cars: { text: "다른 운전자들: 칼럼의 눈에는 경쟁자이자 적.", facts: () => [['cars', `${3 * M.CARS}`]] },
  driver: { text: "“tú”로 불리는 운전자: 독자가 운전대 앞에 앉혀진다.", facts: () => [['narration', "2인칭, 내적 독백"]] },
  light: { text: "빨간 신호등: “¡Rojjjjo! ¡Rojo de nuevo!”", facts: s => [['now', M.monteroU(M.U(s, 'montero')).green ? 'green' : 'red']] },
  clock: { text: "차는 거의 움직이지 않는데 칼럼은 시간을 분 단위로 알려 준다.", facts: s => [['time', M.hm(M.monteroU(M.U(s, 'montero')).min)]] },
  timeline: { text: `${M.TL.from}–${M.TL.to}: 이 단원의 작품들이 나온 해.`, facts: s => [['year', `${Math.floor(M.tlYear(M.U(s, 'contexts')))}`]] },
  chicano: { text: `치카노 운동, ${M.SPANS[0].a}–${M.SPANS[0].b}: 민권, 농장 노동자, 학교, 그들만의 문학.`, facts: () => [['works', "울리바리 1964, 리베라 1971"]] },
  transicion: { text: `La Transición, ${M.SPANS[1].a}–${M.SPANS[1].b}: 독재에서 민주주의로.`, facts: () => [['work', "몬테로 1982"]] },
  works: { text: "필수 작품을 첫 출간 연도순으로.", facts: () => M.WORKS.map(w => [w.what, `${w.y}`]) },
  events: { text: "맥락을 위한 세 개의 연도.", facts: () => M.EVENTS.map(e => [`${e.y}`, e.what]) },
  frqs: { text: "시험 점수에서 차지하는 비중별 네 개의 자유 응답 문제.", facts: () => M.FRQS.map(f => [f.name, `${f.pct}% · ${f.pts}점`]) },
  textA: { text: "필수 목록의 텍스트 1: 장치 하나와 그것이 주제에 미치는 효과.", facts: () => [['needs', "장치, 인용한 근거"]] },
  textB: { text: "목록에 없는 텍스트 2: 장치 하나와 그것이 같은 주제에 미치는 효과.", facts: () => [['needs', "장치, 인용한 근거"]] },
  thesis: { text: "주제문은 비교한다: 두 텍스트가 주제를 어떻게 전개하는지, 비슷한 점과 다른 점.", facts: () => [["최고 점수", "명시적인 비교, 장치 2개 이상"]] },
};
