---
title: Uses

description: The hardware, software and tools I work with, alongside a few opinions nobody asked for.

updatedAt: '2026-11'
---

## Editor and terminal

I genuinely admire those who use Vi, Vim or Neovim as their primary editor. However, I find the experience rather... tedious.

Do not get me wrong, but it is no longer 1990. You do not have to prove anything to anyone, either. Using a graphical editor will not make you any less of a programmer, just as memorising several hundred keyboard shortcuts will not necessarily make you a better software engineer.

My congratulations also go to programmers who use ultra-advanced terminals such as [Warp](https://www.warp.dev/). I tried it once and found the experience rather... pretentious.

Perhaps I am simply pragmatic.

I like the default macOS terminal. It provides everything I need alongside the Z shell, and should I find myself missing some functionality, I can simply resort to [Oh My Zsh](https://ohmyz.sh/) or write my own configurations.

At the end of the day, I just want a terminal. Quite literally. I want to execute commands, navigate the filesystem, receive a few autocompletion suggestions and get on with my life. I do not need my terminal to be a platform.

That being said, I unfortunately use two text editors — or, depending on how generous you are with the definition, two IDEs.

My beloved [Visual Studio Code](https://code.visualstudio.com/) accounts for most of my work. It might even be the finest product Microsoft has ever developed.

It is relatively lightweight, simple, extensible and has an ecosystem that allows me to centralise practically everything I need. Database clients, HTTP clients, OpenAPI specification viewers, Markdown previews, debuggers and Git integration. Even Spring projects can be developed perfectly well within it.

I also use [Cursor](https://cursor.com/). Do not get me wrong, I rather like it, but the experience is somewhat peculiar, to say the least.

Now, *"Why do you use two editors, Gabe?"*

Simply because of context switching. Separating my working environments helps me separate their respective contexts mentally.

There is no revolutionary methodology behind it, nor do I intend to write a twenty-page article explaining how using two editors increased my productivity by 37%.

It simply works for me.

## Languages and tools

This part is particularly interesting because, to some extent, I work with whatever happens to be in front of me.

Perhaps a considerable number of recruiters struggle to comprehend this concept, but the fact that I have no professional experience with Fortran does not mean I am incapable of working with Fortran.

If a particular problem requires me to spend a month studying and writing Fortran, that is precisely what I shall do.

As we say in Pará, Brazil: *eu dou meus pulos*. Roughly translated, I shall find a way.

Programming languages are tools. They are not religious identities, political parties or matrimonial commitments. I see no reason to pledge unconditional allegiance to any of them.

Naturally, I have my preferences.

I enjoy relatively simple and pragmatic languages such as JavaScript — yes, JavaScript, however much that might sound like a joke —, PHP and, above all, Go.

For smart contract development within the Ethereum ecosystem, Solidity is my natural choice. Rust, meanwhile, has occupied an increasingly large portion of my interest, precisely because it presents a philosophy considerably different from the one to which I am accustomed.

And, of course, SQL. It is curious how endlessly we discuss frameworks, paradigms and architectures, whilst so many software problems could be solved by someone who simply knew how to write a decent SQL query.

At the end of the day, a software engineer needs to know a little about everything and, more importantly, know what to do when they do not know something.

### Frameworks

I could spend hours discussing frameworks, but I can narrow my principal preferences down to three:

- [Laravel](https://laravel.com/)
- [Fiber](https://gofiber.io/)
- [Foundry](https://getfoundry.sh/)

Laravel is, in my opinion, one of the finest web development ecosystems in existence. Queues, events, authentication, migrations, an ORM, testing, caching, task scheduling and practically everything a conventional application might require.

Whilst other ecosystems are still debating which combination of ten libraries to use in order to build a minimally functional application, Laravel solved most of those problems years ago.

Fiber is a preference born out of my experience with Go. I also appreciate Gin, Chi and, naturally, the language's own standard library. There is not necessarily any reason to introduce a framework when `net/http` solves the problem perfectly well.

And Foundry, well, is Foundry.

If you prefer Hardhat, I am terribly sorry, my friend, but you are wrong.

### Cloud, infrastructure and automation

I do not consider myself an infrastructure specialist, let alone a DevOps engineer. Nevertheless, I believe a software engineer ought to have at least a reasonable understanding of how the software they write will be executed, deployed, monitored and maintained.

My preferences are relatively straightforward:

- Google Cloud over AWS, although I acknowledge the breadth of the latter's ecosystem.
- Docker for development environments, isolation and running services.
- Terraform for infrastructure as code.
- GitHub Actions for pipeline automation.
- Ansible, which I have been gradually learning.

Terraform is particularly wonderful because it allows me to interact as little as possible with the dreadful administrative dashboards provided by cloud vendors.

There is something profoundly ironic about an industry devoted to automation having produced some of the most tedious administrative interfaces I have ever had the displeasure of using.

If I can describe my infrastructure declaratively, version it, review it and reproduce it, why on earth would I spend half an hour clicking buttons scattered across a dashboard?

The fewer occasions on which I have to open a cloud console, the happier I shall be.

## Hardware

For a long time, I was a great advocate of desktop computers. I enjoyed choosing every component, assembling my own machine and upgrading it whenever necessary.

Then I bought a MacBook Pro M5.

I have no desire to go back.

The combination of battery life, performance, build quality, quiet operation and a Unix environment that simply works has made it rather difficult to justify returning to a desktop as my primary working machine.

I have no particular interest in assembling a setup with fifteen monitors, RGB lighting, three mechanical keyboards and a questionable assortment of accessories.

My current working environment essentially consists of:

- MacBook Pro M5.
- AirPods Pro 3.
- Starlink.

A good computer, a good pair of earphones and an internet connection. Everything else is circumstantial.

I prefer investing in tools that disappear whilst I work, in the sense that I do not have to constantly think about them.

The finest tool is often the one that allows me to forget I am using a tool at all.

## Services

This is where things become considerably more complicated, as I use an almost indecent number of services, libraries, tools and integrations.

Rather than listing them all, which would probably render this page obsolete before it was even published, I can summarise my relationship with external services in a few principles:

- If there is an API, I shall probably find a way to integrate it.
- If there is a reasonable local alternative, I shall probably run a Docker container before paying for a managed service.
- If it is worth the price and genuinely saves me work, I shall happily pay for the subscription without any great philosophical dilemmas.
- If I can automate a repetitive task, I am unlikely to accept continuing to perform it manually.
- If a tool solves a problem I do not have, I do not need it.

Every day, I discover some service, library or tool that allows me to work a little less or, at the very least, suffer a little less inconvenience.

And contrary to the apparent contemporary obsession with productivity, I do not necessarily automate tasks in order to produce more.

Sometimes, I automate tasks simply because I cannot be bothered to do them.

## A few closing remarks

I have no interest in turning my development environment into a public demonstration of technical competence.

I do not care whether a particular editor is used by Linux kernel engineers, whether a particular language is considered more intellectually sophisticated, or whether a particular framework is supposedly dying according to some particularly agitated individual on Hacker News.

What interests me is understanding the tools I use, recognising their limitations and knowing when to replace them.

There is a considerable difference between appreciating the complexity of a system and introducing unnecessary complexity into one's own life.

I am fascinated by the former and have a profound aversion to the latter.

After all, I use tools to work. I do not work to use tools.
