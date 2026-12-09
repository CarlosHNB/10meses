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
    titulo: "Era uma vez um café",
    legenda:
      "Pedi um café que eu nem tomei. Fiquei ocupado demais tentando não parecer nervoso.",
    foto: "/fotos/mes-01.jpg",
  },
  {
    numero: 2,
    mes: "Março de 2026",
    titulo: "A sessão das oito",
    legenda: "Não me pergunta o nome do filme. Eu passei metade dele olhando para o lado.",
    foto: "/fotos/mes-02.jpg",
  },
  {
    numero: 3,
    mes: "Abril de 2026",
    titulo: "Piquenique de outono",
    legenda: "Levamos comida para seis pessoas e voltamos com quase tudo. A gente só conversou.",
    foto: "/fotos/mes-03.jpg",
  },
  {
    numero: 4,
    mes: "Maio de 2026",
    titulo: "A primeira viagem",
    legenda: "Você dormiu no caminho inteiro e ainda disse que a viagem passou rápido.",
    foto: "/fotos/mes-04.jpg",
  },
  {
    numero: 5,
    mes: "Junho de 2026",
    titulo: "Noite de São João",
    legenda: "Eu errei todos os passos da quadrilha. Você riu tanto que errou também.",
    foto: "/fotos/mes-05.jpg",
  },
  {
    numero: 6,
    mes: "Julho de 2026",
    titulo: "Inverno de cobertor",
    legenda: "Frio lá fora, você roubando o cobertor aqui dentro. Não reclamei nenhuma vez.",
    foto: "/fotos/mes-06.jpg",
  },
  {
    numero: 7,
    mes: "Agosto de 2026",
    titulo: "A nossa trilha sonora",
    legenda: "Um fone para cada um. Foi aí que as suas músicas viraram minhas também.",
    foto: "/fotos/mes-07.jpg",
  },
  {
    numero: 8,
    mes: "Setembro de 2026",
    titulo: "Flores na bicicleta",
    legenda: "Você parou para cheirar todas as flores do caminho. Chegamos atrasados e valeu.",
    foto: "/fotos/mes-08.jpg",
  },
  {
    numero: 9,
    mes: "Outubro de 2026",
    titulo: "Contando estrelas",
    legenda: "A gente tentou contar e desistiu na vigésima. Ficamos ali mesmo assim.",
    foto: "/fotos/mes-09.jpg",
  },
  {
    numero: 10,
    mes: "Novembro de 2026",
    titulo: "Montando o Natal",
    legenda: "Quarenta minutos para desembaraçar o pisca-pisca. O nosso primeiro Natal começou assim.",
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
