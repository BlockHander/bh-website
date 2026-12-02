// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every person, message, network and log is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const sci = v => { const e = Math.floor(Math.log10(v)); return `${(v / 10 ** e).toFixed(1)} × 10<sup>${e}</sup>`; };
const time = s => s < 86400 ? `${(s / 3600).toFixed(1)} hours` : `${sci(s / M.YEAR_S)} years`;
const n0 = v => Math.round(v).toLocaleString('en-US');
const [KP, KF, KR] = M.KINDS;
const lst = a => `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Introdução à segurança", sub: "engenharia social, senhas, Wi-Fi público e IA",
    body: `
      <p class="lede">Um adversário raramente ataca um sistema de frente. Ele procura a entrada mais fácil: uma pessoa que pode ser convencida a agir, uma senha que pode ser adivinhada, uma rede que pode ser falsificada.</p>
      <p>A figura executa três dessas vias contra um único alvo, uma após a outra. Uma <b>mensagem</b> feita para o alvo clicar (engenharia social); uma sequência de <b>tentativas</b> de adivinhar uma senha fraca (autenticação fraca); e uma <b>rede Wi-Fi falsa</b> com quase o mesmo nome da do café, que repassa o tráfego do alvo ao adversário (Wi-Fi público).</p>
      <p>Este capítulo é a Unidade 1 de AP Cybersecurity, com cerca de ${M.PERIODS} aulas no currículo do curso. Ele cobre engenharia social (1.1), sinais de um ataque a senhas e autenticação mais forte (1.2), adversários e ataques a redes públicas (1.3), como os adversários usam a IA (1.4) e como os defensores a usam (1.5).</p>
      <p>A unidade inicia as três habilidades do curso: explicar como uma vulnerabilidade cria <b>risco</b>, encontrar maneiras de <b>mitigá-lo</b> e <b>detectar</b> ataques a partir de sinais de atividade suspeita nos logs, chamados de <b>indicadores de comprometimento</b> (IoCs). A prova pondera habilidades, não unidades: ${lst(M.SKILLS)} valem ${M.SKILL_W} cada uma da seção de múltipla escolha.</p>`,
    cam: { target: [ST.open - 0.2, 1.2, -0.6], az: -4, el: 26, dist: 44 }, lit: 'adversary', look: {}, scene: 'open',
    fig: "Três vias de ataque",
  },
  {
    kicker: '1.1', title: "Engenharia social", sub: "manipular pessoas, não máquinas",
    body: `
      <p class="lede">Os ataques de <b>engenharia social</b> usam táticas psicológicas para manipular os usuários a revelar informações sensíveis, baixar um arquivo malicioso ou clicar em um link malicioso.</p>
      <p>Fazer o alvo revelar informações se chama <b>elicitação</b>. As outras duas ações dão ao adversário um caminho para o dispositivo do alvo ou para uma página onde o alvo digita uma senha.</p>
      <p>A engenharia social pode ser feita pessoalmente, mas muitas vezes é feita por <b>e-mail</b>, por <b>mensagem de texto</b> ou por <b>mensagens de redes sociais</b>. A figura envia uma mensagem por cada canal e mostra a ação que ela busca: por ${M.CHANNELS[0][1]}, ${M.ACTIONS[0]}; por ${M.CHANNELS[1][1]}, ${M.ACTIONS[1]}; por ${M.CHANNELS[2][1]}, ${M.ACTIONS[2]}.</p>
      <p>Não é preciso nenhuma falha técnica: o ataque funciona se o alvo fizer o que a mensagem pede. Por isso a defesa começa em reconhecer a mensagem.</p>`,
    cam: { target: [ST.se - 0.2, 2.2, 0], az: -4, el: 8, dist: 40 }, lit: 'channels', look: {}, scene: 'se',
    fig: "Três canais, três ações",
  },
  {
    kicker: '1.1', title: "Intimidação e urgência", sub: "por que as pessoas agem antes de pensar",
    body: `
      <p class="lede">Os adversários costumam usar duas táticas psicológicas. A <b>intimidação</b> é ameaçar o alvo com consequências negativas se ele não obedecer. A <b>urgência</b> é criar motivos para o alvo agir rápido.</p>
      <p>As duas se apoiam em princípios psicológicos comuns. A intimidação aproveita a aversão natural do ser humano a consequências negativas: ao chamar a atenção para elas, o adversário usa o <b>medo</b> para levar o alvo a agir. A urgência aproveita a resposta natural de reagir rápido a necessidades com prazo: um alvo que se sente pressionado a responder <b>não para para pensar</b> se a ação é razoável ou segura.</p>
      <p>A figura destaca, uma a uma, as pistas de um e-mail de phishing hipotético:</p>
      ${pre(M.EMAIL)}
      <p>Urgência: “em até ${M.DEADLINE_H} horas”, no assunto e de novo no corpo. Intimidação: a conta “excluída permanentemente”, os arquivos “perdidos”. E mais dois indicadores: o domínio do remetente <code>papertrai1-support.example</code> imita o verdadeiro <code>papertrail.example</code> com um 1 no lugar do l, e o link leva a esse domínio parecido.</p>
      <p>A resposta segura é ir devagar: não use o link da mensagem; vá você mesmo ao site ou ao app de verdade e confira.</p>`,
    cam: { target: [ST.cues + 0.9, 2.4, 0], az: 0, el: 6, dist: 50 }, lit: 'cuetags', look: {}, scene: 'cues',
    fig: "As pistas de um e-mail de phishing",
  },
  {
    kicker: '1.1', title: "O que as vítimas perdem", sub: "informações, códigos e o controle de um dispositivo",
    body: `
      <p class="lede">O estrago de um ataque de engenharia social depende do que a vítima entrega.</p>
      <p><b>Informações pessoais</b> que podem levar à falsificação de identidade: nome, número de telefone, endereço, local de trabalho, nomes de animais de estimação, data de nascimento. São os mesmos dados que muitos sites usam como <b>perguntas de segurança</b> para verificar a identidade. Na figura, ${M.INFO.map(([k]) => k).join(', ')} da vítima chegam ao adversário, que responde “${M.CHALLENGE.q}” com “${M.CHALLENGE.a}”.</p>
      <p><b>Informações seguras</b>, como uma <b>senha de uso único</b> (OTP) ou um código de login. Com o código ${M.OTP}, o adversário pode entrar em um serviço <b>como a vítima</b>.</p>
      <p><b>Malware.</b> Um download ou um clique pode instalar malware no dispositivo, roubar informações do navegador (aqui, ${lst(M.STOLEN)}) ou levar a vítima a um site onde suas credenciais de login são capturadas.</p>`,
    cam: { target: [ST.impact, 2.2, 0], az: 0, el: 8, dist: 36 }, lit: 'handed', look: {}, scene: 'impact',
    fig: "Informações, um código, malware",
  },
  {
    kicker: '1.2', title: "Sinais de um ataque a senhas", sub: "lendo o log de login de uma conta",
    body: `
      <p class="lede">Em um <b>ataque online a senhas</b>, os adversários tentam entrar em um dispositivo ou serviço usando senhas comuns, padrões comuns de senha ou senhas roubadas.</p>
      <p>Sinais de um, em um log de logins: <b>muitas tentativas fracassadas em pouco tempo</b>, tentativas de login em <b>horários incomuns</b> e tentativas de <b>dispositivos desconhecidos</b>.</p>
      <p>A atividade de uma conta hipotética:</p>
      ${pre([M.LOG_HEAD, ...M.LOG.map(M.logLine)])}
      <p>O dono entra de um único laptop conhecido às ${M.HOME.ip}, nos fins de semana e à noite (azul no gráfico). Então, de madrugada em uma terça-feira, ${M.failsFrom(M.ATTACK.ip)} tentativas fracassadas vêm de um dispositivo desconhecido em ${M.ATTACK.ip}, com ${M.ATTACK.every} s entre elas, ${M.BURST_S} s da primeira à última: todos os sinais ao mesmo tempo (vermelho). O sucesso que vem em seguida é a pior linha do log: o ataque funcionou, e a conta já não é só do dono.</p>
      <p>Uma rajada tão regular é um script, não uma pessoa digitando. Contar as falhas por endereço IP e por minuto é como um defensor a percebe.</p>`,
    cam: { target: [ST.log - 1.6, 3.2, 0], az: 0, el: 4, dist: 64 }, lit: 'burst', look: {}, scene: 'log',
    fig: "Uma rajada de logins fracassados",
  },
  {
    kicker: '1.2', title: "Autenticação fraca", sub: "padrões e dicionários montados a partir de uma vida",
    body: `
      <p class="lede">Muita gente cria senhas com padrões comuns, e os adversários os conhecem.</p>
      <p>Os padrões: começar com uma ou duas palavras, somar um número de dois dígitos (muitas vezes um ano) e pôr um caractere especial no fim; incluir nomes de familiares ou de animais de estimação; incluir datas de importância pessoal.</p>
      <p>Então o adversário monta um <b>dicionário</b> de senhas possíveis com informações pessoais reunidas sobre o alvo (aniversário, data de casamento, nomes de animais e de familiares), e uma <b>ferramenta automatizada</b> as envia uma após a outra.</p>
      <p>Na figura, o adversário conhece o animal de estimação (${M.TARGET.pet}), a irmã (${M.TARGET.sister}) e o mês e o ano de nascimento (${M.TARGET.month}/${M.TARGET.born}) de um alvo hipotético. ${D()} dá ${M.DICT.length} candidatos. A senha do alvo, ${M.SECRET}, segue o padrão à risca: é a tentativa ${M.HIT + 1}.</p>`,
    cam: { target: [ST.dict - 0.9, 2.6, 0], az: 0, el: 6, dist: 52 }, lit: 'dictionary', look: {}, scene: 'dict',
    fig: "Um dicionário a partir de informações pessoais",
  },
  {
    kicker: '1.2', title: "Longa, aleatória e única", sub: "senhas que um dicionário não encontra",
    body: `
      <p class="lede">Os usuários devem criar senhas <b>longas</b>, <b>aleatórias</b> e <b>únicas</b>, e evitar nomes, datas ou outras palavras ou números de significado pessoal.</p>
      <p>Longa e aleatória tornam a adivinhação inútil. A figura conta as senhas que um atacante precisa tentar (escala logarítmica), a ${M.RATE.toLocaleString('en-US')} tentativas por segundo hipotéticas; em média, a certa aparece na metade:</p>
      ${tbl(['password', 'possible', "tempo médio"], M.KINDS.map(k => [`${k.name}<br><code>${esc(k.ex)}</code>`, `${k.how} = ${sci(k.count)}`, time(M.avgSeconds(k))]))}
      <p>O padrão cai em ${time(M.avgSeconds(KP))}, e um dicionário com as palavras do próprio alvo é bem menor ainda. Cinco palavras aleatórias levam cerca de ${time(M.avgSeconds(KF))}.</p>
      <p>Ser <b>única</b> importa porque senhas roubadas são testadas em outros sites: uma senha reaproveitada de um site invadido nem é um palpite.</p>
      <p>Um <b>gerenciador de senhas</b> pode gerar e guardar senhas fortes (como os 16 caracteres aleatórios), ou o usuário pode criar <b>frases-senha</b> longas e únicas para suas contas.</p>`,
    cam: { target: [ST.strength + 0.2, 2.2, 0], az: 0, el: 6, dist: 30 }, lit: 'krandom', look: {}, scene: 'strength',
    fig: "Quantas senhas tentar",
  },
  {
    kicker: '1.2', title: "Autenticação multifator", sub: "uma senha sozinha não basta",
    body: `
      <p class="lede">Quando disponível, os usuários devem ativar a <b>autenticação multifator</b> (MFA), que exige uma prova extra de identidade, como um código de uso único, além da senha.</p>
      <p>A MFA é uma camada extra de segurança: uma senha adivinhada, obtida por phishing ou roubada, sozinha, já não abre a conta.</p>
      <p>A figura executa o mesmo formulário de login duas vezes. Um adversário com a senha roubada passa da primeira etapa e depois é solicitado a informar o código enviado ao celular do dono, que ele não tem: negado. O dono digita a mesma senha e depois o código (${M.MFA_CODE}, hipotético) do celular: entrou.</p>
      <p>A MFA é um dos motivos pelos quais os ataques da 1.1 pedem códigos de uso único. Uma vítima que lê o código em voz alta para um adversário entrega também o segundo fator: um serviço de verdade nunca pede isso.</p>`,
    cam: { target: [ST.mfa - 0.2, 2.0, 0], az: 0, el: 8, dist: 28 }, lit: 'factor', look: {}, scene: 'mfa',
    fig: "Uma senha roubada, depois um código",
  },
  {
    kicker: '1.3', title: "Adversários", sub: "habilidade e motivação",
    body: `
      <p class="lede">Os adversários podem ser classificados por seus <b>níveis de habilidade</b>.</p>
      <p>Os <b>adversários de baixa habilidade</b> dependem de ferramentas cibernéticas maliciosas criadas por outros, que podem ser compradas online. As ferramentas que eles usam exploram <b>vulnerabilidades conhecidas</b>.</p>
      <p>Os <b>adversários de alta habilidade</b> conseguem criar novas ferramentas cibernéticas maliciosas ou modificar as existentes para se adaptar a novas técnicas e ferramentas de defesa. Também podem descobrir vulnerabilidades não documentadas, conhecidas como <b>zero days</b>.</p>
      <p>Na figura, o adversário de baixa habilidade compra uma ferramenta e a usa em uma das ${M.KNOWN_VULNS} vulnerabilidades conhecidas do sistema; o de alta habilidade cria uma e encontra uma vulnerabilidade que ninguém tinha listado.</p>
      <p>Os adversários também têm uma variedade de <b>motivações</b>: ${lst(M.MOTIVES)}. Saber quem é o adversário, e por quê, diz ao defensor o que ele provavelmente atacará e com que intensidade.</p>`,
    cam: { target: [ST.adv - 1.4, 2.2, 0], az: 0, el: 10, dist: 50 }, lit: 'highskill', look: {}, scene: 'adv',
    fig: "Baixa habilidade e alta habilidade",
  },
  {
    kicker: '1.3', title: "O evil twin", sub: "uma rede sem fio parecida",
    body: `
      <p class="lede">Em um ataque de <b>evil twin</b> (gêmeo maligno), o adversário monta o próprio ponto de acesso sem fio (WAP) com um identificador de conjunto de serviços (SSID), o nome da rede, parecido ou idêntico ao de uma rede-alvo.</p>
      <p>As vítimas podem selecionar e conectar-se ao evil twin sem perceber, permitindo que o adversário capture o tráfego de rede delas. Na figura, a rede de um café (hipotética) é “${M.SSID.real}”; a do adversário, ao lado, é “${M.SSID.twin}”. O laptop entra na gêmea, e todo pacote passa pelas mãos do adversário.</p>
      <p>O que o adversário consegue ler depende do protocolo. Ele <b>não consegue ler o tráfego que usa um protocolo criptografado, como o HTTPS</b>: esses pacotes continuam selados. Uma <b>consulta DNS</b> sem criptografia (o laptop perguntando onde fica ${M.DNSQ}) pode ser lida e mostra quais sites a vítima visita.</p>
      <p>A defesa: verifique se o nome de qualquer rede sem fio em que você entra <b>corresponde exatamente</b> ao nome da rede em que pretende entrar. Uma rede falsa também pode exibir uma página de login falsa (um captive portal) pedindo a senha de uma conta; não a forneça.</p>`,
    cam: { target: [ST.twin - 0.6, 1.2, 0.4], az: -4, el: 30, dist: 44 }, lit: 'eviltwin', look: {}, scene: 'twin',
    fig: "Um evil twin",
  },
  {
    kicker: '1.3', title: "Jamming e war driving", sub: "mais dois ataques sem fio",
    body: `
      <p class="lede">Em um ataque de <b>jamming</b> (interferência), o adversário inunda uma área com um sinal eletromagnético (EM) forte, na mesma faixa de frequência da rede sem fio.</p>
      <p>O sinal de interferência impede o tráfego legítimo entre o ponto de acesso (AP) e seus usuários. Um ataque que impede os usuários de acessar recursos é um ataque de <b>negação de serviço</b> (DoS). À esquerda da figura, enquanto o jammer está ligado, o tráfego dos usuários para.</p>
      <p>Em um ataque de <b>war driving</b>, os adversários tentam detectar os <b>beacons</b> da rede sem fio, os anúncios que um ponto de acesso emite, enquanto dirigem ou andam ao redor do alvo.</p>
      <p>Um sinal detectado diz ao adversário o tipo de rede sem fio usada (aqui o hipotético “${M.BEACON.ssid}”, ${M.BEACON.security}) e mostra onde o sinal se estende <b>para fora do prédio</b>. À direita, o carro capta a rede dos funcionários em cerca de ${Math.round(M.HEARD_FRAC * 100)}% do seu percurso, todo fora das paredes: lugares de onde um adversário poderia agir sem nunca entrar.</p>`,
    cam: { target: [ST.jam + 1.0, 0.6, 0], az: -2, el: 38, dist: 64 }, lit: 'jammer', look: {}, scene: 'jam',
    fig: "Um jammer; um carro ouvindo beacons",
  },
  {
    kicker: '1.3', title: "Protegendo dados em Wi-Fi público", sub: "criptografia e uma VPN",
    body: `
      <p class="lede">A maioria dos protocolos da internet é criptografada para proteger o tráfego de rede. Mas nem tudo é, então as pessoas podem pesar a <b>sensibilidade dos seus dados</b> ao decidir se entram ou não em uma rede Wi-Fi sem criptografia.</p>
      <p>Alguns dados, como as <b>consultas DNS</b>, podem ficar vulneráveis em uma rede sem criptografia: qualquer pessoa por perto, ou o dono da rede, poderia descobrir quais sites estão sendo visitados.</p>
      <p>As pessoas podem considerar uma <b>rede privada virtual</b> (VPN), que criptografa todo o tráfego até o sistema do operador da VPN. Na figura, o tráfego segue dentro do túnel, passando pelo ponto de acesso do café e pelo provedor de serviço, que só veem dados criptografados.</p>
      <p>A VPN não torna o tráfego invisível para todo mundo. Ele é descriptografado no servidor da VPN: <b>o provedor da VPN pode ver o tráfego</b>. Uma VPN transfere a confiança do café e do provedor de serviço para o operador da VPN.</p>
      <p>Juntos, os hábitos são: entrar só na rede cujo nome corresponde exatamente ao da que você quer, preferir conexões criptografadas, como o HTTPS, e usar uma VPN quando os dados importam.</p>`,
    cam: { target: [ST.vpn, 0.8, 0], az: -4, el: 20, dist: 50 }, lit: 'tunnel', look: {}, scene: 'vpn',
    fig: "Um túnel VPN",
  },
  {
    kicker: '1.4', title: "Vozes clonadas por IA", sub: "falsificação de identidade e um segredo compartilhado",
    body: `
      <p class="lede">Os adversários podem usar ferramentas com IA que aproveitam <b>amostras de voz e de imagem</b> existentes de uma pessoa para criar um avatar digital dela.</p>
      <p>Com uma delas, o adversário pode se passar por alguém ao telefone ou até em uma chamada de vídeo, o que pode levar a prejuízo financeiro ou ao compartilhamento de informações sensíveis ou privadas. À medida que mais organizações adotam a <b>autenticação por voz</b>, a imitação de voz tem um impacto potencial maior.</p>
      <p>Na figura (hipotética), ${M.VOICE_S} s da voz de um adolescente, tirados de ${M.POSTS} vídeos públicos, bastam para uma ferramenta cloná-la. A voz clonada liga para um parente, desesperada, pedindo dinheiro para a fiança.</p>
      <p>A proteção: estabeleça <b>segredos compartilhados</b> com amigos próximos e parentes, uma palavra ou frase secreta que só vocês dois conhecem, para se autenticarem em situações de alto risco. O parente pede a palavra, e o clone não tem resposta.</p>
      <p>E ative a <b>MFA</b>: se um adversário clonar uma voz para entrar em um sistema com autenticação por voz, exigir um segundo fator ainda pode mantê-lo do lado de fora.</p>`,
    cam: { target: [ST.clone - 1.4, 2.6, 0], az: 0, el: 6, dist: 50 }, lit: 'fakecall', look: {}, scene: 'clone',
    fig: "Uma voz clonada liga",
  },
  {
    kicker: '1.4', title: "IA generativa em um ataque", sub: "phishing, vazamentos, envenenamento e reconhecimento",
    body: `
      <p class="lede">As ferramentas de IA generativa, como os <b>modelos de linguagem de grande porte</b> (LLMs), ajudam os adversários de várias maneiras.</p>
      <p><b>Phishing em qualquer idioma.</b> A linguagem pouco natural era uma forma de identificar phishing escrito por quem não é falante nativo. Com um LLM, mensagens em qualquer idioma do alvo parecem escritas por um falante nativo, e esse sinal desaparece.</p>
      <p><b>Extração de informações.</b> Os adversários podem criar prompts que extraem informações seguras ou sensíveis de um LLM; elas podem vir da <b>entrada do usuário</b> e dos grandes conjuntos de dados usados para treinar o modelo. <b>Envenenamento.</b> Os adversários podem publicar ou modificar sites com informações falsas para que entrem no conjunto de treinamento de um LLM e o modelo as repita (na figura, um número falso de central de ajuda).</p>
      <p><b>Reconhecimento e código.</b> As ferramentas de IA podem varrer a internet para reunir o que um alvo postou em redes sociais e sites públicos, e as ferramentas de programação com IA podem ajudar a escrever novo malware, modificar o código de uma aplicação para agir de forma maliciosa ou encontrar vulnerabilidades em grandes bases de código.</p>
      <p>Proteções: não insira dados pessoais ou sensíveis em ferramentas de IA como chatbots ou assistentes virtuais (algumas realimentam o treinamento com a entrada do usuário) e avalie com cuidado o que a IA produz, verificando em fontes confiáveis, estáveis e que não sejam de IA.</p>`,
    cam: { target: [ST.llm - 1.0, 2.8, 0], az: 0, el: 6, dist: 50 }, lit: 'llm', look: {}, scene: 'llm',
    fig: "Um LLM usado contra seus usuários",
  },
  {
    kicker: '1.5', title: "IA na defesa, com um revisor", sub: "configurações, código e regras de detecção",
    body: `
      <p class="lede">Os defensores também usam ferramentas com IA, e a regra é sempre a mesma: uma pessoa qualificada revisa a recomendação antes de ela ser usada.</p>
      <p>As ferramentas de IA podem revisar <b>configurações de segurança</b>, como regras de firewall e controles de acesso, e recomendar opções mais seguras: conferidas por um <b>técnico de segurança</b> qualificado. Podem analisar o <b>código de aplicações</b> para identificar vulnerabilidades e recomendar mitigações: revisadas por um <b>programador</b> qualificado. Podem sugerir <b>regras para sistemas automatizados de detecção</b>: revisadas por um <b>engenheiro de detecção</b> qualificado antes de serem adicionadas.</p>
      <p>Na figura (hipotética), uma ferramenta faz ${M.RECS.length} recomendações:</p>
      ${tbl(['recommendation', "revisado por", 'result'], M.RECS.map(r => [`${r.kind}: ${r.text}`, r.who, r.ok ? 'approved' : 'rejected']))}
      <p>${M.APPLIED} estão corretas e vão para o sistema em produção. A última deixaria todos os usuários sem acesso ao servidor de arquivos, então o técnico a rejeita. A ferramenta é rápida; o revisor sabe para que serve o sistema.</p>`,
    cam: { target: [ST.review - 0.8, 2.2, 0], az: 0, el: 10, dist: 46 }, lit: 'reviewer', look: {}, scene: 'review',
    fig: "Toda recomendação revisada",
  },
  {
    kicker: '1.5', title: "Detecção mais rápida e mais precisa", sub: "milhões de eventos, poucos alertas",
    body: `
      <p class="lede">Dos milhões de eventos digitais que acontecem em uma rede todos os dias, alguns provavelmente representam um adversário em ação. Os humanos não conseguem examinar todos com cuidado.</p>
      <p>Uma rede hipotética registra ${n0(M.EVENTS)} eventos por dia. Um analista que olha com cuidado um por minuto cobre ${M.PER_SHIFT} em um turno de ${M.SHIFT_H} horas: ${n0(M.DAYS_ALL)} turnos para os eventos de um dia.</p>
      <p>As ferramentas com IA podem ser <b>treinadas</b> para analisar rapidamente eventos digitais e separar os que provavelmente são maliciosos dos inofensivos. Se a ferramenta sinaliza ${(M.FLAG_RATE * 100).toFixed(2)}% deles, são ${n0(M.FLAGGED)} por dia: o turno de um analista.</p>
      <p>As ferramentas podem ser programadas para <b>alertar</b> o pessoal de cibersegurança quando detectam atividade provavelmente maliciosa, ou para tomar <b>ações corretivas específicas</b> conforme o tipo dela: na figura, bloquear o endereço ${M.BLOCKED_IP}.</p>
      <p>Assim, as equipes de detecção e resposta a ameaças pegam a atividade maliciosa e intervêm rápido, evitando perdas, prejuízos, danos e destruição na infraestrutura digital e nos dados.</p>`,
    cam: { target: [ST.triage - 2.4, 1.6, 0], az: 0, el: 14, dist: 46 }, lit: 'sorter', look: {}, scene: 'triage',
    fig: "Eventos separados em alertas",
  },
];
function D() { return `${M.D_WORDS.length} palavras × ${M.D_NUMS.length} números (${M.D_NUMS.join(', ')}) × ${M.D_SYMS.length} símbolos (${M.D_SYMS.join(' ')})`; }

const at = (s, k) => M.U(s, k);
export const PLATES = {
  target: { text: "O alvo: uma pessoa e um laptop. Cada via funciona pela pessoa, por uma senha ou pela rede.", facts: () => [['avenues', M.AVENUES.length]] },
  adversary: { text: "O adversário: tenta a entrada mais fácil.", facts: s => [['now', M.AVENUES[M.openAt(at(s, 'open')).k][2]]] },
  msg: { text: "Engenharia social: uma mensagem feita para o alvo clicar, baixar ou revelar.", facts: () => [["tópico da unidade", '1.1']] },
  login: { text: "Autenticação fraca: uma ferramenta automatizada tenta até uma senha funcionar.", facts: () => [["tópico da unidade", '1.2']] },
  wifi: { text: "Wi-Fi público: uma rede com nome parecido com o do café, operada pelo adversário.", facts: () => [['real', `“${M.SSID.real}”`], ['fake', `“${M.SSID.twin}”`]] },
  seadv: { text: "O adversário trabalha o comportamento do alvo com táticas psicológicas.", facts: () => [['tactics', "intimidação, urgência"]] },
  victim: { text: "Pede-se ao alvo que execute uma ação.", facts: () => M.ACTIONS.map((a, i) => [`${i + 1}`, a]) },
  channels: { text: "A engenharia social costuma ser feita por e-mail, mensagem de texto ou mensagens de redes sociais; também pode ser pessoalmente.", facts: s => [['now', M.CHANNELS[M.seAt(at(s, 'se')).k][1]]] },
  action: { text: "O que o adversário quer: informações (elicitação), um download malicioso ou um clique em um link malicioso.", facts: s => [['now', M.ACTIONS[M.seAt(at(s, 'se')).k]]] },
  email: { text: "Um e-mail de phishing hipotético. O serviço e os dois domínios são inventados (.example é reservado para exemplos).", facts: () => [['sender', 'papertrai1-support.example'], ["domínio real", 'papertrail.example']] },
  cuetags: { text: "Os indicadores: urgência e intimidação (as táticas), um remetente parecido e um link parecido.", facts: s => { const c = M.CUES[M.cuesAt(at(s, 'cues')).k]; return [['cue', c.kind], ['what', c.what]]; } },
  clock: { text: "Urgência: um motivo para agir agora, antes de parar para conferir.", facts: () => [['deadline', `${M.DEADLINE_H} hours`]] },
  victim2: { text: "A vítima entrega algo: informações, um código ou um clique que executa malware.", facts: s => [['now', M.IMPACTS[M.impactAt(at(s, 'impact')).k]]] },
  adv2: { text: "Então o adversário age como a vítima.", facts: () => [["resposta de segurança", M.CHALLENGE.a], ["código de uso único", M.OTP]] },
  account: { text: "A conta da vítima: perguntas de segurança e códigos de uso único ficam entre ela e o adversário, até a vítima entregá-los.", facts: () => [['challenge', M.CHALLENGE.q]] },
  handed: { text: "O que é entregue define o impacto: falsificação de identidade, um login como a vítima ou um dispositivo executando malware.", facts: () => [['information', M.INFO.map(([k]) => k).join(', ')], ['code', M.OTP], ['malware', M.MALWARE]] },
  logbook: { text: "O log de login de uma conta hipotética: dia e hora, endereço IP, dispositivo, resultado.", facts: () => [['entries', M.LOG.length], ['failed', M.LOG.filter(e => !e.ok).length]] },
  burst: { text: "Os sinais de um ataque online a senhas, todos de uma vez: muitas falhas em pouco tempo, em horário incomum, de um dispositivo desconhecido.", facts: () => [["endereço IP", M.ATTACK.ip], ["tentativas fracassadas", M.failsFrom(M.ATTACK.ip)], ['over', `${M.BURST_S} s`], ['then', "um sucesso"]] },
  known: { text: "Os logins do próprio dono: um laptop conhecido, à noite e nos fins de semana.", facts: () => [["endereço IP", M.HOME.ip], ['device', "um laptop conhecido"]] },
  personal: { text: "Informações pessoais reunidas sobre o alvo (hipotético).", facts: () => [['pet', M.TARGET.pet], ['sister', M.TARGET.sister], ['born', `${M.TARGET.month}/${M.TARGET.born}`]] },
  pattern: { text: "Um padrão comum: uma ou duas palavras, um número de dois dígitos (muitas vezes um ano), um caractere especial no fim.", facts: () => [['example', M.SECRET]] },
  dictionary: { text: "Toda combinação das palavras, dos números e dos símbolos comuns do alvo.", facts: () => [['candidates', M.DICT.length], ["a certa", `number ${M.HIT + 1}`]] },
  tool: { text: "A ferramenta automatizada envia um candidato após o outro.", facts: s => { const d = M.dictAt(at(s, 'dict')); return [["tentativas até agora", d.open ? M.HIT + 1 : Math.max(0, d.guess + 1)]]; } },
  tlogin: { text: "O login do alvo. Ele abre com a tentativa que coincide.", facts: s => [['state', M.dictAt(at(s, 'dict')).open ? `aberto por ${M.SECRET}` : 'locked']] },
  kpattern: { text: `O padrão comum: ${KP.how}.`, facts: () => [['possible', sci(KP.count)], ["tempo médio", time(M.avgSeconds(KP))]] },
  kphrase: { text: `Uma frase-senha de cinco palavras aleatórias: ${KF.how.replace(/<[^>]+>/g, '')}.`, facts: () => [['possible', sci(KF.count)], ["tempo médio", time(M.avgSeconds(KF))]] },
  krandom: { text: "Dezesseis caracteres aleatórios, como um gerenciador de senhas geraria.", facts: () => [['possible', sci(KR.count)], ["tempo médio", time(M.avgSeconds(KR))]] },
  form: { text: "Um login com MFA: a senha, depois um código de uso único.", facts: s => { const m = M.mfaAt(at(s, 'mfa')); return [['who', m.side ? 'owner' : 'adversary'], ['result', m.end > 0.5 ? (m.side ? "entrou" : 'denied') : '…']]; } },
  mfaadv: { text: "Um adversário com uma senha roubada. Sem o segundo fator, não basta.", facts: () => [['has', 'password'], ['lacks', "o código"]] },
  owner: { text: "O dono tem os dois fatores: a senha e o celular que recebe o código.", facts: () => [['code', M.MFA_CODE]] },
  factor: { text: "O segundo fator: um código de uso único enviado ao celular do dono, prova extra de identidade.", facts: () => [['code', M.MFA_CODE]] },
  system: { text: "Um sistema com vulnerabilidades conhecidas e uma não documentada.", facts: () => [['known', M.KNOWN_VULNS], ['undocumented', 1]] },
  zeroday: { text: "Um zero day: uma vulnerabilidade não documentada, encontrada por um adversário de alta habilidade.", facts: () => [['documented', 'no']] },
  lowskill: { text: "Baixa habilidade: depende de ferramentas feitas por outros, compradas online, que exploram vulnerabilidades conhecidas.", facts: () => [['tool', 'bought'], ['target', "vulnerabilidades conhecidas"]] },
  highskill: { text: "Alta habilidade: cria ou modifica ferramentas para se adaptar a novas defesas e pode descobrir zero days.", facts: () => [['tool', "criada ou modificada"], ['target', "zero days também"]] },
  twinlaptop: { text: "O laptop de um cliente: ele entra na rede que lhe disserem, pelo nome.", facts: () => M.NEARBY.map((n, i) => [`network ${i + 1}`, n]) },
  realap: { text: "O ponto de acesso verdadeiro do café (hipotético).", facts: () => [['SSID', M.SSID.real]] },
  eviltwin: { text: "O evil twin: o ponto de acesso do próprio adversário, com um SSID parecido. Tudo o que passa por ele pode ser capturado.", facts: () => [['SSID', M.SSID.twin], ["difere por", "um hífen"]] },
  internet: { text: "O resto da Internet: o gêmeo repassa o tráfego, então a vítima não percebe nada.", facts: () => [] },
  traffic: { text: "Os pacotes HTTPS continuam selados: o adversário não consegue lê-los. Uma consulta DNS sem criptografia pode ser lida.", facts: s => { const u = at(s, 'twin'); let k = -1; for (let j = 0; j < M.TWIN_PK; j++) if (M.twinPacket(u, j) >= 0) k = j; return [['packet', k < 0 ? '—' : M.isHttps(k) ? "HTTPS: ilegível" : `DNS: ${M.DNSQ}`]]; } },
  jamnet: { text: "Uma rede sem fio: um ponto de acesso e os dispositivos de seus usuários.", facts: s => [['traffic', M.jamAt(at(s, 'jam')).jam > 0.5 ? 'blocked' : 'flowing']] },
  jammer: { text: "Um jammer inunda a área com um sinal EM forte na faixa de frequência da rede: uma negação de serviço.", facts: s => [['jamming', M.jamAt(at(s, 'jam')).jam > 0.5 ? 'on' : 'off']] },
  building: { text: "O prédio do alvo. O sinal da rede dos funcionários se estende além das paredes (área sombreada).", facts: () => [['SSID', M.BEACON.ssid], ['security', M.BEACON.security]] },
  wardriver: { text: "Um war driver dirige ao redor do alvo, ouvindo beacons.", facts: s => { const p = M.lapPoint(at(s, 'jam')); return [['beacon', M.heard(p) ? 'heard' : "não ouvida"], ["parcela do percurso em que se ouve o sinal", `${Math.round(M.HEARD_FRAC * 100)}%`]]; } },
  hops: { text: "O caminho do seu tráfego até um site: o ponto de acesso do café, o provedor de serviço, o servidor VPN.", facts: () => M.VPN_HOPS.map(([, n], i) => [`${i + 1}`, n]) },
  tunnel: { text: "A VPN criptografa todo o tráfego até o sistema do operador da VPN.", facts: () => [["criptografado além de", "café, provedor de serviço"], ["legível em", "o servidor VPN"]] },
  vpnpk: { text: "Seu tráfego: selado dentro do túnel, legível depois do servidor VPN, inclusive pelo provedor da VPN.", facts: () => [] },
  posts: { text: "Vídeos públicos: amostras de voz que qualquer pessoa pode coletar (hipotético).", facts: () => [...M.SAMPLE_S.map((v, i) => [`post ${i + 1}`, `${v} s`]), ['total', `${M.VOICE_S} s`]] },
  voicetool: { text: "Uma ferramenta com IA que cria uma cópia digital de uma voz a partir de amostras.", facts: () => [] },
  fakecall: { text: "A voz clonada liga para um parente e pede dinheiro.", facts: () => [["soa como", "exatamente o alvo"]] },
  relative: { text: "O parente ouve uma voz conhecida, então a voz não prova nada.", facts: () => [] },
  secret: { text: "Um segredo compartilhado: uma palavra ou frase que só os dois conhecem, pedida em uma ligação de alto risco.", facts: () => [["o clone a conhece", 'no']] },
  llm: { text: "Um modelo de linguagem de grande porte: treinado com grandes conjuntos de dados e, em algumas ferramentas, também com os prompts dos usuários.", facts: s => [['step', M.LLM_STEPS[M.llmAt(at(s, 'llm')).k]]] },
  webpages: { text: "Páginas web que podem virar dados de treinamento. Uma foi plantada com informações falsas.", facts: () => [['planted', M.FALSE_FACT]] },
  prompt: { text: "O prompt de um usuário com dados pessoais, que algumas ferramentas guardam para treinamento.", facts: () => [['typed', M.PROMPT_SECRET]] },
  llmadv: { text: "Um adversário cria prompts para extrair de volta informações sensíveis.", facts: () => [] },
  phish: { text: "Phishing escrito por um LLM: fluente em qualquer idioma, então a redação pouco natural já não o entrega.", facts: () => M.LANGS.map(([l, t]) => [l, t]) },
  aitool: { text: "Uma ferramenta com IA revisando regras de firewall, controles de acesso, código e regras de detecção.", facts: () => [['recommendations', M.RECS.length]] },
  reviewer: { text: "Uma pessoa qualificada confere cada recomendação antes de ela ser usada.", facts: s => { const r = M.RECS[M.reviewAt(at(s, 'review')).k]; return [['reviewer', r.who], ['decision', r.ok ? 'approved' : 'rejected']]; } },
  production: { text: "O sistema em produção: só mudanças revisadas e aprovadas chegam a ele.", facts: () => [['applied', `${M.APPLIED} of ${M.RECS.length}`]] },
  rec: { text: "Uma recomendação em andamento.", facts: s => { const r = M.RECS[M.reviewAt(at(s, 'review')).k]; return [[r.kind, r.text]]; } },
  events: { text: "Os eventos que uma rede registra: logins, conexões, leituras de arquivos (números hipotéticos).", facts: () => [["um dia", n0(M.EVENTS)], ["turnos de analista para ler tudo", n0(M.DAYS_ALL)]] },
  sorter: { text: "Uma ferramenta com IA treinada para separar rapidamente os eventos provavelmente maliciosos dos inofensivos.", facts: () => [['flagged', `${(M.FLAG_RATE * 100).toFixed(2)}%`], ["alertas por dia", n0(M.FLAGGED)]] },
  alerts: { text: "Eventos classificados como provavelmente maliciosos, enviados adiante como alertas.", facts: () => [["um dia", n0(M.FLAGGED)]] },
  analyst: { text: "Um analista de segurança: consegue examinar algumas centenas de eventos por turno, não milhões.", facts: () => [["por turno", M.PER_SHIFT]] },
  response: { text: "Uma ação corretiva que a ferramenta toma sozinha para um tipo de atividade: bloquear a origem.", facts: () => [['blocked', M.BLOCKED_IP]] },
};
