// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and line comes from model.js. Every quotation is public domain, copied from the source
// named beside it: Don Quijote from Project Gutenberg's text (https://www.gutenberg.org/ebooks/2000), the poems and
// El burlador from es.wikisource.org (El_burlador_de_Sevilla/Acto_II and Acto_III).
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/pt/js/speech.js';

// a prose passage (paragraphs) or a poem (lines; '' starts a new stanza), with its source line
const prose = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p>${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
// a sonnet's fourteen lines with its stanza breaks (4 + 4 + 3 + 3)
const sonnet = ls => [...ls.slice(0, 4), '', ...ls.slice(4, 8), '', ...ls.slice(8, 11), '', ...ls.slice(11)];
// a model sentence for an essay (in Spanish, as the exam is written)
const essay = t => `<p style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const term = (es, en) => `<i>${es}</i> (${en})`;
const W = M.WORKS, yr = who => W.find(w => w.who === who).y;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "El siglo XVII", sub: "o Barroco: desilusão, agudeza e Don Quijote",
    body: `
      <p class="lede">Nos anos 1600, a Espanha ainda governava o maior império do mundo e sabia que estava perdendo o controle. Seus escritores transformaram esse saber numa arte do ${term('desengaño', "desilusão, o momento em que os olhos se abrem")}: a beleza se desfaz, a glória desmorona e o mundo é um cenário que esconde a morte.</p>
      <p>A figura mostra o império de onde o século escreveu. A corte ficava em Madrid; Sevilla era o porto das Índias, de onde a frota partia para Veracruz e voltava com prata; Ciudad de México era a capital da Nova Espanha, onde Sor Juana Inés de la Cruz escreveu num convento. O dinheiro corria, e as derrotas também: a Armada em ${M.DESENGANO_YEARS[0]}, as revoltas de Portugal e da Catalunha em ${M.DESENGANO_YEARS[1]}, Rocroi em ${M.DESENGANO_YEARS[2]}.</p>
      <p>Este é o ${term("Barroco", "Barroco")}, e tem dois estilos. O ${term("Culteranismo", 'cultism')}, o de Góngora, acumula palavras latinizadas, ${term('hipérbaton', "ordem invertida das palavras")} e imagens deslumbrantes. O ${term("Conceptismo", 'conceptism')}, o de Quevedo, condensa ideias em jogos de palavras e paradoxos. Os dois levam ao extremo as formas renascentistas da Unidade 2 (o soneto, o ${term("carpe diem", "aproveite o dia")}), e os dois terminam na mesma lição.</p>
      <p>As cinco obras obrigatórias da unidade, na ordem em que apareceram: o Soneto CLXVI de Góngora (${yr("Góngora")}); <i>Don Quijote</i> (primeira parte ${M.QUIJOTE.part1}, segunda parte ${M.QUIJOTE.part2}); o Salmo XVII de Quevedo (escrito em ${yr("Quevedo")}, impresso em ${M.QUEVEDO_PRINTED}); <i>El burlador de Sevilla</i> de Tirso de Molina (impresso em ${yr("Tirso de Molina")}); as redondillas “Hombres necios que acusáis” de Sor Juana (impressas em ${yr('Sor Juana')}).</p>
      <p>Na prova, esta é a maior das oito unidades e a mais cobrada por período. Na Explicação de Texto (questão 1), você deve nomear o autor e o período de um trecho sem que lhe digam: “el Barroco” ou “el Siglo de Oro” para estas obras, com o ${term('desengaño', 'disillusion')} e o jogo entre aparência e realidade como evidência.</p>`,
    cam: { target: [ST.map, 0, -1.6], az: 0, el: 50, dist: 62 }, lit: 'spain', look: {}, scene: 'map',
    fig: "Um império e o seu século",
  },
  {
    kicker: "2.C", title: "De Garcilaso a Góngora", sub: "o mesmo carpe diem, meio século mais sombrio",
    body: `
      <p class="lede">O Soneto CLXVI de Góngora reescreve o Soneto XXIII de Garcilaso, da Unidade 2. O plano é o mesmo; o final não. Lê-los lado a lado é o modo mais rápido de ver o que muda do Renascimento ao Barroco.</p>
      ${poem(sonnet(M.GARCILASO), "Garcilaso de la Vega, Soneto XXIII (antes de 1536; impresso em 1543)")}
      ${poem(sonnet(M.GONGORA), `Luis de Góngora, Soneto CLXVI (${yr("Góngora")})`)}
      <p>Os dois são ${term('sonetos', 'sonnets')}: catorze ${term('endecasílabos', "versos de onze sílabas")} em dois ${term('cuartetos', 'quatrains')} e dois ${term('tercetos', 'tercets')}, os quartetos rimados ABBA ABBA (${term("rima consonante", "rima completa")}). Os dois gastam os quartetos com a beleza de uma jovem, nas cores do retrato renascentista: rosa e lírio, cabelo dourado, um pescoço branco. Os dois viram no verso 9 para uma ordem: “coged … el dulce fruto” em Garcilaso, “goza” em Góngora. Esse é o ${term("carpe diem", "aproveite o dia")}.</p>
      <p>Agora os finais. O tempo de Garcilaso é uma estação: a neve cobrirá “la hermosa cumbre”, a rosa murchará, mas “por no hacer mudanza en su costumbre”: mudar é o hábito da natureza, e a primavera volta. O tempo de Góngora termina na sepultura. A dama e todos os seus tesouros se tornarão não só cabelo prateado e uma violeta cortada, mas “en tierra, en humo, en polvo, en sombra, en nada”. O poema renascentista urge o prazer; o poema barroco o urge encarando uma caveira. Essa mudança, do ${term("carpe diem", "aproveite o dia")} ao ${term("memento mori", "lembre-se de que você vai morrer")}, é o ${term('desengaño', 'disillusion')} do Barroco.</p>
      <p>A prova combina esses poemas com frequência. O CED lista cada um como a obra comparativa do outro, junto com o Salmo XVII de Quevedo e o “En perseguirme, mundo, ¿qué interesas?” de Sor Juana.</p>
      ${essay("Mientras que Garcilaso confía en el ciclo de la naturaleza, Góngora convierte el mismo carpe diem en un memento mori: la belleza no se marchita para renacer, sino que acaba “en nada”.")}`,
    cam: { target: [ST.sonnets, 2.6, 0], az: 0, el: 10, dist: 56 }, lit: 'gongorasonnet', look: {}, scene: 'sonnets',
    fig: "Dois sonetos, dois finais",
  },
  {
    kicker: "1.C", title: "A gradación de Góngora", sub: "quatro disputas vencidas e cinco palavras até o nada",
    body: `
      <p class="lede">Góngora constrói o poema como uma série de disputas que a dama vence e depois tira todos os prêmios num só verso. Siga a estrutura e você tem o significado.</p>
      <p>${listen([['A', M.GONGORA.join(' ')]], { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}</p>
      <p>Os quartetos são quatro orações com ${term('mientras', 'while')} (enquanto) (uma ${term('anáfora', 'anaphora')}: a mesma palavra abrindo verso após verso), cada uma uma competição. O cabelo dela vence o ouro, que “relumbra en vano”; a testa vence o lírio; o lábio atrai mais olhos do que o cravo; o pescoço triunfa sobre o cristal luzente. Toda comparação é uma ${term('metáfora', 'metaphor')} do retrato petrarquista, e todas são uma ${term('hipérbole', 'hyperbole')}.</p>
      <p>O verso 9 reúne as quatro partes do corpo dela num só fôlego, “goza cuello, cabello, labio, y frente”, e o verso 11 reúne os quatro tesouros, “oro, lilio, clavel, cristal luciente”. Essa lista é uma ${term('enumeración', 'enumeration')} sem “e” entre os itens (${term('asíndeton', 'asyndeton')}), e emparelha cada parte do corpo com o seu tesouro em ordem inversa: a ${term('correlación', 'correlation')} do poema se dobra sobre si mesma.</p>
      <p>Depois o último verso, a ${term('gradación', 'climax')}: “en tierra, en humo, en polvo, en sombra, en nada”. Cada palavra é menos sólida que a anterior: terra, fumaça, pó, sombra, nada. A figura o conta também como verso: onze sílabas quando as vogais entre palavras se unem (${term('sinalefa', 'synalepha')}: “tie-<b>rraen</b>”, “hu-<b>moen</b>”), com o acento nas sílabas ${M.LAST_STRESS.join(', ')}, de modo que o verso desce em marcha regular até a última palavra.</p>
      <p>O ${term('hipérbaton', 'hyperbaton')} dos primeiros versos (“Mientras por competir con tu cabello / oro bruñido al sol relumbra en vano”, em que o sujeito, “oro”, chega depois da finalidade) é a assinatura culteranista. Nomeie-o e diga o que faz: adia o ouro, de modo que o cabelo vence antes de o ouro aparecer.</p>
      ${essay("La gradación final, “en tierra, en humo, en polvo, en sombra, en nada”, deshace en cinco palabras la belleza que los cuartetos habían construido verso a verso.")}`,
    cam: { target: [ST.gongora, 1.4, 0.4], az: 0, el: 22, dist: 48 }, lit: 'gradacion', look: {}, scene: 'gongora',
    fig: "A beleza ofusca o tesouro; depois, o nada",
  },
  {
    kicker: "1.B", title: "Quevedo, Salmo XVII", sub: "muros, campo, casa, espada: cada um, um lembrete da morte",
    body: `
      <p class="lede">O soneto de Quevedo é uma caminhada de fora para dentro, dos muros da pátria até a própria mão, e a cada passo ele encontra a mesma coisa.</p>
      ${poem(sonnet(M.QUEVEDO), `Francisco de Quevedo, Salmo XVII, <i>Heráclito cristiano</i> (${yr("Quevedo")}; impresso em <i>El Parnaso español</i>, ${M.QUEVEDO_PRINTED})`)}
      <p>A estrutura é uma jornada por quatro lugares, cada um aberto por um verbo de movimento ou de visão: “Miré los muros”, “Salime al campo”, “Entré en mi casa” e, por fim, sua espada. Os muros da pátria, antes fortes, estão “desmoronados” (em ruínas). No campo o sol bebe os riachos de gelo derretido, e os rebanhos se queixam porque as sombras da montanha roubaram a luz do dia. Em sua casa tudo é “despojos” (ruínas), e seu cajado é “más corvo y menos fuerte”. Por último, sua espada, “vencida de la edad”.</p>
      <p>O tema que o CED nomeia é ${term("el tiempo y el espacio", "o tempo e o espaço")}: o ${term("memento mori", "lembre-se de que você vai morrer")}. Os lugares encolhem da nação ao corpo, e a ${term('enumeración', 'enumeration')} de ruínas vira um argumento: se os muros, a terra, a casa e a espada envelhecem, o homem também. O último terceto o transforma numa lei universal: “y no hallé cosa en que poner los ojos / que no fuese recuerdo de la muerte”.</p>
      <p>Os leitores há muito ouvem o declínio da Espanha no primeiro verso: “la patria mía” é ao mesmo tempo a terra natal e o país dele, e seus muros caem “de la carrera de la edad cansados”. Essa leitura dupla, o eu e o império envelhecendo juntos, é o contexto barroco que você levaria a uma redação. O ${term('hipérbaton', "ordem invertida")} de “de anciana habitación era despojos” e a ${term('metáfora', 'metaphor')} do sol que “bebía / los arroyos” são os recursos que o CED lista para isso.</p>
      ${essay("Quevedo recorre el espacio de lo público a lo íntimo (los muros, el campo, la casa, la espada) para mostrar que el paso del tiempo no perdona ni a la patria ni al yo.")}`,
    cam: { target: [ST.quevedo - 3, 2.0, -0.6], az: 0, el: 18, dist: 60 }, lit: 'muerte', look: {}, scene: 'quevedo',
    fig: "Tudo o que ele vê lhe lembra a morte",
  },
  {
    kicker: "1.D", title: "Sor Juana, “Hombres necios que acusáis”", sub: "redondillas contra o duplo padrão",
    body: `
      <p class="lede">Sor Juana Inés de la Cruz, freira da ordem de San Jerónimo em Ciudad de México e a maior poeta da Nova Espanha, volta a agudeza do Barroco contra os homens que julgam as mulheres.</p>
      ${poem([...M.SOR_OPEN, '', ...M.SOR_TAIL, '', ...M.SOR_PAGA], `Sor Juana Inés de la Cruz, “Hombres necios que acusáis”, <i>Inundación castálida</i> (${yr('Sor Juana')}); estrofes 1, 8 e 14 de ${M.REDONDILLAS}`)}
      <p>O poema tem ${M.REDONDILLAS} ${term('redondillas', "estrofes de quatro versos de oito sílabas com rima abba")}. O ${term('octosílabo', "verso de oito sílabas")} é a métrica do verso popular espanhol, e a figura conta o primeiro verso: “Hom-bres-ne-cios-quea-cu-sáis” são sete sons quando “que a” se unem, mais um porque o verso termina em sílaba tônica (${term("verso agudo", "verso que termina em sílaba tônica")}): oito.</p>
      <p>A ${term("voz poética", "voz poética")} fala direto aos homens, na forma ${term('vosotros', "vocês")}, e acusa os acusadores: eles são “la ocasión / de lo mismo que culpáis”. Cada estrofe é uma pequena armadilha. Uma mulher que os recusa “es ingrata”; a que aceita “es liviana”, então “Opinión, ninguna gana”. A balança da figura sempre pende contra ela, até que o poema vira a pergunta do avesso.</p>
      <p>Os recursos que o CED lista são ${term('paradoja', 'paradox')}, ${term('antítesis', 'antithesis')} e, acima de tudo, o ${term('retruécano', "quiasmo, palavras repetidas em ordem inversa")}: “la que peca por la paga / o el que paga por pecar”. Inverter as palavras inverte a culpa. Os temas são ${term("la construcción del género", "a construção do gênero")}, ${term("el machismo", 'machismo')} e ${term("el sistema patriarcal", "o sistema patriarcal")}; o CED combina o poema com <i>El burlador de Sevilla</i> e Julia de Burgos.</p>
      ${essay("Con retruécanos y antítesis, Sor Juana demuestra que la lógica de los “hombres necios” se contradice sola: condenan en la mujer lo que ellos mismos provocan.")}`,
    cam: { target: [ST.sorjuana - 2.4, 2.4, 0.6], az: 0, el: 14, dist: 46 }, lit: 'balanza', look: {}, scene: 'sorjuana',
    fig: "A balança que sempre pende contra ela",
  },
  {
    kicker: "2.C", title: "Don Quijote I.1–5: o leitor que virou cavaleiro", sub: "paródia dos livros de cavalaria",
    body: `
      <p class="lede">Cervantes abre o primeiro romance moderno com um homem arruinado pela leitura. A piada visa os ${term("libros de caballerías", "livros de cavalaria")}, os best-sellers dos anos 1500, e se torna muito mais.</p>
      ${prose(["En un lugar de la Mancha, de cuyo nombre no quiero acordarme, no ha mucho tiempo que vivía un hidalgo de los de lanza en astillero, adarga antigua, rocín flaco y galgo corredor.",
        "En resolución, él se enfrascó tanto en su letura, que se le pasaban las noches leyendo de claro en claro, y los días de turbio en turbio; y así, del poco dormir y del mucho leer, se le secó el celebro, de manera que vino a perder el juicio."],
        `Miguel de Cervantes, <i>Don Quijote de la Mancha</i>, primera parte, capítulo 1 (${M.QUIJOTE.part1})`)}
      <p>O ${term('hidalgo', "nobre menor")} é pobre (as refeições consomem a maior parte da renda), tem uns ${M.QUIJOTE.age} anos e não faz nada. Vende terras de cultivo para comprar livros, lê até o cérebro secar e decide tornar-se ${term("caballero andante", 'knight-errant')}. Esfrega a armadura do bisavô, faz uma viseira de papelão, leva ${M.RENAME[0].days} dias para dar nome ao seu pangaré Rocinante e ${M.RENAME[1].days} para dar nome a si mesmo, “don Quijote de la Mancha”, e escolhe uma moça da roça, Aldonza Lorenzo, como sua dama Dulcinea del Toboso.</p>
      <p>Os capítulos 2–5 o enviam ao mundo. Uma estalagem vira castelo, prostitutas viram damas, e o estalajadeiro o arma cavaleiro numa cerimônia de brincadeira (cap. 3). Ele “resgata” o menino Andrés, que é espancado ainda pior depois que ele se vai (cap. 4), e ele próprio é espancado por um almocreve de um mercador e levado para casa no burro de um vizinho, recitando romances (cap. 5).</p>
      <p>Os termos do CED são ${term('parodia', 'parody')} e ${term('sátira', 'satire')} (o estilo cavaleiresco imitado para ser ridicularizado: “La razón de la sinrazón que a mi razón se hace…”), ${term('intertextualidad', 'intertextuality')} (Amadís de Gaula, a obra comparativa, está por toda parte) e o ${term('antihéroe', 'anti-hero')}. Até o narrador é escorregadio desde a primeira linha: ele não quer lembrar o nome da aldeia, e o nome verdadeiro do herói é Quijada, Quesada ou Quejana, “que en esto hay alguna diferencia en los autores”.</p>`,
    cam: { target: [ST.books + 0.4, 1.2, 0.4], az: -8, el: 18, dist: 30 }, lit: 'hidalgo', look: {}, scene: 'books',
    fig: "Entram livros, sai um cavaleiro",
  },
  {
    kicker: "1.D", title: "Don Quijote I.8: os moinhos de vento", sub: "uma planície, duas maneiras de ver",
    body: `
      <p class="lede">A cena mais famosa da literatura espanhola é uma discussão sobre o que está lá.</p>
      ${prose(["— Mire vuestra merced —respondió Sancho— que aquellos que allí se parecen no son gigantes, sino molinos de viento, y lo que en ellos parecen brazos son las aspas, que, volteadas del viento, hacen andar la piedra del molino.",
        "— Bien parece —respondió don Quijote— que no estás cursado en esto de las aventuras: ellos son gigantes; y si tienes miedo, quítate de ahí, y ponte en oración en el espacio que yo voy a entrar con ellos en fiera y desigual batalla."],
        "Cervantes, <i>Don Quijote</i>, primera parte, capítulo 8")}
      <p>Don Quijote vê ${M.MILLS.seen} “desaforados gigantes” com braços “de casi dos leguas”; Sancho, seu novo escudeiro, vê moinhos de vento. O diálogo coloca as duas ${term('perspectivas', "pontos de vista")} lado a lado, e o narrador deixa o leitor ver as duas: o vento gira uma pá, a lança se despedaça, o cavaleiro rola “muy maltrecho por el campo”.</p>
      <p>Observe o que acontece depois da queda. Don Quijote não abre mão da sua visão; ele explica as evidências para fora. O encantador Frestón, que roubou a sua biblioteca, “ha vuelto estos gigantes en molinos por quitarme la gloria de su vencimiento”. A realidade tem de se dobrar para caber no livro que ele tem na cabeça. Esse é o grande tema do romance, ${term("la construcción de la realidad", "a construção da realidade")}, e é por isso que <i>Don Quijote</i> pertence ao Barroco: aparência e realidade, ${term('engaño', 'deception')} e ${term('desengaño', 'disillusion')}.</p>
      <p>Sancho é o ${term('contrapunto', 'counterpoint')}: prático, faminto, um camponês que fala por provérbios. Ao longo do romance os dois trocam um pouco de lugar (a “quijotización de Sancho” e a “sanchificación de don Quijote” dos críticos), mas aqui o contraste é limpo, e a comédia depende dele.</p>
      ${essay("El episodio de los molinos opone dos perspectivas, la del caballero que impone sus libros a la realidad y la del escudero que la ve como es, y deja que el lector juzgue entre ellas.")}`,
    cam: { target: [ST.molinos + 1, 1.8, 0], az: -6, el: 16, dist: 64 }, lit: 'molinosgigantes', look: {}, scene: 'molinos',
    fig: "Moinhos ou gigantes",
  },
  {
    kicker: "1.E", title: "Don Quijote I.9: Cide Hamete Benengeli", sub: "metaficção: quem está contando esta história?",
    body: `
      <p class="lede">O capítulo 8 termina no meio do golpe: don Quijote e um escudeiro biscainho, de espadas erguidas, e o narrador para porque a sua fonte acabou. O capítulo 9 conta como o resto foi encontrado.</p>
      ${prose(["Estando yo un día en el Alcaná de Toledo, llegó un muchacho a vender unos cartapacios y papeles viejos a un sedero; y, como yo soy aficionado a leer, aunque sean los papeles rotos de las calles, llevado desta mi natural inclinación, tomé un cartapacio de los que el muchacho vendía, y vile con caracteres que conocí ser arábigos."],
        "Cervantes, <i>Don Quijote</i>, primera parte, capítulo 9")}
      <p>Um “segundo autor” compra os papéis por “${M.PRICE.paper}” (que valiam, ele admite, “${M.PRICE.worth}”), encontra um ${term('morisco', "mouro convertido ao cristianismo")} para traduzi-los por “${M.PRICE.fee}” e fica sabendo o título: <i>Historia de don Quijote de la Mancha, escrita por Cide Hamete Benengeli, historiador arábigo</i>. Daqui em diante o romance é supostamente a tradução da crônica de um historiador árabe, e o narrador avisa que os árabes são “muy propios … ser mentirosos”.</p>
      <p>Conte as molduras na figura: o leitor; o segundo autor; o tradutor; Cide Hamete; e só então a história. Isso é ${term('metaficción', 'metafiction')}: ficção que mostra como foi feita e assim lembra que é feita. Cada moldura é um possível ${term("narrador no fidedigno", "narrador não confiável")}, e a piada com os romances de cavalaria, que diziam ser manuscritos achados, vira uma pergunta real sobre quem merece confiança para dizer a verdade.</p>
      <p>O contexto cultural também importa. Em Toledo, em 1605, papéis em árabe vendidos como sucata e um tradutor morisco eram coisas do dia a dia; os mouriscos foram expulsos da Espanha em 1609–1614. Cervantes faz do autor do grande livro da Espanha um mouro, escolha sobre a qual os críticos ainda discutem (${term("las sociedades en contacto", "sociedades em contato")}).</p>`,
    cam: { target: [ST.marcos - 1.6, 1.4, 2.6], az: -18, el: 26, dist: 36 }, lit: 'marcos', look: {}, scene: 'marcos',
    fig: "Molduras dentro de molduras",
  },
  {
    kicker: "1.B", title: "Don Quijote II.74: Alonso Quijano el Bueno", sub: "o louco morre são",
    body: `
      <p class="lede">O último capítulo da segunda parte (${M.QUIJOTE.part2}) leva o cavaleiro para casa para morrer e devolve-lhe o nome.</p>
      ${prose(["— Señores —dijo don Quijote—, vámonos poco a poco, pues ya en los nidos de antaño no hay pájaros hogaño: yo fui loco, y ya soy cuerdo; fui don Quijote de la Mancha, y soy agora, como he dicho, Alonso Quijano el Bueno."],
        "Cervantes, <i>Don Quijote</i>, segunda parte, capítulo 74")}
      <p>Depois de uma febre, ele acorda “libre y claro” e amaldiçoa os livros de cavalaria; seu único arrependimento é “que este desengaño ha llegado tan tarde”. Os amigos acham que é uma nova loucura. Sansón Carrasco, que o derrotou para levá-lo para casa, pede-lhe que se faça pastor; Sancho pede-lhe que se levante e saia em aventuras. Ele faz o testamento, confessa-se e morre “tan sosegadamente y tan cristiano”.</p>
      <p>Este é o ${term('desengaño', 'disillusion')} do século inteiro num só personagem, e Cervantes se recusa a fazê-lo simplesmente feliz. A sanidade lhe custa a vida e a sua história, e o epitáfio de Sansón louva a loucura: ele conseguiu “morir cuerdo y vivir loco”. O final também responde a um rival: em 1614 um escritor que se chamava Avellaneda havia publicado uma falsa segunda parte, então o padre manda o tabelião atestar a morte, para que nenhum outro autor possa “resucitar” don Quijote. Cide Hamete pendura a pena: “Para mí sola nació don Quijote, y yo para él; él supo obrar y yo escribir”.</p>
      <p>Temas do CED: ${term("la dualidad del ser", "a dualidade do ser")} (don Quijote e Alonso Quijano), ${term("la imagen pública y la imagen privada", "imagem pública e imagem privada")} e ${term("el ser y la creación literaria", "o ser e a criação literária")}: o personagem existe porque foi escrito, e o seu autor o reivindica.</p>
      ${essay("Al recuperar su nombre, Alonso Quijano encarna el desengaño barroco, pero Cervantes deja abierta la pregunta de si es más feliz el cuerdo que muere o el loco que vivió.")}`,
    cam: { target: [ST.muerte + 0.6, 2.2, 0], az: -6, el: 14, dist: 34 }, lit: 'identidad', look: {}, scene: 'muerte',
    fig: "Don Quijote vira Alonso Quijano",
  },
  {
    kicker: "2.E", title: "El burlador de Sevilla", sub: "Don Juan, a honra e um convidado de pedra",
    body: `
      <p class="lede">Tirso de Molina (o frei Gabriel Téllez) deu à Europa o personagem de Don Juan. A peça foi impressa em ${M.BURLADOR.printed}; a autoria ainda é debatida, mas o CED e a prova nomeiam Tirso.</p>
      ${poem(["Sevilla a voces me llama", "el burlador, y el mayor", "gusto que en mí puede haber", "es burlar una mujer", "y dejarla sin honor."], "Tirso de Molina, <i>El burlador de Sevilla y convidado de piedra</i>, jornada II (don Juan)")}
      <p>É uma ${term('comedia', "peça do Século de Ouro")} em três ${term('jornadas', 'acts')}, em versos que mudam de forma conforme a cena (${term('polimetría', "muitas métricas")}: ${term('redondillas', "quartetos de oito sílabas")}, ${term('romance', "métrica de balada")}). Abre ${term("in medias res", "no meio da ação")}, num palácio escuro em Nápoles, onde Don Juan acaba de enganar a duquesa Isabela fazendo-se passar pelo noivo dela. Depois vêm Tisbea na praia de Tarragona, doña Ana de Ulloa em Sevilla (ele mata o pai dela, o comendador don Gonzalo) e Aminta na noite de núpcias em Dos Hermanas. Cada ${term('burla', "engano, sedução por fraude")} é uma promessa de casamento ou uma identidade roubada.</p>
      <p>Todo aviso recebe a mesma resposta, o ${term('estribillo', 'refrain')} da peça: “¿Tan largo me lo fiáis?”, “você me dá crédito tão longo”, ou seja, a morte e o julgamento estão longe; ele pode se arrepender depois. Seu criado Catalinón, o ${term('gracioso', "criado cômico")}, o adverte em ${term('apartes', 'asides')}. O final responde ao refrão. Don Juan zomba da estátua no túmulo de don Gonzalo e a convida para jantar; ela vem e o convida de volta. Na capela, os cantores viram o refrão contra ele (“no es justo que diga nadie / qué largo me lo fiáis / siendo tan breve el cobrarse”), a estátua lhe toma a mão, ele arde, e o seu pedido de um confessor é recusado: “Ésta es justicia de Dios, / quien tal hace, que tal pague”.</p>
      <p>O contexto é a Espanha da Contrarreforma: a honra, o status social e a doutrina de que o arrependimento não pode ser adiado para sempre. Os temas do CED são ${term("la construcción del género", 'gender')}, ${term("el machismo", 'machismo')} e ${term("el carpe diem y el memento mori", "aproveite o dia e lembre-se da morte")}; seus termos incluem ${term("falla trágica", "falha trágica")}, ${term('acotaciones', "rubricas")}, ${term('monólogo', 'monologue')}, ${term('humor', 'humour')} e ${term('ironía', 'irony')}.</p>`,
    cam: { target: [ST.burlador, 2.2, 0.6], az: 0, el: 16, dist: 44 }, lit: 'donjuan', look: {}, scene: 'burlador',
    fig: "Quatro burlas, depois o convidado de pedra",
  },
  {
    kicker: "5.B", title: "Na prova: a análise de um único texto", sub: "período, contexto, recursos e uma tese que os une",
    body: `
      <p class="lede">A questão 3 dá a você um trecho de uma obra obrigatória e ${M.EXAM.q3min} minutos. Vale ${M.EXAM.q3pct}% da prova: ${M.EXAM.q3pts} pontos, metade pelo conteúdo e metade pela língua, e você a escreve em espanhol.</p>
      <p>O enunciado tem uma forma fixa: <i>analiza cómo el texto representa las características de</i> [um período, movimento ou gênero] <i>y el contexto</i> [histórico, social o cultural] <i>de</i> [um lugar e uma época]. <i>En tu ensayo, incluye una discusión de los recursos literarios del texto que apoyan tu análisis.</i> Três coisas, sempre: uma característica, um contexto e os recursos que as sustentam. A figura reúne cada uma a partir do texto do soneto de Quevedo e as une sob uma só tese.</p>
      <p>Para um texto barroco, as características são o ${term('desengaño', 'disillusion')}, o ${term("memento mori", "lembre-se de que você vai morrer")}, o contraste entre aparência e realidade e a agudeza do ${term('conceptismo', 'conceptism')} ou o ornamento do ${term('culteranismo', 'cultism')}. O contexto é o século XVII da Espanha: um império em declínio, a Contrarreforma, um código de honra. Os recursos são os que você pode citar: ${term('enumeración', 'enumeration')}, ${term('metáfora', 'metaphor')}, ${term('hipérbaton', 'hyperbaton')}, ${term('antítesis', 'antithesis')}, ${term('gradación', 'climax')}.</p>
      <p>A nota máxima de conteúdo (5) pede que você <i>explique</i> como o texto representa tanto o período quanto o contexto, com evidências bem escolhidas e uma tese; um 4 discute os dois, mas um deles de forma fraca; um 3 é sobretudo descrição. Resumir o enredo rende pouco. Um recurso nomeado e não explicado rende pouco mais.</p>
      ${essay("En el Salmo XVII, Quevedo expresa el desengaño barroco de una España en decadencia: la enumeración de ruinas, de los muros de la patria a la espada del yo poético, convierte cada objeto en “recuerdo de la muerte”.")}`,
    cam: { target: [ST.ensayo - 2.6, 2.0, 0], az: 0, el: 12, dist: 52 }, lit: 'tesis', look: {}, scene: 'ensayo',
    fig: "Característica, contexto, recursos: uma tese",
  },
];

const turnOf = (s, key, n) => Math.min(Math.floor(n), M.STATIONS.length);
export const PLATES = {
  spain: { text: "A Espanha dos Habsburgos: a corte em Madrid, o porto de Sevilla, um império em quatro continentes.", facts: () => [['court', "Madri"], ["porto das Índias", "Sevilla"]] },
  nueva: { text: "O vice-reino da Nova Espanha, governado a partir de Ciudad de México, onde Sor Juana escreveu.", facts: () => [['capital', "Ciudad de México"]] },
  flota: { text: "A frota das Índias: de Sevilla a Veracruz, com a prata voltando para casa. A rota é um esboço.", facts: () => [['from', "Sevilla"], ['to', "Veracruz"]] },
  places: { text: "Onde as obras da unidade foram escritas e se passam.", facts: () => M.PLACES.map(p => [p.name, p.what]) },
  century: { text: "As obras da unidade na linha do tempo do século.", facts: () => M.WORKS.map(w => [`${w.y}`, `${w.who}, ${w.what}`]) },
  garcilaso: { text: "O Soneto XXIII de Garcilaso, o carpe diem renascentista: o azul marca o imperativo, “coged … el dulce fruto”.", facts: () => [['rhyme', M.RHYME.garcilaso], ['ends', "o ciclo da natureza"]] },
  gongorasonnet: { text: "O Soneto CLXVI de Góngora, a resposta barroca: o vermelho marca “goza” e o último verso.", facts: () => [['rhyme', M.RHYME.gongora], ['ends', "“en nada”"]] },
  rimas: { text: "As rimas dos quartetos, ABBA ABBA nos dois: rima consonante, todo som depois da sílaba tônica repetido.", facts: () => [["Góngora A", "cabello · llano · … · bello"], ['meter', 'endecasílabo']] },
  endings: { text: "A diferença numa só imagem: a neve de Garcilaso vai derreter; a beleza de Góngora cresce e depois é nada.", facts: () => [["Garcilaso", "mudar é o costume da natureza"], ["Góngora", "tierra, humo, polvo, sombra, nada"]] },
  dama: { text: "As quatro belezas da dama, cada uma vencendo a sua disputa num verso dos quartetos.", facts: () => M.PAIRS.map(p => [p.her, `beats ${p.thing}`]) },
  tesoros: { text: "Os quatro tesouros que ela ofusca, as metáforas fixas do retrato petrarquista.", facts: () => [["verso 11", "“oro, lilio, clavel, cristal luciente”"]] },
  gradacion: { text: "A gradación do último verso: cada palavra menos sólida que a anterior.", facts: s => { const k = Math.min(Math.floor(M.gongoraU(M.U(s, 'gongora')).fall), M.NADA.length); return [['now', k ? `en ${M.NADA[k - 1]}` : "a beleza dela, inteira"]]; } },
  endecasilabo: { text: "O último verso contado: onze sílabas quando as vogais se unem entre palavras (sinalefa), com tônica nas pares.", facts: () => [['syllables', `${M.LAST_SYL.length}`], ['stresses', M.LAST_STRESS.join(', ')]] },
  salmo: { text: "O soneto; o vermelho marca o verso de cada estação quando o eu lírico chega a ela.", facts: () => [['written', `${yr("Quevedo")}`], ['printed', `${M.QUEVEDO_PRINTED}`]] },
  muros: { text: "Os muros da pátria: “si un tiempo fuertes, ya desmoronados”. Os leitores ouvem neles o declínio da Espanha.", facts: () => [['station', "1 de 4"]] },
  campo: { text: "O campo: o sol bebe os riachos degelados, e as sombras da montanha roubam a luz.", facts: () => [['station', "2 de 4"]] },
  casa: { text: "A casa, em ruínas, e o cajado que se curva junto com o dono.", facts: () => [['station', "3 de 4"]] },
  espada: { text: "A espada, “vencida de la edad”: até a arma do soldado cede.", facts: () => [['station', "4 de 4"]] },
  speaker: { text: "A voz poética caminhando para dentro, da nação até o próprio corpo.", facts: s => [['reached', `${turnOf(s, 'quevedo', M.quevedoU(M.U(s, 'quevedo')).walk)} of ${M.STATIONS.length}`]] },
  muerte: { text: "O que cada estação soma: “recuerdo de la muerte”, o memento mori.", facts: () => M.STATIONS.map(st => [st.where, st.sign]) },
  octosilabo: { text: "Verso 1 contado: sete sons (“que a” se unem por sinalefa), mais um porque termina em sílaba tônica (verso agudo).", facts: () => [['count', '7 + 1 = 8'], ['stresses', M.LINE1_STRESS.join(', ')]] },
  balanza: { text: "O duplo padrão como uma balança: faça o que fizer, ela pende contra a mulher, até que as perguntas de Sor Juana a invertem.", facts: () => [['refuses', "“es ingrata”"], ['accepts', "“es liviana”"]] },
  hombres: { text: "Os “hombres necios”, tratados por vosotros: a causa do que condenam.", facts: () => [["a culpa deles", "“sois la ocasión”"]] },
  mujer: { text: "A mulher que eles julgam: “Opinión, ninguna gana”.", facts: () => [['retruécano', "“la que peca por la paga / o el que paga por pecar”"]] },
  estudio: { text: "A casa do fidalgo numa aldeia sem nome de La Mancha.", facts: () => [['ama', `past ${M.QUIJOTE.ama}`], ['sobrina', `under ${M.QUIJOTE.sobrina}`]] },
  libros: { text: "Os livros de cavalaria que ele vendeu terras para comprar; os vermelhos representam Amadís e Feliciano de Silva.", facts: () => [['effect', "“vino a perder el juicio”"]] },
  hidalgo: { text: "Alonso Quijano (ou Quijada, Quesada, Quejana), que se rebatiza don Quijote de la Mancha.", facts: s => [['now', M.booksU(M.U(s, 'books')).mad > 0.5 ? "don Quijote" : "o fidalgo, lendo"]] },
  armas: { text: "A armadura do bisavô, uma viseira de papelão, uma lança e o cavalo magro que ele batiza de Rocinante.", facts: () => M.RENAME.map(r => [r.to, `${r.days} dias para dar o nome`]) },
  llanura: { text: "A planície onde Don Quijote e Sancho encontram os moinhos de vento.", facts: () => [['seen', M.MILLS.seen]] },
  molinosgigantes: { text: "Um só conjunto de moinhos, duas leituras: gigantes para o cavaleiro, moinhos de vento para o escudeiro.", facts: () => [["don Quijote", "“desaforados gigantes”"], ["Sancho", "“molinos de viento”"]] },
  caballero: { text: "Don Quijote ataca o primeiro moinho; uma pá quebra sua lança e o derruba.", facts: s => [['now', M.molinosU(M.U(s, 'molinos')).fall > 0.5 ? "no chão" : 'charging']] },
  sancho: { text: "Sancho Pança em seu burro: ele vê o que realmente está ali.", facts: () => [['says', "“no eran sino molinos de viento”"]] },
  marcos: { text: "As molduras entre você e a história: o segundo autor, o tradutor, Cide Hamete e, por fim, a própria história.", facts: s => [['open', `${Math.min(Math.floor(M.marcosU(M.U(s, 'marcos')).open), M.FRAMES.length - 1)} of ${M.FRAMES.length - 1}`]] },
  lector: { text: "O leitor, fora de todas as molduras, convidado a julgá-las todas.", facts: () => [['prologue', "“desocupado lector”"]] },
  personajes: { text: "Don Quijote e o biscainho, com as espadas erguidas desde o fim do capítulo 8.", facts: () => [['resumed', "capítulo 9"]] },
  lecho: { text: "O leito de morte em II.74.", facts: () => [['died', "“muerto naturalmente”"]] },
  identidad: { text: "O cavaleiro se apaga e o homem volta: “yo fui loco, y ya soy cuerdo”.", facts: s => [['now', M.muerteU(M.U(s, 'muerte')).fade > 0.5 ? "Alonso Quijano el Bueno" : "don Quijote"]] },
  dolientes: { text: "A sobrinha, a governanta, Sancho, o padre, Sansón Carrasco e o barbeiro.", facts: () => [['epitaph', "“morir cuerdo y vivir loco”"]] },
  pluma: { text: "Cide Hamete pendura a pena para que nenhum falso historiador possa pegá-la.", facts: () => [['against', "A falsa segunda parte de Avellaneda (1614)"]] },
  escenario: { text: `Uma comedia em ${M.BURLADOR.acts} jornadas, impressa em ${M.BURLADOR.printed}.`, facts: () => [['verse', 'polimetría']] },
  victimas: { text: "As quatro mulheres que Don Juan engana, na ordem da peça.", facts: () => M.BURLAS.map(b => [b.where, b.whom]) },
  donjuan: { text: "Don Juan Tenorio: o engano como prazer, o arrependimento sempre adiado.", facts: () => [['refrain', "“¡qué largo me lo fiáis!”"]] },
  convidado: { text: "A estátua de don Gonzalo de Ulloa, o convidado de pedra que traz a justiça divina.", facts: () => [['verdict', "“quien tal hace, que tal pague”"]] },
  mesa: { text: "O jantar na capela, onde o refrão é cantado contra ele.", facts: () => [['song', "“siendo tan breve el cobrarse”"]] },
  texto: { text: "O texto que o ensaio analisa; o vermelho marca os versos citados como evidência.", facts: () => [['lines', '2, 11, 14']] },
  rasgo: { text: "Uma característica do período, movimento ou gênero.", facts: () => [['here', M.ESSAY[0].ex]] },
  contexto: { text: "O contexto histórico, social ou cultural que o enunciado indica.", facts: () => [['here', M.ESSAY[1].ex]] },
  recurso: { text: "Os recursos literários que sustentam a característica e o contexto.", facts: () => [['here', M.ESSAY[2].ex]] },
  tesis: { text: "A tese que une os três, como exige a nota máxima.", facts: () => [['scored', `${M.EXAM.q3pts} pontos: conteúdo 5, linguagem 5`]] },
};
