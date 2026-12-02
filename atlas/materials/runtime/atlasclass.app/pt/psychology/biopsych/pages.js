// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const mv = v => `${v < 0 ? '−' : '+'}${Math.abs(v)} mV`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const K = k => M.KIN.find(x => x.key === k);
const SEL_LAST = M.SEL.gens - 1;
const remMin = M.REM_MIN;
const tone = f => pc(M.placeOf(f));

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Bases biológicas do comportamento", sub: "genes, neurônios, o cérebro, o sono e os sentidos",
    body: `
      <p class="lede">Todo pensamento, sentimento e ato é algo que um corpo faz: células enviando sinais a células, substâncias químicas transportadas pelo sangue, um cérebro construído com partes moldadas pela evolução.</p>
      <p>A figura mostra o evento básico. Um neurônio recebe mensagens em seus dendritos (azul). Quando chegam o bastante, ele dispara: um <b>potencial de ação</b> (vermelho) corre pelo seu axônio até os terminais, onde passa a mensagem adiante. Um eletrodo no axônio registra o pico: a voltagem salta de ${mv(M.AP.rest)} para cerca de ${mv(M.AP.peak)} e volta em poucos milissegundos.</p>
      <p>Este capítulo cobre, em ordem: como a hereditariedade e o ambiente juntos moldam o comportamento; como o sistema nervoso é organizado; como os neurônios disparam e se comunicam, e como hormônios e drogas alteram essa comunicação; o que fazem as partes do cérebro e como sabemos; o sono e o ritmo diário; e a sensação, o primeiro passo do mundo para a mente.</p>
      <p>O exame de AP dá a esta unidade 15–25% de sua seção de múltipla escolha. Suas questões descrevem uma pessoa, um paciente ou um estudo e pedem que você nomeie a estrutura, o processo ou a substância química envolvida, explique um resultado ou leia um gráfico ou uma tabela.</p>`,
    cam: { target: [ST.neuron - 0.8, 2.2, 0], az: -8, el: 10, dist: 62 }, lit: 'spike', look: {}, scene: 'neuron',
    fig: "Um neurônio dispara",
  },
  {
    kicker: '1.1', title: "Natureza e criação", sub: "estudos de família, gêmeos e adoção; herdabilidade",
    body: `
      <p class="lede">Uma característica está nos genes ou na criação? Quase sempre nos dois, trabalhando juntos: os genes definem uma faixa, e o ambiente decide onde nela a pessoa fica.</p>
      <p>A <b>genética comportamental</b> separa os dois usando pessoas que compartilham quantidades diferentes de cada um:</p>
      <ul>
        <li><b>Estudos de família</b>: uma característica é comum nas famílias? Pode ser, pelos genes ou por um lar compartilhado, então só as famílias não conseguem distingui-los.</li>
        <li><b>Estudos de gêmeos</b>: gêmeos <b>idênticos (monozigóticos)</b> vêm de um único óvulo fertilizado e compartilham todos os genes; gêmeos <b>fraternos (dizigóticos)</b> vêm de dois óvulos e compartilham cerca de metade, como quaisquer irmãos. Se gêmeos idênticos são mais parecidos que gêmeos fraternos criados no mesmo lar, os genes importam. Gêmeos idênticos <b>criados separados</b> compartilham genes, mas não um lar.</li>
        <li><b>Estudos de adoção</b>: crianças adotadas compartilham o lar com a família adotiva e os genes com a biológica. Parecer-se com os pais biológicos aponta para os genes; parecer-se com a família adotiva aponta para o ambiente.</li>
      </ul>
      <p>A figura traz correlações hipotéticas no padrão que esses estudos encontram: gêmeos idênticos criados juntos ${K('mzT').r.toFixed(2)}, separados ${K('mzA').r.toFixed(2)}, gêmeos fraternos ${K('dzT').r.toFixed(2)}, irmãos adotivos ${K('adopt').r.toFixed(2)}. Os genes aparecem na queda de idênticos para fraternos; o lar aparece no fato de que irmãos adotivos chegam a ser parecidos.</p>
      <p>A <b>herdabilidade</b> é a parcela da <i>variação</i> de uma característica <i>dentro de um grupo</i> que se deve aos genes. Ela não diz nada sobre uma pessoa, nem sobre diferenças <i>entre</i> grupos. Também depende do ambiente: quanto mais parecido o entorno de todos, mais do que difere fica por conta dos genes. A <b>epigenética</b> estuda como a experiência liga e desliga genes sem alterá-los.</p>`,
    cam: { target: [ST.twins - 0.4, 1.0, 0], az: -6, el: 10, dist: 44 }, lit: 'kin', look: {}, scene: 'twins',
    fig: "Genes compartilhados, lares compartilhados",
  },
  {
    kicker: '1.1', title: "A evolução e seu mau uso", sub: "seleção natural, psicologia evolucionista, eugenia",
    body: `
      <p class="lede">Por que as pessoas compartilham tantas tendências: gosto por comida doce e gordurosa, cautela com cobras e alturas, um forte vínculo com os filhos? A psicologia evolucionista responde com a seleção natural.</p>
      <p><b>Seleção natural</b> (Charles Darwin, <i>A origem das espécies</i>, 1859): os indivíduos variam; algumas variações são herdadas; as que ajudam um organismo a sobreviver e se reproduzir em seu ambiente são transmitidas com mais frequência e se espalham pelas gerações.</p>
      <p>A figura executa um caso hipotético. Uma característica (vermelho) torna seus portadores duas vezes mais propensos a deixar descendentes. Ela começa em ${pc(M.SELP[0])} da população, ${M.SELN[0]} de cada ${M.SEL.row}; depois de ${SEL_LAST} gerações está em ${pc(M.SELP[SEL_LAST])}, ${M.SELN[SEL_LAST]} de ${M.SEL.row}. Nada a escolheu: os portadores simplesmente deixaram mais filhos.</p>
      <p>A <b>psicologia evolucionista</b> pergunta quais comportamentos e processos mentais foram selecionados porque ajudaram nossos ancestrais. Suas explicações funcionam melhor para características que quase todos compartilham, e precisam ser testadas, não apenas contadas como histórias depois do fato.</p>
      <p>A <b>eugenia</b> é o exemplo de hereditariedade mal utilizada. Francis Galton cunhou a palavra em 1883 para designar o aprimoramento de uma população controlando quem se reproduz. No início dos anos 1900, muitos estados dos EUA aprovaram leis de esterilização forçada, mantidas pela Suprema Corte em <i>Buck v. Bell</i> (1927), e a Alemanha nazista usou a eugenia para justificar esterilização e assassinato. Ela se apoiava em ciência ruim: ignorava o ambiente, tratava as características como fixas e confundia diferenças dentro de um grupo com diferenças entre grupos.</p>`,
    cam: { target: [ST.select, 2.4, 0], az: -4, el: 22, dist: 54 }, lit: 'trait', look: {}, scene: 'select',
    fig: "Uma característica se espalha pela seleção",
  },
  {
    kicker: '1.2', title: "O sistema nervoso", sub: "central e periférico; somático e autônomo",
    body: `
      <p class="lede">O sistema nervoso é a rede de comunicação rápida do corpo, e se divide em partes conforme onde estão e o que controlam.</p>
      <ul>
        <li>O <b>sistema nervoso central (SNC)</b>: o cérebro e a medula espinhal. A medula espinhal leva mensagens entre o corpo e o cérebro e comanda reflexos simples por conta própria.</li>
        <li>O <b>sistema nervoso periférico (SNP)</b>: todos os nervos fora do cérebro e da medula espinhal, ligando-os ao resto do corpo. Um nervo é um feixe de axônios.</li>
      </ul>
      <p>O sistema periférico tem duas partes:</p>
      <ul>
        <li><b>Sistema nervoso somático</b>: controle voluntário dos músculos esqueléticos e a entrada sensorial vinda da pele, dos músculos e dos sentidos. Levantar a mão para responder é somático.</li>
        <li><b>Sistema nervoso autônomo</b>: controle automático das glândulas e dos órgãos internos (batimentos cardíacos, digestão, ritmo respiratório). Tem duas divisões, <b>simpática</b> e <b>parassimpática</b>, na próxima página.</li>
      </ul>
      <p>A figura traça um caminho de cada vez, do sistema inteiro até uma divisão. No exame, classifique o exemplo: um reflexo no joelho (a medula espinhal, SNC); digitar uma mensagem (somático); o coração disparado antes de um discurso (autônomo, simpático).</p>`,
    cam: { target: [ST.tree, 4.4, 0], az: -4, el: 8, dist: 74 }, lit: 'path', look: {}, scene: 'tree',
    fig: "As divisões do sistema nervoso",
  },
  {
    kicker: '1.2', title: "Luta ou fuga, repouso e digestão", sub: "as divisões simpática e parassimpática",
    body: `
      <p class="lede">O sistema nervoso autônomo tem duas divisões que puxam em sentidos opostos, mantendo em equilíbrio o estado interno do corpo (homeostase).</p>
      ${tbl(['', "simpático: excita", "parassimpático: acalma"], [["frequência cardíaca", 'faster', 'slower'], ['breathing', 'faster', 'slower'], ['pupils', 'dilate', 'contract'], ['digestion', 'slows', 'resumes'], ["glândulas suprarrenais", "liberam adrenalina", '—']])}
      <p>A divisão <b>simpática</b> prepara o corpo para a ação numa emergência: luta ou fuga. A divisão <b>parassimpática</b> o acalma depois e conserva energia: repouso e digestão.</p>
      <p>A figura acompanha uma frequência cardíaca hipotética por ${M.HR.min} minutos. Em repouso ela é de ${M.HR.rest} batimentos por minuto; um alarme repentino (um quase acidente no trânsito) e a divisão simpática a leva a ${M.HR.alarm} em instantes; depois a divisão parassimpática a traz de volta a ${M.HR.rest} mais devagar.</p>
      <p>As duas divisões trabalham o tempo todo, em equilíbrio. O estresse que mantém a divisão simpática ativa por semanas desgasta o corpo; a unidade sobre estresse volta a isso.</p>`,
    cam: { target: [ST.heart - 0.4, 2.2, 0], az: -6, el: 8, dist: 56 }, lit: 'sympH', look: {}, scene: 'heart',
    fig: "Frequência cardíaca durante um alarme",
  },
  {
    kicker: '1.3', title: "O neurônio", sub: "suas partes, as células da glia e o arco reflexo",
    body: `
      <p class="lede">Um neurônio é uma célula especializada em transportar mensagens. Cada uma de suas partes tem uma função, e a mensagem sempre segue em um só sentido: dendritos, corpo celular, axônio, terminais.</p>
      <ul>
        <li>Os <b>dendritos</b> recebem mensagens de outros neurônios.</li>
        <li>O <b>corpo celular (soma)</b> contém o núcleo, mantém a célula viva e soma as mensagens que chegam.</li>
        <li>O <b>axônio</b> conduz o potencial de ação para longe do corpo celular, às vezes por mais de um metro.</li>
        <li>A <b>bainha de mielina</b> é um isolante gorduroso que envolve muitos axônios. Entre os segmentos há intervalos (nódulos), e o sinal salta de nódulo em nódulo, de modo que os axônios mielinizados conduzem muito mais rápido. Na <b>esclerose múltipla</b>, o sistema imunológico destrói a mielina, atrasando as mensagens para os músculos: fraqueza, dormência e perda de controle.</li>
        <li>Os <b>terminais do axônio</b> (botões terminais) liberam a mensagem para a célula seguinte através da <b>sinapse</b>.</li>
      </ul>
      <p>As <b>células gliais</b> (glia) são as células de apoio do sistema nervoso: fornecem estrutura, isolamento (produzem a mielina), comunicação e transporte de resíduos.</p>
      <p>Os neurônios são de três tipos funcionais. Os <b>neurônios sensoriais</b> (aferentes) levam informação do corpo ao SNC; os <b>neurônios motores</b> (eferentes) levam ordens do SNC aos músculos e glândulas; os <b>interneurônios</b>, dentro do cérebro e da medula espinhal, ligam os dois. Toque num fogão quente e um <b>arco reflexo</b> percorre neurônio sensorial → interneurônio na medula espinhal → neurônio motor: sua mão recua antes que a mensagem de dor chegue ao cérebro.</p>`,
    cam: { target: [ST.neuron - 1.2, 4.8, 0], az: -10, el: 14, dist: 52 }, lit: 'myelin', look: {}, scene: 'neuron',
    fig: "As partes de um neurônio",
  },
  {
    kicker: '1.3', title: "O potencial de ação", sub: "potencial de repouso, limiar, tudo ou nada, período refratário",
    body: `
      <p class="lede">Um neurônio dispara deixando átomos carregados (íons) fluírem pela membrana. O potencial de ação é uma breve inversão elétrica que percorre todo o comprimento do axônio.</p>
      <ul>
        <li><b>Potencial de repouso</b>: em repouso, o interior do axônio é negativo, cerca de ${mv(M.AP.rest)}, porque a membrana mantém os íons positivos de sódio (Na⁺) principalmente do lado de fora. Ele está polarizado, pronto para disparar.</li>
        <li><b>Limiar</b>: as mensagens que chegam empurram a voltagem para cima ou para baixo. Se as excitatórias superam as inibitórias o suficiente para chegar a cerca de ${mv(M.AP.thresh)} (azul), o neurônio dispara.</li>
        <li><b>Despolarização</b>: os canais de sódio se abrem, o Na⁺ entra com força e o interior sobe a cerca de ${mv(M.AP.peak)}. Logo ao lado acontece o mesmo, e no seguinte também: o pico avança pelo axônio.</li>
        <li><b>Repolarização</b>: os íons de potássio (K⁺) saem e a voltagem volta a cair, brevemente abaixo do repouso. Durante o <b>período refratário</b> o neurônio não consegue disparar de novo; precisa se restabelecer.</li>
      </ul>
      <p>Na figura, o pico passa pelo eletrodo em ${M.T.peak} ms, sobe em ${M.T.peak - M.T.cross} ms e desce em ${M.T.low - M.T.peak}; em ${M.T.rest} ms a membrana está de volta ao repouso.</p>
      <p>O disparo é <b>tudo ou nada</b>: um neurônio dispara por completo ou não dispara, e todo potencial de ação tem o mesmo tamanho. Um estímulo mais forte não produz um pico maior. Ele faz o neurônio disparar com mais frequência e faz mais neurônios dispararem.</p>`,
    cam: { target: [ST.neuron, 0.8, 0], az: -4, el: 6, dist: 46 }, lit: 'trace', look: {}, scene: 'neuron',
    fig: "A voltagem no eletrodo",
  },
  {
    kicker: '1.3', title: "A sinapse e os neurotransmissores", sub: "liberação, ligação, recaptação; excitatório e inibitório",
    body: `
      <p class="lede">Os neurônios não se tocam. O potencial de ação para no terminal, e uma substância química leva a mensagem através da fenda.</p>
      <p>A figura executa tudo em ordem. O potencial de ação chega ao terminal do axônio; bolsas chamadas <b>vesículas</b> liberam moléculas de <b>neurotransmissor</b> (vermelho) na <b>fenda sináptica</b>; elas se ligam aos <b>sítios receptores</b> (azul) do neurônio receptor, cada um moldado para um neurotransmissor como uma fechadura para uma chave. A ligação é <b>excitatória</b> (torna o neurônio seguinte mais propenso a disparar) ou <b>inibitória</b> (menos propenso). Depois, o neurônio emissor recolhe as sobras: a <b>recaptação</b>.</p>
      ${tbl(['neurotransmitter', 'does', "quando algo dá errado"], M.NT.map(n => [n.name, n.does, n.note]))}
      <p>Na <b>miastenia grave</b>, o sistema imunológico ataca os receptores de acetilcolina onde os nervos encontram os músculos, e os músculos enfraquecem. As questões do exame descrevem sintomas e perguntam qual neurotransmissor está envolvido: tremores e dificuldade para iniciar movimentos, dopamina; um ‘barato do corredor’ que alivia a dor, endorfinas.</p>`,
    cam: { target: [ST.synapse - 0.3, 4.6, 0], az: -6, el: 8, dist: 44 }, lit: 'nt', look: {}, scene: 'synapse',
    fig: "Através da sinapse",
  },
  {
    kicker: '1.3', title: "Drogas psicoativas", sub: "agonistas, antagonistas, inibidores de recaptação; tolerância e abstinência",
    body: `
      <p class="lede">As drogas psicoativas mudam a percepção, o humor ou o comportamento alterando o que acontece na sinapse.</p>
      <ul>
        <li>Um <b>agonista</b> imita um neurotransmissor: liga-se e o receptor dispara (ou aumenta a liberação do transmissor). A morfina e outros opioides são agonistas nos receptores das endorfinas.</li>
        <li>Um <b>antagonista</b> liga-se sem disparar e bloqueia o receptor. O curare, um veneno, bloqueia os receptores de acetilcolina e paralisa; a naloxona bloqueia os receptores opioides e reverte uma overdose.</li>
        <li>Um <b>inibidor de recaptação</b> bloqueia a recaptação, de modo que o transmissor fica na fenda e continua agindo. Antidepressivos ISRS como a fluoxetina (Prozac) bloqueiam a recaptação da serotonina; a cocaína bloqueia a recaptação da dopamina.</li>
      </ul>
      ${tbl(['class', 'examples', 'effect'], M.CLASSES.map(c => [c.name, c.ex, c.does]))}
      <p>Com o uso repetido, o cérebro se adapta. <b>Tolerância</b>: a mesma dose tem menos efeito, então o usuário precisa de mais. <b>Abstinência</b>: desconforto e sofrimento quando o uso para. <b>Dependência</b> (transtorno por uso de substância): desejo e uso compulsivos apesar dos danos. O álcool, um depressor, reduz as inibições e retarda as reações e o julgamento.</p>`,
    cam: { target: [ST.drugs, 2.8, 0], az: -4, el: 10, dist: 72 }, lit: 'danta', look: {}, scene: 'drugs',
    fig: "Imitar, bloquear, manter",
  },
  {
    kicker: '1.3', title: "O sistema endócrino", sub: "glândulas e hormônios",
    body: `
      <p class="lede">Um segundo sistema de comunicação, mais lento: as glândulas liberam <b>hormônios</b>, mensageiros químicos que viajam na corrente sanguínea até todas as partes do corpo.</p>
      <p>A figura compara os dois. Um sinal nervoso (azul) atravessa em milissegundos até um alvo; um hormônio (vermelho) se arrasta pelo sangue por segundos a minutos e alcança tudo, mas seu efeito dura mais. Algumas substâncias são as duas coisas: a noradrenalina é um neurotransmissor e, vinda das glândulas suprarrenais, um hormônio.</p>
      ${tbl(['gland', 'hormone', 'effect'], M.GLANDS.map(g => [g.name, g.hormone, g.does]))}
      <p>O <b>hipotálamo</b>, no cérebro, controla a <b>hipófise</b>, que por sua vez dirige as outras glândulas: a ligação cérebro–sistema endócrino. Numa emergência, o sistema nervoso simpático manda as glândulas suprarrenais liberarem adrenalina, que mantém o corpo excitado depois que o perigo passou.</p>
      <p>A fome é um equilíbrio entre dois hormônios: a <b>grelina</b>, de um estômago vazio, diz para comer; a <b>leptina</b>, das células de gordura, diz que o corpo já tem o bastante. A melatonina e o ritmo diário voltam no tópico 1.5.</p>`,
    cam: { target: [ST.hormones, 3.8, 0], az: -4, el: 8, dist: 54 }, lit: 'hormone', look: {}, scene: 'hormones',
    fig: "O sangue é lento; os nervos são rápidos",
  },
  {
    kicker: '1.4', title: "Dentro do cérebro", sub: "o tronco encefálico, o cerebelo e o sistema límbico",
    body: `
      <p class="lede">O cérebro é construído em camadas. As partes mais antigas, no fundo, mantêm você vivo; as mais novas, o córtex, envolvem as outras. A figura afasta o córtex.</p>
      <ul>
        <li>O <b>tronco encefálico</b>, onde a medula espinhal entra no crânio. Seu <b>bulbo</b> controla os batimentos cardíacos e a respiração; a <b>ponte</b> ajuda a coordenar o movimento e o sono. O <b>sistema ativador reticular</b>, uma rede que o atravessa, controla a excitação: dano a ele pode causar coma.</li>
        <li>O <b>cerebelo</b> (‘pequeno cérebro’), na parte de trás: equilíbrio, coordenação e tempo, e memórias de habilidades. O álcool o prejudica, e por isso o teste do bafômetro de campo pede que se ande em linha reta.</li>
        <li>O <b>tálamo</b>, a central sensorial: retransmite ao córtex todos os sentidos, exceto o olfato.</li>
        <li>O <b>sistema límbico</b>: o <b>hipotálamo</b> (fome, sede, temperatura corporal, comportamento sexual; controla a hipófise); a <b>amígdala</b> (emoção, sobretudo medo e agressividade); o <b>hipocampo</b> (formação de novas memórias explícitas: depois que uma cirurgia em 1953 removeu boa parte dos dois hipocampos, o paciente H.M. não conseguia mais formá-las).</li>
        <li>O <b>centro de recompensa</b>: vias da dopamina, incluindo o núcleo accumbens, que tornam prazerosos o comer, o sexo e a recompensa social. As drogas que viciam tomam conta delas.</li>
      </ul>`,
    cam: { target: [ST.brain + 0.3, 2.4, 0], az: -6, el: 6, dist: 46 }, lit: 'limbic', look: { cut: 1 }, scene: 'brain',
    fig: "Sob o córtex",
  },
  {
    kicker: '1.4', title: "O córtex cerebral", sub: "os quatro lobos e como estudamos o cérebro",
    body: `
      <p class="lede">O córtex cerebral é a camada externa, fina e enrugada, dos dois hemisférios: pensamento, planejamento, linguagem e percepção. Cada hemisfério tem quatro lobos.</p>
      <ul>
        <li><b>Lobo frontal</b>, logo atrás da testa: pensamento de ordem superior e <b>funções executivas</b>, sobretudo no <b>córtex pré-frontal</b>, que planeja, julga, controla impulsos e abriga a personalidade. Na parte de trás, o <b>córtex motor</b> controla o movimento voluntário.</li>
        <li><b>Lobo parietal</b>: na frente, o <b>córtex somatossensorial</b> registra o toque e a posição do corpo; atrás dele, o espaço e os números.</li>
        <li><b>Lobo occipital</b>, na parte de trás: visão.</li>
        <li><b>Lobo temporal</b>, acima das orelhas: audição e compreensão da linguagem.</li>
      </ul>
      <p>Nas faixas motora e somatossensorial, as partes do corpo mais sensíveis ou controladas com mais precisão (lábios, língua, dedos) ganham mais córtex. A maior parte do córtex são <b>áreas de associação</b>, que ligam sentidos, memória e planos. Duas áreas da linguagem ficam, na maioria das pessoas, no hemisfério esquerdo: a <b>área de Broca</b> (frontal) produz a fala, e sua lesão deixa a fala hesitante e custosa; a <b>área de Wernicke</b> (temporal) a compreende, e sua lesão deixa a fala fluente, com pouco sentido. Um distúrbio de linguagem causado por lesão cerebral como essas é uma <b>afasia</b>.</p>
      <p><b>Como sabemos.</b> <b>Estudos de caso</b>: Phineas Gage sobreviveu a uma barra de ferro que atravessou seu lobo frontal em ${M.CASES.gage}, e amigos disseram que sua personalidade mudou; Paul Broca (${M.CASES.broca}) e Carl Wernicke (${M.CASES.wernicke}) estudaram pacientes que haviam perdido a fala. <b>Lesão experimental</b>: remover ou destruir tecido, em animais. O <b>EEG</b> registra a atividade elétrica a partir do couro cabeludo: excelente precisão temporal, localização ruim. A <b>fMRI</b> acompanha o fluxo sanguíneo para as áreas ativas: boa localização, mais lenta. PET e exames comuns de MRI ou TC acrescentam função e estrutura.</p>`,
    cam: { target: [ST.brain, 3, 0], az: -8, el: 8, dist: 46 }, lit: 'cortex', look: { cut: 0 }, scene: 'brain',
    fig: "Os lobos do córtex",
  },
  {
    kicker: '1.4', title: "Dois hemisférios, um cérebro", sub: "pesquisa com cérebro dividido, lateralização e plasticidade",
    body: `
      <p class="lede">Os dois hemisférios parecem iguais, e cada um controla e sente o lado oposto do corpo: o hemisfério direito move a mão esquerda. Eles dividem o trabalho pelo <b>corpo caloso</b>, uma faixa grossa de axônios entre os dois.</p>
      <p>Para impedir que uma epilepsia grave se espalhe, cirurgiões já cortaram o corpo caloso. Roger Sperry e Michael Gazzaniga testaram esses pacientes de <b>cérebro dividido</b> (Sperry dividiu o Prêmio Nobel em ${M.CASES.sperry}). O truque está na fiação do olho: tudo que está no <b>campo visual esquerdo</b> vai para o <b>hemisfério direito</b>, vindo dos dois olhos.</p>
      <p>A figura exibe rapidamente um(a) ${M.WORD} à esquerda de onde a pessoa está olhando. Com o corpo caloso intacto, a imagem cruza para o hemisfério esquerdo, onde geralmente fica a linguagem, e a pessoa diz ‘${M.WORD}’. Com ele cortado, o hemisfério direito tem a imagem mas não consegue falar: a pessoa diz que não viu nada, e ainda assim a mão esquerda, que o hemisfério direito controla, escolhe o(a) ${M.WORD} de uma pilha.</p>
      <p>Isso é a <b>especialização hemisférica</b> (lateralização): na maioria das pessoas o hemisfério esquerdo predomina na linguagem e o direito nas tarefas espaciais e no reconhecimento de rostos. Num cérebro intacto, porém, os dois trabalham em quase tudo; pessoas de ‘cérebro esquerdo’ e de ‘cérebro direito’ são um mito.</p>
      <p><b>Neuroplasticidade</b>: o cérebro muda com a experiência e depois de lesões. Crianças que perdem um hemisfério inteiro numa cirurgia podem recuperar grande parte do que ele fazia; o aprendizado fortalece as conexões que são usadas; em pessoas cegas de nascença, o córtex visual é posto para trabalhar com o tato e a audição.</p>`,
    cam: { target: [ST.split - 1.4, 0.8, -2.4], az: 0, el: 58, dist: 46 }, lit: 'callosumS', look: {}, scene: 'split',
    fig: "O cérebro dividido",
  },
  {
    kicker: '1.5', title: "Consciência e o ritmo diário", sub: "ritmo circadiano, o núcleo supraquiasmático, melatonina",
    body: `
      <p class="lede">A <b>consciência</b> é a nossa percepção de nós mesmos e do que nos cerca. Ela muda ao longo do dia, e o sono é sua maior mudança.</p>
      <p>O corpo funciona segundo um <b>ritmo circadiano</b>, um relógio biológico de cerca de 24 horas que faz variar o estado de alerta, a temperatura corporal e os hormônios. Seu relógio-mestre é o <b>núcleo supraquiasmático (NSQ)</b>, no hipotálamo. O NSQ lê a luz pelos olhos; no escuro, sinaliza à <b>glândula pineal</b> que libere <b>melatonina</b>, que nos dá sono, e a luz da manhã a desliga.</p>
      <p>A figura desenha o padrão (curvas ilustrativas): a melatonina (azul) sobe à noite e atinge o pico na madrugada; o estado de alerta (vermelho) é mais baixo antes do amanhecer, cai depois do almoço e atinge o pico no fim da tarde e à noite.</p>
      <p>Quando o relógio e o dia discordam, sofremos. O <b>jet lag</b> e o <b>trabalho em turnos</b> colocam o sono no ponto errado do ritmo; telas brilhantes tarde da noite atrasam a melatonina e empurram o sono para mais tarde. O ritmo dos adolescentes é mais tardio que o dos adultos, e por isso os horários escolares muito cedo são difíceis para eles.</p>`,
    cam: { target: [ST.circadian, 2.2, 0], az: -4, el: 6, dist: 46 }, lit: 'alert', look: {}, scene: 'circadian',
    fig: "O ritmo de um dia",
  },
  {
    kicker: '1.5', title: "Os estágios do sono", sub: "NREM 1, 2 e 3, e REM",
    body: `
      <p class="lede">Um EEG mostra que o sono não é um estado único, mas um ciclo de estágios, repetido a cada 90 minutos mais ou menos ao longo da noite.</p>
      ${tbl(['stage', 'EEG', "o que acontece"], [["acordado, relaxado", "ondas alfa", "calmo, olhos fechados"], ["NREM 1", "ondas teta", "sono leve; sensações hipnagógicas, como a de cair"], ["NREM 2", "fusos do sono, complexos K", "claramente dormindo; o estágio que ocupa mais tempo"], ["NREM 3", "ondas delta", "sono profundo: difícil acordar; liberação do hormônio do crescimento"], ['REM', "ondas rápidas, como na vigília", "movimentos rápidos dos olhos; sonhos vívidos; músculos paralisados"]])}
      <p>O REM é chamado de <b>sono paradoxal</b>: o cérebro está tão ativo quanto na vigília e a frequência cardíaca e a respiração se aceleram, mas os músculos do corpo estão relaxados a ponto da paralisia, de modo que os sonhos não são encenados.</p>
      <p>A noite idealizada da figura mostra o padrão. O sono profundo NREM 3 vem nos primeiros ciclos e vai sumindo; os períodos de REM (vermelho) ficam mais longos rumo à manhã, de ${remMin[0]} minutos no primeiro ciclo a ${remMin[remMin.length - 1]} no último. Das ${M.SLEEP_H.toFixed(2).replace(/0$/, '')} horas de sono, o REM ocupa ${pc(M.SHARE.REM)}, o NREM 2 ${pc(M.SHARE.N2)} e o NREM 3 ${pc(M.SHARE.N3)}.</p>`,
    cam: { target: [ST.hypno - 0.6, 2.2, 0], az: -4, el: 6, dist: 54 }, lit: 'eeg', look: {}, scene: 'hypno',
    fig: "Uma noite de sono",
  },
  {
    kicker: '1.5', title: "Por que dormimos, por que sonhamos", sub: "teorias do sono e dos sonhos; distúrbios do sono",
    body: `
      <p class="lede">Passamos cerca de um terço da vida dormindo. As teorias explicam para que serve o sono e o que pode dar errado.</p>
      <p><b>Por que dormir.</b> <b>Restauração</b>: o sono permite que o corpo e o cérebro se reparem e se recuperem. <b>Consolidação da memória</b>: o sono, especialmente o profundo e o REM, fortalece o que foi aprendido no dia. O sono profundo também libera hormônio do crescimento. Sem dormir, atenção, humor, memória e imunidade sofrem; quem é privado de REM apresenta <b>rebote de REM</b>, mais REM do que o normal nas noites seguintes.</p>
      <p><b>Por que sonhar.</b> A <b>teoria da ativação-síntese</b> (Hobson e McCarley): no REM, o tronco encefálico envia atividade neural aleatória para cima e o córtex a tece numa história. A <b>teoria da consolidação</b>: os sonhos fazem parte da triagem e do armazenamento das memórias do dia pelo cérebro.</p>
      ${tbl(['disorder', "o que acontece"], [["Insônia", "dificuldade persistente para pegar no sono ou continuar dormindo"], ["Narcolepsia", "ataques repentinos de sono, muitas vezes caindo direto no REM"], ["Apneia do sono", "a respiração para repetidamente; quem dorme acorda por instantes sem perceber"], ["Transtorno comportamental do sono REM", "a paralisia do REM falha, e quem dorme encena os sonhos"], ["Sonambulismo", "andar durante o sono profundo NREM 3; mais comum em crianças"]])}
      <p>Perturbações do sono prejudicam o desempenho físico e cognitivo no dia seguinte; tratar os distúrbios do sono e manter um horário regular de sono melhoram o desempenho em vigília e o bem-estar. No exame, o estágio indica o distúrbio: encenar um sonho aponta para o REM; sonambulismo e terror noturno, para o NREM 3 profundo.</p>`,
    cam: { target: [ST.hypno - 3.2, 2.0, 0], az: -4, el: 6, dist: 44 }, lit: 'rem', look: {}, scene: 'hypno',
    fig: "O REM aumenta rumo à manhã",
  },
  {
    kicker: '1.6', title: "Sensação e limiares", sub: "limiar absoluto, detecção de sinal, lei de Weber, adaptação",
    body: `
      <p class="lede"><b>Sensação</b> é como os órgãos dos sentidos detectam a energia do mundo e a transformam em sinais neurais: a <b>transdução</b>. A <b>percepção</b>, no próximo capítulo, é como o cérebro organiza e interpreta esses sinais.</p>
      <p>O <b>limiar absoluto</b> é o estímulo mais fraco que uma pessoa detecta em 50% das vezes. Na figura (dados hipotéticos), a detecção aumenta com a intensidade, e o limiar é onde a curva cruza a metade. Um estímulo abaixo dele é <b>subliminar</b>.</p>
      <p><b>Teoria da detecção de sinal</b>: perceber ou não um estímulo fraco depende da força dele e de nós: expectativa, motivação, cansaço. Um radiologista instruído a procurar um tumor relata mais casos, verdadeiros e falsos.</p>
      ${tbl(['', "diz sim", "diz não"], M.SDT)}
      <p>O <b>limiar diferencial</b> (diferença mal perceptível, JND) é a menor mudança detectada em metade das vezes. A <b>lei de Weber</b>: ele é uma proporção constante do estímulo original, não uma quantidade constante. Com uma fração de Weber hipotética de ${100 * M.WEBER.k}% para o peso, quem segura 100 g percebe uma mudança de ${M.jnd(100)} g; segurando 400 g, é preciso ${M.jnd(400)} g.</p>
      <p><b>Adaptação sensorial</b>: a sensibilidade diminui diante de um estímulo que não muda (você deixa de sentir o cheiro da própria casa). <b>Interação sensorial</b>: um sentido afeta outro (o olfato modela o paladar). Na <b>sinestesia</b>, um sentido aciona outro: ouvir uma nota e ver uma cor.</p>`,
    cam: { target: [ST.thresh - 0.4, 2.2, 0], az: -4, el: 6, dist: 56 }, lit: 'absolute', look: {}, scene: 'thresh',
    fig: "Limiares",
  },
  {
    kicker: '1.6', title: "Visão", sub: "o olho, bastonetes e cones, e duas teorias da cor",
    body: `
      <p class="lede">A luz entra pela <b>córnea</b>, passa pela <b>pupila</b> (cujo tamanho é regulado pela <b>íris</b>) e é focalizada pelo <b>cristalino</b>, que muda de forma para perto e para longe (acomodação), sobre a <b>retina</b>, no fundo do olho. A imagem ali é invertida; o cérebro a endireita. Se o olho focaliza a imagem à frente da retina, as coisas distantes ficam borradas (<b>miopia</b>); se atrás dela, as coisas próximas ficam borradas (<b>hipermetropia</b>).</p>
      <p>Na retina, dois tipos de receptores fazem a transdução. Os <b>bastonetes</b> enxergam com pouca luz e em preto e branco, detectando formas e movimento, mas não cor, e ocupam a periferia; fazem boa parte do trabalho quando os olhos se ajustam ao escuro (<b>adaptação ao escuro</b>). Os <b>cones</b> enxergam cor e detalhes finos com luz forte e se concentram na <b>fóvea</b>, o centro do foco. Há cerca de ${M.RODS_PER_CONE} bastonetes para cada cone. Seus sinais passam pelas células bipolares e ganglionares até o <b>nervo óptico</b>, que sai do olho no <b>ponto cego</b>, onde não há receptores (o cérebro preenche a lacuna, por isso raramente a notamos), e segue pelo tálamo até o córtex visual no lobo occipital.</p>
      <p>Duas teorias da cor estão certas, em etapas diferentes:</p>
      <ul>
        <li><b>Teoria tricromática</b> (Young e Helmholtz): três tipos de cone, mais sensíveis a comprimentos de onda curtos, médios e longos (picos perto de ${M.CONES.map(c => c.peak).join(', ')} nm na figura). Toda cor é uma proporção de suas três respostas.</li>
        <li><b>Teoria do processo oponente</b> (Hering): mais adiante na via, as células ganglionares da retina funcionam em pares opostos, vermelho–verde, azul–amarelo, preto–branco. Olhe fixamente para o vermelho, fatigue esse lado, e uma parede branca mostra uma <b>pós-imagem</b> verde.</li>
      </ul>
      <p>A <b>deficiência de visão de cores</b> vem de dano ou irregularidades em um ou mais tipos de cone ou de célula ganglionar, mais comumente vermelho–verde, e é mais frequente em homens. A maioria das pessoas com ela enxerga com dois tipos de cone (<b>dicromacia</b>); muito raramente, com um ou nenhum (<b>monocromacia</b>), e o mundo é visto em tons de cinza. Danos além do olho têm efeitos curiosos: na <b>prosopagnosia</b>, a pessoa não reconhece rostos; na <b>visão cega</b> (blindsight), a pessoa responde a coisas numa área cega que diz não ver.</p>`,
    cam: { target: [ST.eye - 1.0, 2.4, 0], az: -4, el: 6, dist: 58 }, lit: 'retina', look: {}, scene: 'eye',
    fig: "O olho e três cones",
  },
  {
    kicker: '1.6', title: "Audição", sub: "a orelha, teorias do lugar e da frequência, perda auditiva",
    body: `
      <p class="lede">O som são ondas de pressão. Sua <b>amplitude</b> é ouvida como volume (medido em decibéis) e sua <b>frequência</b> como altura do som (em hertz); as pessoas ouvem de cerca de ${M.HEAR[0]} a ${M.HEAR[1].toLocaleString('en-US')} Hz.</p>
      <p>A orelha externa canaliza o som até o <b>tímpano</b>, que vibra; três ossinhos minúsculos da orelha média (martelo, bigorna e estribo) passam a vibração à janela oval da <b>cóclea</b>, um tubo em forma de caracol cheio de líquido. As ondas no líquido fazem ondular a <b>membrana basilar</b>, curvando as <b>células ciliadas</b> sobre ela, que transduzem o movimento em sinais no nervo auditivo, retransmitidos pelo tálamo ao córtex auditivo no lobo temporal.</p>
      <p>Como ouvimos a altura do som?</p>
      <ul>
        <li><b>Teoria do lugar</b>: cada frequência faz a membrana vibrar mais em seu próprio lugar. A figura desenrola a cóclea: ${M.TONES[0].toLocaleString('en-US')} Hz atinge o pico a ${tone(M.TONES[0])} do caminho a partir do ápice, ${M.TONES[2]} Hz apenas a ${tone(M.TONES[2])}. Ela explica melhor os sons agudos.</li>
        <li><b>Teoria da frequência</b>: o nervo auditivo dispara na mesma taxa que a onda sonora. Ela explica os sons graves; um único neurônio não consegue disparar mais de cerca de 1,000 vezes por segundo.</li>
        <li><b>Princípio da salva</b>: grupos de neurônios se revezam, de modo que juntos disparam mais rápido que qualquer um sozinho.</li>
      </ul>
      <p><b>Perda auditiva de condução</b>: dano ao caminho mecânico, o tímpano ou os ossinhos da orelha média; um aparelho auditivo que amplifica ajuda. <b>Perda auditiva neurossensorial</b>: dano às células ciliadas ou ao nervo auditivo, por barulho alto ou pela idade; um implante coclear pode contornar as células ciliadas. Localizamos os sons porque uma orelha os ouve um pouco antes e um pouco mais alto que a outra.</p>`,
    cam: { target: [ST.cochlea - 1.4, 2.2, 0], az: -4, el: 12, dist: 60 }, lit: 'basilar', look: {}, scene: 'cochlea',
    fig: "Cada altura tem seu lugar",
  },
  {
    kicker: '1.6', title: "Os sentidos químicos e corporais", sub: "olfato, paladar, tato e dor; equilíbrio e posição do corpo",
    body: `
      <p class="lede">Os outros sentidos detectam substâncias químicas, pressão e a posição do próprio corpo e, como a visão e a audição, cada um transforma seu estímulo em sinais neurais.</p>
      <ul>
        <li><b>Olfato</b>: moléculas no ar se ligam a receptores no nariz, que enviam sinais ao bulbo olfatório. O olfato é o único sentido que não passa antes pelo tálamo, e se liga estreitamente à emoção e à memória. Os <b>feromônios</b> são mensagens químicas de outros membros da mesma espécie, captadas pelo sistema olfativo.</li>
        <li><b>Paladar (gustação)</b>: as papilas gustativas detectam doce, azedo, salgado, amargo, umami (saboroso) e <b>oleogustus</b> (gordura). Pessoas com muitos receptores de paladar na língua sentem os gostos com mais intensidade: os <b>superdegustadores</b>, depois os degustadores médios e os não degustadores. O que chamamos de sabor é paladar e olfato juntos, uma interação sensorial: tape o nariz e uma maçã e uma cebola têm o mesmo gosto.</li>
        <li><b>Tato</b>: receptores na pele para pressão, calor, frio e dor. ‘Quente’ é sentido quando receptores de calor e de frio são ativados ao mesmo tempo.</li>
        <li>O <b>sentido vestibular</b>: equilíbrio, a partir dos canais semicirculares e dos sáculos vestibulares no ouvido interno. A <b>cinestesia</b>: a posição e o movimento das partes do corpo, a partir de receptores em músculos, tendões e articulações; permite mover-se de forma coordenada sem olhar para os membros.</li>
      </ul>
      <p>A <b>dor</b> avisa de um dano, mas quanto dói depende de mais do que da lesão. A <b>teoria do portão da dor</b> (Melzack e Wall, 1965): um ‘portão’ na medula espinhal deixa passar ao cérebro os sinais de dor das fibras finas, e a atividade nas fibras grossas, como esfregar o local, o fecha. O cérebro também pode fechá-lo, por meio de distração e endorfinas. A figura abre o portão, depois esfrega a pele e o fecha.</p>
      <p>A dor pode até vir de um membro que não existe mais: as sensações de <b>membro fantasma</b> surgem porque o cérebro ainda tem o mapa do membro e interpreta mal a atividade nele.</p>`,
    cam: { target: [ST.gate - 4, 3.6, 0], az: -4, el: 8, dist: 44 }, lit: 'gate', look: {}, scene: 'gate',
    fig: "A comporta da dor",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const tms = s => Math.min(Math.max(M.tmsAt(M.U(s, 'neuron')), 0), M.T.span);
const kin = k => [["genes compartilhados", pc(K(k).genes)], ['home', K(k).home ? 'shared' : 'separate'], ['r', K(k).r.toFixed(2)]];
const leafOf = s => M.LEAVES[M.cycle(s, 'tree', M.LEAVES.length).k];
const hrU = s => M.U(s, 'heart');
const gland = s => M.GLANDS[M.cycle(s, 'hormones', M.GLANDS.length).k];
const inner = s => M.INNER[M.cycle(s, 'brainIn', M.INNER.length).k];
const lobe = s => M.CORTEX[M.cycle(s, 'brainCx', M.CORTEX.length).k];
const night = s => M.nightH(M.U(s, 'hypno'));
const hour = s => M.hourAt(M.U(s, 'circadian'));
const node = k => ({ text: `${M.NS[k].name}${M.NS[k].text ? `: ${M.NS[k].text}.` : ": o cérebro, a medula espinhal e todos os nervos."}`, facts: s => [["traçando agora", M.pathTo(leafOf(s)).map(n => M.NS[n].name).join(' → ')]] });
export const PLATES = {
  dendrites: { text: "Dendritos: as fibras ramificadas que recebem mensagens de outros neurônios e as levam em direção ao corpo celular.", facts: () => [['direction', "em direção ao corpo celular"]] },
  soma: { text: "O corpo celular (soma): o núcleo e a maquinaria da célula. As mensagens excitatórias e inibitórias são somadas aqui; se atingirem o limiar, o axônio dispara.", facts: s => [['membrane', `${Math.round(M.vAt(tms(s)))} mV`.replace('-', '−')]] },
  axon: { text: "O axônio: uma longa fibra que leva o potencial de ação para longe do corpo celular, até os terminais.", facts: () => [['direction', "para longe do corpo celular"]] },
  myelin: { text: "A bainha de mielina: segmentos de isolante gorduroso feitos pelas células da glia. O sinal salta os intervalos entre eles (nós), e por isso viaja muito mais rápido. A esclerose múltipla a destrói.", facts: () => [["produzida por", "células da glia"], ["perdida na", "esclerose múltipla"]] },
  terminals: { text: "Terminais do axônio (botões terminais): guardam vesículas de neurotransmissor e as liberam na sinapse.", facts: () => [["passa a mensagem", "quimicamente, através da sinapse"]] },
  spike: { text: "O potencial de ação: uma breve inversão de carga, tudo ou nada, que percorre o axônio sem se enfraquecer.", facts: s => { const f = M.spikeAt(M.tmsAt(M.U(s, 'neuron'))); return [['position', f > 0 && f < 1 ? `${pc(f)} do caminho pelo axônio` : "não está no axônio agora"], ['peak', mv(M.AP.peak)]]; } },
  inputs: { text: "Mensagens de outros neurônios chegando aos dendritos; juntas, elas empurram a célula em direção ao limiar.", facts: () => [['kinds', "excitatórias e inibitórias"]] },
  electrode: { text: "Um eletrodo de registro no axônio: mede a voltagem através da membrana num ponto, que o traçado abaixo desenha.", facts: s => [['now', `${Math.round(M.vAt(tms(s)))} mV`.replace('-', '−')]] },
  trace: { text: "A voltagem no eletrodo ao longo de oito milissegundos: repouso, subida até o limiar, o pico, a queda abaixo do repouso, o retorno.", facts: s => [['time', `${tms(s).toFixed(1)} ms`], ['voltage', `${Math.round(M.vAt(tms(s)))} mV`.replace('-', '−')], ['phase', M.phaseAt(tms(s))]] },
  threshold: { text: "O limiar: a voltagem em que os canais de sódio se abrem e o neurônio dispara.", facts: () => [['threshold', mv(M.AP.thresh)], ['rest', mv(M.AP.rest)]] },
  kin: { text: "Quão parecidos são os pares em uma característica (correlações hipotéticas): quanto mais genes compartilhados, mais parecidos; um lar compartilhado acrescenta um pouco.", facts: () => M.KIN.map(k => [k.name, k.r.toFixed(2)]) },
  homes: { text: "Azul: o lar. Um tapete é um ambiente compartilhado; dois são ambientes separados (gêmeos adotados por famílias diferentes).", facts: () => [["criados separados", "só gêmeos idênticos"]] },
  pairs: { text: "Os pares comparados. Gêmeos idênticos (vermelho) compartilham todos os genes; gêmeos fraternos e irmãos, cerca de metade; irmãos adotivos, nenhum.", facts: () => [['identical', "100% dos genes"], ["fraternos, irmãos", "cerca de 50%"], ['adoptive', '0%']] },
  generations: { text: "Seis gerações de uma população, a mais antiga na frente (uma ilustração hipotética).", facts: () => M.SELP.map((p, g) => [`generation ${g}`, `${M.SELN[g]} de ${M.SEL.row} (${pc(p)})`]) },
  trait: { text: "Portadores de uma característica herdada que dobra sua chance de deixar descendentes. A seleção, e não a intenção, a espalha.", facts: s => { const k = Math.max(M.selShown(M.U(s, 'select')), 1); return [['generation', `${k - 1}`], ['carriers', `${M.SELN[k - 1]} of ${M.SEL.row}`]]; } },
  others: { text: "Indivíduos sem a característica: sua parcela cai à medida que os portadores se reproduzem mais que eles.", facts: () => [["geração 0", `${M.SEL.row - M.SELN[0]} of ${M.SEL.row}`], [`generation ${SEL_LAST}`, `${M.SEL.row - M.SELN[SEL_LAST]} of ${M.SEL.row}`]] },
  ns: node('ns'), cns: node('cns'), pns: node('pns'), brain: node('brain'), cord: node('cord'), somatic: node('somatic'), auto: node('auto'), symp: node('symp'), para: node('para'),
  path: { text: "Um caminho do sistema nervoso inteiro até uma divisão.", facts: s => [['to', M.NS[leafOf(s)].name], ['does', M.NS[leafOf(s)].text]] },
  hrtrace: { text: "Frequência cardíaca ao longo de dez minutos (hipotética): repouso, um alarme e a calma depois.", facts: s => [['now', `${Math.round(M.hrAt(hrU(s)))} batimentos por minuto`], ['phase', M.hrPhase(hrU(s))]] },
  sympH: { text: "A divisão simpática: acelera o coração e a respiração, dilata as pupilas, retarda a digestão, libera adrenalina.", facts: () => [['rate', `${M.HR.rest} → ${M.HR.alarm} batimentos por minuto`]] },
  paraH: { text: "A divisão parassimpática: desacelera o coração, retoma a digestão, conserva energia.", facts: () => [['rate', `${M.HR.alarm} → ${M.HR.rest} batimentos por minuto`]] },
  heart: { text: "O coração, batendo na frequência do gráfico. As duas divisões chegam até ele; a que predomina define o ritmo.", facts: s => [['rate', `${Math.round(M.hrAt(hrU(s)))} batimentos por minuto`]] },
  pre: { text: "O terminal do axônio do neurônio emissor, com vesículas de neurotransmissor e um transportador de recaptação.", facts: () => [['releases', "neurotransmissor, vindo das vesículas"]] },
  spikeS: { text: "O potencial de ação chegando: ele faz as vesículas liberarem seu conteúdo.", facts: () => [['triggers', 'release']] },
  post: { text: "O neurônio receptor: seu dendrito traz os sítios receptores.", facts: () => [['response', "excitado ou inibido"]] },
  receptors: { text: "Sítios receptores: cada um se encaixa em um neurotransmissor, como uma fechadura e uma chave. A ligação abre canais na célula receptora.", facts: s => [['now', M.synStep(M.U(s, 'synapse'))]] },
  nt: { text: "Moléculas de neurotransmissor: liberadas, ligadas, depois recolhidas pela recaptação.", facts: s => [['now', M.synStep(M.U(s, 'synapse'))]] },
  dnt: { text: "O neurotransmissor do próprio cérebro se liga e o receptor dispara; depois ele deixa o receptor.", facts: () => [['result', "um sinal normal"]] },
  dago: { text: "Um agonista: uma droga com forma parecida o bastante com a do neurotransmissor para se ligar e fazer o receptor disparar.", facts: () => [['example', "morfina nos receptores de endorfina"], ['result', "o sinal, sem o transmissor"]] },
  danta: { text: "Um antagonista: uma droga que ocupa o receptor sem fazê-lo disparar, de modo que o neurotransmissor não consegue se ligar.", facts: () => [['examples', "curare (acetilcolina); naloxona (opioides)"], ['result', "nenhum sinal"]] },
  drui: { text: "Um inibidor de recaptação: tampa o transportador, de modo que o neurotransmissor fica na fenda e continua se ligando.", facts: () => [['examples', "ISRS (serotonina); cocaína (dopamina)"], ['result', "um sinal mais longo e mais forte"]] },
  blood: { text: "A corrente sanguínea: os hormônios chegam a todos os tecidos por ela, devagar.", facts: () => [['speed', "segundos a minutos"], ['reach', "o corpo inteiro"]] },
  glands: { text: "As glândulas endócrinas liberam hormônios no sangue. A que está acesa está liberando agora.", facts: s => [['now', `${gland(s).name}: ${gland(s).hormone}`], ['effect', gland(s).does]] },
  hormone: { text: "Um hormônio dando a volta pelo corpo.", facts: s => [['hormone', gland(s).hormone], ['from', gland(s).name]] },
  nerve: { text: "Um nervo, para comparar: seu sinal é rápido e vai para um único alvo.", facts: () => [['speed', 'milliseconds'], ['reach', "um alvo"]] },
  cortex: { text: "O córtex cerebral: quatro lobos de um hemisfério, vistos pelo lado esquerdo, com a frente à esquerda.", facts: s => [['lit', lobe(s).name], ['does', lobe(s).does]] },
  strips: { text: "O córtex motor (parte de trás do lobo frontal) e o córtex somatossensorial (parte da frente do lobo parietal), de cada lado do sulco central. Cada um serve ao lado oposto do corpo.", facts: () => [["córtex motor", "movimento voluntário"], ["córtex somatossensorial", "tato e posição do corpo"]] },
  language: { text: "A área de Broca (fala) e a área de Wernicke (compreensão), no hemisfério esquerdo na maioria das pessoas.", facts: () => [["Afasia de Broca", "fala hesitante, compreensão preservada"], ["Afasia de Wernicke", "fala fluente, pouco sentido"]] },
  brainstem: { text: "O tronco encefálico: o mesencéfalo, a ponte e o bulbo, com o sistema ativador reticular passando por eles.", facts: () => [['medulla', "batimentos cardíacos, respiração"], ["sistema ativador reticular", 'arousal']] },
  cerebellum: { text: "O cerebelo: equilíbrio, coordenação e tempo, e memórias de como fazer as coisas.", facts: () => [["prejudicado por", 'alcohol']] },
  limbic: { text: "Sob o córtex: o tálamo, o hipotálamo e a hipófise, a amígdala, o hipocampo e o centro de recompensa.", facts: s => [['lit', inner(s).name], ['does', inner(s).does]] },
  callosum: { text: "O corpo caloso: milhões de axônios unindo os dois hemisférios.", facts: () => [["cortado em", "cirurgia de cérebro dividido"]] },
  hemis: { text: "Hemisférios esquerdo e direito, vistos de cima. Cada um sente e move o lado oposto do corpo.", facts: () => [['language', "geralmente o esquerdo"], ["campo visual esquerdo", "vai para o hemisfério direito"]] },
  callosumS: { text: "O corpo caloso: azul. Cortado, os hemisférios não conseguem mais compartilhar o que cada um sabe.", facts: s => [['now', M.splitU(M.U(s, 'split')).cut ? 'cut' : 'intact']] },
  eyes: { text: "Os dois olhos enviam o campo visual esquerdo ao hemisfério direito, pelo quiasma óptico.", facts: () => [['crossing', "no quiasma óptico"]] },
  object: { text: `Um(a) ${M.WORD}, exibido(a) rapidamente no campo visual esquerdo.`, facts: () => [["visto por", "o hemisfério direito"]] },
  hand: { text: "A mão esquerda, movida pelo hemisfério direito: ela consegue escolher o que o hemisfério direito viu.", facts: () => [["controlada por", "o hemisfério direito"]] },
  info: { text: "A imagem a caminho pelo cérebro.", facts: s => { const p = M.splitU(M.U(s, 'split')); return [["corpo caloso", p.cut ? 'cut' : 'intact'], ['result', p.cut ? "não consegue nomeá-lo; a mão esquerda o escolhe" : "o nomeia"]]; } },
  night: { text: "Noite: as horas escuras, quando o NSQ sinaliza à glândula pineal que libere melatonina.", facts: () => [['dark', `${M.clockStr(M.NIGHT[0])} to ${M.clockStr(M.NIGHT[1])}`]] },
  alert: { text: "Estado de alerta ao longo de um dia (uma curva ilustrativa): mais baixo antes do amanhecer, uma queda depois do almoço, um pico à noite.", facts: s => [['time', M.clockStr(hour(s))], ['alertness', pc(M.alertAt(hour(s)))]] },
  melatonin: { text: "Melatonina, da glândula pineal: sobe no escuro e é desligada pela luz da manhã (uma curva ilustrativa).", facts: s => [['time', M.clockStr(hour(s))], ['melatonin', pc(M.melAt(hour(s)))]] },
  hypnogram: { text: "Um hipnograma: o estágio do sono ao longo de uma noite idealizada, em ciclos de cerca de 90 minutos.", facts: s => [["horas de sono", night(s).toFixed(1)], ['stage', M.EEG[M.stageAt(night(s))].name]] },
  rem: { text: "Períodos de REM: cada um mais longo que o anterior.", facts: () => remMin.map((m, i) => [`REM ${i + 1}`, `${m} min`]) },
  eeg: { text: "Um segundo de EEG no estágio em que a noite está.", facts: s => { const k = M.stageAt(night(s)); return [['stage', M.EEG[k].name], ['waves', M.EEG[k].wave]]; } },
  absolute: { text: "Detecção contra intensidade (hipotética): o limiar absoluto é onde metade das tentativas é detectada.", facts: s => { const x = M.threshX(M.U(s, 'thresh')); return [['intensity', x.toFixed(1)], ['detected', `${Math.round(M.detect(x))}%`]]; } },
  weber: { text: `Lei de Weber: a diferença mal perceptível cresce em proporção ao estímulo (hipotéticos ${100 * M.WEBER.k}% aqui).`, facts: s => { const w = M.weberW(M.U(s, 'thresh')); return [['holding', `${Math.round(w)} g`], ['notices', `${M.jnd(w).toFixed(1)} g`]]; } },
  eyeball: { text: "O olho em corte: córnea e íris na frente, a esclera branca ao redor.", facts: () => [["a luz entra", "córnea → pupila → cristalino → retina"]] },
  lens: { text: "O cristalino: curva a luz para focalizá-la na retina, engrossando para coisas próximas (acomodação).", facts: () => [['image', "de cabeça para baixo e invertida"]] },
  retina: { text: "A retina: bastonetes e cones transduzem a luz em sinais neurais.", facts: () => [['rods', "pouca luz, periferia, sem cor"], ['cones', "cor e detalhe, concentrados na fóvea"], ['ratio', `cerca de ${M.RODS_PER_CONE} bastonetes por cone`]] },
  opticnerve: { text: "O nervo óptico leva os sinais ao cérebro. Onde ele sai não há receptores: o ponto cego.", facts: () => [['route', "tálamo → lobo occipital"]] },
  objectE: { text: "Um objeto diante do olho.", facts: () => [["na retina", "de cabeça para baixo"]] },
  image: { text: "Os raios de luz cruzam no cristalino, e a imagem cai invertida na retina.", facts: () => [["endireitada por", "o cérebro"]] },
  cones: { text: "Sensibilidade dos três cones (curvas simplificadas). Um comprimento de onda é codificado pela razão entre as respostas deles: teoria tricromática.", facts: s => { const nm = M.nmAt(M.U(s, 'eye')); return [['wavelength', `${Math.round(nm)} nm`], ...M.CONES.map(c => [`${c.key} cones`, pc(M.coneAt(c, nm))])]; } },
  middle: { text: "O tímpano e os três ossinhos da orelha média (martelo, bigorna, estribo), levando a vibração à janela oval.", facts: () => [["dano aqui", "perda auditiva de condução"]] },
  sound: { text: "Uma onda sonora chegando: a frequência dá a altura, a amplitude dá o volume.", facts: () => [["faixa humana", `${M.HEAR[0]}–${M.HEAR[1].toLocaleString('en-US')} Hz`]] },
  cochlea: { text: "A cóclea desenrolada: um tubo cheio de líquido, da janela oval (base) até a ponta (ápice).", facts: () => [["dano aqui", "perda auditiva neurossensorial"]] },
  basilar: { text: "A membrana basilar, com as células ciliadas. Cada frequência a faz vibrar mais em um lugar: teoria do lugar.", facts: s => { const f = M.TONES[M.cycle(s, 'cochlea', M.TONES.length).k]; return [['tone', `${f.toLocaleString('en-US')} Hz`], ['peaks', `${tone(f)} do caminho do ápice à base`]]; } },
  spinal: { text: "A medula espinhal e o cérebro. A dor é sentida quando o sinal chega ao cérebro.", facts: () => [['gate', "na medula espinhal"]] },
  skin: { text: "A pele, onde está a lesão.", facts: () => [['receptors', "pressão, calor, frio, dor"]] },
  painfiber: { text: "Fibras nervosas finas que levam sinais de dor.", facts: s => [['gate', M.gateU(M.U(s, 'gate')) < 0.5 ? "aberta: o sinal passa" : "fechada: o sinal é retido"]] },
  touchfiber: { text: "Fibras nervosas grossas que levam tato e pressão. Esfregar o local as ativa, e elas fecham a comporta.", facts: s => [['active', M.gateU(M.U(s, 'gate')) > 0.5 ? 'yes' : 'no']] },
  gate: { text: "A comporta na medula espinhal (Melzack e Wall, 1965): aberta pela atividade das fibras finas, fechada pela atividade das fibras grossas e pelo cérebro.", facts: s => [['now', M.gateU(M.U(s, 'gate')) < 0.5 ? 'open' : 'closed']] },
};
