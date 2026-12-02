// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const s0 = M.spaceAt(0);

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Processos", sub: "um programa em execução",
    body: `
      <p class="lede">Um programa é um arquivo de instruções parado no disco. Um <b>processo</b> é esse programa em execução: carregado na memória, com o estado de uma CPU e o kernel acompanhando-o.</p>
      <p>Execute o mesmo programa duas vezes e você terá dois processos de um só programa, cada um com sua própria memória e seu próprio lugar no código.</p>
      <p>Um processo é feito de:</p>
      <ul>
        <li>seu <b>espaço de endereçamento</b>, a memória que ele enxerga. Na figura (um espaço de brinquedo de ${M.SPACE_KB} KB), o <b>código</b> fica embaixo, depois os <b>dados</b> (variáveis globais) e depois o <b>heap</b>, que cresce para cima conforme o programa chama <code>malloc</code>. A <b>pilha</b> começa no topo e cresce para baixo, um quadro por chamada de função. O espaço entre eles está livre;</li>
        <li>seus <b>registradores</b>, acima de tudo o <b>contador de programa</b> (PC: a próxima instrução) e o <b>ponteiro de pilha</b> (SP: o topo da pilha);</li>
        <li>seus <b>arquivos abertos</b>, numerados por inteiros pequenos. Todo processo começa com 0 (entrada padrão), 1 (saída padrão) e 2 (erro padrão).</li>
      </ul>
      <p>O heap e a pilha crescem um em direção ao outro. Na figura, cada um cresce ${M.HEAP_GROW} KB e volta; em repouso, o vão livre é de ${M.FREE_KB(s0).toFixed(0)} KB. Um espaço de endereçamento real de 64 bits é tão grande que eles praticamente nunca se encontram; antes disso, acaba a memória física.</p>`,
    cam: { target: [ST.space + 0.6, 2.6, 0], az: -14, el: 12, dist: 34 }, lit: 'p_heap', look: {}, scene: 'sc_space',
    fig: "Um espaço de endereçamento",
  },
  {
    kicker: "2.1 · Estados", title: "Em execução, pronto, bloqueado", sub: "onde um processo pode estar",
    body: `
      <p class="lede">Em um núcleo de CPU, só um processo roda por vez. Os outros estão esperando, e importa pelo quê.</p>
      <ul>
        <li><b>Em execução:</b> na CPU, executando instruções.</li>
        <li><b>Pronto:</b> poderia rodar agora, mas outro processo está com a CPU.</li>
        <li><b>Bloqueado</b> (ou em espera): não pode rodar até que algo aconteça, em geral o fim de um pedido de E/S.</li>
      </ul>
      <p>A figura acompanha um processo por suas transições:</p>
      ${tbl(['from', 'to', 'because'], M.TOUR.filter(([a, b]) => a !== b))}
      <p>Só o escalonador move um processo de pronto para em execução. Estar bloqueado não é tempo perdido para a máquina: enquanto este processo espera pelo disco, o que leva milissegundos, o escalonador executa um processo pronto no lugar. Um processo nunca vai direto de bloqueado para em execução; quando a E/S termina, ele volta aos processos prontos e espera a sua vez.</p>
      <p>Mais dois estados marcam as pontas da vida de um processo: estar sendo criado e ter terminado, mas ainda não ter sido limpo (um <b>zumbi</b>, página 2.4).</p>`,
    cam: { target: [ST.states, 0.8, 0], az: -4, el: 42, dist: 34 }, lit: 'p_proc', look: {}, scene: 'sc_states',
    fig: "Os estados de um processo",
  },
  {
    kicker: "2.2 · Troca de contexto", title: "O PCB e a troca de contexto", sub: "como um processo é pausado e retomado",
    body: `
      <p class="lede">Para um processo parar no meio de qualquer coisa e depois continuar como se nada tivesse acontecido, o kernel precisa salvar exatamente onde ele estava.</p>
      <p>O kernel mantém um <b>bloco de controle de processo</b> (PCB) para cada processo. No Linux ele se chama <code>task_struct</code>. Ele guarda:</p>
      <ul>${M.PCB_FIELDS.map(f => `<li>${f};</li>`).join('')}</ul>
      <p>Uma <b>troca de contexto</b> do processo A para o processo B acontece dentro do kernel, depois de uma interrupção de timer ou de uma chamada de sistema que bloqueia:</p>
      <ol>
        <li>salvar os registradores de A (o PC e o SP entre eles) no PCB de A;</li>
        <li>marcar A como pronto (ou bloqueado);</li>
        <li>carregar na CPU os registradores salvos de B, a partir do PCB de B, e passar para a tabela de páginas de B;</li>
        <li>retornar do kernel: a CPU continua no PC salvo de B.</li>
      </ol>
      <p>Na figura (valores de registradores hipotéticos), os ${M.REGS.join(', ')} de A vão para o PCB dele, e os de B saem do PCB de B. B continua em <code>pc = ${M.PCB_B.regs[0]}</code>, a instrução em que estava parado.</p>
      <p>Uma troca leva microssegundos, mas é puro custo extra: nenhum programa avança durante ela e, depois, B encontra os caches da CPU cheios de dados de A. Esse é um dos motivos de as fatias de tempo terem milissegundos, e não microssegundos.</p>`,
    cam: { target: [ST.ctx, 2.6, 0], az: -4, el: 12, dist: 40 }, lit: 'p_cpuregs', look: {}, scene: 'sc_ctx',
    fig: "Uma troca de contexto",
  },
  {
    kicker: "2.3 · fork()", title: "Criando um processo", sub: "fork() é chamado uma vez e retorna duas vezes",
    body: `
      <p class="lede">Em sistemas do tipo Unix (Linux, macOS), todo processo novo é criado copiando um já existente.</p>
      ${code(M.FORK_CODE)}
      <p><code>fork()</code> cria um <b>filho</b> que é uma cópia do <b>pai</b>: o mesmo código, uma cópia da memória (as variáveis, o heap, a pilha), os mesmos arquivos abertos e o mesmo ponto do programa. Então os dois continuam a partir do retorno de <code>fork()</code>. A única diferença é o que ele devolve:</p>
      <ul>
        <li>no pai, o ID de processo do filho (aqui ${M.CHILD});</li>
        <li>no filho, 0;</li>
        <li>se nenhum filho pôde ser criado, −1 no pai.</li>
      </ul>
      <p>Assim, o <code>if</code> manda cada processo para o seu caminho. O filho soma 1 à <b>sua cópia</b> de <code>x</code> e imprime ${M.X0 + 1}; o <code>x</code> do pai continua ${M.X0}. Depois do fork, eles não compartilham memória.</p>
      <p>Qual linha imprime primeiro fica por conta do escalonador: qualquer ordem é uma saída correta.</p>
      <p>Cada fork dobra os processos que executam o código depois dele. Três chamadas <code>fork()</code> em sequência, cada uma feita por todos os processos que existem até ali, deixam ${M.forks(3)} processos. (A cópia é mais barata do que parece: o kernel compartilha a memória e copia uma página só quando um dos lados escreve nela, o que se chama <b>copy-on-write</b>.)</p>`,
    cam: { target: [ST.fork - 1.4, 2.4, 0], az: -4, el: 12, dist: 46 }, lit: 'p_child', look: {}, scene: 'sc_fork',
    fig: 'fork()',
  },
  {
    kicker: "2.4 · exec() e wait()", title: "Executando um novo programa", sub: "como um shell executa um comando",
    body: `
      <p class="lede"><code>fork()</code> faz uma cópia do mesmo programa. Para executar um programa <b>diferente</b>, a cópia se substitui.</p>
      <p><code>exec()</code> (no Linux, a chamada de sistema <code>execve</code>, por trás de funções de biblioteca como <code>execvp</code>) carrega um novo programa no processo que a chamou: código novo, dados novos, um heap e uma pilha novos. O ID do processo continua o mesmo e os arquivos abertos continuam abertos. Se der certo, ela <b>nunca retorna</b>: o código que a chamou deixou de existir.</p>
      <p><code>wait()</code> (ou <code>waitpid</code>) bloqueia o pai até um filho terminar e coleta o <b>status de saída</b> dele. Um shell executa todo comando assim:</p>
      ${code(M.SHELL)}
      <ol>${M.EXEC_STEPS.map(s => `<li>${s[0].toUpperCase() + s.slice(1)}.</li>`).join('')}</ol>
      <p>Um filho que terminou, mas ainda não foi esperado, é um <b>zumbi</b>: a memória dele é liberada, mas o PCB continua para que o pai possa ler o status de saída. Se o pai terminar antes, o filho órfão é adotado (pelo init, PID 1, ou por um “subreaper” designado), que espera por ele.</p>
      <p>Separar fork e exec é o que permite ao shell preparar o filho entre os dois, por exemplo apontando a saída padrão dele para um arquivo (<code>ls &gt; out.txt</code>) ou para um pipe.</p>`,
    cam: { target: [ST.exec - 1.4, 2.2, 0], az: -4, el: 12, dist: 46 }, lit: 'p_lschild', look: {}, scene: 'sc_exec',
    fig: "fork, exec, wait",
  },
  {
    kicker: "2.5 · Pipes", title: "Processos conversando", sub: "ls | wc -l",
    body: `
      <p class="lede">Processos não compartilham memória, então, para trabalhar juntos, pedem ao kernel que leve dados entre eles. A forma mais simples é um <b>pipe</b>.</p>
      <p>Um pipe é um buffer dentro do kernel com uma ponta de escrita e uma ponta de leitura. O shell executa <code>ls | wc -l</code> criando um pipe, fazendo fork duas vezes, apontando a saída padrão de <code>ls</code> para a ponta de escrita e a entrada padrão de <code>wc</code> para a ponta de leitura e, depois, executando exec em cada programa. Nenhum dos dois sabe disso; cada um só escreve ou lê como de costume.</p>
      <ul>
        <li>Se o pipe está <b>cheio</b>, quem escreve bloqueia até o leitor tirar alguma coisa.</li>
        <li>Se o pipe está <b>vazio</b>, quem lê bloqueia até o escritor colocar alguma coisa.</li>
        <li>Quando todas as pontas de escrita são fechadas, a leitura de um pipe vazio devolve 0: fim de arquivo. É assim que o <code>wc</code> sabe que deve imprimir a contagem.</li>
      </ul>
      <p>No Linux, um pipe guarda ${M.PIPE_BYTES.toLocaleString('en-US')} bytes por padrão (${M.PIPE_PAGES} páginas de ${M.PAGE.toLocaleString('en-US')} bytes). Na figura (${M.SLOTS} posições), o <code>ls</code> escreve mais rápido do que o <code>wc</code> lê, então o pipe enche e o <code>ls</code> bloqueia; depois ele esvazia, e o <code>wc</code> espera no pipe vazio.</p>
      <p>O bloqueio faz a coordenação de graça: o processo mais rápido é pausado, não fica girando à toa, e o escalonador executa outra coisa. O capítulo 5 constrói o mesmo tipo de buffer limitado com travas e variáveis de condição.</p>`,
    cam: { target: [ST.pipe, 1.2, 0], az: -4, el: 22, dist: 44 }, lit: 'p_pipebuf', look: {}, scene: 'sc_pipe',
    fig: "Um pipe",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_space: { text: "O espaço de endereçamento do processo: todo endereço que ele pode usar. O código e os dados têm tamanho fixo; o heap e a pilha mudam.", facts: s => { const p = M.spaceAt(at(s, 'k_space')); return [['size', `${M.SPACE_KB} KB (de brinquedo)`], ["vão livre", `${(p.stack - p.heap).toFixed(1)} KB`]]; } },
  p_heap: { text: "O heap: a memória que o programa pede durante a execução (malloc, new). Ele cresce em direção a endereços mais altos.", facts: s => [["topo do heap", `${M.spaceAt(at(s, 'k_space')).heap.toFixed(1)} KB`]] },
  p_stack: { text: "A pilha: um quadro por chamada de função (variáveis locais, o endereço de retorno). Ela cresce em direção a endereços mais baixos.", facts: s => [["topo da pilha", `${M.spaceAt(at(s, 'k_space')).stack.toFixed(1)} KB`]] },
  p_regs: { text: "Os registradores da CPU pertencem ao processo que estiver rodando. O PC aponta para a próxima instrução, o SP para o topo da pilha.", facts: () => [['PC', "para dentro do código"], ['SP', "para dentro da pilha"]] },
  p_files: { text: "Arquivos abertos, numerados a partir de 0. Todo processo começa com entrada, saída e erro padrão.", facts: () => [['0', 'stdin'], ['1', 'stdout'], ['2', 'stderr']] },
  p_nodes: { text: "Os três estados. Um processo por núcleo está em execução; os prontos esperam pela CPU; os bloqueados esperam por um evento.", facts: s => [['now', M.statesAt(at(s, 'k_states')).at]] },
  p_edges: { text: "Escalonado e preemptado são ações do escalonador; bloqueado e E/S concluída seguem os pedidos do programa e as interrupções do dispositivo.", facts: () => [["bloqueado → em execução", "nunca diretamente"]] },
  p_proc: { text: "Um processo em seu passeio pelos estados.", facts: s => { const p = M.statesAt(at(s, 'k_states')); return [["seu estado", p.at], ['why', M.TOUR[p.k][2]]]; } },
  p_cpuregs: { text: "Os registradores da CPU: durante uma troca, são salvos em um PCB e carregados de outro.", facts: s => { const c = M.ctxAt(at(s, 'k_ctx')); return [['phase', c.load > 0.5 ? 'loaded' : c.save > 0.5 ? "salvando, carregando" : 'saving']]; } },
  p_pcbA: { text: "Um bloco de controle de processo: tudo de que o kernel precisa para pausar este processo e retomá-lo depois.", facts: () => M.PCB_FIELDS.slice(0, 4).map((f, i) => [i + 1, f]) },
  p_pcbB: { text: "O PCB do processo B guarda os registradores salvos na última vez em que B foi parado.", facts: () => [['pid', M.PCB_B.pid], ["pc salvo", M.PCB_B.regs[0]]] },
  p_forkcode: { text: "Uma chamada a fork(), dois retornos: o if manda o pai e o filho cada um para o seu caminho.", facts: () => [["no pai", `fork() = ${M.CHILD}`], ["no filho", "fork() = 0"]] },
  p_parent: { text: "O pai continua depois de fork() com o PID do filho.", facts: () => [['PID', M.PARENT], ['x', M.X0]] },
  p_child: { text: "O filho: uma cópia da memória, dos arquivos e da posição do pai, com seu próprio PID. As mudanças dele não chegam ao pai.", facts: s => [['PID', M.CHILD], ['x', M.forkAt(at(s, 'k_fork')).child > 0.5 ? M.X0 + 1 : M.X0]] },
  p_shell: { text: "Um shell: lê um comando, faz fork, executa exec no filho, espera por ele e repete.", facts: s => [['step', M.EXEC_STEPS[M.execAt(at(s, 'k_exec')).k]]] },
  p_lschild: { text: "O filho: o mesmo PID antes e depois do exec, mas um programa diferente.", facts: s => [['program', M.execAt(at(s, 'k_exec')).k >= 1 ? 'ls' : "shell (cópia)"]] },
  p_zombie: { text: "Um zumbi guarda só o status de saída até o pai esperar por ele.", facts: () => [["recolhido por", "wait / waitpid"], ["órfãos adotados por", "init (PID 1) ou um subreaper"]] },
  p_writer: { text: "ls escreve sua lista de arquivos na saída padrão, que o shell ligou ao pipe.", facts: s => [["seu estado", M.pipeAt(at(s, 'k_pipe')).full ? "bloqueado: pipe cheio" : 'writing']] },
  p_reader: { text: "wc -l lê a entrada padrão, ligada ao pipe, e conta linhas até o fim do arquivo.", facts: s => [["seu estado", M.pipeAt(at(s, 'k_pipe')).empty ? "bloqueado: pipe vazio" : 'reading']] },
  p_pipebuf: { text: "Um pipe: um buffer limitado no kernel. Cheio, bloqueia quem escreve; vazio, bloqueia quem lê.", facts: s => [["padrão do Linux", `${M.PIPE_BYTES.toLocaleString('en-US')} bytes`], ['figure', `${Math.round(M.pipeAt(at(s, 'k_pipe')).fill)} de ${M.SLOTS} posições`]] },
};
