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
  /** As palavras que atravessam a faixa vermelha logo depois da capa. */
  juras: ["Eu te amo", "Je t’aime", "Te quiero", "I love you"],
};

export type Mes = {
  numero: number;
  mes: string;
  titulo: string;
  legenda: string;
  foto: string;
};

export const meses: Mes[] = [
  {
    numero: 1,
    mes: "Fevereiro de 2026",
    titulo: "Sob o céu da noite",
    legenda: "Você pediu a selfie e eu nem estava pronto — no fim, a melhor da noite.",
    foto: "/fotos/mes-01.jpg",
  },
  {
    numero: 2,
    mes: "Março de 2026",
    titulo: "Ela riu primeiro",
    legenda: "Espelho do quarto, você olhando pra mim e rindo de uma piada que só você lembra.",
    foto: "/fotos/mes-02.jpg",
  },
  {
    numero: 3,
    mes: "Abril de 2026",
    titulo: "Um espelho no caminho",
    legenda: "Você sempre acha um espelho pra parar — e eu, com mochila nas costas, sempre acabo posando.",
    foto: "/fotos/mes-03.jpg",
  },
  {
    numero: 4,
    mes: "Maio de 2026",
    titulo: "Dia de sol",
    legenda: "Sol na cara, você de vestido florido e nenhum motivo pra sorrir assim. A gente sorriu.",
    foto: "/fotos/mes-04.jpg",
  },
  {
    numero: 5,
    mes: "Junho de 2026",
    titulo: "O espelho da praia",
    legenda: "Praia, areia em tudo e você insistindo na foto. Ficou boa mesmo desse jeito.",
    foto: "/fotos/mes-05.jpg",
  },
  {
    numero: 6,
    mes: "Julho de 2026",
    titulo: "Luz azul, você perto",
    legenda: "Música alta e você colada em mim. A melhor parte da festa era não precisar falar nada.",
    foto: "/fotos/mes-06.jpg",
  },
  {
    numero: 7,
    mes: "Agosto de 2026",
    titulo: "Sempre atrás de você",
    legenda: "Você na frente sorrindo, eu atrás rindo junto. Faz meses que é assim — e eu não troco nada.",
    foto: "/fotos/mes-07.jpg",
  },
  {
    numero: 8,
    mes: "Setembro de 2026",
    titulo: "Fim de tarde dourado",
    legenda: "Mochila nas costas, sol caindo e você do meu lado. Se depender de mim, a gente fica ali.",
    foto: "/fotos/mes-08.jpg",
  },
  {
    numero: 9,
    mes: "Outubro de 2026",
    titulo: "Tão de perto",
    legenda: "Foto tirada colado demais e mesmo assim é a minha favorita — porque tem você.",
    foto: "/fotos/mes-09.jpg",
  },
  {
    numero: 10,
    mes: "Novembro de 2026",
    titulo: "Coberto de batom",
    legenda: "Você me deu um monte de beijos antes da foto e mandou não limpar. Eu não limpei.",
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
  },
  {
    id: "madri",
    cidade: "Madrid",
    pais: "España",
    idioma: "Español",
    frase: "Contigo, todos los días saben a fiesta.",
    traducao: "Com você, todos os dias têm gosto de festa.",
    recado: "Doze uvas à meia-noite. Já aviso que os meus doze pedidos são o mesmo.",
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
    musica: "Reggaetón Lento (Bailemos)",
    dedicatoria: "Para dançar na sala, devagar, mesmo eu pisando no seu pé.",
    arquivo: "/musicas/cnco-1.mp3",
    refrao: ["0:45", "1:15"],
  },
  {
    id: "cnco-2",
    artista: "CNCO",
    musica: "Mamita",
    dedicatoria: "Toca e eu já sei que você vai cantar junto, mais alto que a música.",
    arquivo: "/musicas/cnco-2.mp3",
    refrao: ["0:45", "1:15"],
  },
  {
    id: "cnco-3",
    artista: "CNCO",
    musica: "Hey DJ",
    dedicatoria: "A que a gente sempre pede para repetir.",
    arquivo: "/musicas/cnco-3.mp3",
    refrao: ["0:45", "1:15"],
  },
  {
    id: "1d-1",
    artista: "One Direction",
    musica: "Little Things",
    dedicatoria: "O jeito que você franze o nariz quando ri. É dessas coisas que eu gosto.",
    arquivo: "/musicas/1d-1.mp3",
    refrao: ["0:45", "1:15"],
  },
  {
    id: "1d-2",
    artista: "One Direction",
    musica: "Night Changes",
    dedicatoria: "Dez meses passaram rápido. Essa aqui me lembra de aproveitar cada um.",
    arquivo: "/musicas/1d-2.mp3",
    refrao: ["0:45", "1:15"],
  },
  {
    id: "1d-3",
    artista: "One Direction",
    musica: "What Makes You Beautiful",
    dedicatoria: "Você nunca acredita quando eu digo. Então deixo eles cantarem por mim.",
    arquivo: "/musicas/1d-3.mp3",
    refrao: ["0:45", "1:15"],
  },
];

export const carta = {
  /** A linha de data no alto do papel de carta e no carimbo do envelope. */
  data: "Natal de 2026",
  saudacao: "Elen, meu amor,",
  paragrafos: [
    "Faz dez meses. Eu fiz as contas duas vezes porque não parecia certo: às vezes parece que foi ontem, às vezes parece que eu te conheço desde sempre.",
    "Eu não sou bom com palavras bonitas, você sabe. Então fiz este livro. Cada enfeite daquela árvore é um mês que eu não quero esquecer, e eu lembro de todos.",
    "Obrigado por rir das minhas piadas ruins, por ter paciência nos meus dias difíceis e por fazer um dia comum virar um dia bom só de aparecer.",
    "Este é o nosso primeiro Natal. Eu quero o segundo, o terceiro e todos os outros. E quero Paris e Madri com você, nem que demore.",
  ],
  despedida: "Feliz Natal, meu amor. E feliz dez meses.",
  assinatura: "Te amo. Carlos",
};
