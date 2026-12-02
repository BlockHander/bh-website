// Shared by the Premium pages: the Supabase client, the caller's status, function calls, and the top bar.
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js';
import { FREE_CHAPTERS } from './free.js';

// Object.groupBy is Chrome 117 / Safari 17.4: the practice and exam pages group with it, so older browsers get this copy
Object.groupBy ??= (items, key) => { const out = Object.create(null); let i = 0; for (const x of items) (out[key(x, i++)] ??= []).push(x); return out; };
export const sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export const CHAPTERS = { kinematics: "Cinemática", newton: "Leyes de Newton", circular: "Movimiento circular", energy: "Trabajo y energía",
  momentum: "Cantidad de movimiento", oscillations: "Oscilaciones", rotation: "Rotación", fluids: "Fluidos", electrostatics: "Electrostática",
  gauss: "Ley de Gauss", potential: "Potencial eléctrico", capacitors: "Capacitores", circuits: "Circuitos",
  magnetism: "Campos magnéticos", induction: "Inducción",
  thermo: "Termodinámica", optics: "Óptica geométrica", waves: "Ondas, sonido y óptica física", modern: "Física moderna",
  limits: "Límites y continuidad", derivatives: "Derivadas", composite: "Funciones compuestas, implícitas e inversas",
  rates: "Derivadas en contexto", extrema: "Análisis de funciones", integrals: "Integración y acumulación",
  diffeq: "Ecuaciones diferenciales", applications: "Aplicaciones de la integral", parametric: "Funciones paramétricas, polares y vectoriales",
  series: "Series infinitas",
  polyrational: "Funciones polinomiales y racionales", explog: "Funciones exponenciales y logarítmicas",
  trigpolar: "Funciones trigonométricas y polares", vectors: "Parámetros, vectores y matrices",
  rigidmotion: "Transformaciones y congruencia", geoproof: "Demostraciones y construcciones", similarity: "Semejanza, triángulos rectángulos y trigonometría",
  circlegeo: "Círculos", coordgeo: "Geometría analítica", solidgeo: "Medición, sólidos y modelado",
  biochem: "Química de la vida", cells: "Estructura y función de la célula", energetics: "Energética celular",
  signaling: "Comunicación celular y ciclo celular", heredity: "Herencia", genes: "Expresión y regulación de los genes",
  evolution: "Selección natural", ecology: "Ecología",
  atoms: "Estructura atómica y propiedades", bonding: "Estructura y propiedades de los compuestos", substances: "Propiedades de sustancias y mezclas",
  reactions: "Reacciones químicas", kinetics: "Cinética", thermochem: "Termoquímica", equilibrium: "Equilibrio",
  acids: "Ácidos y bases", electrochem: "Termodinámica y electroquímica",
  onevar: "Exploración de datos de una variable", twovar: "Exploración de datos de dos variables", collecting: "Recolección de datos",
  probability: "Probabilidad y variables aleatorias", sampling: "Distribuciones muestrales", proportions: "Inferencia para proporciones",
  means: "Inferencia para medias", chisquare: "Pruebas ji cuadrada", slopes: "Inferencia para pendientes",
  contact: "Contacto y conquista", colonial: "La América colonial", revolution: "La Revolución y la Constitución", republic: "La república temprana",
  civilwar: "La Guerra Civil y la Reconstrucción", gilded: "La Edad Dorada", worldwars: "Imperio, guerra y depresión", coldwar: "La Guerra Fría y los derechos civiles",
  present: "El conservadurismo y la era global",
  tapestry: "El tapiz global", networks: "Redes de intercambio", landempires: "Imperios terrestres", transoceanic: "Interconexiones transoceánicas",
  revolutions: "Revoluciones", imperialism: "Consecuencias de la industrialización", globalconflict: "Conflicto global",
  decolonization: "Guerra Fría y descolonización", globalization: "Globalización",
  scarcity: "Conceptos económicos básicos", indicators: "Indicadores económicos y ciclo económico", adas: "Ingreso nacional y determinación de precios",
  money: "El sector financiero", stabilization: "Consecuencias a largo plazo de las políticas de estabilización", trade: "Economía abierta: comercio y finanzas internacionales",
  choice: "Conceptos económicos básicos", markets: "Oferta y demanda", production: "Producción, costos y competencia perfecta",
  imperfect: "Competencia imperfecta", factors: "Mercados de factores", failure: "Fallas del mercado y papel del gobierno",
  foundations: "Fundamentos de la democracia estadounidense", branches: "Interacciones entre las ramas del gobierno", liberties: "Libertades civiles y derechos civiles",
  ideologies: "Ideologías y creencias políticas estadounidenses", participation: "Participación política",
  objects: "Uso de objetos y métodos", selection: "Selección e iteración", classes: "Creación de clases", collections: "Colecciones de datos",
  creative: "Desarrollo creativo", data: "Datos", algorithms: "Algoritmos y programación", systems: "Sistemas de cómputo y redes",
  impact: "Impacto del cómputo",
  cyberintro: "Introducción a la seguridad", spaces: "Protección de espacios", netsec: "Protección de redes", devicesec: "Protección de dispositivos",
  appsec: "Protección de aplicaciones y datos",
  ecosystems: "El mundo vivo: ecosistemas", biodiversity: "El mundo vivo: biodiversidad", populations: "Poblaciones",
  earthsystems: "Sistemas de la Tierra y recursos", landwater: "Uso del suelo y del agua", energyres: "Recursos energéticos y consumo",
  airpollution: "Contaminación atmosférica", pollution: "Contaminación acuática y terrestre", globalchange: "Cambio global",
  biopsych: "Bases biológicas de la conducta", cognition: "Cognición", development: "Desarrollo y aprendizaje",
  social: "Psicología social y personalidad", health: "Salud mental y física",
  notation: "Fundamentos de la música I", intervals: "Fundamentos de la música II", chords: "Tríadas y acordes de séptima",
  voiceleading: "Función armónica, cadencia y frase", progressions: "Progresiones de acordes", embellishments: "Adornos y motivos",
  tonicization: "Función secundaria", modes: "Modos y forma",
  elements3d: "Elementos del diseño 3D", principles3d: "Principios del diseño 3D", materials3d: "Materiales y procesos",
  inquiry3d: "Indagación e investigación", sustained3d: "La Sustained Investigation", selected3d: "Las Selected Works y su presentación",
  msmatter: "Átomos y moléculas", msreactions: "Reacciones químicas", msforces: "Fuerzas y movimiento", msfields: "Fuerzas a distancia",
  msenergy: "Energía", mswaves: "Ondas e información",
  forces35s: "Fuerzas e imanes", life35s: "Ciclos de vida y características", weather35s: "Tiempo atmosférico y clima", energy35s: "Energía",
  waves35s: "Ondas e información", senses35s: "Estructuras del cuerpo y sentidos", surface35s: "La superficie cambiante de la Tierra",
  matter35s: "La materia y sus cambios", foodweb35s: "Redes tróficas y el ciclo de la materia", spheres35s: "Las esferas de la Tierra y el agua",
  sky35s: "El Sol, las estrellas, la gravedad y las sombras",
  mult35: "Multiplicación y división", place35: "Valor posicional y las cuatro operaciones", frac35: "Fracciones",
  measure35: "Medición y datos", shapes35: "Geometría",
  maps35h: "Mapas y los cinco temas", regions35h: "Regiones de Estados Unidos", nations35h: "Naciones originarias de Norteamérica",
  colonies35h: "La exploración y las trece colonias", revolution35h: "La Revolución Americana", government35h: "La Constitución y nuestro gobierno",
  economics35h: "Economía", growth35h: "Una nación en crecimiento",
  words35e: "Estudio de palabras", stories35e: "Leer cuentos", poetry35e: "Poesía, teatro y lenguaje figurado", info35e: "Leer textos informativos",
  opinion35e: "Escritura de opinión", writing35e: "Escritura informativa y narrativa", grammar35e: "Gramática y convenciones", research35e: "Investigación y presentación",
  incomepf: "Ganar ingresos", spendingpf: "Gasto", savingpf: "Ahorrar", investingpf: "Invertir", creditpf: "Manejar el crédito", riskpf: "Gestión del riesgo",
  space: "Vectores y espacio", spacecurves: "Curvas en el espacio", partials: "Derivadas parciales", gradient: "Gradientes y optimización",
  multiple: "Integrales múltiples", fields: "Campos vectoriales e integrales de línea", flux: "Flujo, Stokes y divergencia",
  mscells: "Células", msbody: "Sistemas del cuerpo", lifeenergy: "Materia y energía en los organismos", msecosystems: "Ecosistemas",
  msheredity: "Herencia y reproducción", msevolution: "Evolución",
  crystals: "Átomos y cristales", imperfections: "Imperfecciones y difusión", mechprops: "Propiedades mecánicas",
  matfailure: "Endurecimiento y falla", phasediagrams: "Diagramas de fases", ceramicspolymers: "Cerámicos, polímeros y compuestos",
  relativity: "Tiempo y longitud", spacetime: "Espacio-tiempo", relenergy: "Energía relativista", lightquanta: "La luz como partículas",
  atommodels: "El átomo", nuclei: "Núcleos", particles: "Las partículas y el cosmos",
  prehistory: "Prehistoria global", mediterranean: "Mediterráneo antiguo", earlyeurope: "Europa temprana y las Américas coloniales",
  latereurope: "Europa posterior y las Américas", indigenous: "Américas indígenas", africa: "África", westasia: "Asia occidental y central",
  asia: "Asia meridional, oriental y sudoriental", pacific: "El Pacífico", globalcontemporary: "Arte contemporáneo global",
  ecvariables: "Variables y elementos de un circuito", eckirchhoff: "Leyes de Kirchhoff", ecanalysis: "Análisis de nodos y mallas", ectheorems: "Teoremas de circuitos", ecopamps: "Amplificadores operacionales", ecfirstorder: "Circuitos de primer orden", ecsecondorder: "Circuitos de segundo orden", ecphasors: "Senoides y fasores", ecfilters: "Respuesta en frecuencia",
  origins: "Orígenes de la diáspora africana", enslavement: "Libertad, esclavitud y resistencia", practicefreedom: "La práctica de la libertad", movements: "Movimientos y debates",
  medievallit: "La época medieval", renaclit: "El siglo XVI", barrocolit: "El siglo XVII", romantlit: "La literatura romántica, realista y naturalista",
  modernlit: "La Generación del 98 y el Modernismo", vanglit: "Teatro y poesía del siglo XX", boomlit: "El Boom latinoamericano", contemplit: "Escritores contemporáneos de Estados Unidos y España",
  familieses: "Familias y comunidades", culturees: "Lengua y cultura", artes: "Arte y creatividad", sciencees: "Ciencia y tecnología", lifees: "Vida contemporánea", globales: "Contextos globales",
  familiesfr: "Familias y comunidades", culturefr: "Lengua y cultura", artfr: "Arte y creatividad", sciencefr: "Ciencia y tecnología", lifefr: "Vida contemporánea", globalfr: "Contextos globales",
  familiesit: "Familias y comunidades", cultureit: "Lengua y cultura", artit: "Arte y creatividad", scienceit: "Ciencia y tecnología", lifeit: "Vida contemporánea", globalit: "Contextos globales",
  familiesde: "Familias y comunidades", culturede: "Lengua y cultura", artde: "Arte y creatividad", sciencede: "Ciencia y tecnología", lifede: "Vida contemporánea", globalde: "Contextos globales",
  familiesja: "Familias y comunidades", cultureja: "Lengua y cultura", artja: "Arte y creatividad", scienceja: "Ciencia y tecnología", lifeja: "Vida contemporánea", globalja: "Contextos globales",
  familieszh: "Familias y comunidades", culturezh: "Lengua y cultura", artzh: "Arte y creatividad", sciencezh: "Ciencia y tecnología", lifezh: "Vida contemporánea", globalzh: "Contextos globales",
  aminoacids: "Aminoácidos y proteínas", binding: "Función de las proteínas: unión al oxígeno", enzymekinetics: "Enzimas", glycolysis: "Glucólisis y gluconeogénesis",
  citriccycle: "El ciclo del ácido cítrico", oxphos: "Fosforilación oxidativa",
  humansmsw: "Los primeros humanos y la revolución agrícola", mesomsw: "Mesopotamia", egyptmsw: "El antiguo Egipto y Kush", israelmsw: "El antiguo Israel y el judaísmo", indiamsw: "La antigua India", chinamsw: "La antigua China",
  greecemsw: "La antigua Grecia", romemsw: "La antigua Roma", empiresmsw: "El islam, África y América", chinamedmsw: "La China medieval y los mongoles", medievalmsw: "La Europa medieval y Japón", renaissmsw: "Renacimiento, Reforma y exploración", enlightenmsw: "La Revolución Científica y la Ilustración",
  coloniesmsu: "Las trece colonias", roadmsu: "El camino hacia la revolución", revolutionmsu: "La Revolución Americana", constitutionmsu: "La Constitución", rightsmsu: "La Declaración de Derechos y la ciudadanía", republicmsu: "La república temprana", westmsu: "La expansión hacia el oeste y las reformas", sectionmsu: "El seccionalismo y la esclavitud", civilwarmsu: "La Guerra de Secesión", reconmsu: "Reconstrucción",
  msskies: "El Sol, la Tierra y la Luna", mssolar: "La gravedad y el sistema solar", msrocks: "Rocas, fósiles y tiempo geológico", msplates: "Tectónica de placas y la superficie de la Tierra",
  msweather: "Agua, clima y tiempo atmosférico", mshumans: "La Tierra y la actividad humana",
  plot68e: "Trama, conflicto y personaje", theme68e: "Tema y punto de vista", poetry68e: "Poesía y lenguaje figurado",
  info68e: "Leer textos informativos", evalarg68e: "Evaluar argumentos", writearg68e: "Escribir argumentos",
  writing68e: "Escritura informativa y narrativa", grammar68e: "Gramática y oraciones", vocab68e: "Vocabulario",
  asymptotics: "Análisis de algoritmos", linkedlists: "Listas, pilas y colas", hashtables: "Tablas hash", searchtrees: "Árboles y montículos",
  sortalgos: "Ordenamiento", graphalgos: "Algoritmos de grafos", algodesign: "Diseño de algoritmos",
  panumber: "Números racionales, potencias y raíces", paratio: "Razones, tasas y porcentaje", paexpr: "Expresiones, ecuaciones y desigualdades",
  paline: "Relaciones lineales y funciones", pashape: "Geometría", padata: "Estadística y probabilidad",
  countingprob: "Espacios muestrales y conteo", conditionalprob: "Probabilidad condicional", discreteprob: "Variables aleatorias discretas",
  continuousprob: "Variables aleatorias continuas", jointprob: "Distribuciones conjuntas", limitsprob: "Desigualdades y teoremas del límite",
  stellar: "El Sol y las estrellas", cosmos: "El Big Bang", gravorbits: "Órbitas y gravedad", deeptime: "La historia de la Tierra",
  platemotion: "El interior de la Tierra y la tectónica de placas", earthcycles: "Agua, roca y retroalimentaciones", climatesystem: "El clima y el ciclo del carbono", earthhumans: "La Tierra y la actividad humana",
  defirst: "Ecuaciones de primer orden", denonlinear: "Sistemas no lineales", desystems: "Sistemas lineales", delaplace: "La transformada de Laplace", deforced: "Oscilaciones forzadas", desecond: "Ecuaciones lineales de segundo orden", demodels: "Ecuaciones autónomas y modelos",
  fluidprops: "Propiedades de los fluidos", fluidstatics: "Presión y estática de fluidos", fluidforces: "Fuerzas sobre superficies y flotación",
  fluidflow: "Campos de flujo y Bernoulli", fluidcv: "Volúmenes de control", fluidpipes: "Análisis dimensional y flujo en tuberías",
  particlemotion: "Cinemática de la partícula", particleforces: "Fuerza y aceleración", workenergy: "Trabajo y energía", impulse: "Impulso y cantidad de movimiento",
  rigidkinematics: "Cinemática plana de cuerpos rígidos", rigidforces: "Cinética plana de cuerpos rígidos",
  elements2d: "Elementos del diseño 2D", principles2d: "Principios del diseño 2D", color2d: "Color", composition2d: "Composición y espacio", typeimage2d: "Tipografía e imagen", inquiry2d: "La investigación sostenida", presenting2d: "Obras seleccionadas y presentación",
  marksdraw: 'Mark-making', linedraw: "Recta", surfacedraw: "Superficie", spacedraw: "Espacio", lightdraw: "Luz y sombra",
  tdsystems: "Sistemas y propiedades", tdpure: "Sustancias puras", tdfirstlaw: "Energía y primera ley", tdcontrol: "Volúmenes de control", tdsecondlaw: "La segunda ley", tdentropy: "Entropía", tdcycles: "Ciclos de potencia y de refrigeración",
  compositiondraw: "Composición", inquirydraw: "Sustained Investigation", selecteddraw: "Selected Works",
  character: "Carácter", setting: "Ambientación", structure: "Trama y estructura", narration: "Narración", figurative: "Lenguaje figurado", litargument: "Argumento literario",
  latprose: "Lectura de prosa latina", vesuvius: "Plinio: la erupción del Vesubio", plinyletters: "Plinio: fantasmas, Trajano y Calpurnia", aeneidtroy: "La Eneida: libros 1 y 2", aeneidfate: "La Eneida: libros 4 a 12", latproject: "Poesía latina y el proyecto del curso",
  renaissance: "Renacimiento y exploración", reformation: "Era de la Reforma", absolutism: "Absolutismo y constitucionalismo",
  enlightenment: "Avances científicos, filosóficos y políticos", crisis: "Conflicto, crisis y reacción a finales del siglo 18",
  industrialization: "La industrialización y sus efectos", perspectives: "Perspectivas y avances políticos del siglo 19",
  conflicts: "Conflictos globales del siglo 20", contemporary: "La Guerra Fría y la Europa contemporánea",
  rhetsit: "Situación retórica", claims: "Afirmaciones y evidencia", reasoning: "Razonamiento y organización", style: 'Style',
  synthesis: "El ensayo de síntesis", rhetanalysis: "El ensayo de análisis retórico", argument: "El ensayo argumentativo",
  spatial: "Pensar geográficamente", migration: "Población y migración", culture: "Patrones culturales", political: "Patrones políticos",
  agriculture: "Agricultura y uso rural del suelo", urban: "Ciudades y uso urbano del suelo", industry: "Industria y desarrollo",
  regimes: "Sistemas políticos, regímenes y gobiernos", institutions: "Instituciones políticas", politicalculture: "Cultura política y participación",
  electoral: "Sistemas de partidos y electorales y organizaciones ciudadanas", econchange: "Cambios políticos y económicos y desarrollo",
  ventures: "Empresas, competencia y nuevas ideas", marketing: "Marketing", borrowing: "Ahorro y préstamos personales",
  accounting: "Finanzas y contabilidad empresarial", strategy: "Gestión y estrategia", budgeting: "Metas personales, presupuesto e inversión",
  oskernel: "Qué hace un sistema operativo", osprocess: "Procesos", osschedule: "Planificación de la CPU", osmemory: "Memoria virtual", osthreads: "Concurrencia", osfiles: "Sistemas de archivos",
  logic: "Lógica", proofs: "Demostraciones e inducción", relations: "Conjuntos, funciones y relaciones", combinatorics: "Conteo", numbertheory: "Teoría de números", graphtheory: "Grafos y árboles",
  g6ratios: "Razones y tasas", g6numbers: "El sistema numérico", g6expressions: "Expresiones y ecuaciones", g6geometry: "Área, área superficial y volumen", g6stats: "Estadística",
  aeroflow: "El aire en vuelo", airfoils: "Perfiles alares y sustentación", aerodrag: "Arrastre y capa límite", finitewings: "Alas finitas",
  shockwaves: "Más rápido que el sonido", flightperf: "Desempeño del avión",
  forcevectors: "Vectores de fuerza", particleeq: "Equilibrio de una partícula", moments: "Momentos y sistemas equivalentes", rigideq: "Equilibrio de un cuerpo rígido",
  trusses: "Armaduras, marcos y máquinas", shearmoment: "Fuerzas internas y vigas", dryfriction: "Fricción", centroids: "Centroides y momentos de inercia",
  lightrays: "Luz y rayos", mirrors: "Espejos y reflexión", lenses: "Refracción y lentes", instruments: "Instrumentos ópticos",
  interference: "Interferencia", diffraction: "Difracción", polarization: "Polarización",
  bits: "Bits y números", gates: "Lógica combinacional", sequential: "Lógica secuencial", isa: "El conjunto de instrucciones", datapath: "El procesador de ciclo único", pipelining: "Segmentación (pipelining)", caches: "La jerarquía de memoria",
  bodyplan: "El plan del cuerpo", skinbone: "Piel, huesos y articulaciones", muscles: "Músculos y movimiento", nervous: "El sistema nervioso y los sentidos",
  endocrine: "Hormonas y reproducción", cardio: "Sangre, corazón y vasos", breathing: "Respiración e intercambio de gases", digestion: "Digestión y metabolismo",
  urinary: "Riñones y equilibrio de líquidos",
  orgstructure: "Estructura y enlace", orgacids: "Ácidos y bases", alkanes: "Alcanos y cicloalcanos", stereo: "Estereoquímica",
  substitution: "Sustitución y eliminación", additions: "Alquenos y alquinos", spectroscopy: "Espectroscopia", aromatic: "Compuestos conjugados y aromáticos",
  carbonyls: "Aldehídos y cetonas", acyl: "Ácidos carboxílicos y derivados", enolates: "Enoles y enolatos",
  device: "Administrar mis conexiones", soho: "Administrar mis conexiones compartidas", lan: "Administrar muchas conexiones", global: "Administrar nuestras conexiones globales",
  openchannel: "Canales abiertos", waterwaves: "Olas del agua", shiphydro: "Cuerpos en el agua", hydromachines: "Bombas, turbinas y transitorios",
  pyvalues: "Valores, nombres y tipos", pyflow: "Decisiones y ciclos", pyfuncs: "Funciones", pylists: "Listas, tuplas y cadenas",
  pydicts: "Diccionarios, conjuntos y archivos", pyclasses: "Clases y excepciones", pyalgos: "Búsqueda, ordenamiento y eficiencia",
  countk2: "Conteo", addk2: "Suma y resta", placek2: "Valor posicional", lengthk2: "Medir la longitud", timek2: "Tiempo y dinero",
  datak2: "Datos y gráficas", shapesk2: "Figuras y partes iguales",
  schoolk2h: "Yo y mi escuela", familyk2h: "Las familias antes y ahora", mapsk2h: "Mapas y globos terráqueos", communityk2h: "Mi comunidad",
  goodsk2h: "Necesidades, deseos, bienes y servicios", citizenk2h: "Ser un buen ciudadano",
  pushk2s: "Empujones y jalones", sunk2s: "Luz del Sol, calor y tiempo atmosférico", needsk2s: "Lo que necesitan los seres vivos", lightk2s: "Luz y sonido",
  partsk2s: "Partes de las plantas y de los animales", skyk2s: "Patrones en el cielo", matterk2s: "Materiales y sus propiedades",
  habitatk2s: "Hábitats, semillas y polinizadores", landk2s: "Tierra y agua",
  hashing: "Funciones hash", keys: "Claves y firmas", ledger: "Transacciones y bloques", mining: "Prueba de trabajo", stake: "Prueba de participación y BFT", contracts: "Contratos inteligentes",
  linsystems: "Ecuaciones lineales", linmatrices: "Matrices y transformaciones", lindet: "Determinantes", linspaces: "Espacios vectoriales",
  lineigen: "Valores propios y vectores propios", linortho: "Ortogonalidad y mínimos cuadrados",
  qorigins: "La idea cuántica", wavefn: "La función de onda", qwells: "Estados ligados", qbarriers: "Dispersión y efecto túnel", qformalism: "El formalismo",
  qhydrogen: "El átomo de hidrógeno", qspin: "Espín y entrelazamiento",
  cytoscope: "Observar las células", cytomembrane: "Membranas y potenciales", cytosorting: "Clasificación de proteínas", cytotraffic: "Tráfico de vesículas", cytoskeleton: "El citoesqueleto", cytocycle: "Ciclo celular, muerte y cáncer",
  mendelian: "Herencia mendeliana", genemapping: "Ligamiento y mapeo", dnareplication: "El ADN y su replicación", geneexpression: "Del gen a la proteína", generegulation: "Regulación génica", mutationrepair: "Mutación y reparación", popgenetics: "Genética de poblaciones y cuantitativa", genomics: "Genomas y biotecnología",
  a1equations: "Ecuaciones y desigualdades", a1linear: "Funciones lineales", a1systems: "Sistemas de ecuaciones y desigualdades",
  a1exponents: "Exponentes y funciones exponenciales", a1polynomials: "Polinomios y factorización", a1quadratics: "Funciones y ecuaciones cuadráticas",
  design68a: "Elementos y principios del diseño", color68a: "Teoría del color", space68a: "Dibujar el espacio", critique68a: "El arte a través de las culturas y el tiempo",
  reading68a: "Leer música", scales68a: "Escalas, intervalos y acordes", texture68a: "Melodía, armonía y textura", form68a: "Estilos musicales y forma",
  a2complex: "Ecuaciones cuadráticas y números complejos", a2polynomials: "Funciones polinomiales", a2rational: "Funciones racionales y con radicales",
  a2logs: "Funciones exponenciales y logarítmicas", a2trig: "Funciones trigonométricas", a2sequences: "Sucesiones y series",
  linek5a: "Línea y figura", colork5a: "Color", formk5a: "Forma, espacio y textura", lookk5a: "Patrón, equilibrio y cómo mirar el arte",
  beatk5a: "Pulso y ritmo", pitchk5a: "Altura y melodía", instrk5a: "Los instrumentos y sus sonidos", songk5a: "Forma musical",
  soundsk2e: "Letras y sonidos", phonicsk2e: "Fonética", fluencyk2e: "Palabras de uso frecuente y fluidez", storiesk2e: "Leer cuentos",
  infok2e: "Leer para aprender", writingk2e: "Escritura", grammark2e: "Gramática y palabras",
  // the IB courses' chapters (Nov 28): each IB PR adds its own after its own marker, so the PRs don't touch the same lines
  // IB math and core (math-aa, math-ai, theory-of-knowledge, extended-essay, cas)
  ibnumber: "Números, sucesiones y finanzas", ibfunctions: "Funciones", ibtrig: "Triángulos y tres dimensiones", ibcomplex: "Números complejos",
  ibmodels: "Modelación con funciones", ibvoronoi: "Diagramas de Voronoi",
  tokknower: "El conocimiento y el conocedor", tokthemes: "Los temas optativos", tokmethods: "Las matemáticas y las ciencias", tokhumanities: "La historia y las artes",
  tokexhibition: "La exposición de TOK", tokessay: "El ensayo de TOK", eequestion: "Elegir una pregunta", eeresearch: "Investigación y fuentes",
  eewriting: "Escribir y reflexionar", casstrands: "Creatividad, actividad y servicio", casproject: "El proyecto CAS y la reflexión",

  // IB sciences
  greenhouse: "Efecto invernadero", chemmaterials: "De los modelos a los materiales", fuels: "Energía de los combustibles", transitionmetals: "Elementos de transición",
  cellorigins: "Origen de las células y los virus", plantbio: "Transporte en las plantas y potencial hídrico", immunity: "Defensa contra las enfermedades", reproduction: "Reproducción",
  esssystems: "Sistemas y sustentabilidad", esslenses: "Ley, economía y ética", databases: "Bases de datos", mlbasics: "Aprendizaje automático", nosql: "Más allá de las bases de datos relacionales", mlmodels: "Modelos de aprendizaje automático",
  sehsnutrition: "Nutrición y sistemas energéticos", sehstraining: "Entrenamiento", sehsfatigue: "Fatiga y recuperación", sehsmovement: "Movimiento y palancas", sehsforces: "Fuerzas en el deporte",
  sehsinjury: "Lesiones", sehsmotor: "Aprendizaje motor", sehspsych: "Psicología del deporte",
  dtusers: "Diseñar para las personas", dtprototype: "Proceso de diseño y prototipos", dtmaterials: "Materiales", dtsustain: "Diseño sustentable",
  dtstructures: "Estructuras", dtmechanisms: "Mecanismos", dtelectronics: "Sistemas electrónicos", dtmanufacture: "Manufactura y producción",

  // IB languages and English
  abidentes: "Identidades", abexperes: "Experiencias", abingenes: "Ingenio humano", absocietyes: "Organización social", abplanetes: "Compartir el planeta",
  ibbes: "IB Español B: textos, tareas y el oral", ibblites: "Literatura en Lengua B NS",
  abidentfr: "Identidades", abexperfr: "Experiencias", abingenfr: "Ingenio humano", absocietyfr: "Organización social", abplanetfr: "Compartir el planeta",
  ibbfr: "IB Francés B: textos, tareas y el oral", ibblitfr: "Literatura en Lengua B NS",
  abidentde: "Identidades", abexperde: "Experiencias", abingende: "Ingenio humano", absocietyde: "Organización social", abplanetde: "Compartir el planeta",
  ibbde: "IB Alemán B: textos, tareas y el oral", ibblitde: "Literatura en Lengua B NS",
  abidentit: "Identidades", abexperit: "Experiencias", abingenit: "Ingenio humano", absocietyit: "Organización social", abplanetit: "Compartir el planeta",
  ibbit: "IB Italiano B: textos, tareas y el oral", ibblitit: "Literatura en Lengua B NS",
  abidentzh: "Identidades", abexperzh: "Experiencias", abingenzh: "Ingenio humano", absocietyzh: "Organización social", abplanetzh: "Compartir el planeta",
  ibbzh: "IB Mandarín B: textos, tareas y el oral", ibblitzh: "Literatura en Lengua B NS",
  abidentja: "Identidades", abexperja: "Experiencias", abingenja: "Ingenio humano", absocietyja: "Organización social", abplanetja: "Compartir el planeta",
  ibbja: "IB Japonés B: textos, tareas y el oral", ibblitja: "Literatura en Lengua B NS",
  ibllreaders: "Lectores, escritores y textos", ibllcontext: "Tiempo y espacio", ibllintertext: "Intertextualidad: relacionar textos", ibllassess: "La evaluación",
  iblitreaders: "Lectores, escritores y textos", iblittime: "Tiempo y espacio", iblitintertext: "Intertextualidad: relacionar textos", iblitassess: "La evaluación",
  iblatunseen: "Traducción de un texto no visto", iblatcore: "Leer un texto central", iblatcontext: "Tiempo, espacio y cultura", iblatcomp: "La composición y el dosier de investigación",
  grkalpha: "El alfabeto y la lectura", grknouns: "Sustantivos, el artículo y los adjetivos", grkverbs: "El verbo", grksyntax: 'Sentences: particles, infinitives and clauses', grkprose: "Leer prosa ática", grkhomer: "Homero y el verso",
  lpreaders: "Lectores, escritores y textos", lptime: "Tiempo y espacio", lptransform: "Intertextualidad y transformación", lpassess: "La evaluación",

  // IB social studies
  beinghuman: 'Being human',
  anthpractice: "Acercarse a la antropología",
  anthfield: "Hacer antropología",
  anthbody: "Clasificar, sanar y el cuerpo",
  anthbelonging: "Pertenencia, comunicación y movimiento",
  anthconflict: "Conflicto, desarrollo e intercambio",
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
  dsinquiry: "Indagación, conceptos y contextos",
  dsdata: "Datos y algoritmos",
  dsnetworks: "Computadoras, redes e internet",
  dsmedia: "Medios de comunicación",
  dsai: "Inteligencia artificial, robots y tecnologías autónomas",
  dschallenges: "Desafíos e intervenciones",
  gppower: "Comprender el poder y la política global",
  gprights: "Derechos y justicia",
  gpdevelop: "Desarrollo y sostenibilidad",
  gppeace: "Paz y conflicto",
  gpchallenges: "Desafíos políticos globales",
  psymethods: 'Research methodology',
  behavioral: "Economía conductual y el papel del gobierno",
  poverty: "Desigualdad y pobreza",
  tradepolicy: "Comercio, proteccionismo e integración",
  devecon: "La economía del desarrollo",
  psyextend: 'Culture, motivation and technology',
  hrm: "Gestión de recursos humanos",
  bmfinance: "Finanzas: financiación, razones e inversión",
  histmethod: "Pensar históricamente: conceptos y fuentes",
  operations: "Gestión de operaciones",
  displacement: "Conflicto y desplazamiento",
  transitions: "Transiciones políticas y económicas",
  climatehistory: "Clima e innovación",
  authoritarian: "Gobierno autoritario",
  climate: "Clima global: vulnerabilidad y resiliencia",
  popmovements: "Movimientos populares, protesta y cambio",
  asiaoceania: "Asia y Oceanía",
  africame: "África y Oriente Medio",
  resources: "Consumo global de recursos y seguridad",
  freshwater: "Agua dulce",
  oceans: "Océanos y márgenes costeros",
  extreme: "Entornos extremos",
  hazards: "Peligros geofísicos",
  leisure: "Ocio, turismo y deporte",
  foodhealth: "Alimentación y salud",
  globalpower: 'Global interactions: power, development and diversity',
  globalrisks: "Riesgos globales y resiliencia",

  // IB arts
  ibmsocio: 'Music for sociocultural and political expression', ibmlisten: 'Music for listening and performance', ibmdrama: 'Music for dramatic impact, movement and entertainment',
  ibmtech: 'Music technology in the digital age', ibmprocess: 'Exploring, experimenting and presenting', ibmmaker: 'The contemporary music-maker',
  ibvainquiry: "La creación artística como indagación", ibvaforms: "Formas de creación artística", ibvaportfolio: 'The art-making inquiries portfolio', ibvaconnect: "El estudio de conexiones",
  ibvaproject: "El proyecto del artista", ibvaresolved: "Obras resueltas",
  theatremaking: 'The language of the stage', stagingplays: 'Staging play texts', worldtheatre: 'World theatre traditions', devising: 'Creating original theatre', theatretheory: 'Performing theatre theory',
  filmimage: "Leer el cine: la imagen", filmsound: "Leer el cine: montaje y sonido", filmcontext: "Contextualizar el cine", filmroles: "Roles de producción cinematográfica", filmcollab: "Producir cine en colaboración",
  dancebody: "El cuerpo que baila", choreography: "Composición", danceanalysis: "Analizar la danza", worlddance: "Estudios de danza del mundo", danceinvest: "La investigación sobre la danza",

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

// a friend's invite (/es/pricing/?ref=CODE) waits here until a sign-in, which claims it once (status() below)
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
export const safeNext = (s, dflt = '/es/practice/') => (s && s.startsWith('/') && !s.startsWith('//') ? s : dflt);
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
  return `/es/welcome/?next=${encodeURIComponent(dest)}`;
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
export const loginUrl = next => `/es/login/?next=${encodeURIComponent(next ?? location.pathname + location.search)}`;

export const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
