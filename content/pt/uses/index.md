---
title: Ferramentas
description: O hardware, o software, as ferramentas com que trabalho e algumas opiniões que ninguém pediu.
sitemap:
  loc: /pt/uses
  lastmod: 2026-11
translated: true
updatedAt: 2026-11
---

## Editor e terminal

Admiro, genuinamente, quem utiliza Vi, Vim ou Neovim como editor principal. Contudo, acho a experiência tão... maçante.

Não me leves a mal, mas não estamos mais em 1990. Também não precisas provar absolutamente nada a ninguém. Utilizar um editor gráfico não te tornará menos programador, assim como memorizar algumas centenas de atalhos não te tornará necessariamente um melhor engenheiro de software.

Meus parabéns também aos programadores que utilizam terminais ultra-avançados como o [Warp](https://www.warp.dev/). Experimentei-o uma vez e achei a experiência deveras... pedante.

Talvez eu seja simplesmente pragmático.

Gosto do terminal padrão do macOS. Ele possui tudo de que preciso com o Z shell e, caso alguma funcionalidade me faça falta, posso simplesmente recorrer ao [Oh My Zsh](https://ohmyz.sh/) ou escrever minhas próprias configurações.

No final do dia, quero apenas um terminal. Literalmente. Quero executar comandos, navegar pelo sistema de arquivos, receber algumas sugestões de autocompletar e seguir com a minha vida. Não preciso que meu terminal seja uma plataforma.

Dito isso, infelizmente utilizo dois editores de texto — ou, dependendo de quão generoso sejas com a definição, duas IDEs.

O meu querido [Visual Studio Code](https://code.visualstudio.com/) é responsável pela maior parte do meu trabalho. Talvez seja, inclusive, o melhor produto que a Microsoft já desenvolveu.

É relativamente leve, simples, extensível e possui um ecossistema que me permite centralizar praticamente tudo de que preciso. Clientes de banco de dados, clientes HTTP, visualizadores de especificações OpenAPI, Markdown, depuradores e integração com Git. Até mesmo projetos Spring podem ser perfeitamente desenvolvidos nele.

E também utilizo o [Cursor](https://cursor.com/). Não me leves a mal, eu até gosto dele, mas a experiência é um tanto peculiar, para dizer o mínimo.

Agora, *"por que utilizas dois editores, Gabe?"*

Simplesmente por uma questão de *context switching*. A separação entre ambientes de trabalho me ajuda a separar também os contextos mentalmente.

Não há nenhuma metodologia revolucionária por trás disso, tampouco pretendo escrever um artigo de vinte páginas explicando como dois editores aumentaram minha produtividade em 37%.

Simplesmente funciona para mim.

## Linguagens e ferramentas

Essa parte é particularmente interessante porque, de certo modo, trabalho com aquilo que estiver pela frente.

Talvez uma parcela considerável dos recrutadores tenha dificuldade em compreender esse conceito, mas o facto de eu não possuir experiência profissional com Fortran não significa que seja incapaz de trabalhar com Fortran.

Se determinado problema exigir que eu passe um mês estudando e escrevendo Fortran, farei precisamente isso.

Como nós, paraenses, costumamos dizer: eu dou meus pulos.

Linguagens de programação são ferramentas. Não são identidades religiosas, partidos políticos ou compromissos matrimoniais. Não vejo razão para estabelecer uma relação de fidelidade incondicional com nenhuma delas.

Naturalmente, tenho minhas preferências.

Gosto de linguagens relativamente simples e pragmáticas, como JavaScript — sim, JavaScript, por mais que isso pareça uma piada —, PHP e, sobretudo, Go.

Para o desenvolvimento de smart contracts no ecossistema Ethereum, Solidity é minha escolha natural. Rust, por sua vez, tem ocupado uma parcela crescente do meu interesse, precisamente por apresentar uma filosofia consideravelmente distinta daquela com que estou habituado.

E, evidentemente, SQL. É curioso como discutimos incessantemente sobre frameworks, paradigmas e arquiteturas, mas tantos problemas de software poderiam ser resolvidos por alguém que simplesmente soubesse escrever uma boa consulta SQL.

No final do dia, um engenheiro de software precisa saber um pouco de tudo e, principalmente, saber o que fazer quando não sabe alguma coisa.

### Frameworks

Poderia passar horas discutindo frameworks, mas consigo reduzir minhas principais preferências a três:

- [Laravel](https://laravel.com/)
- [Fiber](https://gofiber.io/)
- [Foundry](https://getfoundry.sh/)

Laravel é, na minha opinião, um dos melhores ecossistemas de desenvolvimento web existentes. Filas, eventos, autenticação, migrations, ORM, testes, caching, agendamento de tarefas e praticamente tudo aquilo de que uma aplicação convencional necessita.

Enquanto outros ecossistemas ainda discutem qual combinação de dez bibliotecas utilizar para construir uma aplicação minimamente funcional, Laravel já resolveu boa parte desses problemas há anos.

Fiber é uma preferência decorrente da minha experiência com Go. Também aprecio Gin, Chi e, naturalmente, a própria biblioteca padrão da linguagem. Não há necessariamente uma razão para introduzir um framework quando `net/http` resolve o problema perfeitamente.

E Foundry, bom, é Foundry.

Se preferes Hardhat, sinto muito, meu amigo, estás errado.

### Cloud, infraestrutura e automação

Não me considero um especialista em infraestrutura, muito menos um engenheiro DevOps. Entretanto, considero importante que um engenheiro de software compreenda minimamente como o software que escreve será executado, distribuído, monitorado e mantido.

Minhas preferências são relativamente simples:

- Google Cloud em detrimento da AWS, embora reconheça a amplitude do ecossistema desta última.
- Docker para ambientes de desenvolvimento, isolamento e execução de serviços.
- Terraform para infraestrutura como código.
- GitHub Actions para automação de pipelines.
- Ansible, que tenho aprendido gradualmente.

Terraform é particularmente maravilhoso por me permitir interagir o mínimo possível com os horrorosos painéis administrativos dos provedores de cloud.

Existe algo profundamente irónico no facto de uma indústria dedicada à automação possuir algumas das interfaces administrativas mais maçantes que já tive o desprazer de utilizar.

Se posso descrever minha infraestrutura declarativamente, versioná-la, revisá-la e reproduzi-la, por que haveria de passar meia hora clicando em botões espalhados por um painel?

Quanto menos vezes eu precisar abrir um console de cloud, mais feliz serei.

## Hardware

Durante muito tempo, fui um grande defensor dos desktops. Gostava da possibilidade de escolher cada componente, montar minha própria máquina e realizar upgrades conforme a necessidade.

Então comprei um MacBook Pro M5.

Desde então, não quero outra vida.

A combinação de autonomia de bateria, desempenho, qualidade de construção, silêncio e um ambiente Unix que simplesmente funciona tornou bastante difícil justificar meu retorno a um desktop como máquina principal de trabalho.

Não tenho particular interesse em construir um setup com quinze monitores, iluminação RGB, três teclados mecânicos e uma quantidade questionável de acessórios.

Atualmente, meu ambiente de trabalho consiste essencialmente em:

- MacBook Pro M5.
- AirPods Pro 3.
- Starlink.

Uma boa máquina, bons fones de ouvido e uma conexão com a Internet. O restante é circunstancial.

Prefiro investir em ferramentas que desaparecem durante o trabalho, no sentido de que não preciso constantemente pensar nelas.

A melhor ferramenta é, frequentemente, aquela que me permite esquecer que estou utilizando uma ferramenta.

## Serviços

Aqui a situação complica-se consideravelmente, pois utilizo uma quantidade quase indecente de serviços, bibliotecas, ferramentas e integrações.

Em vez de enumerar todos eles, o que provavelmente tornaria esta página obsoleta antes mesmo de sua publicação, posso resumir minha relação com serviços externos em alguns princípios:

- Se existe uma API, provavelmente encontrarei uma maneira de integrá-la.
- Se existe uma alternativa local razoável, provavelmente executarei um container Docker antes de contratar um serviço gerenciado.
- Se vale o preço e efetivamente me poupa trabalho, pagarei pela assinatura sem grandes dilemas filosóficos.
- Se posso automatizar uma tarefa repetitiva, dificilmente aceitarei continuar executando-a manualmente.
- Se uma ferramenta resolve um problema que eu não tenho, não preciso dela.

Todos os dias descubro algum serviço, biblioteca ou ferramenta que me permite trabalhar um pouco menos ou, pelo menos, ter um pouco menos de dor de cabeça.

E, contrariamente à aparente obsessão contemporânea por produtividade, não automatizo tarefas necessariamente para produzir mais.

Por vezes, automatizo tarefas simplesmente porque não quero fazê-las.

## Algumas considerações

Não tenho interesse em transformar meu ambiente de desenvolvimento numa demonstração pública de competência técnica.

Não me interessa se determinado editor é utilizado pelos engenheiros do Linux, se determinada linguagem é considerada mais intelectualmente sofisticada ou se determinado framework está em decadência segundo algum sujeito particularmente exaltado no Hacker News.

Interessa-me compreender as ferramentas que utilizo, reconhecer suas limitações e saber quando substituí-las.

Existe uma diferença considerável entre apreciar a complexidade de um sistema e introduzir complexidade na própria vida sem qualquer necessidade.

Sou fascinado pela primeira e tenho uma profunda aversão à segunda.

Afinal, utilizo ferramentas para trabalhar. Não trabalho para utilizar ferramentas.
