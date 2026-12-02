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
    kicker: "Bab 1", title: "Membaca prosa Latin", sub: "kasus, kata kerja, dan klausa, bersama Gallia milik Caesar",
    body: `
      <p class="lede">Every question on the AP Latin exam starts with reading: what a word means, what its ending does, how a clause fits the sentence. This chapter reviews that grammar on one of the clearest prose writers Rome had, Julius Caesar.</p>
      <p>Caesar (100–44 BCE) conquered Gaul from 58 to 50 BCE and wrote his own account of it, the <i>Commentarii de Bello Gallico</i> (<i>Gallic War</i>), in the third person: “Caesar did this, Caesar did that.” Its first sentence is the most famous in Latin prose:</p>
      ${cs(['1.1.1'], "Seluruh Galia terbagi menjadi tiga bagian, yang satu dihuni oleh bangsa Belgae, yang lain oleh bangsa Aquitani, dan yang ketiga oleh mereka yang dalam bahasa mereka sendiri disebut Celtae, dalam bahasa kita Galli.")}
      <p>The figure lights the three parts in turn: the <b>Belgae</b> in the north, the <b>Aquitani</b> in the southwest, and the <b>Celtae</b> between. In the southeast, dark, is the Province, Rome’s own territory since the 120s BCE, which Caesar calls ${la("provincia nostra")}. The blue lines are the rivers he uses as borders: the Garumna (Garonne) between Aquitani and Celts, the Matrona (Marne) and Sequana (Seine) between Celts and Belgae, the Rhenus (Rhine) between Gaul and the Germans.</p>
      <p>The CED’s Unit 1 is Teacher’s Choice prose: about 1,650 words of Latin chosen by your teacher (Caesar is one suggested author). Its purpose is the grammar every later unit assumes, and the habits of a reader: read the whole sentence, find the verb, let the endings join the words, then translate. The AP exam asks for exactly this on sight passages, which are half of its multiple-choice questions.</p>`,
    cam: { target: geoAt(3.4, 47.2, 0), az: 0, el: 64, dist: 58 }, lit: 'parts', look: { helv: 0 }, scene: 'gaul',
    fig: "Gallia dalam tiga bagian",
  },
  {
    kicker: '1.1', title: "Kata benda dan kasusnya", sub: "akhiran menunjukkan apa yang dilakukan sebuah kata benda",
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
    kicker: '1.1', title: "Kesepadanan, pronomina, dan klausa relatif", sub: "kata mana yang berpasangan dengan kata mana",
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
    kicker: '1.2', title: "Kata kerja: kala, diatesis, dan modus", sub: "Orgetorix membujuk orang Helvetii",
    body: `
      <p class="lede">A verb’s ending tells person and number; its stem and endings tell <b>tense</b> (when), <b>voice</b> (active or passive) and <b>mood</b> (indicative, subjunctive, imperative).</p>
      ${cs(['1.2.1', '1.2.2'], "Di antara orang Helvetii, yang paling mulia dan paling kaya adalah Orgetorix. Ketika Marcus Messala dan Marcus Piso menjadi konsul, ia terdorong oleh keinginan akan kekuasaan raja, lalu membuat persekongkolan kaum bangsawan dan membujuk negara agar keluar dari wilayahnya dengan seluruh kekuatan: sangat mudah, karena mereka melampaui semua orang dalam keberanian, untuk menguasai seluruh Gallia.")}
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
    kicker: '1.2', title: "Orang Helvetii dan perbatasan mereka", sub: "ablatif dalam sebuah deskripsi",
    body: `
      <p class="lede">Caesar memberi orang Helvetii alasan untuk meninggalkan rumah: tanah mereka terkurung oleh alam.</p>
      ${cs(['1.2.3', '1.2.4', '1.2.5'], "Ia membujuk mereka dalam hal ini dengan lebih mudah karena orang Helvetii terkurung di segala sisi oleh keadaan alam tempat itu: di satu sisi oleh Sungai Rhine, yang sangat lebar dan sangat dalam, yang memisahkan tanah Helvetii dari bangsa Jermanik; di sisi lain oleh Pegunungan Jura yang sangat tinggi, yang berada di antara orang Sequani dan orang Helvetii; di sisi ketiga oleh Danau Jenewa dan Sungai Rhone, yang memisahkan Provinsi kita dari orang Helvetii. Dari hal-hal ini terjadilah bahwa mereka berkelana kurang jauh dan lebih sulit berperang melawan tetangga mereka; karena itu, sebagai orang-orang yang gemar berperang, mereka dilanda kekesalan yang besar.")}
      <p>Gambar ini menyorot orang Helvetii (merah), Sungai Rhine di utara dan timur mereka, dan Sungai Rhone yang mengalir keluar dari Danau Jenewa di Genava. Wilayah mereka, kata Caesar, membentang ${H.long} mil panjangnya dan ${H.wide} lebarnya (${la("milia passuum CCXL … CLXXX")}, 1.2.6): terlalu kecil, menurut mereka, untuk jumlah dan kemuliaan mereka dalam perang.</p>
      <p>Perhatikan cara deskripsi ini disusun: ${la("una ex parte … altera ex parte … tertia")}, “di satu sisi … di sisi lain … di sisi ketiga,” tiga <b>ablatif alat</b> (${la("flumine Rheno, monte Iura, lacu Lemanno et flumine Rhodano")}) dengan ${la('continentur')}, “mereka terkurung.” Setiap penghalang diberi klausa relatif (${la("qui … dividit")}) yang menempatkannya. Prosa sejelas ini mudah diringkas: sebutkan ketiga penghalang dan kesimpulannya.</p>
      <p>Lalu angka-angka persiapan mereka: mereka membakar semua ${H.oppida} kota dan sekitar ${H.vici} desa agar, dengan harapan pulang ke rumah yang telah dihapuskan, mereka lebih siap menghadapi setiap bahaya, dan setiap orang diperintahkan membawa bekal gandum tumbuk untuk ${H.months} bulan dari rumah (1.5.2–3).</p>`,
    cam: { target: geoAt(6.4, 46.9, 0), az: 0, el: 60, dist: 30 }, lit: 'helvetii', look: { helv: 1 }, scene: 'gaul',
    fig: "Orang Helvetii yang terkurung",
  },
  {
    kicker: '1.2', title: "Partisip dan ablatif absolut", sub: "frasa yang membangun latar",
    body: `
      <p class="lede">A <b>participle</b> is a verbal adjective: it agrees with a noun like an adjective, and has tense and voice like a verb.</p>
      <ul>
        <li>Present active: ${la("-ns, -ntis")}, “-ing”: ${la('petentibus')}, “(to them) asking.”</li>
        <li>Perfect passive: ${la("-tus, -a, -um")}, “having been -ed”: ${la('divisa')}, ${la('inductus')}, ${la('comparatis')}.</li>
        <li>Future active: ${la('-urus')}, “about to”: ${la("portaturi erant")}, “they were going to carry” (1.5.3).</li>
      </ul>
      <p>When a noun and a participle in the <b>ablative</b> stand apart from the rest of the sentence, they form an <b>ablative absolute</b>, a phrase giving the circumstances:</p>
      ${parse('s4')}
      ${en(`“${M.S.s4.en}.” ${AT} (Secara harfiah: “segala hal telah dipersiapkan untuk keberangkatan.”)`)}
      <p>${la("omnibus rebus … comparatis")} (red) is not the subject or object of ${la('dicunt')}; it tells when, or since, or although. Translate it with “when,” “after,” “since” or “with … -ed” as the sense needs. Caesar uses it constantly: ${la("domum reditionis spe sublata")}, “with the hope of returning home removed” (1.5.3); ${la("regno occupato")}, “once the kingship was seized” (1.3.7).</p>
      <p>Two nouns can make one too, with no participle (Latin has no present participle of “to be”): ${la("M. Messala et M. Pisone consulibus")}, “Messala and Piso (being) consuls,” the Roman way to name a year (1.2.1).</p>`,
    cam: onRow('s4', 38), lit: 's4c0', look: {}, scene: 's4',
    fig: "Ablatif absolut dalam 1.6.3",
  },
  {
    kicker: '1.3', title: "Ujaran tak langsung", sub: "melaporkan kata dan pikiran",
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
    fig: "Ujaran tak langsung dalam 1.2.2",
  },
  {
    kicker: '1.3', title: "Klausa subjungtif", sub: "tujuan, akibat, cum, pertanyaan, dan syarat",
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
    kicker: '1.3', title: "Gerundium, gerundif, dan supinum", sub: "kata kerja yang dipakai sebagai kata benda dan kata sifat",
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
    kicker: '1.4', title: "Jembatan Caesar di atas Sungai Rhine", sub: "membaca prosa teknis: Gallic War 4.17",
    body: `
      <p class="lede">Pada 55 SM Caesar memutuskan menyeberangi Sungai Rhine, dan bukan dengan perahu: menyeberang dengan perahu, katanya, tidak cukup aman dan tidak pantas bagi martabatnya sendiri maupun martabat rakyat Romawi. Maka pasukannya membangun sebuah jembatan.</p>
      ${cs(['4.17.3', '4.17.4', '4.17.5'], "Ia menetapkan rancangan jembatan ini. Ia menyambung dua tiang yang masing-masing setebal satu setengah kaki, sedikit diruncingkan di bagian bawah, diukur sesuai kedalaman sungai, dengan jarak dua kaki satu sama lain. Setelah menurunkannya ke sungai dengan mesin dan memancangnya dengan alat penumbuk, bukan tegak lurus seperti tiang pancang melainkan miring ke depan, sehingga condong mengikuti arus sungai, ia memasang dua tiang lagi di seberangnya yang disambung dengan cara yang sama, dengan jarak empat puluh kaki dari bagian bawah, menghadap kekuatan dan derasnya sungai.")}
      <p>Gambar ini membangunnya menurut urutan Caesar. Setiap <b>pasang tiang</b> (tebal ${B.beam} kaki, berjarak ${B.pairGap} kaki) condong mengikuti arus; ${B.between} kaki ke hilir, <b>pasangan yang berlawanan</b> condong melawannya. Sebuah <b>balok melintang</b> setebal ${B.trabs} kaki dijatuhkan ke celah setiap pasangan, dan dua <b>penyangga</b> (${la('fibulae')}, merah) mengunci tiap ujungnya. Lalu lantai jembatan, <b>tiang penopang</b> miring di hilir, dan <b>penangkis</b> di hulu.</p>
      ${cs(['4.17.7'], "Ketika semua ini ditahan terpisah dan diikat dengan arah yang berlawanan, sedemikian besar kekuatan konstruksinya dan sedemikian rupa sifat strukturnya sehingga semakin besar daya air yang menghantamnya, semakin erat bagian-bagiannya terikat satu sama lain.")}
      <p>Itulah yang ingin Caesar tunjukkan kepadamu: sungai itu sendiri mengencangkan sambungannya (perhatikan arus yang naik). Kalimat ini adalah <b>klausa akibat</b> (${la("tanta … ut")}) yang memuat perbandingan, ${la("quo maior … hoc artius")}: “semakin besar … semakin erat.”</p>
      <p>Prosa teknis meminta kamu menyusun gambaran sepotong demi sepotong: sebutkan bagian-bagiannya, lalu angkanya (${la('sesquipedalia')}: 1½ kaki; ${la("pedum quadragenum")}: empat puluh kaki, distributif). Jumlah dan jarak penopang pada gambar ini digambar, bukan disebutkan. Seluruh jembatan selesai dalam ${B.days} hari sejak kayu mulai dikumpulkan (${la(M.BRIDGE_418)}, 4.18.1).</p>`,
    cam: { target: [ST.bridge, -1.2, 0], az: -36, el: 22, dist: 64 }, lit: 'fibulae', look: {}, scene: 'bridge',
    fig: "Jembatan di Sungai Rhine, 4.17",
  },
  {
    kicker: '1.4', title: "Para Druid, dan membaca langsung", sub: "Gallic War 6.13–14: ringkasan dan bukti",
    body: `
      <p class="lede">In Book 6 Caesar pauses the war to describe the Gauls. Only two classes, he says, count for anything: the Druids and the knights. The common people are treated almost as slaves.</p>
      ${cs(['6.13.4', '6.13.5'], "Golongan pertama ikut serta dalam urusan ilahi, mengurus kurban umum dan pribadi, dan menafsirkan persoalan keagamaan; sejumlah besar pemuda berbondong-bondong kepada mereka demi mendapat pengajaran, dan mereka sangat dihormati di tengah bangsanya. Sebab mereka memutuskan hampir semua perselisihan, umum maupun pribadi,")}
      ${cs(['6.13.10'], "Pada waktu tertentu setiap tahun mereka duduk di tempat yang disucikan di wilayah orang Carnutes, daerah yang dianggap pusat seluruh Gallia. Di sini semua orang yang bersengketa berkumpul dari mana-mana dan menaati ketetapan serta putusan mereka.")}
      ${cs(['6.14.3'], "Di sana mereka konon menghafal sejumlah besar bait syair. Dan karena itu, sebagian tetap menjalani pelatihan selama dua puluh tahun.")}
      <p>The figure shows the order Caesar describes: Druids (red) and knights (blue) above, the common people below; and the assembly gathering round the chief Druid (${la("his … omnibus druidibus praeest unus")}, 6.13.8).</p>
      <p><b>Reading at sight</b>, as the exam asks for half its multiple-choice questions:</p>
      <ol>
        <li>Read the English introduction and the whole passage first, for the gist.</li>
        <li>Sentence by sentence: find the main verb, its subject and object; bracket the clauses (${la("ut, cum, qui, si")}); match adjectives by their endings.</li>
        <li>Use what you know: here, Roman ideas of priests and judges, and Caesar’s habit of explaining Gallic customs to Roman readers.</li>
      </ol>
      <p><b>Summarizing</b> means the main idea and the sequence, in your own words: “The Druids are priests and judges, trained for years by memorizing verses, and meet once a year in the Carnutes’ land to settle disputes.” <b>Citing evidence</b> (Reading 1.4) means quoting the Latin that supports a claim and explaining it: the claim “Caesar presents the Druids as powerful” is supported by ${la("magnoque hi sunt apud eos honore")} and ${la("eorumque decretis iudiciisque parent")}, where everyone obeys their decisions.</p>`,
    cam: { target: [ST.druids - 1.5, 1.2, 0], az: 0, el: 24, dist: 70 }, lit: 'assembly', look: {}, scene: 'druids',
    fig: "Para Druid dan majelis",
  },
];

const words = key => M.S[key].words.length;
export const PLATES = {
  parts: { text: "Tiga bagian Gallia menurut Caesar: Belgae di utara, Aquitani di barat daya, Celtae (Galli) di antaranya. Digambar menurut sungai-sungainya, bukan hasil survei.", facts: s => [['lit', M.PARTS[M.gaulU(M.U(s, 'gaul')).k].name]] },
  province: { text: "Provinsi: Gallia Narbonensis, Romawi sejak tahun 120-an SM. Caesar menyebutnya “provincia nostra.”", facts: () => [] },
  helvetii: { text: "Orang Helvetii, terkurung oleh Sungai Rhine, Pegunungan Jura, dan Danau Jenewa beserta Sungai Rhone (1.2.3).", facts: () => [['territory', `${H.long} × ${H.wide} mil Romawi`], ["kota terbakar", `${H.oppida}; desa sekitar ${H.vici}`]] },
  rivers: { text: "Sungai-sungai yang Caesar sebut sebagai batas, dari hulu ke muara.", facts: () => M.RIVERS.map(r => [r.name.split(' ')[0], r.name.split('(')[1].replace(')', '')]) },
  places: { text: "Genava, tempat jembatan di Sungai Rhone dipotong (1.7.2); tanah orang Carnutes, tempat para Druid bertemu (6.13.10); jembatan di Sungai Rhine, kemungkinan dekat Koblenz.", facts: () => [] },
  ...Object.fromEntries(['s1', 's2', 's3', 's4', 's5', 's6', 's7'].flatMap(k => [
    [k, { text: `Caesar ${M.S[k].ref}, kata demi kata, menurut urutannya. Arahkan kursor ke sebuah ubin untuk melihat tata bahasanya.`, facts: () => [['words', String(words(k))], ['translation', M.S[k].en]] }],
    [`${k}agree`, { text: "Lengkungan menghubungkan kata yang sepadan dalam gender, jumlah, dan kasus, atau sebuah kata kerja dan kasus yang dikuasainya.", facts: () => M.S[k].arches.map(([i, j]) => [M.S[k].words[i].w, M.S[k].words[j].w]) }],
    ...M.S[k].clauses.map(([i0, i1, , lab], c) => [`${k}c${c}`, { text: `${lab[0].toUpperCase()}${lab.slice(1)}.`, facts: () => [["Bahasa Latin", M.S[k].words.slice(i0, i1 + 1).map(w => w.w).join(' ')]] }]),
  ])),
  river: { text: "Sungai Rhine: lebar, deras, dan dalam (4.17.2). Air digambar sedalam 18 kaki; Caesar tidak menyebut kedalamannya.", facts: () => [["kedalaman yang digambar", `${B.depth} ft`]] },
  current: { text: "Arus. Tiang-tiang itu condong agar semakin keras arus mendorong, semakin kuat sambungannya bertahan (4.17.7).", facts: () => [] },
  posts: { text: "Pasangan tiang setebal satu setengah kaki, berjarak dua kaki, diruncingkan di bagian bawah dan dipancang condong mengikuti arus.", facts: () => [['thick', `${B.beam} ft`], ['apart', `${B.pairGap} ft`]] },
  opposed: { text: "Pasangan yang berlawanan, empat puluh kaki ke hilir, condong melawan arus.", facts: () => [['distance', `${B.between} ft`]] },
  trabs: { text: "Balok melintang setebal dua kaki, dipasang pada celah dua kaki di puncak setiap pasangan.", facts: () => [['thick', `${B.trabs} ft`]] },
  fibulae: { text: "Dua penyangga di setiap ujung balok melintang: keduanya menahan tiang tetap terpisah dan balok tetap kokoh.", facts: () => [["per balok melintang", '4']] },
  deck: { text: "Lantai jembatan: kayu-kayu dipasang memanjang, lalu galah dan anyaman (4.17.8).", facts: () => [] },
  buttress: { text: "Tiang pancang dipancang miring di sisi hilir, disambung pada konstruksi, menahan daya sungai seperti alat penumbuk (4.17.9).", facts: () => [] },
  fenders: { text: "Penangkis sedikit di hulu, melawan batang pohon atau perahu yang dikirim untuk merusak jembatan (4.17.10).", facts: () => [] },
  classes: { text: "Dua golongan “yang dianggap berarti dan terhormat”: para Druid dan para kesatria (6.13.1-3).", facts: () => [] },
  druids: { text: "Para Druid: pendeta, guru, dan hakim, bebas dari perang dan pajak (6.13.4-6.14.1).", facts: () => [['training', `hingga ${M.DRUIDS.years} tahun`]] },
  knights: { text: "Para kesatria: kaum bangsawan prajurit (6.15).", facts: () => [] },
  plebs: { text: "“plebes paene servorum habetur loco”: rakyat jelata dianggap hampir seperti budak.", facts: () => [] },
  chief: { text: "Seorang Druid memimpin semuanya, dengan wewenang tertinggi (6.13.8).", facts: () => [] },
  assembly: { text: "Setahun sekali, di wilayah orang Carnutes, yang “dianggap pusat seluruh Gallia,” para Druid duduk mengadili (6.13.10).", facts: () => [['gathering', `${M.CROWD} drawn`]] },
};
