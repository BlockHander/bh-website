// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Public-domain poems (Lorca's 1928 romance, Storni's 1919 poem) are
// quoted whole from the first editions named in model.js. The copyrighted works of the unit (La casa de Bernarda Alba,
// Dragún, Neruda, Guillén, Morejón, Julia de Burgos) are described in Atlas's own words, with at most one line quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/hi/js/speech.js';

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
    kicker: "अध्याय 6", title: "Teatro y poesía del siglo XX", sub: "मंच, गाथा और विभाजित आत्म",
    body: `
      <p class="lede">पाठ्यक्रम की इकाई 6 में ${W.storni.year} और ${W.morejon.year} के बीच लिखी आठ रचनाएँ हैं, माद्रिद और ग्रेनाडा से हवाना, सान ख़ुआन और ब्वेनस आयरस तक: दो नाटक और छह कविताएँ। वे अवांगार्दों, गृहयुद्ध, तानाशाही और क्रांति की एक सदी से आती हैं।</p>
      <p>आकृति सदी को एक रेखा पर चलाती है और हर रचना को उस जगह पिन करती है जहाँ वह लिखी गई। स्पेन में, 1920 के दशक के कवि (जो आगे चलकर <i>Generación del 27</i> कहलाए) ने गाथा जैसे पुराने स्पेनिश रूपों को अवांगार्द (<i>las vanguardias</i>) के चौंकाने वाले बिंबों से जोड़ा। फ़ेदेरिको गार्सिया लोर्का उनमें से एक थे। स्पेन का गृहयुद्ध (${M.WAR[0]}–${M.WAR[1]}) उस दुनिया का अंत था: <i>La casa de Bernarda Alba</i> पूरी करने के कुछ हफ़्ते बाद ${M.LORCA_DIED} में ग्रेनाडा के पास लोर्का को गोली मार दी गई। कैरिबियन में निकोलास गिएन और, बाद में, नांसी मोरेहोन ने क्यूबाई इतिहास के अफ़्रीकी हिस्से को उसकी कविता में लिखा; ${M.REVOLUTION} में क्यूबाई क्रांति सत्ता में आई। महिला कवियों (अर्जेंटीना में आल्फ़ोन्सीना स्तोर्नी, प्यूर्टो रिको में खुलिया दे बुर्गोस) ने उन भूमिकाओं पर सवाल उठाए जो उनके समाज ने उनके लिए लिखी थीं।</p>
      <p>अनिवार्य सूची की रचनाएँ: लोर्का की <i>La casa de Bernarda Alba</i> और “Prendimiento de Antoñito el Camborio en el camino de Sevilla”; ओस्वाल्दो द्रागुन की <i>El hombre que se convirtió en perro</i>; पाब्लो नेरूदा की “Walking around”; गिएन की “Balada de los dos abuelos”; मोरेहोन की “Mujer negra”; बुर्गोस की “A Julia de Burgos”; स्तोर्नी की “Peso ancestral”।</p>
      <p>इनमें से गुज़रने वाले विषय CED के हैं: <i>la construcción del género</i> (लिंग का निर्माण) और <i>el sistema patriarcal</i>; <i>las sociedades en contacto</i> (संपर्क में समाज); <i>las relaciones de poder</i> (शक्ति); <i>la dualidad del ser</i> (विभाजित आत्म)। नाटक अपने शब्द लाते हैं: <i>acotaciones</i> (मंच-निर्देश), <i>público</i> (दर्शक), <i>acto</i>, <i>tragedia</i>, <i>las tres unidades</i> (तीन एकताएँ)।</p>
      `,
    cam: { target: [ST.map - 1, 0, 4], az: 0, el: 58, dist: 92 }, lit: 'works', look: {}, scene: 'map',
    fig: "नक़्शे और सदी पर आठ रचनाएँ",
  },
  {
    kicker: "2.E", title: "La casa de Bernarda Alba", sub: "औरतों का एक घर, एक माँ का शासन और इज़्ज़त की क़ीमत",
    body: `
      <p class="lede">लोर्का ने <i>La casa de Bernarda Alba</i>, ${M.ACTS} अंकों की एक त्रासदी जिसका उपशीर्षक “drama de mujeres en los pueblos de España” है, जून ${M.LORCA_DIED} में पूरी की, उनकी हत्या से दो महीने पहले। यह पहली बार ${M.PREMIERE} में ब्वेनस आयरस में खेली गई। (नाटक अब भी कॉपीराइट में है, इसलिए यहाँ उसका वर्णन है, उद्धरण नहीं।)</p>
      <p>कथानक सरल है। अपने दूसरे पति की अंत्येष्टि के बाद, ${M.BERNARDA_AGE} साल की बेर्नार्दा ख़ुद को और अपनी पाँच अविवाहित बेटियों को ${M.MOURNING_YEARS} साल के शोक (<i>luto</i>) के लिए घर के भीतर बंद कर देती है। सबसे बड़ी, आंगुस्तियास (${M.DAUGHTERS[0][1]}), को पिता से धन विरासत में मिला है, इसलिए गाँव का एक युवक पेपे एल रोमानो उससे शादी करने वाला है। पर वह रात में सबसे छोटी, अदेला (${M.DAUGHTERS[4][1]}), की खिड़की पर उसके पीछे पड़ता है। मार्तीरियो, जो उसे भी चाहती है, देखती रहती है। जब अदेला अपनी माँ की अवज्ञा करके उसकी छड़ी तोड़ देती है, बेर्नार्दा पेपे पर गोली चलाती है; मार्तीरियो कहती है कि वह मर गया; अदेला फाँसी लगा लेती है। बेर्नार्दा आदेश देती है कि उसकी बेटी को कुँवारी की तरह सजाया जाए, और चुप्पी की माँग के साथ नाटक का अंत करती है।</p>
      <p>इसे रंगमंच की तरह पढ़िए। <b>परिवेश</b> कभी नहीं बदलता: एक घर, उसकी सफ़ेद दीवारें, उसकी सलाख़ों वाली खिड़कियाँ। लोर्का <i>las tres unidades</i> (एक स्थान, थोड़ा समय, एक क्रिया) के क़रीब रहते हैं, इसलिए दर्शक औरतों के साथ बंद हो जाते हैं। आदमी कभी दिखाई नहीं देते: पेपे एल रोमानो की सिर्फ़ बात होती है, दीवारों के दूसरी ओर एक उपस्थिति। मंच-निर्देश (<i>acotaciones</i>) और वस्तुएँ <b>प्रतीक</b> बन जाते हैं: बेर्नार्दा की छड़ी (<i>el bastón</i>) उसके अधिकार का, अदेला की हरी पोशाक कामना और अवज्ञा की, अंक III में दीवारों पर लात मारता घोड़ा उस जुनून का जिसे घर थाम नहीं सकता।</p>
      <p>विषय CED के <i>sistema patriarcal</i> और <i>construcción del género</i> हैं: एक औरत पुरुष-सम्मान की संहिता के नियम अपनी ही बेटियों पर लागू करती है, और सबसे ज़्यादा इसकी परवाह करती है कि पड़ोसी क्या कहेंगे (<i>la imagen pública y la imagen privada</i>)। इसकी <i>falla trágica</i> (त्रासद दोष) बेर्नार्दा का घमंड है; इसका आख़िरी शब्द उसका आदेश है: “¡Silencio!”</p>
      ${essay("En <i>La casa de Bernarda Alba</i>, Lorca convierte la casa cerrada en el símbolo de una sociedad que sacrifica el deseo de las mujeres a la apariencia del honor.")}
      `,
    cam: { target: [ST.house, 1.8, 0], az: -6, el: 22, dist: 40 }, lit: 'bernarda', look: {}, scene: 'house',
    fig: "सफ़ेद घर और दरवाज़े पर बेटी",
  },
  {
    kicker: "1.E", title: "El hombre que se convirtió en perro", sub: "द्रागुन की अभिनेताओं के लिए कहानी: वह ग़रीबी जो एक आदमी को कुत्ता बना देती है",
    body: `
      <p class="lede">अर्जेंटीना के नाटककार ओस्वाल्दो द्रागुन ने <i>El hombre que se convirtió en perro</i> को अपनी <i>Historias para ser contadas</i> (${W.dragun.year}) में से एक के रूप में लिखा, “सुनाए जाने के लिए” छोटे नाटक। (कॉपीराइट में: यहाँ वर्णित।)</p>
      <p>सबसे पहले इसका रूप देखिए। ${M.ACTORS} कलाकार हैं, तीन अभिनेता और एक अभिनेत्री; वे एक ख़ाली मंच पर आते हैं और दर्शकों से कहते हैं कि वे एक कहानी सुनाएँगे। वे सब भूमिकाएँ आपस में निभाते हैं, हमारे सामने भूमिकाएँ बदलते हुए: आदमी, उसकी पत्नी, मालिक, रात का चौकीदार, कथावाचक। कुछ भी असली होने का दिखावा नहीं करता। यहाँ CED के शब्द हैं <i>personaje</i>, <i>ambiente</i>, <i>acotaciones</i>, <i>público</i>, <i>diálogo</i>, <i>ironía</i>, <i>sátira</i> और <i>hipérbole</i>।</p>
      <p>कहानी: काम ढूँढता एक आदमी कुछ नहीं पाता, जब तक एक कारख़ाना उसे अपने पहरेदार कुत्ते का काम नहीं देता, जो मर गया है। वह इसे ले लेता है, क्योंकि परिवार को पैसे चाहिए, और यह फिर भी जीने लायक़ पैसा नहीं देता। वह कुत्ते के बाड़े में सोता है, हड्डियों का आदी हो जाता है, चारों हाथ-पैरों पर चलना और भौंकना सीख जाता है, और धीरे-धीरे कुछ और होने के क़ाबिल नहीं रहता। आख़िर में वह अपनी गर्भवती पत्नी का सामना नहीं कर पाता और भौंकता हुआ भाग जाता है।</p>
      <p>नाटक <b>बेतुके रंगमंच</b> (<i>teatro del absurdo</i>) का है: एक असंभव घटना सपाट, रोज़मर्रा के तर्क से सुनाई गई। अतिशयोक्ति (<i>hipérbole</i>) ही मुद्दा है। सचमुच कुत्ता बन जाना द्रागुन का यह दिखाने का तरीक़ा है कि एक अपमानजनक काम और ग़रीबी का डर इंसान के साथ क्या करते हैं। मालिकों की शिष्टता <i>ironía</i> है; पूरा एक ऐसे समाज की <i>sátira</i> है जो काम करने वाले से ज़्यादा काम को महत्त्व देता है। CED इसे <i>las divisiones socioeconómicas</i> और <i>las relaciones de poder</i> के विषयों से जोड़ता है, और <i>Lazarillo de Tormes</i> से तुलना करता है, भूख और स्वामियों की एक और कहानी।</p>
      ${essay("Dragún usa la hipérbole del teatro del absurdo para mostrar que un trabajo degradante puede quitarle a un hombre su humanidad.")}
      `,
    cam: { target: [ST.dog, 1.6, 0], az: -8, el: 20, dist: 36 }, lit: 'man', look: {}, scene: 'dog',
    fig: "एक आदमी, एक कुत्ते का बाड़ा और उसे सुनाते अभिनेता",
  },
  {
    kicker: "1.B", title: "Prendimiento de Antoñito el Camborio", sub: "लोर्का की जिप्सी गाथा: सड़क पर गिरफ़्तार एक अभिमानी आदमी",
    body: `
      <p class="lede"><i>Romancero gitano</i> (${W.lorca1.year}) अंदालूसिया के रोमा (<i>gitanos</i>) को <i>romance</i> के पुराने गाथा-रूप में फिर से सुनाती है, ऐसे बिंबों के साथ जो कोई मध्यकालीन गायक नहीं रचता। अभिनेत्री मार्गारीता शिर्गू को समर्पित यह कविता एक गिरफ़्तारी सुनाती है।</p>
      ${poem(M.ROMANCE, "Federico García Lorca, “Prendimiento de Antoñito el Camborio en el camino de Sevilla”, <i>Romancero gitano</i> (1928)")}
      <p>कहानी एक <i>romance</i> की है: यह बीच से शुरू होती है (<i>in medias res</i>), सड़क पर, एक नाम, एक परिवार (“hijo y nieto de Camborios”) और एक बेंत की छड़ी के साथ। आंतोनियो सुंदर, आलसी और अभिमानी है: वह नदी में नींबू फेंकता है जब तक पानी सुनहरा नहीं हो जाता। फिर, “bajo las ramas de un olmo”, ग्रामीण सिविल गार्ड उसे “codo con codo” ले जाता है, बाँहें बँधी हुई। जब वह कविता में लौटता है तो “sin vara de mimbre / entre los cinco tricornios” है।</p>
      <p>तीसरा खंड कौन बोलता है, यह खुला छोड़ा गया है: उसका मज़ाक उड़ाता गार्ड, उसके लोगों की आवाज़, या कवि। जो भी हो, यह आंतोनियो पर आरोप लगाता है कि वह सच्चा Camborio नहीं है, जो लड़ता (“una fuente / de sangre con cinco chorros”)। “¡Se acabaron los gitanos / que iban por el monte solos!” एक अधिक आज़ाद, पुरानी दुनिया का शोक मनाता है; “tiritando bajo el polvo” चाकू उसकी खोई हुई हिम्मत हैं।</p>
      <p>विषय CED के <i>las relaciones de poder</i> और <i>las sociedades en contacto</i> हैं: राज्य, अपनी तिकोनी टोपियों में, एक हाशिए के जन के विरुद्ध। अंत इसे विडंबना से कहता है: गार्ड “beben limonada todos”, जबकि आसमान “reluce / como la grupa de un potro”, उतना ही आज़ाद जितना आंतोनियो नहीं है।</p>
      ${essay("Lorca enfrenta la libertad orgullosa del gitano con el orden de la Guardia Civil, y la detención de Antonio se vuelve la derrota de todo un pueblo.")}
      `,
    cam: { target: [ST.road, 1.2, 0], az: -6, el: 26, dist: 50 }, lit: 'antonio', look: {}, scene: 'road',
    fig: "सेविया की सड़क, एल्म और पाँच गार्ड",
  },
  {
    kicker: "1.C", title: "romance और उसकी ध्वनि", sub: "आठ अक्षर, और हर सम पंक्ति पर एक स्वर-ध्वनि",
    body: `
      <p class="lede"><i>romance</i> किसी भी लंबाई की एक कविता है जो आठ अक्षर की पंक्तियों (<i>versos octosílabos</i>) में होती है, जिसमें सम पंक्तियों पर <i>rima asonante</i> (असोनेंस: आख़िरी बलाघात वाले स्वर से वही स्वर) होती है और विषम पंक्तियाँ खुली छोड़ी जाती हैं (<i>verso blanco</i>)। यह स्पेन का सबसे पुराना लोकप्रिय रूप है, मध्यकालीन “Romance de la pérdida de Alhama” (इकाई 1) का रूप।</p>
      <p><b>अक्षर गिनिए</b> जैसे आकृति गिनती है। “${M.OCTO.syl.join('-')}”: ${M.OCTO.syl.length}। आख़िरी बलाघात ${M.OCTO.stress}वें अक्षर “-re-” पर पड़ता है, इसलिए पंक्ति <i>llano</i> है और जैसी लिखी है वैसी गिनी जाती है। “${M.OCTO2.syl.join('-')}” भी ${M.OCTO2.syl.length} है, क्योंकि “-jo y” एक अक्षर में जुड़ते हैं: एक <i>sinalefa</i> (शब्द की सीमा के आर-पार दो स्वर एक सुनाई देते हैं)।</p>
      <p><b>असोनेंस सुनिए।</b> सम पंक्तियाँ Camborios, toros, garboso, ojos, redondos, oro, olmo, codo पर ख़त्म होती हैं: सब बलाघात वाला ó फिर o (${M.ASSONANCE})। कविता यह ध्वनि अपने आख़िरी शब्द “potro” तक रखती है। विषम पंक्तियाँ (Heredia, mimbre, luna, bucles) बिल्कुल तुक नहीं मिलातीं।</p>
      <p>विश्लेषण के लिए यह क्यों मायने रखता है: आठ अक्षर की स्थिर धड़कन और लौटता ó-o कविता को एक पुरानी गाथा की ऊँची आवाज़ में गाई ध्वनि देते हैं (<i>la tradición oral</i>), जबकि उसके बिंब नए हैं: “moreno de verde luna” एक आदमी, “colgada a un hombro” एक शाम। लोकप्रिय रूप और अवांगार्द रूपक का यह मेल लोर्का की मुहर है, और किसी भी ऐसे प्रश्न में एक सुराग जो आपसे काल का नाम बताने को कहे।</p>
      <p>इस कविता के लिए अन्य CED शब्द: <i>voz poética</i> (वक्ता), <i>símbolo</i>, <i>imagen</i>, <i>alusión</i>, <i>ambigüedad</i> (आंतोनियो का मज़ाक कौन उड़ाता है?), <i>verosimilitud</i>।</p>
      `,
    cam: { target: [ST.meter - 1.5, 3.2, 0], az: 0, el: 6, dist: 40 }, lit: 'count', look: {}, scene: 'meter',
    fig: "octosílabo गिनना; असोनेंस जोड़ना",
  },
  {
    kicker: "1.F", title: "Walking around", sub: "नेरूदा: एक आदमी जो आदमी होने से थक गया",
    body: `
      <p class="lede">चिले के पाब्लो नेरूदा ने “Walking around” (<i>Residencia en la tierra</i> में, माद्रिद, ${W.neruda.year}) विदेश में वाणिज्यदूत के रूप में अपने वर्षों में लिखी। कविता कॉपीराइट में है; उसकी मशहूर पहली पंक्ति है “Sucede que me canso de ser hombre.”</p>
      <p>वक्ता एक शहर से गुज़रता है: दर्ज़ियों की दुकानों और सिनेमाघरों में, नाइयों, अस्पतालों, ऑर्थोपेडिक दुकानों, दरवाज़ों और खिड़कियों के पास से। जो वह देखता है उसमें कुछ भी सुंदर नहीं और कुछ भी उसका नहीं: शहर बिकाऊ चीज़ों और बिना लोगों के शरीरों और कपड़ों की सूची के रूप में दिखता है। वह हिंसा और पलायन की इच्छा करता है, और चलते-चलते बिंब और बेचैन करने वाले होते जाते हैं।</p>
      <p>अलंकार अलगाव को महसूस कराते हैं। <b>मुक्त छंद</b> (<i>verso libre</i>): लंबी, बेतुक पंक्तियाँ जो थके हुए टहलने की तरह चलती हैं। <b>पुनरावृत्ति</b> (<i>anáfora</i>): पंक्ति दर पंक्ति वही “Sucede que…” से शुरू होती है, इसलिए कविता बार-बार शुरू होती है और कहीं नहीं पहुँचती। <b>गणना</b> (<i>enumeración</i>), बिना संयोजकों के (<i>asíndeton</i>) या बहुत सारे संयोजकों के साथ (<i>polisíndeton</i>), चीज़ों का ढेर लगाती हुई। टुकड़ों में बँटे शरीर के <b>अतियथार्थवादी बिंब</b> (<i>imágenes</i>), जो आधुनिक शहर में बिखरता आत्म दिखाते हैं।</p>
      <p>CED का विषय <i>la dualidad del ser</i> और <i>la construcción de la realidad</i> है: अपने ही शरीर और अपने ही शहर में अजनबी के रूप में आत्म। अंग्रेज़ी शीर्षक अपने आप में एक सुराग है: वक्ता एक परदेसी है, बिना मक़सद भटकता हुआ।</p>
      ${essay("En “Walking around”, la anáfora y la enumeración convierten el paseo por la ciudad en una experiencia de alienación.")}
      `,
    cam: { target: [ST.city - 2, 1.6, 0], az: -10, el: 26, dist: 48 }, lit: 'walker', look: {}, scene: 'city',
    fig: "दुकानों की एक गली में चलता आदमी",
  },
  {
    kicker: "2.A", title: "गिएन और मोरेहोन: क्यूबा में अफ़्रीकी", sub: "दो दादा, और एक औरत जो सदियाँ पार करती है",
    body: `
      <p class="lede">दो क्यूबाई कविताएँ कैरिबियन की अफ़्रीकी जड़ों को उसके इतिहास के केंद्र में रखती हैं। दोनों कॉपीराइट में हैं, इसलिए यहाँ उनका वर्णन है।</p>
      <p><b>निकोलास गिएन, “Balada de los dos abuelos” (${W.guillen.year})।</b> यह “Sombras que sólo yo veo” से खुलती है: वक्ता के साथ दो दादा हैं, एक अफ़्रीकी और एक स्पेनिश। हर एक अपने बिंबों (एक के लिए ढोल, जंगल और ग़ुलाम-जहाज़ की ज़ंजीरें; दूसरे के लिए कवच, सोना और व्यापार) और अपने दर्द के साथ खींचा गया है। कविता उनके विजय और ग़ुलामी के इतिहास से उस क्षण तक जाती है जब वक्ता उन्हें साथ लाता है, और वे गले मिलते और गाते हैं। क्यूबा का <i>mestizaje</i> (उसकी मिली-जुली अफ़्रीकी और स्पेनिश विरासत) एक जीवित व्यक्ति बन जाता है। अलंकार: <i>estribillo</i> (टेक), <i>aliteración</i> और <i>elementos auditivos</i> (ढोलों की आवाज़ें), <i>gradación</i>।</p>
      <p><b>नांसी मोरेहोन, “Mujer negra” (${W.morejon.year})।</b> इसकी पहली पंक्ति, “Todavía huelo la espuma del mar que me hicieron atravesar”, एक “yo” द्वारा सुनाया इतिहास शुरू करती है जो अश्वेत औरतों की पीढ़ियों के लिए बोलता है: अटलांटिक पार ले जाई गई, ग़ुलाम बनाई गई, पहाड़ियों में मुक्त बस्तियों की ओर भागती हुई (<i>cimarrona</i>), आज़ादी की लड़ाइयों में लड़ती हुई, और आख़िरकार क्रांति के साथ सिएरा से उतरती हुई। जिस आवाज़ का कोई मालिक था वह अपनी ही ज़मीन और इतिहास की मालिक बनकर ख़त्म होती है। अलंकार: <i>verso libre</i>, <i>gradación</i>, एक औरत और कई औरतों के रूप में आवाज़।</p>
      <p>CED इन्हें <i>las sociedades en contacto</i> और <i>el tiempo y el espacio</i> के अंतर्गत रखता है। तुलना में, आवाज़ को देखिए (एक पोता जो दो पूर्वजों को जोड़ता है; एक औरत जो अपने पूर्वज <i>है</i>) और समय को (इतिहास के बाहर एक मुलाक़ात; उसके भीतर से एक यात्रा)।</p>
      `,
    cam: { target: [ST.abuelos - 0.5, 1.8, 0], az: -4, el: 20, dist: 58 }, lit: 'woman', look: {}, scene: 'abuelos',
    fig: "दो दादा मिलते हैं; एक औरत अपना इतिहास चढ़ती है",
  },
  {
    kicker: "1.D", title: "A Julia de Burgos", sub: "कवि अपने दूसरे स्वरूप से बात करती है",
    body: `
      <p class="lede">प्यूर्टो रिको की खुलिया दे बुर्गोस ने “A Julia de Burgos” <i>Poema en veinte surcos</i> (${W.burgos.year}) में छापी। यह कॉपीराइट में है; इसकी पहली पंक्ति है “Ya las gentes murmuran que yo soy tu enemiga”।</p>
      <p>कविता एक व्यक्ति में दरार है, जिसे CED <i>desdoblamiento</i> (दोहरापन) कहता है। शीर्षक कवि का नाम लेता है, और वक्ता “tú” को संबोधित करता है: वह खुलिया दे बुर्गोस जिसे समाज देखता और स्वीकारता है, एक शिष्ट महिला, एक पत्नी जो अपने पति की है, दूसरों के लिए सजी-सँवरी, लोग क्या कहेंगे इससे शासित। वक्ता, “yo”, उसका सच्चा स्वरूप है, कवि: आज़ाद, किसी की नहीं, भावना और विचार से बनी।</p>
      <p>ढाँचा एक लंबा <b>विपर्यय</b> (विरोधी बातों का <i>yuxtaposición</i>) है: लगभग हर पंक्ति एक “tú eres…” को एक “yo…” के सामने रखती है। बिंब एक ठंडी सामाजिक गुड़िया, घुँघराली और रँगी हुई, को एक ऐसे आत्म के सामने रखते हैं जो नंगा और जलता हुआ है। अंत में दोनों साथ नहीं रह सकतीं, और वक्ता भीड़ के उठ खड़े होने और ख़ुद उसके साथ मार्च करने की कल्पना करती है जबकि “tú” पीछे छूट जाती है।</p>
      <p>विषय: <i>la dualidad del ser</i>, <i>la construcción del género</i> और <i>el sistema patriarcal</i>। स्वर (<i>tono</i>) “tú” के प्रति अवज्ञापूर्ण और तिरस्कारपूर्ण है। CED कविता की तुलना सोर ख़ुआना की “Hombres necios” (इकाई 3), स्तोर्नी की “Peso ancestral” और बोर्खेस की “Borges y yo” (इकाई 7) से करता है, दो हिस्सों में बँटा एक और आत्म।</p>
      ${essay("Mediante el desdoblamiento del yo y el tú, Julia de Burgos separa la mujer que la sociedad exige de la poeta que ella elige ser.")}
      `,
    cam: { target: [ST.mirror, 1.6, 0], az: 0, el: 16, dist: 32 }, lit: 'self', look: {}, scene: 'mirror',
    fig: "“Yo” और “tú”, आईने के आर-पार",
  },
  {
    kicker: "1.E", title: "Peso ancestral", sub: "स्तोर्नी: उस आदमी का आँसू जिसे रोना नहीं चाहिए",
    body: `
      <p class="lede">स्विट्ज़रलैंड में जन्मी और अर्जेंटीना में पली आल्फ़ोन्सीना स्तोर्नी ने “Peso ancestral” <i>Irremediablemente…</i> (${W.storni.year}) में छापी। यह तीन छोटे पदों की है।</p>
      ${poem(M.PESO, "आल्फ़ोन्सीना स्तोर्नी, “Peso ancestral”, <i>Irremediablemente…</i> (ब्वेनस आयरस, 1919)")}
      ${listen(M.PESO.filter(l => l).map(l => ['A', l]), { lang: 'es-AR', label: "Escucha el poema", kind: 'reading', plays: 2 })}
      <p>कविता एक <i>apóstrofe</i> है: वक्ता, एक औरत, “tú” से बोलती है, एक आदमी से। वह उसे बताता है कि उसके परिवार के आदमी कभी रोए नहीं (“Eran de acero”) और यह कहते हुए वह रो पड़ता है। उसका अकेला आँसू उसके मुँह में गिरता है, और यह सबसे बुरा ज़हर है जो उसने कभी पिया, इतने छोटे प्याले से। आख़िरी पद में वह समझती है कि उसने क्या निगला है: “Dolor de siglos”, महसूस करने से मनाही झेलने वाले आदमियों की सब पीढ़ियों का दर्द, और उन औरतों का जिन्होंने उनके साथ उसे ढोया। उसकी आत्मा “Todo su peso” नहीं उठा सकती।</p>
      <p>रूप ही अर्थ को वहन करता है। ग्यारह अक्षर की तीन पंक्तियाँ (<i>endecasílabos</i>: “${M.ENDECA.syl.join('-')}”) और फिर पाँच की एक छोटी पंक्ति (“${M.QUEBRADO.syl.join('-')}”), एक <i>pie quebrado</i> (टूटा पाँव) जो हर पद को एक प्रहार से ख़त्म करता है: “Eran de acero.” “Así pequeño.” “Todo su peso.” सम पंक्तियाँ é-o की असोनेंस साझा करती हैं (abuelo, acero; veneno, pequeño; beberlo, peso)। दोहराया गया “Tú me dijiste” पुनरावृत्ति अलंकार है; आँसू पुरुषत्व की विरासत में मिली संहिता का कविता का <b>प्रतीक</b> है।</p>
      <p>विषय: <i>la construcción del género</i> और <i>el sistema patriarcal</i>, यहाँ दोनों लिंगों को चोट पहुँचाते दिखाए गए; <i>perspectiva</i>: आदमी का घमंड उस औरत की नज़र से देखा गया है जो उसकी क़ीमत चुकाती है। शीर्षक कहता है कि बोझ पुश्तैनी है: विरासत में मिला, चुना हुआ नहीं।</p>
      ${essay("En “Peso ancestral”, Storni convierte una sola lágrima en el símbolo de un dolor heredado por los hombres y soportado por las mujeres.")}
      `,
    cam: { target: [ST.tear - 3.4, 2.2, 0], az: -4, el: 12, dist: 48 }, lit: 'tear', look: {}, scene: 'tear',
    fig: "इस्पात के आदमी, एक आँसू, सदियों का बोझ",
  },
  {
    kicker: "2.C", title: "परीक्षा में: पाठ की व्याख्या", sub: "लेखक और काल का नाम बताइए; विषय समझाइए",
    body: `
      <p class="lede">मुक्त-उत्तर प्रश्न 1 (लगभग ${M.EXAM.q1Min} मिनट, अंकों का ${M.EXAM.q1Pct}%, ${M.EXAM.q1Pts} अंक) आपको किसी अनिवार्य रचना का अंश देता है, उसके शीर्षक या लेखक के बिना। एक अनुच्छेद में, स्पेनिश में, आप लेखक और काल पहचानते हैं, और समझाते हैं कि एक नामित विषय अंश में और पूरी रचना में कैसे विकसित होता है।</p>
      <p>“Prendimiento” का तीसरा खंड लीजिए जैसे आकृति लेती है। <b>रूप के सुराग</b>: आठ अक्षर की पंक्तियाँ और सम पंक्तियों पर ó-o असोनेंस, इसलिए एक <i>romance</i>। <b>दुनिया के सुराग</b>: gitanos, Guardia Civil, सेविया। <b>शैली के सुराग</b>: काँपता चाकू, बछेड़े की पीठ जैसा आसमान: लोकप्रिय रूप में अवांगार्द बिंब। साथ मिलकर वे लोर्का और <i>Romancero gitano</i>, ${W.lorca1.year} की ओर इशारा करते हैं: अवांगार्द, <i>Generación del 27</i>। (2025 के दिशानिर्देश काल के किसी भी सही नाम को स्वीकारते हैं, जैसे “siglo XX” या आंदोलन।)</p>
      <p>फिर <b>विषय</b>, उदाहरण के लिए <i>las relaciones de poder</i>: उसे अंश में दिखाइए (आंतोनियो “sin vara de mimbre / entre los cinco tricornios”; ताना कि वह सच्चा Camborio नहीं), फिर उसे पूरी कविता से जोड़िए (शुरू की गिरफ़्तारी, अंत में जेल और गार्डों की नींबू-पानी)।</p>
      <p>अंक-निर्धारण (2025): विषय-वस्तु 1–3 और भाषा 1–3। विषय-वस्तु में 3 तब मिलता है जब आप प्रासंगिक प्रमाण के साथ विषय के विकास को समझाएँ और काल को सही नाम दें; 2 तब जब लेखक या काल में से एक का नाम लें और कुछ प्रमाण के साथ विषय पर चर्चा करें; 1 जब केवल विषय का उल्लेख हो। भाषा को शब्दावली, व्याकरण और उच्चारण-चिह्नों पर आँका जाता है।</p>
      ${essay("El fragmento pertenece al “Prendimiento de Antoñito el Camborio” de Federico García Lorca, del <i>Romancero gitano</i> (1928), época de las vanguardias. El tema de las relaciones de poder se desarrolla cuando Antonio, que antes iba libre “con una vara de mimbre”, aparece “entre los cinco tricornios”: la Guardia Civil le quita su libertad y su orgullo. La voz que lo acusa de no ser “legítimo Camborio” muestra que la derrota es de todo un pueblo, y al final de la obra los guardias “beben limonada” mientras él queda en el calabozo.")}
      `,
    cam: { target: [ST.explain - 1, 1.8, 0], az: -4, el: 12, dist: 44 }, lit: 'period', look: {}, scene: 'explain',
    fig: "सुराग, फिर काल और लेखक, फिर विषय",
  },
];

const now = (s, key, f) => f(M.U(s, key));
export const PLATES = {
  land: { text: "स्पेन और अमेरिका महाद्वीप, ग्रेनाडा से ब्वेनस आयरस तक: वे जगहें जहाँ इकाई की रचनाएँ लिखी गईं।", facts: () => [['works', `${M.WORKS.length}`], ['span', `${M.WORKS[0].year}–${M.WORKS.at(-1).year}`]] },
  war: { text: `स्पेन का गृहयुद्ध (${M.WAR[0]}–${M.WAR[1]}): लोर्का को उसके पहले हफ़्तों में, ${M.LORCA_DIED} में, ग्रेनाडा के पास गोली मारी गई।`, facts: () => [['began', `${M.WAR[0]}`], ['ended', `${M.WAR[1]}`]] },
  revolution: { text: `क्यूबाई क्रांति ${M.REVOLUTION} में सत्ता में आई; मोरेहोन की “Mujer negra” उसी पर ख़त्म होती है।`, facts: () => [['from', `${M.REVOLUTION}`]] },
  works: { text: "हर पिन एक रचना, उस वर्ष में उभरती जब वह छपी या पूरी हुई।", facts: s => { const y = M.mapYear(M.U(s, 'map')); const w = [...M.WORKS].reverse().find(x => x.year <= y); return [['year', `${Math.round(y)}`], ['latest', w ? `${w.who}, ${w.what}` : '—']]; } },
  century: { text: `सदी, ${M.ERA.from}–${M.ERA.to}: स्पेन का युद्ध (लाल) और क्रांति के बाद क्यूबा (नीला)।`, facts: () => [['war', `${M.WAR[0]}–${M.WAR[1]}`], ['revolution', `${M.REVOLUTION}`]] },
  house: { text: "पूरे नाटक के लिए एक मंच-सज्जा: बेर्नार्दा के घर का एक कमरा, सफ़ेद दीवारें, दरवाज़े और सलाख़ों वाली खिड़कियाँ जो गली की ओर बंद हैं।", facts: () => [['acts', `${M.ACTS}`], ['unities', "एक स्थान, थोड़ा समय, एक क्रिया"]] },
  pepe: { text: "पेपे एल रोमानो, पैसे के लिए आंगुस्तियास से सगाई किए हुए, रात को अदेला के पीछे पड़ा: वह कभी मंच पर नहीं आता।", facts: () => [['seen', 'never']] },
  bernarda: { text: `बेर्नार्दा, ${M.BERNARDA_AGE}: वह अपनी छड़ी से शासन करती है और सबसे ज़्यादा इससे डरती है कि गाँव क्या कहेगा।`, facts: s => [['mourning', `${M.MOURNING_YEARS} years`], ['now', now(s, 'house', u => M.houseU(u).turn > 0.5 ? "अदेला की ओर मुड़ती हुई" : 'watching')]] },
  daughters: { text: "आंगुस्तियास, माग्दालेना, अमेलिया और मार्तीरियो, शोक में घर के भीतर रखी गईं।", facts: () => M.DAUGHTERS.slice(0, 4).map(([n, a]) => [n, `${a}`]) },
  adela: { text: `अदेला, ${M.DAUGHTERS[4][1]}: हरी पोशाक, खिड़की, टूटी छड़ी; वह बंद नहीं रहेगी।`, facts: s => [['now', now(s, 'house', u => M.houseU(u).go > 0.5 ? "दरवाज़े पर" : "अपनी बहनों के साथ")]] },
  stage: { text: "एक ख़ाली मंच: कुछ भी असली होने का दिखावा नहीं करता। अभिनेता दर्शकों से कहते हैं कि वे एक कहानी सुनाएँगे।", facts: () => [['performers', `${M.ACTORS}`]] },
  actors: { text: "बाक़ी कलाकार बाक़ी सबकी भूमिका निभाते हैं: मालिक, पत्नी, एक चौकीदार, कथावाचक।", facts: () => [["हर एक की भूमिकाएँ", 'several']] },
  man: { text: "आदमी (अभिनेता 1): बेरोज़गार, वह मरे हुए पहरेदार कुत्ते का काम ले लेता है, और वही बन जाता है।", facts: s => [['now', now(s, 'dog', u => M.dogU(u).fall > 0.8 ? "चारों हाथ-पैरों पर" : M.dogU(u).fall > 0.3 ? 'stooping' : "एक आदमी")]] },
  kennel: { text: "कुत्ते का बाड़ा (la casilla) जहाँ उसे सोना है: काम का घर उसका घर बन जाता है।", facts: () => [['device', "hipérbole, ironía"]] },
  road: { text: "ज़ैतून के बाग़ों से सेविया की सड़क, सुनहरी हुई नदी, एल्म जहाँ उसे पकड़ा जाता है।", facts: () => [['destination', "“a ver los toros”"]] },
  antonio: { text: "आंतोनियो तोरेस एरेदिया, “hijo y nieto de Camborios”: अभिमानी, सुंदर, और बिना लड़े गिरफ़्तार।", facts: s => [['now', now(s, 'road', u => M.roadU(u).guards > 0.5 ? "“sin vara de mimbre”" : 'free')]] },
  guards: { text: `Guardia Civil: ${M.GUARDS} तिकोनी टोपियाँ, देहाती सड़कों पर राज्य की ताक़त।`, facts: () => [['count', `${M.GUARDS}`]] },
  romance: { text: "romance की पहली 16 पंक्तियाँ पट्टियों के रूप में; नीला: सम पंक्तियाँ, जो असोनेंस ढोती हैं।", facts: () => [['lines', `${M.ROMANCE.filter(l => l).length}`], ['meter', 'octosílabo']] },
  ties: { text: `${M.ASSONANCE} में Rima asonante: हर सम पंक्ति, कविता के आख़िरी शब्द तक।`, facts: () => M.EVEN.slice(0, 4).map(i => [`line ${i + 1}`, M.ROMANCE[i].replace(/[,.]$/, '').split(' ').at(-1)]) },
  count: { text: "अक्षर-अक्षर गिनी हुई दो पंक्तियाँ; लाल: आख़िरी बलाघात, 7वें पर।", facts: () => [["पंक्ति 1", M.OCTO.syl.join('-')], ["पंक्ति 2", M.OCTO2.syl.join('-') + ' (sinalefa)']] },
  street: { text: "शहर दुकानों और सेवाओं की सूची के रूप में: चीज़ों की दुनिया, जिनमें कुछ भी उसका नहीं।", facts: () => [["बनाई गई दुकानें", `${M.SHOPS * 2}`]] },
  walker: { text: "वक्ता टहलता हुआ, “de ser hombre” से थका, हर क़दम के साथ छोटा।", facts: s => [['walked', `${Math.round(100 * M.cityU(M.U(s, 'city')).walk)}%`]] },
  anaphora: { text: "पुनरावृत्ति: वही शुरुआत, बार-बार, इसलिए कविता बार-बार शुरू होती है।", facts: () => [['device', 'anáfora']] },
  grandfathers: { text: "गिएन के दो दादा, अफ़्रीकी और स्पेनिश, अपने पोते में मिलते हुए।", facts: () => [['theme', "las sociedades en contacto"]] },
  poet: { text: "वक्ता, जो अकेला दोनों छायाएँ देखता है, और उन्हें साथ लाता है।", facts: () => [['voice', "पोता"]] },
  woman: { text: "मोरेहोन का “yo”: एक औरत जो कई है, क्यूबा के इतिहास में चढ़ती हुई।", facts: s => { const k = Math.min(Math.floor(M.abuelosU(M.U(s, 'abuelos')).climb), M.STEPS.length - 1); return [['now', M.STEPS[k]]]; } },
  glass: { text: "आईना: desdoblamiento, एक औरत दो में बँटी हुई।", facts: () => [['device', 'desdoblamiento']] },
  public: { text: "“Tú”: वह खुलिया दे बुर्गोस जो दूसरे देखते हैं, पति, परिवार और समाज से बंधी।", facts: () => [["उसके प्रति स्वर", 'scorn']] },
  self: { text: "“Yo”: कवि, सच्चा स्वरूप, जो कविता बोलती है।", facts: () => [["की है", "कोई नहीं"]] },
  peso: { text: "कविता पट्टियों के रूप में; नीला: छोटी चौथी पंक्तियाँ (pie quebrado) जो हर पद को ख़त्म करती हैं।", facts: () => [['stanzas', `${M.STANZAS}`], ['lines', '11, 11, 11, 5']] },
  ancestors: { text: "पिता, दादा, वंश के आदमी: “Eran de acero.”", facts: () => [['cried', 'never']] },
  tu: { text: "“Tú”: वह आदमी जो शेखी बघारता है कि उसके आदमी कभी नहीं रोते, और यह कहते हुए रो पड़ता है।", facts: () => [["के रूप में संबोधित", 'apóstrofe']] },
  speaker: { text: "वक्ता: वह आँसू पीती है और “Dolor de siglos” समझ जाती है।", facts: s => [['now', now(s, 'tear', u => M.tearU(u).weigh > 0.5 ? "उसका बोझ उठाते हुए" : "आँसू पाते हुए")]] },
  tear: { text: "आँसू: एक बूँद, विरासत में मिले दर्द का कविता का प्रतीक।", facts: () => [['size', "“Así pequeño”"], ['weight', "“Todo su peso”"]] },
  excerpt: { text: "प्रश्न 1 जैसा अंश देता है: गिरफ़्तारी, शीर्षक या लेखक के बिना।", facts: () => [['lines', '14']] },
  clues: { text: "तीन सुराग: romance का रूप, gitanos और गार्डों की दुनिया, अवांगार्द बिंब।", facts: () => [['count', `${M.CLUES}`]] },
  period: { text: `काल और लेखक: लोर्का, Romancero gitano (${W.lorca1.year}), अवांगार्द।`, facts: () => [['scored', "विषय-वस्तु 1–3"]] },
  theme: { text: "विषय, अंश में और पूरी रचना में समझाया हुआ।", facts: () => [['e.g.', "las relaciones de poder"]] },
};
