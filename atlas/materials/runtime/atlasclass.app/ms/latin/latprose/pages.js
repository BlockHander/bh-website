// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (Caesar, Gallic War, from The Latin Library); every English translation is
// written for Atlas, literal enough to check word by word, and says so. Numbers come from model.js.
import * as M from './model.js';
import { ST, geoAt, rowWidth, rowDepth } from './world.js';

// the camera on a sentence: far enough back to take in its whole row
const onRow = (key, el = 50) => ({ target: [ST[key], 0.6, rowDepth(key) / 2], az: 0, el: el + 6, dist: Math.max(30, rowWidth(key) * 2.7 + rowDepth(key) * 2.5) });

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Terjemahan ditulis untuk Atlas.";
const la = t => `<span class="la"><i>${t}</i></span>`;
const en = t => `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${t}</p>`;
// Caesar's sections, Latin with their numbers, then the Atlas translation and the source
const cs = (keys, tr) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${keys.map(k => `<sup style="font: 10px var(--mono); color: var(--muted)">${k}</sup> ${M.C[k]}`).join(' ')}</blockquote>${tr ? en(tr) : ''}${src(`Caesar, <i>Gallic War</i> ${keys[0]}${keys.length > 1 ? `–${keys.at(-1).split('.').at(-1)}` : ''} (The Latin Library). ${AT}`)}`;
// a sentence's words with their grammar, as a table
const parse = key => `<table style="font: 14px/1.4 var(--sans); border-collapse: collapse; margin: 8px 0">${M.S[key].words.map(w => `<tr><td style="padding: 2px 12px 2px 0; font: italic 16px var(--serif)">${w.w}</td><td style="padding: 2px 0; color: var(--muted)">${w.g}</td></tr>`).join('')}</table>`;
const H = M.HELV, B = M.BRIDGE;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Membaca prosa Latin", sub: "kes, kata kerja dan klausa, bersama Gaul Caesar",
    body: `
      <p class="lede">Every question on the AP Latin exam starts with reading: what a word means, what its ending does, how a clause fits the sentence. This chapter reviews that grammar on one of the clearest prose writers Rome had, Julius Caesar.</p>
      <p>Caesar (100–44 BCE) conquered Gaul from 58 to 50 BCE and wrote his own account of it, the <i>Commentarii de Bello Gallico</i> (<i>Gallic War</i>), in the third person: “Caesar did this, Caesar did that.” Its first sentence is the most famous in Latin prose:</p>
      ${cs(['1.1.1'], "Seluruh Gaul dibahagikan kepada tiga bahagian, satu didiami oleh orang Belgae, satu lagi oleh orang Aquitani, dan yang ketiga oleh mereka yang dalam bahasa mereka sendiri dipanggil Celt, dalam bahasa kita Gaul.")}
      <p>The figure lights the three parts in turn: the <b>Belgae</b> in the north, the <b>Aquitani</b> in the southwest, and the <b>Celtae</b> between. In the southeast, dark, is the Province, Rome’s own territory since the 120s BCE, which Caesar calls ${la("provincia nostra")}. The blue lines are the rivers he uses as borders: the Garumna (Garonne) between Aquitani and Celts, the Matrona (Marne) and Sequana (Seine) between Celts and Belgae, the Rhenus (Rhine) between Gaul and the Germans.</p>
      <p>The CED’s Unit 1 is Teacher’s Choice prose: about 1,650 words of Latin chosen by your teacher (Caesar is one suggested author). Its purpose is the grammar every later unit assumes, and the habits of a reader: read the whole sentence, find the verb, let the endings join the words, then translate. The AP exam asks for exactly this on sight passages, which are half of its multiple-choice questions.</p>`,
    cam: { target: geoAt(3.4, 47.2, 0), az: 0, el: 64, dist: 58 }, lit: 'parts', look: { helv: 0 }, scene: 'gaul',
    fig: "Gaul dalam tiga bahagian",
  },
  {
    kicker: '1.1', title: "Kata nama dan kesnya", sub: "akhiran memberitahu apa yang dilakukan oleh kata nama",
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
    kicker: '1.1', title: "Persetujuan, kata ganti dan klausa relatif", sub: "perkataan mana berpasangan dengan mana",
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
    fig: "Klausa relatif dalam 1.1.1",
  },
  {
    kicker: '1.2', title: "Kata kerja: kala, ragam dan mood", sub: "Orgetorix memujuk orang Helvetii",
    body: `
      <p class="lede">A verb’s ending tells person and number; its stem and endings tell <b>tense</b> (when), <b>voice</b> (active or passive) and <b>mood</b> (indicative, subjunctive, imperative).</p>
      ${cs(['1.2.1', '1.2.2'], "Di kalangan orang Helvetii, yang paling mulia dan paling kaya ialah Orgetorix. Dia, ketika Marcus Messala dan Marcus Piso menjadi konsul, didorong oleh keinginan terhadap takhta, membuat satu persekongkolan golongan bangsawan dan memujuk negeri itu keluar dari wilayah mereka dengan semua tentera mereka: ia sangat mudah, kerana mereka mengatasi semua orang dalam keberanian, untuk menguasai seluruh Gaul.")}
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
    fig: "Perintah tak langsung: ut … exirent",
  },
  {
    kicker: '1.2', title: "Orang Helvetii dan sempadan mereka", sub: "ablatif dalam sesuatu huraian",
    body: `
      <p class="lede">Caesar memberi orang Helvetii sebab untuk meninggalkan rumah: tanah mereka dikepung oleh alam semula jadi.</p>
      ${cs(['1.2.3', '1.2.4', '1.2.5'], "Dia memujuk mereka tentang hal ini dengan lebih mudah kerana orang Helvetii terkurung di semua sisi oleh keadaan tempat itu: di satu sisi oleh Sungai Rhine, sangat lebar dan sangat dalam, yang memisahkan tanah Helvetii daripada orang Jerman; di sisi lain oleh Gunung Jura yang sangat tinggi, yang terletak antara orang Sequani dan orang Helvetii; di sisi ketiga oleh Tasik Geneva dan Sungai Rhone, yang memisahkan Wilayah kita daripada orang Helvetii. Daripada perkara ini berlakulah bahawa mereka mengembara kurang jauh dan kurang mudah berperang dengan jiran mereka; oleh sebab itu, sebagai manusia yang bersemangat untuk berperang, mereka dilanda kemarahan yang besar.")}
      <p>Rajah menyerlahkan orang Helvetii (merah), Sungai Rhine di utara dan timur mereka, dan Sungai Rhone yang mengalir keluar dari Tasik Geneva di Genava. Wilayah mereka, kata Caesar, memanjang ${H.long} batu panjang dan ${H.wide} lebar (${la("milia passuum CCXL … CLXXX")}, 1.2.6): terlalu kecil, fikir mereka, untuk bilangan mereka dan kemasyhuran mereka dalam peperangan.</p>
      <p>Lihat bagaimana huraian ini dibina: ${la("una ex parte … altera ex parte … tertia")}, “di satu sisi … di sisi lain … di sisi ketiga,” tiga <b>ablatif alat</b> (${la("flumine Rheno, monte Iura, lacu Lemanno et flumine Rhodano")}) dengan ${la('continentur')}, “mereka terkepung.” Setiap penghalang mendapat satu klausa relatif (${la("qui … dividit")}) yang meletakkannya. Prosa yang teratur begini mudah diringkaskan: namakan tiga penghalang itu dan kesimpulannya.</p>
      <p>Kemudian bilangan persiapan mereka: mereka membakar kesemua ${H.oppida} bandar dan kira-kira ${H.vici} kampung supaya, dengan harapan untuk pulang ke rumah dihapuskan, mereka lebih bersedia untuk setiap bahaya, dan setiap orang diperintahkan membawa bijirin tumbuk untuk ${H.months} bulan dari rumah (1.5.2–3).</p>`,
    cam: { target: geoAt(6.4, 46.9, 0), az: 0, el: 60, dist: 30 }, lit: 'helvetii', look: { helv: 1 }, scene: 'gaul',
    fig: "Orang Helvetii, terkepung",
  },
  {
    kicker: '1.2', title: "Participel dan ablatif mutlak", sub: "frasa yang menetapkan latar",
    body: `
      <p class="lede">A <b>participle</b> is a verbal adjective: it agrees with a noun like an adjective, and has tense and voice like a verb.</p>
      <ul>
        <li>Present active: ${la("-ns, -ntis")}, “-ing”: ${la('petentibus')}, “(to them) asking.”</li>
        <li>Perfect passive: ${la("-tus, -a, -um")}, “having been -ed”: ${la('divisa')}, ${la('inductus')}, ${la('comparatis')}.</li>
        <li>Future active: ${la('-urus')}, “about to”: ${la("portaturi erant")}, “they were going to carry” (1.5.3).</li>
      </ul>
      <p>When a noun and a participle in the <b>ablative</b> stand apart from the rest of the sentence, they form an <b>ablative absolute</b>, a phrase giving the circumstances:</p>
      ${parse('s4')}
      ${en(`“${M.S.s4.en}.” ${AT} (Secara harfiah: “segala perkara telah disediakan untuk pemergian.”)`)}
      <p>${la("omnibus rebus … comparatis")} (red) is not the subject or object of ${la('dicunt')}; it tells when, or since, or although. Translate it with “when,” “after,” “since” or “with … -ed” as the sense needs. Caesar uses it constantly: ${la("domum reditionis spe sublata")}, “with the hope of returning home removed” (1.5.3); ${la("regno occupato")}, “once the kingship was seized” (1.3.7).</p>
      <p>Two nouns can make one too, with no participle (Latin has no present participle of “to be”): ${la("M. Messala et M. Pisone consulibus")}, “Messala and Piso (being) consuls,” the Roman way to name a year (1.2.1).</p>`,
    cam: onRow('s4', 38), lit: 's4c0', look: {}, scene: 's4',
    fig: "Ablatif mutlak dalam 1.6.3",
  },
  {
    kicker: '1.3', title: "Pernyataan tak langsung", sub: "melaporkan kata-kata dan fikiran",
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
    fig: "Pernyataan tak langsung dalam 1.2.2",
  },
  {
    kicker: '1.3', title: "Klausa subjungtif", sub: "tujuan, akibat, cum, soalan dan syarat",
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
    fig: "Klausa akibat dalam 1.2.4",
  },
  {
    kicker: '1.3', title: "Gerund, gerundif dan supin", sub: "kata kerja yang digunakan sebagai kata nama dan kata sifat",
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
    kicker: '1.4', title: "Jambatan Caesar merentasi Sungai Rhine", sub: "membaca prosa teknikal: Gallic War 4.17",
    body: `
      <p class="lede">Pada 55 BCE Caesar memutuskan untuk menyeberangi Sungai Rhine, dan bukan dengan bot: menyeberang dengan bot, katanya, tidak cukup selamat dan tidak sesuai dengan maruahnya sendiri atau maruah rakyat Rom. Maka tenteranya membina sebuah jambatan.</p>
      ${cs(['4.17.3', '4.17.4', '4.17.5'], "Dia menyediakan rancangan ini untuk jambatan itu. Dia menyambungkan dua tiang, setiap satu setebal satu setengah kaki, diruncingkan sedikit di bawah, diukur mengikut kedalaman sungai, dengan jarak dua kaki antara satu sama lain. Setelah menurunkan ini ke dalam sungai dengan jentera dan memacunya dengan penumbuk, bukan lurus ke atas seperti cerucuk tetapi condong ke hadapan, supaya ia bersandar mengikut arus sungai, dia mendirikan di hadapannya dua lagi yang disambung dengan cara yang sama, berjarak empat puluh kaki dari bahagian bawah, menghadap kekuatan dan deras sungai.")}
      <p>Rajah membinanya mengikut susunan Caesar. Setiap <b>pasangan tiang</b> (setebal ${B.beam} kaki, berjarak ${B.pairGap} kaki) bersandar mengikut arus; ${B.between} kaki ke hilir <b>pasangan bertentangan</b> bersandar menentangnya. Satu <b>alang rentas</b> setebal ${B.trabs} kaki jatuh ke dalam celah setiap pasangan, dan dua <b>penguat</b> (${la('fibulae')}, merah) mengunci setiap hujung. Kemudian geladak, <b>cerucuk penopang</b> condong di hilir, dan <b>penghadang</b> di hulu.</p>
      ${cs(['4.17.7'], "Apabila ini ditahan berjauhan dan diikat ke arah bertentangan, begitu besar kekuatan binaan itu dan begitulah sifat strukturnya sehinggakan semakin besar daya air yang meluru menentangnya, semakin kuat bahagian-bahagiannya terikat bersama.")}
      <p>Itulah perkara yang Caesar mahu anda lihat: sungai itu sendiri mengetatkan sambungan (perhatikan arus naik). Ayat itu ialah <b>klausa akibat</b> (${la("tanta … ut")}) yang memuatkan perbandingan, ${la("quo maior … hoc artius")}: “semakin besar … semakin ketat.”</p>
      <p>Prosa teknikal meminta anda membina gambaran, sekeping demi sekeping: senaraikan bahagian-bahagiannya, kemudian bilangannya (${la('sesquipedalia')}: 1½ kaki; ${la("pedum quadragenum")}: empat puluh kaki, distributif). Bilangan dan jarak kuda-kuda dalam rajah dilukis, bukan diberikan. Seluruh jambatan siap dalam ${B.days} hari sejak kayu mula dibawa (${la(M.BRIDGE_418)}, 4.18.1).</p>`,
    cam: { target: [ST.bridge, -1.2, 0], az: -36, el: 22, dist: 64 }, lit: 'fibulae', look: {}, scene: 'bridge',
    fig: "Jambatan Rhine, 4.17",
  },
  {
    kicker: '1.4', title: "Druid, dan membaca secara langsung", sub: "Gallic War 6.13–14: ringkasan dan bukti",
    body: `
      <p class="lede">In Book 6 Caesar pauses the war to describe the Gauls. Only two classes, he says, count for anything: the Druids and the knights. The common people are treated almost as slaves.</p>
      ${cs(['6.13.4', '6.13.5'], "Golongan pertama mengambil bahagian dalam urusan ketuhanan, menjaga korban awam dan peribadi, dan mentafsirkan persoalan agama; kepada mereka ramai pemuda berpusu-pusu demi pengajaran, dan mereka sangat dihormati di kalangan mereka. Kerana mereka memutuskan hampir semua pertikaian, awam dan peribadi,")}
      ${cs(['6.13.10'], "Pada waktu tertentu setiap tahun mereka bersidang di tempat yang dikhaskan di wilayah orang Carnutes, kawasan yang dianggap pusat seluruh Gaul. Di sini semua yang berselisih berkumpul dari mana-mana dan mematuhi keputusan dan penghakiman mereka.")}
      ${cs(['6.14.3'], "Di sana mereka dikatakan menghafal sejumlah besar bait. Maka ada yang kekal dalam latihan selama dua puluh tahun.")}
      <p>The figure shows the order Caesar describes: Druids (red) and knights (blue) above, the common people below; and the assembly gathering round the chief Druid (${la("his … omnibus druidibus praeest unus")}, 6.13.8).</p>
      <p><b>Reading at sight</b>, as the exam asks for half its multiple-choice questions:</p>
      <ol>
        <li>Read the English introduction and the whole passage first, for the gist.</li>
        <li>Sentence by sentence: find the main verb, its subject and object; bracket the clauses (${la("ut, cum, qui, si")}); match adjectives by their endings.</li>
        <li>Use what you know: here, Roman ideas of priests and judges, and Caesar’s habit of explaining Gallic customs to Roman readers.</li>
      </ol>
      <p><b>Summarizing</b> means the main idea and the sequence, in your own words: “The Druids are priests and judges, trained for years by memorizing verses, and meet once a year in the Carnutes’ land to settle disputes.” <b>Citing evidence</b> (Reading 1.4) means quoting the Latin that supports a claim and explaining it: the claim “Caesar presents the Druids as powerful” is supported by ${la("magnoque hi sunt apud eos honore")} and ${la("eorumque decretis iudiciisque parent")}, where everyone obeys their decisions.</p>`,
    cam: { target: [ST.druids - 1.5, 1.2, 0], az: 0, el: 24, dist: 70 }, lit: 'assembly', look: {}, scene: 'druids',
    fig: "Druid dan perhimpunan",
  },
];

const words = key => M.S[key].words.length;
export const PLATES = {
  parts: { text: "Tiga bahagian Gaul menurut Caesar: Belgae di utara, Aquitani di barat daya, Celtae (Galli) di antara. Dilukis mengikut sungai-sungainya, bukan diukur.", facts: s => [['lit', M.PARTS[M.gaulU(M.U(s, 'gaul')).k].name]] },
  province: { text: "Wilayah: Gallia Narbonensis, milik Rom sejak tahun 120-an BCE. Caesar menamakannya “provincia nostra.”", facts: () => [] },
  helvetii: { text: "Orang Helvetii, terkepung oleh Sungai Rhine, Jura dan Tasik Geneva dengan Sungai Rhone (1.2.3).", facts: () => [['territory', `${H.long} × ${H.wide} batu Rom`], ["bandar dibakar", `${H.oppida}; kampung kira-kira ${H.vici}`]] },
  rivers: { text: "Sungai yang dinamakan Caesar sebagai sempadan, dari hulu ke muara.", facts: () => M.RIVERS.map(r => [r.name.split(' ')[0], r.name.split('(')[1].replace(')', '')]) },
  places: { text: "Genava, tempat jambatan merentasi Sungai Rhone dipotong (1.7.2); tanah orang Carnutes, tempat Druid bertemu (6.13.10); jambatan Rhine, mungkin berhampiran Koblenz.", facts: () => [] },
  ...Object.fromEntries(['s1', 's2', 's3', 's4', 's5', 's6', 's7'].flatMap(k => [
    [k, { text: `Caesar ${M.S[k].ref}, perkataan demi perkataan, mengikut susunannya. Lalukan tetikus pada jubin untuk melihat tatabahasanya.`, facts: () => [['words', String(words(k))], ['translation', M.S[k].en]] }],
    [`${k}agree`, { text: "Gerbang menghubungkan perkataan yang sepadan dari segi jantina, bilangan dan kes, atau kata kerja dan kes yang dikuasainya.", facts: () => M.S[k].arches.map(([i, j]) => [M.S[k].words[i].w, M.S[k].words[j].w]) }],
    ...M.S[k].clauses.map(([i0, i1, , lab], c) => [`${k}c${c}`, { text: `${lab[0].toUpperCase()}${lab.slice(1)}.`, facts: () => [["Latin", M.S[k].words.slice(i0, i1 + 1).map(w => w.w).join(' ')]] }]),
  ])),
  river: { text: "Sungai Rhine: lebar, deras dan dalam (4.17.2). Air dilukis sedalam 18 kaki; Caesar tidak memberikan kedalaman.", facts: () => [["kedalaman dilukis", `${B.depth} ft`]] },
  current: { text: "Arus. Tiang-tiang condong supaya semakin kuat ia menolak, semakin ketat sambungan bertahan (4.17.7).", facts: () => [] },
  posts: { text: "Pasangan tiang setebal satu setengah kaki, berjarak dua kaki, diruncingkan di hujung bawah dan dipacu condong mengikut arus.", facts: () => [['thick', `${B.beam} ft`], ['apart', `${B.pairGap} ft`]] },
  opposed: { text: "Pasangan bertentangan, empat puluh kaki ke hilir, condong menentang arus.", facts: () => [['distance', `${B.between} ft`]] },
  trabs: { text: "Alang rentas setebal dua kaki, dipasang dalam celah dua kaki di atas setiap pasangan.", facts: () => [['thick', `${B.trabs} ft`]] },
  fibulae: { text: "Dua penguat di setiap hujung alang: ia menahan tiang berjauhan dan memegang alang dengan kukuh.", facts: () => [["bagi setiap alang rentas", '4']] },
  deck: { text: "Geladak: kayu dibaringkan memanjang, kemudian galah dan anyaman (4.17.8).", facts: () => [] },
  buttress: { text: "Cerucuk dipacu condong di sebelah hilir, disambung kepada binaan, menahan daya sungai seperti penumbuk (4.17.9).", facts: () => [] },
  fenders: { text: "Penghadang sedikit di hulu, menentang batang pokok atau bot yang dihantar untuk memusnahkan jambatan (4.17.10).", facts: () => [] },
  classes: { text: "Dua golongan “yang ada kedudukan dan kehormatan”: Druid dan kesatria (6.13.1-3).", facts: () => [] },
  druids: { text: "Druid: paderi, guru dan hakim, dikecualikan daripada perang dan cukai (6.13.4-6.14.1).", facts: () => [['training', `sehingga ${M.DRUIDS.years} tahun`]] },
  knights: { text: "Kesatria: golongan bangsawan pahlawan (6.15).", facts: () => [] },
  plebs: { text: "“plebes paene servorum habetur loco”: rakyat biasa dianggap hampir seperti hamba.", facts: () => [] },
  chief: { text: "Seorang Druid mengetuai semua, dengan kuasa tertinggi (6.13.8).", facts: () => [] },
  assembly: { text: "Setahun sekali, di wilayah orang Carnutes, “dianggap pusat seluruh Gaul,” para Druid bersidang untuk menghakimi (6.13.10).", facts: () => [['gathering', `${M.CROWD} drawn`]] },
};
