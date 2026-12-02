// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every organization, person, log and dollar figure is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const usd = v => `$${v.toLocaleString('en-US')}`;
const R = M.RESP;
const cap = s => s[0].toUpperCase() + s.slice(1);
const pre = lines => `<pre class="code">${lines.join('\n')}</pre>`;
const logLines = M.DOORLOG.map(([t, b, s], i) => (M.FLAGGED.includes(i) ? `<span class="r">${t}  porta SRV-1  crachá ${b}  aberta ${s.toFixed(1)} s</span>` : `${t}  porta SRV-1  crachá ${b}  aberta ${s.toFixed(1)} s`));
const flagged = M.FLAGGED.map(i => M.DOORLOG[i]);
const [rHigh, rMod, rLow] = M.PRISK;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Proteção de espaços", sub: "risco, controles e segurança física",
    body: `
      <p class="lede">Um adversário que consegue chegar a um dispositivo pode contornar muitos dos controles técnicos que o protegem. Proteger o espaço físico é uma primeira camada de defesa.</p>
      <p>A figura é um escritório (hipotético). Um funcionário passa o crachá na porta do saguão; um adversário entra logo atrás dele antes que ela se feche. Ninguém vigia o corredor, e a porta da sala de servidores não tem tranca. Em ${M.ADV[M.ADV.length - 2][0]} segundos o adversário está diante dos servidores, sem ter adivinhado uma senha nem passado por um firewall.</p>
      <p>Para enxergar as fraquezas de um espaço, pense como um adversário: o que há de valioso aqui, quem iria querer isso e qual fraqueza permitiria chegar até lá?</p>
      <p>Este capítulo é a Unidade 2 de AP Cybersecurity, Proteção de espaços. Primeiro apresenta as ideias que o curso inteiro usa (2.1): quem ataca e como, como avaliar e gerenciar riscos e como escolher controles de segurança. Depois as aplica a um prédio: ataques e vulnerabilidades físicas (2.2), proteção de um espaço (2.3) e detecção de uma violação física (2.4). A prova é ponderada por habilidade, não por unidade: analisar o risco, mitigar o risco e detectar ataques valem, cada um, de 25 a 40% da seção de múltipla escolha.</p>`,
    cam: { target: [ST.plan, 0, 0.4], az: -4, el: 58, dist: 54 }, lit: 'people', look: {}, scene: 'plan',
    fig: "Entrando em um escritório por tailgating",
  },
  {
    kicker: '2.1', title: "Engenharia social", sub: "pressão, aplicada de propósito",
    body: `
      <p class="lede">Os engenheiros sociais usam táticas psicológicas para manipular os alvos a tomar uma ação desejada: revelar uma senha, segurar uma porta, conectar um pen drive.</p>
      <p>A mensagem da figura (hipotética) usa sete táticas, acesas uma por vez:</p>
      <ul>
        <li><b>Pretexting</b> (pretexto): um motivo plausível para contatar o alvo (uma migração de caixa de e-mail).</li>
        <li><b>Autoridade</b>: passar-se por alguém com poder sobre o alvo, ou repassar as instruções dessa pessoa (o diretor de tecnologia da informação).</li>
        <li><b>Intimidação</b>: declarar consequências negativas se as exigências não forem cumpridas (bloqueada e denunciada).</li>
        <li><b>Consenso</b>: pressão social, fazendo o alvo acreditar que todos os outros estão fazendo.</li>
        <li><b>Escassez</b>: uma sensação de disponibilidade limitada (só 10 vagas).</li>
        <li><b>Familiaridade</b>: fingir ser, ou conhecer, alguém próximo do alvo, para pegar confiança emprestada.</li>
        <li><b>Urgência</b>: um prazo que exige ação rápida para evitar consequências negativas (3 da tarde de hoje).</li>
      </ul>
      <p>As táticas funcionam juntas. A urgência e a intimidação não deixam tempo para conferir; a autoridade e a familiaridade fazem a conferência parecer grosseria.</p>`,
    cam: { target: [ST.pressure + 1.2, 1.6, 0], az: -2, el: 8, dist: 34 }, lit: 'cue', look: {}, scene: 'pressure',
    fig: "Sete táticas em uma mensagem",
  },
  {
    kicker: '2.1', title: "Adversários", sub: "quem ataca, e por quê",
    body: `
      <p class="lede">Saber quem provavelmente vai atacar, e por quê, diz ao defensor o que eles vão buscar e com que empenho vão tentar.</p>
      <p>Os <b>script kiddies</b> são adversários de baixa habilidade que usam ferramentas desenvolvidas por outros sem entender como elas funcionam. Muitas vezes são movidos por ganância ou pelo desejo de reconhecimento.</p>
      <p>Os <b>hacktivistas</b> são movidos por causas sociais, políticas ou pessoais. Comprometem computadores e redes para apoiar sua causa ou deter um mal que enxergam, acreditando que seus objetivos justificam seus métodos ilegais.</p>
      <p>Os <b>insiders</b> (agentes internos) são ameaças singulares porque já têm credenciais legítimas e acesso a sistemas e dados: na figura, o insider está dentro do muro. Podem ser recrutados por terceiros mal-intencionados e movidos por ganância ou vingança.</p>
      <p>Os <b>ciberterroristas</b> são movidos por política ou crenças e buscam perturbar comunidades, regiões ou nações inteiras, por exemplo atacando uma rede elétrica, uma estação de tratamento de água ou outra infraestrutura civil. Agem de forma independente ou a serviço de governos ou organizações criminosas.</p>
      <p>As <b>organizações criminosas transnacionais</b> buscam ganho financeiro, principalmente lançando ransomware e roubando a propriedade intelectual (PI) de empresas para vendê-la em mercados ilegais.</p>`,
    cam: { target: [ST.foes + 0.4, 0.6, 0.6], az: -4, el: 30, dist: 44 }, lit: 'foes', look: {}, scene: 'foes',
    fig: "Cinco tipos de adversário",
  },
  {
    kicker: '2.1', title: "As fases de um ataque", sub: "de olhar até não deixar rastro",
    body: `
      <p class="lede">Os ataques cibernéticos buscam interromper, prejudicar, roubar ou destruir dispositivos, redes ou dados. Os adversários trabalham em fases, embora nem todo ataque use todas elas.</p>
      ${tbl(['phase', "o que o adversário faz"], M.PHASES.map(([p, d]) => [cap(p), d]))}
      <p>No <b>reconhecimento</b>, o adversário reúne o máximo de informações possível sobre o alvo, muitas vezes por inteligência de fontes abertas (OSINT): páginas de funcionários, postagens em redes sociais, anúncios de vagas. No <b>acesso inicial</b>, ele estabelece uma base em um computador, muitas vezes por engenharia social ou por credenciais comprometidas ou fracas.</p>
      <p>Para manter esse acesso sem precisar reconquistá-lo, ele estabelece a <b>persistência</b>, muitas vezes com um malware como um trojan de acesso remoto (RAT) ou um rootkit que usa um protocolo de comando e controle (C2) para receber comandos e devolver resultados.</p>
      <p>No <b>movimento lateral</b>, ele escala privilégios alcançando computadores e contas com permissões elevadas. <b>Agindo sobre o alvo</b>, coleta os dados visados e os exfiltra, interrompe serviços ou destrói dados. Por fim, muitos tentam <b>evadir a detecção</b> removendo ou editando arquivos de log e apagando os arquivos que plantaram.</p>`,
    cam: { target: [ST.phases + 0.2, 0, -0.4], az: -4, el: 40, dist: 46 }, lit: 'intrusion', look: {}, scene: 'phases',
    fig: "Um ataque, fase por fase",
  },
  {
    kicker: '2.1', title: "Ativos, ameaças e vulnerabilidades", sub: "o que forma um risco",
    body: `
      <p class="lede">O <b>risco</b> ocorre quando uma ameaça pode explorar uma vulnerabilidade para comprometer um ativo.</p>
      <p>Um <b>ativo</b> é qualquer coisa valiosa: ${M.ASSETS.slice(0, -1).join(', ')} e ${M.ASSETS[M.ASSETS.length - 1]}. Aqui, é um servidor com dados de clientes.</p>
      <p>Uma <b>ameaça</b> é o que poderia causar o dano: um adversário humano ou um desastre natural. Uma <b>vulnerabilidade</b> é uma fraqueza ou falha que poderia permitir o comprometimento de um ativo: aqui, uma porta sem tranca.</p>
      <p>Na primeira metade da figura, os três se alinham: a ameaça atravessa a porta destrancada e chega ao servidor. Na segunda metade, uma tranca elimina a vulnerabilidade, e a mesma ameaça para na porta. O ativo vale tanto quanto antes, e o adversário está tão determinado quanto antes, mas esse caminho está fechado.</p>
      <p>Por isso a avaliação de riscos começa listando os ativos, as ameaças a cada um e as vulnerabilidades específicas que uma ameaça poderia usar contra eles.</p>`,
    cam: { target: [ST.triple + 0.2, 0.4, 0.2], az: -6, el: 42, dist: 28 }, lit: 'vuln', look: {}, scene: 'triple',
    fig: "Uma ameaça, uma vulnerabilidade, um ativo",
  },
  {
    kicker: '2.1', title: "Probabilidade e gravidade", sub: "os dois fatores da avaliação de riscos",
    body: `
      <p class="lede">A avaliação de riscos considera dois fatores: a <b>probabilidade</b> de um ataque contra uma vulnerabilidade específica e a <b>gravidade</b> do dano previsto se ele acontecer.</p>
      <p>A probabilidade depende do <b>valor do alvo</b> (os adversários vão atrás do que julgam valioso), da <b>habilidade exigida</b> (exploits bem documentados exigem menos habilidade, então mais adversários conseguem realizá-los) e da <b>motivação e das capacidades dos prováveis adversários</b> (os habilidosos e motivados conseguem executar exploits mais complexos).</p>
      <p>A gravidade costuma ser medida pelo <b>custo financeiro</b>, que pode incluir impactos à reputação e às operações.</p>
      <p>Uma avaliação <b>qualitativa</b> classifica cada risco em palavras. A figura coloca ${M.RISKS.length} riscos a uma clínica veterinária (hipotética) em uma grade de probabilidade contra gravidade; a classificação de cada célula combina as duas, de ${M.RATINGS[0]} a ${M.RATINGS[M.RATINGS.length - 1]}:</p>
      ${tbl(['risk', 'likelihood', 'severity', 'rating'], M.RISKS.map(r => [`${r.n}. ${r.name}`, M.LIKE[r.l], M.SEV[r.s], r.rate]))}
      <p>O motivo aumenta a probabilidade mesmo sem lucro: um hacktivista que se opõe à política da clínica não ganha nada ao pichar o site dela, mas ele é um alvo de alto valor para esse hacktivista.</p>`,
    cam: { target: [ST.matrix + 0.6, 2.2, 0], az: -2, el: 10, dist: 34 }, lit: 'risks', look: { quant: 0 }, scene: 'matrix',
    fig: "Uma matriz qualitativa de risco",
  },
  {
    kicker: '2.1', title: "Classificando e documentando o risco", sub: "qualitativo ou quantitativo",
    body: `
      <p class="lede">O resultado de uma avaliação de riscos pode ser <b>qualitativo</b> (baixo, médio, alto, severo; ou “provável, alto impacto”) ou <b>quantitativo</b>: um número em uma escala, como 1–10, ou um impacto quantificável, como uma perda em dólares por ano.</p>
      <p>A figura dá aos mesmos ${M.RISKS.length} riscos uma classificação quantitativa, uma perda anual estimada (hipotética), como a altura de cada coluna. Os números facilitam comparar e ordenar os riscos:</p>
      ${tbl(['risk', 'qualitative', 'quantitative'], M.RISKS_BY_LOSS.map(r => [`${r.n}. ${r.name}`, r.rate, `${usd(r.loss)} por ano`]))}
      <p>A documentação da avaliação de riscos deve incluir:</p>
      <ul>
        <li>os ativos vulneráveis e seu valor;</li>
        <li>descrições das prováveis ameaças aos ativos;</li>
        <li>detalhes das vulnerabilidades específicas de ativos específicos e de como seriam exploradas;</li>
        <li>uma explicação da gravidade do dano (financeiro, operacional, de reputação) se um ativo fosse comprometido e da probabilidade desse comprometimento;</li>
        <li>uma classificação final, quantitativa ou qualitativa, para cada risco.</li>
      </ul>`,
    cam: { target: [ST.matrix + 0.6, 2.4, 0], az: -14, el: 22, dist: 36 }, lit: 'losses', look: { quant: 1 }, scene: 'matrix',
    fig: "Os mesmos riscos, em dólares",
  },
  {
    kicker: '2.1', title: "Gerenciando o risco", sub: "evitar, transferir, mitigar, aceitar",
    body: `
      <p class="lede">Depois que um risco é identificado e avaliado, a organização tem quatro opções: <b>evitá-lo</b>, <b>transferi-lo</b>, <b>mitigá-lo</b> ou <b>aceitá-lo</b>.</p>
      <p>A figura acompanha um risco (hipotético): laptops de funcionários com registros de clientes, uma perda estimada de ${usd(R.start)} por ano por roubo.</p>
      <p>A <b>prevenção</b> (avoidance) interrompe a atividade que gera o risco. Os funcionários precisam dos laptops para trabalhar, e se uma atividade é parte essencial da missão da organização, não é possível evitá-la.</p>
      <p>A <b>transferência</b> coloca o fardo sobre outra entidade, como uma seguradora, um governo ou os consumidores. Uma apólice de seguro assume ${usd(R.transfer)} dele.</p>
      <p>A <b>mitigação</b> implementa controles de segurança para reduzir a probabilidade ou o impacto do risco. A criptografia e os cabos de segurança eliminam ${usd(R.mitigate)}.</p>
      <p>O que sobra, ${usd(R.start)} − ${usd(R.transfer)} − ${usd(R.mitigate)} = ${usd(R.residual)}, é o <b>risco residual</b>: o nível de risco que a organização está disposta a <b>aceitar</b>. Aceitar é reconhecer que a segurança absoluta é inalcançável.</p>
      <p>Para economizar dinheiro e tempo da equipe, as organizações preferem controles com bom custo-benefício e fáceis de instalar e manter. Um controle de <b>bom custo-benefício</b> custa menos para instalar e manter do que a perda esperada com um ataque: os controles daqui custam ${usd(R.control)} por ano e eliminam ${usd(R.mitigate)} de perda esperada.</p>`,
    cam: { target: [ST.respond + 0.2, 1.4, 0], az: -4, el: 16, dist: 44 }, lit: 'riskcol', look: {}, scene: 'respond',
    fig: "Um risco, quatro respostas",
  },
  {
    kicker: '2.1', title: "A tríade CIA", sub: "o que um controle protege",
    body: `
      <p class="lede">Todo controle de segurança atende a pelo menos um de três princípios: <b>confidencialidade</b>, <b>integridade</b> e <b>disponibilidade</b>.</p>
      ${tbl(['principle', "garante que", "sem ele"], M.CIA.map(([p, a, b]) => [cap(p), a, b]))}
      <p>A figura toma um registro de cliente e quebra cada princípio, um por vez. A confidencialidade falha quando uma cópia sai para alguém sem autorização para vê-la. A integridade falha quando um valor é alterado: o saldo mostra ${M.CIA_VAL[1]} onde era ${M.CIA_VAL[0]}, e o registro já não é confiável. A disponibilidade falha quando o registro está lá, mas os usuários autorizados não conseguem alcançá-lo.</p>
      <p>Nomear o princípio em jogo ajuda a escolher o controle: a criptografia protege a confidencialidade, uma verificação de hash detecta a perda de integridade e uma fonte de energia reserva protege a disponibilidade.</p>`,
    cam: { target: [ST.cia, 0.8, 0.2], az: -4, el: 30, dist: 30 }, lit: 'cia', look: {}, scene: 'cia',
    fig: "Confidencialidade, integridade, disponibilidade",
  },
  {
    kicker: '2.1', title: "Tipos e funções dos controles", sub: "o que um controle é e o que ele faz",
    body: `
      <p class="lede">Os controles de segurança podem ser classificados por <b>tipo</b>, o que eles são, e por <b>função</b>, o que eles fazem.</p>
      <p>Por tipo: os controles <b>físicos</b> dão segurança no espaço físico (trancas, cercas, câmeras, bolardos, seguranças); os controles <b>técnicos</b> dão segurança no espaço digital (firewalls, software antimalware, criptografia); os controles <b>gerenciais</b> são as regras, diretrizes, políticas e procedimentos que especificam a segurança que deve existir (políticas de senhas, revisões periódicas de acesso, planos de resposta a incidentes, IRPs).</p>
      <p>Por função: os controles <b>preventivos</b> tratam vulnerabilidades potenciais para impedir que um adversário ataque (trancas, criptografia); os controles <b>de detecção</b> ajudam a identificar ataques quando ocorrem (sistemas de detecção de intrusões, IDSs; câmeras; sistemas de gerenciamento de informações e eventos de segurança, SIEM); os controles <b>corretivos</b> consertam problemas e ajudam a restaurar os sistemas ao estado operacional (correção de vulnerabilidades, conserto de um leitor de cartão quebrado, sistemas de prevenção de intrusões, IPSs).</p>
      <p>Todo controle tem um tipo e uma função. Uma câmera é física e de detecção; a criptografia é técnica e preventiva. A figura coloca um exemplo em cada célula.</p>`,
    cam: { target: [ST.grid + 0.6, 1.8, 0], az: -2, el: 8, dist: 36 }, lit: 'ctl', look: {}, scene: 'grid',
    fig: "Controles por tipo e função",
  },
  {
    kicker: '2.1', title: "Defesa em profundidade", sub: "camadas, para que uma falha não seja o fim",
    body: `
      <p class="lede">Uma estratégia de <b>defesa em profundidade</b>, ou defesa em camadas, usa vários tipos de controles de segurança para proteger dados e sistemas sensíveis.</p>
      <p>As camadas podem incluir ${M.LAYERS.slice(0, -1).join(', ')} e ${M.LAYERS[M.LAYERS.length - 1]}. Na figura, os dados ficam no centro e cada anel é uma camada.</p>
      <p>O adversário passa pelas ${M.STOP} primeiras: a camada humana falha quando ${M.PASS[0]}; a camada física é ultrapassada quando ele está ${M.PASS[1]}; a camada de rede é ultrapassada quando o adversário ${M.PASS[2]}. A camada ${M.LAYERS[M.STOP]} (${M.STOPPED_BY}) o detém, e as camadas de aplicação e de dados nunca foram tocadas.</p>
      <p>A divisão em camadas é necessária por dois motivos. Cada ameaça diferente precisa do controle mais adequado para mitigá-la: um segurança não adianta nada contra um phishing, e um filtro de spam nada contra um tailgater. E quando um controle é contornado, outro ainda pode impedir o acesso ou limitar o dano: a estratégia é <b>resiliente</b>.</p>`,
    cam: { target: [ST.rings, 0, 0.6], az: -4, el: 46, dist: 36 }, lit: 'rings', look: {}, scene: 'rings',
    fig: "Seis camadas em volta dos dados",
  },
  {
    kicker: '2.2', title: "Piggybacking e tailgating", sub: "por uma porta que outra pessoa abriu",
    body: `
      <p class="lede">Os adversários costumam usar engenharia social em um ataque físico. Dois ataques os fazem passar por uma porta que uma pessoa autorizada abriu.</p>
      <p>O <b>tailgating</b> é obter acesso não autorizado a uma área restrita seguindo de perto uma pessoa autorizada <b>sem que ela perceba ou saiba</b>. Na primeira metade da figura, o funcionário passa o crachá e nunca olha para trás.</p>
      <p>O <b>piggybacking</b> usa engenharia social para manipular uma pessoa autorizada a <b>conceder</b> o acesso. Na segunda metade, o adversário carrega uma caixa grande, e o funcionário segura a porta para ele.</p>
      <p>Táticas comuns de piggybacking: carregar algo grande para que uma pessoa autorizada segure a porta aberta, fingir ser uma pessoa autorizada que esqueceu o token de acesso ou fingir ser um profissional de manutenção que precisa entrar em uma área para uma inspeção ou um reparo.</p>
      <p>A diferença está no conhecimento da pessoa autorizada: sem perceber é tailgating; convencida é piggybacking.</p>`,
    cam: { target: [ST.door - 1.8, 0.6, 0], az: -8, el: 34, dist: 30 }, lit: 'pawns', look: {}, scene: 'door',
    fig: "Tailgating, depois piggybacking",
  },
  {
    kicker: '2.2', title: "Shoulder surfing, dumpster diving, clonagem de cartão", sub: "roubar o que fica à vista",
    body: `
      <p class="lede">Mais três ataques físicos coletam o que um alvo deixa exposto.</p>
      <p><b>Shoulder surfing</b>: o adversário observa um usuário acessar informações sensíveis para poder usá-las depois. Às vezes usa uma câmera para gravar o alvo e analisar depois. Na figura, o adversário lê o PIN digitado em uma mesa.</p>
      <p><b>Dumpster diving</b>: o adversário vasculha o lixo físico de um alvo atrás de informações que possam ajudá-lo a atingir seu objetivo: uma senha em um post-it, um organograma, a nota fiscal de um fornecedor para criar um pretexto.</p>
      <p><b>Clonagem de cartão</b>: o adversário faz uma cópia do cartão de acesso de um usuário autorizado, para chegar a todos os recursos que esse usuário pode acessar. A cópia traz o mesmo número de cartão, ${M.BADGE_ID}, então a porta não distingue a cópia do original.</p>`,
    cam: { target: [ST.snoop, 0.6, 0.6], az: -4, el: 26, dist: 38 }, lit: 'surf', look: {}, scene: 'snoop',
    fig: "Três jeitos de roubar o que está à vista",
  },
  {
    kicker: '2.2', title: "Vulnerabilidades físicas", sub: "perda, dano, interrupção, destruição",
    body: `
      <p class="lede">As <b>ameaças</b> incluem adversários humanos que buscam causar dano ou interrupção e desastres naturais. As <b>vulnerabilidades</b> são fraquezas ou falhas que poderiam permitir o comprometimento de um ativo.</p>
      <p>Comprometimentos comuns: acesso não autorizado a dados sensíveis ou a espaços físicos restritos; interrupção de serviços; roubo ou destruição de recursos digitais ou físicos; e modificação não autorizada de dados.</p>
      <p><b>Portas.</b> Com acesso físico a um dispositivo e às suas portas, o adversário pode conectar um keylogger ou uma unidade externa com malware, que pode coletar dados de um usuário ou até lhe dar o controle do dispositivo. Também pode destruir fisicamente o dispositivo, tornando-o, e aos seus dados e serviços, indisponíveis.</p>
      <p><b>Energia.</b> Quando os adversários interrompem a energia de um dispositivo, o dispositivo e seus serviços ficam indisponíveis. Eles podem danificar fusíveis ou disjuntores em uma caixa elétrica, desligar ou cortar fios, ou danificar subestações e transformadores.</p>
      <p><b>Desastres.</b> Os desastres naturais podem danificar ou destruir computadores e dados e interromper os serviços digitais que os computadores prestam.</p>
      <p>E um adversário que chega a uma área com informações sensíveis pode simplesmente roubá-las ou copiá-las.</p>`,
    cam: { target: [ST.ports - 0.9, 0.8, 0.4], az: -6, el: 26, dist: 36 }, lit: 'workstation', look: {}, scene: 'ports',
    fig: "Uma porta, um disjuntor, uma inundação",
  },
  {
    kicker: '2.2', title: "Avaliando o risco físico", sub: "alto, moderado e baixo",
    body: `
      <p class="lede">O acesso físico aos dispositivos pode permitir que os adversários contornem muitos controles técnicos e camadas de segurança. Por isso as vulnerabilidades físicas são avaliadas e documentadas como qualquer outro risco.</p>
      <p>Os riscos <b>altos</b> surgem quando informações ou sistemas sensíveis ficam expostos em espaços físicos sem acesso suficientemente restrito e controlado. No escritório: ${rHigh[2]}.</p>
      <p>Os riscos <b>moderados</b> surgem quando uma parte não crítica ou não sensível de uma organização fica desprotegida de um modo que poderia dar ao adversário uma base para o acesso inicial a outros recursos. No escritório: ${rMod[2]}.</p>
      <p>Os riscos <b>baixos</b> surgem quando um ativo vulnerável tem baixo valor e a vulnerabilidade dificilmente será explorada. No escritório: ${rLow[2]}.</p>
      <p>O computador da recepcionista não guarda nada importante, mas é uma porta de entrada: o que o torna moderado é aquilo a que ele se conecta.</p>`,
    cam: { target: [ST.plan, 0, 0.4], az: -4, el: 64, dist: 54 }, lit: 'riskzones', look: { risk: 1 }, scene: 'planrisk',
    fig: "Riscos físicos no escritório",
  },
  {
    kicker: '2.3', title: "Controles gerenciais", sub: "treinamento e uma política de estações de trabalho",
    body: `
      <p class="lede">Muitas proteções físicas são gerenciais: regras que as pessoas seguem. Duas importam mais.</p>
      <p>O <b>treinamento de conscientização em segurança</b> ensina os funcionários como contribuem para a segurança: detectar tentativas de engenharia social, como o phishing, não liberar a entrada de outras pessoas com o próprio crachá em áreas restritas e evitar o roubo de dispositivos.</p>
      <p>Uma <b>política de segurança de estações de trabalho</b> define as medidas que protegem um local de trabalho físico. Ela pode ter níveis, conforme o tipo de dados tratados em uma estação. Na figura, a mesa quebra todas as regras, e depois a política é aplicada uma regra por vez:</p>
      <ul>${M.POLICY.map(([r]) => `<li>${cap(r)}${r.startsWith('clear') ? " (às vezes chamada de política de mesa limpa)" : r.startsWith('a privacy') ? ", ou outra barreira física, para que outros não vejam a tela" : r.startsWith('lock') ? " sem supervisão, para evitar acesso não autorizado" : ''}.</li>`).join('')}</ul>`,
    cam: { target: [ST.desk + 0.2, 1.2, 0.4], az: -8, el: 22, dist: 22 }, lit: 'policy', look: {}, scene: 'desk',
    fig: "Uma estação de trabalho, antes e depois da política",
  },
  {
    kicker: '2.3', title: "Controles físicos", sub: "dissuadir, impedir e admitir um de cada vez",
    body: `
      <p class="lede">Para escolher um controle, o defensor considera como um adversário poderia usar uma vulnerabilidade para atacar e como prevenir, detectar ou corrigir o ataque.</p>
      <p><b>Cercas, portões e bolardos</b> em volta de um prédio dissuadem os adversários de tentar acessá-lo fisicamente. As <b>trancas</b> em portas, armários de servidores e computadores impedem que os dispositivos sejam acessados ou roubados. Os <b>leitores de cartão</b> registram quais crachás são usados em quais entradas e quando, e negam crachás não autorizados.</p>
      <p>Um <b>vestíbulo de controle de acesso</b> (duas portas, só uma aberta por vez) e as <b>catracas</b> impedem que uma pessoa autorizada admita, de propósito ou sem querer, uma não autorizada. Na figura, duas pessoas entram com um crachá; a porta interna não abre com duas dentro, e o adversário tem de sair.</p>
      <p>As organizações podem <b>desativar as portas USB</b> para que unidades externas não carreguem malware. Uma <b>fonte de alimentação ininterrupta</b> (UPS, ou no-break) dá energia reserva a um dispositivo durante uma queda; os <b>geradores</b> alimentam um prédio ou um conjunto de dispositivos críticos.</p>
      <p>As mitigações são priorizadas pela <b>gravidade</b> dos riscos e pelo <b>custo</b> das mitigações (valores hipotéticos):</p>
      ${tbl(['risk', 'severity', 'mitigation', 'cost'], M.MITIGATIONS.map(m => [m.risk, M.SEV_WORD[m.sev], m.fix, m.cost ? usd(m.cost) : 'none']))}`,
    cam: { target: [ST.site - 1.6, 0.4, 0.4], az: -6, el: 46, dist: 36 }, lit: 'vestibule', look: {}, scene: 'site',
    fig: "Um vestíbulo admite uma pessoa por vez",
  },
  {
    kicker: '2.4', title: "Detectando um ataque físico", sub: "câmeras, sensores, seguranças e pessoas",
    body: `
      <p class="lede">Os controles de detecção só funcionam onde são bem posicionados.</p>
      <p>As <b>câmeras</b> capturam um registro visual da atividade do adversário; a transmissão deve ser gravada e monitorada, e as gravações ajudam nas investigações posteriores ao incidente. Posicione-as pela cobertura e pelo ângulo, fora do alcance do adversário, onde captem algo útil. Os pontos de entrada e de saída costumam ser vigiados: aqui, a entrada, a saída dos fundos e a sala de servidores.</p>
      <p>Os <b>sensores de movimento</b> alertam a segurança sobre movimento. Posicione-os onde o trânsito é inesperado, como uma sala de servidores, ou onde se guardam materiais sensíveis e poucas pessoas têm acesso. Em uma área movimentada, geram tantos alarmes falsos que um alarme verdadeiro tem menos chance de ser levado a sério. Funcionam melhor <b>combinados com câmeras</b>: quando o sensor da sala de servidores dispara, a câmera da sala confirma a violação.</p>
      <p>Os <b>seguranças</b> monitoram uma área e respondem. Os seguranças <b>fixos</b> dão proteção constante a uma área, entrada ou item de alto valor e são mais eficazes onde o trânsito se afunila (portões de entrada, entradas principais e saguões, entradas de áreas mais seguras). Os seguranças <b>em ronda</b> são mais difíceis de prever, criam pressão de tempo e servem para perímetros e áreas externas.</p>
      <p>Os <b>funcionários</b> que trabalham em um espaço costumam ser os primeiros a notar alguém que não pertence ao lugar e podem alertar a segurança.</p>`,
    cam: { target: [ST.plan + 0.8, 0, 0.4], az: -4, el: 60, dist: 60 }, lit: 'motion', look: { detect: 1 }, scene: 'plandetect',
    fig: "Câmeras, um sensor de movimento, dois seguranças",
  },
  {
    kicker: '2.4', title: "Detecção nos logs", sub: "uma porta aberta por tempo demais",
    body: `
      <p class="lede">Quando os funcionários precisam passar o crachá para destrancar uma porta restrita, um sensor pode registrar por quanto tempo a porta fica aberta. Uma porta aberta por mais tempo que o normal é sinal de piggybacking ou de tailgating.</p>
      <p>O log da porta da sala de servidores em um dia (hipotético):</p>
      ${pre(logLines)}
      <p>Uma abertura típica dura cerca de ${M.NORMAL_OPEN.toFixed(1)} s (a mediana). ${flagged.length === 2 ? "Dois" : flagged.length} aberturas, às ${flagged.map(r => r[0]).join(' and ')}, duraram ${flagged.map(r => `${r[2].toFixed(1)} s`).join(' and ')}, mais que o limite de ${M.OPEN_LIMIT} s definido para revisão, e as duas usaram o crachá ${flagged[0][1]}: um crachá, mas tempo para mais de uma pessoa.</p>
      <p>Então os defensores recorrem às câmeras. As imagens ao vivo e gravadas acompanham o caminho e as ações do adversário depois que uma violação é detectada, e as câmeras combinadas com software de reconhecimento facial podem emitir um alerta quando uma pessoa não autorizada entra em uma área controlada.</p>`,
    cam: { target: [ST.doorlog + 0.4, 2.2, 0], az: -2, el: 6, dist: 32 }, lit: 'logbars', look: {}, scene: 'doorlog',
    fig: "Tempos de porta aberta no log de crachás",
  },
];

const at = (s, k) => M.T(s, k);
const where = t => M.inServerRoom(M.kf(M.ADV, t)) ? "sala de servidores" : "no caminho";
export const PLATES = {
  office: { text: "Um escritório (hipotético): um saguão, um escritório aberto atrás de uma porta com crachá, um corredor, uma sala de registros e uma sala de servidores.", facts: () => [['rooms', M.ROOMS.length], ['desks', M.DESKS.length]] },
  serverroom: { text: "O ativo: servidores com dados de clientes. A porta dele não tem tranca, e o corredor do lado de fora não é vigiado.", facts: () => [['racks', M.RACKS.length], ["fechadura da porta", 'none']] },
  badgedoor: { text: "Uma porta com crachá: um crachá a abre, mas ela não vê quantas pessoas passam.", facts: s => [['door', M.kf(M.D1_OPEN, at(s, 'plan'))[0] > 0.05 ? 'open' : 'shut']] },
  people: { text: "Um funcionário (azul) e um adversário (vermelho) que o segue de perto, sem ser notado.", facts: s => [['now', M.planPhase(at(s, 'plan'))]] },
  riskzones: { text: "Os três níveis de risco físico do CED, colocados neste escritório.", facts: () => M.PRISK.map(([lvl, room]) => [room, lvl]) },
  cameras: { text: "Câmeras nos pontos de entrada e de saída e na sala de servidores, cada uma com seu campo de visão no piso.", facts: s => { const t = at(s, 'plandetect'), p = M.kf(M.ADV, t); return M.CAMS.map(c => [c[0], M.inCam(c, p) ? "vê o adversário" : '—']); } },
  motion: { text: "Um sensor de movimento onde ninguém deveria se mover: a sala de servidores. Ele é combinado com a câmera da sala para verificar um alarme.", facts: s => { const t = at(s, 'plandetect'); return [['sensor', t >= M.T_MOTION && t < M.PLAN_FADE[1] ? "movimento detectado" : 'quiet'], ['camera', t >= M.T_VERIFY && t < M.PLAN_FADE[1] ? "violação confirmada" : '—']]; } },
  guards: { text: "Um segurança fixo onde o trânsito se afunila e um segurança em ronda no perímetro.", facts: () => [['stationary', 'lobby'], ['patrolling', "do lado de fora, uma volta por ciclo"]] },
  message: { text: "Uma mensagem (hipotética) montada com táticas de engenharia social.", facts: () => [['tactics', M.CUES.length]] },
  cue: { text: "A tática da linha acesa.", facts: s => { const p = M.pressureAt(at(s, 'pressure')), c = M.PRESSURE[p.line]; return [['tactic', c[0]], ['how', c[2]]]; } },
  org: { text: "A organização: tudo dentro do muro só é alcançado com credenciais.", facts: () => [['inside', "o insider"]] },
  foes: { text: "Cinco tipos de adversário, cada um com um motivo típico.", facts: s => { const f = M.FOES[M.foesAt(at(s, 'foes')).k]; return [['type', f[0]], ['motive', f[1]], ['note', f[2]]]; } },
  netp: { text: "Uma rede pequena (hipotética): duas estações de trabalho, um servidor de administração, um servidor de dados e um servidor de logs atrás de um roteador.", facts: () => [['devices', Object.keys(M.NETP.at).length - 1]] },
  intrusion: { text: "O avanço do adversário, uma fase por vez.", facts: s => { const p = M.phasesAt(at(s, 'phases')); return [['phase', `${p.k + 1} de ${M.PHASES.length}: ${M.PHASES[p.k][0]}`], ['doing', M.PHASES[p.k][1]]]; } },
  logs: { text: "O registro do servidor de logs sobre o que aconteceu, até o adversário editá-lo.", facts: () => [['entries', M.LOGS.length]] },
  asset: { text: "O ativo: um servidor com dados de clientes.", facts: () => [['asset', 'data']] },
  vuln: { text: "A vulnerabilidade: uma porta sem tranca. Com a tranca, esse caminho está fechado.", facts: s => [['door', M.tripleAt(at(s, 'triple')).open ? "sem tranca" : 'locked']] },
  threat: { text: "A ameaça: um adversário que quer os dados.", facts: s => [["alcança o ativo", M.tripleAt(at(s, 'triple')).hit ? "sim: um risco concretizado" : 'no']] },
  lock: { text: "Uma tranca: um controle físico preventivo que elimina a vulnerabilidade.", facts: () => [['type', 'physical'], ['function', 'preventative']] },
  matrix: { text: "Probabilidade na horizontal, gravidade na vertical. A classificação qualitativa de cada célula combina as duas.", facts: () => [['scale', M.RATINGS.join(', ')]] },
  risks: { text: "Riscos para uma clínica veterinária (hipotética), cada um posicionado por sua probabilidade e gravidade.", facts: s => { const r = M.RISKS[M.matrixAt(at(s, 'matrix')).lit]; return [['risk', `${r.n}. ${r.name}`], ['likelihood', M.LIKE[r.l]], ['severity', M.SEV[r.s]], ['rating', r.rate]]; } },
  losses: { text: "Uma classificação quantitativa: a perda anual estimada de cada risco (hipotética), como a altura de sua coluna.", facts: () => M.RISKS_BY_LOSS.map(r => [`${r.n}. ${r.name}`, `${usd(r.loss)}`]) },
  stations: { text: "As quatro maneiras de gerenciar um risco, na ordem em que se chega ao residual.", facts: () => [['options', M.RESPONSES.join(', ')]] },
  riskcol: { text: `O risco: uma perda estimada de ${usd(R.start)} por ano (hipotética). A altura é o que sobra dele.`, facts: s => { const r = M.respondAt(at(s, 'respond')); return [['at', M.RESPONSES[r.station]], ["risco restante", `${usd(Math.round(r.left / 1000) * 1000)} por ano`]]; } },
  insurer: { text: "Transferência: uma seguradora assume parte do fardo.", facts: () => [['transferred', usd(R.transfer)]] },
  control: { text: "Mitigação: criptografia e cabos de segurança.", facts: () => [['removes', usd(R.mitigate)], ['costs', `${usd(R.control)} por ano`], ["bom custo-benefício", M.COST_EFFECTIVE ? 'yes' : 'no']] },
  record: { text: "Um registro de cliente (hipotético).", facts: () => [['balance', M.CIA_VAL[0]]] },
  cia: { text: "Confidencialidade, integridade e disponibilidade, quebradas uma de cada vez.", facts: s => { const c = M.CIA[M.ciaAt(at(s, 'cia')).k]; return [['principle', c[0]], ['ensures', c[1]], ["sem ele", c[2]]]; } },
  ctlgrid: { text: "Três tipos de controle na lateral, três funções no alto.", facts: () => [['types', M.TYPES.join(', ')], ['functions', M.FUNCS.join(', ')]] },
  ctl: { text: "Um exemplo de cada tipo e função.", facts: s => { const c = M.CONTROLS[M.gridAt(at(s, 'grid')).k]; return [['control', c[2]], ['type', M.TYPES[c[0]]], ['function', M.FUNCS[c[1]]]]; } },
  rings: { text: "Seis camadas de defesa em volta dos dados.", facts: () => M.LAYERS.map((l, i) => [`${i + 1}`, l]) },
  intruder: { text: "O adversário, avançando para dentro.", facts: s => { const r = M.ringsAt(at(s, 'rings')); return [["camadas ultrapassadas", `${Math.min(r.crossed, M.STOP)} of ${M.LAYERS.length}`], ["barrado por", r.halted ? `a camada ${M.LAYERS[M.STOP]}` : '—']]; } },
  door1: { text: "Uma porta com crachá para uma área restrita, com seu leitor de cartão.", facts: s => [['door', M.doorAt(at(s, 'door')).door > 0.05 ? 'open' : 'shut']] },
  pawns: { text: "O funcionário (azul) e o adversário (vermelho).", facts: s => { const d = M.doorAt(at(s, 'door')); return [['attack', d.piggy ? 'piggybacking' : 'tailgating'], ['employee', d.piggy ? "segura a porta: convencido" : 'unaware']]; } },
  surf: { text: "Shoulder surfing: ler o que o usuário digita ou vê.", facts: () => [["o que é visto", `PIN ${M.PIN}`]] },
  dumpster: { text: "Dumpster diving: o lixo ainda guarda informações.", facts: () => [['found', "uma senha em um post-it"]] },
  clone: { text: "Clonagem de cartão: o número do cartão é lido e gravado em um cartão em branco.", facts: () => [["número do cartão", M.BADGE_ID], ["a cópia abre", "tudo o que o original abre"]] },
  workstation: { text: "Uma estação de trabalho com portas USB expostas.", facts: s => [["conectado", M.portsAt(at(s, 'ports')).k === 0 ? "um pen drive USB com malware" : '—']] },
  power: { text: "A caixa elétrica que alimenta um servidor.", facts: s => { const p = M.portsAt(at(s, 'ports')); return [['server', p.k === 1 && p.on > 0.5 ? "indisponível: sem energia" : 'running']]; } },
  flood: { text: "Um desastre natural: a água chega ao equipamento.", facts: () => [['threat', "desastre natural"]] },
  desk: { text: "Uma mesa em um escritório aberto.", facts: () => [['rules', M.POLICY.length]] },
  policy: { text: "Uma política de segurança de estações de trabalho, aplicada regra por regra.", facts: s => { const d = M.deskAt(at(s, 'desk')); return M.POLICY.map(([r], i) => [r, d.fix[i] > 0.5 ? 'done' : "ainda não"]); } },
  perimeter: { text: "Uma cerca, um portão e bolardos: controles físicos que dissuadem.", facts: () => [['function', "dissuadir, impedir"]] },
  vestibule: { text: "Um vestíbulo de controle de acesso: a porta interna só abre quando a externa está fechada e há uma pessoa dentro.", facts: s => { const v = M.vestAt(at(s, 'site')); return [['inside', v.two ? "duas pessoas: a porta interna continua trancada" : "uma ou nenhuma"]]; } },
  vestpeople: { text: "Um funcionário (azul) e um adversário (vermelho) tentando entrar com o mesmo crachá.", facts: () => [['badges', 1]] },
  logbars: { text: "Por quanto tempo a porta da sala de servidores ficou aberta a cada uso do crachá (hipotético). Vermelho: mais que o limite de revisão.", facts: () => [['openings', M.DOORLOG.length], ['flagged', M.FLAGGED.length], ['median', `${M.NORMAL_OPEN.toFixed(1)} s`]] },
  limit: { text: `O limite de revisão: ${M.OPEN_LIMIT} s.`, facts: () => [['limit', `${M.OPEN_LIMIT} s`]] },
};
