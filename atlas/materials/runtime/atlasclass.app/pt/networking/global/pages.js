// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, address and line of output comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const C = s => `<code>${esc(s)}</code>`;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const arrow = p => p.join(' → ');
const N = M.NAT, B6 = M.V6, E6 = M.V6EX;
const hopTrans = M.ROUTE0.length - 1, G_R = M.NET_R;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Gerenciando nossas conexões globais", sub: "protocolos, roteamento e defesa de uma rede grande",
    body: `
      <p class="lede">Um pagamento com cartão no caixa de um mercado não fica na loja. Ele sai pelo gateway da loja, atravessa roteadores operados por provedores de acesso à Internet e chega a um servidor de pagamento; a aprovação volta pelo mesmo caminho.</p>
      <p>Na figura (uma loja hipotética), o pedido faz ${hopTrans} saltos: ${arrow(['checkout', 'gateway', "roteador do ISP", "roteador do ISP", "servidor de pagamento"])}. Se qualquer parte desse caminho falhar, o caixa deixa de aceitar cartões.</p>
      <p>Este capítulo é a Unidade 4 do AP Networking, <b>Gerenciando nossas conexões globais</b>, a última das quatro unidades do curso. As Unidades 1 a 3 partem de um único dispositivo, passam por uma rede doméstica ou de pequeno escritório compartilhada e chegam a uma rede local com muitos dispositivos; a Unidade 4 liga essas redes ao resto do mundo.</p>
      <p>Ela cobre o que acontece quando as redes quebram ou falham (4.1), os protocolos e os modelos OSI e TCP/IP (4.2), a linha de comando e a transferência segura de arquivos (4.3), como os dados viajam entre redes (4.4), o monitoramento e a defesa de uma rede grande (4.5) e o projeto para confiabilidade e crescimento com IPv6 e redundância (4.6).</p>`,
    cam: { target: [ST.open - 0.2, 0, 0.2], az: -6, el: 36, dist: 46 }, lit: 'pay0', look: {}, scene: 'open',
    fig: "Um pagamento atravessa a Internet",
  },
  {
    kicker: '4.1', title: "A tríade CIA", sub: "confidencialidade, integridade, disponibilidade",
    body: `
      <p class="lede">Confidencialidade, integridade e disponibilidade são a base de uma comunicação de rede segura e confiável e, juntas, formam a <b>tríade CIA</b>.</p>
      <p><b>Confidencialidade</b> significa que ${M.CIA[0].means}. <b>Integridade</b> significa que ${M.CIA[1].means}. <b>Disponibilidade</b> significa que ${M.CIA[2].means}.</p>
      ${tbl(["quando isso é comprometido", "evidências da violação"], M.CIA.map(c => [`<b>${c.name}</b>`, c.signs.join('; ')]))}
      <p>As violações da tríade costumam ocorrer <b>juntas</b>, com impacto maior. Na figura, cada pilar falha por vez e depois os três ao mesmo tempo. No mercado do cenário da unidade, preços errados e itens fantasmas em falta no estoque são integridade; pagamentos instáveis são disponibilidade; números de cartões vistos saindo da rede seriam confidencialidade.</p>
      <p>Descobrir todo o alcance de um incidente significa investigar o que aconteceu, quem foi afetado e como os dados ou serviços foram impactados, revisando ${list(M.INVESTIGATE)}.</p>`,
    cam: { target: [ST.cia, 2.4, 0], az: -4, el: 12, dist: 38 }, lit: 'conf', look: {}, scene: 'cia',
    fig: "A tríade CIA",
  },
  {
    kicker: '4.1', title: "Quando a conectividade falha", sub: "o momento, o sistema e o longo prazo",
    body: `
      <p class="lede">A conectividade de rede sustenta tarefas essenciais: comunicação, acesso a dados e prestação de serviços. Quando ela é instável, usuários e funcionários podem perder o acesso a sistemas essenciais, o que causa atrasos, erros ou perda de produtividade.</p>
      <p>O impacto depende do <b>momento</b> da interrupção e do <b>tipo de sistema</b> afetado. A figura mostra o sábado de uma loja hipotética, com ${M.TX_DAY} pagamentos com cartão das ${M.clock(M.HOURS.from)} às ${M.clock(M.HOURS.from + M.HOURS.tx.length)}. A mesma queda de ${M.OUT.len} horas custa ${M.MISS_PEAK} pagamentos no pico do fim da manhã (${M.clock(M.OUT.peak)}–${M.clock(M.OUT.peak + M.OUT.len)}), mas ${M.MISS_LOW} no fim de tarde tranquilo (${M.clock(M.OUT.low)}–${M.clock(M.OUT.low + M.OUT.len)}): quedas durante os picos de atividade causam impactos maiores do que as de períodos de pouco uso.</p>
      <p>Em <b>infraestruturas críticas</b>, como resposta a emergências, energia ou água, uma interrupção em qualquer momento pode ter consequências graves. Em setores como a cadeia de abastecimento de alimentos, a saúde e as forças armadas, interrupções de conectividade podem causar consequências sérias para o funcionamento ou para a segurança pública.</p>
      <p>Quedas prolongadas ou repetidas têm consequências de <b>longo prazo</b>: prejuízo financeiro por transações perdidas ou menor produtividade; dano à reputação que afasta clientes ou investidores; e perda de confiança do público, especialmente em instituições públicas e serviços críticos.</p>`,
    cam: { target: [ST.outage, 0.9, 0], az: -3, el: 6, dist: 34 }, lit: 'outwin', look: {}, scene: 'outage',
    fig: "Uma queda, dois horários do dia",
  },
  {
    kicker: '4.2', title: "Protocolos que encontram o destino", sub: "MAC e ARP, IP, DHCP, DNS",
    body: `
      <p class="lede">Os <b>protocolos de rede</b> definem regras que garantem que os dados sejam reconhecidos e tratados corretamente durante a transmissão. Alguns identificam dispositivos e redes, para que os dados sejam direcionados ao destino correto.</p>
      ${tbl(["protocolo ou endereço", "o que faz"], [["endereço MAC e ARP", "identificam dispositivos em uma rede local"], ["endereço IP", "identifica dispositivos locais e remotos"], ['DHCP', "atribui endereços IP automaticamente aos dispositivos"], ['DNS', "traduz nomes de domínio em endereços IP"]])}
      <p>A figura acompanha um notebook entrando em uma rede. <b>DHCP</b>: ele pede um endereço, e o servidor DHCP (aqui, o roteador gateway) atribui ${M.DHCP.ip}, com uma máscara ${M.DHCP.mask}, um gateway ${M.DHCP.gw} e um servidor DNS.</p>
      <p><b>DNS</b>: o usuário digita ${M.DNS.name}; o notebook pergunta a um servidor DNS, que responde com um dos endereços IP públicos do Google, como ${M.DNS.ip} (o exemplo do documento do curso). Os nomes são para as pessoas; a rede roteia pelo endereço.</p>
      <p><b>ARP</b>: para entregar um quadro ao gateway, o notebook precisa do endereço MAC do gateway. Ele envia um broadcast “quem tem ${M.DHCP.gw}?” a todos os dispositivos da rede local, e o gateway responde com ${M.MAC.gw}.</p>`,
    cam: { target: [ST.address - 0.8, 1.2, -1.4], az: -6, el: 30, dist: 54 }, lit: 'asks', look: {}, scene: 'address',
    fig: "DHCP, DNS e ARP",
  },
  {
    kicker: '4.2', title: "Protocolos que empacotam e entregam", sub: "ICMP, TCP e UDP; arquivos, web e e-mail",
    body: `
      <p class="lede">Outros protocolos definem como os dados são empacotados e verificados.</p>
      <p>O <b>ICMP</b> informa o tempo de transmissão e os erros durante a transmissão de dados; ferramentas como <b>ping</b> e <b>traceroute</b> o utilizam.</p>
      <p>O <b>TCP</b> (Transmission Control Protocol) é <b>orientado a conexão</b>: ele acompanha as confirmações e reenvia os dados que faltam. É usado quando a transmissão completa e exata é essencial. O <b>UDP</b> (User Datagram Protocol) é <b>sem conexão</b>: é usado quando a velocidade importa mais que a exatidão, como em streaming ou jogos online.</p>
      <p>Na figura, as duas faixas perdem a peça ${M.TU.lost + 1} de ${M.TU.n}. O TCP não recebe confirmação dela e a envia de novo; chegam todas as ${M.TU.n}. O UDP não devolve nada e não reenvia nada: chegam ${M.TU.n - 1} de ${M.TU.n}, mais cedo.</p>
      <p>Outros protocolos ainda permitem que os usuários interajam com conteúdos e serviços, definindo como os dados são solicitados, enviados e recebidos:</p>
      ${tbl(['protocol', "usado para", 'port'], M.SERVICES)}`,
    cam: { target: [ST.proto - 0.2, 0.3, 0.2], az: -4, el: 36, dist: 44 }, lit: 'tcp', look: {}, scene: 'proto',
    fig: "o TCP reenvia; o UDP não",
  },
  {
    kicker: '4.2', title: "Os modelos OSI e TCP/IP", sub: "camadas e como os dados são chamados em cada uma",
    body: `
      <p class="lede">Os modelos <b>OSI</b> (Open Systems Interconnection) e <b>TCP/IP</b> descrevem como os computadores se comunicam em uma rede e oferecem uma linguagem comum para dispositivos, protocolos e dados de rede.</p>
      <p>O modelo OSI organiza os protocolos em sete camadas por função. Elas correspondem às quatro camadas do TCP/IP: OSI 1–2 ao acesso à rede, 3 à internet, 4 ao transporte e 5–7, muitas vezes chamadas de <b>camadas superiores</b>, à aplicação.</p>
      ${tbl(["camada OSI", 'includes', 'PDU', "camada TCP/IP"], M.OSI.map(([n, nm, pdu, has]) => [`${n} · ${nm}`, n >= 5 ? "camadas superiores: protocolos de aplicação, como DNS e HTTPS" : has, pdu, M.tcpipOf(n)]))}
      <p>Uma <b>unidade de dados de protocolo</b> (PDU) é uma única unidade de informação enviada por uma rede: os dados mais as informações de protocolo necessárias para enviá-los. Ela muda a cada camada, conforme é <b>encapsulada</b> com mais informações. Na figura, os dados (em vermelho) descem pela pilha do emissor: um cabeçalho de transporte forma um <b>segmento</b>, um cabeçalho de rede forma um <b>pacote</b>, um cabeçalho e um final de enlace de dados formam um <b>quadro</b>, e a camada física o envia como <b>bits</b>. A camada de acesso à rede do TCP/IP abrange bits e quadros.</p>`,
    cam: { target: [ST.osi - 0.2, 2.3, 0.4], az: -6, el: 12, dist: 38 }, lit: 'pdu', look: {}, scene: 'osi',
    fig: "Descendo a pilha: encapsulamento",
  },
  {
    kicker: '4.2', title: "Solução de problemas camada por camada", sub: "de baixo para cima, de cima para baixo, do meio para fora",
    body: `
      <p class="lede">As camadas dos modelos OSI e TCP/IP podem estruturar a solução de problemas. Usar o modelo isola um problema em uma camada, um problema de cabo na camada física ou um problema de firewall na camada de transporte, e indica por onde começar e o que verificar em seguida.</p>
      ${tbl(['layer', 'includes'], M.TLAYERS.map(([a, b]) => [a, b]))}
      <p>A abordagem a seguir depende dos sintomas:</p>
      ${tbl(['approach', 'starts'], M.APPROACH.map(([a, b]) => [a, b]))}
      <p>Na figura, a falha é uma regra de firewall, na camada de transporte. A abordagem de baixo para cima verifica ${M.checksTo(M.APPROACH[0][2])} camadas para chegar a ela; de cima para baixo e do meio para fora, ${M.checksTo(M.APPROACH[1][2])} cada uma. Se o cabo estivesse desconectado, a de baixo para cima o teria encontrado primeiro. Uma luz de enlace apagada sugere começar por baixo; um aplicativo falhando enquanto os outros funcionam sugere começar por cima.</p>`,
    cam: { target: [ST.trouble + 1.0, 2.2, 0], az: -4, el: 12, dist: 36 }, lit: 'checker', look: {}, scene: 'trouble',
    fig: "Três caminhos pelas camadas",
  },
  {
    kicker: '4.3', title: "A linha de comando", sub: "caminhos, prompts e o diretório de trabalho",
    body: `
      <p class="lede">Uma <b>GUI</b> pode ser mais intuitiva, mas uma <b>CLI</b> (interface de linha de comando) facilita automatizar e repetir tarefas. Muitos dispositivos têm apenas uma CLI: ela ocupa menos espaço e usa menos poder de processamento que uma GUI, deixando mais para as tarefas, os aplicativos e o armazenamento do usuário.</p>
      <p>No <b>Linux</b>, um local começa pelo diretório raiz, ${C('/')}, seguido dos nomes dos diretórios aninhados. Em ${C('/home/user/Desktop')}, home é um diretório dentro do diretório raiz, user está em home e Desktop está em user. Muitos shells mostram o prompt com um cifrão, ${C('$')}; o til, ${C('~')}, representa o diretório pessoal do usuário atual:</p>
      ${pre([`${M.prompt('/home/user/Desktop')}`, `${M.prompt(M.HOME)}`])}
      <p>O primeiro está pronto para receber comandos em Desktop; o segundo, no diretório pessoal do usuário. O <b>Prompt de Comando</b>, a CLI proprietária do Windows, começa o caminho com a letra de uma unidade, como em ${C(M.WIN.path)}, e está pronto quando mostra um sinal de maior: ${C(M.WIN.prompt)}.</p>
      <p>Um <b>caminho absoluto</b> começa na raiz (${C('/home/user/Desktop')}); um <b>caminho relativo</b> começa no diretório de trabalho: a partir de ${C(M.HOME)}, o caminho relativo ${C("Desktop")} significa ${C('/home/user/Desktop')}. Na figura, o diretório de trabalho (em vermelho) muda conforme a sessão avança.</p>`,
    cam: { target: [ST.cli + 0.4, 1.9, 0], az: -2, el: 6, dist: 46 }, lit: 'cwd', look: {}, scene: 'cli',
    fig: "Um sistema de arquivos e uma sessão",
  },
  {
    kicker: '4.3', title: "Comandos, opções e argumentos", sub: "cd, ls, dir, pwd, help e man",
    body: `
      <p class="lede">Os comandos da CLI seguem uma única sintaxe: <b>comando</b>, <b>opções</b>, <b>argumentos</b>. O comando é o programa a executar; as opções (também chamadas de switches ou flags, muitas vezes iniciadas por um hífen) mudam como ele funciona ou o que ele exibe; os argumentos indicam sobre o que ele atua, como um arquivo ou caminho.</p>
      ${tbl(['command', "o que faz"], [[C('ls'), "lista o diretório de trabalho, sem os arquivos ocultos"], [C("ls -a"), "lista tudo, inclusive arquivos e diretórios ocultos"], [C("ls user1"), "lista o diretório user1, sem os arquivos ocultos"], [C("ls -a user1"), "lista user1, inclusive os arquivos ocultos"]])}
      <p>Para se movimentar: ${C('cd')} muda o diretório de trabalho, ${C('ls')} lista um diretório (Mac/Linux), ${C('dir')} exibe um diretório (Windows) e ${C('pwd')} mostra o diretório de trabalho (Mac/Linux). Com ${C('cd')}:</p>
      ${tbl(['command', "vai para"], [[C("cd subdirectory_name"), "um subdiretório do local atual"], [C("cd .."), "um passo em direção ao diretório raiz"], [C("cd ~"), "o diretório pessoal (home)"], [C("cd /"), "o diretório raiz"]])}
      <p>A sessão da figura executa ${list(M.SESSION.map(s => C(s.c)))}. Nomes que começam com um ponto, como ${C('.bashrc')}, são ocultos: só aparecem com ${C('-a')}.</p>
      <p>${C('help')} dá uma visão geral de um comando; ${C('man')} dá sua documentação detalhada, com todas as opções e seu uso.</p>`,
    cam: { target: [ST.cli + 4.6, 2.2, 0], az: -2, el: 6, dist: 28 }, lit: 'term', look: {}, scene: 'cli',
    fig: "Uma sessão, comando a comando",
  },
  {
    kicker: '4.3', title: "Transferência segura de arquivos", sub: "SSH e SFTP",
    body: `
      <p class="lede">O <b>SSH</b> (Secure Shell) é um protocolo usado na CLI para se conectar com segurança a sistemas remotos. Ele criptografa todos os dados trocados entre o usuário e o dispositivo remoto.</p>
      <p>O <b>SFTP</b> (Secure File Transfer Protocol) transfere arquivos entre dispositivos. Ele usa o SSH para a conexão, então todos os dados, inclusive as credenciais de login, são criptografados no caminho. O SSH e o SFTP usam ambos a <b>porta ${M.SFTP.port}</b>.</p>
      <p>Uma sessão começa com ${C("sftp <remote_username>@<remote_hostname_or_IP_address>")}. Para acessar o usuário ${M.SFTP.user} em ${M.SFTP.host} (o exemplo do documento do curso):</p>
      ${pre(M.SFTP_LINES.map(([, l]) => l))}
      <p>Em seguida, o usuário digita a senha; como medida de segurança, nada aparece enquanto ela é digitada. Dentro da sessão, ${C('ls')}, ${C('cd')} e ${C('pwd')} atuam no dispositivo <b>remoto</b>. ${C("get filename")} faz o <b>download</b> de um arquivo do dispositivo remoto para o local; ${C("put filename")} faz o <b>upload</b> de um arquivo do dispositivo local para o remoto.</p>`,
    cam: { target: [ST.sftp, 2.2, -0.6], az: -4, el: 14, dist: 42 }, lit: 'tunnel', look: {}, scene: 'sftp',
    fig: "Uma sessão SFTP sobre SSH",
  },
  {
    kicker: '4.4', title: "Saindo da rede local", sub: "o gateway padrão e o NAT",
    body: `
      <p class="lede">Para endereçar os dados, um host emissor compara o próprio endereço IPv4 e a máscara de sub-rede com os do destino. Se o destino está em uma <b>rede diferente</b>, os dados vão para o <b>gateway padrão</b> e precisam passar por um ou mais roteadores.</p>
      <p>O notebook da figura é ${N.priv} com máscara ${N.mask}: sua rede é ${M.netOf(N.priv, N.mask)}. O servidor web, ${N.server}, está na rede ${M.netOf(N.server, N.mask)}, que é outra, então o pacote vai para o gateway, ${N.gw}. Um pacote para ${N.peer} (rede ${M.netOf(N.peer, N.mask)}) iria direto até ele.</p>
      <p>A <b>tradução de endereços de rede</b> (NAT) permite que dispositivos internos com endereços IP privados enviem dados a dispositivos externos e os recebam deles. O gateway substitui o endereço de origem de cada pacote de saída pelo seu único endereço externo, de modo que muitos dispositivos compartilham um endereço IP público. O NAT economiza endereços públicos e acrescenta uma camada de segurança.</p>
      <p>No exemplo do documento do curso, o roteador substitui ${N.priv} pelo seu endereço público ${N.pub} quando o tráfego sai. A resposta do servidor web é endereçada a ${N.pub}, e o roteador traduz o destino de volta para ${N.priv} para entregá-la ao dispositivo certo.</p>`,
    cam: { target: [ST.nat + 0.2, 0.6, 0], az: -4, el: 34, dist: 49 }, lit: 'natpk', look: {}, scene: 'nat',
    fig: "NAT no gateway",
  },
  {
    kicker: '4.4', title: "Tabelas de roteamento e métricas", sub: "vence a menor métrica",
    body: `
      <p class="lede">Roteadores e switches com capacidade de roteamento usam uma <b>tabela de roteamento</b> para decidir para onde enviar os pacotes: ela lista as redes conhecidas e o melhor caminho para cada uma. Um <b>salto</b> (hop) é cada encaminhamento de um roteador para outro; o primeiro passa pelo gateway, e os seguintes muitas vezes por roteadores operados por ISPs. Na rede de destino, o último roteador entrega o pacote ao dispositivo pelo seu endereço IP privado.</p>
      <p>Uma entrada da tabela de roteamento contém o endereço e a máscara de sub-rede da rede de destino, o endereço do próximo salto, a interface física em direção ao próximo salto e a <b>métrica</b>: uma medida de custo, como saltos ou tempo. Na figura, o R1 tem duas rotas para ${M.DEST.net}/${M.prefix(M.DEST.mask)}: via R2 (métrica ${M.metricVia('R2', M.COST)}) e via R3 (métrica ${M.metricVia('R3', M.COST)}). A menor métrica vence: ${arrow(M.BEST.p)}.</p>
      <p>As rotas são definidas de forma <b>estática</b> ou <b>dinâmica</b> por um protocolo de roteamento, que define como os roteadores se comunicam e escolhem os caminhos. As métricas refletem condições como distância, velocidade ou largura de banda e mudam com o tempo conforme a congestão, as falhas ou a velocidade do enlace. Quando o R3–R5 congestiona, sua métrica sobe para ${M.JAM.cost}, a rota via R3 passa a custar ${M.metricVia('R3', M.COST_JAM)}, e o tráfego passa a ${arrow(M.BEST_JAM.p)}.</p>
      ${tbl(['protocol', "escolhe por"], [['RIP', "contagem de saltos: o menor número de roteadores entre a origem e o destino"], ['OSPF', "velocidade do enlace e largura de banda, redirecionando quando preciso para usar o caminho mais curto"], ['BGP', "roteia pacotes entre grandes partes da Internet operadas por ISPs"], ['IS-IS', "estado do enlace, para calcular o caminho mais confiável"]])}
      <p>Protocolos diferentes calculam as métricas de maneiras diferentes: o RIP, que conta saltos, sempre enviaria esse tráfego ${arrow(M.FEWEST)} (${M.FEWEST.length - 1} saltos).</p>`,
    cam: { target: [ST.rtable + 0.6, 1.4, -0.8], az: -4, el: 28, dist: 53 }, lit: 'rtab', look: {}, scene: 'rtable',
    fig: "Uma tabela de roteamento; uma métrica muda",
  },
  {
    kicker: '4.4', title: "Rastreando uma rota", sub: "traceroute e tracert",
    body: `
      <p class="lede">O <b>traceroute</b> (Mac/Linux) e o <b>tracert</b> (Windows) são ferramentas de linha de comando que mostram o caminho de um pacote da rede de origem até a rede de destino, pelo endereço IPv4 de cada salto.</p>
      <p>Cada linha da saída é um salto: seu endereço IP ou nome de domínio e o tempo de resposta até ele (aqui, três tentativas).</p>
      ${pre([`traceroute to ${M.TRACE.dest} (${M.TRACE.dest}), 30 hops max`, ...M.HOPS.map((_, i) => M.traceLine(i, false))])}
      <p>A saída pode ser usada para <b>contar saltos</b> (${M.HOPS.length} aqui), encontrar <b>atrasos</b> e encontrar <b>pontos de falha</b>. O tempo de resposta salta cerca de ${M.BIG_JUMP[1].toFixed(1)} ms no salto ${M.BIG_JUMP[0]}: o atraso está no enlace entre os saltos ${M.BIG_JUMP[0] - 1} e ${M.BIG_JUMP[0]} (talvez um enlace de longa distância). Na segunda passagem da figura, um enlace falha após o salto ${M.TRACE.fail}: o salto ${M.TRACE.fail} ainda responde, e todas as linhas depois dele são ${C('* * *')}, sem resposta. A falha está logo depois do último salto que respondeu.</p>`,
    cam: { target: [ST.trace, 2.0, -0.6], az: -4, el: 20, dist: 51 }, lit: 'tout', look: {}, scene: 'trace',
    fig: "traceroute, salto a salto",
  },
  {
    kicker: '4.5', title: "Ameaças dentro de uma rede gerenciada", sub: "uso indevido, acesso físico, movimento lateral",
    body: `
      <p class="lede">Nem toda ameaça vem de fora. Em uma rede grande e gerenciada, os impactos de três ameaças comuns são:</p>
      <p><b>Uso indevido por usuários.</b> Acesso não autorizado, exposição de dados ou serviços interrompidos podem vir de um uso indevido acidental ou intencional: pessoas acessando recursos além da sua função, tratando mal os dados ou não seguindo os procedimentos de segurança.</p>
      <p><b>Acesso físico.</b> Quem entra em áreas seguras pode acessar diretamente dispositivos conectados à rede, roubar dados ou adulterar equipamentos. O <b>tailgating</b>, o <b>piggybacking</b> e o roubo de notebooks e servidores contornam os controles de acesso físico e aumentam o risco de comprometimento interno.</p>
      <p><b>Movimento lateral.</b> Quando um adversário ou um software malicioso se move pela rede, o resultado pode ser o comprometimento generalizado de dados, quedas de serviço ou perda do controle administrativo. Isso é mais provável em redes segmentadas ou grandes que não têm monitoramento interno, limites de controle de acesso ou contenção.</p>
      <p>Na figura, um computador infectado contamina todos os ${M.LAT.n} de uma rede plana. Dividida em dois segmentos atrás de um firewall, a mesma infecção para em ${M.LAT.seg}: a <b>segmentação</b> restringe o acesso entre grupos de dispositivos e limita o movimento lateral.</p>`,
    cam: { target: [ST.threat + 1.2, 0.4, 0], az: -4, el: 42, dist: 53 }, lit: 'fw', look: {}, scene: 'threat',
    fig: "Movimento lateral contido",
  },
  {
    kicker: '4.5', title: "Escolhendo controles de segurança", sub: "políticas, controles físicos, acesso",
    body: `
      <p class="lede">As organizações combinam <b>controles de segurança</b> para reduzir o impacto de diferentes vulnerabilidades. Os administradores avaliam a probabilidade e o impacto de cada ameaça e escolhem controles que sejam econômicos, escaláveis e adequados ao ambiente gerenciado.</p>
      <p>As <b>políticas e os procedimentos</b> reduzem as vulnerabilidades ligadas aos usuários ao definir o comportamento aceitável e padronizar como os sistemas e os dados são usados, reduzindo erros de configuração, mau uso e acessos indevidos:</p>
      ${tbl(['policy', 'defines'], M.POLICIES)}
      <p>Os <b>controles físicos</b> reduzem o impacto do acesso direto aos dispositivos: cercas, câmeras e segurança no local para dissuadir; leitores de cartão e vestíbulos de controle de acesso para controlar a entrada; dispositivos trancados em salas seguras ou em racks de servidores; cabos de trava em desktops e notebooks; e funcionários treinados para reconhecer e reagir à engenharia social.</p>
      <p><b>Contra o acesso não autorizado:</b> políticas de senhas fortes e configurações de bloqueio de conta; o princípio do <b>menor privilégio</b>; segmentação entre grupos de dispositivos para limitar o movimento lateral; firewalls para bloquear o tráfego não autorizado dos sistemas protegidos; e monitoramento da rede para detectar e alertar sobre atividades suspeitas.</p>`,
    cam: { target: [ST.threat + 4.8, 0.4, 0], az: -4, el: 40, dist: 40 }, lit: 'segd', look: {}, scene: 'threat',
    fig: "Um firewall entre segmentos",
  },
  {
    kicker: '4.5', title: "Lendo registros de IDS e IPS", sub: "ameaças e problemas que não são ataques",
    body: `
      <p class="lede">As ferramentas de <b>IDS</b> (sistema de detecção de intrusão) e <b>IPS</b> (sistema de prevenção de intrusão) monitoram e analisam o tráfego em busca de sinais de comportamento suspeito ou malicioso. Um IDS monitora o tráfego e <b>gera alertas</b> quando detecta uma ameaça; um IPS inspeciona o tráfego e pode <b>bloquear</b> o tráfego suspeito imediatamente.</p>
      <p>Na figura, o IDS observa uma cópia do tráfego e emite um alerta a cada pacote malicioso; o IPS, em linha, os detém.</p>
      <p>Revisar seus registros regularmente detecta cedo atividades suspeitas, para uma resposta mais rápida, e ajuda a refinar as políticas de segurança e reduzir os falsos alertas. Um registro hipotético:</p>
      ${pre(M.LOG.map(([t, l, m]) => `${t}  ${l.padEnd(5)}  ${m}`))}
      ${tbl(["indicadores de uma ameaça à segurança", "indicadores de um problema de desempenho ou de configuração"], [["tentativas repetidas de login malsucedidas", "aumentos repentinos no volume de tráfego ou na taxa de pacotes"], ["tentativas de acesso fora do horário comercial", "perdas frequentes de pacotes ou erros de tempo limite"], ["conexões com endereços IP maliciosos conhecidos", "uso indevido de protocolos ou comportamento inesperado de serviços"], ["alertas de assinaturas de malware ou de arquivos suspeitos", "conexões malsucedidas repetidas ou interrupções de serviço"], ["varreduras de rede não autorizadas", '']])}
      <p>As primeiras ${M.LOG.filter(l => l[3] === 'threat').length} linhas sugerem um atacante (em vermelho); as últimas ${M.LOG.filter(l => l[3] === 'performance').length} sugerem problemas técnicos, não necessariamente causados por alguém, que ainda assim afetam a disponibilidade e a confiabilidade (em azul).</p>`,
    cam: { target: [ST.ids, 1.8, -0.4], az: -4, el: 22, dist: 51 }, lit: 'ipswall', look: {}, scene: 'ids',
    fig: "Um IDS alerta; um IPS bloqueia",
  },
  {
    kicker: '4.5', title: "Configurando uma VLAN", sub: "um plano, IDs, portas e uma verificação",
    body: `
      <p class="lede">Uma <b>VLAN</b> (LAN virtual) separa logicamente os dispositivos em grupos isolados por departamento, função do usuário ou tipo de dispositivo. As VLANs limitam o tráfego de broadcast, reduzem a congestão e ajudam a restringir o acesso a sistemas sensíveis. Dispositivos em VLANs diferentes não conseguem se comunicar, a menos que o roteamento esteja habilitado.</p>
      <p>Configurar uma começa por um <b>plano de segmentação</b> que agrupa usuários ou dispositivos por função ou nível de segurança. Cada VLAN recebe um <b>ID de VLAN</b> exclusivo e pode receber um nome. Os dispositivos entram em uma VLAN ao se conectar a portas do switch configuradas com o seu ID. O exemplo doméstico do documento do curso:</p>
      ${tbl(['VLAN', 'ports', 'devices'], M.VLANS.map(([id, , ps, d]) => [id, `${ps[0]}–${ps[ps.length - 1]}`, d]))}
      <p>Uma <b>porta de acesso</b> conecta um dispositivo a uma única VLAN; uma <b>porta de tronco</b> (trunk) transporta o tráfego de várias VLANs entre switches ou roteadores. No switch, pela CLI ou por uma GUI: crie a VLAN, dê a ela o seu ID e atribua as suas portas; os dispositivos nessas portas entram nela automaticamente.</p>
      <p>Para verificar: dispositivos na mesma VLAN devem se alcançar, e dispositivos em VLANs diferentes só se o roteamento estiver configurado, o que ${C('ping')} e ${C('traceroute')} testam; ${C("show vlan brief")} lista cada VLAN e suas portas. Na figura, um broadcast de cada VLAN, em sequência, alcança apenas as suas próprias portas.</p>`,
    cam: { target: [ST.vlan, 2.0, 0], az: -4, el: 22, dist: 46 }, lit: 'bcast', look: {}, scene: 'vlan',
    fig: "Quatro VLANs em um switch",
  },
  {
    kicker: '4.6', title: "IPv6", sub: "128 bits, escritos de forma curta",
    body: `
      <p class="lede">O <b>IPv6</b> foi criado para dar suporte ao rápido aumento de dispositivos conectados à internet e para tratar do esgotamento esperado do espaço de endereços IPv4.</p>
      <p>Um endereço IPv6 tem <b>${B6.bits} bits</b>, geralmente agrupados em <b>${B6.hextets} hextetos</b> de ${B6.per} bits, escritos em hexadecimal e separados por dois-pontos. Isso permite 2<sup>${B6.bits}</sup> ≈ ${M.sci(M.SPACE6)} endereços, o bastante para que cada dispositivo tenha um endereço roteável globalmente exclusivo; os 32 bits do IPv4 permitem 2<sup>32</sup> = ${Number(M.SPACE4).toLocaleString('en-US')}.</p>
      <p>A forma <b>comprimida</b> omite os zeros à esquerda de cada hexteto e substitui uma sequência de hextetos só de zeros por dois-pontos duplos, ${C('::')} (só uma vez em um endereço, ou ele não poderia ser lido de volta). Os exemplos do documento do curso:</p>
      ${tbl(['full', 'compressed'], E6.map(a => [C(a), C(M.compress(a))]))}
      <p>Na figura, cada endereço perde os zeros à esquerda e depois sua sequência de zeros (em vermelho) se fecha em ${C('::')}. O IPv6 também transmite dados com mais eficiência que o IPv4, graças a cabeçalhos e processos de roteamento simplificados.</p>`,
    cam: { target: [ST.ipv6, 1.6, 0], az: -2, el: 4, dist: 32 }, lit: 'zrun', look: {}, scene: 'ipv6',
    fig: "Um endereço IPv6 comprimido",
  },
  {
    kicker: '4.6', title: "Projetando para a confiabilidade", sub: "redundância, monitoramento, controles, correções",
    body: `
      <p class="lede">A <b>redundância</b> melhora a confiabilidade ao manter soluções de reserva prontas caso um sistema principal falhe.</p>
      <p>Estratégias comuns: energia de reserva por geradores ou por um <b>nobreak (UPS)</b>; roteadores e switches secundários; internet móvel ou por satélite durante uma queda do ISP principal; e backups regulares de dados críticos. Na figura, o roteador principal falha e o secundário assume o tráfego (em azul); o ISP cai e um enlace móvel o transporta; a energia falha e o nobreak mantém tudo funcionando.</p>
      <p>As ferramentas de <b>monitoramento e alerta</b> ajudam a garantir a disponibilidade ao detectar rapidamente falhas ou atividades suspeitas: cada falha na figura gera um alerta.</p>
      <p>Os <b>controles de segurança</b>, como firewalls, sistemas de prevenção de intrusão e controles de acesso, reduzem o risco de quedas causadas por ataques ou erros de configuração.</p>
      <p>Aplicar e documentar <b>atualizações e correções de software</b> reduz o risco de falha e o tempo de recuperação caso uma queda ocorra.</p>`,
    cam: { target: [ST.redund + 0.2, 0.8, 0], az: -4, el: 34, dist: 51 }, lit: 'flow', look: {}, scene: 'redund',
    fig: "Reservas que assumem",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  net0: { text: "A rede de uma loja (terminais de caixa, um servidor de estoque, um gateway) ligada a roteadores de ISPs e, por meio deles, a um servidor de pagamento.", facts: () => [['devices', Object.keys(M.NET0.at).length], ['route', `${M.ROUTE0.length - 1} hops`]] },
  pay0: { text: "Um pagamento com cartão saindo (em vermelho) e a aprovação voltando (em azul), roteador por roteador.", facts: () => [["saltos em cada sentido", M.ROUTE0.length - 1]] },
  conf: { text: `Confidencialidade: ${M.CIA[0].means}.`, facts: () => M.CIA[0].signs.map((x, i) => [`sign ${i + 1}`, x]) },
  integ: { text: `Integridade: ${M.CIA[1].means}.`, facts: () => M.CIA[1].signs.map((x, i) => [`sign ${i + 1}`, x]) },
  avail: { text: `Disponibilidade: ${M.CIA[2].means}.`, facts: () => M.CIA[2].signs.map((x, i) => [`sign ${i + 1}`, x]) },
  triad: { text: "A comunicação de rede segura e confiável depende dos três. As violações costumam vir juntas, com impacto maior.", facts: s => { const c = M.ciaAt(at(s, 'cia')); return [["quebrado agora", c.on > 0.5 ? (c.k === 3 ? "os três" : M.CIA[c.k].name) : 'none']]; } },
  txbars: { text: "Pagamentos com cartão por hora em uma loja hipotética em um sábado.", facts: () => [["o dia todo", M.TX_DAY], ["hora de maior movimento", `${M.clock(M.HOURS.from + M.HOURS.tx.indexOf(Math.max(...M.HOURS.tx)))}, ${Math.max(...M.HOURS.tx)}`]] },
  outwin: { text: `A mesma queda de ${M.OUT.len} horas em dois horários. O momento muda o impacto.`, facts: () => [[`at ${M.clock(M.OUT.peak)}`, `${M.MISS_PEAK} missed`], [`at ${M.clock(M.OUT.low)}`, `${M.MISS_LOW} missed`]] },
  lan1: { text: "Uma rede local (notebooks, um celular, um gateway que também é o servidor DHCP) e um servidor DNS na Internet.", facts: () => [['gateway', M.DHCP.gw], ["servidor DNS", M.DHCP.dns]] },
  asks: { text: "O DHCP atribui um endereço; o DNS transforma um nome em um endereço; o ARP encontra o endereço MAC que corresponde a um endereço IP local.", facts: s => { const a = M.addressAt(at(s, 'address')); return [['now', M.ADDR_STEPS[a.k][0]], ['', M.ADDR_STEPS[a.k][1]]]; } },
  card: { text: "O que o notebook aprende, passo a passo.", facts: () => [["endereço IP", M.DHCP.ip], [M.DNS.name, M.DNS.ip], ["MAC do gateway", M.MAC.gw]] },
  lanes2: { text: `Cada faixa: um emissor, um enlace e um receptor. A peça ${M.TU.lost + 1} se perde nas duas.`, facts: () => [['pieces', M.TU.n]] },
  tcp: { text: "TCP: orientado a conexão. Cada segmento é confirmado; um que falta é reenviado. Para transferências completas e exatas.", facts: () => [['delivered', `${M.TU.n} of ${M.TU.n}`], ["concluído aos", `${M.TCP_DONE.toFixed(1)} s`]] },
  udp: { text: "UDP: sem conexão. Nada é confirmado nem reenviado. Para velocidade: streaming, jogos online.", facts: () => [['delivered', `${M.TU.n - 1} of ${M.TU.n}`], ["concluído aos", `${M.UDP_DONE.toFixed(1)} s`]] },
  osi: { text: "O modelo OSI: sete camadas, organizadas por função.", facts: () => M.OSI.map(([n, nm, pdu]) => [`${n} ${nm}`, pdu]) },
  tcpip: { text: "O modelo TCP/IP: quatro camadas. O acesso à rede é OSI 1–2; internet, 3; transporte, 4; aplicação, 5–7.", facts: () => M.TCPIP.map(([nm, , pdu]) => [nm, pdu]) },
  pdu: { text: "A unidade de dados de protocolo: envolvida por um cabeçalho nas camadas de transporte, rede e enlace de dados (e por um final no enlace de dados) e depois enviada como bits.", facts: s => { const o = M.osiAt(at(s, 'osi')); return [['layer', `${o.layer} · ${M.OSI[o.layer - 1][1]}`], ['PDU', M.OSI[o.layer - 1][2]]]; } },
  tstack: { text: "O que há em cada camada, dos cabos na base ao software no topo.", facts: () => M.TLAYERS.map(([a, b]) => [a, b]) },
  checker: { text: "A verificação avança uma camada por vez, na ordem da abordagem, até encontrar a falha.", facts: s => { const t = M.troubleAt(at(s, 'trouble')); return [['approach', M.APPROACH[t.k][0]], ["camadas verificadas até a falha", M.checksTo(M.APPROACH[t.k][2])]]; } },
  fs: { text: "Um sistema de arquivos do Linux: o diretório raiz, /, e os diretórios aninhados nele. Nomes que começam com um ponto são ocultos.", facts: () => [["diretório pessoal (home)", M.HOME], ["oculto aqui", '.bashrc, .profile']] },
  cwd: { text: "O diretório de trabalho: onde os comandos são executados e onde os caminhos relativos começam.", facts: s => { const c = M.cliAt(at(s, 'cli')), S = M.SESSION[c.k]; return [['now', c.move > 0.5 ? S.after : S.before]]; } },
  term: { text: "O terminal: um prompt que mostra o diretório de trabalho, o comando digitado e sua saída.", facts: s => { const c = M.cliAt(at(s, 'cli')); return [['command', M.SESSION[c.k].c], ['output', M.SESSION[c.k].out || "nenhum: o prompt muda"]]; } },
  ends: { text: `O dispositivo local e o host remoto ${M.SFTP.host}.`, facts: () => [['user', M.SFTP.user], ["home remoto", M.SFTP.home]] },
  tunnel: { text: "Uma conexão SSH: todos os dados, inclusive as credenciais, criptografados entre as duas pontas.", facts: () => [['port', M.SFTP.port], ["usado por", "SSH e SFTP"]] },
  files: { text: "O get faz download do dispositivo remoto para o local; o put faz upload do local para o remoto.", facts: () => [['get', M.SFTP.get], ['put', M.SFTP.put]] },
  term2: { text: "A sessão SFTP, digitada na CLI local. A senha não aparece enquanto é digitada.", facts: () => [['connect', `sftp ${M.SFTP.user}@${M.SFTP.host}`]] },
  lan2: { text: `Uma rede doméstica, ${M.netOf(N.priv, N.mask)}/${M.prefix(N.mask)}, atrás de um gateway com um endereço público.`, facts: () => [['private', `${N.priv}, ${N.peer}`], ['public', N.pub]] },
  natpk: { text: "Na saída, o gateway substitui o endereço de origem privado pelo público; na entrada, traduz o destino de volta.", facts: s => { const n = M.natAt(at(s, 'nat')); return [['now', n.back > 0 ? `resposta para ${N.pub} → ${N.priv}` : `de ${N.priv} → ${N.pub}`]]; } },
  rnet: { text: "Roteadores ligados por enlaces, cada um com uma métrica. Métricas menores significam rotas mais eficientes.", facts: () => G_R.links.filter(([, b]) => b !== 'D').map(([a, b]) => [`${a}–${b}`, M.COST[M.ekey(a, b)]]) },
  rpath: { text: "A rota com a menor métrica total. Ela muda quando as métricas mudam.", facts: s => { const r = M.rtableAt(at(s, 'rtable')), b = r.jam ? M.BEST_JAM : M.BEST; return [['route', arrow(b.p)], ['metric', b.cost]]; } },
  rtab: { text: "A tabela de roteamento do R1: duas entradas para a mesma rede de destino. A de menor métrica é a usada.", facts: s => { const j = M.rtableAt(at(s, 'rtable')).jam, c = j ? M.COST_JAM : M.COST; return [["via R2", M.metricVia('R2', c)], ["via R3", M.metricVia('R3', c)]]; } },
  hops: { text: "O caminho a partir do seu computador: o gateway, os roteadores do ISP, o destino.", facts: () => [['hops', M.HOPS.length]] },
  tfail: { text: `Um enlace que falha após o salto ${M.TRACE.fail}: os saltos além dele nunca respondem.`, facts: () => [["último salto a responder", `${M.TRACE.fail}: ${M.HOPS[M.TRACE.fail - 1][0]}`]] },
  tout: { text: "A saída do traceroute: uma linha por salto, com seu endereço e três tempos de resposta.", facts: () => [['hops', M.HOPS.length], ["maior salto", `salto ${M.BIG_JUMP[0]}, +${M.BIG_JUMP[1].toFixed(1)} ms`]] },
  flat: { text: "Uma rede plana: nada dentro dela impede que um dispositivo comprometido alcance os outros.", facts: s => [['compromised', `${M.infected(at(s, 'threat'), false)} of ${M.LAT.n}`]] },
  segd: { text: "Os mesmos dispositivos em dois segmentos, com um limite de controle de acesso entre eles.", facts: s => [['compromised', `${M.infected(at(s, 'threat'), true)} of ${M.LAT.n}`]] },
  fw: { text: "Um firewall entre os segmentos bloqueia o tráfego não autorizado e contém o comprometimento.", facts: () => [['limits', "movimento lateral"]] },
  line: { text: "Tráfego da Internet para o switch da rede.", facts: () => [['packets', M.STREAM.n], ['malicious', M.STREAM.bad.length]] },
  idsbox: { text: "Um IDS monitora o tráfego e gera alertas quando detecta uma ameaça. Ele não interrompe o tráfego.", facts: () => [['action', 'alert']] },
  ipswall: { text: "Um IPS inspeciona o tráfego em linha e pode bloquear imediatamente o tráfego suspeito.", facts: () => [['action', 'block']] },
  stream: { text: "Pacotes: normais (em papel) e maliciosos (em vermelho).", facts: () => [['malicious', M.STREAM.bad.map(i => `packet ${i + 1}`).join(', ')]] },
  log: { text: "Linhas do registro: indicadores de ameaças (em vermelho) e de problemas de desempenho ou de configuração (em azul).", facts: () => [['threat', M.LOG.filter(l => l[3] === 'threat').length], ['performance', M.LOG.filter(l => l[3] === 'performance').length]] },
  switch: { text: `Um switch com ${M.PORTS} portas de acesso, cada uma configurada com um ID de VLAN.`, facts: () => M.VLANS.map(([id, nm, ps]) => [`VLAN ${id} ${nm}`, `ports ${ps.join(', ')}`]) },
  vdevs: { text: "Dispositivos agrupados por função: escritório, inteligentes e IoT, mídia, família.", facts: () => M.VLANS.map(([id, , , d]) => [`VLAN ${id}`, d]) },
  bcast: { text: "Um broadcast alcança apenas as portas da VLAN do emissor.", facts: s => { const v = M.vlanAt(at(s, 'vlan')); return [["da porta", v.from], ['VLAN', M.vlanOf(v.from)]]; } },
  vbrief: { text: "show vlan brief: cada VLAN, seu nome e status, e suas portas.", facts: () => [['VLANs', M.VLANS.length]] },
  hextets: { text: `${B6.hextets} hextetos de ${B6.per} bits cada, em hexadecimal.`, facts: s => { const v = M.ipv6At(at(s, 'ipv6')); return [['full', E6[v.k]], ['compressed', M.compress(E6[v.k])]]; } },
  zrun: { text: "A maior sequência de hextetos só de zeros, substituída por :: (uma vez por endereço).", facts: () => [['addresses', `2^${B6.bits}`]] },
  rnet2: { text: "Um switch, dois roteadores, duas saídas para a Internet.", facts: () => [['routers', 2], ["saídas", 2]] },
  ups: { text: "Um nobreak (fonte de alimentação ininterrupta): energia de reserva quando a rede elétrica falha.", facts: s => [['power', M.redundAt(at(s, 'redund')).k === 3 ? "do nobreak" : 'mains']] },
  failpt: { text: "A parte que falhou nesta etapa do ciclo.", facts: s => { const r = M.redundAt(at(s, 'redund')); return [['stage', M.FAILS[r.k][0]], ["o que assume", M.FAILS[r.k][1]]]; } },
  flow: { text: "Tráfego da rede para a Internet: em vermelho pelo caminho habitual, em azul por um caminho de reserva.", facts: s => { const r = M.redundAt(at(s, 'redund')); return [['route', arrow(M.RED_ROUTES[r.k])]]; } },
};
