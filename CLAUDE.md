# convenções de conteúdo

- todo conteúdo do site (textos, títulos, descrições, frontmatter, navegação, ui) prioriza minimalismo e é escrito em letras minúsculas.
- exceções: blocos de código, urls, siglas e nomes técnicos que mudam de sentido em minúsculo.

# idiomas e seo

- inglês na raiz (`content/en`), português em `/pt` (`content/pt`). todo post existe nos dois idiomas com o mesmo nome de arquivo (slug); páginas com slug diferente ficam no `slugMap` de `app/utils/site.ts`.
- dados pessoais, cargo e serviços vivem só em `app/utils/site.ts`: a página, o json-ld, o sitemap e o `llms.txt` leem dali. não duplicar esses textos em outro lugar.
- `date` dos posts no formato `aaaa-mm-dd`.
- a og image sai de `assets-src/og.svg` (comando de geração no topo do arquivo).
