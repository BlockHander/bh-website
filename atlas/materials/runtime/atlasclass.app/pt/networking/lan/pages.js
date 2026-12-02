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
  return s1 && s2 ? `${b} e ${c} estão ambos na mesma rede que ${a}` : s1 ? `${b} está na mesma rede que ${a}, e ${c} não`
    : s2 ? `${b} está em uma rede diferente de ${a}, e ${c} está na mesma` : `${b} e ${c} estão ambos em redes diferentes de ${a}`;
};
const aclTable = rules => tbl(['rule', 'action', 'direction', 'protocol', 'port', 'from'], rules.map(([n, a, pr, p]) => [n, a, 'inbound', pr, p, 'ALL']));
const firstHit = (proto, port) => M.ACL[M.firstMatch(M.ACL, proto, port)];

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Gerenciando muitas conexões", sub: "planejar, montar, proteger e consertar uma LAN segmentada",
    body: `
      <p class="lede">Uma escola organiza um torneio de games: jogadores, treinadores, equipe, jurados e espectadores, todos na mesma rede, com uma transmissão ao vivo que não pode cair.</p>
      <p>Uma única rede plana colocaria o celular de um espectador ao lado do servidor que roda a transmissão. Por isso a rede é <b>segmentada</b>: jogadores, equipe e visitantes recebem, cada um, a sua parte, com a sua própria faixa de endereços, ligadas por um roteador.</p>
      <p>Na figura (um evento hipotético), o PC de um jogador envia dados ao PC de streaming: pelo switch dos jogadores, sobe até o roteador e desce até o switch da equipe. Depois, o celular de um visitante chega à internet pela sua própria rede sem fio, sem nunca tocar o segmento da equipe.</p>
      <p>Esta é a Unidade 3 do AP Networking, a terceira de quatro: de um único dispositivo (Unidade 1) e de uma rede de pequeno escritório ou doméstica (Unidade 2) até uma <b>rede local com muitos segmentos</b>, antes das redes globais da Unidade 4. Ela planeja uma rede (3.1), a monta com switches e topologias (3.2), configura e verifica endereços e acesso sem fio (3.3), protege seus limites (3.4) e seu tráfego (3.5), e a documenta e diagnostica (3.6).</p>`,
    cam: { target: [ST.lan + 4.6, 0.4, 0.6], az: -6, el: 36, dist: 77 }, lit: 'lanpk', look: { ai: 0, doc: 0 }, scene: 'lan',
    fig: "Uma rede de evento segmentada",
  },
  {
    kicker: '3.1', title: "Escolhendo os dispositivos finais", sub: "o dispositivo acompanha a função do usuário",
    body: `
      <p class="lede">Os dispositivos de que uma rede segmentada precisa dependem da <b>função de cada usuário</b> e do <b>desempenho</b> exigido. Muitas vezes são necessários vários tipos diferentes de dispositivos.</p>
      ${tbl(["função no evento", 'device', 'because'], M.ROLES.map(([r, d, w]) => [r, d, w]))}
      <p>Os <b>notebooks</b> servem a usuários que trabalham em várias plataformas baseadas em navegador, digitam muito ou fazem várias tarefas ao mesmo tempo em diferentes aplicativos. Os <b>tablets e smartphones</b> servem ao acesso móvel a formulários ou painéis, para ver e atualizar dados rapidamente.</p>
      <p>Onde taxas de quadros altas e baixa latência de entrada importam (esports, competições de cibersegurança, edição e renderização de vídeo, análise de grandes volumes de dados), o trabalho exige <b>consoles de jogos, desktops ou notebooks de alto desempenho</b>.</p>
      <p>As <b>estações de gerenciamento e os servidores locais</b> devem ser desktops ou notebooks de alto desempenho com <b>portas Ethernet com fio</b>, para um acesso confiável e consistente a ferramentas administrativas, como hospedagem de arquivos e streaming. As barras da figura mostram o desempenho de que cada função precisa.</p>`,
    cam: { target: [ST.roles + 0.4, 0.8, 0.2], az: -4, el: 26, dist: 42 }, lit: 'rolesHi', look: {}, scene: 'roles',
    fig: "Um dispositivo para cada função",
  },
  {
    kicker: '3.1', title: "Com fio ou sem fio, e quantos", sub: "pontos de acesso, portas de switch, um roteador",
    body: `
      <p class="lede">Qual conexão um dispositivo recebe depende da sua função principal e do desempenho de que precisa.</p>
      <p>A conexão <b>sem fio</b> oferece acesso escalável a muitos dispositivos. Use-a em uma <b>rede de visitantes</b> (visitantes que precisam de acesso básico à internet mas não podem alcançar recursos internos), em uma <b>rede interna</b> para usuários comuns e em uma <b>rede de administradores</b> para acesso móvel e seguro a ferramentas e dados administrativos.</p>
      <p>Um ponto de acesso sem fio (<b>WAP</b>) costuma atender de ${M.WAP.mobileLo} a ${M.WAP.mobileHi} dispositivos móveis ou até ${M.WAP.computers} computadores ou notebooks. A intensidade do sinal diminui com a distância e com obstáculos como paredes ou EMI, então espaços grandes ou irregulares podem precisar de vários. Planejando ${M.WAP.mobileLo} por WAP, os ${E.phones} celulares de espectadores do evento precisam de ${E.phones} ÷ ${M.WAP.mobileLo} = ${M.WAPS_GUEST} WAPs (${M.WAPS_GUEST_HI} com ${M.WAP.mobileHi} cada); os notebooks da equipe e os tablets dos jurados precisam de mais ${M.WAPS_STAFF}.</p>
      <p>As conexões <b>com fio</b> são para dispositivos que precisam de alta confiabilidade, baixa latência ou grandes transferências de dados: os computadores de jogos dos jogadores, as estações de gerenciamento, o servidor e o equipamento da transmissão ao vivo. Cada conexão com fio precisa de uma <b>porta em um switch</b>, então conte os dispositivos com fio, as portas de cada switch, os cabos (quantidade e comprimento) e os switches:</p>
      ${tbl(['', 'count'], [["dispositivos com fio", `${E.gaming} + ${E.server} + ${E.stream} + ${E.mgmt} = ${M.WIRED}`], ["WAPs, cada um em uma porta", M.WAPS], ["portas necessárias", M.PORTS], [`portas livres por switch de ${M.SW.ports} portas (1 uplink)`, M.SW_FREE], ['switches', `⌈${M.PORTS} ÷ ${M.SW_FREE}⌉ = ${M.SWITCHES}`]])}
      <p>Os <b>roteadores</b> ligam os segmentos e direcionam os dados entre eles pelo endereço IP. Todo dispositivo de uma rede segmentada recebe um <b>gateway padrão</b>, o roteador, para poder enviar dados a outros segmentos ou à internet.</p>`,
    cam: { target: [ST.count - 0.6, 0.6, 0.4], az: -4, el: 32, dist: 46 }, lit: 'switches', look: {}, scene: 'count',
    fig: "Contando WAPs, portas e switches",
  },
  {
    kicker: '3.2', title: "Como os dados viajam entre segmentos", sub: "switch ou gateway: o host decide",
    body: `
      <p class="lede">Uma <b>rede segmentada</b> divide os dispositivos em grupos para melhorar o desempenho, o gerenciamento e a segurança. Cada segmento tem a sua própria faixa de endereços IP, geralmente para um tipo de usuário, uma função ou um recurso. Os segmentos podem ser feitos fisicamente, com hardware, ou logicamente, com configuração de software.</p>
      <p>Para enviar dados, um host monta um <b>pacote</b> cujo cabeçalho contém o endereço IP de origem, o endereço IP de destino e outras informações para roteá-lo. O host compara o próprio endereço IPv4 e a máscara de sub-rede com o destino:</p>
      <p>Se o destino está no <b>mesmo segmento</b>, os dados vão diretamente ao <b>endereço MAC</b> do destino por meio de um switch. Na figura, ${TR.src}/${TR.p} envia para ${TR.near}: mesma rede, então o switch o entrega.</p>
      <p>Se o destino está em uma <b>rede ou segmento diferente</b>, os dados vão ao <b>gateway padrão</b>, o roteador (${TR.gw}). A <b>tabela de roteamento</b> do roteador lista as rotas que os pacotes podem seguir; ele compara o endereço de destino com suas entradas e encaminha o pacote a um switch do segmento correto, que o entrega. ${TR.far} corresponde a ${M.RTABLE[M.lookup(TR.far)][0]}, então sai por ${M.RTABLE[M.lookup(TR.far)][1]}:</p>
      ${tbl(['destination', "enviar para"], M.RTABLE)}`,
    cam: { target: [ST.travel - 1.0, 1, 0], az: -4, el: 30, dist: 42 }, lit: 'rtable', look: {}, scene: 'travel',
    fig: "Mesmo segmento, outro segmento",
  },
  {
    kicker: '3.2', title: "Formas de segmentar", sub: "hardware, VLANs, sub-redes, SSIDs",
    body: `
      <p class="lede">Agrupe dispositivos, aplicativos e serviços por <b>sensibilidade</b>, <b>requisitos de acesso</b> e <b>necessidades de tráfego</b>. Separar o acesso de visitantes, os dispositivos IoT, as estações dos usuários e os serviços internos reduz a congestão causada por mensagens de broadcast e limita a capacidade de um adversário de se mover lateralmente.</p>
      ${tbl(['method', 'how', "use quando"], [
        ['physical', "switches, roteadores ou cabeamento separados formam sub-redes isoladas", "é preciso o máximo de isolamento e segurança: zonas restritas, departamentos separados. Forte, porém mais complexo e caro"],
        ['VLANs', "portas de um mesmo switch são atribuídas a LANs virtuais diferentes", "departamentos, tipos de dispositivo ou funções de usuário compartilham o hardware; não é preciso hardware extra"],
        ['subnetting', "uma rede grande é dividida em faixas de endereços menores", "firewalls precisam aplicar regras entre grupos de IPs, ou os broadcasts precisam ser contidos"],
        ["vários SSIDs", "cada nome de rede sem fio vai para a sua própria VLAN ou sub-rede", "grupos como equipe e visitantes precisam de acessos sem fio separados"]])}
      <p>À esquerda da figura está o escritório do documento do curso: computadores, telefones VoIP e impressoras em um <b>switch gerenciável</b>, com suas portas em ${M.VLANS.length} VLANs (${M.VLANS.map(v => `${v.id} ${v.name}`).join(', ')}). Elas compartilham o hardware, mas os quadros de cada VLAN chegam apenas às suas próprias portas.</p>
      <p>À direita, um laboratório de testes com o seu próprio switch e roteador, sem cabo para mais nada: <b>segmentação física</b>, como no exemplo da universidade do documento do curso.</p>`,
    cam: { target: [ST.seg + 1.2, 0.6, 0.6], az: -4, el: 32, dist: 40 }, lit: 'vlans', look: {}, scene: 'seg',
    fig: "VLANs em um switch; um laboratório separado",
  },
  {
    kicker: '3.2', title: "Topologias com fio", sub: "estrela, malha e híbrida",
    body: `
      <p class="lede">Uma <b>topologia</b> é escolhida conforme as necessidades da rede: <b>confiabilidade</b>, <b>custo</b> e <b>facilidade de manutenção</b>. As redes modernas costumam usar estrela, malha e híbrida; o barramento e o anel são geralmente evitados por sua tolerância a falhas e escalabilidade limitadas.</p>
      <p>Em uma <b>estrela</b>, cada nó se conecta indiretamente a todos os outros por meio de um dispositivo central, geralmente um switch. Todos os dados passam por ele, então a rede é fácil de ampliar e de diagnosticar. Em uma <b>malha</b>, cada nó se conecta diretamente a todos os outros: muitos caminhos, alta tolerância a falhas, mas mais cabeamento, dispositivos e gerenciamento. ${M.TOPO_N} nós precisam de ${M.STAR_LINKS} cabos em estrela e de ${M.TOPO_N} × ${M.TOPO_N - 1} ÷ 2 = ${M.MESH_LINKS} em malha completa.</p>
      ${tbl(['', 'star', 'mesh'], [['reliability', "os nós se conectam de forma independente, mas o switch central é um ponto único de falha", "mais confiável: outros caminhos continuam funcionando quando uma conexão falha"], ['cost', "custo relativamente baixo: cabeamento e hardware mínimos", "mais cara e complexa: muitas conexões e cabos"], ["instalação e manutenção", "fácil de instalar, ampliar e diagnosticar; ideal com recursos limitados", "mais complexa de instalar, ampliar e manter; ideal com suporte dedicado"]])}
      <p>Na figura, um cabo falha em cada uma: a estrela perde um nó, a malha não perde nada. Depois, o switch da estrela falha, e todos os nós ficam isolados. Uma topologia <b>híbrida</b> combina estrela e malha para equilibrar desempenho, confiabilidade e custo, o que é comum em LANs grandes cujos segmentos têm necessidades diferentes.</p>`,
    cam: { target: [ST.topo, 0.4, 0.4], az: -4, el: 40, dist: 42 }, lit: 'mesh', look: {}, scene: 'topo',
    fig: "Estrela e malha, uma falha em cada",
  },
  {
    kicker: '3.2', title: "Verificando um projeto gerado por IA", sub: "ideias úteis, verificadas antes de usar",
    body: `
      <p class="lede">As ferramentas de IA podem sugerir topologias, estratégias de segmentação e dispositivos para uma LAN segmentada. O resultado é tão bom quanto o prompt, e precisa ser conferido.</p>
      <p>Um prompt deve informar os <b>requisitos técnicos</b>: fluxo de tráfego, políticas de segurança, necessidades de redundância e restrições do layout físico. Um prompt incompleto pode gerar um projeto falho ou parcial.</p>
      <p>As sugestões da IA podem ter <b>segmentos ausentes ou incompletos</b>, atender apenas a alguns dos requisitos ou usar dispositivos ou conexões que não são a melhor solução. Uma sugestão pode estar tecnicamente correta e ainda assim acrescentar <b>complexidade ou custo desnecessários</b>.</p>
      <p>Na figura, pediu-se a uma IA a rede do evento, mas o prompt nunca mencionou os espectadores. O projeto dela está correto para jogadores e equipe e <b>não tem segmento de visitantes</b>: os celulares dos espectadores teriam de entrar na rede sem fio da equipe.</p>
      <p>As ferramentas de IA são valiosas para gerar ideias e identificar pontos de atenção ou de melhoria. Mas avalie e verifique qualquer resultado em relação às necessidades, aos objetivos e às restrições da rede <b>antes de implementá-lo</b>.</p>`,
    cam: { target: [ST.lan + 2.6, 0.4, 0.6], az: -6, el: 36, dist: 54 }, lit: 'languest', look: { ai: 1, doc: 0 }, scene: 'lan',
    fig: "Um projeto de IA com um segmento ausente",
  },
  {
    kicker: '3.3', title: "Endereços estáticos e dinâmicos", sub: "definidos à mão ou concedidos por DHCP",
    body: `
      <p class="lede">Um endereço IP <b>estático</b> é atribuído manualmente. Um endereço <b>dinâmico</b> é <b>concedido</b> (leased) por um servidor DHCP, que gerencia um pool de endereços disponíveis.</p>
      <p>Para definir um endereço estático em um host, abra suas configurações de rede e informe o <b>endereço IP</b>, a <b>máscara de sub-rede</b> e o <b>gateway padrão</b>. Todo endereço IP em uma LAN deve ser <b>exclusivo</b> e <b>estar dentro da faixa de endereços da rede</b>. O servidor da figura é estático, ${PL.static}.</p>
      <p>O <b>servidor DHCP</b>, geralmente embutido em um roteador ou switch, atribui aos hosts endereços do seu pool automaticamente. Para configurar um pool, abra a interface web ou a CLI do dispositivo e depois:</p>
      ${tbl(['setting', "na figura (hipotético)"], [["faixa de endereços do pool", `${PL.first} – ${PL.last}`], ["máscara de sub-rede", PL.mask], ["gateway padrão", PL.gw], ["endereço de rede", PL.net], ["concessão (frequência de renovação)", `${PL.lease} hours`]])}
      <p>Em um host, o DHCP é ativado escolhendo <b>obter um endereço IP automaticamente</b> nas configurações de rede.</p>
      <p>Depois, <b>verifique</b> se a configuração de IP, a máscara de sub-rede, o gateway padrão e o endereço MAC correspondem às configurações pretendidas, com ${code('ipconfig')}, ${code('ifconfig')} ou as configurações de rede. O endereço MAC pode aparecer como “Endereço físico”, “Endereço de hardware” ou “Endereço Ether”.</p>`,
    cam: { target: [ST.dhcp + 1.2, 1.2, 0], az: -4, el: 24, dist: 40 }, lit: 'pool', look: {}, scene: 'dhcp',
    fig: "Um pool de DHCP concedendo endereços",
  },
  {
    kicker: '3.3', title: "Mesma rede ou não?", sub: "bits de rede, bits de host e a máscara",
    body: `
      <p class="lede">Um endereço IPv4 tem 32 bits. A notação decimal pontuada o escreve como quatro <b>octetos</b> de oito bits, cada um convertido em um número decimal de 0 a 255: ${M.CMP[0]} é ${oct(M.CMP[0])}.</p>
      <p>Os 32 bits se dividem em <b>bits de rede</b> e <b>bits de host</b>. A <b>máscara de sub-rede</b> associada ao endereço diz quais são quais: uma sequência de uns (os bits de rede) seguida de uma sequência de zeros (os bits de host). A <b>notação CIDR</b> escreve uma barra e o número de uns:</p>
      ${tbl(['CIDR', "máscara em binário", "decimal pontuado"], [24, 16, 26].map(p => [`/${p}`, `<span style="font-size:.86em">${M.bits32(M.maskNum(p)).match(/.{8}/g).join('.')}</span>`, M.mask(p)]))}
      <p>Dois endereços IPv4 estão na <b>mesma rede</b> quando seus bits de rede e suas máscaras coincidem. Compare a parte de rede de cada endereço sob a máscara; se for igual, a rede também é.</p>
      <p>Com ${M.mask(24)}, os três primeiros octetos são bits de rede: ${M.CMP[0]} e ${M.CMP[1]} compartilham 192.168.1 e estão na mesma rede, enquanto ${M.CMP[2]} (192.168.2) não está. A figura testa as três máscaras nesses endereços. Com /16, só 192.168 é comparado: ${verdict(16)}. Com /26, os bits de rede avançam dois bits dentro do último octeto, em que 10 e 20 começam ambos por 00: ${verdict(26)}.</p>`,
    cam: { target: [ST.mask - 0.8, 2.0, 0], az: -2, el: 8, dist: 42 }, lit: 'maskrow', look: {}, scene: 'mask',
    fig: "Comparando os bits de rede",
  },
  {
    kicker: '3.3', title: "Conectando e configurando uma LAN", sub: "primeiro o projeto, depois montar e verificar",
    body: `
      <p class="lede">O projeto da rede vem <b>antes</b> de qualquer dispositivo ser conectado: identifique os dispositivos, o cabeamento e as necessidades da rede e só então escolha a topologia e as configurações.</p>
      ${tbl(["para montá-la, você precisa de", 'for'], [["cabeamento adequado", "conectar dispositivos"], ["descascador de cabos", "remover a capa isolante"], ["conectores como o RJ45", "conectar cabos Ethernet aos dispositivos"], ["alicate de crimpagem", "fixar conectores aos cabos"], ["ferramentas de organização e identificação de cabos", "organizar e prender cabos e cabos de energia"], ["dispositivos de rede e dispositivos finais", "a própria rede"], ["óculos de proteção e luvas", "segurança pessoal"]])}
      <p>A senha, o endereço IP e a máscara de sub-rede de um <b>switch</b> podem ser definidos à mão na CLI ou na GUI do seu <b>console de gerenciamento</b>, acessado por um <b>cabo de console</b>. A figura digita um exemplo no estilo Cisco.</p>
      <p>Um <b>roteador</b> (ou gateway) é necessário para alcançar redes externas, inclusive a internet. Ele é configurado com um endereço IP e uma máscara de sub-rede para atuar como o <b>gateway padrão</b> dos dispositivos locais. Um <b>WAP</b>, ou os recursos sem fio de um roteador sem fio, acrescenta acesso sem fio; recebe um SSID, configurações de segurança sem fio, um endereço IP e uma máscara de sub-rede.</p>
      <p>Os <b>dispositivos finais</b> recebem endereços IP e máscaras compatíveis com a rede, um de cada vez (estático) ou automaticamente (DHCP). Depois, verifique com ${code('ping')}, que envia pacotes <b>ICMP</b> a um endereço; um dispositivo conectado responde. ${code(`ping ${M.GW1}`)} testa o caminho até o gateway.</p>`,
    cam: { target: [ST.build - 1.6, 1.2, 0.4], az: -4, el: 26, dist: 46 }, lit: 'console', look: {}, scene: 'build',
    fig: "Configurar, conectar, verificar",
  },
  {
    kicker: '3.3', title: "Uma rede sem fio interna e uma de visitantes", sub: "dois SSIDs em um ponto de acesso",
    body: `
      <p class="lede">A maioria dos WAPs pode criar uma <b>rede de visitantes</b>: acesso à internet sem acesso à rede interna, um nível de proteção para a rede principal.</p>
      <p>Configure <b>primeiro</b> a rede sem fio <b>interna</b>, para ter certeza de que suas configurações estão corretas e de que os dispositivos e recursos internos conseguem se comunicar: um SSID com uma senha forte, criptografia <b>WPA2 ou WPA3</b> e <b>WPS desativado</b>.</p>
      <p>Depois, ative a rede de visitantes nas configurações do roteador ou do ponto de acesso, geralmente acessadas digitando o endereço IP do dispositivo em um navegador e entrando com as credenciais de administrador. Ela é configurada como qualquer rede sem fio, com um <b>SSID separado</b>, uma senha forte e WPA2 ou WPA3.</p>
      ${tbl(['SSID', 'security', 'for'], M.SSIDS.map(s => [s.name, s.sec, s.role]))}
      <p>Outras medidas em uma rede de visitantes: <b>limitar o número de dispositivos</b>, <b>desativar o acesso à rede interna</b>, definir <b>horários de acesso ou limites de duração da sessão</b> e ativar um <b>portal cativo</b>, em que os usuários fazem login e aceitam os termos de uso.</p>
      <p><b>Verifique</b> conectando um dispositivo: como na figura, ele deve alcançar a internet, mas não os recursos internos.</p>`,
    cam: { target: [ST.guest - 0.6, 0.8, 0], az: -4, el: 30, dist: 40 }, lit: 'guestnet', look: {}, scene: 'guest',
    fig: "Visitante para a internet, não para dentro",
  },
  {
    kicker: '3.4', title: "Ameaças e controles em uma LAN segmentada", sub: "menor privilégio, segmento por segmento",
    body: `
      <p class="lede">Muitos tipos de usuários e dispositivos trazem três impactos comuns: <b>acesso não autorizado</b>, <b>conexões de dispositivos não verificados</b> e <b>exposição de dados</b>. Os controles de acesso preservam a confidencialidade, a integridade e a disponibilidade dos dados.</p>
      <p>O acesso não autorizado a sistemas administrativos ou a dados confidenciais acontece quando grupos de usuários, dispositivos ou recursos <b>não estão devidamente separados</b>; isso também pode interromper recursos compartilhados ou a produtividade. Uma segurança sem fio fraca (senhas simples, criptografia ultrapassada como o <b>WEP</b>, ou nenhuma) expõe os dados. <b>Dispositivos desconhecidos</b> podem interceptar o tráfego, espalhar malware ou contornar controles. Onde as regras de firewall são fracas ou mal configuradas, um adversário pode <b>se mover lateralmente</b> entre segmentos.</p>
      <p>Os controles seguem o <b>princípio do menor privilégio</b>: usuários e dispositivos recebem apenas o acesso mínimo de que precisam.</p>
      ${tbl(["para limitar", 'controls'], [["acesso não autorizado", "redes sem fio de visitantes isoladas; faixas de IP ou pools de DHCP distintos por grupo de dispositivos; segmentação física"], ["segurança sem fio fraca", "um SSID exclusivo para o segmento; senhas fortes; WPA2 ou WPA3"], ["dispositivos desconhecidos", "filtragem por endereço MAC; portas sem uso configuradas como desativadas; reservas de DHCP somente para dispositivos conhecidos"], ["movimento lateral", "apenas serviços essenciais (como a impressão) atravessam segmentos; regras de negar por padrão entre sub-redes"]])}
      <p>Na figura, um notebook desconhecido é ligado a uma porta ativa e sem uso e passa por uma brecha mal configurada em direção ao servidor de administração. Em seguida, os controles entram em ação: a porta é desligada, a brecha é fechada pela regra de negar por padrão, e só a impressão ainda atravessa.</p>`,
    cam: { target: [ST.threat - 0.2, 0.6, 0.4], az: -4, el: 38, dist: 40 }, lit: 'walls', look: {}, scene: 'threat',
    fig: "Movimento lateral, depois bloqueado",
  },
  {
    kicker: '3.4', title: "Divisão em sub-redes", sub: "bits de host emprestados à rede",
    body: `
      <p class="lede">A <b>divisão em sub-redes</b> (subnetting) separa uma rede em seções menores chamadas <b>sub-redes</b>, o que ajuda contra a congestão e na segurança e no gerenciamento. Bits de host são reatribuídos como bits de rede, então cada sub-rede tem menos endereços de host.</p>
      <p>${SB.net}/${SB.p} tem ${SB.bits} bits de host: 2<sup>${SB.bits}</sup> = ${SB.total} endereços. O primeiro é o <b>endereço de rede</b>, que identifica a sub-rede; o último é o <b>endereço de broadcast</b>, que alcança todos os dispositivos dela. A <b>faixa de hosts utilizáveis</b> fica entre eles: ${SB.usable} endereços. Uma rede com <i>n</i> bits de host comporta 2<sup><i>n</i></sup> − 2 hosts.</p>
      <p>Mudar a máscara para ${M.mask(SB.half)} (/${SB.half}) cria duas sub-redes: ${SB.net} – ${M.SUB_HALVES[0].bc} e ${M.SUB_HALVES[1].net} – ${M.SUB_HALVES[1].bc}, cada uma com o seu endereço de rede e de broadcast.</p>
      <p>O tamanho certo é o <b>menor</b> bloco que comporta todos os hosts <b>mais dois</b> endereços reservados:</p>
      ${tbl(['subnet', 'hosts', "endereços necessários", 'block', "bits de host", 'mask', 'range'], [[`A`, A.h, A.h + 2, A.size, A.n, `/${A.p}`, `${A.net} – ${A.bc}`], [`B`, B.h, B.h + 2, B.size, B.n, `/${B.p}`, `${B.net} – ${B.bc}`]])}
      <p>As sub-redes podem então ser atribuídas a VLANs ou segmentos como zonas de segurança. Cada uma precisa de uma faixa e de uma máscara <b>sem sobreposição</b>, configuradas em roteadores ou switches pela CLI ou pelas configurações de rede. Depois, verifique a conectividade entre dispositivos da mesma sub-rede.</p>`,
    cam: { target: [ST.subnet + 0.2, 0.4, 0.6], az: -4, el: 52, dist: 36 }, lit: 'grid', look: {}, scene: 'subnet',
    fig: "Uma rede, duas sub-redes, sub-redes dimensionadas",
  },
  {
    kicker: '3.5', title: "Filtragem por MAC", sub: "e a inundação de MACs que ela evita",
    body: `
      <p class="lede">A <b>filtragem por MAC</b> permite apenas endereços MAC aprovados. Uma porta de switch pode ser configurada para permitir um conjunto limitado ou específico de endereços MAC; todos os outros são negados.</p>
      <p>Limitar o número e a faixa de endereços MAC em uma porta física de switch impede que <b>dispositivos não autorizados</b> se conectem fisicamente à rede.</p>
      <p>Um switch aprende qual endereço MAC está em qual porta e os guarda em sua <b>tabela CAM</b>, de modo que envia cada quadro somente à porta a que se destina. Na <b>inundação de MACs</b> (MAC flooding), um dispositivo envia tantos endereços MAC únicos que a tabela CAM transborda e fica sem memória.</p>
      <p>O switch pode então falhar para um estado <b>fail-open</b> e transmitir todo o tráfego a todos os nós: congestão, e dados destinados a outros dispositivos podem ser <b>interceptados</b>. Na figura, a tabela comporta ${M.CAM.size} entradas (switches reais comportam milhares); a inundação a partir da porta ${M.CAM.attacker} a enche, e um quadro para a porta 3 sai por todas as portas.</p>
      <p>A filtragem por MAC evita isso: com a porta ${M.CAM.attacker} limitada a um endereço aprovado, os endereços inventados são descartados na porta e nunca chegam à tabela.</p>`,
    cam: { target: [ST.mac - 0.4, 1.2, 0.2], az: -4, el: 26, dist: 38 }, lit: 'cam', look: {}, scene: 'mac',
    fig: "Uma tabela CAM inundada, depois uma porta filtrada",
  },
  {
    kicker: '3.5', title: "Escolhendo um firewall", sub: "o quão fundo ele examina e o que ele protege",
    body: `
      <p class="lede">Os <b>firewalls</b> criam áreas com diferentes níveis de acesso e impedem o acesso ou o movimento não autorizado entre zonas. Para escolher um, pergunte que nível de <b>inspeção</b> é necessário (filtragem simples ou inspeção profunda de pacotes), se ele protege um <b>dispositivo, uma zona ou toda a organização</b> e se a rede está exposta à internet, guarda dados sensíveis ou tem usuários ou dispositivos não confiáveis.</p>
      ${tbl(['filtering', "o que faz", 'suits'], M.FW_LEVEL)}
      ${tbl(['placement', 'protects'], M.FW_PLACE)}
      <p>Um firewall de <b>perímetro</b> lida com grandes volumes de tráfego e aplica políticas amplas a todo o tráfego de entrada e de saída. Firewalls internos podem criar uma <b>sub-rede protegida</b> (uma <b>DMZ</b>) entre as redes públicas e os recursos internos: uma zona de menor segurança que hospeda serviços voltados ao público.</p>
      <p>Na figura, uma requisição vinda da internet chega ao servidor web na sub-rede protegida; um pacote dessa zona em direção à LAN interna é barrado pelo firewall interno; um notebook que circula entre redes leva consigo o seu próprio firewall baseado em host.</p>`,
    cam: { target: [ST.fw - 1.2, 0.8, 0.6], az: -4, el: 32, dist: 46 }, lit: 'perimeter', look: {}, scene: 'fw',
    fig: "Perímetro, sub-rede protegida, interno",
  },
  {
    kicker: '3.5', title: "Regras de firewall", sub: "listas de controle de acesso, de cima para baixo",
    body: `
      <p class="lede">Os firewalls <b>permitem ou negam</b> o tráfego de entrada e de saída por meio de regras. Uma lista de regras é uma <b>lista de controle de acesso (ACL)</b>. Ela é verificada <b>em ordem, de cima para baixo</b>, e a <b>primeira regra que corresponde</b> é aplicada.</p>
      <p>Uma regra típica informa a <b>direção</b> em uma interface (de entrada ou de saída), o <b>critério</b> (endereços IP, porta lógica, serviço ou aplicação) e a <b>ação</b> (permitir ou negar). Portas comuns:</p>
      ${tbl(['protocol', 'port', ''], [...M.PORTS_OK.map(r => [...r]), ...M.PORTS_BAD.map(([a, p, d]) => [a, p, `${d}: vulnerável`])])}
      <p>Uma ACL deve fechar as portas sem uso e vulneráveis, mantendo os serviços necessários. O exemplo do documento do curso mantém 443, 22 e 53 e fecha 80 e 23:</p>
      ${aclTable(M.ACL)}
      <p>A figura envia por ela um pacote de cada tipo: o HTTPS encontra a regra ${firstHit('TCP', 443)[0]}, o Telnet a regra ${firstHit('TCP', 23)[0]}, o DNS a regra ${firstHit('UDP', 53)[0]}.</p>
      <p><b>A ordem importa</b>; coloque as regras específicas acima das amplas. ${M.ORDER.map(([n, a, pr, p]) => `${n} ${a} ${pr} ${p}`).join(', then ')} permite o SSH e nega todo o restante do TCP de entrada. Invertida, a negação ampla corresponde primeiro, e o SSH também é negado. Depois, verifique se o acesso pretendido funciona e se o acesso não autorizado é bloqueado, por exemplo com ${code('ping')} para outros segmentos.</p>`,
    cam: { target: [ST.acl - 1.2, 1.4, 0], az: -4, el: 22, dist: 38 }, lit: 'aclrules', look: {}, scene: 'acl',
    fig: "Uma ACL, vence a primeira correspondência",
  },
  {
    kicker: '3.6', title: "Documentando a rede", sub: "para que a próxima pessoa possa consertá-la",
    body: `
      <p class="lede">A <b>documentação</b> torna a rede eficiente de gerenciar e de diagnosticar. Ela deve ser completa e clara para todos os usuários e <b>atualizada sempre que algo mudar</b>.</p>
      <p>Um <b>diagrama visual</b> mostra a topologia, com a segmentação física e lógica, os dispositivos identificados e as conexões com e sem fio. A figura é a rede do evento desenhada assim: cabos como linhas contínuas, enlaces sem fio como anéis.</p>
      <p>Os dispositivos recebem <b>nomes e funções consistentes e claros</b> (${['R', 'S1', 'sv', "Ws"].map(k => M.DOC[k][0]).join(', ')}) para ajudar a identificá-los e a diagnosticar problemas.</p>
      <p>O <b>esquema de endereçamento IP</b> é registrado, com todo dispositivo de endereço estático identificado, e os segmentos com seu próprio <b>firewall ou requisitos de controle de acesso</b> são anotados:</p>
      ${tbl(['segment', 'VLAN', 'network', 'gateway', "dispositivos estáticos", "regras de acesso"], [
        [P.name, P.vlan, `${P.net}/${P.p}`, P.gw, M.DOC.S1[0], "para a equipe: somente tráfego de streaming"],
        [S.name, S.vlan, `${S.net}/${S.p}`, S.gw, ['S2', 'sv', 'st', 'mg', "Ws"].map(k => M.DOC[k][0]).join(', '), "ferramentas de administração: somente PCs de gerenciamento"],
        [G.name, G.vlan, `${G.net}/${G.p}`, G.gw, M.DOC.Wg[0], "somente internet; sem acesso interno"]])}`,
    cam: { target: [ST.lan + 1.8, 0.6, 0.6], az: -6, el: 40, dist: 60 }, lit: 'lanrouter', look: { ai: 0, doc: 1 }, scene: 'lan',
    fig: "A rede, identificada",
  },
  {
    kicker: '3.6', title: "Diagnosticando e consertando uma LAN segmentada", sub: "encontrar a causa, corrigir, verificar",
    body: `
      <p class="lede">Problemas comuns: dispositivos que <b>não conseguem se conectar</b>, <b>acesso limitado</b> a recursos internos, <b>desempenho lento</b>. Tente primeiro as soluções comuns: reinicie o roteador, o switch ou o WAP; reinicie os dispositivos afetados; desconecte e reconecte; confira o SSID e a senha. Se isso falhar, reúna informações de diagnóstico.</p>
      ${tbl(['cause', "como identificar", 'solutions'], [
        ["servidor DHCP fora do ar ou pool esgotado", `a configuração de IP mostra um endereço <b>APIPA</b> (169.254.x.x), que não alcança nada fora da rede local`, "reinicie o servidor DHCP; amplie a faixa do pool; encurte a concessão para que os endereços sejam reciclados mais rápido"],
        ["gateway ou máscara ausente ou incorreta", "compare a configuração de IP com as configurações da rede", "atribua o gateway e a máscara corretos; confirme que as configurações de DHCP incluem as informações da rede"],
        ["regras ou restrições de firewall", `${code('ping')} endereços internos e externos`, "coloque as regras de permissão antes das negações amplas; verifique as negações; verifique a direção, as portas e os protocolos; permita o tráfego de saída necessário"],
        ["sinal fraco ou interferência", `um analisador de sinal sem fio: abaixo de ${M.neg(M.SIGNAL.limit)} dBm, o WAP está longe demais ou bloqueado; muito ruído indica EMI`, "mova o WAP; remova obstruções; afaste-o de micro-ondas e de dispositivos Bluetooth"],
        ["energia instável", `um analisador de energia: abaixo de ${M.POWER.lo} V ou acima de ${M.POWER.hi} V em um sistema de ${M.POWER.nominal} V; quedas breves em vários dispositivos apontam para um circuito compartilhado ou sobrecarregado`, "mude os dispositivos para outro circuito; instale um nobreak (UPS)"]])}
      <p>Quedas curtas, de menos de 5 segundos, podem não gerar nenhum alerta de software e ainda assim perturbar as tabelas de roteamento ou as concessões de DHCP. O registro de energia da figura mostra ${M.POWER.dips} quedas breves abaixo de ${M.POWER.lo} V em ${M.POWER.log.length} segundos.</p>
      <p>Por fim, <b>verifique</b>: os dispositivos mantêm uma conexão estável e alcançam os recursos internos e externos conforme necessário.</p>`,
    cam: { target: [ST.fix + 0.6, 1.0, 0.2], az: -4, el: 28, dist: 58 }, lit: 'fixwifi', look: {}, scene: 'fix',
    fig: "Três falhas, encontradas e consertadas",
  },
];

const at = (s, k) => M.T(s, k);
const yes = b => (b ? 'yes' : 'no');
export const PLATES = {
  lanrouter: { text: "O roteador liga os segmentos e a internet. O gateway padrão de cada dispositivo é o endereço do roteador no segmento desse dispositivo.", facts: () => M.SEGS.map(s => [`gateway, ${s.name.toLowerCase()}`, s.gw]) },
  lanplayers: { text: `O segmento dos jogadores: PCs de jogos, ligados por cabo ao seu próprio switch, VLAN ${P.vlan}.`, facts: () => [['network', `${P.net}/${P.p}`], ["PCs de jogos no evento", E.gaming]] },
  lanstaff: { text: `O segmento da equipe: o servidor e os PCs de streaming e de gerenciamento com fio; treinadores e jurados no WAP da equipe. VLAN ${S.vlan}.`, facts: () => [['network', `${S.net}/${S.p}`], ['static', `${M.DOC.sv[0]} ${M.DOC.sv[1].split(' ')[0]}`]] },
  languest: { text: "O segmento de visitantes: celulares dos espectadores em sua própria rede sem fio, somente internet.", facts: () => [['network', `${G.net}/${G.p}`], ["no projeto da IA", 'missing']] },
  aimiss: { text: "Onde deveria estar o segmento de visitantes. O prompt nunca mencionou os espectadores, então o projeto da IA não tem outro lugar para os celulares deles além da rede da equipe.", facts: () => [["segmentos no projeto", `${M.SEGS.length - 1} of ${M.SEGS.length}`], ['missing', "rede sem fio de visitantes"]] },
  topopk: { text: "Um pacote do nó 1 ao nó 4. Na estrela, ele sempre atravessa o switch; na malha, vai direto ou contorna um cabo com falha.", facts: s => { const t = M.topoAt(at(s, 'topo')); return [['star', t.hub > 0.5 ? "sem caminho" : "pelo switch"], ['mesh', t.cut > 0.5 ? 'rerouted' : 'direct']]; } },
  lanpk: { text: "Tráfego pela rede: o PC de um jogador ao PC de streaming pelo roteador; o celular de um visitante direto para a internet.", facts: s => { const l = M.lanAt(at(s, 'lan')); return [['now', l.k ? "celular de visitante → internet" : "PC de jogador → PC de streaming"], ["atravessa o roteador", 'yes']]; } },
  roles: { text: "O dispositivo de cada função, escolhido conforme o que o usuário faz e o desempenho de que precisa.", facts: () => M.ROLES.map(([r, d]) => [r, d]) },
  rolesHi: { text: "Dispositivos de alto desempenho, com fio: os jogadores precisam de altas taxas de quadros e baixa latência de entrada; o gerenciamento precisa de acesso confiável.", facts: () => M.ROLES.filter(r => r[5]).map(([r, d]) => [r, `${d}, com fio`]) },
  waps: { text: `Celulares de espectadores entrando nos WAPs, ${M.WAP.mobileLo} em cada um (o limite inferior de ${M.WAP.mobileLo}–${M.WAP.mobileHi}).`, facts: s => [['phones', `${M.countAt(at(s, 'count')).phones} of ${E.phones}`], ["WAPs de visitantes", M.WAPS_GUEST]] },
  switches: { text: `Switches de ${M.SW.ports} portas. Todo dispositivo com fio e todo WAP ocupa uma porta; uma porta de cada switch é seu uplink para o roteador.`, facts: s => [["portas em uso", `${M.countAt(at(s, 'count')).ports} of ${M.PORTS}`], ['switches', M.SWITCHES]] },
  gw: { text: "O roteador: liga os segmentos dos switches e é o gateway padrão de todos os dispositivos.", facts: () => [['uplinks', M.SWITCHES]] },
  segA: { text: `Segmento ${network(TR.src)}: o emissor e um vizinho no mesmo switch.`, facts: () => [['sender', `${TR.src}/${TR.p}`], ['neighbor', TR.near]] },
  segB: { text: "O outro segmento: seu próprio switch e sua própria faixa.", facts: () => [['server', TR.far]] },
  rtable: { text: "O roteador e sua tabela de roteamento. O endereço de destino é comparado com cada entrada; o pacote sai em direção ao segmento correspondente.", facts: () => M.RTABLE.map(([d, p]) => [d, p]) },
  frame: { text: "O pacote: endereços IP de origem e de destino em seu cabeçalho.", facts: s => { const r = M.travelAt(at(s, 'travel')); const dst = r.k ? TR.far : TR.near; return [['from', TR.src], ['to', dst], ["mesma rede", yes(M.sameNet(TR.src, dst, TR.p))], ["vai para", r.k ? `o gateway ${TR.gw}` : "seu MAC, pelo switch"]]; } },
  vlans: { text: "Um switch gerenciável, com suas portas atribuídas a VLANs. Hardware compartilhado, tráfego logicamente separado.", facts: () => M.VLANS.map(v => [`VLAN ${v.id}`, v.name]) },
  vlanframes: { text: "Um quadro alcança apenas as portas da sua própria VLAN.", facts: s => [["VLAN agora", `${M.VLANS[M.segAt(at(s, 'seg')).v].id}`]] },
  physical: { text: "Um laboratório com seu próprio switch e roteador, separado do resto: segmentação física, a separação mais forte, com mais custo.", facts: () => [["hardware compartilhado", 'none']] },
  star: { text: "Uma estrela: todos os nós em um switch central. Barata e fácil de diagnosticar; o switch é um ponto único de falha.", facts: s => { const t = M.topoAt(at(s, 'topo')); return [['cables', M.STAR_LINKS], ["nós isolados", t.hub > 0.5 ? M.TOPO_N : t.cut > 0.5 ? 1 : 0]]; } },
  mesh: { text: "Uma malha completa: todos os nós ligados por cabo a todos os outros. As falhas são contornadas; mais cabeamento e gerenciamento.", facts: s => { const t = M.topoAt(at(s, 'topo')); return [['cables', M.MESH_LINKS], ["cabos com falha", t.hub > 0.5 ? M.MESH_CUT.length : t.cut > 0.5 ? 1 : 0], ["nós isolados", 0]]; } },
  dhcpsrv: { text: "O servidor DHCP do roteador: concede endereços do seu pool, com a máscara e o gateway.", facts: () => [['mask', PL.mask], ['gateway', PL.gw], ['lease', `${PL.lease} h`]] },
  pool: { text: "O pool: uma faixa de endereços para conceder. O servidor fora dele tem um endereço estático.", facts: s => [['pool', `${PL.first} – ${PL.last}`], ['leased', `${M.dhcpAt(at(s, 'dhcp')).got} of ${PL.size}`], ["servidor estático", PL.static]] },
  leases: { text: "Hosts configurados para obter um endereço automaticamente, cada um recebendo o próximo livre.", facts: s => [['hosts', M.dhcpAt(at(s, 'dhcp')).got]] },
  ipcfg: { text: "ipconfig no primeiro host: confira o endereço, a máscara, o gateway e o MAC com o plano.", facts: () => [['IPv4', M.POOL_ADDR[0]], ["Physical Address", M.MAC1]] },
  bits: { text: "Os três endereços, bit a bit. Sob os uns da máscara, os bits de rede são comparados.", facts: () => M.CMP.map((a, i) => [`address ${i + 1}`, a]) },
  maskrow: { text: "A máscara de sub-rede: uns para os bits de rede, zeros para os bits de host.", facts: s => { const m = M.maskAt(at(s, 'mask')); return [['CIDR', `/${m.p}`], ['mask', M.mask(m.p)], ["1 e 2", M.sameNet(M.CMP[0], M.CMP[1], m.p) ? "mesma rede" : 'different'], ["1 e 3", M.sameNet(M.CMP[0], M.CMP[2], m.p) ? "mesma rede" : 'different']]; } },
  console: { text: "Um notebook no cabo de console do switch, definindo a senha, o endereço IP e a máscara na CLI.", facts: () => [["IP do switch", M.SW_IP], ['mask', M.mask(24)]] },
  lanhw: { text: "A LAN: roteador (o gateway), switch, WAP e dispositivos finais, configurados em ordem após o projeto.", facts: s => [['step', M.STEPS[M.buildAt(at(s, 'build')).step]]] },
  ping: { text: "Verificação: o ping envia pacotes ICMP; o gateway responde.", facts: () => [['target', M.GW1]] },
  ssids: { text: "Um WAP, dois SSIDs: interno e de visitantes, cada um com sua própria senha e criptografia.", facts: () => M.SSIDS.map(s => [s.name, s.sec]) },
  guestnet: { text: "O celular de um visitante: sai para a internet, mas é barrado na rede interna.", facts: s => { const g = M.guestAt(at(s, 'guest')); return [['internet', g.a > 0.9 ? 'reached' : "a caminho"], ["servidor interno", g.bounce > 0.5 ? 'blocked' : '—']]; } },
  internal: { text: "A rede interna: configurada primeiro, WPA3, WPS desativado.", facts: () => [['SSID', M.SSIDS[0].name]] },
  guestcfg: { text: "Os limites extras da rede de visitantes.", facts: () => [["dispositivos no máximo", M.GUEST.devices], ['hours', M.GUEST.hours], ["portal cativo", 'on'], ["acesso interno", 'off']] },
  segs: { text: "Três segmentos: visitantes, usuários e administração, cada um com sua própria faixa.", facts: () => [['segments', 3]] },
  intruder: { text: "Um dispositivo desconhecido em uma porta sem uso, depois se movendo lateralmente por uma regra fraca.", facts: s => [['port', M.threatAt(at(s, 'threat')).ctl > 0.5 ? "desativada" : "ativa (sem uso)"]] },
  walls: { text: "Os limites entre os segmentos. Mal configurados, deixam uma brecha; negar por padrão a fecha, e só os serviços essenciais atravessam.", facts: s => { const t = M.threatAt(at(s, 'threat')); return [["entre sub-redes", t.ctl > 0.5 ? "negar por padrão" : "brecha: regra fraca"], ["permitido entre eles", t.ctl > 0.5 ? "somente impressão" : 'anything']]; } },
  grid: { text: `${SB.net}/${SB.p}: ${SB.total} addresses, one tile each. Red: network addresses. Blue: broadcast addresses.`, facts: s => { const k = M.subnetAt(at(s, 'subnet')).k; return k === 0 ? [['addresses', SB.total], ['usable', SB.usable]] : k === 1 ? [['mask', `/${SB.half}`], ['subnets', 2], ["utilizáveis cada", M.usable(32 - SB.half)]] : [['A', `${A.net}/${A.p}: ${M.usable(A.n)} usable for ${A.h}`], ['B', `${B.net}/${B.p}: ${M.usable(B.n)} usable for ${B.h}`]]; } },
  camsw: { text: "Um switch: três hosts conhecidos e um atacante na porta 4.", facts: () => M.CAM.legit.map(([p, m]) => [`port ${p}`, m]) },
  cam: { text: `A tabela CAM: endereço MAC → porta. ${M.CAM.size} entradas aqui.`, facts: s => { const m = M.macAt(at(s, 'mac')); return [['entries', `${M.camRows(m).length} of ${M.CAM.size}`], ['state', m.sec > 0.5 ? "porta 4 filtrada" : m.flood > 0.99 ? "cheia: fail-open" : 'normal']]; } },
  flood: { text: "Quadros da porta 4, cada um com um endereço MAC inventado.", facts: () => [["da porta", M.CAM.attacker]] },
  perimeter: { text: "O firewall de perímetro: entre a internet e a rede interna; a primeira linha de defesa, com regras amplas para todo o tráfego.", facts: () => [["tipo típico", "com estado (stateful) ou NGFW"]] },
  dmz: { text: "A sub-rede protegida (DMZ): uma zona de menor segurança para serviços voltados ao público.", facts: () => [['hosts', "o servidor web público"]] },
  internalfw: { text: "Um firewall interno: isola a LAN sensível e impede o movimento lateral a partir da sub-rede protegida.", facts: () => [["da DMZ para a LAN", 'denied']] },
  hostfw: { text: "Um firewall baseado em host: software em um notebook que circula entre redes.", facts: () => [['protects', "um dispositivo"]] },
  aclwall: { text: "O firewall aplicando a ACL ao tráfego de entrada.", facts: s => { const a = M.aclAt(at(s, 'acl')), [pr, p] = M.ACL_PK[a.k], r = M.ACL[M.firstMatch(M.ACL, pr, p)]; return [['packet', `${pr} ${p}`], ['result', r[1]]]; } },
  aclrules: { text: "A ACL, lida de cima para baixo; a primeira regra que corresponde decide.", facts: s => { const a = M.aclAt(at(s, 'acl')), [pr, p, nm] = M.ACL_PK[a.k], r = M.ACL[M.firstMatch(M.ACL, pr, p)]; return [['packet', `${nm}: ${pr} ${p}`], ["primeira correspondência", `rule ${r[0]}`], ['action', r[1]]]; } },
  aclpk: { text: "Pacotes de entrada, um para cada serviço.", facts: () => M.ACL_PK.map(([pr, p, n]) => [n, `${pr} ${p}`]) },
  fixdhcp: { text: `Um pool cheio: o próximo host atribui a si mesmo um endereço APIPA. Ampliar o pool em ${M.FIX_POOL.grow} resolve.`, facts: () => [['before', M.APIPA], ['after', M.add(M.POOL.first, M.POOL.size)]] },
  fixwifi: { text: `Um notebook atrás de uma parede: ${M.neg(M.SIGNAL.far)} dBm, abaixo de ${M.neg(M.SIGNAL.limit)}. Mover o WAP o leva a ${M.neg(M.SIGNAL.moved)} dBm.`, facts: s => { const f = M.fixAt(at(s, 'fix')); return [['signal', `${M.neg(f.k === 1 && f.fix > 0.5 ? M.SIGNAL.moved : M.SIGNAL.far)} dBm`], ["fraco abaixo de", `${M.neg(M.SIGNAL.limit)} dBm`]]; } },
  fixpower: { text: `Um registro de energia de um circuito de ${M.POWER.nominal} V, uma leitura por segundo; um nobreak o estabiliza.`, facts: () => [["quedas fora da faixa", M.POWER.dips], ['range', `${M.POWER.lo}–${M.POWER.hi} V`]] },
};
function network(a) { return M.network(a, TR.p); }
