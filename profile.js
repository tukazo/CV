const profile = {
 ru: {
 name:'Виталий Денисов', role:'Системный аналитик', city:'Москва', mode:'Удалённо · Полная занятость',
 tabs:['Обо мне','Опыт','Навыки','Работы'],
 intro:'Работаю системным аналитиком в продуктовой команде Т-Банка. Мы разрабатываем платёжную платформу для бизнеса.',
 about:'Выясняю, что нужно пользователям, собираю и анализирую требования. Вместе с разработчиками, QA и смежными командами прорабатываю технические решения и сопровождаю их от обсуждения архитектуры до запуска.',
 focus:'Проектирую платёжные процессы, модели данных и интеграции через REST, SOAP и Kafka. Продумываю, как система должна работать при сбоях. Описываю решения в ADR и RFS, моделирую процессы в BPMN и UML.',
 education:'Образование', school:'Технологический университет им. А. А. Леонова', degree:'Программное обеспечение вычислительной техники и автоматизированных систем · Инженер · Неоконченное высшее, 2021',
 details:'Русский — родной. Гражданство и разрешение на работу — Россия. Без командировок.',
 jobs:[
  [
    "Т-Банк",
    "Август 2023 — настоящее время",
    "Системный аналитик",
    [
      "Провожу сбор и анализ требований, выявляю потребности пользователей и прорабатываю варианты технических решений.",
      "Прорабатываю инициативы от бизнес-гипотез до технических решений совместно с разработчиками, QA и смежными командами.",
      "Описываю функциональные и нефункциональные требования, проектные решения (ADR/RFS), BPMN/UML-диаграммы, JTBD, User Story и Acceptance Criteria. Провожу груминг, 3 Amigo и Planning Poker для проработки и оценки задач.",
      "Проектирую платежные процессы, REST/SOAP API, Kafka-интеграции, модели данных и сценарии отказоустойчивости.",
      "Сопровождаю полный цикл реализации решений: от архитектурных обсуждений и разработки до интеграционного тестирования и запуска.",
      "Применяю AI-инструменты для анализа требований, выявления противоречий и проработки технических решений."
    ],
    [
      "Спроектировал платёжные сценарии для продуктов «Долями» и «Кубышка», обеспечив поддержку новых бизнес-моделей и интеграцию с МКК.",
      "Спроектировал синхронный платёжный сценарий с показателями 99,9% SR и P95 менее 1 секунды при нагрузке около 1,5 млн транзакций в месяц.",
      "Участвовал в запуске кредитных карт для юридических лиц: проектировал комиссии, лимиты, маршрутизацию платежей и механизмы защиты от финансовых потерь.",
      "Перевел документацию API интернет-эквайринга на OpenAPI 3.0, что позволило сократить нагрузку на поддержку примерно на 40%."
    ],
    "Системный аналитик в продуктовой команде разработки платежной платформы для бизнеса."
  ],
  [
    "Т-Банк",
    "Сентябрь 2021 — август 2023",
    "Ведущий бизнес-аналитик",
    [
      "Выявлял потребности пользователей и бизнеса через анализ клиентских обращений, продуктовых метрик и существующих процессов.",
      "Формировал и оценивал бизнес-гипотезы, предлагал решения, согласовывал требования со стейкхолдерами и сопровождал инициативы до внедрения.",
      "Анализировал влияние изменений на выручку, финансовые потери, операционные затраты и клиентский опыт.",
      "Оптимизировал клиентские сценарии и бизнес-процессы, моделировал AS-IS/TO-BE, BPMN и CJM.",
      "Управлял бэклогом и приоритетами, участвовал в формировании OKR и развитии процессов поставки."
    ],
    [
      "Внедрил Scrum-подход в новой R&D-команде поддержки, выстроил регулярное планирование и контроль реализации изменений.",
      "Настроил процессы и отчётность в Jira и Metabase с мониторингом Lead Time, Time to Market, WIP и SLA.",
      "Инициировал улучшения клиентских сценариев на основе анализа обращений и бизнес-метрик с приоритетом на снижение финансовых потерь и операционных издержек."
    ]
  ]
],
 skills:[
 ['Требования и документация','Системный и бизнес-анализ, сбор и спецификация требований, постановка задач разработчикам, ГОСТ 34, ADR, RFS, JTBD, User Story, Use Case, Acceptance Criteria, Confluence'],
 ['Моделирование','UML (диаграммы последовательности и активности), BPMN, IDEF0, AS-IS / TO-BE, CJM, User Flow, Bizagi, Camunda, Figma'],
 ['Архитектура и интеграции','Микросервисы, событийная архитектура, SOA, ESB, Kafka, REST, SOAP, GraphQL, HTTP, JSON API, XML, OpenAPI 3.0, Swagger UI'],
 ['Данные и аналитика','SQL, Oracle, PostgreSQL, хранимые процедуры, интеграции между БД, Big Data, анализ бизнес-данных, Metabase'],
 ['Тестирование и эксплуатация','Приёмочные, интеграционные и сквозные тесты, наблюдаемость, Grafana, Kibana, GitLab CI/CD, RBAC'],
 ['Командная работа','Agile, Scrum, Jira, OKR, Planning Poker, «Три амиго», управление бэклогом']],
 categories:['Требования и пользовательские сценарии','Бизнес-процессы · BPMN','Контракты API · OpenAPI','Модели данных · ERD','Диаграммы последовательности · Sequence','Диаграммы активности · Activity','Архитектурные решения · ADR'],
 empty:'Пока нет материалов',nav:'Разделы', duties:'Ключевой вклад', results:'Ключевые достижения',api:'API интернет-эквайринга Т-Банка'
 },
 en:{
 name:'Vitaliy Denisov', role:'Systems Analyst', city:'Moscow', mode:'Remote · Full-time',
 tabs:['About','Experience','Skills','Portfolio'],
 intro:'I’m a systems analyst at T-Bank. My product team builds a payment platform for businesses.',
 about:'I identify user needs and analyse requirements. I work with developers, QA engineers and other teams to design solutions and see them through from architecture discussions to launch.',
 focus:'I design payment flows, data models and integrations using REST, SOAP and Kafka. I plan how the system should handle failures, document decisions in ADRs and RFS documents, and model processes in BPMN and UML.',
 education:'Education',school:'A. A. Leonov University of Technology',degree:'Computer and Automated Systems Software · Engineering programme · Incomplete higher education, 2021',
 details:'Native Russian speaker. Russian citizen authorised to work in Russia. Unavailable for business travel.',
 jobs:[
  [
    "T-Bank",
    "August 2023 – present",
    "Systems Analyst",
    [
      "I gather and analyse requirements, identify user needs and explore technical options.",
      "I work with developers, QA engineers and other teams to turn business hypotheses into technical solutions.",
      "I document functional and non-functional requirements, design decisions (ADR/RFS), BPMN and UML diagrams, JTBD, user stories and acceptance criteria. I facilitate backlog refinement, Three Amigos and Planning Poker sessions to clarify and estimate work.",
      "I design payment flows, REST and SOAP APIs, Kafka integrations, data models and fallback scenarios.",
      "I follow solutions through architecture discussions, development, integration testing and launch.",
      "I use AI tools to analyse requirements, spot inconsistencies and explore technical solutions."
    ],
    [
      "Designed payment flows for Dolyami and Kubyshka to support new business models and integration with a microcredit company.",
      "Designed a synchronous payment flow with a 99.9% success rate and P95 latency under one second at around 1.5 million transactions per month.",
      "Contributed to the launch of corporate credit cards by designing fees, limits, payment routing and safeguards against financial losses.",
      "Migrated online acquiring API documentation to OpenAPI 3.0, reducing the support workload by about 40%."
    ],
    "I work as a systems analyst on the product team developing a payment platform for businesses."
  ],
  [
    "T-Bank",
    "September 2021 – August 2023",
    "Lead Business Analyst",
    [
      "Identified user and business needs by analysing customer enquiries, product metrics and existing processes.",
      "Formulated and evaluated business hypotheses, proposed solutions, agreed on requirements with stakeholders and followed initiatives through implementation.",
      "Assessed how changes affected revenue, financial losses, operating costs and customer experience.",
      "Improved customer journeys and business processes using AS-IS and TO-BE models, BPMN and customer journey maps.",
      "Managed the backlog and priorities, helped define OKRs and improved delivery processes."
    ],
    [
      "Introduced Scrum in a new support R&D team and established regular planning and progress reviews.",
      "Set up workflows and reporting in Jira and Metabase to track lead time, time to market, WIP and SLA compliance.",
      "Initiated improvements to customer journeys based on customer enquiries and business metrics, prioritising reductions in financial losses and operating costs."
    ]
  ]
],
 skills:[
 ['Requirements and documentation','Systems and business analysis, requirements elicitation and specification, developer tasks, GOST 34, ADR, RFS, JTBD, user stories, use cases, acceptance criteria, Confluence'],
 ['Modelling','UML sequence and activity diagrams, BPMN, IDEF0, AS-IS / TO-BE, CJM, user flows, Bizagi, Camunda, Figma'],
 ['Architecture and integration','Microservices, event-driven architecture, SOA, ESB, Kafka, REST, SOAP, GraphQL, HTTP, JSON API, XML, OpenAPI 3.0, Swagger UI'],
 ['Data and analytics','SQL, Oracle, PostgreSQL, stored procedures, database integrations, Big Data, business data analysis, Metabase'],
 ['Testing and operations','Acceptance, integration and end-to-end testing, observability, Grafana, Kibana, GitLab CI/CD, RBAC'],
 ['Team practices','Agile, Scrum, Jira, OKRs, Planning Poker, Three Amigos, backlog management']],
 categories:['Requirements and user scenarios','Business processes · BPMN','API contracts · OpenAPI','Data models · ERD','Sequence diagrams','Activity diagrams','Architecture decisions · ADR'],
 empty:'No entries yet',nav:'Sections', duties:'Key contributions', results:'Key achievements',api:'T-Bank online acquiring API'
 }}
const links = {LinkedIn:'https://www.linkedin.com/in/sa-vitality-korshikov/',GitHub:'https://github.com/tukazo'}

const sections=['requirements','BPMN','OpenAPI','ERD','Sequence','Activity','ADR']
const apiUrl='https://developer.tbank.ru/eacq/api'
