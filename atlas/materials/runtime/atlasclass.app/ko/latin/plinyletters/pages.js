// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library, pliny.ep6, ep7, ep10); every English translation is written
// for Atlas, literal enough to check word by word, and says so. Numbers come from model.js.
import * as M from './model.js';
import { ST, geoAt } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Atlas를 위해 쓴 번역.";
const n0 = n => n.toLocaleString('en-US');
// sections a-b of a letter as a prose passage with section numbers, then an Atlas translation
const prose = (l, a, b, en) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${M.sec(l, a, b).map(x => `<sup>${x.n}</sup> ${x.text}`).join(' ')}</blockquote>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(`플리니우스, <i>서간집</i> ${l}.${a}${b > a ? `–${b}` : ''} (The Latin Library). ${AT}`)}`;
const la = t => `<span class="la"><i>${t}</i></span>`;

export const PAGES = [
  {
    kicker: "3장", title: "플리니우스: 유령, 트라야누스, 칼푸르니아", sub: "서간 7.27, 10.5–7, 10.37, 10.90, 6.4, 6.7",
    body: `
      <p class="lede">Pliny the Younger published nine books of letters to his friends, and a tenth book of letters to and from the emperor Trajan was published with them. This chapter reads the rest of his required letters: a ghost story, three pieces of government business, and two love letters.</p>
      <p>Pliny (61–c. 113 CE) was a lawyer, senator and consul. Near the end of his life Trajan sent him to govern <b>Bithynia-Pontus</b> (red on the map), on the south shore of the Black Sea, from ${M.GOVERNOR[0]} to ${M.GOVERNOR[1]} CE. From there he wrote to Trajan about everything: buildings, fires, money, Christians, and favors for his friends. Trajan answered, briefly.</p>
      <p>The letters move around the Roman world: Athens and Carthage in the ghost letter (7.27), Nicomedia and Sinope in the letters on aqueducts (10.37, 10.90), Alexandria in the letters on his doctor’s citizenship (10.5–7), and Campania, where his wife Calpurnia was recovering, in the letters to her (6.4, 6.7).</p>
      <p>As in Unit 2, read them as <b>literary</b> letters: Pliny revised and published his own correspondence. Even a request to the emperor is shaped to show its writer as loyal, careful and grateful, and a ghost story is shaped as a philosophical question to a learned friend.</p>
      <p>This is CED Unit 3. Its Reading 3.3 is a Teacher’s Choice prose reading; the first chapter of this book reads prose at sight.</p>`,
    cam: { target: geoAt(23, 38.5, 0), az: 0, el: 64, dist: 60 }, lit: 'province', look: {}, scene: 'map',
    fig: "편지의 장소들",
  },
  {
    kicker: '3.1', title: "유령은 존재하는가? 쿠르티우스 루푸스", sub: "서간 7.27.1–4",
    body: `
      <p class="lede">Pliny writes to his friend Sura with a question: do ghosts (${la('phantasmata')}) have their own form and power, or do they take shape only from our fear?</p>
      ${prose('7.27', 1, 1, "한가한 시간은 내게 배울 기회를, 자네에게 가르칠 기회를 주네. 그래서 나는 자네가 유령이 존재하고 제 나름의 형태와 어떤 신적인 힘을 가졌다고 생각하는지, 아니면 허황되고 실체 없이 우리의 두려움에서 모양을 얻는다고 생각하는지 무척 알고 싶네.")}
      <p>His first evidence is a story about Curtius Rufus, a man who later rose to govern Africa. When he was still poor and unknown, walking in a colonnade at dusk, a woman’s figure appeared to him, larger and lovelier than human:</p>
      ${prose('7.27', 2, 3, "그녀는 겁에 질린 그에게 자신이 아프리카라고 말하며 미래를 예언했다: 그는 로마에 가서 관직을 맡을 것이고, 최고 권한을 쥐고 같은 속주로 돌아올 것이며, 거기서 죽으리라는 것이었다. 모든 것이 이루어졌다.")}
      <p>The figure follows the prophecy: the towering figure (blue) and the four things she foretold (red), each fulfilled: ${la("Facta sunt omnia")}. When Curtius later fell ill in Africa, he judged the future by the past and gave up hope, though none of his people despaired.</p>
      <p>Look at the grammar of a prophecy: <b>indirect statement</b> after ${la('dixit')}, with future infinitives: ${la('iturum')} (= ${la("iturum esse")}), ${la('gesturum')}, ${la('reversurum')}, ${la('moriturum')}. Omens and portents mattered to Romans; Pliny presents them as evidence to be weighed.</p>`,
    cam: { target: [ST.africa + 1.6, 3, 0], az: 0, el: 12, dist: 51 }, lit: 'prophecy', look: {}, scene: 'africa',
    fig: "아프리카가 그의 미래를 예언한다",
  },
  {
    kicker: '3.1', title: "아테네의 유령의 집", sub: "서간 7.27.5–8",
    body: `
      <p class="lede">플리니우스에 따르면 두 번째 이야기가 더 무시무시하다: 아무도 살 수 없던 아테네의 한 집이다.</p>
      ${prose('7.27', 5, 5, "아테네에 널찍하고 넓은 집이 한 채 있었는데, 악명 높고 치명적이었다. 밤의 정적 속에서 쇠 소리가 들렸고, 더 귀를 기울이면 사슬이 철커덕거리는 소리가, 처음에는 멀리서 다음에는 가까이서 들렸다. 곧 유령이 나타났다. 야위고 더러운 늙은이로, 수염이 길고 머리털이 곤두서 있었다. 다리에는 족쇄를, 손에는 사슬을 차고 흔들었다.")}
      <p>집은 수상쩍게 낮은 가격에 팔거나 세를 놓는다고 나와 있었는데, 철학자 <b>아테노도로스</b>(그림에서 빨강)는 그래도 그 집을 얻는다. ${la("immo tanto magis")}, 오히려 더욱더. 그는 집 앞쪽에 침상을 놓게 하고 서판, 철필, 등잔을 달라고 하고는 식구들을 안쪽 방으로 보낸 뒤 글을 쓴다. 한가한 마음이 두려움을 지어내지 않게 하려는 것이다.</p>
      ${prose('7.27', 8, 8, "처음에는 어디서나 그렇듯 밤의 정적이다. 그러다 쇠가 부딪히고 사슬이 움직인다. 그는 눈을 들지 않고 철필을 내려놓지도 않으며, 마음을 다잡아 귀를 막는다. 그러자 소음이 커지고 가까이 다가와, 때로는 문턱에서, 때로는 문 안에서 들리는 듯하다. 그가 돌아보니 들은 대로 묘사된 형상이 보이고, 그는 그것을 알아본다.")}
      <p><b>역사적 부정사</b>(${la("concuti, moveri, tollere, remittere, offirmare, crebrescere, adventare")})에 주목하자: 행동이 달려가듯 이어지게 하려고 부정사를 주동사로 쓴 것이다. 그리고 소리가 쌓이는 방식도: ${la("longius primo, deinde e proximo")}, ${la("iam ut in limine, iam ut intra limen")}. 플리니우스는 유령 이야기를 해야 하는 방식 그대로, 천천히 다가오게 들려준다.</p>`,
    cam: { target: [ST.house - 1, 1, 0], az: 0, el: 52, dist: 36 }, lit: 'athenodorus', look: {}, scene: 'house',
    fig: "서판 앞의 아테노도로스",
  },
  {
    kicker: '3.2', title: "유령이 길을 이끈다", sub: "서간 7.27.9–11",
    body: `
      <p class="lede">유령이 손짓하고, 아테노도로스는 기다리라고 손을 흔들며 계속 글을 쓴다. 유령이 그의 머리 위에서 사슬을 흔들자 그는 등잔을 들고 따라간다.</p>
      ${prose('7.27', 9, 11, "그것은 멈춰 서서 부르는 사람처럼 손가락으로 손짓했다. 그는 이번에는 손으로 잠깐 기다리라고 신호하고는 다시 밀랍 서판과 철필에 몸을 숙였다. 그것이 글 쓰는 이의 머리 위에서 사슬을 흔들었다. 그가 돌아보니 그것은 아까처럼 다시 손짓하고 있었고, 그는 지체 없이 등잔을 들고 따라갔다. 그것은 사슬에 짓눌린 듯 느린 걸음으로 나아갔다. 집의 안뜰로 돌아서자 그것은 갑자기 사라져 동행을 버렸다. 홀로 남은 그는 풀과 잎을 뜯어 그 자리에 표시로 놓았다. 이튿날 그는 관리들을 찾아가 그곳을 파 보라고 명하도록 권한다. 뼈가 발견되는데, 사슬에 묶이고 얽혀 있었다. 시간과 흙에 썩은 몸이 뼈를 사슬 속에 드러내고 갉아먹힌 채 남겨 둔 것이었다. 뼈는 모아져 공금으로 묻혔다. 영혼들이 제대로 안식을 얻은 뒤로 그 집에는 더 이상 유령이 없었다.")}
      <p>그림은 이 걸음을 따라간다: 유령(파랑)이 집 앞쪽에서 안뜰로 이끌고, 사라지고, 뼈가 파헤쳐진다. 이야기는 로마인의 믿음에 달려 있다: 제대로 매장되지 못한 죽은 이는 안식할 수 없다(${la("rite conditis manibus")}, 영혼들이 제대로 묻힌 뒤). 요점은 아테노도로스의 침착함이다: 철학자는 두려움을 이성으로 맞서고, 그것을 해결한다.</p>
      <p>눈여겨볼 문법: <b>탈격 절대 구문</b>(${la("rite conditis manibus")}); 문장 건너편의 명사와 일치하는 분사(${la("ossa inserta catenis et implicita")}); 그리고 완료와 생생한 현재 사이의 전환(${la("stabat … significat … insonabat … respicit")}).</p>`,
    cam: { target: [ST.house + 0.6, 1, 0], az: 10, el: 48, dist: 39 }, lit: 'area', look: {}, scene: 'house',
    fig: "앞방에서 안뜰까지",
  },
  {
    kicker: '3.2', title: "잘린 머리카락, 그리고 피한 위험", sub: "서간 7.27.12–16",
    body: `
      <p class="lede">Pliny ends with something he can vouch for himself: twice, in his own household, someone woke to find his hair cut in the night.</p>
      ${prose('7.27', 12, 12, "그리고 이런 일들은 내가 그렇다고 단언하는 이들의 말에 따라 믿는 것이지만, 이것은 내가 다른 이들에게 단언할 수 있네. 내게는 글을 모르지 않는 해방 노예가 있네. 그의 어린 동생이 같은 침대에서 자고 있었네. 그는 누군가가 침상에 앉아 칼날을 그의 머리에 가져다 대고, 정수리의 머리카락까지 잘라 내는 것을 본 듯했네. 날이 밝자 그는 정수리 둘레가 깎여 있었고, 머리카락이 거기에 떨어져 있는 것이 발견되었네.")}
      <p>A short time later a slave boy sleeping with the others in the pages’ quarters says two figures in white tunics came in through the windows, cut his hair and left. Nothing followed, says Pliny, except perhaps that he was not put on trial, as he would have been if Domitian, under whom this happened, had lived longer: a charge against him was found in Domitian’s desk. Since defendants let their hair grow, the cutting may have been a sign that the danger had passed.</p>
      <p>Domitian (emperor 81–96 CE) executed several senators; Pliny’s letters often look back on his reign as a time of terror. The letter ends where it began, with a request: ${la("Proinde rogo, eruditionem tuam intendas")}, “so I ask you to apply your learning,” and to argue both sides if he likes, but to come down on one, ${la("ne me suspensum incertumque dimittas")}, “so that you do not send me away doubtful and uncertain.”</p>
      <p><i>On the exam:</i> the structure of 7.27 is a good short-essay topic: a question, three stories ordered from report to personal experience, and a return to the question.</p>`,
    cam: { target: [ST.hair + 1.2, 0.8, 0], az: 0, el: 40, dist: 27 }, lit: 'hair', look: {}, scene: 'hair',
    fig: "밤에 잘린 머리카락",
  },
  {
    kicker: '3.4', title: "니코메디아와 시노페의 수로", sub: "서간 10.37과 10.90",
    body: `
      <p class="lede">As governor, Pliny found cities wasting money on public works. Nicomedia, his capital, had paid for two aqueducts and had no water.</p>
      ${prose('10.37', 1, 2, "폐하, 니코메디아 사람들은 수로 하나에 3,318,000세스테르티우스를 썼으나 그것은 미완성으로 남았고 심지어 허물어졌습니다. 또 다른 수로에 다시 200,000이 지출되었습니다. 이것 또한 버려졌고, 그토록 많은 돈을 낭비한 이들이 물을 얻게 하려면 새로운 비용이 필요합니다. 저는 직접 아주 맑은 샘에 가 보았는데, 처음에 시도했듯 아치 구조로 물을 끌어와야 할 것 같았습니다. 그래야 도시의 평평하고 낮은 곳에만 닿지 않게 됩니다. 아치 몇 개는 아직 서 있고, 앞선 공사에서 가져온 다듬은 돌로 몇 개를 더 올릴 수 있으며, 일부는 벽돌로 해야 할 것 같습니다. 그편이 더 쉽고 더 쌉니다.")}
      <p>The figure builds Pliny’s plan: water from a spring on high ground, carried on arches (${la("arcuato opere")}) so it can reach the high parts of the city. ${M.STANDING} arches still stand in squared stone; the rest rise again in brick (red), ${la("et facilius et vilius")}. Read the sums as editors read Pliny’s barred numerals: ${n0(M.NICO.first)} sesterces and ${n0(M.NICO.second)} more, ${n0(M.NICO_TOTAL)} in all, for nothing. He asks Trajan to send an ${la('aquilex')} (water engineer) or an ${la('architectus')} so it doesn’t happen again, and closes with flattery: the work’s usefulness and beauty would be worthy of Trajan’s age (Trajan’s building programs).</p>
      ${prose('10.90', 1, 2, "폐하, 시노페 사람들은 물이 부족합니다. 열여섯 번째 이정표에서 좋고 풍부한 물을 끌어올 수 있을 듯합니다. 그런데 바로 수원지에 천 걸음보다 조금 넘는 길이의, 의심스럽고 무른 곳이 있어서, 그곳이 공사를 받쳐 줄 수 있는지 우선 적은 비용으로 조사하라고 명했습니다. 폐하께서 아주 목마른 식민시의 건강과 즐거움을 위해 이런 종류의 공사를 허락하신다면, 저희의 노력으로 모은 자금은 모자라지 않을 것입니다.")}
      <p>The numbers: water from the ${M.SINOPE_MILES}th milestone, ${M.SINOPE_MILES} Roman miles (a mile is ${n0(M.MILE_PACES)} paces, a pace ${M.PACE_FT} Roman feet), and a stretch of soft ground of a little over ${n0(M.SOFT_PACES)} paces. Pliny is careful: he tests the ground ${la("modico impendio")}, at small cost, before asking. Compare the tone of the two letters: Nicomedia’s waste is criticized; Sinope is ${la("valde sitientis coloniae")}, a very thirsty colony.</p>`,
    cam: { target: [ST.aqueduct - 1, 3, 0], az: -14, el: 14, dist: 51 }, lit: 'arches', look: {}, scene: 'aqueduct',
    fig: "돌과 벽돌로 쌓은 아치",
  },
  {
    kicker: '3.5', title: "플리니우스의 의사를 위한 시민권", sub: "서간 10.5, 10.6, 10.7",
    body: `
      <p class="lede">Pliny asks Trajan to make his doctor a Roman citizen, discovers he has done it in the wrong order, and asks again.</p>
      ${prose('10.5', 1, 2, "폐하, 작년에 저는 목숨이 위태로울 만큼 몹시 심한 병에 시달려 의사를 한 사람 두었습니다. 그의 보살핌과 정성에 보답하려면 폐하의 너그러운 은혜를 통해서만 같은 감사를 돌려줄 수 있습니다. 그래서 그에게 로마 시민권을 내려 주시기를 청합니다. 그는 외국인 신분으로, 외국 여인에게서 해방되었습니다. 이름은 하르포크라스이고, 그의 후견인은 오래전에 세상을 떠난 테온의 딸 테르무티스였습니다.")}
      <p>Trajan grants it. Then the problem (10.6): when Pliny sent Harpocras’s age and property, experts told him that, as an <b>Egyptian</b>, Harpocras should first have received <b>Alexandrian citizenship</b>, and only then Roman. Pliny admits his ignorance (he thought there was no difference between Egyptians and other foreigners) and asks for both. Trajan replies (10.7):</p>
      ${prose('10.7', 1, 1, "나는 역대 황제들의 관례를 따라 알렉산드리아 시민권을 쉽게 주지 않기로 정했네. 그러나 자네가 이미 의사 하르포크라스를 위해 로마 시민권을 얻었으니, 자네의 이 부탁도 차마 거절할 수가 없네. 그가 어느 구역 출신인지 알려 주게. 그러면 이집트 총독인 내 친구 폼페이우스 플란타에게 보낼 편지를 써 주겠네.")}
      <p>The figure shows the steps: a freedman of a foreign (non-citizen) patroness, then Alexandrian citizen (blue), then Roman citizen (red). Citizenship brought rights: a legal trial, the vote, office for men. Manumission could lead to it; most enslaved people were never freed. The letters are also a picture of <b>patronage</b>: Pliny repays his doctor with the emperor’s favor, and Trajan grants what Pliny asks because it is Pliny who asks.</p>`,
    cam: { target: [ST.ladder, 2, 0], az: -10, el: 14, dist: 39 }, lit: 'steps', look: {}, scene: 'ladder',
    fig: "먼저 알렉산드리아, 그다음 로마",
  },
  {
    kicker: '3.6', title: "칼푸르니아에게 보낸 편지", sub: "서간 6.4와 6.7",
    body: `
      <p class="lede">Pliny’s wife Calpurnia, much younger than he, has gone to Campania to recover from an illness. He cannot go with her.</p>
      ${prose('6.4', 4, 5, "그런데 이제 당신의 부재와 병에 대한 생각이 불확실하고 가지가지의 불안으로 나를 겁먹게 하오. 나는 모든 것을 두려워하고 모든 것을 상상하며, 겁먹은 이들의 본성이 그렇듯 가장 두려워하는 바로 그것을 스스로 지어낸다오. 그래서 더욱 절실히 청하오, 날마다 한 통, 아니 두 통의 편지로 내 두려움을 보살펴 주오. 편지를 읽는 동안에는 더 마음이 놓이겠지만, 읽고 나면 곧 다시 두려워질 테니 말이오.")}
      <p>Look at the style of feeling: the <b>parallelism</b> and <b>anaphora</b> of ${la("Vereor omnia, imaginor omnia")}; the paradox that ends the letter, calm only while reading, afraid again once he has read (${la("Ero enim securior dum lego, statimque timebo cum legero")}), with the future perfect ${la('legero')}.</p>
      ${prose('6.7', 1, 3, "당신은 내가 없는 것이 적잖이 마음에 걸린다고, 그리고 위로가 하나 있다고 썼소, 나 대신 내 책들을 손에 들고, 종종 내 자리에 두기까지 한다고. 우리를 그리워한다니 기쁘고, 이런 위로에 기대어 쉰다니 기쁘오. 나도 당신의 편지를 읽고 또 읽으며 새것인 듯 몇 번이고 손에 든다오. 하지만 나는 당신을 향한 그리움으로 더욱 불타오르오. 누군가의 편지에 이토록 달콤함이 있다면 그녀의 대화에는 얼마나 매력이 있겠소! 그래도 가능한 한 자주 써 주오, 이것이 나를 기쁘게 하면서 또 괴롭히기는 하지만.")}
      <p>In the figure, letters cross between them, red from Pliny and blue from Calpurnia: he asks for up to ${M.PER_DAY} a day. In 6.7 she holds his books (${la("libellos meos")}) in his place. Notice the tender diminutive ${la('corpusculo')} (6.4.2) and the closing paradox ${la("ita me delectet ut torqueat")}, a <b>result clause</b>: it delights him so much that it torments him.</p>
      <p>These are also published letters, and they show Pliny as a devoted husband, an ideal Roman marriage of affection. The CED asks you to think about Roman women’s lives here: what do we learn about Calpurnia only through what he says?</p>`,
    cam: { target: [ST.letters, 2.4, 0], az: 0, el: 14, dist: 45 }, lit: 'epistulae', look: {}, scene: 'letters',
    fig: "오가는 편지",
  },
];

export const PLATES = {
  province: { text: "비티니아-폰투스, 흑해 남쪽 해안에 있는 플리니우스의 속주, 지금의 튀르키예.", facts: () => [['governor', `기원후 ${M.GOVERNOR[0]}-${M.GOVERNOR[1]}년`]] },
  places: { text: "편지의 장소들: 로마(트라야누스), 니코메디아와 시노페(수로), 아테네와 카르타고(7.27), 알렉산드리아(하르포크라스).", facts: () => M.PLACES.map(p => [p.name, p.role]) },
  curtius: { text: "형상이 나타났을 때 가난하고 이름 없던 쿠르티우스 루푸스, 훗날 아프리카 총독.", facts: () => [] },
  africa: { text: "형상: “Africam se futurorum praenuntiam dixit”, 그녀는 자신이 아프리카이며 미래를 예언한다고 말했다.", facts: () => [] },
  prophecy: { text: "그녀가 예언한 것, 차례로 모두 실현되었다: “Facta sunt omnia.”", facts: () => M.PROPHECY.map((p, k) => [String(k + 1), p]) },
  house: { text: "아테네의 집, 평면도: 안뜰을 둘러싼 방들.", facts: () => [] },
  area: { text: "유령이 사라지고 뼈가 발견된 안뜰.", facts: () => [] },
  athenodorus: { text: "철학자 아테노도로스, 마음이 두려움을 지어내지 않게 글을 쓴다(7.27.7).", facts: () => [] },
  ghost: { text: "idolon: 사슬에 묶인 노인이 손가락으로 손짓한다.", facts: () => [['beckons', String(M.BECKONS)]] },
  sleepers: { text: "해방 노예의 동생과 노예 소년, 둘 다 밤에 머리카락이 잘렸다(7.27.12-13).", facts: () => [] },
  hair: { text: "새벽에 발견된 잘린 머리카락(7.27.12-13).", facts: () => [] },
  scrinium: { text: "플리니우스에 대한 고발장이 발견된 도미티아누스의 책상(7.27.14).", facts: () => [] },
  spring: { text: "맑은 샘, 물이 윗동네까지 닿을 만큼 높다.", facts: () => [] },
  arches: { text: "아치: 몇 개는 아직 다듬은 돌로 서 있고, 나머지는 더 쉽고 싼 벽돌로 지을 것이다(10.37.2).", facts: () => [['standing', String(M.STANDING)], ['spent', `${n0(M.NICO_TOTAL)} sesterces`]] },
  channel: { text: "아치 위의 수로가 물을 나른다.", facts: () => [["시노페", `${M.SINOPE_MILES} miles`]] },
  steps: { text: "하르포크라스의 길: 외국인 여인에게서 해방되어, 알렉산드리아 시민, 그다음 로마 시민.", facts: () => M.STEPS.map(t => [t.note, t.name]) },
  harpocras: { text: "플리니우스의 의사(iatraliptes) 하르포크라스, 이집트인 해방 노예.", facts: () => [] },
  pliny: { text: "일 때문에 로마에 매인 플리니우스.", facts: () => [] },
  calpurnia: { text: "캄파니아에서 요양하는 칼푸르니아.", facts: () => [] },
  epistulae: { text: "오가는 편지: 그는 하루 한 통, 아니 두 통을 청한다(6.4.5).", facts: () => [["하루", `${M.PER_DAY}까지`]] },
  libelli: { text: "그녀가 그의 자리에 두고 있는 그의 책들(6.7.1).", facts: () => [] },
};
