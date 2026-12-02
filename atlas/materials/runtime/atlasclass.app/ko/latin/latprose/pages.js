// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (Caesar, Gallic War, from The Latin Library); every English translation is
// written for Atlas, literal enough to check word by word, and says so. Numbers come from model.js.
import * as M from './model.js';
import { ST, geoAt, rowWidth, rowDepth } from './world.js';

// the camera on a sentence: far enough back to take in its whole row
const onRow = (key, el = 50) => ({ target: [ST[key], 0.6, rowDepth(key) / 2], az: 0, el: el + 6, dist: Math.max(30, rowWidth(key) * 2.7 + rowDepth(key) * 2.5) });

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Atlas를 위해 쓴 번역.";
const la = t => `<span class="la"><i>${t}</i></span>`;
const en = t => `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${t}</p>`;
// Caesar's sections, Latin with their numbers, then the Atlas translation and the source
const cs = (keys, tr) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${keys.map(k => `<sup style="font: 10px var(--mono); color: var(--muted)">${k}</sup> ${M.C[k]}`).join(' ')}</blockquote>${tr ? en(tr) : ''}${src(`카이사르, <i>갈리아 전기</i> ${keys[0]}${keys.length > 1 ? `–${keys.at(-1).split('.').at(-1)}` : ''} (The Latin Library). ${AT}`)}`;
// a sentence's words with their grammar, as a table
const parse = key => `<table style="font: 14px/1.4 var(--sans); border-collapse: collapse; margin: 8px 0">${M.S[key].words.map(w => `<tr><td style="padding: 2px 12px 2px 0; font: italic 16px var(--serif)">${w.w}</td><td style="padding: 2px 0; color: var(--muted)">${w.g}</td></tr>`).join('')}</table>`;
const H = M.HELV, B = M.BRIDGE;

export const PAGES = [
  {
    kicker: "1장", title: "라틴어 산문 읽기", sub: "격, 동사, 절을 카이사르의 갈리아로 익히기",
    body: `
      <p class="lede">Every question on the AP Latin exam starts with reading: what a word means, what its ending does, how a clause fits the sentence. This chapter reviews that grammar on one of the clearest prose writers Rome had, Julius Caesar.</p>
      <p>Caesar (100–44 BCE) conquered Gaul from 58 to 50 BCE and wrote his own account of it, the <i>Commentarii de Bello Gallico</i> (<i>Gallic War</i>), in the third person: “Caesar did this, Caesar did that.” Its first sentence is the most famous in Latin prose:</p>
      ${cs(['1.1.1'], "갈리아 전체는 세 부분으로 나뉘어 있으니, 그중 하나에는 벨가이족이, 다른 하나에는 아키타니족이, 셋째에는 자기네 말로는 켈타이, 우리 말로는 갈리아인이라 불리는 이들이 산다.")}
      <p>The figure lights the three parts in turn: the <b>Belgae</b> in the north, the <b>Aquitani</b> in the southwest, and the <b>Celtae</b> between. In the southeast, dark, is the Province, Rome’s own territory since the 120s BCE, which Caesar calls ${la("provincia nostra")}. The blue lines are the rivers he uses as borders: the Garumna (Garonne) between Aquitani and Celts, the Matrona (Marne) and Sequana (Seine) between Celts and Belgae, the Rhenus (Rhine) between Gaul and the Germans.</p>
      <p>The CED’s Unit 1 is Teacher’s Choice prose: about 1,650 words of Latin chosen by your teacher (Caesar is one suggested author). Its purpose is the grammar every later unit assumes, and the habits of a reader: read the whole sentence, find the verb, let the endings join the words, then translate. The AP exam asks for exactly this on sight passages, which are half of its multiple-choice questions.</p>`,
    cam: { target: geoAt(3.4, 47.2, 0), az: 0, el: 64, dist: 58 }, lit: 'parts', look: { helv: 0 }, scene: 'gaul',
    fig: "세 부분으로 나뉜 갈리아",
  },
  {
    kicker: '1.1', title: "명사와 격", sub: "어미는 명사가 하는 일을 알려 준다",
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
    kicker: '1.1', title: "일치, 대명사, 관계절", sub: "어느 낱말이 어느 낱말과 짝인가",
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
    fig: "1.1.1의 관계절",
  },
  {
    kicker: '1.2', title: "동사: 시제, 태, 법", sub: "오르게토릭스가 헬베티족을 설득한다",
    body: `
      <p class="lede">A verb’s ending tells person and number; its stem and endings tell <b>tense</b> (when), <b>voice</b> (active or passive) and <b>mood</b> (indicative, subjunctive, imperative).</p>
      ${cs(['1.2.1', '1.2.2'], "헬베티족 가운데 가장 고귀하고 가장 부유한 사람은 단연 오르게토릭스였다. 그는 마르쿠스 메살라와 마르쿠스 피소가 집정관이던 해에 왕이 되고 싶은 욕망에 이끌려 귀족들의 음모를 꾸미고, 온 병력을 거느리고 영토에서 나가자고 국가를 설득했다: 그들은 용맹에서 모두를 능가했으므로 갈리아 전체를 손에 넣기는 아주 쉽다는 것이었다.")}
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
    fig: "간접 명령: ut … exirent",
  },
  {
    kicker: '1.2', title: "헬베티족과 그들의 경계", sub: "묘사 속의 탈격",
    body: `
      <p class="lede">카이사르는 헬베티족에게 고향을 떠날 이유를 준다: 그들의 땅은 자연에 의해 갇혀 있다.</p>
      ${cs(['1.2.3', '1.2.4', '1.2.5'], "그는 헬베티족이 그곳의 지형 때문에 사방이 막혀 있었기에 이것을 더욱 쉽게 설득했다: 한쪽은 매우 넓고 깊은 라인강으로 헬베티족의 땅과 게르만족을 가르고, 다른 쪽은 세콰니족과 헬베티족 사이에 있는 매우 높은 쥐라산이며, 세 번째 쪽은 레만호와 로다누스강으로 우리 속주와 헬베티족을 가른다. 이런 일 때문에 그들은 멀리 돌아다닐 수도 없었고 이웃에게 전쟁을 걸기도 쉽지 않았다. 그래서 전쟁을 몹시 좋아하는 사람들인 그들은 큰 억울함에 시달렸다.")}
      <p>그림은 헬베티족(빨강), 그들의 북쪽과 동쪽의 라인강, 그리고 제네바에서 레만호를 빠져나오는 로다누스강을 밝힌다. 카이사르에 따르면 그들의 영토는 길이 ${H.long}마일, 너비 ${H.wide}마일이었다(${la("milia passuum CCXL … CLXXX")}, 1.2.6): 그들은 인구와 전쟁에서의 영광에 비해 너무 좁다고 생각했다.</p>
      <p>묘사가 어떻게 짜였는지 보자: ${la("una ex parte … altera ex parte … tertia")}, “한쪽은 … 다른 쪽은 … 세 번째는,” ${la('continentur')}, “그들이 둘러싸여 있다”와 함께 쓰인 세 개의 <b>수단의 탈격</b>(${la("flumine Rheno, monte Iura, lacu Lemanno et flumine Rhodano")}). 각 경계에는 그 위치를 알려 주는 관계절(${la("qui … dividit")})이 붙는다. 이렇게 정돈된 글은 요약하기 쉽다: 세 경계와 결론을 말하면 된다.</p>
      <p>그다음은 준비의 수치다: 그들은 ${H.oppida}개 도시와 약 ${H.vici}개 마을을 모두 불태웠다. 고향으로 돌아갈 희망을 없애 어떤 위험에도 더 기꺼이 맞서게 하려는 것이었고, 저마다 집에서 ${H.months}개월 치 빻은 곡식을 가져가라는 명령을 받았다 (1.5.2–3).</p>`,
    cam: { target: geoAt(6.4, 46.9, 0), az: 0, el: 60, dist: 30 }, lit: 'helvetii', look: { helv: 1 }, scene: 'gaul',
    fig: "갇힌 헬베티족",
  },
  {
    kicker: '1.2', title: "분사와 탈격 절대 구문", sub: "장면을 설정하는 구",
    body: `
      <p class="lede">A <b>participle</b> is a verbal adjective: it agrees with a noun like an adjective, and has tense and voice like a verb.</p>
      <ul>
        <li>Present active: ${la("-ns, -ntis")}, “-ing”: ${la('petentibus')}, “(to them) asking.”</li>
        <li>Perfect passive: ${la("-tus, -a, -um")}, “having been -ed”: ${la('divisa')}, ${la('inductus')}, ${la('comparatis')}.</li>
        <li>Future active: ${la('-urus')}, “about to”: ${la("portaturi erant")}, “they were going to carry” (1.5.3).</li>
      </ul>
      <p>When a noun and a participle in the <b>ablative</b> stand apart from the rest of the sentence, they form an <b>ablative absolute</b>, a phrase giving the circumstances:</p>
      ${parse('s4')}
      ${en(`“${M.S.s4.en}.” ${AT} (직역하면: “출발을 위해 모든 것이 준비되고 난 상태에서.”)`)}
      <p>${la("omnibus rebus … comparatis")} (red) is not the subject or object of ${la('dicunt')}; it tells when, or since, or although. Translate it with “when,” “after,” “since” or “with … -ed” as the sense needs. Caesar uses it constantly: ${la("domum reditionis spe sublata")}, “with the hope of returning home removed” (1.5.3); ${la("regno occupato")}, “once the kingship was seized” (1.3.7).</p>
      <p>Two nouns can make one too, with no participle (Latin has no present participle of “to be”): ${la("M. Messala et M. Pisone consulibus")}, “Messala and Piso (being) consuls,” the Roman way to name a year (1.2.1).</p>`,
    cam: onRow('s4', 38), lit: 's4c0', look: {}, scene: 's4',
    fig: "1.6.3의 탈격 절대 구문",
  },
  {
    kicker: '1.3', title: "간접 화법", sub: "말과 생각을 전달하기",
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
    fig: "1.2.2의 간접 화법",
  },
  {
    kicker: '1.3', title: "접속법 절", sub: "목적, 결과, cum, 의문, 조건",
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
    fig: "1.2.4의 결과절",
  },
  {
    kicker: '1.3', title: "동명사, 동형사, 목적분사", sub: "명사와 형용사로 쓰이는 동사",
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
    kicker: '1.4', title: "카이사르의 라인강 다리", sub: "기술적인 산문 읽기: 갈리아 전기 4.17",
    body: `
      <p class="lede">기원전 55년 카이사르는 라인강을 건너기로 결정했고, 배로 건너지는 않았다. 그에 따르면 배로 건너는 것은 충분히 안전하지도 않았고 자신과 로마 국민의 위엄에도 맞지 않았다. 그래서 그의 군대가 다리를 놓았다.</p>
      ${cs(['4.17.3', '4.17.4', '4.17.5'], "그는 다리의 설계를 이렇게 세웠다. 두께가 각각 한 피트 반인 말뚝 두 개를 하나로 묶었는데, 아래쪽을 조금 뾰족하게 깎고 강의 깊이에 맞게 재어 서로 두 피트 간격을 두었다. 기계로 이것들을 강에 내리고 말뚝 박는 공이로 박았는데, 말뚝처럼 똑바로 세우지 않고 앞으로 기울여 강물의 흐름에 따라 기울게 했다. 그리고 그 맞은편에 같은 방식으로 묶은 두 개를 더 세웠는데, 아래쪽에서 마흔 피트 떨어뜨려 강의 힘과 기세를 거슬러 향하게 했다.")}
      <p>그림은 카이사르가 말한 순서대로 다리를 짓는다. 각 <b>말뚝 한 쌍</b>(두께 ${B.beam}피트, 간격 ${B.pairGap}피트)은 물살을 따라 기울고, ${B.between}피트 하류에서 <b>맞서는 한 쌍</b>이 그에 맞서 기운다. 두께 ${B.trabs}피트의 <b>가로보</b>가 각 쌍의 틈에 얹히고, 두 개의 <b>버팀대</b>(${la('fibulae')}, 빨강)가 양 끝을 고정한다. 그다음에 상판, 하류 쪽으로 비스듬한 <b>버팀 말뚝</b>, 상류 쪽의 <b>방호 말뚝</b>이 놓인다.</p>
      ${cs(['4.17.7'], "이것들이 서로 떨어져 있으면서 반대 방향으로 묶이자, 구조물의 힘이 아주 컸고 그 구성이 그러했으므로, 물이 부딪히는 힘이 클수록 부분들은 더 단단히 서로 묶였다.")}
      <p>카이사르가 보여 주고 싶은 점이 바로 이것이다: 강 자체가 이음매를 조인다(물살이 높아지는 것을 보자). 이 문장은 비교를 담은 <b>결과절</b>(${la("tanta … ut")})로, ${la("quo maior … hoc artius")}: “얼마나 더 클수록 … 그만큼 더 단단히.”</p>
      <p>기술적인 산문은 그림을 한 조각씩 그려 보라고 요구한다: 부분을 열거하고, 그다음 수치를 말한다(${la('sesquipedalia')}: 1½피트; ${la("pedum quadragenum")}: 마흔 피트, 배분수). 그림 속 가교의 개수와 간격은 임의로 그린 것이며 원문에 없다. 다리 전체는 목재를 모으기 시작한 때부터 ${B.days}일 만에 완성되었다(${la(M.BRIDGE_418)}, 4.18.1).</p>`,
    cam: { target: [ST.bridge, -1.2, 0], az: -36, el: 22, dist: 64 }, lit: 'fibulae', look: {}, scene: 'bridge',
    fig: "라인강 다리, 4.17",
  },
  {
    kicker: '1.4', title: "드루이드와 초견 읽기", sub: "갈리아 전기 6.13–14: 요약과 근거",
    body: `
      <p class="lede">In Book 6 Caesar pauses the war to describe the Gauls. Only two classes, he says, count for anything: the Druids and the knights. The common people are treated almost as slaves.</p>
      ${cs(['6.13.4', '6.13.5'], "전자는 신에 관한 일에 참여하고, 공적·사적 제사를 돌보며, 종교 문제를 해석한다. 가르침을 받으려고 많은 젊은이가 그들에게 몰려들며, 그들 사이에서 그들은 큰 존경을 받는다. 그들은 공적이든 사적이든 거의 모든 분쟁을 판결하기 때문이다.")}
      ${cs(['6.13.10'], "해마다 정해진 때에 그들은 카르누테스족의 영토에 있는 성스러운 곳에 모여 앉는데, 그곳은 갈리아 전체의 중심으로 여겨진다. 분쟁이 있는 사람은 모두 사방에서 이곳으로 모여 그들의 법령과 판결에 따른다.")}
      ${cs(['6.14.3'], "그곳에서 그들은 아주 많은 시구를 외운다고 한다. 그래서 어떤 이들은 20년 동안 수련을 받는다.")}
      <p>The figure shows the order Caesar describes: Druids (red) and knights (blue) above, the common people below; and the assembly gathering round the chief Druid (${la("his … omnibus druidibus praeest unus")}, 6.13.8).</p>
      <p><b>Reading at sight</b>, as the exam asks for half its multiple-choice questions:</p>
      <ol>
        <li>Read the English introduction and the whole passage first, for the gist.</li>
        <li>Sentence by sentence: find the main verb, its subject and object; bracket the clauses (${la("ut, cum, qui, si")}); match adjectives by their endings.</li>
        <li>Use what you know: here, Roman ideas of priests and judges, and Caesar’s habit of explaining Gallic customs to Roman readers.</li>
      </ol>
      <p><b>Summarizing</b> means the main idea and the sequence, in your own words: “The Druids are priests and judges, trained for years by memorizing verses, and meet once a year in the Carnutes’ land to settle disputes.” <b>Citing evidence</b> (Reading 1.4) means quoting the Latin that supports a claim and explaining it: the claim “Caesar presents the Druids as powerful” is supported by ${la("magnoque hi sunt apud eos honore")} and ${la("eorumque decretis iudiciisque parent")}, where everyone obeys their decisions.</p>`,
    cam: { target: [ST.druids - 1.5, 1.2, 0], az: 0, el: 24, dist: 70 }, lit: 'assembly', look: {}, scene: 'druids',
    fig: "드루이드와 집회",
  },
];

const words = key => M.S[key].words.length;
export const PLATES = {
  parts: { text: "카이사르가 나눈 갈리아의 세 부분: 북쪽의 벨가이족, 남서쪽의 아퀴타니족, 그 사이의 켈타이족(갈리아인). 그가 말한 강을 따라 그렸으며 측량한 것은 아니다.", facts: s => [['lit', M.PARTS[M.gaulU(M.U(s, 'gaul')).k].name]] },
  province: { text: "속주: 갈리아 나르보넨시스, 기원전 120년대부터 로마 땅. 카이사르는 이를 “provincia nostra”라고 부른다.", facts: () => [] },
  helvetii: { text: "라인강, 쥐라산, 로다누스강이 흐르는 레만호에 둘러싸인 헬베티족 (1.2.3).", facts: () => [['territory', `${H.long} × ${H.wide} 로마 마일`], ["불탄 도시", `${H.oppida}개; 마을 약 ${H.vici}개`]] },
  rivers: { text: "카이사르가 경계로 든 강, 발원지에서 하구까지.", facts: () => M.RIVERS.map(r => [r.name.split(' ')[0], r.name.split('(')[1].replace(')', '')]) },
  places: { text: "로다누스강의 다리를 끊은 제네바(1.7.2); 드루이드가 모이는 카르누테스족의 땅(6.13.10); 아마 코블렌츠 근처의 라인강 다리.", facts: () => [] },
  ...Object.fromEntries(['s1', 's2', 's3', 's4', 's5', 's6', 's7'].flatMap(k => [
    [k, { text: `카이사르 ${M.S[k].ref}, 그의 순서대로 낱말 하나씩. 타일 위에 마우스를 올리면 문법이 보인다.`, facts: () => [['words', String(words(k))], ['translation', M.S[k].en]] }],
    [`${k}agree`, { text: "아치는 성, 수, 격이 일치하는 낱말, 또는 동사와 그 동사가 지배하는 격을 잇는다.", facts: () => M.S[k].arches.map(([i, j]) => [M.S[k].words[i].w, M.S[k].words[j].w]) }],
    ...M.S[k].clauses.map(([i0, i1, , lab], c) => [`${k}c${c}`, { text: `${lab[0].toUpperCase()}${lab.slice(1)}.`, facts: () => [["라틴어", M.S[k].words.slice(i0, i1 + 1).map(w => w.w).join(' ')]] }]),
  ])),
  river: { text: "라인강: 넓고 빠르고 깊다(4.17.2). 물은 깊이 18피트로 그렸으며, 카이사르는 깊이를 밝히지 않는다.", facts: () => [["그린 깊이", `${B.depth} ft`]] },
  current: { text: "물살. 말뚝은 물이 세게 밀수록 이음매가 더 단단히 조여지도록 기울어 있다(4.17.7).", facts: () => [] },
  posts: { text: "두께가 한 피트 반인 말뚝 쌍, 두 피트 간격, 아래쪽을 뾰족하게 깎아 물살에 맞춰 기울여 박았다.", facts: () => [['thick', `${B.beam} ft`], ['apart', `${B.pairGap} ft`]] },
  opposed: { text: "마흔 피트 하류에서 물살에 맞서 기운 맞서는 한 쌍.", facts: () => [['distance', `${B.between} ft`]] },
  trabs: { text: "두께가 두 피트인 가로보를 각 쌍 위쪽의 두 피트 틈에 끼운다.", facts: () => [['thick', `${B.trabs} ft`]] },
  fibulae: { text: "가로보 양 끝의 버팀대 둘: 말뚝을 벌려 놓고 보를 단단히 고정한다.", facts: () => [["가로보마다", '4']] },
  deck: { text: "상판: 길이 방향으로 놓은 목재, 그 위에 장대와 엮은 가지(4.17.8).", facts: () => [] },
  buttress: { text: "하류 쪽에 비스듬히 박아 구조물에 이어 붙인 말뚝으로, 강의 힘을 파성퇴처럼 받아낸다(4.17.9).", facts: () => [] },
  fenders: { text: "상류 쪽 조금 떨어진 방호 말뚝: 다리를 부수려고 떠내려 보낸 통나무나 배를 막는다(4.17.10).", facts: () => [] },
  classes: { text: "“어느 정도 중요하고 존경받는” 두 계층: 드루이드와 기사(6.13.1-3).", facts: () => [] },
  druids: { text: "드루이드: 사제, 교사, 재판관으로, 전쟁과 세금이 면제된다(6.13.4-6.14.1).", facts: () => [['training', `최대 ${M.DRUIDS.years}년`]] },
  knights: { text: "기사: 무사 귀족(6.15).", facts: () => [] },
  plebs: { text: "“plebes paene servorum habetur loco”: 평민은 거의 노예처럼 여겨진다.", facts: () => [] },
  chief: { text: "한 명의 드루이드가 모두를 주관하며 최고 권위를 가진다(6.13.8).", facts: () => [] },
  assembly: { text: "해마다 한 번, “갈리아 전체의 중심으로 여겨지는” 카르누테스족의 영토에서 드루이드가 재판한다(6.13.10).", facts: () => [['gathering', `${M.CROWD} drawn`]] },
};
