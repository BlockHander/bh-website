// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, address and rule comes from model.js. Every organization, address, MAC, name and log
// is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${esc(s)}</code>`;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const rules = (rs, pre0 = "Regla") => rs.map((r, i) => `${pre0} ${i + 1}: ${M.ruleText(r)}`);
const N = M.NET, A = M.ARP, F = M.FLOOD, D = M.DNS, Sm = M.SMURF, W = M.WIFI;
const [PK0, PK1, PK2] = M.NET_PK;
const full = M.macTable(M.RUN.flood * 0.8, false), safe = M.macTable(M.RUN.flood * 0.8, true);
const ai = [M.AI.lo, 50, M.AI.hi].map(th => [th, M.aiCounts(th)]);
const out = M.ANOM.today.map((v, i) => [i, v]).filter(([i]) => M.ANOM_OUT[i]);

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Protección de redes", sub: "ataques a redes, los controles que los detienen y cómo detectarlos",
    body: `
      <p class="lede">Los datos que circulan entre dispositivos dan a los adversarios nuevas oportunidades. Los defensores deciden cómo se <b>divide</b> una red, dónde se colocan sus <b>cortafuegos</b> y qué <b>vigilan</b>.</p>
<p>En la figura (una organización hipotética) un servidor web está en una <b>subred protegida</b> entre dos cortafuegos. El cortafuegos A deja pasar ${esc(PK0.name)} (${M.pkText(PK0.p)}). Niega ${esc(PK1.name)}. Y si el servidor web llegara a ser comprometido, el cortafuegos B aún niega ${esc(PK2.name)}.</p>
<p>Este capítulo es la Unidad 3 de AP Ciberseguridad, <b>Protección de redes</b> (unas 26 sesiones de clase): los ataques comunes a redes y el riesgo que plantean (3.1), los controles administrativos y la seguridad inalámbrica (3.2), la segmentación (3.3), los cortafuegos y sus reglas (3.4) y la detección de ataques a redes con herramientas automatizadas y archivos de registro (3.5).</p>
<p>El examen se pondera por habilidad, no por unidad: Analizar el riesgo, Mitigar el riesgo y Detectar ataques, de 25 a 40 % cada una. Las tres aparecen aquí: juzgar el riesgo de una vulnerabilidad de red, configurar un cortafuegos y encontrar un ataque en un registro.</p>`,
    cam: { target: [ST.net, 1.0, 0.4], az: -4, el: 34, dist: 60 }, lit: 'dmz', look: {}, scene: 'net',
    fig: "Una subred protegida entre dos cortafuegos",
  },
  {
    kicker: '3.1', title: "Envenenamiento ARP", sub: "un ataque de intermediario en la red local",
    body: `
      <p class="lede">La puerta de enlace predeterminada usa el <b>protocolo de resolución de direcciones (ARP)</b> para armar una tabla que empareja cada dirección IP con una dirección MAC. Las tramas van a la MAC que indique la tabla.</p>
<p>En un ataque de <b>envenenamiento ARP</b>, un adversario envía paquetes ARP falsificados a la puerta de enlace predeterminada. Vinculan la dirección IP del objetivo con la dirección MAC del adversario, de modo que el dispositivo del adversario recibe el tráfico destinado al objetivo. Falsificar una dirección MAC de esta manera es <b>suplantación de MAC</b> (MAC spoofing).</p>
${pre(["dirección IP    dirección MAC", `${A.gw.ip.padEnd(15)} ${A.gw.mac}`, `${A.target.ip.padEnd(15)} ${A.attacker.mac}`, `${A.attacker.ip.padEnd(15)} ${A.attacker.mac}`], { r: [2, 3] })}
<p>En la figura (hipotética), ${A.forged} respuestas falsificadas dicen “${A.target.ip} is-at ${A.attacker.mac}”. La fila de la puerta de enlace para la laptop ahora contiene la MAC del adversario, así que las tramas para ${A.target.ip} dan un rodeo por el adversario, que guarda una copia y las reenvía.</p>
<p>Este es un <b>ataque en la ruta</b> (on-path, o de intermediario): el adversario se coloca en un flujo de datos entre dos partes, captura los datos de ambos lados y los copia o altera antes de reenviarlos. Cada parte cree que habla directamente con la otra.</p>
<p>La pista está en la tabla: <b>dos direcciones IP emparejadas con la misma MAC</b>.</p>`,
    cam: { target: [ST.arp, 1.4, 0], az: -4, el: 22, dist: 50 }, lit: 'arpattacker', look: {}, scene: 'arp',
    fig: "Las respuestas falsificadas reescriben la tabla ARP",
  },
  {
    kicker: '3.1', title: "Inundación de MAC", sub: "obligar a un switch a difundir por todos los puertos",
    body: `
      <p class="lede">Un switch aprende qué dirección MAC está en qué puerto y envía cada trama por un solo puerto. Su tabla de direcciones MAC tiene un tamaño fijo.</p>
<p>En un ataque de <b>inundación de MAC</b> (MAC flooding), un adversario envía al switch muchas tramas Ethernet, cada una desde una dirección MAC distinta. En la figura (hipotética) la tabla contiene ${F.cap} direcciones. El adversario, en el puerto ${F.port}, envía ${F.fakes} tramas desde direcciones inventadas, así que las entradas reales son desplazadas (${full.rows.filter(r => r.fake).length} de ${F.cap} filas son falsas).</p>
<p>El switch ya no sabe dónde está la PC 3. Cuando la PC 1 envía una trama a la PC 3, el switch recurre a la difusión: la trama sale por <b>todos</b> los puertos y el adversario recibe una copia.</p>
<p>Una vez que las tramas se difunden, el adversario puede recopilarlas todas, lo que podría exponer información sensible. Eso es <b>espionaje de tráfico</b> (eavesdropping, o <b>sniffing</b>): capturar datos en tránsito y registrarlos y copiarlos.</p>
<p>Los adversarios que se conectan físicamente a un puerto de datos abierto pueden hacer esto, lanzar ataques DoS o falsificar direcciones MAC, a menos que el switch tenga activada la <b>seguridad de puertos</b> (3.3).</p>`,
    cam: { target: [ST.flood, 1.8, 0], az: -6, el: 20, dist: 48 }, lit: 'flooder', look: { ps: 0 }, scene: 'flood',
    fig: "Una tabla MAC inundada de direcciones falsas",
  },
  {
    kicker: '3.1', title: "Envenenamiento DNS", sub: "un registro plantado, una página de inicio de sesión falsa",
    body: `
      <p class="lede">Los navegadores piden a un servidor DNS la dirección IP de un nombre. Adonde indique el registro que tenga el servidor, allí va el navegador.</p>
<p>En un ataque de <b>envenenamiento DNS</b>, un adversario finge ser un servidor de nombres autoritativo (NS) y planta un registro DNS falso en un servidor DNS. Los navegadores que piden ese nombre son redirigidos a un sitio web malicioso creado para robar credenciales.</p>
${pre([`antes:   ${D.name}  A  ${D.real}`, `después: ${D.name}  A  ${D.fake}`], { r: [1] })}
<p>En la figura (hipotética), la primera visita llega al sitio real, en ${D.real}. Luego el adversario planta un registro que apunta ${D.name} a ${D.fake}. La siguiente búsqueda devuelve la dirección falsa y el usuario escribe un nombre de usuario y una contraseña en una página parecida.</p>
<p>Eso es la <b>recolección de credenciales</b> (credential harvesting): los adversarios montan un sitio de inicio de sesión falso que se parece al real, los usuarios escriben credenciales reales y los adversarios las capturan y las usan.</p>
<p>El envenenamiento DNS es difícil de detectar. Una señal está del lado del sitio real: un <b>descenso brusco del tráfico</b>, sin otra explicación, hacia el sitio web de la organización indica que deben examinarse sus registros DNS.</p>`,
    cam: { target: [ST.dns - 0.5, 1.4, 0], az: -4, el: 24, dist: 56 }, lit: 'fakesite', look: {}, scene: 'dns',
    fig: "Un registro DNS plantado",
  },
  {
    kicker: '3.1', title: "Ataques smurf y denegación de servicio", sub: "una solicitud, una respuesta de cada dispositivo",
    body: `
      <p class="lede">Un ataque de <b>denegación de servicio (DoS)</b> deja un sistema o recurso no disponible para los usuarios autorizados. Un <b>ataque smurf</b> intenta lograrlo con solicitudes del Protocolo de Mensajes de Control de Internet (ICMP).</p>
<p>El adversario envía solicitudes ICMP con la dirección de la <b>víctima</b> como origen, a la <b>dirección de difusión</b> de la red. La puerta de enlace pasa cada solicitud a todos los dispositivos de la red, y cada dispositivo responde a la víctima.</p>
${pre([`ICMP echo-request  src ${Sm.victim}  dst ${Sm.bcast}`, `ICMP echo-request  src ${Sm.victim}  dst ${Sm.bcast}`, `ICMP echo-request  src ${Sm.victim}  dst ${Sm.bcast}`], { r: [0, 1, 2] })}
<p>En la figura (hipotética), la red ${Sm.net} tiene ${Sm.hosts} dispositivos. Cada una de las ${Sm.sent} solicitudes del adversario se convierte en ${Sm.hosts} respuestas, así que la víctima recibe ${Sm.sent} × ${Sm.hosts} = ${M.SMURF_REPLIES}. En una red real con cientos de dispositivos, la inundación puede bloquear los mensajes legítimos.</p>
<p>Cuando varios dispositivos atacan al mismo objetivo a la vez, se trata de un ataque de <b>denegación de servicio distribuida (DDoS)</b>.</p>`,
    cam: { target: [ST.smurf + 0.6, 1.0, 0], az: -4, el: 30, dist: 60 }, lit: 'smurfadv', look: {}, scene: 'smurf',
    fig: "Un ataque smurf se multiplica",
  },
  {
    kicker: '3.1', title: "Cómo entran los adversarios", sub: "cortafuegos, puertos, señales y movimiento lateral",
    body: `
      <p class="lede">Cada vulnerabilidad de red permite a un adversario robar, interrumpir o destruir las comunicaciones de la red.</p>
<p><b>Cortafuegos ausentes o mal configurados</b>: los adversarios pueden enviar tráfico malicioso para inundar la red (DoS), para trazar su estructura interna o para suplantar a un dispositivo legítimo.</p>
<p><b>Movimiento lateral</b>: un adversario que ha comprometido un dispositivo suele usar ese acceso para comprometer otros dispositivos de la red de área local (LAN).</p>
<p><b>Puertos de datos abiertos</b>: conectarse a un puerto de un switch da acceso a la LAN a menos que esté activada la seguridad de puertos. Un adversario también puede conectar un punto de acceso inalámbrico a un puerto abierto y crear un <b>punto de acceso no autorizado</b> (rogue): acceso inalámbrico directo a la LAN, quizá desde fuera del edificio, que esquiva todos los cortafuegos.</p>
<p><b>Señales que salen del edificio</b>: en la figura (hipotética) el punto de acceso alcanza unos ${W.reach} m, y alguien ajeno a ${M.WIFI_DOUT.toFixed(1)} m oye sus tramas beacon (SSID ${c(W.ssid)}, ${W.enc}). Desde ahí un adversario puede enterarse de cómo es la red e intentar espiar el tráfico y lanzar ataques criptográficos, incluido intentar romper el cifrado inalámbrico.</p>
<p><b>Las redes que no autentican dispositivos ni usuarios</b> facilitan que los adversarios se unan y ataquen desde dentro.</p>`,
    cam: { target: [ST.wifi + 1, 0.6, 0], az: -8, el: 48, dist: 52 }, lit: 'outsider', look: { secure: 0 }, scene: 'wifi',
    fig: "Una señal que se filtra hacia afuera y un punto de acceso no autorizado",
  },
  {
    kicker: '3.1', title: "Riesgo por las vulnerabilidades de red", sub: "alto, moderado, bajo",
    body: `
      <p class="lede">Las vulnerabilidades de red pueden permitir a los adversarios interceptar y alterar datos en tránsito, lanzar ataques DoS o moverse lateralmente hacia sistemas más sensibles o críticos: un riesgo para la confidencialidad, la integridad y la disponibilidad.</p>
<p>El riesgo combina qué tan probable es un exploit con qué tan grave sería su impacto. Explotar una vulnerabilidad de red suele requerir capacidad y conocimientos técnicos avanzados, lo que reduce la probabilidad. Los tres ejemplos del CED:</p>
${tbl(['risk', 'example', 'why'], M.RISKS.map(([lvl, ex, , , why]) => [lvl, ex, why]))}
<p>Los riesgos <b>altos</b> permiten a un adversario tener fácilmente un impacto significativo capturando tráfico, suplantando a un dispositivo legítimo o lanzando un ataque DoS. Los riesgos <b>moderados</b> podrían dar a los adversarios información sobre los sistemas o dispositivos de la red. Los riesgos <b>bajos</b> serían difíciles de explotar y probablemente tendrían un impacto negativo mínimo.</p>
<p>Los <b>escáneres automatizados de vulnerabilidades</b> revisan redes, dispositivos y aplicaciones en busca de vulnerabilidades conocidas y producen un informe, a menudo con la gravedad de cada vulnerabilidad y recomendaciones de mitigación.</p>`,
    cam: { target: [ST.risk, 1.8, 0], az: -4, el: 16, dist: 44 }, lit: 'riskhigh', look: {}, scene: 'risk',
    fig: "Tres vulnerabilidades de red, clasificadas",
  },
  {
    kicker: '3.2', title: "Controles administrativos", sub: "políticas de routers, switches, VPN y redes inalámbricas",
    body: `
      <p class="lede">Una política de seguridad establece el <b>estándar mínimo de configuración</b> para un tipo de equipo de red. Son controles administrativos.</p>
${tbl(['policy', "puede incluir"], [
        ["Seguridad de routers", "prohibir las cuentas de usuario locales (los inicios de sesión pasan por un servidor de autenticación aprobado); deshabilitar servicios innecesarios como Telnet; exigir un cortafuegos (posiblemente un dispositivo aparte)"],
        ["Seguridad de switches", "prohibir las cuentas de usuario locales; exigir seguridad de puertos; usar filtrado de MAC"],
        ['VPN', "qué roles pueden usar una VPN para llegar a la red interna; requisitos de autenticación (un sistema de claves pública y privada o MFA); sin túnel dividido"],
        ["Seguridad inalámbrica", "autenticarse mediante un protocolo de autenticación extensible (EAP) ante un servidor aprobado; cifrar todo el tráfico inalámbrico con AES con una longitud mínima de clave; deshabilitar las tramas beacon"],
      ])}
<p>Una <b>red privada virtual (VPN)</b> lleva el tráfico de un empleado remoto a la organización por un túnel cifrado. Con el <b>túnel dividido</b> (split tunneling, o túnel dual), parte del tráfico de la laptop va directamente a internet fuera del túnel, como en la segunda mitad del ciclo de la figura; la política de VPN lo prohíbe.</p>`,
    cam: { target: [ST.vpn, 1.6, 0], az: -4, el: 26, dist: 56 }, lit: 'tunnel', look: {}, scene: 'vpn',
    fig: "Un túnel VPN y un túnel dividido",
  },
  {
    kicker: '3.2', title: "Seguridad inalámbrica", sub: "configuración de un punto de acceso",
    body: `
      <p class="lede">El mismo edificio de antes, con el punto de acceso configurado. Todos los ajustes siguientes son de los que menciona el CED.</p>
<p><b>Deshabilitar las tramas beacon.</b> Apagar la difusión de beacons dificulta que los adversarios encuentren la red y conozcan sus propiedades básicas.</p>
<p><b>Controlar la dirección y la potencia de la señal</b> para que no se extienda más allá del espacio que debe cubrir. En la figura el alcance baja de ${W.reach} m a ${W.cut} m, dentro del muro más cercano (a ${M.WIFI_WALL} m), y la persona ajena a ${M.WIFI_DOUT.toFixed(1)} m ya no la oye.</p>
<p><b>Habilitar un cifrado fuerte</b> para que las tramas inalámbricas interceptadas no puedan leerse. WEP, WPS y el WPA original tienen vulnerabilidades conocidas y son inseguros; <b>WPA3</b> es actualmente el más fuerte. La figura pasa de ${W.enc} a ${W.strong}.</p>
<p><b>Habilitar el filtrado de MAC</b> para mantener fuera de la red a los dispositivos no autorizados, y <b>exigir a los usuarios que se autentiquen</b> al unirse.</p>`,
    cam: { target: [ST.wifi + 1, 0.6, 0], az: -8, el: 48, dist: 52 }, lit: 'wap', look: { secure: 1 }, scene: 'wifi',
    fig: "La señal contenida adentro",
  },
  {
    kicker: '3.3', title: "Segmentación de red", sub: "subredes, VLAN y subredes protegidas",
    body: `
      <p class="lede">La <b>segmentación de red</b> divide una red en segmentos o subredes (<b>subnets</b>) más pequeños y aislados.</p>
<p>En la figura, el malware del dispositivo 1 se propaga de un dispositivo a la vez. En la red plana llega a los ${M.SEG.n}. Dividida en ${M.SUBNETS.join(' and ')}, llega solo a los ${M.exposed(true)} de su propia subred. Dividir una red aísla el tráfico, de modo que un ataque a una subred no puede llegar a los dispositivos de otra, y una brecha expone menos dispositivos.</p>
<p>Tres técnicas:</p>
<p>La <b>creación de subredes</b> (subnetting) crea subredes con base en el direccionamiento IP.</p>
<p><b>VLAN</b>: los switches pueden separar lógicamente dispositivos que están conectados físicamente a los mismos switches centrales.</p>
<p>Una <b>subred protegida</b> (zona desmilitarizada, DMZ), creada con zonas y reglas de cortafuegos, se sitúa entre las redes públicas, como internet, y la red interna. Suele ser una zona de menor seguridad y aloja los recursos de la organización de cara al público, como el servidor web de la primera figura de este capítulo.</p>
<p>Los segmentos pueden recibir políticas y controles distintos: zonas de mayor seguridad y zonas de menor seguridad.</p>`,
    cam: { target: [ST.seg + 1, 0.6, 0], az: -4, el: 46, dist: 66 }, lit: 'segmented', look: {}, scene: 'seg',
    fig: "Una brecha en una red plana y en una segmentada",
  },
  {
    kicker: '3.3', title: "Seguridad de puertos", sub: "un límite de direcciones por puerto del switch",
    body: `
      <p class="lede">La seguridad de puertos de un switch evita la inundación de MAC al limitar cuántas direcciones pueden asignarse a cada puerto del switch.</p>
<p>El mismo switch y las mismas ${F.fakes} tramas falsas de 3.1, ahora con la seguridad de puertos fijada en ${F.maxPerPort} direcciones por puerto. El puerto ${F.port} aprende ${F.maxPerPort} y luego se cierra; el resto se descarta.</p>
${tbl(['', "filas usadas", "filas falsas", "¿Aún se conoce la PC 3?"], [
        ["sin seguridad de puertos", `${full.rows.length} of ${F.cap}`, full.rows.filter(r => r.fake).length, full.rows.some(r => r.nm === 'PC 3') ? 'yes' : "no: tramas inundadas"],
        [`seguridad de puertos (${F.maxPerPort} por puerto)`, `${safe.rows.length} of ${F.cap}`, safe.rows.filter(r => r.fake).length, safe.rows.some(r => r.nm === 'PC 3') ? "sí: entregada a un solo puerto" : 'no'],
      ])}
<p>La tabla nunca se llena, así que la trama de la PC 1 para la PC 3 va solo al puerto de la PC 3. Una política de seguridad de switches (3.2) puede exigir seguridad de puertos en cada switch.</p>`,
    cam: { target: [ST.flood, 1.8, 0], az: -6, el: 20, dist: 48 }, lit: 'switch', look: { ps: 1 }, scene: 'flood',
    fig: "La seguridad de puertos cierra el puerto que inunda",
  },
  {
    kicker: '3.4', title: "Tipos de cortafuegos", sub: "sin estado, con estado, de nueva generación",
    body: `
      <p class="lede">Un <b>cortafuegos</b> permite o niega el tráfico de red que entra o sale de una red. Es software, alojado en un dispositivo independiente o integrado en otro dispositivo, como un router.</p>
<p>Un cortafuegos <b>sin estado</b> (stateless) filtra según lo que hay en los encabezados de los paquetes: direcciones IP, puertos y protocolos.</p>
<p>Un cortafuegos <b>con estado</b> (stateful, de filtrado dinámico de paquetes) también rastrea el <b>estado de las conexiones</b> que pasan por él, así que puede filtrar con reglas relacionadas con la conexión: más control sobre lo que entra y sale.</p>
<p>Un <b>cortafuegos de nueva generación (NGFW)</b> hace ambas cosas y agrega funciones avanzadas: prevención de intrusiones, inspección profunda de paquetes y filtrado por tipo de aplicación.</p>
${tbl(["paquete (hipotético)", ...M.FW_TYPES.map(t => t[0])], M.FW_PKS.map(p => [esc(p.name), ...M.FW_TYPES.map((_, i) => (M.fwPass(i, p) ? 'passes' : "<b>descartado</b>"))]))}
<p>Todos los paquetes de la figura tienen encabezados que las reglas permiten. Solo el cortafuegos con estado y el NGFW notan que la respuesta falsificada no pertenece a ninguna conexión, y solo el NGFW mira dentro de la sesión permitida.</p>`,
    cam: { target: [ST.fw + 0.4, 0.8, 0], az: -4, el: 34, dist: 52 }, lit: 'ngfw', look: {}, scene: 'fw',
    fig: "Tres cortafuegos, tres paquetes",
  },
  {
    kicker: '3.4', title: "Listas de control de acceso", sub: "se revisan en orden; decide la primera coincidencia",
    body: `
      <p class="lede">Los administradores de red escriben una <b>lista de control de acceso (ACL)</b>: las reglas que un cortafuegos usa para permitir o negar el tráfico entrante y saliente.</p>
<p>Una regla típica indica la <b>dirección</b> (entrante o saliente), el <b>criterio</b> (direcciones IP, puerto lógico, servicio o aplicación) y la <b>acción</b> (permitir o negar). Las reglas se <b>revisan en orden</b> y se ejecuta la primera que coincide.</p>
${pre(rules(M.ACL))}
${tbl(["paquete entrante", "primera coincidencia", 'result'], M.ACL_PK.map((p, i) => [M.pkText(p), `rule ${M.ACL_HIT[i] + 1}`, M.ACL[M.ACL_HIT[i]].act]))}
<p>${M.ACL_PK[1].from} quiere el puerto 443, que la regla 2 permite, pero la regla 1 coincide primero: todo su bloque ${M.ACL[0].from} queda denegado. La última regla niega todo lo que ninguna regla anterior permitió.</p>`,
    cam: { target: [ST.acl, 2.0, 0], az: -4, el: 16, dist: 50 }, lit: 'acltable', look: {}, scene: 'acl',
    fig: "Una ACL leída desde arriba",
  },
  {
    kicker: '3.4', title: "Orden de las reglas", sub: "las mismas reglas, un resultado distinto",
    body: `
      <p class="lede">Las reglas se aplican en orden, así que cambiar el orden de un conjunto de reglas puede cambiar qué tráfico se permite o se niega.</p>
<p>El ejemplo del CED permite SSH y niega el resto del TCP entrante:</p>
${pre(rules(M.ORDER[0]))}
<p>Al invertirlas, la regla de denegar coincide primero y bloquea <b>todo</b> el TCP entrante, SSH incluido:</p>
${pre(rules(M.ORDER[1]))}
${tbl(['packet', "orden del CED", 'reversed'], M.ORDER_PK.map(p => [M.pkText(p), M.decide(M.ORDER[0], p), M.decide(M.ORDER[1], p)]))}
<p>La regla práctica que se deduce: pon las excepciones específicas por encima de las reglas amplias a las que exceptúan, y piensa en la precedencia de las prioridades de filtrado cada vez que se agregue una regla.</p>`,
    cam: { target: [ST.order + 0.4, 2.2, 0], az: -4, el: 16, dist: 62 }, lit: 'order2', look: {}, scene: 'order',
    fig: "Dos reglas, dos órdenes",
  },
  {
    kicker: '3.4', title: "Ubicación y configuración de los cortafuegos", sub: "un cortafuegos para cada segmento y cada vía de entrada",
    body: `
      <p class="lede">Cada segmento de una red debe tener un cortafuegos que controle los datos que entran y salen de él, y también cada punto de entrada y salida entre la red interna y la internet pública.</p>
<p>Los segmentos pueden necesitar distinta seguridad según los datos y servicios que contienen, así que el nivel de seguridad de cada cortafuegos se define de forma independiente. Los requisitos indican qué tráfico, de qué orígenes o hacia qué destinos, se permite o se niega; las reglas filtran entonces por puerto o dirección IP de origen o destino, servicio, protocolo o aplicación.</p>
<p><b>Cortafuegos A</b> (requisito hipotético: los usuarios externos pueden llegar al servidor web por HTTPS, y nada más):</p>
${pre(rules(M.FW_A))}
<p><b>Cortafuegos B</b> (solo los dispositivos de la red interna ${N.lan} pueden llegar al servidor de archivos ${N.file}):</p>
${pre(rules(M.FW_B))}
${tbl(['packet', "lo decide", 'result'], M.NET_PK.map(k => [esc(k.name), `Cortafuegos ${k.fw}, regla ${k.rule + 1}`, k.verdict]))}
<p>Los propios ejemplos del CED se leen igual: “Allow inbound TCP port 22 from ALL” deja entrar SSH desde cualquier lugar; “Deny inbound TCP port 80 from 192.168.1.0/24” bloquea el tráfico web de 192.168.1.0 a 192.168.1.255.</p>`,
    cam: { target: [ST.net, 1.0, 0.4], az: -4, el: 46, dist: 62 }, lit: 'fwB', look: {}, scene: 'net',
    fig: "Dos cortafuegos, configurados de forma independiente",
  },
  {
    kicker: '3.5', title: "Herramientas de detección automatizadas", sub: "NIDS, NIPS y SIEM",
    body: `
      <p class="lede">Las herramientas de detección automatizadas analizan los datos recopilados de la red y de sus dispositivos (switches y routers, servidores, cortafuegos, computadoras de usuarios), que suelen reunirse en <b>archivos de registro</b>.</p>
<p>Un <b>sistema de detección de intrusiones en la red (NIDS)</b> analiza esos datos para decidir si hay actividad maliciosa en la red. Cuando detecta un ataque, <b>genera una alerta</b>. En la figura, el NIDS vigila una copia del tráfico: el paquete malicioso dispara una alerta, pero igual llega al servidor.</p>
<p>Un <b>sistema de prevención de intrusiones en la red (NIPS)</b> hace el mismo análisis y además puede <b>mitigar o detener</b> el ataque: cerrar puertos, bloquear direcciones IP o MAC específicas o rechazar protocolos específicos. En la figura está en la ruta y detiene el paquete.</p>
<p>Un sistema de <b>gestión de información y eventos de seguridad (SIEM)</b> recopila y analiza datos de muchas fuentes (cortafuegos, NIDS/NIPS, registros de dispositivos, registros de aplicaciones) para encontrar patrones que puedan indicar un ataque, y genera una alerta. Los analistas de seguridad investigan cada alerta para decidir si es una amenaza real y luego siguen los procedimientos operativos estándar para resolverla o escalarla.</p>`,
    cam: { target: [ST.ids + 0.8, 0.8, 0], az: -4, el: 34, dist: 62 }, lit: 'nips', look: {}, scene: 'ids',
    fig: "Un NIDS alerta, un NIPS bloquea",
  },
  {
    kicker: '3.5', title: "IA en la detección de amenazas", sub: "una probabilidad y un umbral",
    body: `
      <p class="lede">Las computadoras registran cada acción de los usuarios, y los cortafuegos, IDS, IPS y otros sensores registran todo el tráfico que pasa por ellos. Una organización mediana registra millones, incluso decenas de millones, de datos al día: más de lo que cualquier equipo humano puede analizar.</p>
<p>Los equipos de detección de amenazas crean algoritmos de IA que analizan grandes cantidades de datos y clasifican los patrones como maliciosos o normales. Estos modelos son <b>probabilísticos</b>: informan un porcentaje, la probabilidad de que algo sea malicioso.</p>
<p>Cada organización fija su propio <b>umbral</b> de probabilidad que dispara una alerta. En la figura (hipotética: ${M.AI.benign.length + M.AI.bad.length} eventos, ${M.AI.bad.length} de ellos ataques) el umbral recorre de ${M.AI.lo} % a ${M.AI.hi} %:</p>
${tbl(['threshold', 'alerts', "falsas alertas", "ataques no detectados"], ai.map(([th, k]) => [`${th}%`, k.alerts, k.falseAlerts, k.missed]))}
<p>Si se fija <b>demasiado alto</b>, los ataques reales pasan inadvertidos. Si se fija <b>demasiado bajo</b>, el equipo de seguridad se ve desbordado por falsas alertas.</p>`,
    cam: { target: [ST.ai + 0.4, 1.9, 0], az: -2, el: 8, dist: 46 }, lit: 'threshold', look: {}, scene: 'ai',
    fig: "Puntuaciones frente a un umbral variable",
  },
  {
    kicker: '3.5', title: "Por firmas, por anomalías o híbrida", sub: "elegir un método de detección y sopesar su impacto",
    body: `
      <p class="lede">La detección <b>basada en firmas</b> compara los datos con una base de datos de indicadores de compromiso (IoC) conocidos, llamados <b>firmas</b>. La detección <b>basada en anomalías</b> compara los datos con una <b>línea base</b> registrada en sistemas no comprometidos y alerta sobre tipos o volúmenes de datos fuera de un rango de tolerancia.</p>
<p>En la figura, el verificador de firmas detecta el ataque conocido (${M.SIG.pks[1][0]} está en su base de datos) pero no el nuevo: aún no tiene firma. La gráfica de anomalías (hipotética, línea base ±${M.ANOM.tol * 100} %) marca las horas ${list(out.map(([i]) => i + 1))}, con ${list(out.map(([, v]) => v))} frente a líneas base de ${list(out.map(([i]) => M.ANOM.base[i]))}.</p>
<p>Elección de un método, según los criterios del CED:</p>
${tbl(['criterion', "apunta a"], [
        ["gran volumen de tráfico", "firmas: más eficiente, se ejecuta más rápido"],
        ["patrones de tráfico consistentes", "anomalías: depende de ellos"],
        ["datos o servicios sensibles o críticos", "híbrida: ambos métodos combinados"],
        ["probabilidad de ataques nuevos", "anomalías (las firmas no pueden detectar un ataque nuevo), cuando la híbrida cuesta demasiado"],
      ])}
<p>Para sopesar el impacto: la <b>velocidad</b>, la de firmas es más rápida, así que la respuesta es más rápida. El <b>costo</b>: la de anomalías necesita hardware más caro, y la híbrida es la más cara. Los <b>falsos positivos</b>: la de firmas casi no tiene; la de anomalías y la híbrida tienen más, lo que hace perder tiempo y lleva a la <b>fatiga de alertas</b>, en la que quienes responden suponen que las alertas son falsas antes de investigar. Los <b>falsos negativos</b>: los sistemas de firmas son más fáciles de eludir, y un ataque no detectado puede causar pérdida, daño, interrupción o destrucción. Las bases de datos de firmas deben mantenerse actualizadas con los IoC más recientes.</p>`,
    cam: { target: [ST.sig - 0.5, 2.0, 0], az: -2, el: 14, dist: 66 }, lit: 'sigdb', look: {}, scene: 'sig',
    fig: "Un ataque conocido detectado y uno nuevo no detectado",
  },
  {
    kicker: '3.5', title: "Indicadores en los registros", sub: "lo que deja cada ataque a la red",
    body: `
      <p class="lede">Los IoC de red aparecen en el tráfico de red, a menudo en archivos de captura de paquetes: en las direcciones IP de origen y destino, los puertos y los protocolos.</p>
${pre(M.LOG.map(([t, l], i) => `${String(i + 1).padStart(2)}  ${t}  ${l}`), { r: M.IOC.flatMap(([ls]) => ls) })}
${tbl(['lines', 'indicator'], M.IOC.map(([ls, what]) => [ls.map(i => i + 1).join(', '), esc(what)]))}
<p>Los IoC de red del CED: conexiones a direcciones IP maliciosas conocidas; <b>escaneos de red no autorizados</b> (líneas ${M.IOC[0][0].map(i => i + 1).join(', ')}: puertos ${M.SCAN_PORTS.join(', ')} desde un mismo origen en segundos); picos o ralentizaciones inusuales del tráfico; y <b>tráfico con puerto y aplicación que no coinciden</b>.</p>
${tbl(['attack', "cómo se detecta"], [
        ["gemelo malvado", "buscar con regularidad SSID que parezcan sospechosos o similares a los legítimos locales; localizar y deshabilitar el punto de acceso mediante triangulación de señal"],
        ['jamming', "ningún dispositivo inalámbrico de un mismo espacio físico puede conectarse; buscar ruido electromagnético (EM) en el rango inalámbrico"],
        ["Envenenamiento ARP", "mensajes ARP inusuales, sobre todo direcciones MAC duplicadas; revisar la tabla ARP de la puerta de enlace predeterminada"],
        ["Inundación de MAC", "un aumento inesperado de tramas Ethernet con distintas direcciones MAC; revisar la tabla MAC del switch"],
        ["Envenenamiento DNS", "difícil de detectar; un descenso brusco y sin explicación del tráfico del sitio web indica que hay que examinar los registros DNS"],
        ['smurf', "un aumento repentino de solicitudes ICMP enviadas a la dirección de difusión"],
      ])}`,
    cam: { target: [ST.log - 0.6, 2.4, 0], az: -2, el: 6, dist: 56 }, lit: 'netlog', look: {}, scene: 'log',
    fig: "Un registro de red, indicador por indicador",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  inet: { text: "La internet pública: clientes y adversarios por igual (direcciones hipotéticas).", facts: () => [['customer', N.customer], ['adversary', N.attacker]] },
  fwA: { text: "El cortafuegos A, entre internet y la subred protegida: solo entra el HTTPS dirigido al servidor web.", facts: () => rules(M.FW_A).map((r, i) => [`rule ${i + 1}`, esc(r.replace(/^Rule \d+: /, ''))]) },
  dmz: { text: "La subred protegida (DMZ): detrás de un cortafuegos pero accesible desde fuera. Aloja el servidor web de cara al público, separado de la red interna.", facts: () => [["servidor web", N.web], ['zone', "menor seguridad"]] },
  fwB: { text: "El cortafuegos B, frente a la LAN: más estricto. Nada que se inicie fuera de la LAN llega al servidor de archivos, ni siquiera desde la subred protegida.", facts: () => rules(M.FW_B).map((r, i) => [`rule ${i + 1}`, esc(r.replace(/^Rule \d+: /, ''))]) },
  lan: { text: "La LAN interna: las computadoras del personal y el servidor de archivos con registros sensibles.", facts: () => [['network', N.lan], ["servidor de archivos", N.file]] },
  netpk: { text: "Cada paquete es revisado por cada cortafuegos que encuentra; decide la primera regla que coincide.", facts: s => { const k = M.NET_PK[M.netAt(at(s, 'net')).k]; return [['packet', esc(k.name)], ['result', `${k.verdict} en el cortafuegos ${k.fw}, regla ${k.rule + 1}`]]; } },
  gateway: { text: "La puerta de enlace predeterminada y su tabla ARP: cada dirección IP emparejada con una dirección MAC.", facts: s => [["fila de la laptop", M.arpMac(at(s, 'arp'))]] },
  arplan: { text: "La LAN: un switch une la puerta de enlace, la laptop y el dispositivo del adversario.", facts: () => [['laptop', `${A.target.ip} · ${A.target.mac}`]] },
  arpattacker: { text: "El adversario envía respuestas ARP falsificadas que vinculan la IP de la laptop con su propia MAC (suplantación de MAC), luego copia las tramas y las reenvía: un ataque en la ruta.", facts: s => [['adversary', `${A.attacker.ip} · ${A.attacker.mac}`], ["copias guardadas", M.arpCopied(at(s, 'arp'))]] },
  arpframes: { text: "Tramas para la laptop. Cada una va a la MAC que indique la tabla de la puerta de enlace cuando sale.", facts: s => [["la tabla dice", M.arpMac(at(s, 'arp'))]] },
  switch: { text: `El switch y su tabla de direcciones MAC (${F.cap} filas en esta figura). Con la seguridad de puertos, un puerto aprende como máximo ${F.maxPerPort} direcciones y luego se cierra.`, facts: s => { const t = M.macTable(at(s, 'flood'), false); return [["filas usadas", `${t.rows.length} of ${F.cap}`], ["filas falsas", t.rows.filter(r => r.fake).length]]; } },
  floodpcs: { text: "Tres dispositivos legítimos, cada uno en su propio puerto.", facts: () => F.legit.map(([nm, mac, p]) => [`${nm} · puerto ${p}`, mac]) },
  flooder: { text: `El adversario en el puerto ${F.port}: trama tras trama, cada una desde una dirección MAC inventada distinta.`, facts: s => [["tramas falsas enviadas", M.macTable(at(s, 'flood'), false).sent]] },
  floodframe: { text: "La trama de la PC 1 para la PC 3: a un solo puerto si el switch sabe dónde está la PC 3, por todos los puertos si no.", facts: () => [["sin seguridad de puertos", 'broadcast'], ["con seguridad de puertos", "solo la PC 3"]] },
  browser: { text: "La laptop del usuario pide al servidor DNS la dirección del nombre y luego visita lo que le devuelva.", facts: () => [['name', D.name]] },
  resolver: { text: "El servidor DNS responde con sus registros en caché.", facts: s => [['record', M.dnsAt(at(s, 'dns')).poisoned ? D.fake : D.real]] },
  realsite: { text: "El sitio real. Tras el envenenamiento su tráfico cae: una señal para examinar los registros DNS.", facts: () => [['address', D.real]] },
  fakesite: { text: "El sitio parecido: una página de inicio de sesión falsa que captura las credenciales que escriben los usuarios (recolección de credenciales).", facts: () => [['address', D.fake]] },
  dnsadv: { text: "El adversario finge ser un servidor de nombres autoritativo y planta un registro falso.", facts: () => [['planted', `${D.name} → ${D.fake}`]] },
  smurfadv: { text: "El adversario envía solicitudes ICMP a la dirección de difusión, con la dirección de la víctima como origen.", facts: () => [['requests', Sm.sent], ['to', Sm.bcast]] },
  smurfgw: { text: "La puerta de enlace pasa cada solicitud a la dirección de difusión a todos los dispositivos de la red.", facts: () => [['devices', Sm.hosts]] },
  smurflan: { text: "Cada dispositivo responde a la solicitud, a la dirección de la que vino: la de la víctima.", facts: () => [['network', Sm.net]] },
  victim: { text: "La víctima recibe respuestas que nunca pidió, suficientes para bloquear mensajes legítimos: una denegación de servicio.", facts: s => [['replies', `${M.smurfAt(at(s, 'smurf')).replies} of ${M.SMURF_REPLIES}`]] },
  building: { text: "El espacio físico que la red inalámbrica debe cubrir.", facts: () => [["muro más cercano al punto de acceso", `${M.WIFI_WALL} m`]] },
  wap: { text: "El punto de acceso inalámbrico. Configurado: tramas beacon apagadas, potencia reducida, WPA3, filtrado de MAC y autenticación.", facts: () => [["alcance antes", `${W.reach} m`], ["alcance después", `${W.cut} m`]] },
  outsider: { text: "Un adversario fuera del edificio, captando las tramas beacon: SSID y protocolo de cifrado.", facts: () => [['distance', `${M.WIFI_DOUT.toFixed(1)} m`], ["lo oye, antes", M.hearsOutside(false) ? 'yes' : 'no'], ["lo oye, después", M.hearsOutside(true) ? 'yes' : 'no']] },
  rogue: { text: "Un punto de acceso no autorizado conectado a un puerto de red abierto: acceso inalámbrico a la LAN que esquiva los cortafuegos.", facts: () => [['defense', "seguridad de puertos, filtrado de MAC"]] },
  riskhigh: { text: M.RISKS[0][1] + '.', facts: () => [['risk', 'high'], ['why', M.RISKS[0][4]]] },
  riskmod: { text: M.RISKS[1][1] + '.', facts: () => [['risk', 'moderate'], ['why', M.RISKS[1][4]]] },
  risklow: { text: M.RISKS[2][1] + '.', facts: () => [['risk', 'low'], ['why', M.RISKS[2][4]]] },
  remote: { text: "La laptop de un empleado remoto, en una red que la organización no controla.", facts: () => [['authentication', "MFA o un par de claves"]] },
  vinet: { text: "La internet pública entre la laptop y la oficina.", facts: () => [["tráfico fuera del túnel", 'unprotected']] },
  tunnel: { text: "El túnel VPN: el tráfico de la laptop, cifrado, hacia la puerta de enlace VPN de la oficina.", facts: () => [['gateway', M.VPN.office]] },
  office: { text: "La red de la oficina, a la que solo se llega por la puerta de enlace VPN.", facts: () => [['gateway', M.VPN.office]] },
  splitsite: { text: "Un sitio web público. Con el túnel dividido, la laptop llega a él directamente, fuera del túnel.", facts: s => [["túnel dividido", M.vpnAt(at(s, 'vpn')).split > 0.5 ? "activado (prohibido)" : 'off']] },
  vpnpolicy: { text: "La política de VPN: quién puede usar la VPN, cómo se autentica y sin túnel dividido.", facts: () => [['kind', "control administrativo"]] },
  flat: { text: "Una red plana: todos los dispositivos son accesibles desde todos los demás.", facts: s => [['infected', `${M.infectedAt(at(s, 'seg'), false)} of ${M.SEG.n}`]] },
  segmented: { text: "Los mismos dispositivos en dos subredes, con un cortafuegos entre ellas: la brecha se queda en una.", facts: s => [['infected', `${M.infectedAt(at(s, 'seg'), true)} of ${M.SEG.n}`], ['subnets', M.SUBNETS.join(', ')]] },
  fwpk: { text: "El mismo paquete enviado a los tres cortafuegos.", facts: s => { const p = M.FW_PKS[M.fwAt(at(s, 'fw')).k]; return [['packet', esc(p.name)], ["encabezados permitidos", p.header ? 'yes' : 'no'], ["en una conexión", p.state ? 'yes' : 'no'], ["contenido limpio", p.clean ? 'yes' : 'no']]; } },
  stateless: { text: "Un cortafuegos sin estado: filtra según los encabezados de los paquetes (direcciones IP, puertos, protocolos).", facts: () => [["mira", M.FW_TYPES[0][1]]] },
  stateful: { text: "Un cortafuegos con estado (filtrado dinámico de paquetes): también rastrea el estado de cada conexión.", facts: () => [["mira", M.FW_TYPES[1][1]]] },
  ngfw: { text: "Un cortafuegos de nueva generación: filtrado sin estado y con estado, además de prevención de intrusiones, inspección profunda de paquetes y filtrado por aplicación.", facts: () => [["mira", M.FW_TYPES[2][1]]] },
  acltable: { text: "La ACL, revisada desde arriba. Se ejecuta la primera regla que coincide; la última regla niega todo lo demás.", facts: s => { const a = M.aclAt(at(s, 'acl')); return [['packet', M.pkText(M.ACL_PK[a.k])], ["primera coincidencia", `regla ${a.hit + 1}: ${M.ACL[a.hit].act}`]]; } },
  aclwall: { text: "El cortafuegos frente al servidor web.", facts: () => [['rules', M.ACL.length]] },
  aclpk: { text: "Paquetes entrantes, uno a la vez.", facts: s => [['packet', M.pkText(M.ACL_PK[M.aclAt(at(s, 'acl')).k])]] },
  order1: { text: "El orden del CED: permitir SSH y luego negar el resto del TCP entrante.", facts: () => M.ORDER_PK.map(p => [M.pkText(p), M.decide(M.ORDER[0], p)]) },
  order2: { text: "Invertido: la regla de denegar coincide primero con todos los paquetes TCP, SSH incluido.", facts: () => M.ORDER_PK.map(p => [M.pkText(p), M.decide(M.ORDER[1], p)]) },
  nids: { text: "Un NIDS analiza una copia del tráfico y genera una alerta. No detiene el ataque.", facts: () => [['response', 'alert']] },
  nips: { text: "Un NIPS está en la ruta: puede cerrar puertos, bloquear direcciones IP o MAC o rechazar protocolos.", facts: () => [['response', 'block']] },
  siem: { text: "Un SIEM recopila y analiza datos de muchas fuentes para encontrar patrones de ataque; los analistas investigan sus alertas.", facts: () => [['sources', M.LOG_SOURCES.join(', ')]] },
  aiplot: { text: "Eventos puntuados por un modelo de IA: la probabilidad de que cada uno sea malicioso (hipotética).", facts: () => [["eventos normales", M.AI.benign.length], ['attacks', M.AI.bad.length]] },
  threshold: { text: "El umbral de alerta: los eventos con una puntuación igual o superior generan una alerta.", facts: s => { const th = M.aiThreshold(at(s, 'ai')), k = M.aiCounts(th); return [['threshold', `${Math.round(th)}%`], ["falsas alertas", k.falseAlerts], ["ataques no detectados", k.missed]]; } },
  sigdb: { text: "Detección por firmas: rápida, casi sin falsos positivos, pero ciega ante un ataque nuevo hasta que se agrega su firma.", facts: () => [['signatures', M.SIG.db.join(', ')]] },
  anomaly: { text: `Detección por anomalías: el tráfico frente a una línea base registrada en sistemas limpios, con una tolerancia de ±${M.ANOM.tol * 100} %.`, facts: () => [["horas fuera", out.map(([i]) => i + 1).join(', ')]] },
  netlog: { text: "Un registro de red (hipotético). Cada grupo de líneas rojas es un indicador.", facts: s => [['indicator', esc(M.IOC[M.logAt(at(s, 'log')).k][1])]] },
};
