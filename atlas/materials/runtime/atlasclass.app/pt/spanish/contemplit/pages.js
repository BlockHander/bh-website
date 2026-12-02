// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every number comes from model.js. All of this unit's required works are under copyright, so they are described in
// Atlas's own words, with at most one quoted line each: Ulibarrí's first line (checked against the College Board's copy,
// secure-media.collegeboard.org/apc/micaballomago_8393.pdf) and Montero's red light (as the 2024 AP scoring guidelines
// quote it, ap24-sg-spanish-literature.pdf, Q4). Explanations in English; quotations and terms in Spanish.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/pt/js/speech.js';

const essay = t => `<p lang="es" style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const quote = (t, src) => `<blockquote lang="es" style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p>${t}</p></blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const es = t => `<i lang="es">${t}</i>`;
const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Escritores contemporáneos de Estados Unidos y España", sub: "a fronteira, a terra e o congestionamento",
    body: `
      <p class="lede">A última unidade do curso é a que mais se aproxima do presente. Suas quatro leituras obrigatórias foram escritas entre ${W.caballo.y} e ${W.montero.y}, três delas por escritores hispânicos dos Estados Unidos e uma por uma jornalista em Madri.</p>
      <p>O mapa mostra de onde elas vêm. Em vermelho, Novo México e Texas: Sabine R. Ulibarrí nasceu em Tierra Amarilla, nas montanhas do norte do Novo México, em ${M.LIVES.ulibarri[0]}; Tomás Rivera em Crystal City, Texas, em ${M.LIVES.rivera[0]}. A linha vermelha é o ${es("fluxo migrante")}: o caminho anual que os trabalhadores rurais mexicano-americanos do sul do Texas seguiam rumo norte, até os campos de Iowa, Minnesota e Michigan, o caminho da própria infância de Rivera. Em azul, a Espanha, onde Rosa Montero, nascida em Madri em ${M.LIVES.montero}, escreveu para um país que deixava para trás quarenta anos de ditadura.</p>
      <p>As leituras obrigatórias são o conto “Mi caballo mago”, de Ulibarrí, de ${es(W.caballo.book)} (${W.caballo.y}); dois capítulos de ${es(W.tierra.book)} (${W.tierra.y}), de Rivera: o conto-título e “La noche buena”; e “Como la vida misma” (${W.montero.y}), de Montero. O CED dá à unidade cerca de ${M.PERIODS[0]}–${M.PERIODS[1]} aulas, a menor de todas as unidades, exceto a primeira.</p>
      <p>As quatro obras ainda estão sob direitos autorais, então este capítulo as descreve com suas próprias palavras e cita no máximo uma linha de cada. A prova lhe dará os trechos; seu trabalho é conhecer cada obra bem o bastante para nomear seu autor e seu período, explicar seus temas e analisar seus recursos, em espanhol.</p>`,
    cam: { target: [ST.map, 0, 0.5], az: 0, el: 64, dist: 80 }, lit: 'stream', look: {}, scene: 'map',
    fig: "O Sudoeste, a estrada para o norte e Madri",
  },
  {
    kicker: "1.C", title: "Mi caballo mago", sub: "Sabine R. Ulibarrí: uma lenda, uma perseguição e o deixar ir",
    body: `
      <p class="lede">“Mi caballo mago” é contado por um homem que lembra o ano em que tinha ${M.CAB.boyAge} anos, na região de fazendas do norte do Novo México. Abre com o próprio cavalo:</p>
      ${quote("Era blanco. Blanco como el olvido.", `Sabine R. Ulibarrí, “Mi caballo mago”, <i>Tierra Amarilla</i> (${W.caballo.y})`)}
      <p>O ${es('símil')} (símile) “blanco como el olvido” faz do cavalo menos um animal que uma ideia, branca como algo perdido da memória. Os vaqueiros falam dele em volta das fogueiras como uma lenda que nenhum laço prende. O menino compartilha a obsessão deles. Numa tarde de verão ele vê o cavalo numa colina, imóvel como uma estátua, e depois ele some. No inverno, sozinho e na neve funda, o segue o dia todo, os dois cavalos abrindo uma longa trincheira branca pela planície, até que o garanhão cansado se deixa laçar. Ele o leva para casa em triunfo, e o pai lhe aperta a mão.</p>
      <p>Ao amanhecer o curral está vazio. O cavalo arrebentou a cerca de arame farpado; há pelos brancos e sangue no arame. O menino chora, e se surpreende ao descobrir que chora de alegria: o cavalo está livre e continuará sendo o ideal que sempre foi. O pai o encontra ali e passa um braço por seus ombros. A figura reproduz a história inteira num só ciclo: a visão de verão, a trincheira vermelha da perseguição no inverno, a captura, a cerca, o pai.</p>
      <p>Os termos do CED para este conto são ${es('descripción')}, ${es('ambiente')} e ${es('atmósfera')}, ${es('hipérbole')}, ${es('epíteto')}, ${es('asíndeton')} e ${es('enumeración')}, ${es('cromatismo')} (o branco do cavalo e da neve contra o vermelho do sangue), ${es('metáfora')} e ${es('símil')}. Seu estilo se escreve em frases curtas, sem verbo, listas de imagens, o presente irrompendo na memória no clímax. Seus temas: ${es("la trayectoria y la transformación")} (um menino se tornando homem, que aprende a deixar ir), ${es("la naturaleza y el ambiente")}, ${es("el amor y el desprecio")}, ${es("la construcción de la realidad")} (lenda e fato).</p>
      ${essay("En “Mi caballo mago”, Ulibarrí convierte la caza de un caballo en un rito de paso: el muchacho se hace hombre no cuando captura al Mago, sino cuando acepta, llorando de alegría, que el ideal debe quedar libre.")}`,
    cam: { target: [ST.caballo - 1.5, 1.4, 0], az: -8, el: 24, dist: 62 }, lit: 'mago', look: {}, scene: 'caballo',
    fig: "O cavalo branco: visão, perseguição, captura, liberdade",
  },
  {
    kicker: "2.E", title: "…y no se lo tragó la tierra", sub: "Tomás Rivera: a maldição e o chão que aguenta",
    body: `
      <p class="lede">Tomás Rivera’s ${es(W.tierra.book)} won the Premio Quinto Sol in 1970 and was published in ${W.tierra.y}. It is not a novel in the usual sense: it is a set of short stories and brief vignettes, framed by a boy trying to recover a “lost year” of memories, that together give the voice of a whole community of Mexican American migrant farm workers in the 1940s and 1950s.</p>
      <p>The title story is its center. The boy’s family is working in the fields in the heat. His father falls ill from the sun and has to be laid in the shade and carried home; then his younger brother is struck down too. The boy, furious at a world that lets this happen to people who only work, asks why it is always them, and does what he has been taught never to do: he curses God. He has heard all his life that whoever curses God will be swallowed by the earth. He waits for the ground to open. It does not. He even kicks it. The next morning his father and brother are better, and he goes back to work feeling something new: that he can stand on the earth without fear, and question what he was told to accept.</p>
      <p>The figure follows the day: the sun crossing, the father and the brother falling in the rows, the boy’s curse thrown at the sky (the red arrow), the red ring where he fears the earth will open, the ground that holds.</p>
      <p>CED terms: ${es("la tradición oral")}, ${es('ambiente')}, ${es('hipérbole')}, ${es('verosimilitud')}, ${es('regionalismo')}, ${es('perspectiva')}. Themes: ${es("el tiempo y el espacio")}, ${es("la naturaleza y el ambiente")}, ${es("las relaciones familiares")}, ${es("la espiritualidad y la religión")}, ${es("la tradición y la ruptura")}. The title echoes the old belief (it goes back to the Book of Numbers, where the earth opens and swallows the rebels); the story turns it into an awakening. The exam asks you to relate a text to its context: here, the exploitation of migrant workers that the Chicano movement of the 1960s and 1970s was protesting.</p>
      ${essay("Cuando la tierra no se lo traga, el niño de Rivera descubre que la resignación no es una ley de la naturaleza: el cuento convierte la blasfemia en el primer paso de una conciencia nueva.")}`,
    cam: { target: [ST.tierra, 2.4, 0], az: -6, el: 24, dist: 50 }, lit: 'boy', look: {}, scene: 'tierra',
    fig: "O campo, o calor, a maldição",
  },
  {
    kicker: "1.D", title: "La noche buena", sub: "Tomás Rivera: uma mãe sozinha na cidade",
    body: `
      <p class="lede">“La noche buena” is another chapter of the same book, told in the third person. It follows doña María, a migrant worker’s wife and mother, on Christmas Eve.</p>
      <p>This year she decides to buy her children Christmas presents herself. That means going downtown alone, something she almost never does: she speaks little English, she is afraid of getting lost, and the crowds and the noise frighten her. She sets out; the figure walks her (in red) from home along the street, the Christmas crowd thickening around her, to a crowded store. Overwhelmed, she walks out with toys she has not paid for. She is stopped and accused of stealing, and her husband has to come and explain her situation before she is let go. She comes home without the gifts.</p>
      <p>Rivera tells it without self-pity, and without blaming her. The point of view (the exam asks about perspective, attitude and tone) stays close to doña María’s fear: the city is shown as she feels it, a press of people and sound she cannot read. The CED’s terms here are ${es("la tradición oral")}, ${es('ambiente')} and ${es('atmósfera')}, ${es('hipérbole')}, ${es('regionalismo')}, ${es('perspectiva')} and ${es('sátira')}; its themes ${es("las sociedades en contacto")}, ${es("las divisiones socioeconómicas")}, ${es("la asimilación y la marginación")}, ${es("la tradición y la ruptura")} and ${es("las relaciones familiares")}.</p>
      <p>The CED pairs it with Carmen Lomas Garza’s painting “Tamalada” and with Lorca’s ${es("La casa de Bernarda Alba")}: two other pictures of women whose lives are bounded by the house. That kind of pairing is what the text-and-art and text-comparison questions ask for.</p>
      ${essay("En “La noche buena”, Rivera mide la distancia entre la familia migrante y la ciudad: el centro, lleno de luces y de regalos, se vuelve para doña María un espacio hostil que la margina por su lengua y por su pobreza.")}`,
    cam: { target: [ST.nochebuena, 1.4, 0], az: -4, el: 24, dist: 52 }, lit: 'maria', look: {}, scene: 'nochebuena',
    fig: "Casa, a multidão, a loja, casa de novo",
  },
  {
    kicker: "1.E", title: "Como la vida misma", sub: "Rosa Montero: uma manhã num congestionamento da cidade",
    body: `
      <p class="lede">Rosa Montero escreveu “Como la vida misma” como coluna de jornal (${W.montero.y}). São alguns minutos num congestionamento na cidade, vistos de dentro da cabeça de um motorista.</p>
      <p>A coluna fala com seu motorista como ${es('tú')}: a segunda pessoa põe o leitor ao volante. A hora é dada ao minuto, nove menos um quarto, depois nove menos treze, menos dez, menos cinco, enquanto o carro só avança centímetros. O sinal fica vermelho vez após vez:</p>
      ${quote("¡Rojjjjo! ¡Rojo de nuevo!", `Rosa Montero, “Como la vida misma” (${W.montero.y}), como citado nas diretrizes de correção de AP Spanish Literature de 2024`)}
      <p>As letras esticadas são ${es('onomatopeya')} transformada em gemido. Os termos do CED para a coluna são ${es('onomatopeya')}, ${es('exclamaciones')} e ${es("narrador omnisciente")}; as notas de correção de 2024 do College Board também apontam as frases curtas, sem verbo, que fazem o tempo correr enquanto o espaço fica parado, as perguntas retóricas, os insultos que o motorista lança a todos os outros e o fluxo de pensamento que oscila da raiva à autopiedade. A ironia está no título: isto, diz ele, é a própria vida, todos presos juntos e cada um sozinho.</p>
      <p>A figura roda o relógio: de ${M.hm(M.TIMES[0])} a ${M.hm(M.TIMES.at(-1))}, o sinal vermelho a maior parte do tempo, alguns segundos de verde, e seu carro (vermelho) avançando devagar com todos os outros. Temas: ${es("la dualidad del ser")}, ${es("el individuo y la comunidad")}, ${es("el tiempo y el espacio")}, ${es("el individuo en su entorno")}. O CED a une a “La autopista del sur”, de Cortázar, um congestionamento bem mais longo.</p>
      ${essay("Montero usa la segunda persona y el reloj minuto a minuto para que el lector viva el atasco desde dentro: en la ciudad moderna el tiempo corre y el espacio no se mueve, y cada conductor queda solo entre miles.")}`,
    cam: { target: [ST.montero, 1.6, 0], az: -6, el: 28, dist: 48 }, lit: 'driver', look: {}, scene: 'montero',
    fig: "Madri, 8:45 a 8:55: o sinal vermelho",
  },
  {
    kicker: "2.E", title: "Dois contextos", sub: "o movimento chicano e a Espanha depois de Franco",
    body: `
      <p class="lede">As obras da unidade vêm de dois momentos muito diferentes, que a linha do tempo põe lado a lado.</p>
      <p>Nos Estados Unidos, o ${es("Movimiento chicano")} dos anos 1960 e 1970 (vermelho) cresceu da luta dos trabalhadores rurais (a greve das uvas de Delano começou em ${M.EVENTS[0].y}) e da exigência dos estudantes por escolas que respeitassem sua língua e sua história. Sua literatura reivindicou o direito de contar a vida mexicano-americana em espanhol, em inglês ou nos dois. Ulibarrí (${W.caballo.y}) escreve sobre o Novo México hispânico, onde as famílias viviam havia séculos antes de ele se tornar parte dos Estados Unidos; Rivera (${W.tierra.y}), sobre os trabalhadores migrantes do Texas e do Meio-Oeste.</p>
      <p>Na Espanha, Francisco Franco morreu em 20 de novembro de ${M.EVENTS[1].y}. A ${es("Transición")} (azul) trouxe uma Constituição democrática em ${M.EVENTS[2].y} e uma explosão de liberdade na imprensa e na cultura de Madri. Montero, jornalista dessa nova imprensa, escreve sobre a vida comum da cidade (${W.montero.y}): já sem censura, muitas vezes irônica e urbana.</p>
      <p>Ouça uma breve apresentação sobre os primórdios da literatura chicana, do tipo que a seção de compreensão oral da prova toca uma só vez. Depois responda: o que os livros de Rivera e de Ulibarrí têm em comum, segundo o palestrante?</p>
      ${listen(M.LECTURE, { lang: 'es-US', label: "Escucha la presentación", kind: 'lecture', plays: 1 })}
      <p>(A resposta do palestrante: os dois insistem que a experiência de suas comunidades merece ser contada em sua própria língua.)</p>`,
    cam: { target: [ST.contexts, 1, 0.6], az: 0, el: 40, dist: 54 }, lit: 'chicano', look: {}, scene: 'contexts',
    fig: "Dois países, uma linha do tempo",
  },
  {
    kicker: "5.B", title: "As questões discursivas", sub: "quatro tarefas, e como comparar dois textos",
    body: `
      <p class="lede">A seção discursiva da prova tem ${M.FRQS.length} questões em 1 hora e 40 minutos, metade da nota, todas escritas em espanhol. A figura as dispõe por peso.</p>
      <ul>${M.FRQS.map((f, i) => `<li><b>${i + 1}. ${f.name}</b> (${es(f.es)}): cerca de ${f.min} minutos, ${f.pct}% da prova, nota ${f.pts / 2} de conteúdo e ${f.pts / 2} de linguagem (${f.pts} pontos).</li>`).join('')}</ul>
      <p>As questões 1 e 2 são respostas curtas, de um parágrafo cada. A questão 1 dá um trecho de uma obra obrigatória: nomeie o autor e o período e depois explique como um tema se desenvolve nele em relação à obra inteira. A questão 2 pareia um trecho obrigatório com uma obra de arte. A questão 3 pergunta como um trecho obrigatório representa um gênero ou movimento e um contexto. A questão 4, em que as obras desta unidade aparecem com frequência, pareia um texto obrigatório com um que não está na lista: você compara como os dois desenvolvem um tema, analisando pelo menos um recurso literário em cada um.</p>
      <p>Para a questão 4, monte a redação como a figura: o Texto 1 (vermelho) e o Texto 2 (azul) trazem cada um um recurso e seu efeito, e os dois alimentam uma só tese que os compara. A nota máxima de conteúdo exige uma comparação explícita, evidência relevante dos dois textos, pelo menos dois recursos e uma organização clara; a descrição de cada texto em sequência, sem comparação, fica no meio da escala.</p>
      ${essay("Tesis modelo: Aunque Montero encierra a su conductor en el atasco de la ciudad y Ulibarrí suelta a su muchacho en la nieve abierta de Nuevo México, los dos textos muestran que el ser humano se define por su relación con el espacio: la ciudad aísla con su prisa, mientras la naturaleza enseña a soltar lo que se ama.")}`,
    cam: { target: [ST.skill, 1.6, 0], az: -6, el: 20, dist: 46 }, lit: 'thesis', look: {}, scene: 'skill',
    fig: "Quatro questões; dois textos, uma tese",
  },
];

const now = s => M.cabPhase(M.U(s, 'caballo'));
export const PLATES = {
  southwest: { text: "Novo México e Texas: os lares de Ulibarrí e Rivera.", facts: () => [["Ulibarrí", `Tierra Amarilla, NM, n. ${M.LIVES.ulibarri[0]}`], ["Rivera", `Crystal City, TX, n. ${M.LIVES.rivera[0]}`]] },
  spain: { text: "A Espanha, depois da morte de Franco em 1975: a Madri de Montero.", facts: () => [["Montero", `n. Madri, ${M.LIVES.montero}`]] },
  writers: { text: "Onde nasceram os escritores da unidade.", facts: () => M.PLACES.map(p => [p.name, p.who]) },
  stream: { text: "O fluxo migrante: do sul do Texas aos campos do Meio-Oeste a cada primavera, de volta a cada inverno.", facts: () => [['from', "Sul do Texas"], ['to', "Iowa, Minnesota, Michigan"]] },
  sierra: { text: "O cenário: os bosques e planícies do norte do Novo México, verdes no verão, sob neve funda no inverno.", facts: s => [['now', now(s)]] },
  mago: { text: "O garanhão branco da lenda, “Blanco como el olvido”: um ideal que ninguém pode possuir.", facts: s => [['now', now(s)]] },
  boy: { text: "O narrador aos quinze anos, lembrando já adulto. No conto-título do livro de Rivera, o menino que amaldiçoa.", facts: () => [['age', `${M.CAB.boyAge}`]] },
  trail: { text: "A longa trincheira branca que a perseguição abre na neve.", facts: () => [['season', 'winter']] },
  fence: { text: "A cerca de arame farpado que o cavalo rompe à noite: pelos brancos e sangue no arame.", facts: () => [['color', "vermelho sobre branco: cromatismo"]] },
  father: { text: "O pai: orgulhoso da captura, calado e perto no fim.", facts: () => [['gesture', "um braço nos ombros do filho"]] },
  field: { text: "O campo: trabalho por produção sob o sol, para a família inteira.", facts: s => [['now', M.tierraU(M.U(s, 'tierra')).morning > 0.5 ? "na manhã seguinte" : "o calor do dia"]] },
  sun: { text: "O sol que derruba o pai e depois o irmão mais novo.", facts: () => [['effect', 'sunstroke']] },
  family: { text: "O pai e o irmão mais novo, derrubados pelo calor; melhores na manhã seguinte.", facts: s => [['now', M.tierraU(M.U(s, 'tierra')).morning > 0.5 ? 'recovered' : 'ill']] },
  earth: { text: "O chão que ele teme que se abra depois da maldição. Aguenta.", facts: () => [['belief', "quem amaldiçoa Deus, a terra o engole"]] },
  street: { text: "O centro na véspera de Natal: multidão, luzes, barulho.", facts: () => [["para ela", "um lugar assustador"]] },
  home: { text: "Casa: onde doña María quase sempre fica e onde seus filhos esperam.", facts: () => [["ela volta", "sem os presentes"]] },
  store: { text: "Uma loja lotada do centro, cheia de brinquedos.", facts: () => [["o que acontece", "ela sai sem pagar"]] },
  crowd: { text: "A multidão e o barulho que a atordoam.", facts: s => [['density', `${Math.round(100 * M.nbU(M.U(s, 'nochebuena')).crowd)}%`]] },
  maria: { text: "Doña María: uma mãe que fala pouco inglês e raramente sai, enfrentando a cidade pelos filhos.", facts: () => [['themes', "marginación, las relaciones familiares"]] },
  guard: { text: "A loja a detém na porta; o marido vem explicar.", facts: () => [["acusada de", 'stealing']] },
  road: { text: "Uma avenida da cidade numa manhã de dia útil, todas as faixas paradas.", facts: s => [['time', M.hm(M.monteroU(M.U(s, 'montero')).min)]] },
  cars: { text: "Os outros motoristas: aos olhos da coluna, rivais e inimigos.", facts: () => [['cars', `${3 * M.CARS}`]] },
  driver: { text: "O motorista, tratado por “tú”: o leitor é posto ao volante.", facts: () => [['narration', "segunda pessoa, monólogo interior"]] },
  light: { text: "A luz vermelha: “¡Rojjjjo! ¡Rojo de nuevo!”", facts: s => [['now', M.monteroU(M.U(s, 'montero')).green ? 'green' : 'red']] },
  clock: { text: "A coluna marca a hora ao minuto enquanto o carro mal se move.", facts: s => [['time', M.hm(M.monteroU(M.U(s, 'montero')).min)]] },
  timeline: { text: `${M.TL.from}–${M.TL.to}: os anos das obras da unidade.`, facts: s => [['year', `${Math.floor(M.tlYear(M.U(s, 'contexts')))}`]] },
  chicano: { text: `O movimento chicano, ${M.SPANS[0].a}–${M.SPANS[0].b}: direitos civis, trabalhadores rurais, escolas, uma literatura própria.`, facts: () => [['works', "Ulibarrí 1964, Rivera 1971"]] },
  transicion: { text: `La Transición, ${M.SPANS[1].a}–${M.SPANS[1].b}: da ditadura à democracia.`, facts: () => [['work', "Montero 1982"]] },
  works: { text: "As obras obrigatórias, por ano da primeira publicação.", facts: () => M.WORKS.map(w => [w.what, `${w.y}`]) },
  events: { text: "Três datas para o contexto.", facts: () => M.EVENTS.map(e => [`${e.y}`, e.what]) },
  frqs: { text: "As quatro questões discursivas, por parcela da nota da prova.", facts: () => M.FRQS.map(f => [f.name, `${f.pct}% · ${f.pts} pts`]) },
  textA: { text: "Texto 1, da lista obrigatória: um recurso e seu efeito sobre o tema.", facts: () => [['needs', "um recurso, evidência citada"]] },
  textB: { text: "Texto 2, fora da lista: um recurso e seu efeito sobre o mesmo tema.", facts: () => [['needs', "um recurso, evidência citada"]] },
  thesis: { text: "A tese compara: como os dois textos desenvolvem o tema, em semelhanças e diferenças.", facts: () => [["nota máxima", "comparação explícita, 2+ recursos"]] },
};
