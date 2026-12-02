// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const per = 1000 / M.HZ_CHOICES[0], perMax = 1000 / M.HZ_CHOICES.at(-1);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "O que um sistema operacional faz", sub: "uma máquina, muitos programas, cada um certo de estar sozinho",
    body: `
      <p class="lede">Seu notebook tem um punhado de núcleos de processador, uma memória e um disco. Agora mesmo ele executa centenas de programas. Cada um é escrito como se tivesse a máquina inteira só para si.</p>
      <p>O <b>sistema operacional</b> torna isso verdade o bastante. Na figura (hipotética), três programas se revezam em uma CPU, uma fatia por vez, rápido o suficiente para que cada um pareça rodar o tempo todo. A memória é dividida em quadros: o kernel fica com ${M.MEM.kernel}, cada programa recebe ${M.MEM.each} só seus, e ${M.FREE_FRAMES} está livre. O programa que roda agora está em vermelho, e a memória dele também.</p>
      <p>Esse é o primeiro dos três trabalhos do sistema operacional, e as três partes deste livro:</p>
      <ul>
        <li><b>Virtualização.</b> Transformar uma CPU em muitas (processos e escalonamento, capítulos 2 e 3) e uma memória em muitas memórias privadas (memória virtual, capítulo 4).</li>
        <li><b>Concorrência.</b> Deixar muitas coisas acontecerem ao mesmo tempo sem corromper dados compartilhados: threads, travas, impasse (capítulo 5).</li>
        <li><b>Persistência.</b> Guardar dados com segurança em dispositivos que sobrevivem à falta de energia: discos, arquivos, recuperação após falhas (capítulo 6).</li>
      </ul>
      <p>O programa que faz tudo isso é o <b>kernel</b>: a parte do sistema operacional que roda com controle total do hardware. Este capítulo mostra como ele mantém esse controle sem atrapalhar.</p>`,
    cam: { target: [ST.share, 1.4, 0], az: -6, el: 30, dist: 38 }, lit: 'p_progs', look: {}, scene: 'sc_share',
    fig: "Três programas, uma máquina",
  },
  {
    kicker: "1.1 · Proteção", title: "Modo usuário e modo kernel", sub: "um bit na CPU decide o que o código pode fazer",
    body: `
      <p class="lede">Se qualquer programa pudesse fazer qualquer coisa, um programa com defeito poderia apagar o disco, ler a memória de outro programa ou simplesmente nunca devolver a CPU. Por isso o próprio hardware impõe uma linha.</p>
      <p>A CPU roda em um de dois <b>modos</b>. No <b>modo kernel</b>, qualquer instrução é permitida. No <b>modo usuário</b>, as <b>instruções privilegiadas</b> não são: elas poderiam</p>
      <ul>${M.PRIV.map(p => `<li>${p};</li>`).join('')}</ul>
      <p>Os processadores x86 têm ${M.RINGS} níveis de privilégio, os anéis 0 a ${M.RINGS - 1}; Linux, Windows e macOS usam só dois, o anel ${M.KRING} para o kernel e o anel ${M.URING} para os programas.</p>
      <p>Um programa em modo usuário que tenta uma instrução privilegiada não consegue executá-la. A CPU faz um <b>trap</b> para o kernel, e o kernel normalmente encerra o programa (no Linux, com um sinal como <code>SIGSEGV</code> ou <code>SIGILL</code>). Essa é a primeira metade da figura.</p>
      <p>A segunda metade é o caminho legal para baixo: o programa <b>pede</b> ao kernel com uma <b>chamada de sistema</b>. Ele só entra no kernel por um ponto de entrada que o kernel escolheu de antemão, o kernel confere o pedido e faz o trabalho em modo kernel, depois volta ao modo usuário. Um programa pode pedir qualquer coisa; sozinho, não pode fazer nada.</p>`,
    cam: { target: [ST.modes, 2.2, 0], az: -10, el: 18, dist: 43 }, lit: 'p_wall', look: {}, scene: 'sc_modes',
    fig: "Dois modos, uma porta",
  },
  {
    kicker: "1.2 · Chamadas de sistema", title: "Pedindo ao kernel", sub: "read(), passo a passo",
    body: `
      <p class="lede">Toda vez que um programa abre um arquivo, envia um pacote, inicia outro programa ou pergunta as horas, ele faz uma chamada de sistema. Aqui está uma, <code>read</code>, no Linux em uma CPU x86-64.</p>
      ${code(M.CODE.filter(Boolean))}
      <ol>${M.STEPS.map(s => `<li>${s[0].toUpperCase() + s.slice(1)}.</li>`).join('')}</ol>
      <p>O programa nunca cita um endereço dentro do kernel. Ele cita um <b>número</b>, e a <b>tabela de traps</b> do kernel (montada no boot, na memória do kernel) diz para onde vai a chamada de número ${M.READ_NO}. Alguns dos números do Linux x86-64:</p>
      ${tbl(["número da chamada", 'call'] , M.SYSCALLS.map(([n, c]) => [n, `<code>${c}</code>`]))}
      <p>O trap salva os registradores do programa para que o retorno possa restaurá-los exatamente. O tratador <b>confere todos os argumentos</b> (<code>fd</code> é um arquivo aberto deste processo? <code>buf</code> é memória que o processo possui?), porque quem chama pode ter defeito ou más intenções. O resultado volta em um registrador: aqui <code>n</code>, o número de bytes lidos, ${M.WANT} se o pedido inteiro foi atendido.</p>
      <p>Funções de biblioteca como <code>printf</code> ou <code>fopen</code> não são chamadas de sistema; são código comum que faz chamadas de sistema (<code>write</code>, <code>open</code>) quando precisa do kernel.</p>`,
    cam: { target: [ST.syscall - 1.4, 2.4, 0], az: -6, el: 16, dist: 46 }, lit: 'p_table', look: {}, scene: 'sc_syscall',
    fig: "Uma chamada de sistema",
  },
  {
    kicker: "1.3 · Interrupções", title: "Retomando a CPU", sub: "o timer e os dispositivos",
    body: `
      <p class="lede">Uma chamada de sistema é o programa escolhendo entrar no kernel. Mas um programa preso em um laço infinito nunca escolhe. Como o kernel consegue a CPU de volta?</p>
      <p>Com uma <b>interrupção de timer</b>. No boot, o kernel inicia um timer de hardware que interrompe a CPU em uma taxa fixa. Cada interrupção salva o que estava rodando e salta para o tratador do kernel, o que quer que o programa estivesse fazendo. O Linux é compilado com uma opção de ${M.HZ_CHOICES.join(', ').replace(/, (\d+)$/, ' or $1')} ticks por segundo, ou seja, um tick a cada ${per} ms até um a cada ${perMax} ms.</p>
      <p>Na figura, o timer roda a ${M.HZ} por segundo, um tick a cada ${M.TICK_MS} ms. O programa A tem uma fatia de tempo de ${M.QUANTUM_TICKS} ticks, ${M.QUANTUM_MS} ms. A cada tick o kernel roda por um instante, vê que A ainda tem tempo e volta para ele. No tick que encerra a fatia, o kernel <b>troca</b> para o programa B. Isso é <b>preempção</b>: um programa perde a CPU sem tê-la cedido.</p>
      <p>Os dispositivos também interrompem. Um disco que termina uma leitura, uma placa de rede que recebe um pacote, uma tecla pressionada: cada um gera uma interrupção, e o tratador do kernel acorda o programa que estava esperando.</p>
      ${tbl(["porta de entrada", "causado por", 'example'], [["chamada de sistema", "o programa, de propósito", "<code>read</code>, <code>fork</code>"], ["exceção (falha)", "o programa, por acidente", "divisão por zero, um endereço inválido"], ['interrupt', "o hardware, a qualquer momento", "o timer, um disco, um teclado"]])}
      <p>Essas três são as únicas entradas para o kernel. Entre elas, o kernel sempre recupera o controle.</p>`,
    cam: { target: [ST.timer, 1.8, 0], az: -2, el: 10, dist: 54 }, lit: 'p_ticks', look: {}, scene: 'sc_timer',
    fig: "Ticks do timer",
  },
  {
    kicker: "1.4 · Boot", title: "Do ligar da máquina até um shell", sub: "cada etapa carrega a seguinte",
    body: `
      <p class="lede">Quando a energia chega, a memória está vazia e não há kernel. Alguma coisa precisa carregá-lo.</p>
      ${tbl(['stage', "o que faz"], M.BOOT)}
      <p>O <b>firmware</b> fica em um chip da placa-mãe, então já está lá quando a máquina liga. Nos PCs modernos, é a <b>UEFI</b> (PCs mais antigos usavam BIOS). Ele verifica o hardware e encontra um <b>bootloader</b> no disco (o GRUB em muitos sistemas Linux), que carrega o <b>kernel</b> na memória e salta para ele.</p>
      <p>O kernel começa em modo kernel e prepara tudo de que as páginas seguintes dependem:</p>
      <ul>${M.KERNEL_DOES.map(k => `<li>${k};</li>`).join('')}</ul>
      <p>O primeiro processo, o <b>init</b>, recebe o ID de processo 1 (na maioria dos sistemas Linux de hoje é o <code>systemd</code>). É o primeiro código a rodar em modo usuário, e todo outro processo descende dele.</p>
      <p>A ordem importa. A tabela de traps e o timer são instalados <b>antes</b> de qualquer programa rodar, então, quando o código do usuário existe, o kernel já é dono de todos os caminhos de volta.</p>`,
    cam: { target: [ST.boot, 1.6, 0], az: -4, el: 20, dist: 62 }, lit: 'p_stages', look: {}, scene: 'sc_boot',
    fig: "A sequência de boot",
  },
  {
    kicker: "1.5 · Projeto do kernel", title: "Kernels monolíticos e microkernels", sub: "quanto deve ficar em modo kernel",
    body: `
      <p class="lede">Tudo o que roda em modo kernel pode derrubar ou comprometer a máquina inteira. Então, quanto deveria ficar lá?</p>
      <p>Um <b>kernel monolítico</b> coloca todos os serviços no espaço do kernel: ${M.MONO.join(', ')}. Um pedido entra no kernel uma vez e volta uma vez; lá dentro, os serviços chamam uns aos outros como funções comuns. É rápido, e é o que o Linux faz (ele pode carregar drivers como <b>módulos</b> durante a execução, mas eles continuam rodando em modo kernel).</p>
      <p>Um <b>microkernel</b> mantém só o mínimo em modo kernel (${M.MICRO_K.join(', ')}) e roda o resto, como ${M.MICRO_U.join(', ')}, como processos comuns de usuário que se comunicam trocando mensagens. Um driver que travou é só um processo que pode ser reiniciado. MINIX 3 e seL4 são microkernels; o kernel do seL4 tem uma prova verificada por máquina de que seu código corresponde à sua especificação.</p>
      <p>O custo são as travessias de fronteira. Na figura (um caminho simplificado), uma leitura de arquivo no kernel monolítico cruza a linha entre usuário e kernel ${M.CROSS_MONO} vezes. No microkernel são ${M.MESSAGES} mensagens (aplicativo para servidor de arquivos, servidor de arquivos para driver e de volta, servidor de arquivos para aplicativo), cada uma entrando e saindo do kernel: ${M.CROSS_MICRO} travessias.</p>
      <p>Sistemas reais misturam os dois. O kernel do macOS, o XNU, combina o microkernel Mach com código BSD em um só espaço de endereçamento de kernel; o Windows também roda a maioria dos serviços em modo kernel. Seja qual for o projeto, o resto deste livro trata dos mesmos três trabalhos: virtualizar, coordenar, persistir.</p>`,
    cam: { target: [ST.designs, 1.8, 0], az: -4, el: 16, dist: 64 }, lit: 'p_micro', look: {}, scene: 'sc_designs',
    fig: "Dois projetos de kernel",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_cpu: { text: "Um núcleo de CPU executa um fluxo de instruções por vez. O kernel o alterna entre programas rápido o bastante para que todos pareçam rodar ao mesmo tempo.", facts: s => [['running', M.PROGS[M.shareAt(at(s, 'k_share')).run]]] },
  p_progs: { text: "Três programas, cada um escrito como se fosse dono da CPU e de toda a memória. O sistema operacional virtualiza as duas.", facts: s => [["em execução agora", M.PROGS[M.shareAt(at(s, 'k_share')).run]], ['waiting', M.PROGS.length - 1]] },
  p_memory: { text: "A memória dividida em quadros: os do kernel e, depois, a região privada de cada programa. Um programa não pode tocar nos quadros de outro.", facts: () => [['frames', M.MEM.frames], ['kernel', M.MEM.kernel], ["cada programa", M.MEM.each], ['free', M.FREE_FRAMES]] },
  p_disk: { text: "Armazenamento persistente: guarda dados com a energia desligada. Os programas só o alcançam pelo sistema de arquivos do kernel.", facts: () => [['job', 'persistence']] },
  p_userspace: { text: "Modo usuário: só instruções comuns. Os programas rodam aqui.", facts: () => [["anel x86", M.URING]] },
  p_kernelspace: { text: "Modo kernel: toda instrução é permitida, todo dispositivo e toda a memória são acessíveis.", facts: () => [["anel x86", M.KRING]] },
  p_gate: { text: "Uma chamada de sistema só entra no kernel nos pontos de entrada que o kernel escolheu no boot.", facts: () => [["instrução (x86-64)", 'syscall']] },
  p_wall: { text: "Uma instrução privilegiada em modo usuário não é executada: a CPU faz um trap para o kernel, que normalmente encerra o programa.", facts: () => M.PRIV.map((p, i) => [`${i + 1}`, p]) },
  p_prog: { text: "Um programa de usuário. Pode pedir qualquer coisa; sozinho, não pode fazer nada privilegiado.", facts: s => [['mode', M.modesAt(at(s, 'k_modes')).half ? "pedindo por uma chamada de sistema" : "tentando diretamente"]] },
  p_code: { text: "Uma chamada read(). A biblioteca C coloca o número da chamada em rax e os argumentos em rdi, rsi, rdx e depois executa syscall.", facts: () => [["número da chamada", M.READ_NO], ["bytes pedidos", M.WANT]] },
  p_table: { text: "A tabela de traps, preenchida no boot: cada número de chamada aponta para um tratador no kernel.", facts: () => M.SYSCALLS.slice(0, 5).map(([n, c]) => [n, c]) },
  p_handler: { text: "O tratador confere todos os argumentos, faz o trabalho em modo kernel e deixa o resultado em rax para o retorno.", facts: s => [['step', M.STEPS[M.syscallAt(at(s, 'k_syscall')).step]]] },
  p_rdisk: { text: "O dispositivo. Só o código do kernel fala diretamente com ele.", facts: () => [["alcançado por", "o tratador de read"]] },
  p_timeline: { text: "O tempo da CPU: o programa A, depois o programa B, com o kernel rodando brevemente a cada tick.", facts: s => [['now', `${M.timerAt(at(s, 'k_timer')).ms.toFixed(1)} ms`]] },
  p_ticks: { text: `Interrupções de timer, ${M.HZ} por segundo na figura: uma a cada ${M.TICK_MS} ms, seja o que for que o programa esteja fazendo.`, facts: () => [['rate', `${M.HZ} Hz`], ['period', `${M.TICK_MS} ms`], ["Opções do Linux", M.HZ_CHOICES.join(', ')]] },
  p_runA: { text: `O programa A mantém a CPU durante ${M.QUANTUM_TICKS} ticks; então o kernel faz a preempção dele em favor de B.`, facts: () => [["fatia de tempo", `${M.QUANTUM_MS} ms`]] },
  p_kblips: { text: "O tratador de tick do kernel: contabiliza o tempo usado e troca de programa se a fatia acabou.", facts: s => [['decision', M.timerAt(at(s, 'k_timer')).ms < M.QUANTUM_MS ? "continuar executando A" : "trocou para B"]] },
  p_stages: { text: "Firmware, bootloader, kernel, init: cada etapa é carregada pela anterior.", facts: s => [['stage', M.BOOT[M.bootAt(at(s, 'k_boot')).k][0]]] },
  p_kinit: { text: "O kernel instala seus caminhos de volta (tabela de traps, timer) antes de qualquer código de usuário rodar.", facts: s => [['finished', `${M.bootAt(at(s, 'k_boot')).kern} of ${M.KERNEL_DOES.length}`]] },
  p_mono: { text: "Monolítico: todos os serviços no espaço do kernel, chamando uns aos outros diretamente. Rápido; um bug em qualquer lugar pode derrubar o sistema.", facts: () => [["travessias em uma leitura", M.CROSS_MONO], ['example', "Linux"]] },
  p_micro: { text: "Microkernel: os serviços rodam como processos de usuário e se comunicam por mensagens do kernel. Isolado; mais travessias.", facts: () => [['messages', M.MESSAGES], ["travessias em uma leitura", M.CROSS_MICRO], ['examples', "MINIX 3, seL4"]] },
  p_apps: { text: "O aplicativo pede para ler um arquivo, o mesmo pedido nos dois projetos.", facts: () => [['request', "ler um arquivo"]] },
};
