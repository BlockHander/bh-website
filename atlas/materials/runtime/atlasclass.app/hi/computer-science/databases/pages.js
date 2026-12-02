// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, table and query comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const tbl = (cols, rows, pk = []) => `<table class="data"><tr>${cols.map((c, i) => `<th>${pk.includes(i) ? `<u>${c}</u>` : c}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>`;
const S = M.STUDENTS, C = M.COURSES, T = M.TEACHERS, EN = M.ENROL, F = M.FLAT, G = M.AGG.groups, B = M.BANK, VW = M.VIEW;
const f1 = v => v.toFixed(1), f2 = v => v.toFixed(2);

export const PAGES = [
  {
    kicker: "अध्याय 10 · IB Computer Science", title: "डेटाबेस", sub: "तालिकाएँ, कुंजियाँ, सामान्यीकरण और SQL",
    body: `
      <p class="lede">डेटाबेस हर तथ्य को एक बार, उस तालिका में रखता है जहाँ वह होना चाहिए, और तालिकाओं को कुंजियों से जोड़ता है, ताकि प्रोग्राम सटीक प्रश्न पूछ सके और एक सुसंगत उत्तर पा सके।</p>
      <p>चित्र एक छोटा स्कूल डेटाबेस है, जो पूरे अध्याय में उपयोग होता है: <b>Students</b>, <b>Courses</b>, <b>Teachers</b>, और <b>Enrolments</b>, जो दर्ज करता है कि कौन-सा छात्र कौन-सा पाठ्यक्रम लेता है और ग्रेड (1–7)। एक बार में एक नामांकन, उसकी कुंजियाँ बाकी तालिकाओं में पहुँचती हैं, और जानकारी का पूरा वाक्य चार छोटी पंक्तियों से जोड़कर बनता है।</p>
      <p>यह अध्याय IB Computer Science के विषय A3 के लिए है: डेटाबेस के मूल सिद्धांत (A3.1), डेटाबेस डिज़ाइन (A3.2) और SQL में डेटाबेस प्रोग्रामिंग (A3.3)। अंतिम तीन पृष्ठ, समुच्चयी फ़ंक्शन, व्यू और लेन-देन, केवल HL के लिए हैं। यहाँ का हर डेटा समुच्चय काल्पनिक है।</p>`,
    cam: { target: [ST.title - 0.45, 0.4, 0], az: -8, el: 6, dist: 37 }, lit: 'tlinks', look: {}, scene: 'title',
    fig: "एक विद्यालय का डेटाबेस",
  },
  {
    kicker: "A3.1 · IB Computer Science", title: "डेटाबेस क्यों?", sub: "डेटा, जानकारी, और हर तथ्य की एक प्रति",
    body: `
      <p class="lede"><b>डेटा</b> कच्चे मान हैं (B12, 6, Ms Rao); <b>जानकारी</b> संदर्भ में अर्थ दिया गया डेटा है (“Ms Rao कमरा B12 में पढ़ाती हैं”)। <b>डेटाबेस</b> संबंधित डेटा का संगठित, स्थायी संग्रह है, जिसे <b>डेटाबेस प्रबंधन प्रणाली</b> (DBMS) सँभालती है: वह उसे संचित करती है, क्वेरी का उत्तर देती है, नियम लागू करती है और नियंत्रित करती है कि कौन क्या पढ़ या बदल सकता है।</p>
      <p>चित्र का बायाँ भाग एक <b>फ़्लैट फ़ाइल</b> है: एक चौड़ी तालिका, हर नामांकन की एक पंक्ति। Ms Rao का कमरा उनके पाठ्यक्रमों की हर पंक्ति में, ${F.copies.length} बार, कॉपी है। यह दोहराव <b>डेटा पुनरावृत्ति</b> है। जब वे ${F.newRoom} में जाती हैं, तो जल्दबाज़ी का एक संपादन ${F.edited} प्रतियाँ बदलता है और ${F.missed.length} छोड़ देता है: अब फ़ाइल दो अलग बातें कहती है, <b>डेटा संगति</b> का ह्रास (एक <i>अपडेट विसंगति</i>)।</p>
      <p><b>संबंधपरक डेटाबेस</b> हर तथ्य एक बार संचित करता है। उनका कमरा Teachers की एक पंक्ति में रहता है; उसे बदलना एक अपडेट है, और जिस भी क्वेरी को उसकी ज़रूरत है वह नया मान देखती है।</p>
      <p>लाभ: कम पुनरावृत्ति, DBMS द्वारा लागू संगति और अखंडता, एक साथ कई उपयोगकर्ता, अभिगम अधिकारों से सुरक्षा, और एक क्वेरी भाषा। लागत: डिज़ाइन का प्रयास, चलाने और सँभालने के लिए एक DBMS, और जो बाँटा गया उसे फिर जोड़ने के लिए जॉइन।</p>`,
    cam: { target: [ST.flat - 0.7, 0.4, 0], az: -8, el: 6, dist: 34 }, lit: 'flatcopies', look: {}, scene: 'flat',
    fig: "एक तथ्य, छह प्रतियाँ",
  },
  {
    kicker: "A3.1 · IB Computer Science", title: "तालिकाएँ, रिकॉर्ड और फ़ील्ड", sub: "और प्राथमिक कुंजी",
    body: `
      <p class="lede">संबंधपरक डेटाबेस <b>तालिकाओं</b> (संबंधों) का एक समुच्चय है। हर <b>रिकॉर्ड</b> (पंक्ति, टपल) एक वस्तु है, एक छात्र; हर <b>फ़ील्ड</b> (स्तंभ, गुण) हर रिकॉर्ड का एक गुण है, हर छात्र का नाम।</p>
      ${tbl(S.cols, S.rows, [0])}
      <p><b>प्राइमरी की</b> (रेखांकित) वह फ़ील्ड, या फ़ील्डों का समुच्चय है, जिसका मान ठीक एक रिकॉर्ड की पहचान करता है। वह <b>अद्वितीय</b> और <b>कभी null नहीं</b> (रिक्त नहीं) होनी चाहिए। नाम खराब कुंजी हैं, क्योंकि दो छात्रों का एक ही नाम हो सकता है; उत्पन्न किया गया <code>student_id</code> अच्छी कुंजी है।</p>
      <p>चित्र पहले एक रिकॉर्ड, फिर एक फ़ील्ड, फिर कुंजी को रोशन करता है। अंत में, <code>student_id</code> ${M.DUP[0]} के साथ नई पंक्ति आती है: वह कुंजी पहले से ${M.student(M.DUP[0])[1]} की है, इसलिए DBMS इन्सर्ट अस्वीकार कर देती है। यह <b>इकाई अखंडता</b> है।</p>
      <p><b>कैंडिडेट की</b> कोई भी फ़ील्ड-समुच्चय है जो प्राइमरी की का काम कर सकता है; <b>सेकेंडरी की</b> खोजने या क्रमबद्ध करने के लिए प्रयुक्त फ़ील्ड है जिसका अद्वितीय होना ज़रूरी नहीं (जैसे <code>name</code>)।</p>`,
    cam: { target: [ST.parts - 1.0, 0.4, 0], az: -8, el: 6, dist: 30 }, lit: 'precord', look: {}, scene: 'parts',
    fig: "रिकॉर्ड, फ़ील्ड, कुंजी",
  },
  {
    kicker: "A3.1 · IB Computer Science", title: "विदेशी और संयुक्त कुंजियाँ", sub: "तालिकाएँ एक-दूसरे की ओर कैसे संकेत करती हैं",
    body: `
      <p class="lede"><b>फ़ॉरेन की</b> एक तालिका की वह फ़ील्ड है जिसके मान किसी दूसरी तालिका की प्राइमरी की से मेल खाने चाहिए। इसी से संबंधपरक डेटाबेस पंक्तियों को कॉपी किए बिना जोड़ता है।</p>
      <p>Enrolments में, <code>student_id</code> Students की फ़ॉरेन की है और <code>course_id</code> Courses की। चित्र ${EN.rows.length} नामांकनों से गुज़रता है: हर एक की कुंजियाँ उस एक छात्र और उस एक पाठ्यक्रम तक पहुँचती हैं जिनका वे नाम लेती हैं।</p>
      <p>Enrolments में कोई भी फ़ील्ड अद्वितीय नहीं है: छात्र 101 दो बार आता है, CS ${EN.rows.filter(r => r[1] === 'CS').length} बार। पर <i>जोड़ा</i> (<code>student_id</code>, <code>course_id</code>) अद्वितीय है, इसलिए वही प्राइमरी की है। दो या अधिक फ़ील्डों से बनी कुंजी <b>संयुक्त कुंजी</b> (composite key) है।</p>
      <p><b>संदर्भात्मक अखंडता</b>: हर फ़ॉरेन की मान उस तालिका में प्राइमरी की के रूप में मौजूद होना चाहिए जिसकी ओर वह इंगित करती है। DBMS ऐसे पाठ्यक्रम के लिए नामांकन अस्वीकार करती है जो है ही नहीं, और ऐसे पाठ्यक्रम को हटाना अस्वीकार करती है (या कैस्केड करती है) जिसका नामांकन अब भी नाम ले रहे हों।</p>`,
    cam: { target: [ST.keys - 0.5, 0.5, 0], az: -8, el: 6, dist: 35 }, lit: 'klinks', look: {}, scene: 'keys',
    fig: "संकेत करने वाली कुंजियाँ",
  },
  {
    kicker: "A3.1 · IB Computer Science", title: "संबंध और ER आरेख", sub: "एक-से-एक, एक-से-अनेक, अनेक-से-अनेक",
    body: `
      <p class="lede"><b>इकाई–संबंध आरेख</b> (ERD) हर इकाई (वह वस्तु जिसे डेटाबेस संचित करता है, जो तालिका बन जाती है) को एक बक्से के रूप में और हर संबंध को एक रेखा के रूप में बनाता है, जिसके सिरे दिखाते हैं कि कितने: <b>एक</b> के लिए एक पट्टी, <b>अनेक</b> के लिए कौवे का पंजा।</p>
      <table class="data"><tr><th>संबंध</th><th>प्रकार</th><th>अर्थ</th></tr>${M.REL.map(([a, b, t, m]) => `<tr><td>${a} – ${b}</td><td>${t}</td><td>${m}</td></tr>`).join('')}</table>
      <p>छात्र और पाठ्यक्रम <b>बहु-से-बहु</b> (M:N) हैं: एक छात्र कई पाठ्यक्रम लेता है और एक पाठ्यक्रम में कई छात्र होते हैं। संबंधपरक तालिका इसे सीधे नहीं रख सकती; एक पंक्ति प्रति फ़ील्ड केवल एक फ़ॉरेन की मान रख सकती है। इसलिए चित्र M:N रेखा को एक <b>लिंक इकाई</b> (साहचर्य तालिका), Enrolment, से बदल देता है, जो हर ओर से एक-से-बहु रेखा से जुड़ी है। उसकी कुंजी फ़ॉरेन कुंजियों का जोड़ा है, और जोड़ी के बारे में तथ्यों, जैसे ग्रेड, का वही स्वाभाविक घर है।</p>
      <p>ERD <b>संकल्पनात्मक स्कीमा</b> (डेटा का अर्थ क्या है) का भाग है। <b>तार्किक स्कीमा</b> उसे तालिकाओं, फ़ील्डों, कुंजियों और प्रकारों में बदलती है; <b>भौतिक स्कीमा</b> यह है कि DBMS उन्हें डिस्क पर कैसे संचित करती है (फ़ाइलें, इंडेक्स)।</p>`,
    cam: { target: [ST.erd, 0.2, 0], az: -8, el: 6, dist: 32 }, lit: 'elines', look: {}, scene: 'erd',
    fig: "अनेक-से-अनेक को सुलझाना",
  },
  {
    kicker: "A3.2 · IB Computer Science", title: "डेटा प्रकार और अखंडता", sub: "हर फ़ील्ड का एक प्रकार, हर तालिका के अपने नियम",
    body: `
      <p class="lede">हर फ़ील्ड का एक <b>डेटा प्रकार</b> होता है, जो तय करता है कि वह क्या रख सकती है और कैसे संचित और तुलनीय है। सामान्य SQL प्रकार: संख्याओं के लिए <code>INTEGER</code>, <code>DECIMAL(p, s)</code> या <code>REAL</code>, पाठ के लिए <code>CHAR(n)</code> (निश्चित लंबाई) और <code>VARCHAR(n)</code> (n वर्णों तक), <code>DATE</code>/<code>TIME</code>, और <code>BOOLEAN</code>।</p>
      <p>तालिका अपने नियमों के साथ <b>डेटा परिभाषा भाषा</b> (DDL) में परिभाषित होती है:</p>
      ${code(["CREATE TABLE Enrolments (", "  student_id INTEGER REFERENCES Students(student_id),", "  course_id  CHAR(2) REFERENCES Courses(course_id),", "  grade      INTEGER NOT NULL CHECK (grade BETWEEN 1 AND 7),", "  PRIMARY KEY (student_id, course_id)", ');'])}
      <p>चित्र ${M.TRIES.length} इन्सर्ट आज़माता है। (${M.TRIES[0].row.join(', ')}) हर नियम पर खरा उतरता है। (${M.TRIES[1].row.join(', ')}) <code>CHECK</code> (एक <b>वैधीकरण</b> नियम) में विफल होता है; (${M.TRIES[2].row.join(', ')}) ऐसे पाठ्यक्रम का नाम लेता है जो है ही नहीं (संदर्भात्मक अखंडता); (${M.TRIES[3].row.join(', ')}) <code>INTEGER</code> फ़ील्ड में पाठ डालता है।</p>
      <p><b>डेटा अखंडता</b> यह है कि डेटा सटीक और संगत हो। बाधाएँ इसकी रक्षा करती हैं: प्रकार, <code>NOT NULL</code>, <code>UNIQUE</code>, <code>CHECK</code>, प्राइमरी कुंजियाँ (इकाई अखंडता) और फ़ॉरेन कुंजियाँ (संदर्भात्मक अखंडता)। वैधीकरण जाँचता है कि डेटा उचित है, यह नहीं कि सच है: जिस छात्र ने 6 पाया उसके लिए दर्ज किया गया ग्रेड 5 हर नियम पास कर लेता है।</p>`,
    cam: { target: [ST.types + 0.6, 0.4, 0], az: -8, el: 6, dist: 31 }, lit: 'tnew', look: {}, scene: 'types',
    fig: "नियमों से जाँचे गए प्रविष्टि",
  },
  {
    kicker: "A3.2 · IB Computer Science", title: "प्रथम सामान्य रूप", sub: "प्रति कक्ष एक मान",
    body: `
      <p class="lede"><b>सामान्यीकरण</b> तालिकाओं को पुनरावृत्ति हटाने के लिए, एक-एक कदम (सामान्य रूप) में, व्यवस्थित करता है। हर कदम एक प्रकार की निर्भरता ठीक करता है।</p>
      <p>असामान्यीकृत में, छात्र के पाठ्यक्रम एक कक्ष में सूची के रूप में रहते हैं: Ana के हैं “${M.UNF[0].cs.join(', ')}”। यह <b>दोहराव समूह</b> है। उसे आसानी से खोजा, गिना या हर पाठ्यक्रम पर ग्रेड जोड़ा नहीं जा सकता।</p>
      <p>तालिका <b>प्रथम सामान्य रूप</b> (1NF) में तब होती है जब हर फ़ील्ड एक परमाणुक मान रखे, कोई दोहराव समूह न हो, और हर रिकॉर्ड अद्वितीय हो (उसकी प्राइमरी की हो)। चित्र हर सूची को प्रति पाठ्यक्रम एक पंक्ति में खोलता है: ${M.UNF.length} पंक्तियाँ ${M.NF1.rows.length} बन जाती हैं। अब कोई एक फ़ील्ड अद्वितीय नहीं, इसलिए कुंजी संयुक्त (<code>student_id</code>, <code>course_id</code>) है।</p>
      <p>अगले दो पृष्ठों में प्रयुक्त 1NF तालिका, हर पाठ्यक्रम के शिक्षक और कमरे के साथ:</p>
      ${tbl(M.NF1.cols, M.NF1.rows.slice(0, 4).concat([['…', '…', '…', '…', '…', '…']]), [0, 2])}
      <p>इसमें ${M.NF1.rows.length} पंक्तियाँ × ${M.NF1.cols.length} फ़ील्ड = ${M.NF1.cells} कक्ष हैं, और अब भी बहुत दोहराव: Ana का नाम ${M.nameCopies.nf1} बार, शिक्षक T1 का कमरा ${M.roomCopies.nf1} बार।</p>`,
    cam: { target: [ST.nf1 + 0.6, 0.6, 0], az: -8, el: 6, dist: 30 }, lit: 'unf', look: {}, scene: 'nf1',
    fig: "एक सूची पंक्तियों में खोली गई",
  },
  {
    kicker: "A3.2 · IB Computer Science", title: "द्वितीय सामान्य रूप", sub: "हर फ़ील्ड पूरी कुंजी पर निर्भर करता है",
    body: `
      <p class="lede">तालिका <b>द्वितीय सामान्य रूप</b> (2NF) में तब होती है जब वह 1NF में हो और हर गैर-कुंजी फ़ील्ड <b>पूरी</b> प्राइमरी की पर निर्भर हो, केवल उसके एक भाग पर नहीं। केवल संयुक्त कुंजी के भाग हो सकते हैं, इसलिए एक-फ़ील्ड कुंजी वाली 1NF तालिका पहले से 2NF में है।</p>
      <p>1NF तालिका में कुंजी (<code>student_id</code>, <code>course_id</code>) है। हर गैर-कुंजी फ़ील्ड जाँचें:</p>
      <table class="data"><tr><th>फ़ील्ड</th><th>किस पर निर्भर</th><th>इसलिए</th></tr>
        <tr><td>name</td><td>अकेले student_id</td><td>आंशिक: Students में जाती है</td></tr>
        <tr><td>teacher_id, room</td><td>अकेले course_id</td><td>आंशिक: Courses में जाती हैं</td></tr>
        <tr><td>grade</td><td>दोनों</td><td>Enrolments में रहती है</td></tr></table>
      <p>चित्र हर कक्ष को उसकी नई तालिका में भेजता है, और प्रतियाँ विलीन हो जाती हैं: Students में ${M.NF2.students.length} पंक्तियाँ हैं, Courses में ${M.NF2.courses.length}, Enrolments में ${M.NF2.enrol.length} रहती हैं। Ana का नाम ${M.nameCopies.nf1} बार के बजाय ${M.nameCopies.nf2} बार संचित है; T1 का कमरा ${M.roomCopies.nf1} बार के बजाय ${M.roomCopies.nf2} बार।</p>
      <p>इस तरह बाँटना <b>हानिरहित</b> है: तीनों तालिकाओं को उनकी कुंजियों पर जोड़ने से मूल की हर पंक्ति वापस मिल जाती है।</p>`,
    cam: { target: [ST.nf2, 0.6, 0], az: -8, el: 6, dist: 34 }, lit: 'nf2', look: {}, scene: 'nf2',
    fig: "आंशिक निर्भरताएँ हटाई गईं",
  },
  {
    kicker: "A3.2 · IB Computer Science", title: "तृतीय सामान्य रूप", sub: "कोई फ़ील्ड किसी दूसरी गैर-कुंजी फ़ील्ड पर निर्भर नहीं",
    body: `
      <p class="lede">तालिका <b>तृतीय सामान्य रूप</b> (3NF) में तब होती है जब वह 2NF में हो और उसमें कोई <b>संक्रामी निर्भरता</b> न हो: कोई गैर-कुंजी फ़ील्ड किसी दूसरी गैर-कुंजी फ़ील्ड पर निर्भर न हो। अनौपचारिक रूप से, हर गैर-कुंजी फ़ील्ड “कुंजी, पूरी कुंजी, और कुंजी के सिवा कुछ नहीं” पर निर्भर होती है।</p>
      <p>2NF के बाद Courses में अब भी एक है: <code>course_id</code> → <code>teacher_id</code> → <code>room</code>। कमरा शिक्षक का होता है, पाठ्यक्रम का नहीं, इसलिए T1 का कमरा उसके हर पढ़ाए पाठ्यक्रम के लिए एक बार संचित है (${M.roomCopies.nf2} बार)। चित्र <code>room</code> को <code>teacher_id</code> से कुंजीबद्ध नई Teachers तालिका में ले जाता है, और teacher_id Courses में फ़ॉरेन की के रूप में रहती है। T1 का कमरा अब ${M.roomCopies.nf3} बार संचित है।</p>
      <p>परिणाम, 3NF में:</p>
      ${tbl(['student_id', 'name'], M.NF2.students.slice(0, 2).concat([['…', '…']]), [0])}
      ${tbl(['course_id', 'teacher_id'], M.NF3.courses, [0])}
      ${tbl(['teacher_id', 'room'], M.NF3.teachers, [0])}
      <p>साथ में Enrolments (<u>student_id</u>, <u>course_id</u>, grade)। <b>अनसामान्यीकरण</b> जानबूझकर एक कदम पीछे जाता है, महँगे जॉइन से बचने के लिए प्रति संचित करता है, पढ़ने-प्रधान प्रणाली (रिपोर्ट या डेटा वेयरहाउस) में, प्रतियों को संगत रखने की कीमत पर।</p>`,
    cam: { target: [ST.nf3, 0.9, 0], az: -8, el: 6, dist: 27 }, lit: 'nf3', look: {}, scene: 'nf3',
    fig: "एक संक्रामी निर्भरता हटाई गई",
  },
  {
    kicker: "A3.3 · IB Computer Science", title: "SELECT, WHERE, ORDER BY", sub: "तालिका से एक प्रश्न पूछना",
    body: `
      <p class="lede"><b>SQL</b> (Structured Query Language) में एक <b>DDL</b> भाग है, जो संरचना परिभाषित करता है (<code>CREATE</code>, <code>ALTER</code>, <code>DROP</code>), और एक <b>DML</b> भाग, जो डेटा की क्वेरी करता और उसे बदलता है (<code>SELECT</code>, <code>INSERT</code>, <code>UPDATE</code>, <code>DELETE</code>)।</p>
      ${code(M.SELECT)}
      <p><code>FROM</code> तालिका का नाम देता है; <code>WHERE</code> केवल वे पंक्तियाँ रखता है जिनके लिए शर्त सत्य है; <code>SELECT</code> लौटाई जाने वाली फ़ील्डें सूचीबद्ध करता है; <code>ORDER BY … DESC</code> उन्हें क्रमबद्ध करता है, सबसे ऊँची पहले (<code>ASC</code>, डिफ़ॉल्ट, सबसे नीची पहले)। चित्र सभी ${EN.rows.length} पंक्तियाँ जाँचता है; ${M.SELECT.out.length} उत्तीर्ण होती हैं और क्रमबद्ध निकलती हैं:</p>
      ${tbl(['student_id', 'grade'], M.SELECT.out)}
      <p>शर्तें <code>AND</code>, <code>OR</code>, <code>NOT</code> से जुड़ती हैं, और <code>=</code>, <code>&lt;&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>BETWEEN</code>, <code>IN (…)</code> और <code>LIKE</code> से तुलना करती हैं (किसी भी वर्ण-क्रम के लिए <code>%</code> के साथ: <code>name LIKE 'C%'</code>)। <code>SELECT *</code> हर फ़ील्ड लौटाता है; <code>SELECT DISTINCT</code> दोहरी पंक्तियाँ हटा देता है।</p>
      <p>Python से, मानक <code>sqlite3</code> मॉड्यूल के साथ (<code>?</code> प्लेसहोल्डर मान को SQL पाठ से बाहर रखता है, जो SQL इंजेक्शन रोकता है):</p>
      ${code(M.PY)}
      <p>Java में वही क्वेरी JDBC से चलती है, <code>PreparedStatement</code> और उसके <code>setString(1, "CS")</code> के साथ, और पंक्तियाँ <code>ResultSet</code> से पढ़ी जाती हैं।</p>`,
    cam: { target: [ST.select - 1.4, 1.0, 0], az: -6, el: 4, dist: 34 }, lit: 'sresult', look: {}, scene: 'select',
    fig: "क्वेरी से गुज़रती पंक्तियाँ",
  },
  {
    kicker: "A3.3 · IB Computer Science", title: "तालिकाओं को जोड़ना (JOIN)", sub: "फ़ॉरेन की को उसकी प्राइमरी की से मिलाना",
    body: `
      <p class="lede">सामान्यीकृत डेटा तालिकाओं में बँटा होता है; <b>जॉइन</b> उसे एक क्वेरी के लिए फिर जोड़ता है, उन पंक्तियों का मेल कराके जिनकी कुंजियाँ बराबर हैं।</p>
      ${code(M.JOIN)}
      <p>CS में हर नामांकन के लिए, DBMS वह छात्र ढूँढती है जिसका <code>student_id</code> नामांकन के बराबर है, और दोनों की फ़ील्डों से एक परिणाम पंक्ति बनाती है। चित्र हर मेल खींचता है:</p>
      ${tbl(['name', 'grade'], M.JOIN.out)}
      <p>जब दोनों तालिकाओं में उस नाम की फ़ील्ड हो तो फ़ील्ड <code>Table.field</code> लिखी जाती है। यह <b>इनर जॉइन</b> है: जिन पंक्तियों का दूसरी ओर कोई मेल नहीं (CS में नामांकन-रहित छात्र) वे छूट जाती हैं।</p>
      <p>वही परिणाम <code>FROM</code> में दोनों तालिकाओं और <code>WHERE</code> में मेल के साथ लिखा जा सकता है: <code>FROM Students, Enrolments WHERE Students.student_id = Enrolments.student_id AND …</code>। मिलान की शर्त भूलने से हर पंक्ति हर पंक्ति से जुड़ जाती है: ${S.rows.length} × ${EN.rows.length} = ${S.rows.length * EN.rows.length} पंक्तियाँ, लगभग सभी अर्थहीन।</p>`,
    cam: { target: [ST.join - 1.4, 1.2, 0], az: -6, el: 4, dist: 35 }, lit: 'jresult', look: {}, scene: 'join',
    fig: "एक JOIN, मिलान-दर-मिलान",
  },
  {
    kicker: "A3.3 · IB Computer Science", title: "INSERT, UPDATE, DELETE", sub: "डेटा बदलना",
    body: `
      <p class="lede">तीन DML कथन तालिका की अंतर्वस्तु बदलते हैं। चित्र उन्हें Students पर बारी-बारी चलाता है:</p>
      ${code(M.DML)}
      <p><code>INSERT INTO … VALUES (…)</code> एक पंक्ति जोड़ता है (${S.rows.length} पंक्तियाँ ${M.DML.rowsAfter[0]} बन जाती हैं); मान हर बाधा को पूरा करने चाहिए। <code>UPDATE … SET … WHERE</code> <code>WHERE</code> से मेल खाने वाली हर पंक्ति की फ़ील्डें बदलता है: यहाँ, एक। <code>DELETE FROM … WHERE</code> हर मेल खाती पंक्ति हटाता है (${M.DML.rowsAfter[2]} पर वापस)।</p>
      <p><code>WHERE</code> ही ख़तरनाक हिस्सा है। बिना <code>WHERE</code> का <code>UPDATE Students SET year = 12;</code> सभी ${S.rows.length + 1} पंक्तियाँ बदल देता है, और <code>DELETE FROM Students;</code> तालिका खाली कर देता है। प्राइमरी की पर मिलान ठीक एक पंक्ति बदलता है।</p>
      <p>जिस छात्र के नामांकन अब भी हैं उसे हटाने से फ़ॉरेन कुंजियाँ शून्य की ओर इंगित करतीं; संदर्भात्मक अखंडता DBMS से इसे अस्वीकार कराती है, या, यदि कुंजी <code>ON DELETE CASCADE</code> घोषित हो, तो नामांकन भी हटवा देती है।</p>`,
    cam: { target: [ST.dml - 1.0, 1.0, 0], az: -6, el: 4, dist: 33 }, lit: 'dnew', look: {}, scene: 'dml',
    fig: "एक पंक्ति जोड़ी, बदली, हटाई गई",
  },
  {
    kicker: "A3.3 · IB Computer Science HL", title: "समुच्चय फलन", sub: "COUNT, SUM, AVG, GROUP BY, HAVING",
    body: `
      <p class="lede"><b>समुच्चयी फ़ंक्शन</b> अनेक पंक्तियों को एक मान में घटाता है: <code>COUNT</code>, <code>SUM</code>, <code>AVG</code>, <code>MAX</code>, <code>MIN</code>। पूरे Enrolments पर <code>COUNT(*)</code> ${M.AGG.all.count} है, <code>SUM(grade)</code> ${M.AGG.all.sum} और <code>AVG(grade)</code> ${f2(M.AGG.all.avg)}।</p>
      ${code(M.AGG)}
      <p><code>GROUP BY course_id</code> पंक्तियों को प्रति पाठ्यक्रम एक समूह में छाँटता है; फिर हर समुच्चयी प्रति समूह गणित होता है, जिससे हर एक की एक सारांश पंक्ति मिलती है। <code>HAVING</code> समुच्चयन के बाद <i>समूहों</i> को छानता है, जैसे <code>WHERE</code> उससे पहले <i>पंक्तियों</i> को छानता है।</p>
      <table class="data"><tr><th>course_id</th><th>ग्रेड</th><th>COUNT(*)</th><th>SUM</th><th>AVG(grade)</th><th>HAVING COUNT(*) ≥ ${M.AGG.min}</th></tr>
        ${G.map(g => `<tr><td>${g.c}</td><td>${g.grades.join(', ')}</td><td>${g.count}</td><td>${g.sum}</td><td>${f2(g.avg)}</td><td>${g.keep ? 'kept' : 'dropped'}</td></tr>`).join('')}</table>
      <p>इसलिए क्वेरी ${M.AGG.out.length} पंक्तियाँ लौटाती है। समुच्चयी पर शर्त (<code>COUNT(*) &gt;= 3</code>) <code>WHERE</code> में नहीं जा सकती, क्योंकि <code>WHERE</code> के चलते समय समूह अभी हैं ही नहीं।</p>`,
    cam: { target: [ST.agg - 0.4, 1.0, 0], az: -6, el: 4, dist: 35 }, lit: 'agroups', look: {}, scene: 'agg',
    fig: "समूहित और संक्षेपित पंक्तियाँ",
  },
  {
    kicker: "A3.3 · IB Computer Science HL", title: 'Views', sub: "एक सहेजी गई क्वेरी जो तालिका जैसी दिखती है",
    body: `
      <p class="lede"><b>व्यू</b> एक नामित, संचित क्वेरी है। इसे तालिका की तरह पढ़ा जाता है, पर यह अपनी कोई पंक्ति संचित नहीं करता: हर बार उपयोग होने पर DBMS उसकी क्वेरी आधार तालिकाओं पर चलाती है।</p>
      ${code(M.VIEW)}
      <p>इसके बाद, <code>SELECT * FROM CSGrades ORDER BY grade DESC;</code> तालिका पर क्वेरी की तरह काम करता है। चित्र में, आधार तालिका में Fay का ग्रेड बदला जाता है, ${VW.from} से ${VW.to}; व्यू, क्योंकि वह क्वेरी है, अगली बार पढ़े जाने पर ${VW.to} दिखाता है। कुछ कॉपी करने या तालमेल में रखने की ज़रूरत नहीं।</p>
      <p>व्यू इसलिए प्रयुक्त होते हैं कि:</p>
      <ul><li>कई उपयोगकर्ताओं को चाहिए ऐसा जटिल जॉइन एक नाम में <b>सरल</b> हो जाए;</li>
        <li>डेटा <b>सुरक्षित</b> हो: उपयोगकर्ता को तालिकाओं के बजाय व्यू की पहुँच दी जा सकती है, इसलिए वे ${VW.cols} चुनी हुई फ़ील्डें और केवल CS की पंक्तियाँ देखते हैं, बाकी ${VW.hidden} फ़ील्डें कभी नहीं;</li>
        <li>नीचे की तालिकाओं का पुनर्गठन होने पर <b>प्रोग्राम चलते रहें</b>।</li></ul>
      <p><b>मटीरियलाइज़्ड व्यू</b> अपना परिणाम गति के लिए संचित करता है, और आधार डेटा बदलने पर उसे ताज़ा करना पड़ता है।</p>`,
    cam: { target: [ST.view - 1.4, 1.0, 0], az: -6, el: 4, dist: 34 }, lit: 'vview', look: {}, scene: 'view',
    fig: "व्यू अपनी आधार तालिका का अनुसरण करता है",
  },
  {
    kicker: "A3.3 · IB Computer Science HL", title: "लेन-देन और ACID", sub: "पूरा का पूरा, या बिल्कुल नहीं",
    body: `
      <p class="lede"><b>लेन-देन</b> (transaction) संचालनों का ऐसा समूह है जिसे DBMS एक इकाई मानता है। खाता A से खाता B में ${B.x} भेजना दो अद्यतन (update) हैं; अगर यह आधा ही हो जाए, तो पैसा गायब हो जाता है।</p>
      ${code(M.TXN)}
      <p>आकृति की पहली बार की चाल में डेबिट के बाद सिस्टम क्रैश हो जाता है। DBMS <b>रोलबैक</b> करता है: A वापस ${B.a} पर लौट आता है, मानो कुछ हुआ ही न हो। दूसरी चाल में दोनों अद्यतन पूरे होते हैं और <code>COMMIT</code> उन्हें स्थायी बना देता है: A ${B.a - B.x}, B ${B.b + B.x}। कुल योग पहले और बाद में ${B.total} रहता है; केवल अधूरे लेन-देन के भीतर वह ${B.total - B.x} होता है।</p>
      <p>लेन-देन चार गुणों की गारंटी देते हैं, जिन्हें <b>ACID</b> कहते हैं:</p>
      <table class="data"><tr><th>गुण</th><th>अर्थ</th></tr>
        <tr><td>परमाणुकता (Atomicity)</td><td>लेन-देन पूरा होता है, या बिल्कुल नहीं होता (रोलबैक अधूरे लेन-देन को पलट देता है)</td></tr>
        <tr><td>संगति (Consistency)</td><td>यह डेटाबेस को एक वैध अवस्था से दूसरी वैध अवस्था में ले जाता है; इसके बाद हर बाध्यता (constraint) पूरी रहती है</td></tr>
        <tr><td>पृथक्करण (Isolation)</td><td>एक साथ चल रहे लेन-देन एक-दूसरे के अधूरे बदलाव नहीं देखते; नतीजा ऐसा होता है मानो वे एक-एक करके चले हों</td></tr>
        <tr><td>स्थायित्व (Durability)</td><td>कमिट होने के बाद बदलाव क्रैश या बिजली जाने पर भी बना रहता है (वह पहले डिस्क पर लॉग में लिखा जाता है)</td></tr></table>
      <p>पृथक्करण <b>लॉक</b> से लागू किया जाता है: आख़िरी सीट बुक करते दो क्लर्क, दोनों सफल नहीं होने चाहिए। इसके बिना एक लेन-देन का अद्यतन दूसरे का अद्यतन मिटा सकता है (खोया हुआ अद्यतन, lost update)।</p>`,
    cam: { target: [ST.acid - 1.6, 1.4, 0], az: -6, el: 4, dist: 31 }, lit: 'achunk', look: {}, scene: 'acid',
    fig: "एक अंतरण, पहले वापस लिया गया, फिर पूर्ण किया गया",
  },
];

const enrolOf = s => EN.rows[M.keysAt(M.U(s, 'title')).i];
export const PLATES = {
  tstudents: { text: "प्रति विद्यार्थी एक पंक्ति। student_id प्राथमिक कुंजी है: दो विद्यार्थियों की यह एक जैसी नहीं होती।", facts: () => [['rows', S.rows.length], ['fields', S.cols.join(', ')]] },
  tenrol: { text: "प्रति विद्यार्थी, प्रति पाठ्यक्रम एक पंक्ति। इसमें दो विदेशी कुंजियाँ और ग्रेड हैं; ग्रेड वह एकमात्र तथ्य है जो इस जोड़ी का है।", facts: s => { const e = enrolOf(s); return [['rows', EN.rows.length], ["यह पंक्ति", `(${e[0]}, ${e[1]}, ${e[2]})`]]; } },
  tcourses: { text: "प्रति पाठ्यक्रम एक पंक्ति; teacher_id, Teachers की ओर जाने वाली विदेशी कुंजी है।", facts: () => [['rows', C.rows.length]] },
  tteachers: { text: "प्रति शिक्षक एक पंक्ति। हर कमरा यहीं रखा जाता है, और कहीं नहीं।", facts: () => [['rows', T.rows.length]] },
  tlinks: { text: "विदेशी कुंजी में दूसरी तालिका की प्राथमिक कुंजी का मान होता है। कुंजियों का अनुसरण करने पर छोटी पंक्तियों से पूरी तस्वीर फिर बन जाती है।", facts: s => { const e = enrolOf(s), c = M.course(e[1]); return [['student', M.student(e[0])[1]], ['course', c[1]], ['teacher', M.teacher(c[2])[1]]]; } },
  flatfile: { text: "समतल फ़ाइल (flat file): एक ही तालिका में सब कुछ है, इसलिए शिक्षकों के तथ्य हर उस पंक्ति में दोहराए जाते हैं जिसमें उनका ज़िक्र है।", facts: () => [['rows', F.rows.length], ["एक कमरे की प्रतियाँ", F.copies.length]] },
  flatcopies: { text: `${F.t} के हर पाठ्यक्रम की पंक्ति में उनका कमरा दोहराया गया है। उसे बदलें, तो हर प्रति बदलनी पड़ती है।`, facts: s => { const a = M.flatAt(M.U(s, 'flat')); return [['copies', F.copies.length], ['updated', Math.min(F.edited, Math.floor(a.done + 1e-9))], ['missed', a.clash > 0.5 ? F.missed.length : 0]]; } },
  flatrel: { text: "संबंधपरक (relational) डिज़ाइन में कमरा केवल एक बार, Teachers में रखा जाता है। एक अद्यतन, और कुछ भी असंगत नहीं बचता।", facts: () => [["कमरे की प्रतियाँ", 1]] },
  ptable: { text: "एक तालिका (संबंध, relation): रिकॉर्ड पंक्तियों के रूप में, फ़ील्ड स्तंभों के रूप में। रेखांकित फ़ील्ड प्राथमिक कुंजी है।", facts: () => [['records', S.rows.length], ['fields', S.cols.length], ["प्राथमिक कुंजी", 'student_id']] },
  precord: { text: "रिकॉर्ड एक पंक्ति है; फ़ील्ड एक स्तंभ है; प्राथमिक कुंजी हर रिकॉर्ड की पहचान कराती है।", facts: s => { const a = M.partsAt(M.U(s, 'parts')); return [['showing', ["एक रिकॉर्ड", "एक खेत", "प्राथमिक कुंजी", "अस्वीकृत प्रविष्टि"][a.k]]]; } },
  pnew: { text: `एक इन्सर्ट, जिसकी कुंजी ${M.DUP[0]} पहले से उपयोग में है। प्राथमिक कुंजी अद्वितीय होनी चाहिए, इसलिए DBMS इसे अस्वीकार कर देता है।`, facts: () => [["नई पंक्ति", M.DUP.join(', ')], ["कुंजी पहले से इसके पास है", M.student(M.DUP[0])[1]]] },
  kstudents: { text: "वह तालिका जिसकी ओर student_id विदेशी कुंजी इशारा करती है।", facts: () => [["प्राथमिक कुंजी", 'student_id']] },
  kenrol: { text: "दो विदेशी कुंजियाँ, और मिलकर वे संयुक्त प्राथमिक कुंजी बनाती हैं: कोई जोड़ी दो बार नहीं आती।", facts: s => { const e = EN.rows[M.keysAt(M.U(s, 'keys')).i]; return [['key', `(${e[0]}, ${e[1]})`], ["विशिष्ट जोड़े", new Set(EN.rows.map(r => `${r[0]}${r[1]}`)).size], ['rows', EN.rows.length]]; } },
  kcourses: { text: "वह तालिका जिसकी ओर course_id विदेशी कुंजी इशारा करती है।", facts: () => [["प्राथमिक कुंजी", 'course_id']] },
  klinks: { text: "हर विदेशी कुंजी का मान किसी मौजूदा प्राथमिक कुंजी से मेल खाना चाहिए: संदर्भात्मक अखंडता (referential integrity)।", facts: s => { const e = EN.rows[M.keysAt(M.U(s, 'keys')).i]; return [['student_id', `${e[0]} → ${M.student(e[0])[1]}`], ['course_id', `${e[1]} → ${M.course(e[1])[1]}`]]; } },
  estudent: { text: "एक इकाई: तालिका Students बनती है।", facts: () => [['attributes', S.cols.join(', ')]] },
  ecourse: { text: "एक इकाई: तालिका Courses बनती है।", facts: () => [['attributes', C.cols.join(', ')]] },
  eenrol: { text: "एक कड़ी (साहचर्य, associative) इकाई। यह एक बहु-से-बहु संबंध को दो एक-से-बहु संबंधों में बदल देती है।", facts: () => [['key', "(student_id, course_id)"], ["यहाँ पंक्तियाँ", EN.rows.length]] },
  eteacher: { text: "एक इकाई (entity): एक शिक्षक कई पाठ्यक्रम पढ़ाता है।", facts: () => [['attributes', T.cols.join(', ')]] },
  elocker: { text: "एक-से-एक संबंध: हर विद्यार्थी का एक लॉकर और हर लॉकर का एक विद्यार्थी।", facts: () => [['relationship', '1:1']] },
  elines: { text: "संबंध रेखाएँ। छड़ का निशान \"एक\" वाला सिरा बताता है, कौए का पंजा \"बहु\" वाला सिरा।", facts: s => [['Student–Course', M.erdAt(M.U(s, 'erd')).split > 0.5 ? "Enrolment द्वारा सुलझाया गया" : 'M:N'], ['Teacher–Course', '1:M']] },
  ttable: { text: "स्कीमा हर फ़ील्ड को एक प्रकार देती है और तालिका को उसकी बाध्यताएँ।", facts: () => M.TYPES.map(([f, t, c]) => [f, `${t}, ${c}`]) },
  tnew: { text: "हर इन्सर्ट को संग्रहित करने से पहले हर नियम के विरुद्ध जाँचा जाता है।", facts: s => { const t = M.TRIES[M.typesAt(M.U(s, 'types')).k]; return [['row', t.row.join(', ')], ['result', t.why]]; } },
  unf: { text: "एक कक्ष (cell) के भीतर सूची दोहराव वाला समूह (repeating group) है। 1NF हर मान को उसकी अपनी पंक्ति देता है।", facts: s => M.nf1At(M.U(s, 'nf1')).split > 0.5 ? [['rows', M.NF1.rows.length], ['key', "(student_id, course_id)"]] : [['rows', M.UNF.length], ["एक कक्ष में पाठ्यक्रम", "एक सूची"]] },
  nf2: { text: "जो फ़ील्ड संयुक्त कुंजी के केवल एक भाग पर निर्भर हैं, वे उसी भाग की कुंजी वाली तालिका में चले जाते हैं। प्रतियाँ विलय हो जाती हैं।", facts: () => [["विद्यार्थी", `${M.NF2.students.length} rows`], ["Enrolments", `${M.NF2.enrol.length} rows`], ["Courses", `${M.NF2.courses.length} rows`], ["Ana के नाम की प्रतियाँ", `${M.nameCopies.nf1} → ${M.nameCopies.nf2}`]] },
  nf3: { text: "room, teacher_id पर निर्भर है, जो कुंजी नहीं है: यह संक्रमणीय निर्भरता (transitive dependency) है। वह Teachers में चला जाता है।", facts: () => [["T1 के कमरे की प्रतियाँ", `${M.roomCopies.nf2} → ${M.roomCopies.nf3}`]] },
  sscan: { text: "WHERE हर पंक्ति को जाँचता है; केवल वही पंक्तियाँ आगे जाती हैं जिनमें शर्त सत्य है।", facts: s => { const a = M.selectAt(M.U(s, 'select')); return [["जाँची गई पंक्तियाँ", Math.min(EN.rows.length, Math.floor(a.scan))], ['passing', M.SELECT.pass.slice(0, Math.floor(a.scan)).filter(Boolean).length]]; } },
  sresult: { text: "परिणाम समुच्चय: उत्तीर्ण पंक्तियों के चुने हुए फ़ील्ड, ORDER BY के अनुसार क्रमित।", facts: () => [['rows', M.SELECT.out.length], ['first', M.SELECT.out[0].join(', ')]] },
  jstudents: { text: "वे पंक्तियाँ जिन तक जॉइन प्राथमिक कुंजी के सहारे पहुँचता है।", facts: () => [['rows', S.rows.length]] },
  jenrol: { text: "CS के नामांकन, हर एक के साथ मिलान के लिए student_id।", facts: () => [["CS पंक्तियाँ", M.JOIN.pairs.length]] },
  jresult: { text: "हर परिणाम पंक्ति एक विद्यार्थी के नाम को उसी विद्यार्थी के CS ग्रेड से जोड़ती है।", facts: s => [["अब तक की पंक्तियाँ", M.joinAt(M.U(s, 'join')).done]] },
  dtable: { text: "जिस तालिका को बदला जा रहा है।", facts: s => { const a = M.dmlAt(M.U(s, 'dml')); return [['rows', a.k < 2 || a.ins > 0.5 ? S.rows.length + 1 : S.rows.length]]; } },
  dnew: { text: "वह पंक्ति जो INSERT से जोड़ी गई, UPDATE से बदली गई और DELETE से हटाई गई।", facts: s => { const a = M.dmlAt(M.U(s, 'dml')); return [['statement', ['INSERT', 'UPDATE', 'DELETE'][a.k]], ['year', a.year]]; } },
  atable: { text: "जिन पंक्तियों को समूहित करना है।", facts: () => [['rows', EN.rows.length], ["कुल मिलाकर AVG(grade)", f2(M.AGG.all.avg)]] },
  agroups: { text: "प्रति पाठ्यक्रम एक समूह; हर समूह समेकनों (aggregates) की एक पंक्ति में सिमट जाता है। HAVING उन समूहों को हटा देता है जो उसकी जाँच में विफल होते हैं।", facts: () => G.map(g => [g.c, `संख्या ${g.count}, औसत ${f2(g.avg)}${g.keep ? '' : ' (dropped)'}`]) },
  vbase: { text: "आधार तालिका (base table): जहाँ पंक्तियाँ वास्तव में संग्रहित होती हैं।", facts: s => [["Fay का CS ग्रेड", M.viewAt(M.U(s, 'view')).base]] },
  vview: { text: "व्यू (view) केवल अपनी क्वेरी संग्रहित करता है। उसे पढ़ने पर क्वेरी चलती है, इसलिए वह हमेशा आधार तालिका को वैसा ही दिखाता है जैसी वह अभी है।", facts: s => [["व्यू में Fay का ग्रेड", M.viewAt(M.U(s, 'view')).view], ["संग्रहित पंक्तियाँ", 0]] },
  aacct: { text: "दो खाते। स्थानांतरण दोनों को बदले या किसी को नहीं।", facts: s => { const a = M.acidAt(M.U(s, 'acid')); return [['A', a.a], ['B', a.b], ['total', a.a + a.b]]; } },
  achunk: { text: `पारगमन में ${B.x}। COMMIT तक बदलाव को रोलबैक किया जा सकता है।`, facts: s => { const a = M.acidAt(M.U(s, 'acid')); return [['run', a.h ? 'committed' : "वापस लिया गया"], ['amount', B.x]]; } },
};
