// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (Caesar, Gallic War, from The Latin Library); every English translation is
// written for Atlas, literal enough to check word by word, and says so. Numbers come from model.js.
import * as M from './model.js';
import { ST, geoAt, rowWidth, rowDepth } from './world.js';

// the camera on a sentence: far enough back to take in its whole row
const onRow = (key, el = 50) => ({ target: [ST[key], 0.6, rowDepth(key) / 2], az: 0, el: el + 6, dist: Math.max(30, rowWidth(key) * 2.7 + rowDepth(key) * 2.5) });

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "譯文為 Atlas 所撰。";
const la = t => `<span class="la"><i>${t}</i></span>`;
const en = t => `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${t}</p>`;
// Caesar's sections, Latin with their numbers, then the Atlas translation and the source
const cs = (keys, tr) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${keys.map(k => `<sup style="font: 10px var(--mono); color: var(--muted)">${k}</sup> ${M.C[k]}`).join(' ')}</blockquote>${tr ? en(tr) : ''}${src(`凱撒，《<i>高盧戰記</i>》${keys[0]}${keys.length > 1 ? `–${keys.at(-1).split('.').at(-1)}` : ''}（拉丁文圖書館）。${AT}`)}`;
// a sentence's words with their grammar, as a table
const parse = key => `<table style="font: 14px/1.4 var(--sans); border-collapse: collapse; margin: 8px 0">${M.S[key].words.map(w => `<tr><td style="padding: 2px 12px 2px 0; font: italic 16px var(--serif)">${w.w}</td><td style="padding: 2px 0; color: var(--muted)">${w.g}</td></tr>`).join('')}</table>`;
const H = M.HELV, B = M.BRIDGE;

export const PAGES = [
  {
    kicker: "第 1 章", title: "閱讀拉丁語散文", sub: "格、動詞與子句，以凱撒的高盧為例",
    body: `
      <p class="lede">Every question on the AP Latin exam starts with reading: what a word means, what its ending does, how a clause fits the sentence. This chapter reviews that grammar on one of the clearest prose writers Rome had, Julius Caesar.</p>
      <p>Caesar (100–44 BCE) conquered Gaul from 58 to 50 BCE and wrote his own account of it, the <i>Commentarii de Bello Gallico</i> (<i>Gallic War</i>), in the third person: “Caesar did this, Caesar did that.” Its first sentence is the most famous in Latin prose:</p>
      ${cs(['1.1.1'], "整個高盧分為三個部分，其中比利其人居住一部分，阿奎丹人居住另一部分，而用他們自己的語言稱為凱爾特人、用我們的語言稱為高盧人的，居住第三部分。")}
      <p>The figure lights the three parts in turn: the <b>Belgae</b> in the north, the <b>Aquitani</b> in the southwest, and the <b>Celtae</b> between. In the southeast, dark, is the Province, Rome’s own territory since the 120s BCE, which Caesar calls ${la("provincia nostra")}. The blue lines are the rivers he uses as borders: the Garumna (Garonne) between Aquitani and Celts, the Matrona (Marne) and Sequana (Seine) between Celts and Belgae, the Rhenus (Rhine) between Gaul and the Germans.</p>
      <p>The CED’s Unit 1 is Teacher’s Choice prose: about 1,650 words of Latin chosen by your teacher (Caesar is one suggested author). Its purpose is the grammar every later unit assumes, and the habits of a reader: read the whole sentence, find the verb, let the endings join the words, then translate. The AP exam asks for exactly this on sight passages, which are half of its multiple-choice questions.</p>`,
    cam: { target: geoAt(3.4, 47.2, 0), az: 0, el: 64, dist: 58 }, lit: 'parts', look: { helv: 0 }, scene: 'gaul',
    fig: "分成三部分的高盧",
  },
  {
    kicker: '1.1', title: "名詞與它們的格", sub: "詞尾說明名詞在做什麼",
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
    kicker: '1.1', title: "一致、代名詞與關係子句", sub: "哪個詞配哪個詞",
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
    fig: "1.1.1 中的關係子句",
  },
  {
    kicker: '1.2', title: "動詞：時態、語態與語氣", sub: "奧爾格托里克斯說服赫爾維提人",
    body: `
      <p class="lede">A verb’s ending tells person and number; its stem and endings tell <b>tense</b> (when), <b>voice</b> (active or passive) and <b>mood</b> (indicative, subjunctive, imperative).</p>
      ${cs(['1.2.1', '1.2.2'], "在赫爾維提人當中，奧爾格托里克斯是最高貴、最富有的人。馬爾庫斯·梅薩拉和馬爾庫斯·庇索任執政官時，他被稱王的慾望所驅使，與貴族結成密謀，說服全邦帶著全部人馬離開自己的領土：他們在勇氣上勝過所有人，所以要取得整個高盧的控制權是非常容易的。")}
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
    fig: "間接命令：ut … exirent",
  },
  {
    kicker: '1.2', title: "赫爾維提人與他們的邊界", sub: "描寫中的奪格",
    body: `
      <p class="lede">凱撒給了赫爾維提人一個離開家園的理由：他們的土地被自然環境困住了。</p>
      ${cs(['1.2.3', '1.2.4', '1.2.5'], "他更容易說服他們這樣做，是因為赫爾維提人被地形從四面八方圍住：一邊是非常寬、非常深的萊茵河，把赫爾維提人的土地和日耳曼人隔開；另一邊是非常高的汝拉山，位於塞夸尼人和赫爾維提人之間；第三邊是萊芒湖和羅訥河，把我們的行省和赫爾維提人隔開。由於這些緣故，他們活動範圍不大，也比較難以向鄰人發動戰爭；因此，這些好戰的人心中充滿了強烈的怨憤。")}
      <p>圖中亮起的是赫爾維提人（紅色）、他們北邊和東邊的萊茵河，以及從日內瓦的萊芒湖流出的羅訥河。凱撒說，他們的領土長 ${H.long} 英里、寬 ${H.wide} 英里（${la("milia passuum CCXL … CLXXX")}，1.2.6）：他們認為這對他們的人口和戰爭榮耀來說太小了。</p>
      <p>看看這段描寫是怎麼建構的：${la("una ex parte … altera ex parte … tertia")}，「一邊……另一邊……第三邊」，三個<b>表示方法的奪格</b>（${la("flumine Rheno, monte Iura, lacu Lemanno et flumine Rhodano")}）搭配 ${la('continentur')}，「他們被圍住」。每道屏障都有一個關係子句（${la("qui … dividit")}）來標出位置。這麼有條理的文字很容易摘要：說出三道屏障和結論即可。</p>
      <p>接著是他們準備的數字：他們燒掉了全部 ${H.oppida} 座城鎮和大約 ${H.vici} 個村莊，這樣一來，回家的希望消失，他們就會更有準備面對每一種危險；每個人還被命令從家裡帶 ${H.months} 個月份的磨好的穀物（1.5.2–3）。</p>`,
    cam: { target: geoAt(6.4, 46.9, 0), az: 0, el: 60, dist: 30 }, lit: 'helvetii', look: { helv: 1 }, scene: 'gaul',
    fig: "被困住的赫爾維提人",
  },
  {
    kicker: '1.2', title: "分詞與獨立奪格", sub: "一個設定場景的片語",
    body: `
      <p class="lede">A <b>participle</b> is a verbal adjective: it agrees with a noun like an adjective, and has tense and voice like a verb.</p>
      <ul>
        <li>Present active: ${la("-ns, -ntis")}, “-ing”: ${la('petentibus')}, “(to them) asking.”</li>
        <li>Perfect passive: ${la("-tus, -a, -um")}, “having been -ed”: ${la('divisa')}, ${la('inductus')}, ${la('comparatis')}.</li>
        <li>Future active: ${la('-urus')}, “about to”: ${la("portaturi erant")}, “they were going to carry” (1.5.3).</li>
      </ul>
      <p>When a noun and a participle in the <b>ablative</b> stand apart from the rest of the sentence, they form an <b>ablative absolute</b>, a phrase giving the circumstances:</p>
      ${parse('s4')}
      ${en(`「${M.S.s4.en}。」${AT}（直譯：「所有事物已被為出發準備好。」）`)}
      <p>${la("omnibus rebus … comparatis")} (red) is not the subject or object of ${la('dicunt')}; it tells when, or since, or although. Translate it with “when,” “after,” “since” or “with … -ed” as the sense needs. Caesar uses it constantly: ${la("domum reditionis spe sublata")}, “with the hope of returning home removed” (1.5.3); ${la("regno occupato")}, “once the kingship was seized” (1.3.7).</p>
      <p>Two nouns can make one too, with no participle (Latin has no present participle of “to be”): ${la("M. Messala et M. Pisone consulibus")}, “Messala and Piso (being) consuls,” the Roman way to name a year (1.2.1).</p>`,
    cam: onRow('s4', 38), lit: 's4c0', look: {}, scene: 's4',
    fig: "1.6.3 中的獨立奪格",
  },
  {
    kicker: '1.3', title: "間接陳述", sub: "轉述話語與想法",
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
    fig: "1.2.2 中的間接陳述",
  },
  {
    kicker: '1.3', title: "虛擬式子句", sub: "目的、結果、cum、疑問與條件",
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
    fig: "1.2.4 中的結果子句",
  },
  {
    kicker: '1.3', title: "動名詞、動形詞與目的分詞", sub: "當名詞和形容詞用的動詞",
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
    kicker: '1.4', title: "凱撒的萊茵河橋", sub: "閱讀技術性文字：《高盧戰記》4.17",
    body: `
      <p class="lede">西元前 55 年，凱撒決定渡過萊茵河，而且不用船：他說，乘船渡河既不夠安全，也不符合他自己和羅馬人民的尊嚴。於是他的軍隊建造了一座橋。</p>
      ${cs(['4.17.3', '4.17.4', '4.17.5'], "他為這座橋制定了這樣的計畫。他把兩根各一英尺半粗的木樁連在一起，下端稍微削尖，長度依河水的深度量好，兩根之間相隔兩英尺。他用機械把它們放入河中，再用撞槌打進去，不是像樁子那樣垂直，而是向前傾斜，順著河水的流向傾倒；然後在對面，距離下方四十英尺處，立起同樣連接的另外兩根，迎著河水的力量和衝勢。")}
      <p>圖中依凱撒的順序來建造。每一對<b>木樁</b>（${B.beam} 英尺粗，相隔 ${B.pairGap} 英尺）順著水流傾斜；下游 ${B.between} 英尺處，<b>相對的一對</b>迎著它傾斜。一根 ${B.trabs} 英尺粗的<b>橫梁</b>落入每一對的空隙中，兩根<b>斜撐</b>（${la('fibulae')}，紅色）鎖住兩端。接著是橋面、下游傾斜的<b>支撐樁</b>，以及上游的<b>防護樁</b>。</p>
      ${cs(['4.17.7'], "這些部件被撐開，又朝相反的方向綁緊，工程的力量是如此之大，結構的性質又是如此，以致水流衝擊它的力量越大，各部分就被綁得越緊。")}
      <p>這正是凱撒想讓你看到的重點：河水本身把接合處勒得更緊（看水流上升）。這個句子是一個<b>結果子句</b>（${la("tanta … ut")}），裡面含有一個比較結構 ${la("quo maior … hoc artius")}：「越大……就越緊。」</p>
      <p>技術性文字要求你一塊一塊地在腦中建立畫面：列出各部件，再列出數字（${la('sesquipedalia')}：1½ 英尺；${la("pedum quadragenum")}：四十英尺，分配數詞）。圖中橋墩的數量和間距是畫出來的，原文沒有給。整座橋從開始運來木材算起，用了 ${B.days} 天完成（${la(M.BRIDGE_418)}，4.18.1）。</p>`,
    cam: { target: [ST.bridge, -1.2, 0], az: -36, el: 22, dist: 64 }, lit: 'fibulae', look: {}, scene: 'bridge',
    fig: "萊茵河橋，4.17",
  },
  {
    kicker: '1.4', title: "德魯伊與視譯閱讀", sub: "《高盧戰記》6.13–14：摘要與證據",
    body: `
      <p class="lede">In Book 6 Caesar pauses the war to describe the Gauls. Only two classes, he says, count for anything: the Druids and the knights. The common people are treated almost as slaves.</p>
      ${cs(['6.13.4', '6.13.5'], "前者參與神聖的事務，主持公共和私人的祭祀，並解釋宗教問題；大批年輕人為了求學而來到他們那裡，他們在高盧人中享有很高的榮譽。因為他們裁決幾乎所有的爭端，無論公共的還是私人的，")}
      ${cs(['6.13.10'], "每年固定的時間，他們在卡爾努特人領土內的一處聖地聚會，那個地區被認為是整個高盧的中心。有爭端的人都從各處來到這裡，服從他們的法令和裁決。")}
      ${cs(['6.14.3'], "據說他們在那裡背誦大量的詩句。因此有些人要受訓二十年。")}
      <p>The figure shows the order Caesar describes: Druids (red) and knights (blue) above, the common people below; and the assembly gathering round the chief Druid (${la("his … omnibus druidibus praeest unus")}, 6.13.8).</p>
      <p><b>Reading at sight</b>, as the exam asks for half its multiple-choice questions:</p>
      <ol>
        <li>Read the English introduction and the whole passage first, for the gist.</li>
        <li>Sentence by sentence: find the main verb, its subject and object; bracket the clauses (${la("ut, cum, qui, si")}); match adjectives by their endings.</li>
        <li>Use what you know: here, Roman ideas of priests and judges, and Caesar’s habit of explaining Gallic customs to Roman readers.</li>
      </ol>
      <p><b>Summarizing</b> means the main idea and the sequence, in your own words: “The Druids are priests and judges, trained for years by memorizing verses, and meet once a year in the Carnutes’ land to settle disputes.” <b>Citing evidence</b> (Reading 1.4) means quoting the Latin that supports a claim and explaining it: the claim “Caesar presents the Druids as powerful” is supported by ${la("magnoque hi sunt apud eos honore")} and ${la("eorumque decretis iudiciisque parent")}, where everyone obeys their decisions.</p>`,
    cam: { target: [ST.druids - 1.5, 1.2, 0], az: 0, el: 24, dist: 70 }, lit: 'assembly', look: {}, scene: 'druids',
    fig: "德魯伊與集會",
  },
];

const words = key => M.S[key].words.length;
export const PLATES = {
  parts: { text: "凱撒筆下高盧的三個部分：北邊的比利其人、西南邊的阿奎丹人，以及介於其間的凱爾特人（高盧人）。依他所提的河流繪製，並非實測。", facts: s => [['lit', M.PARTS[M.gaulU(M.U(s, 'gaul')).k].name]] },
  province: { text: "行省：納爾榜高盧，自西元前 120 年代起就屬於羅馬。凱撒稱它為「provincia nostra」。", facts: () => [] },
  helvetii: { text: "赫爾維提人，被萊茵河、汝拉山，以及萊芒湖與羅訥河圍住（1.2.3）。", facts: () => [['territory', `${H.long} × ${H.wide} 羅馬里`], ["座城鎮被燒毀", `${H.oppida}；村莊約 ${H.vici} 個`]] },
  rivers: { text: "凱撒所提作為邊界的河流，從源頭到河口。", facts: () => M.RIVERS.map(r => [r.name.split(' ')[0], r.name.split('(')[1].replace(')', '')]) },
  places: { text: "Genava，羅訥河上的橋在這裡被拆毀（1.7.2）；卡爾努特人的土地，德魯伊在此聚會（6.13.10）；萊茵河橋，可能在科布倫茨附近。", facts: () => [] },
  ...Object.fromEntries(['s1', 's2', 's3', 's4', 's5', 's6', 's7'].flatMap(k => [
    [k, { text: `凱撒 ${M.S[k].ref}，依他的順序逐字排列。把游標移到方塊上可看到它的文法。`, facts: () => [['words', String(words(k))], ['translation', M.S[k].en]] }],
    [`${k}agree`, { text: "弧線連接在性、數、格上一致的詞，或是動詞與它所支配的格。", facts: () => M.S[k].arches.map(([i, j]) => [M.S[k].words[i].w, M.S[k].words[j].w]) }],
    ...M.S[k].clauses.map(([i0, i1, , lab], c) => [`${k}c${c}`, { text: `${lab[0].toUpperCase()}${lab.slice(1)}.`, facts: () => [["拉丁語", M.S[k].words.slice(i0, i1 + 1).map(w => w.w).join(' ')]] }]),
  ])),
  river: { text: "萊茵河：寬、急、深（4.17.2）。圖中的水畫成 18 英尺深；凱撒沒有給出深度。", facts: () => [["所畫的深度", `${B.depth} ft`]] },
  current: { text: "水流。木樁傾斜，水推得越用力，接合處就握得越緊（4.17.7）。", facts: () => [] },
  posts: { text: "成對的木樁，一英尺半粗，相隔兩英尺，下端削尖，順著水流傾斜打入。", facts: () => [['thick', `${B.beam} ft`], ['apart', `${B.pairGap} ft`]] },
  opposed: { text: "相對的一對，在下游四十英尺處，迎著水流傾斜。", facts: () => [['distance', `${B.between} ft`]] },
  trabs: { text: "兩英尺粗的橫梁，嵌入每一對頂端兩英尺的空隙中。", facts: () => [['thick', `${B.trabs} ft`]] },
  fibulae: { text: "橫梁兩端各有兩根斜撐：它們撐開木樁，並把橫梁固定住。", facts: () => [["每根橫梁", '4']] },
  deck: { text: "橋面：木材縱向鋪設，再鋪上長桿和柳條編的蓆（4.17.8）。", facts: () => [] },
  buttress: { text: "在下游一側斜著打入的樁，與橋身相連，像撞槌一樣承受河水的力量（4.17.9）。", facts: () => [] },
  fenders: { text: "上游不遠處的防護樁，用來擋住為了破壞橋而放下來的樹幹或船隻（4.17.10）。", facts: () => [] },
  classes: { text: "兩個「有一定地位和榮譽」的階級：德魯伊與騎士（6.13.1-3）。", facts: () => [] },
  druids: { text: "德魯伊：祭司、教師和法官，免除兵役和稅賦（6.13.4-6.14.1）。", facts: () => [['training', `長達 ${M.DRUIDS.years} 年`]] },
  knights: { text: "騎士：戰士貴族（6.15）。", facts: () => [] },
  plebs: { text: "「plebes paene servorum habetur loco」：平民幾乎被當作奴隸。", facts: () => [] },
  chief: { text: "一位德魯伊統領所有人，擁有最高的權威（6.13.8）。", facts: () => [] },
  assembly: { text: "每年一次，在卡爾努特人的領土上，也就是「被認為是整個高盧的中心」，德魯伊坐下來進行審判（6.13.10）。", facts: () => [['gathering', `${M.CROWD} drawn`]] },
};
