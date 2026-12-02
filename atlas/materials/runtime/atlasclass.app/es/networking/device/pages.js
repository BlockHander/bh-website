// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const r0 = Math.round;
const H = `${M.HIGH[0]}–${M.HIGH[1]}%`;
const S = M.STORE, L = M.LOCK;
const sup = n => [...String(n)].map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('');
const sci = x => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(1)} × 10${sup(e)}`; };
const span = M.span;
const pwRows = M.PWS.map(p => [`<code>${p}</code>`, p.length, `${M.poolOf(p)}${sup(p.length)} ≈ ${sci(M.combos(p))}`, span(M.worst(p))]);
const procRows = M.PROCS.map(([n, c, r]) => [n, `${c}%`, `${r.toFixed(1)} GB`]);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Administrar mis conexiones", sub: "un dispositivo: repararlo, conectarlo, protegerlo",
    body: `
      <p class="lede">Abres tu laptop para terminar un proyecto y ver una serie. Las apps van lentas y el video se entrecorta una y otra vez. ¿Por dónde empiezas?</p>
      <p>No adivinando. La figura revisa las lecturas de la laptop una por una: CPU ${M.G0.cpu}%, RAM ${M.G0.ram}%, almacenamiento libre ${M.G0.free}%, Wi-Fi ${M.G0.bars} de 4 barras (hipotético). Solo la RAM está fuera de rango. Cerrar las apps que no se necesitan la baja a ${M.G0.ramFixed}%, y el video se reproduce.</p>
      <p>Esa es la forma de este capítulo: encontrar la causa raíz con herramientas de diagnóstico, resolverla con la solución más sencilla que funcione y confirmar que quedó resuelta.</p>
      <p>Esta es la Unidad 1 de AP Networking, <b>Administrar mis conexiones</b>, la primera de cuatro. Cada unidad amplía la escala: aquí un solo dispositivo, luego una red pequeña de oficina o doméstica que comparten varias personas (Unidad 2), una red de muchas conexiones (Unidad 3) y las conexiones globales entre redes (Unidad 4). Cada unidad diagnostica, configura y protege a su propia escala.</p>
      <p>La Unidad 1 tiene cuatro temas: diagnosticar un dispositivo (1.1), conectarlo a una red inalámbrica y sacarle el mejor provecho (1.2), qué puede fallar en su seguridad (1.3) y blindarlo (1.4).</p>`,
    cam: { target: [ST.device - 0.9, 3.4, 0], az: -4, el: 22, dist: 50 }, lit: 'gauges0', look: {}, scene: 'device',
    fig: "Una laptop lenta, revisada",
  },
  {
    kicker: '1.1', title: "El proceso de diagnóstico", sub: "reunir, plantear teoría, ordenar, aplicar, verificar",
    body: `
      <p class="lede">Es común que los usuarios se topen con dispositivos y redes lentos o que no se conectan. La causa rara vez es obvia, porque una computadora y su red son muchas capas de hardware y software que dependen unas de otras.</p>
      <p><b>Primero, las soluciones rápidas.</b> Muchos problemas desaparecen con arreglos sencillos y conocidos, como reiniciar o revisar las conexiones físicas. Pruébalos antes de lanzar el proceso completo: ahorran tiempo, esfuerzo y recursos.</p>
      <p><b>1. Reunir información</b> para identificar el problema: lo que reportan los usuarios, qué dejó de funcionar y en qué circunstancias ocurre.</p>
      <p><b>2. Establecer una teoría de la causa probable</b> con herramientas y técnicas de diagnóstico. Acotar la causa acota las soluciones. Muchos dispositivos tienen herramientas de diagnóstico integradas que revisan la configuración.</p>
      <p><b>3. Ordenar las posibles soluciones</b> por tiempo, dificultad y costo, y probar primero las sencillas y que no interrumpen:</p>
      ${tbl(['solution', 'time', 'difficulty', 'expense'], M.RANKED)}
      <p><b>4. Aplicar</b> la solución elegida y luego <b>5. verificar</b> que el dispositivo o el sistema funciona con normalidad.</p>
      <p>Si no es así, puede haber <b>más de un problema</b>, o la causa raíz se identificó mal. Sigue adelante: aplica la siguiente solución, <b>documenta</b> cada paso y vuelve a verificar. En la figura, acercarse al punto de acceso no basta; la actualización grande de una consola también se estaba comiendo el ancho de banda.</p>`,
    cam: { target: [ST.process, 4.0, 0], az: -4, el: 24, dist: 42 }, lit: 'case', look: {}, scene: 'process',
    fig: "Diagnosticar un caso",
  },
  {
    kicker: '1.1', title: "La IA como herramienta de diagnóstico", sub: "útil, y siempre verificada",
    body: `
      <p class="lede">Las herramientas de IA pueden acelerar el diagnóstico, pero trabajan <b>junto con</b> los métodos de diagnóstico tradicionales y el criterio humano, no en lugar de ellos.</p>
      <p>Una herramienta de IA puede servir para:</p>
      <ul>
        <li><b>sugerir posibles causas</b> a partir de mensajes de error y de patrones en lo que reportan los usuarios;</li>
        <li><b>identificar soluciones adecuadas</b> analizando datos de diagnóstico, mensajes de error y el comportamiento del sistema;</li>
        <li><b>ayudar a aplicar soluciones</b> a problemas comunes, con sugerencias y formas de verificarlas a partir de los datos de diagnóstico.</li>
      </ul>
      <p>En la figura (hipotética) un editor de fotos se congela, y las lecturas muestran que el disco tiene ${r0(M.FREE_PCT)}% libre (${S.free} GB de ${S.size} GB). La herramienta de IA lee los mensajes de error y las lecturas y sugiere el poco almacenamiento como causa, con una solución: borrar archivos temporales y pasar las fotos a la nube.</p>
      <p>Una sugerencia no es una solución hasta que se <b>verifica a mano</b>. Tras liberar ${S.temp} GB de archivos temporales y pasar ${S.moved} GB de fotos, el disco tiene ${S.after} GB libres, ${r0(M.AFTER_PCT)}%, y la persona confirma que el editor abre los archivos con normalidad.</p>`,
    cam: { target: [ST.ai, 3.4, 0.6], az: -4, el: 14, dist: 46 }, lit: 'aitool', look: {}, scene: 'ai',
    fig: "Una sugerencia de la IA, verificada",
  },
  {
    kicker: '1.1', title: "CPU y RAM", sub: "cómo leer un administrador de tareas",
    body: `
      <p class="lede">Problemas comunes en los dispositivos finales: conectividad de red lenta o nula, archivos que tardan en abrirse y aplicaciones que responden despacio, se congelan o fallan.</p>
      <p>Las soluciones comunes suelen arreglarlos: <b>reiniciar el dispositivo</b>, <b>cerrar las aplicaciones innecesarias</b> o <b>desconectarse y volver a conectarse a la red</b>. Si no, reúne información de diagnóstico.</p>
      <p>Un uso alto de <b>CPU</b> (unidad central de procesamiento, el procesador) o de <b>RAM</b> (memoria de acceso aleatorio, la memoria a corto plazo) puede volver lentas o dejar sin respuesta a las aplicaciones. Un <b>administrador de tareas</b> muestra cuánto usa cada proceso:</p>
      <ul>
        <li>Uso de CPU sostenido por encima de ${H}: el procesador está sobrecargado.</li>
        <li>Uso de RAM sostenido por encima de ${H}: queda poca de la memoria a corto plazo que mantiene fluidas las aplicaciones.</li>
      </ul>
      <p>En la figura (una laptop hipotética con ${M.RAM_GB} GB de RAM) un editor de video dejó de responder:</p>
      ${tbl(['process', 'CPU', 'RAM'], procRows)}
      <p>En conjunto: CPU ${M.CPU_ALL}%, RAM ${M.RAM_ALL} GB de ${M.RAM_GB} GB, ${M.RAM_ALL_PCT}%. La solución para una CPU alta es <b>finalizar las tareas de uso elevado o que no responden</b>. Al finalizar el editor, la CPU queda en ${M.CPU_END}% y la RAM en ${M.RAM_END} GB, ${r0(M.RAM_END_PCT)}%.</p>
      <p>Las soluciones para un uso alto de RAM incluyen borrar archivos temporales e <b>instalar más RAM</b> si el problema persiste.</p>`,
    cam: { target: [ST.taskmgr - 0.6, 3.8, 0], az: -4, el: 14, dist: 34 }, lit: 'cpu', look: {}, scene: 'taskmgr',
    fig: "Un administrador de tareas",
  },
  {
    kicker: '1.1', title: "Almacenamiento, señal y calor", sub: "tres causas más, y sus soluciones",
    body: `
      <p class="lede">No toda lentitud es culpa del procesador. Hay tres lecturas más que revisar, cada una con sus propias soluciones.</p>
      <p><b>Almacenamiento.</b> Muy poco almacenamiento libre vuelve lento el acceso a los archivos y degrada las aplicaciones. Si el almacenamiento del sistema tiene menos de <b>${M.LOW_STORE}%</b> libre, puede que el dispositivo no tenga espacio suficiente para funcionar de forma confiable. Soluciones: borrar archivos y aplicaciones temporales o que no se usan; pasar archivos a almacenamiento externo o en la nube; instalar más almacenamiento si el problema persiste.</p>
      <p><b>Señal inalámbrica.</b> Una señal débil, o una conexión perdida con el punto de acceso, hace que las apps no carguen contenido ni sincronicen datos. El <b>ícono de red</b> en la barra de notificaciones muestra la intensidad de la señal y el estado de la conexión. Soluciones: verificar el nombre de la red y la contraseña; acercarse al punto de acceso inalámbrico. En la figura las barras bajan al alejarse la laptop (distancias hipotéticas).</p>
      <p><b>Calor.</b> Un dispositivo que se sobrecalienta puede volverse lento, apagarse de forma inesperada o perder la conectividad para protegerse. Causas: mala ventilación, un procesador sobrecargado durante mucho tiempo, un lugar caluroso o soleado. Muchos dispositivos avisan de la temperatura o reducen su rendimiento para enfriarse. Soluciones: revisar que haya buena ventilación, finalizar las tareas de uso elevado, llevar el dispositivo a un lugar más fresco o fuera del sol directo.</p>
      <p>Después de cualquier solución, <b>verifica</b>: las aplicaciones responden con normalidad y se puede acceder a internet y a los recursos de la red.</p>`,
    cam: { target: [ST.meters + 0.2, 3.8, 0.6], az: -4, el: 22, dist: 46 }, lit: 'signal', look: {}, scene: 'meters',
    fig: "Almacenamiento, señal, calor",
  },
  {
    kicker: '1.2', title: "Unirse a una red inalámbrica", sub: "adaptador, SSID, contraseña, verificación",
    body: `
      <p class="lede">Cuatro pasos llevan un dispositivo a una red inalámbrica, y el último es una verificación.</p>
      <p><b>1. Activar la conexión inalámbrica.</b> Enciende el Wi-Fi o asegúrate de que el adaptador inalámbrico esté activo.</p>
      <p><b>2. Encontrar la red.</b> Necesitas su nombre, el <b>identificador de conjunto de servicios (SSID)</b>, y su contraseña si la tiene. Las redes disponibles aparecen en la configuración de red del dispositivo, que suele abrirse desde el área de notificaciones o el menú de configuración. Conéctate solo a redes <b>de confianza</b>: las desconocidas o sin protección pueden dejar que otros accedan a tus datos o a tu dispositivo.</p>
      <p><b>3. Conectar.</b> Selecciona el SSID de la lista. Si la red está protegida, el dispositivo pide su contraseña. Las contraseñas <b>distinguen mayúsculas y minúsculas</b>: en la figura “${M.WRONG}” se rechaza y “${M.PASS}” se acepta.</p>
      <p><b>4. Verificar.</b> Revisa si el ícono de red muestra errores y confirma que puedes acceder a internet y a los recursos de la red.</p>`,
    cam: { target: [ST.join + 0.2, 3.8, 0], az: -4, el: 20, dist: 36 }, lit: 'ssids', look: {}, scene: 'join',
    fig: "Unirse a HomeNet",
  },
  {
    kicker: '1.2', title: "Velocidad para la tarea", sub: "ancho de banda, intensidad de señal, rendimiento del dispositivo",
    body: `
      <p class="lede">Trabajar, ver transmisiones en línea y jugar exigen cosas distintas a un dispositivo y a una red. Los usuarios pueden tomar medidas para mejorar las tres cosas que los limitan.</p>
      <p>El <b>ancho de banda</b> es la cantidad de datos que pueden pasar por una red en un momento dado; determina qué tan rápida es una conexión. Los usuarios pueden liberar ancho de banda <b>desconectando otros dispositivos</b> y <b>pausando actualizaciones o descargas grandes</b>. En la figura (hipotética y simplificada a un reparto parejo) una conexión de ${M.LINK} Mbps compartida por ${M.SHARE_DEV.length} dispositivos da ${M.SHARE_ALL} Mbps a cada uno; con la actualización en pausa y el teléfono apagado, la laptop recibe ${M.SHARE_FEW} Mbps.</p>
      <p>La <b>intensidad de la conexión</b> importa para la confiabilidad: una señal baja causa retardo. Se mejora acercándose al enrutador o al punto de acceso inalámbrico, reduciendo la interferencia de objetos sólidos como las paredes, o cambiando a una conexión <b>Ethernet por cable</b> cuando hay una disponible.</p>
      <p>El <b>procesamiento y el almacenamiento del dispositivo</b> importan en las tareas de uso intenso. Se mejoran cerrando las aplicaciones y pestañas del navegador que no se usan, y borrando las aplicaciones y los archivos que no se usan o que son temporales.</p>`,
    cam: { target: [ST.share + 1.6, 3.0, 0], az: -4, el: 34, dist: 42 }, lit: 'lanes', look: {}, scene: 'share',
    fig: "Una conexión, compartida",
  },
  {
    kicker: '1.3', title: "Lo que cuesta un ataque", sub: "datos, dinero, reputación, el propio dispositivo",
    body: `
      <p class="lede">Los ataques digitales y físicos buscan una sola cosa: el <b>acceso no autorizado</b> a cuentas, datos o dispositivos.</p>
      <p>El acceso no autorizado puede exponer información sensible o personal: registros financieros, datos de salud e <b>información de identificación personal (PII)</b>. Los datos expuestos pueden filtrarse o venderse.</p>
      <p>La información de cuentas comprometidas o de credenciales expuestas puede usarse para cometer <b>fraude</b>, hacer compras o solicitar préstamos. Las víctimas pueden sufrir daños en su historial crediticio, deudas que no contrajeron o un uso indebido de su identidad a largo plazo.</p>
      <p>Para una <b>pequeña empresa u organización</b>, el acceso no autorizado puede dañar su reputación e interrumpir sus operaciones. Información de clientes filtrada, mensajes poco profesionales enviados desde sus cuentas o interrupciones del servicio llevan a perder la confianza, a mala publicidad y a perder clientes.</p>
      <p>El <b>malware</b> puede hacer que un dispositivo se comporte de forma anormal, se vuelva lento, falle o quede inutilizable. Puede dejar que los atacantes accedan a los archivos, vigilen la actividad o tomen el control remoto del dispositivo. Un dispositivo infectado también puede propagar el malware a otros sistemas, como en la figura.</p>`,
    cam: { target: [ST.attack, 3.2, 0.8], az: -4, el: 30, dist: 44 }, lit: 'stolen', look: {}, scene: 'attack',
    fig: "Salen los datos, entra el malware",
  },
  {
    kicker: '1.3', title: "Controles de seguridad", sub: "un control para cada vulnerabilidad",
    body: `
      <p class="lede">Los <b>controles de seguridad</b> se aplican para mitigar vulnerabilidades. Elegir uno exige conocer la vulnerabilidad específica del dispositivo y a qué podría llevar.</p>
      ${tbl(['vulnerability', 'controls'], [
        ["autenticación débil", "contraseñas seguras que son más difíciles de adivinar; <b>autenticación multifactor (MFA)</b>, que añade capas además de la contraseña; <b>biometría</b>, como los escáneres de huellas dactilares y el reconocimiento facial, que usa características físicas únicas"],
        ['phishing', "filtrado de correo para bloquear mensajes maliciosos; capacitar a los usuarios para detectar y reportar el phishing"],
        ["espiar por encima del hombro", "filtros de privacidad que hacen que la pantalla solo se vea de frente; pantallas colocadas lejos de las zonas de mucho tránsito"],
        ['malware', "software antivirus y antimalware, instalado y actualizado con regularidad; sistemas operativos y aplicaciones al día para corregir las vulnerabilidades conocidas"],
      ])}
      <p>El <b>phishing</b> es cuando un adversario envía comunicaciones engañosas, como correos suplantados, sitios web falsos o mensajes urgentes, para engañar a los usuarios y que revelen credenciales o descarguen malware.</p>
      <p>El <b>shoulder surfing</b> (espiar por encima del hombro) es cuando alguien sin autorización mira o graba la pantalla o el teclado de un usuario para reunir información.</p>
      <p>En la figura, sin controles todas las amenazas llegan a la laptop. Con un control para cada una, todas se detienen.</p>`,
    cam: { target: [ST.controls - 2.0, 3.2, 0], az: -4, el: 34, dist: 46 }, lit: 'walls', look: {}, scene: 'controls',
    fig: "Cuatro amenazas, cuatro controles",
  },
  {
    kicker: '1.4', title: "Contraseñas seguras", sub: "complejidad y longitud",
    body: `
      <p class="lede">Una contraseña <b>compleja</b> usa al menos un carácter de cada uno de los cuatro conjuntos de caracteres que suelen exigirse: letras mayúsculas (A–Z, ${M.SETS.upper.length}), letras minúsculas (a–z, ${M.SETS.lower.length}), dígitos (0–9, ${M.SETS.digit.length}) y caracteres especiales (<code>${M.SETS.special.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</code>, ${M.SETS.special.length}).</p>
      <p>Las contraseñas con caracteres de todos los conjuntos son mucho más difíciles de adivinar que las que usan solo uno o dos. Una <b>longitud mínima</b> significa que toda contraseña tiene al menos cierto número de caracteres. Cuanto más larga y compleja es una contraseña, más tarda una herramienta automática en encontrarla.</p>
      <p>La figura lo cuenta. Una contraseña de longitud <i>n</i> formada con <i>s</i> caracteres posibles tiene <i>s</i><sup><i>n</i></sup> combinaciones. Con una herramienta hipotética que prueba ${sci(M.RATE)} intentos por segundo, el peor caso es:</p>
      ${tbl(['password', 'length', 'combinations', "peor caso"], pwRows)}
      <p>Una regla más: las contraseñas seguras no incluyen <b>palabras comunes o fáciles de adivinar</b> ni información personal como fechas de nacimiento, nombres de mascotas o nombres de usuario. “sunshine” es una palabra común, así que una herramienta que prueba con listas de palabras la encuentra de inmediato, mucho antes de los ${span(M.worst('sunshine'))} que permitirían sus letras.</p>`,
    cam: { target: [ST.pw - 2.0, 3.0, 0], az: -2, el: 8, dist: 36 }, lit: 'pwbars', look: {}, scene: 'pw',
    fig: "Combinaciones, por contraseña",
  },
  {
    kicker: '1.4', title: "Bloqueos y frases de contraseña", sub: "frenar al que adivina",
    body: `
      <p class="lede">Un <b>periodo de bloqueo</b> tras cierto número de intentos de inicio de sesión no válidos impide que un adversario adivine contraseñas sin parar.</p>
      <p>Muchas organizaciones bloquean una cuenta tras ${M.LOCK_RANGE[0]}–${M.LOCK_RANGE[1]} intentos no válidos. La duración del bloqueo varía. En la figura (hipotética) la cuenta se bloquea tras ${L.after} fallos durante ${L.minutes} minutos, así que quien adivina hace como máximo ${L.after} × ${24 * 60 / L.minutes} = ${M.PER_DAY} intentos al día. Probar los ${M.PIN.toLocaleString('en-US')} PIN de cuatro dígitos tardaría hasta ${(M.PIN / M.PER_DAY).toFixed(1)} días, en lugar de segundos.</p>
      <p>La herramienta de la figura prueba primero contraseñas comunes y el propio nombre del usuario, y por eso las contraseñas no deben contenerlos.</p>
      <p>Una <b>frase de contraseña</b> es una secuencia de palabras, o una oración, que al usuario le resulta fácil de recordar pero a un adversario difícil de adivinar, como “${M.PWS[M.PWS.length - 1]}”. Las frases de contraseña suelen ser más largas que las contraseñas, lo que aumenta el número total de combinaciones posibles y las hace más resistentes a los ataques automatizados (la última fila de la tabla de la página anterior).</p>`,
    cam: { target: [ST.lock, 3.8, 0], az: -4, el: 18, dist: 38 }, lit: 'padlock', look: {}, scene: 'lock',
    fig: "Bloqueo tras cinco fallos",
  },
  {
    kicker: '1.4', title: "Hábitos seguros en cada cuenta", sub: "phishing, redes, actualizaciones, reutilización, valores predeterminados, configuración",
    body: `
      <p class="lede">Hábitos a nivel de dispositivo y de cuenta que previenen el phishing, el robo de credenciales y la pérdida de datos.</p>
      <p><b>Phishing.</b> Verifica el origen de los mensajes y ten cuidado con los correos o mensajes, sobre todo los que piden información sensible: revisa la dirección de correo del remitente, <b>pasa el cursor sobre los enlaces</b> para ver adónde llevan antes de hacer clic y comunícate con las organizaciones directamente por sus sitios web o teléfonos oficiales.</p>
      <p><b>Redes no confiables.</b> Usa conexiones seguras para los datos sensibles: conéctate mediante redes seguras como una <b>red privada virtual (VPN)</b>, evita las redes públicas desconocidas y asegúrate de que los sitios web usen <b>HTTPS</b>, que cifra el tráfico.</p>
      <p><b>Actualizaciones.</b> Mantén al día el software (aplicaciones y sistemas operativos) y el <b>firmware</b> (software integrado que controla los componentes de hardware), y activa las actualizaciones automáticas para que se corrijan las vulnerabilidades conocidas.</p>
      <p><b>Reutilización.</b> Usa una <b>contraseña segura y única para cada cuenta</b>, de modo que un conjunto de credenciales comprometido no abra nada más. En la figura se vulnera el sitio de juegos: con la misma contraseña en todo, su contraseña filtrada abre también el correo y el banco.</p>
      <p><b>Valores predeterminados.</b> Cambia los nombres de usuario y las contraseñas predeterminados al configurar, sobre todo en enrutadores y cámaras. Los dispositivos del Internet de las cosas (IoT), como las bocinas inteligentes y los termostatos, suelen venir con configuraciones predeterminadas inseguras.</p>
      <p><b>Configuración.</b> Activa la MFA; activa un bloqueo de pantalla con un PIN, una contraseña o un dato biométrico seguros; desactiva la conexión automática a redes inalámbricas abiertas o públicas; desactiva los permisos de las aplicaciones cuando no se usan.</p>`,
    cam: { target: [ST.reuse - 0.8, 3.8, 0.4], az: -4, el: 18, dist: 38 }, lit: 'leak', look: {}, scene: 'reuse',
    fig: "Una vulneración, tres cuentas",
  },
  {
    kicker: '1.4', title: "Proteger una red inalámbrica", sub: "cifrado, WPS, SSID, contraseña",
    body: `
      <p class="lede">Las redes inalámbricas son cómodas, pero cualquiera dentro del alcance puede intentar unirse a ellas o capturar lo que transportan: acceso no autorizado e intercepción de datos.</p>
      <p><b>Cifrar</b> los datos antes de enviarlos hace que a un adversario le cueste mucho más leer los datos capturados. Configura el enrutador o el punto de acceso inalámbrico con el <b>nivel de cifrado más alto disponible</b>:</p>
      ${tbl(["modo de seguridad", "¿usarlo?"], M.MODES.map(([m, ok], i) => [m, ok ? (M.MODE_NOTE[i] === 'recommended' ? "<b>recomendado</b>" : "el requisito mínimo") : "no: inseguro"]))}
      <p>El <b>Wi-Fi Protected Setup (WPS)</b> debe desactivarse.</p>
      <p>Un <b>SSID único</b> y una autenticación robusta evitan que usuarios no autorizados entren al comprometer contraseñas, y una red protegida con contraseña debe tener una contraseña <b>larga, compleja y única</b>.</p>
      <p>En la figura un espía captura una copia del mismo tráfico con cada modo, uno tras otro. Sin cifrado, o con WEP o WPA, se puede leer el inicio de sesión que va dentro; con WPA2 o WPA3 la copia es puro ruido.</p>`,
    cam: { target: [ST.wpa - 0.8, 4.0, 0.4], az: -4, el: 22, dist: 44 }, lit: 'wpaset', look: {}, scene: 'wpa',
    fig: "Cifrado, o no",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  laptop0: { text: "El dispositivo con el problema: apps lentas para responder y un video que no deja de entrecortarse.", facts: s => [['now', M.deviceAt(at(s, 'device')).spin ? 'buffering' : "se reproduce con fluidez"]] },
  ap0: { text: "El punto de acceso inalámbrico por el que se conecta la laptop. Aquí su señal está bien: 3 de 4 barras.", facts: () => [['Wi-Fi', `${M.G0.bars} de 4 barras`]] },
  gauges0: { text: `Lecturas de diagnóstico, revisadas una por una. La CPU y la RAM están altas cuando se mantienen por encima de ${H}; el almacenamiento está bajo con menos de ${M.LOW_STORE}% libre.`, facts: s => { const f = M.deviceAt(at(s, 'device')).fix; return [['CPU', `${M.G0.cpu}%`], ['RAM', `${r0(M.G0.ram + (M.G0.ramFixed - M.G0.ram) * f)}%`], ["almacenamiento libre", `${M.G0.free}%`]]; } },
  steps: { text: "Primero las soluciones rápidas; luego reunir información, plantear una teoría de la causa probable, ordenar las soluciones, aplicar una y verificar.", facts: () => [['steps', M.STEPS.length - 1], ["antes de ellas", "soluciones rápidas"]] },
  case: { text: "Un caso resuelto con el proceso: un video que no deja de entrecortarse. Tiene dos causas.", facts: s => { const p = M.processAt(at(s, 'process')); return [['step', M.STEPS[p.at]], ["última nota", M.NOTES[Math.max(0, p.notes - 1)]]]; } },
  notes: { text: "Documentación: cada paso dado y su resultado, para que la siguiente solución parta de lo que ya se sabe.", facts: s => [['notes', `${Math.min(M.processAt(at(s, 'process')).notes, M.NOTES.length)} of ${M.NOTES.length}`]] },
  loopback: { text: "Si la verificación falla: puede haber más de un problema, o la causa se identificó mal. Aplica la siguiente solución y verifica de nuevo.", facts: () => [["segunda causa", "una actualización grande en otro dispositivo"]] },
  log: { text: "Datos de diagnóstico: mensajes de error y lecturas, la entrada con la que trabaja una herramienta de IA.", facts: () => [["almacenamiento libre", `${r0(M.FREE_PCT)}%`]] },
  aitool: { text: "Una herramienta de IA sugiere una causa probable y una solución a partir de los datos de diagnóstico. Ayuda; no decide.", facts: () => [["causa sugerida", "poco almacenamiento"]] },
  human: { text: "Criterio humano: la solución sugerida se aplica y se comprueba a mano antes de cerrar el caso.", facts: () => [["almacenamiento libre después", `${r0(M.AFTER_PCT)}%`], ['verified', "por una persona"]] },
  procs: { text: "Un administrador de tareas lista cada proceso en ejecución y la CPU y la RAM que usa. Selecciona uno y finaliza la tarea.", facts: s => { const t = M.taskAt(at(s, 'taskmgr')); return [['VideoEdit', t.on > 0.02 ? "no responde" : 'ended']]; } },
  cpu: { text: `Uso de CPU: si se mantiene por encima de ${H}, el procesador está sobrecargado. Solución: finalizar las tareas de uso elevado o que no responden.`, facts: s => [['CPU', `${r0(M.taskAt(at(s, 'taskmgr')).cpu)}%`]] },
  ram: { text: `Uso de RAM: si se mantiene por encima de ${H}, queda poca memoria a corto plazo. Soluciones: borrar archivos temporales; añadir RAM si persiste.`, facts: s => [['RAM', `${r0(M.taskAt(at(s, 'taskmgr')).ram)}% de ${M.RAM_GB} GB`]] },
  storage: { text: `Almacenamiento libre por debajo de ${M.LOW_STORE}%: acceso lento a los archivos, apps degradadas. Soluciones: borrar archivos temporales y que no se usan, pasar archivos a almacenamiento externo o en la nube, añadir almacenamiento.`, facts: s => [['free', `${r0(M.metersAt(at(s, 'meters')).free)}%`]] },
  signal: { text: "La intensidad de la señal baja con la distancia y con las paredes de por medio. Solución: acercarse al punto de acceso, o verificar el nombre de la red y la contraseña.", facts: s => { const m = M.metersAt(at(s, 'meters')); return [['distance', `${m.d.toFixed(1)} m (hipotético)`], ['bars', `${m.bars} de 4`]]; } },
  heat: { text: "Sobrecalentamiento: el dispositivo se vuelve lento o se apaga para protegerse. Soluciones: ventilación, finalizar las tareas de uso elevado, un lugar más fresco.", facts: s => [['vent', M.metersAt(at(s, 'meters')).vent > 0.5 ? 'clear' : 'blocked']] },
  ap: { text: "El punto de acceso transmite su SSID, el nombre de la red, para que los dispositivos la encuentren.", facts: () => [['SSID', M.SSIDS[0][0]], ['protected', 'yes']] },
  ssids: { text: "Redes disponibles, en la configuración de red. Elige una de confianza; evita las redes desconocidas o abiertas.", facts: () => M.SSIDS.map(([n, sec]) => [n, sec ? 'secured' : 'open']) },
  joiner: { text: "La laptop: adaptador inalámbrico encendido, SSID seleccionado, contraseña escrita exactamente (distingue mayúsculas y minúsculas), conexión verificada.", facts: s => { const j = M.joinAt(at(s, 'join')); return [['status', j.verify > 0.5 ? "conectado, verificado" : j.wrong > 0.5 ? "contraseña incorrecta" : j.on > 0.5 ? "Wi-Fi activado" : "Wi-Fi desactivado"]]; } },
  router1: { text: `El enrutador doméstico y su conexión de ${M.LINK} Mbps (hipotética): el ancho de banda que comparten todos los dispositivos.`, facts: () => [['connection', `${M.LINK} Mbps`]] },
  lanes: { text: "Cada dispositivo activo toma una parte del ancho de banda. Con menos dispositivos y sin descargas grandes queda más para la tarea que importa.", facts: s => { const n = M.shareAt(at(s, 'share')).n; return [["dispositivos activos", r0(n)], ["parte de la laptop", `${r0(M.LINK / n)} Mbps`]]; } },
  hogs: { text: "Las otras demandas: una consola que descarga una actualización grande y un teléfono que ahora no necesita la red.", facts: () => [['fix', "pausar la actualización, desconectar el teléfono"]] },
  victim: { text: "El dispositivo y los datos que contiene: cuentas, archivos e información personal.", facts: () => M.DATA.map((d, i) => [`${i + 1}`, d]) },
  stolen: { text: "Copias de los datos expuestos, filtradas o vendidas, y luego usadas para fraudes, compras o préstamos a nombre de la víctima.", facts: () => [['harm', "daño crediticio, deudas, uso indebido de la identidad"]] },
  attacker: { text: "Un adversario con acceso no autorizado, conseguido por vía digital o física.", facts: () => [['goal', "cuentas, datos, dispositivos"]] },
  malware: { text: "Malware: comportamiento anormal, lentitud, fallos; acceso a los archivos, vigilancia, control remoto; propagación a otros sistemas.", facts: s => [['spread', M.attackAt(at(s, 'attack')).spread > 0.99 ? "dos dispositivos más" : "aún no"]] },
  threats: { text: "Cuatro amenazas comunes para un dispositivo.", facts: () => M.THREATS.map(([a], i) => [`${i + 1}`, a]) },
  walls: { text: "Un control de seguridad para cada vulnerabilidad: se elige sabiendo cuál es la vulnerabilidad y a qué podría llevar.", facts: () => M.THREATS.map(([a, c]) => [a, c]) },
  protected: { text: "El dispositivo que protegen los controles.", facts: s => [['controls', M.controlsAt(at(s, 'controls')).walls > 0.5 ? "en su lugar" : 'none']] },
  charsets: { text: "Los cuatro conjuntos de caracteres: una contraseña compleja tiene al menos uno de cada uno.", facts: () => Object.keys(M.SETS).map(k => [M.SET_NAMES[k], M.SETS[k].length]) },
  pwbars: { text: "Combinaciones: el número de caracteres posibles, elevado a la longitud. Potencias de diez: cada paso de la cuadrícula hacia la derecha es 10¹⁰ veces más.", facts: s => { const p = M.PWS[M.pwAt(at(s, 'pw')).k]; return [['password', p], ['combinations', sci(M.combos(p))], ["peor caso", span(M.worst(p))]]; } },
  guesses: { text: "Una herramienta automática que adivina: primero contraseñas comunes y datos personales.", facts: s => [["intentos acertados", M.lockAt(at(s, 'lock')).hits]] },
  login: { text: `El inicio de sesión cuenta los intentos no válidos y se bloquea tras ${L.after}.`, facts: s => [["intentos no válidos", `${M.lockAt(at(s, 'lock')).tried} of ${L.after}`]] },
  padlock: { text: `Bloqueo: sin más intentos durante ${L.minutes} minutos (hipotético), así que como máximo ${M.PER_DAY} al día.`, facts: s => [['account', M.lockAt(at(s, 'lock')).locked ? 'locked' : "abierto a intentos"]] },
  accounts: { text: "Tres cuentas. Con una sola contraseña para todas, vulnerar una es vulnerarlas todas; con contraseñas únicas se queda en una.", facts: s => [['passwords', M.reuseAt(at(s, 'reuse')).unique ? 'unique' : "la misma en las tres"]] },
  leak: { text: "La contraseña filtrada del sitio vulnerado, probada por un adversario en las otras cuentas del usuario.", facts: s => [['opens', M.reuseAt(at(s, 'reuse')).unique ? "solo el sitio de juegos" : "las tres cuentas"]] },
  air: { text: "El tráfico inalámbrico viaja por el aire: cualquiera dentro del alcance puede capturar una copia.", facts: () => [['between', "punto de acceso y laptop"]] },
  snoop: { text: "La copia del espía: legible cuando la red es abierta o usa WEP o WPA, ruido con WPA2 o WPA3.", facts: s => { const k = M.wpaAt(at(s, 'wpa')).k; return [['mode', M.MODES[k][0]], ['readable', M.MODES[k][1] ? 'no' : 'yes']]; } },
  wpaset: { text: "La configuración de seguridad inalámbrica del enrutador: el cifrado más alto disponible (WPA3; al menos WPA2), WPS desactivado, un SSID único, una contraseña larga y compleja.", facts: s => { const k = M.wpaAt(at(s, 'wpa')).k; return [['mode', M.MODES[k][0]], ['verdict', M.MODE_NOTE[k]]]; } },
};
