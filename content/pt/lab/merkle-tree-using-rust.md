---
title: Construindo uma Merkle tree em Rust

description: Explorando o modelo de ownership, o sistema de tipos e a semântica de memória de Rust através da implementação de uma das estruturas de dados fundamentais para blockchain.

date: '2026-11-24'

# One of: exploring | prototype | shelved
status: exploring

stack:
  - Rust

repository: https://github.com/antianthropic/rust-merkle-tree

translated: true
---

## A questão

Em vez de aprender Rust através de mais uma coleção de exercícios desconexos, quis implementar algo diretamente relacionado ao meu domínio profissional: engenharia blockchain.

Uma Merkle tree pareceu-me um ponto de partida natural. É conceitualmente simples, criptograficamente relevante e suficientemente interessante, enquanto estrutura de dados, para explorar algumas das características fundamentais de Rust.

Meu objetivo não era construir uma biblioteca criptográfica pronta para produção, mas compreender tanto a linguagem quanto a estrutura através de sua implementação.

## O que é uma Merkle tree?

Uma Merkle tree, ou árvore de Merkle, nomeada em homenagem ao criptógrafo Ralph Merkle, é uma estrutura de dados hierárquica na qual os nós-folha contêm hashes criptográficos dos dados, enquanto os nós internos contêm hashes derivados de seus respectivos filhos.

![Merkle Tree](/images/lab/merkle-tree.png)

A raiz resultante, conhecida como *Merkle root*, funciona como um compromisso criptográfico com os dados subjacentes.

A alteração de um único elemento modifica seu respectivo hash e, consequentemente, os hashes ao longo do caminho até a raiz.

O que torna essa estrutura particularmente interessante é que provar a inclusão de um elemento não exige revelar ou processar todo o conjunto de dados. Em vez disso, uma Merkle proof fornece os hashes dos nós irmãos necessários para reconstruir e verificar a raiz.

Em uma Merkle tree binária balanceada, isso reduz o tamanho de uma prova de inclusão para O(log n).

Essa propriedade é fundamental para a infraestrutura blockchain. Bitcoin, por exemplo, utiliza árvores de Merkle para estabelecer compromissos criptográficos com as transações contidas em um bloco. Ethereum emprega estruturas criptográficas relacionadas, notadamente a Merkle Patricia trie, para compromissos com estados, transações e recibos.

Embora suas implementações sejam diferentes, o princípio subjacente permanece extraordinariamente elegante: verificar a integridade ou a inclusão de informações sem necessariamente possuir todas as informações.

## O que experimentei

O experimento consistiu em implementar uma Merkle tree binária do zero em Rust, utilizando uma implementação criptográfica estabelecida para a função de hash, em vez de reinventá-la.

A implementação gira em torno de algumas operações fundamentais:

- Representar os nós-folha e os nós internos.
- Calcular os hashes dos dados originais.
- Combinar pares de hashes.
- Construir os níveis sucessivos da árvore.
- Derivar a Merkle root.
- Explorar a geração e a verificação de provas de inclusão.

Para além do algoritmo em si, o exercício levantou diversas questões sobre Rust:

- Quem deve possuir os dados subjacentes?
- Quando um valor deve ser emprestado em vez de movido?
- Os nós devem ser representados recursivamente ou armazenados em coleções contíguas?
- Quando a alocação dinâmica é realmente necessária?
- Como o sistema de tipos pode expressar os invariantes da estrutura de dados?

São questões que eu não necessariamente consideraria com a mesma intensidade ao implementar uma estrutura equivalente em Go ou Python.

Rust torna essas decisões consideravelmente mais explícitas.

## O que aprendi

Vindo de Go, um dos aspectos mais interessantes de Rust é a maneira distinta como ambas as linguagens abordam a simplicidade.

Go restringe deliberadamente a linguagem para reduzir a carga cognitiva associada à escrita e à manutenção de software. Rust, por outro lado, introduz um conjunto consideravelmente mais rico de conceitos para fornecer garantias mais fortes sobre o comportamento de um programa.

Nenhuma abordagem é inerentemente superior. Elas simplesmente tratam a complexidade em níveis diferentes.

Implementar uma Merkle tree ajudou-me a compreender que ownership e borrowing não são meras peculiaridades sintáticas impostas por um compilador desnecessariamente exigente. São mecanismos através dos quais o programador descreve as relações entre dados, memória e responsabilidade.

Um hash não precisa necessariamente possuir os dados dos quais foi derivado. Uma função não precisa necessariamente consumir seus argumentos para produzir um resultado. Uma árvore não precisa necessariamente alocar cada nó de maneira independente.

Rust incentiva o programador a fazer essas distinções conscientemente.

Há algo profundamente elegante em uma linguagem que o obriga a compreender o que seu programa está fazendo, em vez de simplesmente descrever aquilo que deseja que ele faça.

O experimento também reforçou minha admiração pela própria Merkle tree. De um conjunto relativamente simples de operações emerge uma estrutura capaz de fornecer compromissos criptográficos e provas eficientes de inclusão sobre conjuntos potencialmente enormes de dados.

É precisamente esse tipo de elegância que me fascina na engenharia de software: propriedades sofisticadas emergindo de regras relativamente simples e bem definidas.

## Próximos passos

Existem diversas direções nas quais gostaria de expandir esse experimento:

- Completar e validar a geração e a verificação de Merkle proofs.
- Explorar diferentes estratégias para lidar com um número ímpar de folhas.
- Comparar representações recursivas e contíguas.
- Realizar benchmarks de tempo de construção e consumo de memória.
- Investigar sparse Merkle trees e Merkle Patricia tries.
- Comparar a implementação com protocolos blockchain estabelecidos.
- Explorar a construção paralela utilizando o modelo de concorrência de Rust.

Em última análise, esse experimento não é exclusivamente sobre Merkle trees, tampouco exclusivamente sobre Rust.

Trata-se de compreender as estruturas fundamentais sobre as quais os sistemas com os quais trabalho diariamente são construídos.

Existe uma diferença considerável entre saber que uma blockchain utiliza árvores criptográficas e compreender as decisões de engenharia que tornam essas árvores possíveis.

Prefiro compreender a segunda coisa.
