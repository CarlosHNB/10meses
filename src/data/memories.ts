/**
 * ─────────────────────────────────────────────────────────────
 *  ARQUIVO CENTRAL DO PRESENTE — edite só aqui.
 * ─────────────────────────────────────────────────────────────
 *  FOTOS: coloque as fotos na pasta  public/fotos/  e escreva o
 *  caminho no campo `foto`, por exemplo:  foto: "/fotos/mes-1.jpg"
 *  Se `foto` ficar vazio (""), aparece a ilustração daquele mês.
 *
 *  MÚSICAS: coloque os arquivos de áudio na pasta  public/musicas/
 *  e escreva o caminho no campo `arquivo`, por exemplo:
 *  arquivo: "/musicas/cnco-1.mp3"
 *  `refrao` diz onde o refrão começa e termina (minuto:segundo).
 *  A vitrola toca só esse trecho, direto do arquivo.
 */

export const casal = {
  nomes: ["Carlos", "Elen"] as const,
  inicio: "22 de fevereiro de 2026",
  /** A mesma data em números (ano-mês-dia): é ela que faz o relógio da capa contar. */
  inicioISO: "2026-02-22",
  titulo: "Dez Meses & Um Natal",
  subtitulo: "um livro de histórias só nosso",
  /** A frase da folha de rosto, a página que aparece quando a capa se abre. */
  dedicatoria: "Dez meses cabem num livro. O resto a gente ainda vai escrever.",
  /** Como essa folha é endereçada. */
  dedicacao: {
    para: "Para Bbzinha",
  },
  /** As palavras que atravessam a faixa vermelha logo depois da capa. */
  juras: ["Eu te amo", "Je t’aime", "Te quiero", "I love you"],
  /** O rodapé da última página, logo abaixo da carta. */
  rodape: {
    titulo: "Eu e você, meu amor",
    frase: "que a gente continue escrevendo essa história",
    /** Fecha a linha do rodapé, emendada na data do começo. */
    paraSempre: "até as outras vidas",
  },
};

export type Mes = {
  numero: number;
  mes: string;
  titulo: string;
  legenda: string;
  foto: string;
};

/**
 * Os dez meses vão de março a dezembro: fevereiro é o marco zero (o dia em que
 * a gente começou) e o primeiro mês só fecha em março, o décimo em dezembro.
 */
export const meses: Mes[] = [
  {
    numero: 1,
    mes: "Março de 2026",
    titulo: "Onde tudo começou",
    legenda:
      "Tudo começou em fevereiro, no dia em que você segurou minha mão. De lá pra cá eu só quero somar meses com você.",
    foto: "/fotos/mes-01.jpg",
  },
  {
    numero: 2,
    mes: "Abril de 2026",
    titulo: "A vida tem sentido com você.",
    legenda: "Desde que você chegou na minha vida, eu comecei a me sentir vivo de novo.",
    foto: "/fotos/mes-02.jpg",
  },
  {
    numero: 3,
    mes: "Maio de 2026",
    titulo: "A melhor dupla",
    legenda:
      "Obrigado por me proporcionar novas experiências, meu amor. Viver tudo com você é incrível.",
    foto: "/fotos/mes-03.jpg",
  },
  {
    numero: 4,
    mes: "Junho de 2026",
    titulo: "Você é a minha certeza",
    legenda: "Desde o dia em que você chegou, eu tenho a certeza de que quero você para sempre.",
    foto: "/fotos/mes-04.jpg",
  },
  {
    numero: 5,
    mes: "Julho de 2026",
    titulo: "Combinandinhos",
    legenda: "Você está em tudo o que é meu, e isso me deixa muito feliz, amor.",
    foto: "/fotos/mes-05.jpg",
  },
  {
    numero: 6,
    mes: "Agosto de 2026",
    titulo: "O sorriso que me fortalece.",
    legenda: "Quando tudo aperta, eu lembro de você sorrindo, e isso me dá forças, meu amor.",
    foto: "/fotos/mes-06.jpg",
  },
  {
    numero: 7,
    mes: "Setembro de 2026",
    titulo: "Sempre ao seu lado",
    legenda: "Lado a lado, um passo de cada vez, e assim a gente chega longe.",
    foto: "/fotos/mes-07.jpg",
  },
  {
    numero: 8,
    mes: "Outubro de 2026",
    titulo: "Melhor com você",
    legenda:
      "Não precisa ser nada demais. Um dia comum do seu lado já é melhor do que qualquer dia sozinho.",
    foto: "/fotos/mes-08.jpg",
  },
  {
    numero: 9,
    mes: "Novembro de 2026",
    titulo: "Minha bbzinha",
    legenda:
      "Do início até agora o meu amor por você só aumentou. Do jeito que a gente é junto, eu não troco por nada.",
    foto: "/fotos/mes-09.jpg",
  },
  {
    numero: 10,
    mes: "Dezembro de 2026",
    titulo: "Dez meses e o nosso primeiro Natal",
    legenda:
      "Fechamos dez meses e é o nosso primeiro Natal. Obrigado por tudo esse ano, meu amor. Que a gente tenha muitos outros, sempre assim, do seu lado.",
    foto: "/fotos/mes-10.jpg",
  },
];

export type Cartao = {
  id: "paris" | "madri";
  cidade: string;
  pais: string;
  idioma: string;
  frase: string;
  traducao: string;
  recado: string;
  /** Como o cartão é endereçado, no idioma da cidade. */
  para: string;
  /** A despedida, também no idioma da cidade. */
  de: string;
};

export const cartoes: Cartao[] = [
  {
    id: "paris",
    cidade: "Paris",
    pais: "France",
    idioma: "Français",
    frase: "Tu es mon plus beau voyage.",
    traducao: "Você é a minha viagem mais bonita.",
    recado: "Um dia a gente toma um café aqui, reclamando do frio e do preço.",
    para: "Pour mon amour",
    de: "avec amour, Carlos",
  },
  {
    id: "madri",
    cidade: "Madrid",
    pais: "España",
    idioma: "Español",
    frase: "Contigo, todos los días saben a fiesta.",
    traducao: "Com você, todos os dias têm gosto de festa.",
    recado: "Se é em Madrid eu não sei, mas o nosso futuro é aqui, e minha casa é você.",
    para: "Para mi amor",
    de: "con amor, Carlos",
  },
];

export type Disco = {
  id: string;
  artista: "CNCO" | "One Direction";
  musica: string;
  /** Um recado seu — troque pelo trecho da música que é a cara de vocês. */
  dedicatoria: string;
  /** Caminho do arquivo de áudio dentro de public/ (ex.: "/musicas/cnco-1.mp3"). */
  arquivo: string;
  /** Começo e fim do refrão, em minuto:segundo. Só esse trecho toca. */
  refrao: [inicio: string, fim: string];
};

export const discos: Disco[] = [
  {
    id: "cnco-1",
    artista: "CNCO",
    musica: "Extraños",
    dedicatoria:
      "A gente começou como dois estranhos, mas hoje não consigo imaginar meus dias sem você.",
    arquivo: "/musicas/cnco-1.mp3",
    refrao: ["0:48", "1:21"],
  },
  {
    id: "cnco-2",
    artista: "CNCO",
    musica: "Tan Enamorados",
    dedicatoria: "Dez meses ao seu lado e eu continuo cada dia mais apaixonado por você.",
    arquivo: "/musicas/cnco-2.mp3",
    refrao: ["0:46", "1:15"],
  },
  {
    id: "cnco-3",
    artista: "CNCO",
    musica: "Mi Medicina",
    dedicatoria: "Você tem esse jeitinho de deixar meus dias melhores, mesmo sem perceber.",
    arquivo: "/musicas/cnco-3.mp3",
    refrao: ["0:10", "1:14"],
  },
  {
    id: "1d-1",
    artista: "One Direction",
    musica: "Little Things",
    dedicatoria:
      "São suas pequenas manias, seus sorrisos e seus detalhes que me fazem amar você ainda mais.",
    arquivo: "/musicas/1d-1.mp3",
    refrao: ["0:53", "1:16"],
  },
  {
    id: "1d-2",
    artista: "One Direction",
    musica: "I want to write you a song",
    dedicatoria: "Se eu pudesse, escreveria um livro para cada motivo que tenho para amar você.",
    arquivo: "/musicas/1d-2.mp3",
    refrao: ["0:05", "1:04"],
  },
  {
    id: "1d-3",
    artista: "One Direction",
    musica: "What Makes You Beautiful",
    dedicatoria:
      "Seu sorriso, seu jeitinho e tudo que faz você ser quem é tornam meus dias mais felizes. Eu amo cada detalhe seu.",
    arquivo: "/musicas/1d-3.mp3",
    refrao: ["0:29", "1:06"],
  },
];

/** O que está escrito embaixo do nome de cada artista, no alto da estante. */
export const estantes: { artista: Disco["artista"]; nota: string }[] = [
  { artista: "CNCO", nota: "para dançar agarradinhos" },
  { artista: "One Direction", nota: "para cantar juntinhos" },
];

export const carta = {
  /** A linha de data no alto do papel de carta: o dia em que começou a escrever. */
  data: "18 de dezembro de 2026",
  /** A data no envelope fechado, embaixo do selo: o dia da entrega. */
  entrega: "22 de dezembro de 2026",
  /** Como o envelope fechado é endereçado, embaixo do selo. */
  envelope: "Para Minha Esposa",
  saudacao: "Olá, meu amor!",
  /**
   * A música que toca quando a carta abre: o trecho do piano de "Perfect"
   * que vai de "But darling, just kiss me slow" até "you look perfect
   * tonight" (60s a 117s do vídeo original). Troque o arquivo em
   * public/musicas/ mantendo o mesmo nome, ou mude o caminho aqui.
   */
  trilha: {
    arquivo: "/musicas/perfect-carta.mp3",
    titulo: "Perfect",
    artista: "Ed Sheeran",
    nota: "no piano",
  },
  paragrafos: [
    "Hoje é dia 18/12/2026, o dia em que comecei a escrever esta cartinha, infelizmente não foi física. A semana anda bem diferente, como você sabe.",
    "Mas não é sobre isso que quero falar aqui, então vamos lá.",
    "Chegamos aos 10 meses e quase no fim do ano. Basicamente, vivemos quase um ano inteiro juntos e isso é muito legal. É meio que um preparativo para o próximo ano, quando de fato faremos 12 meses, embora às vezes pareça que já estamos juntos há um bom tempo.",
    "É muito doido pensar nisso. Quando eu paro para olhar para trás e vejo tudo que aconteceu desde que começamos, parece que foi ontem e ao mesmo tempo parece que você está na minha vida há muito mais tempo.",
    "Espero que, de alguma forma, este ano tenha sido bacana para você. Espero que você tenha sentido paz em alguns momentos, que tenha conseguido ficar feliz e que, principalmente, tenha ficado feliz por ter me escolhido.",
    "No meu caso, foi exatamente isso. Foi ótimo passar este ano com você. Foi muito bom ter você comigo durante todos esses meses e saber que vou passar os outros ao seu lado também me deixa bastante feliz.",
    "Meu celular meio que quebrou, então provavelmente na madrugada do dia 22 vou acabar postando as mesmas fotos antigas. Sinto muito, amor. Eu queria que fossem novas também. Queria ter mais fotos nossas para colocar, mas infelizmente não vai dar dessa vez.",
    "Mas acho que, no fim, não importa tanto se as fotos são antigas. O que importa é tudo que aconteceu nelas e tudo que a gente ainda vai viver depois delas.",
    "Acho que este ano foi de muito aprendizado, né? Principalmente sobre como fazer nosso relacionamento fluir, porque ele nasceu bem rápido e foi seguindo. A gente simplesmente foi vivendo e aprendendo um com o outro.",
    "Até hoje ainda descubro algo novo sobre você. E eu gosto disso. Gosto de continuar conhecendo você, seus jeitos, suas manias, suas ideias e até aquelas pequenas coisas que você provavelmente nem percebe que faz.",
    "Estou ansioso para o dia 24 também. Vai ser o primeiro Natal que realmente quero comemorar, pois desta vez tenho alguém por quem vale a pena estar lá.",
    "Você.",
    "E isso mudou bastante a forma como eu vejo essa data.",
    "Assim como no Ano-Novo também, embora para este eu tenha uma visão um pouco diferente.",
    "Não sei se vamos conseguir assistir a “O Grinch” no dia 24, mas só de estar com você já é ótimo, amor. Se der para assistir, perfeito. Se não der, tudo bem também. O que eu quero mesmo é estar com você.",
    "Em relação ao Ano-Novo, quando o relógio der meia-noite, teremos vencido uma etapa e vamos começar outra. Mais 365 dias, dessa vez de fato um ano inteiro juntos.",
    "Só que provavelmente com um desafio bem maior, que será a nossa casa. Uma vida juntos mesmo.",
    "E eu me sinto super disposto para fazer tudo dar certo.",
    "Quero muito que dê certo. Quero construir tudo isso com você, dividir as coisas boas e as não tão legais assim.",
    "Espero que você se sinta tão feliz quanto eu com tudo isso, amor.",
    "O próximo ano já vai começar legal, ao menos espero, se der tudo certo no banco de horas ou na troca, pois já temos uma pousada para ir e isso é muito foda, amor!",
    "Embora não seja uma nova, o importante é que será com você, e isso logo no segundo dia do ano. Já vamos começar com o pé direito.",
    "Mas nada de Bolsonaro!",
    "Só quero te agradecer por todas as coisas que fez por mim neste ano e durante esses 10 meses. Todas as brincadeiras, os sorrisos, a entrega, a compaixão, o carinho, o amor e por tudo o que você me deu.",
    "Principalmente aquelas coisas que não têm preço.",
    "Os momentos que passamos juntos, as conversas, os abraços, as risadas, as vezes em que você esteve comigo quando eu precisava e até aquelas coisas pequenas que talvez pareçam bobas, mas que para mim significam muito.",
    "Obrigado por não largar minha mão nesses 10 meses.",
    "Obrigado por me fazer ver o lado bom da vida e o quanto é maravilhoso estar ao seu lado. Agradeço por ter me escolhido e por ter me dado a chance de ser o seu amor.",
    "De verdade, eu sou muito feliz por isso.",
    "Eu sei que nem tudo foi perfeito e que ainda temos muita coisa para aprender um com o outro. Mas acho que isso também faz parte. A gente está construindo tudo enquanto vive, e eu gosto de saber que estou fazendo isso com você.",
    "A partir do próximo ano, nossa vida vai ser bem maluca, cheia de planos, projetos, sonhos realizados e outros para realizar.",
    "É quando vou fazer de tudo para juntar dinheiro e, assim, conseguir te levar para a França e te pedir em casamento. Depois, casar com você, juntar mais dinheiro e te levar de vez para a Espanha, para então começarmos tudo do zero novamente.",
    "E não importa quantas vezes eu tenha que começar do zero com você.",
    "Eu começaria de novo quantas vezes fosse necessário.",
    "Porque sei que ao seu lado vai dar certo. Nós vamos conseguir.",
    "Talvez algumas coisas demorem, talvez apareçam dificuldades e talvez nem tudo aconteça exatamente do jeito que estamos imaginando agora. Mas eu sei que, se for com você, vai valer a pena.",
    "Te amo muito, meu amor.",
    "Você chegou e vem fazendo uma diferença enorme na minha vida. E eu sempre vou deixar isso bem claro.",
    "Eu voltei a me empenhar nos estudos. Tenho cursos para fazer, EAD e presenciais. Vou me esforçar bastante nas aulas de espanhol para conseguir te dar uma vida bacana na Espanha e realizar esse sonho que você tanto almeja.",
    "E eu fico feliz até com isso, porque agora tenho mais motivos para correr atrás das coisas. Não é só por mim. É por nós também.",
    "Juntos, de mãos dadas, construiremos um futuro muito bom de viver, bbzinha.",
    "Fico muito feliz por tudo isso ser com você.",
    "O próximo passo agora é te levar para a França, e vou correr atrás disso desde o primeiro dia de 2027. Vamos conseguir. Um passo de cada vez, sem precisar fazer tudo de uma vez. A gente vai juntando dinheiro, planejando, trabalhando e uma hora vai chegar.",
    "E quando chegar, vai ser muito bom olhar para trás e lembrar de tudo que a gente passou para conseguir.",
    "Amo você de todo o meu coração!",
    "Feliz 10 meses, meu amor! ❤️",
    "Espero que tenha gostado do que fiz. Pensei em fazer mais coisas, pensei em algumas ideias, mas em algum momento olhei e pensei que só o que fiz já iria te deixar feliz.",
    "E espero que tenha deixado mesmo.",
    "Porque, no fim, é isso que eu mais quero. Te fazer feliz, estar ao seu lado e continuar sendo alguém que você tenha orgulho de ter escolhido.",
    "Obrigado por esses 10 meses.",
    "Obrigado por este ano.",
    "Obrigado por todos os momentos, por todo carinho e por tudo que você fez por mim.",
    "E obrigado principalmente por ter escolhido ficar.",
    "Que venham os próximos meses, os próximos anos, nossa casa, nossas viagens, a França, a Espanha, o casamento, nossos planos, nossos perrengues, nossas conquistas e tudo aquilo que ainda nem fazemos ideia que vamos viver.",
    "Eu quero viver tudo isso com você.",
    "Não importa quantas vezes a gente precise começar de novo, nem quantas coisas apareçam no caminho.",
    "Se for com você, eu vou.",
    "Eu te amo muito, minha bbzinha. ❤️",
  ],
  /** A linha em destaque antes da assinatura; vazia, não aparece. */
  despedida: "",
  assinatura: "Carlos",
  /** O fecho impresso no fim da carta, depois da assinatura. */
  de: "Carlos Henrique",
  para: "Elen Ambrosio",
};
