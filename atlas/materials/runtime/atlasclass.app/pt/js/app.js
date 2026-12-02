// Shared by the Premium pages: the Supabase client, the caller's status, function calls, and the top bar.
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js';
import { FREE_CHAPTERS } from './free.js';

// Object.groupBy is Chrome 117 / Safari 17.4: the practice and exam pages group with it, so older browsers get this copy
Object.groupBy ??= (items, key) => { const out = Object.create(null); let i = 0; for (const x of items) (out[key(x, i++)] ??= []).push(x); return out; };
export const sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export const CHAPTERS = { kinematics: "Cinemática", newton: "Leis de Newton", circular: "Movimento circular", energy: "Trabalho e energia",
  momentum: "Quantidade de movimento", oscillations: "Oscilações", rotation: "Rotação", fluids: "Fluidos", electrostatics: "Eletrostática",
  gauss: "Lei de Gauss", potential: "Potencial elétrico", capacitors: "Capacitores", circuits: "Circuitos",
  magnetism: "Campos magnéticos", induction: "Indução",
  thermo: "Termodinâmica", optics: "Óptica geométrica", waves: "Ondas, som e óptica física", modern: "Física moderna",
  limits: "Limites e continuidade", derivatives: "Derivadas", composite: "Funções compostas, implícitas e inversas",
  rates: "Derivadas em contexto", extrema: "Análise de funções", integrals: "Integração e acumulação",
  diffeq: "Equações diferenciais", applications: "Aplicações da integração", parametric: "Funções paramétricas, polares e vetoriais",
  series: "Séries infinitas",
  polyrational: "Funções polinomiais e racionais", explog: "Funções exponenciais e logarítmicas",
  trigpolar: "Funções trigonométricas e polares", vectors: "Parâmetros, vetores e matrizes",
  rigidmotion: "Transformações e congruência", geoproof: "Demonstrações e construções", similarity: "Semelhança, triângulos retângulos e trigonometria",
  circlegeo: "Círculos", coordgeo: "Geometria analítica", solidgeo: "Medidas, sólidos e modelagem",
  biochem: "Química da vida", cells: "Estrutura e função da célula", energetics: "Energética celular",
  signaling: "Comunicação celular e ciclo celular", heredity: "Hereditariedade", genes: "Expressão e regulação gênica",
  evolution: "Seleção natural", ecology: "Ecologia",
  atoms: "Estrutura atômica e propriedades", bonding: "Estrutura e propriedades dos compostos", substances: "Propriedades de substâncias e misturas",
  reactions: "Reações químicas", kinetics: "Cinética", thermochem: "Termoquímica", equilibrium: "Equilíbrio",
  acids: "Ácidos e bases", electrochem: "Termodinâmica e eletroquímica",
  onevar: "Explorando dados de uma variável", twovar: "Explorando dados de duas variáveis", collecting: "Coleta de dados",
  probability: "Probabilidade e variáveis aleatórias", sampling: "Distribuições amostrais", proportions: "Inferência para proporções",
  means: "Inferência para médias", chisquare: "Testes qui-quadrado", slopes: "Inferência para inclinações",
  contact: "Contato e conquista", colonial: "A América colonial", revolution: "A Revolução e a Constituição", republic: "A república inicial",
  civilwar: "A Guerra Civil e a Reconstrução", gilded: "A Era Dourada", worldwars: "Império, guerra e depressão", coldwar: "Guerra Fria e direitos civis",
  present: "Conservadorismo e uma era global",
  tapestry: "O mosaico global", networks: "Redes de intercâmbio", landempires: "Impérios terrestres", transoceanic: "Interconexões transoceânicas",
  revolutions: "Revoluções", imperialism: "Consequências da industrialização", globalconflict: "Conflito global",
  decolonization: "Guerra Fria e descolonização", globalization: "Globalização",
  scarcity: "Conceitos econômicos básicos", indicators: "Indicadores econômicos e o ciclo econômico", adas: "Renda nacional e determinação de preços",
  money: "O setor financeiro", stabilization: "Consequências de longo prazo das políticas de estabilização", trade: "Economia aberta: comércio e finanças internacionais",
  choice: "Conceitos econômicos básicos", markets: "Oferta e demanda", production: "Produção, custo e concorrência perfeita",
  imperfect: "Concorrência imperfeita", factors: "Mercados de fatores", failure: "Falhas de mercado e o papel do governo",
  foundations: "Fundamentos da democracia americana", branches: "Interações entre os poderes do governo", liberties: "Liberdades civis e direitos civis",
  ideologies: "Ideologias e crenças políticas americanas", participation: "Participação política",
  objects: "Uso de objetos e métodos", selection: "Seleção e iteração", classes: "Criação de classes", collections: "Coleções de dados",
  creative: "Desenvolvimento criativo", data: "Dados", algorithms: "Algoritmos e programação", systems: "Sistemas e redes de computadores",
  impact: "Impacto da computação",
  cyberintro: "Introdução à segurança", spaces: "Proteção de espaços", netsec: "Proteção de redes", devicesec: "Proteção de dispositivos",
  appsec: "Proteção de aplicações e dados",
  ecosystems: "O mundo vivo: ecossistemas", biodiversity: "O mundo vivo: biodiversidade", populations: "Populações",
  earthsystems: "Sistemas da Terra e recursos", landwater: "Uso da terra e da água", energyres: "Recursos energéticos e consumo",
  airpollution: "Poluição atmosférica", pollution: "Poluição aquática e terrestre", globalchange: "Mudança global",
  biopsych: "Bases biológicas do comportamento", cognition: "Cognição", development: "Desenvolvimento e aprendizagem",
  social: "Psicologia social e personalidade", health: "Saúde mental e física",
  notation: "Fundamentos da música I", intervals: "Fundamentos da música II", chords: "Tríades e acordes de sétima",
  voiceleading: "Função harmônica, cadência e frase", progressions: "Progressões de acordes", embellishments: "Ornamentos e motivos",
  tonicization: "Função secundária", modes: "Modos e forma",
  elements3d: "Elementos do design 3-D", principles3d: "Princípios do design 3-D", materials3d: "Materiais e processos",
  inquiry3d: "Investigação e pesquisa", sustained3d: "The Sustained Investigation", selected3d: "Selected Works e a apresentação",
  msmatter: "Átomos e moléculas", msreactions: "Reações químicas", msforces: "Forças e movimento", msfields: "Forças à distância",
  msenergy: "Energia", mswaves: "Ondas e informação",
  forces35s: "Forças e ímãs", life35s: "Ciclos de vida e características", weather35s: "Tempo e clima", energy35s: "Energia",
  waves35s: "Ondas e informação", senses35s: "Estruturas do corpo e sentidos", surface35s: "A superfície em transformação da Terra",
  matter35s: "A matéria e suas transformações", foodweb35s: "Teias alimentares e o ciclo da matéria", spheres35s: "As esferas da Terra e a água",
  sky35s: "Sol, estrelas, gravidade e sombras",
  mult35: "Multiplicação e divisão", place35: "Valor posicional e as quatro operações", frac35: "Frações",
  measure35: "Medidas e dados", shapes35: "Geometria",
  maps35h: "Mapas e os cinco temas", regions35h: "Regiões dos Estados Unidos", nations35h: "Nações nativas da América do Norte",
  colonies35h: "Exploração e as treze colônias", revolution35h: "A Revolução Americana", government35h: "A Constituição e o nosso governo",
  economics35h: "Economia", growth35h: "Uma nação em crescimento",
  words35e: "Estudo de palavras", stories35e: "Lendo histórias", poetry35e: "Poesia, teatro e linguagem figurada", info35e: "Lendo textos informativos",
  opinion35e: "Escrita de opinião", writing35e: "Escrita informativa e narrativa", grammar35e: "Gramática e convenções", research35e: "Pesquisa e apresentação",
  incomepf: "Geração de renda", spendingpf: "Gastos", savingpf: "Poupança", investingpf: "Investimentos", creditpf: "Gestão do crédito", riskpf: "Gerenciando o risco",
  space: "Vetores e espaço", spacecurves: "Curvas no espaço", partials: "Derivadas parciais", gradient: "Gradientes e otimização",
  multiple: "Integrais múltiplas", fields: "Campos vetoriais e integrais de linha", flux: "Fluxo, Stokes e divergência",
  mscells: "Células", msbody: "Sistemas do corpo", lifeenergy: "Matéria e energia nos organismos", msecosystems: "Ecossistemas",
  msheredity: "Hereditariedade e reprodução", msevolution: "Evolução",
  crystals: "Átomos e cristais", imperfections: "Imperfeições e difusão", mechprops: "Propriedades mecânicas",
  matfailure: "Endurecimento e falha", phasediagrams: "Diagramas de fases", ceramicspolymers: "Cerâmicas, polímeros e compósitos",
  relativity: "Tempo e comprimento", spacetime: "Espaço-tempo", relenergy: "Energia relativística", lightquanta: "A luz como partículas",
  atommodels: "O átomo", nuclei: "Núcleos", particles: "Partículas e o cosmos",
  prehistory: "Pré-História Global", mediterranean: "Mediterrâneo Antigo", earlyeurope: "Europa Antiga e Américas Coloniais",
  latereurope: "Europa e Américas Posteriores", indigenous: "Américas Indígenas", africa: "África", westasia: "Ásia Ocidental e Central",
  asia: "Ásia Meridional, Oriental e Sudeste Asiático", pacific: "O Pacífico", globalcontemporary: "Contemporâneo Global",
  ecvariables: "Variáveis e elementos de circuito", eckirchhoff: "Leis de Kirchhoff", ecanalysis: "Análise nodal e de malhas", ectheorems: "Teoremas de circuitos", ecopamps: "Amplificadores operacionais", ecfirstorder: "Circuitos de primeira ordem", ecsecondorder: "Circuitos de segunda ordem", ecphasors: "Senoides e fasores", ecfilters: "Resposta em frequência",
  origins: "Origens da diáspora africana", enslavement: "Liberdade, escravização e resistência", practicefreedom: "A prática da liberdade", movements: "Movimentos e debates",
  medievallit: "La época medieval", renaclit: "El siglo XVI", barrocolit: "El siglo XVII", romantlit: "La literatura romántica, realista y naturalista",
  modernlit: "La Generación del 98 y el Modernismo", vanglit: "Teatro y poesía del siglo XX", boomlit: "El Boom latinoamericano", contemplit: "Escritores contemporáneos de Estados Unidos y España",
  familieses: "Famílias e comunidades", culturees: "Língua e cultura", artes: "Arte e criatividade", sciencees: "Ciência e tecnologia", lifees: "Vida contemporânea", globales: "Contextos globais",
  familiesfr: "Famílias e comunidades", culturefr: "Língua e cultura", artfr: "Arte e criatividade", sciencefr: "Ciência e tecnologia", lifefr: "Vida contemporânea", globalfr: "Contextos globais",
  familiesit: "Famílias e comunidades", cultureit: "Língua e cultura", artit: "Arte e criatividade", scienceit: "Ciência e tecnologia", lifeit: "Vida contemporânea", globalit: "Contextos globais",
  familiesde: "Famílias e comunidades", culturede: "Língua e cultura", artde: "Arte e criatividade", sciencede: "Ciência e tecnologia", lifede: "Vida contemporânea", globalde: "Contextos globais",
  familiesja: "Famílias e comunidades", cultureja: "Língua e cultura", artja: "Arte e criatividade", scienceja: "Ciência e tecnologia", lifeja: "Vida contemporânea", globalja: "Contextos globais",
  familieszh: "Famílias e comunidades", culturezh: "Língua e cultura", artzh: "Arte e criatividade", sciencezh: "Ciência e tecnologia", lifezh: "Vida contemporânea", globalzh: "Contextos globais",
  aminoacids: "Aminoácidos e proteínas", binding: "Função das proteínas: ligação ao oxigênio", enzymekinetics: "Enzimas", glycolysis: "Glicólise e gliconeogênese",
  citriccycle: "O ciclo do ácido cítrico", oxphos: "Fosforilação oxidativa",
  humansmsw: "Os primeiros seres humanos e a revolução agrícola", mesomsw: "Mesopotâmia", egyptmsw: "Antigo Egito e Kush", israelmsw: "Antigo Israel e o judaísmo", indiamsw: "Antiga Índia", chinamsw: "Antiga China",
  greecemsw: "Antiga Grécia", romemsw: "Antiga Roma", empiresmsw: "Islã, África e Américas", chinamedmsw: "China medieval e os mongóis", medievalmsw: "Europa e Japão medievais", renaissmsw: "Renascimento, Reforma e exploração", enlightenmsw: "A Revolução Científica e o Iluminismo",
  coloniesmsu: "As treze colônias", roadmsu: "O caminho para a revolução", revolutionmsu: "A Revolução Americana", constitutionmsu: "A Constituição", rightsmsu: "A Declaração de Direitos e a cidadania", republicmsu: "A república inicial", westmsu: "Expansão para o oeste e reformas", sectionmsu: "Sectarismo regional e escravidão", civilwarmsu: "A Guerra Civil", reconmsu: "Reconstrução",
  msskies: "Sol, Terra e Lua", mssolar: "Gravidade e o sistema solar", msrocks: "Rochas, fósseis e tempo geológico", msplates: "Tectônica de placas e a superfície da Terra",
  msweather: "Água, tempo e clima", mshumans: "A Terra e a atividade humana",
  plot68e: "Enredo, conflito e personagem", theme68e: "Tema e ponto de vista", poetry68e: "Poesia e linguagem figurada",
  info68e: "Lendo textos informativos", evalarg68e: "Avaliando argumentos", writearg68e: "Escrevendo argumentos",
  writing68e: "Escrita informativa e narrativa", grammar68e: "Gramática e frases", vocab68e: "Vocabulário",
  asymptotics: "Análise de algoritmos", linkedlists: "Listas, pilhas e filas", hashtables: "Tabelas hash", searchtrees: "Árvores e heaps",
  sortalgos: "Ordenação", graphalgos: "Algoritmos em grafos", algodesign: "Projeto de algoritmos",
  panumber: "Números racionais, potências e raízes", paratio: "Razões, taxas e porcentagem", paexpr: "Expressões, equações e inequações",
  paline: "Relações lineares e funções", pashape: "Geometria", padata: "Estatística e probabilidade",
  countingprob: "Espaços amostrais e contagem", conditionalprob: "Probabilidade condicional", discreteprob: "Variáveis aleatórias discretas",
  continuousprob: "Variáveis aleatórias contínuas", jointprob: "Distribuições conjuntas", limitsprob: "Desigualdades e teoremas do limite",
  stellar: "O Sol e as estrelas", cosmos: "O Big Bang", gravorbits: "Órbitas e gravidade", deeptime: "A história da Terra",
  platemotion: "O interior da Terra e a tectônica de placas", earthcycles: "Água, rocha e retroalimentações", climatesystem: "Clima e ciclo do carbono", earthhumans: "A Terra e a atividade humana",
  defirst: "Equações de primeira ordem", denonlinear: "Sistemas não lineares", desystems: "Sistemas lineares", delaplace: "A transformada de Laplace", deforced: "Oscilações forçadas", desecond: "Equações lineares de segunda ordem", demodels: "Equações autônomas e modelos",
  fluidprops: "Propriedades dos fluidos ", fluidstatics: "Pressão e estática dos fluidos ", fluidforces: "Forças em superfícies e empuxo ",
  fluidflow: "Campos de escoamento e Bernoulli ", fluidcv: "Volumes de controle ", fluidpipes: "Análise dimensional e escoamento em tubos ",
  particlemotion: "Cinemática da partícula", particleforces: "Força e aceleração", workenergy: "Trabalho e energia", impulse: "Impulso e quantidade de movimento",
  rigidkinematics: "Cinemática plana de corpos rígidos", rigidforces: "Cinética plana de corpos rígidos",
  elements2d: "Elementos do design 2-D", principles2d: "Princípios do design 2-D", color2d: "Cor", composition2d: "Composição e espaço", typeimage2d: "Tipografia e imagem", inquiry2d: "A investigação sustentada", presenting2d: "Trabalhos selecionados e apresentação",
  marksdraw: 'Mark-making', linedraw: "Reta", surfacedraw: "Superfície", spacedraw: "Espaço", lightdraw: "Luz e sombra",
  tdsystems: "Sistemas e propriedades", tdpure: "Substâncias puras", tdfirstlaw: "Energia e a primeira lei", tdcontrol: "Volumes de controle ", tdsecondlaw: "A segunda lei", tdentropy: "Entropia", tdcycles: "Ciclos de potência e de refrigeração",
  compositiondraw: "Composição", inquirydraw: "Sustained Investigation", selecteddraw: "Selected Works",
  character: "Caráter", setting: "Ambientação", structure: "Enredo e estrutura", narration: "Narração", figurative: "Linguagem figurada", litargument: "Argumento literário",
  latprose: "Lendo prosa latina", vesuvius: "Plínio: a erupção do Vesúvio", plinyletters: "Plínio: fantasmas, Trajano e Calpúrnia", aeneidtroy: "A Eneida: Livros 1 e 2", aeneidfate: "A Eneida: Livros 4 a 12", latproject: "Poesia latina e o projeto do curso",
  renaissance: "Renascimento e exploração", reformation: "Era da Reforma", absolutism: "Absolutismo e constitucionalismo",
  enlightenment: "Avanços científicos, filosóficos e políticos", crisis: "Conflito, crise e reação no fim do século 18",
  industrialization: "Industrialização e seus efeitos", perspectives: "Perspectivas e avanços políticos do século 19",
  conflicts: "Conflitos globais do século 20", contemporary: "Guerra Fria e Europa contemporânea",
  rhetsit: "Situação retórica", claims: "Afirmações e evidências", reasoning: "Raciocínio e organização", style: 'Style',
  synthesis: "O ensaio de síntese", rhetanalysis: "O ensaio de análise retórica", argument: "O ensaio argumentativo",
  spatial: "Pensar geograficamente", migration: "População e migração", culture: "Padrões culturais", political: "Padrões políticos",
  agriculture: "Agricultura e uso rural da terra", urban: "Cidades e uso urbano da terra", industry: "Indústria e desenvolvimento",
  regimes: "Sistemas políticos, regimes e governos", institutions: "Instituições políticas", politicalculture: "Cultura política e participação",
  electoral: "Sistemas partidários e eleitorais e organizações de cidadãos", econchange: "Mudanças políticas e econômicas e desenvolvimento",
  ventures: "Empresas, concorrência e novas ideias", marketing: "Marketing", borrowing: "Poupar e tomar empréstimos pessoais",
  accounting: "Finanças e contabilidade empresarial", strategy: "Gestão e estratégia", budgeting: "Metas pessoais, orçamento e investimentos",
  oskernel: "O que um sistema operacional faz", osprocess: "Processos", osschedule: "Escalonamento de CPU", osmemory: "Memória virtual", osthreads: "Concorrência", osfiles: "Sistemas de arquivos",
  logic: "Lógica", proofs: "Demonstrações e indução", relations: "Conjuntos, funções e relações", combinatorics: "Contagem", numbertheory: "Teoria dos números", graphtheory: "Grafos e árvores",
  g6ratios: "Razões e taxas", g6numbers: "O sistema numérico", g6expressions: "Expressões e equações", g6geometry: "Área, área da superfície e volume", g6stats: "Estatística",
  aeroflow: "O ar em voo", airfoils: "Perfis e sustentação", aerodrag: "Arrasto e a camada-limite", finitewings: "Asas finitas",
  shockwaves: "Mais rápido que o som", flightperf: "Desempenho de aviões",
  forcevectors: "Vetores de força", particleeq: "Equilíbrio de uma partícula", moments: "Momentos e sistemas equivalentes", rigideq: "Equilíbrio de um corpo rígido",
  trusses: "Treliças, estruturas e máquinas", shearmoment: "Forças internas e vigas", dryfriction: "Atrito", centroids: "Centroides e momentos de inércia",
  lightrays: "Luz e raios", mirrors: "Espelhos e reflexão", lenses: "Refração e lentes", instruments: "Instrumentos ópticos",
  interference: "Interferência", diffraction: "Difração", polarization: "Polarização",
  bits: "Bits e números", gates: "Lógica combinacional", sequential: "Lógica sequencial", isa: "O conjunto de instruções", datapath: "O processador de ciclo único", pipelining: "Pipeline", caches: "A hierarquia de memória",
  bodyplan: "O plano do corpo", skinbone: "Pele, ossos e articulações", muscles: "Músculos e movimento", nervous: "O sistema nervoso e os sentidos",
  endocrine: "Hormônios e reprodução", cardio: "Sangue, coração e vasos", breathing: "Respiração e trocas gasosas", digestion: "Digestão e metabolismo",
  urinary: "Rins e equilíbrio hídrico",
  orgstructure: "Estrutura e ligações", orgacids: "Ácidos e bases", alkanes: "Alcanos e cicloalcanos", stereo: "Estereoquímica",
  substitution: "Substituição e eliminação", additions: "Alcenos e alcinos", spectroscopy: "Espectroscopia", aromatic: "Compostos conjugados e aromáticos",
  carbonyls: "Aldeídos e cetonas", acyl: "Ácidos carboxílicos e derivados", enolates: "Enóis e enolatos",
  device: "Gerenciando minhas conexões", soho: "Gerenciando minhas conexões compartilhadas", lan: "Gerenciando muitas conexões", global: "Gerenciando nossas conexões globais",
  openchannel: "Canais abertos", waterwaves: "Ondas na água", shiphydro: "Corpos na água", hydromachines: "Bombas, turbinas e transitórios",
  pyvalues: "Valores, nomes e tipos", pyflow: "Decisões e laços", pyfuncs: "Funções", pylists: "Listas, tuplas e strings",
  pydicts: "Dicionários, conjuntos e arquivos", pyclasses: "Classes e exceções", pyalgos: "Busca, ordenação e eficiência",
  countk2: "Contagem", addk2: "Adição e subtração", placek2: "Valor posicional", lengthk2: "Medida de comprimento", timek2: "Tempo e dinheiro",
  datak2: "Dados e gráficos", shapesk2: "Formas e partes iguais",
  schoolk2h: "Eu e a minha escola", familyk2h: "Famílias de antes e de agora", mapsk2h: "Mapas e globos", communityk2h: "A minha comunidade",
  goodsk2h: "Necessidades, desejos, bens e serviços", citizenk2h: "Ser um bom cidadão",
  pushk2s: "Empurrões e puxões", sunk2s: "Luz do Sol, calor e tempo", needsk2s: "O que os seres vivos precisam", lightk2s: "Luz e som",
  partsk2s: "Partes das plantas e dos animais", skyk2s: "Padrões no céu", matterk2s: "Materiais e suas propriedades",
  habitatk2s: "Habitats, sementes e polinizadores", landk2s: "Terra e água",
  hashing: "Funções de hash", keys: "Chaves e assinaturas", ledger: "Transações e blocos", mining: "Prova de trabalho", stake: "Prova de participação e BFT", contracts: "Contratos inteligentes",
  linsystems: "Equações lineares", linmatrices: "Matrizes e transformações", lindet: "Determinantes", linspaces: "Espaços vetoriais",
  lineigen: "Autovalores e autovetores", linortho: "Ortogonalidade e mínimos quadrados",
  qorigins: "A ideia quântica", wavefn: "A função de onda", qwells: "Estados ligados", qbarriers: "Espalhamento e tunelamento", qformalism: "O formalismo",
  qhydrogen: "O átomo de hidrogênio", qspin: "Spin e emaranhamento",
  cytoscope: "Observando as células", cytomembrane: "Membranas e potenciais", cytosorting: "Endereçamento de proteínas", cytotraffic: "Tráfego de vesículas", cytoskeleton: "O citoesqueleto", cytocycle: "Ciclo celular, morte e câncer",
  mendelian: "Herança mendeliana", genemapping: "Ligação gênica e mapeamento", dnareplication: "DNA e sua replicação", geneexpression: "Do gene à proteína", generegulation: "Regulação gênica", mutationrepair: "Mutação e reparo", popgenetics: "Genética de populações e quantitativa", genomics: "Genomas e biotecnologia",
  a1equations: "Equações e inequações", a1linear: "Funções lineares", a1systems: "Sistemas de equações e inequações",
  a1exponents: "Potências e funções exponenciais", a1polynomials: "Polinômios e fatoração", a1quadratics: "Funções e equações quadráticas",
  design68a: "Elementos e princípios do design", color68a: "Teoria das cores", space68a: "Desenhando o espaço", critique68a: "Arte entre culturas e épocas",
  reading68a: "Leitura musical", scales68a: "Escalas, intervalos e acordes", texture68a: "Melodia, harmonia e textura", form68a: "Estilos musicais e forma",
  a2complex: "Equações quadráticas e números complexos", a2polynomials: "Funções polinomiais", a2rational: "Funções racionais e radicais",
  a2logs: "Funções exponenciais e logarítmicas", a2trig: "Funções trigonométricas", a2sequences: "Sequências e séries",
  linek5a: "Linha e forma", colork5a: "Cor", formk5a: "Forma, espaço e textura", lookk5a: "Padrão, equilíbrio e como olhar uma obra de arte",
  beatk5a: "Pulsação e ritmo", pitchk5a: "Altura e melodia", instrk5a: "Instrumentos e seus sons", songk5a: "Forma musical",
  soundsk2e: "Letras e sons", phonicsk2e: "Fonética", fluencyk2e: "Palavras de reconhecimento imediato e fluência", storiesk2e: "Lendo histórias",
  infok2e: "Ler para aprender", writingk2e: "Escrita", grammark2e: "Gramática e palavras",
  // the IB courses' chapters (Nov 28): each IB PR adds its own after its own marker, so the PRs don't touch the same lines
  // IB math and core (math-aa, math-ai, theory-of-knowledge, extended-essay, cas)
  ibnumber: "Números, sequências e finanças", ibfunctions: "Funções", ibtrig: "Triângulos e três dimensões", ibcomplex: "Números complexos",
  ibmodels: "Modelagem com funções", ibvoronoi: "Diagramas de Voronoi",
  tokknower: "O conhecimento e o conhecedor", tokthemes: "Os temas opcionais", tokmethods: "A matemática e as ciências", tokhumanities: "A história e as artes",
  tokexhibition: "A exposição de TOK", tokessay: "O ensaio de TOK", eequestion: "Escolhendo uma pergunta", eeresearch: "Pesquisa e fontes",
  eewriting: "Escrever e refletir", casstrands: "Criatividade, atividade, serviço", casproject: "O projeto de CAS e a reflexão",

  // IB sciences
  greenhouse: "Efeito estufa", chemmaterials: "Dos modelos aos materiais", fuels: "Energia dos combustíveis", transitionmetals: "Elementos de transição",
  cellorigins: "Origens das células e dos vírus", plantbio: "Transporte nas plantas e potencial hídrico", immunity: "Defesa contra doenças", reproduction: "Reprodução",
  esssystems: "Sistemas e sustentabilidade", esslenses: "Leis, economia e ética", databases: "Bancos de dados", mlbasics: "Aprendizado de máquina", nosql: "Além dos bancos de dados relacionais", mlmodels: "Modelos de aprendizado de máquina",
  sehsnutrition: "Nutrição e sistemas energéticos", sehstraining: "Treinamento", sehsfatigue: "Fadiga e recuperação", sehsmovement: "Movimento e alavancas", sehsforces: "Forças no esporte",
  sehsinjury: "Lesões", sehsmotor: "Aprendizagem motora", sehspsych: "Psicologia do esporte",
  dtusers: "Design para as pessoas", dtprototype: "Processo de design e prototipagem", dtmaterials: "Materiais", dtsustain: "Design sustentável",
  dtstructures: "Estruturas", dtmechanisms: "Mecanismos", dtelectronics: "Sistemas eletrônicos", dtmanufacture: "Fabricação e produção",

  // IB languages and English
  abidentes: "Identidades", abexperes: "Experiências", abingenes: "Engenhosidade humana", absocietyes: "Organização social", abplanetes: "Compartilhando o planeta",
  ibbes: "IB Espanhol B: textos, tarefas e a prova oral", ibblites: "Literatura em Língua B NS",
  abidentfr: "Identidades", abexperfr: "Experiências", abingenfr: "Engenhosidade humana", absocietyfr: "Organização social", abplanetfr: "Compartilhando o planeta",
  ibbfr: "IB Francês B: textos, tarefas e a prova oral", ibblitfr: "Literatura em Língua B NS",
  abidentde: "Identidades", abexperde: "Experiências", abingende: "Engenhosidade humana", absocietyde: "Organização social", abplanetde: "Compartilhando o planeta",
  ibbde: "IB Alemão B: textos, tarefas e a prova oral", ibblitde: "Literatura em Língua B NS",
  abidentit: "Identidades", abexperit: "Experiências", abingenit: "Engenhosidade humana", absocietyit: "Organização social", abplanetit: "Compartilhando o planeta",
  ibbit: "IB Italiano B: textos, tarefas e a prova oral", ibblitit: "Literatura em Língua B NS",
  abidentzh: "Identidades", abexperzh: "Experiências", abingenzh: "Engenhosidade humana", absocietyzh: "Organização social", abplanetzh: "Compartilhando o planeta",
  ibbzh: "IB Mandarim B: textos, tarefas e a prova oral", ibblitzh: "Literatura em Língua B NS",
  abidentja: "Identidades", abexperja: "Experiências", abingenja: "Engenhosidade humana", absocietyja: "Organização social", abplanetja: "Compartilhando o planeta",
  ibbja: "IB Japonês B: textos, tarefas e a prova oral", ibblitja: "Literatura em Língua B NS",
  ibllreaders: "Leitores, escritores e textos", ibllcontext: "Tempo e espaço", ibllintertext: "Intertextualidade: conectando textos", ibllassess: "A avaliação",
  iblitreaders: "Leitores, escritores e textos", iblittime: "Tempo e espaço", iblitintertext: "Intertextualidade: conectando textos", iblitassess: "A avaliação",
  iblatunseen: "Tradução de texto inédito", iblatcore: "Lendo um texto central", iblatcontext: "Tempo, espaço e cultura", iblatcomp: "Composição e o dossiê de pesquisa",
  grkalpha: "O alfabeto e a leitura", grknouns: "Substantivos, o artigo e adjetivos", grkverbs: "O verbo", grksyntax: 'Sentences: particles, infinitives and clauses', grkprose: "Lendo a prosa ática", grkhomer: "Homero e o verso",
  lpreaders: "Leitores, escritores e textos", lptime: "Tempo e espaço", lptransform: "Intertextualidade e transformação", lpassess: "A avaliação",

  // IB social studies
  beinghuman: 'Being human',
  anthpractice: "Envolvendo-se com a antropologia",
  anthfield: "Fazendo antropologia",
  anthbody: "Classificar, curar e o corpo",
  anthbelonging: "Pertencimento, comunicação e movimento",
  anthconflict: "Conflito, desenvolvimento e troca",
  philethics: "Ética",
  epistemology: 'Epistemology',
  polphil: 'Political philosophy',
  socialphil: 'Social philosophy',
  philreligion: 'Philosophy of religion',
  philscience: 'Philosophy of science',
  aesthetics: 'Aesthetics',
  philtexts: 'Prescribed texts',
  philissues: 'Philosophy and contemporary issues',
  wrdharmic: 'Hinduism, Buddhism and Sikhism',
  wrabrahamic: 'Judaism, Christianity and Islam',
  wrothers: 'Taoism, Jainism and the Bahá’í Faith',
  wrthemes: 'In-depth study: the five themes',
  dsinquiry: "Investigação, conceitos e contextos",
  dsdata: "Dados e algoritmos",
  dsnetworks: "Computadores, redes e a internet",
  dsmedia: "Mídia",
  dsai: "Inteligência artificial, robôs e tecnologias autônomas",
  dschallenges: "Desafios e intervenções",
  gppower: "Compreender o poder e a política global",
  gprights: "Direitos e justiça",
  gpdevelop: "Desenvolvimento e sustentabilidade",
  gppeace: "Paz e conflito",
  gpchallenges: "Desafios políticos globais",
  psymethods: 'Research methodology',
  behavioral: "Economia comportamental e o papel do governo",
  poverty: "Desigualdade e pobreza",
  tradepolicy: "Comércio, protecionismo e integração",
  devecon: "A economia do desenvolvimento",
  psyextend: 'Culture, motivation and technology',
  hrm: "Gestão de recursos humanos",
  bmfinance: "Finanças: financiamento, índices e investimento",
  histmethod: "Pensar historicamente: conceitos e fontes",
  operations: "Gestão de operações",
  displacement: "Conflito e deslocamento",
  transitions: "Transições políticas e econômicas",
  climatehistory: "Clima e inovação",
  authoritarian: "Governo autoritário",
  climate: "Clima global: vulnerabilidade e resiliência",
  popmovements: "Movimentos populares, protesto e mudança",
  asiaoceania: "Ásia e Oceania",
  africame: "África e Oriente Médio",
  resources: "Consumo global de recursos e segurança",
  freshwater: "Água doce",
  oceans: "Oceanos e margens costeiras",
  extreme: "Ambientes extremos",
  hazards: "Riscos geofísicos",
  leisure: "Lazer, turismo e esporte",
  foodhealth: "Alimentação e saúde",
  globalpower: 'Global interactions: power, development and diversity',
  globalrisks: "Riscos globais e resiliência",

  // IB arts
  ibmsocio: 'Music for sociocultural and political expression', ibmlisten: 'Music for listening and performance', ibmdrama: 'Music for dramatic impact, movement and entertainment',
  ibmtech: 'Music technology in the digital age', ibmprocess: 'Exploring, experimenting and presenting', ibmmaker: 'The contemporary music-maker',
  ibvainquiry: "A criação artística como investigação", ibvaforms: "Formas de criação artística", ibvaportfolio: 'The art-making inquiries portfolio', ibvaconnect: "O estudo de conexões",
  ibvaproject: "O projeto do artista", ibvaresolved: "Obras de arte finalizadas",
  theatremaking: 'The language of the stage', stagingplays: 'Staging play texts', worldtheatre: 'World theatre traditions', devising: 'Creating original theatre', theatretheory: 'Performing theatre theory',
  filmimage: "Lendo o filme: a imagem", filmsound: "Lendo o filme: montagem e som", filmcontext: "Contextualizando o cinema", filmroles: "Funções na produção de cinema", filmcollab: "Produzindo cinema em colaboração",
  dancebody: "O corpo que dança", choreography: "Composição", danceanalysis: "Analisando a dança", worlddance: "Estudos de dança do mundo", danceinvest: "A investigação em dança",

};
// the subject each chapter is under, as its address names it: /calculus/limits/ (physics: the rest)
export const SUBJECTS = {
  calculus: ['limits', 'derivatives', 'composite', 'rates', 'extrema', 'integrals', 'diffeq', 'applications', 'parametric', 'series'],
  precalculus: ['polyrational', 'explog', 'trigpolar', 'vectors'],
  biology: ['biochem', 'cells', 'energetics', 'signaling', 'heredity', 'genes', 'evolution', 'ecology', 'cellorigins', 'plantbio', 'immunity', 'reproduction'],
  chemistry: ['atoms', 'bonding', 'substances', 'reactions', 'kinetics', 'thermochem', 'equilibrium', 'acids', 'electrochem', 'chemmaterials', 'fuels', 'transitionmetals'],
  statistics: ['onevar', 'twovar', 'collecting', 'probability', 'sampling', 'proportions', 'means', 'chisquare', 'slopes'],
  history: ['contact', 'colonial', 'revolution', 'republic', 'civilwar', 'gilded', 'worldwars', 'coldwar', 'present', 'tapestry', 'networks', 'landempires', 'transoceanic', 'revolutions', 'imperialism', 'globalconflict', 'decolonization', 'globalization',
    'renaissance', 'reformation', 'absolutism', 'enlightenment', 'crisis', 'industrialization', 'perspectives', 'conflicts', 'contemporary', 'histmethod', 'displacement', 'transitions', 'climatehistory', 'authoritarian', 'popmovements', 'asiaoceania', 'africame'],
  economics: ['scarcity', 'indicators', 'adas', 'money', 'stabilization', 'trade', 'choice', 'markets', 'production', 'imperfect', 'factors', 'failure', 'behavioral', 'poverty', 'tradepolicy', 'devecon'],
  government: ['foundations', 'branches', 'liberties', 'ideologies', 'participation', 'regimes', 'institutions', 'politicalculture', 'electoral', 'econchange'],
  'computer-science': ['creative', 'data', 'algorithms', 'systems', 'impact', 'objects', 'selection', 'classes', 'collections', 'databases', 'mlbasics', 'nosql', 'mlmodels'],
  cybersecurity: ['cyberintro', 'spaces', 'netsec', 'devicesec', 'appsec'],
  environmental: ['ecosystems', 'biodiversity', 'populations', 'earthsystems', 'landwater', 'energyres', 'airpollution', 'pollution', 'globalchange', 'esssystems', 'esslenses'],
  psychology: ['biopsych', 'cognition', 'development', 'social', 'health', 'psymethods', 'psyextend'],
  anatomy: ['bodyplan', 'skinbone', 'muscles', 'nervous', 'endocrine', 'cardio', 'breathing', 'digestion', 'urinary', 'sehsnutrition', 'sehstraining', 'sehsfatigue', 'sehsmovement', 'sehsforces', 'sehsinjury', 'sehsmotor', 'sehspsych'],
  literature: ['character', 'setting', 'structure', 'narration', 'figurative', 'litargument', 'iblitreaders', 'iblittime', 'iblitintertext', 'iblitassess'],
  latin: ['latprose', 'vesuvius', 'plinyletters', 'aeneidtroy', 'aeneidfate', 'latproject', 'iblatunseen', 'iblatcore', 'iblatcontext', 'iblatcomp'],
  language: ['rhetsit', 'claims', 'reasoning', 'style', 'synthesis', 'rhetanalysis', 'argument', 'ibllreaders', 'ibllcontext', 'ibllintertext', 'ibllassess'],
  geography: ['spatial', 'migration', 'culture', 'political', 'agriculture', 'urban', 'industry', 'climate', 'resources', 'freshwater', 'oceans', 'extreme', 'hazards', 'leisure', 'foodhealth', 'globalpower', 'globalrisks'],
  business: ['ventures', 'marketing', 'borrowing', 'accounting', 'strategy', 'budgeting', 'hrm', 'bmfinance', 'operations'],
  networking: ['device', 'soho', 'lan', 'global'],
  hydrodynamics: ['openchannel', 'waterwaves', 'shiphydro', 'hydromachines'],
  os: ['oskernel', 'osprocess', 'osschedule', 'osmemory', 'osthreads', 'osfiles'],
  discrete: ['logic', 'proofs', 'relations', 'combinatorics', 'numbertheory', 'graphtheory'],
  biochemistry: ['aminoacids', 'binding', 'enzymekinetics', 'glycolysis', 'citriccycle', 'oxphos'],
  aerodynamics: ['aeroflow', 'airfoils', 'aerodrag', 'finitewings', 'shockwaves', 'flightperf'],
  blockchain: ['hashing', 'keys', 'ledger', 'mining', 'stake', 'contracts'],
  cytology: ['cytoscope', 'cytomembrane', 'cytosorting', 'cytotraffic', 'cytoskeleton', 'cytocycle'],
  genetics: ['mendelian', 'genemapping', 'dnareplication', 'geneexpression', 'generegulation', 'mutationrepair', 'popgenetics', 'genomics'],
  optics: ['lightrays', 'mirrors', 'lenses', 'instruments', 'interference', 'diffraction', 'polarization'],
  'computer-architecture': ['bits', 'gates', 'sequential', 'isa', 'datapath', 'pipelining', 'caches'],
  'art-design': ['elements2d', 'principles2d', 'color2d', 'composition2d', 'typeimage2d', 'inquiry2d', 'presenting2d', 'elements3d', 'principles3d', 'materials3d', 'inquiry3d', 'sustained3d', 'selected3d', 'marksdraw', 'linedraw', 'surfacedraw', 'spacedraw', 'lightdraw', 'compositiondraw', 'inquirydraw', 'selecteddraw', 'ibvainquiry', 'ibvaforms', 'ibvaportfolio', 'ibvaconnect', 'ibvaproject', 'ibvaresolved'],
  multivariable: ['space', 'spacecurves', 'partials', 'gradient', 'multiple', 'fields', 'flux'],
  'life-science': ['mscells', 'msbody', 'lifeenergy', 'msecosystems', 'msheredity', 'msevolution'],
  'electric-circuits': ['ecvariables', 'eckirchhoff', 'ecanalysis', 'ectheorems', 'ecopamps', 'ecfirstorder', 'ecsecondorder', 'ecphasors', 'ecfilters'],
  materials: ['crystals', 'imperfections', 'mechprops', 'matfailure', 'phasediagrams', 'ceramicspolymers'],
  'african-american': ['origins', 'enslavement', 'practicefreedom', 'movements'],
  python: ['pyvalues', 'pyflow', 'pyfuncs', 'pylists', 'pydicts', 'pyclasses', 'pyalgos'],
  'ms-physical-science': ['msmatter', 'msreactions', 'msforces', 'msfields', 'msenergy', 'mswaves'],
  'math-3-5': ['mult35', 'place35', 'frac35', 'measure35', 'shapes35'],
  'science-3-5': ['forces35s', 'life35s', 'weather35s', 'energy35s', 'waves35s', 'senses35s', 'surface35s', 'matter35s', 'foodweb35s', 'spheres35s', 'sky35s'],
  'social-3-5': ['maps35h', 'regions35h', 'nations35h', 'colonies35h', 'revolution35h', 'government35h', 'economics35h', 'growth35h'],
  'ela-3-5': ['words35e', 'stories35e', 'poetry35e', 'info35e', 'opinion35e', 'writing35e', 'grammar35e', 'research35e'],
  'personal-finance': ['incomepf', 'spendingpf', 'savingpf', 'investingpf', 'creditpf', 'riskpf'],
  earthspace: ['stellar', 'cosmos', 'gravorbits', 'deeptime', 'platemotion', 'earthcycles', 'climatesystem', 'earthhumans'],
  thermodynamics: ['tdsystems', 'tdpure', 'tdfirstlaw', 'tdcontrol', 'tdsecondlaw', 'tdentropy', 'tdcycles'],
  'modern-physics': ['relativity', 'spacetime', 'relenergy', 'lightquanta', 'atommodels', 'nuclei', 'particles'],
  fluids: ['fluidprops', 'fluidstatics', 'fluidforces', 'fluidflow', 'fluidcv', 'fluidpipes'],
  'art-history': ['prehistory', 'mediterranean', 'earlyeurope', 'latereurope', 'indigenous', 'africa', 'westasia', 'asia', 'pacific', 'globalcontemporary'],
  spanish: ['familieses', 'culturees', 'artes', 'sciencees', 'lifees', 'globales', 'medievallit', 'renaclit', 'barrocolit', 'romantlit', 'modernlit', 'vanglit', 'boomlit', 'contemplit', 'abidentes', 'abexperes', 'abingenes', 'absocietyes', 'abplanetes', 'ibbes', 'ibblites'],
  french: ['familiesfr', 'culturefr', 'artfr', 'sciencefr', 'lifefr', 'globalfr', 'abidentfr', 'abexperfr', 'abingenfr', 'absocietyfr', 'abplanetfr', 'ibbfr', 'ibblitfr'],
  italian: ['familiesit', 'cultureit', 'artit', 'scienceit', 'lifeit', 'globalit', 'abidentit', 'abexperit', 'abingenit', 'absocietyit', 'abplanetit', 'ibbit', 'ibblitit'],
  german: ['familiesde', 'culturede', 'artde', 'sciencede', 'lifede', 'globalde', 'abidentde', 'abexperde', 'abingende', 'absocietyde', 'abplanetde', 'ibbde', 'ibblitde'],
  japanese: ['familiesja', 'cultureja', 'artja', 'scienceja', 'lifeja', 'globalja', 'abidentja', 'abexperja', 'abingenja', 'absocietyja', 'abplanetja', 'ibbja', 'ibblitja'],
  chinese: ['familieszh', 'culturezh', 'artzh', 'sciencezh', 'lifezh', 'globalzh', 'abidentzh', 'abexperzh', 'abingenzh', 'absocietyzh', 'abplanetzh', 'ibbzh', 'ibblitzh'],
  'ela-k2': ['soundsk2e', 'phonicsk2e', 'fluencyk2e', 'storiesk2e', 'infok2e', 'writingk2e', 'grammark2e'],
  'math-k2': ['countk2', 'addk2', 'placek2', 'lengthk2', 'timek2', 'datak2', 'shapesk2'],
  'social-k2': ['schoolk2h', 'familyk2h', 'mapsk2h', 'communityk2h', 'goodsk2h', 'citizenk2h'],
  'science-k2': ['pushk2s', 'sunk2s', 'needsk2s', 'lightk2s', 'partsk2s', 'skyk2s', 'matterk2s', 'habitatk2s', 'landk2s'],
  grade6: ['g6ratios', 'g6numbers', 'g6expressions', 'g6geometry', 'g6stats'],
  geometry: ['rigidmotion', 'geoproof', 'similarity', 'circlegeo', 'coordgeo', 'solidgeo'],
  'ms-us-history': ['coloniesmsu', 'roadmsu', 'revolutionmsu', 'constitutionmsu', 'rightsmsu', 'republicmsu', 'westmsu', 'sectionmsu', 'civilwarmsu', 'reconmsu'],
  'ms-earth-space': ['msskies', 'mssolar', 'msrocks', 'msplates', 'msweather', 'mshumans'],
  'ela-6-8': ['plot68e', 'theme68e', 'poetry68e', 'info68e', 'evalarg68e', 'writearg68e', 'writing68e', 'grammar68e', 'vocab68e'],
  dsa: ['asymptotics', 'linkedlists', 'hashtables', 'searchtrees', 'sortalgos', 'graphalgos', 'algodesign'],
  prealgebra: ['panumber', 'paratio', 'paexpr', 'paline', 'pashape', 'padata'],
  probability: ['countingprob', 'conditionalprob', 'discreteprob', 'continuousprob', 'jointprob', 'limitsprob'],
  statics: ['forcevectors', 'particleeq', 'moments', 'rigideq', 'trusses', 'shearmoment', 'dryfriction', 'centroids'],
  quantum: ['qorigins', 'wavefn', 'qwells', 'qbarriers', 'qformalism', 'qhydrogen', 'qspin'],
  'differential-equations': ['defirst', 'demodels', 'desecond', 'deforced', 'delaplace', 'desystems', 'denonlinear'],
  dynamics: ['particlemotion', 'particleforces', 'workenergy', 'impulse', 'rigidkinematics', 'rigidforces'],
  organic: ['orgstructure', 'orgacids', 'alkanes', 'stereo', 'substitution', 'additions', 'spectroscopy', 'aromatic', 'carbonyls', 'acyl', 'enolates'],
  algebra1: ['a1equations', 'a1linear', 'a1systems', 'a1exponents', 'a1polynomials', 'a1quadratics'],
  'arts-6-8': ['design68a', 'color68a', 'space68a', 'critique68a', 'reading68a', 'scales68a', 'texture68a', 'form68a'],
  algebra2: ['a2complex', 'a2polynomials', 'a2rational', 'a2logs', 'a2trig', 'a2sequences'],
  'arts-k5': ['linek5a', 'colork5a', 'formk5a', 'lookk5a', 'beatk5a', 'pitchk5a', 'instrk5a', 'songk5a'],
  'ms-world-history': ['humansmsw', 'mesomsw', 'egyptmsw', 'israelmsw', 'indiamsw', 'chinamsw', 'greecemsw', 'romemsw', 'empiresmsw', 'chinamedmsw', 'medievalmsw', 'renaissmsw', 'enlightenmsw'],
  music: ['notation', 'intervals', 'chords', 'voiceleading', 'progressions', 'embellishments', 'tonicization', 'modes', 'ibmsocio', 'ibmlisten', 'ibmdrama', 'ibmtech', 'ibmprocess', 'ibmmaker'],
  'linear-algebra': ['linsystems', 'linmatrices', 'lindet', 'linspaces', 'lineigen', 'linortho'],
  // the IB-only courses (Nov 28): registered empty ahead of their PRs, so each PR fills in only its own line
  'math-aa': ['ibnumber', 'ibfunctions', 'ibtrig', 'ibcomplex'],
  'math-ai': ['ibmodels', 'ibvoronoi'],
  'design-technology': ['dtusers', 'dtprototype', 'dtmaterials', 'dtsustain', 'dtstructures', 'dtmechanisms', 'dtelectronics', 'dtmanufacture'],
  'lit-performance': ['lpreaders', 'lptime', 'lptransform', 'lpassess'],
  'global-politics': ['gppower', 'gprights', 'gpdevelop', 'gppeace', 'gpchallenges'],
  'digital-society': ['dsinquiry', 'dsdata', 'dsnetworks', 'dsmedia', 'dsai', 'dschallenges'],
  'philosophy': ['beinghuman', 'philethics', 'epistemology', 'polphil', 'socialphil', 'philreligion', 'philscience', 'aesthetics', 'philtexts', 'philissues'],
  'anthropology': ['anthpractice', 'anthfield', 'anthbody', 'anthbelonging', 'anthconflict'],
  'world-religions': ['wrdharmic', 'wrabrahamic', 'wrothers', 'wrthemes'],
  'greek': ['grkalpha', 'grknouns', 'grkverbs', 'grksyntax', 'grkprose', 'grkhomer'],
  'theatre': ['theatremaking', 'stagingplays', 'worldtheatre', 'devising', 'theatretheory'],
  'film': ['filmimage', 'filmsound', 'filmcontext', 'filmroles', 'filmcollab'],
  'dance': ['dancebody', 'choreography', 'danceanalysis', 'worlddance', 'danceinvest'],
  'theory-of-knowledge': ['tokknower', 'tokthemes', 'tokmethods', 'tokhumanities', 'tokexhibition', 'tokessay'],
  'extended-essay': ['eequestion', 'eeresearch', 'eewriting'],
  'cas': ['casstrands', 'casproject'],
};
const subjectOf = ch => Object.keys(SUBJECTS).find(s => SUBJECTS[s].includes(ch));
export const chapterPath = ch => `/${subjectOf(ch) ?? 'physics'}/${ch}/`;
// a chapter's number within its subject
export const chapterNo = ch => subjectOf(ch) ? SUBJECTS[subjectOf(ch)].indexOf(ch) + 1 : Object.keys(CHAPTERS).indexOf(ch) + 1;

// a friend's invite (/pt/pricing/?ref=CODE) waits here until a sign-in, which claims it once (status() below)
const ref = new URLSearchParams(location.search).get('ref');
if (ref) try { localStorage.setItem('ref', ref); } catch {}

// the sign-in, as a cookie the server reads to send Premium chapters (middleware.js); kept current as it renews or ends
const keepCookie = s => { document.cookie = s ? `sb_at=${s.access_token}; Path=/; Max-Age=${Math.max(0, s.expires_at - Math.floor(Date.now() / 1000))}; SameSite=Lax; Secure`
  : 'sb_at=; Path=/; Max-Age=0; SameSite=Lax; Secure'; };
sb.auth.onAuthStateChange((e, s) => { keepCookie(s); if (e === 'SIGNED_OUT') { window.posthog?.reset?.(); import('./notes-store.js').then(m => m.forget()); } });   // js/track.js; an account's notes leave the browser   // js/track.js
export const session = async () => { const s = (await sb.auth.getSession()).data.session; keepCookie(s); return s; };
export const FREE_EXAMS = 1;   // AP practice exams a free account can start (public.free_exam_limit())
export { FREE_CHAPTERS } from './free.js';   // practice in these is free; the rest is Premium (public.chapter_free())

// { premium, plan, status, period_end }, or null when signed out
// (including a sign-in left over from a deleted account, which is dropped here)
export async function status() {
  const s = await session();
  if (!s) return null;
  window.posthog?.identify?.(s.user.id);   // this browser's analytics (js/track.js) belong to this account from now on
  // a new account, once: its first status() within 10 minutes of being made
  try { if (Date.now() - new Date(s.user.created_at) < 6e5 && localStorage.signed_up !== s.user.id) {
    window.posthog?.capture?.('signed_up', { provider: s.user.app_metadata?.provider }); localStorage.signed_up = s.user.id; } } catch {}
  let code = null;
  try { code = localStorage.getItem('ref'); } catch {}
  // claim_referral says no to your own code, a second code, or anyone who has bought before
  if (code) { const { error } = await sb.rpc('claim_referral', { p_code: code }); if (!error) window.atlasTrack?.('referral_claimed', {});
    try { localStorage.removeItem('ref'); } catch {} }
  // a new account: where its browser first came from (the nav's first-touch note, tools/build.mjs), sent once
  let ft = null;
  try { ft = !localStorage.ft_sent && JSON.parse(localStorage.ft || 'null'); } catch {}
  if (ft) { const { error } = await sb.rpc('record_signup_source', { p_src: ft.src || null, p_referrer: ft.ref || (ft.app ? `app:${ft.app}` : null), p_landing: ft.path || null });
    if (!error) try { localStorage.ft_sent = '1'; } catch {} }
  const { data, error } = await sb.rpc('my_status');
  if (error) throw error;
  if (data === null) await sb.auth.signOut({ scope: 'local' });
  try { localStorage.premium = data?.premium ? '1' : ''; } catch {}   // pages draw their first paint from it (skeletons)
  return data;
}

// call an edge function; its { error } becomes the thrown message
export async function fn(name, body = {}) {
  const { data, error } = await sb.functions.invoke(name, { body });
  if (!error) return data;
  const detail = await error.context?.json?.().catch(() => null);
  throw Object.assign(new Error(detail?.error || error.message), { status: error.context?.status, detail });
}

// a same-site path to come back to after signing in (never another origin)
export const safeNext = (s, dflt = '/pt/practice/') => (s && s.startsWith('/') && !s.startsWith('//') ? s : dflt);
// where a sign-in lands: a new account's first sign-in goes straight into a free set of the subject (or chapter) it came
// from, the subjects page if none (?start=1: there each subject's card goes straight to its first free set, since a new account
// left on the plain subjects page answered 5 times in 23, one sent into a set 13 in 15: PostHog, Nov 9–15); a returning one, or one already headed to a set, back to a locked chapter's Premium card (?paywall=1), to checkout, to the teachers' pages or to joining a class or to their account, to next
export function landing(user, next) {
  const first = user && Math.abs(new Date(user.last_sign_in_at) - new Date(user.email_confirmed_at ?? user.created_at)) < 60_000;
  if (!first || /[?&](?:set|paywall)=|^\/(?:[a-z-]+\/)?(?:pricing|teachers|join|account)\//.test(next)) return next;
  const seg = next.split(/[?#]/)[0].split('/').filter(Boolean);
  const base = ['id', 'ms', 'vi', 'zh', 'zh-tw', 'ja', 'ko', 'hi', 'es', 'pt'].includes(seg[0]) ? `/${seg.shift()}` : '';
  const here = chapterPath(seg[1] ?? '') === `/${seg[0]}/${seg[1]}/` && CHAPTERS[seg[1]] ? seg[1] : null;
  const ch = here && FREE_CHAPTERS.has(here) ? here : SUBJECTS[seg[0]]?.[0] ?? ((here || seg[0] === 'physics') && 'kinematics');   // a locked chapter: its subject's first (physics: the rest, so /physics/ too)
  if (!ch) return `${base}/subjects/?start=1`;   // no subject yet: the subjects page, each card opening its first free set
  return `${base}${chapterPath(ch)}?set=${ch}-1#0`;
}
// after a sign-in at /login/: the welcome page (site/welcome/) first, for an account that hasn't said who it is
// (student, parent, teacher) — but never between someone and a checkout, a class they're joining, or a paywall
export function onboard(dest) {
  try { if (localStorage.role) return dest; } catch {}
  if (/[?&](?:paywall|paid)=|^\/(?:[a-z-]+\/)?(?:pricing|join|welcome)\//.test(dest)) return dest;
  return `/pt/welcome/?next=${encodeURIComponent(dest)}`;
}
// Google sign-in, back at /login/ then on to next. On atlasclass.app we send people to Google ourselves (returning to
// /login/ with an ID token), so Google's screen names atlasclass.app; Supabase only checks the token. The raw nonce stays
// in this tab, Google gets its SHA-256. A locked chapter's card (tools/locked.mjs) and the login page both start it here.
// ponytail: previews keep Supabase's redirect (it names the Supabase address); they'd need their /login/ added
// as a redirect URI in Google Cloud to use ours.
const GOOGLE_CLIENT_ID = '187658114568-2schp6fbojhjk10q0nd52ot305bskqof.apps.googleusercontent.com';
const sha256 = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))]
  .map(b => b.toString(16).padStart(2, '0')).join('');
export async function googleSignIn(next) {
  if (location.hostname.endsWith('atlasclass.app')) {
    const nonce = crypto.randomUUID(), state = crypto.randomUUID();
    sessionStorage.setItem('google', JSON.stringify({ nonce, state, next }));
    location.assign('https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({ client_id: GOOGLE_CLIENT_ID,
      redirect_uri: `${location.origin}/login/`, response_type: 'id_token',
      scope: "openid email profile", nonce: await sha256(nonce), state, prompt: 'select_account' }));
    return null;
  }
  const { error } = await sb.auth.signInWithOAuth({ provider: 'google',
    options: { redirectTo: `${location.origin}/login/?next=${encodeURIComponent(next)}` } });
  return error;
}
// an app's own browser (Instagram, TikTok, Facebook, Snapchat, LinkedIn…): Google often refuses to sign in there, and an
// emailed link opens in another browser, so only the email's code signs this tab in
export const IN_APP = /Instagram|FBAN|FBAV|FB_IAB|musical_ly|BytedanceWebview|TikTok|Snapchat|LinkedInApp|Pinterest|Line\/|; wv\)/.test(navigator.userAgent);
export const loginUrl = next => `/pt/login/?next=${encodeURIComponent(next ?? location.pathname + location.search)}`;

export const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
