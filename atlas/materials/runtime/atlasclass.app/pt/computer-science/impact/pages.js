// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Every innovation, place, data set and person is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const n0 = v => v.toLocaleString('en-US');
const pc = v => `${Math.round(v * 100)}%`;
const S = M.SHARE, C = M.CROWD;
const [V0, V1, V2] = M.PLACES;
const bySeen = M.EFFECTS.filter(e => e.ring === 2);

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Impacto da computação", sub: "efeitos, acesso, viés, lei e segurança",
    body: `
      <p class="lede">As inovações computacionais são criadas com um propósito. Elas são usadas para outras pessoas, por gente que seus criadores nunca conheceram, com efeitos que ninguém planejou.</p>
      <p>A figura mostra uma proteção que torna a Internet segura o bastante para ser usada em serviços bancários e na medicina: a <b>criptografia de chave pública</b>. Quem recebe distribui um cadeado aberto (azul), a sua <b>chave pública</b>. Qualquer pessoa pode fechá-lo sobre uma mensagem, mas só a <b>chave privada</b> (vermelha) de quem recebe o abre. Alguém espionando a rede vê a caixa passar e lê apenas um texto embaralhado: <code>${M.MSG.cipher}</code>.</p>
      <p>Este capítulo é a Grande Ideia ${M.EXAM.big} do AP Computer Science Principles, <b>Impacto da Computação</b>: ${M.EXAM.weight} das ${M.EXAM.mcq} questões de múltipla escolha da prova. Ele trata de como uma inovação pode ajudar e prejudicar (5.1), de quem tem acesso à computação (5.2), do viés (5.3), da resolução de problemas em escala com muitas pessoas (5.4), da lei e da ética do material digital (5.5) e de manter dados e dispositivos seguros (5.6).</p>
      <p>Cinco das questões da prova vêm como um conjunto sobre um texto que descreve uma inovação computacional: o que ela faz, os dados que usa e seus efeitos. Todas as inovações deste capítulo são hipotéticas, criadas para mostrar uma ideia.</p>`,
    cam: { target: [ST.pk, 0.5, 0], az: -8, el: 8, dist: 42 }, lit: 'pubkey', look: {}, scene: 'pk',
    fig: "Uma caixa trancada, uma chave pública e uma chave privada",
  },
  {
    kicker: '5.1', title: "Efeitos benéficos e prejudiciais", sub: "um efeito, dois pontos de vista",
    body: `
      <p class="lede"><b>As pessoas criam as inovações computacionais</b>, e o modo como elas realizam tarefas muda para aproveitá-las.</p>
      <p>A figura acompanha um aplicativo de navegação hipotético. O seu propósito, o anel interno, é ${M.EFFECTS[0].text}. No anel seguinte, o modo como as pessoas fazem as tarefas muda: as empresas de entrega planejam suas rotas com ele, e quem dirige deixa de aprender as ruas.</p>
      <p>O anel externo reúne efeitos que ninguém planejou. <b>Nem todo efeito de uma inovação computacional é previsto com antecedência.</b> O aplicativo envia ${bySeen[0].text.replace('traffic routed', 'traffic')}; registra por onde os celulares andam; seus dados de trânsito acabam ajudando o planejamento urbano.</p>
      <p><b>Um único efeito pode ser visto como benéfico e prejudicial</b>, por pessoas diferentes ou até pela mesma pessoa. O trânsito desviado para uma rua tranquila é uma viagem mais curta para quem dirige e barulho para quem mora ali (os blocos metade vermelhos, metade azuis). Quem deixa de aprender as ruas economiza esforço, e fica perdido quando o celular descarrega.</p>
      <p>Os avanços da computação também geraram e aumentaram a <b>criatividade em outras áreas</b>, como a medicina, a engenharia, as comunicações e as artes: novos instrumentos, novos tipos de imagem, novas maneiras de modelar um projeto antes de construí-lo.</p>`,
    cam: { target: [ST.fx, 0, 0.6], az: -6, el: 28, dist: 48 }, lit: 'effects', look: {}, scene: 'fx',
    fig: "Efeitos que se espalham a partir de um aplicativo",
  },
  {
    kicker: '5.1', title: "Além do propósito original", sub: "usos que ninguém planejou",
    body: `
      <p class="lede">As inovações computacionais podem ser usadas de maneiras que seus criadores não tinham pensado originalmente.</p>
      <p>O CED (documento oficial de descrição do curso) dá três exemplos. A <b>World Wide Web</b> foi criada originalmente apenas para a troca rápida e fácil de informações dentro da comunidade científica. A <b>publicidade direcionada</b> ajuda as empresas, mas pode ser usada de forma indevida tanto no nível individual quanto no agregado. O <b>aprendizado de máquina e a mineração de dados</b> possibilitaram inovações na medicina, nos negócios e na ciência, mas as informações descobertas dessa forma também já foram usadas para discriminar grupos de pessoas.</p>
      <p>O <b>compartilhamento rápido</b> de um programa, ou executá-lo com um grande número de usuários, pode ter impactos significativos além do propósito ou do controle de quem o programou. Na figura, cada usuário passa o programa para mais ${S.fan}. Depois de ${S.gens} rodadas, ${M.USERS} pessoas o têm; quem programou considerou as primeiras ${S.foreseen + 1} rodadas, e ${M.UNINTENDED} dos usuários (vermelhos) estão usando o programa de maneiras que ninguém pretendia.</p>
      <p>Alguns desses usos podem prejudicar a sociedade, a economia ou a cultura. <b>Programadores responsáveis</b> procuram considerar as maneiras não pretendidas de usar suas inovações, e os efeitos benéficos e prejudiciais desses usos. Mas <b>é impossível para quem programa considerar todas as maneiras</b> de usar uma inovação.</p>
      <p>Nem todos os efeitos não pretendidos são prejudiciais. As inovações computacionais muitas vezes tiveram <b>efeitos benéficos não pretendidos</b>, ao levar a avanços em outras áreas.</p>`,
    cam: { target: [ST.spread, -0.1, 0], az: -4, el: 4, dist: 44 }, lit: 'users', look: {}, scene: 'spread',
    fig: "Um programa compartilhado, rodada a rodada",
  },
  {
    kicker: '5.2', title: "A exclusão digital", sub: "quem está conectado e quem não está",
    body: `
      <p class="lede">A <b>exclusão digital</b> se refere ao acesso desigual a dispositivos computacionais e à Internet, com base em características socioeconômicas, geográficas ou demográficas.</p>
      <p>O acesso à Internet varia com a renda e o patrimônio, com o lugar onde as pessoas vivem, com características como a idade, e entre países. A figura mostra três lugares hipotéticos de ${V0.homes} casas cada: ${V0.on} conectadas em ${V0.name}, ${V1.on} em ${V1.name}, ${V2.on} em ${V2.name}, onde a rede chega apenas à borda.</p>
      <p>A exclusão pode afetar <b>tanto grupos quanto indivíduos</b>: um vale inteiro sem linha, ou uma estudante de uma cidade conectada cuja família não tem computador em casa.</p>
      <p>Ela levanta questões de <b>equidade, acesso e influência</b>, tanto no mundo quanto no local. Quem está fora da rede pode perder empregos, trabalhos escolares, atendimento de saúde e serviços do governo que passam para o meio online, e suas necessidades e opiniões podem pesar menos onde as decisões são tomadas online.</p>
      <p>A exclusão digital é <b>afetada pelas ações de indivíduos, organizações e governos</b>. Na figura, um governo ou uma organização constrói uma linha até o vale (vermelho), e ${V2.after} de suas ${V2.homes} casas ficam conectadas. Uma biblioteca que empresta notebooks, uma empresa que define o preço do seu serviço, uma família que escolhe um plano: cada um desloca a exclusão.</p>`,
    cam: { target: [ST.divide, -1.2, 0.6], az: -4, el: 36, dist: 44 }, lit: 'newline', look: {}, scene: 'divide',
    fig: "Casas conectadas, e uma nova linha",
  },
  {
    kicker: '5.3', title: "Viés computacional", sub: "um modelo aprende o que lhe é mostrado",
    body: `
      <p class="lede">As inovações computacionais podem refletir vieses humanos existentes, por causa de <b>vieses escritos nos algoritmos</b> ou de <b>vieses nos dados</b> usados pela inovação.</p>
      <p>Na figura (hipotética), uma população tem ${M.POP.a} pessoas no grupo A e ${M.POP.b} no grupo B. Os dados de treino de um modelo, digamos, um assistente de voz, são coletados de forma desigual: ${M.TRAIN.a} de A e apenas ${M.TRAIN.b} de B. O grupo B é ${pc(M.POP_B)} da população e ${pc(M.TRAIN_B)} do que o modelo aprende.</p>
      <p>Testado com ${M.TEST.n} pessoas novas de cada grupo, o modelo acerta para ${M.TEST.a} no grupo A e apenas ${M.TEST.b} no grupo B. Ninguém escreveu “trate o grupo B pior” no código. O viés entrou com os dados.</p>
      <p><b>Os vieses podem ser incorporados em todos os níveis do desenvolvimento de software</b>: no problema escolhido, nos dados coletados, em como são rotulados, no que o algoritmo recompensa e em como os resultados são testados.</p>
      <p><b>Quem programa deve agir para reduzir o viés</b> nos algoritmos usados nas inovações computacionais, como forma de combater os vieses humanos existentes: coletar dados que representem todas as pessoas a quem a inovação servirá, e testar os resultados para cada grupo, e não apenas na média.</p>`,
    cam: { target: [ST.bias - 0.4, -0.6, 0], az: -4, el: 30, dist: 44 }, lit: 'training', look: {}, scene: 'bias',
    fig: "Uma amostra enviesada, resultados enviesados",
  },
  {
    kicker: '5.4', title: "Crowdsourcing", sub: "resolver problemas em escala",
    body: `
      <p class="lede">O <b>crowdsourcing</b> é a prática de obter contribuições ou informações de um grande número de pessoas pela Internet.</p>
      <p>Na figura, uma contagem hipotética de aves: ${C.devices} voluntários enviam ${C.each} avistamentos cada um, pelos celulares, ${C.devices} × ${C.each} = ${M.CROWD_TOTAL} relatos, mais do que poucos pesquisadores conseguiriam reunir sozinhos. Cada relato é pequeno; juntos, cobrem uma região inteira.</p>
      <p>Isso é <b>ciência cidadã</b>: pesquisa científica realizada total ou parcialmente por indivíduos distribuídos, muitos dos quais podem não ser cientistas, que contribuem com dados relevantes para a pesquisa usando seus próprios dispositivos computacionais. A ciência foi afetada pelo uso da ciência distribuída e cidadã para resolver problemas científicos.</p>
      <p>O amplo acesso à informação e a dados públicos facilita <b>identificar problemas, desenvolver soluções e divulgar resultados</b>. As capacidades humanas podem ser ampliadas pela <b>colaboração por meio da computação</b>.</p>
      <p>O crowdsourcing também oferece novos modelos de colaboração, como <b>ligar empresas ou causas sociais a financiamento</b>: muitas pessoas dão um pouco cada uma, online, a um projeto que querem ver existir.</p>`,
    cam: { target: [ST.crowd, 0, 0], az: -4, el: 30, dist: 40 }, lit: 'project', look: {}, scene: 'crowd',
    fig: "Muitos relatos se somando",
  },
  {
    kicker: '5.5', title: "Propriedade intelectual", sub: "copiar é fácil; a autoria permanece",
    body: `
      <p class="lede">O material criado em um computador é <b>propriedade intelectual</b> de quem o criou ou de uma organização.</p>
      <p>Uma obra digital pode ser copiada com perfeição, a um custo quase nulo, e enviada a qualquer lugar em segundos. Na figura, ${M.COPIES} cópias idênticas saem do original. Essa <b>facilidade de acesso e distribuição</b> levanta questões de propriedade intelectual sobre autoria, valor e uso: de quem é uma cópia, quanto vale a obra quando as cópias são grátis, e quem pode usá-la e como.</p>
      <p>Devem ser tomadas medidas para <b>proteger a propriedade intelectual</b>: licenças que dizem o que os outros podem fazer, e cuidado com o lugar onde a obra é compartilhada.</p>
      <p>O uso de material criado por outra pessoa <b>sem permissão e apresentado como se fosse seu é plágio</b>, e pode ter consequências legais. Na figura, a cópia ${M.PLAGIARIZED + 1} tem o nome de quem a criou arrancado e outro colocado no lugar (vermelho).</p>
      <p>O uso de material criado por outra pessoa <b>deve sempre ser citado</b>, mesmo quando o uso é permitido.</p>`,
    cam: { target: [ST.ip - 0.6, -0.2, 0], az: -6, el: 6, dist: 40 }, lit: 'copies', look: {}, scene: 'ip',
    fig: "Cópias, citadas e não citadas",
  },
  {
    kicker: '5.5', title: "Usando o trabalho dos outros de forma legal", sub: "Creative Commons, código aberto, acesso aberto",
    body: `
      <p class="lede">Algumas maneiras legais de usar material criado por outra pessoa, segundo o CED:</p>
      <p><b>Creative Commons</b>: uma licença pública de direitos autorais que permite a livre distribuição de uma obra que, de outra forma, estaria protegida. É usada quando quem cria o conteúdo quer dar a outras pessoas o direito de compartilhar, usar e desenvolver a obra que criou. Na figura, obras novas (vermelhas) são construídas sobre uma obra licenciada.</p>
      <p><b>Código aberto</b>: programas disponibilizados livremente, que podem ser redistribuídos e modificados. Na figura, é feita uma cópia de um programa e uma de suas linhas é alterada.</p>
      <p><b>Acesso aberto</b>: produção de pesquisa online livre de quaisquer restrições de acesso, e livre de muitas restrições de uso, como restrições de direitos autorais ou de licença. Quem lê chega ao artigo sem nada no caminho.</p>
      <p>O Creative Commons, o código aberto e o acesso aberto <b>possibilitaram um amplo acesso à informação digital</b>. Eles não acabam com o dever de citar: o material feito por outra pessoa continua sendo creditado.</p>`,
    cam: { target: [ST.lic, 0, 0], az: -4, el: 12, dist: 42 }, lit: 'cc', look: {}, scene: 'lic',
    fig: "Três maneiras de compartilhar",
  },
  {
    kicker: '5.5', title: "Questões legais e éticas", sub: "quando a computação é usada para causar dano",
    body: `
      <p class="lede">Como acontece com qualquer tecnologia ou meio, <b>usar a computação para prejudicar indivíduos ou grupos de pessoas</b> levanta questões legais e éticas.</p>
      <p>Os exemplos do CED de inovações que levantam essas questões: o desenvolvimento de software que permite o <b>acesso a downloads e streaming de mídia digital</b> (ele pode compartilhar obras que seus donos não aceitaram compartilhar); o desenvolvimento de <b>algoritmos que incluem viés</b> (5.3); e a existência de <b>dispositivos computacionais que coletam e analisam dados monitorando atividades continuamente</b>.</p>
      <p>A figura mostra o último caso: um sensor doméstico hipotético que faz uma leitura a cada ${M.MON.every} segundo. São ${n0(M.PER_HOUR)} leituras por hora e ${n0(M.PER_DAY)} por dia, sobre as pessoas da casa, enviadas ao servidor de uma empresa que elas talvez nunca vejam.</p>
      <p>A computação pode ter um papel em <b>questões sociais e políticas</b>, que por sua vez costumam levantar questões legais e éticas: quem pode ver os dados, quem decide o que é mostrado, quem é ouvido.</p>
      <p>E a <b>exclusão digital</b> (5.2) levanta questões éticas em torno da computação: quem recebe os benefícios e quem fica de fora.</p>`,
    cam: { target: [ST.mon, 0.4, 0], az: -8, el: 14, dist: 40 }, lit: 'log', look: {}, scene: 'mon',
    fig: "Um dispositivo que nunca para de gravar",
  },
  {
    kicker: '5.6', title: "Informações pessoalmente identificáveis", sub: "o que é coletado, e por quê",
    body: `
      <p class="lede">As <b>informações pessoalmente identificáveis</b> (PII) são informações sobre um indivíduo que o identificam, o ligam a algo, o relacionam a algo ou o descrevem.</p>
      <p>Exemplos de PII: número do CPF, idade, raça, números de telefone, informações médicas, informações financeiras e dados biométricos (uma impressão digital, um rosto).</p>
      <p>Muita coisa é coletada enquanto as pessoas usam a computação. Os <b>mecanismos de busca</b> podem registrar e guardar um histórico de buscas, e usá-lo para sugerir sites ou para publicidade direcionada. Os <b>sites</b> podem registrar quem visualizou suas páginas. <b>Dispositivos, sites e redes</b> podem coletar a localização de um usuário; os programas podem registrar por onde você andou, como chegou lá e quanto tempo ficou.</p>
      <p>Parte disso ajuda o usuário. As PII e outras informações colocadas online podem ser usadas para <b>melhorar as experiências online de um usuário</b>, e as PII armazenadas online podem <b>simplificar compras online</b>: o endereço e o cartão já preenchidos.</p>
      <p>A tecnologia permite a coleta, o uso e a exploração de informações sobre, por e para indivíduos, grupos e instituições. A figura mostra uma cidade hipotética de ${M.TOWN} pessoas: a próxima página mostra como é pouco o que se precisa para identificar uma delas.</p>`,
    cam: { target: [ST.pii + 1.8, -0.6, 0], az: -4, el: 40, dist: 44 }, lit: 'town', look: {}, scene: 'pii',
    fig: "Uma cidade de pessoas",
  },
  {
    kicker: '5.6', title: "Dados que se somam", sub: "agregação, e o que não pode ser apagado",
    body: `
      <p class="lede">Dados pessoais dispersos, como <b>geolocalização, cookies e histórico de navegação</b>, podem ser agregados para gerar conhecimento sobre um indivíduo.</p>
      <p>Na figura, cada dado sozinho corresponde a muitas pessoas. ${M.CLUES[0].what[0].toUpperCase() + M.CLUES[0].what.slice(1)} (${M.CLUES[0].says}) deixa ${M.LEFT[1]} das ${M.TOWN}; um ${M.CLUES[1].what} (${M.CLUES[1].says}) deixa ${M.LEFT[2]}; ${M.CLUES[2].what} (${M.CLUES[2].says}) deixam ${M.LEFT[3]}: ${M.TOWN} ÷ ${M.CLUES.map(c => c.keep).join(' ÷ ')} = ${M.LEFT[3]}. <b>Combinar</b> informações publicadas em redes sociais com outras fontes pode servir para <b>deduzir informações privadas</b> sobre você.</p>
      <p>As informações colocadas online podem ser usadas de maneiras não pretendidas e possivelmente prejudiciais: um e-mail pode ser encaminhado, uma postagem pode ser repassada, as redes sociais podem ser vistas por possíveis empregadores. <b>Depois que uma informação é colocada online, é difícil excluí-la.</b></p>
      <p>As PII podem ser usadas para <b>perseguir</b> alguém (“stalking”) ou <b>roubar a identidade</b> de uma pessoa, ou para ajudar a planejar outros crimes. A <b>curadoria de informações</b> comercial e governamental pode ser explorada se a privacidade e outras proteções forem ignoradas.</p>`,
    cam: { target: [ST.pii + 2.4, -0.2, 0], az: -6, el: 34, dist: 46 }, lit: 'identified', look: {}, scene: 'pii',
    fig: "Três dados, uma pessoa",
  },
  {
    kicker: '5.6', title: "Autenticação", sub: "senhas fortes e autenticação multifator",
    body: `
      <p class="lede">As medidas de <b>autenticação</b> protegem dispositivos e informações contra acesso não autorizado. Exemplos: senhas fortes e autenticação multifator.</p>
      <p>Uma <b>senha forte</b> é fácil de lembrar para o usuário, mas difícil de outra pessoa adivinhar com base no que sabe sobre ele: nada de nome de bicho de estimação ou data de aniversário. O tamanho também ajuda: um ${M.PW[0].what} tem ${M.PW[0].sym}<sup>${M.PW[0].len}</sup> = ${n0(M.combos(M.PW[0]))} possibilidades; uma senha de ${M.PW[1].what} tem ${M.PW[1].sym}<sup>${M.PW[1].len}</sup>, mais de ${n0(Math.floor(M.combos(M.PW[1]) / 1e12))} trilhões.</p>
      <p>A <b>autenticação multifator</b> é um método de controle de acesso ao computador em que o usuário só ganha acesso depois de apresentar com sucesso várias provas separadas, normalmente em pelo menos duas categorias: <b>conhecimento</b> (algo que ele sabe), <b>posse</b> (algo que ele tem) e <b>inerência</b> (algo que ele é).</p>
      <p>Ela exige pelo menos dois passos para desbloquear informações protegidas, e <b>cada passo acrescenta uma nova camada de segurança</b> que precisa ser rompida para obter acesso não autorizado. Na figura, o titular (azul) passa por todas as ${M.LAYERS.length} camadas. Um invasor (vermelho) que roubou a senha passa pela primeira e é barrado na segunda: ele não tem o celular.</p>`,
    cam: { target: [ST.auth + 0.3, 0.6, 0], az: -12, el: 14, dist: 50 }, lit: 'layers', look: {}, scene: 'auth',
    fig: "Três camadas, uma senha roubada",
  },
  {
    kicker: '5.6', title: "Criptografia", sub: "simétrica e de chave pública",
    body: `
      <p class="lede">A <b>criptografia</b> é o processo de codificar dados para impedir o acesso não autorizado. A <b>descriptografia</b> é o processo de decodificar os dados.</p>
      <p>A <b>criptografia de chave simétrica</b> usa uma só chave para criptografar e descriptografar (a faixa de baixo: uma cópia da mesma chave cinza em cada ponta). Funciona, mas os dois lados precisam antes compartilhar a chave, sem que mais ninguém receba uma cópia.</p>
      <p>A <b>criptografia de chave pública</b> combina uma <b>chave pública</b> para criptografar com uma <b>chave privada</b> para descriptografar (a faixa de cima). Quem envia não precisa da chave privada de quem recebe para criptografar uma mensagem, mas a chave privada de quem recebe é necessária para descriptografá-la. A chave pública pode ser dada a qualquer pessoa, porque só serve para trancar.</p>
      <p>Na rede, as duas caixas parecem iguais: <code>${M.MSG.cipher}</code>, e não <code>${M.MSG.plain}</code>. A matemática que faz o embaralhamento está fora do curso e da prova; o que importa é qual chave faz o quê.</p>`,
    cam: { target: [ST.pk, -1.0, 0], az: -6, el: 6, dist: 50 }, lit: 'symmetric', look: { sym: 1 }, scene: 'pk',
    fig: "Criptografia simétrica e de chave pública",
  },
  {
    kicker: '5.6', title: "Autoridades certificadoras", sub: "de quem é esta chave?",
    body: `
      <p class="lede">As <b>autoridades certificadoras</b> emitem <b>certificados digitais</b> que validam a propriedade das chaves de criptografia usadas em comunicações seguras.</p>
      <p>A criptografia de chave pública tem um ponto fraco: quem envia precisa ter certeza de que o cadeado aberto veio mesmo de quem recebe. Um invasor poderia distribuir um cadeado próprio, ler o que for trancado com ele e repassar a mensagem.</p>
      <p>Uma autoridade certificadora verifica quem é o dono de uma chave pública e emite um certificado dizendo isso. Na figura, o selo da autoridade viaja com a chave pública; quem envia confere o selo antes de usar o cadeado.</p>
      <p>O sistema é <b>baseado em um modelo de confiança</b>: quem envia confia no certificado porque confia na autoridade que o emitiu.</p>`,
    cam: { target: [ST.pk, 1.4, 0], az: -8, el: 8, dist: 46 }, lit: 'ca', look: { ca: 1 }, scene: 'pk',
    fig: "Um certificado em uma chave pública",
  },
  {
    kicker: '5.6', title: "Malware e atualizações", sub: "vírus, antivírus, correções, permissões",
    body: `
      <p class="lede">O <b>malware</b> é um software feito para danificar um sistema computacional ou assumir parte do controle do seu funcionamento.</p>
      <p>Um <b>vírus de computador</b> é um programa malicioso que pode copiar a si mesmo e ganhar acesso a um computador de forma não autorizada. Os vírus costumam <b>se anexar a programas legítimos</b> e passar a rodar de forma independente. Na figura, um chega com um download gratuito não confiável, se anexa ao ${M.PROGS[1]} e se copia para o ${M.PROGS.slice(2).join(', ').replace(/, (?=[^,]*$)/, ' and ')}.</p>
      <p>O <b>software de varredura de vírus e malware</b> pode ajudar a proteger um sistema computacional contra infecção: a varredura azul encontra e remove as cópias.</p>
      <p><b>Todos os sistemas do mundo real têm erros ou falhas de projeto</b> que podem ser explorados para comprometê-los (as ranhuras escuras). As <b>atualizações regulares de software</b> ajudam a corrigir erros que poderiam comprometer um sistema.</p>
      <p>Os usuários podem controlar as <b>permissões</b> que os programas têm para coletar informações do usuário, e devem revisar essas configurações para proteger a sua privacidade: um aplicativo de lanterna precisa dos seus contatos?</p>`,
    cam: { target: [ST.mal - 1, 0.6, 0], az: -6, el: 14, dist: 48 }, lit: 'virus', look: {}, scene: 'mal',
    fig: "Um vírus, uma varredura e uma atualização",
  },
  {
    kicker: '5.6', title: "Como o acesso não autorizado é obtido", sub: "phishing, keylogging, pontos de acesso falsos",
    body: `
      <p class="lede">O <b>phishing</b> é uma técnica que tenta enganar um usuário para que ele forneça informações pessoais, que depois podem ser usadas para acessar recursos online sensíveis, como contas bancárias e e-mails.</p>
      <p>O <b>keylogging</b> é o uso de um programa para registrar cada tecla digitada por um usuário do computador, a fim de obter acesso fraudulento a senhas e outras informações confidenciais.</p>
      <p><b>Os dados enviados por redes públicas podem ser interceptados, analisados e modificados.</b> Uma maneira é um <b>ponto de acesso falso</b>: um ponto de acesso sem fio que dá acesso não autorizado a redes seguras. Na figura, ele assume o nome do café, “${M.NET.name}”; o notebook se conecta a ele, e todo pacote passa por ele, para ser lido e alterado antes de seguir adiante.</p>
      <p>Um <b>link malicioso</b> pode ser disfarçado em uma página da web ou em um e-mail. <b>E-mails, anexos, links e formulários não solicitados</b> podem ser usados para comprometer um sistema; podem vir de remetentes desconhecidos, ou de remetentes conhecidos cuja segurança foi comprometida. <b>Downloads não confiáveis (muitas vezes gratuitos)</b> de sites de freeware ou shareware podem conter malware.</p>`,
    cam: { target: [ST.net - 0.5, 0.2, 0], az: -6, el: 10, dist: 46 }, lit: 'rogue', look: {}, scene: 'net',
    fig: "Um ponto de acesso falso",
  },
];

const pkFacts = s => { const p = M.pkAt(M.U(s, 'pk')); return p.shut > 0.5 && p.reveal < 0.5 ? M.MSG.cipher : M.MSG.plain; };
export const PLATES = {
  wire: { text: "A rede entre quem envia e quem recebe. Os dados que passam por ela atravessam máquinas que nenhum dos dois controla.", facts: s => [["na rede agora", pkFacts(s)]] },
  ends: { text: "Quem envia escreve a mensagem; quem recebe é a única pessoa que deve lê-la.", facts: () => [['message', M.MSG.plain]] },
  message: { text: "A mensagem: texto simples antes de ser trancada e depois de ser aberta, texto cifrado entre uma coisa e outra.", facts: s => [['now', pkFacts(s)]] },
  pubkey: { text: "A chave pública de quem recebe: um cadeado aberto que ela entrega a qualquer pessoa. Fechá-lo é criptografar; ele não pode ser aberto de novo sem a chave privada.", facts: () => [["usada para", 'encryption'], ["compartilhada com", 'anyone']] },
  prvkey: { text: "A chave privada de quem recebe. Ela nunca sai de quem recebe e é a única chave que descriptografa o que a chave pública trancou.", facts: () => [["usada para", 'decryption'], ["compartilhada com", "ninguém"]] },
  eve: { text: "Qualquer pessoa no caminho pode copiar o que passa. Sem a chave privada, só tem em mãos texto cifrado.", facts: () => [['sees', M.MSG.cipher]] },
  ca: { text: "Uma autoridade certificadora emite um certificado digital validando que esta chave pública pertence a quem recebe. Quem envia confia nele porque confia na autoridade.", facts: () => [['issues', "certificados digitais"], ["baseado em", "um modelo de confiança"]] },
  symmetric: { text: "Criptografia de chave simétrica: uma chave criptografa e descriptografa. As duas pontas precisam de uma cópia, compartilhada antes e mantida em segredo.", facts: () => [['keys', "uma, compartilhada"], ['problem', "compartilhá-la com segurança primeiro"]] },
  fxfloor: { text: "Três anéis: o propósito para o qual o app foi criado, as mudanças na forma como as pessoas fazem tarefas e os efeitos que ninguém previu.", facts: () => [["efeitos exibidos", `${M.EFFECTS.length}`]] },
  app: { text: "Um app de navegação hipotético. As pessoas o criaram com um propósito; seus efeitos se espalham muito além disso.", facts: () => [['purpose', M.EFFECTS[0].text]] },
  effects: { text: "Os blocos azuis são benéficos; os vermelhos, prejudiciais. Os blocos meio a meio são um mesmo efeito visto dos dois modos, por pessoas diferentes ou pela mesma pessoa.", facts: () => M.EFFECTS.map(e => [e.text, { good: 'beneficial', bad: 'harmful', both: 'both' }[e.kind]]) },
  foreseen: { text: "As rodadas de compartilhamento que o programador tinha em mente. Tudo à direita está além do propósito original e do controle dele.", facts: () => [["rodadas previstas", `${S.foreseen + 1}`], ["usuários nelas", `${M.usersThrough(S.foreseen)}`]] },
  users: { text: `Cada usuário passa o programa para mais ${S.fan}: 1, 2, 4, 8 … Os usuários vermelhos usam o programa de formas que ninguém pretendia.`, facts: s => [["usuários até agora", `${M.sharedAt(M.U(s, 'spread'))} of ${M.USERS}`], ["usos não intencionais", `${M.UNINTENDED}`]] },
  ground: { text: "Três lugares hipotéticos com o mesmo número de casas e acessos muito diferentes.", facts: () => M.PLACES.map(p => [p.name, `${p.homes} homes`]) },
  backbone: { text: "A linha da rede. As casas próximas a ela podem se conectar; as que ela não alcança, não.", facts: () => [['reaches', `${V0.name}, ${V1.name}`]] },
  newline: { text: "Uma nova linha, construída por um governo ou por uma organização: uma ação que reduz a exclusão digital.", facts: s => { const d = M.divideAt(M.U(s, 'divide')); return [['built', pc(d.build)], [`${V2.name} online`, `${d.valleyOn} of ${V2.homes}`]]; } },
  homes: { text: "As casas azuis estão online. A exclusão digital é a diferença de acesso, por renda, local ou outras características.", facts: s => { const d = M.divideAt(M.U(s, 'divide')); return [[V0.name, `${V0.on} of ${V0.homes}`], [V1.name, `${V1.on} of ${V1.homes}`], [V2.name, `${d.valleyOn} of ${V2.homes}`]]; } },
  population: { text: "As pessoas que o modelo vai atender: números iguais do grupo A (redondo) e do grupo B (quadrado).", facts: () => [["grupo A", `${M.POP.a}`], ["grupo B", `${M.POP.b}`], ["parcela de B", pc(M.POP_B)]] },
  training: { text: "Os dados com que o modelo aprende: coletados de forma desigual, então o grupo B fica sub-representado. O viés está nos dados.", facts: () => [["grupo A", `${M.TRAIN.a}`], ["grupo B", `${M.TRAIN.b}`], ["parcela de B", pc(M.TRAIN_B)]] },
  model: { text: "O modelo só conhece o que os dados de treinamento mostraram. Nada no código dele cita qualquer um dos grupos.", facts: () => [["treinado com", `${M.TRAIN.a + M.TRAIN.b} examples`]] },
  outputs: { text: `O modelo testado com ${M.TEST.n} pessoas novas de cada grupo: azul acertou, vermelho errou.`, facts: () => [["acertos do grupo A", `${M.TEST.a} of ${M.TEST.n}`], ["acertos do grupo B", `${M.TEST.b} of ${M.TEST.n}`]] },
  crowdfloor: { text: "Voluntários com os próprios celulares: cientistas cidadãos, a maioria deles sem ser cientista.", facts: () => [['volunteers', `${C.devices}`], ["relatos de cada um", `${C.each}`]] },
  project: { text: "O projeto coleta todos os relatos pela Internet: crowdsourcing.", facts: s => [["relatos recebidos", `${M.crowdCount(M.U(s, 'crowd'))} of ${M.CROWD_TOTAL}`]] },
  reports: { text: "Um relato: uma pequena contribuição de dados, enviada do dispositivo de um voluntário.", facts: () => [['total', `${C.devices} × ${C.each} = ${M.CROWD_TOTAL}`]] },
  original: { text: "A obra original, com o nome de seu criador: a propriedade intelectual do criador.", facts: () => [['owner', "seu criador"]] },
  copies: { text: "As cópias digitais são perfeitas e quase gratuitas. Uma cópia que mantém o nome do criador o cita; uma passada como de outra pessoa é plágio.", facts: s => [['copies', `${M.COPIES}`], ['plagiarized', M.stripAt(M.U(s, 'ip')) > 0.5 ? `copy ${M.PLAGIARIZED + 1}` : "nenhum ainda"]] },
  pedestals: { text: "Três formas legais de usar material criado por outra pessoa. Cada uma ainda exige uma citação.", facts: () => [['ways', "Creative Commons, código aberto, acesso aberto"]] },
  cc: { text: "Uma licença Creative Commons: uma licença pública de direitos autorais que permite que outras pessoas compartilhem, usem e desenvolvam a obra.", facts: s => [["desenvolvida a partir dela", `${M.licAt(M.U(s, 'lic')).build} times`]] },
  opensource: { text: "Código aberto: um programa disponibilizado gratuitamente, que pode ser redistribuído e modificado.", facts: () => [['may', "usar, modificar, redistribuir"]] },
  openaccess: { text: "Acesso aberto: pesquisa online, livre de todas as restrições de acesso e de muitas restrições de uso.", facts: () => [['readers', 'anyone']] },
  device: { text: "Um sensor doméstico hipotético, sempre ligado: um dispositivo que coleta dados monitorando atividades continuamente.", facts: () => [["uma leitura a cada", `${M.MON.every} s`]] },
  house: { text: "A casa que o sensor observa. As leituras saem dela.", facts: () => [["as leituras saem", "a cada segundo"]] },
  server: { text: "Onde as leituras ficam guardadas, fora da casa, por uma empresa com a qual as pessoas talvez nunca tratem diretamente.", facts: () => [['stores', "cada leitura"]] },
  log: { text: "Cada leitura é armazenada. Pequena sozinha, em conjunto ela descreve as pessoas da casa hora a hora.", facts: () => [["uma hora", n0(M.PER_HOUR)], ["um dia", n0(M.PER_DAY)]] },
  town: { text: `Uma cidade hipotética de ${M.TOWN} pessoas. Cinza: descartadas pelos dados até agora.`, facts: s => [["ainda compatíveis", `${M.LEFT[M.clueCount(M.U(s, 'pii'))]}`]] },
  identified: { text: "A única pessoa a quem todos os dados se encaixam. Nenhum dado, sozinho, a identificava.", facts: () => [['from', `${M.TOWN} people`], ["dados", `${M.CLUES.length}`]] },
  clues: { text: "Dados separados, cada um de uma fonte diferente, agregados.", facts: () => M.CLUES.map((c, j) => [c.what, `÷ ${c.keep} → ${M.LEFT[j + 1]}`]) },
  path: { text: "O caminho até uma conta protegida, passando por todas as camadas de autenticação.", facts: () => [['layers', `${M.LAYERS.length}`]] },
  account: { text: "A conta: só se abre depois de evidências de todas as camadas.", facts: s => [['owner', M.authAt(M.U(s, 'auth')).own > 3.9 ? 'in' : "no caminho"]] },
  layers: { text: "Autenticação multifator: conhecimento, posse, inerência. Cada camada precisa ser quebrada separadamente.", facts: () => M.LAYERS.map(l => [l.cat, `${l.what}: ${l.eg}`]) },
  owner: { text: "O dono tem todos os fatores: a senha, o celular, a impressão digital.", facts: () => [['factors', `${M.LAYERS.length} of ${M.LAYERS.length}`]] },
  attacker: { text: "Um invasor com uma senha roubada: passa pela primeira camada e é barrado na segunda.", facts: () => [['factors', `1 de ${M.LAYERS.length}`]] },
  shelf: { text: "Cinco programas legítimos em um computador.", facts: s => [["infectados agora", `${M.infectedAt(M.U(s, 'mal')).filter(Boolean).length}`]] },
  flaws: { text: "Todo sistema do mundo real tem erros ou falhas de projeto que podem ser explorados. As atualizações os corrigem.", facts: () => [["corrigidas por", "atualizações regulares de software"]] },
  virus: { text: "Um vírus: copia a si mesmo, obtém acesso de forma não autorizada, se anexa a programas legítimos e roda por conta própria.", facts: s => [["programas infectados", `${M.infectedAt(M.U(s, 'mal')).filter(Boolean).length} of ${M.PROGS.length}`]] },
  download: { text: "Um download gratuito não confiável: uma forma comum de o malware entrar.", facts: () => [['brought', "um vírus"]] },
  scanner: { text: "Software de verificação de vírus e malware: encontra as infecções e as remove.", facts: () => [["protege contra", 'infection']] },
  laptop: { text: "Um laptop se conectando ao que parece ser o Wi-Fi do café.", facts: () => [['joined', `“${M.NET.name}”`]] },
  rogue: { text: "Um ponto de acesso falso: um ponto de acesso sem fio que dá acesso não autorizado. Tudo o que passa por ele pode ser interceptado, analisado e modificado.", facts: () => [["nome exibido", `“${M.NET.name}”`]] },
  realap: { text: "O ponto de acesso verdadeiro do café, com o mesmo nome.", facts: () => [['name', `“${M.NET.name}”`]] },
  packets: { text: "Dados em trânsito por uma rede pública. Sem criptografia, podem ser lidos e alterados no caminho.", facts: () => [["pacotes por laço", `${M.NET.packets}`]] },
};
