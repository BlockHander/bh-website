// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every organization, person, log and dollar figure is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const usd = v => `$${v.toLocaleString('en-US')}`;
const R = M.RESP;
const cap = s => s[0].toUpperCase() + s.slice(1);
const pre = lines => `<pre class="code">${lines.join('\n')}</pre>`;
const logLines = M.DOORLOG.map(([t, b, s], i) => (M.FLAGGED.includes(i) ? `<span class="r">${t}  door SRV-1  badge ${b}  open ${s.toFixed(1)} s</span>` : `${t}  door SRV-1  badge ${b}  open ${s.toFixed(1)} s`));
const flagged = M.FLAGGED.map(i => M.DOORLOG[i]);
const [rHigh, rMod, rLow] = M.PRISK;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Protección de espacios", sub: "riesgo, controles y seguridad física",
    body: `
      <p class="lede">Un adversario que puede llegar a un dispositivo puede esquivar muchos de los controles técnicos que lo protegen. Asegurar el espacio físico es una primera capa de defensa.</p>
<p>La figura es una oficina (hipotética). Un empleado pasa su gafete por la puerta desde el vestíbulo; un adversario entra pegado a él antes de que se cierre. Nadie vigila el pasillo y la puerta del cuarto de servidores no tiene cerradura. En ${M.ADV[M.ADV.length - 2][0]} segundos el adversario está frente a los servidores, sin adivinar una contraseña ni pasar un cortafuegos.</p>
<p>Para ver las debilidades de un espacio, piensa como un adversario: qué hay aquí de valor, quién lo querría y qué debilidad le permitiría llegar a ello.</p>
<p>Este capítulo es la Unidad 2 de AP Ciberseguridad, Protección de espacios. Primero expone las ideas que usa todo el curso (2.1): quién ataca y cómo, cómo evaluar y gestionar el riesgo y cómo elegir controles de seguridad. Luego las aplica a un edificio: ataques y vulnerabilidades físicos (2.2), protección de un espacio (2.3) y detección de una intrusión física (2.4). El examen se pondera por habilidad, no por unidad: analizar el riesgo, mitigar el riesgo y detectar ataques valen cada uno de 25 a 40 % de la sección de opción múltiple.</p>`,
    cam: { target: [ST.plan, 0, 0.4], az: -4, el: 58, dist: 54 }, lit: 'people', look: {}, scene: 'plan',
    fig: "Entrar a una oficina por tailgating",
  },
  {
    kicker: '2.1', title: "Ingeniería social", sub: "presión, aplicada a propósito",
    body: `
      <p class="lede">Los ingenieros sociales usan tácticas psicológicas para manipular a sus objetivos y lograr que hagan una acción deseada: revelar una contraseña, sostener una puerta, conectar una unidad.</p>
<p>El mensaje de la figura (hipotético) usa siete tácticas, iluminadas una a una:</p>
<ul>
<li><b>Pretexto</b> (pretexting): una razón creíble para contactar al objetivo (el cambio de buzones).</li>
<li><b>Autoridad</b>: hacerse pasar por alguien con poder sobre el objetivo, o transmitir sus instrucciones (el director de sistemas de información).</li>
<li><b>Intimidación</b>: indicar consecuencias negativas si no se cumplen las exigencias (cuenta bloqueada y reportada).</li>
<li><b>Consenso</b>: presión social, hacer creer al objetivo que todos los demás lo están haciendo.</li>
<li><b>Escasez</b>: una sensación de disponibilidad limitada (solo 10 espacios).</li>
<li><b>Familiaridad</b>: fingir ser, o conocer a, alguien cercano al objetivo para tomar prestada su confianza.</li>
<li><b>Urgencia</b>: un plazo que exige actuar rápido para evitar consecuencias negativas (las 3 p. m. de hoy).</li>
</ul>
<p>Las tácticas funcionan en conjunto. La urgencia y la intimidación no dejan tiempo para comprobar; la autoridad y la familiaridad hacen que comprobar parezca descortés.</p>`,
    cam: { target: [ST.pressure + 1.2, 1.6, 0], az: -2, el: 8, dist: 34 }, lit: 'cue', look: {}, scene: 'pressure',
    fig: "Siete tácticas en un mensaje",
  },
  {
    kicker: '2.1', title: "Adversarios", sub: "quién ataca y por qué",
    body: `
      <p class="lede">Saber quién probablemente atacará, y por qué, le dice al defensor qué buscarán y con cuánto empeño lo intentarán.</p>
<p>Los <b>script kiddies</b> son adversarios de baja habilidad que usan herramientas desarrolladas por otros sin entender cómo funcionan. A menudo los motiva la codicia o el deseo de reconocimiento.</p>
<p>Los <b>hacktivistas</b> están motivados por causas sociales, políticas o personales. Comprometen computadoras y redes para apoyar su causa o detener un daño que perciben, convencidos de que sus metas justifican sus métodos ilegales.</p>
<p>Los <b>agentes internos</b> (insiders) son amenazas singulares porque ya tienen credenciales legítimas y acceso a sistemas y datos: en la figura, el agente interno está dentro del muro. Pueden ser reclutados por terceros maliciosos y pueden estar motivados por la codicia o la venganza.</p>
<p>Los <b>ciberterroristas</b> están motivados por la política o las creencias y buscan trastornar comunidades, regiones o naciones enteras, por ejemplo atacando una red eléctrica, una planta de tratamiento de agua u otra infraestructura civil. Actúan de forma independiente o para gobiernos u organizaciones criminales.</p>
<p>Las <b>organizaciones criminales transnacionales</b> buscan lucro, sobre todo desplegando ransomware y robando propiedad intelectual (PI) corporativa para venderla en mercados ilegales.</p>`,
    cam: { target: [ST.foes + 0.4, 0.6, 0.6], az: -4, el: 30, dist: 44 }, lit: 'foes', look: {}, scene: 'foes',
    fig: "Cinco tipos de adversario",
  },
  {
    kicker: '2.1', title: "Las fases de un ataque", sub: "de observar a no dejar rastro",
    body: `
      <p class="lede">Los ciberataques buscan interrumpir, dañar, robar o destruir dispositivos, redes o datos. Los adversarios trabajan por fases, aunque no todos los ataques usan todas.</p>
${tbl(['phase', "lo que hace el adversario"], M.PHASES.map(([p, d]) => [cap(p), d]))}
<p>En el <b>reconocimiento</b> el adversario reúne la mayor cantidad posible de información sobre el objetivo, a menudo inteligencia de fuentes abiertas (OSINT): páginas del personal, publicaciones en redes sociales, anuncios de empleo. Para el <b>acceso inicial</b> establece un punto de apoyo en una computadora, a menudo mediante ingeniería social o credenciales comprometidas o débiles.</p>
<p>Para conservar ese acceso sin tener que recuperarlo, establece <b>persistencia</b>, a menudo con malware como un troyano de acceso remoto (RAT) o un rootkit que usa un protocolo de comando y control (C2) para recibir órdenes y devolver resultados.</p>
<p>En el <b>movimiento lateral</b> escala privilegios llegando a computadoras y cuentas con permisos elevados. Al <b>ejecutar acciones</b>, recopila los datos objetivo y los exfiltra, interrumpe servicios o destruye datos. Por último, muchos intentan <b>evadir la detección</b> eliminando o editando archivos de registro y borrando los archivos que plantaron.</p>`,
    cam: { target: [ST.phases + 0.2, 0, -0.4], az: -4, el: 40, dist: 46 }, lit: 'intrusion', look: {}, scene: 'phases',
    fig: "Un ataque, fase por fase",
  },
  {
    kicker: '2.1', title: "Activos, amenazas y vulnerabilidades", sub: "lo que constituye un riesgo",
    body: `
      <p class="lede">El <b>riesgo</b> se da cuando una amenaza puede explotar una vulnerabilidad para comprometer un activo.</p>
<p>Un <b>activo</b> es todo lo que tiene valor: ${M.ASSETS.slice(0, -1).join(', ')} y ${M.ASSETS[M.ASSETS.length - 1]}. Aquí es un servidor con datos de clientes.</p>
<p>Una <b>amenaza</b> es lo que podría causar el daño: un adversario humano o un desastre natural. Una <b>vulnerabilidad</b> es una debilidad o falla que podría permitir que un activo sea comprometido: aquí, una puerta sin cerradura.</p>
<p>En la primera mitad de la figura se alinean las tres: la amenaza cruza la puerta sin llave y llega al servidor. En la segunda mitad una cerradura elimina la vulnerabilidad y la misma amenaza se detiene en la puerta. El activo vale lo mismo que antes y el adversario está igual de decidido, pero esta vía de entrada está cerrada.</p>
<p>Por eso la evaluación de riesgos empieza por enumerar los activos, las amenazas contra cada uno y las vulnerabilidades concretas que una amenaza podría usar contra ellos.</p>`,
    cam: { target: [ST.triple + 0.2, 0.4, 0.2], az: -6, el: 42, dist: 28 }, lit: 'vuln', look: {}, scene: 'triple',
    fig: "Una amenaza, una vulnerabilidad, un activo",
  },
  {
    kicker: '2.1', title: "Probabilidad y gravedad", sub: "los dos factores de la evaluación de riesgos",
    body: `
      <p class="lede">La evaluación de riesgos considera dos factores: la <b>probabilidad</b> de un ataque contra una vulnerabilidad específica y la <b>gravedad</b> del daño previsto si ocurre.</p>
<p>La probabilidad depende del <b>valor del objetivo</b> (los adversarios van tras lo que perciben como valioso), de la <b>habilidad requerida</b> (los exploits bien documentados requieren menos habilidad, así que más adversarios pueden ejecutarlos) y de la <b>motivación y las capacidades de los adversarios probables</b> (los hábiles y motivados pueden realizar exploits más complejos).</p>
<p>La gravedad suele medirse por el <b>costo financiero</b>, que puede incluir impactos en la reputación y en las operaciones.</p>
<p>Una evaluación <b>cualitativa</b> califica cada riesgo con palabras. La figura coloca ${M.RISKS.length} riesgos de una clínica veterinaria (hipotética) en una cuadrícula de probabilidad contra gravedad; la clasificación de cada celda combina las dos, de ${M.RATINGS[0]} a ${M.RATINGS[M.RATINGS.length - 1]}:</p>
${tbl(['risk', 'likelihood', 'severity', 'rating'], M.RISKS.map(r => [`${r.n}. ${r.name}`, M.LIKE[r.l], M.SEV[r.s], r.rate]))}
<p>El motivo aumenta la probabilidad incluso sin lucro: un hacktivista que se opone a la política de la clínica no gana nada con desfigurar su sitio web, pero para él es un blanco de alto valor.</p>`,
    cam: { target: [ST.matrix + 0.6, 2.2, 0], az: -2, el: 10, dist: 34 }, lit: 'risks', look: { quant: 0 }, scene: 'matrix',
    fig: "Una matriz cualitativa de riesgos",
  },
  {
    kicker: '2.1', title: "Clasificación y documentación del riesgo", sub: "cualitativa o cuantitativa",
    body: `
      <p class="lede">El resultado de una evaluación de riesgos puede ser <b>cualitativo</b> (bajo, medio, alto, grave; o “probable, alto impacto”) o <b>cuantitativo</b>: un número en una escala como 1–10, o un impacto cuantificable como una pérdida en dólares al año.</p>
<p>La figura da a los mismos ${M.RISKS.length} riesgos una clasificación cuantitativa, una pérdida estimada al año (hipotética), como la altura de cada columna. Los números facilitan comparar y ordenar los riesgos:</p>
${tbl(['risk', 'qualitative', 'quantitative'], M.RISKS_BY_LOSS.map(r => [`${r.n}. ${r.name}`, r.rate, `${usd(r.loss)} al año`]))}
<p>La documentación de la evaluación de riesgos debe incluir:</p>
<ul>
<li>los activos vulnerables y su valor;</li>
<li>descripciones de las amenazas probables a los activos;</li>
<li>detalles de las vulnerabilidades específicas de activos específicos y de cómo se explotarían;</li>
<li>una explicación de la gravedad del daño (financiero, operativo, reputacional) si un activo fuera comprometido, y de la probabilidad de ese compromiso;</li>
<li>una clasificación final, cuantitativa o cualitativa, de cada riesgo.</li>
</ul>`,
    cam: { target: [ST.matrix + 0.6, 2.4, 0], az: -14, el: 22, dist: 36 }, lit: 'losses', look: { quant: 1 }, scene: 'matrix',
    fig: "Los mismos riesgos, en dólares",
  },
  {
    kicker: '2.1', title: "Gestión del riesgo", sub: "evitar, transferir, mitigar, aceptar",
    body: `
      <p class="lede">Una vez identificado y evaluado un riesgo, una organización tiene cuatro opciones: <b>evitarlo</b>, <b>transferirlo</b>, <b>mitigarlo</b> o <b>aceptarlo</b>.</p>
<p>La figura sigue un riesgo (hipotético): las laptops del personal con registros de clientes, una pérdida estimada de ${usd(R.start)} al año por robo.</p>
<p>La <b>evitación</b> detiene la actividad que genera el riesgo. El personal necesita sus laptops para trabajar, y si una actividad es parte crítica de la misión de la organización, evitarla no es posible.</p>
<p>La <b>transferencia</b> traslada la carga a otra entidad, como una aseguradora, un gobierno o los consumidores. Una póliza de seguro absorbe ${usd(R.transfer)} de ella.</p>
<p>La <b>mitigación</b> implementa controles de seguridad para reducir la probabilidad o el impacto del riesgo. El cifrado y los candados de cable eliminan ${usd(R.mitigate)}.</p>
<p>Lo que queda, ${usd(R.start)} − ${usd(R.transfer)} − ${usd(R.mitigate)} = ${usd(R.residual)}, es el <b>riesgo residual</b>: el nivel de riesgo que la organización está dispuesta a <b>aceptar</b>. Aceptar reconoce que la seguridad absoluta es inalcanzable.</p>
<p>Para ahorrar dinero y tiempo del personal, las organizaciones prefieren controles que sean rentables y fáciles de instalar y mantener. Un control <b>rentable</b> cuesta menos de instalar y mantener que la pérdida esperada por un ataque: los controles de aquí cuestan ${usd(R.control)} al año y eliminan ${usd(R.mitigate)} de pérdida esperada.</p>`,
    cam: { target: [ST.respond + 0.2, 1.4, 0], az: -4, el: 16, dist: 44 }, lit: 'riskcol', look: {}, scene: 'respond',
    fig: "Un riesgo, cuatro respuestas",
  },
  {
    kicker: '2.1', title: "La tríada CIA", sub: "lo que protege un control",
    body: `
      <p class="lede">Todo control de seguridad aborda al menos uno de tres principios: la <b>confidencialidad</b>, la <b>integridad</b> y la <b>disponibilidad</b>.</p>
${tbl(['principle', "asegura que", "sin él"], M.CIA.map(([p, a, b]) => [cap(p), a, b]))}
<p>La figura toma un registro de cliente y quiebra cada principio por turno. La confidencialidad falla cuando una copia sale hacia alguien no autorizado a verla. La integridad falla cuando se cambia un valor: el saldo dice ${M.CIA_VAL[1]} donde decía ${M.CIA_VAL[0]}, y ya no se puede confiar en el registro. La disponibilidad falla cuando el registro está ahí pero los usuarios autorizados no pueden llegar a él.</p>
<p>Nombrar el principio en juego ayuda a elegir el control: el cifrado protege la confidencialidad, una verificación de hash detecta la pérdida de integridad y una fuente de energía de respaldo protege la disponibilidad.</p>`,
    cam: { target: [ST.cia, 0.8, 0.2], az: -4, el: 30, dist: 30 }, lit: 'cia', look: {}, scene: 'cia',
    fig: "Confidencialidad, integridad, disponibilidad",
  },
  {
    kicker: '2.1', title: "Tipos y funciones de los controles", sub: "qué es un control y qué hace",
    body: `
      <p class="lede">Los controles de seguridad pueden clasificarse por <b>tipo</b>, lo que son, y por <b>función</b>, lo que hacen.</p>
<p>Por tipo: los controles <b>físicos</b> dan seguridad en el espacio físico (cerraduras, vallas, cámaras, bolardos, guardias de seguridad); los controles <b>técnicos</b> dan seguridad en el espacio digital (cortafuegos, software antimalware, cifrado); los controles <b>administrativos</b> son las reglas, directrices, políticas y procedimientos que especifican qué seguridad debe existir (políticas de contraseñas, revisiones periódicas de accesos, planes de respuesta a incidentes, IRP).</p>
<p>Por función: los controles <b>preventivos</b> atienden posibles vulnerabilidades para impedir que un adversario ataque (cerraduras, cifrado); los controles <b>de detección</b> ayudan a identificar los ataques cuando ocurren (sistemas de detección de intrusiones, IDS; cámaras; sistemas de gestión de información y eventos de seguridad, SIEM); los controles <b>correctivos</b> arreglan problemas y ayudan a restablecer el estado operativo de los sistemas (aplicar parches a vulnerabilidades, reparar un lector de tarjetas descompuesto, sistemas de prevención de intrusiones, IPS).</p>
<p>Todo control tiene un tipo y una función. Una cámara es física y de detección; el cifrado es técnico y preventivo. La figura coloca un ejemplo en cada celda.</p>`,
    cam: { target: [ST.grid + 0.6, 1.8, 0], az: -2, el: 8, dist: 36 }, lit: 'ctl', look: {}, scene: 'grid',
    fig: "Controles por tipo y por función",
  },
  {
    kicker: '2.1', title: "Defensa en profundidad", sub: "capas, para que un fallo no sea el fin",
    body: `
      <p class="lede">Una estrategia de <b>defensa en profundidad</b>, o defensa por capas, usa varios tipos de controles de seguridad para proteger datos y sistemas sensibles.</p>
<p>Las capas pueden incluir ${M.LAYERS.slice(0, -1).join(', ')} y ${M.LAYERS[M.LAYERS.length - 1]}. En la figura los datos están en el centro y cada anillo es una capa.</p>
<p>El adversario atraviesa las primeras ${M.STOP}: la capa humana falla cuando ${M.PASS[0]}; la capa física se supera una vez que ${M.PASS[1]}; la capa de red se supera cuando el adversario ${M.PASS[2]}. La capa ${M.LAYERS[M.STOP]} (${M.STOPPED_BY}) lo detiene, y las capas de aplicación y de datos nunca fueron tocadas.</p>
<p>Las capas son necesarias por dos razones. Cada amenaza distinta necesita el control más adecuado para mitigarla: un guardia no sirve contra un phishing, y un filtro de spam no sirve contra quien se cuela. Y cuando se elude un control, otro aún puede impedir el acceso o limitar el daño: la estrategia es <b>resiliente</b>.</p>`,
    cam: { target: [ST.rings, 0, 0.6], az: -4, el: 46, dist: 36 }, lit: 'rings', look: {}, scene: 'rings',
    fig: "Seis capas alrededor de los datos",
  },
  {
    kicker: '2.2', title: "Piggybacking y tailgating", sub: "por una puerta que abrió otra persona",
    body: `
      <p class="lede">Los adversarios suelen usar la ingeniería social en un ataque físico. Dos ataques les permiten pasar por una puerta que abrió una persona autorizada.</p>
<p>El <b>tailgating</b> consiste en obtener acceso no autorizado a un área restringida siguiendo de cerca a una persona autorizada <b>sin que esta lo note ni lo sepa</b>. En la primera mitad de la figura el empleado pasa su gafete y nunca mira atrás.</p>
<p>El <b>piggybacking</b> usa la ingeniería social para manipular a una persona autorizada y que <b>conceda</b> el acceso. En la segunda mitad el adversario carga una caja grande y el empleado le sostiene la puerta.</p>
<p>Tácticas comunes de piggybacking: cargar algo grande para que una persona autorizada sostenga la puerta abierta, fingir ser una persona autorizada que olvidó su token de acceso o fingir ser un trabajador de mantenimiento que debe entrar a un área para una inspección o reparación.</p>
<p>La diferencia es lo que sabe la persona autorizada: si no se entera, es tailgating; si la convencen, es piggybacking.</p>`,
    cam: { target: [ST.door - 1.8, 0.6, 0], az: -8, el: 34, dist: 30 }, lit: 'pawns', look: {}, scene: 'door',
    fig: "Primero tailgating, luego piggybacking",
  },
  {
    kicker: '2.2', title: "Shoulder surfing, dumpster diving y clonación de tarjetas", sub: "robar lo que queda a la vista",
    body: `
      <p class="lede">Tres ataques físicos más recogen lo que un objetivo deja expuesto.</p>
<p><b>Shoulder surfing</b>: un adversario observa mientras un usuario accede a información sensible para poder usarla después. A veces usa una cámara para grabar al objetivo y analizarlo más tarde. En la figura el adversario lee el PIN que se teclea en un escritorio.</p>
<p><b>Dumpster diving</b>: un adversario revisa la basura física de un objetivo en busca de información que lo acerque a su meta: una contraseña en una nota adhesiva, un organigrama, la factura de un proveedor para un pretexto.</p>
<p><b>Clonación de tarjetas</b>: un adversario hace una copia de la tarjeta de acceso de un usuario autorizado para llegar a todos los recursos a los que ese usuario tiene acceso. La copia lleva el mismo número de tarjeta, ${M.BADGE_ID}, así que la puerta no puede distinguir la copia del original.</p>`,
    cam: { target: [ST.snoop, 0.6, 0.6], az: -4, el: 26, dist: 38 }, lit: 'surf', look: {}, scene: 'snoop',
    fig: "Tres formas de robar lo que está a la vista",
  },
  {
    kicker: '2.2', title: "Vulnerabilidades físicas", sub: "pérdida, daño, interrupción, destrucción",
    body: `
      <p class="lede">Las <b>amenazas</b> incluyen adversarios humanos que buscan causar daño o interrupciones, y los desastres naturales. Las <b>vulnerabilidades</b> son debilidades o fallas que podrían permitir que un activo sea comprometido.</p>
<p>Compromisos comunes: acceso no autorizado a datos sensibles o a espacios físicos restringidos; interrupción de servicios; robo o destrucción de recursos digitales o físicos; y modificación no autorizada de datos.</p>
<p><b>Puertos.</b> Con acceso físico a un dispositivo y a sus puertos, un adversario puede conectar un keylogger o una unidad externa con malware, que podría recopilar datos de un usuario o incluso darle el control del dispositivo. También puede destruir físicamente el dispositivo, de modo que este, sus datos y sus servicios dejen de estar disponibles.</p>
<p><b>Energía.</b> Cuando los adversarios interrumpen la energía de un dispositivo, el dispositivo y sus servicios dejan de estar disponibles. Pueden dañar fusibles o interruptores térmicos de una caja eléctrica, desconectar o cortar el cableado, o dañar subestaciones y transformadores.</p>
<p><b>Desastres.</b> Los desastres naturales pueden dañar o destruir computadoras y datos e interrumpir los servicios digitales que las computadoras prestan.</p>
<p>Y un adversario que llega a un área con información sensible puede simplemente robarla o copiarla.</p>`,
    cam: { target: [ST.ports - 0.9, 0.8, 0.4], az: -6, el: 26, dist: 36 }, lit: 'workstation', look: {}, scene: 'ports',
    fig: "Un puerto, un interruptor térmico, una inundación",
  },
  {
    kicker: '2.2', title: "Evaluación del riesgo físico", sub: "alto, moderado y bajo",
    body: `
      <p class="lede">El acceso físico a los dispositivos puede permitir a los adversarios esquivar muchos controles técnicos y capas de seguridad. Por eso las vulnerabilidades físicas se evalúan y documentan como cualquier otro riesgo.</p>
<p>Los riesgos <b>altos</b> surgen cuando información o sistemas sensibles están expuestos en espacios físicos sin un acceso suficientemente restringido y controlado. En la oficina: ${rHigh[2]}.</p>
<p>Los riesgos <b>moderados</b> surgen cuando una parte no crítica o no sensible de una organización queda desprotegida de una manera que podría dar a un adversario un punto de apoyo para el acceso inicial a otros recursos. En la oficina: ${rMod[2]}.</p>
<p>Los riesgos <b>bajos</b> surgen cuando un activo vulnerable tiene poco valor y es improbable que la vulnerabilidad se explote. En la oficina: ${rLow[2]}.</p>
<p>La computadora de la recepcionista no contiene nada importante, pero es una vía de entrada: lo que la hace moderada es aquello a lo que se conecta.</p>`,
    cam: { target: [ST.plan, 0, 0.4], az: -4, el: 64, dist: 54 }, lit: 'riskzones', look: { risk: 1 }, scene: 'planrisk',
    fig: "Riesgos físicos en la oficina",
  },
  {
    kicker: '2.3', title: "Controles administrativos", sub: "capacitación y una política de estaciones de trabajo",
    body: `
      <p class="lede">Muchas protecciones físicas son administrativas: reglas que la gente sigue. Dos son las más importantes.</p>
<p>La <b>capacitación en concientización sobre seguridad</b> enseña a los empleados cómo contribuyen a la seguridad: detectar intentos de ingeniería social como el phishing, no abrir con su gafete a otras personas áreas restringidas y evitar el robo de dispositivos.</p>
<p>Una <b>política de seguridad de estaciones de trabajo</b> establece las medidas que protegen un lugar de trabajo físico. Puede tener niveles, según el tipo de datos que se manejan en una estación de trabajo. En la figura el escritorio incumple todas las reglas y luego se aplica la política regla por regla:</p>
<ul>${M.POLICY.map(([r]) => `<li>${cap(r)}${r.startsWith('clear') ? " (a veces llamada política de escritorio limpio)" : r.startsWith('a privacy') ? ", u otra barrera física, para que otros no puedan ver la pantalla" : r.startsWith('lock') ? " desatendido, para evitar el acceso no autorizado" : ''}.</li>`).join('')}</ul>`,
    cam: { target: [ST.desk + 0.2, 1.2, 0.4], az: -8, el: 22, dist: 22 }, lit: 'policy', look: {}, scene: 'desk',
    fig: "Una estación de trabajo, antes y después de la política",
  },
  {
    kicker: '2.3', title: "Controles físicos", sub: "disuadir, prevenir y admitir de uno en uno",
    body: `
      <p class="lede">Para elegir un control, el defensor considera cómo podría un adversario usar una vulnerabilidad para atacar y cómo prevenir, detectar o corregir el ataque.</p>
<p>Las <b>vallas, portones y bolardos</b> alrededor de un edificio disuaden a los adversarios de intentar acceder físicamente a él. Las <b>cerraduras</b> en puertas, gabinetes de servidores y computadoras impiden que se acceda a los dispositivos o que los roben. Los <b>lectores de tarjetas</b> registran qué gafetes se usan en qué entradas y cuándo, y niegan los gafetes no autorizados.</p>
<p>Un <b>vestíbulo de control de acceso</b> (dos puertas, solo una abierta a la vez) y los <b>torniquetes</b> impiden que una persona autorizada deje entrar, a propósito o sin querer, a una no autorizada. En la figura dos personas entran con un solo gafete; la puerta interior no se abre con dos adentro y el adversario tiene que irse.</p>
<p>Las organizaciones pueden <b>deshabilitar los puertos USB</b> para que las unidades externas no carguen malware. Un <b>sistema de alimentación ininterrumpida</b> (UPS) da energía de respaldo a un dispositivo durante un apagón; los <b>generadores</b> alimentan un edificio o un conjunto de dispositivos críticos.</p>
<p>Las mitigaciones se priorizan según la <b>gravedad</b> de los riesgos y el <b>costo</b> de las mitigaciones (cifras hipotéticas):</p>
${tbl(['risk', 'severity', 'mitigation', 'cost'], M.MITIGATIONS.map(m => [m.risk, M.SEV_WORD[m.sev], m.fix, m.cost ? usd(m.cost) : 'none']))}`,
    cam: { target: [ST.site - 1.6, 0.4, 0.4], az: -6, el: 46, dist: 36 }, lit: 'vestibule', look: {}, scene: 'site',
    fig: "Un vestíbulo admite de uno en uno",
  },
  {
    kicker: '2.4', title: "Detección de un ataque físico", sub: "cámaras, sensores, guardias y personas",
    body: `
      <p class="lede">Los controles de detección solo funcionan donde están bien colocados.</p>
<p>Las <b>cámaras</b> capturan un registro visual de la actividad de un adversario; la transmisión debe grabarse y supervisarse, y las grabaciones ayudan en las investigaciones posteriores a un incidente. Colócalas para tener cobertura y buen ángulo, fuera del alcance de un adversario, donde capturen algo útil. Los puntos de entrada y salida suelen vigilarse: aquí la entrada, la salida trasera y el cuarto de servidores.</p>
<p>Los <b>sensores de movimiento</b> alertan a seguridad de un movimiento. Colócalos donde el tránsito es inesperado, como un cuarto de servidores, o donde se guardan materiales sensibles y pocas personas tienen acceso. En un área concurrida generan tantas falsas alarmas que es menos probable que una real se tome en serio. Funcionan mejor <b>combinados con cámaras</b>: cuando se activa el sensor del cuarto de servidores, la cámara del cuarto de servidores confirma la intrusión.</p>
<p>Los <b>guardias de seguridad</b> vigilan un área y responden. Los guardias <b>fijos</b> dan protección constante a un área, una entrada o un objeto de gran valor, y son más eficaces donde el tránsito se concentra (portones de acceso, entradas principales y vestíbulos, entradas a áreas más seguras). Los guardias <b>de ronda</b> son más difíciles de prever, crean presión de tiempo y son adecuados para perímetros y áreas exteriores.</p>
<p>Los <b>empleados</b> que trabajan en un espacio suelen ser los primeros en notar a alguien que no pertenece ahí y pueden avisar a seguridad.</p>`,
    cam: { target: [ST.plan + 0.8, 0, 0.4], az: -4, el: 60, dist: 60 }, lit: 'motion', look: { detect: 1 }, scene: 'plandetect',
    fig: "Cámaras, un sensor de movimiento y dos guardias",
  },
  {
    kicker: '2.4', title: "Detección en los registros", sub: "una puerta abierta demasiado tiempo",
    body: `
      <p class="lede">Cuando los empleados deben pasar su gafete para abrir una puerta restringida, un sensor puede registrar cuánto tiempo permanece abierta. Una puerta abierta más tiempo de lo normal es señal de piggybacking o tailgating.</p>
<p>El registro de la puerta del cuarto de servidores durante un día (hipotético):</p>
${pre(logLines)}
<p>Una apertura típica dura unos ${M.NORMAL_OPEN.toFixed(1)} s (la mediana). ${flagged.length === 2 ? "Dos" : flagged.length} aperturas, a las ${flagged.map(r => r[0]).join(' and ')}, duraron ${flagged.map(r => `${r[2].toFixed(1)} s`).join(' and ')}, más que el límite de ${M.OPEN_LIMIT} s fijado para revisión, y ambas usaron el gafete ${flagged[0][1]}: un solo gafete, pero tiempo para más de una persona.</p>
<p>Luego los defensores recurren a las cámaras. Las imágenes en vivo y grabadas siguen la ruta y las acciones de un adversario una vez detectada una intrusión, y las cámaras combinadas con software de reconocimiento facial pueden generar una alerta cuando una persona no autorizada entra en un área controlada.</p>`,
    cam: { target: [ST.doorlog + 0.4, 2.2, 0], az: -2, el: 6, dist: 32 }, lit: 'logbars', look: {}, scene: 'doorlog',
    fig: "Tiempos de puerta abierta según el registro de gafetes",
  },
];

const at = (s, k) => M.T(s, k);
const where = t => M.inServerRoom(M.kf(M.ADV, t)) ? "cuarto de servidores" : "en el camino";
export const PLATES = {
  office: { text: "Una oficina (hipotética): un vestíbulo, una oficina abierta tras una puerta con gafete, un pasillo, una sala de expedientes y un cuarto de servidores.", facts: () => [['rooms', M.ROOMS.length], ['desks', M.DESKS.length]] },
  serverroom: { text: "El activo: servidores con datos de clientes. Su puerta no tiene cerradura y el pasillo de afuera no está vigilado.", facts: () => [['racks', M.RACKS.length], ["cerradura de puerta", 'none']] },
  badgedoor: { text: "Una puerta con gafete: un gafete la abre, pero no puede ver cuántas personas pasan.", facts: s => [['door', M.kf(M.D1_OPEN, at(s, 'plan'))[0] > 0.05 ? 'open' : 'shut']] },
  people: { text: "Un empleado (azul) y un adversario (rojo) que lo sigue de cerca sin ser notado.", facts: s => [['now', M.planPhase(at(s, 'plan'))]] },
  riskzones: { text: "Los tres niveles de riesgo físico del CED, ubicados en esta oficina.", facts: () => M.PRISK.map(([lvl, room]) => [room, lvl]) },
  cameras: { text: "Cámaras en los puntos de entrada y salida y en el cuarto de servidores, cada una con su campo de visión en el piso.", facts: s => { const t = at(s, 'plandetect'), p = M.kf(M.ADV, t); return M.CAMS.map(c => [c[0], M.inCam(c, p) ? "ve al adversario" : '—']); } },
  motion: { text: "Un sensor de movimiento donde nadie debería moverse: el cuarto de servidores. Se combina con la cámara de la sala para verificar una alarma.", facts: s => { const t = at(s, 'plandetect'); return [['sensor', t >= M.T_MOTION && t < M.PLAN_FADE[1] ? "movimiento detectado" : 'quiet'], ['camera', t >= M.T_VERIFY && t < M.PLAN_FADE[1] ? "intrusión verificada" : '—']]; } },
  guards: { text: "Un guardia fijo donde se concentra el tránsito y un guardia de ronda en el perímetro.", facts: () => [['stationary', 'lobby'], ['patrolling', "afuera, una vuelta por ciclo"]] },
  message: { text: "Un mensaje (hipotético) construido con tácticas de ingeniería social.", facts: () => [['tactics', M.CUES.length]] },
  cue: { text: "La táctica de la línea iluminada.", facts: s => { const p = M.pressureAt(at(s, 'pressure')), c = M.PRESSURE[p.line]; return [['tactic', c[0]], ['how', c[2]]]; } },
  org: { text: "La organización: todo lo que está dentro de su muro solo se alcanza con credenciales.", facts: () => [['inside', "el agente interno"]] },
  foes: { text: "Cinco tipos de adversario, cada uno con un motivo típico.", facts: s => { const f = M.FOES[M.foesAt(at(s, 'foes')).k]; return [['type', f[0]], ['motive', f[1]], ['note', f[2]]]; } },
  netp: { text: "Una red pequeña (hipotética): dos estaciones de trabajo, un servidor de administración, un servidor de datos y un servidor de registros detrás de un router.", facts: () => [['devices', Object.keys(M.NETP.at).length - 1]] },
  intrusion: { text: "El avance del adversario, una fase a la vez.", facts: s => { const p = M.phasesAt(at(s, 'phases')); return [['phase', `${p.k + 1} de ${M.PHASES.length}: ${M.PHASES[p.k][0]}`], ['doing', M.PHASES[p.k][1]]]; } },
  logs: { text: "El registro del servidor de registros de lo ocurrido, hasta que el adversario lo edita.", facts: () => [['entries', M.LOGS.length]] },
  asset: { text: "El activo: un servidor con datos de clientes.", facts: () => [['asset', 'data']] },
  vuln: { text: "La vulnerabilidad: una puerta sin cerradura. Con la cerradura, esta vía de entrada queda cerrada.", facts: s => [['door', M.tripleAt(at(s, 'triple')).open ? "sin cerradura" : 'locked']] },
  threat: { text: "La amenaza: un adversario que quiere los datos.", facts: s => [["llega al activo", M.tripleAt(at(s, 'triple')).hit ? "sí: un riesgo materializado" : 'no']] },
  lock: { text: "Una cerradura: un control físico preventivo que elimina la vulnerabilidad.", facts: () => [['type', 'physical'], ['function', 'preventative']] },
  matrix: { text: "Probabilidad a lo ancho, gravedad hacia arriba. La clasificación cualitativa de cada celda combina las dos.", facts: () => [['scale', M.RATINGS.join(', ')]] },
  risks: { text: "Riesgos de una clínica veterinaria (hipotética), cada uno ubicado según su probabilidad y su gravedad.", facts: s => { const r = M.RISKS[M.matrixAt(at(s, 'matrix')).lit]; return [['risk', `${r.n}. ${r.name}`], ['likelihood', M.LIKE[r.l]], ['severity', M.SEV[r.s]], ['rating', r.rate]]; } },
  losses: { text: "Una clasificación cuantitativa: la pérdida estimada al año de cada riesgo (hipotética), como la altura de su columna.", facts: () => M.RISKS_BY_LOSS.map(r => [`${r.n}. ${r.name}`, `${usd(r.loss)}`]) },
  stations: { text: "Las cuatro maneras de gestionar un riesgo, en el orden en que se llega al riesgo residual.", facts: () => [['options', M.RESPONSES.join(', ')]] },
  riskcol: { text: `El riesgo: ${usd(R.start)} estimados al año (hipotético). Su altura es lo que queda de él.`, facts: s => { const r = M.respondAt(at(s, 'respond')); return [['at', M.RESPONSES[r.station]], ["riesgo restante", `${usd(Math.round(r.left / 1000) * 1000)} al año`]]; } },
  insurer: { text: "Transferencia: una aseguradora carga con parte del peso.", facts: () => [['transferred', usd(R.transfer)]] },
  control: { text: "Mitigación: cifrado y candados de cable.", facts: () => [['removes', usd(R.mitigate)], ['costs', `${usd(R.control)} al año`], ["rentable", M.COST_EFFECTIVE ? 'yes' : 'no']] },
  record: { text: "Un registro de cliente (hipotético).", facts: () => [['balance', M.CIA_VAL[0]]] },
  cia: { text: "Confidencialidad, integridad y disponibilidad, quebradas una a la vez.", facts: s => { const c = M.CIA[M.ciaAt(at(s, 'cia')).k]; return [['principle', c[0]], ['ensures', c[1]], ["sin él", c[2]]]; } },
  ctlgrid: { text: "Tres tipos de control en el costado, tres funciones a lo ancho.", facts: () => [['types', M.TYPES.join(', ')], ['functions', M.FUNCS.join(', ')]] },
  ctl: { text: "Un ejemplo de cada tipo y función.", facts: s => { const c = M.CONTROLS[M.gridAt(at(s, 'grid')).k]; return [['control', c[2]], ['type', M.TYPES[c[0]]], ['function', M.FUNCS[c[1]]]]; } },
  rings: { text: "Seis capas de defensa alrededor de los datos.", facts: () => M.LAYERS.map((l, i) => [`${i + 1}`, l]) },
  intruder: { text: "El adversario, avanzando hacia adentro.", facts: s => { const r = M.ringsAt(at(s, 'rings')); return [["capas superadas", `${Math.min(r.crossed, M.STOP)} of ${M.LAYERS.length}`], ["detenido por", r.halted ? `la capa ${M.LAYERS[M.STOP]}` : '—']]; } },
  door1: { text: "Una puerta con gafete a un área restringida, con su lector de tarjetas.", facts: s => [['door', M.doorAt(at(s, 'door')).door > 0.05 ? 'open' : 'shut']] },
  pawns: { text: "El empleado (azul) y el adversario (rojo).", facts: s => { const d = M.doorAt(at(s, 'door')); return [['attack', d.piggy ? 'piggybacking' : 'tailgating'], ['employee', d.piggy ? "sostiene la puerta: convencido" : 'unaware']]; } },
  surf: { text: "Shoulder surfing: leer lo que un usuario teclea o ve.", facts: () => [["lo que se ve", `PIN ${M.PIN}`]] },
  dumpster: { text: "Dumpster diving: la basura aún contiene información.", facts: () => [['found', "una contraseña en una nota adhesiva"]] },
  clone: { text: "Clonación de tarjetas: se lee el número de la tarjeta y se escribe en una tarjeta en blanco.", facts: () => [["número de tarjeta", M.BADGE_ID], ["la copia abre", "todo lo que abre el original"]] },
  workstation: { text: "Una estación de trabajo con puertos USB expuestos.", facts: s => [["conectada", M.portsAt(at(s, 'ports')).k === 0 ? "una unidad USB con malware" : '—']] },
  power: { text: "La caja eléctrica que alimenta un servidor.", facts: s => { const p = M.portsAt(at(s, 'ports')); return [['server', p.k === 1 && p.on > 0.5 ? "no disponible: sin energía" : 'running']]; } },
  flood: { text: "Un desastre natural: el agua llega al equipo.", facts: () => [['threat', "desastre natural"]] },
  desk: { text: "Un escritorio en una oficina abierta.", facts: () => [['rules', M.POLICY.length]] },
  policy: { text: "Una política de seguridad de estaciones de trabajo, aplicada regla por regla.", facts: s => { const d = M.deskAt(at(s, 'desk')); return M.POLICY.map(([r], i) => [r, d.fix[i] > 0.5 ? 'done' : "aún no"]); } },
  perimeter: { text: "Una valla, un portón y bolardos: controles físicos que disuaden.", facts: () => [['function', "disuadir, prevenir"]] },
  vestibule: { text: "Un vestíbulo de control de acceso: la puerta interior se abre solo cuando la exterior está cerrada y hay una persona adentro.", facts: s => { const v = M.vestAt(at(s, 'site')); return [['inside', v.two ? "dos personas: la puerta interior sigue cerrada" : "una o ninguna"]]; } },
  vestpeople: { text: "Un empleado (azul) y un adversario (rojo) que intentan entrar con el mismo gafete.", facts: () => [['badges', 1]] },
  logbars: { text: "Cuánto tiempo estuvo abierta la puerta del cuarto de servidores en cada uso de gafete (hipotético). Rojo: más que el límite de revisión.", facts: () => [['openings', M.DOORLOG.length], ['flagged', M.FLAGGED.length], ['median', `${M.NORMAL_OPEN.toFixed(1)} s`]] },
  limit: { text: `El límite de revisión: ${M.OPEN_LIMIT} s.`, facts: () => [['limit', `${M.OPEN_LIMIT} s`]] },
};
