// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library, pliny.ep6, ep7, ep10); every English translation is written
// for Atlas, literal enough to check word by word, and says so. Numbers come from model.js.
import * as M from './model.js';
import { ST, geoAt } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "译文为Atlas而作。";
const n0 = n => n.toLocaleString('en-US');
// sections a-b of a letter as a prose passage with section numbers, then an Atlas translation
const prose = (l, a, b, en) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${M.sec(l, a, b).map(x => `<sup>${x.n}</sup> ${x.text}`).join(' ')}</blockquote>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(`普林尼,<i>《书信集》</i>${l}.${a}${b > a ? `–${b}` : ''}(The Latin Library)。${AT}`)}`;
const la = t => `<span class="la"><i>${t}</i></span>`;

export const PAGES = [
  {
    kicker: "第 3 章", title: "普林尼：鬼魂、图拉真与卡尔普尔尼娅", sub: "书信 7.27、10.5–7、10.37、10.90、6.4 和 6.7",
    body: `
      <p class="lede">Pliny the Younger published nine books of letters to his friends, and a tenth book of letters to and from the emperor Trajan was published with them. This chapter reads the rest of his required letters: a ghost story, three pieces of government business, and two love letters.</p>
      <p>Pliny (61–c. 113 CE) was a lawyer, senator and consul. Near the end of his life Trajan sent him to govern <b>Bithynia-Pontus</b> (red on the map), on the south shore of the Black Sea, from ${M.GOVERNOR[0]} to ${M.GOVERNOR[1]} CE. From there he wrote to Trajan about everything: buildings, fires, money, Christians, and favors for his friends. Trajan answered, briefly.</p>
      <p>The letters move around the Roman world: Athens and Carthage in the ghost letter (7.27), Nicomedia and Sinope in the letters on aqueducts (10.37, 10.90), Alexandria in the letters on his doctor’s citizenship (10.5–7), and Campania, where his wife Calpurnia was recovering, in the letters to her (6.4, 6.7).</p>
      <p>As in Unit 2, read them as <b>literary</b> letters: Pliny revised and published his own correspondence. Even a request to the emperor is shaped to show its writer as loyal, careful and grateful, and a ghost story is shaped as a philosophical question to a learned friend.</p>
      <p>This is CED Unit 3. Its Reading 3.3 is a Teacher’s Choice prose reading; the first chapter of this book reads prose at sight.</p>`,
    cam: { target: geoAt(23, 38.5, 0), az: 0, el: 64, dist: 60 }, lit: 'province', look: {}, scene: 'map',
    fig: "书信中的地点",
  },
  {
    kicker: '3.1', title: "鬼魂存在吗?库尔提乌斯·鲁弗斯", sub: "书信 7.27.1–4",
    body: `
      <p class="lede">Pliny writes to his friend Sura with a question: do ghosts (${la('phantasmata')}) have their own form and power, or do they take shape only from our fear?</p>
      ${prose('7.27', 1, 1, "闲暇让我有机会学习,让你有机会教导。所以我很想知道,你认为鬼魂是存在的、有自己的形状和某种神力,还是说它们空洞虚幻,只是从我们的恐惧中获得形象。")}
      <p>His first evidence is a story about Curtius Rufus, a man who later rose to govern Africa. When he was still poor and unknown, walking in a colonnade at dusk, a woman’s figure appeared to him, larger and lovelier than human:</p>
      ${prose('7.27', 2, 3, "她对吓坏了的他说,她是非洲,预言他的未来:他将前往罗马担任官职,甚至将带着最高权力回到同一个行省,并死在那里。一切都应验了。")}
      <p>The figure follows the prophecy: the towering figure (blue) and the four things she foretold (red), each fulfilled: ${la("Facta sunt omnia")}. When Curtius later fell ill in Africa, he judged the future by the past and gave up hope, though none of his people despaired.</p>
      <p>Look at the grammar of a prophecy: <b>indirect statement</b> after ${la('dixit')}, with future infinitives: ${la('iturum')} (= ${la("iturum esse")}), ${la('gesturum')}, ${la('reversurum')}, ${la('moriturum')}. Omens and portents mattered to Romans; Pliny presents them as evidence to be weighed.</p>`,
    cam: { target: [ST.africa + 1.6, 3, 0], az: 0, el: 12, dist: 51 }, lit: 'prophecy', look: {}, scene: 'africa',
    fig: "非洲预言他的未来",
  },
  {
    kicker: '3.1', title: "雅典的闹鬼之宅", sub: "书信 7.27.5–8",
    body: `
      <p class="lede">普林尼说,第二个故事更可怕:雅典的一座没有人能住的房子。</p>
      ${prose('7.27', 5, 5, "雅典有一座宽敞宽大的房子,却声名狼藉,凶险致命。在夜晚的寂静中,传来铁器的声音,如果你听得更仔细些,还有锁链的响声,起初较远,然后越来越近:不久出现了一个幽灵,是个老人,因瘦削和肮脏而憔悴不堪,胡须很长,头发倒竖;他腿上戴着脚镣,手上戴着锁链,并摇动着它们。")}
      <p>这座房子以可疑的低价出售或出租,但哲学家<b>阿忒诺多罗斯</b>(图中的红色)还是租下了它,${la("immo tanto magis")},反而更想租。他让人把一张躺椅摆在房子前部,要了写字板、笔和灯,把他的人打发到里面的房间,然后写作,这样空着的头脑就不会臆造出恐惧。</p>
      ${prose('7.27', 8, 8, "起初,和任何地方一样,是夜晚的寂静;然后铁器被撞击,锁链被晃动。他没有抬眼,没有放下笔,而是坚定心神,把耳朵堵住。然后喧闹声越来越大,越来越近,一会儿像是在门槛上,一会儿像是在门槛里面。他回头,看见并认出了别人讲给他听的那个身影。")}
      <p>注意<b>历史不定式</b>(${la("concuti, moveri, tollere, remittere, offirmare, crebrescere, adventare")}):把不定式当作主要动词来用,让动作变得急促。还有声音的层层推进:${la("longius primo, deinde e proximo")}、${la("iam ut in limine, iam ut intra limen")}。普林尼讲鬼故事的方式正是它该有的样子:慢慢地越来越近。</p>`,
    cam: { target: [ST.house - 1, 1, 0], az: 0, el: 52, dist: 36 }, lit: 'athenodorus', look: {}, scene: 'house',
    fig: "阿忒诺多罗斯在写字板前",
  },
  {
    kicker: '3.2', title: "鬼魂带路", sub: "书信 7.27.9–11",
    body: `
      <p class="lede">鬼魂招手;阿忒诺多罗斯挥手示意让它等一等,继续写作。当它在他头顶上摇响锁链时,他拿起灯跟了上去。</p>
      ${prose('7.27', 9, 11, "它站着,用手指招呼,像是在叫人。他则用手示意让它稍等,又俯身于蜡板和笔。它在写作者的头上摇响锁链。他回头看:它又像先前那样招手,他毫不迟疑地拿起灯跟随。它迈着缓慢的步子走,仿佛被锁链压得沉重。转入房子的庭院后,它突然消失,抛下了同伴。被抛下后,他拔了些草和叶子放在那个地方作为标记。第二天他去见官员,建议他们下令挖掘那个地方。发现了骸骨,被锁链缠绕着,身体被岁月和泥土腐蚀后,只把骸骨裸露地、被侵蚀地留在锁链里;骸骨被收集起来,由公家出资安葬。幽灵的灵魂依礼安息之后,这座房子就不再有鬼了。")}
      <p>图中跟随这段行走:鬼魂(蓝色)从房子前部带路到庭院,消失,然后骸骨被挖出。这个故事基于罗马人的一个信念:没有得到妥善安葬的死者无法安息(${la("rite conditis manibus")},即亡灵依礼安葬之后)。阿忒诺多罗斯的镇定正是关键:哲学家用理性面对恐怖,并解决了它。</p>
      <p>要留意的语法:<b>夺格独立结构</b>(${la("rite conditis manibus")});跨越整个句子与名词一致的分词(${la("ossa inserta catenis et implicita")});以及完成时与生动的现在时之间的转换(${la("stabat … significat … insonabat … respicit")})。</p>`,
    cam: { target: [ST.house + 0.6, 1, 0], az: 10, el: 48, dist: 39 }, lit: 'area', look: {}, scene: 'house',
    fig: "从前厅到庭院",
  },
  {
    kicker: '3.2', title: "剪发,以及躲过的危险", sub: "书信 7.27.12–16",
    body: `
      <p class="lede">Pliny ends with something he can vouch for himself: twice, in his own household, someone woke to find his hair cut in the night.</p>
      ${prose('7.27', 12, 12, "这些事我相信是基于那些断言它们的人的话;而这一件我可以向别人断言。我有一个被释奴,并非没有文化。他的弟弟和他睡在同一张床上。他仿佛看见有个人坐在床上,把刀子凑近他的头,甚至从他头顶剪下头发。天亮时,他自己头顶周围被剃过,头发散落在那里被发现。")}
      <p>A short time later a slave boy sleeping with the others in the pages’ quarters says two figures in white tunics came in through the windows, cut his hair and left. Nothing followed, says Pliny, except perhaps that he was not put on trial, as he would have been if Domitian, under whom this happened, had lived longer: a charge against him was found in Domitian’s desk. Since defendants let their hair grow, the cutting may have been a sign that the danger had passed.</p>
      <p>Domitian (emperor 81–96 CE) executed several senators; Pliny’s letters often look back on his reign as a time of terror. The letter ends where it began, with a request: ${la("Proinde rogo, eruditionem tuam intendas")}, “so I ask you to apply your learning,” and to argue both sides if he likes, but to come down on one, ${la("ne me suspensum incertumque dimittas")}, “so that you do not send me away doubtful and uncertain.”</p>
      <p><i>On the exam:</i> the structure of 7.27 is a good short-essay topic: a question, three stories ordered from report to personal experience, and a return to the question.</p>`,
    cam: { target: [ST.hair + 1.2, 0.8, 0], az: 0, el: 40, dist: 27 }, lit: 'hair', look: {}, scene: 'hair',
    fig: "夜里被剪掉的头发",
  },
  {
    kicker: '3.4', title: "尼科米底亚和锡诺普的引水渠", sub: "书信 10.37 和 10.90",
    body: `
      <p class="lede">As governor, Pliny found cities wasting money on public works. Nicomedia, his capital, had paid for two aqueducts and had no water.</p>
      ${prose('10.37', 1, 2, "主人,尼科米底亚人在一条引水渠上花了 3,318,000 塞斯特提乌斯,它没有完工就被搁置,甚至被拆毁;又在另一条引水渠上支出了 200,000。这一条也被放弃了,而那些白白浪费了这么多钱的人要有水,还需要新的花费。我亲自去了一处非常纯净的泉水,看来水应该从那里引来,就像最初尝试的那样,用拱形工程,使水不至于只到达城市平坦低洼的地方。还有极少数拱门仍然立着:有些可以用从先前工程中拆下的方石重新立起;我想,有一部分将不得不用砖来做,因为那样既更容易又更便宜。")}
      <p>The figure builds Pliny’s plan: water from a spring on high ground, carried on arches (${la("arcuato opere")}) so it can reach the high parts of the city. ${M.STANDING} arches still stand in squared stone; the rest rise again in brick (red), ${la("et facilius et vilius")}. Read the sums as editors read Pliny’s barred numerals: ${n0(M.NICO.first)} sesterces and ${n0(M.NICO.second)} more, ${n0(M.NICO_TOTAL)} in all, for nothing. He asks Trajan to send an ${la('aquilex')} (water engineer) or an ${la('architectus')} so it doesn’t happen again, and closes with flattery: the work’s usefulness and beauty would be worthy of Trajan’s age (Trajan’s building programs).</p>
      ${prose('10.90', 1, 2, "主人,锡诺普人缺水;看来可以从第十六块里程碑处引来又好又充足的水。不过,在水源附近一千多步的地方,有一处可疑的松软地段,我已下令暂时以很小的花费去勘察,看它能否承受并支撑这项工程。如果你,主人,把这种有利于健康和愉悦的工程赐给这座非常干渴的殖民城市,我们经办筹集的钱就不会缺少。")}
      <p>The numbers: water from the ${M.SINOPE_MILES}th milestone, ${M.SINOPE_MILES} Roman miles (a mile is ${n0(M.MILE_PACES)} paces, a pace ${M.PACE_FT} Roman feet), and a stretch of soft ground of a little over ${n0(M.SOFT_PACES)} paces. Pliny is careful: he tests the ground ${la("modico impendio")}, at small cost, before asking. Compare the tone of the two letters: Nicomedia’s waste is criticized; Sinope is ${la("valde sitientis coloniae")}, a very thirsty colony.</p>`,
    cam: { target: [ST.aqueduct - 1, 3, 0], az: -14, el: 14, dist: 51 }, lit: 'arches', look: {}, scene: 'aqueduct',
    fig: "石头和砖砌的拱门",
  },
  {
    kicker: '3.5', title: "为普林尼的医生求公民权", sub: "书信 10.5、10.6 和 10.7",
    body: `
      <p class="lede">Pliny asks Trajan to make his doctor a Roman citizen, discovers he has done it in the wrong order, and asks again.</p>
      ${prose('10.5', 1, 2, "主人,去年我被一场非常严重的疾病折磨,到了危及生命的地步,于是我雇了一位按摩医师;对于他的悉心照料,我只能借助你的恩典来报答同等的感谢。所以我请求你授予他罗马公民权。因为他是外邦人的身份,由一位外邦女子释放。他名叫哈尔波克拉斯,他的女恩主是塞奥的女儿塞穆提斯,她早已去世。")}
      <p>Trajan grants it. Then the problem (10.6): when Pliny sent Harpocras’s age and property, experts told him that, as an <b>Egyptian</b>, Harpocras should first have received <b>Alexandrian citizenship</b>, and only then Roman. Pliny admits his ignorance (he thought there was no difference between Egyptians and other foreigners) and asks for both. Trajan replies (10.7):</p>
      ${prose('10.7', 1, 1, "依照历代皇帝的惯例,我已决定不轻易授予亚历山大里亚公民权。但既然你已经为你的医生哈尔波克拉斯求得了罗马公民权,我也不忍心拒绝你的这个请求。你需要让我知道他来自哪个州,以便我给你写一封信,寄给我的朋友、埃及总督蓬佩尤斯·普兰塔。")}
      <p>The figure shows the steps: a freedman of a foreign (non-citizen) patroness, then Alexandrian citizen (blue), then Roman citizen (red). Citizenship brought rights: a legal trial, the vote, office for men. Manumission could lead to it; most enslaved people were never freed. The letters are also a picture of <b>patronage</b>: Pliny repays his doctor with the emperor’s favor, and Trajan grants what Pliny asks because it is Pliny who asks.</p>`,
    cam: { target: [ST.ladder, 2, 0], az: -10, el: 14, dist: 39 }, lit: 'steps', look: {}, scene: 'ladder',
    fig: "先是亚历山大里亚公民,再是罗马公民",
  },
  {
    kicker: '3.6', title: "写给卡尔普尔尼娅的信", sub: "书信 6.4 和 6.7",
    body: `
      <p class="lede">Pliny’s wife Calpurnia, much younger than he, has gone to Campania to recover from an illness. He cannot go with her.</p>
      ${prose('6.4', 4, 5, "但现在,对你不在身边和你身体虚弱的思虑,以不确定而多样的焦虑使我惊恐。我害怕一切,想象一切,而且,正如恐惧者的天性,我偏偏虚构出我最憎恶的那些事。所以我更加急切地请求你,每天用一封甚至两封信来照顾我的恐惧。因为我读信的时候会更安心,而一读完就又会害怕。")}
      <p>Look at the style of feeling: the <b>parallelism</b> and <b>anaphora</b> of ${la("Vereor omnia, imaginor omnia")}; the paradox that ends the letter, calm only while reading, afraid again once he has read (${la("Ero enim securior dum lego, statimque timebo cum legero")}), with the future perfect ${la('legero')}.</p>
      ${prose('6.7', 1, 3, "你写道,我不在让你很难受,你只有一点安慰,就是你拿着我的书代替我,甚至常常把它们放在我的位置上。你想念我们,我很高兴,你从这些慰藉中得到安宁,我也很高兴;我反过来一遍遍读你的信,一次又一次地捧在手里,像是新的一样。但我因此对你的思念更加炽烈:因为一个人的书信有这么多的甜美,她的谈话该有多么温柔!不过,还是请你尽可能经常地写信,尽管这让我既欣喜又痛苦。")}
      <p>In the figure, letters cross between them, red from Pliny and blue from Calpurnia: he asks for up to ${M.PER_DAY} a day. In 6.7 she holds his books (${la("libellos meos")}) in his place. Notice the tender diminutive ${la('corpusculo')} (6.4.2) and the closing paradox ${la("ita me delectet ut torqueat")}, a <b>result clause</b>: it delights him so much that it torments him.</p>
      <p>These are also published letters, and they show Pliny as a devoted husband, an ideal Roman marriage of affection. The CED asks you to think about Roman women’s lives here: what do we learn about Calpurnia only through what he says?</p>`,
    cam: { target: [ST.letters, 2.4, 0], az: 0, el: 14, dist: 45 }, lit: 'epistulae', look: {}, scene: 'letters',
    fig: "往来的书信",
  },
];

export const PLATES = {
  province: { text: "比提尼亚-本都,普林尼在黑海南岸的行省,现在属于土耳其。", facts: () => [['governor', `公元 ${M.GOVERNOR[0]}-${M.GOVERNOR[1]} 年`]] },
  places: { text: "书信中的地点:罗马(图拉真)、尼科米底亚和锡诺普(引水渠)、雅典和迦太基(7.27)、亚历山大里亚(哈尔波克拉斯)。", facts: () => M.PLACES.map(p => [p.name, p.role]) },
  curtius: { text: "库尔提乌斯·鲁弗斯,身影出现时贫穷无名,后来成为非洲总督。", facts: () => [] },
  africa: { text: "那身影:“Africam se futurorum praenuntiam dixit”,她说她是非洲,预言未来。", facts: () => [] },
  prophecy: { text: "她所预言的事,一件接一件地应验了:“Facta sunt omnia.”", facts: () => M.PROPHECY.map((p, k) => [String(k + 1), p]) },
  house: { text: "雅典的房子平面图:房间围着庭院。", facts: () => [] },
  area: { text: "鬼魂消失、骸骨被发现的庭院。", facts: () => [] },
  athenodorus: { text: "哲学家阿忒诺多罗斯,为了不让头脑臆造出恐惧而写作(7.27.7)。", facts: () => [] },
  ghost: { text: "idolon:一个戴着锁链的老人,用手指招呼。", facts: () => [['beckons', String(M.BECKONS)]] },
  sleepers: { text: "被释奴的弟弟和奴隶男孩,各自在夜里被剪了头发(7.27.12-13)。", facts: () => [] },
  hair: { text: "黎明时发现的被剪掉的头发(7.27.12-13)。", facts: () => [] },
  scrinium: { text: "图密善的书桌,里面发现了对普林尼的一项指控(7.27.14)。", facts: () => [] },
  spring: { text: "纯净的泉水,位置高到水可以流到上城。", facts: () => [] },
  arches: { text: "拱门:少数仍然立着,是方石的,其余的要用砖建造,更容易也更便宜(10.37.2)。", facts: () => [['standing', String(M.STANDING)], ['spent', `${n0(M.NICO_TOTAL)} sesterces`]] },
  channel: { text: "拱门顶上的水道输送水。", facts: () => [["锡诺普", `${M.SINOPE_MILES} miles`]] },
  steps: { text: "哈尔波克拉斯的道路:被一位外邦女子释放,然后成为亚历山大里亚公民,再成为罗马公民。", facts: () => M.STEPS.map(t => [t.note, t.name]) },
  harpocras: { text: "哈尔波克拉斯,普林尼的医生(iatraliptes),一位埃及被释奴。", facts: () => [] },
  pliny: { text: "普林尼,因公务被留在罗马。", facts: () => [] },
  calpurnia: { text: "卡尔普尔尼娅,在坎帕尼亚养病。", facts: () => [] },
  epistulae: { text: "往来的书信:他要求每天一封甚至两封(6.4.5)。", facts: () => [["每天", `上至 ${M.PER_DAY}`]] },
  libelli: { text: "他的书,她拿着它们代替他(6.7.1)。", facts: () => [] },
};
