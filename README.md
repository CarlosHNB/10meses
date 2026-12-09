# 🎄 Dez Meses & Um Natal — versão para o GitHub Pages

Esta pasta é a **cópia independente** do projeto `carlos-elen-christmas-memories`
(o presente de 10 meses, feito no Lovable), convertida para **site estático** —
exatamente o formato que o GitHub Pages sabe hospedar.

> Ela **não** está conectada ao Lovable. Editar aqui não altera o projeto no
> Lovable, e o projeto do Lovable continua intacto na pasta
> `carlos-elen-christmas-memories/`.

---

## 📁 O que tem aqui

| Caminho | O que é |
| --- | --- |
| `src/data/memories.ts` | **Arquivo único do presente**: nomes, meses, postais, músicas, carta. Edite só aqui. |
| `public/fotos/` | As 10 fotos do casal (`mes-01.jpg` … `mes-10.jpg`) |
| `public/musicas/` | Os .mp3 da vitrola (**ainda vazia — ver aviso abaixo**) |
| `src/components/story/` | Um arquivo por capítulo do livro |
| `vite.config.ts` | Config do build. O `base: "/10meses/"` é o endereço no Pages |
| `.github/workflows/deploy.yml` | Publica sozinho a cada `git push` na `main` |

## ⚠️ Aviso: faltam as músicas

O repositório original **nunca recebeu os .mp3** (a pasta `public/musicas/` tem só
o `.gitkeep`). A vitrola funciona, mas não toca nada até você colocar os 6
arquivos com estes nomes exatos em `public/musicas/`:

```
cnco-1.mp3   (CNCO — Reggaetón Lento)
cnco-2.mp3   (CNCO — Mamita)
cnco-3.mp3   (CNCO — Hey DJ)
1d-1.mp3     (One Direction — Little Things)
1d-2.mp3     (One Direction — Night Changes)
1d-3.mp3     (One Direction — What Makes You Beautiful)
```

---

## 🖥️ Rodar no seu computador

```powershell
cd 10meses
npm install
npm run dev
```

Abre em `http://localhost:5173` (ou a próxima porta livre). O que você editar
aparece na hora.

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
- **Testes:** `npm test` — *obs.:* nesta máquina o Vitest não consegue iniciar os
  workers (falha do ambiente, também acontece no projeto original do Lovable).
  O build e a publicação **não** dependem dele.
- **Lint:** `npm run lint` · **Build manual:** `npm run build`
  (gera a pasta `dist/`, a mesma que o Pages recebe).
