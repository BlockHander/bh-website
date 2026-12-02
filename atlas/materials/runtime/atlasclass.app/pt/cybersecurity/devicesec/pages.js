// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and every digest comes from model.js. Every person, password, device, address and log
// is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${esc(s)}</code>`;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const n0 = v => v.toLocaleString('en-US');
const [T0a, T0b] = M.TRY0;
const D5 = M.DIG5, h5 = M.HASH_BITS;
const rule = r => `${String(r[0]).padEnd(5)} ${String(r[1]).padEnd(3)} ${String(r[2]).padEnd(3)} port ${String(r[3]).padEnd(3)} ${String(r[4]).padEnd(11)} # ${r[5]}`;
const pk = p => `${p[0]} ${p[1]} port ${p[2]} ${p[0] === 'IN' ? 'from' : 'to'} ${p[3]}`;
const ip = k => M.IP18.find(r => r.kind === k);
const [BF, SP, CS, UN] = ["adivinhação online (força bruta)", "password spraying", "credential stuffing", "login incomum"].map(ip);
const lineNo = e => M.LOG18.indexOf(e) + 1;
const linesOf = r => M.LOG18.filter(e => e.ip === r.ip).map(lineNo);
const span = a => `${a[0]}–${a[a.length - 1]}`;
const setRows = M.SETS.map(([nm, n]) => [nm, n, M.sci(n ** M.LEN12), M.human(M.secs(n ** M.LEN12))]);
const lenRows = M.LENS12.map(L => [L, M.sci(94 ** L), M.human(M.secs(94 ** L))]);
const fwRows = M.PKTS15.map((p, i) => [pk(p), `rule ${M.FW15[i] + 1}`, M.RULES15[M.FW15[i]][0]]);

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Proteção de dispositivos", sub: "malware, hash, autenticação e logs",
    body: `
      <p class="lede">Um dispositivo nunca precisa saber a sua senha. Ele só precisa saber qual é o <b>hash</b> da sua senha.</p>
      <p>Na figura (usuários hipotéticos), ${T0a.u} digita a senha dela. O dispositivo passa a senha por uma função de hash e compara o resultado com o hash guardado para ela: ${c(M.short(T0a.h))}. Eles coincidem, e o dispositivo desbloqueia.</p>
      <p>Aí alguém tenta “${esc(T0b.p)}”, com uma letra diferente. O hash dessa tentativa, ${c(M.short(T0b.h))}, não se parece em nada com o dela, então o login falha.</p>
      <p>Este capítulo é a Unidade 4 de AP Cybersecurity, <b>Proteção de dispositivos</b> (cerca de 23 aulas): os tipos de dispositivos e o malware que os ataca (4.1), como os dispositivos autenticam usuários e como os adversários atacam senhas (4.2), como os dispositivos são protegidos (4.3) e como os ataques a eles são detectados em logs (4.4).</p>
      <p>A prova é ponderada por habilidade, não por unidade: Analisar o Risco, Mitigar o Risco e Detectar Ataques, de 25 a 40% cada. Sua questão discursiva, uma Análise de Segurança de Dispositivos, usa as políticas, os logs e as regras de firewall desta unidade.</p>`,
    cam: { target: [ST.login + 0.6, 1.4, 0], az: -6, el: 18, dist: 40 }, lit: 'hasher0', look: {}, scene: 'login',
    fig: "Um login verificado pelo hash",
  },
  {
    kicker: '4.1', title: "Dispositivos computacionais", sub: "servidores, pessoais, portáteis, embarcados",
    body: `
      <p class="lede">Os dispositivos armazenam, processam e transmitem os dados digitais do mundo. O CED os divide em quatro tipos.</p>
      <p>Os <b>computadores servidores</b> fornecem um ou mais serviços a outros computadores (DNS, DHCP, FTP). Qualquer computador pode ser um servidor; em uma empresa, os servidores costumam ter mais capacidade de processamento e armazenamento que um computador pessoal.</p>
      <p>Os <b>computadores pessoais</b> são projetados para o trabalho ou o lazer de uma pessoa: edição de texto, design gráfico, navegação na web, mídia. Incluem os computadores desktop, laptops e notebooks.</p>
      <p>Os <b>computadores portáteis</b> (computadores móveis, dispositivos de informação) são menores e funcionam com bateria: tablets, smartphones e vestíveis como smartwatches.</p>
      <p>Os <b>computadores embarcados</b> fazem parte de uma máquina, com conjuntos de instruções específicos para seus componentes especializados. Tendem a ser mais lentos e baratos, com armazenamento mínimo. Os dispositivos do dia a dia com computadores embarcados costumam ser chamados de dispositivos da <b>Internet das Coisas (IoT)</b>: em carros, trens e aviões; em infraestrutura crítica (disjuntores em subestações, bombas em estações de tratamento de água); em equipamentos médicos (bombas de infusão, aparelhos de ressonância magnética, marca-passos, bombas de insulina); e em máquinas de lavar, cafeteiras e termostatos.</p>`,
    cam: { target: [ST.devices + 0.4, 1.0, 0], az: -6, el: 20, dist: 42 }, lit: 'kembedded', look: {}, scene: 'devices',
    fig: "Quatro tipos de dispositivo de computação",
  },
  {
    kicker: '4.1', title: "Malware", sub: "software malicioso, por aquilo que faz",
    body: `
      <p class="lede">O <b>malware</b> é um software malicioso que pode danificar ou destruir um dispositivo ou uma rede, ou permitir que um adversário acesse um dispositivo e seus dados. Costuma ser uma ferramenta dentro de um plano maior.</p>
      <p>A figura mostra a diferença entre os dois primeiros tipos. Um <b>vírus</b> precisa ser ativado por um usuário que executa ou abre um arquivo: o mesmo anexo chega a todos os ${M.NPC} computadores, mas só os ${M.infected(M.VIRUS_AT, M.RUN.malware)} cujos usuários o abrem são infectados. Um <b>worm</b> se espalha de um computador para outro <b>sem interação humana</b>: chega sozinho a todos os ${M.NPC}.</p>
      <p>Um <b>trojan</b> (cavalo de Troia) fica embutido em um software que parece inofensivo; um <b>trojan de acesso remoto (RAT)</b> dá ao adversário acesso remoto ao alvo. O <b>ransomware</b> criptografa os arquivos de um dispositivo e exige pagamento pela chave de descriptografia dentro de um prazo fixo. O <b>spyware</b> acompanha as ações do usuário e as informa ao adversário; um <b>keylogger</b> (software ou hardware) registra as teclas digitadas, das quais é possível extrair nomes de usuário e senhas.</p>
      <p>Uma <b>bomba lógica</b> só dispara quando condições definidas são cumpridas: uma data e hora, um tipo ou versão de sistema operacional, um conjunto de caracteres. Um <b>rootkit</b> entra no sistema operacional, controla quase todos os aspectos dele e pode se tornar invisível à detecção.</p>
      <p>A maior parte do malware é um arquivo ou um conjunto de arquivos. O <b>malware sem arquivo</b> (fileless) vive na RAM e usa programas legítimos já instalados no dispositivo.</p>`,
    cam: { target: [ST.malware, 0.4, 0], az: -4, el: 30, dist: 46 }, lit: 'worm', look: {}, scene: 'malware',
    fig: "Um worm se espalha; um vírus espera",
  },
  {
    kicker: '4.1', title: "Vulnerabilidades de dispositivos", sub: "como um dispositivo é invadido",
    body: `
      <p class="lede">Cada fraqueza abaixo permite que um adversário cause perda, dano, interrupção ou destruição.</p>
      <p><b>Software sem correção.</b> Os adversários desenvolvem exploits para vulnerabilidades conhecidas. Em um dispositivo sem correção, um exploit pode derrubar o sistema, vigiar o usuário, ligar uma webcam ou um microfone, ou assumir o controle e roubar ou destruir informações.</p>
      <p><b>Autenticação fraca.</b> Os adversários adivinham a senha de um usuário ou usam engenharia social para levá-lo a revelá-la.</p>
      <p><b>Sem senha de BIOS ou UEFI.</b> Um adversário pode iniciar em um modo especial (como o modo de recuperação) com privilégios mais altos, ou carregar o próprio sistema operacional de uma unidade externa e alterar ou criar perfis de usuário, inclusive trocando senhas.</p>
      <p><b>Autorun.</b> Um malware em uma unidade externa roda assim que a unidade é inserida, se o autorun estiver ativado: a unidade no fim do ciclo da figura.</p>
      <p><b>Portas abertas.</b> Os adversários podem usar portas abertas para se conectar a um dispositivo. Na figura (hipotética), as sondagens testam as portas ${list(M.PORTS.map(p => p[0]))}; só a ${M.OPEN_PORTS.join(', ')} (${M.PORTS.find(p => p[2])[1]}) está aberta, e é por ela que se entra.</p>
      <p><b>Sem firewall, ou com um mal configurado</b>, não é possível filtrar dados maliciosos enviados para atrapalhar ou tomar o controle de um dispositivo; <b>sem software antimalware</b>, o dispositivo fica mais aberto à instalação de malware.</p>`,
    cam: { target: [ST.weak - 1.2, 0.6, 0], az: -36, el: 24, dist: 42 }, lit: 'ports', look: {}, scene: 'weak',
    fig: "Sondando as portas; uma unidade com autorun",
  },
  {
    kicker: '4.1', title: "Risco das vulnerabilidades de dispositivos", sub: "alto, moderado, baixo",
    body: `
      <p class="lede">O risco das vulnerabilidades de dispositivos vem de acesso não autorizado ou de malware que permite a um adversário se passar por um usuário autorizado, controlar um dispositivo remotamente, criptografar seu disco para pedir resgate ou apagá-lo.</p>
      <p>O tamanho do risco depende da <b>criticidade</b> do dispositivo, dos serviços que ele presta e dos dados que armazena, combinada com a probabilidade de a vulnerabilidade ser explorada. Os três exemplos do CED, do alto ao baixo:</p>
      ${tbl(['risk', 'example', 'why'], [
        [M.RISKS[0][0], M.RISKS[0][1], "podem comprometer dados sensíveis ou operações críticas"],
        [M.RISKS[1][0], M.RISKS[1][1], "requisitos de autenticação fracos"],
        [M.RISKS[2][0], M.RISKS[2][1], "pouco impacto se exploradas"],
      ])}
      <p>Os riscos <b>altos</b> podem comprometer dados sensíveis ou operações críticas. Os riscos <b>moderados</b> surgem de requisitos de autenticação fracos ou de vulnerabilidades com menor probabilidade de exploração. Os riscos <b>baixos</b> são vulnerabilidades que teriam pouco impacto se fossem exploradas.</p>
      <p>Avaliar um dispositivo é documentar cada vulnerabilidade com sua probabilidade e sua gravidade, e depois mitigar primeiro as mais altas.</p>`,
    cam: { target: [ST.risk, 1.2, 0], az: -4, el: 16, dist: 38 }, lit: 'riskhigh', look: {}, scene: 'risk',
    fig: "Três vulnerabilidades, em ordem de risco",
  },
  {
    kicker: '4.2', title: "Funções de hash", sub: "qualquer entrada, um resumo de tamanho fixo",
    body: `
      <p class="lede">Uma <b>função de hash criptográfica</b> (uma função de resumo de mensagem) recebe dados binários de qualquer tamanho, processa-os por um conjunto fixo de instruções e produz uma cadeia binária de tamanho fixo: o <b>hash</b> (também chamado de checksum ou resumo da mensagem).</p>
      <p>Algumas conhecidas: MD5; SHA-1, SHA-256 e SHA-512 (Secure Hash Algorithm); NTHash; RIPEMD-160. A figura usa o SHA-256, cujo resumo tem sempre ${h5['SHA-256']} bits, escritos como ${M.hexLen(h5['SHA-256'])} dígitos hexadecimais.</p>
      ${tbl(['input', 'SHA-256'], M.INPUTS5.map((s, i) => [esc(s), c(M.short(D5[i], 16))]))}
      <p>Quatro propriedades: <b>repetível</b>, a mesma entrada sempre dá o mesmo hash (“${M.INPUTS5[0]}” nas duas vezes); <b>tamanho fixo</b>, ${M.hexLen(h5['SHA-256'])} dígitos para ${M.INPUTS5[0].length} caracteres ou ${M.INPUTS5[3].length}; <b>resistência à pré-imagem</b>, dado um hash, é inviável descobrir a entrada; <b>resistência a colisões</b>, é difícil achar duas entradas com o mesmo hash.</p>
      <p>Trocar uma letra, de “${M.INPUTS5[0]}” para “${M.INPUTS5[1]}”, muda ${M.DIFF5[1].length} dos ${M.hexLen(h5['SHA-256'])} dígitos (vermelhos na figura). Assim, um hash pode mostrar que os dados não foram alterados: qualquer mudança dá um resumo diferente.</p>`,
    cam: { target: [ST.hash + 0.2, 0.8, 0], az: -4, el: 16, dist: 48 }, lit: 'digest5', look: {}, scene: 'hash',
    fig: "Uma letra muda o resumo inteiro",
  },
  {
    kicker: '4.2', title: "Colisões", sub: "mais entradas do que saídas",
    body: `
      <p class="lede">Um hash de <i>n</i> bits tem 2<sup><i>n</i></sup> saídas possíveis. O número de entradas possíveis é infinito, então duas entradas diferentes inevitavelmente vão produzir o mesmo hash: uma <b>colisão</b>.</p>
      <p>A figura a deixa pequena o bastante para ser vista: um hash de brinquedo de ${M.TOY_BITS} bits (o primeiro dígito hexadecimal do SHA-256) tem só 2<sup>${M.TOY_BITS}</sup> = ${M.TOY_OUT} saídas. Jogue ${M.WORDS6.length} palavras e alguma saída terá de ser atingida duas vezes. Aqui isso acontece cedo: “${M.WORDS6[M.FIRST6]}”, a palavra ${M.FIRST6 + 1}, cai na saída ${M.BIN6[M.FIRST6]}, já ocupada por “${M.WORDS6[M.PARTNER6]}”.</p>
      <p>Um hash de verdade tem tantas saídas (2<sup>${h5['SHA-256']}</sup> no SHA-256) que achar uma colisão por tentativa é inalcançável. É isso que <b>resistente a colisões</b> significa: as colisões existem, mas são difíceis de encontrar.</p>
      <p>Os adversários tentam comprometer uma função de hash <b>forçando colisões</b>. Se existe um algoritmo eficiente para forçar uma colisão em uma função de hash, ela fica <b>obsoleta</b> (deprecated): deixa de ser usada em ambientes seguros. ${list(M.DEPRECATED)} estão obsoletos.</p>
      ${tbl(['hash', 'bits', 'outputs', ''], Object.entries(h5).map(([k, b]) => [k, b, `2<sup>${b}</sup>`, M.DEPRECATED.includes(k) ? 'deprecated' : '']))}`,
    cam: { target: [ST.collide, 1.4, 0], az: -4, el: 14, dist: 38 }, lit: 'balls6', look: {}, scene: 'collide',
    fig: "Dezessete palavras, dezesseis saídas",
  },
  {
    kicker: '4.2', title: "Armazenando senhas", sub: "com hash e com salt",
    body: `
      <p class="lede">Um serviço baseado em senha nunca deve armazenar senhas em texto simples: um adversário que chegasse ao diretório usuário:senha saberia de uma só vez a senha de todos os usuários.</p>
      <p>Em vez disso, cada senha tem o hash calculado e o <b>hash</b> é armazenado. No login, a senha digitada passa pelo hash e é comparada com o hash armazenado; se coincidirem, o usuário é autenticado (a figura de abertura).</p>
      <p>Os hashes são repetíveis, então dois usuários com a mesma senha teriam hashes idênticos no diretório. Na figura (hipotética), ${M.USERS7[0][0]} e ${M.USERS7[1][0]} escolheram “${M.PW7}”: ambos guardam ${c(M.short(M.PLAIN7[0]))}, e quebrar um quebra os dois.</p>
      <p>Para evitar isso, alguns bits aleatórios chamados <b>salt</b> entram no hash junto com a senha de cada usuário. O salt de cada usuário é único, então a mesma senha dá hashes diferentes:</p>
      ${tbl(['user', 'salt', "SHA-256(salt + senha)"], M.USERS7.map(([u, s], i) => [u, c(s), c(M.short(M.SALTED7[i], 16))]))}
      <p>O salt é guardado ao lado do hash; não é segredo. Sua função é tornar diferente o hash de cada usuário.</p>`,
    cam: { target: [ST.salt, 0.8, 0], az: -4, el: 18, dist: 52 }, lit: 'salt7', look: {}, scene: 'salt',
    fig: "Mesma senha, salt diferente",
  },
  {
    kicker: '4.2', title: "Ataques online e offline", sub: "no portal ou em um arquivo roubado",
    body: `
      <p class="lede">Se um adversário compromete a senha de um usuário legítimo e a organização não ativou a MFA nem outras proteções, o adversário pode agir com todo o acesso e todos os direitos desse usuário.</p>
      <p>Os ataques a senhas são <b>online</b> ou <b>offline</b>. Um ataque <b>online</b> tenta combinações usuário:senha em um portal de autenticação ativo. Um ataque <b>offline</b> capturou um banco de dados usuário:senha e executa o ataque contra ele no próprio computador do adversário, o que <b>contorna qualquer bloqueio de conta</b>.</p>
      <p>A figura tenta as mesmas ${M.GUESS8.length} senhas comuns (hipotéticas) das duas maneiras contra devon, cuja senha é a última delas. No portal, a conta é bloqueada após ${M.LOCK} tentativas inválidas, então a tentativa ${M.HIT8 + 1} nunca é feita. Offline, cada palpite tem o hash calculado e comparado com o hash roubado, nada interrompe a execução, e o palpite ${M.HIT8 + 1}, “${M.GUESS8[M.HIT8]}”, coincide.</p>
      <p>Os hashes não podem ser revertidos; uma ferramenta offline simplesmente calcula o hash de senhas candidatas até uma coincidir com o hash capturado, e essa senha então entra na conta real.</p>`,
    cam: { target: [ST.onoff + 0.6, 0.8, 0], az: -4, el: 22, dist: 48 }, lit: 'offline8', look: {}, scene: 'onoff',
    fig: "Um portal bloqueado; um hash roubado",
  },
  {
    kicker: '4.2', title: "Spraying e credential stuffing", sub: "ataques online que exploram hábitos",
    body: `
      <p class="lede">Muitos usuários definem senhas fáceis de adivinhar, e muitos reutilizam as mesmas senhas (ou variações) em todo lugar, apesar dos avisos para não fazer isso.</p>
      <p>O <b>password spraying</b> tenta uma senha comum contra muitas contas diferentes. Na figura (à esquerda, hipotética), “${M.SPRAY.pw}” é tentada uma vez em cada uma de ${M.SPRAY.users.length} contas e funciona em ${M.SPRAY.weak}. Uma tentativa por conta fica abaixo do limite de bloqueio de cada conta.</p>
      <p>Alguns serviços e dispositivos (switches, roteadores, dispositivos IoT) já saem de fábrica com um <b>usuário e senha administrativos padrão</b>. O <b>credential stuffing</b> tenta o acesso com credenciais padrão comuns ou com credenciais de contas que foram roubadas. Na figura (à direita), uma lista de pares padrão é testada em um ${M.STUFF.device}; ${c(M.STUFF.pairs[M.STUFF.works].join(':'))} nunca foi alterado.</p>
      <p>As credenciais roubadas vêm de vazamentos: quando o banco de usuários de uma organização é roubado, nomes de usuário, e-mails e senhas são vendidos ou publicados online, e os adversários costumam começar testando as credenciais vazadas de um alvo em outros serviços. A reutilização transforma um vazamento em muitos.</p>`,
    cam: { target: [ST.spray - 0.4, 0.6, 0], az: -4, el: 26, dist: 54 }, lit: 'spray9', look: {}, scene: 'spray',
    fig: "Uma senha, muitas contas; muitos pares, um roteador",
  },
  {
    kicker: '4.2', title: "Força bruta, dicionário e rainbow tables", sub: "ataques offline a hashes",
    body: `
      <p class="lede">Os ataques offline usam ferramentas automáticas de quebra de hash: calculam o hash de senhas possíveis e comparam cada um com um hash capturado.</p>
      <p>Um ataque de <b>força bruta</b> testa <b>todas</b> as senhas que um usuário poderia ter. Um PIN de ${M.PIN.digits} dígitos tem ${M.PIN.base}<sup>${M.PIN.digits}</sup> = ${n0(M.PIN_ALL)} possibilidades: no máximo ${n0(M.PIN_ALL)} tentativas, e ${n0(M.PIN_AVG)} em média. Um ataque de <b>dicionário</b> testa apenas uma <b>lista de senhas comuns</b>, bem menor, e encontra qualquer senha que esteja na lista.</p>
      <p>Um ataque de <b>rainbow table</b> calcula antecipadamente o hash de uma lista de senhas comuns em uma tabela com cada senha e seu hash, <b>ordenada por hash</b>. Um hash capturado é então simplesmente procurado na tabela. Na figura (hipotética), a tabela tem ${M.DICT10.length} senhas; de ${M.BREACH10.length} hashes capturados, ${M.FOUND10.length} são encontrados (${list(M.FOUND10.map(f => f.u))}). A senha longa e aleatória de ${M.BREACH10.find(b => !M.look10(b.h)).u} não está na tabela.</p>
      <p>O salt derrota a tabela. Com o salt ${c(M.SALT10)}, o hash de “monkey” vira ${c(M.short(M.SALTED10))}, que não está em nenhuma tabela pré-calculada: o adversário teria de refazer a tabela para cada salt.</p>`,
    cam: { target: [ST.crack - 1.6, 1.0, 0], az: -4, el: 12, dist: 44 }, lit: 'rainbow', look: {}, scene: 'crack',
    fig: "Uma busca em rainbow table",
  },
  {
    kicker: '4.2', title: "Fatores de autenticação", sub: "o que sabe, tem, é, onde está",
    body: `
      <p class="lede">Os <b>mecanismos de autenticação</b> são controles técnicos que verificam a identidade do usuário, para que só usuários autorizados acessem um sistema. A prova que o usuário apresenta é um <b>fator</b>.</p>
      ${tbl(['factor', "o que é", 'examples'], M.FACTORS.map(([k, w, e]) => [k, w, e]))}
      <p>Um <b>fator de conhecimento</b> precisa ser difícil de um adversário adivinhar, e isso pode torná-lo mais difícil de o usuário lembrar. Um <b>fator de posse</b> é um objeto exclusivo do usuário; quanto mais difícil de obter ou copiar, mais seguro. Os <b>fatores biométricos</b> medem o corpo (impressões digitais, impressões palmares, rosto, íris ou retina, voz) e são difíceis de duplicar porque são exclusivos de cada pessoa. Os <b>fatores de localização</b> usam sinais de Wi-Fi, GPS, configurações de fuso horário e endereços IP, com regras que permitem ou negam o acesso conforme o local.</p>
      <p>A <b>autenticação multifator (MFA)</b> usa mais de um fator. É mais segura que a autenticação de um só fator porque o usuário precisa apresentar pelo menos dois fatores distintos. Na figura, a porta só abre depois de uma senha (${M.FACTORS[M.MFA[0]][0]}) e de um código do celular do usuário (${M.FACTORS[M.MFA[1]][0]}): uma senha roubada sozinha não basta.</p>`,
    cam: { target: [ST.factors + 0.2, 1.0, 0], az: -4, el: 18, dist: 44 }, lit: 'mfa', look: {}, scene: 'factors',
    fig: "Quatro tipos de fator; dois para abrir",
  },
  {
    kicker: '4.2', title: "Configurações de login", sub: "complexidade, comprimento, idade, histórico, bloqueio",
    body: `
      <p class="lede">As configurações de login são definidas no dispositivo. Cada uma torna um ataque a senhas mais lento ou de vida mais curta.</p>
      <p><b>Complexidade</b>: uma nova senha deve incluir pelo menos um caractere de cada conjunto: maiúsculas (A–Z), minúsculas (a–z), dígitos (0–9) e os ${M.SPECIAL.length} caracteres especiais. Mais conjuntos significam mais possibilidades por caractere. Para ${M.LEN12} caracteres, e uma ferramenta offline a ${M.sci(M.RATE12)} tentativas por segundo (hipotético):</p>
      ${tbl(['sets', 'characters', `senhas de ${M.LEN12} caracteres`, "para tentar todas"], setRows)}
      <p><b>Comprimento mínimo</b>: cada caractere a mais multiplica as possibilidades de novo. Com todos os ${M.SETS[3][1]} caracteres:</p>
      ${tbl(['length', 'passwords', "para tentar todas"], lenRows)}
      <p>A <b>idade máxima da senha</b> exige uma troca a cada certo número de dias, muitas vezes ${M.LOCKOUT.age.join(' or ')}; isso pode barrar um adversário que tenha uma senha antiga, embora alguns padrões nacionais recomendem não forçar trocas, que ensinam padrões como PasswordFall2028. O <b>histórico de senhas</b> guarda os ${M.LOCKOUT.history.join('–')} hashes anteriores para que o usuário não reutilize nenhum. O <b>bloqueio</b> trava a conta por um período depois de ${M.LOCKOUT.after.join('–')} tentativas inválidas, o que impede um adversário de tentar adivinhar sem parar online.</p>`,
    cam: { target: [ST.settings + 0.2, 1.6, 0], az: -4, el: 8, dist: 40 }, lit: 'bars12', look: {}, scene: 'settings',
    fig: "Senhas possíveis, por conjuntos e por comprimento",
  },
  {
    kicker: '4.3', title: "Políticas de segurança de dispositivos", sub: "controles gerenciais",
    body: `
      <p class="lede">As políticas são <b>controles gerenciais</b>: regras escritas sobre como os dispositivos de uma organização são usados.</p>
      <p>Uma <b>política de uso aceitável</b> descreve o que os usuários podem, não podem ou devem fazer nos dispositivos da organização: bloquear sites ou tipos de site específicos (redes sociais, jogos), exigir que o software seja mantido atualizado, permitir dispositivos periféricos, proibir unidades ou mídias externas.</p>
      <p>Uma <b>política de senhas</b> define os requisitos das senhas: um comprimento mínimo ou máximo; um tempo mínimo ou máximo em que o usuário pode manter uma senha; a proibição de reutilizá-las; regras de construção (sem palavras de dicionário, requisitos de conjuntos de caracteres); e a sugestão de usar ferramentas seguras de gerenciamento de senhas em vez de anotá-las.</p>
      <p>Uma <b>política de instalação de software</b> diz que software, se algum, os usuários podem instalar, em geral com um processo para solicitar o software de que seu papel precisa: a proibição de instalar, um processo de solicitação, uma lista de software aprovado.</p>
      <p>A figura mostra uma de cada (hipotéticas). Uma política diz o que deve acontecer; controles técnicos, como as configurações de login e o firewall do host, são como o dispositivo a faz valer.</p>`,
    cam: { target: [ST.policy, 1.6, 0], az: -4, el: 8, dist: 54 }, lit: 'pol1', look: {}, scene: 'policy',
    fig: "Três políticas",
  },
  {
    kicker: '4.3', title: "Antimalware e atualizações", sub: "assinaturas, quarentena e correções",
    body: `
      <p class="lede">O <b>software antimalware</b> (às vezes chamado de antivírus) coloca em quarentena e remove o malware que pode corromper, espionar ou destruir um sistema.</p>
      <p>O malware contém indicadores que o tornam detectável, chamados de <b>assinaturas</b>. O software mantém um banco de dados de assinaturas de malware, varre periodicamente os arquivos do dispositivo e confere cada um com o banco; uma ocorrência é colocada em quarentena e removida. Na figura (hipotética), a assinatura é o hash SHA-256 de um arquivo: de ${M.FILES14.length} arquivos, ${M.BAD14.filter(Boolean).length} coincidem (${list(M.FILES14.filter((_, i) => M.BAD14[i]).map(f => c(f[0])))}) e vão para a quarentena.</p>
      <p>Quando se encontram vulnerabilidades em um sistema operacional ou software, o fornecedor as corrige e envia uma <b>atualização</b>; uma atualização pequena é um <b>patch</b>. Manter o sistema operacional e as aplicações na versão mais recente impede que os adversários aproveitem uma vulnerabilidade <b>conhecida</b>.</p>
      <p>À direita da figura, o mesmo exploit chega a dois laptops: um ainda na versão ${M.PATCH.old}, que ele domina, e outro corrigido para ${M.PATCH.fixed}, onde a brecha de que ele precisa não existe mais.</p>`,
    cam: { target: [ST.antimal - 0.6, 0.8, 0], az: -4, el: 20, dist: 58 }, lit: 'scanner', look: {}, scene: 'antimal',
    fig: "Uma varredura por assinaturas; um laptop corrigido e um sem correção",
  },
  {
    kicker: '4.3', title: "Firewalls de host", sub: "regras em ordem, vale a primeira que coincide",
    body: `
      <p class="lede">Um <b>firewall de host</b> permite ou nega o tráfego que entra ou sai de um único dispositivo, uma camada extra de segurança caso o host esteja em uma rede comprometida.</p>
      <p>É um software no dispositivo que segue um conjunto de regras, uma <b>ACL</b>, como um firewall de rede. As regras são aplicadas <b>em ordem, e a primeira regra que coincide</b> decide. As regras podem permitir ou negar por porta ou endereço IP de origem ou de destino, serviço, protocolo ou aplicação. O laptop da figura (hipotético, ${M.HOST15}):</p>
      ${pre(M.RULES15.map((r, i) => `${i + 1}  ${rule(r)}`))}
      ${tbl(['packet', "primeira correspondência", 'result'], fwRows)}
      <p>O pacote SSH de ${M.PKTS15[2][3]} não é barrado pela regra 2, com a qual não coincide; ele passa direto para a negação padrão. Um firewall de host também pode bloquear o tráfego de <b>saída</b>: a regra 1 barra o FTP de saída, então um adversário com acesso remoto não consegue usar o FTP para exfiltrar um arquivo para o servidor dele.</p>
      <p>Os firewalls de host devem sempre bloquear as portas e os serviços de que um dispositivo não precisa.</p>`,
    cam: { target: [ST.fw, 0.8, 0], az: -4, el: 18, dist: 50 }, lit: 'acl', look: {}, scene: 'fw',
    fig: "Uma ACL lida de cima para baixo",
  },
  {
    kicker: '4.4', title: "Indicadores de comprometimento", sub: "o que os logs e os arquivos revelam",
    body: `
      <p class="lede">Os sistemas computacionais registram em log os processos e configurações do sistema, as tentativas de login, as tentativas de download de arquivos e as ações dos usuários. Os logs podem ser usados para reconstituir as circunstâncias que levaram a um incidente e que ocorreram durante ele.</p>
      <p>Um <b>indicador de comprometimento (IoC)</b> é uma evidência de que um adversário comprometeu um dispositivo ou uma rede. Os <b>logs de autenticação</b> registram cada tentativa de login, então sua análise pode revelar tentativas de ataque. A figura mostra um exemplo de cada tipo (hipotético):</p>
      <p><b>IoCs baseados em host</b>, encontrados em logs e configurações: arquivos incomuns criados ou modificados, processos ou serviços inesperados, alterações não autorizadas nas configurações, instalação ou atualização de software não autorizada.</p>
      <p><b>IoCs baseados em arquivo</b>, encontrados em arquivos, em geral executáveis: um arquivo cujo hash coincide com um malware conhecido (aqui ${c(M.IOC_FILE.name)}, ${c(M.short(M.IOC_FILE.hash, 16))}), nomes de arquivo que se sabe serem criados por certos malwares, caminhos de arquivo associados a atividade maliciosa.</p>
      <p><b>IoCs baseados em comportamento</b>, encontrados em logs de autenticação e de acesso: várias tentativas de login fracassadas, horários ou locais de login incomuns, tentativas não autorizadas de acessar dados sensíveis, tentativas de elevar privilégios.</p>`,
    cam: { target: [ST.ioc, 1.4, 0], az: -4, el: 8, dist: 54 }, lit: 'ioc_file', look: {}, scene: 'ioc',
    fig: "Indicadores de host, de arquivo e de comportamento",
  },
  {
    kicker: '4.4', title: "Escolhendo um método de detecção", sub: "desempenho, custo, criticidade",
    body: `
      <p class="lede">As ferramentas de detecção usam a memória e a capacidade de processamento de um dispositivo, então escolher uma pesa o <b>desempenho</b>, o <b>custo</b> e a <b>sensibilidade ou criticidade</b> do dispositivo.</p>
      <p>As ferramentas <b>baseadas em anomalias</b> usam mais recursos que as <b>baseadas em assinaturas</b>. Na figura (unidades hipotéticas), uma ferramenta de assinaturas precisa de ${M.TOOLS17.signature} e uma de anomalias, de ${M.TOOLS17.anomaly}: o servidor e o laptop podem rodar qualquer uma, o celular só a de assinaturas, e o termostato nenhuma das duas, como em muitos dispositivos embarcados.</p>
      <p><b>Custo</b>: licenças de software para cada dispositivo a ser monitorado. Algumas organizações compram <b>detecção e resposta em endpoints (EDR)</b> de um terceiro: é caro, mas é uma abordagem unificada para os dispositivos da organização, em geral com uma plataforma centralizada de alertas.</p>
      <p><b>Criticidade</b>: dispositivos que guardam dados sensíveis ou prestam serviços críticos são alvos mais prováveis e se beneficiam de um modelo <b>híbrido</b>, com os dois métodos, quando possível: o servidor da figura.</p>
      <p>Avaliando o impacto de um método: a detecção por assinaturas é <b>mais rápida</b>, e ferramentas que consomem muitos recursos prejudicam o desempenho do dispositivo. A detecção por assinaturas tem uma <b>baixa taxa de falsos positivos</b>, mas é <b>mais fácil de os adversários contornarem</b>. E, pela <b>fase</b> do ataque, um adversário que está em um dispositivo já passou pelos controles físicos e de rede; detectá-lo e detê-lo ali ainda pode proteger dados sensíveis e serviços críticos.</p>`,
    cam: { target: [ST.choose, 1.4, 0], az: -4, el: 10, dist: 42 }, lit: 'ano17', look: {}, scene: 'choose',
    fig: "O que cada dispositivo consegue executar",
  },
  {
    kicker: '4.4', title: "Lendo um log de autenticação", sub: "cada ataque a senhas deixa um padrão",
    body: `
      <p class="lede">Os ataques online a senhas podem ser detectados nos logs de autenticação. Os ataques offline <b>não</b>: acontecem no computador do adversário.</p>
      <p>O log da figura (host hipotético plant-hmi, ${M.LOG18.length} linhas) traz um de cada padrão:</p>
      ${pre(M.LOG18.map((e, i) => `${String(i + 1).padStart(2)} ${M.logLine(e).replace('Nov 10 ', '').replace(' plant-hmi', '')}`), { r: M.LOG18.map((e, i) => (M.kindOf(e) === 'normal' ? -1 : i)).filter(i => i >= 0) })}
      <p><b>Um usuário, muitas senhas erradas</b>: linhas ${span(linesOf(BF))}, ${BF.fails} falhas para ${[...BF.users][0]} vindas de ${BF.ip} em ${BF.span} s, um ataque online a uma só conta.</p>
      <p><b>Password spraying</b>: muitos usuários tentando entrar com segundos de diferença a partir de um mesmo endereço IP (ou de IPs incomuns). Linhas ${span(linesOf(SP))}: ${SP.users.size} contas de ${SP.ip} em ${SP.span} s.</p>
      <p><b>Credential stuffing</b>: uma série de combinações usuário:senha padrão em rápida sucessão, muitas vezes do mesmo IP. Linhas ${span(linesOf(CS))}: ${list([...CS.users])} de ${CS.ip} em ${CS.span} s.</p>
      <p><b>Uma senha comprometida</b>: um usuário autorizado entrando de um local ou IP inesperado, ou em um horário incomum. Linha ${linesOf(UN)[0]}: ${[...UN.users][0]}, aceito às ${M.LOG18.find(e => e.ip === UN.ip).time} de ${UN.ip}. Se um banco de hashes usuário:senha é comprometido, toda senha nele deve ser tratada como insegura e todos os usuários obrigados a redefini-la.</p>`,
    cam: { target: [ST.authlog + 2.0, 0.6, 0], az: -2, el: 6, dist: 58 }, lit: 'log18', look: {}, scene: 'authlog',
    fig: "Um log de autenticação, ataque por ataque",
  },
];

const at = (s, k) => M.T(s, k);
const PW = 'hypothetical';
export const PLATES = {
  portal0: { text: "O login: um nome de usuário e a senha digitada para ele.", facts: s => { const l = M.loginAt(at(s, 'login')), t = M.TRY0[l.k]; return [['user', t.u], ['typed', esc(t.p)]]; } },
  hasher0: { text: "A função de hash (SHA-256): a senha entra, um resumo de tamanho fixo sai. O dispositivo nunca guarda a própria senha.", facts: s => { const t = M.TRY0[M.loginAt(at(s, 'login')).k]; return [['digest', c(M.short(t.h, 16))]]; } },
  table0: { text: `Os hashes armazenados, um por usuário (${PW} usuários). O resumo do que foi digitado é comparado com a linha desse usuário.`, facts: () => M.STORED0.map(([u, h]) => [u, c(M.short(h))]) },
  lock0: { text: "O dispositivo: só desbloqueia se os dois hashes coincidirem exatamente.", facts: s => { const l = M.loginAt(at(s, 'login')); return [['result', l.res > 0.5 ? (M.TRY0[l.k].ok ? "coincide: desbloqueado" : "não coincide: bloqueado") : 'comparing']]; } },
  kserver: { text: M.KINDS[0][2][0].toUpperCase() + M.KINDS[0][2].slice(1) + "; em geral com mais capacidade de processamento e armazenamento que um computador pessoal.", facts: () => [['kind', 'server']] },
  kpersonal: { text: "Projetado para uma pessoa: trabalho e lazer.", facts: () => [['kind', "computador pessoal"]] },
  khandheld: { text: "Menor que um computador pessoal e movido a bateria.", facts: () => [['kind', 'handheld']] },
  kembedded: { text: "Um computador que faz parte de uma máquina: mais lento, mais barato, armazenamento mínimo, um conjunto de instruções específico. Os do dia a dia são dispositivos IoT.", facts: () => [['kind', "embarcado (IoT)"]] },
  worm: { text: "Um worm se espalha de computador em computador sozinho, sem interação humana.", facts: s => [['infected', `${M.infected(M.WORM_AT, at(s, 'malware'))} of ${M.NPC}`], ["arquivos abertos", 0]] },
  virus: { text: "Um vírus precisa ser ativado por um usuário que executa ou abre um arquivo. O mesmo anexo chega a todos os computadores.", facts: s => [['infected', `${M.infected(M.VIRUS_AT, at(s, 'malware'))} of ${M.NPC}`], ["anexos recebidos", M.NPC]] },
  laptop3: { text: "Um laptop sem senha de BIOS/UEFI e com autorun ativado (hipotético).", facts: () => [['autorun', 'enabled']] },
  ports: { text: "Portas do laptop. As fechadas recusam uma sondagem; uma aberta deixa o adversário se conectar.", facts: () => M.PORTS.map(([p, nm, o]) => [`${p} ${nm}`, o ? 'open' : 'closed']) },
  probe: { text: "As sondagens do adversário, uma porta por vez.", facts: s => { const w = M.weakAt(at(s, 'weak')); return [['probing', w.k >= 0 && w.k < M.PORTS.length ? `port ${M.PORTS[w.k][0]}` : '—']]; } },
  usb: { text: "Uma unidade externa com malware. Com o autorun ativado, ele roda no instante em que a unidade é inserida.", facts: s => [['malware', M.weakAt(at(s, 'weak')).run ? 'running' : "ainda não"]] },
  riskhigh: { text: M.RISKS[0][1] + '.', facts: () => [['risk', 'high'], ['why', "dados sensíveis, operações críticas"]] },
  riskmod: { text: M.RISKS[1][1] + '.', facts: () => [['risk', 'moderate'], ['why', "autenticação fraca"]] },
  risklow: { text: M.RISKS[2][1] + '.', facts: () => [['risk', 'low'], ['why', "pouco impacto se exploradas"]] },
  inputs5: { text: "Entradas de qualquer tamanho.", facts: s => { const k = M.hashAt(at(s, 'hash')).k; return [['input', esc(M.INPUTS5[k])], ['characters', M.INPUTS5[k].length]]; } },
  hasher5: { text: "SHA-256: as mesmas instruções para toda entrada.", facts: () => [['output', `${M.HASH_BITS['SHA-256']} bits`]] },
  digest5: { text: "O resumo: sempre 64 dígitos hexadecimais. Os dígitos vermelhos diferem do resumo de “apple”.", facts: s => { const k = M.hashAt(at(s, 'hash')).k; return [["dígitos alterados", `${M.DIFF5[k].length} de 64`]]; } },
  bins6: { text: `As ${M.TOY_OUT} saídas de um hash de brinquedo de ${M.TOY_BITS} bits.`, facts: () => [['outputs', `2^${M.TOY_BITS} = ${M.TOY_OUT}`]] },
  balls6: { text: "Palavras jogadas na saída que seu hash indica. A primeira a cair em uma saída já ocupada é uma colisão (vermelho).", facts: s => { const n = M.collideAt(at(s, 'collide')); return [["palavras entraram", n], ["primeira colisão", n > M.FIRST6 ? `${M.WORDS6[M.FIRST6]} and ${M.WORDS6[M.PARTNER6]}` : "nenhum ainda"]]; } },
  salt7: { text: "Um salt aleatório único por usuário, com hash calculado junto com a senha.", facts: () => M.USERS7.map(([u, s]) => [u, c(s)]) },
  table7: { text: "O diretório armazenado. Sem salt, senhas iguais aparecem como hashes iguais (vermelho).", facts: s => { const st = M.saltAt(at(s, 'salt')); return [['salted', st.salted ? "sim: hashes diferentes" : "não: hashes iguais"]]; } },
  portal8: { text: `Um ataque online: tentativas em um portal de login ativo. A conta é bloqueada após ${M.LOCK} tentativas inválidas.`, facts: s => [['tried', `${M.triedOnline(at(s, 'onoff'))} of ${M.GUESS8.length}`], ['locked', M.triedOnline(at(s, 'onoff')) >= M.LOCK ? 'yes' : 'no']] },
  offline8: { text: "Um ataque offline: o hash roubado no computador do próprio adversário. Nada bloqueia; cada tentativa tem o hash calculado e comparado.", facts: () => [["hash roubado", c(M.short(M.HASH8))], ['match', `guess ${M.HIT8 + 1}`]] },
  spray9: { text: `Password spraying: uma senha comum (“${M.SPRAY.pw}”) contra muitas contas, uma vez em cada.`, facts: () => [['accounts', M.SPRAY.users.length], ["funcionou em", M.SPRAY.weak]] },
  stuff9: { text: "Credential stuffing: pares usuário:senha padrão (ou roubados) testados em um dispositivo.", facts: () => [['pairs', M.STUFF.pairs.length], ['worked', c(M.STUFF.pairs[M.STUFF.works].join(':'))]] },
  rainbow: { text: "Uma rainbow table: senhas comuns com hash calculado antecipadamente, ordenadas por hash para a busca ser rápida.", facts: () => [['passwords', M.DICT10.length]] },
  captured: { text: "Hashes capturados de um banco de dados invadido, procurados um por vez; o último tem salt.", facts: s => { const k = M.crackAt(at(s, 'crack')).k, b = M.BREACH10[k]; return [["olhando para cima", b ? b.u : "um hash com salt"], ['found', b ? (M.look10(b.h) ?? "não está na tabela") : "não está na tabela"]]; } },
  f_knowledge: { text: M.FACTORS[0][1] + ': ' + M.FACTORS[0][2] + '.', facts: () => [['factor', 'knowledge']] },
  f_possession: { text: M.FACTORS[1][1] + ': ' + M.FACTORS[1][2] + '.', facts: () => [['factor', 'possession']] },
  f_biometric: { text: M.FACTORS[2][1] + ': ' + M.FACTORS[2][2] + '.', facts: () => [['factor', 'biometric']] },
  f_location: { text: M.FACTORS[3][1] + ': ' + M.FACTORS[3][2] + '.', facts: () => [['factor', 'location']] },
  mfa: { text: "Autenticação multifator: a porta exige dois fatores distintos, uma senha e um código do celular.", facts: s => { const f = M.factorsAt(at(s, 'factors')); return [["fatores apresentados", (f.one > 0.5) + (f.two > 0.5)], ['door', f.open > 0.5 ? 'open' : 'shut']]; } },
  bars12: { text: `Quantas senhas de ${M.LEN12} caracteres existem à medida que se somam conjuntos de caracteres (altura: o número de dígitos dessa quantidade).`, facts: () => M.SETS.map(([nm, n]) => [nm, M.sci(n ** M.LEN12)]) },
  lens12: { text: "Quantas senhas existem à medida que o comprimento cresce, com os 94 caracteres.", facts: () => M.LENS12.map(L => [`${L} characters`, M.sci(94 ** L)]) },
  pol0: { text: "Uso aceitável: o que é permitido, proibido ou exigido nos dispositivos da organização.", facts: () => [['rules', M.POLICIES[0][1].length]] },
  pol1: { text: "Senha: comprimento, idade, reutilização, construção e gerenciadores de senhas.", facts: () => [['rules', M.POLICIES[1][1].length]] },
  pol2: { text: "Instalação de software: o que os usuários podem instalar e como pedir mais.", facts: () => [['rules', M.POLICIES[2][1].length]] },
  scanner: { text: "A varredura: a assinatura de cada arquivo (seu hash) comparada com o banco de dados.", facts: s => { const k = M.antimalAt(at(s, 'antimal')).k; return [['scanning', k >= 0 && k < M.FILES14.length ? c(M.FILES14[k][0]) : '—']]; } },
  sigdb: { text: "O banco de assinaturas: hashes de malware conhecido.", facts: () => M.SIG14.map((h, i) => [`${i + 1}`, c(M.short(h))]) },
  quar: { text: "Quarentena: os arquivos que coincidem são isolados e depois removidos.", facts: () => [['quarantined', M.BAD14.filter(Boolean).length]] },
  patch: { text: `O mesmo exploit contra a versão ${M.PATCH.old} (sem correção) e ${M.PATCH.fixed} (corrigida).`, facts: () => [['unpatched', "dominado"], ['patched', 'unaffected']] },
  acl: { text: "A ACL, lida de cima para baixo. A primeira regra que coincide com o pacote decide; a última nega todo o resto.", facts: s => { const k = M.fwAt(at(s, 'fw')).k; return [['packet', pk(M.PKTS15[k])], ["primeira correspondência", `regra ${M.FW15[k] + 1}: ${M.RULES15[M.FW15[k]][0]}`]]; } },
  hostfw: { text: `O firewall de host em volta de um laptop, ${M.HOST15}: ele filtra o tráfego de entrada e de saída.`, facts: () => [['host', M.HOST15]] },
  pkts15: { text: "Pacotes entrando e saindo. Os permitidos passam (azul); os negados param no firewall (vermelho).", facts: s => { const k = M.fwAt(at(s, 'fw')).k; return [['result', M.RULES15[M.FW15[k]][0]]]; } },
  ioc_host: { text: "Baseado em host: encontrado em logs e configurações.", facts: () => M.IOCS[0][3].map((l, i) => [`${i + 1}`, esc(l)]) },
  ioc_file: { text: "Baseado em arquivo: encontrado em arquivos, em geral executáveis.", facts: () => [['file', c(M.IOC_FILE.name)], ['hash', c(M.short(M.IOC_FILE.hash))], ["malware conhecido", M.KNOWN16.includes(M.IOC_FILE.hash) ? 'yes' : 'no']] },
  ioc_behavior: { text: "Baseado em comportamento: encontrado em logs de autenticação e de acesso.", facts: () => M.IOCS[2][3].map((l, i) => [`${i + 1}`, esc(l)]) },
  dev17: { text: "Quatro dispositivos e os recursos que cada um pode ceder a uma ferramenta de detecção (unidades hipotéticas).", facts: () => M.DEV17.map(([, nm, cap]) => [nm, cap]) },
  sig17: { text: `Uma ferramenta baseada em assinaturas: ${M.TOOLS17.signature} unidades. Mais rápida, poucos falsos positivos, mais fácil de contornar.`, facts: () => [["roda em", list(M.DEV17.filter(d => d[2] >= M.TOOLS17.signature).map(d => d[1]))]] },
  ano17: { text: `Uma ferramenta baseada em anomalias: ${M.TOOLS17.anomaly} unidades. Mais recursos, pega o que não tem assinatura.`, facts: () => [["roda em", list(M.DEV17.filter(d => d[2] >= M.TOOLS17.anomaly).map(d => d[1]))]] },
  log18: { text: "O log de autenticação, linha por linha. As linhas vermelhas pertencem a um padrão de ataque.", facts: s => { const n = M.authAt(at(s, 'authlog')).n, e = M.LOG18[Math.max(0, n - 1)]; return [['line', n], ['pattern', M.kindOf(e)]]; } },
  tally: { text: "Tentativas agrupadas por IP de origem: falhas, contas tentadas, segundos da primeira à última.", facts: () => M.IP18.filter(r => r.kind !== 'normal').map(r => [r.ip, (r.users.size > 1 ? `${r.kind}: ${r.fails} falhas, ${r.users.size} contas` : `${r.kind}: ${r.fails} falhas, 1 conta`)]) },
};
