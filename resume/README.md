# Currículo LaTeX

Esta pasta contém as fontes das versões em português e inglês do currículo. O conteúdo compartilhado de apresentação está em `style.tex`; `curriculo.tex` e `resume.tex` são as entradas de cada idioma.

As fontes ficam fora de `public/` e não são incluídas nos arquivos estáticos servidos pelo Next.js. Como o repositório do portfolio é público, `.gitignore` também impede que os arquivos `.tex`, `sections/` e `assets/` sejam versionados. A imagem Docker não incorpora as fontes: elas são montadas somente durante a compilação. Apenas os PDFs finais são publicados em `public/resume/`.

## Gerar e publicar os PDFs

Pré-requisitos locais: Docker e Make. Não é necessário instalar TeX Live, `latexmk` ou pacotes LaTeX no host.

```sh
npm run resume:build
```

O comando cria a imagem `portfolio-resume-latex`, compila as duas versões sem acesso de rede e atualiza:

- `resume/build/curriculo.pdf`
- `resume/build/resume.pdf`
- `public/resume/curriculo.pdf`
- `public/resume/resume.pdf`

A build do Next.js não executa LaTeX. Gere os PDFs localmente antes da build do portfolio sempre que uma fonte `.tex` for atualizada. Mantenha um backup privado das fontes, pois elas permanecem apenas no workspace local.

## Limpar artefatos

```sh
make -C resume clean
```

O alvo remove somente arquivos gerados em `resume/build/` e os PDFs publicados em `public/resume/`, preservando os arquivos-fonte.
