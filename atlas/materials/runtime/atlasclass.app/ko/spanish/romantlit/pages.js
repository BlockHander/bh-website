// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every number comes from model.js. Every passage is public domain, copied from the archive named in the comment
// beside it (model.js for the poems); "Las medias rojas" from Por esos mundos (1914) as reprinted in the Antología abierta
// de literatura hispana (LibreTexts): https://human.libretexts.org/Bookshelves/Languages/Spanish/Spanish_Literature_Bookshelf/
// Antologia_Abierta_de_Literatura_Hispana_(Ward)/13%3A_EMILIA_PARDO_BAZAN_(1851-1921_Espana)/13.2%3A_Las_medias_rojas
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ko/js/speech.js';

const prose = (paras, src) => `<blockquote lang="es" style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p>${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" lang="es" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
const essay = t => `<p lang="es" style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const stanzas = (ls, n) => ls.flatMap((l, i) => i && i % n === 0 ? ['', l] : [l]);
const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));
const [ROM, REAL, NAT] = M.PERIODS;

export const PAGES = [
  {
    kicker: "4장", title: "La literatura romántica, realista y naturalista", sub: "폭풍, 제비, 그리고 붉은 스타킹",
    body: `
      <p class="lede">The nineteenth century in Spanish literature runs from the Romantic cry of a poet facing a hurricane to the cool, almost clinical look of a novelist at a peasant kitchen. This unit of the course has three required works, one for each stage.</p>
      <p><b>Romanticismo</b> (Romanticism, roughly ${ROM.a}–${ROM.b}, a little earlier in the Americas than in Spain) puts the poet’s own feeling at the centre: the self, freedom, wild nature, the sublime. ${W.heredia.who} (born ${W.heredia.born}, died ${W.heredia.died}) dated ${W.heredia.what} September ${W.heredia.year}; he is often called the first Romantic poet of the Americas.</p>
      <p>${W.becquer.who} (born ${W.becquer.born}, died ${W.becquer.died}) writes later, as Romanticism fades: his <i>Rimas</i> were first printed in ${W.becquer.year}, the year after his death. They are short, intimate and musical, and they look ahead to modern poetry. Critics often call him <i>posromántico</i> (post-Romantic).</p>
      <p><b>Realismo</b> (Realism, roughly ${REAL.a}–${REAL.b}) and <b>Naturalismo</b> (Naturalism, roughly ${NAT.a}–${NAT.b}) turn from the self to society: ordinary people, observed in detail, and, in Naturalism, shaped by heredity and environment. ${W.pardo.who} (born ${W.pardo.born}, died ${W.pardo.died}) brought the debate on Naturalism to Spain with <i>La cuestión palpitante</i> (${M.CUESTION}); ${W.pardo.what} appeared in ${W.pardo.year}.</p>
      <p>The dates of movements are approximate and they overlap: a writer can be Romantic in one poem and realist in another. On the exam you are asked to <i>relacionar el texto con su período o movimiento</i>, so learn the features of each, not just the years.</p>`,
    cam: { target: [ST.map, 0, 0.6], az: 0, el: 50, dist: 78 }, lit: 'works', look: {}, scene: 'map',
    fig: "스페인 문학의 한 세기",
  },
  {
    kicker: "2.C", title: "낭만주의와 숭고", sub: "자아, 자유, 그리고 영혼을 비추는 자연",
    body: `
      <p class="lede">낭만주의 문학은 격하게 느끼며 “yo”라고 말하는 사람에서 시작합니다. 자연은 더 이상 고요하고 정돈된 배경이 아닙니다. 야생적이고 광대하며 의미로 가득하고, 화자의 감정에 메아리칩니다.</p>
      <p>낭만주의 텍스트에서 알아볼 특징:</p>
      <ul>
        <li><b>El yo</b>: 감정이 주제인 1인칭 시적 목소리(<i>voz poética</i>).</li>
        <li><b>La naturaleza</b>: 폭풍, 바다, 폐허, 밤. 자연은 흔히 의인화(<i>prosopopeya</i>)되어 화자의 내면 상태를 비춥니다.</li>
        <li><b>Lo sublime</b>(숭고): 공포가 섞인 아름다움, 보는 이를 압도하는 동시에 들어 올리는 거대한 힘.</li>
        <li><b>La libertad</b>: 규칙, 사회, 형식으로부터의 자유. 반항아, 무법자, 망명자.</li>
        <li><b>Exclamaciones</b>와 수사 의문문: 감정이 구문을 뚫고 터져 나옵니다.</li>
      </ul>
      <p>그림은 에레디아의 시에 나타난 이 양상을 보여 줍니다. 파란 인물은 시적 목소리입니다. 폭풍이 와서 해를 어둡게 하고 땅을 삼키지만 화자는 숨지 않고 그것을 향해 올라갑니다. 같은 생각은 이 과목이 이 시와 짝짓는 그림, 카스파르 다비트 프리드리히의 <i>El caminante sobre el mar de nubes</i>(1818년경)에도 있습니다. 홀로 선 사람이 안개의 바다 위 봉우리에 서 있습니다.</p>
      <p>시험에서는 낭만주의 텍스트가 이후의 텍스트와 나란히 놓이는 경우가 많습니다. 물어보세요. 화자의 감정이 주제인가(낭만주의), 아니면 세계를 바깥에서 관찰하는가(사실주의)?</p>
`,
    cam: { target: [ST.storm, 3.6, 0], az: -6, el: 10, dist: 52 }, lit: 'poeta', look: {}, scene: 'storm',
    fig: "폭풍 앞의 자아",
  },
  {
    kicker: "1.C", title: "Heredia, “En una tempestad”", sub: "돈호법, 의인화, 그리고 올라가는 목소리",
    body: `
      <p class="lede">시는 열대 허리케인을 첫 숨결부터 맹위까지 따라가고, 화자의 감정도 경외에서 황홀로, 예배의 눈물로 함께 커집니다.</p>
      ${poem(M.TEMPESTAD_1, "호세 마리아 에레디아, “En una tempestad”(1822), 첫 연")}
      <p>시는 <b><i>apóstrofe</i></b>(돈호법)로 시작합니다. 화자는 허리케인에게 “Huracán, huracán”이라고, 들을 수 있는 사람에게 하듯 곧장 말합니다. 시 전체에서 <b><i>prosopopeya</i></b>(의인화)가 폭풍을 하나의 존재로 바꿉니다. “manto aterrador y majestoso”를 두르고 팔이 “de monte a monte” 뻗는 “Gigante de los aires”입니다. 해도 떨며 “vela en triste vapor su faz gloriosa”.</p>
      <p>폭풍은 하느님의 전차이기도 합니다. “En las nubes retumba despeñado / El carro del Señor”. “llama la tempestad con sus bramidos”하는 황소와 “tiemblan y se esconden”하는 새들은 폭풍에 대한 두 가지 대답, 곧 반항과 두려움을 보여 줍니다. 화자는 둘 다 택하지 않습니다. 마지막 연에서 그는 “mundo vil y miserable”을 잊고 들어 올려집니다.</p>
      ${poem(M.TEMPESTAD_8, "호세 마리아 에레디아, “En una tempestad”(1822), 마지막 연")}
      <p>형식이 내용과 어울립니다. 시는 <i>silva</i>로, 일곱 음절과 열한 음절(<i>heptasílabos</i>와 <i>endecasílabos</i>)의 행이 자유롭게 섞여 길이가 다른 시행 단락을 이루며, 이 과목은 이를 <i>poema no estrófico</i>라고 부릅니다. 행은 돌풍처럼 길어지고 끊어집니다. <b><i>Exclamaciones</i></b>와 질문(“¿Al toro no miráis?”, “¿No le veis?”)이 독자를 장면 속으로 끌어들입니다.</p>
      <p>이 과목은 이 시를 <i>la naturaleza y el ambiente</i>, <i>el individuo en su entorno</i>, <i>el tiempo y el espacio</i>라는 주제 아래 둡니다. 2025년 시험의 텍스트 비교 에세이는 이 시의 한 대목을 내성이라는 주제로 루벤 다리오의 “Lo fatal”과 나란히 놓았습니다.</p>
      ${essay("Heredia convierte el huracán en un “Gigante de los aires” para que el yo poético, al enfrentarse a él, descubra en la naturaleza desatada la presencia de Dios y su propia grandeza.")}
`,
    cam: { target: [ST.storm + 1, 4.2, 0], az: 8, el: 8, dist: 42 }, lit: 'huracan', look: {}, scene: 'storm',
    fig: "허리케인과 시인",
  },
  {
    kicker: "1.C", title: "Bécquer, Rima LIII", sub: "병렬, 수미상관 반복, 그리고 pie quebrado",
    body: `
      <p class="lede">연인이 자신을 떠난 여인에게 말합니다. 다른 모든 것은 돌아올 거라고 그는 말합니다. 제비도, 인동덩굴도, 사랑의 말마저도. 그러나 둘이 나눈 것은 돌아오지 않습니다.</p>
      ${poem(stanzas(M.RIMA, 4), "구스타보 아돌포 베케르, Rima LIII, <i>Rimas</i>(1871)")}
      ${listen([['A', M.RIMA.join('\n')]], { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p>구조는 그림이 이어 주듯 세 쌍으로 이루어진 <b><i>paralelismo</i></b>(병렬법)입니다. 1, 3, 5연은 같은 낱말 “Volverán”으로 시작하며(<b><i>anáfora</i></b>, 수미상관 반복) 자연과 사랑이 돌아온다고 약속합니다. 2, 4, 6연은 “Pero aquellas…”로 시작해 “¡no volverán!”으로 맺습니다. “aprendieron nuestros nombres”한 바로 그 제비들, “como lágrimas del día”인 이슬. 마지막 쌍은 자연에서 사람으로 넘어갑니다. 누군가 그녀를 다시 사랑할 수는 있지만 “¡Así no te querrán!”</p>
      <p>운율은 <b><i>pie quebrado</i></b>(“부러진 발”)입니다. 긴 행 셋 다음에 짧은 행 하나. 각 연의 첫 세 행은 <i>endecasílabo</i>(${M.METER.long}음절)이고, 넷째 행은 <i>heptasílabo</i>(${M.METER.short})입니다. “Jugando llamarán”을 세어 보세요. ${M.SHORT_SYL.join('-')}은(는) 적힌 음절로 ${M.SHORT_SYL.length}이고, 강세 음절로 끝나는 행(<i>aguda</i>, “llamarán”)은 하나를 더 쳐서 ${M.METER.short}입니다. 짧은 행은 한숨처럼 떨어집니다. 짝수 행은 á의 <i>asonancia</i>를 공유하며(colgar, llamarán; contemplar, volverán), 모두 끝에 강세가 있습니다.</p>
      <p>베케르는 또한 <b><i>hipérbaton</i></b>(도치: “De tu jardín las tapias a escalar”), <b><i>encabalgamiento</i></b>(행걸침: “que el vuelo refrenaban / Tu hermosura y mi dicha a contemplar”), 그리고 “Esas… ¡no volverán!”의 극적인 쉼표를 씁니다.</p>
      ${essay("El paralelismo de la Rima LIII enfrenta lo que vuelve, la naturaleza cíclica, con lo que no vuelve, el amor vivido, y así convierte la primavera en una prueba de la pérdida.")}
`,
    cam: { target: [ST.rima, 3.4, 0], az: 0, el: 6, dist: 62 }, lit: 'pairs', look: {}, scene: 'rima',
    fig: "돌아오는 것과 돌아오지 않을 것",
  },
  {
    kicker: "2.E", title: "사실주의와 자연주의", sub: "관찰된 세계, 그리고 삶을 빚는 힘",
    body: `
      <p class="lede">After mid-century, prose takes over. The realist novelist describes ordinary life in a specific place with exact detail, as if holding up a mirror. The naturalist goes further and treats the character almost as a case study.</p>
      <ul>
        <li><b>Realismo</b>: everyday settings, middle-class and working people, careful description (<i>descripción</i>), believable dialogue, an <i>narrador omnisciente</i> (omniscient narrator) who knows and judges.</li>
        <li><b>Naturalismo</b>: influenced by Émile Zola, it shows people shaped, even trapped, by <i>la herencia</i> (heredity) and <i>el medio</i> (environment): poverty, hard labour, violence, illness. Its descriptions dwell on the harsh and the ugly.</li>
        <li><b>Regionalismo</b>: many Spanish realists set their stories in one region and let its speech in (<i>regionalismos</i>). Pardo Bazán writes about her own Galicia.</li>
      </ul>
      <p>The figure shows the naturalist’s picture of a person: a red figure in a village, pressed on by blue forces, ${M.FORCES.map(f => f.es).join(', ')}. The character still chooses, but within narrow walls.</p>
      <p>Pardo Bazán, a devout Catholic, did not accept Zola’s full determinism; in <i>La cuestión palpitante</i> (${M.CUESTION}) she defended the method of observation while keeping free will. Her stories still show how much the setting decides.</p>
      <p>For the exam (relating a text to its historical and social context): when a passage dwells on poverty, work, money and brutal detail, and its narrator watches from above, think <i>realismo</i> or <i>naturalismo</i>.</p>`,
    cam: { target: [ST.medio, 1.4, 0], az: -10, el: 30, dist: 32 }, lit: 'fuerzas', look: {}, scene: 'medio',
    fig: "힘들 속에 놓인 한 사람의 삶",
  },
  {
    kicker: "1.B", title: "Pardo Bazán, “Las medias rojas”", sub: "상징, 한 대의 타격, 그리고 닫힌 문",
    body: `
      <p class="lede">갈리시아의 젊은 농부 일다라는 아메리카로 이민 갈 계획입니다. 아버지 tío Clodio는 그녀가 붉은 스타킹을 신은 것을 알아보고 그 돈이 어디서 났는지 짐작합니다.</p>
      ${prose(["Sin duda la leña estaba húmeda de tanto llover la semana entera, y ardía mal, soltando una humareda acre; pero el labriego no reparaba: al humo ¡bah!, estaba él bien hecho desde niño. Como Ildara se inclinase para soplar y activar la llama, observó el viejo cosa más insólita: algo de color vivo, que emergía de las remendadas y encharcadas sayas de la moza… Una pierna robusta, aprisionada en una media roja, de algodón…"],
        "에밀리아 파르도 바산, “Las medias rojas”(1914)")}
      <p>스타킹은 이야기의 <b>상징</b>입니다. 진흙과 연기 속의 빨간색은 허영, 젊음, 도시, 아메리카, 곧 일다라가 원하는 더 넓은 삶을 나타냅니다. 스타킹은 이민 알선인(<i>el gancho</i>)이 선금으로 준 5페소 “de señal”로 샀습니다. “aprisionada”라는 낱말에 주목하세요. 스타킹마저 그녀의 다리를 가둡니다.</p>
      <p>아버지는 “antes que verla marchar, dejándole a él solo”, 곧 딸이 떠나 자기를 홀로 두느니 차라리 죽는 걸 보겠다는 사람의 분노로 그녀를 때립니다. 한 대의 타격에 그녀의 망막이 떨어져 나갑니다. 결말은 차갑고 정확합니다. “Y nunca más el barco la recibió en sus concavidades”, 왜냐하면 “Los que allá vayan, han de ir sanos, válidos, y las mujeres, con sus ojos alumbrando y su dentadura completa…”</p>
      <p>여기서 작동하는 CED의 용어:</p>
      <ul>
        <li><b><i>Narrador omnisciente</i></b>: 화자는 두 사람의 마음에 모두 들어갑니다. “donde el oro rueda por las calles”인 땅에 대한 일다라의 꿈과 홀로 남겨질까 두려워하는 아버지의 마음. 그리고 폭력을 논평 없이 전합니다.</li>
        <li><b><i>Diálogo</i></b>와 <b><i>regionalismos</i></b>: “¿Qué novidá es ésa?”, “la hirmán del abade”, “no se las debo a ninguén”, 스페인어 말 속의 갈리시아어 낱말.</li>
        <li><b><i>Ambiente</i></b>와 <b><i>atmósfera</i></b>: 젖은 나무, 매캐한 연기, 검은 솥. 불꽃 “lamedora de la negra panza del pote”의 <b><i>prosopopeya</i></b>.</li>
        <li><b><i>Sinestesia</i></b>: 타격을 받은 뒤 그녀는 “miles de puntos brillantes … sobre un negro terciopeloso”를 봅니다. 빛과 촉각이 섞입니다.</li>
      </ul>
      <p>이 과목에서의 주제는 <i>la construcción del género</i>(아버지의 노동력으로서의 딸, 유일한 자본으로서의 여성의 몸)와 <i>las divisiones socioeconómicas</i>입니다.</p>
      ${essay("En “Las medias rojas”, las medias simbolizan el deseo de Ildara de escapar; el golpe del padre convierte ese símbolo de libertad en la causa de su encierro definitivo.")}
`,
    cam: { target: [ST.medias - 1, 1.4, 0], az: 4, el: 14, dist: 38 }, lit: 'ildara', look: {}, scene: 'medias',
    fig: "붉은 스타킹",
  },
  {
    kicker: "2.E", title: "갈리시아와 아메리카행 배", sub: "이야기 뒤의 맥락",
    body: `
      <p class="lede">Ildara’s dream was a common one. From the late nineteenth century into the twentieth, hundreds of thousands of Galicians emigrated to the Americas, above all to Cuba and Argentina, through the ports of Vigo and A Coruña.</p>
      <p>Galicia was a land of small rented plots, large families and little industry. Young people left, and the men and women who stayed behind worked the land alone. Agents (<i>ganchos</i>) recruited emigrants and advanced the fare against future wages. In Buenos Aires and Havana, “gallego” came to be used for any Spaniard.</p>
      <p>This is the social context the story assumes. Tío Clodio is a widower “casi imposibilitado de cultivar la tierra que llevaba en arriendo”; his daughter is his labour and his company. Her plan is not a whim but the path “tanto de su parroquia y de las parroquias circunvecinas” had taken. The narrator calls the father’s love for his land “un cariño maquinal, absurdo”: the land holds him as he holds her.</p>
      <p>The figure follows the ships out of Galicia (blue) toward Havana and Buenos Aires. One red figure stays. The emigrants had to be “sanos, válidos”; the father’s blow has made sure his daughter is not.</p>
      <p>On the exam, a question on context asks how a text “refleja” a historical or social reality. Here: rural poverty, emigration, and a patriarchal family in which a daughter cannot leave without her father’s consent until she comes of age (“Cumplida la mayor edad, libre de la autoridad paterna”).</p>`,
    cam: { target: [ST.barco, 0, 1.6], az: 0, el: 55, dist: 74 }, lit: 'rutas', look: {}, scene: 'barco',
    fig: "갈리시아를 떠나",
  },
  {
    kicker: "3.A", title: "텍스트 비교 글쓰기", sub: "필수 텍스트 하나, 새 텍스트 하나, 각각의 주제와 장치",
    body: `
      <p class="lede">시험의 4번은 텍스트 비교 에세이입니다. ${M.EXAM.q4Min}분, ${M.EXAM.q4Points}점(내용과 언어 각각 1–5점), 스페인어로 씁니다. 한 텍스트는 필수 목록에 있고, 다른 하나는 처음 보는 것입니다.</p>
      <p>문제가 다음과 같다고 해 봅시다: <i lang="es">Compara cómo se desarrolla el tema de la relación entre el individuo y la naturaleza en el fragmento de “En una tempestad” de José María Heredia y en el fragmento de “Canción del pirata” de José de Espronceda.</i></p>
      ${poem(M.PIRATA, "호세 데 에스프론세다, “Canción del pirata”(1835), 후렴")}
      <p>그림이 쌓아 가는 대로 세 단계로 계획하세요:</p>
      <ol>
        <li><b>텍스트 1의 장치</b>(빨간색): <i>apóstrofe</i> “¡Sublime tempestad!”는 폭풍을 화자가 말을 걸고 함께하는 존재로 만들며, 그는 “al trono del Señor”로 올라갑니다.</li>
        <li><b>텍스트 2의 장치</b>(파란색): <i>anáfora</i> “Que es mi … / Que es mi …”와 해적의 소유물 목록(<i>enumeración</i>): 배, 자유, 힘, 바람, 바다. 그가 가진 것은 자연과 자유뿐입니다.</li>
        <li><b>비교</b>: 둘 다 낭만주의적입니다. 자아는 사회에 맞서 야생의 자연에서 참된 고향을 찾습니다(에레디아의 “mundo vil”, 에스프론세다에게는 “la fuerza y el viento”밖에 없는 법). 차이는 이렇습니다. 에레디아의 자유는 종교적 황홀이고, 에스프론세다의 자유는 모든 법에 대한 반항입니다.</li>
      </ol>
      <p>내용 최고점(5점)을 받는 방법: 두 텍스트의 관련 예를 들어 명시적으로 비교하고, 각각에서 적어도 하나의 장치를 분석하며, 논지를 중심으로 구성합니다. 두 시를 비교하지 않고 차례로 설명하기만 하면 3점에 머뭅니다.</p>
      ${essay("Tanto Heredia como Espronceda presentan a un yo romántico que se libera en la naturaleza salvaje, pero mientras el apóstrofe de Heredia lo eleva hacia Dios, la anáfora de Espronceda lo afirma como rebelde sin más ley que el viento.")}
`,
    cam: { target: [ST.compare, 2.4, 0], az: 0, el: 6, dist: 58 }, lit: 'tema', look: {}, scene: 'compare',
    fig: "두 텍스트, 하나의 주제",
  },
];

export const PLATES = {
  places: { text: "세 작가가 살며 글을 쓴 곳: 카리브해와 멕시코, 안달루시아와 마드리드, 갈리시아.", facts: () => M.WORKS.map(w => [w.who, w.place]) },
  periods: { text: "대략적인 연대를 가진 세 사조. 서로 겹치며, 한 작가가 둘 이상에 속할 수 있습니다.", facts: () => M.PERIODS.map(p => [p.name, `약 ${p.a}–${p.b}세`]) },
  works: { text: "이 단원의 필수 작품 세 편, 첫 출간 연도순.", facts: () => M.WORKS.map(w => [w.what, `${w.year}`]) },
  land: { text: "땅, 언덕, 폭풍에 울부짖는 황소와 폭풍을 피해 숨는 새들.", facts: () => [["황소", 'defiance'], ["새들", 'fear']] },
  sky: { text: "베일에 싸인 해: “Luz fúnebre y sombría, / Que no es noche ni día”.", facts: s => [['light', `${Math.round(100 * (1 - 0.8 * M.stormU(M.U(s, 'storm')).dark))}%`]] },
  huracan: { text: "부름을 받고 의인화된 허리케인: 망토와 팔을 가진 거인, 구름 속 하느님의 전차.", facts: () => [['devices', "apóstrofe, prosopopeya"], ['form', `${M.STORM_LINES}행의 silva`]] },
  poeta: { text: "시적 목소리: 두렵지 않고 고양되어 “al trono del Señor”로 들어 올려지며, 예배하며 웁니다.", facts: s => [['now', M.stormU(M.U(s, 'storm')).rise > 0.5 ? 'rising' : 'watching']] },
  rima: { text: "여섯 개의 4행 연으로 나타낸 Rima LIII: 각 “Volverán” 연에 “Pero aquellas” 연이 응답합니다.", facts: () => [['stanzas', `${M.RIMA_SIZES.length}`], ['lines', `${M.RIMA.length}`]] },
  pairs: { text: "병렬: 돌아오는 것(파란색)과 돌아오지 않을 것(빨간색), 세 번.", facts: () => [['1', 'swallows'], ['2', 'honeysuckle'], ['3', "사랑의 말"]] },
  meter: { text: "각 연: 세 개의 endecasílabo와 하나의 heptasílabo, pie quebrado. aguda로 끝나면 한 음절을 더 칩니다.", facts: () => [["긴 행", `${M.METER.long}`], ["짧은 행", `${M.SHORT_SYL.length} + 1 = ${M.METER.short}`], ['rhyme', "á의 asonante, 짝수 행"]] },
  golondrinas: { text: "제비는 봄마다 돌아오지만, 연인의 이름을 알던 “aquellas”는 돌아오지 않습니다.", facts: () => [['return', `${M.SWALLOWS}`], ['gone', `${M.GONE}`]] },
  aldea: { text: "있는 그대로 관찰된 환경: 사실주의자의 소재.", facts: () => [['method', "관찰, 세부"]] },
  persona: { text: "자신을 짓누르는 것에 의해 빚어진 자연주의자의 인물.", facts: () => [['free?', "좁은 한계 안에서"]] },
  fuerzas: { text: "자연주의의 힘들.", facts: () => M.FORCES.map(f => [f.es, f.name]) },
  cocina: { text: "부엌: 젖은 나무, 매캐한 연기, 검은 솥. 배경이 가난을 말해 줍니다.", facts: () => [['atmósfera', "연기, 습기, 어둠"]] },
  ildara: { text: "일다라: 젊고 예쁘며 배를 위해 자신을 아낍니다. 붉은 스타킹이 그녀를 드러냅니다.", facts: s => [["스타킹", `${M.PESOS}페소 “de señal”로`], ['now', M.mediasU(M.U(s, 'medias')).hurt > 0.5 ? "한쪽 눈이 멀다" : "떠날 계획"]] },
  clodio: { text: "tío Clodio: 임차한 땅을 일구는 홀아비로, 홀로 남느니 딸을 불구로 만들겠다는 사람.", facts: () => [["그가 말한다", "“¡Cluecas andan las gallinas que no ponen!”"]] },
  barco: { text: "아메리카행 배: 건강한 사람만 태웁니다.", facts: () => [['condition', "“sanos, válidos”"]] },
  galicia: { text: "스페인 북서쪽 모서리 갈리시아: 작은 임차 농장과 아메리카로 향하는 바다.", facts: () => M.PORTS.map(q => ['port', q.name]) },
  rutas: { text: "쿠바와 아르헨티나로 가는 이민선의 항로.", facts: () => M.DEST.map(d => ['to', d.name]) },
  emigrantes: { text: "이민자들(수가 아니라 그림): 갈리시아의 교구를 떠나는 젊은이들.", facts: () => [['who', "건강한 사람들"]] },
  quedada: { text: "일다라는 남는다: 떠난 한 세대 전체와 대비되는 이야기의 결말.", facts: () => [['why', "떨어져 나간 망막"]] },
  heredia: { text: "텍스트 1, 필수: “En una tempestad”의 마지막 연. 빨간색: 돈호법과 화자의 상승.", facts: () => [['device', 'apóstrofe'], ["자유란", "하느님과의 합일"]] },
  espronceda: { text: "텍스트 2, 목록에 없음: “Canción del pirata”의 후렴. 파란색: 수미상관 반복.", facts: () => [['device', "anáfora, enumeración"], ["자유란", 'rebellion']] },
  tema: { text: "두 텍스트가 공유하는 주제, 각각의 장치로 쌓은 것: 이 비교가 곧 에세이입니다.", facts: () => [['score', `내용 1–5 + 언어 1–5 = ${M.EXAM.q4Points}`]] },
};
