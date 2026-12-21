# 🎄 Dez Meses & Um Natal — versão para o GitHub Pages

Esta pasta é a **cópia independente** do projeto `carlos-elen-christmas-memories`
(o presente de 10 meses, feito no Lovable), convertida para **site estático** —
exatamente o formato que o GitHub Pages sabe hospedar.

> Ela **não** está conectada ao Lovable. Editar aqui não altera o projeto no
> Lovable, e o projeto do Lovable continua intacto na pasta
> `carlos-elen-christmas-memories/`.

---

## 📁 O que tem aqui

| Caminho                        | O que é                                                                              |
| ------------------------------ | ------------------------------------------------------------------------------------ |
| `src/data/memories.ts`         | **Arquivo único do presente**: nomes, meses, postais, músicas, carta. Edite só aqui. |
| `public/fotos/`                | As 10 fotos do casal (`mes-01.jpg` … `mes-10.jpg`)                                   |
| `public/musicas/`              | Os .mp3 da vitrola e a música da carta (`perfect-carta.mp3`)                         |
| `src/components/story/`        | Um arquivo por capítulo do livro                                                     |
| `vite.config.ts`               | Config do build. O `base: "/10meses/"` é o endereço no Pages                         |
| `.github/workflows/deploy.yml` | Publica sozinho a cada `git push` na `main`                                          |

## 🎵 Músicas da vitrola

Os 6 arquivos estão em `public/musicas/` com estes nomes exatos (o título e os
tempos do refrão ficam em `src/data/memories.ts`, no array `discos`):

```
cnco-1.mp3   (CNCO — Extraños)              refrão 0:48 → 1:21
cnco-2.mp3   (CNCO — Tan Enamorados)        refrão 0:46 → 1:15
cnco-3.mp3   (CNCO — Mi Medicina)           refrão 0:10 → 1:14
1d-1.mp3     (One Direction — Little Things)          refrão 0:53 → 1:16
1d-2.mp3     (One Direction — I Want to Write You a Song)  refrão 0:05 → 1:04
1d-3.mp3     (One Direction — What Makes You Beautiful)    refrão 0:29 → 1:06
```

⚠️ Os arquivos têm que ficar em **`public/musicas/`**, nunca em `dist/` ou
`dist-local/`: essas duas pastas são geradas pelo build e o conteúdo delas é
apagado a cada geração.

## 💌 A música da carta

Quando o selo é aberto na página da carta, toca só o som de
`public/musicas/perfect-carta.mp3` (o trecho de ~57 s do piano de _Perfect_,
em loop), sem nenhum player ou vídeo na tela. O volume entra bem devagar (uns
6 s de fade in) e, ao guardar a carta, trocar de capítulo ou fechar o livro,
vai sumindo até pausar. O caminho e o nome da música ficam em `carta.trilha`
dentro de `src/data/memories.ts`.

---

## 🖥️ Rodar no seu computador

O site é compilado pelo **Vite**: o navegador não entende o TSX de `src/`, então
abrir o `index.html` com dois cliques — ou servir a pasta crua com o "Live
Server" do VS Code — resultava em **página em branco**. Use um destes caminhos:

```powershell
cd 10meses
npm install
npm run dev
```

Abre em `http://localhost:5173/10meses/` (ou a próxima porta livre). O que você
editar aparece na hora, sem build.

### Alternativa: Live Server do VS Code

1. Rode `npm run build:local` — gera a pasta `dist-local/` (build estático,
   com `base: "/"` para rodar na raiz do servidor).
2. Clique em **Go Live**. O `.vscode/settings.json` já aponta o Live Server
   para `dist-local/`.

Esse build é uma foto do código: depois de editar, rode `npm run build:local`
de novo e recarregue a página — se você esquecer, o Live Server continua
mostrando a versão antiga (o código está certo no `src/`, só o `dist-local/`
que ficou para trás). Se até o build faltar, a página mostra um cartão
explicando o que fazer em vez de ficar branca.

Ao abrir a pasta no VS Code, a tarefa **"Preparar Live Server (build local)"**
(`.vscode/tasks.json`) roda esse build automaticamente — o VS Code pergunta uma
vez se pode executar tarefas automáticas.

### Editando com o Live Server aberto

Em vez de rodar o build a cada mudança, deixe um terminal com:

```powershell
npm run watch:local
```

Ele regenera o `dist-local/` a cada arquivo salvo e o Live Server recarrega a
página sozinho. No VS Code dá para rodar pela tarefa
**"Live Server com atualização automática"** (Terminal → Run Task).

## ⚡ Buildar e publicar com um clique

Na raiz do projeto tem o **`publicar.bat`**. Duplo clique nele (ou rode no
terminal) e ele faz tudo, sem apagar nada:

1. Gera o build do Live Server (`dist-local/`).
2. Gera o build do GitHub Pages (`dist/`).
3. Faz o commit do que você mudou e dá `git push`.

Depois do push o GitHub Pages publica sozinho. Variações:

```powershell
.\publicar.bat                                    # mensagem padrão "Atualiza o livro"
.\publicar.bat "Ajusta as legendas dos meses"     # com a sua mensagem
.\publicar.bat --so-build                         # só gera os builds, sem git
```

## 🚀 Publicar no GitHub Pages (só na primeira vez)

> Esta pasta **já está com git inicializado e o primeiro commit feito** —
> só falta apontar para o GitHub e subir.

1. Entre no GitHub e crie um repositório novo chamado **`10meses`**
   (público, **sem** marcar README/.gitignore/License).
2. Abra o PowerShell dentro desta pasta (`10meses`) e rode:

```powershell
git remote add origin https://github.com/CarlosHNB/10meses.git
git push -u origin main
```

3. Na página do repositório no GitHub: **Settings → Pages → Build and deployment →
   Source: GitHub Actions**.
4. Espere o workflow **"Deploy to GitHub Pages"** terminar (aba Actions, ~1 minuto).

**Site no ar:** <https://carlosnb.github.io/10meses/> 🔗

## ✏️ Como publicar mudanças depois

Depois de editar (texto, fotos, música):

```powershell
git add .
git commit -m "Descreva a mudança"
git push
```

O GitHub Actions compila e publica **sozinho**. Em ~1 minuto o site atualiza.

## 📝 Dicas rápidas

- **Trocar textos/fotos:** edite `src/data/memories.ts` (está comentado em português).
- **Trocar uma foto:** jogue o arquivo em `public/fotos/` e escreva o caminho
  no campo `foto` (ex.: `foto: "/fotos/nova.jpg"`).
- **Se renomear o repositório** (ou hospedar em outro lugar): troque
  `base: "/10meses/"` em `vite.config.ts` para `"/NOME-DO-REPO/"` e faça push.
- **Testes:** `npm test` — _obs.:_ nesta máquina o Vitest não consegue iniciar os
  workers (falha do ambiente, também acontece no projeto original do Lovable).
  O build e a publicação **não** dependem dele.
- **Lint:** `npm run lint` · **Build manual:** `npm run build`
  (gera a pasta `dist/`, a mesma que o Pages recebe).
