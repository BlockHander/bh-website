// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library, pliny.ep6, ep7, ep10); every English translation is written
// for Atlas, literal enough to check word by word, and says so. Numbers come from model.js.
import * as M from './model.js';
import { ST, geoAt } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "譯文為 Atlas 所撰。";
const n0 = n => n.toLocaleString('en-US');
// sections a-b of a letter as a prose passage with section numbers, then an Atlas translation
const prose = (l, a, b, en) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${M.sec(l, a, b).map(x => `<sup>${x.n}</sup> ${x.text}`).join(' ')}</blockquote>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(`普林尼，《<i>書信集</i>》${l}.${a}${b > a ? `–${b}` : ''}（拉丁文圖書館）。${AT}`)}`;
const la = t => `<span class="la"><i>${t}</i></span>`;

export const PAGES = [
  {
    kicker: "第 3 章", title: "普林尼：鬼魂、圖拉真與卡爾普尼婭", sub: "書信 7.27、10.5–7、10.37、10.90、6.4 與 6.7",
    body: `
      <p class="lede">Pliny the Younger published nine books of letters to his friends, and a tenth book of letters to and from the emperor Trajan was published with them. This chapter reads the rest of his required letters: a ghost story, three pieces of government business, and two love letters.</p>
      <p>Pliny (61–c. 113 CE) was a lawyer, senator and consul. Near the end of his life Trajan sent him to govern <b>Bithynia-Pontus</b> (red on the map), on the south shore of the Black Sea, from ${M.GOVERNOR[0]} to ${M.GOVERNOR[1]} CE. From there he wrote to Trajan about everything: buildings, fires, money, Christians, and favors for his friends. Trajan answered, briefly.</p>
      <p>The letters move around the Roman world: Athens and Carthage in the ghost letter (7.27), Nicomedia and Sinope in the letters on aqueducts (10.37, 10.90), Alexandria in the letters on his doctor’s citizenship (10.5–7), and Campania, where his wife Calpurnia was recovering, in the letters to her (6.4, 6.7).</p>
      <p>As in Unit 2, read them as <b>literary</b> letters: Pliny revised and published his own correspondence. Even a request to the emperor is shaped to show its writer as loyal, careful and grateful, and a ghost story is shaped as a philosophical question to a learned friend.</p>
      <p>This is CED Unit 3. Its Reading 3.3 is a Teacher’s Choice prose reading; the first chapter of this book reads prose at sight.</p>`,
    cam: { target: geoAt(23, 38.5, 0), az: 0, el: 64, dist: 60 }, lit: 'province', look: {}, scene: 'map',
    fig: "書信中的地點",
  },
  {
    kicker: '3.1', title: "鬼魂存在嗎？庫爾提烏斯·魯弗斯", sub: "書信 7.27.1–4",
    body: `
      <p class="lede">Pliny writes to his friend Sura with a question: do ghosts (${la('phantasmata')}) have their own form and power, or do they take shape only from our fear?</p>
      ${prose('7.27', 1, 1, "閒暇給了我學習的機會，也給了你教導的機會。所以我非常想知道，你是否認為鬼魂存在，並且有自己的形體和某種神力，還是它們空洞虛幻，只是從我們的恐懼中得到形象。")}
      <p>His first evidence is a story about Curtius Rufus, a man who later rose to govern Africa. When he was still poor and unknown, walking in a colonnade at dusk, a woman’s figure appeared to him, larger and lovelier than human:</p>
      ${prose('7.27', 2, 3, "她對嚇壞了的他說，她是非洲，是來預告未來的：他將前往羅馬並擔任官職，甚至會帶著最高權力回到同一個行省，並死在那裡。一切都應驗了。")}
      <p>The figure follows the prophecy: the towering figure (blue) and the four things she foretold (red), each fulfilled: ${la("Facta sunt omnia")}. When Curtius later fell ill in Africa, he judged the future by the past and gave up hope, though none of his people despaired.</p>
      <p>Look at the grammar of a prophecy: <b>indirect statement</b> after ${la('dixit')}, with future infinitives: ${la('iturum')} (= ${la("iturum esse")}), ${la('gesturum')}, ${la('reversurum')}, ${la('moriturum')}. Omens and portents mattered to Romans; Pliny presents them as evidence to be weighed.</p>`,
    cam: { target: [ST.africa + 1.6, 3, 0], az: 0, el: 12, dist: 51 }, lit: 'prophecy', look: {}, scene: 'africa',
    fig: "非洲預言他的未來",
  },
  {
    kicker: '3.1', title: "雅典的鬧鬼房子", sub: "書信 7.27.5–8",
    body: `
      <p class="lede">普林尼說，第二個故事更可怕：雅典有一棟沒有人能住的房子。</p>
      ${prose('7.27', 5, 5, "雅典有一棟寬敞而容量大的房子，但名聲不好，而且致命。在夜晚的寂靜中，傳來鐵器的聲音，如果你更仔細地聽，還有鎖鏈的叮噹聲，起初從較遠的地方，接著從很近的地方傳來：不久，一個幽靈出現了，是個因消瘦和骯髒而憔悴不堪的老人，鬍鬚很長，頭髮倒豎；他的腿上戴著腳鐐，手上拖著鎖鏈，並搖晃著它們。")}
      <p>這棟房子以低得可疑的價格出售或出租，哲學家<b>雅典諾多羅斯</b>（圖中的紅色）還是租下了它，${la("immo tanto magis")}，甚至更加積極。他在房子的前部放了一張躺椅，要了書寫板、鐵筆和燈，讓僕人們都到內室去，然後開始寫作，這樣空閒的心思就不會憑空編出恐懼。</p>
      ${prose('7.27', 8, 8, "起初，和到處一樣，是夜晚的寂靜；然後鐵器被敲響，鎖鏈被移動。他不抬眼，不放下鐵筆，而是堅定心志，把它擋在耳朵之外。接著，喧鬧聲越來越響，越來越近，一會兒聽起來像在門檻上，一會兒又像在門檻內。他回頭，看見並認出了別人向他描述過的那個身影。")}
      <p>注意<b>歷史不定式</b>（${la("concuti, moveri, tollere, remittere, offirmare, crebrescere, adventare")}）：把不定式當作主要動詞，使動作顯得急促。還有聲音的層層推進：${la("longius primo, deinde e proximo")}、${la("iam ut in limine, iam ut intra limen")}。普林尼講鬼故事，就是照鬼故事應有的方式，慢慢地逼近。</p>`,
    cam: { target: [ST.house - 1, 1, 0], az: 0, el: 52, dist: 36 }, lit: 'athenodorus', look: {}, scene: 'house',
    fig: "雅典諾多羅斯在他的書寫板前",
  },
  {
    kicker: '3.2', title: "鬼魂帶路", sub: "書信 7.27.9–11",
    body: `
      <p class="lede">鬼魂招手；雅典諾多羅斯示意它等一等，繼續寫作。當它在他頭頂上搖響鎖鏈時，他拿起燈跟了上去。</p>
      ${prose('7.27', 9, 11, "它站著，像在召喚人似的用手指招手。他則用手示意它稍等一下，又俯身繼續寫他的蠟板和鐵筆。它在寫字的人頭頂上搖響鎖鏈。他回頭一看：它又像先前一樣在招手，他毫不遲疑地拿起燈跟了上去。它邁著緩慢的步子，好像被鎖鏈壓得很沉重。它轉進房子的庭院後，突然消失，丟下了它的同伴。被丟下的他拔了一些草和葉子，放在那個地方作為記號。第二天，他去見官員，建議他們下令挖開那個地方。人們找到了被鎖鏈纏繞住的骸骨，那具屍體被歲月和泥土腐蝕後，只把赤裸、被蝕空的骨頭留在鎖鏈裡；骨頭被收集起來，由公家出資安葬。亡靈依禮得到安置之後，這房子就再沒有被它們纏擾。")}
      <p>圖中跟隨這段行走：鬼魂（藍色）從房子前部帶路到庭院，消失，然後骸骨被挖出。這個故事建立在一種羅馬人的信念上：沒有得到適當安葬的死者無法安息（${la("rite conditis manibus")}，亡靈依禮安葬之後）。雅典諾多羅斯的鎮定正是重點：哲學家用理性面對恐怖，並解決了它。</p>
      <p>要留意的文法：<b>獨立奪格</b>（${la("rite conditis manibus")}）；跨越整個句子與名詞一致的分詞（${la("ossa inserta catenis et implicita")}）；以及完成式與生動的現在時之間的轉換（${la("stabat … significat … insonabat … respicit")}）。</p>`,
    cam: { target: [ST.house + 0.6, 1, 0], az: 10, el: 48, dist: 39 }, lit: 'area', look: {}, scene: 'house',
    fig: "從前廳到庭院",
  },
  {
    kicker: '3.2', title: "剪髮，與躲過的危險", sub: "書信 7.27.12–16",
    body: `
      <p class="lede">Pliny ends with something he can vouch for himself: twice, in his own household, someone woke to find his hair cut in the night.</p>
      ${prose('7.27', 12, 12, "這些事，我相信那些斷言它們的人；這一件，我可以向別人斷言。我有一個被釋奴，不是沒有學問的人。他的弟弟和他睡在同一張床上。他覺得看見有人坐在榻上，把刀片貼近他的頭，甚至從頭頂剪下頭髮。天亮時，他自己頭頂周圍被剃了，頭髮就散落在那裡被人發現。")}
      <p>A short time later a slave boy sleeping with the others in the pages’ quarters says two figures in white tunics came in through the windows, cut his hair and left. Nothing followed, says Pliny, except perhaps that he was not put on trial, as he would have been if Domitian, under whom this happened, had lived longer: a charge against him was found in Domitian’s desk. Since defendants let their hair grow, the cutting may have been a sign that the danger had passed.</p>
      <p>Domitian (emperor 81–96 CE) executed several senators; Pliny’s letters often look back on his reign as a time of terror. The letter ends where it began, with a request: ${la("Proinde rogo, eruditionem tuam intendas")}, “so I ask you to apply your learning,” and to argue both sides if he likes, but to come down on one, ${la("ne me suspensum incertumque dimittas")}, “so that you do not send me away doubtful and uncertain.”</p>
      <p><i>On the exam:</i> the structure of 7.27 is a good short-essay topic: a question, three stories ordered from report to personal experience, and a return to the question.</p>`,
    cam: { target: [ST.hair + 1.2, 0.8, 0], az: 0, el: 40, dist: 27 }, lit: 'hair', look: {}, scene: 'hair',
    fig: "夜裡被剪掉的頭髮",
  },
  {
    kicker: '3.4', title: "尼科米底亞和錫諾普的水道", sub: "書信 10.37 和 10.90",
    body: `
      <p class="lede">As governor, Pliny found cities wasting money on public works. Nicomedia, his capital, had paid for two aqueducts and had no water.</p>
      ${prose('10.37', 1, 2, "主人啊，尼科米底亞人在一條水道上花了 3,318,000 塞斯特提烏斯；它沒有完工就被擱置，甚至被拆毀；他們又在另一條水道上花了 200,000。這條也被放棄了，現在需要新的開支，好讓那些把這麼多錢白白浪費掉的人有水可用。我親自去到一處非常純淨的泉源，似乎應該把水從那裡引來，就像一開始試過的那樣，用拱形工程，這樣水才不會只到達城裡平坦低窪的地方。還有極少幾座拱門仍然屹立：也有一些可以用從先前工程拆下來的方石重新築起；我認為，有一部分將必須用磚來做，因為那樣既更容易又更便宜。")}
      <p>The figure builds Pliny’s plan: water from a spring on high ground, carried on arches (${la("arcuato opere")}) so it can reach the high parts of the city. ${M.STANDING} arches still stand in squared stone; the rest rise again in brick (red), ${la("et facilius et vilius")}. Read the sums as editors read Pliny’s barred numerals: ${n0(M.NICO.first)} sesterces and ${n0(M.NICO.second)} more, ${n0(M.NICO_TOTAL)} in all, for nothing. He asks Trajan to send an ${la('aquilex')} (water engineer) or an ${la('architectus')} so it doesn’t happen again, and closes with flattery: the work’s usefulness and beauty would be worthy of Trajan’s age (Trajan’s building programs).</p>
      ${prose('10.90', 1, 2, "主人啊，錫諾普人缺水；看來可以從第十六個里程碑處引來良好而充足的水。但是剛離開水源，有一段稍多於一千步長的地方令人起疑，而且很鬆軟，我已經下令暫時以少量花費去勘查，看它能否承受並支撐這項工程。經我們用心籌集的款項不會缺少，只要你，主人，肯為這個非常乾渴的殖民市的健康和愉悅恩准這類工程。")}
      <p>The numbers: water from the ${M.SINOPE_MILES}th milestone, ${M.SINOPE_MILES} Roman miles (a mile is ${n0(M.MILE_PACES)} paces, a pace ${M.PACE_FT} Roman feet), and a stretch of soft ground of a little over ${n0(M.SOFT_PACES)} paces. Pliny is careful: he tests the ground ${la("modico impendio")}, at small cost, before asking. Compare the tone of the two letters: Nicomedia’s waste is criticized; Sinope is ${la("valde sitientis coloniae")}, a very thirsty colony.</p>`,
    cam: { target: [ST.aqueduct - 1, 3, 0], az: -14, el: 14, dist: 51 }, lit: 'arches', look: {}, scene: 'aqueduct',
    fig: "石拱與磚拱",
  },
  {
    kicker: '3.5', title: "給普林尼醫生的公民權", sub: "書信 10.5、10.6 和 10.7",
    body: `
      <p class="lede">Pliny asks Trajan to make his doctor a Roman citizen, discovers he has done it in the wrong order, and asks again.</p>
      ${prose('10.5', 1, 2, "主人啊，去年，我被一場非常嚴重的疾病折磨，以致有生命危險，我請了一位醫生；對於他的關懷與用心，我只能靠你恩惠的賜予才能報以同等的感謝。所以我請求你賜給他羅馬公民權。因為他是外邦人的身分，由一位外邦女子釋放。他名叫哈波克拉斯；他的女主人是泰奧之女特爾穆提斯，她已經去世很久了。")}
      <p>Trajan grants it. Then the problem (10.6): when Pliny sent Harpocras’s age and property, experts told him that, as an <b>Egyptian</b>, Harpocras should first have received <b>Alexandrian citizenship</b>, and only then Roman. Pliny admits his ignorance (he thought there was no difference between Egyptians and other foreigners) and asks for both. Trajan replies (10.7):</p>
      ${prose('10.7', 1, 1, "我已經決定，依照歷任皇帝的慣例，不輕易授予亞歷山大城公民權。但既然你已經為你的醫生哈波克拉斯爭取到羅馬公民權，我也不忍心拒絕你的這項請求。你得讓我知道他來自哪一個州區，這樣我就可以寫一封信給你，轉給我的朋友、埃及長官龐培烏斯·普蘭塔。")}
      <p>The figure shows the steps: a freedman of a foreign (non-citizen) patroness, then Alexandrian citizen (blue), then Roman citizen (red). Citizenship brought rights: a legal trial, the vote, office for men. Manumission could lead to it; most enslaved people were never freed. The letters are also a picture of <b>patronage</b>: Pliny repays his doctor with the emperor’s favor, and Trajan grants what Pliny asks because it is Pliny who asks.</p>`,
    cam: { target: [ST.ladder, 2, 0], az: -10, el: 14, dist: 39 }, lit: 'steps', look: {}, scene: 'ladder',
    fig: "先是亞歷山大城公民，再是羅馬公民",
  },
  {
    kicker: '3.6', title: "給卡爾普尼婭的信", sub: "書信 6.4 和 6.7",
    body: `
      <p class="lede">Pliny’s wife Calpurnia, much younger than he, has gone to Campania to recover from an illness. He cannot go with her.</p>
      ${prose('6.4', 4, 5, "但現在，你不在身邊，又加上你的病情，這種想法用一種不確定、多變的焦慮嚇著我。我什麼都怕，什麼都想像，而且依照害怕的人的天性，我偏偏編造出那些我最厭惡的事。所以我更急切地請求你，每天寫一封，甚至兩封信，來安撫我的恐懼。因為我讀信的時候會比較安心，而一讀完，我又會立刻害怕起來。")}
      <p>Look at the style of feeling: the <b>parallelism</b> and <b>anaphora</b> of ${la("Vereor omnia, imaginor omnia")}; the paradox that ends the letter, calm only while reading, afraid again once he has read (${la("Ero enim securior dum lego, statimque timebo cum legero")}), with the future perfect ${la('legero')}.</p>
      ${prose('6.7', 1, 3, "你寫道，我不在身邊讓你相當難受，你只有一個安慰，就是用我的書來代替我，甚至常常把它們放在我的位置上。你想念我，我很高興；你在這些安慰中得到慰藉，我也很高興；我則反過來一遍又一遍地讀你的信，一次又一次地把它們拿在手裡，彷彿是新的一樣。但這讓我對你的思念燒得更旺：因為一個人的信裡有這麼多溫柔，她的談話裡又該有多麼甜蜜！不過，請你盡可能頻繁地寫信，雖然這讓我又喜悅又痛苦。")}
      <p>In the figure, letters cross between them, red from Pliny and blue from Calpurnia: he asks for up to ${M.PER_DAY} a day. In 6.7 she holds his books (${la("libellos meos")}) in his place. Notice the tender diminutive ${la('corpusculo')} (6.4.2) and the closing paradox ${la("ita me delectet ut torqueat")}, a <b>result clause</b>: it delights him so much that it torments him.</p>
      <p>These are also published letters, and they show Pliny as a devoted husband, an ideal Roman marriage of affection. The CED asks you to think about Roman women’s lives here: what do we learn about Calpurnia only through what he says?</p>`,
    cam: { target: [ST.letters, 2.4, 0], az: 0, el: 14, dist: 45 }, lit: 'epistulae', look: {}, scene: 'letters',
    fig: "往來的書信",
  },
];

export const PLATES = {
  province: { text: "比提尼亞-本都，普林尼的行省，位於黑海南岸，現在在土耳其。", facts: () => [['governor', `西元 ${M.GOVERNOR[0]}-${M.GOVERNOR[1]} 年`]] },
  places: { text: "書信中的地點：羅馬（圖拉真）、尼科米底亞和錫諾普（水道）、雅典和迦太基（7.27）、亞歷山大城（哈波克拉斯）。", facts: () => M.PLACES.map(p => [p.name, p.role]) },
  curtius: { text: "庫爾提烏斯·魯弗斯，那個身影出現時貧窮無名，後來成為非洲總督。", facts: () => [] },
  africa: { text: "那個身影：「Africam se futurorum praenuntiam dixit」，她說自己是非洲，是來預告未來的。", facts: () => [] },
  prophecy: { text: "她所預言的事，一件接一件都應驗了：「Facta sunt omnia.」", facts: () => M.PROPHECY.map((p, k) => [String(k + 1), p]) },
  house: { text: "雅典的房子平面圖：房間圍著一個庭院。", facts: () => [] },
  area: { text: "鬼魂消失、骸骨被發現的庭院。", facts: () => [] },
  athenodorus: { text: "哲學家雅典諾多羅斯，為了不讓心思憑空編出恐懼而寫作（7.27.7）。", facts: () => [] },
  ghost: { text: "idolon：一個戴著鎖鏈的老人，用手指招手。", facts: () => [['beckons', String(M.BECKONS)]] },
  sleepers: { text: "被釋奴的弟弟和那個奴隸男孩，各自在夜裡被剃了頭髮（7.27.12-13）。", facts: () => [] },
  hair: { text: "被剪下的頭髮，在黎明時被發現（7.27.12-13）。", facts: () => [] },
  scrinium: { text: "圖密善的書桌，人們在那裡發現了一份對普林尼的指控（7.27.14）。", facts: () => [] },
  spring: { text: "純淨的泉源，高度足以讓水送到上城。", facts: () => [] },
  arches: { text: "拱門：少數仍然用方石屹立，其餘將用磚建造，更容易也更便宜（10.37.2）。", facts: () => [['standing', String(M.STANDING)], ['spent', `${n0(M.NICO_TOTAL)} sesterces`]] },
  channel: { text: "拱門頂上的水道輸送著水。", facts: () => [["錫諾普", `${M.SINOPE_MILES} miles`]] },
  steps: { text: "哈波克拉斯的道路：由外邦女子釋放，然後成為亞歷山大城公民，再成為羅馬公民。", facts: () => M.STEPS.map(t => [t.note, t.name]) },
  harpocras: { text: "哈波克拉斯，普林尼的醫生（iatraliptes），一位埃及的被釋奴。", facts: () => [] },
  pliny: { text: "普林尼，因公務被留在羅馬。", facts: () => [] },
  calpurnia: { text: "卡爾普尼婭，在坎帕尼亞休養。", facts: () => [] },
  epistulae: { text: "往來的書信：他請求每天寫一封，甚至兩封（6.4.5）。", facts: () => [["一天", `往上到 ${M.PER_DAY}`]] },
  libelli: { text: "他的書，她用來代替他（6.7.1）。", facts: () => [] },
};
