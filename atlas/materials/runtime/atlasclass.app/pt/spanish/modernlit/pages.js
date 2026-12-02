// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every number comes from model.js. Public-domain texts are copied from es.wikisource (the URL beside each);
// San Manuel Bueno, mártir (1931) is still under US copyright, so it is described, not quoted (the one line given is the
// Apostles' Creed, which the novel's villagers recite). Explanations in English; quotations and terms in Spanish.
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
const es = t => `<i lang="es">${t}</i>`;
const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));

// Darío, “A Roosevelt”, Cantos de vida y esperanza (1905), as in the Madrid edition of 1918 (its punctuation kept):
// https://es.wikisource.org/wiki/A_Roosevelt
const ROOSEVELT = ["Es con voz de la Biblia, o verso de Walt Whitman,", "que habría que llegar hasta ti, Cazador!", "Primitivo y moderno, sencillo y complicado,", "con un algo de Washington y cuatro de Nemrod!", "Eres los Estados Unidos,", "eres el futuro invasor", "de la América ingenua que tiene sangre indígena,", "que aun reza a Jesucristo y aun habla en español."];
// a listening passage written for Atlas: a short talk on Modernismo, by a (fictional) Mexican professor
const LECTURE = [['A', "El modernismo nació en América, no en España. En 1888 el nicaragüense Rubén Darío publicó en Chile un libro breve, Azul, y con él cambió la manera de escribir en nuestra lengua. Los modernistas buscaban la música del verso, los colores, los perfumes, los cisnes y las princesas de tierras lejanas. Pero no todo era evasión. Después de 1898, cuando los Estados Unidos entraron en Cuba y Puerto Rico, el mismo Darío escribió poemas sobre el destino de la América hispana, como “A Roosevelt”. En España, ese mismo año de derrota hizo que un grupo de escritores, la llamada Generación del 98, mirara hacia adentro: hacia Castilla, hacia la fe y hacia la identidad del país."]];

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "La Generación del 98 y el Modernismo", sub: "um império perdido, um novo continente de letras",
    body: `
      <p class="lede">Em ${M.WAR.start}, a Espanha perdeu uma guerra curta contra os Estados Unidos e, com ela, o que restava de seu império: pelo Tratado de Paris, cedeu ${M.WAR.lost.join(', ')}. Os espanhóis chamaram o episódio simplesmente de “el Desastre”.</p>
      <p>Escritores dos dois lados do Atlântico responderam naquele ano. Na Espanha, um grupo mais tarde chamado de ${es("Generación del 98")} voltou-se para dentro, perguntando o que era a Espanha, em que acreditava e o que restava dela. Na América espanhola, onde uma nova poesia chamada ${es("Modernismo")} havia começado uma década antes, os escritores perguntaram o que era a sua própria América e o que ela devia à potência em ascensão ao norte, ou o que temia dela.</p>
      <p>A figura mapeia a unidade: a Espanha em azul; em vermelho, Cuba e Porto Rico, perdidas em ${M.WAR.treaty} (as Filipinas e Guam ficam fora deste mapa); e os lugares de onde vêm as cinco obras obrigatórias. José Martí escreveu em Cuba e no exílio em Nova York; Rubén Darío nasceu na Nicarágua; Antonio Machado e Miguel de Unamuno escreveram em Castela; Horacio Quiroga, nascido no Uruguai, ambientou seus contos na selva de Misiones, na Argentina.</p>
      <p>As leituras obrigatórias são o ensaio “Nuestra América” (${W.marti.y}), de Martí, o poema “A Roosevelt” (${W.roosevelt.y}), de Darío, o poema “He andado muchos caminos” (${W.machado.y}), de Machado, o conto “El hijo” (${W.quiroga.y}), de Quiroga, e a novela curta <i>San Manuel Bueno, mártir</i> (${W.unamuno.y}), de Unamuno. O CED reserva à unidade cerca de ${M.PERIODS[0]}–${M.PERIODS[1]} aulas.</p>
      <p>Como em toda unidade, o curso pede cinco coisas de cada obra: seus temas, seus recursos literários e o efeito deles, seu gênero, como ela reflete seu período ou movimento e os contextos que a moldaram. As ${M.EXAM.mcq} questões de múltipla escolha da prova (${M.EXAM.listen} delas com áudio) e as ${M.EXAM.frq} questões dissertativas testam os cinco, em espanhol.</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 62, dist: 84 }, lit: 'colonies', look: {}, scene: 'map',
    fig: "O ano de 1898 e os escritores da unidade",
  },
  {
    kicker: "2.C", title: "Dois movimentos", sub: "O Modernismo na América, a Geração de 98 na Espanha",
    body: `
      <p class="lede">The unit holds two movements that overlap in time but face different ways. Relating a text to its period or movement is a core skill, and the exam’s first free-response question asks you to name the period of an excerpt.</p>
      <p><b>${es("Modernismo")}</b> (in red on the strip) began in Spanish America. Its usual starting date is Darío’s <i>Azul…</i>, published in Valparaíso, Chile, in 1888; Martí’s prose and early verse are counted among its forerunners. The ${es('modernistas')} wanted a new music in Spanish verse, renewed meters, rich colour and sensation (${es('sinestesia')}), exotic and classical images (swans, princesses, Greek gods) and a cosmopolitan culture. After 1898 the movement also turned to public themes: Hispanic identity and the power of the United States.</p>
      <p><b>The ${es("Generación del 98")}</b> (in blue) is a Spanish group: Unamuno, Machado, Azorín, Pío Baroja, Valle-Inclán and others, named after the “Disaster” (Azorín gave the label currency in 1913). Their writing is sober rather than ornamental. It returns to the landscape of Castile, to Spain’s history and soul, and to personal questions of faith, doubt and death.</p>
      <p>Listen to a short talk on the two movements, as the exam’s listening section might give it. On the real exam a presentation is played once.</p>
      ${listen(LECTURE, { lang: 'es-MX', label: "Escucha la presentación", kind: 'lecture', plays: 1 })}
      <p>The figure sets the five works on the strip: red blocks for the Americas’ Modernismo and its heirs, blue for the Spaniards of 1898.</p>`,
    cam: { target: [ST.movements + 1, 1, 0.4], az: 0, el: 40, dist: 58 }, lit: 'modernismo', look: {}, scene: 'movements',
    fig: "O Modernismo e a Geração de 98, 1880–1940",
  },
  {
    kicker: "2.E", title: "“Nuestra América”", sub: "José Martí, 1891: conheçam-se antes que o gigante chegue",
    body: `
      <p class="lede">“Nuestra América” é um ensaio (${es('ensayo')}), publicado em janeiro de ${W.marti.y} em Nova York e na Cidade do México por José Martí, poeta cubano no exílio que morreria lutando pela independência de Cuba em 1895. Seu argumento: as jovens repúblicas da América espanhola precisam conhecer seus próprios povos e governar com base nesse conhecimento, não em modelos importados, e precisam se unir diante de um vizinho poderoso que não as conhece.</p>
      ${''}${prose([
        "Ya no podemos ser el pueblo de hojas, que vive en el aire, con la copa cargada de flor, restallando o zumbando, según la acaricie el capricho de la luz, o la tundan y talen las tempestades: ¡los árboles se han de poner en fila, para que no pase el gigante de las siete leguas!"],
        "José Martí, “Nuestra América” (1891)")}
      <p>O ensaio argumenta por meio de ${es('metáforas')} (metáforas). O disperso “pueblo de hojas”, à mercê de todos os ventos, precisa se tornar árvores em fila: a unidade como defesa. O “gigante de las siete leguas”, das botas de conto de fadas que cobrem sete léguas a cada passo, são os Estados Unidos, cujas ambições Martí havia observado na Conferência Pan-Americana em Washington (1889–90). Em casa, o perigo é um ${es('tigre')} à espreita “detrás de cada árbol”: o passado colonial que continua vivo dentro das repúblicas (“La colonia continuó viviendo en la república”).</p>
      <p>A cura é o autoconhecimento. “El gobierno ha de nacer del país.” “La universidad europea ha de ceder a la universidad americana.” O mundo pode ser enxertado, “pero el tronco ha de ser el de nuestras repúblicas”. Até um vinho azedo é motivo de orgulho: “El vino, de plátano; y si sale agrio, ¡es nuestro vino!”</p>
      <p>Termos do CED para a obra: ${es("metáfora, símil, símbolo, metonimia, hipérbole, tono, antítesis, paradoja")}. Temas: ${es("las sociedades en contacto")}; ${es("el imperialismo")}; ${es("el nacionalismo y el regionalismo")}. Observe as antíteses que sustentam o argumento: “el libro importado” contra “el hombre natural”, “la falsa erudición” contra “la naturaleza”.</p>
      ${essay("Martí convierte la geografía en argumento: el “pueblo de hojas” que se dispersa con el viento debe hacerse fila de árboles, porque sólo una América que se conoce a sí misma podrá detener al “gigante de las siete leguas”.")}`,
    cam: { target: [ST.marti - 1, 1.8, 0], az: -6, el: 22, dist: 34 }, lit: 'trees', look: {}, scene: 'marti',
    fig: "As árvores se alinham",
  },
  {
    kicker: "1.C", title: "“A Roosevelt”", sub: "Rubén Darío, 1904: uma apóstrofe ao caçador",
    body: `
      <p class="lede">Darío escreveu “A Roosevelt” em ${M.POEM_YEAR}, um ano depois de os Estados Unidos apoiarem a separação do Panamá da Colômbia para construir seu canal, e o publicou em <i>Cantos de vida y esperanza</i> (${M.BOOK_YEAR}). É o ${es("Modernismo")} voltado para a política.</p>
      ${poem(ROOSEVELT, "Rubén Darío, “A Roosevelt”, <i>Cantos de vida y esperanza</i> (1905), versos 1–8")}
      <p>O poema inteiro é uma ${es('apóstrofe')} (apóstrofe): a voz poética fala diretamente com Theodore Roosevelt, “Cazador”, o caçador de grandes animais. Ela constrói seu retrato com ${es('antítesis')} e ${es('paradojas')}: “Primitivo y moderno, sencillo y complicado”, “un algo de Washington y cuatro de Nemrod” (o rei caçador bíblico). Ele é “el futuro invasor” de “la América ingenua”.</p>
      <p>Então o poema vira numa só palavra, “No.”, e em “Mas”, para responder com “la América nuestra”: uma longa ${es('enumeración')} do que ela tem e os EUA não têm, do rei poeta Netzahualcóyotl e de Moctezuma até “la América católica, la América española”. As imagens são míticas e sensuais (“vive de luz, de fuego, de perfume, de amor”), e os Andes viram um corpo cujas “vértebras enormes” tremem quando os EUA se movem (${es('prosopopeya')}, personificação). A Estátua da Liberdade “levanta su antorcha en Nueva York”, iluminando “el camino de la fácil conquista”: a liberdade como ${es('símbolo')} irônico.</p>
      <p>O último verso desfere o golpe: “Y, pues contáis con todo, falta una cosa: Dios!” A figura empilha as duas metades, os EUA em azul e “la América nuestra” em vermelho, com o único lugar vazio na pilha azul.</p>
      <p>Forma: sobretudo ${es('alejandrinos')} (14 sílabas, 7 + 7) misturado com versos mais curtos, um movimento livre, à maneira de Whitman, que o CED lista como ${es("verso libre")}. Temas: ${es("las sociedades en contacto, el imperialismo, el nacionalismo y el regionalismo")}.</p>`,
    cam: { target: [ST.roosevelt, 2.4, 0.6], az: 0, el: 14, dist: 30 }, lit: 'america', look: {}, scene: 'roosevelt',
    fig: "Duas Américas, empilhadas",
  },
  {
    kicker: "1.C", title: "“He andado muchos caminos”", sub: "Antonio Machado: o caminhante que viu dois tipos de gente",
    body: `
      <p class="lede">Antonio Machado (Sevilha, 1875 – Collioure, 1939) reuniu este poema em <i>Soledades. Galerías. Otros poemas</i> (${W.machado.y}), a forma ampliada de seu primeiro livro, <i>Soledades</i> (1903). Quem fala é um viajante que viu o mundo e separa as pessoas em dois tipos.</p>
      ${''}${poem(M.MACHADO, "Antonio Machado, “He andado muchos caminos”, <i>Soledades. Galerías. Otros poemas</i>")}
      ${listen(M.MACHADO.filter(Boolean).map(l => ['A', l]), { lang: 'es-ES', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p>A forma é a do velho romance: ${M.MACHADO.filter(Boolean).length} ${es('octosílabos')} com ${es("rima asonante")} em ${M.ASSONANCE} nos versos pares (veredas, riberas, tristezas, negra…). A figura conta o primeiro verso: “He‿an-da-do-mu-chos-ca-mi-nos”, oito sílabas quando “He andado” se une por ${es('sinalefa')}, com o último acento na sétima.</p>
      <p>A abertura é uma ${es('hipérbole')} (hipérbole): “cien mares”, “cien riberas”. Depois, os dois povos. Os maus são orgulhosos e sombrios, “borrachos de sombra negra” (uma ${es('metáfora')}: bêbados não de vinho, mas de escuridão), e “pedantones al paño”, vigias escondidos que “miran, callan y piensan / que saben”. O veredito deles é uma estrofe de dois versos sozinha na página: “Mala gente que camina / y va apestando la tierra…”</p>
      <p>Os bons “danzan o juegan”, trabalham “sus cuatro palmos de tierra”, bebem vinho onde há vinho e “agua fresca” onde não há, e no fim “descansan bajo la tierra”. “Tierra” fecha três estrofes: o pedaço que eles cultivam, a terra que os maus infestam, a sepultura. As pessoas simples vivem em harmonia com o tempo e a morte; essa é a ética discreta do poema, e uma ${es('símbolo')} da Espanha de 98 que a geração esperava encontrar em suas aldeias.</p>
      <p>Termos do CED: ${es("hipérbole, alusión, imagen, símbolo, metáfora")}. Temas: ${es("las relaciones interpersonales; el individuo y la comunidad; la amistad y la hostilidad")}.</p>`,
    cam: { target: [ST.machado - 4, 1.8, 0.6], az: -6, el: 20, dist: 44 }, lit: 'good', look: {}, scene: 'machado',
    fig: "O octossílabo e a estrada",
  },
  {
    kicker: "1.E", title: "<i>San Manuel Bueno, mártir</i>", sub: "Miguel de Unamuno, 1931: o padre que não conseguia crer",
    body: `
      <p class="lede">Unamuno (Bilbao, 1864 – Salamanca, 1936), reitor da Universidade de Salamanca, escreveu esta novela curta em 1930 e a publicou em ${W.unamuno.y}. É o grande livro de dúvida da Geração de 98. (Ainda está sob direitos autorais nos EUA, por isso esta página a descreve em vez de citá-la.)</p>
      <p><b>A moldura.</b> A narradora é ${es("Ángela Carballino")}, que escreve, anos depois, sua memória de Dom Manuel, pároco da aldeia de Valverde de Lucerna. Em um breve epílogo, uma segunda voz, que se diz o autor, afirma que o manuscrito chegou às suas mãos e que ele o publicou como estava. Essa moldura é um ${es('metaficción')} (metaficção): o romance se mostra sendo escrito e transmitido e pergunta ao leitor quanto se pode confiar em qualquer história de um santo (${es("narrador fidedigno o no fidedigno")}).</p>
      <p><b>O segredo.</b> Dom Manuel é amado como um santo: trabalha, consola, apazigua brigas. Mas quando a aldeia inteira recita o Credo, sua voz se cala em “creo en la resurrección de la carne y la vida perdurable”. O irmão de Ángela, Lázaro, que voltou cético da América, descobre o motivo: Dom Manuel não acredita na vida eterna, mas mantém viva a fé do povo porque acha que ela torna a vida dessas pessoas suportável. Ele é um ${es('mártir')} dessa mentira.</p>
      <p><b>O cenário como símbolo.</b> A aldeia fica entre um lago e uma montanha. A montanha representa a fé e a resistência; o lago parado, sob o qual se diz haver uma aldeia afogada, representa a dúvida e a vida sob a superfície que Dom Manuel esconde. A figura empilha as três molduras da narração, com a memória de Ángela em azul, e põe por cima o lago, a montanha e as casas submersas.</p>
      <p>Termos do CED: ${es("flashback, ambigüedad, personaje, narrador fidedigno o no fidedigno, símil, metáfora, símbolo, punto de vista, trama, desdoblamiento, metaficción, yuxtaposición")}. Temas: ${es("la dualidad del ser; la espiritualidad y la religión; la imagen pública y la imagen privada; la introspección")}. Em 2025 foi a obra da redação sobre um único texto da prova (questão 3), sobre o romance como gênero e a Espanha do início do século 20.</p>`,
    cam: { target: [ST.unamuno, 2.2, 0.4], az: -8, el: 32, dist: 54 }, lit: 'manuel', look: {}, scene: 'unamuno',
    fig: "O lago, a montanha e quem conta a história",
  },
  {
    kicker: "1.F", title: "“El hijo”", sub: "Horacio Quiroga, 1928: um pai, um tiro e uma caminhada feliz para casa",
    body: `
      <p class="lede">Horacio Quiroga (Salto, Uruguai, 1878 – Buenos Aires, 1937) começou como ${es('modernista')} e se tornou o grande contista do Rio da Prata, vivendo anos na selva de Misiones. “El hijo” (${W.quiroga.y}) se passa ali, em um único dia de verão.</p>
      ${''}${prose([
        "Es un poderoso día de verano en Misiones, con todo el sol, el calor y la calma que puede deparar la estación. La naturaleza plenamente abierta, se siente satisfecha de sí.",
        "Como el sol, el calor y la calma ambiente, el padre abre también su corazón a la naturaleza."],
        "Horacio Quiroga, “El hijo” (1928), o início")}
      <p>Um pai viúvo deixa o filho de ${M.SON_AGE} anos sair sozinho para caçar com uma espingarda, como o treinou para fazer. O pai tem a vista fraca e já sofreu alucinações: uma vez “viu” o menino morto na oficina. Ele ouve um tiro, às dez. O meio-dia passa, depois as doze e meia; o menino não voltou. O pai entra no mato, com medo de chamar o nome do filho, porque chamá-lo seria “la confesión de su muerte”. Por fim, vê o filho sair de uma picada lateral, o abraça, e os dois voltam para casa juntos, o pai sorrindo.</p>
      <p>Então o último parágrafo vira tudo do avesso: “Sonríe de alucinada felicidad… Pues ese padre va solo.” O filho jaz junto a um moirão da cerca, enroscado no arame farpado, “muerto desde las diez de la mañana”. O final feliz era uma alucinação. A figura marca o relógio: o tiro às dez, o menino de vermelho na cerca desde então e o filho azul que o pai imagina ao seu lado no caminho de volta.</p>
      <p>A narração está no presente, junto à mente do pai (um narrador em terceira pessoa que escorrega para o ${es("fluir de conciencia")}, fluxo de consciência), de modo que o leitor compartilha sua esperança e seu ${es('desdoblamiento')}, a divisão entre o que ele vê e o que é. A natureza é personificada (${es('prosopopeya')}): ela “se siente satisfecha”, depois “se halla detenida… esperándolo”. O CED também lista ${es("ambiente, ambigüedad, narrador fidedigno o no fidedigno")} e ${es('metaficción')}. Temas: ${es("las relaciones familiares; la construcción de la realidad")}.</p>`,
    cam: { target: [ST.quiroga + 1.5, 2, 0.4], az: -6, el: 26, dist: 44 }, lit: 'ghost', look: {}, scene: 'quiroga',
    fig: "Um dia de verão, pelo relógio",
  },
  {
    kicker: "5.B", title: "Na prova: a explicação do texto", sub: "autor, período e tema em um parágrafo",
    body: `
      <p class="lede">A questão dissertativa 1 é uma resposta curta de cerca de 15 minutos. Você lê um trecho de uma obra obrigatória, cujo nome não aparece em lugar nenhum da página. Em um parágrafo, em espanhol, você identifica o <b>autor</b> e o <b>período</b> e depois explica como um determinado <b>tema</b> se desenvolve no trecho em relação à obra inteira.</p>
      <p>Ela vale ${M.EXAM.q1Pts} pontos: conteúdo de 1 a 3 e língua de 1 a 3, cada um avaliado sobre a resposta inteira. Um 3 em conteúdo explica o desenvolvimento do tema com evidência pertinente e nomeia corretamente o período (o autor é bem-vindo, mas o que um 3 exige é o período). Apenas repetir o enunciado vale 0.</p>
      <p>Tome as últimas linhas de “El hijo” com o tema ${es("la construcción de la realidad")}. Reúna as frases que o constroem (em vermelho na figura): “alucinada felicidad”, “se apoya en el vacío”, “muerto desde las diez de la mañana”. Nomeie o autor e o período (Horacio Quiroga; o início do século 20, um uruguaio escrevendo depois de ${es("Modernismo")}). Depois explique: o trecho mostra que todo o regresso do pai para casa foi construído por sua mente, e ele se liga ao início do conto, em que o narrador avisou de suas alucinações.</p>
      ${essay("El fragmento pertenece a “El hijo”, cuento de Horacio Quiroga, escritor uruguayo de principios del siglo XX. Aquí la realidad se construye y se destruye en dos frases: el padre “sonríe de alucinada felicidad”, pero “su brazo se apoya en el vacío”. Toda la escena del regreso, que el lector había creído, es una alucinación. El final cumple lo que el narrador anunció al principio, cuando contó que el padre, “de estómago y vista débiles”, sufría alucinaciones; la tragedia es que la mente del padre crea la única realidad que puede soportar, mientras el hijo yace “muerto desde las diez de la mañana”.")}
      <p>Dois hábitos fazem a diferença. Cite frases curtas e diga o que cada uma faz; e ligue o trecho à obra inteira, como o enunciado pede, em uma frase.</p>`,
    cam: { target: [ST.skill + 0.5, 1.6, 0], az: -4, el: 10, dist: 36 }, lit: 'claim', look: {}, scene: 'skill',
    fig: "Evidência, autor e período, tema",
  },
];

const tNow = s => M.hm(M.quirogaT(M.U(s, 'quiroga')));
export const PLATES = {
  spain: { text: "Espanha em 1898: a guerra com os Estados Unidos acabou com o que restava do império iniciado em 1492.", facts: () => [['war', `${M.WAR.start}`], ['treaty', `Paris, 10 de dezembro de ${M.WAR.treaty}`]] },
  colonies: { text: "Cuba e Porto Rico, as colônias caribenhas que a Espanha perdeu em 1898; as Filipinas e Guam também foram cedidas.", facts: () => [['lost', M.WAR.lost.join(', ')]] },
  writers: { text: "Onde os escritores da unidade viveram e escreveram.", facts: () => M.PLACES.map(p => [p.name, p.who]) },
  timeline: { text: `Os anos ${M.TL.from}–${M.TL.to}, marcados a cada cinco anos.`, facts: () => M.WORKS.map(w => [`${w.y}`, `${w.who}, ${w.what}`]) },
  modernismo: { text: "Modernismo: nascido na América espanhola; música, cor e cultura cosmopolita, depois identidade hispânica.", facts: () => [['years', `${M.SPANS[0].a}–${M.SPANS[0].b}`], ['leader', "Rubén Darío"]] },
  noventa: { text: "A Geração de 98: espanhóis que escreveram depois do “Desastre”, sobre Castela, história, fé e dúvida.", facts: () => [['years', `${M.SPANS[1].a}–${M.SPANS[1].b}`], ['writers', "Unamuno, Machado, Azorín, Baroja, Valle-Inclán"]] },
  works: { text: "As cinco obras obrigatórias, cada uma no ano de sua publicação.", facts: () => M.WORKS.map(w => [w.what, `${w.y}`]) },
  ground: { text: "A América do ensaio: as repúblicas do Rio Bravo à Patagônia.", facts: () => [["escrito por", "José Martí"], ['published', `Janeiro de ${W.marti.y}`]] },
  trees: { text: "“¡los árboles se han de poner en fila, para que no pase el gigante de las siete leguas!” A unidade como defesa.", facts: s => [["em fila", `${Math.round(100 * M.martiU(M.U(s, 'marti')).line)}%`]] },
  giant: { text: "O gigante das botas de sete léguas: os Estados Unidos, um vizinho que não conhece a América espanhola.", facts: () => [['danger', "“El desdén del vecino formidable”"]] },
  tiger: { text: "“El tigre espera, detrás de cada árbol”: os hábitos coloniais que continuam vivos dentro das repúblicas.", facts: () => [['', "“La colonia continuó viviendo en la república”"]] },
  us: { text: "O retrato dos Estados Unidos no poema: fortes, cultos, ricos, adoradores de Hércules e de Mamon.", facts: () => M.US_TRAITS.map((t, i) => [`${i + 1}`, `“${t}”`]) },
  america: { text: "“la América nuestra”: poesia antiga, impérios antigos, católica e de língua espanhola, vivendo “de Amor”.", facts: () => M.AM_TRAITS.map((t, i) => [`${i + 1}`, `“${t}”`]) },
  god: { text: "O último verso: “Y, pues contáis con todo, falta una cosa: Dios!” Tudo, menos Deus.", facts: () => [['device', "a antítese final do poema"]] },
  poet: { text: "A voz poética se dirige a Roosevelt como “tú” e, depois, aos EUA como “vosotros”: uma apóstrofe.", facts: () => [['addressee', '“Cazador”']] },
  poem: { text: "O poema de Machado, verso a verso; em azul os versos pares, que compartilham a assonância é-a.", facts: () => [['lines', `${M.MACHADO.filter(Boolean).length}`], ['meter', 'octosílabo']] },
  meter: { text: `O primeiro verso contado: ${M.SYL} sílabas, o último acento na ${M.STRESS}ª (em vermelho).`, facts: s => [['counted', `${Math.min(Math.floor(M.machadoU(M.U(s, 'machado')).count + 0.001), M.SYL)} of ${M.SYL}`]] },
  road: { text: "“He andado muchos caminos, / he abierto muchas veredas”: o eu lírico como viajante e testemunha.", facts: () => [['hyperbole', "“cien mares”, “cien riberas”"]] },
  bad: { text: "Os orgulhosos, os sombrios e os sabichões escondidos: “Mala gente que camina / y va apestando la tierra…”", facts: () => [['metaphor', "“borrachos de sombra negra”"]] },
  good: { text: "As pessoas simples que dançam, cultivam seu pedaço de terra e por fim descansam “bajo la tierra”.", facts: () => [["eles trabalham", "“sus cuatro palmos de tierra”"]] },
  frames: { text: "Três molduras: o epílogo do autor em torno da memória de Ángela, em torno da vida de Dom Manuel.", facts: () => M.FRAMES.map((f, i) => [`${i + 1}`, f]) },
  lake: { text: "O lago: água parada sobre uma lendária aldeia afogada; a dúvida e o que fica escondido.", facts: () => [["símbolo de", "a dúvida, a profundidade oculta"]] },
  village: { text: "A aldeia que dizem estar sob o lago: uma vida enterrada, como o segredo de Dom Manuel.", facts: () => [['', "uma lenda que os aldeões contam"]] },
  mountain: { text: "A montanha sobre o lago: fé e resistência, erguida sobre a dúvida.", facts: () => [["símbolo de", 'faith']] },
  manuel: { text: "Dom Manuel: amado como um santo, calado em “la resurrección de la carne y la vida perdurable”.", facts: () => [['secret', "ele não consegue crer na vida eterna"]] },
  angela: { text: "Ángela Carballino, a narradora: escreve a vida dele de memória, anos depois de sua morte.", facts: () => [["ponto de vista", "primeira pessoa, uma testemunha"]] },
  monte: { text: "Misiones: “un poderoso día de verano”, com o mato, o alagadiço (“bañado”) e as picadas vermelhas.", facts: () => [['time', "um dia, dez para as três"]] },
  workshop: { text: "A oficina, onde o pai uma vez “viu” o filho morto por uma bala: a primeira alucinação.", facts: () => [["ele estava", "limando a fivela do cinto"]] },
  fence: { text: "A cerca de arame farpado. Ao atravessá-la com a arma na mão, o menino caiu.", facts: () => [['when', M.hm(M.TIMES.shot)]] },
  father: { text: "O pai: um viúvo “sin otra fe ni esperanza que la vida de su hijo”.", facts: s => [['now', tNow(s)]] },
  son: { text: `O filho, de ${M.SON_AGE} anos, fora com a Saint-Étienne: em vermelho, onde ele realmente está.`, facts: s => [['now', M.quirogaT(M.U(s, 'quiroga')) >= M.TIMES.shot ? "na cerca" : 'hunting']] },
  ghost: { text: "O filho que o pai vê voltando e com quem caminha para casa: uma alucinação. “Pues ese padre va solo.”", facts: () => [["ele diz", '“Piapiá…”']] },
  clock: { text: "O relógio do conto: o tiro às dez, o meio-dia, doze e meia, três.", facts: s => [['time', tNow(s)]] },
  hijoleaf: { text: "As últimas linhas de “El hijo”, como impressas; em vermelho, as três frases usadas como evidência.", facts: () => M.HIJO_MARKS.map((m, i) => [`${i + 1}`, `“${m.words}”`]) },
  evidence: { text: "Passo 1: a evidência, citada exatamente.", facts: () => [['count', `${M.SKILL_MARKS}`]] },
  who: { text: "Passo 2: autor e período. O período é o que a nota máxima em conteúdo exige.", facts: () => [['author', "Horacio Quiroga"], ['period', "início do século 20"]] },
  claim: { text: "Passo 3: como o tema se desenvolve, ligado ao conto inteiro.", facts: () => [['scored', `conteúdo 1–3 + língua 1–3 = ${M.EXAM.q1Pts}`]] },
};
