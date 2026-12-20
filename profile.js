const profile = {
 ru: {
 name:'Виталий Денисов', role:'Системный аналитик', city:'Москва', mode:'Удалённо · Полная занятость',
 tabs:['Обо мне','Опыт','Навыки','Работы','PlantUML'],
 intro:'Работаю над платёжным шлюзом Т‑Банка для расчётов между компаниями. Им пользуются и небольшие фирмы, и крупные предприятия.',
 about:'В 2021 году я пришёл в Т‑Банк и начал с интернет-эквайринга и поддержки клиентов. С августа 2023 года проектирую платёжные процессы и интеграции. Вместе с командой продукта уточняю и проверяю требования, а с разработчиками и QA разбираю, как должен проходить платёж и что делать, если один из сервисов не отвечает.',
 focus:'Описываю бизнес-логику и контракты API, проектирую интеграции через REST, SOAP и Kafka. Определяю, на каких этапах нужны AML- и антифрод-проверки. Для высоконагруженных систем задаю требования к производительности и отказоустойчивости, определяю, какие события и метрики помогут обнаружить сбой.',
 tools:'Пишу SQL-запросы и изучаю хранимые процедуры, чтобы проследить, как данные передаются между базами Oracle и PostgreSQL. Моделирую процессы в BPMN и UML, веду задачи в Jira и документацию в Confluence. Провожу интеграционные и сквозные (E2E) тесты, а после запуска помогаю команде разбирать инциденты.',
 education:'Образование', school:'Технологический университет им. А. А. Леонова', degree:'Программное обеспечение вычислительной техники и автоматизированных систем · Инженер · Неоконченное высшее, 2021',
 details:'Русский — родной. Гражданство и разрешение на работу — Россия. Без командировок.',
 jobs:[
 ['Т‑Банк','Август 2023 — настоящее время','Системный аналитик',[
 'Спроектировал синхронный сценарий для 1,5 млн транзакций в месяц. Доля успешных операций составила 99,9 %, а 95 % запросов выполнялись быстрее чем за секунду.',
 'Спроектировал платежи для «Долями» и «Кубышки», включая интеграцию с микрокредитной компанией и перевод трафика на новую реализацию.',
 'Для запуска кредитных карт юридических лиц проработал комиссии, реквизиты, лимиты, маршрутизацию, проверки AML и антифрод, защиту от арбитража и финансовых потерь.',
 'Перевёл документацию API интернет-эквайринга на OpenAPI 3.0. Нагрузка на поддержку снизилась примерно на 40 %.',
 'Участвовал в миграции платёжных процессов с Oracle на PostgreSQL. Разбирал SQL, хранимые процедуры, связи между базами и зависимости банковских систем.',
 'Собираю требования, проверяю их на противоречия и оцениваю влияние изменений на архитектуру. Использую ИИ для анализа требований и сравнения вариантов решения.',
 'Описываю бизнес-логику, функциональные и нефункциональные требования, ADR/RFS, JTBD, пользовательские истории и критерии приёмки. Провожу уточнение бэклога, «Три амиго» и Planning Poker.',
 'Проектирую модели данных, REST/SOAP API, обмен событиями через Kafka и резервные сценарии при сбоях. Документирую процессы в BPMN и UML.',
 'Готовлю тестовые среды, провожу интеграционные и сквозные тесты, регистрирую дефекты и сопровождаю запуск. Описываю мониторинг и инструкции для поддержки и SRE.'
 ]],
 ['Т‑Банк','Сентябрь 2021 — август 2023','Ведущий бизнес-аналитик',[
 'Анализировал обращения, метрики и процессы. Оценивал влияние гипотез на выручку, потери, расходы и клиентский опыт. Согласовывал требования и сопровождал изменения до запуска.',
 'Моделировал текущие и целевые процессы и путь клиента. Для нового сервиса поддержки изучил схемы Oracle, HTTP-методы и код, описал структуры данных и ответы REST API в OpenAPI 3.0.',
 'Внедрил Scrum в R&D-команде поддержки. Управлял приоритетами бэклога, участвовал в постановке OKR. Настроил отчётность по Lead Time, Time to Market, WIP и SLA в Jira и Metabase.',
 'Разработал регламент массовых инцидентов и дашборды Grafana. Согласовал порядок общения с клиентами, подготовил CJM и макеты личного кабинета в Figma.',
 'В интернет-эквайринге писал документацию для клиентов и поддержки, моделировал процессы в Bizagi и Camunda, разбирал инциденты на третьей линии и автоматизировал обработку обращений в Usedesk.',
 'Обучал вторую линию работе со Swagger UI, логами Kibana и хранимыми процедурами. Писал SQL-запросы для отчётности в Oracle и PostgreSQL.',
 'Настроил автоматическое развёртывание приложения с ролевым доступом для нескольких организаций на Spirit PaaS через GitLab CI/CD.'
 ]],
 ['Роскосмос','Октябрь 2018 — сентябрь 2021','Технический писатель',[]]],
 skills:[
 ['Требования и документация','Системный и бизнес-анализ, сбор и спецификация требований, постановка задач разработчикам, ГОСТ 34, ADR, RFS, JTBD, User Story, Use Case, Acceptance Criteria, Confluence'],
 ['Моделирование','UML (диаграммы последовательности и активности), BPMN, IDEF0, AS-IS / TO-BE, CJM, User Flow, Bizagi, Camunda, Figma'],
 ['Архитектура и интеграции','Микросервисы, событийная архитектура, SOA, ESB, Kafka, REST, SOAP, GraphQL, HTTP, JSON API, XML, OpenAPI 3.0, Swagger UI'],
 ['Данные и аналитика','SQL, Oracle, PostgreSQL, хранимые процедуры, интеграции между БД, Big Data, анализ бизнес-данных, Metabase'],
 ['Тестирование и эксплуатация','Приёмочные, интеграционные и сквозные тесты, наблюдаемость, Grafana, Kibana, GitLab CI/CD, RBAC'],
 ['Командная работа','Agile, Scrum, Jira, OKR, Planning Poker, «Три амиго», управление бэклогом']],
 categories:['Требования и пользовательские сценарии','Бизнес-процессы · BPMN','Контракты API · OpenAPI','Модели данных · ERD','Диаграммы UML','Архитектурные решения · ADR'],
 empty:'Пока нет материалов', source:'Исходный код', preview:'Предпросмотр', render:'Построить схему', clear:'Очистить', notice:'По кнопке код отправляется на публичный сервер plantuml.com. Не вводите конфиденциальные данные.', error:'Не удалось построить схему. Проверьте код и соединение. Для большой схемы попробуйте сократить текст.', wait:'Построение…', link:'Открыть SVG', hint:'Введите код PlantUML, чтобы увидеть схему.', nav:'Разделы'
 },
 en:{
 name:'Vitaliy Denisov', role:'Systems Analyst', city:'Moscow', mode:'Remote · Full-time',
 tabs:['About','Experience','Skills','Portfolio','PlantUML'],
 intro:'I work on T‑Bank’s B2B payment gateway. Our customers range from small businesses to large enterprises.',
 about:'I joined T‑Bank in 2021 and started out in online acquiring and customer support. Since August 2023, I’ve been designing payment flows and integrations. I work with the product team to clarify and validate requirements, then walk through each payment step with developers and QA engineers, including what should happen if a service stops responding.',
 focus:'I define business rules and API contracts, design integrations using REST, SOAP and Kafka, and determine where to run anti-money laundering (AML) and fraud checks. For systems that handle high transaction volumes, I set performance and resilience requirements and identify the events and metrics we need to detect failures.',
 tools:'I write SQL queries and review stored procedures to trace how data moves between Oracle and PostgreSQL. I model processes in BPMN and UML, track tasks in Jira and maintain documentation in Confluence. I also run integration and end-to-end (E2E) tests and help investigate production incidents.',
 education:'Education',school:'A. A. Leonov University of Technology',degree:'Computer and Automated Systems Software · Engineering programme · Incomplete higher education, 2021',
 details:'Native Russian speaker. Russian citizen authorised to work in Russia. Unavailable for business travel.',
 jobs:[
 ['T‑Bank','August 2023 – present','Systems Analyst',[
 'Designed a synchronous payment flow handling around 1.5 million monthly transactions with a 99.9% success rate and P95 latency under one second.',
 'Designed payment flows for Dolyami and Kubyshka, including integration with a microcredit company and migration of traffic to the new implementation.',
 'For the corporate credit card launch, defined fees, bank details, limits, payment routing, AML and fraud checks, and safeguards against arbitrage and financial losses.',
 'Migrated online acquiring API documentation to OpenAPI 3.0, reducing the support workload by about 40%.',
 'Helped migrate payment processes from Oracle to PostgreSQL by analysing SQL, stored procedures, database integrations and dependencies across banking systems.',
 'Gather requirements and assess the architectural impact of changes. Use AI tools to identify conflicting requirements and compare technical solutions.',
 'Document business logic, functional and non-functional requirements, ADRs, RFS, JTBD, user stories and acceptance criteria. Facilitate backlog refinement, Three Amigos and Planning Poker sessions.',
 'Design data models, REST and SOAP APIs, Kafka event flows and fallback scenarios. Model processes in BPMN and UML.',
 'Prepare test environments, run integration and end-to-end tests, report defects and support releases. Define monitoring requirements and write runbooks for support and SRE teams.'
 ]],
 ['T‑Bank','September 2021 – August 2023','Lead Business Analyst',[
 'Analysed support requests, metrics and processes. Assessed how proposed changes would affect revenue, losses, costs and customer experience. Agreed on requirements with stakeholders and followed changes through rollout.',
 'Mapped current and target processes and customer journeys. Reviewed Oracle schemas, HTTP methods and source code to specify REST API data structures and responses in OpenAPI 3.0 for a new support service.',
 'Introduced Scrum to a support R&D team. Prioritised the backlog, helped set OKRs and built Jira and Metabase reports for lead time, time to market, WIP and SLA compliance.',
 'Defined major incident procedures and built Grafana dashboards. Coordinated customer communications and created customer journey maps and account mockups in Figma.',
 'Wrote online acquiring guides for customers and support teams, modelled processes in Bizagi and Camunda, handled third-line incidents and automated ticket processing in Usedesk.',
 'Trained second-line support staff in Swagger UI, Kibana logs and stored procedures. Wrote SQL queries for Oracle and PostgreSQL reports.',
 'Configured GitLab CI/CD to deploy a multi-tenant application with role-based access control on Spirit PaaS.'
 ]],
 ['Roscosmos','October 2018 – September 2021','Technical Writer',[]]],
 skills:[
 ['Requirements and documentation','Systems and business analysis, requirements elicitation and specification, developer tasks, GOST 34, ADR, RFS, JTBD, user stories, use cases, acceptance criteria, Confluence'],
 ['Modelling','UML sequence and activity diagrams, BPMN, IDEF0, AS-IS / TO-BE, CJM, user flows, Bizagi, Camunda, Figma'],
 ['Architecture and integration','Microservices, event-driven architecture, SOA, ESB, Kafka, REST, SOAP, GraphQL, HTTP, JSON API, XML, OpenAPI 3.0, Swagger UI'],
 ['Data and analytics','SQL, Oracle, PostgreSQL, stored procedures, database integrations, Big Data, business data analysis, Metabase'],
 ['Testing and operations','Acceptance, integration and end-to-end testing, observability, Grafana, Kibana, GitLab CI/CD, RBAC'],
 ['Team practices','Agile, Scrum, Jira, OKRs, Planning Poker, Three Amigos, backlog management']],
 categories:['Requirements and user scenarios','Business processes · BPMN','API contracts · OpenAPI','Data models · ERD','UML diagrams','Architecture decisions · ADR'],
 empty:'No entries yet', source:'Source code', preview:'Preview', render:'Render diagram', clear:'Clear', notice:'Rendering sends the code to the public plantuml.com server. Do not enter confidential data.',error:'Unable to render. Check the syntax and connection. For large diagrams, try shortening the source.',wait:'Rendering…',link:'Open SVG',hint:'Enter PlantUML code to preview a diagram.',nav:'Sections'
 }}
const links = {LinkedIn:'https://www.linkedin.com/in/sa-vitality-korshikov/',GitHub:'https://github.com/tukazo'}
