// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library, pliny.ep6.html); every English translation is written
// for Atlas, literal enough to check word by word, and says so. Numbers come from model.js.
import * as M from './model.js';
import { ST, bayAt } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "訳はAtlas用に作成。";
const la = t => `<span class="la"><i>${t}</i></span>`;
// sections of a letter, numbered, then an Atlas translation and the source
const prose = (L, a, b, en, cite) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${Array.from({ length: b - a + 1 }, (_, i) => `<p><sup style="font: 11px var(--mono); color: var(--muted)">${a + i}</sup> ${L.s[a + i]}</p>`).join('')}</blockquote>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(`プリニウス<i>書簡集</i> ${cite}.${a}${b > a ? `–${b}` : ''}(The Latin Library)。${AT}`)}`;
const P16 = (a, b, en) => prose(M.L16, a, b, en, '6.16'), P20 = (a, b, en) => prose(M.L20, a, b, en, '6.20');
const f1 = x => x.toFixed(1);

export const PAGES = [
  {
    kicker: "第2章", title: "プリニウス: ヴェスヴィオ山の噴火", sub: "書簡 6.16 と 6.20",
    body: `
      <p class="lede">In 79 CE Mount Vesuvius erupted and buried Pompeii, Herculaneum, Oplontis and Stabiae. The only eyewitness account to survive is two letters by a man who was seventeen at the time: Pliny the Younger.</p>
      <p><b>Pliny the Younger</b> (61–c. 113 CE) became a lawyer, a senator and, under the emperor Trajan, governor of Bithynia-Pontus. He published nine books of letters to friends, revised for readers, and a tenth of letters to and from Trajan. His uncle, <b>Pliny the Elder</b> (c. 23–79 CE), raised and adopted him; the Elder was a scholar, the author of the <i>Natural History</i>, and commander of the Roman fleet at Misenum.</p>
      <p>Years later the historian <b>Tacitus</b> asked Pliny how his uncle died. Letter 6.16 is the answer; 6.20 answers a second question, what Pliny himself went through.</p>
      <p>The figure is the <b>Bay of Naples</b>: Misenum, the navy’s base, at the northern cape (blue); Vesuvius near the middle of the land round the bay, visible from almost everywhere on it; Stabiae across the water to the south (red), in the path of the ash. The red line is the Elder’s crossing, about ${M.CROSS_KM} km in a straight line; the blue one is his nephew’s flight on foot. Vesuvius is ${M.VESUV_KM} km from Misenum: near enough to see, far enough to survive.</p>
      <p>This chapter reads both letters in full, the CED’s readings 2.1–2.4 (reading 2.5 is a Teacher’s Choice prose text), with the grammar the exam asks about along the way. On the exam, Pliny is half the syllabus: a short set and a long set of multiple-choice questions on these letters and his others, and Free-Response Questions 1–3 may use him.</p>`,
    cam: { target: bayAt(14.32, 40.74, 0), az: 0, el: 60, dist: 52 }, lit: 'vesuvius', look: {}, scene: 'bay',
    fig: "ナポリ湾",
  },
  {
    kicker: '2.1', title: "歴史家のための書簡", sub: "書簡 6.16.1–3:プリニウスが書く理由",
    body: `
      <p class="lede">Letter 6.16 opens not with the volcano but with writing: Tacitus is writing a history, and Pliny hopes his uncle will live in it forever.</p>
      ${P16(1, 3, "あなたは、後世により真実に伝えられるように、叔父の死について私に書くよう求める。感謝する。あなたによってその死が名高いものとされるなら、不滅の栄光がそれに約束されると私にはわかるからだ。叔父は最も美しい土地の破壊のなかで、諸国民や諸都市と同じように、記憶に残る災厄で死んだ。いつまでも生きるかのように。また叔父自身も、残るであろうきわめて多くの著作を書いた。それでも、あなたの著作の永遠性は、彼の永続する名声に大いに加わるだろう。私自身は、神々の賜物によって、書くに値することを行うか、読むに値することを書くかを授かった人々を幸いと思い、その両方を授かった人々を最も幸いと思う。その人々のなかに叔父は入るだろう、彼自身の書物とあなたの書物の両方によって。だから私は、あなたが命じることを、いっそう喜んで引き受け、むしろ強く求める。")}
      <p>The figure lays out the letter’s ${M.nSec(M.L16)} sections as bars, each as long as its section (${M.total(M.WORDS16)} words in all). Sections 1–3 and 21–22 (blue) speak to Tacitus; sections 4–20 (red) tell the story.</p>
      <p>Pliny’s theme is <b>fame that outlives death</b>: ${la("immortalem gloriam")}, ${la("quasi semper victurus")}, ${la('mansura')}, ${la('perpetuitati')}, ${la('aeternitas')}. Note the balanced pairs: ${la("aut facere scribenda aut scribere legenda")}, “either to do things worth writing or to write things worth reading” (two gerundives, ${la('scribenda')} and ${la('legenda')}, with the verb ${la('scribere')} turned round between them), and ${la("beatos … beatissimos")}. The Elder did both; so, Pliny implies, will Tacitus’s book.</p>
      <p><b>Genre</b>: Pliny’s letters were real letters revised for publication. Section 22 draws the line himself: ${la("aliud est enim epistulam aliud historiam, aliud amico aliud omnibus scribere")}, “it is one thing to write a letter, another history; one thing to write to a friend, another to everyone.” He writes a letter, as a source for Tacitus’s history, and expects the world to read it.</p>`,
    cam: { target: [ST.letter, 5.4, 0], az: 0, el: 6, dist: 46 }, lit: 'letter', look: {}, scene: 'letter',
    fig: "書簡 6.16、節ごとに",
  },
  {
    kicker: '2.1', title: "松のような雲", sub: "書簡 6.16.4–6:第七時",
    body: `
      <p class="lede">The story begins with a date, a time and a shape. Pliny the scientist describes the eruption column as a botanist would a tree.</p>
      ${P16(4, 6, "彼はミセヌムにいて、自ら艦隊を指揮していた。九月のカレンダエの前の第九日、第七時ごろ、私の母が彼に、大きさも見た目も珍しい雲が現れていると知らせる。彼は日光浴をし、それから冷水浴をし、横になって食事をとり、勉強していた。彼はサンダルを求め、その不思議なものが最もよく見える場所へ登る。雲が立ちのぼっていた(遠くから眺める人々には、どの山からかはっきりしなかった。のちにウェスウィウス山だとわかった)。その姿と形は、松以上によく表せる木はなかっただろう。というのは、非常に長い幹のように高く運ばれて、枝のようなものに広がったからで、それは、新たな突風で押し上げられ、その風が弱まると支えを失い、あるいは自らの重さに負けて、横に薄く広がっていったからだと私は思う。ときに白く、ときに汚れてまだらだったのは、土を運んだか、灰を運んだかによる。")}
      <p><b>The date.</b> Romans counted days back to the Kalends (the 1st) of the next month, counting both ends: ${la("nonum Kal. Septembres")}, the ninth day before 1 September, is ${M.DATE} August. (Some scholars argue from finds at Pompeii for a date in the autumn; the manuscripts give August.)</p>
      <p><b>The hour</b>: Romans divided daylight into twelve hours, so an hour’s length changed with the season. At the bay in late August the day was about ${f1(M.DAY_H)} of our hours long, so a Roman hour was about ${Math.round(M.HOUR_MIN)} minutes; the seventh hour (red on the dial) began at noon and ran to a little after 1 p.m. The Elder had sunbathed, bathed, eaten and gone back to his books: a Roman gentleman’s afternoon.</p>
      <p><b>The simile</b>: ${la("non alia magis arbor quam pinus expresserit")}. The Italian stone pine has a tall bare trunk and a flat spreading crown, the shape the figure grows: ${la("longissimo velut trunco elata in altum")}, then ${la("quibusdam ramis diffundebatur")}. Volcanologists now call this kind of eruption <i>Plinian</i>, after this description. Pliny even offers a cause (${la("credo quia …")}) with three participles: ${la('evecta')}, ${la('destituta')}, ${la('victa')}.</p>
      <p>Grammar to notice: the <b>historical present</b> (${la('indicat')}, ${la('poscit')}, ${la('ascendit')}) puts us beside the Elder as he moves; the pluperfects (${la('gustaverat')}) fill in what came before.</p>`,
    cam: { target: [ST.cloud + 6, 8, 0], az: 0, el: 6, dist: 72 }, lit: 'cloud', look: {}, scene: 'cloud',
    fig: "松のような雲",
  },
  {
    kicker: '2.1', title: "学者が救助者になる", sub: "書簡 6.16.7–12:危険へ向かって",
    body: `
      <p class="lede">大プリニウスは雲を調べに出発し、救助を率いることになる。プリニウスはこの変化を一文で示す:${la("Vertit ille consilium")}、「彼は計画を変える」。</p>
      ${P16(7, 11, "きわめて学識ある人には、それは大きな出来事で、もっと近くで知るべきことに思われた。彼は軽いガレー船の用意を命じる。望むなら私も一緒に来てよいと言ってくれたが、私は勉強するほうがいいと答えた。ちょうど彼自身が、私に書くものを与えていたのだ。彼が家を出ようとしていると、タスクスの妻レクティナから、迫る危険に怯えた手紙を受け取る(彼女の別荘は山の麓にあり、船以外に逃げ道がなかった)。彼女は、これほどの危険から自分を救い出してほしいと懇願した。彼は計画を変え、学者の心で始めたことを、英雄の心でやりとげる。彼は四段櫂船を進水させ、自ら乗り込み、レクティナだけでなく大勢の人々に助けをもたらそうとする(美しい海岸には人が密集して住んでいた)。彼は他の人々が逃げていく場所へ急ぎ、舵をまっすぐにして、まっすぐな針路で危険のなかへ進み、恐れをまったく感じず、その災いのあらゆる動き、あらゆる形を、目に捉えるそばから口述して書き取らせた。すでに灰が船に降りかかり、近づくほど熱く厚くなる。すでに軽石も、火に焼かれ砕けた黒い石も。すでに突然の浅瀬、山の崩落でふさがれた岸。引き返すべきかどうか少しためらったあと、彼はまもなく、そうするよう勧める舵手に言った。「運命は勇者を助ける。ポンポニアヌスのところへ向かえ。」")}
      <p>地図では赤い線が彼を追う:開けた湾を山の麓の岸へ向かって横切り、浅瀬と降り注ぐ石に針路を曲げられ、風とともに南のスタビアエへ向かう。そこでは友人ポンポニアヌスが風向きが変わるのを待っていた(6.16.12)。<b>liburnica</b>(軽くて速いガレー船)は、艦隊の大型軍艦である ${la('quadriremes')} になる:科学者の遠出から、海軍の救助へ。</p>
      <p>プリニウスは、大プリニウスの勇気を文体で築き上げる:</p>
      <ul>
        <li><b>対照法</b>:${la("properat illuc unde alii fugiunt")}、他の人々が逃げる場所へ急ぐ;${la("quod studioso animo incohaverat obit maximo")}、学者として始め、英雄として終える。</li>
        <li><b>同語異形反復</b>(同じ語を別の形で繰り返す):${la("rectumque cursum recta gubernacula")}。</li>
        <li><b>首句反復</b>:${la("iam … iam … iam")}(節 11)、危険が一歩ずつ迫り、比較級 ${la("calidior et densior")} が添えられる。</li>
        <li>彼の座右の銘 ${la("Fortes fortuna iuvat")} は(テレンティウスなどにある)ことわざ:運命は勇者を助ける。</li>
      </ul>
      <p>学者でさえそこにとどまる:船で近づきながら、${la("omnes illius mali motus omnes figuras")} について書き取らせる。一方、語り手のプリニウスは家に残って勉強することを選んだ(節 7):6.20 で重要になる細部である。</p>`,
    cam: { target: bayAt(14.3, 40.75, 0), az: 0, el: 62, dist: 42 }, lit: 'elder', look: {}, scene: 'bay',
    fig: "大プリニウスのスタビアエへの航海",
  },
  {
    kicker: '2.2', title: "スタビアエ:降りかかる家のなかの平静", sub: "書簡 6.16.13–16",
    body: `
      <p class="lede">At Stabiae the Elder bathes, dines and sleeps, to calm his frightened host. Meanwhile the house is being buried.</p>
      ${P16(13, 16, "その間、ウェスウィウス山のあちこちで、きわめて広い炎と高い火が輝き、その輝きと明るさは夜の闇によっていっそう強まっていた。彼は、恐れを癒す手立てとして、これは慌てた農民たちが残した火で、人のいない別荘が空き地で燃えているのだと言い続けた。それから彼は休息に身を任せ、まったくの本当の眠りに眠った。というのも、彼の体格のせいでかなり重く大きかった呼吸が、敷居を通りかかる人々に聞こえたからである。だが、彼の部屋に通じる中庭は、軽石の混じった灰で満たされ、もうあまりに高く積もっていたので、寝室にもっと長くとどまれば、出口を失うところだった。起こされた彼は出てきて、起きていたポンポニアヌスや他の人々のところへ戻る。彼らは、屋根の下にとどまるか、屋外をさまようかを相談する。建物は頻繁で激しい揺れで揺れ動き、基礎から引きはがされたかのように、あちらへ、こちらへ、また戻りと動くように見えたからだ。一方、屋外では、軽く多孔質ではあっても、軽石が降ることが恐れられた。しかし危険の比較がこちらを選んだ。彼にあっては理性が理性に勝ち、他の人々にあっては恐れが恐れに勝った。彼らは頭に枕を載せ、布で結びつけた。これが降ってくるものに対する彼らの防護だった。")}
      <p>In the figure the courtyard (red) fills while the Elder sleeps in his bedroom (${la('cubiculum')}): ${la("si longior in cubiculo mora, exitus negaretur")}, a condition with its verb left out of the if-clause (${la('esset')} is understood). Woken, he goes out; the household, pillows tied on their heads (blue), stands in the open under falling pumice.</p>
      <p>Pliny shapes his uncle as a model of Roman <b>calm and self-control</b>: he bathes and dines ${la("aut hilaris aut — quod aeque magnum — similis hilari")}, “either cheerful or (as great a thing) like one cheerful” (6.16.12); he explains away the fires ${la("in remedium formidinis")}; he sleeps ${la("verissimo quidem somno")}, proved by his snoring. Then the sharpest antithesis in the letter, a <b>chiasmus</b>: ${la("apud illum quidem ratio rationem, apud alios timorem timor vicit")}, “with him reason beat reason, with the others fear beat fear.” Same choice, different minds.</p>
      <p>Grammar: ${la("intra tecta subsistant an in aperto vagentur")} is an <b>indirect question</b> (deliberative subjunctives after ${la('consultant')}); ${la("quamquam … casus metuebatur")} is concessive.</p>`,
    cam: { target: [ST.court, 1.2, 0], az: -18, el: 36, dist: 44 }, lit: 'area', look: {}, scene: 'court',
    fig: "埋もれていくスタビアエの中庭",
  },
  {
    kicker: '2.2', title: "大プリニウスの死", sub: "書簡 6.16.17–22",
    body: `
      <p class="lede">他の場所では夜明けだが、スタビアエではどんな夜よりも黒い。大プリニウスは浜へ下り、布の上に横たわり、そこで死ぬ。</p>
      ${P16(17, 20, "他の場所ではもう昼だった。そこは、どの夜よりも黒く濃い夜だった。それでも多くの松明やさまざまな灯が、それを破っていた。彼らは浜辺に出て、海が今は何かを許すかどうか近くから確かめることにした。海はなお荒れ、彼らに逆らっていた。そこで、広げた布の上に横たわった彼は、一度、そしてまた冷たい水を求め、それを飲んだ。それから炎と、炎を予告する硫黄の匂いが、他の人々を逃走に追いやり、彼を奮い立たせた。二人の若い奴隷に寄りかかって彼は立ち上がり、すぐに崩れ落ちた。私が思うに、濃い煙で呼吸がふさがれ、気管が閉じたからである。彼の気管は生まれつき弱く狭く、しばしば炎症を起こしていた。日の光が戻ったとき(それは彼が最後に見た日から数えて三日目だった)、彼の体は無傷で、傷もなく、着ていた服のまま覆われた状態で見つかった:その様子は、死んだ人よりも、休んでいる人に似ていた。")}
      <p>プリニウスは抑制をもって語る。大プリニウスは行動のなかで死ぬのではなく、静かに死ぬ:${la("innitens servolis duobus assurrexit et statim concidit")}。プリニウスは自分の声で原因を述べる(${la("ut ego colligo")}、「私が思うに」):彼はそこにいなかったし、そう言っている。最後の像 ${la("habitus corporis quiescenti quam defuncto similior")} は、前夜の平静に戻る:彼は眠っているように見える。</p>
      <p><b>三日目。</b>ローマ人は包含数えで数えた:最後に姿を見られた日から ${la('tertius')} は、私たちの数え方では二日後である。彼の遺体は、倒れた屋外で見つかった。</p>
      ${P16(21, 22, "その間ミセヌムでは、母と私は — しかしこれは歴史とは何の関係もなく、あなたは彼の死のことしか知りたくなかった。だから、ここで終わりにする。一つだけ付け加える:私は、自分が居合わせたことと、出来事が最も真実に記憶されるときにすぐ聞いたことを、すべて語った。あなたは最も重要なことを選ぶだろう。書簡を書くのと歴史を書くのとは別のことで、友に書くのとすべての人に書くのとは別のことだからである。さようなら。")}
      <p>節 21 は文の途中で途切れる(<b>黙説法</b>):${la("Interim Miseni ego et mater —")}。プリニウスは自分を止め、タキトゥスはもっと求めた。それが 6.20 がある理由である。結びは、この記録を目撃者のものとして弁護し(${la("omnia me quibus interfueram")})、歴史家に委ねる。</p>`,
    cam: { target: [ST.court + 3, 1, 1.5], az: 24, el: 30, dist: 38 }, lit: 'shore', look: {}, scene: 'court',
    fig: "スタビアエの浜辺で",
  },
  {
    kicker: '2.3', title: "ミセヌム:リウィウスを読む若者", sub: "書簡 6.20.1–10",
    body: `
      <p class="lede">Letter 6.20 is Pliny’s own story, and he tells it with an eye on how he looks. While the ground shakes, he sits in the courtyard reading the historian Livy.</p>
      <p>He opens with a quotation from Vergil, Aeneas’s words to Dido as he begins the story of Troy, ${la("Quamquam animus meminisse horret … incipiam")} (<i>Aeneid</i> 2.12–13): the nephew casts himself, faintly ironically, as an epic hero. Earthquakes had shaken the area for days (${la("Campaniae solitus")}); that night they grew so strong ${la("ut non moveri omnia sed verti crederentur")}.</p>
      ${P20(5, 5, "それを落ち着きと呼ぶべきか、無謀と呼ぶべきか、私にはわからない(私は十八年目だった)。私はティトゥス・リウィウスの本を求め、暇なときのように読み、始めていた抜き書きまでした。見よ:最近スペインから叔父のもとに来た友人が、母と私が座っているのを、そして私が読んでさえいるのを見て、彼女の忍耐と私の無頓着を叱る。それでも私は、変わらぬ注意で本を読み続ける。")}
      <p>${la("agebam enim duodevicensimum annum")}: “I was living my eighteenth year,” that is, he was ${M.AGE}. He leaves the reader to judge: ${la("constantiam … an imprudentiam")}.</p>
      <p>At the first hour of daylight they leave the town, a crowd pressing behind. Then the portents (in the figure): the carts slide in opposite directions on level ground; the sea draws back (blue), stranding sea creatures; and on the other side the black cloud.</p>
      ${P20(9, 9, "さらに、海が自らのなかへ吸い戻され、地震によって押し戻されるのを私たちは見た。確かに、岸は前へ進み、多くの海の生き物を乾いた砂の上に捕らえていた。反対側では、黒く恐ろしい雲が、ねじれて震える火の息の筋に引き裂かれ、長い炎の形に口を開いていた。それは稲妻に似ていて、もっと大きかった。")}
      <p>The friend from Spain urges them to flee: if his brother (the Elder) is alive he wants them safe; if dead, he wanted them to survive him. They refuse: ${la("non commissuros nos ut de salute illius incerti nostrae consuleremus")}, “we would not allow ourselves, uncertain of his safety, to look after our own,” a result clause after ${la("committere ut")}. <i>Pietas</i> in a sentence.</p>`,
    cam: { target: [ST.flight - 1, 1, -2], az: -12, el: 32, dist: 48 }, lit: 'sea', look: {}, scene: 'flight',
    fig: "ミセヌムで引いた海",
  },
  {
    kicker: '2.4', title: "闇のなかの逃避", sub: "書簡 6.20.11–20",
    body: `
      <p class="lede">雲が海と町の上に降りてくる。プリニウスと母は道を離れて座り、ランプを消した閉め切った部屋のような闇のなかにいる。</p>
      ${P20(12, 14, "それから母は、どんな手を使ってでも逃げなさいと、懇願し、促し、命じる。若者ならできる、と彼女は言った。年と体で重い自分は、私の死の原因にならなければ、立派に死ねるだろう、と。私はそれに対して、彼女と一緒でなければ助からないと言い、それから彼女の手を取って、足を速めさせる。彼女はしぶしぶ従い、私を遅らせることを自分のせいだと責める。今、灰が、まだまばらだが降る。私は振り返る:濃い闇が背後に迫り、奔流のように大地に注ぎながら私たちを追ってきていた。「道をそれよう」と私は言う、「見えるうちに。道で押し倒され、いっしょに歩く群衆に暗がりで踏みつけられないように。」座るか座らないうちに、夜が来た:月のない夜や曇った夜のようではなく、ランプが消された閉め切った場所のようだった。女たちの叫び、幼児の泣き声、男たちの叫びが聞こえた。親を、子を、配偶者を、声で探す者がいて、声で見分ける者がいた。自分の運命を嘆く者、家族の運命を嘆く者がいた。死の恐怖から死を祈る者もいた。")}
      <p>文体を読もう:</p>
      <ul>
        <li><b>連辞省略</b>:${la("orare hortari iubere")}、三つの動詞、「そして」なし、歴史的不定法で(不定法が主動詞として使われ、素早い行動を表す)。</li>
        <li><b>直喩</b>:${la("torrentis modo")}、雲が奔流のように注ぐ;${la("non qualis illunis aut nubila, sed qualis in locis clausis lumine exstincto")}、二種類の夜と比べて測られる闇。</li>
        <li><b>三部構成と首句反復</b>:${la("ululatus feminarum, infantum quiritatus, clamores virorum")};${la("alii … alii … alii")};${la("vocibus requirebant, vocibus noscitabant")}。</li>
        <li><b>逆説</b>:${la("metu mortis mortem precarentur")}。</li>
      </ul>
      <p>神々は去り、この世の最後の夜が来たと考える者もいた(6.20.15)。戻ってきた光は火で、それからまた闇、そして灰があまりに重く、彼らは立ち上がって払い落とし続けねばならなかった(6.20.16)。プリニウスは自分の唯一の慰めを認める:${la("me cum omnibus, omnia mecum perire")}、「私はすべてとともに、すべては私とともに滅びつつあるのだ」(6.20.17)。</p>
      ${P20(18, 18, "ついにその闇は薄れ、煙か霧のように漂い去った。やがて本当の日の光。太陽までもが姿を現したが、日食のときによくあるような、不気味な光だった。まだ震えている目には、すべてが変わって見え、雪のように深い灰に覆われていた。")}
      <p>彼らはミセヌムに戻り、${la("spe ac metu")}、希望と恐れのなかで、大プリニウスの知らせを待つ。書簡は、「歴史に値するものでは全くない」物語、${la("nequaquam historia digna")} をタキトゥスに手渡して終わる:控えめに、しかし読まれることを知りながら。</p>`,
    cam: { target: [ST.flight + 1, 1.5, 0], az: 14, el: 26, dist: 48 }, lit: 'blackcloud', look: {}, scene: 'flight',
    fig: "黒い雲が彼らを追う",
  },
  {
    kicker: '2.4', title: "プリニウスを読む:一文を、語ごとに", sub: "分詞、節、そしてそれらがぶら下がる格",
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
    fig: "6.16.11、語ごとに",
  },
];

const n0 = n => String(n);
export const PLATES = {
  bay: { text: "ナポリ湾:ミセヌム岬とソレント半島の間の湾。プリニウスはその岸の曲線を sinus と呼ぶ。", facts: () => [["ミセヌムからスタビアエへ", `約 ${M.CROSS_KM} km、直線`], ["ミセヌムからウェスウィウス山へ", `約${M.VESUV_KM}km`]] },
  land: { text: "カンパニアの海岸、現在の海岸線を簡略化したもの。紀元79年には、ヘルクラネウムとポンペイ付近の海岸はもっと内陸にあり、噴火がそれを押し出した。", facts: () => [] },
  vesuvius: { text: "ウェスウィウス山、湾を囲む陸地のほぼ中央にあり、湾のほとんどどこからでも見える。その噴煙の柱は成長するように描かれている。", facts: () => [['date', `紀元79年8月 ${M.DATE} 日(写本による)`]] },
  places: { text: "湾の町々:ミセヌム(艦隊)、北にプテオリとネアポリス;南と東に、埋もれたヘルクラネウム、ポンペイ、スタビアエ。", facts: () => [] },
  elder: { text: "大プリニウスの航路:湾を山の麓の岸へ向かって横切り、岸がふさがれたため、南のスタビアエへ。", facts: () => [['ships', 'quadriremes'], ['motto', "Fortes fortuna iuvat"]] },
  nephew: { text: "甥の逃避行:母とともにミセヌムを出て、暗がりのなかで群衆を避けるために道をそれる。", facts: () => [['age', n0(M.AGE)]] },
  letter: { text: "書簡 6.16:節ごとに一本の棒、節の語数に合わせた長さ。", facts: () => [['sections', n0(M.nSec(M.L16))], ['words', n0(M.total(M.WORDS16))]] },
  frame: { text: "枠:プリニウスはタキトゥスが求めたから書く。叔父がタキトゥスの歴史のなかで生きるように。", facts: () => [['to', "タキトゥス"], ['22', "aliud est enim epistulam aliud historiam"]] },
  narrative: { text: "物語:第七時の雲から、三日目に見つかった遺体まで。", facts: () => [['sections', '4-20']] },
  mountain: { text: "ミセヌムから見たウェスウィウス山:雲は、まだだれも名前を挙げられない山から立ちのぼった。", facts: () => [] },
  cloud: { text: "松のような雲:長い幹、それから枝が横に広がり薄れていく(6.16.5-6)。", facts: s => [['shape', M.cloudU(M.U(s, 'cloud')).crown > 0.5 ? 'spreading' : 'rising']] },
  ash: { text: "雲から降る灰と軽石:土や灰を運んだかによって、白いか、汚れてまだらだった。", facts: () => [] },
  hours: { text: "ローマの一日:昼間の十二時間、夏は冬より長い。七つ目は正午に始まった。", facts: () => [["昼、8月24日", `${f1h(M.DAY_H)} h`], ["ローマの一時間", `約 ${Math.round(M.HOUR_MIN)} 分`]] },
  villa: { text: "スタビアエのポンポニアヌスの家:中庭(area)に面した寝室(cubiculum)。", facts: () => [] },
  sleeper: { text: "眠る大プリニウス:戸口で聞こえる重い呼吸(6.16.13)。", facts: () => [] },
  area: { text: "寝室の戸口がふさがれるところまで、灰と軽石で満ちていく中庭(6.16.14)。", facts: s => [['ash', `${Math.round(100 * M.courtU(M.U(s, 'court')).fill)}％まで到達`]] },
  others: { text: "屋外で、家の者たちは降る軽石から身を守るため、布で枕を結びつける(6.16.16)。", facts: () => [] },
  shore: { text: "浜辺:大プリニウスは布の上に横たわり、冷たい水を飲み、二人の奴隷に寄りかかって立ち上がり、崩れ落ちる(6.16.18-19)。", facts: () => [['slaves', n0(M.SLAVES)], ['found', (M.FOUND === 3 ? "3日目（初日を含めて数える）" : `${M.FOUND}日目（初日を含めて数える）`)]] },
  sulfur: { text: "炎と、それを予告する硫黄の匂いが、他の人々を逃走に追いやる(6.16.18)。", facts: () => [] },
  road: { text: "ミセヌムを出る道、建物を過ぎたところで一家が立ち止まる(6.20.8)。", facts: () => [] },
  sea: { text: "吸い戻された海、前に進んだ岸、乾いた砂に残された海の生き物(6.20.9)。", facts: () => [] },
  family: { text: "プリニウスと母:彼女は自分を置いていくよう促し、彼は彼女の手を取って足を速めさせる(6.20.12)。", facts: () => [["彼の年齢", n0(M.AGE)]] },
  crowd: { text: "一家についてくる群衆、自分の計画より他人の計画を好んで(6.20.7)。", facts: () => [] },
  carts: { text: "平らな地面で反対向きに走る荷車、石で支えても止まらない(6.20.8)。", facts: () => [] },
  blackcloud: { text: "黒い雲、奔流のように大地に注ぎ(6.20.13)、そしてランプを消した閉め切った部屋のような闇(6.20.14)。", facts: () => [] },
  line11: { text: "書簡 6.16.11 を語のタイルとして:航海の終わり。", facts: () => [['translation', M.G11_EN]] },
  subject: { text: "Cunctatus:形式受動態動詞の完了分詞、よって意味は能動で、inquit の主語を描く。", facts: () => [] },
  dative: { text: "gubernatori … monenti:与格・単数、名詞とその分詞が間接命令 ut ita faceret を挟む。", facts: () => [] },
};
function f1h(x) { return x.toFixed(1); }
