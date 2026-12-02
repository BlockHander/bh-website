// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (Caesar, Gallic War, from The Latin Library); every English translation is
// written for Atlas, literal enough to check word by word, and says so. Numbers come from model.js.
import * as M from './model.js';
import { ST, geoAt, rowWidth, rowDepth } from './world.js';

// the camera on a sentence: far enough back to take in its whole row
const onRow = (key, el = 50) => ({ target: [ST[key], 0.6, rowDepth(key) / 2], az: 0, el: el + 6, dist: Math.max(30, rowWidth(key) * 2.7 + rowDepth(key) * 2.5) });

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Bản dịch viết cho Atlas.";
const la = t => `<span class="la"><i>${t}</i></span>`;
const en = t => `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${t}</p>`;
// Caesar's sections, Latin with their numbers, then the Atlas translation and the source
const cs = (keys, tr) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${keys.map(k => `<sup style="font: 10px var(--mono); color: var(--muted)">${k}</sup> ${M.C[k]}`).join(' ')}</blockquote>${tr ? en(tr) : ''}${src(`Caesar, <i>Gallic War</i> ${keys[0]}${keys.length > 1 ? `–${keys.at(-1).split('.').at(-1)}` : ''} (The Latin Library). ${AT}`)}`;
// a sentence's words with their grammar, as a table
const parse = key => `<table style="font: 14px/1.4 var(--sans); border-collapse: collapse; margin: 8px 0">${M.S[key].words.map(w => `<tr><td style="padding: 2px 12px 2px 0; font: italic 16px var(--serif)">${w.w}</td><td style="padding: 2px 0; color: var(--muted)">${w.g}</td></tr>`).join('')}</table>`;
const H = M.HELV, B = M.BRIDGE;

export const PAGES = [
  {
    kicker: "Chương 1", title: "Đọc văn xuôi tiếng Latin", sub: "các cách, động từ và mệnh đề, cùng xứ Gaul của Caesar",
    body: `
      <p class="lede">Every question on the AP Latin exam starts with reading: what a word means, what its ending does, how a clause fits the sentence. This chapter reviews that grammar on one of the clearest prose writers Rome had, Julius Caesar.</p>
      <p>Caesar (100–44 BCE) conquered Gaul from 58 to 50 BCE and wrote his own account of it, the <i>Commentarii de Bello Gallico</i> (<i>Gallic War</i>), in the third person: “Caesar did this, Caesar did that.” Its first sentence is the most famous in Latin prose:</p>
      ${cs(['1.1.1'], "Toàn bộ xứ Gaul được chia thành ba phần, một phần do người Belgae cư trú, một phần khác do người Aquitani, và phần thứ ba do những người mà trong ngôn ngữ của họ được gọi là Celt, trong ngôn ngữ của ta là Gaul.")}
      <p>The figure lights the three parts in turn: the <b>Belgae</b> in the north, the <b>Aquitani</b> in the southwest, and the <b>Celtae</b> between. In the southeast, dark, is the Province, Rome’s own territory since the 120s BCE, which Caesar calls ${la("provincia nostra")}. The blue lines are the rivers he uses as borders: the Garumna (Garonne) between Aquitani and Celts, the Matrona (Marne) and Sequana (Seine) between Celts and Belgae, the Rhenus (Rhine) between Gaul and the Germans.</p>
      <p>The CED’s Unit 1 is Teacher’s Choice prose: about 1,650 words of Latin chosen by your teacher (Caesar is one suggested author). Its purpose is the grammar every later unit assumes, and the habits of a reader: read the whole sentence, find the verb, let the endings join the words, then translate. The AP exam asks for exactly this on sight passages, which are half of its multiple-choice questions.</p>`,
    cam: { target: geoAt(3.4, 47.2, 0), az: 0, el: 64, dist: 58 }, lit: 'parts', look: { helv: 0 }, scene: 'gaul',
    fig: "Xứ Gaul chia làm ba phần",
  },
  {
    kicker: '1.1', title: "Danh từ và các cách của chúng", sub: "đuôi từ cho biết danh từ đang làm gì",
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
    kicker: '1.1', title: "Sự hợp, đại từ và mệnh đề quan hệ", sub: "từ nào đi với từ nào",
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
    fig: "Mệnh đề quan hệ trong 1.1.1",
  },
  {
    kicker: '1.2', title: "Động từ: thì, thể và thức", sub: "Orgetorix thuyết phục người Helvetii",
    body: `
      <p class="lede">A verb’s ending tells person and number; its stem and endings tell <b>tense</b> (when), <b>voice</b> (active or passive) and <b>mood</b> (indicative, subjunctive, imperative).</p>
      ${cs(['1.2.1', '1.2.2'], "Trong số người Helvetii, Orgetorix là người cao quý nhất và giàu nhất cho đến nay. Ông ta, vào năm Marcus Messala và Marcus Piso làm chấp chính quan, bị lòng ham muốn ngôi vua dẫn dắt, đã lập một âm mưu của giới quý tộc và thuyết phục cả quốc gia rời khỏi lãnh thổ của họ với toàn bộ lực lượng: việc chiếm quyền kiểm soát toàn xứ Gaul là rất dễ, vì họ vượt trội mọi người về lòng dũng cảm.")}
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
    fig: "Một mệnh lệnh gián tiếp: ut … exirent",
  },
  {
    kicker: '1.2', title: "Người Helvetii và biên giới của họ", sub: "ly cách trong một đoạn mô tả",
    body: `
      <p class="lede">Caesar cho người Helvetii một lý do để rời quê hương: đất của họ bị thiên nhiên bao kín.</p>
      ${cs(['1.2.3', '1.2.4', '1.2.5'], "Ông thuyết phục họ điều này dễ hơn vì người Helvetii bị giam hãm ở mọi phía bởi địa thế: một phía là sông Rhine, rất rộng và rất sâu, ngăn cách lãnh thổ Helvetii với người Germani; một phía khác là núi Jura rất cao, nằm giữa người Sequani và người Helvetii; phía thứ ba là hồ Geneva và sông Rhone, ngăn cách Tỉnh của chúng ta với người Helvetii. Từ những điều ấy mà họ vừa ít đi lang thang hơn, vừa khó gây chiến với các nước láng giềng hơn; vì thế, là những người ham gây chiến, họ phải chịu nỗi uất hận lớn.")}
      <p>Hình vẽ làm sáng người Helvetii (màu đỏ), sông Rhine ở phía bắc và phía đông của họ, và sông Rhone chảy ra từ hồ Geneva tại Genava. Caesar nói lãnh thổ của họ dài ${H.long} dặm và rộng ${H.wide} (${la("milia passuum CCXL … CLXXX")}, 1.2.6): họ cho rằng quá nhỏ so với dân số và danh tiếng chiến trận của mình.</p>
      <p>Hãy xem đoạn mô tả được xây dựng thế nào: ${la("una ex parte … altera ex parte … tertia")}, “ở một phía … ở một phía khác … ở phía thứ ba,” ba <b>ly cách chỉ phương tiện</b> (${la("flumine Rheno, monte Iura, lacu Lemanno et flumine Rhodano")}) đi với ${la('continentur')}, “họ bị bao kín.” Mỗi rào cản có một mệnh đề quan hệ (${la("qui … dividit")}) xác định vị trí của nó. Văn xuôi ngăn nắp như vậy dễ tóm tắt: nêu ba rào cản và kết luận.</p>
      <p>Rồi đến những con số trong sự chuẩn bị của họ: họ đốt tất cả ${H.oppida} thị trấn và khoảng ${H.vici} làng để, khi hy vọng trở về nhà đã mất, họ sẵn sàng hơn cho mọi hiểm nguy, và mỗi người được lệnh mang theo lương thực xay sẵn đủ cho ${H.months} tháng từ nhà (1.5.2–3).</p>
    `,
    cam: { target: geoAt(6.4, 46.9, 0), az: 0, el: 60, dist: 30 }, lit: 'helvetii', look: { helv: 1 }, scene: 'gaul',
    fig: "Người Helvetii bị bao kín",
  },
  {
    kicker: '1.2', title: "Phân từ và ablative absolute", sub: "một cụm từ dựng bối cảnh",
    body: `
      <p class="lede">A <b>participle</b> is a verbal adjective: it agrees with a noun like an adjective, and has tense and voice like a verb.</p>
      <ul>
        <li>Present active: ${la("-ns, -ntis")}, “-ing”: ${la('petentibus')}, “(to them) asking.”</li>
        <li>Perfect passive: ${la("-tus, -a, -um")}, “having been -ed”: ${la('divisa')}, ${la('inductus')}, ${la('comparatis')}.</li>
        <li>Future active: ${la('-urus')}, “about to”: ${la("portaturi erant")}, “they were going to carry” (1.5.3).</li>
      </ul>
      <p>When a noun and a participle in the <b>ablative</b> stand apart from the rest of the sentence, they form an <b>ablative absolute</b>, a phrase giving the circumstances:</p>
      ${parse('s4')}
      ${en(`“${M.S.s4.en}.” ${AT} (Nghĩa đen: “mọi việc đã được chuẩn bị cho cuộc khởi hành.”)`)}
      <p>${la("omnibus rebus … comparatis")} (red) is not the subject or object of ${la('dicunt')}; it tells when, or since, or although. Translate it with “when,” “after,” “since” or “with … -ed” as the sense needs. Caesar uses it constantly: ${la("domum reditionis spe sublata")}, “with the hope of returning home removed” (1.5.3); ${la("regno occupato")}, “once the kingship was seized” (1.3.7).</p>
      <p>Two nouns can make one too, with no participle (Latin has no present participle of “to be”): ${la("M. Messala et M. Pisone consulibus")}, “Messala and Piso (being) consuls,” the Roman way to name a year (1.2.1).</p>`,
    cam: onRow('s4', 38), lit: 's4c0', look: {}, scene: 's4',
    fig: "Một ablative absolute trong 1.6.3",
  },
  {
    kicker: '1.3', title: "Lời nói gián tiếp", sub: "thuật lại lời nói và ý nghĩ",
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
    fig: "Một lời nói gián tiếp trong 1.2.2",
  },
  {
    kicker: '1.3', title: "Mệnh đề giả định", sub: "mục đích, kết quả, cum, câu hỏi và điều kiện",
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
    fig: "Một mệnh đề kết quả trong 1.2.4",
  },
  {
    kicker: '1.3', title: "Danh động từ, gerundive và supine", sub: "động từ được dùng như danh từ và tính từ",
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
    kicker: '1.4', title: "Cây cầu của Caesar bắc qua sông Rhine", sub: "đọc văn xuôi kỹ thuật: Gallic War 4.17",
    body: `
      <p class="lede">Năm 55 TCN, Caesar quyết định vượt sông Rhine, và không bằng thuyền: ông nói rằng vượt sông bằng thuyền vừa không đủ an toàn, vừa không xứng với phẩm giá của ông hay của người dân La Mã. Vì vậy quân đội của ông xây một cây cầu.</p>
      ${cs(['4.17.3', '4.17.4', '4.17.5'], "Ông bố trí kế hoạch cho cây cầu như sau. Ông nối hai cột, mỗi cột dày một foot rưỡi, vót nhọn nhẹ ở dưới, đo theo độ sâu của dòng sông, cách nhau hai foot. Khi đã thả chúng xuống sông bằng máy móc và đóng xuống bằng búa phá thành, không đóng thẳng đứng như cọc mà nghiêng về phía trước, sao cho chúng ngả theo dòng chảy của sông, ông dựng đối diện với chúng thêm hai cột nữa nối theo cùng cách, cách phần dưới bốn mươi foot, quay ngược lại sức mạnh và sự xô đẩy của dòng sông.")}
      <p>Hình vẽ dựng cây cầu theo thứ tự của Caesar. Mỗi <b>cặp cột</b> (dày ${B.beam} foot, cách nhau ${B.pairGap} foot) ngả theo dòng chảy; cách ${B.between} foot về phía hạ lưu, <b>cặp đối diện</b> ngả ngược lại. Một <b>xà ngang</b> dày ${B.trabs} foot hạ vào khe của mỗi cặp, và hai <b>thanh giằng</b> (${la('fibulae')}, màu đỏ) khóa mỗi đầu. Rồi đến mặt cầu, các <b>cọc chống</b> xiên ở hạ lưu, và các <b>cọc chắn</b> ở thượng lưu.</p>
      ${cs(['4.17.7'], "Khi những phần này được giữ cách nhau và buộc theo hướng ngược lại, sức mạnh của công trình lớn đến thế và bản chất của kết cấu là như vậy, nên sức nước xô vào càng mạnh thì các bộ phận càng bị giữ buộc vào nhau chặt hơn.")}
      <p>Đó là điều Caesar muốn bạn thấy: chính dòng sông siết chặt các mối nối (hãy xem dòng nước dâng lên). Câu này là một <b>mệnh đề kết quả</b> (${la("tanta … ut")}) chứa một phép so sánh, ${la("quo maior … hoc artius")}: “càng lớn bao nhiêu … thì càng chặt bấy nhiêu.”</p>
      <p>Văn xuôi kỹ thuật đòi hỏi bạn dựng nên một bức tranh, từng mảnh một: liệt kê các bộ phận, rồi đến các con số (${la('sesquipedalia')}: 1½ foot; ${la("pedum quadragenum")}: bốn mươi foot, dạng phân phối). Số lượng giàn đỡ và khoảng cách trong hình vẽ là do vẽ ra, không phải do nguyên văn nêu. Toàn bộ cây cầu hoàn thành trong ${B.days} ngày kể từ khi bắt đầu chở gỗ đến (${la(M.BRIDGE_418)}, 4.18.1).</p>
    `,
    cam: { target: [ST.bridge, -1.2, 0], az: -36, el: 22, dist: 64 }, lit: 'fibulae', look: {}, scene: 'bridge',
    fig: "Cây cầu bắc qua sông Rhine, 4.17",
  },
  {
    kicker: '1.4', title: "Các Druid, và đọc ngay không chuẩn bị", sub: "Gallic War 6.13–14: tóm tắt và dẫn chứng",
    body: `
      <p class="lede">In Book 6 Caesar pauses the war to describe the Gauls. Only two classes, he says, count for anything: the Druids and the knights. The common people are treated almost as slaves.</p>
      ${cs(['6.13.4', '6.13.5'], "Nhóm trước tham dự các việc thần thánh, lo việc tế lễ công và tư, và giải đáp các vấn đề tôn giáo; một số lượng lớn thanh niên đổ đến với họ để được dạy dỗ, và họ được tôn trọng rất nhiều trong dân. Vì họ phán quyết hầu hết mọi tranh chấp, công và tư,")}
      ${cs(['6.13.10'], "Vào một thời điểm cố định trong năm, họ ngồi tại một nơi thiêng liêng trong lãnh thổ của người Carnutes, vùng được coi là trung tâm của toàn xứ Gaul. Tại đây, tất cả những ai có tranh chấp từ khắp nơi tụ họp lại và tuân theo các sắc lệnh và phán quyết của họ.")}
      ${cs(['6.14.3'], "Ở đó, người ta nói họ học thuộc lòng một số lượng lớn câu thơ. Và vì thế có người ở lại huấn luyện suốt hai mươi năm.")}
      <p>The figure shows the order Caesar describes: Druids (red) and knights (blue) above, the common people below; and the assembly gathering round the chief Druid (${la("his … omnibus druidibus praeest unus")}, 6.13.8).</p>
      <p><b>Reading at sight</b>, as the exam asks for half its multiple-choice questions:</p>
      <ol>
        <li>Read the English introduction and the whole passage first, for the gist.</li>
        <li>Sentence by sentence: find the main verb, its subject and object; bracket the clauses (${la("ut, cum, qui, si")}); match adjectives by their endings.</li>
        <li>Use what you know: here, Roman ideas of priests and judges, and Caesar’s habit of explaining Gallic customs to Roman readers.</li>
      </ol>
      <p><b>Summarizing</b> means the main idea and the sequence, in your own words: “The Druids are priests and judges, trained for years by memorizing verses, and meet once a year in the Carnutes’ land to settle disputes.” <b>Citing evidence</b> (Reading 1.4) means quoting the Latin that supports a claim and explaining it: the claim “Caesar presents the Druids as powerful” is supported by ${la("magnoque hi sunt apud eos honore")} and ${la("eorumque decretis iudiciisque parent")}, where everyone obeys their decisions.</p>`,
    cam: { target: [ST.druids - 1.5, 1.2, 0], az: 0, el: 24, dist: 70 }, lit: 'assembly', look: {}, scene: 'druids',
    fig: "Các Druid và đại hội",
  },
];

const words = key => M.S[key].words.length;
export const PLATES = {
  parts: { text: "Ba phần xứ Gaul của Caesar: người Belgae ở phía bắc, người Aquitani ở phía tây nam, người Celtae (Galli) ở giữa. Vẽ theo các con sông của ông, không phải đo đạc.", facts: s => [['lit', M.PARTS[M.gaulU(M.U(s, 'gaul')).k].name]] },
  province: { text: "Tỉnh: Gallia Narbonensis, thuộc La Mã từ những năm 120 TCN. Caesar gọi nó là “provincia nostra.”", facts: () => [] },
  helvetii: { text: "Người Helvetii, bị bao kín bởi sông Rhine, núi Jura và hồ Geneva cùng sông Rhone (1.2.3).", facts: () => [['territory', `${H.long} × ${H.wide} dặm La Mã`], ["thị trấn bị đốt", `${H.oppida}; làng khoảng ${H.vici}`]] },
  rivers: { text: "Các con sông Caesar nêu làm biên giới, từ nguồn đến cửa sông.", facts: () => M.RIVERS.map(r => [r.name.split(' ')[0], r.name.split('(')[1].replace(')', '')]) },
  places: { text: "Genava, nơi cây cầu bắc qua sông Rhone bị phá (1.7.2); đất của người Carnutes, nơi các Druid họp (6.13.10); cây cầu qua sông Rhine, có lẽ gần Koblenz.", facts: () => [] },
  ...Object.fromEntries(['s1', 's2', 's3', 's4', 's5', 's6', 's7'].flatMap(k => [
    [k, { text: `Caesar ${M.S[k].ref}, từng từ một, theo thứ tự của ông. Di chuột lên một ô để xem ngữ pháp của nó.`, facts: () => [['words', String(words(k))], ['translation', M.S[k].en]] }],
    [`${k}agree`, { text: "Các vòng cung nối những từ hợp nhau về giống, số và cách, hoặc một động từ và cách mà nó chi phối.", facts: () => M.S[k].arches.map(([i, j]) => [M.S[k].words[i].w, M.S[k].words[j].w]) }],
    ...M.S[k].clauses.map(([i0, i1, , lab], c) => [`${k}c${c}`, { text: `${lab[0].toUpperCase()}${lab.slice(1)}.`, facts: () => [["Tiếng Latin", M.S[k].words.slice(i0, i1 + 1).map(w => w.w).join(' ')]] }]),
  ])),
  river: { text: "Sông Rhine: rộng, xiết và sâu (4.17.2). Nước được vẽ sâu 18 foot; Caesar không cho độ sâu.", facts: () => [["độ sâu được vẽ", `${B.depth} ft`]] },
  current: { text: "Dòng chảy. Các cột ngả sao cho nước đẩy càng mạnh thì các mối nối giữ càng chặt (4.17.7).", facts: () => [] },
  posts: { text: "Các cặp cột dày một foot rưỡi, cách nhau hai foot, vót nhọn ở chân và đóng xuống ngả theo dòng chảy.", facts: () => [['thick', `${B.beam} ft`], ['apart', `${B.pairGap} ft`]] },
  opposed: { text: "Cặp đối diện, cách bốn mươi foot về phía hạ lưu, ngả ngược dòng chảy.", facts: () => [['distance', `${B.between} ft`]] },
  trabs: { text: "Các xà ngang dày hai foot, đặt vào khe hai foot ở đỉnh mỗi cặp.", facts: () => [['thick', `${B.trabs} ft`]] },
  fibulae: { text: "Hai thanh giằng ở mỗi đầu xà ngang: chúng giữ các cột cách nhau và giữ xà chặt.", facts: () => [["mỗi xà ngang", '4']] },
  deck: { text: "Mặt cầu: các thanh gỗ đặt theo chiều dọc, rồi đến sào và phên đan (4.17.8).", facts: () => [] },
  buttress: { text: "Cọc đóng xiên ở phía hạ lưu, nối với công trình, đỡ sức nước như một cây búa phá thành (4.17.9).", facts: () => [] },
  fenders: { text: "Cọc chắn cách một đoạn ngắn về phía thượng lưu, chống lại thân cây hoặc thuyền được thả xuống để phá cầu (4.17.10).", facts: () => [] },
  classes: { text: "Hai tầng lớp “có địa vị và danh dự”: các Druid và các kỵ sĩ (6.13.1-3).", facts: () => [] },
  druids: { text: "Các Druid: thầy tế, thầy giáo và thẩm phán, được miễn chiến tranh và thuế (6.13.4-6.14.1).", facts: () => [['training', `tới ${M.DRUIDS.years} năm`]] },
  knights: { text: "Các kỵ sĩ: giới quý tộc chiến binh (6.15).", facts: () => [] },
  plebs: { text: "“plebes paene servorum habetur loco”: dân thường bị coi gần như nô lệ.", facts: () => [] },
  chief: { text: "Một Druid chủ tọa tất cả, với quyền uy cao nhất (6.13.8).", facts: () => [] },
  assembly: { text: "Mỗi năm một lần, trong lãnh thổ của người Carnutes, “được coi là trung tâm của toàn xứ Gaul,” các Druid ngồi xét xử (6.13.10).", facts: () => [['gathering', `${M.CROWD} drawn`]] },
};
