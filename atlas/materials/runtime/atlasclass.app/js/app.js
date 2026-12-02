// Shared by the Premium pages: the Supabase client, the caller's status, function calls, and the top bar.
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js';
import { FREE_CHAPTERS } from './free.js';

// Object.groupBy is Chrome 117 / Safari 17.4: the practice and exam pages group with it, so older browsers get this copy
Object.groupBy ??= (items, key) => { const out = Object.create(null); let i = 0; for (const x of items) (out[key(x, i++)] ??= []).push(x); return out; };
export const sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export const CHAPTERS = { kinematics: 'Kinematics', newton: 'Newton’s laws', circular: 'Circular motion', energy: 'Work and energy',
  momentum: 'Momentum', oscillations: 'Oscillations', rotation: 'Rotation', fluids: 'Fluids', electrostatics: 'Electrostatics',
  gauss: 'Gauss’s law', potential: 'Electric potential', capacitors: 'Capacitors', circuits: 'Circuits',
  magnetism: 'Magnetic fields', induction: 'Induction',
  thermo: 'Thermodynamics', optics: 'Geometric optics', waves: 'Waves, sound and physical optics', modern: 'Modern physics',
  limits: 'Limits and continuity', derivatives: 'Derivatives', composite: 'Composite, implicit and inverse functions',
  rates: 'Derivatives in context', extrema: 'Analyzing functions', integrals: 'Integration and accumulation',
  diffeq: 'Differential equations', applications: 'Applications of integration', parametric: 'Parametric, polar and vector functions',
  series: 'Infinite series',
  polyrational: 'Polynomial and rational functions', explog: 'Exponential and logarithmic functions',
  trigpolar: 'Trigonometric and polar functions', vectors: 'Parameters, vectors and matrices',
  rigidmotion: 'Transformations and congruence', geoproof: 'Proofs and constructions', similarity: 'Similarity, right triangles and trigonometry',
  circlegeo: 'Circles', coordgeo: 'Coordinate geometry', solidgeo: 'Measurement, solids and modeling',
  biochem: 'Chemistry of life', cells: 'Cell structure and function', energetics: 'Cellular energetics',
  signaling: 'Cell communication and the cell cycle', heredity: 'Heredity', genes: 'Gene expression and regulation',
  evolution: 'Natural selection', ecology: 'Ecology',
  atoms: 'Atomic structure and properties', bonding: 'Compound structure and properties', substances: 'Properties of substances and mixtures',
  reactions: 'Chemical reactions', kinetics: 'Kinetics', thermochem: 'Thermochemistry', equilibrium: 'Equilibrium',
  acids: 'Acids and bases', electrochem: 'Thermodynamics and electrochemistry',
  onevar: 'Exploring one-variable data', twovar: 'Exploring two-variable data', collecting: 'Collecting data',
  probability: 'Probability and random variables', sampling: 'Sampling distributions', proportions: 'Inference for proportions',
  means: 'Inference for means', chisquare: 'Chi-square tests', slopes: 'Inference for slopes',
  contact: 'Contact and conquest', colonial: 'Colonial America', revolution: 'Revolution and the Constitution', republic: 'The early republic',
  civilwar: 'Civil War and Reconstruction', gilded: 'The Gilded Age', worldwars: 'Empire, war and depression', coldwar: 'Cold War and civil rights',
  present: 'Conservatism and a global age',
  tapestry: 'The global tapestry', networks: 'Networks of exchange', landempires: 'Land-based empires', transoceanic: 'Transoceanic interconnections',
  revolutions: 'Revolutions', imperialism: 'Consequences of industrialization', globalconflict: 'Global conflict',
  decolonization: 'Cold War and decolonization', globalization: 'Globalization',
  scarcity: 'Basic economic concepts', indicators: 'Economic indicators and the business cycle', adas: 'National income and price determination',
  money: 'The financial sector', stabilization: 'Long-run consequences of stabilization policies', trade: 'Open economy: international trade and finance',
  choice: 'Basic economic concepts', markets: 'Supply and demand', production: 'Production, cost and perfect competition',
  imperfect: 'Imperfect competition', factors: 'Factor markets', failure: 'Market failure and the role of government',
  foundations: 'Foundations of American democracy', branches: 'Interactions among branches of government', liberties: 'Civil liberties and civil rights',
  ideologies: 'American political ideologies and beliefs', participation: 'Political participation',
  objects: 'Using objects and methods', selection: 'Selection and iteration', classes: 'Class creation', collections: 'Data collections',
  creative: 'Creative development', data: 'Data', algorithms: 'Algorithms and programming', systems: 'Computer systems and networks',
  impact: 'Impact of computing',
  cyberintro: 'Introduction to security', spaces: 'Securing spaces', netsec: 'Securing networks', devicesec: 'Securing devices',
  appsec: 'Securing applications and data',
  ecosystems: 'The living world: ecosystems', biodiversity: 'The living world: biodiversity', populations: 'Populations',
  earthsystems: 'Earth systems and resources', landwater: 'Land and water use', energyres: 'Energy resources and consumption',
  airpollution: 'Atmospheric pollution', pollution: 'Aquatic and terrestrial pollution', globalchange: 'Global change',
  biopsych: 'Biological bases of behavior', cognition: 'Cognition', development: 'Development and learning',
  social: 'Social psychology and personality', health: 'Mental and physical health',
  notation: 'Music fundamentals I', intervals: 'Music fundamentals II', chords: 'Triads and seventh chords',
  voiceleading: 'Chord function, cadence and phrase', progressions: 'Chord progressions', embellishments: 'Embellishments and motives',
  tonicization: 'Secondary function', modes: 'Modes and form',
  elements3d: 'Elements of 3-D design', principles3d: 'Principles of 3-D design', materials3d: 'Materials and processes',
  inquiry3d: 'Inquiry and investigation', sustained3d: 'The Sustained Investigation', selected3d: 'Selected Works and presenting',
  msmatter: 'Atoms and molecules', msreactions: 'Chemical reactions', msforces: 'Forces and motion', msfields: 'Forces at a distance',
  msenergy: 'Energy', mswaves: 'Waves and information',
  forces35s: 'Forces and magnets', life35s: 'Life cycles and traits', weather35s: 'Weather and climate', energy35s: 'Energy',
  waves35s: 'Waves and information', senses35s: 'Body structures and senses', surface35s: 'Earth’s changing surface',
  matter35s: 'Matter and its changes', foodweb35s: 'Food webs and the cycle of matter', spheres35s: 'Earth’s spheres and water',
  sky35s: 'Sun, stars, gravity and shadows',
  mult35: 'Multiplication and division', place35: 'Place value and the four operations', frac35: 'Fractions',
  measure35: 'Measurement and data', shapes35: 'Geometry',
  maps35h: 'Maps and the five themes', regions35h: 'Regions of the United States', nations35h: 'Native nations of North America',
  colonies35h: 'Exploration and the thirteen colonies', revolution35h: 'The American Revolution', government35h: 'The Constitution and our government',
  economics35h: 'Economics', growth35h: 'A growing nation',
  words35e: 'Word study', stories35e: 'Reading stories', poetry35e: 'Poetry, drama and figurative language', info35e: 'Reading informational text',
  opinion35e: 'Opinion writing', writing35e: 'Informative and narrative writing', grammar35e: 'Grammar and conventions', research35e: 'Research and presenting',
  incomepf: 'Earning income', spendingpf: 'Spending', savingpf: 'Saving', investingpf: 'Investing', creditpf: 'Managing credit', riskpf: 'Managing risk',
  space: 'Vectors and space', spacecurves: 'Curves in space', partials: 'Partial derivatives', gradient: 'Gradients and optimization',
  multiple: 'Multiple integrals', fields: 'Vector fields and line integrals', flux: 'Flux, Stokes and divergence',
  mscells: 'Cells', msbody: 'Body Systems', lifeenergy: 'Matter and Energy in Organisms', msecosystems: 'Ecosystems',
  msheredity: 'Heredity and Reproduction', msevolution: 'Evolution',
  crystals: 'Atoms and crystals', imperfections: 'Imperfections and diffusion', mechprops: 'Mechanical properties',
  matfailure: 'Strengthening and failure', phasediagrams: 'Phase diagrams', ceramicspolymers: 'Ceramics, polymers and composites',
  relativity: 'Time and length', spacetime: 'Spacetime', relenergy: 'Relativistic energy', lightquanta: 'Light as particles',
  atommodels: 'The atom', nuclei: 'Nuclei', particles: 'Particles and the cosmos',
  prehistory: 'Global Prehistory', mediterranean: 'Ancient Mediterranean', earlyeurope: 'Early Europe and Colonial Americas',
  latereurope: 'Later Europe and Americas', indigenous: 'Indigenous Americas', africa: 'Africa', westasia: 'West and Central Asia',
  asia: 'South, East, and Southeast Asia', pacific: 'The Pacific', globalcontemporary: 'Global Contemporary',
  ecvariables: 'Circuit variables and elements', eckirchhoff: 'Kirchhoff’s laws', ecanalysis: 'Node and mesh analysis', ectheorems: 'Circuit theorems', ecopamps: 'Operational amplifiers', ecfirstorder: 'First-order circuits', ecsecondorder: 'Second-order circuits', ecphasors: 'Sinusoids and phasors', ecfilters: 'Frequency response',
  origins: 'Origins of the African Diaspora', enslavement: 'Freedom, Enslavement, and Resistance', practicefreedom: 'The Practice of Freedom', movements: 'Movements and Debates',
  medievallit: 'La época medieval', renaclit: 'El siglo XVI', barrocolit: 'El siglo XVII', romantlit: 'La literatura romántica, realista y naturalista',
  modernlit: 'La Generación del 98 y el Modernismo', vanglit: 'Teatro y poesía del siglo XX', boomlit: 'El Boom latinoamericano', contemplit: 'Escritores contemporáneos de Estados Unidos y España',
  familieses: 'Families and communities', culturees: 'Language and culture', artes: 'Art and creativity', sciencees: 'Science and technology', lifees: 'Contemporary life', globales: 'Global contexts',
  familiesfr: 'Families and communities', culturefr: 'Language and culture', artfr: 'Art and creativity', sciencefr: 'Science and technology', lifefr: 'Contemporary life', globalfr: 'Global contexts',
  familiesit: 'Families and communities', cultureit: 'Language and culture', artit: 'Art and creativity', scienceit: 'Science and technology', lifeit: 'Contemporary life', globalit: 'Global contexts',
  familiesde: 'Families and communities', culturede: 'Language and culture', artde: 'Art and creativity', sciencede: 'Science and technology', lifede: 'Contemporary life', globalde: 'Global contexts',
  familiesja: 'Families and communities', cultureja: 'Language and culture', artja: 'Art and creativity', scienceja: 'Science and technology', lifeja: 'Contemporary life', globalja: 'Global contexts',
  familieszh: 'Families and communities', culturezh: 'Language and culture', artzh: 'Art and creativity', sciencezh: 'Science and technology', lifezh: 'Contemporary life', globalzh: 'Global contexts',
  aminoacids: 'Amino acids and proteins', binding: 'Protein function: binding oxygen', enzymekinetics: 'Enzymes', glycolysis: 'Glycolysis and gluconeogenesis',
  citriccycle: 'The citric acid cycle', oxphos: 'Oxidative phosphorylation',
  humansmsw: 'Early humans and the farming revolution', mesomsw: 'Mesopotamia', egyptmsw: 'Ancient Egypt and Kush', israelmsw: 'Ancient Israel and Judaism', indiamsw: 'Ancient India', chinamsw: 'Ancient China',
  greecemsw: 'Ancient Greece', romemsw: 'Ancient Rome', empiresmsw: 'Islam, Africa and the Americas', chinamedmsw: 'Medieval China and the Mongols', medievalmsw: 'Medieval Europe and Japan', renaissmsw: 'Renaissance, Reformation and exploration', enlightenmsw: 'The Scientific Revolution and the Enlightenment',
  coloniesmsu: 'The thirteen colonies', roadmsu: 'The road to revolution', revolutionmsu: 'The American Revolution', constitutionmsu: 'The Constitution', rightsmsu: 'The Bill of Rights and citizenship', republicmsu: 'The early republic', westmsu: 'Westward expansion and reform', sectionmsu: 'Sectionalism and slavery', civilwarmsu: 'The Civil War', reconmsu: 'Reconstruction',
  msskies: 'Sun, Earth and Moon', mssolar: 'Gravity and the solar system', msrocks: 'Rocks, fossils and geologic time', msplates: 'Plate tectonics and Earth’s surface',
  msweather: 'Water, weather and climate', mshumans: 'Earth and human activity',
  plot68e: 'Plot, conflict and character', theme68e: 'Theme and point of view', poetry68e: 'Poetry and figurative language',
  info68e: 'Reading informational text', evalarg68e: 'Evaluating arguments', writearg68e: 'Writing arguments',
  writing68e: 'Informative and narrative writing', grammar68e: 'Grammar and sentences', vocab68e: 'Vocabulary',
  asymptotics: 'Analyzing algorithms', linkedlists: 'Lists, stacks and queues', hashtables: 'Hash tables', searchtrees: 'Trees and heaps',
  sortalgos: 'Sorting', graphalgos: 'Graph algorithms', algodesign: 'Algorithm design',
  panumber: 'Rational numbers, powers and roots', paratio: 'Ratios, rates and percent', paexpr: 'Expressions, equations and inequalities',
  paline: 'Linear relationships and functions', pashape: 'Geometry', padata: 'Statistics and probability',
  countingprob: 'Sample spaces and counting', conditionalprob: 'Conditional probability', discreteprob: 'Discrete random variables',
  continuousprob: 'Continuous random variables', jointprob: 'Joint distributions', limitsprob: 'Inequalities and limit theorems',
  stellar: 'The Sun and the stars', cosmos: 'The Big Bang', gravorbits: 'Orbits and gravity', deeptime: 'Earth’s history',
  platemotion: 'Earth’s interior and plate tectonics', earthcycles: 'Water, rock and feedbacks', climatesystem: 'Climate and the carbon cycle', earthhumans: 'Earth and human activity',
  defirst: 'First-order equations', denonlinear: 'Nonlinear systems', desystems: 'Linear systems', delaplace: 'The Laplace transform', deforced: 'Forced oscillations', desecond: 'Second-order linear equations', demodels: 'Autonomous equations and models',
  fluidprops: 'Fluid properties', fluidstatics: 'Pressure and fluid statics', fluidforces: 'Forces on surfaces and buoyancy',
  fluidflow: 'Flow fields and Bernoulli', fluidcv: 'Control volumes', fluidpipes: 'Dimensional analysis and pipe flow',
  particlemotion: 'Kinematics of a Particle', particleforces: 'Force and Acceleration', workenergy: 'Work and Energy', impulse: 'Impulse and Momentum',
  rigidkinematics: 'Planar Kinematics of Rigid Bodies', rigidforces: 'Planar Kinetics of Rigid Bodies',
  elements2d: 'Elements of 2-D design', principles2d: 'Principles of 2-D design', color2d: 'Color', composition2d: 'Composition and space', typeimage2d: 'Type and image', inquiry2d: 'The sustained investigation', presenting2d: 'Selected works and presenting',
  marksdraw: 'Mark-making', linedraw: 'Line', surfacedraw: 'Surface', spacedraw: 'Space', lightdraw: 'Light and shade',
  tdsystems: 'Systems and properties', tdpure: 'Pure substances', tdfirstlaw: 'Energy and the first law', tdcontrol: 'Control volumes', tdsecondlaw: 'The second law', tdentropy: 'Entropy', tdcycles: 'Power and refrigeration cycles',
  compositiondraw: 'Composition', inquirydraw: 'Sustained investigation', selecteddraw: 'Selected works',
  character: 'Character', setting: 'Setting', structure: 'Plot and structure', narration: 'Narration', figurative: 'Figurative language', litargument: 'Literary argument',
  latprose: 'Reading Latin prose', vesuvius: 'Pliny: the eruption of Vesuvius', plinyletters: 'Pliny: ghosts, Trajan and Calpurnia', aeneidtroy: 'The Aeneid: Books 1 and 2', aeneidfate: 'The Aeneid: Books 4 to 12', latproject: 'Latin poetry and the course project',
  renaissance: 'Renaissance and exploration', reformation: 'Age of Reformation', absolutism: 'Absolutism and constitutionalism',
  enlightenment: 'Scientific, philosophical and political developments', crisis: 'Conflict, crisis and reaction in the late 18th century',
  industrialization: 'Industrialization and its effects', perspectives: '19th-century perspectives and political developments',
  conflicts: '20th-century global conflicts', contemporary: 'Cold War and contemporary Europe',
  rhetsit: 'Rhetorical situation', claims: 'Claims and evidence', reasoning: 'Reasoning and organization', style: 'Style',
  synthesis: 'The synthesis essay', rhetanalysis: 'The rhetorical analysis essay', argument: 'The argument essay',
  spatial: 'Thinking geographically', migration: 'Population and migration', culture: 'Cultural patterns', political: 'Political patterns',
  agriculture: 'Agriculture and rural land use', urban: 'Cities and urban land use', industry: 'Industry and development',
  regimes: 'Political systems, regimes, and governments', institutions: 'Political institutions', politicalculture: 'Political culture and participation',
  electoral: 'Party and electoral systems and citizen organizations', econchange: 'Political and economic changes and development',
  ventures: 'Businesses, competition, and new ideas', marketing: 'Marketing', borrowing: 'Personal saving and borrowing',
  accounting: 'Business finance and accounting', strategy: 'Management and strategy', budgeting: 'Personal goals, budgeting, and investing',
  oskernel: 'What an operating system does', osprocess: 'Processes', osschedule: 'CPU scheduling', osmemory: 'Virtual memory', osthreads: 'Concurrency', osfiles: 'File systems',
  logic: 'Logic', proofs: 'Proofs and induction', relations: 'Sets, functions and relations', combinatorics: 'Counting', numbertheory: 'Number theory', graphtheory: 'Graphs and trees',
  g6ratios: 'Ratios and rates', g6numbers: 'The number system', g6expressions: 'Expressions and equations', g6geometry: 'Area, surface area and volume', g6stats: 'Statistics',
  aeroflow: 'Air in flight', airfoils: 'Airfoils and lift', aerodrag: 'Drag and the boundary layer', finitewings: 'Finite wings',
  shockwaves: 'Faster than sound', flightperf: 'Airplane performance',
  forcevectors: 'Force vectors', particleeq: 'Equilibrium of a particle', moments: 'Moments and equivalent systems', rigideq: 'Equilibrium of a rigid body',
  trusses: 'Trusses, frames and machines', shearmoment: 'Internal forces and beams', dryfriction: 'Friction', centroids: 'Centroids and moments of inertia',
  lightrays: 'Light and rays', mirrors: 'Mirrors and reflection', lenses: 'Refraction and lenses', instruments: 'Optical instruments',
  interference: 'Interference', diffraction: 'Diffraction', polarization: 'Polarization',
  bits: 'Bits and numbers', gates: 'Combinational logic', sequential: 'Sequential logic', isa: 'The instruction set', datapath: 'The single-cycle processor', pipelining: 'Pipelining', caches: 'The memory hierarchy',
  bodyplan: 'The body’s plan', skinbone: 'Skin, bones and joints', muscles: 'Muscles and movement', nervous: 'The nervous system and senses',
  endocrine: 'Hormones and reproduction', cardio: 'Blood, heart and vessels', breathing: 'Breathing and gas exchange', digestion: 'Digestion and metabolism',
  urinary: 'Kidneys and fluid balance',
  orgstructure: 'Structure and bonding', orgacids: 'Acids and bases', alkanes: 'Alkanes and cycloalkanes', stereo: 'Stereochemistry',
  substitution: 'Substitution and elimination', additions: 'Alkenes and alkynes', spectroscopy: 'Spectroscopy', aromatic: 'Conjugated and aromatic compounds',
  carbonyls: 'Aldehydes and ketones', acyl: 'Carboxylic acids and derivatives', enolates: 'Enols and enolates',
  device: 'Managing my connections', soho: 'Managing my shared connections', lan: 'Managing many connections', global: 'Managing our global connections',
  openchannel: 'Open channels', waterwaves: 'Water waves', shiphydro: 'Bodies in water', hydromachines: 'Pumps, turbines and surges',
  pyvalues: 'Values, names and types', pyflow: 'Decisions and loops', pyfuncs: 'Functions', pylists: 'Lists, tuples and strings',
  pydicts: 'Dictionaries, sets and files', pyclasses: 'Classes and exceptions', pyalgos: 'Searching, sorting and efficiency',
  countk2: 'Counting', addk2: 'Addition and subtraction', placek2: 'Place value', lengthk2: 'Measuring length', timek2: 'Time and money',
  datak2: 'Data and graphs', shapesk2: 'Shapes and equal shares',
  schoolk2h: 'Me and my school', familyk2h: 'Families then and now', mapsk2h: 'Maps and globes', communityk2h: 'My community',
  goodsk2h: 'Needs, wants, goods and services', citizenk2h: 'Being a good citizen',
  pushk2s: 'Pushes and pulls', sunk2s: 'Sunlight, warmth and weather', needsk2s: 'What living things need', lightk2s: 'Light and sound',
  partsk2s: 'Plant and animal parts', skyk2s: 'Patterns in the sky', matterk2s: 'Materials and their properties',
  habitatk2s: 'Habitats, seeds and pollinators', landk2s: 'Land and water',
  hashing: 'Hash functions', keys: 'Keys and signatures', ledger: 'Transactions and blocks', mining: 'Proof of work', stake: 'Proof of stake and BFT', contracts: 'Smart contracts',
  linsystems: 'Linear equations', linmatrices: 'Matrices and transformations', lindet: 'Determinants', linspaces: 'Vector spaces',
  lineigen: 'Eigenvalues and eigenvectors', linortho: 'Orthogonality and least squares',
  qorigins: 'The quantum idea', wavefn: 'The wave function', qwells: 'Bound states', qbarriers: 'Scattering and tunneling', qformalism: 'The formalism',
  qhydrogen: 'The hydrogen atom', qspin: 'Spin and entanglement',
  cytoscope: 'Looking at cells', cytomembrane: 'Membranes and potentials', cytosorting: 'Protein sorting', cytotraffic: 'Vesicle traffic', cytoskeleton: 'The cytoskeleton', cytocycle: 'Cell cycle, death and cancer',
  mendelian: 'Mendelian inheritance', genemapping: 'Linkage and mapping', dnareplication: 'DNA and its replication', geneexpression: 'From gene to protein', generegulation: 'Gene regulation', mutationrepair: 'Mutation and repair', popgenetics: 'Population and quantitative genetics', genomics: 'Genomes and biotechnology',
  a1equations: 'Equations and inequalities', a1linear: 'Linear functions', a1systems: 'Systems of equations and inequalities',
  a1exponents: 'Exponents and exponential functions', a1polynomials: 'Polynomials and factoring', a1quadratics: 'Quadratic functions and equations',
  design68a: 'Elements and principles of design', color68a: 'Color theory', space68a: 'Drawing space', critique68a: 'Art across cultures and time',
  reading68a: 'Reading music', scales68a: 'Scales, intervals and chords', texture68a: 'Melody, harmony and texture', form68a: 'Musical styles and form',
  a2complex: 'Quadratics and complex numbers', a2polynomials: 'Polynomial functions', a2rational: 'Rational and radical functions',
  a2logs: 'Exponential and logarithmic functions', a2trig: 'Trigonometric functions', a2sequences: 'Sequences and series',
  linek5a: 'Line and shape', colork5a: 'Color', formk5a: 'Form, space and texture', lookk5a: 'Pattern, balance and looking at art',
  beatk5a: 'Beat and rhythm', pitchk5a: 'Pitch and melody', instrk5a: 'Instruments and their sounds', songk5a: 'Musical form',
  soundsk2e: 'Letters and sounds', phonicsk2e: 'Phonics', fluencyk2e: 'Sight words and fluency', storiesk2e: 'Reading stories',
  infok2e: 'Reading to learn', writingk2e: 'Writing', grammark2e: 'Grammar and words',
  // the IB courses' chapters (Nov 28): each IB PR adds its own after its own marker, so the PRs don't touch the same lines
  // IB math and core (math-aa, math-ai, theory-of-knowledge, extended-essay, cas)
  ibnumber: 'Number, sequences and finance', ibfunctions: 'Functions', ibtrig: 'Triangles and three dimensions', ibcomplex: 'Complex numbers',
  ibmodels: 'Modelling with functions', ibvoronoi: 'Voronoi diagrams',
  tokknower: 'Knowledge and the knower', tokthemes: 'The optional themes', tokmethods: 'Mathematics and the sciences', tokhumanities: 'History and the arts',
  tokexhibition: 'The TOK exhibition', tokessay: 'The TOK essay', eequestion: 'Choosing a question', eeresearch: 'Research and sources',
  eewriting: 'Writing and reflecting', casstrands: 'Creativity, activity, service', casproject: 'The CAS project and reflection',

  // IB sciences
  greenhouse: 'Greenhouse effect', chemmaterials: 'From models to materials', fuels: 'Energy from fuels', transitionmetals: 'Transition elements',
  cellorigins: 'Origins of cells and viruses', plantbio: 'Plant transport and water potential', immunity: 'Defense against disease', reproduction: 'Reproduction',
  esssystems: 'Systems and sustainability', esslenses: 'Law, economics and ethics', databases: 'Databases', mlbasics: 'Machine learning', nosql: 'Beyond relational databases', mlmodels: 'Machine learning models',
  sehsnutrition: 'Nutrition and energy systems', sehstraining: 'Training', sehsfatigue: 'Fatigue and recovery', sehsmovement: 'Movement and levers', sehsforces: 'Forces in sport',
  sehsinjury: 'Injury', sehsmotor: 'Motor learning', sehspsych: 'Sports psychology',
  dtusers: 'Designing for people', dtprototype: 'Design process and prototyping', dtmaterials: 'Materials', dtsustain: 'Sustainable design',
  dtstructures: 'Structures', dtmechanisms: 'Mechanisms', dtelectronics: 'Electronic systems', dtmanufacture: 'Manufacture and production',

  // IB languages and English
  abidentes: 'Identities', abexperes: 'Experiences', abingenes: 'Human ingenuity', absocietyes: 'Social organization', abplanetes: 'Sharing the planet',
  ibbes: 'IB Spanish B: texts, tasks and the oral', ibblites: 'Literature in Language B HL',
  abidentfr: 'Identities', abexperfr: 'Experiences', abingenfr: 'Human ingenuity', absocietyfr: 'Social organization', abplanetfr: 'Sharing the planet',
  ibbfr: 'IB French B: texts, tasks and the oral', ibblitfr: 'Literature in Language B HL',
  abidentde: 'Identities', abexperde: 'Experiences', abingende: 'Human ingenuity', absocietyde: 'Social organization', abplanetde: 'Sharing the planet',
  ibbde: 'IB German B: texts, tasks and the oral', ibblitde: 'Literature in Language B HL',
  abidentit: 'Identities', abexperit: 'Experiences', abingenit: 'Human ingenuity', absocietyit: 'Social organization', abplanetit: 'Sharing the planet',
  ibbit: 'IB Italian B: texts, tasks and the oral', ibblitit: 'Literature in Language B HL',
  abidentzh: 'Identities', abexperzh: 'Experiences', abingenzh: 'Human ingenuity', absocietyzh: 'Social organization', abplanetzh: 'Sharing the planet',
  ibbzh: 'IB Mandarin B: texts, tasks and the oral', ibblitzh: 'Literature in Language B HL',
  abidentja: 'Identities', abexperja: 'Experiences', abingenja: 'Human ingenuity', absocietyja: 'Social organization', abplanetja: 'Sharing the planet',
  ibbja: 'IB Japanese B: texts, tasks and the oral', ibblitja: 'Literature in Language B HL',
  ibllreaders: 'Readers, writers and texts', ibllcontext: 'Time and space', ibllintertext: 'Intertextuality: connecting texts', ibllassess: 'The assessment',
  iblitreaders: 'Readers, writers and texts', iblittime: 'Time and space', iblitintertext: 'Intertextuality: connecting texts', iblitassess: 'The assessment',
  iblatunseen: 'Unseen translation', iblatcore: 'Reading a core text', iblatcontext: 'Time, space and culture', iblatcomp: 'Composition and the research dossier',
  grkalpha: 'The alphabet and reading', grknouns: 'Nouns, the article and adjectives', grkverbs: 'The verb', grksyntax: 'Sentences: particles, infinitives and clauses', grkprose: 'Reading Attic prose', grkhomer: 'Homer and verse',
  lpreaders: 'Readers, writers and texts', lptime: 'Time and space', lptransform: 'Intertextuality and transformation', lpassess: 'The assessment',

  // IB social studies
  beinghuman: 'Being human',
  anthpractice: 'Engaging with anthropology',
  anthfield: 'Doing anthropology',
  anthbody: 'Classifying, healing and the body',
  anthbelonging: 'Belonging, communication and movement',
  anthconflict: 'Conflict, development and exchange',
  philethics: 'Ethics',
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
  dsinquiry: 'Inquiry, concepts and contexts',
  dsdata: 'Data and algorithms',
  dsnetworks: 'Computers, networks and the internet',
  dsmedia: 'Media',
  dsai: 'Artificial intelligence, robots and autonomous technologies',
  dschallenges: 'Challenges and interventions',
  gppower: 'Understanding power and global politics',
  gprights: 'Rights and justice',
  gpdevelop: 'Development and sustainability',
  gppeace: 'Peace and conflict',
  gpchallenges: 'Global political challenges',
  psymethods: 'Research methodology',
  behavioral: 'Behavioral economics and the role of government',
  poverty: 'Inequality and poverty',
  tradepolicy: 'Trade, protection and integration',
  devecon: 'The economics of development',
  psyextend: 'Culture, motivation and technology',
  hrm: 'Human resource management',
  bmfinance: 'Finance: funding, ratios and investment',
  histmethod: 'Thinking historically: concepts and sources',
  operations: 'Operations management',
  displacement: 'Conflict and displacement',
  transitions: 'Political and economic transitions',
  climatehistory: 'Climate and innovation',
  authoritarian: 'Authoritarian rule',
  climate: 'Global climate: vulnerability and resilience',
  popmovements: 'Popular movements, protest and change',
  asiaoceania: 'Asia and Oceania',
  africame: 'Africa and the Middle East',
  resources: 'Global resource consumption and security',
  freshwater: 'Freshwater',
  oceans: 'Oceans and coastal margins',
  extreme: 'Extreme environments',
  hazards: 'Geophysical hazards',
  leisure: 'Leisure, tourism and sport',
  foodhealth: 'Food and health',
  globalpower: 'Global interactions: power, development and diversity',
  globalrisks: 'Global risks and resilience',

  // IB arts
  ibmsocio: 'Music for sociocultural and political expression', ibmlisten: 'Music for listening and performance', ibmdrama: 'Music for dramatic impact, movement and entertainment',
  ibmtech: 'Music technology in the digital age', ibmprocess: 'Exploring, experimenting and presenting', ibmmaker: 'The contemporary music-maker',
  ibvainquiry: 'Art-making as inquiry', ibvaforms: 'Art-making forms', ibvaportfolio: 'The art-making inquiries portfolio', ibvaconnect: 'The connections study',
  ibvaproject: 'The artist project', ibvaresolved: 'Resolved artworks',
  theatremaking: 'The language of the stage', stagingplays: 'Staging play texts', worldtheatre: 'World theatre traditions', devising: 'Creating original theatre', theatretheory: 'Performing theatre theory',
  filmimage: 'Reading film: the image', filmsound: 'Reading film: editing and sound', filmcontext: 'Contextualizing film', filmroles: 'Film production roles', filmcollab: 'Collaboratively producing film',
  dancebody: 'The dancing body', choreography: 'Composition', danceanalysis: 'Analyzing dance', worlddance: 'World dance studies', danceinvest: 'The dance investigation',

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

// a friend's invite (/pricing/?ref=CODE) waits here until a sign-in, which claims it once (status() below)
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
export const safeNext = (s, dflt = '/practice/') => (s && s.startsWith('/') && !s.startsWith('//') ? s : dflt);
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
  return `/welcome/?next=${encodeURIComponent(dest)}`;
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
      scope: 'openid email profile', nonce: await sha256(nonce), state, prompt: 'select_account' }));
    return null;
  }
  const { error } = await sb.auth.signInWithOAuth({ provider: 'google',
    options: { redirectTo: `${location.origin}/login/?next=${encodeURIComponent(next)}` } });
  return error;
}
// an app's own browser (Instagram, TikTok, Facebook, Snapchat, LinkedIn…): Google often refuses to sign in there, and an
// emailed link opens in another browser, so only the email's code signs this tab in
export const IN_APP = /Instagram|FBAN|FBAV|FB_IAB|musical_ly|BytedanceWebview|TikTok|Snapchat|LinkedInApp|Pinterest|Line\/|; wv\)/.test(navigator.userAgent);
export const loginUrl = next => `/login/?next=${encodeURIComponent(next ?? location.pathname + location.search)}`;

export const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
