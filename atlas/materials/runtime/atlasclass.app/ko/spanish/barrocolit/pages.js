// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and line comes from model.js. Every quotation is public domain, copied from the source
// named beside it: Don Quijote from Project Gutenberg's text (https://www.gutenberg.org/ebooks/2000), the poems and
// El burlador from es.wikisource.org (El_burlador_de_Sevilla/Acto_II and Acto_III).
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ko/js/speech.js';

// a prose passage (paragraphs) or a poem (lines; '' starts a new stanza), with its source line
const prose = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p>${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
// a sonnet's fourteen lines with its stanza breaks (4 + 4 + 3 + 3)
const sonnet = ls => [...ls.slice(0, 4), '', ...ls.slice(4, 8), '', ...ls.slice(8, 11), '', ...ls.slice(11)];
// a model sentence for an essay (in Spanish, as the exam is written)
const essay = t => `<p style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const term = (es, en) => `<i>${es}</i> (${en})`;
const W = M.WORKS, yr = who => W.find(w => w.who === who).y;

export const PAGES = [
  {
    kicker: "3장", title: "El siglo XVII", sub: "바로크: 환멸, 재치, 그리고 돈 키호테",
    body: `
      <p class="lede">1600년대에 스페인은 여전히 세계에서 가장 큰 제국을 다스렸지만 그 장악력을 잃어 가고 있음을 알았습니다. 작가들은 그 인식을 ${term('desengaño', "환멸, 눈이 뜨이는 순간")}의 예술로 바꾸었습니다: 아름다움은 쇠하고, 영광은 무너지며, 세계는 죽음을 감추는 무대 장치입니다.</p>
      <p>그림은 그 세기가 글을 쓴 제국을 보여 줍니다. 궁정은 마드리드에 있었고, 세비야는 인디아스의 항구로 함대가 베라크루스로 떠났다가 은을 싣고 돌아왔으며, 멕시코시티는 누에바에스파냐의 수도로 소르 후아나 이네스 데 라 크루스가 수녀원에서 글을 썼습니다. 돈이 흘러들었고 패배도 그랬습니다: ${M.DESENGANO_YEARS[0]}년의 무적함대, ${M.DESENGANO_YEARS[1]}년의 포르투갈과 카탈루냐의 반란, ${M.DESENGANO_YEARS[2]}년의 로크루아.</p>
      <p>이것이 ${term("Barroco", "바로크")}이며, 두 가지 양식이 있습니다. 공고라의 ${term("Culteranismo", 'cultism')}는 라틴어풍 단어, ${term('hipérbaton', "어순 도치")}, 눈부신 이미지를 쌓아 올립니다. 케베도의 ${term("Conceptismo", 'conceptism')}는 말장난과 역설에 생각을 눌러 담습니다. 둘 다 2단원의 르네상스 형식(소네트, ${term("carpe diem", "오늘을 즐겨라")})을 극단으로 밀고 가며, 둘 다 같은 교훈으로 끝납니다.</p>
      <p>이 단원의 필수 작품 다섯 편, 나온 순서대로: 공고라의 Soneto CLXVI(${yr("Góngora")}); <i>Don Quijote</i>(1부 ${M.QUIJOTE.part1}, 2부 ${M.QUIJOTE.part2}); 케베도의 Salmo XVII(${yr("Quevedo")}년에 쓰고 ${M.QUEVEDO_PRINTED}년에 인쇄); 티르소 데 몰리나의 <i>El burlador de Sevilla</i>(${yr("Tirso de Molina")}년 인쇄); 소르 후아나의 redondillas “Hombres necios que acusáis”(${yr('Sor Juana')}년 인쇄).</p>
      <p>시험에서 이것은 8개 단원 중 가장 큰 단원이며 시대로 가장 자주 묻는 단원입니다. 텍스트 설명(1번 문제)에서는 발췌문의 저자와 시대를 듣지 않고도 말해야 합니다: 이 작품들은 “el Barroco” 또는 “el Siglo de Oro”이며, ${term('desengaño', 'disillusion')}와 겉모습과 현실의 놀이가 증거입니다.</p>`,
    cam: { target: [ST.map, 0, -1.6], az: 0, el: 50, dist: 62 }, lit: 'spain', look: {}, scene: 'map',
    fig: "하나의 제국, 그리고 그 세기",
  },
  {
    kicker: "2.C", title: "가르실라소에서 공고라로", sub: "같은 carpe diem, 반세기 더 어두워진",
    body: `
      <p class="lede">공고라의 Soneto CLXVI은 2단원의 가르실라소의 Soneto XXIII을 다시 씁니다. 구상은 같지만 결말은 다릅니다. 둘을 나란히 읽는 것이 르네상스에서 바로크로 무엇이 바뀌는지 가장 빨리 보는 방법입니다.</p>
      ${poem(sonnet(M.GARCILASO), "가르실라소 데 라 베가, Soneto XXIII(1536년 이전, 1543년 인쇄)")}
      ${poem(sonnet(M.GONGORA), `루이스 데 공고라, Soneto CLXVI(${yr("Góngora")})`)}
      <p>둘 다 ${term('sonetos', 'sonnets')}입니다: 14개의 ${term('endecasílabos', "11음절 시행")}가 2개의 ${term('cuartetos', 'quatrains')}와 2개의 ${term('tercetos', 'tercets')}를 이루고, 4행연은 ABBA ABBA로 압운합니다(${term("rima consonante", "완전 운")}). 둘 다 4행연을 르네상스 초상의 색, 곧 장미와 백합, 금빛 머리카락, 흰 목으로 젊은 여인의 아름다움에 씁니다. 둘 다 9행에서 명령으로 전환합니다: 가르실라소의 “coged … el dulce fruto”, 공고라의 “goza”. 이것이 ${term("carpe diem", "오늘을 즐겨라")}입니다.</p>
      <p>이제 결말입니다. 가르실라소의 시간은 계절입니다: 눈이 “la hermosa cumbre”를 덮고 장미는 시들겠지만, “por no hacer mudanza en su costumbre”: 변화는 자연의 습관이며 봄은 돌아옵니다. 공고라의 시간은 무덤에서 끝납니다. 여인과 그녀의 모든 보물은 은빛 머리카락과 꺾인 제비꽃으로만 아니라 “en tierra, en humo, en polvo, en sombra, en nada”로 변할 것입니다. 르네상스의 시는 쾌락을 권하고, 바로크의 시는 해골을 응시하며 그것을 권합니다. ${term("carpe diem", "오늘을 즐겨라")}에서 ${term("memento mori", "네가 죽을 것을 기억하라")}로의 이 이동이 바로크의 ${term('desengaño', 'disillusion')}입니다.</p>
      <p>시험은 이 시들을 자주 짝지웁니다. CED는 각각을 서로의 비교 작품으로 꼽으며, 케베도의 Salmo XVII과 소르 후아나의 “En perseguirme, mundo, ¿qué interesas?”도 함께 꼽습니다.</p>
      ${essay("Mientras que Garcilaso confía en el ciclo de la naturaleza, Góngora convierte el mismo carpe diem en un memento mori: la belleza no se marchita para renacer, sino que acaba “en nada”.")}`,
    cam: { target: [ST.sonnets, 2.6, 0], az: 0, el: 10, dist: 56 }, lit: 'gongorasonnet', look: {}, scene: 'sonnets',
    fig: "두 편의 소네트, 두 가지 결말",
  },
  {
    kicker: "1.C", title: "공고라의 gradación", sub: "네 번의 승리와 무로 가는 다섯 단어",
    body: `
      <p class="lede">공고라는 시를 여인이 이기는 겨루기들로 짠 뒤, 한 줄로 모든 상을 거두어 갑니다. 구조를 따라가면 뜻이 보입니다.</p>
      <p>${listen([['A', M.GONGORA.join(' ')]], { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}</p>
      <p>4행연은 네 개의 ${term('mientras', 'while')} 절로, 각각 하나의 경쟁입니다(${term('anáfora', 'anaphora')}: 같은 단어가 행마다 시작함). 그녀의 머리카락은 “relumbra en vano”한 금을 이기고, 이마는 백합을 이기며, 입술은 카네이션보다 더 많은 눈길을 끌고, 목은 빛나는 수정을 이깁니다. 모든 비교는 페트라르카풍 초상의 ${term('metáfora', 'metaphor')}이며, 모두 ${term('hipérbole', 'hyperbole')}입니다.</p>
      <p>9행은 그녀 몸의 네 부분을 한 숨에 모으는 “goza cuello, cabello, labio, y frente”이고, 11행은 네 보물을 모으는 “oro, lilio, clavel, cristal luciente”입니다. 이 나열은 항목 사이에 “and”가 없는 ${term('enumeración', 'enumeration')}이며(${term('asíndeton', 'asyndeton')}), 각 신체 부위를 그 보물과 거꾸로 짝짓습니다: 시의 ${term('correlación', 'correlation')}은 스스로 되접힙니다.</p>
      <p>그다음 마지막 행, ${term('gradación', 'climax')}: “en tierra, en humo, en polvo, en sombra, en nada”. 각 단어는 앞의 것보다 덜 단단합니다: 땅, 연기, 먼지, 그림자, 무. 그림은 이것을 운율로도 셉니다: 단어 사이의 모음을 이어 11음절(${term('sinalefa', 'synalepha')}: “tie-<b>rraen</b>”, “hu-<b>moen</b>”)이고 강세는 ${M.LAST_STRESS.join(', ')}번째 음절에 있어 행이 마지막 단어까지 고르게 행진해 내려갑니다.</p>
      <p>첫 행들의 ${term('hipérbaton', 'hyperbaton')}(“Mientras por competir con tu cabello / oro bruñido al sol relumbra en vano”에서 주어 “oro”가 목적 뒤에 옵니다)은 교양주의의 특징입니다. 그것을 짚고 무슨 일을 하는지 말하세요: 금을 늦춰서 금이 나타나기 전에 머리카락이 이기게 합니다.</p>
      ${essay("La gradación final, “en tierra, en humo, en polvo, en sombra, en nada”, deshace en cinco palabras la belleza que los cuartetos habían construido verso a verso.")}`,
    cam: { target: [ST.gongora, 1.4, 0.4], az: 0, el: 22, dist: 48 }, lit: 'gradacion', look: {}, scene: 'gongora',
    fig: "아름다움이 보물을 압도하고, 그다음 무",
  },
  {
    kicker: "1.B", title: "Quevedo, Salmo XVII", sub: "성벽, 들판, 집, 칼: 하나하나가 죽음을 일깨운다",
    body: `
      <p class="lede">케베도의 소네트는 바깥에서 안으로, 조국의 성벽에서 자기 손으로 걷는 걸음이며, 걸음마다 같은 것을 발견합니다.</p>
      ${poem(sonnet(M.QUEVEDO), `프란시스코 데 케베도, Salmo XVII, <i>Heráclito cristiano</i>(${yr("Quevedo")}년; <i>El Parnaso español</i>에 ${M.QUEVEDO_PRINTED}년 인쇄)`)}
      <p>구조는 네 곳을 지나는 여정이며, 각각 이동이나 보는 동사로 열립니다: “Miré los muros”, “Salime al campo”, “Entré en mi casa”, 그리고 마지막으로 그의 칼. 한때 강했던 조국의 성벽은 “desmoronados”(무너지는)입니다. 들판에서는 해가 녹은 얼음의 개울을 마시고, 산의 그림자가 낮의 빛을 훔쳤기 때문에 가축 떼가 탄식합니다. 그의 집에서는 모든 것이 “despojos”(폐허)이고, 그의 지팡이는 “más corvo y menos fuerte”입니다. 마지막으로 그의 칼은 “vencida de la edad”.</p>
      <p>CED가 꼽는 주제는 ${term("el tiempo y el espacio", "시간과 공간")}입니다: ${term("memento mori", "네가 죽을 것을 기억하라")}. 장소는 나라에서 몸으로 줄어들고, 폐허의 ${term('enumeración', 'enumeration')}은 논증이 됩니다: 성벽, 땅, 집, 칼이 모두 늙는다면 사람도 그렇다. 마지막 3행연은 이를 보편 법칙으로 만듭니다: “y no hallé cosa en que poner los ojos / que no fuese recuerdo de la muerte”.</p>
      <p>독자들은 오래전부터 첫 행에서 스페인의 쇠퇴를 들어 왔습니다: “la patria mía”는 그의 출생지이자 그의 나라이며, 그 성벽은 “de la carrera de la edad cansados” 무너집니다. 자아와 제국이 함께 늙는 그 이중의 읽기가 에세이에 가져갈 바로크의 맥락입니다. “de anciana habitación era despojos”의 ${term('hipérbaton', "도치된 어순")}과 “bebía / los arroyos”하는 해의 ${term('metáfora', 'metaphor')}가 CED가 이에 꼽는 기법입니다.</p>
      ${essay("Quevedo recorre el espacio de lo público a lo íntimo (los muros, el campo, la casa, la espada) para mostrar que el paso del tiempo no perdona ni a la patria ni al yo.")}`,
    cam: { target: [ST.quevedo - 3, 2.0, -0.6], az: 0, el: 18, dist: 60 }, lit: 'muerte', look: {}, scene: 'quevedo',
    fig: "눈에 보이는 모든 것이 그에게 죽음을 일깨운다",
  },
  {
    kicker: "1.D", title: "소르 후아나, “Hombres necios que acusáis”", sub: "이중 잣대에 맞선 redondillas",
    body: `
      <p class="lede">멕시코시티의 산 헤로니모 수도회 수녀이자 누에바에스파냐 최고의 시인인 소르 후아나 이네스 데 라 크루스는 바로크의 재치를 여성을 재판하는 남자들에게로 돌립니다.</p>
      ${poem([...M.SOR_OPEN, '', ...M.SOR_TAIL, '', ...M.SOR_PAGA], `소르 후아나 이네스 데 라 크루스, “Hombres necios que acusáis”, <i>Inundación castálida</i>(${yr('Sor Juana')}); ${M.REDONDILLAS}연 중 1, 8, 14연`)}
      <p>이 시는 ${M.REDONDILLAS}개의 ${term('redondillas', "abba로 압운하는 8음절 4행 연")}입니다. ${term('octosílabo', "8음절 시행")}는 스페인 민중시의 운율이고, 그림은 첫 행을 셉니다: “Hom-bres-ne-cios-quea-cu-sáis”는 “que a”가 이어지면 7개의 소리이고, 행이 강세 음절로 끝나므로(${term("verso agudo", "강세로 끝나는 행")}) 하나를 더해 8음절입니다.</p>
      <p>${term("voz poética", "시적 화자")}는 남자들에게 곧바로, ${term('vosotros', "너희")} 형태로 말하며 비난하는 자들을 비난합니다: 그들이 “la ocasión / de lo mismo que culpáis”라는 것입니다. 각 연은 작은 함정입니다. 그들을 거절하는 여자는 “es ingrata”이고, 받아들이는 여자는 “es liviana”이므로 “Opinión, ninguna gana”. 그림의 저울은 시가 질문을 뒤집을 때까지 항상 그녀에게 불리하게 기웁니다.</p>
      <p>CED가 꼽는 기법은 ${term('paradoja', 'paradox')}, ${term('antítesis', 'antithesis')}, 그리고 무엇보다 ${term('retruécano', "교차 대구, 단어를 거꾸로 되풀이함")}입니다: “la que peca por la paga / o el que paga por pecar”. 단어를 뒤집으면 책임이 뒤집힙니다. 주제는 ${term("la construcción del género", "젠더의 구성")}, ${term("el machismo", 'machismo')}, ${term("el sistema patriarcal", "가부장 체제")}이며, CED는 이 시를 <i>El burlador de Sevilla</i>와 훌리아 데 부르고스와 짝짓습니다.</p>
      ${essay("Con retruécanos y antítesis, Sor Juana demuestra que la lógica de los “hombres necios” se contradice sola: condenan en la mujer lo que ellos mismos provocan.")}`,
    cam: { target: [ST.sorjuana - 2.4, 2.4, 0.6], az: 0, el: 14, dist: 46 }, lit: 'balanza', look: {}, scene: 'sorjuana',
    fig: "항상 그녀에게 불리하게 기우는 저울",
  },
  {
    kicker: "2.C", title: "Don Quijote I.1–5: 기사가 된 독자", sub: "기사도 책의 패러디",
    body: `
      <p class="lede">세르반테스는 최초의 근대 소설을 독서로 망가진 한 남자로 엽니다. 농담은 1500년대의 베스트셀러였던 ${term("libros de caballerías", "기사도 책")}를 겨누고, 그 뒤에는 훨씬 더 큰 것이 됩니다.</p>
      ${prose(["En un lugar de la Mancha, de cuyo nombre no quiero acordarme, no ha mucho tiempo que vivía un hidalgo de los de lanza en astillero, adarga antigua, rocín flaco y galgo corredor.",
        "En resolución, él se enfrascó tanto en su letura, que se le pasaban las noches leyendo de claro en claro, y los días de turbio en turbio; y así, del poco dormir y del mucho leer, se le secó el celebro, de manera que vino a perder el juicio."],
        `미겔 데 세르반테스, <i>Don Quijote de la Mancha</i>, primera parte, capítulo 1(${M.QUIJOTE.part1})`)}
      <p>${term('hidalgo', "하급 귀족")}는 가난하고(식사가 수입의 대부분을 먹어 치움), ${M.QUIJOTE.age}세쯤이며, 한가합니다. 그는 책을 사려고 농지를 팔고, 머리가 마를 때까지 읽다가 ${term("caballero andante", 'knight-errant')}가 되기로 합니다. 증조부의 갑옷을 닦고, 판지로 얼굴가리개를 만들고, 말 Rocinante의 이름을 짓는 데 ${M.RENAME[0].days}일, 자신의 이름 “don Quijote de la Mancha”를 짓는 데 ${M.RENAME[1].days}일을 들이며, 농가 처녀 Aldonza Lorenzo를 자신의 귀부인 Dulcinea del Toboso로 삼습니다.</p>
      <p>2–5장에서 그는 길을 나섭니다. 여관은 성이 되고, 창녀들은 귀부인이 되며, 여관 주인은 흉내 낸 의식으로 그를 기사로 서임합니다(3장). 그는 소년 Andrés를 “구하지만” 소년은 그가 떠나자 더 심하게 맞고(4장), 자신도 상인의 노새꾼에게 맞아 이웃의 당나귀에 실려 로망스를 읊으며 집으로 돌아옵니다(5장).</p>
      <p>CED의 용어는 ${term('parodia', 'parody')}와 ${term('sátira', 'satire')}(조롱하려고 모방한 기사도 문체: “La razón de la sinrazón que a mi razón se hace…”), ${term('intertextualidad', 'intertextuality')}(비교 작품인 Amadís de Gaula가 곳곳에 있음), 그리고 ${term('antihéroe', 'anti-hero')}입니다. 화자조차 첫 줄부터 미끄럽습니다: 마을 이름을 기억하지 않겠다고 하고, 주인공의 진짜 이름은 Quijada, Quesada 또는 Quejana이며 “que en esto hay alguna diferencia en los autores”라고 합니다.</p>`,
    cam: { target: [ST.books + 0.4, 1.2, 0.4], az: -8, el: 18, dist: 30 }, lit: 'hidalgo', look: {}, scene: 'books',
    fig: "책이 들어가고, 기사가 나온다",
  },
  {
    kicker: "1.D", title: "Don Quijote I.8: 풍차", sub: "하나의 평원, 두 가지 보는 방식",
    body: `
      <p class="lede">스페인 문학에서 가장 유명한 장면은 무엇이 거기 있는지에 대한 논쟁입니다.</p>
      ${prose(["— Mire vuestra merced —respondió Sancho— que aquellos que allí se parecen no son gigantes, sino molinos de viento, y lo que en ellos parecen brazos son las aspas, que, volteadas del viento, hacen andar la piedra del molino.",
        "— Bien parece —respondió don Quijote— que no estás cursado en esto de las aventuras: ellos son gigantes; y si tienes miedo, quítate de ahí, y ponte en oración en el espacio que yo voy a entrar con ellos en fiera y desigual batalla."],
        "Cervantes, <i>Don Quijote</i>, primera parte, capítulo 8")}
      <p>돈 키호테는 팔이 “de casi dos leguas”인 ${M.MILLS.seen} “desaforados gigantes”를 보고, 새 종자 산초는 풍차를 봅니다. 대화는 두 ${term('perspectivas', "관점")}를 나란히 놓고, 화자는 독자가 둘 다 보게 합니다: 바람이 날개를 돌리고, 창이 부서지고, 기사는 “muy maltrecho por el campo” 구릅니다.</p>
      <p>추락 뒤에 무슨 일이 일어나는지 보세요. 돈 키호테는 자신의 환상을 포기하지 않고 증거를 둘러대어 없앱니다. 그의 서재를 훔친 마법사 Frestón이 “ha vuelto estos gigantes en molinos por quitarme la gloria de su vencimiento”. 현실이 그의 머릿속 책에 맞게 휘어야 합니다. 이것이 소설의 큰 주제 ${term("la construcción de la realidad", "현실의 구성")}이며, <i>Don Quijote</i>가 바로크에 속하는 이유입니다: 겉모습과 현실, ${term('engaño', 'deception')}와 ${term('desengaño', 'disillusion')}.</p>
      <p>산초는 ${term('contrapunto', 'counterpoint')}입니다: 실용적이고, 배고프고, 속담으로 말하는 농부. 소설이 진행되면서 둘은 조금씩 자리를 바꾸지만(비평가들의 “quijotización de Sancho”와 “sanchificación de don Quijote”), 여기서는 대비가 뚜렷하고 희극이 그에 달려 있습니다.</p>
      ${essay("El episodio de los molinos opone dos perspectivas, la del caballero que impone sus libros a la realidad y la del escudero que la ve como es, y deja que el lector juzgue entre ellas.")}`,
    cam: { target: [ST.molinos + 1, 1.8, 0], az: -6, el: 16, dist: 64 }, lit: 'molinosgigantes', look: {}, scene: 'molinos',
    fig: "풍차인가 거인인가",
  },
  {
    kicker: "1.E", title: "Don Quijote I.9: Cide Hamete Benengeli", sub: "메타픽션: 누가 이 이야기를 하고 있는가?",
    body: `
      <p class="lede">8장은 칼을 휘두르던 중에 끝납니다: 돈 키호테와 비스카야 사람 종자가 칼을 치켜들었고, 화자는 출처가 바닥나서 멈춥니다. 9장은 나머지가 어떻게 발견되었는지 이야기합니다.</p>
      ${prose(["Estando yo un día en el Alcaná de Toledo, llegó un muchacho a vender unos cartapacios y papeles viejos a un sedero; y, como yo soy aficionado a leer, aunque sean los papeles rotos de las calles, llevado desta mi natural inclinación, tomé un cartapacio de los que el muchacho vendía, y vile con caracteres que conocí ser arábigos."],
        "Cervantes, <i>Don Quijote</i>, primera parte, capítulo 9")}
      <p>“두 번째 저자”가 “${M.PRICE.paper}”(그는 “${M.PRICE.worth}”의 값어치라고 인정함)에 문서를 사고, 그것을 번역해 줄 ${term('morisco', "기독교로 개종한 무어인")}를 “${M.PRICE.fee}”에 찾아내며, 제목을 알게 됩니다: <i>Historia de don Quijote de la Mancha, escrita por Cide Hamete Benengeli, historiador arábigo</i>. 이때부터 소설은 아랍 역사가의 연대기를 번역한 것이라는 설정이 되고, 화자는 아랍인들이 “muy propios … ser mentirosos”라고 경고합니다.</p>
      <p>그림에서 틀을 세어 보세요: 독자, 두 번째 저자, 번역자, 시데 아메테, 그리고 그다음에야 이야기. 이것이 ${term('metaficción', 'metafiction')}입니다: 만들어진 방식을 보여 주어 만들어졌음을 상기시키는 허구. 각 틀은 ${term("narrador no fidedigno", "신뢰할 수 없는 화자")}일 수 있고, 발견된 필사본이라고 주장한 기사도 로맨스에 대한 농담은 누가 진실을 말한다고 믿을 수 있는가에 대한 진짜 질문이 됩니다.</p>
      <p>문화적 맥락도 중요합니다. 1605년 톨레도에서 아랍어 문서가 폐지로 팔리고 모리스코 번역가가 있는 것은 흔한 일이었고, 모리스코는 1609–1614년에 스페인에서 추방되었습니다. 세르반테스는 스페인의 위대한 책의 저자를 무어인으로 만들었고, 이 선택은 비평가들 사이에서 지금도 논쟁거리입니다(${term("las sociedades en contacto", "접촉하는 사회들")}).</p>`,
    cam: { target: [ST.marcos - 1.6, 1.4, 2.6], az: -18, el: 26, dist: 36 }, lit: 'marcos', look: {}, scene: 'marcos',
    fig: "틀 안의 틀",
  },
  {
    kicker: "1.B", title: "Don Quijote II.74: Alonso Quijano el Bueno", sub: "미치광이는 제정신으로 죽는다",
    body: `
      <p class="lede">2부(${M.QUIJOTE.part2})의 마지막 장은 기사를 죽으러 집으로 데려오고, 그에게 이름을 돌려줍니다.</p>
      ${prose(["— Señores —dijo don Quijote—, vámonos poco a poco, pues ya en los nidos de antaño no hay pájaros hogaño: yo fui loco, y ya soy cuerdo; fui don Quijote de la Mancha, y soy agora, como he dicho, Alonso Quijano el Bueno."],
        "Cervantes, <i>Don Quijote</i>, segunda parte, capítulo 74")}
      <p>열병 뒤에 그는 “libre y claro”한 채 깨어나 기사도 책을 저주합니다. 그의 유일한 후회는 “que este desengaño ha llegado tan tarde”. 친구들은 그것을 새로운 광기라고 생각합니다. 그를 집으로 데려오려고 그를 이겼던 Sansón Carrasco는 목동이 되라고 애원하고, 산초는 일어나 모험을 계속하자고 애원합니다. 그는 유언을 하고, 고해하고, “tan sosegadamente y tan cristiano” 죽습니다.</p>
      <p>이것은 한 세기 전체의 ${term('desengaño', 'disillusion')}를 한 인물에 담은 것이며, 세르반테스는 그것을 그저 행복하게 만들기를 거부합니다. 제정신은 그의 목숨과 이야기를 앗아 가고, Sansón의 묘비명은 광기를 칭찬합니다: 그는 “morir cuerdo y vivir loco”했다고. 결말은 경쟁자에게도 답합니다: 1614년에 Avellaneda라는 필명의 작가가 가짜 2부를 냈으므로, 신부는 공증인에게 죽음을 증명하게 하여 다른 어떤 저자도 돈 키호테를 “resucitar”하지 못하게 합니다. 시데 아메테는 펜을 걸어 둡니다: “Para mí sola nació don Quijote, y yo para él; él supo obrar y yo escribir”.</p>
      <p>CED의 주제: ${term("la dualidad del ser", "존재의 이중성")}(돈 키호테와 Alonso Quijano), ${term("la imagen pública y la imagen privada", "공적 이미지와 사적 이미지")}, ${term("el ser y la creación literaria", "존재와 문학적 창조")}: 인물은 쓰였기에 존재하고, 그의 저자가 그를 자기 것이라고 주장합니다.</p>
      ${essay("Al recuperar su nombre, Alonso Quijano encarna el desengaño barroco, pero Cervantes deja abierta la pregunta de si es más feliz el cuerdo que muere o el loco que vivió.")}`,
    cam: { target: [ST.muerte + 0.6, 2.2, 0], az: -6, el: 14, dist: 34 }, lit: 'identidad', look: {}, scene: 'muerte',
    fig: "돈 키호테가 Alonso Quijano가 된다",
  },
  {
    kicker: "2.E", title: "El burlador de Sevilla", sub: "돈 후안, 명예, 그리고 석상 손님",
    body: `
      <p class="lede">Tirso de Molina(수사 Gabriel Téllez)는 유럽에 돈 후안이라는 인물을 주었습니다. 이 희곡은 ${M.BURLADOR.printed}년에 인쇄되었고 저자가 누구인지는 아직 논쟁 중이지만, CED와 시험은 Tirso를 지명합니다.</p>
      ${poem(["Sevilla a voces me llama", "el burlador, y el mayor", "gusto que en mí puede haber", "es burlar una mujer", "y dejarla sin honor."], "Tirso de Molina, <i>El burlador de Sevilla y convidado de piedra</i>, 2막(돈 후안)")}
      <p>이것은 3개의 ${term('jornadas', 'acts')}로 된 ${term('comedia', "황금세기의 희곡")}이며, 시는 장면에 따라 형식이 바뀝니다(${term('polimetría', "여러 운율")}: ${term('redondillas', "8음절 4행 연")}, ${term('romance', "민요 운율")}). 이는 ${term("in medias res", "사건의 한복판에서")}로, 나폴리의 어두운 궁전에서 돈 후안이 약혼자 행세로 공작부인 Isabela를 막 속인 때에 시작합니다. 그다음 타라고나 해변의 Tisbea, 세비야의 doña Ana de Ulloa(그는 그녀의 아버지, 사령관 don Gonzalo를 죽입니다), 결혼 첫날밤의 Dos Hermanas의 Aminta가 이어집니다. 각 ${term('burla', "속임수, 기만으로 하는 유혹")}는 결혼의 약속이거나 훔친 신분입니다.</p>
      <p>모든 경고에는 같은 대답이 돌아오며, 이는 극의 ${term('estribillo', 'refrain')}입니다: “¿Tan largo me lo fiáis?”, “그렇게 긴 외상을 주시는군요”라는 뜻으로, 죽음과 심판은 멀리 있으니 나중에 회개하면 된다는 것입니다. 그의 하인 Catalinón, 곧 ${term('gracioso', "희극적 하인")}는 ${term('apartes', 'asides')}로 그에게 경고합니다. 결말이 후렴에 답합니다. 돈 후안은 don Gonzalo의 무덤 위 석상을 조롱하며 만찬에 초대하고, 석상은 와서 그를 되초대합니다. 예배당에서 노래하는 이들이 후렴을 그에게 되돌립니다(“no es justo que diga nadie / qué largo me lo fiáis / siendo tan breve el cobrarse”), 석상이 그의 손을 잡고, 그는 불타며, 고해 신부를 청하는 그의 간청은 거절됩니다: “Ésta es justicia de Dios, / quien tal hace, que tal pague”.</p>
      <p>맥락은 반종교개혁기의 스페인입니다: 명예, 사회적 신분, 그리고 회개를 영원히 미룰 수 없다는 교리. CED의 주제는 ${term("la construcción del género", 'gender')}, ${term("el machismo", 'machismo')}, ${term("el carpe diem y el memento mori", "오늘을 즐겨라와 죽음을 기억하라")}이고, 용어에는 ${term("falla trágica", "비극적 결함")}, ${term('acotaciones', "무대 지시문")}, ${term('monólogo', 'monologue')}, ${term('humor', 'humour')}, ${term('ironía', 'irony')}가 있습니다.</p>`,
    cam: { target: [ST.burlador, 2.2, 0.6], az: 0, el: 16, dist: 44 }, lit: 'donjuan', look: {}, scene: 'burlador',
    fig: "네 번의 burla, 그리고 석상 손님",
  },
  {
    kicker: "5.B", title: "시험에서: 한 텍스트의 분석", sub: "시대, 맥락, 기법, 그리고 그것들을 잇는 주제문",
    body: `
      <p class="lede">3번 문제는 필수 작품의 발췌문 하나와 ${M.EXAM.q3min}분을 줍니다. 시험의 ${M.EXAM.q3pct}%이며 ${M.EXAM.q3pts}점으로, 절반은 내용, 절반은 언어이고, 스페인어로 씁니다.</p>
      <p>문제에는 고정된 틀이 있습니다: <i>analiza cómo el texto representa las características de</i> [시대, 운동 또는 장르] <i>y el contexto</i> [histórico, social o cultural] <i>de</i> [장소와 시대]. <i>En tu ensayo, incluye una discusión de los recursos literarios del texto que apoyan tu análisis.</i> 매번 세 가지: 특징, 맥락, 그리고 그것들을 실어 나르는 기법. 그림은 케베도 소네트의 본문에서 각각을 모아 하나의 주제문 아래 잇습니다.</p>
      <p>바로크 텍스트에서 특징은 ${term('desengaño', 'disillusion')}, ${term("memento mori", "네가 죽을 것을 기억하라")}, 겉모습과 현실의 대비, 그리고 ${term('conceptismo', 'conceptism')}의 재치 또는 ${term('culteranismo', 'cultism')}의 장식입니다. 맥락은 스페인의 17세기입니다: 쇠퇴하는 제국, 반종교개혁, 명예 규범. 기법은 인용할 수 있는 것들입니다: ${term('enumeración', 'enumeration')}, ${term('metáfora', 'metaphor')}, ${term('hipérbaton', 'hyperbaton')}, ${term('antítesis', 'antithesis')}, ${term('gradación', 'climax')}.</p>
      <p>내용 최고 점수(5)는 텍스트가 시대와 맥락을 모두 어떻게 나타내는지를 잘 고른 증거와 주제문으로 <i>설명</i>하기를 요구합니다. 4점은 둘을 다루지만 하나가 약하고, 3점은 대부분 서술입니다. 줄거리 요약은 거의 점수가 없습니다. 이름만 대고 설명하지 않은 기법도 거의 더 얻지 못합니다.</p>
      ${essay("En el Salmo XVII, Quevedo expresa el desengaño barroco de una España en decadencia: la enumeración de ruinas, de los muros de la patria a la espada del yo poético, convierte cada objeto en “recuerdo de la muerte”.")}`,
    cam: { target: [ST.ensayo - 2.6, 2.0, 0], az: 0, el: 12, dist: 52 }, lit: 'tesis', look: {}, scene: 'ensayo',
    fig: "특징, 맥락, 기법: 하나의 주제문",
  },
];

const turnOf = (s, key, n) => Math.min(Math.floor(n), M.STATIONS.length);
export const PLATES = {
  spain: { text: "합스부르크 치하의 스페인: 마드리드의 궁정, 세비야의 항구, 4개 대륙에 걸친 제국.", facts: () => [['court', "마드리드"], ["인디아스의 항구", "Sevilla"]] },
  nueva: { text: "소르 후아나가 글을 쓴 멕시코시티에서 다스린 누에바에스파냐 부왕령.", facts: () => [['capital', "Ciudad de México"]] },
  flota: { text: "인디아스 함대: 세비야에서 베라크루스로, 은이 돌아옴. 항로는 개략도입니다.", facts: () => [['from', "Sevilla"], ['to', "베라크루스"]] },
  places: { text: "이 단원의 작품들이 쓰이고 배경이 된 곳.", facts: () => M.PLACES.map(p => [p.name, p.what]) },
  century: { text: "그 세기의 시간선 위의 이 단원의 작품들.", facts: () => M.WORKS.map(w => [`${w.y}`, `${w.who}, ${w.what}`]) },
  garcilaso: { text: "가르실라소의 Soneto XXIII, 르네상스의 carpe diem: 파랑은 명령 “coged … el dulce fruto”를 나타냅니다.", facts: () => [['rhyme', M.RHYME.garcilaso], ['ends', "자연의 순환"]] },
  gongorasonnet: { text: "공고라의 Soneto CLXVI, 바로크의 대답: 빨강은 “goza”와 마지막 행을 나타냅니다.", facts: () => [['rhyme', M.RHYME.gongora], ['ends', "“en nada”"]] },
  rimas: { text: "4행연의 각운, 둘 다 ABBA ABBA: rima consonante, 강세 뒤의 모든 소리가 되풀이됨.", facts: () => [["Góngora A", "cabello · llano · … · bello"], ['meter', 'endecasílabo']] },
  endings: { text: "한 장의 그림으로 본 차이: 가르실라소의 눈은 녹고, 공고라의 아름다움은 자란 뒤 무가 됩니다.", facts: () => [["Garcilaso", "변화는 자연의 관습"], ["Góngora", "tierra, humo, polvo, sombra, nada"]] },
  dama: { text: "여인의 네 가지 아름다움, 각각 4행연의 한 행에서 겨루기를 이김.", facts: () => M.PAIRS.map(p => [p.her, `beats ${p.thing}`]) },
  tesoros: { text: "그녀가 압도하는 네 보물, 페트라르카풍 초상의 정형화된 은유.", facts: () => [["11행", "“oro, lilio, clavel, cristal luciente”"]] },
  gradacion: { text: "마지막 행의 gradación: 각 단어가 앞의 것보다 덜 단단함.", facts: s => { const k = Math.min(Math.floor(M.gongoraU(M.U(s, 'gongora')).fall), M.NADA.length); return [['now', k ? `en ${M.NADA[k - 1]}` : "그녀의 아름다움, 온전한"]]; } },
  endecasilabo: { text: "마지막 행을 센 것: 단어 사이의 모음이 이어지면 11음절(sinalefa), 짝수 음절에 강세.", facts: () => [['syllables', `${M.LAST_SYL.length}`], ['stresses', M.LAST_STRESS.join(', ')]] },
  salmo: { text: "소네트; 빨강은 화자가 각 지점에 이를 때의 그 행을 나타냅니다.", facts: () => [['written', `${yr("Quevedo")}`], ['printed', `${M.QUEVEDO_PRINTED}`]] },
  muros: { text: "조국의 성벽: “si un tiempo fuertes, ya desmoronados”. 독자들은 거기서 스페인의 쇠퇴를 듣습니다.", facts: () => [['station', "4개 중 1"]] },
  campo: { text: "들판: 해가 녹은 개울을 마시고, 산의 그림자가 빛을 훔칩니다.", facts: () => [['station', "4개 중 2"]] },
  casa: { text: "폐허가 된 집, 그리고 주인과 함께 휘는 지팡이.", facts: () => [['station', "4개 중 3"]] },
  espada: { text: "검, “vencida de la edad”: 군인의 무기마저 세월 앞에 굴복한다.", facts: () => [['station', "4점 중 4점"]] },
  speaker: { text: "시적 화자가 나라에서 자기 몸 안으로 걸어 들어간다.", facts: s => [['reached', `${turnOf(s, 'quevedo', M.quevedoU(M.U(s, 'quevedo')).walk)} of ${M.STATIONS.length}`]] },
  muerte: { text: "모든 단계가 합쳐 이르는 곳: “recuerdo de la muerte”, 곧 메멘토 모리.", facts: () => M.STATIONS.map(st => [st.where, st.sign]) },
  octosilabo: { text: "1행의 음절 세기: 일곱 음절(“que a”는 sinalefa로 이어짐)에, 강세 음절로 끝나므로 하나를 더한다(verso agudo).", facts: () => [['count', '7 + 1 = 8'], ['stresses', M.LINE1_STRESS.join(', ')]] },
  balanza: { text: "저울로 본 이중 잣대: 여자가 무엇을 하든 저울은 그녀에게 불리하게 기울다가, 소르 후아나의 물음으로 뒤집힌다.", facts: () => [['refuses', "“es ingrata”"], ['accepts', "“es liviana”"]] },
  hombres: { text: "vosotros로 불리는 “hombres necios”: 자기들이 탓하는 일의 원인이 바로 그들이다.", facts: () => [["그들의 잘못", "“sois la ocasión”"]] },
  mujer: { text: "그들이 심판하는 여자: “Opinión, ninguna gana”.", facts: () => [['retruécano', "“la que peca por la paga / o el que paga por pecar”"]] },
  estudio: { text: "라만차의 이름 없는 마을에 있는 이달고의 집.", facts: () => [['ama', `past ${M.QUIJOTE.ama}`], ['sobrina', `under ${M.QUIJOTE.sobrina}`]] },
  libros: { text: "농지를 팔아 사들인 기사도 책들. 붉은 책은 아마디스와 펠리시아노 데 실바를 나타낸다.", facts: () => [['effect', "“vino a perder el juicio”"]] },
  hidalgo: { text: "알론소 키하노(또는 키하다, 케사다, 케하나). 스스로 돈키호테 데 라만차라는 새 이름을 붙인다.", facts: s => [['now', M.booksU(M.U(s, 'books')).mad > 0.5 ? "don Quijote" : "책 읽는 이달고"]] },
  armas: { text: "증조할아버지의 갑옷, 마분지 투구 면갑, 창, 그리고 그가 로시난테라고 이름 붙인 말라깽이 말.", facts: () => M.RENAME.map(r => [r.to, `이름 짓는 데 ${r.days}일`]) },
  llanura: { text: "돈키호테와 산초가 풍차를 만나는 평원.", facts: () => [['seen', M.MILLS.seen]] },
  molinosgigantes: { text: "하나의 풍차, 두 가지 해석: 기사에게는 거인, 종자에게는 풍차.", facts: () => [["don Quijote", "“desaforados gigantes”"], ["Sancho", "“molinos de viento”"]] },
  caballero: { text: "돈키호테가 첫 번째 풍차로 돌진한다. 날개 하나가 창을 부러뜨리고 그를 내던진다.", facts: s => [['now', M.molinosU(M.U(s, 'molinos')).fall > 0.5 ? "땅 위에" : 'charging']] },
  sancho: { text: "당나귀에 탄 산초 판사: 그는 눈앞에 있는 그대로를 본다.", facts: () => [['says', "“no eran sino molinos de viento”"]] },
  marcos: { text: "독자와 이야기 사이의 틀: 두 번째 작가, 번역가, 시데 아메테, 그리고 이야기 자체.", facts: s => [['open', `${Math.min(Math.floor(M.marcosU(M.U(s, 'marcos')).open), M.FRAMES.length - 1)} of ${M.FRAMES.length - 1}`]] },
  lector: { text: "모든 틀 바깥에 있는 독자. 그 모두를 판단해 달라는 요청을 받는다.", facts: () => [['prologue', "“desocupado lector”"]] },
  personajes: { text: "돈키호테와 비스카야 사람. 8장 끝부터 칼을 치켜든 채로 있다.", facts: () => [['resumed', "9장"]] },
  lecho: { text: "II.74의 임종 장면.", facts: () => [['died', "“muerto naturalmente”"]] },
  identidad: { text: "기사는 사라지고 사람이 돌아온다: “yo fui loco, y ya soy cuerdo”.", facts: s => [['now', M.muerteU(M.U(s, 'muerte')).fade > 0.5 ? "Alonso Quijano el Bueno" : "don Quijote"]] },
  dolientes: { text: "조카딸, 가정부, 산초, 신부, 산손 카라스코, 이발사.", facts: () => [['epitaph', "“morir cuerdo y vivir loco”"]] },
  pluma: { text: "시데 아메테는 어떤 가짜 역사가도 펜을 집어 들지 못하도록 펜을 걸어 둔다.", facts: () => [['against', "아베야네다의 가짜 2부(1614)"]] },
  escenario: { text: `${M.BURLADOR.acts} jornadas로 된 comedia, ${M.BURLADOR.printed}년에 인쇄됨.`, facts: () => [['verse', 'polimetría']] },
  victimas: { text: "돈 후안이 속이는 네 여자, 극에 나오는 순서대로.", facts: () => M.BURLAS.map(b => [b.where, b.whom]) },
  donjuan: { text: "돈 후안 테노리오: 쾌락으로서의 기만, 언제나 미뤄지는 참회.", facts: () => [['refrain', "“¡qué largo me lo fiáis!”"]] },
  convidado: { text: "돈 곤살로 데 우요아의 석상, 신의 심판을 내리는 돌 손님.", facts: () => [['verdict', "“quien tal hace, que tal pague”"]] },
  mesa: { text: "예배당에서의 만찬. 여기서 후렴이 그를 겨냥해 불린다.", facts: () => [['song', "“siendo tan breve el cobrarse”"]] },
  texto: { text: "에세이가 분석하는 글. 붉은 표시는 근거로 인용한 행이다.", facts: () => [['lines', '2, 11, 14']] },
  rasgo: { text: "그 시기, 사조 또는 장르의 특징.", facts: () => [['here', M.ESSAY[0].ex]] },
  contexto: { text: "문제에서 언급하는 역사적, 사회적 또는 문화적 맥락.", facts: () => [['here', M.ESSAY[1].ex]] },
  recurso: { text: "특징과 맥락을 전달하는 문학적 장치.", facts: () => [['here', M.ESSAY[2].ex]] },
  tesis: { text: "최고 점수가 요구하는 대로, 세 가지를 하나로 묶는 주제문.", facts: () => [['scored', `${M.EXAM.q3pts}점: 내용 5점, 언어 5점`]] },
};
