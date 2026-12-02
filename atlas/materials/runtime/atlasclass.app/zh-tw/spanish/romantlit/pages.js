// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every number comes from model.js. Every passage is public domain, copied from the archive named in the comment
// beside it (model.js for the poems); "Las medias rojas" from Por esos mundos (1914) as reprinted in the Antología abierta
// de literatura hispana (LibreTexts): https://human.libretexts.org/Bookshelves/Languages/Spanish/Spanish_Literature_Bookshelf/
// Antologia_Abierta_de_Literatura_Hispana_(Ward)/13%3A_EMILIA_PARDO_BAZAN_(1851-1921_Espana)/13.2%3A_Las_medias_rojas
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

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
    kicker: "第 4 章", title: "La literatura romántica, realista y naturalista", sub: "風暴、燕子與紅襪子",
    body: `
      <p class="lede">The nineteenth century in Spanish literature runs from the Romantic cry of a poet facing a hurricane to the cool, almost clinical look of a novelist at a peasant kitchen. This unit of the course has three required works, one for each stage.</p>
      <p><b>Romanticismo</b> (Romanticism, roughly ${ROM.a}–${ROM.b}, a little earlier in the Americas than in Spain) puts the poet’s own feeling at the centre: the self, freedom, wild nature, the sublime. ${W.heredia.who} (born ${W.heredia.born}, died ${W.heredia.died}) dated ${W.heredia.what} September ${W.heredia.year}; he is often called the first Romantic poet of the Americas.</p>
      <p>${W.becquer.who} (born ${W.becquer.born}, died ${W.becquer.died}) writes later, as Romanticism fades: his <i>Rimas</i> were first printed in ${W.becquer.year}, the year after his death. They are short, intimate and musical, and they look ahead to modern poetry. Critics often call him <i>posromántico</i> (post-Romantic).</p>
      <p><b>Realismo</b> (Realism, roughly ${REAL.a}–${REAL.b}) and <b>Naturalismo</b> (Naturalism, roughly ${NAT.a}–${NAT.b}) turn from the self to society: ordinary people, observed in detail, and, in Naturalism, shaped by heredity and environment. ${W.pardo.who} (born ${W.pardo.born}, died ${W.pardo.died}) brought the debate on Naturalism to Spain with <i>La cuestión palpitante</i> (${M.CUESTION}); ${W.pardo.what} appeared in ${W.pardo.year}.</p>
      <p>The dates of movements are approximate and they overlap: a writer can be Romantic in one poem and realist in another. On the exam you are asked to <i>relacionar el texto con su período o movimiento</i>, so learn the features of each, not just the years.</p>`,
    cam: { target: [ST.map, 0, 0.6], az: 0, el: 50, dist: 78 }, lit: 'works', look: {}, scene: 'map',
    fig: "西班牙文學的一個世紀",
  },
  {
    kicker: "2.C", title: "浪漫主義與崇高", sub: "自我、自由,以及映照靈魂的自然",
    body: `
<p class="lede">浪漫主義的寫作從一個強烈感受、並說出“yo”的人開始。自然不再是平靜、有序的背景;它狂野、廣闊、充滿意義,並呼應說話者的情感。</p>
<p>辨認浪漫主義文本的特徵:</p>
<ul>
<li><b>El yo</b>:第一人稱的詩中聲音(<i>voz poética</i>),以其情感為主題。</li>
<li><b>La naturaleza</b>:風暴、大海、廢墟、夜晚。自然常被擬人化(<i>prosopopeya</i>),並映照說話者的內心狀態。</li>
<li><b>Lo sublime</b>(崇高):美與恐懼交織,一種強大到同時震懾並提升觀者的力量。</li>
<li><b>La libertad</b>:擺脫規則、社會與形式的自由;反叛者、法外之徒、流亡者。</li>
<li><b>Exclamaciones</b> 與反問:情感衝破了句法。</li>
</ul>
<p>圖展示了 Heredia 詩中的模式。藍色的人是詩中的聲音。風暴到來,遮暗太陽,淹沒大地,而說話者沒有躲藏:他向風暴昇起。課程與這首詩配成對的畫中也有同樣的想法,即 Caspar David Friedrich 的 <i>El caminante sobre el mar de nubes</i>(約 1818 年),一個孤獨的人站在雲海之上的山峰。</p>
<p>在考試中,浪漫主義文本常與較晚的文本並置。問問自己:說話者的感受是主題(浪漫主義),還是從外部觀察世界(寫實主義)?</p>
`,
    cam: { target: [ST.storm, 3.6, 0], az: -6, el: 10, dist: 52 }, lit: 'poeta', look: {}, scene: 'storm',
    fig: "風暴前的自我",
  },
  {
    kicker: "1.C", title: "Heredia, “En una tempestad”", sub: "呼語、擬人,以及一個昇起的聲音",
    body: `
<p class="lede">這首詩跟隨一場熱帶颶風,從第一口氣息到全力狂暴,說話者的感受也隨之增長,從敬畏到狂喜,再到崇拜的淚水。</p>
${poem(M.TEMPESTAD_1, "José María Heredia,“En una tempestad”(1822),第一詩節")}
<p>它以 <b><i>apóstrofe</i></b>(呼語)開頭:說話者直接對颶風說話,“Huracán, huracán”,彷彿對著一個能聽見的人。全詩中,<b><i>prosopopeya</i></b>(擬人)把風暴變成一個存在:“Gigante de los aires”,披著“manto aterrador y majestoso”,手臂伸向“de monte a monte”。連太陽也在顫抖,並“vela en triste vapor su faz gloriosa”。</p>
<p>風暴也是上帝的戰車:“En las nubes retumba despeñado / El carro del Señor”。那頭“llama la tempestad con sus bramidos”的公牛,和那些“tiemblan y se esconden”的鳥,顯示了兩種回應:挑戰與恐懼。說話者兩者都不選。在最後一個詩節,他忘了“mundo vil y miserable”而被提升:</p>
${poem(M.TEMPESTAD_8, "José María Heredia,“En una tempestad”(1822),最後詩節")}
<p>形式與內容相配。這首詩是一首 <i>silva</i>,七音節與十一音節的詩行(<i>heptasílabos</i> 與 <i>endecasílabos</i>)自由混合,詩段長短不一,即課程所說的 <i>poema no estrófico</i>。詩行像陣風一樣拉長又折斷。<b><i>Exclamaciones</i></b> 與提問(“¿Al toro no miráis?”、“¿No le veis?”)把讀者拉進場景。</p>
<p>課程把這首詩列在 <i>la naturaleza y el ambiente</i>、<i>el individuo en su entorno</i> 與 <i>el tiempo y el espacio</i> 這些主題之下。2025 年考試的文本比較論文,把它的一個片段與 Rubén Darío 的“Lo fatal”並置,主題是內省。</p>
${essay("Heredia convierte el huracán en un “Gigante de los aires” para que el yo poético, al enfrentarse a él, descubra en la naturaleza desatada la presencia de Dios y su propia grandeza.")}
`,
    cam: { target: [ST.storm + 1, 4.2, 0], az: 8, el: 8, dist: 42 }, lit: 'huracan', look: {}, scene: 'storm',
    fig: "颶風與詩人",
  },
  {
    kicker: "1.C", title: "Bécquer, Rima LIII", sub: "排比、首語重複與 pie quebrado",
    body: `
<p class="lede">一個戀人對離開他的女人說話。他說,其他一切都會回來:燕子、忍冬,甚至情話。他們共有的那一切卻不會。</p>
${poem(stanzas(M.RIMA, 4), "Gustavo Adolfo Bécquer,Rima LIII,<i>Rimas</i>(1871)")}
${listen([['A', M.RIMA.join('\n')]], { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}
<p>結構是三組的 <b><i>paralelismo</i></b>(排比),圖把它們連起來。第 1、3、5 詩節都以同一個字“Volverán”開頭(<b><i>anáfora</i></b>,首語重複),承諾自然與愛會回來。第 2、4、6 詩節以“Pero aquellas…”開頭,以“¡no volverán!”結束:那些“aprendieron nuestros nombres”的特定燕子,那“como lágrimas del día”的露水。最後一組從自然轉向人:也許有人會再愛她,但“¡Así no te querrán!”</p>
<p>格律是 <b><i>pie quebrado</i></b>(“斷足”):三行長詩行,然後一行短的。每個詩節的前三行是 <i>endecasílabos</i>(${M.METER.long} 個音節);第四行是 <i>heptasílabo</i>(${M.METER.short} 個)。數“Jugando llamarán”:${M.SHORT_SYL.join('-')} 書寫上是 ${M.SHORT_SYL.length} 個音節,而以重音音節結尾的詩行(<i>aguda</i>,“llamarán”)多算一個,成為 ${M.METER.short}。這短短的一行像嘆息般落下。偶數行共享 á 的 <i>asonancia</i>(colgar, llamarán; contemplar, volverán),全都在末尾重讀。</p>
<p>Bécquer 也運用 <b><i>hipérbaton</i></b>(倒裝語序:“De tu jardín las tapias a escalar”)、<b><i>encabalgamiento</i></b>(跨行:“que el vuelo refrenaban / Tu hermosura y mi dicha a contemplar”),以及“Esas… ¡no volverán!”的戲劇性停頓。</p>
${essay("El paralelismo de la Rima LIII enfrenta lo que vuelve, la naturaleza cíclica, con lo que no vuelve, el amor vivido, y así convierte la primavera en una prueba de la pérdida.")}
`,
    cam: { target: [ST.rima, 3.4, 0], az: 0, el: 6, dist: 62 }, lit: 'pairs', look: {}, scene: 'rima',
    fig: "會回來的，與不會回來的",
  },
  {
    kicker: "2.E", title: "寫實主義與自然主義", sub: "被觀察的世界,以及塑造一個人生的力量",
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
    fig: "困在力量之中的一個人生",
  },
  {
    kicker: "1.B", title: "Pardo Bazán, “Las medias rojas”", sub: "一個象徵、一記重擊,與一扇關上的門",
    body: `
<p class="lede">Ildara 是加利西亞的年輕農家女,打算移民美洲。她的父親 tío Clodio 注意到她穿著紅襪子,猜到錢是從哪裡來的。</p>
${prose(["Sin duda la leña estaba húmeda de tanto llover la semana entera, y ardía mal, soltando una humareda acre; pero el labriego no reparaba: al humo ¡bah!, estaba él bien hecho desde niño. Como Ildara se inclinase para soplar y activar la llama, observó el viejo cosa más insólita: algo de color vivo, que emergía de las remendadas y encharcadas sayas de la moza… Una pierna robusta, aprisionada en una media roja, de algodón…"],
        "Emilia Pardo Bazán,“Las medias rojas”(1914)")}
<p>襪子是這個故事的<b>象徵</b>。在泥土與煙霧的對比下,紅色代表虛榮、青春、城市與美洲:Ildara 想要的更廣闊的生活。它們是用移民代理人(<i>el gancho</i>)預付給她的 5 比索“de señal”買的。請注意“aprisionada”這個詞:連襪子都把她的腿囚住了。</p>
<p>父親打了她,帶著那種寧願看她死去的人的怒火,“antes que verla marchar, dejándole a él solo”。一拳使她的視網膜脫落。結局冷酷而精確:“Y nunca más el barco la recibió en sus concavidades”,因為“Los que allá vayan, han de ir sanos, válidos, y las mujeres, con sus ojos alumbrando y su dentadura completa…”</p>
<p>CED 的術語在此運作:</p>
<ul>
<li><b><i>Narrador omnisciente</i></b>:敘事者進入兩個人的內心,Ildara 對一片“donde el oro rueda por las calles”之地的夢,以及父親怕被獨自留下的恐懼,並且不加評論地報導暴力。</li>
<li><b><i>Diálogo</i></b> 與 <b><i>regionalismos</i></b>:“¿Qué novidá es ésa?”、“la hirmán del abade”、“no se las debo a ninguén”,西班牙語對話中的加利西亞語詞。</li>
<li><b><i>Ambiente</i></b> 與 <b><i>atmósfera</i></b>:濕木頭、刺鼻的煙、黑色的鍋;火焰“lamedora de la negra panza del pote”中的 <b><i>prosopopeya</i></b>。</li>
<li><b><i>Sinestesia</i></b>:挨打之後她看見“miles de puntos brillantes … sobre un negro terciopeloso”,光與觸感交織。</li>
</ul>
<p>它在課程中的主題是 <i>la construcción del género</i>(女兒是父親的勞動力,女人的身體是她唯一的資本)與 <i>las divisiones socioeconómicas</i>。</p>
${essay("En “Las medias rojas”, las medias simbolizan el deseo de Ildara de escapar; el golpe del padre convierte ese símbolo de libertad en la causa de su encierro definitivo.")}
`,
    cam: { target: [ST.medias - 1, 1.4, 0], az: 4, el: 14, dist: 38 }, lit: 'ildara', look: {}, scene: 'medias',
    fig: "紅襪子",
  },
  {
    kicker: "2.E", title: "加利西亞與前往美洲的船", sub: "故事背後的脈絡",
    body: `
      <p class="lede">Ildara’s dream was a common one. From the late nineteenth century into the twentieth, hundreds of thousands of Galicians emigrated to the Americas, above all to Cuba and Argentina, through the ports of Vigo and A Coruña.</p>
      <p>Galicia was a land of small rented plots, large families and little industry. Young people left, and the men and women who stayed behind worked the land alone. Agents (<i>ganchos</i>) recruited emigrants and advanced the fare against future wages. In Buenos Aires and Havana, “gallego” came to be used for any Spaniard.</p>
      <p>This is the social context the story assumes. Tío Clodio is a widower “casi imposibilitado de cultivar la tierra que llevaba en arriendo”; his daughter is his labour and his company. Her plan is not a whim but the path “tanto de su parroquia y de las parroquias circunvecinas” had taken. The narrator calls the father’s love for his land “un cariño maquinal, absurdo”: the land holds him as he holds her.</p>
      <p>The figure follows the ships out of Galicia (blue) toward Havana and Buenos Aires. One red figure stays. The emigrants had to be “sanos, válidos”; the father’s blow has made sure his daughter is not.</p>
      <p>On the exam, a question on context asks how a text “refleja” a historical or social reality. Here: rural poverty, emigration, and a patriarchal family in which a daughter cannot leave without her father’s consent until she comes of age (“Cumplida la mayor edad, libre de la autoridad paterna”).</p>`,
    cam: { target: [ST.barco, 0, 1.6], az: 0, el: 55, dist: 74 }, lit: 'rutas', look: {}, scene: 'barco',
    fig: "離開加利西亞",
  },
  {
    kicker: "3.A", title: "撰寫文本比較", sub: "一個指定文本、一個新文本,各有一個主題與一個手法",
    body: `
<p class="lede">考試的第 4 題是文本比較論文:${M.EXAM.q4Min} 分鐘,${M.EXAM.q4Points} 分(內容與語言,各 1–5 分),用西班牙語寫作。其中一個文本在指定書單上,另一個對你而言是新的。</p>
<p>假設題目是這樣:<i lang="es">Compara cómo se desarrolla el tema de la relación entre el individuo y la naturaleza en el fragmento de “En una tempestad” de José María Heredia y en el fragmento de “Canción del pirata” de José de Espronceda.</i></p>
${poem(M.PIRATA, "José de Espronceda,“Canción del pirata”(1835),疊句")}
<p>分三步計畫,如圖所建構:</p>
<ol>
<li><b>文本 1 的一個手法</b>(紅色):<i>apóstrofe</i>“¡Sublime tempestad!”讓風暴成為說話者呼喚並加入的存在;他昇起,“al trono del Señor”。</li>
<li><b>文本 2 的一個手法</b>(藍色):<i>anáfora</i>“Que es mi … / Que es mi …”,以及海盜所有物的清單(<i>enumeración</i>):船、自由、力量、風、海。他除了自然與自由,一無所有。</li>
<li><b>比較</b>:兩者都是浪漫主義:自我在狂野的自然中找到真正的家,與社會對立(Heredia 的“mundo vil”;Espronceda 則只有“la fuerza y el viento”的法則)。差別在於:Heredia 的自由是宗教的狂喜;Espronceda 的自由則是對一切法則的反叛。</li>
</ol>
<p>拿到內容最高分(5)的條件:明確的比較,用兩個文本的相關例子,在每個文本中至少分析一個手法,並圍繞一個論點組織。只是依序描述兩首詩而不比較,仍停在 3 分。</p>
${essay("Tanto Heredia como Espronceda presentan a un yo romántico que se libera en la naturaleza salvaje, pero mientras el apóstrofe de Heredia lo eleva hacia Dios, la anáfora de Espronceda lo afirma como rebelde sin más ley que el viento.")}
`,
    cam: { target: [ST.compare, 2.4, 0], az: 0, el: 6, dist: 58 }, lit: 'tema', look: {}, scene: 'compare',
    fig: "兩篇文本，一個主題",
  },
];

export const PLATES = {
  places: { text: "三位作家生活與寫作的地方:加勒比海與墨西哥、安達魯西亞與馬德里、加利西亞。", facts: () => M.WORKS.map(w => [w.who, w.place]) },
  periods: { text: "三個運動及其大約的年代:它們互相重疊,同一位作家可以屬於不只一個。", facts: () => M.PERIODS.map(p => [p.name, `約${p.a}–${p.b}歲`]) },
  works: { text: "本單元的三部指定作品,依首次出版的年代排列。", facts: () => M.WORKS.map(w => [w.what, `${w.year}`]) },
  land: { text: "土地、山丘、對著風暴吼叫的公牛,與躲避風暴的鳥。", facts: () => [["公牛", 'defiance'], ["鳥", 'fear']] },
  sky: { text: "被遮住的太陽:“Luz fúnebre y sombría, / Que no es noche ni día”。", facts: s => [['light', `${Math.round(100 * (1 - 0.8 * M.stormU(M.U(s, 'storm')).dark))}%`]] },
  huracan: { text: "被呼喊並被擬人化的颶風:一個披著斗篷、有手臂的巨人,雲中上帝的戰車。", facts: () => [['devices', "apóstrofe, prosopopeya"], ['form', `一首 ${M.STORM_LINES} 行的 silva`]] },
  poeta: { text: "詩中的聲音:不害怕,而是狂喜,被提升到“al trono del Señor”,崇拜時流下淚水。", facts: s => [['now', M.stormU(M.U(s, 'storm')).rise > 0.5 ? 'rising' : 'watching']] },
  rima: { text: "Rima LIII 排成六個四行詩節:每個“Volverán”詩節都由一個“Pero aquellas”詩節回答。", facts: () => [['stanzas', `${M.RIMA_SIZES.length}`], ['lines', `${M.RIMA.length}`]] },
  pairs: { text: "對應:會回來的(藍色)與不會回來的(紅色),共三次。", facts: () => [['1', 'swallows'], ['2', 'honeysuckle'], ['3', "情話"]] },
  meter: { text: "每個詩節:三個 endecasílabo 和一個 heptasílabo,即 pie quebrado。以 aguda 結尾的詩行多算一個音節。", facts: () => [["長行", `${M.METER.long}`], ["短行", `${M.SHORT_SYL.length} + 1 = ${M.METER.short}`], ['rhyme', "á 的 asonante,偶數行"]] },
  golondrinas: { text: "燕子每年春天都會回來;而“aquellas”,那些認得戀人名字的燕子,再也不會回來。", facts: () => [['return', `${M.SWALLOWS}`], ['gone', `${M.GONE}`]] },
  aldea: { text: "如實觀察的環境:寫實主義者的主題。", facts: () => [['method', "觀察、細節"]] },
  persona: { text: "自然主義者的角色,被壓在他身上的力量所塑造。", facts: () => [['free?', "在狹窄的限度內"]] },
  fuerzas: { text: "自然主義的力量。", facts: () => M.FORCES.map(f => [f.es, f.name]) },
  cocina: { text: "廚房:濕木頭、刺鼻的煙、黑色的鍋。場景說出了貧窮。", facts: () => [['atmósfera', "煙、潮濕、黑暗"]] },
  ildara: { text: "Ildara:年輕、漂亮,為船而存錢。紅襪子洩露了她。", facts: s => [["襪子", `來自 ${M.PESOS} 比索的“de señal”`], ['now', M.mediasU(M.U(s, 'medias')).hurt > 0.5 ? "一隻眼睛失明" : "打算離開"]] },
  clodio: { text: "Tío Clodio:一個耕種租地的鰥夫,寧可讓女兒殘廢,也不願被獨自留下。", facts: () => [["他說", "“¡Cluecas andan las gallinas que no ponen!”"]] },
  barco: { text: "前往美洲的船:只收健康的人。", facts: () => [['condition', "“sanos, válidos”"]] },
  galicia: { text: "加利西亞,西班牙的西北角:小塊租地農場,以及通往美洲的大海。", facts: () => M.PORTS.map(q => ['port', q.name]) },
  rutas: { text: "移民船前往古巴與阿根廷的路線。", facts: () => M.DEST.map(d => ['to', d.name]) },
  emigrantes: { text: "移民(是圖像,不是人數):離開加利西亞各教區的年輕人。", facts: () => [['who', "身強體健的人"]] },
  quedada: { text: "Ildara 留下:故事的結局,對照整整一個世代的離去。", facts: () => [['why', "視網膜脫落"]] },
  heredia: { text: "文本 1,指定作品:“En una tempestad”的最後詩節。紅色:呼語與說話者的昇起。", facts: () => [['device', 'apóstrofe'], ["自由作為", "與上帝合一"]] },
  espronceda: { text: "文本 2,不在書單上:“Canción del pirata”的疊句。藍色:首語重複。", facts: () => [['device', "anáfora, enumeración"], ["自由作為", 'rebellion']] },
  tema: { text: "兩個文本共有的主題,由各自的一個手法建構:比較就是這篇論文。", facts: () => [['score', `內容 1–5 + 語言 1–5 = ${M.EXAM.q4Points}`]] },
};
