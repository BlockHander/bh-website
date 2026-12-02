// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what is
// shown. Every number comes from model.js. All of this unit's required works are under copyright, so they are described in
// Atlas's own words, with at most one quoted line each: Ulibarrí's first line (checked against the College Board's copy,
// secure-media.collegeboard.org/apc/micaballomago_8393.pdf) and Montero's red light (as the 2024 AP scoring guidelines
// quote it, ap24-sg-spanish-literature.pdf, Q4). Explanations in English; quotations and terms in Spanish.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/hi/js/speech.js';

const essay = t => `<p lang="es" style="border-left: 1px solid var(--red); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}</p>`;
const quote = (t, src) => `<blockquote lang="es" style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p>${t}</p></blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const es = t => `<i lang="es">${t}</i>`;
const W = Object.fromEntries(M.WORKS.map(w => [w.key, w]));

export const PAGES = [
  {
    kicker: "अध्याय 8", title: "Escritores contemporáneos de Estados Unidos y España", sub: "सीमा, धरती और ट्रैफ़िक जाम",
    body: `
      <p class="lede">पाठ्यक्रम की अंतिम इकाई वर्तमान के सबसे क़रीब आती है। इसकी चार अनिवार्य रचनाएँ ${W.caballo.y} और ${W.montero.y} के बीच लिखी गईं, तीन संयुक्त राज्य के हिस्पैनिक लेखकों की और एक मैड्रिड की पत्रकार की।</p>
      <p>नक्शा दिखाता है कि वे कहाँ से आते हैं। लाल रंग में, न्यू मेक्सिको और टेक्सस: Sabine R. Ulibarrí का जन्म ${M.LIVES.ulibarri[0]} में उत्तरी न्यू मेक्सिको के पहाड़ों में तिएरा अमारिया में हुआ; Tomás Rivera का ${M.LIVES.rivera[0]} में क्रिस्टल सिटी, टेक्सस में। लाल रेखा है ${es("प्रवासी धारा")}: वह वार्षिक रास्ता जिस पर दक्षिण टेक्सस के मेक्सिकी अमेरिकी खेत-मज़दूर आयोवा, मिनेसोटा और मिशिगन के खेतों की ओर उत्तर जाते थे, रिवेरा के अपने बचपन का रास्ता। नीले रंग में, स्पेन, जहाँ ${M.LIVES.montero} में मैड्रिड में जन्मी Rosa Montero ने उस देश के लिए लिखा जो चालीस साल की तानाशाही को पीछे छोड़ रहा था।</p>
      <p>अनिवार्य रचनाएँ हैं: ${es(W.caballo.book)} (${W.caballo.y}) से Ulibarrí की कहानी “Mi caballo mago”; Rivera की ${es(W.tierra.book)} (${W.tierra.y}) के दो अध्याय: शीर्षक कहानी और “La noche buena”; और Montero की “Como la vida misma” (${W.montero.y})। CED इस इकाई को लगभग ${M.PERIODS[0]}–${M.PERIODS[1]} कक्षा-अवधियाँ देता है, पहली इकाई को छोड़कर किसी भी इकाई से कम।</p>
      <p>चारों कृतियाँ अब भी कॉपीराइट में हैं, इसलिए यह अध्याय उन्हें अपने शब्दों में बताता है और हर एक से अधिकतम एक पंक्ति उद्धृत करता है। परीक्षा आपको अंश देगी; आपका काम है हर कृति को इतना जानना कि आप उसके लेखक और काल का नाम बता सकें, उसके विषय समझा सकें और उसकी युक्तियों का विश्लेषण कर सकें, स्पेनिश में।</p>`,
    cam: { target: [ST.map, 0, 0.5], az: 0, el: 64, dist: 80 }, lit: 'stream', look: {}, scene: 'map',
    fig: "दक्षिण-पश्चिम, उत्तर का रास्ता, और मैड्रिड",
  },
  {
    kicker: "1.C", title: "Mi caballo mago", sub: "Sabine R. Ulibarrí: एक दंतकथा, एक पीछा, और छोड़ देना",
    body: `
      <p class="lede">“Mi caballo mago” एक आदमी सुनाता है जो उस वर्ष को याद कर रहा है जब वह ${M.CAB.boyAge} साल का था, उत्तरी न्यू मेक्सिको के पशुपालन-क्षेत्र में। यह स्वयं घोड़े से शुरू होती है:</p>
      ${quote("Era blanco. Blanco como el olvido.", `Sabine R. Ulibarrí, “Mi caballo mago”, <i>Tierra Amarilla</i> (${W.caballo.y})`)}
      <p>${es('símil')} (उपमा) “blanco como el olvido” घोड़े को पशु से अधिक एक विचार बना देती है, भुला दी गई किसी चीज़ की तरह सफ़ेद। चरवाहे अलाव के पास इसकी बातें एक दंतकथा की तरह करते हैं जिसे कोई रस्सी नहीं बाँध सकती। लड़का उनके जुनून में साझेदार है। गर्मी की एक शाम वह घोड़े को एक टीले पर देखता है, मूर्ति की तरह निश्चल, और फिर वह ग़ायब हो जाता है। सर्दियों में, अकेला और गहरी बर्फ़ में, वह दिन भर उसका पीछा करता है, दोनों घोड़े मैदान पर एक लंबी सफ़ेद खाई काटते हुए, जब तक थका हुआ घोड़ा रस्सी में बँध जाने नहीं देता। वह उसे विजयी भाव से घर ले आता है, और उसका पिता उससे हाथ मिलाता है।</p>
      <p>भोर में बाड़ा ख़ाली है। घोड़ा कँटीले तार की बाड़ तोड़कर निकल गया है; तार पर सफ़ेद बाल और ख़ून है। लड़का रोता है, और यह जानकर चकित होता है कि वह ख़ुशी से रो रहा है: घोड़ा आज़ाद है, और वही आदर्श बना रहेगा जो वह हमेशा था। उसका पिता उसे वहीं पाता है और उसके कंधों पर बाँह रख देता है। आकृति पूरी कहानी एक चक्र में चलाती है: गर्मी का दर्शन, सर्दी के पीछे की लाल खाई, पकड़, बाड़, पिता।</p>
      <p>इस कहानी के लिए CED के पद हैं ${es('descripción')}, ${es('ambiente')} और ${es('atmósfera')}, ${es('hipérbole')}, ${es('epíteto')}, ${es('asíndeton')} और ${es('enumeración')}, ${es('cromatismo')} (घोड़े और बर्फ़ का सफ़ेद रंग ख़ून के लाल के सामने), ${es('metáfora')} और ${es('símil')}। इसकी शैली छोटे, क्रियाहीन वाक्यों, बिंबों की सूचियों और चरमबिंदु पर स्मृति में घुस आने वाले वर्तमान काल में लिखी गई है। इसके विषय: ${es("la trayectoria y la transformación")} (एक लड़का जो पुरुष बनता है, छोड़ देना सीखता है), ${es("la naturaleza y el ambiente")}, ${es("el amor y el desprecio")}, ${es("la construcción de la realidad")} (दंतकथा और तथ्य)।</p>
      ${essay("En “Mi caballo mago”, Ulibarrí convierte la caza de un caballo en un rito de paso: el muchacho se hace hombre no cuando captura al Mago, sino cuando acepta, llorando de alegría, que el ideal debe quedar libre.")}`,
    cam: { target: [ST.caballo - 1.5, 1.4, 0], az: -8, el: 24, dist: 62 }, lit: 'mago', look: {}, scene: 'caballo',
    fig: "सफ़ेद घोड़ा: दर्शन, पीछा, पकड़, आज़ादी",
  },
  {
    kicker: "2.E", title: "…y no se lo tragó la tierra", sub: "Tomás Rivera: अभिशाप, और वह ज़मीन जो टिकी रहती है",
    body: `
      <p class="lede">Tomás Rivera’s ${es(W.tierra.book)} won the Premio Quinto Sol in 1970 and was published in ${W.tierra.y}. It is not a novel in the usual sense: it is a set of short stories and brief vignettes, framed by a boy trying to recover a “lost year” of memories, that together give the voice of a whole community of Mexican American migrant farm workers in the 1940s and 1950s.</p>
      <p>The title story is its center. The boy’s family is working in the fields in the heat. His father falls ill from the sun and has to be laid in the shade and carried home; then his younger brother is struck down too. The boy, furious at a world that lets this happen to people who only work, asks why it is always them, and does what he has been taught never to do: he curses God. He has heard all his life that whoever curses God will be swallowed by the earth. He waits for the ground to open. It does not. He even kicks it. The next morning his father and brother are better, and he goes back to work feeling something new: that he can stand on the earth without fear, and question what he was told to accept.</p>
      <p>The figure follows the day: the sun crossing, the father and the brother falling in the rows, the boy’s curse thrown at the sky (the red arrow), the red ring where he fears the earth will open, the ground that holds.</p>
      <p>CED terms: ${es("la tradición oral")}, ${es('ambiente')}, ${es('hipérbole')}, ${es('verosimilitud')}, ${es('regionalismo')}, ${es('perspectiva')}. Themes: ${es("el tiempo y el espacio")}, ${es("la naturaleza y el ambiente")}, ${es("las relaciones familiares")}, ${es("la espiritualidad y la religión")}, ${es("la tradición y la ruptura")}. The title echoes the old belief (it goes back to the Book of Numbers, where the earth opens and swallows the rebels); the story turns it into an awakening. The exam asks you to relate a text to its context: here, the exploitation of migrant workers that the Chicano movement of the 1960s and 1970s was protesting.</p>
      ${essay("Cuando la tierra no se lo traga, el niño de Rivera descubre que la resignación no es una ley de la naturaleza: el cuento convierte la blasfemia en el primer paso de una conciencia nueva.")}`,
    cam: { target: [ST.tierra, 2.4, 0], az: -6, el: 24, dist: 50 }, lit: 'boy', look: {}, scene: 'tierra',
    fig: "खेत, गर्मी, अभिशाप",
  },
  {
    kicker: "1.D", title: "La noche buena", sub: "Tomás Rivera: शहर में अकेली एक माँ",
    body: `
      <p class="lede">“La noche buena” is another chapter of the same book, told in the third person. It follows doña María, a migrant worker’s wife and mother, on Christmas Eve.</p>
      <p>This year she decides to buy her children Christmas presents herself. That means going downtown alone, something she almost never does: she speaks little English, she is afraid of getting lost, and the crowds and the noise frighten her. She sets out; the figure walks her (in red) from home along the street, the Christmas crowd thickening around her, to a crowded store. Overwhelmed, she walks out with toys she has not paid for. She is stopped and accused of stealing, and her husband has to come and explain her situation before she is let go. She comes home without the gifts.</p>
      <p>Rivera tells it without self-pity, and without blaming her. The point of view (the exam asks about perspective, attitude and tone) stays close to doña María’s fear: the city is shown as she feels it, a press of people and sound she cannot read. The CED’s terms here are ${es("la tradición oral")}, ${es('ambiente')} and ${es('atmósfera')}, ${es('hipérbole')}, ${es('regionalismo')}, ${es('perspectiva')} and ${es('sátira')}; its themes ${es("las sociedades en contacto")}, ${es("las divisiones socioeconómicas")}, ${es("la asimilación y la marginación")}, ${es("la tradición y la ruptura")} and ${es("las relaciones familiares")}.</p>
      <p>The CED pairs it with Carmen Lomas Garza’s painting “Tamalada” and with Lorca’s ${es("La casa de Bernarda Alba")}: two other pictures of women whose lives are bounded by the house. That kind of pairing is what the text-and-art and text-comparison questions ask for.</p>
      ${essay("En “La noche buena”, Rivera mide la distancia entre la familia migrante y la ciudad: el centro, lleno de luces y de regalos, se vuelve para doña María un espacio hostil que la margina por su lengua y por su pobreza.")}`,
    cam: { target: [ST.nochebuena, 1.4, 0], az: -4, el: 24, dist: 52 }, lit: 'maria', look: {}, scene: 'nochebuena',
    fig: "घर, भीड़, दुकान, फिर घर",
  },
  {
    kicker: "1.E", title: "Como la vida misma", sub: "Rosa Montero: शहर के ट्रैफ़िक जाम में एक सुबह",
    body: `
      <p class="lede">Rosa Montero ने “Como la vida misma” को अख़बार के स्तंभ के रूप में लिखा (${W.montero.y})। यह शहर के एक ट्रैफ़िक जाम के कुछ मिनट हैं, जिन्हें एक चालक के दिमाग़ के भीतर से देखा गया है।</p>
      <p>स्तंभ अपने चालक से ${es('tú')} में बात करता है: मध्यम पुरुष पाठक को स्टीयरिंग के पीछे बिठा देता है। समय मिनट तक बताया गया है, पौने नौ, फिर नौ बजने में तेरह मिनट, दस मिनट, पाँच मिनट, जबकि कार केवल सेंटीमीटर भर सरकती है। बत्ती बार-बार लाल होती है:</p>
      ${quote("¡Rojjjjo! ¡Rojo de nuevo!", `Rosa Montero, “Como la vida misma” (${W.montero.y}), जैसा कि 2024 के AP Spanish Literature स्कोरिंग दिशानिर्देशों में उद्धृत है`)}
      <p>खिंचे हुए अक्षर कराह में बदला हुआ ${es('onomatopeya')} हैं। स्तंभ के लिए CED के पद ${es('onomatopeya')}, ${es('exclamaciones')} और ${es("narrador omnisciente")} हैं; College Board के 2024 के स्कोरिंग नोट्स उन छोटे, क्रियाहीन वाक्यों की ओर भी इशारा करते हैं जो समय को दौड़ाते हैं जबकि स्थान ठहरा रहता है, अलंकारिक प्रश्नों, उन गालियों की ओर जो चालक बाक़ी सब पर फेंकता है, और उस विचार-प्रवाह की ओर जो क्रोध से आत्म-दया तक झूलता है। विडंबना शीर्षक में है: यही, वह कहता है, जीवन ही है, सब एक साथ फँसे हुए और हर कोई अकेला।</p>
      <p>आकृति घड़ी चलाती है: ${M.hm(M.TIMES[0])} से ${M.hm(M.TIMES.at(-1))}, बत्ती ज़्यादातर लाल, कुछ सेकंड के लिए हरी, और आपकी कार (लाल) बाक़ी सबके साथ धीरे-धीरे आगे सरकती हुई। विषय: ${es("la dualidad del ser")}, ${es("el individuo y la comunidad")}, ${es("el tiempo y el espacio")}, ${es("el individuo en su entorno")}। CED इसे Cortázar की “La autopista del sur” से जोड़ता है, जो एक कहीं लंबा ट्रैफ़िक जाम है।</p>
      ${essay("Montero usa la segunda persona y el reloj minuto a minuto para que el lector viva el atasco desde dentro: en la ciudad moderna el tiempo corre y el espacio no se mueve, y cada conductor queda solo entre miles.")}`,
    cam: { target: [ST.montero, 1.6, 0], az: -6, el: 28, dist: 48 }, lit: 'driver', look: {}, scene: 'montero',
    fig: "मैड्रिड, 8:45 से 8:55: लाल बत्ती",
  },
  {
    kicker: "2.E", title: "दो संदर्भ", sub: "चिकानो आंदोलन और फ़्रांको के बाद का स्पेन",
    body: `
      <p class="lede">इकाई की कृतियाँ दो बहुत अलग क्षणों से आती हैं, जिन्हें समय-रेखा साथ-साथ रखती है।</p>
      <p>संयुक्त राज्य में, 1960 और 1970 के दशकों का ${es("Movimiento chicano")} (लाल) खेत-मज़दूरों के संघर्ष (डेलानो अंगूर हड़ताल ${M.EVENTS[0].y} में शुरू हुई) और उन विद्यार्थियों की माँगों से उपजा जो अपनी भाषा और इतिहास का सम्मान करने वाले स्कूल चाहते थे। इसके साहित्य ने मेक्सिकी अमेरिकी जीवन को स्पेनिश में, अंग्रेज़ी में या दोनों में कहने का अधिकार जताया। Ulibarrí (${W.caballo.y}) हिस्पैनिक न्यू मेक्सिको के बारे में लिखते हैं, जहाँ परिवार उसके संयुक्त राज्य का हिस्सा बनने से सदियों पहले से रहते थे; Rivera (${W.tierra.y}) टेक्सस और मध्यपश्चिम के प्रवासी मज़दूरों के बारे में।</p>
      <p>स्पेन में, फ़्रांसिस्को फ़्रांको की मृत्यु 20 नवंबर ${M.EVENTS[1].y} को हुई। ${es("Transición")} (नीला) अपने साथ ${M.EVENTS[2].y} में एक लोकतांत्रिक संविधान और मैड्रिड के प्रेस और संस्कृति में आज़ादी का विस्फोट लाया। Montero, उस नए प्रेस की एक पत्रकार, साधारण शहरी जीवन के बारे में लिखती हैं (${W.montero.y}): अब सेंसर से मुक्त, अक्सर विडंबनापूर्ण, और शहरी।</p>
      <p>चिकानो साहित्य की शुरुआत पर एक छोटा प्रस्तुतीकरण सुनिए, उसी तरह का जैसा परीक्षा का श्रवण खंड एक ही बार सुनाता है। फिर उत्तर दीजिए: वक्ता के अनुसार Rivera और Ulibarrí की पुस्तकों में क्या समानता है?</p>
      ${listen(M.LECTURE, { lang: 'es-US', label: "Escucha la presentación", kind: 'lecture', plays: 1 })}
      <p>(वक्ता का उत्तर: दोनों ज़ोर देते हैं कि उनके समुदायों का अनुभव उनकी अपनी भाषा में कहे जाने योग्य है।)</p>`,
    cam: { target: [ST.contexts, 1, 0.6], az: 0, el: 40, dist: 54 }, lit: 'chicano', look: {}, scene: 'contexts',
    fig: "दो देश, एक समय-रेखा",
  },
  {
    kicker: "5.B", title: "मुक्त-उत्तर प्रश्न", sub: "चार कार्य, और दो पाठों की तुलना कैसे करें",
    body: `
      <p class="lede">परीक्षा का मुक्त-उत्तर खंड 1 घंटा 40 मिनट में ${M.FRQS.length} प्रश्नों का है, आधा अंक, सब स्पेनिश में लिखे जाते हैं। आकृति उन्हें भार के अनुसार खड़ा करती है।</p>
      <ul>${M.FRQS.map((f, i) => `<li><b>${i + 1}. ${f.name}</b> (${es(f.es)}): लगभग ${f.min} मिनट, परीक्षा का ${f.pct}%, विषयवस्तु के ${f.pts / 2} और भाषा के ${f.pts / 2} अंक (${f.pts} अंक)।</li>`).join('')}</ul>
      <p>प्रश्न 1 और 2 लघु उत्तर हैं, प्रत्येक एक अनुच्छेद। प्रश्न 1 एक अनिवार्य कृति का अंश देता है: लेखक और काल का नाम बताइए, फिर समझाइए कि पूरी कृति के संबंध में उसमें कोई विषय कैसे विकसित होता है। प्रश्न 2 एक अनिवार्य अंश को एक कलाकृति के साथ जोड़ता है। प्रश्न 3 पूछता है कि कोई अनिवार्य अंश किसी विधा या आंदोलन और संदर्भ को कैसे दर्शाता है। प्रश्न 4, जिसमें इस इकाई की कृतियाँ अक्सर आती हैं, एक अनिवार्य पाठ को ऐसे पाठ से जोड़ता है जो सूची में नहीं है: आप तुलना करते हैं कि दोनों विषय को कैसे विकसित करते हैं, और हर एक में कम से कम एक साहित्यिक युक्ति का विश्लेषण करते हैं।</p>
      <p>प्रश्न 4 के लिए निबंध वैसे ही बनाइए जैसे आकृति बनाती है: पाठ 1 (लाल) और पाठ 2 (नीला) हर एक एक युक्ति और उसका प्रभाव लाता है, और दोनों एक थीसिस को पोषित करते हैं जो उनकी तुलना करती है। विषयवस्तु का सर्वोच्च अंक स्पष्ट तुलना, दोनों पाठों से प्रासंगिक प्रमाण, कम से कम दो युक्तियाँ और स्पष्ट संगठन माँगता है; तुलना के बिना एक-एक करके हर पाठ का वर्णन बीच में ही रहता है।</p>
      ${essay("Tesis modelo: Aunque Montero encierra a su conductor en el atasco de la ciudad y Ulibarrí suelta a su muchacho en la nieve abierta de Nuevo México, los dos textos muestran que el ser humano se define por su relación con el espacio: la ciudad aísla con su prisa, mientras la naturaleza enseña a soltar lo que se ama.")}`,
    cam: { target: [ST.skill, 1.6, 0], az: -6, el: 20, dist: 46 }, lit: 'thesis', look: {}, scene: 'skill',
    fig: "चार प्रश्न; दो पाठ, एक थीसिस",
  },
];

const now = s => M.cabPhase(M.U(s, 'caballo'));
export const PLATES = {
  southwest: { text: "न्यू मेक्सिको और टेक्सस: Ulibarrí और Rivera के घर।", facts: () => [["Ulibarrí", `Tierra Amarilla, NM, ज. ${M.LIVES.ulibarri[0]}`], ["Rivera", `Crystal City, TX, ज. ${M.LIVES.rivera[0]}`]] },
  spain: { text: "स्पेन, 1975 में फ़्रांको की मृत्यु के बाद: Montero का मैड्रिड।", facts: () => [["Montero", `ज. मैड्रिड, ${M.LIVES.montero}`]] },
  writers: { text: "जहाँ इस इकाई के लेखकों का जन्म हुआ।", facts: () => M.PLACES.map(p => [p.name, p.who]) },
  stream: { text: "प्रवासी धारा: हर वसंत दक्षिण टेक्सस से मध्यपश्चिम के खेतों तक, हर सर्दी में वापसी।", facts: () => [['from', "दक्षिण टेक्सस"], ['to', "आयोवा, मिनेसोटा, मिशिगन"]] },
  sierra: { text: "पृष्ठभूमि: उत्तरी न्यू मेक्सिको के जंगल और मैदान, गर्मियों में हरे, सर्दियों में गहरी बर्फ़ में।", facts: s => [['now', now(s)]] },
  mago: { text: "दंतकथा का सफ़ेद घोड़ा, “Blanco como el olvido”: एक आदर्श जिसका कोई मालिक नहीं हो सकता।", facts: s => [['now', now(s)]] },
  boy: { text: "पंद्रह साल का कथावाचक, जो बड़ा होकर याद कर रहा है। Rivera की पुस्तक की शीर्षक कहानी में, वह लड़का जो कोसता है।", facts: () => [['age', `${M.CAB.boyAge}`]] },
  trail: { text: "वह लंबी सफ़ेद खाई जो पीछा बर्फ़ पर काटता है।", facts: () => [['season', 'winter']] },
  fence: { text: "कँटीले तार की वह बाड़ जिसे घोड़ा रात में तोड़ता है: तार पर सफ़ेद बाल और ख़ून।", facts: () => [['color', "सफ़ेद पर लाल: cromatismo"]] },
  father: { text: "पिता: पकड़ पर गर्वित, अंत में चुप और पास।", facts: () => [['gesture', "अपने बेटे के कंधों पर एक बाँह"]] },
  field: { text: "खेत: धूप में पूरे परिवार के लिए ठेके का काम।", facts: s => [['now', M.tierraU(M.U(s, 'tierra')).morning > 0.5 ? "अगली सुबह" : "दिन की गर्मी"]] },
  sun: { text: "वह सूरज जो पिता को और फिर छोटे भाई को गिरा देता है।", facts: () => [['effect', 'sunstroke']] },
  family: { text: "पिता और छोटा भाई, गर्मी से गिरे हुए; अगली सुबह बेहतर।", facts: s => [['now', M.tierraU(M.U(s, 'tierra')).morning > 0.5 ? 'recovered' : 'ill']] },
  earth: { text: "वह ज़मीन जिसके अपने अभिशाप के बाद फटने का उसे डर है। वह टिकी रहती है।", facts: () => [['belief', "जो ईश्वर को कोसता है, उसे धरती निगल जाती है"]] },
  street: { text: "क्रिसमस की पूर्व-संध्या पर शहर के बीच: भीड़, रोशनियाँ, शोर।", facts: () => [["उसके लिए", "एक डरावनी जगह"]] },
  home: { text: "घर: जहाँ डोन्या मारिया लगभग हमेशा रहती है, और जहाँ उसके बच्चे इंतज़ार करते हैं।", facts: () => [["वह लौटती है", "उपहारों के बिना"]] },
  store: { text: "खिलौनों से भरी एक भीड़ भरी दुकान।", facts: () => [["क्या होता है", "वह बिना दाम चुकाए बाहर निकल जाती है"]] },
  crowd: { text: "भीड़ और शोर जो उसे अभिभूत कर देते हैं।", facts: s => [['density', `${Math.round(100 * M.nbU(M.U(s, 'nochebuena')).crowd)}%`]] },
  maria: { text: "डोन्या मारिया: एक माँ जो थोड़ी अंग्रेज़ी बोलती है और कम ही बाहर जाती है, अपने बच्चों के लिए शहर का सामना करती हुई।", facts: () => [['themes', "marginación, las relaciones familiares"]] },
  guard: { text: "दुकान उसे दरवाज़े पर रोक लेती है; उसका पति समझाने आता है।", facts: () => [["पर आरोप", 'stealing']] },
  road: { text: "किसी कार्यदिवस की सुबह शहर का एक मार्ग, हर लेन ठहरी हुई।", facts: s => [['time', M.hm(M.monteroU(M.U(s, 'montero')).min)]] },
  cars: { text: "बाक़ी चालक: स्तंभ की नज़र में, प्रतिद्वंद्वी और दुश्मन।", facts: () => [['cars', `${3 * M.CARS}`]] },
  driver: { text: "चालक, जिसे “tú” कहकर संबोधित किया गया है: पाठक को स्टीयरिंग के पीछे बिठा दिया जाता है।", facts: () => [['narration', "मध्यम पुरुष, आंतरिक एकालाप"]] },
  light: { text: "लाल बत्ती: “¡Rojjjjo! ¡Rojo de nuevo!”", facts: s => [['now', M.monteroU(M.U(s, 'montero')).green ? 'green' : 'red']] },
  clock: { text: "स्तंभ समय मिनट तक बताता है जबकि कार मुश्किल से हिलती है।", facts: s => [['time', M.hm(M.monteroU(M.U(s, 'montero')).min)]] },
  timeline: { text: `${M.TL.from}–${M.TL.to}: इकाई की कृतियों के वर्ष।`, facts: s => [['year', `${Math.floor(M.tlYear(M.U(s, 'contexts')))}`]] },
  chicano: { text: `चिकानो आंदोलन, ${M.SPANS[0].a}–${M.SPANS[0].b}: नागरिक अधिकार, खेत-मज़दूर, स्कूल, अपना एक साहित्य।`, facts: () => [['works', "Ulibarrí 1964, Rivera 1971"]] },
  transicion: { text: `La Transición, ${M.SPANS[1].a}–${M.SPANS[1].b}: तानाशाही से लोकतंत्र तक।`, facts: () => [['work', "Montero 1982"]] },
  works: { text: "अनिवार्य कृतियाँ, पहले प्रकाशन के वर्ष के अनुसार।", facts: () => M.WORKS.map(w => [w.what, `${w.y}`]) },
  events: { text: "संदर्भ के लिए तीन तिथियाँ।", facts: () => M.EVENTS.map(e => [`${e.y}`, e.what]) },
  frqs: { text: "चार मुक्त-उत्तर प्रश्न, परीक्षा के अंकों में हिस्सेदारी के अनुसार।", facts: () => M.FRQS.map(f => [f.name, `${f.pct}% · ${f.pts} अंक`]) },
  textA: { text: "पाठ 1, अनिवार्य सूची से: एक युक्ति और विषय पर उसका प्रभाव।", facts: () => [['needs', "एक युक्ति, उद्धृत प्रमाण"]] },
  textB: { text: "पाठ 2, सूची में नहीं: एक युक्ति और उसी विषय पर उसका प्रभाव।", facts: () => [['needs', "एक युक्ति, उद्धृत प्रमाण"]] },
  thesis: { text: "थीसिस तुलना करती है: दोनों पाठ विषय को कैसे विकसित करते हैं, समान और भिन्न।", facts: () => [["सर्वोच्च अंक", "स्पष्ट तुलना, 2+ युक्तियाँ"]] },
};
