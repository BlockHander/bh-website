// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const E = M.EVENT, [P, S, G] = M.SEGS, TR = M.TR, SB = M.SUB, A = M.SUB_A, B = M.SUB_B, PL = M.POOL;
const code = s => `<code>${s}</code>`;
const oct = a => a.split('.').map(M.octBits).join('.');
// whole sentences, one per case, so each translates as a sentence
const verdict = p => {
  const [a, b, c] = M.CMP, s1 = M.sameNet(a, b, p), s2 = M.sameNet(a, c, p);
  return s1 && s2 ? `${b} y ${c} están ambos en la misma red que ${a}` : s1 ? `${b} está en la misma red que ${a}, y ${c} no`
    : s2 ? `${b} está en una red distinta de ${a}, y ${c} está en la misma` : `${b} y ${c} están ambos en redes distintas de ${a}`;
};
const aclTable = rules => tbl(['rule', 'action', 'direction', 'protocol', 'port', 'from'], rules.map(([n, a, pr, p]) => [n, a, 'inbound', pr, p, 'ALL']));
const firstHit = (proto, port) => M.ACL[M.firstMatch(M.ACL, proto, port)];

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Administrar muchas conexiones", sub: "planear, construir, proteger y reparar una LAN segmentada",
    body: `
      <p class="lede">Una escuela organiza un torneo de videojuegos: jugadores, entrenadores, personal, jueces y espectadores, todos en una misma red, con una transmisión en vivo que no debe interrumpirse.</p>
      <p>Una sola red plana pondría el teléfono de un espectador junto al servidor que maneja la transmisión. Por eso la red está <b>segmentada</b>: jugadores, personal e invitados reciben cada uno su propia parte, con su propio rango de direcciones, unidas por un enrutador.</p>
      <p>En la figura (un evento hipotético) la PC de un jugador envía a la PC de transmisión: por el switch de los jugadores, sube al enrutador y baja al switch del personal. Luego el teléfono de un invitado llega a internet por su propia red inalámbrica, sin tocar nunca el segmento del personal.</p>
      <p>Esta es la Unidad 3 de AP Networking, la tercera de cuatro: desde un solo dispositivo (Unidad 1) y una red doméstica o de oficina pequeña (Unidad 2) hasta una <b>red de área local con muchos segmentos</b>, antes de las redes globales de la Unidad 4. Planea una red (3.1), la construye con switches y topologías (3.2), configura y verifica las direcciones y el acceso inalámbrico (3.3), protege sus límites (3.4) y su tráfico (3.5), y la documenta y diagnostica (3.6).</p>`,
    cam: { target: [ST.lan + 4.6, 0.4, 0.6], az: -6, el: 36, dist: 77 }, lit: 'lanpk', look: { ai: 0, doc: 0 }, scene: 'lan',
    fig: "Una red segmentada para un evento",
  },
  {
    kicker: '3.1', title: "Elegir los dispositivos finales", sub: "el dispositivo sigue la función del usuario",
    body: `
      <p class="lede">Los dispositivos que necesita una red segmentada dependen de la <b>función del usuario</b> y del <b>rendimiento</b> que requiere. A menudo hacen falta varios tipos de dispositivos distintos.</p>
      ${tbl(["función en el evento", 'device', 'because'], M.ROLES.map(([r, d, w]) => [r, d, w]))}
      <p>Las <b>laptops</b> convienen a los usuarios que trabajan en varias plataformas basadas en el navegador, escriben mucho o hacen multitarea entre aplicaciones. Las <b>tabletas y los teléfonos inteligentes</b> convienen para el acceso móvil a formularios o paneles, para ver y actualizar datos rápidamente.</p>
      <p>Donde importan las altas tasas de cuadros y la baja latencia de entrada (esports, competencias de ciberseguridad, edición y renderizado de video, análisis de grandes volúmenes de datos) el trabajo necesita <b>consolas de videojuegos, computadoras de escritorio o laptops de alto rendimiento</b>.</p>
      <p>Las <b>estaciones de trabajo de administración y los servidores locales</b> deben ser computadoras de escritorio o laptops de alto rendimiento con <b>puertos Ethernet con cable</b>, para un acceso confiable y constante a herramientas administrativas como el alojamiento de archivos y el streaming. Las barras de la figura muestran el rendimiento que necesita cada función.</p>`,
    cam: { target: [ST.roles + 0.4, 0.8, 0.2], az: -4, el: 26, dist: 42 }, lit: 'rolesHi', look: {}, scene: 'roles',
    fig: "Un dispositivo para cada función",
  },
  {
    kicker: '3.1', title: "Con cable o inalámbrico, y cuántos", sub: "puntos de acceso, puertos de switch, un enrutador",
    body: `
      <p class="lede">La conexión que recibe un dispositivo depende de su función principal y del rendimiento que necesita.</p>
      <p>La conexión <b>inalámbrica</b> da acceso escalable a muchos dispositivos. Úsala para una <b>red de invitados</b> (visitantes que necesitan acceso básico a internet pero no deben llegar a los recursos internos), una <b>red interna</b> para los usuarios estándar y una <b>red de administradores</b> para el acceso móvil y seguro a herramientas y datos administrativos.</p>
      <p>Un punto de acceso inalámbrico (<b>WAP</b>) suele admitir de ${M.WAP.mobileLo} a ${M.WAP.mobileHi} dispositivos móviles o hasta ${M.WAP.computers} computadoras o laptops. La intensidad de la señal baja con la distancia y con obstáculos como paredes o EMI, así que los espacios grandes o irregulares pueden necesitar varios. Si se planea con ${M.WAP.mobileLo} cada uno, los ${E.phones} teléfonos de espectadores del evento necesitan ${E.phones} ÷ ${M.WAP.mobileLo} = ${M.WAPS_GUEST} WAP (${M.WAPS_GUEST_HI} a ${M.WAP.mobileHi} cada uno); las laptops del personal y las tabletas de los jueces necesitan ${M.WAPS_STAFF} más.</p>
      <p>Las conexiones <b>con cable</b> son para dispositivos que necesitan alta confiabilidad, baja latencia o transferencias grandes de datos: las computadoras para juegos de los jugadores, y las estaciones de trabajo de administración, el servidor y el equipo de transmisión en vivo. Cada conexión con cable necesita un <b>puerto en un switch</b>, así que cuenta los dispositivos con cable, los puertos de cada switch, los cables (cantidad y longitud) y los switches:</p>
      ${tbl(['', 'count'], [["dispositivos con cable", `${E.gaming} + ${E.server} + ${E.stream} + ${E.mgmt} = ${M.WIRED}`], ["WAP, cada uno en un puerto", M.WAPS], ["puertos necesarios", M.PORTS], [`puertos libres por switch de ${M.SW.ports} puertos (1 de enlace ascendente)`, M.SW_FREE], ['switches', `⌈${M.PORTS} ÷ ${M.SW_FREE}⌉ = ${M.SWITCHES}`]])}
      <p>Los <b>enrutadores</b> conectan los segmentos y dirigen los datos entre ellos según la dirección IP. A cada dispositivo de una red segmentada se le da una <b>puerta de enlace predeterminada</b>, el enrutador, para que pueda enviar a otros segmentos o a internet.</p>`,
    cam: { target: [ST.count - 0.6, 0.6, 0.4], az: -4, el: 32, dist: 46 }, lit: 'switches', look: {}, scene: 'count',
    fig: "Contar WAP, puertos y switches",
  },
  {
    kicker: '3.2', title: "Cómo viajan los datos por los segmentos", sub: "switch o puerta de enlace: decide el host",
    body: `
      <p class="lede">Una <b>red segmentada</b> divide los dispositivos en grupos para mejorar el rendimiento, la administración y la seguridad. Cada segmento tiene su propio rango de direcciones IP, normalmente para un tipo de usuario, una función o un recurso. Los segmentos pueden crearse físicamente, con hardware, o lógicamente, con configuración de software.</p>
      <p>Para enviar datos, un host arma un <b>paquete</b> cuyo encabezado contiene la dirección IP de origen, la dirección IP de destino y otra información para enrutarlo. El host compara su propia dirección IPv4 y su máscara de subred con las del destino:</p>
      <p>Si el destino está en el <b>mismo segmento</b>, los datos van directamente a la <b>dirección MAC</b> del destino a través de un switch. En la figura ${TR.src}/${TR.p} envía a ${TR.near}: misma red, así que el switch lo entrega.</p>
      <p>Si el destino está en una <b>red o segmento distinto</b>, los datos van a la <b>puerta de enlace predeterminada</b>, el enrutador (${TR.gw}). La <b>tabla de enrutamiento</b> del enrutador enumera las rutas que pueden seguir los paquetes; compara la dirección de destino con sus entradas y reenvía el paquete a un switch del segmento correcto, que lo entrega. ${TR.far} coincide con ${M.RTABLE[M.lookup(TR.far)][0]}, así que sale por ${M.RTABLE[M.lookup(TR.far)][1]}:</p>
      ${tbl(['destination', "enviar a"], M.RTABLE)}`,
    cam: { target: [ST.travel - 1.0, 1, 0], az: -4, el: 30, dist: 42 }, lit: 'rtable', look: {}, scene: 'travel',
    fig: "Mismo segmento, otro segmento",
  },
  {
    kicker: '3.2', title: "Formas de segmentar", sub: "hardware, VLAN, subredes, SSID",
    body: `
      <p class="lede">Agrupa los dispositivos, las aplicaciones y los servicios según su <b>sensibilidad</b>, sus <b>requisitos de acceso</b> y sus <b>necesidades de tráfico</b>. Separar el acceso de invitados, los dispositivos IoT, las estaciones de trabajo de los usuarios y los servicios internos reduce la congestión por mensajes de difusión y limita la capacidad de un adversario de moverse lateralmente.</p>
      ${tbl(['method', 'how', "úsala cuando"], [
        ['physical', "switches, enrutadores o cableado separados crean subredes aisladas", "se necesita el máximo aislamiento y seguridad: zonas restringidas, departamentos separados. Es robusta, pero más compleja y costosa"],
        ['VLANs', "los puertos de un switch se asignan a distintas LAN virtuales", "departamentos, tipos de dispositivos o funciones de usuario comparten el hardware; no hace falta hardware adicional"],
        ['subnetting', "una red grande se divide en rangos de direcciones más pequeños", "los firewalls deben aplicar reglas entre grupos de IP, o hay que contener las difusiones"],
        ["varios SSID", "cada nombre de red inalámbrica va a su propia VLAN o subred", "grupos como el personal y los invitados necesitan acceso inalámbrico separado"]])}
      <p>A la izquierda de la figura está la oficina del marco del curso: computadoras, teléfonos VoIP e impresoras en un <b>switch administrable</b>, con sus puertos en ${M.VLANS.length} VLAN (${M.VLANS.map(v => `${v.id} ${v.name}`).join(', ')}). Comparten el hardware, pero las tramas de cada VLAN solo llegan a sus propios puertos.</p>
      <p>A la derecha, un laboratorio de pruebas con su propio switch y enrutador, sin cable hacia nada más: <b>segmentación física</b>, como en el ejemplo universitario del marco del curso.</p>`,
    cam: { target: [ST.seg + 1.2, 0.6, 0.6], az: -4, el: 32, dist: 40 }, lit: 'vlans', look: {}, scene: 'seg',
    fig: "VLAN en un switch; un laboratorio aparte",
  },
  {
    kicker: '3.2', title: "Topologías con cable", sub: "estrella, malla e híbrida",
    body: `
      <p class="lede">Se elige una <b>topología</b> según las necesidades de una red: <b>confiabilidad</b>, <b>costo</b> y <b>facilidad de mantenimiento</b>. Las redes modernas suelen usar estrella, malla e híbrida; el bus y el anillo se evitan por lo general por su limitada tolerancia a fallas y escalabilidad.</p>
      <p>En una <b>estrella</b>, cada nodo se conecta indirectamente con todos los demás mediante un dispositivo central, normalmente un switch. Todos los datos pasan por él, así que la red es fácil de escalar y de diagnosticar. En una <b>malla</b>, cada nodo se conecta directamente con todos los demás: muchas rutas y alta tolerancia a fallas, pero más cableado, dispositivos y administración. ${M.TOPO_N} nodos necesitan ${M.STAR_LINKS} cables como estrella y ${M.TOPO_N} × ${M.TOPO_N - 1} ÷ 2 = ${M.MESH_LINKS} como malla completa.</p>
      ${tbl(['', 'star', 'mesh'], [['reliability', "los nodos se conectan de forma independiente, pero el switch central es un punto único de falla", "más confiable: otras rutas siguen funcionando cuando falla una conexión"], ['cost', "relativamente rentable: cableado y hardware mínimos", "más costosa y compleja: muchas conexiones y cables"], ["instalación y mantenimiento", "fácil de instalar, escalar y diagnosticar; ideal con recursos limitados", "más compleja de instalar, escalar y mantener; ideal con soporte dedicado"]])}
      <p>En la figura falla un cable en cada una: la estrella pierde un nodo, la malla no pierde nada. Luego falla el switch de la estrella y todos los nodos quedan aislados. Una <b>híbrida</b> combina estrella y malla para equilibrar rendimiento, confiabilidad y costo, y es común en LAN grandes cuyos segmentos tienen necesidades distintas.</p>`,
    cam: { target: [ST.topo, 0.4, 0.4], az: -4, el: 40, dist: 42 }, lit: 'mesh', look: {}, scene: 'topo',
    fig: "Estrella y malla, una falla en cada una",
  },
  {
    kicker: '3.2', title: "Revisar un diseño generado por IA", sub: "ideas útiles, verificadas antes de usarse",
    body: `
      <p class="lede">Las herramientas de IA pueden sugerir topologías, estrategias de segmentación y dispositivos para una LAN segmentada. Lo que producen es tan bueno como la instrucción que se les da, y hay que revisarlo.</p>
      <p>Una instrucción debe indicar los <b>requisitos técnicos</b>: flujo de tráfico, políticas de seguridad, necesidades de redundancia y restricciones de distribución física. Una instrucción incompleta puede dar un diseño defectuoso o parcial.</p>
      <p>Las sugerencias de la IA pueden tener <b>segmentos faltantes o incompletos</b>, cumplir solo algunos de los requisitos o usar dispositivos o conexiones que no son la mejor solución. Una sugerencia puede ser técnicamente correcta y aun así añadir <b>complejidad o costo innecesarios</b>.</p>
      <p>En la figura se le pidió a una IA la red del evento, pero la instrucción nunca mencionó a los espectadores. Su diseño es correcto para los jugadores y el personal, y <b>no tiene segmento de invitados</b>: los teléfonos de los espectadores tendrían que unirse a la red inalámbrica del personal.</p>
      <p>Las herramientas de IA son valiosas para generar ideas y detectar áreas de preocupación o de mejora. Pero evalúa y verifica cualquier resultado según las necesidades, metas y restricciones de la red <b>antes de implementarlo</b>.</p>`,
    cam: { target: [ST.lan + 2.6, 0.4, 0.6], az: -6, el: 36, dist: 54 }, lit: 'languest', look: { ai: 1, doc: 0 }, scene: 'lan',
    fig: "Un diseño de IA al que le falta un segmento",
  },
  {
    kicker: '3.3', title: "Direcciones estáticas y dinámicas", sub: "asignadas a mano, o arrendadas por DHCP",
    body: `
      <p class="lede">Una dirección IP <b>estática</b> se asigna manualmente. Una dirección <b>dinámica</b> la <b>arrienda</b> un servidor DHCP, que administra un grupo de direcciones disponibles.</p>
      <p>Para fijar una dirección estática en un host, abre su configuración de red e introduce la <b>dirección IP</b>, la <b>máscara de subred</b> y la <b>puerta de enlace predeterminada</b>. Toda dirección IP de una LAN debe ser <b>única</b> y estar <b>dentro del rango de direcciones de la red</b>. El servidor de la figura es estático, ${PL.static}.</p>
      <p>El <b>servidor DHCP</b>, normalmente integrado en un enrutador o switch, asigna automáticamente a los hosts direcciones de su grupo. Para configurar un grupo, abre la interfaz web o la CLI del dispositivo y luego:</p>
      ${tbl(['setting', "en la figura (hipotético)"], [["rango de direcciones del grupo", `${PL.first} – ${PL.last}`], ["máscara de subred", PL.mask], ["puerta de enlace predeterminada", PL.gw], ["dirección de red", PL.net], ["duración de la concesión (frecuencia de renovación)", `${PL.lease} hours`]])}
      <p>En un host, DHCP se activa eligiendo <b>obtener una dirección IP automáticamente</b> en su configuración de red.</p>
      <p>Después <b>verifica</b> que la configuración IP, la máscara de subred, la puerta de enlace predeterminada y la dirección MAC coincidan con lo previsto, con ${code('ipconfig')}, ${code('ifconfig')} o la configuración de red. La dirección MAC puede aparecer como “Dirección física”, “Dirección de hardware” o “Dirección Ether”.</p>`,
    cam: { target: [ST.dhcp + 1.2, 1.2, 0], az: -4, el: 24, dist: 40 }, lit: 'pool', look: {}, scene: 'dhcp',
    fig: "Un grupo de DHCP que arrienda direcciones",
  },
  {
    kicker: '3.3', title: "¿La misma red o no?", sub: "bits de red, bits de host y la máscara",
    body: `
      <p class="lede">Una dirección IPv4 tiene 32 bits. La notación decimal con puntos la escribe como cuatro <b>octetos</b> de ocho bits, cada uno convertido a un número decimal de 0 a 255: ${M.CMP[0]} es ${oct(M.CMP[0])}.</p>
      <p>Los 32 bits se dividen en <b>bits de red</b> y <b>bits de host</b>. La <b>máscara de subred</b> que acompaña a la dirección indica cuáles son cuáles: una serie de unos (los bits de red) seguida de una serie de ceros (los bits de host). La <b>notación CIDR</b> escribe una diagonal y el número de unos:</p>
      ${tbl(['CIDR', "máscara en binario", "decimal con puntos"], [24, 16, 26].map(p => [`/${p}`, `<span style="font-size:.86em">${M.bits32(M.maskNum(p)).match(/.{8}/g).join('.')}</span>`, M.mask(p)]))}
      <p>Dos direcciones IPv4 están en la <b>misma red</b> cuando coinciden sus bits de red y sus máscaras. Compara la parte de red de cada dirección bajo la máscara; si es la misma, la red también lo es.</p>
      <p>Con ${M.mask(24)}, los tres primeros octetos son bits de red: ${M.CMP[0]} y ${M.CMP[1]} comparten 192.168.1 y están en la misma red, mientras que ${M.CMP[2]} (192.168.2) no. La figura prueba las tres máscaras con esas direcciones. Con /16 solo se compara 192.168: ${verdict(16)}. Con /26 los bits de red entran dos bits en el último octeto, donde 10 y 20 empiezan ambos con 00: ${verdict(26)}.</p>`,
    cam: { target: [ST.mask - 0.8, 2.0, 0], az: -2, el: 8, dist: 42 }, lit: 'maskrow', look: {}, scene: 'mask',
    fig: "Comparar los bits de red",
  },
  {
    kicker: '3.3', title: "Conectar y configurar una LAN", sub: "primero el diseño, luego construir y verificar",
    body: `
      <p class="lede">El diseño de la red va <b>antes</b> de conectar cualquier dispositivo: identifica los dispositivos, el cableado y las necesidades de la red, y luego elige la topología y la configuración.</p>
      ${tbl(["para construirla necesitas", 'for'], [["cableado adecuado", "conectar dispositivos"], ["pelacables o herramienta para pelar cable", "quitar el recubrimiento aislante"], ["conectores como RJ45", "conectar cables Ethernet a los dispositivos"], ["pinzas de crimpado", "colocar conectores en los cables"], ["herramientas de organización y etiquetado de cables", "organizar y sujetar cables y cordones de alimentación"], ["dispositivos de red y dispositivos finales", "la red misma"], ["lentes de seguridad y guantes", "seguridad personal"]])}
      <p>La contraseña, la dirección IP y la máscara de subred de un <b>switch</b> pueden fijarse a mano en la CLI o en la GUI de su <b>consola de administración</b>, a la que se llega con un <b>cable de consola</b>. La figura escribe un ejemplo al estilo Cisco.</p>
      <p>Se necesita un <b>enrutador</b> (o puerta de enlace) para llegar a las redes externas, incluido internet. Se configura con una dirección IP y una máscara de subred para que actúe como <b>puerta de enlace predeterminada</b> de los dispositivos locales. Un <b>WAP</b>, o las funciones inalámbricas de un enrutador inalámbrico, agrega acceso inalámbrico; se le asigna un SSID, ajustes de seguridad inalámbrica, una dirección IP y una máscara de subred.</p>
      <p>Los <b>dispositivos finales</b> reciben direcciones IP y máscaras que correspondan a la red, uno por uno (estáticas) o de forma automática (DHCP). Luego se verifica con ${code('ping')}, que envía paquetes <b>ICMP</b> a una dirección; un dispositivo conectado responde. ${code(`ping ${M.GW1}`)} prueba el camino hasta la puerta de enlace.</p>`,
    cam: { target: [ST.build - 1.6, 1.2, 0.4], az: -4, el: 26, dist: 46 }, lit: 'console', look: {}, scene: 'build',
    fig: "Configurar, conectar, verificar",
  },
  {
    kicker: '3.3', title: "Una red inalámbrica interna y una de invitados", sub: "dos SSID en un punto de acceso",
    body: `
      <p class="lede">La mayoría de los WAP pueden crear una <b>red de invitados</b>: acceso a internet sin acceso a la red interna, un nivel de protección para la red principal.</p>
      <p>Configura <b>primero</b> la red inalámbrica <b>interna</b>, para asegurarte de que sus ajustes sean correctos y de que los dispositivos y recursos internos puedan comunicarse: un SSID con una contraseña robusta, cifrado <b>WPA2 o WPA3</b> y <b>WPS desactivado</b>.</p>
      <p>Luego habilita la red de invitados en la configuración del enrutador o del punto de acceso, a la que normalmente se llega escribiendo la dirección IP del dispositivo en un navegador web e iniciando sesión con las credenciales de administrador. Se configura como cualquier red inalámbrica, con un <b>SSID aparte</b>, una contraseña robusta y WPA2 o WPA3.</p>
      ${tbl(['SSID', 'security', 'for'], M.SSIDS.map(s => [s.name, s.sec, s.role]))}
      <p>Otras medidas en una red de invitados: <b>limitar el número de dispositivos</b>, <b>deshabilitar el acceso a la red interna</b>, fijar <b>horarios de acceso o límites de tiempo de sesión</b> y activar un <b>portal cautivo</b> donde los usuarios inician sesión y aceptan los términos de uso.</p>
      <p><b>Verifícala</b> conectando un dispositivo: como en la figura, debe llegar a internet pero no a los recursos internos.</p>`,
    cam: { target: [ST.guest - 0.6, 0.8, 0], az: -4, el: 30, dist: 40 }, lit: 'guestnet', look: {}, scene: 'guest',
    fig: "El invitado sale a internet, pero no entra",
  },
  {
    kicker: '3.4', title: "Amenazas y controles en una LAN segmentada", sub: "mínimo privilegio, segmento por segmento",
    body: `
      <p class="lede">Muchos tipos de usuarios y de dispositivos traen tres impactos comunes: el <b>acceso no autorizado</b>, las <b>conexiones de dispositivos no verificados</b> y la <b>exposición de datos</b>. Los controles de acceso preservan la confidencialidad, la integridad y la disponibilidad de los datos.</p>
      <p>El acceso no autorizado a sistemas administrativos o a datos confidenciales ocurre cuando los grupos de usuarios, los dispositivos o los recursos <b>no están bien separados</b>; eso también puede interrumpir recursos compartidos o la productividad. Una seguridad inalámbrica débil (contraseñas simples, cifrado obsoleto como <b>WEP</b>, o ninguno) expone los datos. Los <b>dispositivos desconocidos</b> pueden interceptar el tráfico, propagar malware o eludir los controles. Donde las reglas del firewall son débiles o están mal configuradas, un adversario puede <b>moverse lateralmente</b> entre segmentos.</p>
      <p>Los controles siguen el <b>principio de mínimo privilegio</b>: los usuarios y dispositivos reciben solo el acceso mínimo que necesitan.</p>
      ${tbl(["para limitar", 'controls'], [["acceso no autorizado", "redes inalámbricas de invitados aisladas; rangos de IP o grupos de DHCP distintos por grupo de dispositivos; segmentación física"], ["seguridad inalámbrica débil", "un SSID único para el segmento; contraseñas robustas; WPA2 o WPA3"], ["dispositivos desconocidos", "filtrado de direcciones MAC; poner en estado inactivo los puertos sin uso; reservaciones de DHCP solo para dispositivos conocidos"], ["movimiento lateral", "solo los servicios esenciales (como la impresión) cruzan entre segmentos; reglas de denegar por defecto entre subredes"]])}
      <p>En la figura una laptop desconocida se conecta a un puerto activo sin uso y se cuela por una brecha mal configurada hacia el servidor de administración. Luego se aplican los controles: el puerto se pone en estado inactivo, la brecha se cierra con denegar por defecto y solo la impresión sigue cruzando.</p>`,
    cam: { target: [ST.threat - 0.2, 0.6, 0.4], az: -4, el: 38, dist: 40 }, lit: 'walls', look: {}, scene: 'threat',
    fig: "Movimiento lateral, luego bloqueado",
  },
  {
    kicker: '3.4', title: "Subredes", sub: "bits de host prestados a la red",
    body: `
      <p class="lede">La <b>creación de subredes</b> divide una red en secciones más pequeñas llamadas <b>subredes</b>, lo que ayuda con la congestión, la seguridad y la administración. Los bits de host se reasignan como bits de red, así que cada subred tiene menos direcciones de host.</p>
      <p>${SB.net}/${SB.p} tiene ${SB.bits} bits de host: 2<sup>${SB.bits}</sup> = ${SB.total} direcciones. La primera es la <b>dirección de red</b>, que identifica la subred; la última es la <b>dirección de difusión</b>, que llega a todos los dispositivos de ella. El <b>rango de hosts utilizables</b> queda entre ambas: ${SB.usable} direcciones. Una red con <i>n</i> bits de host admite 2<sup><i>n</i></sup> − 2 hosts.</p>
      <p>Cambiar la máscara a ${M.mask(SB.half)} (/${SB.half}) crea dos subredes: ${SB.net} – ${M.SUB_HALVES[0].bc} y ${M.SUB_HALVES[1].net} – ${M.SUB_HALVES[1].bc}, cada una con su propia dirección de red y de difusión.</p>
      <p>El tamaño correcto es el bloque <b>más pequeño</b> que cabe a todos los hosts <b>más dos</b> direcciones reservadas:</p>
      ${tbl(['subnet', 'hosts', "direcciones necesarias", 'block', "bits de host", 'mask', 'range'], [[`A`, A.h, A.h + 2, A.size, A.n, `/${A.p}`, `${A.net} – ${A.bc}`], [`B`, B.h, B.h + 2, B.size, B.n, `/${B.p}`, `${B.net} – ${B.bc}`]])}
      <p>Después las subredes pueden asignarse a VLAN o segmentos como zonas de seguridad. Cada una necesita un rango y una máscara que <b>no se traslapen</b>, configurados en enrutadores o switches mediante la CLI o la configuración de red. Luego, verifica la conectividad entre los dispositivos de la misma subred.</p>`,
    cam: { target: [ST.subnet + 0.2, 0.4, 0.6], az: -4, el: 52, dist: 36 }, lit: 'grid', look: {}, scene: 'subnet',
    fig: "Una red, dos subredes, subredes dimensionadas",
  },
  {
    kicker: '3.5', title: "Filtrado por MAC", sub: "y la inundación de MAC que previene",
    body: `
      <p class="lede">El <b>filtrado por MAC</b> permite solo direcciones MAC aprobadas. Un puerto de switch puede configurarse para permitir un conjunto limitado o específico de direcciones MAC; todas las demás se deniegan.</p>
      <p>Limitar el número y el rango de direcciones MAC en un puerto físico del switch impide que <b>dispositivos no autorizados</b> se conecten físicamente a la red.</p>
      <p>Un switch aprende qué dirección MAC está en cada puerto y las guarda en su <b>tabla CAM</b>, de modo que envía cada trama solo al puerto al que va dirigida. En la <b>inundación de MAC</b>, un dispositivo envía tantas direcciones MAC distintas que la tabla CAM se desborda y se queda sin memoria.</p>
      <p>Entonces el switch puede pasar a un estado de <b>falla abierta</b> (fail-open) y difundir todo el tráfico a todos los nodos: congestión, y los datos destinados a otros dispositivos pueden ser <b>interceptados</b>. En la figura la tabla contiene ${M.CAM.size} entradas (los switches reales contienen miles); la inundación desde el puerto ${M.CAM.attacker} la llena, y una trama para el puerto 3 sale por todos los puertos.</p>
      <p>El filtrado por MAC lo evita: con el puerto ${M.CAM.attacker} limitado a una dirección aprobada, las direcciones inventadas se descartan en el puerto y nunca llegan a la tabla.</p>`,
    cam: { target: [ST.mac - 0.4, 1.2, 0.2], az: -4, el: 26, dist: 38 }, lit: 'cam', look: {}, scene: 'mac',
    fig: "Una tabla CAM saturada, luego un puerto filtrado",
  },
  {
    kicker: '3.5', title: "Elegir un firewall", sub: "qué tan a fondo revisa y qué protege",
    body: `
      <p class="lede">Los <b>firewalls</b> crean áreas con distintos niveles de acceso y detienen el acceso o el movimiento no autorizado entre zonas. Para elegir uno, pregunta qué nivel de <b>inspección</b> se necesita (filtrado simple o inspección profunda de paquetes), si protege <b>un dispositivo, una zona o toda la organización</b>, y si la red está expuesta a internet, contiene datos sensibles o tiene usuarios o dispositivos no confiables.</p>
      ${tbl(['filtering', "qué hace", 'suits'], M.FW_LEVEL)}
      ${tbl(['placement', 'protects'], M.FW_PLACE)}
      <p>Un firewall de <b>perímetro</b> maneja grandes volúmenes de tráfico y aplica políticas generales a todo el tráfico entrante y saliente. Los firewalls internos pueden crear una <b>subred protegida</b> (una <b>DMZ</b>) entre las redes públicas y los recursos internos: una zona de menor seguridad que aloja servicios de cara al público.</p>
      <p>En la figura una solicitud desde internet llega al servidor web de la subred protegida; un paquete de esa zona hacia la LAN interna es detenido por el firewall interno; una laptop que se mueve entre redes lleva su propio firewall basado en el host.</p>`,
    cam: { target: [ST.fw - 1.2, 0.8, 0.6], az: -4, el: 32, dist: 46 }, lit: 'perimeter', look: {}, scene: 'fw',
    fig: "Perímetro, subred protegida, interno",
  },
  {
    kicker: '3.5', title: "Reglas del firewall", sub: "listas de control de acceso, de arriba abajo",
    body: `
      <p class="lede">Los firewalls <b>permiten o deniegan</b> el tráfico entrante y saliente mediante reglas. Una lista de reglas es una <b>lista de control de acceso (ACL)</b>. Se revisa <b>en orden, de arriba abajo</b>, y se aplica la <b>primera regla que coincide</b>.</p>
      <p>Una regla típica indica la <b>dirección</b> en una interfaz (entrante o saliente), el <b>criterio</b> (direcciones IP, puerto lógico, servicio o aplicación) y la <b>acción</b> (permitir o denegar). Puertos comunes:</p>
      ${tbl(['protocol', 'port', ''], [...M.PORTS_OK.map(r => [...r]), ...M.PORTS_BAD.map(([a, p, d]) => [a, p, `${d}: vulnerable`])])}
      <p>Una ACL debe cerrar los puertos sin uso y vulnerables, y mantener los servicios necesarios. El ejemplo del marco del curso mantiene 443, 22 y 53 y cierra 80 y 23:</p>
      ${aclTable(M.ACL)}
      <p>La figura envía por ella un paquete de cada tipo: HTTPS encuentra la regla ${firstHit('TCP', 443)[0]}, Telnet la regla ${firstHit('TCP', 23)[0]}, DNS la regla ${firstHit('UDP', 53)[0]}.</p>
      <p><b>El orden importa</b>; pon las reglas específicas por encima de las generales. ${M.ORDER.map(([n, a, pr, p]) => `${n} ${a} ${pr} ${p}`).join(', then ')} permite SSH y deniega todo el demás TCP entrante. Al revés, la denegación general coincide primero y SSH también se deniega. Después, verifica que el acceso previsto funcione y que el acceso no autorizado se bloquee, por ejemplo con ${code('ping')} hacia otros segmentos.</p>`,
    cam: { target: [ST.acl - 1.2, 1.4, 0], az: -4, el: 22, dist: 38 }, lit: 'aclrules', look: {}, scene: 'acl',
    fig: "Una ACL, gana la primera coincidencia",
  },
  {
    kicker: '3.6', title: "Documentar la red", sub: "para que la siguiente persona pueda repararla",
    body: `
      <p class="lede">La <b>documentación</b> hace que una red sea eficiente de administrar y diagnosticar. Debe ser completa y clara para todos los usuarios, y <b>actualizarse cada vez que algo cambia</b>.</p>
      <p>Un <b>diagrama visual</b> muestra la topología, con la segmentación física y lógica, los dispositivos etiquetados y las conexiones con cable e inalámbricas. La figura es la red del evento dibujada así: los cables como líneas continuas, los enlaces inalámbricos como anillos.</p>
      <p>Los dispositivos reciben <b>nombres y funciones consistentes y claros</b> (${['R', 'S1', 'sv', "Ws"].map(k => M.DOC[k][0]).join(', ')}) para ayudar a identificarlos y diagnosticarlos.</p>
      <p>Se registra el <b>esquema de direccionamiento IP</b>, con cada dispositivo de dirección estática identificado, y se anotan los segmentos que tienen sus propias <b>reglas de firewall o requisitos de control de acceso</b>:</p>
      ${tbl(['segment', 'VLAN', 'network', 'gateway', "dispositivos estáticos", "reglas de acceso"], [
        [P.name, P.vlan, `${P.net}/${P.p}`, P.gw, M.DOC.S1[0], "al personal: solo tráfico de transmisión"],
        [S.name, S.vlan, `${S.net}/${S.p}`, S.gw, ['S2', 'sv', 'st', 'mg', "Ws"].map(k => M.DOC[k][0]).join(', '), "herramientas de administración: solo PC de administración"],
        [G.name, G.vlan, `${G.net}/${G.p}`, G.gw, M.DOC.Wg[0], "solo internet; sin acceso interno"]])}`,
    cam: { target: [ST.lan + 1.8, 0.6, 0.6], az: -6, el: 40, dist: 60 }, lit: 'lanrouter', look: { ai: 0, doc: 1 }, scene: 'lan',
    fig: "La red, etiquetada",
  },
  {
    kicker: '3.6', title: "Diagnosticar y reparar una LAN segmentada", sub: "encontrar la causa, repararla, verificar",
    body: `
      <p class="lede">Problemas comunes: dispositivos que <b>no logran conectarse</b>, <b>acceso limitado</b> a recursos internos, <b>rendimiento lento</b>. Prueba primero las soluciones comunes: reinicia el enrutador, el switch o el WAP; reinicia los dispositivos afectados; desconecta y vuelve a conectar; revisa el SSID y la contraseña. Si eso no funciona, reúne información de diagnóstico.</p>
      ${tbl(['cause', "cómo identificarlo", 'solutions'], [
        ["servidor DHCP caído o grupo agotado", `la configuración IP muestra una dirección <b>APIPA</b> (169.254.x.x), que no puede llegar fuera de la red local`, "reiniciar el servidor DHCP; ampliar el rango del grupo; acortar la concesión para que las direcciones se reciclen más rápido"],
        ["puerta de enlace o máscara ausente o incorrecta", "comparar la configuración IP con los ajustes de la red", "asignar la puerta de enlace y la máscara correctas; asegurarse de que los ajustes de DHCP incluyan la información de la red"],
        ["reglas o restricciones del firewall", `${code('ping')} direcciones internas y externas`, "poner las reglas de permitir antes de las denegaciones generales; revisar las denegaciones; revisar dirección, puertos y protocolos; permitir el tráfico saliente necesario"],
        ["señal débil o interferencia", `un analizador de señal inalámbrica: por debajo de ${M.neg(M.SIGNAL.limit)} dBm el WAP está demasiado lejos o bloqueado; mucho ruido indica EMI`, "mover el WAP; quitar obstrucciones; alejarlo de microondas y dispositivos Bluetooth"],
        ["energía inestable", `un analizador de energía: por debajo de ${M.POWER.lo} V o por encima de ${M.POWER.hi} V en un sistema de ${M.POWER.nominal} V; cortes breves en muchos dispositivos apuntan a un circuito compartido o sobrecargado`, "mover los dispositivos a otro circuito; instalar un UPS"]])}
      <p>Las interrupciones breves de menos de 5 segundos pueden no generar ninguna alerta de software y aun así alterar las tablas de enrutamiento o las concesiones de DHCP. El registro de energía de la figura muestra ${M.POWER.dips} caídas breves por debajo de ${M.POWER.lo} V en ${M.POWER.log.length} segundos.</p>
      <p>Por último, <b>verifica</b>: los dispositivos mantienen una conexión estable y llegan a los recursos internos y externos según haga falta.</p>`,
    cam: { target: [ST.fix + 0.6, 1.0, 0.2], az: -4, el: 28, dist: 58 }, lit: 'fixwifi', look: {}, scene: 'fix',
    fig: "Tres fallas, encontradas y reparadas",
  },
];

const at = (s, k) => M.T(s, k);
const yes = b => (b ? 'yes' : 'no');
export const PLATES = {
  lanrouter: { text: "El enrutador une los segmentos con internet. La puerta de enlace predeterminada de cada dispositivo es la dirección del enrutador en el segmento de ese dispositivo.", facts: () => M.SEGS.map(s => [`gateway, ${s.name.toLowerCase()}`, s.gw]) },
  lanplayers: { text: `El segmento de los jugadores: PC para juegos, con cable a su propio switch, VLAN ${P.vlan}.`, facts: () => [['network', `${P.net}/${P.p}`], ["PC para juegos en el evento", E.gaming]] },
  lanstaff: { text: `El segmento del personal: el servidor, la PC de transmisión y las PC de administración con cable; entrenadores y jueces en el WAP del personal. VLAN ${S.vlan}.`, facts: () => [['network', `${S.net}/${S.p}`], ['static', `${M.DOC.sv[0]} ${M.DOC.sv[1].split(' ')[0]}`]] },
  languest: { text: "El segmento de invitados: teléfonos de espectadores en su propia red inalámbrica, solo internet.", facts: () => [['network', `${G.net}/${G.p}`], ["en el diseño de la IA", 'missing']] },
  aimiss: { text: "Donde debería estar el segmento de invitados. La instrucción nunca mencionó a los espectadores, así que el diseño de la IA no tiene dónde poner sus teléfonos más que la red del personal.", facts: () => [["segmentos en el diseño", `${M.SEGS.length - 1} of ${M.SEGS.length}`], ['missing', "red inalámbrica de invitados"]] },
  topopk: { text: "Un paquete del nodo 1 al nodo 4. En la estrella siempre cruza el switch; en la malla va directo, o rodea un cable averiado.", facts: s => { const t = M.topoAt(at(s, 'topo')); return [['star', t.hub > 0.5 ? "sin camino" : "por el switch"], ['mesh', t.cut > 0.5 ? 'rerouted' : 'direct']]; } },
  lanpk: { text: "Tráfico por la red: de la PC de un jugador a la PC de transmisión por el enrutador; del teléfono de un invitado directo a internet.", facts: s => { const l = M.lanAt(at(s, 'lan')); return [['now', l.k ? "teléfono de invitado → internet" : "PC de jugador → PC de transmisión"], ["cruza el enrutador", 'yes']]; } },
  roles: { text: "El dispositivo de cada función, elegido según lo que hace el usuario y el rendimiento que necesita.", facts: () => M.ROLES.map(([r, d]) => [r, d]) },
  rolesHi: { text: "Dispositivos de alto rendimiento y con cable: los jugadores necesitan altas tasas de cuadros y baja latencia de entrada; la administración necesita acceso confiable.", facts: () => M.ROLES.filter(r => r[5]).map(([r, d]) => [r, `${d}, con cable`]) },
  waps: { text: `Teléfonos de espectadores que se unen a los WAP, ${M.WAP.mobileLo} por cada uno (el extremo bajo de ${M.WAP.mobileLo}–${M.WAP.mobileHi}).`, facts: s => [['phones', `${M.countAt(at(s, 'count')).phones} of ${E.phones}`], ["WAP de invitados", M.WAPS_GUEST]] },
  switches: { text: `Switches de ${M.SW.ports} puertos. Cada dispositivo con cable y cada WAP ocupa un puerto; un puerto de cada switch es su enlace ascendente al enrutador.`, facts: s => [["puertos en uso", `${M.countAt(at(s, 'count')).ports} of ${M.PORTS}`], ['switches', M.SWITCHES]] },
  gw: { text: "El enrutador: une los segmentos de los switches y es la puerta de enlace predeterminada de todos los dispositivos.", facts: () => [['uplinks', M.SWITCHES]] },
  segA: { text: `Segmento ${network(TR.src)}: el emisor y un vecino en un mismo switch.`, facts: () => [['sender', `${TR.src}/${TR.p}`], ['neighbor', TR.near]] },
  segB: { text: "El otro segmento: su propio switch y su propio rango.", facts: () => [['server', TR.far]] },
  rtable: { text: "El enrutador y su tabla de enrutamiento. La dirección de destino se compara con cada entrada; el paquete sale hacia el segmento que coincide.", facts: () => M.RTABLE.map(([d, p]) => [d, p]) },
  frame: { text: "El paquete: direcciones IP de origen y de destino en su encabezado.", facts: s => { const r = M.travelAt(at(s, 'travel')); const dst = r.k ? TR.far : TR.near; return [['from', TR.src], ['to', dst], ["misma red", yes(M.sameNet(TR.src, dst, TR.p))], ["va a", r.k ? `la puerta de enlace ${TR.gw}` : "su MAC, por el switch"]]; } },
  vlans: { text: "Un switch administrable con sus puertos asignados a VLAN. Hardware compartido, tráfico separado lógicamente.", facts: () => M.VLANS.map(v => [`VLAN ${v.id}`, v.name]) },
  vlanframes: { text: "Una trama llega solo a los puertos de su propia VLAN.", facts: s => [["VLAN actual", `${M.VLANS[M.segAt(at(s, 'seg')).v].id}`]] },
  physical: { text: "Un laboratorio con su propio switch y enrutador, separado del resto: segmentación física, la separación más fuerte, con mayor costo.", facts: () => [["hardware compartido", 'none']] },
  star: { text: "Una estrella: cada nodo en un switch central. Barata y fácil de diagnosticar; el switch es un punto único de falla.", facts: s => { const t = M.topoAt(at(s, 'topo')); return [['cables', M.STAR_LINKS], ["nodos aislados", t.hub > 0.5 ? M.TOPO_N : t.cut > 0.5 ? 1 : 0]]; } },
  mesh: { text: "Una malla completa: cada nodo cableado con todos los demás. Las fallas se rodean; más cableado y administración.", facts: s => { const t = M.topoAt(at(s, 'topo')); return [['cables', M.MESH_LINKS], ["cables averiados", t.hub > 0.5 ? M.MESH_CUT.length : t.cut > 0.5 ? 1 : 0], ["nodos aislados", 0]]; } },
  dhcpsrv: { text: "El servidor DHCP del enrutador: arrienda direcciones de su grupo, con la máscara y la puerta de enlace.", facts: () => [['mask', PL.mask], ['gateway', PL.gw], ['lease', `${PL.lease} h`]] },
  pool: { text: "El grupo: un rango de direcciones para arrendar. El servidor, fuera de él, tiene una dirección estática.", facts: s => [['pool', `${PL.first} – ${PL.last}`], ['leased', `${M.dhcpAt(at(s, 'dhcp')).got} of ${PL.size}`], ["servidor estático", PL.static]] },
  leases: { text: "Hosts configurados para obtener una dirección automáticamente, a cada uno se le arrienda la siguiente libre.", facts: s => [['hosts', M.dhcpAt(at(s, 'dhcp')).got]] },
  ipcfg: { text: "ipconfig en el primer host: revisa la dirección, la máscara, la puerta de enlace y la MAC contra el plan.", facts: () => [['IPv4', M.POOL_ADDR[0]], ["Dirección física", M.MAC1]] },
  bits: { text: "Las tres direcciones, bit a bit. Bajo los unos de la máscara se comparan los bits de red.", facts: () => M.CMP.map((a, i) => [`address ${i + 1}`, a]) },
  maskrow: { text: "La máscara de subred: unos para los bits de red, ceros para los bits de host.", facts: s => { const m = M.maskAt(at(s, 'mask')); return [['CIDR', `/${m.p}`], ['mask', M.mask(m.p)], ["1 y 2", M.sameNet(M.CMP[0], M.CMP[1], m.p) ? "misma red" : 'different'], ["1 y 3", M.sameNet(M.CMP[0], M.CMP[2], m.p) ? "misma red" : 'different']]; } },
  console: { text: "Una laptop en el cable de consola del switch, que fija su contraseña, dirección IP y máscara en la CLI.", facts: () => [["IP del switch", M.SW_IP], ['mask', M.mask(24)]] },
  lanhw: { text: "La LAN: enrutador (la puerta de enlace), switch, WAP y dispositivos finales, configurados en orden después del diseño.", facts: s => [['step', M.STEPS[M.buildAt(at(s, 'build')).step]]] },
  ping: { text: "Verificación: ping envía paquetes ICMP; la puerta de enlace responde.", facts: () => [['target', M.GW1]] },
  ssids: { text: "Un WAP, dos SSID: interno y de invitados, cada uno con su propia contraseña y cifrado.", facts: () => M.SSIDS.map(s => [s.name, s.sec]) },
  guestnet: { text: "El teléfono de un invitado: sale a internet, pero lo frena la red interna.", facts: s => { const g = M.guestAt(at(s, 'guest')); return [['internet', g.a > 0.9 ? 'reached' : "en camino"], ["servidor interno", g.bounce > 0.5 ? 'blocked' : '—']]; } },
  internal: { text: "La red interna: se configura primero, WPA3, WPS desactivado.", facts: () => [['SSID', M.SSIDS[0].name]] },
  guestcfg: { text: "Los límites adicionales de la red de invitados.", facts: () => [["dispositivos como máximo", M.GUEST.devices], ['hours', M.GUEST.hours], ["portal cautivo", 'on'], ["acceso interno", 'off']] },
  segs: { text: "Tres segmentos: invitados, usuarios y administración, cada uno con su propio rango.", facts: () => [['segments', 3]] },
  intruder: { text: "Un dispositivo desconocido en un puerto sin uso, que luego se mueve lateralmente por una regla débil.", facts: s => [['port', M.threatAt(at(s, 'threat')).ctl > 0.5 ? "inactivo" : "activo (sin uso)"]] },
  walls: { text: "Los límites entre segmentos. Mal configurados, dejan una brecha; denegar por defecto la cierra, y solo cruzan los servicios esenciales.", facts: s => { const t = M.threatAt(at(s, 'threat')); return [["entre subredes", t.ctl > 0.5 ? "denegar por defecto" : "brecha: regla débil"], ["permitido a través", t.ctl > 0.5 ? "solo impresión" : 'anything']]; } },
  grid: { text: `${SB.net}/${SB.p}: ${SB.total} addresses, one tile each. Red: network addresses. Blue: broadcast addresses.`, facts: s => { const k = M.subnetAt(at(s, 'subnet')).k; return k === 0 ? [['addresses', SB.total], ['usable', SB.usable]] : k === 1 ? [['mask', `/${SB.half}`], ['subnets', 2], ["utilizables cada una", M.usable(32 - SB.half)]] : [['A', `${A.net}/${A.p}: ${M.usable(A.n)} usable for ${A.h}`], ['B', `${B.net}/${B.p}: ${M.usable(B.n)} usable for ${B.h}`]]; } },
  camsw: { text: "Un switch: tres hosts conocidos y un atacante en el puerto 4.", facts: () => M.CAM.legit.map(([p, m]) => [`port ${p}`, m]) },
  cam: { text: `La tabla CAM: dirección MAC → puerto. ${M.CAM.size} entradas aquí.`, facts: s => { const m = M.macAt(at(s, 'mac')); return [['entries', `${M.camRows(m).length} of ${M.CAM.size}`], ['state', m.sec > 0.5 ? "puerto 4 filtrado" : m.flood > 0.99 ? "llena: falla abierta" : 'normal']]; } },
  flood: { text: "Tramas del puerto 4, cada una con una dirección MAC inventada.", facts: () => [["desde el puerto", M.CAM.attacker]] },
  perimeter: { text: "El firewall de perímetro: entre internet y la red interna; la primera línea de defensa, con reglas generales para todo el tráfico.", facts: () => [["tipo habitual", "con estado o NGFW"]] },
  dmz: { text: "La subred protegida (DMZ): una zona de menor seguridad para servicios de cara al público.", facts: () => [['hosts', "el servidor web público"]] },
  internalfw: { text: "Un firewall interno: aísla la LAN sensible y detiene el movimiento lateral desde la subred protegida.", facts: () => [["de la DMZ a la LAN", 'denied']] },
  hostfw: { text: "Un firewall basado en el host: software en una laptop que se mueve entre redes.", facts: () => [['protects', "un dispositivo"]] },
  aclwall: { text: "El firewall que aplica la ACL al tráfico entrante.", facts: s => { const a = M.aclAt(at(s, 'acl')), [pr, p] = M.ACL_PK[a.k], r = M.ACL[M.firstMatch(M.ACL, pr, p)]; return [['packet', `${pr} ${p}`], ['result', r[1]]]; } },
  aclrules: { text: "La ACL, leída de arriba abajo; decide la primera regla que coincide.", facts: s => { const a = M.aclAt(at(s, 'acl')), [pr, p, nm] = M.ACL_PK[a.k], r = M.ACL[M.firstMatch(M.ACL, pr, p)]; return [['packet', `${nm}: ${pr} ${p}`], ["primera coincidencia", `rule ${r[0]}`], ['action', r[1]]]; } },
  aclpk: { text: "Paquetes entrantes, uno por servicio.", facts: () => M.ACL_PK.map(([pr, p, n]) => [n, `${pr} ${p}`]) },
  fixdhcp: { text: `Un grupo lleno: el siguiente host se asigna a sí mismo una dirección APIPA. Ampliar el grupo en ${M.FIX_POOL.grow} lo resuelve.`, facts: () => [['before', M.APIPA], ['after', M.add(M.POOL.first, M.POOL.size)]] },
  fixwifi: { text: `Una laptop detrás de una pared: ${M.neg(M.SIGNAL.far)} dBm, por debajo de ${M.neg(M.SIGNAL.limit)}. Mover el WAP la lleva a ${M.neg(M.SIGNAL.moved)} dBm.`, facts: s => { const f = M.fixAt(at(s, 'fix')); return [['signal', `${M.neg(f.k === 1 && f.fix > 0.5 ? M.SIGNAL.moved : M.SIGNAL.far)} dBm`], ["débil por debajo de", `${M.neg(M.SIGNAL.limit)} dBm`]]; } },
  fixpower: { text: `Un registro de energía de un circuito de ${M.POWER.nominal} V, una lectura por segundo; un UPS lo estabiliza.`, facts: () => [["caídas fuera de rango", M.POWER.dips], ['range', `${M.POWER.lo}–${M.POWER.hi} V`]] },
};
function network(a) { return M.network(a, TR.p); }
