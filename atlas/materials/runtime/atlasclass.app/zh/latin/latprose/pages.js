// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (Caesar, Gallic War, from The Latin Library); every English translation is
// written for Atlas, literal enough to check word by word, and says so. Numbers come from model.js.
import * as M from './model.js';
import { ST, geoAt, rowWidth, rowDepth } from './world.js';

// the camera on a sentence: far enough back to take in its whole row
const onRow = (key, el = 50) => ({ target: [ST[key], 0.6, rowDepth(key) / 2], az: 0, el: el + 6, dist: Math.max(30, rowWidth(key) * 2.7 + rowDepth(key) * 2.5) });

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "译文为Atlas而作。";
const la = t => `<span class="la"><i>${t}</i></span>`;
const en = t => `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${t}</p>`;
// Caesar's sections, Latin with their numbers, then the Atlas translation and the source
const cs = (keys, tr) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${keys.map(k => `<sup style="font: 10px var(--mono); color: var(--muted)">${k}</sup> ${M.C[k]}`).join(' ')}</blockquote>${tr ? en(tr) : ''}${src(`凯撒,<i>《高卢战记》</i>${keys[0]}${keys.length > 1 ? `–${keys.at(-1).split('.').at(-1)}` : ''}(The Latin Library)。${AT}`)}`;
// a sentence's words with their grammar, as a table
const parse = key => `<table style="font: 14px/1.4 var(--sans); border-collapse: collapse; margin: 8px 0">${M.S[key].words.map(w => `<tr><td style="padding: 2px 12px 2px 0; font: italic 16px var(--serif)">${w.w}</td><td style="padding: 2px 0; color: var(--muted)">${w.g}</td></tr>`).join('')}</table>`;
const H = M.HELV, B = M.BRIDGE;

export const PAGES = [
  {
    kicker: "第1章", title: "阅读拉丁语散文", sub: "格、动词和从句,以凯撒笔下的高卢为例",
    body: `
      <p class="lede">Every question on the AP Latin exam starts with reading: what a word means, what its ending does, how a clause fits the sentence. This chapter reviews that grammar on one of the clearest prose writers Rome had, Julius Caesar.</p>
      <p>Caesar (100–44 BCE) conquered Gaul from 58 to 50 BCE and wrote his own account of it, the <i>Commentarii de Bello Gallico</i> (<i>Gallic War</i>), in the third person: “Caesar did this, Caesar did that.” Its first sentence is the most famous in Latin prose:</p>
      ${cs(['1.1.1'], "整个高卢分为3个部分,其中比利时人居住一个,阿奎丹人居住另一个,而那些用他们自己的语言称为凯尔特人、用我们的语言称为高卢人的,居住第三个。")}
      <p>The figure lights the three parts in turn: the <b>Belgae</b> in the north, the <b>Aquitani</b> in the southwest, and the <b>Celtae</b> between. In the southeast, dark, is the Province, Rome’s own territory since the 120s BCE, which Caesar calls ${la("provincia nostra")}. The blue lines are the rivers he uses as borders: the Garumna (Garonne) between Aquitani and Celts, the Matrona (Marne) and Sequana (Seine) between Celts and Belgae, the Rhenus (Rhine) between Gaul and the Germans.</p>
      <p>The CED’s Unit 1 is Teacher’s Choice prose: about 1,650 words of Latin chosen by your teacher (Caesar is one suggested author). Its purpose is the grammar every later unit assumes, and the habits of a reader: read the whole sentence, find the verb, let the endings join the words, then translate. The AP exam asks for exactly this on sight passages, which are half of its multiple-choice questions.</p>`,
    cam: { target: geoAt(3.4, 47.2, 0), az: 0, el: 64, dist: 58 }, lit: 'parts', look: { helv: 0 }, scene: 'gaul',
    fig: "分成三部分的高卢",
  },
  {
    kicker: '1.1', title: "名词及其格", sub: "词尾说明名词在做什么",
    body: `
      <p class="lede">A Latin noun’s ending tells its <b>case</b>, and the case tells its job in the sentence. Word order is free because the endings carry the grammar.</p>
      ${parse('s1')}
      ${en(`“${M.S.s1.en}.” ${AT}`)}
      <p>The five cases you will meet everywhere:</p>
      <ul>
        <li><b>Nominative</b>: the subject, or a word renamed by a linking verb. ${la("Gallia")} is the subject; ${la('omnis')} and ${la('divisa')} describe it (red).</li>
        <li><b>Genitive</b>: “of,” possession or part: ${la("totius Galliae")}, “of all Gaul.”</li>
        <li><b>Dative</b>: “to” or “for,” the indirect object, and the object of verbs like ${la("persuadeo, impero, credo")}.</li>
        <li><b>Accusative</b>: the direct object, and the object of prepositions of motion: ${la("in partes tres")}, “into three parts” (blue).</li>
        <li><b>Ablative</b>: “by, with, from, in,” often with no preposition: means, manner, time, place, separation, cause.</li>
      </ul>
      <p>Two more: the <b>vocative</b>, for the person addressed (${la("Musa")} in the Aeneid’s proem), and the <b>locative</b>, for “at” a city or a few words like ${la('domi')} and ${la("Romae")}.</p>
      <p>The trap: an ending can belong to more than one case. ${la('-ae')} is genitive or dative singular, or nominative plural, of the first declension; ${la('-is')} is dative or ablative plural. Decide by the sentence: what does the verb need, and what does a nearby adjective agree with?</p>`,
    cam: onRow('s1', 38), lit: 's1', look: {}, scene: 's1',
    fig: "“Gallia est omnis divisa in partes tres”",
  },
  {
    kicker: '1.1', title: "一致、代词和关系从句", sub: "哪个词与哪个词搭配",
    body: `
      <p class="lede">Adjectives agree with their nouns in gender, number and case. Pronouns agree with what they stand for in gender and number; their case comes from their own job.</p>
      ${parse('s2')}
      ${en(`“${M.S.s2.en}.” ${AT}`)}
      <p>Three things to see in the rest of 1.1.1:</p>
      <ul>
        <li><b>The relative pronoun</b> ${la('quarum')} is genitive plural feminine because its antecedent is ${la('partes')} (feminine, plural) and in its own clause it means “of which.”</li>
        <li><b>Words left out</b> (ellipsis): ${la("aliam Aquitani")} borrows ${la('incolunt')}; ${la("unam, aliam, tertiam")} all mean ${la('partem')}; ${la('nostra')} means ${la("nostra lingua")}. Latin expects you to supply them.</li>
        <li><b>A relative clause with no stated antecedent</b>: ${la("qui … appellantur")}, “those who are called” (blue bar). The verb ${la('appellantur')} is passive, and with it ${la("Celtae")} and ${la("Galli")} are nominatives in the predicate: called <i>Celts</i>, called <i>Gauls</i>.</li>
      </ul>
      <p>${la("ipsorum lingua … nostra")}: “in their own language … in ours” is the first sign of a writer who never lets you forget who is speaking: a Roman, about other peoples.</p>
      <p>Two pronoun uses the exam likes: a relative at the start of a sentence often means “this” (${la("Qua de causa")}, “for this reason,” 1.1.4), and ${la('se')}/${la('suus')} refer to the subject of their own clause or, in indirect speech, to the speaker.</p>`,
    cam: onRow('s2', 40), lit: 's2c0', look: {}, scene: 's2',
    fig: "1.1.1 中的关系从句",
  },
  {
    kicker: '1.2', title: "动词:时态、语态和语气", sub: "奥尔格托里克斯说服赫尔维提人",
    body: `
      <p class="lede">A verb’s ending tells person and number; its stem and endings tell <b>tense</b> (when), <b>voice</b> (active or passive) and <b>mood</b> (indicative, subjunctive, imperative).</p>
      ${cs(['1.2.1', '1.2.2'], "赫尔维提人中最高贵、最富有的人远远是奥尔格托里克斯。在马尔库斯·梅萨拉和马尔库斯·皮索任执政官的那一年,他受到称王欲望的驱使,结成了贵族的阴谋集团,并说服本邦人带着全部力量离开自己的领土:既然他们在勇气上胜过所有人,夺取整个高卢的统治权是很容易的。")}
      ${parse('s3')}
      <ul>
        <li><b>Indicative</b> states a fact: ${la('fuit')}, ${la('fecit')}, ${la('persuasit')} (perfect: a completed action).</li>
        <li><b>Passive</b>: ${la('inductus')} (“led on”) is a perfect passive participle; ${la('appellantur')} is present passive.</li>
        <li><b>Subjunctive</b> in a dependent clause: ${la("ut … exirent")}, an <b>indirect command</b> after ${la('persuasit')}. The command was “go out!”; reported, it becomes “that they go out.”</li>
        <li><b>Deponent</b> verbs look passive but mean active: ${la('potiri')} (“to gain control of”), ${la('conantur')} (“they try,” 1.5.1), ${la("mortuus est")} (“he died,” 1.4.3).</li>
      </ul>
      <p><b>Sequence of tenses:</b> after a past main verb (${la('persuasit')}), the subjunctive is imperfect (${la('exirent')}) for the same time or later, pluperfect for earlier. After a present, it is present or perfect.</p>
      <p>Caesar often uses the <b>historical present</b>: ${la("diem dicunt")}, “they name a day,” for a past event. Translate it as past or present, but keep it consistent.</p>`,
    cam: onRow('s3', 38), lit: 's3c0', look: {}, scene: 's3',
    fig: "一个间接命令:ut … exirent",
  },
  {
    kicker: '1.2', title: "赫尔维提人和他们的边界", sub: "描述中的夺格",
    body: `
      <p class="lede">凯撒给了赫尔维提人一个离开家园的理由:他们的土地被自然条件围住了。</p>
      ${cs(['1.2.3', '1.2.4', '1.2.5'], "他更容易说服他们,因为赫尔维提人四面都被地势围困:一面是莱茵河,又宽又深,把赫尔维提人的土地与日耳曼人隔开;另一面是极高的汝拉山,位于塞广尼人和赫尔维提人之间;第三面是莱芒湖和罗讷河,把我们的行省与赫尔维提人隔开。由于这些原因,他们既不能走得很远,也不容易向邻人发动战争;因此,他们这些渴望作战的人感到十分痛苦。")}
      <p>图中点亮了赫尔维提人(红色)、他们北面和东面的莱茵河,以及从日内瓦湖在 Genava 流出的罗讷河。凯撒说,他们的领土长 ${H.long} 罗马里,宽 ${H.wide} 罗马里(${la("milia passuum CCXL … CLXXX")},1.2.6):他们认为这对他们的人数和战争中的荣耀来说太小了。</p>
      <p>看看这段描述是怎样构成的:${la("una ex parte … altera ex parte … tertia")},“一面……另一面……第三面”,三个<b>表示手段的夺格</b>(${la("flumine Rheno, monte Iura, lacu Lemanno et flumine Rhodano")})与 ${la('continentur')}(“他们被围住”)搭配。每个屏障都有一个关系从句(${la("qui … dividit")})来说明它的位置。这样有条理的文字很容易概括:说出三个屏障和结论即可。</p>
      <p>接着是他们准备工作的数字:他们烧毁了全部 ${H.oppida} 座城镇和约 ${H.vici} 个村庄,这样在回家的希望断绝之后,就更能面对一切危险;并且每人被命令从家中带上 ${H.months} 个月的磨好的粮食(1.5.2–3)。</p>`,
    cam: { target: geoAt(6.4, 46.9, 0), az: 0, el: 60, dist: 30 }, lit: 'helvetii', look: { helv: 1 }, scene: 'gaul',
    fig: "被围困的赫尔维提人",
  },
  {
    kicker: '1.2', title: "分词和夺格独立结构", sub: "交代背景的短语",
    body: `
      <p class="lede">A <b>participle</b> is a verbal adjective: it agrees with a noun like an adjective, and has tense and voice like a verb.</p>
      <ul>
        <li>Present active: ${la("-ns, -ntis")}, “-ing”: ${la('petentibus')}, “(to them) asking.”</li>
        <li>Perfect passive: ${la("-tus, -a, -um")}, “having been -ed”: ${la('divisa')}, ${la('inductus')}, ${la('comparatis')}.</li>
        <li>Future active: ${la('-urus')}, “about to”: ${la("portaturi erant")}, “they were going to carry” (1.5.3).</li>
      </ul>
      <p>When a noun and a participle in the <b>ablative</b> stand apart from the rest of the sentence, they form an <b>ablative absolute</b>, a phrase giving the circumstances:</p>
      ${parse('s4')}
      ${en(`“${M.S.s4.en}。”${AT}(直译:“一切事物已被为出发准备好”。)`)}
      <p>${la("omnibus rebus … comparatis")} (red) is not the subject or object of ${la('dicunt')}; it tells when, or since, or although. Translate it with “when,” “after,” “since” or “with … -ed” as the sense needs. Caesar uses it constantly: ${la("domum reditionis spe sublata")}, “with the hope of returning home removed” (1.5.3); ${la("regno occupato")}, “once the kingship was seized” (1.3.7).</p>
      <p>Two nouns can make one too, with no participle (Latin has no present participle of “to be”): ${la("M. Messala et M. Pisone consulibus")}, “Messala and Piso (being) consuls,” the Roman way to name a year (1.2.1).</p>`,
    cam: onRow('s4', 38), lit: 's4c0', look: {}, scene: 's4',
    fig: "1.6.3 中的夺格独立结构",
  },
  {
    kicker: '1.3', title: "间接引语", sub: "转述话语和想法",
    body: `
      <p class="lede">After a verb of saying, thinking, knowing or perceiving, Latin reports the statement with its subject in the <b>accusative</b> and its verb in the <b>infinitive</b>. English says “that”; Latin has no word for it.</p>
      ${parse('s5')}
      ${en(`“${M.S.s5.en}.” ${AT}`)}
      <p>Orgetorix’s argument (red) depends on ${la('persuasit')}: “(it is) very easy to gain control.” Inside it, ${la("cum … praestarent")} (blue) is a subordinate clause, and in indirect statement every subordinate clause goes into the subjunctive.</p>
      <p>The infinitive’s tense is relative to the main verb:</p>
      <ul>
        <li>present (${la('esse')}): the same time as the main verb: “that it <i>was</i>” after a past verb;</li>
        <li>perfect (${la('fuisse')}, ${la("pulsum esse")}): earlier: “that it <i>had been</i>”;</li>
        <li>future (${la("futurum esse")}, ${la("persuasuros [esse]")}): later: “that they <i>would</i> persuade.”</li>
      </ul>
      <p>For example, the Helvetii ${la('existimabant')} that they ${la("vel persuasuros vel vi coacturos")}: “they thought that they would either persuade (the Allobroges) or force them by violence” (1.6.3). ${la('esse')} is often left out with these participles, as here.</p>
      <p>And watch for ${la('se')}: in indirect statement it means the speaker. In ${la("se suis copiis … regna conciliaturum confirmat")} (1.3.6), ${la('se')} is Orgetorix: “he assures them that he will win kingdoms for them with his own forces.”</p>`,
    cam: onRow('s5', 40), lit: 's5c1', look: {}, scene: 's5',
    fig: "1.2.2 中的间接引语",
  },
  {
    kicker: '1.3', title: "虚拟式从句", sub: "目的、结果、cum、疑问句和条件句",
    body: `
      <p class="lede">Most subjunctives you meet are in dependent clauses. The word that introduces the clause, and what the main clause says, tell you which kind.</p>
      ${parse('s6')}
      ${en(`“${M.S.s6.en}.” ${AT}`)}
      <ul>
        <li><b>Result</b>: ${la('ut')} (negative ${la("ut non")}) after a word of degree (${la("tam, ita, sic, tantus, adeo")}) or a verb like ${la("fit, accidit")}: ${la("fiebat ut … vagarentur … possent")} (red), “it happened that they wandered … could.”</li>
        <li><b>Purpose</b>: ${la('ut')} or ${la('ne')}, “in order to”: ${la("sementes … facere, ut in itinere copia frumenti suppeteret")}, “to sow crops so that there might be a supply of grain on the march” (1.3.1).</li>
        <li><b>Indirect command</b>: ${la('ut/ne')} after a verb of asking or ordering (the last page).</li>
        <li><b>cum</b> + subjunctive: “when,” “since” or “although”: ${la("Cum civitas … ius suum exsequi conaretur … Orgetorix mortuus est")}, “when the state was trying to enforce its right, Orgetorix died” (1.4.3).</li>
        <li><b>Indirect question</b>: a question word + subjunctive after a verb of asking or knowing.</li>
        <li><b>Conditions</b>: ${la('si')}, ${la('nisi')}. Indicative for facts: ${la("si quod est admissum facinus … idem decernunt")}, “if any crime has been committed, they decide” (6.13.6). Subjunctive for the hypothetical: imperfect for “were … would,” pluperfect for “had … would have.”</li>
      </ul>
      <p>Telling purpose from result: purpose is what someone <i>intends</i> (negative ${la('ne')}); result is what <i>happens</i> (negative ${la("ut non")}), usually set up by a word of degree. In 1.2.4 nobody intended the Helvetii to wander less; it followed from their borders.</p>`,
    cam: onRow('s6', 42), lit: 's6c0', look: {}, scene: 's6',
    fig: "1.2.4 中的结果从句",
  },
  {
    kicker: '1.3', title: "动名词、动形词和目的分词", sub: "当作名词和形容词用的动词",
    body: `
      <p class="lede">Latin makes nouns and adjectives from verbs, and Caesar, writing about plans and preparations, uses them on every page.</p>
      ${parse('s7')}
      ${en(`“${M.S.s7.en}.” ${AT}`)}
      <ul>
        <li>The <b>gerund</b> is a verbal noun: ${la("bellandi cupidi")}, “eager <i>for making war</i>” (1.2.5). It has no nominative; English uses “-ing.”</li>
        <li>The <b>gerundive</b> is a verbal adjective, “to be -ed,” that agrees with a noun: ${la("ad eas res conficiendas")} (red), literally “for these things to be accomplished,” in good English “for accomplishing these things.” ${la('ad')} + gerund or gerundive, and ${la('causa')} + genitive, show <b>purpose</b>.</li>
        <li>With ${la('sum')}, the gerundive shows <b>necessity</b>, the <b>passive periphrastic</b>, with the person who must act in the dative: ${la("id sibi contendendum … existimabat")}, “he thought that this had to be striven for by him” (4.17.2), and ${la("concedendum non putabat")}, “he thought it was not to be granted” (1.7.3).</li>
        <li>The <b>supine</b> in ${la('-u')} follows an adjective: ${la("Perfacile factu esse")}, “that it was very easy <i>to do</i>” (1.3.5). (The ${la('-um')} supine shows purpose after a verb of motion.)</li>
      </ul>
      <p>On the exam, the question is often “The case and use of ${la('conficiendas')} is …” or “${la('contendendum')} expresses …”. Name both: gerundive, accusative, with ${la('ad')} for purpose; gerundive with an implied ${la('esse')}, showing obligation.</p>`,
    cam: onRow('s7', 38), lit: 's7c0', look: {}, scene: 's7',
    fig: "ad eas res conficiendas",
  },
  {
    kicker: '1.4', title: "凯撒在莱茵河上架桥", sub: "阅读技术性文字:《高卢战记》4.17",
    body: `
      <p class="lede">公元前 55 年,凯撒决定渡过莱茵河,而且不乘船:他说,乘船渡河既不够安全,也不符合他自己和罗马人民的尊严。所以他的军队修了一座桥。</p>
      ${cs(['4.17.3', '4.17.4', '4.17.5'], "他定下了这样的造桥方案。他把两根各粗一尺半的木桩连在一起,下端稍微削尖,按河水的深度量好长度,彼此相距两尺。他用机械把它们放入河中,再用夯锤打进去,不是像桩子那样笔直竖立,而是向前倾斜,顺着河水的方向倾倒;然后在它们对面,他在离下游一侧四十尺的地方,以同样的方式立起另外两根连在一起的木桩,朝向河水的力量和冲击。")}
      <p>图中按凯撒叙述的顺序搭建它。每一对<b>木桩</b>(粗 ${B.beam} 尺,相距 ${B.pairGap} 尺)顺着水流倾斜;在下游 ${B.between} 尺处,<b>相对的一对</b>逆着它倾斜。一根粗 ${B.trabs} 尺的<b>横梁</b>落入每对木桩之间的空隙,两根<b>支撑</b>(${la('fibulae')},红色)锁住每一端。然后是桥面、下游倾斜的<b>支撑桩</b>,以及上游的<b>防护桩</b>。</p>
      ${cs(['4.17.7'], "这些木桩被撑开并向相反方向捆紧之后,工程如此牢固,结构的性质又是这样,以致水的冲力越大,各部分就捆得越紧。")}
      <p>这正是凯撒要你看到的要点:河水本身让接缝越收越紧(看水流上涨)。这个句子是一个<b>结果从句</b>(${la("tanta … ut")}),其中包含一个比较结构 ${la("quo maior … hoc artius")}:“越大……就越紧”。</p>
      <p>技术性文字要求你一块一块地在脑中拼出画面:列出各部分,再列出数字(${la('sesquipedalia')}:1½ 尺;${la("pedum quadragenum")}:四十尺,分配数词)。图中的桥墩数量和间距是画出来的,原文并未给出。整座桥从开始运木材起 ${B.days} 天就完成了(${la(M.BRIDGE_418)},4.18.1)。</p>`,
    cam: { target: [ST.bridge, -1.2, 0], az: -36, el: 22, dist: 64 }, lit: 'fibulae', look: {}, scene: 'bridge',
    fig: "莱茵河上的桥,4.17",
  },
  {
    kicker: '1.4', title: "德鲁伊,以及见文即读", sub: "《高卢战记》6.13–14:概括与证据",
    body: `
      <p class="lede">In Book 6 Caesar pauses the war to describe the Gauls. Only two classes, he says, count for anything: the Druids and the knights. The common people are treated almost as slaves.</p>
      ${cs(['6.13.4', '6.13.5'], "前者参与神圣的事务,主持公共和私人的祭祀,解释宗教问题;大批年轻人为了受教而聚集到他们那里,他们在这些人中备受尊崇。因为他们几乎对所有公共和私人的争端作出裁决,并且,")}
      ${cs(['6.13.10'], "每年固定的时间,他们在卡尔努特人的领土上一处神圣的地方集会,这个地区被认为是整个高卢的中心。所有有争端的人都从四面八方来到这里,服从他们的裁决和判决。")}
      ${cs(['6.14.3'], "据说他们在那里背诵大量的诗句。因此有些人要受训二十年。")}
      <p>The figure shows the order Caesar describes: Druids (red) and knights (blue) above, the common people below; and the assembly gathering round the chief Druid (${la("his … omnibus druidibus praeest unus")}, 6.13.8).</p>
      <p><b>Reading at sight</b>, as the exam asks for half its multiple-choice questions:</p>
      <ol>
        <li>Read the English introduction and the whole passage first, for the gist.</li>
        <li>Sentence by sentence: find the main verb, its subject and object; bracket the clauses (${la("ut, cum, qui, si")}); match adjectives by their endings.</li>
        <li>Use what you know: here, Roman ideas of priests and judges, and Caesar’s habit of explaining Gallic customs to Roman readers.</li>
      </ol>
      <p><b>Summarizing</b> means the main idea and the sequence, in your own words: “The Druids are priests and judges, trained for years by memorizing verses, and meet once a year in the Carnutes’ land to settle disputes.” <b>Citing evidence</b> (Reading 1.4) means quoting the Latin that supports a claim and explaining it: the claim “Caesar presents the Druids as powerful” is supported by ${la("magnoque hi sunt apud eos honore")} and ${la("eorumque decretis iudiciisque parent")}, where everyone obeys their decisions.</p>`,
    cam: { target: [ST.druids - 1.5, 1.2, 0], az: 0, el: 24, dist: 70 }, lit: 'assembly', look: {}, scene: 'druids',
    fig: "德鲁伊和集会",
  },
];

const words = key => M.S[key].words.length;
export const PLATES = {
  parts: { text: "凯撒所说的高卢三部分:北面的比利时人、西南的阿奎丹人、夹在中间的凯尔特人(Galli)。依他所述的河流绘制,并非实测。", facts: s => [['lit', M.PARTS[M.gaulU(M.U(s, 'gaul')).k].name]] },
  province: { text: "行省:Gallia Narbonensis,自公元前 120 年代起属于罗马。凯撒称它为“provincia nostra”。", facts: () => [] },
  helvetii: { text: "赫尔维提人被莱茵河、汝拉山以及日内瓦湖和罗讷河围住(1.2.3)。", facts: () => [['territory', `${H.long} × ${H.wide} 罗马里`], ["被烧毁的城镇", `${H.oppida};村庄约 ${H.vici}`]] },
  rivers: { text: "凯撒指为边界的河流,从源头到河口。", facts: () => M.RIVERS.map(r => [r.name.split(' ')[0], r.name.split('(')[1].replace(')', '')]) },
  places: { text: "Genava,罗讷河上的桥在此被拆毁(1.7.2);卡尔努特人的土地,德鲁伊在此集会(6.13.10);莱茵河上的桥,可能在科布伦茨附近。", facts: () => [] },
  ...Object.fromEntries(['s1', 's2', 's3', 's4', 's5', 's6', 's7'].flatMap(k => [
    [k, { text: `凯撒 ${M.S[k].ref},逐词按他的顺序排列。把鼠标悬停在方块上可查看它的语法。`, facts: () => [['words', String(words(k))], ['translation', M.S[k].en]] }],
    [`${k}agree`, { text: "弧线连接性、数、格一致的词,或连接动词和它所支配的格。", facts: () => M.S[k].arches.map(([i, j]) => [M.S[k].words[i].w, M.S[k].words[j].w]) }],
    ...M.S[k].clauses.map(([i0, i1, , lab], c) => [`${k}c${c}`, { text: `${lab[0].toUpperCase()}${lab.slice(1)}.`, facts: () => [["拉丁语", M.S[k].words.slice(i0, i1 + 1).map(w => w.w).join(' ')]] }]),
  ])),
  river: { text: "莱茵河:宽阔、湍急、深(4.17.2)。图中的水画成 18 尺深;凯撒没有给出深度。", facts: () => [["画出的深度", `${B.depth} ft`]] },
  current: { text: "水流。木桩倾斜,使得水流推得越猛,接缝就越紧(4.17.7)。", facts: () => [] },
  posts: { text: "粗一尺半的成对木桩,相距两尺,下端削尖,顺着水流倾斜打入。", facts: () => [['thick', `${B.beam} ft`], ['apart', `${B.pairGap} ft`]] },
  opposed: { text: "相对的一对,在下游四十尺处,逆着水流倾斜。", facts: () => [['distance', `${B.between} ft`]] },
  trabs: { text: "粗两尺的横梁,嵌入每对木桩顶端两尺宽的空隙中。", facts: () => [['thick', `${B.trabs} ft`]] },
  fibulae: { text: "横梁每一端各有两根支撑:它们把木桩撑开,并把横梁固定住。", facts: () => [["每根横梁", '4']] },
  deck: { text: "桥面:木材纵向铺设,再铺杆子和柳条编的板(4.17.8)。", facts: () => [] },
  buttress: { text: "在下游一侧斜着打入的桩,与桥身相连,像撞城槌一样承受河水的力量(4.17.9)。", facts: () => [] },
  fenders: { text: "上游稍远处的防护桩,用来抵挡被派来撞毁桥的树干或船只(4.17.10)。", facts: () => [] },
  classes: { text: "“有一定地位和荣誉的”两个阶层:德鲁伊和骑士(6.13.1-3)。", facts: () => [] },
  druids: { text: "德鲁伊:祭司、教师和法官,免服兵役和赋税(6.13.4-6.14.1)。", facts: () => [['training', `长达 ${M.DRUIDS.years} 年`]] },
  knights: { text: "骑士:武士贵族(6.15)。", facts: () => [] },
  plebs: { text: "“plebes paene servorum habetur loco”:平民几乎被当作奴隶。", facts: () => [] },
  chief: { text: "有一位德鲁伊统领全体,拥有最高权威(6.13.8)。", facts: () => [] },
  assembly: { text: "每年一次,在卡尔努特人的领土上,即“被认为是整个高卢中心”的地方,德鲁伊们坐下来裁决(6.13.10)。", facts: () => [['gathering', `${M.CROWD} drawn`]] },
};
