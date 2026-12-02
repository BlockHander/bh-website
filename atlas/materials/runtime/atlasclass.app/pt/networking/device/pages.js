// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const r0 = Math.round;
const H = `${M.HIGH[0]}–${M.HIGH[1]}%`;
const S = M.STORE, L = M.LOCK;
const sup = n => [...String(n)].map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d]).join('');
const sci = x => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(1)} × 10${sup(e)}`; };
const span = M.span;
const pwRows = M.PWS.map(p => [`<code>${p}</code>`, p.length, `${M.poolOf(p)}${sup(p.length)} ≈ ${sci(M.combos(p))}`, span(M.worst(p))]);
const procRows = M.PROCS.map(([n, c, r]) => [n, `${c}%`, `${r.toFixed(1)} GB`]);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Gerenciando minhas conexões", sub: "um dispositivo: consertar, conectar e proteger",
    body: `
      <p class="lede">Você abre o notebook para terminar um trabalho e assistir a uma série. Os aplicativos estão lentos e o vídeo não para de travar. Por onde começar?</p>
      <p>Não é adivinhando. A figura verifica as leituras do notebook uma de cada vez: CPU ${M.G0.cpu}%, RAM ${M.G0.ram}%, armazenamento livre ${M.G0.free}%, Wi-Fi ${M.G0.bars} de 4 barras (hipotético). Só a RAM está fora do normal. Fechar os aplicativos desnecessários a leva a ${M.G0.ramFixed}%, e o vídeo roda.</p>
      <p>Esse é o formato deste capítulo: achar a causa raiz com ferramentas de diagnóstico, corrigi-la com a solução mais simples que funcione e confirmar a correção.</p>
      <p>Esta é a Unidade 1 de AP Networking, <b>Gerenciando minhas conexões</b>, a primeira de quatro. Cada unidade amplia a escala: aqui, um dispositivo; depois, uma rede doméstica ou de pequeno escritório que várias pessoas compartilham (Unidade 2), uma rede com muitas conexões (Unidade 3) e as conexões globais entre redes (Unidade 4). Em cada unidade, você diagnostica, configura e protege na sua própria escala.</p>
      <p>A Unidade 1 tem quatro tópicos: diagnosticar um dispositivo (1.1), conectá-lo a uma rede sem fio e tirar o melhor proveito dele (1.2), o que pode dar errado com a sua segurança (1.3) e como protegê-lo (1.4).</p>`,
    cam: { target: [ST.device - 0.9, 3.4, 0], az: -4, el: 22, dist: 50 }, lit: 'gauges0', look: {}, scene: 'device',
    fig: "Um notebook lento, verificado",
  },
  {
    kicker: '1.1', title: "O processo de solução de problemas", sub: "coletar, teorizar, classificar, implementar, verificar",
    body: `
      <p class="lede">Os usuários costumam esbarrar em dispositivos e redes lentos ou que não se conectam. A causa raramente é óbvia, porque um computador e a sua rede são muitas camadas de hardware e software que dependem umas das outras.</p>
      <p><b>Correções rápidas primeiro.</b> Muitos problemas desaparecem com correções simples e conhecidas, como reiniciar ou conferir as conexões físicas. Tente-as antes de iniciar o processo completo: isso poupa tempo, esforço e recursos.</p>
      <p><b>1. Colete informações</b> para identificar o problema: o que os usuários relatam, o que parou de funcionar e em que circunstâncias isso acontece.</p>
      <p><b>2. Estabeleça uma teoria da causa provável</b> com ferramentas e técnicas de diagnóstico. Restringir a causa restringe as soluções. Muitos dispositivos têm ferramentas de solução de problemas embutidas que verificam as configurações.</p>
      <p><b>3. Classifique as soluções possíveis</b> por tempo, dificuldade e custo, e teste primeiro as simples e que não causem interrupções:</p>
      ${tbl(['solution', 'time', 'difficulty', 'expense'], M.RANKED)}
      <p><b>4. Implemente</b> a solução escolhida e depois <b>5. verifique</b> se o dispositivo ou sistema está funcionando normalmente.</p>
      <p>Se não estiver, pode haver <b>mais de um problema</b>, ou a causa raiz foi identificada errado. Continue: implemente a próxima solução, <b>documente</b> cada etapa e verifique de novo. Na figura, chegar mais perto do ponto de acesso não basta; a grande atualização de um console também estava consumindo a largura de banda.</p>`,
    cam: { target: [ST.process, 4.0, 0], az: -4, el: 24, dist: 42 }, lit: 'case', look: {}, scene: 'process',
    fig: "Resolvendo um caso",
  },
  {
    kicker: '1.1', title: "A IA como ferramenta de solução de problemas", sub: "útil, e sempre conferida",
    body: `
      <p class="lede">As ferramentas de IA podem agilizar a solução de problemas, mas atuam <b>junto com</b> os métodos tradicionais de diagnóstico e o julgamento humano, não no lugar deles.</p>
      <p>Uma ferramenta de IA pode ser usada para:</p>
      <ul>
        <li><b>sugerir causas possíveis</b> a partir de mensagens de erro e de padrões no que os usuários relatam;</li>
        <li><b>identificar soluções adequadas</b> analisando dados de diagnóstico, mensagens de erro e o comportamento do sistema;</li>
        <li><b>ajudar a implementar soluções</b> para problemas comuns, com sugestões e formas de verificá-las com base nos dados de diagnóstico.</li>
      </ul>
      <p>Na figura (hipotética), um editor de fotos trava, e as leituras mostram que o disco tem ${r0(M.FREE_PCT)}% livre (${S.free} GB de ${S.size} GB). A ferramenta de IA lê as mensagens de erro e as leituras e sugere a falta de armazenamento como causa, com uma correção: apagar arquivos temporários e mover as fotos para a nuvem.</p>
      <p>Uma sugestão só vira correção quando é <b>verificada manualmente</b>. Depois de liberar ${S.temp} GB de arquivos temporários e mover ${S.moved} GB de fotos, o disco fica com ${S.after} GB livres, ${r0(M.AFTER_PCT)}%, e a pessoa confirma que o editor abre os arquivos normalmente.</p>`,
    cam: { target: [ST.ai, 3.4, 0.6], az: -4, el: 14, dist: 46 }, lit: 'aitool', look: {}, scene: 'ai',
    fig: "Uma sugestão da IA, verificada",
  },
  {
    kicker: '1.1', title: "CPU e RAM", sub: "lendo um gerenciador de tarefas",
    body: `
      <p class="lede">Problemas comuns em dispositivos finais: conectividade de rede lenta ou inexistente, arquivos que demoram a abrir e aplicativos que respondem devagar, travam ou fecham sozinhos.</p>
      <p>Soluções comuns costumam resolvê-los: <b>reiniciar o dispositivo</b>, <b>fechar aplicativos desnecessários</b> ou <b>desconectar e reconectar à rede</b>. Se não funcionar, colete informações de diagnóstico.</p>
      <p>O uso alto de <b>CPU</b> (unidade central de processamento, o processador) ou de <b>RAM</b> (memória de acesso aleatório, a memória de curto prazo) pode deixar os aplicativos lentos ou sem resposta. Um <b>gerenciador de tarefas</b> mostra quanto cada processo usa:</p>
      <ul>
        <li>Uso de CPU sustentado acima de ${H}: o processador está sobrecarregado.</li>
        <li>Uso de RAM sustentado acima de ${H}: sobra pouca da memória de curto prazo que mantém os aplicativos rodando bem.</li>
      </ul>
      <p>Na figura (um notebook hipotético com ${M.RAM_GB} GB de RAM), um editor de vídeo parou de responder:</p>
      ${tbl(['process', 'CPU', 'RAM'], procRows)}
      <p>Juntos: CPU ${M.CPU_ALL}%, RAM ${M.RAM_ALL} GB de ${M.RAM_GB} GB, ${M.RAM_ALL_PCT}%. A correção para CPU alta é <b>encerrar tarefas que usam muito ou que não respondem</b>. Encerrar o editor deixa a CPU em ${M.CPU_END}% e a RAM em ${M.RAM_END} GB, ${r0(M.RAM_END_PCT)}%.</p>
      <p>As soluções para uso alto de RAM incluem apagar arquivos temporários e <b>instalar mais RAM</b> se o problema persistir.</p>`,
    cam: { target: [ST.taskmgr - 0.6, 3.8, 0], az: -4, el: 14, dist: 34 }, lit: 'cpu', look: {}, scene: 'taskmgr',
    fig: "Um gerenciador de tarefas",
  },
  {
    kicker: '1.1', title: "Armazenamento, sinal e calor", sub: "mais três causas e suas correções",
    body: `
      <p class="lede">Nem toda lentidão vem do processador. Veja mais três leituras para conferir, cada uma com as suas correções.</p>
      <p><b>Armazenamento.</b> Pouco armazenamento livre deixa o acesso a arquivos lento e prejudica os aplicativos. Um armazenamento do sistema com menos de <b>${M.LOW_STORE}%</b> livre significa que o dispositivo pode não ter espaço para funcionar com confiabilidade. Correções: apagar arquivos e aplicativos temporários e sem uso; mover arquivos para um armazenamento externo ou na nuvem; instalar mais armazenamento se o problema persistir.</p>
      <p><b>Sinal sem fio.</b> Um sinal fraco, ou uma conexão perdida com o ponto de acesso, faz os aplicativos não carregarem conteúdo nem sincronizarem dados. O <b>ícone de rede</b> na barra de notificações mostra a intensidade do sinal e o estado da conexão. Correções: conferir o nome e a senha da rede; chegar mais perto do ponto de acesso sem fio. Na figura, as barras caem conforme o notebook se afasta (distâncias hipotéticas).</p>
      <p><b>Calor.</b> Um dispositivo superaquecido pode ficar lento, desligar de repente ou perder a conectividade para se proteger. Causas: ventilação ruim, processador sobrecarregado por muito tempo, local quente ou ensolarado. Muitos dispositivos avisam sobre a temperatura ou reduzem o desempenho para esfriar. Correções: conferir a ventilação, encerrar tarefas que usam muito, levar o dispositivo para um lugar mais fresco ou fora da luz direta do sol.</p>
      <p>Depois de qualquer correção, <b>verifique</b>: os aplicativos respondem normalmente e a internet e os recursos da rede estão acessíveis.</p>`,
    cam: { target: [ST.meters + 0.2, 3.8, 0.6], az: -4, el: 22, dist: 46 }, lit: 'signal', look: {}, scene: 'meters',
    fig: "Armazenamento, sinal, calor",
  },
  {
    kicker: '1.2', title: "Conectando-se a uma rede sem fio", sub: "adaptador, SSID, senha, verificação",
    body: `
      <p class="lede">Quatro passos levam um dispositivo a uma rede sem fio, e o último é uma verificação.</p>
      <p><b>1. Ative a rede sem fio.</b> Ligue o Wi-Fi ou confirme que o adaptador sem fio está ativo.</p>
      <p><b>2. Encontre a rede.</b> Você precisa do nome dela, o <b>identificador do conjunto de serviços (SSID)</b>, e da senha, se houver. As redes disponíveis aparecem nas configurações de rede do dispositivo, geralmente abertas pela área de notificação ou pelo menu de configurações. Conecte-se só a redes <b>confiáveis</b>: redes desconhecidas ou desprotegidas podem permitir que outras pessoas acessem seus dados ou seu dispositivo.</p>
      <p><b>3. Conecte-se.</b> Selecione o SSID na lista. Se a rede for protegida, o dispositivo pede a senha. As senhas <b>diferenciam maiúsculas de minúsculas</b>: na figura, “${M.WRONG}” é recusada e “${M.PASS}” é aceita.</p>
      <p><b>4. Verifique.</b> Confira se o ícone de rede mostra algum erro e confirme que você consegue acessar a internet e os recursos da rede.</p>`,
    cam: { target: [ST.join + 0.2, 3.8, 0], az: -4, el: 20, dist: 36 }, lit: 'ssids', look: {}, scene: 'join',
    fig: "Entrando na HomeNet",
  },
  {
    kicker: '1.2', title: "Velocidade para a tarefa", sub: "largura de banda, intensidade do sinal, desempenho do dispositivo",
    body: `
      <p class="lede">Trabalhar, assistir a vídeos e jogar exigem coisas diferentes de um dispositivo e de uma rede. Os usuários podem tomar medidas para melhorar as três coisas que os limitam.</p>
      <p>A <b>largura de banda</b> é a quantidade de dados que pode passar por uma rede em determinado tempo; ela define a velocidade de uma conexão. Os usuários podem liberar largura de banda <b>desconectando outros dispositivos</b> e <b>pausando grandes atualizações ou downloads</b>. Na figura (hipotética e simplificada para uma divisão igual), uma conexão de ${M.LINK} Mbps dividida entre ${M.SHARE_DEV.length} dispositivos dá ${M.SHARE_ALL} Mbps a cada um; com a atualização pausada e o celular desligado, o notebook recebe ${M.SHARE_FEW} Mbps.</p>
      <p>A <b>intensidade da conexão</b> importa para a confiabilidade: um sinal fraco causa lag. Melhore-a chegando mais perto do roteador ou do ponto de acesso sem fio, reduzindo a interferência de objetos sólidos, como paredes, ou passando para uma conexão <b>Ethernet com cabo</b> quando houver uma disponível.</p>
      <p>O <b>processamento e o armazenamento do dispositivo</b> importam nas tarefas de uso intenso. Melhore-os fechando aplicativos e abas do navegador que não estão em uso e apagando arquivos e aplicativos sem uso ou temporários.</p>`,
    cam: { target: [ST.share + 1.6, 3.0, 0], az: -4, el: 34, dist: 42 }, lit: 'lanes', look: {}, scene: 'share',
    fig: "Uma conexão, compartilhada",
  },
  {
    kicker: '1.3', title: "O que um ataque custa", sub: "dados, dinheiro, reputação, o próprio dispositivo",
    body: `
      <p class="lede">Os ataques digitais e físicos visam a uma única coisa: o <b>acesso não autorizado</b> a contas, dados ou dispositivos.</p>
      <p>O acesso não autorizado pode expor informações sensíveis ou pessoais: registros financeiros, dados de saúde e <b>informações de identificação pessoal (PII)</b>. Os dados expostos podem ser vazados ou vendidos.</p>
      <p>Informações de contas comprometidas ou de credenciais expostas podem ser usadas para cometer <b>fraudes</b>, fazer compras ou pedir empréstimos. As vítimas podem sofrer queda na pontuação de crédito, dívidas que não contraíram ou o uso indevido da sua identidade por muito tempo.</p>
      <p>Para uma <b>pequena empresa ou organização</b>, o acesso não autorizado pode prejudicar a reputação e atrapalhar as operações. Informações de clientes vazadas, mensagens pouco profissionais enviadas das suas contas ou interrupções no serviço levam à perda de confiança, a publicidade negativa e à perda de clientes.</p>
      <p>O <b>malware</b> pode fazer um dispositivo se comportar de forma anormal, ficar lento, travar ou se tornar inutilizável. Pode permitir que invasores acessem arquivos, monitorem a atividade ou assumam o controle remoto do dispositivo. Um dispositivo infectado também pode espalhar malware para outros sistemas, como na figura.</p>`,
    cam: { target: [ST.attack, 3.2, 0.8], az: -4, el: 30, dist: 44 }, lit: 'stolen', look: {}, scene: 'attack',
    fig: "Dados saindo, malware entrando",
  },
  {
    kicker: '1.3', title: "Controles de segurança", sub: "um controle para cada vulnerabilidade",
    body: `
      <p class="lede">Os <b>controles de segurança</b> são adotados para reduzir vulnerabilidades. Escolher um exige conhecer a vulnerabilidade específica do dispositivo e aonde ela pode levar.</p>
      ${tbl(['vulnerability', 'controls'], [
        ["autenticação fraca", "senhas fortes, mais difíceis de adivinhar; <b>autenticação multifator (MFA)</b>, que acrescenta camadas além da senha; <b>biometria</b>, como a leitura de impressão digital e o reconhecimento facial, que usa características físicas únicas"],
        ['phishing', "filtro de e-mail para bloquear mensagens maliciosas; treinamento dos usuários para detectar e denunciar phishing"],
        ["shoulder surfing", "películas de privacidade que deixam a tela visível apenas de frente; telas posicionadas longe de áreas de grande circulação"],
        ['malware', "software antivírus e antimalware, instalado e atualizado regularmente; sistemas operacionais e aplicativos mantidos atualizados para corrigir vulnerabilidades conhecidas"],
      ])}
      <p>O <b>phishing</b> é quando um adversário envia comunicações enganosas, como e-mails falsificados, sites falsos ou mensagens urgentes, para induzir os usuários a revelar credenciais ou baixar malware.</p>
      <p>O <b>shoulder surfing</b> é quando alguém sem autorização observa ou grava a tela ou o teclado de um usuário para obter informações.</p>
      <p>Na figura, sem controles, toda ameaça chega ao notebook. Com um controle para cada uma, cada ameaça é barrada.</p>`,
    cam: { target: [ST.controls - 2.0, 3.2, 0], az: -4, el: 34, dist: 46 }, lit: 'walls', look: {}, scene: 'controls',
    fig: "Quatro ameaças, quatro controles",
  },
  {
    kicker: '1.4', title: "Senhas fortes", sub: "complexidade e tamanho",
    body: `
      <p class="lede">Uma senha <b>complexa</b> usa pelo menos um caractere de cada um dos quatro conjuntos de caracteres normalmente exigidos: letras maiúsculas (A–Z, ${M.SETS.upper.length}), letras minúsculas (a–z, ${M.SETS.lower.length}), dígitos (0–9, ${M.SETS.digit.length}) e caracteres especiais (<code>${M.SETS.special.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</code>, ${M.SETS.special.length}).</p>
      <p>Senhas com caracteres de todos os conjuntos são muito mais difíceis de adivinhar do que as de apenas um ou dois conjuntos. Um <b>tamanho mínimo</b> significa que toda senha tem pelo menos certo número de caracteres. Quanto mais longa e complexa a senha, mais tempo uma ferramenta automática leva para descobri-la.</p>
      <p>A figura faz a conta. Uma senha de tamanho <i>n</i> com <i>s</i> caracteres possíveis tem <i>s</i><sup><i>n</i></sup> combinações. Contra uma ferramenta hipotética que tenta ${sci(M.RATE)} palpites por segundo, o pior caso:</p>
      ${tbl(['password', 'length', 'combinations', "pior caso"], pwRows)}
      <p>Mais uma regra: senhas fortes não incluem <b>palavras comuns ou fáceis de adivinhar</b> nem informações pessoais, como datas de nascimento, nomes de bichos de estimação ou nomes de usuário. “sunshine” é uma palavra comum, então uma ferramenta que adivinha a partir de listas de palavras a encontra de imediato, muito antes dos ${span(M.worst('sunshine'))} que as suas letras permitiriam.</p>`,
    cam: { target: [ST.pw - 2.0, 3.0, 0], az: -2, el: 8, dist: 36 }, lit: 'pwbars', look: {}, scene: 'pw',
    fig: "Combinações, por senha",
  },
  {
    kicker: '1.4', title: "Bloqueios e frases secretas", sub: "freando quem tenta adivinhar",
    body: `
      <p class="lede">Um <b>período de bloqueio</b> depois de certo número de tentativas de login inválidas impede que um adversário adivinhe senhas sem parar.</p>
      <p>Muitas organizações bloqueiam uma conta depois de ${M.LOCK_RANGE[0]}–${M.LOCK_RANGE[1]} tentativas inválidas. A duração do bloqueio varia. Na figura (hipotética), a conta é bloqueada após ${L.after} erros por ${L.minutes} minutos, então quem tenta adivinhar faz no máximo ${L.after} × ${24 * 60 / L.minutes} = ${M.PER_DAY} tentativas por dia. Testar todos os ${M.PIN.toLocaleString('en-US')} PINs de quatro dígitos levaria até ${(M.PIN / M.PER_DAY).toFixed(1)} dias, em vez de segundos.</p>
      <p>A ferramenta da figura testa primeiro senhas comuns e o próprio nome do usuário, e é por isso que as senhas não devem contê-los.</p>
      <p>Uma <b>frase secreta (passphrase)</b> é uma sequência de palavras, ou uma frase, fácil de o usuário lembrar, mas difícil de um adversário adivinhar, como “${M.PWS[M.PWS.length - 1]}”. As frases secretas costumam ser mais longas que as senhas, o que aumenta o número total de combinações possíveis e as torna mais resistentes a ataques automatizados (a última linha da tabela da página anterior).</p>`,
    cam: { target: [ST.lock, 3.8, 0], az: -4, el: 18, dist: 38 }, lit: 'padlock', look: {}, scene: 'lock',
    fig: "Bloqueada após cinco erros",
  },
  {
    kicker: '1.4', title: "Hábitos seguros em cada conta", sub: "phishing, redes, atualizações, reutilização, padrões, configurações",
    body: `
      <p class="lede">Hábitos, no dispositivo e na conta, que evitam phishing, comprometimento de credenciais e perda de dados.</p>
      <p><b>Phishing.</b> Verifique a origem das mensagens e tenha cuidado com e-mails ou mensagens, principalmente os que pedem informações sensíveis: confira o endereço de e-mail do remetente, <b>passe o mouse sobre os links</b> para ver aonde levam antes de clicar e entre em contato com as organizações diretamente pelos sites oficiais ou por telefone.</p>
      <p><b>Redes não confiáveis.</b> Use conexões seguras para dados sensíveis: conecte-se por redes seguras, como uma <b>rede privada virtual (VPN)</b>, evite redes públicas desconhecidas e confirme que os sites usam <b>HTTPS</b>, que criptografa o tráfego.</p>
      <p><b>Atualizações.</b> Mantenha o software (aplicativos e sistemas operacionais) e o <b>firmware</b> (software embarcado que controla componentes de hardware) em dia e ative as atualizações automáticas, para que as vulnerabilidades conhecidas sejam corrigidas.</p>
      <p><b>Reutilização.</b> Use uma <b>senha forte e única para cada conta</b>, para que um conjunto de credenciais comprometido não abra mais nada. Na figura, o site de jogos sofre uma invasão: com a mesma senha em todo lugar, a senha vazada abre também o e-mail e o banco.</p>
      <p><b>Padrões de fábrica.</b> Troque os nomes de usuário e as senhas padrão durante a configuração, principalmente em roteadores e câmeras. Os dispositivos de Internet das Coisas (IoT), como caixas de som inteligentes e termostatos, muitas vezes saem de fábrica com configurações padrão inseguras.</p>
      <p><b>Configurações.</b> Ative a MFA; ative o bloqueio de tela com um PIN, uma senha ou uma biometria fortes; desative a conexão automática a redes sem fio abertas ou públicas; desative as permissões dos aplicativos quando não estiverem em uso.</p>`,
    cam: { target: [ST.reuse - 0.8, 3.8, 0.4], az: -4, el: 18, dist: 38 }, lit: 'leak', look: {}, scene: 'reuse',
    fig: "Uma invasão, três contas",
  },
  {
    kicker: '1.4', title: "Protegendo uma rede sem fio", sub: "criptografia, WPS, SSID, senha",
    body: `
      <p class="lede">As redes sem fio são práticas, mas qualquer pessoa dentro do alcance pode tentar entrar nelas ou capturar o que elas transportam: acesso não autorizado e interceptação de dados.</p>
      <p><b>Criptografar</b> os dados antes de enviá-los torna muito mais difícil para um adversário ler o que foi capturado. Configure o roteador ou o ponto de acesso sem fio para o <b>nível mais alto de criptografia disponível</b>:</p>
      ${tbl(["modo de segurança", "usar?"], M.MODES.map(([m, ok], i) => [m, ok ? (M.MODE_NOTE[i] === 'recommended' ? "<b>recomendado</b>" : "o requisito mínimo") : "não: inseguro"]))}
      <p>O <b>Wi-Fi Protected Setup (WPS)</b> deve ser desativado.</p>
      <p>Um <b>SSID único</b> e uma autenticação forte impedem que usuários não autorizados entrem comprometendo senhas, e uma rede protegida por senha deve ter uma senha <b>longa, complexa e única</b>.</p>
      <p>Na figura, um espião captura uma cópia do mesmo tráfego em cada modo, um de cada vez. Sem criptografia, ou com WEP ou WPA, o login que está dentro pode ser lido; com WPA2 ou WPA3, a cópia é só ruído.</p>`,
    cam: { target: [ST.wpa - 0.8, 4.0, 0.4], az: -4, el: 22, dist: 44 }, lit: 'wpaset', look: {}, scene: 'wpa',
    fig: "Criptografado ou não",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  laptop0: { text: "O dispositivo com problema: aplicativos lentos para responder e um vídeo que não para de travar.", facts: s => [['now', M.deviceAt(at(s, 'device')).spin ? 'buffering' : "rodando sem travar"]] },
  ap0: { text: "O ponto de acesso sem fio pelo qual o notebook se conecta. O sinal está bom aqui: 3 de 4 barras.", facts: () => [['Wi-Fi', `${M.G0.bars} de 4 barras`]] },
  gauges0: { text: `Leituras de diagnóstico, verificadas uma de cada vez. CPU e RAM estão altas quando ficam acima de ${H} de forma sustentada; o armazenamento está baixo abaixo de ${M.LOW_STORE}% livre.`, facts: s => { const f = M.deviceAt(at(s, 'device')).fix; return [['CPU', `${M.G0.cpu}%`], ['RAM', `${r0(M.G0.ram + (M.G0.ramFixed - M.G0.ram) * f)}%`], ["armazenamento livre", `${M.G0.free}%`]]; } },
  steps: { text: "Primeiro as correções rápidas; depois coletar informações, estabelecer uma teoria da causa provável, classificar as soluções, implementar uma e verificar.", facts: () => [['steps', M.STEPS.length - 1], ["antes delas", "correções rápidas"]] },
  case: { text: "Um caso resolvido pelo processo: um vídeo que não para de travar. Ele tem duas causas.", facts: s => { const p = M.processAt(at(s, 'process')); return [['step', M.STEPS[p.at]], ["última anotação", M.NOTES[Math.max(0, p.notes - 1)]]]; } },
  notes: { text: "Documentação: cada etapa realizada e o seu resultado, para que a próxima solução parta do que já se sabe.", facts: s => [['notes', `${Math.min(M.processAt(at(s, 'process')).notes, M.NOTES.length)} of ${M.NOTES.length}`]] },
  loopback: { text: "Se a verificação falhar: pode haver mais de um problema, ou a causa foi identificada errado. Implemente a próxima solução e verifique de novo.", facts: () => [["segunda causa", "uma grande atualização em outro dispositivo"]] },
  log: { text: "Dados de diagnóstico: mensagens de erro e leituras, a entrada com que uma ferramenta de IA trabalha.", facts: () => [["armazenamento livre", `${r0(M.FREE_PCT)}%`]] },
  aitool: { text: "Uma ferramenta de IA sugere uma causa provável e uma solução a partir dos dados de diagnóstico. Ela ajuda; não decide.", facts: () => [["causa sugerida", "pouco armazenamento"]] },
  human: { text: "Julgamento humano: a correção sugerida é aplicada e conferida manualmente antes de o caso ser encerrado.", facts: () => [["armazenamento livre depois", `${r0(M.AFTER_PCT)}%`], ['verified', "por uma pessoa"]] },
  procs: { text: "Um gerenciador de tarefas lista cada processo em execução e a CPU e a RAM que ele usa. Selecione um e encerre a tarefa.", facts: s => { const t = M.taskAt(at(s, 'taskmgr')); return [['VideoEdit', t.on > 0.02 ? "não está respondendo" : 'ended']]; } },
  cpu: { text: `Uso de CPU: acima de ${H} de forma sustentada, o processador está sobrecarregado. Correção: encerrar tarefas que usam muito ou que não respondem.`, facts: s => [['CPU', `${r0(M.taskAt(at(s, 'taskmgr')).cpu)}%`]] },
  ram: { text: `Uso de RAM: acima de ${H} de forma sustentada, sobra pouca memória de curto prazo. Correções: apagar arquivos temporários; adicionar RAM se persistir.`, facts: s => [['RAM', `${r0(M.taskAt(at(s, 'taskmgr')).ram)}% de ${M.RAM_GB} GB`]] },
  storage: { text: `Armazenamento livre abaixo de ${M.LOW_STORE}%: acesso lento a arquivos, aplicativos prejudicados. Correções: apagar arquivos temporários e sem uso, mover arquivos para um armazenamento externo ou na nuvem, adicionar armazenamento.`, facts: s => [['free', `${r0(M.metersAt(at(s, 'meters')).free)}%`]] },
  signal: { text: "A intensidade do sinal cai com a distância e com as paredes no caminho. Correção: chegar mais perto do ponto de acesso ou conferir o nome e a senha da rede.", facts: s => { const m = M.metersAt(at(s, 'meters')); return [['distance', `${m.d.toFixed(1)} m (hipotético)`], ['bars', `${m.bars} de 4`]]; } },
  heat: { text: "Superaquecimento: o dispositivo fica lento ou desliga para se proteger. Correções: ventilação, encerrar tarefas que usam muito, um lugar mais fresco.", facts: s => [['vent', M.metersAt(at(s, 'meters')).vent > 0.5 ? 'clear' : 'blocked']] },
  ap: { text: "O ponto de acesso transmite o seu SSID, o nome da rede, para os dispositivos o encontrarem.", facts: () => [['SSID', M.SSIDS[0][0]], ['protected', 'yes']] },
  ssids: { text: "Redes disponíveis, nas configurações de rede. Escolha uma confiável; evite redes desconhecidas ou abertas.", facts: () => M.SSIDS.map(([n, sec]) => [n, sec ? 'secured' : 'open']) },
  joiner: { text: "O notebook: adaptador sem fio ligado, SSID selecionado, senha digitada exatamente (diferencia maiúsculas de minúsculas), conexão verificada.", facts: s => { const j = M.joinAt(at(s, 'join')); return [['status', j.verify > 0.5 ? "conectado, verificado" : j.wrong > 0.5 ? "senha incorreta" : j.on > 0.5 ? "Wi-Fi ligado" : "Wi-Fi desligado"]]; } },
  router1: { text: `O roteador doméstico e a sua conexão de ${M.LINK} Mbps (hipotética): a largura de banda que todos os dispositivos dividem.`, facts: () => [['connection', `${M.LINK} Mbps`]] },
  lanes: { text: "Cada dispositivo ativo usa uma parte da largura de banda. Menos dispositivos e nenhum download grande deixam mais para a tarefa que importa.", facts: s => { const n = M.shareAt(at(s, 'share')).n; return [["dispositivos ativos", r0(n)], ["parte do notebook", `${r0(M.LINK / n)} Mbps`]]; } },
  hogs: { text: "As outras demandas: um console baixando uma grande atualização e um celular que não precisa da rede agora.", facts: () => [['fix', "pausar a atualização, desconectar o celular"]] },
  victim: { text: "O dispositivo e os dados nele: contas, arquivos e informações pessoais.", facts: () => M.DATA.map((d, i) => [`${i + 1}`, d]) },
  stolen: { text: "Cópias dos dados expostos, vazados ou vendidos, depois usados para fraudes, compras ou empréstimos em nome da vítima.", facts: () => [['harm', "dano ao crédito, dívida, uso indevido da identidade"]] },
  attacker: { text: "Um adversário com acesso não autorizado, obtido por meio digital ou físico.", facts: () => [['goal', "contas, dados, dispositivos"]] },
  malware: { text: "Malware: comportamento anormal, lentidão, travamentos; acesso a arquivos, monitoramento, controle remoto; propagação para outros sistemas.", facts: s => [['spread', M.attackAt(at(s, 'attack')).spread > 0.99 ? "mais dois dispositivos" : "ainda não"]] },
  threats: { text: "Quatro ameaças comuns a um dispositivo.", facts: () => M.THREATS.map(([a], i) => [`${i + 1}`, a]) },
  walls: { text: "Um controle de segurança para cada vulnerabilidade: escolhido sabendo o que a vulnerabilidade é e aonde ela pode levar.", facts: () => M.THREATS.map(([a, c]) => [a, c]) },
  protected: { text: "O dispositivo que os controles protegem.", facts: s => [['controls', M.controlsAt(at(s, 'controls')).walls > 0.5 ? "no lugar" : 'none']] },
  charsets: { text: "Os quatro conjuntos de caracteres: uma senha complexa tem pelo menos um de cada.", facts: () => Object.keys(M.SETS).map(k => [M.SET_NAMES[k], M.SETS[k].length]) },
  pwbars: { text: "Combinações: o número de caracteres possíveis elevado ao tamanho da senha. Potências de dez: cada passo da grade para a direita multiplica por 10¹⁰.", facts: s => { const p = M.PWS[M.pwAt(at(s, 'pw')).k]; return [['password', p], ['combinations', sci(M.combos(p))], ["pior caso", span(M.worst(p))]]; } },
  guesses: { text: "Uma ferramenta automática tentando adivinhar: primeiro senhas comuns e dados pessoais.", facts: s => [["palpites que acertaram", M.lockAt(at(s, 'lock')).hits]] },
  login: { text: `O login conta as tentativas inválidas e bloqueia após ${L.after}.`, facts: s => [["tentativas inválidas", `${M.lockAt(at(s, 'lock')).tried} of ${L.after}`]] },
  padlock: { text: `Bloqueio: nenhum palpite por ${L.minutes} minutos (hipotético), então no máximo ${M.PER_DAY} por dia.`, facts: s => [['account', M.lockAt(at(s, 'lock')).locked ? 'locked' : "aberto a tentativas"]] },
  accounts: { text: "Três contas. Com uma senha para todas, a invasão de uma é a invasão de todas; com senhas únicas, ela para em uma.", facts: s => [['passwords', M.reuseAt(at(s, 'reuse')).unique ? 'unique' : "igual nas três"]] },
  leak: { text: "A senha vazada do site invadido, testada por um adversário nas outras contas do usuário.", facts: s => [['opens', M.reuseAt(at(s, 'reuse')).unique ? "só o site de jogos" : "as três contas"]] },
  air: { text: "O tráfego sem fio passa pelo ar: qualquer pessoa dentro do alcance pode capturar uma cópia.", facts: () => [['between', "ponto de acesso e notebook"]] },
  snoop: { text: "A cópia do espião: legível quando a rede é aberta ou usa WEP ou WPA, ruído com WPA2 ou WPA3.", facts: s => { const k = M.wpaAt(at(s, 'wpa')).k; return [['mode', M.MODES[k][0]], ['readable', M.MODES[k][1] ? 'no' : 'yes']]; } },
  wpaset: { text: "As configurações de segurança sem fio do roteador: a criptografia mais alta disponível (WPA3; no mínimo WPA2), WPS desativado, um SSID único, uma senha longa e complexa.", facts: s => { const k = M.wpaAt(at(s, 'wpa')).k; return [['mode', M.MODES[k][0]], ['verdict', M.MODE_NOTE[k]]]; } },
};
