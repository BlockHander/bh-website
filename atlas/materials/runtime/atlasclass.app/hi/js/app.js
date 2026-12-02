// Shared by the Premium pages: the Supabase client, the caller's status, function calls, and the top bar.
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js';
import { FREE_CHAPTERS } from './free.js';

// Object.groupBy is Chrome 117 / Safari 17.4: the practice and exam pages group with it, so older browsers get this copy
Object.groupBy ??= (items, key) => { const out = Object.create(null); let i = 0; for (const x of items) (out[key(x, i++)] ??= []).push(x); return out; };
export const sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export const CHAPTERS = { kinematics: "शुद्धगतिकी", newton: "न्यूटन के गति नियम", circular: "वृत्तीय गति", energy: "कार्य और ऊर्जा",
  momentum: "संवेग", oscillations: "दोलन", rotation: "घूर्णन", fluids: "तरल", electrostatics: "स्थिरवैद्युतिकी",
  gauss: "गauss का नियम", potential: "विद्युत विभव", capacitors: "संधारित्र", circuits: "परिपथ",
  magnetism: "चुंबकीय क्षेत्र", induction: "प्रेरण",
  thermo: "ऊष्मागतिकी", optics: "ज्यामितीय प्रकाशिकी", waves: "तरंगें, ध्वनि और भौतिक प्रकाशिकी", modern: "आधुनिक भौतिकी",
  limits: "सीमा और सांतत्य", derivatives: "अवकलज", composite: "संयुक्त, अस्पष्ट और प्रतिलोम फलन",
  rates: "संदर्भ में अवकलज", extrema: "फलनों का विश्लेषण", integrals: "समाकलन और संचयन",
  diffeq: "अवकल समीकरण", applications: "समाकलन के अनुप्रयोग", parametric: "प्राचलिक, ध्रुवीय और सदिश फलन",
  series: "अनंत श्रेणी",
  polyrational: "बहुपद और परिमेय फलन", explog: "चरघातांकी और लघुगणकीय फलन",
  trigpolar: "त्रिकोणमितीय और ध्रुवीय फलन", vectors: "प्राचल, सदिश और आव्यूह",
  rigidmotion: "रूपांतरण और सर्वांगसमता", geoproof: "उपपत्तियाँ और रचनाएँ", similarity: "समरूपता, समकोण त्रिभुज और त्रिकोणमिति",
  circlegeo: "वृत्त", coordgeo: "निर्देशांक ज्यामिति", solidgeo: "मापन, ठोस और मॉडलिंग",
  biochem: "जीवन का रसायन", cells: "कोशिका की संरचना और कार्य", energetics: "कोशिकीय ऊर्जिकी",
  signaling: "कोशिका संचार और कोशिका चक्र", heredity: "आनुवंशिकता", genes: "जीन अभिव्यक्ति और विनियमन",
  evolution: "प्राकृतिक चयन", ecology: "पारिस्थितिकी",
  atoms: "परमाणु संरचना और गुण", bonding: "यौगिकों की संरचना और गुण", substances: "पदार्थों और मिश्रणों के गुण",
  reactions: "रासायनिक अभिक्रियाएँ", kinetics: "बलगतिकी", thermochem: "ऊष्मा रसायन", equilibrium: "साम्यावस्था",
  acids: "अम्ल और क्षार", electrochem: "ऊष्मागतिकी और वैद्युतरसायन",
  onevar: "एक-चर आँकड़ों की पड़ताल", twovar: "द्वि-चर आँकड़ों की पड़ताल", collecting: "आँकड़े एकत्र करना",
  probability: "प्रायिकता और यादृच्छिक चर", sampling: "प्रतिचयन बंटन", proportions: "अनुपातों के लिए अनुमिति",
  means: "माध्यों के लिए अनुमिति", chisquare: "काई-वर्ग परीक्षण", slopes: "ढलानों के लिए अनुमिति",
  contact: "संपर्क और विजय", colonial: "औपनिवेशिक अमेरिका", revolution: "क्रांति और संविधान", republic: "आरंभिक गणराज्य",
  civilwar: "गृहयुद्ध और पुनर्निर्माण", gilded: "गिल्डेड एज", worldwars: "साम्राज्य, युद्ध और मंदी", coldwar: "शीत युद्ध और नागरिक अधिकार",
  present: "रूढ़िवाद और वैश्विक युग",
  tapestry: "वैश्विक ताना-बाना", networks: "विनिमय के जाल", landempires: "भूमि-आधारित साम्राज्य", transoceanic: "महासागर-पार संपर्क",
  revolutions: "क्रांतियाँ", imperialism: "औद्योगीकरण के परिणाम", globalconflict: "वैश्विक संघर्ष",
  decolonization: "शीत युद्ध और उपनिवेशवाद का अंत", globalization: "वैश्वीकरण",
  scarcity: "बुनियादी आर्थिक अवधारणाएँ", indicators: "आर्थिक संकेतक और व्यापार चक्र", adas: "राष्ट्रीय आय और कीमत निर्धारण",
  money: "वित्तीय क्षेत्र", stabilization: "स्थिरीकरण नीतियों के दीर्घकालिक परिणाम", trade: "खुली अर्थव्यवस्था: अंतर्राष्ट्रीय व्यापार और वित्त",
  choice: "बुनियादी आर्थिक अवधारणाएँ", markets: "माँग और आपूर्ति", production: "उत्पादन, लागत और पूर्ण प्रतिस्पर्धा",
  imperfect: "अपूर्ण प्रतिस्पर्धा", factors: "साधन बाज़ार", failure: "बाज़ार की विफलता और सरकार की भूमिका",
  foundations: "अमेरिकी लोकतंत्र की बुनियाद", branches: "सरकार की शाखाओं के बीच अंतःक्रियाएँ", liberties: "नागरिक स्वतंत्रताएँ और नागरिक अधिकार",
  ideologies: "अमेरिकी राजनीतिक विचारधाराएँ और मान्यताएँ", participation: "राजनीतिक भागीदारी",
  objects: "ऑब्जेक्ट और मेथड का उपयोग", selection: "चयन और पुनरावृत्ति", classes: "क्लास निर्माण", collections: "डेटा कलेक्शन",
  creative: "रचनात्मक विकास", data: "डेटा", algorithms: "एल्गोरिदम और प्रोग्रामिंग", systems: "कंप्यूटर सिस्टम और नेटवर्क",
  impact: "कंप्यूटिंग का प्रभाव",
  cyberintro: "सुरक्षा का परिचय", spaces: "स्थानों की सुरक्षा", netsec: "नेटवर्क की सुरक्षा", devicesec: "डिवाइसों की सुरक्षा",
  appsec: "एप्लिकेशन और डेटा की सुरक्षा",
  ecosystems: "जीवित संसार: पारितंत्र", biodiversity: "जीवित संसार: जैव विविधता", populations: "जनसंख्याएँ",
  earthsystems: "पृथ्वी तंत्र और संसाधन", landwater: "भूमि और जल का उपयोग", energyres: "ऊर्जा संसाधन और खपत",
  airpollution: "वायुमंडलीय प्रदूषण", pollution: "जलीय और स्थलीय प्रदूषण", globalchange: "वैश्विक परिवर्तन",
  biopsych: "व्यवहार के जैविक आधार", cognition: "संज्ञान", development: "विकास और अधिगम",
  social: "सामाजिक मनोविज्ञान और व्यक्तित्व", health: "मानसिक और शारीरिक स्वास्थ्य",
  notation: "संगीत के मूल तत्त्व I", intervals: "संगीत के मूल तत्त्व II", chords: "ट्रायड और सेवेंथ कॉर्ड",
  voiceleading: "कॉर्ड का कार्य, कैडेंस और वाक्यांश", progressions: "स्वर-समूह क्रम", embellishments: "अलंकरण और संगीत-अभिप्राय",
  tonicization: "गौण प्रकार्य", modes: "मोड और रूप",
  elements3d: "3-D डिज़ाइन के तत्त्व", principles3d: "3-D डिज़ाइन के सिद्धांत", materials3d: "सामग्री और प्रक्रियाएँ",
  inquiry3d: "जिज्ञासा और अन्वेषण", sustained3d: "The Sustained Investigation", selected3d: "Selected Works और प्रस्तुति",
  msmatter: "परमाणु और अणु", msreactions: "रासायनिक अभिक्रियाएँ", msforces: "बल और गति", msfields: "दूरी पर लगने वाले बल",
  msenergy: "ऊर्जा", mswaves: "तरंगें और सूचना",
  forces35s: "बल और चुंबक", life35s: "जीवन चक्र और लक्षण", weather35s: "मौसम और जलवायु", energy35s: "ऊर्जा",
  waves35s: "तरंगें और सूचना", senses35s: "शरीर की संरचनाएँ और इंद्रियाँ", surface35s: "पृथ्वी की बदलती सतह",
  matter35s: "पदार्थ और उसके परिवर्तन", foodweb35s: "खाद्य जाल और पदार्थ का चक्र", spheres35s: "पृथ्वी के मंडल और जल",
  sky35s: "सूर्य, तारे, गुरुत्व और छायाएँ",
  mult35: "गुणा और भाग", place35: "स्थानीय मान और चार मूल संक्रियाएँ", frac35: "भिन्न",
  measure35: "मापन और आँकड़े", shapes35: "ज्यामिति",
  maps35h: "मानचित्र और पाँच विषय", regions35h: "संयुक्त राज्य अमेरिका के क्षेत्र", nations35h: "उत्तरी अमेरिका के मूल राष्ट्र",
  colonies35h: "अन्वेषण और तेरह उपनिवेश", revolution35h: "अमेरिकी क्रांति", government35h: "संविधान और हमारी सरकार",
  economics35h: "अर्थशास्त्र", growth35h: "बढ़ता हुआ राष्ट्र",
  words35e: "शब्द अध्ययन", stories35e: "कहानियाँ पढ़ना", poetry35e: "कविता, नाटक और अलंकारिक भाषा", info35e: "सूचनात्मक पाठ पढ़ना",
  opinion35e: "राय लिखना", writing35e: "सूचनात्मक और कथात्मक लेखन", grammar35e: "व्याकरण और नियम", research35e: "शोध और प्रस्तुति",
  incomepf: "आय अर्जित करना", spendingpf: "खर्च", savingpf: "बचत", investingpf: "निवेश", creditpf: "ऋण (क्रेडिट) का प्रबंधन", riskpf: "जोखिम का प्रबंधन",
  space: "सदिश और समष्टि", spacecurves: "समष्टि में वक्र", partials: "आंशिक अवकलज", gradient: "प्रवणता और इष्टतमीकरण",
  multiple: "बहु-समाकल", fields: "सदिश क्षेत्र और रेखा समाकल", flux: "फ्लक्स, स्टोक्स और अपसरण",
  mscells: "कोशिकाएँ", msbody: "शरीर तंत्र", lifeenergy: "जीवों में पदार्थ और ऊर्जा", msecosystems: "पारितंत्र",
  msheredity: "आनुवंशिकता और जनन", msevolution: "विकास",
  crystals: "परमाणु और क्रिस्टल", imperfections: "अपूर्णताएँ और विसरण", mechprops: "यांत्रिक गुण",
  matfailure: "सुदृढ़ीकरण और विफलता", phasediagrams: "प्रावस्था आरेख", ceramicspolymers: "सिरेमिक, बहुलक और संमिश्र",
  relativity: "समय और लंबाई", spacetime: "दिक्काल", relenergy: "आपेक्षिकीय ऊर्जा", lightquanta: "प्रकाश कणों के रूप में",
  atommodels: "परमाणु", nuclei: "नाभिक", particles: "कण और ब्रह्मांड",
  prehistory: "वैश्विक प्रागैतिहास", mediterranean: "प्राचीन भूमध्यसागरीय क्षेत्र", earlyeurope: "आरंभिक यूरोप और औपनिवेशिक अमेरिका",
  latereurope: "परवर्ती यूरोप और अमेरिका", indigenous: "मूल अमेरिका", africa: "अफ़्रीका", westasia: "पश्चिम और मध्य एशिया",
  asia: "दक्षिण, पूर्व और दक्षिण-पूर्व एशिया", pacific: "प्रशांत क्षेत्र", globalcontemporary: "वैश्विक समकालीन",
  ecvariables: "परिपथ चर और अवयव", eckirchhoff: "किरखोफ़ के नियम", ecanalysis: "नोड और मेश विश्लेषण", ectheorems: "परिपथ प्रमेय", ecopamps: "संकारी प्रवर्धक", ecfirstorder: "प्रथम-कोटि परिपथ", ecsecondorder: "द्वितीय-कोटि परिपथ", ecphasors: "ज्यावक्रीय तरंगें और फेज़र", ecfilters: "आवृत्ति अनुक्रिया",
  origins: "अफ़्रीकी प्रवासी समुदाय की उत्पत्ति", enslavement: "स्वतंत्रता, दासता और प्रतिरोध", practicefreedom: "स्वतंत्रता का अभ्यास", movements: "आंदोलन और बहसें",
  medievallit: "La época medieval", renaclit: "El siglo XVI", barrocolit: "El siglo XVII", romantlit: "La literatura romántica, realista y naturalista",
  modernlit: "La Generación del 98 y el Modernismo", vanglit: "Teatro y poesía del siglo XX", boomlit: "El Boom latinoamericano", contemplit: "Escritores contemporáneos de Estados Unidos y España",
  familieses: "परिवार और समुदाय", culturees: "भाषा और संस्कृति", artes: "कला और रचनात्मकता", sciencees: "विज्ञान और प्रौद्योगिकी", lifees: "समकालीन जीवन", globales: "वैश्विक संदर्भ",
  familiesfr: "परिवार और समुदाय", culturefr: "भाषा और संस्कृति", artfr: "कला और रचनात्मकता", sciencefr: "विज्ञान और प्रौद्योगिकी", lifefr: "समकालीन जीवन", globalfr: "वैश्विक संदर्भ",
  familiesit: "परिवार और समुदाय", cultureit: "भाषा और संस्कृति", artit: "कला और रचनात्मकता", scienceit: "विज्ञान और प्रौद्योगिकी", lifeit: "समकालीन जीवन", globalit: "वैश्विक संदर्भ",
  familiesde: "परिवार और समुदाय", culturede: "भाषा और संस्कृति", artde: "कला और रचनात्मकता", sciencede: "विज्ञान और प्रौद्योगिकी", lifede: "समकालीन जीवन", globalde: "वैश्विक संदर्भ",
  familiesja: "परिवार और समुदाय", cultureja: "भाषा और संस्कृति", artja: "कला और रचनात्मकता", scienceja: "विज्ञान और प्रौद्योगिकी", lifeja: "समकालीन जीवन", globalja: "वैश्विक संदर्भ",
  familieszh: "परिवार और समुदाय", culturezh: "भाषा और संस्कृति", artzh: "कला और रचनात्मकता", sciencezh: "विज्ञान और प्रौद्योगिकी", lifezh: "समकालीन जीवन", globalzh: "वैश्विक संदर्भ",
  aminoacids: "अमीनो अम्ल और प्रोटीन", binding: "प्रोटीन का कार्य: ऑक्सीजन को बाँधना", enzymekinetics: "एंज़ाइम", glycolysis: "ग्लाइकोलाइसिस और ग्लूकोनियोजेनेसिस",
  citriccycle: "साइट्रिक अम्ल चक्र", oxphos: "ऑक्सीडेटिव फॉस्फोरिलीकरण",
  humansmsw: "आदिम मानव और खेती की क्रांति", mesomsw: "मेसोपोटामिया", egyptmsw: "प्राचीन मिस्र और कूश", israelmsw: "प्राचीन इज़राइल और यहूदी धर्म", indiamsw: "प्राचीन भारत", chinamsw: "प्राचीन चीन",
  greecemsw: "प्राचीन यूनान", romemsw: "प्राचीन रोम", empiresmsw: "इस्लाम, अफ़्रीका और अमेरिका महाद्वीप", chinamedmsw: "मध्यकालीन चीन और मंगोल", medievalmsw: "मध्यकालीन यूरोप और जापान", renaissmsw: "पुनर्जागरण, धर्मसुधार और अन्वेषण", enlightenmsw: "वैज्ञानिक क्रांति और प्रबोधन",
  coloniesmsu: "तेरह उपनिवेश", roadmsu: "क्रांति की ओर", revolutionmsu: "अमेरिकी क्रांति", constitutionmsu: "संविधान", rightsmsu: "अधिकार-पत्र और नागरिकता", republicmsu: "आरंभिक गणराज्य", westmsu: "पश्चिम की ओर विस्तार और सुधार", sectionmsu: "क्षेत्रवाद और दासता", civilwarmsu: "गृहयुद्ध", reconmsu: "पुनर्निर्माण",
  msskies: "सूर्य, पृथ्वी और चंद्रमा", mssolar: "गुरुत्वाकर्षण और सौरमंडल", msrocks: "चट्टानें, जीवाश्म और भूवैज्ञानिक समय", msplates: "प्लेट विवर्तनिकी और पृथ्वी की सतह",
  msweather: "जल, मौसम और जलवायु", mshumans: "पृथ्वी और मानव गतिविधि",
  plot68e: "कथानक, संघर्ष और पात्र", theme68e: "विषय-वस्तु और दृष्टिकोण", poetry68e: "कविता और अलंकारिक भाषा",
  info68e: "सूचनात्मक पाठ पढ़ना", evalarg68e: "तर्कों का मूल्यांकन", writearg68e: "तर्क लिखना",
  writing68e: "सूचनात्मक और कथात्मक लेखन", grammar68e: "व्याकरण और वाक्य", vocab68e: "शब्दावली",
  asymptotics: "एल्गोरिद्मों का विश्लेषण", linkedlists: "लिस्ट, स्टैक और क्यू", hashtables: "हैश टेबल", searchtrees: "ट्री और हीप",
  sortalgos: "सॉर्टिंग", graphalgos: "ग्राफ़ एल्गोरिद्म", algodesign: "एल्गोरिद्म डिज़ाइन",
  panumber: "परिमेय संख्याएँ, घात और मूल", paratio: "अनुपात, दरें और प्रतिशत", paexpr: "व्यंजक, समीकरण और असमिकाएँ",
  paline: "रैखिक संबंध और फलन", pashape: "ज्यामिति", padata: "सांख्यिकी और प्रायिकता",
  countingprob: "प्रतिदर्श समष्टि और गणना", conditionalprob: "सप्रतिबंध प्रायिकता", discreteprob: "असंतत यादृच्छिक चर",
  continuousprob: "संतत यादृच्छिक चर", jointprob: "संयुक्त बंटन", limitsprob: "असमिकाएँ और सीमा प्रमेय",
  stellar: "सूर्य और तारे", cosmos: "महाविस्फोट (बिग बैंग)", gravorbits: "कक्षाएँ और गुरुत्व", deeptime: "पृथ्वी का इतिहास",
  platemotion: "पृथ्वी का आंतरिक भाग और प्लेट विवर्तनिकी", earthcycles: "जल, शैल और पुनर्भरण", climatesystem: "जलवायु और कार्बन चक्र", earthhumans: "पृथ्वी और मानव गतिविधि",
  defirst: "प्रथम कोटि के समीकरण", denonlinear: "अरैखिक निकाय", desystems: "रैखिक निकाय", delaplace: "लाप्लास रूपांतरण", deforced: "प्रणोदित दोलन", desecond: "द्वितीय कोटि के रैखिक समीकरण", demodels: "स्वायत्त समीकरण और मॉडल",
  fluidprops: "तरल के गुण", fluidstatics: "दाब और तरल स्थैतिकी", fluidforces: "सतहों पर बल और उत्प्लावन",
  fluidflow: "प्रवाह क्षेत्र और बरनौली", fluidcv: "नियंत्रण आयतन", fluidpipes: "विमीय विश्लेषण और पाइप प्रवाह",
  particlemotion: "कण की शुद्धगतिकी", particleforces: "बल और त्वरण", workenergy: "कार्य और ऊर्जा", impulse: "आवेग और संवेग",
  rigidkinematics: "दृढ़ पिंडों की समतलीय शुद्धगतिकी", rigidforces: "दृढ़ पिंडों की समतलीय बलगतिकी",
  elements2d: "2-D डिज़ाइन के तत्व", principles2d: "2-D डिज़ाइन के सिद्धांत", color2d: "रंग", composition2d: "संयोजन और अवकाश", typeimage2d: "टाइप और छवि", inquiry2d: "निरंतर अन्वेषण", presenting2d: "चुने हुए कार्य और प्रस्तुति",
  marksdraw: 'Mark-making', linedraw: "रेखा", surfacedraw: "सतह", spacedraw: "स्थान", lightdraw: "प्रकाश और छाया",
  tdsystems: "निकाय और गुण", tdpure: "शुद्ध पदार्थ", tdfirstlaw: "ऊर्जा और प्रथम नियम", tdcontrol: "नियंत्रण आयतन", tdsecondlaw: "दूसरा नियम", tdentropy: "एन्ट्रॉपी", tdcycles: "शक्ति और प्रशीतन चक्र",
  compositiondraw: "रचना", inquirydraw: "Sustained Investigation", selecteddraw: "Selected Works",
  character: "चरित्र", setting: "परिवेश", structure: "कथानक और संरचना", narration: "कथन", figurative: "अलंकारिक भाषा", litargument: "साहित्यिक तर्क",
  latprose: "लैटिन गद्य पढ़ना", vesuvius: "प्लिनी: वेसुवियस का विस्फोट", plinyletters: "प्लिनी: भूत, ट्रैजन और कैल्पर्निया", aeneidtroy: "एनीड: पुस्तक 1 और 2", aeneidfate: "एनीड: पुस्तक 4 से 12", latproject: "लैटिन काव्य और पाठ्यक्रम परियोजना",
  renaissance: "पुनर्जागरण और अन्वेषण", reformation: "धर्म-सुधार का युग", absolutism: "निरंकुशता और संवैधानिकता",
  enlightenment: "वैज्ञानिक, दार्शनिक और राजनीतिक विकास", crisis: "18वीं सदी के उत्तरार्ध में संघर्ष, संकट और प्रतिक्रिया",
  industrialization: "औद्योगीकरण और उसके प्रभाव", perspectives: "19वीं सदी के दृष्टिकोण और राजनीतिक विकास",
  conflicts: "20वीं सदी के वैश्विक संघर्ष", contemporary: "शीत युद्ध और समकालीन यूरोप",
  rhetsit: "संप्रेषण की परिस्थिति", claims: "दावे और प्रमाण", reasoning: "तर्क और संगठन", style: 'Style',
  synthesis: "संश्लेषण निबंध", rhetanalysis: "भाषा-शैली विश्लेषण निबंध", argument: "तर्क निबंध",
  spatial: "भौगोलिक चिंतन", migration: "जनसंख्या और प्रवास", culture: "सांस्कृतिक प्रतिरूप", political: "राजनीतिक प्रतिरूप",
  agriculture: "कृषि और ग्रामीण भूमि उपयोग", urban: "नगर और नगरीय भूमि उपयोग", industry: "उद्योग और विकास",
  regimes: "राजनीतिक व्यवस्थाएँ, शासन-प्रणालियाँ और सरकारें", institutions: "राजनीतिक संस्थाएँ", politicalculture: "राजनीतिक संस्कृति और भागीदारी",
  electoral: "दल और चुनावी प्रणालियाँ और नागरिक संगठन", econchange: "राजनीतिक और आर्थिक परिवर्तन और विकास",
  ventures: "व्यवसाय, प्रतिस्पर्धा और नए विचार", marketing: "विपणन", borrowing: "व्यक्तिगत बचत और उधार",
  accounting: "व्यावसायिक वित्त और लेखांकन", strategy: "प्रबंधन और रणनीति", budgeting: "व्यक्तिगत लक्ष्य, बजट बनाना और निवेश",
  oskernel: "ऑपरेटिंग सिस्टम क्या करता है", osprocess: "प्रक्रियाएँ", osschedule: "CPU शेड्यूलिंग", osmemory: "वर्चुअल मेमोरी", osthreads: "कंकरेंसी", osfiles: "फ़ाइल सिस्टम",
  logic: "तर्कशास्त्र", proofs: "उपपत्तियाँ और गणितीय आगमन", relations: "समुच्चय, फलन और संबंध", combinatorics: "गणना", numbertheory: "संख्या सिद्धांत", graphtheory: "ग्राफ और वृक्ष",
  g6ratios: "अनुपात और दर", g6numbers: "संख्या पद्धति", g6expressions: "व्यंजक और समीकरण", g6geometry: "क्षेत्रफल, पृष्ठीय क्षेत्रफल और आयतन", g6stats: "सांख्यिकी",
  aeroflow: "उड़ान में हवा", airfoils: "एयरफ़ॉइल और उत्थापक बल (lift)", aerodrag: "अवरोध और सीमा परत", finitewings: "परिमित पंख (finite wings)",
  shockwaves: "ध्वनि से तेज़", flightperf: "हवाई जहाज़ का निष्पादन",
  forcevectors: "बल सदिश", particleeq: "कण का साम्य", moments: "आघूर्ण और समतुल्य निकाय", rigideq: "दृढ़ पिंड का साम्य",
  trusses: "ट्रस, फ़्रेम और मशीनें", shearmoment: "आंतरिक बल और धरन", dryfriction: "घर्षण", centroids: "केंद्रक और जड़त्व आघूर्ण",
  lightrays: "प्रकाश और किरणें", mirrors: "दर्पण और परावर्तन", lenses: "अपवर्तन और लेंस", instruments: "प्रकाशिक यंत्र",
  interference: "व्यतिकरण", diffraction: "विवर्तन", polarization: "ध्रुवण",
  bits: "बिट और संख्याएँ", gates: "संयोजी लॉजिक", sequential: "अनुक्रमिक लॉजिक", isa: "निर्देश समुच्चय", datapath: "सिंगल-साइकिल प्रोसेसर", pipelining: "पाइपलाइनिंग", caches: "मेमोरी पदानुक्रम",
  bodyplan: "शरीर की रूपरेखा", skinbone: "त्वचा, अस्थियाँ और संधियाँ", muscles: "पेशियाँ और गति", nervous: "तंत्रिका तंत्र और संवेदनाएँ",
  endocrine: "हार्मोन और जनन", cardio: "रक्त, हृदय और वाहिकाएँ", breathing: "श्वसन और गैस विनिमय", digestion: "पाचन और उपापचय",
  urinary: "वृक्क और द्रव संतुलन",
  orgstructure: "संरचना और आबंधन", orgacids: "अम्ल और क्षार", alkanes: "ऐल्केन और साइक्लोऐल्केन", stereo: "त्रिविम रसायन",
  substitution: "प्रतिस्थापन और विलोपन", additions: "ऐल्कीन और ऐल्काइन", spectroscopy: "स्पेक्ट्रमिकी", aromatic: "संयुग्मित और ऐरोमैटिक यौगिक",
  carbonyls: "ऐल्डिहाइड और कीटोन", acyl: "कार्बोक्सिलिक अम्ल और उनके व्युत्पन्न", enolates: "ईनॉल और ईनोलेट",
  device: "अपने कनेक्शनों का प्रबंधन", soho: "साझा कनेक्शनों का प्रबंधन", lan: "अनेक कनेक्शनों का प्रबंधन", global: "हमारे वैश्विक कनेक्शनों का प्रबंधन",
  openchannel: "खुली नहरें", waterwaves: "जल तरंगें", shiphydro: "जल में पिंड", hydromachines: "पंप, टरबाइन और दाब-आघात",
  pyvalues: "मान, नाम और प्रकार", pyflow: "निर्णय और लूप", pyfuncs: "फलन", pylists: "सूचियाँ, टपल और स्ट्रिंग",
  pydicts: "डिक्शनरी, समुच्चय और फ़ाइलें", pyclasses: "क्लास और अपवाद", pyalgos: "खोज, क्रमबद्धता और दक्षता",
  countk2: "गणना", addk2: "जोड़ और घटाव", placek2: "स्थानीय मान", lengthk2: "लंबाई मापना", timek2: "समय और पैसा",
  datak2: "आँकड़े और ग्राफ़", shapesk2: "आकृतियाँ और बराबर हिस्से",
  schoolk2h: "मैं और मेरा विद्यालय", familyk2h: "परिवार: तब और अब", mapsk2h: "मानचित्र और ग्लोब", communityk2h: "मेरा समुदाय",
  goodsk2h: "आवश्यकताएँ, इच्छाएँ, वस्तुएँ और सेवाएँ", citizenk2h: "एक अच्छा नागरिक होना",
  pushk2s: "धक्का और खिंचाव", sunk2s: "सूर्य का प्रकाश, गरमाहट और मौसम", needsk2s: "जीवों को क्या चाहिए", lightk2s: "प्रकाश और ध्वनि",
  partsk2s: "पौधों और जंतुओं के अंग", skyk2s: "आकाश में आकृतियाँ", matterk2s: "पदार्थ और उनके गुण",
  habitatk2s: "आवास, बीज और परागणकर्ता", landk2s: "भूमि और जल",
  hashing: "हैश फ़ंक्शन", keys: "कुंजियाँ और हस्ताक्षर", ledger: "ट्रांज़ैक्शन और ब्लॉक", mining: "प्रूफ़ ऑफ़ वर्क", stake: "प्रूफ़ ऑफ़ स्टेक और BFT", contracts: "स्मार्ट कॉन्ट्रैक्ट",
  linsystems: "रैखिक समीकरण", linmatrices: "आव्यूह और रूपांतरण", lindet: "सारणिक", linspaces: "सदिश समष्टि",
  lineigen: "आइगेनमान और आइगेन सदिश", linortho: "लंबकोणीयता और न्यूनतम वर्ग",
  qorigins: "क्वांटम की अवधारणा", wavefn: "तरंग फलन", qwells: "आबद्ध अवस्थाएँ", qbarriers: "प्रकीर्णन और सुरंगन", qformalism: "औपचारिक संरचना",
  qhydrogen: "हाइड्रोजन परमाणु", qspin: "स्पिन और उलझाव",
  cytoscope: "कोशिकाओं को देखना", cytomembrane: "झिल्लियाँ और विभव", cytosorting: "प्रोटीन छँटाई", cytotraffic: "पुटिका परिवहन", cytoskeleton: "कोशिका-कंकाल", cytocycle: "कोशिका चक्र, कोशिका-मृत्यु और कैंसर",
  mendelian: "मेंडलीय वंशागति", genemapping: "सहलग्नता और मानचित्रण", dnareplication: "DNA और उसकी प्रतिकृति", geneexpression: "जीन से प्रोटीन तक", generegulation: "जीन नियमन", mutationrepair: "उत्परिवर्तन और मरम्मत", popgenetics: "समष्टि और मात्रात्मक आनुवंशिकी", genomics: "जीनोम और जैव प्रौद्योगिकी",
  a1equations: "समीकरण और असमिकाएँ", a1linear: "रैखिक फलन", a1systems: "समीकरण निकाय और असमिका निकाय",
  a1exponents: "घात और चरघातांकी फलन", a1polynomials: "बहुपद और गुणनखंडन", a1quadratics: "द्विघात फलन और समीकरण",
  design68a: "कला के तत्व और डिज़ाइन के सिद्धांत", color68a: "रंग सिद्धांत", space68a: "स्थान का चित्रण", critique68a: "संस्कृतियों और युगों में कला",
  reading68a: "संगीत पढ़ना", scales68a: "स्केल, अंतराल और कॉर्ड", texture68a: "राग, संगति और बनावट", form68a: "संगीत की शैलियाँ और रूप",
  a2complex: "द्विघात और सम्मिश्र संख्याएँ", a2polynomials: "बहुपद फलन", a2rational: "परिमेय और करणी फलन",
  a2logs: "चरघातांकी और लघुगणकीय फलन", a2trig: "त्रिकोणमितीय फलन", a2sequences: "अनुक्रम और श्रेणियाँ",
  linek5a: "रेखा और आकृति", colork5a: "रंग", formk5a: "आकार, स्थान और बनावट", lookk5a: "पैटर्न, संतुलन और कला को देखना",
  beatk5a: "ताल और लय", pitchk5a: "सुर और राग", instrk5a: "वाद्य और उनकी ध्वनियाँ", songk5a: "संगीत का रूप",
  soundsk2e: "अक्षर और ध्वनियाँ", phonicsk2e: "ध्वनि-बोध (फ़ोनिक्स)", fluencyk2e: "पहचाने जाने वाले शब्द और धाराप्रवाह पठन", storiesk2e: "कहानियाँ पढ़ना",
  infok2e: "सीखने के लिए पढ़ना", writingk2e: "लिखना", grammark2e: "व्याकरण और शब्द",
  // the IB courses' chapters (Nov 28): each IB PR adds its own after its own marker, so the PRs don't touch the same lines
  // IB math and core (math-aa, math-ai, theory-of-knowledge, extended-essay, cas)
  ibnumber: "संख्याएँ, अनुक्रम और वित्त", ibfunctions: "फलन", ibtrig: "त्रिभुज और त्रि-आयाम", ibcomplex: "सम्मिश्र संख्याएँ",
  ibmodels: "फलनों से मॉडलिंग", ibvoronoi: "वोरोनोई आरेख",
  tokknower: "ज्ञान और ज्ञाता", tokthemes: "वैकल्पिक विषय-वस्तुएँ", tokmethods: "गणित और विज्ञान", tokhumanities: "इतिहास और कलाएँ",
  tokexhibition: "TOK प्रदर्शनी", tokessay: "TOK निबंध", eequestion: "एक प्रश्न चुनना", eeresearch: "शोध और स्रोत",
  eewriting: "लेखन और चिंतन", casstrands: "रचनात्मकता, गतिविधि, सेवा", casproject: "CAS परियोजना और चिंतन",

  // IB sciences
  greenhouse: "ग्रीनहाउस प्रभाव", chemmaterials: "मॉडलों से पदार्थों तक", fuels: "ईंधनों से ऊर्जा", transitionmetals: "संक्रमण तत्त्व",
  cellorigins: "कोशिकाओं और विषाणुओं की उत्पत्ति", plantbio: "पादप परिवहन और जल विभव", immunity: "रोगों से सुरक्षा", reproduction: "पुनरुत्पादन",
  esssystems: "तंत्र और सततता", esslenses: "कानून, अर्थशास्त्र और नैतिकता", databases: "डेटाबेस", mlbasics: "मशीन लर्निंग", nosql: "रिलेशनल डेटाबेस से आगे", mlmodels: "मशीन लर्निंग मॉडल",
  sehsnutrition: "पोषण और ऊर्जा तंत्र", sehstraining: "प्रशिक्षण", sehsfatigue: "थकान और स्वास्थ्य-लाभ", sehsmovement: "गति और उत्तोलक", sehsforces: "खेल में बल",
  sehsinjury: "चोट", sehsmotor: "गतिक अधिगम", sehspsych: "खेल मनोविज्ञान",
  dtusers: "लोगों के लिए डिज़ाइन", dtprototype: "डिज़ाइन प्रक्रिया और प्रोटोटाइप बनाना", dtmaterials: "सामग्री", dtsustain: "टिकाऊ डिज़ाइन",
  dtstructures: "संरचनाएँ", dtmechanisms: "यांत्रिकी तंत्र", dtelectronics: "इलेक्ट्रॉनिक तंत्र", dtmanufacture: "विनिर्माण और उत्पादन",

  // IB languages and English
  abidentes: "सर्वसमिकाएँ", abexperes: "अनुभव", abingenes: "मानव कल्पनाशीलता", absocietyes: "सामाजिक संगठन", abplanetes: "साझा ग्रह",
  ibbes: "IB स्पैनिश B: पाठ, कार्य और मौखिक परीक्षा", ibblites: "भाषा B में साहित्य HL",
  abidentfr: "सर्वसमिकाएँ", abexperfr: "अनुभव", abingenfr: "मानव कल्पनाशीलता", absocietyfr: "सामाजिक संगठन", abplanetfr: "साझा ग्रह",
  ibbfr: "IB फ़्रेंच B: पाठ, कार्य और मौखिक परीक्षा", ibblitfr: "भाषा B में साहित्य HL",
  abidentde: "सर्वसमिकाएँ", abexperde: "अनुभव", abingende: "मानव कल्पनाशीलता", absocietyde: "सामाजिक संगठन", abplanetde: "साझा ग्रह",
  ibbde: "IB जर्मन B: पाठ, कार्य और मौखिक परीक्षा", ibblitde: "भाषा B में साहित्य HL",
  abidentit: "सर्वसमिकाएँ", abexperit: "अनुभव", abingenit: "मानव कल्पनाशीलता", absocietyit: "सामाजिक संगठन", abplanetit: "साझा ग्रह",
  ibbit: "IB इतालवी B: पाठ, कार्य और मौखिक परीक्षा", ibblitit: "भाषा B में साहित्य HL",
  abidentzh: "सर्वसमिकाएँ", abexperzh: "अनुभव", abingenzh: "मानव कल्पनाशीलता", absocietyzh: "सामाजिक संगठन", abplanetzh: "साझा ग्रह",
  ibbzh: "IB मंदारिन B: पाठ, कार्य और मौखिक परीक्षा", ibblitzh: "भाषा B में साहित्य HL",
  abidentja: "सर्वसमिकाएँ", abexperja: "अनुभव", abingenja: "मानव कल्पनाशीलता", absocietyja: "सामाजिक संगठन", abplanetja: "साझा ग्रह",
  ibbja: "IB जापानी B: पाठ, कार्य और मौखिक परीक्षा", ibblitja: "भाषा B में साहित्य HL",
  ibllreaders: "पाठक, लेखक और पाठ", ibllcontext: "समय और स्थान", ibllintertext: "अंतर-पाठीयता: पाठों को जोड़ना", ibllassess: "मूल्यांकन",
  iblitreaders: "पाठक, लेखक और पाठ", iblittime: "समय और स्थान", iblitintertext: "अंतर-पाठीयता: पाठों को जोड़ना", iblitassess: "मूल्यांकन",
  iblatunseen: "अदृष्ट अनुवाद", iblatcore: "मुख्य पाठ पढ़ना", iblatcontext: "समय, स्थान और संस्कृति", iblatcomp: "रचना और शोध-संचिका",
  grkalpha: "वर्णमाला और पठन", grknouns: "संज्ञाएँ, उपपद और विशेषण", grkverbs: "क्रिया", grksyntax: 'Sentences: particles, infinitives and clauses', grkprose: "अटिक गद्य पढ़ना", grkhomer: "Homer और पद्य",
  lpreaders: "पाठक, लेखक और पाठ", lptime: "समय और स्थान", lptransform: "अंतर-पाठीयता और रूपांतरण", lpassess: "मूल्यांकन",

  // IB social studies
  beinghuman: 'Being human',
  anthpractice: "नृविज्ञान से जुड़ाव",
  anthfield: "नृविज्ञान करना",
  anthbody: "वर्गीकरण, उपचार और शरीर",
  anthbelonging: "अपनापन, संचार और गतिशीलता",
  anthconflict: "संघर्ष, विकास और विनिमय",
  philethics: "नैतिकता",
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
  dsinquiry: "पूछताछ, अवधारणाएँ और संदर्भ",
  dsdata: "डेटा और एल्गोरिदम",
  dsnetworks: "कंप्यूटर, नेटवर्क और इंटरनेट",
  dsmedia: "मीडिया",
  dsai: "कृत्रिम बुद्धिमत्ता, रोबोट और स्वायत्त प्रौद्योगिकियाँ",
  dschallenges: "चुनौतियाँ और हस्तक्षेप",
  gppower: "शक्ति और वैश्विक राजनीति को समझना",
  gprights: "अधिकार और न्याय",
  gpdevelop: "विकास और धारणीयता",
  gppeace: "शांति और संघर्ष",
  gpchallenges: "वैश्विक राजनीतिक चुनौतियाँ",
  psymethods: 'Research methodology',
  behavioral: "व्यवहारात्मक अर्थशास्त्र और सरकार की भूमिका",
  poverty: "असमानता और गरीबी",
  tradepolicy: "व्यापार, संरक्षण और एकीकरण",
  devecon: "विकास का अर्थशास्त्र",
  psyextend: 'Culture, motivation and technology',
  hrm: "मानव संसाधन प्रबंधन",
  bmfinance: "वित्त: निधियन, अनुपात और निवेश",
  histmethod: "ऐतिहासिक ढंग से सोचना: अवधारणाएँ और स्रोत",
  operations: "परिचालन प्रबंधन",
  displacement: "संघर्ष और विस्थापन",
  transitions: "राजनीतिक और आर्थिक परिवर्तन",
  climatehistory: "जलवायु और नवाचार",
  authoritarian: "सत्तावादी शासन",
  climate: "वैश्विक जलवायु: असुरक्षितता और समुत्थानशीलता",
  popmovements: "जन आंदोलन, विरोध और परिवर्तन",
  asiaoceania: "एशिया और ओशिआनिया",
  africame: "अफ़्रीका और मध्य पूर्व",
  resources: "वैश्विक संसाधन उपभोग और सुरक्षा",
  freshwater: "मीठा जल",
  oceans: "महासागर और तटीय सीमांत",
  extreme: "चरम पर्यावरण",
  hazards: "भूभौतिकीय संकट",
  leisure: "अवकाश, पर्यटन और खेल",
  foodhealth: "भोजन और स्वास्थ्य",
  globalpower: 'Global interactions: power, development and diversity',
  globalrisks: "वैश्विक जोखिम और समुत्थानशीलता",

  // IB arts
  ibmsocio: 'Music for sociocultural and political expression', ibmlisten: 'Music for listening and performance', ibmdrama: 'Music for dramatic impact, movement and entertainment',
  ibmtech: 'Music technology in the digital age', ibmprocess: 'Exploring, experimenting and presenting', ibmmaker: 'The contemporary music-maker',
  ibvainquiry: "जिज्ञासा के रूप में कला-निर्माण", ibvaforms: "कला-निर्माण के रूप", ibvaportfolio: 'The art-making inquiries portfolio', ibvaconnect: "संबंध अध्ययन",
  ibvaproject: "कलाकार परियोजना", ibvaresolved: "पूर्ण कलाकृतियाँ",
  theatremaking: 'The language of the stage', stagingplays: 'Staging play texts', worldtheatre: 'World theatre traditions', devising: 'Creating original theatre', theatretheory: 'Performing theatre theory',
  filmimage: "फ़िल्म को पढ़ना: छवि", filmsound: "फ़िल्म को पढ़ना: संपादन और ध्वनि", filmcontext: "फ़िल्म को संदर्भ में रखना", filmroles: "फ़िल्म निर्माण की भूमिकाएँ", filmcollab: "मिलकर फ़िल्म बनाना",
  dancebody: "नर्तक शरीर", choreography: "रचना", danceanalysis: "नृत्य का विश्लेषण", worlddance: "विश्व नृत्य अध्ययन", danceinvest: "नृत्य जाँच",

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

// a friend's invite (/hi/pricing/?ref=CODE) waits here until a sign-in, which claims it once (status() below)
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
export const safeNext = (s, dflt = '/hi/practice/') => (s && s.startsWith('/') && !s.startsWith('//') ? s : dflt);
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
  return `/hi/welcome/?next=${encodeURIComponent(dest)}`;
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
export const loginUrl = next => `/hi/login/?next=${encodeURIComponent(next ?? location.pathname + location.search)}`;

export const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
