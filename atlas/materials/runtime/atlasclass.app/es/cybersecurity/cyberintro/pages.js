// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every person, message, network and log is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const sci = v => { const e = Math.floor(Math.log10(v)); return `${(v / 10 ** e).toFixed(1)} × 10<sup>${e}</sup>`; };
const time = s => s < 86400 ? `${(s / 3600).toFixed(1)} hours` : `${sci(s / M.YEAR_S)} years`;
const n0 = v => Math.round(v).toLocaleString('en-US');
const [KP, KF, KR] = M.KINDS;
const lst = a => `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Introducción a la seguridad", sub: "ingeniería social, contraseñas, Wi-Fi público e IA",
    body: `
      <p class="lede">Un adversario rara vez rompe un sistema de frente. Busca la entrada más fácil: una persona a la que se pueda convencer de actuar, una contraseña que se pueda adivinar, una red que se pueda falsificar.</p>
<p>La figura ejecuta tres de esas vías contra un mismo objetivo, una tras otra. Un <b>mensaje</b> hecho para que el objetivo haga clic (ingeniería social); una ráfaga de <b>intentos</b> contra una contraseña débil (autenticación débil); y una <b>red Wi-Fi falsa</b> con casi el mismo nombre que la de la cafetería, que pasa el tráfico del objetivo al adversario (Wi-Fi público).</p>
<p>Este capítulo es la Unidad 1 de AP Ciberseguridad, de unas ${M.PERIODS} sesiones de clase en el marco del curso. Abarca la ingeniería social (1.1), las señales de un ataque a contraseñas y la autenticación más fuerte (1.2), los adversarios y los ataques a redes públicas (1.3), cómo usan la IA los adversarios (1.4) y cómo la usan los defensores (1.5).</p>
<p>La unidad inicia las tres habilidades del curso: explicar cómo una vulnerabilidad genera <b>riesgo</b>, encontrar maneras de <b>mitigarlo</b> y <b>detectar</b> ataques a partir de señales de actividad sospechosa en los registros, llamadas <b>indicadores de compromiso</b> (IoC). El examen pondera las habilidades, no las unidades: ${lst(M.SKILLS)} valen cada una ${M.SKILL_W} de la sección de opción múltiple.</p>`,
    cam: { target: [ST.open - 0.2, 1.2, -0.6], az: -4, el: 26, dist: 44 }, lit: 'adversary', look: {}, scene: 'open',
    fig: "Tres vías de ataque",
  },
  {
    kicker: '1.1', title: "Ingeniería social", sub: "manipular a las personas, no a las máquinas",
    body: `
      <p class="lede">Los ataques de <b>ingeniería social</b> usan tácticas psicológicas para manipular a los usuarios y lograr que revelen información sensible, descarguen un archivo malicioso o hagan clic en un enlace malicioso.</p>
<p>Lograr que un objetivo revele información se llama <b>elicitación</b>. Las otras dos acciones le dan al adversario una vía para entrar al dispositivo del objetivo o a una página donde este escribe una contraseña.</p>
<p>La ingeniería social puede hacerse en persona, pero suele hacerse por <b>correo electrónico</b>, por <b>mensaje de texto</b> o mediante <b>mensajes de redes sociales</b>. La figura envía un mensaje por cada canal y muestra la acción que busca: por ${M.CHANNELS[0][1]}, ${M.ACTIONS[0]}; por ${M.CHANNELS[1][1]}, ${M.ACTIONS[1]}; por ${M.CHANNELS[2][1]}, ${M.ACTIONS[2]}.</p>
<p>No hace falta ninguna falla técnica: el ataque funciona si el objetivo hace lo que el mensaje pide. Por eso la defensa empieza por reconocer el mensaje.</p>`,
    cam: { target: [ST.se - 0.2, 2.2, 0], az: -4, el: 8, dist: 40 }, lit: 'channels', look: {}, scene: 'se',
    fig: "Tres canales, tres acciones",
  },
  {
    kicker: '1.1', title: "Intimidación y urgencia", sub: "por qué la gente actúa antes de pensar",
    body: `
      <p class="lede">Los adversarios suelen usar dos tácticas psicológicas. La <b>intimidación</b> consiste en amenazar al objetivo con consecuencias negativas si no obedece. La <b>urgencia</b> consiste en crear motivos para que el objetivo actúe con rapidez.</p>
<p>Ambas se apoyan en principios psicológicos comunes. La intimidación aprovecha la aversión natural del ser humano a las consecuencias negativas: al llamar la atención sobre ellas, el adversario usa el <b>miedo</b> para incitar al objetivo a actuar. La urgencia aprovecha la respuesta natural de reaccionar con rapidez ante necesidades con límite de tiempo: un objetivo que se siente presionado a responder <b>no se toma el tiempo</b> de considerar si la acción es razonable o segura.</p>
<p>La figura ilumina, una por una, las señales de un correo de phishing hipotético:</p>
${pre(M.EMAIL)}
<p>Urgencia: “en un plazo de ${M.DEADLINE_H} horas”, en el asunto y otra vez en el cuerpo. Intimidación: la cuenta “eliminada de forma permanente”, los archivos “perdidos”. Y dos indicadores más: el dominio del remitente <code>papertrai1-support.example</code> imita al real <code>papertrail.example</code> con un uno en lugar de la l, y el enlace lleva a ese dominio parecido.</p>
<p>La respuesta segura es ir más despacio: no uses el enlace del mensaje; entra tú mismo al sitio o a la app reales y comprueba.</p>`,
    cam: { target: [ST.cues + 0.9, 2.4, 0], az: 0, el: 6, dist: 50 }, lit: 'cuetags', look: {}, scene: 'cues',
    fig: "Las señales de un correo de phishing",
  },
  {
    kicker: '1.1', title: "Lo que pierden las víctimas", sub: "información, códigos y el control de un dispositivo",
    body: `
      <p class="lede">El daño de un ataque de ingeniería social depende de lo que entregue la víctima.</p>
<p><b>Información personal</b> que podría llevar a una suplantación: nombre, número de teléfono, domicilio, lugar de trabajo, nombres de mascotas, fecha de nacimiento. Son los mismos datos que muchos sitios web usan como <b>preguntas de seguridad</b> para verificar la identidad. En la figura, ${M.INFO.map(([k]) => k).join(', ')} de la víctima llegan al adversario, que responde “${M.CHALLENGE.q}” con “${M.CHALLENGE.a}”.</p>
<p><b>Información segura</b> como una <b>contraseña de un solo uso</b> (OTP) o un código de inicio de sesión. Con el código ${M.OTP}, el adversario puede iniciar sesión en un servicio <b>como la víctima</b>.</p>
<p><b>Malware.</b> Una descarga o un clic pueden instalar malware en el dispositivo, robar información del navegador web (aquí ${lst(M.STOLEN)}) o dirigir a la víctima a un sitio web donde se capturan sus credenciales de acceso.</p>`,
    cam: { target: [ST.impact, 2.2, 0], az: 0, el: 8, dist: 36 }, lit: 'handed', look: {}, scene: 'impact',
    fig: "Información, un código, malware",
  },
  {
    kicker: '1.2', title: "Señales de un ataque a contraseñas", sub: "leer el registro de inicios de sesión de una cuenta",
    body: `
      <p class="lede">En un <b>ataque de contraseñas en línea</b>, los adversarios intentan iniciar sesión en un dispositivo o servicio con contraseñas comunes, patrones comunes de contraseñas o contraseñas robadas.</p>
<p>Señales de uno, en un registro de inicios de sesión: <b>muchos intentos fallidos en poco tiempo</b>, intentos de inicio de sesión a <b>horas inusuales</b> e intentos desde <b>dispositivos desconocidos</b>.</p>
<p>La actividad de una cuenta hipotética:</p>
${pre([M.LOG_HEAD, ...M.LOG.map(M.logLine)])}
<p>El propietario inicia sesión desde una laptop conocida a las ${M.HOME.ip}, en fines de semana y por la tarde (azul en la gráfica). Luego, de madrugada un martes, llegan ${M.failsFrom(M.ATTACK.ip)} intentos fallidos desde un dispositivo desconocido en ${M.ATTACK.ip}, con ${M.ATTACK.every} s de diferencia entre uno y otro y ${M.BURST_S} s del primero al último: todas las señales a la vez (rojo). El acceso exitoso que sigue es la peor línea del registro: el ataque funcionó y la cuenta ya no es solo del propietario.</p>
<p>Una ráfaga tan regular es un script, no una persona escribiendo. Contar los fallos por dirección IP y por minuto es como un defensor la detecta.</p>`,
    cam: { target: [ST.log - 1.6, 3.2, 0], az: 0, el: 4, dist: 64 }, lit: 'burst', look: {}, scene: 'log',
    fig: "Una ráfaga de inicios de sesión fallidos",
  },
  {
    kicker: '1.2', title: "Autenticación débil", sub: "patrones y diccionarios construidos a partir de una vida",
    body: `
      <p class="lede">Muchas personas crean contraseñas con patrones comunes, y los adversarios los conocen.</p>
<p>Los patrones: empezar con una o dos palabras, agregar un número de dos dígitos (a menudo un año) y poner un carácter especial al final; incluir nombres de familiares o mascotas; incluir fechas con significado personal.</p>
<p>Así que un adversario arma un <b>diccionario</b> de contraseñas posibles con información personal reunida sobre el objetivo (cumpleaños, aniversario, nombres de mascotas y familiares), y una <b>herramienta automatizada</b> las prueba una tras otra.</p>
<p>En la figura el adversario conoce la mascota (${M.TARGET.pet}), la hermana (${M.TARGET.sister}) y el mes y año de nacimiento (${M.TARGET.month}/${M.TARGET.born}) de un objetivo hipotético. ${D()} da ${M.DICT.length} candidatas. La contraseña del objetivo, ${M.SECRET}, sigue el patrón al pie de la letra: es el intento ${M.HIT + 1}.</p>`,
    cam: { target: [ST.dict - 0.9, 2.6, 0], az: 0, el: 6, dist: 52 }, lit: 'dictionary', look: {}, scene: 'dict',
    fig: "Un diccionario a partir de información personal",
  },
  {
    kicker: '1.2', title: "Largas, aleatorias y únicas", sub: "contraseñas que un diccionario no encuentra",
    body: `
      <p class="lede">Los usuarios deben crear contraseñas <b>largas</b>, <b>aleatorias</b> y <b>únicas</b>, y evitar nombres, fechas u otras palabras o números con significado personal.</p>
<p>Largas y aleatorias hacen inútil adivinarlas. La figura cuenta las contraseñas que un atacante debe probar (escala logarítmica), a ${M.RATE.toLocaleString('en-US')} intentos por segundo hipotéticos; en promedio, la correcta aparece a la mitad:</p>
${tbl(['password', 'possible', "tiempo promedio"], M.KINDS.map(k => [`${k.name}<br><code>${esc(k.ex)}</code>`, `${k.how} = ${sci(k.count)}`, time(M.avgSeconds(k))]))}
<p>El patrón cae en ${time(M.avgSeconds(KP))}, y un diccionario con las palabras del propio objetivo es mucho más pequeño aún. Cinco palabras al azar tardan unos ${time(M.avgSeconds(KF))}.</p>
<p>Que sean <b>únicas</b> importa porque las contraseñas robadas se prueban en otros sitios: una contraseña reutilizada de un sitio vulnerado ya no es una conjetura en absoluto.</p>
<p>Un <b>administrador de contraseñas</b> puede generar y guardar contraseñas fuertes (como los 16 caracteres al azar), o el usuario puede crear <b>frases de contraseña</b> largas y únicas para sus cuentas.</p>`,
    cam: { target: [ST.strength + 0.2, 2.2, 0], az: 0, el: 6, dist: 30 }, lit: 'krandom', look: {}, scene: 'strength',
    fig: "Cuántas contraseñas hay que probar",
  },
  {
    kicker: '1.2', title: "Autenticación multifactor", sub: "una contraseña no basta por sí sola",
    body: `
      <p class="lede">Cuando está disponible, los usuarios deben activar la <b>autenticación multifactor</b> (MFA), que exige una prueba adicional de identidad, como un código de un solo uso, además de la contraseña.</p>
<p>La MFA es una capa extra de seguridad: una contraseña adivinada, obtenida por phishing o robada ya no basta para abrir la cuenta.</p>
<p>La figura ejecuta dos veces el mismo formulario de inicio de sesión. Un adversario con la contraseña robada pasa el primer paso y luego se le pide el código enviado al teléfono del propietario, que no tiene: denegado. El propietario escribe la misma contraseña y luego el código (${M.MFA_CODE}, hipotético) de su teléfono: sesión iniciada.</p>
<p>La MFA es una de las razones por las que los ataques de 1.1 piden códigos de un solo uso. Una víctima que le dicta el código a un adversario entrega también el segundo factor: un servicio real nunca lo pide.</p>`,
    cam: { target: [ST.mfa - 0.2, 2.0, 0], az: 0, el: 8, dist: 28 }, lit: 'factor', look: {}, scene: 'mfa',
    fig: "Una contraseña robada y luego un código",
  },
  {
    kicker: '1.3', title: "Adversarios", sub: "habilidad y motivación",
    body: `
      <p class="lede">Los adversarios pueden clasificarse por su <b>nivel de habilidad</b>.</p>
<p>Los <b>adversarios de baja habilidad</b> dependen de herramientas cibernéticas maliciosas creadas por otros que pueden comprarse en línea. Las herramientas que usan explotan <b>vulnerabilidades conocidas</b>.</p>
<p>Los <b>adversarios de alta habilidad</b> pueden crear nuevas herramientas cibernéticas maliciosas o modificar las existentes para adaptarse a nuevas técnicas y herramientas defensivas. También pueden descubrir vulnerabilidades no documentadas, conocidas como <b>días cero</b>.</p>
<p>En la figura, el adversario de baja habilidad compra una herramienta y la usa en una de las ${M.KNOWN_VULNS} vulnerabilidades conocidas del sistema; el de alta habilidad construye una y encuentra una vulnerabilidad que nadie había registrado.</p>
<p>Los adversarios también tienen una variedad de <b>motivaciones</b>: ${lst(M.MOTIVES)}. Saber quién es el adversario y por qué actúa le dice al defensor qué es probable que ataque y con cuánta fuerza.</p>`,
    cam: { target: [ST.adv - 1.4, 2.2, 0], az: 0, el: 10, dist: 50 }, lit: 'highskill', look: {}, scene: 'adv',
    fig: "De baja y de alta habilidad",
  },
  {
    kicker: '1.3', title: "El gemelo malvado", sub: "una red inalámbrica con nombre parecido",
    body: `
      <p class="lede">En un ataque de <b>gemelo malvado</b> (evil twin), un adversario instala su propio punto de acceso inalámbrico (WAP) con un identificador de conjunto de servicios (SSID), el nombre de la red, parecido o idéntico al de una red objetivo.</p>
<p>Las víctimas pueden elegir y conectarse sin saberlo al gemelo malvado, lo que permite al adversario capturar su tráfico de red. En la figura, la red de una cafetería (hipotética) se llama “${M.SSID.real}”; la del adversario, a su lado, “${M.SSID.twin}”. La laptop se une al gemelo y cada paquete pasa por las manos del adversario.</p>
<p>Lo que el adversario puede leer depende del protocolo. <b>No puede leer el tráfico que usa un protocolo cifrado como HTTPS</b>: esos paquetes siguen sellados. Una <b>consulta DNS</b> sin cifrar (la laptop preguntando dónde está ${M.DNSQ}) sí puede leerse y muestra qué sitios visita la víctima.</p>
<p>La defensa: verifica que el nombre de cualquier red inalámbrica a la que te conectes <b>coincida exactamente</b> con el de la red a la que quieres conectarte. Una red falsa también puede mostrar una página de inicio de sesión falsa (un portal cautivo) que pide la contraseña de una cuenta; no se la des.</p>`,
    cam: { target: [ST.twin - 0.6, 1.2, 0.4], az: -4, el: 30, dist: 44 }, lit: 'eviltwin', look: {}, scene: 'twin',
    fig: "Un gemelo malvado",
  },
  {
    kicker: '1.3', title: "Inhibición de señal y war driving", sub: "dos ataques inalámbricos más",
    body: `
      <p class="lede">En un ataque de <b>inhibición de señal</b> (jamming), un adversario inunda un área con una señal electromagnética (EM) potente en el mismo rango de frecuencia que la red inalámbrica.</p>
<p>La señal de inhibición impide el tráfico legítimo entre el punto de acceso (AP) y sus usuarios. Un ataque que impide a los usuarios acceder a los recursos es un ataque de <b>denegación de servicio</b> (DoS). A la izquierda de la figura, mientras el inhibidor está encendido, el tráfico de los usuarios se detiene.</p>
<p>En un ataque de <b>war driving</b>, los adversarios intentan detectar los <b>beacons</b> de las redes inalámbricas, los anuncios que envía un punto de acceso, mientras conducen o caminan alrededor de un objetivo.</p>
<p>Una señal detectada le dice al adversario el tipo de red inalámbrica que se usa (aquí la hipotética “${M.BEACON.ssid}”, ${M.BEACON.security}) y muestra hasta dónde se extiende la señal <b>fuera del edificio</b>. A la derecha, el auto capta la red del personal durante cerca de ${Math.round(M.HEARD_FRAC * 100)} % de su recorrido, todo fuera de los muros: lugares desde los que un adversario podría trabajar sin entrar nunca.</p>`,
    cam: { target: [ST.jam + 1.0, 0.6, 0], az: -2, el: 38, dist: 64 }, lit: 'jammer', look: {}, scene: 'jam',
    fig: "Un inhibidor de señal; un auto que escucha beacons",
  },
  {
    kicker: '1.3', title: "Cómo proteger tus datos en una red Wi-Fi pública", sub: "cifrado y una VPN",
    body: `
      <p class="lede">La mayoría de los protocolos de internet están cifrados para proteger el tráfico de red. Pero no todo lo está, así que cada persona puede sopesar la <b>sensibilidad de sus datos</b> al decidir si se une o no a una red Wi-Fi sin cifrar.</p>
<p>Algunos datos, como las <b>consultas DNS</b>, pueden ser vulnerables en una red sin cifrar: cualquiera cercano, o el dueño de la red, podría saber qué sitios se visitan.</p>
<p>Se puede considerar una <b>red privada virtual</b> (VPN), que cifra todo el tráfico hasta el sistema del operador de la VPN. En la figura el tráfico viaja dentro del túnel, más allá del punto de acceso de la cafetería y del proveedor de servicios, que solo ven datos cifrados.</p>
<p>La VPN no hace el tráfico invisible para todos. Se descifra en el servidor de la VPN: <b>el proveedor de la VPN puede ver el tráfico</b>. Una VPN traslada la confianza de la cafetería y del proveedor de servicios al operador de la VPN.</p>
<p>En conjunto, los hábitos son: unirte solo a la red cuyo nombre coincida exactamente con el que buscas, preferir conexiones cifradas como HTTPS y usar una VPN cuando los datos importan.</p>`,
    cam: { target: [ST.vpn, 0.8, 0], az: -4, el: 20, dist: 50 }, lit: 'tunnel', look: {}, scene: 'vpn',
    fig: "Un túnel VPN",
  },
  {
    kicker: '1.4', title: "Voces clonadas con IA", sub: "suplantación y un secreto compartido",
    body: `
      <p class="lede">Los adversarios pueden usar herramientas con IA que aprovechan <b>muestras de voz e imagen</b> existentes de una persona para crear un avatar digital de ella.</p>
<p>Con una de ellas, un adversario puede hacerse pasar por alguien por teléfono o incluso en una videollamada, lo que puede llevar a una pérdida económica o a compartir información sensible o privada. A medida que más organizaciones adoptan la <b>autenticación por voz</b>, la suplantación de voz tiene un impacto potencial mayor.</p>
<p>En la figura (hipotética), ${M.VOICE_S} s de la voz de un adolescente, tomados de ${M.POSTS} videos públicos, bastan para que una herramienta la clone. La voz clonada llama a un familiar, angustiada, para pedirle dinero para la fianza.</p>
<p>La protección: establece <b>secretos compartidos</b> con amigos cercanos y familiares, una palabra o frase secreta que solo conozcan ustedes dos, para autenticarse mutuamente en situaciones de mucho riesgo. El familiar pide la palabra y el clon no tiene respuesta.</p>
<p>Y activa la <b>MFA</b>: si un adversario clona una voz para entrar a un sistema con autenticación por voz, exigir un segundo factor aún puede mantenerlo fuera.</p>`,
    cam: { target: [ST.clone - 1.4, 2.6, 0], az: 0, el: 6, dist: 50 }, lit: 'fakecall', look: {}, scene: 'clone',
    fig: "Llama una voz clonada",
  },
  {
    kicker: '1.4', title: "IA generativa en un ataque", sub: "phishing, filtraciones, envenenamiento y reconocimiento",
    body: `
      <p class="lede">Las herramientas de IA generativa, como los <b>modelos de lenguaje grandes</b> (LLM), ayudan a los adversarios de varias maneras.</p>
<p><b>Phishing en cualquier idioma.</b> El lenguaje poco natural ha sido una forma de detectar el phishing escrito por personas que no son hablantes nativos. Con un LLM, los mensajes en cualquier idioma del objetivo se leen como si los hubiera escrito un hablante nativo, así que esa pista desaparece.</p>
<p><b>Extracción de información.</b> Los adversarios pueden diseñar prompts que extraigan información segura o sensible de un LLM; puede venir de la <b>entrada del usuario</b> y de los grandes conjuntos de datos con que se entrenó el modelo. <b>Envenenamiento.</b> Los adversarios pueden publicar o modificar sitios web con información falsa para que se incluya en el conjunto de entrenamiento de un LLM y el modelo la repita (en la figura, un número falso de línea de ayuda).</p>
<p><b>Reconocimiento y código.</b> Las herramientas de IA pueden rastrear internet para reunir lo que un objetivo ha publicado en redes sociales y sitios web públicos, y las herramientas de programación con IA pueden ayudar a escribir malware nuevo, modificar el código de una aplicación para que actúe de forma maliciosa o encontrar vulnerabilidades en bases de código grandes.</p>
<p>Protecciones: no introduzcas datos personales ni sensibles en herramientas de IA como chatbots o asistentes virtuales (algunas reutilizan lo que escribes para entrenarse) y evalúa con cuidado lo que produce la IA, verificándolo con fuentes confiables, estables y no basadas en IA.</p>`,
    cam: { target: [ST.llm - 1.0, 2.8, 0], az: 0, el: 6, dist: 50 }, lit: 'llm', look: {}, scene: 'llm',
    fig: "Un LLM usado contra sus usuarios",
  },
  {
    kicker: '1.5', title: "La IA en la defensa, con un revisor", sub: "configuraciones, código y reglas de detección",
    body: `
      <p class="lede">Los defensores también usan herramientas con IA, y la regla es siempre la misma: una persona con conocimientos revisa la recomendación antes de usarla.</p>
<p>Las herramientas de IA pueden revisar <b>configuraciones de seguridad</b>, como reglas de cortafuegos y controles de acceso, y recomendar opciones más seguras: las verifica un <b>técnico de seguridad</b> con conocimientos. Pueden analizar el <b>código de las aplicaciones</b> para identificar vulnerabilidades y recomendar mitigaciones: las revisa un <b>programador</b> con conocimientos. Pueden sugerir <b>reglas para sistemas de detección automatizados</b>: las revisa un <b>ingeniero de detección</b> con conocimientos antes de agregarlas.</p>
<p>En la figura (hipotética) una herramienta hace ${M.RECS.length} recomendaciones:</p>
${tbl(['recommendation', "revisado por", 'result'], M.RECS.map(r => [`${r.kind}: ${r.text}`, r.who, r.ok ? 'approved' : 'rejected']))}
<p>${M.APPLIED} son sólidas y pasan al sistema en vivo. La última dejaría a todos los usuarios sin acceso al servidor de archivos, así que el técnico la rechaza. La herramienta es rápida; el revisor sabe para qué sirve el sistema.</p>`,
    cam: { target: [ST.review - 0.8, 2.2, 0], az: 0, el: 10, dist: 46 }, lit: 'reviewer', look: {}, scene: 'review',
    fig: "Cada recomendación, revisada",
  },
  {
    kicker: '1.5', title: "Detección más rápida y precisa", sub: "millones de eventos, unas pocas alertas",
    body: `
      <p class="lede">De los millones de eventos digitales que ocurren cada día en una red, algunos probablemente representan a un adversario en acción. Los humanos no pueden examinarlos todos con cuidado.</p>
<p>Una red hipotética registra ${n0(M.EVENTS)} eventos al día. Un analista que revisa con cuidado uno por minuto cubre ${M.PER_SHIFT} en un turno de ${M.SHIFT_H} horas: hacen falta ${n0(M.DAYS_ALL)} turnos para los eventos de un solo día.</p>
<p>Las herramientas con IA pueden <b>entrenarse</b> para analizar con rapidez los eventos digitales y separar los que probablemente son maliciosos de los inofensivos. Si la herramienta marca ${(M.FLAG_RATE * 100).toFixed(2)} % de ellos, son ${n0(M.FLAGGED)} al día: el turno de un analista.</p>
<p>Las herramientas pueden programarse para <b>alertar</b> al personal humano de ciberseguridad cuando detectan actividad probablemente maliciosa, o para tomar <b>acciones correctivas específicas</b> según su tipo: en la figura, bloquear la dirección ${M.BLOCKED_IP}.</p>
<p>Así, los equipos de detección de amenazas y respuesta atrapan la actividad maliciosa e intervienen con rapidez, evitando pérdidas, perjuicios, daños y destrucción de la infraestructura digital y de los datos.</p>`,
    cam: { target: [ST.triage - 2.4, 1.6, 0], az: 0, el: 14, dist: 46 }, lit: 'sorter', look: {}, scene: 'triage',
    fig: "Eventos clasificados en alertas",
  },
];
function D() { return `${M.D_WORDS.length} palabras × ${M.D_NUMS.length} números (${M.D_NUMS.join(', ')}) × ${M.D_SYMS.length} símbolos (${M.D_SYMS.join(' ')})`; }

const at = (s, k) => M.U(s, k);
export const PLATES = {
  target: { text: "El objetivo: una persona y una laptop. Cada vía actúa a través de la persona, una contraseña o la red.", facts: () => [['avenues', M.AVENUES.length]] },
  adversary: { text: "El adversario: prueba la entrada más fácil.", facts: s => [['now', M.AVENUES[M.openAt(at(s, 'open')).k][2]]] },
  msg: { text: "Ingeniería social: un mensaje diseñado para que el objetivo haga clic, descargue o revele algo.", facts: () => [["tema de la unidad", '1.1']] },
  login: { text: "Autenticación débil: una herramienta automatizada adivina hasta que una contraseña funciona.", facts: () => [["tema de la unidad", '1.2']] },
  wifi: { text: "Wi-Fi público: una red con nombre parecido al de la cafetería, operada por el adversario.", facts: () => [['real', `“${M.SSID.real}”`], ['fake', `“${M.SSID.twin}”`]] },
  seadv: { text: "El adversario actúa sobre el comportamiento del objetivo con tácticas psicológicas.", facts: () => [['tactics', "intimidación, urgencia"]] },
  victim: { text: "Se le pide al objetivo que realice una acción.", facts: () => M.ACTIONS.map((a, i) => [`${i + 1}`, a]) },
  channels: { text: "La ingeniería social suele hacerse por correo electrónico, mensaje de texto o mensajes de redes sociales; también puede ser en persona.", facts: s => [['now', M.CHANNELS[M.seAt(at(s, 'se')).k][1]]] },
  action: { text: "Lo que quiere el adversario: información (elicitación), una descarga maliciosa o un clic en un enlace malicioso.", facts: s => [['now', M.ACTIONS[M.seAt(at(s, 'se')).k]]] },
  email: { text: "Un correo de phishing hipotético. El servicio y los dos dominios son inventados (.example está reservado para ejemplos).", facts: () => [['sender', 'papertrai1-support.example'], ["dominio real", 'papertrail.example']] },
  cuetags: { text: "Los indicadores: urgencia e intimidación (las tácticas), un remitente parecido y un enlace parecido.", facts: s => { const c = M.CUES[M.cuesAt(at(s, 'cues')).k]; return [['cue', c.kind], ['what', c.what]]; } },
  clock: { text: "Urgencia: un motivo para actuar ya, antes de detenerse a comprobar.", facts: () => [['deadline', `${M.DEADLINE_H} hours`]] },
  victim2: { text: "La víctima entrega algo: información, un código o un clic que ejecuta malware.", facts: s => [['now', M.IMPACTS[M.impactAt(at(s, 'impact')).k]]] },
  adv2: { text: "Entonces el adversario actúa como la víctima.", facts: () => [["respuesta de seguridad", M.CHALLENGE.a], ["código de un solo uso", M.OTP]] },
  account: { text: "La cuenta de la víctima: las preguntas de seguridad y los códigos de un solo uso se interponen entre ella y el adversario, hasta que la víctima los entrega.", facts: () => [['challenge', M.CHALLENGE.q]] },
  handed: { text: "Lo que se entrega decide el impacto: suplantación, un inicio de sesión como la víctima o un dispositivo con malware.", facts: () => [['information', M.INFO.map(([k]) => k).join(', ')], ['code', M.OTP], ['malware', M.MALWARE]] },
  logbook: { text: "El registro de inicios de sesión de una cuenta hipotética: día y hora, dirección IP, dispositivo, resultado.", facts: () => [['entries', M.LOG.length], ['failed', M.LOG.filter(e => !e.ok).length]] },
  burst: { text: "Las señales de un ataque de contraseñas en línea, todas a la vez: muchos fallos en poco tiempo, a una hora inusual, desde un dispositivo desconocido.", facts: () => [["dirección IP", M.ATTACK.ip], ["intentos fallidos", M.failsFrom(M.ATTACK.ip)], ['over', `${M.BURST_S} s`], ['then', "un acceso exitoso"]] },
  known: { text: "Los inicios de sesión del propio propietario: una laptop conocida, por las tardes y en fines de semana.", facts: () => [["dirección IP", M.HOME.ip], ['device', "una laptop conocida"]] },
  personal: { text: "Información personal reunida sobre el objetivo (hipotética).", facts: () => [['pet', M.TARGET.pet], ['sister', M.TARGET.sister], ['born', `${M.TARGET.month}/${M.TARGET.born}`]] },
  pattern: { text: "Un patrón común: una o dos palabras, un número de dos dígitos (a menudo un año), un carácter especial al final.", facts: () => [['example', M.SECRET]] },
  dictionary: { text: "Todas las combinaciones de las palabras, los números y los símbolos comunes del objetivo.", facts: () => [['candidates', M.DICT.length], ["la correcta", `number ${M.HIT + 1}`]] },
  tool: { text: "La herramienta automatizada prueba una candidata tras otra.", facts: s => { const d = M.dictAt(at(s, 'dict')); return [["intentos hasta ahora", d.open ? M.HIT + 1 : Math.max(0, d.guess + 1)]]; } },
  tlogin: { text: "El inicio de sesión del objetivo. Se abre con el intento que coincide.", facts: s => [['state', M.dictAt(at(s, 'dict')).open ? `abierto por ${M.SECRET}` : 'locked']] },
  kpattern: { text: `El patrón común: ${KP.how}.`, facts: () => [['possible', sci(KP.count)], ["tiempo promedio", time(M.avgSeconds(KP))]] },
  kphrase: { text: `Una frase de contraseña de cinco palabras al azar: ${KF.how.replace(/<[^>]+>/g, '')}.`, facts: () => [['possible', sci(KF.count)], ["tiempo promedio", time(M.avgSeconds(KF))]] },
  krandom: { text: "Dieciséis caracteres al azar, como los generaría un administrador de contraseñas.", facts: () => [['possible', sci(KR.count)], ["tiempo promedio", time(M.avgSeconds(KR))]] },
  form: { text: "Un inicio de sesión con MFA: la contraseña y luego un código de un solo uso.", facts: s => { const m = M.mfaAt(at(s, 'mfa')); return [['who', m.side ? 'owner' : 'adversary'], ['result', m.end > 0.5 ? (m.side ? "sesión iniciada" : 'denied') : '…']]; } },
  mfaadv: { text: "Un adversario con una contraseña robada. Sin el segundo factor, no basta.", facts: () => [['has', 'password'], ['lacks', "el código"]] },
  owner: { text: "El propietario tiene los dos factores: la contraseña y el teléfono que recibe el código.", facts: () => [['code', M.MFA_CODE]] },
  factor: { text: "El segundo factor: un código de un solo uso enviado al teléfono del propietario, una prueba adicional de identidad.", facts: () => [['code', M.MFA_CODE]] },
  system: { text: "Un sistema con vulnerabilidades conocidas y una no documentada.", facts: () => [['known', M.KNOWN_VULNS], ['undocumented', 1]] },
  zeroday: { text: "Un día cero: una vulnerabilidad no documentada, encontrada por un adversario de alta habilidad.", facts: () => [['documented', 'no']] },
  lowskill: { text: "Baja habilidad: depende de herramientas hechas por otros, compradas en línea, que explotan vulnerabilidades conocidas.", facts: () => [['tool', 'bought'], ['target', "vulnerabilidades conocidas"]] },
  highskill: { text: "Alta habilidad: crea o modifica herramientas para adaptarse a nuevas defensas y puede descubrir días cero.", facts: () => [['tool', "construidas o modificadas"], ['target', "también días cero"]] },
  twinlaptop: { text: "La laptop de un cliente: se une, por nombre, a la red que se le indica.", facts: () => M.NEARBY.map((n, i) => [`network ${i + 1}`, n]) },
  realap: { text: "El punto de acceso real de la cafetería (hipotético).", facts: () => [['SSID', M.SSID.real]] },
  eviltwin: { text: "El gemelo malvado: el punto de acceso del propio adversario con un SSID parecido. Todo lo que pasa por él puede capturarse.", facts: () => [['SSID', M.SSID.twin], ["se distingue por", "un guion"]] },
  internet: { text: "El resto de internet: el gemelo pasa el tráfico, así que la víctima no nota nada.", facts: () => [] },
  traffic: { text: "Los paquetes HTTPS siguen sellados: el adversario no puede leerlos. Una consulta DNS sin cifrar sí puede leerse.", facts: s => { const u = at(s, 'twin'); let k = -1; for (let j = 0; j < M.TWIN_PK; j++) if (M.twinPacket(u, j) >= 0) k = j; return [['packet', k < 0 ? '—' : M.isHttps(k) ? "HTTPS: ilegible" : `DNS: ${M.DNSQ}`]]; } },
  jamnet: { text: "Una red inalámbrica: un punto de acceso y los dispositivos de sus usuarios.", facts: s => [['traffic', M.jamAt(at(s, 'jam')).jam > 0.5 ? 'blocked' : 'flowing']] },
  jammer: { text: "Un inhibidor inunda el área con una señal EM potente en el rango de frecuencia de la red: una denegación de servicio.", facts: s => [['jamming', M.jamAt(at(s, 'jam')).jam > 0.5 ? 'on' : 'off']] },
  building: { text: "El edificio del objetivo. La señal de su red del personal se extiende más allá de los muros (sombreado).", facts: () => [['SSID', M.BEACON.ssid], ['security', M.BEACON.security]] },
  wardriver: { text: "Un war driver recorre los alrededores del objetivo escuchando beacons.", facts: s => { const p = M.lapPoint(at(s, 'jam')); return [['beacon', M.heard(p) ? 'heard' : "no se oyó"], ["fracción del recorrido en que se oye", `${Math.round(M.HEARD_FRAC * 100)}%`]]; } },
  hops: { text: "El camino de tu tráfico hacia un sitio web: el punto de acceso de la cafetería, el proveedor de servicios, el servidor VPN.", facts: () => M.VPN_HOPS.map(([, n], i) => [`${i + 1}`, n]) },
  tunnel: { text: "La VPN cifra todo el tráfico hasta el sistema del operador de la VPN.", facts: () => [["cifrado hasta pasar", "la cafetería y el proveedor de servicios"], ["legible en", "el servidor VPN"]] },
  vpnpk: { text: "Tu tráfico: sellado dentro del túnel, legible después del servidor VPN, incluso para el proveedor de la VPN.", facts: () => [] },
  posts: { text: "Videos públicos: muestras de voz que cualquiera puede reunir (hipotéticas).", facts: () => [...M.SAMPLE_S.map((v, i) => [`post ${i + 1}`, `${v} s`]), ['total', `${M.VOICE_S} s`]] },
  voicetool: { text: "Una herramienta con IA que crea una copia digital de una voz a partir de muestras.", facts: () => [] },
  fakecall: { text: "La voz clonada llama a un familiar y le pide dinero.", facts: () => [["suena como", "exactamente el objetivo"]] },
  relative: { text: "El familiar oye una voz conocida, así que la voz no prueba nada.", facts: () => [] },
  secret: { text: "Un secreto compartido: una palabra o frase que solo conocen los dos, que se pide en una llamada de mucho riesgo.", facts: () => [["el clon la conoce", 'no']] },
  llm: { text: "Un modelo de lenguaje grande: entrenado con grandes conjuntos de datos y, en algunas herramientas, también con los prompts de los usuarios.", facts: s => [['step', M.LLM_STEPS[M.llmAt(at(s, 'llm')).k]]] },
  webpages: { text: "Páginas web que pueden convertirse en datos de entrenamiento. En una se plantó información falsa.", facts: () => [['planted', M.FALSE_FACT]] },
  prompt: { text: "El prompt de un usuario con datos personales, que algunas herramientas conservan para entrenarse.", facts: () => [['typed', M.PROMPT_SECRET]] },
  llmadv: { text: "Un adversario diseña prompts para sacar de nuevo información sensible.", facts: () => [] },
  phish: { text: "Phishing escrito por un LLM: fluido en cualquier idioma, así que la redacción poco natural ya no lo delata.", facts: () => M.LANGS.map(([l, t]) => [l, t]) },
  aitool: { text: "Una herramienta con IA que revisa reglas de cortafuegos, controles de acceso, código y reglas de detección.", facts: () => [['recommendations', M.RECS.length]] },
  reviewer: { text: "Una persona con conocimientos revisa cada recomendación antes de usarla.", facts: s => { const r = M.RECS[M.reviewAt(at(s, 'review')).k]; return [['reviewer', r.who], ['decision', r.ok ? 'approved' : 'rejected']]; } },
  production: { text: "El sistema en vivo: solo llegan a él los cambios revisados y aprobados.", facts: () => [['applied', `${M.APPLIED} of ${M.RECS.length}`]] },
  rec: { text: "Una recomendación en camino.", facts: s => { const r = M.RECS[M.reviewAt(at(s, 'review')).k]; return [[r.kind, r.text]]; } },
  events: { text: "Los eventos que registra una red: inicios de sesión, conexiones, lecturas de archivos (cifras hipotéticas).", facts: () => [["un día", n0(M.EVENTS)], ["turnos de analista para leerlos todos", n0(M.DAYS_ALL)]] },
  sorter: { text: "Una herramienta con IA entrenada para separar con rapidez los eventos probablemente maliciosos de los inofensivos.", facts: () => [['flagged', `${(M.FLAG_RATE * 100).toFixed(2)}%`], ["alertas al día", n0(M.FLAGGED)]] },
  alerts: { text: "Eventos clasificados como probablemente maliciosos, enviados como alertas.", facts: () => [["un día", n0(M.FLAGGED)]] },
  analyst: { text: "Un analista de seguridad: puede examinar unos cientos de eventos por turno, no millones.", facts: () => [["por turno", M.PER_SHIFT]] },
  response: { text: "Una acción correctiva que la herramienta toma por sí sola ante un tipo de actividad: bloquear el origen.", facts: () => [['blocked', M.BLOCKED_IP]] },
};
