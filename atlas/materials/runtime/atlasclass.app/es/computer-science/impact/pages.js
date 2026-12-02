// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Every innovation, place, data set and person is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const n0 = v => v.toLocaleString('en-US');
const pc = v => `${Math.round(v * 100)}%`;
const S = M.SHARE, C = M.CROWD;
const [V0, V1, V2] = M.PLACES;
const bySeen = M.EFFECTS.filter(e => e.ring === 2);

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Impacto del cómputo", sub: "efectos, acceso, sesgo, ley y seguridad",
    body: `
      <p class="lede">Las innovaciones computacionales se crean con un propósito. Las usan otras personas que sus creadores nunca conocieron, con efectos que nadie planeó.</p>
      <p>La figura muestra una protección que hace que Internet sea lo bastante seguro para usarlo en la banca y la medicina: el <b>cifrado de clave pública</b>. El receptor reparte un candado abierto (azul), su <b>clave pública</b>. Cualquiera puede cerrarlo sobre un mensaje, pero solo la <b>clave privada</b> del receptor (roja) lo abre. Quien espía en la red ve pasar la caja y lee solo texto revuelto: <code>${M.MSG.cipher}</code>.</p>
      <p>Este capítulo es la Gran Idea ${M.EXAM.big} de AP Computer Science Principles, <b>Impacto de la computación</b>: ${M.EXAM.weight} de las ${M.EXAM.mcq} preguntas de opción múltiple del examen. Trata de cómo una innovación puede ayudar y dañar (5.1), quién tiene acceso a la computación (5.2), el sesgo (5.3), la solución de problemas a gran escala con muchas personas (5.4), la ley y la ética del material digital (5.5) y cómo mantener seguros los datos y los dispositivos (5.6).</p>
      <p>Cinco de las preguntas del examen vienen en un conjunto sobre un texto que describe una innovación computacional: qué hace, los datos que usa y sus efectos. Todas las innovaciones de este capítulo son hipotéticas, creadas para mostrar una idea.</p>`,
    cam: { target: [ST.pk, 0.5, 0], az: -8, el: 8, dist: 42 }, lit: 'pubkey', look: {}, scene: 'pk',
    fig: "Una caja cerrada, una clave pública y una clave privada",
  },
  {
    kicker: '5.1', title: "Efectos beneficiosos y dañinos", sub: "un efecto, dos puntos de vista",
    body: `
      <p class="lede"><b>Las personas crean innovaciones computacionales</b>, y la manera en que las personas realizan sus tareas cambia para aprovecharlas.</p>
      <p>La figura sigue una app de navegación hipotética. Su propósito, el anillo interior, es ${M.EFFECTS[0].text}. En el siguiente anillo cambia cómo las personas hacen las tareas: las empresas de reparto planean sus rutas con ella y los conductores dejan de aprenderse las calles.</p>
      <p>El anillo exterior contiene los efectos que nadie planeó. <b>No todos los efectos de una innovación computacional se anticipan de antemano.</b> La app envía ${bySeen[0].text.replace('traffic routed', 'traffic')}; registra a dónde van los teléfonos; sus datos de tráfico resultan útiles para los planificadores urbanos.</p>
      <p><b>Un solo efecto puede verse como beneficioso y dañino a la vez</b>, por personas distintas o incluso por la misma persona. El tráfico desviado por una calle tranquila es un viaje más corto para el conductor y ruido para quienes viven ahí (los cuadros mitad rojos, mitad azules). Un conductor que deja de aprenderse las calles ahorra esfuerzo, y se pierde cuando se apaga el teléfono.</p>
      <p>Los avances en computación también han generado y aumentado la <b>creatividad en otros campos</b>, como la medicina, la ingeniería, las comunicaciones y las artes: nuevos instrumentos, nuevos tipos de imágenes, nuevas formas de modelar un diseño antes de construirlo.</p>`,
    cam: { target: [ST.fx, 0, 0.6], az: -6, el: 28, dist: 48 }, lit: 'effects', look: {}, scene: 'fx',
    fig: "Efectos que se extienden desde una app",
  },
  {
    kicker: '5.1', title: "Más allá del propósito original", sub: "usos que nadie planeó",
    body: `
      <p class="lede">Las innovaciones computacionales pueden usarse de maneras que sus creadores no habían previsto originalmente.</p>
      <p>El CED da tres ejemplos. La <b>World Wide Web</b> se concibió originalmente solo para el intercambio rápido y fácil de información dentro de la comunidad científica. La <b>publicidad dirigida</b> ayuda a las empresas, pero puede usarse mal tanto a nivel individual como agregado. El <b>aprendizaje automático y la minería de datos</b> han permitido innovar en la medicina, los negocios y la ciencia, pero la información descubierta de esta manera también se ha usado para discriminar a grupos de personas.</p>
      <p>El <b>uso compartido rápido</b> de un programa, o ejecutarlo con una gran cantidad de usuarios, puede tener impactos significativos más allá del propósito original o del control del programador. En la figura cada usuario pasa un programa a ${S.fan} más. Después de ${S.gens} rondas lo tienen ${M.USERS} personas; el programador consideró las primeras ${S.foreseen + 1} rondas, y ${M.UNINTENDED} de los usuarios (en rojo) le dan usos que nadie pretendía.</p>
      <p>Algunos de esos usos pueden dañar a la sociedad, la economía o la cultura. Los <b>programadores responsables</b> intentan considerar las maneras no previstas en que pueden usarse sus innovaciones, y los efectos beneficiosos y dañinos de esos usos. Pero <b>no es posible que un programador considere todas las maneras</b> en que puede usarse una innovación.</p>
      <p>Los efectos no previstos no son todos dañinos. Las innovaciones computacionales a menudo han tenido <b>efectos beneficiosos no previstos</b> al conducir a avances en otros campos.</p>`,
    cam: { target: [ST.spread, -0.1, 0], az: -4, el: 4, dist: 44 }, lit: 'users', look: {}, scene: 'spread',
    fig: "Un programa compartido, ronda por ronda",
  },
  {
    kicker: '5.2', title: "La brecha digital", sub: "quién está en línea y quién no",
    body: `
      <p class="lede">La <b>brecha digital</b> se refiere al acceso desigual a los dispositivos de cómputo y a Internet, según características socioeconómicas, geográficas o demográficas.</p>
      <p>El acceso a Internet varía con el ingreso y la riqueza, con el lugar donde vive la gente, con características como la edad, y entre países. La figura muestra tres lugares hipotéticos de ${V0.homes} casas cada uno: ${V0.on} en línea (${V0.name}), ${V1.on} (${V1.name}), ${V2.on} (${V2.name}), donde la red llega solo a su orilla.</p>
      <p>La brecha puede afectar <b>tanto a grupos como a individuos</b>: un valle entero sin línea, o un estudiante de una ciudad conectada cuya familia no tiene computadora en casa.</p>
      <p>Plantea cuestiones de <b>equidad, acceso e influencia</b>, tanto a nivel global como local. Las personas sin conexión pueden perderse empleos, tareas escolares, servicios de salud y trámites de gobierno que pasan a Internet, y sus necesidades y opiniones pueden pesar menos donde las decisiones se toman en línea.</p>
      <p>La brecha digital se ve <b>afectada por las acciones de individuos, organizaciones y gobiernos</b>. En la figura un gobierno o una organización tiende una línea hasta el valle (en rojo), y ${V2.after} de sus ${V2.homes} casas se conectan. Una biblioteca que presta laptops, una empresa que fija el precio de su servicio, una familia que elige un plan: cada uno mueve la brecha.</p>`,
    cam: { target: [ST.divide, -1.2, 0.6], az: -4, el: 36, dist: 44 }, lit: 'newline', look: {}, scene: 'divide',
    fig: "Casas en línea y una nueva línea",
  },
  {
    kicker: '5.3', title: "Sesgo en la computación", sub: "un modelo aprende lo que se le muestra",
    body: `
      <p class="lede">Las innovaciones computacionales pueden reflejar los sesgos humanos existentes, debido a <b>sesgos incorporados en los algoritmos</b> o a <b>sesgos en los datos</b> que usa la innovación.</p>
      <p>En la figura (hipotética) una población tiene ${M.POP.a} personas en el grupo A y ${M.POP.b} en el grupo B. Los datos de entrenamiento de un modelo, digamos un asistente de voz, se recopilan de forma desigual: ${M.TRAIN.a} del A y solo ${M.TRAIN.b} del B. El grupo B es ${pc(M.POP_B)} de la población y ${pc(M.TRAIN_B)} de lo que aprende el modelo.</p>
      <p>Probado con ${M.TEST.n} personas nuevas de cada grupo, el modelo acierta con ${M.TEST.a} del grupo A y solo con ${M.TEST.b} del grupo B. Nadie escribió “trata peor al grupo B” en el código. El sesgo entró con los datos.</p>
      <p><b>Los sesgos pueden incorporarse en todos los niveles del desarrollo de software</b>: en qué problema se elige, qué datos se recopilan, cómo se etiquetan, qué premia el algoritmo y cómo se prueban los resultados.</p>
      <p><b>Los programadores deben actuar para reducir el sesgo</b> en los algoritmos que se usan en las innovaciones computacionales, como una manera de combatir los sesgos humanos existentes: recopilar datos que representen a todas las personas a quienes servirá la innovación y probar los resultados para cada grupo, no solo en promedio.</p>`,
    cam: { target: [ST.bias - 0.4, -0.6, 0], az: -4, el: 30, dist: 44 }, lit: 'training', look: {}, scene: 'bias',
    fig: "Una muestra sesgada, resultados sesgados",
  },
  {
    kicker: '5.4', title: "Colaboración abierta (crowdsourcing)", sub: "solución de problemas a gran escala",
    body: `
      <p class="lede">La <b>colaboración abierta (crowdsourcing)</b> es la práctica de obtener aportaciones o información de una gran cantidad de personas por Internet.</p>
      <p>En la figura, un conteo hipotético de aves: ${C.devices} voluntarios envían cada uno ${C.each} avistamientos desde sus teléfonos, ${C.devices} × ${C.each} = ${M.CROWD_TOTAL} reportes, más de los que unos cuantos investigadores podrían reunir por sí solos. Cada reporte es pequeño; juntos cubren una región entera.</p>
      <p>Eso es <b>ciencia ciudadana</b>: investigación científica realizada total o parcialmente por individuos distribuidos, muchos de los cuales pueden no ser científicos, que aportan datos relevantes a la investigación con sus propios dispositivos de cómputo. La ciencia se ha visto afectada por el uso de la ciencia distribuida y ciudadana para resolver problemas científicos.</p>
      <p>El acceso generalizado a la información y a los datos públicos facilita <b>identificar problemas, desarrollar soluciones y difundir resultados</b>. Las capacidades humanas pueden potenciarse mediante la <b>colaboración por medios computacionales</b>.</p>
      <p>La colaboración abierta también ofrece nuevos modelos de colaboración, como <b>conectar negocios o causas sociales con financiamiento</b>: muchas personas dan cada una un poco, en línea, a un proyecto que quieren que exista.</p>`,
    cam: { target: [ST.crowd, 0, 0], az: -4, el: 30, dist: 40 }, lit: 'project', look: {}, scene: 'crowd',
    fig: "Muchos reportes que se suman",
  },
  {
    kicker: '5.5', title: "Propiedad intelectual", sub: "copiar es fácil; la propiedad permanece",
    body: `
      <p class="lede">El material creado en una computadora es <b>propiedad intelectual</b> de su creador o de una organización.</p>
      <p>Una obra digital puede copiarse a la perfección, casi sin costo, y enviarse a cualquier parte en segundos. En la figura ${M.COPIES} copias idénticas salen del original. Esa <b>facilidad de acceso y distribución</b> plantea inquietudes de propiedad intelectual sobre la titularidad, el valor y el uso: de quién es una copia, cuánto vale la obra cuando las copias son gratis, y quién puede usarla y cómo.</p>
      <p>Deben tomarse medidas para <b>salvaguardar la propiedad intelectual</b>: licencias que indiquen lo que otros pueden hacer, y cuidado con dónde se comparte una obra.</p>
      <p>Usar material creado por otra persona <b>sin permiso y presentarlo como propio es plagio</b>, y puede tener consecuencias legales. En la figura a la copia ${M.PLAGIARIZED + 1} le quitan el nombre de su creador y le ponen otro (en rojo).</p>
      <p>El uso de material creado por alguien más que tú <b>siempre debe citarse</b>, incluso donde su uso está permitido.</p>`,
    cam: { target: [ST.ip - 0.6, -0.2, 0], az: -6, el: 6, dist: 40 }, lit: 'copies', look: {}, scene: 'ip',
    fig: "Copias, citadas y no citadas",
  },
  {
    kicker: '5.5', title: "Cómo usar legalmente el trabajo de otros", sub: "Creative Commons, código abierto, acceso abierto",
    body: `
      <p class="lede">Algunas maneras legales de usar material creado por otra persona, según el CED:</p>
      <p><b>Creative Commons</b>: una licencia pública de derechos de autor que permite la libre distribución de una obra que de otro modo estaría protegida. Se usa cuando el creador del contenido quiere dar a otros el derecho de compartir, usar y construir sobre la obra que creó. En la figura, obras nuevas (en rojo) se construyen sobre una obra con licencia.</p>
      <p><b>Código abierto</b>: programas que se ponen a disposición libremente y que pueden redistribuirse y modificarse. En la figura se hace una copia de un programa y se cambia una de sus líneas.</p>
      <p><b>Acceso abierto</b>: resultados de investigación en línea libres de toda restricción de acceso, y libres de muchas restricciones de uso, como las de derechos de autor o de licencia. Los lectores llegan al artículo sin nada que se interponga.</p>
      <p>Creative Commons, el código abierto y el acceso abierto han <b>permitido un amplio acceso a la información digital</b>. No eliminan el deber de citar: el material hecho por otra persona se sigue acreditando.</p>`,
    cam: { target: [ST.lic, 0, 0], az: -4, el: 12, dist: 42 }, lit: 'cc', look: {}, scene: 'lic',
    fig: "Tres maneras de compartir",
  },
  {
    kicker: '5.5', title: "Cuestiones legales y éticas", sub: "cuando la computación se usa para dañar",
    body: `
      <p class="lede">Como con cualquier tecnología o medio, <b>usar la computación para dañar a individuos o grupos de personas</b> plantea cuestiones legales y éticas.</p>
      <p>Los ejemplos del CED de innovaciones que plantean estas cuestiones: el desarrollo de software que permite <b>el acceso a descargas y transmisión de medios digitales</b> (puede compartir obras que sus dueños no aceptaron compartir); el desarrollo de <b>algoritmos que incluyen sesgo</b> (5.3); y la existencia de <b>dispositivos de cómputo que recopilan y analizan datos al vigilar actividades de forma continua</b>.</p>
      <p>La figura es el último caso: un sensor doméstico hipotético que toma una lectura cada ${M.MON.every} s. Son ${n0(M.PER_HOUR)} lecturas por hora y ${n0(M.PER_DAY)} al día, sobre las personas del hogar, enviadas al servidor de una empresa que quizá nunca vean.</p>
      <p>La computación puede desempeñar un papel en <b>cuestiones sociales y políticas</b>, lo que a su vez suele plantear cuestiones legales y éticas: quién puede ver los datos, quién decide qué se muestra, a quién se escucha.</p>
      <p>Y la <b>brecha digital</b> (5.2) plantea cuestiones éticas en torno a la computación: quién recibe los beneficios y quién queda fuera.</p>`,
    cam: { target: [ST.mon, 0.4, 0], az: -8, el: 14, dist: 40 }, lit: 'log', look: {}, scene: 'mon',
    fig: "Un dispositivo que nunca deja de grabar",
  },
  {
    kicker: '5.6', title: "Información de identificación personal", sub: "qué se recopila y por qué",
    body: `
      <p class="lede">La <b>información de identificación personal</b> (PII) es información sobre un individuo que lo identifica, lo vincula, se relaciona con él o lo describe.</p>
      <p>Ejemplos de PII: número de seguro social, edad, raza, números de teléfono, información médica, información financiera y datos biométricos (una huella digital, un rostro).</p>
      <p>Gran parte se recopila mientras las personas usan la computación. Los <b>motores de búsqueda</b> pueden registrar y conservar un historial de búsquedas, y usarlo para sugerir sitios web o para mercadotecnia dirigida. Los <b>sitios web</b> pueden registrar quién ha visto sus páginas. Los <b>dispositivos, sitios web y redes</b> pueden recopilar la ubicación de un usuario; los programas pueden registrar dónde has estado, cómo llegaste y cuánto tiempo te quedaste.</p>
      <p>Parte de esto beneficia al usuario. La PII y otra información colocada en línea puede usarse para <b>mejorar las experiencias en línea del usuario</b>, y la PII almacenada en línea puede <b>simplificar las compras en línea</b>: la dirección y la tarjeta ya capturadas.</p>
      <p>La tecnología permite la recopilación, el uso y la explotación de información sobre individuos, grupos e instituciones, por ellos y para ellos. La figura es un pueblo hipotético de ${M.TOWN} personas: la siguiente página muestra qué poco hace falta para identificar a una de ellas.</p>`,
    cam: { target: [ST.pii + 1.8, -0.6, 0], az: -4, el: 40, dist: 44 }, lit: 'town', look: {}, scene: 'pii',
    fig: "Un pueblo de personas",
  },
  {
    kicker: '5.6', title: "Datos que se suman", sub: "agregación, y lo que no se puede borrar",
    body: `
      <p class="lede">Datos personales dispares, como la <b>geolocalización, las cookies y el historial de navegación</b>, pueden agregarse para crear conocimiento sobre un individuo.</p>
      <p>En la figura cada dato por sí solo coincide con muchas personas. ${M.CLUES[0].what[0].toUpperCase() + M.CLUES[0].what.slice(1)} (${M.CLUES[0].says}) deja ${M.LEFT[1]} de ${M.TOWN}; ${M.CLUES[1].what} (${M.CLUES[1].says}) deja ${M.LEFT[2]}; ${M.CLUES[2].what} (${M.CLUES[2].says}) dejan ${M.LEFT[3]}: ${M.TOWN} ÷ ${M.CLUES.map(c => c.keep).join(' ÷ ')} = ${M.LEFT[3]}. <b>Combinar</b> la información publicada en redes sociales con otras fuentes puede servir para <b>deducir información privada</b> sobre ti.</p>
      <p>La información colocada en línea puede usarse de maneras que no se pretendían y que pueden ser dañinas: un correo puede reenviarse, una publicación compartirse de nuevo, las redes sociales ser vistas por posibles empleadores. <b>Una vez que la información se coloca en línea, es difícil eliminarla.</b></p>
      <p>La PII puede usarse para <b>acosar</b> o <b>robar la identidad</b> de una persona, o para ayudar a planear otros delitos. La <b>curaduría de información</b> comercial y gubernamental puede aprovecharse indebidamente si se ignoran la privacidad y otras protecciones.</p>`,
    cam: { target: [ST.pii + 2.4, -0.2, 0], az: -6, el: 34, dist: 46 }, lit: 'identified', look: {}, scene: 'pii',
    fig: "Tres datos, una persona",
  },
  {
    kicker: '5.6', title: "Autenticación", sub: "contraseñas seguras y autenticación multifactor",
    body: `
      <p class="lede">Las medidas de <b>autenticación</b> protegen los dispositivos y la información del acceso no autorizado. Ejemplos: contraseñas seguras y autenticación multifactor.</p>
      <p>Una <b>contraseña segura</b> es fácil de recordar para el usuario pero difícil de adivinar para otra persona a partir de lo que sabe de ese usuario: no el nombre de una mascota ni una fecha de cumpleaños. La longitud también ayuda: un ${M.PW[0].what} tiene ${M.PW[0].sym}<sup>${M.PW[0].len}</sup> = ${n0(M.combos(M.PW[0]))} posibilidades; una contraseña de ${M.PW[1].what} tiene ${M.PW[1].sym}<sup>${M.PW[1].len}</sup>, más de ${n0(Math.floor(M.combos(M.PW[1]) / 1e12))} billones.</p>
      <p>La <b>autenticación multifactor</b> es un método de control de acceso a una computadora en el que a un usuario solo se le concede el acceso después de presentar con éxito varias pruebas independientes, normalmente en al menos dos categorías: <b>conocimiento</b> (algo que sabe), <b>posesión</b> (algo que tiene) e <b>inherencia</b> (algo que es).</p>
      <p>Requiere al menos dos pasos para desbloquear la información protegida, y <b>cada paso agrega una nueva capa de seguridad</b> que debe romperse para obtener acceso no autorizado. En la figura el propietario (azul) supera las ${M.LAYERS.length} capas. Un atacante (rojo) que robó la contraseña pasa la primera y se detiene en la segunda: no tiene el teléfono.</p>`,
    cam: { target: [ST.auth + 0.3, 0.6, 0], az: -12, el: 14, dist: 50 }, lit: 'layers', look: {}, scene: 'auth',
    fig: "Tres capas, una contraseña robada",
  },
  {
    kicker: '5.6', title: "Cifrado", sub: "simétrico y de clave pública",
    body: `
      <p class="lede">El <b>cifrado</b> es el proceso de codificar datos para evitar el acceso no autorizado. El <b>descifrado</b> es el proceso de decodificar los datos.</p>
      <p>El <b>cifrado de clave simétrica</b> usa una sola clave para cifrar y descifrar (el carril inferior: una copia de la misma clave gris en cada extremo). Funciona, pero los dos lados deben compartir primero la clave, sin que nadie más obtenga una copia.</p>
      <p>El <b>cifrado de clave pública</b> combina una <b>clave pública</b> para cifrar con una <b>clave privada</b> para descifrar (el carril superior). El emisor no necesita la clave privada del receptor para cifrar un mensaje, pero la clave privada del receptor es necesaria para descifrarlo. La clave pública puede dársele a cualquiera, porque solo puede cerrar.</p>
      <p>En la red ambas cajas se ven iguales: <code>${M.MSG.cipher}</code>, no <code>${M.MSG.plain}</code>. Las matemáticas que hacen el revoltijo están fuera del curso y del examen; lo que importa es qué clave hace qué.</p>`,
    cam: { target: [ST.pk, -1.0, 0], az: -6, el: 6, dist: 50 }, lit: 'symmetric', look: { sym: 1 }, scene: 'pk',
    fig: "Cifrado simétrico y de clave pública",
  },
  {
    kicker: '5.6', title: "Autoridades de certificación", sub: "¿de quién es esta clave?",
    body: `
      <p class="lede">Las <b>autoridades de certificación</b> emiten <b>certificados digitales</b> que validan la propiedad de las claves de cifrado usadas en las comunicaciones seguras.</p>
      <p>El cifrado de clave pública tiene un punto débil: el emisor debe estar seguro de que el candado abierto realmente viene del receptor. Un atacante podría repartir un candado propio, leer lo que se cierre con él y pasar el mensaje.</p>
      <p>Una autoridad de certificación verifica quién es el dueño de una clave pública y emite un certificado que lo indica. En la figura el sello de la autoridad viaja con la clave pública; el emisor revisa el sello antes de usar el candado.</p>
      <p>El sistema está <b>basado en un modelo de confianza</b>: el emisor confía en el certificado porque confía en la autoridad que lo emitió.</p>`,
    cam: { target: [ST.pk, 1.4, 0], az: -8, el: 8, dist: 46 }, lit: 'ca', look: { ca: 1 }, scene: 'pk',
    fig: "Un certificado sobre una clave pública",
  },
  {
    kicker: '5.6', title: "Malware y actualizaciones", sub: "virus, escáneres, parches, permisos",
    body: `
      <p class="lede">El <b>malware</b> es software diseñado para dañar un sistema de cómputo o para tomar control parcial de su funcionamiento.</p>
      <p>Un <b>virus informático</b> es un programa malicioso que puede copiarse a sí mismo y obtener acceso a una computadora de forma no autorizada. Los virus a menudo se <b>adhieren a programas legítimos</b> y empiezan a ejecutarse de forma independiente. En la figura uno llega con una descarga gratuita poco confiable, se adhiere a ${M.PROGS[1]} y se copia a ${M.PROGS.slice(2).join(', ').replace(/, (?=[^,]*$)/, ' and ')}.</p>
      <p>El <b>software de escaneo de virus y malware</b> puede ayudar a proteger un sistema de cómputo contra infecciones: el barrido azul encuentra y elimina las copias.</p>
      <p><b>Todos los sistemas del mundo real tienen errores o fallas de diseño</b> que pueden aprovecharse para comprometerlos (las ranuras oscuras). Las <b>actualizaciones regulares de software</b> ayudan a corregir errores que podrían comprometer un sistema.</p>
      <p>Los usuarios pueden controlar los <b>permisos</b> que tienen los programas para recopilar información del usuario, y deben revisar esos ajustes para proteger su privacidad: ¿una app de linterna necesita tus contactos?</p>`,
    cam: { target: [ST.mal - 1, 0.6, 0], az: -6, el: 14, dist: 48 }, lit: 'virus', look: {}, scene: 'mal',
    fig: "Un virus, un escaneo y una actualización",
  },
  {
    kicker: '5.6', title: "Cómo se obtiene el acceso no autorizado", sub: "phishing, keylogging, puntos de acceso falsos",
    body: `
      <p class="lede">El <b>phishing</b> es una técnica que intenta engañar a un usuario para que dé información personal, que luego puede usarse para acceder a recursos en línea sensibles como cuentas bancarias y correos.</p>
      <p>El <b>registro de teclas (keylogging)</b> es el uso de un programa para registrar cada pulsación de tecla de un usuario de computadora con el fin de obtener de forma fraudulenta contraseñas y otra información confidencial.</p>
      <p><b>Los datos enviados por redes públicas pueden ser interceptados, analizados y modificados.</b> Una manera es un <b>punto de acceso falso</b>: un punto de acceso inalámbrico que da acceso no autorizado a redes seguras. En la figura toma el nombre del café, “${M.NET.name}”; la laptop se conecta a él, y cada paquete pasa por él, para ser leído y cambiado antes de seguir su camino.</p>
      <p>Un <b>enlace malicioso</b> puede disfrazarse en una página web o en un correo. Los <b>correos, archivos adjuntos, enlaces y formularios no solicitados</b> pueden usarse para comprometer un sistema; pueden venir de remitentes desconocidos, o de remitentes conocidos cuya seguridad ha sido comprometida. Las <b>descargas poco confiables (a menudo gratuitas)</b> de sitios de freeware o shareware pueden contener malware.</p>`,
    cam: { target: [ST.net - 0.5, 0.2, 0], az: -6, el: 10, dist: 46 }, lit: 'rogue', look: {}, scene: 'net',
    fig: "Un punto de acceso falso",
  },
];

const pkFacts = s => { const p = M.pkAt(M.U(s, 'pk')); return p.shut > 0.5 && p.reveal < 0.5 ? M.MSG.cipher : M.MSG.plain; };
export const PLATES = {
  wire: { text: "La red entre emisor y receptor. Los datos que circulan por ella pasan por máquinas que ninguno de los dos controla.", facts: s => [["en el cable ahora", pkFacts(s)]] },
  ends: { text: "El emisor escribe el mensaje; el receptor es el único que debe leerlo.", facts: () => [['message', M.MSG.plain]] },
  message: { text: "El mensaje: texto plano antes de cerrarse y después de abrirse, texto cifrado en medio.", facts: s => [['now', pkFacts(s)]] },
  pubkey: { text: "La clave pública del receptor: un candado abierto que da a cualquiera. Cerrarlo es cifrar; no se puede volver a abrir sin la clave privada.", facts: () => [["se usa para", 'encryption'], ["compartida con", 'anyone']] },
  prvkey: { text: "La clave privada del receptor. Nunca sale del receptor, y es la única clave que descifra lo que cerró la clave pública.", facts: () => [["se usa para", 'decryption'], ["compartida con", "nadie"]] },
  eve: { text: "Cualquiera en el camino puede copiar lo que pasa. Sin la clave privada solo tiene texto cifrado.", facts: () => [['sees', M.MSG.cipher]] },
  ca: { text: "Una autoridad de certificación emite un certificado digital que valida que esta clave pública pertenece al receptor. El emisor confía en él porque confía en la autoridad.", facts: () => [['issues', "certificados digitales"], ["basado en", "un modelo de confianza"]] },
  symmetric: { text: "Cifrado de clave simétrica: una sola clave cifra y descifra. Ambos extremos necesitan una copia, compartida con anticipación y mantenida en secreto.", facts: () => [['keys', "una, compartida"], ['problem', "compartirla primero de forma segura"]] },
  fxfloor: { text: "Tres anillos: el propósito para el que se creó la app, los cambios en la forma en que las personas hacen sus tareas y los efectos que nadie anticipó.", facts: () => [["efectos mostrados", `${M.EFFECTS.length}`]] },
  app: { text: "Una app de navegación hipotética. Las personas la crearon con un propósito; sus efectos llegan mucho más lejos.", facts: () => [['purpose', M.EFFECTS[0].text]] },
  effects: { text: "Los mosaicos azules son benéficos y los rojos, dañinos. Los mosaicos mitad y mitad son un mismo efecto visto de ambas formas, por personas distintas o por la misma persona.", facts: () => M.EFFECTS.map(e => [e.text, { good: 'beneficial', bad: 'harmful', both: 'both' }[e.kind]]) },
  foreseen: { text: "Las rondas de uso compartido que el programador tenía en mente. Todo lo que está a la derecha queda fuera de su propósito original y de su control.", facts: () => [["rondas previstas", `${S.foreseen + 1}`], ["usuarios en ellas", `${M.usersThrough(S.foreseen)}`]] },
  users: { text: `Cada usuario pasa el programa a ${S.fan} más: 1, 2, 4, 8 … Los usuarios rojos lo usan de formas que nadie pretendía.`, facts: s => [["usuarios hasta ahora", `${M.sharedAt(M.U(s, 'spread'))} of ${M.USERS}`], ["usos no previstos", `${M.UNINTENDED}`]] },
  ground: { text: "Tres lugares hipotéticos con el mismo número de casas y un acceso muy distinto.", facts: () => M.PLACES.map(p => [p.name, `${p.homes} homes`]) },
  backbone: { text: "La línea de red. Las casas cercanas pueden conectarse; las que no alcanza, no.", facts: () => [['reaches', `${V0.name}, ${V1.name}`]] },
  newline: { text: "Una línea nueva, construida por un gobierno o una organización: una acción que reduce la brecha.", facts: s => { const d = M.divideAt(M.U(s, 'divide')); return [['built', pc(d.build)], [`${V2.name} online`, `${d.valleyOn} of ${V2.homes}`]]; } },
  homes: { text: "Las casas azules están en línea. La brecha digital es la diferencia de acceso, según el ingreso, el lugar u otras características.", facts: s => { const d = M.divideAt(M.U(s, 'divide')); return [[V0.name, `${V0.on} of ${V0.homes}`], [V1.name, `${V1.on} of ${V1.homes}`], [V2.name, `${d.valleyOn} of ${V2.homes}`]]; } },
  population: { text: "Las personas a las que servirá el modelo: la misma cantidad del grupo A (redondos) y del grupo B (cuadrados).", facts: () => [["grupo A", `${M.POP.a}`], ["grupo B", `${M.POP.b}`], ["proporción de B", pc(M.POP_B)]] },
  training: { text: "Los datos de los que aprende el modelo: se recopilaron de forma desigual, así que el grupo B está subrepresentado. El sesgo está en los datos.", facts: () => [["grupo A", `${M.TRAIN.a}`], ["grupo B", `${M.TRAIN.b}`], ["proporción de B", pc(M.TRAIN_B)]] },
  model: { text: "El modelo solo sabe lo que le mostraron los datos de entrenamiento. Nada en su código nombra a ninguno de los grupos.", facts: () => [["entrenado con", `${M.TRAIN.a + M.TRAIN.b} examples`]] },
  outputs: { text: `El modelo probado con ${M.TEST.n} personas nuevas de cada grupo: azul acierta, rojo se equivoca.`, facts: () => [["aciertos del grupo A", `${M.TEST.a} of ${M.TEST.n}`], ["aciertos del grupo B", `${M.TEST.b} of ${M.TEST.n}`]] },
  crowdfloor: { text: "Voluntarios con sus propios teléfonos: científicos ciudadanos, la mayoría sin ser científicos.", facts: () => [['volunteers', `${C.devices}`], ["reportes de cada uno", `${C.each}`]] },
  project: { text: "El proyecto recopila todos los reportes por Internet: colaboración abierta (crowdsourcing).", facts: s => [["reportes recibidos", `${M.crowdCount(M.U(s, 'crowd'))} of ${M.CROWD_TOTAL}`]] },
  reports: { text: "Un reporte: una pequeña aportación de datos, enviada desde el dispositivo de un voluntario.", facts: () => [['total', `${C.devices} × ${C.each} = ${M.CROWD_TOTAL}`]] },
  original: { text: "La obra original, con el nombre de su creador: propiedad intelectual del creador.", facts: () => [['owner', "su creador"]] },
  copies: { text: "Las copias digitales son perfectas y casi gratuitas. Una copia que conserva el nombre del creador lo cita; una que se hace pasar por de otra persona es plagio.", facts: s => [['copies', `${M.COPIES}`], ['plagiarized', M.stripAt(M.U(s, 'ip')) > 0.5 ? `copy ${M.PLAGIARIZED + 1}` : "ninguna aún"]] },
  pedestals: { text: "Tres formas legales de usar material creado por otra persona. En todas hay que citar la fuente.", facts: () => [['ways', "Creative Commons, código abierto, acceso abierto"]] },
  cc: { text: "Una licencia Creative Commons: una licencia pública de derechos de autor que permite a otros compartir, usar y construir sobre la obra.", facts: s => [["obra derivada", `${M.licAt(M.U(s, 'lic')).build} times`]] },
  opensource: { text: "Código abierto: un programa disponible libremente, que se puede redistribuir y modificar.", facts: () => [['may', "usar, modificar, redistribuir"]] },
  openaccess: { text: "Acceso abierto: investigación en línea, sin restricciones de acceso y con pocas restricciones de uso.", facts: () => [['readers', 'anyone']] },
  device: { text: "Un sensor doméstico hipotético siempre encendido: un dispositivo que recopila datos al vigilar actividades de forma continua.", facts: () => [["una lectura cada", `${M.MON.every} s`]] },
  house: { text: "La casa que vigila el sensor. Sus lecturas salen de ahí.", facts: () => [["las lecturas salen", "cada segundo"]] },
  server: { text: "El lugar donde se guardan las lecturas, fuera de la casa, en manos de una empresa con la que las personas quizá nunca traten directamente.", facts: () => [['stores', "cada lectura"]] },
  log: { text: "Cada lectura se almacena. Solas dicen poco, pero juntas describen a las personas de la casa hora por hora.", facts: () => [["una hora", n0(M.PER_HOUR)], ["un día", n0(M.PER_DAY)]] },
  town: { text: `Un pueblo hipotético de ${M.TOWN} personas. En gris: descartadas por los datos hasta ahora.`, facts: s => [["aún coinciden", `${M.LEFT[M.clueCount(M.U(s, 'pii'))]}`]] },
  identified: { text: "La única persona a la que le corresponden todos los datos. Ningún dato por sí solo la nombraba.", facts: () => [['from', `${M.TOWN} people`], ["datos", `${M.CLUES.length}`]] },
  clues: { text: "Datos separados, cada uno de una fuente distinta, agregados.", facts: () => M.CLUES.map((c, j) => [c.what, `÷ ${c.keep} → ${M.LEFT[j + 1]}`]) },
  path: { text: "El camino a una cuenta protegida, a través de cada capa de autenticación.", facts: () => [['layers', `${M.LAYERS.length}`]] },
  account: { text: "La cuenta: solo se abre con evidencia de cada capa.", facts: s => [['owner', M.authAt(M.U(s, 'auth')).own > 3.9 ? 'in' : "en el camino"]] },
  layers: { text: "Autenticación multifactor: conocimiento, posesión, inherencia. Cada capa debe vulnerarse por separado.", facts: () => M.LAYERS.map(l => [l.cat, `${l.what}: ${l.eg}`]) },
  owner: { text: "El dueño tiene todos los factores: la contraseña, el teléfono, la huella digital.", facts: () => [['factors', `${M.LAYERS.length} of ${M.LAYERS.length}`]] },
  attacker: { text: "Un atacante con una contraseña robada: pasa la primera capa y se detiene en la segunda.", facts: () => [['factors', `1 de ${M.LAYERS.length}`]] },
  shelf: { text: "Cinco programas legítimos en una computadora.", facts: s => [["infectados ahora", `${M.infectedAt(M.U(s, 'mal')).filter(Boolean).length}`]] },
  flaws: { text: "Todo sistema real tiene errores o fallas de diseño que se pueden aprovechar. Las actualizaciones los corrigen.", facts: () => [["corregido con", "actualizaciones periódicas de software"]] },
  virus: { text: "Un virus: se copia a sí mismo, obtiene acceso sin autorización, se adhiere a programas legítimos y se ejecuta por sí solo.", facts: s => [["programas infectados", `${M.infectedAt(M.U(s, 'mal')).filter(Boolean).length} of ${M.PROGS.length}`]] },
  download: { text: "Una descarga gratuita poco confiable: una vía común por la que entra el malware.", facts: () => [['brought', "un virus"]] },
  scanner: { text: "Software de análisis de virus y malware: encuentra las infecciones y las elimina.", facts: () => [["protege contra", 'infection']] },
  laptop: { text: "Una laptop que se une a lo que parece el Wi-Fi de la cafetería.", facts: () => [['joined', `“${M.NET.name}”`]] },
  rogue: { text: "Un punto de acceso falso: un punto de acceso inalámbrico que da acceso no autorizado. Todo lo que pasa por él puede interceptarse, analizarse y modificarse.", facts: () => [["nombre mostrado", `“${M.NET.name}”`]] },
  realap: { text: "El punto de acceso real de la cafetería, con el mismo nombre.", facts: () => [['name', `“${M.NET.name}”`]] },
  packets: { text: "Datos en tránsito por una red pública. Sin cifrar, se pueden leer y cambiar en el camino.", facts: () => [["paquetes por vuelta", `${M.NET.packets}`]] },
};
