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
  /** Como essa folha é endereçada e assinada. */
  dedicacao: {
    para: "Para Bbzinha",
    assinatura: "Carlos",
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
    recado: "Um dia a gente toma um café ali, reclamando do frio e do preço.",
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
    dedicatoria:
      "Dez meses ao seu lado e eu continuo cada dia mais apaixonado por você.",
    arquivo: "/musicas/cnco-2.mp3",
    refrao: ["0:46", "1:15"],
  },
  {
    id: "cnco-3",
    artista: "CNCO",
    musica: "Mi Medicina",
    dedicatoria:
      "Você tem esse jeitinho de deixar meus dias melhores, mesmo sem perceber.",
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
    dedicatoria:
      "Se eu pudesse, escreveria um livro para cada motivo que tenho para amar você.",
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
  /** A linha de data no alto do papel de carta e no carimbo do envelope. */
  data: "Natal de 2026",
  /** Como o envelope fechado é endereçado, embaixo do selo. */
  envelope: "Para Minha Esposa",
  saudacao: "Elen, meu amor,",
  paragrafos: [
    "Faz dez meses. Eu fiz as contas duas vezes porque não parecia certo: às vezes parece que foi ontem, às vezes parece que eu te conheço desde sempre.",
    "Eu não sou bom com palavras bonitas, você sabe. Então fiz este livro. Cada enfeite daquela árvore é um mês que eu não quero esquecer, e eu lembro de todos.",
    "Obrigado por rir das minhas piadas ruins, por ter paciência nos meus dias difíceis e por fazer um dia comum virar um dia bom só de aparecer.",
    "Este é o nosso primeiro Natal. Eu quero o segundo, o terceiro e todos os outros. E quero Paris e Madrid com você, nem que demore.",
  ],
  despedida: "Feliz Natal, meu amor. E feliz dez meses.",
  assinatura: "Te amo. Carlos",
};
