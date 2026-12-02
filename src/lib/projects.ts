import { Project } from '@/types/project';
import { ProjectCategory, ProjectGroup } from '@/types/project-group';
import { TechFilter } from '@/types/tech-filter';

export const dotnetLibraries: Project[] = [
  {
    title: 'Dotnet Configuration',
    description: 'Lightweight, composable configuration loader for .NET.',
    ptDescription: 'Carregador de configuração leve e combinável para .NET.',
    websiteUrl: 'https://docs.artur-rios.tech/dotnet-configuration',
    websiteLabel: 'docs',
    githubUrl: 'https://github.com/artur-rios/dotnet-configuration',
    repoOwner: 'artur-rios',
    repoName: 'dotnet-configuration',
    tech: ['C#', '.NET', 'NuGet'],
  },
  {
    title: 'Dotnet Data',
    description: 'Utilities for the data access layer on .NET projects.',
    ptDescription: 'Utilitários para a camada de acesso a dados em projetos .NET.',
    websiteUrl: 'https://docs.artur-rios.tech/dotnet-data/',
    websiteLabel: 'docs',
    githubUrl: 'https://github.com/artur-rios/dotnet-data',
    repoOwner: 'artur-rios',
    repoName: 'dotnet-data',
    tech: ['C#', '.NET', 'NuGet'],
  },
  {
    title: 'Dotnet Extensions',
    description:
      'A small, focused set of C# extension methods that make everyday .NET work more pleasant.',
    ptDescription:
      'Um conjunto pequeno e focado de métodos de extensão em C# que tornam o trabalho diário com .NET mais agradável.',
    githubUrl: 'https://github.com/artur-rios/dotnet-extensions',
    repoOwner: 'artur-rios',
    repoName: 'dotnet-extensions',
    tech: ['C#', '.NET', 'NuGet'],
  },
  {
    title: 'Dotnet JWT',
    description:
      'A clean, minimal API for creating, validating and reading JSON Web Tokens (JWT).',
    ptDescription:
      'Uma API limpa e minimalista para criar, validar e ler JSON Web Tokens (JWT).',
    websiteUrl: 'https://docs.artur-rios.tech/dotnet-jwt/',
    websiteLabel: 'docs',
    githubUrl: 'https://github.com/artur-rios/dotnet-jwt',
    repoOwner: 'artur-rios',
    repoName: 'dotnet-jwt',
    tech: ['C#', '.NET', 'JWT'],
  },
  {
    title: 'Dotnet Logging',
    description: 'A flexible and feature-rich logging library for .NET applications.',
    ptDescription:
      'Uma biblioteca de logging flexível e rica em recursos para aplicações .NET.',
    websiteUrl: 'https://docs.artur-rios.tech/dotnet-logging/',
    websiteLabel: 'docs',
    githubUrl: 'https://github.com/artur-rios/dotnet-logging',
    repoOwner: 'artur-rios',
    repoName: 'dotnet-logging',
    tech: ['C#', '.NET', 'NuGet'],
  },
  {
    title: 'Dotnet Mediator',
    description:
      'A lightweight library that implements the mediator pattern on top of the built-in .NET dependency injection container.',
    ptDescription:
      'Uma biblioteca leve que implementa o padrão mediator sobre o container de injeção de dependência nativo do .NET.',
    websiteUrl: 'https://docs.artur-rios.tech/dotnet-mediator/',
    websiteLabel: 'docs',
    githubUrl: 'https://github.com/artur-rios/dotnet-mediator',
    repoOwner: 'artur-rios',
    repoName: 'dotnet-mediator',
    tech: ['C#', '.NET', 'Mediator'],
  },
  {
    title: 'Dotnet Messaging',
    description:
      'Utilities for different messaging formats and protocols for .NET applications.',
    ptDescription:
      'Utilitários para diferentes formatos e protocolos de mensageria em aplicações .NET.',
    websiteUrl: 'https://docs.artur-rios.tech/dotnet-messaging/',
    websiteLabel: 'docs',
    githubUrl: 'https://github.com/artur-rios/dotnet-messaging',
    repoOwner: 'artur-rios',
    repoName: 'dotnet-messaging',
    tech: ['C#', '.NET', 'Messaging'],
  },
  {
    title: 'Dotnet Output',
    description: 'A .NET helper library that standardizes process and data outputs.',
    ptDescription:
      'Uma biblioteca auxiliar para .NET que padroniza saídas de processos e dados.',
    websiteUrl: 'https://docs.artur-rios.tech/dotnet-output/',
    websiteLabel: 'docs',
    githubUrl: 'https://github.com/artur-rios/dotnet-output',
    repoOwner: 'artur-rios',
    repoName: 'dotnet-output',
    tech: ['C#', '.NET', 'NuGet'],
  },
  {
    title: 'Dotnet Test Util',
    description: 'A small .NET library of test-support utilities for xUnit projects.',
    ptDescription:
      'Uma pequena biblioteca .NET com utilitários de apoio a testes para projetos xUnit.',
    websiteUrl: 'https://docs.artur-rios.tech/dotnet-test-util/',
    websiteLabel: 'docs',
    githubUrl: 'https://github.com/artur-rios/dotnet-test-util',
    repoOwner: 'artur-rios',
    repoName: 'dotnet-test-util',
    tech: ['C#', '.NET', 'xUnit'],
  },
  {
    title: 'Dotnet Util',
    description: 'Utilities for common development tasks in .NET.',
    ptDescription: 'Utilitários para tarefas comuns de desenvolvimento em .NET.',
    websiteUrl: 'https://docs.artur-rios.tech/dotnet-util/',
    websiteLabel: 'docs',
    githubUrl: 'https://github.com/artur-rios/dotnet-util',
    repoOwner: 'artur-rios',
    repoName: 'dotnet-util',
    tech: ['C#', '.NET', 'NuGet'],
  },
  {
    title: 'Dotnet Validation',
    description:
      'A thin, opinionated model-validation layer for .NET built on top of FluentValidation.',
    ptDescription:
      'Uma camada de validação de modelos enxuta e opinativa para .NET, construída sobre o FluentValidation.',
    websiteUrl: 'https://docs.artur-rios.tech/dotnet-validation/',
    websiteLabel: 'docs',
    githubUrl: 'https://github.com/artur-rios/dotnet-validation',
    repoOwner: 'artur-rios',
    repoName: 'dotnet-validation',
    tech: ['C#', '.NET', 'FluentValidation'],
  },
  {
    title: 'Dotnet WebAPI Util',
    description: 'Utilities for building ASP.NET Core web APIs.',
    ptDescription: 'Utilitários para construir web APIs com ASP.NET Core.',
    websiteUrl: 'https://docs.artur-rios.tech/dotnet-webapi-util/',
    websiteLabel: 'docs',
    githubUrl: 'https://github.com/artur-rios/dotnet-webapi-util',
    repoOwner: 'artur-rios',
    repoName: 'dotnet-webapi-util',
    tech: ['C#', 'ASP.NET Core', 'NuGet'],
  },
];

export const projects: Project[] = [
  {
    title: 'AI Coding Skills',
    ptTitle: 'AI Coding Skills',
    description: 'A collection of reusable agent skills for AI coding assistants.',
    ptDescription:
      'Uma coleção de skills reutilizáveis para assistentes de programação com IA.',
    githubUrl: 'https://github.com/artur-rios/ai-coding-skills',
    repoOwner: 'artur-rios',
    repoName: 'ai-coding-skills',
    tech: ['Python', 'PowerShell', 'Markdown'],
  },
  {
    title: 'Alexandria API',
    description:
      'A fast, type-aware personal library back-end written in Rust. It indexes, organizes and surfaces a single user’s on-disk media and documents.',
    ptDescription:
      'Um back-end rápido e type-aware para biblioteca pessoal, escrito em Rust. Indexa, organiza e apresenta as mídias e documentos locais de um único usuário.',
    githubUrl: 'https://github.com/artur-rios/alexandria-api',
    repoOwner: 'artur-rios',
    repoName: 'alexandria-api',
    tech: ['Rust', 'PowerShell'],
  },
  {
    title: 'Alexandria UI',
    description:
      "The cross-platform desktop front-end for Alexandria API, a personal library system that indexes, organizes, and surfaces a single person's on-disk media and documents.",
    ptDescription:
      'A interface desktop multiplataforma para a Alexandria API, um sistema de biblioteca pessoal que indexa, organiza e disponibiliza os arquivos de mídia e documentos armazenados em disco de uma única pessoa.',
    githubUrl: 'https://github.com/artur-rios/alexandria-ui',
    repoOwner: 'artur-rios',
    repoName: 'alexandria-ui',
    tech: ['Dart', 'Flutter', 'FFI'],
  },
  {
    title: 'Cerberus API',
    description:
      'The .NET API of Cerberus, an end-to-end encrypted vault for credentials, notes and other sensitive records. It stores only ciphertext and handles sharing and offline synchronization.',
    ptDescription:
      'A API .NET do Cerberus, um cofre com criptografia de ponta a ponta para credenciais, notas e outros registros sensíveis. Armazena apenas texto cifrado e cuida do compartilhamento e da sincronização offline.',
    githubUrl: 'https://github.com/artur-rios/cerberus-api',
    repoOwner: 'artur-rios',
    repoName: 'cerberus-api',
    tech: ['C#', 'ASP.NET Core', 'PostgreSQL'],
  },
  {
    title: 'Cerberus UI',
    description:
      'The Flutter client of Cerberus, where the vault is opened: web, Windows, Linux and Android, with local encryption, offline sync and collection sharing.',
    ptDescription:
      'O cliente Flutter do Cerberus, onde o cofre é aberto: web, Windows, Linux e Android, com criptografia local, sincronização offline e compartilhamento de coleções.',
    githubUrl: 'https://github.com/artur-rios/cerberus-ui',
    repoOwner: 'artur-rios',
    repoName: 'cerberus-ui',
    tech: ['Dart', 'Flutter'],
  },
  {
    title: 'Chimera',
    description:
      'A local-first, multilingual developer toolbox that converts, formats, compares and encodes data and generates synthetic test data, on the web, Windows, Linux and the command line.',
    ptDescription:
      'Uma caixa de ferramentas local-first e multilíngue para desenvolvedores, que converte, formata, compara e codifica dados e gera dados sintéticos de teste, na web, no Windows, no Linux e na linha de comando.',
    githubUrl: 'https://github.com/artur-rios/chimera',
    repoOwner: 'artur-rios',
    repoName: 'chimera',
    tech: ['Dart', 'Flutter', 'CLI'],
  },
  {
    title: 'CLI Utils',
    description:
      'A small CLI toolkit that runs on CMD, PowerShell or Bash, on Windows or Linux.',
    ptDescription:
      'Um pequeno kit de ferramentas de linha de comando que roda no CMD, PowerShell ou Bash, no Windows ou Linux.',
    githubUrl: 'https://github.com/artur-rios/cli-utils',
    repoOwner: 'artur-rios',
    repoName: 'cli-utils',
    tech: ['PowerShell', 'Shell', 'Batch'],
  },
  {
    title: 'Dotnet Tools',
    description:
      'Unified cross-shell wrappers to run common .NET repo tasks from PowerShell, CMD or Bash using a single entrypoint.',
    ptDescription:
      'Wrappers unificados para executar tarefas comuns de repositórios .NET a partir do PowerShell, CMD ou Bash com um único ponto de entrada.',
    githubUrl: 'https://github.com/artur-rios/dotnet-tools',
    repoOwner: 'artur-rios',
    repoName: 'dotnet-tools',
    tech: ['PowerShell', 'Shell', 'Batch'],
  },
  {
    title: 'E-commerce System API',
    ptTitle: 'API do Sistema de E-commerce',
    description:
      'The back end of a multi-store e-commerce platform: users, stores, products, orders, payments, deliveries and cash flow.',
    ptDescription:
      'O back-end de uma plataforma de e-commerce multiloja: usuários, lojas, produtos, pedidos, pagamentos, entregas e fluxo de caixa.',
    githubUrl: 'https://github.com/artur-rios/eocp-ecommerce-system-api',
    repoOwner: 'artur-rios',
    repoName: 'eocp-ecommerce-system-api',
    tech: ['Java', 'Spring Boot', 'MySQL'],
  },
  {
    title: 'E-commerce System E-mail Templates',
    ptTitle: 'Templates de E-mail do Sistema de E-commerce',
    description:
      'The transactional HTML e-mails the e-commerce platform sends to customers and store owners.',
    ptDescription:
      'Os e-mails transacionais em HTML que a plataforma de e-commerce envia a clientes e lojistas.',
    githubUrl: 'https://github.com/artur-rios/eocp-ecommerce-system-email-templates',
    repoOwner: 'artur-rios',
    repoName: 'eocp-ecommerce-system-email-templates',
    tech: ['HTML', 'CSS', 'Foundation for Emails'],
  },
  {
    title: 'E-commerce System UI',
    ptTitle: 'Interface do Sistema de E-commerce',
    description:
      'The Angular front end of the e-commerce platform, for customers placing orders and for store owners managing stores, products and revenue.',
    ptDescription:
      'O front-end em Angular da plataforma de e-commerce, para clientes que fazem pedidos e para lojistas que gerenciam lojas, produtos e faturamento.',
    githubUrl: 'https://github.com/artur-rios/eocp-ecommerce-system-ui',
    repoOwner: 'artur-rios',
    repoName: 'eocp-ecommerce-system-ui',
    tech: ['TypeScript', 'Angular'],
  },
  {
    title: 'Fortuna API',
    description:
      "The back end of Fortuna, a personal finance system that tracks a person's bank accounts, credit cards, investments, expenses and earnings in one place.",
    ptDescription:
      'O back-end do Fortuna, um sistema de finanças pessoais que reúne em um só lugar as contas bancárias, cartões de crédito, investimentos, despesas e receitas de uma pessoa.',
    githubUrl: 'https://github.com/artur-rios/fortuna-api',
    repoOwner: 'artur-rios',
    repoName: 'fortuna-api',
    tech: ['C#', 'ASP.NET Core', 'PostgreSQL', 'Rust'],
  },
  {
    title: 'Fortuna UI',
    description:
      'The Flutter front end for Fortuna API, running on the web, Windows, Linux and Android from one code base.',
    ptDescription:
      'O front-end em Flutter para a Fortuna API, que roda na web, no Windows, no Linux e no Android a partir de um único código-fonte.',
    githubUrl: 'https://github.com/artur-rios/fortuna-ui',
    repoOwner: 'artur-rios',
    repoName: 'fortuna-ui',
    tech: ['Dart', 'Flutter'],
  },
  {
    title: 'Heimdall API',
    description:
      'A centralized identity management API built with ASP.NET Core (.NET 10).',
    ptDescription:
      'Uma API centralizada de gerenciamento de identidade construída com ASP.NET Core (.NET 10).',
    githubUrl: 'https://github.com/artur-rios/heimdall-api',
    repoOwner: 'artur-rios',
    repoName: 'heimdall-api',
    tech: ['C#', 'ASP.NET Core', '.NET 10'],
  },
  {
    title: 'Heimdall UI',
    description:
      'The Flutter front end for Heimdall API, a centralized identity management system with scope-based multi-tenancy.',
    ptDescription:
      'O front-end em Flutter para a Heimdall API, um sistema centralizado de gerenciamento de identidade com multi-tenancy baseado em escopos.',
    githubUrl: 'https://github.com/artur-rios/heimdall-ui',
    repoOwner: 'artur-rios',
    repoName: 'heimdall-ui',
    tech: ['Dart', 'Flutter'],
  },
  {
    title: 'Hermes API',
    description:
      "An internal HTTP service that sends plain text email on behalf of my other back ends, applying each project's own key, sender, recipients and limits.",
    ptDescription:
      'Um serviço HTTP interno que envia e-mails em texto simples em nome dos meus outros back-ends, aplicando a chave, o remetente, os destinatários e os limites de cada projeto.',
    githubUrl: 'https://github.com/artur-rios/hermes-api',
    repoOwner: 'artur-rios',
    repoName: 'hermes-api',
    tech: ['C#', 'ASP.NET Core', 'Mailgun'],
  },
  {
    title: 'Maestro',
    description:
      'A Windows and Linux desktop application for designing and running AI-agent workflows against local software projects.',
    ptDescription:
      'Uma aplicação desktop para Windows e Linux para desenhar e executar fluxos de trabalho de agentes de IA em projetos locais.',
    githubUrl: 'https://github.com/artur-rios/maestro',
    repoOwner: 'artur-rios',
    repoName: 'maestro',
    tech: ['Dart', 'Flutter', 'C++'],
  },
  {
    title: 'Maestro CLI',
    description: 'A prompt-driven shell for building agent workflows.',
    ptDescription:
      'Um shell orientado a prompts para construir fluxos de trabalho de agentes.',
    githubUrl: 'https://github.com/artur-rios/maestro-cli',
    repoOwner: 'artur-rios',
    repoName: 'maestro-cli',
    tech: ['Python', 'CLI'],
  },
  {
    title: 'ML Accounting Reconciliation',
    ptTitle: 'Conciliação Contábil com ML',
    description:
      'End of course project for the Software Engineering MBA at USP - ESALQ. Automates financial reconciliation using supervised machine learning.',
    ptDescription:
      'Trabalho de conclusão do MBA em Engenharia de Software na USP - ESALQ. Automatiza a conciliação financeira usando aprendizado de máquina supervisionado.',
    githubUrl: 'https://github.com/artur-rios/ml-accounting-reconciliation',
    repoOwner: 'artur-rios',
    repoName: 'ml-accounting-reconciliation',
    tech: ['Python', 'Jupyter', 'Machine Learning'],
  },
  {
    title: 'Orpheus',
    description:
      'A music player for Windows, Linux and Android that reads the audio files on the machine, names every track by its tags, shows synced lyrics and fills in tags from MusicBrainz.',
    ptDescription:
      'Um player de música para Windows, Linux e Android que lê os arquivos de áudio da máquina, nomeia cada faixa pelas suas tags, exibe letras sincronizadas e preenche tags a partir do MusicBrainz.',
    githubUrl: 'https://github.com/artur-rios/orpheus',
    repoOwner: 'artur-rios',
    repoName: 'orpheus',
    tech: ['Dart', 'Flutter'],
  },
  {
    title: 'Python Dotnet Tools',
    description:
      'A lightweight Python CLI that streamlines common .NET project workflows.',
    ptDescription:
      'Uma CLI leve em Python que simplifica fluxos de trabalho comuns em projetos .NET.',
    githubUrl: 'https://github.com/artur-rios/python-dotnet-tools',
    repoOwner: 'artur-rios',
    repoName: 'python-dotnet-tools',
    tech: ['Python', 'CLI'],
  },
];

/** The sections of the projects page, in the order they are shown. */
export const projectCategories: {
  id: ProjectCategory;
  title: string;
  ptTitle: string;
}[] = [
  { id: 'featured', title: 'Featured projects', ptTitle: 'Projetos em destaque' },
  { id: 'academic', title: 'Academic projects', ptTitle: 'Projetos acadêmicos' },
  { id: 'other', title: 'Other projects', ptTitle: 'Outros projetos' },
];

export const projectGroups: ProjectGroup[] = [
  {
    slug: 'alexandria',
    title: 'Alexandria',
    overview:
      'A personal library system that indexes, organizes, and surfaces on-disk media and documents.',
    ptOverview:
      'Um sistema de biblioteca pessoal que indexa, organiza e disponibiliza arquivos de mídia e documentos.',
    docsUrl: 'https://docs.artur-rios.tech/alexandria-docs/',
    category: 'featured',
    projectRepoNames: ['alexandria-api', 'alexandria-ui'],
  },
  {
    slug: 'cerberus',
    title: 'Cerberus',
    overview:
      'An end-to-end encrypted vault for credentials, notes and any other sensitive record: a .NET API that stores only ciphertext, and the Flutter client where the vault is opened.',
    ptOverview:
      'Um cofre com criptografia de ponta a ponta para credenciais, notas e qualquer outro registro sensível: uma API .NET que armazena apenas texto cifrado e o cliente Flutter onde o cofre é aberto.',
    docsUrl: 'https://docs.artur-rios.tech/cerberus-docs/',
    category: 'featured',
    projectRepoNames: ['cerberus-api', 'cerberus-ui'],
  },
  {
    slug: 'chimera',
    title: 'Chimera',
    overview:
      'A local-first developer toolbox for converting, formatting, comparing and generating test data, on the web, the desktop and the command line.',
    ptOverview:
      'Uma caixa de ferramentas local-first para desenvolvedores, que converte, formata e compara dados e gera dados de teste, na web, no desktop e na linha de comando.',
    category: 'featured',
    projectRepoNames: ['chimera'],
  },
  {
    slug: 'dotnet-libraries',
    title: '.NET Libraries',
    ptTitle: 'Bibliotecas .NET',
    overview: 'A family of open source libraries to speed up .NET development.',
    ptOverview:
      'Uma família de bibliotecas open source para acelerar o desenvolvimento em .NET.',
    docsUrl: 'https://docs.artur-rios.tech/dotnet-libraries/',
    category: 'featured',
    projectRepoNames: dotnetLibraries.map((l) => l.repoName),
  },
  {
    slug: 'fortuna',
    title: 'Fortuna',
    overview:
      'A personal finance system that tracks your whole financial life in one place and turns it into tables, charts and projections.',
    ptOverview:
      'Um sistema de finanças pessoais que reúne toda a sua vida financeira em um só lugar e a transforma em tabelas, gráficos e projeções.',
    docsUrl: 'https://docs.artur-rios.tech/fortuna-docs/',
    category: 'featured',
    projectRepoNames: ['fortuna-api', 'fortuna-ui'],
  },
  {
    slug: 'heimdall',
    title: 'Heimdall',
    overview:
      'A centralized identity management system with scope-based multi-tenancy: an ASP.NET Core API and the Flutter application that drives it.',
    ptOverview:
      'Um sistema centralizado de gerenciamento de identidade com multi-tenancy baseado em escopos: uma API em ASP.NET Core e a aplicação Flutter que a utiliza.',
    docsUrl: 'https://docs.artur-rios.tech/heimdall-docs/',
    category: 'featured',
    projectRepoNames: ['heimdall-api', 'heimdall-ui'],
  },
  {
    slug: 'hermes',
    title: 'Hermes',
    overview:
      'An internal service that sends email on behalf of my other back ends, with per-project keys, rules and limits.',
    ptOverview:
      'Um serviço interno que envia e-mails em nome dos meus outros back-ends, com chaves, regras e limites por projeto.',
    category: 'featured',
    projectRepoNames: ['hermes-api'],
  },
  {
    slug: 'maestro',
    title: 'Maestro',
    overview:
      'A desktop application and CLI for designing and running AI-agent workflows.',
    ptOverview:
      'Uma aplicação desktop e CLI para desenhar e executar fluxos de trabalho de agentes de IA.',
    category: 'featured',
    projectRepoNames: ['maestro', 'maestro-cli'],
  },
  {
    slug: 'orpheus',
    title: 'Orpheus',
    overview:
      'A music player for Windows, Linux and Android that plays the audio files already on the machine, with synced lyrics and tags filled in from MusicBrainz.',
    ptOverview:
      'Um player de música para Windows, Linux e Android que toca os arquivos de áudio já presentes na máquina, com letras sincronizadas e tags preenchidas a partir do MusicBrainz.',
    docsUrl: 'https://docs.artur-rios.tech/orpheus/',
    category: 'featured',
    projectRepoNames: ['orpheus'],
  },
  {
    slug: 'ecommerce-system',
    title: 'E-commerce System',
    ptTitle: 'Sistema de E-commerce',
    overview:
      "My graduation project for the Bachelor's Degree in Information Systems at the University of Mogi das Cruzes: a multi-store e-commerce platform.",
    ptOverview:
      'Meu trabalho de conclusão do bacharelado em Sistemas de Informação na Universidade de Mogi das Cruzes: uma plataforma de e-commerce multiloja.',
    category: 'academic',
    projectRepoNames: [
      'eocp-ecommerce-system-api',
      'eocp-ecommerce-system-ui',
      'eocp-ecommerce-system-email-templates',
    ],
  },
  {
    slug: 'ml-accounting-reconciliation',
    title: 'ML Accounting Reconciliation',
    ptTitle: 'Conciliação Contábil com ML',
    overview:
      'My MBA project in Software Engineering at USP/ESALQ: automating financial reconciliation with supervised machine learning.',
    ptOverview:
      'Meu trabalho de conclusão do MBA em Engenharia de Software na USP/ESALQ: a automação da conciliação financeira com aprendizado de máquina supervisionado.',
    category: 'academic',
    projectRepoNames: ['ml-accounting-reconciliation'],
  },
  {
    slug: 'cli-tools',
    title: 'CLI Tools',
    ptTitle: 'Ferramentas CLI',
    overview:
      'A collection of cross-platform CLI toolkits for streamlining development workflows.',
    ptOverview:
      'Uma coleção de kits de ferramentas CLI multiplataforma para simplificar fluxos de trabalho.',
    category: 'other',
    projectRepoNames: ['cli-utils', 'dotnet-tools', 'python-dotnet-tools'],
  },
  {
    slug: 'ai-coding-skills',
    title: 'AI Coding Skills',
    overview: 'A collection of reusable agent skills for AI coding assistants.',
    ptOverview:
      'Uma coleção de skills reutilizáveis para assistentes de programação com IA.',
    category: 'other',
    projectRepoNames: ['ai-coding-skills'],
  },
];

const allProjects: Project[] = [...projects, ...dotnetLibraries];

export function getGroupProjects(group: ProjectGroup): Project[] {
  return group.projectRepoNames
    .map((name) => allProjects.find((p) => p.repoName === name))
    .filter((p): p is Project => p !== undefined);
}

export function getProjectGroup(slug: string): ProjectGroup | undefined {
  return projectGroups.find((group) => group.slug === slug);
}

/** Every technology the group's projects list, without repeats, in the order they first appear. */
export function getGroupTech(group: ProjectGroup): string[] {
  return [...new Set(getGroupProjects(group).flatMap((p) => p.tech))];
}

/** Technologies the projects page can be narrowed to; the home page's tech cards link to these. */
export const techFilters: TechFilter[] = [
  { slug: 'csharp', label: 'C#', tech: ['C#'] },
  { slug: 'java', label: 'Java', tech: ['Java'] },
  {
    slug: 'javascript-typescript',
    label: 'JavaScript / TypeScript',
    tech: ['JavaScript', 'TypeScript'],
  },
  { slug: 'python', label: 'Python', tech: ['Python'] },
  { slug: 'rust', label: 'Rust', tech: ['Rust'] },
  { slug: 'flutter-dart', label: 'Flutter / Dart', tech: ['Flutter', 'Dart'] },
];

export function getTechFilter(slug: string | null): TechFilter | undefined {
  return techFilters.find((filter) => filter.slug === slug);
}

export function matchesTechFilter(group: ProjectGroup, filter: TechFilter): boolean {
  const tech = getGroupTech(group);
  return filter.tech.some((t) => tech.includes(t));
}

/** The groups of each section of the projects page, in order, leaving out sections with none. */
export function groupByCategory(
  groups: ProjectGroup[],
): { category: (typeof projectCategories)[number]; groups: ProjectGroup[] }[] {
  return projectCategories
    .map((category) => ({
      category,
      groups: groups.filter((group) => group.category === category.id),
    }))
    .filter((section) => section.groups.length > 0);
}
