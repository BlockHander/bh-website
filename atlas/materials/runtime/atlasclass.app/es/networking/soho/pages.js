// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every fact from the AP Networking framework, Unit 2.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const P0 = M.PING_STATS[0], P1 = M.PING_STATS[1], [cA, cB, cC] = M.CLASSES;
const S = M.sohoById, wired = M.SOHO_LINKS.filter(l => l[2] === 'wired').length, wless = M.SOHO_LINKS.filter(l => l[2] === 'wireless').length;
const hexTable = tbl(['step', 'divide', 'quotient', 'remainder', "dígito hexadecimal"], M.HEX_STEPS.map(([n, q, r], i) => [i + 1, `${n} ÷ 16`, q, r, M.hex(r)]));
const camTable = tbl(['device', "dirección MAC", 'port'], M.CAM.map(([d, m, p]) => [d, m, p]));
const classTable = tbl(['class', "ID de red", "máscara predeterminada", "direcciones de host"], M.CLASSES.map(c => [c.cls, c.net > 1 ? `${c.net} octets` : "1 octeto", c.mask, `${M.comma(c.hosts)} (unos ${c.cls === 'A' ? "17 millones" : c.cls === 'B' ? '65,000' : '254'})`]));
const kindTable = tbl(['kind', 'range', "se usa para"], [
  ...M.PRIVATE.map(([c, a, b]) => [`privada, clase ${c}`, `${a}–${b}`, "solo dentro de una LAN"]),
  ['APIPA', `${M.APIPA[0]}–${M.APIPA[1]}`, "ningún servidor DHCP respondió"],
  ['loopback', M.LOOPBACK, "el propio dispositivo, para pruebas"],
  ['public', "todo lo demás en uso", "accesible desde internet"]]);
const mediaTable = tbl(['medium', 'cost', 'installation', 'speed', 'interference'], M.MEDIA.filter(m => m.id !== 'stp').map(m => [m.id === 'utp' ? "Par trenzado (UTP o STP)" : m.name, m.cost, m.install, m.speed, m.id === 'utp' ? "STP para EMI alta; UTP para la mayoría de las instalaciones" : m.emi]));
const ruleTable = tbl(['#', 'action', 'direction', 'protocol', 'port', 'for'], M.RULES.map((r, i) => [i + 1, ...r]));
const ipv4Table = tbl(['octet', 'bits', 'decimal'], M.IPV4_BITS.split('.').map((b, i) => [i + 1, b, M.fromBits(b)]));
const gwParts = M.GATEWAY_PARTS;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Administrar mis conexiones compartidas", sub: "una red doméstica o de oficina pequeña",
    body: `
      <p class="lede">Una conexión a internet compartida por todos los dispositivos de una casa o de una oficina pequeña: eso es una red <b>SOHO</b> (small office/home office, oficina pequeña o en casa).</p>
      <p>En la figura (hipotética) una puerta de enlace inalámbrica trae internet desde el ISP y la comparte. Un switch une los dispositivos por cable; ${wless} dispositivos se unen sin cables. Mientras el teléfono carga un sitio web, la PC imprime y la laptop guarda un archivo en el almacenamiento de red, todo a la vez, en una sola red.</p>
      <p>Con muchos dispositivos compartiéndola, hay más cosas que pueden fallar y más que planear: de quién es cada dirección, qué cable o conexión usar, qué proteger.</p>
      <p>Esta es la Unidad 2 de AP Networking, la segunda de cuatro. La Unidad 1 administró las conexiones de un dispositivo; esta unidad administra una red compartida: diagnosticarla (2.1), documentarla con sus direcciones (2.2), mejorarla (2.3), añadir funciones como un servidor multimedia y revisar el consejo de una IA (2.4) y protegerla (2.5, 2.6). La Unidad 3 sigue con redes de muchas más conexiones.</p>`,
    cam: { target: [ST.soho - 0.4, 0.2, -0.8], az: -6, el: 40, dist: 40 }, lit: 'flows', look: { doc: 0 }, scene: 'soho',
    fig: "Una red SOHO",
  },
  {
    kicker: '2.1', title: "Soluciones comunes y luces indicadoras", sub: "diagnosticar mi red SOHO",
    body: `
      <p class="lede">La conectividad de red lenta o nula es un problema común en una red SOHO. Cualquiera de sus dispositivos y conexiones físicas puede ser el origen.</p>
      <p>Muchos problemas se resuelven con <b>soluciones comunes</b>: reiniciar el enrutador o el punto de acceso inalámbrico; <b>volver a conectar bien</b> (sacar y volver a insertar) un cable flojo o desconectado; reemplazar cables o conectores dañados. Si eso no lo restablece, sigue diagnosticando reuniendo información de diagnóstico.</p>
      <p>Una falla de hardware o una desconexión se ve en las <b>luces indicadoras</b> del enrutador, el switch o el punto de acceso. Consulta el manual o la etiqueta del dispositivo para interpretarlas; por lo general:</p>
      ${tbl(['light', "puede indicar"], [["verde fija o intermitente", "funcionamiento normal"], ["roja o naranja", "un problema de hardware o una falla de conexión"], ['unlit', "un puerto o cable defectuoso, o un cable desconectado"]])}
      <p>Con luces rojas, naranjas o apagadas, prueba <b>otro cable Ethernet</b> o conecta el cable a <b>otro puerto</b>. En la figura (el azul representa una luz verde) el puerto ${M.LIGHTS.events[0].port + 1} se pone rojo y se arregla con ${M.LIGHTS.events[0].fixWith}; el puerto ${M.LIGHTS.events[1].port + 1} se apaga y se arregla ${M.LIGHTS.events[1].fixWith}.</p>`,
    cam: { target: [ST.lights + 0.4, 0.6, 0.6], az: -6, el: 30, dist: 36 }, lit: 'leds', look: {}, scene: 'lights',
    fig: "Cómo leer las luces de un switch",
  },
  {
    kicker: '2.1', title: "Pruebas con ping", sub: "tiempos de respuesta y paquetes perdidos",
    body: `
      <p class="lede">La congestión de la red o una falla de hardware pueden hacer que las aplicaciones, los sitios web y los servicios vayan lentos o no se puedan alcanzar. La herramienta de línea de comandos <b>ping</b> comprueba la conectividad y los tiempos de respuesta.</p>
      <p><code>ping ${M.PING.host}</code> prueba la conectividad externa: envía solicitudes a uno de los servidores públicos de Google y mide el tiempo de cada respuesta.</p>
      <p>Los <b>tiempos de respuesta de más de ${M.PING.slow} ms</b> o los <b>paquetes perdidos</b> pueden indicar congestión o problemas de hardware. <b>Ninguna respuesta, o 100% de pérdida de paquetes</b>, puede indicar una desconexión o una falla local.</p>
      <p>En la figura (tiempos hipotéticos) una laptop con ${M.PING.runs[0].how} recibe ${P0.received} de ${P0.sent} respuestas, ${P0.loss}% de pérdida, con un promedio de ${P0.avg} ms: congestión o señal débil.</p>
      <p>Con tiempos de respuesta de más de ${M.PING.slow} ms o más de 1–2% de pérdida de paquetes, prueba <b>una conexión por cable en lugar de inalámbrica</b>, <b>pausar las descargas grandes</b> o <b>acercar el dispositivo al punto de acceso</b>. Conectada por Ethernet, la misma laptop recibe ${P1.received} de ${P1.sent} respuestas con un promedio de ${P1.avg} ms.</p>`,
    cam: { target: [ST.ping - 0.6, 1.4, 0.2], az: -4, el: 22, dist: 44 }, lit: 'echo', look: {}, scene: 'ping',
    fig: "ping 8.8.8.8, inalámbrico y por cable",
  },
  {
    kicker: '2.1', title: "Revisar la configuración IP", sub: "Direcciones APIPA y de loopback",
    body: `
      <p class="lede">Una configuración IP incorrecta puede impedir que un dispositivo se comunique. Revísala con <b>ipconfig</b> (Windows) o <b>ifconfig</b> (Linux).</p>
      <p>Una dirección en el rango <b>${M.APIPA[0]}–${M.APIPA[1]}</b> es una dirección <b>APIPA</b> (Automatic Private IP Addressing): hubo un problema al asignarle una dirección al dispositivo. Se arregla desconectándose y volviendo a conectarse a la red, o liberando y renovando la dirección: <code>ipconfig /release</code> y luego <code>ipconfig /renew</code>.</p>
      <p>En la figura (hipotética) la laptop muestra ${M.IPC.apipa}. Tras liberar y renovar, el servidor DHCP del enrutador le da ${M.IPC.ip}, máscara ${M.IPC.mask}, puerta de enlace ${M.IPC.gw}.</p>
      <p>Solo la dirección de <b>loopback</b> ${M.LOOPBACK} significa que el dispositivo quizá no está conectado a ninguna red: solo puede enviarse datos a sí mismo. Asegúrate de que su Wi-Fi y su adaptador de red estén activados, y reinícialo.</p>
      <p>Después <b>verifica</b>: el dispositivo llega a internet o a los recursos de la red (unidades compartidas, impresoras, servidores) y los sitios web y servicios cargan sin demora. Si no, reúne nueva información de diagnóstico y prueba otras soluciones.</p>`,
    cam: { target: [ST.ipcfg + 0.6, 1.4, 0.2], az: -4, el: 20, dist: 36 }, lit: 'ipccli', look: {}, scene: 'ipcfg',
    fig: "ipconfig, /release, /renew",
  },
  {
    kicker: '2.2', title: "Nodos, hosts y direcciones MAC", sub: "documentar mi red",
    body: `
      <p class="lede">Un <b>nodo</b> es cualquier dispositivo conectado a una red. Un <b>host</b> es un nodo que envía o recibe datos, como una computadora o una impresora; a los hosts se les llama a menudo <b>dispositivos finales</b>. Los switches, los enrutadores y los puntos de acceso son nodos pero no hosts.</p>
      <p>Un dispositivo necesita una <b>tarjeta de interfaz de red</b> (NIC) para conectarse. Cada NIC tiene una dirección <b>MAC</b> (media access control, control de acceso al medio), también llamada dirección física o de hardware. Viene grabada en la NIC y no cambia cuando el dispositivo pasa a otra red.</p>
      <p>Una dirección MAC es un identificador de <b>${M.MAC_BITS} bits</b>, escrito con ${M.HEX_DIGITS} dígitos hexadecimales. La primera mitad, el <b>OUI</b> (Organizationally Unique Identifier, identificador único de organización), nombra al fabricante (azul en la figura); la segunda mitad nombra al dispositivo (rojo). La misma dirección en sus tres formatos:</p>
      ${tbl(['format', 'example'], M.MAC_FORMATS.map((f, i) => [["sin separadores", 'colons', 'hyphens'][i], f]))}
      <p>El sistema <b>hexadecimal</b> es de base 16, con los dígitos 0–9 y A–F. Un dígito hexadecimal representa 4 bits, así que es mucho más compacto que el binario. Para convertir desde decimal, divide entre 16, conserva el residuo como dígito hexadecimal, divide de nuevo el cociente, hasta que el cociente sea 0; lee los dígitos del último al primero. ${M.HEX.n} es ${M.HEX_OUT}:</p>
      ${hexTable}`,
    cam: { target: [ST.mac + 0.2, 1.0, 0.2], az: -4, el: 26, dist: 30 }, lit: 'oui', look: {}, scene: 'mac',
    fig: "Una NIC y su dirección MAC",
  },
  {
    kicker: '2.2', title: "La tabla CAM", sub: "cómo encuentra un switch a un dispositivo",
    body: `
      <p class="lede">Un switch guarda las direcciones MAC de los dispositivos conectados físicamente a él en su tabla de <b>memoria direccionable por contenido</b> (CAM).</p>
      <p>La tabla indica en qué puerto está cada dirección MAC, de modo que el switch envía los datos solo al puerto del dispositivo al que van dirigidos, en lugar de difundirlos a todos los puertos. El ejemplo del marco de referencia:</p>
      ${camTable}
      <p>Cuando el dispositivo A envía datos al dispositivo B, el switch busca la dirección MAC de B y reenvía los datos solo al puerto ${M.CAM[1][2]}. El dispositivo C nunca los ve. En la figura A envía a B y luego C envía a A, y cada vez se ilumina una fila de la tabla.</p>`,
    cam: { target: [ST.cam + 0.6, 0.8, 0.4], az: -4, el: 32, dist: 32 }, lit: 'camtable', look: {}, scene: 'cam',
    fig: "Un switch y su tabla CAM",
  },
  {
    kicker: '2.2', title: "Direcciones IPv4", sub: "32 bits en cuatro octetos",
    body: `
      <p class="lede">Una dirección <b>IP</b> (Internet Protocol) es una dirección <b>lógica</b>, asignada a un dispositivo en una red concreta. Cuando el dispositivo pasa a otra red, su dirección IP suele cambiar; su dirección MAC no.</p>
      <p>Una dirección <b>IPv4</b> es un número de 32 bits dividido en cuatro secciones de 8 bits llamadas <b>octetos</b>. Se escribe en <b>decimal con puntos</b>: cada octeto como un número decimal de 0 a 255, separados por puntos.</p>
      <p>Para convertir un octeto, suma los valores posicionales (128, 64, 32, 16, 8, 4, 2, 1) de sus bits en 1. El ejemplo del marco de referencia, ${M.IPV4_BITS}, es ${M.IPV4}:</p>
      ${ipv4Table}
      <p>Una dirección IPv4 tiene dos partes: un <b>ID de red</b>, compartido por todos los dispositivos de una red local, y un <b>ID de host</b>, que identifica a cada dispositivo en ella.</p>`,
    cam: { target: [ST.ipv4, 0.8, 0.2], az: -4, el: 24, dist: 34 }, lit: 'bits', look: {}, scene: 'ipv4',
    fig: "De bits a decimal con puntos",
  },
  {
    kicker: '2.2', title: "Clases y máscaras de subred", sub: "bits de red y bits de host",
    body: `
      <p class="lede">El ID de red de una dirección IPv4 puede ocupar de 1 a 3 octetos, según la <b>clase</b> de la red. El tamaño del ID de host determina cuántos hosts caben en la red.</p>
      <p>El <b>direccionamiento con clases</b> divide el espacio de direcciones IPv4 en cinco clases. Las clases D y E se reservan para otros usos (multidifusión y uso experimental).</p>
      ${classTable}
      <p>Cada dirección IPv4 va emparejada con una <b>máscara de subred</b>, que marca los bits de red (los 1 de la máscara) y los bits de host (sus 0). Con 255.255.0.0 los dos primeros octetos son bits de red y los dos últimos son bits de host; con 255.255.255.0 solo el cuarto octeto es para direcciones de host.</p>
      <p>Un ID de host de <i>h</i> bits da 2<sup><i>h</i></sup> − 2 direcciones de host: todo en 0 nombra a la red misma y todo en 1 es su dirección de difusión (broadcast). Clase C: 2<sup>${cC.hostBits}</sup> − 2 = ${cC.hosts}. Clase B: 2<sup>${cB.hostBits}</sup> − 2 = ${M.comma(cB.hosts)}. Clase A: 2<sup>${cA.hostBits}</sup> − 2 = ${M.comma(cA.hosts)}. Por su primer octeto, una dirección de clase A empieza en ${cA.first.join('–')}, la de clase B en ${cB.first.join('–')}, la de clase C en ${cC.first.join('–')}.</p>`,
    cam: { target: [ST.mask, 0.8, 0.2], az: -4, el: 24, dist: 34 }, lit: 'maskblocks', look: {}, scene: 'mask',
    fig: "Una dirección sobre su máscara",
  },
  {
    kicker: '2.2', title: "Públicas, privadas, APIPA y de loopback", sub: "tipos de dirección IPv4",
    body: `
      <p class="lede">Una dirección <b>pública</b> es única y la asigna el ISP. Identifica a un dispositivo al que se puede llegar directamente desde internet y se usa para comunicarse en internet y con otras redes.</p>
      <p>Las direcciones <b>privadas</b> se usan solo dentro de una LAN (red de área local): los enrutadores de internet descartan cualquier dato dirigido a una dirección IP privada. Eso añade una capa de seguridad, ya que a los dispositivos con direcciones privadas no se puede acceder directamente desde fuera.</p>
      ${kindTable}
      <p>La dirección <b>APIPA</b> se asigna a los hosts automáticamente cuando el servidor <b>DHCP</b> (Dynamic Host Configuration Protocol), que automatiza la asignación y configuración de IP, no está disponible o está mal configurado. Las direcciones de <b>loopback</b> permiten que un dispositivo se envíe datos a sí mismo para hacer pruebas; ${M.LOOPBACK} es la máquina local.</p>
      <p>En la figura (direcciones hipotéticas) la solicitud de la laptop sale por la dirección pública del enrutador ${M.KINDS.pub}; los datos de internet dirigidos a ${M.KINDS.stray}, una dirección privada, se descartan; y la laptop hace ping a ${M.LOOPBACK}, que nunca sale de ella.</p>`,
    cam: { target: [ST.kinds + 0.2, 0.6, 0.2], az: -4, el: 34, dist: 38 }, lit: 'edge', look: {}, scene: 'kinds',
    fig: "Privada por dentro, pública por fuera",
  },
  {
    kicker: '2.2', title: "ARP", sub: "de una dirección IP a una dirección MAC",
    body: `
      <p class="lede">El <b>Address Resolution Protocol</b> (ARP, protocolo de resolución de direcciones) asocia la dirección IP de un dispositivo con su dirección MAC, para que los datos lleguen al dispositivo correcto.</p>
      <p>Para enviar a otro dispositivo de la misma red local, un dispositivo debe conocer su dirección MAC. Envía una <b>solicitud ARP</b>, con la dirección IP de destino que conoce, a todos los dispositivos de la red.</p>
      <p>Solo responde el dispositivo que tiene esa dirección IP, con una <b>respuesta ARP</b> que contiene su dirección MAC.</p>
      <p>En la figura (direcciones hipotéticas) la laptop, ${M.ARP.from[1]}, pregunta a todos “¿quién tiene ${M.ARP.target[1]}?”. La impresora responde “${M.ARP.target[1]} está en ${M.ARP.target[2]}”, solo a la laptop. La PC y el NAS ignoran la solicitud.</p>`,
    cam: { target: [ST.arp, 0.6, 0.4], az: -4, el: 34, dist: 36 }, lit: 'arpreq', look: {}, scene: 'arp',
    fig: "Una solicitud y una respuesta ARP",
  },
  {
    kicker: '2.2', title: "Documentar una red SOHO", sub: "dispositivos, direcciones y conexiones",
    body: `
      <p class="lede">Un <b>diagrama de red</b> planea una red antes de construirla y la documenta después de configurarla. Muestra los enrutadores, switches, puntos de acceso, servidores y dispositivos finales, con <b>líneas continuas para las conexiones por cable</b> y <b>líneas discontinuas para las inalámbricas</b>, y la dirección MAC y la dirección IP de cada dispositivo, para ayudar con el diagnóstico y la ampliación.</p>
      <p>Una red SOHO atiende a unos pocos usuarios en una sola LAN. Suele incluir enrutadores, switches, puntos de acceso, dispositivos finales, firewalls y cableado:</p>
      ${tbl(['device', 'role'], [['router', "dirige los datos entre la red local y otras redes; a menudo se combina con un módem, para el acceso a internet mediante un ISP"], ['switch', "conecta los dispositivos por cable y administra el tráfico dentro de la LAN"], ["punto de acceso inalámbrico (WAP)", "da conectividad inalámbrica, conectándose a un enrutador o a un switch"], ["puerta de enlace inalámbrica", `un solo dispositivo que combina ${gwParts.slice(0, 3).join(', ')} y ${gwParts[3].replace('wireless access point', 'WAP')}`], ['endpoints', "laptops, PC, impresoras, NAS, servidores, impresoras 3D, teléfonos VoIP, dispositivos IoT, teléfonos móviles"]])}
      <p>El cable de <b>par trenzado</b> (Ethernet) es el más común para las conexiones internas por cable. Los cables <b>coaxiales</b> y de <b>fibra óptica</b> suelen usarlos los ISP para conectarse al enrutador SOHO desde fuera.</p>
      <p>El diagrama de la figura: ${wired} enlaces por cable, ${wless} inalámbricos y una línea coaxial desde el ISP. Haz clic en la puerta de enlace para dividirla en sus ${gwParts.length} partes.</p>`,
    cam: { target: [ST.soho, 0.2, -0.8], az: -4, el: 52, dist: 46 }, lit: 'gateway', look: { doc: 1 }, scene: 'soho',
    fig: "El diagrama de red",
  },
  {
    kicker: '2.3', title: "Elegir dispositivos finales", sub: "mejorar mi red",
    body: `
      <p class="lede">Qué dispositivo final añadir depende de lo que necesite hacer su usuario.</p>
      ${tbl(['endpoint', 'examples', "ideal para"], [['computers', "computadoras de escritorio, laptops, servidores", "tareas que requieren mucha interactividad, multitarea o capacidad de procesamiento: creación de contenido, desarrollo de software, análisis de datos"], ["dispositivos IoT", "termostatos, electrodomésticos, smart TV, sistemas de seguridad, pulseras de actividad, monitores médicos", "automatizar tareas, monitorear entornos, transmitir contenido multimedia, control remoto"], ["dispositivos móviles", "smartphones, tabletas, consolas de videojuegos portátiles", "comunicación flexible y en movimiento, captura rápida de datos, acceso móvil a aplicaciones"], ['specialized', "impresoras y escáneres, teléfonos VoIP, terminales punto de venta (POS)", "documentos; llamadas de voz por internet; transacciones e inventario"]])}
      <p>Los dispositivos del <b>Internet de las cosas</b> (IoT) son objetos cotidianos capaces de conectarse a otros dispositivos y a internet. Los dispositivos móviles son dispositivos finales pequeños y ligeros que se conectan de forma inalámbrica.</p>
      <p>Quien edita video necesita una computadora; una tienda necesita una terminal punto de venta; una casa que quiere tener la calefacción encendida antes de que llegue alguien necesita un termostato inteligente.</p>`,
    cam: { target: [ST.endpoints, 0.6, 0.2], az: -4, el: 32, dist: 34 }, lit: 'ep0', look: {}, scene: 'endpoints',
    fig: "Cuatro tipos de dispositivo final",
  },
  {
    kicker: '2.3', title: "Medios de transmisión", sub: "por cable o inalámbrico",
    body: `
      <p class="lede">Elegir un medio para una LAN significa sopesar la ubicación de los dispositivos, las necesidades de rendimiento, la susceptibilidad a la interferencia, la facilidad de instalación y el costo. La mejor opción equilibra el rendimiento, la confiabilidad y el presupuesto de los usuarios.</p>
      ${mediaTable}
      <p>El <b>par trenzado</b> viene <b>sin blindaje</b> (UTP) o <b>blindado</b> (STP), que protege mejor contra la interferencia. Es adecuado para dispositivos que necesitan una conexión más rápida y estable que la inalámbrica: computadoras de escritorio, impresoras, NAS. Usa STP donde la EMI (interferencia electromagnética) es alta, cerca de equipos de climatización (HVAC), iluminación fluorescente u otros aparatos electrónicos que emiten señales de radio.</p>
      <p>Lo <b>inalámbrico</b> es adecuado para dispositivos que necesitan movilidad: teléfonos, tabletas, laptops, IoT. El <b>coaxial</b> conviene a redes que ya usan conectores coaxiales, a menudo en edificios antiguos con internet por cable. La <b>fibra óptica</b> es para un ancho de banda ultraalto, resistencia total a la EMI o máxima estabilidad; rara vez se usa dentro de las LAN SOHO.</p>
      <p>En la figura cada medio lleva un pulso junto a una luz fluorescente: el ruido es más fuerte en lo inalámbrico y en el UTP, más débil en el STP y en el coaxial, y nulo en la fibra.</p>`,
    cam: { target: [ST.media + 0.4, 0.6, 0.4], az: -4, el: 34, dist: 36 }, lit: 'fiber', look: {}, scene: 'media',
    fig: "Cinco medios junto a una fuente de EMI",
  },
  {
    kicker: '2.3', title: "Direccionamiento dinámico o estático", sub: "DHCP, o una dirección que nunca cambia",
    body: `
      <p class="lede">Una dirección IP <b>dinámica</b> se asigna automáticamente y puede cambiar cuando el dispositivo se vuelve a conectar o pasado cierto periodo. Una dirección IP <b>estática</b> se mantiene igual.</p>
      <p>El direccionamiento dinámico es adecuado para redes que necesitan flexibilidad y un uso eficiente del espacio de direcciones. El <b>DHCP</b> automatiza la asignación y la configuración, y da direcciones solo a los dispositivos que están conectados en ese momento.</p>
      <p>En la figura (hipotética) el enrutador reparte direcciones desde ${M.POOL.net}.${M.POOL.first} hasta ${M.POOL.net}.${M.POOL.last}, ${M.POOL.size} en total. Una laptop, teléfonos y una tableta de invitados van y vienen; cada uno toma la dirección libre más baja, y la dirección que deja libre uno la reutiliza el siguiente.</p>
      <p>El direccionamiento estático es para dispositivos que necesitan una dirección constante: servidores, impresoras, servicios remotos, sistemas de seguridad. Aquí los ${M.STATIC.map(s => (s[0] === 'NAS' ? s[0] : s[0].toLowerCase())).join(', ').replace(/, ([^,]*)$/, ' and $1')} conservan ${M.STATIC.map(s => s[1].split('.').pop()).join(', ').replace(/, ([^,]*)$/, ' and $1')}, fuera del grupo. El dinámico es adecuado para dispositivos móviles o temporales: tabletas, laptops, invitados.</p>
      <p>El direccionamiento dinámico es más fácil cuando hay poco apoyo administrativo, por eso es común en casas y oficinas pequeñas. El direccionamiento estático da un control preciso, pero requiere configuración manual y un registro cuidadoso para evitar conflictos de direcciones IP.</p>`,
    cam: { target: [ST.dhcp + 0.4, 0.6, 0.2], az: -4, el: 34, dist: 36 }, lit: 'dyn', look: {}, scene: 'dhcp',
    fig: "Un grupo DHCP y tres direcciones estáticas",
  },
  {
    kicker: '2.4', title: "Revisar la sugerencia de una IA", sub: "funciones avanzadas en mi red",
    body: `
      <p class="lede">Las herramientas de IA pueden sugerir el diseño, la configuración o la solución de una red SOHO. Un buen prompt da detalles: el número de usuarios, los tipos de dispositivos, cómo se usa internet y el presupuesto. Los prompts vagos pueden llevar a consejos poco prácticos o demasiado complejos.</p>
      <p>Las sugerencias de una IA pueden incluir dispositivos poco realistas, configuraciones demasiado complicadas y esquemas de direccionamiento IP incorrectos. Algunas son técnicamente correctas pero no sirven para la red en cuestión.</p>
      <p>Juzga una sugerencia por si cumple las necesidades de <b>rendimiento</b>, <b>facilidad de configuración</b>, <b>cobertura inalámbrica</b> y <b>rentabilidad</b>. Debe conservar la sencillez que se espera en una oficina pequeña o en una casa, y ser realista, segura y fácil de usar.</p>
      <p>En la figura (hipotética) el prompt es ${M.AI.prompt.users} usuarios, ${M.AI.prompt.devices}, un presupuesto de $${M.AI.prompt.budget}. La IA sugiere un switch administrable de 48 puertos, tres puntos de acceso de techo, un equipo firewall y un servidor de rack: $${M.comma(M.AI.costS)}, en ${M.AI.badNet}, que no es un rango privado. Una puerta de enlace inalámbrica y un switch pequeño, $${M.AI.costF}, cubren todas las necesidades.</p>`,
    cam: { target: [ST.ai, 1.0, 0.2], az: -4, el: 26, dist: 42 }, lit: 'aisug', look: {}, scene: 'ai',
    fig: "El diseño de una IA frente a las necesidades",
  },
  {
    kicker: '2.4', title: "Un servidor multimedia", sub: "archivos locales, juegos y transmisión",
    body: `
      <p class="lede">Un <b>servidor multimedia</b> es un dispositivo de la red que transmite contenido a otros dispositivos, guarda archivos compartidos y aloja juegos multijugador. Uno local da más control, acceso más rápido y más privacidad que un servicio en la nube o por suscripción, y a menudo cuesta menos.</p>
      <p>Para configurar uno:</p>
      <ol>
        <li><b>Elige un dispositivo anfitrión</b>: una computadora, una consola de videojuegos o un NAS, con suficiente capacidad de procesamiento, almacenamiento y memoria para atender las solicitudes de los otros dispositivos. Conéctalo a la red; se recomienda por cable, por velocidad y confiabilidad.</li>
        <li><b>Instala o activa el software para compartir archivos</b>: para transmitir contenido multimedia, alojar juegos o compartir archivos.</li>
        <li><b>Guarda los archivos en el anfitrión</b>, en carpetas organizadas donde el software del servidor los comparta.</li>
        <li><b>Asígnale una dirección IP estática o un nombre de host</b>, para que los otros dispositivos siempre lo encuentren.</li>
        <li><b>Verifica</b>: conéctate desde otro dispositivo y abre los archivos, el contenido multimedia o los juegos compartidos.</li>
      </ol>
      <p>En la figura (hipotética) un NAS conectado por cable en ${M.SERVER.ip} comparte ${M.SERVER.folders.length} carpetas; la tele transmite una película, la laptop abre un documento y la consola se une a una partida.</p>`,
    cam: { target: [ST.server + 0.2, 0.8, 0.2], az: -4, el: 32, dist: 34 }, lit: 'nasbox', look: {}, scene: 'server',
    fig: "Un NAS como servidor multimedia",
  },
  {
    kicker: '2.5', title: "Vulnerabilidades de seguridad", sub: "identificar las necesidades de seguridad",
    body: `
      <p class="lede">Una red SOHO sin controles de seguridad adecuados corre el riesgo de sufrir <b>acceso no autorizado</b>, <b>exposición o pérdida de datos sensibles</b> e <b>interrupción de servicios</b> como internet, compartir archivos o imprimir. Las contraseñas débiles, las configuraciones predeterminadas y los dispositivos sin vigilancia aumentan el riesgo.</p>
      <p>Los enrutadores y puntos de acceso que se dejan con nombres de usuario, contraseñas o configuraciones <b>predeterminados</b>, muy conocidos o fáciles de adivinar, dejan entrar a un adversario para cambiar la configuración de la red o desactivar sus controles de seguridad.</p>
      <p>Los dispositivos que no se actualizan ni se protegen, con <b>firmware desactualizado</b>, o los <b>dispositivos no confiables</b> con vulnerabilidades conocidas, pueden causar pérdida de datos, compromiso del dispositivo o infección por malware.</p>
      <p>Una vez dentro, un adversario puede <b>moverse lateralmente</b> hacia otros sistemas y dispositivos, a menudo a través de dispositivos IoT inseguros o dispositivos de invitados desconocidos con credenciales débiles o acceso sin vigilancia. En la figura un adversario entra en una cámara inteligente que sigue con su ${M.LATERAL.weak}, y desde ahí pasa a la laptop y luego al NAS: una sola red, nada que se lo impida.</p>`,
    cam: { target: [ST.lateral - 0.6, 0.4, 0.2], az: -4, el: 38, dist: 40 }, lit: 'attack', look: { ctl: 0 }, scene: 'lateral',
    fig: "Movimiento lateral desde una cámara",
  },
  {
    kicker: '2.5', title: "Controles de seguridad", sub: "mitigar las vulnerabilidades",
    body: `
      <p class="lede">Para elegir un control, primero identifica la vulnerabilidad y cómo podría afectar a los datos, los dispositivos o los servicios. Las vulnerabilidades de una red SOHO suelen venir de errores de configuración, software desactualizado o dispositivos inseguros.</p>
      ${tbl(['vulnerability', 'controls'], [["configuraciones predeterminadas en enrutadores y puntos de acceso", "cambiar las credenciales de acceso predeterminadas; activar el cifrado inalámbrico WPA2 o WPA3; desactivar WPS"], ['firmware', "instalar actualizaciones de firmware con regularidad, por los parches de seguridad; activar las actualizaciones automáticas si están disponibles"], ["dispositivos IoT", "cambiar sus credenciales predeterminadas; aplicar parches al firmware y al software con regularidad; aislarlos en un segmento de red separado de los dispositivos y datos críticos, para limitar el movimiento lateral"], ["dispositivos desconocidos", "una red de invitados separada de la principal: los visitantes llegan a internet, y los dispositivos y datos internos quedan aislados"]])}
      <p>En la figura el mismo ataque se topa con los controles: los dispositivos IoT están en su propio segmento y los invitados en su propia red. Incluso desde la cámara, el adversario no pasa del borde del segmento; con la contraseña predeterminada de la cámara cambiada, no habría entrado.</p>`,
    cam: { target: [ST.lateral - 0.6, 0.4, 0.2], az: -4, el: 38, dist: 40 }, lit: 'segwall', look: { ctl: 1 }, scene: 'lateral',
    fig: "La misma red, segmentada",
  },
  {
    kicker: '2.6', title: "Firewalls y segmentación", sub: "aplicar la defensa",
    body: `
      <p class="lede">Los <b>firewalls</b> y la <b>segmentación de red</b> son controles técnicos que limitan el acceso no autorizado al restringir cómo fluye el tráfico por una red.</p>
      <p>Juntos crean <b>zonas</b> de seguridad, como el tráfico de invitados separado de los sistemas internos, lo que ayuda a evitar que el malware o los adversarios se muevan lateralmente.</p>
      <p>Un firewall limita el tráfico que se permite entrar o salir de una red aplicando <b>reglas</b> que evalúan direcciones IP, puertos y protocolos. Menos tráfico permitido significa menos riesgo de exposición de datos. Un firewall compara un paquete con sus reglas de arriba abajo, y la primera regla que coincide decide; una última regla niega todo lo demás. Las reglas de la figura (hipotéticas):</p>
      ${ruleTable}
      <p>La <b>segmentación</b> divide una red en segmentos más pequeños: aísla los dispositivos y datos sensibles o de alto riesgo, reduce el tráfico innecesario y crea zonas de seguridad distintas.</p>`,
    cam: { target: [ST.firewall + 0.6, 0.8, 0.2], az: -4, el: 30, dist: 36 }, lit: 'fwrules', look: {}, scene: 'firewall',
    fig: "Un firewall aplicando sus reglas",
  },
  {
    kicker: '2.6', title: "Agrupar dispositivos", sub: "segmentos para rendimiento y seguridad",
    body: `
      <p class="lede">La segmentación agrupa los dispositivos en zonas según su función en común, su nivel de riesgo de seguridad o sus necesidades de rendimiento. Sopesa la función de cada dispositivo, sus riesgos de seguridad y sus requisitos de rendimiento.</p>
      ${tbl(["agrupar por", 'to', "por ejemplo"], [['role', "simplifican el diagnóstico y la ampliación", "sistemas de cámaras de seguridad; dispositivos multimedia (consolas de videojuegos, servidores de transmisión); dispositivos familiares (laptops, tabletas, teléfonos)"], ["nivel de riesgo", "aislar los dispositivos vulnerables o no confiables, para que las amenazas no se propaguen", "computadoras y servidores de oficina que necesitan alta seguridad; dispositivos IoT (termostatos, bocinas, smart TV), que a menudo son vulnerables; dispositivos de invitados en un segmento inalámbrico aparte"], ["necesidades de rendimiento", "dar prioridad al tráfico de alto ancho de banda o baja latencia", "consolas y computadoras para juego en línea; servidores multimedia para transmisión; dispositivos para edición o renderizado de video remotos"], ["tipo de usuario", "reducir el tráfico innecesario y simplificar el control de acceso", "departamentos de oficina como ventas y contabilidad; docentes, estudiantes y técnicos"]])}
      <p>La figura agrupa los mismos ${M.ZDEV.length} dispositivos (hipotéticos) ${M.GROUPINGS.map(g => `by ${g.by}`).join(', then ')}. Un dispositivo puede pertenecer a zonas distintas según el plan: la smart TV es un dispositivo multimedia por su función, un dispositivo IoT a menudo vulnerable por su riesgo y un dispositivo de transmisión por su rendimiento.</p>`,
    cam: { target: [ST.zones, 0.4, 0.4], az: -4, el: 40, dist: 44 }, lit: 'zpads', look: {}, scene: 'zones',
    fig: "Los mismos dispositivos, agrupados de tres maneras",
  },
];

const at = (s, k) => M.T(s, k);
const ledWord = { steady: "fija (verde)", flash: "intermitente (verde)", red: 'red', off: 'unlit' };
export const PLATES = {
  net: { text: "Una red SOHO: una LAN para unos pocos usuarios, detrás de una sola conexión al ISP.", facts: () => [['endpoints', M.ENDPOINTS0.length], ["enlaces por cable", wired], ["enlaces inalámbricos", wless]] },
  gateway: { text: `Una puerta de enlace inalámbrica: un solo dispositivo que combina ${gwParts.join(', ').replace(/, ([^,]*)$/, ' and $1')}.`, facts: () => [["dirección IP", S('gw').ip], ["dirección MAC", S('gw').mac]] },
  flows: { text: "Tráfico que comparte la red al mismo tiempo: un teléfono en internet, un trabajo de impresión, un archivo guardado en el NAS.", facts: () => M.FLOWS.map(f => [S(f[0]).name, `to ${S(f[f.length - 1]).name}`]) },
  sw4: { text: "Un switch: conecta los dispositivos por cable y administra el tráfico dentro de la LAN. Cada puerto tiene una luz indicadora.", facts: () => [['ports', M.LIGHTS.ports]] },
  leds: { text: "Luces indicadoras: verde fija o intermitente es normal; roja o naranja puede ser un problema de hardware o una falla de conexión; apagada puede ser un puerto o cable defectuoso, o un cable desconectado.", facts: s => { const t = at(s, 'lights'); return Array.from({ length: M.LIGHTS.ports }, (_, p) => [`port ${p + 1}`, ledWord[M.ledAt(p, t)]]); } },
  cables: { text: "Cables Ethernet a cuatro computadoras. Las soluciones comunes: volver a conectar bien un cable flojo, reemplazar uno dañado, probar otro puerto.", facts: () => M.LIGHTS.events.map(e => [`port ${e.port + 1}`, e.fixWith]) },
  pinger: { text: "La laptop, el punto de acceso y la puerta de enlace entre ella e internet.", facts: s => [['connection', M.PING.runs[M.pingAt(at(s, 'ping')).r].how]] },
  echo: { text: `Cada solicitud de eco va a ${M.PING.host} y su respuesta regresa; se mide el viaje de ida y vuelta. Una solicitud sin respuesta a tiempo se pierde.`, facts: s => { const p = M.pingAt(at(s, 'ping')), st = M.PING_STATS[p.r]; return [['average', `${st.avg} ms`], ['loss', `${st.loss}%`], ['verdict', st.avg > M.PING.slow || st.loss > M.PING.lossOk ? "congestión o problema de hardware" : 'healthy']]; } },
  pingcli: { text: "El símbolo del sistema: la respuesta a cada solicitud y luego las estadísticas.", facts: s => { const st = M.PING_STATS[M.pingAt(at(s, 'ping')).r]; return [['sent', st.sent], ['received', st.received], ['lost', `${st.lost} (${st.loss}%)`]]; } },
  ipclaptop: { text: "Una laptop sin una dirección adecuada: no pudo llegar a un servidor DHCP.", facts: s => [['address', M.ipcAt(at(s, 'ipcfg')).k >= 3 ? M.IPC.ip : M.IPC.apipa]] },
  dhcpsrv: { text: "El servidor DHCP del enrutador, que automatiza la asignación y la configuración de IP.", facts: () => [['gives', `${M.IPC.ip} / ${M.IPC.mask}`], ['gateway', M.IPC.gw]] },
  ipccli: { text: "ipconfig muestra la configuración IP. Una dirección en 169.254.x.x es APIPA: no se asignó ninguna dirección. /release y /renew vuelven a pedírsela al DHCP.", facts: s => { const k = M.ipcAt(at(s, 'ipcfg')).k; return [['command', ['ipconfig', "ipconfig /release", "ipconfig /renew", 'ipconfig', `ping ${M.PING.host}`][k]], ['address', k >= 3 ? M.IPC.ip : k >= 1 ? 'none' : M.IPC.apipa]]; } },
  lease: { text: "La respuesta del servidor DHCP: una dirección, una máscara de subred y una puerta de enlace predeterminada.", facts: () => [["Dirección IPv4", M.IPC.ip], ["máscara de subred", M.IPC.mask], ["puerta de enlace predeterminada", M.IPC.gw]] },
  nic: { text: "Una tarjeta de interfaz de red: lo que un dispositivo necesita para conectarse a una red. Su dirección MAC viene grabada en ella.", facts: () => [["dirección MAC", M.MAC], ['bits', M.MAC_BITS]] },
  oui: { text: "La primera mitad: el Organizationally Unique Identifier, que identifica al fabricante.", facts: () => [['OUI', M.MAC_BYTES.slice(0, 3).join(':')], ['bits', M.MAC_BITS / 2]] },
  devid: { text: "La segunda mitad: identifica al dispositivo concreto.", facts: s => { const k = M.macAt(at(s, 'mac')).k, b = M.MAC_BYTES[k]; return [["parte del dispositivo", M.MAC_BYTES.slice(3).join(':')], [`byte ${b}`, `${parseInt(b, 16)} = ${M.toBits(parseInt(b, 16))}`]]; } },
  camsw: { text: "Un switch: aprende qué dirección MAC está en qué puerto y reenvía los datos solo allí.", facts: () => [["puertos en uso", M.CAM.length]] },
  camhosts: { text: "Tres dispositivos, cada uno en su propio puerto, cada uno con su propia dirección MAC.", facts: () => M.CAM.map(([d, m]) => [d, m]) },
  frame: { text: "Datos de un dispositivo a otro. El switch lee la dirección MAC de destino.", facts: s => { const c = M.camAt(at(s, 'cam')); return [['from', c.from], ['to', c.to], ["por el puerto", M.CAM.find(r => r[0] === c.to)[2]]]; } },
  camtable: { text: "La tabla CAM (memoria direccionable por contenido): de dirección MAC a puerto.", facts: s => { const c = M.camAt(at(s, 'cam')), r = M.CAM.find(x => x[0] === c.to); return [["consultada", r[1]], ['port', r[2]]]; } },
  bits: { text: "Una dirección IPv4: 32 bits, en cuatro octetos de 8.", facts: s => { const k = M.ipv4At(at(s, 'ipv4')).k, b = M.IPV4_BITS.split('.')[k]; return [[`octet ${k + 1}`, b], ['decimal', M.fromBits(b)]]; } },
  octetbox: { text: "Cada octeto escrito como un número decimal de 0 a 255, los cuatro separados por puntos.", facts: () => [["decimal con puntos", M.IPV4]] },
  ipblocks: { text: "La dirección, octeto por octeto.", facts: s => { const [ip, mk] = M.MASKED[M.maskAt(at(s, 'mask')).k]; return [['address', ip], ["ID de red", M.networkId(ip, mk)]]; } },
  maskblocks: { text: "La máscara de subred: sus octetos 255 son bits de red y sus octetos 0 son bits de host.", facts: s => { const [, mk] = M.MASKED[M.maskAt(at(s, 'mask')).k], c = M.CLASSES.find(x => x.mask === mk); return [['mask', mk], ['class', c.cls], ["direcciones de host", M.comma(c.hosts)]]; } },
  lanpad: { text: "La LAN: sus dispositivos tienen direcciones privadas, a las que no se puede llegar directamente desde fuera.", facts: () => [['laptop', M.KINDS.lan]] },
  edge: { text: "El enrutador: su dirección pública, asignada por el ISP, es la que ve internet.", facts: () => [["dirección pública", M.KINDS.pub]] },
  inet: { text: "Internet, cuyos enrutadores descartan cualquier dato dirigido a una dirección IP privada.", facts: () => [["servidor web", M.KINDS.web]] },
  kpk: { text: "Tres viajes: hacia la web, desde internet hacia una dirección privada, y hacia la dirección de loopback.", facts: s => { const k = M.kindsAt(at(s, 'kinds')).k; return [['now', ["sale por la dirección pública", "descartado: destino privado", `${M.LOOPBACK}: la propia laptop`][k]]]; } },
  arplan: { text: "Una red local: un switch y cuatro dispositivos.", facts: () => [['devices', M.ARP.hosts.length + 1]] },
  arpreq: { text: "La solicitud ARP, enviada a todos los dispositivos: “¿quién tiene esta dirección IP?”", facts: () => [["pregunta por", M.ARP.target[1]], ['from', M.ARP.from[1]]] },
  arprep: { text: "La respuesta ARP, del único dispositivo que tiene esa dirección IP: su dirección MAC.", facts: () => [[M.ARP.target[1], M.ARP.target[2]]] },
  ...Object.fromEntries(M.ENDPOINTS.map((g, i) => [`ep${i}`, { text: `${g.group[0].toUpperCase()}${g.group.slice(1)}: ideal para ${g.ideal}.`, facts: () => g.kinds.map(([, n], j) => [`${j + 1}`, n]) }])),
  ...Object.fromEntries(M.MEDIA.map(m => [m.id, { text: `${m.name}. ${m.emi[0].toUpperCase()}${m.emi.slice(1)}.`, facts: () => [['cost', m.cost], ['installation', m.install], ['speed', m.speed]] }])),
  emi: { text: "Una luz fluorescente: una fuente de interferencia electromagnética (EMI), como los equipos de climatización (HVAC) o los aparatos electrónicos que emiten señales de radio.", facts: () => [["el más afectado", "inalámbrico y UTP"], ['immune', "fibra óptica"]] },
  dhcpsrv2: { text: `El servidor DHCP del enrutador y su grupo: ${M.POOL.net}.${M.POOL.first}–${M.POOL.last}.`, facts: s => [['pool', M.POOL.size], ["cedidas ahora", M.leasesAt(at(s, 'dhcp')).size]] },
  dyn: { text: "Direcciones dinámicas: se dan solo a los dispositivos conectados ahora y se reutilizan cuando se van.", facts: s => [...M.leasesAt(at(s, 'dhcp'))].map(([d, n]) => [d, `${M.POOL.net}.${n}`]) },
  static: { text: "Direcciones estáticas: fijadas a mano, fuera del grupo, para que estos dispositivos siempre se encuentren en el mismo lugar.", facts: () => M.STATIC.map(([d, ip]) => [d, ip]) },
  aiprompt: { text: "Un buen prompt nombra a los usuarios, los dispositivos, cómo se usa internet y el presupuesto.", facts: () => [['users', M.AI.prompt.users], ['devices', M.AI.prompt.devices], ['budget', `$${M.AI.prompt.budget}`]] },
  aisug: { text: `La sugerencia de la IA: técnicamente correcta para una oficina grande, pero demasiado complicada y fuera del presupuesto aquí, y ${M.AI.badNet} no es un rango privado.`, facts: () => [['cost', `$${M.comma(M.AI.costS)}`], ['devices', M.AI.suggested.length]] },
  aifit: { text: "Lo que se ajusta: una puerta de enlace inalámbrica y un switch pequeño. Sencillo, realista y dentro del presupuesto.", facts: () => [['cost', `$${M.AI.costF}`], ['devices', M.AI.fit.length]] },
  nasbox: { text: "El anfitrión: un NAS, conectado por cable a la red, con una dirección estática y sus carpetas compartidas.", facts: s => { const k = M.serverAt(at(s, 'server')).k; return [["dirección IP", M.SERVER.ip], ["nombre de host", M.SERVER.name], ["pasos hechos", `${k} of ${M.SERVER.steps.length}`]]; } },
  clients: { text: "Otros dispositivos de la red, que acceden al contenido multimedia, los archivos y los juegos compartidos.", facts: () => M.SERVER.clients.map(([c, f]) => [c, f]) },
  streams: { text: "Verificación: otros dispositivos llegan al servidor y abren lo que comparte.", facts: () => M.SERVER.clients.map(([c, f]) => [c, f]) },
  latnet: { text: "Una red doméstica: un enrutador, una laptop y un NAS, dispositivos IoT y el teléfono de un invitado.", facts: () => [["dispositivos IoT", M.LATERAL.iot.join(', ')], ["dispositivos principales", M.LATERAL.main.join(', ')], ['guest', M.LATERAL.guest.join(', ')]] },
  attack: { text: "El camino del adversario: entra por un dispositivo IoT débil y luego, lateralmente, al resto.", facts: s => { const d = M.latAt(at(s, 'lateral')).d; return [['reached', M.LATERAL.hops[Math.min(M.LATERAL.hops.length - 1, Math.floor(d + 1e-6))]], ["vía de entrada", M.LATERAL.weak]]; } },
  segwall: { text: "Los controles: dispositivos IoT aislados en su propio segmento, una red de invitados aparte y credenciales predeterminadas cambiadas.", facts: () => [["segmento IoT", "separado de los dispositivos críticos"], ['guests', "su propia red"], ['Wi-Fi', "WPA3, WPS desactivado"]] },
  fwall: { text: "El firewall, entre la LAN e internet.", facts: () => [['rules', M.RULES.length]] },
  fwrules: { text: "Las reglas, revisadas de arriba abajo; la primera que coincide decide.", facts: s => { const f = M.fwAt(at(s, 'firewall')); return [['packet', `${f.p[0]} ${f.p[1]} ${f.p[2]}`], ['matched', `rule ${f.rule + 1}`], ['action', M.RULES[f.rule][0]]]; } },
  fwpk: { text: "Paquetes que llegan al firewall, cada uno con una dirección, un protocolo y un puerto.", facts: () => M.FW_PACKETS.map((p, i) => [`${i + 1}`, `${p.join(' ')}: ${M.RULES[M.ruleFor(p)][0]}`]) },
  zpads: { text: "Zonas: grupos de dispositivos en sus propios segmentos.", facts: s => { const g = M.GROUPINGS[M.zonesAt(at(s, 'zones')).k]; return [["agrupado por", g.by], ...g.zones.map(([z, ds]) => [z, ds.length])]; } },
  zdevs: { text: `Los mismos ${M.ZDEV.length} dispositivos en cada plan.`, facts: () => [['devices', M.ZDEV.length]] },
};
