// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library, pliny.ep6.html); every English translation is written
// for Atlas, literal enough to check word by word, and says so. Numbers come from model.js.
import * as M from './model.js';
import { ST, bayAt } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Atlas를 위해 쓴 번역.";
const la = t => `<span class="la"><i>${t}</i></span>`;
// sections of a letter, numbered, then an Atlas translation and the source
const prose = (L, a, b, en, cite) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${Array.from({ length: b - a + 1 }, (_, i) => `<p><sup style="font: 11px var(--mono); color: var(--muted)">${a + i}</sup> ${L.s[a + i]}</p>`).join('')}</blockquote>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(`플리니우스, <i>서간집</i> ${cite}.${a}${b > a ? `–${b}` : ''} (The Latin Library). ${AT}`)}`;
const P16 = (a, b, en) => prose(M.L16, a, b, en, '6.16'), P20 = (a, b, en) => prose(M.L20, a, b, en, '6.20');
const f1 = x => x.toFixed(1);

export const PAGES = [
  {
    kicker: "2장", title: "플리니우스: 베수비오 화산 폭발", sub: "서간 6.16과 6.20",
    body: `
      <p class="lede">In 79 CE Mount Vesuvius erupted and buried Pompeii, Herculaneum, Oplontis and Stabiae. The only eyewitness account to survive is two letters by a man who was seventeen at the time: Pliny the Younger.</p>
      <p><b>Pliny the Younger</b> (61–c. 113 CE) became a lawyer, a senator and, under the emperor Trajan, governor of Bithynia-Pontus. He published nine books of letters to friends, revised for readers, and a tenth of letters to and from Trajan. His uncle, <b>Pliny the Elder</b> (c. 23–79 CE), raised and adopted him; the Elder was a scholar, the author of the <i>Natural History</i>, and commander of the Roman fleet at Misenum.</p>
      <p>Years later the historian <b>Tacitus</b> asked Pliny how his uncle died. Letter 6.16 is the answer; 6.20 answers a second question, what Pliny himself went through.</p>
      <p>The figure is the <b>Bay of Naples</b>: Misenum, the navy’s base, at the northern cape (blue); Vesuvius near the middle of the land round the bay, visible from almost everywhere on it; Stabiae across the water to the south (red), in the path of the ash. The red line is the Elder’s crossing, about ${M.CROSS_KM} km in a straight line; the blue one is his nephew’s flight on foot. Vesuvius is ${M.VESUV_KM} km from Misenum: near enough to see, far enough to survive.</p>
      <p>This chapter reads both letters in full, the CED’s readings 2.1–2.4 (reading 2.5 is a Teacher’s Choice prose text), with the grammar the exam asks about along the way. On the exam, Pliny is half the syllabus: a short set and a long set of multiple-choice questions on these letters and his others, and Free-Response Questions 1–3 may use him.</p>`,
    cam: { target: bayAt(14.32, 40.74, 0), az: 0, el: 60, dist: 52 }, lit: 'vesuvius', look: {}, scene: 'bay',
    fig: "나폴리만",
  },
  {
    kicker: '2.1', title: "역사가를 위한 편지", sub: "서간 6.16.1–3: 플리니우스가 편지를 쓰는 이유",
    body: `
      <p class="lede">Letter 6.16 opens not with the volcano but with writing: Tacitus is writing a history, and Pliny hopes his uncle will live in it forever.</p>
      ${P16(1, 3, "자네는 내가 삼촌의 죽음에 대해 써 보내기를 청하는군, 자네가 그것을 후세에 더 진실하게 전할 수 있도록 말일세. 고맙네. 삼촌의 죽음이 자네에 의해 널리 알려진다면 불멸의 영광이 그 앞에 놓일 것이기 때문이네. 가장 아름다운 땅이 멸망할 때 민족과 도시처럼 기억할 만한 재앙 속에서 죽었지만, 마치 영원히 살 사람처럼, 그리고 그 자신도 오래 남을 저술을 아주 많이 썼지만, 그래도 자네 글의 영속성이 그의 오래가는 명성에 많은 것을 더해 줄 것이네. 나로서는 신들의 선물로 쓸 만한 일을 하거나 읽을 만한 글을 쓰는 것이 허락된 이들을 행복하다고 여기고, 둘 다 허락된 이들을 가장 행복하다고 여기네. 삼촌은 자신의 책과 자네의 책 둘로 그들 가운데 들 것이네. 그래서 나는 자네가 요구하는 것을 더욱 기꺼이, 아니 간청하듯 맡겠네.")}
      <p>The figure lays out the letter’s ${M.nSec(M.L16)} sections as bars, each as long as its section (${M.total(M.WORDS16)} words in all). Sections 1–3 and 21–22 (blue) speak to Tacitus; sections 4–20 (red) tell the story.</p>
      <p>Pliny’s theme is <b>fame that outlives death</b>: ${la("immortalem gloriam")}, ${la("quasi semper victurus")}, ${la('mansura')}, ${la('perpetuitati')}, ${la('aeternitas')}. Note the balanced pairs: ${la("aut facere scribenda aut scribere legenda")}, “either to do things worth writing or to write things worth reading” (two gerundives, ${la('scribenda')} and ${la('legenda')}, with the verb ${la('scribere')} turned round between them), and ${la("beatos … beatissimos")}. The Elder did both; so, Pliny implies, will Tacitus’s book.</p>
      <p><b>Genre</b>: Pliny’s letters were real letters revised for publication. Section 22 draws the line himself: ${la("aliud est enim epistulam aliud historiam, aliud amico aliud omnibus scribere")}, “it is one thing to write a letter, another history; one thing to write to a friend, another to everyone.” He writes a letter, as a source for Tacitus’s history, and expects the world to read it.</p>`,
    cam: { target: [ST.letter, 5.4, 0], az: 0, el: 6, dist: 46 }, lit: 'letter', look: {}, scene: 'letter',
    fig: "편지 6.16, 절별로",
  },
  {
    kicker: '2.1', title: "소나무 같은 구름", sub: "서간 6.16.4–6: 일곱 번째 시",
    body: `
      <p class="lede">The story begins with a date, a time and a shape. Pliny the scientist describes the eruption column as a botanist would a tree.</p>
      ${P16(4, 6, "그는 미세눔에서 직접 함대를 지휘하고 있었다. 9월 초하루 전 아홉째 날, 일곱 번째 시 무렵에, 내 어머니가 그에게 크기도 모양도 보통이 아닌 구름이 나타나고 있다고 알린다. 그는 햇볕을 쬐고, 찬물에 몸을 씻고, 누워서 식사를 하고 공부하던 참이었다. 그는 샌들을 가져오게 하고, 그 놀라운 광경을 가장 잘 볼 수 있는 곳으로 올라간다. 구름이 솟아오르고 있었다(멀리서 보는 사람들에게는 어느 산에서 오는지 분명하지 않았고, 나중에야 베수비오였음을 알았다). 그 모양과 형태는 어떤 나무도 소나무보다 잘 나타내지 못했을 것이다. 아주 긴 줄기 위에 들려 높이 올라간 듯하다가 일종의 가지로 퍼졌는데, 내 생각에는 새로운 돌풍에 실려 올랐다가 돌풍이 약해지자 받쳐 주는 것이 없어졌거나, 제 무게에 짓눌려 옆으로 흩어지고 있었기 때문이다. 때로는 희고, 때로는 더럽고 얼룩져 있었는데, 흙을 실었는가 재를 실었는가에 따라 달랐다.")}
      <p><b>The date.</b> Romans counted days back to the Kalends (the 1st) of the next month, counting both ends: ${la("nonum Kal. Septembres")}, the ninth day before 1 September, is ${M.DATE} August. (Some scholars argue from finds at Pompeii for a date in the autumn; the manuscripts give August.)</p>
      <p><b>The hour</b>: Romans divided daylight into twelve hours, so an hour’s length changed with the season. At the bay in late August the day was about ${f1(M.DAY_H)} of our hours long, so a Roman hour was about ${Math.round(M.HOUR_MIN)} minutes; the seventh hour (red on the dial) began at noon and ran to a little after 1 p.m. The Elder had sunbathed, bathed, eaten and gone back to his books: a Roman gentleman’s afternoon.</p>
      <p><b>The simile</b>: ${la("non alia magis arbor quam pinus expresserit")}. The Italian stone pine has a tall bare trunk and a flat spreading crown, the shape the figure grows: ${la("longissimo velut trunco elata in altum")}, then ${la("quibusdam ramis diffundebatur")}. Volcanologists now call this kind of eruption <i>Plinian</i>, after this description. Pliny even offers a cause (${la("credo quia …")}) with three participles: ${la('evecta')}, ${la('destituta')}, ${la('victa')}.</p>
      <p>Grammar to notice: the <b>historical present</b> (${la('indicat')}, ${la('poscit')}, ${la('ascendit')}) puts us beside the Elder as he moves; the pluperfects (${la('gustaverat')}) fill in what came before.</p>`,
    cam: { target: [ST.cloud + 6, 8, 0], az: 0, el: 6, dist: 72 }, lit: 'cloud', look: {}, scene: 'cloud',
    fig: "소나무 같은 구름",
  },
  {
    kicker: '2.1', title: "학자가 구조자로 변하다", sub: "서간 6.16.7–12: 위험을 향해",
    body: `
      <p class="lede">대플리니우스는 구름을 연구하러 나섰다가 구조를 이끌게 된다. 플리니우스는 이 변화를 한 문장으로 표시한다: ${la("Vertit ille consilium")}, “그는 계획을 바꾼다.”</p>
      ${P16(7, 11, "더없이 학식 높은 사람에게 이것은 대단한 일이고 더 가까이서 알아볼 만한 일로 보였다. 그는 가벼운 갤리선을 준비하라고 명한다. 내가 원한다면 함께 갈 기회를 주었으나, 나는 공부하는 편이 낫다고 대답했다. 마침 그가 직접 내게 쓸 과제를 내주었던 것이다. 그가 집을 나서려는데, 눈앞에 닥친 위험에 겁먹은 타스쿠스의 아내 렉티나의 쪽지를 받는다. 그녀의 별장은 산 아래에 있어 배 말고는 달아날 길이 없었다. 그녀는 이 큰 위험에서 자신을 구해 달라고 애원했다. 그는 계획을 바꾸고, 학자의 마음으로 시작한 일을 영웅의 마음으로 해낸다. 그는 4단 노선을 띄우고 직접 올라탄다. 렉티나뿐 아니라 많은 사람을 돕기 위해서였다(아름다운 해안에는 사람이 빽빽이 살았다). 그는 다른 이들이 달아나는 곳으로 서둘러 가서, 키를 곧게 쥐고 곧은 항로로 위험 속으로 나아가는데, 두려움이 전혀 없어서 그 재앙의 모든 움직임과 모든 모양을 눈으로 포착하는 대로 받아 적게 했다. 벌써 재가 배 위에 떨어지는데, 가까이 갈수록 더 뜨겁고 더 두껍다. 벌써 부석도, 불에 타고 깨진 검은 돌도 떨어진다. 벌써 갑자기 얕아진 바다, 산이 무너져 막힌 해안. 돌아갈지 잠시 망설이다가, 곧 그렇게 하라고 권하는 키잡이에게 말했다. “운명은 용감한 자를 돕는다: 폼포니아누스에게 가자.”")}
      <p>지도에서 빨간 선이 그를 따라간다: 탁 트인 만을 가로질러 산 아래 해안으로 향했다가, 얕은 바다와 떨어지는 돌에 돌려져, 바람을 타고 남쪽 스타비아이로 간다. 그곳에서 친구 폼포니아누스가 바람이 바뀌기를 기다리고 있었다(6.16.12). <b>liburnica</b>(가볍고 빠른 갤리선)는 함대의 큰 군함인 ${la('quadriremes')}가 된다: 학자의 나들이에서 해군의 구조 작전으로.</p>
      <p>플리니우스는 문체로 대플리니우스의 용기를 쌓아 올린다:</p>
      <ul>
        <li><b>대조법</b>: ${la("properat illuc unde alii fugiunt")}, 다른 이들이 달아나는 곳으로 서둘러 간다; ${la("quod studioso animo incohaverat obit maximo")}, 학자로서 시작해 영웅으로서 끝낸다.</li>
        <li><b>동어 변화 반복</b>(한 낱말을 다른 형태로 되풀이함): ${la("rectumque cursum recta gubernacula")}.</li>
        <li><b>수사 반복</b>: ${la("iam … iam … iam")}(11절), 비교급 ${la("calidior et densior")}와 함께 위험이 한 걸음씩 좁혀 온다.</li>
        <li>그의 좌우명 ${la("Fortes fortuna iuvat")}는 속담이다(테렌티우스 등에 나온다): 운명은 대담한 자를 돕는다.</li>
      </ul>
      <p>학자는 끝까지 학자다: 배를 타고 들어가는 동안에도 ${la("omnes illius mali motus omnes figuras")}를 받아 적게 한다. 한편 화자 플리니우스는 집에 남아 공부하기를 택했다(7절): 6.20에서 중요해지는 세부다.</p>`,
    cam: { target: bayAt(14.3, 40.75, 0), az: 0, el: 62, dist: 42 }, lit: 'elder', look: {}, scene: 'bay',
    fig: "스타비아이로 건너가는 대플리니우스",
  },
  {
    kicker: '2.2', title: "스타비아이: 무너지는 집 안의 침착함", sub: "서간 6.16.13–16",
    body: `
      <p class="lede">At Stabiae the Elder bathes, dines and sleeps, to calm his frightened host. Meanwhile the house is being buried.</p>
      ${P16(13, 16, "한편 베수비오산에서는 아주 넓은 불길과 높은 불이 여러 곳에서 빛나고 있었고, 그 번쩍임과 밝기는 밤의 어둠으로 더 뚜렷해졌다. 그는 두려움을 달래는 약으로 이것이 허둥지둥 달아난 농부들이 남긴 불, 비어 버린 별장이 텅 빈 곳에서 타는 것이라고 계속 말했다. 그러고는 쉬러 가서 완전히 진짜 잠을 잤다. 몸집 때문에 다소 무겁고 큰 그의 숨소리를 문턱을 지나는 사람들이 들을 수 있었기 때문이다. 그러나 그의 거처로 들어가는 안뜰은 어느새 부석이 섞인 재로 채워져 너무 높이 차올라서, 침실에 더 머물면 나갈 길이 막힐 지경이었다. 깨어난 그는 나와 폼포니아누스와, 잠들지 않고 있던 다른 이들에게 합류한다. 그들은 지붕 아래에 머물지 밖을 돌아다닐지 함께 의논한다. 건물이 잦고 거센 진동으로 흔들렸고, 기초에서 뜯겨 나간 듯 이쪽으로 저쪽으로, 또 되돌아 움직이는 것 같았기 때문이다. 반면 탁 트인 하늘 아래에서는 부석이 가볍고 구멍이 많다 해도 떨어지는 것이 두려웠다. 그래도 위험을 견주어 이쪽을 택했는데, 그에게서는 이성이 이성을 이겼고 다른 이들에게서는 두려움이 두려움을 이겼다. 그들은 머리에 베개를 얹고 천으로 묶는다. 이것이 떨어지는 것에 대한 그들의 방비였다.")}
      <p>In the figure the courtyard (red) fills while the Elder sleeps in his bedroom (${la('cubiculum')}): ${la("si longior in cubiculo mora, exitus negaretur")}, a condition with its verb left out of the if-clause (${la('esset')} is understood). Woken, he goes out; the household, pillows tied on their heads (blue), stands in the open under falling pumice.</p>
      <p>Pliny shapes his uncle as a model of Roman <b>calm and self-control</b>: he bathes and dines ${la("aut hilaris aut — quod aeque magnum — similis hilari")}, “either cheerful or (as great a thing) like one cheerful” (6.16.12); he explains away the fires ${la("in remedium formidinis")}; he sleeps ${la("verissimo quidem somno")}, proved by his snoring. Then the sharpest antithesis in the letter, a <b>chiasmus</b>: ${la("apud illum quidem ratio rationem, apud alios timorem timor vicit")}, “with him reason beat reason, with the others fear beat fear.” Same choice, different minds.</p>
      <p>Grammar: ${la("intra tecta subsistant an in aperto vagentur")} is an <b>indirect question</b> (deliberative subjunctives after ${la('consultant')}); ${la("quamquam … casus metuebatur")} is concessive.</p>`,
    cam: { target: [ST.court, 1.2, 0], az: -18, el: 36, dist: 44 }, lit: 'area', look: {}, scene: 'court',
    fig: "차오르는 스타비아이의 안뜰",
  },
  {
    kicker: '2.2', title: "대플리니우스의 죽음", sub: "서간 6.16.17–22",
    body: `
      <p class="lede">다른 곳에서는 날이 새는 때, 스타비아이는 어느 밤보다 더 캄캄하다. 대플리니우스는 해안으로 내려가 천 위에 누웠고, 거기서 숨을 거둔다.</p>
      ${P16(17, 20, "다른 곳에서는 이미 낮이었다. 그곳에는 어느 밤보다 더 검고 더 짙은 밤이 있었으나, 많은 횃불과 여러 불빛이 그것을 깨뜨렸다. 그들은 해안으로 나가 바다가 이제 무엇을 허락하는지 가까이서 보기로 했다. 바다는 여전히 사납고 그들에게 맞서 있었다. 거기서 펼친 천 위에 누운 그는 한 번, 또 한 번 찬물을 달라고 해서 마셨다. 그러자 불길과, 불길을 알리는 유황 냄새가 다른 이들을 달아나게 하고 그를 일으켜 세운다. 어린 노예 둘에게 기대어 그는 일어섰다가 곧바로 쓰러졌는데, 내가 짐작하기로는 더 짙은 연기에 숨이 막히고 기관이 닫혔기 때문이다. 그의 기관은 본래 약하고 좁고 자주 염증이 났다. 날빛이 돌아왔을 때(그가 마지막으로 본 날로부터 셋째 날이었다), 그의 몸은 온전하고 상처 없이 입은 옷 그대로 덮인 채 발견되었다. 죽은 이보다 쉬는 이와 더 닮은 모습이었다.")}
      <p>플리니우스는 절제하며 이야기한다. 대플리니우스는 행동하다 죽지 않고 조용히 죽는다: ${la("innitens servolis duobus assurrexit et statim concidit")}. 플리니우스는 자기 목소리로 원인을 제시한다(${la("ut ego colligo")}, “내가 짐작하기로”): 그는 그곳에 없었고, 그렇게 말한다. 마지막 장면 ${la("habitus corporis quiescenti quam defuncto similior")}는 전날 밤의 침착함으로 돌아간다: 그는 자는 것처럼 보인다.</p>
      <p><b>셋째 날.</b> 로마인은 시작하는 날을 포함해서 셌다: 그가 마지막으로 보인 날로부터 ${la('tertius')}는 우리 셈으로 이틀 뒤다. 그의 시신은 쓰러진 탁 트인 곳에서 발견되었다.</p>
      ${P16(21, 22, "한편 미세눔에서는 어머니와 내가 — 하지만 이것은 역사와 상관없고, 자네는 그의 죽음 말고는 아무것도 알고 싶어 하지 않았네. 그러니 여기서 끝내겠네. 한 가지만 덧붙이겠네: 내가 현장에 있었던 모든 것과 일이 가장 진실하게 기억되는 때에 곧바로 들은 모든 것을 다 옮겼다는 것이네. 가장 중요한 것은 자네가 골라 쓰게. 편지를 쓰는 것과 역사를 쓰는 것은 다르고, 친구에게 쓰는 것과 모두에게 쓰는 것은 다르기 때문이네. 안녕히.")}
      <p>21절은 문장 중간에서 끊긴다(<b>돈절법</b>): ${la("Interim Miseni ego et mater —")}. 플리니우스는 스스로 멈추었고, 타키투스가 더 알려 달라고 청했기에 우리에게 6.20이 있다. 맺음말은 이 기록이 목격자의 것(${la("omnia me quibus interfueram")})임을 옹호하고 역사가에게 넘긴다.</p>`,
    cam: { target: [ST.court + 3, 1, 1.5], az: 24, el: 30, dist: 38 }, lit: 'shore', look: {}, scene: 'court',
    fig: "스타비아이의 해안에서",
  },
  {
    kicker: '2.3', title: "미세눔: 리비우스를 읽는 젊은이", sub: "서간 6.20.1–10",
    body: `
      <p class="lede">Letter 6.20 is Pliny’s own story, and he tells it with an eye on how he looks. While the ground shakes, he sits in the courtyard reading the historian Livy.</p>
      <p>He opens with a quotation from Vergil, Aeneas’s words to Dido as he begins the story of Troy, ${la("Quamquam animus meminisse horret … incipiam")} (<i>Aeneid</i> 2.12–13): the nephew casts himself, faintly ironically, as an epic hero. Earthquakes had shaken the area for days (${la("Campaniae solitus")}); that night they grew so strong ${la("ut non moveri omnia sed verti crederentur")}.</p>
      ${P20(5, 5, "이것을 침착함이라 해야 할지 무모함이라 해야 할지 모르겠네(나는 열여덟 번째 해를 살고 있었으니). 나는 티투스 리비우스의 책을 가져오라 하고, 한가한 듯 읽고, 시작해 둔 발췌까지 한다네. 보게: 얼마 전 스페인에서 삼촌에게 온 삼촌의 친구가, 어머니와 내가 앉아 있고 나는 심지어 책까지 읽고 있는 것을 보더니 어머니의 인내와 나의 무심함을 꾸짖는다. 나는 못지않은 집중으로 계속 책에 매달린다.")}
      <p>${la("agebam enim duodevicensimum annum")}: “I was living my eighteenth year,” that is, he was ${M.AGE}. He leaves the reader to judge: ${la("constantiam … an imprudentiam")}.</p>
      <p>At the first hour of daylight they leave the town, a crowd pressing behind. Then the portents (in the figure): the carts slide in opposite directions on level ground; the sea draws back (blue), stranding sea creatures; and on the other side the black cloud.</p>
      ${P20(9, 9, "게다가 우리는 바다가 제 안으로 빨려 들어가, 말하자면 지진에 밀려 물러나는 것을 보았다. 분명히 해안이 앞으로 나와 있었고 마른 모래 위에 많은 바다 생물을 붙들고 있었다. 반대편에서는 검고 무시무시한 구름이, 꼬이고 떨리는 불길 같은 숨결의 줄기에 찢겨, 긴 불꽃 모양으로 입을 벌리고 있었다. 이것은 번개와 비슷했으나 더 컸다.")}
      <p>The friend from Spain urges them to flee: if his brother (the Elder) is alive he wants them safe; if dead, he wanted them to survive him. They refuse: ${la("non commissuros nos ut de salute illius incerti nostrae consuleremus")}, “we would not allow ourselves, uncertain of his safety, to look after our own,” a result clause after ${la("committere ut")}. <i>Pietas</i> in a sentence.</p>`,
    cam: { target: [ST.flight - 1, 1, -2], az: -12, el: 32, dist: 48 }, lit: 'sea', look: {}, scene: 'flight',
    fig: "미세눔에서 물러난 바다",
  },
  {
    kicker: '2.4', title: "어둠 속의 피난", sub: "서간 6.20.11–20",
    body: `
      <p class="lede">구름이 바다와 도시 위로 내려온다. 플리니우스와 어머니는 길을 벗어나 등불이 꺼진 닫힌 방 같은 어둠 속에 앉는다.</p>
      ${P20(12, 14, "그때 어머니가 어떻게든 달아나라고 빌고, 재촉하고, 명령한다. 젊은이는 할 수 있다고, 자신은 나이와 몸이 무거우니 내 죽음의 원인만 아니라면 잘 죽을 것이라고 했다. 나는 오히려 그녀와 함께가 아니면 살지 않겠다고 말하고, 그녀의 손을 잡아 걸음을 재촉하게 한다. 그녀는 마지못해 따르며 나를 늦추는 자신을 탓한다. 이제 재가 날린다, 아직은 드물지만. 나는 돌아본다: 짙은 어둠이 우리 등 뒤에 닥쳐 있었고, 그것은 땅 위로 급류처럼 쏟아져 우리를 따라오고 있었다. “볼 수 있을 때 비켜 앉읍시다,” 내가 말한다. “길에서 쓰러지고 어둠 속에서 우리와 함께 가는 군중에게 짓밟히지 않도록.” 우리가 겨우 앉았을 때 밤이 왔다: 달이 없거나 구름 낀 밤이 아니라, 닫힌 곳에서 등불을 끈 때와 같았다. 여인들의 비명, 아기들의 울음, 남자들의 고함이 들렸다. 어떤 이는 부모를, 어떤 이는 자식을, 어떤 이는 배우자를 목소리로 찾았고, 목소리로 알아보았다. 어떤 이는 자신의 운명을, 어떤 이는 가족의 운명을 한탄했다. 죽음의 두려움 때문에 죽음을 비는 이들도 있었다.")}
      <p>문체를 읽어 보자:</p>
      <ul>
        <li><b>접속사 생략</b>: ${la("orare hortari iubere")}, 동사 셋에 “그리고”가 없는, 역사적 부정사(빠른 행동을 위해 주동사로 쓴 부정사).</li>
        <li><b>직유</b>: ${la("torrentis modo")}, 구름이 급류처럼 쏟아진다; ${la("non qualis illunis aut nubila, sed qualis in locis clausis lumine exstincto")}, 두 가지 밤에 견준 어둠.</li>
        <li><b>삼항 나열과 수사 반복</b>: ${la("ululatus feminarum, infantum quiritatus, clamores virorum")}; ${la("alii … alii … alii")}; ${la("vocibus requirebant, vocibus noscitabant")}.</li>
        <li><b>역설</b>: ${la("metu mortis mortem precarentur")}.</li>
      </ul>
      <p>어떤 이들은 신들이 떠났고 세상의 마지막 밤이 왔다고 생각했다(6.20.15). 돌아온 빛은 불이었고, 그다음 다시 어둠이었으며, 재는 너무 무거워서 계속 일어서서 털어 내야 했다(6.20.16). 플리니우스는 자신의 유일한 위안을 인정한다: ${la("me cum omnibus, omnia mecum perire")}, “나는 모든 것과 함께, 모든 것은 나와 함께 죽어 간다는 것”(6.20.17).</p>
      ${P20(18, 18, "마침내 그 어둠이 연기나 안개로 흩어지듯 엷어져 사라졌다. 곧 진짜 날빛이 왔고 해도 비쳤지만, 일식 때처럼 으스스한 빛이었다. 아직 떨리는 눈에는 모든 것이 달라져 보였고, 눈이 내린 듯 깊은 재로 덮여 있었다.")}
      <p>그들은 미세눔으로 돌아와 ${la("spe ac metu")}, 희망과 두려움 속에 대플리니우스의 소식을 기다린다. 편지는 타키투스에게 “역사에 어울리지 않는” 이야기, ${la("nequaquam historia digna")}를 건네며 끝난다: 겸손하되, 읽힐 것을 알고 있다.</p>`,
    cam: { target: [ST.flight + 1, 1.5, 0], az: 14, el: 26, dist: 48 }, lit: 'blackcloud', look: {}, scene: 'flight',
    fig: "검은 구름이 그들을 따라온다",
  },
  {
    kicker: '2.4', title: "플리니우스 읽기: 한 문장, 낱말 하나씩", sub: "분사, 절, 그리고 그것들이 매달린 격",
    body: `
      <p class="lede">Pliny packs a scene into one long sentence. Read it by finding the main verb, then attaching everything else to it by its ending.</p>
      ${P16(11, 11, '')}
      <p>The figure takes the last sentence of 6.16.11 as tiles:</p>
      <ul>
        <li>The main verb is ${la('inquit')}, “he says.” Its subject, the Elder, is unnamed but described by the <b>participle</b> ${la("Cunctatus")} (red arch), from the deponent ${la('cunctor')}: “having hesitated”.</li>
        <li>${la("an retro flecteret")}: an <b>indirect question</b> after hesitating, imperfect subjunctive, “whether he should turn back”.</li>
        <li>${la("gubernatori … monenti")} (blue arch): dative noun and present participle, “to the helmsman advising,” wrapped round what he advised: ${la("ut ita faceret")}, an <b>indirect command</b>.</li>
        <li>Then the direct speech: a proverb, ${la("Fortes fortuna iuvat")}, and an imperative, ${la('pete')}.</li>
      </ul>
      <p>${M.G11_EN} (${AT})</p>
      <p>The constructions the exam asks about most in these letters:</p>
      <ul>
        <li><b>Ablative absolute</b>: ${la("profecto avunculo")} (6.20.2), “my uncle having set out”; ${la("lumine exstincto")} (6.20.14), “the light put out.”</li>
        <li><b>Indirect statement</b>: ${la("Vesuvium fuisse postea cognitum est")} (6.16.5), accusative + infinitive after a verb of knowing.</li>
        <li><b>Cum clauses</b>: ${la("cum maxime vera memorantur")} (6.16.22).</li>
        <li><b>Purpose and result</b>: ${la("ut … leniret")} (6.16.12), purpose; ${la("ita … ut … crederentur")} (6.20.3), result, signalled by ${la('ita')}.</li>
        <li><b>Gerundive</b>: ${la("scribenda … legenda")} (6.16.3), “things to be written, to be read”.</li>
      </ul>`,
    cam: { target: [ST.grammar - 1.5, 1.6, 0], az: 0, el: 30, dist: 48 }, lit: 'dative', look: {}, scene: 'grammar',
    fig: "6.16.11, 낱말 하나씩",
  },
];

const n0 = n => String(n);
export const PLATES = {
  bay: { text: "나폴리만: 미세눔 곶과 소렌토 반도 사이의 만. 플리니우스는 그 해안의 굽은 선을 sinus라고 부른다.", facts: () => [["미세눔에서 스타비아이까지", `직선으로 약 ${M.CROSS_KM}km`], ["미세눔에서 베수비오까지", `약 ${M.VESUV_KM} km`]] },
  land: { text: "캄파니아 해안, 오늘날의 해안선을 단순화함. 기원후 79년에는 헤르쿨라네움과 폼페이 근처의 해안이 더 안쪽에 있었고, 분출이 이를 바깥으로 밀어냈다.", facts: () => [] },
  vesuvius: { text: "만을 둘러싼 땅의 한가운데 가까이 있어 거의 어디서나 보이는 베수비오. 그 기둥은 자라나는 모습으로 그렸다.", facts: () => [['date', `기원후 79년 8월 ${M.DATE}일 (사본들)`]] },
  places: { text: "만의 도시들: 북쪽의 미세눔(함대), 푸테올리, 네아폴리스; 남쪽과 동쪽의 묻혀 버린 헤르쿨라네움, 폼페이, 스타비아이.", facts: () => [] },
  elder: { text: "대플리니우스의 항로: 만을 가로질러 산 아래 해안으로 향했다가, 해안이 막히자 남쪽 스타비아이로.", facts: () => [['ships', 'quadriremes'], ['motto', "Fortes fortuna iuvat"]] },
  nephew: { text: "조카의 피난: 어머니와 함께 미세눔을 떠나, 어둠 속에서 군중을 피해 길을 벗어난다.", facts: () => [['age', n0(M.AGE)]] },
  letter: { text: "편지 6.16: 절마다 막대 하나, 낱말 수만큼의 길이.", facts: () => [['sections', n0(M.nSec(M.L16))], ['words', n0(M.total(M.WORDS16))]] },
  frame: { text: "틀: 플리니우스는 타키투스가 청했기에, 삼촌이 타키투스의 역사 속에서 살도록 쓴다.", facts: () => [['to', "타키투스"], ['22', "aliud est enim epistulam aliud historiam"]] },
  narrative: { text: "서사: 일곱 번째 시의 구름에서 셋째 날 발견된 시신까지.", facts: () => [['sections', '4-20']] },
  mountain: { text: "미세눔에서 본 베수비오: 아직 아무도 이름을 댈 수 없는 산에서 구름이 솟았다.", facts: () => [] },
  cloud: { text: "소나무 같은 구름: 긴 줄기, 그다음 옆으로 퍼지고 엷어지는 가지(6.16.5-6).", facts: s => [['shape', M.cloudU(M.U(s, 'cloud')).crown > 0.5 ? 'spreading' : 'rising']] },
  ash: { text: "구름에서 떨어지는 재와 부석: 흙을 실었는가 재를 실었는가에 따라 희거나 더럽고 얼룩져 있다.", facts: () => [] },
  hours: { text: "로마의 하루: 낮 열두 시간, 여름이 겨울보다 길다. 일곱 번째는 정오에 시작했다.", facts: () => [["낮, 8월 24일", `${f1h(M.DAY_H)} h`], ["로마의 한 시간", `약 ${Math.round(M.HOUR_MIN)}분`]] },
  villa: { text: "스타비아이의 폼포니아누스의 집: 안뜰(area)에 면한 침실(cubiculum).", facts: () => [] },
  sleeper: { text: "잠든 대플리니우스: 문가에서 들리는 무거운 숨소리(6.16.13).", facts: () => [] },
  area: { text: "침실 문이 막힐 때까지 재와 부석으로 차오르는 안뜰(6.16.14).", facts: s => [['ash', `${Math.round(100 * M.courtU(M.U(s, 'court')).fill)}% 도달`]] },
  others: { text: "탁 트인 곳에서 식구들이 떨어지는 부석에 맞서 천으로 베개를 묶는다(6.16.16).", facts: () => [] },
  shore: { text: "해안: 대플리니우스가 천 위에 눕고, 찬물을 마시고, 노예 둘에게 기대어 일어섰다가 쓰러진다(6.16.18-19).", facts: () => [['slaves', n0(M.SLAVES)], ['found', (M.FOUND === 3 ? "사흘째 날(첫날 포함)" : `${M.FOUND}일째 날(첫날 포함)`)]] },
  sulfur: { text: "불길과 그것을 알리는 유황 냄새가 다른 이들을 달아나게 한다(6.16.18).", facts: () => [] },
  road: { text: "미세눔을 빠져나가는 길, 건물을 지나자 가족이 멈춰 서는 곳(6.20.8).", facts: () => [] },
  sea: { text: "빨려 들어간 바다, 앞으로 나온 해안, 마른 모래 위에 남은 바다 생물(6.20.9).", facts: () => [] },
  family: { text: "플리니우스와 어머니: 그녀는 자신을 두고 가라고 재촉하고, 그는 그녀의 손을 잡아 더 빨리 걷게 한다(6.20.12).", facts: () => [["그의 나이", n0(M.AGE)]] },
  crowd: { text: "가족을 따라오는 군중, 자기 계획보다 남의 계획을 택한다(6.20.7).", facts: () => [] },
  carts: { text: "평지에서 서로 반대 방향으로 달리는 수레, 돌로 괴어도 가만히 서 있지 않는다(6.20.8).", facts: () => [] },
  blackcloud: { text: "땅 위로 급류처럼 쏟아진 검은 구름(6.20.13), 그다음 등불이 꺼진 닫힌 방 같은 어둠(6.20.14).", facts: () => [] },
  line11: { text: "낱말 타일로 본 편지 6.16.11: 항해의 끝.", facts: () => [['translation', M.G11_EN]] },
  subject: { text: "Cunctatus: 형상 동사의 완료 분사로, 뜻은 능동이며 inquit의 주어를 묘사한다.", facts: () => [] },
  dative: { text: "gubernatori … monenti: 단수 여격, 명사와 그 분사가 간접 명령 ut ita faceret를 둘러싼다.", facts: () => [] },
};
function f1h(x) { return x.toFixed(1); }
