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
const rules = (rs, pre0 = "Regra") => rs.map((r, i) => `${pre0} ${i + 1}: ${M.ruleText(r)}`);
const N = M.NET, A = M.ARP, F = M.FLOOD, D = M.DNS, Sm = M.SMURF, W = M.WIFI;
const [PK0, PK1, PK2] = M.NET_PK;
const full = M.macTable(M.RUN.flood * 0.8, false), safe = M.macTable(M.RUN.flood * 0.8, true);
const ai = [M.AI.lo, 50, M.AI.hi].map(th => [th, M.aiCounts(th)]);
const out = M.ANOM.today.map((v, i) => [i, v]).filter(([i]) => M.ANOM_OUT[i]);

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Proteção de redes", sub: "ataques a redes, os controles que os detêm e como detectá-los",
    body: `
      <p class="lede">Os dados que circulam entre dispositivos dão novas brechas aos adversários. Os defensores decidem como uma rede é <b>dividida</b>, onde ficam seus <b>firewalls</b> e o que eles <b>vigiam</b>.</p>
      <p>Na figura (uma organização hipotética), um servidor web fica em uma <b>sub-rede protegida</b> (screened subnet) entre dois firewalls. O Firewall A deixa passar ${esc(PK0.name)} (${M.pkText(PK0.p)}). Ele nega ${esc(PK1.name)}. E se o servidor web algum dia for comprometido, o Firewall B ainda nega ${esc(PK2.name)}.</p>
      <p>Este capítulo é a Unidade 3 de AP Cybersecurity, <b>Proteção de redes</b> (cerca de 26 aulas): ataques comuns a redes e o risco que representam (3.1), controles gerenciais e segurança sem fio (3.2), segmentação (3.3), firewalls e suas regras (3.4) e detecção de ataques a redes com ferramentas automáticas e arquivos de log (3.5).</p>
      <p>A prova é ponderada por habilidade, não por unidade: Analisar o Risco, Mitigar o Risco e Detectar Ataques, de 25 a 40% cada. As três aparecem aqui: avaliar o risco de uma vulnerabilidade de rede, configurar um firewall e encontrar um ataque em um log.</p>`,
    cam: { target: [ST.net, 1.0, 0.4], az: -4, el: 34, dist: 60 }, lit: 'dmz', look: {}, scene: 'net',
    fig: "Uma sub-rede protegida entre dois firewalls",
  },
  {
    kicker: '3.1', title: "Envenenamento de ARP", sub: "um ataque on-path na rede local",
    body: `
      <p class="lede">O gateway padrão usa o <b>protocolo de resolução de endereços (ARP)</b> para montar uma tabela que associa cada endereço IP a um endereço MAC. Os quadros vão para o MAC que a tabela indicar.</p>
      <p>Em um ataque de <b>envenenamento de ARP</b>, o adversário envia pacotes ARP falsificados ao gateway padrão. Eles ligam o endereço IP do alvo ao endereço MAC do adversário, de modo que o dispositivo do adversário recebe o tráfego destinado ao alvo. Falsificar um endereço MAC desse jeito é <b>MAC spoofing</b>.</p>
      ${pre(["Endereço IP     Endereço MAC", `${A.gw.ip.padEnd(15)} ${A.gw.mac}`, `${A.target.ip.padEnd(15)} ${A.attacker.mac}`, `${A.attacker.ip.padEnd(15)} ${A.attacker.mac}`], { r: [2, 3] })}
      <p>Na figura (hipotética), ${A.forged} respostas forjadas dizem “${A.target.ip} is-at ${A.attacker.mac}”. A linha do gateway para o laptop agora guarda o MAC do adversário, então os quadros para ${A.target.ip} fazem um desvio pelo adversário, que guarda uma cópia e os repassa.</p>
      <p>Este é um <b>ataque on-path</b> (man-in-the-middle): o adversário se coloca no fluxo de dados entre duas partes, captura os dados dos dois lados e os copia ou altera antes de repassá-los. Cada parte acha que está falando diretamente com a outra.</p>
      <p>O sinal está na tabela: <b>dois endereços IP associados ao mesmo MAC</b>.</p>`,
    cam: { target: [ST.arp, 1.4, 0], az: -4, el: 22, dist: 50 }, lit: 'arpattacker', look: {}, scene: 'arp',
    fig: "Respostas forjadas reescrevem a tabela ARP",
  },
  {
    kicker: '3.1', title: "Inundação de MACs", sub: "forçando um switch a fazer broadcast",
    body: `
      <p class="lede">Um switch aprende qual endereço MAC está em qual porta e envia cada quadro por uma única porta. Sua tabela de endereços MAC tem tamanho fixo.</p>
      <p>Em um ataque de <b>MAC flooding</b>, o adversário envia ao switch muitos quadros Ethernet, cada um de um endereço MAC diferente. Na figura (hipotética), a tabela guarda ${F.cap} endereços. O adversário na porta ${F.port} envia ${F.fakes} quadros de endereços inventados, e as entradas verdadeiras são expulsas (${full.rows.filter(r => r.fake).length} de ${F.cap} linhas são falsas).</p>
      <p>O switch já não sabe onde está o PC 3. Quando o PC 1 envia um quadro ao PC 3, o switch recorre ao broadcast: o quadro sai por <b>todas</b> as portas, e o adversário recebe uma cópia.</p>
      <p>Com os quadros em broadcast, o adversário pode coletar todos eles, o que pode expor informações sensíveis. Isso é <b>eavesdropping</b> (escuta) ou <b>sniffing</b>: capturar dados em trânsito, registrando-os e copiando-os.</p>
      <p>Adversários que se conectam fisicamente a uma porta de dados aberta podem fazer isso, lançar ataques de DoS ou falsificar endereços MAC, a menos que a <b>segurança de porta</b> esteja ativada no switch (3.3).</p>`,
    cam: { target: [ST.flood, 1.8, 0], az: -6, el: 20, dist: 48 }, lit: 'flooder', look: { ps: 0 }, scene: 'flood',
    fig: "Uma tabela MAC lotada de endereços falsos",
  },
  {
    kicker: '3.1', title: "Envenenamento de DNS", sub: "um registro plantado, uma página de login falsa",
    body: `
      <p class="lede">Os navegadores perguntam a um servidor DNS o endereço IP de um nome. O registro que o servidor guardar é para onde o navegador vai.</p>
      <p>Em um ataque de <b>envenenamento de DNS</b>, o adversário se faz passar por um servidor de nomes autoritativo (NS) e planta um registro DNS falso em um servidor DNS. Os navegadores que pedem o nome são redirecionados para um site malicioso feito para roubar credenciais.</p>
      ${pre([`antes:   ${D.name}  A  ${D.real}`, `depois:  ${D.name}  A  ${D.fake}`], { r: [1] })}
      <p>Na figura (hipotética), a primeira visita chega ao site verdadeiro em ${D.real}. Então o adversário planta um registro apontando ${D.name} para ${D.fake}. A consulta seguinte devolve o endereço falso, e o usuário digita nome de usuário e senha em uma página parecida.</p>
      <p>Isso é <b>credential harvesting</b> (coleta de credenciais): os adversários montam um site de login falso que se parece com o verdadeiro, os usuários inserem credenciais reais, e os adversários as capturam e usam.</p>
      <p>O envenenamento de DNS é difícil de detectar. Um sinal está do lado do site verdadeiro: uma <b>queda brusca no tráfego</b>, sem outra explicação, do site da organização indica que os registros DNS devem ser examinados.</p>`,
    cam: { target: [ST.dns - 0.5, 1.4, 0], az: -4, el: 24, dist: 56 }, lit: 'fakesite', look: {}, scene: 'dns',
    fig: "Um registro DNS plantado",
  },
  {
    kicker: '3.1', title: "Ataques smurf e negação de serviço", sub: "uma requisição, uma resposta de cada dispositivo",
    body: `
      <p class="lede">Um ataque de <b>negação de serviço (DoS)</b> torna um sistema ou recurso indisponível para usuários autorizados. Um <b>ataque smurf</b> tenta fazer isso com requisições do Internet Control Message Protocol (ICMP).</p>
      <p>O adversário envia requisições ICMP com o endereço da <b>vítima</b> como origem, para o <b>endereço de broadcast</b> da rede. O gateway repassa cada requisição a todos os dispositivos da rede, e todos os dispositivos respondem à vítima.</p>
      ${pre([`ICMP echo-request  src ${Sm.victim}  dst ${Sm.bcast}`, `ICMP echo-request  src ${Sm.victim}  dst ${Sm.bcast}`, `ICMP echo-request  src ${Sm.victim}  dst ${Sm.bcast}`], { r: [0, 1, 2] })}
      <p>Na figura (hipotética), a rede ${Sm.net} tem ${Sm.hosts} dispositivos. Cada uma das ${Sm.sent} requisições do adversário vira ${Sm.hosts} respostas, então a vítima recebe ${Sm.sent} × ${Sm.hosts} = ${M.SMURF_REPLIES}. Em uma rede real com centenas de dispositivos, a enxurrada pode bloquear mensagens legítimas.</p>
      <p>Quando vários dispositivos atacam o mesmo alvo ao mesmo tempo, é um ataque de <b>negação de serviço distribuída (DDoS)</b>.</p>`,
    cam: { target: [ST.smurf + 0.6, 1.0, 0], az: -4, el: 30, dist: 60 }, lit: 'smurfadv', look: {}, scene: 'smurf',
    fig: "Um ataque smurf se espalha em leque",
  },
  {
    kicker: '3.1', title: "Como os adversários entram", sub: "firewalls, portas, sinais e movimento lateral",
    body: `
      <p class="lede">Cada vulnerabilidade de rede permite que um adversário roube, interrompa ou destrua a comunicação da rede.</p>
      <p><b>Firewalls ausentes ou mal configurados</b>: os adversários podem enviar tráfego malicioso para inundar a rede (DoS), mapear sua estrutura interna ou falsificar um dispositivo legítimo.</p>
      <p><b>Movimento lateral</b>: um adversário que comprometeu um dispositivo costuma usar esse acesso para comprometer outros dispositivos da rede local (LAN).</p>
      <p><b>Portas de dados abertas</b>: conectar-se a uma porta de switch dá acesso à LAN, a menos que a segurança de porta esteja ativada. Um adversário também pode ligar um ponto de acesso sem fio a uma porta aberta, criando um <b>ponto de acesso não autorizado</b> (rogue access point): acesso sem fio direto à LAN, talvez de fora do prédio, contornando todos os firewalls.</p>
      <p><b>Sinais que saem do prédio</b>: na figura (hipotética), o ponto de acesso alcança cerca de ${W.reach} m, e um intruso a ${M.WIFI_DOUT.toFixed(1)} m ouve seus beacon frames (SSID ${c(W.ssid)}, ${W.enc}). Dali o adversário pode descobrir coisas sobre a rede e tentar eavesdropping e ataques criptográficos, inclusive tentar quebrar a criptografia sem fio.</p>
      <p><b>Redes que não autenticam dispositivos e usuários</b> facilitam a entrada dos adversários e o ataque por dentro.</p>`,
    cam: { target: [ST.wifi + 1, 0.6, 0], az: -8, el: 48, dist: 52 }, lit: 'outsider', look: { secure: 0 }, scene: 'wifi',
    fig: "Um sinal vazando para fora e um ponto de acesso não autorizado",
  },
  {
    kicker: '3.1', title: "Risco das vulnerabilidades de rede", sub: "alto, moderado, baixo",
    body: `
      <p class="lede">As vulnerabilidades de rede podem permitir que adversários interceptem e alterem dados em trânsito, lancem ataques de DoS ou se movam lateralmente para sistemas mais sensíveis ou críticos: um risco para a confidencialidade, a integridade e a disponibilidade.</p>
      <p>O risco combina a probabilidade de uma exploração com a gravidade do seu impacto. Explorar uma vulnerabilidade de rede costuma exigir habilidade e conhecimento técnicos avançados, o que reduz a probabilidade. Os três exemplos do CED:</p>
      ${tbl(['risk', 'example', 'why'], M.RISKS.map(([lvl, ex, , , why]) => [lvl, ex, why]))}
      <p>Os riscos <b>altos</b> permitem que um adversário cause facilmente um impacto significativo, capturando tráfego, falsificando um dispositivo legítimo ou lançando um ataque de DoS. Os riscos <b>moderados</b> podem dar aos adversários informações sobre sistemas ou dispositivos da rede. Os riscos <b>baixos</b> seriam difíceis de explorar e provavelmente teriam impacto negativo mínimo.</p>
      <p>Os <b>scanners automáticos de vulnerabilidades</b> examinam redes, dispositivos e aplicações em busca de vulnerabilidades conhecidas e geram um relatório, muitas vezes com a gravidade de cada vulnerabilidade e recomendações de mitigação.</p>`,
    cam: { target: [ST.risk, 1.8, 0], az: -4, el: 16, dist: 44 }, lit: 'riskhigh', look: {}, scene: 'risk',
    fig: "Três vulnerabilidades de rede, em ordem de risco",
  },
  {
    kicker: '3.2', title: "Controles gerenciais", sub: "políticas de roteador, switch, VPN e rede sem fio",
    body: `
      <p class="lede">Uma política de segurança define o <b>padrão mínimo de configuração</b> para um tipo de equipamento de rede. São controles gerenciais.</p>
      ${tbl(['policy', "pode incluir"], [
        ["Segurança do roteador", "proibir contas de usuário locais (os logins passam por um servidor de autenticação aprovado); desativar serviços desnecessários, como o Telnet; exigir um firewall (possivelmente um dispositivo separado)"],
        ["Segurança do switch", "proibir contas de usuário locais; exigir segurança de porta; usar filtragem de MAC"],
        ['VPN', "quais papéis podem usar uma VPN para chegar à rede interna; requisitos de autenticação (um sistema de chave pública/privada ou MFA); sem split tunneling"],
        ["Segurança da rede sem fio", "autenticar por um protocolo de autenticação extensível (EAP) em um servidor aprovado; criptografar todo o tráfego sem fio com AES em um comprimento mínimo de chave; desativar os beacon frames"],
      ])}
      <p>Uma <b>rede privada virtual (VPN)</b> leva o tráfego de um funcionário remoto até a organização por um túnel criptografado. Com o <b>split tunneling</b> (túnel duplo), parte do tráfego do laptop vai direto para a internet, fora do túnel, como na segunda metade do ciclo da figura; a política de VPN proíbe isso.</p>`,
    cam: { target: [ST.vpn, 1.6, 0], az: -4, el: 26, dist: 56 }, lit: 'tunnel', look: {}, scene: 'vpn',
    fig: "Um túnel VPN e um split tunnel",
  },
  {
    kicker: '3.2', title: "Segurança da rede sem fio", sub: "configurando um ponto de acesso",
    body: `
      <p class="lede">O mesmo prédio de antes, com o ponto de acesso configurado. Cada ajuste abaixo é um que o CED menciona.</p>
      <p><b>Desativar os beacon frames.</b> Desligar a transmissão de beacons dificulta que os adversários encontrem a rede e conheçam suas propriedades básicas.</p>
      <p><b>Controlar a direção e a potência do sinal</b> para que ele não se estenda além do espaço que deve cobrir. Na figura, o alcance cai de ${W.reach} m para ${W.cut} m, dentro da parede mais próxima (a ${M.WIFI_WALL} m), e o intruso a ${M.WIFI_DOUT.toFixed(1)} m deixa de ouvi-lo.</p>
      <p><b>Ativar uma criptografia forte</b> para que os quadros sem fio interceptados não possam ser lidos. O WEP, o WPS e o WPA original têm vulnerabilidades conhecidas e são inseguros; o <b>WPA3</b> é atualmente o mais forte. A figura passa de ${W.enc} para ${W.strong}.</p>
      <p><b>Ativar a filtragem de MAC</b> para manter dispositivos não autorizados fora da rede e <b>exigir que os usuários se autentiquem</b> ao entrar.</p>`,
    cam: { target: [ST.wifi + 1, 0.6, 0], az: -8, el: 48, dist: 52 }, lit: 'wap', look: { secure: 1 }, scene: 'wifi',
    fig: "O sinal mantido dentro",
  },
  {
    kicker: '3.3', title: "Segmentação de rede", sub: "sub-redes, VLANs e sub-redes protegidas",
    body: `
      <p class="lede">A <b>segmentação de rede</b> divide uma rede em segmentos ou subredes menores e isoladas (<b>sub-redes</b>).</p>
      <p>Na figura, o malware do dispositivo 1 se espalha um dispositivo por vez. Na rede plana, ele alcança todos os ${M.SEG.n}. Dividida em ${M.SUBNETS.join(' and ')}, ele alcança só os ${M.exposed(true)} da própria sub-rede. Dividir uma rede isola o tráfego, de modo que um ataque a uma sub-rede não alcança os dispositivos de outra, e uma violação expõe menos dispositivos.</p>
      <p>Três técnicas:</p>
      <p>A <b>divisão em sub-redes</b> (subnetting) cria sub-redes com base no endereçamento IP.</p>
      <p>As <b>VLANs</b>: os switches podem separar logicamente dispositivos que estão fisicamente ligados aos mesmos switches centrais.</p>
      <p>Uma <b>sub-rede protegida</b> (screened subnet, zona desmilitarizada, DMZ), criada com zonas e regras de firewall, fica entre as redes públicas, como a internet, e a rede interna. Costuma ser uma zona de segurança mais baixa e guarda os recursos da organização voltados ao público, como o servidor web da primeira figura deste capítulo.</p>
      <p>Os segmentos podem ter políticas e controles diferentes: zonas de segurança mais altas e zonas de segurança mais baixas.</p>`,
    cam: { target: [ST.seg + 1, 0.6, 0], az: -4, el: 46, dist: 66 }, lit: 'segmented', look: {}, scene: 'seg',
    fig: "Uma violação em uma rede plana e em uma segmentada",
  },
  {
    kicker: '3.3', title: "Segurança de porta", sub: "um limite de endereços por porta do switch",
    body: `
      <p class="lede">A segurança de porta em um switch impede o MAC flooding ao limitar quantos endereços podem ser atribuídos a cada porta do switch.</p>
      <p>O mesmo switch e os mesmos ${F.fakes} quadros falsos da seção 3.1, agora com a segurança de porta definida para ${F.maxPerPort} endereços por porta. A porta ${F.port} aprende ${F.maxPerPort} e depois é fechada; o restante é descartado.</p>
      ${tbl(['', "linhas usadas", "linhas falsas", "O PC 3 ainda é conhecido?"], [
        ["sem segurança de porta", `${full.rows.length} of ${F.cap}`, full.rows.filter(r => r.fake).length, full.rows.some(r => r.nm === 'PC 3') ? 'yes' : "não: quadros inundados"],
        [`segurança de porta (${F.maxPerPort} por porta)`, `${safe.rows.length} of ${F.cap}`, safe.rows.filter(r => r.fake).length, safe.rows.some(r => r.nm === 'PC 3') ? "sim: entregue a uma só porta" : 'no'],
      ])}
      <p>A tabela nunca enche, então o quadro do PC 1 para o PC 3 vai só para a porta do PC 3. Uma política de segurança de switch (3.2) pode exigir a segurança de porta em todos os switches.</p>`,
    cam: { target: [ST.flood, 1.8, 0], az: -6, el: 20, dist: 48 }, lit: 'switch', look: { ps: 1 }, scene: 'flood',
    fig: "A segurança de porta fecha a porta do flooding",
  },
  {
    kicker: '3.4', title: "Tipos de firewall", sub: "stateless, stateful, de próxima geração",
    body: `
      <p class="lede">Um <b>firewall</b> permite ou nega o tráfego de rede que entra ou sai de uma rede. É um software, hospedado em um dispositivo próprio ou embutido em outro dispositivo, como um roteador.</p>
      <p>Um firewall <b>stateless</b> filtra pelo que está nos cabeçalhos dos pacotes: endereços IP, portas e protocolos.</p>
      <p>Um firewall <b>stateful</b> (filtragem dinâmica de pacotes) também acompanha o <b>estado das conexões</b> que passam por ele, então pode filtrar por regras ligadas à conexão: mais controle sobre o que entra e o que sai.</p>
      <p>Um <b>firewall de próxima geração (NGFW)</b> faz as duas coisas e acrescenta recursos avançados: prevenção de intrusões, inspeção profunda de pacotes e filtragem por tipo de aplicação.</p>
      ${tbl(["pacote (hipotético)", ...M.FW_TYPES.map(t => t[0])], M.FW_PKS.map(p => [esc(p.name), ...M.FW_TYPES.map((_, i) => (M.fwPass(i, p) ? 'passes' : "<b>descartado</b>"))]))}
      <p>Todos os pacotes da figura têm cabeçalhos que as regras permitem. Só o firewall stateful e o NGFW percebem que a resposta forjada não pertence a nenhuma conexão, e só o NGFW olha dentro da sessão permitida.</p>`,
    cam: { target: [ST.fw + 0.4, 0.8, 0], az: -4, el: 34, dist: 52 }, lit: 'ngfw', look: {}, scene: 'fw',
    fig: "Três firewalls, três pacotes",
  },
  {
    kicker: '3.4', title: "Listas de controle de acesso", sub: "verificadas em ordem; a primeira que coincide decide",
    body: `
      <p class="lede">Os administradores de rede escrevem uma <b>lista de controle de acesso (ACL)</b>: as regras que um firewall usa para permitir ou negar o tráfego de entrada e de saída.</p>
      <p>Uma regra típica indica a <b>direção</b> (entrada ou saída), o <b>critério</b> (endereços IP, porta lógica, serviço ou aplicação) e a <b>ação</b> (permitir ou negar). As regras são <b>verificadas em ordem</b>, e a primeira que coincide é executada.</p>
      ${pre(rules(M.ACL))}
      ${tbl(["pacote de entrada", "primeira correspondência", 'result'], M.ACL_PK.map((p, i) => [M.pkText(p), `rule ${M.ACL_HIT[i] + 1}`, M.ACL[M.ACL_HIT[i]].act]))}
      <p>${M.ACL_PK[1].from} quer a porta 443, que a regra 2 permite, mas a regra 1 coincide primeiro: todo o bloco dela, ${M.ACL[0].from}, é negado. A última regra nega tudo o que nenhuma regra anterior permitiu.</p>`,
    cam: { target: [ST.acl, 2.0, 0], az: -4, el: 16, dist: 50 }, lit: 'acltable', look: {}, scene: 'acl',
    fig: "Uma ACL lida de cima",
  },
  {
    kicker: '3.4', title: "Ordem das regras", sub: "as mesmas regras, um resultado diferente",
    body: `
      <p class="lede">As regras são aplicadas em ordem, então mudar a ordem de um conjunto de regras pode mudar qual tráfego é permitido ou negado.</p>
      <p>O exemplo do CED permite SSH e nega o restante do TCP de entrada:</p>
      ${pre(rules(M.ORDER[0]))}
      <p>Na ordem invertida, a regra de negação coincide primeiro e bloqueia <b>todo</b> o TCP de entrada, SSH incluído:</p>
      ${pre(rules(M.ORDER[1]))}
      ${tbl(['packet', "Ordem do CED", 'reversed'], M.ORDER_PK.map(p => [M.pkText(p), M.decide(M.ORDER[0], p), M.decide(M.ORDER[1], p)]))}
      <p>A regra prática que decorre disso: coloque as exceções específicas acima das regras amplas a que elas são exceção, e pense na precedência das prioridades de filtragem sempre que uma regra for adicionada.</p>`,
    cam: { target: [ST.order + 0.4, 2.2, 0], az: -4, el: 16, dist: 62 }, lit: 'order2', look: {}, scene: 'order',
    fig: "Duas regras, duas ordens",
  },
  {
    kicker: '3.4', title: "Posicionando e configurando firewalls", sub: "um firewall para cada segmento e cada entrada",
    body: `
      <p class="lede">Cada segmento de uma rede deve ter um firewall para controlar os dados que entram e saem dele, e o mesmo vale para cada ponto de entrada e de saída entre a rede interna e a internet pública.</p>
      <p>Os segmentos podem precisar de segurança diferente conforme os dados e serviços que têm, então o nível de segurança de cada firewall é definido de forma independente. Os requisitos dizem qual tráfego, de quais origens ou para quais destinos, é permitido ou negado; as regras então filtram por porta ou endereço IP de origem ou de destino, serviço, protocolo ou aplicação.</p>
      <p><b>Firewall A</b> (requisito hipotético: pessoas de fora podem chegar ao servidor web por HTTPS, e a mais nada):</p>
      ${pre(rules(M.FW_A))}
      <p><b>Firewall B</b> (só dispositivos da rede interna ${N.lan} podem chegar ao servidor de arquivos ${N.file}):</p>
      ${pre(rules(M.FW_B))}
      ${tbl(['packet', "decidido por", 'result'], M.NET_PK.map(k => [esc(k.name), `Firewall ${k.fw}, regra ${k.rule + 1}`, k.verdict]))}
      <p>Os próprios exemplos do CED se leem do mesmo jeito: “Allow inbound TCP port 22 from ALL” deixa entrar o SSH de qualquer lugar; “Deny inbound TCP port 80 from 192.168.1.0/24” bloqueia o tráfego web de 192.168.1.0 a 192.168.1.255.</p>`,
    cam: { target: [ST.net, 1.0, 0.4], az: -4, el: 46, dist: 62 }, lit: 'fwB', look: {}, scene: 'net',
    fig: "Dois firewalls, configurados de forma independente",
  },
  {
    kicker: '3.5', title: "Ferramentas automáticas de detecção", sub: "NIDS, NIPS e SIEM",
    body: `
      <p class="lede">As ferramentas automáticas de detecção analisam dados coletados da rede e de seus dispositivos (switches e roteadores, servidores, firewalls, computadores de usuários), muitas vezes reunidos em <b>arquivos de log</b>.</p>
      <p>Um <b>sistema de detecção de intrusões em rede (NIDS)</b> analisa esses dados para decidir se há atividade maliciosa na rede. Quando detecta um ataque, <b>gera um alerta</b>. Na figura, o NIDS observa uma cópia do tráfego: o pacote malicioso dispara um alerta, mas ainda chega ao servidor.</p>
      <p>Um <b>sistema de prevenção de intrusões em rede (NIPS)</b> faz a mesma análise e também pode <b>mitigar ou interromper</b> o ataque: fechando portas, bloqueando endereços IP ou MAC específicos ou rejeitando protocolos específicos. Na figura, ele fica no caminho e detém o pacote.</p>
      <p>Um sistema de <b>gerenciamento de informações e eventos de segurança (SIEM)</b> coleta e analisa dados de muitas fontes (firewalls, NIDS/NIPS, logs de dispositivos, logs de aplicações) para achar padrões que possam indicar um ataque, e emite um alerta. Os analistas de segurança investigam cada alerta para decidir se é uma ameaça real e depois seguem procedimentos operacionais padrão para resolvê-lo ou escalá-lo.</p>`,
    cam: { target: [ST.ids + 0.8, 0.8, 0], az: -4, el: 34, dist: 62 }, lit: 'nips', look: {}, scene: 'ids',
    fig: "Um NIDS alerta, um NIPS bloqueia",
  },
  {
    kicker: '3.5', title: "IA na detecção de ameaças", sub: "uma probabilidade e um limiar",
    body: `
      <p class="lede">Os computadores registram cada ação dos usuários, e firewalls, IDS, IPS e outros sensores registram todo o tráfego que passa por eles. Uma organização de porte médio registra milhões, até dezenas de milhões, de pontos de dados por dia: mais do que qualquer equipe humana consegue analisar.</p>
      <p>As equipes de detecção de ameaças criam algoritmos de IA que analisam grandes quantidades de dados e classificam padrões como maliciosos ou normais. Esses modelos são <b>probabilísticos</b>: informam uma porcentagem, a probabilidade de algo ser malicioso.</p>
      <p>Cada organização define o próprio <b>limiar</b> de probabilidade que dispara um alerta. Na figura (hipotética: ${M.AI.benign.length + M.AI.bad.length} eventos, ${M.AI.bad.length} deles ataques), o limiar varia de ${M.AI.lo}% a ${M.AI.hi}%:</p>
      ${tbl(['threshold', 'alerts', "alertas falsos", "ataques não detectados"], ai.map(([th, k]) => [`${th}%`, k.alerts, k.falseAlerts, k.missed]))}
      <p>Se for <b>alto demais</b>, ataques reais passam sem ser detectados. Se for <b>baixo demais</b>, a equipe de segurança fica soterrada de alertas falsos.</p>`,
    cam: { target: [ST.ai + 0.4, 1.9, 0], az: -2, el: 8, dist: 46 }, lit: 'threshold', look: {}, scene: 'ai',
    fig: "Pontuações diante de um limiar variável",
  },
  {
    kicker: '3.5', title: "Assinatura, anomalia ou híbrido", sub: "escolher um método de detecção e pesar seu impacto",
    body: `
      <p class="lede">A detecção <b>baseada em assinaturas</b> compara os dados com um banco de indicadores de comprometimento (IoCs) conhecidos, chamados de <b>assinaturas</b>. A detecção <b>baseada em anomalias</b> compara os dados com uma <b>linha de base</b> registrada em sistemas não comprometidos e alerta sobre tipos ou volumes de dados fora de uma faixa de tolerância.</p>
      <p>Na figura, o verificador de assinaturas pega o ataque conhecido (${M.SIG.pks[1][0]} está no banco dele), mas deixa passar o ataque novo: ainda não há assinatura. O gráfico de anomalias (hipotético, linha de base ±${M.ANOM.tol * 100}%) sinaliza as horas ${list(out.map(([i]) => i + 1))}, com ${list(out.map(([, v]) => v))} contra linhas de base de ${list(out.map(([i]) => M.ANOM.base[i]))}.</p>
      <p>Escolhendo um método, pelos critérios do CED:</p>
      ${tbl(['criterion', "indica"], [
        ["alto volume de tráfego", "assinatura: mais eficiente, roda mais rápido"],
        ["padrões de tráfego consistentes", "anomalia: depende deles"],
        ["dados ou serviços sensíveis ou críticos", "híbrido: os dois métodos combinados"],
        ["ataques novos prováveis", "anomalia (assinaturas não detectam um ataque novo), quando o híbrido custa caro demais"],
      ])}
      <p>Pesando o impacto: <b>velocidade</b>, a assinatura é mais rápida, então a resposta é mais rápida. <b>Custo</b>: a anomalia exige hardware mais caro, e o híbrido é o mais caro. <b>Falsos positivos</b>: a assinatura quase não tem; anomalia e híbrido têm mais, o que desperdiça tempo e leva à <b>fadiga de alertas</b>, em que os respondentes presumem que os alertas são falsos antes de investigar. <b>Falsos negativos</b>: os sistemas de assinatura são mais fáceis de contornar, e um ataque não detectado pode levar a perda, dano, interrupção ou destruição. Os bancos de assinaturas precisam ser mantidos atualizados com os IoCs mais recentes.</p>`,
    cam: { target: [ST.sig - 0.5, 2.0, 0], az: -2, el: 14, dist: 66 }, lit: 'sigdb', look: {}, scene: 'sig',
    fig: "Um ataque conhecido detectado, um novo não detectado",
  },
  {
    kicker: '3.5', title: "Indicadores nos logs", sub: "o que cada ataque a redes deixa para trás",
    body: `
      <p class="lede">Os IoCs de rede aparecem no tráfego de rede, muitas vezes em arquivos de captura de pacotes: nos endereços IP de origem e de destino, nas portas e nos protocolos.</p>
      ${pre(M.LOG.map(([t, l], i) => `${String(i + 1).padStart(2)}  ${t}  ${l}`), { r: M.IOC.flatMap(([ls]) => ls) })}
      ${tbl(['lines', 'indicator'], M.IOC.map(([ls, what]) => [ls.map(i => i + 1).join(', '), esc(what)]))}
      <p>Os IoCs de rede do CED: conexões com endereços IP maliciosos conhecidos; <b>varreduras de rede não autorizadas</b> (linhas ${M.IOC[0][0].map(i => i + 1).join(', ')}: portas ${M.SCAN_PORTS.join(', ')} de uma só origem em segundos); picos ou lentidões incomuns no tráfego; e <b>tráfego com porta e aplicação incompatíveis</b>.</p>
      ${tbl(['attack', "como é detectado"], [
        ["evil twin", "varrer regularmente em busca de SSIDs que pareçam suspeitos ou semelhantes aos legítimos locais; localizar e desativar o ponto de acesso por triangulação de sinal"],
        ['jamming', "nenhum dispositivo sem fio em um mesmo espaço físico consegue se conectar; varrer em busca de ruído eletromagnético (EM) na faixa sem fio"],
        ["Envenenamento de ARP", "mensagens ARP incomuns, sobretudo endereços MAC duplicados; verificar a tabela ARP do gateway padrão"],
        ["Inundação de MACs", "um aumento inesperado de quadros Ethernet com endereços MAC diferentes; verificar a tabela MAC do switch"],
        ["Envenenamento de DNS", "difícil de detectar; uma queda brusca e sem explicação no tráfego do site indica que é preciso examinar os registros DNS"],
        ['smurf', "um aumento repentino de requisições ICMP enviadas ao endereço de broadcast"],
      ])}`,
    cam: { target: [ST.log - 0.6, 2.4, 0], az: -2, el: 6, dist: 56 }, lit: 'netlog', look: {}, scene: 'log',
    fig: "Um log de rede, indicador por indicador",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  inet: { text: "A internet pública: clientes e adversários, sem distinção (endereços hipotéticos).", facts: () => [['customer', N.customer], ['adversary', N.attacker]] },
  fwA: { text: "O Firewall A, entre a internet e a sub-rede protegida: só o HTTPS para o servidor web entra.", facts: () => rules(M.FW_A).map((r, i) => [`rule ${i + 1}`, esc(r.replace(/^Rule \d+: /, ''))]) },
  dmz: { text: "A sub-rede protegida (DMZ): atrás de um firewall, mas ainda acessível de fora. Guarda o servidor web voltado ao público, separado da rede interna.", facts: () => [["servidor web", N.web], ['zone', "segurança menor"]] },
  fwB: { text: "O Firewall B, na frente da LAN: mais rígido. Nada que comece fora da LAN chega ao servidor de arquivos, nem mesmo da sub-rede protegida.", facts: () => rules(M.FW_B).map((r, i) => [`rule ${i + 1}`, esc(r.replace(/^Rule \d+: /, ''))]) },
  lan: { text: "A LAN interna: os computadores dos funcionários e o servidor de arquivos com registros sensíveis.", facts: () => [['network', N.lan], ["servidor de arquivos", N.file]] },
  netpk: { text: "Cada pacote é verificado por cada firewall que encontra; vale a primeira regra que coincide.", facts: s => { const k = M.NET_PK[M.netAt(at(s, 'net')).k]; return [['packet', esc(k.name)], ['result', `${k.verdict} no Firewall ${k.fw}, regra ${k.rule + 1}`]]; } },
  gateway: { text: "O gateway padrão e sua tabela ARP: cada endereço IP associado a um endereço MAC.", facts: s => [["linha do laptop", M.arpMac(at(s, 'arp'))]] },
  arplan: { text: "A LAN: um switch liga o gateway, o laptop e o dispositivo do adversário.", facts: () => [['laptop', `${A.target.ip} · ${A.target.mac}`]] },
  arpattacker: { text: "O adversário envia respostas ARP falsificadas ligando o IP do laptop ao próprio MAC (MAC spoofing), depois copia os quadros e os repassa: um ataque on-path.", facts: s => [['adversary', `${A.attacker.ip} · ${A.attacker.mac}`], ["cópias guardadas", M.arpCopied(at(s, 'arp'))]] },
  arpframes: { text: "Os quadros para o laptop. Cada um vai para o MAC que a tabela do gateway indica quando ele sai.", facts: s => [["a tabela diz", M.arpMac(at(s, 'arp'))]] },
  switch: { text: `O switch e sua tabela de endereços MAC (${F.cap} linhas nesta figura). Com a segurança de porta, uma porta aprende no máximo ${F.maxPerPort} endereços e depois é fechada.`, facts: s => { const t = M.macTable(at(s, 'flood'), false); return [["linhas usadas", `${t.rows.length} of ${F.cap}`], ["linhas falsas", t.rows.filter(r => r.fake).length]]; } },
  floodpcs: { text: "Três dispositivos legítimos, cada um em sua porta.", facts: () => F.legit.map(([nm, mac, p]) => [`${nm} · porta ${p}`, mac]) },
  flooder: { text: `O adversário na porta ${F.port}: quadro após quadro, cada um de um endereço MAC inventado diferente.`, facts: s => [["quadros falsos enviados", M.macTable(at(s, 'flood'), false).sent]] },
  floodframe: { text: "O quadro do PC 1 para o PC 3: vai para uma só porta se o switch sabe onde está o PC 3, e sai por todas as portas se não sabe.", facts: () => [["sem segurança de porta", 'broadcast'], ["com segurança de porta", "só o PC 3"]] },
  browser: { text: "O laptop do usuário pergunta ao servidor DNS o endereço do nome e depois visita o que voltar.", facts: () => [['name', D.name]] },
  resolver: { text: "O servidor DNS responde a partir dos registros em cache.", facts: s => [['record', M.dnsAt(at(s, 'dns')).poisoned ? D.fake : D.real]] },
  realsite: { text: "O site verdadeiro. Depois do envenenamento, seu tráfego cai: um sinal para examinar os registros DNS.", facts: () => [['address', D.real]] },
  fakesite: { text: "O site parecido: uma página de login falsa que captura as credenciais que os usuários digitam (credential harvesting).", facts: () => [['address', D.fake]] },
  dnsadv: { text: "O adversário se passa por um servidor de nomes autoritativo e planta um registro falso.", facts: () => [['planted', `${D.name} → ${D.fake}`]] },
  smurfadv: { text: "O adversário envia requisições ICMP ao endereço de broadcast, com o endereço da vítima como origem.", facts: () => [['requests', Sm.sent], ['to', Sm.bcast]] },
  smurfgw: { text: "O gateway repassa cada requisição ao endereço de broadcast para todos os dispositivos da rede.", facts: () => [['devices', Sm.hosts]] },
  smurflan: { text: "Todo dispositivo responde à requisição, ao endereço de onde ela veio: o da vítima.", facts: () => [['network', Sm.net]] },
  victim: { text: "A vítima recebe respostas que nunca pediu, o bastante para bloquear mensagens legítimas: uma negação de serviço.", facts: s => [['replies', `${M.smurfAt(at(s, 'smurf')).replies} of ${M.SMURF_REPLIES}`]] },
  building: { text: "O espaço físico que a rede sem fio deve cobrir.", facts: () => [["parede mais próxima do ponto de acesso", `${M.WIFI_WALL} m`]] },
  wap: { text: "O ponto de acesso sem fio. Configurado: beacon frames desligados, potência reduzida, WPA3, filtragem de MAC e autenticação.", facts: () => [["alcance antes", `${W.reach} m`], ["alcance depois", `${W.cut} m`]] },
  outsider: { text: "Um adversário fora do prédio, captando os beacon frames: SSID e protocolo de criptografia.", facts: () => [['distance', `${M.WIFI_DOUT.toFixed(1)} m`], ["ouve, antes", M.hearsOutside(false) ? 'yes' : 'no'], ["ouve, depois", M.hearsOutside(true) ? 'yes' : 'no']] },
  rogue: { text: "Um ponto de acesso não autorizado ligado a uma porta de rede aberta: acesso sem fio à LAN que contorna os firewalls.", facts: () => [['defense', "segurança de porta, filtragem de MAC"]] },
  riskhigh: { text: M.RISKS[0][1] + '.', facts: () => [['risk', 'high'], ['why', M.RISKS[0][4]]] },
  riskmod: { text: M.RISKS[1][1] + '.', facts: () => [['risk', 'moderate'], ['why', M.RISKS[1][4]]] },
  risklow: { text: M.RISKS[2][1] + '.', facts: () => [['risk', 'low'], ['why', M.RISKS[2][4]]] },
  remote: { text: "O laptop de um funcionário remoto, em uma rede que a organização não controla.", facts: () => [['authentication', "MFA ou um par de chaves"]] },
  vinet: { text: "A internet pública entre o laptop e o escritório.", facts: () => [["tráfego fora do túnel", 'unprotected']] },
  tunnel: { text: "O túnel VPN: o tráfego do laptop, criptografado, até o gateway VPN do escritório.", facts: () => [['gateway', M.VPN.office]] },
  office: { text: "A rede do escritório, alcançada só pelo gateway VPN.", facts: () => [['gateway', M.VPN.office]] },
  splitsite: { text: "Um site público. Com split tunneling, o laptop o alcança diretamente, fora do túnel.", facts: s => [["split tunneling", M.vpnAt(at(s, 'vpn')).split > 0.5 ? "ligado (proibido)" : 'off']] },
  vpnpolicy: { text: "A política de VPN: quem pode usar a VPN, como se autentica, e sem split tunneling.", facts: () => [['kind', "controle gerencial"]] },
  flat: { text: "Uma rede plana: todo dispositivo alcançável a partir de todos os outros.", facts: s => [['infected', `${M.infectedAt(at(s, 'seg'), false)} of ${M.SEG.n}`]] },
  segmented: { text: "Os mesmos dispositivos em duas sub-redes, com um firewall entre elas: a violação fica em uma.", facts: s => [['infected', `${M.infectedAt(at(s, 'seg'), true)} of ${M.SEG.n}`], ['subnets', M.SUBNETS.join(', ')]] },
  fwpk: { text: "O mesmo pacote enviado aos três firewalls.", facts: s => { const p = M.FW_PKS[M.fwAt(at(s, 'fw')).k]; return [['packet', esc(p.name)], ["cabeçalhos permitidos", p.header ? 'yes' : 'no'], ["dentro de uma conexão", p.state ? 'yes' : 'no'], ["conteúdo limpo", p.clean ? 'yes' : 'no']]; } },
  stateless: { text: "Um firewall stateless: filtra pelos cabeçalhos dos pacotes (endereços IP, portas, protocolos).", facts: () => [["olha", M.FW_TYPES[0][1]]] },
  stateful: { text: "Um firewall stateful (filtragem dinâmica de pacotes): também acompanha o estado de cada conexão.", facts: () => [["olha", M.FW_TYPES[1][1]]] },
  ngfw: { text: "Um firewall de próxima geração: filtragem stateless e stateful, mais prevenção de intrusões, inspeção profunda de pacotes e filtragem por aplicação.", facts: () => [["olha", M.FW_TYPES[2][1]]] },
  acltable: { text: "A ACL, verificada de cima para baixo. A primeira regra que coincide é executada; a última nega todo o resto.", facts: s => { const a = M.aclAt(at(s, 'acl')); return [['packet', M.pkText(M.ACL_PK[a.k])], ["primeira correspondência", `regra ${a.hit + 1}: ${M.ACL[a.hit].act}`]]; } },
  aclwall: { text: "O firewall na frente do servidor web.", facts: () => [['rules', M.ACL.length]] },
  aclpk: { text: "Os pacotes de entrada, um de cada vez.", facts: s => [['packet', M.pkText(M.ACL_PK[M.aclAt(at(s, 'acl')).k])]] },
  order1: { text: "A ordem do CED: permitir SSH, depois negar o restante do TCP de entrada.", facts: () => M.ORDER_PK.map(p => [M.pkText(p), M.decide(M.ORDER[0], p)]) },
  order2: { text: "Invertida: a regra de negação coincide primeiro com todo pacote TCP, SSH incluído.", facts: () => M.ORDER_PK.map(p => [M.pkText(p), M.decide(M.ORDER[1], p)]) },
  nids: { text: "Um NIDS analisa uma cópia do tráfego e gera um alerta. Ele não detém o ataque.", facts: () => [['response', 'alert']] },
  nips: { text: "Um NIPS fica no caminho: pode fechar portas, bloquear endereços IP ou MAC ou rejeitar protocolos.", facts: () => [['response', 'block']] },
  siem: { text: "Um SIEM coleta e analisa dados de muitas fontes para achar padrões de ataque; os analistas investigam seus alertas.", facts: () => [['sources', M.LOG_SOURCES.join(', ')]] },
  aiplot: { text: "Eventos pontuados por um modelo de IA: a probabilidade de cada um ser malicioso (hipotético).", facts: () => [["eventos normais", M.AI.benign.length], ['attacks', M.AI.bad.length]] },
  threshold: { text: "O limiar de alerta: eventos com pontuação igual ou acima dele disparam um alerta.", facts: s => { const th = M.aiThreshold(at(s, 'ai')), k = M.aiCounts(th); return [['threshold', `${Math.round(th)}%`], ["alertas falsos", k.falseAlerts], ["ataques não detectados", k.missed]]; } },
  sigdb: { text: "Detecção por assinaturas: rápida, quase sem falsos positivos, mas cega a um ataque novo até que sua assinatura seja adicionada.", facts: () => [['signatures', M.SIG.db.join(', ')]] },
  anomaly: { text: `Detecção por anomalias: o tráfego contra uma linha de base registrada em sistemas limpos, com tolerância de ±${M.ANOM.tol * 100}%.`, facts: () => [["horas fora", out.map(([i]) => i + 1).join(', ')]] },
  netlog: { text: "Um log de rede (hipotético). Cada grupo de linhas vermelhas é um indicador.", facts: s => [['indicator', esc(M.IOC[M.logAt(at(s, 'log')).k][1])]] },
};
