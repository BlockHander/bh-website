// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Public-domain poems (Lorca's 1928 romance, Storni's 1919 poem) are
// quoted whole from the first editions named in model.js. The copyrighted works of the unit (La casa de Bernarda Alba,
// Dragún, Neruda, Guillén, Morejón, Julia de Burgos) are described in Atlas's own words, with at most one line quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/pt/js/speech.js';

const poem = (lines, src) => {
  let gap = false; const li = [];
  for (const l of lines) { if (l === '') { gap = true; continue; } li.push(`<li${gap ? ' style="margin-top: .9em"' : ''}>${l}</li>`); gap = false; }
  return `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${li.join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
};
// a model sentence for an answer, in Spanish as the exam asks
const essay = t => `<p style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Teatro y poesía del siglo XX", sub: "o palco, o romance e o eu dividido",
    body: `
      <p class="lede">A unidade 6 do curso reúne oito obras escritas entre ${W.storni.year} e ${W.morejon.year}, de Madri e Granada a Havana, San Juan e Buenos Aires: duas peças de teatro e seis poemas. Vêm de um século de vanguardas, guerra civil, ditadura e revolução.</p>
      <p>A figura percorre o século ao longo de uma linha e marca cada obra onde foi escrita. Na Espanha, os poetas da década de 1920 (mais tarde chamados de <i>Generación del 27</i>) uniram formas espanholas antigas, como o romance, às imagens surpreendentes da vanguarda (<i>las vanguardias</i>). Federico García Lorca foi um deles. A Guerra Civil Espanhola (${M.WAR[0]}–${M.WAR[1]}) pôs fim a esse mundo: Lorca foi fuzilado perto de Granada em ${M.LORCA_DIED}, semanas depois de terminar <i>La casa de Bernarda Alba</i>. No Caribe, Nicolás Guillén e, mais tarde, Nancy Morejón escreveram a metade africana da história cubana em sua poesia; em ${M.REVOLUTION}, a Revolução Cubana tomou o poder. Poetas mulheres (Alfonsina Storni na Argentina, Julia de Burgos em Porto Rico) questionaram os papéis que suas sociedades escreviam para elas.</p>
      <p>As obras da lista obrigatória: <i>La casa de Bernarda Alba</i> e “Prendimiento de Antoñito el Camborio en el camino de Sevilla”, de Lorca; <i>El hombre que se convirtió en perro</i>, de Osvaldo Dragún; “Walking around”, de Pablo Neruda; “Balada de los dos abuelos”, de Guillén; “Mujer negra”, de Morejón; “A Julia de Burgos”, de Burgos; “Peso ancestral”, de Storni.</p>
      <p>Os temas que as atravessam são os do CED: <i>la construcción del género</i> (a construção do gênero) e <i>el sistema patriarcal</i>; <i>las sociedades en contacto</i> (sociedades em contato); <i>las relaciones de poder</i> (poder); <i>la dualidad del ser</i> (o eu dividido). As peças trazem seus próprios termos: <i>acotaciones</i> (rubricas), <i>público</i> (plateia), <i>acto</i>, <i>tragedia</i>, <i>las tres unidades</i> (as três unidades).</p>`,
    cam: { target: [ST.map - 1, 0, 4], az: 0, el: 58, dist: 92 }, lit: 'works', look: {}, scene: 'map',
    fig: "Oito obras no mapa e no século",
  },
  {
    kicker: "2.E", title: "La casa de Bernarda Alba", sub: "uma casa de mulheres, o domínio de uma mãe e o preço da honra",
    body: `
      <p class="lede">Lorca terminou <i>La casa de Bernarda Alba</i>, uma tragédia em ${M.ACTS} atos com o subtítulo “drama de mujeres en los pueblos de España”, em junho de ${M.LORCA_DIED}, dois meses antes de ser morto. Foi encenada pela primeira vez em Buenos Aires, em ${M.PREMIERE}. (A peça ainda está sob direitos autorais, por isso é descrita aqui, não citada.)</p>
      <p>O enredo é simples. Depois do funeral de seu segundo marido, Bernarda, de ${M.BERNARDA_AGE} anos, tranca a si mesma e as cinco filhas solteiras dentro de casa por ${M.MOURNING_YEARS} anos de luto (<i>luto</i>). A mais velha, Angustias (${M.DAUGHTERS[0][1]}), herdou dinheiro do pai, por isso Pepe el Romano, um jovem do povoado, vai se casar com ela. Mas ele corteja a mais nova, Adela (${M.DAUGHTERS[4][1]}), à janela, à noite. Martirio, que também o ama, observa. Quando Adela desafia a mãe e quebra a bengala dela, Bernarda atira em Pepe; Martirio diz que ele morreu; Adela se enforca. Bernarda manda que a filha seja vestida de virgem e encerra a peça exigindo silêncio.</p>
      <p>Leia como teatro. O <b>cenário</b> nunca muda: uma casa, suas paredes brancas, suas janelas gradeadas. Lorca se mantém próximo das <i>tres unidades</i> (um lugar, um curto período de tempo, uma ação), de modo que a plateia fica trancada com as mulheres. Os homens nunca aparecem: Pepe el Romano é só comentado, uma presença do outro lado das paredes. As rubricas (<i>acotaciones</i>) e os objetos viram <b>símbolos</b>: a bengala de Bernarda (<i>el bastón</i>) para sua autoridade, o vestido verde de Adela para o desejo e o desafio, o garanhão que coiceia as paredes no Ato III para a paixão que a casa não consegue conter.</p>
      <p>Os temas são <i>sistema patriarcal</i> e <i>construcción del género</i>, do CED: uma mulher faz cumprir as regras de um código masculino de honra sobre as próprias filhas e se importa acima de tudo com o que os vizinhos vão dizer (<i>la imagen pública y la imagen privada</i>). Sua <i>falla trágica</i> (falha trágica) é o orgulho de Bernarda; sua última palavra é a ordem dela: “¡Silencio!”</p>
      ${essay("En <i>La casa de Bernarda Alba</i>, Lorca convierte la casa cerrada en el símbolo de una sociedad que sacrifica el deseo de las mujeres a la apariencia del honor.")}`,
    cam: { target: [ST.house, 1.8, 0], az: -6, el: 22, dist: 40 }, lit: 'bernarda', look: {}, scene: 'house',
    fig: "A casa branca e a filha à porta",
  },
  {
    kicker: "1.E", title: "El hombre que se convirtió en perro", sub: "a história de Dragún para atores: a pobreza que transforma um homem em cachorro",
    body: `
      <p class="lede">O dramaturgo argentino Osvaldo Dragún escreveu <i>El hombre que se convirtió en perro</i> como uma de suas <i>Historias para ser contadas</i> (${W.dragun.year}), peças curtas “para serem contadas”. (Sob direitos autorais: descrita aqui.)</p>
      <p>A primeira coisa a ver é a forma. Há ${M.ACTORS} intérpretes, três atores e uma atriz; eles entram num palco vazio e dizem à plateia que vão contar uma história. Fazem todos os papéis entre si, trocando de personagem diante de nós: o homem, a esposa, os chefes, o vigia noturno, os narradores. Nada finge ser real. Os termos do CED aqui são <i>personaje</i>, <i>ambiente</i>, <i>acotaciones</i>, <i>público</i>, <i>diálogo</i>, <i>ironía</i>, <i>sátira</i> e <i>hipérbole</i>.</p>
      <p>A história: um homem procura trabalho e não acha, até que uma fábrica lhe oferece o emprego de seu cão de guarda, que morreu. Ele aceita, porque a família precisa do dinheiro, e ainda assim paga pouco demais para viver. Dorme no canil, acostuma-se com ossos, aprende a andar de quatro e a latir e, pouco a pouco, deixa de conseguir ser qualquer outra coisa. No fim, não consegue encarar a esposa grávida e foge latindo.</p>
      <p>A peça pertence ao <b>teatro do absurdo</b> (<i>teatro del absurdo</i>): um acontecimento impossível contado com uma lógica seca e cotidiana. O exagero (<i>hipérbole</i>) é o ponto. Virar cachorro de verdade é como Dragún mostra o que um trabalho degradante e o medo da pobreza fazem a uma pessoa. A cortesia dos chefes é <i>ironía</i>; o conjunto é <i>sátira</i> de uma sociedade que valoriza o trabalho acima do trabalhador. O CED a emparelha com os temas de <i>las divisiones socioeconómicas</i> e <i>las relaciones de poder</i> e a compara com <i>Lazarillo de Tormes</i>, outra história de fome e de amos.</p>
      ${essay("Dragún usa la hipérbole del teatro del absurdo para mostrar que un trabajo degradante puede quitarle a un hombre su humanidad.")}`,
    cam: { target: [ST.dog, 1.6, 0], az: -8, el: 20, dist: 36 }, lit: 'man', look: {}, scene: 'dog',
    fig: "Um homem, um canil e os atores que o contam",
  },
  {
    kicker: "1.B", title: "Prendimiento de Antoñito el Camborio", sub: "o romance cigano de Lorca: um homem orgulhoso preso na estrada",
    body: `
      <p class="lede">O <i>Romancero gitano</i> (${W.lorca1.year}) reconta a história dos ciganos andaluzes (<i>gitanos</i>) na antiga forma do <i>romance</i>, com imagens que nenhum cantor medieval teria feito. Este, dedicado à atriz Margarita Xirgu, conta uma prisão.</p>
      ${poem(M.ROMANCE, "Federico García Lorca, “Prendimiento de Antoñito el Camborio en el camino de Sevilla”, <i>Romancero gitano</i> (1928)")}
      <p>A história é a de um <i>romance</i>: começa no meio (<i>in medias res</i>), na estrada, com um nome, uma família (“hijo y nieto de Camborios”) e uma vara de vime. Antonio é elegante, ocioso e orgulhoso: joga limões no rio até a água ficar dourada. Então, “bajo las ramas de un olmo”, a Guarda Civil rural o leva “codo con codo”, de braços atados. Quando ele volta ao poema, está “sin vara de mimbre / entre los cinco tricornios”.</p>
      <p>Quem fala a terceira seção fica em aberto: a Guarda zombando dele, a voz de seu povo ou o poeta. Seja como for, acusa Antonio de não ser um verdadeiro Camborio, que teria lutado (“una fuente / de sangre con cinco chorros”). “¡Se acabaron los gitanos / que iban por el monte solos!” lamenta um mundo mais livre e mais antigo; as facas “tiritando bajo el polvo” são sua coragem perdida.</p>
      <p>O tema é <i>las relaciones de poder</i> e <i>las sociedades en contacto</i>, do CED: o Estado, em seus chapéus de três pontas, contra um povo marginal. O final o diz com ironia: os guardas “beben limonada todos”, enquanto o céu “reluce / como la grupa de un potro”, tão livre quanto Antonio não é.</p>
      ${essay("Lorca enfrenta la libertad orgullosa del gitano con el orden de la Guardia Civil, y la detención de Antonio se vuelve la derrota de todo un pueblo.")}`,
    cam: { target: [ST.road, 1.2, 0], az: -6, el: 26, dist: 50 }, lit: 'antonio', look: {}, scene: 'road',
    fig: "A estrada para Sevilha, o olmo e cinco guardas",
  },
  {
    kicker: "1.C", title: "O romance e seu som", sub: "oito sílabas e um só som vocálico em todos os versos pares",
    body: `
      <p class="lede">Um <i>romance</i> é um poema de qualquer extensão em octossílabos (<i>versos octosílabos</i>), com <i>rima asonante</i> (assonância: as mesmas vogais a partir da última tônica) nos versos pares e os ímpares livres (<i>verso blanco</i>). É a forma popular mais antiga da Espanha, a do “Romance de la pérdida de Alhama” medieval (Unidade 1).</p>
      <p><b>Conte as sílabas</b> como a figura faz. “${M.OCTO.syl.join('-')}”: ${M.OCTO.syl.length}. O último acento cai na ${M.OCTO.stress}ª sílaba, “-re-”, então o verso é <i>llano</i> e conta como está escrito. “${M.OCTO2.syl.join('-')}” também tem ${M.OCTO2.syl.length}, porque “-jo y” se unem numa só sílaba: uma <i>sinalefa</i> (duas vogais na fronteira entre palavras soam como uma).</p>
      <p><b>Ouça a assonância.</b> Os versos pares terminam em Camborios, toros, garboso, ojos, redondos, oro, olmo, codo: todos com ó tônico e depois o (${M.ASSONANCE}). O poema mantém esse som até sua última palavra, “potro”. Os versos ímpares (Heredia, mimbre, luna, bucles) não rimam em nada.</p>
      <p>Por que importa para a análise: a batida constante de oito sílabas e o ó-o que volta dão ao poema o som de um velho romance cantado em voz alta (<i>la tradición oral</i>), enquanto suas imagens são novas: um homem “moreno de verde luna”, uma tarde “colgada a un hombro”. Essa mistura de forma popular e metáfora de vanguarda é a marca de Lorca e uma pista em qualquer questão que peça para nomear o período.</p>
      <p>Outros termos do CED para este poema: <i>voz poética</i> (quem fala), <i>símbolo</i>, <i>imagen</i>, <i>alusión</i>, <i>ambigüedad</i> (quem zomba de Antonio?), <i>verosimilitud</i>.</p>`,
    cam: { target: [ST.meter - 1.5, 3.2, 0], az: 0, el: 6, dist: 40 }, lit: 'count', look: {}, scene: 'meter',
    fig: "Contando o octossílabo; ligando a assonância",
  },
  {
    kicker: "1.F", title: "Walking around", sub: "Neruda: um homem cansado de ser homem",
    body: `
      <p class="lede">Pablo Neruda, do Chile, escreveu “Walking around” (em <i>Residencia en la tierra</i>, Madri, ${W.neruda.year}) nos anos em que era cônsul no exterior. O poema está sob direitos autorais; seu famoso primeiro verso é “Sucede que me canso de ser hombre.”</p>
      <p>Quem fala caminha por uma cidade: entra em alfaiatarias e cinemas, passa por barbearias, hospitais, lojas de ortopedia, portas e janelas. Nada do que vê é belo e nada lhe pertence: a cidade aparece como uma lista de coisas à venda e de corpos e roupas sem gente dentro. Ele deseja violência e fuga, e as imagens ficam mais perturbadoras à medida que ele anda.</p>
      <p>Os recursos fazem a alienação ser sentida. <b>Verso livre</b> (<i>verso libre</i>): versos longos e sem rima que se movem como uma caminhada cansada. <b>Anáfora</b> (<i>anáfora</i>): verso após verso abre com o mesmo “Sucede que…”, de modo que o poema não para de recomeçar e não chega a lugar nenhum. <b>Enumeração</b> (<i>enumeración</i>) sem conjunções (<i>asíndeton</i>) ou com conjunções demais (<i>polisíndeton</i>), empilhando coisas. <b>Imagens surreais</b> (<i>imágenes</i>) do corpo em pedaços, que mostram um eu se desfazendo na cidade moderna.</p>
      <p>O tema do CED é <i>la dualidad del ser</i> e <i>la construcción de la realidad</i>: o eu como um estranho em seu próprio corpo e em sua própria cidade. O título em inglês é, em si, uma pista: quem fala é um estrangeiro, vagando sem propósito.</p>
      ${essay("En “Walking around”, la anáfora y la enumeración convierten el paseo por la ciudad en una experiencia de alienación.")}`,
    cam: { target: [ST.city - 2, 1.6, 0], az: -10, el: 26, dist: 48 }, lit: 'walker', look: {}, scene: 'city',
    fig: "Um homem andando por uma rua de lojas",
  },
  {
    kicker: "2.A", title: "Guillén e Morejón: o africano em Cuba", sub: "dois avôs e uma mulher que atravessa os séculos",
    body: `
      <p class="lede">Dois poemas cubanos põem as raízes africanas do Caribe no centro de sua história. Ambos estão sob direitos autorais, por isso são descritos aqui.</p>
      <p><b>Nicolás Guillén, “Balada de los dos abuelos” (${W.guillen.year}).</b> Abre com “Sombras que sólo yo veo”: quem fala é acompanhado por dois avôs, um africano e um espanhol. Cada um é desenhado com suas próprias imagens (o tambor, a selva e as correntes do navio negreiro para um; a armadura, o ouro e o comércio para o outro) e sua própria dor. O poema vai da história de conquista e escravidão deles ao momento em que quem fala os reúne, e eles se abraçam e cantam. O <i>mestizaje</i> de Cuba (sua herança africana e espanhola misturada) torna-se uma única pessoa viva. Recursos: <i>estribillo</i> (refrão), <i>aliteración</i> e <i>elementos auditivos</i> (os sons dos tambores), <i>gradación</i>.</p>
      <p><b>Nancy Morejón, “Mujer negra” (${W.morejon.year}).</b> Seu primeiro verso, “Todavía huelo la espuma del mar que me hicieron atravesar”, inicia uma história contada por um só “yo” que fala por gerações de mulheres negras: levada através do Atlântico, escravizada, fugindo (<i>cimarrona</i>) para os povoados livres nas colinas, lutando nas guerras de independência e, por fim, descendo da Sierra com a Revolução. A voz que era propriedade de outros termina como dona de sua própria terra e história. Recursos: <i>verso libre</i>, <i>gradación</i>, a voz como uma mulher e como muitas.</p>
      <p>O CED os agrupa sob <i>las sociedades en contacto</i> e <i>el tiempo y el espacio</i>. Numa comparação, observe a voz (um neto que une dois ancestrais; uma mulher que <i>é</i> seus ancestrais) e o tempo (um encontro fora da história; uma marcha através dela).</p>`,
    cam: { target: [ST.abuelos - 0.5, 1.8, 0], az: -4, el: 20, dist: 58 }, lit: 'woman', look: {}, scene: 'abuelos',
    fig: "Dois avôs se encontram; uma mulher sobe a sua história",
  },
  {
    kicker: "1.D", title: "A Julia de Burgos", sub: "a poeta fala com seu outro eu",
    body: `
      <p class="lede">Julia de Burgos, de Porto Rico, publicou “A Julia de Burgos” em <i>Poema en veinte surcos</i> (${W.burgos.year}). Está sob direitos autorais; seu primeiro verso é “Ya las gentes murmuran que yo soy tu enemiga”.</p>
      <p>O poema é uma divisão dentro de uma só pessoa, o que o CED chama de <i>desdoblamiento</i> (desdobramento). O título nomeia a poeta, e quem fala se dirige a “tú”: a Julia de Burgos que a sociedade vê e aprova, uma dama decente, uma esposa que pertence ao marido, vestida e pintada para os outros, governada pelo que as pessoas vão dizer. Quem fala, “yo”, é seu verdadeiro eu, a poeta: livre, sem dono, feita de sentimento e pensamento.</p>
      <p>A estrutura é uma longa <b>antítese</b> (<i>yuxtaposición</i> de opostos): quase todo verso opõe um “tú eres…” a um “yo…”. As imagens opõem uma boneca social fria, frisada e pintada, a um eu nu e ardente. No fim, as duas não podem mais viver juntas, e quem fala imagina a multidão se erguendo e ela mesma marchando com ela, enquanto “tú” fica para trás.</p>
      <p>Temas: <i>la dualidad del ser</i>, <i>la construcción del género</i> e <i>el sistema patriarcal</i>. O tom (<i>tono</i>) é desafiador e desdenhoso com “tú”. O CED compara o poema com “Hombres necios”, de Sor Juana (Unidade 3), “Peso ancestral”, de Storni, e “Borges y yo”, de Borges (Unidade 7), outro eu dividido em dois.</p>
      ${essay("Mediante el desdoblamiento del yo y el tú, Julia de Burgos separa la mujer que la sociedad exige de la poeta que ella elige ser.")}`,
    cam: { target: [ST.mirror, 1.6, 0], az: 0, el: 16, dist: 32 }, lit: 'self', look: {}, scene: 'mirror',
    fig: "“Yo” e “tú”, através do espelho",
  },
  {
    kicker: "1.E", title: "Peso ancestral", sub: "Storni: a lágrima de um homem que não deve chorar",
    body: `
      <p class="lede">Alfonsina Storni, nascida na Suíça e criada na Argentina, publicou “Peso ancestral” em <i>Irremediablemente…</i> (${W.storni.year}). Tem três estrofes curtas.</p>
      ${poem(M.PESO, "Alfonsina Storni, “Peso ancestral”, <i>Irremediablemente…</i> (Buenos Aires, 1919)")}
      ${listen(M.PESO.filter(l => l).map(l => ['A', l]), { lang: 'es-AR', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p>O poema é uma <i>apóstrofe</i>: quem fala, uma mulher, conversa com “tú”, um homem. Ele lhe diz que os homens de sua família nunca choraram (“Eran de acero”) e, enquanto diz isso, chora. Sua única lágrima cai na boca dela, e é o pior veneno que ela já bebeu, de um copo tão pequeno. Na última estrofe, ela entende o que engoliu: “Dolor de siglos”, a dor de todas as gerações de homens proibidos de sentir e das mulheres que a suportaram com eles. Sua alma não consegue carregar “Todo su peso”.</p>
      <p>A forma carrega o sentido. Três versos de onze sílabas (<i>endecasílabos</i>: “${M.ENDECA.syl.join('-')}”) e depois um verso curto de cinco (“${M.QUEBRADO.syl.join('-')}”), um <i>pie quebrado</i> (pé quebrado) que fecha cada estrofe com um golpe: “Eran de acero.” “Así pequeño.” “Todo su peso.” Os versos pares compartilham a assonância é-o (abuelo, acero; veneno, pequeño; beberlo, peso). O repetido “Tú me dijiste” é anáfora; a lágrima é o <b>símbolo</b> do poema para um código de masculinidade herdado.</p>
      <p>Temas: <i>la construcción del género</i> e <i>el sistema patriarcal</i>, aqui mostrados ferindo os dois sexos; <i>perspectiva</i>: o orgulho do homem é visto através da mulher que o paga. O título diz que o peso é ancestral: herdado, não escolhido.</p>
      ${essay("En “Peso ancestral”, Storni convierte una sola lágrima en el símbolo de un dolor heredado por los hombres y soportado por las mujeres.")}`,
    cam: { target: [ST.tear - 3.4, 2.2, 0], az: -4, el: 12, dist: 48 }, lit: 'tear', look: {}, scene: 'tear',
    fig: "Homens de aço, uma lágrima, o peso dos séculos",
  },
  {
    kicker: "2.C", title: "Na prova: a explicação do texto", sub: "nomeie o autor e o período; explique o tema",
    body: `
      <p class="lede">A questão dissertativa 1 (cerca de ${M.EXAM.q1Min} minutos, ${M.EXAM.q1Pct}% da nota, ${M.EXAM.q1Pts} pontos) dá a você um trecho de uma obra obrigatória, sem título nem autor. Em um parágrafo, em espanhol, você identifica o autor e o período e explica como um tema indicado se desenvolve no trecho e na obra como um todo.</p>
      <p>Tome a terceira seção de “Prendimiento” como a figura faz. <b>Pistas de forma</b>: octossílabos e assonância ó-o nos versos pares, portanto um <i>romance</i>. <b>Pistas de mundo</b>: gitanos, a Guardia Civil, Sevilha. <b>Pistas de estilo</b>: uma faca que estremece, um céu como o dorso de um potro: imagens de vanguarda numa forma popular. Juntas, apontam para Lorca e o <i>Romancero gitano</i>, ${W.lorca1.year}: as vanguardas, a <i>Generación del 27</i>. (As diretrizes de 2025 aceitam qualquer nomeação correta do período, como “siglo XX” ou o movimento.)</p>
      <p>Depois o <b>tema</b>, por exemplo <i>las relaciones de poder</i>: mostre-o no trecho (Antonio “sin vara de mimbre / entre los cinco tricornios”; a provocação de que ele não é um verdadeiro Camborio) e depois ligue-o ao poema inteiro (a prisão no começo, o cárcere e a limonada dos guardas no fim).</p>
      <p>Pontuação (2025): conteúdo de 1 a 3 e língua de 1 a 3. Um 3 em conteúdo explica o desenvolvimento do tema com evidência pertinente e nomeia corretamente o período; um 2 nomeia um dos dois, autor ou período, e discute o tema com alguma evidência; um 1 apenas menciona o tema. A língua é avaliada pelo vocabulário, pela gramática e pelos acentos.</p>
      ${essay("El fragmento pertenece al “Prendimiento de Antoñito el Camborio” de Federico García Lorca, del <i>Romancero gitano</i> (1928), época de las vanguardias. El tema de las relaciones de poder se desarrolla cuando Antonio, que antes iba libre “con una vara de mimbre”, aparece “entre los cinco tricornios”: la Guardia Civil le quita su libertad y su orgullo. La voz que lo acusa de no ser “legítimo Camborio” muestra que la derrota es de todo un pueblo, y al final de la obra los guardias “beben limonada” mientras él queda en el calabozo.")}`,
    cam: { target: [ST.explain - 1, 1.8, 0], az: -4, el: 12, dist: 44 }, lit: 'period', look: {}, scene: 'explain',
    fig: "Pistas, depois período e autor, depois o tema",
  },
];

const now = (s, key, f) => f(M.U(s, key));
export const PLATES = {
  land: { text: "A Espanha e as Américas, de Granada a Buenos Aires: os lugares onde as obras da unidade foram escritas.", facts: () => [['works', `${M.WORKS.length}`], ['span', `${M.WORKS[0].year}–${M.WORKS.at(-1).year}`]] },
  war: { text: `A Guerra Civil Espanhola (${M.WAR[0]}–${M.WAR[1]}): Lorca foi fuzilado perto de Granada em suas primeiras semanas, em ${M.LORCA_DIED}.`, facts: () => [['began', `${M.WAR[0]}`], ['ended', `${M.WAR[1]}`]] },
  revolution: { text: `A Revolução Cubana tomou o poder em ${M.REVOLUTION}; “Mujer negra”, de Morejón, termina com ela.`, facts: () => [['from', `${M.REVOLUTION}`]] },
  works: { text: "Cada marcador uma obra, surgindo no ano em que foi publicada ou concluída.", facts: s => { const y = M.mapYear(M.U(s, 'map')); const w = [...M.WORKS].reverse().find(x => x.year <= y); return [['year', `${Math.round(y)}`], ['latest', w ? `${w.who}, ${w.what}` : '—']]; } },
  century: { text: `O século, ${M.ERA.from}–${M.ERA.to}: a guerra espanhola (vermelho) e Cuba depois da Revolução (azul).`, facts: () => [['war', `${M.WAR[0]}–${M.WAR[1]}`], ['revolution', `${M.REVOLUTION}`]] },
  house: { text: "Um só cenário para a peça inteira: um cômodo da casa de Bernarda, paredes brancas, portas e janelas gradeadas fechadas para a rua.", facts: () => [['acts', `${M.ACTS}`], ['unities', "um lugar, pouco tempo, uma ação"]] },
  pepe: { text: "Pepe el Romano, noivo de Angustias por causa do dinheiro dela, cortejando Adela à noite: nunca está no palco.", facts: () => [['seen', 'never']] },
  bernarda: { text: `Bernarda, ${M.BERNARDA_AGE}: governa com sua bengala e teme acima de tudo o que a aldeia vai dizer.`, facts: s => [['mourning', `${M.MOURNING_YEARS} years`], ['now', now(s, 'house', u => M.houseU(u).turn > 0.5 ? "voltando-se para Adela" : 'watching')]] },
  daughters: { text: "Angustias, Magdalena, Amelia e Martirio, mantidas dentro de casa, de luto.", facts: () => M.DAUGHTERS.slice(0, 4).map(([n, a]) => [n, `${a}`]) },
  adela: { text: `Adela, ${M.DAUGHTERS[4][1]}: o vestido verde, a janela, a bengala quebrada; ela não aceita ficar trancada.`, facts: s => [['now', now(s, 'house', u => M.houseU(u).go > 0.5 ? "à porta" : "com suas irmãs")]] },
  stage: { text: "Um palco vazio: nada finge ser real. Os atores dizem à plateia que vão contar uma história.", facts: () => [['performers', `${M.ACTORS}`]] },
  actors: { text: "Os outros intérpretes fazem todos os demais: chefes, a esposa, um vigia, os narradores.", facts: () => [["papéis cada um", 'several']] },
  man: { text: "O homem (Ator 1): sem emprego, aceita o trabalho do cão de guarda morto e se torna ele.", facts: s => [['now', now(s, 'dog', u => M.dogU(u).fall > 0.8 ? "de quatro" : M.dogU(u).fall > 0.3 ? 'stooping' : "um homem")]] },
  kennel: { text: "O canil (la casilla) onde ele deve dormir: a casa do emprego se torna a dele.", facts: () => [['device', "hipérbole, ironía"]] },
  road: { text: "A estrada para Sevilha pelos olivais, o rio que ficou dourado, o olmo onde ele é preso.", facts: () => [['destination', "“a ver los toros”"]] },
  antonio: { text: "Antonio Torres Heredia, “hijo y nieto de Camborios”: orgulhoso, elegante e preso sem lutar.", facts: s => [['now', now(s, 'road', u => M.roadU(u).guards > 0.5 ? "“sin vara de mimbre”" : 'free')]] },
  guards: { text: `A Guardia Civil: ${M.GUARDS} chapéus de três pontas, o poder do Estado nas estradas rurais.`, facts: () => [['count', `${M.GUARDS}`]] },
  romance: { text: "Os 16 primeiros versos do romance como barras; em azul: os versos pares, que carregam a assonância.", facts: () => [['lines', `${M.ROMANCE.filter(l => l).length}`], ['meter', 'octosílabo']] },
  ties: { text: `Rima asonante em ${M.ASSONANCE}: todo verso par, até a última palavra do poema.`, facts: () => M.EVEN.slice(0, 4).map(i => [`line ${i + 1}`, M.ROMANCE[i].replace(/[,.]$/, '').split(' ').at(-1)]) },
  count: { text: "Dois versos contados, sílaba por sílaba; em vermelho: o último acento, na 7ª.", facts: () => [["verso 1", M.OCTO.syl.join('-')], ["verso 2", M.OCTO2.syl.join('-') + ' (sinalefa)']] },
  street: { text: "A cidade como um catálogo de lojas e serviços: um mundo de coisas, nenhuma delas dele.", facts: () => [["lojas desenhadas", `${M.SHOPS * 2}`]] },
  walker: { text: "Quem fala caminhando, cansado “de ser hombre”, menor a cada passo.", facts: s => [['walked', `${Math.round(100 * M.cityU(M.U(s, 'city')).walk)}%`]] },
  anaphora: { text: "Anáfora: a mesma abertura, de novo e de novo, de modo que o poema não para de recomeçar.", facts: () => [['device', 'anáfora']] },
  grandfathers: { text: "Os dois avôs de Guillén, africano e espanhol, se encontrando no neto.", facts: () => [['theme', "las sociedades en contacto"]] },
  poet: { text: "Quem fala, o único que vê as duas sombras e as reúne.", facts: () => [['voice', "o neto"]] },
  woman: { text: "O “yo” de Morejón: uma mulher que é muitas, subindo pela história de Cuba.", facts: s => { const k = Math.min(Math.floor(M.abuelosU(M.U(s, 'abuelos')).climb), M.STEPS.length - 1); return [['now', M.STEPS[k]]]; } },
  glass: { text: "O espelho: desdoblamiento, uma mulher dividida em duas.", facts: () => [['device', 'desdoblamiento']] },
  public: { text: "“Tú”: a Julia de Burgos que os outros veem, presa ao marido, à família e à sociedade.", facts: () => [["tom em relação a ela", 'scorn']] },
  self: { text: "“Yo”: a poeta, o verdadeiro eu, que fala o poema.", facts: () => [["pertence a", "ninguém"]] },
  peso: { text: "O poema como barras; em azul: os quartos versos curtos (pie quebrado) que fecham cada estrofe.", facts: () => [['stanzas', `${M.STANZAS}`], ['lines', '11, 11, 11, 5']] },
  ancestors: { text: "O pai, o avô, os homens da linhagem: “Eran de acero.”", facts: () => [['cried', 'never']] },
  tu: { text: "“Tú”: o homem que se gaba de que seus homens nunca choram e chora ao dizê-lo.", facts: () => [["interpelado como", 'apóstrofe']] },
  speaker: { text: "Quem fala: ela bebe a lágrima e entende “Dolor de siglos”.", facts: s => [['now', now(s, 'tear', u => M.tearU(u).weigh > 0.5 ? "carregando seu peso" : "recebendo a lágrima")]] },
  tear: { text: "A lágrima: uma gota, o símbolo do poema para a dor herdada.", facts: () => [['size', "“Así pequeño”"], ['weight', "“Todo su peso”"]] },
  excerpt: { text: "Um trecho do tipo que a questão 1 dá: a prisão, sem título nem autor.", facts: () => [['lines', '14']] },
  clues: { text: "Três pistas: a forma do romance, o mundo dos gitanos e dos guardas, a imagem de vanguarda.", facts: () => [['count', `${M.CLUES}`]] },
  period: { text: `Período e autor: Lorca, Romancero gitano (${W.lorca1.year}), as vanguardas.`, facts: () => [['scored', "conteúdo 1–3"]] },
  theme: { text: "O tema, explicado no trecho e na obra inteira.", facts: () => [['e.g.', "las relaciones de poder"]] },
};
