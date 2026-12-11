<!--
  Esta pasta é uma CÓPIA independente do projeto do Lovable, feita para ser
  publicada no GitHub Pages. Ela NÃO está conectada ao Lovable: nada que você
  editar aqui volta para o editor do Lovable.
-->

## Project rules
- All editable content (names, months, postcards, records, letter) lives in `src/data/memories.ts`; components never hard-code it. Why: the owner edits one file.
- Couple photos go in `public/fotos/` and are referenced by path in `memories.ts`; an empty `foto` falls back to the month illustration in `src/assets/months/`. Why: swapping photos needs no code change.
- Story sections live in `src/components/story/`, one file per chapter, composed in `src/routes/index.tsx` as isolated pages (one visible at a time, others `hidden` but mounted so their state survives); the chapter list is `src/components/story/capitulos.ts`. Why: the owner wants to turn pages sideways.
- Stack here is a **static Vite SPA for GitHub Pages** (`base: "/10meses/"` in `vite.config.ts`, entry `src/main.tsx`, no SSR). The connected Lovable repo keeps its TanStack Start stack — do not copy Pages config back there. Why: Pages only serves static files.
- Paths that point into `public/` (photos, songs) must go through `withBase()` from `src/lib/utils.ts`. Why: GitHub Pages serves the site under `/10meses/`, not at the domain root.
- Local viewing goes through Vite (`npm run dev`, served at `/10meses/`) or through `npm run build:local` (`dist-local/`, `base: "/"`) with VS Code Live Server, which `.vscode/settings.json` points at that folder. Never "fix" a white page by pointing Live Server at `src/` — the browser cannot run TSX. `index.html` keeps a hidden `#aviso-dev` card that explains this when the app fails to mount; `src/main.tsx` marks `document.documentElement.dataset.app = "pronto"` to hide it.
- Ornament positions (`lugares` in `MemoryTree.tsx`) are percentages of `src/assets/tree.jpg`; re-measure them whenever that image changes. Why: ornaments must sit on the painted boughs.
- Illustrations share one flat-gouache style; regenerate with the same style prompt and keep file names and sizes. Why: mixed styles look generated.
- Date arithmetic lives in `src/lib/tempo.ts` with tests in `src/test/`; the cover clock starts in an effect. Why: avoids server/client clock mismatch.
- The book starts closed: `Cover` is a fixed overlay driven by the `fase` state in `src/routes/index.tsx`, and the chapters stay `inert` until it opens; after the cover turns, the dedication page waits for "Próxima página". Why: the owner wants the cover alone on screen first.
- Songs are local audio files in `public/musicas/`, referenced by `arquivo` in `memories.ts`; the gramophone plays only the `refrao` range, with the range maths in `src/lib/refrao.ts` (tested). No external music links or embeds. Why: the owner supplies the files and wants only the chorus.
- The owner publishes with `publicar.bat` (root): it runs `build:local`, `build`, then commits and pushes. `--so-build` skips git. Why: one double-click instead of remembering the commands. Audio/photos must live in `public/` — `dist/` and `dist-local/` are wiped on every build.
