// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every fact from the AP Networking framework, Unit 2.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const P0 = M.PING_STATS[0], P1 = M.PING_STATS[1], [cA, cB, cC] = M.CLASSES;
const S = M.sohoById, wired = M.SOHO_LINKS.filter(l => l[2] === 'wired').length, wless = M.SOHO_LINKS.filter(l => l[2] === 'wireless').length;
const hexTable = tbl(['step', 'divide', 'quotient', 'remainder', "dígito hexadecimal"], M.HEX_STEPS.map(([n, q, r], i) => [i + 1, `${n} ÷ 16`, q, r, M.hex(r)]));
const camTable = tbl(['device', "endereço MAC", 'port'], M.CAM.map(([d, m, p]) => [d, m, p]));
const classTable = tbl(['class', "ID de rede", "máscara padrão", "endereços de host"], M.CLASSES.map(c => [c.cls, c.net > 1 ? `${c.net} octets` : "1 octeto", c.mask, `${M.comma(c.hosts)} (cerca de ${c.cls === 'A' ? "17 milhões" : c.cls === 'B' ? '65,000' : '254'})`]));
const kindTable = tbl(['kind', 'range', "usada para"], [
  ...M.PRIVATE.map(([c, a, b]) => [`privado, classe ${c}`, `${a}–${b}`, "apenas dentro de uma LAN"]),
  ['APIPA', `${M.APIPA[0]}–${M.APIPA[1]}`, "nenhum servidor DHCP respondeu"],
  ['loopback', M.LOOPBACK, "o próprio dispositivo, para testes"],
  ['public', "todo o resto em uso", "acessível pela internet"]]);
const mediaTable = tbl(['medium', 'cost', 'installation', 'speed', 'interference'], M.MEDIA.filter(m => m.id !== 'stp').map(m => [m.id === 'utp' ? "Par trançado (UTP ou STP)" : m.name, m.cost, m.install, m.speed, m.id === 'utp' ? "STP para muita EMI; UTP para a maioria das instalações" : m.emi]));
const ruleTable = tbl(['#', 'action', 'direction', 'protocol', 'port', 'for'], M.RULES.map((r, i) => [i + 1, ...r]));
const ipv4Table = tbl(['octet', 'bits', 'decimal'], M.IPV4_BITS.split('.').map((b, i) => [i + 1, b, M.fromBits(b)]));
const gwParts = M.GATEWAY_PARTS;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Gerenciando minhas conexões compartilhadas", sub: "uma rede doméstica ou de pequeno escritório",
    body: `
      <p class="lede">Uma conexão de internet dividida por todos os dispositivos de uma casa ou de um pequeno escritório: isso é uma rede <b>SOHO</b> (small office/home office, pequeno escritório ou escritório doméstico).</p>
      <p>Na figura (hipotética), um gateway sem fio traz a internet do ISP e a compartilha. Um switch liga os dispositivos com fio; ${wless} dispositivos se conectam sem fios. Enquanto o celular carrega um site, o desktop imprime e o notebook salva um arquivo no armazenamento da rede, tudo ao mesmo tempo, em uma só rede.</p>
      <p>Com muitos dispositivos compartilhando, mais coisas podem dar errado, e é preciso planejar mais: de quem é cada endereço, qual cabo ou conexão usar, o que proteger.</p>
      <p>Esta é a Unidade 2 de AP Networking, a segunda de quatro. A Unidade 1 cuidou das conexões de um dispositivo; esta cuida de uma rede compartilhada: solucionar problemas (2.1), documentá-la com os seus endereços (2.2), atualizá-la (2.3), acrescentar recursos, como um servidor de mídia, e conferir o conselho de uma IA (2.4) e protegê-la (2.5, 2.6). A Unidade 3 segue para redes com muito mais conexões.</p>`,
    cam: { target: [ST.soho - 0.4, 0.2, -0.8], az: -6, el: 40, dist: 40 }, lit: 'flows', look: { doc: 0 }, scene: 'soho',
    fig: "Uma rede SOHO",
  },
  {
    kicker: '2.1', title: "Correções comuns e luzes indicadoras", sub: "solucionando problemas da minha rede SOHO",
    body: `
      <p class="lede">Conectividade de rede lenta ou inexistente é um problema comum em uma rede SOHO. Qualquer um dos seus dispositivos e das suas conexões físicas pode ser a origem.</p>
      <p>Muitos problemas se resolvem com <b>soluções comuns</b>: reiniciar o roteador ou o ponto de acesso sem fio; <b>reencaixar</b> (tirar e recolocar) um cabo frouxo ou solto; trocar cabos ou conectores danificados. Se isso não restaurar a conexão, continue a solução de problemas coletando informações de diagnóstico.</p>
      <p>Uma falha de hardware ou uma desconexão aparece nas <b>luzes indicadoras</b> do roteador, do switch ou do ponto de acesso. Consulte o manual ou a etiqueta do dispositivo para interpretá-las; normalmente:</p>
      ${tbl(['light', "pode indicar"], [["verde fixa ou piscando", "operação normal"], ["vermelha ou laranja", "um problema de hardware ou falha na conexão"], ['unlit', "uma porta ou cabo com defeito, ou um cabo desconectado"]])}
      <p>Para luzes vermelhas, laranja ou apagadas, tente <b>outro cabo Ethernet</b> ou ligue o cabo em <b>outra porta</b>. Na figura (o azul representa uma luz verde), a porta ${M.LIGHTS.events[0].port + 1} fica vermelha e é consertada com ${M.LIGHTS.events[0].fixWith}; a porta ${M.LIGHTS.events[1].port + 1} apaga e é consertada por ${M.LIGHTS.events[1].fixWith}.</p>`,
    cam: { target: [ST.lights + 0.4, 0.6, 0.6], az: -6, el: 30, dist: 36 }, lit: 'leds', look: {}, scene: 'lights',
    fig: "Lendo as luzes de um switch",
  },
  {
    kicker: '2.1', title: "Testando com ping", sub: "tempos de resposta e pacotes perdidos",
    body: `
      <p class="lede">O congestionamento da rede ou uma falha de hardware pode deixar aplicativos, sites e serviços lentos ou inacessíveis. A ferramenta de linha de comando <b>ping</b> verifica a conectividade e os tempos de resposta.</p>
      <p><code>ping ${M.PING.host}</code> testa a conectividade externa: envia requisições a um dos servidores públicos do Google e cronometra cada resposta.</p>
      <p><b>Tempos de resposta acima de ${M.PING.slow} ms</b> ou <b>pacotes perdidos</b> podem indicar congestionamento ou problemas de hardware. <b>Nenhuma resposta, ou 100% de perda de pacotes</b>, pode indicar uma desconexão ou falha local.</p>
      <p>Na figura (tempos hipotéticos), um notebook em ${M.PING.runs[0].how} recebe ${P0.received} de ${P0.sent} respostas, ${P0.loss}% de perda, com média de ${P0.avg} ms: congestionamento ou sinal fraco.</p>
      <p>Para tempos de resposta acima de ${M.PING.slow} ms ou mais de 1–2% de perda de pacotes, tente <b>uma conexão com fio em vez de sem fio</b>, <b>pausar grandes downloads</b> ou <b>aproximar o dispositivo do ponto de acesso</b>. Ligado por Ethernet, o mesmo notebook recebe ${P1.received} de ${P1.sent} respostas com média de ${P1.avg} ms.</p>`,
    cam: { target: [ST.ping - 0.6, 1.4, 0.2], az: -4, el: 22, dist: 44 }, lit: 'echo', look: {}, scene: 'ping',
    fig: "ping 8.8.8.8, sem fio e com fio",
  },
  {
    kicker: '2.1', title: "Verificando a configuração de IP", sub: "endereços APIPA e de loopback",
    body: `
      <p class="lede">Uma configuração de IP incorreta pode impedir um dispositivo de se comunicar. Verifique-a com o <b>ipconfig</b> (Windows) ou o <b>ifconfig</b> (Linux).</p>
      <p>Um endereço na faixa de <b>${M.APIPA[0]}–${M.APIPA[1]}</b> é um endereço <b>APIPA</b> (Automatic Private IP Addressing, endereçamento IP privado automático): houve um problema ao atribuir um endereço ao dispositivo. Corrija desconectando e reconectando à rede, ou liberando e renovando o endereço: <code>ipconfig /release</code> e depois <code>ipconfig /renew</code>.</p>
      <p>Na figura (hipotética), o notebook mostra ${M.IPC.apipa}. Depois de liberar e renovar, o servidor DHCP do roteador atribui a ele ${M.IPC.ip}, máscara ${M.IPC.mask}, gateway ${M.IPC.gw}.</p>
      <p>Só o endereço de <b>loopback</b> ${M.LOOPBACK} significa que o dispositivo pode não estar conectado a nenhuma rede: ele só consegue enviar dados para si mesmo. Confirme que o Wi-Fi e o adaptador de rede estão ativados e reinicie o dispositivo.</p>
      <p>Depois <b>verifique</b>: o dispositivo alcança a internet ou os recursos da rede (unidades compartilhadas, impressoras, servidores), e os sites e serviços carregam sem demora. Se não, colete novas informações de diagnóstico e tente outras soluções.</p>`,
    cam: { target: [ST.ipcfg + 0.6, 1.4, 0.2], az: -4, el: 20, dist: 36 }, lit: 'ipccli', look: {}, scene: 'ipcfg',
    fig: "ipconfig, /release, /renew",
  },
  {
    kicker: '2.2', title: "Nós, hosts e endereços MAC", sub: "documentando minha rede",
    body: `
      <p class="lede">Um <b>nó</b> é qualquer dispositivo conectado a uma rede. Um <b>host</b> é um nó que envia ou recebe dados, como um computador ou uma impressora; os hosts costumam ser chamados de <b>dispositivos finais</b> (endpoints). Switches, roteadores e pontos de acesso são nós, mas não hosts.</p>
      <p>Um dispositivo precisa de uma <b>placa de interface de rede</b> (NIC) para se conectar. Cada NIC tem um endereço <b>MAC</b> (media access control, controle de acesso ao meio), também chamado de endereço físico ou de hardware. Ele é gravado na NIC e continua o mesmo quando o dispositivo vai para outra rede.</p>
      <p>Um endereço MAC é um identificador de <b>${M.MAC_BITS} bits</b>, escrito com ${M.HEX_DIGITS} dígitos hexadecimais. A primeira metade, o <b>OUI</b> (Organizationally Unique Identifier, identificador organizacionalmente único), indica o fabricante (azul na figura); a segunda metade indica o dispositivo (vermelho). O mesmo endereço nos seus três formatos:</p>
      ${tbl(['format', 'example'], M.MAC_FORMATS.map((f, i) => [["sem separadores", 'colons', 'hyphens'][i], f]))}
      <p>O sistema <b>hexadecimal</b> é de base 16, com os dígitos 0–9 e A–F. Um dígito hexadecimal representa 4 bits, então é muito mais compacto que o binário. Para converter do decimal, divida por 16, guarde o resto como um dígito hexadecimal, divida o quociente de novo, até o quociente ser 0; leia os dígitos do último ao primeiro. ${M.HEX.n} é ${M.HEX_OUT}:</p>
      ${hexTable}`,
    cam: { target: [ST.mac + 0.2, 1.0, 0.2], az: -4, el: 26, dist: 30 }, lit: 'oui', look: {}, scene: 'mac',
    fig: "Uma NIC e o seu endereço MAC",
  },
  {
    kicker: '2.2', title: "A tabela CAM", sub: "como um switch encontra um dispositivo",
    body: `
      <p class="lede">Um switch guarda os endereços MAC dos dispositivos conectados fisicamente a ele na sua tabela de <b>memória endereçável por conteúdo</b> (CAM).</p>
      <p>A tabela diz em qual porta está cada endereço MAC, então o switch envia os dados só para a porta do dispositivo a que se destinam, em vez de transmiti-los a todas as portas. O exemplo do documento do curso:</p>
      ${camTable}
      <p>Quando o dispositivo A envia dados ao dispositivo B, o switch consulta o endereço MAC de B e encaminha os dados só para a porta ${M.CAM[1][2]}. O dispositivo C nunca os vê. Na figura, A envia para B e depois C envia para A, e a cada vez uma linha da tabela se acende.</p>`,
    cam: { target: [ST.cam + 0.6, 0.8, 0.4], az: -4, el: 32, dist: 32 }, lit: 'camtable', look: {}, scene: 'cam',
    fig: "Um switch e a sua tabela CAM",
  },
  {
    kicker: '2.2', title: "Endereços IPv4", sub: "32 bits em quatro octetos",
    body: `
      <p class="lede">Um endereço <b>IP</b> (Internet Protocol) é um endereço <b>lógico</b>, atribuído a um dispositivo em uma rede específica. Quando o dispositivo vai para outra rede, o endereço IP normalmente muda; o endereço MAC não.</p>
      <p>Um endereço <b>IPv4</b> é um número de 32 bits dividido em quatro seções de 8 bits chamadas <b>octetos</b>. Ele é escrito em <b>decimal pontuado</b>: cada octeto como um número decimal de 0 a 255, separados por pontos.</p>
      <p>Para converter um octeto, some os valores posicionais (128, 64, 32, 16, 8, 4, 2, 1) dos seus bits 1. O exemplo do documento do curso, ${M.IPV4_BITS}, é ${M.IPV4}:</p>
      ${ipv4Table}
      <p>Um endereço IPv4 tem duas partes: um <b>ID de rede</b>, compartilhado por todos os dispositivos de uma rede local, e um <b>ID de host</b>, que identifica cada dispositivo nela.</p>`,
    cam: { target: [ST.ipv4, 0.8, 0.2], az: -4, el: 24, dist: 34 }, lit: 'bits', look: {}, scene: 'ipv4',
    fig: "Dos bits ao decimal pontuado",
  },
  {
    kicker: '2.2', title: "Classes e máscaras de sub-rede", sub: "bits de rede e bits de host",
    body: `
      <p class="lede">O ID de rede de um endereço IPv4 pode ter de 1 a 3 octetos, dependendo da <b>classe</b> da rede. O tamanho do ID de host define quantos hosts a rede comporta.</p>
      <p>O <b>endereçamento com classes</b> divide o espaço de endereços IPv4 em cinco classes. As classes D e E são reservadas para outros fins (multicast e uso experimental).</p>
      ${classTable}
      <p>Todo endereço IPv4 vem com uma <b>máscara de sub-rede</b>, que marca os bits de rede (os 1 da máscara) e os bits de host (os 0). Com 255.255.0.0, os dois primeiros octetos são bits de rede e os dois últimos são bits de host; com 255.255.255.0, só o quarto octeto é para endereços de host.</p>
      <p>Um ID de host de <i>h</i> bits dá 2<sup><i>h</i></sup> − 2 endereços de host: com tudo 0 se nomeia a própria rede e com tudo 1 é o seu endereço de broadcast. Classe C: 2<sup>${cC.hostBits}</sup> − 2 = ${cC.hosts}. Classe B: 2<sup>${cB.hostBits}</sup> − 2 = ${M.comma(cB.hosts)}. Classe A: 2<sup>${cA.hostBits}</sup> − 2 = ${M.comma(cA.hosts)}. Pelo primeiro octeto, um endereço de classe A começa com ${cA.first.join('–')}, o de classe B com ${cB.first.join('–')} e o de classe C com ${cC.first.join('–')}.</p>`,
    cam: { target: [ST.mask, 0.8, 0.2], az: -4, el: 24, dist: 34 }, lit: 'maskblocks', look: {}, scene: 'mask',
    fig: "Um endereço sobre a sua máscara",
  },
  {
    kicker: '2.2', title: "Públicos, privados, APIPA e loopback", sub: "tipos de endereço IPv4",
    body: `
      <p class="lede">Um endereço <b>público</b> é único e atribuído pelo ISP. Ele identifica um dispositivo diretamente acessível pela internet e é usado para a comunicação na internet e com outras redes.</p>
      <p>Os endereços <b>privados</b> são usados apenas dentro de uma LAN (rede local): os roteadores da internet descartam qualquer dado endereçado a um IP privado. Isso acrescenta uma camada de segurança, já que dispositivos com endereço privado não podem ser acessados diretamente de fora.</p>
      ${kindTable}
      <p>Os endereços <b>APIPA</b> são atribuídos automaticamente aos hosts quando o servidor <b>DHCP</b> (Dynamic Host Configuration Protocol), que automatiza a atribuição e a configuração de IP, está indisponível ou mal configurado. Os endereços de <b>loopback</b> deixam um dispositivo enviar dados para si mesmo, para testes; ${M.LOOPBACK} é a própria máquina.</p>
      <p>Na figura (endereços hipotéticos), a requisição do notebook sai pelo endereço público do roteador ${M.KINDS.pub}; os dados vindos da internet endereçados a ${M.KINDS.stray}, um endereço privado, são descartados; e o notebook dá ping em ${M.LOOPBACK}, que nunca sai dele.</p>`,
    cam: { target: [ST.kinds + 0.2, 0.6, 0.2], az: -4, el: 34, dist: 38 }, lit: 'edge', look: {}, scene: 'kinds',
    fig: "Privado dentro, público fora",
  },
  {
    kicker: '2.2', title: "ARP", sub: "de um endereço IP para um endereço MAC",
    body: `
      <p class="lede">O <b>Address Resolution Protocol</b> (ARP, protocolo de resolução de endereços) associa o endereço IP de um dispositivo ao seu endereço MAC, para que os dados sejam entregues ao dispositivo certo.</p>
      <p>Para enviar a outro dispositivo da mesma rede local, um dispositivo precisa conhecer o endereço MAC dele. Ele envia uma <b>requisição ARP</b>, com o endereço IP de destino que conhece, a todos os dispositivos da rede.</p>
      <p>Só o dispositivo com esse endereço IP responde, com uma <b>resposta ARP</b> que contém o seu endereço MAC.</p>
      <p>Na figura (endereços hipotéticos), o notebook, ${M.ARP.from[1]}, pergunta a todos “quem tem ${M.ARP.target[1]}?”. A impressora responde “${M.ARP.target[1]} está em ${M.ARP.target[2]}”, só para o notebook. O desktop e o NAS ignoram a requisição.</p>`,
    cam: { target: [ST.arp, 0.6, 0.4], az: -4, el: 34, dist: 36 }, lit: 'arpreq', look: {}, scene: 'arp',
    fig: "Uma requisição e uma resposta ARP",
  },
  {
    kicker: '2.2', title: "Documentando uma rede SOHO", sub: "dispositivos, endereços e conexões",
    body: `
      <p class="lede">Um <b>diagrama de rede</b> planeja uma rede antes de ela ser montada e a documenta depois da configuração. Ele mostra os roteadores, switches, pontos de acesso, servidores e dispositivos finais, com <b>linhas contínuas para as conexões com fio</b> e <b>linhas tracejadas para as sem fio</b>, e o endereço MAC e IP de cada dispositivo, para ajudar na solução de problemas e na expansão.</p>
      <p>Uma rede SOHO atende a poucos usuários em uma única LAN. Em geral inclui roteadores, switches, pontos de acesso, dispositivos finais, firewalls e cabeamento:</p>
      ${tbl(['device', 'role'], [['router', "encaminha os dados entre a rede local e outras redes; muitas vezes combinado com um modem, para o acesso à internet por um ISP"], ['switch', "conecta os dispositivos com fio e gerencia o tráfego dentro da LAN"], ["ponto de acesso sem fio (WAP)", "fornece conectividade sem fio, ligando-se a um roteador ou switch"], ["gateway sem fio", `um dispositivo que combina um ${gwParts.slice(0, 3).join(', ')} e um ${gwParts[3].replace('wireless access point', 'WAP')}`], ['endpoints', "notebooks, PCs, impressoras, NAS, servidores, impressoras 3D, telefones VoIP, dispositivos IoT, celulares"]])}
      <p>O cabo de <b>par trançado</b> (Ethernet) é o mais comum nas conexões com fio internas. Os cabos <b>coaxiais</b> e de <b>fibra óptica</b> costumam ser usados pelos ISPs para chegar ao roteador SOHO por fora.</p>
      <p>O diagrama da figura: ${wired} ligações com fio, ${wless} sem fio e uma linha coaxial vinda do ISP. Clique no gateway para decompô-lo em suas ${gwParts.length} partes.</p>`,
    cam: { target: [ST.soho, 0.2, -0.8], az: -4, el: 52, dist: 46 }, lit: 'gateway', look: { doc: 1 }, scene: 'soho',
    fig: "O diagrama de rede",
  },
  {
    kicker: '2.3', title: "Escolhendo dispositivos finais", sub: "atualizando minha rede",
    body: `
      <p class="lede">Qual dispositivo final acrescentar depende do que o seu usuário precisa fazer.</p>
      ${tbl(['endpoint', 'examples', "ideal para"], [['computers', "desktops, notebooks, servidores", "tarefas que exigem muita interatividade, multitarefa ou poder de processamento: criação de conteúdo, desenvolvimento de software, análise de dados"], ["Dispositivos IoT", "termostatos, eletrodomésticos, smart TVs, sistemas de segurança, pulseiras fitness, monitores médicos", "automatizar tarefas, monitorar ambientes, transmitir mídia, controle remoto"], ["dispositivos móveis", "smartphones, tablets, videogames portáteis", "comunicação flexível e em movimento, entrada rápida de dados, acesso móvel a aplicativos"], ['specialized', "impressoras e scanners, telefones VoIP, terminais de ponto de venda (PDV)", "documentos; chamadas de voz pela internet; transações e estoque"]])}
      <p>Os dispositivos da <b>Internet das Coisas</b> (IoT) são objetos do dia a dia capazes de se conectar a outros dispositivos e à internet. Os dispositivos móveis são dispositivos finais pequenos e leves que se conectam sem fio.</p>
      <p>Quem edita vídeo precisa de um computador; uma loja precisa de um terminal de PDV; uma casa que quer o aquecimento ligado antes de alguém chegar precisa de um termostato inteligente.</p>`,
    cam: { target: [ST.endpoints, 0.6, 0.2], az: -4, el: 32, dist: 34 }, lit: 'ep0', look: {}, scene: 'endpoints',
    fig: "Quatro tipos de dispositivo final",
  },
  {
    kicker: '2.3', title: "Meios de transmissão", sub: "cabo ou sem fio",
    body: `
      <p class="lede">Escolher um meio para uma LAN significa pesar a localização dos dispositivos, as necessidades de desempenho, a suscetibilidade a interferências, a facilidade de instalação e o custo. A melhor escolha equilibra desempenho, confiabilidade e orçamento para os usuários.</p>
      ${mediaTable}
      <p>O <b>par trançado</b> pode ser <b>sem blindagem</b> (UTP) ou <b>blindado</b> (STP), que protege melhor contra interferências. Serve para dispositivos que precisam de uma conexão mais rápida e estável que a sem fio: desktops, impressoras, NAS. Use STP onde a EMI (interferência eletromagnética) é alta, perto de equipamentos de climatização, iluminação fluorescente ou outros aparelhos eletrônicos que emitem sinais de rádio.</p>
      <p>O meio <b>sem fio</b> serve para dispositivos que precisam de mobilidade: celulares, tablets, notebooks, IoT. O <b>coaxial</b> serve a redes que já usam conectores coaxiais, muitas vezes em prédios mais antigos com internet a cabo. A <b>fibra óptica</b> é para largura de banda ultra alta, resistência total à EMI ou estabilidade máxima; raramente é usada dentro de LANs SOHO.</p>
      <p>Na figura, cada meio leva um pulso perto de uma lâmpada fluorescente: o ruído é mais forte no sem fio e no UTP, mais fraco no STP e no coaxial, e inexistente na fibra.</p>`,
    cam: { target: [ST.media + 0.4, 0.6, 0.4], az: -4, el: 34, dist: 36 }, lit: 'fiber', look: {}, scene: 'media',
    fig: "Cinco meios perto de uma fonte de EMI",
  },
  {
    kicker: '2.3', title: "Endereçamento dinâmico ou estático", sub: "DHCP, ou um endereço que nunca muda",
    body: `
      <p class="lede">Um endereço IP <b>dinâmico</b> é atribuído automaticamente e pode mudar quando o dispositivo se reconecta ou depois de um período definido. Um endereço IP <b>estático</b> continua o mesmo.</p>
      <p>O endereçamento dinâmico serve a redes que precisam de flexibilidade e de uso eficiente do espaço de endereços. O <b>DHCP</b> automatiza a atribuição e a configuração, dando endereços apenas aos dispositivos conectados no momento.</p>
      <p>Na figura (hipotética), o roteador distribui endereços de ${M.POOL.net}.${M.POOL.first} a ${M.POOL.net}.${M.POOL.last}, ${M.POOL.size} no total. Um notebook, celulares e um tablet de visitante vêm e vão; cada um fica com o menor endereço livre, e um endereço liberado por um é reaproveitado pelo seguinte.</p>
      <p>O endereçamento estático é para dispositivos que precisam de um endereço constante: servidores, impressoras, serviços remotos, sistemas de segurança. Aqui, ${M.STATIC.map(s => (s[0] === 'NAS' ? s[0] : s[0].toLowerCase())).join(', ').replace(/, ([^,]*)$/, ' and $1')} mantêm ${M.STATIC.map(s => s[1].split('.').pop()).join(', ').replace(/, ([^,]*)$/, ' and $1')}, fora do pool. O dinâmico serve a dispositivos móveis ou temporários: tablets, notebooks, visitantes.</p>
      <p>O endereçamento dinâmico é mais fácil quando há pouco suporte administrativo, por isso é comum em casas e pequenos escritórios. O endereçamento estático dá controle preciso, mas exige configuração manual e um acompanhamento cuidadoso para evitar conflitos de endereço IP.</p>`,
    cam: { target: [ST.dhcp + 0.4, 0.6, 0.2], az: -4, el: 34, dist: 36 }, lit: 'dyn', look: {}, scene: 'dhcp',
    fig: "Um pool DHCP e três endereços estáticos",
  },
  {
    kicker: '2.4', title: "Conferindo a sugestão de uma IA", sub: "recursos avançados na minha rede",
    body: `
      <p class="lede">As ferramentas de IA podem sugerir o projeto, a configuração ou a correção de uma rede SOHO. Um bom prompt traz detalhes: o número de usuários, os tipos de dispositivos, como a internet é usada e o orçamento. Prompts vagos podem levar a conselhos impraticáveis ou complicados demais.</p>
      <p>As sugestões de uma IA podem incluir dispositivos irreais, configurações complicadas demais e esquemas de endereçamento IP incorretos. Algumas são tecnicamente corretas, mas erradas para a rede em questão.</p>
      <p>Julgue uma sugestão pelo quanto ela atende às necessidades de <b>desempenho</b>, <b>facilidade de configuração</b>, <b>cobertura sem fio</b> e <b>custo-benefício</b>. Ela deve manter a simplicidade que um pequeno escritório ou uma casa espera, e ser realista, segura e fácil de usar.</p>
      <p>Na figura (hipotética), o prompt é ${M.AI.prompt.users} usuários, ${M.AI.prompt.devices}, um orçamento de $${M.AI.prompt.budget}. A IA sugere um switch gerenciável de 48 portas, três pontos de acesso de teto, um appliance de firewall e um servidor de rack: $${M.comma(M.AI.costS)}, em ${M.AI.badNet}, que não é uma faixa privada. Um gateway sem fio e um switch pequeno, $${M.AI.costF}, atendem a todas as necessidades.</p>`,
    cam: { target: [ST.ai, 1.0, 0.2], az: -4, el: 26, dist: 42 }, lit: 'aisug', look: {}, scene: 'ai',
    fig: "O projeto de uma IA diante das necessidades",
  },
  {
    kicker: '2.4', title: "Um servidor de mídia", sub: "arquivos locais, jogos e streaming",
    body: `
      <p class="lede">Um <b>servidor de mídia</b> é um dispositivo da rede que transmite conteúdo para outros dispositivos, guarda arquivos compartilhados e hospeda jogos multijogador. Um servidor local dá mais controle, acesso mais rápido e mais privacidade do que um serviço na nuvem ou por assinatura, e muitas vezes custa menos.</p>
      <p>Para montar um:</p>
      <ol>
        <li><b>Escolha um dispositivo hospedeiro</b>: um computador, console de videogame ou NAS, com poder de processamento, armazenamento e memória suficientes para atender às requisições dos outros dispositivos. Conecte-o à rede; recomenda-se com fio, pela velocidade e confiabilidade.</li>
        <li><b>Instale ou ative o software de compartilhamento de arquivos</b>: para streaming de mídia, hospedagem de jogos ou compartilhamento de arquivos.</li>
        <li><b>Guarde os arquivos no hospedeiro</b>, em pastas organizadas onde o software do servidor os compartilha.</li>
        <li><b>Dê a ele um endereço IP estático ou um nome de host</b>, para que os outros dispositivos sempre o encontrem.</li>
        <li><b>Verifique</b>: conecte-se a partir de outro dispositivo e abra os arquivos, as mídias ou os jogos compartilhados.</li>
      </ol>
      <p>Na figura (hipotética), um NAS com fio em ${M.SERVER.ip} compartilha ${M.SERVER.folders.length} pastas; a TV transmite um filme, o notebook abre um documento e o console entra em uma partida.</p>`,
    cam: { target: [ST.server + 0.2, 0.8, 0.2], az: -4, el: 32, dist: 34 }, lit: 'nasbox', look: {}, scene: 'server',
    fig: "Um NAS como servidor de mídia",
  },
  {
    kicker: '2.5', title: "Vulnerabilidades de segurança", sub: "identificando as necessidades de segurança",
    body: `
      <p class="lede">Uma rede SOHO sem controles de segurança adequados corre o risco de <b>acesso não autorizado</b>, de <b>exposição ou perda de dados sensíveis</b> e de <b>interrupção de serviços</b>, como internet, compartilhamento de arquivos ou impressão. Senhas fracas, configurações padrão e dispositivos sem monitoramento aumentam o risco.</p>
      <p>Roteadores e pontos de acesso mantidos com nomes de usuário, senhas ou configurações <b>padrão</b>, amplamente conhecidos ou fáceis de adivinhar, deixam um adversário entrar para alterar a configuração da rede ou desativar os seus controles de segurança.</p>
      <p>Dispositivos que não são atualizados nem protegidos, com <b>firmware desatualizado</b>, ou <b>dispositivos não confiáveis</b> com vulnerabilidades conhecidas, podem levar à perda de dados, ao comprometimento do dispositivo ou à infecção por malware.</p>
      <p>Uma vez dentro, um adversário pode <b>se mover lateralmente</b> para outros sistemas e dispositivos, muitas vezes por dispositivos IoT inseguros ou por dispositivos de visitantes desconhecidos com credenciais fracas ou acesso sem monitoramento. Na figura, um adversário entra em uma câmera inteligente que ainda está com ${M.LATERAL.weak}, e dali passa para o notebook e depois para o NAS: uma só rede, nada no caminho.</p>`,
    cam: { target: [ST.lateral - 0.6, 0.4, 0.2], az: -4, el: 38, dist: 40 }, lit: 'attack', look: { ctl: 0 }, scene: 'lateral',
    fig: "Movimento lateral a partir de uma câmera",
  },
  {
    kicker: '2.5', title: "Controles de segurança", sub: "reduzindo as vulnerabilidades",
    body: `
      <p class="lede">Para escolher um controle, primeiro identifique a vulnerabilidade e como ela poderia afetar dados, dispositivos ou serviços. As vulnerabilidades de uma rede SOHO costumam vir de configurações erradas, software desatualizado ou dispositivos inseguros.</p>
      ${tbl(['vulnerability', 'controls'], [["configurações padrão em roteadores e pontos de acesso", "trocar as credenciais de login padrão; ativar a criptografia sem fio WPA2 ou WPA3; desativar o WPS"], ['firmware', "instalar atualizações de firmware regularmente, pelos patches de segurança; ativar as atualizações automáticas, se disponíveis"], ["Dispositivos IoT", "trocar as credenciais padrão; aplicar patches de firmware e software regularmente; isolá-los em um segmento de rede separado dos dispositivos e dados críticos, para limitar o movimento lateral"], ["dispositivos desconhecidos", "uma rede de visitantes separada da principal: os visitantes alcançam a internet, enquanto os dispositivos e dados internos ficam isolados"]])}
      <p>Na figura, o mesmo ataque encontra os controles: os dispositivos IoT ficam em seu próprio segmento e os visitantes em sua própria rede. Mesmo a partir da câmera, o adversário não passa da borda do segmento; com a senha padrão da câmera trocada, ele nem teria entrado.</p>`,
    cam: { target: [ST.lateral - 0.6, 0.4, 0.2], az: -4, el: 38, dist: 40 }, lit: 'segwall', look: { ctl: 1 }, scene: 'lateral',
    fig: "A mesma rede, segmentada",
  },
  {
    kicker: '2.6', title: "Firewalls e segmentação", sub: "aplicando a defesa",
    body: `
      <p class="lede">Os <b>firewalls</b> e a <b>segmentação de rede</b> são controles técnicos que limitam o acesso não autorizado restringindo como o tráfego flui por uma rede.</p>
      <p>Juntos, criam <b>zonas</b> de segurança, como o tráfego de visitantes mantido separado dos sistemas internos, o que ajuda a impedir que malware ou adversários se movam lateralmente.</p>
      <p>Um firewall limita o tráfego permitido para dentro ou para fora de uma rede aplicando <b>regras</b> que avaliam endereços IP, portas e protocolos. Quanto menos tráfego permitido, menor o risco de exposição de dados. Um firewall confere um pacote com as suas regras a partir do topo, e a primeira regra que corresponder decide; a última regra nega todo o resto. As regras da figura (hipotéticas):</p>
      ${ruleTable}
      <p>A <b>segmentação</b> divide uma rede em segmentos menores: isola dispositivos e dados sensíveis ou de alto risco, reduz o tráfego desnecessário e cria zonas de segurança distintas.</p>`,
    cam: { target: [ST.firewall + 0.6, 0.8, 0.2], az: -4, el: 30, dist: 36 }, lit: 'fwrules', look: {}, scene: 'firewall',
    fig: "Um firewall aplicando as suas regras",
  },
  {
    kicker: '2.6', title: "Agrupando dispositivos", sub: "segmentos para desempenho e segurança",
    body: `
      <p class="lede">A segmentação agrupa os dispositivos em zonas por função em comum, nível de risco de segurança ou necessidades de desempenho. Pese a função de cada dispositivo, os seus riscos de segurança e os seus requisitos de desempenho.</p>
      ${tbl(["agrupar por", 'to', "por exemplo"], [['role', "simplificar a solução de problemas e a expansão", "sistemas de câmeras de segurança; dispositivos de mídia (consoles de videogame, servidores de streaming); dispositivos da família (notebooks, tablets, celulares)"], ["nível de risco", "isolar dispositivos vulneráveis ou não confiáveis, para que as ameaças não se espalhem", "computadores e servidores do escritório que precisam de alta segurança; dispositivos IoT (termostatos, caixas de som, smart TVs), muitas vezes vulneráveis; dispositivos de visitantes em um segmento sem fio separado"], ["necessidades de desempenho", "priorizar o tráfego de alta largura de banda ou baixa latência", "consoles e computadores para jogo online; servidores de mídia para streaming; dispositivos para edição ou renderização de vídeo remotas"], ["tipo de usuário", "reduzir o tráfego desnecessário e simplificar o controle de acesso", "departamentos do escritório, como vendas e contabilidade; professores, alunos e técnicos"]])}
      <p>A figura agrupa os mesmos ${M.ZDEV.length} dispositivos (hipotéticos) ${M.GROUPINGS.map(g => `by ${g.by}`).join(', then ')}. Um dispositivo pode pertencer a zonas diferentes conforme o plano: a smart TV é um dispositivo de mídia pela função, um dispositivo IoT frequentemente vulnerável pelo risco e um dispositivo de streaming pelo desempenho.</p>`,
    cam: { target: [ST.zones, 0.4, 0.4], az: -4, el: 40, dist: 44 }, lit: 'zpads', look: {}, scene: 'zones',
    fig: "Os mesmos dispositivos, agrupados de três maneiras",
  },
];

const at = (s, k) => M.T(s, k);
const ledWord = { steady: "fixa (verde)", flash: "piscando (verde)", red: 'red', off: 'unlit' };
export const PLATES = {
  net: { text: "Uma rede SOHO: uma LAN para poucos usuários, atrás de uma única conexão com o ISP.", facts: () => [['endpoints', M.ENDPOINTS0.length], ["ligações com fio", wired], ["ligações sem fio", wless]] },
  gateway: { text: `Um gateway sem fio: um dispositivo que combina um ${gwParts.join(', ').replace(/, ([^,]*)$/, ' and $1')}.`, facts: () => [["endereço IP", S('gw').ip], ["endereço MAC", S('gw').mac]] },
  flows: { text: "Tráfego dividindo a rede ao mesmo tempo: um celular na internet, um trabalho de impressão, um arquivo salvo no NAS.", facts: () => M.FLOWS.map(f => [S(f[0]).name, `to ${S(f[f.length - 1]).name}`]) },
  sw4: { text: "Um switch: conecta os dispositivos com fio e gerencia o tráfego dentro da LAN. Cada porta tem uma luz indicadora.", facts: () => [['ports', M.LIGHTS.ports]] },
  leds: { text: "Luzes indicadoras: verde fixa ou piscando é normal; vermelha ou laranja pode ser um problema de hardware ou falha na conexão; apagada pode ser uma porta ou cabo com defeito, ou um cabo desconectado.", facts: s => { const t = at(s, 'lights'); return Array.from({ length: M.LIGHTS.ports }, (_, p) => [`port ${p + 1}`, ledWord[M.ledAt(p, t)]]); } },
  cables: { text: "Cabos Ethernet para quatro computadores. As correções comuns: reencaixar um cabo frouxo, trocar um danificado, tentar outra porta.", facts: () => M.LIGHTS.events.map(e => [`port ${e.port + 1}`, e.fixWith]) },
  pinger: { text: "O notebook, o ponto de acesso e o gateway entre ele e a internet.", facts: s => [['connection', M.PING.runs[M.pingAt(at(s, 'ping')).r].how]] },
  echo: { text: `Cada requisição de eco vai para ${M.PING.host} e a resposta volta; o tempo de ida e volta é cronometrado. Uma requisição sem resposta a tempo é perdida.`, facts: s => { const p = M.pingAt(at(s, 'ping')), st = M.PING_STATS[p.r]; return [['average', `${st.avg} ms`], ['loss', `${st.loss}%`], ['verdict', st.avg > M.PING.slow || st.loss > M.PING.lossOk ? "congestionamento ou problema de hardware" : 'healthy']]; } },
  pingcli: { text: "O prompt de comando: a resposta a cada requisição e depois as estatísticas.", facts: s => { const st = M.PING_STATS[M.pingAt(at(s, 'ping')).r]; return [['sent', st.sent], ['received', st.received], ['lost', `${st.lost} (${st.loss}%)`]]; } },
  ipclaptop: { text: "Um notebook sem um endereço válido: ele não conseguiu alcançar um servidor DHCP.", facts: s => [['address', M.ipcAt(at(s, 'ipcfg')).k >= 3 ? M.IPC.ip : M.IPC.apipa]] },
  dhcpsrv: { text: "O servidor DHCP do roteador, que automatiza a atribuição e a configuração de IP.", facts: () => [['gives', `${M.IPC.ip} / ${M.IPC.mask}`], ['gateway', M.IPC.gw]] },
  ipccli: { text: "O ipconfig mostra a configuração de IP. Um endereço em 169.254.x.x é APIPA: nenhum endereço foi atribuído. /release e /renew pedem ao DHCP de novo.", facts: s => { const k = M.ipcAt(at(s, 'ipcfg')).k; return [['command', ['ipconfig', "ipconfig /release", "ipconfig /renew", 'ipconfig', `ping ${M.PING.host}`][k]], ['address', k >= 3 ? M.IPC.ip : k >= 1 ? 'none' : M.IPC.apipa]]; } },
  lease: { text: "A resposta do servidor DHCP: um endereço, uma máscara de sub-rede e um gateway padrão.", facts: () => [["endereço IPv4", M.IPC.ip], ["máscara de sub-rede", M.IPC.mask], ["gateway padrão", M.IPC.gw]] },
  nic: { text: "Uma placa de interface de rede: o que um dispositivo precisa para se conectar a uma rede. O endereço MAC é gravado nela.", facts: () => [["endereço MAC", M.MAC], ['bits', M.MAC_BITS]] },
  oui: { text: "A primeira metade: o Organizationally Unique Identifier, que identifica o fabricante.", facts: () => [['OUI', M.MAC_BYTES.slice(0, 3).join(':')], ['bits', M.MAC_BITS / 2]] },
  devid: { text: "A segunda metade: identifica o dispositivo específico.", facts: s => { const k = M.macAt(at(s, 'mac')).k, b = M.MAC_BYTES[k]; return [["parte do dispositivo", M.MAC_BYTES.slice(3).join(':')], [`byte ${b}`, `${parseInt(b, 16)} = ${M.toBits(parseInt(b, 16))}`]]; } },
  camsw: { text: "Um switch: aprende qual endereço MAC está em qual porta e encaminha os dados só para lá.", facts: () => [["portas em uso", M.CAM.length]] },
  camhosts: { text: "Três dispositivos, cada um em sua própria porta, cada um com seu próprio endereço MAC.", facts: () => M.CAM.map(([d, m]) => [d, m]) },
  frame: { text: "Dados de um dispositivo para outro. O switch lê o endereço MAC de destino.", facts: s => { const c = M.camAt(at(s, 'cam')); return [['from', c.from], ['to', c.to], ["saindo pela porta", M.CAM.find(r => r[0] === c.to)[2]]]; } },
  camtable: { text: "A tabela CAM (memória endereçável por conteúdo): do endereço MAC para a porta.", facts: s => { const c = M.camAt(at(s, 'cam')), r = M.CAM.find(x => x[0] === c.to); return [["consultado", r[1]], ['port', r[2]]]; } },
  bits: { text: "Um endereço IPv4: 32 bits, em quatro octetos de 8.", facts: s => { const k = M.ipv4At(at(s, 'ipv4')).k, b = M.IPV4_BITS.split('.')[k]; return [[`octet ${k + 1}`, b], ['decimal', M.fromBits(b)]]; } },
  octetbox: { text: "Cada octeto escrito como um número decimal de 0 a 255, os quatro separados por pontos.", facts: () => [["decimal pontuado", M.IPV4]] },
  ipblocks: { text: "O endereço, octeto por octeto.", facts: s => { const [ip, mk] = M.MASKED[M.maskAt(at(s, 'mask')).k]; return [['address', ip], ["ID de rede", M.networkId(ip, mk)]]; } },
  maskblocks: { text: "A máscara de sub-rede: os octetos 255 são bits de rede, os octetos 0 são bits de host.", facts: s => { const [, mk] = M.MASKED[M.maskAt(at(s, 'mask')).k], c = M.CLASSES.find(x => x.mask === mk); return [['mask', mk], ['class', c.cls], ["endereços de host", M.comma(c.hosts)]]; } },
  lanpad: { text: "A LAN: seus dispositivos têm endereços privados, que não podem ser alcançados diretamente de fora.", facts: () => [['laptop', M.KINDS.lan]] },
  edge: { text: "O roteador: seu endereço público, atribuído pelo ISP, é o que a internet enxerga.", facts: () => [["endereço público", M.KINDS.pub]] },
  inet: { text: "A internet, cujos roteadores descartam qualquer dado endereçado a um IP privado.", facts: () => [["servidor web", M.KINDS.web]] },
  kpk: { text: "Três trajetos: para fora, até a web; da internet para um endereço privado; e para o endereço de loopback.", facts: s => { const k = M.kindsAt(at(s, 'kinds')).k; return [['now', ["saindo pelo endereço público", "descartado: destino privado", `${M.LOOPBACK}: o próprio notebook`][k]]]; } },
  arplan: { text: "Uma rede local: um switch e quatro dispositivos.", facts: () => [['devices', M.ARP.hosts.length + 1]] },
  arpreq: { text: "A requisição ARP, enviada a todos os dispositivos: “quem tem este endereço IP?”", facts: () => [["pergunta por", M.ARP.target[1]], ['from', M.ARP.from[1]]] },
  arprep: { text: "A resposta ARP, do único dispositivo com esse endereço IP: o seu endereço MAC.", facts: () => [[M.ARP.target[1], M.ARP.target[2]]] },
  ...Object.fromEntries(M.ENDPOINTS.map((g, i) => [`ep${i}`, { text: `${g.group[0].toUpperCase()}${g.group.slice(1)}: ideal para ${g.ideal}.`, facts: () => g.kinds.map(([, n], j) => [`${j + 1}`, n]) }])),
  ...Object.fromEntries(M.MEDIA.map(m => [m.id, { text: `${m.name}. ${m.emi[0].toUpperCase()}${m.emi.slice(1)}.`, facts: () => [['cost', m.cost], ['installation', m.install], ['speed', m.speed]] }])),
  emi: { text: "Uma lâmpada fluorescente: uma fonte de interferência eletromagnética (EMI), como equipamentos de climatização ou aparelhos eletrônicos que emitem sinais de rádio.", facts: () => [["mais atingidos", "sem fio e UTP"], ['immune', "fibra óptica"]] },
  dhcpsrv2: { text: `O servidor DHCP do roteador e o seu pool: ${M.POOL.net}.${M.POOL.first}–${M.POOL.last}.`, facts: s => [['pool', M.POOL.size], ["concedidos agora", M.leasesAt(at(s, 'dhcp')).size]] },
  dyn: { text: "Endereços dinâmicos: dados apenas a dispositivos conectados agora e reaproveitados quando eles saem.", facts: s => [...M.leasesAt(at(s, 'dhcp'))].map(([d, n]) => [d, `${M.POOL.net}.${n}`]) },
  static: { text: "Endereços estáticos: definidos manualmente, fora do pool, para que esses dispositivos sejam sempre encontrados no mesmo lugar.", facts: () => M.STATIC.map(([d, ip]) => [d, ip]) },
  aiprompt: { text: "Um bom prompt cita os usuários, os dispositivos, como a internet é usada e o orçamento.", facts: () => [['users', M.AI.prompt.users], ['devices', M.AI.prompt.devices], ['budget', `$${M.AI.prompt.budget}`]] },
  aisug: { text: `A sugestão da IA: tecnicamente correta para um escritório grande, mas complicada demais e acima do orçamento aqui, e ${M.AI.badNet} não é uma faixa privada.`, facts: () => [['cost', `$${M.comma(M.AI.costS)}`], ['devices', M.AI.suggested.length]] },
  aifit: { text: "O que cabe: um gateway sem fio e um switch pequeno. Simples, realista e dentro do orçamento.", facts: () => [['cost', `$${M.AI.costF}`], ['devices', M.AI.fit.length]] },
  nasbox: { text: "O hospedeiro: um NAS ligado à rede por cabo, com um endereço estático e as suas pastas compartilhadas.", facts: s => { const k = M.serverAt(at(s, 'server')).k; return [["endereço IP", M.SERVER.ip], ["nome de host", M.SERVER.name], ["etapas concluídas", `${k} of ${M.SERVER.steps.length}`]]; } },
  clients: { text: "Outros dispositivos da rede, acessando as mídias, os arquivos e os jogos compartilhados.", facts: () => M.SERVER.clients.map(([c, f]) => [c, f]) },
  streams: { text: "Verificação: outros dispositivos alcançam o servidor e abrem o que ele compartilha.", facts: () => M.SERVER.clients.map(([c, f]) => [c, f]) },
  latnet: { text: "Uma rede doméstica: um roteador, um notebook e um NAS, dispositivos IoT e o celular de um visitante.", facts: () => [["Dispositivos IoT", M.LATERAL.iot.join(', ')], ["dispositivos principais", M.LATERAL.main.join(', ')], ['guest', M.LATERAL.guest.join(', ')]] },
  attack: { text: "O caminho do adversário: entra por um dispositivo IoT fraco e depois, lateralmente, para o resto.", facts: s => { const d = M.latAt(at(s, 'lateral')).d; return [['reached', M.LATERAL.hops[Math.min(M.LATERAL.hops.length - 1, Math.floor(d + 1e-6))]], ["porta de entrada", M.LATERAL.weak]]; } },
  segwall: { text: "Os controles: dispositivos IoT isolados em seu próprio segmento, uma rede de visitantes separada e credenciais padrão trocadas.", facts: () => [["segmento IoT", "separado dos dispositivos críticos"], ['guests', "sua própria rede"], ['Wi-Fi', "WPA3, WPS desativado"]] },
  fwall: { text: "O firewall, entre a LAN e a internet.", facts: () => [['rules', M.RULES.length]] },
  fwrules: { text: "As regras, conferidas a partir do topo; a primeira que corresponder decide.", facts: s => { const f = M.fwAt(at(s, 'firewall')); return [['packet', `${f.p[0]} ${f.p[1]} ${f.p[2]}`], ['matched', `rule ${f.rule + 1}`], ['action', M.RULES[f.rule][0]]]; } },
  fwpk: { text: "Pacotes chegando ao firewall, cada um com uma direção, um protocolo e uma porta.", facts: () => M.FW_PACKETS.map((p, i) => [`${i + 1}`, `${p.join(' ')}: ${M.RULES[M.ruleFor(p)][0]}`]) },
  zpads: { text: "Zonas: grupos de dispositivos em seus próprios segmentos.", facts: s => { const g = M.GROUPINGS[M.zonesAt(at(s, 'zones')).k]; return [["agrupados por", g.by], ...g.zones.map(([z, ds]) => [z, ds.length])]; } },
  zdevs: { text: `Os mesmos ${M.ZDEV.length} dispositivos em cada plano.`, facts: () => [['devices', M.ZDEV.length]] },
};
