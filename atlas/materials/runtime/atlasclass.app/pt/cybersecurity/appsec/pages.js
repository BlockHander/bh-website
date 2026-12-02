// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, query result, path, permission string, digest and log line comes from model.js. Every
// person, organization, file, address and log is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${esc(s)}</code>`;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const n0 = v => v.toLocaleString('en-US');
const rowsN = n => (n === 1 ? "1 linha" : `${n} rows`);
const Q_OK = M.query(M.SQL_OK), Q_BAD = M.query(M.SQL_BAD);
const own = M.reach(false).filter(Boolean).length;
const hours = `${M.clock(M.HOURS[0])}–${M.clock(M.HOURS[1])}`;
const reqRow = ([p, o], j) => [M.clock(M.REQ_HOUR(j)), M.PEOPLE[p][0], M.PEOPLE[p][1], M.OBJECTS[o][0], M.REQ_OUT[j] ? `negado por: ${M.REQ_OUT[j]}` : 'allowed'];
const blpRow = ([op, o]) => [`${op} ${M.LEVELS[o]}`, M.blp(op, M.SUBJ, o) ? 'allowed' : op === 'read' ? "recusado: sem leitura para cima" : "recusado: sem escrita para baixo"];
const numRows = M.NUM_SEQ.map(s => [c(`chmod ${s} test`), c(M.rwx(M.fromOctal(s))), ['owner', 'group', 'other'].map((w, i) => `${w} ${M.rwx(M.fromOctal(s)).slice(3 * i, 3 * i + 3)}`).join(', ')]);
const symRows = M.SYM_SEQ.map((cmd, i) => [c(`chmod ${cmd} ${M.PFILE.name}`), c(M.rwx(i ? M.SYM_MODES[i - 1] : M.SYM_START)), c(M.rwx(M.SYM_MODES[i])), M.octal(M.SYM_MODES[i])]);
const keyRows = [1, 2, 3, 8].map(n => [n, n0(M.keyspace(n)), n0(M.avgGuess(n))]);
const flagged = M.LOG.map((r, i) => [i + 1, M.LOG_TAGS[i]]).filter(r => r[1]);

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Proteção de aplicações e dados", sub: "ataques a dados, controle de acesso, criptografia e detecção",
    body: `
      <p class="lede">Um formulário de login pede um nome. Se a aplicação cola o que foi digitado direto em uma consulta ao banco de dados, o que foi digitado pode <b>virar parte da consulta</b>.</p>
      <p>Na figura (uma aplicação hipotética com uma tabela users de ${M.USERS.length} linhas), digitar “${esc(M.SQL_OK)}” monta a consulta</p>
      ${pre([Q_OK], { b: [0] })}
      <p>e retorna ${rowsN(M.SQL_ROWS_OK.length)}. Digitar ${c(M.SQL_BAD)} monta</p>
      ${pre([Q_BAD], { r: [0] })}
      <p>A aspa fecha o nome antes da hora, ${c("OR '1'='1'")} é verdadeiro para toda linha, e o ${c(';--')} encerra o comando e transforma o resto em comentário. O banco de dados devolve todas as ${M.SQL_ROWS_BAD.length} linhas.</p>
      <p>Este capítulo é a Unidade 5 de AP Cybersecurity, <b>Proteção de aplicações e dados</b> (cerca de 30 aulas): como adversários atacam aplicações e dados (5.1), controles gerenciais e de acesso (5.2), proteção de dados armazenados com criptografia simétrica (5.3), criptografia assimétrica (5.4), proteção de aplicações (5.5) e detecção de ataques a dados e aplicações em logs (5.6).</p>
      <p>A prova é ponderada por habilidade, não por unidade: Analisar o Risco, Mitigar o Risco e Detectar Ataques, de 25 a 40% cada. Sua questão discursiva termina pedindo um ataque a uma aplicação encontrado em um log de servidor web, com as linhas que o mostram.</p>`,
    cam: { target: [ST.sqli - 0.6, 2.6, 0], az: -4, el: 12, dist: 50 }, lit: 'query', look: {}, scene: 'sqli',
    fig: "Um campo de entrada, duas consultas",
  },
  {
    kicker: '5.1', title: "Arquivos, contas e acesso fraco", sub: "o que um adversário consegue alcançar",
    body: `
      <p class="lede">Roubar dados, modificá-los ou negar acesso a eles costuma ser o objetivo final de um adversário. Três fraquezas entregam isso de bandeja.</p>
      <p><b>Arquivos sem criptografia.</b> Um adversário pode ler qualquer arquivo sem criptografia se tiver acesso ao dispositivo ou ao disco que o armazena.</p>
      <p><b>Usuários com privilégios administrativos.</b> Os computadores têm usuários comuns e usuários administrativos. Os administrativos podem controlar as configurações do sistema e, em geral, acessar qualquer arquivo ou aplicação. Se um usuário comum recebe privilégios administrativos e um adversário compromete a conta dele, o adversário passa a ter privilégios elevados no sistema.</p>
      <p>A figura (hipotética) mostra uma conta, sam, comprometida duas vezes. Como usuário comum, ela alcança os ${own} arquivos do próprio sam. Como administrador, a mesma conta roubada alcança todos os ${M.FILES.length}, incluindo os salários do RH e as configurações do sistema.</p>
      <p><b>Configurações fracas de controle de acesso.</b> Quando os controles de acesso são mal configurados, muitos usuários podem ver, e às vezes editar, arquivos de que não precisam. Os adversários se aproveitam disso para roubar ou destruir arquivos ou interromper uma aplicação.</p>`,
    cam: { target: [ST.files + 0.4, 1.2, 0], az: -4, el: 16, dist: 54 }, lit: 'acct', look: {}, scene: 'files',
    fig: "Uma conta comum e uma administrativa",
  },
  {
    kicker: '5.1', title: "Entrada, validação e injeção de SQL", sub: "quando os caracteres digitados mudam um programa",
    body: `
      <p class="lede">Aplicações são programas que executam instruções em computadores: são <b>dados executáveis</b>. Algumas rodam localmente no computador do usuário; outras, como as aplicações web, rodam em um servidor e são acessadas por uma rede.</p>
      <p>Muitas aplicações recebem entrada por campos abertos, nos quais o usuário pode digitar quaisquer caracteres. Os desenvolvedores devem verificar se a entrada corresponde ao esperado (um número, quando se pede uma quantidade de itens) e rejeitar tudo o que estiver fora dos parâmetros esperados. Verificar a entrada antes de processá-la é a <b>validação de dados</b>. As aplicações que a ignoram ficam expostas a <b>ataques do tipo injeção</b>: cadeias de caracteres inesperadas digitadas em um campo para alterar o comportamento do programa.</p>
      <p>A <b>linguagem de consulta estruturada (SQL)</b> pede informações a bancos de dados e faz alterações neles. Uma aplicação que monta suas consultas a partir de uma entrada sem validação ou sem sanitização é vulnerável à <b>injeção de SQL</b>: comandos SQL e caracteres de controle colocados em um campo de entrada.</p>
      <p>O resultado pode ser uma violação da <b>confidencialidade</b>, quando a aplicação devolve mais do que deveria (as ${M.SQL_ROWS_BAD.length} linhas da figura, onde se pretendia ${M.SQL_ROWS_OK.length}), ou da <b>integridade</b>, quando dados do banco são modificados ou apagados.</p>
      <p>Os sinais reveladores, no campo ou em um log, são aspas, uma condição sempre verdadeira como ${c("OR 1=1")}, um traço duplo ${c('--')} e palavras de controle do SQL, como WHERE, FROM e IN.</p>`,
    cam: { target: [ST.sqli + 2.2, 2.4, 0], az: -10, el: 16, dist: 40 }, lit: 'users', look: {}, scene: 'sqli',
    fig: "Todas as linhas devolvidas",
  },
  {
    kicker: '5.1', title: "Cross-site scripting", sub: "um script que roda no navegador de outra pessoa",
    body: `
      <p class="lede">Os sites são escritos em HTML, e muitos usam JavaScript para conteúdo dinâmico. O JavaScript roda <b>no navegador do visitante</b>, onde pode alcançar dados sensíveis guardados ali: nomes de usuário, senhas, chaves criptográficas.</p>
      <p>Um ataque de <b>cross-site scripting (XSS)</b> injeta código malicioso em um site, e o navegador do usuário o executa. A figura (site e visitantes hipotéticos) mostra os dois tipos, com o substituto inofensivo ${c(M.XSS.script)}:</p>
      <p><b>Refletido (Tipo I).</b> O código está embutido em um link. O visitante clica, o site devolve o código na própria página e o navegador desse único visitante o executa: ${M.XSS_VICTIMS.reflected} vítima por clique.</p>
      <p><b>Armazenado (Tipo II).</b> O código é inserido no próprio site, por um campo de comentário, uma postagem de fórum ou um registro de visitantes. Todo usuário que visita a página o executa: os ${M.XSS_VICTIMS.stored} visitantes da figura.</p>
      <p>De um jeito ou de outro, o site não validou o que aceitou. Na entrada ou nos logs, o indicador é uma tag suspeita, sobretudo ${c('<script>…</script>')}.</p>`,
    cam: { target: [ST.xss - 1.0, 2.0, 0], az: -6, el: 22, dist: 50 }, lit: 'visitors', look: {}, scene: 'xss',
    fig: "Refletido por um link, armazenado em um comentário",
  },
  {
    kicker: '5.1', title: "Estouro de buffer", sub: "mais entrada do que a memória reservada para ela",
    body: `
      <p class="lede">Quando uma aplicação recebe uma entrada, ela a grava em um <b>buffer</b>: uma seção designada da memória, de tamanho fixo.</p>
      <p>Na figura, o buffer tem ${M.BUF.size} bytes. “${M.BUF.ok}” (${M.BUF.ok.length} bytes) cabe. Uma entrada de ${M.BUF.bad.length} bytes não cabe: os últimos ${M.BUF.over} bytes <b>transbordam para a memória adjacente</b> e sobrescrevem o que o programa guardava ali.</p>
      <p>Um <b>ataque de estouro de buffer</b> coloca de propósito mais dados na memória do que o reservado. Ele pode travar o sistema ou fazê-lo executar código fora do escopo da política de segurança do programa, permitindo que o adversário acesse, modifique ou apague arquivos.</p>
      <p>A defesa é verificar o comprimento da entrada antes de gravá-la (uma verificação de limites): ${M.BUF.bad.length} &gt; ${M.BUF.size}, então a entrada é rejeitada.</p>
      <p>Em aplicações web, uma tentativa de estouro aparece como um campo anormalmente longo: a URL, um cookie, a string de consulta ou a requisição inteira. No log da figura, na última página, uma requisição traz um nome de usuário de ${n0(M.LONG)} bytes.</p>`,
    cam: { target: [ST.buf + 0.6, 1.4, 0], az: -4, el: 12, dist: 42 }, lit: 'adjacent', look: {}, scene: 'buf',
    fig: "Doze bytes em oito",
  },
  {
    kicker: '5.1', title: "Travessia de diretório", sub: "um caminho que sai da pasta web",
    body: `
      <p class="lede">Os arquivos que fazem uma aplicação web funcionar ficam guardados em diretórios de um servidor. Um navegador pede um deles com uma <b>requisição GET</b> do HTTP, que acessa um arquivo em algum ponto do sistema de arquivos do servidor.</p>
      <p>O exemplo do CED: um servidor guarda as imagens de um site em ${c(M.BASE + '/')}. Um adversário muda a requisição de uma imagem para ${c(M.REQ_BAD)}.</p>
      ${pre([M.GET(M.REQ_OK), M.GET(M.REQ_BAD)], { b: [0], r: [1] })}
      <p>Cada ${c('..')} sobe um diretório. A partir de ${c(M.BASE)}, ${M.UPS} deles sobem até ${M.WALK_BAD.slice(1, M.UPS + 1).map(c).join(' → ')}, a raiz; dali o caminho desce até ${c(M.WALK_BAD.at(-1))}, o arquivo que lista todos os nomes de usuário autorizados no dispositivo.</p>
      <p>Em um <b>ataque de travessia de diretório</b>, os adversários modificam URLs e requisições GET para alcançar dados sensíveis no sistema de arquivos do servidor. O indicador em um log de servidor é um caminho com sequências de ${c('../')}. A defesa é a validação: descobrir onde o caminho realmente termina (${c(M.WALK_BAD.at(-1))}), recusar o que estiver fora da raiz web e executar o servidor web com o mínimo de acesso de que precisa.</p>`,
    cam: { target: [ST.trav - 0.6, 4.0, 0], az: -4, el: 6, dist: 42 }, lit: 'req', look: {}, scene: 'trav',
    fig: "Sobe três diretórios, desce até passwd",
  },
  {
    kicker: '5.1', title: "Risco para os dados", sub: "confidencialidade, integridade, disponibilidade",
    body: `
      <p class="lede">Os riscos à segurança dos dados podem comprometer cada parte da tríade CIA.</p>
      <p><b>Confidencialidade</b>, quando pessoas não autorizadas podem acessar dados sensíveis; <b>integridade</b>, quando os dados podem ser manipulados ou alterados em relação ao estado original; <b>disponibilidade</b>, quando os dados podem ser destruídos ou criptografados para que outros não consigam acessá-los. Os três arquivos hipotéticos da figura sofrem um de cada.</p>
      <p>O tamanho do risco depende de quão sensíveis são os dados e de quão provável é a exploração. Os exemplos do CED:</p>
      ${tbl(['risk', 'example', 'why'], M.RISKS.map(r => [r[0], r[1], r[2]]))}
      <p>Os riscos altos costumam envolver dados muito sensíveis, como os regidos por leis ou regulamentos, expostos por uma exploração muito provável. Os riscos moderados envolvem dados sensíveis sem criptografia forte o bastante ou sem controles de acesso rígidos o bastante. Os riscos baixos envolvem informações menos sensíveis, com chaves curtas ou controles de acesso frouxos.</p>`,
    cam: { target: [ST.cia, 1.2, 0], az: -4, el: 14, dist: 44 }, lit: 'integ', look: {}, scene: 'cia',
    fig: "Lido, alterado, trancado",
  },
  {
    kicker: '5.2', title: "Dados em repouso, em trânsito, em uso", sub: "o estado dos dados define a proteção",
    body: `
      <p class="lede">As organizações aplicam controles de segurança conforme os tipos de dados que coletam, armazenam, processam e transmitem, e conforme o <b>estado</b> em que os dados estão.</p>
      <p><b>Dados em repouso</b> estão armazenados em um disco. Proteja o disco físico contra destruição ou roubo; criptografe os dados para que um ladrão não consiga lê-los de imediato.</p>
      <p><b>Dados em trânsito</b> estão sendo enviados de um dispositivo para outro. Em meios físicos, como cabos, proteja o meio; criptografe os dados para que quem os interceptar não consiga lê-los de imediato.</p>
      <p><b>Dados em uso</b> estão sendo processados por um software ou por uma pessoa. Os controles de acesso limitam quem ou o que pode usar os dados de diferentes maneiras (ver ou editar). Os dados <b>precisam estar sem criptografia para serem usados</b>, e por isso, na figura, o cadeado sai no laptop e os controles de acesso assumem.</p>`,
    cam: { target: [ST.states + 0.2, 0.8, 0], az: -4, el: 20, dist: 46 }, lit: 'transit', look: {}, scene: 'states',
    fig: "Um arquivo em três estados",
  },
  {
    kicker: '5.2', title: "Dados regulados e controles gerenciais", sub: "PII, PHI, PCI; criptografia e políticas de aplicações web",
    body: `
      <p class="lede">As organizações classificam os dados por sensibilidade e dão mais segurança aos mais sensíveis. Leis e regulamentos exigem que certos dados sejam armazenados, transmitidos e tratados segundo regras específicas.</p>
      ${tbl(['kind', 'includes', 'rule'], [
        ["<b>PII</b>, informações de identificação pessoal", "nome, assinatura, número de telefone, endereço, dados biométricos, número do Social Security, data de nascimento, endereço de e-mail", "Privacy Act of 1974; COPPA (1998) para crianças com menos de 13 anos"],
        ["<b>PHI</b>, informações de saúde protegidas", "resultados de exames, prontuários de tratamento, prontuários hospitalares, anotações de consultas médicas, registros de pagamento a prestadores de saúde", "HIPAA (1996)"],
        ["<b>PCI</b>, informações de cartão de pagamento", "nome, número da conta, data de validade, endereço, código CVV", 'PCI-DSS']])}
      <p>A figura separa os ${M.FIELDS.length} campos de um registro hipotético. As organizações que coletam dados regulados os <b>rotulam</b> e têm políticas que cumprem as regras para armazená-los, transmiti-los e tratá-los.</p>
      <p>Dois controles gerenciais se aplicam aqui. Uma <b>política de criptografia</b> define a criptografia aceitável: algoritmos aprovados para usos específicos, comprimentos mínimos ou máximos de chave e requisitos para gerar e guardar chaves. Uma <b>política de segurança de aplicações web</b> define quando uma aplicação passa por uma avaliação de segurança, os prazos para corrigir vulnerabilidades por nível de risco e como as avaliações são feitas (ferramentas ou frameworks específicos).</p>`,
    cam: { target: [ST.labels + 1.0, 2.2, 0], az: -4, el: 12, dist: 50 }, lit: 'recordbox', look: {}, scene: 'labels',
    fig: "Um registro, três tipos de dados regulados",
  },
  {
    kicker: '5.2', title: "Modelos de controle de acesso", sub: "RBAC, RuBAC, DAC e privilégio mínimo",
    body: `
      <p class="lede">O controle de acesso define quais usuários ou aplicações (<b>sujeitos</b>) podem acessar, modificar, adicionar ou remover (<b>operações</b>) quais arquivos ou aplicações (<b>objetos</b>). Um modelo de controle de acesso diz como isso é decidido.</p>
      <p>O <b>controle de acesso baseado em papéis (RBAC)</b> atribui um papel a cada sujeito e define quais papéis têm qual acesso a quais objetos: só os contadores usam o software de folha de pagamento.</p>
      <p>O <b>controle de acesso baseado em regras (RuBAC)</b> consulta um conjunto de regras e permite ou nega o acesso por elas. Em geral, é usado em camada sobre outro modelo. Na figura (hipotética), uma regra fecha o software de folha de pagamento fora do horário ${hours} local, até para os contadores:</p>
      ${tbl(['time', 'subject', 'role', 'object', 'result'], M.REQS.map(reqRow))}
      <p>O <b>controle de acesso discricionário (DAC)</b> deixa os sujeitos definirem o acesso de outros sujeitos aos objetos que possuem; os administradores (superusuários) podem sobrepô-lo. O exemplo do CED: Bob cria um arquivo, deixa Alice editá-lo, deixa Frank apenas visualizá-lo e nega o acesso a todos os outros.</p>
      <p>Seja qual for o modelo, vale o <b>princípio do privilégio mínimo</b>: dar a cada entidade exatamente o acesso de que precisa para cumprir sua função, e nada além.</p>`,
    cam: { target: [ST.models - 0.6, 1.4, 0], az: -4, el: 34, dist: 50 }, lit: 'rubac', look: {}, scene: 'models',
    fig: "Uma verificação de papel, depois uma regra",
  },
  {
    kicker: '5.2', title: "Controle de acesso obrigatório", sub: "Bell-LaPadula: escrever para cima, ler para baixo",
    body: `
      <p class="lede">O <b>controle de acesso obrigatório (MAC)</b> segue regras rígidas sobre o que cada nível de sujeito pode fazer com objetos acima, no mesmo nível e abaixo do seu. Um administrador externo atribui os níveis.</p>
      <p>O <b>modelo Bell-LaPadula</b> é um modelo MAC muito usado por governos e forças armadas. Suas duas propriedades:</p>
      <p>A <b>Propriedade de Segurança Simples</b>: os sujeitos não podem ler objetos acima do seu nível. A <b>Propriedade de Segurança * (Estrela)</b>: os sujeitos não podem escrever em objetos abaixo do seu nível. Juntas: <b>escrever para cima, ler para baixo</b> (WURD).</p>
      <p>O sujeito da figura tem autorização para ${M.LEVELS[M.SUBJ]}:</p>
      ${tbl(['operation', 'result'], M.BLP_OPS.map(blpRow))}
      <p>Ler para baixo não vaza nada acima da autorização do sujeito; escrever para cima não copia segredos para onde sujeitos com autorização menor os leriam.</p>`,
    cam: { target: [ST.blp + 0.4, 3.0, 0], az: -6, el: 8, dist: 40 }, lit: 'op', look: {}, scene: 'blp',
    fig: "Ler para baixo, escrever para cima",
  },
  {
    kicker: '5.2', title: "Permissões do Linux: ls -l e chmod", sub: "nove bits, três dígitos",
    body: `
      <p class="lede">A <b>autorização</b> é conceder a uma entidade um certo tipo de acesso a um recurso. No Linux, cada arquivo tem três tipos de acesso, sempre nesta ordem: leitura (<b>r</b>, de read: ver o conteúdo), escrita (<b>w</b>, de write: fazer alterações) e execução (<b>x</b>, de execute: rodar um programa). Um ${c('-')} marca uma permissão ausente: somente leitura e execução é ${c('r-x')}.</p>
      <p>Elas são definidas para três entidades, sempre nesta ordem: o <b>dono</b> do arquivo, seu <b>grupo</b> e todos os <b>outros</b> usuários, escritas sem espaços, como em ${c('rwxrwxrwx')}. ${c("ls -l")} as mostra; um ${c('+')} no fim significa que há mais permissões definidas, que podem ser vistas com ${c('getfacl')}.</p>
      <p>${c('chmod')} as altera. No <b>método numérico</b>, ${c("chmod ### filename")}, cada dígito (dono, grupo, outros) soma 4 para leitura, 2 para escrita e 1 para execução; 0 é nenhuma. Assim, 3 é escrita e execução, 5 é leitura e execução, 6 é leitura e escrita, 7 são as três.</p>
      ${tbl(['command', "ls -l mostra", 'meaning'], numRows)}
      <p>A figura executa esses comandos em um arquivo hipotético ${c(M.PFILE.name)}: cada bit que muda fica vermelho.</p>`,
    cam: { target: [ST.perms, 2.8, 0], az: -4, el: 8, dist: 34 }, lit: 'bits9', look: { sym: 0 }, scene: 'perms',
    fig: "chmod por número",
  },
  {
    kicker: '5.2', title: "chmod, o método simbólico", sub: "adicionar ou remover uma permissão por vez",
    body: `
      <p class="lede">O <b>método simbólico</b> é ${c("chmod entity+permission filename")} (ou ${c('-')} para remover).</p>
      <p>Entidades: ${c('u')} o dono do usuário, ${c('g')} o grupo, ${c('o')} os outros, ${c('a')} todos. Permissões: ${c('r')}, ${c('w')}, ${c('x')}. Entidades e permissões se combinam em um só comando: ${c("chmod ug+rx testfile")} adiciona leitura e execução para o dono e para o grupo.</p>
      <p>A figura começa ${c(M.PFILE.name)} em ${c(M.rwx(M.SYM_START))} (${M.octal(M.SYM_START)}) e executa:</p>
      ${tbl(['command', 'before', 'after', 'octal'], symRows)}
      <p>Um + só adiciona e um − só remove, então os bits que já estão definidos (ou já estão desligados) ficam como estão.</p>
      <p>Uma verificação de permissões para o privilégio mínimo: ${c(M.rwx(M.fromOctal('777')))} (777) deixa todos os usuários do sistema alterarem e executarem o arquivo, e quase nunca é o que um arquivo precisa.</p>`,
    cam: { target: [ST.perms, 2.8, 0], az: 4, el: 8, dist: 34 }, lit: 'term', look: { sym: 1 }, scene: 'perms',
    fig: "chmod por símbolo",
  },
  {
    kicker: '5.3', title: "Criptografia simétrica e AES", sub: "uma chave tranca e destranca",
    body: `
      <p class="lede">O objetivo da criptografia é ocultar informações. Um algoritmo de criptografia combina a informação, o <b>texto simples</b>, com uma <b>chave</b> predefinida para produzir o <b>texto cifrado</b>; a descriptografia faz o caminho inverso.</p>
      <p>O número de chaves possíveis é o <b>espaço de chaves</b>: quanto maior ele é, mais tempo um adversário leva para achar a chave certa por tentativa. Os algoritmos <b>simétricos</b> usam a mesma chave para criptografar e descriptografar; os <b>assimétricos</b> usam duas chaves diferentes.</p>
      <p>A criptografia de <b>bloco</b> trata pedaços de tamanho fixo, produzindo um bloco de saída para cada bloco de entrada; a criptografia de <b>fluxo</b> trata a entrada continuamente, um elemento por vez.</p>
      <p>O algoritmo simétrico mais comum é o <b>Advanced Encryption Standard (AES)</b>, usado em Wi-Fi, navegação na web, criptografia de disco e em processadores. É uma cifra de bloco com blocos de ${M.AES.bits} bits (${M.AES.block} bytes) e chaves de ${list(M.AES.keys.map(String))} bits: chaves mais longas são mais seguras, mas mais lentas. A mensagem hipotética de ${M.AES.len} bytes da figura ocupa ${M.AES.blocks} blocos, o último com preenchimento.</p>
      <p>A criptografia pode ser feita em uma linha de comando, com software como o AES Crypt ou com ferramentas web. Com o OpenSSL (a chave é derivada da senha informada):</p>
      ${pre([M.OSSL_ENC, M.OSSL_DEC])}`,
    cam: { target: [ST.aes, 2.0, 0], az: -4, el: 10, dist: 46 }, lit: 'aeskey', look: {}, scene: 'aes',
    fig: "Três blocos, uma chave",
  },
  {
    kicker: '5.4', title: "Criptografia assimétrica", sub: "uma chave pública e uma chave privada",
    body: `
      <p class="lede">A criptografia assimétrica permite que as pessoas se comuniquem com segurança <b>sem combinar antes uma chave secreta compartilhada</b>.</p>
      <p>Cada entidade que vai receber dados gera primeiro um <b>par de chaves</b>: cadeias binárias de mesmo comprimento, geradas juntas, cada uma o inverso matemático da outra. Qualquer das chaves pode criptografar, mas só a outra chave do par pode descriptografar.</p>
      <p>Uma chave é a <b>chave pública</b>, divulgada para que qualquer pessoa a veja e use. A outra, a <b>chave privada</b>, precisa ser guardada com segurança. Se ela for exposta, compartilhada, roubada, corrompida ou comprometida, o par deve ser apagado e um novo gerado: a segurança repousa na chave privada.</p>
      <p>Para enviar informações com segurança, o remetente criptografa com a <b>chave pública do destinatário</b>. Só o destinatário, que tem a chave privada correspondente, consegue descriptografar. Na figura, um espião também tem a chave pública, e isso não ajuda.</p>
      <p>Os algoritmos assimétricos comuns são o <b>RSA</b> e a <b>criptografia de curvas elípticas (ECC)</b>, usados em assinaturas digitais e certificados digitais, entre outras coisas. Com o OpenSSL: gerar um par RSA de 2048 bits, extrair a chave pública, criptografar com ela e descriptografar com a chave privada:</p>
      ${pre(M.OSSL_RSA)}`,
    cam: { target: [ST.pair + 0.6, 1.8, 0.8], az: -4, el: 18, dist: 54 }, lit: 'privkey', look: {}, scene: 'pair',
    fig: "Trancado com a chave pública, aberto com a privada",
  },
  {
    kicker: '5.4', title: "Comprimento da chave", sub: "cada bit dobra o espaço de chaves",
    body: `
      <p class="lede">Chaves mais longas dão espaços de chaves maiores. Uma chave de <i>n</i> bits tem um espaço de chaves de 2<sup><i>n</i></sup>.</p>
      <p>Um adversário que chuta ao acaso encontra a chave, em média, depois de 2<sup><i>n</i></sup>/2 = 2<sup><i>n</i>−1</sup> tentativas: metade do espaço de chaves. Na figura, cada cubo é uma chave possível; cada bit a mais dobra o bloco, e a busca (azul) chega à chave certa (vermelho) na metade do caminho.</p>
      ${tbl(["bits <i>n</i>", "chaves 2<sup><i>n</i></sup>", "tentativas em média 2<sup><i>n</i>−1</sup>"], keyRows)}
      <p>Para o AES, 2<sup>${M.AES.keys[0]}</sup> ≈ ${M.sci(M.keyspace(M.AES.keys[0]))} e 2<sup>${M.AES.keys[2]}</sup> ≈ ${M.sci(M.keyspace(M.AES.keys[2]))}.</p>
      <p>Chaves mais longas são mais seguras, mas levam mais tempo para criptografar e descriptografar. Os computadores ficam cada vez mais rápidos em adivinhar, então os comprimentos de chave recomendados são aumentados de tempos em tempos.</p>
      <p>Os comprimentos de chave só se comparam <b>dentro de um mesmo algoritmo</b>: uma chave AES de 256 bits é mais segura que uma chave AES de 128 bits, e uma chave RSA de 4096 bits é mais segura que uma de 2048 bits, mas uma chave RSA e uma chave AES não podem ser comparadas pelo comprimento.</p>`,
    cam: { target: [ST.keys + 1.4, 2.6, 0], az: -8, el: 18, dist: 40 }, lit: 'space', look: {}, scene: 'keys',
    fig: "Um espaço de chaves, dobrando",
  },
  {
    kicker: '5.5', title: "Seguro por design; sanitização da entrada", sub: "embutir a segurança desde o início e limpar o que os usuários digitam",
    body: `
      <p class="lede">O <b>Secure by design</b> (seguro por design) é uma iniciativa que pede às empresas que incorporem a segurança a todas as fases do desenvolvimento de um produto, inclusive o projeto: a segurança como princípio de design, não apenas como recurso técnico.</p>
      <p>Seus três princípios: as empresas devem <b>assumir a responsabilidade pelos resultados de segurança dos clientes</b>, criando produtos que atendam às necessidades de segurança deles; <b>adotar transparência e responsabilização radicais</b>, compartilhando rapidamente notícias e atualizações de segurança; e <b>construir estrutura organizacional e liderança</b> com postura de segurança em primeiro lugar.</p>
      <p>Isso inclui o <b>secure by default</b> (seguro por padrão): recursos de segurança ativados de fábrica, de modo que software e dispositivos sejam seguros de usar sem que o usuário precise ligar nada.</p>
      <p>Quando uma aplicação processa uma entrada, costuma envolvê-la em <b>caracteres de controle</b> especiais: a aspa simples, a aspa dupla e o ponto e vírgula. Um programa deve passar a entrada por uma função que verifique se ela atende aos critérios esperados e não contém caracteres de controle. A função pode <b>sanitizar</b> a entrada, removendo caracteres potencialmente maliciosos, ou dar um erro ao usuário e pedir outra entrada. Isso protege contra injeção de SQL, XSS e travessia de diretório.</p>
      ${tbl(['typed', "depois de sanitizar", 'result'], M.SAN_IN.map((s, k) => [c(s), c(M.SAN_OUT[k]), k === 2 ? "mostrado como texto, sem script" : rowsN(M.SAN_ROWS[k])]))}`,
    cam: { target: [ST.san - 0.6, 1.8, 0.4], az: -4, el: 14, dist: 44 }, lit: 'sanitizer', look: {}, scene: 'san',
    fig: "Caracteres de controle removidos",
  },
  {
    kicker: '5.6', title: "Detecção de ataques a dados", sub: "registro de atividades (accounting), honeypots e DLP",
    body: `
      <p class="lede">Os dispositivos rastreiam e registram quando os dados são acessados e por quem. Registrar e monitorar a atividade dos usuários é o <b>accounting</b> (rastreamento de atividades).</p>
      <p>A análise desses logs pode revelar um adversário tentando acessar, copiar, mover ou apagar dados. Atividade suspeita inclui acessar arquivos que normalmente não são acessados, acessar arquivos fora dos padrões normais de um usuário (hora do dia, local, tipo de dispositivo) e tentar apagar ou copiar arquivos sensíveis. No log hipotético da figura:</p>
      ${pre(M.ACCESS.map(M.accessLine), { r: M.ACCESS.map((r, i) => (r[0] >= '20' ? i : -1)).filter(i => i >= 0) })}
      <p>Um <b>honeypot</b> é um arquivo que parece valioso (números de cartão, PII, senhas), mas guarda dados falsos. Não há motivo legítimo para abri-lo, então qualquer acesso é um indicador de atividade maliciosa e dispara um alerta: aqui, a linha ${M.ALERT_AT + 1}, ${c(M.HONEY)}.</p>
      <p>Escolher controles de detecção pesa o <b>custo</b> (honeypots e verificações de hash são baratos; os serviços de terceiros de <b>prevenção contra perda de dados (DLP)</b> monitoram o acesso, o uso e a transmissão de dados em toda a organização, com força, mas a um custo maior), a <b>sensibilidade ou criticidade</b> dos dados (alvos mais prováveis merecem monitoramento mais próximo) e a sua <b>classificação</b> (dados privados, educacionais, de saúde ou financeiros costumam ter requisitos legais de monitoramento).</p>
      <p>O momento importa. As ferramentas de DLP, os honeypots e a análise automatizada de logs em tempo real alertam <b>enquanto</b> o ataque acontece; a análise de logs precisa de automação para acompanhar. A análise retrospectiva de logs e as verificações de hash encontram os ataques <b>depois</b> que acontecem. Todos podem falhar: um hash só detecta dados alterados, não dados vistos ou roubados sem alteração, e um honeypot não pega um adversário que nunca toca nele.</p>`,
    cam: { target: [ST.honey - 0.8, 2.2, 0], az: -4, el: 10, dist: 54 }, lit: 'honeyfile', look: {}, scene: 'honey',
    fig: "Um honeypot aberto à meia-noite",
  },
  {
    kicker: '5.6', title: "Verificando o hash de um arquivo", sub: "um resumo diferente significa um arquivo alterado",
    body: `
      <p class="lede">As funções de hash criptográficas são <b>repetíveis</b>: a mesma entrada sempre dá a mesma saída. Assim, um arquivo pode ter o hash calculado, o resumo (digest) anotado e o hash calculado de novo mais tarde. Se os dois resumos forem diferentes, o arquivo foi alterado nesse meio-tempo.</p>
      <p>Na figura, um ${c(M.HFILE.name)} hipotético diz “${esc(M.HFILE.before)}”. Seu resumo SHA-256 é registrado:</p>
      ${pre([M.H_BEFORE.slice(0, 32), M.H_BEFORE.slice(32)], { b: [0, 1] })}
      <p>Alguém muda um caractere, de $1,200 para $9,200. Calculando o hash de novo:</p>
      ${pre([M.H_AFTER.slice(0, 32), M.H_AFTER.slice(32)], { r: [0, 1] })}
      <p>Os resumos têm em comum apenas ${M.H_SAME} dos 64 dígitos hexadecimais na mesma posição: o arquivo foi alterado.</p>
      <p>Os hashes podem ser calculados na linha de comando, em um site ou com software especializado:</p>
      ${tbl(['shell', 'command'], M.HASH_CMDS.map(([sh, cmd]) => [sh, c(cmd)]))}`,
    cam: { target: [ST.hash + 0.4, 2.4, 0], az: -4, el: 8, dist: 46 }, lit: 'digests', look: {}, scene: 'hash',
    fig: "Um caractere mudou, o resumo mudou",
  },
  {
    kicker: '5.6', title: "Lendo o log de um servidor web", sub: "cada ataque a aplicações deixa sua marca",
    body: `
      <p class="lede">Os ataques a aplicações podem ser encontrados revisando os logs da aplicação e do servidor com as entradas dos usuários. O log da figura (hipotético, ${M.LOG.length} requisições) traz um de cada:</p>
      ${pre(M.LOG.map(M.logLine), { r: M.LOG_TAGS.map((t, i) => (t ? i : -1)).filter(i => i >= 0) })}
      ${tbl(['attack', 'indicator', 'line'], M.INDICATORS.slice().reverse().map(([nm, , what]) => [nm, esc(what), flagged.filter(f => f[1] === nm).map(f => f[0]).join(', ')]))}
      <p><b>Injeção de SQL</b>: aspas simples ou duplas, uma condição booleana como ${c("OR 1=1")}, um traço duplo ${c('--')} (um comentário em SQL) ou palavras de controle do SQL (em maiúsculas) como WHERE, IN, FROM.</p>
      <p><b>XSS</b>: tags suspeitas na entrada do usuário, em particular ${c('<script>…</script>')}.</p>
      <p><b>Travessia de diretório</b>: requisições GET cujos caminhos incluem sequências de ${c('../')}.</p>
      <p><b>Estouro de buffer</b>: cadeias longas na URL, em um cookie, na string de consulta ou na requisição inteira. Aqui, um nome de usuário de ${n0(M.LONG)} bytes, sinalizado por ser maior que ${M.URL_MAX} bytes (um limite hipotético).</p>`,
    cam: { target: [ST.logs - 1.4, 2.4, 0], az: -2, el: 4, dist: 44 }, lit: 'weblog', look: {}, scene: 'logs',
    fig: "Um log de acesso, ataque por ataque",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  form: { text: "Um campo de entrada aberto: o usuário pode digitar quaisquer caracteres. Sem validação, todos chegam à consulta.", facts: s => [['typed', esc(M.sqliAt(at(s, 'sqli')).input)]] },
  query: { text: "A consulta que a aplicação monta: a entrada é colada entre duas aspas.", facts: s => [['query', c(M.query(M.sqliAt(at(s, 'sqli')).input))]] },
  users: { text: `A tabela users (${M.USERS.length} linhas hipotéticas). As linhas retornadas deslizam para a frente.`, facts: s => { const q = M.sqliAt(at(s, 'sqli')); return [['returned', `${q.rows.length} of ${M.USERS.length}`]]; } },
  drive6: { text: "Um disco de arquivos sem criptografia: quem conseguir chegar ao disco pode lê-los.", facts: () => M.FILES.map(([o, f]) => [o, f]) },
  acct: { text: "A conta comprometida. Seus privilégios decidem o que o adversário pode alcançar.", facts: s => { const f = M.filesAt(at(s, 'files')); return [['privileges', f.admin ? 'administrative' : 'standard'], ["arquivos acessíveis", M.reach(f.admin).filter(Boolean).length]]; } },
  site5: { text: "O site. Seu mural de comentários aceita o que for postado, sem validação.", facts: s => [["script armazenado", M.xssAt(at(s, 'xss')).stored ? 'yes' : 'no']] },
  adv5: { text: "O adversário monta o script e o faz chegar às vítimas, em um link ou em um comentário armazenado.", facts: () => [['script', c(M.XSS.script)]] },
  visitors: { text: "Os navegadores dos visitantes. O script roda aqui, com acesso ao que o navegador guarda.", facts: s => { const x = M.xssAt(at(s, 'xss')); return [['kind', x.stored ? "armazenado (Tipo II)" : "refletido (Tipo I)"], ["executaram o script", x.run.filter(r => r > 0.5).length]]; } },
  buffer: { text: `O buffer: ${M.BUF.size} bytes, tamanho fixo.`, facts: s => [['written', `${Math.min(M.bufAt(at(s, 'buf')).shown.length, M.BUF.size)} de ${M.BUF.size} bytes`]] },
  adjacent: { text: "A memória logo depois do buffer, com outros dados dos quais o programa depende. Um estouro a sobrescreve.", facts: s => [['overwritten', `${Math.max(0, M.bufAt(at(s, 'buf')).shown.length - M.BUF.size)} bytes`]] },
  bufin: { text: "A entrada. Uma verificação de limites compara o comprimento dela com o do buffer antes de gravá-la.", facts: s => { const b = M.bufAt(at(s, 'buf')); return [['length', b.input.length], ['buffer', M.BUF.size]]; } },
  tree: { text: "O sistema de arquivos do servidor, a partir da raiz.", facts: () => [['images', c(M.BASE)], ['target', c(M.WALK_BAD.at(-1))]] },
  webroot: { text: "A raiz web: a única parte do sistema de arquivos que o site deve servir.", facts: () => [["raiz web", c(M.BASE.split('/').slice(0, 3).join('/'))]] },
  req: { text: "O caminho requisitado, seguido um segmento por vez. Cada .. sobe um diretório.", facts: s => { const v = M.travAt(at(s, 'trav')); return [['request', c(v.bad ? M.REQ_BAD : M.REQ_OK)], ["resolve em", c(v.path.at(-1))]]; } },
  conf: { text: "Confidencialidade perdida: o arquivo é lido por alguém não autorizado.", facts: () => [['file', M.CIA[0][2]]] },
  integ: { text: "Integridade perdida: o arquivo é alterado em relação ao estado original.", facts: () => [['file', M.CIA[1][2]]] },
  avail: { text: "Disponibilidade perdida: o arquivo é destruído ou criptografado para que outros não possam usá-lo.", facts: () => [['file', M.CIA[2][2]]] },
  rest: { text: "Dados em repouso: armazenados em um disco. Proteja o disco; criptografe os dados.", facts: () => [["proteger com", M.STATES[0][2]]] },
  transit: { text: "Dados em trânsito: enviados de um dispositivo para outro. Proteja o meio; criptografe os dados.", facts: () => [["proteger com", M.STATES[1][2]]] },
  use: { text: "Dados em uso: processados por um software ou por uma pessoa. Precisam estar sem criptografia, então os controles de acesso os protegem.", facts: () => [["proteger com", M.STATES[2][2]]] },
  data: { text: "Os mesmos dados em cada estado; o cadeado é a criptografia deles.", facts: s => { const d = M.statesAt(at(s, 'states')); return [['state', d.open > 0.5 ? "em uso" : d.go2 > 0.01 ? "em trânsito" : "em repouso"]]; } },
  recordbox: { text: "Um registro hipotético de cliente.", facts: () => M.FIELDS.map(([f, k]) => [f, k]) },
  binPII: { text: "Informações de identificação pessoal: dados que identificam alguém.", facts: () => [['rule', M.LAWS.PII[1]]] },
  binPHI: { text: "Informações de saúde protegidas: saúde, tratamento e pagamento de cuidados.", facts: () => [['rule', M.LAWS.PHI[1]]] },
  binPCI: { text: "Informações de cartão de pagamento: o necessário para processar um pagamento com cartão.", facts: () => [['rule', M.LAWS.PCI[1]]] },
  people: { text: "Os sujeitos, cada um com um papel atribuído (hipotético).", facts: () => M.PEOPLE.map(([n, r]) => [n, r]) },
  rbac: { text: "A verificação de papel: contadores podem usar o software de folha de pagamento; engenheiros, os arquivos de projeto.", facts: () => M.OBJECTS.map(([o, r]) => [o, `${r}s`]) },
  rubac: { text: `Uma regra em camada por cima: sem acesso à folha de pagamento fora do horário ${hours} local, seja qual for o papel.`, facts: s => { const h = M.modelsAt(at(s, 'models')).h; return [["horário local", M.clock(h)], ['rule', M.inHours(h) ? 'open' : 'closed']]; } },
  objs: { text: "Os objetos protegidos.", facts: () => M.OBJECTS.map(([o, r]) => [o, `role: ${r}`]) },
  levels: { text: "Níveis de classificação, de Não classificado até Ultrassecreto, atribuídos por um administrador.", facts: () => M.LEVELS.map((l, i) => [i + 1, l]) },
  subject: { text: `O sujeito, com autorização para ${M.LEVELS[M.SUBJ]}.`, facts: () => [["pode ler", M.LEVELS.filter((l, i) => M.blp('read', M.SUBJ, i)).join(', ')], ["pode escrever", M.LEVELS.filter((l, i) => M.blp('write', M.SUBJ, i)).join(', ')]] },
  op: { text: "Uma operação por vez: a informação descendo até o sujeito (leitura) ou subindo a partir dele (escrita).", facts: s => { const b = M.blpAt(at(s, 'blp')); return [['operation', `${b.op[0]} ${M.LEVELS[b.op[1]]}`], ['result', b.ok ? 'allowed' : 'refused']]; } },
  bits9: { text: "Nove bits de permissão: r w x para o dono, o grupo e os outros. Cada grupo soma um dígito octal (4 + 2 + 1).", facts: s => { const p = M.permsAt(at(s, 'perms'), false); return [['permissions', c(M.rwx(p.mode))], ['octal', M.octal(p.mode)]]; } },
  term: { text: "O terminal: o comando chmod e o ls -l mostrando o resultado.", facts: s => { const p = M.permsAt(at(s, 'perms'), true); return [['command', c(p.cmd)], ["ls -l", c(M.rwx(p.mode))]]; } },
  plain: { text: `O texto simples, ${M.AES.len} bytes, dividido em blocos de ${M.AES.block} bytes; o último recebe preenchimento.`, facts: () => M.AES.chunks.map((ch, i) => [`block ${i + 1}`, esc(ch)]) },
  aesenc: { text: "Criptografia AES: cada bloco de texto simples e a chave entram, um bloco de texto cifrado sai.", facts: () => [['block', `${M.AES.bits} bits`], ['command', c(M.OSSL_ENC)]] },
  aesdec: { text: "A descriptografia AES com a mesma chave devolve o texto simples.", facts: () => [['command', c(M.OSSL_DEC)]] },
  aeskey: { text: "A única chave que as duas máquinas usam: criptografia simétrica.", facts: () => [["comprimentos de chave", M.AES.keys.join(', ') + ' bits']] },
  sender: { text: "O remetente criptografa com a chave pública do destinatário.", facts: () => [['uses', "chave pública do destinatário"]] },
  receiver: { text: "O destinatário gera o par de chaves, divulga a chave pública e guarda a chave privada.", facts: () => [['command', c(M.OSSL_RSA[0])]] },
  eve: { text: "Um espião também pode ter a chave pública. Ele não consegue descriptografar o que ela criptografou.", facts: () => [["consegue descriptografar", 'no']] },
  pubkey: { text: "A chave pública: divulgada para que qualquer pessoa criptografe com ela.", facts: () => [['shared', "com todos"]] },
  privkey: { text: "A chave privada: guardada com segurança. Se for exposta, o par é apagado e um novo é gerado.", facts: () => [['shared', "com ninguém"]] },
  msg5: { text: "A mensagem: texto cifrado depois de trancada com a chave pública.", facts: s => [['state', M.pairAt(at(s, 'pair')).open > 0.5 ? 'decrypted' : M.pairAt(at(s, 'pair')).lock > 0.5 ? 'encrypted' : 'plaintext']] },
  space: { text: "O espaço de chaves: um cubo para cada chave possível. Os cubos azuis já foram tentados; o vermelho é a chave.", facts: s => { const n = M.keysAt(at(s, 'keys')).n; return [['bits', n], ['keys', M.keyspace(n)], ["tentativas em média", M.avgGuess(n)]]; } },
  sanin: { text: "A entrada como foi digitada. Os caracteres de controle estão em vermelho.", facts: s => [['input', c(M.SAN_IN[M.sanAt(at(s, 'san')).k])]] },
  sanitizer: { text: "Uma função de verificação: ela remove os caracteres potencialmente maliciosos antes de a entrada ser usada.", facts: () => [['removes', [...M.CONTROL, ...M.TAGS].map(c).join(' ')]] },
  sanout: { text: "O que a aplicação realmente usa.", facts: s => { const k = M.sanAt(at(s, 'san')).k; return [['output', c(M.SAN_OUT[k])]]; } },
  acclog: { text: "O log de acesso do compartilhamento de arquivos: accounting. As linhas vermelhas fogem dos padrões normais.", facts: () => M.ACCESS.map(r => [r[0], `${r[1]} ${r[2]} ${r[3]}`]) },
  share: { text: "O compartilhamento de arquivos (hipotético).", facts: () => [['files', M.SHARE.length]] },
  honeyfile: { text: "Um honeypot: parece valioso, mas seus dados são falsos, então ninguém tem motivo para abri-lo.", facts: s => [['alert', M.honeyAt(at(s, 'honey')).alarm > 0.5 ? `aberto por ${M.ACCESS[M.ALERT_AT][1]}` : "nenhum ainda"]] },
  hfile: { text: "O arquivo sendo verificado.", facts: () => [['before', esc(M.HFILE.before)], ['after', esc(M.HFILE.after)]] },
  hasher5: { text: "SHA-256: repetível, então um arquivo inalterado sempre dá o resumo registrado.", facts: () => [['digest', "256 bits, 64 dígitos hexadecimais"]] },
  digests: { text: "O resumo registrado e o novo. Os dígitos vermelhos são diferentes.", facts: () => [['recorded', c(M.H_BEFORE.slice(0, 16) + '…')], ['now', c(M.H_AFTER.slice(0, 16) + '…')], ["dígitos iguais", `${M.H_SAME} de 64`]] },
  weblog: { text: "O log de acesso de um servidor web (hipotético). As linhas com indicador de ataque ficam vermelhas.", facts: () => flagged.map(([n, t]) => [`line ${n}`, t]) },
  scanner: { text: "A verificação: cada linha é testada contra o indicador de cada ataque.", facts: () => M.INDICATORS.map(([nm, , w]) => [nm, esc(w)]) },
};
