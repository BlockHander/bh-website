// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library, pliny.ep6, ep7, ep10); every English translation is written
// for Atlas, literal enough to check word by word, and says so. Numbers come from model.js.
import * as M from './model.js';
import { ST, geoAt } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "訳はAtlas用に作成。";
const n0 = n => n.toLocaleString('en-US');
// sections a-b of a letter as a prose passage with section numbers, then an Atlas translation
const prose = (l, a, b, en) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${M.sec(l, a, b).map(x => `<sup>${x.n}</sup> ${x.text}`).join(' ')}</blockquote>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(`プリニウス<i>書簡集</i> ${l}.${a}${b > a ? `–${b}` : ''}(The Latin Library)。${AT}`)}`;
const la = t => `<span class="la"><i>${t}</i></span>`;

export const PAGES = [
  {
    kicker: "第3章", title: "プリニウス: 幽霊、トラヤヌス、カルプルニア", sub: "書簡 7.27、10.5–7、10.37、10.90、6.4、6.7",
    body: `
      <p class="lede">Pliny the Younger published nine books of letters to his friends, and a tenth book of letters to and from the emperor Trajan was published with them. This chapter reads the rest of his required letters: a ghost story, three pieces of government business, and two love letters.</p>
      <p>Pliny (61–c. 113 CE) was a lawyer, senator and consul. Near the end of his life Trajan sent him to govern <b>Bithynia-Pontus</b> (red on the map), on the south shore of the Black Sea, from ${M.GOVERNOR[0]} to ${M.GOVERNOR[1]} CE. From there he wrote to Trajan about everything: buildings, fires, money, Christians, and favors for his friends. Trajan answered, briefly.</p>
      <p>The letters move around the Roman world: Athens and Carthage in the ghost letter (7.27), Nicomedia and Sinope in the letters on aqueducts (10.37, 10.90), Alexandria in the letters on his doctor’s citizenship (10.5–7), and Campania, where his wife Calpurnia was recovering, in the letters to her (6.4, 6.7).</p>
      <p>As in Unit 2, read them as <b>literary</b> letters: Pliny revised and published his own correspondence. Even a request to the emperor is shaped to show its writer as loyal, careful and grateful, and a ghost story is shaped as a philosophical question to a learned friend.</p>
      <p>This is CED Unit 3. Its Reading 3.3 is a Teacher’s Choice prose reading; the first chapter of this book reads prose at sight.</p>`,
    cam: { target: geoAt(23, 38.5, 0), az: 0, el: 64, dist: 60 }, lit: 'province', look: {}, scene: 'map',
    fig: "書簡の場所",
  },
  {
    kicker: '3.1', title: "幽霊は存在するか? クルティウス・ルフス", sub: "書簡 7.27.1–4",
    body: `
      <p class="lede">Pliny writes to his friend Sura with a question: do ghosts (${la('phantasmata')}) have their own form and power, or do they take shape only from our fear?</p>
      ${prose('7.27', 1, 1, "暇があれば私には学ぶ機会があり、あなたには教える機会がある。だからぜひ知りたい。あなたは、幽霊は存在し、固有の姿と何らかの神の力をもつと考えるのか、それとも、空虚で実体のないものが、私たちの恐れから姿を得ているだけだと考えるのか。")}
      <p>His first evidence is a story about Curtius Rufus, a man who later rose to govern Africa. When he was still poor and unknown, walking in a colonnade at dusk, a woman’s figure appeared to him, larger and lovelier than human:</p>
      ${prose('7.27', 2, 3, "恐れおののく男に、自分はアフリカだと言い、未来を告げた:あなたはローマへ行って官職に就き、同じ属州に最高の権力をもって戻り、そこで死ぬだろう、と。すべてが現実になった。")}
      <p>The figure follows the prophecy: the towering figure (blue) and the four things she foretold (red), each fulfilled: ${la("Facta sunt omnia")}. When Curtius later fell ill in Africa, he judged the future by the past and gave up hope, though none of his people despaired.</p>
      <p>Look at the grammar of a prophecy: <b>indirect statement</b> after ${la('dixit')}, with future infinitives: ${la('iturum')} (= ${la("iturum esse")}), ${la('gesturum')}, ${la('reversurum')}, ${la('moriturum')}. Omens and portents mattered to Romans; Pliny presents them as evidence to be weighed.</p>`,
    cam: { target: [ST.africa + 1.6, 3, 0], az: 0, el: 12, dist: 51 }, lit: 'prophecy', look: {}, scene: 'africa',
    fig: "アフリカが彼の未来を告げる",
  },
  {
    kicker: '3.1', title: "アテナイの幽霊屋敷", sub: "書簡 7.27.5–8",
    body: `
      <p class="lede">二つ目の話はもっと恐ろしいとプリニウスは言う:アテナイの、だれも住めなかった家。</p>
      ${prose('7.27', 5, 5, "アテナイに、ゆったりと広い家があったが、悪名高く、命にかかわる家だった。夜の静けさのなかで鉄の音が、そしてもっと耳をすませば鎖のがちゃがちゃという音が聞こえた。初めは遠くから、やがて近くから。まもなく亡霊が現れた。痩せ衰え、垢にまみれた老人で、長いひげと逆立った髪をしていた。脚には足かせ、手には鎖をつけ、それを揺らしていた。")}
      <p>家は怪しいほど安い値で売りまたは貸しに出され、哲学者<b>アテノドロス</b>(図の赤)はそれでも借りる。${la("immo tanto magis")}、むしろいっそう。彼は家の前の方に寝椅子を置かせ、書字板、尖筆、ランプを求め、家の者を奥の部屋へ行かせて、書きものをする。何もしない心が恐怖をでっち上げないようにするためである。</p>
      ${prose('7.27', 8, 8, "最初は、どこでもそうであるように、夜の静けさ。やがて鉄が打たれ、鎖が動かされる。彼は目を上げず、尖筆を置かず、心を鍛えて耳から閉ざす。すると騒音は大きくなり、近づき、今は敷居のところで、今は敷居の内側で聞こえるかのようになる。彼は振り返り、聞かされていた姿を見て、それとわかる。")}
      <p><b>歴史的不定法</b>(${la("concuti, moveri, tollere, remittere, offirmare, crebrescere, adventare")})に注目しよう:不定法が主動詞として使われ、行動を加速させる。そして音の高まり:${la("longius primo, deinde e proximo")}、${la("iam ut in limine, iam ut intra limen")}。プリニウスは幽霊の話を、あるべきやり方で語っている。ゆっくりと近づいてくるように。</p>`,
    cam: { target: [ST.house - 1, 1, 0], az: 0, el: 52, dist: 36 }, lit: 'athenodorus', look: {}, scene: 'house',
    fig: "書字板に向かうアテノドロス",
  },
  {
    kicker: '3.2', title: "幽霊が道を導く", sub: "書簡 7.27.9–11",
    body: `
      <p class="lede">幽霊が手招きする。アテノドロスは待つよう手で合図して書き続ける。幽霊が頭の上で鎖を鳴らすと、彼はランプを取ってついていく。</p>
      ${prose('7.27', 9, 11, "それは立ち止まり、呼ぶ人のように指で手招きした。彼は今度は、少し待つようにと手で合図し、再び蝋板と尖筆に身をかがめる。それは書いている者の頭の上で鎖を鳴らした。彼が振り返ると、それは前と同じように手招きしている。彼はためらわずランプを取ってついていく。それは、鎖に重くなったかのようにゆっくりとした足取りで進んだ。家の中庭に曲がったあと、それは突然かき消え、連れを置き去りにした。置き去りにされた彼は、草と葉をむしってその場所に置き、目印にした。翌日、彼は役人のところへ行き、その場所を掘らせるよう勧める。骨が見つかる、鎖に縛られ絡まった骨が。時と土に朽ちた体が、鎖のなかに裸で、食い荒らされたまま残したものである。骨は集められ、公費で葬られた。霊がしかるべく鎮められたあと、家はそれから解放された。")}
      <p>図はその歩みをたどる:幽霊(青)が家の前の方から中庭へと導き、消え、そして骨が掘り出される。この話はローマ人の信仰にもとづく:きちんと埋葬されない死者は安らげない(${la("rite conditis manibus")}、霊がしかるべく葬られたあと)。アテノドロスの落ち着きが要点である:哲学者は恐怖に理性で向き合い、それを解決する。</p>
      <p>注意したい文法:<b>絶対奪格</b>(${la("rite conditis manibus")});文をまたいで名詞と一致する分詞(${la("ossa inserta catenis et implicita")});そして完了と生き生きとした現在の間の移り変わり(${la("stabat … significat … insonabat … respicit")})。</p>`,
    cam: { target: [ST.house + 0.6, 1, 0], az: 10, el: 48, dist: 39 }, lit: 'area', look: {}, scene: 'house',
    fig: "手前の部屋から中庭へ",
  },
  {
    kicker: '3.2', title: "髪を切られたこと、そして逃れた危険", sub: "書簡 7.27.12–16",
    body: `
      <p class="lede">Pliny ends with something he can vouch for himself: twice, in his own household, someone woke to find his hair cut in the night.</p>
      ${prose('7.27', 12, 12, "そして、これらのことを私は、断言する人々の言葉にもとづいて信じている。次のことは他の人々に断言できる。私には解放奴隷がいて、学のない者ではない。その弟が同じ寝台で彼と寝ていた。弟は、寝椅子に誰かが座り、刃を頭に近づけ、頭頂の髪まで切り取るのを見たように思った。夜が明けると、彼自身が頭頂のまわりを刈られており、髪が落ちているのが見つかった。")}
      <p>A short time later a slave boy sleeping with the others in the pages’ quarters says two figures in white tunics came in through the windows, cut his hair and left. Nothing followed, says Pliny, except perhaps that he was not put on trial, as he would have been if Domitian, under whom this happened, had lived longer: a charge against him was found in Domitian’s desk. Since defendants let their hair grow, the cutting may have been a sign that the danger had passed.</p>
      <p>Domitian (emperor 81–96 CE) executed several senators; Pliny’s letters often look back on his reign as a time of terror. The letter ends where it began, with a request: ${la("Proinde rogo, eruditionem tuam intendas")}, “so I ask you to apply your learning,” and to argue both sides if he likes, but to come down on one, ${la("ne me suspensum incertumque dimittas")}, “so that you do not send me away doubtful and uncertain.”</p>
      <p><i>On the exam:</i> the structure of 7.27 is a good short-essay topic: a question, three stories ordered from report to personal experience, and a return to the question.</p>`,
    cam: { target: [ST.hair + 1.2, 0.8, 0], az: 0, el: 40, dist: 27 }, lit: 'hair', look: {}, scene: 'hair',
    fig: "夜のうちに切られた髪",
  },
  {
    kicker: '3.4', title: "ニコメディアとシノペの水道橋", sub: "書簡 10.37 と 10.90",
    body: `
      <p class="lede">As governor, Pliny found cities wasting money on public works. Nicomedia, his capital, had paid for two aqueducts and had no water.</p>
      ${prose('10.37', 1, 2, "閣下、ニコメディアの人々は水道橋に3,318,000セステルティウスを費やしました。それは未完成のまま、取り壊されさえしました。さらに別の水道橋に200,000が支払われました。これもまた放棄され、これほど多くの金を無駄にした人々が水を得るために、新たな出費が必要です。私自身、水を引くべきと思われる非常に清らかな泉へ行きました。最初に試みられたように、アーチ造りの工事によって、街の平らで低い部分にだけ水が届くことのないようにするのです。ごくわずかなアーチが今も立っています。前の工事から取った切石でさらに積み上げることもできます。一部は、レンガで造らねばならないと思います。そのほうが容易で安上がりだからです。")}
      <p>The figure builds Pliny’s plan: water from a spring on high ground, carried on arches (${la("arcuato opere")}) so it can reach the high parts of the city. ${M.STANDING} arches still stand in squared stone; the rest rise again in brick (red), ${la("et facilius et vilius")}. Read the sums as editors read Pliny’s barred numerals: ${n0(M.NICO.first)} sesterces and ${n0(M.NICO.second)} more, ${n0(M.NICO_TOTAL)} in all, for nothing. He asks Trajan to send an ${la('aquilex')} (water engineer) or an ${la('architectus')} so it doesn’t happen again, and closes with flattery: the work’s usefulness and beauty would be worthy of Trajan’s age (Trajan’s building programs).</p>
      ${prose('10.90', 1, 2, "閣下、シノペの人々は水に不足しています。よい水が豊富に、十六番目の里程標から引けるようです。しかし水源のすぐそばに、千歩を少し超える長さの、疑わしく軟弱な場所があり、そこが工事を受け止め支えられるかどうかを、さしあたり少ない費用で調べるよう命じました。閣下が、この種の工事を、非常に渇いた植民市の健康と楽しみのためにお認めくださるなら、私たちの努力で集められる資金に不足はないでしょう。")}
      <p>The numbers: water from the ${M.SINOPE_MILES}th milestone, ${M.SINOPE_MILES} Roman miles (a mile is ${n0(M.MILE_PACES)} paces, a pace ${M.PACE_FT} Roman feet), and a stretch of soft ground of a little over ${n0(M.SOFT_PACES)} paces. Pliny is careful: he tests the ground ${la("modico impendio")}, at small cost, before asking. Compare the tone of the two letters: Nicomedia’s waste is criticized; Sinope is ${la("valde sitientis coloniae")}, a very thirsty colony.</p>`,
    cam: { target: [ST.aqueduct - 1, 3, 0], az: -14, el: 14, dist: 51 }, lit: 'arches', look: {}, scene: 'aqueduct',
    fig: "石とレンガのアーチ",
  },
  {
    kicker: '3.5', title: "プリニウスの医師に市民権を", sub: "書簡 10.5、10.6、10.7",
    body: `
      <p class="lede">Pliny asks Trajan to make his doctor a Roman citizen, discovers he has done it in the wrong order, and asks again.</p>
      ${prose('10.5', 1, 2, "閣下、昨年、命の危険にまで至る非常に重い病に苦しんだとき、私は一人の医師を頼りました。その手当と心遣いには、閣下の寛大なご好意によってしか、同じ感謝を返すことができません。そこで、彼にローマ市民権を与えてくださるようお願いします。彼は外国人の身分で、外国人の女性に解放された者です。名はハルポクラス、彼の女主人はテオンの娘テルムティスで、ずっと前に亡くなりました。")}
      <p>Trajan grants it. Then the problem (10.6): when Pliny sent Harpocras’s age and property, experts told him that, as an <b>Egyptian</b>, Harpocras should first have received <b>Alexandrian citizenship</b>, and only then Roman. Pliny admits his ignorance (he thought there was no difference between Egyptians and other foreigners) and asks for both. Trajan replies (10.7):</p>
      ${prose('10.7', 1, 1, "私は、歴代の皇帝の慣行にならって、アレクサンドリア市民権を軽々しく与えないと決めている。しかし、あなたが医師ハルポクラスのためにすでにローマ市民権を得たのだから、あなたのこの願いも断る気にはなれない。彼がどの地区の出身かを知らせてもらわねばならない。そうすれば、エジプト総督である私の友人ポンペイウス・プランタに手紙を送ることができる。")}
      <p>The figure shows the steps: a freedman of a foreign (non-citizen) patroness, then Alexandrian citizen (blue), then Roman citizen (red). Citizenship brought rights: a legal trial, the vote, office for men. Manumission could lead to it; most enslaved people were never freed. The letters are also a picture of <b>patronage</b>: Pliny repays his doctor with the emperor’s favor, and Trajan grants what Pliny asks because it is Pliny who asks.</p>`,
    cam: { target: [ST.ladder, 2, 0], az: -10, el: 14, dist: 39 }, lit: 'steps', look: {}, scene: 'ladder',
    fig: "まずアレクサンドリア、それからローマ",
  },
  {
    kicker: '3.6', title: "カルプルニアへの書簡", sub: "書簡 6.4 と 6.7",
    body: `
      <p class="lede">Pliny’s wife Calpurnia, much younger than he, has gone to Campania to recover from an illness. He cannot go with her.</p>
      ${prose('6.4', 4, 5, "だが今は、あなたの不在と病気のことを思うと、定まらない様々な不安に震える。すべてを恐れ、すべてを思い描き、恐れる者の常として、自分が最も恐れることそのものをでっち上げてしまう。だから、毎日一通、できれば二通の手紙で、私の恐れを気遣ってほしいと、いっそう切に願う。読んでいる間は私は落ち着き、読み終えるとすぐにまた恐れるのだから。")}
      <p>Look at the style of feeling: the <b>parallelism</b> and <b>anaphora</b> of ${la("Vereor omnia, imaginor omnia")}; the paradox that ends the letter, calm only while reading, afraid again once he has read (${la("Ero enim securior dum lego, statimque timebo cum legero")}), with the future perfect ${la('legero')}.</p>
      ${prose('6.7', 1, 3, "あなたは、私の不在をひとかたならず悲しみ、一つだけ慰めがあると書く。私の代わりに私の書物を手に取り、しばしば私の場所にさえ置くのだと。私たちを恋しく思ってくれることがうれしく、こうした慰めに身を休めてくれることがうれしい。私もまた、あなたの手紙を読み返し、新しいもののように何度も手に取る。だがそのたびに、あなたへの思慕はいっそう燃え上がる。手紙にこれほどの甘さがあるなら、彼女の語らいにはどれほどの魅力があることか。それでも、できるだけたびたび書いてほしい。それは私を喜ばせるが、同時に苦しめるほどだ。")}
      <p>In the figure, letters cross between them, red from Pliny and blue from Calpurnia: he asks for up to ${M.PER_DAY} a day. In 6.7 she holds his books (${la("libellos meos")}) in his place. Notice the tender diminutive ${la('corpusculo')} (6.4.2) and the closing paradox ${la("ita me delectet ut torqueat")}, a <b>result clause</b>: it delights him so much that it torments him.</p>
      <p>These are also published letters, and they show Pliny as a devoted husband, an ideal Roman marriage of affection. The CED asks you to think about Roman women’s lives here: what do we learn about Calpurnia only through what he says?</p>`,
    cam: { target: [ST.letters, 2.4, 0], az: 0, el: 14, dist: 45 }, lit: 'epistulae', look: {}, scene: 'letters',
    fig: "行き交う手紙",
  },
];

export const PLATES = {
  province: { text: "ビテュニア・ポントス、プリニウスの属州、黒海南岸、現在のトルコにある。", facts: () => [['governor', `${M.GOVERNOR[0]}-${M.GOVERNOR[1]} CE`]] },
  places: { text: "書簡の場所:ローマ(トラヤヌス)、ニコメディアとシノペ(水道橋)、アテナイとカルタゴ(7.27)、アレクサンドリア(ハルポクラス)。", facts: () => M.PLACES.map(p => [p.name, p.role]) },
  curtius: { text: "クルティウス・ルフス、姿が現れたときは貧しく無名、のちにアフリカ総督となる。", facts: () => [] },
  africa: { text: "その姿:「Africam se futurorum praenuntiam dixit」、自分はアフリカで、未来を告げるのだと言った。", facts: () => [] },
  prophecy: { text: "彼女が予言したこと、それぞれが順に実現した:「Facta sunt omnia.」", facts: () => M.PROPHECY.map((p, k) => [String(k + 1), p]) },
  house: { text: "アテナイの家の平面図:中庭を囲む部屋。", facts: () => [] },
  area: { text: "幽霊が消え、骨が見つかった中庭。", facts: () => [] },
  athenodorus: { text: "哲学者アテノドロス、心が恐怖をでっち上げないように書きものをしている(7.27.7)。", facts: () => [] },
  ghost: { text: "idolon:鎖につながれた老人が、指で手招きしている。", facts: () => [['beckons', String(M.BECKONS)]] },
  sleepers: { text: "解放奴隷の弟と奴隷の少年、それぞれ夜のうちに髪を切られた(7.27.12-13)。", facts: () => [] },
  hair: { text: "夜明けに見つかった、切られた髪(7.27.12-13)。", facts: () => [] },
  scrinium: { text: "ドミティアヌスの机、プリニウスへの告発状が見つかった場所(7.27.14)。", facts: () => [] },
  spring: { text: "清らかな泉、水が上の街に届くだけの高さにある。", facts: () => [] },
  arches: { text: "アーチ:切石で今も立っているものが少しあり、残りはレンガで建てることになる、その方が容易で安上がり(10.37.2)。", facts: () => [['standing', String(M.STANDING)], ['spent', `${n0(M.NICO_TOTAL)} sesterces`]] },
  channel: { text: "アーチの上の水路が水を運ぶ。", facts: () => [["シノペ", `${M.SINOPE_MILES} miles`]] },
  steps: { text: "ハルポクラスの道:外国人の女性に解放され、次にアレクサンドリア市民、そしてローマ市民。", facts: () => M.STEPS.map(t => [t.note, t.name]) },
  harpocras: { text: "ハルポクラス、プリニウスの医師(iatraliptes)、エジプト人の解放奴隷。", facts: () => [] },
  pliny: { text: "プリニウス、仕事のためローマにとどまっている。", facts: () => [] },
  calpurnia: { text: "カルプルニア、カンパニアで療養中。", facts: () => [] },
  epistulae: { text: "行き交う手紙:彼は一日に一通、できれば二通を求める(6.4.5)。", facts: () => [["1日", `${M.PER_DAY}まで`]] },
  libelli: { text: "彼の書物、彼女が彼の代わりに手にしている(6.7.1)。", facts: () => [] },
};
