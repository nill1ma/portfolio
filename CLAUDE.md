# CLAUDE.md

@AGENTS.md

## Projeto

Portfolio one-page em Astro 7 + Tailwind CSS v4 (via `@tailwindcss/vite`). Sem framework de UI: componentes `.astro` e scripts inline com TypeScript. Visão geral, estrutura e comandos estão no `README.md`.

## Regras

- **i18n**: nenhum texto de UI fixo sem chave. Use `data-i18n` (texto), `data-i18n-placeholder`, `data-aria-key` (aria-label) ou `data-i18n-alt` + `data-i18n-name` (alt com `{name}`) e adicione a chave em `pt`, `en` e `es` de `src/i18n/translations.ts`. O idioma padrão é `en` (o mesmo em `Layout.astro` e `Header.astro`).
- **WCAG 2.1 AA**: siga a seção "Acessibilidade" do `README.md`. Em especial: um só `<main>`, foco visível, contraste ≥ 4.5:1 nos dois temas, `aria-hidden` em SVGs decorativos, nome acessível contendo o texto visível, `<label>` em campos, sem rolagem horizontal em 320 px nem com texto em 200% (reflow), `alt=""` só em imagem redundante com o texto ao lado.
- **Estilos**: classes Tailwind via `@apply` dentro do `<style>` do componente (com `@reference "../styles/global.css"`), com variante escura via `:global(.dark) .classe`. Utilitários globais como `sr-only` podem ir direto no markup.
- **Imagens**: screenshots em `public/images/` como WebP (~800 px de largura, recortados em 4:3); ícones leves (SVG simples ou WebP pequeno), sempre com `width`/`height`, e `loading="lazy"` fora da primeira dobra.
- **Performance**: nada de JS de terceiros no carregamento inicial (o Formspree é carregado sob demanda perto do formulário). A meta é 100 nas quatro categorias do Lighthouse, no mobile e no desktop.
- **Novos projetos**: veja "Adicionando um projeto" no `README.md` (imagem em WebP).

## Antes de commitar

O Husky roda `check-i18n`, `check-wcag` e `lint` no pre-commit. Para validar manualmente:

```sh
npm run check-i18n
npm run check-wcag     # faz build e serve o dist/ na porta 4329
npm run lint
```

Para medir performance use `npm run lighthouse` e teste `http://localhost:4330`, nunca o `npm run dev` (não minifica e mede outra coisa). O `astro preview` do Astro 7 roda em segundo plano e não sobe um segundo preview do mesmo projeto.

Não commitar sem aprovação explícita do Dev.
