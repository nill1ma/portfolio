# CLAUDE.md

@AGENTS.md

## Projeto

Portfolio one-page em Astro 7 + Tailwind CSS v4 (via `@tailwindcss/vite`). Sem framework de UI: componentes `.astro` e scripts inline com TypeScript. Visão geral, estrutura e comandos estão no `README.md`.

## Regras

- **i18n**: nenhum texto de UI fixo sem chave. Use `data-i18n`, `data-i18n-placeholder` ou `data-aria-key` e adicione a chave em `pt`, `en` e `es` de `src/i18n/translations.ts`. O idioma padrão é `en` (o mesmo em `Layout.astro` e `Header.astro`).
- **WCAG 2.1 AA**: siga a seção "Acessibilidade" do `README.md`. Em especial: um só `<main>`, foco visível, contraste ≥ 4.5:1 nos dois temas, `aria-hidden` em SVGs decorativos, nome acessível contendo o texto visível, `<label>` em campos.
- **Estilos**: classes Tailwind via `@apply` dentro do `<style>` do componente (com `@reference "../styles/global.css"`), com variante escura via `:global(.dark) .classe`. Utilitários globais como `sr-only` podem ir direto no markup.
- **Novos projetos**: veja "Adicionando um projeto" no `README.md`.

## Antes de commitar

O Husky roda `check-i18n`, `check-wcag` e `lint` no pre-commit. Para validar manualmente:

```sh
npm run check-i18n
npm run check-wcag     # faz build e serve o dist/ na porta 4329
npm run lint
```

Não commitar sem aprovação explícita do Dev.
