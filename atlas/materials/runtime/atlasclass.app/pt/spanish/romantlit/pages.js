// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every number comes from model.js. Every passage is public domain, copied from the archive named in the comment
// beside it (model.js for the poems); "Las medias rojas" from Por esos mundos (1914) as reprinted in the Antología abierta
// de literatura hispana (LibreTexts): https://human.libretexts.org/Bookshelves/Languages/Spanish/Spanish_Literature_Bookshelf/
// Antologia_Abierta_de_Literatura_Hispana_(Ward)/13%3A_EMILIA_PARDO_BAZAN_(1851-1921_Espana)/13.2%3A_Las_medias_rojas
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/pt/js/speech.js';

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
    kicker: "Capítulo 4", title: "La literatura romántica, realista y naturalista", sub: "a tempestade, as andorinhas e as meias vermelhas",
    body: `
      <p class="lede">The nineteenth century in Spanish literature runs from the Romantic cry of a poet facing a hurricane to the cool, almost clinical look of a novelist at a peasant kitchen. This unit of the course has three required works, one for each stage.</p>
      <p><b>Romanticismo</b> (Romanticism, roughly ${ROM.a}–${ROM.b}, a little earlier in the Americas than in Spain) puts the poet’s own feeling at the centre: the self, freedom, wild nature, the sublime. ${W.heredia.who} (born ${W.heredia.born}, died ${W.heredia.died}) dated ${W.heredia.what} September ${W.heredia.year}; he is often called the first Romantic poet of the Americas.</p>
      <p>${W.becquer.who} (born ${W.becquer.born}, died ${W.becquer.died}) writes later, as Romanticism fades: his <i>Rimas</i> were first printed in ${W.becquer.year}, the year after his death. They are short, intimate and musical, and they look ahead to modern poetry. Critics often call him <i>posromántico</i> (post-Romantic).</p>
      <p><b>Realismo</b> (Realism, roughly ${REAL.a}–${REAL.b}) and <b>Naturalismo</b> (Naturalism, roughly ${NAT.a}–${NAT.b}) turn from the self to society: ordinary people, observed in detail, and, in Naturalism, shaped by heredity and environment. ${W.pardo.who} (born ${W.pardo.born}, died ${W.pardo.died}) brought the debate on Naturalism to Spain with <i>La cuestión palpitante</i> (${M.CUESTION}); ${W.pardo.what} appeared in ${W.pardo.year}.</p>
      <p>The dates of movements are approximate and they overlap: a writer can be Romantic in one poem and realist in another. On the exam you are asked to <i>relacionar el texto con su período o movimiento</i>, so learn the features of each, not just the years.</p>`,
    cam: { target: [ST.map, 0, 0.6], az: 0, el: 50, dist: 78 }, lit: 'works', look: {}, scene: 'map',
    fig: "Um século de literatura espanhola",
  },
  {
    kicker: "2.C", title: "O Romantismo e o sublime", sub: "o eu, a liberdade e uma natureza que espelha a alma",
    body: `
      <p class="lede">A escrita romântica começa com uma pessoa que sente intensamente e diz “yo”. A natureza não é mais um cenário calmo e ordenado; é selvagem, vasta e cheia de sentido, e ecoa as emoções de quem fala.</p>
      <p>Os traços para reconhecer em um texto romântico:</p>
      <ul>
        <li><b>El yo</b>: uma voz poética em primeira pessoa (<i>voz poética</i>) cujas emoções são o assunto.</li>
        <li><b>La naturaleza</b>: tempestades, mares, ruínas, noite. A natureza costuma ser personificada (<i>prosopopeya</i>) e espelha o estado interior de quem fala.</li>
        <li><b>Lo sublime</b> (o sublime): beleza misturada com terror, um poder tão grande que subjuga e eleva quem o contempla ao mesmo tempo.</li>
        <li><b>La libertad</b>: liberdade em relação às regras, à sociedade e à forma; o rebelde, o fora da lei, o exilado.</li>
        <li><b>Exclamaciones</b> e perguntas retóricas: a emoção irrompe na sintaxe.</li>
      </ul>
      <p>A figura mostra o padrão no poema de Heredia. A figura azul é a voz poética. A tempestade chega, escurece o sol e afoga a terra, e quem fala não se esconde: ergue-se na direção dela. A mesma ideia está na pintura que o curso emparelha com este poema, <i>El caminante sobre el mar de nubes</i> (cerca de 1818), de Caspar David Friedrich, em que um homem solitário está de pé num pico acima de um mar de névoa.</p>
      <p>Na prova, um texto romântico costuma aparecer ao lado de um posterior. Pergunte: o sentimento de quem fala é o assunto (romântico), ou o mundo é observado de fora (realista)?</p>`,
    cam: { target: [ST.storm, 3.6, 0], az: -6, el: 10, dist: 52 }, lit: 'poeta', look: {}, scene: 'storm',
    fig: "O eu diante da tempestade",
  },
  {
    kicker: "1.C", title: "Heredia, “En una tempestad”", sub: "apóstrofe, personificação e uma voz que se ergue",
    body: `
      <p class="lede">O poema acompanha um furacão tropical desde o primeiro sopro até a fúria total, e o sentimento de quem fala cresce com ele, do assombro ao êxtase e às lágrimas de adoração.</p>
      ${poem(M.TEMPESTAD_1, "José María Heredia, “En una tempestad” (1822), primeira estrofe")}
      <p>Abre com uma <b><i>apóstrofe</i></b> (apóstrofe): quem fala se dirige diretamente ao furacão, “Huracán, huracán”, como a uma pessoa que pode ouvir. Do começo ao fim, a <b><i>prosopopeya</i></b> (personificação) faz da tempestade um ser: um “Gigante de los aires” com um “manto aterrador y majestoso”, cujos braços alcançam “de monte a monte”. O sol também treme e “vela en triste vapor su faz gloriosa”.</p>
      <p>A tempestade também é o carro de Deus: “En las nubes retumba despeñado / El carro del Señor”. O touro que “llama la tempestad con sus bramidos” e os pássaros que “tiemblan y se esconden” mostram duas respostas a ela: desafio e medo. Quem fala não escolhe nenhuma das duas. Na última estrofe, esquece o “mundo vil y miserable” e é elevado:</p>
      ${poem(M.TEMPESTAD_8, "José María Heredia, “En una tempestad” (1822), última estrofe")}
      <p>A forma combina com o conteúdo. O poema é uma <i>silva</i>, versos de sete e de onze sílabas (<i>heptasílabos</i> e <i>endecasílabos</i>) misturados livremente, em parágrafos de versos de tamanhos desiguais, o que o curso chama de <i>poema no estrófico</i>. Os versos se alongam e se quebram como rajadas. <b><i>Exclamaciones</i></b> e perguntas (“¿Al toro no miráis?”, “¿No le veis?”) puxam o leitor para dentro da cena.</p>
      <p>O curso lista o poema sob os temas <i>la naturaleza y el ambiente</i>, <i>el individuo en su entorno</i> e <i>el tiempo y el espacio</i>. A redação de comparação de textos da prova de 2025 colocou um fragmento dele ao lado de “Lo fatal”, de Rubén Darío, sobre o tema da introspecção.</p>
      ${essay("Heredia convierte el huracán en un “Gigante de los aires” para que el yo poético, al enfrentarse a él, descubra en la naturaleza desatada la presencia de Dios y su propia grandeza.")}`,
    cam: { target: [ST.storm + 1, 4.2, 0], az: 8, el: 8, dist: 42 }, lit: 'huracan', look: {}, scene: 'storm',
    fig: "O furacão e o poeta",
  },
  {
    kicker: "1.C", title: "Bécquer, Rima LIII", sub: "paralelismo, anáfora e o pie quebrado",
    body: `
      <p class="lede">Um amante fala com a mulher que o deixou. Tudo mais voltará, diz ele: as andorinhas, as madressilvas, até as palavras de amor. O que os dois viveram, não.</p>
      ${poem(stanzas(M.RIMA, 4), "Gustavo Adolfo Bécquer, Rima LIII, <i>Rimas</i> (1871)")}
      ${listen([['A', M.RIMA.join('\n')]], { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p>A estrutura é um <b><i>paralelismo</i></b> (paralelismo) em três pares, como a figura os liga. As estrofes 1, 3 e 5 começam com a mesma palavra, “Volverán” (<b><i>anáfora</i></b>, anáfora), e prometem que a natureza e o amor voltam. As estrofes 2, 4 e 6 começam com “Pero aquellas…” e terminam com “¡no volverán!”: as andorinhas particulares que “aprendieron nuestros nombres”, o orvalho “como lágrimas del día”. O último par passa da natureza às pessoas: alguém pode amá-la de novo, mas “¡Así no te querrán!”</p>
      <p>A métrica é o <b><i>pie quebrado</i></b> (“pé quebrado”): três versos longos e depois um curto. Os três primeiros versos de cada estrofe são <i>endecasílabos</i> (${M.METER.long} sílabas); o quarto é um <i>heptasílabo</i> (${M.METER.short}). Conte “Jugando llamarán”: ${M.SHORT_SYL.join('-')} tem ${M.SHORT_SYL.length} sílabas escritas, e um verso que termina em sílaba tônica (<i>aguda</i>, “llamarán”) conta mais uma, ${M.METER.short}. O verso curto cai como um suspiro. Os versos pares compartilham uma <i>asonancia</i> em á (colgar, llamarán; contemplar, volverán), todas acentuadas no final.</p>
      <p>Bécquer também usa o <b><i>hipérbaton</i></b> (ordem invertida das palavras: “De tu jardín las tapias a escalar”), o <b><i>encabalgamiento</i></b> (cavalgamento: “que el vuelo refrenaban / Tu hermosura y mi dicha a contemplar”) e as pausas dramáticas de “Esas… ¡no volverán!”</p>
      ${essay("El paralelismo de la Rima LIII enfrenta lo que vuelve, la naturaleza cíclica, con lo que no vuelve, el amor vivido, y así convierte la primavera en una prueba de la pérdida.")}`,
    cam: { target: [ST.rima, 3.4, 0], az: 0, el: 6, dist: 62 }, lit: 'pairs', look: {}, scene: 'rima',
    fig: "O que volta e o que não volta",
  },
  {
    kicker: "2.E", title: "Realismo e Naturalismo", sub: "o mundo observado e as forças que moldam uma vida",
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
    fig: "Uma vida dentro de suas forças",
  },
  {
    kicker: "1.B", title: "Pardo Bazán, “Las medias rojas”", sub: "um símbolo, um golpe e uma porta fechada",
    body: `
      <p class="lede">Ildara, uma jovem camponesa galega, planeja emigrar para a América. Seu pai, tio Clodio, nota que ela está usando meias vermelhas e adivinha de onde veio o dinheiro.</p>
      ${prose(["Sin duda la leña estaba húmeda de tanto llover la semana entera, y ardía mal, soltando una humareda acre; pero el labriego no reparaba: al humo ¡bah!, estaba él bien hecho desde niño. Como Ildara se inclinase para soplar y activar la llama, observó el viejo cosa más insólita: algo de color vivo, que emergía de las remendadas y encharcadas sayas de la moza… Una pierna robusta, aprisionada en una media roja, de algodón…"],
        "Emilia Pardo Bazán, “Las medias rojas” (1914)")}
      <p>As meias são o <b>símbolo</b> do conto. Vermelhas contra a lama e a fumaça, representam a vaidade, a juventude, a cidade e a América: a vida mais ampla que Ildara quer. Foram compradas com os cinco pesos “de señal” que o agente da emigração (<i>el gancho</i>) lhe adiantou. Note a palavra “aprisionada”: até a meia mantém a perna dela prisioneira.</p>
      <p>O pai a espanca, com a raiva de um homem que preferiria vê-la morta “antes que verla marchar, dejándole a él solo”. Um golpe descola sua retina. O final é frio e exato: “Y nunca más el barco la recibió en sus concavidades”, porque “Los que allá vayan, han de ir sanos, válidos, y las mujeres, con sus ojos alumbrando y su dentadura completa…”</p>
      <p>Os termos do CED em ação aqui:</p>
      <ul>
        <li><b><i>Narrador omnisciente</i></b>: o narrador entra nas duas mentes, o sonho de Ildara de uma terra “donde el oro rueda por las calles” e o medo do pai de ficar sozinho, e relata a violência sem comentário.</li>
        <li><b><i>Diálogo</i></b> com <b><i>regionalismos</i></b>: “¿Qué novidá es ésa?”, “la hirmán del abade”, “no se las debo a ninguén”, palavras galegas na fala espanhola.</li>
        <li><b><i>Ambiente</i></b> e <b><i>atmósfera</i></b>: madeira molhada, fumaça acre, a panela preta; <b><i>prosopopeya</i></b> na chama “lamedora de la negra panza del pote”.</li>
        <li><b><i>Sinestesia</i></b>: depois do golpe, ela vê “miles de puntos brillantes … sobre un negro terciopeloso”, luz e tato misturados.</li>
      </ul>
      <p>Seus temas no curso são <i>la construcción del género</i> (uma filha como a mão de obra do pai, o corpo de uma mulher como seu único capital) e <i>las divisiones socioeconómicas</i>.</p>
      ${essay("En “Las medias rojas”, las medias simbolizan el deseo de Ildara de escapar; el golpe del padre convierte ese símbolo de libertad en la causa de su encierro definitivo.")}`,
    cam: { target: [ST.medias - 1, 1.4, 0], az: 4, el: 14, dist: 38 }, lit: 'ildara', look: {}, scene: 'medias',
    fig: "As meias vermelhas",
  },
  {
    kicker: "2.E", title: "A Galiza e os navios para a América", sub: "o contexto por trás do conto",
    body: `
      <p class="lede">Ildara’s dream was a common one. From the late nineteenth century into the twentieth, hundreds of thousands of Galicians emigrated to the Americas, above all to Cuba and Argentina, through the ports of Vigo and A Coruña.</p>
      <p>Galicia was a land of small rented plots, large families and little industry. Young people left, and the men and women who stayed behind worked the land alone. Agents (<i>ganchos</i>) recruited emigrants and advanced the fare against future wages. In Buenos Aires and Havana, “gallego” came to be used for any Spaniard.</p>
      <p>This is the social context the story assumes. Tío Clodio is a widower “casi imposibilitado de cultivar la tierra que llevaba en arriendo”; his daughter is his labour and his company. Her plan is not a whim but the path “tanto de su parroquia y de las parroquias circunvecinas” had taken. The narrator calls the father’s love for his land “un cariño maquinal, absurdo”: the land holds him as he holds her.</p>
      <p>The figure follows the ships out of Galicia (blue) toward Havana and Buenos Aires. One red figure stays. The emigrants had to be “sanos, válidos”; the father’s blow has made sure his daughter is not.</p>
      <p>On the exam, a question on context asks how a text “refleja” a historical or social reality. Here: rural poverty, emigration, and a patriarchal family in which a daughter cannot leave without her father’s consent until she comes of age (“Cumplida la mayor edad, libre de la autoridad paterna”).</p>`,
    cam: { target: [ST.barco, 0, 1.6], az: 0, el: 55, dist: 74 }, lit: 'rutas', look: {}, scene: 'barco',
    fig: "Saindo da Galiza",
  },
  {
    kicker: "3.A", title: "Escrevendo a comparação de textos", sub: "um texto obrigatório, um novo, um tema e um recurso em cada um",
    body: `
      <p class="lede">A questão 4 da prova é a redação de comparação de textos: ${M.EXAM.q4Min} minutos, ${M.EXAM.q4Points} pontos (conteúdo e língua, de 1 a 5 cada), escrita em espanhol. Um dos textos está na lista obrigatória; o outro é novo para você.</p>
      <p>Suponha que o enunciado diga: <i lang="es">Compara cómo se desarrolla el tema de la relación entre el individuo y la naturaleza en el fragmento de “En una tempestad” de José María Heredia y en el fragmento de “Canción del pirata” de José de Espronceda.</i></p>
      ${poem(M.PIRATA, "José de Espronceda, “Canción del pirata” (1835), o refrão")}
      <p>Planeje em três passos, como a figura constrói:</p>
      <ol>
        <li><b>Um recurso no Texto 1</b> (vermelho): a <i>apóstrofe</i> “¡Sublime tempestad!” faz da tempestade uma presença à qual quem fala se dirige e à qual se une; ele se ergue “al trono del Señor”.</li>
        <li><b>Um recurso no Texto 2</b> (azul): a <i>anáfora</i> “Que es mi … / Que es mi …” e a lista (<i>enumeración</i>) dos bens do pirata: navio, liberdade, força, vento, mar. Ele não possui nada além da natureza e da liberdade.</li>
        <li><b>A comparação</b>: os dois são românticos: o eu encontra seu verdadeiro lar na natureza selvagem, contra a sociedade (“mundo vil” em Heredia; nenhuma lei além de “la fuerza y el viento” em Espronceda). A diferença: a liberdade de Heredia é êxtase religioso; a de Espronceda é rebelião contra toda lei.</li>
      </ol>
      <p>O que rende a nota máxima em conteúdo (5): uma comparação explícita, com exemplos pertinentes de ambos os textos, analisando pelo menos um recurso em cada um, organizada em torno de uma tese. Descrever cada poema em sequência sem compará-los fica em 3.</p>
      ${essay("Tanto Heredia como Espronceda presentan a un yo romántico que se libera en la naturaleza salvaje, pero mientras el apóstrofe de Heredia lo eleva hacia Dios, la anáfora de Espronceda lo afirma como rebelde sin más ley que el viento.")}`,
    cam: { target: [ST.compare, 2.4, 0], az: 0, el: 6, dist: 58 }, lit: 'tema', look: {}, scene: 'compare',
    fig: "Dois textos, um tema",
  },
];

export const PLATES = {
  places: { text: "Onde os três escritores viveram e escreveram: o Caribe e o México, a Andaluzia e Madri, a Galiza.", facts: () => M.WORKS.map(w => [w.who, w.place]) },
  periods: { text: "Os três movimentos, com datas aproximadas: eles se sobrepõem, e um mesmo escritor pode pertencer a mais de um.", facts: () => M.PERIODS.map(p => [p.name, `cerca de ${p.a}–${p.b}`]) },
  works: { text: "As três obras obrigatórias da unidade, por data da primeira publicação.", facts: () => M.WORKS.map(w => [w.what, `${w.year}`]) },
  land: { text: "A terra, as colinas, o touro que muge para a tempestade e os pássaros que se escondem dela.", facts: () => [["o touro", 'defiance'], ["os pássaros", 'fear']] },
  sky: { text: "O sol, velado: “Luz fúnebre y sombría, / Que no es noche ni día”.", facts: s => [['light', `${Math.round(100 * (1 - 0.8 * M.stormU(M.U(s, 'storm')).dark))}%`]] },
  huracan: { text: "O furacão, interpelado e personificado: um gigante com manto e braços, o carro de Deus nas nuvens.", facts: () => [['devices', "apóstrofe, prosopopeya"], ['form', `uma silva de ${M.STORM_LINES} versos`]] },
  poeta: { text: "A voz poética: sem medo, mas exaltada, elevada “al trono del Señor”, chorando enquanto adora.", facts: s => [['now', M.stormU(M.U(s, 'storm')).rise > 0.5 ? 'rising' : 'watching']] },
  rima: { text: "A Rima LIII em seis quadras: cada estrofe “Volverán” respondida por uma estrofe “Pero aquellas”.", facts: () => [['stanzas', `${M.RIMA_SIZES.length}`], ['lines', `${M.RIMA.length}`]] },
  pairs: { text: "O paralelo: o que volta (azul) e o que não volta (vermelho), três vezes.", facts: () => [['1', 'swallows'], ['2', 'honeysuckle'], ['3', "palavras de amor"]] },
  meter: { text: "Cada estrofe: três endecasílabos e um heptasílabo, o pie quebrado. Um final agudo conta uma sílaba a mais.", facts: () => [["verso longo", `${M.METER.long}`], ["verso curto", `${M.SHORT_SYL.length} + 1 = ${M.METER.short}`], ['rhyme', "assonante em á, versos pares"]] },
  golondrinas: { text: "As andorinhas voltam a cada primavera; “aquellas”, as que sabiam os nomes dos amantes, nunca voltarão.", facts: () => [['return', `${M.SWALLOWS}`], ['gone', `${M.GONE}`]] },
  aldea: { text: "O meio, observado como é: o assunto do realista.", facts: () => [['method', "observação, detalhe"]] },
  persona: { text: "O personagem naturalista, moldado pelo que pesa sobre ele.", facts: () => [['free?', "dentro de limites estreitos"]] },
  fuerzas: { text: "As forças do naturalismo.", facts: () => M.FORCES.map(f => [f.es, f.name]) },
  cocina: { text: "A cozinha: madeira molhada, fumaça acre, a panela preta. O cenário conta a pobreza.", facts: () => [['atmósfera', "fumaça, umidade, escuridão"]] },
  ildara: { text: "Ildara: jovem, bonita, guardando-se para o navio. As meias vermelhas a entregam.", facts: s => [["as meias", `dos ${M.PESOS} pesos “de señal”`], ['now', M.mediasU(M.U(s, 'medias')).hurt > 0.5 ? "cega de um olho" : "planejando partir"]] },
  clodio: { text: "Tio Clodio: um viúvo que cultiva terra arrendada e preferiria aleijar a filha a ficar sozinho.", facts: () => [["ele diz", "“¡Cluecas andan las gallinas que no ponen!”"]] },
  barco: { text: "O navio para a América: leva só os saudáveis.", facts: () => [['condition', "“sanos, válidos”"]] },
  galicia: { text: "A Galiza, o canto noroeste da Espanha: pequenas fazendas arrendadas e o mar rumo à América.", facts: () => M.PORTS.map(q => ['port', q.name]) },
  rutas: { text: "As rotas dos navios de emigrantes para Cuba e a Argentina.", facts: () => M.DEST.map(d => ['to', d.name]) },
  emigrantes: { text: "Os emigrantes (uma imagem, não uma contagem): jovens deixando as paróquias da Galiza.", facts: () => [['who', "os aptos para o trabalho"]] },
  quedada: { text: "Ildara fica: o final do conto, posto contra uma geração inteira que partiu.", facts: () => [['why', "uma retina descolada"]] },
  heredia: { text: "Texto 1, obrigatório: a última estrofe de “En una tempestad”. Em vermelho: a apóstrofe e a elevação de quem fala.", facts: () => [['device', 'apóstrofe'], ["a liberdade como", "união com Deus"]] },
  espronceda: { text: "Texto 2, fora da lista: o refrão de “Canción del pirata”. Em azul: a anáfora.", facts: () => [['device', "anáfora, enumeración"], ["a liberdade como", 'rebellion']] },
  tema: { text: "O tema que os dois textos compartilham, construído a partir de um recurso em cada: a comparação é a redação.", facts: () => [['score', `conteúdo 1–5 + língua 1–5 = ${M.EXAM.q4Points}`]] },
};
