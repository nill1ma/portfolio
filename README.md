# Portfolio — Avanilson Santos

Site pessoal (one-page) em [Astro](https://astro.build) + Tailwind CSS v4, com suporte a PT/EN/ES, tema claro/escuro, PWA e acessibilidade WCAG 2.1 AA.

## Requisitos

- Node.js `>= 22.22.0` (veja `.nvmrc` — `nvm use`)
- npm

## Comandos

| Comando                | O que faz                                                        |
| :--------------------- | :--------------------------------------------------------------- |
| `npm install`          | Instala as dependências e ativa os hooks do Husky (`prepare`)    |
| `npm run dev`          | Sobe o servidor local em `http://localhost:4321`                 |
| `npm run build`        | Gera o site estático em `./dist/`                                |
| `npm run preview`      | Serve o build localmente                                         |
| `npm run lighthouse`   | Build + preview fixo em `http://localhost:4330` para medir       |
| `npm run lint`         | `astro check` (tipos e diagnósticos dos arquivos `.astro`/`.ts`) |
| `npm run check-i18n`   | Garante que PT, EN e ES têm exatamente as mesmas chaves          |
| `npm run check-wcag`   | Build + servidor próprio na porta 4329 + axe (WCAG 2.0/2.1 A + AA) |

## Estrutura

```text
/
├── .husky/pre-commit         # i18n + WCAG + lint antes de cada commit
├── public/                   # assets estáticos (images/, icons/, manifest, sw.js, sitemap, robots)
├── scripts/
│   ├── check-i18n.ts         # compara as chaves de tradução entre idiomas
│   └── check-wcag.ts         # auditoria de acessibilidade com @axe-core/cli
└── src/
    ├── components/           # Header.astro, ProjectCard.astro
    ├── i18n/translations.ts  # todos os textos de UI em pt, en, es
    ├── layouts/Layout.astro  # <head>, SEO, skip link, PWA
    ├── pages/index.astro     # página única (hero, tecnologias, sobre, experiência, projetos, contato)
    └── styles/global.css     # Tailwind + estilos globais de acessibilidade
```

## Pre-commit (Husky)

O hook `.husky/pre-commit` roda, nesta ordem:

1. `npm run check-i18n` — falha se alguma chave existir em um idioma e não nos outros.
2. `npm run check-wcag` — gera o build de produção, serve o `dist/` num servidor próprio na porta `4329` (ou `WCAG_PORT`), roda o axe e **falha em qualquer violação**. Não depende do dev server, então outro projeto rodando em `4321` não interfere.
3. `npm run lint` — `astro check`.

O `@axe-core/cli` usa o Chrome instalado e o ChromeDriver; se a versão do ChromeDriver não bater com a do Chrome, rode `npx browser-driver-manager install chrome`.

## i18n

- O idioma padrão é **EN**; a escolha do usuário fica em `localStorage.lang` e define `<html lang>`.
- Nenhum texto de UI deve ficar fixo no markup sem chave: use `data-i18n="secao.chave"` (texto), `data-i18n-placeholder` (placeholder) ou `data-aria-key` (aria-label). O texto no HTML é só o fallback.
- Toda chave nova precisa existir em `pt`, `en` e `es` em `src/i18n/translations.ts`.

## Acessibilidade (WCAG 2.1 AA)

Padrões que o projeto segue:

- Landmarks: um único `<main id="main">`, `<header>`, `<nav>` com `aria-label`; skip link para `#main`.
- Hierarquia de títulos: um `h1` (nome), `h2` por seção, `h3` em cards e experiências.
- Contraste mínimo de 4.5:1 para texto e 3:1 para bordas de campos, nos dois temas.
- Foco visível em todos os elementos interativos (`:focus-visible` em `global.css`); nunca use `outline: none` sem substituto.
- Ícones decorativos com `aria-hidden="true"` (SVG) ou `alt=""` (img ao lado do nome da tecnologia); screenshots dos cards com `alt` traduzido via `data-i18n-alt="card.screenshotAlt"` + `data-i18n-name`.
- Links que abrem nova aba trazem o aviso `card.newTab` em texto `sr-only`.
- O nome acessível de um controle precisa conter o texto visível (evite `aria-label` diferente do texto).
- Campos de formulário com `<label>` (pode ser `sr-only`) e `autocomplete`.
- Animações respeitam `prefers-reduced-motion`.

## Lighthouse

Meça sempre no build de produção com `npm run lighthouse` e abra **`http://localhost:4330`** em aba anônima. Confira a porta: se outro `astro dev` estiver aberto, ele ocupa 4321/4322 e o Lighthouse mede o modo dev sem perceber. O `astro preview` do Astro 7 roda em segundo plano e não sobe um segundo preview do mesmo projeto: se já houver um, ele só mostra o endereço antigo. Por isso o script para o preview anterior antes de subir o novo. No `npm run dev` o JS e o CSS não são minificados e a toolbar de dev do Astro entra na página, o que derruba Performance e gera falsos alertas de SEO e contraste.

## Adicionando um projeto

1. Coloque o screenshot em `public/images/<nome>.webp` (WebP, 800×600, recorte 4:3, idealmente até ~20 KB para não pesar no Lighthouse).
2. Adicione um `<ProjectCard>` em `src/pages/index.astro` (seção `#projetos`) com `name`, `image`, `description` (fallback PT), `i18nKey="projects.<chave>.description"`, `stack`, `githubUrl?` (só para repositório público), `liveUrl?` e `npmUrl?` (link do pacote no npm, com o rótulo `card.npm`). A ordem dos cards na página é a ordem em que aparecem no arquivo.
3. Adicione `projects.<chave>.description` em `pt`, `en` e `es`.
4. Rode `npm run check-i18n` e `npm run check-wcag`.
