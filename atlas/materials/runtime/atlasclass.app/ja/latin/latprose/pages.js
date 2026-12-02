// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (Caesar, Gallic War, from The Latin Library); every English translation is
// written for Atlas, literal enough to check word by word, and says so. Numbers come from model.js.
import * as M from './model.js';
import { ST, geoAt, rowWidth, rowDepth } from './world.js';

// the camera on a sentence: far enough back to take in its whole row
const onRow = (key, el = 50) => ({ target: [ST[key], 0.6, rowDepth(key) / 2], az: 0, el: el + 6, dist: Math.max(30, rowWidth(key) * 2.7 + rowDepth(key) * 2.5) });

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "訳はAtlas用に作成。";
const la = t => `<span class="la"><i>${t}</i></span>`;
const en = t => `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${t}</p>`;
// Caesar's sections, Latin with their numbers, then the Atlas translation and the source
const cs = (keys, tr) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${keys.map(k => `<sup style="font: 10px var(--mono); color: var(--muted)">${k}</sup> ${M.C[k]}`).join(' ')}</blockquote>${tr ? en(tr) : ''}${src(`カエサル<i>ガリア戦記</i> ${keys[0]}${keys.length > 1 ? `–${keys.at(-1).split('.').at(-1)}` : ''}(The Latin Library)。${AT}`)}`;
// a sentence's words with their grammar, as a table
const parse = key => `<table style="font: 14px/1.4 var(--sans); border-collapse: collapse; margin: 8px 0">${M.S[key].words.map(w => `<tr><td style="padding: 2px 12px 2px 0; font: italic 16px var(--serif)">${w.w}</td><td style="padding: 2px 0; color: var(--muted)">${w.g}</td></tr>`).join('')}</table>`;
const H = M.HELV, B = M.BRIDGE;

export const PAGES = [
  {
    kicker: "第1章", title: "ラテン語の散文を読む", sub: "格、動詞、節:カエサルのガリアで",
    body: `
      <p class="lede">Every question on the AP Latin exam starts with reading: what a word means, what its ending does, how a clause fits the sentence. This chapter reviews that grammar on one of the clearest prose writers Rome had, Julius Caesar.</p>
      <p>Caesar (100–44 BCE) conquered Gaul from 58 to 50 BCE and wrote his own account of it, the <i>Commentarii de Bello Gallico</i> (<i>Gallic War</i>), in the third person: “Caesar did this, Caesar did that.” Its first sentence is the most famous in Latin prose:</p>
      ${cs(['1.1.1'], "ガリア全体は3つの部分に分かれる。その1つにはベルガエ人が、もう1つにはアクィタニ人が、3つ目には、彼ら自身の言葉でケルタエ人、私たちの言葉でガリア人と呼ばれる者たちが住む。")}
      <p>The figure lights the three parts in turn: the <b>Belgae</b> in the north, the <b>Aquitani</b> in the southwest, and the <b>Celtae</b> between. In the southeast, dark, is the Province, Rome’s own territory since the 120s BCE, which Caesar calls ${la("provincia nostra")}. The blue lines are the rivers he uses as borders: the Garumna (Garonne) between Aquitani and Celts, the Matrona (Marne) and Sequana (Seine) between Celts and Belgae, the Rhenus (Rhine) between Gaul and the Germans.</p>
      <p>The CED’s Unit 1 is Teacher’s Choice prose: about 1,650 words of Latin chosen by your teacher (Caesar is one suggested author). Its purpose is the grammar every later unit assumes, and the habits of a reader: read the whole sentence, find the verb, let the endings join the words, then translate. The AP exam asks for exactly this on sight passages, which are half of its multiple-choice questions.</p>`,
    cam: { target: geoAt(3.4, 47.2, 0), az: 0, el: 64, dist: 58 }, lit: 'parts', look: { helv: 0 }, scene: 'gaul',
    fig: "三つに分かれたガリア",
  },
  {
    kicker: '1.1', title: "名詞とその格", sub: "語尾が名詞の働きを示す",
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
    kicker: '1.1', title: "一致、代名詞、関係節", sub: "どの語がどの語と結びつくか",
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
    fig: "1.1.1 の関係節",
  },
  {
    kicker: '1.2', title: "動詞:時制、態、法", sub: "オルゲトリクスがヘルウェティイ族を説得する",
    body: `
      <p class="lede">A verb’s ending tells person and number; its stem and endings tell <b>tense</b> (when), <b>voice</b> (active or passive) and <b>mood</b> (indicative, subjunctive, imperative).</p>
      ${cs(['1.2.1', '1.2.2'], "ヘルウェティイ族のなかで、はるかに最も高貴で最も裕福だったのはオルゲトリクスである。彼は、マルクス・メッサラとマルクス・ピソが執政官だった年に、王位への欲望に駆り立てられて貴族の陰謀を企て、部族に全軍をあげて領土から出ていくよう説得した。勇気ですべての民にまさっているのだから、ガリア全体の支配権を握るのはきわめて容易だと。")}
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
    fig: "間接命令:ut … exirent",
  },
  {
    kicker: '1.2', title: "ヘルウェティイ族とその国境", sub: "描写における奪格",
    body: `
      <p class="lede">カエサルは、ヘルウェティイ族が故郷を離れる理由を示す:その土地は自然によって囲い込まれている。</p>
      ${cs(['1.2.3', '1.2.4', '1.2.5'], "彼は、ヘルウェティイ族があらゆる方向を土地の自然に閉じ込められているために、いっそう容易にこのことを説得した。一方はきわめて幅が広く深いライン川で、ヘルウェティイの地とゲルマン人を隔てている。もう一方はきわめて高いユラ山で、セクァニ族とヘルウェティイ族の間にある。三つ目はレマン湖とローヌ川で、わが属州とヘルウェティイ族を隔てている。これらのことから、彼らは遠くへさまようことが少なく、隣人に戦争をしかけることも容易でなかった。そのため、戦争を好む人々として、彼らは大きな憤りに苦しんでいた。")}
      <p>図ではヘルウェティイ族(赤)、その北と東のライン川、ジュネーヴ(Genava)でレマン湖から流れ出るローヌ川が光る。カエサルによれば、その領土は長さ ${H.long} マイル、幅 ${H.wide} マイルだった(${la("milia passuum CCXL … CLXXX")}、1.2.6)。人口と戦での栄光に対して小さすぎると彼らは考えた。</p>
      <p>描写の組み立てに注目しよう:${la("una ex parte … altera ex parte … tertia")}、「一方は … もう一方は … 三つ目は」、${la('continentur')}(「彼らは囲まれている」)にかかる三つの<b>手段の奪格</b>(${la("flumine Rheno, monte Iura, lacu Lemanno et flumine Rhodano")})。それぞれの境界に、その位置を示す関係節(${la("qui … dividit")})がつく。これだけ整った文章は要約しやすい。三つの境界と結論を挙げればよい。</p>
      <p>次に準備の数字:彼らは ${H.oppida} の町と約 ${H.vici} の村をすべて焼き払った。故郷に帰る望みを断てば、どんな危険にもいっそう覚悟ができるからだ。そして各自が家から ${H.months} か月分の挽いた穀物を持つよう命じられた(1.5.2–3)。</p>`,
    cam: { target: geoAt(6.4, 46.9, 0), az: 0, el: 60, dist: 30 }, lit: 'helvetii', look: { helv: 1 }, scene: 'gaul',
    fig: "囲い込まれたヘルウェティイ族",
  },
  {
    kicker: '1.2', title: "分詞と絶対奪格", sub: "場面を設定する句",
    body: `
      <p class="lede">A <b>participle</b> is a verbal adjective: it agrees with a noun like an adjective, and has tense and voice like a verb.</p>
      <ul>
        <li>Present active: ${la("-ns, -ntis")}, “-ing”: ${la('petentibus')}, “(to them) asking.”</li>
        <li>Perfect passive: ${la("-tus, -a, -um")}, “having been -ed”: ${la('divisa')}, ${la('inductus')}, ${la('comparatis')}.</li>
        <li>Future active: ${la('-urus')}, “about to”: ${la("portaturi erant")}, “they were going to carry” (1.5.3).</li>
      </ul>
      <p>When a noun and a participle in the <b>ablative</b> stand apart from the rest of the sentence, they form an <b>ablative absolute</b>, a phrase giving the circumstances:</p>
      ${parse('s4')}
      ${en(`「${M.S.s4.en}。」${AT}(直訳:「すべてのものが出発のために準備されて」。)`)}
      <p>${la("omnibus rebus … comparatis")} (red) is not the subject or object of ${la('dicunt')}; it tells when, or since, or although. Translate it with “when,” “after,” “since” or “with … -ed” as the sense needs. Caesar uses it constantly: ${la("domum reditionis spe sublata")}, “with the hope of returning home removed” (1.5.3); ${la("regno occupato")}, “once the kingship was seized” (1.3.7).</p>
      <p>Two nouns can make one too, with no participle (Latin has no present participle of “to be”): ${la("M. Messala et M. Pisone consulibus")}, “Messala and Piso (being) consuls,” the Roman way to name a year (1.2.1).</p>`,
    cam: onRow('s4', 38), lit: 's4c0', look: {}, scene: 's4',
    fig: "1.6.3 の絶対奪格",
  },
  {
    kicker: '1.3', title: "間接話法", sub: "言葉や考えを伝える",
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
    fig: "1.2.2 の間接話法",
  },
  {
    kicker: '1.3', title: "接続法の節", sub: "目的、結果、cum、疑問、条件",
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
    fig: "1.2.4 の結果節",
  },
  {
    kicker: '1.3', title: "動名詞、動形容詞、目的分詞", sub: "名詞や形容詞として使われる動詞",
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
    kicker: '1.4', title: "カエサルのライン川の橋", sub: "技術的な散文を読む:『ガリア戦記』4.17",
    body: `
      <p class="lede">紀元前55年、カエサルはライン川を渡ると決めた。それも船ではなく。船で渡るのは安全でも、自分とローマ国民の威厳にふさわしくもないと彼は言う。そこで軍は橋を架けた。</p>
      ${cs(['4.17.3', '4.17.4', '4.17.5'], "彼は橋のためにこの計画を立てた。太さが一フィート半ずつの杭を二本ずつ継ぎ合わせ、下端を少し尖らせ、川の深さに合わせて測り、互いに二フィートの間隔をあけた。これらを機械で川に下ろし、杭打ち機で打ち込んだが、杭のように真っすぐではなく、川の流れに合わせて傾くように前方に斜めに打ち込んだ。その向かいに、同じように継ぎ合わせた二本を、下流側から四十フィートの間隔で、川の力と勢いに向けて立てた。")}
      <p>図はカエサルの順に橋を組み立てる。各<b>杭の組</b>(太さ ${B.beam} フィート、間隔 ${B.pairGap} フィート)は流れに合わせて傾き、${B.between} フィート下流の<b>向かい合う組</b>はそれに逆らって傾く。太さ ${B.trabs} フィートの<b>横梁</b>が各組の隙間に落とし込まれ、二本の<b>留め金</b>(${la('fibulae')}、赤)が両端を固定する。続いて、床板、下流の傾いた<b>支え杭</b>、上流の<b>防護杭</b>。</p>
      ${cs(['4.17.7'], "これらが離して保持され、逆の向きに結びつけられると、その仕事の力はたいへん大きく、構造の性質はこのようなものだったので、水が激しくぶつかるほど、部材はいっそう固く結び合わされた。")}
      <p>これがカエサルに見てほしい点だ:川そのものが継ぎ目を締めつける(水流が増すのを見よう)。この文は比較を含む<b>結果節</b>(${la("tanta … ut")})で、${la("quo maior … hoc artius")}:「どれだけ大きいほど … それだけ固く」。</p>
      <p>技術的な散文では、部品を一つずつ並べて図を思い描くことが求められる:部材を列挙し、次に数(${la('sesquipedalia')}:1½フィート;${la("pedum quadragenum")}:四十フィート、配分数詞)。図の架台の数と間隔は描かれたもので、原文にはない。橋全体は、木材を運び始めてから ${B.days} 日で完成した(${la(M.BRIDGE_418)}、4.18.1)。</p>`,
    cam: { target: [ST.bridge, -1.2, 0], az: -36, el: 22, dist: 64 }, lit: 'fibulae', look: {}, scene: 'bridge',
    fig: "ライン川の橋、4.17",
  },
  {
    kicker: '1.4', title: "ドルイドと初見読み", sub: "『ガリア戦記』6.13–14:要約と根拠",
    body: `
      <p class="lede">In Book 6 Caesar pauses the war to describe the Gauls. Only two classes, he says, count for anything: the Druids and the knights. The common people are treated almost as slaves.</p>
      ${cs(['6.13.4', '6.13.5'], "前者は神事に携わり、公私の供犠を司り、宗教上の問題を解釈する。教えを求めて大勢の若者が彼らのもとに集まり、彼らは人々のなかで大きな尊敬を受けている。というのも、彼らはほとんどすべての公私の争いについて裁定するからである。")}
      ${cs(['6.13.10'], "一年のうち決まった時期に、彼らはカルヌテス族の領内の聖別された場所に座る。そこはガリア全体の中心と考えられている地域である。ここに争いを抱える者がみな各地から集まり、彼らの判決と裁きに従う。")}
      ${cs(['6.14.3'], "そこで彼らは非常に多くの詩句を暗記するといわれる。そのため、二十年も修業を続ける者もいる。")}
      <p>The figure shows the order Caesar describes: Druids (red) and knights (blue) above, the common people below; and the assembly gathering round the chief Druid (${la("his … omnibus druidibus praeest unus")}, 6.13.8).</p>
      <p><b>Reading at sight</b>, as the exam asks for half its multiple-choice questions:</p>
      <ol>
        <li>Read the English introduction and the whole passage first, for the gist.</li>
        <li>Sentence by sentence: find the main verb, its subject and object; bracket the clauses (${la("ut, cum, qui, si")}); match adjectives by their endings.</li>
        <li>Use what you know: here, Roman ideas of priests and judges, and Caesar’s habit of explaining Gallic customs to Roman readers.</li>
      </ol>
      <p><b>Summarizing</b> means the main idea and the sequence, in your own words: “The Druids are priests and judges, trained for years by memorizing verses, and meet once a year in the Carnutes’ land to settle disputes.” <b>Citing evidence</b> (Reading 1.4) means quoting the Latin that supports a claim and explaining it: the claim “Caesar presents the Druids as powerful” is supported by ${la("magnoque hi sunt apud eos honore")} and ${la("eorumque decretis iudiciisque parent")}, where everyone obeys their decisions.</p>`,
    cam: { target: [ST.druids - 1.5, 1.2, 0], az: 0, el: 24, dist: 70 }, lit: 'assembly', look: {}, scene: 'druids',
    fig: "ドルイドと集会",
  },
];

const words = key => M.S[key].words.length;
export const PLATES = {
  parts: { text: "カエサルが示すガリアの三つの部分:北にベルガエ人、南西にアクィタニ人、その間にケルタエ人(ガリア人)。川にならって描いたもので、測量したものではない。", facts: s => [['lit', M.PARTS[M.gaulU(M.U(s, 'gaul')).k].name]] },
  province: { text: "属州:ガリア・ナルボネンシス、紀元前120年代からローマの領土。カエサルは「provincia nostra」と呼ぶ。", facts: () => [] },
  helvetii: { text: "ライン川、ユラ山、ローヌ川とレマン湖に囲い込まれたヘルウェティイ族(1.2.3)。", facts: () => [['territory', `${H.long} × ${H.wide} ローママイル`], ["焼かれた町", `${H.oppida};村は約 ${H.vici}`]] },
  rivers: { text: "カエサルが境界として挙げる川、水源から河口まで。", facts: () => M.RIVERS.map(r => [r.name.split(' ')[0], r.name.split('(')[1].replace(')', '')]) },
  places: { text: "ローヌ川の橋が切断されたジュネーヴ(Genava)(1.7.2);ドルイドが集まるカルヌテス族の地(6.13.10);おそらくコブレンツ付近のライン川の橋。", facts: () => [] },
  ...Object.fromEntries(['s1', 's2', 's3', 's4', 's5', 's6', 's7'].flatMap(k => [
    [k, { text: `カエサル ${M.S[k].ref}、語ごとに、彼の語順で。タイルにカーソルを重ねると文法が表示される。`, facts: () => [['words', String(words(k))], ['translation', M.S[k].en]] }],
    [`${k}agree`, { text: "アーチは、性・数・格が一致する語、または動詞とそれが支配する格を結ぶ。", facts: () => M.S[k].arches.map(([i, j]) => [M.S[k].words[i].w, M.S[k].words[j].w]) }],
    ...M.S[k].clauses.map(([i0, i1, , lab], c) => [`${k}c${c}`, { text: `${lab[0].toUpperCase()}${lab.slice(1)}.`, facts: () => [["ラテン語", M.S[k].words.slice(i0, i1 + 1).map(w => w.w).join(' ')]] }]),
  ])),
  river: { text: "ライン川:幅が広く、流れが速く、深い(4.17.2)。水深は18フィートで描いてある。カエサルは深さを述べていない。", facts: () => [["描いた深さ", `${B.depth} ft`]] },
  current: { text: "流れ。杭は、流れが強く押すほど継ぎ目がきつく締まるように傾いている(4.17.7)。", facts: () => [] },
  posts: { text: "太さが一フィート半の杭の組、間隔は二フィート、先端を尖らせ、流れに合わせて傾けて打ち込む。", facts: () => [['thick', `${B.beam} ft`], ['apart', `${B.pairGap} ft`]] },
  opposed: { text: "四十フィート下流の向かい合う組、流れに逆らって傾いている。", facts: () => [['distance', `${B.between} ft`]] },
  trabs: { text: "太さ二フィートの横梁、各組の上部にある二フィートの隙間にはめ込まれる。", facts: () => [['thick', `${B.trabs} ft`]] },
  fibulae: { text: "横梁の両端に二本ずつの留め金:杭を離して保ち、梁を固定する。", facts: () => [["横梁ごと", '4']] },
  deck: { text: "床板:縦に置いた材木、その上に棒と編み枝(4.17.8)。", facts: () => [] },
  buttress: { text: "下流側に斜めに打ち込まれた杭は、構造物に結びつけられ、破城槌のように川の力を受け止める(4.17.9)。", facts: () => [] },
  fenders: { text: "少し上流の防護杭、橋を壊すために送られる木の幹や船に備える(4.17.10)。", facts: () => [] },
  classes: { text: "「それなりの重みと名誉がある」二つの階級:ドルイドと騎士(6.13.1-3)。", facts: () => [] },
  druids: { text: "ドルイド:司祭、教師、裁判官で、戦争と税を免除される(6.13.4-6.14.1)。", facts: () => [['training', `最長 ${M.DRUIDS.years} 年`]] },
  knights: { text: "騎士:戦士の貴族(6.15)。", facts: () => [] },
  plebs: { text: "「plebes paene servorum habetur loco」:庶民はほとんど奴隷のように扱われる。", facts: () => [] },
  chief: { text: "一人のドルイドが全体を統括し、最高の権威をもつ(6.13.8)。", facts: () => [] },
  assembly: { text: "年に一度、「ガリア全体の中心と考えられている」カルヌテス族の領内で、ドルイドは裁きの座につく(6.13.10)。", facts: () => [['gathering', `${M.CROWD} drawn`]] },
};
