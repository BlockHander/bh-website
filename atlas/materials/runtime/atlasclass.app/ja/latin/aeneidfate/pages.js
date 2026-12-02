// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library); every English translation is written for Atlas, literal
// enough to check word by word, and says so. Scansions come from model.js (checked by ../meter.js).
import * as M from './model.js';
import { ST, geoAt } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "訳はAtlas用に作成。";
const L = (b, a, z) => Array.from({ length: z - a + 1 }, (_, i) => ({ n: a + i, text: M.T[`${b}.${a + i}`] }));
const VG = (b, a, z) => `ウェルギリウス、<i>アエネーイス</i> ${b}.${a}${z > a ? `–${z}` : ''}(The Latin Library)。${AT}`;
const poem = (b, a, z, en) => `<ol class="passage" start="${a}" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${L(b, a, z).map(l => `<li>${l.text}</li>`).join('')}</ol>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(VG(b, a, z))}`;
const la = t => `<span class="la"><i>${t}</i></span>`;
const scanned = k => { const r = M.SCAN[k]; return `<p style="font: 15px/1.6 var(--mono); color: var(--strong)">${r.feet.map(f => f.map(i => r.syl[i].t).join('·')).join(' | ')}<br>${r.feet.map(f => f.map((i, j) => (f.length === 3 && j > 0) ? '˘' : '¯').join(' ')).join(' | ')}</p>`; };

export const PAGES = [
  {
    kicker: "第5章", title: "アエネーイス: 第4巻から第12巻", sub: "ディードー、冥界、イタリア、そして最後の決闘",
    body: `
      <p class="lede">必読のアエネーイスの後半は、アエネーアースがディードーと別れるカルタゴから、ローマの未来を見る冥界へ、そしてローマのために戦わなければならないラティウムへと、彼を追います。</p>
      <p>地図の赤い線は、第4巻から第7巻の道のりです。カルタゴ(第4巻)からシチリア(第5巻)に戻り、ナポリ近くのクーマエで巫女に導かれて冥界に入り(第6巻)、海岸を北上してテヴェレ川の河口に着きます(第7巻)。そこでラテン人の王ラティヌスが娘ラウィニアを彼に与えようとし、彼女との結婚を望んでいたアルデアのルトゥリ人の王トゥルヌスが戦争を起こします。第7巻から第12巻はその戦争で、詩の<i>イーリアス</i>にあたる半分です。</p>
      <p>必読箇所(CED単元5)は7つです。恋に落ちるディードーと、それを広める噂(4.74–89、165–197)、口論(4.305–361)、ディードーの影と未来のローマ人の行進(6.450–476、788–800、847–853)、ラティヌス、トゥルヌス、カミッラ(7.45–58、783–792、803–817)、カミッラの子ども時代(11.532–594)、ユーノーの和解(12.791–828、一部)、そして最後の決闘(12.919–952)です。</p>
      <p>2本の糸が通っています。1つは<b>${la('pietas')}</b>(敬虔)と<b>${la('furor')}</b>(激情)の対立で、神々と使命への義務と、ディードー、そして最後にはアエネーアース自身の情熱との対立です。もう1つはローマの代償で、どの箇所も、使命が人々から奪うもの(女王、女戦士、敗れた王)と、使命が築くものを秤にかけています。</p>`,
    cam: { target: geoAt(12.6, 39.6, 0), az: 0, el: 62, dist: 30 }, lit: 'road', look: {}, scene: 'map',
    fig: "カルタゴからラティウムへ",
  },
  {
    kicker: '5.1', title: "恋するディードー、止まる都市", sub: "アエネーイス 4.74–89",
    body: `
      <p class="lede">ウェヌスは、ディードーをアエネーアースに恋させました。第4巻は、恋を傷と炎として描き、それが女王の仕事に何をもたらすかを示します。</p>
      ${poem(4, 74, 79, "いま彼女はアエネーアースを連れて城壁の中ほどを進み、シドンの富と出来上がった都を見せる。話し始めて、声の途中で止まる。いま、日が傾くころ、同じ宴を求め、正気を失ってトロイアの苦難をもう一度聞きたがり、語る人の唇にまたすがりつく。")}
      <p>動詞に注目しましょう。${la("incipit effari mediaque in voce resistit")}、彼女は話し始めて途中で止まります。${la("iterum … iterum")}、何度も何度も、彼の物語を聞きたがります。${la('demens')}、「正気を失って」は、詩人の判断です。</p>
      ${poem(4, 86, 89, "始められた塔はそれ以上伸びず、若者たちは武器の練習も、港や戦に備えた胸壁の用意もしない。工事は中断されたまま宙に浮き、城壁の巨大な威嚇と、空と等しい高さのクレーンが残る。")}
      <p>図は86行から89行を示します。塔は半分しか建たず、若者たちは訓練から離れてさまよい、クレーン(赤)、${la("aequata machina caelo")}は動かずに宙に浮いています。${la("non … non")}の<b>首句反復</b>と、主語を遅らせる語順に注目しましょう。${la("pendent opera interrupta")}、工事は断ち切られて<i>宙に浮く</i>のです。第1巻(1.504)で${la("instans operi regnisque futuris")}、仕事に励んでいた女王は、止まってしまいました。この詩では、恋は都市にとっての脅威です。</p>
      <p><i>試験では:</i>「86行から89行が主に示すのは…」(ディードーの恋がカルタゴに及ぼす影響)、「${la('demens')}(78行)が示唆するのは…」(彼女が正気を失っていること)。</p>`,
    cam: { target: [ST.city, 3, 0], az: -10, el: 14, dist: 42 }, lit: 'crane', look: {}, scene: 'city',
    fig: "未完成のまま残された塔",
  },
  {
    kicker: '5.1', title: "ファーマ:怪物としての噂", sub: "アエネーイス 4.165–197",
    body: `
      <p class="lede">嵐の中で、ディードーとアエネーアースは同じ洞窟に避難し、大地とユーノーが婚礼の合図を送ります。ディードーはそれを結婚と呼び、噂はそれを広めます。</p>
      ${poem(4, 169, 172, "その日が死の最初の原因、災いの最初となった。ディードーは外見にも評判にも心を動かされず、もはや秘めた恋も企てない。彼女はそれを結婚と呼び、その名で自分の過ちを覆った。")}
      ${poem(4, 173, 177, "たちまち噂はリビアの大きな都市を駆け巡る。噂、これより速い悪はない。動くことで栄え、進むことで力を得る。はじめは恐れから小さく、やがて空に身を起こし、地を歩き、頭を雲の中に隠す。")}
      <p>ウェルギリウスは噂を<b>擬人化</b>し、さらに怪物にします(図では赤)。彼女は動くほどに大きくなり(${la("viresque adquirit eundo")})、${la('parva')}(小さく)始まって、頭を雲に隠すまでになります。体は、羽と同じ数の目、舌、口、耳に覆われています。</p>
      ${poem(4, 181, 183, "恐ろしく巨大な怪物で、体に羽が生えているのと同じ数だけ、下に油断のない目があり(言うも不思議)、同じ数の舌、同じ数の口が響き、同じ数の耳をそばだてる。")}
      <p>181行は、4つの長長格(スポンデウス)で脚韻を踏み、それが名指す怪物のように重々しく響きます(2つのエリジオンもあります、${la("monstr(um) horrend(um) ingens")})。</p>
      ${scanned('4.181')}
      <p>彼女は${la("tam ficti pravique tenax quam nuntia veri")}、「偽りと邪悪にしがみつくのは、真実の使者であるのと同じほど」(188)で、${la("facta atque infecta")}、したことも、しなかったことも歌います(190)。二人の恋人は冬を贅沢に過ごし、${la("regnorum immemores")}、自分たちの王国を忘れている、と。彼女は、ディードーが拒んだアフリカの王イアルバースのもとへ飛び、その祈りがユーピテルを物語に引き入れます。</p>`,
    cam: { target: [ST.fama, 3, 0], az: 0, el: 10, dist: 36 }, lit: 'fama', look: {}, scene: 'fama',
    fig: "ファーマ、目と舌",
  },
  {
    kicker: '5.2', title: "ディードーとアエネーアース:2つの演説", sub: "アエネーイス 4.305–361",
    body: `
      <p class="lede">ユーピテルはメルクリウスを遣わし、アエネーアースに出帆を命じます。ディードーは、彼が告げる前にそれを知り、彼に詰め寄ります。2つの演説は、この詩でもっとも有名な論争です。</p>
      ${poem(4, 305, 308, "不実な者よ、これほどの悪事を隠し、黙って私の国を去れると思ったのか。私たちの愛も、かつて交わした右手も、むごい死を迎えるディードーも、あなたを引き止めないのか。")}
      <p><b>ディードー</b>(左の葉。赤い行は問いで終わる)は、<b>修辞疑問</b>と訴えの嵐で論じます。彼女は彼を${la('perfide')}(不実な者)と呼び、${la("per ego has lacrimas dextramque tuam … per conubia nostra, per inceptos hymenaeos")}(314–316)と懇願します。${la('per')}の<b>首句反復</b>で、「この涙とあなたの右手にかけて…私たちの結婚にかけて、始まった婚礼にかけて」。最後は子どもへの願いで終わります。${la("si quis mihi parvulus aula luderet Aeneas")}、小さなアエネーアースが宮殿で遊んでくれたなら、と。</p>
      ${poem(4, 340, 347, "もし運命が、私が自分の占いに従って人生を送り、自分の意志で心配事を片づけることを許したなら、私はまずトロイアの都と、愛しい民の残りを世話し、プリアモスの高い屋根は立ち続け、私自身の手で、敗れた人々のために蘇ったペルガモンを築いただろう。だがいまグリュネイオスのアポロンはイタリアを大きく手に入れよと命じ、リュキアの神託もイタリアを命じた。これが私の愛、これが私の祖国だ。")}
      <p><b>アエネーアース</b>(右の葉。青い行は運命、神々、イタリアに訴える)は、${la('pauca')}、わずかな言葉、${la("Iovis monitis")}、「ユーピテルの警告によって」と答え、目を動かしません。彼は彼女を決して否定しません(${la("numquam, regina, negabo promeritam")})が、これが結婚だったことは否定します(${la("nec coniugis umquam praetendi taedas")})。彼の主張は運命にあります。アポロン、父の亡霊、息子の相続、メルクリウス自身。${la("hic amor, haec patria est")}:彼の愛はイタリアです。最後の言葉は半行です。${la("Italiam non sponte sequor")}、「私は自分の意志でイタリアを追うのではない」。</p>
      <p>彼は冷たいのか、義務に忠実なのか。APの小論文は、しばしばこの判断を求めます。義務を示す証拠は、神々の命令と、${la("curam sub corde premebat")}(332)、彼が苦しみを心の下に押し込めたことです。冷たさを示す証拠は、彼女の感情の奔流に対する、彼の${la("pro re pauca loquar")}です。よい小論文は両方を使います。</p>`,
    cam: { target: [ST.speech, 5.4, 0], az: 0, el: 6, dist: 36 }, lit: 'didoSpeech', look: {}, scene: 'speech',
    fig: "並んだ2つの演説",
  },
  {
    kicker: '5.3', title: "ディードーの影", sub: "アエネーイス 6.450–476",
    body: `
      <p class="lede">冥界で、恋のために死んだ者たちのなかに、アエネーアースは傷がまだ新しいディードーを見ます。今度は彼が心を込めて語り、彼女は黙っています。</p>
      ${poem(6, 450, 455, "その中を、傷まだ新しいフェニキアのディードーが、大きな森をさまよっていた。トロイアの英雄がそばに立ち、影の中にぼんやりと彼女を見分けたとき、それは月初めに雲間から昇る月を、見たか、見たと思う人のようで、彼は涙を流し、やさしい愛で彼女に語りかけた。")}
      <p>雲間に、見えたか、見えたと思っただけの新月の<b>直喩</b>が、ディードーをかすかで頼りない影にします。アエネーアース(青)は泣いて訴えます。${la("invitus, regina, tuo de litore cessi")}、「女王よ、望まずにあなたの岸を去った」(460)。これはカトゥルスの一行の反響で、彼は${la("iussa deum")}、神々の命令のせいにします。</p>
      ${poem(6, 469, 474, "彼女は顔をそむけ、目を地面に据えたまま、彼が始めた言葉にも、固い火打ち石やマルペッソスの岩のように立っているのと同じほど、顔色を変えない。ついに彼女は身を引きちぎって、敵意をこめて影の濃い林へ逃れ、そこでは前の夫シュカエウスが彼女の悩みに応え、愛に愛で返す。")}
      <p>図では、ディードー(赤)が向きを変え、林の中、シュカエウスのほうへ歩いていきます。この場面は第4巻と逆です。あのときは彼が${la("immota tenebat lumina")}、目を動かさずにいる人で(4.331–332)、彼女が懇願する人でしたが、ここでは彼女が石です。469行の韻律は:</p>
      ${scanned('6.469')}
      <p>${la('inimica')}に注目しましょう。彼女は敵として逃げます。ディードーの沈黙は、彼の言い訳に詩が与える答えです。そしてアエネーアースは${la("prosequitur lacrimis longe et miseratur euntem")}、涙とともに遠くまで彼女を追い、去っていく彼女を哀れみます。</p>`,
    cam: { target: [ST.shade + 1, 2.4, 0], az: 0, el: 16, dist: 34 }, lit: 'didoShade', look: {}, scene: 'shade',
    fig: "背を向けるディードー",
  },
  {
    kicker: '5.3', title: "英雄たちの行進:「ローマ人よ、忘れるな」", sub: "アエネーイス 6.788–800、847–853",
    body: `
      <p class="lede">Aeneas’s father Anchises shows him the souls waiting to be born as Romans: kings, generals, and at the center Augustus.</p>
      ${poem(6, 791, 795, "この人こそ、あなたに何度も約束されたと聞く人、神の子アウグストゥス・カエサルである。かつてサトゥルヌスが治めた野を通って、ラティウムに黄金時代を再び築き、ガラマンテス人やインド人の彼方まで、その支配を広げるだろう。")}
      <p>In the figure the future Romans file past (paper), Augustus among them in red. Vergil gives him the language of myth: ${la("aurea … saecula")}, a <b>golden age</b> again in the land where Saturn ruled, an empire past the stars and the sun’s path. This is the poem at its most Augustan: Vergil wrote under the patronage of Maecenas, Augustus’s adviser.</p>
      <p>The parade ends with a definition of Rome. Others (the Greeks) will sculpt bronze and marble, plead cases and map the stars better:</p>
      ${poem(6, 851, 853, "ローマ人よ、あなたは覚えておけ。権力で諸民族を治めること(これがあなたの技となる)、平和に慣習を課すこと、征服された者を容赦し、おごる者を戦で打ち倒すことを。")}
      ${scanned('6.853')}
      <p>The four “arts” are the plaques in the figure. The last pair, ${la("parcere subiectis et debellare superbos")}, sets mercy against conquest in perfect balance (<b>parallelism</b>; two infinitives, each with its object). Hold on to it: at the end of the poem, Aeneas faces a conquered enemy who begs to be spared.</p>`,
    cam: { target: [ST.parade, 2.4, 0], az: -8, el: 16, dist: 42 }, lit: 'artes', look: {}, scene: 'parade',
    fig: "ローマの技",
  },
  {
    kicker: '5.4', title: "ラティウム:ラティヌス、トゥルヌス、カミッラ", sub: "アエネーイス 7.45–58、783–792、803–817",
    body: `
      <p class="lede">Book 7 opens the second half with a second invocation and introduces the people of Italy: an old king, a proud rival and a warrior woman.</p>
      ${poem(7, 45, 49, "ラティヌス王は、すでに年老い、長い平和のうちに野と都市を治めていた。彼はファウヌスと、ラウレントゥムのニンフ、マリカの子と伝えられる。ピークスはファウヌスの父で、ピークスはあなたサトゥルヌスを自らの親と呼ぶ。あなたがこの血筋の最初の創始者である。")}
      <p>Latinus has no son; his only daughter, Lavinia, is courted by many, ${la("ante alios pulcherrimus omnis Turnus")}, “Turnus most handsome before all others,” favored by the queen. But portents of the gods stand in the way (7.58).</p>
      <p>In the catalogue of Italian warriors, Turnus (blue) is ${la("toto vertice supra")}, taller by a whole head, his helmet crested with the <b>Chimaera</b> breathing fire, and his shield showing <b>Io</b>, the girl loved by Jupiter and turned into a heifer, hated and hounded by Juno: images of fire and of Juno’s anger, both apt. The catalogue ends with Camilla (red):</p>
      ${poem(7, 805, 811, "女戦士。ミネルウァの糸巻き棒や羊毛のかごに、女の手を慣らした者ではなく、戦いに耐え、足の速さで風を追い越すよう鍛えられた乙女である。刈られない穀物の穂先の上を飛び、通りすがりにやわらかい穂を傷めず、あるいは海の真ん中をふくらむ波にかかって進み、素早い足の裏を水で濡らさない。")}
      <p>The figure shows the <b>hyperbole</b> of lines 808–809: she runs across the tops of the grain without bending a stalk. Notice the contrast built with ${la("non … sed")}: not the distaff and wool baskets of a Roman woman’s work, but war.</p>`,
    cam: { target: [ST.latium, 1.6, 0], az: 10, el: 16, dist: 31 }, lit: 'camilla', look: {}, scene: 'latium',
    fig: "穀物の上を駆けるカミッラ",
  },
  {
    kicker: '5.5', title: "カミッラの物語", sub: "アエネーイス 11.532–594",
    body: `
      <p class="lede">As Camilla rides into battle, Diana tells her nymph Opis the story of the girl’s childhood: why the goddess loves her, and why she will die.</p>
      <p>Her father Metabus, driven from the town of Privernum, fled with his infant daughter through enemies until the flooding river Amasenus blocked his way. Afraid to swim with her, he tied her to his spear:</p>
      ${poem(11, 556, 563, "その槍を大きな右手でつり合わせ、天に向かってこう語る。「やさしい方、森を耕す方、ラトーナの娘よ、父である私が、この娘をあなたの侍女として誓います。あなたの武器を最初に手にして、彼女は嘆願者として空を渡り、敵から逃れます。女神よ、願わくは彼女をあなたのものとして受け入れてください。いま、定まらぬそよ風に託されたこの子を。」彼はそう言い、腕を引いて、回した槍を投げる。水は鳴り、轟く川の上を、哀れなカミッラが、唸る投げ槍にのって逃げていく。")}
      <p>The figure follows the throw: the spear (red) arcs over the river with the child bound to it, and Metabus swims after it. Line 563 scans:</p>
      ${scanned('11.563')}
      <p>Look at ${la('infelix')} (563): the poet’s pity, looking ahead to her death. Diana’s story explains Camilla’s strangeness: raised in the wild on a mare’s milk, armed with a javelin as soon as she could walk, she wore a tiger skin instead of gold and a long robe, and refused every mother in Etruria who wanted her as a daughter-in-law, ${la("sola contenta Diana")} (582), content with Diana alone.</p>
      <p>Diana ends by grieving and promising revenge: whoever wounds Camilla’s sacred body will pay with his blood, ${la("Tros Italusque")}, Trojan or Italian (592). The gods take sides, but even Diana cannot stop fate (${la("fatis urgetur acerbis")}, 587).</p>`,
    cam: { target: [ST.camilla, 2.4, 0], az: 0, el: 26, dist: 40 }, lit: 'javelin', look: {}, scene: 'camilla',
    fig: "アマセヌス川を越えて",
  },
  {
    kicker: '5.6', title: "トロイア人の運命が決まる", sub: "アエネーイス 12.791–796、803–812、818–828",
    body: `
      <p class="lede">最後の決闘の前に、ユーピテルはユーノーの戦争を終わらせます。彼女はある条件つきで折れ、ローマがどうなるかを詩が決めます。</p>
      ${poem(12, 803, 806, "ことは終わりに来た。あなたはトロイア人を陸や波の上で追うことができ、言いようのない戦争に火をつけ、家を汚し、婚礼の歌を悲しみと混ぜることができた。これ以上試みることは、私が禁じる。")}
      <p>ユーノーは折れ(${la("cedo equidem")}、818)、${la("pro Latio … pro maiestate tuorum")}、ラティウムのため、そしてユーピテル自身の民の偉大さのために、ひとつだけ願います。</p>
      ${poem(12, 823, 828, "土着のラテン人に、古い名を変えよとも、トロイア人になってテウクリ人と呼ばれよとも、言葉を変え、衣を改めよとも命じないでください。ラティウムがあり、時代を越えてアルバの王たちがあり、イタリアの勇気で力強いローマの民がありますように。トロイアは滅びました。その名とともに、滅びたままにしておいてください。")}
      <p>図は、この取引を示します。青いタイルは残り(ラティウム、アルバの王たち、ローマの民、イタリアの勇気)、赤いタイルは沈みます(トロイアの名、その民の名、言葉と衣)。${la("sit … sint … sit")}の<b>首句反復</b>が、3つの願いでローマを築き、最後の行は${la("occidit, occideritque")}を繰り返して、トロイアを永遠に葬ります。ユーピテルは同意します(834–840行、必読範囲の外)。トロイア人は吸収され、ローマ人はラテン語を話すことになります。</p>
      <p>これが、序の${la("genus unde Latinum")}(1.6)に対する詩の答えです。ローマは起源ではトロイア人、名前と言葉と性格ではイタリアであり、カルタゴの女神ユーノーも、これと和解します。</p>`,
    cam: { target: [ST.bargain - 3, 0.6, 0], az: 0, el: 40, dist: 28 }, lit: 'keep', look: {}, scene: 'bargain',
    fig: "残るものと滅びるもの",
  },
  {
    kicker: '5.7', title: "最後の決闘", sub: "アエネーイス 12.919–952",
    body: `
      <p class="lede">詩は、敗れたトゥルヌスの上に立つアエネーアースで終わります。トゥルヌスは命乞いをします。彼が何をし、なぜそうしたかは、ラテン文学でもっとも議論される場面です。</p>
      ${poem(12, 919, 921, "トゥルヌスがためらう間に、アエネーアースは致命の槍を振りかざし、目で機会をはかり、全身で遠くから投げる。")}
      <p>槍は${la("atri turbinis instar")}、黒いつむじ風のように飛び、7枚重ねの盾の縁と彼の腿を貫きます(図は、盾の${M.LAYERS}枚の層とともに)。トゥルヌスはひざをつきます。彼は慈悲を求め、せめて遺体を父に返してほしいと言います。${la("vicisti … tua est Lavinia coniunx, ulterius ne tende odiis")}、「あなたの勝ちだ…ラウィニアはあなたの妻だ。憎しみをこれ以上押し進めるな」(936–938)。</p>
      <p>アエネーアースはためらい、その言葉は彼を動かしはじめていました。そのとき、トゥルヌスの肩に、パラスの帯(赤)を見ます。第10巻でトゥルヌスが殺した若いパラスから奪った剣帯で、アエネーアースは、そのパラスを守ると約束していたのでした。</p>
      ${poem(12, 945, 952, "彼は、猛々しい悲しみの形見と戦利品を目で飲みこんだのち、怒りに火をつけられ、憤怒に恐ろしくなって言う。「私のものの戦利品をまとったおまえが、私から奪い去られるというのか。パラスが、パラスが、この傷でおまえを生贄にし、おまえの罪ある血から償いを取る。」こう言うと、燃えながら、目の前の胸に剣を埋める。トゥルヌスの四肢は冷えてゆるみ、命はうめきとともに、憤りながら影の国へ逃れていった。")}
      ${scanned('12.952')}
      <p>証拠を両側から読みましょう。アエネーアースに不利なもの:${la("furiis accensus et ira terribilis")}、詩がほかの人物を断罪してきた<i>furor</i>(激情)の言葉と、アンキーセースの${la("parcere subiectis")}。彼に有利なもの:パラスと彼の父エウアンドロスへの${la('pietas')}(敬虔)、つまり復讐の義務です。951行は、嵐の中のアエネーアース自身を描いた言葉、${la("solvuntur frigore membra")}(1.92)を繰り返します。詩は、始まったところ、恐怖で人の四肢がゆるむところで終わるのです。そして最後の語は${la('umbras')}です。</p>`,
    cam: { target: [ST.duel - 2, 2.2, 0], az: 14, el: 12, dist: 34 }, lit: 'belt', look: {}, scene: 'duel',
    fig: "パラスの帯",
  },
];

export const PLATES = {
  road: { text: "第4巻から第7巻のトロイア人の道:カルタゴ、シチリア、クーマエ(冥界の入口)、テヴェレ川。", facts: () => [['places', String(M.PLACES.length)]] },
  places: { text: "第4巻から第12巻の場所:戦争のイタリア人は青、トロイア人が上陸する場所は赤。", facts: () => M.PLACES.map(p => [p.name, `第${p.book}巻`]) },
  towers: { text: "女王が恋をしている間、始められて放棄されたカルタゴの塔(4.86-88)。", facts: () => [['4.86', "non coeptae adsurgunt turres"]] },
  crane: { text: "空ほどの高さのクレーンが動かずにいる。“pendent opera interrupta”(4.88-89)。", facts: () => [['4.89', "aequataque machina caelo"]] },
  youth: { text: "若者たちはもう戦いの訓練も、港や胸壁の建設もしない(4.86-88)。", facts: () => [] },
  fama: { text: "ファーマ:はじめは小さく、進むにつれて大きくなり、頭が雲に届く(4.175-177)。", facts: () => [['4.173', M.PATTERN['4.173'] + ' + ¯ ×'], ['4.181', M.PATTERN['4.181'] + ' + ¯ ×']] },
  eyes: { text: "羽と同じ数の目、舌、口、耳(4.181-183)。図は見本を示します。", facts: () => [["示した目", String(M.EYES)], ["示した舌", String(M.TONGUES)]] },
  cities: { text: "彼女は屋根や高い塔にとまり、大きな都市をおびえさせる(4.186-187)。", facts: () => [] },
  didoSpeech: { text: "ディードーの演説、4.305-330、1行につき1本の棒。赤:問いのある行。", facts: () => [['lines', String(M.DIDO_SP.length)], ['questions', String(M.QUESTIONS.length)]] },
  aeneasSpeech: { text: "アエネーアースの返答、4.333-361。青:運命、神々、イタリアに訴える行。", facts: () => [['lines', String(M.AEN_SP.length)], ["最後の言葉", "Italiam non sponte sequor"]] },
  grove: { text: "嘆きの野にある、恋のために死んだ者たちの林(6.440-444)。", facts: () => [] },
  sychaeus: { text: "ディードーの最初の夫シュカエウスは、「彼女の愛に応える」(6.474)。", facts: () => [] },
  didoShade: { text: "ディードーの影は、火打ち石かマルペッソスの岩のように硬く、一言もなく背を向ける(6.469-471)。", facts: () => [['6.469', M.PATTERN['6.469'] + ' + ¯ ×']] },
  aeneasShade: { text: "アエネーアースは泣いて訴える。“invitus, regina, tuo de litore cessi”(6.460)。", facts: () => [] },
  moon: { text: "直喩:雲間に昇る新月を、人が見る、あるいは見たと思うように(6.453-454)。", facts: () => [] },
  parade: { text: "未来のローマ人の魂、ロムルスからアウグストゥスまで(6.756-886)。", facts: () => [['shown', M.PARADE.join(', ')]] },
  augustus: { text: "アウグストゥス・カエサル、divi genus。黄金時代を再び築く人(6.791-794)。", facts: () => [['6.792', "アウグストゥス・カエサル、divi genus"]] },
  anchises: { text: "アンキーセースは、冥界の丘から、これから生まれるローマ人を息子に見せる(6.752-755)。", facts: () => [] },
  artes: { text: "ローマの技:諸民族を治めること、平和に慣習を課すこと、征服された者を容赦すること、おごる者を戦で打ち倒すこと(6.851-853)。", facts: () => [['6.851', M.PATTERN['6.851'] + ' + ¯ ×'], ['6.853', M.PATTERN['6.853'] + ' + ¯ ×']] },
  turnus: { text: "ルトゥリ人の王トゥルヌス。兜の飾りはキマイラ、盾にはイオー(7.783-792)。", facts: () => [] },
  field: { text: "彼女がやわらかい穂を傷めずに駆け抜ける、刈られない穀物(7.808-809)。", facts: () => [] },
  camilla: { text: "ウォルスキ人の指導者カミッラ:羊毛を紡ぐ者ではなく、戦士(7.803-807)。", facts: () => [] },
  amasenus: { text: "増水したアマセヌス川が、メタブスの逃走をはばむ(11.547-549)。", facts: () => [] },
  metabus: { text: "プリウェルヌムの追放された王メタブスが、娘を追って泳ぐ(11.539-566)。", facts: () => [] },
  javelin: { text: "槍。幼子はコルクの樹皮に包まれ、その中ほどに結びつけられている(11.552-555)。", facts: () => [['11.563', M.PATTERN['11.563'] + ' + ¯ ×']] },
  vow: { text: "メタブスは、娘を侍女としてディアーナに誓う(11.557-560)。", facts: () => [] },
  keep: { text: "ユーノーが残してほしいと願うもの:ラテンの名、言葉、衣、アルバの王たち、イタリアの勇気で強いローマの民(12.823-827)。", facts: () => M.KEEP.map(w => ['stays', w]) },
  lose: { text: "滅びるもの:“occidit, occideritque sinas cum nomine Troia”(12.828)。", facts: () => M.LOSE.map(w => ['falls', w]) },
  aeneasDuel: { text: "ためらい、そして帯を見るアエネーアース(12.938-946)。", facts: () => [] },
  turnusDuel: { text: "片ひざをついて嘆願するトゥルヌス(12.926-938)。", facts: () => [] },
  shield: { text: "槍が貫く7枚重ねの盾(12.924-925)。", facts: () => [['layers', String(M.LAYERS)]] },
  spearDuel: { text: "槍は黒いつむじ風のように飛ぶ(12.923-924)。", facts: () => [] },
  belt: { text: "第10巻でトゥルヌスに殺されたパラスの帯。これを見て、アエネーアースはトゥルヌスを殺す(12.941-950)。", facts: () => [['12.952', M.PATTERN['12.952'] + ' + ¯ ×']] },
};
