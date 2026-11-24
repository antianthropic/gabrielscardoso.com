---
# Modelo — copie, renomeie (ex.: `my-project.md`) e preencha.
# Arquivos que começam com `_` nunca são indexados, então este aqui não vai para o site.
# Use o MESMO nome de arquivo usado em `content/en/projects/`: o nome do arquivo
# vira a URL, então `my-project.md` é servido em `/projects/my-project`
# e `/pt/projects/my-project`.

# Título do card e da página.
title: Projeto de Exemplo

# Empresa, cliente ou "Projeto pessoal".
association: Projeto pessoal

# Uma ou duas frases: o que é o sistema e por que importou. Aparece na home,
# na página de trabalhos e como abertura do estudo de caso.
summary: Indexador de eventos que transforma logs on-chain em um modelo consultável no PostgreSQL.

# Opcional — o que você fez, ex.: "Engenheiro blockchain" ou "Tech lead".
role: Engenheiro backend

# Opcional — tecnologias efetivamente usadas, da mais importante para a menos.
stack:
  - Go
  - PostgreSQL

# Opcional — demo ou repositório. Apague se não houver link.
link: https://github.com/seu-usuario/example-project

# Opcional — coloque o arquivo em `public/images/projects/` e referencie a partir da raiz.
# Apague esta linha para renderizar o card sem imagem de capa.
image: /images/projects/example-project.webp

# Sempre use aspas nas datas. Formato: "YYYY-MM".
startDate: '2025-01'

# Apague esta linha enquanto o projeto estiver ativo — ele recebe o selo "Ativo".
endDate: '2025-08'

# Use true para listar o projeto em "Trabalhos selecionados". Mantenha cerca de cinco.
featured: true

# Opcional — posição entre os destaques; menor vem primeiro.
order: 1

# Opcional — marca este arquivo como tradução do original em inglês.
translated: true
---

Tudo abaixo do front matter é o estudo de caso, escrito em Markdown. Cada título `##` vira
uma entrada no sumário. Respeite NDAs: descreva o formato do sistema e as suas decisões,
nunca detalhes proprietários, dados de clientes ou nomes internos.

## Visão geral

O produto, quem ele atendia e o que precisava alcançar.

## O desafio

O problema de engenharia: escala, consistência, latência, conformidade, legado — o que o tornou difícil.

## Minha contribuição

Exatamente o que você projetou, construiu ou liderou. Use "eu", não "nós".

## Arquitetura

Uma visão simplificada do sistema. Coloque um diagrama em `public/images/projects/` e incorpore:

![Arquitetura simplificada](/images/projects/example-project-architecture.svg)

## Decisões de engenharia

As escolhas que importaram e os trade-offs que você aceitou.

- O que você escolheu, e do que abriu mão
- Restrições que moldaram o desenho
- O que você faria diferente hoje

## Resultados

Resultados verificáveis. Números convencem mais que adjetivos: latência, custo, adoção,
throughput, taxa de erro, tempo de deploy.
